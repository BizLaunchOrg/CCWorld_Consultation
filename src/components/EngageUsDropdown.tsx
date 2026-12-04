import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChat } from '../contexts/ChatContext';

const OFFICIAL_EMAIL = 'ccworldconsulting@gmail.com';
const WHATSAPP_URL = 'https://wa.me/2348035244102';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.149-.67.15-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.786-1.48-1.757-1.653-2.054-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.298.297-.497.099-.198.05-.372-.025-.521-.075-.149-.67-1.612-.916-2.203-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.075-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.148.198 2.095 3.2 5.075 4.487.709.306 1.26.489 1.691.626.71.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.312h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-2.995.787.8-2.92-.235-.374A9.958 9.958 0 012.5 11.998c0-5.523 4.477-10 10-10 2.663 0 5.159 1.039 7.032 2.933a9.885 9.885 0 012.937 7.042c-.002 5.522-4.48 10-10.002 10m8.413-18.018A11.815 11.815 0 001.5 11.998C1.5 18.299 6.7 23.5 13 23.5c3.148 0 6.093-1.229 8.306-3.453A11.72 11.72 0 0023.5 11.999a11.8 11.8 0 00-3.615-8.206z" />
    </svg>
  );
}

function EmailRow({ email, onCopy }: { email: string; onCopy: (e: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      onCopy(email);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <div className="flex items-center justify-between gap-2 py-1 group">
      <a href={`mailto:${email}`} className="text-sm text-primary hover:underline truncate flex-1 min-w-0">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 p-2 rounded-xl hover:bg-charcoal/5 dark:hover:bg-white/10 text-charcoal/50 dark:text-slate-400 hover:text-primary transition-colors"
        aria-label="Copy email"
      >
        {copied ? (
          <span className="text-xs text-primary font-bold">Copied!</span>
        ) : (
          <span className="material-symbols-outlined text-lg">content_copy</span>
        )}
      </button>
    </div>
  );
}

export function EngageUsDropdown({ variant = 'desktop', onClose }: { variant?: 'desktop' | 'mobile'; onClose?: () => void }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { openChat } = useChat();

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!open || variant !== 'desktop') return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, variant]);

  const handleCopy = () => setToast('ok');

  if (variant === 'mobile') {
    return (
      <div className="space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal/40 dark:text-slate-500 px-1">
          Engage with us
        </p>

        <div className="grid grid-cols-1 gap-2.5">
          <Link
            to="/contact"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl bg-primary px-4 py-3.5 text-white font-bold text-sm shadow-lg shadow-primary/20 touch-manipulation"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/15">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </span>
            Contact form
          </Link>
          <Link
            to="/consulting"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-800 border border-charcoal/10 dark:border-slate-700 px-4 py-3.5 text-charcoal dark:text-white font-bold text-sm touch-manipulation"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-[20px]">event_available</span>
            </span>
            Request Consultation
          </Link>
          <button
            type="button"
            onClick={() => {
              openChat();
              onClose?.();
            }}
            className="flex items-center gap-3 w-full rounded-2xl bg-white dark:bg-slate-800 border border-charcoal/10 dark:border-slate-700 px-4 py-3.5 text-charcoal dark:text-white font-bold text-sm touch-manipulation text-left"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-[20px]">chat</span>
            </span>
            Live Chat
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/25 px-4 py-3.5 text-[#128C7E] dark:text-[#25D366] font-bold text-sm touch-manipulation"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#25D366] text-white">
              <WhatsAppIcon className="h-4 w-4" />
            </span>
            WhatsApp
          </a>
        </div>

        <div className="rounded-2xl bg-charcoal/[0.03] dark:bg-slate-800/60 border border-charcoal/8 dark:border-slate-700 px-4 py-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal/40 dark:text-slate-500 mb-1">
            Email us
          </p>
          <EmailRow email={OFFICIAL_EMAIL} onCopy={handleCopy} />
        </div>

        {toast && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-lg z-[60]">
            Copied to clipboard
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative hidden md:block" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 px-4 lg:px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl shadow-md shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
        aria-expanded={open}
        aria-haspopup="true"
      >
        Engage with us
        <span className="material-symbols-outlined text-lg">{open ? 'expand_less' : 'expand_more'}</span>
      </button>
      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-xl overflow-hidden z-50 bg-white dark:bg-slate-800"
          role="menu"
        >
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-slate-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors border-b border-slate-200 dark:border-slate-600"
            role="menuitem"
          >
            Contact form
          </Link>
          <Link
            to="/consulting"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-slate-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors border-b border-slate-200 dark:border-slate-600"
            role="menuitem"
          >
            Request Consultation
          </Link>
          <button
            type="button"
            onClick={() => {
              openChat();
              setOpen(false);
            }}
            className="block w-full text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors border-b border-slate-200 dark:border-slate-600"
            role="menuitem"
          >
            Live Chat
          </button>
          <div className="p-3 space-y-3">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Email us</div>
            <EmailRow email={OFFICIAL_EMAIL} onCopy={handleCopy} />
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-8 right-8 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-lg z-[60]">
          Copied to clipboard
        </div>
      )}
    </div>
  );
}
