///|
test "decode_xml_entities decodes named, decimal, and hex XML entities" {
  assert_eq(
    @opml.decode_xml_entities("A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;"),
    "A & B <C> \"D\" 'E'",
  )
  assert_eq(@opml.decode_xml_entities("&#65;&#x42;"), "AB")
}

///|
test "parse handles OPML 2.0 head metadata, nested folders, comments, and custom attrs" {
  let xml =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<!-- Exported from Feedly -->
    #|<opml version="2.0">
    #|  <head>
    #|    <title>My Tech &amp; AI Feeds</title>
    #|    <ownerName>Alice</ownerName>
    #|    <dateCreated>Tue, 29 Dec 2026 00:00:00 GMT</dateCreated>
    #|  </head>
    #|  <body>
    #|    <outline text="Engineering" title="Engineering">
    #|      <outline text="Compilers">
    #|        <outline text="MoonBit" title="MoonBit Blog" type="rss" xmlUrl="https://www.moonbitlang.com/rss.xml" htmlUrl="https://www.moonbitlang.com" customTag="vip"/>
    #|      </outline>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.version, "2.0")
  assert_eq(res.document.head.title, "My Tech & AI Feeds")
  assert_eq(res.document.head.owner_name, "Alice")
  let feeds = @opml.flatten_feeds(res.document)
  assert_eq(feeds.length(), 1)
  assert_eq(feeds[0].folder_path, "Engineering/Compilers")
  assert_eq(feeds[0].xml_url, "https://www.moonbitlang.com/rss.xml")
  assert_eq(
    res.document.outlines[0].children[0].children[0].extra_attrs.length(),
    1,
  )
}

///|
test "validate detects missing text, missing xmlUrl on rss, and invalid URLs" {
  let bad =
    #|<opml version="9.9">
    #|  <body>
    #|    <outline title="NoText" type="rss"/>
    #|    <outline text="BadUrl" type="rss" xmlUrl="ftp://example.com/feed" htmlUrl="not-a-url"/>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(bad)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("UNSUPPORTED_VERSION"))
  assert_true(codes.contains("MISSING_TEXT_ATTR"))
  assert_true(codes.contains("MISSING_XML_URL"))
  assert_true(codes.contains("INVALID_XML_URL"))
  assert_true(codes.contains("INVALID_HTML_URL"))
}

///|
test "normalize_feed_url, find_duplicates, and deduplicate clean overlapping feeds" {
  assert_eq(
    @opml.normalize_feed_url("HTTPS://Example.COM/Feed/RSS/"),
    "https://example.com/Feed/RSS",
  )
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Tech">
    #|      <outline text="Feed A" type="rss" xmlUrl="https://example.com/rss.xml"/>
    #|      <outline text="Feed B" type="rss" xmlUrl="https://other.org/atom.xml"/>
    #|    </outline>
    #|    <outline text="Backup">
    #|      <outline text="Feed A Dup" type="rss" xmlUrl="https://EXAMPLE.COM/rss.xml/"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let dups = @opml.find_duplicates(doc)
  assert_eq(dups.length(), 1)
  assert_eq(dups[0].normalized_url, "https://example.com/rss.xml")
  let clean = @opml.deduplicate(doc)
  assert_eq(@opml.flatten_feeds(clean).length(), 2)
}

///|
test "merge_documents and summarize_by_folder combine multiple OPML readers" {
  let feedly =
    #|<opml version="2.0"><body>
    #|  <outline text="AI">
    #|    <outline text="Blog 1" type="rss" xmlUrl="https://ai.example.com/rss"/>
    #|  </outline>
    #|</body></opml>
  let podcasts =
    #|<opml version="2.0"><body>
    #|  <outline text="Podcasts">
    #|    <outline text="Show 1" type="rss" xmlUrl="https://pod.example.com/feed"/>
    #|    <outline text="Blog 1 Dup" type="rss" xmlUrl="https://ai.example.com/rss/"/>
    #|  </outline>
    #|</body></opml>
  let d1 = @opml.parse(feedly).document
  let d2 = @opml.parse(podcasts).document
  let merged = @opml.merge_documents([d1, d2], title="All Subs")
  assert_eq(merged.head.title, "All Subs")
  assert_eq(@opml.flatten_feeds(merged).length(), 2)
  let summary = @opml.summarize_by_folder(merged)
  assert_eq(summary.length(), 2)
  assert_eq(summary[0].folder, "AI")
  assert_eq(summary[0].feed_count, 1)
}

