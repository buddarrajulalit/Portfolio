"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setLoading(false), 400);
                    return 100;
                }
                return prev + Math.random() * 15 + 5;
            });
        }, 100);

        return () => clearInterval(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
                    style={{ background: "var(--bg-primary)" }}
                    id="loading-screen"
                >
                    {/* Background orbs */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div
                            className="orb orb-1"
                            style={{ top: "20%", left: "20%" }}
                        />
                        <div
                            className="orb orb-2"
                            style={{ bottom: "20%", right: "20%" }}
                        />
                    </div>

                    {/* Logo */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, ease: "backOut" }}
                        className="relative z-10 mb-8"
                    >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-2xl">
                            <span className="text-white font-bold text-3xl font-mono">L</span>
                        </div>
                        <div className="absolute inset-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 blur-xl opacity-50 animate-pulse-slow" />
                    </motion.div>

                    {/* Name */}
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg font-semibold mb-2"
                        style={{ color: "var(--text-primary)" }}
                    >
                        Lalit Buddarraju
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-sm mb-10"
                        style={{ color: "var(--text-muted)" }}
                    >
                        AI & Full Stack Developer
                    </motion.p>

                    {/* Progress Bar */}
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "200px" }}
                        transition={{ delay: 0.4 }}
                        className="relative h-1 rounded-full overflow-hidden"
                        style={{ background: "rgba(99,102,241,0.2)", width: 200 }}
                    >
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                background: "linear-gradient(90deg, #6366f1, #d946ef)",
                                width: `${Math.min(progress, 100)}%`,
                                transition: "width 0.1s ease",
                            }}
                        />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-3 text-xs"
                        style={{ color: "var(--text-muted)" }}
                    >
                        {Math.min(Math.round(progress), 100)}%
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
