///|
/// Normalize a feed URL for deterministic deduplication (trim, lowercase scheme/host,
/// strip trailing `/`).
pub fn normalize_feed_url(raw : String) -> String {
  let mut s = raw.trim().to_owned()
  if s.length() == 0 {
    return ""
  }
  // Lowercase scheme and host portion while preserving path case
  let chars = s.to_array()
  let len = chars.length()
  let mut scheme_end = -1
  let mut i = 0
  while i + 2 < len {
    if chars[i] == ':' && chars[i + 1] == '/' && chars[i + 2] == '/' {
      scheme_end = i + 3
      break
    }
    i = i + 1
  }
  if scheme_end > 0 {
    let mut path_start = scheme_end
    while path_start < len &&
          chars[path_start] != '/' &&
          chars[path_start] != '?' {
      path_start = path_start + 1
    }
    let head = s.clamped_view(start=0, end=path_start).to_lower().to_owned()
    let tail = s.clamped_view(start=path_start).to_owned()
    s = head + tail
  } else {
    s = s.to_lower()
  }
  if s.has_suffix("/") && s.length() > 1 {
    s = s.clamped_view(start=0, end=s.length() - 1).to_owned()
  }
  s
}

///|
fn is_valid_http_url(url : String) -> Bool {
  let low = url.trim().to_lower().to_owned()
  (low.has_prefix("http://") && low.length() > 7) ||
  (low.has_prefix("https://") && low.length() > 8)
}

///|
fn validate_outline_rec(node : Outline, diags : Array[Diagnostic]) -> Unit {
  if node.text.trim().length() == 0 {
    diags.push({
      severity: Error,
      code: "MISSING_TEXT_ATTR",
      line: node.line,
      message: "OPML 2.0 requires a non-empty 'text' attribute on <outline>.",
    })
  }
  let tlow = node.outline_type.trim().to_lower().to_owned()
  if (tlow == "rss" || tlow == "atom") && node.xml_url.trim().length() == 0 {
    diags.push({
      severity: Error,
      code: "MISSING_XML_URL",
      line: node.line,
      message: "Feed <outline type=\"" +
      node.outline_type +
      "\"> is missing 'xmlUrl'.",
    })
  }
  if node.xml_url.trim().length() > 0 && !is_valid_http_url(node.xml_url) {
    diags.push({
      severity: Error,
      code: "INVALID_XML_URL",
      line: node.line,
      message: "Invalid xmlUrl (expected http:// or https://): " + node.xml_url,
    })
  }
  if node.html_url.trim().length() > 0 && !is_valid_http_url(node.html_url) {
    diags.push({
      severity: Warning,
      code: "INVALID_HTML_URL",
      line: node.line,
      message: "Invalid htmlUrl (expected http:// or https://): " +
      node.html_url,
    })
  }
  for child in node.children {
    validate_outline_rec(child, diags)
  }
}

///|
/// Validate OPML 1.0/2.0 specification rules across the entire document tree.
pub fn validate(doc : OpmlDocument) -> Array[Diagnostic] {
  let diags : Array[Diagnostic] = []
  if doc.version.length() > 0 &&
    doc.version != "1.0" &&
    doc.version != "1.1" &&
    doc.version != "2.0" {
    diags.push({
      severity: Warning,
      code: "UNSUPPORTED_VERSION",
      line: 1,
      message: "Unusual OPML version attribute: " + doc.version,
    })
  }
  for node in doc.outlines {
    validate_outline_rec(node, diags)
  }
  diags
}

///|
fn flatten_rec(
  nodes : Array[Outline],
  prefix : String,
  out : Array[FlatFeed],
) -> Unit {
  for node in nodes {
    if node.is_feed() {
      out.push({
        folder_path: prefix,
        text: node.text,
        title: node.title,
        outline_type: node.outline_type,
        xml_url: node.xml_url,
        html_url: node.html_url,
        description: node.description,
        category: node.category,
        line: node.line,
      })
    }
    if node.children.length() > 0 {
      let label = node.display_name()
      let next_prefix = if prefix.length() == 0 {
        label
      } else if label.length() == 0 {
        prefix
      } else {
        prefix + "/" + label
      }
      flatten_rec(node.children, next_prefix, out)
    }
  }
}

