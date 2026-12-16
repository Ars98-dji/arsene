import { useLang, type Lang } from '../i18n';

const options: Lang[] = ['fr', 'en'];

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center font-mono text-xs" role="group" aria-label="Langue / Language">
      {options.map((option, i) => (
        <span key={option} className="flex items-center">
          {i > 0 && <span className="px-1.5 text-line" aria-hidden="true">/</span>}
          <button
            type="button"
            onClick={() => setLang(option)}
            aria-pressed={lang === option}
            className={`uppercase tracking-wider transition-colors ${lang === option ? 'text-ink' : 'text-muted hover:text-ink'}`}
          >
            {option}
          </button>
        </span>
      ))}
    </div>
  );
}
