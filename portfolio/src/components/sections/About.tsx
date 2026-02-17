"use client";

import { motion } from "framer-motion";
import { Bot, MessageSquare, Cloud, Zap, Box } from "lucide-react";
import Section from "@/components/ui/Section";
import { skills } from "@/data";

const iconMap: Record<string, any> = {
    Bot: Bot,
    MessageSquare: MessageSquare,
    Cloud: Cloud,
    Zap: Zap,
    Box: Box,
};

export default function About() {
    return (
        <Section id="about">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-8 leading-tight">
                        I design systems that <br />
                        <span className="text-accent">bridge intelligence</span> and scale.
                    </h2>
                    <div className="space-y-6 text-white/60 text-lg leading-relaxed">
                        <p>
                            With a deep focus on AI system design and cloud-native architecture, I help businesses
                            deploy resilient, automated solutions that leverage the latest in LLM technology.
                        </p>
                        <p>
                            My approach combines rigorous prompt engineering with event-driven cloud infrastructure
                            to create products that are not just "AI-powered" but production-ready and scalable.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-4">
                        {skills.map((skill) => {
                            const Icon = iconMap[skill.icon];
                            return (
                                <div
                                    key={skill.name}
                                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 hover:bg-accent/10 hover:border-accent/30 transition-all cursor-default"
                                >
                                    <Icon className="w-4 h-4 text-accent" />
                                    <span className="text-sm font-medium">{skill.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <SkillCard
                        title="AI Agents"
                        description="Developing autonomous agents with tool-calling and complex orchestration."
                        delay={0.1}
                    />
                    <SkillCard
                        title="AWS Architecture"
                        description="Designing high-availability, serverless, and container-based solutions."
                        delay={0.2}
                    />
                    <SkillCard
                        title="DevOps"
                        description="Implementing seamless CI/CD pipelines for automated deployments."
                        delay={0.3}
                    />
                    <SkillCard
                        title="Full-Stack AI"
                        description="Building end-to-end applications with Next.js and AI integrations."
                        delay={0.4}
                    />
                </div>
            </div>
        </Section>
    );
}

function SkillCard({ title, description, delay }: { title: string; description: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 transition-all group"
        >
            <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{title}</h3>
            <p className="text-sm text-white/50 leading-relaxed">{description}</p>
        </motion.div>
    );
}
