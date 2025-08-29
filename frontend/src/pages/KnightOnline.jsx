import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Sword, Users, Shield, Zap, Crown } from "lucide-react";

const KnightOnline = () => {
  const plans = [
    {
      name: "Knight Başlangıç",
      description: "Küçük sunucular için",
      price: "119",
      yearlyPrice: "1190",
      maxPlayers: "300",
      popular: false,
      specs: {
        ram: "4 GB RAM",
        cpu: "4 vCPU",
        storage: "30 GB SSD",
        slots: "300 Slot"
      },
      features: [
        "4 GB RAM",
        "4 vCPU Cores",
        "30 GB SSD Storage",
        "300 Player Slots",
        "DDoS Koruması",
        "Otomatik Yedekleme",
        "KO Control Panel",
        "Premium Zone",
        "Event System",
        "7/24 E-posta Desteği",
        "Anti-Cheat System"
      ]
    },
    {
      name: "Knight Profesyonel",
      description: "Orta büyüklükteki sunucular",
      price: "219",
      yearlyPrice: "2190",
      maxPlayers: "500",
      popular: true,
      specs: {
        ram: "8 GB RAM",
        cpu: "6 vCPU",
        storage: "60 GB SSD",
        slots: "500 Slot"
      },
      features: [
        "8 GB RAM",
        "6 vCPU Cores",
        "60 GB SSD Storage",
        "500 Player Slots",
        "Advanced DDoS Protection",
        "Saatlik Yedekleme",
        "Premium Control Panel",
        "Premium Zone",
        "Advanced Event System",
        "7/24 Canlı Destek",
        "Custom Features",
        "Web Panel",
        "Player Statistics",
        "Guild System"
      ]
    },
    {
      name: "Knight Enterprise",
      description: "Büyük topluluklar için",
      price: "399",
      yearlyPrice: "3990",
      maxPlayers: "1000+",
      popular: false,
      specs: {
        ram: "16 GB RAM",
        cpu: "12 vCPU",
        storage: "120 GB SSD",
        slots: "1000+ Slot"
      },
      features: [
        "16 GB RAM",
        "12 vCPU Cores",
        "120 GB SSD Storage",
        "1000+ Player Slots",
        "Enterprise DDoS Protection",
        "Gerçek Zamanlı Yedekleme",
        "White-Label Panel",
        "Premium Zone",
        "Multi-Server Support",
        "7/24 VIP Destek",
        "Custom Development",
        "Full Admin Access",
        "Load Balancing",
        "Priority Support",
        "Advanced Analytics"
      ]
    }
  ];

  const features = [
    {
      icon: Sword,
      title: "Knight Online",
      description: "KO için özel optimize edilmiş sunucular"
    },
    {
      icon: Users,
      title: "Mass PvP",
      description: "Binlerce oyuncu desteği"
    },
    {
      icon: Crown,
      title: "Nation War",
      description: "Epic millet savaşları"
    },
    {
      icon: Shield,
      title: "Anti-Cheat",
      description: "Gelişmiş hile koruma sistemi"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Yüksek performans ve stabilite"
    }
  ];

  const classes = [
    "Warrior (Savaşçı)",
    "Rogue (Hırsız)",
    "Priest (Rahip)",
    "Mage (Büyücü)",
    "Berserker",
    "Hunter (Avcı)",
    "Shadow Knight",
    "Blade Master",
    "Kunoichi",
    "Dark Knight"
  ];

  const features_ko = [
    "Premium Zone",
    "Chaos Dungeon",
    "Ronark Land",
    "Eslant",
    "Moradon",
    "El Morad Castle",
    "Karus Castle",
    "Bifrost Bridge",
    "Nation War",
    "Castle Siege War",
    "Lunar War",
    "Juraid Mountain",
    "Forgotten Temple",
    "Border Defense War",
    "Bowl Event"
  ];

  const items = [
    "Rogue Weapons",
    "Warrior Weapons", 
    "Priest Items",
    "Mage Staff",
    "Unique Items",
    "Premium Items",
    "Shell Items",
    "Accessory Items",
    "Gem Items",
    "Scrolls & Potions",
    "Mount Items",
    "Costume Items",
    "King Items",
    "Chaos Items",
    "Event Items"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Knight Online <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Efsanevi Knight Online sunucunuzu oluşturun! Nation War, Premium Zone, 
              Castle Siege ve daha fazlası için optimize edilmiş hosting çözümleri.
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
              Knight Online <span className="text-blue-400">Hosting Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Epic maceraların başladığı yer - güçlü KO sunucu çözümleri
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
                    <span className="text-4xl font-bold text-white">₺{plan.price}</span>
                    <span className="text-gray-400">/ay</span>
                  </div>

                  {/* Player Count */}
                  <div className="bg-blue-600/20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold text-blue-400">{plan.maxPlayers}</div>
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

      {/* Character Classes */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Karakter Sınıfları</h2>
            <p className="text-xl text-gray-300">
              Tüm Knight Online karakter sınıfları tam destek
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {classes.map((cls, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                  {cls}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Features */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Oyun Özellikleri</h2>
            <p className="text-xl text-gray-300">
              Knight Online'ın tüm efsanevi özellikleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {features_ko.map((feature, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-purple-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-purple-400 transition-colors text-sm">
                  {feature}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Items & Equipment */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Item Sistemleri</h2>
            <p className="text-xl text-gray-300">
              Tam item desteği ve custom eşya sistemleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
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
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Sunucu Özellikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Game Systems",
                items: ["Nation War System", "Castle Siege Wars", "Premium Zone", "Chaos Dungeon", "Event Management"]
              },
              {
                title: "Performance",
                items: ["High Player Capacity", "Optimized Database", "Memory Management", "Network Optimization", "Lag-Free Experience"]
              },
              {
                title: "Security",
                items: ["Advanced Anti-Cheat", "DDoS Protection", "Player Verification", "Admin Tools", "Exploit Protection"]
              },
              {
                title: "Administration",
                items: ["Web Control Panel", "Player Management", "Item Management", "Event Control", "Statistics Panel"]
              },
              {
                title: "Customization",
                items: ["Custom Items", "Custom Events", "Rate Configuration", "Drop Settings", "Experience Rates"]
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

export default KnightOnline;