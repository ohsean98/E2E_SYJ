//인사관리 탭
'use client'

import { useState, useEffect} from 'react';
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import style from 'styled-jsx/style';
import OrganizationChart from '@/components/OrganizationChart';
import EmployeeList from '@/components/EmployeeList';
import Nav from './Nav';




export default function HrMain() {
    const [isLoaded, setIsLoaded] = useState(false);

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
    <main className = "flex-1 p-5">
        <h1><Nav setActiveTab={setActiveTab} /></h1>
        {renderContent()}      
    </main>
);
}