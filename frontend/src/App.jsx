import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';

import AdminDashboard from './dashboard/AdminDashboard';
import CustomerDashboard from './dashboard/CustomerDashboard';

import RequestSim from './sim/RequestSim';
import SimStatus from './sim/SimStatus';
import ActivateSim from './sim/ActivateSim';

import UploadKyc from './kyc/UploadKyc';
import VerifyKyc from './kyc/VerifyKyc';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ADMIN routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/activate-sim" element={<ProtectedRoute allowedRoles={['ADMIN']}><ActivateSim /></ProtectedRoute>} />
          <Route path="/verify-kyc" element={<ProtectedRoute allowedRoles={['ADMIN']}><VerifyKyc /></ProtectedRoute>} />

          {/* SHARED route */}
          <Route path="/sim-status" element={<ProtectedRoute allowedRoles={['ADMIN', 'USER']}><SimStatus /></ProtectedRoute>} />

          {/* USER routes */}
          <Route path="/customer" element={<ProtectedRoute allowedRoles={['USER']}><CustomerDashboard /></ProtectedRoute>} />
          <Route path="/request-sim" element={<ProtectedRoute allowedRoles={['USER']}><RequestSim /></ProtectedRoute>} />
          <Route path="/upload-kyc" element={<ProtectedRoute allowedRoles={['USER']}><UploadKyc /></ProtectedRoute>} />

          <Route path="/unauthorized" element={<h2 style={{ textAlign: 'center', marginTop: 100, color: 'red' }}>⛔ Access Denied</h2>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;