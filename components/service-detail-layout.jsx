import EnquiryForm from './enquiry';

export function ServiceHero({ title, eyebrow, description, art, cover, highlights, highlightLabel = 'Service highlights', parent = { title: 'Services', href: '/services' }, id = 'offering-title', children }) {
  return (
    <section className={cover ? 'service-detail-hero service-hero-with-cover' : 'service-detail-hero'} aria-labelledby={id}>
      <div className="wrap service-detail-hero-content">
        <div className="service-hero-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={parent.href}>{parent.title}</a></nav>
          <h1 id={id}>{title}</h1>
          <p className="service-hero-category">{eyebrow}</p>
          <p className="lead">{description}</p>
          <div className="actions">{children}</div>
        </div>
        {cover ? (
          <img className="service-hero-cover" src={cover.src} alt={cover.alt}
            width={cover.width} height={cover.height} fetchPriority="high" />
        ) : art && (
          <>
            <img className="service-hero-art service-hero-art-left" src={art[0]} alt="" />
            <img className="service-hero-art service-hero-art-right" src={art[1]} alt="" />
          </>
        )}
      </div>
      <ul className="wrap service-hero-links" aria-label={highlightLabel}>
        {highlights.map(([label, detail, href]) => (
          <li key={href}><a href={href}><strong>{label}</strong><span>{detail}</span></a></li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceEnquiry({ service, title, description, solution, serviceOptions = [{ name: service.title }] }) {
  const contactParams = new URLSearchParams({ service: service.slug });
  if (solution) contactParams.set('solution', solution);

  return (
    <section className="section contact service-enquiry" id="enquiry" aria-labelledby="service-enquiry-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="service-enquiry-title">{title}</h2>
          <p className="lead">{description}</p>
          <a className="button button-outline offering-contact-link" href={'/contact?' + contactParams}>Open contact page <i className="arrow" aria-hidden="true" /></a>
        </div>
        <EnquiryForm title="Project enquiry" serviceOptions={serviceOptions} selectedService={service.title} solution={solution} />
      </div>
    </section>
  );
}
