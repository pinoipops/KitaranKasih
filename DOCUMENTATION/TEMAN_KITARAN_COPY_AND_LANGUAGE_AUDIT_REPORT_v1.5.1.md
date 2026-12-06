# TEMAN KITARAN — COPY, TONE & LANGUAGE AUDIT REPORT v1.5.1
*(Pindaan editorial dan penyelarasan artifak selepas semakan QA v1.5)*

**Tarikh:** 26 Oktober 2026  
**Penilai:** AG (Implementation Engineer)  
**Semakan Strategik & QA:** ChatGPT (Product Strategist / QA Coordinator)  
**Kelulusan Akhir:** Project Owner (Menunggu Kelulusan)  
**Status Dokumen:** **CADANGAN UNTUK SEMAKAN & KELULUSAN (PROPOSAL ONLY — NOT APPROVED FOR IMPLEMENTATION)**  

---

> [!IMPORTANT]
> **PENGESAHAN SEMPADAN OPERASI (MANDATORY BOUNDARIES)**
> 1. **Fasa Audit & Cadangan Sahaja:** Dokumen ini merupakan laporan audit bahasa, ketepatan privasi dan lembaran cadangan teks. **Tiada sebarang fail kod sumber diubah, tiada fungsi dilaksanakan, dan tiada deployment dilakukan.**
> 2. **Integriti Logik Kitaran:** Tiada sebarang algoritma pengiraan, formula kalendar, atau model data yang diubah di bawah alasan penyuntingan bahasa.
> 3. **Status Cadangan:** Semua teks yang dicadangkan di sini kekal sebagai **CADANGAN (PROPOSAL)** sehingga diluluskan secara bertulis oleh Project Owner.

---

## 1. PENGESAHAN STATUS REPOSITORI (GIT INTEGRITY EVIDENCE)

Berdasarkan semakan konsistensi pelaporan status Git pada direktori projek `F:\Kitaran seharusnya Bermula Manja`:

```text
$ git rev-parse HEAD
78a7bc90e5c0cdd4e0b2d14573795755005006c8

$ git status --short
?? DOCUMENTATION/

$ git diff --stat
(tiada perubahan pada fail yang dijejak)
```

### Penzahiran Status Pokok Kerja:
- **Fail Dijejak (*Tracked Files*):** Perintah `git diff --stat` mengesahkan tiada sebarang perubahan dilakukan pada fail kod sumber yang dijejak sejak commit `78a7bc9`.
- **Kewujudan Direktori Tidak Dijejak (*Untracked Directory*):** Perintah `git status --short` melaporkan kehadiran direktori tidak dijejak `?? DOCUMENTATION/`. Maka repositori **tidak sepenuhnya bersih (*not completely clean*)**.
- **Konteks:** Direktori `DOCUMENTATION/` mengandungi dokumen spesifikasi asal `Teman_Kitaran_Piagam_Produk_dan_Operasi_Pasukan_v1.0.docx` yang sengaja dibiarkan tidak dijejak bagi mematuhi sempadan ketat Seksyen 3 Piagam Produk yang melarang sebarang pengubahsuaian, pemindahan atau pemadaman fail spesifikasi luaran.

---

## 2. INVENTORI, METODOLOGI PENGIRAAN & SKOP LIPUTAN AUDIT KOD SUMBER

Bagi menyelesaikan maklum balas **P2-03** ChatGPT mengenai kebolehulangan (*reproducibility*) kaedah pengiraan 358 rentetan:

### A. Metodologi Pengiraan & Peraturan Audit:
1. **Penemuan Fail (*File Discovery*):**
   Arahan PowerShell berikut digunakan khusus untuk **mengenalpasti dan menyenaraikan** fail komponen UI dalam `src/`:
   ```powershell
   Get-ChildItem -Recurse -File "f:\Kitaran seharusnya Bermula Manja\src" -Filter "*.tsx"
   ```
2. **Kaedah Pengiraan Rentetan (358 Rentetan):**
   Pengiraan 358 rentetan teks diperoleh melalui **inventori semakan manual berstruktur (*systematic manual audit inventory*)** terhadap setiap satu daripada 17 fail komponen UI yang disenaraikan di bawah, dengan meneliti teks yang dipaparkan kepada pengguna akhir (*user-facing text strings*).

   **Nota kebolehulangan:** Angka 358 ialah hasil inventori semakan manual yang dilaporkan oleh AG. Lejar item-per-item yang membolehkan pihak lain mengira semula semua 358 rentetan tidak disertakan dalam pakej ini; oleh itu, kiraan tersebut **belum direplikasi secara bebas**. Jumlah per fail di bawah ialah ringkasan inventori, bukan bukti bebas bagi setiap item.
