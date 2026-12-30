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

///|
test "5-level deep nested folder tree preserves full path, summary, and round-trip" {
  let xml =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<opml version="2.0">
    #|  <head><title>Deep Hierarchy</title></head>
    #|  <body>
    #|    <outline text="L1">
    #|      <outline text="L2">
    #|        <outline text="L3">
    #|          <outline text="L4">
    #|            <outline text="L5">
    #|              <outline text="Leaf Feed" title="Deep Leaf" type="rss" xmlUrl="https://deep.example.com/rss.xml" htmlUrl="https://deep.example.com"/>
    #|            </outline>
    #|          </outline>
    #|        </outline>
    #|      </outline>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  let feeds = @opml.flatten_feeds(res.document)
  assert_eq(feeds.length(), 1)
  assert_eq(feeds[0].folder_path, "L1/L2/L3/L4/L5")
  assert_eq(feeds[0].title, "Deep Leaf")
  let summary = @opml.summarize_by_folder(res.document)
  assert_eq(summary.length(), 1)
  assert_eq(summary[0].folder, "L1/L2/L3/L4/L5")
  assert_eq(summary[0].feed_count, 1)
  let rt = @opml.parse_and_validate(@opml.format_opml(res.document))
  assert_eq(rt.diagnostics.length(), 0)
  assert_eq(@opml.flatten_feeds(rt.document)[0].folder_path, "L1/L2/L3/L4/L5")
}

///|
test "parse extracts all 9 OPML head fields and CDATA sections" {
  let xml =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<opml version="2.0">
    #|  <head>
    #|    <title><![CDATA[Tech <News> & "Notes"]]></title>
    #|    <dateCreated>Tue, 29 Dec 2026 00:00:00 GMT</dateCreated>
    #|    <dateModified>Wed, 30 Dec 2026 12:34:56 GMT</dateModified>
    #|    <ownerName><![CDATA[Alice & Bob]]></ownerName>
    #|    <ownerEmail>alice@example.org</ownerEmail>
    #|    <ownerId>https://example.org/alice</ownerId>
    #|    <docs>http://opml.org/spec2.opml</docs>
    #|    <expansionState>1,3,7</expansionState>
    #|    <vertScrollState>42</vertScrollState>
    #|  </head>
    #|  <body>
    #|    <outline text="Feed" type="rss" xmlUrl="https://example.org/rss"/>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  let h = res.document.head
  assert_eq(h.title, "Tech <News> & \"Notes\"")
  assert_eq(h.date_created, "Tue, 29 Dec 2026 00:00:00 GMT")
  assert_eq(h.date_modified, "Wed, 30 Dec 2026 12:34:56 GMT")
  assert_eq(h.owner_name, "Alice & Bob")
  assert_eq(h.owner_email, "alice@example.org")
  assert_eq(h.owner_id, "https://example.org/alice")
  assert_eq(h.docs, "http://opml.org/spec2.opml")
  assert_eq(h.expansion_state, "1,3,7")
  assert_eq(h.vert_scroll_state, "42")
}

///|
test "decode_xml_entities handles uppercase hex, Unicode codepoints, and preserves unknown entities" {
  assert_eq(@opml.decode_xml_entities("&#x41;&#X5a;&#97;"), "AZa")
  assert_eq(@opml.decode_xml_entities("&#x4E2D;&#25991;"), "中文")
  assert_eq(
    @opml.decode_xml_entities("&unknown; &#; &#xZZ; &unterminated"),
    "&unknown; &#; &#xZZ; &unterminated",
  )
  assert_eq(@opml.decode_xml_entities("&#0; &#x110000;"), "&#0; &#x110000;")
}

