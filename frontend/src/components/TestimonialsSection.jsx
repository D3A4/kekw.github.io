import React from "react";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const TestimonialsSection = () => {
  const { t } = useLanguage();
  
  const testimonials = [
    {
      name: "Ahmet Yılmaz",
      company: "TechStart Şirketi",
      role: "CTO",
      content: "Limithane'nin hosting hizmeti sayesinde sitemizin performansı %200 arttı. Müşteri desteği de gerçekten mükemmel, her sorunumuza anında çözüm buluyorlar.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Elif Kaya",
      company: "Digital Agency",
      role: "Kurucu",
      content: "E-ticaret sitemiz için aradığımız güvenilirlik Limithane'de buldum. %99.9 uptime garantisi gerçekten tutturuluyor. Kesinlikle tavsiye ederim.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b605?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Mehmet Demir",
      company: "Blog Yazarı",
      role: "İçerik Üreticisi",
      content: "WordPress hosting planı tam ihtiyacım olan şey. Kolay kurulum, hızlı loading süreleri ve uygun fiyat. İlk günden beri sorunsuz çalışıyor.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Zeynep Arslan",
      company: "E-Commerce",
      role: "İşletme Sahibi",
      content: "VPS sunucumla tam kontrole sahibim. Root erişimi ve özelleştirme seçenekleri harika. Teknik destek ekibi her zaman yardımcı oluyor.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Can Özkan",
      company: "Startup",
      role: "Geliştirici",
      content: "Bulut sunucu hizmeti gerçekten esnek. Proje büyüdükçe kaynakları kolayca artırabiliyorum. API desteği de geliştirici dostu.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Ayşe Şen",
      company: "Freelancer",
      role: "Web Tasarımcı",
      content: "Müşterilerimin sitelerini Limithane'de host ediyorum. Hem güvenli hem de performanslı. Müşteri memnuniyeti arttı.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('testimonialsTitle').split(' ')[0]} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('testimonialsTitle').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('testimonialsSubtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 hover:bg-gray-800/50 transition-all duration-300 group hover:scale-105"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-purple-400 opacity-50" />
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-200">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-700 group-hover:border-purple-400 transition-colors duration-200"
                />
                <div className="ml-4">
                  <h4 className="text-white font-semibold group-hover:text-purple-400 transition-colors duration-200">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "50,000+", label: t('activeCustomers') },
            { number: "%99.9", label: t('uptimeRate') },
            { number: "24/7", label: t('technicalSupport') },
            { number: "15+", label: t('countriesServed') }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-3xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-200">
                {stat.number}
              </div>
              <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;