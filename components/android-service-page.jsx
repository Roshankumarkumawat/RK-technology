import AndroidIndustries from './android-industries';
import { ServiceFaq, ServiceFeatureSelector, ServiceProcess } from './service-detail-interactions';
import { ServiceEnquiry, ServiceHero } from './service-detail-layout';
import { androidServices, androidStack, androidProcess, androidCostTiers, androidFaq } from '../lib/android-development';

const sections = [
  ['services', 'Services'], ['industries', 'Industries'], ['tech-stack', 'Tech stack'],
  ['process', 'Process'], ['cost', 'Cost'], ['faq', 'FAQ'], ['enquiry', 'Enquiry']
];

const featureImages = ['android-hero', 'studio-design', 'software', 'mobile', 'studio-development', 'consultation'];
const features = androidServices.map(([title, summary], index) => ({
  title,
  summary,
  image: index === 0 ? '/assets/android-hero.webp' : '/assets/home/' + featureImages[index] + '.webp',
  href: '#enquiry',
  link: 'Discuss this feature'
}));

const stages = [
  { title: 'Discovery and planning', summary: 'Agree on the first Android release and review the proposed workflows.', steps: androidProcess.slice(0, 2) },
  { title: 'Development and testing', summary: 'Build and test the app on representative Android devices and versions.', steps: androidProcess.slice(2, 4) },
  { title: 'Deployment and support', summary: 'Prepare the Play release and monitor the rollout.', steps: androidProcess.slice(4) }
];

const faq = [
  { title: 'Planning and cost', questions: androidFaq.slice(0, 2) },
  { title: 'Android development', questions: [androidFaq[2], androidFaq[4], androidFaq[6]] },
  { title: 'Release and support', questions: [androidFaq[3], androidFaq[5], androidFaq[7]] }
];

export default function AndroidServicePage({ service }) {
  return (
    <div className="service-detail service-detail-with-nav android-page">
      <ServiceHero
        id="android-title"
        title={<>Android App <em>Development</em></>}
        eyebrow="Native development for phones and tablets"
        description="Build a native Android app customers or teams can use every day. We take it from the first prototype through device testing, Google Play launch and ongoing updates."
        art={['/assets/android-hero.webp', '/assets/home/mobile.webp']}
        highlights={[
          ['Native apps', 'Kotlin and Jetpack Compose', '#services'],
          ['Industries', 'Examples for teams and customers', '#industries'],
          ['Tech stack', 'Tools for Android releases', '#tech-stack'],
          ['Estimate', 'Compare project scopes', '#cost']
        ]}
      >
        <a className="button button-primary" href="#enquiry">Discuss your Android project <i className="arrow" aria-hidden="true" /></a>
        <a className="button button-outline" href="#services">Explore services <span aria-hidden="true">↓</span></a>
      </ServiceHero>

      <nav className="android-jump service-detail-nav" aria-label="Android page sections">
        <div className="wrap">{sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      </nav>

      <section className="section service-light" id="services" aria-labelledby="android-services-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="android-services-title">Android development <em>services</em></h2>
            <p>Plan a new app, improve your current one or prepare it for release.</p>
          </div>
          <ServiceFeatureSelector options={features} label="Android development services" />
        </div>
      </section>

      <section className="section service-light service-cost" id="industries" aria-labelledby="android-industries-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="android-industries-title">Android apps by industry</h2><p>Choose an industry to see workflows an Android app can support.</p></div>
          <AndroidIndustries />
        </div>
      </section>

      <section className="section service-light service-cost" id="tech-stack" aria-labelledby="android-stack-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="android-stack-title">Android tech stack</h2><p>We choose tools based on your device coverage, data and integration needs.</p></div>
          <dl className="android-stack service-info-card">
            {androidStack.map(([area, tools, purpose]) => <div key={area}><dt>{area}</dt><dd><strong>{tools}</strong><p>{purpose}</p></dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section service-dark service-process-section" id="process" aria-labelledby="android-process-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="android-process-title">Development process</h2><p>Review the scope, try each milestone and test the app before it goes to customers.</p></div>
          <ServiceProcess stages={stages} />
        </div>
      </section>

      <section className="section service-light" id="cost" aria-labelledby="android-cost-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="android-cost-title">Android app development cost</h2><p>Pricing depends on the features, integrations and devices in scope. Here is how typical project scopes differ.</p></div>
          <div className="android-grid">
            {androidCostTiers.map(([title, summary, items]) => (
              <article className="service-info-card" key={title}><h3>{title}</h3><p>{summary}</p><ul className="android-checks">{items.map(item => <li key={item}>{item}</li>)}</ul></article>
            ))}
          </div>
          <div className="android-estimate">
            <div><h3>What goes into an estimate</h3><p>Number of screens and roles, existing APIs, offline behavior, device testing, release and ongoing support. Third-party fees and hosting can be estimated separately.</p></div>
            <a className="button button-primary" href="#enquiry">Request a project estimate <i className="arrow" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section service-light service-faq" id="faq" aria-labelledby="android-faq-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="android-faq-title">Android development FAQs</h2><p>Answers about app updates, offline use and publishing to Google Play.</p></div>
          <ServiceFaq groups={faq} />
        </div>
      </section>

      <ServiceEnquiry service={service} title={<>Tell us about <em>your Android app</em></>}
        description="Share who will use it, the essential features, systems it needs to connect to and your target launch date." />
    </div>
  );
}
