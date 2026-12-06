# PROMPT AG — TEMAN KITARAN UI COPY IMPLEMENTATION v1.0

**Jenis tugasan:** Pelaksanaan perubahan teks UI yang telah ditetapkan oleh Project Owner  
**Rujukan utama:** `TEMAN_KITARAN_IMPLEMENTATION_TASK_BRIEF_v1.0.2.md`  
**Rujukan editorial:** `TEMAN_KITARAN_COPY_AND_LANGUAGE_AUDIT_REPORT_v1.5.2.md`  
**Baseline yang dilaporkan:** commit `78a7bc90e5c0cdd4e0b2d14573795755005006c8`  
**Skop:** Maksimum lapan fail UI yang disenaraikan di bawah  
**Had:** Tiada perubahan logik kitaran, deployment, commit atau push

---

## 1. ARAHAN PELAKSANAAN

Anda bertindak sebagai **Senior Frontend Engineer dan QA Coordinator** bagi projek Teman Kitaran.

Arahan ini ialah arahan bertulis Project Owner untuk melaksanakan **perubahan teks UI sahaja** dalam skop dan had yang dinyatakan di bawah, berdasarkan Task Brief v1.0.2 dan keputusan Project Owner yang direkodkan di dalamnya. Ini bukan kebenaran untuk mengembangkan skop atau melaksanakan ciri baharu.

Laksanakan tugasan terus pada repositori yang betul selepas pemeriksaan baseline. Jangan berhenti setakat menyediakan pelan atau laporan: buat perubahan teks yang dibenarkan, jalankan ujian, periksa diff, dan serahkan bukti. Jika baseline tidak sepadan atau terdapat perubahan sedia ada yang akan berisiko ditindih, **berhenti sebelum mengedit** dan laporkan halangan dengan output sebenar.

## 2. BASELINE DAN PENGESAHAN PRA-PELAKSANAAN

Sebelum mengedit, jalankan dan simpan output sebenar:

```bash
git rev-parse HEAD
git status --short
git diff --stat
npm test
npm run build
```

Keadaan yang dijangka daripada rekod terdahulu:

- HEAD: `78a7bc90e5c0cdd4e0b2d14573795755005006c8`
- `git status --short`: `?? DOCUMENTATION/`
- Tiada perubahan pada fail dijejak sebelum tugasan.
- Rekod terdahulu melaporkan 27/27 ujian unit lulus; keputusan itu mesti diuji semula, bukan dianggap benar secara automatik.

**Peraturan baseline:**

1. Jika HEAD berbeza, fail sasaran mempunyai perubahan sedia ada, atau output Git menunjukkan keadaan yang tidak dapat dipastikan, jangan menindih apa-apa. Simpan bukti dan minta arahan Project Owner.
2. Jangan buka untuk sunting, padam, pindah, bersihkan, tambah ke Git atau ubah apa-apa kandungan `DOCUMENTATION/`.
3. Jangan jalankan `git reset`, `git clean`, `git checkout`, `git restore`, `stash`, rebase, merge atau arahan destruktif untuk memaksa baseline menjadi bersih.
4. Jangan membuat commit, push, merge, branch baharu atau deployment.
5. Pastikan bukti baseline direkodkan di luar fail kod; jangan cipta artifak dalam `DOCUMENTATION/`.

## 3. KEPUTUSAN PROJECT OWNER YANG WAJIB DIPATUHI

Keputusan berikut telah dibuat dan tidak perlu ditanya semula:

### `DASH-002` — Pilihan A
Letakkan penjelasan fasa anggaran sebagai teks bantuan statik dalam `DashboardScreen.tsx`. **Jangan ubah** `src/utils/cycleCalculator.ts`, `PHASE_CONFIG`, formula, nilai status atau teks dinamik yang dihasilkan oleh kalkulator. Jangan menggantikan atau menulis semula deskripsi dinamik kalkulator.

Teks bantuan statik yang perlu ditambah:

> Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.

### `ONB-001` — Pilihan A
Letakkan nota teknikal privasi Google Fonts, metadata sambungan seperti alamat IP dan batas laluan ujian dalam `src/components/common/DisclaimerBox.tsx` yang dipaparkan pada langkah 3 onboarding. Teks pengguna ringkas kekal dalam `OnboardingModal.tsx`.

