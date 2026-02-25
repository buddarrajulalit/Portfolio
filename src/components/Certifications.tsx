"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink, CheckCircle2, Calendar } from "lucide-react";

interface Certification {
    id: number;
    title: string;
    issuer: string;
    date: string;
    credentialId?: string;
    link?: string;
    description: string;
    skills: string[];
    color: string;
    badge: string;
}

const certifications: Certification[] = [
    {
        id: 1,
        title: "Data Analytics Job Simulation",
        issuer: "Deloitte — via Forage",
        date: "Aug 2025",
        credentialId: "YGcdkdSQ4FdhA6PGL",
        link: "https://www.linkedin.com/posts/buddarraju-lalit-56a976235_an-excellent-platform-to-learn-different-activity-7256517685948162048-6LDd",
        description:
            "Completed practical tasks in Data Analysis and Forensic Technology as part of Deloitte's virtual job simulation program. Applied real-world analytics workflows used by Deloitte consultants.",
        skills: ["Data Analysis", "Forensic Technology", "Excel", "Data Visualisation", "Business Insights"],
        color: "#6366f1",
        badge: "📊",
    },
    {
        id: 2,
        title: "AI Associate Certification",
        issuer: "Salesforce",
        date: "Nov 2024",
        credentialId: "5167695",
        link: "https://sforce.co/verifycerts",
        description:
            "Successfully completed Salesforce's globally recognised AI Associate certification, gaining essential skills in Artificial Intelligence concepts, ethical AI, and AI-powered CRM features within the Salesforce ecosystem.",
        skills: ["Artificial Intelligence", "CRM AI", "Ethical AI", "Salesforce", "Machine Learning Fundamentals"],
        color: "#06b6d4",
        badge: "🤖",
    },
    {
        id: 3,
        title: "Programming Skills — Complete Bootcamp",
        issuer: "Udemy",
        date: "Oct 2024",
        link: "https://www.linkedin.com/posts/buddarraju-lalit-56a976235_an-excellent-platform-to-learn-different-activity-7256517685948162048-6LDd",
        description:
            "Completed a comprehensive programming skills bootcamp on Udemy covering multiple languages and development concepts. Recognised as an excellent platform for structured, self-paced technical learning.",
        skills: ["Programming", "Problem Solving", "Algorithms", "Data Structures", "Software Development"],
        color: "#a855f7",
        badge: "💻",
    },
];

export default function Certifications() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="certifications" className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="orb"
                    style={{
                        width: 350,
                        height: 350,
                        background: "radial-gradient(circle, rgba(245,158,11,0.08), transparent)",
                        top: "20%",
                        left: "5%",
                    }}
                />
                <div
                    className="orb"
                    style={{
                        width: 250,
                        height: 250,
                        background: "radial-gradient(circle, rgba(99,102,241,0.1), transparent)",
                        bottom: "15%",
                        right: "5%",
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    id="certs-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Certifications & </span>
                        <span className="gradient-text">Awards</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
                    <p
                        className="max-w-xl mx-auto text-base"
                        style={{ color: "var(--text-muted)" }}
                    >
                        Continuous learning through structured courses and professional certifications
                    </p>
                </motion.div>

                {/* Certs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, i) => (
                        <CertCard key={cert.id} cert={cert} index={i} isInView={isInView} />
                    ))}
                </div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-12 glass-card p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
                    id="cert-stats"
                >
                    {[
                        { value: "3+", label: "Certifications" },
                        { value: "500+", label: "Hours Learning" },
                        { value: "5+", label: "Hackathons" },
                        { value: "3+", label: "Years Coding" },
                    ].map((stat) => (
                        <div key={stat.label}>
                            <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                            <div className="text-sm" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function CertCard({
    cert,
    index,
    isInView,
}: {
    cert: Certification;
    index: number;
    isInView: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card p-6 flex flex-col"
            id={`cert-card-${cert.id}`}
        >
            {/* Badge and verify */}
            <div className="flex items-start justify-between mb-4">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${cert.color}20` }}
                >
                    {cert.badge}
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center gap-1 text-xs" style={{ color: "#10b981" }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified</span>
                    </div>
                    {cert.link && (
                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                            style={{
                                background: "rgba(99,102,241,0.15)",
                                color: "var(--text-muted)",
                            }}
                            aria-label="View certificate"
                            id={`cert-link-${cert.id}`}
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    )}
                </div>
            </div>

            {/* Info */}
            <h3
                className="font-bold text-base mb-1 leading-tight"
                style={{ color: "var(--text-primary)" }}
            >
                {cert.title}
            </h3>
            <p
                className="text-sm font-medium mb-1"
                style={{ color: cert.color }}
            >
                {cert.issuer}
            </p>

            <div className="flex items-center gap-1 text-xs mb-3" style={{ color: "var(--text-muted)" }}>
                <Calendar className="w-3 h-3" />
                <span>{cert.date}</span>
                {cert.credentialId && (
                    <>
                        <span className="mx-1">•</span>
                        <span className="font-mono">{cert.credentialId}</span>
                    </>
                )}
            </div>

            <p
                className="text-xs leading-relaxed mb-4 flex-1"
                style={{ color: "var(--text-muted)" }}
            >
                {cert.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                    <span
                        key={skill}
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{
                            background: `${cert.color}15`,
                            color: cert.color,
                            border: `1px solid ${cert.color}25`,
                        }}
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Colored accent bar */}
            <div
                className="mt-4 h-0.5 rounded-full"
                style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
            />
        </motion.div>
    );
}
