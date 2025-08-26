import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Zap, Cpu, HardDrive, Gauge, TrendingUp } from "lucide-react";

const PerformanceServer = () => {
  const plans = [
    {
      name: "Performance Basic",
      description: "Yüksek performans başlangıç",
      price: "599",
      yearlyPrice: "5990",
      popular: false,
      specs: {
        cpu: "Intel Xeon Gold 6248R",
        cores: "24 Cores / 48 Threads",
        ram: "64 GB DDR4-3200",
        disk: "2x 1TB NVMe SSD RAID1",
        network: "10Gbps",
        benchmark: "850,000"
      },
      features: [
        "Intel Xeon Gold 6248R",
        "24 Cores / 48 Threads @ 3.0GHz",
        "64 GB DDR4-3200 ECC",
        "2x 1TB NVMe SSD RAID1",
        "10Gbps Network Port",
        "Premium Bandwidth",
        "Advanced Cooling",
        "IPMI Management",
        "24/7 Monitoring",
        "Priority Support",
        "DDoS Protection"
      ]
    },
    {
      name: "Performance Pro",
      description: "Maksimum performans",
      price: "999",
      yearlyPrice: "9990",
      popular: true,
      specs: {
        cpu: "Intel Xeon Platinum 8358",
        cores: "32 Cores / 64 Threads",
        ram: "128 GB DDR4-3200",
        disk: "4x 2TB NVMe SSD RAID10",
        network: "25Gbps",
        benchmark: "1,200,000"
      },
      features: [
        "Intel Xeon Platinum 8358",
        "32 Cores / 64 Threads @ 2.6GHz",
        "128 GB DDR4-3200 ECC",
        "4x 2TB NVMe SSD RAID10",
        "25Gbps Network Port",
        "Premium Bandwidth",
        "Liquid Cooling System",
        "IPMI Management",
        "24/7 Monitoring",
        "VIP Support",
        "Advanced DDoS Protection",
        "Performance Guarantee",
        "Custom Tuning"
      ]
    },
    {
      name: "Performance Max",
      description: "Ultimate performans",
      price: "1599",
      yearlyPrice: "15990",
      popular: false,
      specs: {
        cpu: "2x Intel Xeon Platinum 8380",
        cores: "80 Cores / 160 Threads",
        ram: "256 GB DDR4-3200",
        disk: "8x 4TB NVMe SSD RAID10",
        network: "100Gbps",
        benchmark: "2,500,000"
      },
      features: [
        "2x Intel Xeon Platinum 8380",
        "80 Cores / 160 Threads @ 2.3GHz",
        "256 GB DDR4-3200 ECC",
        "8x 4TB NVMe SSD RAID10",
        "100Gbps Network Port",
        "Unlimited Premium Bandwidth",
        "Advanced Liquid Cooling",
        "Dual IPMI Management",
        "24/7 Monitoring",
        "Dedicated Support Engineer",
        "Enterprise DDoS Protection",
        "Performance SLA 99.99%",
        "Custom Hardware Config",
        "24/7 Performance Tuning"
      ]
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "Extreme Performance",
      description: "En son nesil işlemciler ve bellek"
    },
    {
      icon: Cpu,
      title: "High-End CPUs",
      description: "Intel Xeon Gold/Platinum serisi"
    },
    {
      icon: HardDrive,
      title: "NVMe SSD RAID",
      description: "Ultra hızlı NVMe diskler RAID yapılandırma"
    },
    {
      icon: Gauge,
      title: "Optimized Systems",
      description: "Performans için özel optimize edilmiş"
    },
    {
      icon: TrendingUp,
      title: "Benchmark Tested",
      description: "Performans testleri ile doğrulanmış"
    }
  ];

  const useCases = [
    {
      title: "Yüksek Trafikli Web Siteleri",
      description: "Milyonlarca kullanıcıya hizmet veren web uygulamaları",
      benchmarks: ["1M+ concurrent users", "< 50ms response time", "99.99% uptime"]
    },
    {
      title: "Veri Analizi ve ML",
      description: "Büyük veri işleme ve makine öğrenmesi uygulamaları",
      benchmarks: ["GPU acceleration", "High memory bandwidth", "Parallel processing"]
    },
    {
      title: "Oyun Sunucuları",
      description: "Yüksek performanslı multiplayer oyun hosting",
      benchmarks: ["< 10ms latency", "High tick rate", "Anti-DDoS protection"]
    },
    {
      title: "Fintech Uygulamaları",
      description: "Yüksek güvenlik ve hız gerektiren finansal uygulamalar",
      benchmarks: ["Ultra-low latency", "Hardware security", "Compliance ready"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Performance <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Extreme performans için tasarlanmış sunucular. En son nesil Intel Xeon Platinum 
              işlemciler, DDR4-3200 bellek ve NVMe SSD RAID ile maksimum hız.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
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
              Performance <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              En yüksek performans için özel olarak tasarlanmış sunucu konfigürasyonları
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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

                  {/* Performance Specs */}
                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="text-purple-400 font-medium">{plan.specs.cpu}</div>
                    <div className="text-blue-400">{plan.specs.cores}</div>
                    <div className="text-green-400">{plan.specs.ram}</div>
                    <div className="text-yellow-400">{plan.specs.disk}</div>
                    <div className="text-cyan-400">{plan.specs.network} Network</div>
                    <div className="text-orange-400">Benchmark: {plan.specs.benchmark}</div>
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
              Custom performans optimizasyonları mevcut
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Performance Consulting
            </Button>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Kullanım Alanları</h2>
            <p className="text-xl text-gray-300">
              Performance Server'ların ideal olduğu senaryolar
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-8 hover:border-gray-600 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-4">{useCase.title}</h3>
                <p className="text-gray-300 mb-6">{useCase.description}</p>
                <div className="space-y-2">
                  {useCase.benchmarks.map((benchmark, benchIdx) => (
                    <div key={benchIdx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></div>
                      <span className="text-gray-300">{benchmark}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Performans Metrikleri</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "CPU Performance", 
                value: "2.5M+", 
                unit: "PassMark Score",
                description: "Industry-leading CPU benchmark scores"
              },
              { 
                title: "Memory Speed", 
                value: "200+", 
                unit: "GB/s",
                description: "Ultra-high memory bandwidth"
              },
              { 
                title: "Storage Speed", 
                value: "7000+", 
                unit: "MB/s",
                description: "NVMe SSD sequential read speed"
              },
              { 
                title: "Network Speed", 
                value: "100", 
                unit: "Gbps",
                description: "Maximum network throughput"
              }
            ].map((metric, idx) => (
              <div key={idx} className="text-center bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <div className="text-4xl font-bold text-purple-400 mb-2">{metric.value}</div>
                <div className="text-lg font-semibold text-white mb-2">{metric.unit}</div>
                <div className="text-sm text-gray-400">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Teknik Özellikler</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "İşlemci Teknolojisi",
                items: ["Intel Xeon Gold/Platinum", "3rd Gen Intel Xeon Scalable", "Intel Turbo Boost 2.0", "Intel Hyper-Threading", "Advanced Vector Extensions"]
              },
              {
                title: "Bellek ve Depolama",
                items: ["DDR4-3200 ECC Registered", "8-Channel Memory", "NVMe SSD Gen4", "Hardware RAID 0/1/10", "Up to 32TB NVMe Storage"]
              },
              {
                title: "Ağ ve Bağlantı",
                items: ["10/25/100 Gbps Ethernet", "RDMA over Converged Ethernet", "SR-IOV Support", "Multiple Network Ports", "Premium Tier-1 Bandwidth"]
              },
              {
                title: "Güvenilirlik",
                items: ["ECC Memory Protection", "Redundant Power Supplies", "Hot-Swappable Components", "Advanced Thermal Management", "99.99% SLA Guarantee"]
              },
              {
                title: "Yönetim ve Monitoring",
                items: ["Intel IPMI 2.0", "Remote Management", "Performance Monitoring", "Predictive Analytics", "Automated Alerts"]
              },
              {
                title: "Optimizasyon",
                items: ["BIOS Performance Tuning", "OS-Level Optimization", "Application Tuning", "Cache Optimization", "Network Stack Tuning"]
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

export default PerformanceServer;