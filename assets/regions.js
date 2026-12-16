// Sample requests, previous 30 days, positive responses and map label positions.
const regions = [
  ['BC', 'British Columbia', 14, 11, 10, 99, 416],
  ['AB', 'Alberta', 2, 3, 1, 190, 438],
  ['SK', 'Saskatchewan', 0, 0, 0, 265, 469],
  ['MB', 'Manitoba', 1, 1, 1, 332, 481],
  ['ON', 'Ontario', 33, 28, 26, 441, 550],
  ['QC', 'Quebec', 2, 1, 2, 565, 496],
  ['NB', 'New Brunswick', 4, 3, 3, 649, 555],
  ['NS', 'Nova Scotia', 1, 2, 0, 738, 595, 698, 566],
  ['PE', 'Prince Edward Island', 0, 0, 0, 768, 537, 690.2, 538],
  ['NL', 'Newfoundland and Labrador', 0, 0, 0, 655, 434],
  ['YT', 'Yukon', 0, 0, 0, 91, 243],
  ['NT', 'Northwest Territories', 0, 0, 0, 215, 290],
  ['NU', 'Nunavut', 0, 0, 0, 399, 255],
].map(([code, name, count, previous, positive, x, y, anchorX, anchorY]) => ({
  code, name, count, previous, x, y, anchorX, anchorY,
  sentiment: count ? Math.round(positive / count * 100) : null,
}));

const total = regions.reduce((sum, region) => sum + region.count, 0);
const active = regions.filter(region => region.count).length;
const metrics = {
  count: { label: 'Requests', thresholds: [1, 5, 10, 20], bins: ['0', '1–4', '5–9', '10–19', '20+'] },
  sentiment: { label: 'Positive', thresholds: [0, 50, 70, 90], bins: ['No data', '0–49%', '50–69%', '70–89%', '90–100%'] },
};

