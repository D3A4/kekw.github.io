import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Building, Shield, Users, Headphones, Database, Globe } from "lucide-react";

const CorporateHosting = () => {
  const plans = [
    {
      name: "Kurumsal Başlangıç",
      description: "Küçük işletmeler için",
      price: "299",
      yearlyPrice: "2990",
      popular: false,
      features: [
        "10 Web Sitesi",
        "100 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Dedicated IP",
        "SSL Sertifikaları",
        "Günlük Yedekleme",
        "7/24 Öncelikli Destek",
        "Email Hosting",
        "cPanel/WHM",
        "SLA %99.9"
      ]
    },
    {
      name: "Kurumsal Profesyonel",
      description: "Orta ölçekli şirketler",
      price: "599",
      yearlyPrice: "5990",
      popular: true,
      features: [
        "25 Web Sitesi",
        "250 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Dedicated IP",
        "SSL Sertifikaları",
        "Saatlik Yedekleme",
        "7/24 VIP Destek",
        "Email Hosting",
        "cPanel/WHM",
        "SLA %99.95",
        "Load Balancer",
        "CDN Dahil",
        "Malware Tarama",
        "PCI Compliance"
      ]
    },
    {
      name: "Kurumsal Enterprise",
      description: "Büyük organizasyonlar",
      price: "999",
      yearlyPrice: "9990",
      popular: false,
      features: [
        "Unlimited Web Sitesi",
        "500 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Multiple Dedicated IPs",
        "SSL Sertifikaları",
        "Real-time Yedekleme",
        "7/24 Dedicated Support",
        "Enterprise Email",
        "Custom Control Panel",
        "SLA %99.99",
        "Load Balancer",
        "Global CDN",
        "Advanced Security",
        "PCI DSS Compliance",
        "Custom Firewall",
        "24/7 Monitoring"
      ]
    }
  ];

  const features = [
    {
      icon: Building,
      title: "Kurumsal Çözümler",
      description: "İşletme ihtiyaçlarına özel hosting"
    },
    {
      icon: Shield,
      title: "Gelişmiş Güvenlik",
      description: "PCI DSS ve kurumsal güvenlik standartları"
    },
    {
      icon: Users,
      title: "Ekip Desteği",
      description: "Dedicated hesap yöneticisi"
    },
    {
      icon: Headphones,
      title: "VIP Destek",
      description: "7/24 öncelikli teknik destek"
    },
    {
      icon: Database,
      title: "Yedekleme",
      description: "Enterprise seviye yedekleme sistemleri"
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "Dünya çapında hızlı erişim"
    }
  ];

  const corporateServices = [
    {
      title: "Özel Sunucu Yönetimi",
      description: "Tamamen yönetilen sunucu hizmetleri",
      items: ["Server Monitoring", "Security Updates", "Performance Optimization", "Backup Management"]
    },
    {
      title: "Email Hosting",
      description: "Kurumsal e-posta çözümleri",
      items: ["Exchange Server", "IMAP/POP3", "Anti-Spam", "Email Archiving"]
    },
    {
      title: "Web Uygulama Hosting",
      description: "Özel web uygulamaları için hosting",
      items: ["Custom PHP/Python", "Database Hosting", "API Management", "Staging Environment"]
    },
    {
      title: "Güvenlik Hizmetleri",
      description: "Kapsamlı güvenlik çözümleri",
      items: ["Firewall Management", "SSL Management", "Security Audits", "Compliance Support"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Kurumsal <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Hosting</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              İşletmenizin büyümesine özel kurumsal hosting çözümleri. 
              Yüksek performans, güvenlik ve %99.99 uptime garantisi ile profesyonel hizmet.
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
              Kurumsal <span className="text-purple-400">Planlar</span>
            </h2>
            <p className="text-xl text-gray-300">
              İşletmenizin ihtiyaçlarına göre ölçeklenebilir planlar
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
                    Teklif Al
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Özel ihtiyaçlarınız için customized çözümler
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Kurumsal Satış
            </Button>
          </div>
        </div>
      </section>

      {/* Corporate Services */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Kurumsal Hizmetler</h2>
            <p className="text-xl text-gray-300">
              İşletmenizin tüm teknoloji ihtiyaçları için kapsamlı çözümler
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {corporateServices.map((service, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-8 hover:border-gray-600 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-gray-300 flex items-center">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">SLA Garantilerimiz</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Uptime", value: "%99.99", desc: "Maksimum çalışma süresi" },
              { title: "Response Time", value: "< 15dk", desc: "Destek yanıt süresi" },
              { title: "Recovery Time", value: "< 4sa", desc: "Kurtarma süresi" },
              { title: "Data Backup", value: "7/24", desc: "Sürekli yedekleme" }
            ].map((sla, idx) => (
              <div key={idx} className="text-center bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <div className="text-3xl font-bold text-purple-400 mb-2">{sla.value}</div>
                <div className="text-lg font-semibold text-white mb-2">{sla.title}</div>
                <div className="text-gray-400 text-sm">{sla.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorporateHosting;