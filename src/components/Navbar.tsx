'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const { language, setLanguage, t } = useLanguage();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('aboutTitle'), href: '#about' },
        { name: t('tourTitle'), href: '#tour' },
        { name: t('productsTitle'), href: '#products' },
        { name: t('contactTitle'), href: '#contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
                scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative h-[60px] w-auto aspect-square rounded-full overflow-hidden border-2 border-green-700/20">
                        <Image
                            src="/assets/logo.jpg"
                            alt="Naksh³ Dairy Farms"
                            width={60}
                            height={60}
                            className="object-cover h-full w-full"
                            priority
                        />
                    </div>
                    <span className={cn("text-lg md:text-xl font-bold uppercase tracking-wider", scrolled ? "text-green-800" : "text-white")}>
                        Naksh³ Dairy Farms
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                'text-sm font-medium hover:text-green-500 transition-colors',
                                scrolled ? 'text-gray-800' : 'text-white'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Language Switcher */}
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
                        className={cn(
                            "px-3 py-1 rounded-full border text-xs font-bold transition-all",
                            scrolled
                                ? "border-green-600 text-green-700 hover:bg-green-50"
                                : "border-white text-white hover:bg-white/20"
                        )}
                    >
                        {language === 'en' ? 'मराठी' : 'English'}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    {/* Language Switcher Mobile */}
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
                        className={cn(
                            "px-2 py-1 rounded border text-xs font-bold",
                            scrolled ? "border-green-600 text-green-700" : "border-white text-white"
                        )}
                    >
                        {language === 'en' ? 'मराठी' : 'ENG'}
                    </button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={cn(scrolled ? 'text-gray-800' : 'text-white')}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-gray-800 font-medium py-2 border-b border-gray-100"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
