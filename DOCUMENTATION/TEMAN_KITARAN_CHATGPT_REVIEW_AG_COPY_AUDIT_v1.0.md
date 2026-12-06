# TEMAN KITARAN — Semakan ChatGPT terhadap Laporan AG Copy & Language Audit v1.0

**Tarikh semakan:** 26 Oktober 2026  
**Dokumen dinilai:** `TEMAN_KITARAN_COPY_AND_LANGUAGE_AUDIT_REPORT_v1.0.md`  
**Jenis semakan:** Semakan editorial, ketepatan makna, risiko salinan UI dan semakan terpilih dakwaan pesaing  
**Status:** Dapatan dan cadangan sahaja — bukan kelulusan pelaksanaan

## 1. Rumusan eksekutif

Laporan AG mengenal pasti risiko penting berkaitan bahasa, andaian emosi, persetujuan, representasi klinikal dan jaminan privasi. Arah pembetulannya secara umum sesuai dengan prinsip Teman Kitaran.

Walau bagaimanapun, lembaran teks pada Bahagian 5 belum wajar dianggap sebagai teks UI yang diluluskan untuk terus diintegrasikan. Terdapat frasa yang masih janggal, beberapa cadangan yang mengubah maksud atau menambah andaian, dan jurang bukti bagi dakwaan bahawa audit meliputi keseluruhan UI serta bahawa aplikasi tidak menggunakan pelayan atau perkhidmatan luaran.

**Cadangan semakan ChatGPT:** TERIMA laporan AG sebagai draf audit untuk diperhalus; jangan anggap keseluruhan lembaran copy sebagai diluluskan. Kekalkan sempadan copy-audit sahaja. Tiada perubahan kod atau pelaksanaan dicadangkan melalui dokumen semakan ini.

## 2. Perkara berkeutamaan tinggi

### P0 — Ketepatan privasi mesti disahkan terhadap seni bina sebenar

**Lokasi AG:** ONB-001 dan PN-002.

Teks ONB-001 mencadangkan: “Data anda disimpan setempat pada pelayar peranti ini sahaja. Tiada akaun awan atau pelayan luaran digunakan.” Bahagian pertama lebih khusus, tetapi dakwaan kedua ialah dakwaan seni bina yang tidak boleh disimpulkan hanya daripada penggunaan `localStorage`. Ia perlu disokong oleh pemeriksaan kod, konfigurasi, permintaan rangkaian dan sebarang analitik/telemetri atau perkhidmatan pihak ketiga. Laman web masih perlu dihantar kepada pelayar melalui hos; oleh itu perkataan “tiada pelayan luaran” mudah disalahfahami jika tidak dibataskan kepada penyimpanan atau penyegerakan data pengguna.

**Cadangan copy sementara:**
> “Rekod yang anda masukkan disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang mempunyai akses kepada peranti dan profil pelayar ini mungkin dapat melihatnya. Memadam data laman dalam pelayar boleh menyebabkan rekod hilang.”

Tambah ayat “Rekod ini tidak diselaraskan ke akaun awan” hanya selepas AG mengesahkan bahawa tiada penyegerakan sedemikian. Jangan mendakwa `localStorage` sebagai storan terenkripsi atau sebagai jaminan keselamatan mutlak.

PN-002 pula mencadangkan pengguna “tetapkan kata kunci peranti untuk keselamatan”. Jika aplikasi tidak mempunyai fungsi kata laluan atau kunci aplikasi sendiri, arahan itu boleh mengelirukan. Kata laluan peranti juga tidak melindungi catatan daripada orang yang sudah mempunyai akses kepada sesi peranti yang terbuka. Utamakan pendedahan risiko akses, bukan arahan yang menyiratkan ciri keselamatan yang tidak disahkan.

### P0 — Audit menyatakan skop menyeluruh tetapi bukti liputan tidak ditunjukkan

Laporan menggunakan frasa bahawa keseluruhan teks UI telah dinilai, tetapi tidak menyertakan inventori skrin/komponen, bilangan rentetan yang diperiksa, kaedah carian, senarai rentetan yang dikecualikan, atau pemetaan setiap cadangan kepada lokasi kod dan teks sebenar. Komponen bernama sahaja belum membuktikan liputan menyeluruh.

