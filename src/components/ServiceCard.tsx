"use client";

import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
    return (
        <div className="group p-8 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <Icon className="text-primary group-hover:text-white transition-colors duration-300" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {description}
            </p>
        </div>
    );
}
