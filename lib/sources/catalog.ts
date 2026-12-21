import type { SourceCatalogEntry, SourceLanguage } from "./types";

/**
 * Central source directory.
 *
 * "external_link" means MangaVerse only links to the provider's official site.
 * It does not grant permission to embed, scrape, proxy, translate, or store content.
 */
export const sourceCatalog: readonly SourceCatalogEntry[] = [
  {
    source: {
      id: "mangadex",
      name: "MangaDex",
      description:
        "واجهة API عامة قيد مراجعة شروط الاستخدام والإسناد وحقوق مجموعات الترجمة.",
      language: "multi",
      integrationMode: "official_api",
      reviewStatus: "pending_review",
      enabled: false,
      baseUrl: "https://mangadex.org",
      capabilities: {
        search: true,
        mangaDetails: true,
        chapters: true,
        pageImages: true,
        externalReader: false,
      },
    },
    version: "0.1.0",
    availability: "pending_review",
    healthStatus: "not_checked",
    lastVerifiedAt: null,
    notes:
      "النموذج البرمجي موجود، لكن المصدر غير متاح داخل القارئ حتى اكتمال مراجعة الحقوق والترجمة.",
  },
  {
    source: {
      id: "manga-arabia",
      name: "Manga Arabia",
      description: "منصة عربية لمتابعة الأعمال عبر موقعها الرسمي.",
      language: "ar",
      integrationMode: "outbound_link",
      reviewStatus: "approved",
      enabled: false,
      baseUrl: "https://www.mangaarabia.com",
      capabilities: {
        search: false,
        mangaDetails: false,
        chapters: false,
        pageImages: false,
        externalReader: false,
      },
    },
    version: "1.0.0",
    availability: "external_link",
    healthStatus: "not_checked",
    lastVerifiedAt: null,
    externalUrl: "https://www.mangaarabia.com/",
    notes: "رابط خارجي فقط؛ لا يتم جلب الفصول أو الصور إلى MangaVerse.",
  },
  {
    source: {
      id: "webtoon",
      name: "WEBTOON",
      description: "منصة قصص مصورة متعددة اللغات.",
      language: "multi",
      integrationMode: "outbound_link",
      reviewStatus: "approved",
      enabled: false,
      baseUrl: "https://www.webtoons.com",
      capabilities: {
        search: false,
        mangaDetails: false,
        chapters: false,
        pageImages: false,
        externalReader: false,
      },
    },
    version: "1.0.0",
    availability: "external_link",
    healthStatus: "not_checked",
    lastVerifiedAt: null,
    externalUrl: "https://www.webtoons.com/",
    notes: "رابط خارجي فقط؛ لا يتم جلب الفصول أو ترجمتها داخل المنصة.",
  },
  {
    source: {
      id: "manga-plus",
      name: "MANGA Plus",
      description: "منصة نشر رقمية تابعة لشويشا.",
      language: "multi",
      integrationMode: "outbound_link",
      reviewStatus: "approved",
      enabled: false,
      baseUrl: "https://mangaplus.shueisha.co.jp",
      capabilities: {
        search: false,
        mangaDetails: false,
        chapters: false,
        pageImages: false,
        externalReader: false,
      },
    },
    version: "1.0.0",
    availability: "external_link",
    healthStatus: "not_checked",
    lastVerifiedAt: null,
    externalUrl: "https://mangaplus.shueisha.co.jp/",
    notes: "رابط خارجي فقط؛ لا يوجد تكامل لعرض الفصول داخل MangaVerse.",
  },
];

export function getCatalogEntry(sourceId: string): SourceCatalogEntry | null {
  return sourceCatalog.find((entry) => entry.source.id === sourceId) ?? null;
}

export function getCatalogByLanguage(
  language: SourceLanguage,
): readonly SourceCatalogEntry[] {
  return sourceCatalog.filter(
    ({ source }) =>
      source.language === language || source.language === "multi",
  );
}

/**
 * Returns only sources explicitly approved and enabled for the internal reader.
 * External-link entries are never eligible for in-reader content access.
 */
export function getReaderCatalogEntries(): readonly SourceCatalogEntry[] {
  return sourceCatalog.filter(
    ({ source, availability }) =>
      source.enabled &&
      source.reviewStatus === "approved" &&
      availability === "internal_reader" &&
      source.integrationMode !== "outbound_link",
  );
}
