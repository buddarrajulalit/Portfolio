"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, Code2 } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#certifications", label: "Certs" },
    { href: "#contact", label: "Contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Update active section
            const sections = navLinks.map((link) => link.href.slice(1));
            const currentSection = sections.find((section) => {
                const el = document.getElementById(section);
                if (!el) return false;
                const rect = el.getBoundingClientRect();
                return rect.top <= 100 && rect.bottom >= 100;
            });
            if (currentSection) setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setIsOpen(false);
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "glass border-b"
                    : "bg-transparent border-b border-transparent"
                }`}
            style={{
                borderColor: scrolled ? "var(--glass-border)" : "transparent",
            }}
            id="navbar"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <motion.button
                        onClick={() => handleNavClick("#home")}
                        className="flex items-center gap-2 group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        id="nav-logo"
                    >
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/40 transition-shadow">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <span
                            className="font-bold text-lg tracking-tight"
                            style={{ color: "var(--text-primary)" }}
                        >
                            Lalit<span className="gradient-text">.</span>
                        </span>
                    </motion.button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => handleNavClick(link.href)}
                                className={`nav-link ${activeSection === link.href.slice(1) ? "active" : ""
                                    }`}
                                id={`nav-${link.label.toLowerCase()}`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {/* Theme Toggle */}
                        <motion.button
                            onClick={toggleTheme}
                            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                            style={{
                                background: "rgba(99,102,241,0.1)",
                                border: "1px solid rgba(99,102,241,0.2)",
                                color: "var(--text-secondary)",
                            }}
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(99,102,241,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            id="theme-toggle"
                            aria-label="Toggle theme"
                        >
                            <AnimatePresence mode="wait">
                                {theme === "dark" ? (
                                    <motion.div
                                        key="sun"
                                        initial={{ rotate: -180, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 180, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Sun className="w-4 h-4" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="moon"
                                        initial={{ rotate: 180, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -180, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Moon className="w-4 h-4" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.button>

                        {/* Resume CTA */}
                        <motion.a
                            href="/resume.pdf"
                            download
                            className="hidden md:flex items-center gap-2 btn-primary text-sm py-2 px-4"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            id="nav-resume-btn"
                        >
                            Resume
                        </motion.a>

                        {/* Mobile Menu */}
                        <motion.button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{
                                background: "rgba(99,102,241,0.1)",
                                border: "1px solid rgba(99,102,241,0.2)",
                                color: "var(--text-primary)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            id="mobile-menu-toggle"
                            aria-label="Toggle mobile menu"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden overflow-hidden"
                        style={{
                            background: "var(--bg-secondary)",
                            borderTop: "1px solid var(--glass-border)",
                        }}
                        id="mobile-menu"
                    >
                        <div className="px-4 py-4 flex flex-col gap-2">
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => handleNavClick(link.href)}
                                    className={`text-left py-3 px-4 rounded-lg font-medium text-sm transition-all ${activeSection === link.href.slice(1)
                                            ? "bg-primary-500/20 text-primary-400"
                                            : ""
                                        }`}
                                    style={{ color: "var(--text-secondary)" }}
                                    id={`mobile-nav-${link.label.toLowerCase()}`}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                            <motion.a
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.35 }}
                                href="/resume.pdf"
                                download
                                className="btn-primary text-sm text-center mt-2"
                                id="mobile-resume-btn"
                            >
                                Download Resume
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