///|
test "format_opml round-trip preserves nested trees and XML escaping" {
  let xml =
    #|<opml version="2.0">
    #|  <head><title>R&amp;D News</title></head>
    #|  <body>
    #|    <outline text="A &amp; B">
    #|      <outline text="Item &quot;1&quot;" type="rss" xmlUrl="https://a.example.com/rss?x=1&amp;y=2" htmlUrl="https://a.example.com"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc1 = @opml.parse(xml).document
  let formatted = @opml.format_opml(doc1)
  let res2 = @opml.parse_and_validate(formatted)
  assert_eq(res2.diagnostics.length(), 0)
  assert_eq(res2.document.head.title, "R&D News")
  let feeds = @opml.flatten_feeds(res2.document)
  assert_eq(feeds[0].xml_url, "https://a.example.com/rss?x=1&y=2")
}

///|
test "to_json, to_markdown, and to_csv export clean structured outputs" {
  let xml =
    #|<opml version="2.0">
    #|  <head><title>Dev Feeds</title></head>
    #|  <body>
    #|    <outline text="News">
    #|      <outline text="Site, Inc." title="Site, Inc." type="rss" xmlUrl="https://site.example.com/rss" htmlUrl="https://site.example.com"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let j = @opml.to_json(doc)
  assert_true(j.contains("\"version\":\"2.0\""))
  assert_true(j.contains("\"xmlUrl\":\"https://site.example.com/rss\""))

  let md = @opml.to_markdown(doc)
  assert_true(md.contains("# Dev Feeds"))
  assert_true(md.contains("- **News**"))
  assert_true(
    md.contains(
      "[Site, Inc.](https://site.example.com) ([RSS](https://site.example.com/rss))",
    ),
  )

  let csv = @opml.to_csv(doc)
  assert_true(csv.contains("\"Site, Inc.\""))
  assert_true(csv.contains("https://site.example.com/rss"))
}

///|
test "parser reports unclosed outline tags and missing opml/body gracefully" {
  let broken = "<outline text=\"Orphan\">"
  let res = @opml.parse(broken)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MISSING_OPML_ROOT"))
  assert_true(codes.contains("MISSING_BODY"))
  assert_true(codes.contains("UNCLOSED_OUTLINE"))
}

///|
test "filter_feeds filters by folder prefix, title, url, type, and category" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Tech">
    #|      <outline text="Languages">
    #|        <outline text="MoonBit Blog" type="rss" xmlUrl="https://moonbitlang.com/rss.xml" category="compilers"/>
    #|      </outline>
    #|      <outline text="News" type="atom" xmlUrl="https://news.example.org/atom.xml" category="daily"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let f1 = {
    ..@opml.FeedFilter::all(),
    folder_prefix: Some("tech/languages"),
    outline_type: Some("rss"),
  }
  let m1 = @opml.filter_feeds(doc, f1)
  assert_eq(m1.length(), 1)
  assert_eq(m1[0].text, "MoonBit Blog")

  let f2 = {
    ..@opml.FeedFilter::all(),
    url_contains: Some("atom.xml"),
    category_contains: Some("daily"),
  }
  let m2 = @opml.filter_feeds(doc, f2)
  assert_eq(m2.length(), 1)
  assert_eq(m2[0].text, "News")
}

///|
test "sort_feeds sorts by TitleAsc, FolderAsc, and UrlAsc lexicographically" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="ZFolder">
    #|      <outline text="Zebra Feed" type="rss" xmlUrl="https://z.example.com/rss"/>
    #|    </outline>
    #|    <outline text="AFolder">
    #|      <outline text="Alpha Feed" type="rss" xmlUrl="https://m.example.com/rss"/>
    #|      <outline text="Beta" type="rss" xmlUrl="https://a.example.com/rss"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let feeds = @opml.flatten_feeds(@opml.parse(xml).document)
  let by_title = @opml.sort_feeds(feeds, by=TitleAsc)
  assert_eq(by_title[0].text, "Alpha Feed")
  assert_eq(by_title[1].text, "Beta")
  assert_eq(by_title[2].text, "Zebra Feed")

  let by_url = @opml.sort_feeds(feeds, by=UrlAsc)
  assert_eq(by_url[0].text, "Beta")
  assert_eq(by_url[2].text, "Zebra Feed")

  let by_folder = @opml.sort_feeds(feeds, by=FolderAsc)
  assert_eq(by_folder[0].folder_path, "AFolder")
  assert_eq(by_folder[2].folder_path, "ZFolder")
}

///|
test "to_urls_txt exports deduplicated newline-separated feed URLs" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="A" type="rss" xmlUrl="https://a.example.com/rss"/>
    #|    <outline text="A2" type="rss" xmlUrl="https://A.EXAMPLE.COM/rss/"/>
    #|    <outline text="B" type="rss" xmlUrl="https://b.example.com/atom"/>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  assert_eq(
    @opml.to_urls_txt(doc),
    "https://a.example.com/rss\nhttps://b.example.com/atom\n",
  )
}
