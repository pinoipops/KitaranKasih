import type { ElementType } from 'react';
import {
  Coffee,
  Heart,
  HelpCircle,
  Home,
  MessageCircle,
  Shield,
  Smile,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { CyclePhase } from '../types/cycle';

export interface PhaseGuide {
  title: string;
  biologicalContext: string;
  husbandMindset: string;
  todayActions: string[];
  supportActions: Array<{ title: string; desc: string; icon: ElementType }>;
  phrases: Array<{ prompt: string; why: string }>;
  gestures: string[];
  thingsToAvoid: string[];
}

export const PHASE_ORDER: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];

export const GENERIC_TIP =
  'Tanya khabar dengan lembut, dengar tanpa tergesa-gesa memberi jalan penyelesaian, dan tunjukkan anda ada bersamanya.';

export const PHASE_GUIDES: Record<CyclePhase, PhaseGuide> = {
  haid: {
    title: 'Fasa Haid',
    biologicalContext:
      'Lapisan rahim luruh bersama darah haid. Tenaga biasanya paling rendah. Letih, senggugut dan badan lenguh itu memang nyata, bukan dibuat-buat.',
    husbandMindset:
      'Utamakan keselesaannya. Ringankan kerja rumah dan biarkan dia berehat tanpa rasa bersalah.',
    todayActions: [
      'Sediakan air suam atau minuman kegemarannya, tanpa menunggu diminta.',
      'Ambil alih kerja rumah seperti basuh pinggan atau urus pakaian.',
      'Beri dia masa berehat tanpa membuatnya rasa bersalah.',
      'Tanya sama ada dia mahu tuam suam atau ubat yang biasa dia guna.',
    ],
    supportActions: [
      {
        title: 'Sediakan kehangatan',
        desc: 'Air suam, tuam panas atau botol air panas boleh meredakan senggugut. Sediakan sebelum dia perlu meminta.',
        icon: Coffee,
      },
      {
        title: 'Ringankan kerja rumah',
        desc: 'Basuh pinggan, angkat pakaian atau jaga anak supaya dia dapat berehat sepenuhnya.',
        icon: Home,
      },
      {
        title: 'Hormati masa rehatnya',
        desc: 'Biarkan dia tidur secukupnya. Jangan jadikan keletihannya satu isu.',
        icon: Shield,
      },
    ],
    phrases: [
      {
        prompt: 'Awak nampak penat. Berehatlah dulu, biar saya uruskan makan malam.',
        why: 'Bebannya berkurang serta-merta, tanpa perlu meminta.',
      },
      {
        prompt: 'Nak saya sediakan tuam suam, atau temankan awak berehat sekejap?',
        why: 'Anda menawarkan dahulu, dan dia bebas memilih untuk ditemani atau bersendirian.',
      },
      {
        prompt: 'Tak apa kalau rumah tak kemas hari ini. Awak rehat saja.',
        why: 'Menghilangkan rasa bersalah yang sering dipikul ketika tidak bermaya.',
      },
    ],
    gestures: [
      'Belikan makanan atau coklat kegemarannya.',
      'Pasang lampu malap dan muzik perlahan sebelum dia tidur.',
      'Hantar mesej ringkas: "Fikir pasal awak. Rehat ya."',
    ],
    thingsToAvoid: [
      'Dengar keluhannya dengan serius. Jangan anggap ia alasan atau perkara kecil.',
      'Jangan merungut jika rumah tidak secantik hari biasa.',
    ],
  },
  folikular: {
    title: 'Fasa Folikular',
    biologicalContext:
      'Haid sudah selesai dan badan beransur pulih. Tenaga, fokus dan mood biasanya makin baik.',
    husbandMindset:
      'Ikut rentak positifnya. Luangkan masa berkualiti dan galakkan apa yang dia minat.',
    todayActions: [
      'Tanya khabar dengan senyuman dan beri perhatian penuh.',
      'Rancang aktiviti santai berdua atau makan di luar.',
      'Beri kata semangat untuk apa yang sedang dia usahakan.',
      'Ajak dia berbual tentang rancangan minggu ini.',
    ],
    supportActions: [
      {
        title: 'Masa berkualiti',
        desc: 'Ajak berjalan di taman atau cuba kedai makan baharu.',
        icon: Heart,
      },
      {
        title: 'Berbual tentang rancangan',
        desc: 'Waktu yang sesuai untuk berbincang tentang cuti keluarga atau impian masa depan.',
        icon: MessageCircle,
      },
      {
        title: 'Sokong minatnya',
        desc: 'Beri galakan bila dia mahu mencuba hobi baharu atau mengejar sasaran kerjaya.',
        icon: Sparkles,
      },
    ],
    phrases: [
      {
        prompt: 'Seronok tengok awak bersemangat hari ini. Hujung minggu ni nak keluar jalan-jalan berdua?',
        why: 'Meraikan tenaga positifnya sambil mengeratkan hubungan.',
      },
      {
        prompt: 'Saya hargai usaha awak minggu ini. Ada idea atau rancangan yang awak nak kongsi?',
        why: 'Menunjukkan anda benar-benar menyokong pencapaian dan idea dia.',
      },
      {
        prompt: 'Apa yang awak paling nak capai bulan ini? Saya boleh bantu apa?',
        why: 'Mengajaknya berkongsi matlamat, dengan anda bersedia membantu.',
      },
    ],
    gestures: [
      'Rancang makan malam di tempat baharu.',
      'Aturkan masa supaya dia boleh melayan hobinya.',
      'Kongsi lagu atau gambar yang mengingatkan anda padanya.',
    ],
    thingsToAvoid: [
      'Jangan abaikan masa bersama hanya kerana dia nampak mampu berdikari.',
      'Jangan ambil mudah kerja rumah walaupun tenaganya sedang pulih.',
    ],
  },
  ovulasi_anggaran: {
    title: 'Fasa Ovulasi*',
    biologicalContext:
      'Hormon estrogen memuncak. Keyakinan diri dan keterbukaan untuk berbual biasanya berada di tahap tertinggi dalam kitaran.',
    husbandMindset:
      'Sambut kemesraannya. Puji dengan ikhlas dan nikmati waktu harmoni berdua.',
    todayActions: [
      'Ucapkan terima kasih yang ikhlas atas peranannya dalam keluarga.',
      'Berbual santai tanpa telefon di tangan.',
      'Dengar ceritanya dengan minat dan sokongan.',
      'Puji sesuatu yang anda perasan tentang dia hari ini.',
    ],
    supportActions: [
      {
        title: 'Pujian yang ikhlas',
        desc: 'Sebut dengan jelas apa yang anda hargai: budi, perhatian dan usahanya setiap hari.',
        icon: Smile,
      },
      {
        title: 'Dengar dengan penuh perhatian',
        desc: 'Letak telefon ke tepi semasa berbual. Tunjukkan anda benar-benar mendengar.',
        icon: Volume2,
      },
      {
        title: 'Luangkan masa berdua',
        desc: 'Makan malam ringkas atau berjalan petang tanpa gangguan.',
        icon: Heart,
      },
    ],
    phrases: [
      {
        prompt: 'Awak nampak ceria hari ini. Terima kasih sebab selalu bawa ketenangan.',
        why: 'Pujian yang ikhlas membuatnya rasa dihargai.',
      },
      {
        prompt: 'Saya suka dengar cerita awak. Cerita lagi.',
        why: 'Menunjukkan anda betul-betul berminat, bukan sekadar mendengar.',
      },
      {
        prompt: 'Terima kasih untuk semua yang awak buat untuk keluarga kita.',
        why: 'Mengiktiraf usaha yang selalunya tidak disedari.',
      },
    ],
    gestures: [
      'Tulis nota terima kasih yang pendek.',
      'Ajak dia makan malam berdua tanpa gajet.',
      'Beri bunga atau hadiah kecil tanpa sebab khas.',
    ],
    thingsToAvoid: [
      'Jangan potong atau alihkan perhatian ketika dia sedang berkongsi perasaan atau pendapat.',
    ],
  },
  luteal: {
    title: 'Fasa Luteal (Sebelum Haid)',
    biologicalContext:
      'Hormon progesteron meningkat sebelum haid. Pada sesetengah wanita, ini boleh menyebabkan lebih sensitif, kembung, letih atau sakit kepala.',
    husbandMindset:
      'Lebih bersabar dan jangan cepat berkecil hati. Wujudkan suasana rumah yang tenang, tanpa kritikan.',
    todayActions: [
      'Tanya dengan lembut: "Apa khabar hari ini? Ada apa-apa yang boleh saya ringankan?"',
      'Jika perbualan mula tegang, berhenti sekejap dan sambung bila kedua-duanya sudah tenang.',
      'Sediakan snek kegemarannya atau tolong uruskan makan malam.',
      'Tangguhkan teguran yang tidak mendesak.',
    ],
    supportActions: [
      {
        title: 'Sabar dan beri ruang',
        desc: 'Jika dia senyap atau sensitif, jangan paksa dia ceria. Kehadiran yang tenang sudah cukup.',
        icon: Shield,
      },
      {
        title: 'Elakkan bertekak hal kecil',
        desc: 'Tangguhkan teguran yang tidak mendesak. Utamakan ketenangan rumah.',
        icon: Home,
      },
      {
        title: 'Tanya apa yang dia perlukan',
        desc: 'Tanya bantuan yang khusus. Jangan melabel perasaannya.',
        icon: HelpCircle,
      },
    ],
    phrases: [
      {
        prompt: 'Ada apa-apa yang buat awak kurang selesa hari ini? Saya ada kalau awak nak cerita atau berehat.',
        why: 'Membuka ruang tanpa menuduh perasaannya tidak munasabah.',
      },
      {
        prompt: 'Kalau ada yang saya boleh mudahkan petang ni, bagitahu saja ya.',
        why: 'Menawarkan bantuan dengan rendah hati.',
      },
      {
        prompt: 'Tak apa kalau awak kurang bersemangat. Saya ada di sini.',
        why: 'Dia tahu tidak perlu berpura-pura ceria.',
      },
    ],
    gestures: [
      'Sediakan minuman atau snek kegemarannya.',
      'Beri dia masa bersendirian jika dia mahu.',
      'Beri pelukan tanpa banyak bertanya.',
    ],
    thingsToAvoid: [
      'Jangan jadikan fasa kitaran sebagai sindiran atau alasan untuk menolak perasaannya.',
      'Jangan cuba "membaiki" atau mendiagnosis perasaannya. Empati lebih penting.',
    ],
  },
};
