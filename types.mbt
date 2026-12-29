///|
/// Diagnostic severity level.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// Line-accurate diagnostic emitted during OPML XML parsing or specification validation.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  severity : Severity
  code : String
  line : Int32
  message : String
}

///|
/// Arbitrary custom XML attribute preserved losslessly on an `<outline>` node.
#derive(Eq, Debug)
pub(all) struct Attr {
  name : String
  value : String
}

///|
/// OPML `<head>` metadata section (OPML 1.0 / 2.0).
#derive(Eq, Debug)
pub(all) struct OpmlHead {
  title : String
  date_created : String
  date_modified : String
  owner_name : String
  owner_email : String
  owner_id : String
  docs : String
  expansion_state : String
  vert_scroll_state : String
}

///|
/// Return an empty `OpmlHead`.
pub fn OpmlHead::empty() -> OpmlHead {
  {
    title: "",
    date_created: "",
    date_modified: "",
    owner_name: "",
    owner_email: "",
    owner_id: "",
    docs: "",
    expansion_state: "",
    vert_scroll_state: "",
  }
}

///|
/// Recursive `<outline>` node in an OPML `<body>` tree.
#derive(Eq, Debug)
pub(all) struct Outline {
  text : String
  title : String
  outline_type : String
  xml_url : String
  html_url : String
  description : String
  category : String
  language : String
  version : String
  created : String
  extra_attrs : Array[Attr]
  children : Array[Outline]
  line : Int32
}

///|
/// Complete parsed OPML document.
#derive(Eq, Debug)
pub(all) struct OpmlDocument {
  version : String
  head : OpmlHead
  outlines : Array[Outline]
}

///|
/// Output of `parse` or `parse_and_validate`.
#derive(Eq, Debug)
pub(all) struct ParseResult {
  document : OpmlDocument
  diagnostics : Array[Diagnostic]
}

///|
/// Flattened RSS/podcast subscription feed entry with its ancestor folder path.
#derive(Eq, Debug)
pub(all) struct FlatFeed {
  folder_path : String
  text : String
  title : String
  outline_type : String
  xml_url : String
  html_url : String
  description : String
  category : String
  line : Int32
}

///|
/// Group of duplicate feed subscriptions sharing the same normalized `xmlUrl`.
#derive(Eq, Debug)
pub(all) struct DuplicateFeedGroup {
  normalized_url : String
  lines : Array[Int32]
  folders : Array[String]
}

///|
/// Subscription count grouped by top-level folder or category.
#derive(Eq, Debug)
pub(all) struct FolderSummary {
  folder : String
  feed_count : Int32
}

///|
/// Check whether an `<outline>` node represents a subscription feed (has non-empty `xmlUrl`).
pub fn Outline::is_feed(self : Outline) -> Bool {
  self.xml_url.trim().length() > 0
}

///|
/// Return the best display label for an `<outline>` (`title` if present, else `text`).
pub fn Outline::display_name(self : Outline) -> String {
  if self.title.trim().length() > 0 {
    self.title.trim().to_owned()
  } else {
    self.text.trim().to_owned()
  }
}
