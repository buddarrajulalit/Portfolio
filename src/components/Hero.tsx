"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail, Download, ExternalLink } from "lucide-react";

const socialLinks = [
    {
        icon: Github,
        href: "https://github.com/buddarrajulalit",
        label: "GitHub",
        id: "hero-github",
    },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/buddarraju-lalit/",
        label: "LinkedIn",
        id: "hero-linkedin",
    },
    {
        icon: Mail,
        href: "#contact",
        label: "Email",
        id: "hero-email",
    },
];

const stats = [
    { label: "Projects Built", value: "7+" },
    { label: "Technologies", value: "20+" },
    { label: "Hackathons", value: "5+" },
    { label: "GPA", value: "8.9" },
];

const floatingTags = [
    { label: "Python", top: "15%", left: "5%", delay: 0 },
    { label: "FastAPI", top: "25%", right: "8%", delay: 0.2 },
    { label: "Next.js", bottom: "30%", left: "3%", delay: 0.4 },
    { label: "PyTorch", bottom: "20%", right: "5%", delay: 0.6 },
    { label: "React", top: "60%", left: "8%", delay: 0.8 },
    { label: "MongoDB", top: "45%", right: "3%", delay: 1.0 },
];

export default function Hero() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Particle animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            opacity: number;
        }> = [];

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
            });
        }

        let animId: number;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
                ctx.fill();
            });

            // Draw connections
            particles.forEach((p1, i) => {
                particles.slice(i + 1).forEach((p2) => {
                    const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });

            animId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const scrollToAbout = () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Canvas background */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none"
                style={{ opacity: 0.6 }}
            />

            {/* Background orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="orb orb-1" style={{ top: "10%", left: "10%" }} />
                <div className="orb orb-2" style={{ bottom: "15%", right: "15%" }} />
                <div className="orb orb-3" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            {/* Floating tech tags */}
            {floatingTags.map((tag) => (
                <motion.div
                    key={tag.label}
                    className="absolute hidden lg:block"
                    style={{
                        top: tag.top,
                        left: tag.left,
                        right: (tag as { right?: string }).right,
                        bottom: tag.bottom,
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: tag.delay + 1.5, duration: 0.5 }}
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 4 + Math.random() * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: tag.delay,
                        }}
                        className="glass px-3 py-1.5 rounded-full text-xs font-mono font-medium"
                        style={{
                            color: "var(--text-secondary)",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {tag.label}
                    </motion.div>
                </motion.div>
            ))}

            {/* Main content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm mb-8"
                    style={{ color: "var(--text-secondary)" }}
                    id="hero-badge"
                >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span>Available for Internships & Opportunities</span>
                </motion.div>

                {/* Main heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    <h1 className="section-title mb-4" id="hero-title">
                        <span style={{ color: "var(--text-primary)" }}>Hi, I&apos;m </span>
                        <span className="gradient-text">Buddarraju Lalit</span>
                    </h1>
                </motion.div>

                {/* Typing animation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-xl sm:text-2xl font-medium mb-6 h-9"
                    style={{ color: "var(--text-secondary)" }}
                    id="hero-typewriter"
                >
                    <TypeAnimation
                        sequence={[
                            "AI & Data Science Undergraduate",
                            2000,
                            "Full Stack Developer",
                            2000,
                            "Machine Learning Engineer",
                            2000,
                            "Problem Solver & Innovator",
                            2000,
                            "Open Source Contributor",
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        style={{
                            background: "linear-gradient(135deg, #6366f1, #d946ef)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    />
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10"
                    style={{ color: "var(--text-muted)" }}
                    id="hero-description"
                >
                    Passionate about building intelligent systems and elegant web experiences.
                    Specializing in{" "}
                    <span style={{ color: "var(--text-secondary)" }}>
                        Machine Learning, Deep Learning
                    </span>
                    , and{" "}
                    <span style={{ color: "var(--text-secondary)" }}>
                        Full Stack Development
                    </span>{" "}
                    with a focus on creating production-ready AI-powered applications.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-12"
                    id="hero-cta"
                >
                    <motion.button
                        onClick={() =>
                            document
                                .getElementById("projects")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="btn-primary flex items-center gap-2"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        id="hero-view-work-btn"
                    >
                        <ExternalLink className="w-4 h-4" />
                        View My Work
                    </motion.button>

                    <motion.a
                        href="/resume.pdf"
                        download
                        className="btn-secondary flex items-center gap-2"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        id="hero-download-btn"
                    >
                        <Download className="w-4 h-4" />
                        Download Resume
                    </motion.a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="flex items-center justify-center gap-4 mb-16"
                    id="hero-social"
                >
                    {socialLinks.map((link) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            onClick={
                                !link.href.startsWith("http")
                                    ? (e) => {
                                        e.preventDefault();
                                        document
                                            .getElementById("contact")
                                            ?.scrollIntoView({ behavior: "smooth" });
                                    }
                                    : undefined
                            }
                            className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200"
                            style={{
                                background: "rgba(99,102,241,0.1)",
                                border: "1px solid rgba(99,102,241,0.2)",
                                color: "var(--text-secondary)",
                            }}
                            whileHover={{
                                scale: 1.1,
                                backgroundColor: "rgba(99,102,241,0.25)",
                                borderColor: "rgba(99,102,241,0.5)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            id={link.id}
                            aria-label={link.label}
                        >
                            <link.icon className="w-5 h-5" />
                        </motion.a>
                    ))}
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
                    id="hero-stats"
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="glass rounded-xl p-4 text-center"
                        >
                            <div
                                className="text-2xl font-bold gradient-text mb-1"
                            >
                                {stat.value}
                            </div>
                            <div
                                className="text-xs"
                                style={{ color: "var(--text-muted)" }}
                            >
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.button
                onClick={scrollToAbout}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{
                    opacity: { delay: 1.5, duration: 0.5 },
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
                id="hero-scroll-btn"
                aria-label="Scroll down"
            >
                <ArrowDown
                    className="w-6 h-6"
                    style={{ color: "var(--text-muted)" }}
                />
            </motion.button>
        </section>
    );
}
