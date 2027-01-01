
import type { LucideIcon } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string
  description: string
  icon: LucideIcon
  color?: 'teal' | 'blue' | 'amber' | 'purple'
}

const colorStyles = {
  teal: 'bg-teal-50 text-teal-700',
  blue: 'bg-blue-50 text-blue-700',
  amber: 'bg-amber-50 text-amber-700',
  purple: 'bg-purple-50 text-purple-700',
}

function KPICard({
  title,
  value,
  description,
  icon: Icon,
  color = 'teal',
}: KPICardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">

      <div className="flex items-start justify-between gap-3">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`p-3 rounded-xl ${colorStyles[color]}`}>
          <Icon size={22} />
        </div>

      </div>

      <h3 className="text-3xl font-bold text-[#123E49] mt-3 tracking-tight">
        {value}
      </h3>

      <p className="text-xs text-slate-500 mt-3 leading-relaxed">
        {description}
      </p>

    </div>
  )
}

export default KPICard
