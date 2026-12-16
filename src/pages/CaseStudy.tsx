import { useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang, useTitle } from '../i18n';
import { findProject, projects } from '../content/projects';
import { caseStudy, home, whatsappLink } from '../content/site';
import Screen from '../components/Screen';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../components/Icons';
import { ContactSection } from './Home';
import NotFound from './NotFound';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;
  return <CaseStudyView key={project.slug} slug={project.slug} />;
}

function CaseStudyView({ slug }: { slug: string }) {
  const { t } = useLang();
  const project = findProject(slug)!;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  useTitle(`${project.name} · ${t(project.kind)} · Arsène Djivoedo`);

  const desktopShots = project.gallery.filter((s) => !s.mobile);
  const mobileShot = project.gallery.find((s) => s.mobile);

  return (
    <article>
      <header className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-14">
        <Link to={{ pathname: '/', hash: '#projets' }} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft /> {t(caseStudy.back)}
        </Link>

        <p className="eyebrow mt-10">{t(project.kind)}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">{project.name}</h1>
        <p className="mt-6 max-w-3xl text-xl text-ink-2 text-pretty">{t(project.summary)}</p>
        <p className="mt-4 text-sm text-muted">{t(project.context)}</p>

        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          <Meta label={t(caseStudy.meta.role)} value={t(caseStudy.meta.roleValue)} />
          <Meta label={t(caseStudy.meta.stack)} value={project.stack.join(', ')} />
          <Meta label={t(caseStudy.meta.year)} value="2026" />
          <div>
            <dt className="eyebrow">{t(caseStudy.meta.links)}</dt>
            <dd className="mt-2 flex flex-col gap-1.5 text-[15px] font-medium">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:text-accent-ink">
                {t(caseStudy.liveDemo)} <ArrowUpRight />
              </a>
              <a href={project.codeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                {t(caseStudy.code)} <ArrowUpRight />
              </a>
            </dd>
          </div>
        </dl>
      </header>

      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">
        <Screen shot={project.cover} eager />
      </div>

      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-16 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-16">
          <Block title={t(caseStudy.need)}>
            <p className="text-lg text-ink-2 text-pretty">{t(project.need)}</p>
          </Block>

          <Block title={t(caseStudy.built)}>
            <div className="grid gap-10 md:grid-cols-2">
              {project.built.map((group) => (
                <div key={group.title.en}>
                  <h3 className="font-semibold">{t(group.title)}</h3>
                  <ul className="mt-4 space-y-3 text-[15px] text-ink-2">
                    {t(group.items).map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block title={t(caseStudy.decisions)}>
            <ol className="space-y-5">
              {t(project.decisions).map((d, i) => (
                <li key={d} className="grid grid-cols-[2.5rem_1fr] text-ink-2">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </Block>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <dl className="grid grid-cols-3 gap-4 border-y border-line py-5 lg:grid-cols-1 lg:gap-5">
            {project.figures.map((f) => (
              <div key={f.label.en}>
                <dt className="text-2xl font-semibold tracking-tight">{f.value}</dt>
                <dd className="text-sm text-muted">{t(f.label)}</dd>
              </div>
            ))}
          </dl>
          <DemoAccess slug={project.slug} />
        </aside>
      </div>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="eyebrow">{t(caseStudy.screens)}</h2>
          <div className={`mt-8 grid items-start gap-8 ${mobileShot ? 'lg:grid-cols-[1fr_17rem]' : ''}`}>
            <div className="grid gap-8">
              {desktopShots.map((shot) => (
                <figure key={shot.src}>
                  <Screen shot={shot} />
                  <figcaption className="mt-3 text-sm text-muted">{t(shot.alt)}</figcaption>
                </figure>
              ))}
            </div>
            {mobileShot && (
              <figure className="lg:sticky lg:top-24">
                <Screen shot={mobileShot} />
                <figcaption className="mt-3 text-center text-sm text-muted">{t(mobileShot.alt)}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">{t(caseStudy.next)}</p>
            <Link to={`/projets/${next.slug}`} className="group mt-2 inline-flex items-center gap-3 text-3xl font-semibold tracking-tight hover:text-accent">
              {next.name} <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <a
            href={whatsappLink(t(home.whatsappText))}
            target="_blank"
            rel="noreferrer"
            className="text-ink-2 link-underline md:max-w-xs md:text-right"
          >
            {t(caseStudy.cta)}
          </a>
        </div>
      </section>

      <ContactSection />
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-2 text-[15px]">{value}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function DemoAccess({ slug }: { slug: string }) {
  const { t } = useLang();
  const { demoLogin, liveUrl } = findProject(slug)!;
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard unavailable: the value stays visible and selectable */
    }
  };

  return (
    <div className="rounded-lg border border-line bg-paper-2/60 p-5">
      <p className="eyebrow">{t(caseStudy.demoAccess)}</p>
      <ul className="mt-4 space-y-3 font-mono text-[13px]">
        {[demoLogin.email, demoLogin.password].map((value) => (
          <li key={value} className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate select-all">{value}</span>
            <button type="button" onClick={() => copy(value)} className="shrink-0 text-xs text-accent hover:text-accent-ink">
              {copied === value ? t(caseStudy.copied) : t(caseStudy.copy)}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{t(demoLogin.note)}</p>
      <a href={liveUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-accent">
        {t(caseStudy.liveDemo)} <ArrowUpRight />
      </a>
    </div>
  );
}
