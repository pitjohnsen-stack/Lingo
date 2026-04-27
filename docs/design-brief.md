# Lingvo — Design Brief for Claude

This file is a ready-to-paste prompt for Claude (claude.ai or Claude Code).
It gives Claude full brand context so it can generate landing pages,
dashboard mockups, or component libraries that fit Lingvo's identity.

---

## Prompt 1 — Landing page

> Copy everything between the dashed lines into Claude.

---

You are designing the marketing landing page for **Lingvo**.

## Hva er Lingvo (produktoppsummering)

Lingvo er en norskutviklet SaaS som gjør et hvilket som helst nettsted
flerspråklig på 5 minutter. Kunden limer inn én `<script>`-tag i `<head>`
på nettstedet sitt, og snippet-en oversetter all synlig tekst — inkludert
sidetittel, meta-beskrivelse, alt-tekst og dynamisk innhold lastet av
React/Vue — automatisk via Google Gemini AI. Oversettelsene caches på edge
(Cloudflare KV) slik at gjentatte besøk er millisekund-raske.

I tillegg får kunden tilgang til et kontrollpanel der de kan:
- Velge målspråk (lansering: engelsk, svensk, dansk, tysk, fransk, spansk,
  italiensk, polsk)
- Overstyre AI-oversettelser manuelt på enkelte fraser
- Bygge et glossar (egne termer som alltid skal oversettes likt)
- Sette eksklusjonsregler (CSS-selektorer som ikke skal oversettes — f.eks.
  produktkoder, varemerker)
- Se ord-bruk og fakturering med norsk MVA

**Kjernevalgene som skiller Lingvo fra konkurrentene (Weglot, Polylang):**
1. Norsk grensesnitt, norsk support, fakturering i NOK med MVA
2. 100 % EU-hostet (Cloudflare EU) — data forlater aldri Europa
3. BYOK (Bring Your Own Key) — kunden kan bruke egen Gemini-nøkkel og
   betale Google direkte. Lingvo tar bare en flat SaaS-fee. Total kostnad
   typisk halvparten av Weglot.
4. Fungerer på alle plattformer (WordPress, Shopify, Squarespace, Wix,
   Framer, Webflow, Next.js, custom HTML) via samme snippet — ingen
   plugin-installasjon nødvendig.

**Mål-kunder:** Norske SMB-er (1–50 ansatte) som trenger flerspråklig
nettsted, og digitale byråer som leverer flerspråklighet som tjeneste til
sluttkunder.

**Pris-tiers:** Gratis (1 språk, 5 000 ord) / Starter 199 kr/mnd / Vekst
499 kr/mnd / Pro BYOK 299 kr/mnd / Byrå 1 499 kr/mnd.

## Brand positioning

- **Tagline:** "Gjør nettstedet ditt flerspråklig på 5 minutter"
- **Wedge against competitors (Weglot, Polylang):** Norwegian UI, NOK billing
  with MVA, EU-only data residency, BYOK pricing (customer brings own Gemini key
  for half the cost of competitors)
- **Audience:** Norwegian SMBs (1–50 employees) and digital agencies. Founder-led,
  bootstrapped — feels closer than the global competitors.
- **Voice:** Direct, professional, calm. No marketing hyperbole. "Norsk klarhet" —
  short sentences, concrete benefits, zero buzzwords. Speak the language your
  user actually uses.

## Visual direction — modern, refined, slightly editorial

- **Aesthetic reference:** Linear, Vercel, Stripe — but warmer and a bit more
  Scandinavian. Not Silicon Valley cold-tech. Think generous whitespace,
  considered typography, restrained color, sharp details.
- **NOT this:** stock illustrations, gradients-everywhere, neon, glassmorphism,
  3D blobs, cartoon mascots.

## Typography (the centerpiece)

- **Display / headlines:** Use a refined modern serif or a distinctive sans with
  character. Pick ONE:
  - **Fraunces** (Google Fonts, free) — soft modern serif, expressive optical sizes
  - **Editorial New** (Pangram Pangram, free for personal/commercial under their
    license) — high-contrast modern serif, very editorial
  - **Tobias** (Klim, paid) — workhorse contemporary serif
  - **Söhne Breit** or **Geist** — if you prefer a confident modern sans for headlines
