import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import * as esbuild from 'esbuild';
import * as C from './content.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), out = root;
const sizes = JSON.parse(fs.readFileSync(path.join(root, 'tools/sizes.json')));
const x = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const img = (n, alt = '', a = 'loading="lazy"') => `<img src="assets/img/${n}.webp" width="${sizes[n][0]}" height="${sizes[n][1]}" alt="${x(alt)}" ${a}>`;
const brand = f => fs.readFileSync(path.join(root, 'brand', f + '.svg'), 'utf8').trim();
const logo = brand('logo-color').replaceAll('#14171A', 'currentColor').replace('<svg', '<svg class="logo"');
const giant = brand('wordmark-reverse').replace('role="img" aria-label="Zeenni Steel"', 'aria-hidden="true" class="giant"');
const pieces = JSON.parse(fs.readFileSync(path.join(root, 'tools/emblem.json')));
const emblem = c => `<svg class="${c}" viewBox="0 0 360 360" aria-hidden="true">${pieces.map(d => `<path d="${d}"/>`).join('')}</svg>`;
const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const btn = (href, t, c = '', a = '') => `<a class="btn ${c}" href="${href}" ${a}><span>${t}</span>${arrow}</a>`;
const nav = [['index.html', 'Home'], ['about.html', 'About Us'], ['products.html', 'Products'], ['media.html', 'Media'], ['careers.html', 'Careers'], ['contact.html', 'Contact Us']];
const SITE = 'https://cha722.github.io/zeenni-steel/'; // change when the site moves to its own domain
const PDF = 'assets/zeenni-steel-company-profile.pdf';
const c = C.company, hp = '<div class="hp" aria-hidden="true"><label>Leave empty<input name="honeypot" tabindex="-1" autocomplete="off"></label></div>';
// small cross-section drawings, one per category
const sec = { 'Flat Products': 'M6 30c0-13 11-22 24-22s24 9 24 22-11 22-24 22S6 43 6 30zm13 0c0 6 5 11 11 11s11-5 11-11-5-11-11-11-11 5-11 11zM30 52h26', 'Long Products': 'M8 8h44v44H8zM16 16h28v28H16z', 'Roofing & Structural Systems': 'M2 42h10l6-22h10l6 22h10l6-22h8', 'Solar Mounting Systems': 'M4 48h12V14h28v34h12', 'Construction Steel': 'M10 50L50 10M14 38l8 8M22 30l8 8M30 22l8 8M38 14l8 8', 'Wire & Fasteners': 'M22 8h16M30 8v34l-4 0 4 12 4-12h-4', 'Welding Consumables': 'M52 6L26 32M26 32l-6 8 8-6zM6 52h48M12 52c4-8 14-8 20 0', Sections: 'M8 8h44v8H35v28h17v8H8v-8h17V16H8z', 'Machinery Sales': 'M6 52h48M12 52V20h36v32M20 20V8h20v12M30 28v12M24 40h12' };
const secSvg = k => `<svg class="sec" viewBox="0 0 60 60" aria-hidden="true"><path pathLength="1" d="${sec[k]}"/></svg>`;
const svc = {
  trade: '<g class="t-far"><path d="M120 112h62M120 102h62"/></g><path d="M18 112h62M18 102h62M10 120h180M10 14h180"/><g class="t-hook"><path d="M49 14v46M29 74l20-14 20 14"/><path class="hot" d="M18 78h62"/></g>',
  bend: '<circle cx="104" cy="100" r="12"/><path d="M10 120h180"/><path class="hot" d="M14 82h90"/><path class="hot b-arm" d="M104 82h74"/>',
  drill: '<path d="M10 120h180"/><g class="d-plate"><path class="hot" d="M-40 82h300v20H-40z"/><path d="M14 82v20M26 82v20M64 82v20M76 82v20"/></g><g class="d-bit"><path d="M88 6h24v20H88zM94 26v30l6 10 6-10V26M94 34l12 6M94 44l12 6"/></g>',
  cut: '<path d="M10 120h180"/><path class="hot" d="M10 84h86v18H10z"/><path class="hot c-off" d="M102 84h76v18h-76z"/><g class="c-blade"><g class="c-spin"><circle cx="99" cy="36" r="26"/><circle cx="99" cy="36" r="5"/><path d="M99 10v8M99 54v8M73 36h8M117 36h8M81 18l5 5M112 49l5 5M117 18l-5 5M86 49l-5 5"/></g></g>',
  make: '<path d="M10 120h180"/><path class="hot m1" pathLength="1" d="M24 120V58L100 22l76 36v62"/><path class="m2" pathLength="1" d="M24 58h152M100 22v36M62 40v18M138 40v18M62 58l38-36 38 36"/>',
  cnc: '<path d="M14 14h172v106H14z"/><path class="hot n-path" pathLength="1" id="cnc" d="M50 96V40h34a16 16 0 0 0 32 0h34v56h-34a16 16 0 0 1-32 0z"/><g><path d="M-9 0H9M0-9V9"/><circle r="4" class="fill"/><animateMotion dur="5s" repeatCount="indefinite" calcMode="linear" path="M50 96V40h34a16 16 0 0 0 32 0h34v56h-34a16 16 0 0 1-32 0z"/></g>' };

