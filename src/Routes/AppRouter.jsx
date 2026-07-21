import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import UnderConstruction from '../components/UnderConstruction';

// ═══════════════════════════════════════════════════
// CONTEXT PROVIDERS — Loaded per role group
// ═══════════════════════════════════════════════════
import { UserProvider } from '../context/USER/UserContext';
import { FacilityProvider } from '../context/FacilityContext';
import { VehiclesProvider } from '../context/USER/VehiclesContext';
import { BookingsProvider } from '../context/USER/BookingsContext';
import { AdminProvider } from '../context/ADMIN/AdminContext';
import { EmployeeServiceHubProvider } from '../context/EMPLOYEE/EmployeeServiceHUB';
import { SettingsProvider } from '../context/ADMIN/SettingsContext';
import { TicketsProvider } from '../context/EMPLOYEE/OPERATIONS/TicketsContext';
import { StaffProvider } from '../context/ADMIN/StaffContext';
import { OperationsProvider } from '../context/EMPLOYEE/OPERATIONS/OperationsContext';
import { ValetProvider } from '../context/EMPLOYEE/VALET/ValetContext';

// ═══════════════════════════════════════════════════
// LAZY-LOADED PAGES — Only loaded when the route is hit
// ═══════════════════════════════════════════════════

// -- Layouts --
const PublicLayout = lazy(() => import('../layouts/PublicLayout'));
const UserLayout = lazy(() => import('../layouts/UserLayout'));
const AdminLayout = lazy(() => import('../layouts/AdminLayout'));
const EmployeeLayout = lazy(() => import('../layouts/EmployeeLayout'));

// -- Public Pages --
const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Login'));
const OperatorLogin = lazy(() => import('../pages/OperatorLogin'));
const TermsPolicy = lazy(() => import('../pages/legal/TermsPolicy'));
const SecurityPage = lazy(() => import('../pages/legal/SecurityPage'));
const ContactPage = lazy(() => import('../pages/legal/ContactPage'));

// -- User Pages --
const UserHome = lazy(() => import('../pages/user/dashboard/UserHome'));
const FindParking = lazy(() => import('../pages/user/parking/FindParking'));
const MyBookings = lazy(() => import('../pages/user/parking/MyBookings'));
const ParkPass = lazy(() => import('../pages/user/parking/ParkPass'));
const LiveSession = lazy(() => import('../pages/user/parking/LiveSession'));
const Services = lazy(() => import('../pages/user/parking/Services'));
const Wallet = lazy(() => import('../pages/user/account/Wallet'));
const MyVehicles = lazy(() => import('../pages/user/account/MyVehicles'));
const UserProfile = lazy(() => import('../pages/user/account/UserProfile'));

// -- Admin Pages --
const AdminDashboard = lazy(() => import('../pages/admin/dashboard/AdminDashboard'));
const FloorMap = lazy(() => import('../pages/admin/operations/FloorMap'));
const TicketManagement = lazy(() => import('../pages/admin/operations/TicketManagement'));
const ServiceHub = lazy(() => import('../pages/admin/operations/ServiceHub'));
const GateControl = lazy(() => import('../pages/admin/operations/GateControl'));
const StaffManagement = lazy(() => import('../pages/admin/management/StaffManagement'));
const Security = lazy(() => import('../pages/admin/management/Security'));
const Analytics = lazy(() => import('../pages/admin/management/Analytics'));
const Settings = lazy(() => import('../pages/admin/settings/Settings'));

