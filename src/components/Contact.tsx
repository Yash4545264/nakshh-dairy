'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <section id="contact" className="py-20 bg-green-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-green-900 mb-12">
                    {t('contactTitle')}
                </h2>

                <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="flex-1 bg-white p-8 rounded-2xl shadow-md">
                        <h3 className="text-2xl font-bold mb-6 text-gray-800">Get in Touch</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-green-600 w-6 h-6 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-900">Visit Us</h4>
                                    <p className="text-gray-600">Mula Karkhana, NAKSH³ Dairy,<br />Sonai, Maharashtra 414105</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-green-600 w-6 h-6 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-900">Call Us</h4>
                                    <p className="text-gray-800 font-medium">Sharad Namdeo Kurhat</p>
                                    <p className="text-gray-600">+91 87881 91082</p>
                                </div>
                            </div>

                            <a
                                href="https://wa.me/918788191082"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-6"
                            >
                                <MessageCircle size={24} />
                                {t('contactBtn')}
                            </a>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="flex-1 h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-md relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15026.173663673528!2d74.8399429!3d19.3856622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc99949b7e1dd9%3A0x1e704e2289a19a7b!2sNAKSHH%20DAIRY%20FARMS!5e1!3m2!1sen!2sin!4v1716987654321!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div className="absolute inset-0 pointer-events-none border-4 border-white/20 rounded-2xl" />
                    </div>
                </div>
            </div>

            <footer className="mt-20 text-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} Naksh³ Dairy Farms Pvt Ltd. All rights reserved.</p>
            </footer>
        </section>
    );
}
