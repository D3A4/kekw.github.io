// Limithane Full Featured Static HTML - JavaScript
class LimithaneApp {
    constructor() {
        this.currentLanguage = 'tr';
        this.translations = {};
        this.currentTab = 'hosting';
        this.init();
    }

    init() {
        this.loadTranslations();
        this.setupEventListeners();
        this.setupScrollEffects();
        this.loadLanguageFromStorage();
        this.updateUI();
    }

    // Çeviriler
    loadTranslations() {
        this.translations = {
            tr: {
                // Header Navigation
                home: "Anasayfa",
                webHosting: "Web Hosting",
                cpanelHosting: "cPanel Hosting",
                cpanelReseller: "cPanel Reseller",
                corporateHosting: "Kurumsal Hosting",
                domain: "Domain",
                servers: "Sanal Sunucular",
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
                heroDescription: "Profesyonel web hosting, oyun sunucuları ve VDS hizmetleri ile online varlığınızı güçlendirin. 7/24 teknik destek ve %99.9 uptime garantisi.",
                getStarted: "Hemen Başla",
                viewPlans: "Paketleri İncele",
                
                // Hero Features
                secure: "Güvenli",
                sslCertificate: "SSL Sertifikası",
                fast: "Hızlı",
                ssdDisks: "SSD Diskler",
                global: "Global",
                cdnSupport: "CDN Desteği",
                
                // Services
                servicesTitle: "Hosting Hizmetlerimiz",
                servicesSubtitle: "İşletmenizin büyümesi için ihtiyaç duyduğunuz tüm hosting çözümleri",
                webHostingDesc: "Hızlı ve güvenilir web hosting çözümleri. SSD diskler ve unlimited bandwidth ile.",
                vdsDesc: "SSD destekli altyapı, esnek kaynak yönetimi ve tam kontrol imkanıyla projelerinizi güvenle barındırın.",
                fivemDesc: "GTA V roleplay deneyimi için optimize edilmiş sunucular. Yüksek FPS ve düşük ping garantisi.",
                minecraftDesc: "Minecraft sunucuları için özel optimize edilmiş altyapı. Mod desteği ve kolay yönetim.",
                arkDesc: "ARK Survival Evolved için optimize edilmiş sunucular. Büyük haritalar ve yüksek performans.",
                performanceVdsDesc: "Yüksek işlem gücü ile yoğun trafiğe sahip projeleriniz için maksimum performans sağlayan VDS çözümleri.",
                orderNow: "Sipariş Ver",
                
                // Pricing
                pricingTitle: "Uygun Fiyatlar",
                pricingSubtitle: "Her bütçeye uygun hosting çözümleri. Şeffaf fiyatlandırma, gizli maliyet yok.",
                cpanelTab: "cPanel Hosting",
                vdsTab: "Sanal Sunucu (VDS)",
                gamesTab: "Oyun Sunucuları",
                
                // Pricing Cards
                starter: "Başlangıç",
                starterDesc: "Kişisel projeler ve küçük siteler için",
                professional: "Profesyonel", 
                professionalDesc: "Büyüyen işletmeler için ideal",
                business: "İş",
                businessDesc: "Yüksek trafikli siteler için",
                mostPopular: "En Popüler",
                selectPlan: "Plan Seç",
                monthly: "/ay",
                
                // Footer
                footerServices: "Hizmetler",
                footerSupport: "Destek",
                footerCompany: "Şirket",
                footerContact: "İletişim",
                allRightsReserved: "© 2025 Limithane. Tüm hakları saklıdır.",
                vatDisclaimer: "Fiyatlara %20 KDV dahil değildir"
            },
            en: {
                // Header Navigation
                home: "Home",
                webHosting: "Web Hosting",
                cpanelHosting: "cPanel Hosting",
                cpanelReseller: "cPanel Reseller",
                corporateHosting: "Corporate Hosting",
                domain: "Domain",
                servers: "Virtual Servers",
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
                heroDescription: "Strengthen your online presence with professional web hosting, game servers, and VDS services. 24/7 technical support and 99.9% uptime guarantee.",
                getStarted: "Get Started",
                viewPlans: "View Plans",
                
                // Hero Features
                secure: "Secure",
                sslCertificate: "SSL Certificate",
                fast: "Fast",
                ssdDisks: "SSD Disks",
                global: "Global",
                cdnSupport: "CDN Support",
                
                // Services
                servicesTitle: "Our Hosting Services",
                servicesSubtitle: "All the hosting solutions you need for your business growth",
                webHostingDesc: "Fast and reliable web hosting solutions. With SSD disks and unlimited bandwidth.",
                vdsDesc: "Securely host your projects with SSD-backed infrastructure, flexible resource management and full control.",
                fivemDesc: "Servers optimized for GTA V roleplay experience. High FPS and low ping guarantee.",
                minecraftDesc: "Specially optimized infrastructure for Minecraft servers. Mod support and easy management.",
                arkDesc: "Servers optimized for ARK Survival Evolved. Large maps and high performance.",
                performanceVdsDesc: "VDS solutions that provide maximum performance for your high-traffic projects with high processing power.",
                orderNow: "Order Now",
                
                // Pricing
                pricingTitle: "Affordable Pricing",
                pricingSubtitle: "Hosting solutions suitable for every budget. Transparent pricing, no hidden costs.",
                cpanelTab: "cPanel Hosting",
                vdsTab: "Virtual Server (VDS)",
                gamesTab: "Game Servers",
                
                // Pricing Cards
                starter: "Starter",
                starterDesc: "For personal projects and small sites",
                professional: "Professional",
                professionalDesc: "Ideal for growing businesses",
                business: "Business",
                businessDesc: "For high traffic sites",
                mostPopular: "Most Popular",
                selectPlan: "Select Plan",
                monthly: "/month",
                
                // Footer
                footerServices: "Services",
                footerSupport: "Support",
                footerCompany: "Company",
                footerContact: "Contact",
                allRightsReserved: "© 2025 Limithane. All rights reserved.",
                vatDisclaimer: "Prices do not include 20% VAT"
            },
            de: {
                // Header Navigation
                home: "Startseite",
                webHosting: "Web-Hosting",
                cpanelHosting: "cPanel Hosting",
                cpanelReseller: "cPanel Reseller",
                corporateHosting: "Unternehmens-Hosting",
                domain: "Domain",
                servers: "Virtual Server",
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
                heroDescription: "Stärken Sie Ihre Online-Präsenz mit professionellem Web-Hosting, Spiel-Servern und VDS-Services. 24/7 technischer Support und 99,9% Uptime-Garantie.",
                getStarted: "Jetzt Starten",
                viewPlans: "Pakete Ansehen",
                
                // Hero Features
                secure: "Sicher",
                sslCertificate: "SSL-Zertifikat",
                fast: "Schnell",
                ssdDisks: "SSD-Festplatten",
                global: "Global",
                cdnSupport: "CDN-Unterstützung",
                
                // Services
                servicesTitle: "Unsere Hosting-Services",
                servicesSubtitle: "Alle Hosting-Lösungen, die Sie für Ihr Unternehmenswachstum benötigen",
                webHostingDesc: "Schnelle und zuverlässige Web-Hosting-Lösungen. Mit SSD-Festplatten und unbegrenzter Bandbreite.",
                vdsDesc: "Hosten Sie Ihre Projekte sicher mit SSD-gestützter Infrastruktur, flexiblem Ressourcenmanagement und voller Kontrolle.",
                fivemDesc: "Für GTA V Roleplay-Erfahrung optimierte Server. Hohe FPS und niedrige Ping-Garantie.",
                minecraftDesc: "Speziell optimierte Infrastruktur für Minecraft-Server. Mod-Unterstützung und einfache Verwaltung.",
                arkDesc: "Für ARK Survival Evolved optimierte Server. Große Karten und hohe Leistung.",
                performanceVdsDesc: "VDS-Lösungen, die maximale Leistung für Ihre High-Traffic-Projekte mit hoher Verarbeitungsleistung bieten.",
                orderNow: "Jetzt Bestellen",
                
                // Pricing
                pricingTitle: "Günstige Preise",
                pricingSubtitle: "Hosting-Lösungen für jedes Budget. Transparente Preisgestaltung, keine versteckten Kosten.",
                cpanelTab: "cPanel Hosting",
                vdsTab: "Virtual Server (VDS)",
                gamesTab: "Spiel-Server",
                
                // Pricing Cards
                starter: "Starter",
                starterDesc: "Für persönliche Projekte und kleine Sites",
                professional: "Professionell",
                professionalDesc: "Ideal für wachsende Unternehmen",
                business: "Business",
                businessDesc: "Für Sites mit hohem Traffic",
                mostPopular: "Beliebteste",
                selectPlan: "Paket Wählen",
                monthly: "/Monat",
                
                // Footer
                footerServices: "Services",
                footerSupport: "Support",
                footerCompany: "Unternehmen",
                footerContact: "Kontakt",
                allRightsReserved: "© 2025 Limithane. Alle Rechte vorbehalten.",
                vatDisclaimer: "Preise verstehen sich ohne 20% MwSt."
            }
        };
    }

