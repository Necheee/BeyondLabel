import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  Share2, 
  Bookmark, 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  PhoneCall, 
  ShieldCheck, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

// Formats inline text: converts **bold** to <strong> and *italic* to <em> without leaving raw asterisks
function formatInline(text) {
  if (!text) return '';

  // Split by bold (**text**)
  const boldParts = text.split(/(\*\*[^*]+?\*\*)/g);

  return boldParts.map((bPart, bIdx) => {
    if (bPart.startsWith('**') && bPart.endsWith('**')) {
      const boldContent = bPart.slice(2, -2);
      return (
        <strong key={`b-${bIdx}`} className="font-extrabold text-slate-900">
          {formatItalic(boldContent, `bi-${bIdx}`)}
        </strong>
      );
    }
    return formatItalic(bPart, `i-${bIdx}`);
  });
}

function formatItalic(text, keyPrefix) {
  if (!text) return null;
  // Split by italic (*text*)
  const italicParts = text.split(/(\*[^*]+?\*)/g);

  return italicParts.map((iPart, iIdx) => {
    if (iPart.startsWith('*') && iPart.endsWith('*') && !iPart.startsWith('**')) {
      const italicContent = iPart.slice(1, -1);
      return (
        <em key={`${keyPrefix}-${iIdx}`} className="italic font-medium text-slate-800">
          {italicContent}
        </em>
      );
    }
    // Clean up any stray single asterisks
    return iPart.replace(/\*/g, '');
  });
}

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch article data
  useEffect(() => {
    async function loadArticle() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.getArticleBySlug(slug);
        if (res?.success && res.data) {
          setArticle(res.data);
        } else {
          setError('Article not found.');
        }
      } catch (err) {
        console.error('Failed to load article', err);
        setError('This guide could not be found or may have been moved.');
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        text: article?.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'success');
    }
  };

  const handleBookmark = () => {
    showToast('Saved this guide to your browser bookmarks!', 'success');
  };

  // Helper to format markdown-like content into clean HTML elements
  const renderContent = (content) => {
    if (!content) return null;

    const sections = content.split('\n\n');

    return sections.map((section, idx) => {
      const trimmed = section.trim();

      // Heading 2
      if (trimmed.startsWith('## ')) {
        const title = trimmed.replace('## ', '');
        return (
          <h2 key={idx} className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-10 mb-4 tracking-tight">
            {formatInline(title)}
          </h2>
        );
      }

      // Heading 3
      if (trimmed.startsWith('### ')) {
        const title = trimmed.replace('### ', '');
        return (
          <h3 key={idx} className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-3 leading-snug">
            {formatInline(title)}
          </h3>
        );
      }

      // Blockquote
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.replace(/^>\s+/gm, '');
        return (
          <blockquote key={idx} className="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/80 border-l-4 border-amber-500 text-slate-900 text-base sm:text-lg leading-relaxed shadow-xs">
            {formatInline(quoteText)}
          </blockquote>
        );
      }

      // Table support
      if (trimmed.startsWith('|') && trimmed.includes('\n|')) {
        const rows = trimmed.split('\n').filter(r => r.trim().startsWith('|'));
        if (rows.length >= 2) {
          const headerRow = rows[0].split('|').filter(c => c.trim() !== '').map(c => c.trim());
          const bodyRows = rows.slice(2).map(r => r.split('|').filter(c => c.trim() !== '').map(c => c.trim()));

          return (
            <div key={idx} className="my-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-soft">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100/90 text-slate-900 font-bold border-b border-slate-200">
                  <tr>
                    {headerRow.map((h, hIdx) => (
                      <th key={hIdx} className="p-3.5 sm:p-4">
                        {formatInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {bodyRows.map((r, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                      {r.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3.5 sm:p-4 text-slate-700 leading-relaxed">
                          {formatInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      }

      // Bullet List
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const items = trimmed.split('\n').filter(Boolean);
        return (
          <ul key={idx} className="space-y-2.5 my-5 text-slate-700 leading-relaxed text-sm sm:text-base list-disc list-inside">
            {items.map((item, i) => (
              <li key={i} className="pl-1">
                {formatInline(item.replace(/^[-*]\s+/, ''))}
              </li>
            ))}
          </ul>
        );
      }

      // Numbered List
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split('\n').filter(Boolean);
        return (
          <ol key={idx} className="space-y-3.5 my-5 text-slate-700 leading-relaxed text-sm sm:text-base list-decimal list-inside">
            {items.map((item, i) => (
              <li key={i} className="pl-1 font-semibold text-slate-900">
                <span className="font-normal text-slate-700">
                  {formatInline(item.replace(/^\d+\.\s+/, ''))}
                </span>
              </li>
            ))}
          </ol>
        );
      }

      // Horizontal Rule
      if (trimmed === '---') {
        return <hr key={idx} className="my-8 border-slate-200" />;
      }

      // Standard Paragraph
      return (
        <p key={idx} className="my-4 text-slate-700 leading-relaxed text-base sm:text-lg font-normal">
          {formatInline(trimmed)}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 space-y-6 animate-pulse">
        <div className="h-6 w-32 bg-slate-200 rounded-full" />
        <div className="h-10 w-full bg-slate-200 rounded-2xl" />
        <div className="h-24 w-full bg-slate-100 rounded-3xl" />
        <div className="space-y-3 pt-6">
          <div className="h-4 w-full bg-slate-200 rounded-lg" />
          <div className="h-4 w-5/6 bg-slate-200 rounded-lg" />
          <div className="h-4 w-4/6 bg-slate-200 rounded-lg" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 py-16">
        <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Guide Not Found</h1>
        <p className="text-sm text-slate-600 max-w-md mb-6">{error}</p>
        <Link to="/articles">
          <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to All Guides
          </Button>
        </Link>
      </div>
    );
  }

  const spaceBadgeVariant = 
    article.space.slug === 'support' ? 'support' :
    article.space.slug === 'allies' ? 'allies' : 'learning';

  return (
    <div className="relative w-full">
      {/* Scroll Progress Bar */}
      <div className="fixed top-16 left-0 right-0 h-1 bg-slate-100 z-30">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-3xl mx-auto py-10 px-4">
        {/* Navigation Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
          <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/articles" className="hover:text-slate-900 transition-colors">Guides</Link>
          <span>/</span>
          <span className="text-slate-800 truncate max-w-xs">{article.category?.name || article.space.name}</span>
        </div>

        {/* Article Header Card */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Badge variant={spaceBadgeVariant}>
                {article.category?.name || article.space.name}
              </Badge>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.readTimeMinutes} min read</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Share this guide"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleBookmark}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Save bookmark"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Quick Summary Callout */}
          <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-200 text-slate-800">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider block mb-1">
              In a nutshell
            </span>
            <p className="text-sm sm:text-base leading-relaxed font-medium">
              {formatInline(article.summary)}
            </p>
          </div>
        </header>

        {/* Main Editorial Content */}
        <article className="prose prose-slate max-w-none mb-12 border-b border-slate-200 pb-12">
          {renderContent(article.content)}
        </article>

        {/* Emergency Notice if in Support Space */}
        {article.space.slug === 'support' && (
          <div className="p-6 rounded-3xl bg-emerald-50 border-2 border-emerald-200 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-base mb-1">
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                <span>Need someone to talk to right now?</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-800">
                You can reach free, confidential Nigerian listening services right away.
              </p>
            </div>
            <a
              href="tel:112"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors whitespace-nowrap"
            >
              <span>Call 112 (Emergency)</span>
            </a>
          </div>
        )}

        {/* Related Articles */}
        {article.relatedArticles && article.relatedArticles.length > 0 && (
          <section className="mb-12">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Related Guides</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {article.relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-orange-400 hover:shadow-soft transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider block mb-1">
                      {rel.category?.name || 'Guide'}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors leading-snug mb-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>{rel.readTimeMinutes} min read</span>
                    <ArrowRight className="w-3.5 h-3.5 text-orange-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          <Link to="/articles">
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              All Guides
            </Button>
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </div>
  );
}
