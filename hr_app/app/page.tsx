import Header from '@/components/Header'
import SideBar from  '@/components/SideBar'
import DashboardChart from '@/components/DashboardChart'

export default function Home() { 
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
      <Header />
      <div style={{ display: 'flex', flex: 1}}>
      <SideBar />
      <main style={{ flex: 1, padding: '0px'}}>
        <DashboardChart />
      </main>

    </div>
  </div>
  )
}