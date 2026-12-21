# Initial Source Candidate Review

This is a preliminary policy screen, not legal advice or final approval. Re-check current terms before enabling any adapter.

## MangaDex — technical candidate, disabled pending review

- Official API: https://api.mangadex.org/docs/
- Official API policy: https://gitlab.com/mangadex-pub/mangadex-api-docs/-/blob/main/index.md
- The public API is free only for projects that comply with its acceptable-use policy.
- Required: credit MangaDex; credit scanlation groups when chapter reading is offered; honor written content-removal requests from active scanlation-group leaders.
- The policy prohibits advertisements and paid services on the app/site. MangaVerse's no-ads/no-paid-services model is compatible in principle.
- The API supports language-filtered manga/chapter queries and a chapter image manifest endpoint.
- MangaDex's published rate-limit documentation describes a global per-IP limit and a separate chapter-image-manifest limit. These figures are historical documentation and must be rechecked before launch; implement conservative throttling and honor 429 responses.
- MangaVerse must show MangaDex attribution and the chapter's scanlation-group names in the reader and provide a working removal-request process.
- MangaDex is not approved yet for MangaVerse's machine-translation overlay. That specific use must be reviewed separately before enabling translation for these chapters.
- The implementation must filter to safe-rated content and must not bypass unavailable chapters or removal restrictions.

Decision: **technical adapter may be prototyped, but remains disabled until policy and translation review is complete**.

## Manga Arabia — outbound link only

- Official terms: https://www.mangaarabia.com/node/146
- The terms state that public copying, modification, display, distribution, and derivative use of site content require prior written permission.
- No public integration API or permission for third-party in-reader display was confirmed in this review.

Decision: **outbound link only unless written permission is obtained**.

## WEBTOON — outbound link only

- Official terms: https://www.webtoons.com/en/terms
- The terms prohibit unauthorized crawling/scraping, redistribution, and translating or creating derivative works from digital content.
- No permission for third-party in-reader chapter display or MangaVerse translation was found.

Decision: **outbound link only unless written permission is obtained**.

## MANGA Plus by SHUEISHA — outbound link only

- Official FAQ: https://mangaplus.shueisha.co.jp/faq/eng/
- Terms: https://mangaplus.shueisha.co.jp/terms/eng/
- Its terms restrict public transmission, translation, duplication, distribution, and alteration of its website/content beyond the limited personal-use license.

Decision: **outbound link only; no chapter adapter**.

## Arabic-source search

No Arabic source is approved yet. Evaluate candidates individually for:
- written permission or a documented public API;
- allowed chapter/image display and translation;
- attribution and removal requirements;
- rate limits and technical stability.

Do not infer permission from public accessibility or an existing third-party extension.

## Arabic candidates from Keiyoushi

The current Keiyoushi repository index was screened for source entries whose language is exactly `ar` and whose extension-level content warning is exactly `CONTENT_WARNING_SAFE`. Only those Arabic entries were added to the MangaVerse catalog as **disabled, pending-review, outbound-link candidates**.

This is a metadata import only. It does not install extension APK/JAR files, execute extension code, scrape pages, proxy images, or grant permission to display or translate chapters. Every candidate remains unavailable until its live status, ownership/terms, content scope, attribution requirements, and permission for the intended integration are checked.

- [CloudInsect](https://cloudinsect.com)
- [Dragon Ball Multiverse](https://www.dragonball-multiverse.com)
- [Fastest Manga](https://www.fastestmanga.com/ar)
- [Manga Club](https://www.mangaclub.net)
- [Manga Million](https://mangamillion.shueisha.co.jp)
- [Manga Multi](https://www.mangamulti.com)
- [NamiComi](https://namicomi.com)
- [The Library of Ohara](https://thelibraryofohara.com)
- [YSK Comics](https://www.ysk-comics.com)
- [Alkhariqun](https://skrolls.alkhariqun.com)
- [Anyone Manga](https://anyonemanga.com)
- [أريا مانجا](https://ar.kenmanga.com)
- [AriaToon](https://ariatoon.com)
- [Azora](https://azorafly.com)
- [ComicsGate](https://www.comicsgate.net)
- [Comic Verse](https://arcomixverse.blogspot.com)
- [Despair Manga](https://despair-world.com)
- [شبكة كونان العربية](https://manga.detectiveconanar.com)
- [Dilar](https://dilar.tube)
- [EShadow](https://eshadow.net)
- [Hijala](https://hijala.com)
- [Hizo Manga](https://hizomanga.net)
- [Kawii Manga](https://kawaiimanga.org)
- [Lava Scans](https://lavascans.com)
- [Loner Translations](https://loner-tl.blogspot.com)
- [مانجا العاشق](https://3asq.online)
- [Manga Ai Land](https://manga-ai-land.blogspot.com)
- [MangaCloud](https://mangacloud.online)
- [MangaDar](https://mangadar.com)
- [مانجا ليك](https://mangaleknet.com)
- [مانجا لينك](https://link-manga.net)
- [MangaLionz](https://manga-lionz.org)
- [Manga Origin](https://teammangaorigin.blogspot.com)
- [MangaSpark](https://sparkmanga.net)
- [Manga Starz](https://starzmanga.org)
- [MangaSwat](https://meshmanga.com)
- [Manga Tales](https://www.mangatales.com)
- [MangaTek](https://mangatek.com)
- [MangaTik](https://mangatik.com)
- [MangaTime](https://mangatime.org)
- [Manhatok](https://manhatok.blogspot.com)
- [Murim](https://murim-manga.blogspot.com)
- [Niji Translations](https://niji-translations.com)
- [Oduto](https://nb19u.blogspot.com)
- [مانجا اون لاين](https://www.onma.me)
- [REUO MANGA](https://mgadoji.blogspot.com)
- [Rocks Manga](https://rocksmanga.com)
- [StellarSaber](https://stellarsaber.pro)
- [Team X](https://fareeqx.com)
- [XSano Manga](https://www.xsano-manga.com)
- [Yokai](https://yokai-team.blogspot.com)

Source index: https://github.com/keiyoushi/extensions/blob/repo/index.json

Entries with NSFW or mixed-content warnings were excluded from this import. The SAFE classification is the repository's metadata, not an independent guarantee about every page on the destination site.

