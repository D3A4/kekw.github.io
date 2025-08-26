import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Server, Shield, Zap, HardDrive, Globe } from "lucide-react";

const CpanelHosting = () => {
  const plans = [
    {
      name: "Başlangıç",
      description: "Kişisel web siteleri için ideal",
      price: "29",
      yearlyPrice: "290",
      popular: false,
      features: [
        "1 Web Sitesi",
        "10 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Ücretsiz SSL Sertifikası",
        "cPanel Kontrol Paneli",
        "5 E-posta Hesabı",
        "MySQL Veritabanları",
        "PHP 8.2 Desteği",
        "24/7 E-posta Desteği"
      ]
    },
    {
      name: "Profesyonel",
      description: "Büyüyen işletmeler için",
      price: "59",
      yearlyPrice: "590",
      popular: true,
      features: [
        "5 Web Sitesi",
        "50 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Ücretsiz SSL Sertifikası",
        "cPanel Kontrol Paneli",
        "Unlimited E-posta",
        "MySQL Veritabanları",
        "PHP 8.2 Desteği",
        "Softaculous Auto Installer",
        "7/24 Canlı Destek",
        "Günlük Yedekleme",
        "CloudFlare CDN"
      ]
    },
    {
      name: "İş",
      description: "Yüksek trafikli siteler için",
      price: "99",
      yearlyPrice: "990",
      popular: false,
      features: [
        "Unlimited Web Sitesi",
        "100 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Ücretsiz SSL Sertifikası",
        "cPanel Kontrol Paneli",
        "Unlimited E-posta",
        "MySQL Veritabanları",
        "PHP 8.2 Desteği",
        "Softaculous Auto Installer",
        "7/24 Öncelikli Destek",
        "Günlük Yedekleme",
        "CloudFlare CDN",
        "Malware Tarama",
        "Staging Environment"
      ]
    },
    {
      name: "Enterprise",
      description: "Kurumsal çözümler",
      price: "199",
      yearlyPrice: "1990",
      popular: false,
      features: [
        "Unlimited Web Sitesi",
        "200 GB SSD Depolama",
        "Unlimited Bandwidth",
        "Ücretsiz SSL Sertifikası",
        "cPanel Kontrol Paneli",
        "Unlimited E-posta",
        "MySQL Veritabanları",
        "PHP 8.2 Desteği",
        "Softaculous Auto Installer",
        "7/24 Öncelikli Destek",
        "Saatlik Yedekleme",
        "CloudFlare CDN",
        "Malware Tarama",
        "Staging Environment",
        "Dedicated IP",
        "White Label cPanel"
      ]
    }
  ];

  const features = [
    {
      icon: Server,
      title: "cPanel Kontrol Paneli",
      description: "Kolay kullanımlı cPanel ile site yönetimi"
    },
    {
      icon: Zap,
      title: "Yüksek Performans",
      description: "SSD diskler ve LiteSpeed web sunucusu"
    },
    {
      icon: Shield,
      title: "Güvenlik",
      description: "SSL sertifikası ve malware koruması"
    },
    {
      icon: HardDrive,
      title: "Yedekleme",
      description: "Otomatik günlük yedekleme sistemi"
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "CloudFlare CDN ile hızlı içerik dağıtımı"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              cPanel <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Hosting</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Dünyanın en popüler kontrol paneli cPanel ile web hosting hizmeti. 
              Kolay kullanım, güçlü özellikler ve 7/24 destek ile web sitenizi yönetin.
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
              cPanel Hosting <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              İhtiyacınıza uygun cPanel hosting planını seçin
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
              Tüm planlar 30 gün para iade garantisi ile gelir
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Ücretsiz Deneme
            </Button>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Teknik Özellikler</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sunucu Teknolojisi",
                items: ["LiteSpeed Web Server", "PHP 8.2, 8.1, 7.4", "MySQL 8.0", "CloudLinux OS", "SSD Diskler"]
              },
              {
                title: "cPanel Özellikleri",
                items: ["File Manager", "Email Yönetimi", "Subdomain Oluşturma", "FTP Hesapları", "Cron Jobs"]
              },
              {
                title: "Güvenlik",
                items: ["Ücretsiz SSL", "DDoS Koruması", "Malware Tarama", "Firewall", "IP Engelleme"]
              },
              {
                title: "Yedekleme",
                items: ["Günlük Otomatik Yedek", "JetBackup", "1-Click Restore", "30 Gün Saklama", "Manuel Yedek"]
              },
              {
                title: "E-posta",
                items: ["IMAP/POP3/SMTP", "Webmail", "Anti-Spam", "Email Forwarding", "Auto Responder"]
              },
              {
                title: "Geliştirici Araçları",
                items: ["Git", "SSH Access", "WP-CLI", "Node.js", "Python"]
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

export default CpanelHosting;