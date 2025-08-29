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
import { useLanguage } from "../contexts/LanguageContext";

const FeaturesSection = () => {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: Shield,
      title: t('ddosProtection'),
      description: t('ddosDescription'),
      color: "text-green-400"
    },
    {
      icon: Zap,
      title: t('highPerformance'),
      description: t('performanceDescription'),
      color: "text-yellow-400"
    },
    {
      icon: Clock,
      title: t('uptime'),
      description: t('uptimeDescription'),
      color: "text-blue-400"
    },
    {
      icon: HeadphonesIcon,
      title: t('support247'),
      description: t('supportDescription'),
      color: "text-purple-400"
    },
    {
      icon: Globe,
      title: t('globalCdn'),
      description: t('cdnDescription'),
      color: "text-cyan-400"
    },
    {
      icon: Database,
      title: t('autoBackup'),
      description: t('backupDescription'),
      color: "text-orange-400"
    },
    {
      icon: Lock,
      title: t('freeSSL'),
      description: t('sslDescription'),
      color: "text-pink-400"
    },
    {
      icon: TrendingUp,
      title: t('scalable'),
      description: t('scalableDescription'),
      color: "text-indigo-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('featuresTitle').split(' ')[0]} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('featuresTitle').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('featuresSubtitle')}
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
                {t('specialOffer')}
              </h3>
              <p className="text-gray-300 mb-6">
                {t('offerDescription')}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-green-600/20 text-green-400 px-4 py-2 rounded-lg border border-green-600/30">
                  ✓ {t('freeDomain')}
                </div>
                <div className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-lg border border-blue-600/30">
                  ✓ {t('freeSSL')}
                </div>
                <div className="bg-purple-600/20 text-purple-400 px-4 py-2 rounded-lg border border-purple-600/30">
                  ✓ {t('freeSetup')}
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-4xl font-bold text-white mb-2">%50</div>
              <div className="text-purple-400 mb-4">{t('discount')}</div>
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-semibold">
                {t('useOffer')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;