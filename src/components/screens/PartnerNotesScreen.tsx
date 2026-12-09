import React, { useState } from 'react';
import { Eye, EyeOff, Heart, Lock, Plus, Send, Smartphone, Trash2, Unlock } from 'lucide-react';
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

const fieldClass =
  'w-full mt-1.5 px-3.5 py-3 bg-paper rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#8A837E] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20';

export const PartnerNotesScreen: React.FC<PartnerNotesScreenProps> = ({
  notes,
  settings,
  onSaveNote,
  onDeleteNote,
  onToggleConsent,
}) => {
  const [activeAuthorView, setActiveAuthorView] = useState<'suami' | 'isteri'>('suami');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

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

  const confirmDelete = () => {
    if (pendingDeleteId) onDeleteNote(pendingDeleteId);
    setPendingDeleteId(null);
  };

  const wifeName = settings.wifeName || 'Pasangan A';
  const husbandName = settings.husbandName || 'Pasangan B';
  const consent = settings.partnerSharingConsent;

  const visibleNotes = notes.filter((n) => {
    if (n.author === activeAuthorView) return true;
    return consent && n.isSharedWithPartner;
  });

  return (
    <div className="space-y-5 pb-4 px-4 pt-3">
      <section className="tk-card-elevated p-5 bg-white" aria-labelledby="pn-title">
        <h2 id="pn-title" className="text-2xl font-serif text-ink leading-tight lg:sr-only">
          Catatan Kasih Pasangan
        </h2>
        <p className="text-[13px] text-ink-3 mt-1.5 leading-relaxed">
          Ruang untuk menulis penghargaan, keperluan harian atau luahan hati. Catatan disimpan di peranti ini, dan sesiapa yang guna pelayar yang sama mungkin boleh melihatnya.
        </p>

        <div className="mt-5 pt-5 border-t border-mist">
          <span id="pn-author" className="block text-xs font-medium text-ink-2 mb-1.5">
            Sedang menulis sebagai
          </span>
          <div
            role="group"
            aria-labelledby="pn-author"
            className="grid grid-cols-2 gap-1 bg-paper p-1 rounded-xl border border-line-2"
          >
            {(
              [
                ['suami', husbandName],
                ['isteri', wifeName],
              ] as Array<['suami' | 'isteri', string]>
            ).map(([id, name]) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeAuthorView === id}
                onClick={() => setActiveAuthorView(id)}
                className={`min-h-11 px-3 rounded-lg text-[13px] font-medium truncate transition-colors ${
                  activeAuthorView === id ? 'bg-plum text-white' : 'text-ink-3 hover:bg-mist'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="tk-card p-5 space-y-3 bg-white" aria-labelledby="pn-notes">
        <div className="flex items-center justify-between gap-3">
          <h3 id="pn-notes" className="font-serif text-xl leading-tight text-ink">
            Catatan ({visibleNotes.length})
          </h3>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="shrink-0 flex items-center gap-1.5 px-3.5 min-h-11 rounded-xl bg-plum text-white text-[13px] font-semibold hover:bg-plum-dark transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Tulis Catatan</span>
          </button>
        </div>

        {visibleNotes.length > 0 ? (
          <ul className="divide-y divide-mist">
            {visibleNotes.map((note) => {
              const isMine = note.author === activeAuthorView;
              const authorLabel = note.author === 'suami' ? husbandName : wifeName;

              return (
                <li key={note.id} className="py-4 first:pt-1 last:pb-1 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-sm font-semibold text-ink">{authorLabel}</span>
                      <span className="text-xs text-ink-3 block mt-0.5">
                        {formatMalayDate(note.date)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {note.isSharedWithPartner ? (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-[#F2F7F4] text-[#2E4C3E] border border-[#CADDCF] font-medium flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Dikongsi</span>
                        </span>
                      ) : (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-[#FAF3EE] text-[#7A4B2A] border border-[#ECD4C4] font-medium flex items-center gap-1">
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Peribadi</span>
                        </span>
                      )}

                      {isMine && (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(note.id)}
                          className="w-11 h-11 flex items-center justify-center rounded-lg text-[#94314C] hover:bg-plum-soft transition-colors"
                          title="Padam catatan"
                          aria-label="Padam catatan"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[#3E3A36] leading-relaxed whitespace-pre-wrap">
                    {note.content}
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="py-8 px-4 text-center bg-paper rounded-xl space-y-2">
            <Heart className="w-6 h-6 mx-auto text-[#C97B8E]" aria-hidden="true" />
            <p className="text-sm font-medium text-ink-2">Belum ada catatan</p>
            <p className="text-[13px] text-ink-3 max-w-xs mx-auto leading-snug">
              Mulakan dengan satu penghargaan ringkas untuk menceriakan hari pasangan.
            </p>
          </div>
        )}
      </section>

      <section className="tk-card p-5 space-y-4 bg-white" aria-labelledby="pn-consent">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className={`w-9 h-9 shrink-0 flex items-center justify-center rounded-lg ${
                consent ? 'bg-[#F2F7F4] text-[#2E4C3E]' : 'bg-plum-soft text-plum'
              }`}
            >
              {consent ? (
                <Unlock className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Lock className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </span>
            <div>
              <h3 id="pn-consent" className="font-serif text-xl leading-tight text-ink">
                Kebenaran perkongsian
              </h3>
              <p className="text-xs text-ink-3 mt-1">
                {consent
                  ? 'Dikongsi. Nota bertanda Dikongsi boleh dibaca pasangan.'
                  : 'Tidak dikongsi. Semua catatan hanya anda yang boleh lihat.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={consent}
            aria-labelledby="pn-consent"
            onClick={() => onToggleConsent(!consent)}
            className={`relative shrink-0 mt-1 w-12 h-7 rounded-full transition-colors before:absolute before:-inset-2 before:content-[''] ${
              consent ? 'bg-plum' : 'bg-[#C9C1B7]'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                consent ? 'translate-x-5' : ''
              }`}
            />
          </button>
        </div>

        <ul className="border-t border-mist pt-4 space-y-2.5 text-[13px] text-ink-2 leading-snug">
          <li className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 mt-0.5 shrink-0 text-plum" aria-hidden="true" />
            <span>
              Nota hanya dipaparkan kepada pasangan jika penulis menanda &ldquo;Kongsi dengan pasangan&rdquo; dan kebenaran di atas dihidupkan.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Smartphone className="w-4 h-4 mt-0.5 shrink-0 text-plum" aria-hidden="true" />
            <span>
              Nota yang dikongsi turut masuk dalam pautan kongsi di Tetapan, supaya suami boleh membacanya di telefonnya sendiri. Log harian tidak dimasukkan.
            </span>
          </li>
        </ul>
      </section>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Tulis Catatan Kasih Pasangan"
        subtitle={`Menulis sebagai ${activeAuthorView === 'suami' ? husbandName : wifeName}`}
      >
        <form onSubmit={handleAddNote} className="space-y-4">
          <div>
            <label htmlFor="pn-category" className="block text-xs font-medium text-ink-2">
              Kategori
            </label>
            <select
              id="pn-category"
              value={noteCategory}
              onChange={(e) => setNoteCategory(e.target.value as PartnerNote['category'])}
              className={fieldClass}
            >
              <option value="penghargaan">Penghargaan & Terima Kasih</option>
              <option value="keperluan_hari_ini">Keperluan & Bantuan Hari Ini</option>
              <option value="refleksi_bersama">Refleksi Bersama</option>
              <option value="peribadi">Peribadi (Luahan Hati)</option>
            </select>
          </div>

          <div>
            <label htmlFor="pn-content" className="block text-xs font-medium text-ink-2">
              Isi catatan
            </label>
            <textarea
              id="pn-content"
              required
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Tulis kata-kata yang menenangkan atau keperluan hari ini..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-xl bg-[#FAF3EE]">
            <input
              type="checkbox"
              checked={isShared}
              onChange={(e) => setIsShared(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-plum"
            />
            <span className="text-[13px] text-[#4A3C32] leading-snug">
              <strong>Kongsi dengan pasangan.</strong> Pasangan boleh membaca catatan ini jika kebenaran perkongsian dihidupkan. Jika tidak ditanda, catatan kekal peribadi.
            </span>
          </label>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="py-3 px-5 min-h-11 rounded-xl border border-[#D5C7B8] text-sm text-ink-3 hover:bg-mist transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-plum text-white text-sm font-semibold hover:bg-plum-dark transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Catatan</span>
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={pendingDeleteId !== null}
        onClose={() => setPendingDeleteId(null)}
        title="Padam catatan ini?"
        subtitle="Catatan yang dipadam tidak boleh dipulihkan."
      >
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => setPendingDeleteId(null)}
            className="flex-1 py-3 px-4 min-h-11 rounded-xl border border-[#D5C7B8] text-sm text-ink-3 hover:bg-mist transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={confirmDelete}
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
