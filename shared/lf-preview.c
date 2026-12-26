#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <stdio.h>
#include <wchar.h>
static wchar_t exe[32768],cmd[32768];
static void dimension(const wchar_t *key,const wchar_t *s,int limit){
    int n=_wtoi(s);wchar_t v[12];
    swprintf(v,12,L"%d",n<1?1:n>limit?limit:n);
    SetEnvironmentVariableW(key,v);
}
int wmain(int argc,wchar_t **argv){
    if(argc<4)return 1;
    WIN32_FILE_ATTRIBUTE_DATA st;
    if(!GetFileAttributesExW(argv[1],GetFileExInfoStandard,&st))return 1;
    if(st.dwFileAttributes&(FILE_ATTRIBUTE_DIRECTORY|FILE_ATTRIBUTE_REPARSE_POINT|FILE_ATTRIBUTE_OFFLINE)){puts("[link or offline]");return 0;}
    wchar_t *ext=wcsrchr(argv[1],L'.'),key[32]={0};
    if(ext&&wcslen(ext)<26&&!wcspbrk(ext,L" \\/")){
        swprintf(key,32,L" %ls ",ext);_wcslwr(key);
    }
    int rich=*key&&wcsstr(L" .png .jpg .jpeg .gif .bmp .webp .svg .ico .tif .tiff .avif .qoi .zip .7z .rar .tar .gz .tgz .bz2 .xz .zst .whl .jar .nupkg ",key);
    if(st.nFileSizeHigh||st.nFileSizeLow>(rich?32u:1u)*1048576u){puts("[large file: preview skipped]");return 0;}
    if(!rich){
        unsigned char buf[8192];FILE *f=_wfopen(argv[1],L"rb");
        if(!f)return 1;
        size_t n=fread(buf,1,sizeof buf,f);fclose(f);
        for(size_t i=0;i<n;i++)if(buf[i]==0||buf[i]==27){puts("[binary: preview skipped]");return 0;}
    }
    dimension(L"FZF_PREVIEW_COLUMNS",argv[2],300);
    dimension(L"FZF_PREVIEW_LINES",argv[3],160);
    DWORD n=GetModuleFileNameW(NULL,exe,32768);
    if(!n||n>32720)return 1;
    wcscpy(wcsrchr(exe,'\\')+1,L"..\\..\\bin\\preview.exe");
    if(swprintf(cmd,32768,L"\"%ls\" \"%ls\"",exe,argv[1])<0)return 1;
    HANDLE job=CreateJobObjectW(NULL,NULL);
    JOBOBJECT_EXTENDED_LIMIT_INFORMATION limits={0};
    limits.BasicLimitInformation.LimitFlags=JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE|JOB_OBJECT_LIMIT_JOB_MEMORY;
    limits.JobMemoryLimit=384*1024*1024;
    if(!job||!SetInformationJobObject(job,JobObjectExtendedLimitInformation,&limits,sizeof limits))return 1;
    STARTUPINFOW si={0};si.cb=sizeof(si);si.dwFlags=STARTF_USESTDHANDLES;si.hStdOutput=GetStdHandle(STD_OUTPUT_HANDLE);si.hStdInput=GetStdHandle(STD_INPUT_HANDLE);si.hStdError=GetStdHandle(STD_ERROR_HANDLE);PROCESS_INFORMATION pi={0};
    if(!CreateProcessW(exe,cmd,NULL,NULL,TRUE,CREATE_SUSPENDED,NULL,NULL,&si,&pi))return 1;
    if(!AssignProcessToJobObject(job,pi.hProcess)){TerminateProcess(pi.hProcess,1);return 1;}
    ResumeThread(pi.hThread);CloseHandle(pi.hThread);
    DWORD code=1;
    if(WaitForSingleObject(pi.hProcess,2000)==WAIT_OBJECT_0)GetExitCodeProcess(pi.hProcess,&code);
    else puts("[preview timeout]");
    CloseHandle(job);CloseHandle(pi.hProcess);
    return code?1:0;
}

