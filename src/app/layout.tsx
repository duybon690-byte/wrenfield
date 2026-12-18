import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const title =
  "Free Guide: The Comprehensive Financial Planning Playbook (2027 Edition) | Wrenfield Wealth Partners";

const description =
  "Download Wrenfield's 48-page guide to comprehensive financial planning: cash flow, taxes, investing, retirement, insurance and estate planning in one place.";

const ogImage =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&h=630&q=80";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Wrenfield Wealth Partners",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Wrenfield Wealth Partners",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Rocky Mountain ridgeline at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} bg-cream antialiased`}
    >
      <body className="overflow-x-hidden bg-cream font-sans text-[17px] leading-[1.6] text-ink">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
