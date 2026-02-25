"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Skill {
    name: string;
    level: number;
    color: string;
    category: string;
    icon: string;
}

const skills: Skill[] = [
    // AI/ML
    { name: "Python", level: 92, color: "#3b82f6", category: "AI/ML", icon: "🐍" },
    { name: "Machine Learning", level: 88, color: "#6366f1", category: "AI/ML", icon: "🤖" },
    { name: "Deep Learning", level: 82, color: "#8b5cf6", category: "AI/ML", icon: "🧠" },
    { name: "PyTorch", level: 80, color: "#ef4444", category: "AI/ML", icon: "🔥" },
    { name: "TensorFlow", level: 75, color: "#f97316", category: "AI/ML", icon: "📊" },
    { name: "NLP", level: 78, color: "#14b8a6", category: "AI/ML", icon: "💬" },
    // Web Dev
    { name: "React.js", level: 90, color: "#06b6d4", category: "Web", icon: "⚛️" },
    { name: "Next.js", level: 88, color: "#f8fafc", category: "Web", icon: "▲" },
    { name: "TypeScript", level: 84, color: "#3b82f6", category: "Web", icon: "📘" },
    { name: "TailwindCSS", level: 91, color: "#0ea5e9", category: "Web", icon: "🎨" },
    { name: "FastAPI", level: 87, color: "#10b981", category: "Web", icon: "⚡" },
    { name: "Node.js", level: 78, color: "#22c55e", category: "Web", icon: "🟢" },
    // Data & DB
    { name: "SQL", level: 82, color: "#f59e0b", category: "Database", icon: "🗄️" },
];

const categories = ["All", "AI/ML", "Web", "Database"];

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredSkills =
        activeCategory === "All"
            ? skills
            : skills.filter((s) => s.category === activeCategory);

    return (
        <section
            id="skills"
            className="section-padding relative overflow-hidden"
            style={{ background: "var(--bg-secondary)" }}
        >
            {/* Background */}
            <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                    id="skills-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Skills & </span>
                        <span className="gradient-text">Technologies</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
                    <p
                        className="max-w-xl mx-auto text-base"
                        style={{ color: "var(--text-muted)" }}
                    >
                        A comprehensive toolkit built through projects, internships, and constant learning
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                    id="skills-filter"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg"
                                : "glass hover:border-primary-500/40"
                                }`}
                            style={
                                activeCategory !== cat
                                    ? { color: "var(--text-secondary)" }
                                    : {}
                            }
                            id={`skill-filter-${cat.toLowerCase()}`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredSkills.map((skill, i) => (
                        <SkillCard
                            key={skill.name}
                            skill={skill}
                            index={i}
                            isInView={isInView}
                        />
                    ))}
                </div>

                {/* Misc Tools */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 glass-card p-6"
                    id="skills-tools"
                >
                    <h3
                        className="text-base font-semibold mb-4 text-center"
                        style={{ color: "var(--text-primary)" }}
                    >
                        Other Tools & Technologies
                    </h3>
                    <div className="flex flex-wrap justify-center gap-2">
                        {[
                            "Scikit-learn",
                            "Pandas",
                            "NumPy",
                            "Matplotlib",
                            "LangChain",
                            "Hugging Face",
                            "Jupyter",
                            "VS Code",
                            "Figma",
                            "Postman",
                            "GitHub",
                            "Vercel",
                            "Airflow",
                            "Kafka",
                            "GraphQL",
                            "REST APIs",
                            "Firebase",
                            "Stripe",
                        ].map((tool) => (
                            <span key={tool} className="tag">
                                {tool}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function SkillCard({
    skill,
    index,
    isInView,
}: {
    skill: Skill;
    index: number;
    isInView: boolean;
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className="glass-card p-5 group cursor-default"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            id={`skill-card-${skill.name.toLowerCase().replace(/[\s.\/]/g, "-")}`}
        >
            {/* Icon and name */}
            <div className="flex items-center gap-3 mb-4">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform duration-300"
                    style={{
                        background: `${skill.color}20`,
                        transform: hovered ? "scale(1.1) rotate(5deg)" : "scale(1)",
                    }}
                >
                    {skill.icon}
                </div>
                <div>
                    <h4
                        className="font-semibold text-sm"
                        style={{ color: "var(--text-primary)" }}
                    >
                        {skill.name}
                    </h4>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {skill.category}
                    </span>
                </div>
                <span
                    className="ml-auto text-sm font-bold font-mono"
                    style={{ color: skill.color }}
                >
                    {skill.level}%
                </span>
            </div>

            {/* Progress bar */}
            <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: "rgba(99,102,241,0.1)" }}
            >
                <motion.div
                    className="h-full rounded-full"
                    style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{
                        duration: 1.2,
                        delay: 0.3 + index * 0.04,
                        ease: "easeOut",
                    }}
                />
            </div>

            {/* Proficiency label */}
            <p
                className="text-xs mt-2"
                style={{ color: "var(--text-muted)" }}
            >
                {skill.level >= 90
                    ? "Expert"
                    : skill.level >= 80
                        ? "Advanced"
                        : skill.level >= 70
                            ? "Proficient"
                            : "Intermediate"}
            </p>
        </motion.div>
    );
}
