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
      featuresSubtitle: "Modern web hosting ihtiyaçlarınız için özel olarak tasarlanmış özellikler. Güvenlik, performans ve güvenilirlik bir arada.",
      ddosProtection: "DDoS Koruması",
      ddosDescription: "Gelişmiş DDoS saldırı koruması ile siteniz her zaman güvende.",
      highPerformance: "Yüksek Performans", 
      performanceDescription: "SSD diskler ve optimize edilmiş sunucular ile maksimum hız.",
      uptime: "%99.9 Uptime",
      uptimeDescription: "Garantili çalışma süresi ile kesintisiz hizmet.",
      support247: "7/24 Destek",
      supportDescription: "Uzman ekibimiz her zaman yanınızda. Canlı destek mevcut.",
      globalCdn: "Global CDN",
      cdnDescription: "Dünya çapında hızlı içerik dağıtımı ile global erişim.",
      autoBackup: "Otomatik Yedekleme",
      backupDescription: "Günlük otomatik yedekleme ile verileriniz güvende.",
      freeSSL: "Ücretsiz SSL",
      sslDescription: "Tüm planlarımızda ücretsiz SSL sertifikası dahil.",
      scalable: "Ölçeklenebilir",
      scalableDescription: "İhtiyacınıza göre kaynakları kolayca artırın veya azaltın.",
      specialOffer: "Özel İndirim Fırsatı",
      offerDescription: "İlk yıl için %50 indirim! Yeni müşterilerimize özel kampanya. Premium hosting hizmetlerini daha uygun fiyatlarla deneyimleyin.",
      freeDomain: "Ücretsiz Domain",
      freeSetup: "Ücretsiz Kurulum",
      discount: "İndirim",
      useOffer: "Kampanyayı Kullan",
      
      // Services Section
      servicesTitle: "Hosting Hizmetlerimiz",
      servicesSubtitle: "İşletmenizin büyümesi için ihtiyaç duyduğunuz tüm hosting çözümleri. Küçük bloglardan büyük e-ticaret sitelerine kadar her ihtiyaca uygun planlar.",
      webHosting: "Web Hosting",
      webHostingDesc: "Hızlı ve güvenilir web hosting çözümleri. SSD diskler ve unlimited bandwidth ile.",
      ssdDisks: "SSD Diskler",
      unlimitedBandwidth: "Unlimited Bandwidth",
      cpanelControl: "cPanel Kontrol Paneli",
      vpsServer: "VPS Sunucu",
      vpsDesc: "Özel sanal sunucular ile tam kontrol. Root erişimi ve özelleştirilebilir yapılandırma.",
      rootAccess: "Root Erişimi",
      ssdStorage: "SSD Storage",
      dedicatedIp: "Dedicated IP",
      monitoring247: "24/7 İzleme",
      cloudServer: "Bulut Sunucu",
      cloudDesc: "Ölçeklenebilir bulut altyapısı. İhtiyacınıza göre kaynak artırım-azaltım.",
      autoScaling: "Auto Scaling",
      loadBalancer: "Load Balancer",
      backup: "Backup",
      apiSupport: "API Desteği",
      databaseHosting: "Veritabanı Hosting",
      databaseDesc: "MySQL, PostgreSQL ve MongoDB desteği. Yüksek performanslı veritabanı çözümleri.",
      mysqlPostgres: "MySQL & PostgreSQL",
      dailyBackup: "Daily Backup",
      monitoring: "Monitoring",
      highAvailability: "High Availability",
      securityTitle: "nShield Güvenlik",
      securityDesc: "Web uygulamalarınız için gelişmiş güvenlik duvarı ve DDoS koruması.",
      webFirewall: "Web Firewall",
      malwareScan: "Malware Tarama",
      sslMonitoring: "SSL Monitoring",
      dedicatedServer: "Dedike Sunucu",
      dedicatedDesc: "Tam performans için özel sunucular. Donanım üzerinde tam kontrol.",
      dedicatedHardware: "Dedicated Hardware",
      fullRootAccess: "Full Root Access",
      customOs: "Custom OS",
      premiumSupport: "Premium Support",
      orderNow: "Sipariş Ver",
      compareAllPlans: "Tüm Planları Karşılaştır",
      
      // Pricing Section
      pricingTitle: "Uygun Fiyatlar",
      pricingSubtitle: "Her bütçeye uygun hosting çözümleri. Şeffaf fiyatlandırma, gizli maliyet yok.",
      monthly: "Aylık",
      yearly: "Yıllık",
      discount17: "%17 İndirim",
      starter: "Başlangıç",
      starterDesc: "Kişisel projeler ve küçük siteler için",
      professional: "Profesyonel",
      professionalDesc: "Büyüyen işletmeler için ideal",
      business: "İş",
      businessDesc: "Yüksek trafikli siteler için",
      mostPopular: "En Popüler",
      selectPlan: "Plan Seç",
      specialNeedsQuestion: "Özel ihtiyaçlarınız mı var? Kurumsal çözümler için iletişime geçin.",
      enterpriseSales: "Kurumsal Satış",
      
      // Testimonials Section
      testimonialsTitle: "Müşteri Yorumları",
      testimonialsSubtitle: "Binlerce mutlu müşterimizin deneyimlerini okuyun. Limithane ailesine katılanların başarı hikayelerini keşfedin.",
      activeCustomers: "Aktif Müşteri",
      uptimeRate: "Uptime Oranı",
      technicalSupport: "Teknik Destek",
      countriesServed: "Ülkede Hizmet",
      
      // Footer
      footerDescription: "Türkiye'nin en güvenilir hosting sağlayıcısı. 2015'ten beri kesintisiz hizmet sunuyoruz.",
      services: "Hizmetler",
      support: "Destek",
      company: "Şirket",
      legal: "Yasal",
      phone: "Telefon",
      email: "E-posta",
      address: "Adres",
      newsletter: "Bülten Aboneliği",
      newsletterDesc: "Hosting dünyasındaki son gelişmeler ve özel kampanyalarımızdan haberdar olun.",
      subscribe: "Abone Ol",
      emailPlaceholder: "E-posta adresiniz",
      allRightsReserved: "© 2025 Limithane. Tüm hakları saklıdır.",
      sslProtected: "🔒 SSL Korumalı",
      ddosProtected: "🛡️ DDoS Koruması",
      vatDisclaimer: "Fiyatlara %20 KDV dahil değildir"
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