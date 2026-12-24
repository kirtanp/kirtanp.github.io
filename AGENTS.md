# AGENTS.md

Guidance for AI agents working on Kirtan Padh's personal website.

## Where the information is

`website-content.txt` has the basic information for the site: bio, links, projects, publications, policy work, experience and available photos. Read it before writing any copy.

- It is raw material, not website copy. Cut from it, and don't invent facts that aren't in it.
- Items tagged `[CHECK n]` need Kirtan's confirmation before they go on the site. Section 16 explains each one.
- Section 18 lists what must stay off the site. Follow it.
- It is git-ignored, as are `applications/` and `starter-academic/`, because they hold private material. Never commit them.

## Keeping this file current

When Kirtan asks for something or makes a decision in chat, add it to the request log below, with the date. If it changes what the site should be, update "Current direction" too. Record what was asked, not guesses about why. This repo is for a public website, so leave out anything private.

## Current direction

- Chosen design: homepage A (photo, bio in the middle, social links on the side) with the green background from C and a round photo.
- Dark background with some colour. Simple and unique.
- Homepage: simple, with a photo, a brief description, and social links on the side. It must not lead with a strong commitment to one specific position or topic.
- Structure: five tabs on every page (About, Research, Projects, Policy, CV). Approved "for now" on 2026-12-24.
- Don't link an X account. The CV leaves out some items on purpose, so ask before adding one from `website-content.txt`.
- It must be coherent and professional. Don't highlight projects at random: each tab has an entry rule, listed in `PLAN.md`.
- The playful, interactive elements don't go on the homepage. They are on Research, where each explains a theme.

The detailed plan is in `PLAN.md`. The site is live at https://kirtanp.github.io/. Every push to `master` publishes it, so don't push without Kirtan's approval.

Design mockups: https://claude.ai/artifact/BNsFwBaM3zzSgM2JEBgqRP (private to Kirtan)

## The site

Built with [Astro](https://astro.build). Needs Node 22.23.4 or newer. The reasons for each technical choice are in `PLAN.md`, under "How it is built".

Prefer what is easiest to maintain and current. Don't copy the setup of Kirtan's older sites, and don't add a dependency when a few lines will do.

```bash
npm install
npm run dev      # local site with live reload
npm run build    # checks types and content, then builds into dist/
npm run preview  # serves dist/
```

- Content is in `src/data/`: `research.ts`, `projects.ts`, `policy.ts`, `cv.ts`, and `site.ts` for tabs, email and profile links. The bio is in `src/pages/index.astro`.
- `src/lib/bounds.ts` computes the slider on Research, and `src/lib/dots.ts` draws the audit result. The audit numbers are real and cited in that file, so don't change them for looks.
- Each component and page has its own styles at the bottom of its file. `src/styles/global.css` holds only colours and basics.
- `.github/workflows/deploy.yml` deploys on every push to `master`, through the repo's Pages source, GitHub Actions.
- `public/preview.png` is the image shown when a link is shared. It is a picture of the photo and name, so remake it if either changes.

## Request log

### 2026-12-24

1. Asked for a frontend design for an AI researcher's website: simple and unique, dark background with some colour, with various possibilities suggested.
   - Made four homepage directions: Bounds, Sixteen beats, Hidden group, One paragraph.
2. Rejected all four as homepages. Asked for a simple homepage with a photo, a brief description and social links on the side, without leading with such a clear commitment. Asked for a separate page for the most important projects and research, where the "funky stuff" can go.
   - Made three simple homepages (A maroon, B slate, C green with a marigold sidebar), each with a matching "Projects and research" page. No choice made yet.
3. Asked for this file: say that the txt file has the basic information, and keep track of requests made in chat.
4. Chose homepage A, with a green background like C's and a round picture. Asked for a more detailed plan.
   - Added the chosen design to the mockups and wrote `PLAN.md`.
5. Said the plan needed improving: no reasonable tabs, no good structure, and random projects highlighted. Asked to rethink the entire structure so that it is coherent and professional.
   - Rewrote `PLAN.md` around five tabs and mocked up all of them.
6. Accepted the five-tab structure for now. Asked for one change to the CV, not to link the X account, gave the public email address, and asked to build the site locally.
   - Built it with Astro. Nothing committed or launched.
7. Accepted the built site. Asked to rethink the implementation before moving on: no need to follow what was done earlier, use what is easiest to maintain and most current.
   - Kept Astro and simplified the rest. The pages look the same. Nothing committed or launched.
8. Asked to show the AI Transparency Institute position as part-time and voluntary, until 2026. Asked whether the website can be tested reproducibly (uv, Docker or similar), as a question only, not to be implemented.
   - Decided to leave testing as it is: `npm ci && npm run build` is enough for now. No Playwright tests, Docker or Node version file.
9. Approved the launch: commit everything, push to `master`, and switch the Pages source to GitHub Actions.

## Open questions

- See "Still to confirm" in `PLAN.md`.
