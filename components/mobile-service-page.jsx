import { ServiceFaq, ServiceProcess, ServiceFeatureSelector } from './service-detail-interactions';
import { ServiceEnquiry, ServiceHero } from './service-detail-layout';
import { featuredSolutions } from '../lib/solutions';
import { services } from '../lib/services';
import { mobileAppCover } from '../lib/page-images';

const cover = {
  src: mobileAppCover,
  alt: 'Smartphones showing a booking app and a project dashboard beside a laptop with app wireframes',
  width: 1440,
  height: 960
};

function platform(slug, image) {
  const { title, summary } = services.find(service => service.slug === slug);
  return { title, summary, image, href: '/services/' + slug, link: 'Explore ' + title };
}

const mobileOptions = [
  platform('ios-app-development', '/assets/home/mobile.webp'),
  platform('android-app-development', '/assets/android-hero.webp'),
  {
    title: 'Cross-platform development',
    summary: 'Use a shared codebase for iOS and Android when their workflows align, with native integrations for device-specific features.',
    image: '/assets/home/software.webp',
    href: '#tech-stack',
    link: 'Compare development options'
  },
  platform('mobile-app-design', '/assets/home/studio-design.webp'),
  platform('mobile-app-maintenance', '/assets/home/studio-development.webp')
];

