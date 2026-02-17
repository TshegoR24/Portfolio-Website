"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { experience } from "@/data";

export default function Experience() {
    return (
        <Section id="experience">
            <div className="mb-20">
                <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4 text-center">Experience & Journey</h2>
                <p className="text-white/60 max-w-2xl mx-auto text-center">
                    A timeline of my professional growth, key projects, and industry milestones.
                </p>
            </div>

            <div className="max-w-4xl mx-auto relative">
                {/* Timeline Line */}
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

                <div className="space-y-12">
                    {experience.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex flex-col md:flex-row gap-8 items-start relative ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Dot */}
                            <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background -translate-x-1/2 mt-2 z-10 hidden md:block" />

                            <div className="w-full md:w-1/2 flex flex-col items-start md:items-stretch">
                                <div className={`p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-accent/20 transition-all w-full ${index % 2 === 0 ? "md:text-left" : "md:text-right md:items-end"
                                    }`}>
                                    <span className="text-accent font-bold text-sm mb-2 block">{item.date}</span>
                                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                            <div className="hidden md:block md:w-1/2" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
