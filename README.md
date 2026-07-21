# Park Manager

Park Manager is a comprehensive, multi-role web application designed for modern parking facility management. Built with React and Vite, it provides dedicated interfaces and workflows for regular users, employees, and administrators.

## Features

### 🚗 User Portal
- **Dashboard:** Overview of parking status and recent activities.
- **Find Parking & Bookings:** Locate available spots and manage reservations.
- **ParkPass:** Digital pass for seamless entry and exit.
- **Live Session:** Real-time tracking of active parking sessions.
- **Vehicle & Wallet Management:** Manage registered vehicles and account balance.

### 👮 Employee Portal
- **Valet Operations:** Queue management, key pegboard, inspections, and routing maps.
- **Security:** Live camera feeds, visitor management, gate access logs, and incident reporting.
- **Service Hub:** Active taskboards for EV charging, wash & detailing, and hardware alerts.
- **Manager Dashboard:** Oversee shifts, performance, compliance, and reports.

### ⚙️ Admin Portal
- **Operations:** Interactive floor maps, ticket management, and gate control.
- **Management:** Staff management, system-wide analytics, and security overviews.
- **Settings:** Facility configuration and system settings.

## Tech Stack

- **Frontend Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **HTTP Client:** [Axios](https://axios-http.com/)

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd "Park Manager"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   *(Note: If you are on Windows and encounter execution policy errors, you can run `npm.cmd install`)*

### Running the App

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port specified by Vite).

## Project Structure
- `src/components`: Reusable UI components (Navbar, Sidebar, Modals).
- `src/context`: React Context providers for state management, separated by role (User, Admin, Employee).
- `src/pages`: Page components organized by role (public, user, admin, employee).
- `src/Routes`: Core routing logic, protected routes, and role-based access control.
- `src/layouts`: Layout wrappers for different user roles.
