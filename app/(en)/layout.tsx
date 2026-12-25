import { SiteHeader, SiteFooter } from '../../content/en/Shell';
import SiteEffects from '../../components/SiteEffects';
import Analytics from '../../components/Analytics';
import '../globals.css';
import '../design.css';

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" data-theme="studio"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/><SiteEffects/><Analytics/></body></html>;
}
