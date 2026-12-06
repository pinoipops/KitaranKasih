import React, { useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Heart,
  HeartHandshake,
  Lock,
  Plus,
  Send,
  Shield,
  Trash2,
  Unlock,
  UserCheck,
} from 'lucide-react';
import { PartnerNote, UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { Modal } from '../common/Modal';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface PartnerNotesScreenProps {
  notes: PartnerNote[];
  settings: UserSettings;
  onSaveNote: (note: PartnerNote) => void;
  onDeleteNote: (id: string) => void;
  onToggleConsent: (consent: boolean) => void;
}

export const PartnerNotesScreen: React.FC<PartnerNotesScreenProps> = ({
  notes,
  settings,
  onSaveNote,
  onDeleteNote,
  onToggleConsent,
}) => {
  const [activeAuthorView, setActiveAuthorView] = useState<'suami' | 'isteri'>('suami');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState<PartnerNote['category']>('penghargaan');
  const [isShared, setIsShared] = useState(false); // Default is private!

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;

    const newNote: PartnerNote = {
      id: 'note-' + Date.now(),
      date: getTodayISO(),
      author: activeAuthorView,
      content: noteContent.trim(),
      isSharedWithPartner: isShared,
      category: noteCategory,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSaveNote(newNote);
    setNoteContent('');
    setIsShared(false);
    setIsAddModalOpen(false);
  };

  const wifeName = settings.wifeName || 'Isteri';
  const husbandName = settings.husbandName || 'Suami';

  // Filter notes strictly based on author and privacy consent rules
  // Suami sees:
  // 1. All notes authored by himself
  // 2. Wife notes ONLY IF isSharedWithPartner is true AND settings.partnerSharingConsent is enabled
  const visibleNotes = notes.filter((n) => {
    if (activeAuthorView === 'suami') {
      if (n.author === 'suami') return true;
      return settings.partnerSharingConsent && n.isSharedWithPartner;
    } else {
      // Viewing as Wife:
      if (n.author === 'isteri') return true;
      return settings.partnerSharingConsent && n.isSharedWithPartner;
    }
  });

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Header */}
      <div className="tk-card p-5 bg-gradient-to-br from-[#FFFDFB] to-[#FAF5F0] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#7A223B] mb-1">
          <HeartHandshake className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Ruang Refleksi & Penghargaan
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#242120]">
          Catatan Kasih Pasangan
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan secara setempat pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat catatan yang disimpan.
        </p>

        {/* Author Perspective Switcher */}
        <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#EFE7DC]">
          <span className="text-xs text-[#7A726A]">Sedang menulis sebagai:</span>
          <div className="flex items-center gap-1 bg-white p-0.5 rounded-xl border border-[#DDD5CB]">
            <button
              onClick={() => setActiveAuthorView('suami')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                activeAuthorView === 'suami'
                  ? 'bg-[#7A223B] text-white shadow-xs'
                  : 'text-[#696159] hover:bg-[#F2ECE4]'
              }`}
            >
              {husbandName} (Suami)
            </button>
            <button
              onClick={() => setActiveAuthorView('isteri')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                activeAuthorView === 'isteri'
                  ? 'bg-[#7A223B] text-white shadow-xs'
                  : 'text-[#696159] hover:bg-[#F2ECE4]'
              }`}
            >
              {wifeName} (Isteri)
            </button>
          </div>
        </div>
      </div>

      {/* Global Sharing Consent Control Card */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${settings.partnerSharingConsent ? 'bg-[#F2F7F4] text-[#2E4C3E]' : 'bg-[#FAF0F3] text-[#7A223B]'}`}>
              {settings.partnerSharingConsent ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#242120]">
                Kebenaran Perkongsian Pasangan
              </h3>
              <p className="text-[11px] text-[#7A726A]">
                {settings.partnerSharingConsent ? 'Perkongsian aktif (nota bertanda kongsi boleh dilihat)' : 'Perkongsian dimatikan (semua catatan sulit)'}
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.partnerSharingConsent}
              onChange={(e) => onToggleConsent(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-[#DDD5CB] peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#DDD5CB] after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#7A223B]"></div>
          </label>
        </div>

        <p className="text-[11px] text-[#80776F] leading-relaxed border-t border-[#F0EAE2] pt-2">
          🔒 Nota peribadi tidak akan dipaparkan kepada pasangan melainkan kedua-dua syarat dipenuhi: penulis menandakan "Kongsi Bersama Pasangan" dan kebenaran perkongsian di atas diaktifkan.
        </p>
      </div>

      {/* Notes List */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-sm font-semibold text-[#242120]">
            Catatan ({visibleNotes.length})
          </h3>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#7A223B] text-white text-xs font-medium hover:bg-[#631B30] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tulis Catatan Baharu</span>
          </button>
        </div>

        {visibleNotes.length > 0 ? (
          <div className="space-y-2.5">
            {visibleNotes.map((note) => {
              const isMine = note.author === activeAuthorView;
              const authorLabel = note.author === 'suami' ? husbandName : wifeName;

              return (
                <div
                  key={note.id}
                  className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D6] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#242120]">{authorLabel}</span>
                      <span className="text-[11px] text-[#8A837E]">
                        • {formatMalayDate(note.date)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {note.isSharedWithPartner ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F2F7F4] text-[#2E4C3E] border border-[#CADDCF] font-medium flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          <span>Dikongsi</span>
                        </span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF3EE] text-[#7A4B2A] border border-[#ECD4C4] font-medium flex items-center gap-1">
                          <EyeOff className="w-3 h-3" />
                          <span>Peribadi (Sulit)</span>
                        </span>
                      )}

                      {isMine && (
                        <button
                          onClick={() => onDeleteNote(note.id)}
                          className="text-[#9E324E] hover:text-[#7A223B] p-1 rounded"
                          title="Padam catatan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-[#3E3A36] leading-relaxed whitespace-pre-wrap">
                    {note.content}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-[#8A837E] bg-[#FAF8F5] rounded-xl border border-dashed border-[#DDD5CB] space-y-2">
            <Heart className="w-6 h-6 mx-auto text-[#B8ADA2]" />
            <p className="font-medium text-[#59524C]">Belum ada catatan yang ditulis atau dikongsi</p>
            <p className="text-[11px] text-[#8A837E] max-w-xs mx-auto">
              Tulis penghargaan ringkas untuk menceriakan hari pasangan anda.
            </p>
          </div>
        )}
      </div>

      {/* Modal Add Note */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Tulis Catatan Kasih Pasangan"
        subtitle={`Menulis sebagai ${activeAuthorView === 'suami' ? husbandName : wifeName}`}
      >
        <form onSubmit={handleAddNote} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#4D4742]">Kategori</label>
            <select
              value={noteCategory}
              onChange={(e) => setNoteCategory(e.target.value as any)}
              className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-xs text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
            >
              <option value="penghargaan">Penghargaan & Terima Kasih</option>
              <option value="keperluan_hari_ini">Keperluan & Bantuan Hari Ini</option>
              <option value="refleksi_bersama">Refleksi Bersama</option>
              <option value="peribadi">Peribadi (Luahan Hati)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#4D4742]">Isi Catatan</label>
            <textarea
              required
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Tulis kata-kata yang menenangkan atau keperluan hari ini..."
              className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-xs text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#FAF3EE] border border-[#ECD9C5]">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isShared}
                onChange={(e) => setIsShared(e.target.checked)}
                className="mt-0.5 rounded text-[#7A223B] focus:ring-[#7A223B]"
              />
              <span className="text-xs text-[#4A3C32] leading-snug">
                <strong>Kongsi dengan pasangan:</strong> Izinkan pasangan membaca catatan ini apabila kebenaran perkongsian diaktifkan. (Jika tidak ditanda, catatan kekal peribadi untuk anda sahaja).
              </span>
            </label>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#F2ECE4] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-xs font-medium hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simpan Catatan</span>
            </button>
          </div>
        </form>
      </Modal>

      <DisclaimerBox compact />
    </div>
  );
};
