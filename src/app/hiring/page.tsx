"use client";

import PageHeader from "@/components/PageHeader";
import { ArrowRight, DollarSign, Heart, Laptop } from "lucide-react";

export default function HiringPage() {
    return (
        <>
            <PageHeader
                title="Careers"
                subtitle="Build the future of digital marketing with us. We're looking for relentless innovators."
            />

            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-6">Why Join Restart Rise Media?</h2>
                            <p className="text-slate-400 mb-8 leading-relaxed">
                                We believe that great work comes from happy, supported, and challenged people. We've built a culture that rewards initiative and fosters growth.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { icon: Laptop, title: "Remote-First Culture", desc: "Work from anywhere in the world. We focus on output, not hours." },
                                    { icon: DollarSign, title: "Competitive Compensation", desc: "Top-tier salary, performance bonuses, and equity options." },
                                    { icon: Heart, title: "Comprehensive Benefits", desc: "Health insurance, learning stipends, and generous PTO." }
                                ].map((perk, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1 bg-blue-500/10 p-2 rounded-lg text-primary">
                                            <perk.icon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-1">{perk.title}</h3>
                                            <p className="text-slate-400">{perk.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-900/50 rounded-2xl p-8 border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-8">Open Positions</h3>
                            <div className="space-y-4">
                                {[
                                    { title: "Senior React Developer", dept: "Engineering", type: "Full-time" },
                                    { title: "Digital Marketing Manager", dept: "Marketing", type: "Full-time" },
                                    { title: "UI/UX Designer", dept: "Design", type: "Contract" },
                                    { title: "Sales Development Rep", dept: "Sales", type: "Full-time" }
                                ].map((job, i) => (
                                    <div key={i} className="group p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 cursor-pointer flex items-center justify-between">
                                        <div>
                                            <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{job.title}</h4>
                                            <div className="flex gap-3 text-sm text-slate-500 mt-1">
                                                <span>{job.dept}</span>
                                                <span>•</span>
                                                <span>{job.type}</span>
                                            </div>
                                        </div>
                                        <ArrowRight className="text-slate-600 group-hover:text-primary transition-colors" />
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-8 border-t border-white/5 text-center">
                                <p className="text-slate-400 mb-4">Don't see your role?</p>
                                <a href="mailto:careers@restartrisemedia.com" className="text-white hover:text-primary font-bold transition-colors">
                                    Email us your resume &rarr;
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
