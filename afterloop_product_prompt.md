# Afterloop — Product and frontend implementation prompt

Act as a senior frontend engineer and B2B SaaS product designer. Build a complete, responsive frontend for Afterloop (configurable working name), an AI-powered after-sales operations platform for retailers, manufacturers and e-commerce businesses worldwide. Read the accompanying business blueprint and design prompt. Preserve this product's scope rather than building a generic helpdesk, chatbot or returns-only marketplace.

## Product and customer value

Afterloop is designed to coordinate the entire journey from a customer's complaint to a verified resolution: troubleshooting, professional assessment, repair, exchange, return or refund. Businesses bring their purchase records, product catalogues and warranty/return policies; customers use a dedicated self-service portal. Authorized warehouses, repair centres and logistics partners carry out physical fulfilment. AI assists with evidence analysis, purchase and warranty verification, policy-based recommendations, routine communications and authorized coordination. Complex, disputed, suspicious or safety-critical cases require human review. Never treat a risk flag as proof of fraud or automatically deny statutory consumer rights.

Target electronics and appliance retailers, online stores, furniture and fashion retailers, automobile dealerships and industrial equipment distributors. Use international English, locale-aware dates and currency formatting; no Nigeria-only assumptions. Keep the initial product simple: one business workspace and one customer portal, with shared case concepts. Do not add CRM, live chat, inventory ERP or a technician marketplace.

## Public website

Build Home, Platform, How It Works, Pricing, About, Contact, Privacy and Terms, plus customer portal and business workspace entry points. Use consistent navigation and a compact footer. Every route must render meaningful content, with no lorem ipsum, fake customer logos, testimonials, statistics, invented founders or offices. Do not use public development notices such as 'frontend only', 'preview', 'backend pending', 'not configured' or 'coming soon'. Explain the intended product clearly as a product designed to do these things, without claiming unavailable operations are live. Label any educational example as hypothetical; preferably use process diagrams without invented case data.

### Homepage copy and structure

Eyebrow: AI-powered after-sales operations
Headline: The sale is just the beginning.
Supporting copy: Transform warranty claims, product returns, repairs and refunds into seamless customer experiences with AI-powered after-sales management.
CTA: Get started (route to business enquiry or locally usable workspace setup, never fake signup); secondary: See how it works.

Follow with a concise problem/benefit section (less coordination, clearer decisions, better customer visibility), a visual case-to-resolution journey, the five-step workflow, resolution types, product reliability intelligence, industries and a final CTA. Explain that the business retains control of its policies and approvals. No guaranteed resolution times, savings or fraud detection claims.

### How it works — use customer-facing copy

1. Submit a request — Customers describe a product issue and attach receipts, photos or videos where needed through a dedicated portal.
2. Verify purchase and coverage — AI is designed to connect the request to purchase records and applicable warranty and return policies.
3. Find the right resolution — Evidence and policy guide the choice of troubleshooting, repair, exchange, return or refund; complex cases go to a specialist.
4. Coordinate fulfilment — Approved resolutions can be routed to authorized repair, warehouse and logistics partners.
5. Keep customers informed — Track progress from request to verified completion, with clear status updates along the way.

Do not replace this workflow with instructions about CSV column mapping, manual calculations or local storage. Explain implementation limitations only where necessary to avoid misleading a user taking an action.

## Business workspace

Use a compact sidebar: Overview, Cases, Products & policies, Reliability, Settings. Start empty with helpful actions; no preloaded fake cases or charts. Support local creation/editing/deletion of business details, product records, purchase records, policy text and case drafts. Keep state in memory or session storage, with clear reset and no sensitive attachment persistence. Do not imply real authentication or multi-user access.

Cases: searchable/filterable list by type, status and priority; case detail with customer issue, product/order reference, evidence filenames, policy reference, proposed resolution, review notes and timeline. Support manual local review and draft decisions, clearly labeled as drafts. Separate eligibility (unverified, needs evidence, eligible, ineligible subject to review) from operational status (draft, awaiting evidence, review, approved, fulfilment, resolved). Do not auto-advance based on fake partner events. A refund approval is not a refund payment; a label draft is not a carrier-issued label. No actual external dispatch, payment or booking. Include escalation for safety, disputes and suspected duplicates. Provide a simple local policy checklist and optional editable customer update draft. Never generate unsafe repair instructions.

