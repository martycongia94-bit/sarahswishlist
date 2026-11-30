import { useState } from 'react';
import { ShoppingBag, X, Trash2, Gift, LockKeyhole } from 'lucide-react';

type CartProduct = {
  id: string | number;
  name: string;
  url?: string | null;
  image?: string | null;
};

type CartProps = {
  isOpen: boolean;
  onClose: () => void;
  language: 'it' | 'en' | 'ro';
  products: CartProduct[];
  onRemove: (id: string) => void;
};

const translations = {
  it: { title: 'Il tuo carrello', empty: 'Il tuo carrello è ancora vuoto', subtitle: 'Regala un sorriso a Sarah ♡', close: 'Continua a esplorare', remove: 'Rimuovi' },
  en: { title: 'Your cart', empty: 'Your cart is empty', subtitle: 'Make Sarah smile ♡', close: 'Continue exploring', remove: 'Remove' },
  ro: { title: 'Coșul tău', empty: 'Coșul tău este gol', subtitle: 'Adu-i un zâmbet lui Sarah ♡', close: 'Continuă explorarea', remove: 'Elimină' },
};

export default function Cart({ isOpen, onClose, language, products, onRemove }: CartProps) {
  const [failedImages, setFailedImages] = useState<Record<string, string>>({});
  const t = translations[language] || translations.it;
  const throneLink = (p: CartProduct) => p.url && /^https:\/\/throne\.com\/sarah15petkovic\/item\/[0-9a-f-]{36}$/i.test(p.url) ? p.url : null;
  const throneProducts = products.filter(p => throneLink(p));
  const externalText = language === 'ro' ? 'Continuă pe Throne' : language === 'en' ? 'Proceed to Throne' : 'Procedi su Throne';
  const externalNote = language === 'ro' ? 'Cadourile Throne se cumpără separat. Prețul final este afișat pe Throne.' : language === 'en' ? 'Throne gifts are purchased individually. Final prices are shown on Throne.' : 'I regali Throne si acquistano singolarmente. Il prezzo finale è indicato su Throne.';
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <section role="dialog" aria-modal="true" aria-label={t.title} className="relative flex h-full h-[100dvh] w-full max-w-md flex-col border-l border-[#ff69b4] bg-[#170b15] text-[#fff0fa] shadow-[-8px_0_40px_#ff258b55]">
        <header className="flex items-center justify-between border-b border-[#81335c] bg-[#291025] p-3 sm:p-5">
          <div className="flex items-center gap-3"><ShoppingBag className="text-pink-500" size={26} /><div><h2 className="text-xl font-bold">{t.title} ({products.length})</h2><p className="text-sm text-pink-500">{t.subtitle}</p></div></div>
          <button type="button" onClick={onClose} aria-label={t.close} className="rounded-full bg-[#42152f] p-2 text-[#ffd1e9]"><X size={22} /></button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-5">
          {products.length === 0 ? <div className="flex flex-col items-center justify-center py-20 text-center"><Gift size={64} className="mb-5 text-pink-300" /><h3 className="font-semibold text-[#f8d5e8]">{t.empty}</h3><button type="button" onClick={onClose} className="mt-6 rounded-full bg-pink-500 px-6 py-3 font-semibold text-white">{t.close}</button></div> :
          <div className="space-y-3">{products.map(product => <div key={product.id} className="flex items-center gap-3 rounded-2xl border border-[#81335c] bg-[#291025] p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#a33770] bg-[#511c3e]">{product.image && failedImages[String(product.id)] !== product.image ? <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="h-full w-full bg-[#fff0fa] object-contain" onError={() => setFailedImages(prev => ({...prev, [String(product.id)]: product.image!}))} /> : <Gift size={24} className="text-pink-400" />}</div>
            <div className="min-w-0 flex-1"><p className="font-semibold text-[#fff0fa]">{product.name}</p><p className="text-sm font-bold text-[#ff9bce]">{throneLink(product) ? 'Throne' : (language === 'it' ? 'Link in aggiornamento' : language === 'ro' ? 'Link în actualizare' : 'Link pending')}</p></div>
            <button type="button" onClick={() => onRemove(String(product.id))} aria-label={t.remove} className="rounded-full p-2 text-[#e6a9ca] hover:bg-[#511c3e] hover:text-red-300"><Trash2 size={19} /></button>
          </div>)}</div>}
        </div>
        {products.length > 0 && <footer className="shrink-0 space-y-4 border-t border-[#81335c] bg-[#210d1e] p-3 pb-[max(20px,env(safe-area-inset-bottom))] sm:p-5">
          {throneProducts.length > 0 ? <div className="space-y-3"><p className="text-sm text-[#f3c9df]">{externalNote}</p>{throneProducts.map(p => <a key={p.id} href={throneLink(p)!} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center rounded-2xl bg-gradient-to-r from-[#c21870] to-[#db2777] px-4 py-3 text-center font-bold text-white shadow-[0_0_16px_#ff258b55]"><span className="flex items-center justify-center gap-2"><LockKeyhole size={17} aria-hidden="true" />{externalText}</span><span className="text-xs font-normal">{p.name}</span></a>)}</div> : <p className="text-center text-sm text-[#e6a9ca]">{language === 'it' ? 'Link di acquisto non ancora disponibile per questi regali.' : language === 'ro' ? 'Linkul de cumpărare nu este încă disponibil pentru aceste cadouri.' : 'Purchase link is not available for these gifts yet.'}</p>}
          <button type="button" onClick={onClose} className="w-full rounded-xl border border-[#a33770] px-4 py-3 text-sm font-semibold text-[#ffd1e9] hover:bg-[#42152f]">{t.close}</button>
        </footer>}
      </section>
    </div>
  );
}
