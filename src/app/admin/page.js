import ProtectedRoute from '../../components/ProtectedRoute';
import AdminDashboard from '../../views/AdminDashboard';

export const metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
};

export default function AdminRoutePage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  );
}
