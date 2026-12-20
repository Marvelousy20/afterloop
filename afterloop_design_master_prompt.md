# Afterloop — Design master prompt

Act as a senior creative director and product designer. Build a distinctive, premium B2B SaaS frontend for the AI-powered after-sales platform described in the companion product specification. The visual concept is **Customer Care × Operational Precision**: approachable, calm and human, with the rigor of a modern logistics operations product. Do not reuse the industrial dark spare-parts aesthetic or generic fintech layouts. Use a single light editorial theme; no theme switcher unless the owner requests one.

## Identity and tokens

Working brand Afterloop, centrally configurable. Create an original loop/return-path symbol with a subtle check or directional turn; avoid generic sparkle logos. Use a simple wordmark, custom SVG favicon, and matching browser/OG identity.

Palette: warm porcelain #F8F7F4 (canvas), white #FFFFFF (surface), deep aubergine #282438 (ink), violet #6554C0 (primary), soft lilac #E9E4FA (accent surface), coral #E89B83 (decorative accent), muted slate #625F70 (secondary text), border #E3DFE8. Use accessible darker semantic greens, ambers and reds for status text. Never rely on color alone. Use violet primary buttons with white text, restrained coral highlights, subtle grain and occasional lilac-to-porcelain gradients. No neon glow or heavy glassmorphism.

Typography: Manrope for headings (600–750), Geist for body/interface, Geist Mono for order references and case identifiers. Load fonts locally where feasible. Desktop hero 60–76px with tight but readable tracking, mobile 38–46px; body 16–18px, workspace 14px. Strong hierarchy, short paragraphs, sentence case, tabular numerals for metrics. Avoid tiny low-contrast text.

## Layout and hero

Use a 12-column desktop grid, max content width 1280px, 24–32px gutters; mobile 16–20px. Sections typically 64–88px vertical padding desktop and 40–56px mobile. Avoid oversized whitespace and repeating three-card sections. Alternate editorial split layouts, full-width process bands and compact comparison rows. Keep navigation simple: Platform, How it works, Pricing, Company, Get started. Use a mobile menu with focus management.

Hero: left editorial copy, right a purposeful composition showing a real-looking product parcel, receipt and customer request flowing into resolution paths. Use original or properly licensed photography of electronics packaging, repair work and returns handling; no recognizable brands or fake customer endorsements. Overlay a restrained conceptual flow with labels 'Request', 'Policy review', 'Resolution', not invented order IDs, metrics or customer details. Make the diagram readable without animation. The hero must explain after-sales management at a glance, not look like a shipping company or chatbot. Use the headline 'The sale is just the beginning.' and the supporting copy from the product prompt. Primary CTA violet, secondary text or outline.

## Marketing sections

Problem/benefits: editorial two-column section with a human customer-care photograph and concise benefit statements. Workflow: five connected stages with distinct icons (message, receipt/check, branching decision, package/tool, check circle). Use a horizontal path on desktop, vertical on mobile; keep the AI role explicit. Do not describe implementation mechanics. Resolution types: asymmetric grid with repair, exchange, return/refund and troubleshooting; use meaningful icons or cropped photographs. Product intelligence: a restrained diagram showing fault reasons, product batches and supplier quality feeding decisions, not fabricated analytics. Industries: compact text-and-icon rows rather than oversized cards. Final CTA: warm lilac panel with a clear action and no invented social proof.

Pricing: two clean price columns and a custom enterprise option, consistent feature descriptions, actual proposed USD amounts from the product prompt, enquiry CTAs. No fake checkout, 'price not set' or unsupported discount badges. About: editorial mission and principles, real relevant imagery, no fake team. Contact: split layout with clear form and enquiry categories; only verified contact details. Privacy/Terms: readable 720px text column, short headings, generous line-height, no visible dates unless required, no table of contents or engineering notes. Footer: compact product/company/legal groups and real links only.

## Workspace and customer portal

Business workspace: white surfaces on warm neutral canvas, 232–256px sidebar, compact topbar, clear breadcrumbs. Cases are the primary object. Use a responsive table with status text, filters, search and a detail drawer/page. On mobile use readable stacked case rows. Case detail: issue/evidence on left, policy and decision on right, timeline below; collapse naturally on mobile. Distinguish draft, review and actual fulfilment status. Empty states should explain the next action, not display fake charts. Reliability views use accessible charts only for real entered data, with clear units and source context. Keep action hierarchy consistent; destructive actions require confirmation.

Customer portal: separate minimal shell, merchant identity only when supplied, a short step indicator, one focused form per stage, accessible evidence picker and review summary. Use friendly copy and clear status language. Do not imply a local draft was submitted. Avoid asking for unnecessary personal information. Include a route for human assistance and safety concerns.

## Interaction and finish

Use 120–220ms transitions for buttons, drawers and navigation; optional subtle scroll reveal with reduced-motion support. No scroll hijacking, custom cursors, excessive parallax or animated fake processing. Maintain visible focus, WCAG AA contrast, keyboard navigation, labels and error messages; ensure 44px touch targets where practical. Images must be responsive and optimized with meaningful alt text. Avoid broken external image URLs. Use consistent 8/12/16px radii, restrained shadows, thin borders and a small icon family (Lucide). No gratuitous decorative badges.

Inspect every page at 375, 768, 1024 and 1440px. Check horizontal overflow, text wrapping, contrast, navigation, empty states and form actions. Remove all placeholder text, fabricated records, fake integrations, default favicon and public development commentary. Keep the intended AI product clear without claiming live automation. Preserve factual privacy and operational limitations where relevant. Deliver a visually complete frontend and a private implementation handover for remaining backend, contact and legal configuration.
