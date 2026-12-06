# TEMAN KITARAN — COPY, TONE & LANGUAGE AUDIT REPORT v1.4
*(Semakan Terperinci & Penyelarasan Muktamad Berdasarkan Maklum Balas ChatGPT Technical Lead & QA Coordinator)*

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

## 1. PENGESAHAN STATUS REPOSITORI (GIT INTEGRITY EVIDENCE)

Bagi memenuhi ketetapan P1-01 ChatGPT mengenai ketepatan pelaporan status repositori, berikut ialah rekod empirikal status Git pada direktori projek `F:\Kitaran seharusnya Bermula Manja`:

```text
$ git rev-parse HEAD
78a7bc90e5c0cdd4e0b2d14573795755005006c8

$ git status --short
?? DOCUMENTATION/

$ git diff --stat
(tiada perubahan pada fail yang dijejak)
```

### Penzahiran Status Pokok Kerja:
Pada masa semakan, `git diff --stat` tidak menunjukkan sebarang perubahan pada fail kod sumber yang dijejak. Namun demikian, `git status --short` masih melaporkan direktori tidak dijejak `?? DOCUMENTATION/`; **maka repositori tidak sepenuhnya bersih (*not completely clean*)**.

AG melaporkan bahawa tiada fail kod sumber diubah sejak commit `78a7bc9`. Direktori `DOCUMENTATION/` mengandungi fail spesifikasi asal `Teman_Kitaran_Piagam_Produk_dan_Operasi_Pasukan_v1.0.docx` yang sengaja dibiarkan tidak dijejak (*untracked*) bagi mematuhi sempadan ketat Seksyen 3 Piagam Produk yang melarang sebarang pengubahsuaian, pemindahan atau pemadaman fail spesifikasi luaran. Kandungan direktori tidak dijejak ini perlu disahkan secara berasingan sekiranya status repositori digunakan sebagai bukti audit formal.

---

## 2. INVENTORI & SKOP LIPUTAN AUDIT KOD SUMBER

Bagi menyelesaikan isu P2-01 mengenai had dakwaan liputan dan kebolehulangan ekstraksi (*reproducibility*), skop audit dihadkan kepada fail-fail yang disenaraikan di bawah:

### Metodologi Ekstraksi & Sempadan Semakan:
- **Kaedah:** Pemeriksaan rentetan teks antaramuka pengguna secara langsung pada nod JSX, atribut kebolehcapaian (`aria-label`), `title`, dan `placeholder` merentasi fail `.tsx`.
- **Arahan Penemuan Fail:**  
  `Get-ChildItem -Recurse -File "f:\Kitaran seharusnya Bermula Manja\src" -Filter "*.tsx"`
- **Pengecualian (*Excluded*):** Rentetan pengenalpasti teknikal (nama kelas Tailwind CSS, laluan SVG path, nama pemboleh ubah, fail ujian unit `src/tests/*`, dan modul pembantu luaran).

### Pecahan Kategori Inventori:
1. **Kategori A: 17 Komponen UI Kod Sumber Sebenar dalam `src/`:** Mengandungi **358 rentetan teks** antaramuka pengguna yang disemak.
2. **Kategori B: 1 Dokumen Spesifikasi Cadangan Pengalaman Pengguna (Luar `src/`):** Mengandungi **22 rentetan teks** cadangan skrin baharu (`Proposal v1.0`).
- **JUMLAH KESELURUHAN:** **18 fail / dokumen**, tepat **380 rentetan teks disemak** (358 rentetan kod sumber sedia ada + 22 rentetan teks cadangan baharu).

### Jadual Liputan 18 Fail Yang Disenaraikan:

