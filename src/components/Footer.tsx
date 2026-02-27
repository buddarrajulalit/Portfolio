"use client";

import { motion } from "framer-motion";
import {
    Github,
    Linkedin,
    Mail,
    Heart,
    Code2,
    ArrowUp,
} from "lucide-react";

const footerLinks = {
    Navigation: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Experience", href: "#experience" },
        { label: "Contact", href: "#contact" },
    ],
    Connect: [
        {
            label: "GitHub",
            href: "https://github.com/buddarrajulalit",
            external: true,
        },
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/buddarraju-lalit/",
            external: true,
        },
        {
            label: "Email",
            href: "mailto:buddarrajulalit@gmail.com",
            external: true,
        },
    ],
};

const socialLinks = [
    {
        icon: Github,
        href: "https://github.com/buddarrajulalit",
        label: "GitHub",
        id: "footer-github",
    },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/buddarraju-lalit/",
        label: "LinkedIn",
        id: "footer-linkedin",
    },
    {
        icon: Mail,
        href: "mailto:buddarrajulalit@gmail.com",
        label: "Email",
        id: "footer-email",
    },
];

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    }
};

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="relative overflow-hidden"
            style={{ background: "var(--bg-primary)" }}
        >
            {/* Top border gradient */}
            <div
                className="h-px w-full"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, #6366f1, #d946ef, #06b6d4, transparent)",
                }}
            />

            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                                <Code2 className="w-5 h-5 text-white" />
                            </div>
                            <span
                                className="font-bold text-xl"
                                style={{ color: "var(--text-primary)" }}
                            >
                                Lalit<span className="gradient-text">.</span>
                            </span>
                        </div>
                        <p
                            className="text-sm leading-relaxed mb-6 max-w-sm"
                            style={{ color: "var(--text-muted)" }}
                        >
                            AI & Data Science undergraduate and Full Stack Developer, passionate
                            about building intelligent systems and elegant web experiences.
                        </p>

                        {/* Social links */}
                        <div className="flex gap-3">
                            {socialLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                                    style={{
                                        background: "rgba(99,102,241,0.1)",
                                        border: "1px solid rgba(99,102,241,0.2)",
                                        color: "var(--text-secondary)",
                                    }}
                                    whileHover={{
                                        scale: 1.1,
                                        backgroundColor: "rgba(99,102,241,0.2)",
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    id={link.id}
                                    aria-label={link.label}
                                >
                                    <link.icon className="w-4 h-4" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4
                                className="font-semibold text-sm mb-4"
                                style={{ color: "var(--text-primary)" }}
                            >
                                {title}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        {"external" in link && link.external ? (
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm transition-colors hover:opacity-80"
                                                style={{ color: "var(--text-muted)" }}
                                                id={`footer-link-${link.label.toLowerCase()}`}
                                            >
                                                {link.label}
                                            </a>
                                        ) : (
                                            <button
                                                onClick={() => handleNavClick(link.href)}
                                                className="text-sm transition-colors hover:opacity-80 text-left"
                                                style={{ color: "var(--text-muted)" }}
                                                id={`footer-nav-${link.label.toLowerCase()}`}
                                            >
                                                {link.label}
                                            </button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div
                className="border-t"
                style={{ borderColor: "var(--glass-border)" }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
                    <p
                        className="text-sm flex items-center gap-1.5"
                        style={{ color: "var(--text-muted)" }}
                    >
                        © {currentYear} Buddarraju Lalit. Made with{" "}
                        <Heart className="w-3.5 h-3.5 text-red-400 inline" /> and{" "}
                        <Code2 className="w-3.5 h-3.5 text-primary-400 inline" />
                    </p>

                    {/* Back to top */}
                    <motion.button
                        onClick={scrollToTop}
                        className="flex items-center gap-1.5 text-sm transition-all"
                        style={{ color: "var(--text-muted)" }}
                        whileHover={{ scale: 1.05, color: "#6366f1" }}
                        whileTap={{ scale: 0.95 }}
                        id="back-to-top-btn"
                        aria-label="Back to top"
                    >
                        <ArrowUp className="w-4 h-4" />
                        Back to top
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
