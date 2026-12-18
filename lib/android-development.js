export const androidServices = [
  ['Native Android apps', 'Build in Kotlin with Jetpack Compose and Android SDK capabilities such as camera, location and notifications.'],
  ['Android app design', 'Map key journeys and prototype layouts for phones and tablets, including screen-reader, text scaling and keyboard support.'],
  ['Business and field apps', 'Give staff a mobile workflow for assignments, checklists and reporting, with offline drafts where teams lack reliable signal.'],
  ['Commerce and booking', 'Connect product catalogues, checkout, bookings and order status to the systems your team already uses.'],
  ['App modernization', 'Update target SDKs, replace outdated dependencies and migrate screens or architecture in stages.'],
  ['Google Play release and maintenance', 'Prepare signed builds, test through release tracks and plan crash monitoring, updates and staged rollouts.']
];

export const androidIndustries = [
  {
    id: 'retail', title: 'Retail & eCommerce', description: 'Help shoppers find products and keep the store team informed from purchase to return.',
    examples: ['Searchable catalogue and inventory by location', 'Payments through a supported provider', 'Order status, returns and pickup updates'],
    href: '/solutions/e-commerce', link: 'Explore e-commerce solutions'
  },
  {
    id: 'logistics', title: 'Logistics', description: 'Give drivers and dispatchers a shared record of pickups, delays and completed stops.',
    examples: ['Driver schedules and delivery assignments', 'Offline capture of scans and delivery proof', 'Customer notifications and dispatch reporting'],
    href: '/solutions/logistics', link: 'Explore logistics solutions'
  },
  {
    id: 'healthcare', title: 'Healthcare', description: 'Support scheduling and follow-up while restricting sensitive information to authorized users.',
    examples: ['Appointments by provider and location', 'Reminders and accessible patient flows', 'Role-based access and authorized record integrations'],
    href: '/solutions/healthcare', link: 'Explore healthcare solutions'
  },
  {
    id: 'education', title: 'Education', description: 'Make enrolment, timetables and course progress easy to access on a phone or tablet.',
    examples: ['Course discovery and enrolment', 'Session reminders and course materials', 'Progress tracking with separate instructor access'],
    href: '/solutions/education', link: 'Explore education solutions'
  },
  {
    id: 'real-estate', title: 'Real Estate', description: 'Help prospects find listings, book viewings and reach an agent with the context they need.',
    examples: ['Property search with maps and filters', 'Saved searches and viewing requests', 'Agent assignment and follow-up tracking'],
    href: '/solutions/real-estate', link: 'Explore real estate solutions'
  },
  {
    id: 'operations', title: 'Field Operations', description: 'Move paper-based work onto devices and make site activity visible to supervisors.',
    examples: ['Assigned work, checklists and photo capture', 'Offline drafts and synchronization on reconnect', 'Supervisor review and reporting'],
    href: '/solutions/construction-management-software', link: 'Explore field operations software'
  }
];

export const androidStack = [
  ['Language and interface', 'Kotlin, Jetpack Compose, Material 3', 'Create native interfaces and use platform accessibility and navigation capabilities.'],
  ['App architecture', 'ViewModel, Coroutines, Flow', 'Keep UI state predictable and handle background work without blocking interaction.'],
  ['Local data and sync', 'Room, DataStore, WorkManager', 'Store records and preferences on the device and schedule work that can run when conditions allow.'],
  ['APIs and messaging', 'REST, Retrofit, Firebase Cloud Messaging', 'Connect business systems and deliver relevant notifications if the project requires them.'],
  ['Testing and diagnostics', 'JUnit, Compose UI testing, Crashlytics', 'Verify logic and critical flows, and review crashes during testing and rollout.'],
  ['Build and distribution', 'Gradle, Android App Bundles, Google Play Console', 'Produce signed builds, distribute test versions and manage staged releases.']
];

export const androidProcess = [
  ['Discovery and scope', 'Identify the audience, devices, business systems and success criteria. Agree on the feature list and what goes into the first release.'],
  ['Design and prototype', 'Map the main journeys and test a clickable prototype. Review accessibility, tablet layouts and common error states.'],
  ['Build and integrate', 'Implement the app in milestones. Connect approved APIs and test authentication, data synchronization and permissions as features are added.'],
  ['Device testing and beta', 'Test on representative devices and Android versions. Check performance, low connectivity and upgrade paths through an internal or closed beta.'],
  ['Release and support', 'Prepare the Play listing and signed bundle, monitor the staged rollout and prioritize fixes or improvements using feedback and diagnostics.']
];

export const androidCostTiers = [
  ['MVP', 'One audience, one core workflow and a small set of screens.', ['Prototype and native Android app', 'Limited integrations', 'Internal beta or focused Play release']],
  ['Connected app', 'Several user journeys with a backend and business integrations.', ['Accounts and notifications', 'Payments, bookings or external APIs', 'Device testing and release support']],
  ['Enterprise app', 'Multiple roles, environments or locations with operational requirements.', ['Role permissions and reporting', 'Offline workflows or managed devices', 'Integration, security and rollout planning']]
];

export const androidFaq = [
  ['How much does Android app development cost?', 'The estimate depends on the workflows, design complexity, backend, third-party integrations and supported devices. Share your priorities, budget range and timeline to get a project-specific estimate.'],
  ['How long does it take to build an Android app?', 'A focused first version can be planned around a single workflow. Apps with offline synchronization, multiple roles or several external systems take longer to design and verify. We agree on milestones after discovery.'],
  ['Do you build native Android apps?', 'Yes. Kotlin and Jetpack Compose are the starting point for many Android projects. Existing apps can keep Android Views where a gradual migration is more practical.'],
  ['Can you update an existing Android app?', 'Yes. We first review the source, build and signing setup, Android version support and known issues. Updates can then be delivered in stages.'],
  ['Can the app work offline?', 'Selected features can. We identify which data must be available locally, when changes should sync and how to resolve conflicts when devices reconnect.'],
  ['Can you help with Google Play submission?', 'Yes. We can prepare signed bundles, internal and closed tests, release notes and required listing information with your team. Google reviews the final submission.'],
  ['Can it connect to our existing software?', 'Often. We review API access, ownership of records and handling for unavailable services before defining each integration.'],
  ['Do you offer maintenance after launch?', 'Maintenance can be scoped separately for crash review, Android compatibility updates, dependency updates and planned feature releases.']
];
