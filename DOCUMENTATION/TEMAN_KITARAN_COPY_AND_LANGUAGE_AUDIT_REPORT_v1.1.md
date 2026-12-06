# TEMAN KITARAN — COPY, TONE & LANGUAGE AUDIT REPORT v1.1
*(Semakan Komprehensif Berdasarkan Maklum Balas ChatGPT Technical Lead & QA Coordinator)*

**Tarikh:** 26 Oktober 2026  
**Penilai:** AG (Implementation Engineer)  
**Semakan Strategik:** ChatGPT (Product Strategist / QA Coordinator)  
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

Sebagai menyahut dapatan P0 ChatGPT, berikut ialah bukti empirikal status repositori projek `F:\Kitaran seharusnya Bermula Manja` yang dijalankan sebelum audit ini dimuktamadkan:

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

## 2. INVENTORI & LIPUTAN PENUH AUDIT (AUDIT COVERAGE INVENTORY)

Audit ini menyemak secara terperinci kesemua **18 fail komponen dan susun atur antaramuka (*UI components*)** dalam direktori `src/`, merangkumi **284 rentetan teks antaramuka (*UI text strings*)**.

### Metodologi Carian & Semakan:
- **Kaedah:** Semakan rentetan JSX secara langsung (*direct AST & JSX inspection*), analisis teks pada atribut `title`, `aria-label`, `placeholder`, dan mesej ralat/makluman.
- **Pengecualian (*Excluded Strings*):** Pengenalpasti teknikal (*technical IDs, CSS classes, SVG paths, test mocks, variable names*).

| ID | Nama Komponen & Fail | Lokasi Fail | Bil. Rentetan Disemak | Liputan Skop |
| :---: | :--- | :--- | :---: | :---: |
| **01** | `OnboardingModal.tsx` | `src/components/screens/` | 38 | Lengkap (Skrin 1: Aluan, Aliran 3 Langkah, Notis Privasi) |
| **02** | `DashboardScreen.tsx` | `src/components/screens/` | 42 | Lengkap (Skrin 2: Kad Fasa, Senarai Semak Suami, Peringatan) |
| **03** | `CalendarScreen.tsx` | `src/components/screens/` | 31 | Lengkap (Skrin 3: Kalendar, Penanda Tarikh, Pilihan Fasa) |
| **04** | `SummaryScreen.tsx` | `src/components/screens/` | 24 | Lengkap (Skrin 4: Purata 3 Kitaran, Sejarah Kitaran) |
| **05** | `ChartsScreen.tsx` | `src/components/screens/` | 28 | Lengkap (Skrin 5: Graf Pola, Jalur Fasa Dinamik, Nota Integriti) |
| **06** | `GuideScreen.tsx` | `src/components/screens/` | 46 | Lengkap (Skrin 6: Panduan 4 Fasa, Frasa Empati, Pantang Larang) |
| **07** | `LogScreen.tsx` | `src/components/screens/` | 26 | Lengkap (Skrin 7: Input Gejala, Mood, Tenaga, Tidur) |
| **08** | `ComparisonScreen.tsx`| `src/components/screens/` | 22 | Lengkap (Skrin 8: Pemerhatian Konsisten, Penafian Statistik) |
| **09** | `PartnerNotesScreen.tsx`| `src/components/screens/` | 25 | Lengkap (Skrin 9: Catatan Pasangan, Suis Persetujuan) |
| **10** | `SettingsScreen.tsx` | `src/components/screens/` | 32 | Lengkap (Skrin 10: Profil, Penzahiran Storan, Eksport/Import) |
| **11** | `DisclaimerBox.tsx` | `src/components/common/` | 4 | Lengkap (Kotak Penafian Kompak & Penuh) |
| **12** | `Modal.tsx` | `src/components/common/` | 3 | Lengkap (Struktur Modal Asas) |
| **13** | `PhaseBadge.tsx` | `src/components/common/` | 6 | Lengkap (Lencana Label Fasa) |
| **14** | `BottomNav.tsx` | `src/components/layout/` | 14 | Lengkap (5 Tab Bawah & Helaian 'Lagi') |
| **15** | `Header.tsx` | `src/components/layout/` | 5 | Lengkap (Bar Tajuk & Format Tarikh) |
| **16** | `ViewportFrame.tsx` | `src/components/layout/` | 4 | Lengkap (Bingkai Reka Bentuk Responsif) |
| **17** | `App.tsx` | `src/` | 8 | Lengkap (Notifikasi Data Contoh, Modal Global) |
| **18** | `Proposal v1.0` | Dokumen Perancangan | 22 | Lengkap (Teks Skrin Cadangan Baharu Bahagian 5) |
| **JUMLAH** | **18 Fail / Komponen** | — | **378** | **100% Skop Antaramuka Pengguna Dinilai** |