///|
test "parse handles single-quoted attributes, unquoted attributes, UTF-8 BOM, and DOCTYPE" {
  let xml = "\u{feff}<?xml version='1.0' encoding='UTF-8'?>\n" +
    "<!DOCTYPE opml>\n" +
    "<opml version=2.0>\n" +
    "  <head><title>Quoted Mix</title></head>\n" +
    "  <body>\n" +
    "    <outline text='Single &apos;Quoted&apos;' type=rss category=tech xmlUrl='https://single.example.com/rss' htmlUrl='https://single.example.com'/>\n" +
    "  </body>\n" +
    "</opml>\n"
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.version, "2.0")
  let feeds = @opml.flatten_feeds(res.document)
  assert_eq(feeds.length(), 1)
  assert_eq(feeds[0].text, "Single 'Quoted'")
  assert_eq(feeds[0].outline_type, "rss")
  assert_eq(feeds[0].category, "tech")
  assert_eq(feeds[0].xml_url, "https://single.example.com/rss")
  assert_eq(feeds[0].html_url, "https://single.example.com")
}

///|
test "parse supports both self-closing and paired-closing outline tags" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="SelfClose" type="rss" xmlUrl="https://a.example.com/rss"/>
    #|    <outline text="PairedLeaf" type="atom" xmlUrl="https://b.example.com/atom"></outline>
    #|    <outline text="PairedFolder">
    #|      <outline text="NestedPaired" type="rss" xmlUrl="https://c.example.com/rss"></outline>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  let feeds = @opml.flatten_feeds(res.document)
  assert_eq(feeds.length(), 3)
  assert_eq(feeds[0].text, "SelfClose")
  assert_eq(feeds[1].text, "PairedLeaf")
  assert_eq(feeds[2].folder_path, "PairedFolder")
  assert_eq(feeds[2].text, "NestedPaired")
}

///|
test "parse reports line-accurate diagnostics for malformed XML and recovers" {
  let xml =
    #|<opml version="2.0">
    #|  <outline text="Outside" type="rss" xmlUrl="https://out.example.com/rss"/>
    #|  <body>
    #|    </outline>
    #|    <outline text="UnclosedFolder">
    #|      <outline text="Inside" type="rss" xmlUrl="https://in.example.com/rss"/>
    #|  </body>
    #|</opml>
  let res = @opml.parse(xml)
  let mut saw_outside = false
  let mut saw_stray = false
  let mut saw_unclosed = false
  for d in res.diagnostics {
    if d.code == "OUTLINE_OUTSIDE_BODY" {
      saw_outside = true
      assert_eq(d.line, 2)
      assert_eq(d.severity, @opml.Severity::Warning)
    } else if d.code == "STRAY_CLOSING_TAG" {
      saw_stray = true
      assert_eq(d.line, 4)
      assert_eq(d.severity, @opml.Severity::Warning)
    } else if d.code == "UNCLOSED_OUTLINE" {
      saw_unclosed = true
      assert_eq(d.line, 5)
      assert_eq(d.severity, @opml.Severity::Error)
    }
  }
  assert_true(saw_outside)
  assert_true(saw_stray)
  assert_true(saw_unclosed)
  // Both valid feeds are still recovered despite structural errors
  assert_eq(@opml.flatten_feeds(res.document).length(), 2)
}

///|
test "parse reports UNCLOSED_COMMENT with starting line number" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <!-- comment never ends
    #|    <outline text="Ignored" type="rss" xmlUrl="https://x.example.com/rss"/>
  let res = @opml.parse(xml)
  let mut found = false
  for d in res.diagnostics {
    if d.code == "UNCLOSED_COMMENT" {
      found = true
      assert_eq(d.line, 3)
      assert_eq(d.severity, @opml.Severity::Error)
    }
  }
  assert_true(found)
}

///|
test "parse handles empty and whitespace-only input without errors" {
  let r1 = @opml.parse("")
  assert_eq(r1.diagnostics.length(), 0)
  assert_eq(r1.document.outlines.length(), 0)

  let r2 = @opml.parse("   \n\t\r\n  ")
  assert_eq(r2.diagnostics.length(), 0)
  assert_eq(r2.document.outlines.length(), 0)
}

