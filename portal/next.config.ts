import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Ma'lumot bazasi faqat server tomonda o'qiladi (lib/db.ts `server-only`).
  poweredByHeader: false,
  compress: true,
  // Metadata (title, description, OG) har doim <head> ichida. Next 15 uni oddiy
  // brauzerlarga body oxirida "oqim" bilan yuborardi (faqat ro'yxatdagi botlarga
  // <head>da) — Lighthouse /vakansiyalar da description topmadi, ro'yxatda yo'q
  // botlar ham ko'rmasligi mumkin edi. Bizning generateMetadata'lar sahifa
  // baribir kutadigan ma'lumotni o'qiydi (/vakansiyalar — faqat URL), ya'ni
  // kechikish yo'q. Faqat metadata'ga ta'sir qiladi: bot aniqlashning boshqa
  // joylari Next'ning o'z ro'yxatida qoladi.
  htmlLimitedBots: /.*/,
  experimental: {
    serverActions: {
      // Admin paneldan Excel yuklash: standart 1 MB chegarasi oylik fayl
      // (~0.9 MB, o'sib boradi) uchun yetmaydi. Vercel Functions esa so'rov
      // tanasini 4.5 MB dan yuqorida platforma darajasida (413) rad etadi —
      // undan katta qiymat qo'yishdan foyda yo'q (admin/actions.ts: 4 MB).
      bodySizeLimit: '5mb',
    },
  },
  // typedRoutes o'chirilgan: filtrlar URL query'da yuriladi
  // (`/vakansiyalar?tuman=...`), typedRoutes esa dinamik query bilan
  // har bir href'da qo'lda tur berishni talab qiladi — foydasi xarajatidan kam.
  async headers() {
    return [
      {
        // public/fonts — fayl nomida mazmun xeshi bor (next/font chiqargan
        // nomlar): mazmun o'zgarsa nom ham o'zgaradi, bir yillik kesh xavfsiz.
        // Vercel public/ fayllarini standart holda har safar qayta tekshiradi.
        source: '/fonts/:file(.+\\.woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
