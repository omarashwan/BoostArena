import { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { useFaqs } from '../lib/hooks';
import { LoadingSpinner } from '../components/ui/Skeleton';

export function FaqPage() {
  const { faqs, loading } = useFaqs();
  const [open, setOpen] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const filtered = faqs.filter(
    (f) => f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [...new Set(filtered.map((f) => f.category))];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex w-14 h-14 rounded-2xl bg-neon-blue/20 items-center justify-center mb-4">
          <HelpCircle className="w-7 h-7 text-neon-blue" />
        </div>
        <h1 className="text-4xl font-display font-bold text-white mb-3">Help Center</h1>
        <p className="text-slate-400">Find answers to common questions</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions..."
          className="input-field pl-12"
        />
      </div>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">{category}</h2>
              <div className="space-y-3">
                {filtered.filter((f) => f.category === category).map((faq) => {
                  const idx = faqs.indexOf(faq);
                  return (
                    <div key={faq.id} className="glass-card overflow-hidden">
                      <button
                        onClick={() => setOpen(open === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-5 text-left"
                      >
                        <span className="font-semibold text-white pr-4">{faq.question}</span>
                        <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${open === idx ? 'rotate-180' : ''}`} />
                      </button>
                      <div className={`overflow-hidden transition-all duration-300 ${open === idx ? 'max-h-96' : 'max-h-0'}`}>
                        <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-slate-400 py-8">No results found for "{search}"</p>
          )}
        </div>
      )}
    </div>
  );
}
