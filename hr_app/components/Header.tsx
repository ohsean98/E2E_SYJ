'use client';

import Link from 'next/link';

export default function Header() {
    return (
        <header className="h-15 bg-[#1e293b] flex justify-between items-center px-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] z-100 w-full min-w-300 shrink-0">
            
            
            <h1 className="m-0 text-lg font-bold tracking-[-0.5px] text-white shrink-0">
                <Link href="/">HR 관리 시스템</Link>
            </h1>
            
            
            <nav className="shrink-0">
                <ul className="flex justify-center list-none gap-2 m-0 p-0">
                    <li>
                        <Link
                            href="/work"
                            className="text-slate-300 no-underline px-4 py-2 rounded-md text-[15px] font-medium block transition-all hover:text-white hover:bg-slate-700"
                        >
                            인사 관리
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/dashboard"
                            className="text-slate-300 no-underline px-4 py-2 rounded-md text-[15px] font-medium block transition-all hover:text-white hover:bg-slate-700"
                        >
                            업무 관리
                        </Link>
                    </li>
                </ul>
            </nav>
            
        </header>
    );
}