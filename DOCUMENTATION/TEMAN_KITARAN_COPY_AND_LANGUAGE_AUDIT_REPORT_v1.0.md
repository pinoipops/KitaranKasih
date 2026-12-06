# TEMAN KITARAN — COPY, TONE & LANGUAGE AUDIT REPORT v1.0
*Audit Bahasa Melayu Malaysia, Nada Empati, Ketepatan Klinikal & Etika Persetujuan*

---

> [!IMPORTANT]
> **STATUS AUDIT: CADANGAN UNTUK SEMAKAN & KELULUSAN PROJECT OWNER (PROPOSAL ONLY)**  
> Audit ini disediakan oleh AG (Implementation Engineer) sebagai penilaian teliti terhadap teks antara muka sedia ada dan teks cadangan dalam dokumen *Teman Kitaran — Product Differentiation & Experience Design Proposal v1.0*.  
> **Tiada sebarang kod sumber atau fail projek yang diubah dalam fasa ini.** Semua cadangan teks dilabelkan sebagai cadangan (*proposals*) sehingga diluluskan secara rasmi oleh Project Owner bersama ChatGPT.

---

## 1. PENGENALAN & RANGKA KERJA AUDIT BAHASA

Audit ini menilai keseluruhan teks antaramuka (*UI copy*) pengguna berdasarkan 6 kriteria teras:
1. **Ketulenan Bahasa Melayu Malaysia (*Naturalness & Nuance*):** Memastikan frasa berbunyi santun, matang, dan biasa dipertuturkan oleh pasangan di Malaysia, mengelakkan gaya terjemahan harfiah (*literal translation*) daripada Bahasa Inggeris yang janggal atau kaku.
2. **Ketiadaan Sikap Menghukum atau Merendahkan (*Non-Patronising & Non-Blaming*):** Mengelakkan bahasa yang melabel, memperlekeh atau menyalahkan mana-mana pasangan (contohnya menuduh isteri "meroyan hormon" atau meremehkan suami sebagai "tidak peka").
3. **Penolakan Determinisma Emosi (*Non-Deterministic Emotion*):** Mengelakkan dakwaan bahawa fasa biologi secara automatik atau mutlak menentukan emosi, mood atau tingkah laku seseorang wanita.
4. **Prinsip Tanya, Dengar & Hormati Sempadan (*Consent, Asking & Boundary-Respecting*):** Menolak sebarang unsur desakan fizikal atau emosi (*non-coercive*); mengutamakan bertanya sebelum bertindak dan menghormati ruang peribadi (*personal space*).
5. **Integriti Klinikal & Penafian Perubatan (*Medical Claim Integrity*):** Memastikan tiada istilah yang memberi gambaran kepastian diagnosis atau kepastian kesuburan klinikal yang mengelirukan.
6. **Ketepatan Jaminan Privasi (*Privacy & Security Accuracy*):** Memperbetulkan sebarang dakwaan jaminan privasi yang melampaui keupayaan sebenar teknologi storan setempat pelayar (*localStorage*).

---

## 2. GLOSARI ISTILAH RASMI TEMAN KITARAN (TERMINOLOGY GLOSSARY)

Bagi menjamin ketekalan istilah merentasi keseluruhan aplikasi dan dokumentasi, glosari berikut ditetapkan sebagai standard:

| Istilah Bahasa Inggeris | Istilah Asal / Yang Dielakkan | Istilah Rasmi Standard | Kategori & Konsep Penggunaan |
| :--- | :--- | :--- | :--- |
| **Menstrual Bleeding Phase** | Fasa Haid (Menstruasi) | **Fasa Pendarahan Haid** / **Haid** | Rujukan biologi pendarahan sebenar. |
| **Estimated Phase** | Fasa Anggaran / Ovulasi | **Fasa Anggaran** | Menegaskan bahawa fasa kalendar hanyalah unjuran matematik, bukan fakta klinikal. |
| **Recorded Period Onset** | Data Klinikal Asas / Tarikh Sahih | **Tarikh Mula Haid Direkodkan** | Mengelakkan dakwaan bahawa rekod kendiri pengguna adalah 'data klinikal'. |
| **Presence-Based Support** | Bantuan Kehadiran | **Sokongan Hadir** / **Menemani dengan Kasih** | Kehadiran fizikal dan emosi tanpa tergesa-gesa memberi arahan atau membaiki masalah. |
| **Support Memory** | Memori Bantuan / Ingatan Kasih | **Ingatan Kasih (Rujukan Setempat)** | Nota kecenderungan masa lalu yang disimpan secara setempat; tidak mengatasi persetujuan semasa. |
| **Support Feedback Loop** | Gelung Maklum Balas Sokongan | **Maklum Balas Kasih Sukarela** | Saluran pilihan bagi isteri berkongsi pandangan mengenai sokongan suami tanpa paksaan. |
| **Local Web Storage** | 100% Privasi Terjamin / Kebal | **Storan Setempat Peranti (Web Storage)** | Bahasa telus mengenai batasan storan `localStorage` tanpa pangkalan data awan. |
| **Three-Cycle Average** | Purata 3 Kitaran | **Purata 3 Kitaran Direkodkan** | Syarat minimum sebelum unjuran purata dipaparkan. |
| **Menstrual Cramps / Pain** | Senggugut / Kekejangan Teruk | **Ketidakselesaan Senggugut** | Istilah sopan yang mengiktiraf kesakitan tanpa dakwaan diagnosis perubatan. |
| **PMS / Pre-menstrual Tension** | Meroyan / Sindrom PMS Toksik | **Perubahan Pra-Haid** / **Sensitiviti Pra-Haid** | Menggantikan label stereotaip dengan bahasa empati dan santun. |
| **Mental Load / Overload** | Beban Mental | **Keletihan Mengurus** / **Beban Fikiran** | Mengiktiraf keletihan mengurus rumah tangga dan keluarga. |
| **Private by Default** | Sulit Lalai | **Peribadi Secara Lalai** | Catatan tidak dikongsi melainkan dipilih secara aktif oleh penulis. |

---

## 3. AUDIT TERPERINCI KANDUNGAN & CADANGAN PEMBAIKAN (ITEMISED COPY AUDIT)

Setiap item dikelaskan mengikut kategori:
- **Kategori:** *Medical Claim Integrity* (Klinikal), *Privacy & Security* (Privasi), *Consent & Boundaries* (Persetujuan/Sempadan), *Emotional Tone & Nuance* (Nada & Bahasa Melayu), *Grammar & Clarity* (Tatabahasa/Kejelasan).
- **Keterukan (*Severity*):** **Tinggi** (Berisiko mengelirukan dari segi perubatan/privasi/desakan), **Sederhana** (Kekakuan bahasa/nada kurang empati), **Rendah** (Keseragaman tanda baca/ejaan).

---

### A. Skrin Utama: Onboarding & Laman Aluan (`OnboardingModal.tsx`)

#### Item ONB-001: Dakwaan Keselamatan Storan
- **Komponen / Lokasi:** Kad Privasi Langkah 3 (Onboarding).
- **Teks Asal:**  
  `"Data anda selamat 100% secara peribadi dalam peranti anda tanpa sebarang risiko kebocoran awan."`
- **Teks Cadangan:**  
  `"Data anda disimpan setempat pada pelayar peranti ini sahaja. Tiada akaun awan atau pelayan luaran digunakan."`
- **Sebab Perubahan:**  
  *Penzahiran teknikal tepat.* Menggunakan frasa "selamat 100% tanpa sebarang risiko" memberi jaminan mutlak yang tidak realistik kerana pelayar berkongsi (*shared family devices*) atau pembersihan cache pelayar boleh menjejaskan data.
