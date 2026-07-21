import axios from 'axios';

// ----------------------------------------------------
// SECURITY MODULE - POSTGRESQL INTEGRATION LAYER
// ----------------------------------------------------
// This service abstracts all API calls for the Security module.
// When the backend is ready, replace the mock returns with actual axios.get() calls.
// Base URL can be configured in .env as VITE_API_URL

const API_BASE = '/api/v1/security';

// -- 1. GATE ACCESS LOGS --
export const fetchGateLogs = async (filters) => {
    // return (await axios.get(`${API_BASE}/gate-logs`, { params: filters })).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

export const flagGateLog = async (id, reason) => {
    // return (await axios.post(`${API_BASE}/gate-logs/${id}/flag`, { reason })).data;
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
};

// -- 2. MY SHIFTS & SCHEDULES --
export const fetchMyShifts = async (employeeId) => {
    // return (await axios.get(`${API_BASE}/shifts/${employeeId}`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

export const swapShiftRequest = async (shiftId, targetEmployeeId, reason) => {
    // return (await axios.post(`${API_BASE}/shifts/${shiftId}/swap`, { targetEmployeeId, reason })).data;
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
};

// -- 3. INCIDENT REPORTING --
export const fetchIncidents = async (filters) => {
    // return (await axios.get(`${API_BASE}/incidents`, { params: filters })).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

export const reportIncident = async (payload) => {
    // return (await axios.post(`${API_BASE}/incidents`, payload)).data;
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
};

// -- 4. LIVE CAMERAS --
export const fetchCameras = async () => {
    // return (await axios.get(`${API_BASE}/cameras`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 5. VISITOR MANAGEMENT --
export const fetchVisitors = async () => {
    // return (await axios.get(`${API_BASE}/visitors`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 6. PATROL CHECKPOINTS --
export const fetchPatrols = async () => {
    // return (await axios.get(`${API_BASE}/patrols`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

export const scanCheckpoint = async (checkpointId) => {
    // return (await axios.post(`${API_BASE}/patrols/scan`, { checkpointId })).data;
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
};

// -- 7. WATCHLIST & VIPS --
export const fetchWatchlist = async () => {
    // return (await axios.get(`${API_BASE}/watchlist`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 8. MANUAL OVERRIDES --
export const fetchOverrides = async () => {
    // return (await axios.get(`${API_BASE}/overrides`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 9. EXCEPTION LOGS --
export const fetchExceptionLogs = async () => {
    // return (await axios.get(`${API_BASE}/exceptions`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 10. LOST AND FOUND --
export const fetchLostAndFound = async () => {
    // return (await axios.get(`${API_BASE}/lost-found`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

// -- 11. BROADCASTS --
export const fetchBroadcasts = async () => {
    // return (await axios.get(`${API_BASE}/broadcasts`)).data;
    return new Promise(resolve => setTimeout(() => resolve(null), 300));
};

export const sendBroadcast = async (payload) => {
    // return (await axios.post(`${API_BASE}/broadcasts`, payload)).data;
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
};
