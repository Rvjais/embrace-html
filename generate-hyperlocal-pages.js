/**
 * Generates one location page per (service x locality) combination from
 * hyperlocal-services.js and hyperlocal-localities.js, extending the
 * existing 131 hand-crafted location pages to real NCR neighbourhoods not
 * yet covered individually.
 *
 * Honesty over volume: every page states plainly which of the three real
 * centres (or neither, for the 'far' tier) is actually within reach, reusing
 * the exact framing already live on adhd-assessment-in-noida.php rather than
 * inventing a nearby centre that isn't genuinely close. The service
 * description is shared across all localities for that service (true
 * regardless of geography); only the locality framing, breadcrumb, meta and
 * FAQ vary per page.
 *
 *     node generate-hyperlocal-pages.js            # writes all pages
 *     node generate-hyperlocal-pages.js --dry      # reports count only
 */
const fs = require('fs');
const path = require('path');

const DRY = process.argv.includes('--dry');
const LOCALITIES = require('./hyperlocal-localities.js');
const SERVICES = require('./hyperlocal-services.js');
const OUT_DIR = path.join(__dirname, 'locations');

const CENTRE = {
  'vasant-kunj': {
    name: 'Vasant Kunj', addr: 'C-7, Sector C, Pocket 5, Basement, Grand Vasant Kunj, New Delhi 110070', phone: '+91 99715 76800',
  },
  'malviya-nagar': {
    name: 'Malviya Nagar (Rainbow)', addr: 'FC-29, Plot No.5, Geetanjali, Near Malviya Nagar Metro Station Gate No.1, New Delhi 110017', phone: '+91 99715 76800',
  },
  'gurugram': {
    name: 'Gurugram', addr: '710, DLF City Court, Mehrauli-Gurgaon Road, Nathupur, Sector 24, Gurugram, Haryana 122002', phone: '+91 99109 77626',
  },
};

function esc(s) { return String(s).replace(/&/g, '&amp;'); }

function introFor(locality) {
  const c = CENTRE[locality.tier];
  if (locality.tier === 'far') {
    return `${locality.name} is some distance from each of our three centres (Vasant Kunj and Malviya Nagar in Delhi, and Gurugram). Most families here start with an online session and come in only for the parts that genuinely need to happen in a room.`;
  }
  return `${locality.name} is ${locality.note}. For most families here, our ${c.name} centre is the practical choice.`;
}

function centreCard(locality) {
  if (locality.tier === 'far') return '';
  const c = CENTRE[locality.tier];
  return `<div class="key-points-card my-8">
<ul class="space-y-4 key-points-list">
<li class="flex items-start gap-3"><img decoding="async" width="100" height="100" alt="Bullet" class="w-4 h-4 flex-shrink-0 mt-1" src="/assets/Diamond-dGu0kMrR.svg"/><span class="text-sm md:text-base text-gray-700"><strong>Centre:</strong> eMbrace ${esc(c.name)}</span></li>
<li class="flex items-start gap-3"><img decoding="async" width="100" height="100" alt="Bullet" class="w-4 h-4 flex-shrink-0 mt-1" src="/assets/Diamond-dGu0kMrR.svg"/><span class="text-sm md:text-base text-gray-700"><strong>Address:</strong> ${esc(c.addr)}</span></li>
<li class="flex items-start gap-3"><img decoding="async" width="100" height="100" alt="Bullet" class="w-4 h-4 flex-shrink-0 mt-1" src="/assets/Diamond-dGu0kMrR.svg"/><span class="text-sm md:text-base text-gray-700"><strong>Phone:</strong> ${esc(c.phone)}</span></li>
</ul>
</div>`;
}

function nearbyServices(currentServiceSlug, locality) {
  const others = SERVICES.filter((s) => s.slug !== currentServiceSlug).slice(0, 6);
  return others.map((s) => `        <li><a href="/locations/${s.slug}-in-${locality.slug}">${esc(s.h1)} in ${esc(locality.name)}</a></li>`).join('\n');
}

function nearbyLocalities(currentLocalitySlug, serviceSlug) {
  // Only link to an anchor page that actually exists for this service — not
  // every service has a Delhi/Gurgaon/Noida page (e.g. child-psychiatrist
  // has no -in-noida.php), and a broken link is worse than a shorter list.
  const anchors = ['delhi', 'gurgaon', 'noida']
    .filter((l) => l !== currentLocalitySlug)
    .filter((l) => fs.existsSync(path.join(OUT_DIR, `${serviceSlug}-in-${l}.php`)));
  const others = LOCALITIES.filter((l) => l.slug !== currentLocalitySlug).slice(0, 3);
  const lines = anchors.map((a) => `        <li><a href="/locations/${serviceSlug}-in-${a}">${a[0].toUpperCase()}${a.slice(1)}</a></li>`);
  others.forEach((l) => lines.push(`        <li><a href="/locations/${serviceSlug}-in-${l.slug}">${esc(l.name)}</a></li>`));
  return lines.join('\n');
}

