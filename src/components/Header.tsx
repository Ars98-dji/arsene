import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n';
import { nav, home, whatsappLink } from '../content/site';
import LangToggle from './LangToggle';

export default function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="text-[15px] font-semibold tracking-tight">
          Arsène Djivoedo
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-ink-2 md:flex" aria-label="Navigation">
          {nav.map((item) => (
            <Link key={item.id} to={{ pathname: '/', hash: `#${item.id}` }} className="transition-colors hover:text-ink">
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LangToggle />
          <a
            href={whatsappLink(t(home.whatsappText))}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent sm:inline-block"
          >
            {t(home.ctaPrimary)}
          </a>
          <button
            type="button"
            className="-mr-2 p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-px w-5 bg-ink" />
            <span className="mt-1.5 block h-px w-5 bg-ink" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line px-5 pb-6 pt-2 md:hidden" aria-label="Navigation">
          {nav.map((item) => (
            <Link key={item.id} to={{ pathname: '/', hash: `#${item.id}` }} className="block border-b border-line/70 py-3 text-lg">
              {t(item.label)}
            </Link>
          ))}
          <a href={whatsappLink(t(home.whatsappText))} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper">
            {t(home.ctaPrimary)}
          </a>
        </nav>
      )}
    </header>
  );
}
