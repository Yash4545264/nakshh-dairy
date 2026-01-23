'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Video Background */}
            {/* Image Background */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="/assets/hero-bg-sketch.jpg"
                    alt="Farm Sketch Background"
                    className="object-cover w-full h-full"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="flex flex-col items-center"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] tracking-tight">
                        {t('heroTitle')}
                    </h1>

                    <div className="h-1 w-24 bg-green-500 rounded-full mb-6 shadow-lg" />

                    <p className="text-2xl md:text-3xl text-white font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wide max-w-3xl leading-relaxed">
                        {t('heroSubtitle')}
                    </p>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 animate-bounce"
                >
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-white rounded-full" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
