'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface Product {
    id: number;
    name: string;
    image: string;
}

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
}

export default function OrderModal({ isOpen, onClose, product }: OrderModalProps) {
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        quantity: 1
    });

    // GOOGLE SHEET WEB APP URL
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz77IGiE8JpNyoj3nnZHEUTfVTwV3KMMTjWEKihITqR1gbONozGNZOuwYwI9zlULlVV/exec';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!product) return;

        setLoading(true);
        setStatus('idle');

        try {
            // Create URL Search Params (Standard Form Encoding)
            const params = new URLSearchParams();
            params.append('name', formData.name);
            params.append('phone', formData.phone);
            params.append('address', formData.address);
            params.append('product', product.name);
            params.append('quantity', formData.quantity.toString());
            params.append('timestamp', new Date().toISOString());

            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: params.toString()
            });

            // Simulate delay for better UX as no-cors doesn't return response
            await new Promise(resolve => setTimeout(resolve, 1000));

            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
                setFormData({ name: '', phone: '', address: '', quantity: 1 });
            }, 3000);
            setTimeout(() => {
                onClose();
                setStatus('idle');
                setFormData({ name: '', phone: '', address: '', quantity: 1 });
            }, 3000);

        } catch (error) {
            console.error('Order Error:', error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !product) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('orderTitle')}</h3>
                    <p className="text-gray-600 mb-6 font-medium">
                        Product: <span className="text-green-700">{product.name}</span>
                    </p>

                    {status === 'success' ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="text-green-600 w-10 h-10" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h4>
                            <p className="text-gray-600">{t('orderSuccess')}</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {t('nameLabel')} *
                                </label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {t('phoneLabel')} *
                                </label>
                                <input
                                    required
                                    type="tel"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                                    placeholder="+91 98765 43210"
                                />
                            </div>

                            {/* Quantity */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {t('quantityLabel')}
                                </label>
                                <div className="flex items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                                        className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 font-bold text-lg"
                                    >
                                        -
                                    </button>
                                    <span className="text-xl font-bold text-gray-900 w-8 text-center">{formData.quantity}</span>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, quantity: formData.quantity + 1 })}
                                        className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-700 hover:bg-green-200 font-bold text-lg"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {t('addressLabel')} *
                                </label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"
                                    placeholder="Flat No, Building, Street, City - Pincode"
                                />
                            </div>

                            {status === 'error' && (
                                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                                    <AlertCircle size={18} />
                                    {t('orderError')}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-green-700 text-white rounded-xl font-bold hover:bg-green-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        {t('submitting')}
                                    </>
                                ) : (
                                    t('submitOrder')
                                )}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