- **Body:** **Inter**, **Geist**, or **General Sans** — clean, neutral, excellent
  Norwegian character support (æ ø å)
- **Mono (for code samples):** **JetBrains Mono** or **Geist Mono**
- Use generous line-height (1.5–1.7 on body), tight tracking on display, and
  large display sizes (clamp(3rem, 7vw, 6rem) on hero h1).

## Color palette

- **Background:** off-white #FAFAF7 or warm paper #F5F2EB
- **Ink:** near-black #0F0F10 (not pure black)
- **Accent:** ONE saturated color used sparingly — pick from:
  - Deep Norwegian blue #1E3A8A
  - Forest green #15634D
  - Burned orange #C2410C
- **Subtle support:** a single neutral gray #6B6B6B for secondary text
- That's it. No five-color rainbow.

## Page structure

1. **Nav bar:** Lingvo wordmark left, links (Funksjoner, Priser, Dokumentasjon,
   Logg inn) right, "Start gratis" CTA button right-most
2. **Hero:** Large display headline ("Gjør nettstedet ditt flerspråklig på 5
   minutter"), short subheading (1 sentence), primary CTA + secondary "Se demo"
   link, a small code snippet showing the `<script>` tag installation
3. **Social proof strip:** "Brukt av X+ norske bedrifter" + 4–6 logo placeholders
   in monochrome
4. **Three-up benefits:** "Lim inn én linje. Få 8 språk." / "Norsk faktura,
   norsk MVA." / "Data forlater aldri EU." Each with a small icon (use
   monoline strokes, not filled), short headline, 1–2 sentences.
5. **How it works:** 3-step horizontal timeline. Code mockup showing the snippet,
   then a browser frame showing translation, then a dashboard preview.
6. **Pricing table:** 4 tiers (Gratis / Starter 199 / Vekst 499 / Pro BYOK 299).
   Highlight Vekst as recommended. Show prices in NOK eks. mva.
7. **FAQ accordion:** 6–8 questions in Norwegian about SEO, data privacy,
   BYOK, language support, cancellation, Weglot comparison
8. **Footer:** wordmark, columns for Produkt / Selskap / Juridisk / Språk
   selector, copyright, EU-flag + "Hostet i EU" badge

## Output

Build this as a single React + Tailwind component (or Next.js page). Use
shadcn/ui primitives where helpful. Make it work in light mode (dark mode is
phase 2). Mobile-first, breakpoints at 768/1024/1280. Use real Norwegian copy
throughout (not lorem ipsum). Show the design in an artifact.

After the first version, I'll iterate on hero, then pricing, then footer.

---

## Prompt 2 — Dashboard

> Copy everything between the dashed lines into Claude after the landing page is approved.

---

Now design the **Lingvo customer dashboard**. Same brand system as the landing
page (typography, colors, voice).

## Hva dashbordet er for (kort oppsummering)

Lingvo er en SaaS som gjør nettsteder flerspråklige via én `<script>`-tag
som AI-oversetter all tekst på siden. Kunden bruker dashbordet til å:
- Koble til nettstedet sitt og hente snippet-koden
- Velge hvilke språk siden skal oversettes til
- Redigere AI-oversettelsene manuelt der Gemini bommer (fagterminologi,
  varemerker, idiomer)
- Bygge glossar og eksklusjonsregler
- Eventuelt koble til egen Gemini API-nøkkel (BYOK-tier)
- Se ord-bruk, planendring og norske MVA-kvitteringer

Hovedbrukeren er en travel SMB-eier eller markedsmedarbeider — ikke en
utvikler. Dashbordet skal føles roligere og mer kuratert enn typiske
dev-tools, men fortsatt presisjonspreget.

## Layout

- **Left sidebar (sticky, 240px):** Lingvo wordmark, primary nav (Oversettelser,
  Glossar, Eksklusjoner, Innstillinger, Fakturering), workspace switcher at top
  if customer has multiple sites, account menu at bottom
