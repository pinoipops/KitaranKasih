import type { CyclePhase, SituationTag } from '../types/cycle';

/**
 * Rule-based, offline guidance for the husband's situation log.
 * No AI/LLM: everything here is fixed text chosen by phase, cycle day and tags.
 * DRAFT TEXT: the medical wording must be reviewed by a doctor before release.
 */

export interface TagInfo {
  id: SituationTag;
  label: string;
  keywords: string[];
}

export const TAG_INFO: TagInfo[] = [
  {
    id: 'kerja_rumah',
    label: 'Kerja rumah',
    keywords: ['kerja rumah', 'tandas', 'basuh', 'pinggan', 'sidai', 'lipat', 'sapu', 'mop', 'masak', 'dapur', 'sampah', 'bersihkan', 'kemas', 'cuci'],
  },
  {
    id: 'ditegur',
    label: 'Kena tegur / pasangan marah',
    keywords: ['leter', 'tegur', 'marah', 'bising', 'membebel', 'bebel', 'tengking', 'jerit', 'merajuk'],
  },
  {
    id: 'kata_kata',
    label: 'Kata-kata / salah faham',
    keywords: ['salah faham', 'terasa', 'kecil hati', 'sindir', 'cakap', 'kata', 'bergaduh', 'gaduh', 'bertekak', 'tersinggung'],
  },
  {
    id: 'masa_bersama',
    label: 'Kurang masa bersama',
    keywords: ['lewat balik', 'balik lewat', 'sibuk', 'kurang masa', 'tak berbual', 'telefon', 'keluar dengan kawan', 'tak peduli', 'abai'],
  },
  {
    id: 'letih_sakit',
    label: 'Dia letih / sakit',
    keywords: ['sakit', 'senggugut', 'letih', 'penat', 'pening', 'sakit kepala', 'kembung', 'lemah', 'tak larat', 'kejang'],
  },
  {
    id: 'senyap',
    label: 'Dia senyap / menjauh',
    keywords: ['senyap', 'diam', 'menjauh', 'tak nak cakap', 'masam', 'dingin', 'menangis', 'nangis', 'sedih'],
  },
];

/**
 * Whole-word match, used only for safety words so they do not fire inside another word.
 * Inflected forms (memukul, dipukul) are listed explicitly in SAFETY_RULES.
 * Tag suggestion keeps plain substring matching on purpose, so stems like "tegur" still match "ditegur".
 */
export function containsWord(text: string, word: string): boolean {
  const t = text.toLowerCase();
  const w = word.toLowerCase();
  let from = 0;
  while (true) {
    const i = t.indexOf(w, from);
    if (i === -1) return false;
    const before = i === 0 ? '' : t[i - 1];
    const after = i + w.length >= t.length ? '' : t[i + w.length];
    if (!/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after)) return true;
    from = i + 1;
  }
}

/** Suggest tags from free text by simple keyword matching. Order follows TAG_INFO. */
export function suggestTags(text: string): SituationTag[] {
  const t = text.toLowerCase();
  return TAG_INFO.filter((tag) => tag.keywords.some((k) => t.includes(k))).map((tag) => tag.id);
}

export type SafetyLevel = 'keselamatan' | 'kesihatan_mental';

export interface SafetyNotice {
  level: SafetyLevel;
  title: string;
  message: string;
  contacts: string[];
}

const SAFETY_RULES: Array<{ level: SafetyLevel; words: string[] }> = [
  {
    level: 'kesihatan_mental',
    words: [
      'bunuh diri', 'membunuh diri', 'nak mati', 'mahu mati', 'tak nak hidup', 'tak guna hidup', 'tidak mahu hidup',
      'cederakan diri', 'melukakan diri', 'mencederakan diri', 'toreh tangan', 'kelar tangan', 'kelar diri',
      'telan ubat', 'gantung diri', 'terjun bangunan', 'suicide', 'self harm', 'self-harm',
    ],
  },
  {
    level: 'keselamatan',
    words: [
      'pukul', 'memukul', 'dipukul', 'tampar', 'menampar', 'tendang', 'sepak', 'terajang', 'cekik', 'ugut', 'mengugut',
      'ancam', 'mengancam', 'baling', 'tumbuk', 'menumbuk', 'hempas', 'kurung', 'halau', 'pecah barang', 'rosak barang',
      'cederakan dia', 'takut dengan saya', 'takut pada saya', 'dia takut',
    ],
  },
];

