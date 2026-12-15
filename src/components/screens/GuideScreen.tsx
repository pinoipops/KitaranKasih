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

interface GuideScreenProps {
  currentPhase: CyclePhase | null;
  settings: UserSettings;
}

export const GuideScreen: React.FC<GuideScreenProps> = ({
  currentPhase,
  settings: _settings,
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
        'Lapisan rahim diluruhkan bersama aliran darah haid. Paras tenaga dan keselesaan fizikal lazimnya berada pada tahap paling rendah. Keletihan, kekejangan rahim (senggugut), dan rasa lenguh adalah tindak balas fisiologi sebenar.',
      husbandMindset:
        'Fokus kepada keselesaan fizikal, mempermudahkan urusan rumah tangga, dan membiarkan pasangan berehat tanpa rasa terbeban dengan tugasan.',
      supportActions: [
        {
          title: 'Sediakan Kehangatan & Minuman',
          desc: 'Sediakan air suam, tuam suam atau botol air panas, atau minuman kegemaran tanpa perlu diminta berkali-kali.',
          icon: Coffee,
        },
        {
          title: 'Ringankan Beban Rumah Tangga',
          desc: 'Ambil alih tugas membasuh pinggan, mengangkat pakaian, atau menjaga anak-anak agar pasangan dapat berehat sepenuhnya.',
          icon: Home,
        },
        {
          title: 'Faham Perubahan Rutin Ibadahnya',
          desc: 'Ketika uzur syarie (tidak solat atau berpuasa), jangan bertanya soalan sensitif di hadapan orang lain. Tetap ajak dia berkongsi masa yang tenang bersama.',
          icon: Heart,
        },
        {
          title: 'Hormati Ruang Rehat',
          desc: 'Benarkan waktu tidur yang mencukupi dan jangan jadikan kelesuan fizikal sebagai isu peribadi.',
          icon: Shield,
        },
      ],
      phrases: [
        {
          prompt: 'Awak nampak letih hari ni. Baringlah rehat dulu, hal makan malam dan dapur biar saya uruskan.',
          why: 'Mengurangkan beban mental dan memberi kelegaan serta-merta tanpa perlu diminta.',
        },
        {
          prompt: 'Nak saya sediakan tuam suam, atau awak nak saya temankan rehat sekejap?',
          why: 'Tawarkan bantuan terlebih dahulu dan sentiasa hormati pilihan untuk berehat atau bersendirian.',
        },
      ],
      thingsToAvoid: [
        'Dengar keluhan sakit atau penat dengan serius; jangan menganggapnya sebagai alasan atau perkara remeh.',
        'Elakkan mengeluh jika keadaan rumah tidak sesempurna hari biasa.',
      ],
    },
    folikular: {
      title: 'Fasa Folikular (Pemulihan & Tenaga)',
      biologicalContext:
        'Kitaran haid telah selesai, dan tubuh memasuki fasa pemulihan semula jadi secara beransur-ansur. Tahap tenaga fizikal, ketajaman fokus, dan mood lazimnya berada pada graf menaik.',
      husbandMindset:
        'Sertai momentum positif pasangan, luangkan masa berkualiti bersama, dan beri dorongan terhadap minat atau projek yang dirancang.',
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
          desc: 'Beri galakan apabila bersemangat mencuba hobi baharu atau mencapai sasaran kerjaya.',
          icon: Sparkles,
        },
      ],
      phrases: [
        {
          prompt: 'Seronok tengok awak bertenaga hari ni. Hujung minggu ni nak keluar jalan-jalan santai berdua?',
          why: 'Meraikan tenaga positif dan mengeratkan hubungan secara proaktif.',
        },
        {
          prompt: 'Saya hargai usaha awak minggu ni. Ada apa-apa rancangan atau idea yang awak nak kongsikan?',
          why: 'Menunjukkan sokongan tulen terhadap pencapaian dan idea pasangan.',
        },
      ],
      thingsToAvoid: [
        'Jangan abaikan masa berkualiti hanya kerana pasangan kelihatan mampu berdikari.',
        'Elakkan mengambil mudah kerja-kerja rumah tangga walaupun tenaga sedang pulih.',
      ],
    },
    ovulasi_anggaran: {
      title: 'Fasa Ovulasi (Anggaran Pertengahan Kitaran)',
      biologicalContext:
        'Perubahan hormon pada pertengahan kitaran membuatkan sebahagian wanita berasa lebih yakin, bertenaga, dan terbuka untuk berbual. Namun, pengalaman ini berbeza bagi setiap individu.',
      husbandMindset:
        'Sambut kehangatan komunikasi, puji kebaikan dan keanggunan pasangan, serta nikmati saat harmoni bersama.',
      supportActions: [
        {
          title: 'Pujian Ikhlas & Kasih Sayang',
          desc: 'Zahirkan penghargaan terhadap budi pekerti, perhatian, dan usaha harian dengan kata-kata yang tulus.',
          icon: Smile,
        },
        {
          title: 'Dengar dengan Tumpuan Penuh',
          desc: 'Letakkan telefon pintar ke tepi semasa berbual; dengar cerita dengan minat mendalam.',
          icon: Volume2,
        },
      ],
      phrases: [
        {
          prompt: 'Awak nampak ceria hari ni. Terima kasih sebab selalu bawa ketenangan dalam rumah kita.',
          why: 'Pujian ikhlas membina rasa dihargai dan keyakinan emosi yang kukuh.',
        },
      ],
      thingsToAvoid: [
        'Jangan terburu-buru mengalihkan perhatian ketika perasaan atau pandangan sedang dikongsikan.',
      ],
    },
    luteal: {
      title: 'Fasa Luteal (Pra-Kitaran)',
      biologicalContext:
        'Selepas ovulasi, paras hormon berubah menjelang haid seterusnya. Perubahan ini boleh menyebabkan sesetengah wanita berasa lebih sensitif, kembung, letih, atau sakit kepala.',
      husbandMindset:
        'Tingkatkan kesabaran, dengar keluhannya tanpa cepat membela diri, dan bantu kurangkan beban supaya suasana rumah kekal tenang.',
      supportActions: [
        {
          title: 'Sabar & Beri Ruang Emosi',
          desc: 'Jika kelihatan senyap atau sensitif, jangan paksa untuk ceria. Kehadiran yang tenang sudah cukup menenangkan.',
          icon: Shield,
        },
        {
          title: 'Elakkan Perdebatan Remeh',
          desc: 'Tangguhkan teguran yang tidak mendesak. Beri keutamaan kepada keharmonian dan keselesaan jiwa.',
          icon: Home,
        },
        {
          title: 'Tanya Keperluan Tanpa Menghakimi',
          desc: 'Tanyakan apa yang boleh dibantu secara spesifik berbanding memberi label emosi.',
          icon: HelpCircle,
        },
      ],
      phrases: [
        {
          prompt: 'Ada apa-apa yang buat awak tak selesa hari ni? Kalau awak nak cerita atau nak rehat, saya ada.',
          why: 'Membuka ruang tanpa memberi label negatif atau menuduh emosi tidak rasional.',
        },
        {
          prompt: 'Kalau ada apa-apa yang saya boleh bantu petang ni, bagitahu saya ya.',
          why: 'Menawarkan bantuan dengan sikap rendah diri dan penuh rasa tanggungjawab.',
        },
      ],
      thingsToAvoid: [
        'Jangan gunakan perubahan fasa sebagai sindiran atau alasan untuk menolak perasaan yang dikongsikan.',
        'Jangan cuba "membaiki" atau mendiagnosis perasaan secara sepihak. Sokongan dan empati lebih utama.',
      ],
    },
  };

  const activeGuide = phaseGuides[selectedPhase];

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="tk-card-elevated p-5 bg-gradient-to-br from-[#FFFDFB] to-[#EEF1EC] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#8C4A5E] mb-1">
          <BookOpen className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Panduan Empati Pasangan
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#262422]">
          Memahami Ritma & Sokongan Berbudi
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Panduan praktikal dan contoh frasa berbudi bahasa untuk mendampingi pasangan di setiap fasa kitaran.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1.5 bg-white p-1.5 rounded-2xl border border-[#E2E5DE]">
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
                  ? 'bg-[#8C4A5E] text-white shadow-xs font-medium'
                  : 'text-[#5C5650] hover:bg-[#F8F7F4]'
              }`}
            >
              <span className="text-xs font-serif capitalize">
                {cfg.shortLabel.split(' ')[0]}
              </span>
              {isCurrent && (
                <span
                  className={`text-[9px] mt-0.5 px-1 rounded ${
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

      <div className="tk-card p-5 space-y-4 bg-white">
        <div className="flex items-center justify-between border-b border-[#F0EAE2] pb-3">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#262422]">
              {activeGuide.title}
            </h3>
            <p className="text-xs text-[#80776F] mt-0.5">
              Konteks biologi dan pendekatan sokongan pasangan
            </p>
          </div>
          <PhaseBadge phase={selectedPhase} size="md" />
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#EBE3D8] space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C4A5E] block">
            Konteks Fisiologi
          </span>
          <p className="text-xs text-[#524C46] leading-relaxed">
            {activeGuide.biologicalContext}
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FAF3EE] border border-[#ECD9C5] space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#965636] block">
            Fokus & Sikap Sokongan
          </span>
          <p className="text-xs text-[#634832] font-medium leading-relaxed">
            {activeGuide.husbandMindset}
          </p>
        </div>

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
                  className="p-3 rounded-xl bg-[#FFFDFB] border border-[#E2E5DE] flex items-start gap-3 hover:shadow-sm transition-all duration-150"
                >
                  <div className="p-1.5 rounded-lg bg-[#F7EDF0] text-[#8C4A5E] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-[#262422]">{act.title}</h5>
                    <p className="text-[11px] text-[#6E665F] mt-0.5 leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[#F0EAE2]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C4A5E] flex items-center gap-1.5">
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
    </div>
  );
};