///|
/// Filter criteria for querying flattened subscription feeds in an `OpmlDocument`.
#derive(Eq, Debug)
pub(all) struct FeedFilter {
  folder_prefix : String?
  title_contains : String?
  url_contains : String?
  outline_type : String?
  category_contains : String?
}

///|
/// Return an empty `FeedFilter` matching every feed.
pub fn FeedFilter::all() -> FeedFilter {
  {
    folder_prefix: None,
    title_contains: None,
    url_contains: None,
    outline_type: None,
    category_contains: None,
  }
}

///|
/// Sort order for flattened subscription feeds.
#derive(Eq, Debug)
pub(all) enum FeedSort {
  TitleAsc
  FolderAsc
  UrlAsc
}

///|
fn lex_compare(a : String, b : String) -> Int32 {
  let ca = a.to_array()
  let cb = b.to_array()
  let min_len = if ca.length() < cb.length() {
    ca.length()
  } else {
    cb.length()
  }
  let mut i = 0
  while i < min_len {
    let diff = ca[i].to_int() - cb[i].to_int()
    if diff != 0 {
      return diff
    }
    i = i + 1
  }
  ca.length() - cb.length()
}

///|
/// Filter flattened RSS/podcast feeds in `doc` according to `filter`.
pub fn filter_feeds(doc : OpmlDocument, filter : FeedFilter) -> Array[FlatFeed] {
  let feeds = flatten_feeds(doc)
  let out : Array[FlatFeed] = []
  for f in feeds {
    match filter.folder_prefix {
      Some(pref) =>
        if !f.folder_path
          .to_lower()
          .has_prefix(pref.trim().to_lower().to_owned()) {
          continue
        }
      None => ()
    }
    match filter.title_contains {
      Some(needle) => {
        let low = needle.trim().to_lower().to_owned()
        let label = if f.title.length() > 0 { f.title } else { f.text }
        if !label.to_lower().contains(low) {
          continue
        }
      }
      None => ()
    }
    match filter.url_contains {
      Some(needle) =>
        if !f.xml_url.to_lower().contains(needle.trim().to_lower().to_owned()) {
          continue
        }
      None => ()
    }
    match filter.outline_type {
      Some(ot) =>
        if f.outline_type.trim().to_lower().to_owned() !=
          ot.trim().to_lower().to_owned() {
          continue
        }
      None => ()
    }
    match filter.category_contains {
      Some(needle) =>
        if !f.category.to_lower().contains(needle.trim().to_lower().to_owned()) {
          continue
        }
      None => ()
    }
    out.push(f)
  }
  out
}

///|
fn feed_label(f : FlatFeed) -> String {
  if f.title.trim().length() > 0 {
    f.title.trim().to_lower().to_owned()
  } else {
    f.text.trim().to_lower().to_owned()
  }
}

///|
fn compare_feeds(a : FlatFeed, b : FlatFeed, by : FeedSort) -> Int32 {
  match by {
    TitleAsc => lex_compare(feed_label(a), feed_label(b))
    FolderAsc => {
      let c = lex_compare(a.folder_path.to_lower(), b.folder_path.to_lower())
      if c != 0 {
        c
      } else {
        lex_compare(feed_label(a), feed_label(b))
      }
    }
    UrlAsc =>
      lex_compare(normalize_feed_url(a.xml_url), normalize_feed_url(b.xml_url))
  }
}

///|
/// Return a new array of `FlatFeed`s stably sorted by `by`.
pub fn sort_feeds(
  feeds : Array[FlatFeed],
  by~ : FeedSort = TitleAsc,
) -> Array[FlatFeed] {
  let copy : Array[FlatFeed] = []
  for f in feeds {
    copy.push(f)
  }
  let n = copy.length()
  let mut i = 1
  while i < n {
    let key = copy[i]
    let mut j = i - 1
    while j >= 0 && compare_feeds(copy[j], key, by) > 0 {
      copy[j + 1] = copy[j]
      j = j - 1
    }
    copy[j + 1] = key
    i = i + 1
  }
  copy
}

///|
/// Export all deduplicated feed `xmlUrl`s as a clean newline-separated plain text list,
/// ready for piping into RSS fetchers or CLI link checkers.
pub fn to_urls_txt(doc : OpmlDocument) -> String {
  let clean = deduplicate(doc)
  let out = StringBuilder()
  for f in flatten_feeds(clean) {
    out.write_string(f.xml_url + "\n")
  }
  out.to_string()
}
