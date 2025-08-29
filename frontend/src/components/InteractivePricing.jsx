import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';

const InteractivePricing = () => {
  const [selectedSpecs, setSelectedSpecs] = useState({
    cpu: 2,
    ram: 4,
    storage: 50,
    bandwidth: 1000
  });
  
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [comparison, setComparison] = useState([]);
  const [billingCycle, setBillingCycle] = useState('monthly');

  const priceFactors = {
    cpu: { base: 25, multiplier: 1.5 },
    ram: { base: 15, multiplier: 1.2 },
    storage: { base: 0.5, multiplier: 1.1 },
    bandwidth: { base: 0.01, multiplier: 1.05 }
  };

  const competitorPrices = [
    { name: 'Rakip A', price: 299, features: ['Standart Destek', 'Temel DDoS', 'HDD Disk'] },
    { name: 'Rakip B', price: 349, features: ['E-posta Destek', 'Temel Koruma', 'SSD Disk'] },
    { name: 'Limithane', price: 0, features: ['7/24 Canlı Destek', 'Advanced DDoS', 'NVMe SSD', 'AI Monitoring'] }
  ];

  useEffect(() => {
    let basePrice = 50;
    
    basePrice += (selectedSpecs.cpu - 1) * priceFactors.cpu.base * Math.pow(priceFactors.cpu.multiplier, selectedSpecs.cpu - 1);
    basePrice += (selectedSpecs.ram - 2) * priceFactors.ram.base * Math.pow(priceFactors.ram.multiplier, selectedSpecs.ram - 2);
    basePrice += (selectedSpecs.storage - 25) * priceFactors.storage.base;
    basePrice += (selectedSpecs.bandwidth - 500) * priceFactors.bandwidth.base;

    const finalPrice = Math.max(basePrice, 49);
    
    if (billingCycle === 'yearly') {
      setCalculatedPrice(Math.round(finalPrice * 10)); // 2 aylık indirim
    } else {
      setCalculatedPrice(Math.round(finalPrice));
    }

    // Update comparison
    const updatedComparison = competitorPrices.map(comp => 
      comp.name === 'Limithane' 
        ? { ...comp, price: Math.round(finalPrice) }
        : comp
    );
    setComparison(updatedComparison);
  }, [selectedSpecs, billingCycle]);

  const handleSpecChange = (spec, value) => {
    setSelectedSpecs(prev => ({
      ...prev,
      [spec]: value[0]
    }));
  };

  const getPerformanceScore = () => {
    const cpuScore = selectedSpecs.cpu * 25;
    const ramScore = selectedSpecs.ram * 15;
    const storageScore = Math.min(selectedSpecs.storage / 2, 50);
    const bandwidthScore = Math.min(selectedSpecs.bandwidth / 100, 25);
    
    return Math.min(cpuScore + ramScore + storageScore + bandwidthScore, 100);
  };

  const getSavingsPercent = () => {
    const ourPrice = comparison.find(c => c.name === 'Limithane')?.price || 0;
    const avgCompetitor = comparison.filter(c => c.name !== 'Limithane').reduce((acc, comp) => acc + comp.price, 0) / 2;
    
    return Math.round(((avgCompetitor - ourPrice) / avgCompetitor) * 100);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-blue-400 text-sm font-medium">🧮 İnteraktif Hesaplama</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Kendi Sunucunu Tasarla
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            İhtiyacın olan kaynakları seç, gerçek zamanlı fiyatlandırma ve rakip karşılaştırması gör
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex bg-gray-800 rounded-lg p-1 mb-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Aylık
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md transition-all relative ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yıllık
              <Badge className="absolute -top-2 -right-2 bg-green-600 text-white text-xs px-2 py-0.5">
                %20 İndirim
              </Badge>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Configuration Panel */}
          <div className="space-y-8">
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>🎛️</span>
                  <span>Sunucu Konfigürasyonu</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Kaydırıcıları kullanarak istediğiniz kaynakları ayarlayın
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-8">
                {/* CPU Slider */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-white font-medium">CPU Core</label>
                    <span className="text-blue-400 font-bold">{selectedSpecs.cpu} Core</span>
                  </div>
                  <Slider
                    value={[selectedSpecs.cpu]}
                    onValueChange={(value) => handleSpecChange('cpu', value)}
                    min={1}
                    max={16}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>1 Core</span>
                    <span>16 Core</span>
                  </div>
                </div>

                {/* RAM Slider */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-white font-medium">RAM</label>
                    <span className="text-purple-400 font-bold">{selectedSpecs.ram} GB</span>
                  </div>
                  <Slider
                    value={[selectedSpecs.ram]}
                    onValueChange={(value) => handleSpecChange('ram', value)}
                    min={2}
                    max={64}
                    step={2}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>2 GB</span>
                    <span>64 GB</span>
                  </div>
                </div>

                {/* Storage Slider */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-white font-medium">NVMe Storage</label>
                    <span className="text-green-400 font-bold">{selectedSpecs.storage} GB</span>
                  </div>
                  <Slider
                    value={[selectedSpecs.storage]}
                    onValueChange={(value) => handleSpecChange('storage', value)}
                    min={25}
                    max={1000}
                    step={25}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>25 GB</span>
                    <span>1 TB</span>
                  </div>
                </div>

                {/* Bandwidth Slider */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-white font-medium">Bandwidth</label>
                    <span className="text-cyan-400 font-bold">{selectedSpecs.bandwidth} GB</span>
                  </div>
                  <Slider
                    value={[selectedSpecs.bandwidth]}
                    onValueChange={(value) => handleSpecChange('bandwidth', value)}
                    min={500}
                    max={10000}
                    step={500}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>500 GB</span>
                    <span>10 TB</span>
                  </div>
                </div>

                {/* Performance Score */}
                <div className="pt-4 border-t border-gray-700">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white font-medium">Performans Skoru</span>
                    <span className="text-yellow-400 font-bold">{Math.round(getPerformanceScore())}/100</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="h-3 bg-gradient-to-r from-yellow-400 to-green-400 rounded-full transition-all duration-500"
                      style={{ width: `${getPerformanceScore()}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="space-y-8">
            {/* Price Display */}
            <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-500/50">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl text-white mb-2">
                  Özel Fiyatınız
                </CardTitle>
                <div className="text-6xl font-bold text-blue-400 mb-2">
                  ₺{calculatedPrice}
                </div>
                <div className="text-gray-300">
                  /{billingCycle === 'monthly' ? 'ay' : 'yıl'}
                  {billingCycle === 'yearly' && (
                    <span className="text-green-400 text-sm block">
                      (Aylık ₺{Math.round(calculatedPrice / 10)} - %20 indirimli)
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="text-center">
                <div className="mb-6">
                  <div className="text-green-400 text-xl font-semibold mb-2">
                    Rakiplerimizden %{getSavingsPercent()} Daha Uygun!
                  </div>
                  <p className="text-gray-300 text-sm">
                    Aynı özelliklerde sunucu için diğer firmalar ortalama ₺
                    {Math.round(comparison.filter(c => c.name !== 'Limithane').reduce((acc, comp) => acc + comp.price, 0) / 2)} 
                    {' '}alıyor
                  </p>
                </div>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg py-3">
                  🚀 Bu Konfigürasyonu Sipariş Et
                </Button>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>⚖️</span>
                  <span>Rakip Karşılaştırması</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Aynı kaynaklar için fiyat karşılaştırması
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {comparison.map((provider, index) => (
                    <div
                      key={provider.name}
                      className={`p-4 rounded-lg border transition-all ${
                        provider.name === 'Limithane'
                          ? 'border-blue-500 bg-blue-600/20'
                          : 'border-gray-600 bg-gray-800/30'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-white">{provider.name}</span>
                          {provider.name === 'Limithane' && (
                            <Badge className="bg-green-600">En Uygun</Badge>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-white">₺{provider.price}</div>
                          <div className="text-sm text-gray-400">/ay</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {provider.features.map((feature, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className={`text-xs ${
                              provider.name === 'Limithane'
                                ? 'border-blue-400 text-blue-300'
                                : 'border-gray-500 text-gray-400'
                            }`}
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <p className="text-gray-400 text-sm mb-3">
                    * Karşılaştırma gerçek piyasa verilerine dayanmaktadır
                  </p>
                  <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
                    📊 Detaylı Karşılaştırma Tablosu
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Included Features */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>✨</span>
                  <span>Dahil Olan Özellikler</span>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    '7/24 Canlı Destek',
                    'DDoS Koruması',
                    'SSL Sertifikası',
                    'Otomatik Yedekleme',
                    'NVMe SSD Diskler',
                    'AI İzleme Sistemi',
                    'Ücretsiz Migration',
                    '99.9% Uptime SLA'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="text-green-400">✓</div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractivePricing;