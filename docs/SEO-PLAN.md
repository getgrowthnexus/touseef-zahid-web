# Search plan: "Touseef Zahid" (SEO, AEO, GEO)

Goal: page one for "Touseef Zahid" and its other spellings, across web, image,
video and AI answers (Google, Bing, ChatGPT, Perplexity, Gemini, Copilot).

Nobody can guarantee a ranking. What decides it for a personal name is one
thing: whether search engines are sure *which* Touseef Zahid a page is about,
and that the sources agree. Everything below serves that.

## Where things stand (research, 10 Dec 2026)

| Search | What ranks today | Read |
| --- | --- | --- |
| Touseef Zahid | ZoomInfo (a QA consultant in the US), a Bahrain cricket roster, then touseefzahid.com and getgrowthnexus.com/about | Winnable. You already rank; the other results are thin pages about other people. |
| Tauseef Zahid | Wikipedia: Rana Zahid Tauseef (politician, ex-mayor of Faisalabad) and its mirrors | Hard. Wikipedia wins until our pages carry the spelling and other sites link it to you. |
| Toseef / Tausif / Tasif Zahid | Unrelated academics and LinkedIn profiles; no strong owner | Winnable once the spellings appear on your pages. |

The search index still shows an older version of the home page
("Freelancer, Entrepreneur & Founder…", "200+ projects shipped"). A recrawl
fixes that (step 1 below).

## Done on the site (this PR)

- **Other spellings.** Person `alternateName` now lists Tauseef Zahid, Toseef
  Zahid, Tausif Zahid, Tasif Zahid and Touseef Zaheed. A new FAQ answer
  carries the same spellings as visible text, which is what Google needs to
  match a typed spelling to the page. llms.txt lists them for AI crawlers and
  says Rana Zahid Tauseef is a different person.
- **Share image on every page.** /about, /career, /faq, /press and
  /get-in-touch had no `og:image` or `twitter:image`, so links shared on
  LinkedIn, WhatsApp or X showed no picture. Fixed.
- **IndexNow.** Key file plus `scripts/indexnow.mjs`. One run after a deploy
  tells Bing (and so ChatGPT search and Copilot), Yandex, Seznam and Naver
  to recrawl in hours.
- Already in place from before: canonical www host, sitemap with image
  entries, Person / WebSite / ProfilePage / FAQPage / Breadcrumb JSON-LD,
  `sameAs` links to onemanprophecy.com, Instagram, GitHub and
  getgrowthnexus.com/about, open robots for all crawlers including AI ones,
  llms.txt, files named after the person.

## Full on-site pass (second commit)

### Focus keyword per page

| Page | Focus keyword | `<title>` |
| --- | --- | --- |
| / | Touseef Zahid | Touseef Zahid — Entrepreneur & Lead Developer |
| /about | about Touseef Zahid, Touseef Zahid video | About Touseef Zahid — Developer & Founder of Growth Nexus |
| /career | Touseef Zahid career | Touseef Zahid — Career, Roles & Shipped Work |
| /faq | who is Touseef Zahid (+ spellings) | Who is Touseef Zahid? — Questions & Answers |
| /press | Touseef Zahid bio, photos | Touseef Zahid — Press Kit, Bio & Photos |
| /get-in-touch | contact Touseef Zahid | Contact Touseef Zahid — Get in touch |

Every title leads with the name. Descriptions are 125–160 characters and
say "Rahim Yar Khan, Pakistan" in full, not "RYK, PK".

### Video
- 30-second intro (`public/video/touseef-zahid-intro.mp4`, 1.9 MB) on
  /about, with a visible transcript, `VideoObject` schema, `og:video`, and a
  video-sitemap entry. Made with Remotion from facts on the site; source in
  `tools/video`.
- Vertical cut (`touseef-zahid-intro-vertical.mp4`) ready to upload to
  YouTube Shorts, Instagram Reels and LinkedIn.

### Images
- Four graphics named for search (name card, founder of Growth Nexus, career
  timeline, tech stack) in the press kit, with descriptive alt text and
  image-sitemap entries.
- A share card for each page, labelled with that page's name.
- No empty alt text left: the home portrait reads "Portrait of Touseef
  Zahid", and the Growth Nexus logo names the studio and its founder.

### Structured data
- Home: Person + WebSite, plus an ItemList of the six products, each a
  CreativeWork credited to the Person.
- /about: ProfilePage + VideoObject. The Person's `subjectOf` points at the
  video.
- /career: AboutPage. /get-in-touch: ContactPage. Both previously had only a
  breadcrumb.

### llms.txt
Adds the shipped products with links, the video and press-image links, and
quotable answers for the main questions.

## What only you can do, in order

These need your accounts or your face. Each one adds a source that agrees
with the site, and that agreement is what moves a name up.

1. **Google Search Console** (already verified): Sitemaps → submit
   `https://www.touseefzahid.com/sitemap.xml`. Then URL inspection →
   "Request indexing" for `/`, `/about`, `/faq`, `/press`.
2. **Bing Webmaster Tools**: sign in, "Import from Google Search Console".
   Bing feeds ChatGPT search and Copilot.
3. **LinkedIn**: profile named exactly "Touseef Zahid", headline matching
   the site ("Entrepreneur & Lead Developer · Founder, Growth Nexus"),
   website field = touseefzahid.com, the same portrait. LinkedIn usually
   ranks top three for a name.
4. **YouTube** (for the Videos tab): a channel named "Touseef Zahid".
   Upload `public/video/touseef-zahid-intro.mp4` titled "Touseef Zahid —
   Entrepreneur & Lead Developer, founder of Growth Nexus", with
   touseefzahid.com in the first line of the description. Upload the vertical
   cut as a Short, and to Instagram Reels and LinkedIn. Send me the YouTube
   link and I'll add it to `sameAs`. A talking-to-camera video of you, made
   later, would do even better.
5. **More real photos** (for the Images tab): 3–5 genuine photos of you
   (working, speaking, portrait). The new graphics help, but Google Images
   ranks real photos of a person first, and only you can supply those. Send them and I'll add them with
   name-based filenames, alt text and image-sitemap entries.
6. **X / Twitter, Medium or dev.to, Crunchbase** (person + Growth Nexus
   organisation): same name, same bio, link back to the site.
7. **GitHub**: the linked account is `infogrowthnexus-tech`. Set its display
   name to "Touseef Zahid", or create a personal account under your name.
8. **Wikidata**: once 2–3 independent sources mention you (press,
   interview, podcast, directory listing), create an item. It is the main
   input to Google's Knowledge Panel. Not before that point, or it gets
   deleted.
9. **Knowledge Panel**: when a panel appears for your name, claim it with
   "Get verified" in Google Search.
10. **Mentions on other sites**: guest posts, podcast appearances, local
   Pakistani tech press, Clutch or GoodFirms listings for Growth Nexus that
   name you as founder. Real mentions only.

Each time a profile goes live, tell me. I'll add it to `sameAs` in
`src/content/links.ts` so the sites and the profile point at one entity.

## Ideas that need your yes

- **A short writing section** (`/notes`): 1–2 posts a month on what you
  build. Fresh pages under your name are the strongest long-term signal, and
  AI engines quote articles more often than bio pages.
- **Your name in Urdu script** (e.g. توصیف زاہد) in the schema and on /faq.
  It catches searches typed in Urdu, but only you can confirm the spelling.

## Routine after each content deploy

```bash
node scripts/indexnow.mjs
```

Then bump the page's date in `src/app/sitemap.ts` (content changes only).
