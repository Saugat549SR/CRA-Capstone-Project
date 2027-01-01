
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import ChartCard from './ChartCard'

interface SegmentData {
  Cluster: number
  Segment_Name: string
  Total_Business_Count: number
}

interface SegmentDistributionChartProps {
  data: SegmentData[]
}

const SEGMENT_COLORS: Record<number, string> = {
  0: '#805AD5',
  1: '#E9A23B',
  2: '#2563EB',
  3: '#008B8B',
}

function SegmentDistributionChart({
  data,
}: SegmentDistributionChartProps) {
  const chartData = [...data]
    .sort(
      (a, b) =>
        b.Total_Business_Count - a.Total_Business_Count
    )
    .map((segment) => ({
      name: segment.Segment_Name,
      value: segment.Total_Business_Count,
      color: SEGMENT_COLORS[segment.Cluster] ?? '#94A3B8',
    }))

  const totalBusinesses = chartData.reduce(
    (sum, segment) => sum + segment.value,
    0
  )

  const formattedTotal = new Intl.NumberFormat('en-AU', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(totalBusinesses)

  return (
    <ChartCard
      title="Business Population by Market Segment"
      subtitle="Distribution across identified market segments"
    >
      <div className="relative h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="65%"
              outerRadius="90%"
              paddingAngle={2}
              stroke="none"
            >
              {chartData.map((segment) => (
                <Cell
                  key={segment.name}
                  fill={segment.color}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) =>
                Number(value).toLocaleString('en-AU')
              }
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-[#123E49]">
            {formattedTotal}
          </span>

          <span className="mt-1 text-xs text-slate-500">
            Total businesses
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {chartData.map((segment) => {
          const percentage =
            totalBusinesses > 0
              ? (segment.value / totalBusinesses) * 100
              : 0

          return (
            <div
              key={segment.name}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {segment.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {segment.value.toLocaleString('en-AU')}{' '}
                    businesses
                  </p>
                </div>
              </div>

              <span className="text-sm font-semibold text-[#123E49]">
                {percentage.toFixed(2)}%
              </span>
            </div>
          )
        })}
      </div>
    </ChartCard>
  )
}

export default SegmentDistributionChart
