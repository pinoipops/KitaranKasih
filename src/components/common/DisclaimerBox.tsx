import React from 'react';
import { Info, Shield } from 'lucide-react';

interface DisclaimerBoxProps {
  compact?: boolean;
  className?: string;
  showTechnicalPrivacy?: boolean;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({
  compact = false,
  className = '',
  showTechnicalPrivacy = false,
}) => {
  if (compact) {
    return (
      // className applies to the outer wrapper (space-y-2.5); for spacing on the pill itself
      // pass a wrapper className — this is intentional post-audit API behaviour.
      <div className={`space-y-2.5 ${className}`}>
        <div className="flex items-start gap-2 py-2 px-3 rounded-lg bg-[#FEFCFA] border border-[#F0E6DC] text-xs text-[#7A4B2A]">
          <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#965636]" />
          <span>Anggaran kitaran & panduan empati — bukan nasihat atau diagnosis perubatan.</span>
        </div>

        {showTechnicalPrivacy && (
          <div className="p-3 rounded-2xl bg-[#F7F4EF] border border-[#E5DDD2] text-[11px] text-[#5C554E] leading-relaxed space-y-2 shadow-sm">
            <div className="flex items-center gap-1.5 font-semibold text-[#3D3732]">
              <Shield className="w-3.5 h-3.5 text-[#8C4A5E]" />
              <span>Nota Teknikal Privasi & Had Laluan Ujian Rangkaian</span>
            </div>
            <p>
              Ujian yang direkodkan hanya meliputi laluan: Pengenalan → Data Contoh → Hari Ini → Kalendar → Graf. Dalam laluan tersebut, tiada permintaan XHR/Fetch bagi API data pengguna, analitik atau telemetri direkodkan.
            </p>
            <p>
              Aplikasi memuatkan CSS dan fon daripada Google Fonts; permintaan ini menghantar maklumat sambungan teknikal seperti alamat IP kepada pelayan Google. Berdasarkan kenyataan rasmi Google (bukan jaminan bebas yang dibuat oleh KitaranKasih), Google menyatakan bahawa data Google Fonts tidak digunakan untuk pembentukan profil pengguna akhir atau pengiklanan.
            </p>
            <p className="text-[10px] text-[#7A726A]">
              Ujian ini tidak membuktikan tingkah laku bagi semua skrin, fungsi eksport/import atau semua keadaan aplikasi di luar laluan yang diuji.
            </p>
            <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#8C4A5E]">
              <a
                href="https://developers.google.com/fonts/faq/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#753B4D]"
              >
                Soalan Lazim Privasi Google Fonts
              </a>
              {/* BUG-08 fix: corrected dead URL — original "googblogs.com" is not a valid Google domain */}
              <a
                href="https://fonts.google.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#753B4D]"
              >
                Google Fonts — Tentang Perkhidmatan
              </a>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`tk-card-elevated p-4 rounded-2xl bg-[#EEF1EC] border border-[#EBE1D5] text-[#6E5A4E] text-xs leading-relaxed flex items-start gap-3 ${className}`}>
      <div className="p-1 rounded-full bg-[#F7EDF0] text-[#7A5A43] shrink-0 mt-0.5">
        <Info className="w-3.5 h-3.5" />
      </div>
      <div>
        <p className="font-medium text-[#4D3C33] mb-0.5">Penafian & Batasan Prototaip</p>
        <p>
          KitaranKasih direka untuk memupuk kefahaman pasangan dan komunikasi yang membina. Ia <strong>bukan</strong> penentu kesuburan, perancang kehamilan, atau alat diagnostik klinikal. Gejala dan kitaran setiap individu adalah unik.
        </p>
      </div>
    </div>
  );
};
