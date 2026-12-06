# TEMAN KITARAN — IMPLEMENTATION TASK BRIEF v1.0.2
*(Keputusan Project Owner direkodkan bagi DASH-002, ONB-001 dan PN-002; tiada kod diubah)*

**Tarikh:** 27 Oktober 2026  
**Peranan Penyedia:** Senior Implementation Engineer, QA Coordinator & Privacy-by-Design Reviewer (AG)  
**Rujukan Asas:**
1. `TEMAN_KITARAN_COPY_AND_LANGUAGE_AUDIT_REPORT_v1.5.2.md`
2. `network_verification_log.json` (SHA-256: `6C46DD71547D68EBF2322AA3FA657AD66D7AF6C588CB2F5A447FA83F39DA0C9D`)
3. Repositori Teman Kitaran pada Commit Baseline: `78a7bc90e5c0cdd4e0b2d14573795755005006c8`
4. Piagam Produk & Operasi Pasukan Teman Kitaran v1.0  
**Status Dokumen:** **KEPUTUSAN PROJECT OWNER DIREKODKAN — PELAKSANAAN KOD BELUM DIBENARKAN** (Task Brief dikemas kini; arahan pelaksanaan berasingan masih diperlukan)

---

> [!IMPORTANT]
> **PENGESAHAN SEMPADAN OPERASI MUTLAK (MANDATORY BOUNDARIES)**
> 1. **Tugasan Perancangan & Dokumentasi Sahaja:** Dokumen ini disediakan semata-mata sebagai pelan kerja teknikal. **Tiada sebarang baris kod sumber (.tsx/ts/css), fail konfigurasi, aset atau fail ujian yang diubah.**
> 2. **Tiada Operasi Git Yang Mengubah Keadaan:** Tiada sebarang `commit`, `push`, `merge`, `rebase`, `reset`, `checkout`, atau `stash` dilakukan.
> 3. **Perlindungan Direktori Spesifikasi:** Direktori `DOCUMENTATION/` kekal tidak dijejak (`untracked`) dan tidak disentuh sama sekali.
> 4. **Integriti Klinikal & Logik Kitaran:** Tiada sebarang perubahan kepada formula pengiraan kitaran, anggaran fasa, struktur storan `localStorage`, atau aliran persetujuan.
> 5. **Kebenaran Bertulis Diperlukan:** Sebarang pelaksanaan fizikal pada kod sumber hanya dibenarkan selepas arahan pelaksanaan rasmi dikeluarkan secara bertulis oleh **Project Owner**.

---

## REKOD KEPUTUSAN PROJECT OWNER — 27 OKTOBER 2026

Tiga keputusan terbuka daripada versi v1.0.1 telah diterima dan direkodkan seperti berikut:

| ID | Keputusan Project Owner | Kesan kepada Task Brief |
| :--- | :--- | :--- |
| **DASH-002** | **Pilihan A dipilih.** Letakkan penjelasan fasa anggaran sebagai teks bantuan statik dalam `DashboardScreen.tsx`; jangan ubah `src/utils/cycleCalculator.ts`. | Tutup keputusan seni bina; tambah teks bantuan Dashboard dalam changeset dan kriteria penerimaan. |
| **ONB-001** | **Pilihan A dipilih.** Letakkan nota teknikal privasi Google Fonts, metadata sambungan seperti alamat IP dan had laluan ujian dalam `DisclaimerBox.tsx` yang dipaparkan pada langkah 3 onboarding. | `DisclaimerBox.tsx` menjadi fail kelapan dalam changeset; tambah kriteria penerimaan dan ujian pembalutan teks. |
| **PN-002** | **Pengguguran disahkan.** Teks kata kunci peranti tidak ditemui dalam kod dan tidak akan ditambah atau diganti dengan elemen UI baharu. | Keluarkan `PN-002` daripada changeset; penzahiran akses profil pelayar dikendalikan oleh `PN-001`. |

**Nota kawalan:** Keputusan ini menutup tiga item keputusan dalam Task Brief, tetapi **bukan arahan untuk mula mengubah kod**. Pelaksanaan masih memerlukan arahan pelaksanaan bertulis berasingan daripada Project Owner. Semua butiran baseline mesti diperiksa semula sebaik sahaja arahan itu dikeluarkan.

---

## 1. RINGKASAN EKSEKUTIF & OBJEKTIF PELAKSANAAN

### 1.1 Objektif
Tugasan ini merangka pelan pelaksanaan yang berdisiplin, terperinci dan selamat bagi menyepadukan cadangan bahasa, nada empati dan penzahiran privasi berasaskan laporan audit **v1.5.2** yang diluluskan oleh Project Owner. Kelulusan audit tersebut tidak dengan sendirinya membenarkan perubahan kod; pelaksanaan memerlukan arahan bertulis berasingan.

### 1.2 Matlamat Utama:
1. **Ketepatan Penzahiran Privasi & Rangkaian:** Memisahkan teks UI ringkas daripada butiran teknikal berkenaan storan setempat `localStorage`, risiko capaian profil pelayar bersama, had laluan ujian rangkaian, dan metadata sambungan yang dihantar semasa memuatkan Google Fonts.
2. **Kematangan Bahasa Melayu Malaysia:** Menghapuskan nada deterministik tentang biologi, andaian sepihak dan gaya terjemahan literal yang kaku; digantikan dengan nada bimbingan empati suami yang santun, matang, menghormati persetujuan serta sempadan fizikal/emosi isteri.
3. **Penyelarasan Kod Sebenar (Reality Alignment):** Menyemak setiap ID cadangan audit secara empirikal terhadap fail dan nombor baris kod sumber sebenar bagi mengelakkan andaian kosong, mengenalpasti teks yang sepadan tepat (*MATCH*), sepadan sebahagian (*PARTIAL MATCH*), bercanggah (*CONFLICT*), tiada dalam kod (*NOT FOUND*), atau sekadar dokumen perancangan (*DOCUMENT-ONLY*).
4. **Pencegahan Regresi Fungsian:** Menetapkan ujian untuk mengesahkan bahawa fungsi kalendar, pengiraan hari kitaran, pemformatan SVG graf, penyimpanan dan tingkah laku luar talian (*offline-first*) tidak berubah akibat penyuntingan teks UI.

