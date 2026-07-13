'use client';

import React, { useEffect } from 'react';
import { useState } from 'react';
import EmployeeCard, { Employee } from './EmployeeCard';
import EmployeeModal from './EmployeeModal';
import OrganizationChart from './OrganizationChart';

export default function EmployeeList() {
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
                    if (activeTab === 'employeeList') return <h1><EmployeeList /></h1>;
                    if (activeTab === 'organizationChart') return <h1><OrganizationChart setActiveTab={setActiveTab}/></h1>;
                }
  return (
  <div>
    <div>
        <div className = "grid grid-cols-5 gap-24 mt-5">
        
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
    </div>
    {selectedEmployee &&(
        <EmployeeModal employee={selectedEmployee} onClose={() => setSelectedEmployee(null)}/>

    )}
</div>
);
}