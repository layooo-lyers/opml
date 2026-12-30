function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP214layooo_2dlyers4opml10Diagnostic(param0, param1, param2, param3) {
  this.severity = param0;
  this.code = param1;
  this.line = param2;
  this.message = param3;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TP214layooo_2dlyers4opml8FlatFeed(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.folder_path = param0;
  this.text = param1;
  this.title = param2;
  this.outline_type = param3;
  this.xml_url = param4;
  this.html_url = param5;
  this.description = param6;
  this.category = param7;
  this.line = param8;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml8FlatFeedE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers4opml7Outline(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.text = param0;
  this.title = param1;
  this.outline_type = param2;
  this.xml_url = param3;
  this.html_url = param4;
  this.description = param5;
  this.category = param6;
  this.language = param7;
  this.version = param8;
  this.created = param9;
  this.extra_attrs = param10;
  this.children = param11;
  this.line = param12;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP214layooo_2dlyers4opml12OpmlDocument(param0, param1, param2) {
  this.version = param0;
  this.head = param1;
  this.outlines = param2;
}
function _M0TP214layooo_2dlyers4opml9XmlCursor(param0, param1, param2, param3) {
  this.chars = param0;
  this.len = param1;
  this.pos = param2;
  this.line = param3;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml4AttrE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers4opml4Attr(param0, param1) {
  this.name = param0;
  this.value = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers4opml8OpmlHead(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.title = param0;
  this.date_created = param1;
  this.date_modified = param2;
  this.owner_name = param3;
  this.owner_email = param4;
  this.owner_id = param5;
  this.docs = param6;
  this.expansion_state = param7;
  this.vert_scroll_state = param8;
}
function _M0TP214layooo_2dlyers4opml11ParseResult(param0, param1) {
  this.document = param0;
  this.diagnostics = param1;
}
function _M0TPB9ArrayViewGUsRP214layooo_2dlyers4opml18DuplicateFeedGroupEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers4opml18DuplicateFeedGroup(param0, param1, param2) {
  this.normalized_url = param0;
  this.lines = param1;
  this.folders = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml18DuplicateFeedGroupE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers4opml13FolderSummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers4opml13FolderSummary(param0, param1) {
  this.folder = param0;
  this.feed_count = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPC16string6String4trimN6recordS657 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP214layooo_2dlyers4opml20normalize__feed__urlN6recordS1000 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP214layooo_2dlyers4opml20is__valid__http__urlN6recordS1275 = new _M0TPC16string10StringView("http://", 0, 7);
var _M0FP214layooo_2dlyers4opml20is__valid__http__urlN6recordS1276 = new _M0TPC16string10StringView("https://", 0, 8);
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1079 = 38;
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1080 = 60;
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1081 = 62;
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1082 = 34;
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1083 = 39;
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1084 = new _M0TPC16string10StringView("#x", 0, 2);
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1085 = new _M0TPC16string10StringView("#X", 0, 2);
var _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1086 = new _M0TPC16string10StringView("#", 0, 1);
var _M0MP214layooo_2dlyers4opml9XmlCursor24read__text__until__closeN6constrS1189 = 62;
var _M0MP214layooo_2dlyers4opml9XmlCursor11read__attrsN6constrS1162 = 61;
var _M0MP214layooo_2dlyers4opml9XmlCursor3newN6recordS1120 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP214layooo_2dlyers4opml5parseN6constrS1227 = 60;
var _M0FP214layooo_2dlyers4opml5parseN6recordS1228 = new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "MISSING_OPML_ROOT", 1, "Document is missing <opml> root element.");
var _M0FP214layooo_2dlyers4opml5parseN6recordS1229 = new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "MISSING_BODY", 1, "OPML document is missing <body> element.");
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers4opml18DuplicateFeedGroupEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers4opml10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers4opml18DuplicateFeedGroupEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers4opml10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers4opml10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers4opml10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers4opml10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP214layooo_2dlyers4opml10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers4opml10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers4opml10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP214layooo_2dlyers4opml10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP214layooo_2dlyers4opml10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers4opml10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP214layooo_2dlyers4opml10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS657;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string10StringView9to__lower(self) {
  const _p = self.str;
  const _p$2 = self.start;
  const _p$3 = self.end;
  let _bind;
  let _tmp = _p$2;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$3) {
      let _p$6;
      let _p$7;
      _L: {
        const _p$8 = _p.charCodeAt(_p$4);
        if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
          const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
          if (_p$9 >= 56320 && _p$9 <= 57343) {
            const _tmp$3 = _p$4 + 2 | 0;
            const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          } else {
            const _tmp$3 = _p$4 + 1 | 0;
            const _p$10 = _p$8;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          }
        } else {
          const _tmp$3 = _p$4 + 1 | 0;
          const _p$9 = _p$8;
          _p$6 = _tmp$3;
          _p$7 = _p$9;
          break _L;
        }
      }
      if (_M0MPC14char4Char20is__ascii__uppercase(_p$7)) {
        _bind = _p$5;
        break;
      }
      _tmp = _p$6;
      const _p$8 = _p$7;
      _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      _bind = undefined;
      break;
    }
  }
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp$3 = _bind$4;
    while (true) {
      const _string_index = _tmp$3;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$4 = _string_index + 2 | 0;
              const _p$4 = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            } else {
              const _tmp$4 = _string_index + 1 | 0;
              const _p$4 = _bind$6;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            }
          } else {
            const _tmp$4 = _string_index + 1 | 0;
            const _p$4 = _bind$6;
            _decoded_next_string_index = _tmp$4;
            _decoded_char = _p$4;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$3 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = buf.val;
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC16option6OptionPB2Eq5equalGcE(self, other) {
  if (self === -1) {
    return other === -1;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === -1) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC15array5Array3popGRP214layooo_2dlyers4opml7OutlineE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MP214layooo_2dlyers4opml7Outline8is__feed(self) {
  const _bind = _M0MPC16string6String4trim(self.xml_url, undefined);
  return (_bind.end - _bind.start | 0) > 0;
}
function _M0MP214layooo_2dlyers4opml7Outline13display__name(self) {
  const _bind = _M0MPC16string6String4trim(self.title, undefined);
  if ((_bind.end - _bind.start | 0) > 0) {
    return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(self.title, undefined));
  } else {
    return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(self.text, undefined));
  }
}
function _M0FP214layooo_2dlyers4opml12flatten__rec(nodes, prefix, out) {
  const _bind = nodes.len;
  const _bind$2 = nodes.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const node = _bind$2[_];
      if (_M0MP214layooo_2dlyers4opml7Outline8is__feed(node)) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(out, new _M0TP214layooo_2dlyers4opml8FlatFeed(prefix, node.text, node.title, node.outline_type, node.xml_url, node.html_url, node.description, node.category, node.line));
      }
      if (node.children.len > 0) {
        const label = _M0MP214layooo_2dlyers4opml7Outline13display__name(node);
        const next_prefix = prefix.length === 0 ? label : label.length === 0 ? prefix : `${prefix}/${label}`;
        _M0FP214layooo_2dlyers4opml12flatten__rec(node.children, next_prefix, out);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP214layooo_2dlyers4opml14flatten__feeds(doc) {
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers4opml8FlatFeedE([], 0);
  _M0FP214layooo_2dlyers4opml12flatten__rec(doc.outlines, "", out);
  return out;
}
function _M0FP214layooo_2dlyers4opml20normalize__feed__url(raw) {
  let s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s.length === 0) {
    return "";
  }
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  let scheme_end = -1;
  let i = 0;
  while (true) {
    if ((i + 2 | 0) < len) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 58) {
        let _tmp$2;
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$2] === 47) {
          const _bind$3 = i + 2 | 0;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$3] === 47;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        scheme_end = i + 3 | 0;
        break;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (scheme_end > 0) {
    let path_start = scheme_end;
    while (true) {
      let _tmp;
      if (path_start < len) {
        let _tmp$2;
        const _bind = path_start;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] !== 47) {
          const _bind$2 = path_start;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] !== 63;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        path_start = path_start + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind = s;
    const _bind$2 = path_start;
    const _bind$3 = _bind.length;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$3, 0);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, 0, _bind$4, _bind$3, _bind$2);
    const head = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(new _M0TPC16string10StringView(_bind, _bind$4, _bind$5)));
    const _bind$6 = s;
    const _bind$7 = path_start;
    const _bind$8 = _bind$6.length;
    const _bind$9 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$6, 0, _bind$8, _bind$7);
    const tail = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind$6, _bind$9, _bind$8));
    s = `${head}${tail}`;
  } else {
    s = _M0MPC16string6String9to__lower(s);
  }
  if (_M0MPC16string6String11has__suffix(s, _M0FP214layooo_2dlyers4opml20normalize__feed__urlN6recordS1000) && s.length > 1) {
    const _bind = s;
    const _bind$2 = s.length - 1 | 0;
    const _bind$3 = _bind.length;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$3, 0);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, 0, _bind$4, _bind$3, _bind$2);
    s = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind, _bind$4, _bind$5));
  }
  return s;
}
function _M0FP214layooo_2dlyers4opml17dedup__nodes__rec(nodes, seen) {
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE([], 0);
  const _bind = nodes.len;
  const _bind$2 = nodes.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const node = _bind$2[_];
      _L: {
        const new_children = _M0FP214layooo_2dlyers4opml17dedup__nodes__rec(node.children, seen);
        if (_M0MP214layooo_2dlyers4opml7Outline8is__feed(node)) {
          const key = _M0FP214layooo_2dlyers4opml20normalize__feed__url(node.xml_url);
          const _bind$3 = _M0MPB3Map3getGsbE(seen, key);
          if (_bind$3 === -1) {
          } else {
            break _L;
          }
          _M0MPB3Map3setGsbE(seen, key, true);
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(out, new _M0TP214layooo_2dlyers4opml7Outline(node.text, node.title, node.outline_type, node.xml_url, node.html_url, node.description, node.category, node.language, node.version, node.created, node.extra_attrs, new_children, node.line));
        } else {
          if (new_children.len > 0 || node.children.len === 0) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(out, new _M0TP214layooo_2dlyers4opml7Outline(node.text, node.title, node.outline_type, node.xml_url, node.html_url, node.description, node.category, node.language, node.version, node.created, node.extra_attrs, new_children, node.line));
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers4opml11deduplicate(doc) {
  const _bind = [];
  const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const cleaned = _M0FP214layooo_2dlyers4opml17dedup__nodes__rec(doc.outlines, seen);
  return new _M0TP214layooo_2dlyers4opml12OpmlDocument(doc.version, doc.head, cleaned);
}
function _M0FP214layooo_2dlyers4opml13to__urls__txt(doc) {
  const clean = _M0FP214layooo_2dlyers4opml11deduplicate(doc);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0FP214layooo_2dlyers4opml14flatten__feeds(clean);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const _p = `${f.xml_url}\n`;
      out.val = `${out.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers4opml6is__ws(ch) {
  return ch === 32 || (ch === 9 || (ch === 13 || ch === 10));
}
function _M0FP214layooo_2dlyers4opml14is__name__char(ch) {
  return ch >= 97 && ch <= 122 || (ch >= 65 && ch <= 90 || (ch >= 48 && ch <= 57 || (ch === 95 || (ch === 45 || (ch === 58 || ch === 46)))));
}
function _M0FP214layooo_2dlyers4opml15parse__dec__int(s) {
  if (s.length === 0) {
    return undefined;
  }
  let acc = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char < 48 || _decoded_char > 57) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (_decoded_char - 48 | 0) | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP214layooo_2dlyers4opml15parse__hex__int(s) {
  if (s.length === 0) {
    return undefined;
  }
  let acc = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      let v;
      if (_decoded_char >= 48 && _decoded_char <= 57) {
        v = _decoded_char - 48 | 0;
      } else {
        if (_decoded_char >= 97 && _decoded_char <= 102) {
          v = 10 + (_decoded_char - 97 | 0) | 0;
        } else {
          if (_decoded_char >= 65 && _decoded_char <= 70) {
            v = 10 + (_decoded_char - 65 | 0) | 0;
          } else {
            return undefined;
          }
        }
      }
      acc = (Math.imul(acc, 16) | 0) + v | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP214layooo_2dlyers4opml21decode__xml__entities(s) {
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 38) {
        let j = i + 1 | 0;
        while (true) {
          let _tmp;
          if (j < len) {
            let _tmp$2;
            const _bind$2 = j;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] !== 59) {
              _tmp$2 = (j - i | 0) <= 12;
            } else {
              _tmp$2 = false;
            }
            _tmp = _tmp$2;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp;
        if (j < len) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] === 59;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind$2 = i + 1 | 0;
          const _bind$3 = j;
          const _bind$4 = s.length;
          const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$4, _bind$2);
          const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$5, _bind$4, _bind$3);
          const ent = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(s, _bind$5, _bind$6));
          let decoded;
          switch (ent) {
            case "amp": {
              decoded = _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1079;
              break;
            }
            case "lt": {
              decoded = _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1080;
              break;
            }
            case "gt": {
              decoded = _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1081;
              break;
            }
            case "quot": {
              decoded = _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1082;
              break;
            }
            case "apos": {
              decoded = _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6constrS1083;
              break;
            }
            default: {
              if (_M0MPC16string6String11has__prefix(ent, _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1084) || _M0MPC16string6String11has__prefix(ent, _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1085)) {
                _L: {
                  _L$2: {
                    const _bind$7 = ent.length;
                    const _bind$8 = _M0MPC16string6String28unsafe__clamp__start__offset(ent, 0, _bind$7, 2);
                    const _bind$9 = _M0FP214layooo_2dlyers4opml15parse__hex__int(_M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(ent, _bind$8, _bind$7)));
                    if (_bind$9 === undefined) {
                      break _L$2;
                    } else {
                      const _Some = _bind$9;
                      const _cp = _Some;
                      if (_cp > 0 && _cp <= 1114111) {
                        decoded = _cp;
                      } else {
                        break _L$2;
                      }
                    }
                    break _L;
                  }
                  decoded = -1;
                }
              } else {
                if (_M0MPC16string6String11has__prefix(ent, _M0FP214layooo_2dlyers4opml21decode__xml__entitiesN6recordS1086)) {
                  _L: {
                    _L$2: {
                      const _bind$7 = ent.length;
                      const _bind$8 = _M0MPC16string6String28unsafe__clamp__start__offset(ent, 0, _bind$7, 1);
                      const _bind$9 = _M0FP214layooo_2dlyers4opml15parse__dec__int(_M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(ent, _bind$8, _bind$7)));
                      if (_bind$9 === undefined) {
                        break _L$2;
                      } else {
                        const _Some = _bind$9;
                        const _cp = _Some;
                        if (_cp > 0 && _cp <= 1114111) {
                          decoded = _cp;
                        } else {
                          break _L$2;
                        }
                      }
                      break _L;
                    }
                    decoded = -1;
                  }
                } else {
                  decoded = -1;
                }
              }
            }
          }
          if (decoded === -1) {
          } else {
            const _Some = decoded;
            const _ch = _Some;
            _M0IPB13StringBuilderPB6Logger11write__char(out, _ch);
            i = j + 1 | 0;
            continue;
          }
        }
      }
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind$2]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0MP214layooo_2dlyers4opml9XmlCursor3new(input) {
  let cleaned;
  if (_M0MPC16string6String11has__prefix(input, _M0MP214layooo_2dlyers4opml9XmlCursor3newN6recordS1120)) {
    const _bind = input.length;
    const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind, 1);
    cleaned = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(input, _bind$2, _bind));
  } else {
    cleaned = input;
  }
  const chars = _M0MPC16string6String9to__array(cleaned);
  return new _M0TP214layooo_2dlyers4opml9XmlCursor(chars, chars.len, 0, 1);
}
function _M0MP214layooo_2dlyers4opml9XmlCursor4peek(self) {
  if (self.pos < self.len) {
    const _bind = self.chars;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return -1;
  }
}
function _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self) {
  if (self.pos < self.len) {
    const _bind = self.chars;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const ch = _bind.buf[_bind$2];
    self.pos = self.pos + 1 | 0;
    if (ch === 10) {
      self.line = self.line + 1 | 0;
    }
    return ch;
  } else {
    return -1;
  }
}
function _M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, lit) {
  const lc = _M0MPC16string6String9to__array(lit);
  if ((self.pos + lc.len | 0) > self.len) {
    return false;
  }
  const _bind = lc.len;
  const _bind$2 = lc.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const ch = _bind$2[i];
      const _bind$3 = self.chars;
      const _bind$4 = self.pos + i | 0;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_bind$4] !== ch) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self) {
  while (true) {
    let _tmp;
    if (self.pos < self.len) {
      const _bind = self.chars;
      const _bind$2 = self.pos;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _tmp = _M0FP214layooo_2dlyers4opml6is__ws(_bind.buf[_bind$2]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
      continue;
    } else {
      return;
    }
  }
}
function _M0MP214layooo_2dlyers4opml9XmlCursor11skip__until(self, end_lit) {
  const lc = _M0MPC16string6String9to__array(end_lit);
  while (true) {
    if (self.pos < self.len) {
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, end_lit)) {
        const _bind = lc.len;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return true;
      }
      _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP214layooo_2dlyers4opml9XmlCursor10read__name(self) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    let _tmp;
    if (self.pos < self.len) {
      const _bind = self.chars;
      const _bind$2 = self.pos;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _tmp = _M0FP214layooo_2dlyers4opml14is__name__char(_bind.buf[_bind$2]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _ch);
      }
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MP214layooo_2dlyers4opml9XmlCursor11read__attrs(self, diags) {
  const attrs = new _M0TPB5ArrayGRP214layooo_2dlyers4opml4AttrE([], 0);
  let self_closing = false;
  while (true) {
    if (self.pos < self.len) {
      _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self);
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, "/>")) {
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        self_closing = true;
        break;
      }
      const _bind = _M0MP214layooo_2dlyers4opml9XmlCursor4peek(self);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x === 62) {
          _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
          break;
        }
      }
      const attr_line = self.line;
      const name = _M0MP214layooo_2dlyers4opml9XmlCursor10read__name(self);
      if (name.length === 0) {
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        continue;
      }
      _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self);
      let val = "";
      if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP214layooo_2dlyers4opml9XmlCursor4peek(self), _M0MP214layooo_2dlyers4opml9XmlCursor11read__attrsN6constrS1162)) {
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self);
        _L: {
          _L$2: {
            const _bind$2 = _M0MP214layooo_2dlyers4opml9XmlCursor4peek(self);
            if (_bind$2 === -1) {
              break _L$2;
            } else {
              const _Some = _bind$2;
              const _q = _Some;
              if (_q === 34 || _q === 39) {
                _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
                const vbuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                while (true) {
                  if (self.pos < self.len) {
                    const _bind$3 = _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
                    if (_bind$3 === -1) {
                      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "UNCLOSED_ATTR", attr_line, `Unclosed attribute value for '${name}'.`));
                      break;
                    } else {
                      const _Some$2 = _bind$3;
                      const _ch = _Some$2;
                      if (_ch === _q) {
                        break;
                      } else {
                        _M0IPB13StringBuilderPB6Logger11write__char(vbuf, _ch);
                      }
                    }
                    continue;
                  } else {
                    break;
                  }
                }
                val = _M0FP214layooo_2dlyers4opml21decode__xml__entities(vbuf.val);
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const vbuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          while (true) {
            if (self.pos < self.len) {
              _L$3: {
                _L$4: {
                  const _bind$2 = _M0MP214layooo_2dlyers4opml9XmlCursor4peek(self);
                  if (_bind$2 === -1) {
                    break _L$4;
                  } else {
                    const _Some = _bind$2;
                    const _ch = _Some;
                    if (!_M0FP214layooo_2dlyers4opml6is__ws(_ch) && (_ch !== 62 && _ch !== 47)) {
                      _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
                      _M0IPB13StringBuilderPB6Logger11write__char(vbuf, _ch);
                    } else {
                      break _L$4;
                    }
                  }
                  break _L$3;
                }
                break;
              }
              continue;
            } else {
              break;
            }
          }
          val = _M0FP214layooo_2dlyers4opml21decode__xml__entities(vbuf.val);
        }
      }
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(attrs, new _M0TP214layooo_2dlyers4opml4Attr(name, val));
      continue;
    } else {
      break;
    }
  }
  return { _0: attrs, _1: self_closing };
}
function _M0MP214layooo_2dlyers4opml9XmlCursor24read__text__until__close(self, tag_lower) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (self.pos < self.len) {
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, "<![CDATA[")) {
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < 9) {
            _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        while (true) {
          if (self.pos < self.len && !_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, "]]>")) {
            const _bind = _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
            if (_bind === -1) {
              break;
            } else {
              const _Some = _bind;
              const _ch = _Some;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, _ch);
            }
            continue;
          } else {
            break;
          }
        }
        if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, "]]>")) {
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < 3) {
              _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        continue;
      }
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(self, "</")) {
        const save_pos = self.pos;
        const save_line = self.line;
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
        _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self);
        const close_name = _M0MPC16string6String9to__lower(_M0MP214layooo_2dlyers4opml9XmlCursor10read__name(self));
        _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(self);
        if (close_name === tag_lower && _M0IPC16option6OptionPB2Eq5equalGcE(_M0MP214layooo_2dlyers4opml9XmlCursor4peek(self), _M0MP214layooo_2dlyers4opml9XmlCursor24read__text__until__closeN6constrS1189)) {
          _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
          break;
        } else {
          self.pos = save_pos;
          self.line = save_line;
        }
      }
      const _bind = _M0MP214layooo_2dlyers4opml9XmlCursor7advance(self);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _ch);
      }
      continue;
    } else {
      break;
    }
  }
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP214layooo_2dlyers4opml21decode__xml__entities(buf.val), undefined));
}
function _M0FP214layooo_2dlyers4opml27build__outline__from__attrs(attrs, line) {
  let text = "";
  let title = "";
  let outline_type = "";
  let xml_url = "";
  let html_url = "";
  let description = "";
  let category = "";
  let language = "";
  let version = "";
  let created = "";
  const extra_attrs = new _M0TPB5ArrayGRP214layooo_2dlyers4opml4AttrE([], 0);
  const _bind = attrs.len;
  const _bind$2 = attrs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const a = _bind$2[_];
      const _bind$3 = _M0MPC16string6String9to__lower(a.name);
      switch (_bind$3) {
        case "text": {
          text = a.value;
          break;
        }
        case "title": {
          title = a.value;
          break;
        }
        case "type": {
          outline_type = a.value;
          break;
        }
        case "xmlurl": {
          xml_url = a.value;
          break;
        }
        case "htmlurl": {
          html_url = a.value;
          break;
        }
        case "description": {
          description = a.value;
          break;
        }
        case "category": {
          category = a.value;
          break;
        }
        case "language": {
          language = a.value;
          break;
        }
        case "version": {
          version = a.value;
          break;
        }
        case "created": {
          created = a.value;
          break;
        }
        default: {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(extra_attrs, a);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers4opml7Outline(text, title, outline_type, xml_url, html_url, description, category, language, version, created, extra_attrs, new _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE([], 0), line);
}
function _M0FP214layooo_2dlyers4opml5parse(input) {
  const cur = _M0MP214layooo_2dlyers4opml9XmlCursor3new(input);
  const diags = new _M0TPB5ArrayGRP214layooo_2dlyers4opml10DiagnosticE([], 0);
  let doc_version = "";
  let saw_opml = false;
  let saw_body = false;
  let head_title = "";
  let date_created = "";
  let date_modified = "";
  let owner_name = "";
  let owner_email = "";
  let owner_id = "";
  let docs = "";
  let expansion_state = "";
  let vert_scroll_state = "";
  const root_outlines = new _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE([], 0);
  const stack = new _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE([], 0);
  let in_head = false;
  let in_body = false;
  while (true) {
    if (cur.pos < cur.len) {
      _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(cur);
      if (cur.pos >= cur.len) {
        break;
      }
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(cur, "<!--")) {
        const start_l = cur.line;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < 4) {
            _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!_M0MP214layooo_2dlyers4opml9XmlCursor11skip__until(cur, "-->")) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "UNCLOSED_COMMENT", start_l, "Unclosed XML comment."));
        }
        continue;
      }
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(cur, "<?")) {
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor11skip__until(cur, "?>");
        continue;
      }
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(cur, "<!")) {
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor11skip__until(cur, ">");
        continue;
      }
      if (_M0MP214layooo_2dlyers4opml9XmlCursor12starts__with(cur, "</")) {
        const close_line = cur.line;
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(cur);
        const close_name = _M0MPC16string6String9to__lower(_M0MP214layooo_2dlyers4opml9XmlCursor10read__name(cur));
        _M0MP214layooo_2dlyers4opml9XmlCursor11skip__until(cur, ">");
        if (close_name === "head") {
          in_head = false;
        } else {
          if (close_name === "body") {
            in_body = false;
          } else {
            if (close_name === "outline") {
              if (stack.len > 0) {
                const _p = _M0MPC15array5Array3popGRP214layooo_2dlyers4opml7OutlineE(stack);
                let finished;
                if (_p === undefined) {
                  finished = $panic();
                } else {
                  const _p$2 = _p;
                  finished = _p$2;
                }
                if (stack.len > 0) {
                  const _bind = stack.len - 1 | 0;
                  if (_bind < 0 || _bind >= stack.len) {
                    $panic();
                  }
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(stack.buf[_bind].children, finished);
                } else {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(root_outlines, finished);
                }
              } else {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(1, "STRAY_CLOSING_TAG", close_line, "Unexpected </outline> closing tag with empty stack."));
              }
            }
          }
        }
        continue;
      }
      if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP214layooo_2dlyers4opml9XmlCursor4peek(cur), _M0FP214layooo_2dlyers4opml5parseN6constrS1227)) {
        const tag_line = cur.line;
        _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
        _M0MP214layooo_2dlyers4opml9XmlCursor8skip__ws(cur);
        const tag_name = _M0MPC16string6String9to__lower(_M0MP214layooo_2dlyers4opml9XmlCursor10read__name(cur));
        const _bind = _M0MP214layooo_2dlyers4opml9XmlCursor11read__attrs(cur, diags);
        const _attrs = _bind._0;
        const _self_closing = _bind._1;
        if (tag_name === "opml") {
          saw_opml = true;
          const _bind$2 = _attrs.len;
          const _bind$3 = _attrs.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$2) {
              const a = _bind$3[_];
              if (_M0MPC16string6String9to__lower(a.name) === "version") {
                doc_version = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(a.value, undefined));
              }
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          if (tag_name === "head") {
            if (!_self_closing) {
              in_head = true;
            }
          } else {
            if (tag_name === "body") {
              saw_body = true;
              if (!_self_closing) {
                in_body = true;
              }
            } else {
              if (in_head && !_self_closing) {
                const text_val = _M0MP214layooo_2dlyers4opml9XmlCursor24read__text__until__close(cur, tag_name);
                switch (tag_name) {
                  case "title": {
                    head_title = text_val;
                    break;
                  }
                  case "datecreated": {
                    date_created = text_val;
                    break;
                  }
                  case "datemodified": {
                    date_modified = text_val;
                    break;
                  }
                  case "ownername": {
                    owner_name = text_val;
                    break;
                  }
                  case "owneremail": {
                    owner_email = text_val;
                    break;
                  }
                  case "ownerid": {
                    owner_id = text_val;
                    break;
                  }
                  case "docs": {
                    docs = text_val;
                    break;
                  }
                  case "expansionstate": {
                    expansion_state = text_val;
                    break;
                  }
                  case "vertscrollstate": {
                    vert_scroll_state = text_val;
                    break;
                  }
                }
              } else {
                if (tag_name === "outline") {
                  if (!in_body) {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(1, "OUTLINE_OUTSIDE_BODY", tag_line, "<outline> appeared outside <body>."));
                  }
                  const node = _M0FP214layooo_2dlyers4opml27build__outline__from__attrs(_attrs, tag_line);
                  if (_self_closing) {
                    if (stack.len > 0) {
                      const _bind$2 = stack.len - 1 | 0;
                      if (_bind$2 < 0 || _bind$2 >= stack.len) {
                        $panic();
                      }
                      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(stack.buf[_bind$2].children, node);
                    } else {
                      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(root_outlines, node);
                    }
                  } else {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(stack, node);
                  }
                }
              }
            }
          }
        }
        continue;
      }
      _M0MP214layooo_2dlyers4opml9XmlCursor7advance(cur);
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (stack.len > 0) {
      const _p = _M0MPC15array5Array3popGRP214layooo_2dlyers4opml7OutlineE(stack);
      let dangling;
      if (_p === undefined) {
        dangling = $panic();
      } else {
        const _p$2 = _p;
        dangling = _p$2;
      }
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "UNCLOSED_OUTLINE", dangling.line, `Unclosed <outline> tag starting at line ${_M0MPC13int3Int18to__string_2einner(dangling.line, 10)}.`));
      if (stack.len > 0) {
        const _bind = stack.len - 1 | 0;
        if (_bind < 0 || _bind >= stack.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(stack.buf[_bind].children, dangling);
      } else {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(root_outlines, dangling);
      }
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MPC16string6String4trim(input, undefined);
  if ((_bind.end - _bind.start | 0) > 0) {
    if (!saw_opml) {
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, _M0FP214layooo_2dlyers4opml5parseN6recordS1228);
    }
    if (!saw_body) {
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, _M0FP214layooo_2dlyers4opml5parseN6recordS1229);
    }
  }
  const head = new _M0TP214layooo_2dlyers4opml8OpmlHead(head_title, date_created, date_modified, owner_name, owner_email, owner_id, docs, expansion_state, vert_scroll_state);
  return new _M0TP214layooo_2dlyers4opml11ParseResult(new _M0TP214layooo_2dlyers4opml12OpmlDocument(doc_version, head, root_outlines), diags);
}
function _M0FP214layooo_2dlyers4opml20is__valid__http__url(url) {
  const low = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(url, undefined)));
  return _M0MPC16string6String11has__prefix(low, _M0FP214layooo_2dlyers4opml20is__valid__http__urlN6recordS1275) && low.length > 7 || _M0MPC16string6String11has__prefix(low, _M0FP214layooo_2dlyers4opml20is__valid__http__urlN6recordS1276) && low.length > 8;
}
function _M0FP214layooo_2dlyers4opml22validate__outline__rec(node, diags) {
  const _bind = _M0MPC16string6String4trim(node.text, undefined);
  if ((_bind.end - _bind.start | 0) === 0) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "MISSING_TEXT_ATTR", node.line, "OPML 2.0 requires a non-empty 'text' attribute on <outline>."));
  }
  const tlow = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(node.outline_type, undefined)));
  let _tmp;
  if (tlow === "rss" || tlow === "atom") {
    const _bind$2 = _M0MPC16string6String4trim(node.xml_url, undefined);
    _tmp = (_bind$2.end - _bind$2.start | 0) === 0;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "MISSING_XML_URL", node.line, `Feed <outline type=\"${node.outline_type}\"> is missing 'xmlUrl'.`));
  }
  let _tmp$2;
  const _bind$2 = _M0MPC16string6String4trim(node.xml_url, undefined);
  if ((_bind$2.end - _bind$2.start | 0) > 0) {
    _tmp$2 = !_M0FP214layooo_2dlyers4opml20is__valid__http__url(node.xml_url);
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(0, "INVALID_XML_URL", node.line, `Invalid xmlUrl (expected http:// or https://): ${node.xml_url}`));
  }
  let _tmp$3;
  const _bind$3 = _M0MPC16string6String4trim(node.html_url, undefined);
  if ((_bind$3.end - _bind$3.start | 0) > 0) {
    _tmp$3 = !_M0FP214layooo_2dlyers4opml20is__valid__http__url(node.html_url);
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(1, "INVALID_HTML_URL", node.line, `Invalid htmlUrl (expected http:// or https://): ${node.html_url}`));
  }
  const _bind$4 = node.children;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$5) {
      const child = _bind$6[_];
      _M0FP214layooo_2dlyers4opml22validate__outline__rec(child, diags);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP214layooo_2dlyers4opml8validate(doc) {
  const diags = new _M0TPB5ArrayGRP214layooo_2dlyers4opml10DiagnosticE([], 0);
  let _tmp;
  if (doc.version.length > 0) {
    let _tmp$2;
    const _p = doc.version;
    const _p$2 = "1.0";
    if (!(_p === _p$2)) {
      let _tmp$3;
      const _p$3 = doc.version;
      const _p$4 = "1.1";
      if (!(_p$3 === _p$4)) {
        const _p$5 = doc.version;
        const _p$6 = "2.0";
        _tmp$3 = !(_p$5 === _p$6);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(diags, new _M0TP214layooo_2dlyers4opml10Diagnostic(1, "UNSUPPORTED_VERSION", 1, `Unusual OPML version attribute: ${doc.version}`));
  }
  const _bind = doc.outlines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _M0FP214layooo_2dlyers4opml22validate__outline__rec(node, diags);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return diags;
}
function _M0FP214layooo_2dlyers4opml20parse__and__validate(input) {
  const res = _M0FP214layooo_2dlyers4opml5parse(input);
  const val_diags = _M0FP214layooo_2dlyers4opml8validate(res.document);
  const all_diags = new _M0TPB5ArrayGRP214layooo_2dlyers4opml10DiagnosticE([], 0);
  const _bind = res.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(all_diags, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = val_diags.len;
  const _bind$5 = val_diags.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(all_diags, d);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers4opml11ParseResult(res.document, all_diags);
}
function _M0FP214layooo_2dlyers4opml11xml__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 39: {
          const _p$5 = "&apos;";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers4opml13write__indent(out, depth) {
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < depth) {
      const _p = "  ";
      out.val = `${out.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP214layooo_2dlyers4opml11write__attr(out, name, val) {
  if (val.length > 0) {
    const _p = ` ${name}=\"${_M0FP214layooo_2dlyers4opml11xml__escape(val)}\"`;
    out.val = `${out.val}${_p}`;
    return;
  } else {
    return;
  }
}
function _M0FP214layooo_2dlyers4opml20format__outline__rec(out, node, depth) {
  _M0FP214layooo_2dlyers4opml13write__indent(out, depth);
  const _p = `<outline text=\"${_M0FP214layooo_2dlyers4opml11xml__escape(node.text)}\"`;
  out.val = `${out.val}${_p}`;
  _M0FP214layooo_2dlyers4opml11write__attr(out, "title", node.title);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "type", node.outline_type);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "xmlUrl", node.xml_url);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "htmlUrl", node.html_url);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "description", node.description);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "category", node.category);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "language", node.language);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "version", node.version);
  _M0FP214layooo_2dlyers4opml11write__attr(out, "created", node.created);
  const _bind = node.extra_attrs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      _M0FP214layooo_2dlyers4opml11write__attr(out, a.name, a.value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (node.children.len === 0) {
    const _p$2 = "/>\n";
    out.val = `${out.val}${_p$2}`;
    return;
  } else {
    const _p$2 = ">\n";
    out.val = `${out.val}${_p$2}`;
    const _bind$4 = node.children;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const ch = _bind$6[_];
        _M0FP214layooo_2dlyers4opml20format__outline__rec(out, ch, depth + 1 | 0);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP214layooo_2dlyers4opml13write__indent(out, depth);
    const _p$3 = "</outline>\n";
    out.val = `${out.val}${_p$3}`;
    return;
  }
}
function _M0FP214layooo_2dlyers4opml12format__opml(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const ver = doc.version.length > 0 ? doc.version : "2.0";
  const _p = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
  out.val = `${out.val}${_p}`;
  const _p$2 = `<opml version=\"${_M0FP214layooo_2dlyers4opml11xml__escape(ver)}\">\n`;
  out.val = `${out.val}${_p$2}`;
  const _p$3 = "  <head>\n";
  out.val = `${out.val}${_p$3}`;
  const h = doc.head;
  if (h.title.length > 0) {
    const _p$4 = `    <title>${_M0FP214layooo_2dlyers4opml11xml__escape(h.title)}</title>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.date_created.length > 0) {
    const _p$4 = `    <dateCreated>${_M0FP214layooo_2dlyers4opml11xml__escape(h.date_created)}</dateCreated>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.date_modified.length > 0) {
    const _p$4 = `    <dateModified>${_M0FP214layooo_2dlyers4opml11xml__escape(h.date_modified)}</dateModified>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.owner_name.length > 0) {
    const _p$4 = `    <ownerName>${_M0FP214layooo_2dlyers4opml11xml__escape(h.owner_name)}</ownerName>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.owner_email.length > 0) {
    const _p$4 = `    <ownerEmail>${_M0FP214layooo_2dlyers4opml11xml__escape(h.owner_email)}</ownerEmail>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.owner_id.length > 0) {
    const _p$4 = `    <ownerId>${_M0FP214layooo_2dlyers4opml11xml__escape(h.owner_id)}</ownerId>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  if (h.docs.length > 0) {
    const _p$4 = `    <docs>${_M0FP214layooo_2dlyers4opml11xml__escape(h.docs)}</docs>\n`;
    out.val = `${out.val}${_p$4}`;
  }
  const _p$4 = "  </head>\n";
  out.val = `${out.val}${_p$4}`;
  const _p$5 = "  <body>\n";
  out.val = `${out.val}${_p$5}`;
  const _bind = doc.outlines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _M0FP214layooo_2dlyers4opml20format__outline__rec(out, node, 2);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = "  </body>\n";
  out.val = `${out.val}${_p$6}`;
  const _p$7 = "</opml>\n";
  out.val = `${out.val}${_p$7}`;
  return out.val;
}
function _M0FP214layooo_2dlyers4opml12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers4opml17outline__to__json(out, node) {
  const _p = "{\"text\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP214layooo_2dlyers4opml12json__escape(node.text);
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"title\":";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = _M0FP214layooo_2dlyers4opml12json__escape(node.title);
  out.val = `${out.val}${_p$4}`;
  const _p$5 = ",\"type\":";
  out.val = `${out.val}${_p$5}`;
  const _p$6 = _M0FP214layooo_2dlyers4opml12json__escape(node.outline_type);
  out.val = `${out.val}${_p$6}`;
  const _p$7 = ",\"xmlUrl\":";
  out.val = `${out.val}${_p$7}`;
  const _p$8 = _M0FP214layooo_2dlyers4opml12json__escape(node.xml_url);
  out.val = `${out.val}${_p$8}`;
  const _p$9 = ",\"htmlUrl\":";
  out.val = `${out.val}${_p$9}`;
  const _p$10 = _M0FP214layooo_2dlyers4opml12json__escape(node.html_url);
  out.val = `${out.val}${_p$10}`;
  const _p$11 = ",\"children\":[";
  out.val = `${out.val}${_p$11}`;
  const _bind = node.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const ch = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      _M0FP214layooo_2dlyers4opml17outline__to__json(out, ch);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = "]}";
  out.val = `${out.val}${_p$12}`;
}
function _M0FP214layooo_2dlyers4opml8to__json(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"version\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP214layooo_2dlyers4opml12json__escape(doc.version);
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"title\":";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = _M0FP214layooo_2dlyers4opml12json__escape(doc.head.title);
  out.val = `${out.val}${_p$4}`;
  const _p$5 = ",\"outlines\":[";
  out.val = `${out.val}${_p$5}`;
  const _bind = doc.outlines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const node = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      _M0FP214layooo_2dlyers4opml17outline__to__json(out, node);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = "]}";
  out.val = `${out.val}${_p$6}`;
  return out.val;
}
function _M0FP214layooo_2dlyers4opml16md__outline__rec(out, node, depth) {
  _M0FP214layooo_2dlyers4opml13write__indent(out, depth);
  const label = _M0MP214layooo_2dlyers4opml7Outline13display__name(node);
  if (_M0MP214layooo_2dlyers4opml7Outline8is__feed(node)) {
    if (node.html_url.length > 0) {
      const _p = `- [${label}](${node.html_url}) ([RSS](${node.xml_url}))\n`;
      out.val = `${out.val}${_p}`;
    } else {
      const _p = `- [${label}](${node.xml_url})\n`;
      out.val = `${out.val}${_p}`;
    }
  } else {
    const _p = `- **${label}**\n`;
    out.val = `${out.val}${_p}`;
  }
  const _bind = node.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const ch = _bind$3[_];
      _M0FP214layooo_2dlyers4opml16md__outline__rec(out, ch, depth + 1 | 0);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP214layooo_2dlyers4opml12to__markdown(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (doc.head.title.length > 0) {
    const _p = `# ${doc.head.title}\n\n`;
    out.val = `${out.val}${_p}`;
  }
  const _bind = doc.outlines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _M0FP214layooo_2dlyers4opml16md__outline__rec(out, node, 0);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers4opml11csv__escape(field) {
  let needs_quote = false;
  const _bind = field.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = field.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 || (_decoded_char === 34 || (_decoded_char === 10 || _decoded_char === 13))) {
        needs_quote = true;
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (!needs_quote) {
    return field;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind$2 = field.length;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp$2;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = field.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "\"\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp$2 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers4opml7to__csv(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "folder,title,type,xml_url,html_url,category,description\n";
  out.val = `${out.val}${_p}`;
  const _bind = _M0FP214layooo_2dlyers4opml14flatten__feeds(doc);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const label = f.title.length > 0 ? f.title : f.text;
      let row_buf = [f.folder_path, label, f.outline_type, f.xml_url, f.html_url, f.category, f.description];
      let row_len = 7;
      const _bind$4 = row_len;
      const _bind$5 = row_buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$4) {
          const cell = _bind$5[i];
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _p$2 = _M0FP214layooo_2dlyers4opml11csv__escape(cell);
          out.val = `${out.val}${_p$2}`;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers4opml16find__duplicates(doc) {
  const feeds = _M0FP214layooo_2dlyers4opml14flatten__feeds(doc);
  const _bind = [];
  const groups = _M0MPB3Map3MapGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(new _M0TPB9ArrayViewGUsRP214layooo_2dlyers4opml18DuplicateFeedGroupEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = feeds.len;
  const _bind$3 = feeds.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      _L: {
        const key = _M0FP214layooo_2dlyers4opml20normalize__feed__url(f.xml_url);
        if (key.length === 0) {
          break _L;
        }
        const _bind$4 = _M0MPB3Map3getGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(groups, key);
        if (_bind$4 === undefined) {
          _M0MPB3Map3setGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(groups, key, new _M0TP214layooo_2dlyers4opml18DuplicateFeedGroup(key, new _M0TPB5ArrayGiE([f.line], 1), new _M0TPB5ArrayGsE([f.folder_path], 1)));
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(order, key);
        } else {
          const _Some = _bind$4;
          const _g = _Some;
          _M0MPC15array5Array4pushGiE(_g.lines, f.line);
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(_g.folders, f.folder_path);
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers4opml18DuplicateFeedGroupE([], 0);
  const _bind$4 = order.len;
  const _bind$5 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const k = _bind$5[_];
      const _bind$6 = _M0MPB3Map3getGsRP214layooo_2dlyers4opml18DuplicateFeedGroupE(groups, k);
      if (_bind$6 === undefined) {
      } else {
        const _Some = _bind$6;
        const _g = _Some;
        if (_g.lines.len >= 2) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(out, _g);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers4opml21summarize__by__folder(doc) {
  const feeds = _M0FP214layooo_2dlyers4opml14flatten__feeds(doc);
  const _bind = [];
  const table = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = feeds.len;
  const _bind$3 = feeds.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const key = f.folder_path.length === 0 ? "(Root)" : f.folder_path;
      const _bind$4 = _M0MPB3Map3getGsiE(table, key);
      if (_bind$4 === undefined) {
        _M0MPB3Map3setGsiE(table, key, 1);
        _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(order, key);
      } else {
        const _Some = _bind$4;
        const _c = _Some;
        _M0MPB3Map3setGsiE(table, key, _c + 1 | 0);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers4opml13FolderSummaryE([], 0);
  const _bind$4 = order.len;
  const _bind$5 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const k = _bind$5[_];
      const _bind$6 = _M0MPB3Map3getGsiE(table, k);
      if (_bind$6 === undefined) {
      } else {
        const _Some = _bind$6;
        const _c = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(out, new _M0TP214layooo_2dlyers4opml13FolderSummary(k, _c));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP414layooo_2dlyers4opml3cmd3web16lex__compare__ci(a, b) {
  const ca = _M0MPC16string6String9to__array(_M0MPC16string6String9to__lower(a));
  const cb = _M0MPC16string6String9to__array(_M0MPC16string6String9to__lower(b));
  const min_len = ca.len < cb.len ? ca.len : cb.len;
  let i = 0;
  while (true) {
    if (i < min_len) {
      const _bind = i;
      if (_bind < 0 || _bind >= ca.len) {
        $panic();
      }
      const _tmp = ca.buf[_bind];
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= cb.len) {
        $panic();
      }
      const diff = _tmp - cb.buf[_bind$2] | 0;
      if (diff !== 0) {
        return diff;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ca.len - cb.len | 0;
}
function _M0FP414layooo_2dlyers4opml3cmd3web14sort__outlines(outlines) {
  const sorted = new _M0TPB5ArrayGRP214layooo_2dlyers4opml7OutlineE([], 0);
  const _bind = outlines.len;
  const _bind$2 = outlines.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const node = _bind$2[_];
      const next_children = node.children.len > 0 ? _M0FP414layooo_2dlyers4opml3cmd3web14sort__outlines(node.children) : node.children;
      _M0MPC15array5Array4pushGRP214layooo_2dlyers4opml10DiagnosticE(sorted, new _M0TP214layooo_2dlyers4opml7Outline(node.text, node.title, node.outline_type, node.xml_url, node.html_url, node.description, node.category, node.language, node.version, node.created, node.extra_attrs, next_children, node.line));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n = sorted.len;
  let i = 1;
  while (true) {
    if (i < n) {
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= sorted.len) {
        $panic();
      }
      const key = sorted.buf[_bind$3];
      const key_name = _M0MP214layooo_2dlyers4opml7Outline13display__name(key);
      let j = i - 1 | 0;
      while (true) {
        let _tmp$2;
        if (j >= 0) {
          const _bind$4 = j;
          if (_bind$4 < 0 || _bind$4 >= sorted.len) {
            $panic();
          }
          _tmp$2 = _M0FP414layooo_2dlyers4opml3cmd3web16lex__compare__ci(_M0MP214layooo_2dlyers4opml7Outline13display__name(sorted.buf[_bind$4]), key_name) > 0;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind$4 = j + 1 | 0;
          const _bind$5 = j;
          if (_bind$5 < 0 || _bind$5 >= sorted.len) {
            $panic();
          }
          const _bind$6 = sorted.buf[_bind$5];
          if (_bind$4 < 0 || _bind$4 >= sorted.len) {
            $panic();
          }
          sorted.buf[_bind$4] = _bind$6;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = j + 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= sorted.len) {
        $panic();
      }
      sorted.buf[_bind$4] = key;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sorted;
}
function _M0FP414layooo_2dlyers4opml3cmd3web12json__escape(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          out.val = `${out.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          out.val = `${out.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          out.val = `${out.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          out.val = `${out.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          out.val = `${out.val}${_p$5}`;
          break;
        }
        default: {
          const code = _decoded_char;
          if (code < 32) {
            const _p$6 = "\\u00";
            out.val = `${out.val}${_p$6}`;
            const hi = code >> 4 & 15;
            const lo = code & 15;
            const hex = _M0MPC16string6String9to__array("0123456789abcdef");
            if (hi < 0 || hi >= hex.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[hi]);
            if (lo < 0 || lo >= hex.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[lo]);
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP414layooo_2dlyers4opml3cmd3web9json__str(s) {
  return `\"${_M0FP414layooo_2dlyers4opml3cmd3web12json__escape(s)}\"`;
}
function _M0FP414layooo_2dlyers4opml3cmd3web13opml__convert(input, format, dedup, sort) {
  const parsed = _M0FP214layooo_2dlyers4opml20parse__and__validate(input);
  let doc = parsed.document;
  if (dedup) {
    doc = _M0FP214layooo_2dlyers4opml11deduplicate(doc);
  }
  if (sort) {
    const _bind = doc;
    doc = new _M0TP214layooo_2dlyers4opml12OpmlDocument(_bind.version, _bind.head, _M0FP414layooo_2dlyers4opml3cmd3web14sort__outlines(doc.outlines));
  }
  _L: {
    _L$2: {
      const _bind = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(format, undefined)));
      switch (_bind) {
        case "opml": {
          return _M0FP214layooo_2dlyers4opml12format__opml(doc);
        }
        case "json": {
          return _M0FP214layooo_2dlyers4opml8to__json(doc);
        }
        case "markdown": {
          break _L$2;
        }
        case "md": {
          break _L$2;
        }
        case "csv": {
          return _M0FP214layooo_2dlyers4opml7to__csv(doc);
        }
        case "urls": {
          break _L;
        }
        case "txt": {
          break _L;
        }
        default: {
          return _M0FP214layooo_2dlyers4opml12format__opml(doc);
        }
      }
    }
    return _M0FP214layooo_2dlyers4opml12to__markdown(doc);
  }
  return _M0FP214layooo_2dlyers4opml13to__urls__txt(doc);
}
function _M0FP414layooo_2dlyers4opml3cmd3web20opml__validate__json(input) {
  const parsed = _M0FP214layooo_2dlyers4opml20parse__and__validate(input);
  const doc = parsed.document;
  const raw_feeds = _M0FP214layooo_2dlyers4opml14flatten__feeds(doc);
  const clean_doc = _M0FP214layooo_2dlyers4opml11deduplicate(doc);
  const unique_feeds = _M0FP214layooo_2dlyers4opml14flatten__feeds(clean_doc);
  const dup_groups = _M0FP214layooo_2dlyers4opml16find__duplicates(doc);
  const folders = _M0FP214layooo_2dlyers4opml21summarize__by__folder(doc);
  let errors = 0;
  let warnings = 0;
  const _bind = parsed.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      const _bind$4 = d.severity;
      if (_bind$4 === 0) {
        errors = errors + 1 | 0;
      } else {
        warnings = warnings + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = errors === 0 ? "true" : "false";
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"issues\":[";
  out.val = `${out.val}${_p$3}`;
  let i = 0;
  while (true) {
    if (i < parsed.diagnostics.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _bind$4 = parsed.diagnostics;
      const _bind$5 = i;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const d = _bind$4.buf[_bind$5];
      const _bind$6 = d.severity;
      let sev;
      if (_bind$6 === 0) {
        sev = "error";
      } else {
        sev = "warning";
      }
      const _p$4 = `{\"severity\":${_M0FP414layooo_2dlyers4opml3cmd3web9json__str(sev)},\"code\":${_M0FP414layooo_2dlyers4opml3cmd3web9json__str(d.code)},\"line\":${_M0MPC13int3Int18to__string_2einner(d.line, 10)},\"message\":${_M0FP414layooo_2dlyers4opml3cmd3web9json__str(d.message)}}`;
      out.val = `${out.val}${_p$4}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "],\"stats\":{\"title\":";
  out.val = `${out.val}${_p$4}`;
  const _p$5 = _M0FP414layooo_2dlyers4opml3cmd3web9json__str(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(doc.head.title, undefined)));
  out.val = `${out.val}${_p$5}`;
  const _p$6 = ",\"version\":";
  out.val = `${out.val}${_p$6}`;
  const _p$7 = _M0FP414layooo_2dlyers4opml3cmd3web9json__str(doc.version);
  out.val = `${out.val}${_p$7}`;
  const _p$8 = ",\"owner\":";
  out.val = `${out.val}${_p$8}`;
  const _p$9 = _M0FP414layooo_2dlyers4opml3cmd3web9json__str(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(doc.head.owner_name, undefined)));
  out.val = `${out.val}${_p$9}`;
  const _p$10 = ",\"raw_feeds\":";
  out.val = `${out.val}${_p$10}`;
  const _p$11 = _M0MPC13int3Int18to__string_2einner(raw_feeds.len, 10);
  out.val = `${out.val}${_p$11}`;
  const _p$12 = ",\"unique_feeds\":";
  out.val = `${out.val}${_p$12}`;
  const _p$13 = _M0MPC13int3Int18to__string_2einner(unique_feeds.len, 10);
  out.val = `${out.val}${_p$13}`;
  const _p$14 = ",\"duplicate_groups\":";
  out.val = `${out.val}${_p$14}`;
  const _p$15 = _M0MPC13int3Int18to__string_2einner(dup_groups.len, 10);
  out.val = `${out.val}${_p$15}`;
  const _p$16 = ",\"error_count\":";
  out.val = `${out.val}${_p$16}`;
  const _p$17 = _M0MPC13int3Int18to__string_2einner(errors, 10);
  out.val = `${out.val}${_p$17}`;
  const _p$18 = ",\"warning_count\":";
  out.val = `${out.val}${_p$18}`;
  const _p$19 = _M0MPC13int3Int18to__string_2einner(warnings, 10);
  out.val = `${out.val}${_p$19}`;
  const _p$20 = ",\"folders\":[";
  out.val = `${out.val}${_p$20}`;
  let fi = 0;
  while (true) {
    if (fi < folders.len) {
      if (fi > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _bind$4 = fi;
      if (_bind$4 < 0 || _bind$4 >= folders.len) {
        $panic();
      }
      const f = folders.buf[_bind$4];
      const _p$21 = `{\"folder\":${_M0FP414layooo_2dlyers4opml3cmd3web9json__str(f.folder)},\"feed_count\":${_M0MPC13int3Int18to__string_2einner(f.feed_count, 10)}}`;
      out.val = `${out.val}${_p$21}`;
      fi = fi + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$21 = "]},\"duplicates\":[";
  out.val = `${out.val}${_p$21}`;
  let di = 0;
  while (true) {
    if (di < dup_groups.len) {
      if (di > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _bind$4 = di;
      if (_bind$4 < 0 || _bind$4 >= dup_groups.len) {
        $panic();
      }
      const g = dup_groups.buf[_bind$4];
      const _p$22 = `{\"url\":${_M0FP414layooo_2dlyers4opml3cmd3web9json__str(g.normalized_url)},\"lines\":[`;
      out.val = `${out.val}${_p$22}`;
      let li = 0;
      while (true) {
        if (li < g.lines.len) {
          if (li > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _bind$5 = g.lines;
          const _bind$6 = li;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          const _p$23 = _M0MPC13int3Int18to__string_2einner(_bind$5.buf[_bind$6], 10);
          out.val = `${out.val}${_p$23}`;
          li = li + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$23 = "],\"folders\":[";
      out.val = `${out.val}${_p$23}`;
      let gi = 0;
      while (true) {
        if (gi < g.folders.len) {
          if (gi > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _bind$5 = g.folders;
          const _bind$6 = gi;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          const _p$24 = _M0FP414layooo_2dlyers4opml3cmd3web9json__str(_bind$5.buf[_bind$6]);
          out.val = `${out.val}${_p$24}`;
          gi = gi + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$24 = "]}";
      out.val = `${out.val}${_p$24}`;
      di = di + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$22 = "]}";
  out.val = `${out.val}${_p$22}`;
  return out.val;
}
export { _M0FP414layooo_2dlyers4opml3cmd3web13opml__convert as opml_convert, _M0FP414layooo_2dlyers4opml3cmd3web20opml__validate__json as opml_validate_json }