- **Top bar (60px):** breadcrumb left, search center (cmd+k), notifications +
  avatar right
- **Main canvas:** generous padding, single-column layout, max-width 1100px

## Key screens (build all of them)

1. **Onboarding step 1 — Connect site:** ask for nettsted-URL, show generated
   `<script>` snippet in a copy-able code block, with a "Verifiser tilkobling"
   button that animates a checkmark when the snippet has phoned home
2. **Onboarding step 2 — Choose languages:** grid of 8 language cards (en, sv,
   da, de, fr, es, it, pl) with flags as small monoline marks (NOT cartoon
   flags), checkbox to select. "Lagre og fortsett" button.
3. **Translations dashboard (main screen):** Table of source phrases with
   columns: Source (Norwegian) | English | Swedish | Status | Last edited.
   Inline edit: click a cell, it becomes a textarea; save with cmd+enter.
   Filter bar above (by language, by status: AI-generated / Edited / Needs
   review). Bulk actions toolbar appears when rows selected.
4. **Glossar:** simple table — Source term | Forced translation per language.
   Add new term inline.
5. **Eksklusjoner:** list of CSS selectors (e.g., `.product-code`,
   `[data-sku]`) with regex preview.
6. **Innstillinger → BYOK:** input field for Gemini API key (masked), test
   button, "Kostnadsestimat per måned" calculator
7. **Fakturering:** plan card showing current tier with usage bars (X / Y ord
   denne måneden), "Endre plan" button, invoice history table with PDF download
   icons, payment method on file

## Components to nail

- **Code block:** dark theme (#0F0F10 bg), JetBrains Mono, copy button top-right
  that flashes "Kopiert" for 2s, syntax highlighting in muted accent color
- **Tables:** thin row dividers (#E8E5DD), no zebra striping, hover state with
  subtle bg shift, sticky header on long lists
- **Empty states:** small monoline illustration + helpful sentence + primary
  action button. Norwegian copy: "Ingen oversettelser ennå. Koble til et
  nettsted for å begynne."
- **Form inputs:** thin border, ample padding (12px vertical), focus ring in
  accent color, helper text in 13px gray below
- **Buttons:** Primary (filled accent), Secondary (border + transparent),
  Ghost (text only). All with subtle scale-down on press, no fancy gradients.
- **Toasts:** top-right, slide in from right, ink text on near-white bg with
  thin accent left border (4px), 4s auto-dismiss

## Output

Build this as a multi-page React + Tailwind project with routing. Use shadcn/ui
primitives. Use real Norwegian copy. Show me the dashboard home screen first,
then I'll review and ask for the rest.

---

## Prompt 3 — Logo & wordmark (when ready)

> Use this once you have a basic design vibe locked in.

---

Design a wordmark for **Lingvo**.

## Kort om produktet
Lingvo er en norskutviklet SaaS som gjør nettsteder flerspråklige via én
`<script>`-tag og AI (Google Gemini). Norsk-først, EU-hostet, BYOK-pris.
Målgruppen er norske SMB-er og byråer.

## Brief

- Lowercase wordmark, single weight, no icon (keep it pure typography)
- Pick a custom-feeling typeface: lightly modified geometric sans, OR a sharp
  modern serif with the dot of "i" replaced by a small accent mark suggesting
  "language" / accents (à é ø)
- Single color (the brand accent against off-white background)
- Provide three variants: full wordmark, wordmark + tagline, square favicon
- Render at 48px, 24px, 16px to verify legibility
- Pair with a 4-letter abbreviation "LV" mark for app icons

Do NOT use:
- Globes, speech bubbles, flags
- Gradients, glow, 3D
- Cute mascots or characters

Show me 3–5 concept directions side-by-side as SVG in an artifact.

---

## How to use this file

1. Open Claude.ai (Sonnet or Opus, latest)
2. Start a new conversation
3. Paste **Prompt 1** verbatim
4. Iterate — ask Claude to refine sections you don't like ("more editorial,
   bigger headline, less spacing")
5. When happy, save the React code or screenshots
6. Start a new conversation, paste **Prompt 2** for the dashboard
7. Use **Prompt 3** when you want a real logo