export async function render(main, statCards) {
  main.classList.add('regions');
  main.innerHTML = `
    <gcds-heading tag="h1">Requests by region</gcds-heading>
    <gcds-text margin-bottom="0">Last 30 days · Sample data</gcds-text>
    <div class="kpi-row">${statCards([
      ['Located requests', total],
      ['Top region', regions.reduce((a, b) => a.count > b.count ? a : b).name],
      ['Active regions', `${active} of ${regions.length}`],
      ['Average per active region', Math.round(total / active)],
    ])}</div>
    <div class="region-layout">
      <section aria-label="Regional map">
        <div class="map-header">
          <gcds-heading tag="h2" margin-top="0" margin-bottom="0">Map of Canada</gcds-heading>
          <div class="map-modes" role="group" aria-label="Map and ranking measure">
            <gcds-button size="small" data-metric="count">Volume</gcds-button>
            <gcds-button size="small" data-metric="sentiment" button-role="secondary">Sentiment</gcds-button>
          </div>
        </div>
        <div class="map-key"></div>
        <div class="map-view">Loading map…</div>
        <div class="region-detail" role="status"></div>
        <p class="region-note">29 additional requests had no location.</p>
      </section>
      <section>
        <gcds-heading tag="h2" margin-top="0" margin-bottom="100">Regional ranking</gcds-heading>
        <p class="rank-note"></p>
        <table aria-label="Provinces and territories ranked by selected measure">
          <thead><tr><th scope="col">Region</th><th scope="col"></th><th scope="col"></th></tr></thead>
          <tbody></tbody>
        </table>
      </section>
    </div>`;

  const map = main.querySelector('.map-view');
  const body = main.querySelector('tbody');
  const detail = main.querySelector('.region-detail');
  let metric = 'count';
  let selected = null;

  function describe(region) {
    if (!region) {
      detail.textContent = 'Select a province or territory on the map or in the ranking.';
      return;
    }
    const { name, count, sentiment } = region;
    detail.innerHTML = `<strong>${name}</strong> · ${count} request${count === 1 ? '' : 's'} · ${
      count ? `${(100 * count / total).toFixed(1)}% of located requests · ${sentiment}% positive` : 'No sentiment data'}`;
  }

  function select(region) {
    selected = selected === region ? null : region;
    main.querySelectorAll('[data-region]').forEach(item => {
      item.setAttribute('aria-pressed', String(item.dataset.region === selected?.code));
    });
    describe(selected);
  }

  function bind(item, region) {
    item.dataset.region = region.code;
    item.setAttribute('aria-pressed', String(region === selected));
    item.addEventListener('click', () => select(region));
    item.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') describe(region);
    });
    item.addEventListener('pointerleave', () => describe(selected));
  }

  function updateMap() {
    const { thresholds, label } = metrics[metric];
    for (const region of regions) {
      const group = map.querySelector(`#${region.code}`);
      const value = region[metric];
      const level = thresholds.filter(t => value !== null && value >= t).length;
      group.setAttribute('class', `level-${level}`);
      const measure = value === null ? 'no data' : `${label}: ${value}${metric === 'sentiment' ? '%' : ''}`;
      group.setAttribute('aria-label', `${region.name}, ${measure}`);
    }
  }

  function update() {
    const { label, bins } = metrics[metric];
    const volume = metric === 'count';
    main.querySelectorAll('[data-metric]').forEach(button => {
      const current = button.dataset.metric === metric;
      button.setAttribute('button-role', current ? 'primary' : 'secondary');
      button.setAttribute('aria-pressed', String(current));
    });
    main.querySelector('.map-key').innerHTML = bins.map((bin, i) =>
      `<span class="level-${i}">${bin}</span>`).join('');
    main.querySelector('.rank-note').textContent = volume
      ? 'Change from the previous 30 days.' : 'Share of requests with positive feedback.';
    const headers = main.querySelectorAll('thead th');
    headers[1].textContent = label;
    headers[2].textContent = volume ? 'Change' : 'Requests';
    body.replaceChildren();
    const ranked = [...regions].sort((a, b) =>
      (b[metric] ?? -1) - (a[metric] ?? -1) || b.count - a.count || a.name.localeCompare(b.name));
    for (const region of ranked) {
      const { name, count, previous, sentiment } = region;
      const value = volume ? count : sentiment === null ? '—' : `${sentiment}%`;
      const change = count - previous;
      const row = body.insertRow();
      row.innerHTML = `<th scope="row"><button type="button">${name}</button></th>
        <td>${value}</td><td>${volume ? `${change > 0 ? '+' : ''}${change}` : count}</td>`;
      bind(row.querySelector('button'), region);
    }
    if (map.querySelector('svg')) updateMap();
    describe(selected);
  }

  main.querySelectorAll('[data-metric]').forEach(button => {
    button.addEventListener('click', () => {
      metric = button.dataset.metric;
      update();
    });
  });
  update();
  try {
    const response = await fetch('assets/canada.svg');
    if (!response.ok) throw new Error(`Map request failed: ${response.status}`);
    const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Provinces and territories of Canada');
    for (const region of regions) {
      const { code, x, y, anchorX, anchorY } = region;
      const path = svg.querySelector(`#${code}`);
      const group = document.createElementNS(svg.namespaceURI, 'g');
      path.replaceWith(group);
      path.removeAttribute('id');
      group.id = code;
      group.setAttribute('role', 'button');
      group.setAttribute('tabindex', '0');
      group.innerHTML = `${anchorX ? `<line x1="${anchorX}" y1="${anchorY}" x2="${x - 20}" y2="${y}"/>` : ''}
        <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${code}</text>`;
      group.prepend(path);
      bind(group, region);
      group.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(region);
        }
      });
    }
    map.replaceChildren(svg);
    updateMap();
  } catch (error) {
    map.textContent = 'The map could not load. Select a region in the ranking instead.';
    console.error(error);
  }
}
