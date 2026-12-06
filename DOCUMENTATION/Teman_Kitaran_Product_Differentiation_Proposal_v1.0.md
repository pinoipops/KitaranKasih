# TEMAN KITARAN — PRODUCT DIFFERENTIATION & EXPERIENCE DESIGN PROPOSAL v1.0
*Kefahaman Emosi, Sokongan Berpaksikan Kehadiran, dan Kitaran Pembelajaran Suami Isteri*

---

> [!IMPORTANT]
> **STATUS DOKUMEN: CADANGAN REKABENTUK & PENYELIDIKAN (RESEARCH & DESIGN ONLY)**  
> Dokumen ini disediakan oleh Implementation Engineer (AG) untuk semakan strategi oleh **ChatGPT** dan kelulusan rasmi oleh **Project Owner**.  
> **Tiada sebarang kod sumber diubah, tiada fungsi baharu dilaksanakan dalam prototaip semasa, dan tiada deployment dilakukan.** Semua ciri yang dicadangkan di sini dilabelkan secara jelas sebagai **CADANGAN (PROPOSED — NOT IMPLEMENTED)**.

---

## 1. VISI PRODUK & PRINSIP TERAS

### 1.1 Visi Produk
> **"Kitaran haid bukan sekadar perubahan biologi, tetapi peluang berulang setiap bulan untuk seorang suami belajar memahami isterinya dengan lebih mendalam, merendahkan ego, dan hadir dengan kasih sayang yang bermakna."**

Teman Kitaran dibina khusus untuk merapatkan jurang komunikasi antara suami dan isteri. Produk ini bukan penjejak haid biasa untuk lelaki (*not just a period tracker for men*), dan bukan alat klinikal atau kalkulator kesuburan. 

Sebaliknya, ia adalah **alat sokongan perhubungan dan pemupukan kesedaran empati (*relationship-support and empathy-building tool*)** yang menyasarkan realiti perkahwinan sebenar — termasuk pasangan yang telah berkahwin puluhan tahun tetapi masih sering berdepan salah faham, kebuntuan komunikasi, atau rasa defensif apabila isteri mengalami keletihan dan perubahan emosi sepanjang kitaran.

```
       ┌────────────────────────────────────────────────────────┐
       │                PRINSIP TERAS TEMAN KITARAN             │
       ├────────────────────────────────────────────────────────┤
       │  1. Pelajari Kitaran (Learn the Cycle)                 │
       │  2. Fahami Insan (Understand the Person)               │
       │  3. Ketepikan Ego (Put Ego Aside)                      │
       │  4. Hadir dengan Kasih (Be Present with Care)          │
       └────────────────────────────────────────────────────────┘
```

### 1.2 Tiga Tonggak Produk (Product Pillars)

```mermaid
flowchart TD
    P1["1. KEFAHAMAN EMOSI<br/>(Emotional Understanding)"]
    P2["2. SOKONGAN BERPAKSIKAN KEHADIRAN<br/>(Presence-Based Support)"]
    P3["3. KITARAN PEMBELAJARAN BULANAN<br/>(Monthly Learning Loop)"]

    P1 --- P2 --- P3

    P1_sub["• Bezakan data klinikal vs andaian peribadi<br/>• Tanya sebelum buat kesimpulan<br/>• Dengar tanpa pertahan diri"]
    P2_sub["• Sokongan harian tanpa kos (Contoh: Menemani)<br/>• Hormati ruang jika isteri perlu bersendirian<br/>• Tiada 'fixing' atau penyelesaian tergesa-gesa"]
    P3_sub["• Peka → Tanya → Dengar → Hadir → Refleksi → Ingat → Baiki<br/>• Maklum balas sukarela (Support Feedback Loop)<br/>• Ingatan Kasih (Support Memory) berasaskan persetujuan"]

    P1 -.-> P1_sub
    P2 -.-> P2_sub
    P3 -.-> P3_sub
```

---

## 2. ANALISIS PESAING & JURANG PASARAN (COMPETITIVE GAP ANALYSIS)

Penyelidikan berasaskan bukti terhadap produk pasaran antarabangsa yang berkaitan dengan sokongan kitaran haid pasangan:

| Aplikasi / Pesaing | Model Operasi & Ciri Yang Disahkan | Jurang Utama & Kelemahan Pendekatan | Kedudukan & Pembeza Teman Kitaran |
| :--- | :--- | :--- | :--- |
| **Phases** *(App for Men)* | • Garis masa fasa kitaran 4 peringkat.<br/>• Notifikasi pertukaran fasa.<br/>• Cadangan umum (*e.g.* beli coklat, beri ruang). | • **Deterministik & Stereotaip:** Menganggap semua wanita beremosi sama mengikut fasa kalendar.<br/>• Nasihat generik tanpa mengambil kira dinamik peribadi isteri.<br/>• Berbayar & fokus budaya Barat. | **Empati Berpaksikan Individu:**<br/>• Membezakan anggaran kalendar daripada pemerhatian sebenar.<br/>• Mengajar suami bertanya soalan terbuka, bukan mengagak emosi secara automatik. |
| **CivvyMode** | • Dipasarkan sebagai *"Tactical Relationship Assistant"* untuk lelaki.<br/>• Kod status lampu isyarat (*Green/Yellow/Red* / DEFCON).<br/>• Nasihat taktikal untuk 'mengelak konflik'. | • **Membina Sikap Defensif & 'Hazard Management':** Menggambarkan emosi isteri sebagai 'zon bahaya' atau musuh yang perlu dielakkan.<br/>• Merendahkan martabat komunikasi perkahwinan menjadi permainan taktikal (*gamification*). | **Menolak Metafora 'Hazard':**<br/>• Memupuk kelembutan dan kehadiran, bukan rasa takut atau defensif.<br/>• Fokus pada sokongan fizikal dan emosi tulen tanpa kod lampu isyarat toksik. |
| **DuoSync** | • Penjejakan pasangan setempat tanpa memerlukan isteri memuat turun aplikasi.<br/>• Garis masa fasa dan cadangan perbualan.<br/>• Peringatan tarikh penting perkahwinan. | • **Komunikasi Satu Hala:** Tiada mekanisme maklum balas daripada isteri sama ada tindakan suami benar-benar membantu atau tidak.<br/>• Pengiraan kitaran statik tanpa fleksibiliti variasi kitaran tidak teratur. | **Gelung Maklum Balas Sukarela (Support Feedback Loop):**<br/>• Isteri boleh memberi maklum balas ringkas jika berhajat.<br/>• *Support Memory* setempat yang belajar daripada interaksi sebenar. |
| **Lunarmates** | • Kalendar kitaran untuk pasangan.<br/>• Notifikasi fasa dan widget skrin utama.<br/>• Nota kendiri (*notes-to-self*) dan forum komuniti pengguna lelaki. | • **Forum Terbuka & Risiko Privasi:** Perbincangan komuniti tentang pasangan boleh mendedahkan privasi sensitif.<br/>• Tiada panduan komunikasi konflik mendalam untuk pasangan yang telah lama berkahwin. | **100% Tempatan & Tertutup (Zero Social/Cloud):**<br/>• Tiada forum awam, tiada perkongsian awan.<br/>• Panduan komunikasi empati berakar budaya perkahwinan tempatan. |
| **Clue Connect** | • Mod perkongsian pasangan dalam ekosistem penjejak Clue.<br/>• Menunjukkan fasa kalendar, tetingkap subur dan PMS.<br/>• Menutup log simptom/mood peribadi. | • **Klinikal & Berorientasikan Kesuburan:** Memerlukan langganan berbayar (*Clue Plus*).<br/>• Memerlukan 2 akaun awan berasingan.<br/>• Menekankan ovulasi dan tetingkap kesuburan; tiada panduan membina empati suami. | **Alat Perhubungan, Bukan Alat Kesuburan:**<br/>• Tiada fungsi perancangan kehamilan atau ramalan kesuburan.<br/>• Dibina khas untuk suami memahami emosi dan beban harian isteri. |
| **HeySis** | • Pembantu AI dan penjejak haid peribadi untuk wanita.<br/>• Ramalan berasaskan model AI awan. | • **Bukan Alat Pasangan:** Ditujukan untuk individu wanita, bukan untuk mendidik suami atau merapatkan komunikasi perkahwinan. | **Direka Khusus untuk Pasangan (Dwi-Peranan Suami & Isteri):**<br/>• Menekankan peranan suami sebagai pendengar yang hadir dan peka. |

