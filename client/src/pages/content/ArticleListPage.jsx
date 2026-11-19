import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  BookOpen, 
  Clock, 
  ArrowRight, 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  Bookmark, 
  Filter, 
  X,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function ArticleListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state
  const activeSpace = searchParams.get('space') || '';
  const activeCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(searchQuery);

  // Sync search input when url changes
  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  // Fetch categories when space changes
  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await api.getCategories(activeSpace ? { space: activeSpace } : {});
        if (res?.success) {
          setCategories(res.data);
        }
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    }
    loadCategories();
  }, [activeSpace]);

  // Fetch articles based on active filters
  useEffect(() => {
    async function loadArticles() {
      setLoading(true);
      setError(null);
      try {
        const params = {};
        if (activeSpace) params.space = activeSpace;
        if (activeCategory) params.category = activeCategory;
        if (searchQuery) params.search = searchQuery;

        const res = await api.getArticles(params);
        if (res?.success) {
          setArticles(res.data);
        } else {
          setArticles([]);
        }
      } catch (err) {
        console.error('Failed to load articles', err);
        setError('Unable to load articles right now. Please check back in a moment.');
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, [activeSpace, activeCategory, searchQuery]);

  const updateFilters = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val) {
        updated.set(key, val);
      } else {
        updated.delete(key);
      }
    });
    setSearchParams(updated);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilters({ search: searchInput.trim() });
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const spacesConfig = [
    { id: '', label: 'All Spaces', icon: BookOpen, color: 'text-slate-700' },
    { id: 'support', label: 'Support Space', icon: HeartHandshake, color: 'text-emerald-700', activeBg: 'bg-emerald-600 text-white' },
    { id: 'allies', label: "Allies' Space", icon: Compass, color: 'text-blue-700', activeBg: 'bg-blue-600 text-white' },
    { id: 'learning', label: 'Learning & Change', icon: Sparkles, color: 'text-purple-700', activeBg: 'bg-purple-600 text-white' },
  ];

  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      {/* 1. Header Section */}
      <section className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider mb-3">
          Reading Corner
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Guides & Real-Life Advice
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          Short, honest guides to help you handle friendship drama, family pressure, setting boundaries, and backing up the people you care about.
        </p>
      </section>

      {/* 2. Search & Filter Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 mb-10">
        {/* Search Input Form */}
        <form onSubmit={handleSearchSubmit} className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guides (e.g., 'boundaries', 'rumors', 'teasing', 'bystander')..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm text-slate-800 placeholder-slate-400 bg-slate-50/60"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  updateFilters({ search: '' });
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Button type="submit" variant="primary" size="md">
            Search
          </Button>
        </form>

        {/* Space Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-4 border-b border-slate-100 pb-4">
          {spacesConfig.map((sp) => {
            const Icon = sp.icon;
            const isActive = activeSpace === sp.id;
            return (
              <button
                key={sp.id}
                onClick={() => updateFilters({ space: sp.id, category: '' })}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? sp.activeBg || 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{sp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Pills */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
              Topics:
            </span>
            <button
              onClick={() => updateFilters({ category: '' })}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                !activeCategory
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => updateFilters({ category: cat.slug })}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.slug
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.name} ({cat.articleCount})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Results Section */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          {activeSpace ? `${spacesConfig.find(s => s.id === activeSpace)?.label || ''} Guides` : 'All Guides'}
          {!loading && <span className="text-sm font-normal text-slate-500 ml-2">({articles.length} available)</span>}
        </h2>

        {(activeSpace || activeCategory || searchQuery) && (
          <button
            onClick={handleClearFilters}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-pointer flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 animate-pulse space-y-4">
              <div className="flex justify-between items-center">
                <div className="h-5 w-24 bg-slate-200 rounded-full" />
                <div className="h-4 w-16 bg-slate-200 rounded-full" />
              </div>
              <div className="h-6 w-3/4 bg-slate-200 rounded-lg" />
              <div className="h-16 w-full bg-slate-100 rounded-lg" />
              <div className="h-8 w-28 bg-slate-200 rounded-xl" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="p-8 rounded-3xl bg-rose-50 border border-rose-200 text-center max-w-md mx-auto my-12">
          <p className="text-sm font-semibold text-rose-800 mb-4">{error}</p>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && articles.length === 0 && (
        <div className="p-12 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 text-center max-w-lg mx-auto my-12">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No guides found</h3>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            We couldn't find any articles matching your current search or filters. Try using different keywords or clear your filters.
          </p>
          <Button variant="primary" size="md" onClick={handleClearFilters}>
            View All Guides
          </Button>
        </div>
      )}

      {/* Articles Grid */}
      {!loading && !error && articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => {
            const spaceBadgeVariant = 
              article.space.slug === 'support' ? 'support' :
              article.space.slug === 'allies' ? 'allies' : 'learning';

            const cardBorderColor = 
              article.space.slug === 'support' ? 'hover:border-emerald-300' :
              article.space.slug === 'allies' ? 'hover:border-blue-300' : 'hover:border-purple-300';

            return (
              <div
                key={article.id}
                className={`rounded-3xl bg-white border-2 border-slate-200 ${cardBorderColor} shadow-soft hover:shadow-elevated transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Badge variant={spaceBadgeVariant}>
                      {article.category?.name || article.space.name}
                    </Badge>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTimeMinutes} min read</span>
                    </span>
                  </div>

                  <Link to={`/articles/${article.slug}`}>
                    <h3 className="font-extrabold text-slate-900 text-lg mb-3 leading-snug hover:text-orange-600 transition-colors">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {article.summary}
                  </p>

                  {/* Tags */}
                  {article.tags && article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {article.tags.map((t) => (
                        <span
                          key={t.slug}
                          className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-lg"
                        >
                          #{t.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => showToast(`Saved "${article.title}" to your bookmarks!`, 'success')}
                    className="text-slate-400 hover:text-slate-700 p-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Bookmark this guide"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <Link to={`/articles/${article.slug}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="font-bold text-slate-900 hover:text-orange-600"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Read Guide
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
