'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function VideoTour() {
    const { t } = useLanguage();

    // Images array
    const cards = [
        '/assets/farm-tour-1.jpg',
        '/assets/farm-tour-2.jpg',
        '/assets/farm-tour-3.jpg',
    ];

    const [index, setIndex] = useState(0);

    const nextCard = () => {
        setIndex((prev) => (prev + 1) % cards.length);
    };

    return (
        <section id="tour" className="py-20 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-12">
                    {t('aboutTitle') === 'आमचा प्रवास' ? 'आमचे फार्म' : 'Farm Glimpses'}
                </h2>

                <div className="relative h-[450px] md:h-[550px] w-full max-w-4xl mx-auto flex items-center justify-center">
                    <div className="relative w-[300px] md:w-[600px] h-[400px] cursor-pointer perspective-1000">
                        <AnimatePresence>
                            {cards.map((image, i) => {
                                // Calculate position relative to current index
                                const position = (i - index + cards.length) % cards.length;

                                // Only render top 3
                                if (position > 2) return null;

                                // Rotation and offset logic for "Messy Stack" look
                                const rotate = position === 0 ? 0 : position % 2 === 0 ? 5 : -5;
                                const x = position === 0 ? 0 : position * 10;
                                const scale = 1 - position * 0.05;

                                return (
                                    <motion.div
                                        key={i}
                                        className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white"
                                        initial={false}
                                        animate={{
                                            top: position * 15,
                                            scale: scale,
                                            zIndex: cards.length - position,
                                            opacity: 1 - position * 0.1,
                                            rotate: rotate,
                                            x: x,
                                        }}
                                        drag={position === 0 ? "x" : false} // Only top card draggable
                                        dragConstraints={{ left: 0, right: 0 }}
                                        onDragEnd={(e, { offset, velocity }) => {
                                            const swipe = Math.abs(offset.x) * velocity.x;
                                            if (swipe < -100 || swipe > 100) {
                                                nextCard();
                                            }
                                        }}
                                        onClick={() => position === 0 && nextCard()}
                                        transition={{
                                            type: "spring",
                                            stiffness: 260,
                                            damping: 20
                                        }}
                                        whileHover={position === 0 ? { scale: 1.02 } : {}}
                                        whileTap={position === 0 ? { scale: 0.95, cursor: "grabbing" } : { cursor: "grab" }}
                                    >
                                        <Image
                                            src={image}
                                            alt={`Farm Tour ${i + 1}`}
                                            fill
                                            className="object-cover pointer-events-none" // Improve drag feel
                                            priority={i === 0}
                                        />

                                        {position === 0 && (
                                            <div className="absolute top-4 right-4 bg-white/80 text-green-900 px-3 py-1 rounded-full text-xs font-bold shadow-md backdrop-blur-sm">
                                                {i + 1} / {cards.length}
                                            </div>
                                        )}

                                        {position === 0 && (
                                            <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
                                                <span className="bg-black/40 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md">
                                                    Swipe or Click to Shuffle ↔️
                                                </span>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