---

## 2. PENGESAHAN EMPIRIKAL BASELINE REPOSITORI (GIT INTEGRITY EVIDENCE)

Siasatan empirikal terhadap direktori kerja `F:\Kitaran seharusnya Bermula Manja` dijalankan pada **27 Oktober 2026** sebelum perancangan bermula. Berikut ialah bukti output terminal sebenar:

```text
$ git rev-parse HEAD
78a7bc90e5c0cdd4e0b2d14573795755005006c8

$ git status --short
?? DOCUMENTATION/

$ git diff --stat
(tiada output — tiada perubahan pada fail yang dijejak)
```

### Penzahiran Integriti Repositori:
1. **Commit HEAD:** Berada tepat pada commit `78a7bc90e5c0cdd4e0b2d14573795755005006c8` (Commit pembetulan isu pemotongan skrin kecil onboarding Task 01A).
2. **Fail Dijejak (*Tracked Files*):** Output `git status --short` yang dilaporkan hanya menunjukkan `?? DOCUMENTATION/`, manakala `git diff --stat` tidak menunjukkan perubahan pada fail dijejak. Ini menyokong bahawa tiada perubahan dijejak dilaporkan pada masa pemeriksaan, tetapi bukan bukti bahawa keadaan repositori akan kekal sama pada masa pelaksanaan.
3. **Direktori `DOCUMENTATION/`:** Dilaporkan sebagai tidak dijejak (`?? DOCUMENTATION/`). Direktori ini memegang pakej spesifikasi asal serta pakej audit v1.5.1 dan v1.5.2. Selaras dengan arahan ketat Seksyen 3 Piagam Produk dan arahan tugasan ini, direktori ini tidak disentuh, tidak dibersihkan, dan tidak dijejak paksa.

---

## 3. SKOP PELAKSANAAN (SCOPE BOUNDARIES)

### 3.1 Item Termasuk Dalam Skop Pelaksanaan (In-Scope — Tertakluk Kelulusan PO)
Pelaksanaan teks UI terhad kepada tujuh komponen skrin di `src/components/screens/` dan satu komponen umum `src/components/common/DisclaimerBox.tsx` (jumlah lapan fail), tertakluk kepada arahan pelaksanaan berasingan:
1. `src/components/screens/OnboardingModal.tsx`:
   - Penyelarasan butang demonstrasi data contoh (`ONB-003`).
   - Penyelarasan notis privasi ringkas pada modal langkah 3 (`ONB-001`); nota teknikal terperinci akan dipaparkan melalui `DisclaimerBox.tsx` seperti keputusan Project Owner Pilihan A.
   - Penyelarasan ayat persetujuan tarikh haid pada langkah 2 (`ONB-002`).
2. `src/components/screens/DashboardScreen.tsx`:
   - Penyelarasan ayat tindakan de-eskalasi dalam senarai semak suami (`DASH-001`).
   - Penyelarasan contoh soalan empati berbudi bahasa (`DASH-003`).
   - Penambahan nota bantuan statik mengenai status fasa sebagai anggaran (`DASH-002`, Pilihan A); jangan ubah `src/utils/cycleCalculator.ts`.
3. `src/components/screens/GuideScreen.tsx`:
   - Penyelarasan frasa empati tawaran bantuan fizikal (`GD-001`).
   - Penyelarasan larangan memperkecilkan rasa sakit/penat (`GD-002`).
   - Penyelarasan nada larangan sindiran PMS (`GD-003`).
4. `src/components/screens/PartnerNotesScreen.tsx`:
   - Penyelarasan penerangan privasi profil pelayar bersama pada banner catatan (`PN-001`).
5. `src/components/screens/ComparisonScreen.tsx`:
   - Penyelarasan penafian korelasi pemerhatian vs bukti perubatan klinikal (`COMP-001`).
6. `src/components/screens/SummaryScreen.tsx`:
   - Penyelarasan label status kecukupan purata kitaran (`COMP-002`).
7. `src/components/screens/ChartsScreen.tsx`:
   - Penyelarasan teks nota integriti graf (pembezaan titik data rekod sebenar vs jalur fasa anggaran kalendar) (`CHRT-001`).
8. `src/components/common/DisclaimerBox.tsx`:
   - Paparkan nota teknikal privasi Google Fonts, metadata sambungan seperti alamat IP, had laluan ujian rangkaian dan rujukan privasi Google pada langkah 3 onboarding (`ONB-001`, Pilihan A).

