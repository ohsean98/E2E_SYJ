//최소 사이즈 기준이 필요. 페이지 크기에 따라 내부 구조가 변경됨. grid방식을 사용하는게 카드를 사용하는데 더 쉬움
'use client'; //브라우저 환경에서 작동하는 클라이언트 선언 
export interface Employee{ //page.tsx로부터 받아올 데이터와 함수 타입 정의
    id: number;
    name: string;
    part: string;
    직책: string;
    
    이메일?: string;
    사번?: number;
    입사일?: number;
}
interface EmployeeCardProps {
    employee: Employee;
    index: number;
    isLoaded: boolean;
    isHovered: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onClick: () => void;
}

export default function EmployeeCard({
    employee,
    index,
    isLoaded,
    isHovered,
    onMouseEnter,
    onMouseLeave,
    onClick,
}: EmployeeCardProps) {
    return (
        <div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
        style={{ //Next는 style 잘 안씀 div 안에 class name으로 선언하면 쓸 수 있음. taillwind css 안쓰고있다. style을 div안으로 tailwind 사용해서 변경 필요
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '20px',
            backgroundColor: '#ffffff',
            boxShadow: isHovered
            ? '0 8px 16px rgba(0, 0, 0, 0.15)'
            : '0 2px 4px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            opacity: isLoaded ? 1:0,
            transform: isLoaded
            ? (isHovered ? 'translateY(0) scale(1.03)' : 'translateY(0)')
            : 'translateY(20px)',
            transition: 'all 0.1s ease-out',
            transitionDelay: isHovered ?'0ms' :'${index * 150}ms',}}
       >
        <div>
            <h3 style={{margin: '0 0 10px 0'}}>{employee.name}</h3>
            <p style= {{margin: '0 0 5px 0'}}> 부서: {employee.part}</p>
            <p style={{ margin: 0}}> 직책: {employee.직책}</p>
        </div>
        <div style= {{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#b3adad',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'venter',
            fontSize: '12px',
            color: '#000000',
            border: '1px solid #000000',
        }}>
            사진

        </div>
        </div>
    );
}