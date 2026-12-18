import { notFound } from 'next/navigation';
import { collections } from '../../lib/content';
import { Cards, ContactBanner, SectionIntro } from '../../components/site';
import { PortfolioGrid } from '../../components/showcase';
import { catalogMatcher } from '../../lib/catalog-search';
import { articleImages, serviceCatalogImage, solutionImage } from '../../lib/page-images';
import { canonicalMetadata } from '../../lib/site-url';
import './catalog.css';

const presentation = {
  services: {
    title: <>Software development <em>services</em></>,
    images: ['software', 'mobile'],
    heading: 'Explore our services',
    searchHint: 'Find a service by name, technology or area of work.',
    placeholder: 'Try Android, AI or cloud',
    browse: 'Browse services'
  },
  solutions: {
    title: <>Software <em>solutions</em></>,
    images: ['/assets/solutions/logistics.webp', '/assets/solutions/healthcare.webp'],
    heading: 'Explore solutions',
    searchHint: 'Find a solution by industry, workflow or application.',
    placeholder: 'Try healthcare or delivery',
    browse: 'Browse solutions'
  },
  portfolio: {
    title: <>Project <em>portfolio</em></>,
    images: ['web', 'mobile'],
    heading: 'Project concepts',
    browse: 'Explore the portfolio'
  },
  'case-studies': {
    title: <>Software <em>case studies</em></>,
    images: ['studio-planning', 'software'],
    heading: 'Browse case studies',
    browse: 'Explore case studies'
  },
  blog: {
    title: <>RK Technology <em>blog</em></>,
    images: ['studio-design', 'studio-development'],
    heading: 'Explore the blog',
    searchHint: 'Find a practical guide for planning your next project.',
    placeholder: 'Try AI or mobile apps',
    browse: 'Read the blog'
  }
};

function searchUrl(path, query, page, showServices) {
  const params = new URLSearchParams();
  if (showServices) params.set('type', 'services');
  if (query) params.set('q', query);
  if (page > 1) params.set('page', String(page));
  return params.size ? path + '?' + params : path;
}

export function generateStaticParams() {
  return Object.keys(collections).map(section => ({ section }));
}

async function readCatalog({ params, searchParams }) {
  const { section } = await params;
  const collection = Object.hasOwn(collections, section) && collections[section];
  if (!collection) notFound();

  const search = collection.searchable ? await searchParams : {};
  const showServices = section === 'solutions' && search.type === 'services';
  const directory = showServices ? collections.services : collection;
  const query = typeof search.q === 'string' ? search.q.trim().slice(0, 100) : '';
  const match = catalogMatcher(query);
  const matches = directory.items.filter(({ title, summary, category, intro, aliases }) => match(title, summary, category, intro, aliases));
  const pageSize = directory.pageSize ?? 4;
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = typeof search.page === 'string' && /^\d+$/.test(search.page)
    ? Math.max(1, Math.min(pages, Number(search.page)))
    : 1;
  const results = collection.searchable ? matches.slice((page - 1) * pageSize, page * pageSize) : matches;

  return { section, collection, directory, showServices, query, matches, pages, page, results };
}

export async function generateMetadata(props) {
  const { section, collection, showServices, query, page } = await readCatalog(props);
  const path = showServices ? '/services' : '/' + section;

  return {
    title: collection.title,
    description: collection.description,
    ...(query ? { robots: { index: false, follow: true } } : canonicalMetadata(searchUrl(path, '', page, false)))
  };
}

export default async function CollectionPage(props) {
  const { section, collection, directory, showServices, query, matches, pages, page, results } = await readCatalog(props);
  const design = presentation[section];
  const searchDesign = showServices ? presentation.services : design;
  const serviceDirectory = directory === collections.services;
  const displayImage = serviceDirectory ? serviceCatalogImage
    : section === 'solutions' ? solutionImage
    : section === 'blog' ? item => articleImages[item.category]
    : null;
  const items = displayImage ? results.map(item => ({ ...item, image: displayImage(item) })) : results;
  const path = '/' + section;
  const catalogId = section === 'services' ? 'service-catalog' : section + '-catalog';
  const anchor = '#' + catalogId;
  const firstPageUrl = searchUrl(path, '', 1, showServices) + anchor;

  return (
    <div className="catalog-page">
      <SectionIntro
        title={design.title}
        description={collection.description}
        images={design.images}
        id={section === 'services' ? 'services-title' : 'page-title'}
        className={section === 'services' ? 'services-hero' : ''}
      >
        <a className="button button-primary" href={anchor}>{design.browse} <span aria-hidden="true">↓</span></a>
        <a className="button button-outline" href="/contact">Discuss a project <i className="arrow" aria-hidden="true" /></a>
      </SectionIntro>

      <section id={catalogId} className="section collection" aria-labelledby={catalogId + '-title'}>
        <div className="wrap">
          <div className="catalog-header">
            <div>
              <h2 id={catalogId + '-title'}>{searchDesign.heading}</h2>
              {searchDesign.searchHint && <p>{searchDesign.searchHint}</p>}
            </div>
            {collection.searchable && (
              <form className="search-form" method="get" action={path + anchor} role="search">
                {showServices && <input type="hidden" name="type" value="services" />}
                <label htmlFor="collection-query">Search {directory.title.toLowerCase()}</label>
                <div className="search-controls">
                  <input id="collection-query" name="q" type="search" maxLength={100} defaultValue={query} placeholder={searchDesign.placeholder} />
                  <button type="submit" className="button button-primary">Search</button>
                </div>
                {query && <a href={firstPageUrl} className="text-link clear-search">Clear search</a>}
              </form>
            )}
          </div>
          {section === 'solutions' && (
            <nav className="catalog-directory-switch" aria-label="Browse catalogue">
              <a className="filter" href={'/solutions' + anchor} aria-current={!showServices ? 'page' : undefined}>Industry solutions</a>
              <a className="filter" href={'/solutions?type=services' + anchor} aria-current={showServices ? 'page' : undefined}>Development services</a>
            </nav>
          )}
          {collection.searchable && (query || section !== 'blog') && (
            <p className="result-count">
              {matches.length} {directory.singular + (matches.length === 1 ? '' : 's')}{query && <> found for “{query}”</>}
            </p>
          )}
          {items.length === 0 ? (
            <div className="catalog-empty">
              <h3>No matching {directory.singular}s</h3>
              <p>Try a broader search term or browse the full directory.</p>
              <a className="text-link" href={firstPageUrl}>Browse all {directory.singular}s <i className="arrow" aria-hidden="true" /></a>
            </div>
          ) : section === 'portfolio' ? (
            <PortfolioGrid items={items} />
          ) : (
            <Cards items={items} path={showServices ? '/services' : path} heading="h3"
              className={serviceDirectory ? 'service-grid service-catalog-grid' : undefined} />
          )}
          {collection.searchable && pages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              {page > 1 && <a className="previous-page" href={searchUrl(path, query, page - 1, showServices) + anchor}>Previous</a>}
              <span>Page {page} of {pages}</span>
              {page < pages && <a className="next-page" href={searchUrl(path, query, page + 1, showServices) + anchor}>Next</a>}
            </nav>
          )}
        </div>
      </section>
      <ContactBanner />
    </div>
  );
}
