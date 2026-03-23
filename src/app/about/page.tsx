"use client";

import PageHeader from "@/components/PageHeader";
import { CheckCircle } from "lucide-react";

export default function AboutPage() {
    return (
        <>
            <PageHeader
                title="Our Story"
                subtitle="We are a collective of digital craftsmen, strategists, and visionaries dedicated to redefining what's possible in the digital landscape."
            />

            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-6">Born from a desire to do better.</h2>
                            <div className="space-y-6 text-slate-400 leading-relaxed">
                                <p>
                                    Restart Rise Media wasn't founded to be just another agency. It was born from the frustrating realization that most businesses were being served cookie-cutter solutions in a custom-tailored world.
                                </p>
                                <p>
                                    We set out to change that. By combining elite design with data-driven performance marketing, we created a new breed of agency—one that cares as much about your bottom line as we do about pixel-perfect aesthetics.
                                </p>
                                <p>
                                    Today, we partner with ambitious brands across the globe, acting not just as service providers, but as an extension of their growth teams.
                                </p>
                            </div>
                        </div>
                        <div className="relative h-[400px] rounded-2xl overflow-hidden bg-slate-800 border border-white/5">
                            {/* Abstract Visual */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20" />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-950 to-transparent">
                                <div className="text-white font-bold text-2xl">From startup to enterprise.</div>
                                <div className="text-slate-400">We scale with you.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-900/30 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
                        <p className="text-slate-400">The principles that guide every decision we make.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Radical Transparency", desc: "No hidden fees, no jargon. Just honest data and clear communication." },
                            { title: "Relentless Innovation", desc: "We don't follow trends; we set them. If it's standard, we improve it." },
                            { title: "Impact Over Output", desc: "We measure success by revenue generated, not just deliverables shipped." }
                        ].map((val, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-slate-950 border border-white/5 hover:border-primary/50 transition-colors">
                                <CheckCircle className="text-primary mb-4" size={32} />
                                <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
                                <p className="text-slate-400">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};