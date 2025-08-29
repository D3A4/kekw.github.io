# 🌟 Limithane - Tam Özellikli Static HTML Website

## 🎯 **TAMAMEN STATİK HTML - FTP İLE YÜKLENEBİLİR**

Bu proje, React versiyonunun tam özellikli static HTML'e dönüştürülmüş halidir. Hiç backend gerektirmez!

## ✨ **ÖZELLİKLER:**

### 🌍 **Çok Dilli Destek (JavaScript ile):**
- 🇹🇷 **Türkçe** (Varsayılan)
- 🇺🇸 **İngilizce** 
- 🇩🇪 **Almanca**
- Dil değişimi anlık olarak çalışır
- Tercihi localStorage'da saklanır

### 💰 **Gerçek Limithane Fiyatları:**
- **Web Hosting:** ₺35, ₺55, ₺75
- **VDS (11 paket):** ₺140 → ₺740
- **Oyun Sunucuları:** FiveM (₺140), Minecraft (₺160), ARK (₺180)

### 🎨 **Modern Tasarım:**
- Dark tema + mor/mavi gradyanlar
- Responsive (mobile, tablet, desktop)
- Smooth animasyonlar ve hover efektleri
- Professional hosting firma görünümü

### 🔧 **İnteraktif Özellikler:**
- ✅ Dil değiştirici (sağ üstte)
- ✅ Pricing tabs (cPanel, VDS, Games)
- ✅ Dropdown menüler
- ✅ Mobile hamburger menu
- ✅ Smooth scroll
- ✅ Sticky header

### 📱 **Mobil Uyumlu:**
- Hamburger menu
- Touch-friendly buttons
- Responsive grid layouts
- Mobile-first approach

## 📁 **DOSYA YAPISI:**
```
LIMITHANE_FULL_HTML/
├── index.html          # Ana sayfa (tüm özellikler)
├── css/
│   └── style.css       # Modern responsive CSS (15KB)
├── js/
│   └── script.js       # Dil değiştirici + interaktivite (8KB)
└── README.md           # Bu dosya
```

## 🚀 **KURULUM:**

### **1. FTP ile Yükleme:**
```bash
1. Tüm dosyaları hosting'inize yükleyin
2. index.html ana dizinde (public_html) olmalı
3. css/ ve js/ klasörleri de beraber olmalı
4. Hazır! Hiç ek ayar gerekmez
```

### **2. Yerel Test:**
```bash
# Python ile
python -m http.server 8000

# Node.js ile  
npx serve .

# PHP ile
php -S localhost:8000
```

## 🌐 **SAYFALAR:**

### **Ana Sayfa (index.html):**
- Hero section (3 dilli)
- Hizmet kartları (6 adet)
- Pricing section (3 tab)
- Footer (çeviri destekli)

### **Pricing Tabs:**
1. **cPanel Hosting** - 3 paket (₺35, ₺55, ₺75)
2. **VDS Sunucu** - 11 paket (₺140-₺740)
3. **Oyun Sunucuları** - 3 paket (FiveM, Minecraft, ARK)

## 🔧 **TEKNİK DETAYLAR:**

### **CSS Özellikleri:**
- CSS Custom Properties (CSS Variables)
- Flexbox + CSS Grid
- Responsive breakpoints
- Modern animations
- Gradient backgrounds
- Backdrop filters

### **JavaScript Özellikleri:**
- ES6+ Class syntax
- LocalStorage kullanımı
- Event delegation
- Smooth scrolling
- Tab switching
- Mobile menu toggle

### **Browser Desteği:**
- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🎯 **KULLANIM:**

### **Dil Değiştirme:**
- Sağ üstteki bayrak butonuna tıkla
- İstediğin dili seç
- Sayfa anında çevrilir
- Tercihin kaydedilir

### **Pricing Tabs:**
- "cPanel Hosting", "VDS", "Oyun Sunucuları" butonlarına tıkla
- Content anında değişir
- Her tab'da farklı paketler

### **Mobile Menu:**
- Hamburger ikona (☰) tıkla
- Menu açılır/kapanır
- Link'e tıklayınca otomatik kapanır

## 💡 **ÖZELLEŞTIRMELER:**

### **Renkler Değiştirme:**
```css
/* css/style.css içinde */
:root {
    --primary-gradient: linear-gradient(135deg, #8b5cf6, #3b82f6);
    --accent-purple: #8b5cf6;
    --accent-blue: #3b82f6;
}
```

### **Fiyat Güncelleme:**
```html
<!-- index.html içinde pricing cards'ları bul ve güncelle -->
<div class="price">₺35<span>/ay</span></div>
```

### **Link Güncelleme:**
```html
<!-- WiseCP linklerini değiştir -->
<a href="https://musteri.limithane.com" class="btn btn-primary">
```

## 🔗 **Entegrasyonlar:**
- ✅ WiseCP müşteri paneli linkli
- ✅ Gerçek Limithane VDS sipariş linkleri
- ✅ KDV uyarısı footer'da
- ✅ İletişim bilgileri hazır

## 📈 **SEO Hazır:**
- Meta description
- Semantic HTML5
- Proper heading structure
- Alt texts ready
- Fast loading (23KB total)

## 🎉 **SONUÇ:**
**Tam özellikli, çok dilli, responsive Limithane hosting websitesi!**
**Sadece FTP ile yükle ve kullan - hiç backend gerekmiyor!**

---
**© 2025 Limithane Static HTML Theme - Production Ready**