///|
/// Flatten all subscription feeds in `doc` into a flat list with ancestor `folder_path`.
pub fn flatten_feeds(doc : OpmlDocument) -> Array[FlatFeed] {
  let out : Array[FlatFeed] = []
  flatten_rec(doc.outlines, "", out)
  out
}

///|
/// Detect duplicate RSS/podcast feed subscriptions sharing the same normalized `xmlUrl`.
pub fn find_duplicates(doc : OpmlDocument) -> Array[DuplicateFeedGroup] {
  let feeds = flatten_feeds(doc)
  let groups : Map[String, DuplicateFeedGroup] = Map([])
  let order : Array[String] = []
  for f in feeds {
    let key = normalize_feed_url(f.xml_url)
    if key.length() == 0 {
      continue
    }
    match groups.get(key) {
      Some(g) => {
        g.lines.push(f.line)
        g.folders.push(f.folder_path)
      }
      None => {
        groups.set(key, {
          normalized_url: key,
          lines: [f.line],
          folders: [f.folder_path],
        })
        order.push(key)
      }
    }
  }
  let out : Array[DuplicateFeedGroup] = []
  for k in order {
    match groups.get(k) {
      Some(g) => if g.lines.length() >= 2 { out.push(g) }
      None => ()
    }
  }
  out
}

///|
fn dedup_nodes_rec(
  nodes : Array[Outline],
  seen : Map[String, Bool],
) -> Array[Outline] {
  let out : Array[Outline] = []
  for node in nodes {
    let new_children = dedup_nodes_rec(node.children, seen)
    if node.is_feed() {
      let key = normalize_feed_url(node.xml_url)
      if seen.get(key) is Some(_) {
        continue
      }
      seen.set(key, true)
      out.push({ ..node, children: new_children, })
    } else if new_children.length() > 0 || node.children.length() == 0 {
      out.push({ ..node, children: new_children, })
    }
  }
  out
}

///|
/// Return a new `OpmlDocument` with duplicate feed URLs removed while preserving folder structure.
pub fn deduplicate(doc : OpmlDocument) -> OpmlDocument {
  let seen : Map[String, Bool] = Map([])
  let cleaned = dedup_nodes_rec(doc.outlines, seen)
  { version: doc.version, head: doc.head, outlines: cleaned, }
}

///|
/// Merge multiple OPML documents (e.g. Feedly + Inoreader + Apple Podcasts exports)
/// into one unified OPML 2.0 document, optionally deduplicating feed URLs.
pub fn merge_documents(
  docs : Array[OpmlDocument],
  title~ : String = "Merged Subscriptions",
  deduplicate_feeds~ : Bool = true,
) -> OpmlDocument {
  let all_outlines : Array[Outline] = []
  for doc in docs {
    for node in doc.outlines {
      all_outlines.push(node)
    }
  }
  let head : OpmlHead = { ..OpmlHead::empty(), title, }
  let merged : OpmlDocument = { version: "2.0", head, outlines: all_outlines, }
  if deduplicate_feeds {
    deduplicate(merged)
  } else {
    merged
  }
}

///|
/// Summarize feed counts grouped by top-level folder path.
pub fn summarize_by_folder(doc : OpmlDocument) -> Array[FolderSummary] {
  let feeds = flatten_feeds(doc)
  let table : Map[String, Int32] = Map([])
  let order : Array[String] = []
  for f in feeds {
    let key = if f.folder_path.length() == 0 { "(Root)" } else { f.folder_path }
    match table.get(key) {
      Some(c) => table.set(key, c + 1)
      None => {
        table.set(key, 1)
        order.push(key)
      }
    }
  }
  let out : Array[FolderSummary] = []
  for k in order {
    match table.get(k) {
      Some(c) => out.push({ folder: k, feed_count: c, })
      None => ()
    }
  }
  out
}
