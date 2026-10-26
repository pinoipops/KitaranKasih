import React, { useState } from 'react';
import {
  BookOpen,
  Coffee,
  Heart,
  HelpCircle,
  Home,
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
import { DisclaimerBox } from '../common/DisclaimerBox';

interface GuideScreenProps {
  currentPhase: CyclePhase | null;
  settings: UserSettings;
}

export const GuideScreen: React.FC<GuideScreenProps> = ({
  currentPhase,
  settings,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase>(currentPhase || 'haid');

  const phaseGuides: Record<
    CyclePhase,
    {
      title: string;
      biologicalContext: string;
      husbandMindset: string;
      supportActions: Array<{ title: string; desc: string; icon: React.ElementType }>;
      phrases: Array<{ prompt: string; why: string }>;
      thingsToAvoid: string[];
    }
  > = {
    haid: {
      title: 'Fasa Haid (Menstruasi)',
      biologicalContext:
        'Lapisan rahim diluruhkan bersama aliran darah haid. Tahap hormon estrogen dan progesteron berada pada paras terendah. Keletihan fizikal, kekejangan rahim (senggugut), dan rasa lenguh adalah tindak balas fisiologi sebenar.',
      husbandMindset:
        'Fokus kepada keselesaan fizikal, mempermudahkan urusan rumah tangga, dan membiarkan isteri berehat tanpa rasa terbeban dengan tugasan.',
      supportActions: [
        {
          title: 'Sediakan Kehangatan & Minuman',
          desc: 'Sediakan air suam, pad pemanas (hot water bottle), atau minuman kegemaran tanpa perlu diminta berkali-kali.',
          icon: Coffee,
        },
        {
          title: 'Ringankan Beban Rumah Tangga',
          desc: 'Ambil alih tugas membasuh pinggan, mengangkat pakaian, atau menjaga anak-anak agar isteri dapat berehat sepenuhnya.',
          icon: Home,
        },
        {
          title: 'Hormati Ruang Rehat',
          desc: 'Benarkan waktu tidur yang mencukupi dan jangan jadikan kelesuan fizikal sebagai isu peribadi.',
          icon: Shield,
        },
      ],
      phrases: [
        {
          prompt: 'Sayang nampak letih hari ni. Baringlah rehat, urusan makan malam dan dapur abang selesaikan.',
          why: 'Mengurangkan beban mental dan memberi kelegaan serta-merta tanpa perlu isteri meminta.',
        },
        {
          prompt: 'Sayang nak abang buatkan air suam atau sediakan minyak urut untuk pinggang?',
          why: 'Tawaran spesifik menunjukkan kepekaan terhadap rasa tidak selesa secara fizikal.',
        },
      ],
      thingsToAvoid: [
        'Jangan anggap senggugut atau keletihan sekadar "alasan" atau perkara remeh.',
        'Elakkan mengeluh jika keadaan rumah tidak sesempurna hari biasa.',
      ],
    },
    folikular: {
      title: 'Fasa Folikular (Pemulihan & Tenaga)',
      biologicalContext:
        'Kitaran haid telah selesai, dan hormon estrogen mula meningkat semula secara beransur-ansur. Tahap tenaga fizikal, ketajaman fokus, dan mood lazimnya berada pada graf menaik.',
      husbandMindset:
        'Sertai momentum positif isteri, luangkan masa berkualiti bersama, dan beri dorongan terhadap minat atau projek yang beliau rancang.',
      supportActions: [
        {
          title: 'Masa Berkualiti Bersama',
          desc: 'Rancang aktiviti keluar santai, berjalan-jalan di taman, atau mencuba tempat makan yang menarik.',
          icon: Heart,
        },
        {
          title: 'Perbualan Bermakna & Rancangan',
          desc: 'Masa yang sangat baik untuk berbincang mengenai rancangan keluarga, cuti bersama, atau impian masa depan.',
          icon: MessageCircle,
        },
        {
          title: 'Sokong Minat Peribadi',
          desc: 'Beri galakan apabila isteri bersemangat mencuba hobi baru atau mencapai sasaran kerjayanya.',
          icon: Sparkles,
        },
      ],
      phrases: [
        {
          prompt: 'Seronok tengok sayang bersemangat hari ini. Hujung minggu ni nak pergi jalan-jalan santai berdua?',
          why: 'Meraikan tenaga positif dan mengeratkan hubungan kasih sayang secara proaktif.',
        },
        {
          prompt: 'Abang bangga tengok apa yang sayang usahakan minggu ni. Ada apa-apa projek yang sayang nak kongsikan?',
          why: 'Menunjukkan sokongan tulen terhadap pencapaian dan idea beliau.',
        },
      ],
      thingsToAvoid: [
        'Jangan abaikan masa berkualiti hanya kerana isteri kelihatan mampu berdikari.',
        'Elakkan mengambil mudah kerja-kerja rumah tangga walaupun tenaga isteri sedang pulih.',
      ],
    },
    ovulasi_anggaran: {
      title: 'Fasa Ovulasi (Anggaran Pertengahan Kitaran)',
      biologicalContext:
        'Puncak paras estrogen mencetuskan lonjakan LH. Tahap keyakinan diri, keterbukaan komunikasi, dan daya tarikan biasanya berada pada tahap kemuncak kitaran.',
      husbandMindset:
        'Sambut kehangatan komunikasi, puji kebaikan dan keanggunan isteri, serta nikmati saat harmoni bersama.',
      supportActions: [
        {
          title: 'Pujian Ikhlas & Kasih Sayang',
          desc: 'Zahirkan penghargaan terhadap kecantikan, kebijaksanaan, dan budi pekerti isteri dengan kata-kata manis.',
          icon: Smile,
        },
        {
          title: 'Dengar dengan Tumpuan Penuh',
          desc: 'Letakkan telefon pintar ke tepi semasa berbual; tatap matanya dan dengar ceritanya dengan minat mendalam.',
          icon: Volume2,
        },
      ],
      phrases: [
        {
          prompt: 'Sayang nampak sangat berseri-seri hari ini. Terima kasih sentiasa menjadi penenang hati abang.',
          why: 'Pujian ikhlas membina rasa dihargai dan keyakinan emosi yang kukuh.',
        },
      ],
      thingsToAvoid: [
        'Jangan terburu-buru mengalihkan perhatian ketika beliau sedang meluahkan perasaan atau pandangannya.',
      ],
    },
    luteal: {
      title: 'Fasa Luteal (Pra-Kitaran)',
      biologicalContext:
        'Progesteron dominan sebelum menurun jika tiada persenyawaan. Perubahan biokimia ini boleh menyebabkan sensitiviti emosi, kembung, keletihan, atau sakit kepala pada sesetengah wanita.',
      husbandMindset:
        'Tingkatkan kesabaran, jangan cepat berkecil hati, dan cipta suasana rumah yang aman tanpa provokasi atau kritikan.',
      supportActions: [
        {
          title: 'Sabar & Beri Ruang Emosi',
          desc: 'Jika isteri kelihatan senyap atau sensitif, jangan paksa beliau ceria. Kehadiran anda yang tenang sudah cukup menenangkan.',
          icon: Shield,
        },
        {
          title: 'Elakkan Perdebatan Remeh',
          desc: 'Tangguhkan teguran yang tidak mendesak. Beri keutamaan kepada keharmonian dan keselesaan jiwa.',
          icon: Home,
        },
        {
          title: 'Tanya Keperluan Tanpa Menghakimi',
          desc: 'Tanyakan apa yang boleh dibantu secara spesifik berbanding bertanya "Kenapa sayang moody sangat?".',
          icon: HelpCircle,
        },
      ],
      phrases: [
        {
          prompt: 'Ada apa-apa yang buat sayang rasa tak selesa hari ini? Abang ada di sini kalau sayang nak luahkan atau nak rehat.',
          why: 'Membuka ruang tanpa memberi label negatif atau menuduh emosinya tidak rasional.',
        },
        {
          prompt: 'Kalau ada apa-apa yang abang boleh tolong mudahkan petang ni, bagi tahu abang ya.',
          why: 'Menawarkan bantuan dengan sikap rendah diri dan penuh rasa tanggungjawab.',
        },
      ],
      thingsToAvoid: [
        'JANGAN sekali-kali bertanya secara sindiran: "Awak ni PMS ke apa?". Frasa ini meremehkan perasaan dan mencetuskan luka emosi.',
        'Jangan cuba "membaiki" atau mendiagnosis perasaan isteri. Beliau hanya perlukan sokongan dan empati.',
      ],
    },
  };

  const activeGuide = phaseGuides[selectedPhase];

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Intro Header */}
      <div className="tk-card p-5 bg-gradient-to-br from-[#FFFDFB] to-[#FAF5F0] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#7A223B] mb-1">
          <BookOpen className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Panduan Empati Suami
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#242120]">
          Memahami Ritma & Sokongan Berbudi
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Panduan praktikal dan contoh frasa berbudi bahasa untuk mendampingi isteri tercinta di setiap fasa kitaran.
        </p>
      </div>

      {/* Phase Selector Tabs */}
      <div className="grid grid-cols-4 gap-1.5 bg-white p-1.5 rounded-2xl border border-[#EAE3DA]">
        {(['haid', 'folikular', 'ovulasi_anggaran', 'luteal'] as CyclePhase[]).map((phase) => {
          const cfg = PHASE_CONFIG[phase];
          const isSelected = selectedPhase === phase;
          const isCurrent = currentPhase === phase;

          return (
            <button
              key={phase}
              onClick={() => setSelectedPhase(phase)}
              className={`py-2 px-1 rounded-xl text-center flex flex-col items-center justify-center transition-all ${
                isSelected
                  ? 'bg-[#7A223B] text-white shadow-xs font-medium'
                  : 'text-[#5C5650] hover:bg-[#FAF8F5]'
              }`}
            >
              <span className="text-xs font-serif capitalize">
                {cfg.shortLabel.split(' ')[0]}
              </span>
              {isCurrent && (
                <span
                  className={`text-[9px] mt-0.5 px-1 rounded ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#FAF0F3] text-[#7A223B]'
                  }`}
                >
                  Hari Ini
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Phase Guide Details */}
      <div className="tk-card p-5 space-y-4 bg-white">
        <div className="flex items-center justify-between border-b border-[#F0EAE2] pb-3">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#242120]">
              {activeGuide.title}
            </h3>
            <p className="text-xs text-[#80776F] mt-0.5">
              Konteks biologi dan pendekatan suami yang penyayang
            </p>
          </div>
          <PhaseBadge phase={selectedPhase} size="md" />
        </div>

        {/* Biological Context */}
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EBE3D8] space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A223B] block">
            Konteks Fisiologi
          </span>
          <p className="text-xs text-[#524C46] leading-relaxed">
            {activeGuide.biologicalContext}
          </p>
        </div>

        {/* Husband Mindset */}
        <div className="p-3.5 rounded-xl bg-[#FAF3EE] border border-[#ECD9C5] space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#965636] block">
            Fokus & Mindset Suami
          </span>
          <p className="text-xs text-[#634832] font-medium leading-relaxed">
            {activeGuide.husbandMindset}
          </p>
        </div>

        {/* Practical Actions */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A443E]">
            Tindakan Praktikal yang Bermanfaat
          </h4>
          <div className="space-y-2">
            {activeGuide.supportActions.map((act, i) => {
              const Icon = act.icon;
              return (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#FFFDFB] border border-[#EAE3DA] flex items-start gap-3"
                >
                  <div className="p-1.5 rounded-lg bg-[#FAF0F3] text-[#7A223B] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-[#242120]">{act.title}</h5>
                    <p className="text-[11px] text-[#6E665F] mt-0.5 leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Example Phrases with explanation */}
        <div className="space-y-2 pt-2 border-t border-[#F0EAE2]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A223B] flex items-center gap-1.5">
            <Quote className="w-3.5 h-3.5" />
            <span>Frasa Sokongan Berbudi</span>
          </h4>

          <div className="space-y-2">
            {activeGuide.phrases.map((phrase, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE0D3] space-y-1"
              >
                <p className="text-xs font-serif italic text-[#382B24] font-medium">
                  "{phrase.prompt}"
                </p>
                <p className="text-[11px] text-[#78695C]">
                  💡 <strong>Kenapa berkesan:</strong> {phrase.why}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Things to Avoid */}
        <div className="p-3 rounded-xl bg-[#FFF5F5] border border-[#F3D5D5] space-y-1 text-xs text-[#8A2B2B]">
          <span className="font-semibold block text-[11px] uppercase tracking-wider text-[#A8324E]">
            Perkara yang Wajar Dielakkan
          </span>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#7D2929]">
            {activeGuide.thingsToAvoid.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <DisclaimerBox />
    </div>
  );
};
