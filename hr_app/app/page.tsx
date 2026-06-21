import Header from '@/components/Header'
import SideBar from  '@/components/SideBar'
import DashboardChart from '@/components/DashboardChart'

export default function Home() { 
  return (
    <div className = "flex flex-col min-h-screen">
      <Header />
      <div className = "flex flex-1">
      <SideBar />
      <main className = "flex-1 p-0">
        <DashboardChart />
      </main>

    </div>
  </div>
  )
}