### 3.2 Item Di Luar Skop Pelaksanaan (Strictly Out-of-Scope)
- **Tiada Perubahan Logik & Formula:** Formula pengiraan fasa haid, folikular, ovulasi, luteal dalam `src/utils/cycleCalculator.ts` dilarang disentuh.
- **Tiada Perubahan Model Storan:** Struktur objek storan `UserSettings`, `PeriodEntry`, `DailyObservationLog`, dan `PartnerNote` dalam `src/types/cycle.ts` serta logik baca/tulis `localStorage` dalam `src/utils/storage.ts` kekal utuh.
- **Tiada Pengekodan Skrin Cadangan Baru:** Skrin Monthly Understanding Loop, Presence-Based Support Scenarios (contoh senario menggosok baju), dan Partner Reflection Flow daripada Dokumen Cadangan Pembeza Produk v1.0 adalah fasa reka bentuk masa hadapan dan tidak dilaksanakan dalam skop teks ini.
- **Tiada Perubahan Kebergantungan / Rangkaian:** Tiada pakej npm, backend, API, analitik atau telemetri baharu ditambah. Permintaan Google Fonts yang sedia ada ialah sambungan luaran yang diketahui dan didedahkan; permintaan tersebut bukan API data pengguna. Sebarang permintaan rangkaian baharu di luar allowlist yang diluluskan memerlukan semakan dan kelulusan berasingan.
- **Tiada Deployment:** Aplikasi tidak akan dibina untuk pengedaran luar atau dideploy ke mana-mana pelayan awam.

### 3.3 Keputusan Khas Project Owner — Ditutup

Keputusan berikut telah diterima pada 27 Oktober 2026 dan tidak lagi dianggap terbuka:

1. **`DASH-002` — Pilihan A dipilih.** Kekalkan `PHASE_CONFIG` dan deskripsi dinamik dalam `src/utils/cycleCalculator.ts` tanpa perubahan. Letakkan teks bantuan statik berikut dalam `DashboardScreen.tsx`: *"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."* Jangan menggantikan logik atau deskripsi dinamik kalkulator.
2. **`ONB-001` — Pilihan A dipilih.** Letakkan nota teknikal tentang Google Fonts, metadata sambungan seperti alamat IP dan batas laluan ujian di dalam `src/components/common/DisclaimerBox.tsx` yang dipaparkan pada langkah 3 onboarding. Teks UI ringkas kekal di `OnboardingModal.tsx`. Ini menjadikan `DisclaimerBox.tsx` fail kelapan dalam changeset.
3. **`PN-002` — Pengguguran disahkan.** Oleh sebab teks kata kunci peranti tidak wujud dalam kod, jangan tambah atau gantikan elemen UI bagi item ini. Penzahiran risiko akses profil pelayar dikendalikan oleh `PN-001` dalam `PartnerNotesScreen.tsx`.

**Tiada keputusan daripada tiga item ini masih terbuka.** Walau bagaimanapun, kod tidak boleh diubah sehingga Project Owner mengeluarkan arahan pelaksanaan berasingan secara bertulis.
---

## 4. MATRIKS KEBOLEHKESANAN AUDIT KEPADA KOD SEBENAR (TRACEABILITY MATRIX)

Semakan kod sumber dijalankan baris demi baris merentasi direktori `src/`. Berikut ialah matriks status padanan sebenar:

