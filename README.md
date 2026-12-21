# رائدة — نماذج روائز المستوى الثاني ابتدائي

تطبيق أندرويد يعمل **بلا إنترنت** لنماذج روائز المستوى الثاني ابتدائي: خمس مواد، تصحيح آلي، ونقطة على 10.

التطبيق **مجاني وليس للربح**، بلا إعلانات، وبلا تتبع. دعوة للوالدين لمساعدة أبنائهم على المراجعة.

## التحميل

- **أندرويد:** [`dist/raida-2.1.8.apk`](dist/raida-2.1.8.apk) — نزّلو من الهاتف وثبّتوه (خاصكم تسمحوا بالتنصيب من خارج المتجر).
- **بلا تنصيب:** [`www-single-file.html`](www-single-file.html) — ملف واحد يفتح في أي متصفح، بلا إنترنت وبلا تثبيت.
- الإصدارات القادمة: صفحة [Releases](../../releases).

## صور التطبيق

| الصفحة الرئيسية | الوضع الليلي |
|---|---|
| <img src="screenshots/01-home.png" width="260"> | <img src="screenshots/02-home-dark.png" width="260"> |

| الرياضيات (حساب ذهني) | النشاط العلمي |
|---|---|
| <img src="screenshots/03-math.png" width="260"> | <img src="screenshots/04-science.png" width="260"> |

| اللغة العربية |
|---|
| <img src="screenshots/05-arabic.png" width="260"> |

## المميزات

- خمس مواد: العربية، الفرنسية، الرياضيات، النشاط العلمي، التربية الإسلامية.
- تمارين متنوعة: اختيار من متعدد، ترتيب، كتابة، ربط، تلوين على الصورة، حساب ذهني وعمودي.
- تصحيح آلي فوري ونقطة على 10 لكل مادة.
- يعمل بلا إنترنت بالكامل (PWA + غلاف أندرويد).
- واجهة عربية من اليمين إلى اليسار، وضع نهاري وليلي.

## البنية

```
www/                 تطبيق الويب (HTML/CSS/JS) — هو قلب التطبيق
  index.html         الصفحة الوحيدة
  data/*.json        محتوى كل مادة (نماذج، تمارين، حلول)
  data/*.data.js     نفس الملفات ملفوفة لتحميلها من index.html
  assets/js/         المحرك وأنواع التمارين
  assets/css/        الأنماط
  img/               الصور
  sw.js              عامل الخدمة للعمل بلا إنترنت
android/             غلاف أندرويد (WebView)
  AndroidManifest.xml
  res/  src/
  build.sh           بناء APK
  prep-payload.sh    تجهيز www قبل البناء
  fonts/             الخط العربي
screenshots/         صور التطبيق
dist/                ملفات APK الجاهزة
www-single-file.html التطبيق كامل في ملف واحد يفتح في أي متصفح بلا تنصيب
```

## التشغيل في المتصفح

افتح `www/index.html` مباشرة، أو `www-single-file.html` (كل شيء داخل الملف، بلا إنترنت).

## بناء APK

المتطلبات: JDK 17، Android SDK مع `build-tools;34.0.0` و `platforms;android-34`.

```bash
export ANDROID_SDK="$HOME/Android/Sdk"
export RAIDA_KEYSTORE=/path/to/your.jks
export RAIDA_KEYSTORE_PASS=...
./android/prep-payload.sh "$PWD/www"
rm -rf android/assets && mkdir -p android/assets && cp -r www android/assets/www
./android/build.sh 1 1.0.0 ./raida.apk
```

مفتاح التوقيع ليس في المستودع: استعمل مفتاحك الخاص.

## المساهمة

المحتوى (التمارين) في `www/data/*.json`، والمنطق في `www/assets/js/`. أي إصلاح أو تمرين جديد مرحب به.

## شكر

خريطة المغرب مبنية على `File:Régions du Maroc 2016.svg` من Wikimedia Commons (رخصة CC BY-SA).

## الترخيص

MIT — انظر `LICENSE`.