**Tindakan yang disyorkan kepada AG:** tambah jadual liputan audit (skrin/komponen, fail, bilangan rentetan diperiksa, status lengkap/terlepas) serta petikan atau rujukan lokasi bagi setiap teks asal. Jika liputan sebenarnya terpilih, tukar dakwaan “keseluruhan teks antaramuka” kepada “teks UI yang disenaraikan dalam skop audit”.

Laporan menyatakan Git kekal bersih pada `78a7bc9`, tetapi dokumen audit itu sendiri tidak melampirkan output `git status --short`, `git rev-parse HEAD` atau bukti `git diff`. Anggap kenyataan ini sebagai pengesahan yang dilaporkan oleh AG, bukan pengesahan bebas daripada dokumen ini. Lampirkan output jika rekod audit memerlukannya.

### P1 — “Ingatan Kasih” tidak boleh menyatakan pengalaman yang tidak direkodkan

**Lokasi AG:** PROP-002.

Cadangan “Minuman hangat ... pernah membantu mengurangkan rasa kembung pada kitaran lepas” lebih selamat daripada janji “pasti melegakan”, tetapi ia masih menyatakan pengalaman lampau seolah-olah fakta. Ayat ini hanya boleh dipaparkan apabila pengguna benar-benar merekodkan pengalaman tersebut dan aplikasi mengambil semula catatan yang tepat. Jika digunakan sebagai teks generik, ia mereka-reka sejarah pengguna dan simptomnya.

**Cadangan:**
- Untuk templat generik: “Adakah minuman hangat pernah membantu sebelum ini?”
- Untuk memori peribadi yang benar-benar direkodkan: “Pada kitaran lalu, anda mencatat bahawa minuman hangat membantu mengurangkan rasa kembung.”

Paparan kedua mesti bergantung pada rekod pengguna sebenar, tidak boleh dipaparkan sebagai kandungan lalai atau andaian aplikasi. Ini ialah syarat data dan konteks, bukan semata-mata soal gaya bahasa.

## 3. Semakan item UI terpilih

| Item AG | Penilaian | Cadangan semakan |
|---|---|---|
| ONB-002 | “Jika diketahui bersama” kurang semula jadi dan tidak menyatakan izin dengan jelas. | “Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar.” Gunakan hanya jika sesuai dengan aliran persetujuan sebenar aplikasi. |
| ONB-003 | Arah pembetulan baik; label masih boleh dipermudah. | “Lihat contoh demonstrasi (tanpa rekod peribadi).” Pastikan demonstrasi benar-benar tidak mengubah atau menggunakan rekod sebenar. |
| DASH-001 | Cadangan AG menambah masa khusus “pada waktu petang” yang tidak terdapat dalam maksud asal dan boleh menggalakkan penangguhan isu. | “Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.” |
| DASH-002 | Lebih berhati-hati daripada teks asal, namun masih memusatkan anggapan simptom pada fasa kalendar. | “Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.” Jika contoh simptom dikekalkan, nyatakan ia mungkin berlaku dan bukan ramalan individu. |
| DASH-003 | “Tanya santun” kedengaran kurang semula jadi dalam perbualan harian Malaysia. | “Tanya dengan lembut: ‘Sayang rasa macam mana petang ni? Ada apa-apa yang abang boleh bantu ringankan?’” Sesuaikan kata ganti dengan persona produk yang diluluskan. |
| GD-001 | Prinsip meminta izin adalah baik. Namun “picitkan kaki” agak kasar/kurang neutral, dan jangan menjanjikan kelegaan. | “Tawarkan dahulu: ‘Sayang nak abang sediakan tuam suam atau temankan sekejap?’ Hormati jawapan dan pilihan beliau untuk tidak disentuh.” Pastikan izin bersifat khusus dan semasa. |
| GD-002 | Frasa “tindak balas biologi sebenar” masih merupakan dakwaan umum yang tidak diperlukan untuk menyampaikan empati. | “Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.” |
| GD-003 | “Elakkan sama sekali mengaitkan perasaan isteri dengan sindiran PMS” boleh dibaca sebagai larangan semua perbincangan tentang PMS, bukan larangan sindiran. | “Jangan gunakan PMS sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan.” |
| PN-001 | Makna jelas tetapi “refleksi kendiri” mungkin terlalu formal untuk UI pasangan. | Pertimbangkan “luahan peribadi” atau “catatan peribadi”, mengikut fungsi sebenar skrin. |
| PN-002 | Arahan menetapkan kata laluan berisiko menyiratkan fungsi keselamatan yang belum dibuktikan. | Gunakan penzahiran akses setempat seperti cadangan di Bahagian 2; jangan namakan fungsi yang belum tersedia. |
| COMP-001 | “pemerhatian catatan harian semata-mata” kurang lancar, dan “bukan nasihat perubatan” mungkin terlalu luas bergantung pada kandungan aplikasi. | “Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan.” Letakkan penafian umum berasingan jika diperlukan. |
| COMP-002 | “Purata Cukup Rekod” tidak semula jadi. | “Purata tersedia (≥3 kitaran direkodkan)” atau “Purata berdasarkan ≥3 kitaran direkodkan”, selepas syarat pengiraan disahkan dengan pemilik logik. |
| CHRT-001 | “Garisan rekaan” kedengaran janggal dan boleh membayangkan graf lain ialah penipuan. Dakwaan teknikal bergantung pada tingkah laku graf. | “Graf memaparkan catatan yang direkodkan sahaja. Hari tanpa catatan ditandakan ‘Tiada rekod’.” Sahkan dahulu cara graf menghubungkan atau memisahkan titik data. |
| PROP-001 | “Rekod Peribadi Sebenar” boleh memberi gambaran rekod itu telah disahkan. | Utamakan “Tarikh Mula Haid Direkodkan” atau “Tarikh haid yang dimasukkan pengguna”. Ini lebih selaras dengan glosari yang dicadangkan. |
| PROP-003 | “Jika berhajat” terlalu formal untuk salinan aplikasi yang mesra pengguna. | “Kalau sudi, kongsikan bagaimana sokongan tadi dirasakan. Anda juga boleh memilih untuk tidak menjawab.” |

