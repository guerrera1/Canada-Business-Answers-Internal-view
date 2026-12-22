# Canada Business Answers design changelog

This log covers 43 UI entries and 4 technical entries. Dates reflect the original changes. Publication dates are noted separately when known. Use `git show <hash>` to inspect a revision.

**About the screenshots.** Screenshots through UI-038 are recreations rendered in Chrome on December 17, 2026, not screenshots saved at commit time. Dates inside the prototype can reflect the capture day. UI-039 through UI-041 use supplied screenshots. Select an image for a closer look.

## December 8, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-001 | Prototype baseline | Introduced the GC Design System (GCDS) chat interface. It opened signed out, with a sample signed-in view for conversations, roadmaps, applications, messages and settings. Example flows covered hiring, Nuans status, mailing address changes and funding. | `6a7a961` |
| TECH-001 | Local setup | Added the PowerShell server, optional AI chat connection, server checks and setup instructions alongside the prototype. | `6a7a961` |
| UI-002 | Sidebar | Kept the navigation header and profile in place while scrolling to prevent the sidebar from jumping. | `0b8980c` |
| UI-003 | Home and chat | Added a guided Ontario incorporation versus sole proprietorship conversation and smoother scrolling to replies. Signed-out visitors now saw the incorporation suggestion instead of account-specific prompts. | `0a3f0cf` |
| UI-004 | Chat status | Added a "Thinking" status with animated dots while example replies load. The dots stay still when users prefer reduced motion. | `b7ecf15` |

### Signed-out home and first guided incorporation chat

| UI-001 · Dec 8 · Baseline `6a7a961` | UI-003 · Dec 8 · New conversation `0a3f0cf` |
| --- | --- |
| ![Signed-out home with question and roadmap tabs, a chat box and three suggested questions](docs/design-history/6a7a961-home.webp) | ![Ontario incorporation answer comparing a sole proprietorship with a corporation and offering follow-up questions](docs/design-history/0a3f0cf-incorporation.webp) |

## December 9, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-005 | Page layout | Made the desktop content column and split-view panes scroll independently. Preserved pane positions on updates, kept the composer at the bottom, compacted the footer and added signed-out home breadcrumbs. | `c1ba8f6` |
| UI-006 | Chat composer | Moved the fade above the suggested questions so it no longer covered them. | `7c5b0c5` |
| UI-007 | Page scrolling | Reversed UI-005's desktop content-only scrolling. The header, main content and footer scroll together while the sidebar stays visible. | `f8bd1c2` |
| UI-008 | Sidebar | Aligned notification badges with their navigation labels. | `4611cee` |

## December 10, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-009 | Home | Removed the signed-out breadcrumbs introduced in UI-005. | `9ad75ac` |

## December 11, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-010 | Sidebar and account | Moved the application name into the sidebar header and placed Sign out in profile settings. | `620dbd6` |
| UI-011 | Dashboard | Added a Dashboard with usage metrics, regional search activity and agent coverage. A shared top navigation bar lets users switch between Dashboard and Canada Business Answers. | `8ade704` |
| TECH-002 | Shared components | Updated GCDS to 1.8.0, added local server routes for Dashboard and shared navigation assets, and updated the setup guide. | `8ade704` |
| UI-012 | Sign-in and navigation | Changed the prototype to open signed in by default. Dashboard sign-out returns to the signed-out home view. Aligned desktop top navigation text with the sidebar. | `9068c14` |
| UI-013 | Sidebar | Matched the Canada Business Answers heading's spacing and hover treatment to the Dashboard home link. | `d1adfc7` |
| UI-014 | Dashboard metrics | Removed horizontal padding inside the key performance indicator (KPI) cards. | `94e533f` |
| UI-015 | Shared header | Placed the government signature and language switch on the same row. | `9ccec07` |
| TECH-003 | Browser cache | Versioned the shared navigation stylesheet and script on both pages so browsers request the updated assets. | `439682e` |
| UI-016 | Dashboard metrics | Replaced auto-fill sizing with four equal columns on desktop, two on tablets and one on small screens. | `9859ac8` |
| UI-017 | Dashboard metrics | Replaced UI-016's equal-width columns with cards sized to their text and equal space between cards. Kept the four, two and one-column layouts. | `73ea377` |

