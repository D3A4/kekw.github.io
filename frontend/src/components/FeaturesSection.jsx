import React from "react";
import { 
  Shield, 
  Zap, 
  Clock, 
  HeadphonesIcon, 
  Globe, 
  Database,
  Lock,
  TrendingUp
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "DDoS Koruması",
      description: "Gelişmiş DDoS saldırı koruması ile siteniz her zaman güvende.",
      color: "text-green-400"
    },
    {
      icon: Zap,
      title: "Yüksek Performans",
      description: "SSD diskler ve optimize edilmiş sunucular ile maksimum hız.",
      color: "text-yellow-400"
    },
    {
      icon: Clock,
      title: "%99.9 Uptime",
      description: "Garantili çalışma süresi ile kesintisiz hizmet.",
      color: "text-blue-400"
    },
    {
      icon: HeadphonesIcon,
      title: "7/24 Destek",
      description: "Uzman ekibimiz her zaman yanınızda. Canlı destek mevcut.",
      color: "text-purple-400"
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "Dünya çapında hızlı içerik dağıtımı ile global erişim.",
      color: "text-cyan-400"
    },
    {
      icon: Database,
      title: "Otomatik Yedekleme",
      description: "Günlük otomatik yedekleme ile verileriniz güvende.",
      color: "text-orange-400"
    },
    {
      icon: Lock,
      title: "Ücretsiz SSL",
      description: "Tüm planlarımızda ücretsiz SSL sertifikası dahil.",
      color: "text-pink-400"
    },
    {
      icon: TrendingUp,
      title: "Ölçeklenebilir",
      description: "İhtiyacınıza göre kaynakları kolayca artırın veya azaltın.",
      color: "text-indigo-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Neden <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Limithane?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Modern web hosting ihtiyaçlarınız için özel olarak tasarlanmış özellikler. 
            Güvenlik, performans ve güvenilirlik bir arada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="group bg-gray-900/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 hover:bg-gray-800/50 transition-all duration-300 hover:scale-105"
            >
              <div className="mb-4">
                <div className="bg-gray-800/50 p-3 rounded-lg w-fit group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors duration-200">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-200">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-white mb-4">
                Özel İndirim Fırsatı
              </h3>
              <p className="text-gray-300 mb-6">
                İlk yıl için %50 indirim! Yeni müşterilerimize özel kampanya. 
                Premium hosting hizmetlerini daha uygun fiyatlarla deneyimleyin.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-green-600/20 text-green-400 px-4 py-2 rounded-lg border border-green-600/30">
                  ✓ Ücretsiz Domain
                </div>
                <div className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-lg border border-blue-600/30">
                  ✓ Ücretsiz SSL
                </div>
                <div className="bg-purple-600/20 text-purple-400 px-4 py-2 rounded-lg border border-purple-600/30">
                  ✓ Ücretsiz Kurulum
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-4xl font-bold text-white mb-2">%50</div>
              <div className="text-purple-400 mb-4">İndirim</div>
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-semibold">
                Kampanyayı Kullan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;