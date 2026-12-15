# KitaranKasih

Aplikasi web (PWA) untuk membantu pasangan memahami kitaran haid.

- **Suami:** fasa kitaran dan kalendar isteri, panduan mengikut fasa, log situasi dengan panduan tindakan dan ayat yang boleh digunakan, serta peringatan kira-kira 2 hari sebelum haid dijangka.
- **Isteri:** kalendar kitaran, jurnal mood dan gejala, graf, ringkasan dan perbandingan kitaran.

Bukan alat perubatan, penentu kesuburan atau perancang kehamilan.

## Privasi

Semua data disimpan dalam `localStorage` pelayar pada peranti sendiri. Tiada akaun, tiada pelayan, tiada perkongsian antara telefon. Data tidak disulitkan. Eksport/import JSON tersedia di Tetapan untuk sandaran.

Fon (DM Sans, DM Serif Display, Lobster Two) dimuat turun dari Google Fonts pada lawatan pertama dan disimpan untuk kegunaan luar talian. Selain itu aplikasi tidak menghubungi mana-mana pelayan.

## Pembangunan

```
npm install
npm run dev      # pelayan pembangunan
npm test         # vitest
npm run build    # tsc -b && vite build, hasil di dist/
npm run preview  # semak versi build
```

## PWA / luar talian

- `public/manifest.webmanifest` dan `public/icons/` untuk pemasangan ke skrin utama.
- `public/sw.js` didaftarkan hanya dalam build produksi (`src/registerServiceWorker.ts`). Selepas satu lawatan dalam talian, aplikasi dibuka tanpa internet. Halaman: rangkaian dahulu, simpanan sebagai sandaran. Aset dan fon: simpanan dahulu.
- Menaikkan versi simpanan: ubah `VERSION` dalam `public/sw.js`.
- Peringatan hanya dipaparkan dalam aplikasi apabila dibuka; tiada notifikasi tolak (push).
- `base` dalam `vite.config.ts` ialah `./`, jadi hasil `dist/` boleh dihoskan di akar atau sub-folder.

## Struktur

```
src/
  types/cycle.ts              model data
  utils/
    cycleCalculator.ts        fasa, purata 3-kitaran
    navigation.ts             tab mengikut peranan
    patterns.ts               corak berulang, peringatan
    storage.ts                localStorage, import/export
  content/situationGuidance.ts  tag, panduan dan amaran keselamatan (teks tetap, draf untuk semakan doktor)
  components/ layout/ screens/ common/
  tests/
public/                       manifest, ikon, service worker
DOCUMENTATION/                dokumen produk dan jenama
```
