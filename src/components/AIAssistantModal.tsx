import React, { useState } from 'react';

interface AIAssistantModalProps {
  initialPrompt?: string;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  'I earn $8k/mo with $120k cash. Can I afford a 4-room in Bishan?',
  'What are the nearby MRT stations, schools, and amenities in Ang Mo Kio?',
  'Explain the 30% MSR and 75% LTV rules for first-time HDB buyers.',
  'How do I apply for the Enhanced CPF Housing Grant (EHG)?',
];

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  initialPrompt = '',
  onClose,
}) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (textToAsk?: string) => {
    const query = textToAsk || prompt;
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      });
      const data = await res.json();
      setResponse(data.result || 'No response received from advisor.');
    } catch (err) {
      console.error(err);
      setResponse('Failed to contact advisor service. Please check connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-background text-on-surface w-full max-w-xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-outline-variant/30">
        {/* Header */}
        <div className="p-4 bg-surface-container-low border-b border-outline-variant/30 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <span className="material-symbols-outlined text-[20px]">psychology</span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-primary">AI Real Estate & Financial Advisor</h3>
              <p className="text-[11px] text-on-surface-variant font-mono">
                PropTrust Singapore Advisory
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-surface-variant flex items-center justify-center text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          <div>
            <label className="text-xs font-semibold text-on-surface mb-1.5 block">
              Ask about location connectivity, nearby amenities, or affordability:
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Can I afford a 4-room in Bishan with $7k monthly household income? What are the amenities nearby?"
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-3 text-xs md:text-sm outline-none focus:border-primary transition-all resize-none"
            />
          </div>

          {/* Quick Prompts */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono text-outline font-semibold uppercase">
              Suggested Questions:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((qp, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPrompt(qp);
                    handleAsk(qp);
                  }}
                  className="text-[11px] bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant px-2.5 py-1 rounded-lg border border-outline-variant/30 text-left transition-colors cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleAsk()}
            disabled={loading || !prompt.trim()}
            className="w-full bg-primary text-on-primary font-bold text-xs py-3 rounded-xl hover:bg-primary/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {loading ? 'sync' : 'auto_awesome'}
            </span>
            {loading ? 'Consulting PropTrust AI...' : 'Ask AI Advisor'}
          </button>

          {/* Response Box */}
          {response && (
            <div className="bg-surface-container-lowest p-4 rounded-xl border border-primary/20 shadow-xs space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <span className="material-symbols-outlined text-[16px]">insights</span>
                Advisor Response
              </div>
              <div className="text-xs md:text-sm text-on-surface leading-relaxed whitespace-pre-wrap font-sans">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