///|
test "validate accepts OPML 1.0, 1.1, 2.0 and flags invalid atom/http URL edge cases" {
  for ver in ["1.0", "1.1", "2.0"] {
    let xml = "<opml version=\"" +
      ver +
      "\"><body><outline text=\"Ok\" type=\"rss\" xmlUrl=\"https://ok.example.com/rss\"/></body></opml>"
    assert_eq(@opml.parse_and_validate(xml).diagnostics.length(), 0)
  }
  let bad =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="MissingAtomUrl" type="atom"/>
    #|    <outline text="BareHttp" type="rss" xmlUrl="http://" htmlUrl="https://"/>
    #|    <outline text="JsScheme" type="rss" xmlUrl="javascript:alert(1)" htmlUrl="mailto:a@b.com"/>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(bad)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MISSING_XML_URL"))
  assert_true(codes.contains("INVALID_XML_URL"))
  assert_true(codes.contains("INVALID_HTML_URL"))
  assert_eq(res.diagnostics.length(), 5)
}

///|
test "normalize_feed_url handles host casing, path case, query params, trailing slash, and whitespace" {
  assert_eq(@opml.normalize_feed_url(""), "")
  assert_eq(@opml.normalize_feed_url("   \t\n  "), "")
  assert_eq(
    @opml.normalize_feed_url(
      "  HTTP://Blog.Example.ORG/Path/Case?Format=RSS&ID=42  ",
    ),
    "http://blog.example.org/Path/Case?Format=RSS&ID=42",
  )
  assert_eq(
    @opml.normalize_feed_url("https://EXAMPLE.COM?feed=Atom/"),
    "https://example.com?feed=Atom",
  )
  assert_eq(@opml.normalize_feed_url("Example.COM/Feed/"), "example.com/feed")
}

///|
test "find_duplicates tracks 3+ occurrences with lines/folders and deduplicate prunes emptied folders" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Primary">
    #|      <outline text="MoonBit" type="rss" xmlUrl="https://moonbitlang.com/rss.xml"/>
    #|    </outline>
    #|    <outline text="DuplicateOnly">
    #|      <outline text="MoonBit Copy 1" type="rss" xmlUrl="HTTPS://MOONBITLANG.COM/rss.xml/"/>
    #|    </outline>
    #|    <outline text="Mixed">
    #|      <outline text="MoonBit Copy 2" type="rss" xmlUrl="https://MoonBitLang.com/rss.xml"/>
    #|      <outline text="Unique" type="rss" xmlUrl="https://unique.example.com/feed"/>
    #|    </outline>
    #|    <outline text="OriginallyEmptyFolder"/>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let dups = @opml.find_duplicates(doc)
  assert_eq(dups.length(), 1)
  assert_eq(dups[0].normalized_url, "https://moonbitlang.com/rss.xml")
  assert_eq(dups[0].lines.length(), 3)
  assert_eq(dups[0].folders, ["Primary", "DuplicateOnly", "Mixed"])

  let clean = @opml.deduplicate(doc)
  assert_eq(@opml.flatten_feeds(clean).length(), 2)
  // DuplicateOnly folder became empty and was pruned; Primary, Mixed, OriginallyEmptyFolder remain
  let top_names = clean.outlines.map(fn(o) { o.text })
  assert_eq(top_names, ["Primary", "Mixed", "OriginallyEmptyFolder"])
}

