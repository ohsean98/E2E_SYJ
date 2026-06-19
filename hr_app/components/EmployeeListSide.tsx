'use client';

import EmployeeModal from './EmployeeModal';
import { useState } from 'react';
import { Employee } from './EmployeeCard';

const employees: Employee[] = [
    { id: 1, name: '배종현', part: '인사팀', 직책: '팀장'},
    { id: 2, name: '오승헌', part: '인사팀', 직책: '팀원' },
    { id: 3, name: '한유진', part: '인사팀', 직책: '팀원' },
    { id: 4, name: '박준희', part: '인사팀', 직책: '팀원' },
    { id: 5, name: '장문경', part: '개발팀', 직책: '팀장' },
];
export default function EmployeeListSide() {
    const handleClick = (employee: Employee) => {
        setSelectedEmployee(employee);
    };
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    return (
        <div style={{ width: '250px', height: '100%', backgroundColor: '#f0f0f0', padding: '20px' }}>
            <h2 style={{ marginBottom: '20px' }}>직원 목록</h2>
            <ul>
                {employees.map(employee => (
                    <li
                        key={employee.id}
                        style={{ marginBottom: '10px', cursor: 'pointer' }}
                        onClick={() => handleClick(employee)}
                    >
                        {employee.name} - {employee.part}{employee.직책}
                    </li>
                ))}
            </ul>
            {selectedEmployee && (
                <EmployeeModal
                employee={selectedEmployee}
                onClose={() => setSelectedEmployee(null)}
                />

                )}
            
        </div>
    );
}