- **Klasifikasi & Keterukan:** `Privacy & Security` | **Tinggi (High)**

#### Item ONB-002: Nada Meminta Maklumat Isteri
- **Komponen / Lokasi:** Langkah 2 (Persediaan Parameter Kitaran).
- **Teks Asal:**  
  `"Masukkan tarikh hari pertama haid terakhir isteri anda untuk mula mengesan kitaran."`
- **Teks Cadangan:**  
  `"Jika diketahui bersama, masukkan tarikh hari pertama haid terakhir untuk anggaran awal kalendar."`
- **Sebab Perubahan:**  
  *Menghormati sempadan & persetujuan.* Mengelakkan gambaran bahawa suami berhak memantau tubuh isteri tanpa perbincangan atau persetujuan bersama.
- **Klasifikasi & Keterukan:** `Consent & Boundaries` | **Sederhana (Medium)**

#### Item ONB-003: Label Butang Data Contoh
- **Komponen / Lokasi:** Laman Utama Aluan (Skrin 1).
- **Teks Asal:**  
  `"Cuba Terus dengan Data Contoh (Pilihan Cepat)"`
- **Teks Cadangan:**  
  `"Lihat Contoh Demonstrasi (Tanpa Rekod Sebenar)"`
- **Sebab Perubahan:**  
  *Kejelasan fungsi.* Mengelakkan kekeliruan pengguna baharu yang menyangka data contoh tersebut adalah data peribadi mereka.
- **Klasifikasi & Keterukan:** `Grammar & Clarity` | **Rendah (Low)**

---

### B. Skrin Dashboard / Hari Ini (`DashboardScreen.tsx`)

#### Item DASH-001: Nada Deterministik Senarai Semak Suami (Checklist)
- **Komponen / Lokasi:** Senarai Semak Fasa Luteal (Item `l2`).
- **Teks Asal:**  
  `"Bersabar dan jangan besarkan perkara-perkara kecil atau remeh."`
- **Teks Cadangan:**  
  `"Kekalkan ketenangan dan elakkan membangkitkan perbincangan tegang pada waktu petang."`
- **Sebab Perubahan:**  
  *Nada membina tanpa merendahkan suami.* Teks asal membayangkan suami pasti seorang yang pemarah atau suka membesarkan hal remeh. Teks cadangan memberi fokus kepada ketenangan proaktif.
- **Klasifikasi & Keterukan:** `Emotional Tone & Nuance` | **Sederhana (Medium)**

#### Item DASH-002: Andaian Mood Berasaskan Tarikh Kalendar
- **Komponen / Lokasi:** Kad Kemungkinan Gejala & Tenaga.
- **Teks Asal:**  
  `"Hari ini emosi isteri dijangka lebih sensitif dan mudah letih."`
- **Teks Cadangan:**  
  `"Sesetengah wanita mungkin mengalami keletihan atau sensitiviti pada fasa ini. Tanya khabar untuk mengetahui keadaan sebenar beliau."`
- **Sebab Perubahan:**  
  *Penolakan determinisma biologi.* Tidak semua wanita mengalami simptom yang sama pada hari yang sama. Memastikan suami sentiasa bertanya dan bukannya membuat kesimpulan mendahului isteri.
- **Klasifikasi & Keterukan:** `Medical Claim Integrity` | **Tinggi (High)**

#### Item DASH-003: Frasa Soalan Suami
- **Komponen / Lokasi:** Senarai Semak Fasa Luteal (Item `l1`).
- **Teks Asal:**  
  `"Tanya lembut: 'Ada apa-apa yang abang boleh tolong mudahkan hari ini?'"`
- **Teks Cadangan:**  
  `"Tanya santun: 'Sayang rasa macam mana petang ni? Ada apa-apa yang boleh abang bantu ringankan?'"`