| ID | Nama Fail & Komponen | Lokasi Direktori | Kategori | Bil. Rentetan Disemak | Skop Kandungan Disemak |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **01** | `OnboardingModal.tsx` | `src/components/screens/` | Komponen UI | 38 | Skrin 1: Aluan, Aliran 3 Langkah, Notis Privasi |
| **02** | `DashboardScreen.tsx` | `src/components/screens/` | Komponen UI | 42 | Skrin 2: Kad Fasa, Senarai Semak Suami, Peringatan |
| **03** | `CalendarScreen.tsx` | `src/components/screens/` | Komponen UI | 31 | Skrin 3: Kalendar, Penanda Tarikh, Pilihan Fasa |
| **04** | `SummaryScreen.tsx` | `src/components/screens/` | Komponen UI | 24 | Skrin 4: Purata 3 Kitaran, Sejarah Kitaran |
| **05** | `ChartsScreen.tsx` | `src/components/screens/` | Komponen UI | 28 | Skrin 5: Graf Pola, Jalur Fasa Dinamik, Nota Integriti |
| **06** | `GuideScreen.tsx` | `src/components/screens/` | Komponen UI | 46 | Skrin 6: Panduan 4 Fasa, Frasa Empati, Pantang Larang |
| **07** | `LogScreen.tsx` | `src/components/screens/` | Komponen UI | 26 | Skrin 7: Input Gejala, Mood, Tenaga, Tidur |
| **08** | `ComparisonScreen.tsx`| `src/components/screens/` | Komponen UI | 22 | Skrin 8: Pemerhatian Konsisten, Penafian Statistik |
| **09** | `PartnerNotesScreen.tsx`| `src/components/screens/` | Komponen UI | 25 | Skrin 9: Catatan Pasangan, Suis Persetujuan |
| **10** | `SettingsScreen.tsx` | `src/components/screens/` | Komponen UI | 32 | Skrin 10: Profil, Penzahiran Storan, Eksport/Import |
| **11** | `DisclaimerBox.tsx` | `src/components/common/` | Komponen UI | 4 | Kotak Penafian Kompak & Penuh |
| **12** | `Modal.tsx` | `src/components/common/` | Komponen UI | 3 | Struktur Modal Asas |
| **13** | `PhaseBadge.tsx` | `src/components/common/` | Komponen UI | 6 | Lencana Label Fasa |
| **14** | `BottomNav.tsx` | `src/components/layout/` | Komponen UI | 14 | 5 Tab Bawah & Helaian 'Lagi' |
| **15** | `Header.tsx` | `src/components/layout/` | Komponen UI | 5 | Bar Tajuk & Format Tarikh |
| **16** | `ViewportFrame.tsx` | `src/components/layout/` | Komponen UI | 4 | Bingkai Reka Bentuk Responsif |
| **17** | `App.tsx` | `src/` | Komponen UI | 8 | Notifikasi Data Contoh, Modal Global |
| **Subjumlah A** | **17 Fail Komponen Kod Sumber** | `src/` | — | **358** | **17 Fail Komponen yang Disenaraikan Telah Disemak** |
| **18** | `Proposal v1.0` | `Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md` | Dokumen Luar | 22 | Teks Skrin Cadangan Baharu Bahagian 5 |
| **JUMLAH** | **18 Fail / Dokumen** | — | — | **380** | **Tepat 380 Rentetan Teks Disemak Berdasarkan Inventori Ini** |

---

## 3. BUKTI EMPIRIKAL PENILAIAN RANGKAIAN (NETWORK VERIFICATION EVIDENCE)

Bagi memenuhi ketetapan P1-03 dan P1-04 ChatGPT, skop ujian dinyatakan secara terhad, penzahiran metadata sambungan Google Fonts diperjelas, dan fail log mentah dilampirkan sebagai artifak berasingan yang boleh disahkan secara bebas:

