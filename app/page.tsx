import Link from "next/link";

const features = [
  {
    number: "01",
    title: "ترجمة ذكية",
    description: "حوّل الحوارات الإنجليزية إلى العربية مع الحفاظ على سياق المشهد.",
  },
  {
    number: "02",
    title: "قراءة مريحة",
    description: "شاهد النص العربي فوق الصورة الأصلية دون تشويه تفاصيل الرسم.",
  },
  {
    number: "03",
    title: "رصيد واضح",
    description: "اعرف تكلفة الترجمة قبل البدء، وتابع استهلاك رصيدك بشفافية.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <nav className="topbar">
        <Link className="brand" href="/" aria-label="MangaVerse الرئيسية">
          <span className="brand-mark">M</span>
          <span>Manga<span className="brand-accent">Verse</span></span>
        </Link>
        <div className="topbar-links"><Link className="topbar-source" href="/search">البحث</Link><Link className="topbar-source" href="/sources">المصادر</Link><Link className="topbar-auth" href="/auth">تسجيل الدخول</Link></div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" /> مشروع قيد البناء</span>
          <h1>قصصك المفضلة،<br /><span>بلغتك أنت.</span></h1>
          <p className="hero-description">
            نعمل على تجربة تجمع قراءة المانغا والمانهوا مع ترجمة ذكية إلى العربية،
            لتبقى داخل القصة من أول صفحة إلى آخر فصل.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="#features">اكتشف التجربة <span aria-hidden="true">←</span></Link>
            <span className="coming-soon">ابدأ بإنشاء حسابك مجاناً</span>
          </div>
          <div className="hero-meta">
            <span><i /> English → العربية</span>
            <span><i /> تصميم مناسب للهاتف</span>
          </div>
        </div>

        <div className="preview-wrap" aria-label="معاينة توضيحية لواجهة القراءة">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="reader-card">
            <div className="reader-head">
              <span className="reader-back">‹</span>
              <div><strong>الفصل التجريبي</strong><small>صفحة 04 من 18</small></div>
              <span className="reader-menu">•••</span>
            </div>
            <div className="comic-panel">
              <div className="panel-sky" />
              <div className="panel-character"><span /></div>
              <div className="speech speech-one">لم أتوقع أن نلتقي هنا...</div>
              <div className="speech speech-two">لكن يبدو أن القدر لديه رأي آخر.</div>
              <div className="panel-caption">مشهد توضيحي — ليست صفحة من عمل منشور</div>
            </div>
            <div className="reader-footer"><span>◀ السابق</span><span className="page-progress"><i /></span><span>التالي ▶</span></div>
          </div>
          <div className="floating-tag"><span className="spark">✦</span> ترجمة عربية ذكية</div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span className="eyebrow">ما الذي نبنيه؟</span>
          <h2>تجربة قراءة، <span>من دون تعقيد.</span></h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">M</span><span>Manga<span className="brand-accent">Verse</span></span></Link>
        <span>نبنيها خطوة بخطوة.</span>
        <span>© {new Date().getFullYear()} MangaVerse</span>
      </footer>
    </main>
  );
}
