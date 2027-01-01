import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { profile } from '../../data/profile';
import { EmailLink } from '../../components/EmailLink';
import { ResumeActions } from '../../components/ResumeActions';
import { cvArticles, type CvArticle } from '../../data/cv';

export const metadata: Metadata = { title: 'Resume', alternates: { canonical: '/resume' } };

const sections: { heading: string; type: CvArticle['type'] }[] = [
  { heading: 'Experience', type: 'work' },
  { heading: 'Education', type: 'education' },
  { heading: 'Certifications', type: 'certification' },
];

function Entry({ item }: { item: CvArticle }) {
  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold">{item.title}</h3>
        {item.period && <span className="text-xs text-neutral-500 dark:text-neutral-400">{item.period}</span>}
      </div>
      <p className="text-neutral-600 dark:text-neutral-300">{[item.org, item.location].filter(Boolean).join(' · ')}</p>
      <ul className="mt-2 list-disc pl-5 space-y-1">
        {item.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {item.tags && (
        <div className="mt-2 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
      )}
    </article>
  );
}

export default function ResumePage() {
  const [user, domain] = profile.email.split('@');

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="container-grid py-10 sm:py-14 flex-1">
        <div className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="section-title">Resume</h1>
            <ResumeActions downloadLabel="Download 1 pager CV" />
          </div>

          <div className="mt-6 space-y-8 text-sm leading-6">
            <div className="space-y-3">
              <div>
                <p className="text-lg font-semibold">{profile.name}</p>
                <p className="text-neutral-600 dark:text-neutral-300">{profile.role} · {profile.location}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <EmailLink user={user} domain={domain} layout="inline-icon" />
                {profile.links
                  .filter((l) => !l.href.startsWith('mailto:'))
                  .map((l) => (
                    <a
                      key={l.href}
                      className="text-brand hover:underline"
                      href={l.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {l.label}
                    </a>
                  ))}
              </div>
              <p className="max-w-3xl">{profile.summary}</p>
            </div>

            {sections.map(({ heading, type }) => (
              <section key={type}>
                <h2 className="text-lg font-semibold text-brand">{heading}</h2>
                <div className="mt-3 space-y-6">
                  {cvArticles.filter((a) => a.type === type).map((a) => (
                    <Entry key={`${a.title}-${a.org}`} item={a} />
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="text-lg font-semibold text-brand">Skills</h2>
              <dl className="mt-3 space-y-1">
                {profile.skills.map(({ group, items }) => (
                  <div key={group} className="sm:flex sm:gap-3">
                    <dt className="sm:w-48 shrink-0 text-neutral-500 dark:text-neutral-400">{group}</dt>
                    <dd>{items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-brand">Languages</h2>
              <p className="mt-3">{profile.languages.join(', ')}</p>
            </section>
          </div>

          <div className="mt-8 text-sm">
            <Link className="text-brand hover:underline" href="/">Back to home</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