// -- Employee Pages --
const EmployeeHome = lazy(() => import('../pages/employee/dashboard/EmployeeHome'));
const ValetHome = lazy(() => import('../pages/employee/valet/ValetHome'));
const ValetInspections = lazy(() => import('../pages/employee/valet/ValetInspections'));
const ValetPerformance = lazy(() => import('../pages/employee/valet/ValetPerformance'));
const ValetRoutingMap = lazy(() => import('../pages/employee/valet/ValetRoutingMap'));
const ValetIncidentLog = lazy(() => import('../pages/employee/valet/ValetIncidentLog'));
const KeyPegboard = lazy(() => import('../pages/employee/components/valet/KeyPegboard'));
const SecurityHome = lazy(() => import('../pages/employee/security/SecurityHome'));
const LiveCameras = lazy(() => import('../pages/employee/security/LiveCameras'));
const GateAccessLog = lazy(() => import('../pages/employee/security/GateAccessLog'));
const VisitorManagement = lazy(() => import('../pages/employee/security/VisitorManagement'));
const IncidentReporting = lazy(() => import('../pages/employee/security/IncidentReporting'));
const WatchlistVIP = lazy(() => import('../pages/employee/security/WatchlistVIP'));
const ManualOverrides = lazy(() => import('../pages/employee/security/ManualOverrides'));
const PatrolCheckpoints = lazy(() => import('../pages/employee/security/PatrolCheckpoints'));
const MyShifts = lazy(() => import('../pages/employee/security/MyShifts'));
const ExceptionLogs = lazy(() => import('../pages/employee/security/ExceptionLogs'));
const LostAndFound = lazy(() => import('../pages/employee/security/LostAndFound'));
const Broadcasts = lazy(() => import('../pages/employee/security/Broadcasts'));
const ServiceHome = lazy(() => import('../pages/employee/service/ServiceHome'));
const ActiveTaskboard = lazy(() => import('../pages/employee/service/ActiveTaskboard'));
const EVCharging = lazy(() => import('../pages/employee/service/EVCharging'));
const WashDetailing = lazy(() => import('../pages/employee/service/WashDetailing'));
const HardwareAlerts = lazy(() => import('../pages/employee/service/HardwareAlerts'));
const WorkOrderLogs = lazy(() => import('../pages/employee/service/WorkOrderLogs'));
const ServiceShifts = lazy(() => import('../pages/employee/service/ServiceShifts'));
const ManagerDashboard = lazy(() => import('../pages/employee/manager/ManagerDashboard'));


// ═══════════════════════════════════════════════════
// LOADING FALLBACK — Shown while a chunk is fetching
// ═══════════════════════════════════════════════════
const LoadingFallback = () => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: '#050505',
        color: '#FFD700',
        fontFamily: 'Inter, system-ui, sans-serif',
        flexDirection: 'column',
        gap: '20px'
    }}>
        <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(255, 215, 0, 0.2)',
            borderTop: '3px solid #FFD700',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
        }} />
        <span style={{ fontSize: '0.9rem', fontWeight: '600', letterSpacing: '1px' }}>LOADING...</span>
    </div>
);


// ═══════════════════════════════════════════════════
// WRAPPER COMPONENTS — Inject only necessary contexts
// ═══════════════════════════════════════════════════
import { LegalProvider } from '../context/LegalContext';

/** Wraps Public routes with Public-specific contexts */
const PublicContextWrapper = ({ children }) => (
    <LegalProvider>
        {children}
    </LegalProvider>
);

/** Wraps User routes with User-specific contexts */
const UserContextWrapper = ({ children }) => (
    <UserProvider>
        <FacilityProvider>
            <VehiclesProvider>
                <BookingsProvider>
                    {children}
                </BookingsProvider>
            </VehiclesProvider>
        </FacilityProvider>
    </UserProvider>
);

/** Wraps Admin routes with Admin-specific contexts */
const AdminContextWrapper = ({ children }) => (
    <AdminProvider>
        <FacilityProvider>
            <SettingsProvider>
                <TicketsProvider>
                    <StaffProvider>
                        <OperationsProvider>
                            {children}
                        </OperationsProvider>
                    </StaffProvider>
                </TicketsProvider>
            </SettingsProvider>
        </FacilityProvider>
    </AdminProvider>
);

import { SecurityProvider } from '../context/EMPLOYEE/SECURITY/SecurityContext';