### 2.1 Rumusan Pembeza Teras Teman Kitaran
1. **Bukan 'Pengesan Bahaya PMS':** Teman Kitaran menolak sama sekali pendekatan lampu isyarat (*traffic light status*) yang mencetuskan stereotaip bahawa isteri tidak rasional sewaktu fasa luteal/haid.
2. **Sokongan Hadir (*Presence-Based*):** Menolak anggapan bahawa sokongan mestilah berbentuk penyelesaian masalah (*fixing*) atau pembelian barangan/hadiah semata-mata.
3. **Penyimpanan Setempat & Kawalan Persetujuan Penuh (*Local-First & Consent-Driven*):** Tiada pemantauan rahsia (*no covert tracking*), tiada log masuk awan, dan tiada penjualan data peribadi.

---

## 3. ANALISIS KEPERLUAN & PERSONA PENGGUNA (USER ARCHETYPES)

```mermaid
graph LR
    P1["Persona A: Suami 20 Tahun Berkahwin<br/>(Abang Roslan, 48)"]
    P2["Persona B: Isteri Keletihan Mental<br/>(Kak Zaidah, 45)"]
    P3["Persona C: Pasangan Pengantin Baharu<br/>(Amir & Hani, 27)"]
    P4["Persona D: Isteri Privasi Tinggi<br/>(Siti, 34)"]

    P1 ---|"Perlu belajar mendengar tanpa defensif"| P2
    P3 ---|"Mahu fahami kitaran tanpa rasa janggal"| P3
    P4 ---|"Perlu jaminan kawalan data 100%"| P4
```

### 3.1 Persona A: Suami Telah Berkahwin Lama (Abang Roslan, 48 tahun)
- **Konteks:** Telah berkahwin selama 22 tahun, mempunyai 3 orang anak remaja. Sayangkan isteri tetapi sering rasa serba salah (*helpless*) apabila isteri tiba-tiba senyap atau merungut letih.
- **Titik Geseran (*Friction Points*):**
  - Cenderung memberi nasihat atau penyelesaian segera: *"Kalau penat, tidurlah"* atau *"Dah tahu letih, kenapa buat juga?"*
  - Cepat rasa defensif apabila isteri meluahkan perasaan, merasakan dirinya dituduh sebagai suami yang tidak bertanggungjawab: *"Abang pun kerja cari nafkah, bukan duduk saja."*
  - Tidak tahu bila waktu sesuai untuk membantu dan bila waktu isteri memerlukan ruang tenang.
- **Keperluan Utama:** Panduan ringkas yang membantunya menahan diri daripada defensif, mengingatkan bahawa mendengar bukan bererti mengaku salah, dan mencadangkan tindakan sokongan fizikal mudah (*presence-based*).

### 3.2 Persona B: Isteri yang Mengalami Keletihan Mental (*Mental Overload*) (Kak Zaidah, 45 tahun)
- **Konteks:** Bekerja dan menguruskan hal ehwal rumah tangga. Berdepan perubahan kitaran perimenopause yang menyebabkan pola haid dan tenaganya berbeza berbanding waktu muda.
- **Titik Geseran (*Friction Points*):**
  - **Penat menerangkan perkara yang sama berulang kali (*exhausted of explaining repeatedly*):** *"Saya dah letih nak beritahu apa yang saya rasa. Kalau saya cakap saya letih, janganlah soal siasat kenapa."*
  - Berasa terasing apabila suami hanya mendekati apabila ada keperluan tertentu, bukannya untuk bersama-sama meringankan beban.
  - Tidak mahu emosinya dilabel sebagai *"meroyan hormon"* atau *"PMS"*.
- **Keperluan Utama:** Ruang selamat di mana keperluannya dihormati tanpa perlu meminta secara eksplisit setiap kali, serta pengesahan bahawa suami peka dengan keadaannya tanpa andaian menghakimi.

### 3.3 Persona C: Pasangan Muda Belajar Bersama (Amir & Hani, 27 tahun)
- **Konteks:** Berkahwin 2 tahun. Terbuka untuk berkongsi maklumat tetapi masih dalam fasa menyesuaikan diri dengan tabiat dan emosi masing-masing.
- **Titik Geseran (*Friction Points*):** Suami ingin membantu tetapi berasa janggal (*awkward*) membincangkan hal kitaran haid; bimbang tersalah cakap atau menyinggung perasaan isteri.
- **Keperluan Utama:** Bahasa yang santun, matang, tidak canggung, dan menyediakan panduan harian yang mudah diamalkan.

