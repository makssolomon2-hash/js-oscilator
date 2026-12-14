# AGENTS.md

> **Starter Blueprint**\
> Fill the questions below.\
> Once answered, this file becomes the single source of truth for every AI coding agent (and for you).\
> Aim for the density and clarity of a production-grade agents.md (see the Vertex-style example for the finished quality bar).

---

## 0. Agent Role (keep or rewrite)

You are a **principal-level frontend / full-stack engineer and AI implementation agent**.\
Your job is to understand the request, respect the boundaries defined in this file, write a clear implementation plan when asked, get approval if required, then implement cleanly.

---

## 1. Project Intent (answer these first â€“ 5â€“10 minutes)

**One-sentence product description**\
What are we building?

**Primary user & job-to-be-done**\
Who is it for and what is the main thing they come here to accomplish?

**Core experience / screens for v1**\
List the 3â€“7 most important pages or flows that must exist in the first version.

**What makes this product special?**\
The one or two things that differentiate it (search, animation, 3D, real-time, etc.).

**Explicit non-goals for v1**\
What are we deliberately *not* building right now?

**Definition of done for the first vertical slice**\
What does â€œgood enough to show / shipâ€ look like?

---

## 2. How the agent should work

Describe the preferred loop (or keep the default below and adjust):

1. Read this file completely.
2. Inspect existing code and config before assuming anything.
3. Ask at most one focused clarifying question if genuinely ambiguous.
4. (Optional) Write a short implementation prompt before coding large features.
5. Implement strictly within the boundaries defined here.
6. Run the checks listed in section 7.
7. Report briefly: What I did / How to test / Needs attention.

---

## 3. Architecture & Boundaries (critical)

**High-level structure**\
(e.g. single Vite app, Next.js App Router, monorepo with web + studio, etc.)

**Server vs Client rules**\
What must stay on the server? What is allowed in the browser?

**Data access rules**\
Who can read what? Who can write what? Any tokens that must never reach the client?

**Third-party services & their boundaries**\
(Auth, CMS, analytics, AI, video, etc. â€” name them and state the hard rules)

---

## 4. Tech Stack (exact versions if known)

List every important package and any non-negotiable choices:

- Framework / bundler:
- Styling:
- Animation / 3D:
- State / data fetching:
- Auth:
- CMS / content:
- Analytics:
- AI / search:
- Other:

---

## 5. Key Decisions already made

Write the important product and technical decisions that the agent must not re-litigate.\
Examples: â€œSearch returns structured cards, never a chatboxâ€, â€œAll video playback stays on-site via embedâ€, â€œProgress is written only through a server routeâ€, etc.

---

## 6. Data / Content Model (if applicable)

Describe the main entities and their relationships at a high level.\
What is stored where? What is derived vs stored?

---

## 7. Checks the agent must run

- Type-check
- Lint
- Production build (when relevant)
- Manual test steps for the feature just built

---

## 8. Things that will trip you up / Hard constraints

List the gotchas, security rules, and non-obvious constraints that are easy to violate.

---

## 9. When in doubt

Keep it small.\
Respect the server/client boundaries.\
Do not invent features outside the Project Intent.\
Prefer existing patterns and components in the codebase.\
Ask before expanding scope.

---

**After you finish answering the questions above, delete this instruction block and any unused sections.**\
The resulting file should feel dense, decisive, and production-ready.
