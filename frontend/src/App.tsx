
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'
import Overview from './pages/Overview'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<DashboardLayout />}>

          <Route index element={<Overview />} />

          <Route
            path="*"
            element={
              <div className="bg-white rounded-xl border border-slate-200 p-8">
                <h2 className="text-xl font-semibold text-[#123E49]">
                  Dashboard Under Development
                </h2>

                <p className="text-slate-500 mt-2">
                  This analytical module will be available soon.
                </p>
              </div>
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
