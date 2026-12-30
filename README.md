# The Vedora | ज्योतिष सेतु - Complete Project Setup

इस ZIP फ़ाइल में सभी ज़रूरी फ़ाइलें शामिल हैं:
- `index.html` — मुख्य पब्लिक वेबसाइट (क्लाइंट को एडमिन पैनल बटन नहीं दिखेगा)
- `admin.html` — सुरक्षित एडमिन पैनल (`noindex` + सिर्फ `ADMIN_EMAILS` के लिए लॉगिन)
- `login.html` — Email/Password और Google लॉगिन पेज
- `auth.js` — Firebase Compat Authentication + Admin Access Guard
- `robots.txt` — Google Search को `admin.html` और `login.html` इंडेक्स करने से रोकता है
- `CNAME` — `thevedora.com` डोमेन के लिए GitHub Pages फ़ाइल
- `README.md` — सेटअप गाइड

## ज़रूरी सेटअप (Upload के बाद)
1. `auth.js` खोलें और `YOUR_API_KEY`, `YOUR_PROJECT_ID` आदि की जगह अपनी Firebase Console की असली values डालें।
2. `auth.js` में `ADMIN_EMAILS` के अंदर अपनी असली Admin Gmail ID डालें।
3. सभी फ़ाइलें अपनी GitHub रिपॉजिटरी पर अपलोड करके **Commit changes** कर दें।
