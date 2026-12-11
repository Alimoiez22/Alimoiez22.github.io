// Builds the static site: React + Astryx components are rendered to plain HTML, so the page ships no React.
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { PurgeCSS } from 'purgecss';
import { Button } from '@astryxdesign/core/Button';
import { Divider } from '@astryxdesign/core/Divider';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { featured, earlier, more, certificates, experience, skills } from './data.js';

const MAIL = 'alimoiezasalamrajputt@gmail.com';
const GITHUB = 'https://github.com/Alimoiez22';
const LINKEDIN = 'https://www.linkedin.com/in/ali-moiez-/';
const CV = 'Ali_Moiez_Data_Engineer_CV.pdf';

const size = (file) => {
  const b = fs.readFileSync(file);
  if (file.endsWith('.webp')) {
    const k = b.toString('latin1', 12, 16);
    if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    const n = b.readUInt32LE(21);
    return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
  }
  return [100, 100];
};

const Picture = ({ images, group, fit, eager }) => {
  const src = (k) => `assets/work/${k}.webp`;
  const [w, h] = size(src(images[0][0]));
  return (
    <div className={`picture ${fit || 'chart'}`}>
      {images.map(([k, caption], i) => (
        <a key={k} href={src(k)} data-group={group} data-caption={caption} className={i ? 'extra' : undefined} aria-label={i ? `${group}: ${caption}` : undefined}>
          {i === 0 ? <img src={src(k)} width={w} height={h} alt={`${group}: ${caption}`} loading={eager ? 'eager' : 'lazy'} /> : caption}
        </a>
      ))}
    </div>
  );
};

const Links = ({ items, name }) => items.length > 0 && (
  <p className="links">{items.map(([t, u]) => <a key={t} href={u} aria-label={`${t}: ${name}`}>{t}</a>)}</p>
);

const Logo = ({ k, alt }) => k ? <img className="logo" src={`assets/logos/${k}.jpg`} width="100" height="100" alt={alt || ''} loading="lazy" /> : <span className="logo logo-none" aria-hidden="true" />;

const Nav = ({ up = '' }) => (
  <header className="top">
    <a className="wordmark" href={up || '#main'}>Ali Moiez</a>
    <nav aria-label="Sections">
      <a href={`${up}#work`}>Work</a>
      <a href={`${up}#certificates`}>Certificates</a>
      <a href={`${up}#experience`}>Experience</a>
      <a href={`${up}#about`}>About</a>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="end">
    <p>Ali Moiez, Lahore, Pakistan</p>
    <p>The design decisions in AIS Streaming Lakehouse and Vessel-Type Classification were drafted with Claude; I reviewed the first four of the streaming ones one by one and accepted the rest as a batch.</p>
    <p>The text on this site was drafted with Claude Code, an AI coding assistant, from the linked repositories and my LinkedIn profile.</p>
  </footer>
);