Sebelum mengubah `DisclaimerBox.tsx`, semak semua lokasi komponen tersebut digunakan. Pastikan nota teknikal baharu hanya dipaparkan dalam konteks onboarding yang diluluskan dan tidak muncul secara tidak sengaja pada skrin lain. Gunakan API/props sedia ada jika sesuai; jika perubahan perlu pada props komponen, kekalkan serasi ke belakang dan ubah hanya fail yang dibenarkan di Seksyen 4.

### `PN-002` — Pengguguran disahkan
Jangan tambah elemen UI baharu dan jangan cuba menggantikan teks kata kunci peranti yang tidak ditemui. Tiada perubahan kod untuk `PN-002`. Penzahiran akses profil pelayar ditangani oleh `PN-001`.

## 4. SKOP FAIL YANG DIBENARKAN

Perubahan mesti terhad kepada fail berikut sahaja:

1. `src/components/screens/OnboardingModal.tsx`
2. `src/components/screens/DashboardScreen.tsx`
3. `src/components/screens/GuideScreen.tsx`
4. `src/components/screens/PartnerNotesScreen.tsx`
5. `src/components/screens/ComparisonScreen.tsx`
6. `src/components/screens/SummaryScreen.tsx`
7. `src/components/screens/ChartsScreen.tsx`
8. `src/components/common/DisclaimerBox.tsx`

Jangan ubah fail lain. Jika keperluan pelaksanaan nampaknya memerlukan fail kesembilan, hentikan perubahan tersebut dan laporkan sebab serta fail yang diperlukan untuk keputusan Project Owner.

**Dilarang mengubah:**

- `src/utils/cycleCalculator.ts`, `src/utils/storage.ts`, `src/types/*`;
- formula atau pengiraan kitaran, tarikh, fasa, ovulasi, luteal atau haid;
- struktur `localStorage`, kunci storan, bentuk objek data, eksport/import atau migrasi;
- logik kotak semak persetujuan, pengendali butang, navigasi atau tingkah laku sedia ada;
- pakej npm, konfigurasi, backend, API, analitik, telemetri, perkhidmatan awan atau rangkaian baharu;
- ciri baharu daripada Product Differentiation Proposal, termasuk Monthly Understanding Loop, Support Memory/Ingatan Kasih dan Partner Reflection Flow.

## 5. TEKS UI YANG PERLU DILAKSANAKAN

Gunakan teks di bawah tepat seperti ditulis kecuali tanda petik pembalut yang diperlukan oleh JSX. Jangan ubah makna. Pastikan rentetan literal di-escape dengan sah dan tidak menukar logik.

### A. `OnboardingModal.tsx`

**`ONB-001` — Penzahiran ringkas:**

> Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama mungkin dapat melihat rekod. Memadam data laman boleh menyebabkan rekod hilang.

**`ONB-002` — Bantuan tetapan tarikh:**

> Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar.

**`ONB-003` — Butang demonstrasi:**

> Lihat contoh demonstrasi (tanpa rekod peribadi)

Kekalkan checkbox persetujuan, `onLoadSampleData`, pemilih tarikh, state serta fungsi butang seperti sedia ada.

### B. `DashboardScreen.tsx`

**`DASH-001` — Checklist de-eskalasi:**

> Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.

**`DASH-003` — Soalan santun:**

> Tanya dengan lembut: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"

**`DASH-002` — Nota statik yang ditambah berasingan:**

> Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.

Letakkan nota bantuan sebagai teks statik dalam `DashboardScreen.tsx`. Pastikan nota itu tidak menggantikan `status.phaseDetails.description` atau mengubah apa-apa pengiraan/konfigurasi fasa.

### C. `GuideScreen.tsx`

**`GD-001` — Tawaran bantuan dan persetujuan fizikal:**

Gunakan frasa tawaran ini:

> Sayang nak abang sediakan tuam suam atau temankan sekejap?

Pastikan penerangan yang berkaitan turut menyatakan bahawa bantuan perlu ditawarkan dahulu dan pilihan isteri untuk tidak disentuh mesti dihormati. Kekalkan struktur data dan pemaparan kad sedia ada; jangan masukkan keseluruhan perenggan ke medan yang salah atau mengubah aliran fungsi.

**`GD-002` — Sakit/penat tidak diperkecilkan:**

> Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.

**`GD-003` — Sindiran PMS:**

> Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan.

### D. `PartnerNotesScreen.tsx`

