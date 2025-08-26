import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Sword, Shield, Crown } from "lucide-react";

const KnightOnline = () => {
  const plans = [
    {
      name: "Knight Başlangıç",
      description: "Küçük klalar için",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "100",
      popular: false,
      specs: {
        ram: "4 GB RAM",
        cpu: "4 vCPU",
        storage: "25 GB SSD",
        slots: "100 Slot"
      },
      features: [
        "4 GB RAM",
        "4 vCPU Cores",
        "25 GB SSD Storage",
        "100 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "KO Control Panel",
        "Item Mall System",
        "MySQL Database",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "Knight Profesyonel",
      description: "Orta boyutlu sunucular",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "300",
      popular: true,
      specs: {
        ram: "8 GB RAM",
        cpu: "6 vCPU",
        storage: "50 GB SSD",
        slots: "300 Slot"
      },
      features: [
        "8 GB RAM",
        "6 vCPU Cores",
        "50 GB SSD Storage",
        "300 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Item Mall",
        "Multiple MySQL DBs",
        "7/24 Canlı Destek",
        "Custom Events",
        "Web Panel Integration",
        "PK System"
      ]
    },
    {
      name: "Knight Empire",
      description: "Büyük imparatorluklar",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "500+",
      popular: false,
      specs: {
        ram: "16 GB RAM",
        cpu: "12 vCPU",
        storage: "100 GB SSD",
        slots: "500+ Slot"
      },
      features: [
        "16 GB RAM",
        "12 vCPU Cores",
        "100 GB SSD Storage",
        "500+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Professional Item Mall",
        "Dedicated MySQL Cluster",
        "7/24 VIP Destek",
        "Custom Development",
        "Advanced Web Panel",
        "Clan War System",
        "Tournament System",
        "Performance Monitoring"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "KO Optimized",
      description: "Knight Online için özel optimize edilmiş"
    },
    {
      icon: Users,
      title: "Clan System",
      description: "Klan savaşları için hazır altyapı"
    },
    {
      icon: Sword,
      title: "PvP Ready",
      description: "Player vs Player savaş sistemi"
    },
    {
      icon: Shield,
      title: "Anti-Hack",
      description: "Gelişmiş anti-hack koruması"
    },
    {
      icon: Crown,
      title: "CZ System",
      description: "Chaos Zone savaş alanları"
    }
  ];

  const versions = [
    "1298 Helix",
    "1299 Beramus",
    "1330 Myzt",
    "2047 Ultima",
    "2108 Aegis",
    "2298 New Age",
    "Custom Versions"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Knight Online <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Efsanevi MMORPG geri döndü! Knight Online özel sunucunuz ile 
              klan savaşları, PvP aksiyonu ve nostalji dolu maceralar.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-yellow-400 mx-auto" />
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
              Knight Online <span className="text-yellow-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Büyük klan savaşları için güçlü sunucu altyapısı
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-yellow-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-4 py-1">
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
                    <div className="text-4xl font-bold text-white mb-2">Fiyat Belirlenecek</div>
                    <div className="text-sm text-gray-400">Yakında açıklanacak</div>
                  </div>

                  {/* Player Count */}
                  <div className="bg-yellow-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-yellow-400">{plan.maxPlayers}</div>
                    <div className="text-sm text-gray-300">Max Oyuncu</div>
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
                        ? "bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white"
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

      {/* Versions */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Versiyonlar</h2>
            <p className="text-xl text-gray-300">
              Popüler Knight Online versiyonları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {versions.map((version, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-yellow-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-yellow-400 transition-colors">
                  {version}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Sunucu Özellikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "PvP System",
                items: ["Clan War System", "Player Killing", "Chaos Zone", "Tournament System", "Ranking System"]
              },
              {
                title: "Economy",
                items: ["Item Mall", "Trade System", "Auction House", "Premium Items", "Currency System"]
              },
              {
                title: "Management",
                items: ["Admin Panel", "GM Tools", "Player Management", "Ban System", "Log Viewer"]
              },
              {
                title: "Events",
                items: ["Scheduled Events", "Boss Raids", "Special Quests", "Holiday Events", "Custom Events"]
              },
              {
                title: "Security",
                items: ["Anti-Hack Protection", "DDoS Protection", "Speed Hack Detection", "Memory Protection", "Secure Login"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Setup Assistance", "Custom Development", "Migration Help", "Community Support"]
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

export default KnightOnline;