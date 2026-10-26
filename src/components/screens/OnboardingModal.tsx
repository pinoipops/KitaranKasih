import React, { useState } from 'react';
import { Heart, Lock, ShieldCheck, Sparkles, Check, ArrowRight } from 'lucide-react';
import { UserSettings, PeriodEntry } from '../../types/cycle';
import { getTodayISO, addDays } from '../../utils/dateUtils';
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
  const [step, setStep] = useState<1 | 2 | 3>(1);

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242120]/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FAF8F5] rounded-3xl border border-[#EAE3DA] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Banner */}
        <div className="bg-[#7A223B] text-white p-6 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 -mr-6 -mt-6 w-28 h-28 rounded-full bg-white/5 pointer-events-none" />
          <div className="w-12 h-12 rounded-2xl bg-white/10 mx-auto flex items-center justify-center mb-3">
            <Heart className="w-6 h-6 fill-white text-[#FAF0F3]" />
          </div>
          <h2 className="text-2xl font-serif font-bold tracking-tight">Selamat Datang ke Teman Kitaran</h2>
          <p className="text-xs text-[#F2D7DE] mt-1 max-w-xs mx-auto">
            Sokongan empati dan kefahaman kitaran haid untuk keharmonian pasangan.
          </p>

          {/* Stepper Dots */}
          <div className="flex justify-center items-center gap-1.5 mt-4">
            <span className={`w-2 h-2 rounded-full transition-all ${step === 1 ? 'w-6 bg-white' : 'bg-white/40'}`} />
            <span className={`w-2 h-2 rounded-full transition-all ${step === 2 ? 'w-6 bg-white' : 'bg-white/40'}`} />
            <span className={`w-2 h-2 rounded-full transition-all ${step === 3 ? 'w-6 bg-white' : 'bg-white/40'}`} />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-2">
                <h3 className="font-serif text-base font-semibold text-[#242120]">Fokus & Matlamat Aplikasi</h3>
                <p className="text-xs text-[#5C5652] leading-relaxed">
                  Teman Kitaran membantu suami memahami fasa perubahan fizikal dan emosi isteri sepanjang bulan, agar dapat memberi sokongan yang tepat pada masanya.
                </p>
                <div className="pt-1 text-xs text-[#8A6348] bg-[#FAF3EE] p-2.5 rounded-xl border border-[#EAD6C5]">
                  💡 <strong>Peringatan Penting:</strong> Gejala dan corak kitaran berbeza bagi setiap individu. Aplikasi ini adalah alat kesedaran peribadi, bukan kalkulator kesuburan atau diagnosis perubatan.
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-medium text-[#4D4742]">Nama / Panggilan Mesra</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[11px] text-[#78716A]">Panggilan Isteri</span>
                    <input
                      type="text"
                      value={wifeName}
                      onChange={(e) => setWifeName(e.target.value)}
                      placeholder="cth. Siti"
                      className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#78716A]">Panggilan Suami</span>
                    <input
                      type="text"
                      value={husbandName}
                      onChange={(e) => setHusbandName(e.target.value)}
                      placeholder="cth. Azlan"
                      className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-sm font-medium hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Seterusnya: Tetapan Kitaran</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onLoadSampleData}
                  className="w-full py-2 px-3 rounded-xl border border-[#D5C7B8] text-xs text-[#6B5A4D] hover:bg-[#F2ECE4] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#965636]" />
                  <span>Cuba Terus dengan Data Contoh (Pilihan Cepat)</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="bg-white p-4 rounded-2xl border border-[#EBE3D8] space-y-3">
                <h3 className="font-serif text-base font-semibold text-[#242120]">Maklumat Kitaran Asas</h3>
                <p className="text-xs text-[#6B645D]">
                  Masukkan maklumat asas untuk membantu memulakan anggaran kalendar. Anda boleh mengemaskininya pada bila-bila masa.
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
                        className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
                      />
                    ) : (
                      <p className="mt-1 text-xs text-[#8A837E] italic bg-[#F7F4EF] p-2 rounded-lg">
                        Tidak mengapa, anda boleh mulakan rekod baharu apabila kitaran seterusnya bermula di skrin Kalender.
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-medium text-[#4D4742]">Panjang Kitaran Lazim</label>
                      <div className="mt-1 flex items-center gap-1 bg-[#FAF8F5] border border-[#DDD5CB] rounded-xl px-3 py-2">
                        <input
                          type="number"
                          min="21"
                          max="45"
                          value={cycleLength}
                          onChange={(e) => setCycleLength(Number(e.target.value))}
                          className="w-full bg-transparent text-sm text-[#242120] focus:outline-hidden"
                        />
                        <span className="text-xs text-[#8A837E]">hari</span>
                      </div>
                      <span className="text-[10px] text-[#8A837E] mt-0.5 block">Purata lazim: 28 hari</span>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#4D4742]">Tempoh Aliran Haid</label>
                      <div className="mt-1 flex items-center gap-1 bg-[#FAF8F5] border border-[#DDD5CB] rounded-xl px-3 py-2">
                        <input
                          type="number"
                          min="3"
                          max="10"
                          value={periodDuration}
                          onChange={(e) => setPeriodDuration(Number(e.target.value))}
                          className="w-full bg-transparent text-sm text-[#242120] focus:outline-hidden"
                        />
                        <span className="text-xs text-[#8A837E]">hari</span>
                      </div>
                      <span className="text-[10px] text-[#8A837E] mt-0.5 block">Purata lazim: 5 hari</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5652] hover:bg-[#F2ECE4] transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-sm font-medium hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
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
                  <h3 className="font-serif text-base font-semibold text-[#242120]">Privasi Tempatan & Persetujuan</h3>
                </div>

                <div className="text-xs text-[#5C5652] space-y-2 leading-relaxed">
                  <p>
                    🔒 <strong>Storan Peranti Tempatan Sahaja:</strong> Semua data anda disimpan hanya di dalam pelayar peranti ini (localStorage). Tiada data peribadi yang dihantar ke mana-mana pelayan luaran, awan, atau pihak ketiga.
                  </p>
                  <p>
                    🛡️ <strong>Privasi Pasangan:</strong> Catatan peribadi isteri dan suami adalah <em>sulit secara lalai (private by default)</em>. Catatan hanya boleh dilihat oleh pasangan jika individu yang menulis memberikan kebenaran jelas.
                  </p>
                  <p>
                    ⚠️ <strong>Makluman:</strong> Memandangkan ini prototaip pada pelayar tempatan tanpa akaun pelayan disulitkan, sesiapa yang membuka peranti ini boleh membaca data jika tidak dikawal.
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
                      Saya faham bahawa data disimpan secara setempat di peranti ini dan Teman Kitaran adalah panduan empati peribadi, bukan khidmat perubatan klinikal.
                    </span>
                  </label>
                </div>
              </div>

              <DisclaimerBox compact />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5652] hover:bg-[#F2ECE4] transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  disabled={!consentAcknowledged}
                  onClick={handleFinish}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-white text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
                    consentAcknowledged
                      ? 'bg-[#7A223B] hover:bg-[#631B30] shadow-sm'
                      : 'bg-[#BFA5AD] cursor-not-allowed opacity-70'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>Sedia & Mulakan Teman Kitaran</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
