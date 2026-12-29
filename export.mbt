///|
fn xml_escape(s : String) -> String {
  let buf = StringBuilder()
  for ch in s {
    match ch {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      '\'' => buf.write_string("&apos;")
      _ => buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn write_indent(out : StringBuilder, depth : Int32) -> Unit {
  for _ in 0..<depth {
    out.write_string("  ")
  }
}

///|
fn write_attr(out : StringBuilder, name : String, val : String) -> Unit {
  if val.length() > 0 {
    out.write_string(" " + name + "=\"" + xml_escape(val) + "\"")
  }
}

///|
fn format_outline_rec(
  out : StringBuilder,
  node : Outline,
  depth : Int32,
) -> Unit {
  write_indent(out, depth)
  out.write_string("<outline text=\"" + xml_escape(node.text) + "\"")
  write_attr(out, "title", node.title)
  write_attr(out, "type", node.outline_type)
  write_attr(out, "xmlUrl", node.xml_url)
  write_attr(out, "htmlUrl", node.html_url)
  write_attr(out, "description", node.description)
  write_attr(out, "category", node.category)
  write_attr(out, "language", node.language)
  write_attr(out, "version", node.version)
  write_attr(out, "created", node.created)
  for a in node.extra_attrs {
    write_attr(out, a.name, a.value)
  }
  if node.children.length() == 0 {
    out.write_string("/>\n")
  } else {
    out.write_string(">\n")
    for ch in node.children {
      format_outline_rec(out, ch, depth + 1)
    }
    write_indent(out, depth)
    out.write_string("</outline>\n")
  }
}

///|
/// Serialize an `OpmlDocument` into clean, indented OPML 2.0 XML for lossless round-trip.
pub fn format_opml(doc : OpmlDocument) -> String {
  let out = StringBuilder()
  let ver = if doc.version.length() > 0 { doc.version } else { "2.0" }
  out.write_string("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n")
  out.write_string("<opml version=\"" + xml_escape(ver) + "\">\n")
  out.write_string("  <head>\n")
  let h = doc.head
  if h.title.length() > 0 {
    out.write_string("    <title>" + xml_escape(h.title) + "</title>\n")
  }
  if h.date_created.length() > 0 {
    out.write_string(
      "    <dateCreated>" + xml_escape(h.date_created) + "</dateCreated>\n",
    )
  }
  if h.date_modified.length() > 0 {
    out.write_string(
      "    <dateModified>" + xml_escape(h.date_modified) + "</dateModified>\n",
    )
  }
  if h.owner_name.length() > 0 {
    out.write_string(
      "    <ownerName>" + xml_escape(h.owner_name) + "</ownerName>\n",
    )
  }
  if h.owner_email.length() > 0 {
    out.write_string(
      "    <ownerEmail>" + xml_escape(h.owner_email) + "</ownerEmail>\n",
    )
  }
  if h.owner_id.length() > 0 {
    out.write_string("    <ownerId>" + xml_escape(h.owner_id) + "</ownerId>\n")
  }
  if h.docs.length() > 0 {
    out.write_string("    <docs>" + xml_escape(h.docs) + "</docs>\n")
  }
  out.write_string("  </head>\n")
  out.write_string("  <body>\n")
  for node in doc.outlines {
    format_outline_rec(out, node, 2)
  }
  out.write_string("  </body>\n")
  out.write_string("</opml>\n")
  out.to_string()
}

///|
fn json_escape(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn outline_to_json(out : StringBuilder, node : Outline) -> Unit {
  out.write_string("{\"text\":")
  out.write_string(json_escape(node.text))
  out.write_string(",\"title\":")
  out.write_string(json_escape(node.title))
  out.write_string(",\"type\":")
  out.write_string(json_escape(node.outline_type))
  out.write_string(",\"xmlUrl\":")
  out.write_string(json_escape(node.xml_url))
  out.write_string(",\"htmlUrl\":")
  out.write_string(json_escape(node.html_url))
  out.write_string(",\"children\":[")
  for i, ch in node.children {
    if i > 0 {
      out.write_char(',')
    }
    outline_to_json(out, ch)
  }
  out.write_string("]}")
}

///|
/// Export an `OpmlDocument` to RFC 8259 compliant JSON preserving nested folder structure.
pub fn to_json(doc : OpmlDocument) -> String {
  let out = StringBuilder()
  out.write_string("{\"version\":")
  out.write_string(json_escape(doc.version))
  out.write_string(",\"title\":")
  out.write_string(json_escape(doc.head.title))
  out.write_string(",\"outlines\":[")
  for i, node in doc.outlines {
    if i > 0 {
      out.write_char(',')
    }
    outline_to_json(out, node)
  }
  out.write_string("]}")
  out.to_string()
}

///|
fn md_outline_rec(out : StringBuilder, node : Outline, depth : Int32) -> Unit {
  write_indent(out, depth)
  let label = node.display_name()
  if node.is_feed() {
    if node.html_url.length() > 0 {
      out.write_string(
        "- [" +
        label +
        "](" +
        node.html_url +
        ") ([RSS](" +
        node.xml_url +
        "))\n",
      )
    } else {
      out.write_string("- [" + label + "](" + node.xml_url + ")\n")
    }
  } else {
    out.write_string("- **" + label + "**\n")
  }
  for ch in node.children {
    md_outline_rec(out, ch, depth + 1)
  }
}

///|
/// Export an `OpmlDocument` as a clean Markdown nested subscription list (Awesome-list style).
pub fn to_markdown(doc : OpmlDocument) -> String {
  let out = StringBuilder()
  if doc.head.title.length() > 0 {
    out.write_string("# " + doc.head.title + "\n\n")
  }
  for node in doc.outlines {
    md_outline_rec(out, node, 0)
  }
  out.to_string()
}

///|
fn csv_escape(field : String) -> String {
  let mut needs_quote = false
  for ch in field {
    if ch == ',' || ch == '"' || ch == '\n' || ch == '\r' {
      needs_quote = true
      break
    }
  }
  if !needs_quote {
    return field
  }
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in field {
    if ch == '"' {
      buf.write_string("\"\"")
    } else {
      buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
/// Export flattened RSS/podcast feeds to RFC 4180 CSV format.
pub fn to_csv(doc : OpmlDocument) -> String {
  let out = StringBuilder()
  out.write_string("folder,title,type,xml_url,html_url,category,description\n")
  for f in flatten_feeds(doc) {
    let label = if f.title.length() > 0 { f.title } else { f.text }
    let row = [
      f.folder_path,
      label,
      f.outline_type,
      f.xml_url,
      f.html_url,
      f.category,
      f.description,
    ]
    for i, cell in row {
      if i > 0 {
        out.write_char(',')
      }
      out.write_string(csv_escape(cell))
    }
    out.write_char('\n')
  }
  out.to_string()
}
