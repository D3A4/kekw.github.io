import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';

const TurkeyDataCenterMap = () => {
  const [activeCenter, setActiveCenter] = useState(null);
  const [animationPhase, setAnimationPhase] = useState(0);

  const dataCenters = [
    {
      id: 'istanbul',
      name: 'İstanbul Veri Merkezi',
      city: 'İstanbul',
      x: 28,
      y: 41,
      status: 'active',
      servers: 1247,
      load: 67,
      ping: 8,
      description: 'Ana veri merkezimiz. Enterprise seviye altyapı.',
      features: ['10Gbit Fiber', 'N+1 Redundancy', 'Tier 3 Certified']
    },
    {
      id: 'ankara',
      name: 'Ankara Backup Merkezi',
      city: 'Ankara',
      x: 32.8,
      y: 39.9,
      status: 'active',
      servers: 543,
      load: 45,
      ping: 12,
      description: 'Yedek veri merkezi. Disaster recovery.',
      features: ['5Gbit Fiber', 'Geo-Redundant', 'Auto Failover']
    },
    {
      id: 'izmir',
      name: 'İzmir Edge Node',
      city: 'İzmir',
      x: 27.1,
      y: 38.4,
      status: 'active',
      servers: 324,
      load: 32,
      ping: 15,
      description: 'Ege bölgesi için edge computing.',
      features: ['CDN Node', 'Low Latency', 'Gaming Optimized']
    },
    {
      id: 'antalya',
      name: 'Antalya Turizm Hub',
      city: 'Antalya',
      x: 30.7,
      y: 36.9,
      status: 'active',
      servers: 187,
      load: 28,
      ping: 18,
      description: 'Turizm sektörü özel çözümleri.',
      features: ['Tourism Apps', 'Seasonal Scaling', 'Multi-Language']
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 4);
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status, load) => {
    if (status !== 'active') return '#ef4444';
    if (load > 80) return '#f59e0b';
    if (load > 60) return '#eab308';
    return '#10b981';
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
            <span className="text-red-400 text-sm font-medium">🇹🇷 Türkiye Geneli Ağ</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">
              Stratejik Veri Merkezleri
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Türkiye'nin her noktasından düşük ping ile hizmet veren, 
            coğrafi olarak dağıtılmış altyapımız
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Turkey Map */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Gerçek Zamanlı Ağ Haritası
              </h3>
              
              {/* Turkey SVG Map */}
              <div className="relative w-full h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden">
                <svg
                  viewBox="0 0 100 60"
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}
                >
                  {/* Simplified Turkey outline */}
                  <path
                    d="M10,25 Q15,20 25,22 Q35,18 45,20 Q55,15 65,18 Q75,16 85,20 Q90,25 88,35 Q85,40 80,42 Q70,45 60,43 Q50,45 40,42 Q30,44 20,40 Q12,35 10,25 Z"
                    fill="rgba(59, 130, 246, 0.2)"
                    stroke="rgba(59, 130, 246, 0.5)"
                    strokeWidth="0.5"
                  />
                  
                  {/* Data Centers */}
                  {dataCenters.map((center, index) => (
                    <g key={center.id}>
                      {/* Connection Lines */}
                      {dataCenters.slice(0, index).map((prevCenter) => (
                        <line
                          key={`line-${prevCenter.id}-${center.id}`}
                          x1={prevCenter.x}
                          y1={prevCenter.y}
                          x2={center.x}
                          y2={center.y}
                          stroke="rgba(139, 92, 246, 0.3)"
                          strokeWidth="0.5"
                          className="animate-pulse"
                        />
                      ))}
                      
                      {/* Data flowing animation */}
                      <circle
                        cx={center.x}
                        cy={center.y}
                        r="8"
                        fill="none"
                        stroke={getStatusColor(center.status, center.load)}
                        strokeWidth="2"
                        opacity={animationPhase === index % 4 ? 1 : 0.3}
                        className="transition-opacity duration-500"
                      >
                        <animate
                          attributeName="r"
                          values="8;12;8"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      
                      {/* Center dot */}
                      <circle
                        cx={center.x}
                        cy={center.y}
                        r="4"
                        fill={getStatusColor(center.status, center.load)}
                        className="cursor-pointer hover:r-6 transition-all"
                        onClick={() => setActiveCenter(center)}
                      />
                      
                      {/* City label */}
                      <text
                        x={center.x}
                        y={center.y - 12}
                        textAnchor="middle"
                        className="fill-white text-xs font-medium"
                        style={{ fontSize: '3px' }}
                      >
                        {center.city}
                      </text>
                    </g>
                  ))}
                  
                  {/* Data flow animation */}
                  <defs>
                    <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="transparent" />
                      <stop offset="50%" stopColor="rgba(139, 92, 246, 0.8)" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Network Stats Overlay */}
                <div className="absolute top-4 right-4 space-y-2">
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-green-400 text-xs font-semibold">Network Status</div>
                    <div className="text-white text-xs">99.98% Uptime</div>
                  </div>
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-blue-400 text-xs font-semibold">Total Servers</div>
                    <div className="text-white text-xs">
                      {dataCenters.reduce((sum, dc) => sum + dc.servers, 0)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Center Info Panel */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 mb-8">
              {dataCenters.map((center) => (
                <Card
                  key={center.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    activeCenter?.id === center.id
                      ? 'bg-purple-900/50 border-purple-500 scale-105'
                      : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => setActiveCenter(center)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white text-sm">{center.city}</span>
                      <div
                        className="w-3 h-3 rounded-full animate-pulse"
                        style={{ backgroundColor: getStatusColor(center.status, center.load) }}
                      ></div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="text-blue-400 font-semibold">{center.servers}</div>
                        <div className="text-gray-400">Sunucu</div>
                      </div>
                      <div className="text-center">
                        <div className="text-yellow-400 font-semibold">{center.load}%</div>
                        <div className="text-gray-400">Yük</div>
                      </div>
                      <div className="text-center">
                        <div className="text-green-400 font-semibold">{center.ping}ms</div>
                        <div className="text-gray-400">Ping</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Active Data Center Details */}
            {activeCenter && (
              <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/50">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className="w-4 h-4 rounded-full animate-pulse"
                      style={{ backgroundColor: getStatusColor(activeCenter.status, activeCenter.load) }}
                    ></div>
                    <h3 className="text-xl font-bold text-white">{activeCenter.name}</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-4">{activeCenter.description}</p>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-400">{activeCenter.servers}</div>
                        <div className="text-gray-400">Aktif Sunucu</div>
                      </div>
                      <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-400">{activeCenter.load}%</div>
                        <div className="text-gray-400">CPU Yükü</div>
                      </div>
                      <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-green-400">{activeCenter.ping}ms</div>
                        <div className="text-gray-400">Ortalama Ping</div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-semibold mb-2">Özellikler:</h4>
                      <div className="flex flex-wrap gap-2">
                        {activeCenter.features.map((feature, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Network Advantages */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '⚡', title: 'Düşük Latency', desc: 'Ortalama 12ms ping' },
                { icon: '🔄', title: 'Auto Failover', desc: '99.99% uptime garantisi' },
                { icon: '📊', title: 'Load Balancing', desc: 'Akıllı trafik dağılımı' },
                { icon: '🛡️', title: 'DDoS Protection', desc: 'Multi-layer güvenlik' }
              ].map((item, index) => (
                <div key={index} className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{item.title}</div>
                  <div className="text-gray-400 text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TurkeyDataCenterMap;