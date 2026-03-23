"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-white/5 py-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">
                            Restart Rise <span className="text-primary">Media</span>
                        </h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Premium digital marketing solutions designed to help your business scale, succeed, and sustain in the modern era.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/team" className="text-slate-400 hover:text-primary transition-colors">Our Team</Link></li>
                            <li><Link href="/hiring" className="text-slate-400 hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold">Services</h3>
                        <ul className="space-y-2">
                            <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">SEO Optimization</Link></li>
                            <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">Social Media</Link></li>
                            <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">PPC Campaigns</Link></li>
                            <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">Web Development</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold">Connect</h3>
                        <p className="text-slate-400 text-sm">hello@restartrisemedia.com</p>
                        <p className="text-slate-400 text-sm">+1 (555) 123-4567</p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-12 pt-8 text-center text-slate-600 text-sm">
                    &copy; {new Date().getFullYear()} Restart Rise Media. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
