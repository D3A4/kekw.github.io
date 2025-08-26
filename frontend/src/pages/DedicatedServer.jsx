import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Server, Cpu, HardDrive, Wifi, Shield, Zap } from "lucide-react";

const DedicatedServer = () => {
  const plans = [
    {
      name: "DS-Entry",
      description: "Başlangıç seviye fiziksel sunucu",
      price: "899",
      yearlyPrice: "8990",
      popular: false,
      specs: {
        cpu: "Intel Xeon E3-1230v6",
        cores: "4 Cores / 8 Threads",
        ram: "16 GB DDR4 ECC",
        disk: "2x 1TB SATA HDD",
        bandwidth: "10 TB",
        ip: "1 IPv4"
      },
      features: [
        "Intel Xeon E3-1230v6",
        "4 Cores / 8 Threads",
        "16 GB DDR4 ECC RAM",
        "2x 1TB SATA HDD",
        "10 TB Bandwidth",
        "1 IPv4 Address",
        "IPMI Management",
        "Free OS Installation",
        "24/7 Monitoring",
        "Hardware Replacement",
        "24/7 Email Support"
      ]
    },
    {
      name: "DS-Performance",
      description: "Yüksek performans sunucu",
      price: "1299",
      yearlyPrice: "12990",
      popular: true,
      specs: {
        cpu: "Intel Xeon E5-2660v4",
        cores: "14 Cores / 28 Threads",
        ram: "32 GB DDR4 ECC",
        disk: "2x 500GB SSD NVMe",
        bandwidth: "20 TB",
        ip: "1 IPv4"
      },
      features: [
        "Intel Xeon E5-2660v4",
        "14 Cores / 28 Threads",
        "32 GB DDR4 ECC RAM",
        "2x 500GB SSD NVMe",
        "20 TB Bandwidth",
        "1 IPv4 Address",
        "IPMI Management",
        "Free OS Installation",
        "24/7 Monitoring",
        "Hardware Replacement",
        "24/7 Live Support",
        "DDoS Protection",
        "Backup Port",
        "KVM Console"
      ]
    },
    {
      name: "DS-Enterprise",
      description: "Kurumsal seviye sunucu",
      price: "1899",
      yearlyPrice: "18990",
      popular: false,
      specs: {
        cpu: "2x Intel Xeon Gold 6238R",
        cores: "56 Cores / 112 Threads",
        ram: "128 GB DDR4 ECC",
        disk: "4x 1TB SSD NVMe",
        bandwidth: "50 TB",
        ip: "2 IPv4"
      },
      features: [
        "2x Intel Xeon Gold 6238R",
        "56 Cores / 112 Threads",
        "128 GB DDR4 ECC RAM",
        "4x 1TB SSD NVMe RAID",
        "50 TB Bandwidth",
        "2 IPv4 Address",
        "IPMI Management",
        "Free OS Installation",
        "24/7 Monitoring",
        "Hardware Replacement",
        "24/7 Priority Support",
        "Advanced DDoS Protection",
        "Backup Port",
        "KVM Console",
        "Private Network",
        "Dedicated Support Manager"
      ]
    },
    {
      name: "DS-Ultimate",
      description: "Maksimum performans",
      price: "2999",
      yearlyPrice: "29990",
      popular: false,
      specs: {
        cpu: "2x Intel Xeon Platinum 8380",
        cores: "80 Cores / 160 Threads",
        ram: "256 GB DDR4 ECC",
        disk: "8x 2TB SSD NVMe",
        bandwidth: "100 TB",
        ip: "4 IPv4"
      },
      features: [
        "2x Intel Xeon Platinum 8380",
        "80 Cores / 160 Threads",
        "256 GB DDR4 ECC RAM",
        "8x 2TB SSD NVMe RAID",
        "100 TB Bandwidth",
        "4 IPv4 Address",
        "IPMI Management",
        "Free OS Installation",
        "24/7 Monitoring",
        "Hardware Replacement",
        "24/7 VIP Support",
        "Enterprise DDoS Protection",
        "Backup Port",
        "KVM Console",
        "Private Network",
        "Dedicated Support Manager",
        "Custom Hardware Config",
        "SLA 99.99%"
      ]
    }
  ];

  const features = [
    {
      icon: Server,
      title: "Fiziksel Sunucu",
      description: "Tamamen size özel donanım"
    },
    {
      icon: Cpu,
      title: "Intel Xeon",
      description: "Kurumsal seviye işlemciler"
    },
    {
      icon: HardDrive,
      title: "Enterprise SSD",
      description: "Yüksek performanslı NVMe diskler"
    },
    {
      icon: Wifi,
      title: "Premium Network",
      description: "Tier-1 network providers"
    },
    {
      icon: Shield,
      title: "DDoS Koruması",
      description: "Gelişmiş DDoS saldırı koruması"
    },
    {
      icon: Zap,
      title: "IPMI Yönetim",
      description: "Uzaktan donanım yönetimi"
    }
  ];

  const datacenters = [
    { name: "İstanbul", flag: "🇹🇷", ping: "< 5ms" },
    { name: "Amsterdam", flag: "🇳🇱", ping: "< 50ms" },
    { name: "Frankfurt", flag: "🇩🇪", ping: "< 45ms" },
    { name: "London", flag: "🇬🇧", ping: "< 60ms" }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Fiziksel <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Sunucu</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Maksimum performans için tamamen size özel fiziksel sunucular. 
              Intel Xeon işlemciler, ECC RAM ve enterprise SSD disklerle güçlü altyapı.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-purple-400 mx-auto" />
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
              Fiziksel Sunucu <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              İhtiyacınıza göre özelleştirilebilir donanım konfigürasyonları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-purple-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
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

                  {/* Specs Overview */}
                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="text-purple-400 font-medium">{plan.specs.cpu}</div>
                    <div className="text-blue-400">{plan.specs.cores}</div>
                    <div className="text-green-400">{plan.specs.ram}</div>
                    <div className="text-yellow-400">{plan.specs.disk}</div>
                    <div className="text-cyan-400">{plan.specs.bandwidth} Transfer</div>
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
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    Sipariş Ver
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Özel donanım konfigürasyonları için teklif alın
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Custom Teklif Al
            </Button>
          </div>
        </div>
      </section>

      {/* Data Centers */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Veri Merkezleri</h2>
            <p className="text-xl text-gray-300">
              Stratejik konumlarda bulunan tier-3 veri merkezleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {datacenters.map((dc, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-all duration-300 group">
                <div className="text-4xl mb-4">{dc.flag}</div>
                <h3 className="text-white font-medium mb-2 group-hover:text-purple-400 transition-colors">
                  {dc.name}
                </h3>
                <div className="text-green-400 text-sm">Ping: {dc.ping}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Specs */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Donanım Özellikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "İşlemciler",
                items: ["Intel Xeon E3/E5/Gold/Platinum", "High-Performance Cores", "Turbo Boost Technology", "ECC Memory Support", "AVX-512 Instructions"]
              },
              {
                title: "Bellek",
                items: ["DDR4 ECC Registered", "Error Correction", "High Bandwidth", "Low Latency", "Up to 1TB Capacity"]
              },
              {
                title: "Depolama",
                items: ["Enterprise SSD NVMe", "SATA SSD Options", "Hardware RAID", "Hot-Swap Drives", "Up to 32TB Storage"]
              },
              {
                title: "Ağ",
                items: ["1Gbps Network Port", "10Gbps Upgrade Option", "Redundant Connections", "Premium Bandwidth", "DDoS Protection"]
              },
              {
                title: "Yönetim",
                items: ["IPMI 2.0 Interface", "Remote Power Control", "Console Redirection", "Virtual Media", "Hardware Monitoring"]
              },
              {
                title: "Güvenilirlik",
                items: ["Redundant Power Supply", "ECC Memory", "RAID Controllers", "24/7 Monitoring", "99.9% SLA"]
              }
            ].map((spec, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">{spec.title}</h3>
                <ul className="space-y-2">
                  {spec.items.map((item, itemIdx) => (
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

export default DedicatedServer;