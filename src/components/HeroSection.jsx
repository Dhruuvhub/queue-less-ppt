"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import {
    Cross,
    Landmark,
    GraduationCap,
    Building2,
    Stethoscope,
    Mail,
} from "lucide-react";

/* ═══════════════════════════════════════════
   SECTION 1 — INTRO HERO (Heading Only)
   ═══════════════════════════════════════════ */

function IntroHero() {
    return (
        <section
            id="hero"
            className="relative flex flex-col items-center justify-center text-center px-6 overflow-hidden"
            style={{ minHeight: "100vh" }}
        >
            <div style={{ maxWidth: "900px", margin: "auto" }}>
                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="font-heading"
                    style={{
                        fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                        lineHeight: 1.15,
                        letterSpacing: "-0.02em",
                        maxWidth: "900px",
                        margin: "0 auto",
                        textShadow: "0 0 40px rgba(167,139,113,0.25)",
                    }}
                >
                    The{" "}
                    <span className="text-gold-gradient">Future</span> of{" "}
                    <br className="hidden sm:block" />
                    <span className="text-gold-gradient">Waiting</span> is No Waiting
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontWeight: 500,
                        fontSize: "13px",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        opacity: 0.7,
                        color: "#c9b8a0",
                        marginTop: "20px",
                    }}
                >
                    QueueLess – Smart Digital Queue Management
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row justify-center"
                    style={{ gap: "16px", marginTop: "28px" }}
                >
                    <a
                        href="#solution"
                        className="group inline-flex items-center justify-center gap-3 bg-white text-black text-sm font-semibold rounded-full hover:bg-[#e8d5b7] transition-all duration-300 hover:scale-105"
                        style={{ padding: "22px 52px" }}
                    >
                        Explore the Idea
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a
                        href="#how-it-works"
                        className="group inline-flex items-center justify-center gap-3 border border-[#a78b71] text-[#c9b8a0] text-sm font-semibold rounded-full hover:bg-[#a78b71]/10 transition-all duration-300 hover:scale-105"
                        style={{ padding: "22px 52px" }}
                    >
                        <Play className="w-5 h-5" />
                        See How It Works
                    </a>
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
        </section>
    );
}

/* ═══════════════════════════════════════════
   SECTION 2 — QUEUELESS NETWORK (Node Diagram)
   ═══════════════════════════════════════════ */

/* 6 nodes with organic positions (SVG coords in 1000×560 viewBox) */
const satellites = [
    { label: "Hospital", icon: Cross, px: 500, py: 60, delay: 0 },
    { label: "Bank", icon: Landmark, px: 850, py: 170, delay: 0.15 },
    { label: "University", icon: GraduationCap, px: 830, py: 400, delay: 0.3 },
    { label: "Post Office", icon: Mail, px: 500, py: 500, delay: 0.45 },
    { label: "Clinic", icon: Stethoscope, px: 170, py: 400, delay: 0.6 },
    { label: "Govt Office", icon: Building2, px: 150, py: 170, delay: 0.75 },
];

/* Quadratic bezier curve from hub center to node */
function curvedPath(cx, cy, nx, ny) {
    const mx = (cx + nx) / 2;
    const my = (cy + ny) / 2;
    const dx = nx - cx;
    const dy = ny - cy;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const sign = nx > cx ? 1 : nx < cx ? -1 : (ny < cy ? 1 : -1);
    const offset = 50 * sign;
    const cpx = mx + (-dy / len) * offset;
    const cpy = my + (dx / len) * offset;
    return `M${cx},${cy} Q${cpx.toFixed(1)},${cpy.toFixed(1)} ${nx},${ny}`;
}

function NetworkSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const cx = 500;
    const cy = 280;

    return (
        <section
            id="network"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh" }}
        >
            {/* Section label */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="section-label text-center mb-6"
            >
                Where It Works
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-heading text-2xl lg:text-4xl text-center mb-12"
            >
                The <span className="text-gold-gradient">QueueLess</span> Network
            </motion.h2>

            {/* Network diagram */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative w-full mx-auto"
                style={{ maxWidth: "1000px", aspectRatio: "10/5.6" }}
            >
                {/* SVG curved connection lines */}
                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 1000 560"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                >
                    {satellites.map((node, i) => (
                        <path
                            key={i}
                            d={curvedPath(cx, cy, node.px, node.py)}
                            stroke="#c9b8a0"
                            strokeOpacity="0.35"
                            fill="none"
                            className="node-line"
                            style={{ animationDelay: `${i * 0.4}s` }}
                        />
                    ))}
                </svg>

                {/* Central hub */}
                <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                >
                    <div
                        className="glass-card flex items-center justify-center"
                        style={{
                            width: "180px",
                            height: "100px",
                            boxShadow: "0 0 120px rgba(167,139,113,0.25)",
                        }}
                    >
                        <div className="text-center">
                            <div className="text-[9px] uppercase tracking-[0.2em] text-[#c9b8a0] mb-0.5">
                                QueueLess
                            </div>
                            <div className="text-lg font-bold text-white">Hub</div>
                            <div className="pulse-dot mx-auto mt-1.5" />
                        </div>
                    </div>
                </motion.div>

                {/* Satellite node cards */}
                {satellites.map((node, i) => {
                    const Icon = node.icon;
                    const leftPct = (node.px / 1000) * 100;
                    const topPct = (node.py / 560) * 100;

                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{
                                duration: 0.6,
                                delay: 0.4 + node.delay,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-default group"
                            style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        >
                            <div
                                className="flex items-center transition-all duration-300 group-hover:scale-105"
                                style={{
                                    minWidth: "200px",
                                    height: "72px",
                                    padding: "12px 18px",
                                    borderRadius: "18px",
                                    background: "rgba(255,255,255,0.03)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    gap: "12px",
                                    whiteSpace: "nowrap",
                                    boxShadow: "none",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                                    e.currentTarget.style.boxShadow = "0 0 40px rgba(167,139,113,0.25)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                    e.currentTarget.style.boxShadow = "none";
                                }}
                            >
                                <div
                                    className="flex-shrink-0 flex items-center justify-center"
                                    style={{
                                        width: "42px",
                                        height: "42px",
                                        borderRadius: "12px",
                                        background: "rgba(167,139,113,0.12)",
                                    }}
                                >
                                    <Icon className="w-5 h-5 text-[#c9b8a0]" />
                                </div>
                                <span
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontWeight: 500,
                                        fontSize: "15px",
                                        color: "rgba(255,255,255,0.85)",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {node.label}
                                </span>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}

/* ═══════════════════════════════════════════
   EXPORT — Both sections rendered together
   ═══════════════════════════════════════════ */

export default function HeroSection() {
    return (
        <>
            <IntroHero />
            <NetworkSection />
        </>
    );
}
