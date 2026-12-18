function outline(roles, workflow, integrations, launch, question, answer) {
  return { roles, workflow, integrations, launch, question, answer };
}

export const solutionDetails = {
  'food-delivery': outline(
    'Customers, restaurant staff, couriers and dispatchers',
    ['Customer checks delivery coverage and selects a restaurant.', 'Restaurant accepts the order and gives a preparation estimate.', 'Courier confirms pickup and records the drop-off.'],
    'Address validation, maps, payment gateway and SMS or push notifications.',
    'Start in one delivery area with a small group of restaurants. Check late orders, cancellations and refunds before extending coverage.',
    'Can restaurants set their own hours and delivery radius?', 'Yes. Each outlet can have its own hours and coverage rules, while dispatch can apply limits for the delivery network.'
  ),
  'dating-app': outline(
    'Adult members, trust and safety reviewers, and support staff',
    ['Member creates a profile and sets discovery preferences.', 'Two members express interest and can start a conversation.', 'Members can unmatch, block or flag a conversation for review.'],
    'Age assurance where required, image moderation, messaging and notifications.',
    'Test eligibility, profile visibility and the full reporting workflow with a restricted pilot.',
    'Can members keep their exact location private?', 'Yes. Discovery can use broad areas or distance ranges while withholding precise coordinates from other members.'
  ),
  'handyman-app': outline(
    'Homeowners, tradespeople and dispatch coordinators',
    ['Customer describes the task and adds photos.', 'Provider reviews the work and sends an estimate.', 'Customer approves the price and receives a visit window.'],
    'Address validation, scheduling, image uploads and payment processing.',
    'Launch with a few job types such as furniture assembly and minor repairs. Define when an estimate needs an on-site visit.',
    'Can a provider revise a quote on site?', 'Yes. A revised quote can list the additional work and require customer approval before work continues.'
  ),
  'taxi-booking': outline(
    'Riders, drivers, fleet operators and dispatch staff',
    ['Rider enters pickup and destination and reviews the estimate.', 'An eligible driver accepts and navigates to the pickup point.', 'The trip closes with a final fare and receipt.'],
    'Mapping, route estimates, payments, driver notifications and optional fleet systems.',
    'Pilot in one service area and test rejected rides, poor GPS reception, cancelled pickups and fare corrections.',
    'Can riders book a trip ahead of time?', 'Yes. Advance requests can use assigned drivers or timed dispatch, depending on how the fleet schedules shifts.'
  ),
  'ev-software': outline(
    'EV drivers, charge-point operators and maintenance teams',
    ['Driver chooses a station by connector and live availability.', 'Operator authorizes the session and receives charger updates.', 'Driver stops charging and receives a session summary.'],
    'OCPP-compatible charging hardware, roaming providers where supported, maps and payments.',
    'Confirm charger models and protocols first. Test interrupted sessions and out-of-service stations before inviting drivers.',
    'Can I connect an existing charging network?', 'Often. Compatibility depends on the charger models, protocol version and whether your network exposes an integration.'
  ),
  'logistics': outline(
    'Dispatchers, drivers, customer service agents and operations managers',
    ['Dispatcher imports consignments and assigns work to vehicles.', 'Drivers record pickups, delays and deliveries on their routes.', 'Operations reviews exceptions, updates customers and closes completed work.'],
    'Order imports, mapping, vehicle telemetry and customer notification systems.',
    'Start with one depot and one shift. Compare dispatch records with what drivers actually encounter before rolling out to more depots.',
    'Can dispatchers change routes after drivers depart?', 'Yes. Dispatchers can adjust stops and issue an update, with a record of what was reassigned and when.'
  ),
  'restaurant-software': outline(
    'Front-of-house staff, kitchen teams, managers and guests',
    ['Staff opens a table or accepts an online order.', 'Kitchen stations receive the relevant items and mark them ready.', 'Staff closes the order and the manager reviews exceptions.'],
    'Point-of-sale systems, kitchen displays, payment terminals and reservations.',
    'Pilot one location with live menu changes, split bills and a clear fallback for connectivity interruptions.',
    'Can dine-in and takeaway use the same kitchen queue?', 'Yes. Orders can share the queue while retaining channel labels, promised times and separate preparation rules.'
  ),
  'real-estate': outline(
    'Buyers, renters, listing agents and brokerage administrators',
    ['Visitor filters listings and saves likely matches.', 'Visitor requests a viewing or sends an enquiry.', 'The assigned agent confirms availability and records follow-up.'],
    'Property listing feeds where available, mapping, calendars and a CRM.',
    'Launch with verified listings in one market. Confirm listing freshness, agent ownership and enquiry routing.',
    'Can sellers manage their own listings?', 'Yes, if you offer that option. Brokerage staff can review new listings or changes before they go live.'
  ),
  'education': outline(
    'Learners, instructors, admissions staff and programme administrators',
    ['Learner compares schedules, levels and formats.', 'Admissions confirms enrolment or offers a waitlist place.', 'Instructor shares session details and records progress.'],
    'Learning platforms, video meeting tools, payment providers and school sign-in.',
    'Pilot one course cohort and test enrolment, access to course material and instructor reporting.',
    'Can an app support live and self-paced courses?', 'Yes. Live courses need schedules and reminders, while self-paced courses need progress and flexible access rules.'
  ),
  'social-media-app': outline(
    'People who publish or browse posts, community moderators and support staff',
    ['User chooses visibility and publishes a post.', 'Followers see updates and can reply within the allowed audience.', 'Reported content goes into a moderation queue with an audit trail.'],
    'Media hosting, content moderation, push alerts and identity services.',
    'Pilot with a small community and define moderation coverage before opening registration.',
    'Can posts have different audiences?', 'Yes. Profiles and individual posts can use separate visibility rules, such as public, followers-only or group-only.'
  ),
  'podcast-app': outline(
    'Listeners, podcast producers and catalogue editors',
    ['Editor imports a feed and verifies show metadata.', 'Listener follows the show and plays or downloads an episode.', 'Playback resumes from the saved position on a supported device.'],
    'Podcast RSS feeds, audio hosting, analytics and push notifications.',
    'Start with a sample of known feeds and test interrupted downloads, long episodes and outdated metadata.',
    'Can I include public and subscriber-only shows?', 'Yes. Restricted shows need a protected feed or delivery method and a way to check listener access.'
  ),
  'video-streaming-app': outline(
    'Viewers, catalogue managers and subscription support staff',
    ['Editor uploads a video and sets the release and access rules.', 'Viewer opens a video on an eligible account.', 'Playback adjusts to the connection and saves viewing progress.'],
    'Video encoding, content delivery, caption tracks and subscriptions.',
    'Check streaming quality on slow connections and confirm rights by region and device before launch.',
    'Can the catalogue differ by country?', 'Yes. Availability rules can use licensing regions and release windows, with a message when a title is unavailable.'
  ),
  'music-streaming-app': outline(
    'Listeners, catalogue editors and rights or subscription teams',
    ['Editor imports playable tracks and validates rights metadata.', 'Listener browses artists, plays songs and builds a queue.', 'The app logs playback events for reporting and resumes the saved library.'],
    'Audio delivery, search, licensed catalogue feeds and subscription tools.',
    'Use a properly licensed pilot catalogue. Test playback gaps, offline expiry and reconciliation of track identifiers.',
    'Can listeners download music for offline use?', 'Yes when the licensing terms allow it. The app can limit offline playback to eligible devices and subscriptions.'
  ),
  'car-wash-app': outline(
    'Drivers, site managers and mobile wash crews',
    ['Customer picks a package and chooses a site or mobile address.', 'Scheduler reserves the correct bay or crew time.', 'Staff checks in the vehicle and closes the booking.'],
    'Bookings, coverage maps, reminders and payment processing.',
    'Test one site or crew first, including weather cancellations and jobs that exceed their slot.',
    'Can wash durations differ by vehicle type?', 'Yes. Vehicle size and extras can determine how much capacity a booking reserves.'
  ),
  'car-rental-app': outline(
    'Renters, branch agents and fleet managers',
    ['Customer compares vehicle classes and reviews the rental terms.', 'Branch assigns an available vehicle and checks it out.', 'Agent inspects the vehicle on return and closes the rental.'],
    'Fleet inventory, booking engine, payment holds and agreement storage.',
    'Pilot one branch with test cases for late returns, extensions, substitutions and maintenance blocks.',
    'Can a customer book a class before an exact vehicle is assigned?', 'Yes. The system can reserve a class and let the branch assign a vehicle closer to pickup.'
  ),
  'on-demand-app': outline(
    'Customers, service providers and a dispatch or support team',
    ['Customer places a request with location and timing.', 'The platform offers the work to suitable providers.', 'A provider completes the service and the customer receives confirmation.'],
    'Provider calendars, geographic coverage, messaging and a payment gateway.',
    'Select a small set of jobs and test what happens when nobody accepts, the customer cancels or the scope changes.',
    'Can appointments and immediate requests coexist?', 'Yes. They can share a provider directory with separate assignment and deadline rules.'
  ),
  'marketplace-app': outline(
    'Buyers, independent sellers and marketplace operators',
    ['Seller publishes an approved offer and sets stock or availability.', 'Buyer checks out with the chosen seller and delivery method.', 'Seller fulfils the order and the platform records settlement.'],
    'Search, seller onboarding, marketplace payments and shipment providers.',
    'Launch with a narrow product range and work through stock conflicts, partial refunds and disputed deliveries.',
    'Can one basket contain items from several sellers?', 'Yes. Checkout can split fulfilment and settlement by seller when the payment provider supports that model.'
  ),
  'banking-software': outline(
    'Account holders, servicing staff and authorized operations reviewers',
    ['Authorized customer opens account information from the institution.', 'Customer or agent submits a servicing request.', 'A reviewer approves or routes the request and records the decision.'],
    'Approved core banking interfaces, institution identity services and audit reporting.',
    'Test against institution-approved data and review authorization, financial reconciliation and exception handling before rollout.',
    'Can a platform connect to an existing core banking system?', 'Yes if the institution supplies an approved interface. Integration scope depends on the operations that interface authorizes.'
  ),
  'community-app': outline(
    'Members, group leads, event organizers and moderators',
    ['New member finds a chapter or requests access to a group.', 'Members follow discussions and RSVP to events.', 'Group leads manage membership and review reports.'],
    'Calendar feeds, messaging, notifications and member sign-in.',
    'Pilot with one community, and verify moderation handoffs and whether private groups stay private.',
    'Can some chapters remain invite-only?', 'Yes. Group leads can review requests or use controlled invitations with chapter-specific permissions.'
  ),
  'web-comic-app': outline(
    'Readers, creators and publishing editors',
    ['Creator uploads chapter artwork as a draft.', 'Editor checks the reading order and schedules publication.', 'Reader opens the episode and resumes where they last stopped.'],
    'Image delivery, creator accounts, subscriptions and publishing analytics.',
    'Test vertical reading on slower devices and confirm how sold or restricted chapters are accessed.',
    'Can creators schedule chapters in advance?', 'Yes. The release calendar can publish a chapter at a chosen time and notify readers who follow the series.'
  ),
  'mobile-game-app': outline(
    'Players, game designers and release or support staff',
    ['Player learns the core mechanic in a short opening level.', 'Progress unlocks tasks or levels and saves at checkpoints.', 'The game restores progress when the player returns.'],
    'Platform sign-in, cloud saves, crash reporting and store services when needed.',
    'Prototype one playable level first. Test controls, load time, battery use and interruptions on representative devices.',
    'Can it work offline?', 'Yes if the game rules permit local play. Multiplayer and shared rankings need separate synchronization rules.'
  ),
  'last-mile-delivery-app': outline(
    'Dispatchers, drivers, recipients and delivery supervisors',
    ['Dispatch groups each day’s orders into driver routes.', 'Drivers complete stops or record why an attempt failed.', 'Recipients get delivery confirmation and dispatch sees any exceptions.'],
    'Route planning, parcel scans, maps and order management.',
    'Choose one delivery area and test proof capture where the driver has weak connectivity.',
    'Can drivers report a failed attempt without signal?', 'Yes. The app can queue the attempt locally and sync it when connectivity returns.'
  ),
  'pet-sitting-app': outline(
    'Pet owners, sitters and service coordinators',
    ['Owner shares care instructions and requests time with a sitter.', 'Sitter accepts after reviewing the pet’s needs.', 'Owner receives check-ins, updates and a visit summary.'],
    'Availability calendars, photo upload, payments and messaging.',
    'Test handover rules and what sitters should do when a visit cannot proceed.',
    'Can one booking include several pets?', 'Yes. Each animal can have its own instructions and the sitter can review them before accepting.'
  ),
  'gift-delivery-app': outline(
    'Gift buyers, merchants, fulfilment teams and recipients',
    ['Buyer chooses a gift, message and delivery window.', 'Merchant prepares and packs the personalized order.', 'Courier delivers and sends confirmation to the buyer.'],
    'Catalogue feeds, scheduled dispatch, payments and delivery tracking.',
    'Start with a dependable set of products and test address corrections, substitution preferences and missed deliveries.',
    'Can the gift receipt hide the price?', 'Yes. The recipient can receive an item summary while pricing stays on the buyer’s receipt.'
  ),
  'hotel-booking-app': outline(
    'Guests, hotel reservation teams and property managers',
    ['Guest selects dates and compares available rooms and terms.', 'The booking system reserves inventory and sends confirmation.', 'The hotel reviews requests and updates the reservation if needed.'],
    'Property management systems, channel managers, payments and guest messaging.',
    'Check inventory sync, date changes and cancellation rules on one property before adding more hotels.',
    'Can inventory sync with other booking channels?', 'Yes if the property system or channel manager offers an integration. Validate how updates and failed syncs are reconciled.'
  ),
  'tax-preparation-software': outline(
    'Clients, tax preparers, reviewers and firm administrators',
    ['Client completes a questionnaire and uploads the requested documents.', 'Preparer reviews the file and requests any missing records.', 'Reviewer signs off on the work for the firm’s filing process.'],
    'Secure document storage, e-signature where appropriate and authorized tax preparation systems.',
    'Test document access, prior-year imports and handoffs using sample client files.',
    'Can the software show which documents are still missing?', 'Yes. Checklists can vary by engagement and display what has been received, reviewed or returned for clarification.'
  ),
  'snow-removal-app': outline(
    'Customers, winter service dispatchers and plow crews',
    ['Dispatcher selects properties due for service after a snow event.', 'Crews receive route order and site instructions.', 'Crew records cleared areas and shares the job status.'],
    'Local weather feeds, mapping, timestamped photos and invoicing.',
    'Run a route simulation with priority sites, safe access rules and procedures for a property the crew cannot clear.',
    'Can recurring contracts and one-off jobs share the same route?', 'Yes. Separate service rules can feed the same route plan and retain the correct billing terms.'
  ),
  'hvac-software': outline(
    'Customers, dispatchers, HVAC technicians and service managers',
    ['Dispatcher creates a service job with the equipment history.', 'Technician logs findings, parts and approval requests.', 'Customer receives a service summary and the next maintenance date.'],
    'Job calendars, inventory, invoicing and asset or warranty records.',
    'Pilot with a small technician group and test access to job notes where a site has limited connectivity.',
    'Can you schedule recurring maintenance?', 'Yes. Plans can trigger service visits by date, equipment or agreement and alert staff as they become due.'
  ),
  'parking-management-software': outline(
    'Drivers, facility staff, permit holders and site operators',
    ['Driver checks capacity and chooses a duration or uses an existing permit.', 'The facility validates the stay at entry or payment.', 'Operator reviews occupancy and resolves access or payment exceptions.'],
    'Payment systems, gates, permits, sensors and supported plate recognition systems.',
    'Pilot a single location and validate what happens when a gate or payment connection goes offline.',
    'Can permits vary by vehicle and time of day?', 'Yes. Permit rules can use a vehicle identifier, authorized hours, zones and expiry dates.'
  ),
  'warehouse-management-software': outline(
    'Receiving staff, pickers, supervisors and inventory planners',
    ['Receiver checks inbound stock and assigns its storage location.', 'Picker scans items and confirms order quantities.', 'Supervisor reconciles stock and investigates exceptions.'],
    'Barcode scanners, ERP, shipping labels and order management.',
    'Start with one warehouse zone and test partial receipts, stock adjustments and misplaced items.',
    'Can it track batches or expiry dates?', 'Yes. Inventory records can include batch, lot or expiry details and use them in picking rules.'
  ),
  'medical-billing-software': outline(
    'Billing specialists, finance staff and authorized clinic administrators',
    ['Staff reviews encounter data and flags missing claim details.', 'Authorized reviewers prepare and track claims.', 'Payments and adjustments are reconciled with claim records.'],
    'Practice management systems, approved clearinghouse connections and finance reporting.',
    'Use synthetic records to verify access controls, status changes and reconciliation before connecting live billing systems.',
    'Can the system help organize denied claims?', 'Yes. It can group claims by response reason, assign follow-up and preserve a review history.'
  ),
  'retail-management-software': outline(
    'Store associates, stock teams and multi-location managers',
    ['Staff receives stock and records its location.', 'Sales and returns update inventory and reports.', 'Managers compare store activity and approve stock transfers.'],
    'POS, barcode readers, accounting and e-commerce platforms.',
    'Start in one store and test exchanges, transfers and inventory reconciliation against till records.',
    'Can it show stock at another branch?', 'Yes. A shared stock view can show branch availability and separately identify units reserved for other orders.'
  ),
  'construction-management-software': outline(
    'Project managers, site leads, contractors and client approvers',
    ['Project manager assigns milestones and distributes current drawings.', 'Site leaders record progress, issues and photos.', 'Authorized reviewers accept or reject change requests.'],
    'Document storage, project schedules, accounting and mobile photo capture.',
    'Pilot on one site and agree how drawing revisions, offline updates and change approvals are recorded.',
    'Can contractors see only their portion of the project?', 'Yes. Permissions can limit access by project, company, work package or document.'
  ),
  'carpenter-app': outline(
    'Homeowners, carpenters and job coordinators',
    ['Customer shares measurements, photos and the desired finish.', 'Carpenter estimates the job and arranges a survey when needed.', 'Approved work moves to the workshop and installation calendar.'],
    'Photo uploads, calendars, quote documents and invoicing.',
    'Pilot common jobs first and record when dimensions need to be verified in person.',
    'Can one project have separate workshop and installation dates?', 'Yes. Separate milestones can reserve the workshop and installation crew independently.'
  ),
  'plumber-app': outline(
    'Customers, dispatchers and plumbers',
    ['Customer selects the type of plumbing issue and shares site details.', 'Dispatch prioritizes the job and assigns an available technician.', 'Technician records the visit, any follow-up and customer approval.'],
    'Mapping, dispatch calendars, payments and job records.',
    'Test urgent routing, after-hours availability and workflows for jobs that need parts or a return visit.',
    'Can urgent requests be routed differently?', 'Yes. Urgent calls can use a separate queue, coverage rules and on-call rota.'
  ),
  'electrician-app': outline(
    'Customers, qualified electricians and dispatch coordinators',
    ['Customer explains the scope and access requirements.', 'Dispatcher assigns an electrician with the required qualifications.', 'Provider documents the visit and shares relevant records.'],
    'Provider qualification records, calendars, document storage and invoicing.',
    'Define assignment rules by work type and test a job that needs a quote or inspection before scheduling.',
    'Can the system record a provider’s qualifications and expiry dates?', 'Yes. Assignment can use recorded qualifications and flag expired credentials for review.'
  ),
  'expense-management-app': outline(
    'Employees, approvers, finance staff and administrators',
    ['Employee logs an expense and attaches its receipt.', 'Approver reviews the claim against company policy.', 'Finance exports approved expenses and records reimbursement.'],
    'Receipt capture, accounting, company identity and optional card feeds.',
    'Test duplicate receipts, multi-currency claims and expenses rejected for missing information.',
    'Can approval rules vary by team or amount?', 'Yes. A workflow can route claims by cost centre, expense category, amount or policy exception.'
  ),
  'ice-cream-delivery-app': outline(
    'Customers, shop staff and short-distance couriers',
    ['Customer builds an order from the stock at a nearby shop.', 'Shop confirms preparation and coordinates courier pickup.', 'Courier completes delivery within the supported service window.'],
    'Store inventory, coverage maps, payments and dispatch.',
    'Pilot short routes with clear maximum travel windows and procedures for unavailable flavours.',
    'Can flavours vary by shop?', 'Yes. Each shop can publish its own available stock, pricing and preparation times.'
  ),
  'smart-tv-app': outline(
    'TV viewers, catalogue editors and streaming operations teams',
    ['Viewer links the TV to an account and navigates with the remote.', 'App checks catalogue rights and begins video playback.', 'Playback progress is saved for the same viewer profile.'],
    'TV platform SDKs, device sign-in, adaptive video delivery and crash analytics.',
    'Test on physical televisions with different remote layouts, resolutions and older hardware.',
    'Can one build support every television platform?', 'Platform availability depends on device SDKs and store requirements. Shared content services can support several platform-specific builds.'
  ),
  'flight-booking-app': outline(
    'Travellers, reservation agents and travel operations staff',
    ['Traveller searches routes and compares fare rules.', 'Booking service confirms the price and availability at checkout.', 'Traveller receives the booking reference and servicing options.'],
    'Approved airline or distribution APIs, currency, payment processing and itinerary messaging.',
    'Test price changes, multi-leg itineraries and what happens when confirmation succeeds but payment or ticketing is delayed.',
    'Can it show baggage and fare restrictions?', 'Yes when the supplier provides that information. Show these terms before the traveller confirms the booking.'
  ),
  'party-planner-app': outline(
    'Hosts, event coordinators, guests and vendors',
    ['Host builds a guest list and sets deadlines for the event.', 'Coordinator tracks vendor quotes and confirms supplies.', 'Guests receive invitations and the host reviews responses.'],
    'Calendars, messaging, RSVP links and vendor records.',
    'Pilot one event with changes to guest counts, access instructions and vendor arrival times.',
    'Can someone RSVP without making an account?', 'Yes. An invitation link can be tied to the guest and permit only the relevant response.'
  ),
  'fantasy-sports-app': outline(
    'League organizers, participants and scoring administrators',
    ['Organizer creates a league and publishes scoring rules.', 'Players build rosters before the lineup deadline.', 'Verified event data updates results and standings.'],
    'Licensed sports data, lineup alerts and league account management.',
    'Pilot a free league and compare score calculations against a known historical fixture.',
    'What happens when the data provider corrects a result?', 'The system can recalculate affected scores and show that a correction was applied.'
  ),
  'massage-app': outline(
    'Clients, practitioners and appointment coordinators',
    ['Client picks a service, practitioner and time.', 'Practitioner confirms the visit and sees relevant booking notes.', 'The client receives a reminder and can reschedule under the practice rules.'],
    'Practitioner calendars, bookings, payments and SMS or email.',
    'Verify appointment durations, travel buffers for mobile visits and policy for late cancellation.',
    'Can different services require different setup time?', 'Yes. Each service can reserve its own duration and buffers before or after the appointment.'
  ),
  'telecom-software': outline(
    'Subscribers, support agents, network operations and account managers',
    ['Subscriber reviews an account or reports a service issue.', 'Support routes the issue to the relevant team.', 'Operations updates the ticket and records how it was resolved.'],
    'Billing, subscriber records, provisioning and network monitoring.',
    'Pilot one service type and reconcile plan changes and service statuses against the existing systems.',
    'Can it work with an existing billing system?', 'Yes when the billing system supplies a supported interface. Decide which system owns each record and which updates need approval.'
  ),
  'mvp-development': outline(
    'Founders, early users and the team responsible for product decisions',
    ['Define the problem, primary audience and one measurable hypothesis.', 'Build one end-to-end journey and recruit a pilot group.', 'Review usage and interviews before choosing the next feature.'],
    'Analytics, a feedback collection channel and only the third-party services required for the pilot.',
    'Agree on a success metric before development. Keep a prioritized list of ideas for later releases.',
    'What should go into the first release?', 'Include what a user needs to complete the core task and what the team needs to measure it. Other ideas can stay in the backlog until the pilot provides evidence.'
  ),
  'medicine-delivery-app': outline(
    'Customers, licensed pharmacy teams and authorized delivery staff',
    ['Customer requests eligible products and submits required documentation.', 'Pharmacy verifies availability and completes the applicable review.', 'Authorized delivery staff record the agreed handover.'],
    'Pharmacy inventory, approved prescription handling, compliant payments and delivery status.',
    'Define eligible products, prescription checks, delivery areas and returns with the participating pharmacy before launch.',
    'Can the app require pharmacy approval before dispatch?', 'Yes. Orders that need pharmacist review can stay out of dispatch until the pharmacy confirms the required checks.'
  ),
  'agriculture-app': outline(
    'Farm managers, field teams and inventory staff',
    ['Manager records fields, crops and seasonal tasks.', 'Field workers update activities, observations and input usage.', 'Manager checks harvest and stock records to plan upcoming work.'],
    'Weather data, maps, offline data entry and inventory exports.',
    'Pilot on a few fields and verify that notes and coordinates can be captured where connectivity is unreliable.',
    'Can field staff record work without internet access?', 'Yes. Mobile records can be saved locally and synchronized when the device reconnects.'
  ),
  'laundry-app': outline(
    'Customers, pickup drivers and laundry processing staff',
    ['Customer schedules pickup and gives service instructions.', 'Laundry team checks the order and updates its processing status.', 'Driver delivers the order and records the return.'],
    'Route planning, order tags, payments and notifications.',
    'Test order identification and handoffs before scheduling pickups across multiple service areas.',
    'Can the price change after items are weighed?', 'Yes. The app can treat the first price as an estimate and request customer approval for any adjustment before processing.'
  ),
  'fintech-app': outline(
    'Customers, financial operations staff and support reviewers',
    ['Customer completes onboarding through the approved provider.', 'App displays account activity and permitted actions.', 'Support reviews flagged issues and records the resolution.'],
    'Approved financial provider APIs, identity verification, account events and support tooling.',
    'Use provider test environments to check incomplete onboarding, delayed events and account status changes.',
    'Can the app work with more than one provider?', 'Yes. Each integration should define supported actions and how to handle errors and reconciliation.'
  ),
  'ewallet-app': outline(
    'Wallet holders, merchants and payment operations teams',
    ['User signs in and chooses an available payment or transfer option.', 'The approved provider processes the transaction and returns a status.', 'The wallet updates activity and makes a receipt available.'],
    'Authorized payment or wallet providers, account identity, payment events and reconciliation tools.',
    'Verify pending, settled and reversed transactions in provider test environments before accepting real payments.',
    'Can pending transactions appear in the wallet?', 'Yes. Give them a visible pending status and update them when the provider confirms the final outcome.'
  ),
  'travel-app': outline(
    'Travellers, trip organizers and travel support teams',
    ['Traveller saves destinations and builds a plan by date.', 'Bookings and confirmations are attached to the itinerary.', 'Traveller opens the trip plan and receives updates on changes.'],
    'Maps, external booking services, calendar exports and offline storage.',
    'Pilot one itinerary with several providers and test access to essential information when travelling offline.',
    'Can travellers share an itinerary?', 'Yes. Sharing can be read-only or collaborative, depending on what the organizer chooses.'
  ),
  'auction-app': outline(
    'Bidders, sellers and auction administrators',
    ['Seller publishes an item with the applicable auction terms.', 'Bidders place bids before closing and see their current status.', 'The platform finalizes the winning bid and coordinates settlement.'],
    'Real-time events, payment services, listing media and settlement records.',
    'Test concurrent bids, late bids, reserve prices and payment failure after an auction closes.',
    'Can an auction extend when a bid arrives just before closing?', 'Yes. A published extension rule can add time for qualifying bids near the closing deadline.'
  ),
  'classified-app': outline(
    'Local buyers, listing owners and marketplace moderators',
    ['Seller publishes a listing after choosing a category and location.', 'Buyer searches nearby and contacts the advertiser.', 'Seller marks the item sold or withdraws the listing.'],
    'Search indexing, location search, photo hosting and moderation workflows.',
    'Pilot one city with a few categories and test location privacy and reporting for suspicious listings.',
    'Can people make contact without disclosing their phone number?', 'Yes. In-app messaging can allow an initial conversation without publishing personal contact details.'
  ),
  'job-portal': outline(
    'Applicants, hiring teams and recruitment administrators',
    ['Employer posts a role with its location and application details.', 'Applicant finds the listing and submits the required materials.', 'Hiring staff use the portal to record progress and communicate with applicants.'],
    'Applicant tracking systems, email, document uploads and optional employer sign-in.',
    'Pilot with a few employers and verify deadlines, applicant access and removal of expired listings.',
    'Can employers connect an existing applicant tracking system?', 'Often. The integration can import listings or forward applications, depending on what the hiring system supports.'
  ),
  'fitness-app': outline(
    'People following a training plan, coaches and programme managers',
    ['User selects a routine and schedules workout sessions.', 'User logs completed activities and notes.', 'The app shows progress trends and upcoming sessions.'],
    'Exercise media, device activity integrations with permission, reminders and analytics.',
    'Test a complete training week and make it easy to adjust goals or pause reminders.',
    'Can coaches assign separate plans to different clients?', 'Yes. Plans can be shared with individual clients or a group, with permissions for progress visibility.'
  ),
  'salon-app': outline(
    'Clients, reception staff, stylists and salon managers',
    ['Client chooses a treatment and checks available staff.', 'Salon confirms the appointment and the required duration.', 'Staff records completion and the client can book a follow-up.'],
    'Staff calendars, deposit payments, reminders and point-of-sale tools.',
    'Test overlapping services, staff absences and how cancellation or deposit policies apply.',
    'Can a booking use both a stylist and a room?', 'Yes. The app can reserve required staff and room capacity together to avoid clashes.'
  ),
  'bnpl-app': outline(
    'Shoppers, participating merchants and payment operations teams',
    ['Checkout requests available instalment plans from the authorized provider.', 'Shopper reviews the applicable cost, dates and terms.', 'Provider confirms the decision and the app displays repayment status.'],
    'Approved instalment payment provider, merchant checkout, reconciliation and account support.',
    'Test declined applications, cancelled orders and refunds with the payment provider before going live.',
    'What happens if a merchant issues a partial refund?', 'The merchant event can be sent to the provider. The app then displays the revised schedule when the provider confirms it.'
  ),
  'doctor-on-demand': outline(
    'Patients, clinicians, practice coordinators and authorized support staff',
    ['Patient selects an appropriate appointment type and checks availability.', 'Practice confirms the appointment and shares access instructions.', 'Authorized users can review visit details or arrange follow-up.'],
    'Practice scheduling, secure video consultations, patient identity and reminders.',
    'Confirm clinician availability, access permissions and procedures for appointments that need to move offline or be rescheduled.',
    'Can a patient reschedule a confirmed consultation?', 'Yes, within the practice’s rules. The system can release the old slot after the replacement booking is confirmed.'
  ),
  'news-app': outline(
    'Readers, journalists, assigning editors and audience teams',
    ['Reporter drafts a story and submits it to an editor.', 'Editor checks the story and publishes it to the relevant topics.', 'Readers find it in feeds or receive an opted-in alert.'],
    'Editorial CMS, media delivery, push notifications and subscription management.',
    'Test corrections, publication scheduling and how alerts behave when editors update a story after publication.',
    'Can editors issue a correction without creating a duplicate story?', 'Yes. A published story can keep its URL while displaying an updated timestamp and correction note.'
  ),
  'gps-tracking-app': outline(
    'Fleet managers, device operators and authorized account users',
    ['An approved device shares its position during permitted use.', 'Viewer checks travel history or live status within their role.', 'Operator reviews missing signals and records relevant exceptions.'],
    'Device telemetry, maps, alerting and authenticated access.',
    'Test reporting intervals, stale positions and retention policies before adding devices.',
    'Can the app distinguish a device with no signal from a stopped vehicle?', 'Yes. Show the last update and signal status separately from the last speed or movement reading.'
  ),
  'stock-trading-app': outline(
    'Investors, brokerage customers and permitted operations staff',
    ['User reviews market data and monitors a watchlist.', 'Eligible customers review an order before sending it to the authorized broker.', 'The app displays broker-reported order status and portfolio activity.'],
    'Licensed market data, permitted brokerage APIs, secure sign-in and account notifications.',
    'Validate delayed quotes, market closures and partial fills in a broker-provided test environment.',
    'Can the app indicate when quotes are delayed?', 'Yes. Display the quote timestamp and whether the feed is delayed, and keep that information visible near the price.'
  ),
  'healthcare': outline(
    'Patients, administrative staff, clinicians and authorized practice managers',
    ['Patient selects the visit type and looks for an appropriate slot.', 'Practice confirms the appointment and sends preparation instructions.', 'Staff manages follow-up requests and keeps access limited to the right roles.'],
    'Practice scheduling, secure messaging and authorized patient record integrations.',
    'Start with one practice and verify accessibility, role permissions and rescheduling workflows using sample records.',
    'Can more than one clinic location use the app?', 'Yes. Locations can have separate hours, providers and booking rules while sharing a patient-facing directory.'
  ),
  'courier-delivery-app': outline(
    'Senders, couriers, sorting teams and recipients',
    ['Sender enters parcel details and books a pickup.', 'Courier scans the parcel and confirms each handoff.', 'Recipient tracks progress and the courier records delivery.'],
    'Label printing, barcode scans, route planning and shipment status messages.',
    'Test missed pickups and out-of-order scans on a small route before adding more depots.',
    'Can the app issue a tracking number before pickup?', 'Yes. Create the tracking record when the shipment is booked and add the first physical scan when the parcel is collected.'
  ),
  'water-delivery-app': outline(
    'Households, business customers, route drivers and fulfilment teams',
    ['Customer orders a quantity or chooses a recurring schedule.', 'Dispatch assigns the order to a route and confirms delivery.', 'Driver records delivered units and collects any empty containers.'],
    'Recurring orders, route planning, invoices and container inventory.',
    'Pilot a fixed route and reconcile container balances against the driver’s delivery log.',
    'Can customers skip a recurring delivery?', 'Yes. Let customers pause or skip a delivery before the route cut-off without cancelling the full schedule.'
  ),
  'short-video-app': outline(
    'Video creators, viewers and moderation staff',
    ['Creator uploads a clip, checks the preview and adds a caption.', 'Published clips are available through feeds, search and profiles.', 'Viewers can report content and moderators can review it.'],
    'Video encoding, media delivery, captioning and report queues.',
    'Test upload on slow connections, caption readability and the full report-to-review workflow.',
    'Can creators save a draft before publishing?', 'Yes. A draft can retain edited video and captions until the creator is ready to publish.'
  ),
  'astrology-app': outline(
    'Readers, content publishers, consultation hosts and support staff',
    ['Editor schedules daily or topic-specific content.', 'Reader opts into the topics they want to follow.', 'Reader can request a consultation if scheduling is enabled.'],
    'Content publishing, appointment calendars, messaging and optional payments.',
    'Test publication across time zones and keep preference and notification settings easy to change.',
    'Can users receive updates without requesting a consultation?', 'Yes. Reading and notifications can be available separately from booking and payment.'
  ),
  'reservation-software': outline(
    'Guests, front-desk staff and venue or service managers',
    ['Guest checks availability for the group size and date.', 'Reservation system holds the capacity and sends confirmation.', 'Staff checks the booking in, releases space or manages a waitlist.'],
    'Calendars, email or SMS, deposit payments and venue capacity records.',
    'Test simultaneous bookings, late arrivals and what happens when a room or resource goes out of service.',
    'Can the system offer an open spot to the next person on the waitlist?', 'Yes. Waitlist offers can expire after a defined period before the system moves to the next eligible request.'
  ),
  'child-care-app': outline(
    'Care centre staff, administrators and authorized parents or caregivers',
    ['Centre records attendance and the authorized pickup list.', 'Staff records daily updates for the appropriate family accounts.', 'Authorized caregivers review relevant notices and attendance information.'],
    'Attendance records, secure family messaging and role-based access.',
    'Pilot one centre, verify every account’s permissions and review how records are retained when families leave.',
    'Can staff change who is authorized to pick up a child?', 'Yes. Require the centre’s approval workflow and keep a record of who approved or changed pickup permissions.'
  ),
  'dog-walking-app': outline(
    'Dog owners, walkers and service coordinators',
    ['Owner books a time window and provides care instructions.', 'Walker checks in and confirms the walk.', 'Owner receives a visit summary and can book additional walks.'],
    'Walker schedules, messaging, payments and optional permission-based location sharing.',
    'Test recurring walks, backup walkers and cancellation rules during bad weather.',
    'Can an owner request the same walker each week?', 'Yes. A recurring booking can request a preferred walker and explain how a substitute is handled.'
  ),
  'elder-care-app': outline(
    'Care recipients, care coordinators, caregivers and approved family members',
    ['Coordinator confirms the visit date, tasks and assigned caregiver.', 'Caregiver records completion and any handoff notes.', 'Approved family members see updates appropriate to their access.'],
    'Care scheduling, protected records, notifications and role-based family access.',
    'Pilot with one care team and confirm consent, access roles and handoff procedures before enrolling more households.',
    'Can family members see updates without seeing internal care notes?', 'Yes. A separate family summary can share agreed updates while detailed notes stay restricted to authorized care workers.'
  ),
  'e-commerce': outline(
    'Shoppers, catalogue managers and order fulfilment staff',
    ['Shopper finds a product and selects a variant.', 'Checkout verifies stock, delivery cost and payment.', 'Fulfilment packs the order and tracks delivery or returns.'],
    'Product inventory, payment processing, tax calculation and shipping services.',
    'Pilot a manageable product range and test stock updates, returns and out-of-stock checkout.',
    'Can I keep my existing inventory system?', 'Yes if an integration is available. Decide which system controls stock and how it manages orders arriving through several channels.'
  ),
  'professional-services': outline(
    'Clients, engagement leads, project teams and approvers',
    ['Client submits a request with the essential documents.', 'Team agrees on the scope, owner and delivery dates.', 'Client reviews deliverables and the team tracks the next action.'],
    'Document storage, scheduling, CRM and optional e-signature.',
    'Pilot one engagement type before expanding permissions and workflows to other teams.',
    'Can clients have a separate view of their projects?', 'Yes. Share milestones, documents and approval tasks while keeping internal workspaces private.'
  )
};
