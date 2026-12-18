import EnquiryForm from '../../components/enquiry';
import { ContactMethods } from '../../components/contact-methods';
import { enquiryServices, services } from '../../lib/services';
import { solutions } from '../../lib/solutions';
import { canonicalMetadata } from '../../lib/site-url';

export const metadata = {
  title: 'Contact',
  description: 'Tell RK Technology about your website, mobile app, software or automation project.',
  ...canonicalMetadata('/contact')
};

export default async function Contact({ searchParams }) {
  const { service, solution } = await searchParams;
  const selected = typeof service === 'string'
    ? enquiryServices.find((option) => option.slug === service)?.name || services.find((item) => item.aliases.includes(service))?.title
    : undefined;
  const selectedSolution = typeof solution === 'string' ? solutions.find(({ slug }) => slug === solution) : undefined;

  return (
    <section className="section contact contact-page" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <p className="eyebrow section-label">Contact</p>
          <h1 id="contact-title">Tell us what you <em>want to build.</em></h1>
          <p className="lead">Share what you need and any timeline you have in mind.</p>
          {selectedSolution && <p className="enquiry-topic">Solution: <strong>{selectedSolution.title}</strong></p>}
          <ContactMethods />
        </div>
        <EnquiryForm title="Project enquiry" serviceOptions={enquiryServices} selectedService={selected} solution={selectedSolution?.slug} />
      </div>
    </section>
  );
}
