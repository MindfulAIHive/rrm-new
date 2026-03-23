"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
    title: string;
    category: string;
    image?: string; // Optional image path
    color?: string; // Fallback gradient color
}

export default function ProjectCard({ title, category, image, color = "from-blue-500 to-purple-600" }: ProjectCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
            {/* Image Container for Scroll Effect */}
            <div className="h-[400px] overflow-hidden relative">
                <div
                    className={cn(
                        "w-full transition-transform duration-[3000ms] ease-in-out transform translate-y-0 group-hover:-translate-y-[calc(100%-400px)]",
                        !image && `h-[800px] bg-gradient-to-b ${color}`
                    )}
                >
                    {image ? (
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-auto object-cover"
                        />
                    ) : (
                        // Mock UI Content for specific height
                        <div className="flex flex-col items-center justify-start h-full p-8 space-y-8 opacity-50">
                            <div className="w-full h-32 bg-white/10 rounded-lg animate-pulse" />
                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="h-32 bg-white/10 rounded-lg" />
                                <div className="h-32 bg-white/10 rounded-lg" />
                            </div>
                            <div className="w-full h-64 bg-white/10 rounded-lg" />
                            <div className="w-full h-32 bg-white/10 rounded-lg" />
                            <div className="grid grid-cols-3 gap-4 w-full">
                                <div className="h-32 bg-white/10 rounded-lg" />
                                <div className="h-32 bg-white/10 rounded-lg" />
                                <div className="h-32 bg-white/10 rounded-lg" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Overlay on hover (optional) */}
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
            </div>

            {/* Content Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-blue-400 text-sm font-medium tracking-wide uppercase mb-1">{category}</p>
                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowUpRight size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
}
