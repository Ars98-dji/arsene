import { useLang } from '../i18n';
import { contact, footer } from '../content/site';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} Arsène Djivoedo · {t(footer.location)}
        </p>
        <div className="flex gap-5">
          <a className="hover:text-ink" href={`mailto:${contact.email}`}>E-mail</a>
          <a className="hover:text-ink" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-ink" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
