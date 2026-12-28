import { SiteHeader, SiteFooter } from '../../content/en/Shell';
import SiteEffects from '../../components/SiteEffects';
import Analytics from '../../components/Analytics';
import { JsonLd } from '../../components/blocks';
import { siteGraph } from '../../lib/seo';
import { sans } from '../../lib/fonts';
import '../globals.css';
import '../design.css';

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" data-theme="studio" className={sans.variable}><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/><SiteEffects/><Analytics/><JsonLd data={siteGraph}/></body></html>;
}