/** Cooking phrases that contain a safety word but are not about violence, e.g. "tumbuk sambal". */
const FOOD_PHRASES = /\b(tumbuk|menumbuk)\s+(sambal|cili|bawang|lada|rempah|halia|belacan|serai|kunyit|bumbu|ikan|daging)\b/giu;

const SAFETY_TEXT: Record<SafetyLevel, Omit<SafetyNotice, 'level'>> = {
  keselamatan: {
    title: 'Perkara ini lebih penting daripada panduan kitaran',
    message:
      'Jika ada keganasan, ugutan atau ketakutan, itu bukan kesan hormon dan tidak boleh diselesaikan dengan "bersabar". Hentikan perbalahan, beri jarak yang selamat, dan dapatkan bantuan. Jika anda risau tentang tindakan anda sendiri ketika marah, bercakaplah dengan orang yang dipercayai atau pihak profesional.',
    contacts: ['Kecemasan: 999', 'Talian Kasih (24 jam): 15999, atau WhatsApp 019-261 5999'],
  },
  kesihatan_mental: {
    title: 'Ini perlu diambil serius',
    message:
      'Kenyataan tentang mencederakan diri atau tidak mahu hidup tidak boleh dianggap perubahan mood biasa. Tinggal bersama dia, dengar tanpa menghakimi, dan hubungi bantuan profesional segera. Jika dia dalam bahaya sekarang, hubungi 999.',
    contacts: [
      'Kecemasan: 999',
      'Talian HEAL (KKM): 15555',
      'Befrienders KL (24 jam): 03-7627 2929',
      'Talian Kasih (24 jam): 15999, atau WhatsApp 019-261 5999',
    ],
  },
};

/** The most serious notice that matches the text, or null. Mental-health wording wins over violence wording. */
export function detectSafetyNotice(text: string): SafetyNotice | null {
  const cleaned = text.replace(FOOD_PHRASES, ' ');
  for (const rule of SAFETY_RULES) {
    if (rule.words.some((w) => containsWord(cleaned, w))) {
      return { level: rule.level, ...SAFETY_TEXT[rule.level] };
    }
  }
  return null;
}

const PHASE_NOTE: Record<CyclePhase, { name: string; note: string; patience: string }> = {
  haid: {
    name: 'haid',
    note: 'Ketika haid, ramai wanita lebih letih dan ada yang mengalami senggugut. Keletihan dan sakit boleh menurunkan kesabaran, jadi nada suara dan reaksi mungkin lebih tajam daripada biasa.',
    patience:
      'Hari-hari ini badannya sedang bekerja keras. Pilih untuk bertindak, bukan membalas: ambil alih kerja yang tertangguh dan jangan jadikan nada suaranya isu hari ini.',
  },
  folikular: {
    name: 'folikular (selepas haid)',
    note: 'Selepas haid, tenaga dan mood ramai wanita beransur pulih. Biasanya ini masa yang lebih mudah untuk berbincang dengan tenang.',
    patience:
      'Ini masa yang baik untuk membincangkan punca sebenar, contohnya membahagikan kerja rumah, kerana perbualan lebih mudah berjalan tanpa tekanan.',
  },
  ovulasi_anggaran: {
    name: 'ovulasi (anggaran)',
    note: 'Pada anggaran pertengahan kitaran, sebahagian wanita rasa lebih bertenaga dan terbuka berbual. Ini hanya anggaran dan tidak sama bagi semua orang.',
    patience: 'Gunakan peluang ini untuk berbual dengan tenang. Jangan anggap suasana yang baik bermakna isu itu sudah selesai.',
  },
  luteal: {
    name: 'luteal (sebelum haid)',
    note: 'Pada beberapa hari sebelum haid, sebahagian wanita lebih sensitif, kembung atau letih (kadangkala dipanggil PMS). Tidak semua wanita mengalaminya, dan tahapnya berbeza.',
    patience:
      'Hormon boleh menguatkan cara sesuatu itu dirasai, tetapi tidak menjadikan aduannya palsu. Anggap aduannya ada asas, selesaikan perkara itu dahulu, dan tangguhkan hanya perbincangan panjang.',
  },
};

