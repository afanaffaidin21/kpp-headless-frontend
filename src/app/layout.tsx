import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fetchNavigation } from "@/lib/wordpress/api";
import type { WordPressNavigation } from "@/lib/wordpress/types";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karya Pratama Packaging",
    template: "%s | Karya Pratama Packaging",
  },
  description: "Kemasan plastik berkualitas untuk kosmetik dan farmasi.",
};

export const revalidate = 300;

async function getNavigation(): Promise<WordPressNavigation | null> {
  try {
    const navigation = await fetchNavigation();
    return navigation.find((item) => item.slug === "navigation") ?? navigation[0] ?? null;
  } catch {
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const navigation = await getNavigation();

  return (
    <html lang="id" className={spaceGrotesk.variable}>
      <body>
        <SiteHeader navigation={navigation} />
        {children}
        <SiteFooter navigation={navigation} />
      </body>
    </html>
  );
}