### 3.4 Persona D: Isteri Berorientasikan Privasi Tinggi (Siti, 34 tahun)
- **Konteks:** Menjaga sempadan peribadi dengan ketat. Menganggap rekod tubuh badannya adalah hak miliknya sepenuhnya.
- **Titik Geseran (*Friction Points*):** Bimbang data kitarannya dipantau secara rahsia oleh suami atau disimpan dalam pangkalan data luar yang boleh dibocorkan.
- **Keperluan Utama:** Suis perkongsian yang jelas (*granular consent*), jaminan tiada pengesanan tanpa izin (*no covert tracking*), dan kebebasan untuk menutup perkongsian bila-bila masa.

---

## 4. KERANGKA KERJA KONSEPTUAL (CORE CONCEPTUAL FRAMEWORKS)

### 4.1 Tonggak 1: Kefahaman Emosi & Pengurusan Rasa Defensif Suami

Salah faham utama dalam perkahwinan sering kali bukan berpunca daripada kekurangan kasih sayang, tetapi daripada **kekeliruan antara Fakta, Anggaran, Pemerhatian, dan Andaian**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 HIERARKI KESEDARAN TEMAN KITARAN (4 LAPISAN)                │
├─────────────────────────────────────────────────────────────────────────────┤
│ 1. DATA KLINIKAL ASAS   : Tarikh mula haid sebenar (Fakta biologi).         │
│ 2. ANGGARAN KALENDAR    : Fasa jangkaan (Hanya model anggaran matematik).    │
│ 3. PEMERHATIAN SEBENAR  : Simptom/tahap tenaga yang dicatat (Kenyataan).    │
│ 4. ANDAIAN PERIBADI     : Fikiran suami terhadap emosi isteri (Bahaya!).     │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Panduan Pengurusan Rasa Defensif Suami (*Anti-Defensiveness Playbook*)

| Cetusan Situasi (*Trigger*) | Reaksi Spontan / Defensif Suami *(Elakkan)* | Reaksi Empati Teman Kitaran *(Cadangan Amalan)* |
| :--- | :--- | :--- |
| Isteri merungut: *"Banyaknya kerja rumah tak siap lagi ni..."* | *"Abang kan baru balik kerja, bagilah abang rehat dulu!"* (Merasakan diri diserang). | **Tahan nafas 3 saat. Letak ego ke tepi.**<br/>*"Banyak sangat ke sayang? Meh abang tolong basuh pinggan tu dulu."* |
| Isteri kelihatan sugul dan kurang bercakap. | *"Kenapa masam muka ni? Abang ada buat salah apa pulak?"* | **Tanya dengan tenang tanpa desakan:**<br/>*"Sayang nampak penat hari ni. Nak abang temankan duduk sekejap, atau sayang perlukan masa rehat sendirian?"* |
| Isteri menolak bantuan suami: *"Takpelah, biar saya buat sendiri."* | *"Orang nak tolong tak nak, lepas tu merungut penat!"* (Marah & merajuk). | **Hormati sempadan isteri:**<br/>*"Baik sayang. Abang ada kat ruang tamu kalau sayang perlukan apa-apa nanti ya."* |

---

### 4.2 Tonggak 2: Sokongan Berpaksikan Kehadiran (*Presence-Based Support*)

Sokongan sejati tidak semestinya memerlukan wang, hadiah mahal, atau percubaan membetulkan (*fixing*) semua masalah. Bentuk sokongan yang paling mendalam bagi seorang isteri sering kali adalah **kehadiran fizikal dan emosi seorang suami yang tenang dan tidak mendesak**.

#### Senario Utama: Menemani Isteri Menggosok Baju (*The Ironing & Companionship Scenario*)

```mermaid
sequenceDiagram
    autonumber
    actor H as Suami (Abang Roslan)
    actor W as Isteri (Kak Zaidah)

    Note over H,W: Petang Ahad — Isteri sedang berdiri menggosok baju sekolah & kerja.
    H->>H: Peka: Nampak isteri menghela nafas panjang & mengurut pinggang.
    H->>W: Tanya sopan: "Banyak baju nak gosok ni sayang. Boleh abang duduk sebelah temankan?"
    alt Isteri Bersedia Ditemani
        W-->>H: "Boleh juga bang... kaki ni rasa lenguh berdiri lama."
        H->>W: Hadir: Tarik kerusi, duduk di sebelah, tolong gantung baju yang siap digosok.
        H->>W: Dengar: Berbual santai tanpa membuka topik sensitif atau memberi arahan.
        Note over H,W: Hadir tanpa cuba menyelesaikan masalah — hanya berkongsi ruang & masa.
    else Isteri Perlukan Ruang Senyap
        W-->>H: "Zai rasa serabut sikit kepala ni bang, nak buat sorang-sorang sekejap."
        H->>W: Hormati: "Baik sayang. Abang letak air suam kat meja ni ya. Kalau perlukan apa-apa panggil abang."
        Note over H,W: Suami tidak merajuk atau defensif; menghormati keperluan emosi isteri.
    end
```

