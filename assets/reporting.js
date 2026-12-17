const start = '2026-11-17';
const end = '2026-12-17';
const daily = [
  // Date, requests, unique users, conversations, tokens, cost in cents, positive feedback.
  ['2026-12-10', 22, 2, 12, 220185, 51, 0],
  ['2026-12-08',  2, 1,  1,  22252,  5, 0],
  ['2026-12-04',  7, 1,  6,  71859, 17, 0],
  ['2026-12-03', 38, 2, 17, 392457, 91, 0],
  ['2026-12-01',  1, 1,  1,   9496,  2, 0],
  ['2026-11-24',  9, 1,  4,  62141, 15, 1],
  ['2026-11-18',  1, 1,  1,   9521,  2, 0],
  ['2026-11-17',  6, 2,  3,  30115,  7, 0],
].map(([date, requests, users, conversations, tokens, cents, positive]) => ({
  date, requests, users, conversations, tokens, cents, positive, negative: 0, blocks: 0, offTopic: 0,
}));

const definitions = [
  ['Users', 'Distinct browsers or devices that sent a message. A returning device counts once across the selected period.'],
  ['Active conversations', 'Conversations with at least one message during the period, including conversations started earlier.'],
  ['New conversations', 'Conversations whose first message was sent during the period.'],
  ['Requests', 'Each question a user sends counts as one request.'],
  ['Tokens consumed', 'The total number of input and output tokens processed by the model.'],
  ['Estimated cost', 'Estimated model usage cost. The sample adds the daily amounts rounded to cents.'],
  ['Feedback', 'Positive and negative ratings submitted by users.'],
  ['Guardrail blocks', 'Requests blocked during input or output checks.'],
  ['Off-topic filtered', 'Requests filtered before reaching the model.'],
  ['Average guardrail latency', 'Mean duration of recorded guardrail checks in milliseconds.'],
];

const money = cents => `$${(cents / 100).toFixed(2)}`;
const number = value => value.toLocaleString('en-CA');

export async function render(main, statCards) {
  main.classList.add('reporting');
  main.innerHTML = `
    <div class="report-heading">
      <gcds-heading tag="h1">Reporting &amp; Analytics</gcds-heading>
      <div class="report-dates" role="group" aria-label="Report dates">
        <label>From <input type="date" name="from" min="${start}" max="${end}" value="${start}" required aria-describedby="date-error"></label>
        <label>To <input type="date" name="to" min="${start}" max="${end}" value="${end}" required aria-describedby="date-error"></label>
      </div>
    </div>
    <p id="date-error" role="alert" hidden></p>
    <gcds-text>Sample data for November 17 to December 17, 2026. Today refers to December 17.</gcds-text>
    <gcds-details details-title="Data definitions">
      <gcds-table id="definitions"><span slot="caption">Reporting metrics</span></gcds-table>
    </gcds-details>
    <div id="results">
      <div class="kpi-row"></div>
      <gcds-heading tag="h2" margin-top="400" margin-bottom="100">Daily breakdown</gcds-heading>
      <div class="report-table" role="region" aria-label="Daily breakdown" tabindex="0">
        <gcds-table id="daily"><span slot="caption"></span></gcds-table>
      </div>
    </div>
    <p role="status"></p>`;

  await customElements.whenDefined('gcds-table');
  const glossary = main.querySelector('#definitions');
  glossary.columns = [{ field: 'metric', header: 'Metric', rowHeader: true }, { field: 'meaning', header: 'Definition' }];
  glossary.data = definitions.map(([metric, meaning]) => ({ metric, meaning }));
  const table = main.querySelector('#daily');
  table.columns = [
    { field: 'date', header: 'Date', rowHeader: true },
    ...Object.entries({
      requests: 'Requests', users: 'Unique users', conversations: 'Conversations',
      tokens: 'Tokens', cost: 'Cost', positive: '+ Feedback', negative: '− Feedback',
      blocks: 'Guardrail blocks', offTopic: 'Off-topic',
    }).map(([field, header]) => ({ field, header, alignment: 'end' })),
  ];
  const [from, to] = main.querySelectorAll('input[type="date"]');
  const error = main.querySelector('#date-error');
  const results = main.querySelector('#results');
  const status = main.querySelector('[role="status"]');
  function update() {
    const invalid = !from.validity.valid || !to.validity.valid;
    const reversed = from.value > to.value;
    results.hidden = invalid || reversed;
    error.hidden = !results.hidden;
    status.textContent = '';
    if (results.hidden) {
      error.textContent = invalid ? 'Choose dates between November 17 and December 17, 2026.' : 'Choose an end date on or after the start date.';
      return;
    }
    const rows = daily.filter(row => row.date >= from.value && row.date <= to.value);
    const sum = key => rows.reduce((total, row) => total + row[key], 0);
    // Distinct counts cannot be added across days without user and conversation IDs.
    const all = rows.length === daily.length;
    const distinct = (key, total) => all ? total : rows.length > 1 ? 'N/A' : rows[0]?.[key] ?? 0;
    results.querySelector('.kpi-row').innerHTML = statCards([
      ['Active users today', 0], ['Total unique users', distinct('users', 3)],
      ['Active conversations today', 0], ['New conversations today', 0],
      ['Total conversations', distinct('conversations', 45)], ['Total requests', sum('requests')],
      ['Tokens consumed', number(sum('tokens'))], ['Estimated cost', money(sum('cents'))],
      ['Feedback', `+${sum('positive')} / −${sum('negative')}`], ['Guardrail blocks', sum('blocks')],
      ['Off-topic filtered', sum('offTopic')], ['Average guardrail latency', all ? '585 ms' : 'N/A'],
    ]);
    table.parentElement.hidden = !rows.length;
    if (!rows.length) {
      status.textContent = 'No requests in this date range.';
      return;
    }
    table.querySelector('[slot="caption"]').textContent = `${from.value} to ${to.value}`;
    table.data = rows.map(row => ({
      ...row, tokens: number(row.tokens), cost: money(row.cents),
      positive: `+${row.positive}`, negative: `−${row.negative}`,
    }));
    status.textContent = all ? '' : 'N/A means the sample does not include enough detail to calculate this metric for the selected dates.';
  }
  from.addEventListener('change', update);
  to.addEventListener('change', update);
  update();
}