- **Sebab Perubahan:**  
  *Keaslian Bahasa Melayu tempatan.* Bunyi lebih mesra, perbualan harian Malaysia dan tidak berbunyi seperti terjemahan skrip formal (*scripted customer service*).
- **Klasifikasi & Keterukan:** `Emotional Tone & Nuance` | **Sederhana (Medium)**

---

### C. Skrin Panduan Empati Suami (`GuideScreen.tsx`)

#### Item GD-001: Bahasa Sentuhan Fizikal (Physical Affection & Consent)
- **Komponen / Lokasi:** Fasa Ovulasi / Fasa Haid.
- **Teks Asal:**  
  `"Beri pelukan mesra dan urut pinggang isteri untuk melegakan kesakitan."`
- **Teks Cadangan:**  
  `"Tawarkan dengan sopan: 'Sayang nak abang tolong tuamkan pinggang atau picitkan kaki?'. Hormati jika isteri lebih selesa berehat tanpa sentuhan."`
- **Sebab Perubahan:**  
  *Kritikal: Persetujuan sentuhan.* Semasa senggugut atau kesakitan fizikal, sentuhan atau urutan yang tidak diminta boleh menambah ketidakselesaan fizikal atau menimbulkan rasa rimas. Perlu sentiasa berasaskan tawaran bersyarat dan menghormati kehendak isteri.
- **Klasifikasi & Keterukan:** `Consent & Boundaries` | **Tinggi (High) — FLAGGED FOR HUMAN REVIEW**

#### Item GD-002: Frasa 'Bukan Alasan' Senggugut
- **Komponen / Lokasi:** Perkara Yang Perlu Dielakkan (Fasa Haid).
- **Teks Asal:**  
  `"Jangan anggap senggugut atau keletihan sekadar 'alasan' atau perkara remeh."`
- **Teks Cadangan:**  
  `"Iktiraf keletihan fizikal dan rasa lenguh sebagai tindak balas biologi sebenar, bukan tanda malas atau mengada-ngada."`
- **Sebab Perubahan:**  
  *Kematangan nada bahasa.* Menggunakan ayat positif yang menerangkan realiti biologi dengan bermaruah, mengelakkan perkataan yang kedengaran seperti menuduh suami berniat jahat.
- **Klasifikasi & Keterukan:** `Emotional Tone & Nuance` | **Sederhana (Medium)**

#### Item GD-003: Larangan Bertanya PMS
- **Komponen / Lokasi:** Perkara Yang Perlu Dielakkan (Fasa Luteal).
- **Teks Asal:**  
  `"JANGAN sekali-kali bertanya secara sindiran: 'Awak ni PMS ke apa?'. Frasa ini meremehkan perasaan dan mencetuskan luka emosi."`
- **Teks Cadangan:**  
  `"Elakkan sama sekali mengaitkan perasaan isteri dengan sindiran 'PMS'. Kata-kata begini meremehkan apa yang beliau rasakan dan menutup pintu komunikasi."`
- **Sebab Perubahan:**  
  *Penulisan matang & profesional.* Menggugurkan huruf besar (*caps lock*) yang menjerit dan menyampaikan mesej dengan tegas, tenang dan berwibawa.
- **Klasifikasi & Keterukan:** `Emotional Tone & Nuance` | **Sederhana (Medium)**

---

### D. Skrin Catatan Pasangan (`PartnerNotesScreen.tsx`)

#### Item PN-001: Penzahiran Privasi Catatan Tempatan
- **Komponen / Lokasi:** Tajuk Penerangan Halaman.
- **Teks Asal:**  
  `"Ruang menulis kata penghargaan, keperluan harian, atau isi hati. Sulit secara lalai dan hanya dikongsi dengan izin jelas."`
- **Teks Cadangan:**  
  `"Ruang menulis penghargaan, keperluan harian, atau refleksi kendiri. Kekal peribadi pada peranti ini melainkan anda memilih untuk berkongsi."`
