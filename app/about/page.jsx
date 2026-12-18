import { ContactBanner, SectionIntro } from '../../components/site';
import { canonicalMetadata } from '../../lib/site-url';

export const metadata = {
  title: 'About',
  description: 'Learn how RK Technology plans, builds and launches digital projects.',
  ...canonicalMetadata('/about')
};

const steps = [
  ['Plan the project', 'Agree on the audience, the problem, the priorities and what the first release needs to do.'],
  ['Design and build', 'Review prototypes, try working features and give feedback while decisions are easy to change.'],
  ['Test and launch', 'Check key journeys on real devices and prepare the site or app for release.'],
  ['Review after launch', 'Look at how people use the product and use that feedback to prioritize improvements.']
];

export default function About() {
  return (
    <>
      <SectionIntro title={<>About <em>RK Technology</em></>}
        description="Websites, apps and software for businesses that want to serve customers or work more efficiently."
        images={['studio-team', 'studio-planning']}>
        <a className="button button-primary" href="#how-we-work">How we work <span aria-hidden="true">↓</span></a>
        <a className="button button-outline" href="/contact">Discuss a project <i className="arrow" aria-hidden="true" /></a>
      </SectionIntro>
      <section className="section about" id="how-we-work" aria-labelledby="approach-title">
        <div className="wrap about-grid">
          <div><h2 id="approach-title">How we work</h2><p className="lead">We agree on the first version together, build it in stages and test it before launch.</p></div>
          <ol className="process">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
