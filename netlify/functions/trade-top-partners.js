const { json, filterRows, countries } = require('./_shared');

exports.handler = async (event) => {
  const params = event.queryStringParameters || {};
  const reporter = params.reporter || '';
  const flow = params.flow || '';
  const hs = params.hs || '';
  const year = params.year || '';

  const rows = filterRows({
    reporter,
    flow,
    hs,
    from: year ? `${year}-01` : '',
    to: year ? `${year}-12` : '',
  });

  const bucket = new Map();
  rows.forEach((row) => {
    const prev = bucket.get(row.partner) || 0;
    bucket.set(row.partner, prev + row.valueUsd);
  });

  const items = Array.from(bucket.entries())
    .map(([partner, valueUsd]) => ({
      partner,
      partnerName: countries.find((c) => c.code === partner)?.name || partner,
      valueUsd,
    }))
    .sort((a, b) => b.valueUsd - a.valueUsd);

  return json(200, { ok: true, count: items.length, items });
};