export default function MobileServicePage({ service, guide }) {
  const [, , stack, releaseCheck, costFactors] = guide;
  const phases = [
    {
      title: 'Discovery and planning', summary: 'Agree on the audience, the first release and the technical choices that will guide the build.',
      steps: [
        ['Requirements', 'Identify the people using the app and the tasks it needs to support.'],
        ['Workflow review', 'Map the main journey, exceptions and systems the app will connect to.'],
        ['Technical architecture', 'Choose platform, data and integration patterns for the planned scope.'],
        ['Design and prototype', service.delivery]
      ]
    },
    {
      title: 'Development and testing', summary: 'Build the key workflows in stages and test them on the devices your users rely on.',
      steps: [
        ['Interface development', 'Implement accessible screens, navigation and interaction states.'],
        ['Build and integration', service.features[1][1]],
        ['Device testing', releaseCheck],
        ['Beta feedback', 'Review a test build with representative users and resolve release blockers.']
      ]
    },
    {
      title: 'Deployment and support', summary: 'Prepare store releases, plan the rollout and agree what to monitor after launch.',
      steps: [
        ['Store preparation', service.features[2][1]],
        ['Release rollout', 'Confirm signing, distribution access and the rollout plan.'],
        ['Monitoring and updates', 'Review crashes, feedback and supported OS versions after launch.'],
        ['Next release', 'Prioritize fixes and improvements once the app is in use.']
      ]
    }
  ];
  const faq = [
    {
      title: 'Planning and scope', questions: [
        [service.question, service.answer],
        ['What affects the cost of a mobile app?', costFactors],
        ['What should I include in an enquiry?', 'Tell us who will use the app, which tasks it should support, the platforms you need and your preferred launch timeline.']
      ]
    },
    {
      title: 'Development and launch', questions: [
        ['Which technologies can you use?', stack],
        ['Do you help prepare apps for the stores?', 'We prepare release builds, privacy details and store listings for review through the appropriate developer accounts.']
      ]
    },
    {
      title: 'Updates and support', questions: [
        ['Can you take over an existing mobile app?', 'Yes. We begin by reviewing the codebase, dependencies, store access and signing setup.'],
        ['What happens after launch?', 'We can plan crash monitoring, OS compatibility updates and maintenance around the needs of the released app.']
      ]
    }
  ];

  return (
    <div className="service-detail mobile-app-page">
      <ServiceHero
        title={<>Mobile App <em>Development</em></>}
        eyebrow="Native iOS, Android and cross-platform apps"
        description="RK Technology designs, builds and launches mobile apps around the tasks your customers and teams need to complete."
        cover={cover}
        highlightLabel="Mobile development options"
        highlights={[
          ['iOS', 'Native Apple apps', '/services/ios-app-development'],
          ['Android', 'Native Android apps', '/services/android-app-development'],
          ['Cross-platform', 'Shared app development', '#tech-stack'],
          ['App care', 'Updates and support', '/services/mobile-app-maintenance']
        ]}
      >
        <a className="button button-primary" href="#enquiry">Discuss your app <i className="arrow" aria-hidden="true" /></a>
        <a className="button button-outline" href="#mobile-project">View project concept <i className="arrow" aria-hidden="true" /></a>
      </ServiceHero>

      <section className="section service-light" id="features" aria-labelledby="mobile-services-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="mobile-services-title">Mobile app services for <em>your next release</em></h2>
            <p>Choose a development option based on the devices your audience uses and how they’ll work with your app.</p>
          </div>
          <ServiceFeatureSelector options={mobileOptions} label="Mobile app services" />
        </div>
      </section>

      <section className="section service-dark service-strategy" aria-labelledby="mobile-strategy-title">
        <div className="wrap service-detail-split">
          <div>
            <h2 id="mobile-strategy-title">Turn your app idea into a <em>release plan</em></h2>
            <p className="lead">Start with one complete user journey. We’ll help you define the first version, identify integrations and plan how to test it before launch.</p>
            <a className="button button-primary" href="#enquiry">Plan your mobile app <i className="arrow" aria-hidden="true" /></a>
          </div>
          <img className="service-detail-photo" src="/assets/home/consultation.webp" alt="" width="508" height="508" loading="lazy" />
        </div>
      </section>

      <section className="section service-light" id="use-cases" aria-labelledby="mobile-use-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="mobile-use-title">Mobile apps by industry</h2>
            <p>Explore workflows for shopping, appointments, deliveries and day-to-day operations.</p>
          </div>
          <ul className="service-industry-grid">
            {featuredSolutions.map(({ slug, title, summary }) => (
              <li key={slug}>
                <a href={'/solutions/' + slug}>
                  <img src={'/assets/home/' + slug + '.webp'} alt="" width="508" height="508" loading="lazy" />
                  <div><h3>{title}</h3><p>{summary}</p></div>
                  <i className="arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section service-dark service-project" id="mobile-project" aria-labelledby="mobile-project-title">
        <div className="wrap service-detail-split">
          <img className="service-detail-photo" src="/assets/home/mobile.webp" alt="" width="508" height="508" loading="lazy" />
          <div>
            <p className="eyebrow">Project concept</p>
            <h2 id="mobile-project-title">A simpler way to <em>book appointments</em></h2>
            <p className="lead">Explore how customers could choose a time, get confirmation and reschedule from their phone, while staff keep a shared view of availability.</p>
            <a className="button button-outline" href="/portfolio/appointment-booking">View booking concept <i className="arrow" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section service-dark service-process-section" id="process" aria-labelledby="mobile-process-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="mobile-process-title">How we build your app</h2>
            <p>See what happens at each stage, from agreeing on the scope to shipping and supporting the app.</p>
          </div>
          <ServiceProcess stages={phases} />
        </div>
      </section>

      <section className="section service-light" id="tech-stack" aria-labelledby="mobile-stack-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading">
            <h2 id="mobile-stack-title">Tech stack and integrations</h2>
            <p>Choose the approach based on devices, app requirements and the systems you already use.</p>
          </div>
          <div className="service-info-card"><h3>Native and shared development</h3><p>{stack}</p></div>
        </div>
      </section>

      <section className="section service-light service-cost" id="cost" aria-labelledby="mobile-cost-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading"><h2 id="mobile-cost-title">Mobile app development cost</h2></div>
          <div className="service-info-card"><h3>What affects your estimate</h3><p>{costFactors}</p><a className="text-link" href="#enquiry">Request an estimate <i className="arrow" aria-hidden="true" /></a></div>
        </div>
      </section>

      <section className="section service-light service-faq" id="faq" aria-labelledby="mobile-faq-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="mobile-faq-title">Mobile app development FAQs</h2></div>
          <ServiceFaq groups={faq} />
        </div>
      </section>

      <ServiceEnquiry service={service} title={<>Tell us about <em>your mobile app</em></>}
        description="Share who will use it, the features you need and your preferred launch window." />
    </div>
  );
}
