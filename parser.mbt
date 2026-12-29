///|
fn is_ws(ch : Char) -> Bool {
  ch == ' ' || ch == '\t' || ch == '\r' || ch == '\n'
}

///|
fn is_name_char(ch : Char) -> Bool {
  (ch >= 'a' && ch <= 'z') ||
  (ch >= 'A' && ch <= 'Z') ||
  (ch >= '0' && ch <= '9') ||
  ch == '_' ||
  ch == '-' ||
  ch == ':' ||
  ch == '.'
}

///|
fn parse_dec_int(s : String) -> Int32? {
  if s.length() == 0 {
    return None
  }
  let mut acc = 0
  for ch in s {
    if ch < '0' || ch > '9' {
      return None
    }
    acc = acc * 10 + (ch.to_int() - '0'.to_int())
  }
  Some(acc)
}

///|
fn parse_hex_int(s : String) -> Int32? {
  if s.length() == 0 {
    return None
  }
  let mut acc = 0
  for ch in s {
    let v = if ch >= '0' && ch <= '9' {
      ch.to_int() - '0'.to_int()
    } else if ch >= 'a' && ch <= 'f' {
      10 + (ch.to_int() - 'a'.to_int())
    } else if ch >= 'A' && ch <= 'F' {
      10 + (ch.to_int() - 'A'.to_int())
    } else {
      return None
    }
    acc = acc * 16 + v
  }
  Some(acc)
}

///|
/// Decode standard XML character entities (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`, `&#...;`, `&#x...;`).
pub fn decode_xml_entities(s : String) -> String {
  let chars = s.to_array()
  let len = chars.length()
  let out = StringBuilder()
  let mut i = 0
  while i < len {
    if chars[i] == '&' {
      let mut j = i + 1
      while j < len && chars[j] != ';' && j - i <= 12 {
        j = j + 1
      }
      if j < len && chars[j] == ';' {
        let ent = s.clamped_view(start=i + 1, end=j).to_owned()
        let decoded : Char? = match ent {
          "amp" => Some('&')
          "lt" => Some('<')
          "gt" => Some('>')
          "quot" => Some('"')
          "apos" => Some('\'')
          _ =>
            if ent.has_prefix("#x") || ent.has_prefix("#X") {
              match parse_hex_int(ent.clamped_view(start=2).to_owned()) {
                Some(cp) if cp > 0 && cp <= 0x10FFFF =>
                  Some(Int32::unsafe_to_char(cp))
                _ => None
              }
            } else if ent.has_prefix("#") {
              match parse_dec_int(ent.clamped_view(start=1).to_owned()) {
                Some(cp) if cp > 0 && cp <= 0x10FFFF =>
                  Some(Int32::unsafe_to_char(cp))
                _ => None
              }
            } else {
              None
            }
        }
        match decoded {
          Some(ch) => {
            out.write_char(ch)
            i = j + 1
            continue
          }
          None => ()
        }
      }
    }
    out.write_char(chars[i])
    i = i + 1
  }
  out.to_string()
}

///|
priv struct XmlCursor {
  chars : Array[Char]
  len : Int32
  mut pos : Int32
  mut line : Int32
}

///|
fn XmlCursor::new(input : String) -> XmlCursor {
  let cleaned = if input.has_prefix("\u{feff}") {
    input.clamped_view(start=1).to_owned()
  } else {
    input
  }
  let chars = cleaned.to_array()
  { chars, len: chars.length(), pos: 0, line: 1, }
}

///|
fn XmlCursor::peek(self : XmlCursor) -> Char? {
  if self.pos < self.len {
    Some(self.chars[self.pos])
  } else {
    None
  }
}

///|
fn XmlCursor::advance(self : XmlCursor) -> Char? {
  if self.pos < self.len {
    let ch = self.chars[self.pos]
    self.pos = self.pos + 1
    if ch == '\n' {
      self.line = self.line + 1
    }
    Some(ch)
  } else {
    None
  }
}

///|
fn XmlCursor::starts_with(self : XmlCursor, lit : String) -> Bool {
  let lc = lit.to_array()
  if self.pos + lc.length() > self.len {
    return false
  }
  for i, ch in lc {
    if self.chars[self.pos + i] != ch {
      return false
    }
  }
  true
}

///|
fn XmlCursor::skip_ws(self : XmlCursor) -> Unit {
  while self.pos < self.len && is_ws(self.chars[self.pos]) {
    let _ = self.advance()
  }
}

///|
fn XmlCursor::skip_until(self : XmlCursor, end_lit : String) -> Bool {
  let lc = end_lit.to_array()
  while self.pos < self.len {
    if self.starts_with(end_lit) {
      for _ in 0..<lc.length() {
        let _ = self.advance()
      }
      return true
    }
    let _ = self.advance()
  }
  false
}

