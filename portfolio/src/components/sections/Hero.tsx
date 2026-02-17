"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Calendar } from "lucide-react";
import Section from "@/components/ui/Section";

export default function Hero() {
    return (
        <Section id="hero" className="min-h-screen flex items-center pt-20">
            <div className="max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-8"
                >
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-secondary">Available for new projects</span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold font-outfit leading-tight mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    AI Systems Engineer <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary">
                        building intelligent cloud products.
                    </span>
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    I design AI-powered automation systems and deploy resilient infrastructure on AWS.
                    Bridging the gap between LLM capabilities and production-grade software.
                </motion.p>

                <motion.div
                    className="flex flex-wrap gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <a
                        href="#projects"
                        className="group px-8 py-4 rounded-full bg-accent text-white font-bold flex items-center gap-2 hover:bg-accent-secondary transition-all"
                    >
                        View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a
                        href="#"
                        className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold flex items-center gap-2 hover:bg-white/10 transition-all"
                    >
                        Download CV <Download className="w-4 h-4" />
                    </a>
                    <a
                        href="#"
                        className="px-8 py-4 rounded-full bg-transparent text-white/70 font-bold flex items-center gap-2 hover:text-white transition-all"
                    >
                        Book a Call <Calendar className="w-4 h-4" />
                    </a>
                </motion.div>
            </div>

            {/* Visual Element */}
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/3">
                <motion.div
                    animate={{
                        rotate: [0, 5, 0, -5, 0],
                        y: [0, -10, 0, 10, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="aspect-square glass rounded-3xl rotate-12 flex items-center justify-center p-12 relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl" />
                    <div className="w-full h-full border border-white/10 rounded-2xl flex items-center justify-center bg-black/40">
                        <pre className="text-[10px] text-accent font-mono">
                            {`{
  "system": "AI-Agent-v1",
  "status": "online",
  "uptime": "99.9%",
  "capabilities": [
    "LLM-Orchestration",
    "Auto-Scaling",
    "Self-Healing"
  ]
}`}
                        </pre>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
