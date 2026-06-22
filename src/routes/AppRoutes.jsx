import { Routes, Route } from 'react-router-dom'

import Dashboard from '../pages/Dashboard'
import Devices from '../pages/Devices'
import DeviceDetails from '../pages/DeviceDetails'
import Analytics from '../pages/Analytics'
import Alerts from '../pages/Alerts'
import RootCause from '../pages/RootCause'
import Maintenance from '../pages/Maintenance'
import Settings from '../pages/Settings'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/devices" element={<Devices />} />
      <Route path="/device/:id" element={<DeviceDetails />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/alerts" element={<Alerts />} />
      <Route path="/root-cause" element={<RootCause />} />
      <Route path="/maintenance" element={<Maintenance />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  )
}