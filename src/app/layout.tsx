import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildMe AI — AI-Powered Resume & Portfolio Builder",
  description:
    "Create stunning, ATS-optimized resumes and professional portfolios with AI. Smart suggestions, real-time scoring, beautiful templates.",
  keywords: [
    "resume builder",
    "AI resume",
    "ATS optimization",
    "portfolio generator",
    "career tools",
    "BuildMe AI",
  ],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "BuildMe AI — AI-Powered Resume & Portfolio Builder",
    description: "Create stunning, ATS-optimized resumes and portfolios with AI.",
    type: "website",
    siteName: "BuildMe AI",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body className="min-h-screen bg-surface-950 text-surface-50 font-sans antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#18181b",
              color: "#fafafa",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontSize: "0.875rem",
            },
          }}
        />
      </body>
    </html>
  );
}
