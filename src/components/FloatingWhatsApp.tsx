"use client";

import { MessageCircle } from "lucide-react";
import React from "react";

const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER"; // Placeholder
const DEFAULT_MESSAGE = "Hello, I visited your website and I would like to know more about your services.";

export default function FloatingWhatsApp() {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 animate-bounce group"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="text-white w-8 h-8" />

            {/* Tooltip / Label */}
            <span className="absolute right-16 bg-white text-slate-900 text-sm font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Chat with us
            </span>
        </a>
    );
}
