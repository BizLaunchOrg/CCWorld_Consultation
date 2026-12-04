import { Link, NavLink } from 'react-router-dom';
import { SITE_COMPANY_NAME } from '../lib/siteConfig';
import { useState, useEffect, useCallback } from 'react';
import { EngageUsDropdown } from './EngageUsDropdown';

const navLinks: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/consulting', label: 'Consultation' },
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
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 h-16 sm:h-[4.25rem]">
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0"
            aria-label={`${SITE_COMPANY_NAME} - Home`}
          >
            <img
              src="/logo.png"
              alt=""
              className="site-logo h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
            />
            <span className="font-black text-sm sm:text-base tracking-tight text-charcoal dark:text-white truncate leading-tight">
              CCworld
              <span className="font-semibold text-charcoal/60 dark:text-slate-400"> Consulting</span>
            </span>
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
            className="absolute inset-0 bg-charcoal/30 dark:bg-black/55 backdrop-blur-sm"
            aria-hidden
            onClick={closeMobile}
          />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-sm flex flex-col border-l border-charcoal/5 dark:border-slate-700 bg-background-light dark:bg-slate-900 shadow-2xl animate-[slideInRight_0.25s_ease-out]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-charcoal/5 dark:border-slate-700 shrink-0">
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt="" className="site-logo h-8 w-8 object-contain" />
                <span className="text-sm font-bold text-charcoal dark:text-white">Menu</span>
              </div>
              <button
                type="button"
                onClick={closeMobile}
                className="p-2 rounded-xl text-charcoal dark:text-white hover:bg-charcoal/5 dark:hover:bg-slate-800"
                aria-label="Close menu"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `block py-3.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-charcoal dark:text-slate-200 hover:bg-charcoal/5 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <EngageUsDropdown variant="mobile" onClose={closeMobile} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
