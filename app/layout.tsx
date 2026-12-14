import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