- **Sebab Perubahan:**  
  *Ketepatan Bahasa Melayu.* Istilah "Peribadi pada peranti ini" lebih jelas dan tepat berbanding "Sulit secara lalai" (*literal translation of 'private by default'*).
- **Klasifikasi & Keterukan:** `Grammar & Clarity` | **Rendah (Low)**

#### Item PN-002: Amaran Perkongsian Peranti Bersama
- **Komponen / Lokasi:** Suis Perkongsian Catatan.
- **Teks Asal:**  
  `"Kongsi catatan ini dengan suami"`
- **Teks Cadangan:**  
  `"Kongsi untuk dibaca bersama pada peranti ini (Nota: Jika berkongsi telefon yang sama, tetapkan kata kunci peranti untuk keselamatan)."`
- **Sebab Perubahan:**  
  *Penzahiran risiko keselamatan fizikal.* Mengelakkan andaian bahawa aplikasi mempunyai lapisan sekuriti biometrik/kriptografi berasingan pada telefon yang berkongsi akses skrin.
- **Klasifikasi & Keterukan:** `Privacy & Security` | **Sederhana (Medium)**

---

### E. Skrin Perbandingan & Ringkasan Kitaran (`ComparisonScreen.tsx` & `SummaryScreen.tsx`)

#### Item COMP-001: Tuntutan Ketepatan Purata & Pola Kitaran
- **Komponen / Lokasi:** Teks Penafian Perbandingan Kitaran.
- **Teks Asal:**  
  `"Perulangan gejala adalah korelasi statistik pemerhatian, bukan pembuktian hormon klinikal."`
- **Teks Cadangan:**  
  `"Corak berulang ini adalah pemerhatian catatan harian semata-mata, bukan diagnosis tahap hormon atau nasihat perubatan."`
- **Sebab Perubahan:**  
  *Kebolehfahaman pengguna awam.* Menggantikan frasa akademik kaku ("korelasi statistik pemerhatian") dengan ayat yang mudah difahami oleh suami isteri tanpa mengurangkan ketegasan penafian undang-undang.
- **Klasifikasi & Keterukan:** `Medical Claim Integrity` | **Sederhana (Medium)**

#### Item COMP-002: Status Data Sah pada Ringkasan
- **Komponen / Lokasi:** Lencana Pengesahan 3 Kitaran.
- **Teks Asal:**  
  `"Data Sah (≥3 kitaran)"`
- **Teks Cadangan:**  
  `"Purata Cukup Rekod (≥3 kitaran)"`
- **Sebab Perubahan:**  
  *Integriti maksud.* Perkataan "Data Sah" (*Valid Data*) boleh mengelirukan pengguna seolah-olah kitaran 1 dan 2 "tidak sah" (*invalid/illegal*). Hakikatnya, ia hanya merujuk kepada syarat kecukupan matematik untuk pengiraan purata.
- **Klasifikasi & Keterukan:** `Grammar & Clarity` | **Rendah (Low)**

---

### F. Skrin Graf Kitaran (`ChartsScreen.tsx`)

#### Item CHRT-001: Jaminan Tanpa Fabrikasi
- **Komponen / Lokasi:** Nota Jaminan di Bawah Graf.
- **Teks Asal:**  
  `"✓ Hanya data sebenar dipaparkan (tiada anggaran hormon atau interpolasi). Titik kelabu = tiada rekod"`
- **Teks Cadangan:**  
  `"✓ Memaparkan catatan yang benar-benar direkodkan sahaja (tiada garisan rekaan). Titik kelabu = tiada catatan hari berkenaan."`
- **Sebab Perubahan:**  
  *Bahasa Melayu yang lebih lancar.* Perkataan "garisan rekaan" dan "tiada catatan hari berkenaan" lebih mudah difahami dan mesra pengguna berbanding istilah teknikal "interpolasi".
- **Klasifikasi & Keterukan:** `Grammar & Clarity` | **Rendah (Low)**

