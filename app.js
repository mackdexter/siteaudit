const $ = id => document.getElementById(id);
// [Region, Dealer Manager, TCA Company] from the Service TCA list dated 28-Dec-26
let master = [["EAST","Aditya Kumar","3B CORPORATES"],["NORTH","Durgesh Kumar","AETOM ENGINEERING TECH PVT LTD"],["West-2","KEVAL MEHTA","AGNI ENGINEERS"],["West-2","KEVAL MEHTA","BOILER HOUSE CORPORATION"],["West-2","KEVAL MEHTA","C&H SERVICES"],["SOUTH","ARYA DEOGHARIA","CINZAC SALES & SERVICES PVT LTD"],["West-1","KISHORE ZAGADE","CYGNUS SALES & SERVICES"],["SOUTH","ARYA DEOGHARIA","ECOMAX PROCESS ENGINEERS INDIA PVT. LTD."],["West-1","KISHORE ZAGADE","ENERGY CORPORATES"],["NORTH","Guru Satsangi","ENERSAVE SYSTEMS"],["NORTH","Guru Satsangi","EXPLORE WATEK SYSTEMS (DELHI)"],["NORTH","Guru Satsangi","EXPLORE WATEK SYSTEMS (RAJ)"],["NORTH","Durgesh Kumar","FAIR ENERGY SOLUTIONS"],["SOUTH","ARYA DEOGHARIA","GAYATRI TECHNOLOGIES-HYDERABAD"],["SOUTH","ARYA DEOGHARIA","GAYATRI TECHNOLOGIES-VIZAG"],["NORTH","Guru Satsangi","GEE ENTERPRISES"],["EAST","Aditya Kumar","GREENERGY SOLUTION PVT LTD"],["NORTH","Durgesh Kumar","HYDROTHERM UTILITIES PVT LTD"],["West-1","KISHORE ZAGADE","KCAL SOLUTIONS"],["West-1","KISHORE ZAGADE","KONARK ENGINEERS"],["SOUTH","ARYA DEOGHARIA","MANIRANJAN MARKETING PVT LTD"],["West-1","KISHORE ZAGADE","MAXITHERM WORKS"],["NORTH","Guru Satsangi","MAXOTHERM ENGINEERS (P) LTD"],["NORTH","Guru Satsangi","MICROMEG ENTERPRISES PVT LTD"],["NORTH","Durgesh Kumar","NIKHIL TECHNOCHEM PVT LTD"],["West-1","KISHORE ZAGADE","PARCHEM INDUSTRIES BOISAR"],["EAST","Aditya Kumar","PERANA CONSULTANTS_OD"],["EAST","Aditya Kumar","PERANA CONSULTANTS_WB"],["West-2","KEVAL MEHTA","PROTHERM ENGINEERS"],["West-2","KEVAL MEHTA","QUICK UTILITY"],["West-2","KEVAL MEHTA","THERMOEDGE SOLUTIONS"],["EAST","Aditya Kumar","RAJ MARKETING"],["EAST","Aditya Kumar","RAKMAX_BIHAR"],["NORTH","Guru Satsangi","ROYAL RADIANCE ENGINEERS"],["West-1","KISHORE ZAGADE","RPC ENGINEERS"],["SOUTH","ARYA DEOGHARIA","SAI SUDEEKSHA ENGINEERS-HYD"],["SOUTH","ARYA DEOGHARIA","SAI SUDEEKSHA VJA"],["NORTH","Durgesh Kumar","SAVCON THERMAL ENGINEERS (INDIA) PVT LTD"],["EAST","Aditya Kumar","SCS STEAM & CONTROL_JHARKHAND"],["EAST","Aditya Kumar","SCS STEAM & CONTROL_WB"],["SOUTH","ARYA DEOGHARIA","SERVVOMAX ENGINEERS"],["West-1","KISHORE ZAGADE","SHARDA ENTERPRISES"],["West-2","KEVAL MEHTA","SHREE SHIVAM ENTERPRISES"],["NORTH","Guru Satsangi","SUNMAX BOILER ENGINEERS PRIVATE LIMITED"],["NORTH","Guru Satsangi","SYNERGY ASSOCIATES"],["SOUTH","ARYA DEOGHARIA","TAURUS ENGINEERS-BANGLORE"],["SOUTH","ARYA DEOGHARIA","TAURUS ENGINEERS-MYSORE"],["EAST","Aditya Kumar","FUTURE TECHNIQUES PVT. LTD"],["NORTH","Guru Satsangi","TECHNOCHEM ENGINEERS (PK)"],["NORTH","Guru Satsangi","TECHNOCHEM ENGINEERS (YMR)"],["NORTH","Durgesh Kumar","THERMKARE ENGINEERS"],["NORTH","Durgesh Kumar","THERMODYNAMIC SERVICES"],["West-1","KISHORE ZAGADE","THERMOVISION ENTERPRISES"],["NORTH","Durgesh Kumar","TRIVIUM POWER ENGINEERS (P) LTD."],["West-1","KISHORE ZAGADE","UNITHERM ENGG. SERVICES"],["SOUTH","ARYA DEOGHARIA","UNIWAY ENGINEERS PVT LTD"],["West-1","KISHORE ZAGADE","VEDA ENGINEERS"],["SOUTH","ARYA DEOGHARIA","VISION ENGINEERING (MADRAS) PVT LTD."],["West-1","KISHORE ZAGADE","NEXTHERM ENGINEERING SOLUTION"],["SOUTH","ARYA DEOGHARIA","PRODUCTIVITY SOLUTIONS PVT LTD"],["SOUTH","ARYA DEOGHARIA","TAURUS ENGINEERS- HUBLI"]];
const FILTERS = {region:'Region', dm:'Dealer Manager (DM)', tca:'TCA Company Name', month:'Month', site:'Site / customer', unit:'Unit', stage:'Stage', sev:'Severity'};
const DETAILS = ['Site / Customer Name','Unit Details','Date of Audit','Dealer Manager Name','Dealer Manager Email ID','TCA Name','TCA Service Engineer Name','TCA Service Engineer Licence Number','TCA Service Engineer Email ID'];
const SEV = {H:'High', M:'Medium', L:'Low'};
let rows = [], charts = {};

