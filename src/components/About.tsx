"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Lightbulb, Trophy, GraduationCap, MapPin, Calendar } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
    {
        icon: Brain,
        title: "AI & Machine Learning",
        desc: "Specializing in NLP, Computer Vision, and Predictive Modeling",
        color: "#6366f1",
    },
    {
        icon: Code2,
        title: "Full Stack Development",
        desc: "Building end-to-end applications with React, Next.js, and FastAPI",
        color: "#d946ef",
    },
    {
        icon: Lightbulb,
        title: "Innovation Driven",
        desc: "Active hackathon participant, turning ideas into working prototypes quickly",
        color: "#06b6d4",
    },
    {
        icon: Trophy,
        title: "Academic Excellence",
        desc: "Consistently high GPA with research focus on AI/ML applications",
        color: "#f59e0b",
    },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="section-padding relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="orb"
                    style={{
                        width: 300,
                        height: 300,
                        background: "radial-gradient(circle, rgba(217,70,239,0.15), transparent)",
                        top: "20%",
                        right: "5%",
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    id="about-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Who I </span>
                        <span className="gradient-text">Am</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                        id="about-visual"
                    >
                        {/* Avatar card */}
                        <div className="relative">
                            <div
                                className="glass-card p-8 text-center mb-6"
                            >
                                {/* Avatar placeholder */}
                                <div className="w-36 h-36 mx-auto mb-6 relative">
                                    <img
                                        src="/profile.png"
                                        alt="Buddarraju Lalit"
                                        className="w-full h-full rounded-2xl object-cover shadow-2xl"
                                        style={{ border: "3px solid rgba(99,102,241,0.4)" }}
                                    />
                                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-400 border-4 flex items-center justify-center"
                                        style={{ borderColor: "var(--bg-secondary)" }}>
                                        <div className="w-3 h-3 rounded-full bg-white" />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                                    Buddarraju Lalit
                                </h3>
                                <p className="text-sm mb-4" style={{ color: "var(--primary)" }}>
                                    AI & Data Science Undergraduate
                                </p>

                                {/* Info chips */}
                                <div className="flex flex-col gap-2 text-sm">
                                    <div className="flex items-center gap-2 justify-center" style={{ color: "var(--text-muted)" }}>
                                        <GraduationCap className="w-4 h-4 shrink-0" style={{ color: "var(--primary)" }} />
                                        <span>B.Tech in AI & Data Science</span>
                                    </div>
                                    <div className="flex items-center gap-2 justify-center" style={{ color: "var(--text-muted)" }}>
                                        <MapPin className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                                        <span>India</span>
                                    </div>
                                    <div className="flex items-center gap-2 justify-center" style={{ color: "var(--text-muted)" }}>
                                        <Calendar className="w-4 h-4 shrink-0" style={{ color: "#06b6d4" }} />
                                        <span>Expected Graduation: 2027</span>
                                    </div>
                                </div>
                            </div>

                            {/* Skill highlights */}
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: "Python", level: 92 },
                                    { label: "React/Next.js", level: 88 },
                                    { label: "ML/DL", level: 85 },
                                    { label: "FastAPI", level: 87 },
                                ].map((skill) => (
                                    <div
                                        key={skill.label}
                                        className="glass-card p-4"
                                    >
                                        <div className="flex justify-between text-xs mb-2">
                                            <span style={{ color: "var(--text-secondary)" }}>{skill.label}</span>
                                            <span style={{ color: "var(--primary)" }}>{skill.level}%</span>
                                        </div>
                                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(99,102,241,0.1)" }}>
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ background: "linear-gradient(90deg, #6366f1, #d946ef)" }}
                                                initial={{ width: 0 }}
                                                animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                                transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        id="about-content"
                    >
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ color: "var(--text-primary)" }}
                        >
                            Building the Future with{" "}
                            <span className="gradient-text">AI & Code</span>
                        </h3>

                        <div className="space-y-4 mb-8">
                            <p
                                className="text-base leading-relaxed"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                I&apos;m a passionate AI & Data Science undergraduate with a strong foundation in
                                machine learning, deep learning, and full-stack web development. My journey started
                                with a curiosity for how intelligent systems can solve real-world problems.
                            </p>
                            <p
                                className="text-base leading-relaxed"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                I specialize in building end-to-end applications that harness the power of AI —
                                from training custom ML models to deploying them via robust APIs and elegant UIs.
                                I believe in writing clean, efficient, and scalable code.
                            </p>
                            <p
                                className="text-base leading-relaxed"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                When I&apos;m not coding, you&apos;ll find me competing in hackathons, contributing to
                                open source, or exploring the latest research in LLMs and computer vision.
                            </p>
                        </div>

                        {/* Highlights grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {highlights.map((item, i) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                    className="glass-card p-4"
                                    id={`about-highlight-${i}`}
                                >
                                    <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                                        style={{ background: `${item.color}20` }}
                                    >
                                        <item.icon
                                            className="w-5 h-5"
                                            style={{ color: item.color }}
                                        />
                                    </div>
                                    <h4
                                        className="font-semibold text-sm mb-1"
                                        style={{ color: "var(--text-primary)" }}
                                    >
                                        {item.title}
                                    </h4>
                                    <p
                                        className="text-xs leading-relaxed"
                                        style={{ color: "var(--text-muted)" }}
                                    >
                                        {item.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
