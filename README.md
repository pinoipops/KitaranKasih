# Teman Kitaran — Panduan & Kesedaran Kitaran Pasangan

> **Prototaip Web Berfokuskan Mudah Alih (Mobile-First Prototype)**  
> Dibina khusus sebagai alat sokongan hubungan dan kesedaran peribadi pasangan — **BUKAN** kalkulator perubatan, penentu kesuburan, perancang kehamilan, atau alat diagnostik klinikal.

---

## 1. Pengenalan & Matlamat Produk

**Teman Kitaran** membantu para suami dan pasangan memahami ritma dan fasa kitaran haid secara empati. Aplikasi ini menyediakan panduan tindakan harian, senarai semak keprihatinan suami, dan frasa sokongan yang membina bagi memupuk keharmonian rumah tangga.

### Batasan Tegas (Non-Negotiable Boundaries)
- **Bukan Alat Perubatan:** Tiada anggaran hormon spesifik (estrogen/progesteron), tiada dakwaan penentuan ovulasi muktamad atau tingkap kesuburan.
- **Produk Bebas:** Bebas 100% daripada PaedsCalc (tiada kod, fail, aset, atau kalkulator dos klinikal yang dikongsi atau diubah).
- **Privasi Tempatan Sahaja:** Data disimpan secara selamat di dalam pelayar peranti setempat (`localStorage`) tanpa penghantaran ke pelayan luaran.
- **Privasi Sulit Secara Lalai (Private-by-default):** Catatan peribadi isteri tidak boleh dilihat oleh suami melainkan mendapat izin perkongsian yang jelas.

---

## 2. Struktur Seni Bina Projek (Architecture)

```
F:\Kitaran seharusnya Bermula Manja\
├── dist/                         # Hasil kompilasi sedia guna
├── src/
│   ├── types/
│   │   └── cycle.ts              # Model data & antaramuka TypeScript
│   ├── utils/
│   │   ├── cycleCalculator.ts    # Enjin logik kitaran, fasa, & peraturan purata 3-kitaran
│   │   ├── dateUtils.ts          # Utiliti kalendar kalis zon masa & tahun lompat
│   │   └── storage.ts            # Pengurusan localStorage, import/export, data contoh
│   ├── components/
│   │   ├── common/
│   │   │   ├── DisclaimerBox.tsx # Kotak penafian had klinikal
│   │   │   ├── PhaseBadge.tsx    # Lencana fasa kitaran visual
│   │   │   └── Modal.tsx         # Dialog modal boleh diakses
│   │   ├── layout/
│   │   │   ├── Header.tsx        # Bar atas dengan tarikh & status
│   │   │   ├── BottomNav.tsx     # Bar navigasi bawah mudah alih
│   │   │   └── ViewportFrame.tsx # Bingkai pengujian resolusi (360px, 390px, 430px, Tablet)
│   │   └── screens/
│   │       ├── OnboardingModal.tsx   # Skrin A: Pengenalan & persediaan awal
│   │       ├── DashboardScreen.tsx   # Skrin B: Hari Ini (fasa, semakan harian, tip)
│   │       ├── CalendarScreen.tsx    # Skrin C: Kalender bulanan (sebenar vs unjuran)
│   │       ├── SummaryScreen.tsx     # Skrin D: Ringkasan & peraturan purata 3-kitaran
│   │       ├── ChartsScreen.tsx      # Skrin E: Graf gejala/tenaga tanpa data palsu
│   │       ├── GuideScreen.tsx       # Skrin F: Panduan empati & frasa berbudi
│   │       ├── LogScreen.tsx         # Skrin G: Catat gejala & mood hari ini
│   │       ├── ComparisonScreen.tsx  # Skrin H: Perbandingan merentasi kitaran
│   │       ├── PartnerNotesScreen.tsx# Skrin I: Catatan kasih pasangan (privasi berpagar)
│   │       └── SettingsScreen.tsx    # Skrin J: Tetapan kitaran & pengurusan data
│   ├── tests/
│   │   ├── cycleCalculator.test.ts      # Ujian logik kitaran & fasa
│   │   ├── privacyAndStorage.test.ts    # Ujian storan & keselamatan izin privasi
│   │   └── comprehensiveIntegrity.test.ts# Ujian tahun lompat, sempadan bulan & variasi
│   ├── App.tsx                   # Pengawal navigasi & aliran aplikasi
│   ├── index.css                 # Sistem reka bentuk warm ivory & charcoal
│   └── main.tsx
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Sistem Reka Bentuk (Design System)

- **Latar Belakang:** Warm Ivory & Cream (`#FAF8F5`, `#FAF5F0`, `#FFFDFB`).
- **Tipografi:** Charcoal gelap berfokus kebolehbacaan tinggi (`#242120`, `#5C5650`) dengan aksen humanist Plus Jakarta Sans & Newsreader Serif.
- **Warna Aksen:** Muted Burgundy / Plum (`#7A223B`, `#631B30`, `#FAF0F3`).
- **Pengekodan Fasa Kitaran:**
  - **Fasa Haid (Menstruasi):** Muted Rose / Plum (`#9E324E`, latar `#FCF3F5`).
  - **Fasa Folikular:** Muted Sage (`#4A6B5B`, latar `#F2F7F4`).
  - **Fasa Ovulasi (Anggaran):** Muted Mauve (`#6B5282`, latar `#F6F3F9`).
  - **Fasa Luteal:** Muted Terracotta / Amber (`#965636`, latar `#FAF3EE`).