### UI-010 · Signed-in header and sidebar

| Before · Dec 10 · UI-009 `9ad75ac` | After · Dec 11 · UI-010 `620dbd6` |
| --- | --- |
| ![Application name and Sign out above the signed-in sidebar](docs/design-history/9ad75ac-home.webp) | ![Application name inside the sidebar beside the collapse button, with the profile at the bottom](docs/design-history/620dbd6-home.webp) |

### UI-011 to UI-017 · Dashboard launch and KPI spacing

| First Dashboard · Dec 11 · UI-011 `8ade704` | After spacing revisions · Dec 11 · UI-017 `73ea377` |
| --- | --- |
| ![New Dashboard with shared navigation, four padded metrics with wrapping labels, regional activity and agent cards](docs/design-history/8ade704-dashboard.webp) | ![Dashboard metrics with single-line labels and even gaps, leaving more space for agent cards](docs/design-history/73ea377-dashboard.webp) |

## December 15, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-018 | Top navigation | Underlined dropdown labels on hover without underlining their chevrons. | `952a487` |
| UI-019 | Hiring chat | Automatically opened a multi-select follow-up after the hiring example. Users could choose topics, add their own answer or skip the picker and reopen it later. | `d2183a3` |
| UI-020 | Hiring instructions | Moved "Pick all that apply" out of the question heading and into supporting text. | `df775c5` |
| UI-021 | Hiring choices | Split the GCDS checkboxes across pages with a page indicator and navigation controls. Kept focus on the checkbox as users changed selections. | `d4cc030` |
| UI-022 | Hiring entry point | Stopped opening the picker automatically. Users could select "Pick topics to cover next" or type directly into chat. | `7076a6f` |
| UI-023 | Shared composer | Updated the input's spacing, rounded border and shadow to match the Figma design. Animated the hiring picker transition except when users prefer reduced motion. | `cf43b6f` |
| UI-024 | Hiring drafts | Crossfaded back to the original composer so opening and closing the picker no longer discarded typed drafts. | `dfbd23b` |

### UI-019 to UI-021 · Hiring topic picker

| First picker · Dec 15 · UI-019 `d2183a3` | After pagination · Dec 15 · UI-021 `d4cc030` |
| --- | --- |
| ![Scrollable hiring checklist with descriptions, a separate text box and keyboard instructions](docs/design-history/d2183a3-hiring.webp) | ![First of two hiring pages with three topics, a custom answer field and Previous and Next controls](docs/design-history/d4cc030-hiring.webp) |

### UI-023 · Shared chat composer

| Before · Dec 15 · UI-022 `7076a6f` | After · Dec 15 · UI-023 `cf43b6f` |
| --- | --- |
| ![Home screen with a rectangular chat input and separate Send button](docs/design-history/7076a6f-home.webp) | ![Home screen with input and Send button enclosed by one rounded border and shadow](docs/design-history/cf43b6f-home.webp) |

## December 16, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-025 | Hiring choices | Removed UI-021's pagination. Showed job postings, finding candidates, wage subsidies and grants, and payroll and deductions together with a custom answer option. Smoothed the return to chat. | `41e0798` |
| UI-026 | Hiring actions | Made "Ask something else" a link in both the collapsed and expanded picker. | `50b828c` |
| UI-027 | Requests by region | Added a Dashboard report comparing sample request volume and positive feedback across all 13 provinces and territories. Users could select a region on the map or in the ranking to see details. | `6bfc4e0` |
| UI-028 | Regional ranking | Switched the ranking to a GCDS table, styled Volume and Sentiment as chips and synchronized the grey selection highlight across the map and table. | `74cab44` |
| TECH-004 | Browser cache | Versioned the regional report stylesheet and script to refresh cached copies. | `f665762` |
| UI-029 | Sidebar navigation | Separated the collapse controls from the home buttons in both products. Kept Dashboard clickable without a permanent selection highlight. | `d9d2943` |
| UI-030 | Hiring composer | Kept the composer shadow visible throughout picker transitions. | `1cd6401` |
| UI-031 | Chat scrolling | Kept the latest message in view when users at the bottom of the chat opened or closed the hiring picker. | `833844c` |
| UI-032 | Roadmap intake | Replaced the roadmap form with four chat questions about goal, business type, location and stage. Added Canadian city suggestions and returned a three-point plan in chat. | `38b6a61` |
| UI-033 | Roadmap results | Replaced the chat-only plan with a personalized four-step roadmap and expandable checklists. Signed-in users could reopen new roadmaps until reload. Updated GCDS radio choices and removed city suggestions in favour of free text. The city list remained unused in the repository. | `9a84cf4` |
| UI-034 | Business type | Put the custom business field beside its radio button in place of the visible "Other" label. | `7b3e77d` |

