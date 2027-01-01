import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProfileCard } from '../components/ProfileCard';
import { ProjectCard } from '../components/ProjectCard';
import { CvCard } from '../components/CvCard';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { cvArticles } from '../data/cv';
import { contributions } from '../data/contributions';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">

      <Header />

      <div className="flex-1">
        <section className="container-grid pt-10 sm:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto] gap-6 lg:gap-8">
            <div className="space-y-4">
              <div className="card hero-card p-5 md:p-6">
                <div className="flex items-center gap-4">
                  <Image
                    src={profile.avatar}
                    alt={`${profile.name} avatar`}
                    width={88}
                    height={88}
                    preload
                    className="h-[88px] w-[88px] shrink-0 rounded-full object-cover object-top border border-neutral-200/40 dark:border-neutral-800/40 bg-white/40 dark:bg-neutral-900/40"
                  />
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-semibold">{profile.name}</h1>
                    <p className="text-neutral-600 dark:text-neutral-300">{profile.role}</p>
                    {/* Single Download Resume button placed directly under name & title */}
                    <div className="mt-3">
                      <a
                        href="/files/resume.pdf"
                        download
                        className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-brand text-white hover:bg-brand-dark active:opacity-90 text-sm transition-colors"
                        aria-label="Download resume PDF"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                        <span>Download Resume (PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-neutral-700 dark:text-neutral-300 leading-relaxed">{profile.summary}</p>
                <div className="mt-6">
                  <ProfileCard />
                </div>
              </div>
              <ul className="card p-5 md:px-6 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Links">
                {profile.links.map((link) => (
                  <li key={link.href}>
                    <a
                      className="text-brand hover:underline"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-4 lg:w-80">
              <div className="card p-5 md:p-6">
                <h2 className="section-title">Skills</h2>
                <div className="mt-3 space-y-4">
                  {profile.skills.map(({ group, items }) => (
                    <div key={group}>
                      <h3 className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">{group}</h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {items.map((skill) => (
                          <span key={skill} className="badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="projects" className="container-grid pt-10 sm:pt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="section-title">Projects</h2>
            <Link href="/projects" className="text-brand hover:underline text-sm">View all</Link>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {projects.slice(0, 6).map((p) => (
              <ProjectCard key={p.title} project={p} />)
            )}
          </div>
        </section>

        <section id="open-source" className="container-grid pt-10 sm:pt-14">
          <h2 className="section-title">Open Source</h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">Selected pull requests, all merged.</p>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {contributions.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="card block h-full p-4 hover:border-brand/50 transition-colors"
                >
                  <span className="text-xs text-brand">{c.project}</span>
                  <span className="mt-1 block text-sm font-medium">{c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="cv" className="container-grid pt-10 sm:pt-14 pb-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="section-title">Experience</h2>
            <Link href="/resume" className="text-brand hover:underline text-sm">View full CV</Link>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cvArticles.slice(0, 4).map((item) => (
              <CvCard key={`${item.title}-${item.org ?? ''}`} item={item} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
