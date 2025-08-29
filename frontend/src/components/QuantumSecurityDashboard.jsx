import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const QuantumSecurityDashboard = () => {
  const [quantumState, setQuantumState] = useState('stable');
  const [encryptionLevel, setEncryptionLevel] = useState(0);
  const [quantumParticles, setQuantumParticles] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Generate quantum particles
    const particles = Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 800,
      y: Math.random() * 400,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * 3 + 1,
      phase: Math.random() * Math.PI * 2,
      entangled: Math.random() > 0.8,
      color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
    }));
    setQuantumParticles(particles);

    // Animate encryption level
    const encryptionInterval = setInterval(() => {
      setEncryptionLevel(prev => {
        const newLevel = prev + (Math.random() - 0.5) * 10;
        return Math.max(0, Math.min(100, newLevel));
      });
    }, 100);

    // Change quantum state randomly
    const stateInterval = setInterval(() => {
      const states = ['stable', 'superposition', 'entangled', 'coherent'];
      setQuantumState(states[Math.floor(Math.random() * states.length)]);
    }, 5000);

    return () => {
      clearInterval(encryptionInterval);
      clearInterval(stateInterval);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 400;

    let animationId;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Background quantum field
      const gradient = ctx.createRadialGradient(400, 200, 0, 400, 200, 400);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.05)');
      gradient.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw quantum particles
      quantumParticles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.phase += 0.1;

        // Boundary collision
        if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;

        // Quantum superposition effect
        const alpha = Math.sin(particle.phase) * 0.5 + 0.5;
        const size = particle.size * (Math.cos(particle.phase * 2) * 0.3 + 1);

        ctx.save();
        ctx.globalAlpha = alpha * 0.8;
        
        // Particle glow
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = particle.entangled ? 20 : 10;
        
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Entanglement lines
        if (particle.entangled && index % 5 === 0) {
          quantumParticles.forEach((other, otherIndex) => {
            if (otherIndex !== index && other.entangled) {
              const dx = other.x - particle.x;
              const dy = other.y - particle.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              
              if (distance < 150) {
                ctx.strokeStyle = `rgba(139, 92, 246, ${0.3 / (distance / 50)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
              }
            }
          });
        }

        ctx.restore();
      });

      // Quantum measurement wave
      const time = Date.now() * 0.003;
      ctx.strokeStyle = `rgba(16, 185, 129, ${Math.sin(time) * 0.3 + 0.4})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += 5) {
        const y = 200 + Math.sin((x + time * 50) * 0.02) * 30 * Math.sin(time * 2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [quantumParticles]);

  const getStateColor = (state) => {
    switch (state) {
      case 'stable': return 'text-green-400';
      case 'superposition': return 'text-blue-400';
      case 'entangled': return 'text-purple-400';
      case 'coherent': return 'text-cyan-400';
      default: return 'text-gray-400';
    }
  };

  const getStateDescription = (state) => {
    switch (state) {
      case 'stable': return 'Kuantum durumu kararlı, maksimum güvenlik aktif';
      case 'superposition': return 'Süperposisyon modunda, çoklu şifreleme katmanları';
      case 'entangled': return 'Dolaşıklık protokolü aktif, anlık güvenlik senkronizasyonu';
      case 'coherent': return 'Koherent durum, optimum veri koruması';
      default: return 'Durum analiz ediliyor...';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <span className="text-purple-400 text-sm font-medium">⚛️ Kuantum Güvenlik Teknolojisi</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Kuantum Şifreleme Dashboard'u
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            Hosting sektöründe ilk kez kuantum fiziği prensiplerine dayalı güvenlik sistemi! 
            <span className="text-purple-400 font-semibold"> Verileriniz kuantum seviyede korunuyor.</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Quantum Visualization */}
          <div className="space-y-8">
            <Card className="bg-black/70 border-purple-500/50 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>⚛️</span>
                  <span>Kuantum Alan Görselleştirme</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-0">
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-auto bg-gradient-to-br from-gray-900 to-black"
                    style={{ 
                      filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.3))',
                      maxHeight: '400px'
                    }}
                  />
                  
                  {/* Quantum State Overlay */}
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="text-xs text-gray-400 mb-1">Kuantum Durumu</div>
                    <div className={`text-sm font-semibold ${getStateColor(quantumState)}`}>
                      {quantumState.toUpperCase()}
                    </div>
                  </div>

                  {/* Encryption Level */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="text-xs text-gray-400 mb-1">Şifreleme Seviyesi</div>
                    <div className="text-sm font-semibold text-cyan-400">
                      {Math.round(encryptionLevel)}%
                    </div>
                  </div>

                  {/* Quantum Measurement */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="text-xs text-gray-400 mb-1">🔬 Kuantum Ölçümü</div>
                    <div className="text-sm text-green-400">Aktif Gözlem</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quantum Controls */}
            <div className="grid grid-cols-3 gap-4">
              <button className="bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/50 rounded-lg p-4 text-purple-300 text-sm transition-all group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">⚛️</div>
                <div>Süperposisyon</div>
              </button>
              <button className="bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/50 rounded-lg p-4 text-blue-300 text-sm transition-all group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🔗</div>
                <div>Dolaşıklık</div>
              </button>
              <button className="bg-cyan-600/20 hover:bg-cyan-600/40 border border-cyan-500/50 rounded-lg p-4 text-cyan-300 text-sm transition-all group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🌊</div>
                <div>Koherans</div>
              </button>
            </div>
          </div>

          {/* Quantum Security Status */}
          <div className="space-y-8">
            {/* Current State */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white">📡 Güvenlik Durumu</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className={`text-6xl mb-2 ${getStateColor(quantumState)}`}>
                    {quantumState === 'stable' && '🟢'}
                    {quantumState === 'superposition' && '🔵'}
                    {quantumState === 'entangled' && '🟣'}
                    {quantumState === 'coherent' && '🔷'}
                  </div>
                  <h3 className={`text-2xl font-bold mb-2 ${getStateColor(quantumState)}`}>
                    {quantumState.toUpperCase()}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {getStateDescription(quantumState)}
                  </p>
                </div>

                {/* Security Metrics */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Kuantum Şifreleme</span>
                      <span className="text-purple-400 font-semibold">{Math.round(encryptionLevel)}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className="h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-300"
                        style={{ width: `${encryptionLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Dolaşıklık Oranı</span>
                      <span className="text-blue-400 font-semibold">87%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div className="h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full w-[87%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Koherans Süresi</span>
                      <span className="text-cyan-400 font-semibold">94%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div className="h-3 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full w-[94%]"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quantum Protocols */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">🔐 Aktif Protokoller</CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'BB84 Key Distribution', status: 'active', level: 'high' },
                    { name: 'Quantum Teleportation', status: 'active', level: 'medium' },
                    { name: 'Error Correction', status: 'standby', level: 'high' },
                    { name: 'Decoherence Prevention', status: 'active', level: 'critical' }
                  ].map((protocol, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          protocol.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'
                        }`}></div>
                        <span className="text-white font-medium text-sm">{protocol.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        protocol.level === 'critical' ? 'bg-red-600/20 text-red-300' :
                        protocol.level === 'high' ? 'bg-orange-600/20 text-orange-300' :
                        'bg-blue-600/20 text-blue-300'
                      }`}>
                        {protocol.level.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Threat Detection */}
            <Card className="bg-red-900/20 border-red-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <span>🛡️</span>
                  <span>Kuantum Tehdit Algılama</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-300 text-sm">Sistem Güvenli</span>
                    </div>
                    <span className="text-green-400 text-xs">00:00:00</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                      <div className="text-xl font-bold text-cyan-400">0</div>
                      <div className="text-xs text-gray-400">Kuantum Saldırı</div>
                    </div>
                    <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                      <div className="text-xl font-bold text-green-400">847</div>
                      <div className="text-xs text-gray-400">Engellenen Tehdit</div>
                    </div>
                  </div>

                  <div className="bg-purple-600/20 rounded-lg p-4 border border-purple-500/30">
                    <h4 className="text-purple-300 font-semibold mb-2">⚡ Avantajlarınız:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Kuantum bilgisayarlara karşı koruma</li>
                      <li>• Anlık tehdit neutralizasyonu</li>
                      <li>• %100 veri bütünlüğü garantisi</li>
                      <li>• Geleceğe dayanıklı şifreleme</li>
                    </ul>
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

export default QuantumSecurityDashboard;