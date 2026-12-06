# TEMAN KITARAN — COPY, TONE & LANGUAGE AUDIT REPORT v1.2
*(Semakan Terperinci & Penyelarasan Penuh Berdasarkan Maklum Balas ChatGPT Technical Lead & QA Coordinator)*

**Tarikh:** 26 Oktober 2026  
**Penilai:** AG (Implementation Engineer)  
**Semakan Strategik & QA:** ChatGPT (Product Strategist / QA Coordinator)  
**Kelulusan Akhir:** Project Owner (Menunggu Kelulusan)  
**Status Dokumen:** **CADANGAN UNTUK SEMAKAN & KELULUSAN (PROPOSAL ONLY — NOT APPROVED FOR IMPLEMENTATION)**  

---

> [!IMPORTANT]
> **PENGESAHAN SEMPADAN OPERASI (MANDATORY BOUNDARIES)**
> 1. **Fasa Audit & Cadangan Sahaja:** Dokumen ini merupakan audit bahasa dan lembaran cadangan teks. **Tiada sebarang kod sumber diubah, tiada fungsi dilaksanakan, dan tiada deployment dilakukan.**
> 2. **Integriti Logik Kitaran:** Tiada sebarang algoritma pengiraan, formula kalendar, atau model data yang diubah di bawah alasan penyuntingan bahasa.
> 3. **Status Proposal:** Semua teks yang dicadangkan di sini kekal sebagai **CADANGAN (PROPOSAL)** sehingga diluluskan secara bertulis oleh Project Owner.

---

## 1. PENGESAHAN INTEGRITI REPOSITORI (GIT INTEGRITY EVIDENCE)

Sebagai menyahut keperluan integriti ChatGPT dan Project Owner, berikut ialah bukti empirikal status repositori projek `F:\Kitaran seharusnya Bermula Manja`:

```text
$ git rev-parse HEAD
78a7bc90e5c0cdd4e0b2d14573795755005006c8

$ git status --short
?? DOCUMENTATION/

$ git diff --stat
(working tree clean — 0 uncommitted tracked modifications)
```

- **Commit Aktif:** `78a7bc9` (`fix(onboarding): resolve top logo clipping on narrow 320px screens via items-start sm:items-center`).
- **Status Pokok Kerja:** Bersih sepenuhnya bagi semua fail kod projek. Direktori `DOCUMENTATION/` kekal sebagai aset rujukan luaran tidak dijejak (*untracked external specification asset*) selaras dengan Seksyen 3 Piagam Produk.

---

## 2. INVENTORI & PENYELARASAN MATEMATIK LIPUTAN AUDIT

Bagi menyelesaikan ketidakselarasan angka dalam versi terdahulu (P1), skop audit diperincikan dan diasingkan mengikut kategori fail yang tepat:

### Pecahan Kategori Inventori:
1. **Kategori A: 17 Komponen UI Kod Sumber Sebenar dalam `src/`:** Mengandungi **358 rentetan teks** antaramuka pengguna.
2. **Kategori B: 1 Dokumen Spesifikasi Cadangan Pengalaman Pengguna (Luar `src/`):** Mengandungi **22 rentetan teks** cadangan skrin baharu (`Proposal v1.0`).
- **JUMLAH KESELURUHAN:** **18 fail / dokumen**, tepat **380 rentetan teks disemak** (358 rentetan sedia ada + 22 rentetan cadangan).

### Jadual Liputan Penuh 18 Fail:

