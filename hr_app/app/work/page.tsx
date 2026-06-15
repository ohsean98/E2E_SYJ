//인사관리 탭
'use client'

import { useState, useEffect} from 'react';
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import style from 'styled-jsx/style';
import Link from 'next/dist/client/link';
import OrganizationChart from '@/components/OrganizationChart';


export default function Page() {
    const [isLoaded, setIsLoaded] = useState(false);
    //직원 테스트 데이터
    const employees = [

            {id: 1, name: '배종현', part:'인사', 직책:'팀장'},
            {id: 2, name: '오승헌', part:'인사', 직책:'팀원'},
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
            <div 
            key={employee.id}
            style = {{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '20px',
                backgroundColor: '#f9f9f9', 
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                justifyContent:'space-between',
                alignItems: 'center',

                opacity: isLoaded ? 1:0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s ease-out',
                transitionDelay: `${index * 100}ms`
            }}
            >
            <div>
            <h3 style={{ margin: '0 0 10px 0'}}>{employee.name}</h3>
            <p style={{ margin: '0 0 5px 0'}}>부서: {employee.part}</p>
            <p style={{ margin: 0}}>직책: {employee.직책}</p>
            </div>
            <div style = {{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#e0e0e0',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '12px',
                color: '#888',
                border: '1px solid #ccc',
            }}>
            사진
            </div>
            </div>
        ))}
            </div>        
        </main>
    </div>
</div>
)}