interface TagGuidance {
  steps: string[];
  phrases: string[];
  prevent: string[];
}

const TAG_GUIDANCE: Record<SituationTag, TagGuidance> = {
  kerja_rumah: {
    steps: [
      'Siapkan kerja yang ditegur itu sekarang, sebelum dia perlu menyebutnya sekali lagi.',
      'Tanya terus: "Selain ini, ada apa lagi yang saya boleh ambil alih hari ini?"',
    ],
    phrases: [
      'Betul, saya lewat buat. Saya siapkan sekarang.',
      'Terima kasih sebab ingatkan. Lepas ni saya buat sebelum awak perlu minta.',
    ],
    prevent: [
      'Tetapkan satu kerja rumah yang menjadi tanggungjawab tetap anda, dan lakukan tanpa disuruh.',
      'Letak peringatan dalam telefon pada hari dan masa kerja itu patut dibuat.',
    ],
  },
  ditegur: {
    steps: [
      'Dengar sehingga habis tanpa menyampuk atau membela diri.',
      'Akui bahagian yang benar dahulu. Jelaskan alasan hanya jika diminta, dan selepas dia tenang.',
    ],
    phrases: [
      'Saya faham awak kecewa. Maaf, saya patut buat lebih awal.',
      'Awak betul tentang bahagian itu. Beri saya peluang betulkan.',
    ],
    prevent: [
      'Perhatikan perkara yang selalu ditegur. Jika berulang, ia isu sebenar dan bukan sekadar mood.',
      'Mulakan sendiri sebelum ditegur: "Hari ni saya akan buat X."',
    ],
  },
  kata_kata: {
    steps: [
      'Jangan balas dengan nada yang sama. Tarik nafas, perlahankan suara, dan jangan ulang kata-kata yang menyakitkan.',
      'Tanya apa yang sebenarnya terasa, bukan apa yang diucapkan.',
    ],
    phrases: [
      'Saya terasa tadi, tapi saya nak faham apa yang awak rasa sebenarnya.',
      'Kita tenangkan diri dahulu, kemudian sambung berbual bila kedua-dua kita sudah okey.',
    ],
    prevent: [
      'Elakkan membuka perbalahan yang berat apabila salah seorang letih atau lapar.',
      'Selepas reda, tanya apa cara bercakap yang dia perlukan daripada anda.',
    ],
  },
  masa_bersama: {
    steps: [
      'Beri 10 hingga 15 minit perhatian penuh hari ini: telefon diketepikan, berbual tentang harinya.',
      'Tawarkan satu perkara kecil yang konkrit, contohnya minum teh bersama malam ini.',
    ],
    phrases: [
      'Saya perasan kita kurang masa berdua. Malam ni saya nak luangkan masa dengan awak.',
    ],
    prevent: [
      'Tetapkan satu waktu tetap setiap hari untuk berbual walaupun sekejap.',
      'Jika terpaksa balik lewat, beritahu lebih awal dan ganti dengan masa khusus.',
    ],
  },
  letih_sakit: {
    steps: [
      'Tawarkan bantuan tanpa menunggu diminta: air suam, tuam hangat, atau ambil alih urusan dapur.',
      'Tanya apa yang membantunya, kerana setiap orang berbeza.',
      'Jika sakitnya teruk, mengganggu aktiviti harian atau tidak seperti biasa, cadangkan dia berjumpa doktor.',
    ],
    phrases: [
      'Awak rehatlah. Hal rumah dan makan malam biar saya uruskan.',
      'Nak saya sediakan air suam atau tuam?',
    ],
    prevent: [
      'Ambil tahu hari-hari yang biasanya berat baginya, dan rancang supaya beban rumah ringan pada hari itu.',
    ],
  },
  senyap: {
    steps: [
      'Jangan paksa dia bercakap atau ceria. Hadir dengan tenang dan beri ruang.',
      'Tawarkan pilihan ringkas: "Awak nak saya temankan atau nak bersendirian dahulu?"',
    ],
    phrases: [
      'Saya ada di sini kalau awak nak cerita. Tak perlu tergesa-gesa.',
      'Tak apa kalau tak nak bercakap sekarang. Saya cuma nak awak tahu saya ambil berat.',
    ],
    prevent: [
      'Perhatikan sama ada senyapnya berulang pada hari yang sama setiap kitaran.',
    ],
  },
};