#### Contoh-Contoh Bentuk Sokongan Kehadiran Harian (*Everyday Presence Acts*):
1. **Menemani Tanpa Mengarah:** Duduk di dapur semasa isteri memasak atau di bilik utiliti semasa isteri melipat pakaian, membantu tugasan sampingan kecil (contohnya memegang penyangkut baju).
2. **Sentuhan Bersyarat Persetujuan:** Menawarkan urutan lembut di bahu atau pelukan mesra hanya apabila dialu-alukan; tidak memaksakan sentuhan jika isteri berasa tidak selesa fizikal.
3. **Mendengar Tanpa Penyelesaian:** Mendengar luahan penat tempat kerja isteri dengan respon: *"Mesti penat sangat hari ni kan sayang..."* tanpa mencelah: *"Sepatutnya awak buat macam ni..."*
4. **Mengambil Beban Mental (*Mental Offloading*):** Menguruskan makan malam anak-anak tanpa perlu bertanya kepada isteri 5 kali *"Nak masak apa? Bahan kat mana?"*.

---

### 4.3 Tonggak 3: Kitaran Pembelajaran Bulanan Suami Isteri (*Monthly Understanding Loop*)

```mermaid
stateDiagram-v2
    direction LR
    [*] --> PEKA: 1. NOTICE
    PEKA --> TANYA: 2. ASK
    TANYA --> DENGAR: 3. LISTEN
    DENGAR --> HADIR: 4. SUPPORT
    HADIR --> REFLEKSI: 5. REFLECT
    REFLEKSI --> INGAT: 6. REMEMBER
    INGAT --> BAIKI: 7. IMPROVE
    BAIKI --> [*]: Ulang Kitaran Seterusnya
```

1. **PEKA (*Notice*):** Suami memerhatikan isyarat non-verbal (perubahan tahap tenaga, postur badan, nada suara) berpandukan fasa anggaran kitaran.
2. **TANYA (*Ask*):** Bertanya secara lembut dan spesifik; tidak mengandaikan emosi berasaskan tarikh kalendar semata-mata.
3. **DENGAR (*Listen*):** Menahan nafsu defensif; mendengar untuk memahami, bukan mendengar untuk berdebat atau membetulkan.
4. **HADIR / SOKONG (*Support*):** Melakukan tindakan kehadiran yang sesuai dengan persetujuan isteri.
5. **REFLEKSI (*Reflect*):** Pada penghujung hari, suami meluangkan 1 minit memikirkan: *"Adakah tindakan aku hari ini melegakan isteri atau menambah bebannya?"*
6. **INGAT (*Remember — Support Memory*):** Menyimpan nota peribadi sukarela mengenai kecenderungan isteri (*e.g.* isteri lebih suka teh suam berbanding minuman manis semasa rasa senggugut).
7. **BAIKI (*Improve*):** Menggunakan pemahaman tersebut untuk mengurangkan pengulangan kesilapan pada kitaran bulan berikutnya.

---

### 4.4 Gelung Maklum Balas Sukarela & Ingatan Kasih (*Support Feedback Loop & Support Memory*)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│             KONSEP 'INGATAN KASIH' (SUPPORT MEMORY) TEMAN KITARAN           │
├─────────────────────────────────────────────────────────────────────────────┤
│  Prinsip Persetujuan & Batasan Ketat:                                       │
│  1. Bersifat Sukarela Sepenuhnya (Opt-in by Wife).                          │
│  2. Disimpan 100% Setempat pada Peranti (No Cloud, No Third-Party Sync).    │
│  3. Kecenderungan masa lalu HANYA sebagai rujukan panduan; ia TIDAK BOLEH   │
│     mengatasi kehendak semasa isteri (Persetujuan masa nyata mengatasi segalanya).│
│  4. Tiada dakwaan Sebab-Akibat Automatik (Correlation != Causation).         │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Aliran Maklum Balas Sukarela Isteri:
Pada penghujung fasa atau hari tertentu, aplikasi boleh memaparkan kad pilihan ringkas untuk isteri (sekiranya isteri menggunakan peranti atau skrin perkongsian):
- *"Adakah bantuan suami petang tadi melegakan sayang?"*
  - `[Sangat Membantu]` `[Biasa]` `[Sebenarnya Saya Lebih Perlukan Ruang Tenang]`
