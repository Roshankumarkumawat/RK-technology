import { ServiceFaq, ServiceFeatureSelector, ServiceProcess } from './service-detail-interactions';
import { ServiceEnquiry, ServiceHero } from './service-detail-layout';
import { services, enquiryServices } from '../lib/services';
import { solutionImage } from '../lib/page-images';

const sections = [
  ['features', 'Features'], ['use-cases', 'Use cases'], ['process', 'Process'],
  ['tech-stack', 'Tech stack'], ['cost', 'Cost'], ['faq', 'FAQ'], ['enquiry', 'Enquiry']
];

const highlights = [
  ['Features', 'What the solution covers', '#features'],
  ['Workflow', 'How people use it', '#use-cases'],
  ['Integrations', 'Systems and tools', '#tech-stack'],
  ['Estimate', 'What affects project cost', '#cost']
];

const solutionCovers = {
  'food-delivery': {
    src: '/assets/solutions/food-delivery-cover.webp',
    alt: 'A phone showing a yellow food-ordering app surrounded by burgers, fries and salad',
    width: 1440,
    height: 960
  },
  'dating-app': {
    src: '/assets/solutions/dating-app-cover.webp',
    alt: 'Two phones showing a dating profile and a mutual match on a cafe table',
    width: 1440,
    height: 960
  }
};

export default function SolutionDetailPage({ item, guide, solution }) {
  const [scenario, stack, costFactors, verification] = guide;
  const titleWords = item.title.split(' ');
  const lastWord = titleWords.pop();
  const image = solutionImage(item);
  const features = item.features.map(([title, summary]) => ({ title, summary, image, href: '#enquiry', link: 'Discuss this feature' }));
  const serviceSlug = /\bapp\b/i.test(item.title + ' ' + item.summary) ? 'mobile-app-development' : 'custom-software';
  const enquiryService = services.find(({ slug }) => slug === serviceSlug);

  const stages = [
    {
      title: 'Discovery and planning',
      summary: 'Agree on the audience, the most important workflow and the scope for a first release.',
      steps: [['Who will use it', solution.roles], ['Pilot scenario', scenario]]
    },
    {
      title: 'Build and integration',
      summary: 'Review the core features and connect the systems that support the workflow.',
      steps: [...item.features, ['Systems to connect', solution.integrations]]
    },
    {
      title: 'Testing and rollout',
      summary: 'Check the main journeys and exceptions before widening access.',
      steps: [['Acceptance checks', verification], ['Launch plan', solution.launch]]
    }
  ];

  const faq = [
    {
      title: 'Features and scope',
      questions: [
        [solution.question, solution.answer],
        ['What can the first release cover?', solution.launch]
      ]
    },
    {
      title: 'Integrations and testing',
      questions: [
        ['Which systems can it connect to?', solution.integrations],
        ['How will the workflow be tested?', verification]
      ]
    },
    {
      title: 'Cost and enquiries',
      questions: [
        ['What affects the estimate?', costFactors],
        ['What should I include in an enquiry?', 'Describe the people who will use it, the tasks they need to complete, the systems you already use and your target launch date. Include a budget range if you have one.']
      ]
    }
  ];

  return (
    <div className="service-detail service-detail-with-nav solution-detail-page">
      <ServiceHero
        title={<>{titleWords.join(' ')} <em>{lastWord}</em></>}
        eyebrow={item.category + ' solutions'}
        description={item.summary}
        art={[image, '/assets/hero.webp']}
        cover={solutionCovers[item.slug]}
        highlights={highlights}
        highlightLabel="Solution highlights"
        parent={{ title: 'Solutions', href: '/solutions' }}
      >
        <a className="button button-primary" href="#enquiry">Discuss your solution <i className="arrow" aria-hidden="true" /></a>
        <a className="button button-outline" href="#features">Explore features <span aria-hidden="true">↓</span></a>
      </ServiceHero>

      <nav className="android-jump service-detail-nav" aria-label="Solutions page sections">
        <div className="wrap">{sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      </nav>

      <section className="section service-light" id="features" aria-labelledby="solution-features-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="solution-features-title">What the solution <em>covers</em></h2>
            {item.intro && <p>{item.intro}</p>}
          </div>
          <ServiceFeatureSelector label="Solution features" options={features} />
        </div>
      </section>

      <section className="section service-dark service-strategy" id="use-cases" aria-labelledby="solution-use-title">
        <div className="wrap">
          <div className="service-detail-split">
            <div>
              <h2 id="solution-use-title">Users and <em>use cases</em></h2>
              <p className="lead">{solution.roles}.</p>
              <p className="eyebrow">Example project</p>
              <p className="service-example-copy">{scenario}</p>
            </div>
            <img className="service-detail-photo" src={image} alt="" width="508" height="508" loading="lazy" />
          </div>
          <div className="solution-workflow-panel">
            <h3>Example user workflow</h3>
            <ol>
              {solution.workflow.map(step => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section service-dark service-process-section" id="process" aria-labelledby="solution-process-title">
        <div className="wrap">
          <div className="service-section-heading">
            <h2 id="solution-process-title">Development process</h2>
            <p>Review the scope, try the key workflows and test the pilot before rollout.</p>
          </div>
          <ServiceProcess stages={stages} />
        </div>
      </section>

      <section className="section service-light" id="tech-stack" aria-labelledby="solution-stack-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading">
            <h2 id="solution-stack-title">Tech stack and integrations</h2>
            <p>We choose the final stack around your existing systems, access requirements and rollout plan.</p>
          </div>
          <div className="solution-integration-grid">
            <div className="service-info-card"><h3>Tools and architecture</h3><p>{stack}</p></div>
            <div className="service-info-card"><h3>Systems to connect</h3><p>{solution.integrations}</p></div>
          </div>
        </div>
      </section>

      <section className="section service-light service-cost" id="cost" aria-labelledby="solution-cost-title">
        <div className="wrap service-detail-split">
          <div className="service-section-heading"><h2 id="solution-cost-title">Project cost and estimates</h2></div>
          <div className="service-info-card">
            <h3>What affects your estimate</h3>
            <p>{costFactors}</p>
            <p>An estimate can show build, launch and ongoing costs separately.</p>
            <a className="text-link" href="#enquiry">Request an estimate <i className="arrow" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section service-light service-faq" id="faq" aria-labelledby="solution-faq-title">
        <div className="wrap">
          <div className="service-section-heading"><h2 id="solution-faq-title">Frequently asked questions</h2></div>
          <ServiceFaq groups={faq} />
        </div>
      </section>

      <ServiceEnquiry service={enquiryService} solution={item.slug} serviceOptions={enquiryServices}
        title={<>Tell us about <em>your solution</em></>} description={item.title} />
    </div>
  );
}
