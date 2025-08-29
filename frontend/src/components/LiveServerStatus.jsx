import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const LiveServerStatus = () => {
  const [servers, setServers] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Simulate real-time server data
    const generateServerData = () => {
      return [
        {
          id: 'tr-ist-01',
          name: 'Istanbul Primary',
          location: 'İstanbul, Türkiye',
          status: 'online',
          uptime: 99.98,
          load: Math.random() * 80 + 10,
          memory: Math.random() * 70 + 20,
          network: Math.random() * 100,
          ping: Math.floor(Math.random() * 20) + 5,
          connections: Math.floor(Math.random() * 500) + 100,
          flag: '🇹🇷'
        },
        {
          id: 'tr-ank-01',
          name: 'Ankara Backup',
          location: 'Ankara, Türkiye',
          status: 'online',
          uptime: 99.95,
          load: Math.random() * 60 + 15,
          memory: Math.random() * 65 + 25,
          network: Math.random() * 100,
          ping: Math.floor(Math.random() * 15) + 8,
          connections: Math.floor(Math.random() * 300) + 80,
          flag: '🇹🇷'
        },
        {
          id: 'eu-fra-01',
          name: 'Frankfurt Node',
          location: 'Frankfurt, Almanya',
          status: 'online',
          uptime: 99.99,
          load: Math.random() * 50 + 20,
          memory: Math.random() * 60 + 30,
          network: Math.random() * 100,
          ping: Math.floor(Math.random() * 25) + 15,
          connections: Math.floor(Math.random() * 400) + 120,
          flag: '🇩🇪'
        },
        {
          id: 'us-nyc-01',
          name: 'New York Edge',
          location: 'New York, ABD',
          status: Math.random() > 0.95 ? 'maintenance' : 'online',
          uptime: 99.92,
          load: Math.random() * 70 + 25,
          memory: Math.random() * 75 + 20,
          network: Math.random() * 100,
          ping: Math.floor(Math.random() * 35) + 25,
          connections: Math.floor(Math.random() * 600) + 200,
          flag: '🇺🇸'
        }
      ];
    };

    const updateServerData = () => {
      setServers(generateServerData());
      setCurrentTime(new Date());
    };

    updateServerData();
    const interval = setInterval(updateServerData, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'maintenance': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return 'Çevrimiçi';
      case 'maintenance': return 'Bakım';
      case 'offline': return 'Çevrimdışı';
      default: return 'Bilinmiyor';
    }
  };

  const getLoadColor = (load) => {
    if (load < 30) return 'text-green-400';
    if (load < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-500/20 rounded-full px-4 py-2 mb-6">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">Gerçek Zamanlı İzleme</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Canlı Sunucu Durumu
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tüm veri merkezlerimizin gerçek zamanlı performans metrikleri ve sistem durumu
          </p>
          
          <div className="mt-4 text-sm text-gray-400">
            Son güncelleme: {currentTime.toLocaleTimeString('tr-TR')}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {servers.map((server) => (
            <Card key={server.id} className="bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{server.flag}</span>
                    <div>
                      <CardTitle className="text-white text-lg">{server.name}</CardTitle>
                      <CardDescription className="text-gray-400 text-sm">
                        {server.location}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(server.status)} animate-pulse`}></div>
                    <Badge 
                      variant={server.status === 'online' ? 'default' : 'secondary'}
                      className={server.status === 'online' ? 'bg-green-600' : 'bg-yellow-600'}
                    >
                      {getStatusText(server.status)}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Uptime */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Uptime</span>
                  <span className="text-green-400 font-semibold">{server.uptime}%</span>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">CPU Yükü</span>
                      <span className={`text-sm font-medium ${getLoadColor(server.load)}`}>
                        {server.load.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-1000 ${
                          server.load < 30 ? 'bg-green-400' : 
                          server.load < 70 ? 'bg-yellow-400' : 'bg-red-400'
                        }`}
                        style={{ width: `${server.load}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Bellek</span>
                      <span className={`text-sm font-medium ${getLoadColor(server.memory)}`}>
                        {server.memory.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-1000 ${
                          server.memory < 30 ? 'bg-green-400' : 
                          server.memory < 70 ? 'bg-yellow-400' : 'bg-red-400'
                        }`}
                        style={{ width: `${server.memory}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Network & Stats */}
                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-700">
                  <div className="text-center">
                    <div className="text-blue-400 font-semibold">{server.ping}ms</div>
                    <div className="text-gray-400 text-xs">Ping</div>
                  </div>
                  <div className="text-center">
                    <div className="text-purple-400 font-semibold">{server.connections}</div>
                    <div className="text-gray-400 text-xs">Bağlantı</div>
                  </div>
                  <div className="text-center">
                    <div className="text-cyan-400 font-semibold">{server.network.toFixed(0)}%</div>
                    <div className="text-gray-400 text-xs">Network</div>
                  </div>
                </div>

                {/* Live Activity Indicator */}
                <div className="flex items-center justify-center pt-2">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Canlı veri akışı</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Global Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { label: 'Toplam Veri Merkezi', value: '12', icon: '🏢', color: 'text-blue-400' },
            { label: 'Aktif Sunucu', value: '2,847', icon: '🖥️', color: 'text-green-400' },
            { label: 'Ortalama Uptime', value: '99.98%', icon: '⚡', color: 'text-yellow-400' },
            { label: 'Günlük Trafik', value: '847TB', icon: '📊', color: 'text-purple-400' }
          ].map((stat, index) => (
            <div key={index} className="bg-gray-900/50 rounded-xl p-4 text-center border border-gray-700/50">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className={`text-xl font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveServerStatus;