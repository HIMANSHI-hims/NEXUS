
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

import Dashboard from './pages/Dashboard';
import Infrastructure from './pages/Infrastructure';
import Orders from './pages/Orders';
import Users from './pages/Users';
import Logs from './pages/Logs';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="main-content">

          <Topbar />

          <main className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/infrastructure" element={<Infrastructure />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/users" element={<Users />} />
              <Route path="/logs" element={<Logs />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
