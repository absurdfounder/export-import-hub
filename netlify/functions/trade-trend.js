const { json, filterRows } = require('./_shared');

exports.handler = async (event) => {
  const params = event.queryStringParameters || {};
  const rows = filterRows(params);
  const series = rows.map((row) => ({
    period: row.period,
    valueUsd: row.valueUsd,
    quantity: row.quantity,
  }));
  return json(200, { ok: true, count: series.length, series });
};
