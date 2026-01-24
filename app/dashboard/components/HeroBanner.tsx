"use client";

import Image from "next/image";

export default function HeroBanner() {
    return (
        <div className="bg-brand-primary rounded-2xl p-6 text-brand-dark relative overflow-hidden flex flex-col justify-center h-full shadow-lg shadow-brand-primary/20">
            <div className="relative z-10 max-w-lg">
                <p className="text-brand-dark/60 text-sm mb-1">January 22, 2026</p>
                <h2 className="text-2xl font-bold mb-4">Welcome Back, Emon</h2>

                <h1 className="text-3xl font-extrabold leading-tight mb-6">
                    Ready to set up your club&apos;s <br /> Loyalty Card?
                </h1>

                <button className="bg-white text-brand-dark px-6 py-2 rounded-full font-bold shadow-md hover:bg-gray-100 transition">
                    Set Up
                </button>

                <div className="flex gap-2 mt-8">
                    <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                    <div className="w-8 h-1 bg-white/20 rounded-full"></div>
                    <div className="w-8 h-1 bg-white/20 rounded-full"></div>
                </div>
            </div>

            {/* BACKGROUND IMAGE / ILLUSTRATION PLACEHOLDER */}
            {/* Since we don't have the bodybuilder image, using a subtle pattern or a placeholder div */}
            <div className="absolute right-0 bottom-0 h-full w-1/2 pointer-events-none">
                <div className="absolute right-[-20px] bottom-[-20px] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute right-10 bottom-10 w-32 h-32 bg-orange-400/50 rounded-full blur-2xl"></div>
                {/* Simple SVG Shape as abstract body */}
                <svg className="absolute right-0 bottom-0 h-full w-full opacity-20" viewBox="0 0 200 200">
                    <path fill="currentColor" d="M150 100 Q 180 150 150 200 L 200 200 L 200 0 L 150 0 Z" />
                </svg>
            </div>
        </div>
    );
}
