"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";

export default function Contact() {
    return (
        <Section id="contact">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-6">Let's build <br /><span className="text-accent">something intelligent.</span></h2>
                        <p className="text-white/60 text-lg mb-12">
                            Currently open to new opportunities and interesting collaborations in the AI and Cloud space.
                            Whether you have a specific project in mind or just want to chat about AI agents, let's connect.
                        </p>

                        <div className="space-y-6">
                            <ContactLink icon={Mail} label="Email" value="hello@example.com" href="mailto:hello@example.com" />
                            <ContactLink icon={Linkedin} label="LinkedIn" value="linkedin.com/in/username" href="#" />
                            <ContactLink icon={Github} label="GitHub" value="github.com/username" href="#" />
                        </div>
                    </div>

                    <div className="glass rounded-3xl p-8 md:p-10 border-white/10">
                        <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-all" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Subject</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-all" placeholder="Project Inquiry" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-all resize-none" placeholder="Tell me about your project..."></textarea>
                            </div>
                            <button className="w-full py-4 rounded-xl bg-accent hover:bg-accent-secondary text-white font-bold flex items-center justify-center gap-2 transition-all">
                                Send Message <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </Section>
    );
}

function ContactLink({ icon: Icon, label, value, href }: { icon: any, label: string, value: string, href: string }) {
    return (
        <a href={href} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/30">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
        </a>
    );
}
