import Link from "next/link";

const sources = [
  {
    name: "MangaDex",
    language: "العربية والإنجليزية",
    mode: "قيد المراجعة",
    description: "مصدر يعتمد على واجهة API رسمية. نراجع شروط الإسناد وحقوق مجموعات الترجمة قبل تفعيله داخل القارئ.",
    status: "pending",
  },
  {
    name: "Manga Arabia",
    language: "العربية",
    mode: "قراءة خارجية",
    description: "يمكنك زيارة المنصة الرسمية وقراءة أعمالها هناك. لا نعرض فصولها داخل MangaVerse دون إذن مكتوب.",
    status: "external",
    url: "https://www.mangaarabia.com/",
  },
  {
    name: "WEBTOON",
    language: "متعدد اللغات",
    mode: "قراءة خارجية",
    description: "افتح الموقع الرسمي لمتابعة الأعمال. لا نستورد الفصول أو نترجمها داخل منصتنا دون تصريح.",
    status: "external",
    url: "https://www.webtoons.com/",
  },
  {
    name: "MANGA Plus",
    language: "الإنجليزية ولغات أخرى",
    mode: "قراءة خارجية",
    description: "رابط إلى المنصة الرسمية؛ لا يوجد تكامل لعرض الفصول داخل MangaVerse حالياً.",
    status: "external",
    url: "https://mangaplus.shueisha.co.jp/",
  },
];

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
        <p>نجمع هنا المصادر التي نراجعها للقراءة بالعربية والإنجليزية. حالة كل مصدر واضحة؛ لا نعرض داخل القارئ إلا ما تسمح حقوقه وشروطه.</p>
      </header>

      <section className="source-grid" aria-label="قائمة المصادر">
        {sources.map((source) => (
          <article className="source-card" key={source.name}>
            <div className="source-card-top">
              <span className="source-icon" aria-hidden="true">{source.name.slice(0, 1)}</span>
              <span className={`source-status ${source.status}`}>{source.mode}</span>
            </div>
            <h2>{source.name}</h2>
            <span className="source-language">{source.language}</span>
            <p>{source.description}</p>
            {source.status === "external" && source.url ? (
              <a className="source-link" href={source.url} target="_blank" rel="noopener noreferrer">زيارة الموقع الرسمي <span aria-hidden="true">↗</span></a>
            ) : (
              <span className="source-disabled">لن يظهر في القارئ قبل اكتمال المراجعة</span>
            )}
          </article>
        ))}
      </section>

      <aside className="sources-note">
        <strong>ملاحظة مهمة</strong>
        <p>لا يوجد حتى الآن مصدر عربي معتمد للعرض داخل القارئ. نفضّل إضافة مصادر أقل عدداً وبشكل قانوني ومستقر، بدلاً من دمج مصادر قد تتوقف أو تخالف شروط أصحاب المحتوى.</p>
      </aside>

      <footer className="footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">M</span><span>Manga<span className="brand-accent">Verse</span></span></Link>
        <span>نبنيها خطوة بخطوة.</span>
        <span>© {new Date().getFullYear()} MangaVerse</span>
      </footer>
    </main>
  );
}
