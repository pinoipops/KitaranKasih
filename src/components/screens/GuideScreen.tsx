import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Coffee,
  Copy,
  Gift,
  Heart,
  HelpCircle,
  Home,
  Lightbulb,
  MessageCircle,
  Quote,
  Shield,
  Smile,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { CyclePhase, UserSettings } from '../../types/cycle';
import { PHASE_CONFIG } from '../../utils/cycleCalculator';
import { PhaseBadge } from '../common/PhaseBadge';

interface GuideScreenProps {
  currentPhase: CyclePhase | null;
  settings: UserSettings;
}

interface PhaseGuide {
  title: string;
  biologicalContext: string;
  husbandMindset: string;
  todayActions: string[];
  supportActions: Array<{ title: string; desc: string; icon: React.ElementType }>;
  phrases: Array<{ prompt: string; why: string }>;
  gestures: string[];
  thingsToAvoid: string[];
}

const PHASE_ORDER: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];

const GENERIC_TIP =
  'Tanya khabar dengan lembut, dengar tanpa tergesa-gesa memberi jalan penyelesaian, dan tunjukkan anda ada bersamanya.';

const PHASE_GUIDES: Record<CyclePhase, PhaseGuide> = {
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
    title: 'Fasa Ovulasi (Anggaran)',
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

export const GuideScreen: React.FC<GuideScreenProps> = ({
  currentPhase,
  settings: _settings,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase>(currentPhase || 'haid');
  const [doneActions, setDoneActions] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeGuide = PHASE_GUIDES[selectedPhase];
  const todayGuide = currentPhase ? PHASE_GUIDES[currentPhase] : null;
  const todayItems = todayGuide?.todayActions ?? [];
  const doneCount = todayItems.filter((_, i) => doneActions[`${currentPhase}-${i}`]).length;

  const toggleAction = (key: string) => {
    setDoneActions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyPhrase = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="px-1 pt-1">
        <h2 className="text-2xl font-serif text-[#262422] leading-tight">
          Memahami Ritma & Sokongan
        </h2>
        <p className="text-[13px] text-[#5C564F] mt-1.5 leading-relaxed">
          Panduan praktikal dan contoh ayat untuk menemani pasangan di setiap fasa kitaran.
        </p>
      </div>

      <section className="tk-card p-4 space-y-3 bg-[#FFFDFB]" aria-labelledby="today-care">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#FAF3EE] text-[#965636]">
            <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
          </div>
          <div>
            <h3 id="today-care" className="font-serif text-lg leading-tight text-[#262422]">
              Tindakan Prihatin Suami Hari Ini
            </h3>
            <p className="text-xs text-[#6B645D]">Ikut fasa anggaran dan empati harian</p>
          </div>
        </div>

        <p className="p-3.5 rounded-xl bg-[#FAF6F2] text-[13px] font-medium text-[#4A3C32] leading-relaxed">
          {todayGuide ? todayGuide.husbandMindset : GENERIC_TIP}
        </p>

        {todayGuide && (
          <div>
            <div className="flex items-center justify-between text-[13px] pb-1">
              <span className="font-medium text-[#4A443E]">Senarai semak</span>
              <span className="text-xs text-[#6B645D]" aria-live="polite">
                {doneCount} daripada {todayItems.length} selesai
              </span>
            </div>
            <div className="divide-y divide-[#EEF1EC]">
              {todayItems.map((text, i) => {
                const key = `${currentPhase}-${i}`;
                const checked = !!doneActions[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleAction(key)}
                    className={`w-full text-left px-1 py-3 rounded-lg transition-colors flex items-start gap-3 ${
                      checked ? 'text-[#2E4C3E]' : 'text-[#4A443F] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {checked ? (
                        <CheckCircle2 className="w-[18px] h-[18px] text-[#3E6B52]" aria-hidden="true" />
                      ) : (
                        <Circle className="w-[18px] h-[18px] text-[#9A9189]" aria-hidden="true" />
                      )}
                    </span>
                    <span className={`text-[13px] leading-snug ${checked ? 'line-through opacity-75' : ''}`}>
                      {text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div
        role="tablist"
        aria-label="Pilih fasa kitaran"
        className="grid grid-cols-4 gap-1.5 bg-white p-1.5 rounded-2xl border border-[#E2E5DE]"
      >
        {PHASE_ORDER.map((phase) => {
          const cfg = PHASE_CONFIG[phase];
          const isSelected = selectedPhase === phase;
          const isCurrent = currentPhase === phase;
          return (
            <button
              key={phase}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedPhase(phase)}
              className={`py-2.5 px-1 min-h-12 rounded-xl text-center flex flex-col items-center justify-center transition-colors ${
                isSelected
                  ? 'bg-[#8C4A5E] text-white font-medium'
                  : 'text-[#5C5650] hover:bg-[#F8F7F4]'
              }`}
            >
              <span className="text-[13px] capitalize">{cfg.shortLabel.split(' ')[0]}</span>
              {isCurrent && (
                <span
                  className={`text-[10px] mt-0.5 px-1.5 rounded ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#F7EDF0] text-[#8C4A5E]'
                  }`}
                >
                  Hari Ini
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="tk-card p-5 space-y-5 bg-white" role="tabpanel">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-serif text-[#262422] leading-tight">{activeGuide.title}</h3>
            <p className="text-xs text-[#6B645D] mt-1">Apa yang berlaku dan cara menyokong</p>
          </div>
          <PhaseBadge phase={selectedPhase} size="md" />
        </div>

        <section className="space-y-1.5">
          <h4 className="font-serif text-base text-[#262422]">Apa yang berlaku pada badannya</h4>
          <p className="text-[13px] text-[#524C46] leading-relaxed">{activeGuide.biologicalContext}</p>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-serif text-base text-[#262422]">Sikap yang membantu</h4>
          <p className="text-[13px] text-[#634832] font-medium leading-relaxed">
            {activeGuide.husbandMindset}
          </p>
        </section>

        <section className="space-y-1 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-[#262422] pb-1">Apa yang boleh anda buat</h4>
          <ul className="divide-y divide-[#F0EAE2]">
            {activeGuide.supportActions.map((act) => {
              const Icon = act.icon;
              return (
                <li key={act.title} className="py-3 flex items-start gap-3">
                  <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#F7EDF0] text-[#8C4A5E]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h5 className="text-sm font-semibold text-[#262422]">{act.title}</h5>
                    <p className="text-[13px] text-[#5C564F] mt-0.5 leading-relaxed">{act.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="space-y-2 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-[#262422] flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#8C4A5E]" aria-hidden="true" />
            <span>Gestur kecil yang bermakna</span>
          </h4>
          <ul className="space-y-1.5">
            {activeGuide.gestures.map((g) => (
              <li key={g} className="flex items-start gap-2.5 text-[13px] text-[#4A443F] leading-snug">
                <Heart className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C97B8E]" aria-hidden="true" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-[#262422] flex items-center gap-2">
            <Quote className="w-4 h-4 text-[#8C4A5E]" aria-hidden="true" />
            <span>Ayat yang boleh diguna</span>
          </h4>
          <ul className="space-y-3">
            {activeGuide.phrases.map((phrase, i) => {
              const key = `${selectedPhase}-${i}`;
              const copied = copiedKey === key;
              return (
                <li key={key} className="p-3.5 rounded-xl bg-[#FAF6F2] space-y-2">
                  <p className="text-[15px] font-serif italic text-[#382B24] leading-snug">
                    &ldquo;{phrase.prompt}&rdquo;
                  </p>
                  <p className="text-xs text-[#6B5E52] leading-relaxed">
                    <strong className="font-semibold">Kenapa berkesan:</strong> {phrase.why}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyPhrase(key, phrase.prompt)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C4A5E] hover:underline py-1"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span aria-live="polite">{copied ? 'Disalin' : 'Salin ayat'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="p-3.5 rounded-xl bg-[#FFF5F5] space-y-1.5">
          <h4 className="font-serif text-base text-[#8A2B2B]">Perkara yang patut dielakkan</h4>
          <ul className="list-disc pl-5 space-y-1 text-[13px] text-[#7D2929] leading-snug">
            {activeGuide.thingsToAvoid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
