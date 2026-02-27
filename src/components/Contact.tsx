"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
    Mail,
    MessageSquare,
    User,
    Send,
    CheckCircle2,
    AlertCircle,
    Phone,
    MapPin,
    Github,
    Linkedin,
    Globe,
} from "lucide-react";

interface FormState {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const initialForm: FormState = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "buddarrajulalit@gmail.com",
        href: "mailto:buddarrajulalit@gmail.com",
        color: "#6366f1",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "India",
        color: "#d946ef",
    },
    {
        icon: Globe,
        label: "Open To",
        value: "Remote & On-site Opportunities",
        color: "#06b6d4",
    },
];

const socialLinks = [
    {
        icon: Github,
        label: "GitHub",
        href: "https://github.com/buddarrajulalit",
        color: "#f8fafc",
    },
    {
        icon: Linkedin,
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/buddarraju-lalit/",
        color: "#0a66c2",
    },
    {
        icon: Mail,
        label: "Email",
        href: "mailto:buddarrajulalit@gmail.com",
        color: "#6366f1",
    },
];

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [form, setForm] = useState<FormState>(initialForm);
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to send message");
            }

            setStatus("success");
            setForm(initialForm);
        } catch (err) {
            setStatus("error");
            setErrorMsg(
                err instanceof Error ? err.message : "Something went wrong. Please try again."
            );
        }
    };

    return (
        <section
            id="contact"
            className="section-padding relative overflow-hidden"
            style={{ background: "var(--bg-secondary)" }}
        >
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="orb orb-1"
                    style={{ top: "5%", right: "10%" }}
                />
                <div
                    className="orb orb-2"
                    style={{ bottom: "10%", left: "5%" }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    id="contact-header"
                >
                    <h2 className="section-title mb-4">
                        <span style={{ color: "var(--text-primary)" }}>Get In </span>
                        <span className="gradient-text">Touch</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
                    <p className="max-w-xl mx-auto text-base" style={{ color: "var(--text-muted)" }}>
                        Have an exciting project or opportunity? I&apos;d love to hear from you.
                        I typically respond within 24 hours.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-10">
                    {/* Left: Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="lg:col-span-2 space-y-6"
                        id="contact-info"
                    >
                        {/* Availability Card */}
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="w-3 h-3 rounded-full bg-green-400"
                                    style={{
                                        boxShadow: "0 0 8px #4ade80",
                                        animation: "pulse 2s ease-in-out infinite",
                                    }}
                                />
                                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                                    Available for Opportunities
                                </span>
                            </div>
                            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                                I&apos;m actively seeking internships and full-time roles in
                                <span style={{ color: "var(--text-secondary)" }}> AI/ML Engineering</span>,{" "}
                                <span style={{ color: "var(--text-secondary)" }}>Full Stack Development</span>,
                                and related fields.
                            </p>
                        </div>

                        {/* Contact details */}
                        <div className="space-y-3">
                            {contactInfo.map((info) => (
                                <div
                                    key={info.label}
                                    className="glass-card p-4 flex items-center gap-4"
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                        style={{ background: `${info.color}20` }}
                                    >
                                        <info.icon className="w-5 h-5" style={{ color: info.color }} />
                                    </div>
                                    <div>
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                            {info.label}
                                        </p>
                                        {info.href ? (
                                            <a
                                                href={info.href}
                                                className="text-sm font-medium hover:opacity-80 transition-opacity"
                                                style={{ color: "var(--text-primary)" }}
                                                id={`contact-${info.label.toLowerCase()}`}
                                            >
                                                {info.value}
                                            </a>
                                        ) : (
                                            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                                                {info.value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social links */}
                        <div className="glass-card p-5">
                            <p className="text-sm font-medium mb-4" style={{ color: "var(--text-secondary)" }}>
                                Connect on Social
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 py-3 rounded-xl flex flex-col items-center gap-1.5 transition-all duration-200 hover:scale-105"
                                        style={{
                                            background: `${link.color}15`,
                                            border: `1px solid ${link.color}25`,
                                        }}
                                        id={`contact-social-${link.label.toLowerCase()}`}
                                        aria-label={link.label}
                                    >
                                        <link.icon className="w-5 h-5" style={{ color: link.color }} />
                                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                                            {link.label}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="lg:col-span-3"
                        id="contact-form-container"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="glass-card p-8 space-y-5"
                            id="contact-form"
                        >
                            <h3 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                                Send a Message ✉️
                            </h3>

                            {/* Name & Email row */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                        <User className="w-3.5 h-3.5 inline mr-1" />
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                        className="form-input"
                                        id="contact-name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                        <Mail className="w-3.5 h-3.5 inline mr-1" />
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                        className="form-input"
                                        id="contact-email"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                    <MessageSquare className="w-3.5 h-3.5 inline mr-1" />
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    placeholder="Internship Opportunity / Project Collaboration"
                                    required
                                    className="form-input"
                                    id="contact-subject"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                    <Phone className="w-3.5 h-3.5 inline mr-1" />
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Hi Lalit, I'd love to talk about..."
                                    required
                                    rows={5}
                                    className="form-input"
                                    style={{ resize: "vertical", minHeight: 120 }}
                                    id="contact-message"
                                />
                            </div>

                            {/* Status messages */}
                            <AnimatePresence>
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2 p-3 rounded-lg text-sm"
                                        style={{
                                            background: "rgba(239,68,68,0.1)",
                                            border: "1px solid rgba(239,68,68,0.2)",
                                            color: "#f87171",
                                        }}
                                        id="contact-error"
                                    >
                                        <AlertCircle className="w-4 h-4 shrink-0" />
                                        {errorMsg}
                                    </motion.div>
                                )}
                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2 p-3 rounded-lg text-sm"
                                        style={{
                                            background: "rgba(16,185,129,0.1)",
                                            border: "1px solid rgba(16,185,129,0.2)",
                                            color: "#34d399",
                                        }}
                                        id="contact-success"
                                    >
                                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                                        Message sent successfully! I&apos;ll get back to you within 24–48 hours.
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit */}
                            <motion.button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 relative"
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                id="contact-submit-btn"
                            >
                                {status === "loading" ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