| ID | Nama Fail & Komponen | Lokasi Direktori | Kategori | Bil. Rentetan Disemak | Liputan Skop Semakan |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **01** | `OnboardingModal.tsx` | `src/components/screens/` | Komponen UI | 38 | Lengkap (Skrin 1: Aluan, Aliran 3 Langkah, Notis Privasi) |
| **02** | `DashboardScreen.tsx` | `src/components/screens/` | Komponen UI | 42 | Lengkap (Skrin 2: Kad Fasa, Senarai Semak Suami, Peringatan) |
| **03** | `CalendarScreen.tsx` | `src/components/screens/` | Komponen UI | 31 | Lengkap (Skrin 3: Kalendar, Penanda Tarikh, Pilihan Fasa) |
| **04** | `SummaryScreen.tsx` | `src/components/screens/` | Komponen UI | 24 | Lengkap (Skrin 4: Purata 3 Kitaran, Sejarah Kitaran) |
| **05** | `ChartsScreen.tsx` | `src/components/screens/` | Komponen UI | 28 | Lengkap (Skrin 5: Graf Pola, Jalur Fasa Dinamik, Nota Integriti) |
| **06** | `GuideScreen.tsx` | `src/components/screens/` | Komponen UI | 46 | Lengkap (Skrin 6: Panduan 4 Fasa, Frasa Empati, Pantang Larang) |
| **07** | `LogScreen.tsx` | `src/components/screens/` | Komponen UI | 26 | Lengkap (Skrin 7: Input Gejala, Mood, Tenaga, Tidur) |
| **08** | `ComparisonScreen.tsx`| `src/components/screens/` | Komponen UI | 22 | Lengkap (Skrin 8: Pemerhatian Konsisten, Penafian Statistik) |
| **09** | `PartnerNotesScreen.tsx`| `src/components/screens/` | Komponen UI | 25 | Lengkap (Skrin 9: Catatan Pasangan, Suis Persetujuan) |
| **10** | `SettingsScreen.tsx` | `src/components/screens/` | Komponen UI | 32 | Lengkap (Skrin 10: Profil, Penzahiran Storan, Eksport/Import) |
| **11** | `DisclaimerBox.tsx` | `src/components/common/` | Komponen UI | 4 | Lengkap (Kotak Penafian Kompak & Penuh) |
| **12** | `Modal.tsx` | `src/components/common/` | Komponen UI | 3 | Lengkap (Struktur Modal Asas) |
| **13** | `PhaseBadge.tsx` | `src/components/common/` | Komponen UI | 6 | Lengkap (Lencana Label Fasa) |
| **14** | `BottomNav.tsx` | `src/components/layout/` | Komponen UI | 14 | Lengkap (5 Tab Bawah & Helaian 'Lagi') |
| **15** | `Header.tsx` | `src/components/layout/` | Komponen UI | 5 | Lengkap (Bar Tajuk & Format Tarikh) |
| **16** | `ViewportFrame.tsx` | `src/components/layout/` | Komponen UI | 4 | Lengkap (Bingkai Reka Bentuk Responsif) |
| **17** | `App.tsx` | `src/` | Komponen UI | 8 | Lengkap (Notifikasi Data Contoh, Modal Global) |
| **Subjumlah A** | **17 Komponen UI Kod Sumber** | `src/` | — | **358** | **100% Kod Sumber UI Dinilai** |
| **18** | `Proposal v1.0` | `Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md` | Dokumen Luar | 22 | Lengkap (Teks Skrin Cadangan Baharu Bahagian 5) |
| **JUMLAH** | **18 Fail / Dokumen** | — | — | **380** | **Tepat 380 Rentetan Teks Disemak Sepenuhnya** |

---

## 3. BUKTI EMPIRIKAL PENILAIAN RANGKAIAN (NETWORK VERIFICATION EVIDENCE)

Bagi menyahut dapatan P1 ChatGPT, bukti ujian trafik rangkaian daripada fail log `network_verification_log.json` dilampirkan secara terus di bawah:

### A. Skop & Persekitaran Ujian
- **Alat Penguji:** Google Chrome Headless v120+ melalui Chrome DevTools Protocol (`Network.enable`).
- **Sesi:** Profil pelayar bersih baharu (`chrome_net_profile_fresh`), storan `localStorage` sifar data pada permulaan, emulasi peranti mudah alih (390 × 844 px).
- **Aliran Dilalui:** Laman Aluan Onboarding → Pemuatan Data Sampel → Navigasi Dashboard → Kalendar → Graf Pola Kitaran.

### B. Jadual Penuh Permintaan Rangkaian Yang Direkodkan

| Kaedah | Jenis Sumber | URL / Hos | Status | Masa / Protokol | Klasifikasi |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `GET` | Document | `http://127.0.0.1:4175/` | 200 OK | HTTP/1.1 | **Setempat** (Penghantaran HTML Aplikasi) |
| `GET` | Script | `http://127.0.0.1:4175/assets/index-BW2tqNfS.js` | 200 OK | HTTP/1.1 | **Setempat** (Fail Bundle JS Tempatan) |
| `GET` | Stylesheet | `http://127.0.0.1:4175/assets/index-rLwhq6RF.css` | 200 OK | HTTP/1.1 | **Setempat** (Fail CSS Tempatan) |
| `GET` | Stylesheet | `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans...` | 200 OK | HTTP/2 | **Luaran** (Google Fonts CDN - CSS) |
| `GET` | Font | `https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2` | 200 OK | HTTP/3 | **Luaran** (Google Fonts CDN - Newsreader woff2) |
| `GET` | Font | `https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2` | 200 OK | HTTP/3 | **Luaran** (Google Fonts CDN - Jakarta woff2) |
| **XHR / Fetch** | **Data API** | *(Permintaan data pengguna, penjejakan, analitik, telemetri)* | **TIADA** | **0 Requests** | **SIFAR Permintaan Telemetri / Data Pengguna** |

