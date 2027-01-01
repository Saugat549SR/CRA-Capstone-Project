
import {
  LayoutDashboard,
  TrendingUp,
  Building2,
  CloudSun,
  ChartNoAxesCombined,
  UsersRound,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
  {
    name: 'Executive Overview',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Economic Intelligence',
    path: '/economic-intelligence',
    icon: TrendingUp,
  },
  {
    name: 'Industry & Business',
    path: '/industry-analysis',
    icon: Building2,
  },
  {
    name: 'Climate Risk Analysis',
    path: '/climate-risk',
    icon: CloudSun,
  },
  {
    name: 'Predictive Analysis',
    path: '/predictive-analysis',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'Market Segmentation',
    path: '/market-segmentation',
    icon: UsersRound,
  },
  {
    name: 'Strategic Insights',
    path: '/strategic-insights',
    icon: Lightbulb,
  },
]

function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#123E49] text-white flex flex-col shrink-0">

      {/* Brand */}
      <div className="px-6 py-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-teal-500/20 flex items-center justify-center">
            <ShieldCheck size={26} className="text-teal-300" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-wide">
              CRA
            </h1>
            <p className="text-xs text-teal-200">
              Climate Risk Advisory
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mt-5 tracking-wider uppercase">
          Market Intelligence Platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">

        <p className="px-3 mb-4 text-[11px] font-semibold tracking-widest text-teal-200/70 uppercase">
          Analytics Workspace
        </p>

        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-teal-300" />
          <p className="text-xs text-slate-300">
            CRA Intelligence Platform
          </p>
        </div>

        <p className="text-[11px] text-slate-400 mt-2">
          Capstone Project 2026
        </p>
      </div>

    </aside>
  )
}

export default Sidebar
