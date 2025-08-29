import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const AIServerRecommendation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [recommendation, setRecommendation] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const questions = [
    {
      id: 'purpose',
      title: 'Sunucunuz için birincil kullanım amacı nedir?',
      icon: '🎯',
      options: [
        { id: 'website', label: 'Web Sitesi Barındırma', weight: { cpu: 2, ram: 2, storage: 3 } },
        { id: 'gaming', label: 'Oyun Sunucusu', weight: { cpu: 5, ram: 4, storage: 2 } },
        { id: 'ecommerce', label: 'E-ticaret Sitesi', weight: { cpu: 3, ram: 4, storage: 4 } },
        { id: 'application', label: 'Uygulama Geliştirme', weight: { cpu: 4, ram: 5, storage: 3 } },
        { id: 'database', label: 'Veritabanı Sunucusu', weight: { cpu: 3, ram: 5, storage: 5 } }
      ]
    },
    {
      id: 'traffic',
      title: 'Beklenen günlük ziyaretçi/kullanıcı sayısı?',
      icon: '👥',
      options: [
        { id: 'low', label: '1-1,000 kişi', weight: { cpu: 1, ram: 1, storage: 1 } },
        { id: 'medium', label: '1,000-10,000 kişi', weight: { cpu: 2, ram: 3, storage: 2 } },
        { id: 'high', label: '10,000-100,000 kişi', weight: { cpu: 4, ram: 4, storage: 3 } },
        { id: 'enterprise', label: '100,000+ kişi', weight: { cpu: 5, ram: 5, storage: 5 } }
      ]
    },
    {
      id: 'budget',
      title: 'Aylık bütçe aralığınız nedir?',
      icon: '💰',
      options: [
        { id: 'budget', label: '₺50-200', weight: { cpu: 1, ram: 1, storage: 1 } },
        { id: 'standard', label: '₺200-500', weight: { cpu: 2, ram: 3, storage: 2 } },
        { id: 'premium', label: '₺500-1000', weight: { cpu: 3, ram: 4, storage: 3 } },
        { id: 'enterprise', label: '₺1000+', weight: { cpu: 5, ram: 5, storage: 5 } }
      ]
    },
    {
      id: 'features',
      title: 'Hangi özellikler sizin için önemli?',
      icon: '⚡',
      multiple: true,
      options: [
        { id: 'performance', label: 'Yüksek Performans', weight: { cpu: 2, ram: 2, storage: 1 } },
        { id: 'reliability', label: 'Güvenilirlik', weight: { cpu: 1, ram: 1, storage: 2 } },
        { id: 'scalability', label: 'Ölçeklenebilirlik', weight: { cpu: 2, ram: 3, storage: 2 } },
        { id: 'support', label: '7/24 Destek', weight: { cpu: 0, ram: 0, storage: 0 } },
        { id: 'security', label: 'Güvenlik', weight: { cpu: 1, ram: 1, storage: 3 } }
      ]
    }
  ];

  const serverOptions = [
    {
      id: 'shared',
      name: 'Paylaşımlı Hosting',
      category: 'web_hosting',
      price: 29,
      cpu: 1,
      ram: 1,
      storage: 2,
      description: 'Küçük web siteleri için ekonomik çözüm',
      features: ['cPanel', 'SSL Sertifikası', 'E-posta Hesapları'],
      icon: '🌐'
    },
    {
      id: 'vds_basic',
      name: 'VDS Başlangıç',
      category: 'vds',
      price: 99,
      cpu: 2,
      ram: 3,
      storage: 3,
      description: 'Orta ölçekli projeler için VDS çözümü',
      features: ['Root Erişim', 'SSD Disk', 'DDoS Koruması'],
      icon: '💻'
    },
    {
      id: 'vds_pro',
      name: 'VDS Profesyonel',
      category: 'vds',
      price: 199,
      cpu: 3,
      ram: 4,
      storage: 4,
      description: 'Yüksek performans gerektiren projeler için',
      features: ['NVMe SSD', 'Gelişmiş İzleme', 'Otomatik Yedekleme'],
      icon: '🚀'
    },
    {
      id: 'game_minecraft',
      name: 'Minecraft Sunucusu',
      category: 'gaming',
      price: 149,
      cpu: 4,
      ram: 4,
      storage: 2,
      description: 'Optimize edilmiş Minecraft hosting',
      features: ['Plugin Desteği', 'Mod Desteği', 'Anti-DDoS'],
      icon: '⛏️'
    },
    {
      id: 'dedicated',
      name: 'Dedicated Server',
      category: 'dedicated',
      price: 599,
      cpu: 5,
      ram: 5,
      storage: 5,
      description: 'Enterprise seviye çözümler',
      features: ['Tam Kontrol', 'Premium Donanım', 'SLA Garantisi'],
      icon: '🏢'
    }
  ];

  const calculateRecommendation = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      let totalWeights = { cpu: 0, ram: 0, storage: 0 };
      
      // Calculate total weights based on answers
      Object.values(answers).forEach(answerData => {
        if (Array.isArray(answerData)) {
          // Multiple selection
          answerData.forEach(answer => {
            const option = questions.flatMap(q => q.options).find(opt => opt.id === answer);
            if (option) {
              totalWeights.cpu += option.weight.cpu;
              totalWeights.ram += option.weight.ram;
              totalWeights.storage += option.weight.storage;
            }
          });
        } else {
          // Single selection
          const option = questions.flatMap(q => q.options).find(opt => opt.id === answerData);
          if (option) {
            totalWeights.cpu += option.weight.cpu;
            totalWeights.ram += option.weight.ram;
            totalWeights.storage += option.weight.storage;
          }
        }
      });

      // Find best matching server
      let bestMatch = null;
      let bestScore = -1;

      serverOptions.forEach(server => {
        const score = Math.abs(server.cpu - totalWeights.cpu) + 
                     Math.abs(server.ram - totalWeights.ram) + 
                     Math.abs(server.storage - totalWeights.storage);
        
        if (bestScore === -1 || score < bestScore) {
          bestScore = score;
          bestMatch = server;
        }
      });

      setRecommendation({
        ...bestMatch,
        confidenceScore: Math.max(85, 100 - (bestScore * 5)),
        reasonings: generateReasonings(answers, bestMatch)
      });
      
      setIsAnalyzing(false);
    }, 2000);
  };

  const generateReasonings = (answers, server) => {
    const reasonings = [];
    
    if (answers.purpose === 'gaming' && server.category === 'gaming') {
      reasonings.push('Oyun sunucusu ihtiyacınız için optimize edilmiş çözüm');
    }
    
    if (answers.traffic === 'high' || answers.traffic === 'enterprise') {
      reasonings.push('Yüksek trafik beklentiniz için yeterli kaynak kapasitesi');
    }
    
    if (answers.budget === 'budget' && server.price <= 200) {
      reasonings.push('Bütçenize uygun ekonomik çözüm');
    }

    return reasonings.length > 0 ? reasonings : ['İhtiyaçlarınıza en uygun genel çözüm'];
  };

  const handleAnswer = (questionId, optionId) => {
    const question = questions.find(q => q.id === questionId);
    
    if (question.multiple) {
      const currentAnswers = answers[questionId] || [];
      const newAnswers = currentAnswers.includes(optionId)
        ? currentAnswers.filter(id => id !== optionId)
        : [...currentAnswers, optionId];
      
      setAnswers({ ...answers, [questionId]: newAnswers });
    } else {
      setAnswers({ ...answers, [questionId]: optionId });
      
      // Auto advance to next question
      setTimeout(() => {
        if (currentStep < questions.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          calculateRecommendation();
        }
      }, 500);
    }
  };

  const resetRecommendation = () => {
    setCurrentStep(0);
    setAnswers({});
    setRecommendation(null);
    setIsAnalyzing(false);
  };

  if (isAnalyzing) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-purple-600/20 rounded-full px-6 py-3 mb-6">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-purple-400 text-sm font-medium">🤖 AI Analiz Yapıyor</span>
              </div>
              
              <h2 className="text-4xl font-bold text-white mb-6">
                İhtiyaçlarınız Analiz Ediliyor...
              </h2>
              
              <p className="text-gray-300 text-lg mb-8">
                Verdiğiniz cevaplar AI algoritması ile işleniyor ve size en uygun sunucu önerisi hazırlanıyor.
              </p>
            </div>

            {/* AI Analysis Animation */}
            <div className="relative">
              <div className="w-32 h-32 mx-auto mb-8">
                <div className="w-full h-full rounded-full border-4 border-purple-600 border-t-transparent animate-spin"></div>
                <div className="absolute inset-4 rounded-full border-4 border-blue-600 border-b-transparent animate-spin animate-reverse"></div>
                <div className="absolute inset-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 animate-pulse"></div>
              </div>
              
              <div className="space-y-3">
                {[
                  'Performans gereksinimleriniz hesaplanıyor...',
                  'Bütçe optimizasyonu yapılıyor...',
                  'En uygun sunucu seçenekleri filtreleniyor...',
                  'Önerileriniz hazırlanıyor...'
                ].map((text, index) => (
                  <div key={index} className={`text-gray-400 text-sm transition-opacity duration-1000 ${index <= Math.floor(Date.now() / 500) % 4 ? 'opacity-100' : 'opacity-30'}`}>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (recommendation) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12">
              <div className="inline-flex items-center space-x-2 bg-green-600/20 rounded-full px-6 py-3 mb-6">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-medium">✅ Analiz Tamamlandı</span>
              </div>
              
              <h2 className="text-4xl font-bold text-white mb-6">
                AI Öneriniz Hazır!
              </h2>
              
              <p className="text-gray-300 text-lg mb-8">
                İhtiyaçlarınıza %{recommendation.confidenceScore} uygunlukla eşleşen çözümümüz
              </p>
            </div>

            {/* Recommendation Card */}
            <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-500/50 mb-8">
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4">{recommendation.icon}</div>
                <CardTitle className="text-2xl text-white mb-2">{recommendation.name}</CardTitle>
                <CardDescription className="text-gray-300 text-lg">{recommendation.description}</CardDescription>
                
                <div className="flex items-center justify-center mt-4">
                  <span className="text-4xl font-bold text-purple-400">₺{recommendation.price}</span>
                  <span className="text-gray-400 ml-2">/ay</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Confidence Score */}
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-2">AI Güven Skoru</div>
                  <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                    <div 
                      className="h-3 bg-gradient-to-r from-green-400 to-blue-400 rounded-full transition-all duration-1000"
                      style={{ width: `${recommendation.confidenceScore}%` }}
                    ></div>
                  </div>
                  <div className="text-green-400 font-semibold">%{recommendation.confidenceScore} Uygunluk</div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Dahil Özellikler</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {recommendation.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="bg-gray-700 text-gray-300">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* AI Reasonings */}
                <div>
                  <h4 className="text-white font-semibold mb-3">AI Analiz Sonuçları</h4>
                  <div className="space-y-2">
                    {recommendation.reasonings.map((reason, index) => (
                      <div key={index} className="flex items-start space-x-2 text-left">
                        <div className="text-green-400 mt-1">✓</div>
                        <span className="text-gray-300 text-sm">{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                    🚀 Hemen Başla
                  </Button>
                  <Button variant="outline" onClick={resetRecommendation} className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700">
                    🔄 Yeniden Analiz Et
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Alternative Options */}
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-4">
                Başka seçenekleri de incelemek ister misiniz?
              </p>
              <Button variant="ghost" className="text-purple-400 hover:text-purple-300">
                Tüm Planları Görüntüle →
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-purple-600/20 rounded-full px-6 py-3 mb-6">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-purple-400 text-sm font-medium">🤖 AI Destekli Öneri Sistemi</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Size <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Özel Sunucu</span> Önerelim
            </h2>
            
            <p className="text-xl text-gray-300 mb-8">
              Sadece 4 basit soruda ihtiyaçlarınızı anlayıp, AI ile en uygun çözümü buluyoruz
            </p>

            {/* Progress */}
            <div className="flex items-center justify-center space-x-2 mb-8">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index <= currentStep ? 'bg-purple-600' : 'bg-gray-600'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Question Card */}
          <Card className="bg-gray-900/80 border-gray-700 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <div className="text-6xl mb-4">{currentQuestion.icon}</div>
              <CardTitle className="text-2xl text-white">{currentQuestion.title}</CardTitle>
              <div className="text-sm text-gray-400 mt-2">
                Soru {currentStep + 1} / {questions.length}
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid gap-3">
                {currentQuestion.options.map((option) => (
                  <Button
                    key={option.id}
                    variant="outline"
                    onClick={() => handleAnswer(currentQuestion.id, option.id)}
                    className={`p-4 h-auto text-left justify-start border-2 transition-all duration-200 ${
                      (currentQuestion.multiple 
                        ? answers[currentQuestion.id]?.includes(option.id)
                        : answers[currentQuestion.id] === option.id)
                        ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                        : 'border-gray-600 hover:border-gray-500 text-gray-300 hover:bg-gray-800/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        (currentQuestion.multiple 
                          ? answers[currentQuestion.id]?.includes(option.id)
                          : answers[currentQuestion.id] === option.id)
                          ? 'border-purple-500 bg-purple-500'
                          : 'border-gray-500'
                      }`}>
                        {(currentQuestion.multiple 
                          ? answers[currentQuestion.id]?.includes(option.id)
                          : answers[currentQuestion.id] === option.id) && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                        )}
                      </div>
                      <span>{option.label}</span>
                    </div>
                  </Button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="text-gray-400 hover:text-white"
                >
                  ← Önceki
                </Button>

                {currentQuestion.multiple && (
                  <Button
                    onClick={() => {
                      if (currentStep < questions.length - 1) {
                        setCurrentStep(currentStep + 1);
                      } else {
                        calculateRecommendation();
                      }
                    }}
                    disabled={!answers[currentQuestion.id] || answers[currentQuestion.id].length === 0}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    {currentStep === questions.length - 1 ? '🤖 AI Analizi Başlat' : 'Sonraki →'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AIServerRecommendation;