function faqBlock(service, locality) {
  const items = [
    { q: `Is a referral required for ${service.h1.toLowerCase()} in ${locality.name}?`, a: 'No. You can book a free 15-minute intake call directly. If another provider has already sent notes, bring them so nothing is repeated unnecessarily.' },
    { q: 'How much does this cost?', a: 'Fees are quoted upfront on your free intake call, covering the specific assessment or therapy involved, not a vague estimate.' },
    ...service.faqExtra,
    { q: `Do you have a dedicated clinic in ${locality.name} itself?`, a: locality.tier === 'far'
      ? `Not in ${locality.name} itself. Most families from here start online and come in to one of our three Delhi NCR centres only where needed.`
      : `Not a separate clinic in ${locality.name}, but our ${CENTRE[locality.tier].name} centre serves this area directly, and online sessions are available too.` },
  ];
  return items.map((it) => `<div class="faq-item">
<button type="button" class="faq-btn" aria-expanded="false"><span class="faq-q">${esc(it.q)}</span><svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="#234394" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
<div class="faq-panel" hidden><p>${it.a}</p></div>
</div>`).join('\n');
}

function pageFor(service, locality) {
  const title = `${service.h1} in ${locality.name} | eMbrace Delhi NCR`;
  const desc = `${service.metaNoun} in ${locality.name}, at eMbrace Delhi NCR. Book a free 15-minute intake call with a clinician.`;
  const url = `https://embracelives.com/locations/${service.slug}-in-${locality.slug}`;
  const keyPointsLis = service.keyPoints.map((k) => `    <li>${esc(k)}</li>`).join('\n');
  const involvesPs = service.involves.map((p) => `<p>${p}</p>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8"/>
<link href="/Favicon.png" rel="icon" type="image/svg+xml"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="${esc(desc)}" name="description"/>
<meta content="index, follow" name="robots"/>
<link href="${url}" rel="canonical"/>
<meta content="website" property="og:type"/>
<meta content="${url}" property="og:url"/>
<meta content="${esc(title)}" property="og:title"/>
<meta content="${esc(desc)}" property="og:description"/>
<meta content="https://embracelives.com/og-image.png" property="og:image"/>
<meta content="eMbrace Lives" property="og:site_name"/>
<meta content="en_IN" property="og:locale"/>
<meta content="summary_large_image" name="twitter:card"/>
<meta content="${esc(title)}" name="twitter:title"/>
<meta content="${esc(desc)}" name="twitter:description"/>
<meta content="https://embracelives.com/og-image.png" name="twitter:image"/>
<title>${esc(title)}</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link href="https://fonts.gstatic.com" rel="preconnect" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
<link href="/assets/index-B-kGA3UA.css" rel="stylesheet"/>
<link href="/assets/lead-magnets.css?v=d67a124c" rel="stylesheet"/>
<style>
  body, h1, h2, h3, h4, h5, h6, p, a, span, div, button, input { font-family: 'Outfit', sans-serif; }
  .breadcrumbs { background: linear-gradient(to right, #f8fafc, #f1f5f9); }
  .breadcrumbs a { color: #234394; transition: color 0.2s; }
  .breadcrumbs a:hover { color: #1a1a2e; text-decoration: underline; }
  .article-content h2 { color: #1e293b; font-weight: 800; font-size: 1.65rem; margin-top: 2.5rem; margin-bottom: 0.75rem; letter-spacing: -0.02em; }
  .article-content p { color: #475569; line-height: 1.8; margin-bottom: 1.25rem; font-size: 1rem; }
  .key-points-card { background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border: 1px solid #e2e8f0; border-radius: 1.5rem; padding: 2rem; }
  .key-points-card ul { margin-bottom: 0 !important; }
  .key-points-card ul li { padding-left: 2.25rem !important; margin-bottom: 1rem !important; }
  .faq-item { border-bottom: 1px solid #e2e8f0; }
  .faq-btn { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 1rem; text-align: left; padding: 1.25rem 1rem; background: none; border: 0; cursor: pointer; font: inherit; border-radius: 0.75rem; transition: background 0.2s; }
  .faq-btn:hover { background: #f8fafc; }
  .faq-btn:focus-visible { outline: 2px solid #234394; outline-offset: 2px; }
  .faq-q { font-weight: 600; font-size: 1rem; color: #234394; }
  @media (min-width: 768px) { .faq-q { font-size: 1.125rem; } }
  .faq-icon { width: 1.25rem; height: 1.25rem; flex: none; transition: transform 0.25s ease; }
  .faq-panel[hidden] { display: none; }
  .faq-panel { animation: faq-open 0.2s ease; }
  .faq-panel p { margin: 0; padding: 0 1rem 1.25rem; color: #475569; line-height: 1.7; font-size: 0.95rem; }
  @keyframes faq-open { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
  .faq-item.is-open .faq-icon { transform: rotate(45deg); }
</style>
<!-- SCHEMA:START (generated by generate-schema.js — do not edit by hand) -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "${url}#webpage",
      "url": "${url}",
      "name": "${esc(title)}",
      "inLanguage": "en-IN",
      "description": "${esc(desc)}"
    }
  ]
}
</script>
<!-- SCHEMA:END -->
</head>
<body class="overflow-x-hidden">
<div id="root" class="overflow-x-hidden">
<?php include __DIR__ . '/../components/header.php'; ?>
<div class="px-4 md:px-8 lg:px-16 py-14 md:py-20 bg-gradient-to-b from-[#E7F7FF] to-[#FFFFFF] text-center">
  <div class="max-w-4xl mx-auto">
    <span class="inline-block bg-[#234394] text-white text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full mb-5">Location Services</span>
    <h1 class="text-3xl md:text-5xl font-extrabold text-[#234394] leading-tight mb-4">${esc(service.h1)} in ${esc(locality.name)}</h1>
    <p class="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">${service.intro}</p>
    <a href="/appointment" class="inline-block mt-8 px-8 py-3 rounded-full bg-[#234394] text-white font-semibold hover:bg-[#1a3272] transition-colors">Book a free 15-minute call</a>
  </div>
</div>
<div class="py-3 px-6 md:px-16 border-b border-gray-100 text-xs md:text-sm text-gray-500 breadcrumbs">
  <div class="max-w-7xl mx-auto flex items-center gap-2 flex-wrap">
      <a href="/">Home</a><span class="text-gray-300">/</span>
      <a href="${service.parentUrl}">${esc(service.parentLabel)}</a><span class="text-gray-300">/</span>
      <span class="text-gray-700 font-medium">In ${esc(locality.name)}</span>
  </div>
</div>
<div class="px-4 md:px-8 lg:px-16 py-12 bg-white">
  <div class="max-w-4xl mx-auto article-content">
<p>${introFor(locality)}</p>
${centreCard(locality)}
<h2>What ${esc(service.h1.toLowerCase())} involves</h2>
${involvesPs}
<div class="key-points-card my-10">
  <h3 class="text-lg font-bold text-[#1e293b] mb-4 mt-0">What you get at eMbrace</h3>
  <ul>
${keyPointsLis}
  </ul>
</div>
<h2>Frequently asked questions</h2>
<div class="space-y-2 mb-10">
${faqBlock(service, locality)}
</div>
<div class="cta-card my-12">
<h3 class="text-xl md:text-2xl font-bold text-gray-800 mb-2">Book, or check first</h3>
<p class="text-sm md:text-base text-gray-600 mb-6 max-w-xl mx-auto">Start with the free 15-minute intake call. It is with a clinician, fees are quoted on it, and if we are not the right service we will tell you on that call rather than after you have paid for an appointment.</p>
<a href="/appointment" class="inline-block bg-[#234394] text-white px-8 py-3 rounded-full hover:bg-blue-800 font-semibold cursor-pointer shadow">Book a free intake call</a>
</div>
  </div>
</div>
<div class="px-6 md:px-16 bg-white">
<div class="max-w-7xl mx-auto">
<section class="emb-nearby" aria-labelledby="emb-nearby-title">
  <h2 class="emb-nearby__title" id="emb-nearby-title">More eMbrace services near ${esc(locality.name)}</h2>
  <p class="emb-nearby__sub">Explore other assessments and therapies we offer, or find ${esc(service.h1.toLowerCase())} at another eMbrace location.</p>
  <div class="emb-nearby__cols emb-nearby__cols--two">
    <div class="emb-nearby__group">
      <h4>Other services near ${esc(locality.name)}</h4>
      <ul class="emb-nearby__list">
${nearbyServices(service.slug, locality)}
      </ul>
    </div>
    <div class="emb-nearby__group">
      <h4>${esc(service.h1)} in other areas</h4>
      <ul class="emb-nearby__list">
${nearbyLocalities(locality.slug, service.slug)}
      </ul>
    </div>
  </div>
  <a class="emb-nearby__more" href="/locations/">View all eMbrace locations &rsaquo;</a>
</section>
</div>
</div>
<?php include __DIR__ . '/../components/footer.php'; ?>
</div>
<script src="/assets/interactive.js"></script>
<script src="/assets/lead-magnets.js?v=b6c0300c"></script>
<script>
(function () {
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.faq-btn');
    if (!btn) return;
    var item = btn.closest('.faq-item');
    if (!item) return;
    var panel = item.querySelector('.faq-panel');
    var open = item.classList.toggle('is-open');
    if (panel) panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
</script>
</body>
</html>
`;
}

let count = 0;
for (const locality of LOCALITIES) {
  for (const service of SERVICES) {
    const outPath = path.join(OUT_DIR, `${service.slug}-in-${locality.slug}.php`);
    if (!DRY) fs.writeFileSync(outPath, pageFor(service, locality));
    count++;
  }
}
console.log(`${DRY ? '[dry] ' : ''}Generated ${count} pages (${LOCALITIES.length} localities x ${SERVICES.length} services).`);
