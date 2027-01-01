# evangelostsak.com

Source of my portfolio site, [evangelostsak.com](https://evangelostsak.com).
Built with Next.js (App Router), React, TypeScript and Tailwind CSS, and hosted on Vercel.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Edit the content

| To change | Edit |
| --- | --- |
| Name, summary, skills, links, site address | [src/data/profile.ts](src/data/profile.ts) |
| Experience, education, certifications on the resume page | [src/data/cv.ts](src/data/cv.ts) |
| Certification badges on the home page | [src/data/certifications.ts](src/data/certifications.ts) |
| Projects (the first six appear on the home page) | [src/data/projects.ts](src/data/projects.ts) |
| Open-source pull requests | [src/data/contributions.ts](src/data/contributions.ts) |
| One-page resume PDF | [resume/resume.html](resume/resume.html) |

After editing the resume, render the PDF again. This needs Google Chrome:

```bash
RESUME_PHONE="+49 ..." npm run resume
```

The PDF and `cv.ts` are separate texts, so update both when a job changes.

## Credits

Started from the [portfolio template](https://github.com/webeet-io/_onboarding_portfolio_template) by webeet.io.
