using System;
using System.IO;
using System.Diagnostics;
using System.Text;
using System.Linq;
class Atelier {
 static string bin=Path.GetFullPath(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,@"..\..\bin"));
 static string E(string k){return Environment.GetEnvironmentVariable(k);}
 static string Q(string s){return "\""+s.Replace("\"","\\\"")+(s.EndsWith("\\")?"\\":"")+"\"";}
 static ProcessStartInfo Start(string name,params string[] args){
   return new ProcessStartInfo(Path.Combine(bin,name+".exe"),String.Join(" ",args.Select(Q))){UseShellExecute=false};
 }
 static int Run(string name,params string[] args){using(var p=Process.Start(Start(name,args))){p.WaitForExit();return p.ExitCode;}}
 static string Ask(string label){Console.Write(label+" > ");return Console.ReadLine()??"";}
 static string Pick(bool grep,string term){
   if(grep && term=="")term=Ask("rg regex");
   if(grep && term=="")return "";
   var source=grep?Start("rg","--no-config","--hidden","--glob","!.git","--glob","!node_modules","--no-heading","--with-filename","--line-number","--color=never","--",term,"."):Start("fd","--type","f","--hidden","--exclude",".git","--exclude","node_modules");
   var pick=Start("fzf","--no-multi","--prompt",grep?"rg/ ":"fd/ ","--delimiter",":","--preview",grep?"preview.exe {1} {2}":"preview.exe {}","--preview-window","right,55%,wrap","--bind","ctrl-/:toggle-preview");
   source.RedirectStandardOutput=pick.RedirectStandardInput=pick.RedirectStandardOutput=true;
   pick.StandardOutputEncoding=new UTF8Encoding(false);
   using(var s=Process.Start(source))using(var f=Process.Start(pick)){
     var pipe=System.Threading.Tasks.Task.Run(delegate{try{s.StandardOutput.BaseStream.CopyTo(f.StandardInput.BaseStream);}catch(IOException){}finally{f.StandardInput.Close();}});
     var line=f.StandardOutput.ReadLine(); f.WaitForExit();
     if(!s.HasExited)try{s.Kill();}catch(InvalidOperationException){}
     pipe.Wait();
     if(line==null || f.ExitCode!=0)return "";
     return Path.GetFullPath(grep?line.Split(':')[0]:line);
   }
 }
 static bool Link(string p){return (File.GetAttributes(p)&FileAttributes.ReparsePoint)!=0;}
 static bool Move(string from,string to){
   if(Link(from))throw new IOException("Archive link"); if(File.Exists(to)||Directory.Exists(to)){
     if(Link(to))throw new IOException("Link at destination: "+to);
     if(Link(from))throw new IOException("Archive link conflict"); if(Directory.Exists(from)&&Directory.Exists(to)){
       foreach(var x in Directory.GetFileSystemEntries(from))Move(x,Path.Combine(to,Path.GetFileName(x)));
       return true;
     }
     if(!File.Exists(from)||!File.Exists(to))throw new IOException("File/directory conflict: "+to);
     if(!String.Equals(Ask("Overwrite "+to+"? [y/N]"),"y",StringComparison.OrdinalIgnoreCase))return false;
     File.Replace(from,to,null);return true;
   }
   if(Directory.Exists(from))Directory.Move(from,to);else File.Move(from,to);
   return true;
 }
 static void Unpack(string file,string dest){
   string parent=dest??Path.GetDirectoryName(file),temp=Path.Combine(parent,".unpack-"+Guid.NewGuid().ToString("N"));
   string stem=Path.GetFileNameWithoutExtension(file);
   if(stem.EndsWith(".tar",StringComparison.OrdinalIgnoreCase))stem=Path.GetFileNameWithoutExtension(stem);
   if(String.IsNullOrWhiteSpace(stem)||stem.TrimEnd(' ','.')!=stem)throw new IOException("Invalid archive name");
   Directory.CreateDirectory(temp);
   try{
     if(Run("ouch","d","-d",temp,"--",file)!=0)throw new IOException("Extraction failed");
     var entries=Directory.GetFileSystemEntries(temp);
     if(entries.Length==0)throw new IOException("Empty archive");
     if(dest!=null)Move(temp,dest);else if(entries.Length==1&&Directory.Exists(entries[0])&&!Link(entries[0]))Move(entries[0],Path.Combine(parent,Path.GetFileName(entries[0])));
     else Move(temp,Path.Combine(parent,stem));
   }finally{if(Directory.Exists(temp))Directory.Delete(temp,true);}
 }
 static string EnvPath(string name){return (E(name)??"").Trim('"');}
 static void Send(string action){
   string id=E("id");
   if(String.IsNullOrEmpty(id)||!id.All(char.IsDigit))throw new IOException("No lf session");
   if(Run("lf","-remote","send "+id+" "+action)!=0)throw new IOException("lf remote error");
 }
 static int Main(string[] a){
  try{
   string mode=a[0], current=Directory.GetCurrentDirectory(),file=EnvPath("f");
   if(mode=="here"){
     var reply=E("ATELIER_LF_RETURN");
     if(String.IsNullOrEmpty(reply))throw new IOException("Start lf from a fresh Clink prompt");
     using(var s=new FileStream(reply,FileMode.CreateNew,FileAccess.Write))
     using(var writer=new StreamWriter(s,new UTF8Encoding(false)))writer.Write(current);
     try{Send("quit");}catch{File.Delete(reply);throw;}
   }else if(mode=="fd"||mode=="rg"){
     var chosen=Pick(mode=="rg","");
     if(chosen!="")Send("select \""+chosen.Replace('\\','/')+"\"");
   }else if(mode=="list"){
     if(Run("ouch","l","--",file)!=0)Run("7z","l","-ba","--",file);
     Ask("Enter");
   }else if(mode=="pack"){
     var items=(E("fx")??"").Split(new[]{'\r','\n'},StringSplitOptions.RemoveEmptyEntries).Select(x=>x.Trim('"')).ToArray();
     if(items.Length==0)items=new[]{file};
     var output=Ask("Archive name (e.g. files.zip)").Trim('"');
     if(output.Length==0)return 0;
     if(items.Any(x=>String.Equals(Path.GetFullPath(x),Path.GetFullPath(output),StringComparison.OrdinalIgnoreCase)))throw new IOException("Output is an input");
     if(Run("ouch",new[]{"c","--"}.Concat(items).Concat(new[]{output}).ToArray())!=0)throw new IOException("Packing failed");
     Send("load");
   }else if(mode=="unpack"||mode=="dest"){
     if(!File.Exists(file))throw new IOException("Select one archive");
     string dest=null;
     if(mode=="dest"){
       dest=Ask("Destination directory").Trim('"');
       if(dest=="")return 0;
       dest=Path.GetFullPath(dest);
       Directory.CreateDirectory(dest);
       if(Link(dest))throw new IOException("Linked destination");
     }
     Unpack(file,dest);
     Send("load");
   }
   return 0;
  }catch(Exception e){Console.Error.WriteLine(e.Message);if(!Console.IsInputRedirected)Ask("Enter");return 1;}
 }
}