const txt = v => v instanceof Date ? v.toLocaleDateString('en-GB') : String(v ?? '').trim();
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const clean = v => txt(v).replace(/\s+/g,' ');
const key = v => clean(v).toUpperCase();
// Older files still use the short name
const fullDm = v => key(v) === 'DURGESH' ? 'Durgesh Kumar' : v;
// "WEST 1", "West1" and "West-1" are the same region
const regionName = v => v.replace(/^west[\s-]*([12])$/i, 'West-$1');
function parseMaster(grid){
  const h = grid.findIndex(r => r.some(c => key(c) === 'TCA COMPANY NAME'));
  if (h < 0) return [];
  const names = grid[h].map(key);
  const [a, b, c] = ['REGION','DM NAME','TCA COMPANY NAME'].map(n => names.indexOf(n));
  return grid.slice(h + 1).map(r => [regionName(clean(r[a])), fullDm(clean(r[b])), clean(r[c])]).filter(x => x.every(Boolean));
}

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
// Accepts 2026-12-23 or 23/12/2026
function monthOf(d){
  const iso = d.match(/^(\d{4})[-\/](\d{1,2})/), dmy = d.match(/^\d{1,2}[-\/.](\d{1,2})[-\/.](\d{4})/);
  const [y, m] = iso ? [iso[1], iso[2]] : dmy ? [dmy[2], dmy[1]] : [];
  return MONTHS[m - 1] ? MONTHS[m - 1] + ' ' + y : 'Not given';
}
const monthNo = v => { const [m, y] = v.split(' '); return Number(y) * 12 + MONTHS.indexOf(m) || 0; };

// Reads one report sheet: label/value details on top, then the checklist table.
function parseSheet(grid, source){
  const head = grid.findIndex(r => r.some(c => /points to check/i.test(txt(c))));
  if (head < 0) return [];
  const meta = {};
  grid.slice(0, head).forEach(r => { if (txt(r[0])) meta[txt(r[0]).toLowerCase()] = txt(r[1]); });
  const names = grid[head].map(c => txt(c).toLowerCase());
  const col = n => names.findIndex(x => x.startsWith(n));
  const i = {stage:col('stage'), point:col('points'), weight:col('weightage'), sev:col('severity'), ans:col('yes'), score:col('score'), remark:col('remarks')};
  const out = [];
  for (const r of grid.slice(head + 1)){
    const point = txt(r[i.point]);
    if (!point) break; // the blank row ends the checklist
    const ans = txt(r[i.ans]).toUpperCase();
    const sev = txt(r[i.sev]).toUpperCase();
    out.push({
      audit: meta['audit id'] || source, rawRegion: meta['region'] || 'Not given', rawDm: meta['dealer manager name'] || 'Not given', rawTca: meta['tca name'] || 'Not given',
      site: meta['site / customer name'] || 'Not given', unit: meta['unit details'] || 'Not given',
      month: monthOf(meta['date of audit'] || ''), details: DETAILS.map(d => meta[d.toLowerCase()] || ''), stage: txt(r[i.stage]), sev: SEV[sev] || sev || 'Not given',
      point, ans, weight: Number(r[i.weight]) || 0, score: Number(r[i.score]) || 0, remark: txt(r[i.remark])
    });
  }
  return out;
}