///|
fn XmlCursor::read_name(self : XmlCursor) -> String {
  let buf = StringBuilder()
  while self.pos < self.len && is_name_char(self.chars[self.pos]) {
    match self.advance() {
      Some(ch) => buf.write_char(ch)
      None => break
    }
  }
  buf.to_string()
}

///|
fn XmlCursor::read_attrs(
  self : XmlCursor,
  diags : Array[Diagnostic],
) -> (Array[Attr], Bool) {
  let attrs : Array[Attr] = []
  let mut self_closing = false
  while self.pos < self.len {
    self.skip_ws()
    if self.starts_with("/>") {
      let _ = self.advance()
      let _ = self.advance()
      self_closing = true
      break
    }
    match self.peek() {
      Some('>') => {
        let _ = self.advance()
        break
      }
      None => break
      Some(_) => ()
    }
    let attr_line = self.line
    let name = self.read_name()
    if name.length() == 0 {
      let _ = self.advance()
      continue
    }
    self.skip_ws()
    let mut val = ""
    if self.peek() == Some('=') {
      let _ = self.advance()
      self.skip_ws()
      match self.peek() {
        Some(q) if q == '"' || q == '\'' => {
          let _ = self.advance()
          let vbuf = StringBuilder()
          while self.pos < self.len {
            match self.advance() {
              Some(ch) if ch == q => break
              Some(ch) => vbuf.write_char(ch)
              None => {
                diags.push({
                  severity: Error,
                  code: "UNCLOSED_ATTR",
                  line: attr_line,
                  message: "Unclosed attribute value for '" + name + "'.",
                })
                break
              }
            }
          }
          val = decode_xml_entities(vbuf.to_string())
        }
        _ => {
          let vbuf = StringBuilder()
          while self.pos < self.len {
            match self.peek() {
              Some(ch) if !is_ws(ch) && ch != '>' && ch != '/' => {
                let _ = self.advance()
                vbuf.write_char(ch)
              }
              _ => break
            }
          }
          val = decode_xml_entities(vbuf.to_string())
        }
      }
    }
    attrs.push({ name, value: val, })
  }
  (attrs, self_closing)
}

///|
fn XmlCursor::read_text_until_close(
  self : XmlCursor,
  tag_lower : String,
) -> String {
  let buf = StringBuilder()
  while self.pos < self.len {
    if self.starts_with("<![CDATA[") {
      for _ in 0..<9 {
        let _ = self.advance()
      }
      while self.pos < self.len && !self.starts_with("]]>") {
        match self.advance() {
          Some(ch) => buf.write_char(ch)
          None => break
        }
      }
      if self.starts_with("]]>") {
        for _ in 0..<3 {
          let _ = self.advance()
        }
      }
      continue
    }
    if self.starts_with("</") {
      let save_pos = self.pos
      let save_line = self.line
      let _ = self.advance()
      let _ = self.advance()
      self.skip_ws()
      let close_name = self.read_name().to_lower()
      self.skip_ws()
      if close_name == tag_lower && self.peek() == Some('>') {
        let _ = self.advance()
        break
      } else {
        self.pos = save_pos
        self.line = save_line
      }
    }
    match self.advance() {
      Some(ch) => buf.write_char(ch)
      None => break
    }
  }
  decode_xml_entities(buf.to_string()).trim().to_owned()
}

///|
fn build_outline_from_attrs(attrs : Array[Attr], line : Int32) -> Outline {
  let mut text = ""
  let mut title = ""
  let mut outline_type = ""
  let mut xml_url = ""
  let mut html_url = ""
  let mut description = ""
  let mut category = ""
  let mut language = ""
  let mut version = ""
  let mut created = ""
  let extra_attrs : Array[Attr] = []

  for a in attrs {
    match a.name.to_lower() {
      "text" => text = a.value
      "title" => title = a.value
      "type" => outline_type = a.value
      "xmlurl" => xml_url = a.value
      "htmlurl" => html_url = a.value
      "description" => description = a.value
      "category" => category = a.value
      "language" => language = a.value
      "version" => version = a.value
      "created" => created = a.value
      _ => extra_attrs.push(a)
    }
  }
  {
    text,
    title,
    outline_type,
    xml_url,
    html_url,
    description,
    category,
    language,
    version,
    created,
    extra_attrs,
    children: [],
    line,
  }
}

