import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Server, Layers, Shield, Zap, Network } from "lucide-react";

const NestedServer = () => {
  const plans = [
    {
      name: "Nested Basic",
      description: "Küçük projeler için",
      price: "199",
      yearlyPrice: "1990",
      popular: false,
      specs: {
        vcpu: "2 vCPU",
        ram: "4 GB RAM",
        storage: "50 GB NVMe",
        bandwidth: "1 Gbit/s"
      },
      features: [
        "2 Nested vCPU",
        "4 GB DDR4 RAM",
        "50 GB NVMe Storage",
        "1 Gbit/s Bandwidth",
        "KVM Virtualization",
        "DDoS Koruması",
        "Root Access",
        "ISO Mount",
        "VNC Console",
        "7/24 E-posta Desteği",
        "Otomatik Yedekleme"
      ]
    },
    {
      name: "Nested Pro",
      description: "Gelişmiş uygulamalar için",
      price: "349",
      yearlyPrice: "3490",
      popular: true,
      specs: {
        vcpu: "4 vCPU",
        ram: "8 GB RAM", 
        storage: "100 GB NVMe",
        bandwidth: "1 Gbit/s"
      },
      features: [
        "4 Nested vCPU",
        "8 GB DDR4 RAM",
        "100 GB NVMe Storage",
        "1 Gbit/s Bandwidth",
        "Advanced KVM",
        "Premium DDoS Protection",
        "Full Root Access",
        "Custom ISO Support",
        "Hardware Console",
        "7/24 Canlı Destek",
        "Saatlik Yedekleme",
        "API Access",
        "Load Balancer Ready"
      ]
    },
    {
      name: "Nested Enterprise",
      description: "Kurumsal çözümler için",
      price: "599",
      yearlyPrice: "5990",
      popular: false,
      specs: {
        vcpu: "8 vCPU",
        ram: "16 GB RAM",
        storage: "200 GB NVMe",
        bandwidth: "10 Gbit/s"
      },
      features: [
        "8 Nested vCPU",
        "16 GB DDR4 RAM",
        "200 GB NVMe Storage",
        "10 Gbit/s Bandwidth",
        "Enterprise KVM",
        "Advanced DDoS Protection",
        "Full Administrative Access",
        "Custom Hypervisor Support",
        "IPMI Console Access",
        "7/24 VIP Destek",
        "Gerçek Zamanlı Yedekleme",
        "Priority API Access",
        "Dedicated Resources",
        "SLA Guarantee"
      ]
    }
  ];

  const features = [
    {
      icon: Layers,
      title: "Nested Virtualization",
      description: "Çoklu seviye sanallaştırma desteği"
    },
    {
      icon: Server,
      title: "Dedicated Resources",
      description: "Özel kaynak tahsisi"
    },
    {
      icon: Network,
      title: "High Performance",
      description: "Yüksek performans network"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Kurumsal güvenlik çözümleri"
    },
    {
      icon: Zap,
      title: "NVMe Storage",
      description: "Ultra hızlı NVMe diskler"
    }
  ];

  const useCases = [
    "Hypervisor Hosting",
    "Docker Containers",
    "Kubernetes Clusters",
    "VMware vSphere",
    "Proxmox VE",
    "OpenStack",
    "Development Environments",
    "Test Laboratories",
    "CI/CD Pipelines",
    "Microservices",
    "Cloud Native Apps",
    "DevOps Workflows"
  ];

  const technologies = [
    "KVM/QEMU",
    "VMware ESXi",
    "Proxmox VE",
    "XenServer",
    "Hyper-V",
    "Docker",
    "Kubernetes",
    "OpenStack",
    "CloudStack",
    "oVirt",
    "RHEV",
    "Nutanix"
  ];

  const operatingSystems = [
    "Ubuntu Server",
    "CentOS Stream",
    "Rocky Linux",
    "AlmaLinux",
    "Debian",
    "Red Hat Enterprise Linux",
    "SUSE Linux",
    "Windows Server 2019",
    "Windows Server 2022",
    "FreeBSD",
    "VMware ESXi",
    "Proxmox VE"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Nested <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Sunucu</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              İleri seviye sanallaştırma için nested virtualization destekli sunucular. 
              Hypervisor, container ve bulut native uygulamalar için optimize edilmiş çözümler.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-cyan-400 mx-auto" />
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
              Nested Server <span className="text-cyan-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              İleri seviye sanallaştırma için güçlü sunucu çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-cyan-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-1">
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
                      <span className="text-gray-400">vCPU:</span>
                      <span className="text-cyan-400">{plan.specs.vcpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">RAM:</span>
                      <span className="text-blue-400">{plan.specs.ram}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Storage:</span>
                      <span className="text-green-400">{plan.specs.storage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Network:</span>
                      <span className="text-purple-400">{plan.specs.bandwidth}</span>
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
                        ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white"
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

      {/* Use Cases */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Kullanım Alanları</h2>
            <p className="text-xl text-gray-300">
              Nested server çözümlerinin ideal kullanım senaryoları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-cyan-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                  {useCase}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Technologies */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Desteklenen Teknolojiler</h2>
            <p className="text-xl text-gray-300">
              Tüm popüler sanallaştırma ve container platformları
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {technologies.map((tech, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                  {tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Systems */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">İşletim Sistemleri</h2>
            <p className="text-xl text-gray-300">
              Geniş işletim sistemi desteği ve custom ISO yükleme
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {operatingSystems.map((os, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-center hover:border-green-500 transition-all duration-300 group">
                <div className="text-white font-medium group-hover:text-green-400 transition-colors">
                  {os}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Teknik Özellikler</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Virtualization",
                items: ["Nested Virtualization Support", "Hardware-Assisted Virtualization", "Intel VT-x / AMD-V", "IOMMU Support", "SR-IOV Ready"]
              },
              {
                title: "Performance",
                items: ["NVMe SSD Storage", "High-Frequency CPUs", "ECC Memory", "10Gbit Networking", "Low Latency"]
              },
              {
                title: "Management",
                items: ["Full Root Access", "IPMI Console", "API Management", "Custom ISO Mount", "Snapshot Support"]
              },
              {
                title: "Security",
                items: ["DDoS Protection", "Firewall Management", "VPN Support", "Isolated Networks", "Security Updates"]
              },
              {
                title: "Monitoring",
                items: ["Resource Monitoring", "Performance Analytics", "Alert System", "Usage Reports", "Health Checks"]
              },
              {
                title: "Support", 
                items: ["24/7 Technical Support", "Expert Consultation", "Migration Assistance", "Performance Tuning", "Emergency Response"]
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

export default NestedServer;