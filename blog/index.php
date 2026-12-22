<?php
require_once __DIR__ . '/../components/publish-gate.php';

/*
 * The card grid draws on two streams: posts written as their own file, listed
 * here, and the scheduled series in components/scheduled-blog-catalog.php.
 *
 * They are merged and sorted newest first before rendering. Rendering them as
 * two separate blocks is what put a 13 September post above a 15 September one,
 * because each block was ordered only within itself. A card's position must
 * follow its publication date, not which list it came from.
 *
 * Adding a standalone post means adding a row here; the date field is what
 * orders it, so keep it identical to the article:published_time in the article.
 */
$manualPosts = [
    ['date'=>'2026-12-22','slug'=>'is-autism-a-disease','tag'=>'Autism','title'=>'Is Autism a Disease? {Complete Guide}','excerpt'=>'Learn why autism is a lifelong neurodevelopmental difference, not an illness, what causes it, and how early support helps children thrive.','image'=>'/assets/blog/is-autism-a-disease.jpg'],
    ['date'=>'2026-12-18','slug'=>'how-to-deal-with-2-year-old-aggression','tag'=>'Child Development','title'=>'How to Deal with 2 Year Old Aggression? {Easy Tips}','excerpt'=>'Simple, calm, and practical steps to understand toddler hitting, biting, and pushing — and help your child learn safer ways to express big feelings.','image'=>'/assets/blog/how-to-deal-with-2-year-old-aggression.jpg'],
    ['date'=>'2026-09-15','slug'=>'speech-delay-vs-autism','tag'=>'Autism','title'=>'Speech Delay or Autism? How to Tell the Difference Before You Panic','excerpt'=>'Late talking does not automatically mean autism. Learn why gestures, shared attention, understanding and play reveal more than word count alone.'],
    ['date'=>'2026-09-07','slug'=>'adhd-in-girls-diagnosed-later','tag'=>'ADHD','title'=>'ADHD in Girls: Why It Is Diagnosed Years Later Than in Boys','excerpt'=>'She does not have to be hyperactive to have ADHD. Why the brightest, best behaved girls are the ones most likely to be missed, and when to ask for an assessment.'],
    ['date'=>'2026-09-03','slug'=>'early-signs-of-autism-in-toddlers-mchat','tag'=>'Autism','title'=>'Early Signs of Autism in Toddlers: The M-CHAT Checklist Explained','excerpt'=>'Eye contact is one question out of twenty. What the screener your paediatrician uses actually asks, and what a positive score does and does not mean.'],
    ['date'=>'2026-08-28','slug'=>'marriage-counselling-myths-delhi','tag'=>'Couples &amp; Marriage','title'=>'5 Myths About Couples Therapy That Stop Delhi Couples From Seeking Help','excerpt'=>'Is counselling only for marriages that are ending? Will the therapist take sides? The five beliefs that cause most of the delay, answered honestly.'],
    ['date'=>'2026-08-20','slug'=>'symptoms-of-adhd-in-adulthood','tag'=>'ADHD','title'=>'Adult ADHD Symptoms That Get Mistaken for &lsquo;Disorganised&rsquo; or &lsquo;Lazy&rsquo;','excerpt'=>'Nine signs of adult ADHD that are routinely read as character flaws, why the condition goes unnoticed through childhood, and how it is actually assessed.'],
];