///|
test "merge_documents supports deduplicate_feeds=false and merging 3 documents" {
  let d1 = @opml.parse(
      "<opml version=\"2.0\"><body><outline text=\"A\" type=\"rss\" xmlUrl=\"https://shared.example.com/rss\"/></body></opml>",
    ).document
  let d2 = @opml.parse(
      "<opml version=\"2.0\"><body><outline text=\"A2\" type=\"rss\" xmlUrl=\"https://SHARED.EXAMPLE.COM/rss/\"/></body></opml>",
    ).document
  let d3 = @opml.parse(
      "<opml version=\"2.0\"><body><outline text=\"B\" type=\"rss\" xmlUrl=\"https://b.example.com/rss\"/></body></opml>",
    ).document

  let keep_dups = @opml.merge_documents(
    [d1, d2, d3],
    title="Raw Merge",
    deduplicate_feeds=false,
  )
  assert_eq(keep_dups.head.title, "Raw Merge")
  assert_eq(@opml.flatten_feeds(keep_dups).length(), 3)

  let deduped = @opml.merge_documents([d1, d2, d3])
  assert_eq(deduped.head.title, "Merged Subscriptions")
  assert_eq(@opml.flatten_feeds(deduped).length(), 2)
}

///|
test "filter_feeds handles multi-condition AND matching, case-insensitivity, and empty results" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Engineering">
    #|      <outline text="Rust" title="The Rust Blog" type="atom" xmlUrl="https://blog.rust-lang.org/feed.xml" category="systems,compilers"/>
    #|      <outline text="MoonBit" title="MoonBit Official" type="rss" xmlUrl="https://moonbitlang.com/rss.xml" category="wasm,compilers"/>
    #|    </outline>
    #|    <outline text="Design">
    #|      <outline text="UI Weekly" type="rss" xmlUrl="https://ui.example.com/rss.xml" category="design"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  assert_eq(@opml.filter_feeds(doc, @opml.FeedFilter::all()).length(), 3)

  let strict : @opml.FeedFilter = {
    folder_prefix: Some("  ENGINEERING "),
    title_contains: Some("OFFICIAL"),
    url_contains: Some("MOONBITLANG"),
    outline_type: Some("RSS"),
    category_contains: Some("WASM"),
  }
  let matched = @opml.filter_feeds(doc, strict)
  assert_eq(matched.length(), 1)
  assert_eq(matched[0].text, "MoonBit")

  // One mismatching condition yields empty array
  let none_matched = @opml.filter_feeds(doc, {
    ..strict,
    outline_type: Some("atom"),
  })
  assert_eq(none_matched.length(), 0)
}

///|
test "sort_feeds breaks FolderAsc ties by title, normalizes UrlAsc, and preserves input array" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="FolderA">
    #|      <outline text="zebra" title="Zebra" type="rss" xmlUrl="https://Z.example.com/rss"/>
    #|      <outline text="alpha" type="rss" xmlUrl="https://a.example.com/rss"/>
    #|    </outline>
    #|    <outline text="FolderB">
    #|      <outline text="Beta" type="rss" xmlUrl="HTTPS://B.EXAMPLE.COM/rss/"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let orig = @opml.flatten_feeds(@opml.parse(xml).document)
  let by_folder = @opml.sort_feeds(orig, by=FolderAsc)
  assert_eq(by_folder[0].text, "alpha")
  assert_eq(by_folder[1].text, "zebra")
  assert_eq(by_folder[2].text, "Beta")

  let by_url = @opml.sort_feeds(orig, by=UrlAsc)
  assert_eq(by_url[0].text, "alpha")
  assert_eq(by_url[1].text, "Beta")
  assert_eq(by_url[2].text, "zebra")

  // Original slice remains unchanged
  assert_eq(orig[0].text, "zebra")
}

