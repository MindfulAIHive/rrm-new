"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart, Code, Globe, Layers, Layout, Users, Zap, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import { useState } from "react";
import { cn } from "@/lib/utils";

// --- Project Data ---
const projects = [
  {
    title: "FinTech Dashboard",
    category: "SaaS Platform",
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "Luxury E-Commerce",
    category: "Web Development",
    color: "from-purple-600 to-pink-500",
  },
  {
    title: "Real Estate Portal",
    category: "Custom Web App",
    color: "from-emerald-600 to-teal-500",
  },
  {
    title: "Health & Wellness",
    category: "Brand Identity",
    color: "from-rose-500 to-orange-500",
  }
];

// --- Services Data ---
const services = [
  {
    icon: Globe,
    title: "SEO Optimization",
    description: "Dominate search rankings with data-driven strategies that drive organic traffic and qualified leads."
  },
  {
    icon: Layout,
    title: "Web Design & Development",
    description: "Premium, responsive websites built on modern frameworks like Next.js for speed and scalability."
  },
  {
    icon: Users,
    title: "Social Media Marketing",
    description: "Engage your audience with compelling content and targeted campaigns across all major platforms."
  },
  {
    icon: BarChart,
    title: "PPC Advertising",
    description: "Maximize ROI with precision-targeted ad campaigns on Google, Facebook, and LinkedIn."
  },
  {
    icon: Zap,
    title: "Conversion Rate Optimization",
    description: "Turn visitors into customers through scientific testing and user experience enhancements."
  },
  {
    icon: Layers,
    title: "Content Strategy",
    description: "Build authority and trust with high-value content that resonates with your target audience."
  }
];

// --- Stats Data ---
const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50M+", label: "Revenue Generated" },
  { value: "10+", label: "Years Experience" }
];