**`PN-001` — Penzahiran catatan dan profil pelayar:**

> Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan secara setempat pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat catatan yang disimpan.

**`PN-002`:** digugurkan. Jangan tambah teks atau komponen UI untuk item ini.

### E. `ComparisonScreen.tsx`

**`COMP-001` — Penafian corak pemerhatian:**

> Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan.

### F. `SummaryScreen.tsx`

**`COMP-002` — Label kecukupan purata:**

> Purata tersedia (≥3 kitaran direkodkan)

Kekalkan syarat matematik sedia ada yang menentukan bila purata tersedia. Ubah label sahaja.

### G. `ChartsScreen.tsx`

**`CHRT-001` — Nota graf:**

> Titik menandakan nilai yang direkodkan. Hari tanpa catatan ditandakan 'Tiada rekod'. Jalur fasa di bawah menunjukkan fasa anggaran berdasarkan kalendar.

Kekalkan SVG, skala, laluan segmen, data dan logik jurang hari tiada catatan. Ubah teks nota sahaja.

### H. `DisclaimerBox.tsx` — Butiran teknikal ONB-001

Letakkan butiran teknikal yang boleh dibaca pada langkah 3 onboarding. Kandungan mesti merangkumi maksud berikut dengan bahasa yang tepat:

- Ujian yang direkodkan hanya meliputi laluan: Onboarding → data sampel → Dashboard → Kalendar → Graf.
- Dalam laluan tersebut, tiada permintaan XHR/Fetch bagi API data pengguna, analitik atau telemetri direkodkan.
- Aplikasi memuatkan CSS/fon daripada Google Fonts. Permintaan itu menghantar maklumat sambungan teknikal seperti alamat IP kepada Google.
- Pernyataan tentang penggunaan data Google hendaklah dikaitkan kepada kenyataan rasmi Google sendiri, bukan sebagai jaminan bebas Teman Kitaran.
- Ujian tersebut tidak membuktikan tingkah laku semua skrin, fungsi eksport/import atau semua keadaan aplikasi.

Sertakan pautan rujukan rasmi yang diluluskan:

- `https://developers.google.com/fonts/faq/privacy`
- `https://www.googblogs.com/your-privacy-and-google-fonts/`

Jangan nyatakan bahawa aplikasi langsung tidak membuat sambungan rangkaian. Jangan jadikan keputusan satu laluan ujian sebagai jaminan universal. Jangan tambah rangkaian/API baharu untuk pautan ini; pautan rujukan ialah pautan web statik yang dibuka hanya apabila pengguna memilihnya.

## 6. PELAKSANAAN DENGAN PERUBAHAN MINIMUM

1. Edit rentetan dan markup minimum sahaja.
2. Kekalkan semua `id`, key objek, callback, event handler, jenis data, conditional logic, komponen pengiraan dan state.
3. Bagi `DisclaimerBox.tsx`, periksa semua pengguna komponen dahulu. Nota Google Fonts mesti dipaparkan hanya pada Langkah 3 onboarding. Elakkan menambah teks teknikal ini pada semua lokasi `DisclaimerBox` jika komponen itu digunakan di tempat lain.
4. Jika props baru benar-benar diperlukan, gunakan perubahan minimum pada komponen dan pemanggil dalam had lapan fail. Jangan reka API komponen yang kompleks.
5. Jika kandungan teknikal terlalu panjang pada mudah alih, gunakan pembalutan dan hierarki teks sedia ada. Jangan memendekkan atau menggugurkan maklumat privasi wajib secara senyap.
6. Jangan ubah fon luaran, konfigurasi rangkaian atau kebergantungan dalam tugasan ini.

## 7. QA WAJIB SELEPAS PERUBAHAN

Jalankan dan simpan output sebenar bagi:

```bash
npm test
npm run build
git diff --check
git diff --stat
git status --short
```

Uji sekurang-kurangnya:

