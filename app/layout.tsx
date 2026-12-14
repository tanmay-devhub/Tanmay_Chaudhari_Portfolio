import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/*
 * Fonts are self-hosted from @fontsource packages (latin subset) instead of
 * next/font/google, so builds never depend on reaching Google Fonts.
 */
const instrument = localFont({
  src: [
    { path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: [
    { path: "../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const jetbrains = localFont({
  src: [
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanmay Chaudhari · AI & Software Engineer",
  description:
    "Tanmay Chaudhari is a Software Engineer specializing in AI systems, backend infrastructure, and full-stack products. MS Computer Science, Cal State Fullerton '26.",
  keywords: [
    "Tanmay Chaudhari",
    "Software Engineer",
    "AI Engineer",
    "Backend Engineer",
    "Full-Stack Engineer",
    "New Grad SWE",
    "CSUF",
    "Cal State Fullerton",
    "Next.js",
    "React",
    "Go",
    "Python",
    "LLM",
    "Distributed Systems",
  ],
  authors: [{ name: "Tanmay Chaudhari" }],
  creator: "Tanmay Chaudhari",
  metadataBase: new URL("https://tanmaychaudhari.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tanmaychaudhari.vercel.app",
    title: "Tanmay Chaudhari · AI & Software Engineer",
    description:
      "Building production-grade AI applications and distributed backend infrastructure. MS CS, CSUF '26.",
    siteName: "Tanmay Chaudhari Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanmay Chaudhari · AI & Software Engineer",
    description:
      "Building production-grade AI applications and distributed backend infrastructure. MS CS, CSUF '26.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
