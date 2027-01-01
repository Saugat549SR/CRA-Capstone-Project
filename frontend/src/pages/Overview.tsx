import { useEffect, useState } from 'react'

import {
  Building2,
  Layers,
  UsersRound,
  ChartNoAxesCombined,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import KPICard from '../components/KPICard'

import SegmentDistributionChart from '../components/charts/SegmentDistributionChart'

import RetailTurnoverChart from '../components/charts/RetailTurnoverChart'

import {
  getOverviewMetrics,
  getMarketSegmentProfiles,
  getRetailPredictions,
} from '../services/analyticsService'

import type {
  OverviewMetrics,
  MarketSegmentProfile,
} from '../types/analytics'

type RetailPredictions = Awaited<
  ReturnType<typeof getRetailPredictions>
>

function Overview() {

  // Executive overview states

  const [metrics, setMetrics] =
    useState<OverviewMetrics | null>(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] =
    useState<string | null>(null)


  // Market segmentation states

  const [segments, setSegments] =
    useState<MarketSegmentProfile[]>([])

  const [segmentError, setSegmentError] =
    useState<string | null>(null)

  const [segmentLoading, setSegmentLoading] =
    useState(true)


  // Retail turnover prediction states

  const [predictions, setPredictions] =
    useState<RetailPredictions>([])

  const [retailError, setRetailError] =
    useState<string | null>(null)

  const [retailLoading, setRetailLoading] =
    useState(true)


  // Load executive overview metrics

  useEffect(() => {

    let active = true

    async function loadMetrics() {

      try {

        const data = await getOverviewMetrics()

        if (active) {
          setMetrics(data)
        }

      } catch (err) {

        console.error(err)

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load analytical data'
          )
        }

      } finally {

        if (active) {
          setLoading(false)
        }

      }

    }

    void loadMetrics()

    return () => {
      active = false
    }

  }, [])


  // Load market segmentation profiles

  useEffect(() => {

    let active = true

    async function loadSegments() {

      try {

        setSegmentLoading(true)
        setSegmentError(null)

        const data = await getMarketSegmentProfiles()

        if (active) {
          setSegments(data)
        }

      } catch (err) {

        console.error(err)

        if (active) {
          setSegmentError(
            err instanceof Error
              ? err.message
              : 'Failed to load market segmentation data'
          )
        }

      } finally {

        if (active) {
          setSegmentLoading(false)
        }

      }

    }

    void loadSegments()

    return () => {
      active = false
    }

  }, [])


  // Load retail turnover predictions

  useEffect(() => {

    let active = true

    async function loadPredictions() {

      try {

        setRetailLoading(true)
        setRetailError(null)

        const data = await getRetailPredictions()

        if (active) {
          setPredictions(data)
        }

      } catch (err) {

        console.error(err)

        if (active) {
          setRetailError(
            err instanceof Error
              ? err.message
              : 'Failed to load retail turnover predictions'
          )
        }

      } finally {

        if (active) {
          setRetailLoading(false)
        }

      }

    }

    void loadPredictions()

    return () => {
      active = false
    }

  }, [])


  return (

    <div className="space-y-8">

      {/* Page introduction */}

      <section>

        <p className="text-sm font-semibold text-teal-700 uppercase tracking-wider">
          Market Intelligence
        </p>

        <h1 className="text-3xl font-bold text-[#123E49] mt-2">
          Executive Overview
        </h1>

        <p className="text-slate-500 mt-2">
          Explore Australian market trends, business dynamics,
          climate indicators and machine learning insights.
        </p>

      </section>


      {/* KPI loading state */}

      {loading && (

        <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center gap-3">

          <LoaderCircle
            className="animate-spin text-teal-700"
            size={32}
          />

          <p className="text-slate-500">
            Loading analytical datasets...
          </p>

        </div>

      )}


      {/* KPI error state */}

      {error && (

        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-xl p-6"
        >

          <div className="flex items-center gap-2 text-red-700">

            <AlertCircle size={22} />

            <h2 className="font-semibold">
              Data Loading Error
            </h2>

          </div>

          <p className="text-red-600 mt-2 text-sm">
            {error}
          </p>

        </div>

      )}


      {/* Dynamic KPI cards */}

      {!loading && !error && metrics && (

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          <KPICard
            title="Business Population"
            value={metrics.totalBusinesses.toLocaleString('en-AU')}
            description="Businesses across analysed Australian industries"
            icon={Building2}
            color="teal"
          />

          <KPICard
            title="Industries Analysed"
            value={metrics.totalIndustries.toString()}
            description="Australian industry divisions"
            icon={Layers}
            color="blue"
          />

          <KPICard
            title="Market Segments"
            value={metrics.totalSegments.toString()}
            description="Identified using K-Means clustering"
            icon={UsersRound}
            color="purple"
          />

          <KPICard
            title="Retail Model R²"
            value={metrics.rSquared.toFixed(3)}
            description="Calculated from exported retail turnover predictions"
            icon={ChartNoAxesCombined}
            color="amber"
          />

        </section>

      )}


      {/* Market intelligence charts */}

      <section className="space-y-4">

        <div>

          <h2 className="text-xl font-bold text-[#123E49]">
            Market Intelligence Summary
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Explore Australian market segments and retail
            turnover predictive performance.
          </p>

        </div>


        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">


          {/* Market segmentation chart container */}

          <div className="min-w-0 flex flex-col">


            {/* Segmentation loading state */}

            {segmentLoading && (

              <div className="flex-1 bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center gap-3">

                <LoaderCircle
                  className="animate-spin text-teal-700"
                  size={28}
                />

                <p className="text-sm text-slate-500">
                  Loading market segmentation data...
                </p>

              </div>

            )}


            {/* Segmentation error state */}

            {segmentError && (

              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-xl p-6"
              >

                <div className="flex items-center gap-2 text-red-700">

                  <AlertCircle size={20} />

                  <h3 className="font-semibold">
                    Market Segmentation Error
                  </h3>

                </div>

                <p className="text-sm text-red-600 mt-2">
                  {segmentError}
                </p>

              </div>

            )}


            {/* Empty segmentation state */}

            {!segmentLoading &&
              !segmentError &&
              segments.length === 0 && (

                <div className="bg-white rounded-xl border border-slate-200 p-8">

                  <p className="text-sm text-slate-500">
                    No market segmentation data available.
                  </p>

                </div>

              )}


            {/* Market segment distribution chart */}

            {!segmentLoading &&
              !segmentError &&
              segments.length > 0 && (

                <SegmentDistributionChart
                  data={segments}
                />

              )}

          </div>


          {/* Retail turnover chart container */}

          <div className="min-w-0 flex flex-col">


            {/* Retail prediction loading state */}

            {retailLoading && (

              <div className="flex-1 bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center gap-3">

                <LoaderCircle
                  className="animate-spin text-teal-700"
                  size={28}
                />

                <p className="text-sm text-slate-500">
                  Loading retail turnover predictions...
                </p>

              </div>

            )}


            {/* Retail prediction error state */}

            {retailError && (

              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-xl p-6"
              >

                <div className="flex items-center gap-2 text-red-700">

                  <AlertCircle size={20} />

                  <h3 className="font-semibold">
                    Retail Prediction Error
                  </h3>

                </div>

                <p className="text-sm text-red-600 mt-2">
                  {retailError}
                </p>

              </div>

            )}


            {/* Empty retail prediction state */}

            {!retailLoading &&
              !retailError &&
              predictions.length === 0 && (

                <div className="bg-white rounded-xl border border-slate-200 p-8">

                  <p className="text-sm text-slate-500">
                    No retail turnover predictions available.
                  </p>

                </div>

              )}


            {/* Retail turnover prediction chart */}

            {!retailLoading &&
              !retailError &&
              predictions.length > 0 && (

                <RetailTurnoverChart
                  data={predictions}
                />

              )}

          </div>

        </div>

      </section>


      {/* Data source indicator */}

      {!loading &&
        !error &&
        metrics &&
        !segmentLoading &&
        !segmentError &&
        segments.length > 0 &&
        !retailLoading &&
        !retailError &&
        predictions.length > 0 && (

          <div className="flex items-center gap-2 text-xs text-slate-500">

            <span className="w-2 h-2 rounded-full bg-teal-500" />

            Data loaded from processed analytical datasets

          </div>

        )}

    </div>

  )

}

export default Overview