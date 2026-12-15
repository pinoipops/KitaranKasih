import type { CyclePhase } from '../types/cycle';

/**
 * Fixed text for the wife's home screen, by phase. DRAFT: to be reviewed by a doctor.
 * General wellbeing only, never a diagnosis. Wording stays hedged because every woman differs.
 */
export interface WifePhaseHome {
  headline: string;
  /** Five small self-care steps, each with a longer explanation shown on tap. */
  selfCare: Array<{ title: string; detail: string }>;
  /** A sentence she can use to ask for help at home. */
  ask: string;
}

export const WIFE_HOME: Record<CyclePhase, WifePhaseHome> = {
  haid: {
    headline: 'Badan anda sedang bekerja keras. Tidak mengapa jika tenaga anda rendah hari ini.',
    selfCare: [
      { title: 'Rehat secukupnya', detail: 'Beri diri anda izin untuk perlahan. Tidur lebih awal jika boleh dan kurangkan tugasan yang tidak mendesak.' },
      { title: 'Tuam hangat jika terasa selesa', detail: 'Haba pada perut atau belakang membantu sebahagian wanita yang senggugut. Ia tidak sesuai untuk semua orang, jadi hentikan jika tidak selesa.' },
      { title: 'Minum air dan makan makanan berkhasiat', detail: 'Sertakan sumber zat besi seperti bayam, daging atau kekacang. Air suam atau minuman kegemaran boleh menenangkan.' },
      { title: 'Minta bantuan kerja rumah', detail: 'Meminta bantuan itu wajar. Sebut dengan jelas apa yang anda perlukan, contohnya makan malam atau mengemas dapur.' },
      { title: 'Kenali tanda yang perlu dirujuk', detail: 'Jika sakit teruk sehingga mengganggu rutin, darah haid sangat banyak, atau jauh berbeza daripada biasa, bincangkan dengan doktor.' },
    ],
    ask: 'Hari ni saya letih. Boleh awak uruskan makan malam dan dapur?',
  },
  folikular: {
    headline: 'Tenaga anda biasanya beransur pulih. Waktu yang baik untuk urusan yang memerlukan fokus.',
    selfCare: [
      { title: 'Senaman ringan', detail: 'Berjalan atau regangan ringan boleh membantu tenaga dan mood. Ikut kemampuan badan anda.' },
      { title: 'Urusan yang memerlukan fokus', detail: 'Sebahagian wanita rasa lebih fokus pada waktu ini. Manfaatkannya untuk kerja atau perancangan, tetapi tidak perlu memaksa diri.' },
      { title: 'Catat tenaga dan mood', detail: 'Catatan ringkas beberapa kitaran membantu anda melihat corak sendiri.' },
      { title: 'Bincangkan perkara tertangguh', detail: 'Waktu yang lebih tenang untuk berbincang dengan suami tentang pembahagian kerja rumah atau rancangan keluarga.' },
      { title: 'Makan seimbang', detail: 'Protein, sayur dan karbohidrat kompleks membantu tenaga stabil. Tidak perlu diet ketat.' },
    ],
    ask: 'Saya rasa lebih bertenaga. Jom kita bincang pembahagian kerja rumah?',
  },
  ovulasi_anggaran: {
    headline: 'Pertengahan kitaran (anggaran). Sebahagian wanita rasa lebih yakin, tetapi anda mungkin tidak merasai apa-apa perubahan.',
    selfCare: [
      { title: 'Luangkan masa untuk perkara yang anda suka', detail: 'Hobi, berjalan atau berjumpa kawan. Tiada keperluan untuk menjadi produktif sepanjang masa.' },
      { title: 'Catat mood dan tenaga', detail: 'Catatan hari ini membantu anda melihat sama ada fasa anggaran ini sepadan dengan pengalaman sebenar anda.' },
      { title: 'Berbual dengan orang yang dipercayai', detail: 'Jika ada yang terbuku, luahkan kepada suami, keluarga atau kawan rapat.' },
      { title: 'Masa berdua', detail: 'Jika anda mahu, cadangkan satu waktu tanpa gangguan bersama suami, walaupun sekejap.' },
      { title: 'Fasa ini bukan panduan kesuburan', detail: 'Ini anggaran kalendar sahaja. Jangan gunakannya untuk merancang atau mengelak kehamilan.' },
    ],
    ask: 'Boleh kita luangkan setengah jam malam ni, tanpa telefon?',
  },
  luteal: {
    headline: 'Beberapa hari sebelum haid. Sebahagian wanita lebih letih atau sensitif, dan itu wajar.',
    selfCare: [
      { title: 'Beritahu orang rumah apa yang membantu', detail: 'Sebut apa yang anda perlukan: ruang, bantuan kerja rumah, atau sekadar didengar.' },
      { title: 'Tidur cukup dan kurangkan kafein', detail: 'Kafein yang banyak boleh menambah rasa gelisah pada sebahagian orang. Tidur yang cukup membantu mood.' },
      { title: 'Tangguhkan yang boleh ditangguhkan', detail: 'Kurangkan komitmen yang tidak mendesak supaya anda tidak terlalu penat menjelang haid.' },
      { title: 'Jika kembung atau letih', detail: 'Makan kecil dan kerap, dan minum air secukupnya. Sebahagian wanita berasa kembung berkurang dengan cara ini.' },
      { title: 'Bila perlu berjumpa doktor', detail: 'Jika perubahan mood atau kesakitan yang teruk berulang setiap bulan hingga mengganggu rutin harian, bincangkan dengan doktor.' },
    ],
    ask: 'Saya rasa lebih sensitif beberapa hari ni. Boleh awak bantu ringankan kerja rumah dan dengar saya dahulu?',
  },
};
