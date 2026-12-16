import type { Shot } from '../content/projects';
import { useLang } from '../i18n';

/** A screenshot in a minimal browser or phone frame. */
export default function Screen({ shot, eager = false, className = '' }: { shot: Shot; eager?: boolean; className?: string }) {
  const { t } = useLang();
  if (shot.mobile) {
    return (
      <figure className={`mx-auto w-full max-w-[280px] overflow-hidden rounded-[1.75rem] border border-line bg-paper-2 p-2 ${className}`}>
        <img src={shot.src} alt={t(shot.alt)} width={780} height={1688} loading={eager ? 'eager' : 'lazy'} decoding="async" className="w-full rounded-[1.35rem]" />
      </figure>
    );
  }
  return (
    <figure className={`overflow-hidden rounded-lg border border-line bg-paper-2 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>
      <img src={shot.src} alt={t(shot.alt)} width={1440} height={900} loading={eager ? 'eager' : 'lazy'} decoding="async" className="block w-full" />
    </figure>
  );
}
