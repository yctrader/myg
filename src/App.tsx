import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { useRouter } from './hooks/useRouter';
import { useAuth } from './contexts/AuthContext';
import { Navigation } from './components/Navigation';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './components/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { MemberDashboard } from './pages/dashboards/MemberDashboard';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { TrainerDashboard } from './pages/dashboards/TrainerDashboard';
import { PlansPage } from './pages/PlansPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const router = useRouter();
  const { user } = useAuth();

  const renderPage = () => {
    const path = router.pathname;
    console.log('Rendering page for path:', path);
    
    // Normalize the path (remove trailing slash if not root)
    const normalizedPath = path === '/' ? '/' : path.replace(/\/$/, '');
    
    // Public routes
    if (normalizedPath === '/') {
      console.log('Rendering LandingPage');
      return <LandingPage />;
    }
    
    if (normalizedPath === '/login') {
      console.log('Rendering LoginPage');
      return <LoginPage />;
    }
    
    if (normalizedPath === '/signup') {
      console.log('Rendering SignupPage');
      return <SignupPage />;
    }

    if (normalizedPath === '/plans') {
      console.log('Rendering PlansPage');
      return <PlansPage />;
    }

    if (normalizedPath === '/about') {
      console.log('Rendering AboutPage');
      return <AboutPage />;
    }

    if (normalizedPath === '/contact') {
      console.log('Rendering ContactPage');
      return <ContactPage />;
    }

    // Dashboard routes
    if (normalizedPath === '/dashboard' || normalizedPath.startsWith('/dashboard/')) {
      console.log('Rendering Dashboard for user role:', user?.role);
      return (
        <ProtectedRoute>
          <DashboardLayout>
            {user?.role === 'member' && <MemberDashboard />}
            {user?.role === 'admin' && <AdminDashboard />}
            {user?.role === 'trainer' && <TrainerDashboard />}
          </DashboardLayout>
        </ProtectedRoute>
      );
    }

    // Protected routes that need specific role access
    if (normalizedPath.startsWith('/admin/')) {
      return (
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout>
            <div className="flex items-center justify-center min-h-96">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Admin Section</h2>
                <p className="text-muted-foreground">
                  This section is under development. Coming soon!
                </p>
              </div>
            </div>
          </DashboardLayout>
        </ProtectedRoute>
      );
    }

    if (normalizedPath.startsWith('/trainer/')) {
      return (
        <ProtectedRoute allowedRoles={['trainer']}>
          <DashboardLayout>
            <div className="flex items-center justify-center min-h-96">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Trainer Section</h2>
                <p className="text-muted-foreground">
                  This section is under development. Coming soon!
                </p>
              </div>
            </div>
          </DashboardLayout>
        </ProtectedRoute>
      );
    }

    // Member-specific routes
    if (['/workouts', '/progress', '/payments', '/goals', '/schedule'].includes(normalizedPath)) {
      return (
        <ProtectedRoute allowedRoles={['member']}>
          <DashboardLayout>
            <div className="flex items-center justify-center min-h-96">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Feature Coming Soon</h2>
                <p className="text-muted-foreground">
                  This feature is under development and will be available soon!
                </p>
              </div>
            </div>
          </DashboardLayout>
        </ProtectedRoute>
      );
    }

    // 404 page
    console.log('Rendering 404 page for path:', path);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="text-muted-foreground">Page not found</p>
          <p className="text-sm text-muted-foreground">Path: {path}</p>
          <p className="text-sm text-muted-foreground">Normalized: {normalizedPath}</p>
          <button
            onClick={() => {
              console.log('404 - Going home from:', path);
              router.push('/');
            }}
            className="text-primary hover:underline px-4 py-2 border border-primary rounded"
          >
            Go back home
          </button>
        </div>
      </div>
    );
  };

  const normalizedPath = router.pathname === '/' ? '/' : router.pathname.replace(/\/$/, '');
  const isDashboardRoute = normalizedPath.includes('/dashboard') || 
                          normalizedPath.startsWith('/admin/') || 
                          normalizedPath.startsWith('/trainer/') ||
                          ['/workouts', '/progress', '/payments', '/goals', '/schedule'].includes(normalizedPath);

  return (
    <>
      {!isDashboardRoute && <Navigation />}
      {renderPage()}
      <Toaster richColors position="top-right" />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
}