#include <windows.h>
#include <stdio.h>
#include <wchar.h>
#include <process.h>
static int dim(const wchar_t *name,int fallback){
    wchar_t *s=_wgetenv(name);
    int v=s?_wtoi(s):0;
    return v>0 && v<10000?v:fallback;
}
int wmain(int argc,wchar_t **argv){
    if(argc<2||!*argv[1])return 0;
    wchar_t path[32768],exe[32768],opt[128]={0};
    DWORD n=GetFullPathNameW(argv[1],32768,path,NULL);
    if(!n||n>=32768)return 126;
    while(n>3 && path[n-1]=='\\')path[--n]=0;
    DWORD attr=GetFileAttributesW(path);
    if(attr==INVALID_FILE_ATTRIBUTES){puts("[missing]");return 1;}
    const wchar_t *ext=wcsrchr(path,'.'), *tool, *args;
    if(!ext)ext=L"";
    wchar_t key[32]={0};
    if(wcslen(ext)<28 && !wcschr(ext,' ') && !wcschr(ext,'\\')){
        swprintf(key,32,L" %ls ",ext); _wcslwr(key);
    }
    if(attr&FILE_ATTRIBUTE_DIRECTORY){
        tool=L"fd.exe";args=L"--max-depth 1 --hidden --exclude .git --color=always -- .";
    }else if(*key && wcsstr(L" .png .jpg .jpeg .gif .bmp .webp .svg .ico .tif .tiff .avif .qoi ",key)){
        tool=L"chafa.exe";args=L"--format=symbols --colors=full --animate=off";
        swprintf(opt,128,L"--size=%dx%d --",dim(L"FZF_PREVIEW_COLUMNS",60),dim(L"FZF_PREVIEW_LINES",30));
    }else if(*key && wcsstr(L" .zip .7z .rar .tar .gz .tgz .bz2 .xz .zst .whl .jar .nupkg ",key)){
        tool=L"7z.exe";args=L"l -ba --";
    }else{
        tool=L"bat.exe";args=L"--decorations=always --style=numbers --paging=never --color=always";
        int line=argc>2?_wtoi(argv[2]):0;
        if(line>0 && line<2147483600)swprintf(opt,128,L"--highlight-line=%d --line-range=%d:%d --",line,line>12?line-12:1,line+12);
        else wcscpy(opt,L"--");
    }
    if(!GetModuleFileNameW(NULL,exe,32768)||wcslen(exe)>32740)return 126;
    wcscpy(wcsrchr(exe,'\\')+1,tool);
    wchar_t *cmd=calloc(32768,sizeof(wchar_t));
    if(!cmd||swprintf(cmd,32768,L"\"%ls\" %ls %ls \"%ls\"",exe,args,opt,path)<0)return 126;
    STARTUPINFOW si={.cb=sizeof(si)}; PROCESS_INFORMATION pi={0};
    if(!CreateProcessW(exe,cmd,NULL,NULL,TRUE,0,NULL,NULL,&si,&pi))return 126;
    WaitForSingleObject(pi.hProcess,INFINITE);DWORD code=126;
    GetExitCodeProcess(pi.hProcess,&code);CloseHandle(pi.hThread);CloseHandle(pi.hProcess);
    return code;
}
