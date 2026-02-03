import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DataDash - Premium Data Dashboard",
    template: "%s | DataDash",
  },
  description:
    "Transform raw data into actionable insights with AI-powered analytics, real-time streaming, and beautiful visualizations. Built for teams that make data-driven decisions.",
  keywords: [
    "data dashboard",
    "analytics",
    "business intelligence",
    "real-time data",
    "AI insights",
    "data visualization",
    "charts",
    "metrics",
    "KPIs",
  ],
  authors: [{ name: "DataDash Team" }],
  creator: "DataDash",
  publisher: "DataDash",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://datadash.app",
    siteName: "DataDash",
    title: "DataDash - Premium Data Dashboard",
    description:
      "Transform raw data into actionable insights with AI-powered analytics, real-time streaming, and beautiful visualizations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DataDash - Premium Data Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DataDash - Premium Data Dashboard",
    description:
      "Transform raw data into actionable insights with AI-powered analytics.",
    images: ["/og-image.png"],
    creator: "@datadash",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
            },
          }}
        />
      </body>
    </html>
  );
}