const baseMaster = master, saved = new Map(); // file name -> File
let canStore = true, queue = Promise.resolve();

// Keeps uploaded files in this browser (IndexedDB); falls back to this session only
function store(mode, work){
  return new Promise((ok, fail) => {
    const open = indexedDB.open('siteAuditDashboard', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('files');
    open.onerror = () => fail(open.error);
    open.onsuccess = () => {
      const db = open.result, tx = db.transaction('files', mode), req = work(tx.objectStore('files'));
      tx.oncomplete = () => { db.close(); ok(req.result); };
      tx.onerror = tx.onabort = () => { db.close(); fail(tx.error); };
    };
  });
}
const persist = work => store('readwrite', work).catch(() => { canStore = false; });
const refresh = () => queue = queue.then(rebuild);

$('file').addEventListener('change', async e => {
  const files = [...e.target.files];
  e.target.value = '';
  for (const f of files){ saved.set(f.name, f); await persist(t => t.put(f, f.name)); }
  refresh();
});
$('saved').addEventListener('click', async e => {
  const name = e.target.dataset.name;
  if (name === undefined) return;
  saved.delete(name);
  await persist(t => t.delete(name));
  refresh();
});

async function rebuild(){
  const byAudit = new Map(), skipped = [], kind = new Map();
  master = baseMaster;
  // TCA lists are read in the order they were last changed, so the newest one wins
  for (const f of [...saved.values()].sort((a, b) => a.lastModified - b.lastModified)){
    try {
      const wb = XLSX.read(await f.arrayBuffer(), {cellDates:true});
      let found = false;
      wb.SheetNames.forEach(n => {
        const grid = XLSX.utils.sheet_to_json(wb.Sheets[n], {header:1, defval:'', blankrows:true});
        const list = parseMaster(grid);
        if (list.length){ master = list; found = true; kind.set(f.name, 'TCA list'); return; }
        const got = parseSheet(grid, f.name);
        if (got.length){ byAudit.set(got[0].audit, got); found = true; kind.set(f.name, 'Audit report'); } // same Audit ID counts once
      });
      if (!found) skipped.push(f.name + ' (no "Points to Check" table)');
    } catch (err) {
      const why = typeof XLSX === 'undefined' ? 'the Excel library did not load; check that the vendor folder was deployed'
        : /password|encrypt/i.test(err.message) ? 'the file is password-protected or encrypted; save an unprotected copy'
        : err.message;
      console.error(f.name, err);
      skipped.push(f.name + ' (could not be read: ' + why + ')');
    }
  }
  rows = [...byAudit.values()].flat();
  // Match each audit to the TCA list so region and DM spellings stay consistent
  rows.forEach(r => {
    const x = master.find(m => key(m[2]) === key(r.rawTca));
    const known = master.find(m => key(m[0]) === key(regionName(clean(r.rawRegion))));
    r.region = x ? x[0] : known ? known[0] : regionName(clean(r.rawRegion));
    r.dm = x ? x[1] : (master.find(m => key(m[1]) === key(fullDm(r.rawDm))) || [])[1] || fullDm(r.rawDm);
    r.tca = x ? x[2] : r.rawTca;
  });
  $('msg').textContent = skipped.length ? 'Skipped: ' + skipped.join(', ') : '';
  $('dash').hidden = !rows.length;
  $('empty').hidden = !!rows.length;
  $('store').textContent = canStore ? 'Saved in this browser on this computer.' : 'This browser view cannot save files. They will be lost when the page closes.';
  $('saved').innerHTML = [...saved.keys()].map(n =>
    `<div class="file"><div>${esc(n)}<small>${kind.get(n) || 'Not recognised'}</small></div><button type="button" data-name="${esc(n)}">Remove</button></div>`).join('') || '<p>No files yet. Use Choose Files to add some.</p>';
  buildFilters();
  if (rows.length) render();
}

// Load the files saved last time
store('readonly', t => t.getAll())
  .then(files => files.forEach(f => saved.set(f.name, f)))
  .catch(() => { canStore = false; })
  .then(refresh);

const CHAIN = ['region','dm','tca'];
function buildFilters(){
  $('filters').innerHTML = Object.entries(FILTERS).map(([k, name]) => `<label>${name}<select data-k="${k}"></select></label>`).join('') +
    '<button class="reset" type="button">Reset filters</button>';
  $('filters').querySelectorAll('select').forEach(sel => sel.onchange = () => { fillFilters(); if (rows.length) render(); });
  $('filters').querySelector('button').onclick = () => { buildFilters(); if (rows.length) render(); };
  fillFilters();
}
// Region narrows DM; Region and DM narrow TCA company
function fillFilters(){
  const all = master.map(([region, dm, tca]) => ({region, dm, tca})).concat(rows);
  const picked = {};
  $('filters').querySelectorAll('select').forEach(sel => {
    const k = sel.dataset.k, level = CHAIN.indexOf(k);
    const pool = level < 0 ? rows : all.filter(r => CHAIN.slice(0, level).every(p => !picked[p] || r[p] === picked[p]));
    const opts = [...new Set(pool.map(r => r[k]))].sort(k === 'month' ? (a, b) => monthNo(a) - monthNo(b) : undefined);
    const value = opts.includes(sel.value) ? sel.value : '';
    sel.innerHTML = '<option value="">All</option>' + opts.map(v => `<option>${esc(v)}</option>`).join('');
    sel.value = picked[k] = value;
  });
}
buildFilters();
$('ans').onchange = () => render();

const sum = (a, k) => a.reduce((t, r) => t + r[k], 0);
// Only YES/NO answers count towards adherence, so N/A or blank points are left out.
const answered = a => a.filter(r => r.ans === 'YES' || r.ans === 'NO');
const pct = a => { const x = answered(a), w = sum(x, 'weight'); return w ? +(sum(x, 'score') / w * 100).toFixed(2) : null; };

// Percent above adherence bars; counts inside the stacked severity bars
const dataLabels = {id:'dataLabels', afterDatasetsDraw(chart){
  const c = chart.ctx, stacked = chart.options.scales.y.stacked;
  c.save();
  c.font = '600 12px "IBM Plex Sans", sans-serif';
  c.textAlign = 'center';
  c.textBaseline = stacked ? 'middle' : 'bottom';
  c.fillStyle = stacked ? '#fff' : getComputedStyle(document.documentElement).getPropertyValue('--ink').trim();
  chart.data.datasets.forEach((set, i) => {
    if (!chart.isDatasetVisible(i)) return;
    chart.getDatasetMeta(i).data.forEach((bar, j) => {
      const v = set.data[j];
      if (v === null || (stacked && !v)) return;
      c.fillText(stacked || set.count ? v : v + '%', bar.x, stacked ? (bar.y + bar.base) / 2 : bar.y - 4);
    });
  });
  c.restore();
}};
function draw(id, type, labels, datasets, scales){
  charts[id]?.destroy();
  const css = getComputedStyle(document.documentElement);
  Chart.defaults.color = css.getPropertyValue('--mute').trim();
  Chart.defaults.borderColor = css.getPropertyValue('--line').trim();
  charts[id] = new Chart($(id), {type, data:{labels, datasets}, plugins:[dataLabels], options:{maintainAspectRatio:false, layout:{padding:{top:20}}, scales, plugins:{legend:{display:datasets.length > 1}}}});
}

function render(){
  const picks = [...$('filters').querySelectorAll('select')].filter(s => s.value);
  const data = rows.filter(r => picks.every(s => r[s.dataset.k] === s.value));
  const fails = data.filter(r => r.ans === 'NO').sort((a, b) => b.weight - a.weight);
  const high = fails.filter(r => r.sev === 'High').length;
  const p = pct(data);
  // Counted from the TCA list, so it includes companies with no audit yet
  const chosen = Object.fromEntries(picks.map(sel => [sel.dataset.k, sel.value]));
  const tcas = new Set(master.filter(([region, dm, tca]) => (!chosen.region || region === chosen.region) && (!chosen.dm || dm === chosen.dm) && (!chosen.tca || tca === chosen.tca)).map(m => m[2])).size;
  $('kpis').innerHTML = [
    ['Total TCAs', tcas],
    ['Audits', new Set(data.map(r => r.audit)).size],
    ['Audit adherence', p === null ? 'n/a' : p + '%'],
    ['Score / weightage', `${sum(answered(data), 'score')} / ${sum(answered(data), 'weight')}`],
    ['Critical Deviation', fails.length, fails.length],
    ['High severity failures', high, high]
  ].map(([l, v, bad]) => `<div class="panel kpi${bad ? ' bad' : ''}"><div class="num">${v}</div><label>${l}</label></div>`).join('');

  // TCA entry status: follows the Region, DM, TCA and Month filters only
  const entered = new Set(rows.filter(r => !chosen.month || r.month === chosen.month).map(r => key(r.tca)));
  const scope = master.filter(([region, dm, tca]) => (!chosen.region || region === chosen.region) && (!chosen.dm || dm === chosen.dm) && (!chosen.tca || tca === chosen.tca));
  const groups = new Map();
  scope.forEach(([region, dm, tca]) => {
    const g = groups.get(region + '|' + dm) || {region, dm, done:[], pending:[]};
    g[entered.has(key(tca)) ? 'done' : 'pending'].push(tca);
    groups.set(region + '|' + dm, g);
  });
  const list2 = [...groups.values()].sort((a, b) => a.region.localeCompare(b.region) || a.dm.localeCompare(b.dm));
  const names = a => a.length ? `<details><summary>${a.length}</summary>${a.map(esc).join('<br>')}</details>` : '0';
  const done = list2.reduce((t, g) => t + g.done.length, 0);
  $('status').innerHTML = '<table><thead><tr><th>Region</th><th>Dealer Manager</th><th>Total TCAs</th><th>Data entered</th><th>Pending</th></tr></thead><tbody>' +
    list2.map(g => `<tr><td>${esc(g.region)}</td><td>${esc(g.dm)}</td><td>${g.done.length + g.pending.length}</td><td>${names(g.done)}</td><td>${names(g.pending)}</td></tr>`).join('') +
    `<tr><th colspan="2">Total</th><th>${scope.length}</th><th>${done}</th><th>${scope.length - done}</th></tr></tbody></table>`;

  [['cRegion','region','#2f6fb5'], ['cStage','stage','#d0782a']].forEach(([id, k, color]) => {
    const keys = [...new Set(data.map(r => r[k]))];
    draw(id, 'bar', keys, [{label:'Adherence %', data:keys.map(v => pct(data.filter(r => r[k] === v))), backgroundColor:color, maxBarThickness:48}], {y:{min:0, max:100}});
    // Region chart gets a second bar, on its own axis, for audits completed
    if (id === 'cRegion') draw(id, 'bar', keys, [
      {label:'Adherence %', yAxisID:'y', data:keys.map(v => pct(data.filter(r => r[k] === v))), backgroundColor:color, maxBarThickness:48},
      {label:'Audits completed', yAxisID:'y1', count:true, data:keys.map(v => new Set(data.filter(r => r[k] === v).map(r => r.audit)).size), backgroundColor:'#7b61c9', maxBarThickness:48}
    ], {y:{min:0, max:100, title:{display:true, text:'Adherence %'}}, y1:{position:'right', beginAtZero:true, grace:'10%', ticks:{precision:0}, grid:{drawOnChartArea:false}, title:{display:true, text:'Audits'}}});
  });
  const sevs = ['High','Medium','Low'];
  draw('cSev', 'bar', sevs, [['Passed','YES','#1f9d75'], ['Failed','NO','#d63a47']].map(([label, a, c]) =>
    ({label, backgroundColor:c, maxBarThickness:48, data:sevs.map(s => data.filter(r => r.sev === s && r.ans === a).length)})),
    {x:{stacked:true}, y:{stacked:true, ticks:{precision:0}}});

  const list = data.filter(r => !$('ans').value || r.ans === $('ans').value).sort((a, b) => (b.ans === 'NO') - (a.ans === 'NO') || b.weight - a.weight);
  const yesNo = a => a === 'YES' ? '<b style="color:#1f9d75">Yes</b>' : a === 'NO' ? '<b style="color:var(--red)">No</b>' : esc(a);
  const cols = ['Audit ID', 'Region', ...DETAILS, 'Stage', 'Checkpoint', 'Yes / No', 'Severity', 'Weight', 'Remarks'];
  $('fails').innerHTML = list.length ? '<table><thead><tr>' + cols.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' +
    list.map(r => `<tr>${[r.audit, r.region, ...r.details, r.stage, r.point].map(v => `<td>${esc(v)}</td>`).join('')}<td>${yesNo(r.ans)}</td>${[r.sev, String(r.weight), r.remark].map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('') +
    '</tbody></table>' : `<p>${data.length ? 'No matching checkpoints' : 'No uploaded audits'} for these filters.</p>`;
}
