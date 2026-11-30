# Architecture student portfolio

Updated 2026-11-30. The responsive React portfolio is implemented for local preview.

## Current site

The site introduces Xiannele Mykaela A. Bermejo, an architecture graduate from the University of the East. The `info/` folder contains the source letter, an exhibit board, and nine architectural renders. The gallery groups the renders into six studies. The residential exhibit retains its supplied title and board credit. The other titles describe the views. The footer includes section navigation, the evening residential study, and the email and phone supplied in the letter. Social profile URLs can be added when supplied.

`info/resume.pdf` (added 2026-11-30) supplies the draftsman role at ADOVIC Consumer Goods Trading, education details and coursework, the PCSO scholarship, UAPSA membership, software proficiency, and a research/studio project index. Its references' contact details are deliberately not published. The resume lists three projects without images (resort community, barangay hall, civic complex); they appear as text in the project index until renders are supplied.

The project data lives in `src/data/portfolio.ts`. Responsive WebP images, locally bundled fonts, keyboard-accessible project dialogs, gallery filters, and reversible GSAP scroll motion are implemented. The original planning brief below records the design intent and delivery phases.

## Purpose

Build a responsive architecture student portfolio that presents the student's identity, design thinking, experience, selected projects, and socials. Architecture drawings, renders, models, and process images should carry the visual story. Do not invent biography, credentials, projects, awards, or links.

## Project location and chat continuity

Project root: `C:/Users/redd/Documents/ChatGPT/portfolio_x/architecture-portfolio`.
This is a subfolder of this chat's existing workspace, `portfolio_x`. Use this folder for subsequent portfolio work and read this document first. The app's chat-to-folder assignment has not been changed. `architecture-portfolio.code-workspace` opens this project on its own in a compatible editor; it does not change Codex chat settings.

## Requirements

- React frontend with dynamic, reusable section components.
- Responsive desktop, tablet, and mobile website, with readable content down to 320px.
- Sections: introduction/hero, About, Experience, Projects, Socials/contact.
- Anchor navigation, keyboard access, visible focus, semantic headings, and a skip link.
- Scroll-driven section motion, including animation progress tied to scroll position and reversible when scrolling back up.
- Honor `prefers-reduced-motion`, keep essential content visible without animation, and retain native scrolling.
- Content and assets supplied by the owner after this setup stage.
- Keep this stage local; final composition, content integration, and publication follow later.

## Stack and integration decisions

| Layer | Choice | Purpose |
| --- | --- | --- |
| UI | React + TypeScript | Section components and typed portfolio content |
| Tooling | Vite | Local development and static production build |
| Styling | Plain CSS | Responsive grids, fluid typography, and design tokens without a UI framework |
| Animation | GSAP + ScrollTrigger | Scrubbed timelines, section transforms, optional desktop pinning |
| React animation lifecycle | @gsap/react | Scoped setup and automatic cleanup through useGSAP |
| Content | src/data/portfolio.ts | One typed data source; no backend required for the initial scope |
| Assets | public/images and public/documents | Reviewed images and public resume/portfolio PDF |

Use one animation system. Extra component libraries, smooth-scroll libraries, 3D renderers, CMS, authentication, contact form backend, and analytics are outside the initial scope. Social/contact links need no backend. Dependency versions are captured in package-lock.json when installed.

## Information architecture

1. Hero: name, student title, short positioning statement, selected architectural image.
2. About: biography, education, design interests, skills/software, optional portrait and resume.
3. Experience: placements, internships, studio work, competitions, or relevant roles with dates and responsibilities.
4. Projects: selected work with title, year, category, location/site if appropriate, brief, role/team credit, tools, concept, process, and images with captions/alt text.
5. Socials/contact: approved email and public social profiles.

Begin as a single page. Decide whether project detail pages are needed after seeing the amount of project material; do not add a router preemptively.

## Scroll choreography plan

| Section | Desktop intention | Mobile adaptation |
| --- | --- | --- |
| Hero | Image shifts gently while title and image move at different rates | Smaller translation; no pinning |
| About | Text and portrait move into alignment over a short scrubbed range | Single column with subtle vertical motion |
| Experience | Timeline line and entries progressively reveal as the section moves through view | Vertical list, no sideways travel |
| Projects | Large project imagery with scrubbed vertical transitions; consider one short pinned sequence if images justify it | Normal vertical cards with small image shifts |
| Socials | Quiet transition into a stable, readable contact area | Minimal movement; links remain easy to tap |

Implementation sequence: register ScrollTrigger once; scope animations with useGSAP; use gsap.matchMedia for desktop/mobile/reduced-motion branches; use ease: 'none' for scrubbed transforms; clean up on unmount and media changes. Prefer transforms and opacity. Refresh measurements after image/font layout settles. Set image dimensions/aspect ratios to avoid layout shifts. Avoid long pins, scroll trapping, forced snapping, and continuously moving text while it is being read. Reduced-motion mode removes scrub and pin effects and displays all content normally.

The hero introduces the two name lines and opens a crop on the featured render. Project cards reveal upward with scroll progress, followed by their captions. Desktop rows stagger slightly and phone cards move independently. The Experience timeline draws beside stationary entries. Project dialogs lift into view and crossfade their images, with Left and Right arrow navigation. Reduced motion presents each component in its finished state.

## Proposed source structure

```text
incoming/                  Owner-supplied material; not automatically public
  project-template.md      Copy for each project
public/
  images/                  Optimized, approved public images
  documents/               Approved public PDFs
src/
  main.tsx                 React entry
  App.tsx                  Starter page; later composes section components
  data/portfolio.ts        Typed owner content
  styles.css               Responsive base styles
  components/              Add reusable UI as needed during implementation
  sections/                Add Hero, About, Experience, Projects, Socials later
  hooks/                   Add scoped scroll-motion hook later
```

Only existing starter files are created now; future directories/components are added when needed.

## Delivery phases and stop condition

1. Now: create the dedicated folder, context/plan, intake templates, and basic React scaffold. Verify the TypeScript/production build if dependencies can be installed. Stop before designing the completed portfolio.
2. Intake: review supplied content, identify missing project credits/captions, choose image ordering and visual direction from the owner's references.
3. Build: integrate content, create responsive sections, implement scoped GSAP scroll choreography and reduced-motion behavior.
4. Validate: check 320px/390px mobile, tablet, and 1440px desktop; no accidental horizontal overflow; keyboard navigation; real social links; image loading; scroll forward/backward and resize; reduced motion; clean build and no console errors.
5. Publish: select hosting and domain when requested. No hosting account or deployment has been created at this stage.

## Content intake checklist

Place source material in `incoming/`. Supply name/title, biography, education, software/skills, experience dates and descriptions, selected project narratives and images, social URLs, public contact details, optional resume PDF, and visual references. Include project role/team credits and image rights. Original files stay here until reviewed and optimized; only approved material is copied into `public/`.

## Official implementation references

- Vite: https://vite.dev/guide/
- ScrollTrigger (scrubbing and pinning): https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP React lifecycle: https://gsap.com/resources/React/

## Pending decisions

Social profile URLs, a public résumé, and a hosting destination may be supplied later.
