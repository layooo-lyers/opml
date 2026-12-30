# layooo-lyers/opml

Pure MoonBit **OPML 1.0 / 2.0** RSS & podcast subscription outline parser, validator, deduplicator, merger, query engine, and multi-format converter.

纯 MoonBit 编写的 **OPML 1.0 / 2.0 RSS 与播客订阅大纲 XML 解析、规范校验、去重合并、条件检索与多格式转换库**。

- **Zero external dependencies** — only `moonbitlang/core`
- **Cross-target verified** — `wasm`, `wasm-gc`, `js`, `native`
- **Production-ready resilience** — recovers from malformed XML with line-accurate `Diagnostic` reports

## Ecosystem Value

OPML (Outline Processor Markup Language) is the universal interchange format across RSS readers (Feedly, Inoreader, NetNewsWire, Miniflux, FreshRSS) and podcast clients (Apple Podcasts, Overcast, Pocket Casts). `layooo-lyers/opml` brings a self-contained, zero-dependency OPML toolkit to MoonBit for building feed aggregators, subscription migration CLIs, static blogrolls, and WebAssembly browser utilities.

## Module Architecture

| File | Responsibility |
| --- | --- |
| `types.mbt` | Core AST & domain types (`OpmlDocument`, `OpmlHead`, `Outline`, `Attr`, `FlatFeed`, `Diagnostic`, `Severity`, `DuplicateFeedGroup`, `FolderSummary`) |
| `parser.mbt` | Streaming XML cursor parser (`parse`, `decode_xml_entities`): UTF-8 BOM, XML comments, CDATA, single/double/unquoted attrs, arbitrary nesting, error recovery |
| `audit.mbt` | Spec validation & analytics (`validate`, `normalize_feed_url`, `flatten_feeds`, `find_duplicates`, `deduplicate`, `merge_documents`, `summarize_by_folder`) |
| `query.mbt` | Structured querying & plain-text export (`FeedFilter`, `FeedSort`, `filter_feeds`, `sort_feeds`, `to_urls_txt`) |
| `export.mbt` | Lossless serialization & format conversion (`format_opml`, `to_json`, `to_markdown`, `to_csv`) |
| `opml.mbt` | High-level combined entry point (`parse_and_validate`) |
| `cmd/main/` | Full native CLI (`--check`, `--stats`, `--dedup`, `--sort`, `--to`, `--output`, stdin `-`) powered by `moonbitlang/core/argparse` & `async/fs` |
| `cmd/web/` | JS `foreign_library` exporting `opml_convert` and `opml_validate_json` for browser & Node.js |
| `web/` | Zero-dependency interactive **OPML Feed Studio** (`web/index.html` + compiled `web/opml_web.js`) |

## Public API Reference

### Parsing & Validation

