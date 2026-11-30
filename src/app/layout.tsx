import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { portfolio } from "@/content/portfolio";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const canonicalOrigin = process.env.SITE_URL;

export const metadata: Metadata = {
  ...(canonicalOrigin ? { metadataBase: new URL(canonicalOrigin) } : {}),
  title: { default: `${portfolio.name} | ${portfolio.role}`, template: `%s | ${portfolio.name}, ${portfolio.role}` },
  description: portfolio.description,
  openGraph: {
    title: `${portfolio.name} | ${portfolio.role}`,
    description: portfolio.description,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#070a12", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <a className="skip-link" href="#konten">Lewati ke konten</a>
        <MotionProvider>{children}</MotionProvider>
        <noscript><style>{".motion-reveal{opacity:1!important;transform:none!important}"}</style></noscript>
      </body>
    </html>
  );
}
