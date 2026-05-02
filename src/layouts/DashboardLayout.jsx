import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../context/AppContext';

const DashboardLayout = () => {
  const { isFirstLogin } = useAppContext();
  const location = useLocation();

  // Redirect to onboarding if it's the first login and not already on onboarding
  if (isFirstLogin && location.pathname !== '/dashboard/onboarding') {
    return <Navigate to="/dashboard/onboarding" replace />;
  }

  // If on onboarding, we can optionally hide the sidebar or show a simplified one
  // For this app, we'll hide the sidebar during onboarding
  const isOnboarding = location.pathname === '/dashboard/onboarding';

  if (isOnboarding) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