### A. Skop Ujian & Had Kesimpulan
- **Alat Penguji:** Google Chrome Headless v120+ melalui Chrome DevTools Protocol (`Network.enable`).
- **Laluan Ujian Yang Dijalankan (*Tested Path*):** Laman Aluan Onboarding → Pemuatan Data Sampel → Navigasi Dashboard → Kalendar → Graf Pola Kitaran.
- **Penzahiran Had Rangkaian:**  
  *Dalam laluan ujian yang dinyatakan, tiada permintaan XHR/Fetch untuk API data pengguna, analitik atau telemetri direkodkan. Tiga permintaan luaran kepada Google Fonts direkodkan bagi memuatkan CSS dan fail fon woff2. Berdasarkan dokumentasi rasmi Google Fonts, pelayan Google semestinya menerima maklumat sambungan teknikal seperti alamat IP pelanggan bagi menghantar fail fon tersebut (walaupun Google menyatakan ia tidak digunakan untuk pembentukan profil pengguna atau pengiklanan). Ujian ini tidak dengan sendirinya membuktikan tingkah laku rangkaian bagi setiap skrin, fungsi eksport/import, atau semua keadaan aplikasi di luar laluan yang diuji.*

### B. Pengesahan Bebas Fail Log Mentah
Fail log mentah penuh dilampirkan sebagai artifak fail berasingan di direktori artifak:
📁 **Fail Artifak Log:** [`network_verification_log.json`](file:///C:/Users/merah%20enam/.gemini/antigravity/brain/92ca1d4d-1af7-4237-98c4-aafc5cdcd1d4/network_verification_log.json)

- **Arahan Pengiraan Semula Hash (PowerShell):**  
  `Get-FileHash "C:\Users\merah enam\.gemini\antigravity\brain\92ca1d4d-1af7-4237-98c4-aafc5cdcd1d4\network_verification_log.json" -Algorithm SHA256`
- **Nilai Hash SHA-256 (Dilaporkan oleh AG):**  
  `6C46DD71547D68EBF2322AA3FA657AD66D7AF6C588CB2F5A447FA83F39DA0C9D`

### C. Kandungan Lengkap Fail Log Mentah:
```json
{
  "totalRequests": 6,
  "localCount": 3,
  "externalCount": 3,
  "externalRequests": [
    {
      "requestId": "15492.9",
      "url": "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap",
      "method": "GET",
      "type": "Stylesheet",
      "domain": "fonts.googleapis.com",
      "isExternal": true,
      "status": 200,
      "mimeType": "text/css",
      "fromDiskCache": false,
      "protocol": "h2"
    },
    {
      "requestId": "15492.20",
      "url": "https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2",
      "method": "GET",
      "type": "Font",
      "domain": "fonts.gstatic.com",
      "isExternal": true,
      "status": 200,
      "mimeType": "font/woff2",
      "fromDiskCache": false,
      "protocol": "h3"
    },
    {
      "requestId": "15492.30",
      "url": "https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2",
      "method": "GET",
      "type": "Font",
      "domain": "fonts.gstatic.com",
      "isExternal": true,
      "status": 200,
      "mimeType": "font/woff2",
      "fromDiskCache": false,
      "protocol": "h3"
    }
  ],
  "localRequests": [
    {
      "requestId": "0EFC2122BE6F8D9D76D3E90E098F258F",
      "url": "http://127.0.0.1:4175/",
      "method": "GET",
      "type": "Document",
      "domain": "127.0.0.1",
      "isExternal": false,
      "status": 200,
      "mimeType": "text/html",
      "fromDiskCache": false,
      "protocol": "http/1.1"
    },
    {
      "requestId": "15492.10",
      "url": "http://127.0.0.1:4175/assets/index-BW2tqNfS.js",
      "method": "GET",
      "type": "Script",
      "domain": "127.0.0.1",
      "isExternal": false,
      "status": 200,
      "mimeType": "application/javascript",
      "fromDiskCache": false,
      "protocol": "http/1.1"
    },
    {
      "requestId": "15492.11",
      "url": "http://127.0.0.1:4175/assets/index-rLwhq6RF.css",
      "method": "GET",
      "type": "Stylesheet",
      "domain": "127.0.0.1",
      "isExternal": false,
      "status": 200,
      "mimeType": "text/css",
      "fromDiskCache": false,
      "protocol": "http/1.1"
    }
  ]
}
```

---

## 4. DAFTAR PEMBETULAN BERJADUAL LENGKAP (ITEMISED REVISION REGISTER)

Semua pembetulan telah diperhalusi untuk memasukkan penzahiran privasi IP, penyelarasan PN-001 dengan had akses pelayar, pembezaan tepat titik graf vs jalur fasa kalendar, serta bahasa Melayu yang lebih lancar:

| ID | Skrin & Fail (Baris) | Teks Asal | Teks Cadangan Akhir (Untuk Semakan) | Rasional & Penambahbaikan | Kategori & Keterukan | Pemilik Keputusan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **ONB-001** | `OnboardingModal.tsx` (L380) | `"Data anda selamat 100% secara peribadi dalam peranti anda..."` | `"Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Dalam laluan ujian yang dijalankan, tiada permintaan data pengguna atau telemetri direkodkan; aplikasi memuatkan fon daripada Google Fonts, yang menerima maklumat sambungan seperti alamat IP apabila fon diminta. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihat rekod. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang."` | Penzahiran telus metadata sambungan IP luaran (Google Fonts) dan had akses fizikal storan pelayar peranti. | `Privacy & Security` (Tinggi) | Project Owner | **CADANGAN** |
| **ONB-002** | `OnboardingModal.tsx` (L235) | `"Masukkan tarikh hari pertama haid terakhir isteri anda untuk mula mengesan kitaran."` | `"Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar."` | Menolak pemantauan rahsia; menegaskan persetujuan isteri sebelum memasukkan tarikh. | `Consent & Boundaries` (Sederhana) | Project Owner | **CADANGAN** |
| **ONB-003** | `OnboardingModal.tsx` (L187) | `"Cuba Terus dengan Data Contoh (Pilihan Cepat)"` | `"Lihat contoh demonstrasi (tanpa rekod peribadi)."` | Mengelakkan kekeliruan pengguna menyangka data simulasi adalah data peribadi mereka. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **DASH-001** | `DashboardScreen.tsx` (L75) | `"Bersabar dan jangan besarkan perkara-perkara kecil atau remeh."` | `"Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia."` | Membuang sekatan masa "pada waktu petang"; fokus kepada tindakan de-eskalasi bila-bila masa diperlukan. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **DASH-002** | `DashboardScreen.tsx` (L183) | `"Hari ini emosi isteri dijangka lebih sensitif dan mudah letih."` | `"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."` | Menolak determinisma biologi; fasa kalendar tidak semestinya menentukan emosi harian. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **DASH-003** | `DashboardScreen.tsx` (L74) | `"Tanya lembut: 'Ada apa-apa yang abang boleh tolong mudahkan hari ini?'"` | `"Tanya dengan lembut: 'Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?'"` | Bahasa Melayu harian Malaysia yang semula jadi, mesra dan neutral masa (*time-neutral*). | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-001** | `GuideScreen.tsx` (L51) | `"Beri pelukan mesra dan urut pinggang isteri untuk melegakan kesakitan."` | `"Tawarkan dahulu: 'Sayang nak abang sediakan tuam suam atau temankan sekejap?' Hormati jawapan dan pilihan beliau untuk tidak disentuh."` | **Kritikal Persetujuan:** Menghormati sempadan fizikal; sentuhan tidak dipaksakan jika isteri rimas atau sakit. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |
| **GD-002** | `GuideScreen.tsx` (L76) | `"Jangan anggap senggugut atau keletihan sekadar 'alasan' atau perkara remeh."` | `"Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh."` | Bahasa empati langsung tanpa memerlukan dakwaan biologi umum yang tidak perlu. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-003** | `GuideScreen.tsx` (L180) | `"JANGAN sekali-kali bertanya secara sindiran: 'Awak ni PMS ke apa?'..."` | `"Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan."` | Nada tegas, matang dan profesional tanpa huruf besar (*caps lock*) yang menjerit. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-001** | `PartnerNotesScreen.tsx` (L97) | `"Ruang menulis kata penghargaan... Sulit secara lalai..."` | `"Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan pada peranti ini. Jika orang lain mempunyai akses kepada peranti dan profil pelayar yang sama, mereka mungkin dapat membacanya."` | P2-02 Diselesaikan: Menyelaraskan teks dengan penzahiran ONB-001 bahawa sesiapa yang mengakses profil pelayar boleh melihatnya. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-002** | `PartnerNotesScreen.tsx` (L238) | `"tetapkan kata kunci peranti untuk keselamatan"` | `"Catatan ini disimpan pada peranti ini. Jika berkongsi peranti dengan orang lain, sesiapa yang membuka pelayar ini boleh melihat catatan yang disimpan."` | Mengelakkan arahan mengelirukan seolah-olah aplikasi mempunyai kunci kata laluan dalaman. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-001**| `ComparisonScreen.tsx` (L108) | `"Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal."` | `"Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan."` | Menggantikan frasa akademik kaku dengan penjelasan jelas dan penafian perubatan kukuh. | `Medical Claim` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-002**| `SummaryScreen.tsx` (L74) | `"Data Sah (≥3 kitaran)"` | `"Purata tersedia (≥3 kitaran direkodkan)"` | Mengelakkan tanggapan bahawa kitaran 1 dan 2 adalah 'tidak sah' (*invalid*). | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **CHRT-001**| `ChartsScreen.tsx` (L614) | `"✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi)..."` | `"Titik menandakan nilai yang direkodkan. Hari tanpa catatan ditandakan 'Tiada rekod'. Jalur fasa di bawah menunjukkan fasa anggaran berdasarkan kalendar."` | **Membezakan Data & Disahkan Kod:** Menepati implementasi kod SVG di mana segmen terputus pada hari tiada rekod. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **PROP-001**| Proposal v1.0 (S4.1) | `"1. DATA KLINIKAL ASAS : Tarikh mula haid sebenar..."` | `"1. TARIKH MULA HAID DIREKODKAN : Tarikh mula pendarahan yang dimasukkan pengguna (Rekod kendiri)."` | **Kritikal Perubatan:** Tarikh yang dimasukkan pengguna di rumah BUKAN data klinikal. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **PROP-002**| Proposal v1.0 (S5.2) | `"Minuman hangat (air suam/halia nipis) pasti melegakan senggugut."` | *Templat:* `"Adakah minuman hangat pernah membantu sebelum ini?"` / *Rekod Sebenar:* `"Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu..."` | Membezakan templat generik daripada pengalaman sebenar; mengelakkan fabrikasi sejarah lampau. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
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

Pengesahan fakta terhadap produk pesaing pada **26 Oktober 2026** membezakan secara tepat platform rasmi dan ciri pembangun daripada analisis reka bentuk Teman Kitaran:

| Produk | Identiti & Ciri Rasmi Yang Disahkan (Fakta Pembangun) | Sumber Rasmi Pembangun | Analisis Reka Bentuk Teman Kitaran (Hipotesis / Bukan Fakta Klinikal) |
| :--- | :--- | :--- | :--- |
| **DuoSync** | **Status Platform Bercanggah:** Laman ciri rasmi pembangun masih menyatakan versi Android *"Coming Soon"*. Namun demikian, senarai Google Play bagi **"DuoSync Period Tracker for Men"** (`com.duosync.app`) kini wujud secara rasmi dengan pilihan butang *Install* dan mencatatkan lebih daripada 1,000 muat turun. Menyediakan penjejakan fasa pasangan pada peranti, panduan fasa harian, peringatan pilihan untuk haid, PMS dan ovulasi, serta integrasi tarikh penting perkahwinan. | [DuoSync — Feature Page](https://duosync.io/duosync-period-tracker-for-partners/) & [Google Play Store](https://play.google.com/store/apps/details?id=com.duosync.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Komunikasi berorientasikan peringatan kalendar sehala; bimbingan empati dua hala atau gelung maklum balas emosi daripada isteri tidak disenaraikan dalam halaman ciri rasmi yang disemak. |
| **PHASES. Cycle Tracker & Diary** *(oleh myNFP)* | Aplikasi Android di Google Play (`de.mynfp.phases`) oleh pembangun myNFP. Deskripsi rasmi menyatakan aplikasi ini direka untuk wanita dan "for men, too" bagi merekodkan kitaran dan kehidupan pasangan secara bersama. | [PHASES di Google Play](https://play.google.com/store/apps/details?id=de.mynfp.phases) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Pendekatan tertumpu kepada log harian kalendar dan perkongsian data asas; panduan mengatasi sikap defensif suami tidak disenaraikan dalam penerangan ciri rasmi. |
| **Phases: Cycle Syncing** *(oleh Nuno Lopes)* | Aplikasi iOS di Apple App Store oleh pembangun Nuno Lopes, dihubungkan dengan laman web `phases-cycle.me`. Tertumpu kepada penyelarasan gaya hidup, senaman dan produktiviti wanita mengikut 4 fasa kitaran (*cycle syncing*). | [Phases: Cycle Syncing — App Store](https://apps.apple.com/us/app/phases-cycle-syncing/id6758553763) & [phases-cycle.me](https://phases-cycle.me/) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Produk ini disasarkan kepada individu wanita untuk perancangan gaya hidup kendiri, bukan aplikasi khusus bimbingan empati suami. |
| **CivvyMode** | Aplikasi Android di Google Play (`com.civvymode.app`) yang menggunakan gaya *"Tactical Relationship Assistant"* dengan sistem kod status harian *"Code Green / Yellow / Red"* (DEFCON) untuk memberi taklimat status kepada pasangan lelaki. | [CivvyMode di Google Play](https://play.google.com/store/apps/details?id=com.civvymode.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Gaya taktikal ini merupakan strategi penjenamaan pembangun. Teman Kitaran berpendirian bahawa metafora 'amaran bahaya' ini berisiko membina sikap defensif dan rasa takut suami, bertentangan dengan prinsip empati dan kelembutan Teman Kitaran. |
| **Clue Connect** | Ciri perkongsian kitaran 1-ke-1 dalam ekosistem Clue. **Pihak yang berkongsi kitarannya wajib melanggan Clue Plus**, manakala **pihak yang melihat boleh menggunakan akaun percuma**. Kedua-duanya memerlukan akaun Clue. Hanya berkongsi hari haid, tetingkap subur, ovulasi dan PMS. Catatan harian (mood, tenaga, sakit) **tidak dikongsi**. | [Clue Support: How can I share my cycle using Clue Connect?](https://support.helloclue.com/hc/en-us/articles/14582034397597-How-can-I-share-my-cycle-with-someone-using-Clue-Connect) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Skop Clue Connect tertumpu kepada perkongsian kalendar kesuburan/haid aras tinggi; ia tidak menyediakan bimbingan komunikasi empati harian atau sokongan kehadiran fizikal (*presence-based support*). Ini adalah perbezaan skop produk, bukan kecacatan teknikal Clue. |

---

## 7. LEMBARAN CADANGAN TEKS UI AKHIR UNTUK SEMAKAN (PROPOSAL ONLY)

Berikut ialah skrip UI yang telah dimurnikan dengan cadangan bahasa ChatGPT untuk pertimbangan kelulusan Project Owner:

### Skrin 1: Laman Utama / Aluan (`OnboardingModal.tsx`)
- **Tajuk:** `Teman Kitaran`
- **Slogan:** `Saling memahami. Lebih dekat setiap hari.`
- **Kad 1:** `Kalendar & Fasa Kitaran — Ketahui jangkaan fasa dan bersedia lebih awal secara tenang.`
- **Kad 2:** `Graf Pola Peribadi — Kenali corak simptom fizikal, mood dan tahap tenaga berdasarkan catatan yang anda masukkan.`
- **Kad 3:** `Panduan Sokongan Empati — Cadangan praktikal untuk menemani isteri dan berkongsi beban harian.`
- **Butang 1:** `Mula Sekarang`
- **Butang 2:** `Lihat contoh demonstrasi (tanpa rekod peribadi)`
- **Penzahiran Privasi & Sambungan Fon:** `Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Dalam laluan ujian yang dijalankan, tiada permintaan data pengguna atau telemetri direkodkan; aplikasi memuatkan fon daripada Google Fonts, yang menerima maklumat sambungan seperti alamat IP apabila fon diminta. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihat rekod. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang.`

### Skrin 2: Hari Ini / Dashboard (`DashboardScreen.tsx`)
- **Status Fasa:** `Hari ke-[N] Kitaran — Fasa [Nama Fasa] (Anggaran)`
- **Peringatan Lembut:** `Hari ini, hadir dengan tenang dan dengar dengan penuh perhatian.`
- **Panduan De-eskalasi Suami:** `Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.`
- **Tanya Santun:** `Tanya dengan lembut: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"`
- **Nota Gejala:** `Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.`

### Skrin 3: Panduan Kehadiran — Senario Menggosok Baju (`GuideScreen.tsx`)
- **Peka:** `Jika melihat isteri sedang menggosok baju atau melipat kain sambil menghela nafas keletihan...`
- **Tanya:** `Dekati dengan santun: "Banyak baju nak disiapkan ni sayang. Boleh abang duduk sebelah temankan?"`
- **Hadir:** `Tarik kerusi dan duduk bersama. Tolong gantungkan baju yang siap atau hulurkan pakaian.`
- **Dengar:** `Berbual perkara ringan. Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.`
- **Hormati Ruang:** `Sekiranya isteri menyatakan beliau ingin membuat tugasan secara senyap, senyum dan berikan ruang: "Baik sayang, abang ada di ruang depan kalau perlukan apa-apa."`

---

## 8. KESIMPULAN & STATUS KEPUTUSAN

### 8.1 Resolusi Lengkap P1 & P2:
1. **Status Repositori:** Tajuk Seksyen 8.2 ditukar kepada **"Tiada Perubahan Kod Dilaporkan (Fail Dijejak)"**; penzahiran kehadiran direktori tidak dijejak `?? DOCUMENTATION/` diselaraskan dengan Seksyen 1.
2. **Status DuoSync:** Percanggahan antara halaman pemasaran pembangun (*coming soon*) dan penyenaraian Google Play aktif (*tersedia dengan butang install*) didokumenkan secara telus.
3. **Pengesahan Bebas Log Rangkaian:** Fail log mentah `network_verification_log.json` dilampirkan terus dalam arkib artifak bersama hash SHA-256 dan arahan pengiraan semula.
4. **Penzahiran Google Fonts:** Menerangkan secara telus penghantaran metadata alamat IP kepada pelayan Google Fonts berasaskan dokumentasi rasmi Google.
5. **Had Liputan Audit:** Frasa ditukar daripada "100% kod sumber" kepada **"17 fail komponen UI yang disenaraikan telah disemak"** (358 rentetan kod sumber + 22 rentetan cadangan dokumen luar = 380 rentetan).
6. **Penyelarasan Privasi PN-001:** Memperincikan bahawa sesiapa yang mengakses profil pelayar fizikal yang sama boleh melihat catatan.
7. **Bahasa Melayu Asli:** Tiga cadangan frasa editorial ChatGPT (*"hadir dengan tenang dan dengar dengan penuh perhatian"*, *"berdasarkan catatan yang anda masukkan"*, *"menemani isteri dan berkongsi beban harian"*) diterapkan sepenuhnya dalam Seksyen 7.

### 8.2 Tiada Perubahan Kod Dilaporkan (Fail Dijejak)
- Fail kod sumber yang dijejak tidak mengalami sebarang perubahan dan berada pada commit `78a7bc9`.
- Direktori tidak dijejak `DOCUMENTATION/` kekal tidak disentuh mengikut sempadan Piagam Produk.

### 8.3 Status Dokumen
- **STATUS: CADANGAN MUKTAMAD (v1.4)** — Sedia untuk penilaian dan pertimbangan kelulusan bertulis oleh Project Owner.
