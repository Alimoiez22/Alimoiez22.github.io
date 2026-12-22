// Builds the static site from src/data.js. Plain HTML, one stylesheet, one small script. Run: npm run build
import fs from 'node:fs';
import { featured, earlier, more, certificates, experience, tools } from './data.js';

const MAIL = 'alimoiezasalamrajputt@gmail.com';
const GITHUB = 'https://github.com/Alimoiez22';
const LINKEDIN = 'https://www.linkedin.com/in/ali-moiez-/';
const CV = 'Ali_Moiez_Data_Engineer_CV.pdf';
const sig = JSON.parse(fs.readFileSync('src/signature.json', 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const byName = Object.fromEntries([...featured, ...earlier].map((p) => [p.name, p]));

const webpSize = (file) => {
  const b = fs.readFileSync(file);
  if (b.toString('latin1', 12, 16) === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (b.toString('latin1', 12, 16) === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  const n = b.readUInt32LE(21);
  return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
};

// ---------- shared pieces ----------
const NAV = [['index.html', 'Highlights'], ['about.html', 'About'], ['skills.html', 'Skills'], ['certificates.html', 'Certificates']];
const nav = (here, up = '') => `<header class="top">
<nav aria-label="Main">${NAV.map(([h, t]) => `<a href="${up}${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a href="${GITHUB}">GitHub</a><a href="${up}${CV}">CV</a></nav>
</header>`;

const SITEMAP = [
  ['data-engineering.html', 'Data Engineering'], ['machine-learning.html', 'Machine Learning'], ['analytics.html', 'Analytics and BI'],
  ['final-year-project.html', 'Final Year Project'], ['skills.html', 'Skills and Tools'], ['certificates.html', 'Certificates'],
  ['about.html#experience', 'Experience'], ['about.html#contact', 'Contact'],
];
const sitemap = (up = '', here = '') => `<nav class="sitemap" aria-label="Site map"><h2>Site Map</h2>
<ul>${SITEMAP.map(([h, t]) => `<li><a href="${up}${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>`;

const footer = (up = '') => `<footer class="end">
${sitemap(up)}
<div class="end-line">
<p>Ali Moiez, Lahore, Pakistan. <a href="mailto:${MAIL}">${MAIL}</a></p>
<p class="links"><a href="${LINKEDIN}">LinkedIn</a><a href="${GITHUB}">GitHub</a><a href="${up}${CV}">CV</a></p>
</div>
<p class="note">The design decisions in AIS Streaming Lakehouse and Vessel-Type Classification were drafted with Claude; I reviewed the first four of the streaming ones one by one and accepted the rest as a batch. The text on this site was drafted with Claude Code, an AI coding assistant, from the linked repositories and my LinkedIn profile. Tool logos are from Simple Icons (CC0) and Devicon (MIT); Power BI, Excel, Tableau, Fabric, Looker Studio, XGBoost, LightGBM, PostGIS and MobilityDB are shown as simple drawn marks, not their official logos.</p>
</footer>`;

const viewer = `<dialog id="viewer" aria-label="Picture viewer">
<img src="" alt="">
<p></p>
<div><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><button type="button" data-close>Close</button></div>
</dialog>`;

const tool = (k, up = '') => {
  const t = tools[k];
  return t ? `<li class="tool"><img src="${up}assets/tools/${t[1]}.svg" alt="" width="40" height="40" loading="lazy"><span>${esc(t[0])}</span></li>` : '';
};
const toolRow = (keys, up = '') => `<ul class="tool-row">${keys.map((k) => tool(k, up)).join('')}</ul>`;

const picture = (p, eager) => {
  const src = (k) => `assets/work/${k}.webp`;
  const [w, h] = webpSize(src(p.images[0][0]));
  return `<div class="shot ${p.fit || 'chart'}">${p.images.map(([k, c], i) => `<a href="${src(k)}" data-group="${esc(p.name)}" data-caption="${esc(c)}"${i ? ` class="extra" aria-label="${esc(p.name)}: ${esc(c)}"` : ''}>${i === 0 ? `<img src="${src(k)}" width="${w}" height="${h}" alt="${esc(p.name)}: ${esc(c)}" loading="${eager ? 'eager' : 'lazy'}">` : esc(c)}</a>`).join('')}${p.images.length > 1 ? `<span class="count">${p.images.length} pictures</span>` : ''}</div>`;
};

const buttons = (links) => links.length ? `<p class="buttons">${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</p>` : '';

const projectCard = (p, i) => `<article class="project reveal">
${picture(p, i === 0)}
<div class="project-text">
${p.label ? `<p class="kicker">${esc(p.label)}</p>` : ''}
<h3>${esc(p.name)}</h3>
<p>${esc(p.text)}</p>
${p.toolKeys ? toolRow(p.toolKeys) : `<p class="tools">${esc(p.tools || '')}</p>`}
${buttons(p.links || [])}
</div>
</article>`;

const earlierCard = (p) => projectCard({ ...p, links: [['Code', `${GITHUB}/${p.repo}`], ...(p.report ? [['Report', `${GITHUB}/${p.repo}/blob/HEAD/report/Project_Report.pdf`]] : [])] });

const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%23000'/%3E%3Cpath d='M8 23L14 9l6 14M10.5 18h7M21 23V11l3 6 3-6v12' fill='none' stroke='%2338bdf8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
const FONT = 'https://fonts.googleapis.com/css2?family=Raleway:wght@200;300;400;600&amp;display=swap';

const page = ({ file, title, desc, body, here, up = '', home = false, pics = false }) => fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://alimoiez22.github.io/assets/logos/photo.jpg">
<meta name="theme-color" content="#000000">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONT}">
<link rel="icon" href="${ICON}">
<link rel="stylesheet" href="${up}style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body${home ? ' class="home"' : ''}>
<a class="skip" href="#main">Skip to content</a>
${nav(here, up)}
<main id="main">
${body}
</main>
${footer(up)}
${pics ? viewer : ''}
<script src="${up}assets/js/site.js" defer></script>
</body>
</html>
`);

// ---------- home ----------
const [x1, y1, x2, y2] = [sig.bb.x1 - 8, sig.bb.y1 - 8, sig.bb.x2 + 8, sig.bb.y2 + 8];
const signature = `<svg class="signature" viewBox="${x1.toFixed(0)} ${y1.toFixed(0)} ${(x2 - x1).toFixed(0)} ${(y2 - y1).toFixed(0)}" role="img" aria-label="Ali Moiez, signature"><path pathLength="1" d="${sig.d}"/></svg>`;

const highlight = ['AIS Mobility Data Warehouse', 'Sentinel-AQ', 'RoomSentinel'].map((n) => byName[n]);
page({
  file: 'index.html', here: 'index.html', home: true, pics: true,
  title: 'Ali Moiez, Data Engineer',
  desc: 'Ali Moiez is a data engineer in Lahore who builds data pipelines and warehouses and tests that their numbers are right.',
  body: `<section class="intro">
${signature}
<div class="name">
<h1>Ali Moiez.</h1>
<p>Data Engineer<br>Pipelines, warehouses and analytics</p>
</div>
${sitemap()}
</section>
<section class="band">
<h2 class="section-title reveal">Highlights</h2>
<div class="projects">${highlight.map((p, i) => projectCard({ ...p, label: p.area }, i + 1)).join('')}</div>
<p class="more reveal"><a class="pill" href="data-engineering.html">Data Engineering</a><a class="pill" href="machine-learning.html">Machine Learning</a><a class="pill" href="analytics.html">Analytics and BI</a></p>
</section>
<section class="band about-strip reveal">
<img class="portrait" src="assets/logos/photo.jpg" width="200" height="200" alt="Ali Moiez" loading="lazy">
<div>
<h2>I build data pipelines and test that they are right.</h2>
<p>I trained in cloud data engineering at NETSOL Technologies in Lahore from September to December 2026. I am open to data engineering roles in Pakistan, abroad or remote.</p>
<!-- PLACEHOLDER FOR ALI: one or two sentences on why data engineering, in your own words. -->
<p class="buttons"><a class="primary" href="${LINKEDIN}">Connect with me on LinkedIn</a><a href="about.html">About me</a><a href="mailto:${MAIL}">Email me</a></p>
</div>
</section>`,
});

// ---------- about ----------
const doing = [
  ['Data Engineering', 'I build batch and streaming pipelines, warehouses and star schemas, and I check that the numbers they publish are right.', 'data-engineering.html', ['spark', 'kafka', 'airflow', 'bigquery', 'postgres', 'docker']],
  ['Analytics and BI', 'I turn data into Power BI, Tableau and Excel reports that people can use, and write the DAX and SQL behind them.', 'analytics.html', ['powerbi', 'dax', 'tableau', 'excel', 'lookerstudio', 'sql']],
  ['Machine Learning', 'I forecast and classify with Python, and I compare every model with a simple baseline before I trust it.', 'machine-learning.html', ['python', 'sklearn', 'xgboost', 'lightgbm', 'mlflow', 'fastapi']],
];
const logo = (k) => k ? `<img class="logo" src="assets/logos/${k}.jpg" width="56" height="56" alt="" loading="lazy">` : '<span class="logo logo-none" aria-hidden="true"></span>';
page({
  file: 'about.html', here: 'about.html',
  title: 'About Ali Moiez',
  desc: 'What I do, where I have worked and studied, and how to get in touch.',
  body: `<section class="page-head">
<img class="portrait big" src="assets/logos/photo.jpg" width="200" height="200" alt="Ali Moiez">
<div>
<h1>About</h1>
<p class="lead">I am a data engineer in Lahore. I trained in cloud data engineering at NETSOL Technologies from September to December 2026, and I finished a BS in Computer Science at the Islamia University of Bahawalpur in 2026.</p>
<!-- PLACEHOLDER FOR ALI: a short paragraph about you in your own words. -->
<p class="buttons"><a href="${CV}">Download CV</a><a href="mailto:${MAIL}">Email me</a><a href="${LINKEDIN}">LinkedIn</a></p>
</div>
</section>
<section class="band">
${doing.map(([t, d, h, k]) => `<article class="doing reveal">
<div><h2>${t}</h2><p>${d}</p><p class="buttons"><a href="${h}">Projects</a></p></div>
<ul class="logo-cluster">${k.map((x) => `<li><img src="assets/tools/${tools[x][1]}.svg" alt="${esc(tools[x][0])}" title="${esc(tools[x][0])}" width="64" height="64" loading="lazy"></li>`).join('')}</ul>
</article>`).join('')}
</section>
<section class="band" id="experience">
<h2 class="section-title reveal">Experience and education</h2>
<ol class="timeline">${experience.map(([k, t, place, dates, text]) => `<li class="reveal">${logo(k)}<div><p class="dates">${dates}</p><h3>${t}</h3><p class="place">${place}</p>${text ? `<p>${text}</p>` : ''}</div></li>`).join('')}</ol>
</section>
<section class="band contact reveal" id="contact">
<h2 class="section-title">Get in touch</h2>
<p class="contact-line">I am open to data engineering roles and happy to talk about data pipelines, warehouses or any of my projects. The quickest way to reach me is LinkedIn.</p>
<p class="buttons"><a class="primary" href="${LINKEDIN}">Connect with me on LinkedIn</a></p>
<p class="contact-or">or email</p>
<a class="mail" href="mailto:${MAIL}">${MAIL}</a>
<p class="buttons"><a href="${GITHUB}">GitHub</a><a href="${CV}">CV</a></p>
</section>`,
});

// ---------- skills ----------
const groups = [
  ['Data engineering', 'Pipelines, streaming and storage formats', ['python', 'sql', 'spark', 'delta', 'kafka', 'flink', 'airflow', 'docker']],
  ['Cloud', 'Google Cloud at NETSOL, Microsoft Fabric on RoomSentinel', ['gcp', 'bigquery', 'dataflow', 'pubsub', 'fabric']],
  ['Databases', 'Relational, spatial and analytical', ['postgres', 'postgis', 'mobilitydb', 'duckdb', 'sqlserver']],
  ['Analytics and BI', 'Reports, dashboards and the measures behind them', ['powerbi', 'dax', 'tableau', 'lookerstudio', 'excel']],
  ['Machine learning', 'Forecasting, classification and experiment tracking', ['pandas', 'numpy', 'sklearn', 'xgboost', 'lightgbm', 'mlflow', 'matplotlib']],
  ['Engineering', 'Serving, testing and version control', ['fastapi', 'pytest', 'git', 'github', 'actions', 'jupyter', 'claude']],
];
page({
  file: 'skills.html', here: 'skills.html',
  title: 'Skills and tools, Ali Moiez',
  desc: 'The languages, cloud services, databases and tools Ali Moiez uses, grouped by kind of work.',
  body: `<section class="page-head plain"><div><h1>Skills and Tools</h1><p class="lead">The tools I have used in my projects, at work and in training.</p></div></section>
<section class="band">${groups.map(([t, d, k]) => `<div class="skill-group reveal"><div><h2>${t}</h2><p>${d}</p></div><ul class="tool-grid">${k.map((x) => tool(x)).join('')}</ul></div>`).join('')}
<div class="skill-group reveal"><div><h2>Methods</h2><p>What I do with them</p></div><p class="methods">ETL and ELT, batch and streaming pipelines, star schemas, data quality checks, time-series evaluation, spatial indexing, DAX modelling</p></div>
</section>`,
});

// ---------- project sub-sites ----------
const area = (file, title, lead, names, extras = '') => page({
  file, here: file, pics: true,
  title: `${title}, Ali Moiez`, desc: lead,
  body: `<section class="page-head plain"><div><p class="kicker">Projects</p><h1>${title}</h1><p class="lead">${lead}</p></div></section>
<section class="band"><div class="projects">${names.map((n, i) => (byName[n].repo ? earlierCard(byName[n]) : projectCard(byName[n], i))).join('')}</div>${extras}</section>`,
});
const list = (rows) => `<ul class="index reveal">${rows.map(([n, d, u]) => `<li><a href="${u}">${n}</a><span>${d}</span></li>`).join('')}</ul>`;

area('data-engineering.html', 'Data Engineering', 'Warehouses, batch and streaming pipelines, and the checks that show their output is right.',
  ['AIS Mobility Data Warehouse', 'Sentinel-AQ', 'AIS Streaming Lakehouse'],
  `<h2 class="section-title reveal">Open source</h2>${list(more.filter((m) => m[0].startsWith('PyMEOS')))}`);
area('machine-learning.html', 'Machine Learning', 'Forecasting and classification, each compared with a simple baseline, with the cases where the model did not help.',
  ['Lahore PM2.5 Forecasting', 'Lahore Smog Attribution', 'Retail Sales Forecasting', 'Vessel-Type Classification', 'Financial Risk Assessment', 'Predictive Sales Forecasting', 'Sentiment Analysis']);
area('analytics.html', 'Analytics and BI', 'Power BI, Tableau and Excel reports, and the analysis behind them.',
  ['RoomSentinel', 'Customer Segmentation', 'Supply Chain Optimization', 'Sales Dashboard in Excel'],
  `<h2 class="section-title reveal">More</h2>${list(more.filter((m) => !m[0].startsWith('PyMEOS')))}`);

// ---------- final year project ----------
const fyp = byName['Retail Sales Forecasting'];
page({
  file: 'final-year-project.html', here: 'final-year-project.html', pics: true,
  title: 'Final Year Project: Retail Sales Forecasting and Inventory Health, Ali Moiez',
  desc: 'Ali Moiez’s final-year project at the Islamia University of Bahawalpur: demand forecasts for every store and product, and stock warnings.',
  body: `<section class="page-head plain"><div><p class="kicker">Final Year Project, BS Computer Science, 2022 to 2026</p><h1>Retail Sales Forecasting and Inventory Health</h1>
<p class="lead">A system that forecasts daily demand for every store and product, and warns which items are close to running out. Supervised by Dr. Omer Ajmal at the Islamia University of Bahawalpur.</p>
<p class="buttons"><a href="${GITHUB}/retail-forecasting-inventory-health">Code</a><a href="${GITHUB}/retail-forecasting-inventory-health/blob/HEAD/report/Project_Report.pdf">Report</a></p></div></section>
<section class="band">
<div class="stats reveal"><div><strong>11.28%</strong><span>XGBoost forecast error (MAPE)</span></div><div><strong>17.42%</strong><span>error of a 28-day average</span></div><div><strong>76,000</strong><span>generated daily rows, 5 stores and 20 products</span></div></div>
<p class="lead center reveal">These results, the code and the report are from the December 2026 version, which I rebuilt with an AI assistant’s help and tested on generated data.</p>
<div class="projects">${projectCard({ ...fyp, text: 'Shops lose sales when fast sellers run out and tie up money in slow ones. This system checks and cleans the sales file, builds a star schema for Power BI, trains an XGBoost model tracked in MLflow, and serves forecasts with a range through a FastAPI service and a web dashboard.', links: [] }, 0)}</div>
<div class="dashboard">
<h2 class="section-title reveal">The RetailIQ dashboard</h2>
<p class="lead center reveal">The dashboard from the version in my final documentation, May 2026. It ran on a public Kaggle dataset, so the figures on these screens, including forecast accuracy, cannot be compared with the results above. Its code is not in the linked repository. Click a picture to see it full size.</p>
<ul class="gallery">${[['fypdash-1', 'Executive dashboard: sales, stock cover, sell-through and risk for 100 store and product pairs'], ['fypdash-2', 'Inventory health: stock cover and stockout risk for each store and product'], ['fypdash-3', 'Sales trends: weekly units sold and demand'], ['fypdash-4', 'Categories: demand by category and price against inventory'], ['fypdash-5', 'Pipeline controls: run the ETL, model training and inventory steps from the dashboard'], ['fypdash-6', 'API documentation generated by FastAPI']].map(([k, c]) => { const [w, h] = webpSize(`assets/work/${k}.webp`); return `<li class="reveal"><a href="assets/work/${k}.webp" data-group="RetailIQ dashboard" data-caption="${esc(c)}"><img src="assets/work/${k}.webp" width="${w}" height="${h}" alt="RetailIQ dashboard: ${esc(c)}" loading="lazy"></a><p>${esc(c)}</p></li>`; }).join('')}</ul>
</div>
<div class="steps reveal">
<h2 class="section-title">How it works</h2>
<ol class="flow"><li>Sales file</li><li>Validate and clean</li><li>Star schema</li><li>Stock cover and risk</li><li>XGBoost and baselines</li><li>FastAPI and dashboard</li></ol>
</div>
</section>`,
});

// ---------- certificates ----------
page({
  file: 'certificates.html', here: 'certificates.html', pics: true,
  title: 'Certificates, Ali Moiez',
  desc: 'Certificates Ali Moiez has earned from Google, Coursera, LinkedIn Learning, Codecademy, Forage and HP LIFE, with links to check them.',
  body: `<section class="page-head plain"><div><h1>Certificates</h1><p class="lead">${certificates.length} certificates, most with a link to check them on the issuer’s site. The two from HP LIFE open as pictures.</p></div></section>
<section class="band"><ul class="certs">${certificates.map(([k, issuer, name, date, url, image]) => `<li class="reveal">${logo(k)}<div><h3><a href="${url}"${image ? ` data-group="Certificates" data-caption="${esc(name)}"` : ''}>${esc(name)}</a></h3><p>${esc(issuer)}, ${date}</p></div></li>`).join('')}</ul>
<!-- PLACEHOLDER FOR ALI: add new certificates in src/data.js, with a picture in assets/work/ if there is no link to check. -->
</section>`,
});

// ---------- case studies ----------
for (const f of fs.readdirSync('src/cases')) {
  const main = fs.readFileSync(`src/cases/${f}`, 'utf8')
    .replace(/class="button button-solid"/g, 'class="case-button"').replace(/\.\.\/#projects/g, '../data-engineering.html')
    .replace(/^<main id="main">\n?/, '').replace(/<\/main>\s*$/, '');
  const lead = main.match(/<p class="lead">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, '');
  const name = { 'sentinel-aq': 'Sentinel-AQ', 'ais-mobility-warehouse': 'AIS Mobility Data Warehouse', 'lahore-pm25-mlops': 'Lahore PM2.5 Forecasting', 'lahore-smog-attribution': 'Lahore Smog Attribution' }[f.replace('.html', '')];
  page({ file: `work/${f}`, here: '', up: '../', title: `${name}, Ali Moiez`, desc: lead, body: main });
}
console.log('built', fs.readdirSync('.').filter((f) => f.endsWith('.html')).join(' '));
