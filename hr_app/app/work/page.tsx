'use client'

import { useState, useEffect } from 'react';
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import OrganizationChart from '@/components/OrganizationChart';
import EmployeeCard from '@/components/EmployeeCard';
import { Employee } from '@/components/EmployeeCard';
import EmployeeModal from '@/components/EmployeeModal';

export default function Page() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [activeTab, setActiveTab] = useState('employeeList');

    const employees = [
        { id: 1, name: '배종현', part: '인사', 직책: '팀장' },
        { id: 2, name: '오승헌', part: '인사', 직책: '팀원', 이메일: 'ohsean0121@gmail.com', 사번: '01234', 입사일: '2023-01-01' },
        { id: 3, name: '한유진', part: '인사', 직책: '팀원' },
        { id: 4, name: '박준희', part: '인사', 직책: '팀원' },
        { id: 5, name: '장문경', part: '개발', 직책: '팀장' },   
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoaded(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        
        <div className="flex flex-col min-h-screen bg-slate-50 w-full overflow-x-hidden">
            <Header />
            <div className="flex flex-1 w-full">
                <SideBar />
                
                
                <main className="flex-1 w-full p-8 flex flex-col gap-6">        
                    <h1 className="text-2xl font-bold text-slate-800 mt-2">인사 관리</h1>
                    
                
                    <nav className="flex gap-6 border-b border-slate-200 pb-px w-full">
                        <button 
                            className={`pb-2 text-lg font-medium cursor-pointer transition-colors ${activeTab === 'employeeList' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`} 
                            onClick={() => setActiveTab('employeeList')}
                        >
                            직원 목록
                        </button>
                        <button 
                            className={`pb-2 text-lg font-medium cursor-pointer transition-colors ${activeTab === 'organizationChart' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`} 
                            onClick={() => setActiveTab('organizationChart')}
                        >
                            조직도
                        </button>
                    </nav>

                
                    <div className="w-full">
                        {activeTab === 'employeeList' ? (
                            
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 mt-2 w-full">
                                {employees.map((employee, index) => (
                                    <EmployeeCard
                                        key={employee.id}
                                        employee={employee}
                                        index={index}
                                        isLoaded={isLoaded}
                                        isHovered={hoveredIndex === index}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        onClick={() => setSelectedEmployee(employee)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="mt-2 w-full overflow-x-auto bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
                                <div className="w-full flex justify-center">
                                <OrganizationChart />
                            </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* 모달창 */}
            {selectedEmployee && (
                <EmployeeModal employee={selectedEmployee} onClose={() => setSelectedEmployee(null)} />
            )}
        </div>
    );
}