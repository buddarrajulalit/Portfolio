"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
    Github,
    ExternalLink,
    Star,
    GitFork,
    ChevronRight,
    Loader2,
    Trophy,
    Brain,
    Globe,
} from "lucide-react";

interface Repository {
    id: number;
    name: string;
    full_name: string;
    description: string;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    topics: string[];
    created_at: string;
    updated_at: string;
    open_issues_count: number;
    bullets?: string[];
}

const LANGUAGE_COLORS: Record<string, string> = {
    Python: "#3572A5",
    TypeScript: "#2b7489",
    JavaScript: "#f1e05a",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Java: "#b07219",
};

// Config for each project's display
const PROJECT_META: Record<
    string,
    { displayName: string; icon: React.ElementType; accent: string; accentBg: string }
> = {
    "HappyChild-AI-Guardian": {
        displayName: "HappyChild — AI Guardian",
        icon: Brain,
        accent: "#6366f1",
        accentBg: "rgba(99,102,241,0.12)",
    },
    "CrisisSenseAI-Multimodal-GenAI": {
        displayName: "CrisisSense AI",
        icon: Brain,
        accent: "#d946ef",
        accentBg: "rgba(217,70,239,0.12)",
    },
    "NeuroSenseAI": {
        displayName: "NeuroSenseAI",
        icon: Brain,
        accent: "#06b6d4",
        accentBg: "rgba(6,182,212,0.12)",
    },
    "NeuroDrive-360-Agentic-AI": {
        displayName: "NeuroDrive 360",
        icon: Globe,
        accent: "#10b981",
        accentBg: "rgba(16,185,129,0.12)",
    },
    "AI_Football_Injury_Analyzer": {
        displayName: "AI Football Analyzer",
        icon: Trophy,
        accent: "#f59e0b",
        accentBg: "rgba(245,158,11,0.12)",
    },
};

const categoryKeywords: Record<string, string[]> = {
    AI: [
        "ai", "ml", "machine-learning", "deep-learning", "nlp", "bert", "pytorch",
        "tensorflow", "neural", "sentiment", "langchain", "llm", "computer-vision",
        "transformers", "gnn", "emotion-recognition", "multimodal", "opencv",
    ],
    Web: [
        "nextjs", "react", "web", "frontend", "backend", "fullstack", "api",
        "fastapi", "node", "portfolio", "ecommerce", "streamlit", "sql",
        "data-analytics", "finance", "trading",
    ],
    Hackathon: [
        "hackathon", "hack", "competition", "challenge", "social-impact", "smart-city",
    ],
};

function getCategories(repo: Repository): string[] {
    const corpus = [
        ...repo.topics,
        repo.name.toLowerCase(),
        repo.description.toLowerCase(),
    ].join(" ");

    const cats: string[] = [];
    for (const [cat, keywords] of Object.entries(categoryKeywords)) {
        if (keywords.some((k) => corpus.includes(k))) cats.push(cat);
    }
    return cats.length > 0 ? cats : ["Web"];
}

const FILTERS = ["All", "AI", "Web", "Hackathon"];

