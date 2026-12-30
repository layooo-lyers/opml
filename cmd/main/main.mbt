///|
fn build_cli() -> @argparse.Command {
  @argparse.Command(
    "opml",
    version="0.4.0",
    about="OPML 1.0/2.0 RSS & podcast subscription validator, deduplicator, and multi-format converter",
    arg_required_else_help=true,
    flags=[
      @argparse.FlagArg(
        "check",
        short='c',
        long="check",
        about="Validate OPML 2.0 structure and feed URLs (exit 1 on errors)",
      ),
      @argparse.FlagArg(
        "stats",
        short='s',
        long="stats",
        about="Print document statistics and folder summary",
      ),
      @argparse.FlagArg(
        "dedup",
        short='d',
        long="dedup",
        about="Deduplicate feeds by normalized xmlUrl",
      ),
      @argparse.FlagArg(
        "sort",
        long="sort",
        about="Sort folders and feeds alphabetically",
      ),
    ],
    options=[
      @argparse.OptionArg(
        "to",
        short='t',
        long="to",
        about="Output format: opml, json, markdown, csv, urls",
        default_values=["opml"],
      ),
      @argparse.OptionArg(
        "output",
        short='o',
        long="output",
        about="Write output to file path (or '-' for stdout)",
        allow_hyphen_values=true,
      ),
    ],
    positionals=[
      @argparse.PositionArg(
        "input",
        about="Input .opml file path (or '-' for stdin)",
        num_args=@argparse.ValueRange::single(),
        allow_hyphen_values=true,
      ),
    ],
  )
}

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
fn sort_document(doc : @opml.OpmlDocument) -> @opml.OpmlDocument {
  { ..doc, outlines: sort_outlines(doc.outlines), }
}

///|
async fn write_stdout(text : String) -> Unit {
  @stdio.stdout.write(@utf8.encode(text)) catch {
    _ => ()
  }
}

///|
async fn write_stderr(text : String) -> Unit {
  @stdio.stderr.write(@utf8.encode(text)) catch {
    _ => ()
  }
}

///|
fn format_diagnostics(
  diags : Array[@opml.Diagnostic],
) -> (Int32, Int32, String) {
  let out = StringBuilder()
  let mut errors = 0
  let mut warnings = 0
  for d in diags {
    let sev = match d.severity {
      @opml.Severity::Error => {
        errors = errors + 1
        "ERROR"
      }
      @opml.Severity::Warning => {
        warnings = warnings + 1
        "WARN"
      }
    }
    out.write_string("[\{sev}] \{d.code} (line \{d.line}): \{d.message}\n")
  }
  (errors, warnings, out.to_string())
}

///|
fn format_stats(
  doc : @opml.OpmlDocument,
  diags : Array[@opml.Diagnostic],
  raw_feed_count : Int32,
  dup_count : Int32,
) -> String {
  let out = StringBuilder()
  let title = if doc.head.title.trim().length() > 0 {
    doc.head.title.trim().to_owned()
  } else {
    "(Untitled)"
  }
  let feeds = @opml.flatten_feeds(doc)
  let folders = @opml.summarize_by_folder(doc)
  let mut errors = 0
  let mut warnings = 0
  for d in diags {
    match d.severity {
      @opml.Severity::Error => errors = errors + 1
      @opml.Severity::Warning => warnings = warnings + 1
    }
  }
  out.write_string("Title:      \{title}\n")
  out.write_string("Version:    OPML \{doc.version}\n")
  if doc.head.owner_name.trim().length() > 0 {
    out.write_string("Owner:      \{doc.head.owner_name.trim()}\n")
  }
  out.write_string("Feeds:      \{feeds.length()}")
  if raw_feed_count != feeds.length() {
    out.write_string(" (from \{raw_feed_count} before deduplication)")
  }
  out.write_string("\n")
  out.write_string("Folders:    \{folders.length()}\n")
  out.write_string("Duplicates: \{dup_count} group(s)\n")
  out.write_string("Validation: \{errors} error(s), \{warnings} warning(s)\n")
  if folders.length() > 0 {
    out.write_string("\nFolder Summary:\n")
    for fs in folders {
      out.write_string("  - \{fs.folder}: \{fs.feed_count}\n")
    }
  }
  out.to_string()
}