| ID Audit | Fail Komponen Sebenar | Teks Sedia Ada Ditemui Dalam Kod Sumber | Teks Cadangan Akhir (Audit v1.5.2) | Status Padanan | Tindakan Dicadangkan | Risiko Regresi & Ujian Diperlukan |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **ONB-001** | `src/components/screens/OnboardingModal.tsx`<br/>*(L369–374 & L384–386)* | `🔒 Storan Peranti Tempatan Sahaja: Semua data anda disimpan hanya di dalam pelayar peranti ini (localStorage)...`<br/>*(Nota: teks asal 'Data anda selamat 100%...' tiada secara verbatim)* | **Teks UI Ringkas:** `"Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama mungkin dapat melihat rekod. Memadam data laman boleh menyebabkan rekod hilang."`<br/>**Nota Teknikal:** `src/components/common/DisclaimerBox.tsx` (langkah 3 onboarding; keputusan PO Pilihan A) | **PARTIAL MATCH** | Gantikan perenggan storan pada Langkah 3 Onboarding dengan teks UI ringkas; paparkan nota teknikal dalam `DisclaimerBox.tsx` yang digunakan pada langkah yang sama (Pilihan A diputuskan PO). | **Rendah.** Uji pembalutan teks pada skrin 320 px; pastikan kotak semak persetujuan dan butang 'Selesai' berfungsi lancar. |
| **ONB-002** | `src/components/screens/OnboardingModal.tsx`<br/>*(L271–274 & L279)* | `Maklumat Kitaran Asas`<br/>`Anggaran awal untuk kalendar. Anda boleh mengemaskininya pada bila-bila masa.`<br/>`Tarikh Mula Haid Terkini`<br/>*(Nota: teks audit L235 tiada secara verbatim)* | `"Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar."` | **PARTIAL MATCH** | Gantikan teks bantuan L272–274 di bawah tajuk Langkah 2 Onboarding dengan teks cadangan. | **Sifar.** Teks bantuan semata-mata; pemilih tarikh dan pemboleh ubah `lastPeriodStart` tidak disentuh. |
| **ONB-003** | `src/components/screens/OnboardingModal.tsx`<br/>*(L187)* | `<span>Cuba Terus dengan Data Contoh (Pilihan Cepat)</span>` | `<span>Lihat contoh demonstrasi (tanpa rekod peribadi)</span>` | **MATCH** | Penggantian rentetan langsung dalam elemen `<span>` butang L187. | **Sifar.** Butang mengekalkan pengendali `onLoadSampleData`. Uji responsif lebar 320 px. |
| **DASH-001** | `src/components/screens/DashboardScreen.tsx`<br/>*(L75)* | `{ id: 'l2', text: 'Bersabar dan jangan besarkan perkara-perkara kecil atau remeh.' }` | `{ id: 'l2', text: 'Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.' }` | **MATCH** | Penggantian rentetan langsung dalam tatasusunan `checklistItems` pada baris 75. | **Sifar.** Logik toggle `completedChecklist` berasaskan `id: 'l2'` kekal berfungsi tanpa gangguan. |
| **DASH-002** | `src/components/screens/DashboardScreen.tsx`<br/>*(L174–176, L181–185)* & `src/utils/cycleCalculator.ts`<br/>*(L42)* | Kod memanggil `{status.phaseDetails ? status.phaseDetails.description : 'Setiap wanita mempunyai ritma...'}`. L42 `cycleCalculator.ts` mengandungi: `'Fasa sebelum kitaran seterusnya. Badan mungkin lebih sensitif...'` | `"Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini."` | **CONFLICT — KEPUTUSAN PO A DIREKODKAN** | Letakkan teks bantuan statik pada kad Dashboard dalam `DashboardScreen.tsx`; kekalkan deskripsi dinamik `PHASE_CONFIG` tanpa perubahan dan jangan sentuh `cycleCalculator.ts`. | **Sederhana.** Uji paparan nota tanpa mengubah nilai status atau output kalkulator. |
| **DASH-003** | `src/components/screens/DashboardScreen.tsx`<br/>*(L74)* | `{ id: 'l1', text: 'Tanya lembut: "Ada apa-apa yang abang boleh tolong mudahkan hari ini?"' }` | `{ id: 'l1', text: 'Tanya dengan lembut: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"' }` | **MATCH** | Penggantian rentetan langsung dalam tatasusunan `checklistItems` pada baris 74. | **Sifar.** Format tanda petik disahkan serasi dengan JSX/TSX. Uji teks terpotong pada kad semak. |
| **GD-001** | `src/components/screens/GuideScreen.tsx`<br/>*(L71–72)* | `prompt: 'Sayang nak abang buatkan air suam atau sediakan minyak urut untuk pinggang?'`<br/>`why: 'Tawaran spesifik menunjukkan kepekaan terhadap rasa tidak selesa secara fizikal.'` | `"Tawarkan dahulu: 'Sayang nak abang sediakan tuam suam atau temankan sekejap?' Hormati jawapan dan pilihan beliau untuk tidak disentuh."` | **PARTIAL MATCH** | Gantikan nilai medan `prompt` dan `why` pada elemen frasa sokongan Fasa Haid (L71–73). | **Rendah.** Uji paparan kad frasa empati pada GuideScreen. |
| **GD-002** | `src/components/screens/GuideScreen.tsx`<br/>*(L76)* | `'Jangan anggap senggugut atau keletihan sekadar "alasan" atau perkara remeh.'` | `'Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.'` | **MATCH** | Penggantian rentetan langsung dalam tatasusunan `thingsToAvoid` Fasa Haid pada baris 76. | **Sifar.** Pemaparan senarai bulet tidak terjejas. |
| **GD-003** | `src/components/screens/GuideScreen.tsx`<br/>*(L180)* | `'JANGAN sekali-kali bertanya secara sindiran: "Awak ni PMS ke apa?". Frasa ini meremehkan perasaan dan mencetuskan luka emosi.'` | `'Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan.'` | **MATCH** | Penggantian rentetan langsung dalam tatasusunan `thingsToAvoid` Fasa Luteal pada baris 180. | **Sifar.** Menghapuskan huruf besar menjerit (*shouting caps*) sambil mengekalkan mesej ketegasan empati. |
| **PN-001** | `src/components/screens/PartnerNotesScreen.tsx`<br/>*(L97–98)* | `Ruang menulis kata penghargaan, keperluan harian, atau isi hati. <strong>Sulit secara lalai</strong> dan hanya dikongsi dengan izin jelas.` | `"Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan secara setempat pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat catatan yang disimpan."` | **MATCH** | Gantikan perenggan penerangan pada sepanduk atas skrin (L97–98). | **Rendah.** Periksa ketinggian banner agar tidak menolak senarai kad nota terlalu jauh ke bawah pada 320 px. |
| **PN-002** | *Tidak Ditemui Dalam Mana-mana Fail* | *(Tiada teks 'tetapkan kata kunci peranti' wujud dalam kod sumber)* | `"Catatan ini disimpan pada peranti ini. Jika berkongsi peranti dengan orang lain, sesiapa yang boleh membuka profil pelayar yang sama boleh melihat catatan yang disimpan."` | **NOT FOUND — PENGGUGURAN DISAHKAN PO** | Gugurkan daripada changeset. Penzahiran risiko profil pelayar ditangani oleh `PN-001`; jangan cipta elemen UI baharu. | **Sifar.** Tiada perubahan kod dibuat. |
| **COMP-001**| `src/components/screens/ComparisonScreen.tsx`<br/>*(L108–109)* | `...Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal.` | `"Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan."` | **MATCH** | Gantikan ayat kedua dalam perenggan penafian pada baris 108–109. | **Sifar.** Penafian klinikal diperkukuh dengan istilah standard konsisten (*catatan yang anda masukkan*). |
| **COMP-002**| `src/components/screens/SummaryScreen.tsx`<br/>*(L74)* | `Data Sah (≥3 kitaran)` | `Purata tersedia (≥3 kitaran direkodkan)` | **MATCH** | Penggantian teks langsung pada lencana status baris 74. | **Rendah.** Uji kelebaran lencana (*badge padding*) agar tidak melimpah (*overflow*). |
| **CHRT-001**| `src/components/screens/ChartsScreen.tsx`<br/>*(L609)* | `<span>✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi).</span>` | `<span>Titik menandakan nilai yang direkodkan. Hari tanpa catatan ditandakan 'Tiada rekod'. Jalur fasa di bawah menunjukkan fasa anggaran berdasarkan kalendar.</span>` | **MATCH** | Gantikan teks panduan graf di bawah visualisasi SVG pada baris 609. | **Sederhana.** Teks lebih panjang; pastikan ia membalut (*wrap*) dengan kemas di bawah graf pada skrin 320 px/360 px tanpa memotong elemen lain. |
| **PROP-001**| `Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md` *(S4.1)* | *(Dokumen Cadangan Reka Bentuk Luar)* | `"1. TARIKH MULA HAID DIREKODKAN : Tarikh mula pendarahan yang dimasukkan pengguna (Rekod kendiri)."` | **DOCUMENT-ONLY** | Tiada tindakan kod pada Fasa 3. Dokumen cadangan kekal sebagai rujukan perancangan masa hadapan. | **Tiada.** Tiada fail sumber terlibat. |
| **PROP-002**| `Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md` *(S5.2)* | *(Dokumen Cadangan Reka Bentuk Luar)* | *Templat:* `"Adakah minuman hangat pernah membantu sebelum ini?"` / *Rekod Sebenar:* `"Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu..."` | **DOCUMENT-ONLY** | Tiada tindakan kod pada Fasa 3. Memerlukan pelaksanaan modul Ingatan Kasih pada fasa seterusnya. | **Tiada.** Tiada fail sumber terlibat. |
| **PROP-003**| `Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md` *(S4.4)* | *(Dokumen Cadangan Reka Bentuk Luar)* | `"Kalau sudi, kongsikan bagaimana sokongan tadi dirasakan. Anda juga boleh memilih untuk tidak menjawab."` | **DOCUMENT-ONLY** | Tiada tindakan kod pada Fasa 3. Memerlukan pelaksanaan Monthly Loop pada fasa seterusnya. | **Tiada.** Tiada fail sumber terlibat. |