- Semua acceptance criteria AC-01 hingga AC-12 dalam Task Brief v1.0.2 yang terpakai kepada skop ini.
- Responsif pada lebar 320, 360, 390 dan 430 px, termasuk `DisclaimerBox` di langkah 3.
- Desktop/tablet 1280 px jika persekitaran tersedia.
- Tiada teks terpotong, overflow mendatar, pertindihan, pautan privasi tidak boleh diakses atau butang onboarding terjejas.
- `onLoadSampleData`, checkbox persetujuan, `completedChecklist`, pengiraan purata, paparan graf, nota dan navigasi berfungsi seperti baseline.
- Formula/fasa kitaran dan struktur `localStorage` kekal tidak berubah.
- Ujian rangkaian merangkumi pelayaran penuh: Onboarding → Dashboard → Kalendar → Graf → Catatan → Tetapan. Tiga permintaan Google Fonts yang diketahui boleh wujud. Tiada permintaan XHR/Fetch/WebSocket untuk API data pengguna, analitik atau telemetri dibenarkan. Siasat semua destinasi luaran tambahan yang tidak dijangka; jangan sekadar mengandaikan ujian terdahulu masih terpakai.

**Keputusan ujian:**

- Jika ujian sebelum perubahan sudah gagal, rekodkan baseline failure dahulu. Jangan salah labelkan ia sebagai regresi perubahan baharu.
- Jika mana-mana ujian gagal selepas perubahan, diagnos dan baiki hanya dalam skop yang dibenarkan. Jika pembaikan memerlukan fail lain atau menyentuh logik terlarang, berhenti dan laporkan NO-GO.
- Jangan menanda lulus jika ujian tidak dijalankan. Bezakan `PASS`, `FAIL`, `BLOCKED` dan `NOT RUN`.
- Jangan mendakwa 358 rentetan telah diaudit semula secara bebas; perkara itu bukan sebahagian daripada pelaksanaan ini.

## 8. PERLINDUNGAN GIT DAN ROLLBACK

1. Simpan output baseline sebelum edit dan output selepas edit.
2. Perubahan akhir mesti terhad kepada lapan fail di Seksyen 4, dan dalam amalan hanya fail yang benar-benar memerlukan perubahan patut muncul dalam diff.
3. `DOCUMENTATION/` mesti kekal tidak disentuh. Jangan jalankan `git clean` atau sebarang pembersihan direktori tidak dijejak.
4. Jangan membuat commit, push atau deployment.
5. Jika perlu rollback, simpan dahulu patch/diff tugasan. Pulihkan fail sasaran satu demi satu hanya selepas memastikan tiada perubahan lain bercampur; jangan guna `git checkout -- src/`, `git restore` menyeluruh atau arahan destruktif.
6. Jika status baseline berubah atau ada perubahan pihak lain, jangan menindihnya. Berhenti dan minta arahan Project Owner.

## 9. HASIL SERAHAN WAJIB

Serahkan satu laporan ringkas `TEMAN_KITARAN_IMPLEMENTATION_REPORT_v1.0.md` dan bukti QA di luar `DOCUMENTATION/`, mengandungi:

1. Commit baseline dan output Git sebelum/selepas.
2. Senarai fail yang benar-benar berubah serta ID audit yang dipenuhi.
3. Ringkasan diff tanpa dakwaan yang tidak disokong.
4. Keputusan `npm test`, `npm run build`, `git diff --check` dan setiap ujian visual/rangkaian: `PASS`, `FAIL`, `BLOCKED` atau `NOT RUN`.
5. Senarai ujian yang tidak dapat dijalankan serta sebabnya.
6. Pengesahan `DASH-002` dilaksanakan sebagai teks statik, `cycleCalculator.ts` tidak berubah, `DisclaimerBox` hanya muncul pada konteks yang diluluskan, dan `PN-002` digugurkan.
7. Pengesahan tiada commit, push, deployment, kebergantungan baharu atau perubahan di luar skop.
8. Senarai baki risiko atau keputusan yang perlu dibuat oleh Project Owner.

## 10. KRITERIA SELESAI

Tugasan hanya boleh dilaporkan **IMPLEMENTED — QA PASS** jika perubahan teks dalam skop telah dibuat, diff disemak, semua ujian wajib yang boleh dijalankan lulus, skrin diperiksa pada saiz yang diwajibkan, dan tiada perubahan terlarang ditemui.

Jika ujian visual sebenar atau ujian rangkaian penuh tidak tersedia, laporkan status yang tepat seperti `IMPLEMENTED — PARTIAL VERIFICATION`, bukan `QA PASS`.

**Mulakan dengan pemeriksaan baseline dan teruskan pelaksanaan jika baseline sepadan serta fail sasaran selamat untuk diedit. Jangan berhenti pada peringkat pelan.**