const Home = () => (
  <>
    <Nav />
    <main id="main">
      <section className="hero">
        <div>
          <h1>Ali Moiez</h1>
          <p className="role">Data engineer, Lahore</p>
          <p className="claim">I build data pipelines and test that they are right.</p>
          <div className="actions">
            <Button label="See my work" variant="primary" size="lg" href="#work" />
            <Button label="Download CV" variant="secondary" size="lg" href={CV} />
          </div>
        </div>
        <figure className="figure">
          <div id="stage" />
          <figcaption id="read">My ship-data warehouse. Point at a layer.</figcaption>
        </figure>
      </section>

      <section id="work" className="band">
        <h2>Selected work</h2>
        <div className="featured">
          {featured.map((p, i) => (
            <article key={p.name}>
              <Picture images={p.images} group={p.name} fit={p.fit} eager={i < 1} />
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="tools">{p.tools}</p>
              <Links items={p.links} name={p.name} />
            </article>
          ))}
        </div>
      </section>

      <section id="earlier" className="band">
        <h2>First projects, 2025</h2>
        <div className="earlier">
          {earlier.map((p) => (
            <article key={p.name}>
              <Picture images={p.images} group={p.name} />
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <Links name={p.name} items={[['Code', `${GITHUB}/${p.repo}`], ...(p.report ? [['Report', `${GITHUB}/${p.repo}/blob/HEAD/report/Project_Report.pdf`]] : [])]} />
            </article>
          ))}
        </div>
        <ul className="index">
          {more.map(([n, d, u]) => <li key={n}><a href={u}>{n}</a><span>{d}</span></li>)}
        </ul>
      </section>

      <section id="certificates" className="band">
        <h2>Certificates</h2>
        <ul className="certs">
          {certificates.map(([logo, issuer, name, date, url, image]) => (
            <li key={name}>
              <Logo k={logo} />
              <div>
                <a href={url} {...(image ? { 'data-group': 'Certificates', 'data-caption': name } : {})}>{name}</a>
                <p>{issuer}, {date}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="band">
        <h2>Experience and education</h2>
        <ol className="roles">
          {experience.map(([logo, title, place, dates, text]) => (
            <li key={title}>
              <Logo k={logo} />
              <div><h3>{title}</h3><p className="tools">{place}</p>{text && <p>{text}</p>}</div>
              <p className="dates">{dates}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="band about">
        <h2>About</h2>
        <div className="about-grid">
          <div>
            <img className="portrait" src="assets/logos/photo.jpg" width="200" height="200" alt="Ali Moiez" loading="lazy" />
            <p className="big">I work on cloud pipelines and warehouses at NETSOL. I am open to data engineering roles in Pakistan, abroad or remote.</p>
          </div>
          <MetadataList columns="single" label={{ position: 'top' }}>
            {skills.map(([k, v]) => <MetadataListItem key={k} label={k}>{v}</MetadataListItem>)}
          </MetadataList>
        </div>
      </section>

      <section id="contact" className="band contact">
        <h2>Get in touch</h2>
        <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
        <p className="links"><a href={LINKEDIN}>LinkedIn</a><a href={GITHUB}>GitHub</a><a href={CV}>CV</a></p>
      </section>
    </main>
    <Divider />
    <Footer />
    <dialog id="viewer" aria-label="Picture viewer">
      <img src="assets/work/room-1.webp" alt="" loading="lazy" />
      <p></p>
      <div><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><button type="button" data-close>Close</button></div>
    </dialog>
  </>
);

const FONT = 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@200;400;500&display=swap';
const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230B6E8A'/%3E%3Cpath d='M7 24h4V14H7zm7 0h4V8h-4zm7 0h4V18h-4z' fill='white'/%3E%3C/svg%3E";

const page = ({ title, desc, up = '', body, scripts }) => '<!DOCTYPE html>\n' + `<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta name="theme-color" content="#0b0e10">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONT.replace(/&/g, '&amp;')}">
<link rel="icon" href="${ICON}">
<link rel="stylesheet" href="${up}assets/astryx.css">
<link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="page" data-astryx-theme="neutral">
${body}
</div>
${scripts ? `<script src="${up}assets/js/hairline.js" defer></script>\n<script src="${up}assets/js/site.js" defer></script>` : ''}
</body>
</html>
`;

const desc = 'Ali Moiez is a data engineer in Lahore who builds data pipelines and tests that they are right. Projects, certificates, experience and contact.';
fs.writeFileSync('index.html', page({ title: 'Ali Moiez, Data Engineer', desc, body: renderToStaticMarkup(<Home />).replace('<div class="actions">', '<!-- PLACEHOLDER FOR ALI: one or two sentences on why data engineering, and why air quality and ships. -->$&'), scripts: true }));

for (const f of fs.readdirSync('src/cases')) {
  const main = fs.readFileSync(`src/cases/${f}`, 'utf8')
    .replace(/class="button button-solid"/g, 'class="case-button"').replace(/\.\.\/#projects/g, '../#work');
  const lead = main.match(/<p class="lead">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, '');
  const name = { 'sentinel-aq': 'Sentinel-AQ', 'ais-mobility-warehouse': 'AIS Mobility Data Warehouse', 'lahore-pm25-mlops': 'Lahore PM2.5 Forecasting', 'lahore-smog-attribution': 'Lahore Smog Attribution' }[f.replace('.html', '')];
  fs.writeFileSync(`work/${f}`, page({ title: `${name}, Ali Moiez`, desc: lead.replace(/"/g, '&quot;'), up: '../', body: renderToStaticMarkup(<Nav up="../" />) + '\n' + main + renderToStaticMarkup(<Footer />) }));
}

// Keep only the Astryx rules these pages use.
const A = 'node_modules/@astryxdesign/';
(async () => {
  const css = [`${A}core/dist/reset.css`, `${A}core/dist/astryx.css`, `${A}theme-neutral/dist/theme.css`].filter((f) => fs.existsSync(f));
  const out = await new PurgeCSS().purge({ content: ['index.html', 'work/*.html'], css, variables: true });
  fs.writeFileSync('assets/astryx.css', '/*! Astryx, MIT License, Copyright (c) Meta Platforms, Inc. Only the rules this site uses. */\n' + out.map((r) => r.css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*\n+/g, '\n')).join('\n'));
  console.log('built', fs.statSync('index.html').size, 'astryx.css', fs.statSync('assets/astryx.css').size);
})();
