import { notFound, permanentRedirect } from 'next/navigation';
import { collections } from '../../../lib/content';
import { solutionDetails } from '../../../lib/solution-details';
import { SectionIntro } from '../../../components/site';
import { articleImages, projectImages } from '../../../lib/page-images';
import { serviceGuides } from '../../../lib/service-guides';
import { solutionGuides } from '../../../lib/solution-guides';
import { canonicalMetadata } from '../../../lib/site-url';
import SolutionDetailPage from '../../../components/solution-detail-page';
import AndroidServicePage from '../../../components/android-service-page';
import MobileServicePage from '../../../components/mobile-service-page';
import ServiceDetailPage from '../../../components/service-detail-page';
import './service-detail.css';

function findPage(section, slug) {
  const collection = Object.hasOwn(collections, section) && collections[section];
  const item = collection && collection.items.find((item) => item.slug === slug);
  if (!item && section === 'services') {
    const renamed = collection.items.find(({ aliases }) => aliases.includes(slug));
    if (renamed) permanentRedirect('/services/' + renamed.slug);
  }
  if (!item) notFound();
  return { collection, item };
}

export function generateStaticParams() {
  return Object.entries(collections).flatMap(([section, collection]) => collection.items.map(({slug}) => ({ section, slug })));
}

export async function generateMetadata({ params }) {
  const { section, slug } = await params;
  const { item } = findPage(section, slug);
  const description = section === 'services' && slug === 'android-app-development'
    ? 'Explore RK Technology’s native Android development services, Kotlin stack, project process and cost factors. Send an Android project enquiry.'
    : item.summary;
  return {
    title: section === 'case-studies' ? item.title + ' case study' : item.title,
    description,
    ...canonicalMetadata('/' + section + '/' + slug)
  };
}

export default async function DetailPage({ params }) {
  const { section, slug } = await params;
  const { collection, item } = findPage(section, slug);
  if (section === 'services' && slug === 'android-app-development') return <AndroidServicePage service={item} />;
  if (section === 'services' && slug === 'mobile-app-development') return <MobileServicePage service={item} guide={serviceGuides[slug]} />;
  if (section === 'services') return <ServiceDetailPage service={item} guide={serviceGuides[slug]} />;
  if (section === 'solutions') return <SolutionDetailPage item={item} guide={solutionGuides[slug]} solution={solutionDetails[slug]} />;
  const isCaseStudy = section === 'case-studies';
  const image = item.visual ? projectImages[item.visual] : articleImages[item.category];
  return (
    <>
      <SectionIntro title={item.title} description={item.summary} parent={{ title:collection.title, href:'/' + section }}
        type={isCaseStudy ? 'Sample case study' : item.visual ? 'Project concept' : item.category}
        className="article-hero" images={image ? [image] : undefined} />
      <section className="section detail-section">
        <div className="wrap detail-grid">
          <article className="detail-content">
            {item.intro && <p className="lead">{item.intro}</p>}
            {item.features.map(([title, text]) => <div className="detail-block" key={title}><h2>{title}</h2><p>{text}</p></div>)}
            {section === 'portfolio' && <a className="text-link" href={'/case-studies/' + slug}>Read the case study <i className="arrow" aria-hidden="true" /></a>}
          </article>
          <aside className="detail-aside">
            <h2>Discuss a project</h2>
            <p>Share your requirements and your preferred timeline.</p>
            <a className="button button-primary" href="/contact">Start an enquiry <i className="arrow" aria-hidden="true" /></a>
          </aside>
        </div>
      </section>
    </>
  );
}
