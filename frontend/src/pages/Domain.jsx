import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, Globe, Shield, Clock, Check } from "lucide-react";

const Domain = () => {
  const [searchDomain, setSearchDomain] = useState("");

  const domainPrices = [
    { extension: ".com", price: "45", renewPrice: "65", popular: true },
    { extension: ".net", price: "55", renewPrice: "75", popular: false },
    { extension: ".org", price: "50", renewPrice: "70", popular: false },
    { extension: ".com.tr", price: "35", renewPrice: "35", popular: true },
    { extension: ".net.tr", price: "25", renewPrice: "25", popular: false },
    { extension: ".org.tr", price: "25", renewPrice: "25", popular: false },
    { extension: ".info.tr", price: "20", renewPrice: "20", popular: false },
    { extension: ".biz.tr", price: "30", renewPrice: "30", popular: false },
    { extension: ".tv.tr", price: "40", renewPrice: "40", popular: false },
    { extension: ".gen.tr", price: "20", renewPrice: "20", popular: false },
    { extension: ".web.tr", price: "25", renewPrice: "25", popular: false },
    { extension: ".name.tr", price: "20", renewPrice: "20", popular: false },
    { extension: ".io", price: "120", renewPrice: "120", popular: true },
    { extension: ".co", price: "90", renewPrice: "90", popular: false },
    { extension: ".me", price: "85", renewPrice: "85", popular: false },
    { extension: ".tech", price: "75", renewPrice: "95", popular: false },
    { extension: ".online", price: "60", renewPrice: "80", popular: false },
    { extension: ".store", price: "95", renewPrice: "120", popular: false }
  ];

  const domainServices = [
    {
      icon: Globe,
      title: "Domain Yönetimi",
      description: "Kolay domain yönetim paneli ile tüm ayarlarınızı kontrol edin"
    },
    {
      icon: Shield,
      title: "Domain Koruması",
      description: "WHOIS koruması ve domain hijacking koruması"
    },
    {
      icon: Clock,
      title: "Otomatik Yenileme",
      description: "Domain sürenizin bitmemesi için otomatik yenileme"
    }
  ];

  const features = [
    "Ücretsiz WHOIS Koruması",
    "DNS Yönetimi",
    "Domain Forwarding",
    "Email Forwarding",
    "Subdomain Yönetimi",
    "Domain Lock",
    "Easy DNS Yönetimi",
    "7/24 Destek"
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Alan Adı <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Kayıt</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Mükemmel domain adınızı bulun! Türkiye ve dünya genelinde 
              tüm popüler uzantılarla domain kayıt hizmeti.
            </p>

            {/* Domain Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Input
                    type="text"
                    placeholder="Domain adınızı yazın (örn: limithane)"
                    value={searchDomain}
                    onChange={(e) => setSearchDomain(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white pl-12 py-6 text-lg"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg">
                  Ara
                </Button>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-3 gap-8">
            {domainServices.map((service, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <service.icon className="w-8 h-8 text-purple-400 mx-auto" />
                </div>
                <h3 className="font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Pricing */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Domain <span className="text-purple-400">Fiyatları</span>
            </h2>
            <p className="text-xl text-gray-300">
              Tüm popüler uzantılar için şeffaf ve rekabetçi fiyatlar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {domainPrices.map((domain, idx) => (
              <Card
                key={idx}
                className={`bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  domain.popular ? "border-purple-500" : ""
                }`}
              >
                {domain.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 text-xs">
                      Popüler
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-white">
                    {domain.extension}
                  </CardTitle>
                </CardHeader>

                <CardContent className="text-center space-y-4">
                  <div>
                    <div className="text-3xl font-bold text-purple-400">₺{domain.price}</div>
                    <div className="text-sm text-gray-400">İlk yıl</div>
                  </div>
                  
                  <div className="text-sm text-gray-300">
                    Yenileme: ₺{domain.renewPrice}/yıl
                  </div>

                  <Button
                    className={`w-full transition-all duration-200 ${
                      domain.popular
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    Kayıt Et
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Aradığınız uzantı yok mu? 500+ uzantı seçeneğimiz var!
            </p>
            <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
              Tüm Uzantıları Gör
            </Button>
          </div>
        </div>
      </section>

      {/* Domain Features */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Domain Özellikleri</h2>
            <p className="text-xl text-gray-300">
              Tüm domain kayıtlarında standart olarak gelen özellikler
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-all duration-300">
                <Check className="w-8 h-8 text-green-400 mx-auto mb-4" />
                <p className="text-white font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Transfer */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Domain Transfer
                </h3>
                <p className="text-gray-300 mb-6">
                  Mevcut domainlerinizi Limithane'ye taşıyın. Ücretsiz transfer 
                  ve 1 yıl uzatma ile avantajlı geçiş yapın.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Ücretsiz domain transfer",
                    "1 yıl ücretsiz uzatma",
                    "7/24 transfer desteği",
                    "DNS ayarları korunur",
                    "Email kesintisi olmaz"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <Check className="w-5 h-5 text-green-400 mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3">
                  Transfer Başlat
                </Button>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-purple-400 mb-2">₺0</div>
                <div className="text-xl text-white mb-2">Transfer Ücreti</div>
                <div className="text-gray-400">+ 1 yıl ücretsiz uzatma</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Domain;