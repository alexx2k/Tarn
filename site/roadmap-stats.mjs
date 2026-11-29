// Authenticated GitHub API snapshot for the public website; never expose the token.
import { writeFile } from 'node:fs/promises';
const base = 'https://api.github.com/repos/alexx2k/Tarn';
const headers = { Authorization: 'Bearer ' + process.env.GH_TOKEN, 'User-Agent': 'Tarn-Website', Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
if (!process.env.GH_TOKEN) throw new Error('GH_TOKEN is required');
async function get(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('GitHub API returned ' + response.status);
  return response;
}
const repository = await (await get(base)).json();
let releases = 0, downloads = 0;
for (let page = 1; ; page++) {
  const response = await get(base + '/releases?per_page=100&page=' + page);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error('Invalid release list');
  for (const row of rows) {
    if (row.draft !== false) continue;
    releases++;
    if (!Array.isArray(row.assets)) throw new Error('Invalid release assets');
    for (const asset of row.assets) {
      if (!Number.isSafeInteger(asset.download_count) || asset.download_count < 0) throw new Error('Invalid download count');
      downloads += asset.download_count;
    }
  }
  if (!(response.headers.get('Link') || '').includes('rel="next"')) break;
  if (page >= 100) throw new Error('Release pagination limit reached');
}
const stars = repository.stargazers_count;
if (![stars,releases,downloads].every(n => Number.isSafeInteger(n) && n >= 0)) throw new Error('Invalid project statistics');
await writeFile(new URL('./dist/roadmap-stats.json', import.meta.url), JSON.stringify({ stars, releases, downloads, at: Date.now() }) + '\n');