## 4. Glosari dan konsistensi istilah

1. **“Fasa Pendarahan Haid”** boleh digunakan jika produk memerlukan label biologi yang tepat, tetapi untuk navigasi ringkas, “Haid” lebih semula jadi. Gunakan istilah panjang dalam penerangan, bukan semestinya di setiap label.
2. **“Ketidakselesaan Senggugut”** berisiko mengecilkan kesakitan bagi sesetengah pengguna. “Sakit senggugut” atau “Kesakitan senggugut” lebih terus dan tidak membuat diagnosis.
3. **“Purata 3 Kitaran Direkodkan”** ialah konsep yang baik, tetapi copy status perlu menerangkan kecukupan data tanpa melabel rekod awal sebagai “tidak sah”.
4. **“Ingatan Kasih (Rujukan Setempat)”** sesuai sebagai nama konsep dalaman; bagi pengguna, uji sama ada label itu jelas. Jangan menyiratkan sistem sedang “belajar” atau menyimpan memori jika ciri itu belum dibina.
5. **“Persetujuan mutlak”** pada rumusan laporan bukan istilah yang tepat untuk prinsip reka bentuk. Gantikan dengan “persetujuan yang jelas, sukarela, khusus dan boleh ditarik balik”, mengikut konteks.
6. Bezakan dengan konsisten antara **rekod pengguna**, **anggaran kalendar**, **pemerhatian yang direkodkan**, dan **tafsiran/cadangan aplikasi**. Jangan gunakan “fakta”, “sah” atau “klinikal” sebagai sinonim untuk tarikh yang dimasukkan sendiri.

## 5. Semakan dakwaan pesaing

Semakan web terpilih pada 26 Oktober 2026 mendapati beberapa dakwaan dalam laporan adalah selaras dengan sumber rasmi, tetapi laporan AG perlu menambah pautan sumber, tarikh capaian dan skop setiap dakwaan:

- **DuoSync:** Halaman rasmi menyenaraikan penjejakan fasa, panduan berasaskan fasa, serta peringatan pilihan untuk haid, PMS dan ovulasi. Sumber: [DuoSync — Period Tracker for Partners](https://duosync.io/duosync-period-tracker-for-partners/) dan [DuoSync di Google Play](https://play.google.com/store/apps/details?id=com.duosync.app).
- **Phases:** Laman rasmi menggambarkan penjejakan kitaran berasaskan peranti dan cadangan mengikut fasa. Gunakan ciri yang betul-betul disokong halaman rasmi; elakkan kesimpulan tentang kesan kepada tingkah laku pasangan tanpa kajian empirikal. Sumber: [Phases](https://phases-cycle.me/).
- **CivvyMode:** Senarai rasmi Google Play memang menggunakan bahasa taktikal dan status Code Green/Yellow/Red. Tafsiran bahawa pendekatan tersebut membentuk atau mencetuskan sikap defensif perlu terus dilabel sebagai hipotesis reka bentuk Teman Kitaran, bukan fakta klinikal. Sumber: [CivvyMode di Google Play](https://play.google.com/store/apps/details?id=com.civvymode.app).
- **Clue Connect:** Halaman rasmi menyatakan fungsi berkongsi memerlukan Clue Plus untuk pengguna yang berkongsi kitarannya; orang yang hanya melihat kitaran orang lain boleh menggunakan versi percuma. Penerima boleh melihat hari haid, hari subur, ovulasi dan PMS, tetapi bukan pengalaman terperinci seperti mood, tenaga atau kesakitan. Kedua-dua pihak memerlukan akaun Clue. Oleh itu, laporan perlu menjelaskan perbezaan antara **pihak yang berkongsi** dengan **pihak yang hanya melihat**. Sumber: [Clue Support — How can I share my cycle using Clue Connect?](https://support.helloclue.com/hc/en-us/articles/14582034397597-How-can-I-share-my-cycle-with-someone-using-Clue-Connect).

Sumber rasmi membuktikan apa yang dinyatakan oleh pembangun, tetapi tidak dengan sendirinya membuktikan penilaian psikologi tentang produk pesaing. Kekalkan pemisahan antara fakta ciri, analisis produk dan hipotesis reka bentuk.

## 6. Kelemahan struktur laporan AG yang perlu dibaiki

- Tajuk seksyen 5 menggunakan **“APPROVED-COPY CANDIDATE SHEET”**, sedangkan status audit jelas menyatakan semua teks masih proposal. Gunakan **“Lembaran Cadangan Teks UI Akhir untuk Semakan”** supaya tiada percanggahan status.
- Tambah kolum **ID cadangan, teks asal, teks cadangan, rasional, pemilik keputusan, status kelulusan, lokasi kod dan syarat pelaksanaan**. “Status proposal” perlu kelihatan pada setiap jadual/helaian yang mungkin disalin keluar daripada laporan.
- Bezakan isu yang boleh selesai melalui penyuntingan bahasa daripada isu yang memerlukan pengesahan teknikal, pemilik produk atau semakan klinikal.
- Tambah log sumber khusus untuk bahagian pesaing, termasuk URL terus, tarikh capaian dan petikan/ciri yang disokong.
- Jangan menyamakan “teks telah ditambah baik” dengan “dakwaan telah disahkan”. Sebarang ayat privasi, graf atau memori yang bergantung pada fungsi sebenar mesti disahkan terhadap implementasi sebelum diluluskan untuk digunakan.

## 7. Keputusan semakan yang dicadangkan

**Status: NEEDS REVISION — PROPOSAL ONLY.**

Laporan AG sesuai diteruskan sebagai asas audit dan arah pembetulannya banyak yang tepat. Sebelum teks dipertimbangkan untuk integrasi, AG disyorkan:

1. membetulkan semua isu P0/P1 di atas, terutama privasi, liputan audit, persetujuan, makna PROP-002 dan istilah “persetujuan mutlak”;
2. memasukkan inventori liputan audit serta pautan sumber pesaing;
3. mengekalkan setiap cadangan sebagai belum diluluskan sehingga Project Owner memberikan kelulusan bertulis; dan
4. mematuhi sempadan fasa: tiada perubahan kod sumber, logik kitaran, formula, pengiraan atau peraturan persetujuan melalui tugasan semakan ini.

**Nota integriti:** Semakan ini menilai kandungan dokumen dan melakukan pengesahan web terpilih untuk dakwaan pesaing. Ia tidak menjalankan ujian kod, audit rangkaian atau pengesahan bebas terhadap `git status`; tuntutan teknikal tersebut masih perlu disokong oleh bukti daripada repositori dan implementasi.
