import { projects, posts } from '../lib/content';
import { services } from '../lib/services';
import { featuredSolutions, solutions } from '../lib/solutions';
import { projectImages } from '../lib/page-images';
import { canonicalMetadata } from '../lib/site-url';
import { Cards, ContactBanner } from '../components/site';
import { whatsappUrl } from '../components/contact-methods';
import ServiceExplorer from '../components/service-explorer';
import { ProjectShowcase } from '../components/showcase';
import './home.css';

export const metadata = canonicalMetadata('/');

const catalogStats = [
  [services.length, 'Development services', '/services'],
  [solutions.length, 'Software solutions', '/solutions'],
  [projects.length, 'Project concepts', '/portfolio'],
  [posts.length, 'Planning guides', '/blog']
];

const servicePreviews = [
  ['mobile-app-development', '▯', 'mobile'],
  ['web-development', '</>', 'web'],
  ['ai-development', '✦', 'ai'],
  ['custom-software', '▦', 'software'],
  ['business-automation', '↻', 'workflow'],
  ['ecommerce-app-development', '◇', 'web'],
  ['mobile-app-design', '◫', 'studio-design'],
  ['full-stack-development', '⌘', 'studio-development'],
  ['cloud-migration-services', '☁', 'ai'],
  ['devops-consulting-services', '↗', 'software']
].map(([slug, symbol, photo]) => {
  const { title, summary, features } = services.find(service => service.slug === slug);
  return { slug, title, summary, features, symbol, photo };
});

const aiServices = [
  ['ai-development', '/assets/home/ai.webp'],
  ['ai-chatbot-development', '/assets/home/workflow.webp'],
  ['ai-agent-development', '/assets/hero-studio.webp']
].map(([slug, image]) => {
  const { title, summary } = services.find(service => service.slug === slug);
  return { slug, title, summary, image };
});

const featuredProjects = projects
  .filter(({ visual }) => projectImages[visual])
  .map(project => ({ ...project, photo: projectImages[project.visual] }));

const studioPhotos = ['studio-team', 'studio-planning', 'studio-design', 'studio-development'];

const milestones = [
  ['Scope the first release', 'Agree on the users, business goals and features that belong in the first version.'],
  ['Design around real tasks', 'Use prototypes to review the actions customers and staff need to complete.'],
  ['Review working software', 'Try the most important features as they’re built and use feedback to guide the next release.']
];

const delivery = [
  ['Maintainable software', 'Build with clear components and document the decisions a future maintainer will need.'],
  ['Clear access rules', 'Plan what customers, staff and administrators can see or change.'],
  ['Connected workflows', 'Plan how the product fits into your existing data, tools and handoffs.'],
  ['Accessibility and performance', 'Check navigation, speed and readability on the devices people will use.'],
  ['A practical launch plan', 'Test the critical journeys and prepare the team responsible for running the product.'],
  ['Room for the next release', 'Identify what to monitor after launch and where future improvements can deliver the most value.']
];

