import { Link } from 'react-router-dom';
import { SITE_COMPANY_NAME, SITE_EMAIL } from '../lib/siteConfig';

const offersList = [
  'Building compliance departments for fintech startups',
  'AML/CFT/CPF tools for monitoring and reporting',
  'Background checks and employee verification',
  'AML/CFT/CPF training aligned with CBN requirements',
  'Policies and procedures development',
  'Licensing advisory',
  'Returns filing and company registration',
] as const;

const resourcesLinks = [
  { to: '/training', label: 'Compliance Training' },
  { to: '/insights', label: 'Industry Reports' },
  { to: '/insights', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-charcoal/5 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-6 py-8 md:py-12 text-charcoal dark:text-slate-200">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <img src="/logo.png" alt={SITE_COMPANY_NAME} className="site-logo h-14 w-14 md:h-16 md:w-16 object-contain shrink-0" />
            </div>
            <p className="text-sm text-charcoal/60 dark:text-slate-400 leading-relaxed mb-6">
              Strategic compliance and regulatory consulting for the modern financial landscape.
            </p>
            <div className="flex gap-4">
              <a href={`mailto:${SITE_EMAIL}`} className="text-charcoal/40 dark:text-slate-400 hover:text-primary transition-colors" aria-label="Email">
                <span className="material-symbols-outlined">mail</span>
              </a>
              <a
                href="https://wa.me/2348035244102"
                target="_blank"
                rel="noreferrer"
                className="text-charcoal/40 dark:text-slate-400 hover:text-primary transition-colors"
                aria-label="WhatsApp"
              >
                <span className="material-symbols-outlined">chat</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-charcoal dark:text-white">CCworld Consulting LTD Offer</h4>
            <ul className="space-y-3 text-sm text-charcoal/60 dark:text-slate-400">
              {offersList.map((offer) => (
                <li key={offer} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-base leading-5 text-primary">check_circle</span>
                  <span>{offer}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-charcoal dark:text-white">Resources</h4>
            <ul className="space-y-4 text-sm text-charcoal/60 dark:text-slate-400">
              {resourcesLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-charcoal/5 dark:border-slate-700 pt-8 text-xs text-charcoal/40 dark:text-slate-500 flex flex-col md:flex-row justify-between gap-4">
          <p>© 2026 {SITE_COMPANY_NAME}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-charcoal dark:hover:text-slate-200 transition-colors">
              Contact
            </Link>
            <Link to="/about" className="hover:text-charcoal dark:hover:text-slate-200 transition-colors">
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
