# Agent Instructions

These rules bind every agent that works in this repository, whichever tool runs it. The words MUST, MUST NOT, SHOULD and MAY have their RFC 2119 meaning.

This is the only instruction file. A `CLAUDE.md`, `GEMINI.md` or similar MUST NOT be added. Read [README.md](README.md) before the first change: it lists the commands and which file holds which content.

## Project

The source of [evangelostsak.com](https://evangelostsak.com), a static Next.js site that Vercel hosts. This repository is public.

- `src/data/` holds the content, `src/app/` the pages, `src/components/` the parts of the pages.
- `resume/` holds the source of the resume PDF, `public/` the images and the finished PDF.

## Content

- Every statement about a job, date, certificate, skill or project MUST come from the user or from a source that the agent has checked. An agent MUST NOT guess one or make it sound bigger than it is.
- A private project MUST NOT appear on the site without the user's approval. Its code, addresses and internals stay out of this repository.
- When a fact changes, change it everywhere: `src/data/cv.ts`, `src/data/profile.ts` and `resume/resume.html` repeat parts of each other. Then render the PDF again.
- New links MUST be opened once before they go in. New images SHOULD be resized to the size the page needs.

## Private data

- The phone number appears only in the finished PDF. It MUST NOT be in a source file, a commit message or a pull request; `RESUME_PHONE` passes it to `npm run resume`.
- Secrets, `.env` files and the local folders of editors and agents MUST NOT be committed. [.gitignore](.gitignore) lists them; a new kind of local file gets an entry there.

## Code

- Take the smallest change that solves the task. A new dependency needs a reason that the existing ones cannot cover.
- No comments that repeat the code. A comment names a trap or documents a parameter.
- Remove code, images and packages that nothing uses any more.

## Checks

Before an agent hands over a change:

1. `npm run typecheck` and `npm run build` MUST pass.
2. After a visible change, look at the page at desktop width and at 375 px, in the light and the dark theme.
3. After a change to the resume, look at the PDF. It MUST stay one page.

Say which checks ran and which did not.

## Branches and commits

The default branch is `main`. Every change goes through these steps, in this order:

1. The agent starts a new branch from the current `main` before the first change.
2. The agent hands over a script that commits. The user checks the change, runs the script and pushes the branch.
3. Once the user says that the branch is pushed, the agent opens the pull request against `main` of `evangelostsak/portfolio_template`, never against the `upstream` template.
4. The user merges. An agent MUST NOT merge.

- An agent MUST NOT run `git commit` or `git push`.
- One file per commit, signed, with a short subject. No mention of an AI in commits and pull requests.

## Communication

Chat replies use the caveman ultra style. Code, comments, commit messages, documents and pull requests stay in normal prose.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
