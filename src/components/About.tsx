'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';

export default function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Farm Story */}
                <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
                            {t('aboutTitle')}
                        </h2>
                        <div className="w-20 h-1 bg-green-500 mb-6 rounded-full" />
                        <p className="text-lg text-gray-700 leading-relaxed mb-4">
                            {t('aboutText')}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 flex justify-center items-center w-full"
                    >
                        {/* Video Container - 9:16 Aspect Ratio */}
                        <div className="relative z-10 w-full max-w-[320px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] hover:shadow-2xl border-4 border-white rotate-2 hover:rotate-0 transition-all duration-500">
                            <iframe
                                src="https://www.instagram.com/reel/DSps6NcD8pK/embed"
                                className="absolute inset-0 w-full h-full object-cover"
                                style={{ border: 'none', overflow: 'hidden' }}
                                scrolling="no"
                                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>

                {/* Owner Message */}
                <div className="relative mt-20">
                    {/* Decorative background element */}
                    <div className="absolute inset-0 bg-green-50 skew-y-3 transform -z-10 rounded-3xl" />

                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 p-8 md:p-12">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full md:w-1/3 flex justify-center"
                        >
                            <div className="relative w-72 h-72 md:w-96 md:h-96">
                                <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-30" />
                                <Image
                                    src="/assets/owner-sketch.png"
                                    alt="Sharad Namdeo Kurhat"
                                    fill
                                    className="object-contain drop-shadow-2xl z-10"
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full md:w-2/3 md:pr-12"
                        >
                            <div className="mb-8">
                                <h3 className="text-3xl font-serif text-green-900 mb-2">{t('founderTitle')}</h3>
                                <div className="w-16 h-1 bg-green-500 rounded-full" />
                            </div>

                            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light mb-8 italic">
                                {t('founderMessage')}
                            </blockquote>

                            <div className="flex items-center gap-4 border-l-4 border-green-600 pl-4">
                                <div>
                                    <p className="font-bold text-gray-900 text-xl font-serif">{t('founderName')}</p>
                                    <p className="text-green-700 font-semibold tracking-wider text-sm uppercase">{t('founderRole')}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
