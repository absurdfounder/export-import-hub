const rows = require('../../data/sampleRows.json');

const countries = [
  { code: 'IND', name: 'India' },
  { code: 'ARE', name: 'United Arab Emirates' },
  { code: 'USA', name: 'United States' },
  { code: 'SAU', name: 'Saudi Arabia' },
  { code: 'BGD', name: 'Bangladesh' },
  { code: 'CHN', name: 'China' },
];

const hsCodes = [
  { hs: '1006', name: 'Rice' },
  { hs: '3004', name: 'Medicaments' },
  { hs: '6109', name: 'T-shirts, singlets' },
  { hs: '5205', name: 'Cotton yarn' },
  { hs: '2710', name: 'Petroleum oils' },
];

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
    body: JSON.stringify(body),
  };
}

function filterRows(params = {}) {
  const flow = params.flow ? params.flow.toLowerCase() : '';
  const reporter = params.reporter || '';
  const partner = params.partner || '';
  const hs = params.hs || '';
  const q = (params.q || '').trim().toLowerCase();
  const fromDate = params.from || '';
  const toDate = params.to || '';

  return rows
    .filter((row) => {
      const matchesReporter = !reporter || row.reporter === reporter;
      const matchesPartner = !partner || row.partner === partner;
      const matchesFlow = !flow || row.flow.toLowerCase() === flow;
      const matchesHs = !hs || row.hs === hs;
      const matchesSearch = !q || row.commodity.toLowerCase().includes(q) || row.hs.includes(q);
      const matchesFrom = !fromDate || row.period >= fromDate;
      const matchesTo = !toDate || row.period <= toDate;
      return matchesReporter && matchesPartner && matchesFlow && matchesHs && matchesSearch && matchesFrom && matchesTo;
    })
    .sort((a, b) => a.period.localeCompare(b.period));
}

module.exports = { rows, countries, hsCodes, json, filterRows };
