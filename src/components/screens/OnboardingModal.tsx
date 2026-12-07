import { ActiveTab } from '../layout/BottomNav';
import React, { useState } from 'react';
import {
  CalendarHeart,
  Heart,
  HeartPulse,
  HandHeart,
  ArrowRight,
  Lock,
  EyeOff,
  Check,
  ChevronRight,
} from 'lucide-react';
import { PeriodEntry, UserSettings } from '../../types/cycle';
import { addDays, getTodayISO } from '../../utils/dateUtils';
import coupleWelcomeImg from '../../assets/couple-welcome.jpg';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (settings: Partial<UserSettings>, initialPeriod?: PeriodEntry, destination?: ActiveTab) => void;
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
  const [wifeName, setWifeName] = useState('Isteri');
  const [husbandName, setHusbandName] = useState('Suami');
  const [lastPeriodStart, setLastPeriodStart] = useState(addDays(getTodayISO(), -14));
  const [knowsLastPeriod, setKnowsLastPeriod] = useState(true);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);
  const [consentAcknowledged, setConsentAcknowledged] = useState(false);
  const [destination, setDestination] = useState<ActiveTab | undefined>(undefined);

  if (!isOpen) return null;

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
        wifeName: wifeName.trim() || 'Isteri',
        husbandName: husbandName.trim() || 'Suami',
        defaultCycleLength: Number(cycleLength) || 28,
        defaultPeriodDuration: Number(periodDuration) || 5,
        hasCompletedOnboarding: true,
      },
      initialPeriod,
      destination
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#EEF1EC]/50 sm:bg-[#EEF1EC] overflow-hidden">
      {/* STEP 0: Welcome landing. Phone: single column, no scroll. Desktop: photo | content. */}
      {step === 0 && (
        <div className="font-ui w-full max-w-md h-[100dvh] sm:h-auto sm:max-h-[92vh] lg:max-w-5xl lg:max-h-none sm:rounded-3xl sm:border sm:border-[#E2E5DE] sm:shadow-[0_16px_48px_-16px_rgba(38,36,34,0.14)] overflow-hidden bg-[#F8F7F4] flex flex-col justify-between px-5 pt-0 pb-[max(1.25rem,env(safe-area-inset-bottom))] gap-4 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_auto_auto] lg:content-center lg:items-center lg:gap-x-12 lg:gap-y-7 lg:p-10">
          {/* Wordmark */}
          <header
            className="tk-rise order-2 lg:order-none relative z-10 -mt-16 sm:-mt-20 lg:mt-0 text-center lg:text-left shrink-0 lg:col-start-1 lg:row-start-1"
            style={{ '--i': 0 } as React.CSSProperties}
          >
            <h1 className="font-brand text-[44px] sm:text-5xl lg:text-7xl leading-[1.05] text-[#8C4A5E] text-balance">
              KitaranKasih
            </h1>
            <p className="font-[family-name:var(--font-heading)] italic text-[17px] sm:text-xl lg:text-2xl text-[#4A4440] mt-1.5 text-balance">
              Saling memahami. Lebih dekat setiap hari.
            </p>
          </header>

          {/* Couple welcome photo */}
          <div
            className="tk-rise order-1 lg:order-none -mx-5 sm:mx-0 w-auto sm:w-full flex-1 min-h-[170px] max-h-[min(50dvh,440px)] sm:max-h-[340px] lg:max-h-none lg:h-[540px] lg:flex-none lg:col-start-2 lg:row-start-1 lg:row-span-3 relative sm:rounded-2xl lg:rounded-3xl overflow-hidden bg-[#EEF1EC]"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            <img
              src={coupleWelcomeImg}
              alt="Pasangan suami isteri saling menyokong"
              width={800}
              height={600}
              className="w-full h-full object-cover object-[center_25%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F8F7F4] via-[#F8F7F4]/70 to-transparent lg:hidden pointer-events-none" />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 sm:rounded-2xl lg:rounded-3xl pointer-events-none hidden lg:block" />
          </div>

          {/* Three highlights: one icon style, one hierarchy */}
          <ul
            className="tk-rise order-3 lg:order-none shrink-0 divide-y divide-[#E2E5DE] border-y border-[#E2E5DE] lg:col-start-1 lg:row-start-2"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            {[
              {
                icon: CalendarHeart,
                title: 'Kalendar Kitaran',
                tab: 'kalender' as ActiveTab,
                text: 'Lihat bagaimana fasa semasa dan jangkaan tarikh haid seterusnya.',
              },
              {
                icon: HeartPulse,
                title: 'Jurnal Mood & Emosi',
                tab: 'catat' as ActiveTab,
                text: 'Pantau perubahan emosi, tenaga dan keadaan fizikal setiap hari.',
              },
              {
                icon: HandHeart,
                title: 'KitaranKasih Sang Suami',
                tab: 'panduan' as ActiveTab,
                text: 'Tips terbaik menyokong sang isteri mengikut fasanya.',
              },
            ].map(({ icon: Icon, title, text, tab }) => (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => {
                    setDestination(tab);
                    setStep(1);
                  }}
                  className="group w-full py-3 lg:py-4 flex items-center gap-3.5 text-left rounded-lg transition-colors hover:bg-[#F7EDF0]/60 focus-visible:bg-[#F7EDF0]/60"
                >
                  <span className="w-10 h-10 rounded-full bg-[#F7EDF0] text-[#8C4A5E] flex items-center justify-center shrink-0">
                    <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[17px] lg:text-xl text-[#262422] leading-tight group-hover:text-[#8C4A5E] transition-colors">
                      {title}
                    </h2>
                    <p className="text-[13px] lg:text-sm text-[#5C5854] mt-0.5 leading-snug">
                      {text}
                    </p>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 shrink-0 text-[#8C4A5E] opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Primary action */}
          <div
            className="tk-rise order-4 lg:order-none shrink-0 lg:col-start-1 lg:row-start-3"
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
        <div className="w-full max-w-md font-ui bg-[#F8F7F4] rounded-3xl border border-[#E2E5DE] shadow-[0_8px_40px_-8px_rgba(122,34,59,0.15),0_4px_16px_-4px_rgba(45,40,36,0.10)] overflow-hidden flex flex-col max-h-[92vh] m-4">
          {/* Header Banner */}
          <div className="bg-[#8C4A5E] text-white p-5 text-center relative">
            <div className="w-10 h-10 rounded-2xl bg-white/10 mx-auto flex items-center justify-center mb-2">
              <Heart className="w-5 h-5 fill-white text-[#F7EDF0]" />
            </div>
            <h2 className="flex items-baseline justify-center gap-2 font-ui text-base font-medium text-[#F7E6EA]">
              <span>Persediaan</span>
              <span className="font-brand text-4xl leading-none text-white">KitaranKasih</span>
            </h2>
            <p className="text-xs text-[#F7E6EA] mt-1">
              Langkah {step} daripada 3
            </p>

            {/* Stepper Dots */}
            <div className="flex justify-center items-center gap-1.5 mt-3" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step} aria-label={`Langkah ${step} daripada 3`}>
              <span className={`w-2 h-2 rounded-full transition-all ${step === 1 ? 'w-6 bg-white' : 'bg-white/40'}`} />
              <span className={`w-2 h-2 rounded-full transition-all ${step === 2 ? 'w-6 bg-white' : 'bg-white/40'}`} />
              <span className={`w-2 h-2 rounded-full transition-all ${step === 3 ? 'w-6 bg-white' : 'bg-white/40'}`} />
            </div>
          </div>

          <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl text-[#262422]">Panggilan Mesra Pasangan</h3>
                  <p className="text-[13px] text-[#5C5652] leading-relaxed">
                    Bagaimana anda dan pasangan ingin disapa dalam aplikasi ini?
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="onb-wife-name" className="text-xs font-medium text-[#5C5652]">Panggilan Isteri</label>
                      <input
                        id="onb-wife-name"
                        type="text"
                        value={wifeName}
                        onChange={(e) => setWifeName(e.target.value)}
                        placeholder="cth. Siti"
                        className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="onb-husband-name" className="text-xs font-medium text-[#5C5652]">Panggilan Suami</label>
                      <input
                        id="onb-husband-name"
                        type="text"
                        value={husbandName}
                        onChange={(e) => setHusbandName(e.target.value)}
                        placeholder="cth. Azlan"
                        className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5652] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Seterusnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-in fade-in">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                  <h3 className="font-serif text-xl text-[#262422]">Maklumat Kitaran Asas</h3>
                  <p className="text-[13px] text-[#5C5652] leading-relaxed">
                    Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar.
                  </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <label htmlFor="onb-last-period" className="text-xs font-medium text-[#4D4742]">Tarikh Mula Haid Terkini</label>
                        <button
                          type="button"
                          onClick={() => setKnowsLastPeriod(!knowsLastPeriod)}
                          className="text-xs text-[#8C4A5E] hover:underline py-1"
                        >
                          {knowsLastPeriod ? 'Tidak pasti tarikh?' : 'Tahu tarikh?'}
                        </button>
                      </div>
                      {knowsLastPeriod ? (
                        <input
                          id="onb-last-period"
                          type="date"
                          value={lastPeriodStart}
                          max={getTodayISO()}
                          onChange={(e) => setLastPeriodStart(e.target.value)}
                          className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
                        />
                      ) : (
                        <p className="mt-1.5 text-[13px] text-[#6B645D] italic bg-[#EEF1EC] p-3 rounded-xl leading-relaxed">
                          Tidak mengapa, anda boleh mulakan rekod baharu apabila kitaran seterusnya bermula.
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="onb-cycle-length" className="block text-xs font-medium text-[#4D4742]">Panjang Kitaran</label>
                        <div className="mt-1.5 flex items-center bg-white border border-[#D3D8CE] rounded-xl px-3.5 py-3 focus-within:border-[#8C4A5E] focus-within:ring-2 focus-within:ring-[#8C4A5E]/20">
                          <input
                            id="onb-cycle-length"
                            type="number"
                            inputMode="numeric"
                            min="21"
                            max="45"
                            value={cycleLength}
                            onChange={(e) => setCycleLength(Number(e.target.value))}
                            className="w-full bg-transparent text-base sm:text-sm text-[#262422] focus:outline-hidden font-medium"
                          />
                          <span className="text-xs text-[#6B645D]">hari</span>
                        </div>
                        <span className="text-xs text-[#6B645D] mt-1 block">Purata: 28 hari</span>
                      </div>

                      <div>
                        <label htmlFor="onb-period-days" className="block text-xs font-medium text-[#4D4742]">Tempoh Aliran</label>
                        <div className="mt-1.5 flex items-center bg-white border border-[#D3D8CE] rounded-xl px-3.5 py-3 focus-within:border-[#8C4A5E] focus-within:ring-2 focus-within:ring-[#8C4A5E]/20">
                          <input
                            id="onb-period-days"
                            type="number"
                            inputMode="numeric"
                            min="3"
                            max="10"
                            value={periodDuration}
                            onChange={(e) => setPeriodDuration(Number(e.target.value))}
                            className="w-full bg-transparent text-base sm:text-sm text-[#262422] focus:outline-hidden font-medium"
                          />
                          <span className="text-xs text-[#6B645D]">hari</span>
                        </div>
                        <span className="text-xs text-[#6B645D] mt-1 block">Purata: 5 hari</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Seterusnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-in fade-in">
                <h3 className="font-serif text-xl text-[#262422]">Privasi Tempatan & Persetujuan</h3>

                <ul className="space-y-3 text-[13px] text-[#4A443F] leading-snug">
                  <li className="flex items-start gap-3">
                    <Lock className="w-[18px] h-[18px] mt-0.5 shrink-0 text-[#8C4A5E]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[#262422]">Disimpan di peranti ini sahaja.</strong>{' '}
                      Sesiapa yang guna pelayar yang sama boleh melihatnya. Jika data pelayar dipadam, rekod hilang.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <EyeOff className="w-[18px] h-[18px] mt-0.5 shrink-0 text-[#8C4A5E]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[#262422]">Catatan peribadi tersembunyi.</strong>{' '}
                      Hanya dikongsi dengan pasangan jika anda pilih. Ini bukan penyulitan.
                    </span>
                  </li>
                </ul>

                <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-xl bg-white border border-[#E2E5DE]">
                  <input
                    type="checkbox"
                    checked={consentAcknowledged}
                    onChange={(e) => setConsentAcknowledged(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-[#8C4A5E]"
                  />
                  <span className="text-[13px] text-[#262422] font-medium leading-snug">
                    Saya faham data disimpan di peranti ini, dan KitaranKasih bukan khidmat perubatan.
                  </span>
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={!consentAcknowledged}
                    onClick={handleFinish}
                    className={`flex-1 py-3 px-4 rounded-xl text-white text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      consentAcknowledged
                        ? 'bg-[#8C4A5E] hover:bg-[#753B4D] shadow-sm'
                        : 'bg-[#BFA5AD] cursor-not-allowed opacity-70'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span className="flex items-baseline gap-1.5">Sedia & Mulakan <span className="font-brand text-xl leading-none">KitaranKasih</span></span>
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