| API | Signature | Description |
| --- | --- | --- |
| `parse` | `(String) -> ParseResult` | Parse OPML 1.0/2.0 XML into `OpmlDocument` with line-accurate parser diagnostics |
| `validate` | `(OpmlDocument) -> Array[Diagnostic]` | Validate OPML version, required `text`, `xmlUrl` on `rss`/`atom`, and HTTP(S) URLs |
| `parse_and_validate` | `(String) -> ParseResult` | Run `parse` and `validate` in one call, merging all diagnostics |
| `decode_xml_entities` | `(String) -> String` | Decode named (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`), decimal (`&#...;`), and hex (`&#x...;`) XML entities |

### Deduplication, Merging & Analytics

| API | Signature | Description |
| --- | --- | --- |
| `normalize_feed_url` | `(String) -> String` | Trim whitespace, lowercase scheme/host (preserving path case), and strip trailing `/` |
| `flatten_feeds` | `(OpmlDocument) -> Array[FlatFeed]` | Flatten nested `<outline>` folder trees into folder-tagged `FlatFeed` records |
| `find_duplicates` | `(OpmlDocument) -> Array[DuplicateFeedGroup]` | Detect duplicate feeds sharing the same normalized `xmlUrl`, recording lines and folders |
| `deduplicate` | `(OpmlDocument) -> OpmlDocument` | Remove duplicate feed URLs while preserving folder hierarchy (pruning emptied duplicate folders) |
| `merge_documents` | `(Array[OpmlDocument], title? : String, deduplicate_feeds? : Bool) -> OpmlDocument` | Merge exports from multiple RSS/podcast apps into one unified OPML 2.0 document |
| `summarize_by_folder` | `(OpmlDocument) -> Array[FolderSummary]` | Aggregate subscription counts per folder path (`(Root)` for top-level feeds) |

### Querying & Sorting

| API | Signature | Description |
| --- | --- | --- |
| `filter_feeds` | `(OpmlDocument, FeedFilter) -> Array[FlatFeed]` | Case-insensitive AND filter by `folder_prefix`, `title_contains`, `url_contains`, `outline_type`, `category_contains` |
| `sort_feeds` | `(Array[FlatFeed], by? : FeedSort) -> Array[FlatFeed]` | Stably sort feeds by `TitleAsc`, `FolderAsc` (with title tie-breaker), or `UrlAsc` |
| `FeedFilter::all` | `() -> FeedFilter` | Return an empty filter matching every feed |

### Formatting & Multi-Format Export

| API | Signature | Description |
| --- | --- | --- |
| `format_opml` | `(OpmlDocument) -> String` | Serialize to clean, indented OPML 2.0 XML for lossless round-trip |
| `to_json` | `(OpmlDocument) -> String` | Export nested folder tree as RFC 8259 compliant JSON |
| `to_markdown` | `(OpmlDocument) -> String` | Export Awesome-list style nested Markdown outline with clickable links |
| `to_csv` | `(OpmlDocument) -> String` | Export flattened subscription table as RFC 4180 CSV |
| `to_urls_txt` | `(OpmlDocument) -> String` | Export deduplicated newline-separated feed URLs for piping into fetchers |

### Key Types & Methods

- `OpmlHead::empty() -> OpmlHead` — Construct a blank OPML `<head>` metadata record.
- `Outline::is_feed(self) -> Bool` — Returns `true` when `xml_url` is non-empty after trimming.
- `Outline::display_name(self) -> String` — Returns trimmed `title` if present, otherwise trimmed `text`.

## Quick Start

Add the package to your MoonBit module:

```bash
moon add layooo-lyers/opml
```

```moonbit check
///|
test "quick start: parse, validate, deduplicate, query, and export" {
  let xml =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<opml version="2.0">
    #|  <head><title>Dev Feeds</title></head>
    #|  <body>
    #|    <outline text="Languages">
    #|      <outline text="MoonBit" type="rss" xmlUrl="https://www.moonbitlang.com/rss.xml" htmlUrl="https://www.moonbitlang.com" category="compilers"/>
    #|      <outline text="Rust" type="atom" xmlUrl="https://blog.rust-lang.org/feed.xml" htmlUrl="https://blog.rust-lang.org" category="systems"/>
    #|    </outline>
    #|    <outline text="Backup">
    #|      <outline text="MoonBit Dup" type="rss" xmlUrl="HTTPS://WWW.MOONBITLANG.COM/rss.xml/"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(@opml.find_duplicates(res.document).length(), 1)

  let clean = @opml.deduplicate(res.document)
  assert_eq(@opml.flatten_feeds(clean).length(), 2)

  let filter = { ..@opml.FeedFilter::all(), outline_type: Some("rss"), }
  let rss_only = @opml.filter_feeds(clean, filter)
  assert_eq(rss_only.length(), 1)
  assert_eq(rss_only[0].text, "MoonBit")

  let sorted = @opml.sort_feeds(@opml.flatten_feeds(clean), by=TitleAsc)
  assert_eq(sorted[0].text, "MoonBit")
  assert_true(@opml.to_markdown(clean).contains("# Dev Feeds"))
  assert_true(@opml.to_json(clean).contains("\"version\":\"2.0\""))
}
```

## Native CLI (`cmd/main`)

Build and run the native CLI (`v0.4.0`) to validate, inspect, deduplicate, sort, and convert real `.opml` files or stdin (`-`):

```bash
# Build release native binary
moon build cmd/main --target native --release

# Inspect document metadata, feed counts, duplicates, and folder summary
moon run cmd/main --target native -- --stats examples/tech_blogs.opml

# Validate OPML 2.0 structure & feed URLs (exits 1 on errors)
moon run cmd/main --target native -- --check examples/nested_folders_duplicates.opml

# Deduplicate, sort alphabetically, and export to Markdown / JSON / CSV / URLs / OPML
moon run cmd/main --target native -- --dedup --sort --to markdown examples/nested_folders_duplicates.opml -o blogroll.md
moon run cmd/main --target native -- --dedup --sort --to urls examples/nested_folders_duplicates.opml
cat examples/podcasts.opml | moon run cmd/main --target native -- --to json -
```

### CLI Options

| Flag / Option | Description |
| --- | --- |
| `-c`, `--check` | Validate OPML 2.0 structure and feed URLs (exit code `1` on errors) |
| `-s`, `--stats` | Print document metadata, feed/duplicate counts, and folder summary |
| `-d`, `--dedup` | Deduplicate feeds by normalized `xmlUrl` |
| `--sort` | Sort folders and feeds alphabetically (case-insensitive) |
| `-t`, `--to <format>` | Output format: `opml` (default), `json`, `markdown`, `csv`, `urls` |
| `-o`, `--output <path>` | Write output to file path (or `-` / omitted for stdout) |
| `<input>` | Path to `.opml` file, or `-` to read from stdin |

## Interactive Web Playground (`web/`)

`cmd/web` compiles `layooo-lyers/opml` to a standalone ES module (`web/opml_web.js`) exporting `opml_convert(input, format, dedup, sort)` and `opml_validate_json(input)`.

```bash
# Rebuild the MoonBit JS bundle
moon build cmd/web --target js --release
cp _build/js/release/build/cmd/web/web.js web/opml_web.js

# Serve locally and open OPML Feed Studio in your browser
npx serve web
```

Features in `web/index.html`:
- Preset OPML samples (`Tech Blogs`, `Podcasts`, `Duplicates & Deep Folders`, `Broken OPML`) plus local `.opml` file upload
- Live conversion to `Markdown`, `JSON`, `CSV`, `Feed URLs`, and `Canonical OPML` with `Deduplicate` & `Sort A–Z` toggles
- Real-time OPML 2.0 diagnostics, duplicate URL detection, folder summary, and one-click Copy / Download

## Examples

The [`examples/`](examples/) directory includes three realistic OPML 2.0 sample files for testing and integration:

- [`examples/tech_blogs.opml`](examples/tech_blogs.opml) — Categorized technology, compiler, distributed systems, and AI/ML blogs with full `<head>` metadata.
- [`examples/podcasts.opml`](examples/podcasts.opml) — Multi-language podcast export (Apple Podcasts / Overcast style) with `language`, `version`, and Unicode Chinese titles.
- [`examples/nested_folders_duplicates.opml`](examples/nested_folders_duplicates.opml) — Multi-reader merged export with 4-level deep nesting, root-level feeds, and cross-folder duplicates for testing `find_duplicates`, `deduplicate`, and `summarize_by_folder`.

## Development & Testing

```bash
moon fmt
moon check --deny-warn
moon test --target all
moon test --target all --release
moon build cmd/main --target native --release
moon build cmd/web --target js --release
```

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) for details.
