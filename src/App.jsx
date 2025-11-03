import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import ContactUs from './pages/ContactUs';
import RoomsList from './pages/customer/RoomsList';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import ApplicationsList from './pages/owner/ApplicationsList';
import AddRoom from './pages/owner/AddRoom';
import CompanyDashboard from './pages/company/CompanyDashboard';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactUs />} />
            
            {/* Customer Routes */}
            <Route
              path="/customer/rooms"
              element={
                <ProtectedRoute requiredRole="customer">
                  <RoomsList />
                </ProtectedRoute>
              }
            />

            {/* Room Owner Routes */}
            <Route
              path="/owner/dashboard"
              element={
                <ProtectedRoute requiredRole="room_owner">
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/rooms/new"
              element={
                <ProtectedRoute requiredRole="room_owner">
                  <AddRoom />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/rooms/:roomId/applications"
              element={
                <ProtectedRoute requiredRole="room_owner">
                  <ApplicationsList />
                </ProtectedRoute>
              }
            />

            {/* Company Routes */}
            <Route
              path="/company/dashboard"
              element={
                <ProtectedRoute requiredRole="company">
                  <CompanyDashboard />
                </ProtectedRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
