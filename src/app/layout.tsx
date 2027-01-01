import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { profile } from '../data/profile';
import { DarkModeProvider } from '../components/DarkModeProvider';
import { AmbientDrift } from '../components/AmbientDrift';

const inter = Inter({ subsets: ['latin'] });

const title = `${profile.name} · ${profile.role}`;

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.summary,
  metadataBase: new URL(profile.siteUrl),
  openGraph: {
    title,
    description: profile.summary,
    siteName: profile.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  authors: [{ name: profile.name }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Inline no-flash script: ensures dark mode class is applied before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const pref = localStorage.getItem('darkMode'); if (pref === 'true' || pref === null) { document.documentElement.classList.add('dark'); } else { document.documentElement.classList.remove('dark'); } } catch(e) {} })();`
          }}
        />
        <DarkModeProvider>
          <AmbientDrift />
          {children}
        </DarkModeProvider>
      </body>
    </html>
  );
}
