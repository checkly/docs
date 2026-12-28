import { readFileSync, writeFileSync } from 'node:fs';

const filename = process.argv[2];
const spec = JSON.parse(readFileSync(filename, 'utf8'));

// The API defaults these to the current time. In the spec that becomes a fixed
// date, which is wrong for readers and changes from sync to sync.
function isFixedDateDefault(schema) {
  return schema.format === 'date-time' && typeof schema.default === 'string'
    && !Number.isNaN(Date.parse(schema.default));
}

function clean(value) {
  if (typeof value === 'string') {
    return value
      .replace(/<a[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g, '[$2]($1)')
      .replace(/<code>([^<]*)<\/code>/g, '`$1`')
      .replace(/<\/br>|<br \/>|<br>/g, '\n')
      .replace(/<b>([^<]*)<\/?b>/g, '**$1**');
  }
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).filter(([key]) => key !== 'default' || !isFixedDateDefault(value));
    return Object.fromEntries(entries.map(([key, child]) => [key, clean(child)]));
  }
  return value;
}

writeFileSync(filename, JSON.stringify(clean(spec)) + '\n');
