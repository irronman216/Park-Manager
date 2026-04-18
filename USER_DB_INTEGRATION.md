# Park Manager: User-Side Database Integration Guide (PostgreSQL)

This document provides a comprehensive roadmap for integrating the User-Side frontend with a PostgreSQL database. The frontend is architected using **React Context** as the state management layer, which acts as the "Source of Truth" for all UI components.

---

## 1. Database Schema (Suggested)

### Core Identity & Preferences
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    avatar VARCHAR(512),
    tier VARCHAR(50) DEFAULT 'Gold',
    is_business BOOLEAN DEFAULT FALSE,
    balance DECIMAL(10, 2) DEFAULT 0.00
);

CREATE TABLE user_preferences (
    user_id INT PRIMARY KEY REFERENCES users(id),
    accessibility BOOLEAN DEFAULT FALSE,
    biometrics BOOLEAN DEFAULT FALSE,
    two_factor BOOLEAN DEFAULT FALSE,
    anpr_consent BOOLEAN DEFAULT TRUE,
    default_vehicle_id INT,
    notifications JSONB -- Channels, alerts, etc.
);
```

### Vehicles & Telemetry
```sql
CREATE TABLE user_vehicles (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    model VARCHAR(100),
    plate VARCHAR(20) UNIQUE,
    color VARCHAR(50),
    type VARCHAR(20), -- 'EV' or 'Standard'
    is_primary BOOLEAN DEFAULT FALSE
);

CREATE TABLE vehicle_telemetry (
    vehicle_id INT PRIMARY KEY REFERENCES user_vehicles(id),
    battery_level INT,
    range_km INT,
    status VARCHAR(50), -- 'parked', 'charging', 'driving'
    last_sync TIMESTAMP DEFAULT NOW()
);
```

### Sessions & Sequential Service Queue
```sql
CREATE TABLE sessions (
    id VARCHAR(50) PRIMARY KEY, -- e.g., 'TKT-8492'
    user_id INT REFERENCES users(id),
    vehicle_id INT REFERENCES user_vehicles(id),
    slot_id VARCHAR(20),
    entry_time TIMESTAMP DEFAULT NOW(),
    end_time TIMESTAMP,
    status VARCHAR(20), -- 'active', 'past'
    est_cost DECIMAL(10, 2)
);

CREATE TABLE active_services (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(50) REFERENCES sessions(id),
    name VARCHAR(100),
    status VARCHAR(50), -- 'In Progress', 'Queued', 'Done'
    duration INT, -- in minutes
    requested_at TIMESTAMP DEFAULT NOW()
);
```

---

## 2. Context Integration Points

The application is split into three main contexts in `src/context/`:

### A. UserContext.jsx
**Responsibility**: Profile details, Global settings, and Wallet transactions.
- `addMoney(amount)`: Should trigger a SQL transaction adding to `balance` and inserting into a `transactions` table.
- `deductMoney(amount)`: Used for automated parking charges.

### B. VehiclesContext.jsx
**Responsibility**: Vehicle CRUD and EV status updates.
- `setPrimaryVehicle(id)`: Should run a transaction resetting all other `is_primary` flags for that user to `false`.
- `updateEVStats(id, stats)`: Updates the `vehicle_telemetry` table.

### C. BookingsContext.jsx
**Responsibility**: Live Sessions and the Service Queue.
- `addServiceToSession(name, cost, duration)`: **Crucial**. If a service with `status='In Progress'` already exists for the session, this new record must be inserted with `status='Queued'`.
- `startSession()`: Called when a vehicle enters the facility.
- `completeSession()`: Called when `END SESSION` is triggered. Moves the session to `past` status.

---

## 3. Implementation Steps for Backend Developer

1.  **API Layer**: Create a central API service (e.g., `src/services/api.js`) to handle all `fetch` or `axios` requests.
2.  **Replace Mocks**:
    - Locate the `useEffect` hooks in each context.
    - Replace the `await new Promise(...)` simulations with real API calls like `const data = await api.get('/user/profile');`.
3.  **Handle Persistence**:
    - All state update methods (e.g., `setUser`, `setActiveSession`) should either use **Optimistic Updates** (update UI immediately, rollback if API fails) or wait for a successful response from the PostgreSQL database.
4.  **Sequential Queue Logic**:
    - The logic for shifting the next service from `Queued` to `In Progress` can be handled via a **database trigger** or a **background worker** that fires whenever a service status is updated to `Done`.

---

## 4. UI Connection
All components (Digital Twin, Live Hub, Services) are already connected to these contexts. Once the API calls are plugged into the 3 context files, the entire application will reflect real-time data automatically without requiring any changes to the UI code.
