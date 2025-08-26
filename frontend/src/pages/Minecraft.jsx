import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Gamepad2, Users, Server, Shield, Zap } from "lucide-react";

const Minecraft = () => {
  const plans = [
    {
      name: "Minecraft Başlangıç",
      description: "Küçük arkadaş grupları için",
      price: "49",
      yearlyPrice: "490",
      maxPlayers: "10",
      popular: false,
      specs: {
        ram: "2 GB RAM",
        cpu: "1 vCPU",
        storage: "10 GB SSD",
        slots: "10 Slot"
      },
      features: [
        "2 GB RAM",
        "1 vCPU Core",
        "10 GB SSD Storage",
        "10 Player Slot",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "Control Panel",
        "Plugin Desteği",
        "7/24 E-posta Desteği",
        "Ücretsiz Alt Domain"
      ]
    },
    {
      name: "Minecraft Profesyonel",
      description: "Orta boyutlu sunucular için",
      price: "99",
      yearlyPrice: "990",
      maxPlayers: "25",
      popular: true,
      specs: {
        ram: "4 GB RAM",
        cpu: "2 vCPU",
        storage: "25 GB SSD",
        slots: "25 Slot"
      },
      features: [
        "4 GB RAM",
        "2 vCPU Core",
        "25 GB SSD Storage",
        "25 Player Slot",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "Advanced Control Panel",
        "Plugin Desteği",
        "Mod Desteği",
        "7/24 Canlı Destek",
        "Ücretsiz Alt Domain",
        "MySQL Veritabanı"
      ]
    },
    {
      name: "Minecraft İş",
      description: "Büyük topluluklar için",
      price: "199",
      yearlyPrice: "1990",
      maxPlayers: "50",
      popular: false,
      specs: {
        ram: "8 GB RAM",
        cpu: "4 vCPU",
        storage: "50 GB SSD",
        slots: "50 Slot"
      },
      features: [
        "8 GB RAM",
        "4 vCPU Core",
        "50 GB SSD Storage",
        "50 Player Slot",
        "Premium DDoS Koruması",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Plugin Desteği",
        "Mod Desteği",
        "7/24 Öncelikli Destek",
        "Özel Domain",
        "MySQL Veritabanı",
        "FTP Erişimi",
        "Custom JAR Support"
      ]
    },
    {
      name: "Minecraft Network",
      description: "Network sunucuları için",
      price: "399",
      yearlyPrice: "3990",
      maxPlayers: "100+",
      popular: false,
      specs: {
        ram: "16 GB RAM",
        cpu: "8 vCPU",
        storage: "100 GB SSD",
        slots: "100+ Slot"
      },
      features: [
        "16 GB RAM",
        "8 vCPU Core",
        "100 GB SSD Storage",
        "100+ Player Slot",
        "Enterprise DDoS Koruması",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Plugin Desteği",
        "Proxy Support (BungeeCord)",
        "7/24 VIP Destek",
        "Özel Domain",
        "Multiple MySQL DB",
        "Full FTP/SFTP Erişimi",
        "Custom JAR Support",
        "Load Balancer",
        "Dedicated IP"
      ]
    }
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "Minecraft Optimized",
      description: "Minecraft için özel optimize edilmiş sunucular"
    },
    {
      icon: Users,
      title: "Multi-Player Support",
      description: "Hundreds of concurrent players"
    },
    {
      icon: Server,
      title: "Latest Versions",
      description: "Java & Bedrock edition support"
    },
    {
      icon: Shield,
      title: "DDoS Protection",
      description: "Advanced gaming DDoS protection"
    },
    {
      icon: Zap,
      title: "Instant Setup",
      description: "Server ready in minutes"
    }
  ];

  const supportedVersions = [
    "1.20.x (Latest)",
    "1.19.x",
    "1.18.x",
    "1.17.x",
    "1.16.x",
    "1.15.x",
    "1.14.x",
    "1.13.x",
    "1.12.x",
    "1.11.x",
    "1.10.x",
    "1.9.x",
    "1.8.x (PvP)",
    "Forge Modded",
    "Fabric Modded",
    "Paper/Spigot",
    "PurPur",
    "Bedrock Edition"
  ];

  const plugins = [
    "EssentialsX",
    "WorldEdit",
    "WorldGuard",
    "Vault",
    "LuckPerms",
    "GriefPrevention",
    "McMMO",
    "Citizens",
    "ChestShop",
    "Dynmap",
    "PlaceholderAPI",
    "ProtocolLib",
    "Multiverse",
    "Jobs Reborn",
    "AuctionHouse",
    "ClearLag"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Minecraft <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Sunucu</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Arkadaşlarınızla eğlenceli Minecraft maceralarına çıkın! 
              DDoS koruması, otomatik yedekleme ve 7/24 destek ile güvenilir oyun deneyimi.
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
              Minecraft <span className="text-green-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Oyuncu sayınıza göre ölçeklenebilir Minecraft hosting çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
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
                    Sunucu Kur
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Daha fazla oyuncu slotu mu gerekiyor? Custom planlar mevcut!
            </p>
            <Button variant="outline" className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white">
              Özel Plan Al
            </Button>
          </div>
        </div>
      </section>

      {/* Supported Versions */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Versiyonlar</h2>
            <p className="text-xl text-gray-300">
              Tüm popüler Minecraft versiyonları ve modlar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {supportedVersions.map((version, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-green-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-green-400 transition-colors">
                  {version}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Plugins */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Popüler Pluginler</h2>
            <p className="text-xl text-gray-300">
              Tek tıkla kurulum yapabileceğiniz en popüler Minecraft pluginleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {plugins.map((plugin, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                  {plugin}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Aradığınız plugin yok mu? 1000+ plugin seçeneğimiz var!
            </p>
            <Button variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white">
              Plugin Kütüphanesi
            </Button>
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
                title: "Performance Optimization",
                items: ["Paper/Spigot Engine", "RAM Optimization", "Lag-Free Performance", "Smart Resource Management", "TPS Monitoring"]
              },
              {
                title: "Security & Protection",
                items: ["DDoS Protection", "Anti-Cheat System", "Grief Protection", "Player Whitelist", "Secure Backups"]
              },
              {
                title: "Management Tools",
                items: ["Web Control Panel", "File Manager", "Plugin Manager", "Console Access", "Real-time Monitoring"]
              },
              {
                title: "Customization",
                items: ["Custom Server.properties", "World Upload", "Resource Pack Support", "Custom Plugins", "Mod Support"]
              },
              {
                title: "Networking",
                items: ["Global Server Network", "Low Latency", "99.9% Uptime", "Premium Bandwidth", "Turkish Data Centers"]
              },
              {
                title: "Support",
                items: ["24/7 Turkish Support", "Setup Assistance", "Migration Help", "Performance Tuning", "Community Forums"]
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

export default Minecraft;