import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/common/ScrollToTop';
import { ToastProvider } from './context/ToastContext';

// Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import SupportSpacePage from './pages/spaces/SupportSpacePage';
import AlliesSpacePage from './pages/spaces/AlliesSpacePage';
import LearningSpacePage from './pages/spaces/LearningSpacePage';
import ArticleListPage from './pages/content/ArticleListPage';
import ArticleDetailPage from './pages/content/ArticleDetailPage';
import NotFoundPage from './pages/public/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/support" element={<SupportSpacePage />} />
            <Route path="/allies" element={<AlliesSpacePage />} />
            <Route path="/learning" element={<LearningSpacePage />} />
            <Route path="/articles" element={<ArticleListPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </BrowserRouter>
  );
}
