"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const team = [
    "Dhruv Raj",
    "Akhir Pratap",
    "Dakshesh Singh",
    "Manik",
];

export default function Footer() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <footer
            id="contact"
            ref={ref}
            className="relative"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
            <div
                style={{
                    maxWidth: "1100px",
                    margin: "auto",
                    padding: "40px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "20px",
                    textAlign: "center",
                }}
            >
                {/* Class & Subject */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "12px",
                        color: "rgba(255,255,255,0.3)",
                        letterSpacing: "0.1em",
                    }}
                >
                    Class 506-B · Design Thinking and Innovation
                </motion.div>

                {/* Presented by */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                        justifyContent: "center",
                    }}
                >
                    <span
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "11px",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.2)",
                            fontWeight: 500,
                        }}
                    >
                        Presented by
                    </span>
                    {team.map((name, i) => (
                        <span
                            key={i}
                            style={{
                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                fontSize: "13px",
                                color: "rgba(255,255,255,0.45)",
                                fontWeight: 500,
                            }}
                        >
                            {name}{i < team.length - 1 ? " ·" : ""}
                        </span>
                    ))}
                </motion.div>

                {/* Copyright */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.15)",
                    }}
                >
                    © 2026 QueueLess. All rights reserved.
                </motion.p>
            </div>
        </footer>
    );
}
