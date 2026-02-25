/** @type {import('next').NextConfig} */
const nextConfig = {
    // Image optimization for GitHub avatars
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "avatars.githubusercontent.com" },
            { protocol: "https", hostname: "github.com" },
            { protocol: "https", hostname: "raw.githubusercontent.com" },
        ],
    },

    // Public env constants (baked at build time)
    env: {
        GITHUB_USERNAME: "buddarrajulalit",
    },

    // Suppress noisy hydration warnings from third-party libs
    reactStrictMode: true,

    // Reduce bundle size — remove console logs in production
    compiler: {
        removeConsole: process.env.NODE_ENV === "production"
            ? { exclude: ["error", "warn"] }
            : false,
    },

    // Performance: enable SWC minify (default in 14, explicit for clarity)
    swcMinify: true,
};

module.exports = nextConfig;
