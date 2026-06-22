'use client'

export default function Nav({setActiveTab}: {setActiveTab: (tab: string) => void}){
    return(
    <main className = "flex-1 p-5">
        <h1 className = "text-left mt-5 text-2xl">인사 관리</h1>
        <nav className = "flex gap-5">
            <button className = "text-left mt-2.5 text-lg cursor-pointer" onClick={() => setActiveTab('employeeList')}>
                직원 목록
            </button>
            <button className = "text-left mt-2.5 text-lg cursor-pointer" onClick={() => setActiveTab('organizationChart')}>
                조직도
            </button>            
        </nav>  
    </main>
    )
}