$posts = $manualPosts;
foreach (require __DIR__ . '/../components/scheduled-blog-catalog.php' as $scheduled) {
    if (embrace_is_published($scheduled['date'])) {
        $posts[] = $scheduled;
    }
}
usort($posts, static fn(array $a, array $b): int => $b['date'] <=> $a['date']);
?>
<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="utf-8" />
    <link href="/Favicon.png" rel="icon" type="image/svg+xml" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <meta content="Clinician-reviewed articles on ADHD, autism, child development and adult mental health from the psychology team at eMbrace, Delhi NCR. Updated regularly." name="description" />
    <meta content="index, follow" name="robots" />
    <link href="https://embracelives.com/blog/" rel="canonical" />
    <meta content="website" property="og:type" />
    <meta content="https://embracelives.com/blog/" property="og:url" />
    <meta content="Blog | ADHD, Autism &amp; Mental Health Insights | eMbrace" property="og:title" />
    <meta content="Clinician-reviewed articles on ADHD, autism, child development and adult mental health from the psychology team at eMbrace, Delhi NCR. Updated regularly." property="og:description" />
    <meta content="https://embracelives.com/og-image.png" property="og:image" />
    <meta content="eMbrace Lives" property="og:site_name" />
    <meta content="en_IN" property="og:locale" />
    <meta content="summary_large_image" name="twitter:card" />
    <meta content="Blog | ADHD, Autism &amp; Mental Health Insights | eMbrace" name="twitter:title" />
    <meta content="Clinician-reviewed articles on ADHD, autism, child development and adult mental health from the psychology team at eMbrace, Delhi NCR. Updated regularly." name="twitter:description" />
    <meta content="https://embracelives.com/og-image.png" name="twitter:image" />
    <title>Blog | ADHD, Autism &amp; Mental Health Insights | eMbrace</title>
    <link href="https://fonts.googleapis.com" rel="preconnect" />
    <link href="https://fonts.gstatic.com" rel="preconnect" />
    <link href="/_external/fonts.googleapis.com/css2_4d2f350a.css" rel="stylesheet" />
    <link href="/assets/index-B-kGA3UA.css" rel="stylesheet" />
    <style>
      .breadcrumbs { background: linear-gradient(to right, #f8fafc, #f1f5f9); }
      .breadcrumbs a { color: #234394; transition: color 0.2s; }
      .breadcrumbs a:hover { color: #1a1a2e; text-decoration: underline; }
      .hero-tag { background: linear-gradient(135deg, #234394, #1e3a8a) !important; color: white !important; box-shadow: 0 2px 4px rgba(35,67,148,0.2); }
      .post-card { display: block; background: #fff; border: 1px solid #E0E6F0; border-radius: 1.5rem; padding: 2rem; transition: all 0.25s ease; text-decoration: none; height: 100%; }
      .post-card:hover { border-color: #234394; transform: translateY(-3px); box-shadow: 0 10px 24px rgba(35,67,148,0.1); }
      .post-card__tag { display: inline-block; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #234394; background: #EEF2FF; border-radius: 9999px; padding: 0.3rem 0.85rem; margin-bottom: 1rem; }
      .post-card__title { font-size: 1.25rem; font-weight: 800; color: #1e293b; line-height: 1.35; margin-bottom: 0.75rem; letter-spacing: -0.01em; }
      .post-card:hover .post-card__title { color: #234394; }
      .post-card__excerpt { font-size: 0.95rem; color: #64748b; line-height: 1.7; margin-bottom: 1.25rem; }
      .post-card__meta { font-size: 0.78rem; color: #94a3b8; display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
      .post-card__more { font-size: 0.85rem; font-weight: 700; color: #234394; margin-top: 1rem; display: inline-block; }
      .topic-pill { display: inline-block; font-size: 0.85rem; font-weight: 600; color: #334155; background: #F9FBFF; border: 1px solid #E0E6F0; border-radius: 9999px; padding: 0.5rem 1.1rem; transition: all 0.2s; text-decoration: none; }
      .topic-pill:hover { border-color: #234394; color: #234394; background: #fff; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
      ::-webkit-scrollbar-thumb { background: #c5b9e4; border-radius: 10px; }
      ::-webkit-scrollbar-thumb:hover { background: #a899d3; }
    </style>
    <link href="/assets/lead-magnets.css?v=d67a124c" rel="stylesheet"/>
  <!-- SCHEMA:START (generated by generate-schema.js — do not edit by hand) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageObject",
        "@id": "https://embracelives.com/#logo",
        "url": "https://embracelives.com/assets/Logo-DrHvIBUF.svg",
        "contentUrl": "https://embracelives.com/assets/Logo-DrHvIBUF.svg",
        "caption": "eMbrace"
      },
      {
        "@type": [
          "MedicalBusiness",
          "MedicalOrganization"
        ],
        "@id": "https://embracelives.com/#organization",
        "name": "eMbrace",
        "alternateName": "eMbrace Lives",
        "legalName": "eMbrace, a unit of SMD Wellness",
        "url": "https://embracelives.com/",
        "logo": {
          "@id": "https://embracelives.com/#logo"
        },
        "image": {
          "@id": "https://embracelives.com/#logo"
        },
        "description": "Psychology and mental health practice in Delhi NCR offering evidence-based therapy, assessments and neurodevelopmental care for children, adolescents and adults.",
        "telephone": "+91-9971576800",
        "email": "info@embracelives.com",
        "priceRange": "$$",
        "currenciesAccepted": "INR",
        "areaServed": [
          {
            "@type": "AdministrativeArea",
            "name": "Delhi NCR"
          },
          {
            "@type": "Place",
            "name": "Delhi"
          },
          {
            "@type": "Place",
            "name": "South Delhi"
          },
          {
            "@type": "Place",
            "name": "Saket"
          },
          {
            "@type": "Place",
            "name": "Hauz Khas"
          },
          {
            "@type": "Place",
            "name": "Green Park"
          },
          {
            "@type": "Place",
            "name": "Greater Kailash"
          },
          {
            "@type": "Place",
            "name": "Defence Colony"
          },
          {
            "@type": "Place",
            "name": "Vasant Kunj"
          },
          {
            "@type": "Place",
            "name": "Gurgaon"
          },
          {
            "@type": "Place",
            "name": "Noida"
          }
        ],
        "medicalSpecialty": [
          "Psychiatric",
          "Pediatric"
        ],
        "availableService": [
          {
            "@type": "MedicalTherapy",
            "name": "Child Psychology"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Clinical Psychology"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Autism Assessment"
          },
          {
            "@type": "MedicalTherapy",
            "name": "ADHD Assessment"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Learning Disability Assessment"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Speech and Language Therapy"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Occupational Therapy"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Special Education"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Teen Counselling"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Adult Counselling"
          },
          {
            "@type": "MedicalTherapy",
            "name": "Couples Therapy"
          }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "C-7, Sector C, Pocket 5, Basement, Grand Vasant Kunj",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110070",
          "addressCountry": "IN"
        },
        "location": [
          {
            "@type": "MedicalClinic",
            "@id": "https://embracelives.com/contact-us#vasant-kunj",
            "name": "eMbrace — Vasant Kunj Centre",
            "parentOrganization": {
              "@id": "https://embracelives.com/#organization"
            },
            "telephone": "+91-9971576800",
            "email": "info@embracelives.com",
            "url": "https://embracelives.com/contact-us",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "C-7, Sector C, Pocket 5, Basement, Grand Vasant Kunj",
              "addressLocality": "New Delhi",
              "addressRegion": "Delhi",
              "postalCode": "110070",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "10:00",
                "closes": "18:00"
              }
            ]
          },
          {
            "@type": "MedicalClinic",
            "@id": "https://embracelives.com/contact-us#gurugram",
            "name": "eMbrace — Gurugram Centre",
            "parentOrganization": {
              "@id": "https://embracelives.com/#organization"
            },
            "telephone": "+91-9971576800",
            "email": "info@embracelives.com",
            "url": "https://embracelives.com/contact-us",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "710, Dlf City Court, Mehrauli-Gurgaon Rd, Nathupur, Sector 24",
              "addressLocality": "Gurugram",
              "addressRegion": "Haryana",
              "postalCode": "122002",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "10:00",
                "closes": "18:00"
              }
            ]
          },
          {
            "@type": "MedicalClinic",
            "@id": "https://embracelives.com/contact-us#malviya-nagar",
            "name": "eMbrace — Malviya Nagar Centre",
            "parentOrganization": {
              "@id": "https://embracelives.com/#organization"
            },
            "telephone": "+91-9971576800",
            "email": "info@embracelives.com",
            "url": "https://embracelives.com/contact-us",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "FC-29, Plot No.5, Geetanjali, Near Malviya Nagar Metro Station Gate No.1",
              "addressLocality": "New Delhi",
              "addressRegion": "Delhi",
              "postalCode": "110017",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "10:00",
                "closes": "18:00"
              }
            ]
          }
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            "opens": "10:00",
            "closes": "18:00"
          }
        ],
        "sameAs": [
          "https://www.linkedin.com/company/embracelives/",
          "https://www.instagram.com/embracelives/",
          "https://www.facebook.com/embracelives22/"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://embracelives.com/#website",
        "url": "https://embracelives.com/",
        "name": "eMbrace",
        "publisher": {
          "@id": "https://embracelives.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://embracelives.com/blog/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://embracelives.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://embracelives.com/blog/#webpage",
        "url": "https://embracelives.com/blog/",
        "name": "Blog | ADHD, Autism & Mental Health Insights | eMbrace",
        "isPartOf": {
          "@id": "https://embracelives.com/#website"
        },
        "about": {
          "@id": "https://embracelives.com/#organization"
        },
        "inLanguage": "en-IN",
        "description": "Clinician-reviewed articles on ADHD, autism, child development and adult mental health from the psychology team at eMbrace, Delhi NCR. Updated regularly.",
        "breadcrumb": {
          "@id": "https://embracelives.com/blog/#breadcrumb"
        }
      }
    ]
  }
  </script>
  <!-- SCHEMA:END -->
  </head>
  <body style="overflow: auto">
    <div id="root">
      <?php include __DIR__ . '/../components/header.php'; ?>

      <div class="px-6 md:px-16 py-12 md:py-20 bg-gradient-to-b from-[#E7F7FF] to-white relative overflow-hidden flex items-center justify-center border-b border-[#E0E6F0]">
        <div class="absolute w-24 h-24 bg-purple-200/50 rounded-full -left-10 top-10 hidden md:block"></div>
        <div class="absolute w-32 h-32 bg-blue-100/60 rounded-full -right-12 bottom-5 hidden md:block"></div>
        <div class="w-full max-w-4xl mx-auto text-center">
          <span class="inline-block px-5 py-1.5 text-xs font-bold rounded-full hero-tag mb-5 tracking-wider uppercase shadow-sm">Blog</span>
          <h1 class="text-3xl md:text-5xl font-extrabold text-[#234394] leading-tight mb-4">Insights from the eMbrace Clinical Team</h1>
          <p class="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">Practical, clinician-reviewed writing on ADHD, autism, child development and adult mental health. Written to answer the questions families actually bring us.</p>
        </div>
      </div>

      <div class="py-3 px-6 md:px-16 border-b border-gray-100 text-xs md:text-sm text-gray-500 breadcrumbs">
        <div class="max-w-7xl mx-auto flex items-center gap-2">
          <a class="hover:text-[#234394]" href="/">Home</a>
          <span>/</span>
          <span class="text-gray-800 font-medium">Blog</span>
        </div>
      </div>

      <div class="px-6 md:px-16 py-12 md:py-16 bg-white">
        <div class="max-w-7xl mx-auto">

          <h2 class="text-2xl md:text-3xl font-bold text-[#1e293b] mb-8">Latest articles</h2>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <?php foreach ($posts as $post): ?>
              <?php $postDate = DateTimeImmutable::createFromFormat('!Y-m-d', $post['date'], embrace_publication_timezone()); ?>
              <a class="post-card" href="/blog/<?= htmlspecialchars($post['slug']) ?>">
                <?php if (!empty($post['image'])): ?>
                  <img loading="lazy" decoding="async" src="<?= htmlspecialchars($post['image']) ?>" alt="<?= htmlspecialchars(html_entity_decode($post['title'], ENT_QUOTES, 'UTF-8')) ?>" class="w-full h-48 object-cover rounded-xl mb-4" />
                <?php endif; ?>
                <span class="post-card__tag"><?= $post['tag'] ?></span>
                <h3 class="post-card__title"><?= $post['title'] ?></h3>
                <p class="post-card__excerpt"><?= $post['excerpt'] ?></p>
                <div class="post-card__meta"><span><?= $postDate->format('j F Y') ?></span><span>&middot;</span><span>Reviewed by Dr. Supriya Malik</span></div>
                <span class="post-card__more">Read the article &rsaquo;</span>
              </a>
            <?php endforeach; ?>
          </div>
              <span class="post-card__more">Read the article &rsaquo;</span>
            </a>
          </div>

          <h2 class="text-2xl md:text-3xl font-bold text-[#1e293b] mb-3">Explore by topic</h2>
          <p class="text-gray-600 mb-6 max-w-3xl">Our in-depth resource hubs go further than any single article, covering assessment, therapy and support for each area.</p>
          <div class="flex flex-wrap gap-3 mb-12">
            <a class="topic-pill" href="/adhd/adhd">ADHD</a>
            <a class="topic-pill" href="/autism/autism">Autism</a>
            <a class="topic-pill" href="/learning-disabilities/learning-disabilities">Learning Disabilities</a>
            <a class="topic-pill" href="/speech-therapy/speech-therapy">Speech Therapy</a>
            <a class="topic-pill" href="/occupational-therapy/occupational-therapy">Occupational Therapy</a>
            <a class="topic-pill" href="/teen-mental-health/teen-counselling">Teen Mental Health</a>
            <a class="topic-pill" href="/adult-mental-health/adult-counselling">Adult Mental Health</a>
            <a class="topic-pill" href="/parent-hub/parents">Parent Hub</a>
          </div>

          <div class="bg-[#F9FBFF] border border-[#E0E6F0] rounded-3xl p-8 md:p-10 text-center">
            <h2 class="text-xl md:text-2xl font-bold text-[#1e293b] mb-3">Not sure where to start?</h2>
            <p class="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto">Our free, clinician-built screeners give you an instant sense of whether a formal assessment is worth considering. No sign-up needed.</p>
            <a href="/resources/" class="inline-block bg-[#234394] text-white px-8 py-3 rounded-full hover:bg-blue-800 font-semibold cursor-pointer shadow">
              Try a free screener
            </a>
          </div>

        </div>
      </div>

    <?php include __DIR__ . '/../components/footer.php'; ?>
  </div>
  <script src="/assets/interactive.js"></script>
  <script src="/assets/lead-magnets.js?v=b6c0300c"></script>
</body>
</html>