### Rumusan Status Matriks:
- **`MATCH` (Sepadan Tepat dalam Kod):** **9 Item** (`ONB-003`, `DASH-001`, `DASH-003`, `GD-002`, `GD-003`, `PN-001`, `COMP-001`, `COMP-002`, `CHRT-001`).
- **`PARTIAL MATCH` (Sepadan Sebahagian/Konseptual):** **3 Item** (`ONB-001`, `ONB-002`, `GD-001`).
- **`CONFLICT` (Konflik seni bina yang penyelesaian telah diputuskan PO):** **1 Item** (`DASH-002`; Pilihan A, tiada perubahan pada kalkulator).
- **`NOT FOUND` (Tidak Wujud dalam Kod; pengguguran disahkan PO):** **1 Item** (`PN-002`; tidak dimasukkan ke changeset).
- **`DOCUMENT-ONLY` (Spesifikasi Dokumen Cadangan Sahaja):** **3 Item** (`PROP-001`, `PROP-002`, `PROP-003`).
- **JUMLAH ITEM AUDIT UTAMA:** **17 Item**.

---

## 5. SENARAI FAIL YANG DICADANGKAN UNTUK DIUBAH (PROPOSED FILE CHANGESET)

Apabila arahan pelaksanaan berasingan diluluskan, changeset dirancang melibatkan **lapan (8) fail komponen UI** berikut:

```text
src/components/screens/
├── OnboardingModal.tsx    (ONB-001, ONB-002, ONB-003)
├── DashboardScreen.tsx    (DASH-001, DASH-002 Pilihan A, DASH-003)
├── GuideScreen.tsx        (GD-001, GD-002, GD-003)
├── PartnerNotesScreen.tsx (PN-001)
├── ComparisonScreen.tsx   (COMP-001)
├── SummaryScreen.tsx      (COMP-002)
└── ChartsScreen.tsx       (CHRT-001)

src/components/common/
└── DisclaimerBox.tsx      (nota teknikal ONB-001, Pilihan A)
```

> [!NOTE]
> Semua fail utiliti pengiraan (`src/utils/cycleCalculator.ts`), storan (`src/utils/storage.ts`), jenis data (`src/types/*`), dan struktur susun atur (`src/components/layout/*`) adalah **DIKECUALIKAN SEPENUHNYA** daripada pengubahsuaian. `src/components/common/DisclaimerBox.tsx` ialah satu-satunya komponen umum yang ditambah kepada changeset, berdasarkan keputusan ONB-001 Pilihan A.

---

## 6. KRITERIA PENERIMAAN BERNOMBOR (NUMBERED ACCEPTANCE CRITERIA)

