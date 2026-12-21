import { NextRequest, NextResponse } from "next/server";
import { getRegisteredSources, getSourceAdapter } from "@/lib/sources/registry";
import type { SourceLanguage, SourceSearchQuery } from "@/lib/sources/types";

const MAX_QUERY_LENGTH = 120;

function jsonResponse(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = (params.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH);
  const rawPage = Number(params.get("page") ?? "1");
  const page = Number.isFinite(rawPage)
    ? Math.min(100, Math.max(1, Math.floor(rawPage)))
    : 1;
  const rawLanguage = params.get("language");
  const language: SourceLanguage | undefined =
    rawLanguage === "ar" || rawLanguage === "en" || rawLanguage === "multi"
      ? rawLanguage
      : undefined;

  if (!query) {
    return jsonResponse({
      results: [],
      sourceCount: 0,
      message: "اكتب اسم العمل للبدء بالبحث.",
    });
  }

  const sources = getRegisteredSources().filter(
    (source) =>
      source.capabilities.search &&
      (!language ||
        source.language === language ||
        source.language === "multi"),
  );

  if (sources.length === 0) {
    return jsonResponse({
      results: [],
      sourceCount: 0,
      message:
        "البحث غير متاح حالياً؛ لا يوجد مصدر اجتاز المراجعة ومُفعّل للبحث داخل MangaVerse.",
    });
  }

  const searchQuery: SourceSearchQuery = { query, page, language };
  const settled = await Promise.allSettled(
    sources.map(async (source) => {
      const adapter = getSourceAdapter(source.id);
      if (!adapter?.search) return [];
      return adapter.search(searchQuery);
    }),
  );

  const results = settled.flatMap((result) =>
    result.status === "fulfilled" ? result.value : [],
  );
  const failedSources = settled.filter(
    (result) => result.status === "rejected",
  ).length;

  return jsonResponse({
    results,
    sourceCount: sources.length,
    failedSources,
    message:
      results.length > 0
        ? null
        : "لم نعثر على نتائج من المصادر المتاحة حالياً.",
  });
}
