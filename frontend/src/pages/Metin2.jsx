import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Sword, Users, Mountain, Shield, Zap } from "lucide-react";

const Metin2 = () => {
  const plans = [
    {
      name: "Metin2 Başlangıç",
      description: "Küçük sunucular için",
      price: "149",
      yearlyPrice: "1490",
      maxPlayers: "200",
      popular: false,
      specs: {
        ram: "4 GB RAM",
        cpu: "4 vCPU",
        storage: "40 GB SSD",
        slots: "200 Slot"
      },
      features: [
        "4 GB RAM",
        "4 vCPU Cores",
        "40 GB SSD Storage",
        "200 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "Metin2 Control Panel",
        "Quest Manager",
        "Item Mall",
        "7/24 E-posta Desteği",
        "Multi Language Support"
      ]
    },
    {
      name: "Metin2 Profesyonel",
      description: "Orta büyüklükteki sunucular",
      price: "279",
      yearlyPrice: "2790",
      maxPlayers: "500",
      popular: true,
      specs: {
        ram: "8 GB RAM",
        cpu: "6 vCPU",
        storage: "80 GB SSD",
        slots: "500 Slot"
      },
      features: [
        "8 GB RAM",
        "6 vCPU Cores",
        "80 GB SSD Storage",
        "500 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Quest System",
        "Premium Item Mall",
        "7/24 Canlı Destek",
        "Multi Channel Support",
        "Web Panel",
        "Player Statistics",
        "Guild Management"
      ]
    },
    {
      name: "Metin2 Enterprise",
      description: "Büyük topluluklar için",
      price: "499",
      yearlyPrice: "4990",
      maxPlayers: "1000+",
      popular: false,
      specs: {
        ram: "16 GB RAM",
        cpu: "12 vCPU",
        storage: "160 GB SSD",
        slots: "1000+ Slot"
      },
      features: [
        "16 GB RAM",
        "12 vCPU Cores",
        "160 GB SSD Storage",
        "1000+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Multi-Server Support",
        "Advanced Item Mall",
        "7/24 VIP Destek",
        "Custom Development",
        "Full Admin Access",
        "Load Balancing",
        "Priority Support",
        "Analytics Dashboard"
      ]
    }
  ];

  const features = [
    {
      icon: Mountain,
      title: "Metin2 Engine",
      description: "Orijinal Metin2 engine desteği"
    },
    {
      icon: Users,
      title: "PvP/PvE",
      description: "Çoklu oyuncu PvP ve PvE sistemi"
    },
    {
      icon: Sword,
      title: "Quest System",
      description: "Gelişmiş quest ve mission sistemi"
    },
    {
      icon: Shield,
      title: "Guild Wars",
      description: "Lonca savaşları ve etkinlikler"
    },
    {
      icon: Zap,
      title: "Multi Channel",
      description: "Çoklu kanal desteği"
    }
  ];

  const classes = [
    "Savaşçı (Warrior)",
    "Ninja",
    "Sura",
    "Shaman",
    "Lycanthrope (Lycan)"
  ];

  const kingdoms = [
    "Kırmızı Krallık (Jinno)",
    "Sarı Krallık (Chunjo)", 
    "Mavi Krallık (Shinsoo)"
  ];

  const systems = [
    "Item Mall System",
    "Marriage System",
    "Pet System",
    "Mount System",
    "Costume System",
    "Emotion System",
    "Fishing System",
    "Mining System",
    "Guild System",
    "PvP System",
    "Dungeon System",
    "Boss Hunt",
    "Event System",
    "Bonus System",
    "Upgrade System",
    "Socket System"
  ];

  const items = [
    "Silahlar (Weapons)",
    "Zırhlar (Armors)",
    "Aksesuarlar",
    "Taşlar (Stones)", 
    "İksirler (Potions)",
    "Scrolllar",
    "Binekler (Mounts)",
    "Kostümler",
    "Evcil Hayvanlar",
    "Balık Tutma",
    "Madencilik",
    "Yang (Para)",
    "Won (Premium Para)",
    "Ejder Taşı",
    "Metin Taşları"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Metin2 <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Efsanevi Metin2 sunucunuzu oluşturun! PvP, lonca savaşları, quest sistemi ve 
              daha fazlası için optimize edilmiş hosting çözümleri.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-red-600/20 to-orange-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-red-400 mx-auto" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Metin2 <span className="text-red-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              MMORPG maceranız için güçlü ve kararlı sunucu çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-red-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-4 py-1">
                      En Popüler
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center">
                  <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-400">
                    {plan.description}
                  </CardDescription>
                  <div className="py-4">
                    <span className="text-4xl font-bold text-white">₺{plan.price}</span>
                    <span className="text-gray-400">/ay</span>
                  </div>

                  {/* Player Count */}
                  <div className="bg-red-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-red-400">{plan.maxPlayers}</div>
                    <div className="text-sm text-gray-300">Max Oyuncu</div>
                  </div>

                  {/* Specs Overview */}
                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">RAM:</span>
                      <span className="text-blue-400">{plan.specs.ram}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">CPU:</span>
                      <span className="text-purple-400">{plan.specs.cpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Storage:</span>
                      <span className="text-green-400">{plan.specs.storage}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="text-gray-300 flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                        <span className="text-xs">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full transition-all duration-200 ${
                      plan.popular
                        ? "bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
                        : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    Satın Al
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Character Classes */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Karakter Sınıfları</h2>
            <p className="text-xl text-gray-300">
              Tüm Metin2 karakter sınıfları tam destek
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {classes.map((cls, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-red-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-red-400 transition-colors">
                  {cls}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kingdoms */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Krallıklar</h2>
            <p className="text-xl text-gray-300">
              Üç büyük krallık arasında savaş
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {kingdoms.map((kingdom, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-center hover:border-orange-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-orange-400 transition-colors text-lg">
                  {kingdom}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Systems */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Oyun Sistemleri</h2>
            <p className="text-xl text-gray-300">
              Metin2'nin tüm özellik ve sistemleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {systems.map((system, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-purple-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-purple-400 transition-colors text-sm">
                  {system}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Items & Equipment */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Eşya Sistemleri</h2>
            <p className="text-xl text-gray-300">
              Tam eşya desteği ve premium sistemler
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {items.map((item, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-yellow-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-yellow-400 transition-colors text-sm">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Server Features */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Sunucu Özellikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Game Engine",
                items: ["Original Metin2 Engine", "Multi-Channel Support", "Cross-Server Features", "Event Management", "Quest System"]
              },
              {
                title: "Performance",
                items: ["High Player Capacity", "Optimized Database", "Memory Management", "Network Optimization", "Lag-Free PvP"]
              },
              {
                title: "Security",
                items: ["Advanced Anti-Cheat", "DDoS Protection", "Player Verification", "Bot Protection", "Exploit Prevention"]
              },
              {
                title: "Administration",
                items: ["Web Control Panel", "Player Management", "Item Management", "Guild Control", "Statistics Panel"]
              },
              {
                title: "Customization", 
                items: ["Custom Items", "Custom Maps", "Rate Configuration", "Drop Settings", "Experience Rates"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Server Setup", "Database Management", "Performance Tuning", "Technical Support"]
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">{feature.title}</h3>
                <ul className="space-y-2">
                  {feature.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-gray-300 flex items-center text-sm">
                      <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Metin2;