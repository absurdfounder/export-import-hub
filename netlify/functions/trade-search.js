const { json, filterRows } = require('./_shared');

exports.handler = async (event) => {
  const params = event.queryStringParameters || {};
  const rows = filterRows(params);
  return json(200, {
    ok: true,
    filters: {
      flow: params.flow || null,
      reporter: params.reporter || null,
      partner: params.partner || null,
      hs: params.hs || null,
      from: params.from || null,
      to: params.to || null,
      q: params.q || null,
    },
    count: rows.length,
    rows,
  });
};
