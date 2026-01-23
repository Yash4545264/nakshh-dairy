'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function LoadingScreen() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 1400); // 1.4s duration

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
                >
                    <motion.div
                        className="flex flex-col items-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: [0.8, 1.1, 0.8] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-28 h-28 mb-8 rounded-full overflow-hidden border-4 border-white shadow-2xl ring-1 ring-gray-100"
                        >
                            <Image
                                src="/assets/logo.jpg"
                                alt="Naksh³ Logo"
                                fill
                                className="object-cover"
                                priority
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="text-center"
                        >
                            <h1 className="text-5xl md:text-6xl font-bold text-green-900 tracking-tighter mb-2">
                                Naksh<span className="text-sm align-top">3</span>
                            </h1>
                            <p className="text-green-600 tracking-[0.6em] text-xs uppercase font-medium">Dairy Farms</p>
                        </motion.div>
                    </motion.div>

                    {/* Center-out loading line */}
                    <div className="absolute bottom-20 w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-green-600"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.4, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
