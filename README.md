# Tajreed Boutique Hotel — Website Prototype

واجهة موقع **Tajreed Boutique Hotel** — نموذج أولي (Concept) تجريبي غير رسمي، غير تابع للفندق الحقيقي، مبني باستخدام **React 19** و **Vite 8**.

> **تنبيه مهم**: هذا المشروع **نموذج أولي تجريبي (Concept/Prototype)** فقط، وليس موقعاً رسمياً للفندق. جميع الصور توضيحية من Unsplash، والمعلومات (الأسعار، الغرف، الحجز، الخرائط) بيانات افتراضية للعرض فقط. قبل أي استخدام إنتاجي، يجب ربط `BOOKING_URL` بنظام الحجز الحقيقي، وإضافة إحداثيات الخرائط الفعلية، واستبدال الصور بالصور الرسمية للفندق.

## التقنيات المستخدمة

- **React 19** — واجهة مستخدم حديثة (SPA جانب العميل)
- **Vite 8** — بناء سريع، HMR فوري، إنتاج محسّن
- **CSS Custom Properties (Design Tokens)** — نظام ألوان OKLCH، طباعة clamp()، مسافات بنسبة 1.5x
- **ثنائي اللغة (AR/EN)** — دعم كامل لـ RTL/LTR مع تبديل ديناميكي
- **خطوط Google Fonts**:
  - العربية: **Amiri** (Display)، **Tajawal** (UI)
  - الإنجليزية: **Playfair Display** (Display)، **DM Sans** (UI)
- **تأثيرات سينمائية (CSS-only)**:
  - Hero: Side Rays، Masked Heading (مع fallback للـ RTL)
  - Navbar: Underline animation على الروابط
  - Rooms/Dining: Magic Card glow عند التحويم
  - Gallery: شبكة 6×6 غير متماثلة + Lightbox مع تنقل لوحة المفاتيح
- **إمكانية الوصول (a11y)**: `prefers-reduced-motion`، مراعاة مبادئ التباين وإمكانية الوصول، تنقل لوحة مفاتيح، ARIA labels
- **Lint**: Oxlint مع قواعد React

## المتطلبات

- Node.js **v20.19.0+** أو **v22.12.0+** (تم الاختبار على v26.14.0)
- npm **10+** (تم الاختبار على 11.21.3)

## التشغيل محلياً

```bash
# 1. تثبيت الحزم
npm install

# 2. تشغيل خادم التطوير
npm run dev
```

ثم افتح `http://localhost:5173` في المتصفح.

## أوامر البناء والنشر

```bash
npm run build     # بناء نسخة الإنتاج إلى مجلد dist/
npm run preview   # معاينة نسخة الإنتاج محلياً (على المنفذ 4173)
npm run lint      # فحص الكود باستخدام Oxlint
```

## النشر على Netlify (مجاني)

1. ارفع المستودع إلى GitHub/GitLab/Bitbucket
2. في Netlify: **Add new site → Import an existing project**
3. اختر المستودع، والإعدادات التالية ستُكتشف تلقائياً:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. انقر **Deploy site**

> الملف `public/_redirects` مضمن لضمان عمل المسارات النظيفة (SPA fallback):
> ```
> /*  /index.html  200
> ```

## النشر على Vercel / Cloudflare Pages (بدائل مجانية)

- **Vercel**: يكتشف Vite تلقائياً، لا إعدادات إضافية مطلوبة
- **Cloudflare Pages**: Build command `npm run build`، Output directory `dist`

## هيكل المشروع

```
.
├── index.html              # نقطة الدخول، خطوط Google Fonts، lang/dir
├── package.json            # الحزم والأوامر (dev, build, preview, lint)
├── vite.config.js          # إعدادات Vite (React plugin فقط)
├── .gitignore              # يستبعد node_modules, dist, .agents, .kilocode, .env*
├── public/
│   ├── favicon.svg         # أيقونة الموقع
│   ├── icons.svg           # أيقونات SVG
│   └── _redirects          # SPA fallback لـ Netlify
├── src/
│   ├── main.jsx            # نقطة تشغيل React (StrictMode)
│   ├── App.jsx             # المكوّن الرئيسي — 7 أقسام + Navbar + Footer
│   ├── App.css             # تنسيقات كاملة + Design Tokens (:root)
│   ├── index.css           # Reset عام، font-synthesis، text-wrap
│   ├── i18n.js             # ترجمات AR/EN كاملة لجميع الأقسام
│   └── assets/             # أصول محلية (hero.png, react.svg, vite.svg)
└── dist/                   # ناتج البناء (يُنشأ بعد npm run build)
```

## الأقسام السبعة

| القسم | المعرف | ميزات رئيسية |
|-------|--------|--------------|
| **Hero** | `#home` | Side Rays، Masked Heading (LTR فقط)، RTL fallback، Scroll indicator |
| **About** | `#about` | شبكة 1:1، خلفية Olive، Amiri/Tajawal، Drop cap، Fineprint |
| **Rooms** | `#rooms` | شبكة غير متماثلة (3 كروت)، Magic Card glow، CSS variables للماوس |
| **Dining** | `#dining` | تخطيط تحريري (Main + Secondary)، بطاقات محتوى بخلفيات ملونة |
| **Gallery** | `#gallery` | شبكة 6×6 غير متماثلة، Lightbox مع تنقل أسهم/ESC، عداد |
| **Contact** | `#contact` | بطاقات معلومات (mailto/tel)، خريطة placeholder بنمط شبكة |
| **Footer** | — | Brand/Nav/Contact معنى، سنة تلقائية، Fineprint |

## متغيرات البيئة المطلوبة للإنتاج

أنشئ ملف `.env` (غير متتبع في Git) وأضف:

```env
VITE_BOOKING_URL=https://your-booking-system.com
VITE_MAP_EMBED_URL=https://maps.google.com/embed?...
```

ثم حدّث `src/App.jsx` لاستخدام `import.meta.env.VITE_BOOKING_URL` بدلاً من الثابت الفارغ.

## ملاحظات هامة

- **PowerShell**: إذا واجهت مشكلة مع `npm`، استخدم `npm.cmd` بدلاً منه
- **لا توجد مكتبات تصميم خارجية** (لا Tailwind، لا UI kits) — CSS مخصص بالكامل
- **الصور**: جميعها من Unsplash (روابط توضيحية) — يجب استبدالها بالصور الرسمية
- **BOOKING_URL**: حالياً ثابت فارغ `''` في `App.jsx:5` — يعود إلى `#contact` كحل احتياطي
- **الخرائط**: `contact__map-placeholder` في `App.jsx` — يحتاج إحداثيات حقيقية

## الترخيص

هذا النموذج الأولي ملك لمطوريه، ولا يمنح أي حقوق استخدام تجاري للعلامة التجارية "Tajreed".