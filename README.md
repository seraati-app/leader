# Leader — Technology Solutions (static website)

A five-section company website for a technology company, built as a first-year MIS
college project. Plain HTML, CSS and JavaScript: no framework, no build step, no
internet connection needed to run it.

## Pages

| File | Language | Direction |
|------|----------|-----------|
| `index.html` | English (the delivered version) | LTR |
| `ar.html` | Arabic translation, linked from the globe button | RTL |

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
index.html            English page
ar.html               Arabic page
styles.css            all styling (design tokens at the top)
script.js             menu, scroll reveal, counters, form validation
assets/fonts/         Cairo font (woff2, self-hosted)
assets/favicon.svg    logo mark used as the browser icon
```

## Open it

Double-click `index.html`, or from a terminal in this folder:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000>.

## What to edit before submitting

Placeholder content that is not real yet:

- **Company contact details**: `hello@leader.tech` and `0100 000 0000` appear in the
  contact section and the footer of both pages. Replace them with real ones.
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
