import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Car, Shield, Zap } from "lucide-react";

const MTA = () => {
  const plans = [
    {
      name: "MTA Başlangıç",
      description: "Küçük sunucular için",
      price: "79",
      yearlyPrice: "790",
      maxPlayers: "32",
      popular: false,
      specs: {
        ram: "2 GB RAM",
        cpu: "2 vCPU",
        storage: "25 GB SSD",
        slots: "32 Slot"
      },
      features: [
        "2 GB RAM",
        "2 vCPU Cores",
        "25 GB SSD Storage",
        "32 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "MTA Control Panel",
        "Resource Manager",
        "MySQL Database",
        "7/24 E-posta Desteği",
        "Lua Script Support"
      ]
    },
    {
      name: "MTA Profesyonel",
      description: "Orta büyüklükteki sunucular",
      price: "149",
      yearlyPrice: "1490",
      maxPlayers: "64",
      popular: true,
      specs: {
        ram: "4 GB RAM",
        cpu: "4 vCPU",
        storage: "50 GB SSD",
        slots: "64 Slot"
      },
      features: [
        "4 GB RAM",
        "4 vCPU Cores",
        "50 GB SSD Storage",
        "64 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Resource Manager",
        "Multiple MySQL DBs",
        "7/24 Canlı Destek",
        "Custom Scripts",
        "FTP/SFTP Access",
        "Performance Analytics"
      ]
    },
    {
      name: "MTA Enterprise",
      description: "Büyük topluluklar için",
      price: "299",
      yearlyPrice: "2990",
      maxPlayers: "128+",
      popular: false,
      specs: {
        ram: "8 GB RAM",
        cpu: "8 vCPU",
        storage: "100 GB SSD",
        slots: "128+ Slot"
      },
      features: [
        "8 GB RAM",
        "8 vCPU Cores",
        "100 GB SSD Storage",
        "128+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Advanced Script Manager",
        "Dedicated MySQL Server",
        "7/24 VIP Destek",
        "Custom Development",
        "Full Admin Access",
        "Load Balancing",
        "Priority Support"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "MTA Optimized",
      description: "MTA San Andreas için optimize edilmiş"
    },
    {
      icon: Users,
      title: "Multi-Player",
      description: "Çoklu oyuncu desteği"
    },
    {
      icon: Car,
      title: "Custom Scripts",
      description: "Lua script ve mod desteği"
    },
    {
      icon: Shield,
      title: "Anti-Cheat",
      description: "Gelişmiş anti-cheat koruması"
    },
    {
      icon: Zap,
      title: "Low Latency",
      description: "Düşük ping ve yüksek performans"
    }
  ];

  const gameModes = [
    "Roleplay (RP)",
    "Race/Racing",
    "Cops and Robbers (CnR)",
    "Deathmatch (DM)",
    "Freeroam",
    "Drift",
    "Stunt",
    "Real Life (RL)",
    "Gang Wars",
    "Zombies",
    "Battle Royale",
    "City Life",
    "Open World",
    "Survival",
    "Simulation",
    "Custom Modes"
  ];

  const resources = [
    "Admin Panel",
    "Login System", 
    "Bank System",
    "Job System",
    "House System",
    "Vehicle System",
    "Gang System",
    "Police MDT",
    "Hospital System",
    "Shop System",
    "Inventory System",
    "Phone System",
    "Chat System",
    "Weather System",
    "Day/Night Cycle",
    "Anti-Cheat System"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              MTA San Andreas <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kendi Multi Theft Auto sunucunuzu oluşturun! Roleplay, race, freeroam ve 
              daha birçok oyun modu için optimize edilmiş hosting çözümleri.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-yellow-600/20 to-red-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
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
              MTA <span className="text-yellow-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              San Andreas'ta sınırsız eğlence için güçlü sunucu çözümleri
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
                    <Badge className="bg-gradient-to-r from-yellow-600 to-red-600 text-white px-4 py-1">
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
                  <div className="bg-yellow-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-yellow-400">{plan.maxPlayers}</div>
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
                        ? "bg-gradient-to-r from-yellow-600 to-red-600 hover:from-yellow-700 hover:to-red-700 text-white"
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
            <h2 className="text-4xl font-bold text-white mb-6">Popüler Oyun Modları</h2>
            <p className="text-xl text-gray-300">
              MTA sunucunuz için en popüler oyun modları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {gameModes.map((mode, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-yellow-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-yellow-400 transition-colors">
                  {mode}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Hazır Scriptler</h2>
            <p className="text-xl text-gray-300">
              Sunucunuz için hazır Lua script ve kaynak paketleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {resources.map((resource, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-red-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-red-400 transition-colors">
                  {resource}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Sunucu Özellikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Script Support",
                items: ["Lua Scripting", "Resource Manager", "Custom Resources", "Script Protection", "Hot Reload"]
              },
              {
                title: "Performance",
                items: ["Optimized Server", "Memory Management", "CPU Optimization", "Network Tuning", "Lag Prevention"]
              },
              {
                title: "Security",
                items: ["Anti-Cheat System", "DDoS Protection", "Player Verification", "Admin Tools", "Ban Management"]
              },
              {
                title: "Administration",
                items: ["Web Control Panel", "Player Management", "Resource Control", "Server Monitoring", "Log System"]
              },
              {
                title: "Database",
                items: ["MySQL Support", "SQLite Support", "Data Backup", "Query Optimization", "Connection Pooling"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Script Installation", "Server Setup", "Performance Tuning", "Community Help"]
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