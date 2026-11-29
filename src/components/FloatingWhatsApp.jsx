import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';

export default function FloatingWhatsApp({ audienceMode }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const defaultMsg = audienceMode === 'student'
    ? 'Hi SparkNexz! I am interested in a Final Year Project Kit. Please send details.'
    : 'Hi SparkNexz! I would like to get a quote for a web development project.';

  const whatsappUrl = `https://wa.me/919344110269?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      
      {/* Auto-popping greeting tooltip */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2.5 bg-white text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-slate-200 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <div>
            <div className="text-[11px] font-bold text-slate-900">Online & Ready to Chat</div>
            <div className="text-[10px] text-slate-500">SparkNexz Founders • Erode</div>
          </div>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600 ml-1 p-0.5 rounded"
            aria-label="Dismiss chat tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Chat on WhatsApp with SparkNexz"
      >
        {/* Radar ping effect */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-30 group-hover:opacity-60 animate-ping"></span>

        {/* WhatsApp Official Style Icon SVG */}
        <svg 
          viewBox="0 0 24 24" 
          width="28" 
          height="28" 
          fill="currentColor"
          className="relative z-10"
        >
          <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.936.55 3.743 1.503 5.272L2 22l4.82-1.464a9.96 9.96 0 0 0 5.211 1.495h.004c5.535 0 10.03-4.495 10.03-10.03A10.003 10.003 0 0 0 12.031 2zm0 18.36a8.318 8.318 0 0 1-4.24-1.157l-.304-.18-3.151.957.973-3.07-.198-.315A8.288 8.288 0 0 1 3.7 12.031c0-4.595 3.738-8.332 8.332-8.332 4.594 0 8.33 3.737 8.33 8.332 0 4.594-3.736 8.329-8.331 8.329zm4.568-6.242c-.25-.125-1.48-.73-1.71-.812-.23-.083-.396-.125-.562.125-.167.25-.646.812-.792.979-.145.166-.291.187-.541.062a6.837 6.837 0 0 1-2.008-1.24 7.545 7.545 0 0 1-1.39-1.73c-.146-.25-.016-.385.109-.51.114-.114.25-.292.375-.438.125-.145.167-.25.25-.416.083-.167.042-.313-.02-.438-.063-.125-.563-1.354-.772-1.854-.203-.487-.41-.42-.562-.428l-.479-.009c-.167 0-.438.063-.667.313s-.875.854-.875 2.083c0 1.229.896 2.417 1.021 2.583.125.167 1.762 2.69 4.269 3.773.596.258 1.062.412 1.424.528.599.191 1.144.164 1.575.1 48-.072 1.48-.605 1.688-1.188.209-.584.209-1.084.146-1.188-.062-.104-.229-.167-.479-.292z"/>
        </svg>
      </a>

    </div>
  );
}
