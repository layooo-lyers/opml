# layooo-lyers/opml

Pure MoonBit **OPML 1.0 / 2.0** RSS & podcast subscription outline parser, validator, deduplicator, merger, and JSON / Markdown / CSV converter.

纯 MoonBit 编写的 **OPML 1.0 / 2.0 RSS 与播客订阅大纲 XML 解析、校验、去重合并与 JSON / Markdown / CSV 转换库**。

Zero external dependencies · Cross-target (`wasm`, `wasm-gc`, `js`, `native`).

## Features

- **Spec-Compliant OPML 1.0 / 2.0 Parser (`parse`)**: Parses `<head>` metadata, arbitrarily nested `<outline>` folder trees, custom attributes, XML entities (`&amp;`, `&lt;`, `&#...;`, `&#x...;`), CDATA, comments, UTF-8 BOM, and emits line-accurate `Diagnostic` items.
- **OPML 2.0 Validator (`validate`, `parse_and_validate`)**: Checks mandatory `text` attributes, `xmlUrl` presence on `rss`/`atom` feeds, `http://`/`https://` URL validity, unclosed tags, and document structure.
- **Feed Deduplication, Querying, Merging & Tree Analytics (v0.2.0)**:
  - `flatten_feeds` flattens nested folder trees into folder-tagged subscription records.
  - `filter_feeds` & `sort_feeds` (`TitleAsc`, `FolderAsc`, `UrlAsc`) for structured feed queries.
  - `normalize_feed_url`, `find_duplicates`, `deduplicate`, and `merge_documents` combine exports from Feedly, Inoreader, NetNewsWire, Apple Podcasts, and Overcast without duplicate feeds.
  - `summarize_by_folder` computes subscription counts per folder, and `to_urls_txt` exports deduplicated feed URLs.
- **Lossless Round-Trip & Multi-Format Export**:
  - `format_opml`: Clean indented OPML 2.0 XML serializer.
  - `to_json`: RFC 8259 JSON tree export.
  - `to_markdown`: Awesome-list style nested Markdown outline with clickable links.
  - `to_csv`: RFC 4180 flat subscription table export.

## Installation & Quick Start

```bash
moon add layooo-lyers/opml
moon test --target all
moon run cmd/main
```

```moonbit check
///|
test "quick start" {
  let xml =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<opml version="2.0">
    #|  <head><title>Dev Feeds</title></head>
    #|  <body>
    #|    <outline text="Languages">
    #|      <outline text="MoonBit" type="rss" xmlUrl="https://www.moonbitlang.com/rss.xml" htmlUrl="https://www.moonbitlang.com"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(@opml.flatten_feeds(res.document).length(), 1)
  let md = @opml.to_markdown(res.document)
  assert_true(md.contains("MoonBit"))
}
```

## License

Apache-2.0. See [LICENSE](LICENSE).
