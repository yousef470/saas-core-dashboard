import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import DashboardLayout from "./components/layout/DashboardLayout";
import { CheckoutProvider } from "./context/CheckoutProvider";
import PermissionProvider from "./context/PermissionProvider";

// الصفحات الحالية
import Dashboard from "./pages/Dashboard";
import CRM from "./pages/CRM";
import CustomerWorkspace from "./pages/CustomerWorkspace";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Profile from "./pages/profile";
import Landing from "./pages/Landing/Landing";
import PricingManager from "./pages/PricingManager";
import FeatureManagement from "./pages/FeatureManagement";
import HeroManagement from "./pages/HeroManagement";
import ShowcaseManagement from "./pages/ShowcaseManagement";
import StatsManagement from "./pages/StatsManagement";
import TestimonialsManagement from "./pages/TestimonialsManagement";
import FAQManagement from "./pages/FAQManagement";
import CTAManagement from "./pages/CTAManagement";
import FooterManagement from "./pages/FooterManagement";
import LandingCustomizer from "./pages/LandingCustomizer";

// Demo Guide
import DemoGuide from "./pages/DemoGuide";

// Auth
import Auth from "./pages/Auth";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// الصفحات الجديدة والـ Errors
import Users from "./pages/Users";
import Billing from "./pages/Billing";
import NotFound from "./pages/NotFound";
import Kanban from "./pages/Kanban";
import Chat from "./pages/Chat";
import Calendar from "./pages/Calendar";
import Components from "./pages/Components";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

// Customer Portal
import CustomerPortalLayout from "./components/portal/CustomerPortalLayout";
import CustomerDashboard from "./pages/Portal/CustomerDashboard";
import CustomerAccount from "./pages/Portal/Account";
import CustomerProducts from "./pages/Portal/Products";
import CustomerOrders from "./pages/Portal/Orders";
import CustomerSubscription from "./pages/Portal/Subscription";
import CustomerBilling from "./pages/Portal/Billing";
import CustomerMyServices from "./pages/Portal/MyServices";
import CustomerNotifications from "./pages/Portal/Notifications";
import CustomerSupport from "./pages/Portal/Support";

// Theme and Routes
import useTheme from "./hooks/useTheme";

import ProtectedRoute from "./routes/ProtectedRoute";
import PermissionRoute from "./routes/PermissionRoute";
import PublicRoute from "./routes/PublicRoute";
import CustomerRoute from "./routes/CustomerRoute";
import CustomerWorkspaceRoute from "./routes/CustomerWorkspaceRoute";

// Checkout
import Checkout from "./pages/Checkout/Checkout";
import CheckoutSuccess from "./pages/Checkout/CheckoutSuccess";
import CheckoutCancel from "./pages/Checkout/CheckoutCancel";

function App() {
  useTheme();

  return (
    <PermissionProvider>
      <BrowserRouter>
        <div
          className="min-h-screen transition-colors duration-300 overflow-x-hidden w-full"
          style={{
            background: "var(--bg-main)",
          }}
        >
          <AnimatePresence mode="wait">
            <Routes>
              {/* Landing */}
              <Route path="/" element={<Landing />} />

              {/* Demo Guide */}
              <Route path="/demo-guide" element={<DemoGuide />} />

              {/* Admin Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  index
                  element={
                    <PermissionRoute module="dashboard" permission="view">
                      <Dashboard />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="crm"
                  element={
                    <PermissionRoute module="crm" permission="view">
                      <CRM />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="crm/customer/:customerId"
                  element={
                    <PermissionRoute module="crm_workspace" permission="view">
                      <CustomerWorkspaceRoute>
                        <CustomerWorkspace />
                      </CustomerWorkspaceRoute>
                    </PermissionRoute>
                  }
                />

                <Route
                  path="analytics"
                  element={
                    <PermissionRoute module="analytics" permission="view">
                      <Analytics />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="settings"
                  element={
                    <PermissionRoute module="settings" permission="view">
                      <Settings />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="users"
                  element={
                    <PermissionRoute module="users" permission="view">
                      <Users />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="billing"
                  element={
                    <PermissionRoute module="billing" permission="view">
                      <Billing />
                    </PermissionRoute>
                  }
                />

                {/* Landing Management */}
                <Route
                  path="pricing"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <PricingManager />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="features"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <FeatureManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="hero"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <HeroManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="showcase"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <ShowcaseManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="stats"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <StatsManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="testimonials"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <TestimonialsManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="faq"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <FAQManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="cta"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <CTAManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="footer"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <FooterManagement />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="landing"
                  element={
                    <PermissionRoute module="landing" permission="manage">
                      <LandingCustomizer />
                    </PermissionRoute>
                  }
                />

                {/* Dashboard Modules */}
                <Route
                  path="kanban"
                  element={
                    <PermissionRoute module="kanban" permission="view">
                      <Kanban />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="chat"
                  element={
                    <PermissionRoute module="chat" permission="view">
                      <Chat />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="calendar"
                  element={
                    <PermissionRoute module="calendar" permission="view">
                      <Calendar />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="components"
                  element={
                    <PermissionRoute module="components" permission="view">
                      <Components />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="products"
                  element={
                    <PermissionRoute module="products" permission="view">
                      <Products />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="orders"
                  element={
                    <PermissionRoute module="orders" permission="view">
                      <Orders />
                    </PermissionRoute>
                  }
                />

                <Route
                  path="profile"
                  element={
                    <PermissionRoute module="profile" permission="view">
                      <Profile />
                    </PermissionRoute>
                  }
                />
              </Route>

              {/* Customer Portal */}
              <Route
                path="/portal"
                element={
                  <CustomerRoute>
                    <CustomerPortalLayout />
                  </CustomerRoute>
                }
              >
                <Route index element={<CustomerDashboard />} />
                <Route path="account" element={<CustomerAccount />} />
                <Route path="products" element={<CustomerProducts />} />
                <Route path="orders" element={<CustomerOrders />} />
                <Route path="subscription" element={<CustomerSubscription />} />
                <Route path="billing" element={<CustomerBilling />} />
                <Route path="services" element={<CustomerMyServices />} />
                <Route
                  path="notifications"
                  element={<CustomerNotifications />}
                />
                <Route path="support" element={<CustomerSupport />} />
              </Route>

              {/* Auth */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Auth />
                  </PublicRoute>
                }
              />

              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Auth />
                  </PublicRoute>
                }
              />

              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Checkout */}
              <Route
                path="/checkout/*"
                element={
                  <CheckoutProvider>
                    <Routes>
                      <Route path=":planId" element={<Checkout />} />
                      <Route path="success" element={<CheckoutSuccess />} />
                      <Route path="cancel" element={<CheckoutCancel />} />
                    </Routes>
                  </CheckoutProvider>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </PermissionProvider>
  );
}

export default App;