///|
test "to_json escapes quotes, backslashes, newlines, and tabs in nested outlines" {
  let doc : @opml.OpmlDocument = {
    version: "2.0",
    head: {
      ..@opml.OpmlHead::empty(),
      title: "Title \"Q\" \\ path\nline2\tend",
    },
    outlines: [
      {
        text: "Folder \"A\"",
        title: "",
        outline_type: "",
        xml_url: "",
        html_url: "",
        description: "",
        category: "",
        language: "",
        version: "",
        created: "",
        extra_attrs: [],
        children: [
          {
            text: "Item\\1",
            title: "Item \"1\"\tTab",
            outline_type: "rss",
            xml_url: "https://example.com/rss",
            html_url: "https://example.com",
            description: "",
            category: "",
            language: "",
            version: "",
            created: "",
            extra_attrs: [],
            children: [],
            line: 1,
          },
        ],
        line: 1,
      },
    ],
  }
  let j = @opml.to_json(doc)
  assert_true(
    j.contains("\"title\":\"Title \\\"Q\\\" \\\\ path\\nline2\\tend\""),
  )
  assert_true(j.contains("\"text\":\"Folder \\\"A\\\"\""))
  assert_true(j.contains("\"text\":\"Item\\\\1\""))
  assert_true(j.contains("\"title\":\"Item \\\"1\\\"\\tTab\""))
}

///|
test "to_markdown handles feeds without htmlUrl and documents without head title" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Podcasts">
    #|      <outline text="Audio Only" type="rss" xmlUrl="https://audio.example.com/feed.xml"/>
    #|      <outline text="With Site" type="rss" xmlUrl="https://site.example.com/feed.xml" htmlUrl="https://site.example.com"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let md = @opml.to_markdown(doc)
  assert_false(md.has_prefix("# "))
  assert_true(md.contains("- **Podcasts**\n"))
  assert_true(
    md.contains("  - [Audio Only](https://audio.example.com/feed.xml)\n"),
  )
  assert_true(
    md.contains(
      "  - [With Site](https://site.example.com) ([RSS](https://site.example.com/feed.xml))\n",
    ),
  )
}

///|
test "to_csv escapes commas, double quotes, and newlines per RFC 4180" {
  let doc : @opml.OpmlDocument = {
    version: "2.0",
    head: @opml.OpmlHead::empty(),
    outlines: [
      {
        text: "News, \"Daily\"",
        title: "",
        outline_type: "rss",
        xml_url: "https://example.com/rss",
        html_url: "https://example.com",
        description: "Line 1\nLine \"2\"",
        category: "tech,news",
        language: "",
        version: "",
        created: "",
        extra_attrs: [],
        children: [],
        line: 1,
      },
    ],
  }
  let csv = @opml.to_csv(doc)
  assert_true(
    csv.has_prefix("folder,title,type,xml_url,html_url,category,description\n"),
  )
  assert_true(csv.contains("\"News, \"\"Daily\"\"\""))
  assert_true(csv.contains("\"tech,news\""))
  assert_true(csv.contains("\"Line 1\nLine \"\"2\"\"\""))
}

///|
test "format_opml round-trips all standard head/outline metadata, custom attrs, and XML escapes" {
  let xml =
    #|<opml version="2.0">
    #|  <head>
    #|    <title>R&amp;D &lt;2026&gt;</title>
    #|    <dateCreated>Tue, 29 Dec 2026 00:00:00 GMT</dateCreated>
    #|    <dateModified>Wed, 30 Dec 2026 00:00:00 GMT</dateModified>
    #|    <ownerName>Jane &apos;J&apos; Doe</ownerName>
    #|    <ownerEmail>jane@example.com</ownerEmail>
    #|    <ownerId>https://example.com/jane</ownerId>
    #|    <docs>http://opml.org/spec2.opml</docs>
    #|  </head>
    #|  <body>
    #|    <outline text="Feed" title="Feed &quot;One&quot;" type="rss" xmlUrl="https://ex.com/rss?a=1&amp;b=2" htmlUrl="https://ex.com" description="A &lt; B &amp; C &gt; D" category="cat1,cat2" language="en-US" version="RSS2" created="2026-12-29" x-priority="1"/>
    #|  </body>
    #|</opml>
  let doc1 = @opml.parse(xml).document
  let formatted = @opml.format_opml(doc1)
  let res2 = @opml.parse_and_validate(formatted)
  assert_eq(res2.diagnostics.length(), 0)
  let h = res2.document.head
  assert_eq(h.title, "R&D <2026>")
  assert_eq(h.date_created, "Tue, 29 Dec 2026 00:00:00 GMT")
  assert_eq(h.date_modified, "Wed, 30 Dec 2026 00:00:00 GMT")
  assert_eq(h.owner_name, "Jane 'J' Doe")
  assert_eq(h.owner_email, "jane@example.com")
  assert_eq(h.owner_id, "https://example.com/jane")
  assert_eq(h.docs, "http://opml.org/spec2.opml")
  let n = res2.document.outlines[0]
  assert_eq(n.title, "Feed \"One\"")
  assert_eq(n.description, "A < B & C > D")
  assert_eq(n.category, "cat1,cat2")
  assert_eq(n.language, "en-US")
  assert_eq(n.version, "RSS2")
  assert_eq(n.created, "2026-12-29")
  assert_eq(n.extra_attrs, [{ name: "x-priority", value: "1", }])
}

