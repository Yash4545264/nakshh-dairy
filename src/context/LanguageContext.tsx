'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.en) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    home: "Home", menu: "Menu", close: "Close", watch: "Watch on Instagram",
    location: "Sonai, Maharashtra", farmAddress: "Mula Karkhana, Naksh³ Dairy, Sonai, Maharashtra 414105",
    previous: "Previous photo", next: "Next photo", field: "Green fields in the morning",
    palms: "Sunset over the farm", herd: "Our herd in the cattle shed",
    increase: "Increase quantity", decrease: "Decrease quantity", reference: "Order reference",
    invalidPhone: "Enter a 10-digit Indian mobile number.",
    invalidAddress: "Include your street or village and a 6-digit PIN code.",
    invalidName: "Please enter your full name.",
    pending: "We couldn’t verify your order. Retry or contact us with this reference.",
    unavailable: "Online ordering is unavailable. Please order on WhatsApp.",
    limited: "Too many requests. Please wait a few minutes or contact us.",
    map: "Map of Naksh³ Dairy Farms", top: "Back to top",
    heroTitle: "Purity You Can Trust",
    heroSubtitle: "Nature's best, delivered fresh",
    aboutTitle: "Our Story",
    aboutText: "Welcome to Naksh³ Dairy Farms, where tradition meets technology. We are dedicated to providing the freshest, purest milk and ghee directly from our farm to your table.",
    tourTitle: "Farm Tour",
    productsTitle: "Our Products",
    contactTitle: "Contact Us",
    milk: "A2 Milk",
    ghee: "Desi Ghee",
    contactBtn: "Chat on WhatsApp",
    address: "Naksh³ Dairy Farms, Maharashtra",
    founderTitle: "A Message from the Founder",
    founderMessage: "\"At Naksh³ Dairy Farms, purity is not just a promise; it's our heritage. We believe in nurturing our cattle with love and delivering nature's best to your doorstep, untouched and unadulterated.\"",
    founderName: "Sharad Namdeo Kurhat",
    founderRole: "Owner & Founder",
    milkDesc: "Pure A2 Milk from our happy cows. Untouched by human hands.",
    gheeDesc: "Traditional Bilona Ghee made from A2 Milk curd.",
    dahi: "Thick Curd",
    dahiDesc: "Creamy and rich curd made from pure milk.",
    lassi: "Fresh Lassi",
    lassiDesc: "Refreshing traditional drink with saffron and dry fruits.",
    orderNow: "Order Now",
    // Order Modal
    orderTitle: "Place Your Order",
    nameLabel: "Full Name",
    phoneLabel: "Phone Number",
    addressLabel: "Delivery Address (with Pincode)",
    quantityLabel: "Quantity",
    submitOrder: "Confirm Order",
    submitting: "Sending...",
    orderSuccess: "Order Placed Successfully! We will contact you shortly.",
    orderError: "Something went wrong. Please try again or contact us on WhatsApp.",
  },
  mr: {
    home: "मुखपृष्ठ", menu: "मेनू", close: "बंद करा", watch: "इन्स्टाग्रामवर पहा",
    location: "सोनई, महाराष्ट्र", farmAddress: "मुळा कारखाना, नक्ष डेअरी, सोनई, महाराष्ट्र ४१४१०५",
    previous: "मागील फोटो", next: "पुढील फोटो", field: "सकाळची हिरवीगार शेते",
    palms: "फार्मवरील सूर्यास्त", herd: "गोठ्यातील आमची जनावरे",
    increase: "प्रमाण वाढवा", decrease: "प्रमाण कमी करा", reference: "ऑर्डर क्रमांक",
    invalidPhone: "१० अंकी भारतीय मोबाईल क्रमांक द्या.",
    invalidAddress: "रस्ता किंवा गाव आणि ६ अंकी पिनकोड द्या.",
    invalidName: "कृपया पूर्ण नाव द्या.",
    pending: "ऑर्डरची खात्री झाली नाही. पुन्हा प्रयत्न करा किंवा या क्रमांकासह संपर्क साधा.",
    unavailable: "सध्या ऑनलाइन ऑर्डर करता येत नाही. कृपया व्हॉट्सॲपवर ऑर्डर करा.",
    limited: "कृपया काही मिनिटांनी प्रयत्न करा किंवा संपर्क साधा.",
    map: "नक्ष डेअरी फार्म्सचा नकाशा", top: "वर जा",
    heroTitle: "विश्वासाची परंपरा",
    heroSubtitle: "निसर्गाची देणगी, आपुलकीची सेवा",
    aboutTitle: "आमचा प्रवास",
    aboutText: "नक्ष डेअरी फार्म्समध्ये आपले स्वागत आहे, जिथे परंपरा आणि तंत्रज्ञानाचा संगम होतो. आम्ही आपल्या ताटात थेट आमच्या फार्ममधून सर्वात ताजे, शुद्ध दूध आणि तूप पोहोचवण्यासाठी वचनबद्ध आहोत.",
    tourTitle: "फार्म टूर",
    productsTitle: "आमची उत्पादने",
    contactTitle: "संपर्क साधा",
    milk: "A2 दूध",
    ghee: "देशी तूप",
    contactBtn: "व्हॉट्सॲपवर चॅट करा",
    address: "नक्ष डेअरी फार्म्स, महाराष्ट्र",
    founderTitle: "संस्थापकांचा संदेश",
    founderMessage: "\"नक्ष डेअरी फार्म्समध्ये, शुध्दता हे केवळ वचन नाही; हा आमचा वारसा आहे. आमचा विश्वास आहे की आमच्या गायींचे पालनपोषण प्रेमाने करावे आणि निसर्गाची सर्वोत्तम देणगी थेट तुमच्या दारापर्यंत, कोणताही भेसळ न करता पोहोचवावी.\"",
    founderName: "शरद नामदेव कुऱ्हाट",
    founderRole: "मालक आणि संस्थापक",
    milkDesc: "आमच्या आनंदी गायींचे शुद्ध A2 दूध. मानवी हाताचा स्पर्श नसलेले.",
    gheeDesc: "A2 दुधाच्या दह्यापासून बनवलेले पारंपरिक लोणी/तूप.",
    dahi: "घट्ट दही",
    dahiDesc: "शुद्ध दुधापासून बनवलेले मलईदार आणि चविष्ट दही.",
    lassi: "ताजी लस्सी",
    lassiDesc: "केशर आणि ड्राय फ्रूट्ससह पारंपारिक थंडगार लस्सी.",
    orderNow: "मागणी करा",
    // Order Modal
    orderTitle: "ऑर्डर करा",
    nameLabel: "पूर्ण नाव",
    phoneLabel: "मोबाईल नंबर",
    addressLabel: "पत्ता (पिनकोड सह)",
    quantityLabel: "प्रमाण / नग",
    submitOrder: "ऑर्डर पुष्टी करा",
    submitting: "पाठवत आहे...",
    orderSuccess: "ऑर्डर यशस्वी झाली! आम्ही लवकरच आपल्याशी संपर्क साधू.",
    orderError: "काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा किंवा व्हॉट्सॲपवर संपर्क साधा.",
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: keyof typeof translations.en) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