| No. Kriteria | Keterangan Kriteria Penerimaan yang Khusus & Boleh Diuji | Kaedah Verifikasi |
| :---: | :--- | :--- |
| **AC-01** | Butang demo Onboarding memaparkan teks *"Lihat contoh demonstrasi (tanpa rekod peribadi)"* dan memuatkan 15 log data sampel apabila diklik. | Pemeriksaan visual & interaksi UI. |
| **AC-02** | Langkah 3 Onboarding memaparkan teks UI privasi ringkas; nota teknikal terperinci dipaparkan melalui `DisclaimerBox.tsx` seperti keputusan PO Pilihan A. Kedua-duanya tidak boleh memotong butang 'Selesai' atau kotak semak pada lebar 320 px, 360 px dan 390 px. | Ujian responsif pelayar (DevTools) dan semakan teks `DisclaimerBox`. |
| **AC-03** | Senarai semak prihatin suami pada Dashboard memaparkan teks de-eskalasi (`DASH-001`) dan soalan santun (`DASH-003`); status semakan kekal disimpan dalam `localStorage`. | Ujian interaksi & penyegaran halaman (*page reload*). |
| **AC-04** | Panduan sokongan fasa haid pada `GuideScreen` memaparkan tawaran bantuan santun (`GD-001`) dan larangan memperkecil senggugut (`GD-002`). | Semakan teks visual pada skrin Panduan. |
| **AC-05** | Panduan fasa luteal pada `GuideScreen` memaparkan larangan sindiran PMS (`GD-003`) tanpa penggunaan huruf besar menjerit (*shouting caps*). | Semakan teks visual pada skrin Panduan. |
| **AC-06** | Sepanduk atas `PartnerNotesScreen` memaparkan teks penzahiran storan setempat dan profil pelayar bersama (`PN-001`). Tiada teks kata kunci palsu dipaparkan (`PN-002`). | Semakan teks visual pada skrin Catatan Pasangan. |
| **AC-07** | Skrin `ComparisonScreen` memaparkan teks penafian *"Corak ini dirumus daripada catatan yang anda masukkan..."* (`COMP-001`). | Semakan teks visual pada skrin Perbandingan. |
| **AC-08** | Skrin `SummaryScreen` memaparkan lencana *"Purata tersedia (≥3 kitaran direkodkan)"* apabila data mencukupi (`COMP-002`). | Semakan data sampel (3 kitaran). |
| **AC-09** | Skrin `ChartsScreen` memaparkan nota penjelasan titik graf vs jalur fasa kalendar di bawah SVG (`CHRT-001`) dengan pembalutan teks yang kemas tanpa pertindihan. | Ujian responsif visual pada 320 px–430 px. |
| **AC-10** | **Integriti Logik:** Semua 27 ujian unit sedia ada melepasi ujian (`npm test` 100% lulus) dan binaan pengeluaran (`npm run build`) berjaya tanpa sebarang ralat TypeScript. | Eksekusi ujian automatik terminal. |
| **AC-11** | **Integriti Rangkaian:** Tiada permintaan XHR/Fetch bagi API data pengguna, analitik atau telemetri dalam laluan ujian; hanya 3 permintaan fon Google Fonts yang telah dikenal pasti boleh berlaku. | Semakan log rangkaian DevTools Protocol. |
| **AC-12** | `DisclaimerBox.tsx` pada langkah 3 onboarding memaparkan nota teknikal tentang Google Fonts, alamat IP sebagai metadata sambungan dan had kesimpulan ujian; teks boleh dibaca pada 320 px–430 px. | Semakan kandungan dan ujian responsif. |

---

## 7. PELAN QA & UJIAN REGRESI TERPERINCI (QA & REGRESSION TEST PLAN)

### 7.1 Matriks Ujian Responsif Merentas Peranti
Setiap skrin dan komponen yang diubah teksnya, termasuk `DisclaimerBox.tsx`, wajib diuji pada resolusi-resolusi piawai berikut:
1. **320 px lebar (iPhone SE generasi awal / skrin ultra-kompak):**
   - Memastikan tiada teks melimpah keluar (*horizontal overflow*), tiada ikon tertindih teks, dan teks panjang seperti `CHRT-001` dan `ONB-001` membalut secara menegak dengan betul.
2. **360 px lebar (Piawaian peranti Android bajet/sederhana di Malaysia):**
   - Memastikan butang tindakan penuh kelihatan dan mudah ditekan (*touch target* minimum 44×44 px).
3. **390 px lebar (Piawaian moden iPhone 12/13/14/15/16):**
   - Paparan optimum mengikut fideliti visual mockup 10-skrin yang diluluskan.
4. **430 px lebar (Piawaian iPhone Pro Max / Android skrin besar):**
   - Memastikan tipografi tidak meregang secara ganjil dan kekal berada dalam bingkai kontena selamat (`max-w-md`).
5. **Desktop / Tablet (1280 px):**
   - Memastikan bingkai mudah alih tengah (*centered viewport frame*) berfungsi dengan sempurna tanpa regresi visual.

### 7.2 Ujian Tipografi & Karakter Bahasa Melayu
- Memastikan tiada aksara ganjil atau tanda soal terbalik (*encoding artefacts* seperti ``) terhasil daripada tanda petik tunggal (`'`), tanda petik berganda (`"`), tanda sengkang (`—`), atau simbol matematik (`≥`, `✓`).
- Memastikan pematuhan tanda baca standard Bahasa Melayu Malaysia (DBP).

### 7.3 Ujian Regresi Formula & Kitaran Biologi (Regression Safeguards)
Pengesahan bahawa perubahan teks tidak mengubah tingkah laku sistem:
1. **Formula Kitaran:** Uji pengiraan kitaran 28 hari dengan pendarahan 5 hari, serta kitaran tidak teratur (2-14 hari tempoh haid).
2. **Jalur Fasa Graf:** Sahkan jalur fasa dinamik pada graf SVG masih memaparkan fasa kalendar yang betul mengikut tetapan kitaran yang disimpan.
3. **Missing Observations:** Sahkan bahawa hari tanpa catatan masih memaparkan jurang terputus pada garisan graf SVG tanpa sebarang interpolasi palsu.
4. **Aliran Persetujuan:** Sahkan bahawa kotak semak persetujuan pada Onboarding Modal Langkah 3 masih mengawal kebolehaktifan butang 'Selesai'.

