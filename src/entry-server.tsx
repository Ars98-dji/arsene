import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { LangProvider } from './i18n';
import App from './App';
import { projects } from './content/projects';
import { home } from './content/site';

export const SITE = 'https://arsene-djivoedo.vercel.app';

/** Pages to pre-render at build time, with their own title and description (French, the default). */
export const pages = [
  { path: '/', title: home.title.fr, description: '' },
  ...projects.map((p) => ({
    path: `/projets/${p.slug}`,
    title: `${p.name} · ${p.kind.fr} · Arsène Djivoedo`,
    description: p.summary.fr,
    image: SITE + p.cover.src,
  })),
];

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <LangProvider initial="fr">
          <App />
        </LangProvider>
      </StaticRouter>
    </StrictMode>,
  );
}