export default function Home() {
  return (
    <div className="homepage">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-main">
          <div className="wrap home-hero-copy">
            <p className="eyebrow">Web · Mobile · AI &amp; Automation</p>
            <h1 id="home-title">Smarter apps for <em>everyday business.</em></h1>
            <p className="lead">RK Technology builds websites, mobile apps and custom software that help you serve customers and simplify how your team works.</p>
            <div className="actions">
              <a className="button button-primary" href="/contact">Start a project <i className="arrow" aria-hidden="true" /></a>
              <a className="button button-outline" href="#featured-services">Explore services <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
        <ul className="wrap home-capabilities" aria-label="Explore RK Technology">
          {catalogStats.map(([count, label, href]) => (
            <li key={href}><a href={href}><strong>{count}</strong><span>{label}</span></a></li>
          ))}
        </ul>
        <ul className="wrap home-capability-links" aria-label="Popular services">
          {servicePreviews.slice(0, 5).map(({ slug, title, symbol }) => (
            <li key={slug}><a href={'/services/' + slug}><span aria-hidden="true">{symbol}</span>{title}</a></li>
          ))}
        </ul>
      </section>

      <section className="section home-intro" aria-labelledby="home-intro-title">
        <div className="wrap">
          <div className="home-split">
            <div>
              <h2 id="home-intro-title">From first idea to <em>launch-ready software</em></h2>
              <p className="lead">Work with RK Technology to plan, design and build the next version of your website, app or internal software.</p>
              <ul className="home-checklist">
                <li>Start with the work your users need to get done</li>
                <li>Review the product as it takes shape</li>
                <li>Test the key journeys before launch</li>
              </ul>
              <a className="button button-primary" href="/about">How we work <i className="arrow" aria-hidden="true" /></a>
            </div>
            <div className="home-collage">
              {studioPhotos.map(photo => (
                <img key={photo} src={'/assets/home/' + photo + '.webp'} alt="" width="883" height="440" loading="lazy" />
              ))}
            </div>
          </div>
          <div className="home-method-grid">
            {milestones.map(([title, summary]) => (
              <article className="home-method-card" key={title}><h3>{title}</h3><p>{summary}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-services" className="section home-services" aria-labelledby="home-services-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2 id="home-services-title">What we <em>build for businesses</em></h2>
              <p>Explore the development services we offer for websites, mobile apps, business software, cloud infrastructure and automation.</p>
            </div>
            <a className="text-link" href="/services">Explore all services <i className="arrow" aria-hidden="true" /></a>
          </div>
          <ServiceExplorer services={servicePreviews} />
        </div>
      </section>

      <section className="section home-consultation" aria-labelledby="home-consultation-title">
        <div className="wrap home-split">
          <div>
            <h2 id="home-consultation-title">Planning your next software project?</h2>
            <p className="lead">Tell us what you need to build or improve. We can help you define the first release, choose an approach and identify the integrations your team needs.</p>
            <a className="button button-outline" href="/contact">Discuss your project <i className="arrow" aria-hidden="true" /></a>
          </div>
          <img className="home-consultation-photo" src="/assets/home/consultation.webp" alt="" width="508" height="508" loading="lazy" />
        </div>
      </section>

      <section className="section home-ai" aria-labelledby="home-ai-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2 id="home-ai-title">AI for everyday workflows</h2>
              <p>Explore AI apps, chatbots and agents for tasks with a clear purpose, useful inputs and a way to verify the results.</p>
            </div>
            <a className="text-link" href="/services/ai-development">Explore AI development <i className="arrow" aria-hidden="true" /></a>
          </div>
          <ul className="home-image-grid">
            {aiServices.map(({ slug, title, summary, image }) => (
              <li key={slug}>
                <a className="home-image-card" href={'/services/' + slug}>
                  <img src={image} alt="" loading="lazy" />
                  <div><h3>{title}</h3><p>{summary}</p></div>
                  <i className="arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-work" aria-labelledby="home-work-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2 id="home-work-title">Project concepts</h2>
              <p>See how a storefront, a booking app and an enquiry workflow can solve different customer and operations problems.</p>
            </div>
            <a className="text-link" href="/portfolio">View portfolio <i className="arrow" aria-hidden="true" /></a>
          </div>
          <ProjectShowcase projects={featuredProjects} />
        </div>
      </section>

      <section className="section home-industries" aria-labelledby="home-industries-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2 id="home-industries-title">Solutions by industry</h2>
              <p>Browse software ideas for retail, healthcare, real estate, logistics, education and professional services.</p>
            </div>
            <a className="text-link" href="/solutions">Browse solutions <i className="arrow" aria-hidden="true" /></a>
          </div>
          <ul className="home-image-grid">
            {featuredSolutions.map(({ slug, title, summary }) => (
              <li key={slug}>
                <a className="home-image-card" href={'/solutions/' + slug}>
                  <img src={'/assets/home/' + slug + '.webp'} alt="" width="508" height="508" loading="lazy" />
                  <div><h3>{title}</h3><p>{summary}</p></div>
                  <i className="arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-delivery" aria-labelledby="home-delivery-title">
        <div className="wrap">
          <div className="section-heading"><h2 id="home-delivery-title">What to expect on your project</h2></div>
          <div className="home-method-grid">
            {delivery.map(([title, summary]) => (
              <article className="home-method-card" key={title}><h3>{title}</h3><p>{summary}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section work home-insights" aria-labelledby="home-blog-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="home-blog-title">From the blog</h2>
            <a className="text-link" href="/blog">Read the blog <i className="arrow" aria-hidden="true" /></a>
          </div>
          <Cards items={posts.slice(0, 3)} path="/blog" heading="h3" />
        </div>
      </section>
      <ContactBanner />
      <a className="home-contact-float" href={whatsappUrl} aria-label="Chat with RK Technology on WhatsApp">
        <i className="home-contact-icon" aria-hidden="true" />
      </a>
    </div>
  );
}
