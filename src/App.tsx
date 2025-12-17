import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardHome } from '@/pages/dashboard/DashboardHome';
import { SOPListPage } from '@/pages/sop/SOPListPage';
import { SOPDetailPage } from '@/pages/sop/SOPDetailPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={<ProtectedRoute />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardLayout />}>
                  <Route index element={<DashboardHome />} />
                  <Route path="sops" element={<SOPListPage />} />
                  <Route path="sops/:id" element={<SOPDetailPage />} />
                  
                  {/* New SIAGA PTPN Routes */}
                  <Route path="monitoring" element={<div className="p-6"><h1>Operational Monitoring (Coming Soon)</h1></div>} />
                  <Route path="incidents" element={<div className="p-6"><h1>Manajemen Insiden (Coming Soon)</h1></div>} />
                  <Route path="analytics" element={<div className="p-6"><h1>Analitik & Laporan (Coming Soon)</h1></div>} />
                  <Route path="personnel" element={<div className="p-6"><h1>Personil Tim Keamanan (Coming Soon)</h1></div>} />
                  
                  {/* Master Data */}
                  <Route path="units" element={<div className="p-6"><h1>Data Kebun/Unit (Coming Soon)</h1></div>} />
                  <Route path="assets" element={<div className="p-6"><h1>Data Aset (Coming Soon)</h1></div>} />
                  
                  <Route path="users" element={<div>User Management (Coming Soon)</div>} />
                  <Route path="settings" element={<div>Settings (Coming Soon)</div>} />
              </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