///|
/// Parse an OPML 1.0 / 2.0 XML document into a structured `OpmlDocument`.
/// Handles UTF-8 BOM, XML declarations, comments, CDATA, nested `<outline>` trees,
/// and collects line-accurate `Diagnostic` items without panicking.
pub fn parse(input : String) -> ParseResult {
  let cur = XmlCursor::new(input)
  let diags : Array[Diagnostic] = []
  let mut doc_version = ""
  let mut saw_opml = false
  let mut saw_body = false
  let mut head_title = ""
  let mut date_created = ""
  let mut date_modified = ""
  let mut owner_name = ""
  let mut owner_email = ""
  let mut owner_id = ""
  let mut docs = ""
  let mut expansion_state = ""
  let mut vert_scroll_state = ""

  let root_outlines : Array[Outline] = []
  let stack : Array[Outline] = []
  let mut in_head = false
  let mut in_body = false

  while cur.pos < cur.len {
    cur.skip_ws()
    if cur.pos >= cur.len {
      break
    }
    if cur.starts_with("<!--") {
      let start_l = cur.line
      for _ in 0..<4 {
        let _ = cur.advance()
      }
      if !cur.skip_until("-->") {
        diags.push({
          severity: Error,
          code: "UNCLOSED_COMMENT",
          line: start_l,
          message: "Unclosed XML comment.",
        })
      }
      continue
    }
    if cur.starts_with("<?") {
      let _ = cur.advance()
      let _ = cur.advance()
      let _ = cur.skip_until("?>")
      continue
    }
    if cur.starts_with("<!") {
      let _ = cur.advance()
      let _ = cur.advance()
      let _ = cur.skip_until(">")
      continue
    }
    if cur.starts_with("</") {
      let close_line = cur.line
      let _ = cur.advance()
      let _ = cur.advance()
      cur.skip_ws()
      let close_name = cur.read_name().to_lower()
      let _ = cur.skip_until(">")
      if close_name == "head" {
        in_head = false
      } else if close_name == "body" {
        in_body = false
      } else if close_name == "outline" {
        if stack.length() > 0 {
          let finished = stack.pop().unwrap()
          if stack.length() > 0 {
            stack[stack.length() - 1].children.push(finished)
          } else {
            root_outlines.push(finished)
          }
        } else {
          diags.push({
            severity: Warning,
            code: "STRAY_CLOSING_TAG",
            line: close_line,
            message: "Unexpected </outline> closing tag with empty stack.",
          })
        }
      }
      continue
    }
    if cur.peek() == Some('<') {
      let tag_line = cur.line
      let _ = cur.advance()
      cur.skip_ws()
      let tag_name = cur.read_name().to_lower()
      let (attrs, self_closing) = cur.read_attrs(diags)
      if tag_name == "opml" {
        saw_opml = true
        for a in attrs {
          if a.name.to_lower() == "version" {
            doc_version = a.value.trim().to_owned()
          }
        }
      } else if tag_name == "head" {
        if !self_closing {
          in_head = true
        }
      } else if tag_name == "body" {
        saw_body = true
        if !self_closing {
          in_body = true
        }
      } else if in_head && !self_closing {
        let text_val = cur.read_text_until_close(tag_name)
        match tag_name {
          "title" => head_title = text_val
          "datecreated" => date_created = text_val
          "datemodified" => date_modified = text_val
          "ownername" => owner_name = text_val
          "owneremail" => owner_email = text_val
          "ownerid" => owner_id = text_val
          "docs" => docs = text_val
          "expansionstate" => expansion_state = text_val
          "vertscrollstate" => vert_scroll_state = text_val
          _ => ()
        }
      } else if tag_name == "outline" {
        if !in_body {
          diags.push({
            severity: Warning,
            code: "OUTLINE_OUTSIDE_BODY",
            line: tag_line,
            message: "<outline> appeared outside <body>.",
          })
        }
        let node = build_outline_from_attrs(attrs, tag_line)
        if self_closing {
          if stack.length() > 0 {
            stack[stack.length() - 1].children.push(node)
          } else {
            root_outlines.push(node)
          }
        } else {
          stack.push(node)
        }
      }
      continue
    }
    // Skip stray text outside head tags
    let _ = cur.advance()
  }

  // Unwind any unclosed <outline> tags with warnings
  while stack.length() > 0 {
    let dangling = stack.pop().unwrap()
    diags.push({
      severity: Error,
      code: "UNCLOSED_OUTLINE",
      line: dangling.line,
      message: "Unclosed <outline> tag starting at line " +
      dangling.line.to_string() +
      ".",
    })
    if stack.length() > 0 {
      stack[stack.length() - 1].children.push(dangling)
    } else {
      root_outlines.push(dangling)
    }
  }

  if input.trim().length() > 0 {
    if !saw_opml {
      diags.push({
        severity: Error,
        code: "MISSING_OPML_ROOT",
        line: 1,
        message: "Document is missing <opml> root element.",
      })
    }
    if !saw_body {
      diags.push({
        severity: Error,
        code: "MISSING_BODY",
        line: 1,
        message: "OPML document is missing <body> element.",
      })
    }
  }

  let head : OpmlHead = {
    title: head_title,
    date_created,
    date_modified,
    owner_name,
    owner_email,
    owner_id,
    docs,
    expansion_state,
    vert_scroll_state,
  }
  {
    document: { version: doc_version, head, outlines: root_outlines, },
    diagnostics: diags,
  }
}
