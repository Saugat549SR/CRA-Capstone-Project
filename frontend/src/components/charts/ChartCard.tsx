import type { ReactNode } from 'react'

interface ChartCardProps {
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

function ChartCard({
  title,
  subtitle,
  children,
  className = '',
}: ChartCardProps) {
  return (
    <section
      className={`flex h-full min-w-0 flex-1 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {/* Chart header */}

      <div className="mb-5 shrink-0">

        <h2 className="text-lg font-semibold text-[#123E49]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}

      </div>

      {/* Chart content */}

      <div className="flex min-w-0 flex-1 flex-col">
        {children}
      </div>

    </section>
  )
}

export default ChartCard