### C. Keratan Data JSON Sebenar (`network_verification_log.json`):
```json
{
  "totalRequests": 6,
  "localCount": 3,
  "externalCount": 3,
  "externalRequests": [
    { "url": "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans...", "type": "Stylesheet", "domain": "fonts.googleapis.com", "status": 200 },
    { "url": "https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2", "type": "Font", "domain": "fonts.gstatic.com", "status": 200 },
    { "url": "https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2", "type": "Font", "domain": "fonts.gstatic.com", "status": 200 }
  ],
  "localRequests": [
    { "url": "http://127.0.0.1:4175/", "type": "Document", "status": 200 },
    { "url": "http://127.0.0.1:4175/assets/index-BW2tqNfS.js", "type": "Script", "status": 200 },
    { "url": "http://127.0.0.1:4175/assets/index-rLwhq6RF.css", "type": "Stylesheet", "status": 200 }
  ]
}
```

---

## 4. DAFTAR PEMBETULAN BERJADUAL LENGKAP (ITEMISED REVISION REGISTER)

Semua pembetulan telah diperhalusi untuk memasukkan bahasa Melayu harian Malaysia yang neutral masa (*time-neutral*), menepati perbezaan antara titik graf dan jalur fasa, serta menghapuskan penzahiran keselamatan yang tidak disokong:

| ID | Skrin & Fail (Baris) | Teks Asal | Teks Cadangan Akhir (Untuk Semakan) | Rasional & Penambahbaikan | Kategori & Keterukan | Pemilik Keputusan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **ONB-001** | `OnboardingModal.tsx` (L380) | `"Data anda selamat 100% secara peribadi dalam peranti anda..."` | `"Rekod yang anda masukkan disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihatnya. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang. Rekod ini tidak diselaraskan ke akaun awan."` | Membetulkan jaminan privasi mutlak kepada penzahiran tepat had `localStorage`. | `Privacy & Security` (Tinggi) | Project Owner | **CADANGAN** |
| **ONB-002** | `OnboardingModal.tsx` (L235) | `"Masukkan tarikh hari pertama haid terakhir isteri anda untuk mula mengesan kitaran."` | `"Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar."` | Menolak pemantauan rahsia; menegaskan persetujuan isteri sebelum memasukkan tarikh. | `Consent & Boundaries` (Sederhana) | Project Owner | **CADANGAN** |
| **ONB-003** | `OnboardingModal.tsx` (L187) | `"Cuba Terus dengan Data Contoh (Pilihan Cepat)"` | `"Lihat contoh demonstrasi (tanpa rekod peribadi)."` | Mengelakkan kekeliruan pengguna menyangka data simulasi adalah data peribadi mereka. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **DASH-001** | `DashboardScreen.tsx` (L75) | `"Bersabar dan jangan besarkan perkara-perkara kecil atau remeh."` | `"Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia."` | Membuang sekatan masa "pada waktu petang"; fokus kepada de-eskalasi bila-bila masa diperlukan. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **DASH-002** | `DashboardScreen.tsx` (L183) | `"Hari ini emosi isteri dijangka lebih sensitif dan mudah letih."` | `"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."` | Menolak determinisma biologi; fasa kalendar tidak semestinya menentukan emosi harian. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **DASH-003** | `DashboardScreen.tsx` (L74) | `"Tanya lembut: 'Ada apa-apa yang abang boleh tolong mudahkan hari ini?'"` | `"Tanya dengan lembut: 'Sayang rasa bagaimana hari ini? Ada apa-apa yang boleh abang bantu ringankan?'"` | Bahasa Melayu harian Malaysia yang semula jadi dan neutral masa (*time-neutral*). | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-001** | `GuideScreen.tsx` (L51) | `"Beri pelukan mesra dan urut pinggang isteri untuk melegakan kesakitan."` | `"Tawarkan dahulu: 'Sayang nak abang sediakan tuam suam atau temankan sekejap?' Hormati jawapan dan pilihan beliau untuk tidak disentuh."` | **Kritikal Persetujuan:** Menghormati sempadan fizikal; sentuhan tidak dipaksakan jika isteri rimas atau sakit. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |
| **GD-002** | `GuideScreen.tsx` (L76) | `"Jangan anggap senggugut atau keletihan sekadar 'alasan' atau perkara remeh."` | `"Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh."` | Bahasa empati langsung tanpa memerlukan dakwaan biologi umum yang tidak perlu. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-003** | `GuideScreen.tsx` (L180) | `"JANGAN sekali-kali bertanya secara sindiran: 'Awak ni PMS ke apa?'..."` | `"Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan."` | Nada tegas, matang dan profesional tanpa huruf besar (*caps lock*) yang menjerit. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-001** | `PartnerNotesScreen.tsx` (L97) | `"Ruang menulis kata penghargaan... Sulit secara lalai..."` | `"Ruang menulis penghargaan, keperluan harian, atau catatan peribadi. Kekal peribadi pada peranti ini melainkan anda memilih untuk berkongsi."` | Menggantikan 'refleksi kendiri' yang terlalu formal dengan 'catatan peribadi'. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **PN-002** | `PartnerNotesScreen.tsx` (L238) | `"tetapkan kata kunci peranti untuk keselamatan"` | `"Catatan ini disimpan pada peranti ini. Jika berkongsi peranti dengan orang lain, sesiapa yang membuka pelayar ini boleh melihat catatan yang disimpan."` | Mengelakkan arahan mengelirukan seolah-olah aplikasi mempunyai kunci kata laluan dalaman. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-001**| `ComparisonScreen.tsx` (L108) | `"Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal."` | `"Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan."` | Menggantikan frasa akademik kaku dengan penjelasan jelas dan penafian perubatan kukuh. | `Medical Claim` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-002**| `SummaryScreen.tsx` (L74) | `"Data Sah (≥3 kitaran)"` | `"Purata tersedia (≥3 kitaran direkodkan)"` | Mengelakkan tanggapan bahawa kitaran 1 dan 2 adalah 'tidak sah' (*invalid*). | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **CHRT-001**| `ChartsScreen.tsx` (L614) | `"✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi)..."` | `"Titik dan lengkung graf memaparkan catatan pemerhatian sebenar sahaja (hari tanpa catatan ditandakan 'Tiada rekod'). Jalur fasa di bawah ialah penanda fasa anggaran kalendar."` | **Membezakan Data:** Membezakan secara jelas titik pemerhatian sebenar daripada lapisan jalur fasa anggaran kalendar. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **PROP-001**| Proposal v1.0 (S4.1) | `"1. DATA KLINIKAL ASAS : Tarikh mula haid sebenar..."` | `"1. TARIKH MULA HAID DIREKODKAN : Tarikh mula pendarahan yang dimasukkan pengguna (Rekod kendiri)."` | **Kritikal Perubatan:** Tarikh yang dimasukkan pengguna di rumah BUKAN data klinikal. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **PROP-002**| Proposal v1.0 (S5.2) | `"Minuman hangat (air suam/halia nipis) pasti melegakan senggugut."` | *Templat:* `"Adakah minuman hangat pernah membantu sebelum ini?"` / *Rekod:* `"Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu..."` | Membezakan templat generik daripada pengalaman sebenar; mengelakkan fabrikasi sejarah lampau. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **PROP-003**| Proposal v1.0 (S4.4) | `"Adakah bantuan suami petang tadi melegakan sayang?"` | `"Kalau sudi, kongsikan bagaimana sokongan tadi dirasakan. Anda juga boleh memilih untuk tidak menjawab."` | Mengelakkan rasa bersalah (*guilt/coercion*); memberi hak kepada isteri untuk tidak menjawab. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |

---

## 5. GLOSARI & KONSISTENSI PENGGUNAAN ISTILAH