/** Wraps Employee routes with Employee-specific contexts */
const EmployeeContextWrapper = ({ children }) => (
    <AdminProvider>
        <FacilityProvider>
            <EmployeeServiceHubProvider>
                <SettingsProvider>
                    <TicketsProvider>
                        <StaffProvider>
                            <OperationsProvider>
                                <ValetProvider>
                                    <SecurityProvider>
                                        {children}
                                    </SecurityProvider>
                                </ValetProvider>
                            </OperationsProvider>
                        </StaffProvider>
                    </TicketsProvider>
                </SettingsProvider>
            </EmployeeServiceHubProvider>
        </FacilityProvider>
    </AdminProvider>
);


// ═══════════════════════════════════════════════════
// APP ROUTER — Central routing hub
// ═══════════════════════════════════════════════════
const AppRouter = () => {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <Routes>
                {/* Secret Operator Route */}
                <Route path="/operator" element={<OperatorLogin />} />

                {/* ─── PUBLIC ROUTES (No contexts needed) ─── */}
                <Route element={
                    <PublicContextWrapper>
                        <PublicLayout />
                    </PublicContextWrapper>
                }>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/terms" element={<TermsPolicy />} />
                    <Route path="/security" element={<SecurityPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                </Route>

                {/* ─── USER ROUTES (UserProvider + FacilityProvider + VehiclesProvider + BookingsProvider) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['user']} />}>
                    <Route path="/user" element={
                        <UserContextWrapper>
                            <UserLayout />
                        </UserContextWrapper>
                    }>
                        <Route index element={<Navigate to="home" replace />} />
                        <Route path="home" element={<UserHome />} />
                        <Route path="find-parking" element={<FindParking />} />
                        <Route path="bookings" element={<MyBookings />} />
                        <Route path="services" element={<Services />} />
                        <Route path="parkpass" element={<ParkPass />} />
                        <Route path="live" element={<LiveSession />} />
                        <Route path="wallet" element={<Wallet />} />
                        <Route path="vehicles" element={<MyVehicles />} />
                        <Route path="settings" element={<UserProfile />} />
                    </Route>
                </Route>

                {/* ─── EMPLOYEE ROUTES (AdminProvider + FacilityProvider + MaintenanceProvider) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
                    <Route path="/employee" element={
                        <EmployeeContextWrapper>
                            <EmployeeLayout />
                        </EmployeeContextWrapper>
                    }>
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
                        <Route path="security/cameras" element={<LiveCameras />} />
                        <Route path="security/gate-logs" element={<GateAccessLog />} />
                        <Route path="security/visitors" element={<VisitorManagement />} />
                        <Route path="security/incidents" element={<IncidentReporting />} />
                        <Route path="security/watchlist" element={<WatchlistVIP />} />
                        <Route path="security/overrides" element={<ManualOverrides />} />
                        <Route path="security/patrol" element={<PatrolCheckpoints />} />
                        <Route path="security/logs" element={<ExceptionLogs />} />
                        <Route path="security/lost-found" element={<LostAndFound />} />
                        <Route path="security/broadcasts" element={<Broadcasts />} />
                        <Route path="security/shifts" element={<MyShifts />} />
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
                        <Route path="manager/performance" element={<ManagerDashboard />} />
                        <Route path="manager/incidents" element={<ManagerDashboard />} />
                        <Route path="manager/inventory" element={<ManagerDashboard />} />
                        <Route path="manager/compliance" element={<ManagerDashboard />} />
                        <Route path="manager/reports" element={<ManagerDashboard />} />
                        <Route path="manager/broadcast" element={<ManagerDashboard />} />
                    </Route>
                </Route>

                {/* ─── ADMIN ROUTES (AdminProvider + FacilityProvider + MaintenanceProvider) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                    <Route path="/admin" element={
                        <AdminContextWrapper>
                            <AdminLayout />
                        </AdminContextWrapper>
                    }>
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
                </Route>
            </Routes>
        </Suspense>
    );
};

export default AppRouter;
