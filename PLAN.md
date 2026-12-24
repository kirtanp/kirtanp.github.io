# Website plan

Status: approved and built locally on 2026-12-24 (steps 1 to 5 below). Launch approved the same day.

Mockup of all five tabs: https://claude.ai/artifact/BNsFwBaM3zzSgM2JEBgqRP#page-site (private to Kirtan)

## The idea that holds the site together

Kirtan cares about technology having a net positive impact, and works towards that in three ways: studying the problems (Research), building tools (Projects), and helping shape the rules (Policy). Those are the three middle tabs. The bio on the About page says this in one sentence, and each part of that sentence links to its tab.

This gives the site a clear shape without leading with one narrow specialty.

## Structure

| Tab | Address | Question it answers | What is on it |
|---|---|---|---|
| About | `/` | Who is this? | Photo, short bio, social links on the side |
| Research | `/research/` | What has he studied? | Three themes, each with its papers |
| Projects | `/projects/` | What has he built? | Open-source software |
| Policy | `/policy/` | How does he influence AI rules? | Roles in institutions and expert groups |
| CV | `/cv/` | What is the full record? | One line per item, and a PDF download |

The same tabs are at the top of every page, with the current one marked. Social links are beside the bio on About and in the footer everywhere else.

### Rules for what goes where

1. **Each item is described in one place.** A paper goes in Research, software in Projects, a policy role in Policy. Other pages link to it.
2. **Every tab has an entry rule, so nothing is there at random.**
   - Research: peer-reviewed papers, the thesis, book chapters, and preprints or workshop papers that aren't earlier versions of another paper.
   - Projects: public code that Kirtan helped build and that other people can use.
   - Policy: a named role in an institution or expert group.
   - CV: the full record in brief, including items described on other tabs.
3. **No "featured" or "more work" lists.** Items are listed newest first. Policy is the exception: the AI Transparency Institute comes first because it is the longest and broadest role.
4. **Every entry on a tab has the same parts**, so pages can be scanned.

## Pages

### About

Round photo, name, three short paragraphs, and social links on the side: GitHub, LinkedIn, Google Scholar, email. No X account. Fits on one laptop screen.

### Research

Opens with the question behind the work: what can you honestly conclude when the data are incomplete? Then three themes. Each has two or three plain sentences and its papers, with year, title, authors and venue.

| Theme | Papers | Interactive piece |
|---|---|---|
| Causal inference | Cluster-DAGs (TMLR 2026), thesis (2026), Your assumed DAG is wrong (CLeaR 2025), Stochastic causal programming (CLeaR 2023) | Slider: fewer assumptions, wider range |
| Fairness and auditing | Sequential decisions (FAccT 2026), Dutch audit (IASEAI 2026), Fair classification (UAI 2021) | Dots: group similar people to find the hidden group |
| AI governance | Can AI be auditable? (2026), Sustainability impact assessment (2023), Regulatory mechanisms (2017) | None |

The interactive pieces are here because each explains the idea of its theme. They aren't decoration, and the page reads properly without them.

### Projects

Every entry has: what it does, Kirtan's part, the result, and links.

1. ArchAI (2026)
2. Unsupervised bias detection (2024)
3. MAMO (2020)

### Policy

Every entry has: the institution, the role and dates, and what Kirtan did.

1. AI Transparency Institute: EU Code of Practice, Council of Europe, AI Governance Forum
2. Center for AI and Digital Policy
3. MIT Sloan Management Review expert panel
4. AI Societal Impact Lab fellowship

### CV

Experience, education, awards, talks, teaching and service. A PDF download once there is an up-to-date version without referees' contact details.

## Left out, and why

- **Student projects from 2015 to 2018** (road segmentation, happiness map, cancer genomics, theory surveys): older, and they weaken the focus.
- **Unpublished work:** needs co-authors' agreement or a public link first.
- **NeurIPS 2022 workshop paper:** an earlier version of the CLeaR 2023 paper.
- **CAIDP country reports:** how Kirtan is credited needs checking (`[CHECK 5]`).
- **A Writing or News tab:** there is nothing to put there yet, and an empty tab looks neglected. Add Writing once there are two or three pieces.
- **The tabla ring:** the bio mentions the tabla. The ring doesn't fit any tab.

