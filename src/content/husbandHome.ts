import type { CyclePhase } from '../types/cycle';

/**
 * Fixed text for the husband's home screen, by phase. DRAFT: to be reviewed by a doctor.
 * Wording is deliberately hedged ("sebahagian wanita"), because experience differs from woman to woman.
 */
export interface HusbandPhaseHome {
  /** One line that sets the scene, shown under the phase name. */
  headline: string;
  /** Very short tag line under the phase name. */
  subtitle: string;
  /** One short hint for a day in this phase, used on the calendar. */
  dayHint: string;
  /** What she may be feeling, in plain words. */
  feeling: string[];
  /** The single most useful thing to do today. */
  mainAction: { title: string; detail: string };
  /** At least five smaller things, each with a longer explanation. */
  otherActions: Array<{ title: string; detail: string }>;
  /** One sentence he can say today. */
  phrase: string;
  avoid: string[];
}

export const PHASE_ORDER: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];

export const HUSBAND_HOME: Record<CyclePhase, HusbandPhaseHome> = {
  haid: {
    subtitle: 'Fasa rehat dan pemulihan fizikal',
    dayHint: 'Fasa haid. Utamakan keselesaannya dan ringankan beban rumah.',
    headline: 'Pada fasa haid ini, ramai wanita berasa letih dan kurang bertenaga, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Sebahagian wanita mengalami senggugut, sakit pinggang atau pening kepala.',
      'Letih dan tidur yang terganggu boleh menjadikan nada suaranya lebih pendek. Itu biasanya kerana kurang tenaga, bukan kerana benci.',
    ],
    mainAction: {
      title: 'Ambil alih satu kerja rumah tanpa disuruh',
      detail: 'Pilih yang biasanya dia buat, contohnya basuh pinggan atau urusan makan malam, dan siapkan sebelum dia perlu menyebutnya.',
    },
    otherActions: [
      { title: "Sediakan air suam atau tuam hangat", detail: "Haba boleh membantu sebahagian wanita yang lenguh atau senggugut. Tanya dahulu sama ada dia mahu, kerana ada yang tidak selesa dengan tuam. Letakkan di tempat dia berehat dan jangan tunggu diminta." },
      { title: "Uruskan makan malam", detail: "Masak ringkas atau beli makanan yang dia suka supaya dia tidak perlu ke dapur. Jika tidak pasti, tanya: \"Malam ni nak makan apa? Saya uruskan.\"" },
      { title: "Beri ruang rehat tanpa rasa bersalah", detail: "Jika rumah tidak kemas, jangan sebut atau mengeluh. Biarkan dia tidur atau berehat, dan ambil alih tugas kecil yang biasanya dia buat." },
      { title: "Ambil alih anak atau urusan luar", detail: "Ambil alih menghantar anak, membeli barang atau urusan di luar. Jika ada anak, beri dia masa rehat sekurang-kurangnya sejam tanpa gangguan." },
      { title: "Peka dengan perubahan rutin ibadahnya", detail: "Ketika dia uzur syarie (tidak solat atau berpuasa), jangan bertanya soalan sensitif di hadapan orang lain. Tetap ajak dia berkongsi masa yang tenang bersama." },
    ],
    phrase: 'Awak rehatlah dahulu. Hal rumah dan makan malam biar saya uruskan.',
    avoid: ['Jangan anggap sakitnya perkara kecil.', 'Jangan bising jika rumah tidak sekemas biasa.'],
  },
  folikular: {
    subtitle: 'Selepas haid, tenaga beransur pulih',
    dayHint: 'Fasa selepas haid. Sesuai untuk berbual dan merancang.',
    headline: 'Selepas haid ini, ramai wanita berasa tenaga beransur pulih dan lebih mudah berbual, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Mood biasanya lebih stabil berbanding beberapa hari sebelumnya.',
    ],
    mainAction: {
      title: 'Selesaikan satu perkara yang tertangguh antara kamu berdua',
      detail: 'Ini masa yang baik untuk membincangkan isu yang berulang, contohnya pembahagian kerja rumah, ketika kedua-dua belah pihak tenang.',
    },
    otherActions: [
      { title: "Ajak dia berbual santai", detail: "Tanya tentang perkara yang sedang dia usahakan minggu ini, dan dengar tanpa tergesa-gesa memberi pendapat atau penyelesaian." },
      { title: "Cadangkan aktiviti ringan bersama", detail: "Berjalan petang, minum teh atau makan di luar. Pilih sesuatu yang kecil dan mudah supaya dia tidak rasa terbeban, dan ikut pilihannya." },
      { title: "Teruskan tugasan rumah yang anda ambil alih", detail: "Jangan serahkan semula semua kerja hanya kerana dia sudah lebih bertenaga. Konsisten lebih bermakna daripada bantuan sekali-sekala." },
      { title: "Rancang satu perkara kecil bersama", detail: "Pilih satu rancangan ringkas, seperti makan di luar atau melawat keluarga. Biar dia turut memilih supaya ia tidak terasa seperti tugas lain untuknya." },
      { title: "Sokong minat atau projek peribadinya", detail: "Tanya perkembangan hobi atau kerja yang dia usahakan, dan tawarkan bantuan praktikal seperti menjaga anak sejam supaya dia ada masa untuknya." },
    ],
    phrase: 'Seronok tengok awak bertenaga hari ni. Hujung minggu ni nak keluar berdua?',
    avoid: ['Jangan anggap dia sudah pulih sepenuhnya dan kembalikan semua kerja rumah kepadanya.'],
  },
  ovulasi_anggaran: {
    subtitle: 'Pertengahan kitaran, mengikut anggaran kalendar',
    dayHint: 'Anggaran pertengahan kitaran. Sesuai untuk masa berdua.',
    headline: 'Pada pertengahan kitaran ini, kebanyakan wanita berasa lebih terbuka untuk berbual, emosinya juga normal dan biasa saja. Tentu saja ia boleh berlaku pada sang isteri.',
    feeling: [
      'Ini hanya anggaran. Dia mungkin tidak merasai apa-apa perubahan, dan itu normal.',
    ],
    mainAction: {
      title: 'Beri perhatian penuh selama 15 minit',
      detail: 'Telefon diketepikan, tanya tentang harinya, dan dengar tanpa memberi penyelesaian.',
    },
    otherActions: [
      { title: "Ucapkan satu penghargaan yang spesifik", detail: "Sebut perkara tertentu, contohnya \"Terima kasih sebab uruskan hal sekolah anak minggu ni\", bukan sekadar \"terima kasih\"." },
      { title: "Dengar dengan tumpuan penuh", detail: "Telefon diketepikan, pandang dia, dan jangan terus memberi penyelesaian. Kadangkala dia hanya mahu didengar." },
      { title: "Elakkan membangkitkan isu lama secara mengejut", detail: "Suasana yang baik bukan tanda isu lama sudah selesai, tetapi ini bukan masa untuk menyerangnya tiba-tiba. Jika perlu dibincang, cadangkan masa yang sesuai dengan lembut." },
      { title: "Rancang masa berdua tanpa gangguan", detail: "Tetapkan satu waktu, walaupun 30 minit, untuk makan atau berbual berdua. Letakkan telefon jauh dan jangan bincang urusan rumah pada waktu itu." },
      { title: "Puji usahanya, bukan hanya rupanya", detail: "Sebut usaha atau sifat yang anda hargai, seperti kesabarannya atau cara dia menjaga keluarga. Pujian pada usaha biasanya lebih terasa tulus." },
    ],
    phrase: 'Saya perasan awak uruskan banyak benda minggu ni. Terima kasih, saya hargai.',
    avoid: ['Jangan anggap suasana yang baik bermakna isu lama sudah selesai.'],
  },
  luteal: {
    subtitle: 'Beberapa hari sebelum haid',
    dayHint: 'Fasa sebelum haid. Utamakan ketenangan dan selesaikan teguran lebih awal.',
    headline: 'Pada beberapa hari sebelum haid ini, sebahagian wanita berasa lebih sensitif dan mudah letih, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Perkara kecil yang tertangguh boleh terasa lebih membebankan daripada biasa.',
      'Hormon boleh menguatkan cara sesuatu dirasai, tetapi tidak menjadikan aduannya palsu.',
    ],
    mainAction: {
      title: 'Buat sekarang apa yang biasanya dia tegur',
      detail: 'Siapkan dahulu kerja rumah yang kerap menjadi punca teguran, sebelum dia sempat menyebutnya. Itu cara paling berkesan mengelakkan salah faham.',
    },
    otherActions: [
      { title: "Kemaskan satu bahagian rumah sekarang", detail: "Periksa dapur, sampah atau ruang tamu dan siapkan satu bahagian yang biasanya menjadi punca teguran, sebelum dia sempat menyebutnya." },
      { title: "Tanya apa yang boleh diringankan", detail: "Tanya dengan lembut: \"Ada apa-apa yang saya boleh ringankan hari ni?\" Terima jawapannya tanpa membela diri." },
      { title: "Hadir dengan tenang jika dia senyap", detail: "Jangan paksa dia ceria atau bercerita. Duduk berdekatan, tawarkan teh atau air, dan biarkan dia bersuara apabila bersedia." },
      { title: "Tangguhkan perbincangan panjang yang tidak mendesak", detail: "Simpan isu besar untuk fasa yang lebih tenang. Jika perlu dibincang sekarang, singkatkan dan tumpukan pada satu perkara sahaja." },
      { title: "Sediakan makanan atau minuman kegemarannya", detail: "Sebahagian wanita mengidam makanan tertentu sebelum haid. Sediakan sesuatu yang dia suka tanpa mengulas pilihan makanannya." },
    ],
    phrase: 'Awak betul pasal tu. Maaf, saya buat sekarang.',
    avoid: ['Jangan sebut "awak tengah PMS" apabila dia mengadu.', 'Jangan membalas teguran dengan senarai kesalahannya.'],
  },
};
