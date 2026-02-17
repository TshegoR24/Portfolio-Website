"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const stack = {
    "AI / ML": ["OpenAI APIs", "LangChain", "Vector Databases", "Embeddings", "HuggingFace"],
    "Cloud": ["AWS Lambda", "S3 & CloudFront", "ECS/Docker", "DynamoDB", "Terraform", "IAM"],
    "Development": ["React / Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Python"]
};

export default function TechStack() {
    return (
        <Section id="stack">
            <div className="glass rounded-3xl p-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-10 blur-[100px] -z-10" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-secondary opacity-10 blur-[100px] -z-10" />

                <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-12 text-center md:text-left">Technical Stack</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {Object.entries(stack).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 className="text-accent font-bold uppercase tracking-widest text-xs mb-6 px-1 border-l-2 border-accent">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {items.map((item) => (
                                    <div
                                        key={item}
                                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 transition-all cursor-default text-sm"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