- Maklum balas ini dimasukkan ke dalam modul panduan suami secara santun:
  - *Contoh:* *"Pada kitaran lepas semasa hari D-2, isteri menyatakan dia lebih menghargai ruang tenang sebelum tidur berbanding perbualan panjang. Tanya khabar secara ringkas malam ini."*

---

## 5. SPESIFIKASI REKABENTUK MOCKUP TINGGI (HIGH-FIDELITY DESIGN SPECIFICATION)

Semua reka bentuk mengekalkan **Sistem Reka Bentuk Teman Kitaran** yang telah diluluskan:
- **Latar Belakang:** Warm Ivory & Cream (`#FAF8F5`, `#FAF5F0`, `#FFFDFB`).
- **Tipografi:** Charcoal (`#242120`, `#5C5650`) dengan aksen Newsreader Serif dan Plus Jakarta Sans.
- **Warna Aksen:** Muted Burgundy / Plum (`#7A223B`, `#631B30`, `#FAF0F3`).
- **Sentuhan Visual:** Lembut, matang, berdisiplin, tiada warna merah jambu terang, tiada elemen gamifikasi murah.

### 5.1 Skrin Cadangan 1: Mod Panduan Suami — "Hadir Hari Ini" (*Presence Today*)

```
┌───────────────────────────────────────────────────────────┐
│ [●] Teman Kitaran                 Isnin, 26 Okt 2026  [⚙] │
├───────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ FASA ANGGARAN: SEBELUM HAID (HARI -2)               │  │
│  │ "Hari ini, utamakan kehadiran melebihi kata-kata."  │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
│  ✦ PANDUAN EMPATI SUAMI                                   │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ [Sokongan Berpaksikan Kehadiran]                    │  │
│  │                                                     │  │
│  │ Petang ini, jika isteri sibuk menguruskan rumah     │  │
│  │ tangga, elakkan hanya bertanya "ada apa-apa nak     │  │
│  │ tolong?".                                           │  │
│  │                                                     │  │
│  │ Cuba tindakan ini:                                  │  │
│  │ 1. Tarik kerusi dan duduk dekat dengannya semasa    │  │
│  │    dia melipat kain atau menggosok baju.            │  │
│  │ 2. Dengar tanpa memberi kuliah atau penyelesaian.   │  │
│  │ 3. Jika isteri mahu ruang bersendirian, undur diri  │  │
│  │    dengan senyuman tanpa berkecil hati.             │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
│  ✦ KAWALAN DEFENTIF (SELF-CHECK)                          │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ Bila rasa nak cakap:                                │  │
│  │ ✗ "Abang pun penat kerja seharian..."               │  │
│  │                                                     │  │
│  │ Cuba ganti dengan:                                  │  │
│  │ ✓ "Sayang nampak letih sangat petang ni. Boleh      │  │
│  │    abang tolong ambil alih basuh pinggan?"          │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ [✓ Catat Refleksi Saya Malam Ini]                   │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
├───────────────────────────────────────────────────────────┤
│  [Hari ini]   [Kalendar]   [Graf]   [Panduan]   [Lagi]    │
└───────────────────────────────────────────────────────────┘
```

### 5.2 Skrin Cadangan 2: Mod "Ingatan Kasih" (*Support Memory*)

```
┌───────────────────────────────────────────────────────────┐
│ ← Ingatan Kasih (Support Memory)                      [?] │
├───────────────────────────────────────────────────────────┤
│  Nota dan kecenderungan yang dipelajari daripada          │
│  kitaran terdahulu (Disimpan setempat dengan persetujuan).│
│                                                           │
│  ✦ APA YANG MEMBANTU ISTERI SAYA                          │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ Fasa Sebelum Haid (D-5 hingga D-1)                  │  │
│  │ • Lebih selesa ditemani secara senyap waktu malam.  │  │
│  │ • Minuman hangat (air suam/halia nipis) membantu    │  │
│  │   mengurangkan kembung.                             │  │
│  │ • Elakkan perbincangan kewangan besar waktu ini.    │  │
│  │   (Dipelajari sejak Kitaran Ogos 2026)              │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ Fasa Pendarahan (D1 hingga D5)                      │  │
│  │ • Mengambil alih tugas menghantar anak ke sekolah   │  │
│  │   sangat meringankan bebannya.                      │  │
│  │ • Sakit pinggang: tawarkan tuaman panas di pinggang.│  │
│  └─────────────────────────────────────────────────────┘  │
│                                                           │
│  ⚠️ PERINGATAN EMPATI:                                    │
│  Setiap bulan mungkin berbeza. Jangan anggap isteri    │
│  pasti mahukan perkara yang sama. Sentiasa tanya       │
│  dahulu dengan lemah lembut.                           │
│                                                           │
│  [ + Tambah Catatan Pembelajaran Baharu ]                 │
│                                                           │
├───────────────────────────────────────────────────────────┤
│  [Hari ini]   [Kalendar]   [Graf]   [Panduan]   [Lagi]    │
└───────────────────────────────────────────────────────────┘
```

