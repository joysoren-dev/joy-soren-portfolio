import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Joy Soren — Full-Stack Developer & Digital Marketer",
  description:
    "Full-Stack Next.js Developer bridging robust full-stack engineering with Digital Marketing, Content Strategy, and Performance Growth.",
  keywords: [
    "Joy Soren",
    "Full-Stack Developer",
    "Digital Marketer",
    "Next.js Developer",
    "React Developer",
    "Technical SEO Specialist",
    "Conversion Rate Optimization",
    "Bangladesh Developer",
    "TypeScript",
    "Tailwind CSS",
    "MongoDB",
  ],
  authors: [{ name: "Joy Soren", url: "https://github.com/joysoren-dev" }],
  creator: "Joy Soren",
  metadataBase: new URL("https://joy-soren-portfolio.vercel.app"),
  openGraph: {
    title: "Joy Soren — Full-Stack Developer & Digital Marketer",
    description:
      "Full-Stack Next.js Developer bridging robust full-stack engineering with Digital Marketing, Content Strategy, and Performance Growth.",
    url: "https://joy-soren-portfolio.vercel.app",
    siteName: "Joy Soren Portfolio",
    images: [
      {
        url: "/logo.png?v=2",
        width: 1200,
        height: 630,
        alt: "Joy Soren Portfolio Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joy Soren — Full-Stack Developer & Digital Marketer",
    description:
      "Full-Stack Next.js Developer bridging robust full-stack engineering with Digital Marketing, Content Strategy, and Performance Growth.",
    images: ["/logo.png?v=2"],
    creator: "@joysoren_dev",
  },
  icons: {
    icon: [
      { url: "/logo.png?v=2", type: "image/png" },
      { url: "/icon.png?v=2", type: "image/png" },
    ],
    shortcut: [{ url: "/logo.png?v=2", type: "image/png" }],
    apple: [{ url: "/apple-icon.png?v=2", type: "image/png" }],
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
      suppressHydrationWarning
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
