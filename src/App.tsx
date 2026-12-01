import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import POSPage from "./pages/POSPage";
import AgendaPage from "./pages/AgendaPage";
import TodoPage from "./pages/TodoPage";

import StatsPage from "./pages/StatsPage";
import ReportsPage from "./pages/ReportsPage";
import CATotalPage from "./pages/CATotalPage";
import SettingsPage from "./pages/SettingsPage";
import ClientsPage from "./pages/ClientsPage";
import StaffPage from "./pages/StaffPage";
import BookingPage from "./pages/BookingPage";
import SMSPage from "./pages/SMSPage";
import StocksPage from "./pages/StocksPage";
import ServicesPage from "./pages/ServicesPage";
import ProduitsPage from "./pages/ProduitsPage";
import SubscriptionPage from "./pages/SubscriptionPage";
import GatedPage from "./components/GatedPage";
import AccountPage from "./pages/AccountPage";
import PrivacyPage from "./pages/PrivacyPage";
import HelpPage from "./pages/HelpPage";
import ProtectedRoute from "./components/ProtectedRoute";

const TransactionHistory = lazy(() => import("./pages/TransactionHistory"));

import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { TransactionsProvider } from '@/contexts/TransactionsContext';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-muted-foreground">Chargement...</p></div>;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

// Global state management with TransactionsProvider
const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TransactionsProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/booking/:salonSlug" element={<BookingPage />} />
                <Route path="/confidentialite" element={<PrivacyPage />} />
                <Route path="/aide" element={<HelpPage />} />
                <Route path="/compte" element={<AuthGuard><AccountPage /></AuthGuard>} />
                
                <Route path="/" element={<AuthGuard><Dashboard /></AuthGuard>} />
                <Route path="/dashboard" element={<AuthGuard><Dashboard /></AuthGuard>} />
                
                {/* Routes principales */}
                <Route path="/pos" element={<AuthGuard><POSPage /></AuthGuard>} />
                <Route path="/clients" element={<AuthGuard><ClientsPage /></AuthGuard>} />
                <Route path="/equipe" element={<AuthGuard><StaffPage /></AuthGuard>} />
                <Route path="/sms" element={<AuthGuard><GatedPage feature="canSendEmails" title="SMS et rappels" plan="Solo"><SMSPage /></GatedPage></AuthGuard>} />
                <Route path="/stocks" element={<AuthGuard><GatedPage feature="canManageInventory" title="Stocks" plan="Solo"><StocksPage /></GatedPage></AuthGuard>} />
                <Route path="/services" element={<AuthGuard><ServicesPage /></AuthGuard>} />
                <Route path="/produits" element={<AuthGuard><GatedPage feature="canManageInventory" title="Produits" plan="Solo"><ProduitsPage /></GatedPage></AuthGuard>} />
                <Route path="/agenda" element={<AuthGuard><AgendaPage /></AuthGuard>} />
                <Route path="/todo" element={<AuthGuard><TodoPage /></AuthGuard>} />
                <Route path="/ca-total" element={<AuthGuard><GatedPage feature="canAccessAdvancedStats" title="CA total et statistiques avancées" plan="Équipe"><CATotalPage /></GatedPage></AuthGuard>} />
                <Route path="/abonnement" element={<AuthGuard><SubscriptionPage /></AuthGuard>} />
                <Route path="/abonnements" element={<Navigate to="/abonnement" replace />} />
                
                {/* Routes protégées par mot de passe */}
                <Route 
                  path="/stats" 
                  element={
                    <AuthGuard>
                      <ProtectedRoute section="stats">
                        <StatsPage />
                      </ProtectedRoute>
                    </AuthGuard>
                  } 
                />
                <Route 
                  path="/rapports" 
                  element={
                    <AuthGuard>
                      <GatedPage feature="canUseAutomatedReports" title="Rapports automatiques" plan="Équipe">
                        <ProtectedRoute section="reports">
                          <ReportsPage />
                        </ProtectedRoute>
                      </GatedPage>
                    </AuthGuard>
                  } 
                />
                <Route 
                  path="/parametres" 
                  element={
                    <AuthGuard>
                      <ProtectedRoute section="settings">
                        <SettingsPage />
                      </ProtectedRoute>
                    </AuthGuard>
                  } 
                />
                
                {/* Routes historiques */}
                <Route path="/historique" element={<AuthGuard><Suspense fallback={<div className="p-8">Chargement…</div>}><TransactionHistory /></Suspense></AuthGuard>} />
                <Route path="/encaissements" element={<AuthGuard><Suspense fallback={<div className="p-8">Chargement…</div>}><TransactionHistory /></Suspense></AuthGuard>} />
                
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </TransactionsProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
