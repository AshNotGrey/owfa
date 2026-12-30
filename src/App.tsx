import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { RedirectIfAuth, RequireAuth } from './components/RouteGuards';
import { PROTECTED_MODULES } from './data/modules';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { WelcomePage } from './pages/WelcomePage';
import { ModuleStubPage } from './pages/ModuleStubPage';
import { LogoutPage } from './pages/LogoutPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<RedirectIfAuth />}>
        <Route path="/auth" element={<AuthPage />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path="/welcome" element={<WelcomePage />} />
        {PROTECTED_MODULES.map((module) => (
          <Route
            key={module.id}
            path={module.path}
            element={<ModuleStubPage module={module} />}
          />
        ))}
      </Route>

      <Route path="/logout" element={<LogoutPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
