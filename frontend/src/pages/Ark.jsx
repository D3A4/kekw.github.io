import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Zap, Shield, Settings } from "lucide-react";

const Ark = () => {
  const plans = [
    {
      name: "ARK Başlangıç",
      description: "Küçük kabileler için",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "10",
      popular: false,
      specs: {
        ram: "8 GB RAM",
        cpu: "4 vCPU",
        storage: "50 GB SSD",
        slots: "10 Slot"
      },
      features: [
        "8 GB RAM",
        "4 vCPU Cores",
        "50 GB SSD Storage",
        "10 Player Slots",
        "The Island Map",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "ARK Control Panel",
        "Mod Support",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "ARK Profesyonel",
      description: "Orta boyutlu sunucular",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "25",
      popular: true,
      specs: {
        ram: "16 GB RAM",
        cpu: "6 vCPU",
        storage: "100 GB SSD",
        slots: "25 Slot"
      },
      features: [
        "16 GB RAM",
        "6 vCPU Cores",
        "100 GB SSD Storage",
        "25 Player Slots",
        "All Official Maps",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Steam Workshop Mods",
        "7/24 Canlı Destek",
        "Custom Settings",
        "FTP Access"
      ]
    },
    {
      name: "ARK Network",
      description: "Büyük topluluklar",
      price: "0",
      yearlyPrice: "0",
      maxPlayers: "50+",
      popular: false,
      specs: {
        ram: "32 GB RAM",
        cpu: "12 vCPU",
        storage: "200 GB SSD",
        slots: "50+ Slot"
      },
      features: [
        "32 GB RAM",
        "12 vCPU Cores",
        "200 GB SSD Storage",
        "50+ Player Slots",
        "All DLC Maps Included",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Unlimited Steam Workshop",
        "7/24 VIP Destek",
        "Cluster Support",
        "Full FTP/SFTP Access",
        "Custom Plugin Support",
        "Performance Monitoring"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "ARK Optimized",
      description: "ARK için özel optimize edilmiş sunucular"
    },
    {
      icon: Users,
      title: "Tribe Ready",
      description: "Kabile sistemi için hazır altyapı"
    },
    {
      icon: Settings,
      title: "Custom Settings",
      description: "Detaylı sunucu ayarları"
    },
    {
      icon: Shield,
      title: "Anti-Grief",
      description: "Griefing koruması"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Yüksek FPS ve düşük lag"
    }
  ];

  const maps = [
    "The Island",
    "The Center",
    "Scorched Earth",
    "Ragnarok",
    "Aberration",
    "Extinction",
    "Valguero",
    "Genesis: Part 1",
    "Crystal Isles",
    "Genesis: Part 2",
    "Lost Island",
    "Fjordur",
    "Custom Maps"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              ARK <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Efsanevi dinozor macerası! ARK: Survival Evolved sunucunuzu kurun. 
              Tüm DLC haritaları, mod desteği ve optimize edilmiş performans.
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
              ARK <span className="text-green-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Dinozor dünyasında hayatta kalma mücadelesi için optimize edilmiş sunucular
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
                    <div className="text-4xl font-bold text-white mb-2">Fiyat Belirlenecek</div>
                    <div className="text-sm text-gray-400">Yakında açıklanacak</div>
                  </div>

                  {/* Player Count */}
                  <div className="bg-green-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-green-400">{plan.maxPlayers}</div>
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

      {/* Maps */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Haritalar</h2>
            <p className="text-xl text-gray-300">
              Tüm resmi haritalar ve DLC'ler dahil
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
    </div>
  );
};

export default Ark;