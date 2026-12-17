// Sample NAICS assignments. A classified request can appear in more than one sector.
const classified = 57;
const requests = 86;
const sectors = [
  [33, 'Manufacturing', 24, 15.5],
  [31, 'Manufacturing', 19, 18.3],
  [72, 'Accommodation & food', 11, 17.4, 'Accommodation and food services'],
  [62, 'Health care', 8, 12, 'Health care and social assistance'],
  [32, 'Manufacturing', 7, 16.6],
  [54, 'Professional services', 3, 19.3, 'Professional, scientific and technical services'],
  [44, 'Retail trade', 2, 19.1],
  [41, 'Wholesale trade', 2, 5.8],
  [56, 'Admin & support', 1, 58.3, 'Administrative and support services'],
  [11, 'Agriculture & farming', 1, 7, 'Agriculture, forestry, fishing and hunting'],
  [45, 'Retail trade', 1, 16.2],
].map(([code, name, count, latency, fullName = name]) => ({
  code, name, count, latency, fullName, offTopic: 0, blocks: 0,
}));

const businesses = [
  ['Medical equipment and supplies manufacturing', 8],
  ['Manufacturing business', 8],
  ['Poultry slaughtering and processing', 6],
  ['Full-service restaurants', 4],
  ['Mobile food services', 2],
  ['Small restaurant', 2],
  ['All other industrial machinery manufacturing', 2],
  ['Wood kitchen cabinet and counter top manufacturing', 2],
  ['Food business', 2],
  ['Bakeries, manufacture of products for retail sale', 2],
];

const metrics = {
  latency: 'Latency', offTopic: 'Off-topic', blocks: 'Blocks', negative: 'Negative feedback',
};
const colours = ['#26374a', '#08766c', '#93501b', '#604595', '#226aa5', '#a2305c', '#506b26', '#59636e'];

function bars(metric) {
  if (metric === 'negative') {
    return '<gcds-text>No rated feedback with an industry classification in this period.</gcds-text>';
  }
  const maximum = Math.max(...sectors.map(sector => sector[metric]));
  const unit = metric === 'latency' ? ' s' : metric === 'count' ? '' : '%';
  return `<ul class="industry-bars">${sectors.map(({ code, name, fullName, count, [metric]: value }) => `
    <li tabindex="0">
      <span>${code} · ${name}</span>
      <span class="industry-track" aria-hidden="true"><span style="width:${maximum ? value / maximum * 100 : 0}%"></span></span>
      <strong>${value}${unit}</strong>
      <span class="industry-detail">NAICS ${code}: ${fullName} · ${count} ${count === 1 ? 'request' : 'requests'}</span>
    </li>`).join('')}</ul>`;
}

function distribution() {
  const total = sectors.reduce((sum, sector) => sum + sector.count, 0);
  const groups = [...sectors.slice(0, 7), {
    name: 'Other', count: sectors.slice(7).reduce((sum, sector) => sum + sector.count, 0),
  }];
  let offset = 0;
  const slices = groups.map(({ count }, index) => {
    const percent = count / total * 100;
    const angle = (offset + percent / 2) * Math.PI / 50;
    const slice = `
      <circle cx="110" cy="110" r="86" pathLength="100" stroke="${colours[index]}"
        stroke-dasharray="${percent - .6} 100" stroke-dashoffset="${-offset - .3}" transform="rotate(-90 110 110)"/>
      <text x="${110 + 91 * Math.sin(angle)}" y="${110 - 91 * Math.cos(angle)}" dy=".35em">${index + 1}</text>`;
    offset += percent;
    return slice;
  });
  return `
    <div class="industry-share">
      <div class="industry-ring" aria-hidden="true">
        <svg viewBox="0 0 220 220">${slices.join('')}</svg>
        <span><strong>${classified}</strong>classified</span>
      </div>
      <ol>${groups.map(({ code, name, count }, index) => `
        <li><span class="industry-key" style="background:${colours[index]}">${index + 1}</span>
          <span>${code ? `${code} · ` : ''}${name}</span>
          <span>${count}</span><strong>${Math.round(count / total * 100)}%</strong></li>`).join('')}
      </ol>
    </div>`;
}

export async function render(main, statCards) {
  main.classList.add('industry');
  main.innerHTML = `
    <gcds-heading tag="h1">Industry breakdown</gcds-heading>
    <gcds-text margin-bottom="0">Requests by NAICS sector since November 17, 2026 · Sample data</gcds-text>
    <div class="kpi-row">${statCards([
      ['Classified requests', classified],
      ['Classification coverage', `${Math.round(classified / requests * 100)}%`],
      ['Top sector', sectors[0].name],
    ])}</div>
    <div class="industry-grid">
      <section>
        <gcds-heading tag="h2" margin-top="0" margin-bottom="100">Volume by industry</gcds-heading>
        <gcds-text size="small">Requests per NAICS sector</gcds-text>
        ${bars('count')}
      </section>
      <section>
        <gcds-heading tag="h2" margin-top="0" margin-bottom="100">Industry distribution</gcds-heading>
        <gcds-text size="small">Count and share of sector assignments. A request can have more than one sector.</gcds-text>
        ${distribution()}
      </section>
    </div>
    <section>
      <gcds-heading tag="h2" margin-bottom="100">Quality comparison</gcds-heading>
      <div class="industry-metrics" role="group" aria-label="Compare quality by sector">
        ${Object.entries(metrics).map(([key, label]) =>
          `<gcds-button size="small" data-metric="${key}">${label}</gcds-button>`).join('')}
      </div>
      <div class="industry-results" aria-live="polite"></div>
    </section>
    <section>
      <gcds-heading tag="h2" margin-bottom="100">Top business types</gcds-heading>
      <gcds-text size="small">As stated or inferred from the conversation</gcds-text>
      <ul class="industry-types">${businesses.map(([name, count]) =>
        `<li><span>${name}</span><strong>${count}</strong></li>`).join('')}</ul>
    </section>`;

  const buttons = main.querySelectorAll('[data-metric]');
  const results = main.querySelector('.industry-results');
  await customElements.whenDefined('gcds-button');
  await Promise.all([...buttons].map(button => button.componentOnReady()));
  function select(metric) {
    buttons.forEach(button => {
      const active = button.dataset.metric === metric;
      button.setAttribute('button-role', active ? 'primary' : 'secondary');
      // GCDS only forwards initial ARIA attributes, so update the control itself.
      button.shadowRoot.querySelector('button').setAttribute('aria-pressed', String(active));
    });
    results.innerHTML = bars(metric);
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.metric)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      main.querySelectorAll('.industry-bars li:is(:hover, :focus)').forEach(row => row.classList.add('dismissed'));
    }
  });
  for (const event of ['focusin', 'pointerenter']) {
    main.addEventListener(event, e => {
      if (e.target.matches('.industry-bars li')) e.target.classList.remove('dismissed');
    }, true);
  }
  select('latency');
}
