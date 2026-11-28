import { LuArrowUpRight } from 'react-icons/lu';

export default function ProfileLink({ profile, Icon }) {
  const { name, url, accent } = profile;
  const style = { '--accent': accent };

  const body = (
    <>
      <span className="plink__icon">
        <Icon aria-hidden="true" />
      </span>
      <span className="plink__text">
        <span className="plink__name">{name}</span>
        <span className="plink__hint">
          {url ? (
            <>
              Open profile <LuArrowUpRight aria-hidden="true" />
            </>
          ) : (
            'Link coming soon'
          )}
        </span>
      </span>
    </>
  );

  if (!url) {
    return (
      <span className="plink plink--soon" style={style}>
        {body}
      </span>
    );
  }

  return (
    <a
      className="plink"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      aria-label={`${name} profile (opens in a new tab)`}
    >
      {body}
    </a>
  );
}