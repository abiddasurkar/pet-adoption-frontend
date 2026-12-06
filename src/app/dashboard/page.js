import ProtectedRoute from '../../components/ProtectedRoute';
import UserDashboard from '../../views/UserDashboard';

export const metadata = {
  title: 'My Applications',
  robots: { index: false, follow: false },
};

export default function DashboardRoutePage() {
  return (
    <ProtectedRoute requiredRole="user">
      <UserDashboard />
    </ProtectedRoute>
  );
}
