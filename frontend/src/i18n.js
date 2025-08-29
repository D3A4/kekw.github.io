import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Çeviri dosyaları
const resources = {
  tr: {
    translation: {
      // Header Navigation
      home: "Anasayfa",
      webHosting: "Web Hosting",
      cpanelHosting: "cPanel Hosting",
      cpanelReseller: "cPanel Reseller",
      corporateHosting: "Kurumsal Hosting",
      domain: "Domain",
      servers: "Sunucular",
      vdsServer: "VDS Sunucu",
      dedicatedServer: "Kiralık Sunucu",
      performanceServer: "Performans Sunucu",
      nestedServer: "Nested Sunucu",
      storageServer: "Depolama Sunucu",
      gameServers: "Oyun Sunucuları",
      minecraft: "Minecraft",
      fivem: "FiveM",
      ark: "Ark Survival",
      mta: "MTA",
      knightOnline: "Knight Online",
      metin2: "Metin2",
      loginRegister: "Giriş / Kayıt",
      
      // Hero Section
      heroTitle: "Güvenilir ve Hızlı",
      heroSubtitle: "Hosting Çözümleri",
      heroDescription: "Profesyonel web hosting, oyun sunucuları ve VPS hizmetleri ile online varlığınızı güçlendirin. 7/24 teknik destek ve %99.9 uptime garantisi.",
      getStarted: "Hemen Başla",
      viewPlans: "Paketleri İncele",
      
      // Features Section
      featuresTitle: "Neden Limithane?",
      featuresSubtitle: "En İyi Hosting Deneyimi",
      
      // Services Section
      servicesTitle: "Hizmetlerimiz",
      servicesSubtitle: "Her İhtiyacınıza Uygun Çözüm",
      
      // Pricing Section
      pricingTitle: "Fiyatlar",
      pricingSubtitle: "Size Uygun Paketi Seçin",
      
      // Testimonials Section
      testimonialsTitle: "Müşteri Yorumları",
      testimonialsSubtitle: "Müşterilerimizin Deneyimleri",
      
      // Contact Section
      contactTitle: "İletişim",
      contactSubtitle: "Size Nasıl Yardımcı Olabiliriz?",
      
      // Footer
      quickLinks: "Hızlı Bağlantılar",
      services: "Hizmetler",
      support: "Destek",
      company: "Şirket",
      about: "Hakkımızda",
      contact: "İletişim",
      privacy: "Gizlilik",
      terms: "Kullanım Şartları"
    }
  },
  en: {
    translation: {
      // Header Navigation
      home: "Home",
      webHosting: "Web Hosting",
      cpanelHosting: "cPanel Hosting",
      cpanelReseller: "cPanel Reseller", 
      corporateHosting: "Corporate Hosting",
      domain: "Domain",
      servers: "Servers",
      vdsServer: "VDS Server",
      dedicatedServer: "Dedicated Server",
      performanceServer: "Performance Server",
      nestedServer: "Nested Server",
      storageServer: "Storage Server",
      gameServers: "Game Servers",
      minecraft: "Minecraft",
      fivem: "FiveM",
      ark: "Ark Survival",
      mta: "MTA",
      knightOnline: "Knight Online",
      metin2: "Metin2",
      loginRegister: "Login / Register",
      
      // Hero Section
      heroTitle: "Reliable and Fast",
      heroSubtitle: "Hosting Solutions",
      heroDescription: "Strengthen your online presence with professional web hosting, game servers, and VPS services. 24/7 technical support and 99.9% uptime guarantee.",
      getStarted: "Get Started",
      viewPlans: "View Plans",
      
      // Features Section
      featuresTitle: "Why Limithane?",
      featuresSubtitle: "Best Hosting Experience",
      
      // Services Section
      servicesTitle: "Our Services",
      servicesSubtitle: "Solution for Every Need",
      
      // Pricing Section
      pricingTitle: "Pricing",
      pricingSubtitle: "Choose the Right Package for You",
      
      // Testimonials Section
      testimonialsTitle: "Customer Reviews",
      testimonialsSubtitle: "Our Customers' Experiences",
      
      // Contact Section
      contactTitle: "Contact",
      contactSubtitle: "How Can We Help You?",
      
      // Footer
      quickLinks: "Quick Links",
      services: "Services",
      support: "Support",
      company: "Company",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms of Service"
    }
  },
  de: {
    translation: {
      // Header Navigation
      home: "Startseite",
      webHosting: "Web-Hosting",
      cpanelHosting: "cPanel Hosting",
      cpanelReseller: "cPanel Reseller",
      corporateHosting: "Unternehmens-Hosting",
      domain: "Domain",
      servers: "Server",
      vdsServer: "VDS-Server",
      dedicatedServer: "Dedicated Server",
      performanceServer: "Performance-Server",
      nestedServer: "Nested Server",
      storageServer: "Storage-Server",
      gameServers: "Spiel-Server",
      minecraft: "Minecraft",
      fivem: "FiveM",
      ark: "Ark Survival",
      mta: "MTA",
      knightOnline: "Knight Online",
      metin2: "Metin2",
      loginRegister: "Anmelden / Registrieren",
      
      // Hero Section
      heroTitle: "Zuverlässige und Schnelle",
      heroSubtitle: "Hosting-Lösungen",
      heroDescription: "Stärken Sie Ihre Online-Präsenz mit professionellem Web-Hosting, Spiel-Servern und VPS-Services. 24/7 technischer Support und 99,9% Uptime-Garantie.",
      getStarted: "Jetzt Starten",
      viewPlans: "Pakete Ansehen",
      
      // Features Section
      featuresTitle: "Warum Limithane?",
      featuresSubtitle: "Beste Hosting-Erfahrung",
      
      // Services Section
      servicesTitle: "Unsere Services",
      servicesSubtitle: "Lösung für jeden Bedarf",
      
      // Pricing Section
      pricingTitle: "Preise",
      pricingSubtitle: "Wählen Sie das richtige Paket für Sie",
      
      // Testimonials Section
      testimonialsTitle: "Kundenbewertungen",
      testimonialsSubtitle: "Erfahrungen unserer Kunden",
      
      // Contact Section
      contactTitle: "Kontakt",
      contactSubtitle: "Wie können wir Ihnen helfen?",
      
      // Footer
      quickLinks: "Schnelle Links",
      services: "Services",
      support: "Support",
      company: "Unternehmen",
      about: "Über uns",
      contact: "Kontakt",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // varsayılan dil
    fallbackLng: 'tr',
    
    interpolation: {
      escapeValue: false // React zaten XSS koruması sağlıyor
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;