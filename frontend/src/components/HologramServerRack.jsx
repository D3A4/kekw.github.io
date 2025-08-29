import React, { useRef, useEffect, useState } from 'react';
import { Card, CardContent } from './ui/card';

const HologramServerRack = () => {
  const canvasRef = useRef(null);
  const [selectedServer, setSelectedServer] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = 800;
    canvas.height = 600;

    // 3D Server Rack Data
    const servers = [
      { id: 1, name: 'Web-01', load: 65, temp: 42, status: 'online', y: 50, color: '#10b981' },
      { id: 2, name: 'DB-01', load: 78, temp: 45, status: 'online', y: 100, color: '#3b82f6' },
      { id: 3, name: 'Game-01', load: 89, temp: 48, status: 'warning', y: 150, color: '#f59e0b' },
      { id: 4, name: 'AI-01', load: 34, temp: 38, status: 'online', y: 200, color: '#8b5cf6' },
      { id: 5, name: 'Cache-01', load: 56, temp: 41, status: 'online', y: 250, color: '#06b6d4' },
      { id: 6, name: 'Storage-01', load: 23, temp: 36, status: 'online', y: 300, color: '#10b981' },
      { id: 7, name: 'Backup-01', load: 12, temp: 34, status: 'online', y: 350, color: '#6b7280' },
      { id: 8, name: 'Monitor-01', load: 45, temp: 39, status: 'online', y: 400, color: '#ec4899' }
    ];

    let animationFrame;
    let time = 0;

    const drawHologram = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Hologram background effect
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.05)');
      gradient.addColorStop(1, 'rgba(139, 92, 246, 0.1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 3D Server Rack Frame
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#8b5cf6';
      ctx.shadowBlur = 10;

      // Rack frame (isometric view)
      const rackX = 200;
      const rackWidth = 400;
      const rackHeight = 450;
      
      // Front face
      ctx.beginPath();
      ctx.rect(rackX, 50, rackWidth, rackHeight);
      ctx.stroke();

      // 3D depth lines
      const depth = 50;
      ctx.beginPath();
      ctx.moveTo(rackX + rackWidth, 50);
      ctx.lineTo(rackX + rackWidth + depth, 50 - depth);
      ctx.lineTo(rackX + rackWidth + depth, rackHeight + 50 - depth);
      ctx.lineTo(rackX + rackWidth, rackHeight + 50);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rackX, 50);
      ctx.lineTo(rackX + depth, 50 - depth);
      ctx.lineTo(rackX + rackWidth + depth, 50 - depth);
      ctx.lineTo(rackX + rackWidth, 50);
      ctx.stroke();

      // Draw individual servers
      servers.forEach((server, index) => {
        const serverY = server.y;
        const serverHeight = 40;
        
        // Server hologram effect
        ctx.shadowColor = server.color;
        ctx.shadowBlur = 15;
        
        // Server front face
        ctx.fillStyle = `${server.color}${Math.floor(0.3 * 255).toString(16)}`;
        ctx.fillRect(rackX + 20, serverY, rackWidth - 40, serverHeight);
        
        ctx.strokeStyle = server.color;
        ctx.lineWidth = 1;
        ctx.strokeRect(rackX + 20, serverY, rackWidth - 40, serverHeight);

        // 3D server depth
        ctx.fillStyle = `${server.color}${Math.floor(0.2 * 255).toString(16)}`;
        ctx.beginPath();
        ctx.moveTo(rackX + rackWidth - 20, serverY);
        ctx.lineTo(rackX + rackWidth - 20 + 30, serverY - 30);
        ctx.lineTo(rackX + rackWidth - 20 + 30, serverY + serverHeight - 30);
        ctx.lineTo(rackX + rackWidth - 20, serverY + serverHeight);
        ctx.closePath();
        ctx.fill();

        // Server details
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Inter';
        ctx.shadowBlur = 0;
        ctx.fillText(server.name, rackX + 30, serverY + 15);
        ctx.fillText(`${server.load}% CPU`, rackX + 30, serverY + 30);
        
        // Temperature bar
        const tempBarWidth = 100;
        const tempPercent = server.temp / 60; // Assuming max 60°C
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(rackX + 150, serverY + 20, tempBarWidth, 8);
        
        const tempColor = server.temp > 45 ? '#ef4444' : server.temp > 40 ? '#f59e0b' : '#10b981';
        ctx.fillStyle = tempColor;
        ctx.fillRect(rackX + 150, serverY + 20, tempBarWidth * tempPercent, 8);

        // Load animation bars
        const loadBars = 5;
        for (let i = 0; i < loadBars; i++) {
          const barHeight = (server.load / 100) * 20 * (Math.sin(time * 0.1 + i * 0.5) * 0.3 + 1);
          ctx.fillStyle = server.color;
          ctx.fillRect(rackX + 300 + i * 8, serverY + 30 - barHeight, 6, barHeight);
        }

        // Power LED
        const ledBrightness = Math.sin(time * 0.2 + index) * 0.3 + 0.7;
        ctx.fillStyle = `rgba(16, 185, 129, ${ledBrightness})`;
        ctx.beginPath();
        ctx.arc(rackX + 380, serverY + 15, 4, 0, Math.PI * 2);
        ctx.fill();

        // Network activity dots
        for (let j = 0; j < 3; j++) {
          const activity = Math.sin(time * 0.3 + j + index) > 0.5;
          if (activity) {
            ctx.fillStyle = '#3b82f6';
            ctx.beginPath();
            ctx.arc(rackX + 360 + j * 8, serverY + 25, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Hologram scanning line effect
      const scanLineY = (Math.sin(time * 0.05) * 200) + 250;
      ctx.strokeStyle = `rgba(139, 92, 246, ${Math.sin(time * 0.1) * 0.5 + 0.5})`;
      ctx.lineWidth = 2;
      ctx.shadowColor = '#8b5cf6';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.moveTo(0, scanLineY);
      ctx.lineTo(canvas.width, scanLineY);
      ctx.stroke();

      // Particle effects
      for (let i = 0; i < 20; i++) {
        const x = (Math.sin(time * 0.02 + i) * 300) + 400;
        const y = (Math.cos(time * 0.03 + i * 0.7) * 200) + 300;
        const alpha = Math.sin(time * 0.1 + i) * 0.5 + 0.5;
        
        ctx.fillStyle = `rgba(139, 92, 246, ${alpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      time += 1;
      animationFrame = requestAnimationFrame(drawHologram);
    };

    drawHologram();

    const handleClick = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      servers.forEach(server => {
        if (x >= 200 && x <= 600 && y >= server.y && y <= server.y + 40) {
          setSelectedServer(server);
        }
      });
    };

    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('mouseenter', () => setIsHovering(true));
    canvas.addEventListener('mouseleave', () => setIsHovering(false));

    return () => {
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('mouseenter', () => setIsHovering(true));
      canvas.removeEventListener('mouseleave', () => setIsHovering(false));
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <span className="text-purple-400 text-sm font-medium">🔮 Dünya İlk Hologram Teknolojisi</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              3D Hologram Server Görselleştirme
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            Sunucularınızı gerçek zamanlı 3D hologram teknolojisi ile görüntüleyin. 
            <span className="text-purple-400 font-semibold"> Hosting sektöründe dünya ilk!</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Hologram Canvas */}
          <div className="relative">
            <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 relative overflow-hidden">
              <canvas
                ref={canvasRef}
                className="w-full h-auto max-w-full cursor-pointer"
                style={{ 
                  filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.4))',
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(75,0,130,0.2) 100%)'
                }}
              />
              
              {/* Hologram Effect Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-purple-400 to-transparent opacity-60 animate-pulse" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-60 animate-pulse" style={{animationDelay: '1.5s'}}></div>
              </div>

              {isHovering && (
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2 text-purple-300 text-sm">
                  🖱️ Sunuculara tıklayarak detaylara ulaşın
                </div>
              )}
            </div>

            {/* Hologram Controls */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <button className="bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/50 rounded-lg p-4 text-purple-300 text-sm transition-all">
                🔄 Döndür
              </button>
              <button className="bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/50 rounded-lg p-4 text-blue-300 text-sm transition-all">
                🔍 Yakınlaştır
              </button>
              <button className="bg-cyan-600/20 hover:bg-cyan-600/40 border border-cyan-500/50 rounded-lg p-4 text-cyan-300 text-sm transition-all">
                📊 Analiz
              </button>
            </div>
          </div>

          {/* Server Details Panel */}
          <div className="space-y-6">
            {selectedServer ? (
              <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/50">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse"></div>
                    <h3 className="text-2xl font-bold text-white">{selectedServer.name}</h3>
                    <span className="bg-green-600/20 text-green-300 px-2 py-1 rounded text-xs">
                      {selectedServer.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="text-center p-4 bg-black/30 rounded-lg">
                      <div className="text-3xl font-bold text-blue-400 mb-1">{selectedServer.load}%</div>
                      <div className="text-gray-400 text-sm">CPU Kullanımı</div>
                      <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div 
                          className="h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-1000"
                          style={{ width: `${selectedServer.load}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-black/30 rounded-lg">
                      <div className="text-3xl font-bold text-red-400 mb-1">{selectedServer.temp}°C</div>
                      <div className="text-gray-400 text-sm">Sıcaklık</div>
                      <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ${
                            selectedServer.temp > 45 ? 'bg-red-400' : 
                            selectedServer.temp > 40 ? 'bg-yellow-400' : 'bg-green-400'
                          }`}
                          style={{ width: `${(selectedServer.temp / 60) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <span className="text-gray-300">Network I/O</span>
                      <span className="text-green-400 font-semibold">847 MB/s</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <span className="text-gray-300">Memory Usage</span>
                      <span className="text-blue-400 font-semibold">12.4 GB / 32 GB</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <span className="text-gray-300">Active Connections</span>
                      <span className="text-purple-400 font-semibold">1,247</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <span className="text-gray-300">Uptime</span>
                      <span className="text-cyan-400 font-semibold">247 gün, 18 saat</span>
                    </div>
                  </div>

                  <div className="mt-6 flex space-x-3">
                    <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all">
                      🔧 Yönet
                    </button>
                    <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-all">
                      📊 Detaylar
                    </button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">🔮</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Hologram İnteraktif Mod</h3>
                  <p className="text-gray-400 mb-6">
                    Sol taraftaki 3D hologramdan herhangi bir sunucuya tıklayarak 
                    detaylı bilgilerini görüntüleyebilirsiniz.
                  </p>
                  <div className="bg-purple-600/20 rounded-lg p-4 border border-purple-500/30">
                    <h4 className="text-purple-300 font-semibold mb-2">🌟 Özellikler:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Gerçek zamanlı 3D görselleştirme</li>
                      <li>• İnteraktif sunucu seçimi</li>
                      <li>• Canlı performans metrikleri</li>
                      <li>• Holografik efektler</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Real-time Stats */}
            <Card className="bg-black/50 border-purple-500/30">
              <CardContent className="p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <span className="text-2xl mr-2">⚡</span>
                  Rack İstatistikleri
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">8/8</div>
                    <div className="text-gray-400 text-xs">Çevrimiçi</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">58%</div>
                    <div className="text-gray-400 text-xs">Ort. Yük</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">41°C</div>
                    <div className="text-gray-400 text-xs">Ort. Sıcaklık</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">99.9%</div>
                    <div className="text-gray-400 text-xs">Uptime</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HologramServerRack;