import Link from "next/link";
import { sourceCatalog } from "@/lib/sources/catalog";

const languageLabels = {
  ar: "العربية",
  en: "الإنجليزية",
  multi: "متعدد اللغات",
} as const;

const availabilityLabels = {
  pending_review: "قيد المراجعة",
  internal_reader: "متاح داخل القارئ",
  external_link: "قراءة خارجية",
  disabled: "متوقف مؤقتاً",
} as const;

const healthLabels = {
  not_checked: "لم يُفحص بعد",
  healthy: "يعمل",
  degraded: "أداء غير مستقر",
  unavailable: "غير متاح",
} as const;

export default function SourcesPage() {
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
        <p>تُدار المصادر من سجل مركزي واحد. حالة كل مصدر واضحة؛ ولا يظهر داخل القارئ إلا المصدر الذي اجتاز مراجعة الحقوق والتكامل.</p>
      </header>

      <section className="source-grid" aria-label="قائمة المصادر">
        {sourceCatalog.map(({ source, version, availability, healthStatus, externalUrl, notes }) => (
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
            {availability === "external_link" && externalUrl ? (
              <a className="source-link" href={externalUrl} target="_blank" rel="noopener noreferrer">
                زيارة الموقع الرسمي <span aria-hidden="true">↗</span>
              </a>
            ) : availability === "pending_review" ? (
              <span className="source-disabled">لن يظهر في القارئ قبل اكتمال المراجعة</span>
            ) : null}
          </article>
        ))}
      </section>

      <aside className="sources-note">
        <strong>ملاحظة مهمة</strong>
        <p>السجل المركزي ينظم المصادر وحالتها، لكنه لا يعني أن المصدر أصبح متاحاً للقراءة الداخلية. لا يوجد حالياً مصدر خارجي معتمد للعرض داخل القارئ.</p>
      </aside>

      <footer className="footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">M</span><span>Manga<span className="brand-accent">Verse</span></span></Link>
        <span>نبنيها خطوة بخطوة.</span>
        <span>© {new Date().getFullYear()} MangaVerse</span>
      </footer>
    </main>
  );
}
