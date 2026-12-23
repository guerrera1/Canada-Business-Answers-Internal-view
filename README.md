# Canada Business Answers

An interactive prototype based on a Figma design, built with the
[GC Design System](https://design-system.canada.ca/) web components.
Account details, messages, roadmaps and funding results are sample data; the
prototype cannot access or change government accounts.

The prototype has two products that share a top navigation bar so you can
switch between them:

- **Canada Business Answers** (`index.html`): the business chat assistant.
- **Dashboard** (`dashboard.html`): an admin dashboard with platform usage,
  total records by agent and activity rankings (sample data).
  Agent cards link to the corresponding agent pages in the deployed prototype.
  [Reporting & Analytics](dashboard.html?report=analytics) filters sample
  activity by date and shows usage, costs, feedback and daily totals.
  [Requests by region](dashboard.html?report=region) compares sample request
  counts and positive feedback across all 13 provinces and territories.
  [Industry breakdown](dashboard.html?report=industry) shows sample request
  volumes, sector shares, quality metrics and business types by industry.

  `assets/canada.svg` uses simplified [Natural Earth 1:10m Admin 1 boundaries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/)
  in Statistics Canada Lambert (EPSG:3347). Select a region on the map or in the table.

On mobile, **Menu** contains the current product's navigation and a **Switch products**
section. In Canada Business Answers, **New conversation** stays beside **Menu**.

## View online

Hosted with GitHub Pages: https://guerrera1.github.io/Canada-business-answers/
(Dashboard: https://guerrera1.github.io/Canada-business-answers/dashboard.html)

The online version does not include the AI chat backend, so free-form chat
questions will show an error. The scripted example flows work.

## Run locally (with optional AI chat)

On Windows, clone this repository, open PowerShell in its folder, and run:

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```

Open http://localhost:8765/ in your browser (the Dashboard is at
http://localhost:8765/dashboard.html). GC Design System components load
from the official CDN, so an internet connection is required.

For optional OpenAI chat, follow the API key instructions in [RUN.txt](RUN.txt).
Do not commit or share API keys.

Choose **Build a roadmap for my business** below the chat box to start a new conversation.
Answer four questions and review your answers to build a four-step roadmap.
Select a step heading to show its checklist. On a funding roadmap, the
**Step 2: Find matching programs** link opens a separate page with the
shortlist checklist and sample programs that match the business type and stage
you entered. Open **More details** to review a program in the app. If nothing
matches, you can browse all sample opportunities instead. Signed-in users
can reopen their roadmaps from **Roadmaps** until the page reloads.
The city field accepts free text without suggestions. The unused city list
comes from [GeoNames cities1000](https://download.geonames.org/export/dump/)
under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The local list
keeps Canadian place names, adds province or territory abbreviations and removes
duplicates.