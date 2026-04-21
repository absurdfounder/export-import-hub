const { json, hsCodes } = require('./_shared');

exports.handler = async (event) => {
  const q = ((event.queryStringParameters || {}).q || '').trim().toLowerCase();
  const items = hsCodes.filter((item) => !q || item.name.toLowerCase().includes(q) || item.hs.includes(q));
  return json(200, { ok: true, count: items.length, items });
};
