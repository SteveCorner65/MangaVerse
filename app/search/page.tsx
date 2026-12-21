"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { MangaSummary, SourceLanguage } from "@/lib/sources/types";

type SearchResponse = {
  results: MangaSummary[];
  sourceCount: number;
  failedSources?: number;
  message: string | null;
};

const languageOptions: Array<{ value: "" | SourceLanguage; label: string }> = [
  { value: "", label: "كل اللغات" },
  { value: "ar", label: "العربية" },
  { value: "en", label: "الإنجليزية" },
  { value: "multi", label: "متعدد اللغات" },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<"" | SourceLanguage>("");
  const [results, setResults] = useState<MangaSummary[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = query.trim();
    if (!normalized || loading) return;

    setLoading(true);
    setSearched(true);
    setMessage(null);
    setResults([]);

    try {
      const params = new URLSearchParams({ q: normalized });
      if (language) params.set("language", language);
      const response = await fetch(`/api/search?${params.toString()}`, {
        cache: "no-store",
      });
      const data = (await response.json()) as SearchResponse;

      if (!response.ok) {
        throw new Error("تعذر تنفيذ البحث حالياً. حاول مرة أخرى.");
      }

      setResults(data.results ?? []);
      setMessage(data.message ?? null);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "حدث خطأ غير متوقع أثناء البحث.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="search-shell">
      <nav className="topbar">
        <Link className="brand" href="/" aria-label="MangaVerse الرئيسية">
          <span className="brand-mark">M</span>
          <span>Manga<span className="brand-accent">Verse</span></span>
        </Link>
        <div className="topbar-links">
          <Link className="topbar-source" href="/sources">المصادر</Link>
          <Link className="topbar-auth" href="/dashboard">حسابي</Link>
        </div>
      </nav>

      <header className="search-header">
        <span className="eyebrow"><span className="status-dot" /> مكتبة MangaVerse</span>
        <h1>ابحث عن <span>قصتك القادمة.</span></h1>
        <p>بحث موحّد مصمم لجمع نتائج المصادر المعتمدة في مكان واحد.</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <label className="search-input-wrap">
          <span className="search-label">اسم المانغا أو المانهوا</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="مثال: Omniscient Reader"
            maxLength={120}
            required
          />
        </label>
        <label className="search-filter">
          <span className="search-label">لغة المصدر</span>
          <select
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as "" | SourceLanguage)
            }
          >
            {languageOptions.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <button className="primary-button search-submit" type="submit" disabled={loading || !query.trim()}>
          {loading ? "جارٍ البحث..." : "بحث"}
        </button>
      </form>

      <section className="search-results" aria-live="polite">
        <div className="search-results-heading">
          <h2>{searched ? "نتائج البحث" : "ابدأ بالاكتشاف"}</h2>
          <span>{results.length > 0 ? `${results.length} نتيجة` : "بحث موحّد"}</span>
        </div>

        {loading && <p className="search-state">جارٍ البحث في المصادر المتاحة...</p>}

        {!loading && message && (
          <div className="search-notice">
            <strong>{results.length === 0 ? "تنبيه" : "ملاحظة"}</strong>
            <p>{message}</p>
            {results.length === 0 && (
              <Link href="/sources">تعرّف على حالة المصادر <span aria-hidden="true">←</span></Link>
            )}
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="search-result-grid">
            {results.map((item) => (
              <article className="search-result-card" key={`${item.sourceId}:${item.id}`}>
                {item.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.coverUrl} alt="" loading="lazy" />
                ) : (
                  <div className="search-cover-placeholder">M</div>
                )}
                <div className="search-result-copy">
                  <span>{item.language === "ar" ? "العربية" : item.language === "en" ? "الإنجليزية" : "متعدد اللغات"}</span>
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                    فتح صفحة العمل لدى المصدر <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">M</span><span>Manga<span className="brand-accent">Verse</span></span></Link>
        <span>نبنيها خطوة بخطوة.</span>
        <span>© {new Date().getFullYear()} MangaVerse</span>
      </footer>
    </main>
  );
}