### UI-025 and UI-026 · Hiring choices on one screen

| Before · Dec 15 · UI-021 `d4cc030` | After · Dec 16 · UI-026 `50b828c` |
| --- | --- |
| ![Paged hiring picker with a Next control and an Ask something else button](docs/design-history/d4cc030-hiring.webp) | ![All four hiring topics and a custom answer visible together, with Ask something else as a link](docs/design-history/50b828c-hiring.webp) |

### UI-027 and UI-028 · Requests by region

Both views show request volume with Ontario selected.

| First report · Dec 16 · UI-027 `6bfc4e0` | After · Dec 16 · UI-028 `74cab44` |
| --- | --- |
| ![Ontario in dark blue on the map with a pale blue ranking row and rectangular metric buttons](docs/design-history/6bfc4e0-region.webp) | ![Ontario highlighted in grey on both the map and GCDS table, with pill-shaped Volume and Sentiment controls](docs/design-history/74cab44-region.webp) |

### UI-032 · From a form to a guided chat

| Before · Dec 16 · UI-031 revision `833844c` | After · Dec 16 · UI-032 `38b6a61` |
| --- | --- |
| ![Roadmap form asking for goal, business type, city and stage on one screen](docs/design-history/833844c-form.webp) | ![Step 1 of 4 in chat asking for a goal, with radio choices and a Next button](docs/design-history/38b6a61-intake.webp) |

### UI-033 · From a chat reply to a checklist

Both examples use the same answers: find funding for a retail business in Ottawa at the planning stage.

| Before · Dec 16 · UI-032 `38b6a61` | After · Dec 16 · UI-033 `9a84cf4` |
| --- | --- |
| ![Three numbered funding recommendations in the chat reply](docs/design-history/38b6a61-plan.webp) | ![Personalized roadmap overview with the first funding step expanded to show two tasks with checkboxes](docs/design-history/9a84cf4-checklist.webp) |

## December 17, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-035 | Reporting & Analytics | Added date filters, metric definitions and a daily breakdown for sample usage, cost and feedback data. Added messages for invalid dates, empty ranges and unavailable metrics. | `d84a8fe` |
| UI-036 | Mobile navigation | Combined the current product's navigation and "Switch products" in one Menu. Kept New conversation beside Menu in Canada Business Answers. | `d84a8fe` |
| UI-037 | Dashboard metrics | Switched KPI values and labels to GCDS text components, with secondary text for labels. | `d84a8fe` |
| UI-038 | Reporting & Analytics | Removed the notice explaining the sample date range and what "Today" meant. The report still uses sample data. | `ab87c36` |
| UI-039 | Industry breakdown | Added the Industry breakdown report with GCDS typography and controls, high-contrast charts and numbered sector labels. Users can switch quality comparisons with the keyboard. | `1fa8b24` |
| UI-040 | Product navigation | Product navigation appears after sign-in and disappears on sign-out. Government branding and Sign in remain available to signed-out users on desktop and mobile. Published December 18. | `7ba6b88` |
| UI-041 | Dashboard homepage | Removed Regional search activity and its admin unlock panel from the homepage only. Kept the separate Requests by region report. Added three GCDS Activity tables and redesigned the GCDS agent cards, then clarified the record counts and column headings. | `2347f6e`, `0a75ee0`, `2511320` |

