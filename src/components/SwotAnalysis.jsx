"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TrendingUp, AlertTriangle, Lightbulb, ShieldAlert } from "lucide-react";

const swotData = [
    {
        icon: TrendingUp,
        title: "Strengths",
        items: [
            "Reduces waiting time in queues",
            "Mobile queue tracking for users",
            "Reduces overcrowding in service areas",
            "Priority support for elderly users",
            "Digital tokens reduce paperwork",
        ],
    },
    {
        icon: AlertTriangle,
        title: "Weaknesses",
        items: [
            "Requires internet or smartphone access",
            "Initial setup cost for kiosks",
            "Some elderly users may struggle with digital systems",
            "Dependence on system uptime",
        ],
    },
    {
        icon: Lightbulb,
        title: "Opportunities",
        items: [
            "Integration with smart city infrastructure",
            "Expansion to hospitals, banks, restaurants, government offices",
            "Partnerships with public service platforms",
            "AI prediction for waiting times",
        ],
    },
    {
        icon: ShieldAlert,
        title: "Threats",
        items: [
            "Server downtime or technical failures",
            "Data privacy concerns",
            "Competition from similar apps",
            "Resistance to adopting new technology",
        ],
    },
];

function FlipCard({ quadrant, index, isInView }) {
    const [flipped, setFlipped] = useState(false);
    const Icon = quadrant.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: 0.5,
                delay: 0.3 + index * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
            onClick={() => setFlipped((prev) => !prev)}
            className="cursor-pointer"
            style={{ perspective: "1200px" }}
            onMouseEnter={(e) => {
                if (!flipped) {
                    e.currentTarget.querySelector(".flip-inner").style.transform = "translateY(-6px)";
                    e.currentTarget.querySelector(".flip-inner").style.boxShadow =
                        "0 20px 40px rgba(0,0,0,0.4), 0 0 60px rgba(167,139,113,0.2)";
                }
            }}
            onMouseLeave={(e) => {
                if (!flipped) {
                    e.currentTarget.querySelector(".flip-inner").style.transform = "translateY(0)";
                    e.currentTarget.querySelector(".flip-inner").style.boxShadow = "none";
                }
            }}
        >
            <div
                className="flip-inner"
                style={{
                    position: "relative",
                    width: "100%",
                    minHeight: "240px",
                    borderRadius: "24px",
                    transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
                    transformStyle: "preserve-3d",
                    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    boxShadow: flipped ? "0 0 80px rgba(167,139,113,0.25)" : "none",
                }}
            >
                {/* FRONT SIDE */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        borderRadius: "24px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "12px",
                        padding: "28px",
                    }}
                >
                    <div
                        style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "14px",
                            background: "rgba(167,139,113,0.12)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Icon style={{ width: "24px", height: "24px", color: "#c9b8a0" }} />
                    </div>
                    <h3
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "rgba(255,255,255,0.9)",
                            margin: 0,
                        }}
                    >
                        {quadrant.title}
                    </h3>
                    <span
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "12px",
                            color: "rgba(255,255,255,0.6)",
                        }}
                    >
                        Click to view details
                    </span>
                </div>

                {/* BACK SIDE */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        borderRadius: "24px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(167,139,113,0.25)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        padding: "28px",
                        overflowY: "auto",
                    }}
                >
                    <div
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontWeight: 600,
                            fontSize: "15px",
                            color: "#c9b8a0",
                            marginBottom: "4px",
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                        }}
                    >
                        {quadrant.title}
                    </div>
                    {quadrant.items.map((item, j) => (
                        <div
                            key={j}
                            style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "10px",
                            }}
                        >
                            <span
                                style={{
                                    color: "#c9b8a0",
                                    fontSize: "14px",
                                    lineHeight: "1.5",
                                    flexShrink: 0,
                                }}
                            >
                                •
                            </span>
                            <span
                                style={{
                                    fontFamily: "var(--font-inter), Inter, sans-serif",
                                    fontSize: "14px",
                                    color: "rgba(255,255,255,0.85)",
                                    lineHeight: "1.5",
                                }}
                            >
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export default function SwotAnalysis() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="swot"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "80px" }}
        >
            <div style={{ maxWidth: "1100px", margin: "auto", width: "100%" }}>

                {/* Section Intro */}
                <div style={{ textAlign: "center" }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "12px",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            opacity: 0.65,
                            color: "#c9b8a0",
                            marginBottom: "10px",
                        }}
                    >
                        SWOT Analysis
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-heading"
                        style={{
                            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                            lineHeight: 1.2,
                            marginBottom: "12px",
                        }}
                    >
                        Strategic Analysis of{" "}
                        <span className="text-gold-gradient">QueueLess</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "15px",
                            opacity: 0.75,
                            color: "#ffffff",
                            marginBottom: "40px",
                            maxWidth: "500px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        Understanding the strengths, risks, and future potential of the system.
                    </motion.p>
                </div>

                {/* 2×2 SWOT Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(280px, 1fr))",
                        gap: "20px",
                    }}
                >
                    {swotData.map((quadrant, i) => (
                        <FlipCard
                            key={i}
                            quadrant={quadrant}
                            index={i}
                            isInView={isInView}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
