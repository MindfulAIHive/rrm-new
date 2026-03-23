"use client";

import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <PageHeader
                title="Get In Touch"
                subtitle="Ready to start your project? We're here to help you scale."
            />

            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>
                            <div className="space-y-8 mb-12">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 bg-slate-800 p-3 rounded-lg text-white">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">Our Office</h3>
                                        <p className="text-slate-400">
                                            123 Innovation Drive, Suite 400<br />
                                            Tech City, TC 90210
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 bg-slate-800 p-3 rounded-lg text-white">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">Email Us</h3>
                                        <p className="text-slate-400">hello@restartrisemedia.com</p>
                                        <p className="text-slate-400">support@restartrisemedia.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 bg-slate-800 p-3 rounded-lg text-white">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">Call Us</h3>
                                        <p className="text-slate-400">+1 (555) 123-4567</p>
                                        <p className="text-slate-500 text-sm">Mon-Fri, 9am - 6pm EST</p>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="w-full h-64 bg-slate-900 rounded-2xl border border-white/5 overflow-hidden relative">
                                <div className="absolute inset-0 bg-slate-800 animate-pulse opacity-20" />
                                <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium">
                                    Interactive Map Loading...
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <div className="bg-slate-900/30 p-1 rounded-2xl">
                                <ContactForm />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
