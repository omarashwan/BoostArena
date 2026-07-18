import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import { ToastProvider } from './components/ui/Toast';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CookieConsent } from './components/ui/CookieConsent';
import { ScrollToTop } from './components/ui/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { GamesPage } from './pages/GamesPage';
import { GamePage } from './pages/GamePage';
import { ServicePage } from './pages/ServicePage';
import { FaqPage } from './pages/FaqPage';
import { SupportPage } from './pages/SupportPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { SignInPage } from './pages/auth/SignInPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';

import { DashboardLayout } from './pages/dashboard/DashboardLayout';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { DashboardOrders } from './pages/dashboard/DashboardOrders';
import { DashboardProfile } from './pages/dashboard/DashboardProfile';
import { DashboardSettings } from './pages/dashboard/DashboardSettings';
import { DashboardTickets } from './pages/dashboard/DashboardTickets';
import { DashboardNotifications } from './pages/dashboard/DashboardNotifications';
import { DashboardWishlist } from './pages/dashboard/DashboardWishlist';
import { OrderTrackingPage } from './pages/dashboard/OrderTrackingPage';

import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminHome } from './pages/admin/AdminHome';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminGames } from './pages/admin/AdminGames';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminCoupons } from './pages/admin/AdminCoupons';
import { AdminContent } from './pages/admin/AdminContent';
import { AdminMessages } from './pages/admin/AdminMessages';
import { AdminLogs } from './pages/admin/AdminLogs';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <ParticleBackground />
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/games" element={<GamesPage />} />
                <Route path="/games/:slug" element={<GamePage />} />
                <Route path="/games/:slug/:serviceSlug" element={<ServicePage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />

                <Route path="/signin" element={<SignInPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />

                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<DashboardHome />} />
                  <Route path="orders" element={<DashboardOrders />} />
                  <Route path="profile" element={<DashboardProfile />} />
                  <Route path="settings" element={<DashboardSettings />} />
                  <Route path="tickets" element={<DashboardTickets />} />
                  <Route path="notifications" element={<DashboardNotifications />} />
                  <Route path="wishlist" element={<DashboardWishlist />} />
                  <Route path="orders/:id" element={<OrderTrackingPage />} />
                </Route>

                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminHome />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="games" element={<AdminGames />} />
                  <Route path="services" element={<AdminServices />} />
                  <Route path="coupons" element={<AdminCoupons />} />
                  <Route path="content" element={<AdminContent />} />
                  <Route path="messages" element={<AdminMessages />} />
                  <Route path="logs" element={<AdminLogs />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <CookieConsent />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
