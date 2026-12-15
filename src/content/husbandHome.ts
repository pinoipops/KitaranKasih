import type { CyclePhase } from '../types/cycle';

/**
 * Fixed text for the husband's home screen, by phase. DRAFT: to be reviewed by a doctor.
 * Wording is deliberately hedged ("sebahagian wanita"), because experience differs from woman to woman.
 */
export interface HusbandPhaseHome {
  /** One line that sets the scene, shown under the phase name. */
  headline: string;
  /** What she may be feeling, in plain words. */
  feeling: string[];
  /** The single most useful thing to do today. */
  mainAction: { title: string; detail: string };
  /** Two smaller things. */
  otherActions: string[];
  /** One sentence he can say today. */
  phrase: string;
  avoid: string[];
}

export const PHASE_ORDER: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];

export const HUSBAND_HOME: Record<CyclePhase, HusbandPhaseHome> = {
  haid: {
    headline: 'Badannya sedang bekerja keras. Tenaga biasanya paling rendah dalam kitaran.',
    feeling: [
      'Letih, dan sebahagian wanita mengalami senggugut atau sakit belakang.',
      'Kesabaran mungkin lebih pendek kerana tidak selesa dan kurang tidur.',
    ],
    mainAction: {
      title: 'Ambil alih satu kerja rumah tanpa disuruh',
      detail: 'Pilih yang biasanya dia buat, contohnya basuh pinggan atau urusan makan malam, dan siapkan sebelum dia perlu menyebutnya.',
    },
    otherActions: [
      'Tanya: "Nak air suam atau tuam?" dan ikut jawapannya.',
      'Beri ruang rehat tanpa membuatnya rasa bersalah.',
    ],
    phrase: 'Awak rehatlah dahulu. Hal rumah dan makan malam biar saya uruskan.',
    avoid: ['Jangan anggap sakitnya perkara kecil.', 'Jangan bising jika rumah tidak sekemas biasa.'],
  },
  folikular: {
    headline: 'Tenaga biasanya sedang pulih. Waktu yang lebih mudah untuk berbual dengan tenang.',
    feeling: [
      'Sebahagian wanita rasa lebih bertenaga dan lebih fokus.',
      'Mood biasanya lebih stabil berbanding beberapa hari sebelumnya.',
    ],
    mainAction: {
      title: 'Selesaikan satu perkara yang tertangguh antara kamu berdua',
      detail: 'Ini masa yang baik untuk membincangkan isu yang berulang, contohnya pembahagian kerja rumah, ketika kedua-dua belah pihak tenang.',
    },
    otherActions: [
      'Cadangkan satu aktiviti ringan bersama, seperti berjalan petang.',
      'Tanya tentang perkara yang sedang dia usahakan.',
    ],
    phrase: 'Seronok tengok awak bertenaga hari ni. Hujung minggu ni nak keluar berdua?',
    avoid: ['Jangan anggap dia sudah pulih sepenuhnya dan kembalikan semua kerja rumah kepadanya.'],
  },
  ovulasi_anggaran: {
    headline: 'Pertengahan kitaran (anggaran). Ramai wanita rasa lebih terbuka berbual.',
    feeling: [
      'Sebahagian wanita rasa lebih yakin dan bertenaga.',
      'Ini hanya anggaran. Dia mungkin tidak merasai apa-apa perubahan, dan itu normal.',
    ],
    mainAction: {
      title: 'Beri perhatian penuh selama 15 minit',
      detail: 'Telefon diketepikan, tanya tentang harinya, dan dengar tanpa memberi penyelesaian.',
    },
    otherActions: [
      'Ucapkan satu penghargaan yang spesifik, bukan sekadar "terima kasih".',
      'Sebut perkara kecil yang dia lakukan dan anda perasan.',
    ],
    phrase: 'Saya perasan awak uruskan banyak benda minggu ni. Terima kasih, saya hargai.',
    avoid: ['Jangan anggap suasana yang baik bermakna isu lama sudah selesai.'],
  },
  luteal: {
    headline: 'Beberapa hari sebelum haid. Sebahagian wanita lebih sensitif dan mudah letih.',
    feeling: [
      'Sebahagian wanita mengalami kembung, letih atau mood yang lebih sensitif (kadangkala dipanggil PMS).',
      'Hormon boleh menguatkan cara sesuatu dirasai, tetapi tidak menjadikan aduannya palsu.',
    ],
    mainAction: {
      title: 'Buat sekarang apa yang biasanya dia tegur',
      detail: 'Siapkan dahulu kerja rumah yang kerap menjadi punca teguran, sebelum dia sempat menyebutnya. Itu cara paling berkesan mengelakkan salah faham.',
    },
    otherActions: [
      'Tanya dengan lembut: "Ada apa-apa yang saya boleh ringankan hari ni?"',
      'Jika dia senyap, hadir dengan tenang. Jangan paksa dia ceria.',
    ],
    phrase: 'Awak betul pasal tu. Maaf, saya buat sekarang.',
    avoid: ['Jangan sebut "awak tengah PMS" apabila dia mengadu.', 'Jangan membalas teguran dengan senarai kesalahannya.'],
  },
};