### 7.4 Ujian Had Rangkaian & Tingkah Laku Luar Talian (*Offline*)
1. Jalankan aplikasi dalam mod luar talian (*Network Offline* dalam Chrome DevTools). Sahkan aplikasi boleh dibuka, merekod data, dan memaparkan sejarah kitaran melalui `localStorage` tanpa kegagalan skrip.
2. Rekod log rangkaian semasa pelayaran penuh (Onboarding → Dashboard → Kalendar → Graf → Catatan → Tetapan). Sahkan bahawa tiada permintaan XHR/Fetch/WebSocket ke pelayan luar bagi data pengguna, analitik atau telemetri. Permintaan sumber Google Fonts yang telah dikenal pasti boleh kekal; siasat dan dokumentasikan mana-mana destinasi atau jenis permintaan luaran tambahan.

### 7.5 Pengumpulan & Penyimpanan Bukti Pasca-Pelaksanaan
Selepas arahan pelaksanaan dikeluarkan dan kod diubah pada masa hadapan, bukti berikut **wajib dikumpul dan disimpan**:
1. Output terminal `git status --short` dan `git diff` untuk membuktikan hanya 6–7 fail skrin yang diubah.
2. Output terminal penuh `npm test` membuktikan kesemua 27 ujian unit lulus.
3. Output terminal `npm run build` membuktikan tiada isu jenis (*type checking*).
4. Tangkap layar PNG resolusi tinggi bagi setiap skrin yang diubah pada 320 px dan 390 px.
5. Log rangkaian `network_verification_log.json` baharu yang dijana daripada sesi pelayaran selepas perubahan teks.

---

## 8. ANALISIS RISIKO, STRATEGI MITIGASI & PELAN ROLLBACK

| Risiko Dikenalpasti | Tahap Risiko | Impak | Strategi Mitigasi |
| :--- | :---: | :--- | :--- |
| **Pembalutan Teks Melimpah (*Text Overflow*) pada 320 px** | Sederhana | Teks terpotong atau butang tertolak ke bawah skrin. | Hadkan saiz font teks bantuan kepada `text-xs` atau `text-[11px]`; gunakan kelas Tailwind `leading-relaxed` dan uji pada peranti 320 px sebelum penyerahan. |
| **Kerosakan Sintaks JSX akibat Tanda Petik** | Rendah | Ralat kompilasi TypeScript / Vite. | Gunakan entiti HTML yang sah (`&quot;`, `&apos;`) atau string literal template yang betul dalam fail `.tsx`. |
| **Tersentuh Logik Pengiraan Kitaran** | Tinggi | Pengiraan hari haid atau ramalan fasa rosak. | Pengasingan skop yang ketat: dilarang sama sekali menyunting fail dalam `src/utils/` atau `src/types/`. |
| **Kekeliruan Privasi Pengguna** | Sederhana | Pengguna menyangka data dilindungi dengan kata laluan aplikasi. | Nyatakan secara jelas dan telus bahawa keselamatan bergantung kepada akses fizikal profil pelayar peranti. |

### 8.1 Pelan Rollback Segera (Emergency Reversion Protocol)
Sekiranya berlaku kecacatan visual kritikal atau regresi fungsi semasa pelaksanaan pada masa hadapan:
1. **Hentikan perubahan dahulu.** Simpan output `git status --short`, `git diff --` bagi setiap fail sasaran, log ujian dan bukti ralat. Jangan terus menjalankan arahan yang memadam perubahan.
2. **Sahkan baseline semasa.** Pastikan perubahan pada fail sasaran hanya terdiri daripada perubahan tugasan ini dan tiada perubahan sedia ada milik pihak lain. Simpan salinan sandaran atau patch perubahan sebelum rollback.
3. **Pulihkan fail sasaran sahaja.** Jika dan hanya jika pemeriksaan membuktikan fail sasaran bersih sebelum tugasan serta tiada perubahan lain perlu dikekalkan, pulihkan fail yang terlibat satu demi satu menggunakan laluan eksplisit, contohnya `git restore --source=HEAD --worktree -- src/components/screens/OnboardingModal.tsx`. Jangan gunakan `git checkout -- src/` atau pemulihan menyeluruh yang boleh membuang perubahan tidak berkaitan.
4. **Jangan sentuh direktori tidak dijejak.** Jangan memadam, memindah atau mengubah `DOCUMENTATION/`.
5. **Sahkan hasil rollback.** Bandingkan `git status --short`, `git diff --stat`, ujian dan binaan dengan bukti baseline. Jika keadaan awal tidak dapat dipastikan atau terdapat perubahan yang bercampur, jangan jalankan rollback automatik; minta keputusan Project Owner.

### 8.2 Kriteria GO / NO-GO Pelaksanaan

| Kriteria Keputusan | Syarat Wajib GO (Lulus untuk Diserahkan) | Syarat NO-GO (Ditolak Serta-merta) |
| :--- | :--- | :--- |
| **Pemeriksaan Kod** | Hanya fail `.tsx` skrin yang disenaraikan diubah. Tiada fail utiliti disentuh. | Terdapat perubahan pada fail `src/utils/*`, `src/types/*` atau konfigurasi projek. |
| **Ujian Unit** | 27/27 ujian unit lulus (`npm test`). | Mana-mana ujian gagal atau ditandakan `skip`. |
| **Binaan Pengeluaran** | `npm run build` berjaya tanpa ralat binaan. Rekod tempoh binaan sebagai maklumat diagnostik, bukan syarat lulus/gagal. | Binaan gagal atau terdapat ralat kompilasi yang menghalang binaan. |
| **Fideliti Visual** | Tiada elemen terpotong pada 320 px, 360 px, dan 390 px. | Elemen UI melimpah, butang hilang atau teks bertindih. |
| **Integriti Privasi** | Tiada permintaan XHR/Fetch/WebSocket kepada API data pengguna, analitik atau telemetri dalam laluan ujian. Tiga permintaan Google Fonts yang telah dikenal pasti boleh berlaku dan mesti didedahkan; sebarang permintaan luar tambahan yang tidak dijangka perlu disiasat. | Permintaan data pengguna, analitik, telemetri atau destinasi luar yang tidak diluluskan direkodkan. |

