import { FileText } from 'lucide-react';
import { ProtectedPhoneButton } from './ProtectedContact';

interface StickyMobileBarProps {
  onRequestQuote: () => void;
}

export function StickyMobileBar({ onRequestQuote }: StickyMobileBarProps) {
  return (
    <div
      role="region"
      aria-label="Actions rapides mobiles"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DDE3EA] bg-white/95 px-3 py-2 backdrop-blur-md md:hidden dark:border-[#233242] dark:bg-[#131E29]/95"
    >
      <div className="mx-auto grid h-11 max-w-md grid-cols-2 gap-2.5">
        <ProtectedPhoneButton
          label="Appeler"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E5A7B] px-3 text-sm font-semibold text-white whitespace-nowrap dark:bg-[#16739B]"
        />

        <button
          type="button"
          onClick={onRequestQuote}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1C2733]/25 bg-[#F7F8F9] px-3 text-sm font-semibold text-[#1C2733] whitespace-nowrap dark:border-[#334659] dark:bg-[#0C141C] dark:text-[#EEF2F6]"
        >
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Devis gratuit</span>
        </button>
      </div>
    </div>
  );
}
