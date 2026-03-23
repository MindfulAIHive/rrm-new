"use client";

import PageHeader from "@/components/PageHeader";

const teamMembers = [
    { name: "Alex Sterling", role: "CEO & Founder", initials: "AS", bio: "Former Google strategist with a passion for scaling businesses." },
    { name: "Sarah Chen", role: "Head of Strategy", initials: "SC", bio: "Data wizard who turns analytics into actionable growth plans." },
    { name: "Marcus Thorne", role: "Lead Developer", initials: "MT", bio: "Full-stack architect specializing in performance-first applications." },
    { name: "Elena Rodriguez", role: "Creative Director", initials: "ER", bio: "Award-winning designer with an eye for premium aesthetics." },
    { name: "David Kim", role: "PPC Specialist", initials: "DK", bio: "Managed over $10M in ad spend with industry-leading ROI." },
    { name: "Jessica Low", role: "Content Lead", initials: "JL", bio: "Storyteller who crafts compelling narratives that convert." }
];

export default function TeamPage() {
    return (
        <>
            <PageHeader
                title="Meet The Experts"
                subtitle="The minds behind the magic. We are a diverse team of specialists united by a single goal: your success."
            />

            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="group bg-slate-900/50 rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2">
                                <div className="w-32 h-32 mx-auto bg-slate-800 rounded-full border-4 border-slate-700 mb-6 flex items-center justify-center text-3xl font-bold text-slate-600 group-hover:border-primary transition-colors overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800" />
                                    <span className="relative z-10">{member.initials}</span>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                                    <p className="text-primary font-medium mb-4">{member.role}</p>
                                    <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-950 border-t border-white/5 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-white mb-6">Join Our Team</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-10">
                        We are always looking for exceptional talent to join our ranks. If you think you have what it takes, we want to hear from you.
                    </p>
                    <a href="/hiring" className="inline-block px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10">
                        View Open Positions
                    </a>
                </div>
            </section>
        </>
    );
}