export interface GuidanceInput {
  phase: CyclePhase | null;
  cycleDay: number | null;
  tags: SituationTag[];
}

export interface Guidance {
  contextLine: string;
  phaseNote: string | null;
  patience: string;
  steps: string[];
  phrases: string[];
  prevent: string[];
  avoid: string[];
  disclaimer: string;
}

const COMMON_AVOID = [
  'Jangan sebut "awak tengah PMS" atau "sebab haid" sebagai jawapan kepada aduannya.',
  'Jangan membalas teguran dengan senarai kesalahannya.',
  'Jangan menunggu dia mengulang permintaan yang sama.',
];

const GENERIC_STEPS = [
  'Dengar dahulu tanpa menyampuk, kemudian ulang apa yang anda faham: "Maksud awak..., betul?"',
  'Tanya apa satu perkara yang boleh anda lakukan hari ini untuk meringankan keadaan.',
];

const MAX_ITEMS = 5;

function unique(items: string[]): string[] {
  return Array.from(new Set(items));
}

export function resolveGuidance(input: GuidanceInput): Guidance {
  const { phase, cycleDay, tags } = input;
  const phaseInfo = phase ? PHASE_NOTE[phase] : null;

  const contextLine =
    phaseInfo && cycleDay
      ? `Hari ke-${cycleDay} kitaran, fasa ${phaseInfo.name}.`
      : 'Tarikh haid belum cukup untuk menganggar fasa. Panduan umum diberikan.';

  const picked = tags.length > 0 ? tags : [];
  const steps = unique(picked.flatMap((t) => TAG_GUIDANCE[t].steps));
  const phrases = unique(picked.flatMap((t) => TAG_GUIDANCE[t].phrases));
  const prevent = unique(picked.flatMap((t) => TAG_GUIDANCE[t].prevent));

  return {
    contextLine,
    phaseNote: phaseInfo ? phaseInfo.note : null,
    patience: phaseInfo
      ? phaseInfo.patience
      : 'Bertindak dahulu, berhujah kemudian. Selesaikan perkara yang disebutnya sebelum membincangkan nada atau masa.',
    steps: (steps.length > 0 ? steps : GENERIC_STEPS).slice(0, MAX_ITEMS),
    phrases: phrases.slice(0, MAX_ITEMS),
    prevent: prevent.slice(0, MAX_ITEMS),
    avoid: COMMON_AVOID,
    disclaimer:
      'Panduan ini umum dan berasaskan peraturan tetap, bukan nasihat perubatan atau kaunseling. Fasa adalah anggaran dan pengalaman setiap wanita berbeza.',
  };
}

/** One short prevention tip per tag, used by reminders. */
export function getPreventionHint(tag: SituationTag): string {
  return TAG_GUIDANCE[tag].prevent[0];
}

export function getTagLabel(tag: SituationTag): string {
  return TAG_INFO.find((t) => t.id === tag)?.label ?? tag;
}
