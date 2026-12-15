import React, { useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  Download,
  HardDrive,
  Heart,
  Save,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import { UserRole, UserSettings } from '../../types/cycle';
import { resolveRole } from '../../utils/navigation';
import { exportDataAsJSON, importDataFromJSON } from '../../utils/storage';
import { Modal } from '../common/Modal';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface SettingsScreenProps {
  settings: UserSettings;
  isSampleData: boolean;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onLoadSampleData: () => void;
  onClearSampleData: () => void;
  onClearAllData: () => void;
  onBack: () => void;
}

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
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const currentRole = resolveRole(settings.role);
  const [remindersEnabled, setRemindersEnabled] = useState(settings.remindersEnabled ?? true);

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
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
      remindersEnabled,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleExportJSON = () => {
    const jsonStr = exportDataAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kitarankasih-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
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

  const handleResetConfirm = () => {
    setIsResetConfirmOpen(true);
  };

  const handleConfirmReset = () => {
    onClearAllData();
    window.location.reload();
  };

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-[#5C5650] hover:text-[#262422] py-1 px-2 rounded-lg hover:bg-[#EEF1EC] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <h2 className="text-sm font-serif font-bold text-[#262422]">
          Tetapan & Privasi
        </h2>

        <div className="w-12" />
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-4">
        <div className="tk-card p-4 space-y-3 bg-white">
          <h3 className="font-serif text-sm font-semibold text-[#262422] flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#8C4A5E]" />
            <span>Nama panggilan</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-[#7A726A]">Nama / panggilan isteri</label>
              <input
                type="text"
                value={wifeName}
                onChange={(e) => setWifeName(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#7A726A]">Nama / panggilan suami</label>
              <input
                type="text"
                value={husbandName}
                onChange={(e) => setHusbandName(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
              />
            </div>
          </div>
        </div>

        <div className="tk-card p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-sm font-semibold text-[#262422]">
              Andaian Parameter Kitaran
            </h3>
            <span className="text-[11px] text-[#7A726A]">Boleh diubah</span>
          </div>
          <p className="text-[11px] text-[#7A726A] leading-relaxed">
            Digunakan sebagai unjuran awal sehingga sekurang-kurangnya 3 kitaran lengkap direkodkan.
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div>
              <label className="block text-[10px] text-[#7A726A]">Panjang Kitaran</label>
              <div className="mt-1 flex items-center bg-[#F8F7F4] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                <input
                  type="number"
                  min="20"
                  max="50"
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="w-full bg-transparent text-xs text-[#262422] focus:outline-hidden font-medium"
                />
                <span className="text-[10px] text-[#8C847D]">hari</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-[#7A726A]">Tempoh Haid</label>
              <div className="mt-1 flex items-center bg-[#F8F7F4] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                <input
                  type="number"
                  min="2"
                  max="14"
                  value={periodDuration}
                  onChange={(e) => setPeriodDuration(Number(e.target.value))}
                  className="w-full bg-transparent text-xs text-[#262422] focus:outline-hidden font-medium"
                />
                <span className="text-[10px] text-[#8C847D]">hari</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-[#7A726A]">Fasa Luteal</label>
              <div className="mt-1 flex items-center bg-[#F8F7F4] border border-[#DDD5CB] rounded-xl px-2.5 py-1.5">
                <input
                  type="number"
                  min="10"
                  max="18"
                  value={lutealLength}
                  onChange={(e) => setLutealLength(Number(e.target.value))}
                  className="w-full bg-transparent text-xs text-[#262422] focus:outline-hidden font-medium"
                />
                <span className="text-[10px] text-[#8C847D]">hari</span>
              </div>
            </div>
          </div>
        </div>

        <div className="tk-card p-4 space-y-3 bg-white">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#8C4A5E]" />
            <h3 className="font-serif text-sm font-semibold text-[#262422]">
              Peranan & Privasi
            </h3>
          </div>

          <div className="p-2.5 rounded-xl bg-[#F8F7F4] border border-[#E2E5DE] space-y-2">
            <div>
              <span className="text-xs font-medium text-[#262422] block">Peranan anda</span>
              <span className="text-[10px] text-[#7A726A]">
                Menentukan skrin yang dipaparkan. Data kitaran tidak dipadam apabila peranan ditukar.
              </span>
            </div>
            <div className="flex bg-[#EEF1EC] p-1 rounded-xl text-xs font-medium" role="group" aria-label="Peranan">
              {(['suami', 'isteri'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={currentRole === r}
                  onClick={() => (r === currentRole ? setPendingRole(null) : setPendingRole(r))}
                  className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                    currentRole === r
                      ? 'bg-white text-[#8C4A5E] shadow-xs font-semibold'
                      : 'text-[#696159] hover:text-[#262422]'
                  }`}
                >
                  {r === 'suami' ? 'Suami' : 'Isteri'}
                </button>
              ))}
            </div>
            {pendingRole && (
              <div className="p-2 rounded-lg bg-white border border-[#E3C7D0] space-y-2">
                <p className="text-[11px] text-[#423D39]">
                  Tukar peranan kepada <strong>{pendingRole === 'suami' ? 'Suami' : 'Isteri'}</strong>?
                  Skrin dan menu akan berubah.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateSettings({ role: pendingRole });
                      setPendingRole(null);
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-[#8C4A5E] text-white text-[11px] font-semibold hover:bg-[#753B4D]"
                  >
                    Ya, tukar
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingRole(null)}
                    className="py-1.5 px-3 rounded-lg border border-[#D5C7B8] text-[11px] text-[#5C5652] hover:bg-[#EEF1EC]"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8F7F4] border border-[#E2E5DE]">
            <div>
              <span className="text-xs font-medium text-[#262422] block">
                Peringatan sebelum haid
              </span>
              <span className="text-[10px] text-[#7A726A]">
                {currentRole === 'suami'
                  ? 'Peringatan di skrin Perjalanan kira-kira 2 hari sebelum haid dijangka'
                  : 'Peringatan hanya dipaparkan dalam mod suami, kira-kira 2 hari sebelum haid dijangka'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={remindersEnabled}
              onChange={(e) => setRemindersEnabled(e.target.checked)}
              className="rounded text-[#8C4A5E] focus:ring-[#8C4A5E] w-4 h-4"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-xl bg-[#8C4A5E] text-white text-xs font-medium hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5 shadow-xs"
        >
          {savedSuccess ? (
            <>
              <Check className="w-4 h-4 text-[#8CD1A6]" />
              <span>Tetapan Berjaya Disimpan!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Tetapan</span>
            </>
          )}
        </button>
      </form>

      <div className="tk-card p-4 space-y-2 bg-[#FFFDFB]">
        <div className="flex items-start gap-2">
          <HardDrive className="w-4 h-4 text-[#80776F] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-semibold text-[#262422]">
              Penzahiran Storan Tempatan (Web Storage)
            </h4>
            <p className="text-[11px] text-[#696159] leading-relaxed mt-0.5">
              Semua maklumat disimpan di dalam pelayar peranti ini melalui Web Storage (localStorage). Tiada pelayan luaran, analitik penjejak, atau pangkalan data awan digunakan. Sila eksport salinan JSON secara berkala untuk sandaran peribadi.
            </p>
          </div>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-white">
        <h3 className="font-serif text-sm font-semibold text-[#262422]">
          Pengurusan Data Peribadi
        </h3>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExportJSON}
            className="p-2.5 rounded-xl border border-[#DDD5CB] text-xs text-[#4A443F] hover:bg-[#F8F7F4] transition-colors flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[#8C4A5E]" />
            <span>Eksport Data (JSON)</span>
          </button>

          <button
            type="button"
            onClick={handleImportClick}
            className="p-2.5 rounded-xl border border-[#DDD5CB] text-xs text-[#4A443F] hover:bg-[#F8F7F4] transition-colors flex items-center justify-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-[#4A6B5B]" />
            <span>Muat Naik Fail JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
          {importError && (
            <p className="text-xs text-red-600 mt-1 col-span-2">{importError}</p>
          )}
        </div>

        <div className="pt-2 border-t border-[#F0EAE2] space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-[#262422] block">
                Data Contoh Ilustrasi
              </span>
              <span className="text-[10px] text-[#7A726A]">
                Muat 3 kitaran lengkap bagi tujuan penilaian fungsi & graf
              </span>
            </div>
            {isSampleData ? (
              <button
                type="button"
                onClick={onClearSampleData}
                className="text-xs px-2.5 py-1 rounded-lg border border-[#E3C7D0] text-[#9E324E] hover:bg-[#F7EDF0] transition-colors"
              >
                Padam Contoh
              </button>
            ) : (
              <button
                type="button"
                onClick={onLoadSampleData}
                className="text-xs px-2.5 py-1 rounded-lg bg-[#F7EDF0] text-[#8C4A5E] border border-[#E3C7D0] hover:bg-[#F5E1E8] font-medium transition-colors"
              >
                Muat Data Contoh
              </button>
            )}
          </div>
        </div>

        <div className="pt-2 border-t border-[#F0EAE2]">
          <button
            type="button"
            onClick={handleResetConfirm}
            className="w-full py-2.5 px-3 rounded-xl border border-[#F0CCD4] text-xs text-[#A8324E] hover:bg-[#F7EDF0] transition-colors flex items-center justify-center gap-1.5 font-medium"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Padam semua data dalam peranti ini</span>
          </button>
        </div>
      </div>

      <DisclaimerBox />

      <Modal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        title="Padam Semua Data"
        subtitle="Tindakan ini tidak boleh diundur."
      >
        <p className="text-xs text-[#5C5650] leading-relaxed mb-4">
          AMARAN: Semua rekod kitaran, catatan harian, dan tetapan KitaranKasih pada peranti ini akan dipadamkan sepenuhnya.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(false)}
            className="flex-1 py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmReset}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#A8324E] text-white text-xs font-medium hover:bg-[#8C1F3A] transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Padam Semua Data</span>
          </button>
        </div>
      </Modal>
    </div>
  );
};