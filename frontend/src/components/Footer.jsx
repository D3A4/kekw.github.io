import React from "react";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Globe,
  Shield,
  Headphones
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  
  const footerSections = [
    {
      title: t('services'),
      links: [
        { name: t('webHosting'), href: "/web-hosting" },
        { name: t('vpsServer'), href: "/vps" },
        { name: t('cloudServer'), href: "/cloud" },
        { name: t('dedicatedServer'), href: "/dedicated" },
        { name: "Domain Kayıt", href: "/domain" },
        { name: t('freeSSL'), href: "/ssl" }
      ]
    },
    {
      title: t('support'),
      links: [
        { name: "Yardım Merkezi", href: "/help" },
        { name: "Canlı Destek", href: "/live-chat" },
        { name: "Ticket Sistemi", href: "/tickets" },
        { name: "Video Eğitimler", href: "/tutorials" },
        { name: "API Dokümantasyon", href: "/api-docs" },
        { name: "Sistem Durumu", href: "/status" }
      ]
    },
    {
      title: t('company'),
      links: [
        { name: "Hakkımızda", href: "/about" },
        { name: "Kariyer", href: "/careers" },
        { name: "Blog", href: "/blog" },
        { name: "Basın Kiti", href: "/press" },
        { name: "İş Ortaklığı", href: "/partners" },
        { name: "Referans Program", href: "/referral" }
      ]
    },
    {
      title: t('legal'),
      links: [
        { name: "Hizmet Şartları", href: "/terms" },
        { name: "Gizlilik Politikası", href: "/privacy" },
        { name: "KVKK", href: "/gdpr" },
        { name: "SLA", href: "/sla" },
        { name: "AUP", href: "/aup" },
        { name: "İade Politikası", href: "/refund" }
      ]
    }
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-blue-500 mb-4">limithane</h2>
              <p className="text-gray-400 mb-6">
                {t('footerDescription')}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-gray-800 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-green-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg">
                <Headphones className="w-6 h-6 text-purple-400" />
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: "#", color: "hover:text-blue-500" },
                { icon: Twitter, href: "#", color: "hover:text-sky-400" },
                { icon: Instagram, href: "#", color: "hover:text-pink-500" },
                { icon: Linkedin, href: "#", color: "hover:text-blue-600" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`text-gray-400 ${social.color} transition-colors duration-200 p-2 bg-gray-800 rounded-lg hover:bg-gray-700`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center">
              <div className="bg-purple-600/20 p-3 rounded-lg mr-4">
                <Phone className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <div className="text-white font-medium">{t('phone')}</div>
                <div className="text-gray-400">+90 (212) 123 45 67</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-blue-600/20 p-3 rounded-lg mr-4">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-white font-medium">{t('email')}</div>
                <div className="text-gray-400">info@limithane.com</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-green-600/20 p-3 rounded-lg mr-4">
                <MapPin className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-white font-medium">{t('address')}</div>
                <div className="text-gray-400">İstanbul, Türkiye</div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto md:mx-0">
            <h3 className="text-white font-semibold mb-4">{t('newsletter')}</h3>
            <p className="text-gray-400 mb-4 text-sm">
              {t('newsletterDesc')}
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder={t('emailPlaceholder')}
                className="flex-1 bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-r-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
                {t('subscribe')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 bg-gray-900/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              {t('allRightsReserved')}
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>{t('sslProtected')}</span>
              <span>⚡ {t('uptime')}</span>
              <span>{t('ddosProtected')}</span>
            </div>
          </div>
          
          {/* KDV Uyarısı */}
          <div className="text-center mt-4 pt-4 border-t border-gray-800">
            <div className="text-gray-500 text-sm">
              {t('vatDisclaimer')}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;