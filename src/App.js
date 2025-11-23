import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PetsProvider } from './context/PetsContext';
import { ApplicationsProvider } from './context/ApplicationsContext';
import { UIProvider } from './context/UIContext';

// Pages
import LandingPage from './pages/LandingPage';
import PetDetailsPage from './pages/PetDetailsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './layout/Layout';

function App() {
  // Use basename only in production (GitHub Pages)
  const basename = process.env.NODE_ENV === 'production' 
    ? '/pet-adoption-frontend' 
    : '/';

  return (
    <AuthProvider>
      <PetsProvider>
        <ApplicationsProvider>
          <UIProvider>
            <Router basename={basename}>
              <Layout>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/pet/:id" element={<PetDetailsPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />

                  {/* Protected Routes */}
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute requiredRole="user">
                        <UserDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute requiredRole="admin">
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Layout>
            </Router>
          </UIProvider>
        </ApplicationsProvider>
      </PetsProvider>
    </AuthProvider>
  );
}

export default App;