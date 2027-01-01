
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">

      {/* Sidebar */}
      <div className="shrink-0 overflow-y-auto">
        <Sidebar />
      </div>

      {/* Main workspace */}
      <div className="flex flex-1 flex-col min-w-0">

        <Header />

        {/* Dynamic page content */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout
