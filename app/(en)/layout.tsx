import { SiteHeader, SiteFooter } from '../../content/en/Shell';
import SiteEffects from '../../components/SiteEffects';
import '../globals.css';
import '../design.css';

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" data-theme="indigo"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;family=Cormorant+Garamond:ital,wght@1,500;1,600&amp;family=IBM+Plex+Sans+Arabic:wght@400;600;700&amp;display=swap"/></head><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/><SiteEffects/></body></html>;
}