///|
async fn main {
  let cmd = build_cli()
  let raw_args = @env.args()
  let argv : Array[String] = []
  let mut idx = 1
  while idx < raw_args.length() {
    argv.push(raw_args[idx])
    idx = idx + 1
  }
  let matches = match cmd.parse_outcome(argv=argv[:]) {
    @argparse.ParseOutcome::Help(text) => {
      write_stdout(text + "\n")
      return
    }
    @argparse.ParseOutcome::Version(text) => {
      write_stdout(text + "\n")
      return
    }
    @argparse.ParseOutcome::Failed(err) => {
      write_stderr("error: \{err}\n")
      @env.exit(1)
    }
    @argparse.ParseOutcome::Parsed(m) => m
  }

  let input_path = match matches.values.get("input") {
    Some(arr) =>
      if arr.length() > 0 {
        arr[0]
      } else {
        write_stderr("error: missing input file path\n")
        @env.exit(1)
      }
    None => {
      write_stderr("error: missing input file path\n")
      @env.exit(1)
    }
  }

  let xml_input = if input_path == "-" {
    let bytes = @stdio.stdin.read_all() catch {
      _ => {
        write_stderr("error: failed to read from stdin\n")
        @env.exit(1)
      }
    }
    @utf8.decode_lossy(bytes)
  } else {
    @fs.read_text(input_path) catch {
      err => {
        write_stderr("error: failed to read '\{input_path}': \{err}\n")
        @env.exit(1)
      }
    }
  }

  let flag_check = matches.flags.get("check").unwrap_or(false)
  let flag_stats = matches.flags.get("stats").unwrap_or(false)
  let flag_dedup = matches.flags.get("dedup").unwrap_or(false)
  let flag_sort = matches.flags.get("sort").unwrap_or(false)
  let format = match matches.values.get("to") {
    Some(arr) => if arr.length() > 0 { arr[0].to_lower() } else { "opml" }
    None => "opml"
  }
  let output_path : String? = match matches.values.get("output") {
    Some(arr) => if arr.length() > 0 { Some(arr[0]) } else { None }
    None => None
  }

  let parsed = @opml.parse_and_validate(xml_input)
  let raw_feed_count = @opml.flatten_feeds(parsed.document).length()
  let dup_groups = @opml.find_duplicates(parsed.document)

  let mut doc = parsed.document
  if flag_dedup {
    doc = @opml.deduplicate(doc)
  }
  if flag_sort {
    doc = sort_document(doc)
  }

  let result_text = if flag_check {
    let (errors, warnings, report) = format_diagnostics(parsed.diagnostics)
    let summary = if errors == 0 {
      "OK: 0 error(s), \{warnings} warning(s), \{raw_feed_count} feed(s), \{dup_groups.length()} duplicate group(s)\n"
    } else {
      "FAILED: \{errors} error(s), \{warnings} warning(s)\n"
    }
    let full = report + summary
    if errors > 0 {
      write_stderr(full)
      @env.exit(1)
    }
    full
  } else if flag_stats {
    format_stats(doc, parsed.diagnostics, raw_feed_count, dup_groups.length())
  } else {
    match format {
      "opml" => @opml.format_opml(doc)
      "json" => @opml.to_json(doc) + "\n"
      "markdown" | "md" => @opml.to_markdown(doc)
      "csv" => @opml.to_csv(doc)
      "urls" | "txt" => @opml.to_urls_txt(doc)
      _ => {
        write_stderr(
          "error: unsupported output format '\{format}' (expected: opml, json, markdown, csv, urls)\n",
        )
        @env.exit(1)
      }
    }
  }

  match output_path {
    Some(path) if path != "-" =>
      @fs.write_text(path, result_text) catch {
        err => {
          write_stderr("error: failed to write '\{path}': \{err}\n")
          @env.exit(1)
        }
      }
    _ => write_stdout(result_text)
  }
}
