import React, { useState } from 'react';
import {
  Calendar,
  Heart,
  TrendingUp,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Check,
  ChevronRight,
} from 'lucide-react';
import { PeriodEntry, UserRole, UserSettings } from '../../types/cycle';
import { addDays, getTodayISO } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';
import coupleWelcomeImg from '../../assets/couple-welcome.jpg';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (settings: Partial<UserSettings>, initialPeriod?: PeriodEntry) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onComplete,
}) => {
  // Step 0 = Welcome Landing Page (Mockup Screen 1)
  // Step 1 = Partner Names
  // Step 2 = Cycle Parameters & Last Period
  // Step 3 = Privacy & Local Storage Consent
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  // Form states
  const [role, setRole] = useState<UserRole | null>(null);
  const [wifeName, setWifeName] = useState('Isteri');
  const [husbandName, setHusbandName] = useState('Suami');
  const [lastPeriodStart, setLastPeriodStart] = useState(addDays(getTodayISO(), -14));
  const [knowsLastPeriod, setKnowsLastPeriod] = useState(true);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);
  const [consentAcknowledged, setConsentAcknowledged] = useState(false);

  if (!isOpen) return null;

  const isHusband = role === 'suami';

  const handleFinish = () => {
    let initialPeriod: PeriodEntry | undefined;
    if (knowsLastPeriod && lastPeriodStart) {
      initialPeriod = {
        id: 'initial-period-' + Date.now(),
        startDate: lastPeriodStart,
        endDate: addDays(lastPeriodStart, periodDuration - 1),
        durationDays: periodDuration,
        flowIntensity: 'sederhana',
        isEstimated: false,
        notes: 'Direkodkan semasa persediaan awal.',
      };
    }

    onComplete(
      {
        role: role ?? 'isteri',
        wifeName: wifeName.trim() || 'Isteri',
        husbandName: husbandName.trim() || 'Suami',
        defaultCycleLength: Number(cycleLength) || 28,
        defaultPeriodDuration: Number(periodDuration) || 5,
        hasCompletedOnboarding: true,
      },
      initialPeriod
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#EEF1EC]/50 sm:bg-[#EEF1EC] overflow-hidden">
      {/* STEP 0: Welcome landing. Phone: single column, no scroll. Desktop: photo | content. */}
      {step === 0 && (
        <div className="font-ui w-full max-w-md h-[100dvh] sm:h-auto sm:max-h-[92vh] lg:max-w-5xl lg:max-h-none sm:rounded-3xl sm:border sm:border-[#E2E5DE] sm:shadow-[0_16px_48px_-16px_rgba(38,36,34,0.14)] overflow-hidden bg-[#F8F7F4] flex flex-col justify-between px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] gap-4 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto] lg:content-center lg:items-center lg:gap-x-12 lg:gap-y-7 lg:p-10">
          {/* Wordmark */}
          <header
            className="tk-rise text-center lg:text-left shrink-0 lg:col-start-2 lg:row-start-1"
            style={{ '--i': 0 } as React.CSSProperties}
          >
            <h1 className="font-brand text-[44px] sm:text-5xl lg:text-7xl leading-[1.05] text-[#8C4A5E] text-balance">
              KitaranKasih
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#4A4440] mt-2 font-medium text-balance">
              Saling memahami. Lebih dekat setiap hari.
            </p>
          </header>

          {/* Couple welcome photo */}
          <div
            className="tk-rise w-full flex-1 min-h-[130px] max-h-[min(44dvh,380px)] sm:max-h-[300px] lg:max-h-none lg:h-[540px] lg:flex-none lg:col-start-1 lg:row-start-1 lg:row-span-3 relative rounded-2xl lg:rounded-3xl overflow-hidden bg-[#EEF1EC]"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            <img
              src={coupleWelcomeImg}
              alt="Pasangan suami isteri saling menyokong"
              width={800}
              height={600}
              className="w-full h-full object-cover object-[center_18%]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl lg:rounded-3xl pointer-events-none" />
          </div>

          {/* Three highlights: one icon style, one hierarchy */}
          <ul
            className="tk-rise shrink-0 divide-y divide-[#E2E5DE] border-y border-[#E2E5DE] lg:col-start-2 lg:row-start-2"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            {[
              {
                icon: Calendar,
                title: 'Kalendar Kitaran',
                text: 'Lihat bagaimana fasa semasa dan jangkaan tarikh haid seterusnya.',
              },
              {
                icon: TrendingUp,
                title: 'Jurnal Mood & Emosi',
                text: 'Pantau perubahan emosi, tenaga dan keadaan fizikal setiap hari.',
              },
              {
                icon: BookOpen,
                title: 'KitaranKasih Sang Suami',
                text: 'Tips terbaik menyokong sang isteri mengikut fasanya.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="py-3 lg:py-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F7EDF0] text-[#8C4A5E] flex items-center justify-center shrink-0">
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[17px] lg:text-xl text-[#262422] leading-tight">
                    {title}
                  </h2>
                  <p className="text-[13px] lg:text-sm text-[#5C5854] mt-0.5 leading-snug">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Primary action */}
          <div
            className="tk-rise shrink-0 lg:col-start-2 lg:row-start-3"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            <button
              onClick={() => setStep(1)}
              className="w-full lg:w-auto lg:min-w-64 lg:px-10 py-3.5 px-6 rounded-full bg-[#8C4A5E] text-white text-base font-semibold hover:bg-[#753B4D] active:scale-[0.99] transition-[background-color,transform,box-shadow] duration-200 flex items-center justify-center gap-2 shadow-[0_6px_16px_-6px_rgba(117,59,77,0.45)] hover:shadow-[0_10px_22px_-8px_rgba(117,59,77,0.5)] cursor-pointer"
            >
              <span>Mula Sekarang</span>
              <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 1-3: Setup Steps Modal Flow */}
      {step > 0 && (
        <div className="w-full max-w-md bg-[#F8F7F4] rounded-3xl border border-[#E2E5DE] shadow-[0_8px_40px_-8px_rgba(122,34,59,0.15),0_4px_16px_-4px_rgba(45,40,36,0.10)] overflow-hidden flex flex-col max-h-[92vh] m-4">
          {/* Header Banner */}
          <div className="bg-[#8C4A5E] text-white p-5 text-center relative">
            <div className="w-10 h-10 rounded-2xl bg-white/10 mx-auto flex items-center justify-center mb-2">
              <Heart className="w-5 h-5 fill-white text-[#F7EDF0]" />
            </div>
            <h2 className="text-xl font-serif font-bold tracking-tight">Persediaan KitaranKasih</h2>
            <p className="text-[11px] text-[#F2D7DE] mt-0.5">
              Langkah {step} daripada 3
            </p>

            {/* Stepper Dots */}
            <div className="flex justify-center items-center gap-1.5 mt-3">
              <span className={`w-2 h-2 rounded-full transition-all ${step === 1 ? 'w-6 bg-white' : 'bg-white/40'}`} />
              <span className={`w-2 h-2 rounded-full transition-all ${step === 2 ? 'w-6 bg-white' : 'bg-white/40'}`} />
              <span className={`w-2 h-2 rounded-full transition-all ${step === 3 ? 'w-6 bg-white' : 'bg-white/40'}`} />
            </div>
          </div>

          <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in">
                <fieldset className="space-y-2">
                  <legend className="font-serif text-sm font-semibold text-[#262422] mb-1">
                    Anda menggunakan aplikasi ini sebagai
                  </legend>
                  {([
                    {
                      value: 'suami' as UserRole,
                      title: 'Suami',
                      text: 'Fahami fasa kitaran isteri dan cara menyokongnya dengan bahasa yang tepat.',
                    },
                    {
                      value: 'isteri' as UserRole,
                      title: 'Isteri',
                      text: 'Pantau fasa kitaran, kalendar dan jurnal gejala saya.',
                    },
                  ]).map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition-colors ${
                        role === opt.value
                          ? 'border-[#8C4A5E] bg-[#F7EDF0]'
                          : 'border-[#EBE3D8] bg-white hover:bg-[#F8F7F4]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="kk-role"
                        value={opt.value}
                        checked={role === opt.value}
                        onChange={() => setRole(opt.value)}
                        className="mt-1 text-[#8C4A5E] focus:ring-[#8C4A5E]"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#262422]">{opt.title}</span>
                        <span className="block text-xs text-[#5C5652] leading-snug mt-0.5">{opt.text}</span>
                      </span>
                    </label>
                  ))}
                </fieldset>

                <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-2">
                  <h3 className="font-serif text-sm font-semibold text-[#262422]">Panggilan Mesra Pasangan</h3>
                  <p className="text-xs text-[#5C5652] leading-relaxed">
                    Bagaimana anda dan pasangan ingin disapa dalam aplikasi ini?
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[11px] text-[#78716A]">Panggilan Isteri</span>
                      <input
                        type="text"
                        value={wifeName}
                        onChange={(e) => setWifeName(e.target.value)}
                        placeholder="cth. Siti"
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#78716A]">Panggilan Suami</span>
                      <input
                        type="text"
                        value={husbandName}
                        onChange={(e) => setHusbandName(e.target.value)}
                        placeholder="cth. Azlan"
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5652] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={!role}
                    onClick={() => setStep(2)}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                      role ? 'bg-[#8C4A5E] hover:bg-[#753B4D]' : 'bg-[#BFA5AD] cursor-not-allowed opacity-70'
                    }`}
                  >
                    <span>Seterusnya: Tetapan Kitaran</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-in fade-in">
                <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-3">
                  <h3 className="font-serif text-sm font-semibold text-[#262422]">Maklumat Kitaran Asas</h3>
                  <p className="text-xs text-[#6B645D]">
                    {isHusband
                      ? 'Masukkan tarikh mula haid terakhir isteri. Jika tidak pasti, tanya terus kepadanya — ia juga cara yang baik untuk mula berbual tentang kitarannya.'
                      : 'Masukkan tarikh mula haid terakhir anda untuk membuat anggaran kalendar.'}
                  </p>

                  <div className="space-y-3 pt-1">
                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-[#4D4742]">
                          {isHusband ? 'Tarikh Mula Haid Terakhir Isteri' : 'Tarikh Mula Haid Terkini'}
                        </label>
                        <button
                          type="button"
                          onClick={() => setKnowsLastPeriod(!knowsLastPeriod)}
                          className="text-[11px] text-[#8C4A5E] hover:underline"
                        >
                          {knowsLastPeriod ? 'Tidak pasti tarikh?' : 'Tahu tarikh?'}
                        </button>
                      </div>
                      {knowsLastPeriod ? (
                        <input
                          type="date"
                          value={lastPeriodStart}
                          max={getTodayISO()}
                          onChange={(e) => setLastPeriodStart(e.target.value)}
                          className="w-full mt-1.5 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
                        />
                      ) : (
                        <p className="mt-1 text-xs text-[#8A837E] italic bg-[#F7F4EF] p-2 rounded-lg">
                          Tidak mengapa, anda boleh mulakan rekod baharu apabila kitaran seterusnya bermula.
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-xs font-medium text-[#4D4742]">Panjang Kitaran</label>
                        <div className="mt-1 flex items-center bg-[#F8F7F4] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                          <input
                            type="number"
                            min="21"
                            max="45"
                            value={cycleLength}
                            onChange={(e) => setCycleLength(Number(e.target.value))}
                            className="w-full bg-transparent text-xs text-[#262422] focus:outline-hidden font-medium"
                          />
                          <span className="text-[11px] text-[#8A837E]">hari</span>
                        </div>
                        <span className="text-[10px] text-[#8A837E] mt-0.5 block">Purata: 28 hari</span>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4D4742]">Tempoh Aliran</label>
                        <div className="mt-1 flex items-center bg-[#F8F7F4] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                          <input
                            type="number"
                            min="3"
                            max="10"
                            value={periodDuration}
                            onChange={(e) => setPeriodDuration(Number(e.target.value))}
                            className="w-full bg-transparent text-xs text-[#262422] focus:outline-hidden font-medium"
                          />
                          <span className="text-[11px] text-[#8A837E]">hari</span>
                        </div>
                        <span className="text-[10px] text-[#8A837E] mt-0.5 block">Purata: 5 hari</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#8C4A5E] text-white text-xs font-semibold hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Seterusnya: Privasi & Kebenaran</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-in fade-in">
                <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-3">
                  <div className="flex items-center gap-2 text-[#8C4A5E]">
                    <ShieldCheck className="w-5 h-5" />
                    <h3 className="font-serif text-sm font-semibold text-[#262422]">Privasi Tempatan & Persetujuan</h3>
                  </div>

                  <div className="text-xs text-[#5C5652] space-y-2 leading-relaxed">
                    <p>
                      🔒 <strong>Storan Setempat Pelayar:</strong> Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama mungkin dapat melihat rekod. Memadam data laman boleh menyebabkan rekod hilang.
                    </p>
                    <p>
                      🛡️ <strong>Tiada perkongsian antara telefon:</strong> Data anda tidak dihantar ke mana-mana pelayan dan tidak dikongsi dengan pasangan melalui aplikasi ini. Data ini tidak disulitkan (encryption) — sesiapa yang membuka profil pelayar yang sama pada peranti ini masih boleh melihatnya.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EEF1EC]">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentAcknowledged}
                        onChange={(e) => setConsentAcknowledged(e.target.checked)}
                        className="mt-0.5 rounded text-[#8C4A5E] focus:ring-[#8C4A5E]"
                      />
                      <span className="text-xs text-[#423D39] font-medium leading-snug">
                        Saya faham bahawa data disimpan secara setempat dan KitaranKasih adalah panduan empati peribadi, bukan khidmat perubatan klinikal.
                      </span>
                    </label>
                  </div>
                </div>

                <DisclaimerBox compact showTechnicalPrivacy />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={!consentAcknowledged}
                    onClick={handleFinish}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      consentAcknowledged
                        ? 'bg-[#8C4A5E] hover:bg-[#753B4D] shadow-sm'
                        : 'bg-[#BFA5AD] cursor-not-allowed opacity-70'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>Sedia & Mulakan KitaranKasih</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
