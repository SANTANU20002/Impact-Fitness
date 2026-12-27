const background = '/assets/images/backgrounds/top_sub_sections_bg.webp';

export default function PageBanner({ title }) {
  return (
    <section className="page-banner" style={{ backgroundImage: `url(${background})` }}>
      <h1 className="page-banner-title">{title}</h1>
      <nav className="page-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span><span>{title}</span>
      </nav>
    </section>
  );
}
