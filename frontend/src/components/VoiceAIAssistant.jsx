import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const VoiceAIAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'tr-TR';

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setTranscript(finalTranscript);
          processVoiceCommand(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
    }

    // Initialize Speech Synthesis
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }

    // Simulate voice level animation
    const levelInterval = setInterval(() => {
      if (isListening) {
        setVoiceLevel(Math.random() * 100);
      } else {
        setVoiceLevel(0);
      }
    }, 100);

    return () => clearInterval(levelInterval);
  }, [isListening]);

  const processVoiceCommand = async (command) => {
    setIsProcessing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const response = generateAIResponse(command.toLowerCase());
    
    setConversationHistory(prev => [
      ...prev,
      { type: 'user', text: command, timestamp: Date.now() },
      { type: 'ai', text: response, timestamp: Date.now() + 1 }
    ]);
    
    setAiResponse(response);
    speakResponse(response);
    setIsProcessing(false);
  };

  const generateAIResponse = (command) => {
    const responses = {
      // Sunucu yönetimi
      'sunucu durumu': 'Tüm sunucularınız çevrimiçi. İstanbul veri merkezinde 8 sunucu %67 ortalama yük ile çalışıyor.',
      'performans raporu': 'Son 24 saatte ortalama uptime %99.98. CPU kullanımı normal seviyede, hiçbir kritik uyarı yok.',
      'yük durumu': 'Mevcut sistemde en yüksek yük %89 ile Game-01 sunucusunda. Diğer sunucular optimal seviyede.',
      
      // Fiyatlandırma
      'fiyat listesi': 'VDS paketlerimiz 99 TL\'den başlıyor. En popüler paket aylık 249 TL. Size özel indirim uygulayabilirim.',
      'en uygun paket': 'İhtiyaçlarınıza göre Profesyonel VDS paketini öneriyorum. 4 CPU, 8GB RAM ile 199 TL.',
      
      // Destek
      'destek talebi': 'Destek talebinizi kaydetiyorum. Teknik ekibimiz 5 dakika içinde sizinle iletişime geçecek.',
      'yedekleme durumu': 'Tüm verileriniz son 2 saat içinde yedeklendi. Otomatik yedekleme sistemi aktif çalışıyor.',
      
      // Genel
      'merhaba': 'Merhaba! Ben Limithane AI asistanıyım. Size nasıl yardımcı olabilirim? Sunucu durumu, fiyatlar veya teknik destek konularında sorunuz varsa çekinmeyin.',
      'teşekkürler': 'Rica ederim! Başka bir konuda yardımcı olmaya hazırım. Sesli komutlarınızı bekliyorum.',
      
      default: 'Anladığım kadarıyla hosting hizmetlerimiz hakkında bilgi almak istiyorsunuz. Size 7/24 canlı destek, sunucu yönetimi veya fiyatlandırma konularında yardımcı olabilirim. Lütfen sorunuzu daha detaylı sorar mısınız?'
    };

    // Find matching response
    for (const [key, response] of Object.entries(responses)) {
      if (key !== 'default' && command.includes(key)) {
        return response;
      }
    }
    
    return responses.default;
  };

  const speakResponse = (text) => {
    if (synthRef.current) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'tr-TR';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      
      // Try to find a Turkish voice
      const voices = synthRef.current.getVoices();
      const turkishVoice = voices.find(voice => voice.lang.startsWith('tr'));
      if (turkishVoice) {
        utterance.voice = turkishVoice;
      }
      
      synthRef.current.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
      setTranscript('');
    }
  };

  const clearConversation = () => {
    setConversationHistory([]);
    setTranscript('');
    setAiResponse('');
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">🎙️ Dünya İlk Sesli AI Asistan</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Sesli AI Hosting Asistanı
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            Hosting hizmetlerinizi sesli komutlarla yönetin! Türkçe konuşarak sunucu durumunu sorgulayın, 
            <span className="text-green-400 font-semibold"> destek talep edin ve anlık yanıt alın.</span>
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Voice Interface */}
          <div className="space-y-8">
            {/* Main Voice Control */}
            <Card className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-500/50">
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl mb-4">🎙️ Sesli Komut Merkezi</CardTitle>
              </CardHeader>
              
              <CardContent className="text-center space-y-6">
                {/* Voice Visualizer */}
                <div className="relative w-48 h-48 mx-auto">
                  {/* Outer rings */}
                  <div className={`absolute inset-0 rounded-full border-4 transition-all duration-300 ${
                    isListening ? 'border-green-400 animate-pulse' : 'border-gray-600'
                  }`}></div>
                  <div className={`absolute inset-4 rounded-full border-2 transition-all duration-500 ${
                    isListening ? 'border-blue-400 animate-pulse' : 'border-gray-700'
                  }`} style={{ animationDelay: '0.2s' }}></div>
                  <div className={`absolute inset-8 rounded-full border-2 transition-all duration-700 ${
                    isListening ? 'border-purple-400 animate-pulse' : 'border-gray-800'
                  }`} style={{ animationDelay: '0.4s' }}></div>

                  {/* Center microphone */}
                  <div className={`absolute inset-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isListening 
                      ? 'bg-gradient-to-r from-green-500 to-blue-500 shadow-2xl shadow-green-500/50' 
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}>
                    <div className="text-4xl">
                      {isListening ? '🎙️' : '🎤'}
                    </div>
                  </div>

                  {/* Voice level indicator */}
                  {isListening && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div 
                        className="absolute rounded-full bg-green-400/30 animate-ping"
                        style={{ 
                          width: `${Math.min(voiceLevel * 2 + 100, 200)}px`,
                          height: `${Math.min(voiceLevel * 2 + 100, 200)}px`
                        }}
                      ></div>
                    </div>
                  )}
                </div>

                <Button
                  onClick={toggleListening}
                  className={`px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 ${
                    isListening
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white'
                  }`}
                >
                  {isListening ? '⏹️ Dinlemeyi Durdur' : '🎙️ Konuşmaya Başla'}
                </Button>

                {isListening && (
                  <p className="text-green-400 animate-pulse">
                    🔊 Dinliyorum... Lütfen konuşun
                  </p>
                )}

                {transcript && (
                  <div className="bg-gray-800/50 rounded-lg p-4 border-l-4 border-blue-400">
                    <p className="text-blue-300 text-sm">Söyledikleriniz:</p>
                    <p className="text-white font-medium">"{transcript}"</p>
                  </div>
                )}

                {isProcessing && (
                  <div className="flex items-center justify-center space-x-2 text-purple-400">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <span className="ml-2">AI işliyor...</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Commands */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">🚀 Hızlı Komutlar</CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Sunucu durumu',
                    'Performans raporu',
                    'Yük durumu',
                    'Fiyat listesi',
                    'En uygun paket',
                    'Destek talebi',
                    'Yedekleme durumu',
                    'Uptime raporu'
                  ].map((command, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700 text-sm py-2 px-3"
                      onClick={() => processVoiceCommand(command)}
                    >
                      "{command}"
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Conversation History */}
          <div className="space-y-8">
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">💬 Konuşma Geçmişi</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearConversation}
                  className="border-gray-600 text-gray-400 hover:bg-gray-700"
                >
                  🗑️ Temizle
                </Button>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {conversationHistory.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-4">🤖</div>
                      <p className="text-gray-400">
                        Henüz konuşma başlamadı. Sesli komut vererek başlayın!
                      </p>
                    </div>
                  ) : (
                    conversationHistory.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-700 text-gray-100'
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            <span>{message.type === 'user' ? '👤' : '🤖'}</span>
                            <span className="text-xs opacity-70">
                              {new Date(message.timestamp).toLocaleTimeString('tr-TR')}
                            </span>
                          </div>
                          <p className="text-sm">{message.text}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* AI Capabilities */}
            <Card className="bg-purple-900/30 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>🧠</span>
                  <span>AI Yetenekleri</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Sunucu Yönetimi',
                      desc: 'Sunucu durumu, performans ve yük kontrolü',
                      icon: '🖥️'
                    },
                    {
                      title: 'Fiyat Danışmanlığı',
                      desc: 'Paket önerileri ve fiyat bilgilendirme',
                      icon: '💰'
                    },
                    {
                      title: 'Teknik Destek',
                      desc: 'Anlık problemçözme ve destek yönlendirme',
                      icon: '🔧'
                    },
                    {
                      title: 'Sistem Analizi',
                      desc: 'Performans raporları ve optimizasyon önerileri',
                      icon: '📊'
                    }
                  ].map((capability, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-800/30 rounded-lg">
                      <span className="text-2xl">{capability.icon}</span>
                      <div>
                        <h4 className="text-white font-semibold text-sm">{capability.title}</h4>
                        <p className="text-gray-400 text-xs">{capability.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30">
                  <h4 className="text-purple-300 font-semibold mb-2">🎯 Pro İpucu:</h4>
                  <p className="text-gray-300 text-sm">
                    "Merhaba", "Sunucu durumu nedir?", "En uygun paket hangisi?" 
                    gibi doğal dille konuşabilirsiniz. AI sizi anlayacaktır!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceAIAssistant;