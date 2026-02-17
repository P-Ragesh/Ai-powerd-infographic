import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import BuildPage from './pages/BuildPage';
import LoadingPage from './pages/LoadingPage';
import PreviewPage from './pages/PreviewPage';
import ExportPage from './pages/ExportPage';
import MyVideosPage from './pages/MyVideosPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with Main Layout (Navbar + Footer) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<Auth mode="login" />} />
          <Route path="signup" element={<Auth mode="signup" />} />
        </Route>

        {/* Dashboard Routes with Dashboard Layout */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="build" element={<BuildPage />} />
          <Route path="loading" element={<LoadingPage />} />
          <Route path="preview" element={<PreviewPage />} />
          <Route path="export" element={<ExportPage />} />
          <Route path="my-videos" element={<MyVideosPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
