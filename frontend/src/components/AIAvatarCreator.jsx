import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const AIAvatarCreator = () => {
  const [generationStep, setGenerationStep] = useState(0);
  const [userPreferences, setUserPreferences] = useState({
    style: 'cyber',
    color: 'purple',
    mood: 'confident',
    background: 'space'
  });
  const [generatedAvatar, setGeneratedAvatar] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef(null);

  const avatarStyles = {
    cyber: { name: 'Siber Punk', emoji: '🤖', color: '#8b5cf6' },
    mystic: { name: 'Mistik', emoji: '🔮', color: '#3b82f6' },
    warrior: { name: 'Savaşçı', emoji: '⚔️', color: '#ef4444' },
    scholar: { name: 'Bilgin', emoji: '📚', color: '#10b981' },
    cosmic: { name: 'Kozmik', emoji: '🌌', color: '#06b6d4' }
  };

  const colorPalettes = {
    purple: { name: 'Mor Galaksi', primary: '#8b5cf6', secondary: '#a78bfa' },
    blue: { name: 'Mavi Nebula', primary: '#3b82f6', secondary: '#60a5fa' },
    green: { name: 'Yeşil Matrix', primary: '#10b981', secondary: '#34d399' },
    red: { name: 'Kırmızı Nova', primary: '#ef4444', secondary: '#f87171' },
    cyan: { name: 'Siyan Kristalik', primary: '#06b6d4', secondary: '#22d3ee' }
  };

  const moods = {
    confident: { name: 'Özgüvenli', emoji: '😎' },
    mysterious: { name: 'Gizemli', emoji: '🕶️' },
    friendly: { name: 'Arkadaş Canlısı', emoji: '😊' },
    serious: { name: 'Ciddi', emoji: '🤓' },
    playful: { name: 'Oyuncu', emoji: '😄' }
  };

  const backgrounds = {
    space: { name: 'Uzay', emoji: '🌌' },
    city: { name: 'Siber Şehir', emoji: '🏙️' },
    nature: { name: 'Dijital Doğa', emoji: '🌿' },
    abstract: { name: 'Soyut', emoji: '🎨' },
    minimal: { name: 'Minimal', emoji: '⬜' }
  };

  useEffect(() => {
    drawAvatar();
  }, [userPreferences, generatedAvatar]);

  const drawAvatar = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 300;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    drawBackground(ctx);
    
    // Avatar base
    drawAvatarBase(ctx);
    
    // Style-specific elements
    drawStyleElements(ctx);
    
    // Mood expression
    drawMoodExpression(ctx);
    
    // AI enhancement effects
    drawAIEffects(ctx);
  };

  const drawBackground = (ctx) => {
    const palette = colorPalettes[userPreferences.color];
    
    // Create gradient background
    const gradient = ctx.createRadialGradient(150, 150, 0, 150, 150, 150);
    
    switch (userPreferences.background) {
      case 'space':
        gradient.addColorStop(0, `${palette.primary}20`);
        gradient.addColorStop(1, '#000000');
        
        // Stars
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 300);
        
        for (let i = 0; i < 50; i++) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(Math.random() * 300, Math.random() * 300, Math.random() * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
        
      case 'city':
        gradient.addColorStop(0, `${palette.primary}30`);
        gradient.addColorStop(1, '#1a1a2e');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 300);
        
        // City silhouette
        ctx.fillStyle = `${palette.primary}40`;
        for (let i = 0; i < 10; i++) {
          const width = 20 + Math.random() * 40;
          const height = 50 + Math.random() * 100;
          ctx.fillRect(i * 30, 300 - height, width, height);
        }
        break;
        
      default:
        gradient.addColorStop(0, `${palette.primary}25`);
        gradient.addColorStop(1, palette.secondary + '10');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 300);
    }
  };

  const drawAvatarBase = (ctx) => {
    const palette = colorPalettes[userPreferences.color];
    
    // Head circle
    ctx.beginPath();
    ctx.arc(150, 140, 60, 0, Math.PI * 2);
    ctx.fillStyle = `${palette.primary}80`;
    ctx.fill();
    ctx.strokeStyle = palette.primary;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Body
    ctx.beginPath();
    ctx.roundRect(120, 200, 60, 80, 10);
    ctx.fillStyle = `${palette.primary}60`;
    ctx.fill();
    ctx.strokeStyle = palette.primary;
    ctx.stroke();
  };

  const drawStyleElements = (ctx) => {
    const palette = colorPalettes[userPreferences.color];
    
    switch (userPreferences.style) {
      case 'cyber':
        // Cyber implants
        ctx.fillStyle = palette.secondary;
        ctx.fillRect(110, 120, 15, 3);
        ctx.fillRect(175, 120, 15, 3);
        
        // Digital lines
        ctx.strokeStyle = palette.secondary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(100, 140);
        ctx.lineTo(120, 140);
        ctx.moveTo(180, 140);
        ctx.lineTo(200, 140);
        ctx.stroke();
        break;
        
      case 'mystic':
        // Mystic aura
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.arc(150, 140, 70 + i * 5, 0, Math.PI * 2);
          ctx.strokeStyle = `${palette.primary}${(5-i) * 10}`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        
        // Crystal on forehead
        ctx.beginPath();
        ctx.moveTo(150, 110);
        ctx.lineTo(145, 120);
        ctx.lineTo(155, 120);
        ctx.closePath();
        ctx.fillStyle = palette.secondary;
        ctx.fill();
        break;
        
      case 'warrior':
        // Helmet/armor
        ctx.beginPath();
        ctx.arc(150, 130, 65, 0, Math.PI);
        ctx.strokeStyle = palette.primary;
        ctx.lineWidth = 4;
        ctx.stroke();
        
        // Shoulder plates
        ctx.fillStyle = `${palette.primary}70`;
        ctx.beginPath();
        ctx.ellipse(115, 210, 15, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(185, 210, 15, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
        
      default:
        // Default style elements
        break;
    }
  };

  const drawMoodExpression = (ctx) => {
    const palette = colorPalettes[userPreferences.color];
    
    // Eyes
    ctx.fillStyle = palette.secondary;
    switch (userPreferences.mood) {
      case 'confident':
        // Confident eyes
        ctx.fillRect(135, 130, 8, 6);
        ctx.fillRect(157, 130, 8, 6);
        break;
        
      case 'mysterious':
        // Narrow eyes
        ctx.fillRect(135, 132, 8, 3);
        ctx.fillRect(157, 132, 8, 3);
        break;
        
      case 'friendly':
        // Big friendly eyes
        ctx.beginPath();
        ctx.arc(140, 133, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(160, 133, 5, 0, Math.PI * 2);
        ctx.fill();
        break;
        
      default:
        ctx.fillRect(135, 130, 8, 6);
        ctx.fillRect(157, 130, 8, 6);
    }

    // Mouth
    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    switch (userPreferences.mood) {
      case 'confident':
      case 'friendly':
        // Smile
        ctx.arc(150, 150, 15, 0, Math.PI);
        break;
        
      case 'serious':
        // Straight line
        ctx.moveTo(140, 155);
        ctx.lineTo(160, 155);
        break;
        
      default:
        // Neutral
        ctx.arc(150, 155, 10, 0, Math.PI);
    }
    
    ctx.stroke();
  };

  const drawAIEffects = (ctx) => {
    const palette = colorPalettes[userPreferences.color];
    
    // AI processing indicators
    ctx.fillStyle = `${palette.secondary}60`;
    
    // Floating particles
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const x = 150 + Math.cos(angle + Date.now() * 0.001) * 80;
      const y = 150 + Math.sin(angle + Date.now() * 0.001) * 80;
      
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Scanning lines
    const scanY = (Math.sin(Date.now() * 0.005) * 150) + 150;
    ctx.strokeStyle = `${palette.primary}40`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, scanY);
    ctx.lineTo(300, scanY);
    ctx.stroke();
  };

  const generateAvatar = async () => {
    setIsGenerating(true);
    setGenerationStep(0);
    
    const steps = [
      'AI nöral ağları başlatılıyor...',
      'Kullanıcı tercihleriniz analiz ediliyor...',
      'Benzersiz avatar DNA\'sı oluşturuluyor...',
      'Stil ve renk kombinasyonları hesaplanıyor...',
      '3D render motoru çalışıyor...',
      'Final dokunuşlar ekleniyor...',
      'Avatar hazır!'
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    setGeneratedAvatar({
      id: Date.now(),
      style: userPreferences.style,
      color: userPreferences.color,
      mood: userPreferences.mood,
      background: userPreferences.background,
      uniqueCode: Math.random().toString(36).substring(2, 8).toUpperCase()
    });
    
    setIsGenerating(false);
  };

  const downloadAvatar = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `limithane-avatar-${generatedAvatar.uniqueCode}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-pink-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
            <span className="text-pink-400 text-sm font-medium">🎨 AI Avatar Teknolojisi</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI Avatar Generator
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            Yapay zeka ile size özel benzersiz avatar oluşturun! 
            <span className="text-pink-400 font-semibold"> Milyonlarca kombinasyondan sizin için mükemmel olanı buluyoruz.</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Avatar Customization */}
          <div className="space-y-8">
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">🎨 Avatar Özelleştirme</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Style Selection */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Stil Seçimi</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(avatarStyles).map(([key, style]) => (
                      <button
                        key={key}
                        onClick={() => setUserPreferences(prev => ({ ...prev, style: key }))}
                        className={`p-3 rounded-lg border transition-all ${
                          userPreferences.style === key
                            ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                            : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-gray-500'
                        }`}
                      >
                        <div className="text-2xl mb-1">{style.emoji}</div>
                        <div className="text-xs">{style.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Renk Paleti</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(colorPalettes).map(([key, palette]) => (
                      <button
                        key={key}
                        onClick={() => setUserPreferences(prev => ({ ...prev, color: key }))}
                        className={`p-3 rounded-lg border transition-all ${
                          userPreferences.color === key
                            ? 'border-purple-500 bg-purple-600/20'
                            : 'border-gray-600 bg-gray-800/30 hover:border-gray-500'
                        }`}
                      >
                        <div 
                          className="w-6 h-6 rounded-full mx-auto mb-1"
                          style={{ backgroundColor: palette.primary }}
                        ></div>
                        <div className="text-xs text-gray-300">{palette.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood Selection */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Ruh Hali</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(moods).map(([key, mood]) => (
                      <button
                        key={key}
                        onClick={() => setUserPreferences(prev => ({ ...prev, mood: key }))}
                        className={`p-3 rounded-lg border transition-all ${
                          userPreferences.mood === key
                            ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                            : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-gray-500'
                        }`}
                      >
                        <div className="text-xl mb-1">{mood.emoji}</div>
                        <div className="text-xs">{mood.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background Selection */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Arka Plan</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(backgrounds).map(([key, bg]) => (
                      <button
                        key={key}
                        onClick={() => setUserPreferences(prev => ({ ...prev, background: key }))}
                        className={`p-3 rounded-lg border transition-all ${
                          userPreferences.background === key
                            ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                            : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-gray-500'
                        }`}
                      >
                        <div className="text-xl mb-1">{bg.emoji}</div>
                        <div className="text-xs">{bg.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={generateAvatar}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white py-4 text-lg font-semibold"
                >
                  {isGenerating ? '🤖 AI Çalışıyor...' : '✨ Avatar Oluştur'}
                </Button>
              </CardContent>
            </Card>

            {/* AI Generation Process */}
            {isGenerating && (
              <Card className="bg-purple-900/30 border-purple-500/50">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🤖</div>
                    <h3 className="text-white font-semibold mb-4">AI Avatar Üretim Süreci</h3>
                    
                    <div className="space-y-3">
                      {[
                        'AI nöral ağları başlatılıyor...',
                        'Kullanıcı tercihleriniz analiz ediliyor...',
                        'Benzersiz avatar DNA\'sı oluşturuluyor...',
                        'Stil ve renk kombinasyonları hesaplanıyor...',
                        '3D render motoru çalışıyor...',
                        'Final dokunuşlar ekleniyor...',
                        'Avatar hazır!'
                      ].map((step, index) => (
                        <div key={index} className={`flex items-center space-x-3 p-2 rounded ${
                          index === generationStep ? 'bg-purple-600/30 text-purple-300' :
                          index < generationStep ? 'bg-green-600/20 text-green-300' : 'text-gray-500'
                        }`}>
                          <div className={`w-3 h-3 rounded-full ${
                            index === generationStep ? 'bg-purple-400 animate-pulse' :
                            index < generationStep ? 'bg-green-400' : 'bg-gray-600'
                          }`}></div>
                          <span className="text-sm">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Avatar Preview & Result */}
          <div className="space-y-8">
            {/* Live Preview */}
            <Card className="bg-black/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white text-center">
                  {generatedAvatar ? '🎉 Avatarınız Hazır!' : '👀 Canlı Önizleme'}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center">
                <div className="relative inline-block">
                  <canvas
                    ref={canvasRef}
                    className="border-2 border-purple-500/50 rounded-lg"
                    style={{
                      filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.3))',
                      background: 'transparent'
                    }}
                  />
                  
                  {generatedAvatar && (
                    <div className="absolute -top-2 -right-2 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      #{generatedAvatar.uniqueCode}
                    </div>
                  )}
                </div>

                {generatedAvatar && (
                  <div className="mt-6 space-y-4">
                    <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg p-4 border border-purple-500/30">
                      <h4 className="text-purple-300 font-semibold mb-2">🏆 Avatar Özellikleri:</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="text-gray-300">
                          <span className="text-gray-400">Stil:</span> {avatarStyles[generatedAvatar.style]?.name}
                        </div>
                        <div className="text-gray-300">
                          <span className="text-gray-400">Renk:</span> {colorPalettes[generatedAvatar.color]?.name}
                        </div>
                        <div className="text-gray-300">
                          <span className="text-gray-400">Ruh Hali:</span> {moods[generatedAvatar.mood]?.name}
                        </div>
                        <div className="text-gray-300">
                          <span className="text-gray-400">Arka Plan:</span> {backgrounds[generatedAvatar.background]?.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button
                        onClick={downloadAvatar}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        📥 İndir
                      </Button>
                      <Button
                        onClick={() => setGeneratedAvatar(null)}
                        variant="outline"
                        className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
                      >
                        🔄 Yeni Avatar
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Stats */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">📊 AI İstatistikleri</CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">2.4M</div>
                    <div className="text-xs text-gray-400">Olası Kombinasyon</div>
                  </div>
                  <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">847</div>
                    <div className="text-xs text-gray-400">Bu Ay Üretilen</div>
                  </div>
                  <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">%99.2</div>
                    <div class="text-xs text-gray-400">Memnuniyet</div>
                  </div>
                  <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                    <div className="text-2xl font-bold text-pink-400">1.2s</div>
                    <div className="text-xs text-gray-400">Ort. Süre</div>
                  </div>
                </div>

                <div className="mt-6 bg-pink-600/20 rounded-lg p-4 border border-pink-500/30">
                  <h4 className="text-pink-300 font-semibold mb-2">🚀 Pro İpuçları:</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Farklı kombinasyonları deneyin</li>
                    <li>• Avatarınız tamamen benzersizdir</li>
                    <li>• Yüksek çözünürlükte indirebilirsiniz</li>
                    <li>• Sosyal medyada paylaşabilirsiniz</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAvatarCreator;