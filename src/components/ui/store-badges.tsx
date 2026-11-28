const APP_STORE_URL = 'https://apps.apple.com/de/app/id6809963985';

interface StoreBadgesProps {
  align?: 'start' | 'center';
  size?: 'default' | 'compact';
  className?: string;
}

export function StoreBadges({
  align = 'start',
  size = 'default',
  className = '',
}: StoreBadgesProps) {
  const alignClass =
    align === 'center'
      ? 'justify-center'
      : 'justify-center lg:justify-start';

  const imgStyle =
    size === 'default'
      ? { height: 'clamp(2.75rem, 3.8vw, 3.75rem)' }
      : undefined;

  const imgClass =
    size === 'compact' ? 'h-10 w-auto' : 'w-auto';

  return (
    <div className={`flex flex-wrap items-start gap-3 sm:gap-4 ${alignClass} ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cookly im Apple App Store laden"
        className="hover:scale-105 transition-transform inline-block shrink-0"
      >
        <img
          src="/app-store-badge-de.svg"
          alt="Laden im App Store"
          style={imgStyle}
          className={imgClass}
          width="120"
          height="40"
        />
      </a>

      <div
        className="inline-flex flex-col items-center shrink-0 select-none"
        aria-label="Google Play (Coming Soon)"
      >
        <img
          src="/GetItOnGooglePlay.png"
          alt="Jetzt bei Google Play (Coming Soon)"
          style={imgStyle}
          className={`${imgClass} opacity-65`}
          width="478"
          height="142"
        />
        <span className="mt-1.5 text-xs font-medium text-slate-500">
          (Coming Soon)
        </span>
      </div>
    </div>
  );
}
