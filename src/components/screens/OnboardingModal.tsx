import React, { useState } from 'react';
import {
  Calendar,
  Heart,
  TrendingUp,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { PeriodEntry, UserSettings } from '../../types/cycle';
import { addDays, getTodayISO } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (settings: Partial<UserSettings>, initialPeriod?: PeriodEntry) => void;
  onLoadSampleData: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onComplete,
  onLoadSampleData,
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
      initialPeriod
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#FAF8F5] overflow-y-auto">
      {/* STEP 0: Mockup Screen 1 — Full-page Laman Utama Landing */}
      {step === 0 && (
        <div className="w-full max-w-md min-h-screen bg-[#FAF8F5] flex flex-col justify-between p-6 animate-in fade-in duration-200">
          {/* Top Brand Header */}
          <div className="pt-6 text-center space-y-3">
            {/* Custom Brand Logo */}
            <div className="w-16 h-16 mx-auto rounded-3xl bg-[#FAF0F3] border border-[#E8CCD6] flex items-center justify-center text-[#7A223B] shadow-xs">
              <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M50 20 C35 20, 25 32, 25 45 C25 62, 45 78, 50 82 C55 78, 75 62, 75 45 C75 32, 65 20, 50 20 Z"
                  stroke="#7A223B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="#FAF0F3"
                />
                <circle cx="50" cy="46" r="10" fill="#9E324E" />
                <path d="M38 35 C42 30, 48 30, 50 35" stroke="#9E324E" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#242120]">
                KitaranKasih
              </h1>
              <p className="text-xs sm:text-sm text-[#78716A] mt-1.5 font-medium">
                Saling memahami. Lebih dekat setiap hari.
              </p>
            </div>
          </div>

          {/* Three Feature Highlight Cards (Matched to Mockup Screen 1) */}
          <div className="space-y-2.5 my-6">
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE3DA] flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#FCF3F5] text-[#9E324E] border border-[#E8CCD6] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xs font-serif font-bold text-[#242120]">
                  Kalendar & fasa kitaran
                </h2>
                <p className="text-[11px] text-[#7A726A] mt-0.5 leading-snug">
                  Ketahui fasa semasa dan bersedia lebih awal.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE3DA] flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#965636] border border-[#ECD4C4] flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xs font-serif font-bold text-[#242120]">
                  Graf pola peribadi
                </h2>
                <p className="text-[11px] text-[#7A726A] mt-0.5 leading-snug">
                  Kenali corak simptom, mood dan tenaga.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE3DA] flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#F6F3F9] text-[#6B5282] border border-[#D7CCE3] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xs font-serif font-bold text-[#242120]">
                  Panduan sokongan
                </h2>
                <p className="text-[11px] text-[#7A726A] mt-0.5 leading-snug">
                  Cadangan praktikal untuk suami.
                </p>
              </div>
            </div>
          </div>

          {/* Couple Silhouette Artwork (Matched to Mockup Screen 1) */}
          <div className="w-full h-32 relative rounded-2xl overflow-hidden bg-gradient-to-t from-[#EAD9D3] via-[#F4ECE6] to-[#FAF8F5] flex items-end justify-center mb-4 border border-[#EFE5DD]">
            {/* Sunrise / Warm glow */}
            <div className="absolute top-2 w-28 h-28 rounded-full bg-[#FCE8DC]/70 blur-md pointer-events-none" />
            {/* Mountain / Hills layer */}
            <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 400 100" preserveAspectRatio="none" fill="none">
              <path d="M0 60 Q100 20 200 45 T400 30 L400 100 L0 100 Z" fill="#DFC9C0" opacity="0.6" />
              <path d="M0 70 Q120 40 240 60 T400 50 L400 100 L0 100 Z" fill="#CBB1A7" opacity="0.8" />
            </svg>
            {/* Couple Silhouette vector */}
            <svg className="relative z-10 w-28 h-24" viewBox="0 0 120 100" fill="none">
              {/* Husband Silhouette (Left) */}
              <circle cx="48" cy="32" r="10" fill="#694F45" />
              <path d="M33 50 C33 42, 40 40, 48 40 C56 40, 63 42, 63 50 L63 90 L33 90 Z" fill="#694F45" />
              {/* Wife Silhouette (Right, resting head/close) */}
              <circle cx="70" cy="35" r="9" fill="#78594E" />
              <path d="M57 52 C57 44, 64 42, 70 42 C77 42, 83 45, 83 52 L83 90 L57 90 Z" fill="#78594E" />
              {/* Heart whisper above couple */}
              <path d="M59 18 C57 15, 53 16, 53 19 C53 23, 59 26, 59 26 C59 26, 65 23, 65 19 C65 16, 61 15, 59 18 Z" fill="#9E324E" opacity="0.75" />
            </svg>
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-2.5 pb-4">
            <button
              onClick={() => setStep(1)}
              className="w-full py-3.5 px-6 rounded-full bg-[#7A223B] text-white text-sm font-semibold hover:bg-[#631B30] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <span>Mula Sekarang</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onLoadSampleData}
              className="w-full py-2.5 px-4 rounded-full border border-[#D5C7B8] text-xs text-[#6B5A4D] hover:bg-[#F2ECE4] transition-colors flex items-center justify-center gap-1.5 font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#965636]" />
              <span>Lihat contoh demonstrasi (tanpa rekod peribadi)</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 1-3: Setup Steps Modal Flow */}
      {step > 0 && (
        <div className="w-full max-w-md bg-[#FAF8F5] rounded-3xl border border-[#EAE3DA] shadow-[0_8px_40px_-8px_rgba(122,34,59,0.15),0_4px_16px_-4px_rgba(45,40,36,0.10)] overflow-hidden flex flex-col max-h-[92vh] m-4">
          {/* Header Banner */}
          <div className="bg-[#7A223B] text-white p-5 text-center relative">
            <div className="w-10 h-10 rounded-2xl bg-white/10 mx-auto flex items-center justify-center mb-2">
              <Heart className="w-5 h-5 fill-white text-[#FAF0F3]" />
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
                <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-2">
                  <h3 className="font-serif text-sm font-semibold text-[#242120]">Panggilan Mesra Pasangan</h3>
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
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-xs text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#78716A]">Panggilan Suami</span>
                      <input
                        type="text"
                        value={husbandName}
                        onChange={(e) => setHusbandName(e.target.value)}
                        placeholder="cth. Azlan"
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-xs text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5652] hover:bg-[#F2ECE4] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-xs font-semibold hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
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
                  <h3 className="font-serif text-sm font-semibold text-[#242120]">Maklumat Kitaran Asas</h3>
                  <p className="text-xs text-[#6B645D]">
                    Dengan persetujuan isteri, masukkan tarikh mula haid terakhir yang diketahui untuk membuat anggaran kalendar.
                  </p>

                  <div className="space-y-3 pt-1">
                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-[#4D4742]">Tarikh Mula Haid Terkini</label>
                        <button
                          type="button"
                          onClick={() => setKnowsLastPeriod(!knowsLastPeriod)}
                          className="text-[11px] text-[#7A223B] hover:underline"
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
                          className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-xs text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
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
                        <div className="mt-1 flex items-center bg-[#FAF8F5] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                          <input
                            type="number"
                            min="21"
                            max="45"
                            value={cycleLength}
                            onChange={(e) => setCycleLength(Number(e.target.value))}
                            className="w-full bg-transparent text-xs text-[#242120] focus:outline-hidden font-medium"
                          />
                          <span className="text-[11px] text-[#8A837E]">hari</span>
                        </div>
                        <span className="text-[10px] text-[#8A837E] mt-0.5 block">Purata: 28 hari</span>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4D4742]">Tempoh Aliran</label>
                        <div className="mt-1 flex items-center bg-[#FAF8F5] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                          <input
                            type="number"
                            min="3"
                            max="10"
                            value={periodDuration}
                            onChange={(e) => setPeriodDuration(Number(e.target.value))}
                            className="w-full bg-transparent text-xs text-[#242120] focus:outline-hidden font-medium"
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
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#F2ECE4] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-xs font-semibold hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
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
                  <div className="flex items-center gap-2 text-[#7A223B]">
                    <ShieldCheck className="w-5 h-5" />
                    <h3 className="font-serif text-sm font-semibold text-[#242120]">Privasi Tempatan & Persetujuan</h3>
                  </div>

                  <div className="text-xs text-[#5C5652] space-y-2 leading-relaxed">
                    <p>
                      🔒 <strong>Storan Setempat Pelayar:</strong> Rekod kitaran disimpan dalam storan setempat pelayar pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama mungkin dapat melihat rekod. Memadam data laman boleh menyebabkan rekod hilang.
                    </p>
                    <p>
                      🛡️ <strong>Aliran Paparan Aplikasi:</strong> Dalam antara muka aplikasi, catatan peribadi ditetapkan sebagai rahsia secara lalai dan hanya dipaparkan kepada pasangan jika dipilih untuk dikongsi. Ini adalah kawalan paparan dalam aplikasi sahaja, bukan penyulitan teknikal (encryption) — sesiapa yang membuka profil pelayar yang sama pada peranti ini masih boleh melihat data yang disimpan secara setempat.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#F2ECE4]">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentAcknowledged}
                        onChange={(e) => setConsentAcknowledged(e.target.checked)}
                        className="mt-0.5 rounded text-[#7A223B] focus:ring-[#7A223B]"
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
                    className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#F2ECE4] transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={!consentAcknowledged}
                    onClick={handleFinish}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      consentAcknowledged
                        ? 'bg-[#7A223B] hover:bg-[#631B30] shadow-sm'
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
