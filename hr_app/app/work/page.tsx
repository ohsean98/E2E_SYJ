//인사관리 탭
'use client'

import { useState, useEffect} from 'react';
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import style from 'styled-jsx/style';
import Link from 'next/dist/client/link';
import OrganizationChart from '@/components/OrganizationChart';
import EmployeeCard from '@/components/EmployeeCard';
import {Employee} from '@/components/EmployeeCard';
import EmployeeModal from '@/components/EmployeeModal';






export default function Page() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

    //직원 테스트 데이터
    const employees = [

            {id: 1, name: '배종현', part:'인사', 직책:'팀장', },
            {id: 2, name: '오승헌', part:'인사', 직책:'팀원', 이메일: 'ohsean0121@gamil.com', 사번:'01234', 입사일:'2023-01-01'},
            {id: 3, name: '한유진', part:'인사', 직책:'팀원'},
            {id: 4, name: '박준희', part:'인사', 직책:'팀원'},
            {id: 5, name: '장문경', part:'개발', 직책:'팀장'},   
        ];

        useEffect(()=>{
            const timer = setTimeout(() => {
                setIsLoaded(true);
            }, 100);
            return () => clearTimeout(timer);
        }, []);
    const [activeTab, setActiveTab] = useState('employeeList');
    const renderContent = () => {
        if (activeTab === 'employeeList') return <h1>직원 목록</h1>; //텍스트 제거 후 밑에 카드로 대체 필요 코드가 너무많이 바뀔것같아서 일단 남겨두었습니다.
        if (activeTab === 'organizationChart') return <h1><OrganizationChart /></h1>;
        return null;
    }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
      <Header />
      <div style={{ display: 'flex', flex: 1}}>
      <SideBar />
      <main style={{ flex: 1, padding: '20px'}}>        
        <h1 style={{ textAlign: 'left', marginTop: '20px', fontSize: '24px' }}>인사 관리</h1>
        <nav>
            <div>
                <nav style = {{display: 'flex', gap: '20px'}}>
                    <button style ={{ textAlign: 'left', marginTop: '10px', fontSize: '18px',cursor: 'pointer'}} onClick={() => setActiveTab('employeeList')}>
                        직원 목록
                    </button>
                    <button style ={{ textAlign: 'left', marginTop: '10px', fontSize: '18px',cursor: 'pointer'}} onClick={() => setActiveTab('organizationChart')}>
                        조직도
                    </button>
                </nav>
                <div>
                    {renderContent()}
                </div>
            </div>
        </nav>
        <div style = {{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap:'100px',
            marginTop: '20px',
        }}>
        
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
        </main>
    </div>
    {selectedEmployee &&(
        <EmployeeModal employee={selectedEmployee} onClose={() => setSelectedEmployee(null)}/>

    )}
</div>
);
}