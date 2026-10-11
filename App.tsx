

import React from 'react';
import * as ReactRouterDom from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import DoctorsPage from './pages/DoctorsPage';
import DoctorDetailPage from './pages/DoctorDetailPage';
import StaffPage from './pages/StaffPage';
import AppointmentPage from './pages/AppointmentPage'; 
import QuizPage from './pages/QuizPage';
import { useLanguage } from './contexts/LanguageContext';
import ScrollToTop from './components/ScrollToTop';
import { WhatsAppIcon, PhoneIcon } from './constants/icons';
import KVKKPage from './pages/KVKKPage';
import FormSuccessPage from './pages/FormSuccessPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  const { isFading, t } = useLanguage();
  const whatsappLink = `https://wa.me/905366549868`;

  return (
    <ReactRouterDom.BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-stone-100 text-gray-800">
        <TopBar />
        <Navbar />
        <main className={`flex-grow content-fade ${isFading ? 'content-fading-out' : ''}`}>
          <ReactRouterDom.Routes>
            <ReactRouterDom.Route path="/" element={<HomePage />} />
            <ReactRouterDom.Route path="/hakkimizda" element={<AboutPage />} />
            <ReactRouterDom.Route path="/kurumsal/kvkk" element={<KVKKPage />} />
            <ReactRouterDom.Route path="/hizmetlerimiz" element={<ServicesPage />} />
            <ReactRouterDom.Route path="/hizmetlerimiz/:slug" element={<ServiceDetailPage />} />
            <ReactRouterDom.Route path="/hekimlerimiz" element={<DoctorsPage />} />
            <ReactRouterDom.Route path="/hekimlerimiz/:slug" element={<DoctorDetailPage />} />
            <ReactRouterDom.Route path="/klinik-ekibimiz" element={<StaffPage />} />
            <ReactRouterDom.Route path="/ekibimiz" element={<ReactRouterDom.Navigate to="/klinik-ekibimiz" replace />} />
            <ReactRouterDom.Route path="/staff" element={<ReactRouterDom.Navigate to="/klinik-ekibimiz" replace />} />
            <ReactRouterDom.Route path="/blog" element={<BlogPage />} />
            <ReactRouterDom.Route path="/blog/:slug" element={<BlogPostPage />} />
            <ReactRouterDom.Route path="/test" element={<QuizPage />} />
            <ReactRouterDom.Route path="/iletisim" element={<ContactPage />} />
            <ReactRouterDom.Route path="/randevu" element={<AppointmentPage />} /> 
            <ReactRouterDom.Route path="/form-basarili" element={<FormSuccessPage />} />

            {/* Legacy URL Redirects for Search Engines */}
            <ReactRouterDom.Route path="/doctors" element={<ReactRouterDom.Navigate to="/hekimlerimiz" replace />} />
            <ReactRouterDom.Route path="/doctors/:slug" element={<ReactRouterDom.Navigate to="/hekimlerimiz" replace />} />
            <ReactRouterDom.Route path="/services" element={<ReactRouterDom.Navigate to="/hizmetlerimiz" replace />} />
            <ReactRouterDom.Route path="/services/:slug" element={<ReactRouterDom.Navigate to="/hizmetlerimiz" replace />} />
            <ReactRouterDom.Route path="/about" element={<ReactRouterDom.Navigate to="/hakkimizda" replace />} />
            <ReactRouterDom.Route path="/contact" element={<ReactRouterDom.Navigate to="/iletisim" replace />} />
            <ReactRouterDom.Route path="/appointment" element={<ReactRouterDom.Navigate to="/randevu" replace />} />
            <ReactRouterDom.Route path="/kvkk" element={<ReactRouterDom.Navigate to="/kurumsal/kvkk" replace />} />

            <ReactRouterDom.Route path="*" element={<NotFoundPage />} />
          </ReactRouterDom.Routes>
        </main>
        <Footer />
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
          {/* 7/24 Emergency Call Button */}
          <a
            href="tel:+905366549868"
            className="pointer-events-auto group flex items-center gap-2.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white pl-3.5 pr-4 py-2 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-white/90"
            aria-label="7/24 Acil Diş Nöbetçi Hattı Ara"
            title="7/24 Acil Nöbetçi Diş Hekimi"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
            </span>
            <PhoneIcon className="w-4 h-4 text-white animate-pulse" />
            <div className="flex flex-col items-start leading-none text-left">
              <span className="text-[9px] font-black uppercase text-amber-300 tracking-wider">7/24 ACİL DİŞ</span>
              <span className="text-xs font-bold tracking-tight">0536 654 98 68</span>
            </div>
          </a>

          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 relative group cta-pulse"
            aria-label={t('header.whatsappLine')}
            title="WhatsApp Randevu Hattı"
          >
            <WhatsAppIcon className="w-8 h-8"/>
            <span className="absolute -top-1.5 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-extrabold tracking-tighter px-1.5 py-0.5 rounded-full shadow-md border border-white transition-transform group-hover:scale-110 whitespace-nowrap">
              RANDEVU
            </span>
          </a>
        </div>
      </div>
    </ReactRouterDom.BrowserRouter>
  );
};

export default App;