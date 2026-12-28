// Builds the whole site into dist/.   node build.mjs          links work by double-clicking dist/index.html
//                                     node build.mjs --clean  same URLs as the current site (/about/), for a web server
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { categories, slug as fileSlug } from './content/products.mjs';
import { photos, refresh } from './content/photos.mjs';
import * as shop from './content/shop.mjs';
const { units, details, packColours, packSizes, almondFacts, payOffers } = shop;
const posts = JSON.parse(fs.readFileSync('content/posts.json', 'utf8'));
const clean = process.argv.includes('--clean'), SITE = 'https://mahipal-agri.com/';
// Sample numbers never reach the live build. See the switch in content/shop.mjs
const show = shop.confirmed || !clean, sample = show && !shop.confirmed;
const prices = { ...(show ? shop.samplePrices : {}), ...shop.prices }, offers = show ? shop.offers : [], ship = show ? shop.delivery : null;
const tel = '+91 98193 90977', telHref = 'tel:+919819390977', email = 'info@mahipal-agri.com';
const address = '6th Floor, Office No. 602, Skyline Wealthspace, Premier Road, Vidyavihar West, Mumbai 400086';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const total = categories.reduce((n, c) => n + c.items.length, 0);
const find = n => categories.flatMap(c => c.items.map(i => ({ c, i }))).find(x => x.i === n) ?? (() => { throw Error('No product: ' + n) })();
const year = '2026';

const company = [['about', 'About us'], ['vision-mission', 'Vision and mission'], ['group-companies', 'Kay Bee Group'], ['managerial-team', 'Management team']];

fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist');
for (const f of ['shared.css', 'site.css', 'site.js', 'shop.js']) fs.copyFileSync('src/' + f, 'dist/' + f);
fs.cpSync('src/assets', 'dist/assets', { recursive: true, filter: p => !/assets\/photos/.test(p) });

/* ---------- Photos: shrink whatever has been supplied, show a labelled slot for the rest ---------- */
const ready = {};
fs.mkdirSync('dist/assets/photos', { recursive: true }); fs.mkdirSync('src/assets/photos', { recursive: true });
for (const f of fs.readdirSync('src/assets/photos')) {
  const p = photos.find(p => f.replace(/\.[^.]+$/, '') === p.id); if (!p) continue;
  const out = p.id + (p.cutout ? '.png' : '.jpg'), max = p.cutout ? (p.id === 'cutout-leaf' ? 400 : 1200) : 1800;
  const px = +/pixelWidth: (\d+)/.exec(execFileSync('sips', ['-g', 'pixelWidth', 'src/assets/photos/' + f]))[1];
  execFileSync('sips', ['-s', 'format', p.cutout ? 'png' : 'jpeg', ...(p.cutout ? [] : ['-s', 'formatOptions', '78']), ...(px > max ? ['-Z', String(max)] : []), 'src/assets/photos/' + f, '--out', 'dist/assets/photos/' + out], { stdio: 'pipe' });
  ready[p.id] = 'assets/photos/' + out;
}
const oldCat = { 'cat-herbs': 'standins/cat-spices.jpg', 'cat-dry-fruits': 'standins/cat-nuts.jpg', 'cat-cereals': 'standins/cat-pulses.jpg', 'cat-fresh': 'standins/cat-fruit.jpg', 'cat-oils': 'standins/cat-oils.jpg', 'cat-tea': 'products/green-tea.jpg', 'cat-honey': 'products/honey.jpg',
  // Used until a generated photo is added
  'home-hero': 'standins/still.jpg', 'port-containers': 'standins/port.jpg' };
