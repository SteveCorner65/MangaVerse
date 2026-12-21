"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { sourceCatalog } from "@/lib/sources/catalog";

const languageLabels = {
  ar: "العربية",
  en: "الإنجليزية",
  multi: "متعدد اللغات",
} as const;

const availabilityLabels = {
  pending_review: "قيد المراجعة",
  internal_reader: "متاح داخل القارئ",
  external_link: "رابط خارجي",
  disabled: "متوقف مؤقتاً",
} as const;

const healthLabels = {
  not_checked: "لم يُفحص بعد",
  healthy: "يعمل",
  degraded: "أداء غير مستقر",
  unavailable: "غير متاح",
} as const;

export default function SourcesPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const visibleSources = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return sourceCatalog.filter(({ source, availability, externalUrl }) => {
      const matchesQuery =
        !normalized ||
        source.name.toLocaleLowerCase().includes(normalized) ||
        source.description.toLocaleLowerCase().includes(normalized) ||
        (externalUrl ?? source.baseUrl).toLocaleLowerCase().includes(normalized);
      const matchesStatus = status === "all" || availability === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  const arabicCount = sourceCatalog.filter(({ source }) => source.language === "ar").length;
  const pendingCount = sourceCatalog.filter(({ availability }) => availability === "pending_review").length;

  return (
    <main className="sources-shell">
      <nav className="topbar">
        <Link className="brand" href="/" aria-label="MangaVerse الرئيسية">
          <span className="brand-mark">M</span>
          <span>Manga<span className="brand-accent">Verse</span></span>
        </Link>
        <Link className="topbar-auth" href="/auth">تسجيل الدخول</Link>
      </nav>

      <header className="sources-header">
        <span className="eyebrow"><span className="status-dot" /> دليل المصادر</span>
        <h1>اكتشف <span>مصادرك.</span></h1>
        <p>أضفنا المصادر العربية المرشحة من فهرس Keiyoushi. ابحث بالاسم أو صفِّ القائمة حسب حالة المراجعة. وجود المصدر هنا لا يعني اعتماده للقراءة داخل MangaVerse.</p>
      </header>

      <section className="source-directory-tools" aria-label="البحث والتصفية">
        <label className="source-search">
          <span>ابحث عن مصدر</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="اسم المصدر أو الموقع..."
          />
        </label>
        <label className="source-filter">
          <span>حالة المصدر</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">كل الحالات</option>
            <option value="pending_review">قيد المراجعة</option>
            <option value="external_link">رابط خارجي</option>
            <option value="internal_reader">متاح داخل القارئ</option>
            <option value="disabled">متوقف مؤقتاً</option>
          </select>
        </label>
      </section>

      <div className="source-directory-summary">
        <span>{visibleSources.length} مصدر ظاهر</span>
        <span>{arabicCount} مصدر عربي · {pendingCount} بانتظار المراجعة</span>
      </div>

      <section className="source-grid" aria-label="قائمة المصادر">
        {visibleSources.map(({ source, version, availability, healthStatus, externalUrl, notes }) => (
          <article className="source-card" key={source.id}>
            <div className="source-card-top">
              <span className="source-icon" aria-hidden="true">{source.name.slice(0, 1)}</span>
              <span className={`source-status ${availability === "pending_review" ? "pending" : availability === "external_link" ? "external" : availability}`}>
                {availabilityLabels[availability]}
              </span>
            </div>
            <h2>{source.name}</h2>
            <span className="source-language">{languageLabels[source.language]}</span>
            <p>{source.description}</p>
            <p>{notes}</p>
            <span className="source-disabled">الحالة التقنية: {healthLabels[healthStatus]} · الإصدار {version}</span>
            {externalUrl ? (
              <a className="source-link" href={externalUrl} target="_blank" rel="noopener noreferrer">
                زيارة الموقع <span aria-hidden="true">↗</span>
              </a>
            ) : availability === "pending_review" ? (
              <span className="source-disabled">لن يظهر في القارئ قبل اكتمال المراجعة</span>
            ) : null}
          </article>
        ))}
        {visibleSources.length === 0 ? (
          <div className="source-empty">
            <strong>ما لقينا مصدر مطابق.</strong>
            <p>جرّب اسماً آخر أو غيّر حالة التصفية.</p>
          </div>
        ) : null}
      </section>

      <aside className="sources-note">
        <strong>ملاحظة مهمة</strong>
        <p>زر «زيارة الموقع» يفتح الموقع الأصلي فقط. لا يتم جلب الفصول أو الصور أو ترجمتها داخل MangaVerse قبل التحقق من الصلاحيات وشروط الاستخدام.</p>
      </aside>

      <footer className="footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">M</span><span>Manga<span className="brand-accent">Verse</span></span></Link>
        <span>نبنيها خطوة بخطوة.</span>
        <span>© {new Date().getFullYear()} MangaVerse</span>
      </footer>
    </main>
  );
}