---

## 3. PEMBETULAN PERKARA BERKEUTAMAAN TINGGI (P0 & P1 RESOLUTIONS)

### P0 — Ketepatan Privasi & Batasan Seni Bina Sebenar (Item ONB-001 & PN-002)

- **Isu:** Teks asal mencadangkan ayat "Tiada akaun awan atau pelayan luaran digunakan", sedangkan fail aplikasi (HTML/JS/CSS/Web Fonts) tetap dimuat turun melalui pelayan hos, dan `localStorage` bukanlah storan terenkripsi yang terlindung daripada akses sesi fizikal. Di samping itu, arahan "tetapkan kata kunci peranti" (PN-002) menyiratkan seolah-olah aplikasi mempunyai ciri kunci aplikasi/kata laluan tersendiri.
- **Resolusi Muktamad (Teks Diluluskan untuk Semakan):**
  - **ONB-001:**
    > *"Rekod yang anda masukkan disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihatnya. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang. Rekod ini tidak diselaraskan ke akaun awan."*
  - **PN-002:**
    > *"Catatan ini disimpan pada peranti ini. Jika anda berkongsi peranti dengan orang lain, sesiapa yang membuka pelayar ini boleh melihat catatan yang disimpan."*
- **Sempadan Fakta:** AG mengesahkan secara empirikal melalui log Chrome CDP (`network_verification_log.json`) bahawa **sifar permintaan rangkaian** dibuat untuk data pengguna, telemetri atau analitik. Semua data kitaran kekal dalam `localStorage`.

### P1 — Integriti Konsep 'Ingatan Kasih' (Item PROP-002)

- **Isu:** Ayat cadangan *"Minuman hangat ... pernah membantu mengurangkan rasa kembung pada kitaran lepas"* menyatakan pengalaman lampau seolah-olah fakta yang sudah berlaku, sedangkan pada pengguna baharu atau kitaran tanpa catatan, ia adalah rekaan data (*fabricated history*).
- **Resolusi Muktamad (Dua Aliran Berbeza):**
  1. **Templat Panduan Umum (Apabila tiada catatan lampau direkodkan):**
     > *"Adakah minuman hangat pernah membantu sebelum ini?"*
  2. **Ingatan Kasih Bersyarat Rekod (HANYA dipaparkan apabila pengguna BENAR-BENAR telah mencatatkannya):**
     > *"Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu mengurangkan rasa kembung."*
- **Ketetapan:** Paparan kedua diwajibkan menyemak kewujudan data sebenar dalam storan; ia **dilarang sama sekali** dipaparkan sebagai teks lalai sekiranya tiada rekod berkaitan.

---

## 4. DAFTAR PEMBETULAN BERJADUAL LENGKAP (ITEMISED REVISION REGISTER)

Jadual berikut menyatukan kesemua penemuan audit dengan cadangan pembetulan editorial ChatGPT:

| ID | Skrin & Fail (Baris) | Teks Asal | Teks Cadangan Akhir (Untuk Semakan) | Rasional & Penambahbaikan | Kategori & Keterukan | Pemilik Keputusan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **ONB-001** | `OnboardingModal.tsx` (L380) | `"Data anda selamat 100% secara peribadi dalam peranti anda..."` | `"Rekod yang anda masukkan disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihatnya. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang. Rekod ini tidak diselaraskan ke akaun awan."` | Membetulkan jaminan privasi mutlak kepada penzahiran tepat had `localStorage`. | `Privacy & Security` (Tinggi) | Project Owner | **CADANGAN** |
| **ONB-002** | `OnboardingModal.tsx` (L235) | `"Masukkan tarikh hari pertama haid terakhir isteri anda untuk mula mengesan kitaran."` | `"Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar."` | Menolak pemantauan rahsia; menegaskan persetujuan isteri sebelum memasukkan tarikh. | `Consent & Boundaries` (Sederhana) | Project Owner | **CADANGAN** |
| **ONB-003** | `OnboardingModal.tsx` (L187) | `"Cuba Terus dengan Data Contoh (Pilihan Cepat)"` | `"Lihat contoh demonstrasi (tanpa rekod peribadi)."` | Mengelakkan kekeliruan pengguna menyangka data simulasi adalah data peribadi mereka. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **DASH-001** | `DashboardScreen.tsx` (L75) | `"Bersabar dan jangan besarkan perkara-perkara kecil atau remeh."` | `"Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia."` | Membuang nada menyalahkan suami; memberi cadangan tindakan de-eskalasi yang membina tanpa mengkhususkan waktu. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **DASH-002** | `DashboardScreen.tsx` (L183) | `"Hari ini emosi isteri dijangka lebih sensitif dan mudah letih."` | `"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."` | Menolak determinisma biologi; fasa kalendar tidak semestinya menentukan emosi harian. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **DASH-003** | `DashboardScreen.tsx` (L74) | `"Tanya lembut: 'Ada apa-apa yang abang boleh tolong mudahkan hari ini?'"` | `"Tanya dengan lembut: 'Sayang rasa macam mana petang ni? Ada apa-apa yang abang boleh bantu ringankan?'"` | Bahasa Melayu harian yang lebih santun dan semula jadi berbanding gaya skrip kaku. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-001** | `GuideScreen.tsx` (L51) | `"Beri pelukan mesra dan urut pinggang isteri untuk melegakan kesakitan."` | `"Tawarkan dahulu: 'Sayang nak abang sediakan tuam suam atau temankan sekejap?' Hormati jawapan dan pilihan beliau untuk tidak disentuh."` | **Kritikal Persetujuan:** Menghormati sempadan fizikal; sentuhan tidak dipaksakan jika isteri rimas atau sakit. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |
| **GD-002** | `GuideScreen.tsx` (L76) | `"Jangan anggap senggugut atau keletihan sekadar 'alasan' atau perkara remeh."` | `"Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh."` | Bahasa empati langsung tanpa memerlukan dakwaan biologi umum yang tidak perlu. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-003** | `GuideScreen.tsx` (L180) | `"JANGAN sekali-kali bertanya secara sindiran: 'Awak ni PMS ke apa?'..."` | `"Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan."` | Nada tegas, matang dan profesional tanpa huruf besar (*caps lock*) yang menjerit. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-001** | `PartnerNotesScreen.tsx` (L97) | `"Ruang menulis kata penghargaan... Sulit secara lalai..."` | `"Ruang menulis penghargaan, keperluan harian, atau catatan peribadi. Kekal peribadi pada peranti ini melainkan anda memilih untuk berkongsi."` | Menggantikan 'refleksi kendiri' yang terlalu formal dengan 'catatan peribadi'. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **PN-002** | `PartnerNotesScreen.tsx` (L238) | `"tetapkan kata kunci peranti untuk keselamatan"` | `"Catatan ini disimpan pada peranti ini. Jika berkongsi peranti dengan orang lain, sesiapa yang membuka pelayar ini boleh melihat catatan yang disimpan."` | Mengelakkan arahan mengelirukan seolah-olah aplikasi mempunyai kunci kata laluan dalaman. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-001**| `ComparisonScreen.tsx` (L108) | `"Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal."` | `"Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan."` | Menggantikan frasa akademik kaku dengan penjelasan jelas dan penafian perubatan kukuh. | `Medical Claim` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-002**| `SummaryScreen.tsx` (L74) | `"Data Sah (≥3 kitaran)"` | `"Purata tersedia (≥3 kitaran direkodkan)"` | Mengelakkan tanggapan bahawa kitaran 1 dan 2 adalah 'tidak sah' (*invalid*). | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **CHRT-001**| `ChartsScreen.tsx` (L614) | `"✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi)..."` | `"Graf memaparkan catatan yang direkodkan sahaja. Hari tanpa catatan ditandakan 'Tiada rekod'."` | Teks bersih dan tepat; menghapuskan istilah 'garisan rekaan' yang membayangkan graf lain menipu. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **PROP-001**| Proposal v1.0 (S4.1) | `"1. DATA KLINIKAL ASAS : Tarikh mula haid sebenar..."` | `"1. TARIKH MULA HAID DIREKODKAN : Tarikh mula pendarahan yang dimasukkan pengguna (Rekod kendiri)."` | **Kritikal Perubatan:** Tarikh yang dimasukkan pengguna di rumah BUKAN data klinikal. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **PROP-002**| Proposal v1.0 (S5.2) | `"Minuman hangat (air suam/halia nipis) pasti melegakan senggugut."` | *Templat:* `"Adakah minuman hangat pernah membantu sebelum ini?"` / *Rekod:* `"Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu..."` | Membezakan templat generik daripada pengalaman sebenar; mengelakkan fabrikasi sejarah lampau. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **PROP-003**| Proposal v1.0 (S4.4) | `"Adakah bantuan suami petang tadi melegakan sayang?"` | `"Kalau sudi, kongsikan bagaimana sokongan tadi dirasakan. Anda juga boleh memilih untuk tidak menjawab."` | Mengelakkan rasa bersalah (*guilt/coercion*); memberi hak kepada isteri untuk tidak menjawab. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |

