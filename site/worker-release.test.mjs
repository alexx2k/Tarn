import test from 'node:test';
import assert from 'node:assert/strict';
import worker, {androidRelease,androidVersionCompare,selectApk,desktopRows,webosRows} from './worker.mjs';
const release=(tag,names,preview=false)=>({tag_name:tag,draft:false,prerelease:preview,assets:names.map(name=>({name,state:'uploaded',size:100,browser_download_url:'https://github.com/alexx2k/Tarn/releases/download/'+tag+'/'+name}))});
test('Android selection ignores other platforms, prereleases and CI APKs and sorts numerically',()=>{
 const rows=[release('2.0.0',['Tarn-2.0.0.apk']),release('android-v2.10.0',['Tarn-2.10.0.apk']),release('android-v2.9.0',['Tarn-2.9.0.apk']),release('desktop-v9.0.0',['Tarn-9.0.0.apk']),release('android-v5.0.0',['Tarn-5.0.0.apk'],true),release('android-v4.0.0',['Tarn-ci-4.0.0.apk'])];
 const valid=rows.map(androidRelease).filter(Boolean).sort((a,b)=>androidVersionCompare(b.tag,a.tag));
 assert.equal(valid.length,3);assert.equal(selectApk(valid[0]).name,'Tarn-2.10.0.apk');
});
test('desktop and LG select matching platform assets only',()=>{
 const rows=[release('2.0.0',['Tarn-2.0.0.apk']),release('desktop-v0.2.0-dev.3',['Tarn-Desktop-0.2.0-dev.3-win-x64.exe','SHA256SUMS.txt'],true),release('desktop-v0.3.0',['Tarn-Desktop-0.3.0-win-x64.exe']),release('webos-v0.6.1',['dev.tarn.webos.dev_0.6.1_all.ipk']),release('webos-v0.7.0',['dev.tarn.webos.dev_0.7.0_all.ipk'],true)];
 assert.equal(desktopRows(rows).length,1);assert.equal(desktopRows(rows)[0].version,'0.2.0-dev.3');assert.equal(webosRows(rows).length,1);assert.equal(webosRows(rows)[0].version,'0.6.1');
});

test('roadmap uses the published statistics snapshot when GitHub API is unavailable', async (t) => {
  const priorCaches = globalThis.caches;
  const pending = [];
  const snapshot = { stars: 42, releases: 19, downloads: 12345, at: Date.now() + 1000 };
  globalThis.caches = { default: { match: async () => undefined, put: async () => {} } };
  t.after(() => { if (priorCaches === undefined) delete globalThis.caches; else globalThis.caches = priorCaches; });
  let requestedSnapshot = false;
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (String(url) === 'https://raw.githubusercontent.com/alexx2k/Tarn/website-stats/roadmap-stats.json') {
      requestedSnapshot = true;
      return Response.json(snapshot);
    }
    return new Response(null, { status: 403 });
  });
  const response = await worker.fetch(new Request('https://tarn.alexbalsillie.com/roadmap'), {}, { waitUntil(p) { pending.push(p); } });
  await Promise.all(pending);
  assert.equal(response.status, 200);
  assert.equal(requestedSnapshot, true);
  const html = await response.text();
  assert.match(html, /12,345/);
  assert.match(html, /Last checked:/);
});
