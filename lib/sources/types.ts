export type SourceLanguage = "ar" | "en" | "multi";

export type SourceIntegrationMode =
  | "official_api"
  | "permitted_web"
  | "outbound_link";

export type SourceReviewStatus =
  | "pending_review"
  | "approved"
  | "rejected";

export type SourceCapabilities = {
  search: boolean;
  mangaDetails: boolean;
  chapters: boolean;
  pageImages: boolean;
  externalReader: boolean;
};

export type MangaSummary = {
  id: string;
  sourceId: string;
  title: string;
  alternativeTitles: string[];
  coverUrl: string | null;
  description: string | null;
  status: string | null;
  genres: string[];
  language: SourceLanguage;
  sourceUrl: string;
};

export type MangaDetails = MangaSummary & {
  author: string | null;
  artist: string | null;
  chapters: ChapterSummary[];
};

export type ChapterSummary = {
  id: string;
  mangaId: string;
  title: string;
  chapterNumber: number | null;
  publishedAt: string | null;
  sourceUrl: string;
  scanlationGroupNames: string[];
};

export type ChapterPage = {
  pageNumber: number;
  imageUrl: string;
  width?: number;
  height?: number;
};

export type SourceSearchQuery = {
  query: string;
  page?: number;
  genres?: string[];
  language?: SourceLanguage;
};

export type MangaSource = {
  id: string;
  name: string;
  description: string;
  language: SourceLanguage;
  integrationMode: SourceIntegrationMode;
  reviewStatus: SourceReviewStatus;
  enabled: boolean;
  baseUrl: string;
  capabilities: SourceCapabilities;
};

export interface SourceAdapter {
  readonly source: MangaSource;

  search?(query: SourceSearchQuery): Promise<MangaSummary[]>;

  getMangaDetails?(mangaId: string): Promise<MangaDetails>;

  getChapterPages?(chapterId: string): Promise<ChapterPage[]>;

  getExternalReaderUrl?(chapterId: string): Promise<string>;
}


export type SourceCatalogAvailability =
  | "pending_review"
  | "internal_reader"
  | "external_link"
  | "disabled";

export type SourceHealthStatus =
  | "not_checked"
  | "healthy"
  | "degraded"
  | "unavailable";

export type SourceCatalogEntry = {
  source: MangaSource;
  version: string;
  availability: SourceCatalogAvailability;
  healthStatus: SourceHealthStatus;
  lastVerifiedAt: string | null;
  externalUrl?: string;
  notes: string;
};
