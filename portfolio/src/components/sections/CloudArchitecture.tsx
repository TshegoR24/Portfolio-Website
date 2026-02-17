"use client";

import { motion } from "framer-motion";
import { Server, Database, Shield, Zap } from "lucide-react";
import Section from "@/components/ui/Section";
import { cloudProjects } from "@/data";

export default function CloudArchitecture() {
    return (
        <Section id="architecture">
            <div className="mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4 text-center">Cloud Architecture Projects</h2>
                <p className="text-white/60 max-w-2xl mx-auto text-center">
                    Scalable, resilient, and secure infrastructure designs deployed on AWS using Infrastructure as Code.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {cloudProjects.map((project, index) => (
                    <ArchitectureCard key={project.title} project={project} index={index} />
                ))}
            </div>
        </Section>
    );
}

function ArchitectureCard({ project, index }: { project: any; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-accent/20 transition-all flex flex-col md:flex-row gap-8"
        >
            <div className="flex-grow">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{project.summary}</p>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-accent mt-1 shrink-0" />
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1">Scalability</p>
                            <p className="text-xs">{project.scalability}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-accent mt-1 shrink-0" />
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1">Security</p>
                            <p className="text-xs">{project.security}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:w-32 flex flex-col gap-2 shrink-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/30 px-2">Services</p>
                {project.services.map((service: string) => (
                    <div key={service} className="px-3 py-2 rounded-lg bg-black/40 border border-white/5 text-[10px] font-medium text-white/70">
                        {service}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
