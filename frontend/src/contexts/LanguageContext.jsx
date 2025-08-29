import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  tr: {
    // Header
    home: "Ana Sayfa",
    webHosting: "Web Hosting",
    cpanelHosting: "cPanel Hosting",
    cpanelReseller: "cPanel Reseller", 
    corporateHosting: "Kurumsal Hosting",
    domain: "Alan Adı",
    servers: "Sunucular",
    vdsServer: "VDS Sunucu",
    dedicatedServer: "Dedicated Server",
    performanceServer: "Performance Server",
    nestedServer: "Nested Server",
    storageServer: "Storage Server",
    gameServers: "Oyun Sunucuları",
    minecraft: "Minecraft",
    fivem: "FiveM",
    ark: "Ark Survival",
    mta: "MTA San Andreas",
    knightOnline: "Knight Online",
    metin2: "Metin2",
    loginRegister: "Giriş / Kayıt",
    
    // Hero Section
    heroTitle: "Gelecek Nesil",
    heroSubtitle: "Hosting Çözümleri",
    heroDescription: "Profesyonel hosting hizmetleri, gerçek zamanlı performans izleme ve sıfır kesinti garantisi ile hosting deneyimini yeniden tanımlıyoruz.",
    getStarted: "Hemen Başla",
    liveDemo: "Canlı Demo",
    uptimeGuarantee: "99.9% Uptime Garantili",
    activeServers: "Aktif Sunucu",
    happyCustomers: "Mutlu Müşteri", 
    avgUptime: "Ortalama Uptime",
    dataCenters: "Veri Merkezi",
    
    // Live Server Status
    liveMonitoring: "Gerçek Zamanlı İzleme",
    liveServerStatus: "Canlı Sunucu Durumu",
    statusDescription: "Tüm veri merkezlerimizin gerçek zamanlı performans metrikleri ve sistem durumu",
    online: "Çevrimiçi",
    cpuLoad: "CPU Yükü", 
    memory: "Bellek",
    ping: "Ping",
    connections: "Bağlantı",
    network: "Network",
    liveDataStream: "Canlı veri akışı",
    totalDataCenters: "Toplam Veri Merkezi",
    dailyTraffic: "Günlük Trafik",
    
    // Interactive Pricing
    interactiveCalculation: "İnteraktif Hesaplama",
    designYourServer: "Kendi Sunucunu Tasarla",
    pricingDescription: "İhtiyacın olan kaynakları seç, gerçek zamanlı fiyatlandırma ve rakip karşılaştırması gör",
    monthly: "Aylık",
    yearly: "Yıllık", 
    discount20: "%20 İndirim",
    serverConfiguration: "Sunucu Konfigürasyonu",
    useSliders: "Kaydırıcıları kullanarak istediğiniz kaynakları ayarlayın",
    cpuCore: "CPU Core",
    ram: "RAM",
    nvmeStorage: "NVMe Storage", 
    bandwidth: "Bandwidth",
    performanceScore: "Performans Skoru",
    yourCustomPrice: "Özel Fiyatınız",
    cheaperThanCompetitors: "Rakiplerimizden %35 Daha Uygun!",
    competitorAverage: "Aynı özelliklerde sunucu için diğer firmalar ortalama ₺384 alıyor",
    orderThisConfig: "Bu Konfigürasyonu Sipariş Et",
    includedFeatures: "Dahil Olan Özellikler",
    support24x7: "7/24 Canlı Destek",
    ddosProtection: "DDoS Koruması",
    sslCertificate: "SSL Sertifikası",
    autoBackup: "Otomatik Yedekleme",
    nvmeSSD: "NVMe SSD Diskler",
    freeMigration: "Ücretsiz Migration",
    uptimeSLA: "99.9% Uptime SLA",
    
    // Turkey Data Centers
    turkeyNetwork: "Türkiye Geneli Ağ",
    strategicDataCenters: "Stratejik Veri Merkezleri",
    dataCenterDescription: "Türkiye'nin her noktasından düşük ping ile hizmet veren, coğrafi olarak dağıtılmış altyapımız",
    realTimeNetworkMap: "Gerçek Zamanlı Ağ Haritası",
    networkStatus: "Network Status",
    totalServers: "Total Servers",
    istanbul: "İstanbul",
    ankara: "Ankara",
    servers: "Sunucu",
    load: "Yük",
    lowLatency: "Düşük Latency",
    avgPing: "Ortalama 12ms ping",
    autoFailover: "Auto Failover",
    uptimeGuaranteeText: "99.99% uptime garantisi",
    loadBalancing: "Load Balancing", 
    smartTraffic: "Akıllı trafik dağılımı",
    multiLayerSecurity: "Multi-layer güvenlik",
    
    // Footer
    footerDescription: "Profesyonel hosting çözümleri ile dijital dönüşümünüzü hızlandırın.",
    services: "Hizmetler",
    support: "Destek",
    liveSupport: "Canlı Destek",
    ticketSystem: "Ticket Sistemi", 
    documentation: "Dokümantasyon",
    videoTutorials: "Video Eğitimler",
    faq: "SSS",
    contact: "İletişim",
    supportAvailable: "7/24 Destek",
    allRightsReserved: "Tüm hakları saklıdır.",
    privacyPolicy: "Gizlilik Politikası",
    termsOfService: "Kullanım Şartları"
  },
  
  en: {
    // Header
    home: "Home",
    webHosting: "Web Hosting",
    cpanelHosting: "cPanel Hosting",
    cpanelReseller: "cPanel Reseller",
    corporateHosting: "Corporate Hosting", 
    domain: "Domain",
    servers: "Servers",
    vdsServer: "VPS Server",
    dedicatedServer: "Dedicated Server",
    performanceServer: "Performance Server",
    nestedServer: "Nested Server",
    storageServer: "Storage Server",
    gameServers: "Game Servers",
    minecraft: "Minecraft",
    fivem: "FiveM",
    ark: "Ark Survival",
    mta: "MTA San Andreas",
    knightOnline: "Knight Online", 
    metin2: "Metin2",
    loginRegister: "Login / Register",
    
    // Hero Section
    heroTitle: "Next Generation",
    heroSubtitle: "Hosting Solutions",
    heroDescription: "Professional hosting services, real-time performance monitoring and zero downtime guarantee - redefining the hosting experience.",
    getStarted: "Get Started",
    liveDemo: "Live Demo",
    uptimeGuarantee: "99.9% Uptime Guaranteed",
    activeServers: "Active Servers",
    happyCustomers: "Happy Customers",
    avgUptime: "Average Uptime", 
    dataCenters: "Data Centers",
    
    // Live Server Status
    liveMonitoring: "Real-Time Monitoring",
    liveServerStatus: "Live Server Status",
    statusDescription: "Real-time performance metrics and system status of all our data centers",
    online: "Online",
    cpuLoad: "CPU Load",
    memory: "Memory",
    ping: "Ping",
    connections: "Connections",
    network: "Network",
    liveDataStream: "Live data stream",
    totalDataCenters: "Total Data Centers",
    dailyTraffic: "Daily Traffic",
    
    // Interactive Pricing
    interactiveCalculation: "Interactive Calculation",
    designYourServer: "Design Your Server",
    pricingDescription: "Select the resources you need, see real-time pricing and competitor comparison",
    monthly: "Monthly",
    yearly: "Yearly",
    discount20: "20% Discount",
    serverConfiguration: "Server Configuration",
    useSliders: "Use sliders to adjust your desired resources",
    cpuCore: "CPU Core",
    ram: "RAM", 
    nvmeStorage: "NVMe Storage",
    bandwidth: "Bandwidth",
    performanceScore: "Performance Score",
    yourCustomPrice: "Your Custom Price",
    cheaperThanCompetitors: "35% Cheaper Than Competitors!",
    competitorAverage: "Other companies charge an average of ₺384 for the same features",
    orderThisConfig: "Order This Configuration",
    includedFeatures: "Included Features",
    support24x7: "24/7 Live Support",
    ddosProtection: "DDoS Protection",
    sslCertificate: "SSL Certificate",
    autoBackup: "Automatic Backup",
    nvmeSSD: "NVMe SSD Disks",
    freeMigration: "Free Migration",
    uptimeSLA: "99.9% Uptime SLA",
    
    // Turkey Data Centers
    turkeyNetwork: "Turkey-wide Network",
    strategicDataCenters: "Strategic Data Centers",
    dataCenterDescription: "Our geographically distributed infrastructure serving with low ping from every point of Turkey",
    realTimeNetworkMap: "Real-Time Network Map",
    networkStatus: "Network Status",
    totalServers: "Total Servers",
    istanbul: "Istanbul",
    ankara: "Ankara", 
    servers: "Servers",
    load: "Load",
    lowLatency: "Low Latency",
    avgPing: "Average 12ms ping",
    autoFailover: "Auto Failover",
    uptimeGuaranteeText: "99.99% uptime guarantee",
    loadBalancing: "Load Balancing",
    smartTraffic: "Smart traffic distribution",
    multiLayerSecurity: "Multi-layer security",
    
    // Footer
    footerDescription: "Accelerate your digital transformation with professional hosting solutions.",
    services: "Services",
    support: "Support",
    liveSupport: "Live Support",
    ticketSystem: "Ticket System",
    documentation: "Documentation",
    videoTutorials: "Video Tutorials",
    faq: "FAQ",
    contact: "Contact",
    supportAvailable: "24/7 Support",
    allRightsReserved: "All rights reserved.",
    privacyPolicy: "Privacy Policy", 
    termsOfService: "Terms of Service"
  },
  
  de: {
    // Header
    home: "Startseite",
    webHosting: "Web Hosting",
    cpanelHosting: "cPanel Hosting", 
    cpanelReseller: "cPanel Reseller",
    corporateHosting: "Corporate Hosting",
    domain: "Domain",
    servers: "Server",
    vdsServer: "VPS Server",
    dedicatedServer: "Dedicated Server",
    performanceServer: "Performance Server",
    nestedServer: "Nested Server",
    storageServer: "Storage Server",
    gameServers: "Game Server",
    minecraft: "Minecraft",
    fivem: "FiveM", 
    ark: "Ark Survival",
    mta: "MTA San Andreas",
    knightOnline: "Knight Online",
    metin2: "Metin2",
    loginRegister: "Anmelden / Registrieren",
    
    // Hero Section
    heroTitle: "Nächste Generation",
    heroSubtitle: "Hosting-Lösungen",
    heroDescription: "Professionelle Hosting-Dienste, Echtzeit-Performance-Monitoring und Zero-Downtime-Garantie - wir definieren das Hosting-Erlebnis neu.",
    getStarted: "Loslegen",
    liveDemo: "Live Demo",
    uptimeGuarantee: "99,9% Uptime Garantiert",
    activeServers: "Aktive Server",
    happyCustomers: "Zufriedene Kunden",
    avgUptime: "Durchschnittliche Uptime",
    dataCenters: "Rechenzentren",
    
    // Live Server Status
    liveMonitoring: "Echtzeit-Überwachung",
    liveServerStatus: "Live Server Status", 
    statusDescription: "Echtzeit-Performance-Metriken und Systemstatus aller unserer Rechenzentren",
    online: "Online",
    cpuLoad: "CPU-Last",
    memory: "Speicher",
    ping: "Ping",
    connections: "Verbindungen",
    network: "Netzwerk",
    liveDataStream: "Live-Datenstrom",
    totalDataCenters: "Gesamt Rechenzentren",
    dailyTraffic: "Täglicher Traffic",
    
    // Interactive Pricing
    interactiveCalculation: "Interaktive Berechnung",
    designYourServer: "Gestalten Sie Ihren Server",
    pricingDescription: "Wählen Sie die benötigten Ressourcen, sehen Sie Echtzeitpreise und Wettbewerbsvergleiche",
    monthly: "Monatlich",
    yearly: "Jährlich",
    discount20: "20% Rabatt",
    serverConfiguration: "Server-Konfiguration",
    useSliders: "Verwenden Sie Schieberegler, um Ihre gewünschten Ressourcen anzupassen",
    cpuCore: "CPU-Kern",
    ram: "RAM",
    nvmeStorage: "NVMe-Speicher",
    bandwidth: "Bandbreite",
    performanceScore: "Performance-Score",
    yourCustomPrice: "Ihr individueller Preis",
    cheaperThanCompetitors: "35% günstiger als Konkurrenten!",
    competitorAverage: "Andere Unternehmen verlangen durchschnittlich ₺384 für dieselben Funktionen",
    orderThisConfig: "Diese Konfiguration bestellen",
    includedFeatures: "Enthaltene Funktionen", 
    support24x7: "24/7 Live Support",
    ddosProtection: "DDoS-Schutz",
    sslCertificate: "SSL-Zertifikat",
    autoBackup: "Automatisches Backup",
    nvmeSSD: "NVMe-SSD-Laufwerke",
    freeMigration: "Kostenlose Migration",
    uptimeSLA: "99,9% Uptime SLA",
    
    // Turkey Data Centers
    turkeyNetwork: "Türkei-weites Netzwerk",
    strategicDataCenters: "Strategische Rechenzentren",
    dataCenterDescription: "Unsere geografisch verteilte Infrastruktur mit niedrigem Ping von jedem Punkt der Türkei",
    realTimeNetworkMap: "Echtzeit-Netzwerkkarte",
    networkStatus: "Netzwerkstatus",
    totalServers: "Gesamt Server",
    istanbul: "Istanbul",
    ankara: "Ankara",
    servers: "Server", 
    load: "Last",
    lowLatency: "Niedrige Latenz",
    avgPing: "Durchschnittlich 12ms Ping",
    autoFailover: "Auto-Failover", 
    uptimeGuaranteeText: "99,99% Uptime-Garantie",
    loadBalancing: "Load Balancing",
    smartTraffic: "Intelligente Traffic-Verteilung",
    multiLayerSecurity: "Multi-Layer-Sicherheit",
    
    // Footer
    footerDescription: "Beschleunigen Sie Ihre digitale Transformation mit professionellen Hosting-Lösungen.",
    services: "Dienstleistungen",
    support: "Support", 
    liveSupport: "Live Support",
    ticketSystem: "Ticket-System",
    documentation: "Dokumentation",
    videoTutorials: "Video-Tutorials",
    faq: "FAQ",
    contact: "Kontakt",
    supportAvailable: "24/7 Support",
    allRightsReserved: "Alle Rechte vorbehalten.",
    privacyPolicy: "Datenschutzrichtlinie",
    termsOfService: "Nutzungsbedingungen"
  }
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('tr');
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem('limithane_language');
    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (language) => {
    if (translations[language]) {
      setCurrentLanguage(language);
      localStorage.setItem('limithane_language', language);
    }
  };

  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    availableLanguages: [
      { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
      { code: 'en', name: 'English', flag: '🇺🇸' },
      { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
    ]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};