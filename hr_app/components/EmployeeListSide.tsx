'use client';

import EmployeeModal from './EmployeeModal';
import { useState } from 'react';
import { Employee } from './EmployeeCard';

const employees: Employee[] = [
  { id: 1, name: '배종현', part: '인사팀', 직책: '팀장' },
  { id: 2, name: '오승헌', part: '인사팀', 직책: '팀원' },
  { id: 3, name: '한유진', part: '인사팀', 직책: '팀원' },
  { id: 4, name: '박준희', part: '인사팀', 직책: '팀원' },
  { id: 5, name: '장문경', part: '개발팀', 직책: '팀장' },
];

export default function EmployeeListSide() {
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const handleClick = (employee: Employee) => {
    setSelectedEmployee(employee);
  };

  return (
    <aside className="w-full h-full bg-white border-r shadow-sm p-6">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        직원 목록
      </h2>

      <ul className="space-y-3">
        {employees.map((employee) => (
          <li
            key={employee.id}
            onClick={() => handleClick(employee)}
            className="
              cursor-pointer
              rounded-xl
              border
              border-gray-200
              bg-gray-50
              p-4
              transition-all
              hover:bg-blue-50
              hover:border-blue-300
              hover:shadow-md
            "
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-800">
                {employee.name}
              </span>

              <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700">
                {employee.직책}
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              {employee.part}
            </p>
          </li>
        ))}
      </ul>

      {selectedEmployee && (
        <EmployeeModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </aside>
  );
}