import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Shield, Users, Mountain, Zap, Server } from "lucide-react";

const Ark = () => {
  const plans = [
    {
      name: "Ark Başlangıç",
      description: "Küçük kabile sunucuları için",
      price: "199",
      yearlyPrice: "1990",
      maxPlayers: "20",
      popular: false,
      specs: {
        ram: "8 GB RAM",
        cpu: "4 vCPU",
        storage: "50 GB SSD",
        slots: "20 Slot"
      },
      features: [
        "8 GB RAM",
        "4 vCPU Cores",
        "50 GB SSD Storage",
        "20 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "Ark Control Panel",
        "Mod Support",
        "Custom Maps",
        "7/24 E-posta Desteği",
        "Steam Workshop Integration"
      ]
    },
    {
      name: "Ark Profesyonel",
      description: "Orta boyutlu sunucular için",
      price: "349",
      yearlyPrice: "3490",
      maxPlayers: "50",
      popular: true,
      specs: {
        ram: "16 GB RAM",
        cpu: "6 vCPU",
        storage: "100 GB SSD",
        slots: "50 Slot"
      },
      features: [
        "16 GB RAM",
        "6 vCPU Cores",
        "100 GB SSD Storage",
        "50 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Advanced Mod Manager",
        "Multiple Maps",
        "7/24 Canlı Destek",
        "Custom Configuration",
        "FTP/SFTP Access",
        "Performance Monitoring",
        "Tribe Management"
      ]
    },
    {
      name: "Ark Enterprise",
      description: "Büyük topluluklar için",
      price: "599",
      yearlyPrice: "5990",
      maxPlayers: "100+",
      popular: false,
      specs: {
        ram: "32 GB RAM",
        cpu: "12 vCPU",
        storage: "200 GB SSD",
        slots: "100+ Slot"
      },
      features: [
        "32 GB RAM",
        "12 vCPU Cores",
        "200 GB SSD Storage",
        "100+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Cluster Management",
        "Multiple Server Support",
        "7/24 VIP Destek",
        "Custom Development",
        "Full Admin Access",
        "Advanced Analytics",
        "Priority Support",
        "Dedicated Resources"
      ]
    }
  ];

  const features = [
    {
      icon: Mountain,
      title: "Survival Optimized",
      description: "Ark survival oyunu için optimize edilmiş"
    },
    {
      icon: Users,
      title: "Tribe Support",
      description: "Kabile sistemi ve grup yönetimi"
    },
    {
      icon: Shield,
      title: "PvP/PvE Modes",
      description: "Çoklu oyun modu desteği"
    },
    {
      icon: Server,
      title: "Cluster Support",
      description: "Çoklu sunucu küme yönetimi"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Yüksek performans ve stabilite"
    }
  ];

  const maps = [
    "The Island (Default)",
    "Scorched Earth",
    "Aberration", 
    "Extinction",
    "Genesis Part 1",
    "Genesis Part 2",
    "Ragnarok",
    "Valguero",
    "Crystal Isles",
    "Lost Island",
    "Fjordur",
    "The Center",
    "Custom Maps"
  ];

  const mods = [
    "Structures Plus (S+)",
    "Awesome SpyGlass",
    "Classic Flyers",
    "Dino Storage v2",
    "Ark Advance 10",
    "Ultra Stacks",
    "Death Helper",
    "Automated Ark",
    "Super Structures",
    "Eco's RP Decor",
    "Additional Creatures",
    "Primal Fear",
    "Annunaki Genesis",
    "ARK Additions",
    "Primitive Plus"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              ARK: Survival Evolved <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kendi Ark survival sunucunuzu oluşturun! Dinozorlar, kabileler ve hayatta kalma maceraları için 
              optimize edilmiş hosting çözümleri.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-green-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-green-400 mx-auto" />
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
              Ark <span className="text-green-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Survival maceralarınız için güçlü ve kararlı sunucu çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-green-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-1">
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
                  <div className="bg-green-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-green-400">{plan.maxPlayers}</div>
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
                        ? "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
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

      {/* Supported Maps */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Haritalar</h2>
            <p className="text-xl text-gray-300">
              Tüm popüler Ark haritaları ve DLC desteği
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {maps.map((map, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-green-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-green-400 transition-colors">
                  {map}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Mods */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Popüler Modlar</h2>
            <p className="text-xl text-gray-300">
              Tek tıkla kurulum yapabileceğiniz en popüler Ark modları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {mods.map((mod, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors text-sm">
                  {mod}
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
                title: "Game Features",
                items: ["Taming Multipliers", "Breeding Settings", "Resource Gathering", "XP Multipliers", "Custom Rates"]
              },
              {
                title: "Administration",
                items: ["Admin Controls", "Player Management", "Tribe Management", "Structure Management", "Whitelist System"]
              },
              {
                title: "Performance",
                items: ["Optimized Settings", "Memory Management", "CPU Optimization", "Network Optimization", "Lag Prevention"]
              },
              {
                title: "Customization",
                items: ["Custom Configurations", "Mod Support", "Map Selection", "Event Scheduling", "Custom Spawns"]
              },
              {
                title: "Backup & Security",
                items: ["Automated Backups", "World Save Protection", "Anti-Cheat System", "Player Verification", "Data Recovery"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Server Setup", "Mod Installation", "Performance Tuning", "Technical Assistance"]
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

export default Ark;