// ==============================
// Back to top
// ==============================
(function () {
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();

// ==============================
// Sezon teması
// ==============================
const getSeason = () => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
};

const applySeason = () => {
  const season = getSeason();
  document.body.className = document.body.className.replace(/season-\w+/g, '');
  document.body.classList.add(`season-${season}`);
};

applySeason();

// ==============================
// Çeviriler
// ==============================
let yearIn = new Date().getFullYear();

const translations = {
  tr: {
    'hero-slogan': 'Özge\'den özenle.',
    'meta-date': 'Tarih: ',
    'brand-desc': 'İşinizi dijital dünyada etkili kılan sade web siteleri kuruyoruz.',
    'anlatalim-title': 'Modeller',
    'contact-title': 'Başvuru',
    'contact-description': 'Kısaca projenizi anlatın, size uygun modeli birlikte belirleyelim.',
    'label-name': 'Ad Soyad',
    'label-email': 'E-posta',
    'label-email-confirm': 'E-posta (tekrar)',
    'label-message': 'Mesaj', 
    'btn-submit': 'Gönder',
    'footer-text': ' Özge © ' + yearIn + ' Tüm hakları saklıdır.',
    'sticky-apply': 'Başvuru Yap',
    'language-toggle': 'EN / TR',
    'email-mismatch': 'E-posta adresleri aynı değil.',

    /* image-web */
    'imgweb-title': 'Web Tasarım Örnekleri',
    'imgweb-header-title': 'Web Tasarım Örnekleri',
    'imgweb-header-desc': 'Aşağıdaki örnekler farklı ihtiyaç ve seviyelere göre sınıflandırılmıştır. Size en yakın olanı seçebilirsiniz.',

    'imgweb-cat-promo-title': 'Tanıtım Odaklı Sayfalar',
    'imgweb-cat-promo-desc': 'Tanıtım ve iletişiminiz için web yüzünüz olur.',
    'imgweb-group-promo-title': 'Kişisel & Kurumsal Tanıtım & İletişim',
    'imgweb-item-onepage-title': 'Tek Sayfa Tanıtım',
    'imgweb-item-onepage-desc': 'Tanıtım ve iletişim için kompakt yapı',
    'imgweb-item-contact-title': 'İletişim Odaklı Sayfa',
    'imgweb-item-contact-desc': 'Yoğun tanıtım ve iletişim içeren sayfa',

    'imgweb-cat-content-title': 'İçerik Odaklı Sayfalar',
    'imgweb-cat-content-desc': 'İçerik sunarak fikir ve düşüncelerinizi sunabileceğiniz sayfalar.',
    'imgweb-group-blog-title': 'Blog Sayfaları',
    'imgweb-item-blog-personal': 'Kişisel Blog',
    'imgweb-item-blog-personal-desc': 'Kişisel blog sayfası',
    'imgweb-item-blog-corp': 'Kurumsal Blog',
    'imgweb-item-blog-corp-desc': 'Kurumsal blog sayfaları',

    'imgweb-group-article-title': 'Makale Sayfaları',
    'imgweb-item-article-single': 'Tekil Makale',
    'imgweb-item-article-single-desc': 'Makalenize ayrılmış sunum sayfası',
    'imgweb-item-article-category': 'Kategori Bazlı Makaleler',
    'imgweb-item-article-category-desc': 'Çeşitli kategorilerde sunum',

    'imgweb-back-home': 'Ana sayfaya dön',

    'form3-success': 'Mesajınız alındı, Hazırlık yapıp size döneceğiz.',
    // YENİLER*****************************************************
    'srv-web': 'S — Show',
    'srv-web-desc': 'Sade Tanıtım Sitesi',

    'srv-seo': 'M — Meet',
    'srv-seo-desc': 'Etkileşimli Tanıtım Sitesi',

    'srv-cro': 'L — Launch',
    'srv-cro-desc': 'İşlevsel Tanıtım Sitesi',

    'srv-detail': 'Bir Göz At',

    'brand-text':'İhtiyacınıza uygun modeli seçin, gerisini birlikte planlayalım.',
    'srv-ekl': 'Logolar',
    'srv-eka': 'Uygulama Listesi',
    'srv-expl':'Web sitenizi tamamlayacak logo tasarımı ve faydalı uygulama önerileri.',
    'extra-products-title': 'Ek Ürünler',

    // About***********************************************
    'about-title': 'Biz kimiz?',
    'about-p1': 'ÖzgeDeCo, dijital dünyada kendini sade ve doğru şekilde ifade etmek isteyenler için web sitesi hazırlama ve yenileme hizmetleri verir.',
    'about-p2': 'Amacımız, karmaşık süreçler yerine, ihtiyaca göre şekillenen ve işe yarayan çözümler sunmaktır.',
    'about-p3': 'İşi önce anlamaya, sonra tasarlamaya inanırız.',

    'about-services-title': 'Neler yapıyoruz?',
    'about-srv-web': 'Website',
    'about-srv-seo': 'Landing page',
    'about-srv-cro': 'Site Yenileme',
    'about-srv-support': 'Yayına Hazırlama',
    'about-services-p': 'Her iş ayrı ele alınır. Hazır paketler yerine, gerçekten neye ihtiyacınız olduğu karşılıklı olarak belirlenir.',

    'about-contact-title': 'Nasıl Çalışıyoruz?',
    'about-contact-p1': 'Bize ulaşmak için e-posta atmak zorunda değilsiniz. Formlardan birini doldurmanız yeterlidir.',
    'about-contact-li1': 'Talebinizi alıyoruz.',
    'about-contact-li2': 'İhtiyacınızı netleştiriyoruz.',
    'about-contact-li3': 'İlk taslağı hazırlıyoruz.',
    'about-contact-li4': 'Onayınızı alıyoruz.',
    'about-contact-li5': 'Yayınlıyoruz.',
    'about-contact-p2': 'Siz anlatırsınız, biz size uygun yolu çizeriz.',
    'mini-link': 'Modeller ',
    'mini-link1': 'Başvuru',
    'mini-link2': 'Hakkımızda ',
    'mini-link3': 'Nasıl Çalışıyoruz',
    'message-placeholder': 'İşletme adınızı, telefon numaranızı ve kısaca neye ihtiyacınız olduğunu yazabilirsiniz.',
    /* Model sayfaları */
    'model-features': 'Özellikler',
    'model-select': 'Böyle Olabilir',
    'model-back': '← Modeller',
    'model-info-title': 'Bu örnekte bulunanlar',

    'model-note-start': 'Bu örnek,',
    'model-note-end': 'seviyesini göstermek amacıyla hazırlanmıştır. Tasarım, renkler, görseller ve içerik işletmenize göre tamamen yeniden düzenlenebilir.',

    'model-home': 'Anasayfaya Dön →',
    'model-logo-page': 'Logo Sayfasına Dön →',
    'model-app-page': 'Uygulama Listelerini Gör →',
    'show-note': 'Bu örnek, S — Show seviyesini göstermek amacıyla hazırlanmıştır. Tasarım, renkler, görseller ve içerik işletmenize göre tamamen yeniden düzenlenebilir.',
    'show-f1': '✔ Tek sayfalık sade tanıtım sitesi',
    'show-f2': '✔ Mobil uyumlu tasarım',
    'show-f3': '✔ İşletmeye özel renk ve görseller',
    'show-f4': '✔ Hizmet tanıtım alanları',
    'show-f5': '✔ İletişim bilgileri ve harita bağlantısı',

    'show-f6': 'Galeri Bölümü',
    'show-f7': 'Sık Sorulan Sorular',
    'show-f8': 'Başvuru / İletişim Formu',
    'show-f9': 'Müşteriye Özel Bilgi Alanı',
    'show-f10': '✔ Klinik galeri bölümü',
    'show-f11': '✔ Pratik bakım bilgileri',
    'show-f12': '✔ Öne çıkan hizmetler',
    'show-f13': '✔ Sık Sorulan Sorular',
    'show-f14': '✔ İletişim bilgileri',
    'show-f15': '✔ Çok sayfalı tanıtım sitesi',
    'show-f16': '✔ Portföy bölümü',
    'show-f17': '✔ Başvuru ve randevu sayfası',
    'show-f18': '✔ Logo çeşitleri ve örnekleri',
    'show-f19': '✔ İhtiyaç duyulabilecek uygulama (App) listesi',
    'logo-title': 'Ek Ürünler',
    'logo-subtitle': 'Logolar ',
    'logo-sample-title': 'Logo Örnekleri',
    'launch-subtitle': 'L — İşlevsel Tanıtım Sitesi • Gayrimenkul',
    'launch-next-title': 'Portföy ve Başvuru',
    'launch-next-text': 'Portföyümüzü inceleyebilir, başvuru sayfasından görüşme talebinizi iletebilirsiniz.',

    'launch-portfolio': 'Portföyü Gör →',
    'launch-application': 'Başvuru Sayfasını Gör →',
    'launch-note': 'Bu örnek, L — Launch seviyesini göstermek amacıyla hazırlanmıştır. Tasarım, renkler, görseller ve içerik işletmenize göre tamamen yeniden düzenlenebilir.',
  
    'app-title': 'Ek Ürünler',
    'app-subtitle': 'Uygulamalar',
    'app-page-title': 'Web sitenize eklenebilecek uygulamalar',
    'app-intro': 'İhtiyacınıza göre sitenize küçük ve kullanışlı uygulamalar eklenebilir.',

    'app-time-title': 'Tarih ve Zaman',
    'app-time-1': 'Tarih ve saat gösterimi',
    'app-time-2': 'Geri sayım aracı',
    'app-time-3': 'Yaş ve tarih hesaplama',
    'app-time-4': 'Çalışma saatleri göstergesi',

    'app-plan-title': 'Planlama ve Hatırlatma',
    'app-plan-1': 'Not ve yapılacaklar listesi',
    'app-plan-2': 'Randevu takibi',
    'app-plan-3': 'Periyodik bakım hatırlatıcısı',
    'app-plan-4': 'Özel gün ve kutlama takvimi',

    'app-business-title': 'İşletme Araçları',
    'app-business-1': 'Fiyat hesaplama aracı',
    'app-business-2': 'Teklif hesaplama',
    'app-business-3': 'Hizmet seçim aracı',
    'app-business-4': 'Sipariş veya başvuru özeti',

    'app-content-title': 'İçerik ve Tercihler',
    'app-content-1': 'Duyuru ve kampanya alanı',
    'app-content-2': 'Sık sorulan sorular filtresi',
    'app-content-3': 'Dil ve tema tercihini hatırlama',
    'app-content-4': 'Form taslağını kaydetme',

    'app-note': 'İhtiyaç duyduğunuz uygulamaları başvuru formundaki mesaj alanına yazabilirsiniz.',
    'meet-note': 'Bu örnek, M — Meet seviyesini göstermek amacıyla hazırlanmıştır. Tasarım, renkler, görseller ve içerik işletmenize göre tamamen yeniden düzenlenebilir.',
    'meet-next-title': 'Galeri ve Pratik Bilgiler',
    'meet-next-text': 'Kliniğimizi daha yakından tanıyın. Galerimizi inceleyebilir ve evcil dostlarınız için hazırladığımız kısa bilgilere göz atabilirsiniz.',
    'meet-gallery': 'Galeriyi Gör →',
    'show-subtitle':'Sade Tanıtım Sitesi • Kuaför / Güzellik Salonu',
    'meet-subtitle':'Etkileşimli Tanıtım Sitesi • Veteriner Kliniği',
    'mgaleri-subtitle': 'M — Galeri ve Pratik Bilgiler • Veteriner Kliniği',
    'mgaleri-back-title': 'Ana Sayfaya Dön',
    'mgaleri-back-text': 'Veteriner kliniğimizin ana tanıtım sayfasına geri dönebilirsiniz.',
    'mgaleri-back-button': '← Ana Sayfa',
    'lportfolio-subtitle': 'L — Portföy • Gayrimenkul',
    'lportfolio-f1': '✔ Satış portföyü bölümü',
    'lportfolio-f2': '✔ İlan ve detay alanları',
    'lportfolio-f3': '✔ Öne çıkan gayrimenkuller',
    'lportfolio-back-title': 'Ana Sayfaya Dön',
    'lportfolio-back-text': 'Gayrimenkul işletmesinin ana tanıtım sayfasına geri dönebilirsiniz.',
    'lportfolio-back-button': '← Ana Sayfa',
    'lappointment-subtitle': 'L — Randevu • Başvuru',
    'lappointment-back-title': 'Ana Sayfaya Dön',
    'lappointment-back-text': 'Nova Gayrimenkul ana tanıtım sayfasına geri dönebilirsiniz.',
    'lappointment-back-button': '← Ana Sayfa',
    
  },

  en: {
    'hero-slogan': 'Carefully crafted by Özge.',
    'meta-date': 'Date: ',
    'brand-desc': 'We build a structure that represents you correctly in digital.',
    'anlatalim-title': 'Models',
    'contact-title': 'Application',
    'contact-description': 'Briefly describe your project, and we will help you choose the most suitable model.',
    'label-name': 'Full Name',
    'label-email': 'Email',
    'label-email-confirm': 'Email (again)',
    'label-message': 'Message',
    'btn-submit': 'Send',
    'footer-text': ' Özge © ' + yearIn + ' All rights reserved.',
    'sticky-apply': 'Apply',
    'language-toggle': 'EN / TR',
    'email-mismatch': 'Email addresses do not match.',
    
        /* image-web */
    'imgweb-title': 'Web Design Examples',
    'imgweb-header-title': 'Web Design Examples',
    'imgweb-header-desc': 'The examples below are classified according to different needs and levels. You can choose the one closest to you.',
      
    'imgweb-cat-promo-title': 'Promotion-Focused Pages',
    'imgweb-cat-promo-desc': 'Your web face for promotion and communication.',
    'imgweb-group-promo-title': 'Personal & Corporate Promotion & Contact',
    'imgweb-item-onepage-title': 'One-Page Promotion',
    'imgweb-item-onepage-desc': 'Compact structure for promotion and contact',
    'imgweb-item-contact-title': 'Contact-Focused Page',
    'imgweb-item-contact-desc': 'A page with intensive promotion and contact',
      
    'imgweb-cat-content-title': 'Content-Focused Pages',
    'imgweb-cat-content-desc': 'Pages where you can present your ideas and thoughts by offering content.',
    'imgweb-group-blog-title': 'Blog Pages',
    'imgweb-item-blog-personal': 'Personal Blog',
    'imgweb-item-blog-personal-desc': 'Personal blog page',
    'imgweb-item-blog-corp': 'Corporate Blog',
    'imgweb-item-blog-corp-desc': 'Corporate blog pages',
      
    'imgweb-group-article-title': 'Article Pages',
    'imgweb-item-article-single': 'Single Article',
    'imgweb-item-article-single-desc': 'Presentation page dedicated to your article',
    'imgweb-item-article-category': 'Category-Based Articles',
    'imgweb-item-article-category-desc': 'Presentation in various categories',      
    'imgweb-back-home': 'Back to home',
    'form3-success': 'Your message has been received. We will prepare and get back to you.',
    // YENİLER********************************************
    'hizmetler-title': 'Services',
    'srv-web': 'S — Show',
    'srv-web-desc': 'Simple Showcase Website',

    'srv-seo': 'M — Meet',
    'srv-seo-desc': 'Interactive Showcase Website',

    'srv-cro': 'L — Launch',
    'srv-cro-desc': 'Functional Showcase Website',

    'srv-detail': 'Take a Look',
    'brand-text':'Choose the model that suits your needs, and let\'s plan the rest together.',
    'srv-ekl': 'Logos',
    'srv-eka': 'App List',
    'srv-expl':'Logo design and useful application suggestions that complement your website.',
    // About*********************************
    'about-title': 'Who are we?',
    'about-p1': 'ÖzgeDeCo provides website creation and redesign services for those who want to express themselves simply and accurately in the digital world.',
    'about-p2': 'Our goal is to offer practical solutions shaped according to real needs instead of complicated processes.',
    'about-p3': 'We believe in understanding the work first, then shaping it.',

    'about-services-title': 'What do we do?',
    'about-srv-web': 'Website',
    'about-srv-seo': 'Landing page',
    'about-srv-cro': 'Website Redesign',
    'about-srv-support': 'Website Launch Preparation',
    'about-services-p': 'Each project is handled separately. Instead of ready-made packages, the actual need is clarified together.',

    'about-contact-title': 'How do we work?',
    'about-contact-p1': 'You do not need to send an email to reach us. Filling out one of the forms is enough.',
    'about-contact-li1': 'We receive your request.',
    'about-contact-li2': 'We clarify your needs.',
    'about-contact-li3': 'We prepare the first draft.',
    'about-contact-li4': 'We get your approval.',
    'about-contact-li5': 'We launch your website.',
    'about-contact-p2': 'You explain your needs, and we outline the right path for you.',
    'mini-link': 'Models ',
    'mini-link1': 'Apply',
    'mini-link2': 'About',
    'mini-link3': 'How Works?',
    'message-placeholder': 'You can write your business name, phone number, and a brief description of what you need.',

    /* Model pages */
    'model-features': 'Features',
    'model-select': 'This Could Work',
    'model-back': '← Models',
    'model-info-title': 'Included in this example',

    'model-note-start': 'This example was prepared to demonstrate the',
    'model-note-end': 'level. The design, colors, images, and content can be completely customized for your business.',

    'model-home': 'Back to Home →',
    'model-logo-page': 'Back to Logo Page →',
    'model-app-page': 'View Application List →',
    'show-note': 'This example was prepared to demonstrate the S — Show level. The design, colors, images, and content can be completely customized for your business.',
    'show-f1': '✔ Single-page showcase website',
    'show-f2': '✔ Mobile-friendly design',
    'show-f3': '✔ Custom colors and visuals',
    'show-f4': '✔ Service presentation sections',
    'show-f5': '✔ Contact information and map link',

    'show-f6': 'Gallery',
    'show-f7': 'Frequently Asked Questions',
    'show-f8': 'Application / Contact Form',
    'show-f9': 'Customer Area',
    'show-f10': '✔ Clinic gallery section',
    'show-f11': '✔ Practical care information',
    'show-f12': '✔ Featured services',
    'show-f13': '✔ Frequently Asked Questions',
    'show-f14': '✔ Contact information',
    'show-f15': '✔ Multi-page showcase website',
    'show-f16': '✔ Portfolio section',
    'show-f17': '✔ Application and appointment page',
    'show-f18': '✔ Logo styles and examples',
    'show-f19': '✔ List of useful web applications',
    'logo-title': 'Additional Products',
    'logo-subtitle': 'Logos',
    'logo-sample-title': 'Logo Examples',
    'launch-subtitle': 'L — Functional Showcase Website • Real Estate',
    'launch-next-title': 'Portfolio and Application',
    'launch-next-text': 'Browse our portfolio and submit your meeting request through the application page.',

    'launch-portfolio': 'View Portfolio →',
    'launch-application': 'View Application Page →',
    'extra-products-title': 'Additional Products',
    'launch-note': 'This example was prepared to demonstrate the L — Launch level. The design, colors, images, and content can be completely customized for your business.',
    'app-title': 'Additional Products',
    'app-subtitle': 'Applications',
    'app-page-title': 'Applications that can be added to your website',
    'app-intro': 'Small and useful applications can be added to your website according to your needs.',

    'app-time-title': 'Date and Time',
    'app-time-1': 'Date and time display',
    'app-time-2': 'Countdown tool',
    'app-time-3': 'Age and date calculator',
    'app-time-4': 'Business hours display',

    'app-plan-title': 'Planning and Reminders',
    'app-plan-1': 'Notes and to-do list',
    'app-plan-2': 'Appointment tracking',
    'app-plan-3': 'Periodic maintenance reminder',
    'app-plan-4': 'Special dates and celebration calendar',

    'app-business-title': 'Business Tools',
    'app-business-1': 'Price calculator',
    'app-business-2': 'Quote calculator',
    'app-business-3': 'Service selection tool',
    'app-business-4': 'Order or application summary',

    'app-content-title': 'Content and Preferences',
    'app-content-1': 'Announcement and campaign area',
    'app-content-2': 'Frequently asked questions filter',
    'app-content-3': 'Remember language and theme preferences',
    'app-content-4': 'Save form draft',

    'app-note': 'You can write the applications you need in the message field of the application form.',
    'meet-note': 'This example was prepared to demonstrate the M — Meet level. The design, colors, images, and content can be completely customized for your business.',
    'meet-next-title': 'Gallery and Practical Information',
    'meet-next-text': 'Get to know our clinic more closely. You can browse our gallery and review short practical information prepared for your pets.',
    'meet-gallery': 'View Gallery →',
    'show-subtitle':'Simple Website Introduction • Hairdresser / Beauty Salon',
    'meet-subtitle':'Interactive Introduction Site • Veterinary Clinic',
    'mgaleri-subtitle': 'M — Gallery and Practical Information • Veterinary Clinic',
    'mgaleri-back-title': 'Back to the Main Page',
    'mgaleri-back-text': 'You can return to the main presentation page of our veterinary clinic.',
    'mgaleri-back-button': '← Main Page',
    'lportfolio-subtitle': 'L — Portfolio • Real Estate',
    'lportfolio-f1': '✔ Property sales portfolio section',
    'lportfolio-f2': '✔ Listing and detail sections',
    'lportfolio-f3': '✔ Featured properties',
    'lportfolio-back-title': 'Back to the Main Page',
    'lportfolio-back-text': 'You can return to the main presentation page of the real estate business.',
    'lportfolio-back-button': '← Main Page',
    'lappointment-subtitle': 'L — Appointment • Application',
    'lappointment-back-title': 'Back to the Main Page',
    'lappointment-back-text': 'You can return to the main presentation page of Nova Real Estate.',
    'lappointment-back-button': '← Main Page',
  }
};


// ==============================
// Dark / Light Mode (TEK SİSTEM)
// ==============================
const toggle = document.getElementById('dark-mode-toggle');
const html = document.documentElement;

function updateThemeIcon() {
  if (!toggle) return;
  const theme = html.getAttribute('data-theme');
  toggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

(function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon();
})();

if (toggle) {
  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon();
  });
}

