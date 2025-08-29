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
      featuresSubtitle: "Features specially designed for your modern web hosting needs. Security, performance and reliability together.",
      ddosProtection: "DDoS Protection",
      ddosDescription: "Your site is always safe with advanced DDoS attack protection.",
      highPerformance: "High Performance",
      performanceDescription: "Maximum speed with SSD disks and optimized servers.",
      uptime: "99.9% Uptime",
      uptimeDescription: "Uninterrupted service with guaranteed uptime.",
      support247: "24/7 Support",
      supportDescription: "Our expert team is always with you. Live support available.",
      globalCdn: "Global CDN",
      cdnDescription: "Global access with fast content distribution worldwide.",
      autoBackup: "Automatic Backup",
      backupDescription: "Your data is safe with daily automatic backups.",
      freeSSL: "Free SSL",
      sslDescription: "Free SSL certificate included in all our plans.",
      scalable: "Scalable",
      scalableDescription: "Easily increase or decrease resources according to your needs.",
      specialOffer: "Special Discount Opportunity",
      offerDescription: "50% discount for the first year! Special campaign for our new customers. Experience premium hosting services at more affordable prices.",
      freeDomain: "Free Domain",
      freeSetup: "Free Setup",
      discount: "Discount",
      useOffer: "Use Campaign",
      
      // Services Section
      servicesTitle: "Our Hosting Services",
      servicesSubtitle: "All the hosting solutions you need for your business growth. Suitable plans for every need from small blogs to large e-commerce sites.",
      webHosting: "Web Hosting",
      webHostingDesc: "Fast and reliable web hosting solutions. With SSD disks and unlimited bandwidth.",
      ssdDisks: "SSD Disks",
      unlimitedBandwidth: "Unlimited Bandwidth",
      cpanelControl: "cPanel Control Panel",
      vpsServer: "VPS Server",
      vpsDesc: "Full control with private virtual servers. Root access and customizable configuration.",
      rootAccess: "Root Access",
      ssdStorage: "SSD Storage",
      dedicatedIp: "Dedicated IP",
      monitoring247: "24/7 Monitoring",
      cloudServer: "Cloud Server",
      cloudDesc: "Scalable cloud infrastructure. Resource scaling according to your needs.",
      autoScaling: "Auto Scaling",
      loadBalancer: "Load Balancer",
      backup: "Backup",
      apiSupport: "API Support",
      databaseHosting: "Database Hosting",
      databaseDesc: "MySQL, PostgreSQL and MongoDB support. High performance database solutions.",
      mysqlPostgres: "MySQL & PostgreSQL",
      dailyBackup: "Daily Backup",
      monitoring: "Monitoring",
      highAvailability: "High Availability",
      securityTitle: "nShield Security",
      securityDesc: "Advanced firewall and DDoS protection for your web applications.",
      webFirewall: "Web Firewall",
      malwareScan: "Malware Scanning",
      sslMonitoring: "SSL Monitoring",
      dedicatedServer: "Dedicated Server",
      dedicatedDesc: "Private servers for full performance. Full control over hardware.",
      dedicatedHardware: "Dedicated Hardware",
      fullRootAccess: "Full Root Access",
      customOs: "Custom OS",
      premiumSupport: "Premium Support",
      orderNow: "Order Now",
      compareAllPlans: "Compare All Plans",
      
      // Pricing Section
      pricingTitle: "Affordable Pricing",
      pricingSubtitle: "Hosting solutions suitable for every budget. Transparent pricing, no hidden costs.",
      monthly: "Monthly",
      yearly: "Yearly",
      discount17: "17% Discount",
      starter: "Starter",
      starterDesc: "For personal projects and small sites",
      professional: "Professional",
      professionalDesc: "Ideal for growing businesses",
      business: "Business",
      businessDesc: "For high traffic sites",
      mostPopular: "Most Popular",
      selectPlan: "Select Plan",
      specialNeedsQuestion: "Do you have special needs? Contact us for enterprise solutions.",
      enterpriseSales: "Enterprise Sales",
      
      // Testimonials Section
      testimonialsTitle: "Customer Reviews",
      testimonialsSubtitle: "Read the experiences of thousands of our happy customers. Discover the success stories of those who joined the Limithane family.",
      activeCustomers: "Active Customers",
      uptimeRate: "Uptime Rate",
      technicalSupport: "Technical Support",
      countriesServed: "Countries Served",
      
      // Footer
      footerDescription: "Turkey's most reliable hosting provider. We have been providing uninterrupted service since 2015.",
      services: "Services",
      support: "Support",
      company: "Company",
      legal: "Legal",
      phone: "Phone",
      email: "Email",
      address: "Address",
      newsletter: "Newsletter Subscription",
      newsletterDesc: "Stay informed about the latest developments in the hosting world and our special campaigns.",
      subscribe: "Subscribe",
      emailPlaceholder: "Your email address",
      allRightsReserved: "© 2025 Limithane. All rights reserved.",
      sslProtected: "🔒 SSL Protected",
      ddosProtected: "🛡️ DDoS Protection",
      vatDisclaimer: "Prices do not include 20% VAT"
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