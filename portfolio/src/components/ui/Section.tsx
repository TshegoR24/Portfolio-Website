"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    container?: boolean;
}

export default function Section({ children, id, className = "", container = true }: SectionProps) {
    return (
        <section id={id} className={`py-20 md:py-32 relative ${className}`}>
            {container ? (
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        {children}
                    </motion.div>
                </div>
            ) : (
                <div className="relative z-10">{children}</div>
            )}
        </section>
    );
}