---

### G. Teks Cadangan Baharu dalam Dokumen Task 02 (`Teman_Kitaran_Product_Differentiation_Proposal_v1.0.md`)

#### Item PROP-001: Label 'Data Klinikal Asas'
- **Komponen / Lokasi:** Bahagian 4.1 (Hierarki Kesedaran Teman Kitaran).
- **Teks Asal:**  
  `"1. DATA KLINIKAL ASAS : Tarikh mula haid sebenar (Fakta biologi)."`
- **Teks Cadangan:**  
  `"1. REKOD PERIBADI SEBENAR : Tarikh mula pendarahan haid yang dicatatkan sendiri."`
- **Sebab Perubahan:**  
  *Kritikal: Penafian perubatan.* Tarikh yang dimasukkan oleh pengguna di rumah BUKAN data klinikal (*clinical data implies laboratory or physician-verified records*). Ia adalah rekod kendiri (*self-reported observational records*).
- **Klasifikasi & Keterukan:** `Medical Claim Integrity` | **Tinggi (High) — FLAGGED FOR HUMAN REVIEW**

#### Item PROP-002: Janji 'Pasti Membantu' atau 'Pasti Melegakan'
- **Komponen / Lokasi:** Bahagian 4.3 & 5.2 (Support Memory).
- **Teks Asal:**  
  `"Minuman hangat (air suam/halia nipis) pasti melegakan senggugut."`
- **Teks Cadangan:**  
  `"Minuman hangat (air suam/halia nipis) pernah membantu mengurangkan rasa kembung pada kitaran lepas."`
- **Sebab Perubahan:**  
  *Ketepatan pengalaman manusia & perubatan.* Tidak ada jaminan bahawa sesuatu minuman herba "pasti melegakan" setiap kali. Menjadikannya rujukan berasaskan pengalaman masa lalu yang tidak mengikat.
- **Klasifikasi & Keterukan:** `Medical Claim Integrity` | **Sederhana (Medium)**

#### Item PROP-003: Aliran Maklum Balas Isteri (Support Feedback Loop)
- **Komponen / Lokasi:** Bahagian 4.4 (Soalan Maklum Balas Isteri).
- **Teks Asal:**  
  `"Adakah bantuan suami petang tadi melegakan sayang?"`
- **Teks Cadangan:**  
  `"Jika berhajat, kongsikan pilihan anda: Bagaimanakah sokongan petang tadi dirasakan?"`
- **Sebab Perubahan:**  
  *Bebas daripada rasa tertekan (*Pressure-free / Non-coercive*).* Teks asal boleh menimbulkan rasa serba salah (*guilt*) kepada isteri sekiranya bantuan suami tidak membantu atau isteri sebenarnya mahu bersendirian. Teks baharu menegaskan hak isteri untuk memilih.
- **Klasifikasi & Keterukan:** `Consent & Boundaries` | **Tinggi (High)**

---

## 4. PENELITIAN KESAHIHAN DAKWAAN PESAING (COMPETITIVE FACTUAL CLAIMS)

Berdasarkan audit terhadap bahagian kajian pesaing dalam dokumen cadangan Fasa 2:

1. **Phases & DuoSync:**
   - *Fakta Disahkan:* Menyediakan garis masa fasa kitaran dan notifikasi berasaskan fasa mengikut senarai ciri rasmi di App Store/Google Play.
   - *Batasan:* Dakwaan bahawa aplikasi ini "menyebabkan stereotaip kepada semua pasangan" adalah hipotesis reka bentuk Teman Kitaran, bukan kajian saintifik yang diterbitkan.
2. **CivvyMode:**
   - *Fakta Disahkan:* Penggunaan metafora taktikal/tentera dan kod status "DEFCON / Red-Amber-Green" adalah fakta pemasaran sebenar produk tersebut.
   - *Batasan:* Analisis bahawa metafora ini "mewujudkan sikap defensif toksik" adalah pendirian falsafah Teman Kitaran, bukan kajian empirikal klinikal.
