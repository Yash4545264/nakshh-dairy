'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import OrderModal from './OrderModal';

export default function Products() {
    const { t } = useLanguage();
    const [selectedProduct, setSelectedProduct] = React.useState<any>(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const products = [
        {
            id: 1,
            name: t('milk'),
            image: '/assets/product-milk.jpg',
            description: t('milkDesc'),
        },
        {
            id: 2,
            name: t('ghee'),
            image: '/assets/product-ghee.jpg',
            description: t('gheeDesc'),
        },
        {
            id: 3,
            name: t('dahi'),
            image: '/assets/product-dahi.jpg',
            description: t('dahiDesc'),
        },
        {
            id: 4,
            name: t('lassi'),
            image: '/assets/product-lassi.jpg',
            description: t('lassiDesc'),
        },
    ];

    const handleOrderClick = (product: any) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    return (
        <section id="products" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-green-900 mb-12">
                    {t('productsTitle')}
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4">{product.description}</p>
                                <button
                                    onClick={() => handleOrderClick(product)}
                                    className="w-full py-3 bg-green-700 text-white rounded-lg font-semibold hover:bg-green-800 transition-colors"
                                >
                                    {t('orderNow')}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <OrderModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={selectedProduct}
            />
        </section>
    );
}
