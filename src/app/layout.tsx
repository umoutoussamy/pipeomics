import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { HeaderAccount } from "@/components/account/HeaderAccount";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site";

const DESCRIPTION =
  "Every bioinformatics tool, decoded: how to install it, what it reads, what it writes, and how to chain it with others into a pipeline.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PipeOmics · The open atlas of bioinformatics tools",
    template: "%s · PipeOmics",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "PipeOmics",
    title: "PipeOmics · The open atlas of bioinformatics tools",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
};

// Applies the saved theme before the first paint, to avoid a flash of the wrong theme.
const themeScript = `try{var d=localStorage.getItem('po-dark');if(d==='1'||(d===null&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-sf px-3 py-2 rounded-lg">
          Skip to content
        </a>
        <Header
          account={
            <Suspense fallback={<span className="inline-block min-h-11 w-24" />}>
              <HeaderAccount />
            </Suspense>
          }
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
