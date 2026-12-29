///|
fn main {
  let sample =
    #|<?xml version="1.0" encoding="UTF-8"?>
    #|<opml version="2.0">
    #|  <head>
    #|    <title>Developer Feeds</title>
    #|    <ownerName>layooo-lyers</ownerName>
    #|  </head>
    #|  <body>
    #|    <outline text="Programming" title="Programming">
    #|      <outline text="MoonBit Blog" title="MoonBit Blog" type="rss" xmlUrl="https://www.moonbitlang.com/blog/rss.xml" htmlUrl="https://www.moonbitlang.com/blog"/>
    #|      <outline text="Rust Blog" title="Rust Blog" type="rss" xmlUrl="https://blog.rust-lang.org/feed.xml" htmlUrl="https://blog.rust-lang.org"/>
    #|    </outline>
    #|    <outline text="Duplicates">
    #|      <outline text="MoonBit Copy" type="rss" xmlUrl="https://WWW.MOONBITLANG.COM/blog/rss.xml/"/>
    #|    </outline>
    #|  </body>
    #|</opml>
  let res = @opml.parse_and_validate(sample)
  println("Diagnostics: " + res.diagnostics.length().to_string())
  println(
    "Raw feeds: " + @opml.flatten_feeds(res.document).length().to_string(),
  )
  println(
    "Duplicate groups: " +
    @opml.find_duplicates(res.document).length().to_string(),
  )
  let clean = @opml.deduplicate(res.document)
  println(
    "After deduplicate: " + @opml.flatten_feeds(clean).length().to_string(),
  )
  println("--- Markdown Export ---")
  println(@opml.to_markdown(clean))
}