// ==============================
// Dil değiştirme
// ==============================
const langToggle = document.getElementById('language-toggle');
let currentLang = localStorage.getItem('language') || 'tr';

const updateLanguage = (lang) => {
  currentLang = lang;
  localStorage.setItem('language', lang);

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang]&& translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
  const key = el.getAttribute('data-i18n-placeholder');
  if (translations[lang] && translations[lang][key]) {
    el.setAttribute('placeholder', translations[lang][key]);
  }
});

  if (langToggle) {
    langToggle.textContent = 'EN / TR';
  }

  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
};

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'tr' ? 'en' : 'tr';
    updateLanguage(newLang);
  });
}

updateLanguage(currentLang);

// ==============================
// Genel Email Tekrar Doğrulaması (Tüm Formlar)
// ==============================
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', function (e) {
    const email1 = form.querySelector('#email');
    const email2 = form.querySelector('#email-confirm');

    // Bu formda iki alan da varsa kontrol et
    if (email1 && email2) {
      const v1 = email1.value.trim();
      const v2 = email2.value.trim();

    if (v1 !== v2) {
      e.preventDefault();
    
      let err = form.querySelector('.form-error');
      if (err) {
        err.textContent = translations[currentLang]['email-mismatch'];
        err.hidden = false;
        err.focus?.();
      }  
      return;
    } else {
      let err = form.querySelector('.form-error');
      if (err) {
        err.hidden = true;
        err.textContent = '';
      }
    }

    }
  });
});

// ==============================
// Tarih güncelle
// ==============================
const dateEl = document.getElementById('date-value');
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
}

// ==============================
// Seçilen modeli forma aktar
// ==============================

const selectedModelExample = localStorage.getItem('selectedModelExample');
const messageArea = document.getElementById('mesaj');

if (selectedModelExample && messageArea) {

  const prefix =
    currentLang === 'tr'
      ? 'Seçilen örnek: '
      : 'Selected example: ';

  messageArea.value = prefix + selectedModelExample + '\n\n';

  localStorage.removeItem('selectedModelExample');
}