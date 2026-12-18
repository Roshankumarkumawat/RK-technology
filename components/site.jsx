import { imagePath, projectImages } from '../lib/page-images';

export function SectionIntro({ title, description, parent, type, images, children, id = 'page-title', className = '' }) {
  return (
    <section className={'subhero ' + className} aria-labelledby={id}>
      <div className={images?.length ? 'wrap subhero-grid' : 'wrap'}>
        <div>
          {parent && <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={parent.href}>{parent.title}</a></nav>}
          {type && <p className="eyebrow">{type}</p>}
          <h1 id={id}>{title}</h1>
          <p className="lead">{description}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        {images?.length > 0 && (
          <div className={images.length === 2 ? 'subhero-art subhero-gallery' : 'subhero-art'} aria-hidden="true">
            {images.map((image, index) => (
              <img key={image} src={imagePath(image)} alt="" fetchPriority={index === 0 ? 'high' : undefined} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Cards({ items, path, heading: Heading = 'h2', className = 'service-grid' }) {
  return (
    <div className={className}>
      {items.map((item) => {
        const image = item.image || projectImages[item.visual];
        return (
          <article className={image ? 'project' : 'service-card'} key={item.slug}>
            {image && <img className="project-image" src={imagePath(image)} alt="" loading="lazy" />}
            <div className={image ? 'project-text' : 'card-content'}>
              {item.category && <p className="card-category">{item.category}{item.field ? ' · ' + item.field : ''}</p>}
              <Heading><a href={path + '/' + item.slug}>{item.title} <i className="arrow" aria-hidden="true" /></a></Heading>
              <p>{item.summary}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ContactBanner() {
  return <section className="contact-banner"><div className="wrap"><div><h2>Have a project in mind?</h2><p>Tell us what you want to build and what you need it to do.</p></div><a className="button button-primary" href="/contact">Talk about your project <i className="arrow" aria-hidden="true" /></a></div></section>;
}
