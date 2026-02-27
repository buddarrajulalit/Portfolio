import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",          // Prevent invisible text during font load
    preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lalitbuddarraju.vercel.app";

export const metadata: Metadata = {
    title: "Buddarraju Lalit | AI & Data Science | Full Stack Developer",
    description:
        "Portfolio of Buddarraju Lalit — AI & Data Science undergraduate and Full Stack Developer specializing in Machine Learning, NLP, FastAPI, React, and Next.js. Building intelligent systems and modern web applications.",
    keywords: [
        "Buddarraju Lalit",
        "Buddarraju Lalit",
        "AI Developer",
        "Data Science",
        "Machine Learning",
        "Full Stack Developer",
        "React",
        "Next.js",
        "Python",
        "FastAPI",
        "Deep Learning",
        "NLP",
        "Generative AI",
        "Portfolio",
        "Prodigy InfoTech",
    ],
    authors: [{ name: "Buddarraju Lalit", url: siteUrl }],
    creator: "Buddarraju Lalit",
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        title: "Buddarraju Lalit | AI & Full Stack Developer",
        description:
            "AI & Data Science undergraduate building intelligent systems and modern web experiences.",
        siteName: "Buddarraju Lalit Portfolio",
    },
    twitter: {
        card: "summary_large_image",
        title: "Buddarraju Lalit | AI & Full Stack Developer",
        description:
            "AI & Data Science undergraduate building intelligent systems and modern web experiences.",
        creator: "@lalitbuddarraju",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
    },
};

// Viewport is now a separate export in Next.js 14+
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0a0a0f",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider>
                    <LoadingScreen />
                    <Navbar />
                    <main>{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
