import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Car, Code, Zap } from "lucide-react";

const MTA = () => {
  const plans = [
    {
      name: "MTA Başlangıç",
      description: "Küçük topluluklar için",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "20",
      popular: false,
      specs: {
        ram: "2 GB RAM",
        cpu: "2 vCPU",
        storage: "15 GB SSD",
        slots: "20 Slot"
      },
      features: [
        "2 GB RAM",
        "2 vCPU Cores",
        "15 GB SSD Storage",
        "20 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "MTA Control Panel",
        "Script Manager",
        "MySQL Database",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "MTA Profesyonel",
      description: "Orta boyutlu sunucular",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "50",
      popular: true,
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
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Script Manager",
        "Multiple MySQL DBs",
        "7/24 Canlı Destek",
        "Custom Resources",
        "FTP Access"
      ]
    },
    {
      name: "MTA İş",
      description: "Büyük roleplay sunucuları",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "100",
      popular: false,
      specs: {
        ram: "8 GB RAM",
        cpu: "8 vCPU",
        storage: "60 GB SSD",
        slots: "100 Slot"
      },
      features: [
        "8 GB RAM",
        "8 vCPU Cores",
        "60 GB SSD Storage",
        "100 Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Professional Script Manager",
        "Dedicated MySQL Server",
        "7/24 VIP Destek",
        "Custom Development",
        "Full FTP/SFTP Access",
        "Performance Monitoring",
        "Priority Queue System"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "MTA Optimized",
      description: "Multi Theft Auto için optimize edilmiş"
    },
    {
      icon: Users,
      title: "Roleplay Ready",
      description: "RP sunucuları için hazır altyapı"
    },
    {
      icon: Car,
      title: "Custom Vehicles",
      description: "Özel araç ve mod desteği"
    },
    {
      icon: Code,
      title: "Lua Scripting",
      description: "Gelişmiş Lua script desteği"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Düşük ping ve yüksek FPS"
    }
  ];

  const gameModes = [
    "Roleplay",
    "Freeroam",
    "Race",
    "Deathmatch",
    "Drift",
    "Stunt",
    "Cops and Robbers",
    "Zombie Survival",
    "Gang Wars",
    "Real Life",
    "Custom Modes"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              MTA <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Multi Theft Auto sunucunuz ile GTA San Andreas'ta sınırsız eğlence! 
              Roleplay, race, freeroam ve custom mod desteği ile benzersiz deneyim.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-orange-400 mx-auto" />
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
              MTA <span className="text-orange-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Multi Theft Auto sunucuları için optimize edilmiş hosting çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-orange-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-1">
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
                  <div className="bg-orange-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-orange-400">{plan.maxPlayers}</div>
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
                        ? "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white"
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

      {/* Game Modes */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Oyun Modları</h2>
            <p className="text-xl text-gray-300">
              MTA'da desteklenen popüler oyun modları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {gameModes.map((mode, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-orange-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-orange-400 transition-colors">
                  {mode}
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
                title: "Scripting",
                items: ["Lua Scripting", "Custom Resources", "Script Manager", "Debug Console", "Performance Profiler"]
              },
              {
                title: "Performance",
                items: ["Optimized Server", "Low Latency", "High FPS", "Resource Monitoring", "Lag Prevention"]
              },
              {
                title: "Management",
                items: ["Web Control Panel", "Player Management", "Resource Control", "Server Settings", "Log Viewer"]
              },
              {
                title: "Security",
                items: ["Anti-Cheat", "DDoS Protection", "Player Authentication", "Admin Tools", "Ban System"]
              },
              {
                title: "Database",
                items: ["MySQL Support", "SQLite Support", "Data Persistence", "Backup System", "Migration Tools"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Setup Assistance", "Script Help", "Community Support", "Documentation"]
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

export default MTA;