Products & policies: product model/SKU, batch and supplier optional, order reference, purchase date, currency, warranty duration, return rules and policy version. Allow manual entry; show source and distinguish statutory rights from merchant policies. Do not invent universal warranty rules. Reliability: derive counts and costs only from user-entered records; show return reasons, repeat faults, batch patterns and warranty expenditure where data supports them. Rates require valid denominators; otherwise show counts or a helpful empty state. No fake AI confidence, predictions or analytics.

## Customer self-service portal

Build a separate, mobile-first flow: order reference and contact details; issue type and description; optional evidence selection; review and save request draft. Support accessible file selection with type/size checks and removal. Do not upload files, verify orders, send emails or claim submission to a retailer without a real service. Allow local draft tracking and clear instructions for contacting the merchant for an actual claim. Never expose business workspace records to customers; production identity and authorization are backend requirements. No fake tracking IDs that imply a live claim. Provide a clear route for urgent safety issues and disputed decisions.

## Pricing

Proposed commercial configuration (owner approval required): Starter $49/month, 100 cases; Growth $149/month, 500 cases; Enterprise custom volume and integrations. Explain that a case is one customer issue tracked through resolution, not each message. Starter covers core case and policy workflows; Growth adds intended reliability analytics and expanded team workflows; Enterprise covers tailored integrations and support. These are proposed offerings, not verified market prices or currently active entitlements. Keep prices and limits in one config. Use enquiry CTAs, no fake checkout or paid activation. Explain additional volume by quotation rather than inventing overage charges. Mention out-of-warranty repair commissions and premium analytics only as commercial options, not active services. No unnecessary pricing toggles or unsupported discounts.

## About page — complete copy direction

Our mission: Make after-sales care as thoughtful as the sale itself. Afterloop is designed to help businesses resolve product issues with clarity, consistency and accountability.
Why we exist: A damaged delivery or faulty product should not leave customers navigating disconnected retailers, repair centres and logistics teams. We bring the resolution journey into one coordinated experience.
Our approach: Combine product and purchase information, policy-guided AI and human oversight so routine cases can be handled efficiently and complex decisions receive the attention they deserve.
Our vision: Better customer relationships and more reliable products through intelligent after-sales operations worldwide.
Use these paragraphs, a concise principles section and CTA. No invented company history.

## Contact

Use a polished form with name, business email, company, topic and message; topics sales, integration, support, privacy. Validate fields and accessibility. Use verified contact configuration and actual delivery only when available. Otherwise offer a local enquiry draft for copying or a verified mailto link if supplied; clearly label the action, never display 'message sent' without delivery. Do not publish placeholder addresses, phone numbers or response-time promises. Request official details privately in the implementation handover.

## Privacy and terms — concise, customer-facing

No visible dates unless legally required; no table of contents or technical release notes. Write short sections with plain language. Privacy should cover information supplied (contact, purchase references, issue descriptions and selected evidence), purposes, actual browser/session handling, retention/reset, hosting and communications providers where verified, sharing, security, applicable rights and privacy contact. State accurately whether attachments are only selected locally and whether records leave the device. Do not claim encryption, certifications, compliance, AI training practices or provider arrangements without evidence. Inspect implementation before finalizing copy. Terms cover authorized use, accurate records, merchant policies and statutory rights, AI assistance and human review, third-party fulfilment, intellectual property, acceptable use, commercial terms only when agreed, and contact. Do not invent jurisdiction, operator, refund policy or binding subscription commitments. Obtain legal operator and working contact before commercial launch; record unresolved legal requirements privately rather than publishing development commentary. No guarantee of warranty eligibility or successful resolution.

## Engineering and acceptance

Use Next.js App Router, TypeScript, Tailwind and accessible reusable components (shadcn/ui where helpful), or preserve the existing equivalent stack. Centralize brand, pricing and verified contact configuration. Separate domain types, UI, local state and future service adapters. No backend, database, real AI, payment or partner integrations now. Avoid fake API delays or success states. Validate inputs, handle empty/error states, provide keyboard navigation and mobile layouts. Use real local calculations only. Add unique titles/descriptions, Open Graph metadata, branded SVG favicon and remove framework defaults. Test routes, links, form validation, local draft flows, responsive layouts, typecheck and production build. Provide a private handover listing unconfigured integrations, legal details and proposed pricing for owner confirmation. The public website should look complete without misrepresenting what works.
