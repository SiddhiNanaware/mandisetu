import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { MainLayout } from './layouts/MainLayout';
import { LandingPage } from './pages/LandingPage';
import { MarketPricesPage } from './pages/MarketPricesPage';
import { MarketComparisonPage } from './pages/MarketComparisonPage';
import { SmartAdvisorPage } from './pages/SmartAdvisorPage';
import { KrishiMitraPage } from './pages/KrishiMitraPage';
import { CollectiveSellingPage } from './pages/CollectiveSellingPage';
import { BuyersPage } from './pages/BuyersPage';
import { OrdersPage } from './pages/OrdersPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <AuthProvider>
          <AppDataProvider>
            <BrowserRouter>
              <MainLayout>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/market-prices" element={<MarketPricesPage />} />
                  <Route path="/compare" element={<MarketComparisonPage />} />
                  <Route path="/smart-advisor" element={<SmartAdvisorPage />} />
                  <Route path="/krishi-mitra" element={<KrishiMitraPage />} />
                  <Route path="/collective-selling" element={<CollectiveSellingPage />} />
                  <Route path="/buyers" element={<BuyersPage />} />
                  <Route path="/orders" element={<OrdersPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </MainLayout>
            </BrowserRouter>
          </AppDataProvider>
        </AuthProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
