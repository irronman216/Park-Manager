import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRouter from './Routes/AppRouter';
import { ThemeProvider } from './context/ThemeContext';

/**
 * App.jsx — Root Component
 * 
 * Only wraps with ThemeProvider (universal).
 * All role-specific contexts (User, Admin, Vehicles, Bookings, etc.)
 * are now loaded inside AppRouter.jsx within their respective route groups.
 */
function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          <AppRouter />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
