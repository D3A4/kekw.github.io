import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { t } = useLanguage();

  const navItems = [
    { title: t('home'), href: "/" },
    {
      title: t('webHosting'),
      href: "/hosting",
      dropdown: [
        { title: t('cpanelHosting'), href: "/cpanel-hosting" },
        { title: t('cpanelReseller'), href: "/cpanel-reseller" },
        { title: t('corporateHosting'), href: "/corporate-hosting" },
      ],
    },
    { title: t('domain'), href: "/domain" },
    {
      title: t('servers'),
      href: "/servers",
      dropdown: [
        { title: t('vdsServer'), href: "/vds" },
        { title: t('dedicatedServer'), href: "/dedicated-server" },
        { title: t('performanceServer'), href: "/performance-server" },
        { title: t('nestedServer'), href: "/nested-server" },
        { title: t('storageServer'), href: "/storage-server" },
      ],
    },
    {
      title: t('gameServers'), 
      href: "/game-servers",
      dropdown: [
        { title: t('minecraft'), href: "/minecraft" },
        { title: t('fivem'), href: "/fivem" },
        { title: t('ark'), href: "/ark" },
        { title: t('mta'), href: "/mta" },
        { title: t('knightOnline'), href: "/knight-online" },
        { title: t('metin2'), href: "/metin2" },
      ],
    },
  ];

  const handleWiseCPRedirect = () => {
    // WiseCP'ye yönlendirme - burada kendi WiseCP URL'inizi kullanın
    window.open('https://panel.limithane.com', '_blank');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="text-2xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              limithane
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                >
                  <span>{item.title}</span>
                  {item.dropdown && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </a>

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.title && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50">
                    <div className="py-2">
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors duration-200"
                        >
                          {dropdownItem.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side - Auth buttons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="hidden lg:flex items-center space-x-2 text-white">
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user?.full_name}</span>
                </div>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white"
                  onClick={() => window.location.href = '/dashboard'}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Panel
                </Button>
                <Button
                  variant="outline"
                  className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Çıkış
                </Button>
              </div>
            ) : (
              <Button
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200"
                onClick={() => setShowAuthModal(true)}
              >
                <User className="h-4 w-4 mr-2" />
                Giriş / Kayıt
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <div key={item.title}>
                  <a
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {item.title}
                  </a>
                  {item.dropdown && (
                    <div className="ml-4 mt-2 space-y-2">
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          className="block text-sm text-gray-400 hover:text-white transition-colors duration-200"
                        >
                          {dropdownItem.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile Auth */}
              <div className="pt-4 border-t border-gray-800">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="text-white text-sm">
                      Merhaba, {user?.full_name}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white"
                      onClick={() => window.location.href = '/dashboard'}
                    >
                      Panel
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                      onClick={logout}
                    >
                      Çıkış Yap
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200"
                    onClick={() => setShowAuthModal(true)}
                  >
                    Giriş / Kayıt Ol
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </header>
  );
};

export default Header;