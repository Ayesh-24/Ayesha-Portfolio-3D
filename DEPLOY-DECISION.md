# 3D Portfolio — Deploy Decision Brief (tayyar: 2026-12-04 shaam, Rocky)

## Halat abhi (verify kiya gaya)
- Build complete hai: `dist/` 16 MB, 7 scene screenshots `shots/` mein (hero, portal, services, gallery, finale, mobile hero, mobile work).
- GitHub par push NAHI hua, Vercel par live NAHI hai. Sirf Ayesha ki haan baqi hai.
- Content asal hai: 12 project cards (BuildSync, Makaanly, Moxi, Nexora, Fyntrica, MediGuide, HealthTrack, DAZORA, ALEX, 2 AI videos, Social Pack), 26 designs, 4 video thumbs, 7 cert images + Google Skillshop text-only (jaisa live site par hai).
- Email hashmimadni0@gmail.com, LinkedIn, WhatsApp, Fiverr/Guru/PeoplePerHour/Upwork links — sab wahi jo live site par hain.
- Mobile par halki non-3D fallback version hai; bundle ~1.6 MB (Three.js site ke liye normal).

## Live karne se pehle 3 fixes (Rocky khud kar dega, Ayesha ko sirf haan/na kehna hai)
1. **Testimonials placeholder hain** — `content.ts` mein 3 cards par "[Placeholder]" aur "[Client Name]" likha hai. Abhi Fiverr par 0 orders/reviews hain, is liye nakli tareef live karna theek nahi hoga. **Mashwara:** testimonial section hata dein, uski jagah certificates + stats wala proof hi rakhein. Jab asal client ke alfaz milen, tab add karenge.
2. **"1K LinkedIn followers" stat verify nahi hua** — brief mein 500+ placeholder tha, asal number kahin confirm nahi. Ayesha asal number bata dein, warna "500+" likh dein ge.
3. **"7 Projects built"** — asal mein 7 apps/websites + designs/videos mila kar 12 cards hain. Wording "7 Apps & Websites" zyada saaf hogi. (Chhoti si wording fix hai.)

## Doosri chhoti baatein (live rokne wali nahi, sirf maloomat)
- Sound toggle sirf visual hai (audio file nahi hai) — brief mein bhi optional tha.
- Avatar asal 3D model (GLB) nahi, aapki photo ka cutout hai jo camera ki taraf rehta hai. Aap ne gallery ke liye "meri asli photo, full real" kaha tha, is liye yehi rakha hai. GLB kabhi mile to file daalte hi khud swap ho jayega.
- BuildSync/Nexora ke AI tools abhi demo engine par hain (Gemini key wala step baqi hai) — site par "live Gemini" ka jhoota dawa nahi kiya gaya.

## Faisla (ek jawab kaafi hai)
Ayesha ke paas ab 3 cheezein hain:
- **A. Live reel wali website** (ayesha-portfolio-three-pi.vercel.app) — chal rahi hai; gallery ki nayi real-photo wali shakal abhi approval par ruki hai.
- **B. Nayi 3D website** (ye wali) — tayyar hai, live nahi.

Options:
1. **3D wali ko main bana dein** — purani wali ki jagah 3D live ho jaye (link naya hoga; purana link bhi rakha ja sakta hai).
2. **Dono rakhein** — reel wali main link rahe, 3D wali alag link par (clients ko dono bheje ja sakte hain).
3. **Abhi sirf reel wali** — 3D wali baad mein.

Mashwara: Option 2 — dono live rakhein. Reel wali halki aur mobile par tez hai (Fiverr/WhatsApp par bhejne ke liye best), 3D wali international clients ko impress karne ke liye hai (LinkedIn par best). Launch post dono links ke saath ban jayegi — draft pehle se tayyar hai, sirf 3D link add hoga.

## Haan milte hi Rocky ye karega (Ayesha ko kuch nahi karna)
1. Upar wali 3 fixes (testimonials hatana, stat theek karna, wording).
2. GitHub repo `Ayesha-Portfolio-3D` bana kar push.
3. Vercel par naya project deploy (purani website ko haath nahi lagega).
4. Live link verify karke bhejna + launch post draft update karke dena (Ayesha khud post karegi).
