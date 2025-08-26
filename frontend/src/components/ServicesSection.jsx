import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Server, 
  Globe, 
  Shield, 
  Zap, 
  Database, 
  Cloud,
  HardDrive,
  Wifi
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Hosting",
      description: "Hızlı ve güvenilir web hosting çözümleri. SSD diskler ve unlimited bandwidth ile.",
      features: ["SSD Diskler", "Unlimited Bandwidth", "Free SSL", "cPanel Kontrol Paneli"],
      price: "₺29",
      priceUnit: "/ay",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      icon: Server,
      title: "VPS Sunucu",
      description: "Özel sanal sunucular ile tam kontrol. Root erişimi ve özelleştirilebilir yapılandırma.",
      features: ["Root Erişimi", "SSD Storage", "Dedicated IP", "24/7 İzleme"],
      price: "₺99",
      priceUnit: "/ay",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      icon: Cloud,
      title: "Bulut Sunucu",
      description: "Ölçeklenebilir bulut altyapısı. İhtiyacınıza göre kaynak artırım-azaltım.",
      features: ["Auto Scaling", "Load Balancer", "Backup", "API Desteği"],
      price: "₺149",
      priceUnit: "/ay",
      gradient: "from-green-600 to-teal-600"
    },
    {
      icon: Database,
      title: "Veritabanı Hosting",
      description: "MySQL, PostgreSQL ve MongoDB desteği. Yüksek performanslı veritabanı çözümleri.",
      features: ["MySQL & PostgreSQL", "Daily Backup", "Monitoring", "High Availability"],
      price: "₺79",
      priceUnit: "/ay",
      gradient: "from-orange-600 to-red-600"
    },
    {
      icon: Shield,
      title: "nShield Güvenlik",
      description: "Web uygulamalarınız için gelişmiş güvenlik duvarı ve DDoS koruması.",
      features: ["DDoS Koruması", "Web Firewall", "Malware Tarama", "SSL Monitoring"],
      price: "₺199",
      priceUnit: "/ay",
      gradient: "from-indigo-600 to-blue-600"
    },
    {
      icon: HardDrive,
      title: "Dedike Sunucu",
      description: "Tam performans için özel sunucular. Donanım üzerinde tam kontrol.",
      features: ["Dedicated Hardware", "Full Root Access", "Custom OS", "Premium Support"],
      price: "₺899",
      priceUnit: "/ay",
      gradient: "from-gray-600 to-gray-800"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Hosting <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Hizmetlerimiz</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            İşletmenizin büyümesi için ihtiyaç duyduğunuz tüm hosting çözümleri. 
            Küçük bloglardan büyük e-ticaret sitelerine kadar her ihtiyaca uygun planlar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className="bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group hover:scale-105">
              <CardHeader className="text-center">
                <div className={`bg-gradient-to-br ${service.gradient} p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <service.icon className="w-8 h-8 text-white mx-auto" />
                </div>
                <CardTitle className="text-white text-xl">{service.title}</CardTitle>
                <CardDescription className="text-gray-400">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="text-gray-300 flex items-center">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="border-t border-gray-700 pt-6">
                  <div className="text-center mb-4">
                    <span className="text-3xl font-bold text-white">{service.price}</span>
                    <span className="text-gray-400">{service.priceUnit}</span>
                  </div>
                  <Button className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white transition-all duration-200`}>
                    Sipariş Ver
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white px-8 py-3 text-lg rounded-lg transition-all duration-200"
          >
            Tüm Planları Karşılaştır
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;