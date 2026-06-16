'use client';
import {Employee} from '@/components/EmployeeCard'

interface EmployeeModalProps {
    employee: Employee;
    onClose: () => void;
}

export default function EmployeeModal({ employee, onClose }: EmployeeModalProps) {
    return (
        <div
        onClick={onClose}
        style={{
            position: 'fixed',
            top: 0, left: 0, width: '100vw', height:'100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
        }}
        >
        <div
        onClick={(e) => e.stopPropagation()}
        style={{
            backgroundColor: '#fff',
            width: '550px',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            position: 'relative',
        }}
        >
            <button
            onClick={onClose}
            style={{
                position: 'absolute', top: '20px', right:'20px',
                border: 'none', backgroundColor: 'transparent',
                fontSize: '20px', cursor: 'pointer', color: '#999',
            }}
            >
                X
            </button>
            <h2 style={{
                borderBottom: '2px solid #333',
                paddingBottom: '10px',
                marginBottom: '20px',
            }}>
            사원 상세 정보
            </h2>
            <div style={{
                display:'flex',
                flexDirection:'column',
                gap:'15px'
            }}>
                <div style={{ display: 'flex'}}><span style={{width: '100px', fontWeight: 'bold', color: '#666' }}> 이름</span><span>{employee.name}</span></div>
                <div style={{ display: 'flex'}}><span style={{width: '100px', fontWeight: 'bold', color: '#666' }}> 조직/직책</span><span>{employee.part}/{employee.직책}</span></div>
                <div style={{ display: 'flex'}}><span style={{width: '100px', fontWeight: 'bold', color: '#666' }}> 메일/사번</span><span>{employee.이메일}/{employee.사번}</span></div>
                <div style={{ display: 'flex'}}><span style={{width: '100px', fontWeight: 'bold', color: '#666' }}> 입사 정보</span><span>{employee.입사일}</span></div>
            </div>
        </div>
        </div>
    );
}