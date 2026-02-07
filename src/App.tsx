import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { Header } from './components/layout/Header';
import { MobileMenu } from './components/layout/MobileMenu';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { TimesheetPage } from './pages/dashboard/TimesheetPage';

// Placeholder pages (to be implemented)
const ProjectsPage = () => <div className="text-text-primary">Proyectos - En construcción</div>;
const ClientsPage = () => <div className="text-text-primary">Clientes - En construcción</div>;
const UsersPage = () => <div className="text-text-primary">Usuarios - En construcción</div>;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <div className="min-h-screen bg-corporate-dark">
              <Header />
              <MobileMenu />
              <HomePage />
            </div>
          } />

          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardPage />} />
          </Route>

          <Route path="/time" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<TimesheetPage />} />
          </Route>

          <Route path="/projects" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<ProjectsPage />} />
          </Route>

          <Route path="/clients" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<ClientsPage />} />
          </Route>

          <Route path="/users" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<UsersPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
