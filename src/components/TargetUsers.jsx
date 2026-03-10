"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Stethoscope,
    Landmark,
    Building2,
    GraduationCap,
    Heart,
    Accessibility,
    Briefcase,
} from "lucide-react";

const primaryUsers = [
    { icon: Stethoscope, title: "Hospital Patients" },
    { icon: Landmark, title: "Bank Customers" },
    { icon: Building2, title: "Government Visitors" },
    { icon: GraduationCap, title: "University Students" },
];

const secondaryUsers = [
    { icon: Heart, title: "Elderly Citizens" },
    { icon: Accessibility, title: "People with Disabilities" },
    { icon: Briefcase, title: "Busy Professionals" },
];

function UserCard({ icon: Icon, title, delay, isInView, height = "140px" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay }}
            className="cursor-default group"
            style={{
                height,
                padding: "24px",
                borderRadius: "22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "14px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.borderColor = "rgba(167,139,113,0.35)";
                e.currentTarget.style.boxShadow = "0 0 50px rgba(167,139,113,0.25)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "none";
            }}
        >
            <div
                className="group-hover:scale-110 transition-transform duration-300"
                style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "rgba(167,139,113,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                <Icon className="w-6 h-6 text-[#c9b8a0]" />
            </div>
            <span
                style={{
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    fontWeight: 500,
                    fontSize: "15px",
                    color: "rgba(255,255,255,0.85)",
                    textAlign: "center",
                    whiteSpace: "nowrap",
                }}
            >
                {title}
            </span>
        </motion.div>
    );
}

export default function TargetUsers() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="users"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "120px" }}
        >
            <div style={{ maxWidth: "1100px", margin: "auto", width: "100%" }}>

                {/* Layer 1 — Section Intro */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "12px",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        opacity: 0.65,
                        color: "#c9b8a0",
                        marginBottom: "14px",
                    }}
                >
                    Target Users
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="font-heading text-center"
                    style={{
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        lineHeight: 1.2,
                        marginBottom: "14px",
                    }}
                >
                    Who Faces This <span className="text-gold-gradient">Problem</span>?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center"
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "16px",
                        opacity: 0.5,
                        color: "#ffffff",
                        marginBottom: "60px",
                    }}
                >
                    People who suffer from inefficient queues every day.
                </motion.p>

                {/* Layer 2 — Primary Users */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "12px",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        opacity: 0.7,
                        color: "#c9b8a0",
                        marginBottom: "24px",
                        textAlign: "center",
                    }}
                >
                    Primary Users
                </motion.div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "24px",
                    }}
                >
                    {primaryUsers.map((user, i) => (
                        <UserCard
                            key={i}
                            icon={user.icon}
                            title={user.title}
                            delay={0.35 + i * 0.08}
                            isInView={isInView}
                            height="140px"
                        />
                    ))}
                </div>

                {/* Layer 3 — Secondary Users */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "12px",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        opacity: 0.7,
                        color: "#c9b8a0",
                        marginBottom: "24px",
                        marginTop: "50px",
                        textAlign: "center",
                    }}
                >
                    Secondary Users
                </motion.div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                    }}
                >
                    {secondaryUsers.map((user, i) => (
                        <UserCard
                            key={i}
                            icon={user.icon}
                            title={user.title}
                            delay={0.65 + i * 0.08}
                            isInView={isInView}
                            height="120px"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
