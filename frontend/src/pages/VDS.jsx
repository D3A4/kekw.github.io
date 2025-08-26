import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Server, Cpu, HardDrive, Wifi, Shield } from "lucide-react";

const VDS = () => {
  const plans = [
    {
      name: "VDS Başlangıç",
      description: "Küçük projeler için",
      price: "99",
      yearlyPrice: "990",
      popular: false,
      specs: {
        cpu: "1 vCPU Core",
        ram: "2 GB RAM",
        disk: "50 GB SSD",
        bandwidth: "1 TB",
        ip: "1 IPv4"
      },
      features: [
        "1 vCPU Core",
        "2 GB RAM",
        "50 GB SSD Disk",
        "1 TB Bandwidth",
        "1 IPv4 Adres",
        "Root Erişimi",
        "Ubuntu/CentOS",
        "KVM Sanallaştırma",
        "7/24 Monitoring",
        "Snapshot Backup",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "VDS Profesyonel",
      description: "Orta ölçekli projeler",
      price: "199",
      yearlyPrice: "1990",
      popular: true,
      specs: {
        cpu: "2 vCPU Core",
        ram: "4 GB RAM",
        disk: "100 GB SSD",
        bandwidth: "2 TB",
        ip: "1 IPv4"
      },
      features: [
        "2 vCPU Core",
        "4 GB RAM",
        "100 GB SSD Disk",
        "2 TB Bandwidth",
        "1 IPv4 Adres",
        "Root Erişimi",
        "Ubuntu/CentOS/Windows",
        "KVM Sanallaştırma",
        "7/24 Monitoring",
        "Snapshot Backup",
        "7/24 Canlı Destek",
        "DDoS Koruması",
        "Control Panel"
      ]
    },
    {
      name: "VDS İş",
      description: "Yüksek performans",
      price: "399",
      yearlyPrice: "3990",
      popular: false,
      specs: {
        cpu: "4 vCPU Core",
        ram: "8 GB RAM",
        disk: "200 GB SSD",
        bandwidth: "5 TB",
        ip: "1 IPv4"
      },
      features: [
        "4 vCPU Core",
        "8 GB RAM",
        "200 GB SSD Disk",
        "5 TB Bandwidth",
        "1 IPv4 Adres",
        "Root Erişimi",
        "Ubuntu/CentOS/Windows",
        "KVM Sanallaştırma",
        "7/24 Monitoring",
        "Snapshot Backup",
        "7/24 Öncelikli Destek",
        "DDoS Koruması",
        "Control Panel",
        "Load Balancer",
        "Private Network"
      ]
    },
    {
      name: "VDS Enterprise",
      description: "Kurumsal çözümler",
      price: "599",
      yearlyPrice: "5990",
      popular: false,
      specs: {
        cpu: "8 vCPU Core",
        ram: "16 GB RAM",
        disk: "400 GB SSD",
        bandwidth: "10 TB",
        ip: "2 IPv4"
      },
      features: [
        "8 vCPU Core",
        "16 GB RAM",
        "400 GB SSD Disk",
        "10 TB Bandwidth",
        "2 IPv4 Adres",
        "Root Erişimi",
        "Ubuntu/CentOS/Windows",
        "KVM Sanallaştırma",
        "7/24 Monitoring",
        "Hourly Backup",
        "7/24 VIP Destek",
        "Advanced DDoS",
        "Custom Control Panel",
        "Load Balancer",
        "Private Network",
        "Dedicated Support"
      ]
    }
  ];

  const features = [
    {
      icon: Server,
      title: "KVM Sanallaştırma",
      description: "Tam performans için KVM teknolojisi"
    },
    {
      icon: Cpu,
      title: "Dedicated Resources",
      description: "Paylaşılmayan özel kaynaklar"
    },
    {
      icon: HardDrive,
      title: "SSD Diskler",
      description: "Yüksek hızlı SSD disk depolama"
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
    }
  ];

  const operatingSystems = [
    { name: "Ubuntu 22.04 LTS", logo: "🐧" },
    { name: "Ubuntu 20.04 LTS", logo: "🐧" },
    { name: "CentOS 8", logo: "🔴" },
    { name: "CentOS 7", logo: "🔴" },
    { name: "Debian 11", logo: "🌀" },
    { name: "Windows Server 2022", logo: "🪟" },
    { name: "Windows Server 2019", logo: "🪟" },
    { name: "FreeBSD 13", logo: "👹" }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Virtual <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tam kontrol, yüksek performans! KVM sanallaştırma teknolojisi ile 
              güçlü VDS sunucular. Root erişimi ve özel kaynaklar ile projelerinizi geliştirin.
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
              VDS <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              İhtiyacınıza göre ölçeklenebilir sanal sunucu çözümleri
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
                    <div className="flex justify-between">
                      <span className="text-gray-400">CPU:</span>
                      <span className="text-purple-400">{plan.specs.cpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">RAM:</span>
                      <span className="text-blue-400">{plan.specs.ram}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Disk:</span>
                      <span className="text-green-400">{plan.specs.disk}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Transfer:</span>
                      <span className="text-yellow-400">{plan.specs.bandwidth}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="text-gray-300 flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                        {feature}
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
              Özel ihtiyaçlarınız için custom konfigürasyonlar
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Özel Teklif Al
            </Button>
          </div>
        </div>
      </section>

      {/* Operating Systems */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">İşletim Sistemleri</h2>
            <p className="text-xl text-gray-300">
              Favori işletim sisteminizi tek tıkla yükleyin
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operatingSystems.map((os, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-all duration-300 group">
                <div className="text-4xl mb-4">{os.logo}</div>
                <h3 className="text-white font-medium group-hover:text-purple-400 transition-colors">
                  {os.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Teknik Özellikler</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Donanım",
                items: ["Intel Xeon Processors", "DDR4 ECC RAM", "Enterprise SSD", "Redundant Power", "1Gbps Network"]
              },
              {
                title: "Sanallaştırma",
                items: ["KVM Hypervisor", "Full Virtualization", "Dedicated Resources", "Custom Kernels", "Live Migration"]
              },
              {
                title: "Ağ",
                items: ["Tier-1 Providers", "Premium Bandwidth", "DDoS Protection", "IPv4 & IPv6", "Private Network"]
              },
              {
                title: "Güvenlik",
                items: ["Firewall Management", "DDoS Mitigation", "Security Updates", "Monitoring", "Backup Services"]
              },
              {
                title: "Yönetim",
                items: ["Control Panel", "API Access", "Console Access", "Reboot/Reinstall", "Resource Monitoring"]
              },
              {
                title: "Destek",
                items: ["24/7 Technical Support", "Migration Help", "Setup Assistance", "Monitoring Alerts", "Knowledge Base"]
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

export default VDS;