const FILTER_ICONS: Record<string, React.ElementType> = {
    All: Globe,
    AI: Brain,
    Web: Globe,
    Hackathon: Trophy,
};

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [repos, setRepos] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeFilter, setActiveFilter] = useState("All");

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                const res = await fetch("/api/github");
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setRepos(data);
            } catch {
                setError("Showing curated project highlights.");
            } finally {
                setLoading(false);
            }
        };
        fetchRepos();
    }, []);

    const filteredRepos =
        activeFilter === "All"
            ? repos
            : repos.filter((repo) => getCategories(repo).includes(activeFilter));

    return (
        <section id="projects" className="section-padding relative overflow-hidden">
            {/* Background orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="orb"
                    style={{
                        width: 400,
                        height: 400,
                        background: "radial-gradient(circle, rgba(99,102,241,0.1), transparent)",
                        top: "5%",
                        right: "-5%",
                    }}
                />
                <div
                    className="orb"
                    style={{
                        width: 300,
                        height: 300,
                        background: "radial-gradient(circle, rgba(6,182,212,0.08), transparent)",
                        bottom: "5%",
                        left: "2%",
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                    id="projects-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Featured </span>
                        <span className="gradient-text">Projects</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
                    <p className="max-w-xl mx-auto text-base" style={{ color: "var(--text-muted)" }}>
                        Real-world AI systems and full-stack applications built to solve meaningful problems
                    </p>
                </motion.div>

                {/* ── Filter Bar ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-14"
                    id="projects-filter"
                >
                    {FILTERS.map((cat) => {
                        const Icon = FILTER_ICONS[cat];
                        const count =
                            cat === "All"
                                ? repos.length
                                : repos.filter((r) => getCategories(r).includes(cat)).length;

                        return (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === cat
                                    ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25"
                                    : "glass hover:border-primary-500/40"
                                    }`}
                                style={activeFilter !== cat ? { color: "var(--text-secondary)" } : {}}
                                id={`project-filter-${cat.toLowerCase()}`}
                            >
                                <Icon className="w-3.5 h-3.5" />
                                {cat}
                                {!loading && (
                                    <span
                                        className={`text-xs px-1.5 py-0.5 rounded-full ${activeFilter === cat
                                            ? "bg-white/20 text-white"
                                            : "bg-primary-500/15 text-primary-400"
                                            }`}
                                    >
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </motion.div>

                {/* ── Loading ── */}
                {loading && (
                    <div className="flex flex-col items-center gap-4 py-20" id="projects-loading">
                        <Loader2 className="w-10 h-10 animate-spin" style={{ color: "var(--primary)" }} />
                        <p style={{ color: "var(--text-muted)" }}>Loading projects…</p>
                    </div>
                )}

                {/* ── Soft notice if API fallback ── */}
                {error && !loading && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-xs mb-8 py-1.5 px-4 rounded-full mx-auto w-fit"
                        style={{
                            color: "#f59e0b",
                            background: "rgba(245,158,11,0.08)",
                            border: "1px solid rgba(245,158,11,0.15)",
                        }}
                        id="projects-notice"
                    >
                        {error}
                    </motion.p>
                )}

                {/* ── Projects Grid ── */}
                {!loading && (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFilter}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-7"
                            id="projects-grid"
                        >
                            {filteredRepos.length === 0 ? (
                                <div className="col-span-full text-center py-16">
                                    <p style={{ color: "var(--text-muted)" }}>
                                        No projects found in this category.
                                    </p>
                                </div>
                            ) : (
                                filteredRepos.map((repo, i) => (
                                    <ProjectCard
                                        key={repo.id}
                                        repo={repo}
                                        index={i}
                                        isInView={isInView}
                                        categories={getCategories(repo)}
                                    />
                                ))
                            )}
                        </motion.div>
                    </AnimatePresence>
                )}

                {/* ── GitHub CTA ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-center mt-14"
                    id="projects-cta"
                >
                    <a
                        href="https://github.com/buddarrajulalit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2"
                        id="view-all-github-btn"
                    >
                        <Github className="w-4 h-4" />
                        View All Repositories on GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  ProjectCard                                                                */
/* ─────────────────────────────────────────────────────────────────────────── */

function ProjectCard({
    repo,
    index,
    isInView,
    categories,
}: {
    repo: Repository;
    index: number;
    isInView: boolean;
    categories: string[];
}) {
    const [expanded, setExpanded] = useState(false);

    const meta = PROJECT_META[repo.name] ?? {
        displayName: repo.name
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" "),
        icon: Brain,
        accent: "#6366f1",
        accentBg: "rgba(99,102,241,0.12)",
    };

    const Icon = meta.icon;
    const isHackathon = categories.includes("Hackathon");

    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="glass-card flex flex-col overflow-hidden group"
            id={`project-card-${repo.id}`}
        >
            {/* ── Coloured top accent bar ── */}
            <div
                className="h-1 w-full rounded-t-2xl"
                style={{
                    background: `linear-gradient(90deg, ${meta.accent}, ${meta.accent}55)`,
                }}
            />

            <div className="p-6 flex flex-col flex-1">
                {/* ── Header row ── */}
                <div className="flex items-start gap-4 mb-4">
                    {/* Icon bubble */}
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                        style={{ background: meta.accentBg }}
                    >
                        <Icon className="w-6 h-6" style={{ color: meta.accent }} />
                    </div>

                    <div className="flex-1 min-w-0">
                        {/* Category badges */}
                        <div className="flex flex-wrap gap-1.5 mb-1.5">
                            {categories.map((cat) => (
                                <span
                                    key={cat}
                                    className="text-xs px-2.5 py-0.5 rounded-full font-semibold inline-flex items-center gap-1"
                                    style={{
                                        background:
                                            cat === "AI"
                                                ? "rgba(99,102,241,0.18)"
                                                : cat === "Hackathon"
                                                    ? "rgba(217,70,239,0.18)"
                                                    : "rgba(6,182,212,0.18)",
                                        color:
                                            cat === "AI"
                                                ? "#a5b4fc"
                                                : cat === "Hackathon"
                                                    ? "#e879f9"
                                                    : "#67e8f9",
                                    }}
                                >
                                    {cat === "Hackathon" && <Trophy className="w-2.5 h-2.5" />}
                                    {cat}
                                </span>
                            ))}
                            {isHackathon && (
                                <span
                                    className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                                    style={{
                                        background: "rgba(245,158,11,0.15)",
                                        color: "#fbbf24",
                                    }}
                                >
                                    🏆 Finalist
                                </span>
                            )}
                        </div>

                        {/* Title */}
                        <h3
                            className="font-bold text-base leading-snug"
                            style={{ color: "var(--text-primary)" }}
                        >
                            {meta.displayName}
                        </h3>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 shrink-0">
                        {repo.homepage && (
                            <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                                style={{
                                    background: `${meta.accent}20`,
                                    color: meta.accent,
                                }}
                                aria-label="Live demo"
                                id={`project-demo-${repo.id}`}
                            >
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                            style={{
                                background: "rgba(99,102,241,0.12)",
                                color: "var(--text-secondary)",
                            }}
                            aria-label="View on GitHub"
                            id={`project-github-${repo.id}`}
                        >
                            <Github className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* ── Description ── */}
                <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "var(--text-muted)" }}
                >
                    {repo.description}
                </p>

                {/* ── Bullet points ── */}
                {repo.bullets && repo.bullets.length > 0 && (
                    <div className="mb-4">
                        <ul className="space-y-2">
                            {(expanded ? repo.bullets : repo.bullets.slice(0, 2)).map(
                                (bullet, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.06 }}
                                        className="flex items-start gap-2 text-sm leading-relaxed"
                                        style={{ color: "var(--text-secondary)" }}
                                    >
                                        <ChevronRight
                                            className="w-4 h-4 mt-0.5 shrink-0"
                                            style={{ color: meta.accent }}
                                        />
                                        <span>{bullet}</span>
                                    </motion.li>
                                )
                            )}
                        </ul>

                        {repo.bullets.length > 2 && (
                            <button
                                onClick={() => setExpanded((p) => !p)}
                                className="mt-2.5 text-xs font-medium transition-opacity hover:opacity-70 flex items-center gap-1"
                                style={{ color: meta.accent }}
                                id={`project-expand-${repo.id}`}
                            >
                                {expanded ? "Show less ↑" : `+${repo.bullets.length - 2} more details`}
                            </button>
                        )}
                    </div>
                )}

                {/* ── Tech stack tags ── */}
                {repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {repo.topics.slice(0, 6).map((topic) => (
                            <span key={topic} className="tag">
                                {topic}
                            </span>
                        ))}
                    </div>
                )}

                {/* ── Footer ── */}
                <div
                    className="flex items-center justify-between pt-4 mt-auto"
                    style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}
                >
                    <div
                        className="flex items-center gap-4 text-xs"
                        style={{ color: "var(--text-muted)" }}
                    >
                        <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" />
                            <span>{repo.stargazers_count}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            <span>{repo.forks_count}</span>
                        </div>
                    </div>

                    {repo.language && (
                        <div
                            className="flex items-center gap-1.5 text-xs"
                            style={{ color: "var(--text-muted)" }}
                        >
                            <div
                                className="w-2.5 h-2.5 rounded-full"
                                style={{
                                    background: LANGUAGE_COLORS[repo.language] ?? "#94a3b8",
                                }}
                            />
                            <span>{repo.language}</span>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
