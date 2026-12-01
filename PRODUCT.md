# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Atadjanov & Umarov family members and future generations** visiting to watch the documentary, preserve family history, and share Alikhan Rakhmatovich Atadjanov's story across English, Russian, Uzbek, French, and Spanish.
- **Historians, researchers, and curious readers** exploring Uzbekistan's Soviet and post-independence gas industry, Soyuzuzbekgazprom, Gosplan, Kashkadarya, the Ministry of Labour (1991–1995), and contemporary Daimler-Benz / DITGAS sources.

## Product Purpose

A permanent digital memorial and documentary archive honoring **Alikhan Rakhmatovich Atadjanov (1938–2023)** — Architect of Uzbekistan's Gas Industry and Deputy Prime Minister. Success means a visitor immediately feels the gravity, dignity, and warmth of his life's work, can watch or open the documentary (*The Blue Fuel* / *Голубое топливо*) effortlessly, and can explore his career, archival photographs, verified historical sources, and family legacy without friction.

## Positioning

Unlike a generic biography page or Wikipedia mirror, this memorial pairs **untouched primary family photographs** (including his 1979 Soyuzuzbekgazprom office with the Uzbekistan gas pipeline wall map, 1964 Saratov gas appliances photograph, Viktor Chernomyrdin archive photograph, Windsor Castle congress photograph, and Sharaf Rashidov field inspection photograph) with an **original two-language documentary film** (*The Blue Fuel* EN 22 min / *Голубое топливо* RU 24 min) featuring word-by-word synchronized transcripts (`/film/en/`, `/film/ru/`) and strictly attributed historical records (CIA Directory of Soviet Officials, Narkhoz SSSR output statistics, Daimler-Benz 1992/1995 annual reports, *Za Rulem* April 1999).

## Operating Context

- Plain static HTML/CSS/JavaScript deployed on Vercel (`https://alikhan-atadjanov.com`), zero build step, no framework dependencies.
- Sits as a sibling memorial alongside `amin-niyazov.com`, `giyas-umarov.com`, and `gulam-babodjanov.com`, and must pair seamlessly with the dedicated `/film/en/` and `/film/ru/` screening room pages already deployed on this domain.
- Supports 5 interface languages (`en`, `ru`, `uz`, `fr`, `es`), dark and light themes (`localStorage.theme`), URL `?lang=` parameter, and full lightbox photograph inspection.

## Capabilities and Constraints

- **Preserve 100% of factual content, historical nuance, and all 5 languages (EN, RU, UZ, FR, ES)**: especially the careful distinction in the Germany/DITGAS chapter between family recollections and contemporary corporate records (never claim unverified Nord Stream titles or pipeline assignments).
- **Preserve untouched archival photographs**: show real photographs as they are; never alter, AI-recolor, or fabricate faces.
- **Preserve working integrations**: Vercel Web Analytics, Vercel Speed Insights, embedded documentary player with EN/RU switcher, `/film/en/` and `/film/ru/` links + one-click shareable URL copy button, lightbox gallery, and `?lang=` deep-linking.

## Brand Commitments

- **Subject**: Alikhan Rakhmatovich Atadjanov (Алихан Рахматович Атаджанов), 29 September 1938 – 20 April 2023.
- **Visual lineage**: Distinct gas-industry archival monograph — dark navy, brass/gold, and blueprint-cartography world that pairs seamlessly with `/film/en/` and `/film/ru/` and sits as a worthy sibling to `amin-niyazov.com`.
- **Two strategic emphases to compare in the comp round**: (1) Documentary-forward archival monograph balancing narrative, real gas-industry data, primary sources, and family legacy; and (2) Documentary & visual showcase with dramatic archival photography and lighter, airier prose.

## Evidence on Hand

- `photos/office-1979-desk.jpg` — At his desk as Head of Soyuzuzbekgazprom (c. 1979–82)
- `photos/office-1979-map.jpg` — At his desk with the Uzbekistan gas pipeline wall map behind him (1979)
- `photos/young-atadjanov-gas-equipment.jpg` — Saratov gas appliances conference (April 1, 1964)
- `photos/chernomyrdin-atadjanov-1985.jpg` — With Viktor Chernomyrdin, USSR Minister of Gas Industry (c. 1985–89)
- `photos/windsor-castle-1985.jpg` — World Gas Congress reception, England (c. 1976 / 1985–86)
- `photos/rashidov-atadjanov-field.jpg` — Field inspection with Sharaf Rashidov
- `posters/blue-fuel-en.jpg` & `posters/blue-fuel-ru.jpg` — Documentary title cards
- `film/en/`, `film/ru/`, `film/transcript-en.json`, `film/transcript-ru.json` — Live documentary screening rooms with 11 chapters and word-by-word synced transcripts
- Verified historical metrics from the documentary & Narkhoz SSSR: Uzbek SSR gas output (0.45 bn m³ in 1960 → 16.5 in 1965 → 32.1 in 1970 → 37.2 in 1975), 2.5 million homes heated across >20,000 km of pipe by 1982, 80+ cities & towns, 134 district centers, 640 state farms & 840 collective farms.
- Contemporary source links: Daimler-Benz 1992 & 1995 annual reports, *Za Rulem* April 1999 p. 60, Wikipedia.

## Product Principles

1. **Dignity and historical precision first**: Every claim, date, and distinction between family memory and archival record must be visually clear and trustworthy.
2. **Untouched archival truth**: Real family photographs and primary documents are the emotional and visual centerpiece — never replaced with synthetic faces or decorative filler.
3. **Seamless film-to-monograph continuity**: Moving between the homepage and `/film/en/` or `/film/ru/` should feel like turning a page inside the same beautifully bound volume.
4. **Effortless multilingual reading**: Switching between English, Russian, Uzbek, French, and Spanish must feel instantaneous and typographically native across both dark and light themes.
5. **Fast, resilient, zero-dependency static craft**: Pure HTML, CSS, and vanilla JS that loads instantaneously on any phone or desktop.
