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
import { useLanguage } from "../contexts/LanguageContext";

const ServicesSection = () => {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Globe,
      title: t('webHosting'),
      description: t('webHostingDesc'),
      features: [t('ssdDisks'), t('unlimitedBandwidth'), t('freeSSL'), t('cpanelControl')],
      price: "₺35",
      priceUnit: "/ay",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      icon: Server,
      title: "Sanal Sunucu (VDS)",
      description: "SSD destekli altyapı, esnek kaynak yönetimi ve tam kontrol imkanıyla projelerinizi güvenle barındırın.",
      features: ["E5-2699v4 İşlemci", "DDR4 RAM", "NVMe SSD Depolama", "DDoS Guard"],
      price: "₺140",
      priceUnit: "/ay",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      icon: Cloud,
      title: "FiveM Sunucu",
      description: "GTA V roleplay deneyimi için optimize edilmiş sunucular. Yüksek FPS ve düşük ping garantisi.",
      features: ["E5-2699v4 İşlemci", "NVMe SSD", "GTA V Optimize", "DDoS Guard"],
      price: "₺140",
      priceUnit: "/ay",
      gradient: "from-green-600 to-teal-600"
    },
    {
      icon: Database,
      title: "Minecraft Sunucu",
      description: "Minecraft sunucuları için özel optimize edilmiş altyapı. Mod desteği ve kolay yönetim.",
      features: ["E5-2699v4 İşlemci", "NVMe M2 SSD", "Limitsiz Trafik", "DDoS Guard"],
      price: "₺160",
      priceUnit: "/ay",
      gradient: "from-orange-600 to-red-600"
    },
    {
      icon: Shield,
      title: "ARK Sunucu",
      description: "ARK Survival Evolved için optimize edilmiş sunucular. Büyük haritalar ve yüksek performans.",
      features: ["E5-2699v4 İşlemci", "NVMe SSD", "ARK Optimize", "DDoS Guard"],
      price: "₺180",
      priceUnit: "/ay",
      gradient: "from-indigo-600 to-blue-600"
    },
    {
      icon: HardDrive,
      title: "Performans VDS",
      description: "Yüksek işlem gücü ile yoğun trafiğe sahip projeleriniz için maksimum performans sağlayan VDS çözümleri.",
      features: ["Yüksek CPU Gücü", "NVMe SSD", "Esnek Kaynak", "Premium Support"],
      price: "₺270",
      priceUnit: "/ay",
      gradient: "from-gray-600 to-gray-800"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('servicesTitle').split(' ').slice(0, -1).join(' ')} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('servicesTitle').split(' ').slice(-1)[0]}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('servicesSubtitle')}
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
                    {t('orderNow')}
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
            {t('compareAllPlans')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;