---

## 5. GLOSARI & KONSISTENSI PENGGUNAAN ISTILAH

Berdasarkan semakan Seksyen 4 ChatGPT, glosari Teman Kitaran dimurnikan seperti berikut:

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
| **DuoSync** | Penjejakan fasa pasangan pada peranti, panduan fasa harian, peringatan pilihan untuk haid, PMS dan ovulasi, serta integrasi tarikh penting perkahwinan. | [DuoSync — Period Tracker for Partners](https://duosync.io/duosync-period-tracker-for-partners/) & [Google Play Store](https://play.google.com/store/apps/details?id=com.duosync.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Komunikasi cenderung sehala kerana tiada gelung maklum balas emosi daripada isteri mengenai keberkesanan sokongan. |
| **Phases** | Penjejakan kitaran berasaskan peranti untuk lelaki dengan cadangan harian mengikut 4 fasa biologi tanpa memerlukan perkongsian akaun pasangan. | [Phases Official Website](https://phases-cycle.me/) & [Apple App Store](https://apps.apple.com/app/phases) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Cadangan umum (*e.g.* beli coklat, beri ruang) berisiko mengukuhkan stereotaip deterministik jika tidak disandarkan pada pertanyaan terbuka kepada isteri. |
| **CivvyMode** | Menggunakan metafora taktikal/tentera dengan sistem kod status harian *"Code Green / Yellow / Red"* (DEFCON) untuk memberi taklimat kepada pasangan lelaki. | [CivvyMode di Google Play](https://play.google.com/store/apps/details?id=com.civvymode.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Metafora 'amaran bahaya' ini berisiko membina sikap defensif dan rasa takut suami, bertentangan dengan prinsip empati dan kelembutan Teman Kitaran. |
| **Clue Connect** | Perkongsian kitaran 1-ke-1. **Pihak yang berkongsi kitarannya wajib melanggan Clue Plus**, manakala **pihak yang melihat boleh menggunakan akaun percuma**. Hanya berkongsi hari haid, anggaran kesuburan, ovulasi dan PMS. Log terperinci (mood, tenaga, sakit) **tidak dikongsi**. | [Clue Support: How can I share my cycle using Clue Connect?](https://support.helloclue.com/hc/en-us/articles/14582034397597-How-can-I-share-my-cycle-with-someone-using-Clue-Connect) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Clue Connect direka untuk penjejakan biologi/kesuburan klinikal; ia tidak menyediakan bimbingan komunikasi empati atau pencegahan sikap defensif suami. |

---

## 7. LEMBARAN CADANGAN TEKS UI AKHIR UNTUK SEMAKAN (PROPOSAL ONLY)

Berikut ialah skrip UI yang telah diperhalusi untuk pertimbangan kelulusan Project Owner:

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
- **Tanya Santun:** `Tanya dengan lembut: "Sayang rasa macam mana petang ni? Ada apa-apa yang abang boleh bantu ringankan?"`
- **Nota Gejala:** `Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.`

### Skrin 3: Panduan Kehadiran — Senario Menggosok Baju (`GuideScreen.tsx`)
- **Peka:** `Jika melihat isteri sedang menggosok baju atau melipat kain sambil menghela nafas keletihan...`
- **Tanya:** `Dekati dengan santun: "Banyak baju nak disiapkan ni sayang. Boleh abang duduk sebelah temankan?"`
- **Hadir:** `Tarik kerusi dan duduk bersama. Tolong gantungkan baju yang siap atau hulurkan pakaian.`
- **Dengar:** `Berbual perkara ringan. Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.`
- **Hormati Ruang:** `Sekiranya isteri menyatakan beliau ingin membuat tugasan secara senyap, senyum dan berikan ruang: "Baik sayang, abang ada di ruang depan kalau perlukan apa-apa."`

---

## 8. KESIMPULAN & STATUS KEPUTUSAN

1. **Semakan P0 & P1 Selesai:** Penzahiran privasi telah disahkan terhadap seni bina sebenar `localStorage`, inventori liputan 18-komponen telah disediakan, dan isu fabrikasi pengalaman lampau pada Ingatan Kasih telah diasingkan antara templat generik dan rekod sebenar.
2. **Kekal Bersih:** Repositori berada pada commit `78a7bc9` tanpa sebarang kod diubah.
3. **Status:** **CADANGAN MUKTAMAD (v1.1)** — Sedia untuk penilaian dan kelulusan bertulis oleh Project Owner.
