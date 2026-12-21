import { getCatalogEntry } from "./catalog";
import type { MangaSource, SourceAdapter } from "./types";

/**
 * Central registry for source adapters.
 *
 * A source must be approved in both the adapter definition and the central
 * catalog before it can be registered for internal use.
 */
const adapters = new Map<string, SourceAdapter>();

export function registerSource(adapter: SourceAdapter): void {
  const { id, enabled, reviewStatus, integrationMode } = adapter.source;

  if (!id.trim()) {
    throw new Error("A source must have a non-empty id.");
  }

  const catalogEntry = getCatalogEntry(id);
  if (
    !enabled ||
    reviewStatus !== "approved" ||
    !catalogEntry ||
    !catalogEntry.source.enabled ||
    catalogEntry.source.reviewStatus !== "approved" ||
    catalogEntry.availability !== "internal_reader" ||
    integrationMode === "outbound_link" ||
    catalogEntry.source.integrationMode === "outbound_link"
  ) {
    throw new Error(
      `Source "${id}" is not approved and enabled for the internal reader.`,
    );
  }

  if (adapters.has(id)) {
    throw new Error(`Source "${id}" is already registered.`);
  }

  const { capabilities } = adapter.source;
  if (capabilities.search && !adapter.search) {
    throw new Error(`Source "${id}" declares search but has no search adapter.`);
  }
  if (capabilities.mangaDetails && !adapter.getMangaDetails) {
    throw new Error(`Source "${id}" declares manga details but has no details adapter.`);
  }
  if (capabilities.chapters && !adapter.getMangaDetails) {
    throw new Error(`Source "${id}" declares chapters but has no details adapter.`);
  }
  if (capabilities.pageImages && !adapter.getChapterPages) {
    throw new Error(`Source "${id}" declares page images but has no page adapter.`);
  }
  if (capabilities.externalReader && !adapter.getExternalReaderUrl) {
    throw new Error(`Source "${id}" declares an external reader but has no reader URL adapter.`);
  }

  adapters.set(id, adapter);
}

export function getSourceAdapter(sourceId: string): SourceAdapter | null {
  return adapters.get(sourceId) ?? null;
}

export function getRegisteredSources(): MangaSource[] {
  return Array.from(adapters.values(), (adapter) => adapter.source);
}

export function getSourcesByLanguage(
  language: "ar" | "en" | "multi",
): MangaSource[] {
  return getRegisteredSources().filter(
    (source) => source.language === language || source.language === "multi",
  );
}
