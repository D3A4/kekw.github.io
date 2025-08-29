import React from "react";
import { Button } from "./ui/button";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(147,51,234,0.2)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,_rgba(59,130,246,0.2)_0%,_transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Güçlü</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Hosting
                </span>
                <br />
                <span className="text-white">Çözümleri</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-lg">
                Limithane ile profesyonel web hosting, VPS ve bulut sunucu hizmetleri. 
                %99.9 uptime garantisi ile işinizi güvende tutun.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 group">
                Hemen Başla
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                className="border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 px-8 py-4 text-lg rounded-lg transition-all duration-200"
              >
                Planları İncele
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { icon: Shield, title: "Güvenli", desc: "SSL Sertifikası" },
                { icon: Zap, title: "Hızlı", desc: "SSD Diskler" },
                { icon: Globe, title: "Global", desc: "CDN Desteği" },
              ].map((feature, idx) => (
                <div key={idx} className="text-center group">
                  <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-3 group-hover:scale-110 transition-transform duration-200">
                    <feature.icon className="w-8 h-8 text-purple-400 mx-auto" />
                  </div>
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              {/* Server Illustration */}
              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-400 text-sm">● Online</span>
                    <span className="text-gray-400 text-sm">99.9% Uptime</span>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full"></div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>CPU: 2.4GHz</span>
                      <span>RAM: 8GB</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-blue-400 text-sm">● Processing</span>
                    <span className="text-gray-400 text-sm">Load: 45%</span>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full w-1/2"></div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>SSD: 250GB</span>
                      <span>Bandwidth: Unlimited</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-purple-400 text-sm">● Secure</span>
                    <span className="text-gray-400 text-sm">SSL Active</span>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full w-4/5"></div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Firewall: Active</span>
                      <span>Backup: Daily</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                %99.9 Uptime
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                24/7 Destek
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;