import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Users, Settings, DollarSign, Shield, Zap } from "lucide-react";

const CpanelReseller = () => {
  const plans = [
    {
      name: "Reseller Başlangıç",
      description: "Küçük hosting işi için",
      price: "149",
      yearlyPrice: "1490",
      accounts: "25",
      diskSpace: "50 GB",
      bandwidth: "500 GB",
      popular: false,
      features: [
        "25 cPanel Hesabı",
        "50 GB SSD Depolama",
        "500 GB Bandwidth",
        "WHM Kontrol Paneli",
        "Ücretsiz SSL Sertifikaları",
        "White Label",
        "WHMCS Lisansı Dahil",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "Reseller Profesyonel",
      description: "Orta ölçekli hosting işi",
      price: "249",
      yearlyPrice: "2490",
      accounts: "50",
      diskSpace: "100 GB",
      bandwidth: "1 TB",
      popular: true,
      features: [
        "50 cPanel Hesabı",
        "100 GB SSD Depolama",
        "1 TB Bandwidth",
        "WHM Kontrol Paneli",
        "Ücretsiz SSL Sertifikaları",
        "White Label",
        "WHMCS Lisansı Dahil",
        "7/24 Canlı Destek",
        "Öncelikli Destek",
        "Malware Tarama"
      ]
    },
    {
      name: "Reseller İş",
      description: "Büyük hosting işletmeleri",
      price: "399",
      yearlyPrice: "3990",
      accounts: "100",
      diskSpace: "200 GB",
      bandwidth: "2 TB",
      popular: false,
      features: [
        "100 cPanel Hesabı",
        "200 GB SSD Depolama",
        "2 TB Bandwidth",
        "WHM Kontrol Paneli",
        "Ücretsiz SSL Sertifikaları",
        "White Label",
        "WHMCS Lisansı Dahil",
        "7/24 Öncelikli Destek",
        "Malware Tarama",
        "CloudFlare CDN",
        "LiteSpeed Cache",
        "Dedicated IP"
      ]
    },
    {
      name: "Reseller Enterprise",
      description: "Sınırsız hosting işi",
      price: "599",
      yearlyPrice: "5990",
      accounts: "Unlimited",
      diskSpace: "500 GB",
      bandwidth: "5 TB",
      popular: false,
      features: [
        "Unlimited cPanel Hesabı",
        "500 GB SSD Depolama",
        "5 TB Bandwidth",
        "WHM Kontrol Paneli",
        "Ücretsiz SSL Sertifikaları",
        "White Label",
        "WHMCS Lisansı Dahil",
        "7/24 VIP Destek",
        "Malware Tarama",
        "CloudFlare CDN",
        "LiteSpeed Cache",
        "Dedicated IP",
        "Private Name Servers",
        "Branding Removal"
      ]
    }
  ];

  const features = [
    {
      icon: Users,
      title: "Müşteri Yönetimi",
      description: "WHM ile kolay müşteri hesabı yönetimi"
    },
    {
      icon: Settings,
      title: "Tam Kontrol",
      description: "Kendi hosting planlarınızı oluşturun"
    },
    {
      icon: DollarSign,
      title: "Gelir Modeli",
      description: "WHMCS ile faturalandırma sistemi"
    },
    {
      icon: Shield,
      title: "White Label",
      description: "Kendi markanızla hizmet verin"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              cPanel <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Reseller</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kendi hosting işinizi kurun! WHM (Web Host Manager) ile müşterilerinize 
              profesyonel hosting hizmeti sağlayın. WHMCS lisansı dahil.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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
              Reseller <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Hosting işinizi büyütün, karlılığınızı artırın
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
                  
                  {/* Plan highlights */}
                  <div className="space-y-2 text-sm">
                    <div className="text-purple-400 font-semibold">{plan.accounts} Hesap</div>
                    <div className="text-blue-400">{plan.diskSpace} Disk</div>
                    <div className="text-green-400">{plan.bandwidth} Transfer</div>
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
              Tüm reseller planları 30 gün para iade garantisi ile gelir
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Demo Talep Et
            </Button>
          </div>
        </div>
      </section>

      {/* Reseller Benefits */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Reseller Avantajları</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "WHM Kontrol Paneli",
                items: ["Müşteri Hesap Yönetimi", "Package Oluşturma", "Resource Monitoring", "Backup Management", "DNS Yönetimi"]
              },
              {
                title: "WHMCS Faturalandırma",
                items: ["Otomatik Faturalandırma", "Müşteri Yönetimi", "Domain Yönetimi", "Destek Sistemi", "Raporlama"]
              },
              {
                title: "White Label Çözüm",
                items: ["Kendi Markanız", "Custom Nameservers", "Branding Removal", "Custom Control Panel", "SSL Sertifikaları"]
              },
              {
                title: "Teknik Destek",
                items: ["24/7 Destek", "Öncelikli Destek", "WHM/cPanel Eğitimi", "WHMCS Kurulum", "Migration Desteği"]
              },
              {
                title: "Güvenlik",
                items: ["DDoS Koruması", "Malware Tarama", "SSL Sertifikaları", "Firewall", "Security Updates"]
              },
              {
                title: "Performans",
                items: ["SSD Diskler", "LiteSpeed Cache", "CloudFlare CDN", "PHP Optimizasyonu", "Database Tuning"]
              }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">{benefit.title}</h3>
                <ul className="space-y-2">
                  {benefit.items.map((item, itemIdx) => (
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

export default CpanelReseller;