### UI-035 and UI-038 · Reporting & Analytics

| First report · Dec 17 · UI-035 `d84a8fe` | After notice removal · Dec 17 · UI-038 `ab87c36` |
| --- | --- |
| ![Reporting and Analytics with the sample date notice above definitions, usage metrics and daily totals](docs/design-history/d84a8fe-analytics.webp) | ![Same date range without the notice, with more daily rows visible below the metrics](docs/design-history/ab87c36-analytics.webp) |

### UI-036 · Mobile menu

| Before · Dec 16 · UI-034 revision `7b3e77d` | After · Dec 17 · UI-036 `d84a8fe` |
| --- | --- |
| ![Open mobile top menu showing product links, test environments and tools](docs/design-history/7b3e77d-mobile.webp) | ![Open mobile menu with business navigation, account controls and a Switch products section together](docs/design-history/d84a8fe-mobile.webp) |

### UI-039 · Industry breakdown

**Published on GitHub Pages on December 17, 2026.** [Open the Industry breakdown report](https://guerrera1.github.io/Canada-Business-Answers-Internal-view/dashboard.html?report=industry) or [view commit `1fa8b24` on main](https://github.com/guerrera1/Canada-Business-Answers-Internal-view/commit/1fa8b2416daa000b655c0ebff57d5c7022f8a26c).

The before screenshots show the [reference report](https://d212ztjyym22s2.cloudfront.net/reports/industry). The after screenshots come from the local preview captured before publication.

Sector codes distinguish entries that share a name, such as 31, 32 and 33 for Manufacturing. Numbers connect each slice of the distribution chart to its legend. The quality controls let keyboard users compare latency, off-topic responses, blocks and negative feedback.

| Desktop before · Reference | Desktop after · Local preview |
| --- | --- |
| ![Reference desktop report with purple volume bars, a colour-coded distribution chart and multicolour latency bars](docs/design-history/ui-039-before.png) | ![Desktop preview with dark volume bars, numbered chart slices and legend, and four quality controls above teal latency bars](docs/design-history/ui-039-after.png) |

The mobile images retain their original widths: 605 pixels for the reference and 390 pixels for the preview.

| Mobile before · Reference | Mobile after · Local preview |
| --- | --- |
| ![Reference mobile report with the sidebar beside a narrow chart column and business names extending beyond the panel](docs/design-history/ui-039-before-mobile.png) | ![Mobile preview with navigation under Menu and full-width charts, quality controls and business types stacked vertically](docs/design-history/ui-039-after-mobile.png) |

### UI-040 · Product navigation when signed out

**Published on GitHub Pages on December 18, 2026.** [Open the signed-out home page](https://guerrera1.github.io/Canada-Business-Answers-Internal-view/index.html?signed-out) or [view commit `7ba6b88` on main](https://github.com/guerrera1/Canada-Business-Answers-Internal-view/commit/7ba6b88df6c7eca7b0d4fd99a2a197b125eaf73c). Both comparisons show the signed-out state captured during the December 17 review.

On desktop, the product links disappear from below the government signature. Sign in stays in the sidebar.

| Desktop before · `1fa8b24` | Desktop after · December 17 preview |
| --- | --- |
| ![Signed-out desktop header with Canada Business Answers, Dashboard, Test environments and Tools above the chat](docs/design-history/UI-040-desktop-before.png) | ![Government signature and language link above the chat without the product navigation row, with Sign in in the sidebar](docs/design-history/UI-040-desktop-after.png) |

On mobile, Sign in replaces Menu beside New conversation. The government signature and language switch stay visible.

| Mobile before · `1fa8b24` | Mobile after · December 17 preview |
| --- | --- |
| ![Signed-out mobile header with Menu and New conversation below the government signature](docs/design-history/UI-040-mobile-before.png) | ![Signed-out mobile header with Sign in and New conversation below the same government signature](docs/design-history/UI-040-mobile-after.png) |

### UI-041 · Dashboard homepage

**Published on GitHub Pages on December 17, 2026.** [Open the Dashboard homepage](https://guerrera1.github.io/Canada-Business-Answers-Internal-view/dashboard.html) or [view commit `2347f6e` on main](https://github.com/guerrera1/Canada-Business-Answers-Internal-view/commit/2347f6e698404e0f396f8d6782901307a8533151).

Agents now appear directly below the usage metrics. Each GCDS card pairs a clickable agent name with a record count. The Requests by region report remains available under Reports.

The new Activity section shows three GCDS tables side by side on desktop: Most active agents, Top asks and Top goals. On mobile, the tables stack below the agent cards.

The screenshots show the initial design, before these revisions:

- [Agent cards `0a75ee0`](https://github.com/guerrera1/Canada-Business-Answers-Internal-view/commit/0a75ee01a2d3df1c117be356b9bd264e5585a84f) changed "Indexed records:" to "Total records:" and the Programs badge from "New" to "14 new records".
- [Activity tables `2511320`](https://github.com/guerrera1/Canada-Business-Answers-Internal-view/commit/251132086a018863a7c49c55eef879024e9098e7) replaced "Count" with "Times used" for Most active agents and "Times asked" for Top asks. Top goals kept "Count".
- December 18: Moved the Activity date below the heading and changed it to "Last updated on December 17, 2026" to identify the prototype data snapshot.

| Desktop before | Desktop after · Captured before publication |
| --- | --- |
| ![Dashboard with Regional search activity and an Unlock button between the usage metrics and agent cards](docs/design-history/ui-041-before-desktop.png) | ![Dashboard with linked agent names, indexed record counts and three Activity tables below the cards. Requests by region remains in the sidebar.](docs/design-history/ui-041-after-desktop.png) |

| Mobile before | Mobile after · Captured before publication |
| --- | --- |
| ![Mobile Dashboard with the admin unlock panel above a single column of agent cards](docs/design-history/ui-041-before-mobile.png) | ![Mobile Dashboard with compact agent cards followed by Most active agents, Top asks and Top goals in one column](docs/design-history/ui-041-after-mobile.png) |

## December 18, 2026

| ID | Area | Change | Git |
| --- | --- | --- | --- |
| UI-042 | Dashboard · Requests by region | Kept map outlines even on shared borders and coastlines. Matched the map and legend to the GCDS palette and moved the ranking description above the table. | `88e43d2`, `8e2d2a5` |

### UI-042 · Canada map outlines and colours

[Open Requests by region](https://guerrera1.github.io/Canada-Business-Answers-Internal-view/dashboard.html?report=region)

Neighbouring regions used to cover part of the outline. The map now draws a white edge and a 3 px dark outline above the regions without changing the geography or keyboard order. Keyboard focus uses a 4 px blue outline. The selected region keeps its grey fill and underlined label.

The map and legend share the [GCDS colour palette](https://design-system.canada.ca/en/foundations/colour/): grey 100 for zero requests or missing sentiment, then blue 200, 350, 550 and 750. The regional ranking description sits above the table in `gcds-text` with GCDS spacing below it. A visually hidden caption gives the table the same accessible name for each measure.

Both comparisons show Alberta selected and the pointer over Ontario. Compare Alberta's eastern border with Saskatchewan and Ontario's border with Quebec.

| Desktop before · `b405607` | Desktop after · `88e43d2` |
| --- | --- |
| ![Alberta and Ontario with thin outlines on their eastern borders](docs/design-history/ui-042-desktop-before.png) | ![Even outlines around Alberta and Ontario with a white edge against the dark blue fill](docs/design-history/ui-042-desktop-after.png) |

| Mobile before · `b405607` | Mobile after · `88e43d2` |
| --- | --- |
| ![At phone width the eastern outlines almost disappear](docs/design-history/ui-042-mobile-before.png) | ![At phone width both outlines stay visible along shared borders and the coast](docs/design-history/ui-042-mobile-after.png) |

## December 22, 2026

**UI-043 · Roadmap answers.** After four questions, the composer opens a fifth step to review the answers. Users can edit any answer, return to the review and choose when to build the roadmap.