    // Event Listeners
    setupEventListeners() {
        // Language Selector
        document.addEventListener('click', (e) => {
            if (e.target.matches('.lang-button') || e.target.closest('.lang-button')) {
                this.toggleLanguageDropdown();
            } else if (e.target.matches('.lang-option')) {
                this.changeLanguage(e.target.dataset.lang);
            } else if (!e.target.closest('.language-selector')) {
                this.closeLanguageDropdown();
            }
        });

        // Pricing Tabs
        document.addEventListener('click', (e) => {
            if (e.target.matches('.tab-btn')) {
                this.switchTab(e.target.dataset.tab);
            }
        });

        // Mobile Menu
        document.addEventListener('click', (e) => {
            if (e.target.matches('.mobile-menu-btn') || e.target.closest('.mobile-menu-btn')) {
                this.toggleMobileMenu();
            }
        });

        // Close mobile menu on link click
        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Smooth scroll for anchor links
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="#"]')) {
                e.preventDefault();
                const target = document.querySelector(e.target.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }

    // Scroll Effects
    setupScrollEffects() {
        let ticking = false;
        
        const updateHeader = () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        });
    }

    // Language Functions
    loadLanguageFromStorage() {
        const saved = localStorage.getItem('limithane_language');
        if (saved && this.translations[saved]) {
            this.currentLanguage = saved;
        }
    }

    changeLanguage(lang) {
        if (!this.translations[lang]) return;
        
        this.currentLanguage = lang;
        localStorage.setItem('limithane_language', lang);
        this.updateUI();
        this.closeLanguageDropdown();
    }

    toggleLanguageDropdown() {
        const selector = document.querySelector('.language-selector');
        selector.classList.toggle('open');
    }

    closeLanguageDropdown() {
        const selector = document.querySelector('.language-selector');
        selector.classList.remove('open');
    }

    // Tab Functions
    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });
        
        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            if (content.id === `${tabName}-content`) {
                content.classList.add('active');
            }
        });
    }

    // Mobile Menu Functions
    toggleMobileMenu() {
        const menu = document.querySelector('.mobile-menu');
        menu.classList.toggle('open');
    }

    closeMobileMenu() {
        const menu = document.querySelector('.mobile-menu');
        menu.classList.remove('open');
    }

    // Update UI with current language
    updateUI() {
        const t = this.translations[this.currentLanguage];
        
        // Update language button
        const langButton = document.querySelector('.lang-button');
        const flagEmojis = { tr: '🇹🇷', en: '🇺🇸', de: '🇩🇪' };
        const langNames = { tr: 'TR', en: 'EN', de: 'DE' };
        langButton.innerHTML = `${flagEmojis[this.currentLanguage]} ${langNames[this.currentLanguage]} <span style="margin-left: 0.5rem;">▼</span>`;
        
        // Update all text elements
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.dataset.translate;
            if (t[key]) {
                element.textContent = t[key];
            }
        });
        
        // Update language options
        document.querySelectorAll('.lang-option').forEach(option => {
            option.classList.remove('active');
            if (option.dataset.lang === this.currentLanguage) {
                option.classList.add('active');
            }
        });
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.limithaneApp = new LimithaneApp();
});

