import { Link } from 'react-router-dom';
import { useLang, useTitle } from '../i18n';
import { projects, findProject } from '../content/projects';
import { about, contact, contactSection, home, process, services, whatsappLink, work } from '../content/site';
import Section from '../components/Section';
import Screen from '../components/Screen';
import { ArrowRight, ArrowUpRight } from '../components/Icons';

export default function Home() {
  const { t } = useLang();
  useTitle(t(home.title));

  return (
    <>
      <Hero />

      <Section id="projets" index="01" label={t(work.eyebrow)}>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(work.title)}</h2>
          <p className="mt-4 text-lg text-ink-2">{t(work.text)}</p>
        </div>

        <div className="mt-16 space-y-24">
          {projects.map((project, i) => (
            <article key={project.slug} className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
              <Link to={`/projets/${project.slug}`} className="group block" aria-label={`${project.name} — ${t(work.caseStudy)}`}>
                <Screen shot={project.cover} className="transition-transform duration-500 group-hover:-translate-y-1" />
              </Link>

              <div>
                <p className="eyebrow">
                  {String(i + 1).padStart(2, '0')} · {t(project.kind)}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <Link to={`/projets/${project.slug}`} className="hover:text-accent">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-4 text-ink-2">{t(project.summary)}</p>

                <ul className="mt-6 space-y-2 border-t border-line pt-5 text-[15px]">
                  {t(project.highlights).map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-xs leading-relaxed text-muted">{project.stack.join(' · ')}</p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                  <Link to={`/projets/${project.slug}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-paper transition-colors hover:bg-accent">
                    {t(work.caseStudy)} <ArrowRight />
                  </Link>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 link-underline">
                    {t(work.liveDemo)} <ArrowUpRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="services" index="02" label={t(services.eyebrow)}>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(services.title)}</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {services.items.map((item) => {
            const example = findProject(item.example);
            return (
              <div key={item.example} className="flex flex-col border-t border-ink pt-5">
                <h3 className="text-lg font-semibold">{t(item.title)}</h3>
                <p className="mt-3 text-ink-2">{t(item.text)}</p>
                <ul className="mt-5 space-y-1.5 text-[15px] text-ink-2">
                  {t(item.points).map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                {example && (
                  <Link to={`/projets/${example.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-ink">
                    <span className="eyebrow !text-accent">{t(services.exampleLabel)}</span> {example.name} <ArrowRight />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section index="03" label={t(process.eyebrow)}>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(process.title)}</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={i} className="bg-paper p-6">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-lg font-semibold">{t(step.title)}</h3>
              <p className="mt-2 text-[15px] text-ink-2">{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="a-propos" index="04" label={t(about.eyebrow)}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(about.title)}</h2>
            <div className="mt-6 space-y-4 text-lg text-ink-2">
              {t(about.paragraphs).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">{t(about.skillsTitle)}</p>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {about.skills.map((group) => (
                <div key={group.group.en} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                  <dt className="text-sm font-medium">{t(group.group)}</dt>
                  <dd className="space-y-0.5 text-sm text-ink-2">
                    {t(group.items).map((item) => (
                      <span key={item} className="block">{item}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <ContactSection />
    </>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:pb-28">
      <div className="grid items-end gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow">
            <span className="mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" aria-hidden="true" />
            {t(home.eyebrow)}
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.75rem]">
            {t(home.headline)}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-2">{t(home.intro)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={whatsappLink(t(home.whatsappText))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-paper transition-colors hover:bg-accent-ink"
            >
              {t(home.ctaPrimary)} <ArrowRight />
            </a>
            <Link to={{ pathname: '/', hash: '#projets' }} className="font-medium link-underline">
              {t(home.ctaSecondary)}
            </Link>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-sm lg:max-w-none">
          <img
            src="/images/arsene-djivoedo.webp"
            alt="Arsène Djivoedo"
            width={960}
            height={1200}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-lg object-cover object-top"
          />
          <figcaption className="eyebrow mt-3">{t(home.portraitCaption)}</figcaption>
        </figure>
      </div>

      <dl className="mt-16 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {home.facts.map((fact) => (
          <div key={fact.label.en}>
            <dt className="text-lg font-semibold">{t(fact.value)}</dt>
            <dd className="text-sm text-muted">{t(fact.label)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ContactSection() {
  const { t } = useLang();
  const rows = [
    { label: t(contactSection.labels.whatsapp), value: contact.phoneDisplay, href: whatsappLink(t(home.whatsappText)) },
    { label: t(contactSection.labels.email), value: contact.email, href: `mailto:${contact.email}` },
    { label: t(contactSection.labels.linkedin), value: 'Arsène Djivoedo', href: contact.linkedin },
    { label: t(contactSection.labels.github), value: 'Ars98-dji', href: contact.github },
  ];

  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow !text-paper/60">
            <span className="text-[#7fb8b3]">05</span> — {t(contactSection.eyebrow)}
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{t(contactSection.title)}</h2>
          <p className="mt-5 max-w-lg text-lg text-paper/70">{t(contactSection.text)}</p>
        </div>
        <ul className="self-end divide-y divide-paper/15 border-y border-paper/15">
          {rows.map((row) => (
            <li key={row.label}>
              <a
                href={row.href}
                target={row.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span className="eyebrow !text-paper/55">{row.label}</span>
                <span className="flex items-center gap-2 text-right font-medium break-all group-hover:text-[#9fd0cb]">
                  {row.value} <ArrowUpRight className="size-4 shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
