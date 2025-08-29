# Limithane - Multilingual Hosting Website (Static HTML)

## 🌍 Multi-Language Support
This static HTML export includes full support for:
- 🇹🇷 **Turkish** (Default)
- 🇺🇸 **English** 
- 🇩🇪 **German**

## 📁 File Structure
```
html_export_multilingual/
├── index.html              # Main HTML file
├── static/
│   ├── css/
│   │   └── main.*.css      # All styles (Tailwind + custom)
│   └── js/
│       └── main.*.js       # React app bundle with i18n
├── asset-manifest.json     # Build manifest
└── README.md              # This file
```

## 🚀 Deployment Instructions

### Option 1: Simple Web Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js (serve)
npx serve .

# Using PHP
php -S localhost:8000
```

### Option 2: Web Hosting Platforms
Upload all files to your web hosting provider:
- **Netlify**: Drag & drop the entire folder
- **Vercel**: Deploy via CLI or web interface  
- **GitHub Pages**: Push to repository and enable Pages
- **cPanel**: Upload to public_html folder

### Option 3: CDN/Cloud Storage
- **AWS S3**: Upload and configure static website hosting
- **Google Cloud Storage**: Set up static website bucket
- **Azure Storage**: Configure static website

## 🔧 Features Included
- ✅ Responsive design (mobile-friendly)
- ✅ Multi-language switching (top-right corner)
- ✅ Modern hosting website sections:
  - Hero section with animated features
  - Services (Web Hosting, VPS, Cloud, etc.)
  - Pricing plans with comparisons
  - Customer testimonials
  - Feature highlights
- ✅ WiseCP login/register integration
- ✅ VAT disclaimer in footer
- ✅ Contact information
- ✅ Newsletter signup
- ✅ Social media links

## 🌐 Language Switching
Users can switch languages using the flag selector in the top-right corner:
- Click the flag/language button
- Select desired language from dropdown
- Page content updates instantly
- Language preference is saved in browser

## 📱 Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🔗 Important Notes
- All external links point to placeholder URLs
- Update WiseCP integration URL in the code if needed
- Customize contact information and social media links
- No backend required - fully static
- JavaScript must be enabled for functionality

## 📧 Contact & Support
- Website: limithane.com
- Email: info@limithane.com
- Phone: +90 (212) 123 45 67

---
**Built with React, Tailwind CSS, and react-i18next**
**Exported as static HTML for easy deployment**