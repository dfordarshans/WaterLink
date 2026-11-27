import { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Layers, Search, Store, Wrench, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDemoData } from '@/hooks/useDemoData';
import { useDebounce } from '@/hooks/useDebounce';
import { mockApi } from '@/services/mockApi';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/utils/constants';

export function SearchBar({
  placeholder = 'Search services, providers, or categories...',
  className,
  onSelect,
}) {
  const navigate = useNavigate();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useDemoData();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const debouncedQuery = useDebounce(query, 150);
  const wrapperRef = useRef(null);

  const results = useMemo(() => mockApi.searchGlobal(debouncedQuery), [debouncedQuery]);
  const hasQuery = debouncedQuery.trim().length > 0;
  const hasResults =
    results.categories.length > 0 ||
    results.providers.length > 0 ||
    results.services.length > 0;

  useEffect(() => {
    const handleOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavigate = (to, label) => {
    if (label) addRecentSearch(label);
    setFocused(false);
    if (onSelect) {
      onSelect({ to, label });
    } else {
      navigate(to);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query.trim());
    setFocused(false);
    navigate(`${ROUTES.PUBLIC.SERVICES}?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={wrapperRef} className={cn('relative w-full', className)}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-9.5 w-full rounded-lg border border-slate-200 bg-white pr-8 pl-9 text-sm text-[#172B3A] placeholder:text-slate-400 transition-colors focus:border-[#2495D0] focus:outline-none focus:ring-2 focus:ring-[#2495D0]/15"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-2.5 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </form>

      {focused && (hasQuery || recentSearches.length > 0) && (
        <div className="absolute right-0 left-0 z-50 mt-1.5 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          {!hasQuery ? (
            <div>
              <div className="flex items-center justify-between px-2.5 py-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Recent searches
                </span>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-xs font-medium text-[#2495D0] hover:underline"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    handleNavigate(`${ROUTES.PUBLIC.SERVICES}?q=${encodeURIComponent(term)}`, term);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#172B3A] hover:bg-slate-50"
                >
                  <Clock className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{term}</span>
                </button>
              ))}
            </div>
          ) : !hasResults ? (
            <div className="px-3 py-6 text-center">
              <p className="text-sm font-medium text-[#172B3A]">
                No matches for &ldquo;{debouncedQuery}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Try searching for tanker, borewell, plumbing, RO, or lab testing.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {results.categories.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Categories
                  </p>
                  {results.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleNavigate(`/services/${cat.slug}`, cat.name)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#172B3A]">
                        <Layers className="h-3.5 w-3.5 text-[#2495D0]" />
                        {cat.name}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        {cat.providerCount} providers
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.services.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Services
                  </p>
                  {results.services.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() =>
                        handleNavigate(`/services/${svc.categorySlug}`, svc.name)
                      }
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-2 text-[#172B3A]">
                        <Wrench className="h-3.5 w-3.5 text-[#64748B]" />
                        {svc.name}
                      </span>
                      <span className="text-xs text-[#64748B]">{svc.categoryName}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.providers.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Providers
                  </p>
                  {results.providers.map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => handleNavigate(`/providers/${prov.id}`, prov.name)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#172B3A]">
                        <Store className="h-3.5 w-3.5 text-[#123B5D]" />
                        {prov.name}
                      </span>
                      <span className="text-xs text-[#64748B]">{prov.location}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