///|
test "summarize_by_folder groups root-level feeds under (Root) and preserves encounter order" {
  let xml =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="Root1" type="rss" xmlUrl="https://r1.example.com/rss"/>
    #|    <outline text="Tech">
    #|      <outline text="T1" type="rss" xmlUrl="https://t1.example.com/rss"/>
    #|      <outline text="T2" type="rss" xmlUrl="https://t2.example.com/rss"/>
    #|    </outline>
    #|    <outline text="Root2" type="rss" xmlUrl="https://r2.example.com/rss"/>
    #|  </body>
    #|</opml>
  let doc = @opml.parse(xml).document
  let summary = @opml.summarize_by_folder(doc)
  assert_eq(summary.length(), 2)
  assert_eq(summary[0], { folder: "(Root)", feed_count: 2, })
  assert_eq(summary[1], { folder: "Tech", feed_count: 2, })
}

///|
test "to_urls_txt handles nested folders and empty document" {
  let empty_doc = @opml.parse("<opml version=\"2.0\"><body/></opml>").document
  assert_eq(@opml.to_urls_txt(empty_doc), "")

  let nested =
    #|<opml version="2.0">
    #|  <body>
    #|    <outline text="F1">
    #|      <outline text="Sub">
    #|        <outline text="One" type="rss" xmlUrl="https://one.example.com/rss"/>
    #|      </outline>
    #|    </outline>
    #|    <outline text="F2">
    #|      <outline text="OneDup" type="rss" xmlUrl="HTTPS://ONE.EXAMPLE.COM/rss/"/>
    #|      <outline text="Two" type="atom" xmlUrl="https://two.example.com/atom"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  assert_eq(
    @opml.to_urls_txt(@opml.parse(nested).document),
    "https://one.example.com/rss\nhttps://two.example.com/atom\n",
  )
}

///|
test "Outline::is_feed, Outline::display_name, and OpmlHead::empty handle whitespace edge cases" {
  let empty_head = @opml.OpmlHead::empty()
  assert_eq(empty_head.title, "")
  assert_eq(empty_head.vert_scroll_state, "")

  let folder : @opml.Outline = {
    text: "  Folder Text  ",
    title: "   ",
    outline_type: "",
    xml_url: "   ",
    html_url: "",
    description: "",
    category: "",
    language: "",
    version: "",
    created: "",
    extra_attrs: [],
    children: [],
    line: 1,
  }
  assert_false(folder.is_feed())
  assert_eq(folder.display_name(), "Folder Text")

  let titled_feed : @opml.Outline = {
    ..folder,
    title: "  Preferred Title  ",
    xml_url: "https://example.com/rss",
  }
  assert_true(titled_feed.is_feed())
  assert_eq(titled_feed.display_name(), "Preferred Title")
}

