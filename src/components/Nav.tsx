import { Link, NavLink } from 'react-router-dom';
import { SITE_COMPANY_NAME } from '../lib/siteConfig';
import { useState, useEffect, useCallback } from 'react';
import { EngageUsDropdown } from './EngageUsDropdown';

const navLinks: { to: string; label: string; icon: string }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'info' },
  { to: '/services', label: 'Services', icon: 'grid_view' },
  { to: '/consulting', label: 'Consultation', icon: 'event_available' },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
              className="md:hidden text-charcoal dark:text-white p-2.5 rounded-xl hover:bg-charcoal/5 dark:hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="material-symbols-outlined text-[26px]">{mobileOpen ? 'close' : 'menu'}</span>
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
            className="absolute inset-0 bg-charcoal/40 dark:bg-black/60 backdrop-blur-md"
            aria-hidden
            onClick={closeMobile}
          />
          <div className="absolute inset-x-0 bottom-0 top-auto max-h-[88vh] flex flex-col rounded-t-[1.75rem] bg-background-light dark:bg-slate-900 shadow-2xl border-t border-charcoal/10 dark:border-slate-700 animate-[fadeIn_0.22s_ease-out] overflow-hidden">
            <div className="flex justify-center pt-3 pb-1 shrink-0" aria-hidden>
              <span className="h-1.5 w-10 rounded-full bg-charcoal/15 dark:bg-slate-600" />
            </div>

            <div className="flex items-center justify-between px-5 py-3 shrink-0">
              <img
                src="/logo.png"
                alt={SITE_COMPANY_NAME}
                className="site-logo h-10 w-auto max-w-[150px] object-contain object-left"
              />
              <button
                type="button"
                onClick={closeMobile}
                className="flex size-10 items-center justify-center rounded-full bg-charcoal/5 dark:bg-slate-800 text-charcoal dark:text-white"
                aria-label="Close menu"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2">
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {navLinks.map(({ to, label, icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      `flex flex-col items-start gap-3 rounded-2xl p-4 min-h-[96px] transition-all touch-manipulation ${
                        isActive
                          ? 'bg-primary text-white shadow-lg shadow-primary/25'
                          : 'bg-white dark:bg-slate-800/80 border border-charcoal/8 dark:border-slate-700 text-charcoal dark:text-slate-100'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`material-symbols-outlined text-[26px] ${
                            isActive ? 'text-white' : 'text-primary'
                          }`}
                        >
                          {icon}
                        </span>
                        <span className="text-sm font-bold leading-tight">{label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>

              <EngageUsDropdown variant="mobile" onClose={closeMobile} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