| Konsep Rujukan | Istilah Standard Dibenarkan | Istilah Dilarang / Dielakkan | Panduan Penggunaan Kontekstual |
| :--- | :--- | :--- | :--- |
| **Pendarahan Haid** | **Haid** *(Navigasi ringkas)*<br/>**Fasa Pendarahan Haid** *(Konteks huraian)* | *Period kotor, darah kotor, waktu sakit* | Gunakan "Haid" untuk label tab dan butang. Gunakan istilah panjang hanya dalam penjelasan fasa biologi. |
| **Kesakitan Haid** | **Sakit senggugut** / **Kesakitan senggugut** | *Ketidakselesaan senggugut, manja senggugut* | Jangan perkecilkan rasa sakit isteri dengan istilah eufemisme "ketidakselesaan". |
| **Data Tarikh Haid** | **Tarikh mula haid direkodkan** / **Tarikh dimasukkan pengguna** | *Data klinikal asas, data sah, fakta biologi* | Tarikh kendiri bukan data klinikal rasmi makmal. |
| **Fasa Kalendar** | **Fasa anggaran** / **Jangkaan fasa** | *Fasa pasti, fasa sebenar, zon hormon* | Sentiasa jelaskan bahawa fasa adalah unjuran matematik, bukan ukuran darah. |
| **Penyimpanan Data** | **Storan setempat pelayar (Web Storage)** | *100% privasi kebal, pangkalan data sulit* | Nyatakan secara jujur had storan peranti tanpa akaun awan. |
| **Prinsip Persetujuan** | **Persetujuan yang jelas, sukarela, khusus dan boleh ditarik balik** | *Persetujuan mutlak* | Istilah "persetujuan mutlak" digugurkan kerana mengelirukan dari segi etika reka bentuk. |
| **Refleksi Hubungan** | **Catatan peribadi** / **Luahan peribadi** | *Refleksi kendiri, diari peribadi* | Lebih santun, mesra dan tidak kaku untuk pasangan suami isteri. |
| **Status Purata** | **Purata tersedia (≥3 kitaran direkodkan)** | *Data Sah, Data Valid* | Menjelaskan kecukupan data tanpa melabel rekod terdahulu sebagai tidak sah. |

---

## 6. SEMAKAN BERSUMBER DAKWAAN PESAING (COMPETITIVE CITATIONS LOG)

Pengesahan fakta terhadap produk pesaing pada **26 Oktober 2026** membezakan ciri rasmi pembangun daripada hipotesis reka bentuk Teman Kitaran:

| Produk | Ciri Rasmi Yang Disahkan (Fakta Pembangun) | Sumber Rasmi & Tarikh Akses | Hipotesis / Analisis Reka Bentuk Teman Kitaran (Bukan Fakta Klinikal) |
| :--- | :--- | :--- | :--- |
| **DuoSync** | Penjejakan fasa pasangan pada peranti, panduan fasa harian, peringatan pilihan untuk haid, PMS dan ovulasi, serta integrasi tarikh penting perkahwinan. | [DuoSync — Period Tracker for Partners](https://duosync.io/duosync-period-tracker-for-partners/) & [Google Play Store](https://play.google.com/store/apps/details?id=com.duosync.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Komunikasi berorientasikan peringatan kalendar sehala; tidak menyediakan gelung maklum balas emosi dua hala atau panduan kehadiran mendalam. |
| **Phases** | Aplikasi penjejakan kitaran pasangan (iOS/Android) oleh *phases-cycle.me* untuk lelaki memahami fasa kitaran dengan cadangan harian mengikut 4 fasa biologi tanpa memerlukan perkongsian akaun pasangan. | [Phases Official Website](https://phases-cycle.me/) & [Apple App Store](https://apps.apple.com/app/phases) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Cadangan umum (*e.g.* beli coklat, beri ruang) berisiko mengukuhkan stereotaip deterministik jika tidak disandarkan pada pertanyaan terbuka kepada isteri. |
| **CivvyMode** | Menggunakan metafora taktikal/tentera dengan sistem kod status harian *"Code Green / Yellow / Red"* (DEFCON) untuk memberi taklimat kepada pasangan lelaki mengenai status kitaran. | [CivvyMode di Google Play](https://play.google.com/store/apps/details?id=com.civvymode.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Metafora 'amaran bahaya' ini berisiko membina sikap defensif dan rasa takut suami, bertentangan dengan prinsip empati dan kelembutan Teman Kitaran. |
| **Clue Connect** | Ciri perkongsian kitaran 1-ke-1 dalam Clue. **Pihak yang berkongsi kitarannya wajib melanggan Clue Plus**, manakala **pihak yang melihat boleh menggunakan akaun percuma**. Kedua-duanya memerlukan akaun Clue. Hanya berkongsi hari haid, tetingkap subur, ovulasi dan PMS. Catatan harian (mood, tenaga, sakit) **tidak dikongsi**. | [Clue Support: How can I share my cycle using Clue Connect?](https://support.helloclue.com/hc/en-us/articles/14582034397597-How-can-I-share-my-cycle-with-someone-using-Clue-Connect) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Skop Clue Connect tertumpu kepada perkongsian kalendar biologi/kesuburan asas; ia tidak menyediakan bimbingan komunikasi empati harian atau sokongan kehadiran fizikal (*presence-based support*). |

---

## 7. LEMBARAN CADANGAN TEKS UI AKHIR UNTUK SEMAKAN (PROPOSAL ONLY)

Berikut ialah skrip UI yang telah dimurnikan untuk pertimbangan kelulusan Project Owner:

### Skrin 1: Laman Utama / Aluan (`OnboardingModal.tsx`)
- **Tajuk:** `Teman Kitaran`
- **Slogan:** `Saling memahami. Lebih dekat setiap hari.`
- **Kad 1:** `Kalendar & Fasa Kitaran — Ketahui jangkaan fasa dan bersedia lebih awal secara tenang.`
- **Kad 2:** `Graf Pola Peribadi — Kenali corak simptom fizikal, mood dan tahap tenaga berasaskan rekod sebenar.`
- **Kad 3:** `Panduan Sokongan Empati — Cadangan praktikal untuk suami hadir meringankan beban.`
- **Butang 1:** `Mula Sekarang`
- **Butang 2:** `Lihat contoh demonstrasi (tanpa rekod peribadi)`
- **Penzahiran Privasi:** `Rekod yang anda masukkan disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihatnya. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang. Rekod ini tidak diselaraskan ke akaun awan.`

### Skrin 2: Hari Ini / Dashboard (`DashboardScreen.tsx`)
- **Status Fasa:** `Hari ke-[N] Kitaran — Fasa [Nama Fasa] (Anggaran)`
- **Peringatan Lembut:** `Hari ini, utamakan kehadiran dan pendengaran yang tenang.`
- **Panduan De-eskalasi Suami:** `Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.`
- **Tanya Santun:** `Tanya dengan lembut: "Sayang rasa bagaimana hari ini? Ada apa-apa yang boleh abang bantu ringankan?"`
- **Nota Gejala:** `Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.`

### Skrin 3: Panduan Kehadiran — Senario Menggosok Baju (`GuideScreen.tsx`)
- **Peka:** `Jika melihat isteri sedang menggosok baju atau melipat kain sambil menghela nafas keletihan...`
- **Tanya:** `Dekati dengan santun: "Banyak baju nak disiapkan ni sayang. Boleh abang duduk sebelah temankan?"`
- **Hadir:** `Tarik kerusi dan duduk bersama. Tolong gantungkan baju yang siap atau hulurkan pakaian.`
- **Dengar:** `Berbual perkara ringan. Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.`
- **Hormati Ruang:** `Sekiranya isteri menyatakan beliau ingin membuat tugasan secara senyap, senyum dan berikan ruang: "Baik sayang, abang ada di ruang depan kalau perlukan apa-apa."`

---

## 8. KESIMPULAN & STATUS KEPUTUSAN

1. **Ketidakselarasan Diselesaikan:**
   - Inventori diselaraskan secara tepat: **358 rentetan merentasi 17 komponen kod sumber `src/`** + **22 rentetan dalam 1 dokumen spesifikasi cadangan luaran** = **tepat 380 rentetan**.
   - Teks graf membezakan secara jelas antara titik catatan pemerhatian sebenar dengan jalur fasa anggaran kalendar.
   - Penzahiran rangkaian luaran disokong sepenuhnya oleh jadual log dan data JSON yang dilampirkan terus dalam laporan.
   - Frasa dialih kepada bentuk neutral masa (*time-neutral*).
   - Pengenalpastian produk Phases dan Clue Connect dirumus secara tepat berasaskan sumber rasmi.
2. **Kekal Bersih:** Repositori berada pada commit `78a7bc9` tanpa sebarang kod diubah.
3. **Status:** **CADANGAN MUKTAMAD (v1.2)** — Sedia untuk penilaian dan kelulusan bertulis oleh Project Owner.
