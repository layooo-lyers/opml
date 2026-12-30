///|
fn lex_compare_ci(a : String, b : String) -> Int32 {
  let ca = a.to_lower().to_array()
  let cb = b.to_lower().to_array()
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
fn sort_outlines(outlines : Array[@opml.Outline]) -> Array[@opml.Outline] {
  let sorted : Array[@opml.Outline] = []
  for node in outlines {
    let next_children = if node.children.length() > 0 {
      sort_outlines(node.children)
    } else {
      node.children
    }
    sorted.push({ ..node, children: next_children, })
  }
  let n = sorted.length()
  let mut i = 1
  while i < n {
    let key = sorted[i]
    let key_name = key.display_name()
    let mut j = i - 1
    while j >= 0 && lex_compare_ci(sorted[j].display_name(), key_name) > 0 {
      sorted[j + 1] = sorted[j]
      j = j - 1
    }
    sorted[j + 1] = key
    i = i + 1
  }
  sorted
}

///|
fn json_escape(s : String) -> String {
  let out = StringBuilder()
  for ch in s {
    match ch {
      '"' => out.write_string("\\\"")
      '\\' => out.write_string("\\\\")
      '\n' => out.write_string("\\n")
      '\r' => out.write_string("\\r")
      '\t' => out.write_string("\\t")
      _ => {
        let code = ch.to_int()
        if code < 0x20 {
          out.write_string("\\u00")
          let hi = (code >> 4) & 0xF
          let lo = code & 0xF
          let hex = "0123456789abcdef".to_array()
          out.write_char(hex[hi])
          out.write_char(hex[lo])
        } else {
          out.write_char(ch)
        }
      }
    }
  }
  out.to_string()
}

///|
fn json_str(s : String) -> String {
  "\"" + json_escape(s) + "\""
}

///|
/// Convert OPML XML to `opml`, `json`, `markdown`, `csv`, or `urls`,
/// with optional URL deduplication and alphabetical sorting.
#export_name("opml_convert")
pub fn opml_convert(
  input : String,
  format : String,
  dedup : Bool,
  sort : Bool,
) -> String {
  let parsed = @opml.parse_and_validate(input)
  let mut doc = parsed.document
  if dedup {
    doc = @opml.deduplicate(doc)
  }
  if sort {
    doc = { ..doc, outlines: sort_outlines(doc.outlines), }
  }
  match format.trim().to_lower().to_owned() {
    "opml" => @opml.format_opml(doc)
    "json" => @opml.to_json(doc)
    "markdown" | "md" => @opml.to_markdown(doc)
    "csv" => @opml.to_csv(doc)
    "urls" | "txt" => @opml.to_urls_txt(doc)
    _ => @opml.format_opml(doc)
  }
}

///|
/// Validate OPML XML and return a JSON payload containing `ok`, `issues`, `stats`, and `duplicates`.
#export_name("opml_validate_json")
pub fn opml_validate_json(input : String) -> String {
  let parsed = @opml.parse_and_validate(input)
  let doc = parsed.document
  let raw_feeds = @opml.flatten_feeds(doc)
  let clean_doc = @opml.deduplicate(doc)
  let unique_feeds = @opml.flatten_feeds(clean_doc)
  let dup_groups = @opml.find_duplicates(doc)
  let folders = @opml.summarize_by_folder(doc)

  let mut errors = 0
  let mut warnings = 0
  for d in parsed.diagnostics {
    match d.severity {
      @opml.Severity::Error => errors = errors + 1
      @opml.Severity::Warning => warnings = warnings + 1
    }
  }

  let out = StringBuilder()
  out.write_string("{\"ok\":")
  out.write_string(if errors == 0 { "true" } else { "false" })
  out.write_string(",\"issues\":[")
  let mut i = 0
  while i < parsed.diagnostics.length() {
    if i > 0 {
      out.write_char(',')
    }
    let d = parsed.diagnostics[i]
    let sev = match d.severity {
      @opml.Severity::Error => "error"
      @opml.Severity::Warning => "warning"
    }
    out.write_string(
      "{\"severity\":" +
      json_str(sev) +
      ",\"code\":" +
      json_str(d.code) +
      ",\"line\":" +
      d.line.to_string() +
      ",\"message\":" +
      json_str(d.message) +
      "}",
    )
    i = i + 1
  }
  out.write_string("],\"stats\":{\"title\":")
  out.write_string(json_str(doc.head.title.trim().to_owned()))
  out.write_string(",\"version\":")
  out.write_string(json_str(doc.version))
  out.write_string(",\"owner\":")
  out.write_string(json_str(doc.head.owner_name.trim().to_owned()))
  out.write_string(",\"raw_feeds\":")
  out.write_string(raw_feeds.length().to_string())
  out.write_string(",\"unique_feeds\":")
  out.write_string(unique_feeds.length().to_string())
  out.write_string(",\"duplicate_groups\":")
  out.write_string(dup_groups.length().to_string())
  out.write_string(",\"error_count\":")
  out.write_string(errors.to_string())
  out.write_string(",\"warning_count\":")
  out.write_string(warnings.to_string())
  out.write_string(",\"folders\":[")
  let mut fi = 0
  while fi < folders.length() {
    if fi > 0 {
      out.write_char(',')
    }
    let f = folders[fi]
    out.write_string(
      "{\"folder\":" +
      json_str(f.folder) +
      ",\"feed_count\":" +
      f.feed_count.to_string() +
      "}",
    )
    fi = fi + 1
  }
  out.write_string("]},\"duplicates\":[")
  let mut di = 0
  while di < dup_groups.length() {
    if di > 0 {
      out.write_char(',')
    }
    let g = dup_groups[di]
    out.write_string("{\"url\":" + json_str(g.normalized_url) + ",\"lines\":[")
    let mut li = 0
    while li < g.lines.length() {
      if li > 0 {
        out.write_char(',')
      }
      out.write_string(g.lines[li].to_string())
      li = li + 1
    }
    out.write_string("],\"folders\":[")
    let mut gi = 0
    while gi < g.folders.length() {
      if gi > 0 {
        out.write_char(',')
      }
      out.write_string(json_str(g.folders[gi]))
      gi = gi + 1
    }
    out.write_string("]}")
    di = di + 1
  }
  out.write_string("]}")
  out.to_string()
}
