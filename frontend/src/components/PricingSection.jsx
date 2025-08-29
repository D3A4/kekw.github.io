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
        monthlyPrice: 29,
        yearlyPrice: 290,
        popular: false,
        features: [
          "1 Web Sitesi",
          "10 GB SSD Depolama",
          t('unlimitedBandwidth'),
          t('freeSSL'),
          t('cpanelControl'),
          "Email Desteği"
        ]
      },
      {
        name: t('professional'),
        description: t('professionalDesc'),
        monthlyPrice: 59,
        yearlyPrice: 590,
        popular: true,
        features: [
          "5 Web Sitesi",
          "50 GB SSD Depolama",
          t('unlimitedBandwidth'),
          t('freeSSL'),
          t('cpanelControl'),
          t('support247'),
          t('dailyBackup'),
          t('malwareScan')
        ]
      },
      {
        name: t('business'),
        description: t('businessDesc'),
        monthlyPrice: 99,
        yearlyPrice: 990,
        popular: false,
        features: [
          "Unlimited Web Sitesi",
          "100 GB SSD Depolama",
          t('unlimitedBandwidth'),
          t('freeSSL'),
          t('cpanelControl'),
          t('support247'),
          t('dailyBackup'),
          t('malwareScan'),
          "CDN Desteği",
          "Staging Environment"
        ]
      }
    ],
    vps: [
      {
        name: "VPS " + t('starter'),
        description: "Küçük uygulamalar için",
        monthlyPrice: 99,
        yearlyPrice: 990,
        popular: false,
        features: [
          "1 CPU Core",
          "2 GB RAM",
          "50 GB SSD",
          "1 TB Bandwidth",
          t('rootAccess'),
          "Ubuntu/CentOS",
          t('monitoring247')
        ]
      },
      {
        name: "VPS " + t('professional'),
        description: "Orta ölçekli projeler için",
        monthlyPrice: 199,
        yearlyPrice: 1990,
        popular: true,
        features: [
          "2 CPU Core",
          "4 GB RAM",
          "100 GB SSD",
          "2 TB Bandwidth",
          t('rootAccess'),
          "Ubuntu/CentOS",
          t('monitoring247'),
          "Snapshot Backup",
          t('loadBalancer')
        ]
      },
      {
        name: "VPS " + t('business'),
        description: "Yüksek performans gereksinimi",
        monthlyPrice: 399,
        yearlyPrice: 3990,
        popular: false,
        features: [
          "4 CPU Core",
          "8 GB RAM",
          "200 GB SSD",
          "5 TB Bandwidth",
          t('rootAccess'),
          "Ubuntu/CentOS",
          t('support247'),
          "Snapshot Backup",
          t('loadBalancer'),
          t('ddosProtection')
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
                {t('webHosting')}
              </button>
              <button
                onClick={() => setSelectedCategory("vps")}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  selectedCategory === "vps"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {t('vpsServer')}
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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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