---

## 6. PELAN PENYELIDIKAN PENEMUAN KUALITATIF (QUALITATIVE RESEARCH PLAN)

> [!NOTE]
> Kajian ini ditakrifkan secara khusus sebagai **penemuan kualitatif eksploratori (*qualitative exploratory discovery*)**, bukannya kajian statistik yang mewakili keseluruhan populasi. Matlamatnya adalah untuk memahami corak tingkah laku, bahasa yang selesa digunakan, dan sensitiviti budaya pasangan Malaysia.

### 6.1 Profil Sampel Kajian (8–12 Pasangan Malaysia)
- **Kumpulan 1 (Perkahwinan Matang — 4 Pasangan):** Telah berkahwin 15 hingga 30 tahun. Menghadapi fasa perimenopause atau keletihan rutin rumah tangga.
- **Kumpulan 2 (Perkahwinan Pertengahan — 4 Pasangan):** Berkahwin 5 hingga 14 tahun, mempunyai anak kecil bersekolah, berdepan beban kerja dan rumah tangga serentak (*dual-income family*).
- **Kumpulan 3 (Pengantin Baharu — 2 hingga 4 Pasangan):** Berkahwin bawah 3 tahun, dalam proses mengenali rentak kitaran dan tabiat pasangan.

### 6.2 Metodologi & Pertimbangan Etika Budaya
1. **Temu Bual Separa Berstruktur Berasingan & Bersama:**
   - 30 minit bersama suami (tanpa isteri) untuk memahami halangan ego, ketakutan tersalah cakap, dan rasa defensif.
   - 30 minit bersama isteri (tanpa suami) untuk memahami bentuk sokongan yang dirindui dan keletihan menjelaskan keperluan.
   - 15 minit sesi bersama pasangan untuk melihat interaksi dan bahasa komunikasi harian.
