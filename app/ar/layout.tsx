import { SiteHeader, SiteFooter } from '../../content/ar/Shell';
import SiteEffects from '../../components/SiteEffects';
import '../globals.css';
import '../design.css';

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" data-theme="indigo"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;family=Cormorant+Garamond:ital,wght@1,500;1,600&amp;family=IBM+Plex+Sans+Arabic:wght@400;600;700&amp;display=swap"/></head><body><a className="skip-link" href="#main">&#1575;&#1606;&#1578;&#1602;&#1604; &#1573;&#1604;&#1609; &#1575;&#1604;&#1605;&#1581;&#1578;&#1608;&#1609;</a><SiteHeader/><main id="main">{children}</main><SiteFooter/><SiteEffects/></body></html>;
}