// Pricing data
const pricingData = {
    hosting: [
        {
            name: 'starter',
            price: '₺35',
            popular: false,
            features: [
                '2 Adet Alan Adı',
                '10 GB NVMe SSD Depolama', 
                'Limitsiz Trafik',
                'Limitsiz E-Posta Hesabı',
                'Ücretsiz SSL',
                'cPanel Kontrol Paneli'
            ]
        },
        {
            name: 'professional',
            price: '₺55', 
            popular: true,
            features: [
                '5 Adet Alan Adı',
                'Limitsiz NVMe SSD Depolama',
                'Limitsiz Trafik',
                'Limitsiz E-Posta Hesabı',
                'Limitsiz MySQL Veritabanı',
                'Ücretsiz SSL',
                'cPanel Kontrol Paneli'
            ]
        },
        {
            name: 'business',
            price: '₺75',
            popular: false,
            features: [
                '10 Adet Alan Adı',
                'Limitsiz NVMe SSD Depolama',
                'Limitsiz Trafik', 
                'Limitsiz E-Posta Hesabı',
                'Limitsiz MySQL Veritabanı',
                'Ücretsiz SSL',
                'cPanel Kontrol Paneli',
                'CloudLinux Altyapısı'
            ]
        }
    ],
    vds: [
        { name: 'VDS #1', price: '₺140', desc: '4GB DDR4 Ram, 4vCore İşlemci', popular: false },
        { name: 'VDS #2', price: '₺160', desc: '6GB DDR4 Ram, 4vCore İşlemci', popular: false },
        { name: 'VDS #3', price: '₺180', desc: '8GB DDR4 Ram, 4vCore İşlemci', popular: true },
        { name: 'VDS #4', price: '₺200', desc: '10GB DDR4 Ram, 5vCore İşlemci', popular: false },
        { name: 'VDS #5', price: '₺220', desc: '12GB DDR4 Ram, 6vCore İşlemci', popular: false },
        { name: 'VDS #6', price: '₺240', desc: '14GB DDR4 Ram, 6vCore İşlemci', popular: false },
        { name: 'VDS #7', price: '₺270', desc: '16GB DDR4 Ram, 8vCore İşlemci', popular: false },
        { name: 'VDS #8', price: '₺310', desc: '24GB DDR4 Ram, 10vCore İşlemci', popular: false },
        { name: 'VDS #9', price: '₺360', desc: '32GB DDR4 Ram, 12vCore İşlemci', popular: false },
        { name: 'VDS #10', price: '₺540', desc: '48GB DDR4 Ram, 12vCore İşlemci', popular: false },
        { name: 'VDS #11', price: '₺740', desc: '64GB DDR4 Ram, 12vCore İşlemci', popular: false }
    ],
    games: [
        {
            name: 'FiveM Sunucu',
            price: '₺140',
            desc: 'GTA V roleplay sunucuları',
            popular: false,
            features: [
                '4GB DDR4 Ram',
                '4vCore E5-2699v4 İşlemci',
                '40GB NVMe SSD Depolama',
                'Limitsiz Trafik',
                'GTA V Optimize',
                'DDoS Guard'
            ]
        },
        {
            name: 'Minecraft Sunucu',
            price: '₺160',
            desc: 'Minecraft sunucuları için',
            popular: true,
            features: [
                '6GB DDR4 Ram',
                '4vCore E5-2699v4 İşlemci',
                '40GB NVMe SSD Depolama',
                'Limitsiz Trafik',
                'Minecraft Optimize',
                'DDoS Guard'
            ]
        },
        {
            name: 'ARK Sunucu',
            price: '₺180',
            desc: 'ARK Survival oyun sunucuları',
            popular: false,
            features: [
                '8GB DDR4 Ram',
                '4vCore E5-2699v4 İşlemci',
                '60GB NVMe SSD Depolama',
                'Limitsiz Trafik',
                'ARK Optimize',
                'DDoS Guard'
            ]
        }
    ]
};