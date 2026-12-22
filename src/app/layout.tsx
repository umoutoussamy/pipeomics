import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "PipeOmics · The open atlas of bioinformatics tools",
    template: "%s · PipeOmics",
  },
  description:
    "Every bioinformatics tool, decoded: how to install it, what it reads, what it writes, and how to chain it with others into a pipeline.",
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
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
