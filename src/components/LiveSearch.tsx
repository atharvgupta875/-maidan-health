import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Search, X, ArrowUpRight, User, Stethoscope, Building2, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getDoctors, getSpecialties, getBranches } from '../data/doctors';
import { useTranslation } from 'react-i18next';

interface SearchResult {
  id: string;
  type: 'doctor' | 'service' | 'branch';
  title: string;
  subtitle: string;
  accentColor?: string;
}

const recentSearches = ['Cardiology', 'Dr. Eleanor', 'Downtown Branch', 'Orthopedics'];

function buildIndex(lang: string): SearchResult[] {
  const results: SearchResult[] = [];
  
  const doctors = getDoctors(lang);
  const specialties = getSpecialties(lang);
  const branches = getBranches(lang);

  doctors.forEach(d => results.push({
    id: `doctor-${d.id}`,
    type: 'doctor',
    title: d.name,
    subtitle: `${d.specialty} • ${d.branch}`,
    accentColor: d.accentColor,
  }));

  specialties.forEach(s => results.push({
    id: `service-${s}`,
    type: 'service',
    title: s,
    subtitle: 'Specialty & Department',
  }));

  branches.forEach(b => results.push({
    id: `branch-${b}`,
    type: 'branch',
    title: b,
    subtitle: 'Maidan Health Branch',
  }));

  return results;
}



const typeIcon = { doctor: User, service: Stethoscope, branch: Building2 };
const typeLabel = { doctor: 'Doctor', service: 'Specialty', branch: 'Branch' };
const typeColor = {
  doctor:  'text-teal-400 bg-teal-400/10 border-teal-400/20',
  service: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  branch:  'text-amber-400 bg-amber-400/10 border-amber-400/20',
};

interface LiveSearchProps { isOpen?: boolean; onClose: () => void; }

function LiveSearch({ onClose }: LiveSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  
  const { i18n } = useTranslation();
  const allResults = useMemo(() => buildIndex(i18n.language), [i18n.language]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) { setResults([]); setActiveIdx(-1); return; }
    const filtered = allResults.filter(r =>
      r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)
    ).slice(0, 8);
    setResults(filtered);
    setActiveIdx(-1);
  }, [query, allResults]);

  const handleSelect = useCallback((result: SearchResult) => {
    onClose();
    if (result.type === 'doctor') navigate(`/doctors/${result.id.replace('doctor-', '')}`);
    else if (result.type === 'service') navigate(`/departments/${result.id.replace('service-', '').toLowerCase()}`);
    else if (result.type === 'branch') navigate('/#branches');
  }, [navigate, onClose]);

  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, -1)); }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && activeIdx < results.length) {
        handleSelect(results[activeIdx]);
      }
    }
  }, [results, activeIdx, onClose, handleSelect]);

  const showRecent = query.length === 0;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl animate-fade-in" onClick={onClose} />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-2xl mx-4 animate-scale-in" style={{ animationDuration: '0.3s' }}>
        {/* Input */}
        <div className="liquid-glass-strong rounded-2xl flex items-center gap-3 px-5 py-4 mb-3">
          <Search className="w-5 h-5 text-brand-teal flex-shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search doctors, specialties, branches…"
            className="flex-1 bg-transparent text-white font-body text-base font-light placeholder:text-white/25 focus:outline-none"
            aria-label="Live search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-autocomplete="list"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-white/30 hover:text-white/60 transition-colors p-1">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/25 font-mono text-[10px]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="liquid-glass-strong rounded-2xl overflow-hidden" role="listbox">
          {showRecent ? (
            <div className="px-5 py-4">
              <p className="text-white/25 font-body text-[10px] font-medium uppercase tracking-wider mb-3 flex items-center gap-2">
                <Clock className="w-3 h-3" /> Recent Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map(s => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/40 font-body text-xs hover:text-white/70 hover:bg-white/[0.08] transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
              {/* Quick actions */}
              <p className="text-white/25 font-body text-[10px] font-medium uppercase tracking-wider mt-5 mb-3">
                Quick Actions
              </p>
              {[
                { label: 'Book Appointment', href: '/appointment' },
                { label: 'Find a Doctor', href: '/doctors' },
                { label: 'Our Branches', href: '/#branches' },
                { label: 'Our Services', href: '/departments' }
              ].map(action => (
                <Link
                  key={action.label}
                  to={action.href}
                  onClick={onClose}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.04] transition-colors group"
                >
                  <span className="text-white/50 font-body text-sm group-hover:text-white/80 transition-colors">{action.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/20 group-hover:text-brand-teal transition-colors" />
                </Link>
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="divide-y divide-white/[0.04]" role="listbox">
              {results.map((result, i) => {
                const Icon = typeIcon[result.type];
                return (
                  <button
                    key={result.id}
                    onClick={() => handleSelect(result)}
                    role="option"
                    aria-selected={i === activeIdx}
                    className={`w-full flex items-center gap-4 px-5 py-3.5 transition-all text-left group ${
                      i === activeIdx ? 'bg-brand-teal/10' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${typeColor[result.type]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/80 font-body text-sm font-medium truncate group-hover:text-white">{result.title}</p>
                      <p className="text-white/30 font-body text-xs font-light truncate">{result.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-body font-medium border ${typeColor[result.type]}`}>
                        {typeLabel[result.type]}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/20 group-hover:text-brand-teal transition-colors" />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-8 text-center">
              <p className="text-white/30 font-body text-sm">No results for <span className="text-white/50">"{query}"</span></p>
              <p className="text-white/20 font-body text-xs mt-1">Try searching for a doctor, specialty, or branch</p>
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-center gap-4 mt-3">
          {[['↑↓', 'Navigate'], ['↵', 'Select'], ['Esc', 'Close']].map(([key, label]) => (
            <span key={key} className="flex items-center gap-1.5 text-white/20 font-body text-[10px]">
              <kbd className="px-1.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] font-mono text-[9px]">{key}</kbd>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveSearch;