- **Responsif:** Diuji khusus pada 360px, 390px, 430px, tablet 768px, dan desktop tanpa sebarang limpahan mendatar (*zero horizontal overflow*).

---

## 4. Arahan Pemasangan & Menjalankan Aplikasi (Setup Instructions)

### Keperluan:
- Node.js v18 ke atas (Diuji pada Node v24.20.0).
- Pengurus pakej `npm` (atau `npm.cmd` di Windows PowerShell).

### Arahan Menjalankan Pelayan Pembangunan:
```powershell
# Masuk ke direktori projek
cd "F:\Kitaran seharusnya Bermula Manja"

# Jalankan pelayan pembangunan Vite
npm.cmd run dev
```

### Arahan Menjalankan Ujian Automatik (Test Suite):
```powershell
npm.cmd test
```

### Arahan Membina Versi Pengeluaran (Build):
```powershell
npm.cmd run build
```

---

## 5. Andaian & Peraturan Logik Kitaran

1. **Syarat Purata 3-Kitaran:** Mengikut spesifikasi ketat, purata panjang kitaran **TIDAK AKAN** dipaparkan melainkan sekurang-kurangnya **3 kitaran lengkap** telah direkodkan. Sekiranya < 3 kitaran, amaran ketidaksahan data dipaparkan.
2. **Perbezaan Tarikh Sebenar vs Anggaran:** Pada Kalender, tarikh haid yang disahkan mempunyai blok warna padu plum/rose, manakala tarikh unjuran masa depan mempunyai sempadan putus-putus (*dashed border*) yang jelas.
3. **Integriti Graf Pemerhatian:** Titik graf hanya mengambil nilai daripada catatan harian yang direkodkan oleh pengguna. Hari yang tidak dicatat ditayangkan sebagai kosong (tiada interpolasi atau rekaan pemerhatian palsu).
4. **Mod Contoh Ilustrasi (Sample Data Mode):** Pengguna dan penilai prototaip boleh menekan butang *Muat Data Contoh* pada bila-bila masa untuk menilai visual graf dan perbandingan 3-kitaran dengan label amaran yang jelas, serta boleh dipadam semula dengan satu klik.

---

## 6. Batasan Prototaip (Known Limitations)

1. **Storan Tempatan Pelayar:** Data disimpan dalam `localStorage`. Pembersihan cache pelayar atau penggunaan mod *Incognito* boleh memadamkan data. Pengguna disarankan menggunakan butang *Eksport JSON* untuk membuat sandaran.
2. **Kebenaran Pasangan Tanpa Pelayan:** Oleh kerana prototaip ini tidak menggunakan pangkalan data pelayan berpusat (*backend database*), pemisahan akaun suami-isteri disimulasikan menggunakan logik kebenaran tempatan (*local consent gating*). Penafian telus dipaparkan bahawa perkongsian ini beroperasi pada peranti yang sama.
3. **Penyataan Bukan Klinikal:** Sebarang unjuran ovulasi adalah berasaskan perkiraan kalendar statistik standard (panjang kitaran tolak fasa luteal lazim 14 hari) dan tidak boleh dijadikan panduan kontraseptif atau perubatan.

---

## 7. Status Pengesahan PaedsCalc

- **Status:** File repositori PaedsCalc di `F:\Paeds-Calc-V2-main` dan `F:\PaedsCalc_Local_Report_Runner` **tidak disentuh, tidak diubah, dan kekal terasing sepenuhnya**.
