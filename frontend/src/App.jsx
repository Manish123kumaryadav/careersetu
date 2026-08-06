import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import DirectoryPage from './pages/DirectoryPage';
import ProfilePage from './pages/ProfilePage';
import RoleDashboardPage from './pages/RoleDashboardPage';
import DetailPage from './pages/DetailPage';
import PasswordPage from './pages/PasswordPage';
import LandingPage from './pages/LandingPage';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/welcome" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<PasswordPage />} />
        <Route path="/reset-password" element={<PasswordPage reset />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/network" element={<HomePage />} />
          <Route path="/jobs" element={<HomePage />} />
          <Route path="/messages" element={<HomePage />} />
          <Route path="/notifications" element={<HomePage />} />
          <Route path="/saved-jobs" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/companies" element={<DirectoryPage />} />
          <Route path="/companies/:id" element={<DetailPage />} />
          <Route path="/jobs/:id" element={<DetailPage />} />
          <Route path="/jobs/explore" element={<DirectoryPage />} />
          <Route path="/recruiter" element={<RoleDashboardPage role="recruiter" />} />
          <Route path="/admin" element={<RoleDashboardPage role="admin" />} />
        </Route>

        <Route path="*" element={<div className="p-10 text-center">404 — Page not found</div>} />
      </Routes>
    </>
  );
}
