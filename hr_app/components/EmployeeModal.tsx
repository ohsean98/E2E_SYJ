'use client';
import {Employee} from '@/components/EmployeeCard'

interface EmployeeModalProps {
    employee: Employee;
    onClose: () => void;
}

export default function EmployeeModal({ employee, onClose }: EmployeeModalProps) {
    return (
        <div onClick={onClose} className="fixed top-0 left-0 w-screen h-screen bg-black/40 flex justify-center items-center z-[1000]">
        <div onClick={(e) => e.stopPropagation()} className="bg-white w-[550px] rounded-xl p-[30px] shadow-[0_10px_25px_rgba(0,0,0,0.2)] relative">
            <button onClick={onClose} className="absolute top-5 right-5 border-none bg-transparent text-xl cursor-pointer text-[#999]">
                X
            </button>
            <h2 className="border-b-2 border-[#333] pb-2.5 mb-5">
            사원 상세 정보
            </h2>
            <div className="flex flex-col gap-[15px]">
                <div className="flex"><span className="w-[100px] font-bold text-[#666]"> 이름</span><span>{employee.name}</span></div>
                <div className="flex"><span className="w-[100px] font-bold text-[#666]"> 조직/직책</span><span>{employee.part}/{employee.직책}</span></div>
                <div className="flex"><span className="w-[100px] font-bold text-[#666]"> 메일/사번</span><span>{employee.이메일}/{employee.사번}</span></div>
                <div className="flex"><span className="w-[100px] font-bold text-[#666]"> 입사 정보</span><span>{employee.입사일}</span></div>
            </div>
        </div>
        </div>
    );
}