## Design

| Role | Value |
|---|---|
| Background | `#14302C` green |
| Panels | `#1D413B` |
| Text | `#F1F6EE` |
| Secondary text | `#B9D0C8` |
| Headings and links | `#F99B45` orange |
| Social links | `#BBDDF3` sky blue |
| Unhighlighted dots | `#5F92BF` blue |

Typeface: Bricolage Grotesque, regular and semibold. Dark only. Colour is used for headings, links and the two interactive pieces, and nowhere else.

## How it is built

Chosen for this site on its own merits: as few parts as possible, and Astro's current recommendations unless there is a reason not to.

| Part | Choice | Why |
|---|---|---|
| Site builder | Astro | Five pages share a header and footer, and the result is plain HTML. No server or database to look after. |
| Content | One typed list per tab in `src/data/` | Adding a paper means copying one entry. Astro's content collections would add a schema and a loader for a handful of short lists. Worth switching to if there is a Writing tab. |
| Checks | `npm run build` checks types first | A misspelt or missing field stops the build, so it can't go live. |
| Styles | Each component holds its own | Changing or deleting a component can't break another. Only colours and basics are shared. |
| JavaScript | Two small scripts, on Research only | The slider and the dots button. Without JavaScript, CSS shows the finished pictures. |
| Font | Fontsource package | One line, pinned version, no download from a font service. Astro's own font feature supports this typeface's headline shapes only through an experimental option; revisit when that is stable. |
| Deployment | Astro's official GitHub action | Two build steps, maintained by the Astro team. |

```
src/pages/        one file per tab, and the 404 page
src/layouts/      header, tabs and footer
src/components/   shared pieces, the slider and the dots
src/data/         the content
src/lib/          the numbers behind the slider and dots
src/styles/       colours and basics
src/assets/       portrait
public/           favicon and link-preview image
```

Only the built pages are served, so `PLAN.md` and `AGENTS.md` aren't part of the website. They are visible in the public repo if committed.

### Upkeep

The published site is static files, so it keeps working if nothing is updated. About once a year, or before a larger change, run `npx @astrojs/upgrade`, then `npm run build`, and look through the pages.

## Build steps

1. **Foundation:** Astro setup, header with tabs, footer, colours and fonts.
2. **Content:** the data files, then all five pages as plain text and links.
3. **Interactive pieces:** slider and dots, usable by keyboard, with text descriptions, and with no animation for visitors who have reduced motion turned on.
4. **Finishing:** page titles and descriptions, link-preview image, favicon, 404 page.
5. **Checks:** every page in a real browser at phone, tablet and laptop widths, plus keyboard use, contrast and every link.
6. **Review:** Kirtan reads every page locally and corrects the wording.
7. **Launch:** after approval, commit on a branch and merge to `master`. In the Pages settings, switch the source to GitHub Actions and turn on "Enforce HTTPS". Then check the live site.

The live site needs replacing soon: https://kirtanp.github.io/ redirects to https://kirtan.netlify.app/, which returned a 404 on 2026-12-24.

## Still to confirm

- Read every page and correct the wording, especially the audit text (`[CHECK 2]`). See the note on that item in `website-content.txt` before changing it.
- Confirm the CV dates: PhD end, TechSpark, EPFL assistant (`[CHECK 10, 12]`). The music degree is listed without a year (`[CHECK 13]`).
- An up-to-date CV for the PDF. Until then the CV page has no download link.

## Settled from published sources

- **Dutch audit:** the paper found three groups, with 3%, 19% and 50% flagged. The dots show its real 2014 group sizes, so they are no longer an illustration (arXiv 2502.01713, section 5).
- **"Your assumed DAG is wrong":** Padh and Li are marked as equal contributors in the paper.
- **"Fairness under uncertainty in sequential decisions":** the published author order is Lee, Padh, Watson (equal contribution), Kilbertus, Singh.
- **"Can AI be auditable?":** published by Cambridge University Press in August 2026, https://doi.org/10.1017/9781009625180.008