///|
test "parse handles uppercase XML tag and attribute names" {
  let xml =
    #|<OPML VERSION="2.0">
    #|  <HEAD><TITLE>Upper Case</TITLE></HEAD>
    #|  <BODY>
    #|    <OUTLINE TEXT="News" TYPE="rss" XMLURL="https://upper.example.com/rss" HTMLURL="https://upper.example.com"/>
    #|  </BODY>
    #|</OPML>
  let res = @opml.parse_and_validate(xml)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.version, "2.0")
  assert_eq(res.document.head.title, "Upper Case")
  let feeds = @opml.flatten_feeds(res.document)
  assert_eq(feeds.length(), 1)
  assert_eq(feeds[0].xml_url, "https://upper.example.com/rss")
}

///|
test "200-feed batch deduplication, cross-document merge, and folder summary" {
  let sb = StringBuilder()
  sb.write_string("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n")
  sb.write_string("<opml version=\"2.0\">\n")
  sb.write_string("  <head><title>Large 200-Feed Export</title></head>\n")
  sb.write_string("  <body>\n")
  // 8 unique folders x 20 unique feeds = 160 unique feeds
  for f in 0..<8 {
    sb.write_string("    <outline text=\"Folder_" + f.to_string() + "\">\n")
    for i in 0..<20 {
      let id = f * 20 + i
      sb.write_string(
        "      <outline text=\"Feed " +
        id.to_string() +
        "\" type=\"rss\" xmlUrl=\"https://feed" +
        id.to_string() +
        ".example.com/rss.xml\" category=\"batch\"/>\n",
      )
    }
    sb.write_string("    </outline>\n")
  }
  // 2 duplicate folders x 20 duplicate feeds = 40 cross-folder duplicates (total 200 feeds)
  for d in 0..<2 {
    sb.write_string("    <outline text=\"DupArchive_" + d.to_string() + "\">\n")
    for i in 0..<20 {
      let id = d * 20 + i
      sb.write_string(
        "      <outline text=\"Dup Feed " +
        id.to_string() +
        "\" type=\"rss\" xmlUrl=\"HTTPS://FEED" +
        id.to_string() +
        ".EXAMPLE.COM/rss.xml/\"/>\n",
      )
    }
    sb.write_string("    </outline>\n")
  }
  sb.write_string("  </body>\n</opml>\n")

  let res = @opml.parse_and_validate(sb.to_string())
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(@opml.flatten_feeds(res.document).length(), 200)

  let dups = @opml.find_duplicates(res.document)
  assert_eq(dups.length(), 40)

  let cleaned = @opml.deduplicate(res.document)
  assert_eq(@opml.flatten_feeds(cleaned).length(), 160)

  let summary = @opml.summarize_by_folder(cleaned)
  assert_eq(summary.length(), 8)
  for s in summary {
    assert_eq(s.feed_count, 20)
  }

  // Merge with a second document containing 20 overlapping feeds + 30 brand-new feeds
  let sb2 = StringBuilder()
  sb2.write_string("<opml version=\"2.0\"><body><outline text=\"Extra\">\n")
  for i in 0..<50 {
    let id = 140 + i
    sb2.write_string(
      "  <outline text=\"Extra " +
      id.to_string() +
      "\" type=\"atom\" xmlUrl=\"https://feed" +
      id.to_string() +
      ".example.com/rss.xml\"/>\n",
    )
  }
  sb2.write_string("</outline></body></opml>\n")
  let doc2 = @opml.parse(sb2.to_string()).document
  let merged = @opml.merge_documents([res.document, doc2], title="Unified 190")
  assert_eq(merged.head.title, "Unified 190")
  assert_eq(@opml.flatten_feeds(merged).length(), 190)

  let merged_summary = @opml.summarize_by_folder(merged)
  assert_eq(merged_summary.length(), 9)
  assert_eq(merged_summary[8], { folder: "Extra", feed_count: 30, })

  let urls_txt = @opml.to_urls_txt(merged)
  let mut line_count = 0
  for ch in urls_txt {
    if ch == '\n' {
      line_count = line_count + 1
    }
  }
  assert_eq(line_count, 190)
}