const catPhoto = c => photos.find(p => p.cat === c.slug).id;
const src = id => ready[id] ?? (oldCat[id] && `assets/${oldCat[id]}`);
const photo = (id, root, alt = '', cls = '') => src(id) ? `<img class="photo ${cls}" src="${root}${src(id)}" alt="${alt}">` : `<div class="photo slot ${cls}"><img src="${root}assets/mark.png" alt=""></div>`;
const img = (id, root, cls = 'cover', alt = '') => { if (!src(id)) throw Error('No image ' + id); return `<img class="${cls}" src="${root}${src(id)}" alt="${alt}">`; };
const icon = { find: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21', bag: 'M5 8h14l1 13H4zM8.500 8V7a3.500 3.500 0 0 1 7 0v1', right: 'M2 12h20M15.500 5.500 22 12l-6.500 6.500', left: 'M22 12H2M8.500 5.500 2 12l6.500 6.500', up: 'M7 17 17 7M9 7h8v8', phone: 'M6 3h4l2 5-2.500 1.500a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z', mail: 'M3 5h18v14H3zM3 6l9 7 9-7', pin: 'M12 21s7-6 7-12A7 7 0 0 0 5 9c0 6 7 12 7 12zM12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4', wheat: 'M12 22V8M12 8c-3-1-3-4 0-6 3 2 3 5 0 6M12 14c-4 0-5-2-5-5 3 0 5 2 5 5M12 14c4 0 5-2 5-5-3 0-5 2-5 5M12 20c-4 0-5-2-5-5 3 0 5 2 5 5M12 20c4 0 5-2 5-5-3 0-5 2-5 5', leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19 14 10', drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z' };
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${icon[n]}"/></svg>`;
const pic = (n, root, alt = '') => { const g = photos.find(p => p.product === n); return g ? photo(g.id, root, alt) : `<img class="photo" src="${root}assets/products/${fileSlug(n)}.jpg" alt="${alt}" width="500" height="500" loading="lazy">`; };

function page(slug, title, desc, main, { ask = true, hide = false } = {}) {
  const root = slug ? '../'.repeat(slug.split('/').length) : './';
  // to('about') -> link to a page; to('contact', '?product=x')
  const to = (s, tail = '') => (s ? root + s + '/' : root) + (clean ? '' : 'index.html') + tail;
  const li = ([s, t]) => `<li><a href="${to(s)}"${s === slug ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`;
  const cats = categories.map(c => [c.slug, c.name]);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${slug ? slug + '/' : ''}">${hide ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="${root}assets/mark.png"><link rel="stylesheet" href="${root}shared.css"><link rel="stylesheet" href="${root}site.css">
</head>
<body data-root="${root}" data-tail="${clean ? '' : 'index.html'}" data-to="${email}">
<a class="skip" href="#main">Skip to content</a>
${offers.length || ship ? `<p class="bar">${[offers.map(o => `Buy ${o.buy}, save ${o.off}%`).join('. '), ship ? `Free delivery over ₹${ship.freeOver}` : ''].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>` : ''}
<header class="head"><div class="wrap">
<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button>
<a class="logo" href="${to('')}"><img src="${root}assets/logo-dark.webp" width="1120" height="200" alt="Mahipal Agri and Food Products LLP, home"></a>
<nav class="nav" id="nav" aria-label="Main"><ul>
<li class="has-sub${slug === 'products' || slug.startsWith('product/') || categories.some(c => c.slug === slug) ? ' on' : ''}"><button aria-expanded="false">Shop</button><div class="sub"><ul>${cats.map(li).join('')}<li class="all"><a href="${to('products')}">See all ${total} products</a></li></ul><ul class="menu-packs">${['Almond', 'Cashew', 'Black Pepper', 'Red Lentil'].map(n => `<li><a href="${to('product/' + fileSlug(n))}"><img src="${root}${packOf(n)}" alt="" width="700" height="1063" loading="lazy"><b>${n}</b><span>${priceText(n, find(n).c)}</span></a></li>`).join('')}</ul></div></li>
${[['contact', 'Bulk orders'], ['about', 'About'], ['blog', 'Blog']].map(x => li(x).replace('<li>', x[0] === slug ? '<li class="on">' : '<li>')).join('')}
</ul></nav><div class="end"><form class="seek" action="${to('products')}" role="search"><input name="q" type="search" placeholder="Search products" aria-label="Search products" autocomplete="off"></form><a class="find" href="${to('products')}#q" aria-label="Search products">${ic('find')}</a><a class="bag" href="${to('cart')}" aria-label="Cart">${ic('bag')}<i hidden></i></a></div></div></header>
<main id="main">
${main(to, root)}
</main>
${ask ? `<section class="ask"><h2>Buying in bulk?</h2><div class="stack"><p>Call <a href="${telHref}">${tel}</a><br>or email <a href="mailto:${email}">${email}</a></p><a class="btn" href="${to('contact')}">Send an enquiry</a></div></section>` : ''}
<footer><div class="foot"><div class="cols"><ul>${cats.map(li).join('')}</ul>
<ul><li><span>Mahipal Agri and Food Products LLP</span></li><li><a href="${telHref}">${tel}</a></li><li><a href="mailto:${email}">${email}</a></li><li><span>Vidyavihar West, Mumbai</span></li></ul>
<ul>${company.map(li).join('')}</ul><ul>${[['our-service', 'Services'], ['certificates', 'Certificates'], ['blog', 'Blog'], ['contact', 'Contact'], ['cart', 'Cart']].map(li).join('')}</ul></div></div>
<p class="base">Mahipal Agri and Food Products LLP &nbsp;|&nbsp; © All rights reserved &nbsp;|&nbsp; ${year}${sample ? '<br>Preview: prices, offers and delivery times are samples.' : ''}</p></footer>
<script src="${root}site.js" defer></script><script src="${root}catalog.js" defer></script><script src="${root}shop.js" defer></script>
</body></html>`;
  const dir = 'dist/' + (slug ? slug + '/' : ''); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(dir + 'index.html', html);
  made++; if (!hide) slugs.push(slug);
}
const slugs = []; let made = 0;
// Page head: plain white. With a picture, the picture sits beside the words.
const top = (h, lead = '', root = '../', pic = '') => `<header class="hd${pic ? ' pic' : ''}"><div><h1>${h}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>${pic ? `<img src="${root}${pic}" alt="">` : ''}</header>`;
// Category heads: a colour banner of packs, or a colour block with a photo
const look = {
  'dry-fruits-nuts-seeds': { img: 'head-dry-fruits', name: 'Dry fruits and seeds', trio: ['Cashew', 'Almond', 'Pistachios'], wall: '#a8303f', ink: '#fbe3cb' },
  'herbs-spices-medicinal-plants': { img: 'head-spices', name: 'Spices', trio: ['Cardamom', 'Black Pepper', 'Cinnamon'], wall: '#e0a312', ink: '#3b1a05' },
  'cereals-millets-pulses': { img: 'head-grains', name: 'Grains and dals', trio: ['Basmati Rice', 'Red Lentil', 'Chickpeas (Dal)'], wall: '#25825a', ink: '#f1f3c4' },
  'plant-based-oils': { wall: '#3b2205', ink: '#fbdf9e' }, 'fresh-fruits-vegetables': { wall: '#0f3326', ink: '#dfeeb4' },
  'beverages-tea-coffee': { wall: '#1f4a2c', ink: '#eef0b4' }, 'honey-jaggery-sweeteners': { wall: '#6b2f0a', ink: '#ffdca0' },
};
const catHead = (c, root) => { const l = look[c.slug], v = `style="--wall:${l.wall};--ink2:${l.ink}"`;
  return l.img ? `<header class="banner top" ${v}><img src="${root}assets/banners/${l.img}.webp" alt="" width="2400" height="1000"><div><h1>${c.name}</h1><p class="lead">${c.items.length} products. ${c.items.filter(packOf).length} come in our packs.</p></div></header>`
    : `<header class="tone" ${v}><div><h1>${c.name}</h1><p class="lead">${c.items.length} products, sold loose or in bulk.</p></div><img src="${root}${src(catPhoto(c))}" alt=""></header>`; };
const inr = v => '₹' + v.toLocaleString('en-IN', { maximumFractionDigits: 2 });
// Packs are priced to the whole rupee. Cards show the 500 g pack.
const mid = packSizes[1], priceText = (n, c) => !prices[n] ? 'Price on request' : packOf(n) ? `${inr(Math.round(prices[n] * mid[1]))} for ${mid[0].replace(' pack', '').replace(' ', '\u00a0')}` : `${inr(prices[n])} per ${units(n, c.slug)[0][0]}`;
// A product with a file in src/assets/packs/<name>.webp shows its pack first and the food itself on hover
const packOf = n => { const f = `assets/packs/${fileSlug(n)}.webp`; return fs.existsSync('src/' + f) ? f : null; };
const packImg = (n, root, alt = '') => `<img class="pack" src="${root}${packOf(n)}" alt="${alt}" width="700" height="1063" loading="lazy">`;
const tint = n => { const k = packColours[fileSlug(n)]; return k && packOf(n) ? ` style="--a:${k[0]};--b:${k[1]};--c:${k[2]}"` : ''; };
const product = (n, to, root) => `<li class="product"${tint(n)} data-name="${esc(n.toLowerCase())}"><a href="${to('product/' + fileSlug(n))}"><span class="tile${packOf(n) ? ' has' : ''}">${packOf(n) ? packImg(n, root) : ''}${pic(n, root)}</span><span class="pn">${esc(n)}</span><small>${priceText(n, find(n).c)}</small>${packOf(n) && prices[n] && offers.length ? `<em class="flag">Buy ${offers[0].buy}, save ${offers[0].off}%</em>` : ''}</a><button type="button" class="quick" data-quick="${fileSlug(n)}" aria-label="Add ${esc(n)} to cart">Add</button></li>`;

const certs = [
  { name: 'APEDA registration', by: 'Agricultural and Processed Food Products Export Development Authority', no: 'RCMC/APEDA/28066/2025-2026', valid: 'Valid to 24 March 2031', pdf: 'APEDA-Registration' },
  { name: 'Exporter of Spices', by: 'Spices Board India', no: 'CRES/SBCB/26699/2025-2026', valid: 'Valid to 9 November 2028', pdf: 'Exporter-of-Spices' },
  { name: 'Importer-Exporter Code', by: 'Directorate General of Foreign Trade, Ministry of Commerce and Industry', no: 'AAOFK7287P', valid: 'Issued 18 August 2025', pdf: 'Commerce-and-Industry' },
  { name: 'FSSAI central licence', by: 'Food Safety and Standards Authority of India', no: '11525997001123', valid: 'Valid to 3 November 2026', pdf: 'Fssai-License' },
  { name: 'GST registration', by: 'Government of India', no: '27AAOFK7287P1Z6', valid: 'Issued 28 August 2024', pdf: 'GST' },
  { name: 'Udyam (MSME) registration', by: 'Ministry of Micro, Small and Medium Enterprises', no: 'UDYAM-MH-18-0534430', valid: 'Registered 31 March 2026' },
];
const certTable = (list, root) => `<table class="regs"><thead><tr><th scope="col">Registration</th><th scope="col">Number</th><th scope="col">Date</th>${root ? '<th scope="col">Document</th>' : ''}</tr></thead><tbody>${list.map(c => `<tr><th scope="row">${c.name}<small>${c.by}</small></th><td class="num">${c.no}</td><td>${c.valid}</td>${root ? `<td>${c.pdf ? `<a href="${root}assets/certificates/${c.pdf}.pdf" aria-label="View PDF: ${c.name}">View PDF</a>` : 'On request'}</td>` : ''}</tr>`).join('')}</tbody></table>`;

const postPhoto = ['cat-oils', 'cat-cereals', 'cat-herbs', 'cat-dry-fruits', 'cat-fresh', 'port-containers'];
const popular = ['Black Pepper', 'Cardamom', 'Cumin', 'Chilli', 'Almond', 'Cashew', 'Pistachios', 'Basmati Rice', 'Red Lentil', 'Coconut Oil', 'Mango', 'Honey'];
const enquiry = () => `<form id="enquiry" data-to="${email}"><div class="full"><label>Products<input name="product" list="products" autocomplete="off" placeholder="Type here, or tap below"></label><datalist id="products">${categories.flatMap(c => c.items).map(i => `<option value="${esc(i)}">`).join('')}</datalist><div class="chs" role="group" aria-label="Popular products">${popular.map(n => `<button type="button" data-add="${n}" aria-pressed="false">${n}</button>`).join('')}</div></div><label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone <i>(optional)</i><input name="phone" type="tel" autocomplete="tel"></label><label>Country <i>(optional)</i><input name="country" autocomplete="country-name"></label><label class="full">Grade, quantity and where it needs to go<textarea name="message" rows="3" required></textarea></label><div class="full stack"><button class="btn">Open enquiry in email</button><p class="note">This opens your email app with everything filled in, ready to send.</p><p id="sent" role="status" hidden>If your email app did not open, write to <a href="mailto:${email}">${email}</a>.</p></div></form>`;
const maps = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent('Skyline Wealthspace, Premier Road, Vidyavihar West, Mumbai 400086');
const order = h => `<section class="order" id="enquire"><div class="l">${h}<p>Pick the products, add the quantity, and we will reply with price and availability.</p><dl><dt>Phone</dt><dd><a href="${telHref}">${tel}</a></dd><dt>Email</dt><dd><a href="mailto:${email}">${email}</a></dd><dt>Office</dt><dd style="max-width:24em">${address}<br><a href="${maps}">Open in Google Maps</a></dd></dl></div>${enquiry()}</section>`;
const personRows = () => `<ul class="folk">${people.map(([n, r]) => `<li><b>${n}</b><span>${r.replace('Main promoter. P', 'P')}</span></li>`).join('')}</ul>`;
const card = (p, to, root) => `<li><a href="${to(p.slug)}">${photo(postPhoto[posts.indexOf(p) % 6], root)}<h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></a></li>`;

const world = fs.readFileSync('content/world.svg', 'utf8');
const people = [
  ['Vijay Mahipal', 'Main promoter. Purchases, sales, imports and exports', 'Vijay Mahipal is the main promoter of the company. Born and brought up in Kolkata, Vijay is a B.Com graduate who started working at the age of 17. Decades of experience, extensive travel and hard work have built a strong reputation in the business world. As CEO of the Group’s two principal companies, Vijay oversees purchases, sales and import-export operations, and continues to guide the company’s growth.'],
  ['Renu Mahipal', 'Finance and administration', 'Renu Mahipal, born and brought up in Kolkata, has been actively associated with the business for many years and has contributed significantly to the growth and stability of the Group companies. Renu manages finance and administration, and is regarded as one of the strongest pillars behind the Group’s success. A disciplined approach and strong values keep operations running smoothly across the businesses.'],
  ['Revaant Mahipal', 'Quality control and production', 'Revaant Mahipal is a young entrepreneur with a sharp analytical mind and an ability to foresee business opportunities and market trends. Revaant is responsible for quality control and production management, holding high standards across all processes, and also contributes to administration, strategic planning and the overall development of the company.'],
];
/* ---------- Home ---------- */
// The moving packs at the top: product, word behind it, its size, wall, floor, lettering
const scenes = [['Almond', 'Almonds', '24.5vw', '#a8303f', '#1e0810', '#f6cfae'], ['Cashew', 'Cashews', '25vw', '#1d7f88', '#071d20', '#f6e2bb'], ['Pistachios', 'Pistachios', '19vw', '#b03a6a', '#26081c', '#f0e6b0']];
const popularPacks = ['Almond', 'Cashew', 'Walnuts', 'Fox Nuts (Makhana)', 'Black Pepper', 'Cardamom', 'Red Lentil', 'Basmati Rice'];
const inPacks = categories.flatMap(c => c.items).filter(n => packOf(n)).length, small = categories.filter(c => !look[c.slug].trio), big = ['dry-fruits-nuts-seeds', 'herbs-spices-medicinal-plants', 'cereals-millets-pulses'].map(s => categories.find(c => c.slug === s));
const save = offers.map(o => `Buy ${o.buy}, save ${o.off}%`);
page('', 'Mahipal | Dry fruits, spices, grains and dals, Mumbai',
  `${total} food products from Mahipal, Mumbai: dry fruits, spices, grains, dals, oils, fresh produce, tea, coffee and honey. By the pack or by the tonne.`, (to, root) => `
<div class="hero">${scenes.map(([n, w, fs, wall, floor, ink], k) => { const id = fileSlug(n); return `<section class="scene" style="--wall:${wall};--floor:${floor};--ink2:${ink};--fs:${fs};--c:${ink};--a:${floor}"><div class="stage"><div class="glow"></div><div class="floor" data-d=".10"></div><div class="rays"></div>
<p class="word" data-d="${k % 2 ? -.34 : k ? .34 : .16}"${k ? '' : ' data-m="0"'} aria-hidden="true">${w}</p><div class="hpack" data-d="-.10" data-t="${k % 2 ? -5 : 5}"><img src="${root}assets/packs-large/${id}.webp" width="1060" height="1610" alt="Mahipal ${w.toLowerCase()} pack"${k ? ' loading="lazy"' : ''}></div>
${['a', 'b', 'c'].map((x, i) => `<img class="nut ${x}" src="${root}assets/loose/${id}-${i}.webp" alt="" data-d="${[-.55, -.85, -1.35][i]}" data-r="${[40, -60, 50][i]}"${k ? ' loading="lazy"' : ''}>`).join('')}
<div class="say">${k ? `<h2>${w}</h2><p>${details[n][1]}</p><a class="btn light" href="${to('product/' + id)}">See ${w.toLowerCase()}</a>` : `<h1>Dry fruits, spices, grains and dals</h1><p>By the pack for home. By the tonne for trade.</p><div class="acts"><a class="btn light" href="#range">Shop the range</a><a class="more" href="${to('contact')}">Bulk orders</a></div>`}</div></div></section>`; }).join('')}</div>
<section class="sec" id="range"><div class="sh"><h2>Shop the range</h2><a class="more" href="${to('products')}">See all ${total}</a></div>
<ul class="shelf">${big.map(c => `<li><a href="${to(c.slug)}"><span class="t"><b>${look[c.slug].name}</b><span>${c.items.length} products</span><u>Shop now</u></span><span class="trio">${look[c.slug].trio.map(n => `<img src="${root}${packOf(n)}" alt="" width="700" height="1063" loading="lazy">`).join('')}</span></a></li>`).join('')}</ul>
<ul class="also">${small.map(c => `<li><a href="${to(c.slug)}"><img src="${root}${src(catPhoto(c))}" alt="" loading="lazy"><span><b>${c.short}</b><span>${c.items.length} products</span></span></a></li>`).join('')}</ul></section>
<section class="sec"><div class="sh"><h2>Popular packs</h2><a class="more" href="${to('products')}">See all</a></div><ul class="grid four">${popularPacks.map(n => product(n, to, root)).join('')}</ul></section>
${offers.length ? `<section class="banner" style="--wall:#a8303f;--ink2:#f6cfae;--c:#f6cfae;--a:#34101c"><img src="${root}assets/banners/banner-offer.webp" alt="" width="2400" height="1100" loading="lazy"><div><h2>${save[0]}</h2><p>${save.slice(1).join('. ')}${save.length > 1 ? '. ' : ''}Any product in a pack.</p><a class="btn light" href="${to('dry-fruits-nuts-seeds')}">Shop dry fruits</a></div></section>` : ''}
<section class="sec"><h2 style="margin-bottom:.8em">How ordering works</h2><ol class="steps">${[['Fill your cart', 'Choose the products, the pack size and how many you need.'], ['Send the order', 'We check stock and reply to confirm the total. You have paid nothing yet.'], ['We deliver', 'Say yes and we pack it and send it to your door.']].map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol></section>
<section class="sec two"><div><h2>From metals to food</h2><p class="lead">Mahipal was started in 2025 by the promoters of Kay Bee Group, which has worked in metals for over 30 years. They wanted to sell food that is fresh, pure and fairly priced.</p><a class="more" href="${to('about')}">Read our story</a></div><div><h3 style="margin-bottom:.8em">Registered to export</h3><ul class="rows">${certs.filter(c => /APEDA|Spices|Importer/.test(c.name)).map(c => `<li><a href="${to('certificates')}"><b>${c.name}</b><span>${c.by}</span><em>${c.valid}</em></a></li>`).join('')}</ul></div></section>
${order('<h2>Buying in bulk?</h2>')}`, { ask: false });

/* ---------- Products ---------- */
page('products', `All ${total} products | Mahipal`, `The full Mahipal range: ${categories.map(c => c.short.toLowerCase()).join(', ')}.`, (to, root) => `${top('All products', '', root)}
<section class="section"><div class="wrap"><div class="search"><label>Find a product<input id="q" type="search" autocomplete="off" placeholder="Cardamom"></label><p id="count" role="status">${total} products</p></div>
<p id="none" hidden style="margin-top:2rem">Nothing in our list matches that. <a href="${to('contact')}">Ask us about it</a> and we will tell you if we can source it.</p>
${categories.map(c => `<section class="range-group"><h2><a href="${to(c.slug)}">${c.name}</a></h2><ul class="grid">${[...c.items].sort((a, b) => !!packOf(b) - !!packOf(a)).map(i => product(i, to, root)).join('')}</ul></section>`).join('')}</div></section>`);
for (const c of categories) page(c.slug, `${c.name} | Mahipal`, `${c.name} supplied by Mahipal, Mumbai: ${c.items.join(', ')}.`, (to, root) => `${catHead(c, root)}
<section class="section"><div class="wrap"><ul class="grid big">${[...c.items].sort((a, b) => !!packOf(b) - !!packOf(a)).map(i => product(i, to, root)).join('')}</ul></div></section>
<section class="section"><div class="wrap stack"><h2>More from our range</h2><div class="chips">${categories.filter(x => x !== c).map(x => `<a href="${to(x.slug)}">${x.name}</a>`).join('')}</div></div></section>`);

/* ---------- Shop: product pages, cart, checkout ---------- */
const every = categories.flatMap(c => c.items.map(n => ({ c, n, id: fileSlug(n) })));
for (const { n } of every) if (!details[n]) throw Error('No shop details for ' + n);
for (const n of [...Object.keys(details), ...Object.keys(prices), ...Object.keys(shop.samplePrices)]) find(n);
for (const [n, p] of Object.entries(prices)) if (!(typeof p === 'number' && p > 0)) throw Error('Price must be a number: ' + n);
if (new Set(every.map(x => x.id)).size !== total) throw Error('Two products share an address');
const thumb = n => { const g = photos.find(p => p.product === n); return g ? src(g.id) ?? 'assets/mark.png' : `assets/products/${fileSlug(n)}.jpg`; };
fs.writeFileSync('dist/catalog.js', `const SHOP=${JSON.stringify({ offers, ship })};` + 'const CATALOG=' + JSON.stringify(Object.fromEntries(every.map(({ c, n, id }) => [id, { name: n, img: packOf(n) ?? thumb(n), units: units(n, c.slug, packOf(n)), price: prices[n] ?? null, ...(packOf(n) ? { pack: 1 } : {}) }]))) + ';');
for (const o of offers) if (!(Number.isInteger(o.buy) && o.buy > 1 && o.off > 0 && o.off < 100)) throw Error('Check the offers in content/shop.mjs');
const pdpExtra = {};
// The buy form. A pack: choose the size, then one, two or three. Anything else: choose the unit and quantity. src/shop.js fills in the prices.
const buyForm = (n, c, id) => { const pk = packOf(n), u = pk ? packSizes : units(n, c.slug), deals = pk && offers.length, name = x => ({ kg: 'By the kg', tonne: 'By the tonne', litre: 'By the litre', g: 'By the gram' }[x] ?? x.replace(' pack', ''));
  return `<form id="buy" data-id="${id}" novalidate><fieldset><legend>${pk ? 'Pack size' : 'How to buy'}</legend><div class="pick${pk ? ' sizes' : ''}">${u.map((x, i) => `<label><input type="radio" name="unit" value="${x[0]}"${i === (pk ? 1 : 0) ? ' checked' : ''}><span><b>${name(x[0])}</b>${pk && prices[n] ? `<em>${inr(Math.round(prices[n] * x[1]))}</em>` : ''}</span></label>`).join('')}</div></fieldset>
${deals ? `<fieldset id="deals"><legend>Buy more, save more</legend><div class="pick deals">${[{ buy: 1, off: 0 }, ...offers].map((o, i, a) => `<label><input type="radio" name="deal" value="${o.buy}"${i ? '' : ' checked'}><span><span class="n"><b>Buy ${o.buy}</b><small data-each="${o.buy}"></small></span>${o.off ? `<i class="save">Save ${o.off}%</i>` : ''}<strong data-sum="${o.buy}"></strong>${a.length > 2 && i === a.length - 1 ? '<i class="best">Lowest price per pack</i>' : ''}</span></label>`).join('')}</div></fieldset>` : ''}
<div class="acts2">${deals ? '<input id="qty" name="qty" type="hidden" value="1">' : `<label class="vh" for="qty">Quantity</label><span class="step"><button type="button" data-less aria-label="Less">−</button><input id="qty" name="qty" inputmode="decimal" value="1" autocomplete="off" aria-describedby="qbad"><button type="button" data-more aria-label="More">+</button></span>`}<button class="btn" id="add">Add to cart</button><button class="btn ghost" name="now" value="1">Buy now</button></div><p id="qbad" class="err" role="alert" hidden>Enter a quantity above 0.</p></form>`; };
const stick = (n, root) => `<div class="stick" inert><img src="${root}${packOf(n) ?? thumb(n)}" alt=""><p><b data-now></b><small data-what></small></p><button class="btn" form="buy">Add to cart</button></div>`;
const pin = () => ship ? `<form class="pin" novalidate><label for="pin">Check delivery date</label><div><input id="pin" name="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="PIN code"><button>Check</button></div><p role="status" hidden></p></form>` : '';
const offerCards = () => { const o = [...offers.map(x => [`Buy ${x.buy}, save ${x.off}%`, 'Same product and size']), ...(ship ? [[`Free delivery`, `On orders over ₹${ship.freeOver}`]] : []), ...payOffers]; return o.length ? `<div class="offers"><h2>Offers</h2><ul>${o.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul><p class="note">Taken off in your cart. No code needed.</p></div>` : ''; };
icon.wallet = 'M4 7h15v12H4zM4 7l11-3v3M15 13h4'; icon.badge = 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4';
const trust = () => `<ul class="trust"><li>${ic('wallet')}Pay after we confirm</li><li>${ic('badge')}Registered exporter</li><li>${ic('leaf')}Vegetarian</li></ul>`;
const fold = (q, a, open) => `<details${open ? ' open' : ''}><summary>${q}</summary><div>${a}</div></details>`;
// Pictures: swipe on a phone, click the small ones on a computer
const gallery = (n, root, more = []) => { const f = [...(packOf(n) ? [['Pack', packImg(n, root, `Mahipal ${esc(n)} pack`), `<img class="pk" src="${root}${packOf(n)}" alt="">`]] : []), ...more, ['Food', pic(n, root, esc(n)), `<img src="${root}${thumb(n)}" alt="">`]];
  return `<div class="views"${tint(n)}><div class="shots" tabindex="0" role="group" aria-label="Pictures of ${esc(n)}">${f.map((x, i) => `<div class="slide${x[3] ?? ''}">${x[1].replace(' loading="lazy"', i ? ' loading="lazy"' : '')}</div>`).join('')}</div>${f.length > 1 ? `<div class="thumbs">${f.map((x, i) => `<button type="button" data-slide="${i}" aria-pressed="${!i}" aria-label="Picture ${i + 1}: ${x[0]}">${x[2]}</button>`).join('')}</div>` : ''}</div>`; };
const together = (n, others, root) => { const t = [n, ...others.filter(o => packOf(o) && prices[o]).slice(0, 2)]; return packOf(n) && prices[n] && t.length === 3 ? `<section class="sec with" data-with><h2>Buy them together</h2><ul>${t.map(x => `<li><label><input type="checkbox" value="${fileSlug(x)}" checked><img src="${root}${packOf(x)}" alt="" width="700" height="1063" loading="lazy"><b>${esc(x)}</b><span>${priceText(x, find(x).c)}</span></label></li>`).join('')}</ul><button type="button" class="btn">Add 3 packs</button></section>` : ''; };
const amt = (v, u) => `${v < 100 ? +(v + 1e-9).toFixed(1) : Math.round(v)} ${u}`, fact = k => { const f = almondFacts.find(x => x[0] === k); if (!f) throw Error('No almond figure: ' + k); return f; };
const in30 = k => amt(fact(k)[1] * .3, fact(k)[2]);

/* The detailed page. Copy this pattern for other products once their figures are ready. */
pdpExtra.Almond = {
  title: 'Almonds', sub: 'Whole, skin on', lead: 'Crisp, mild and slightly sweet. Eat them as they are, soak them overnight, or grind them for sweets and milk.',
  points: [`${in30('Protein')} protein in a 30 g handful`, `${in30('Dietary fibre')} fibre and ${in30('Vitamin E')} vitamin E`, 'Whole kernels with the skin on'],
  slides: root => [['In a 30 g handful', `<h2>In a 30 g handful</h2><dl>${[['Energy', 'energy'], ['Protein', 'protein'], ['Dietary fibre', 'fibre'], ['Vitamin E', 'vitamin E']].map(([k, l]) => `<div><dt>${l}</dt><dd>${in30(k)}</dd></div>`).join('')}</dl>`, `<span style="background:#8f2433;color:#f6cfae;width:100%;height:100%;display:grid;place-items:center;font:800 1em/1 Br">30 g</span>`, ' inside'], ['Poster', `<img class="fill" src="${root}assets/banners/gallery-almond.webp" alt="Mahipal almonds pack with loose almonds" loading="lazy">`, `<img src="${root}assets/banners/gallery-almond.webp" alt="" loading="lazy">`]],
  facts: [['Form', 'Whole kernels, skin on'], ['Botanical name', 'Prunus dulcis'], ['Diet', 'Vegetarian'], ['Allergens', 'Contains almonds (tree nuts)']],
  after: (to, root) => `<section class="sec"${tint('Almond')}><h2>Three good ways to eat them</h2><ul class="uses">${[['Snack', 'A small handful is about 30 g, roughly 25 almonds.'], ['Soak', 'Leave them in water overnight. The skins slip off in the morning.'], ['Grind', 'Use the powder in badam milk, barfi, kheer and cakes.']].map(([h, t], i) => `<li><h3>${h}</h3><p>${t}</p><img src="${root}assets/loose/almond-${i}.webp" alt="" loading="lazy"></li>`).join('')}</ul></section>
<section class="sec two"><div><h2>Nutrition</h2><p class="lead">Almonds are mostly unsaturated fat, with protein, fibre and vitamin E.</p><p class="note">Typical values for raw almonds, from <a href="https://fdc.nal.usda.gov/food-details/170567/nutrients">USDA FoodData Central</a>. The figures on your pack are the ones to go by.</p></div><div><table class="food"><thead><tr><th scope="col"><span class="vh">Nutrient</span></th><th scope="col">Per 100 g</th><th scope="col">Per 30 g</th></tr></thead><tbody>${almondFacts.map(([k, v, u, sub]) => `<tr${sub ? ' class="in"' : ''}><th scope="row">${k}</th><td>${amt(v, u)}</td><td>${amt(v * .3, u)}</td></tr>`).join('')}</tbody></table></div></section>
<section class="sec two"><div><h2>Questions</h2><p style="margin-top:1.2em"><a class="more" href="${to('contact', '?product=Almond')}">Ask something else</a></p></div><div class="faq">${[
    ...(offers.length ? [['How does the offer work?', `${save.join('. ')}. It applies to packs of the same size, and shows in your cart straight away.`]] : []),
    ['How should I store them?', 'Close the pack tightly and keep it somewhere cool, dry and dark. In hot weather, keep it in the fridge so the oils stay fresh.'],
    ['Which size should I buy?', 'At 30 g a day, 200 g lasts one person about a week, 500 g just over two weeks, and 1 kg about a month.'],
    ['How long do they keep?', 'Go by the best before date on the pack. If you want to know the date before you order, call or email us.'],
    ['When do I pay?', 'Not at checkout. Send us your order, and we reply to confirm the total before you pay.'],
    ['Can I buy for a shop or for export?', 'Yes. Send us the grade, quantity and destination.'],
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`,
  goes: ['Cashew', 'Pistachios', 'Raisins', 'Walnuts'],
};
for (const { c, n, id } of every) { const [bot, what, uses] = details[n], k = c.items.indexOf(n), x = pdpExtra[n];
  const pool = packOf(n) ? c.items.filter(packOf) : c.items, at = pool.indexOf(n), others = x?.goes ?? [...new Set([...Array(4)].map((_, i) => pool[(at + i + 1) % pool.length]).filter(o => o !== n).concat(popularPacks.filter(o => !c.items.includes(o))))].slice(0, 4);
  const title = x?.title ?? n, fact = x?.facts ?? [...(bot ? [['Botanical name', bot]] : []), ['Used for', uses]];
  page('product/' + id, `${title} | Mahipal`, `${title} from Mahipal, Mumbai. ${what}`, (to, root) => `<div class="wrap pdpw"><nav class="crumb" aria-label="You are here"><ol><li><a href="${to('products')}">All products</a></li><li><a href="${to(c.slug)}">${c.name}</a></li><li aria-current="page">${esc(title)}</li></ol></nav>
<div class="pdp">${gallery(n, root, x?.slides(root))}<div class="info"><h1>${esc(title)}</h1><p class="bot">${x?.sub ?? what}</p>
<p class="price"><b data-now>${prices[n] ? inr(packOf(n) ? Math.round(prices[n] * mid[1]) : prices[n]) : 'Price on request'}</b><s data-was hidden></s><i class="save" data-off hidden></i></p><p class="per" data-per>${prices[n] ? '' : 'Add it to your cart and we will reply with the price.'}</p>${x?.points ? `<ul class="points">${x.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
${buyForm(n, c, id)}${trust()}${packOf(n) ? pin() + offerCards() : ''}
<div class="faq">${fold('Details', `${x ? `<p>${x.lead}</p>` : ''}<dl class="facts2">${fact.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`, true)}${packOf(n) && !x ? fold('Storage', '<p>Close the pack tightly and keep it somewhere cool, dry and dark.</p>') : ''}${fold('Ordering and payment', '<p>Send us your order at checkout. We reply to confirm the total before you pay anything.</p>')}</div>
<a class="bulk" href="${to('contact', '?product=' + encodeURIComponent(n))}"><span><b>Need a larger quantity?</b>By the kilo or the tonne, in India or for export</span><u>Get a price</u></a>${packOf(n) ? '<p class="note" style="margin-top:1em">Pack design sample. Final pack may differ.</p>' : ''}</div></div></div>
${together(n, others, root)}${x?.after(to, root) ?? ''}<section class="sec"><h2 style="margin-bottom:.8em">You may also like</h2><ul class="grid four">${others.map(o => product(o, to, root)).join('')}</ul></section>${stick(n, root)}`, { ask: false }); }
page('cart', 'Your cart | Mahipal', 'The products in your cart.', () => `<section class="section"><div class="wrap"><h1 style="margin-bottom:.5em">Your cart</h1><div class="cartpage" data-cart="page"></div></div></section>`, { ask: false, hide: true });
page('checkout', 'Checkout | Mahipal', 'Send your order to Mahipal.', () => `<section class="section"><div class="wrap"><h1 style="margin-bottom:.5em">Checkout</h1><div class="pay"><form id="checkout"><div class="full"><h2>Your details</h2></div><label>Name<input name="name" autocomplete="name" required></label><label>Company <i>(optional)</i><input name="company" autocomplete="organization"></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label><label class="full">GSTIN <i>(optional, for a business in India)</i><input name="gstin" autocomplete="off" maxlength="15"></label><div class="full"><h2>Delivery address</h2></div><label class="full">Address<textarea name="address" rows="2" autocomplete="street-address" required></textarea></label><label>City<input name="city" autocomplete="address-level2" required></label><label>Postcode<input name="postcode" autocomplete="postal-code" required></label><label class="full">Country<input name="country" autocomplete="country-name" value="India" required></label><label class="full">Anything else we should know <i>(optional)</i><textarea name="message" rows="3" maxlength="600"></textarea></label><div class="full stack"><button class="btn">Open order in email</button><p class="note">This opens your email app with the whole order written for you. Press send there to place it. You pay nothing now.</p></div>
<div id="placed" class="full" tabindex="-1" hidden><h2>Press send in your email app</h2><p>Your order reaches us once you send that email. If your email app did not open, copy the order and send it to <a href="mailto:${email}">${email}</a>.</p><label>Your order<textarea id="ordertext" rows="8" readonly></textarea></label><div class="acts2"><button type="button" id="copyorder">Copy order</button><button type="button" id="clearcart">I have sent it, empty my cart</button></div></div></form><aside><h2 style="font-size:1.5em">Your order</h2><div data-cart="checkout"></div></aside></div></div></section>`, { ask: false, hide: true });

/* ---------- Company ---------- */
/* About: layout follows the Agroton reference */
page('about', 'About us | Mahipal', 'Why the promoters of Kay Bee Group started Mahipal Agri and Food Products LLP.', (to, root) => `${top('From metals to food', 'Mahipal exports spices, nuts, grains and other farm products from Mumbai.', root)}
<img class="wide" src="${root}assets/banners/banner-range.webp" alt="Nine Mahipal packs in a row" width="2400" height="900">
<section class="sec split"><h2>Why we started</h2><div class="prose"><p class="lead">Mahipal exists because its promoters want to give customers fresh, unadulterated, quality products, which are the key to good health.</p><p>Many companies, big and small, follow unethical practices. We wanted a change. Mahipal Agri and Food Products LLP entered the food business in 2025, built on good products, reasonable prices, quality and good health.</p><p>We are a group concern of Kay Bee Foundry Services Pvt Ltd, which has worked in ferro alloys, minerals and metals for over 30 years. <a href="${to('group-companies')}">About Kay Bee Group</a></p></div></section>
<section class="sec two"><div><h2>Based in Mumbai</h2><p class="lead">${address}</p><a class="btn" href="${maps}">Open in Google Maps</a></div><div class="map">${world}</div></section>
<section class="sec split"><h2>The people who run it</h2><div>${personRows()}<p style="margin-top:1.4em"><a class="more" href="${to('managerial-team')}">Meet the team</a></p></div></section>
<section class="sec split"><h2>We become what we eat</h2><div class="prose"><p class="lead">Our customers want food that is pure and pesticide-free, so they can live a healthy life. For us, food is not only a business but a way of life.</p><p>We plan to open our own shops, sell online, and set up our own packaging and manufacturing with proper testing facilities.</p></div></section>`);
page('vision-mission', 'Vision and mission | Mahipal', 'The vision and mission of Mahipal Agri and Food Products LLP.', () => `${top('Vision and mission', '', '../', '')}
<section class="section"><div class="wrap split"><h2>Our vision</h2><div class="prose"><p class="lead">To become a globally recognized and trusted provider of 100% organic food products by offering a wide range of naturally grown dry fruits, fresh fruits and vegetables, herbs, spices, cereals, millets, pulses, and plant-based oils.</p><p>We envision creating a healthier and more sustainable future where people embrace chemical-free living and have easy access to safe, nutritious, and high-quality food. By maintaining premium quality standards, hygienic processing practices, and a reliable delivery network, we aim to build lasting relationships with our customers while supporting farmers and protecting the environment for future generations.</p></div></div></section>
<section class="section"><div class="wrap split"><h2>Our mission</h2><div class="prose"><p class="lead">To provide high-quality, naturally grown organic products including dry fruits, fresh fruits and vegetables, herbs, spices, cereals, millets, pulses, and plant-based oils.</p><p>We are committed to maintaining strict hygiene standards, ensuring premium quality, and building a reliable delivery network that preserves freshness and nutritional value. Through ethical sourcing and chemical-free farming practices, we aim to support farmers, protect the environment, and make organic living accessible to everyone.</p></div></div></section>`);
page('group-companies', 'Kay Bee Group | Mahipal', 'Mahipal is a group company formed by the promoters of Kay Bee Group.', () => `${top('Part of Kay Bee Group', '', '../', '')}
<section class="section"><div class="wrap split"><h2>From metals to food</h2><div class="prose"><p class="lead">Mahipal Agri and Food Products LLP was formed by the promoters of Kay Bee Group, who chose to diversify into food. The company started in 2025.</p><p>The main group company is Kay Bee Foundry Services Pvt Ltd, a leading trader of ferro alloys, minerals and metals. Kay Bee has also recently begun manufacturing noble ferro alloys in Kolkata.</p><p><a class="btn" href="https://www.kaybee-group.co.in">Visit the Kay Bee Group website</a></p></div></div></section>`);
page('managerial-team', 'Management team | Mahipal', 'Vijay, Renu and Revaant Mahipal run Mahipal Agri and Food Products LLP.', () => `${top('The people who run Mahipal', '', '../', '')}
<section class="section"><div class="wrap">${people.map(([n, r, t]) => `<div class="person split"><div><h2>${n}</h2><p class="role">${r}</p></div><p class="prose">${t}</p></div>`).join('')}</div></section>`);
const services = [
  ['Research and development', 'Our research and development team works continuously on the quality, purity and sustainability of dry fruits, spices, cereals, oils and fresh produce, through better farming and processing methods.'],
  ['Testing', 'We test products against international quality and safety standards, so that what reaches customers is fresh and safe to eat.'],
  ['Logistics', 'Safe packaging, temperature-controlled handling and timely delivery of fruits, vegetables, seeds, oils and other agricultural products, in India and abroad.'],
  ['Farmer and consumer education', 'We share guidance with farmers, traders and consumers on organic farming, nutrition, sustainable agriculture and healthy food choices.'],
  ['Customer support', 'Transparent business practices and responsive support, with the aim of building trust in every customer relationship.'],
  ['Loyalty programme', 'Customers and business partners receive special offers, priority service and long-term partnership opportunities.'],
];
page('our-service', 'Services | Mahipal', 'Research, testing, logistics and customer support from Mahipal.', (to, root) => `${top('Services', 'What we do beyond supplying the product.', root)}
<section class="section"><div class="wrap pairs">${services.map(([h, t]) => `<div><h2>${h}</h2><p>${t}</p></div>`).join('')}</div></section>`);
page('certificates', 'Certificates | Mahipal', 'APEDA, Spices Board, IEC, FSSAI, GST and Udyam registration details.', (to, root) => `${top('Certificates and registrations', 'Check any of these numbers with the issuing authority.', root, '')}
<section class="section"><div class="wrap">${certTable(certs, root)}</div></section>`);

/* ---------- Blog ---------- */
page('blog', 'Blog | Mahipal', 'Articles on natural foods, export and nutrition from Mahipal.', (to, root) => `${top('Blog', 'Articles on natural foods, export and nutrition.', root, '')}<section class="section"><div class="wrap"><ul class="posts">${posts.map(p => card(p, to, root)).join('')}</ul></div></section>`);
for (const p of posts) page(p.slug, `${p.title} | Mahipal`, p.excerpt, (to, root) => `<article><header class="hd pic"><div><h1 class="art">${esc(p.title)}</h1><time datetime="${p.date}">${+p.date.slice(8)} May 2026</time></div><img src="${root}${src(postPhoto[posts.indexOf(p) % 6])}" alt=""></header>
<div class="section"><div class="wrap"><div class="prose body">${p.body}</div></div></div></article>
<section class="section"><div class="wrap"><h2>Keep reading</h2><ul class="posts">${[1, 2, 3].map(n => card(posts[(posts.indexOf(p) + n) % posts.length], to, root)).join('')}</ul></div></section>`);

/* ---------- Contact ---------- */
page('contact', 'Contact | Mahipal', `Call ${tel} or email ${email}.`, () => order('<h1>Tell us what you need</h1>'), { ask: false });

fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${slugs.map(s => `<url><loc>${SITE}${s ? s + '/' : ''}</loc></url>`).join('')}</urlset>`);

/* ---------- Prompt sheet for ChatGPT ---------- */
const groups = [...new Set(photos.map(p => p.group))], done = Object.keys(ready).length;
const block = (id, text) => `<pre id="${id}">${esc(text)}</pre><button type="button" data-copy="${id}">Copy prompt</button>`;
const first = ['cat-tea', 'cat-honey', 'port-containers', 'arnica', 'finger-millet-ragi'];
fs.writeFileSync('image-prompts.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mahipal image prompts</title><style>
@font-face{font-family:Tight;src:url(src/assets/inter-tight.woff2);font-weight:100 900}
body{margin:0;font:400 1.0625rem/1.55 Tight,system-ui,sans-serif;color:#151b12;background:#fff}main{max-width:860px;margin:auto;padding:3rem 1.25rem 6rem}
h1{font-size:2.6rem;line-height:1.1;margin:0 0 1rem}h2{font-size:1.7rem;margin:3.5rem 0 1rem}h3{font-size:1.25rem;margin:0}ol.how{padding-left:1.3em}
article{padding:1.5rem 0;border-top:1px solid #dadfcb}article p{margin:.2rem 0;color:#575e4e}code{font:600 .95rem ui-monospace,Menlo,monospace;color:#151b12}
pre{white-space:pre-wrap;font:inherit;background:#f1f3e4;border-radius:14px;padding:1rem 1.2rem;margin:.9rem 0}button{font:600 1rem Tight,sans-serif;color:#fff;background:#151b12;border:0;border-radius:99px;padding:.65em 1.3em .55em;cursor:pointer}button:focus-visible{outline:3px solid #f0b83c;outline-offset:2px}.ok{color:#196b3a;font-weight:600}</style></head><body><main>
<h1>Mahipal image prompts</h1><p>${photos.length} prompts for ChatGPT. ${done} added so far. All of them match the opening photo of the site, so attach that photo (<code>src/assets/standins/still.jpg</code>) to the chat first. Begin with the ${first.length} marked <b>Make first</b>.</p>
<ol class="how"><li>Start one ChatGPT chat for each group below, so the images in a group match.</li><li>Copy a prompt, paste it and generate one image at a time.</li><li>Check the result: correct product, no writing, no odd hands. If something is wrong, tell ChatGPT what to change.</li><li>Download it and rename it to the file name shown. The ending can be .png, .jpg or .webp.</li><li>Put it in the folder <code>src/assets/photos</code> and ask Claude to rebuild the site.</li></ol>
${groups.map(g => `<h2>${g}</h2>${g.startsWith('Category') ? '<p>Make all seven in the same chat. From the second one on, add: “Match the surface, light and camera height of the first image.”</p>' : ''}${g.startsWith('Product') ? '<p>If you get a white or checked background, reply: “Give me the same image as a PNG with a real transparent background.”</p>' : ''}${photos.filter(p => p.group === g).map(p => `<article><h3>${photos.indexOf(p) + 1}. ${p.title}</h3><p>${p.where}. ${p.size}</p><p>File name: <code>${p.id}</code>${ready[p.id] ? ' <span class="ok">Added</span>' : first.includes(p.id) ? ' <b>Make first</b>' : ''}</p>${block(p.id + '-t', p.prompt)}</article>`).join('')}`).join('')}
<h2>Optional: make the old product photos match</h2><p>The existing product photos mix white backgrounds with wooden tables. To even them out, attach a photo from <code>src/assets/products</code> with this prompt, then save the result as a .jpg over the old file name.</p>${block('refresh', refresh)}
</main><script>document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const n=document.getElementById(b.dataset.copy);try{await navigator.clipboard.writeText(n.textContent)}catch{const s=getSelection();s.selectAllChildren(n);document.execCommand('copy');s.removeAllRanges()}b.textContent='Copied';setTimeout(()=>b.textContent='Copy prompt',1500)})</script></body></html>`);
console.log(`Built ${made} pages, ${total} products, ${done} of ${photos.length} generated photos in place`);
