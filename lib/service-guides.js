// Each service has its own example, stack, pilot check and estimate drivers.
export const serviceGuides = {
  'mobile-app-development': [
    'Booking platforms, healthcare scheduling and field operations',
    'A customer books on a phone while the operations team manages availability and changes in its existing tools.',
    'Kotlin and Swift for native development, React Native or Flutter for shared development, REST APIs, and the Apple and Google test tracks.',
    'Test install, sign-in recovery, background notifications and weak connections on representative Android and iOS devices.',
    'The number of platforms and device sizes, custom design, offline behavior, device features, integrations and store launch support.'
  ],
  'ecommerce-app-development': [
    'Retail, wholesale and subscription commerce',
    'A customer finds a variant, buys through a supported payment provider and follows delivery or return status.',
    'Native or cross-platform mobile UI, Shopify or other commerce APIs where supported, payment provider SDKs, and inventory and shipping integrations.',
    'Run checkout with an out-of-stock variant, a rejected payment and a partial refund.',
    'Catalogue size, markets and currencies, loyalty or subscriptions, fulfilment rules and how many checkout and inventory systems must connect.'
  ],
  'web-development': [
    'B2B services, local businesses and online retail',
    'A visitor finds a service through search, compares it with related services and submits an enquiry from a phone.',
    'Next.js, React, a CMS where editors need it, responsive CSS, image optimization, and CRM or email integrations.',
    'Check the site on phones, verify content editing and redirects, and submit an enquiry end to end.',
    'Page types, content migration, custom design and illustrations, languages, CMS workflow and integrations such as forms or product feeds.'
  ],
  'web-app-development': [
    'Operations dashboards, subscription products and client workspaces',
    'Staff submit requests, managers review decisions and both teams can see the current version of a shared record.',
    'React and TypeScript, REST or GraphQL, PostgreSQL, role-based authentication and browser tests.',
    'Test conflicting edits, access restrictions, validation and how the dashboard handles an unavailable API.',
    'The number of roles, workflows, data imports, dashboards, third-party integrations and reliability requirements.'
  ],
  'web-portal-development': [
    'Customer service, partner networks and employee services',
    'A partner signs in, sees only its account documents, submits a request and tracks the next action.',
    'Next.js, OAuth or SSO, role-based authorization, object storage and a CRM or ticketing integration.',
    'Verify document visibility for each account type, expired links and how service staff reassign requests.',
    'User groups and permissions, the number of systems accessed, document handling and the amount of existing data to migrate.'
  ],
  'ios-app-development': [
    'Consumer apps, staff tools and iPad workspaces',
    'A customer starts a workflow on an iPhone and uses an iPad layout for longer tasks.',
    'Swift, SwiftUI or UIKit where appropriate, XCTest, TestFlight and App Store Connect.',
    'Verify the app on representative iPhones and iPads, test permission changes and install a signed TestFlight build.',
    'Supported iOS versions, adaptive layouts, device features, backend integrations and App Store release support.'
  ],
  'custom-software': [
    'Service operations, manufacturing and internal finance',
    'An operations team moves approval requests out of shared spreadsheets and can see who owns each exception.',
    'A web interface, PostgreSQL, stable APIs and queued jobs for imports, notifications and integration work.',
    'Replay historical examples with the team, including duplicates, cancellations and approvals outside normal rules.',
    'The complexity of business rules, the number of departments and integrations, reporting, migration and ongoing support.'
  ],
  'full-stack-development': [
    'Software products, data dashboards and service platforms',
    'A new feature accepts a request in the UI, enforces permissions in the API and stores a consistent record.',
    'React or Next.js, TypeScript, compatible REST or GraphQL APIs, a relational database and CI checks.',
    'Validate a vertical slice from UI through database and staging deployment before scaling the architecture.',
    'Number of application surfaces, data model, integration volume, performance targets and deployment ownership.'
  ],
  'node-js-development': [
    'Real-time dashboards, API products and integration services',
    'A dashboard receives live status while background jobs process incoming integration events.',
    'Node.js LTS, TypeScript, Express or Fastify, PostgreSQL, Redis for applicable queue workloads and OpenTelemetry.',
    'Load test the API and verify reconnects, retries and duplicate event handling.',
    'Traffic patterns, concurrency, live connections, data storage, integration contracts and monitoring requirements.'
  ],
  'backend-development': [
    'Business platforms, transactional APIs and mobile backends',
    'A mobile or web client submits a transaction to an API that validates permissions and updates reliable records.',
    'Typed APIs, PostgreSQL, queued jobs, OAuth or OIDC where needed, and centralized logs and metrics.',
    'Test authorization boundaries, duplicate events, slow dependencies and recovery after an interrupted job.',
    'Number of domains and integrations, traffic and availability targets, storage, queue workloads and existing data quality.'
  ],
  'frontend-development': [
    'Commerce, dashboards and public service websites',
    'A visitor completes a complex form on a phone or keyboard and can recover from a failed request.',
    'React and TypeScript, responsive CSS, semantic HTML, Storybook when useful and Playwright for critical flows.',
    'Check real content, keyboard navigation, responsive layouts and both slow and failed API states.',
    'UI complexity, design system maturity, browser support, accessibility requirements and API readiness.'
  ],
  'laravel-development': [
    'Back-office applications, web portals and API-supported products',
    'An admin reviews incoming records, applies permissions and triggers an asynchronous report export.',
    'PHP, Laravel, Eloquent, MySQL or PostgreSQL, queues and PHPUnit or Pest.',
    'Run staging migrations, test queued tasks and verify the upgrade path against existing dependencies.',
    'Existing PHP and Laravel versions, packages to replace, reporting, queue hosting and migration complexity.'
  ],
  'cloud-migration-services': [
    'Legacy applications, managed database moves and multi-environment platforms',
    'A lower-risk workload moves first, using a cutover plan that the operations team can verify and reverse.',
    'Cloud provider migration tools, infrastructure as code, backup and restore tooling and workload monitoring.',
    'Time a staging migration, reconcile data and rehearse rollback before moving an important workload.',
    'Workload count, dependency complexity, data volume and transfer costs, downtime constraints and redesign needs.'
  ],
  'devops-consulting-services': [
    'Product teams, SaaS release workflows and shared engineering platforms',
    'A team replaces manual release steps with a tested pipeline and knows how to roll back a failed deployment.',
    'GitHub Actions or GitLab CI, Terraform, Docker, and cloud monitoring chosen for the existing environment.',
    'Deploy a change and roll it back in staging; verify that alerts and release approvals reach the right people.',
    'Number of repositories and environments, infrastructure changes, release approvals and observability gaps.'
  ],
  'aws-cloud-services': [
    'Web platforms, event-driven workloads and managed data services',
    'An application runs in AWS with defined access roles, cost visibility and a tested data recovery plan.',
    'AWS IAM, VPC, CloudWatch, S3 and appropriately scoped compute and database services such as ECS or RDS.',
    'Review permissions and restore a backup in staging before approving production operations.',
    'Compute and data volume, availability targets, network transfer, retention, support and the services you choose.'
  ],
  'erp-software-development': [
    'Wholesale, manufacturing and inventory-led operations',
    'A buyer approves a purchase order and warehouse and finance teams see the related stock and accounting records.',
    'Relational data models, workflow and reporting tools, import pipelines and supported finance and inventory interfaces.',
    'Run a purchase, receipt and stock adjustment through the pilot and reconcile totals against existing records.',
    'Module count, workflow variation across sites, integrations, data cleanup, reporting and phased rollout effort.'
  ],
  'ai-development': [
    'Document-heavy operations, internal knowledge and customer support',
    'A reviewer receives a suggested extraction from a document and can correct the output before it becomes a business record.',
    'Approved model APIs, source retrieval and permissions, structured data extraction, evaluation datasets and usage monitoring.',
    'Compare results with representative examples and record where the system should defer to a human.',
    'Model and infrastructure usage, data preparation, evaluation volume, interfaces, integrations and ongoing monitoring.'
  ],
  'ai-chatbot-development': [
    'Customer support, product help and employee knowledge',
    'A visitor asks about a product, gets an answer based on approved content and can reach a human when needed.',
    'Authorized language models, approved content retrieval, a web or messaging channel, and support ticket integrations.',
    'Check cited knowledge, out-of-scope questions, escalation and how the bot treats information a user cannot access.',
    'Channels, content sources, conversation volumes, human handoff, evaluation and ongoing content management.'
  ],
  'ai-agent-development': [
    'Document review, support triage and internal workflow assistance',
    'An assistant drafts a routing decision for staff approval and records what it was allowed to do.',
    'Approved model APIs, scoped internal tools, approval checkpoints, task queues and action logs.',
    'Pilot in draft mode and test denied actions, interruptions and approval boundaries before allowing changes.',
    'Number of approved tools, workflow decisions, evaluation, approvals, model usage and supervision interfaces.'
  ],
  'it-consulting-services': [
    'Growing businesses, distributed teams and multi-system operations',
    'Decision-makers can see which systems support critical work and which upgrades should come first.',
    'Service inventory, architecture diagrams, cost and performance data, and documented decision tracking.',
    'Validate proposed priorities with system owners and test the highest-risk assumption in a small pilot.',
    'Number of systems and stakeholders, depth of review, access to documentation and whether implementation is included.'
  ],
  'software-consulting-services': [
    'Teams planning a product, modernizing a codebase or improving delivery',
    'A team reviews a slow or unreliable feature and leaves with a phased plan for making it easier to maintain.',
    'Code and dependency analysis, application profiling, architecture models and test results.',
    'Trace a critical journey through the current implementation and confirm the plan against a representative scenario.',
    'Codebase size, architectural depth, deliverables, stakeholders and the number of environments or integrations reviewed.'
  ],
  'mobile-app-design': [
    'Booking, commerce and internal staff applications',
    'A user completes the core task in a prototype before the team invests in an app build.',
    'Figma prototypes, native iOS and Android design conventions, component specifications and accessibility checks.',
    'Test the core flow with representative users and verify empty, loading and error states before handoff.',
    'Number of journeys and screen sizes, design system work, research and testing rounds, and handoff detail.'
  ],
  'mobile-app-maintenance': [
    'Published iOS and Android apps, enterprise apps and cross-platform apps',
    'An existing app remains compatible with new OS versions while the team addresses recurring crashes and store requirements.',
    'Android Studio, Xcode, platform testing tracks, crash reporting and dependency tooling for the installed framework.',
    'Reproduce issues, verify the release build and use a staged rollout to watch for regressions.',
    'Code health, supported operating system versions, issue backlog, release cadence and agreed support coverage.'
  ],
  'iot-app-development': [
    'Facilities, fleet operations and connected equipment',
    'Operators can monitor equipment status and distinguish missing telemetry from an actual change.',
    'Supported device protocols such as MQTT, IoT gateway or cloud interfaces, time-series storage and authenticated dashboards.',
    'Test command permissions, duplicate readings and device reconnection on actual supported hardware.',
    'Device types, telemetry rate, protocol compatibility, connectivity, retention, alerts and hardware testing.'
  ],
  'pos-development': [
    'Retail stores, hospitality and multi-location checkout',
    'A cashier records a sale or return, verifies payment and leaves a record inventory staff can reconcile.',
    'Supported payment terminal SDKs, barcode scanning, receipt printers, a stock API and a local queue if required.',
    'Test failed terminal payments, offline operation, returns and end-of-shift reconciliation.',
    'Number of sites and tills, hardware integrations, payment provider, inventory sync and offline requirements.'
  ],
  'b2b-portal-development': [
    'Wholesale distributors, manufacturers and partner networks',
    'A buyer sees contract pricing for its company and submits an order through an agreed approval workflow.',
    'A web portal, account roles or SSO, account pricing logic and ERP or order management integrations.',
    'Verify contract prices, minimum orders, approvals and stock for several types of partner accounts.',
    'Account tiers, catalogue and pricing rules, purchase approval, ERP integration, onboarding and historical data imports.'
  ],
  'business-automation': [
    'Sales operations, internal approvals and customer service',
    'Work is routed to the right owner and unusual cases stay visible instead of vanishing from a queue.',
    'Workflow orchestration, webhooks, queues, CRM or messaging integrations and run logs.',
    'Test missing inputs, repeated events, deadlines and manual review before enabling the automation broadly.',
    'Workflow paths, systems involved, exception handling, event volume, alerts and ongoing ownership.'
  ]
};