2. **Kerahsiaan & Privasi 100%:** Nama disamarkan sepenuhnya (*pseudonymised*), tiada rakaman perbualan intim tanpa izin bertulis, dan data temu bual disimpan di luar talian (*offline*).
3. **Sensitiviti Budaya & Agama:** Menggunakan istilah Bahasa Melayu yang sopan, menghormati rasa malu (*haya'*), dan tidak menyentuh hal intim peribadi yang melampaui sempadan adab setempat.

### 6.3 Soalan Penyelidikan Teras (*Core Research Questions*)
- *Untuk Suami:* "Bila isteri kelihatan penat atau tertekan, apa perkara pertama yang terlintas dalam fikiran abang? Pernah tak abang rasa serba salah atau rasa macam diri dipersalahkan?"
- *Untuk Isteri:* "Apakah perkara kecil yang suami pernah buat yang membuatkan puan rasa sangat dihargai dan difahami tanpa perlu diminta?"
- *Untuk Kedua-duanya:* "Bagaimana anda berdua berbincang mengenai hari-hari yang sukar sepanjang bulan? Adakah wujud corak salah faham yang sering berulang?"

---

## 7. MATRIKS KEUTAMAAN CIRI & CADANGAN KEPUTUSAN (FEATURE PRIORITISATION)

Penilaian menggunakan kriteria: **Nilai Pengguna (1–5)**, **Bukti Penemuan (1–5)**, **Kebolehlaksanaan Teknikal (1–5)**, **Risiko Privasi (Rendah/Sederhana/Tinggi)**, dan **Potensi Pembeza Pasaran (1–5)**.

| Ciri / Inisiatif Yang Dicadangkan | Kategori Keputusan | Nilai | Bukti | Fisibiliti | Risiko Privasi | Pembeza | Justifikasi & Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A. Modul Sokongan Berpaksikan Kehadiran (*Presence Support Guides*)** | **BUILD** *(Fasa 3 MVP)* | 5/5 | 5/5 | 5/5 | Rendah (Setempat) | 5/5 | Memberikan panduan praktikal tanpa kos (*contoh: menemani isteri gosok baju*). Pembeza paling kukuh berbanding pesaing. |
| **B. Kawalan Defensif Suami (*Anti-Defensiveness Prompts*)** | **BUILD** *(Fasa 3 MVP)* | 5/5 | 4/5 | 5/5 | Rendah (Setempat) | 5/5 | Mengubah pola perbualan suami daripada defensif kepada empati. Belum ada dalam mana-mana aplikasi pesaing. |
| **C. Peringatan Persetujuan & Tanya Dahulu (*Ask First Protocol*)** | **BUILD** *(Fasa 3 MVP)* | 5/5 | 5/5 | 5/5 | Rendah (Setempat) | 4/5 | Memastikan suami tidak bertindak atas andaian atau melanggar keperluan ruang isteri. |
| **D. Ingatan Kasih Setempat (*Support Memory — Local Only*)** | **BUILD** *(Fasa 3 MVP)* | 4/5 | 4/5 | 4/5 | Sederhana (Local-first) | 5/5 | Membina tabiat belajar bulanan tanpa melanggar privasi dan tanpa memerlukan pelayan awan. |
| **E. Maklum Balas Sukarela Isteri Dwi-Peranti (*Cross-Device Sync*)** | **POSTPONE** *(Fasa 4)* | 4/5 | 3/5 | 2/5 | Tinggi (Cloud/Auth) | 4/5 | Memerlukan penyulitan hujung-ke-hujung (*end-to-end encryption*), sistem pengesahan identiti dan kos pelayan. Ditangguhkan sehingga model setempat kukuh. |
| **F. Integrasi Pembantu AI LLM Luaran (External AI Advice)** | **REJECT** *(Ditolak)* | 2/5 | 1/5 | 3/5 | Sangat Tinggi (Data Leakage) | 2/5 | Mengirim data intim kitaran ke API pihak ketiga melanggar prinsip teras privasi dan berisiko halusinasi klinikal. |
| **G. Kod Status Lampu Isyarat (Green/Yellow/Red DEFCON)** | **REJECT** *(Ditolak)* | 1/5 | 1/5 | 5/5 | Rendah | 1/5 | Menghidupkan stereotaip toksik dan memupuk rasa takut/defensif terhadap isteri. Bertentangan dengan Piagam Produk Teman Kitaran. |
| **H. Penjejak Kesuburan & Ovulasi Tepat (Fertility/Conception Planning)** | **REJECT** *(Ditolak)* | N/A | N/A | N/A | Sempadan Projek | N/A | **Pelanggaran Sempadan Mutlak:** Teman Kitaran bukan fertility tracker atau alat perancang keluarga klinikal. |

---

## 8. KEPUTUSAN YANG MEMERLUKAN KELULUSAN PROJECT OWNER

Sebelum sebarang spesifikasi terperinci atau pembangunan kod Fasa 3 dimulakan, perkara-perkara berikut memerlukan persetujuan dan kelulusan bertulis Project Owner:

1. **Kelulusan Arah Pembeza Produk:**  
   Persetujuan rasmi bahawa Teman Kitaran memfokuskan kepada pembelajaran emosi suami dan sokongan kehadiran (*presence-based support*), dan menolak model penjejakan taktikal/lampu isyarat (*CivvyMode style*).
2. **Kelulusan Senario Utama "Menemani Menggosok Baju":**  
   Pengesahan bahawa senario kehadiran harian ini diterima sebagai lambang identiti sokongan Teman Kitaran dalam panduan UI.
3. **Sempadan Seni Bina Storan "Ingatan Kasih" (Support Memory):**  
   Pengesahan bahawa ciri *Support Memory* pada peringkat awal hanya menggunakan `localStorage` peranti yang sama dengan persetujuan jelas, tanpa integrasi pelayan awan atau akaun pengguna luaran.
4. **Kelulusan Pelan Penyelidikan Kualitatif (8–12 Pasangan):**  
   Kelulusan skop soalan temu bual dan kriteria pemilihan pasangan Malaysia sebelum sesi penemuan dijalankan.

---

*Laporan cadangan ini disediakan sepenuhnya untuk semakan Product Strategist/QA Coordinator (ChatGPT) dan kelulusan akhir Project Owner.*
