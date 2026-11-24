import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';

export default function Toast() {
  const { toast } = useShop();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce duration-1000 max-w-sm">
      <div className="bg-white/95 backdrop-blur-md border border-[#E8A6B8] rounded-2xl shadow-luxury p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center shrink-0">
          {toast.type === 'success' ? (
            <Sparkles className="w-4 h-4 fill-[#D94D7D]" />
          ) : (
            <Info className="w-4 h-4" />
          )}
        </div>
        <p className="text-sm font-medium text-[#4A322C]">{toast.message}</p>
      </div>
    </div>
  );
}