function page(file, title, desc, main, o = {}) {
  const links = nav.map(([h, t]) => `<a href="${h}"${h === (o.nav || file) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  fs.writeFileSync(path.join(out, file), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${x(desc)}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${x(desc)}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}assets/img/og.jpg"><meta property="og:url" content="${SITE}${file === 'index.html' ? '' : file}"><meta name="twitter:card" content="summary_large_image">${file === 'index.html' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Zeenni Steel', legalName: c.legal, url: SITE, logo: SITE + 'assets/brand/icon-512.png', email: c.email, telephone: c.phones.map(p => p[1]), address: { '@type': 'PostalAddress', streetAddress: 'Main Road, Zeenni Complex', addressLocality: 'Bchamoun', addressCountry: 'LB' }, sameAs: c.social.map(s => s[1]) })}</script>` : ''}
<meta name="theme-color" content="#14171A">
<link rel="icon" href="assets/brand/icon.svg" type="image/svg+xml"><link rel="icon" href="assets/brand/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png"><link rel="manifest" href="assets/site.webmanifest">
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<script>document.documentElement.classList.add('js')${file === 'index.html' ? ";try{if(!sessionStorage.z){sessionStorage.z=1;document.documentElement.classList.add('intro')}}catch(e){}" : ''}</script>
</head>
<body class="${o.cls || ''}">
<a class="skip" href="#main">Skip to content</a>${file === 'index.html' ? `<div class="gate" aria-hidden="true"><i></i><i></i>${emblem('gate-e')}</div>` : ''}
<header class="top"><a class="home" href="index.html" aria-label="Zeenni Steel, home">${logo}</a>
<nav id="nav" aria-label="Main">${links}</nav>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i></i><i></i></button></header>
<main id="main">
${main}
</main>
<footer class="foot"><div class="wrap foot-grid">
<div><h2>Zeenni Steel</h2><p><a href="${c.map}" target="_blank" rel="noopener">${c.address}</a><br>${c.pobox}</p>
<p>${c.phones.map(([t, h]) => `<a href="tel:${h}">${t}</a>`).join('<br>')}<br><a href="mailto:${c.email}">${c.email}</a></p></div>
<div class="foot-links"><p>${nav.slice(1).map(([h, t]) => `<a href="${h}">${t}</a>`).join('<br>')}</p><p>${c.social.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join('<br>')}<br><a href="${PDF}" target="_blank">Company profile (PDF)</a></p></div>
<form class="sub" data-form="subscribe" method="post"><h2>Subscribe</h2><p>Subscribe with your e-mail to get notified about our latest news and announcements.</p>
<div class="sub-row"><label class="vh" for="sub-email">Email</label><input id="sub-email" name="email" type="email" placeholder="Email" autocomplete="email" required><button class="btn red" type="submit"><span>Subscribe</span>${arrow}</button></div>${hp}</form>
</div><div class="wrap">${giant}</div><p class="wrap legal">${x(c.legal)} © ${new Date().getFullYear()}. All Rights Reserved</p></footer>
<dialog id="note" aria-labelledby="note-t"><h2 id="note-t"></h2><p id="note-m"></p><p id="note-a"></p><button class="btn red" type="button" data-close><span>Close</span></button></dialog>
<script type="module" src="assets/app.js"></script>
</body></html>`);
}
const loop = (n, a = '') => `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-loop ${a}>${n}</video>`;
const one = f => `<source src="assets/video/${f}.mp4" type="video/mp4">`, two = f => `<source src="assets/video/${f}-phone.mp4" type="video/mp4" media="(max-width:700px)">` + one(f);
const hero = (title, im, extra = '', clip = '') => `<section class="phero">${img(im, '', 'fetchpriority="high"')}${clip && loop(one(clip))}<i class="shear" aria-hidden="true"></i><div class="wrap"><h1 data-roll>${title}</h1>${extra}</div></section>`;
const contactBand = `<section class="band photo">${img('line', 'Zeenni Steel team working on the processing line')}<div class="wrap"><h2 data-roll>We’d Love to Hear from You</h2><p>We are ready to answer all your questions</p><div class="btns">${btn('contact.html', 'Contact Us', 'red')}${btn(PDF, 'Company profile (PDF)', 'line', 'target="_blank"')}</div></div></section>`;

const WALL = ['worker', 'w-rolls', 'w-load', 'tubes', 's-make', 's-trade', 'w-vest', 'plate', 'press', 'coils', 'w-helmet', 's-cut', 'line', 's-bend', 'w-men', 'w-hands', 's-drill'];
page('index.html', 'Zeenni Steel | More Than Steel, We Build Trust', C.foundation[0], `
<section class="hero" id="hero"><video autoplay muted loop playsinline preload="auto" poster="assets/video/hero.jpg" aria-hidden="true" tabindex="-1"><source src="assets/video/hero-phone.mp4" type="video/mp4" media="(max-width:700px)"><source src="assets/video/hero.mp4" type="video/mp4"></video>
<div class="wrap"><h1><span class="lead">More Than Steel, We Build</span><span class="roll"><b class="on">Trust</b><b>Structure</b><b>Legacy</b></span></h1>
<div class="btns">${btn('products.html', 'Our Products', 'red')}${btn('contact.html', 'Contact Us', 'line')}<a class="more" href="#about">Explore</a></div></div>
<div class="beat" aria-hidden="true"><i></i><i></i><i></i></div><button class="pause" type="button" aria-pressed="false">Pause video</button><i class="shear" aria-hidden="true"></i></section>

<section class="band found" id="about"><div class="wrap"><h2 data-roll>Our Foundation</h2><p class="big" data-words>${C.foundation[0]}</p></div>
<figure class="aerial" data-open>${img('aerial', 'Aerial view of the Zeenni complex in Bchamoun, Lebanon')}</figure>
<div class="wrap two"><p>${C.foundation[1]}</p><p>${C.foundation[2]}</p></div>
<dl class="wrap nums">${[[C.catalogue.reduce((n, a) => n + a[2].length, 0), 'Products'], [C.catalogue.length, 'Product categories'], [C.services.length, 'Services'], [C.partners.length, 'Partners']].map(([n, t]) => `<div><dt>${t}</dt><dd data-n>${n}</dd></div>`).join('')}</dl></section>

<section class="wall"><div class="wall-g" aria-hidden="true">${[0, 1, 2, 3, 4].map(k => `<div>${Array.from({ length: 7 }, (_, j) => `<figure>${img(WALL[(j * 5 + k) % WALL.length])}</figure>`).join('')}</div>`).join('')}</div>
<div class="wrap"><h2 data-roll>The People Behind The Steel</h2>${btn('careers.html', 'Careers', 'red')}</div></section>

<section class="values" id="values"><div class="stage"><canvas aria-hidden="true"></canvas>${emblem('flat')}
<div class="wrap"><h2>Our Values</h2><ul>${C.values.map(([t, d], i) => `<li${i ? '' : ' class="on"'}><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul><div class="ticks" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div></div></section>

<section class="band serv" id="service"><div class="wrap"><h2 data-roll>Our Services</h2></div><div class="acc">${C.services.map(([k, t, d], i) => `<article class="pan${i ? '' : ' on'}">${img('s-' + k, '')}${loop(one('s-' + k))}<svg class="op ${k}" viewBox="0 0 200 130" aria-hidden="true">${svc[k]}</svg><div class="pan-t"><h3><button type="button" aria-expanded="${!i}">${x(t)}</button></h3><p>${d}</p></div></article>`).join('')}</div></section>

<section class="reel"><div class="reel-in"><div class="reel-v">${loop(two('reel'), 'poster="assets/video/reel.jpg"')}</div><i class="jaw a" aria-hidden="true"></i><i class="jaw b" aria-hidden="true"></i><div class="wrap reel-t"><h2>More Than Steel, We Build Trust</h2><button class="btn red" type="button" id="watch"><span>Play video</span>${arrow}</button></div></div></section>
<dialog id="theatre" aria-label="Company film"><video controls playsinline preload="none" poster="assets/video/reel.jpg">${two('film')}</video><button class="btn red" type="button" data-close><span>Close</span></button></dialog>

<section class="cats"><div class="pin"><div class="wrap cats-h"><h2 data-roll>Your Steel, Our Specialty</h2>${btn('products.html', 'Our Products', 'line')}</div>
<div class="rail">${C.catalogue.map(([n, im, ps]) => `<a class="cat" href="products.html?cat=${encodeURIComponent(n)}">${img('p-' + im, n)}<span class="cat-t">${secSvg(n)}<strong>${x(n)}</strong><small>${ps.map(p => x(p[0])).join(', ')}</small></span></a>`).join('')}</div></div></section>

<section class="band part" id="partners"><div class="wrap"><h2 data-roll>Our Partners</h2></div><div class="marq"><ul>${[0, 1].map(k => C.partners.map(([n, f, u]) => `<li${k ? ' aria-hidden="true"' : ''}>${u ? `<a href="${u}" target="_blank" rel="noopener"${k ? ' tabindex="-1"' : ''}>` : '<span>'}${img('partner-' + f, n, '')}${u ? '</a>' : '</span>'}</li>`).join('')).join('')}</ul></div></section>
${contactBand}`, { cls: 'over' });

page('about.html', 'About Us | Zeenni Steel', 'Our environmental and social policy at Zeenni Steel Industries and Trading.', `
${hero('About', 'aerial')}
<section class="band esgb"><div class="wrap split"><figure data-open>${img('esg', 'A small tree growing from soil held in an open hand')}</figure><div><h2 data-roll>Our Environmental and Social Policy</h2>${C.esgIntro.map(p => `<p>${p}</p>`).join('')}${btn(PDF, 'Company profile (PDF)', 'red', 'target="_blank"')}</div></div></section>
<figure class="aerial strip" data-open>${img('press', 'Steel sheet leaving the shear on the Zeenni processing line')}</figure>
<section class="band ink"><div class="wrap rows">${C.policies.map(([t, d]) => `<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>${contactBand}`, { cls: 'over' });

const all = C.catalogue.flatMap(([cat, , ps]) => ps.map(p => [cat, ...p]));
page('products.html', 'Products | Zeenni Steel', 'Flat and long products, sections, roofing, solar mounting, construction steel, wire, welding consumables and machinery.', `
<section class="phero film">${img('coils', 'Inspector checking steel coils in the warehouse', 'fetchpriority="high"')}<video playsinline preload="none">${two('film')}</video><div class="wrap"><h1 data-roll>Your Steel, Our Specialty</h1><div class="btns"><button class="btn red" type="button" id="play"><span>Play video</span>${arrow}</button></div></div></section>
<section class="band"><div class="wrap"><div class="ph"><h2 data-roll>Products</h2><div><label class="vh" for="q">Search products</label><input id="q" type="search" placeholder="Search"></div></div>
<div class="chips" role="group" aria-label="Filter by category"><button type="button" data-f="" aria-pressed="true">All</button>${C.catalogue.map(([n]) => `<button type="button" data-f="${x(n)}" aria-pressed="false">${secSvg(n)}${x(n)}</button>`).join('')}</div>
<p class="vh" id="count" aria-live="polite"></p><p id="none" hidden>No products match your search. <button type="button" class="lnk" id="clear">Show all products</button></p>
<div class="pgrid">${all.map(([cat, n, f]) => `<button type="button" class="prod${cat === 'Machinery Sales' ? ' mach' : ''}" data-cat="${x(cat)}" data-name="${x(n)}"><span class="im">${img('p-' + f, n)}</span><strong>${x(n)}</strong><small>${x(cat)}</small></button>`).join('')}</div></div></section>
<dialog id="pd" aria-labelledby="pd-t"><img alt=""><div><p id="pd-c"></p><h2 id="pd-t"></h2><div class="btns">${btn('contact.html', 'Contact Us', 'red')}<button class="btn" type="button" data-close><span>Close</span></button><span class="pn"><button type="button" id="prev" aria-label="Previous product">${arrow}</button><button type="button" id="next" aria-label="Next product">${arrow}</button></span></div></div></dialog>${contactBand}`, { cls: 'over' });

page('media.html', 'Media | Zeenni Steel', 'News and announcements from Zeenni Steel.', `
${hero('Where Steel Meets Headlines', 'weld', '', 'weld')}
<section class="band"><div class="wrap"><h2 data-roll>All News</h2><a class="story" href="news-esg-certification.html"><figure data-open>${img('news-esg', 'Zeenni Steel receiving the ESG Certification of Commitment')}</figure><div><time datetime="${C.news.iso}">${C.news.date}</time><h3>${C.news.title}</h3><p>We are thrilled to announce that Zeenni Steel has earned the Environmental Social Governance Certification ...</p><span class="btn red"><span>Read More</span>${arrow}</span></div></a></div></section>`, { cls: 'over' });

page('news-esg-certification.html', `${C.news.title} | Zeenni Steel`, C.news.body[0], `
<article class="band art"><div class="wrap"><time datetime="${C.news.iso}">${C.news.date}</time><h1 data-roll>${C.news.title}</h1><figure data-open>${img('news-esg', 'Zeenni Steel receiving the ESG Certification of Commitment', 'fetchpriority="high"')}</figure><div class="prose">${C.news.body.map(p => `<p>${x(p)}</p>`).join('')}<p class="tags">${C.news.tags.map(t => `<a href="https://www.facebook.com/hashtag/${t.toLowerCase()}" target="_blank" rel="noopener">#${t}</a>`).join(' ')}</p>${btn('media.html', 'Back to All News', 'red')}</div></div></article>`, { nav: 'media.html' });

page('careers.html', 'Careers | Zeenni Steel', 'The people behind the steel. Careers at Zeenni Steel.', `
${hero('The People Behind The Steel', 'worker', `<div class="btns">${btn('apply.html', 'Send Your Application', 'red')}</div>`)}
<section class="band perks"><div class="wrap"><h2 data-roll>Perks and Benefits</h2></div><div class="deck">${C.perks.map(([t, d], i) => `<article style="--i:${i}"><div class="wrap"><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div></section>
<section class="band redb" id="apply-job"><div class="wrap jobs"><h2 data-roll>Available Careers</h2><div><p>No specific openings are listed right now. You can still send us a free application.</p>${btn('apply.html', 'Send Your Application', 'white')}</div></div></section>`, { cls: 'over' });

const fld = (id, l, type = 'text', req = 1, a = '') => `<div class="f"><label for="${id}">${l}${req ? '' : ' <small>(optional)</small>'}</label><input id="${id}" name="${id}" type="${type}" ${req ? 'required' : ''} ${a}></div>`;
page('apply.html', 'Send Your Application | Zeenni Steel', 'Apply for a job at Zeenni Steel.', `
<section class="band art"><div class="wrap formw"><div><h1 data-roll>Free Application</h1><p class="big2">Apply for this Job</p></div>
<form data-form="apply" method="post" enctype="multipart/form-data">${fld('firstName', 'First Name', 'text', 1, 'autocomplete="given-name"')}${fld('lastName', 'Last Name', 'text', 1, 'autocomplete="family-name"')}${fld('email', 'Email', 'email', 1, 'autocomplete="email"')}${fld('phone', 'Phone', 'tel', 0, 'autocomplete="tel"')}${fld('address', 'Address', 'text', 0, 'autocomplete="street-address"')}${fld('linkedin', 'LinkedIn Profile', 'text', 0)}${fld('resume', 'Upload Resume', 'file', 1, 'accept=".pdf,.doc,.docx"')}${fld('coverLetter', 'Upload Cover Letter', 'file', 0, 'accept=".pdf,.doc,.docx"')}<div class="captcha wide"></div><div class="wide"><button class="btn red" type="submit"><span>Submit Application</span>${arrow}</button></div></form></div></section>`, { nav: 'careers.html' });

page('contact.html', 'Contact Us | Zeenni Steel', 'Contact Zeenni Steel in Bchamoun, Lebanon.', `
${hero('We’d Love to Hear from You', 'men', '', 'men')}
<section class="band" id="contact"><div class="wrap formw"><div><h2 data-roll>Contact us</h2><p class="big2">We are ready to answer all your questions</p>
<dl><dt>Phone</dt><dd>${c.phones.map(([t, h]) => `<a href="tel:${h}">${t}</a>`).join('<br>')}</dd><dt>Email</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd><dt>Address</dt><dd><a href="${c.map}" target="_blank" rel="noopener">${c.address}</a><br>${c.pobox}</dd></dl></div>
<form data-form="contact" method="post">${fld('name', 'Your Name', 'text', 1, 'autocomplete="name"')}${fld('email', 'Email', 'email', 1, 'autocomplete="email"')}${fld('phone', 'Phone', 'tel', 1, 'autocomplete="tel"')}
<div class="f"><label for="reason">Reason</label><select id="reason" name="reason" required><option value="">Select a reason</option>${C.reasons.map(r => `<option>${r}</option>`).join('')}</select></div>
<div class="wide chk"><input type="checkbox" id="anonymous"><label for="anonymous">Send Anonymous Message</label></div>
<div class="f wide"><label for="message">Message</label><textarea id="message" name="message" rows="7" placeholder="Write in detail..." required></textarea></div>${hp}<div class="captcha wide"></div><div class="wide"><button class="btn red" type="submit"><span>Submit</span>${arrow}</button></div></form></div></section>`, { cls: 'over' });

page('404.html', 'Page not found | Zeenni Steel', 'Page not found.', `<section class="band art"><div class="wrap"><h1 data-roll>Page not found</h1><p class="big2">This page does not exist or has moved.</p>${btn('index.html', 'Home', 'red')}</div></section>`);

fs.writeFileSync(path.join(out, 'assets/site.webmanifest'), JSON.stringify({ name: 'Zeenni Steel', short_name: 'Zeenni Steel', icons: [{ src: 'brand/icon-512.png', sizes: '512x512', type: 'image/png' }], theme_color: '#14171A', background_color: '#14171A' }));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, '.htaccess'), `# Keeps old links working when this site replaces the PHP one (Apache / Hostinger)
RewriteEngine On
RewriteRule ^index\\.php$ index.html [R=301,L]
RewriteRule ^aboutus\\.php$ about.html [R=301,L]
RewriteRule ^allProducts\\.php$ products.html [R=301,L]
RewriteRule ^allNews\\.php$ media.html [R=301,L]
RewriteRule ^newsDetails\\.php$ news-esg-certification.html [R=301,L,QSD]
RewriteRule ^careers\\.php$ careers.html [R=301,L]
RewriteRule ^jobApply\\.php$ apply.html [R=301,L]
RewriteRule ^contact\\.php$ contact.html [R=301,L]
ErrorDocument 404 /404.html
`);
fs.copyFileSync(path.join(root, 'src/style.css'), path.join(out, 'assets/style.css'));
for (const f of fs.readdirSync(path.join(out, 'assets'))) if (/^(app|beam-.*|chunk-.*)\.js$/.test(f)) fs.unlinkSync(path.join(out, 'assets', f));
await esbuild.build({ entryPoints: [path.join(root, 'src/app.js')], bundle: true, minify: true, splitting: true, format: 'esm', outdir: path.join(out, 'assets'), target: 'es2020', legalComments: 'none', chunkNames: 'chunk-[hash]' });
console.log('built');
