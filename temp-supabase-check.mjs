import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://tmncixxsoqdiggqdpnnj.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtbmNpeHhzb3FkaWdncWRwbm5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzMDcxODAsImV4cCI6MjA5OTg4MzE4MH0.2M6pb_ary5yTbrGsr7sGo8HFKcWa5FoTTEjfjbQ0bBU'
);

const tables = ['games', 'services', 'testimonials', 'banners', 'faqs'];
const imageChecks = [];

for (const table of tables) {
  const { data, error } = await supabase.from(table).select('*');
  console.log(JSON.stringify({
    table,
    ok: !error,
    error: error ? error.message : null,
    count: Array.isArray(data) ? data.length : 0,
    sample: Array.isArray(data) && data.length ? data[0] : null,
  }));

  if (Array.isArray(data) && data.length) {
    const rows = data.filter((row) => row && typeof row === 'object' && 'image_url' in row);
    for (const row of rows.slice(0, 2)) {
      if (row.image_url) {
        imageChecks.push({ table, url: row.image_url, label: row.title ?? row.author ?? row.name ?? table });
      }
    }
  }
}

const bucketResult = await supabase.storage.listBuckets().catch((error) => ({ error }));
console.log(JSON.stringify({
  storageBucketsOk: !bucketResult.error,
  storageBucketsError: bucketResult.error ? bucketResult.error.message : null,
  storageBuckets: bucketResult.data ? bucketResult.data.map((bucket) => ({ name: bucket.name, public: bucket.public })) : null,
}));

for (const item of imageChecks.slice(0, 5)) {
  const response = await fetch(item.url, { method: 'HEAD' });
  console.log(JSON.stringify({
    imageCheck: item,
    ok: response.ok,
    status: response.status,
    contentType: response.headers.get('content-type'),
  }));
}
