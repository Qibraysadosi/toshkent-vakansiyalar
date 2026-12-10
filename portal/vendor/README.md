# vendor/

`xlsx-0.20.3.tgz` — SheetJS Community Edition (Apache-2.0, litsenziya
paket ichida). SheetJS yangi versiyalarni npm'ga chiqarmaydi: npm'dagi
oxirgi `xlsx@0.18.5` da prototype-pollution (CVE-2023-30533) va ReDoS
(CVE-2024-22363) bor. Paket rasmiy manzildan olingan:

    https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz
    sha256 8dc73fc3b00203e72d176e85b50938627c7b086e607c682e8d3c22c02bb99fe8

Repoda turishining sababi: Vercel build'i tashqi CDN'ga bog'liq bo'lmasin
(2026-12-10 da Google Fonts tufayli build yiqilgani kabi). `package.json`:
`"xlsx": "file:vendor/xlsx-0.20.3.tgz"`.

Yangilash: yangi tgz ni shu yerga qo'ying, eski faylni o'chiring,
`npm install --save-dev --save-exact ./vendor/xlsx-X.Y.Z.tgz`, so'ng
`npm run import:dry -- data/seed/namuna-1-shahar.xlsx --out a.json`
natijasini eski versiyaniki bilan solishtiring.
