import { solutionCatalog } from './solution-catalog.js';

const originalSolutions = [
  { slug: 'e-commerce', title: 'E-commerce', category: 'Retail', icon: '01', summary: 'Storefronts, catalogues and order workflows.', intro: 'Help shoppers find the right product and help your team stay on top of availability and orders.', features: [['Product catalogue', 'Organize products with filters, variants and useful descriptions.'], ['Checkout', 'Make costs, delivery options and next steps clear.'], ['Order operations', 'Plan order status updates and returns.']] },
  { slug: 'healthcare', title: 'Healthcare', category: 'Services', icon: '02', summary: 'Appointment scheduling and patient-facing experiences.', intro: 'Make it easier to schedule a visit, send reminders and give front-desk staff a clear view of availability.', features: [['Appointments', 'Show availability by provider and location.'], ['Reminders', 'Give patients time to confirm or reschedule.'], ['Staff tools', 'Let staff manage hours and booking exceptions.']] },
  { slug: 'real-estate', title: 'Real Estate', category: 'Services', icon: '03', summary: 'Property listings, viewing requests and enquiry routing.', intro: 'Help people narrow down properties and give agents enough context to follow up on viewing requests.', features: [['Property discovery', 'Filter by location, budget and property type.'], ['Viewing requests', 'Capture preferred dates and hand the request to the right agent.'], ['Listing management', 'Update availability and property details in one place.']] },
  { slug: 'logistics', title: 'Logistics', category: 'Operations', icon: '04', summary: 'Dispatch tools, tracking and delivery status updates.', intro: 'Give dispatch teams a shared view of deliveries and make handoffs easier to follow.', features: [['Dispatch', 'Assign work and see open deliveries.'], ['Status tracking', 'Record meaningful milestones and delays.'], ['Customer updates', 'Notify customers when arrival times or delivery status changes.']] },
  { slug: 'education', title: 'Education', category: 'Services', icon: '05', summary: 'Course discovery, enrolment and learner dashboards.', intro: 'Make it easier to compare courses, register and see what comes next.', features: [['Course discovery', 'Help learners filter by level, schedule and format.'], ['Enrolment', 'Capture the details instructors need before a course starts.'], ['Learning progress', 'Show upcoming sessions and completed milestones.']] },
  { slug: 'professional-services', title: 'Professional Services', category: 'Operations', icon: '06', summary: 'Client intake, project workspaces and approval workflows.', intro: 'Collect project requirements in one place and give everyone a clear view of responsibilities and approvals.', features: [['Client intake', 'Ask questions that route requests to the right team.'], ['Project workspace', 'Make deliverables, documents and status visible.'], ['Approvals', 'Record who reviewed a request and what happens next.']] }
];

const originalsBySlug = new Map(originalSolutions.map((solution) => [solution.slug, solution]));
const listedSlugs = new Set(solutionCatalog.map(([slug]) => slug));

export const solutions = [
  ...solutionCatalog.map(([slug, title, category, summary, features]) => {
    const existing = originalsBySlug.get(slug);
    if (existing) return { ...existing, title };
    return { slug, title, category, summary, features };
  }),
  ...originalSolutions.filter(({ slug }) => !listedSlugs.has(slug))
];

export const featuredSolutions = originalSolutions.map(({ slug }) => (
  solutions.find((solution) => solution.slug === slug)
));
