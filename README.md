# House Affair: houseaffair.in

Next.js 16 rebuild of houseaffair.in (previously Django). Fully static, deploys to Vercel, no backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (235 prerendered routes)
```

## Deploy on Vercel

1. Push this folder to a GitHub repo and import it in Vercel (framework: Next.js, no settings to change).
2. Add environment variables from `.env.example` (at minimum `NEXT_PUBLIC_WEB3FORMS_KEY`).
3. Attach `houseaffair.in` (and `www`, redirected to the apex) under Project → Domains, then redeploy.
4. Submit `https://houseaffair.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Contact form → email

`src/components/ContactForm.tsx` posts straight from the browser:
- **Web3Forms** when `NEXT_PUBLIC_WEB3FORMS_KEY` is set (create the key at web3forms.com with the inbox that should receive leads).
- **FormSubmit** otherwise, to `houseaffairinfo@gmail.com`. The first submission sends an activation email; click it once.

## Where things live

| What | Where |
|---|---|
| Business details, areas, services, testimonials, gallery | `src/lib/site.ts` |
| 100 Insights articles (Markdown + frontmatter) | `content/insights/*.md` |
| Article writing brief and verified facts | `content/BRIEF.md` |
| Article checker | `node content/validate.mjs [slug…]` |
| JSON-LD schema builders | `src/lib/schema.ts` |
| Glossary terms, infrastructure timeline, area comparison, footer guides | `src/lib/site.ts` (`GLOSSARY`, `TIMELINE`, `AREA_COMPARE`, `POPULAR_GUIDES`) |
| Calculators | `src/components/tools/` (rates at the top of each file) |
| Motion | `src/components/Reveal.tsx`, `CountUp.tsx`, motion section at the end of `src/app/globals.css` |
| Area map graphic | `src/components/AreaMap.tsx` |
| Images | `public/images/v2/` (AI-generated, representative; swap for real project photos when available) |
| Sitemap, robots, llms.txt, OG images | `src/app/sitemap.ts`, `robots.ts`, `llms.txt/`, `llms-full.txt/`, `**/opengraph-image.tsx` |

### Adding an article
Create `content/insights/<slug>.md` with the same frontmatter as the others (see `content/BRIEF.md`), run `node content/validate.mjs <slug>`, commit. It appears on `/insights/`, its area page, the sitemap and llms.txt automatically. (Add the slug to `content/plan.json` first so the validator accepts it.)

## Motion and accessibility
Scroll-reveal, counters, Ken Burns heroes, a self-drawing roofline and map, a marching metro line, and page-to-page view transitions. All content stays in the HTML (motion only hides it after JS loads), and everything is switched off for visitors who set "reduce motion".

## SEO / AEO / GEO built in
- Unique title, description and canonical on every page; trailing-slash URLs kept from the old site, with 308 redirects for legacy paths.
- JSON-LD: RealEstateAgent (LocalBusiness) with address, hours, area served and socials; WebSite; BreadcrumbList; BlogPosting; FAQPage; Service; Place; ItemList; ImageGallery.
- Each article opens with a 40–60 word "Quick answer" and key takeaways (speakable markup) and closes with FAQs: the formats answer engines quote.
- Five area hub pages and four service pages, densely interlinked with the 100 articles.
- `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…); `/llms.txt` and `/llms-full.txt` give AI assistants a clean map and summary of the site.
- Generated Open Graph images for the site, every area and every article.
