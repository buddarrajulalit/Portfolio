"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, ArrowRight } from "lucide-react";

interface TimelineItem {
    type: "work" | "education";
    title: string;
    organization: string;
    location: string;
    period: string;
    description: string[];
    skills: string[];
    icon: typeof Briefcase;
    color: string;
}

const timeline: TimelineItem[] = [
    {
        type: "work",
        title: "Machine Learning Intern",
        organization: "Prodigy InfoTech",
        location: "Remote",
        period: "Jun 2025 – August 2025",
        description: [
            "Working on real-time projects involving Generative AI, Neural Style Transfer, and Machine Learning concepts",
            "Exploring and implementing solutions using PyTorch, TensorFlow, and OpenAI APIs",
            "Building and experimenting with generative models for creative and practical AI applications",
            "Gaining hands-on experience with end-to-end ML workflows in a professional setting",
        ],
        skills: ["Machine Learning", "Generative AI", "PyTorch", "TensorFlow", "OpenAI APIs", "Neural Style Transfer"],
        icon: Briefcase,
        color: "#6366f1",
    },
    {
        type: "education",
        title: "B.Tech — Artificial Intelligence & Data Science",
        organization: "Engineering College",
        location: "India",
        period: "2023 – 2027",
        description: [
            "Current GPA: 8.9/10 — Consistently in top 5% of the batch",
            "Core subjects: Machine Learning, Deep Learning, Data Structures, DBMS, Computer Networks",
            "Led college AI/ML club with 100+ active members",
            "Organized and participated in 5+ national-level hackathons",
        ],
        skills: ["AI/ML", "Data Science", "Leadership", "Research", "Algorithms"],
        icon: GraduationCap,
        color: "#06b6d4",
    },
];

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="experience"
            className="section-padding relative overflow-hidden"
            style={{ background: "var(--bg-secondary)" }}
        >
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="orb"
                    style={{
                        width: 300,
                        height: 300,
                        background: "radial-gradient(circle, rgba(99,102,241,0.1), transparent)",
                        bottom: "5%",
                        right: "10%",
                    }}
                />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    id="experience-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Experience & </span>
                        <span className="gradient-text">Education</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
                    <p
                        className="max-w-xl mx-auto text-base"
                        style={{ color: "var(--text-muted)" }}
                    >
                        A timeline of professional growth and academic achievements
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative pl-12">
                    {/* Timeline line */}
                    <div className="timeline-line" />

                    <div className="space-y-8">
                        {timeline.map((item, i) => (
                            <TimelineCard
                                key={i}
                                item={item}
                                index={i}
                                isInView={isInView}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineCard({
    item,
    index,
    isInView,
}: {
    item: TimelineItem;
    index: number;
    isInView: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative"
            id={`experience-item-${index}`}
        >
            {/* Timeline dot */}
            <div
                className="absolute -left-12 top-6 w-12 flex items-center justify-center"
            >
                <motion.div
                    className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                        background: `linear-gradient(135deg, ${item.color}, ${item.color}88)`,
                        boxShadow: `0 0 20px ${item.color}40`,
                    }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
                >
                    <item.icon className="w-5 h-5 text-white" />
                </motion.div>
            </div>

            {/* Card */}
            <div className="glass-card p-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span
                                className="text-xs px-2 py-0.5 rounded-full font-medium"
                                style={{
                                    background: `${item.color}20`,
                                    color: item.color,
                                }}
                            >
                                {item.type === "work" ? "Internship" : "Education"}
                            </span>
                        </div>
                        <h3
                            className="text-lg font-bold"
                            style={{ color: "var(--text-primary)" }}
                        >
                            {item.title}
                        </h3>
                        <p
                            className="font-medium text-sm"
                            style={{ color: item.color }}
                        >
                            {item.organization}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1 text-right text-sm" style={{ color: "var(--text-muted)" }}>
                        <div className="flex items-center gap-1 justify-end">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{item.period}</span>
                        </div>
                        <div className="flex items-center gap-1 justify-end">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{item.location}</span>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <ul className="space-y-2 mb-5">
                    {item.description.map((desc, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            <ArrowRight
                                className="w-4 h-4 mt-0.5 shrink-0"
                                style={{ color: item.color }}
                            />
                            {desc}
                        </li>
                    ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                        <span
                            key={skill}
                            className="text-xs px-3 py-1 rounded-full font-medium"
                            style={{
                                background: `${item.color}15`,
                                color: item.color,
                                border: `1px solid ${item.color}30`,
                            }}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
