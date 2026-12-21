import type {
  ChapterPage,
  ChapterSummary,
  MangaDetails,
  MangaSource,
  MangaSummary,
  SourceAdapter,
  SourceLanguage,
  SourceSearchQuery,
} from "./types";

const API_BASE = "https://api.mangadex.org";
const PAGE_SIZE = 20;
const MAX_CHAPTERS = 100;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type LocalizedText = Record<string, string>;

type MangaDexRelationship = {
  id: string;
  type: string;
  attributes?: {
    name?: string;
    fileName?: string;
  };
};

type MangaDexManga = {
  id: string;
  attributes: {
    title?: LocalizedText;
    altTitles?: LocalizedText[];
    description?: LocalizedText;
    status?: string;
    contentRating?: string;
    tags?: Array<{
      attributes?: {
        name?: LocalizedText;
      };
    }>;
  };
  relationships?: MangaDexRelationship[];
};

type MangaDexChapter = {
  id: string;
  attributes: {
    title?: string | null;
    chapter?: string | null;
    volume?: string | null;
    publishAt?: string | null;
    translatedLanguage?: string;
  };
  relationships?: MangaDexRelationship[];
};

type MangaDexListResponse<T> = {
  data: T[];
  limit?: number;
  offset?: number;
  total?: number;
};

type MangaDexSingleResponse<T> = {
  data: T;
};

type AtHomeResponse = {
  baseUrl: string;
  chapter: {
    hash: string;
    data: string[];
    dataSaver: string[];
  };
};

export class MangaDexRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "MangaDexRequestError";
  }
}

