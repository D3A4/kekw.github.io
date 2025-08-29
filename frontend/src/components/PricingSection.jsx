import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Zap } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const PricingSection = () => {
  const { t } = useLanguage();
  const [billingPeriod, setBillingPeriod] = useState("monthly");

  const plans = {
    hosting: [
      {
        name: t('starter'),
        description: t('starterDesc'),
        monthlyPrice: 35,
        yearlyPrice: 350,
        popular: false,
        features: [
          "2 Adet Alan Adı",
          "10 GB NVMe SSD Depolama",
          t('unlimitedBandwidth'),
          "Limitsiz E-Posta Hesabı",
          t('freeSSL'),
          t('cpanelControl')
        ]
      },
      {
        name: t('professional'),
        description: t('professionalDesc'),
        monthlyPrice: 55,
        yearlyPrice: 550,
        popular: true,
        features: [
          "5 Adet Alan Adı",
          "Limitsiz NVMe SSD Depolama",
          t('unlimitedBandwidth'),
          "Limitsiz E-Posta Hesabı",
          "Limitsiz MySQL Veritabanı",
          t('freeSSL'),
          t('cpanelControl')
        ]
      },
      {
        name: t('business'),
        description: t('businessDesc'),
        monthlyPrice: 75,
        yearlyPrice: 750,
        popular: false,
        features: [
          "10 Adet Alan Adı",
          "Limitsiz NVMe SSD Depolama", 
          t('unlimitedBandwidth'),
          "Limitsiz E-Posta Hesabı",
          "Limitsiz MySQL Veritabanı",
          t('freeSSL'),
          t('cpanelControl'),
          "CloudLinux Altyapısı"
        ]
      }
    ],
    vds: [
      {
        name: "VDS #1",
        description: "4GB DDR4 Ram, 4vCore İşlemci",
        monthlyPrice: 140,
        yearlyPrice: 1400,
        popular: false,
        features: [
          "4GB DDR4 Ram",
          "4vCore E5-2699v4 İşlemci",
          "40GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #2", 
        description: "6GB DDR4 Ram, 4vCore İşlemci",
        monthlyPrice: 160,
        yearlyPrice: 1600,
        popular: false,
        features: [
          "6GB DDR4 Ram",
          "4vCore E5-2699v4 İşlemci",
          "40GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi", 
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #3",
        description: "8GB DDR4 Ram, 4vCore İşlemci",
        monthlyPrice: 180,
        yearlyPrice: 1800,
        popular: true,
        features: [
          "8GB DDR4 Ram", 
          "4vCore E5-2699v4 İşlemci",
          "60GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #4",
        description: "10GB DDR4 Ram, 5vCore İşlemci",
        monthlyPrice: 200,
        yearlyPrice: 2000,
        popular: false,
        features: [
          "10GB DDR4 Ram",
          "5vCore E5-2699v4 İşlemci",
          "70GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #5",
        description: "12GB DDR4 Ram, 6vCore İşlemci", 
        monthlyPrice: 220,
        yearlyPrice: 2200,
        popular: false,
        features: [
          "12GB DDR4 Ram",
          "6vCore E5-2699v4 İşlemci",
          "80GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #6",
        description: "14GB DDR4 Ram, 6vCore İşlemci",
        monthlyPrice: 240,
        yearlyPrice: 2400,
        popular: false,
        features: [
          "14GB DDR4 Ram",
          "6vCore E5-2699v4 İşlemci", 
          "100GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #7",
        description: "16GB DDR4 Ram, 8vCore İşlemci",
        monthlyPrice: 270,
        yearlyPrice: 2700,
        popular: false,
        features: [
          "16GB DDR4 Ram",
          "8vCore E5-2699v4 İşlemci",
          "100GB NVME SSD Depolama",
          "Limitsiz Trafik", 
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #8",
        description: "24GB DDR4 Ram, 10vCore İşlemci",
        monthlyPrice: 310,
        yearlyPrice: 3100,
        popular: false,
        features: [
          "24GB DDR4 Ram",
          "10vCore E5-2699v4 İşlemci",
          "120GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #9",
        description: "32GB DDR4 Ram, 12vCore İşlemci",
        monthlyPrice: 360,
        yearlyPrice: 3600,
        popular: false,
        features: [
          "32GB DDR4 Ram",
          "12vCore E5-2699v4 İşlemci", 
          "150GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #10",
        description: "48GB DDR4 Ram, 12vCore İşlemci",
        monthlyPrice: 540,
        yearlyPrice: 5400,
        popular: false,
        features: [
          "48GB DDR4 Ram",
          "12vCore E5-2699v4 İşlemci",
          "350GB NVME SSD Depolama",
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      },
      {
        name: "VDS #11",
        description: "64GB DDR4 Ram, 12vCore İşlemci",
        monthlyPrice: 740,
        yearlyPrice: 7400,
        popular: false,
        features: [
          "64GB DDR4 Ram",
          "12vCore E5-2699v4 İşlemci",
          "500GB NVME SSD Depolama", 
          "Limitsiz Trafik",
          "Seçilebilir İşletim Sistemi",
          "DDoS Guard"
        ]
      }
    ],
    gameservers: [
      {
        name: "FiveM Sunucu",
        description: "GTA V roleplay sunucuları",
        monthlyPrice: 140,
        yearlyPrice: 1400,
        popular: false,
        features: [
          "4GB DDR4 RAM",
          "4vCore E5-2699v4 İşlemci",
          "40GB NVMe SSD Depolama",
          "Limitsiz Trafik",
          "GTA V Optimize",
          "DDoS Guard"
        ]
      },
      {
        name: "Minecraft Sunucu",
        description: "Minecraft sunucuları için",
        monthlyPrice: 160,
        yearlyPrice: 1600,
        popular: true,
        features: [
          "6GB DDR4 RAM", 
          "4vCore E5-2699v4 İşlemci",
          "40GB NVMe SSD Depolama",
          "Limitsiz Trafik",
          "Minecraft Optimize",
          "DDoS Guard"
        ]
      },
      {
        name: "ARK Sunucu",
        description: "ARK Survival oyun sunucuları",
        monthlyPrice: 180,
        yearlyPrice: 1800,
        popular: false,
        features: [
          "8GB DDR4 RAM",
          "4vCore E5-2699v4 İşlemci", 
          "60GB NVMe SSD Depolama",
          "Limitsiz Trafik",
          "ARK Optimize",
          "DDoS Guard"
        ]
      }
    ]
  };

  const [selectedCategory, setSelectedCategory] = useState("hosting");

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('pricingTitle').split(' ')[0]} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('pricingTitle').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            {t('pricingSubtitle')}
          </p>

          {/* Category Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-800/50 p-1 rounded-lg">
              <button
                onClick={() => setSelectedCategory("hosting")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  selectedCategory === "hosting"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                cPanel Hosting
              </button>
              <button
                onClick={() => setSelectedCategory("vds")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  selectedCategory === "vds"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Sanal Sunucu (VDS)
              </button>
              <button
                onClick={() => setSelectedCategory("gameservers")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  selectedCategory === "gameservers"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Oyun Sunucuları
              </button>
            </div>
          </div>

          {/* Billing Period Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-800/50 p-1 rounded-lg">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  billingPeriod === "monthly"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {t('monthly')}
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  billingPeriod === "yearly"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {t('yearly')} <Badge className="ml-2 bg-green-600">{t('discount17')}</Badge>
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans[selectedCategory].map((plan, idx) => (
            <Card
              key={idx}
              className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                plan.popular ? "scale-105 border-purple-500" : "hover:scale-105"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                    <Zap className="w-4 h-4 mr-1" />
                    {t('mostPopular')}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center">
                <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-gray-400">
                  {plan.description}
                </CardDescription>
                <div className="py-4">
                  <span className="text-4xl font-bold text-white">
                    ₺{billingPeriod === "monthly" ? plan.monthlyPrice : Math.floor(plan.yearlyPrice / 12)}
                  </span>
                  <span className="text-gray-400">/ay</span>
                  {billingPeriod === "yearly" && (
                    <div className="text-sm text-green-400 mt-1">
                      Yıllık ₺{plan.yearlyPrice} (₺{plan.monthlyPrice * 12 - plan.yearlyPrice} tasarruf)
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="text-gray-300 flex items-center">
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
                  {t('selectPlan')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            {t('specialNeedsQuestion')}
          </p>
          <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
            {t('enterpriseSales')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;