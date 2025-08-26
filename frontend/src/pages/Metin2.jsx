import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Zap, Shield, Star } from "lucide-react";

const Metin2 = () => {
  const plans = [
    {
      name: "Metin2 Başlangıç",
      description: "Küçük loncalar için",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "50",
      popular: false,
      specs: {
        ram: "4 GB RAM",
        cpu: "4 vCPU",
        storage: "30 GB SSD",
        slots: "50 Slot"
      },
      features: [
        "4 GB RAM",
        "4 vCPU Cores",
        "30 GB SSD Storage",
        "50 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "Metin2 Control Panel",
        "Item Shop System",
        "MySQL Database",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "Metin2 Profesyonel",
      description: "Orta boyutlu sunucular",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "150",
      popular: true,
      specs: {
        ram: "8 GB RAM",
        cpu: "6 vCPU",
        storage: "60 GB SSD",
        slots: "150 Slot"
      },
      features: [
        "8 GB RAM",
        "6 vCPU Cores",
        "60 GB SSD Storage",
        "150 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Item Shop",
        "Multiple MySQL DBs",
        "7/24 Canlı Destek",
        "Custom Events",
        "Web Panel Integration",
        "Guild War System"
      ]
    },
    {
      name: "Metin2 Empire",
      description: "Büyük imparatorluklar",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "300+",
      popular: false,
      specs: {
        ram: "16 GB RAM",
        cpu: "12 vCPU",
        storage: "120 GB SSD",
        slots: "300+ Slot"
      },
      features: [
        "16 GB RAM",
        "12 vCPU Cores",
        "120 GB SSD Storage",
        "300+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Professional Item Shop",
        "Dedicated MySQL Cluster",
        "7/24 VIP Destek",
        "Custom Development",
        "Advanced Web Panel",
        "Multi-Channel System",
        "Tournament System",
        "Performance Analytics",
        "Custom Client Support"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "Metin2 Optimized",
      description: "Metin2 için özel optimize edilmiş sunucular"
    },
    {
      icon: Users,
      title: "Guild System",
      description: "Lonca sistemleri için hazır altyapı"
    },
    {
      icon: Zap,
      title: "Fast Leveling",
      description: "Hızlı deneyim sistemi"
    },
    {
      icon: Shield,
      title: "Anti-Bot",
      description: "Gelişmiş anti-bot koruması"
    },
    {
      icon: Star,
      title: "Custom Content",
      description: "Özel içerik ve eventler"
    }
  ];

  const features_list = [
    "P Server Source",
    "Ymir Source",
    "OWSAP Source",
    "Rubinum Source",
    "Custom Sources"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Metin2 <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Efsanevi MMORPG deneyimi! Metin2 özel sunucunuz ile lonca savaşları, 
              dungeon maceraları ve PvP aksiyonu. Nostaljik günleri yaşayın!
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-blue-400 mx-auto" />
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
              Metin2 <span className="text-blue-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Büyük lonca savaşları için güçlü sunucu altyapısı
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-blue-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1">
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
                  <div className="bg-blue-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-blue-400">{plan.maxPlayers}</div>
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
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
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

      {/* Sources */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Source'lar</h2>
            <p className="text-xl text-gray-300">
              Popüler Metin2 server source'ları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features_list.map((source, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                  {source}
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
                items: ["Guild War System", "Player vs Player", "Kingdom Wars", "Dungeon PvP", "Tournament System"]
              },
              {
                title: "Economy",
                items: ["Item Shop", "Trade System", "Yang Economy", "Premium Items", "Marketplace"]
              },
              {
                title: "Content",
                items: ["Custom Dungeons", "Boss Monsters", "Special Events", "Daily Quests", "Achievement System"]
              },
              {
                title: "Management",
                items: ["Admin Panel", "GM Commands", "Player Management", "Ban System", "Statistics"]
              },
              {
                title: "Security",
                items: ["Anti-Bot Protection", "DDoS Protection", "Speed Hack Prevention", "Memory Protection", "Secure Trading"]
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

export default Metin2;