async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 180 },
  });

  if (!response.ok) {
    throw new MangaDexRequestError(
      response.status === 429
        ? "MangaDex is rate-limiting requests. Please try again later."
        : `MangaDex request failed with status ${response.status}.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

function pickText(value?: LocalizedText): string {
  if (!value) return "";
  return value.en ?? value.ar ?? Object.values(value)[0] ?? "";
}

function relationship(
  manga: MangaDexManga,
  type: string,
): MangaDexRelationship | undefined {
  return manga.relationships?.find((item) => item.type === type);
}

function coverUrl(manga: MangaDexManga): string | null {
  const cover = relationship(manga, "cover_art");
  const fileName = cover?.attributes?.fileName;
  if (!fileName) return null;

  return `https://uploads.mangadex.org/covers/${manga.id}/${encodeURIComponent(fileName)}.256.jpg`;
}

function mapManga(
  manga: MangaDexManga,
  language: SourceLanguage,
): MangaSummary {
  const attributes = manga.attributes;
  const title = pickText(attributes.title) || "Untitled";
  const alternatives = (attributes.altTitles ?? [])
    .map((item) => pickText(item))
    .filter(Boolean);

  return {
    id: manga.id,
    sourceId: `mangadex-${language}`,
    title,
    alternativeTitles: alternatives,
    coverUrl: coverUrl(manga),
    description: pickText(attributes.description) || null,
    status: attributes.status ?? null,
    genres: (attributes.tags ?? [])
      .map((tag) => pickText(tag.attributes?.name))
      .filter(Boolean),
    language,
    sourceUrl: `https://mangadex.org/title/${manga.id}`,
  };
}

function mapChapter(
  chapter: MangaDexChapter,
  mangaId: string,
): ChapterSummary {
  const groupNames = (chapter.relationships ?? [])
    .filter((item) => item.type === "scanlation_group")
    .map((item) => item.attributes?.name)
    .filter((name): name is string => Boolean(name));

  const rawNumber = chapter.attributes.chapter;
  const parsedNumber = rawNumber ? Number(rawNumber) : Number.NaN;

  return {
    id: chapter.id,
    mangaId,
    title:
      chapter.attributes.title?.trim() ||
      (rawNumber ? `Chapter ${rawNumber}` : "Chapter"),
    chapterNumber: Number.isFinite(parsedNumber) ? parsedNumber : null,
    publishedAt: chapter.attributes.publishAt ?? null,
    sourceUrl: `https://mangadex.org/chapter/${chapter.id}`,
    scanlationGroupNames: groupNames,
  };
}

/**
 * Server-side API adapter prototype.
 *
 * It is intentionally marked disabled/pending review. Do not register it
 * until MangaDex policy review and the machine-translation use case are approved.
 * Never call this adapter from a client component.
 */
export class MangaDexAdapter implements SourceAdapter {
  readonly source: MangaSource;

  constructor(private readonly language: "ar" | "en") {
    this.source = {
      id: `mangadex-${language}`,
      name: language === "ar" ? "MangaDex — العربية" : "MangaDex — English",
      description:
        "MangaDex public API. Disabled pending attribution, removal-process, and translation-policy review.",
      language,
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
    };
  }

  async search(query: SourceSearchQuery): Promise<MangaSummary[]> {
    const title = query.query.trim().slice(0, 120);
    if (!title) return [];

    const page = Math.max(1, Math.floor(query.page ?? 1));
    const params = new URLSearchParams({
      title,
      limit: String(PAGE_SIZE),
      offset: String((page - 1) * PAGE_SIZE),
    });

    params.append("availableTranslatedLanguage[]", this.language);
    params.append("contentRating[]", "safe");
    params.append("includes[]", "cover_art");

    const result = await apiGet<MangaDexListResponse<MangaDexManga>>(
      `/manga?${params.toString()}`,
    );

    return result.data.map((item) => mapManga(item, this.language));
  }

  async getMangaDetails(mangaId: string): Promise<MangaDetails> {
    if (!UUID_PATTERN.test(mangaId)) {
      throw new Error("Invalid MangaDex manga id.");
    }

    const params = new URLSearchParams();
    params.append("includes[]", "author");
    params.append("includes[]", "artist");
    params.append("includes[]", "cover_art");

    const [mangaResult, chapterResult] = await Promise.all([
      apiGet<MangaDexSingleResponse<MangaDexManga>>(
        `/manga/${mangaId}?${params.toString()}`,
      ),
      this.getChapterFeed(mangaId),
    ]);

    const manga = mangaResult.data;
    if (manga.attributes.contentRating !== "safe") {
      throw new Error("This title is not available in the safe-content catalogue.");
    }

    const mapped = mapManga(manga, this.language);

    return {
      ...mapped,
      author: relationship(manga, "author")?.attributes?.name ?? null,
      artist: relationship(manga, "artist")?.attributes?.name ?? null,
      chapters: chapterResult.data.map((chapter) =>
        mapChapter(chapter, mangaId),
      ),
    };
  }

  private async getChapterFeed(
    mangaId: string,
  ): Promise<MangaDexListResponse<MangaDexChapter>> {
    const params = new URLSearchParams({
      limit: String(MAX_CHAPTERS),
      offset: "0",
      "order[chapter]": "desc",
    });
    params.append("translatedLanguage[]", this.language);
    params.append("contentRating[]", "safe");
    params.append("includes[]", "scanlation_group");

    return apiGet<MangaDexListResponse<MangaDexChapter>>(
      `/manga/${mangaId}/feed?${params.toString()}`,
    );
  }

  async getChapterPages(chapterId: string): Promise<ChapterPage[]> {
    if (!UUID_PATTERN.test(chapterId)) {
      throw new Error("Invalid MangaDex chapter id.");
    }

    const result = await apiGet<AtHomeResponse>(
      `/at-home/server/${chapterId}`,
    );

    const files = result.chapter.data?.length
      ? result.chapter.data
      : result.chapter.dataSaver;

    if (!result.baseUrl || !result.chapter.hash || files.length === 0) {
      throw new Error("MangaDex returned no readable pages for this chapter.");
    }

    return files.map((fileName, index) => ({
      pageNumber: index + 1,
      imageUrl: `${result.baseUrl}/data/${result.chapter.hash}/${encodeURIComponent(fileName)}`,
    }));
  }
}
