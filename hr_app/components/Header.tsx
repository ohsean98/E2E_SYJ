'use client';
export default function Header({setActiveTab}: {setActiveTab: (tab: string) => void}) {
    return (
        <header className="h-15 bg-[#1e293b] flex justify-between items-center px-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] z-100 w-full min-w-300 shrink-0">
            
            
            <h1 className="m-0 text-lg font-bold tracking-[-0.5px] text-white shrink-0">
                <div
                onClick={()=>setActiveTab('dashboard')}>HR 관리 시스템</div>
            </h1>
            
            
            <nav className="shrink-0">
                <ul className="flex justify-center list-none gap-2 m-0 p-0">
                    <li>
                        <h1
                        onClick={()=>{setActiveTab('hrmain')}}
                            className="text-slate-300 cursor-pointer no-underline px-4 py-2 rounded-md text-[15px] font-medium block transition-all hover:text-white hover:bg-slate-700"
                        >
                            인사 관리
                        </h1>
                    </li>
                    <li>
                        <h1
                        onClick={()=>{setActiveTab('workmain')}}
                            className="text-slate-300 cursor-pointer no-underline px-4 py-2 rounded-md text-[15px] font-medium block transition-all hover:text-white hover:bg-slate-700"
                        >
                            업무 관리
                        </h1>
                    </li>
                </ul>
            </nav>
            
        </header>
    );
}