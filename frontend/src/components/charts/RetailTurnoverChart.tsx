
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import ChartCard from './ChartCard'

interface RetailTurnoverRecord {
  Date: string
  'Actual Retail Turnover': number
  'Predicted Retail Turnover': number
}

interface RetailTurnoverChartProps {
  data: RetailTurnoverRecord[]
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-AU', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function formatNumber(value: number) {
  return value.toLocaleString('en-AU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function RetailTurnoverChart({
  data,
}: RetailTurnoverChartProps) {

  // Arrange observations in chronological order
  const sortedData = [...data].sort(
    (a, b) =>
      new Date(a.Date).getTime() -
      new Date(b.Date).getTime()
  )

  // Preserve gaps between missing quarterly observations
  const chartData: {
    date: string
    actual: number | null
    predicted: number | null
  }[] = []

  sortedData.forEach((row, index) => {

    if (index > 0) {
      const previous = new Date(sortedData[index - 1].Date)
      const current = new Date(row.Date)

      const monthDifference =
        (current.getUTCFullYear() -
          previous.getUTCFullYear()) * 12 +
        current.getUTCMonth() -
        previous.getUTCMonth()

      if (monthDifference > 3) {
        chartData.push({
          date: 'Missing period',
          actual: null,
          predicted: null,
        })
      }
    }

    chartData.push({
      date: formatDate(row.Date),
      actual: row['Actual Retail Turnover'],
      predicted: row['Predicted Retail Turnover'],
    })
  })

  const latest = sortedData[sortedData.length - 1]

  if (!latest) {
    return (
      <ChartCard
        title="Retail Turnover Performance"
        subtitle="Actual versus predicted retail turnover"
      >
        <div className="flex h-80 items-center justify-center text-sm text-slate-500">
          No retail turnover data available.
        </div>
      </ChartCard>
    )
  }

  const latestActual = latest['Actual Retail Turnover']
  const latestPredicted = latest['Predicted Retail Turnover']

  const predictionError =
    latestActual !== 0
      ? Math.abs(latestActual - latestPredicted) /
        Math.abs(latestActual) * 100
      : null

  return (

    <ChartCard
      title="Retail Turnover Performance"
      subtitle="Historical actuals and machine learning predictions"
    >

      {/* Latest quarterly observations */}

      <div className="grid grid-cols-2 gap-3 mb-6">

        <div className="rounded-lg bg-blue-50 p-4">

          <p className="text-xs font-medium text-blue-700">
            Latest Actual
          </p>

          <p className="mt-2 text-xl font-bold text-[#123E49]">
            {formatNumber(latestActual)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {formatDate(latest.Date)}
          </p>

        </div>

        <div className="rounded-lg bg-teal-50 p-4">

          <p className="text-xs font-medium text-teal-700">
            Latest Predicted
          </p>

          <p className="mt-2 text-xl font-bold text-[#123E49]">
            {formatNumber(latestPredicted)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {formatDate(latest.Date)}
          </p>

        </div>

      </div>

      {/* Actual and predicted turnover chart */}

      <div className="h-[320px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart
            data={chartData}
            margin={{
              top: 15,
              right: 15,
              left: 5,
              bottom: 15,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E2E8F0"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
              minTickGap={30}
            />

            <YAxis
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) =>
                `${(value / 1000).toFixed(0)}k`
              }
              domain={['auto', 'auto']}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '10px',
                fontSize: '12px',
              }}
            />

            <Legend
              wrapperStyle={{
                fontSize: '12px',
                paddingTop: '15px',
              }}
            />

            <Line
              type="linear"
              dataKey="actual"
              name="Actual Turnover"
              stroke="#2563EB"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5 }}
              connectNulls={false}
            />

            <Line
              type="linear"
              dataKey="predicted"
              name="Predicted Turnover"
              stroke="#008B8B"
              strokeWidth={2.5}
              strokeDasharray="5 4"
              dot={false}
              activeDot={{ r: 5 }}
              connectNulls={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* Latest prediction error */}

      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">

        <div className="flex items-center justify-between gap-3">

          <p className="text-sm font-medium text-slate-600">
            Latest Prediction Error
          </p>

          <span className="text-lg font-bold text-[#123E49]">
            {predictionError === null
              ? 'N/A'
              : `${predictionError.toFixed(2)}%`}
          </span>

        </div>

        <p className="mt-2 text-xs text-slate-500">
          Absolute percentage difference between actual
          and predicted turnover for the latest observation.
        </p>

      </div>

      <p className="mt-4 text-xs text-slate-400">
        Source: Retail turnover ML predictions.
        Values use the original dataset units.
        Missing quarterly observations are not interpolated.
      </p>

    </ChartCard>

  )

}

export default RetailTurnoverChart
