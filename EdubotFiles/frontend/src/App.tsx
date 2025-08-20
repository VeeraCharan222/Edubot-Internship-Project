import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import MyBookings from './pages/MyBookings';
import MyEvents from './pages/MyEvents';
import CreateEvent from './pages/CreateEvent';
import NotFound from './pages/NotFound';
import IndustryPage from './pages/IndustryPage';
import FeaturesPage from './pages/FeaturesPage';     // ✅ New
import EnterprisePage from './pages/EnterprisePage'; // ✅ New
import ExploreEventsPage from './pages/ExploreEventsPage'; // ✅ New

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" reverseOrder={false} />
        
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-100 text-gray-800">
          <Navbar />
          
          <main className="flex-1 p-4 mt-16">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* New Public Pages from Navbar */}
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/enterprise" element={<EnterprisePage />} />
              <Route path="/explore" element={<ExploreEventsPage />} />

              {/* Industry Category Page */}
              <Route path="/industry/:category" element={<IndustryPage />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-events"
                element={
                  <ProtectedRoute requiredRole="organizer">
                    <MyEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/create-event"
                element={
                  <ProtectedRoute requiredRole="organizer">
                    <CreateEvent />
                  </ProtectedRoute>
                }
              />

              {/* 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
}
