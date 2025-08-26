import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Server, Layers, Network, Shield, Zap } from "lucide-react";

const NestedServer = () => {
  const plans = [
    {
      name: "Nested Basic",
      description: "Temel nested sanallaştırma",
      price: "0",
      yearlyPrice: "0",
      popular: false,
      specs: {
        cpu: "4 vCPU Cores",
        ram: "8 GB RAM",
        disk: "100 GB SSD",
        nested: "Level 2 Nesting",
        bandwidth: "2 TB"
      },
      features: [
        "4 vCPU Cores",
        "8 GB RAM",
        "100 GB SSD Storage",
        "Level 2 Nesting Support",
        "2 TB Bandwidth",
        "KVM Hypervisor",
        "Nested VM Support",
        "Virtual Network",
        "Root Access",
        "24/7 Monitoring",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "Nested Professional",
      description: "Gelişmiş nested ortamları",
      price: "0",
      yearlyPrice: "0",
      popular: true,
      specs: {
        cpu: "8 vCPU Cores",
        ram: "16 GB RAM",
        disk: "200 GB SSD",
        nested: "Level 3 Nesting",
        bandwidth: "5 TB"
      },
      features: [
        "8 vCPU Cores",
        "16 GB RAM",
        "200 GB SSD Storage",
        "Level 3 Nesting Support",
        "5 TB Bandwidth",
        "KVM/VMware Support",
        "Multiple VM Layers",
        "Advanced Networking",
        "Root Access",
        "24/7 Monitoring",
        "7/24 Canlı Destek",
        "VM Template Library",
        "Snapshot Support"
      ]
    },
    {
      name: "Nested Enterprise",
      description: "Kurumsal nested çözümler",
      price: "0",
      yearlyPrice: "0",
      popular: false,
      specs: {
        cpu: "16 vCPU Cores",
        ram: "32 GB RAM",
        disk: "500 GB SSD",
        nested: "Unlimited Nesting",
        bandwidth: "10 TB"
      },
      features: [
        "16 vCPU Cores",
        "32 GB RAM",
        "500 GB SSD Storage",
        "Unlimited Nesting Levels",
        "10 TB Bandwidth",
        "Multi-Hypervisor Support",
        "Complex VM Networks",
        "Advanced Networking",
        "Full Root Access",
        "24/7 Priority Monitoring",
        "7/24 VIP Destek",
        "Custom VM Templates",
        "Advanced Snapshots",
        "Backup & Recovery",
        "Performance Analytics"
      ]
    }
  ];

  const features = [
    {
      icon: Layers,
      title: "Multi-Level Nesting",
      description: "VM içinde VM çalıştırma desteği"
    },
    {
      icon: Server,
      title: "Hypervisor Support",
      description: "KVM, VMware, Hyper-V desteği"
    },
    {
      icon: Network,
      title: "Virtual Networks",
      description: "Karmaşık ağ topolojileri"
    },
    {
      icon: Shield,
      title: "Isolated Environment",
      description: "Güvenli izole edilmiş ortamlar"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Nested VM'ler için optimize edilmiş"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Nested <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sanal makine içinde sanal makine! Gelişmiş nested sanallaştırma teknolojisi ile 
              karmaşık test ortamları ve eğitim laboratuvarları kurun.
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
              Nested Server <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Gelişmiş sanallaştırma ihtiyaçlarınız için özel nested server çözümleri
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
                    <div className="text-4xl font-bold text-white mb-2">Fiyat Belirlenecek</div>
                    <div className="text-sm text-gray-400">Yakında açıklanacak</div>
                  </div>

                  {/* Specs Overview */}
                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="text-purple-400 font-medium">{plan.specs.cpu}</div>
                    <div className="text-blue-400">{plan.specs.ram}</div>
                    <div className="text-green-400">{plan.specs.disk}</div>
                    <div className="text-yellow-400">{plan.specs.nested}</div>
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
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Eğitim ve Laboratuvar",
                description: "Siber güvenlik eğitimleri ve IT laboratuvarları için ideal",
                features: ["Malware Analysis", "Penetration Testing", "Network Security Training", "Isolated Test Environments"]
              },
              {
                title: "Geliştirme ve Test",
                description: "Karmaşık uygulama testleri ve geliştirme ortamları",
                features: ["Multi-tier Applications", "Container Orchestration", "CI/CD Pipelines", "Disaster Recovery Testing"]
              },
              {
                title: "Bulut Simülasyonu",
                description: "Bulut altyapıları ve hibrit sistemlerin simülasyonu",
                features: ["Private Cloud Testing", "Hybrid Infrastructure", "Multi-cloud Scenarios", "Migration Planning"]
              },
              {
                title: "Araştırma ve Geliştirme",
                description: "Akademik araştırmalar ve R&D projeleri",
                features: ["Distributed Computing", "Algorithm Testing", "Performance Analysis", "Academic Research"]
              }
            ].map((useCase, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-white mb-4">{useCase.title}</h3>
                <p className="text-gray-300 mb-6">{useCase.description}</p>
                <ul className="space-y-2">
                  {useCase.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center text-gray-300">
                      <Check className="w-5 h-5 text-green-400 mr-3" />
                      {feature}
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