"use client";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    subtitle: string;
    className?: string;
}

export default function PageHeader({ title, subtitle, className }: PageHeaderProps) {
    return (
        <section className={cn("pt-40 pb-20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-b border-white/5", className)}>
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-slide-up">{title}</h1>
                <p className="max-w-2xl mx-auto text-lg text-slate-400 animate-slide-up [animation-delay:200ms]">
                    {subtitle}
                </p>
            </div>
        </section>
    );
}