3. **Clue Connect:**
   - *Fakta Disahkan:* Memerlukan langganan berbayar *Clue Plus* bagi akaun utama yang berkongsi, hanya memaparkan fasa/tetingkap kesuburan dan menyembunyikan catatan terperinci.
   - *Penafian:* Tiada dakwaan bahawa Clue Connect gagal melindungi privasi pengguna; hadnya adalah dari segi fokus fungsian (kesuburan vs sokongan emosi).

---

## 5. LEMBARAN CADANGAN TEKS UI AKHIR (APPROVED-COPY CANDIDATE SHEET)

Berikut ialah lembaran teks rasmi yang dicadangkan untuk diguna pakai dalam pembangunan antaramuka Teman Kitaran:

### Skrin 1: Laman Utama / Aluan
- **Tajuk Utama:** `Teman Kitaran`
- **Slogan Emosi:** `Saling memahami. Lebih dekat setiap hari.`
- **Kad 1 (Kalendar):** `Kalendar & Fasa Kitaran — Ketahui jangkaan fasa dan bersedia lebih awal secara tenang.`
- **Kad 2 (Graf):** `Graf Pola Peribadi — Kenali corak simptom fizikal, mood dan tahap tenaga berasaskan rekod sebenar.`
- **Kad 3 (Panduan):** `Panduan Sokongan Empati — Cadangan praktikal untuk suami hadir meringankan beban.`
- **Butang Tindakan 1:** `Mula Tetapan Peribadi`
- **Butang Tindakan 2:** `Lihat Contoh Demonstrasi (Pilihan Cepat)`

### Skrin 2: Hari Ini (Dashboard)
- **Status Fasa:** `Hari ke-[N] Kitaran — Fasa [Nama Fasa] (Anggaran)`
- **Peringatan Lembut Suami:** `Hari ini, utamakan kehadiran dan pendengaran yang tenang.`
- **Tindakan Disyorkan (Haid):**
  1. `Sediakan air suam atau minuman kegemaran tanpa perlu diminta berkali-kali.`
  2. `Ambil inisiatif menguruskan kerja rumah (basuh pinggan / urus kain) secara sukarela.`
  3. `Hormati masa rehat isteri tanpa sebarang persoalan atau sindiran.`

### Skrin 3: Panduan Kehadiran (Senario Menemani Menggosok Baju)
- **Peka:** `Jika melihat isteri sedang menggosok baju atau melipat kain sambil menghela nafas keletihan...`
- **Tanya:** `Dekati dengan santun: "Banyak baju nak disiapkan ni sayang. Boleh abang duduk sebelah temankan?"`
- **Hadir:** `Tarik kerusi dan duduk bersama. Tolong gantungkan baju yang siap atau hulurkan pakaian.`
- **Dengar:** `Berbual perkara ringan. Jika isteri mengadu penat, dengar dengan penuh empati tanpa memberi arahan atau syarahan.`
- **Hormati Ruang:** `Sekiranya isteri menyatakan beliau ingin membuat tugasan secara senyap, senyum dan berikan ruang: "Baik sayang, abang ada di ruang depan kalau perlukan apa-apa."`

---

## 6. RUMUSAN & LANGKAH SETERUSNYA

1. **Integriti Kod Terpelihara:** Sifar perubahan kod sumber dilaksanakan dalam audit ini.
2. **Pematuhan Piagam:** Teks cadangan mengukuhkan prinsip empati tanpa stereotaip, privasi berasaskan peranti, dan persetujuan mutlak.
3. **Tindakan Diperlukan:** Lembaran cadangan teks ini diserahkan untuk semakan ChatGPT dan kelulusan bertulis Project Owner sebelum sebarang pengemaskinian teks dilakukan pada masa hadapan.
