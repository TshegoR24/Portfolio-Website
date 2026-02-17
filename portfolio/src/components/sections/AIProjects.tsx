"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Section from "@/components/ui/Section";
import { aiProjects } from "@/data";

export default function AIProjects() {
    return (
        <Section id="projects">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">Featured AI Projects</h2>
                    <p className="text-white/60 max-w-xl">
                        A selection of intelligent automation agents and developer toolkits built with cutting-edge LLM frameworks.
                    </p>
                </div>
                <div className="h-1 bg-gradient-to-r from-accent to-transparent flex-grow max-w-[200px] mb-4 hidden md:block" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {aiProjects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                ))}
            </div>
        </Section>
    );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-3xl overflow-hidden glass p-8 flex flex-col justify-between min-h-[320px] hover:border-accent/30 transition-all"
        >
            <div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold uppercase tracking-wider text-accent truncate max-w-[100px]">
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-white/50 leading-relaxed mb-8">{project.description}</p>
            </div>

            <div className="flex items-center gap-4">
                <a
                    href={project.github}
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    aria-label="GitHub Repository"
                >
                    <Github className="w-5 h-5" />
                </a>
                <a
                    href={project.live}
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    aria-label="Live Demo"
                >
                    <ExternalLink className="w-5 h-5" />
                </a>
            </div>

            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-0 group-hover:opacity-10 blur-[60px] transition-opacity pointer-events-none" />
        </motion.div>
    );
}