// --- FAQ Component ---
const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-white/5 rounded-xl bg-slate-900/30 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full p-6 text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-lg font-medium text-white">{question}</span>
        {isOpen ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-slate-400" />}
      </button>
      <div
        className={cn(
          "px-6 text-slate-400 overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {answer}
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[0%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 animate-fade-in">
            <span className="flex w-2 h-2 text-blue-600 bg-blue-100 rounded-full mr-2 animate-pulse" />
            Welcome to Restart Rise Media
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 animate-slide-up [animation-delay:200ms]">
            Scale. Succeed. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Sustain.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 animate-slide-up [animation-delay:400ms]">
            We build premium digital experiences and data-driven marketing strategies that accelerate growth for ambitious brands.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up [animation-delay:600ms]">
            <Link
              href="/contact"
              className="px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-full transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2"
            >
              Start Your Project <ArrowRight size={20} />
            </Link>
            <Link
              href="#projects"
              className="px-8 py-4 bg-transparent border border-white/10 hover:border-primary/50 hover:bg-white/5 text-white font-medium rounded-full transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CLIENT LOGOS */}
      <section className="py-10 border-y border-white/5 bg-slate-950/50">
        <div className="container mx-auto px-6 overflow-hidden">
          <p className="text-center text-slate-500 text-sm font-medium uppercase tracking-widest mb-8">Trusted by Industry Leaders</p>
          <div className="flex justify-between items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500 gap-8 overflow-x-auto no-scrollbar">
            {/* Using text placeholders for logos as per requirements "Minimal clean style" */}
            {["TechCorp", "InnovateX", "GlobalFlow", "NextGen", "AlphaStream", "BlueWave"].map((logo) => (
              <span key={logo} className="text-2xl font-bold text-slate-400 pointer-events-none whitespace-nowrap">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / SCALE-SUCCEED-SUSTAIN */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Not Just a Vendor.<br />
                <span className="text-primary">A Growth Partner.</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                At Restart Rise Media, we don't just deliver services; we execute strategies designed for long-term dominance. Our methodology is simple yet powerful:
              </p>

              <div className="space-y-6">
                {[
                  { title: "Scale", desc: "Rapidly expand your reach with aggressive, data-backed acquisition channels." },
                  { title: "Succeed", desc: "Convert traffic into loyal customers through optimized user journeys." },
                  { title: "Sustain", desc: "Build lasting brand equity and recurring revenue streams." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/5 p-8 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/5 pulse-slow" />
                <div className="grid grid-cols-2 gap-4 w-full h-full opacity-50">
                  <div className="bg-slate-700/50 rounded-lg h-[80%] my-auto animate-pulse" />
                  <div className="bg-slate-700/30 rounded-lg h-[60%] my-auto" />
                  <div className="bg-slate-700/30 rounded-lg h-[60%] my-auto" />
                  <div className="bg-slate-700/50 rounded-lg h-[80%] my-auto animate-pulse" />
                </div>
              </div>
            </div> */}




<div className="relative max-w-xl">
  {/* The Black "Hard Shadow" Background Layer */}
  <div className="absolute inset-0 translate-x-3 translate-y-3 bg-black rounded-sm" />

  {/* The Main Content Card */}
  <div className="relative bg-white border border-slate-200 p-8 md:p-10 flex flex-col h-full">
    
    {/* Quote Image Replacement */}
    <div className="mb-6">
      <img 
        src="/path-to-your-quote-icon.png" 
        alt="Quote Icon" 
        className="w-10 h-auto opacity-80"
      />
    </div>

    {/* Testimonial Text */}
    <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-8 font-light">
      At <span className="font-bold text-slate-900">ROASlift</span>, we don't just market brands—we ignite their potential. My vision is to create digital success stories that inspire, innovate, and leave a lasting impact.
    </p>

    {/* Founder Footer */}
    <div className="mt-auto">
      <h3 className="text-2xl font-bold text-[#0F172A] mb-1">Mubarak Ali</h3>
      <p className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-900">
        Founder & CEO
      </p>
    </div>
  </div>
</div>






          </div>
        </div>
      </section>

      {/* 4. SERVICES GRID */}
      <section className="py-24" id="services">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Comprehensive Digital Solutions</h2>
            <p className="text-slate-400 text-lg">
              Everything you need to grow your digital presence under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS */}
      <section className="py-20 bg-blue-600/5 border-y border-blue-500/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Our Process</h2>
            <p className="text-slate-400 text-lg">Streamlined for speed and impact.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We analyze your business, goals, and competitors to craft a winning strategy." },
              { step: "02", title: "Execution", desc: "Our experts implement the plan with precision, using best-in-class tools and tech." },
              { step: "03", title: "Optimization", desc: "We monitor performance 24/7 and refine aimed at maximizing ROI." }
            ].map((item, i) => (
              <div key={i} className="relative p-8 border border-white/10 rounded-2xl bg-slate-900/50">
                <div className="text-6xl font-black text-slate-800 absolute top-4 right-6 opacity-50 select-none">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{item.title}</h3>
                <p className="text-slate-400 relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TEAM MEMBERS */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Meet The Experts</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Sterling", role: "CEO & Founder", initials: "AS" },
              { name: "Sarah Chen", role: "Head of Strategy", initials: "SC" },
              { name: "Marcus Thorne", role: "Lead Developer", initials: "MT" }
            ].map((member, i) => (
              <div key={i} className="group text-center">
                <div className="w-48 h-48 mx-auto bg-slate-800 rounded-full border-4 border-slate-700 mb-6 flex items-center justify-center text-3xl font-bold text-slate-600 group-hover:border-primary transition-colors overflow-hidden relative">
                  {/* Placeholder for real team photo */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800" />
                  <span className="relative z-10">{member.initials}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROJECTS / PORTFOLIO */}
      <section className="py-24" id="projects">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Recent Work</h2>
            <p className="text-slate-400 text-lg">A selection of our latest digital masterpieces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                category={project.category}
                color={project.color}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/projects" className="text-white hover:text-primary font-bold inline-flex items-center gap-2 border-b border-transparent hover:border-primary transition-all">
              View All Projects <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How long does a typical project take?", a: "Timelines vary by scope, but a standard website typically takes 4-8 weeks from discovery to launch." },
              { q: "Do you offer ongoing support?", a: "Yes, we provide comprehensive maintenance packages to ensure your digital assets remain secure and performant." },
              { q: "What is your pricing structure?", a: "We offer project-based pricing and monthly retainers tailored to your specific needs and goals." },
              { q: "Can you help with rebranding?", a: "Absolutely. Our design team specializes in creating cohesive brand identities that resonate with modern audiences." }
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT FORM */}
      <section className="py-24 relative overflow-hidden" id="contact">
        <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Let's create something extraordinary.</h2>
              <p className="text-slate-400 text-lg mb-12">
                Ready to take your business to the next level? Fill out the form, and we'll get back to you within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Global Reach</h4>
                    <p className="text-slate-500">Serving clients worldwide</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Fast Turnaround</h4>
                    <p className="text-slate-500">Agile development cycles</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