3. **Peraturan Kemasukan (*Inclusion Criteria*):**
   - Nod teks statik dalam elemen JSX (contoh: teks dalam `<p>`, `<h1>`–`<h6>`, `<span>`, `<button>`, `<div>`, `<label>`).
   - Nilai atribut antaramuka yang boleh dibaca pengguna: `placeholder="..."`, `aria-label="..."`, dan `title="..."`.
   - Rentetan templat mesej amaran, lencana fasa, atau teks pengesahan modal yang dipaparkan kepada pengguna.
4. **Peraturan Pengecualian (*Exclusion Criteria*):**
   - Nama pengenal kod, pemboleh ubah, fungsi, dan jenis TypeScript (`interface`, `type`).
   - Laluan modul import (`import ... from '...'`).
   - Kelas penggayaan Tailwind CSS (`className="..."`).
   - Kunci storan dalaman pelayar (contoh: kunci `'teman_kitaran_cycles'` dalam `localStorage`).
   - Pengenal ujian atau atribut automasi (contoh: `data-testid`).

### B. Pecahan Kategori Inventori:
1. **Kategori A: 17 Komponen UI Kod Sumber Sebenar dalam `src/`:** Mengandungi **358 rentetan teks** antaramuka pengguna yang disemak secara manual mengikut peraturan di atas.
2. **Kategori B: 1 Dokumen Spesifikasi Cadangan Pengalaman Pengguna (Luar `src/`):** Mengandungi **22 rentetan teks** cadangan skrin baharu (`Proposal v1.0`).
- **JUMLAH KESELURUHAN:** **18 fail / dokumen**, tepat **380 rentetan teks disemak** (358 rentetan kod sumber sedia ada + 22 rentetan teks cadangan baharu).

### C. Jadual Liputan 18 Fail Yang Disenaraikan:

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

Bagi memenuhi ketetapan **P1-01**, **P2-01**, dan **P2-02** ChatGPT:

### A. Skop Ujian & Had Kesimpulan (Penyelarasan P1-01 & P2-01)
- **Alat Penguji:** Google Chrome Headless v120+ melalui Chrome DevTools Protocol (`Network.enable`).
- **Laluan Ujian Yang Dijalankan (*Tested Path*):** Laman Aluan Onboarding → Pemuatan Data Sampel → Navigasi Dashboard → Kalendar → Graf Pola Kitaran.
- **Penzahiran Had Rangkaian & Rujukan Privasi Google Fonts:**  
  *Dalam laluan ujian yang dijalankan, tiada permintaan XHR/Fetch untuk API data pengguna, analitik atau telemetri direkodkan. Tiga permintaan luaran kepada Google Fonts direkodkan bagi memuatkan fail CSS dan fon woff2. Berdasarkan kenyataan rasmi Google, pelayan Google semestinya menerima maklumat sambungan teknikal seperti alamat IP pelanggan bagi menghantar fail fon tersebut. Google menyatakan bahawa data permintaan Google Fonts tidak digunakan untuk membina profil pengguna atau mensasarkan iklan:*
  - [Google Fonts FAQ — Privacy](https://developers.google.com/fonts/faq/privacy)
  - [Google Blogs: "Your Privacy and Google Fonts"](https://www.googblogs.com/your-privacy-and-google-fonts/)  
  *(Kenyataan bahawa data fon tidak digunakan untuk pemprofilan atau pengiklanan adalah berdasarkan kenyataan rasmi Google sendiri, dan bukan merupakan jaminan bebas yang dibuat oleh Teman Kitaran).*
  *Ujian ini terhad kepada laluan yang diuji dan tidak meliputi semua fungsi, keadaan luar talian/dalam talian, atau skrin eksport/import aplikasi.*

### B. Pengesahan Bebas Fail Log Mentah (Penyelarasan P2-02)
Fail log mentah penuh disediakan sebagai artifak mudah alih (*portable artifact*) yang boleh disemak secara bebas:

- **Lokasi Artifak Bukti (laluan kanonik dalam pakej serahan):** [`./network_verification_log.json`](./network_verification_log.json)
- **Nama Fail:** `network_verification_log.json`
- **Saiz Fail:** 2,272 bait (disahkan terhadap artifak yang disertakan dalam pakej ini)
- **Algoritma:** SHA-256
- **Nilai Hash SHA-256:**  
  `6C46DD71547D68EBF2322AA3FA657AD66D7AF6C588CB2F5A447FA83F39DA0C9D`
- **Arahan Pengesahan Semula Relatif (PowerShell):**  
  ```powershell
  Get-FileHash ./network_verification_log.json -Algorithm SHA256
  ```

### C. Kandungan Lengkap Objek JSON Log Mentah:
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

Semua pembetulan telah diperhalusi untuk memasukkan penzahiran privasi dengan had ujian yang tepat (P1-01), pautan sumber Google Fonts (P2-01), perincian akses profil pelayar, pembezaan tepat titik graf vs jalur fasa kalendar, serta bahasa Melayu yang matang dan empati:

| ID | Skrin & Fail (Baris) | Teks Asal | Teks Cadangan Akhir (Untuk Semakan) | Rasional & Penambahbaikan | Kategori & Keterukan | Pemilik Keputusan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **ONB-001** | `OnboardingModal.tsx` (L380) | `"Data anda selamat 100% secara peribadi dalam peranti anda..."` | `"Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Dalam laluan ujian yang dijalankan, tiada permintaan XHR/Fetch bagi API data pengguna, analitik atau telemetri direkodkan. Aplikasi memuatkan fon daripada Google Fonts; permintaan fon menghantar maklumat sambungan teknikal seperti alamat IP kepada Google. Ujian ini tidak meliputi semua fungsi atau keadaan aplikasi. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat rekod. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang."` | **Penyelarasan P1-01 & P2-01:** Menyelaraskan dakwaan privasi dengan had ujian yang tepat (tiada permintaan XHR/Fetch data/analitik dalam laluan diuji), menyatakan penghantaran IP bagi fon luaran berasaskan [Google Fonts Privacy FAQ](https://developers.google.com/fonts/faq/privacy) dan [Kenyataan Rasmi Google](https://www.googblogs.com/your-privacy-and-google-fonts/), serta memperincikan had capaian profil pelayar bersama. | `Privacy & Security` (Tinggi) | Project Owner | **CADANGAN** |
| **ONB-002** | `OnboardingModal.tsx` (L235) | `"Masukkan tarikh hari pertama haid terakhir isteri anda untuk mula mengesan kitaran."` | `"Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar."` | Menolak pemantauan rahsia; menegaskan persetujuan isteri sebelum memasukkan tarikh. | `Consent & Boundaries` (Sederhana) | Project Owner | **CADANGAN** |
| **ONB-003** | `OnboardingModal.tsx` (L187) | `"Cuba Terus dengan Data Contoh (Pilihan Cepat)"` | `"Lihat contoh demonstrasi (tanpa rekod peribadi)."` | Mengelakkan kekeliruan pengguna menyangka data simulasi adalah data peribadi mereka. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **DASH-001** | `DashboardScreen.tsx` (L75) | `"Bersabar dan jangan besarkan perkara-perkara kecil atau remeh."` | `"Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia."` | Membuang sekatan masa "pada waktu petang"; fokus kepada tindakan de-eskalasi bila-bila masa diperlukan. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **DASH-002** | `DashboardScreen.tsx` (L183) | `"Hari ini emosi isteri dijangka lebih sensitif dan mudah letih."` | `"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."` | Menolak determinisma biologi; fasa kalendar tidak semestinya menentukan emosi harian. | `Medical Claim` (Tinggi) | Project Owner | **CADANGAN** |
| **DASH-003** | `DashboardScreen.tsx` (L74) | `"Tanya lembut: 'Ada apa-apa yang abang boleh tolong mudahkan hari ini?'"` | `"Tanya dengan lembut: 'Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?'"` | Bahasa Melayu harian Malaysia yang semula jadi, mesra dan neutral masa (*time-neutral*). | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-001** | `GuideScreen.tsx` (L51) | `"Beri pelukan mesra dan urut pinggang isteri untuk melegakan kesakitan."` | `"Tawarkan dahulu: 'Sayang nak abang sediakan tuam suam atau temankan sekejap?' Hormati jawapan dan pilihan beliau untuk tidak disentuh."` | **Kritikal Persetujuan:** Menghormati sempadan fizikal; sentuhan tidak dipaksakan jika isteri rimas atau sakit. | `Consent & Boundaries` (Tinggi) | Project Owner | **CADANGAN** |
| **GD-002** | `GuideScreen.tsx` (L76) | `"Jangan anggap senggugut atau keletihan sekadar 'alasan' atau perkara remeh."` | `"Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh."` | Bahasa empati langsung tanpa memerlukan dakwaan biologi umum yang tidak perlu. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **GD-003** | `GuideScreen.tsx` (L180) | `"JANGAN sekali-kali bertanya secara sindiran: 'Awak ni PMS ke apa?'..."` | `"Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan."` | Nada tegas, matang dan profesional tanpa huruf besar (*caps lock*) yang menjerit. | `Emotional Tone` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-001** | `PartnerNotesScreen.tsx` (L97) | `"Ruang menulis kata penghargaan... Sulit secara lalai..."` | `"Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan secara setempat pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat catatan yang disimpan."` | **Perhalusan Editorial:** Menyelaraskan teks dengan penzahiran profil pelayar yang sama agar mekanisme akses fizikal difahami dengan jelas. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **PN-002** | `PartnerNotesScreen.tsx` (L238) | `"tetapkan kata kunci peranti untuk keselamatan"` | `"Catatan ini disimpan pada peranti ini. Jika berkongsi peranti dengan orang lain, sesiapa yang boleh membuka profil pelayar yang sama boleh melihat catatan yang disimpan."` | Mengelakkan arahan mengelirukan seolah-olah aplikasi mempunyai kunci kata laluan dalaman. | `Privacy & Security` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-001**| `ComparisonScreen.tsx` (L108) | `"Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal."` | `"Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan."` | Menggantikan frasa akademik kaku dengan penjelasan jelas menggunakan istilah konsisten *"catatan yang anda masukkan"*. | `Medical Claim` (Sederhana) | Project Owner | **CADANGAN** |
| **COMP-002**| `SummaryScreen.tsx` (L74) | `"Data Sah (≥3 kitaran)"` | `"Purata tersedia (≥3 kitaran direkodkan)"` | Mengelakkan tanggapan bahawa kitaran 1 dan 2 adalah 'tidak sah' (*invalid*). | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
| **CHRT-001**| `ChartsScreen.tsx` (L614) | `"✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi)..."` | `"Titik menandakan nilai yang direkodkan. Hari tanpa catatan ditandakan 'Tiada rekod'. Jalur fasa di bawah menunjukkan fasa anggaran berdasarkan kalendar."` | **Membezakan Data & Disahkan Kod:** Menepati implementasi kod SVG di mana lengkung terputus pada hari tiada rekod dan tiada interpolasi dibuat. | `Clarity` (Rendah) | Project Owner | **CADANGAN** |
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
| **Input Pengguna** | **Catatan yang anda masukkan** | *Log, data sebenar, rekod sah, data input* | Kekalkan istilah *"catatan yang anda masukkan"* secara konsisten bagi merujuk input kendiri. |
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
| **DuoSync** | **Status Platform Bercanggah:** Laman ciri rasmi pembangun masih menyatakan versi Android *"Coming Soon"*. Namun demikian, senarai Google Play bagi **"DuoSync Period Tracker for Men"** (`com.duosync.app`) kini wujud secara rasmi dengan pilihan butang *Install* dan mencatatkan lebih daripada 1,000 muat turun. Berdasarkan tarikh semakan, berkemungkinan besar halaman pemasaran pembangun belum dikemas kini berbanding menyimpulkan tiada versi Android. Menyediakan penjejakan fasa pasangan pada peranti, panduan fasa harian, peringatan pilihan untuk haid, PMS dan ovulasi, serta integrasi tarikh penting perkahwinan. | [DuoSync — Feature Page](https://duosync.io/duosync-period-tracker-for-partners/) & [Google Play Store](https://play.google.com/store/apps/details?id=com.duosync.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Komunikasi berorientasikan peringatan kalendar sehala; bimbingan empati dua hala atau gelung maklum balas emosi daripada isteri tidak disenaraikan dalam halaman ciri rasmi yang disemak. |
| **PHASES. Cycle Tracker & Diary** *(oleh myNFP)* | Aplikasi Android di Google Play (`de.mynfp.phases`) oleh pembangun myNFP. Deskripsi rasmi menyatakan aplikasi ini direka untuk wanita dan "for men, too" bagi merekodkan kitaran dan kehidupan pasangan secara bersama. | [PHASES di Google Play](https://play.google.com/store/apps/details?id=de.mynfp.phases) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Pendekatan tertumpu kepada log harian kalendar dan perkongsian data asas; panduan mengatasi sikap defensif suami tidak disenaraikan dalam penerangan ciri rasmi. |
| **Phases: Cycle Syncing** *(oleh Nuno Lopes)* | Aplikasi iOS di Apple App Store oleh pembangun Nuno Lopes, dihubungkan dengan laman web `phases-cycle.me`. Tertumpu kepada penyelarasan gaya hidup, senaman dan produktiviti wanita mengikut 4 fasa kitaran (*cycle syncing*). | [Phases: Cycle Syncing — App Store](https://apps.apple.com/us/app/phases-cycle-syncing/id6758553763) & [phases-cycle.me](https://phases-cycle.me/) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Produk ini disasarkan kepada individu wanita untuk perancangan gaya hidup kendiri, bukan aplikasi khusus bimbingan empati suami. |
| **CivvyMode** | Aplikasi Android di Google Play (`com.civvymode.app`) yang menggunakan gaya *"Tactical Relationship Assistant"* dengan sistem kod status harian *"Code Green / Yellow / Red"* (DEFCON) untuk memberi taklimat status kepada pasangan lelaki. | [CivvyMode di Google Play](https://play.google.com/store/apps/details?id=com.civvymode.app) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Gaya taktikal ini merupakan strategi penjenamaan pembangun. Teman Kitaran berpendirian bahawa metafora 'amaran bahaya' ini berisiko membina sikap defensif dan rasa takut suami, bertentangan dengan prinsip empati dan kelembutan Teman Kitaran. |
| **Clue Connect** | Ciri perkongsian kitaran 1-ke-1 dalam ekosistem Clue. **Pihak yang berkongsi kitarannya wajib melanggan Clue Plus**, manakala **pihak yang melihat boleh menggunakan akaun percuma**. Kedua-duanya memerlukan akaun Clue. Hanya berkongsi hari haid, tetingkap subur, ovulasi dan PMS. Catatan harian (mood, tenaga, sakit) **tidak dikongsi**. | [Clue Support: How can I share my cycle using Clue Connect?](https://support.helloclue.com/hc/en-us/articles/14582034397597-How-can-I-share-my-cycle-with-someone-using-Clue-Connect) (Diakses: 26 Okt 2026). | *Analisis Teman Kitaran:* Skop Clue Connect tertumpu kepada perkongsian kalendar kesuburan/haid aras tinggi; ia tidak menyediakan bimbingan komunikasi empati harian atau sokongan kehadiran fizikal (*presence-based support*). Ini adalah perbezaan skop produk, bukan kecacatan teknikal Clue. |

---

## 7. LEMBARAN CADANGAN TEKS UI AKHIR UNTUK SEMAKAN (PROPOSAL ONLY)

Berikut ialah skrip UI yang telah diselaraskan mengikut dapatan semakan QA ChatGPT v1.4 untuk pertimbangan kelulusan Project Owner:

### Skrin 1: Laman Utama / Aluan (`OnboardingModal.tsx`)
- **Tajuk:** `Teman Kitaran`
- **Slogan:** `Saling memahami. Lebih dekat setiap hari.`
- **Kad 1:** `Kalendar & Fasa Kitaran — Ketahui jangkaan fasa dan bersedia lebih awal secara tenang.`
- **Kad 2:** `Graf Pola Peribadi — Kenali corak simptom fizikal, mood dan tahap tenaga berdasarkan catatan yang anda masukkan.`
- **Kad 3:** `Panduan Sokongan Empati — Cadangan praktikal untuk menemani isteri dan berkongsi beban harian.`
- **Butang 1:** `Mula Sekarang`
- **Butang 2:** `Lihat contoh demonstrasi (tanpa rekod peribadi)`
- **Penzahiran Privasi & Had Rangkaian (Diselaraskan P1-01):**  
  `"Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Dalam laluan ujian yang dijalankan, tiada permintaan XHR/Fetch bagi API data pengguna, analitik atau telemetri direkodkan. Aplikasi memuatkan fon daripada Google Fonts; permintaan fon menghantar maklumat sambungan teknikal seperti alamat IP kepada Google. Ujian ini tidak meliputi semua fungsi atau keadaan aplikasi. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat rekod. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang."`

### Skrin 2: Hari Ini / Dashboard (`DashboardScreen.tsx`)
- **Status Fasa:** `Hari ke-[N] Kitaran — Fasa [Nama Fasa] (Anggaran)`
- **Peringatan Lembut:** `Hari ini, hadir dengan tenang dan dengar dengan penuh perhatian.`
- **Panduan De-eskalasi Suami:** `Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.`
- **Tanya Santun:** `Tanya dengan lembut: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"`
- **Nota Gejala:** `Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.`

### Skrin 3: Panduan Kehadiran — Senario Menggosok Baju (`GuideScreen.tsx`)
- **Peka:** `Jika melihat isteri sedang menggosok baju atau melipat kain sambil menghela nafas keletihan...`
- **Tanya (Berbentuk Tawaran):** `Dekati dengan santun: "Banyak baju nak disiapkan ni sayang. Boleh abang duduk sebelah temankan?"`
- **Hadir:** `Tarik kerusi dan duduk bersama. Tolong gantungkan baju yang siap atau hulurkan pakaian jika beliau sudi.`
- **Dengar:** `Berbual perkara ringan. Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.`
- **Hormati Ruang:** `Sekiranya isteri menyatakan beliau ingin membuat tugasan secara senyap, senyum dan berikan ruang: "Baik sayang, abang ada di ruang depan kalau perlukan apa-apa."`

---

## 8. KESIMPULAN & STATUS KEPUTUSAN

### 8.1 Resolusi Editorial dan Privasi yang Dilaporkan dalam v1.5:
1. **P1-01 (Penyelarasan Teks Privasi ONB-001):** Ayat privasi pada ONB-001 dan Seksyen 7 diselaraskan secara tepat dengan skop ujian Seksyen 3: menyatakan tiada permintaan XHR/Fetch untuk data pengguna, analitik atau telemetri dalam laluan yang diuji, menyatakan bahawa permintaan fon menghantar maklumat teknikal (seperti IP) kepada Google, dan secara jujur menyatakan bahawa ujian ini tidak meliputi semua fungsi atau keadaan aplikasi.
2. **P2-01 (Pautan Terus Sumber Privasi Google Fonts):** Pautan rasmi kepada [Google Fonts FAQ — Privacy](https://developers.google.com/fonts/faq/privacy) dan artikel rasmi [Google Blogs: "Your Privacy and Google Fonts"](https://www.googblogs.com/your-privacy-and-google-fonts/) disertakan, dengan penzahiran bahawa pernyataan tiada pemprofilan/pengiklanan adalah kenyataan rasmi Google sendiri.
3. **P2-02 (Penggantian Pautan `file:///` Mesin Khusus):** Pakej ini menggunakan satu laluan artifak kanonik, `./network_verification_log.json`, kerana fail laporan dan fail log diletakkan pada direktori akar pakej yang sama. Fail log berukuran 2,272 bait dengan hash SHA-256 `6C46DD71547D68EBF2322AA3FA657AD66D7AF6C588CB2F5A447FA83F39DA0C9D`; arahan PowerShell untuk pengesahan semula disediakan dalam Seksyen 3.
4. **P2-03 (Metodologi Pengiraan 358 Rentetan):** Seksyen 2 menjelaskan secara terperinci bahawa arahan PowerShell digunakan bagi penemuan fail, manakala kiraan 358 rentetan terhasil daripada inventori semakan manual berstruktur mengikut kriteria kemasukan dan pengecualian yang didokumenkan secara telus.
5. **Perhalusan Editorial:** Istilah *"catatan yang anda masukkan"* dan ayat *"sesiapa yang boleh membuka profil pelayar yang sama"* diguna pakai secara konsisten pada seluruh dokumen.

### 8.2 Tiada Perubahan Kod Dilaporkan (Fail Dijejak)
- Fail kod sumber yang dijejak tidak mengalami sebarang perubahan dan kekal pada commit `78a7bc9`.
- Direktori tidak dijejak `DOCUMENTATION/` kekal tidak disentuh mengikut sempadan Piagam Produk.

### 8.3 Perubahan Editorial kepada v1.5.1
- Saiz fail log diselaraskan kepada **2,272 bait** berdasarkan artifak log yang disertakan; SHA-256 dikekalkan kerana hash artifak sepadan.
- Laluan artifak diseragamkan kepada `./network_verification_log.json`. Pakej serahan menempatkan fail laporan dan log pada direktori yang sama.
- Had kebolehulangan dinyatakan secara jelas: angka 358 ialah kiraan inventori manual AG dan belum direplikasi secara bebas tanpa lejar item-per-item.

### 8.4 Status Dokumen
- **STATUS: CADANGAN MUKTAMAD (v1.5.1) — PROPOSAL ONLY.** Sedia untuk pertimbangan kelulusan bertulis oleh Project Owner; belum diluluskan untuk pelaksanaan kod.
