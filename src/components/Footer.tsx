import { Link } from 'react-router-dom';
import { SITE_COMPANY_NAME, SITE_EMAIL } from '../lib/siteConfig';

const WHATSAPP_URL = 'https://wa.me/2348035244102';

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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.149-.67.15-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.786-1.48-1.757-1.653-2.054-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.298.297-.497.099-.198.05-.372-.025-.521-.075-.149-.67-1.612-.916-2.203-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.075-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.148.198 2.095 3.2 5.075 4.487.709.306 1.26.489 1.691.626.71.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.312h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-2.995.787.8-2.92-.235-.374A9.958 9.958 0 012.5 11.998c0-5.523 4.477-10 10-10 2.663 0 5.159 1.039 7.032 2.933a9.885 9.885 0 012.937 7.042c-.002 5.522-4.48 10-10.002 10m8.413-18.018A11.815 11.815 0 001.5 11.998C1.5 18.299 6.7 23.5 13 23.5c3.148 0 6.093-1.229 8.306-3.453A11.72 11.72 0 0023.5 11.999a11.8 11.8 0 00-3.615-8.206z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-charcoal/5 dark:border-slate-700 bg-white dark:bg-slate-900/90 px-5 sm:px-6 py-10 sm:py-14 text-charcoal dark:text-slate-200">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mb-10 sm:mb-14">
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-5">
              <img
                src="/logo.png"
                alt={SITE_COMPANY_NAME}
                className="site-logo h-12 w-12 sm:h-14 sm:w-14 object-contain shrink-0"
              />
              <div className="text-left">
                <p className="font-black text-base text-charcoal dark:text-white leading-tight">CCworld</p>
                <p className="text-xs font-medium text-charcoal/50 dark:text-slate-400">Consulting</p>
              </div>
            </div>
            <p className="text-sm text-charcoal/60 dark:text-slate-400 leading-relaxed mb-5 max-w-sm mx-auto sm:mx-0">
              Strategic compliance and regulatory consulting for the modern financial landscape.
            </p>
            <div className="flex justify-center sm:justify-start gap-3">
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal/5 dark:bg-slate-800 text-charcoal/60 dark:text-slate-300 hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Email"
              >
                <span className="material-symbols-outlined text-[22px]">mail</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 sm:mb-5 text-charcoal dark:text-white text-sm uppercase tracking-wider">
              What we offer
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm text-charcoal/60 dark:text-slate-400">
              {offersList.map((offer) => (
                <li key={offer} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-base leading-5 text-primary shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{offer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 sm:mb-5 text-charcoal dark:text-white text-sm uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-3 text-sm text-charcoal/60 dark:text-slate-400">
              {resourcesLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-primary transition-colors inline-flex items-center gap-1">
                    {label}
                    <span className="material-symbols-outlined text-sm opacity-50">arrow_outward</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal/5 dark:border-slate-700 pt-6 sm:pt-8 text-xs text-charcoal/40 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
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
