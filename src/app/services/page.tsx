"use client";

import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import { BarChart, Code, Globe, Layers, Layout, Users, Zap, Search, PenTool, Smartphone } from "lucide-react";

// Extended services list
const allServices = [
    {
        icon: Search,
        title: "Advanced SEO",
        description: "Technical audits, on-page optimization, and authority building to secure top rankings for high-intent keywords."
    },
    {
        icon: Layout,
        title: "High-End Web Design",
        description: "Award-winning aesthetics that capture your brand essence and captivate your audience instantly."
    },
    {
        icon: Code,
        title: "Custom Development",
        description: "Robust, scalable web applications built with Next.js, React, and modern serverless architectures."
    },
    {
        icon: Users,
        title: "Social Media Management",
        description: "Strategic content planning and community management to turn followers into brand advocates."
    },
    {
        icon: BarChart,
        title: "Paid Media Buying",
        description: "Multi-channel ad campaigns (Google, Meta, LinkedIn) optimized for maximum ROAS and CPA efficiency."
    },
    {
        icon: Smartphone,
        title: "Mobile App Development",
        description: "Native and cross-platform mobile experiences that provide seamless utility to your users."
    },
    {
        icon: PenTool,
        title: "Branding & Identity",
        description: "Comprehensive brand systems including logo design, typography, and visual guidelines."
    },
    {
        icon: Zap,
        title: "Performance Optimization",
        description: "Speed audits and infrastructure improvements to ensure your site loads instantly globally."
    },
    {
        icon: Layers,
        title: "Content Marketing",
        description: "Long-form content, whitepapers, and case studies that establish your brand as a thought leader."
    }
];

export default function ServicesPage() {
    return (
        <>
            <PageHeader
                title="Our Services"
                subtitle="A comprehensive suite of digital solutions designed to accelerate your growth."
            />

            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allServices.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-blue-600">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to dominate your market?</h2>
                    <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                        Stop settling for average. Partner with an agency that delivers extraordinary results.
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-slate-100 transition-colors shadow-xl">
                        Get a Free Audit
                    </a>
                </div>
            </section>
        </>
    );
}
