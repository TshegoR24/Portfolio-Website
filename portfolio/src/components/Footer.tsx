import Link from "next/link";
import { Cpu, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-black/30 backdrop-blur-sm">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center group-hover:rotate-12 transition-transform">
                                <Cpu className="text-white w-5 h-5" />
                            </div>
                            <span className="text-lg font-bold tracking-tight">AI Systems <span className="text-accent">Engineer</span></span>
                        </Link>
                        <p className="text-sm opacity-50 max-w-xs text-center md:text-left">
                            Building intelligent, scalable cloud-native products with AI and AWS.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Github /></a>
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Linkedin /></a>
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><Mail /></a>
                    </div>

                    <div className="text-sm opacity-40">
                        © {new Date().getFullYear()} All Rights Reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
