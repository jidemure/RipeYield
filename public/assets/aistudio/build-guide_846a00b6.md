# Ripeyield Brand and Build Guide

Colour rules and a Google AI Studio prompt for adapting your cloned design.

## Colour tokens

| Token | Light mode | Dark mode | Use |
| --- | --- | --- | --- |
| Primary | #1F6B45 | #5FBF8A | Buttons, links, icons, highlighted words |
| Primary hover | #175436 | #7DD0A2 | Hover and pressed states |
| Primary soft | #E6F1EA | #1D3227 | Badges, active tabs, light fills |
| Accent | #F2A93B | #F2A93B | Stars, small highlights, details on dark cards |
| Background | #FAF8F2 | #111713 | Page |
| Surface | #FFFFFF | #1A221D | Cards |
| Text | #1C241F | #F1F3EE | Headings and body |
| Muted text | #5C675F | #A8B3AB | Captions |
| Border | #E5E2D8 | #2C362F | Lines and card edges |

## Where the orange changes

| Element | New style |
| --- | --- |
| Logo mark and main buttons | Primary with white text (dark text in dark mode) |
| Hero word “clients” | Primary |
| Handwritten notes and arrows | Primary |
| Active service row and timeline dots | Primary |
| Project result figures | Primary |
| Review stars | Accent |
| Dark pricing card | Accent button with #1C241F text, accent “most picked” label |

## Rules

- Aim for about 80% neutrals, 15% green and 5% amber.
- Don’t use amber for text on light backgrounds because it is hard to read.
- Keep third-party tool logos in their own colours.

## Business details

- **Owner:** Joel Oris
- **Location:** Remote
- **Audience:** US home service business owners aged 25 to 55, with 1 to 10 workers and yearly revenue of $100,000 or more
- **Email:** me@ripeyield.com
- **WhatsApp:** Coming soon
- **Currency:** USD

## Services and pricing

| Service | Price range (USD) | Included | Typical time |
| --- | --- | --- | --- |
| Web Design & Development | $1,500 – $3,500 | Up to 8 pages, copywriting, basic SEO, booking form | 2–4 weeks |
| Landing Page Design | $500 – $1,200 | One page, copy, lead form, tracking | 3–7 days |
| Sales Funnel Development | $1,200 – $3,000 | Landing and thank-you pages, CRM, follow-up emails or texts | 1–3 weeks |
| Web App Development | $4,000 – $12,000+ | Custom logins, dashboards, payments; complex builds quoted separately | 4–12 weeks |
| Automation Workflows | $500 – $2,500 | Missed-call follow-up, booking reminders, review requests, CRM setup | 3–14 days |
| Monthly Care Plan | $150 – $500 a month | Hosting, edits and monitoring | Ongoing |

**Payment terms:** 50% upfront and 50% before launch; web apps are paid by milestone. Clients pay for ad spend, text messaging and software subscriptions.

**Internal note, not for the website:** offer the first three clients the lowest price in exchange for a testimonial, results data and case study permission. Raise prices 20–30% after three to five real case studies.

## Replace before launch

- The template’s name, founder, photos, address, phone and email.
- All projects, client logos, testimonials, ratings and result figures. Publish only real ones, and hide a section until you have them.
- Prices. The live page’s FAQ quotes $2,400, $4,500 and $950, while its pricing cards show $490, $990 and $650.
- Footer links. Blog currently jumps to the FAQ, and Careers and Contact go nowhere.

## Prompt for Google AI Studio

Open your cloned project in AI Studio, fill in the bracketed details, then paste this:

```
Rebrand this existing website as Ripeyield. Keep the current layout, spacing, typography and animations. Change only what is listed below.

BUSINESS DETAILS
Name: Ripeyield
Owner: Joel Oris
Location: Remote
Audience: US home service business owners aged 25 to 55, with 1 to 10 workers and yearly revenue of $100,000 or more. Write for them in plain American English, focused on more calls, booked jobs and less admin.
Email: me@ripeyield.com
WhatsApp: show "Coming soon", with no link
Currency: USD

1. COLOURS
Define these as CSS variables or theme tokens and remove every hard-coded orange.
Light: primary #1F6B45, hover #175436, soft #E6F1EA, accent #F2A93B, background #FAF8F2, surface #FFFFFF, text #1C241F, muted #5C675F, border #E5E2D8.
Dark: primary #5FBF8A, hover #7DD0A2, soft #1D3227, accent #F2A93B, background #111713, surface #1A221D, text #F1F3EE, muted #A8B3AB, border #2C362F.
Primary buttons use white text in light mode and #111713 text in dark mode. The dark pricing card uses an accent button with #1C241F text. Never use accent for text on light backgrounds. Keep third-party logos in their original colours.

2. SERVICES AND PRICES
Show each as "From" the lowest price:
- Web Design & Development, from $1,500: up to 8 pages, copywriting, basic SEO, booking form. 2 to 4 weeks.
- Landing Page Design, from $500: one page, copy, lead form, tracking. 3 to 7 days.
- Sales Funnel Development, from $1,200: landing and thank-you pages, CRM, follow-up emails or texts. 1 to 3 weeks.
- Web App Development, from $4,000: custom logins, dashboards, payments. 4 to 12 weeks. Complex builds quoted separately.
- Automation Workflows, from $500: missed-call follow-up, booking reminders, review requests, CRM setup. 3 to 14 days.
In the pricing section, make three cards: Landing Page (from $500), Website (from $1,500, highlighted) and Sales Funnel (from $1,200). Below them, list Web App, Automation and a Monthly Care Plan ($150 to $500 a month: hosting, edits, monitoring). Remove the monthly/yearly toggle.
Terms: 50% upfront and 50% before launch; web apps paid by milestone. Ad spend, text messaging and software subscriptions are billed to the client.
Update FAQ answers so prices and timelines match this list exactly.

3. CONTENT
Replace all Hatch, Nora and Austin references, including page title, meta tags, favicon and footer. Do not invent clients, testimonials, statistics, ratings or results. Label existing sample projects "Demo project" and remove their result figures. Hide the testimonials, ratings and client logos until real ones are supplied.

4. SECTION ORDER
Header, Hero, Trust strip (hidden for now), About, What I Do, Tools, Projects, Why Work With Me, Work Process, Testimonials (hidden for now), Pricing, FAQs, Blog, Contact, Footer.
Add Why Work With Me and Blog (latest three posts) in the existing visual style.

5. DETAIL PAGES
Create routes for each service, each project and each blog post, plus a blog listing page. Store their content in editable data files.

6. QUALITY
Make every link and button work, keep it responsive on mobile, support light and dark mode, and keep text contrast readable.

When finished, list the changes made and any placeholders I still need to fill.
```
