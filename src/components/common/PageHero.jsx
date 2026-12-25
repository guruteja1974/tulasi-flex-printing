import './PageHero.css';

export default function PageHero({ eyebrow, title, description, children, image }) {
  const style = image
    ? {
        backgroundImage:
          `linear-gradient(105deg, rgb(74 19 91 / 96%) 0%, rgb(88 28 105 / 82%) 58%, rgb(169 74 175 / 48%) 58%, rgb(240 194 223 / 28%) 100%), ` +
          `url("${image}")`,
      }
    : undefined;

  return (
    <header className="page-hero" style={style}>
      <div className="container--wide page-hero__inner">
        <p className="page-hero__eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__description">{description}</p>
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </header>
  );
}
