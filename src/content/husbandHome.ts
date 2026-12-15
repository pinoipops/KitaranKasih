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
  /** Three smaller things (about ten minutes each). */
  otherActions: string[];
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
      'Badan sedang bekerja keras meluruhkan lapisan rahim, jadi tenaga biasanya paling rendah dalam kitaran.',
      'Sebahagian wanita mengalami senggugut, sakit pinggang atau pening kepala.',
      'Letih dan tidur yang terganggu boleh menjadikan nada suaranya lebih pendek. Itu biasanya kerana kurang tenaga, bukan kerana benci.',
    ],
    mainAction: {
      title: 'Ambil alih satu kerja rumah tanpa disuruh',
      detail: 'Pilih yang biasanya dia buat, contohnya basuh pinggan atau urusan makan malam, dan siapkan sebelum dia perlu menyebutnya.',
    },
    otherActions: [
      'Sediakan air suam atau tuam hangat jika dia kelihatan lenguh.',
      'Uruskan makan malam supaya dia tidak perlu ke dapur.',
      'Beri ruang rehat tanpa membuatnya rasa bersalah jika rumah tidak kemas.',
    ],
    phrase: 'Awak rehatlah dahulu. Hal rumah dan makan malam biar saya uruskan.',
    avoid: ['Jangan anggap sakitnya perkara kecil.', 'Jangan bising jika rumah tidak sekemas biasa.'],
  },
  folikular: {
    subtitle: 'Selepas haid, tenaga beransur pulih',
    dayHint: 'Fasa selepas haid. Sesuai untuk berbual dan merancang.',
    headline: 'Selepas haid ini, ramai wanita berasa tenaga beransur pulih dan lebih mudah berbual, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Sebahagian wanita rasa lebih bertenaga dan lebih fokus.',
      'Mood biasanya lebih stabil berbanding beberapa hari sebelumnya.',
    ],
    mainAction: {
      title: 'Selesaikan satu perkara yang tertangguh antara kamu berdua',
      detail: 'Ini masa yang baik untuk membincangkan isu yang berulang, contohnya pembahagian kerja rumah, ketika kedua-dua belah pihak tenang.',
    },
    otherActions: [
      'Ajak dia berbual santai tentang perkara yang sedang dia usahakan minggu ini.',
      'Cadangkan satu aktiviti ringan bersama, seperti berjalan petang atau minum teh.',
      'Teruskan tugasan rumah yang sudah anda ambil alih.',
    ],
    phrase: 'Seronok tengok awak bertenaga hari ni. Hujung minggu ni nak keluar berdua?',
    avoid: ['Jangan anggap dia sudah pulih sepenuhnya dan kembalikan semua kerja rumah kepadanya.'],
  },
  ovulasi_anggaran: {
    subtitle: 'Pertengahan kitaran, mengikut anggaran kalendar',
    dayHint: 'Anggaran pertengahan kitaran. Sesuai untuk masa berdua.',
    headline: 'Pada pertengahan kitaran ini, kebanyakan wanita berasa lebih terbuka untuk berbual, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Sebahagian wanita rasa lebih yakin, ceria dan mudah diajak berbincang.',
      'Ini hanya anggaran. Dia mungkin tidak merasai apa-apa perubahan, dan itu normal.',
    ],
    mainAction: {
      title: 'Beri perhatian penuh selama 15 minit',
      detail: 'Telefon diketepikan, tanya tentang harinya, dan dengar tanpa memberi penyelesaian.',
    },
    otherActions: [
      'Ucapkan satu penghargaan yang spesifik tentang usahanya minggu ini.',
      'Dengar ceritanya dengan tumpuan penuh, tanpa tergesa-gesa memberi penyelesaian.',
      'Elakkan membangkitkan isu lama secara mengejut.',
    ],
    phrase: 'Saya perasan awak uruskan banyak benda minggu ni. Terima kasih, saya hargai.',
    avoid: ['Jangan anggap suasana yang baik bermakna isu lama sudah selesai.'],
  },
  luteal: {
    subtitle: 'Beberapa hari sebelum haid',
    dayHint: 'Fasa sebelum haid. Utamakan ketenangan dan selesaikan teguran lebih awal.',
    headline: 'Pada beberapa hari sebelum haid ini, sebahagian wanita berasa lebih sensitif dan mudah letih, dan mungkin saja berlaku pada sang isteri.',
    feeling: [
      'Sebahagian wanita mengalami letih, kembung atau mood yang lebih sensitif (kadangkala dipanggil PMS).',
      'Perkara kecil yang tertangguh boleh terasa lebih membebankan daripada biasa.',
      'Hormon boleh menguatkan cara sesuatu dirasai, tetapi tidak menjadikan aduannya palsu.',
    ],
    mainAction: {
      title: 'Buat sekarang apa yang biasanya dia tegur',
      detail: 'Siapkan dahulu kerja rumah yang kerap menjadi punca teguran, sebelum dia sempat menyebutnya. Itu cara paling berkesan mengelakkan salah faham.',
    },
    otherActions: [
      'Periksa dapur, sampah atau ruang tamu dan kemaskan satu bahagian sekarang.',
      'Tanya dengan lembut: "Ada apa-apa yang saya boleh ringankan hari ni?"',
      'Jika dia senyap, hadir dengan tenang. Jangan paksa dia ceria.',
    ],
    phrase: 'Awak betul pasal tu. Maaf, saya buat sekarang.',
    avoid: ['Jangan sebut "awak tengah PMS" apabila dia mengadu.', 'Jangan membalas teguran dengan senarai kesalahannya.'],
  },
};
