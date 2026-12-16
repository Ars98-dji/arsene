import { Link } from 'react-router-dom';
import { useLang, useTitle } from '../i18n';
import { notFound } from '../content/site';
import { ArrowLeft } from '../components/Icons';

export default function NotFound() {
  const { t } = useLang();
  useTitle(`${t(notFound.title)} · Arsène Djivoedo`);
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{t(notFound.title)}</h1>
      <p className="mt-4 text-lg text-ink-2">{t(notFound.text)}</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 font-medium link-underline">
        <ArrowLeft /> {t(notFound.back)}
      </Link>
    </section>
  );
}
