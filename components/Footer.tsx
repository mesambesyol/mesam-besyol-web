
import React from 'react';
import * as ReactRouterDom from 'react-router-dom';
import { ClockIcon, InstagramIcon, MapPinIcon } from '../constants/icons';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const corporateLinks = [
    { label: t('navbar.home'), path: '/' },
    { label: t('navbar.about'), path: '/hakkimizda' },
    { label: t('navbar.doctors'), path: '/hekimlerimiz' },
    { label: 'Dt. Hasan Sinankılı', path: '/hekimlerimiz/dt-hasan-sinankili' },
    { label: t('navbar.clinicStaff'), path: '/klinik-ekibimiz' },
    { label: t('navbar.blog'), path: '/blog' },
    { label: t('navbar.contact'), path: '/iletisim' },
    { label: t('navbar.kvkk'), path: '/kurumsal/kvkk' },
  ];

  const featuredTreatments = [
    { label: 'Dijital Anestezi (Ağrısız İğne)', path: '/hizmetlerimiz/dijital-anestezi' },
    { label: 'Sinüs Lifting (Kemik Yükseltme)', path: '/hizmetlerimiz/sinus-lifting' },
    { label: 'İmplantoloji & Çene Cerrahisi', path: '/hizmetlerimiz/implantoloji-cene-cerrahisi' },
    { label: 'Gülüş Tasarımı', path: '/hizmetlerimiz/gulus-tasarimi' },
    { label: 'Zirkonyum & Porselen Diş', path: '/hizmetlerimiz/estetik-dis-hekimligi' },
    { label: 'Tüm Tedavilerimiz →', path: '/hizmetlerimiz' },
  ];

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-lg font-semibold text-white">Mesam Beşyol Diş Kliniği</h3>
            <p className="mt-2 text-sm text-gray-400">
              {t('footer.tagline')}
            </p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start text-sm">
                <MapPinIcon className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-sky-400" />
                <span>
                  {t('footer.addressLine1')}<br/>
                  {t('footer.addressLine2')}
                </span>
              </li>
              <li className="flex items-start text-sm">
                <ClockIcon className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-sky-400" />
                <span className="font-semibold text-sky-300">{t('footer.availability')}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white">Kurumsal & Hekimler</h3>
            <ul className="mt-2 space-y-2">
              {corporateLinks.map((link) => (
                <li key={link.path}>
                  <ReactRouterDom.Link to={link.path} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </ReactRouterDom.Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Tedavilerimiz</h3>
            <ul className="mt-2 space-y-2">
              {featuredTreatments.map((item) => (
                <li key={item.path}>
                  <ReactRouterDom.Link to={item.path} className="text-sm hover:text-white transition-colors">
                    {item.label}
                  </ReactRouterDom.Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white">{t('footer.contact')}</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li>{t('footer.phone')}: <a href="tel:+905366549868" className="hover:text-white transition-colors font-medium text-emerald-400">0536 654 98 68 (7/24)</a></li>
              <li>{t('footer.email')}: <a href="mailto:mesambesyol@gmail.com" className="hover:text-white transition-colors">mesambesyol@gmail.com</a></li>
            </ul>
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white">{t('footer.socialMedia.title')}</h3>
              <div className="mt-4 flex space-x-5">
                <a href="https://www.instagram.com/besyolmesam/" target="_blank" rel="noopener noreferrer" aria-label={t('footer.socialMedia.instagram')} className="text-gray-400 hover:text-white transition-all duration-200 hover:scale-110">
                  <InstagramIcon className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400 space-y-2">
          <p>
            &copy; {new Date().getFullYear()} {t('footer.copyright')}
          </p>
          <div className="text-xs text-gray-400">
            <span>{t('footer.lastUpdated')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
