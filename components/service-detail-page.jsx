import { ServiceFaq, ServiceFeatureSelector, ServiceProcess } from './service-detail-interactions';
import { ServiceEnquiry, ServiceHero } from './service-detail-layout';
import { imagePath, serviceImage } from '../lib/page-images';

const sections = [
  ['features', 'Features'], ['use-cases', 'Use cases'], ['process', 'Process'],
  ['tech-stack', 'Tech stack'], ['cost', 'Cost'], ['faq', 'FAQ'], ['enquiry', 'Enquiry']
];

const highlights = [
  ['Features', 'What this service covers', '#features'],
  ['Use cases', 'Explore a project example', '#use-cases'],
  ['Process', 'See the delivery stages', '#process'],
  ['Estimate', 'What affects project cost', '#cost']
];

export default function ServiceDetailPage({ service, guide }) {
  const [users, scenario, stack, verification, costFactors] = guide;
  const titleWords = service.title.split(' ');
  const lastWord = titleWords.pop();
  const image = imagePath(serviceImage(service));
  const features = service.features.map(([title, summary]) => ({ title, summary, image, href: '#enquiry', link: 'Discuss this feature' }));

  const stages = [
    {
      title: 'Discovery and planning',
      summary: 'Agree on the scope, the people involved and the priorities for the first milestone.',
      steps: [['Who it’s for', users], ['First milestone', service.delivery]]
    },
    {
      title: 'Delivery and review',
      summary: 'Work through the core requirements and review the key decisions with your team.',
      steps: service.features
    },
    {
      title: 'Validation and handoff',
      summary: 'Check the proposed work against the agreed scope and prepare the next steps for your team.',
      steps: [['Acceptance checks', verification], ['Handoff', 'Review the outcome, document any follow-up work and agree who owns the next steps.']]
    }
  ];

  const faq = [
    {
      title: 'Service and scope',
      questions: [
        [service.question, service.answer],
        ['What should I include in an enquiry?', 'Describe who will use it, the tasks they need to complete, the systems you already use and your target timeline. Include a budget range if you have one.']
      ]
    },
    {
      title: 'Delivery and cost',
      questions: [
        ['What affects the estimate?', costFactors],
        ['How will we check the work?', verification]
      ]
    }
  ];

  return (
    <div className="service-detail service-detail-with-nav">
      <ServiceHero
        title={<>{titleWords.join(' ')} <em>{lastWord}</em></>}
        eyebrow={service.category + ' services'}
        description={service.summary}
        art={[image, '/assets/hero.webp']}
        highlights={highlights}
      >
        <a className="button button-primary" href="#enquiry">Discuss your project <i className="arrow" aria-hidden="true" /></a>
        <a className="button button-outline" href="#features">Explore features <span aria-hidden="true">↓</span></a>
      </ServiceHero>

      <nav className="android-jump service-detail-nav" aria-label="Services page sections">
        <div className="wrap">{sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      </nav>

      <section className="section service-light" id="features" aria-labelledby="service-features-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="service-features-title">What the service <em>covers</em></h2></div>
          <ServiceFeatureSelector options={features} />
        </div>
      </section>

      <section className="section service-dark service-strategy" id="use-cases" aria-labelledby="service-use-title">
        <div className="wrap service-detail-split">
          <div>
            <h2 id="service-use-title">Users and <em>use cases</em></h2>
            <p className="lead">{users}.</p>
            <p className="eyebrow">Example project</p>
            <p className="service-example-copy">{scenario}</p>
          </div>
          <img className="service-detail-photo" src={image} alt="" width="508" height="508" loading="lazy" />
        </div>
      </section>

      <section className="section service-dark service-process-section" id="process" aria-labelledby="service-process-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="service-process-title">How we work</h2>
            <p>Explore the steps from planning through delivery and validation.</p>
          </div>
          <ServiceProcess stages={stages} />
        </div>
      </section>

      <section className="section service-light" id="tech-stack" aria-labelledby="service-stack-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading"><h2 id="service-stack-title">Tech stack and integrations</h2></div>
          <div className="service-info-card"><h3>Tools and architecture</h3><p>{stack}</p></div>
        </div>
      </section>

      <section className="section service-light service-cost" id="cost" aria-labelledby="service-cost-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading"><h2 id="service-cost-title">Project cost and estimates</h2></div>
          <div className="service-info-card">
            <h3>What affects your estimate</h3>
            <p>{costFactors}</p>
            <p>An estimate can show build, launch and ongoing costs separately.</p>
            <a className="text-link" href="#enquiry">Request an estimate <i className="arrow" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section service-light service-faq" id="faq" aria-labelledby="service-faq-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="service-faq-title">Frequently asked questions</h2></div>
          <ServiceFaq groups={faq} />
        </div>
      </section>

      <ServiceEnquiry service={service} title={<>Tell us about <em>your project</em></>} description={service.title} />
    </div>
  );
}
