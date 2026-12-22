# Leader — Technology Solutions (static website)

A five-section company website for a technology company, built as a first-year MIS
college project. Plain HTML, CSS and JavaScript: no framework, no build step, no
internet connection needed to run it.

## Pages

Arabic is the main version of the site. English sits on its own path and is linked
from the globe button in the header.

| Path | Language | Direction |
|------|----------|-----------|
| `index.html` (site root) | Arabic, the main version | RTL |
| `services/<name>.html` | Arabic service pages | RTL |
| `en/index.html` | English home | LTR |
| `en/services/<name>.html` | English service pages | LTR |
| `ar.html`, `ar/services/<name>.html` | Old Arabic links, they redirect to the new paths | RTL |

The globe button on every page points at the same page in the other language, so a
visitor on the Arabic cybersecurity page lands on the English cybersecurity page, not
the home page.

## Sections

1. Hero with the main message and two calls to action
2. Services: nine service cards with icons
3. About: company paragraph, four headline numbers, three value cards
4. Work: three sample projects
5. Process: four steps from idea to running system
6. FAQ: four collapsible questions
7. Contact: form with validation, plus contact details
8. Footer: brand, quick links, contact, copyright

## Features

- Responsive layout: one column on phones, two on tablets, three on desktop
- Sticky header, mobile menu with open/close state, active link while scrolling
- Sections fade in as they enter the screen, headline numbers count up
- Contact form checks the fields in the browser and shows a confirmation
  (nothing is sent anywhere, there is no server)
- Arabic version switches the whole layout to RTL
- Self-hosted Cairo font, so the design is identical offline
- Keyboard accessible: skip link, visible focus rings, `aria-expanded` on the menu
- Respects `prefers-reduced-motion`

## Files

```
index.html              Arabic home (site root)
services/*.html         Arabic service pages (nine)
en/index.html           English home
en/services/*.html      English service pages (nine)
ar.html, ar/services/   old Arabic paths, kept as redirects so old links still work
styles.css              all styling (design tokens at the top)
script.js               menu, scroll reveal, counters, form validation
enhance.js              theme toggle, typing headline, canvas, counters, estimator
img/                    photos used by the hero, About and Work sections
*.woff2                 Cairo and Sora fonts, self-hosted
favicon.svg             logo mark used as the browser icon
```

## Open it

Open `index.html` (Arabic) or `en/index.html` (English), or from a terminal in this folder:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000>.

## What to edit before submitting

Placeholder content that is not real yet:

- **Contact details**: the real ones are set now: `+20 155 920 7844` and
  `Loran, Alexandria, Egypt`, with the contact person named in the contact card. The email
  was removed from the site on the owner's request. If any value changes, search for the old
  one across all pages.
- **The numbers** in the About section (`120+`, `8 yrs`, `90+`, `99%`) are set in
  `index.html` / `ar.html` on the `data-count` attributes.
- **The three projects** in the Work section are examples, not real clients.
- **Company name**: search for `Leader` (English) and `ليدر` (Arabic).

Colors live at the top of `styles.css` in `:root` — change `--teal` and `--ink`
to re-skin the whole site.

---

## نسخة عربية

`ar.html` هي نسخة عربية كاملة من نفس الموقع (اتجاه RTL)، ومربوطة بزر «العربية» في الهيدر.
النسخة الإنجليزية `index.html` هي الأساس.

## ملاحظة

كل البيانات (التليفون، الإيميل، الأرقام، المشاريع) أمثلة للعرض وليست حقيقية.
نموذج التواصل لا يرسل بيانات لأي سيرفر.

## Service pages

Each service card on the home page opens its own page under `services/`:

| Page | File |
| --- | --- |
| Web development | `services/web-development.html` |
| Mobile applications | `services/mobile-applications.html` |
| Cybersecurity | `services/cybersecurity.html` |
| Networks & infrastructure | `services/networks-infrastructure.html` |
| Cloud solutions | `services/cloud-solutions.html` |
| IT support & maintenance | `services/it-support.html` |
| Software & business systems | `services/business-systems.html` |
| CCTV & surveillance | `services/cctv-surveillance.html` |
| AI & automation | `services/ai-automation.html` |

Each page has: a short intro, quick facts (timeline, team, pricing model), what is included,
the step by step process with typical durations, what you receive, how it is priced,
five questions and answers, and a short note listing the real providers whose published
service descriptions informed the content.

## Interaction layer (enhance.js)

- Light / dark mode toggle in the header on every page. The choice is saved in the browser.
- Typing effect on the hero headline (skipped when the visitor prefers reduced motion).
- Animated network canvas behind the hero photo.
- Key numbers under the hero count up when they scroll into view.
- Technology marquee strip under the hero. Text names only, no company logos.
- Five step process timeline.
- Project estimator: type of work + size + add-ons produce an indicative range in EGP.
- Floating WhatsApp button and the estimator button.

### The WhatsApp number

The real number lives in one place: the `data-whatsapp` attribute on the `<html>` tag of each
page (`201559207844`, international format with no plus or spaces). The floating button and the
project estimator build their `wa.me` links from that value, and the footer phone shows the same
number. To change it later, replace the value in every page.

The script still guards the old placeholder (`201000000000`): if that value is ever set back, the
buttons show a short note instead of opening a chat, so no visitor lands on a stranger's number.
