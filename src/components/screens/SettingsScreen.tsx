import React, { useRef, useState } from 'react';
import { CalendarPlus, Check, ChevronLeft, Download, HardDrive, Save, Trash2, Upload } from 'lucide-react';
import { UserSettings } from '../../types/cycle';
import { importDataFromJSON } from '../../utils/storage';
import { downloadBackup } from '../../utils/backup';
import { downloadDailyReminder } from '../../utils/reminderIcs';
import { getTodayISO } from '../../utils/dateUtils';
import { Modal } from '../common/Modal';

interface SettingsScreenProps {
  settings: UserSettings;
  isSampleData: boolean;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onLoadSampleData: () => void;
  onClearSampleData: () => void;
  onClearAllData: () => void;
  onBack: () => void;
}

const fieldClass =
  'w-full mt-1.5 px-3.5 py-3 bg-[#F8F7F4] rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20';

const outlineBtn =
  'min-h-11 px-3 rounded-xl border border-[#D3D8CE] text-[13px] font-medium text-[#4A443F] hover:bg-[#F8F7F4] transition-colors flex items-center justify-center gap-2';

interface ToggleRowProps {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ id, label, hint, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
    <div>
      <span id={id} className="text-sm font-medium text-[#262422] block">
        {label}
      </span>
      <span className="text-xs text-[#5C564F] block mt-0.5 leading-snug">{hint}</span>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={id}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 w-12 h-7 rounded-full transition-colors ${
        checked ? 'bg-[#8C4A5E]' : 'bg-[#C9C1B7]'
      }`}
    >
      <span
        className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </button>
  </div>
);

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  isSampleData,
  onUpdateSettings,
  onLoadSampleData,
  onClearSampleData,
  onClearAllData,
  onBack,
}) => {
  const [wifeName, setWifeName] = useState(settings.wifeName || 'Pasangan A');
  const [husbandName, setHusbandName] = useState(settings.husbandName || 'Pasangan B');
  const [cycleLength, setCycleLength] = useState(settings.defaultCycleLength || 28);
  const [periodDuration, setPeriodDuration] = useState(settings.defaultPeriodDuration || 5);
  const [lutealLength, setLutealLength] = useState(settings.estimatedLutealLength || 14);
  const [partnerConsent, setPartnerConsent] = useState(settings.partnerSharingConsent || false);
  const [remindersEnabled, setRemindersEnabled] = useState(settings.remindersEnabled ?? true);

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isSampleConfirmOpen, setIsSampleConfirmOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      wifeName: wifeName.trim() || 'Pasangan A',
      husbandName: husbandName.trim() || 'Pasangan B',
      defaultCycleLength: Number(cycleLength),
      defaultPeriodDuration: Number(periodDuration),
      estimatedLutealLength: Number(lutealLength),
      partnerSharingConsent: partnerConsent,
      remindersEnabled,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleExportJSON = () => {
    downloadBackup(getTodayISO());
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = importDataFromJSON(content);
      if (res.success) {
        window.location.reload();
      } else {
        setImportError('Ralat semasa import fail: ' + res.error);
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    onClearAllData();
    window.location.reload();
  };

  const numberFields: Array<{
    id: string;
    label: string;
    min: number;
    max: number;
    value: number;
    set: (n: number) => void;
  }> = [
    { id: 'st-cycle', label: 'Panjang kitaran', min: 20, max: 50, value: cycleLength, set: setCycleLength },
    { id: 'st-period', label: 'Tempoh haid', min: 2, max: 14, value: periodDuration, set: setPeriodDuration },
    { id: 'st-luteal', label: 'Fasa luteal', min: 10, max: 18, value: lutealLength, set: setLutealLength },
  ];

  return (
    <div className="space-y-5 pb-4 px-4 pt-3">
      <button
        type="button"
        onClick={onBack}
        className="lg:hidden inline-flex items-center gap-1 min-h-10 text-[13px] text-[#5C564F] hover:text-[#262422] pr-3 -ml-1 pl-1 rounded-lg hover:bg-[#EEF1EC] transition-colors"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span>Kembali</span>
      </button>

      <form onSubmit={handleSaveSettings} className="space-y-5">
        <section className="tk-card-elevated p-5 bg-white" aria-labelledby="st-title">
          <h2 id="st-title" className="text-2xl font-serif text-[#262422] leading-tight lg:sr-only">
            Tetapan &amp; Privasi
          </h2>
          <p className="text-[13px] text-[#5C564F] mt-1.5 leading-relaxed">
            Tekan Simpan selepas mengubah mana-mana tetapan di bawah.
          </p>

          <div className="mt-5 pt-5 border-t border-[#EEF1EC] grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="st-wife" className="block text-xs font-medium text-[#4D4742]">
                Panggilan isteri
              </label>
              <input
                id="st-wife"
                type="text"
                maxLength={60}
                value={wifeName}
                onChange={(e) => setWifeName(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="st-husband" className="block text-xs font-medium text-[#4D4742]">
                Panggilan suami
              </label>
              <input
                id="st-husband"
                type="text"
                maxLength={60}
                value={husbandName}
                onChange={(e) => setHusbandName(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>
        </section>

        <section className="tk-card p-5 bg-white" aria-labelledby="st-cycle-title">
          <h3 id="st-cycle-title" className="font-serif text-xl leading-tight text-[#262422]">
            Tetapan kitaran
          </h3>
          <p className="text-xs text-[#5C564F] mt-1 leading-relaxed">
            Digunakan sebagai asas sehingga 3 kitaran lengkap direkodkan.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-4">
            {numberFields.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-xs font-medium text-[#4D4742]">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  type="number"
                  inputMode="numeric"
                  min={f.min}
                  max={f.max}
                  value={f.value}
                  onChange={(e) => f.set(Number(e.target.value))}
                  className={fieldClass}
                />
                <span className="text-xs text-[#5C564F] mt-1 block">hari</span>
              </div>
            ))}
          </div>
        </section>

        <section className="tk-card p-5 bg-white" aria-labelledby="st-privacy-title">
          <h3 id="st-privacy-title" className="font-serif text-xl leading-tight text-[#262422] mb-4">
            Privasi &amp; perkongsian
          </h3>
          <div className="divide-y divide-[#EEF1EC]">
            <ToggleRow
              id="st-consent"
              label="Kebenaran perkongsian catatan"
              hint="Hanya nota bertanda “Dikongsi” boleh dibaca pasangan."
              checked={partnerConsent}
              onChange={setPartnerConsent}
            />
            <ToggleRow
              id="st-reminder"
              label="Peringatan lembut harian"
              hint="Tip empati untuk pasangan di skrin utama."
              checked={remindersEnabled}
              onChange={setRemindersEnabled}
            />
          </div>
          <button
            type="button"
            onClick={() => downloadDailyReminder(getTodayISO())}
            className={`${outlineBtn} w-full mt-4`}
          >
            <CalendarPlus className="w-4 h-4 text-[#8C4A5E]" aria-hidden="true" />
            <span>Tambah peringatan harian ke kalendar telefon</span>
          </button>
          <p className="text-xs text-[#5C564F] mt-2 leading-snug">
            Memuat turun fail .ics (8 pagi setiap hari). Buka fail itu untuk menambahkannya ke kalendar telefon anda.
          </p>
        </section>

        <button
          type="submit"
          className="w-full min-h-12 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-2"
        >
          {savedSuccess ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Disimpan</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Tetapan</span>
            </>
          )}
        </button>
        <span className="sr-only" aria-live="polite">
          {savedSuccess ? 'Tetapan telah disimpan' : ''}
        </span>
      </form>

      <section className="tk-card p-5 space-y-5 bg-white" aria-labelledby="st-data-title">
        <div>
          <h3 id="st-data-title" className="font-serif text-xl leading-tight text-[#262422]">
            Data anda
          </h3>
          <p className="flex items-start gap-2 text-[13px] text-[#4A443F] leading-relaxed mt-2">
            <HardDrive className="w-4 h-4 mt-0.5 shrink-0 text-[#6B645D]" aria-hidden="true" />
            <span>
              Semua data disimpan dalam pelayar peranti ini sahaja. Tiada pelayan, penjejak atau awan. Eksport salinan JSON sekali-sekala sebagai sandaran.
            </span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-2">
          <button type="button" onClick={handleExportJSON} className={outlineBtn}>
            <Download className="w-4 h-4 text-[#8C4A5E]" aria-hidden="true" />
            <span>Eksport Data (JSON)</span>
          </button>
          <button type="button" onClick={handleImportClick} className={outlineBtn}>
            <Upload className="w-4 h-4 text-[#4A6B5B]" aria-hidden="true" />
            <span>Import Fail JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Pilih fail JSON untuk diimport"
          />
          {importError && (
            <p role="alert" className="text-[13px] text-[#A8324E] sm:col-span-2">
              {importError}
            </p>
          )}
        </div>

        <div className="pt-5 border-t border-[#EEF1EC] flex items-center justify-between gap-4">
          <div>
            <span className="text-sm font-medium text-[#262422] block">Data contoh</span>
            <span className="text-xs text-[#5C564F] block mt-0.5 leading-snug">
              Muatkan 3 kitaran contoh untuk cuba graf dan ringkasan.
            </span>
          </div>
          {isSampleData ? (
            <button
              type="button"
              onClick={onClearSampleData}
              className="shrink-0 min-h-10 px-3.5 rounded-xl border border-[#E3C7D0] text-[13px] font-medium text-[#94314C] hover:bg-[#F7EDF0] transition-colors"
            >
              Padam Contoh
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsSampleConfirmOpen(true)}
              className="shrink-0 min-h-10 px-3.5 rounded-xl bg-[#F7EDF0] text-[13px] font-medium text-[#8C4A5E] border border-[#E3C7D0] hover:bg-[#F5E1E8] transition-colors"
            >
              Muat Contoh
            </button>
          )}
        </div>

        <div className="pt-5 border-t border-[#EEF1EC]">
          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="w-full min-h-11 px-3 rounded-xl border border-[#F0CCD4] text-[13px] text-[#A8324E] hover:bg-[#F7EDF0] transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Padam Semua Data</span>
          </button>
          <p className="text-xs text-[#5C564F] mt-2 text-center">
            Memadam semua rekod dan tetapan di peranti ini.
          </p>
        </div>
      </section>

      <Modal
        isOpen={isSampleConfirmOpen}
        onClose={() => setIsSampleConfirmOpen(false)}
        title="Muat data contoh?"
        subtitle="Data sedia ada akan diganti."
      >
        <p className="text-sm text-[#4A443F] leading-relaxed mb-4">
          Rekod, catatan dan tetapan anda sekarang akan diganti dengan data contoh. Eksport dahulu jika anda mahu menyimpannya.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsSampleConfirmOpen(false)}
            className="flex-1 py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSampleConfirmOpen(false);
              onLoadSampleData();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors"
          >
            Muat Contoh
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        title="Padam semua data?"
        subtitle="Tindakan ini tidak boleh diundur."
      >
        <p className="text-sm text-[#4A443F] leading-relaxed mb-4">
          Semua rekod kitaran, catatan harian dan tetapan KitaranKasih pada peranti ini akan dipadam sepenuhnya. Eksport dahulu jika anda mahu menyimpan salinan.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(false)}
            className="flex-1 py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmReset}
            className="flex-1 py-3 px-4 rounded-xl bg-[#A8324E] text-white text-sm font-semibold hover:bg-[#8C1F3A] transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Padam</span>
          </button>
        </div>
      </Modal>
    </div>
  );
};
