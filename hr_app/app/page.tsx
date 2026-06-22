'use client'

import Header from '@/components/Header'
import SideBar from  '@/components/SideBar'
import DashboardChart from '@/components/DashboardChart'
import { useState } from 'react';
import EmployeeList from '@/components/EmployeeList';
import OrganizationChart from '@/components/OrganizationChart';
import WorkMain from '@/components/WorkMain';
import Nav from '@/components/Nav';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboardchart');
  const renderContent = () => {
    if (activeTab === 'employeeList') return <h1><Nav setActiveTab={setActiveTab}/><EmployeeList /></h1>;
    if (activeTab === 'organizationChart') return <h1><Nav setActiveTab={setActiveTab}/><OrganizationChart setActiveTab={setActiveTab} /></h1>;
    if (activeTab === 'dashboardchart') return <h1><DashboardChart /></h1>
    if (activeTab === 'workmain') return <h1><WorkMain /></h1>
  }
  return (
    <div className = "flex flex-col min-h-screen">
          <Header setActiveTab={setActiveTab}/>
          <div className = "flex flex-1">
          <SideBar setActiveTab={setActiveTab}/> 
          <main className = "flex-1 p-5">
            {renderContent()}
             </main>
        </div>
    </div>
    );
  }
// white space 옵션 확인
// overflow x auto 옵션 확인
// 