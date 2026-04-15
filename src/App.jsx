import React, { use, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import OperatorLogin from './pages/OperatorLogin';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';
import AdminDashboard from './pages/admin/dashboard/AdminDashboard';
import FloorMap from './pages/admin/operations/FloorMap';
import TicketManagement from './pages/admin/operations/TicketManagement';
import ServiceHub from './pages/admin/operations/ServiceHub';
import StaffManagement from './pages/admin/management/StaffManagement';
import GateControl from './pages/admin/operations/GateControl';
import Security from './pages/admin/management/Security';
import Analytics from './pages/admin/management/Analytics';
import Settings from './pages/admin/settings/Settings';
import UserLayout from './layouts/UserLayout';
import UserHome from './pages/user/dashboard/UserHome';
import FindParking from './pages/user/parking/FindParking';
import MyBookings from './pages/user/parking/MyBookings';
import ParkPass from './pages/user/parking/ParkPass';
import LiveSession from './pages/user/parking/LiveSession';
import Wallet from './pages/user/account/Wallet';
import MyVehicles from './pages/user/account/MyVehicles';
import UserProfile from './pages/user/account/UserProfile';
import TermsPolicy from './pages/legal/TermsPolicy';
import SecurityPage from './pages/legal/SecurityPage';

// Employee Imports
import EmployeeLayout from './layouts/EmployeeLayout';
import EmployeeHome from './pages/employee/dashboard/EmployeeHome';
import ValetHome from './pages/employee/valet/ValetHome';
import ValetInspections from './pages/employee/valet/ValetInspections';
import ValetPerformance from './pages/employee/valet/ValetPerformance';
import ValetRoutingMap from './pages/employee/valet/ValetRoutingMap';
import ValetIncidentLog from './pages/employee/valet/ValetIncidentLog';
import KeyPegboard from './pages/employee/components/valet/KeyPegboard';
import SecurityHome from './pages/employee/security/SecurityHome';
import SecurityLogs from './pages/employee/security/SecurityLogs';
import LiveCameraHub from './pages/employee/security/LiveCameraHub';
import WatchlistVIPs from './pages/employee/security/WatchlistVIPs';
import ManualOverrides from './pages/employee/security/ManualOverrides';
import PatrolDispatch from './pages/employee/security/PatrolDispatch';
import SecurityLostFound from './pages/employee/security/SecurityLostFound';
import SecurityShifts from './pages/employee/security/SecurityShifts';
import ServiceHome from './pages/employee/service/ServiceHome';
import ActiveTaskboard from './pages/employee/service/ActiveTaskboard';
import EVCharging from './pages/employee/service/EVCharging';
import WashDetailing from './pages/employee/service/WashDetailing';
import HardwareAlerts from './pages/employee/service/HardwareAlerts';
import WorkOrderLogs from './pages/employee/service/WorkOrderLogs';
import ServiceShifts from './pages/employee/service/ServiceShifts';
import ManagerDashboard from './pages/employee/manager/ManagerDashboard';

import { ThemeProvider } from './context/ThemeContext';
import { isNewUser } from './Routes/user';
import { FacilityProvider } from './context/FacilityContext';
import { BookingsProvider } from './context/BookingsContext';
import { AdminProvider } from './context/AdminContext';
import { VehiclesProvider } from './context/VehiclesContext';
import { MaintenanceProvider } from './context/MaintenanceContext';
import { UserProvider } from './context/UserContext';

function App() {
  const [hasVehicle, setHasVehicle] = useState(false); // Toggle to true to test unlocked state
  useEffect(() => {
    isNewUser(setHasVehicle)
  }, [])
  
  return (
    <ThemeProvider>
      <UserProvider>
        <FacilityProvider>
          <VehiclesProvider>
            <BookingsProvider>
              <MaintenanceProvider>
                <AdminProvider>
                  <Router>
                    <div className="app-container">
                      <Routes>
                        {/* Secret Admin Route */}
                        <Route path="/operator" element={<OperatorLogin />} />

                        {/* Public Routes with Navbar */}
                        <Route element={<PublicLayout />}>
                          <Route path="/" element={<Home />} />
                          <Route path="/login" element={<Login />} />
                          <Route path="/terms" element={<TermsPolicy />} />
                          <Route path="/security" element={<SecurityPage />} />
                        </Route>

                        {/* User Routes with Sidebar */}
                        <Route path="/user" element={<UserLayout />}>
                          <Route index element={<Navigate to="home" replace />} />
                          <Route path="home" element={<UserHome />} />
                          <Route path="find-parking" element={<FindParking />} />
                          <Route path="bookings" element={<MyBookings />} />
                          <Route path="parkpass" element={<ParkPass />} />
                          <Route path="live" element={<LiveSession />} />
                          <Route path="wallet" element={<Wallet />} />
                          <Route path="vehicles" element={<MyVehicles />} />
                          <Route path="settings" element={<UserProfile />} />
                        </Route>

                        {/* Employee Routes with Sidebar */}
                        <Route path="/employee" element={<EmployeeLayout />}>
                          <Route index element={<Navigate to="home" replace />} />
                          <Route path="home" element={<EmployeeHome />} />
                          <Route path="valet" element={<ValetHome />} />
                          <Route path="valet/queue" element={<Navigate to="/employee/valet" replace />} />
                          <Route path="valet/keys" element={<KeyPegboard />} />
                          <Route path="valet/inspections" element={<ValetInspections />} />
                          <Route path="valet/performance" element={<ValetPerformance />} />
                          <Route path="valet/map" element={<ValetRoutingMap />} />
                          <Route path="valet/incidents" element={<ValetIncidentLog />} />
                          <Route path="valet/shifts" element={<Navigate to="/employee/home" replace />} />
                          <Route path="security" element={<SecurityHome />} />
                          <Route path="security/logs" element={<SecurityLogs />} />
                          <Route path="security/cameras" element={<LiveCameraHub />} />
                          <Route path="security/watchlist" element={<WatchlistVIPs />} />
                          <Route path="security/overrides" element={<ManualOverrides />} />
                          <Route path="security/patrol" element={<PatrolDispatch />} />
                          <Route path="security/lost-found" element={<SecurityLostFound />} />
                          <Route path="security/shifts" element={<SecurityShifts />} />
                          <Route path="service" element={<ServiceHome />} />
                          <Route path="service/tasks" element={<ActiveTaskboard />} />
                          <Route path="service/ev-charging" element={<EVCharging />} />
                          <Route path="service/wash-detailing" element={<WashDetailing />} />
                          <Route path="service/hardware-alerts" element={<HardwareAlerts />} />
                          <Route path="service/logs" element={<WorkOrderLogs />} />
                          <Route path="service/shifts" element={<ServiceShifts />} />
                          <Route path="manager" element={<ManagerDashboard />} />
                          <Route path="manager/map" element={<ManagerDashboard />} />
                          <Route path="manager/shifts" element={<ManagerDashboard />} />
                          <Route path="manager/incidents" element={<ManagerDashboard />} />
                          <Route path="manager/inventory" element={<ManagerDashboard />} />
                          <Route path="manager/compliance" element={<ManagerDashboard />} />
                          <Route path="manager/broadcast" element={<ManagerDashboard />} />
                        </Route>

                        {/* Admin Routes with Sidebar */}
                        <Route path="/admin" element={<AdminLayout />}>
                          <Route index element={<Navigate to="dashboard" replace />} />
                          <Route path="dashboard" element={<AdminDashboard />} />
                          <Route path="tickets" element={<TicketManagement />} />
                          <Route path="floors" element={<FloorMap />} />
                          <Route path="services" element={<ServiceHub />} />
                          <Route path="gates" element={<GateControl />} />
                          <Route path="security" element={<Security />} />
                          <Route path="analytics" element={<Analytics />} />
                          <Route path="staff" element={<StaffManagement />} />
                          <Route path="settings" element={<Settings />} />
                        </Route>
                      </Routes>
                    </div>
                  </Router>
                </AdminProvider>
              </MaintenanceProvider>
            </BookingsProvider>
          </VehiclesProvider>
        </FacilityProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