---

## 9. KEPUTUSAN PROJECT OWNER YANG TELAH DIREKODKAN

Keputusan berikut diberikan oleh Project Owner pada 27 Oktober 2026:

1. **`DASH-002` — Pilihan A: DILULUSKAN.** Letakkan teks penjelasan fasa anggaran sebagai nota bantuan statik pada kad Dashboard dalam `DashboardScreen.tsx`. Kekalkan `PHASE_CONFIG` dan `src/utils/cycleCalculator.ts` tanpa perubahan.
2. **`ONB-001` — Pilihan A: DILULUSKAN.** Masukkan nota teknikal Google Fonts, metadata sambungan seperti alamat IP dan had laluan ujian ke dalam `src/components/common/DisclaimerBox.tsx`, yang dipaparkan pada langkah 3 onboarding. Fail ini ditambah sebagai fail kelapan dalam changeset dan kriteria QA.
3. **`PN-002` — PENGGUGURAN DISAHKAN.** Item ini dikeluarkan daripada changeset kerana teks kata kunci peranti tidak wujud dalam kod. Jangan cipta elemen UI baharu bagi menggantikannya.

**Status keputusan:** Ketiga-tiga isu yang sebelum ini terbuka kini ditutup berdasarkan arahan Project Owner. Ini tidak menggantikan arahan pelaksanaan berasingan. Tiada kod boleh diubah sehingga Project Owner mengeluarkan arahan pelaksanaan bertulis yang jelas.

---

## 10. PENGESAHAN AKHIR BEBAS UBAHAN KOD (NON-MODIFICATION PLEDGE)

Dengan ini disahkan bahawa:
- Dokumen ini adalah **100% perancangan teknikal, analisis matriks kod, dan pelan jaminan kualiti**.
- **Sifar (0) fail kod sumber diubah** dalam persediaan tugasan ini.
- Commit `78a7bc90e5c0cdd4e0b2d14573795755005006c8` kekal sebagai baseline rasmi projek.
- Keputusan Project Owner dalam Seksyen 9 menutup tiga keputusan terbuka, tetapi **belum merupakan arahan pelaksanaan**. Tiada perubahan kod dibenarkan sehingga Project Owner mengeluarkan arahan pelaksanaan fasa seterusnya secara bertulis.


---

## 11. LOG SEMAKAN DOKUMEN

### v1.0.1 — Semakan QA
Versi ini menyemak dokumen Task Brief sahaja; ia tidak melaksanakan perubahan pada repositori projek. Pindaan utama:

1. Menyelaraskan kriteria GO/NO-GO rangkaian supaya permintaan Google Fonts yang sedia ada dan telah didedahkan tidak secara tidak sengaja dianggap sebagai kegagalan, sambil mengekalkan larangan terhadap API data pengguna, analitik, telemetri atau destinasi luar yang tidak diluluskan.
2. Menjadikan rollback lebih selamat: melarang pemulihan menyeluruh `src/` dan mensyaratkan pengesahan baseline, sandaran/patch serta pemulihan fail sasaran secara eksplisit.
3. Menjelaskan bahawa pilihan menambah `DisclaimerBox.tsx` atau modal baharu memerlukan skop dan kriteria penerimaan yang dikemas kini.
4. Menghapuskan syarat masa binaan `< 1.5 saat` sebagai kriteria kelulusan yang tidak stabil merentas mesin.
5. Memperjelas bahawa bukti Git, ujian dan tempoh binaan yang dinyatakan dalam laporan AG ialah bukti yang dilaporkan oleh AG; dokumen ini tidak mendakwa telah menjalankan semula ujian atau memeriksa repositori secara langsung.

### v1.0.2 — Keputusan Project Owner Direkodkan
Versi ini merekodkan keputusan yang diberikan oleh Project Owner pada 27 Oktober 2026. Pindaan utama:

1. Menutup `DASH-002` dengan **Pilihan A**: letakkan nota fasa anggaran sebagai teks bantuan statik dalam `DashboardScreen.tsx`; kekalkan `src/utils/cycleCalculator.ts` tanpa perubahan.
2. Menutup `ONB-001` dengan **Pilihan A**: letakkan nota teknikal Google Fonts dan had ujian dalam `src/components/common/DisclaimerBox.tsx` yang dipaparkan pada langkah 3 onboarding.
3. Menandakan pengguguran `PN-002` sebagai **disahkan** dan mengecualikannya daripada changeset.
4. Mengemas kini scope, traceability matrix, proposed file changeset daripada tujuh kepada lapan fail, acceptance criteria, QA plan dan bahagian keputusan Project Owner.
5. Menegaskan bahawa keputusan tersebut tidak dengan sendirinya membenarkan perubahan kod; arahan pelaksanaan bertulis berasingan masih diperlukan.

**Status:** `UPDATED WITH PROJECT OWNER DECISIONS — IMPLEMENTATION NOT AUTHORIZED`. Tiada kod, formula kitaran, model data, aliran persetujuan atau konfigurasi projek diubah semasa pindaan dokumen ini.
