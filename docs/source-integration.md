# MangaVerse Source Integration

## Goal

MangaVerse supports two reading paths through one reader experience:

- Arabic sources: read the chapter in its original Arabic presentation.
- English sources: read the chapter normally or request English-to-Arabic translation.

The reader must not depend on a specific source implementation.

## Adapter contract

Each source adapter implements:

- `search`: find manga/manhwa.
- `getMangaDetails`: return metadata and chapter list.
- `getChapterPages`: return ordered page image URLs when the source permits direct page access.

The shared types live in `lib/sources/types.ts`. The registry lives in
`lib/sources/registry.ts`.

## Source approval gate

A source is not enabled until its integration has been reviewed for:

1. Terms of service and permission for the intended integration.
2. Whether an official API or documented integration exists.
3. Whether chapter reading can be embedded or linked without bypassing access controls.
4. Whether image URLs may be displayed by MangaVerse.
5. Rate limits, attribution requirements, and hotlinking restrictions.

If permission only allows linking, use an outbound-link experience. Do not proxy,
download, cache, or republish chapter images unless explicitly permitted.

## Language behavior

- `ar`: Arabic reading; translation is not required.
- `en`: English reading; eligible for the Arabic translation workflow.
- `multi`: source may return titles or chapters in more than one language.

## Important boundaries

- Do not bypass paywalls, authentication, anti-bot controls, or other access restrictions.
- Do not treat public accessibility as permission to republish content.
- Do not store chapter images in MangaVerse storage by default.
- Keep source-specific parsing and network behavior inside its adapter.
- Validate image URLs and response sizes on the server before any permitted processing.

## Current status

The shared contract and registry are implemented. No external source is enabled yet.
Each candidate source must be reviewed and tested before registration.


## Dynamic source catalog — future architecture

Nyora's shared engine is a useful architectural reference, not a runtime dependency
for MangaVerse. Its public implementation separates the source catalogue from the
parser engine and uses a versioned manifest to discover parser updates independently
of application releases.

MangaVerse will adopt only the parts that fit its existing TypeScript architecture:

1. Keep source metadata (id, display name, language, content type, capabilities,
   review status, version, and integration mode) separate from adapter code.
2. Give each adapter a stable id and explicit version so catalogue changes can be
   reviewed and rolled back independently.
3. Load the catalogue from a controlled, versioned manifest in a later phase;
   never execute arbitrary remote JavaScript or download unreviewed parser code.
4. Keep the existing approval gate authoritative. A manifest entry cannot enable a
   source unless its review status is approved and its permissions are documented.
5. Add health checks and last-verified timestamps so unavailable sources can be
   marked degraded or disabled instead of appearing as working.
6. Preserve the current SourceAdapter contract and implement approved sources as
   TypeScript adapters inside this Next.js project.

Not planned for the MVP:
- Embedding Nyora's Kotlin/GraalVM runtime or operating a separate JVM parser service.
- Importing a whole third-party parser catalogue without reviewing each source.
- Proxying, caching, or re-hosting chapter images without explicit permission.

This keeps the MVP small, compatible with the current stack, and maintainable from
the existing GitHub workflow.
