import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Heart,
  HeartHandshake,
  Lock,
  Plus,
  Send,
  Smartphone,
  Trash2,
  Unlock,
} from 'lucide-react';
import { PartnerNote, UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { Modal } from '../common/Modal';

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

  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState<PartnerNote['category']>('penghargaan');
  const [isShared, setIsShared] = useState(false);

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

  const wifeName = settings.wifeName || 'Pasangan A';
  const husbandName = settings.husbandName || 'Pasangan B';

  const visibleNotes = notes.filter((n) => {
    if (activeAuthorView === 'suami') {
      if (n.author === 'suami') return true;
      return settings.partnerSharingConsent && n.isSharedWithPartner;
    } else {
      if (n.author === 'isteri') return true;
      return settings.partnerSharingConsent && n.isSharedWithPartner;
    }
  });

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="tk-card-elevated p-5 bg-gradient-to-br from-[#FFFDFB] to-[#EEF1EC] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#8C4A5E] mb-1">
          <HeartHandshake className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Ruang Refleksi & Penghargaan
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#262422]">
          Catatan Kasih Pasangan
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Ruang untuk menulis penghargaan, keperluan harian atau catatan peribadi. Catatan disimpan secara setempat pada peranti ini. Sesiapa yang boleh membuka profil pelayar yang sama pada peranti ini mungkin dapat melihat catatan yang disimpan.
        </p>

        <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E2E5DE]">
          <span className="text-xs text-[#7A726A]">Sedang menulis sebagai:</span>
          <div className="flex items-center gap-1 bg-white p-0.5 rounded-xl border border-[#DDD5CB]">
            <button
              onClick={() => setActiveAuthorView('suami')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                activeAuthorView === 'suami'
                  ? 'bg-[#8C4A5E] text-white shadow-xs'
                  : 'text-[#696159] hover:bg-[#EEF1EC]'
              }`}
            >
              {husbandName}
            </button>
            <button
              onClick={() => setActiveAuthorView('isteri')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                activeAuthorView === 'isteri'
                  ? 'bg-[#8C4A5E] text-white shadow-xs'
                  : 'text-[#696159] hover:bg-[#EEF1EC]'
              }`}
            >
              {wifeName}
            </button>
          </div>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${settings.partnerSharingConsent ? 'bg-[#F2F7F4] text-[#2E4C3E]' : 'bg-[#F7EDF0] text-[#8C4A5E]'}`}>
              {settings.partnerSharingConsent ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-serif text-lg leading-tight text-[#262422]">
                Kebenaran Perkongsian Pasangan
              </h3>
              <p className="text-xs text-[#5C564F]">
                {settings.partnerSharingConsent ? 'Perkongsian aktif (nota bertanda kongsi boleh dilihat)' : 'Perkongsian dimatikan (semua catatan sulit)'}
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.partnerSharingConsent}
              onChange={(e) => onToggleConsent(e.target.checked)}
              aria-label="Kebenaran perkongsian pasangan"
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-[#DDD5CB] peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#DDD5CB] after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#8C4A5E]"></div>
          </label>
        </div>

        <div className="border-t border-[#F0EAE2] pt-3 space-y-2 text-[13px] text-[#4A443F] leading-snug">
          <p className="flex items-start gap-2">
            <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#8C4A5E]" aria-hidden="true" />
            <span>
              Nota hanya dipaparkan kepada pasangan jika penulis menanda &ldquo;Kongsi Bersama Pasangan&rdquo; dan kebenaran di atas dihidupkan.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <Smartphone className="w-4 h-4 mt-0.5 shrink-0 text-[#8C4A5E]" aria-hidden="true" />
            <span>
              Perkongsian berlaku di peranti ini sahaja. Untuk berkongsi, kedua-duanya perlu guna peranti dan pelayar yang sama.
            </span>
          </p>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-sm font-semibold text-[#262422]">
            Catatan ({visibleNotes.length})
          </h3>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#8C4A5E] text-white text-xs font-medium hover:bg-[#753B4D] transition-colors"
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
                  className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#EAE2D6] space-y-2 text-xs hover:shadow-sm transition-all duration-150"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#262422]">{authorLabel}</span>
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
                          className="text-[#9E324E] hover:text-[#8C4A5E] p-1 rounded"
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
          <div className="py-8 text-center text-xs text-[#8A837E] bg-[#FEFCFA] rounded-xl border border-[#E5DDD2] space-y-2">
            <Heart className="w-6 h-6 mx-auto text-[#B8ADA2]" />
            <p className="font-medium text-[#59524C]">Belum ada catatan yang ditulis atau dikongsi</p>
            <p className="text-[11px] text-[#8A837E] max-w-xs mx-auto">
              Tulis penghargaan ringkas untuk menceriakan hari pasangan.
            </p>
          </div>
        )}
      </div>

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
              onChange={(e) => setNoteCategory(e.target.value as PartnerNote['category'])}
              className="w-full mt-1.5 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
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
              className="w-full mt-1.5 px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#FAF3EE] border border-[#ECD9C5]">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isShared}
                onChange={(e) => setIsShared(e.target.checked)}
                className="mt-0.5 rounded text-[#8C4A5E] focus:ring-[#8C4A5E]"
              />
              <span className="text-xs text-[#4A3C32] leading-snug">
                <strong>Kongsi dengan pasangan:</strong> Izinkan pasangan membaca catatan ini apabila kebenaran perkongsian diaktifkan. (Jika tidak ditanda, catatan kekal peribadi untuk penulis sahaja).
              </span>
            </label>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#8C4A5E] text-white text-xs font-medium hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simpan Catatan</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};