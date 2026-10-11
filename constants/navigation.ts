
import { NavLinkItem } from '../types';
import { SERVICES_DATA } from '../data/services';

const priorityServiceIds = ['dijital-anestezi', 'sinus-lifting', 'implantoloji-cene-cerrahisi', 'gulus-tasarimi'];
const sortedServices = [...SERVICES_DATA].sort((a, b) => {
  const indexA = priorityServiceIds.indexOf(a.id);
  const indexB = priorityServiceIds.indexOf(b.id);
  if (indexA !== -1 && indexB !== -1) return indexA - indexB;
  if (indexA !== -1) return -1;
  if (indexB !== -1) return 1;
  return 0;
});

const serviceLinks: NavLinkItem[] = sortedServices.map(service => ({
  name: service.name,
  path: `/hizmetlerimiz/${service.id}`
}));

export const NAV_LINKS: NavLinkItem[] = [
  { name: { tr: 'Anasayfa', en: 'Home', de: 'Startseite' }, path: '/' },
  { 
    name: { tr: 'Kurumsal', en: 'Corporate', de: 'Unternehmen' },
    children: [
      { name: { tr: 'Hakkımızda', en: 'About Us', de: 'Über uns' }, path: '/hakkimizda' },
      { name: { tr: 'KVKK Metni', en: 'Privacy Policy (KVKK)', de: 'Datenschutz (KVKK)' }, path: '/kurumsal/kvkk' }
    ]
  },
  { 
    name: { tr: 'Hizmetlerimiz', en: 'Services', de: 'Leistungen' },
    children: [
      { 
        name: { tr: 'Tüm Hizmetlerimiz', en: 'All Services', de: 'Alle Leistungen' }, 
        path: '/hizmetlerimiz' 
      },
      ...serviceLinks
    ]
  },
  { 
    name: { tr: 'Ekibimiz', en: 'Our Team', de: 'Unser Team' },
    children: [
      { name: { tr: 'Hekimlerimiz', en: 'Our Doctors', de: 'Unsere Ärzte' }, path: '/hekimlerimiz' },
      { name: { tr: 'Klinik Ekibimiz', en: 'Clinic Staff', de: 'Praxisteam' }, path: '/klinik-ekibimiz' }
    ]
  },
  { name: { tr: 'Blog', en: 'Blog', de: 'Blog' }, path: '/blog' },
  { name: { tr: 'Diş Sağlığı Testi', en: 'Dental Health Quiz', de: 'Zahngesundheits-Quiz' }, path: '/test' },
  { name: { tr: 'İletişim', en: 'Contact', de: 'Kontakt' }, path: '/iletisim' },
];
