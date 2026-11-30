import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { OnboardingPage } from './pages/auth/OnboardingPage';
import { AppShell } from './components/layout/AppShell';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { OverviewPage } from './pages/dashboard/OverviewPage';
import { MarketplacePage } from './pages/dashboard/MarketplacePage';
import { PortfolioPage } from './pages/dashboard/PortfolioPage';
import { OffersPage } from './pages/dashboard/OffersPage';
import { RequestsPage } from './pages/dashboard/RequestsPage';
import { NegotiationsPage } from './pages/dashboard/NegotiationsPage';
import { ActivityPage } from './pages/dashboard/ActivityPage';
import { PartnersPage } from './pages/dashboard/PartnersPage';
import { HelpPage } from './pages/dashboard/HelpPage';
import { ProfilePage } from './pages/dashboard/ProfilePage';
import { DevComponentsPage } from './pages/dev/DevComponentsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        {/* Developer preview route */}
        <Route path="/dev/components" element={<DevComponentsPage />} />

        {/* Protected Dashboard Routes (/app/*) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="/app/overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="offers" element={<OffersPage />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route path="negotiations" element={<NegotiationsPage />} />
            <Route path="activity" element={<ActivityPage />} />
            <Route path="partners" element={<PartnersPage />} />
            <Route path="help" element={<HelpPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
