'use client'
//컴포넌트 교체 식으로 변경할 것 (사이드바 토글로 바꾸거나 탭에 따라 메뉴 변경)
import Link from "next/link";
import { useState } from "react";
import EmployeeList from "./EmployeeList";
import OrganizationChart from "./OrganizationChart";

export default function SideBar({setActiveTab}: {setActiveTab: (tab: string) => void}) {
    return (
        <div className="w-60 bg-slate-50 border-r border-slate-200 px-4 py-6 flex flex-col gap-5 min-h-[calc(100vh-60px)]">
            <h2 className="text-xs font-bold text-slate-400 mt-0 mr-0 mb-2 ml-3 tracking-[0.5px]">
                인사 서비스 메뉴
            </h2>
            <ul className="list-none p-0 m-0 flex flex-col gap-2"> {/* 메뉴들 사이의 간격 */}
                <li>
                    <h3
                    onClick={()=>{
                        setActiveTab('dashboardchart')
                    }}
                        className="block px-4 py-3 rounded-lg text-slate-500 text-sm font-medium no-underline transition-all hover:bg-slate-100 hover:text-slate-800"
                    >
                        대시보드 메인
                    </h3>
                </li>
                <li>
                    <h3
                    onClick={() => {
                        setActiveTab('employeeList');
                    }}
                        className="block px-4 py-3 rounded-lg text-slate-500 text-sm font-medium no-underline transition-all hover:bg-slate-100 hover:text-slate-800"
                    >
                        사원 목록 관리
                    </h3>
                </li>
                <li>
                    <h3
                    onClick={() => {
                        setActiveTab('organizationChart');
                    }}
                        className="block px-4 py-3 rounded-lg text-slate-500 text-sm font-medium no-underline transition-all hover:bg-slate-100 hover:text-slate-800"
                    >
                        조직도 조회
                    </h3>
                </li>
                <li>
                    <h3
                        className="block px-4 py-3 rounded-lg text-slate-500 text-sm font-medium no-underline transition-all hover:bg-slate-100 hover:text-slate-800"
                    >
                        ⏱ 근태/출퇴근 관리
                    </h3>
                </li>
            </ul>
        </div>
    );
}