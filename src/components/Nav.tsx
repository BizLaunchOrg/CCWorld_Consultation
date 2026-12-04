import { Link, NavLink } from 'react-router-dom';
import { SITE_COMPANY_NAME, SITE_EMAIL } from '../lib/siteConfig';
import { useState, useEffect, useCallback } from 'react';
import { EngageUsDropdown } from './EngageUsDropdown';
import { useChat } from '../contexts/ChatContext';

const WHATSAPP_URL = 'https://wa.me/2348035244102';

const navLinks: { to: string; label: string; icon: string }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'apartment' },
  { to: '/services', label: 'Services', icon: 'grid_view' },
  { to: '/consulting', label: 'Consultation', icon: 'calendar_month' },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.149-.67.15-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.786-1.48-1.757-1.653-2.054-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.298.297-.497.099-.198.05-.372-.025-.521-.075-.149-.67-1.612-.916-2.203-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.075-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.148.198 2.095 3.2 5.075 4.487.709.306 1.26.489 1.691.626.71.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.312h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-2.995.787.8-2.92-.235-.374A9.958 9.958 0 012.5 11.998c0-5.523 4.477-10 10-10 2.663 0 5.159 1.039 7.032 2.933a9.885 9.885 0 012.937 7.042c-.002 5.522-4.48 10-10.002 10m8.413-18.018A11.815 11.815 0 001.5 11.998C1.5 18.299 6.7 23.5 13 23.5c3.148 0 6.093-1.229 8.306-3.453A11.72 11.72 0 0023.5 11.999a11.8 11.8 0 00-3.615-8.206z" />
    </svg>
  );
}

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openChat } = useChat();

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobile();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, closeMobile]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-charcoal/5 dark:border-slate-700/80 bg-background-light/85 dark:bg-slate-900/95 backdrop-blur-xl shadow-sm shadow-charcoal/5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 h-[4.25rem] sm:h-[4.75rem]">
          <Link to="/" className="flex items-center shrink-0" aria-label={`${SITE_COMPANY_NAME} - Home`}>
            <img
              src="/logo.png"
              alt={SITE_COMPANY_NAME}
              className="site-logo h-11 sm:h-12 w-auto max-w-[160px] sm:max-w-[180px] object-contain object-left"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-charcoal dark:text-slate-200 hover:text-primary hover:bg-charcoal/5 dark:hover:bg-white/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <EngageUsDropdown />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden flex items-center justify-center size-12 rounded-xl text-charcoal dark:text-white hover:bg-charcoal/5 dark:hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="material-symbols-outlined text-[34px] leading-none">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
        >
          <div
            className="absolute inset-0 bg-charcoal/45 dark:bg-black/65 backdrop-blur-sm"
            aria-hidden
            onClick={closeMobile}
          />

          <aside className="absolute top-0 right-0 bottom-0 w-[min(100%,22rem)] flex flex-col bg-white dark:bg-slate-950 shadow-2xl animate-[slideInRight_0.28s_ease-out]">
            <div className="relative overflow-hidden bg-charcoal dark:bg-slate-900 px-5 pt-5 pb-6 shrink-0">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/25 blur-2xl" aria-hidden />
              <div className="relative flex items-start justify-between gap-3">
                <img
                  src="/logo.png"
                  alt={SITE_COMPANY_NAME}
                  className="h-12 w-auto max-w-[170px] object-contain object-left brightness-0 invert"
                />
                <button
                  type="button"
                  onClick={closeMobile}
                  className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label="Close menu"
                >
                  <span className="material-symbols-outlined text-[28px]">close</span>
                </button>
              </div>
              <p className="relative mt-4 text-sm text-white/65 leading-relaxed max-w-[16rem]">
                Compliance, licensing &amp; risk advisory.
              </p>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {navLinks.map(({ to, label, icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === '/'}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3.5 rounded-2xl px-3.5 py-3.5 text-[15px] font-semibold transition-colors touch-manipulation ${
                          isActive
                            ? 'bg-primary text-white shadow-md shadow-primary/20'
                            : 'text-charcoal dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={`flex size-10 items-center justify-center rounded-xl ${
                              isActive ? 'bg-white/15' : 'bg-primary/10 text-primary'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[22px]">{icon}</span>
                          </span>
                          {label}
                          <span
                            className={`material-symbols-outlined text-lg ml-auto ${
                              isActive ? 'text-white/70' : 'text-charcoal/25 dark:text-slate-600'
                            }`}
                          >
                            chevron_right
                          </span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-6 px-1">
                <p className="px-2 mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal/40 dark:text-slate-500">
                  Get in touch
                </p>
                <div className="space-y-2">
                  <Link
                    to="/contact"
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 w-full rounded-2xl bg-primary py-3.5 text-white text-sm font-bold shadow-lg shadow-primary/25 touch-manipulation"
                  >
                    Contact form
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        openChat();
                        closeMobile();
                      }}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-charcoal/10 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 py-3 text-sm font-bold text-charcoal dark:text-white touch-manipulation"
                    >
                      <span className="material-symbols-outlined text-[18px] text-primary">chat</span>
                      Chat
                    </button>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      onClick={closeMobile}
                      className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366]/12 border border-[#25D366]/25 py-3 text-sm font-bold text-[#128C7E] dark:text-[#25D366] touch-manipulation"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className="flex items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-xs font-medium text-charcoal/55 dark:text-slate-400 touch-manipulation"
                  >
                    <span className="material-symbols-outlined text-[16px]">mail</span>
                    {SITE_EMAIL}
                  </a>
                </div>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
