
import { ChevronRight, Globe2, UserRound } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/': 'Executive Overview',
  '/economic-intelligence': 'Economic Intelligence',
  '/industry-analysis': 'Industry & Business',
  '/climate-risk': 'Climate Risk Analysis',
  '/predictive-analysis': 'Predictive Analysis',
  '/market-segmentation': 'Market Segmentation',
  '/strategic-insights': 'Strategic Insights',
}

function Header() {
  const location = useLocation()

  const currentPage =
    pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">

      {/* Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <ChevronRight size={13} />
          <span className="text-teal-700 font-medium">
            {currentPage}
          </span>
        </div>

        <h2 className="text-xl font-semibold text-[#123E49] mt-1">
          {currentPage}
        </h2>
      </div>

      {/* Workspace information */}
      <div className="flex items-center gap-5">

        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Globe2 size={16} className="text-teal-700" />

          <span className="text-xs font-medium text-slate-600">
            Australian Market Intelligence
          </span>
        </div>

        <div className="h-9 w-px bg-slate-200" />

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
            <UserRound size={20} className="text-teal-700" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              CRA Workspace
            </p>

            <p className="text-xs text-slate-500">
              Analytics Platform
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header
