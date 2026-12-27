var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xml/1.0/ed5.js
var require_ed5 = __commonJS({
  "node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xml/1.0/ed5.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "	\n\r -퟿-�𐀀-􏿿";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xml/1.1/ed2.js
var require_ed2 = __commonJS({
  "node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xml/1.1/ed2.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "-퟿-�𐀀-􏿿";
    exports.RESTRICTED_CHAR = "-\b\v\f---";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isRestrictedChar(c) {
      return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
    }
    exports.isRestrictedChar = isRestrictedChar;
    function isCharAndNotRestricted(c) {
      return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isCharAndNotRestricted = isCharAndNotRestricted;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xmlns/1.0/ed3.js
var require_ed3 = __commonJS({
  "node_modules/.pnpm/xmlchars@2.2.0/node_modules/xmlchars/xmlns/1.0/ed3.js"(exports) {
    "use strict";
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
    exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
    exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
    function isNCNameStartChar(c) {
      return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNCNameStartChar = isNCNameStartChar;
    function isNCNameChar(c) {
      return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
    }
    exports.isNCNameChar = isNCNameChar;
  }
});

// node_modules/.pnpm/saxes@6.0.0/node_modules/saxes/saxes.js
var require_saxes = __commonJS({
  "node_modules/.pnpm/saxes@6.0.0/node_modules/saxes/saxes.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SaxesParser = exports.EVENTS = void 0;
    var ed5 = require_ed5();
    var ed2 = require_ed2();
    var NSed3 = require_ed3();
    var isS = ed5.isS;
    var isChar10 = ed5.isChar;
    var isNameStartChar = ed5.isNameStartChar;
    var isNameChar = ed5.isNameChar;
    var S_LIST = ed5.S_LIST;
    var NAME_RE = ed5.NAME_RE;
    var isChar11 = ed2.isChar;
    var isNCNameStartChar = NSed3.isNCNameStartChar;
    var isNCNameChar = NSed3.isNCNameChar;
    var NC_NAME_RE = NSed3.NC_NAME_RE;
    var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
    var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
    var rootNS = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      xml: XML_NAMESPACE,
      xmlns: XMLNS_NAMESPACE
    };
    var XML_ENTITIES = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    };
    var EOC = -1;
    var NL_LIKE = -2;
    var S_BEGIN = 0;
    var S_BEGIN_WHITESPACE = 1;
    var S_DOCTYPE = 2;
    var S_DOCTYPE_QUOTE = 3;
    var S_DTD = 4;
    var S_DTD_QUOTED = 5;
    var S_DTD_OPEN_WAKA = 6;
    var S_DTD_OPEN_WAKA_BANG = 7;
    var S_DTD_COMMENT = 8;
    var S_DTD_COMMENT_ENDING = 9;
    var S_DTD_COMMENT_ENDED = 10;
    var S_DTD_PI = 11;
    var S_DTD_PI_ENDING = 12;
    var S_TEXT = 13;
    var S_ENTITY = 14;
    var S_OPEN_WAKA = 15;
    var S_OPEN_WAKA_BANG = 16;
    var S_COMMENT = 17;
    var S_COMMENT_ENDING = 18;
    var S_COMMENT_ENDED = 19;
    var S_CDATA = 20;
    var S_CDATA_ENDING = 21;
    var S_CDATA_ENDING_2 = 22;
    var S_PI_FIRST_CHAR = 23;
    var S_PI_REST = 24;
    var S_PI_BODY = 25;
    var S_PI_ENDING = 26;
    var S_XML_DECL_NAME_START = 27;
    var S_XML_DECL_NAME = 28;
    var S_XML_DECL_EQ = 29;
    var S_XML_DECL_VALUE_START = 30;
    var S_XML_DECL_VALUE = 31;
    var S_XML_DECL_SEPARATOR = 32;
    var S_XML_DECL_ENDING = 33;
    var S_OPEN_TAG = 34;
    var S_OPEN_TAG_SLASH = 35;
    var S_ATTRIB = 36;
    var S_ATTRIB_NAME = 37;
    var S_ATTRIB_NAME_SAW_WHITE = 38;
    var S_ATTRIB_VALUE = 39;
    var S_ATTRIB_VALUE_QUOTED = 40;
    var S_ATTRIB_VALUE_CLOSED = 41;
    var S_ATTRIB_VALUE_UNQUOTED = 42;
    var S_CLOSE_TAG = 43;
    var S_CLOSE_TAG_SAW_WHITE = 44;
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    var BANG = 33;
    var DQUOTE = 34;
    var AMP = 38;
    var SQUOTE = 39;
    var MINUS = 45;
    var FORWARD_SLASH = 47;
    var SEMICOLON = 59;
    var LESS = 60;
    var EQUAL = 61;
    var GREATER = 62;
    var QUESTION = 63;
    var OPEN_BRACKET = 91;
    var CLOSE_BRACKET = 93;
    var NEL = 133;
    var LS = 8232;
    var isQuote = (c) => c === DQUOTE || c === SQUOTE;
    var QUOTES = [DQUOTE, SQUOTE];
    var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
    var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
    var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
    var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
    function nsPairCheck(parser, prefix, uri) {
      switch (prefix) {
        case "xml":
          if (uri !== XML_NAMESPACE) {
            parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
          }
          break;
        case "xmlns":
          if (uri !== XMLNS_NAMESPACE) {
            parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
          }
          break;
        default:
      }
      switch (uri) {
        case XMLNS_NAMESPACE:
          parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
          break;
        case XML_NAMESPACE:
          switch (prefix) {
            case "xml":
              break;
            case "":
              parser.fail(`the default namespace may not be set to ${uri}.`);
              break;
            default:
              parser.fail("may not assign the xml namespace to another prefix.");
          }
          break;
        default:
      }
    }
    function nsMappingCheck(parser, mapping) {
      for (const local of Object.keys(mapping)) {
        nsPairCheck(parser, local, mapping[local]);
      }
    }
    var isNCName = (name2) => NC_NAME_RE.test(name2);
    var isName = (name2) => NAME_RE.test(name2);
    var FORBIDDEN_START = 0;
    var FORBIDDEN_BRACKET = 1;
    var FORBIDDEN_BRACKET_BRACKET = 2;
    exports.EVENTS = [
      "xmldecl",
      "text",
      "processinginstruction",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "cdata",
      "error",
      "end",
      "ready"
    ];
    var EVENT_NAME_TO_HANDLER_NAME = {
      xmldecl: "xmldeclHandler",
      text: "textHandler",
      processinginstruction: "piHandler",
      doctype: "doctypeHandler",
      comment: "commentHandler",
      opentagstart: "openTagStartHandler",
      attribute: "attributeHandler",
      opentag: "openTagHandler",
      closetag: "closeTagHandler",
      cdata: "cdataHandler",
      error: "errorHandler",
      end: "endHandler",
      ready: "readyHandler"
    };
    var SaxesParser2 = class {
      /**
       * @param opt The parser options.
       */
      constructor(opt) {
        this.opt = opt !== null && opt !== void 0 ? opt : {};
        this.fragmentOpt = !!this.opt.fragment;
        const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
        this.trackPosition = this.opt.position !== false;
        this.fileName = this.opt.fileName;
        if (xmlnsOpt) {
          this.nameStartCheck = isNCNameStartChar;
          this.nameCheck = isNCNameChar;
          this.isName = isNCName;
          this.processAttribs = this.processAttribsNS;
          this.pushAttrib = this.pushAttribNS;
          this.ns = Object.assign({ __proto__: null }, rootNS);
          const additional = this.opt.additionalNamespaces;
          if (additional != null) {
            nsMappingCheck(this, additional);
            Object.assign(this.ns, additional);
          }
        } else {
          this.nameStartCheck = isNameStartChar;
          this.nameCheck = isNameChar;
          this.isName = isName;
          this.processAttribs = this.processAttribsPlain;
          this.pushAttrib = this.pushAttribPlain;
        }
        this.stateTable = [
          /* eslint-disable @typescript-eslint/unbound-method */
          this.sBegin,
          this.sBeginWhitespace,
          this.sDoctype,
          this.sDoctypeQuote,
          this.sDTD,
          this.sDTDQuoted,
          this.sDTDOpenWaka,
          this.sDTDOpenWakaBang,
          this.sDTDComment,
          this.sDTDCommentEnding,
          this.sDTDCommentEnded,
          this.sDTDPI,
          this.sDTDPIEnding,
          this.sText,
          this.sEntity,
          this.sOpenWaka,
          this.sOpenWakaBang,
          this.sComment,
          this.sCommentEnding,
          this.sCommentEnded,
          this.sCData,
          this.sCDataEnding,
          this.sCDataEnding2,
          this.sPIFirstChar,
          this.sPIRest,
          this.sPIBody,
          this.sPIEnding,
          this.sXMLDeclNameStart,
          this.sXMLDeclName,
          this.sXMLDeclEq,
          this.sXMLDeclValueStart,
          this.sXMLDeclValue,
          this.sXMLDeclSeparator,
          this.sXMLDeclEnding,
          this.sOpenTag,
          this.sOpenTagSlash,
          this.sAttrib,
          this.sAttribName,
          this.sAttribNameSawWhite,
          this.sAttribValue,
          this.sAttribValueQuoted,
          this.sAttribValueClosed,
          this.sAttribValueUnquoted,
          this.sCloseTag,
          this.sCloseTagSawWhite
          /* eslint-enable @typescript-eslint/unbound-method */
        ];
        this._init();
      }
      /**
       * Indicates whether or not the parser is closed. If ``true``, wait for
       * the ``ready`` event to write again.
       */
      get closed() {
        return this._closed;
      }
      _init() {
        var _a2;
        this.openWakaBang = "";
        this.text = "";
        this.name = "";
        this.piTarget = "";
        this.entity = "";
        this.q = null;
        this.tags = [];
        this.tag = null;
        this.topNS = null;
        this.chunk = "";
        this.chunkPosition = 0;
        this.i = 0;
        this.prevI = 0;
        this.carriedFromPrevious = void 0;
        this.forbiddenState = FORBIDDEN_START;
        this.attribList = [];
        const { fragmentOpt } = this;
        this.state = fragmentOpt ? S_TEXT : S_BEGIN;
        this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
        this.xmlDeclPossible = !fragmentOpt;
        this.xmlDeclExpects = ["version"];
        this.entityReturnState = void 0;
        let { defaultXMLVersion } = this.opt;
        if (defaultXMLVersion === void 0) {
          if (this.opt.forceXMLVersion === true) {
            throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
          }
          defaultXMLVersion = "1.0";
        }
        this.setXMLVersion(defaultXMLVersion);
        this.positionAtNewLine = 0;
        this.doctype = false;
        this._closed = false;
        this.xmlDecl = {
          version: void 0,
          encoding: void 0,
          standalone: void 0
        };
        this.line = 1;
        this.column = 0;
        this.ENTITIES = Object.create(XML_ENTITIES);
        (_a2 = this.readyHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this);
      }
      /**
       * The stream position the parser is currently looking at. This field is
       * zero-based.
       *
       * This field is not based on counting Unicode characters but is to be
       * interpreted as a plain index into a JavaScript string.
       */
      get position() {
        return this.chunkPosition + this.i;
      }
      /**
       * The column number of the next character to be read by the parser.  *
       * This field is zero-based. (The first column in a line is 0.)
       *
       * This field reports the index at which the next character would be in the
       * line if the line were represented as a JavaScript string.  Note that this
       * *can* be different to a count based on the number of *Unicode characters*
       * due to how JavaScript handles astral plane characters.
       *
       * See [[column]] for a number that corresponds to a count of Unicode
       * characters.
       */
      get columnIndex() {
        return this.position - this.positionAtNewLine;
      }
      /**
       * Set an event listener on an event. The parser supports one handler per
       * event type. If you try to set an event handler over an existing handler,
       * the old handler is silently overwritten.
       *
       * @param name The event to listen to.
       *
       * @param handler The handler to set.
       */
      on(name2, handler) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = handler;
      }
      /**
       * Unset an event handler.
       *
       * @parma name The event to stop listening to.
       */
      off(name2) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = void 0;
      }
      /**
       * Make an error object. The error object will have a message that contains
       * the ``fileName`` option passed at the creation of the parser. If position
       * tracking was turned on, it will also have line and column number
       * information.
       *
       * @param message The message describing the error to report.
       *
       * @returns An error object with a properly formatted message.
       */
      makeError(message) {
        var _a2;
        let msg = (_a2 = this.fileName) !== null && _a2 !== void 0 ? _a2 : "";
        if (this.trackPosition) {
          if (msg.length > 0) {
            msg += ":";
          }
          msg += `${this.line}:${this.column}`;
        }
        if (msg.length > 0) {
          msg += ": ";
        }
        return new Error(msg + message);
      }
      /**
       * Report a parsing error. This method is made public so that client code may
       * check for issues that are outside the scope of this project and can report
       * errors.
       *
       * @param message The error to report.
       *
       * @returns this
       */
      fail(message) {
        const err2 = this.makeError(message);
        const handler = this.errorHandler;
        if (handler === void 0) {
          throw err2;
        } else {
          handler(err2);
        }
        return this;
      }
      /**
       * Write a XML data to the parser.
       *
       * @param chunk The XML data to write.
       *
       * @returns this
       */
      // We do need object for the type here. Yes, it often causes problems
      // but not in this case.
      write(chunk) {
        if (this.closed) {
          return this.fail("cannot write after close; assign an onready handler.");
        }
        let end = false;
        if (chunk === null) {
          end = true;
          chunk = "";
        } else if (typeof chunk === "object") {
          chunk = chunk.toString();
        }
        if (this.carriedFromPrevious !== void 0) {
          chunk = `${this.carriedFromPrevious}${chunk}`;
          this.carriedFromPrevious = void 0;
        }
        let limit2 = chunk.length;
        const lastCode = chunk.charCodeAt(limit2 - 1);
        if (!end && // A trailing CR or surrogate must be carried over to the next
        // chunk.
        (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
          this.carriedFromPrevious = chunk[limit2 - 1];
          limit2--;
          chunk = chunk.slice(0, limit2);
        }
        const { stateTable } = this;
        this.chunk = chunk;
        this.i = 0;
        while (this.i < limit2) {
          stateTable[this.state].call(this);
        }
        this.chunkPosition += limit2;
        return end ? this.end() : this;
      }
      /**
       * Close the current stream. Perform final well-formedness checks and reset
       * the parser tstate.
       *
       * @returns this
       */
      close() {
        return this.write(null);
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.0.
       *
       * @returns The character read.
       */
      getCode10() {
        const { chunk, i: i2 } = this;
        this.prevI = i2;
        this.i = i2 + 1;
        if (i2 >= chunk.length) {
          return EOC;
        }
        const code = chunk.charCodeAt(i2);
        this.column++;
        if (code < 55296) {
          if (code >= SPACE || code === TAB) {
            return code;
          }
          switch (code) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR:
              if (chunk.charCodeAt(i2 + 1) === NL) {
                this.i = i2 + 2;
              }
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code;
          }
        }
        if (code > 56319) {
          if (!(code >= 57344 && code <= 65533)) {
            this.fail("disallowed character.");
          }
          return code;
        }
        const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
        this.i = i2 + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.1.
       *
       * @returns {number} The character read.
       */
      getCode11() {
        const { chunk, i: i2 } = this;
        this.prevI = i2;
        this.i = i2 + 1;
        if (i2 >= chunk.length) {
          return EOC;
        }
        const code = chunk.charCodeAt(i2);
        this.column++;
        if (code < 55296) {
          if (code > 31 && code < 127 || code > 159 && code !== LS || code === TAB) {
            return code;
          }
          switch (code) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR: {
              const next = chunk.charCodeAt(i2 + 1);
              if (next === NL || next === NEL) {
                this.i = i2 + 2;
              }
            }
            /* yes, fall through */
            case NEL:
            // 0x85
            case LS:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code;
          }
        }
        if (code > 56319) {
          if (!(code >= 57344 && code <= 65533)) {
            this.fail("disallowed character.");
          }
          return code;
        }
        const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
        this.i = i2 + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Like ``getCode`` but with the return value normalized so that ``NL`` is
       * returned for ``NL_LIKE``.
       */
      getCodeNorm() {
        const c = this.getCode();
        return c === NL_LIKE ? NL : c;
      }
      unget() {
        this.i = this.prevI;
        this.column--;
      }
      /**
       * Capture characters into a buffer until encountering one of a set of
       * characters.
       *
       * @param chars An array of codepoints. Encountering a character in the array
       * ends the capture. (``chars`` may safely contain ``NL``.)
       *
       * @return The character code that made the capture end, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureTo(chars) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          const c = this.getCode();
          const isNLLike = c === NL_LIKE;
          const final = isNLLike ? NL : c;
          if (final === EOC || chars.includes(final)) {
            this.text += chunk.slice(start, this.prevI);
            return final;
          }
          if (isNLLike) {
            this.text += `${chunk.slice(start, this.prevI)}
`;
            start = this.i;
          }
        }
      }
      /**
       * Capture characters into a buffer until encountering a character.
       *
       * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
       * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
       *
       * @return ``true`` if we ran into the character. Otherwise, we ran into the
       * end of the current chunk.
       */
      captureToChar(char) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          let c = this.getCode();
          switch (c) {
            case NL_LIKE:
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
              c = NL;
              break;
            case EOC:
              this.text += chunk.slice(start);
              return false;
            default:
          }
          if (c === char) {
            this.text += chunk.slice(start, this.prevI);
            return true;
          }
        }
      }
      /**
       * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
       * this parser.
       *
       * @return The character code that made the test fail, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureNameChars() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCode();
          if (c === EOC) {
            this.name += chunk.slice(start);
            return EOC;
          }
          if (!isNameChar(c)) {
            this.name += chunk.slice(start, this.prevI);
            return c === NL_LIKE ? NL : c;
          }
        }
      }
      /**
       * Skip white spaces.
       *
       * @return The character that ended the skip, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      skipSpaces() {
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC || !isS(c)) {
            return c;
          }
        }
      }
      setXMLVersion(version) {
        this.currentXMLVersion = version;
        if (version === "1.0") {
          this.isChar = isChar10;
          this.getCode = this.getCode10;
        } else {
          this.isChar = isChar11;
          this.getCode = this.getCode11;
        }
      }
      // STATE ENGINE METHODS
      // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
      // to be sure never to come back to this state later.
      sBegin() {
        if (this.chunk.charCodeAt(0) === 65279) {
          this.i++;
          this.column++;
        }
        this.state = S_BEGIN_WHITESPACE;
      }
      sBeginWhitespace() {
        const iBefore = this.i;
        const c = this.skipSpaces();
        if (this.prevI !== iBefore) {
          this.xmlDeclPossible = false;
        }
        switch (c) {
          case LESS:
            this.state = S_OPEN_WAKA;
            if (this.text.length !== 0) {
              throw new Error("no-empty text at start");
            }
            break;
          case EOC:
            break;
          default:
            this.unget();
            this.state = S_TEXT;
            this.xmlDeclPossible = false;
        }
      }
      sDoctype() {
        var _a2;
        const c = this.captureTo(DOCTYPE_TERMINATOR);
        switch (c) {
          case GREATER: {
            (_a2 = this.doctypeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            this.doctype = true;
            break;
          }
          case EOC:
            break;
          default:
            this.text += String.fromCodePoint(c);
            if (c === OPEN_BRACKET) {
              this.state = S_DTD;
            } else if (isQuote(c)) {
              this.state = S_DOCTYPE_QUOTE;
              this.q = c;
            }
        }
      }
      sDoctypeQuote() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.q = null;
          this.state = S_DOCTYPE;
        }
      }
      sDTD() {
        const c = this.captureTo(DTD_TERMINATOR);
        if (c === EOC) {
          return;
        }
        this.text += String.fromCodePoint(c);
        if (c === CLOSE_BRACKET) {
          this.state = S_DOCTYPE;
        } else if (c === LESS) {
          this.state = S_DTD_OPEN_WAKA;
        } else if (isQuote(c)) {
          this.state = S_DTD_QUOTED;
          this.q = c;
        }
      }
      sDTDQuoted() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.state = S_DTD;
          this.q = null;
        }
      }
      sDTDOpenWaka() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        switch (c) {
          case BANG:
            this.state = S_DTD_OPEN_WAKA_BANG;
            this.openWakaBang = "";
            break;
          case QUESTION:
            this.state = S_DTD_PI;
            break;
          default:
            this.state = S_DTD;
        }
      }
      sDTDOpenWakaBang() {
        const char = String.fromCodePoint(this.getCodeNorm());
        const owb = this.openWakaBang += char;
        this.text += char;
        if (owb !== "-") {
          this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
          this.openWakaBang = "";
        }
      }
      sDTDComment() {
        if (this.captureToChar(MINUS)) {
          this.text += "-";
          this.state = S_DTD_COMMENT_ENDING;
        }
      }
      sDTDCommentEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
      }
      sDTDCommentEnded() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        } else {
          this.fail("malformed comment.");
          this.state = S_DTD_COMMENT;
        }
      }
      sDTDPI() {
        if (this.captureToChar(QUESTION)) {
          this.text += "?";
          this.state = S_DTD_PI_ENDING;
        }
      }
      sDTDPIEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        }
      }
      sText() {
        if (this.tags.length !== 0) {
          this.handleTextInRoot();
        } else {
          this.handleTextOutsideRoot();
        }
      }
      sEntity() {
        let { i: start } = this;
        const { chunk } = this;
        loop:
          while (true) {
            switch (this.getCode()) {
              case NL_LIKE:
                this.entity += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                break;
              case SEMICOLON: {
                const { entityReturnState } = this;
                const entity = this.entity + chunk.slice(start, this.prevI);
                this.state = entityReturnState;
                let parsed;
                if (entity === "") {
                  this.fail("empty entity name.");
                  parsed = "&;";
                } else {
                  parsed = this.parseEntity(entity);
                  this.entity = "";
                }
                if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                  this.text += parsed;
                }
                break loop;
              }
              case EOC:
                this.entity += chunk.slice(start);
                break loop;
              default:
            }
          }
      }
      sOpenWaka() {
        const c = this.getCode();
        if (isNameStartChar(c)) {
          this.state = S_OPEN_TAG;
          this.unget();
          this.xmlDeclPossible = false;
        } else {
          switch (c) {
            case FORWARD_SLASH:
              this.state = S_CLOSE_TAG;
              this.xmlDeclPossible = false;
              break;
            case BANG:
              this.state = S_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              this.xmlDeclPossible = false;
              break;
            case QUESTION:
              this.state = S_PI_FIRST_CHAR;
              break;
            default:
              this.fail("disallowed character in tag name");
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
      }
      sOpenWakaBang() {
        this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
        switch (this.openWakaBang) {
          case "[CDATA[":
            if (!this.sawRoot && !this.reportedTextBeforeRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextBeforeRoot = true;
            }
            if (this.closedRoot && !this.reportedTextAfterRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextAfterRoot = true;
            }
            this.state = S_CDATA;
            this.openWakaBang = "";
            break;
          case "--":
            this.state = S_COMMENT;
            this.openWakaBang = "";
            break;
          case "DOCTYPE":
            this.state = S_DOCTYPE;
            if (this.doctype || this.sawRoot) {
              this.fail("inappropriately located doctype declaration.");
            }
            this.openWakaBang = "";
            break;
          default:
            if (this.openWakaBang.length >= 7) {
              this.fail("incorrect syntax.");
            }
        }
      }
      sComment() {
        if (this.captureToChar(MINUS)) {
          this.state = S_COMMENT_ENDING;
        }
      }
      sCommentEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === MINUS) {
          this.state = S_COMMENT_ENDED;
          (_a2 = this.commentHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
          this.text = "";
        } else {
          this.text += `-${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        }
      }
      sCommentEnded() {
        const c = this.getCodeNorm();
        if (c !== GREATER) {
          this.fail("malformed comment.");
          this.text += `--${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        } else {
          this.state = S_TEXT;
        }
      }
      sCData() {
        if (this.captureToChar(CLOSE_BRACKET)) {
          this.state = S_CDATA_ENDING;
        }
      }
      sCDataEnding() {
        const c = this.getCodeNorm();
        if (c === CLOSE_BRACKET) {
          this.state = S_CDATA_ENDING_2;
        } else {
          this.text += `]${String.fromCodePoint(c)}`;
          this.state = S_CDATA;
        }
      }
      sCDataEnding2() {
        var _a2;
        const c = this.getCodeNorm();
        switch (c) {
          case GREATER: {
            (_a2 = this.cdataHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            break;
          }
          case CLOSE_BRACKET:
            this.text += "]";
            break;
          default:
            this.text += `]]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
        }
      }
      // We need this separate state to check the first character fo the pi target
      // with this.nameStartCheck which allows less characters than this.nameCheck.
      sPIFirstChar() {
        const c = this.getCodeNorm();
        if (this.nameStartCheck(c)) {
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        } else if (c === QUESTION || isS(c)) {
          this.fail("processing instruction without a target.");
          this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
        } else {
          this.fail("disallowed character in processing instruction name.");
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        }
      }
      sPIRest() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC) {
            this.piTarget += chunk.slice(start);
            return;
          }
          if (!this.nameCheck(c)) {
            this.piTarget += chunk.slice(start, this.prevI);
            const isQuestion = c === QUESTION;
            if (isQuestion || isS(c)) {
              if (this.piTarget === "xml") {
                if (!this.xmlDeclPossible) {
                  this.fail("an XML declaration must be at the start of the document.");
                }
                this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
              } else {
                this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
              }
            } else {
              this.fail("disallowed character in processing instruction name.");
              this.piTarget += String.fromCodePoint(c);
            }
            break;
          }
        }
      }
      sPIBody() {
        if (this.text.length === 0) {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_PI_ENDING;
          } else if (!isS(c)) {
            this.text = String.fromCodePoint(c);
          }
        } else if (this.captureToChar(QUESTION)) {
          this.state = S_PI_ENDING;
        }
      }
      sPIEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          const { piTarget } = this;
          if (piTarget.toLowerCase() === "xml") {
            this.fail("the XML declaration must appear at the start of the document.");
          }
          (_a2 = this.piHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, {
            target: piTarget,
            body: this.text
          });
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else if (c === QUESTION) {
          this.text += "?";
        } else {
          this.text += `?${String.fromCodePoint(c)}`;
          this.state = S_PI_BODY;
        }
        this.xmlDeclPossible = false;
      }
      sXMLDeclNameStart() {
        const c = this.skipSpaces();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (c !== EOC) {
          this.state = S_XML_DECL_NAME;
          this.name = String.fromCodePoint(c);
        }
      }
      sXMLDeclName() {
        const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.name += this.text;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (!(isS(c) || c === EQUAL)) {
          return;
        }
        this.name += this.text;
        this.text = "";
        if (!this.xmlDeclExpects.includes(this.name)) {
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        }
        this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
      }
      sXMLDeclEq() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (c !== EQUAL) {
          this.fail("value required.");
        }
        this.state = S_XML_DECL_VALUE_START;
      }
      sXMLDeclValueStart() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (!isQuote(c)) {
          this.fail("value must be quoted.");
          this.q = SPACE;
        } else {
          this.q = c;
        }
        this.state = S_XML_DECL_VALUE;
      }
      sXMLDeclValue() {
        const c = this.captureTo([this.q, QUESTION]);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (c === EOC) {
          return;
        }
        const value = this.text;
        this.text = "";
        switch (this.name) {
          case "version": {
            this.xmlDeclExpects = ["encoding", "standalone"];
            const version = value;
            this.xmlDecl.version = version;
            if (!/^1\.[0-9]+$/.test(version)) {
              this.fail("version number must match /^1\\.[0-9]+$/.");
            } else if (!this.opt.forceXMLVersion) {
              this.setXMLVersion(version);
            }
            break;
          }
          case "encoding":
            if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
              this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
            }
            this.xmlDeclExpects = ["standalone"];
            this.xmlDecl.encoding = value;
            break;
          case "standalone":
            if (value !== "yes" && value !== "no") {
              this.fail('standalone value must match "yes" or "no".');
            }
            this.xmlDeclExpects = [];
            this.xmlDecl.standalone = value;
            break;
          default:
        }
        this.name = "";
        this.state = S_XML_DECL_SEPARATOR;
      }
      sXMLDeclSeparator() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (!isS(c)) {
          this.fail("whitespace required.");
          this.unget();
        }
        this.state = S_XML_DECL_NAME_START;
      }
      sXMLDeclEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          if (this.piTarget !== "xml") {
            this.fail("processing instructions are not allowed before root.");
          } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
            this.fail("XML declaration must contain a version.");
          }
          (_a2 = this.xmldeclHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.xmlDecl);
          this.name = "";
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else {
          this.fail("The character ? is disallowed anywhere in XML declarations.");
        }
        this.xmlDeclPossible = false;
      }
      sOpenTag() {
        var _a2;
        const c = this.captureNameChars();
        if (c === EOC) {
          return;
        }
        const tag = this.tag = {
          name: this.name,
          attributes: /* @__PURE__ */ Object.create(null)
        };
        this.name = "";
        if (this.xmlnsOpt) {
          this.topNS = tag.ns = /* @__PURE__ */ Object.create(null);
        }
        (_a2 = this.openTagStartHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        this.sawRoot = true;
        if (!this.fragmentOpt && this.closedRoot) {
          this.fail("documents may contain only one root.");
        }
        switch (c) {
          case GREATER:
            this.openTag();
            break;
          case FORWARD_SLASH:
            this.state = S_OPEN_TAG_SLASH;
            break;
          default:
            if (!isS(c)) {
              this.fail("disallowed character in tag name.");
            }
            this.state = S_ATTRIB;
        }
      }
      sOpenTagSlash() {
        if (this.getCode() === GREATER) {
          this.openSelfClosingTag();
        } else {
          this.fail("forward-slash in opening tag not followed by >.");
          this.state = S_ATTRIB;
        }
      }
      sAttrib() {
        const c = this.skipSpaces();
        if (c === EOC) {
          return;
        }
        if (isNameStartChar(c)) {
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribName() {
        const c = this.captureNameChars();
        if (c === EQUAL) {
          this.state = S_ATTRIB_VALUE;
        } else if (isS(c)) {
          this.state = S_ATTRIB_NAME_SAW_WHITE;
        } else if (c === GREATER) {
          this.fail("attribute without value.");
          this.pushAttrib(this.name, this.name);
          this.name = this.text = "";
          this.openTag();
        } else if (c !== EOC) {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribNameSawWhite() {
        const c = this.skipSpaces();
        switch (c) {
          case EOC:
            return;
          case EQUAL:
            this.state = S_ATTRIB_VALUE;
            break;
          default:
            this.fail("attribute without value.");
            this.text = "";
            this.name = "";
            if (c === GREATER) {
              this.openTag();
            } else if (isNameStartChar(c)) {
              this.unget();
              this.state = S_ATTRIB_NAME;
            } else {
              this.fail("disallowed character in attribute name.");
              this.state = S_ATTRIB;
            }
        }
      }
      sAttribValue() {
        const c = this.getCodeNorm();
        if (isQuote(c)) {
          this.q = c;
          this.state = S_ATTRIB_VALUE_QUOTED;
        } else if (!isS(c)) {
          this.fail("unquoted attribute value.");
          this.state = S_ATTRIB_VALUE_UNQUOTED;
          this.unget();
        }
      }
      sAttribValueQuoted() {
        const { q, chunk } = this;
        let { i: start } = this;
        while (true) {
          switch (this.getCode()) {
            case q:
              this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
              this.name = this.text = "";
              this.q = null;
              this.state = S_ATTRIB_VALUE_CLOSED;
              return;
            case AMP:
              this.text += chunk.slice(start, this.prevI);
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
              return;
            case NL:
            case NL_LIKE:
            case TAB:
              this.text += `${chunk.slice(start, this.prevI)} `;
              start = this.i;
              break;
            case LESS:
              this.text += chunk.slice(start, this.prevI);
              this.fail("disallowed character.");
              return;
            case EOC:
              this.text += chunk.slice(start);
              return;
            default:
          }
        }
      }
      sAttribValueClosed() {
        const c = this.getCodeNorm();
        if (isS(c)) {
          this.state = S_ATTRIB;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else if (isNameStartChar(c)) {
          this.fail("no whitespace between attributes.");
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribValueUnquoted() {
        const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
        switch (c) {
          case AMP:
            this.state = S_ENTITY;
            this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
            break;
          case LESS:
            this.fail("disallowed character.");
            break;
          case EOC:
            break;
          default:
            if (this.text.includes("]]>")) {
              this.fail('the string "]]>" is disallowed in char data.');
            }
            this.pushAttrib(this.name, this.text);
            this.name = this.text = "";
            if (c === GREATER) {
              this.openTag();
            } else {
              this.state = S_ATTRIB;
            }
        }
      }
      sCloseTag() {
        const c = this.captureNameChars();
        if (c === GREATER) {
          this.closeTag();
        } else if (isS(c)) {
          this.state = S_CLOSE_TAG_SAW_WHITE;
        } else if (c !== EOC) {
          this.fail("disallowed character in closing tag.");
        }
      }
      sCloseTagSawWhite() {
        switch (this.skipSpaces()) {
          case GREATER:
            this.closeTag();
            break;
          case EOC:
            break;
          default:
            this.fail("disallowed character in closing tag.");
        }
      }
      // END OF STATE ENGINE METHODS
      handleTextInRoot() {
        let { i: start, forbiddenState } = this;
        const { chunk, textHandler: handler } = this;
        scanLoop:
          while (true) {
            switch (this.getCode()) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text.length !== 0) {
                    handler(text + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              case CLOSE_BRACKET:
                switch (forbiddenState) {
                  case FORBIDDEN_START:
                    forbiddenState = FORBIDDEN_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET:
                    forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET_BRACKET:
                    break;
                  default:
                    throw new Error("impossible state");
                }
                break;
              case GREATER:
                if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                  this.fail('the string "]]>" is disallowed in char data.');
                }
                forbiddenState = FORBIDDEN_START;
                break;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                forbiddenState = FORBIDDEN_START;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break scanLoop;
              default:
                forbiddenState = FORBIDDEN_START;
            }
          }
        this.forbiddenState = forbiddenState;
      }
      handleTextOutsideRoot() {
        let { i: start } = this;
        const { chunk, textHandler: handler } = this;
        let nonSpace = false;
        outRootLoop:
          while (true) {
            const code = this.getCode();
            switch (code) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text.length !== 0) {
                    handler(text + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                break outRootLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                nonSpace = true;
                break outRootLoop;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break outRootLoop;
              default:
                if (!isS(code)) {
                  nonSpace = true;
                }
            }
          }
        if (!nonSpace) {
          return;
        }
        if (!this.sawRoot && !this.reportedTextBeforeRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextBeforeRoot = true;
        }
        if (this.closedRoot && !this.reportedTextAfterRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextAfterRoot = true;
        }
      }
      pushAttribNS(name2, value) {
        var _a2;
        const { prefix, local } = this.qname(name2);
        const attr2 = { name: name2, prefix, local, value };
        this.attribList.push(attr2);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr2);
        if (prefix === "xmlns") {
          const trimmed = value.trim();
          if (this.currentXMLVersion === "1.0" && trimmed === "") {
            this.fail("invalid attempt to undefine prefix in XML 1.0");
          }
          this.topNS[local] = trimmed;
          nsPairCheck(this, local, trimmed);
        } else if (name2 === "xmlns") {
          const trimmed = value.trim();
          this.topNS[""] = trimmed;
          nsPairCheck(this, "", trimmed);
        }
      }
      pushAttribPlain(name2, value) {
        var _a2;
        const attr2 = { name: name2, value };
        this.attribList.push(attr2);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr2);
      }
      /**
       * End parsing. This performs final well-formedness checks and resets the
       * parser to a clean state.
       *
       * @returns this
       */
      end() {
        var _a2, _b2;
        if (!this.sawRoot) {
          this.fail("document must contain a root element.");
        }
        const { tags } = this;
        while (tags.length > 0) {
          const tag = tags.pop();
          this.fail(`unclosed tag: ${tag.name}`);
        }
        if (this.state !== S_BEGIN && this.state !== S_TEXT) {
          this.fail("unexpected end.");
        }
        const { text } = this;
        if (text.length !== 0) {
          (_a2 = this.textHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, text);
          this.text = "";
        }
        this._closed = true;
        (_b2 = this.endHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this);
        this._init();
        return this;
      }
      /**
       * Resolve a namespace prefix.
       *
       * @param prefix The prefix to resolve.
       *
       * @returns The namespace URI or ``undefined`` if the prefix is not defined.
       */
      resolve(prefix) {
        var _a2, _b2;
        let uri = this.topNS[prefix];
        if (uri !== void 0) {
          return uri;
        }
        const { tags } = this;
        for (let index = tags.length - 1; index >= 0; index--) {
          uri = tags[index].ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
        }
        uri = this.ns[prefix];
        if (uri !== void 0) {
          return uri;
        }
        return (_b2 = (_a2 = this.opt).resolvePrefix) === null || _b2 === void 0 ? void 0 : _b2.call(_a2, prefix);
      }
      /**
       * Parse a qname into its prefix and local name parts.
       *
       * @param name The name to parse
       *
       * @returns
       */
      qname(name2) {
        const colon = name2.indexOf(":");
        if (colon === -1) {
          return { prefix: "", local: name2 };
        }
        const local = name2.slice(colon + 1);
        const prefix = name2.slice(0, colon);
        if (prefix === "" || local === "" || local.includes(":")) {
          this.fail(`malformed name: ${name2}.`);
        }
        return { prefix, local };
      }
      processAttribsNS() {
        var _a2;
        const { attribList } = this;
        const tag = this.tag;
        {
          const { prefix, local } = this.qname(tag.name);
          tag.prefix = prefix;
          tag.local = local;
          const uri = tag.uri = (_a2 = this.resolve(prefix)) !== null && _a2 !== void 0 ? _a2 : "";
          if (prefix !== "") {
            if (prefix === "xmlns") {
              this.fail('tags may not have "xmlns" as prefix.');
            }
            if (uri === "") {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              tag.uri = prefix;
            }
          }
        }
        if (attribList.length === 0) {
          return;
        }
        const { attributes } = tag;
        const seen = /* @__PURE__ */ new Set();
        for (const attr2 of attribList) {
          const { name: name2, prefix, local } = attr2;
          let uri;
          let eqname;
          if (prefix === "") {
            uri = name2 === "xmlns" ? XMLNS_NAMESPACE : "";
            eqname = name2;
          } else {
            uri = this.resolve(prefix);
            if (uri === void 0) {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              uri = prefix;
            }
            eqname = `{${uri}}${local}`;
          }
          if (seen.has(eqname)) {
            this.fail(`duplicate attribute: ${eqname}.`);
          }
          seen.add(eqname);
          attr2.uri = uri;
          attributes[name2] = attr2;
        }
        this.attribList = [];
      }
      processAttribsPlain() {
        const { attribList } = this;
        const attributes = this.tag.attributes;
        for (const { name: name2, value } of attribList) {
          if (attributes[name2] !== void 0) {
            this.fail(`duplicate attribute: ${name2}.`);
          }
          attributes[name2] = value;
        }
        this.attribList = [];
      }
      /**
       * Handle a complete open tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onopentag``.
       */
      openTag() {
        var _a2;
        this.processAttribs();
        const { tags } = this;
        const tag = this.tag;
        tag.isSelfClosing = false;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        tags.push(tag);
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete self-closing tag. This parser code calls this once it has
       * seen the whole tag. This method checks for well-formeness and then emits
       * ``onopentag`` and ``onclosetag``.
       */
      openSelfClosingTag() {
        var _a2, _b2, _c;
        this.processAttribs();
        const { tags } = this;
        const tag = this.tag;
        tag.isSelfClosing = true;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        (_b2 = this.closeTagHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this, tag);
        const top = this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null;
        if (top === null) {
          this.closedRoot = true;
        }
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete close tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onclosetag``.
       */
      closeTag() {
        const { tags, name: name2 } = this;
        this.state = S_TEXT;
        this.name = "";
        if (name2 === "") {
          this.fail("weird empty close tag.");
          this.text += "</>";
          return;
        }
        const handler = this.closeTagHandler;
        let l = tags.length;
        while (l-- > 0) {
          const tag = this.tag = tags.pop();
          this.topNS = tag.ns;
          handler === null || handler === void 0 ? void 0 : handler(tag);
          if (tag.name === name2) {
            break;
          }
          this.fail("unexpected close tag.");
        }
        if (l === 0) {
          this.closedRoot = true;
        } else if (l < 0) {
          this.fail(`unmatched closing tag: ${name2}.`);
          this.text += `</${name2}>`;
        }
      }
      /**
       * Resolves an entity. Makes any necessary well-formedness checks.
       *
       * @param entity The entity to resolve.
       *
       * @returns The parsed entity.
       */
      parseEntity(entity) {
        if (entity[0] !== "#") {
          const defined = this.ENTITIES[entity];
          if (defined !== void 0) {
            return defined;
          }
          this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
          return `&${entity};`;
        }
        let num = NaN;
        if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
          num = parseInt(entity.slice(2), 16);
        } else if (/^#[0-9]+$/.test(entity)) {
          num = parseInt(entity.slice(1), 10);
        }
        if (!this.isChar(num)) {
          this.fail("malformed character entity.");
          return `&${entity};`;
        }
        return String.fromCodePoint(num);
      }
    };
    exports.SaxesParser = SaxesParser2;
  }
});

// src/node-worker.js
import { parentPort, workerData } from "node:worker_threads";

// src/core.js
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";

// src/identifiers.js
var protein = /^(?:[OPQ]\d[A-Z0-9]{3}\d|[A-NR-Z]\d(?:[A-Z][A-Z0-9]{2}\d){1,2})$/;
var gene = /^(ENSG\d{11}|ENSMUSG\d{11})(?:\.([1-9]\d*))?$/;
var ent = /^(?:GENE[\s_-]*ID|ENTREZ(?:[\s_-]*GENE)?(?:[\s_-]*ID)?|NCBI(?:[\s_-]*GENE)?(?:[\s_-]*ID)?)\s*[:：]\s*(.*)$/;
var uni = /^(?:UNIPROT(?:KB)?|SWISS[- ]?PROT)\s*[:：]\s*(.*)$/;
var ens = /^ENSEMBL(?:[\s_-]*GENE)?(?:[\s_-]*ID)?\s*[:：]\s*(.*)$/;
var auth = /^(HGNC|MGI)(?:\s*[:：]\s*|\s+(?=\d+\b))(.*)$/;
var name = { HGNC: "HGNC", MGI: "MGI", uniprot: "UniProt", ensembl: "Ensembl", entrez: "NCBI Gene" };
var types = { HGNC: "authority", MGI: "authority" };
var bad = (status, note) => ({ status, notes: [note] });
function normalizeID(text, namespace = "auto", columnKind = "auto", known = false) {
  const input = text.toUpperCase();
  let key2 = input, explicit = "", prefix = false, m;
  const notes = [];
  if (m = auth.exec(input)) {
    explicit = m[1];
    key2 = m[2];
    prefix = true;
  } else if (m = ent.exec(input)) {
    explicit = "entrez";
    key2 = m[1];
    prefix = true;
  } else if (m = uni.exec(input)) {
    explicit = "uniprot";
    key2 = m[1];
    prefix = true;
  } else if (m = ens.exec(input)) {
    explicit = "ensembl";
    key2 = m[1];
    prefix = true;
  }
  if ((m = /^(?:SP|TR)\|([^|]+)\|([A-Z0-9_.-]+)$/.exec(key2)) && (!explicit || explicit === "uniprot")) {
    explicit = "uniprot";
    key2 = m[1];
    notes.push("仅按 UniProt 登录号核对基因，本次未核验条目名和审核状态");
  }
  if (/[\n\r\t,;，；、|]/.test(key2)) {
    if (!known || explicit || columnKind !== "auto")
      return bad("multiple", "一个单元格中可能有多个编号，请拆成独立行并核对物种");
    notes.push("按数据库收录的完整名称检索，未按标点拆分");
  }
  if (/^[+-]?\d+(?:\.\d+)?E[+-]?\d+$|^\d+\.\d+$/.test(key2)) {
    if (!known || !["alias", "previous"].includes(namespace))
      return bad("number", "数字可能被电子表格改写，请从原始数据按文本重新导入");
    notes.push("数字形态的名称仅按明确指定的类型核对，请核实原文");
  }
  if (columnKind !== "auto" && !Object.hasOwn(name, columnKind))
    return bad("namespace", "无法识别列的数据库类型");
  if (columnKind !== "auto" && explicit && columnKind !== explicit)
    return bad("namespace", "数据库前缀与所选编号列不符");
  if (!explicit && columnKind !== "auto") {
    explicit = columnKind;
    notes.push("按列标题限定为 " + name[columnKind]);
  }
  const iso = /^([A-Z0-9]{6}|[A-Z0-9]{10})-([1-9]\d*)$/.exec(key2);
  if (!explicit && iso && protein.test(iso[1])) explicit = "uniprot";
  const ensId = gene.exec(key2);
  if (!explicit && ensId?.[2]) explicit = "ensembl";
  if (!explicit && namespace === "auto" && /^\d+$/.test(key2)) {
    explicit = "entrez";
    notes.push("无前缀的纯数字按 NCBI Gene ID 核对，若为 HGNC 或 MGI 请补充前缀");
  }
  const requested = explicit ? types[explicit] || explicit : namespace;
  if (explicit && namespace !== "auto" && namespace !== requested)
    return bad("namespace", "编号所指数据库与指定的检索类型不符");
  const malformed = () => bad(
    "namespace",
    "请核对 " + (name[explicit] || name[requested] || "HGNC / MGI") + " 编号格式，未跨数据库尝试匹配"
  );
  if (requested === "authority") {
    if (!["HGNC", "MGI"].includes(explicit) || !/^[1-9]\d*$/.test(key2)) return malformed();
    key2 = explicit + ":" + key2;
    if (key2 !== input) notes.push("已按 " + explicit + " 权威编号格式检索");
  } else if (requested === "entrez") {
    if (!/^[1-9]\d*$/.test(key2)) return malformed();
  } else if (requested === "uniprot") {
    if (iso && protein.test(iso[1])) {
      key2 = iso[1];
      notes.push(
        "仅按 UniProt 主登录号 " + key2 + " 核对基因。GeneID 本次未验证异构体 " + iso[2] + " 的存在性或功能，不能判断其他来源是否验证过该异构体"
      );
    } else if (!protein.test(key2)) return malformed();
  } else if (requested === "ensembl") {
    if (!ensId) return malformed();
    key2 = ensId[1];
    if (ensId[2]) notes.push("去除 Ensembl 版本后缀 ." + ensId[2] + " 检索，GeneID 本次未核验该版本的有效性");
  } else if (namespace === "auto" && /^([A-Z0-9]{6}|[A-Z0-9]{10})-\d+$/.test(key2) && protein.test(key2.split("-")[0])) {
    return bad("namespace", "UniProt 异构体后缀应为不含前导零的正整数");
  } else if (namespace === "auto" && /^(?:ENS(?:MUS)?[TPER]\d{11}|[NX][MRP]_\d+)(?:\.\d+)?$/.test(input)) {
    notes.push("当前版本不做转录本、蛋白稳定编号或 RefSeq 到基因的转换，请使用基因级编号");
  }
  if (prefix && requested !== "authority") notes.unshift("按 " + name[explicit] + " 前缀限定检索");
  return { key: key2, namespace: requested, notes };
}

// src/table.js
var import_saxes = __toESM(require_saxes(), 1);

// node_modules/.pnpm/fflate@0.8.4/node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o + i2 + 4] = dat[i2];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i2 = wi; i2 < z; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i2 = 0; i2 < 256; ++i2) {
    var c = i2, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i2] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i2 = 0; i2 < d.length; ++i2)
        cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
  for (; v; ++b)
    v -= d[b] = v % 256, v /= 256;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i2 = 0; i2 < str.length; ++i2)
      ar_1[i2] = str.charCodeAt(i2);
    return ar_1;
  }
  if (te)
    return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i2 = 0; i2 < l; ++i2) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i2 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i2);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
  return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      le += l + 4;
    }
  }
  if (le > 65535)
    err(9);
  return le;
};
var z64es = function(su, sc, lh) {
  return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, col = co && co.length;
  var ex = f.extra, su = f.size;
  if (ex && ex[1])
    err(9);
  wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
  if (ce >= 0)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c >= 0) {
    var z64s = z64es(su, c, ce);
    if (z64s) {
      var z64e = new u8(z64s - 4);
      ex = mrg(ex || {}, { 1: z64e });
      wbytes8(z64e, 0, su);
      wbytes8(z64e, 8, c);
      if (ce >= 0) {
        wbytes8(z64e, 16, ce);
        ce = 4294967295;
      }
      su = c = 4294967295;
    }
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c);
    wbytes(d, b + 8, su);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exfl(ex)), b += 16;
  if (ce >= 0) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes(d, b, +k);
    wbytes(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var zfl = function(c, e) {
  return c > 65535 || e > 4294967295 ? 98 : 22;
};
var wzf = function(o, b, p, c, d, e) {
  if (c > 65535 || e > 4294967295) {
    wbytes(o, b, 101075792);
    o[b + 4] = 44;
    o[b + 12] = o[b + 14] = 45;
    wbytes8(o, b + 24, c);
    wbytes8(o, b + 32, c);
    wbytes8(o, b + 40, d);
    wbytes8(o, b + 48, e);
    wbytes(o, b + 56, 117853008);
    wbytes8(o, b + 64, b + p);
    o[b + 72] = 1;
    c = 65535, d = e = 4294967295, b += 76;
  }
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = /* @__PURE__ */ Object.create(null);
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    if (ms > 65535)
      err(15);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
    tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
    o += linc;
  }
  var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
  for (var i2 = 0; i2 < files.length; ++i2) {
    var f = files[i2];
    out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
    o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
  }
  wzf(out, o, 0, files.length, cdl, oe);
  return out;
}
function unzipSync(data, opts) {
  var files = /* @__PURE__ */ Object.create(null);
  var l = data.length;
  var e = l - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  var o = b4(data, e + 16);
  if (b4(data, e - 20) == 117853008) {
    var ze = b8(data, e - 12);
    if (b4(data, ze) == 101075792) {
      c = b4(data, ze + 32);
      o = b8(data, ze + 48);
    }
  }
  if (!c)
    return files;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
    o = no;
    if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files[fn] = slc(data, b, b + sc);
      else if (c_1 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files;
}

// src/table.js
var MiB = 1024 * 1024;
var maxRows = 1e4;
var maxColumns = 256;
var maxCell = 32767;
var fail = (message) => {
  throw Error("GeneID · " + message);
};
var key = (name2) => name2.trim().toLowerCase().replace(/[\s._-]/g, "");
var geneNames = new Set(
  [
    "id",
    "input",
    "query",
    "identifier",
    "gene",
    "genes",
    "geneid",
    "genename",
    "genesymbol",
    "symbol",
    "approved symbol",
    "official symbol",
    "gene symbol/id",
    "gene identifier",
    "input id",
    "alias",
    "ensembl",
    "ensembl id",
    "ensembl gene id",
    "entrez",
    "entrez id",
    "entrez gene id",
    "ncbi gene id",
    "uniprot",
    "uniprot id",
    "uniprot accession",
    "uniprotkb",
    "hgnc",
    "hgnc id",
    "mgi",
    "mgi id",
    "ncbi gene",
    "ncbi geneid",
    "ncbi id",
    "entrezgene",
    "ensembl gene",
    "entrez编号",
    "uniprot登录号",
    "hgnc编号",
    "mgi编号",
    "基因",
    "基因名",
    "基因名称",
    "基因符号",
    "基因编号",
    "基因id",
    "基因标识符",
    "基因标识",
    "别名",
    "输入",
    "输入id",
    "原始id",
    "原始输入",
    "标识符",
    "编号",
    "目标基因",
    "目标",
    "待查基因",
    "查询值"
  ].map(key)
);
var speciesNames = new Set(
  [
    "species",
    "organism",
    "taxon",
    "taxid",
    "taxon id",
    "taxonomy id",
    "ncbi taxon id",
    "ncbi tax id",
    "物种",
    "物种名",
    "物种名称",
    "物种id",
    "来源物种",
    "物种编号"
  ].map(key)
);
var strictColumns = new Map(
  Object.entries({
    HGNC: ["hgnc", "hgnc id", "hgnc编号"],
    MGI: ["mgi", "mgi id", "mgi编号"],
    uniprot: ["uniprot", "uniprot id", "uniprot accession", "uniprotkb", "uniprot登录号"],
    ensembl: ["ensembl", "ensembl id", "ensembl gene", "ensembl gene id"],
    entrez: [
      "entrez",
      "entrez id",
      "entrez gene",
      "entrez gene id",
      "entrez编号",
      "ncbi gene id",
      "ncbi gene",
      "ncbi id"
    ]
  }).flatMap(([kind2, headers]) => headers.map((s) => [key(s), kind2]))
);
var columnKindFor = (value) => strictColumns.get(key(value)) || "auto";
function select(headers, requested, names, label, optional = false) {
  const indices2 = [];
  headers.forEach((value, i2) => {
    if (requested ? value.trim() === requested.trim() : names.has(key(value))) indices2.push(i2);
  });
  if (indices2.length > 1) fail(label + "匹配多列，请指定唯一的表头名称或修改重复表头。");
  if (!indices2.length && (requested || !optional))
    fail("未找到" + label + "，请在第一行保留表头，指定列名或使用 gene 和 species。");
  return indices2[0];
}
var dateText = /^(?:(?:\d{4}[-/.年])?\d{1,2}[-/.月]\d{1,2}(?:日|[-/.]\d{2,4})?|(?:\d{1,2}[-/ ])?(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:[-/ ]\d{1,4}){0,2})(?:[ t]\d{1,2}:\d{2}.*)?$/i;
function issueOf(value) {
  const t = value.trim();
  if (/^[=+@]|^-\d+\s*[+*/]/.test(t)) return "formula";
  if (/\d/.test(t) && dateText.test(t)) return "date";
  if (/^#(?:N\/A|REF!|DIV\/0!|NAME\?|VALUE!|NUM!|NULL!)$/i.test(t)) return "error";
  return "";
}
function parseDelimited(text, separator, accept) {
  let cells = [], field = "", quoted = false, closed = false, row = 1;
  function finishCell() {
    if (cells.length === maxColumns || field.length > maxCell)
      fail("列数超过 256 或单元格超过 32767 个字符。");
    cells.push({ value: field });
    field = "";
    closed = false;
  }
  function finishRow() {
    finishCell();
    accept(row++, cells);
    cells = [];
  }
  for (let i2 = 0; i2 < text.length; i2++) {
    const c = text[i2];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i2 + 1] === '"') {
        field += '"';
        i2++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === separator) finishCell();
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && text[i2 + 1] === "\n") i2++;
      finishRow();
    } else if (closed || c === '"' && field.length) fail("第 " + row + " 行的双引号位置有误。");
    else if (c === '"') quoted = true;
    else field += c;
    if (field.length > maxCell) fail("单元格超过 32767 个字符。");
  }
  if (quoted) fail("文本表格含未闭合的引号。");
  if (field || closed || cells.length) finishRow();
}
function utf8(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    fail("无法解码，请另存为 UTF-8 或标准 XLSX。");
  }
}
function parseXml(bytes, open, close, chars) {
  if (!bytes) fail("XLSX 缺少必要的工作簿或工作表。");
  const parser = new import_saxes.SaxesParser();
  let depth = 0;
  const local = (name2) => name2.slice(name2.indexOf(":") + 1);
  parser.on("doctype", () => fail("XLSX 不允许 XML 文档类型声明。"));
  parser.on("error", () => fail("XLSX 内部 XML 格式错误。"));
  parser.on("opentag", ({ name: name2, attributes }) => {
    if (++depth > 64) fail("XLSX 内部 XML 嵌套过深。");
    open(local(name2), attributes);
  });
  parser.on("closetag", ({ name: name2 }) => {
    depth--;
    close?.(local(name2));
  });
  if (chars) {
    parser.on("text", chars);
    parser.on("cdata", chars);
  }
  parser.write(utf8(bytes)).close();
}
function workbookParts(buffer) {
  let total = 0, count = 0;
  const seen = /* @__PURE__ */ new Set();
  try {
    return unzipSync(buffer, {
      filter({ name: name2, size, originalSize, compression }) {
        if (++count > 2048) fail("XLSX 压缩包条目过多。");
        if (!/^xl\/(?:workbook\.xml|_rels\/workbook\.xml\.rels|styles\.xml|sharedStrings\.xml|worksheets\/[\w.-]+\.xml)$/.test(
          name2
        ))
          return false;
        total += originalSize;
        if (total > 48 * MiB || size > buffer.length || !compression && size !== originalSize || seen.has(name2))
          fail("XLSX 内部文件超过 48 MiB、大小异常或有重名文件。");
        seen.add(name2);
        return true;
      }
    });
  } catch (e) {
    if (e.message.startsWith("GeneID")) throw e;
    fail("无法打开 XLSX，请使用未加密的有效 .xlsx 文件。");
  }
}
var unescapeCell = (s) => s.replace(/_x([\da-f]{4})_/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
function sharedStrings(bytes) {
  const strings = [];
  if (!bytes) return strings;
  let value = "", text = false, phonetic = false;
  parseXml(
    bytes,
    (name2) => {
      if (name2 === "si") value = "";
      if (name2 === "rPh") phonetic = true;
      if (name2 === "t" && !phonetic) text = true;
    },
    (name2) => {
      if (name2 === "si") {
        if (strings.length >= 5e5 || value.length > maxCell) fail("XLSX 共享字符串超限。");
        strings.push(unescapeCell(value));
      }
      if (name2 === "rPh") phonetic = false;
      if (name2 === "t") text = false;
    },
    (s) => {
      if (text) value += s;
    }
  );
  return strings;
}
function dateStyles(bytes) {
  const formats = /* @__PURE__ */ new Map(), date = [];
  if (!bytes) return date;
  let cellXfs = false;
  parseXml(
    bytes,
    (name2, a) => {
      if (name2 === "numFmt") {
        if (a.formatCode?.length > 1024) fail("XLSX 单元格格式过长。");
        const fmt = (a.formatCode || "").replace(/"[^"]*"|\\.|\[[^\]]*\]/g, "");
        formats.set(+a.numFmtId, /[ymdhs]/i.test(fmt) || /\[[hms]+\]/i.test(a.formatCode || ""));
      }
      if (name2 === "cellXfs") cellXfs = true;
      if (cellXfs && name2 === "xf") {
        const n = +a.numFmtId;
        date.push(
          formats.get(n) ?? (n >= 14 && n <= 22 || n >= 27 && n <= 36 || n >= 45 && n <= 47 || n >= 50 && n <= 58)
        );
      }
    },
    (name2) => {
      if (name2 === "cellXfs") cellXfs = false;
    }
  );
  return date;
}
function parseWorkbook(buffer, requested, accept, onSheets) {
  const parts = workbookParts(buffer);
  const sheets = [], paths = /* @__PURE__ */ new Map();
  parseXml(parts["xl/workbook.xml"], (name2, a) => {
    if (name2 === "sheet")
      sheets.push({
        name: a.name,
        hidden: ["hidden", "veryHidden"].includes(a.state),
        rel: a["r:id"] ?? a[Object.keys(a).find((k) => k.endsWith(":id"))]
      });
  });
  const visible = sheets.filter((s) => !s.hidden);
  if (!visible.length || visible.some((s) => !s.name || s.name.length > 31) || new Set(visible.map((s) => s.name.toLowerCase())).size !== visible.length)
    fail("需要名称有效且唯一的可见工作表。");
  const sheet = requested ? visible.find((s) => s.name === requested) : visible[0];
  onSheets?.(
    visible.map((s) => s.name),
    sheets.length - visible.length,
    sheet?.name
  );
  if (!sheet) fail("未找到所选工作表，请核对表名。");
  parseXml(parts["xl/_rels/workbook.xml.rels"], (name2, a) => {
    if (name2 === "Relationship" && a.TargetMode !== "External" && a.Target && a.Type?.endsWith("/worksheet")) {
      if (paths.has(a.Id)) fail("工作表引用重复。");
      paths.set(a.Id, a.Target.startsWith("/") ? a.Target.slice(1) : "xl/" + a.Target.replace(/^\.\//, ""));
    }
  });
  if (!/^xl\/worksheets\/[\w.-]+\.xml$/.test(paths.get(sheet.rel))) fail("所选页面不是可读取的工作表。");
  const strings = sharedStrings(parts["xl/sharedStrings.xml"]), dates = dateStyles(parts["xl/styles.xml"]);
  let n = 0, row, index, cell, accumulating, phonetic = false;
  parseXml(
    parts[paths.get(sheet.rel)],
    (name2, a) => {
      if (name2 === "row") {
        const next = a.r === void 0 ? n + 1 : +a.r;
        if (!Number.isInteger(next) || next <= n || row) fail("工作表行号重复或无效。");
        n = next;
        row = [];
      } else if (name2 === "c" && row) {
        index = row.length;
        if (a.r) {
          const ref = /^([A-Z]{1,3})(\d+)$/.exec(a.r);
          if (!ref || +ref[2] !== n) fail("单元格地址无效。");
          index = 0;
          for (const c of ref[1]) index = index * 26 + c.charCodeAt(0) - 64;
          index--;
        }
        if (index >= maxColumns || row[index]) fail("工作表列数超过 256 或存在重复单元格。");
        cell = { type: a.t || "n", style: +a.s || 0, value: "" };
      } else if (cell) {
        if (name2 === "rPh") phonetic = true;
        if (name2 === "f") {
          cell.formula = "";
          accumulating = "formula";
        }
        if (name2 === "v" || name2 === "t" && !phonetic) accumulating = "value";
      }
    },
    (name2) => {
      if (name2 === "row" && row) {
        accept(n, row);
        row = null;
      }
      if (name2 === "rPh") phonetic = false;
      if (["t", "v", "f"].includes(name2)) accumulating = void 0;
      if (name2 !== "c" || !cell) return;
      let { value, type, style, formula } = cell, issue = "";
      if (formula !== void 0) {
        issue = "formula";
        value = "=" + formula;
      } else if (type === "s") {
        if (!/^\d+$/.test(value) || strings[+value] === void 0) fail("共享字符串索引无效。");
        value = strings[+value];
      } else if (type === "inlineStr" || type === "str") value = unescapeCell(value);
      else if (!["n", "d"].includes(type)) issue = "error";
      else if (value && (type === "d" || dates[style])) issue = "date";
      else if (value && style !== 0 && dates[style] === void 0) issue = "error";
      if (value.length > maxCell) fail("单元格超过 32767 个字符。");
      row[index] = { value, issue };
      cell = void 0;
    },
    (s) => {
      if (accumulating && cell) cell[accumulating] += s;
    }
  );
  return sheet.name;
}
function parseTable(buffer, { format, sheet, idColumn, speciesColumn, namespace, headerless = false } = {}, preview2 = false) {
  if (headerless && !["tsv", "csv"].includes(format)) fail("无表头模式仅用于粘贴的文本表格。");
  const firstRow = headerless ? 1 : 2;
  if (!(buffer instanceof Uint8Array) || !buffer.length || buffer.length > 12 * MiB)
    fail("请选择 12 MiB 以内的非空表格。");
  for (const opt of [idColumn, speciesColumn, sheet])
    if (opt != null && typeof opt !== "string") fail("工作表与列名须使用文本。");
  const rows = [], stop = /* @__PURE__ */ Symbol("header read");
  let visibleSheets = [], hiddenSheets = 0;
  let headers, idIndex, speciesIndex, sheetName = "", selectedChars = 0;
  function accept(n, cells) {
    if (n > maxRows + firstRow - 1) fail("每次最多处理 10000 行数据，请拆分表格。");
    if (!headers) {
      if (headerless) {
        if (n !== 1 || !cells.some((c) => c?.value?.trim() || c?.issue)) fail("请将首条数据放在第一行。");
        headers = Array.from(cells, (_, i2) => "第 " + (i2 + 1) + " 列");
      } else {
        if (n !== 1 || cells.some((c) => c.issue || /^[=+@]/.test(c.value.trim())))
          fail("第一行需为纯文本表头。");
        headers = Array.from(cells, (c) => c?.value ?? "");
      }
      if (preview2) throw stop;
      idIndex = select(headers, idColumn, geneNames, "基因列");
      speciesIndex = select(headers, speciesColumn, speciesNames, "物种列", true);
      if (idIndex === speciesIndex) fail("基因列与物种列不能相同。");
      if (!headerless) return;
    }
    if (!cells.some((c) => c.value || c.issue)) return;
    if (cells.length > headers.length && cells.slice(headers.length).some((c) => c.value || c.issue))
      fail(
        "第 " + n + (headerless ? " 行存在超出首行的非空列，请核对制表符和字段数。" : " 行存在超出表头的非空列，请检查分隔符或为每列补齐表头。")
      );
    while (rows.length < n - firstRow)
      rows.push({ row: rows.length + firstRow, id: "", species: "", issue: "" });
    const gene2 = cells[idIndex], source2 = cells[speciesIndex];
    const id = gene2?.value ?? "", species2 = source2?.value ?? "";
    selectedChars += id.length + species2.length;
    if (selectedChars > 4 * MiB) fail("基因和物种两列的文本过长，请拆分表格。");
    const asAlias = ["alias", "previous"].includes(namespace) && issueOf(id) === "date";
    rows.push({
      row: n,
      id,
      species: species2,
      issue: gene2?.issue || source2?.issue || issueOf(species2) || (asAlias ? "" : issueOf(id))
    });
  }
  try {
    if (format === "xlsx")
      sheetName = parseWorkbook(buffer, sheet, accept, (names, count, name2) => {
        visibleSheets = names;
        hiddenSheets = count;
        sheetName = name2;
      });
    else if (format === "csv" || format === "tsv") {
      if (sheet) fail("仅 XLSX 可指定工作表。");
      parseDelimited(utf8(buffer), format === "csv" ? "," : "	", accept);
    } else fail("仅支持 csv、tsv 和 xlsx 格式。");
  } catch (e) {
    if (e !== stop) throw e;
  }
  if (!headers || !preview2 && !rows.length) fail("表格缺少表头或数据行。");
  if (preview2) {
    const matches = (names) => headers.filter((h) => h.length <= 80 && names.has(key(h)));
    const ids2 = matches(geneNames), species2 = matches(speciesNames);
    return {
      format,
      sheet: sheetName,
      ...preview2 === "local" ? { headers: headers.map((h) => h.length <= 160 ? h : "") } : {},
      visibleSheets: preview2 === "local" ? visibleSheets : visibleSheets.slice(0, 40),
      visibleSheetCount: visibleSheets.length,
      hiddenSheets,
      columnCount: headers.length,
      idColumns: ids2.slice(0, 25).map((header) => ({ header, kind: columnKindFor(header) })),
      speciesColumns: species2.slice(0, 25),
      canAutoSelect: ids2.length === 1 && species2.length <= 1,
      truncated: preview2 !== "local" && visibleSheets.length > 40 || ids2.length > 25 || species2.length > 25 || preview2 === "local" && headers.some((h) => h.length > 160)
    };
  }
  return {
    sheet: sheetName,
    headers,
    rows,
    idColumn: headers[idIndex],
    speciesColumn: headers[speciesIndex] || "",
    columnKind: columnKindFor(headers[idIndex])
  };
}
function readTable(buffer, options2) {
  return parseTable(buffer, options2);
}
function inspectTable(buffer, options2, local = false) {
  return parseTable(buffer, options2, local ? "local" : true);
}
var main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
var rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
var mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
var xml = (body) => strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + body);
var attr = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
var relationships = (entries) => xml(
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + entries.map(
    ([kind2, target], i2) => '<Relationship Id="rId' + (i2 + 1) + '" Type="' + rel + "/" + kind2 + '" Target="' + target + '"/>'
  ).join("") + "</Relationships>"
);
var styleXml = '<styleSheet xmlns="' + main + '"><fonts count="3">' + ["FF17375E", "FFFFFFFF", "FF244D92"].map(
  (color, i2) => "<font>" + (i2 ? "<b/>" : "") + '<sz val="11"/><color rgb="' + color + '"/><name val="Microsoft YaHei"/></font>'
).join("") + '</fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + ["FF2967C6", "FFF2F7FF", "FFDAEBFF", "FFFFEBC9", "FFFFDEDF"].map(
  (c) => '<fill><patternFill patternType="solid"><fgColor rgb="' + c + '"/><bgColor indexed="64"/></patternFill></fill>'
).join("") + '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">' + [0, 2, 3, 4, 5, 6, 0].map(
  (fill, i2) => '<xf numFmtId="' + (i2 === 6 ? 49 : 0) + '" fontId="' + (i2 === 1 ? 1 : i2 >= 3 && i2 <= 5 ? 2 : 0) + '" fillId="' + fill + '" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>'
).join("") + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
function column(index) {
  let text = "";
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26))
    text = String.fromCharCode(65 + (n - 1) % 26) + text;
  return text;
}
function renderSheet(rows, options2 = {}) {
  const count = rows[0]?.length;
  if (!count || count > 16384 || rows.length > 1048576) fail("工作表缺少表头或超出 Excel 行列限制。");
  const range = "A1:" + column(count - 1) + rows.length;
  const widths = Array.from({ length: count }, (_, i2) => options2.widths?.[i2] || 13), data = [];
  const statusColumns = rows[0].map((h) => ["状态", "源匹配状态", "需复核项", "同源情况"].includes(h));
  for (const [r, row] of rows.entries()) {
    if (row.length > count) fail("输出列数超过表头列数。");
    let line = '<row r="' + (r + 1) + '"' + (r === 0 ? ' ht="28" customHeight="1"' : "") + ">";
    for (let i2 = 0; i2 < count; i2++) {
      const value = row[i2] ?? "", s = String(value);
      if (s.length > maxCell) fail("单元格超过 32767 个字符，请拆分后导出。");
      if (r < 500)
        widths[i2] = Math.max(widths[i2], Math.min(68, s.replace(/[^\x00-\x7f]/g, "xx").length + (r ? 3 : 6)));
      let style = r ? r % 2 ? 0 : 2 : 1;
      if (r && statusColumns[i2] && s) {
        if (s === "唯一匹配") style = 3;
        else if (["多个候选", "曾用名或别名", "同源一对多", "一对多", "未收录", "输入格式待核", "未匹配"].includes(s))
          style = 4;
        else if (s !== "单个候选") style = 5;
      }
      line += '<c r="' + column(i2) + (r + 1) + '" s="' + style + '"';
      if (Number.isFinite(value)) line += "><v>" + value + "</v></c>";
      else {
        const literal = s.replace(/_x([\da-f]{4})_/gi, "_x005F_x$1_").replace(
          /[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,
          (c) => "_x" + c.charCodeAt(0).toString(16).padStart(4, "0") + "_"
        );
        line += ' t="inlineStr"><is><t xml:space="preserve">' + attr(literal).replaceAll("\r", "&#13;") + "</t></is></c>";
      }
    }
    data.push(line + "</row>");
  }
  return xml(
    '<worksheet xmlns="' + main + '"><dimension ref="' + range + '"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="25"/><cols>' + widths.map(
      (w, i2) => '<col min="' + (i2 + 1) + '" max="' + (i2 + 1) + '" width="' + w + '" customWidth="1"' + (options2.textColumns?.includes(i2) ? ' style="6"' : "") + "/>"
    ).join("") + "</cols><sheetData>" + data.join("") + '</sheetData><autoFilter ref="' + range + '"/>' + (options2.speciesDropDown ? '<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" errorTitle="请核对物种" error="请从下拉列表中选择或留空" sqref="B2:B10001"><formula1>"人,小鼠,human,mouse,9606,10090"</formula1></dataValidation></dataValidations>' : "") + "</worksheet>"
  );
}
function writeWorkbook(sheets) {
  if (!sheets.length) fail("缺少输出工作表。");
  const files = {
    "_rels/.rels": relationships([["officeDocument", "xl/workbook.xml"]]),
    "xl/styles.xml": xml(styleXml)
  };
  const names = /* @__PURE__ */ new Set(), tags = [], links = [], types2 = [];
  for (const [index, { name: name2, rows }] of sheets.entries()) {
    if (!name2 || name2.length > 31 || /[:\\/?*[\]\x00-\x1f]|^'|'$/.test(name2) || names.has(name2.toLowerCase()))
      fail("工作表名称重复或无效。");
    names.add(name2.toLowerCase());
    const id = index + 1, target = "worksheets/sheet" + id + ".xml";
    tags.push('<sheet name="' + attr(name2) + '" sheetId="' + id + '" r:id="rId' + id + '"/>');
    links.push(["worksheet", target]);
    types2.push('<Override PartName="/xl/' + target + '" ContentType="' + mime + 'worksheet+xml"/>');
    files["xl/" + target] = renderSheet(rows, sheets[index]);
  }
  files["xl/workbook.xml"] = xml(
    '<workbook xmlns="' + main + '" xmlns:r="' + rel + '"><bookViews><workbookView/></bookViews><sheets>' + tags.join("") + "</sheets></workbook>"
  );
  files["xl/_rels/workbook.xml.rels"] = relationships([...links, ["styles", "styles.xml"]]);
  files["[Content_Types].xml"] = xml(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + mime + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + mime + 'styles+xml"/>' + types2.join("") + "</Types>"
  );
  const packed = zipSync(files, { level: 4, mtime: new Date(2e3, 0, 1) });
  return typeof Buffer === "undefined" ? packed : Buffer.from(packed.buffer, packed.byteOffset, packed.byteLength);
}

// src/engine.js
var list = (s) => s ? s.split("|") : [];
var upper = (s) => s.toUpperCase();
var sets = ["authority", "official", "", "", "previous", "alias", "entrez", "ensembl", "uniprot"];
var allowed = [0, 1, 4, 5, 6, 7, 8];
var speciesNames2 = { auto: "未指定", human: "人", mouse: "小鼠" };
var labels = {
  unique: "唯一匹配",
  ambiguous: "多个候选",
  unmatched: "未匹配",
  date: "疑似日期",
  formula: "公式待核",
  error: "单元格异常",
  empty: "空值",
  species: "物种不支持",
  conflict: "物种冲突",
  invalid: "输入过长",
  namespace: "编号类型或格式冲突",
  multiple: "疑似多个编号",
  number: "数字格式待核"
};
var basis = {
  official: "现行符号",
  previous: "曾用符号",
  alias: "别名",
  authority: "权威编号",
  entrez: "NCBI Gene ID",
  ensembl: "Ensembl Gene ID",
  uniprot: "UniProt"
};
function species(value) {
  const s = String(value ?? "").trim().toLowerCase();
  if (["", "auto", "自动", "未知", "unknown"].includes(s)) return "auto";
  if (["homo sapiens", "h. sapiens", "human", "hsa", "9606", "人", "人类", "人源"].includes(s)) return "human";
  if (["mus musculus", "m. musculus", "mouse", "mmu", "10090", "小鼠", "小鼠源"].includes(s)) return "mouse";
  return "";
}
var isHuman = (s) => s.startsWith("HGNC:");
var kind = (s) => isHuman(s) ? "human" : "mouse";
function insert(index, key2, row) {
  const prev = index.get(key2);
  if (prev === void 0) index.set(key2, row);
  else if (typeof prev === "number") {
    if (prev !== row) index.set(key2, [prev, row]);
  } else if (prev.at(-1) !== row) prev.push(row);
}
var indices = (value) => value === void 0 ? [] : typeof value === "number" ? [value] : value;
var pause = () => new Promise((r) => typeof setImmediate === "function" ? setImmediate(r) : setTimeout(r, 0));
async function build(load, meta) {
  const lines = (await load()).replace(/\n$/, "").split("\n");
  const index = /* @__PURE__ */ new Map(), groups = /* @__PURE__ */ new Map();
  for (let i2 = 0; i2 < lines.length; i2++) {
    const row = lines[i2].split("	");
    for (const col of allowed) for (const item of list(row[col])) insert(index, upper(item), i2);
    for (const g of list(row[9])) insert(groups, g, i2);
    if (i2 % 8192 === 0) await pause();
  }
  if (lines.length !== meta.human + meta.mouse) throw Error("GeneID 条目计数异常。");
  return { lines, index, groups };
}
function card(cols) {
  const [accession, symbol, name2, type, , , entrez, ensembl, uniprot] = cols;
  const source2 = kind(accession);
  return {
    species: source2,
    accession,
    symbol,
    name: name2,
    type,
    entrez: list(entrez),
    ensembl: list(ensembl),
    uniprot: list(uniprot),
    url: source2 === "human" ? "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/" + accession : "https://www.informatics.jax.org/marker/" + accession
  };
}
function match(db, key2, filter) {
  const matches = [];
  for (const i2 of indices(db.index.get(key2))) {
    const r = db.lines[i2].split("	"), evidence = [];
    for (const col of allowed) {
      if (filter !== "auto" && filter !== sets[col]) continue;
      for (const val of list(r[col])) if (upper(val) === key2) evidence.push({ via: sets[col], value: val });
    }
    if (!evidence.length) continue;
    const homologs = /* @__PURE__ */ new Map();
    for (const group of list(r[9]))
      for (const other of indices(db.groups.get(group))) {
        if (isHuman(db.lines[other]) === isHuman(r[0])) continue;
        if (!homologs.has(other)) homologs.set(other, { ...card(db.lines[other].split("	")), groups: [] });
        homologs.get(other).groups.push(group);
      }
    matches.push({ ...card(r), evidence, homologs: [...homologs.values()] });
  }
  return matches;
}
function createRuntime(meta, load) {
  let pending, expiry;
  async function resolve(inputs, options2 = {}, signal) {
    signal?.throwIfAborted();
    const standard = species(options2.species), filter = options2.namespace ?? "auto";
    if (!standard || !["auto", ...Object.keys(basis)].includes(filter))
      throw Error("请核对物种及输入类型。仅支持人和小鼠。");
    clearTimeout(expiry);
    pending ??= build(load, meta);
    let db;
    try {
      db = await pending;
    } catch (error) {
      pending = void 0;
      throw error;
    }
    expiry = setTimeout(() => {
      pending = void 0;
    }, 18e4);
    expiry.unref?.();
    const seen = /* @__PURE__ */ new Map(), genes = /* @__PURE__ */ new Map(), cache = /* @__PURE__ */ new Map(), rows = [];
    const summary = {
      total: inputs.length,
      unique: 0,
      ambiguous: 0,
      unmatched: 0,
      blocked: 0,
      duplicateInputs: 0,
      repeatedGenes: 0,
      multiHomology: 0,
      noHomology: 0
    };
    let detailCount = 0;
    for (const input of inputs) {
      if (rows.length && rows.length % 500 === 0) await pause();
      signal?.throwIfAborted();
      const raw = input.id, text = raw.trim(), source2 = species(input.species);
      const requested = source2 === "auto" ? standard : source2;
      const result = {
        row: input.row,
        input: raw,
        speciesInput: input.species || "",
        species: requested,
        notes: [],
        candidates: []
      };
      rows.push(result);
      const rawDate = issueOf(text) === "date" && ["alias", "previous"].includes(filter);
      const problem = input.issue || (rawDate ? "" : issueOf(text));
      if (rawDate && !problem) result.notes.push("文本形似日期，仅按明确指定的名称类型查找，请核实原值");
      if (problem) result.status = problem;
      else if (!text) result.status = "empty";
      else if (!source2) result.status = "species";
      else if (source2 !== "auto" && standard !== "auto" && source2 !== standard) result.status = "conflict";
      else if (text.length > 160) result.status = "invalid";
      if (result.status) {
        summary.blocked++;
        continue;
      }
      if (text !== raw) result.notes.push("已忽略首尾空白");
      const ident = normalizeID(text, filter, options2.columnKind, db.index.has(upper(text)));
      result.notes.push(...ident.notes);
      if (ident.status) {
        result.status = ident.status;
        summary.blocked++;
        continue;
      }
      const norm = ident.key;
      const fingerprint = requested + ":" + upper(text);
      if (seen.has(fingerprint)) {
        result.duplicateOf = seen.get(fingerprint);
        summary.duplicateInputs++;
      } else seen.set(fingerprint, input.row);
      const cacheKey = ident.namespace + "\0" + norm;
      if (!cache.has(cacheKey)) cache.set(cacheKey, match(db, norm, ident.namespace));
      const all = cache.get(cacheKey);
      const selected = all.filter((c) => requested === "auto" || requested === c.species);
      detailCount += selected.length ? selected.reduce((n, c) => n + 1 + c.homologs.length, 0) : all.length;
      if (detailCount > 6e4) throw Error("候选和同源关系超过 60000 行，请拆分输入后重试。");
      if (!selected.length && all.length) {
        result.status = "conflict";
        result.notes.push("只在其他物种命中，未采纳");
        result.excluded = all;
        summary.blocked++;
        continue;
      }
      result.candidates = selected;
      result.status = selected.length === 0 ? "unmatched" : selected.length === 1 ? "unique" : "ambiguous";
      summary[result.status]++;
      if (selected.length === 1) {
        const gene2 = selected[0];
        if (genes.has(gene2.accession)) {
          result.sameGeneAs = genes.get(gene2.accession);
          summary.repeatedGenes++;
        } else genes.set(gene2.accession, input.row);
        if (!gene2.homologs.length) summary.noHomology++;
        if (gene2.homologs.length > 1) summary.multiHomology++;
        if (!gene2.evidence.some((e) => e.value === text) && norm === upper(text))
          result.notes.push("忽略大小写后匹配");
        if (gene2.evidence.some((e) => ["alias", "previous"].includes(e.via)))
          result.notes.push("请核对别名或曾用名");
      }
      if (selected.length > 1)
        result.notes.push(
          requested === "auto" ? "保留全部候选，需指定物种或稳定编号" : "保留全部候选，请用权威编号复核"
        );
    }
    signal?.throwIfAborted();
    return { snapshot: meta.snapshot, summary, rows };
  }
  return { meta, resolve };
}

// src/core.js
var sum = (data) => createHash("sha256").update(data).digest("hex");
function createEngine(base) {
  const meta = JSON.parse(readFileSync(new URL("manifest.json", base), "utf8"));
  return createRuntime(meta, () => {
    const bytes = readFileSync(new URL("identities.tsv.gz", base));
    if (sum(bytes) !== meta.sha256) throw Error("GeneID 索引校验失败，请重新安装完整包。");
    return gunzipSync(bytes, { maxOutputLength: 64 * 1024 * 1024 }).toString("utf8");
  });
}

// src/jobs.js
var limit = 1e4;
var maxBytes = 12 * 1024 * 1024;
function pasteRows(text) {
  if (typeof text !== "string" || !text.trim()) throw Error("请先输入基因编号。");
  const lines = text.split(/\r\n|\n|\r/);
  while (lines.length && !lines.at(-1).trim()) lines.pop();
  if (lines.length > limit) throw Error("每次最多 10000 行，请分批核对。");
  if (text.length > 4 * 1024 * 1024 || lines.some((line) => line.length > 32767))
    throw Error("文本过长，请检查输入或分批处理。");
  return lines.map((id, i2) => ({ id, row: i2 + 1 }));
}
function inspect(bytes, options2, includeHeaders = false) {
  if (!includeHeaders) return inspectTable(bytes, options2);
  return inspectTable(bytes, options2, true);
}
async function analyze(engine, source2, options2, hash, signal) {
  const { bytes, text, name: name2 } = source2;
  const inline = typeof text === "string";
  const table = inline ? {
    rows: pasteRows(text),
    sheet: "粘贴输入",
    idColumn: "原始输入",
    speciesColumn: "",
    columnKind: "auto"
  } : readTable(bytes, options2);
  const data = await engine.resolve(
    table.rows,
    { species: options2.species, namespace: options2.namespace, columnKind: table.columnKind },
    signal
  );
  const info = {
    name: name2,
    hash,
    sheet: table.sheet,
    species: species(options2.species),
    namespace: options2.namespace,
    idColumn: table.idColumn,
    speciesColumn: table.speciesColumn,
    columnKind: table.columnKind,
    inline,
    pastedTable: source2.pastedTable === true,
    headerless: options2.headerless === true
  };
  return { data, info };
}

// src/report.js
var hints = {
  namespace: "检查编号前缀、列标题和指定的检索类型。请勿把基因符号作为蛋白登录号",
  multiple: "请拆成每行一个标识符，并核对物种列",
  number: "疑似数字格式转换，请以文本形式重新导入原始数据",
  empty: "请补充原始编号",
  ambiguous: "见候选明细，用物种或权威编号核对",
  unmatched: "检查物种、拼写或编号类型。快照未收录也可能未命中",
  date: "请回到原始文件核对日期格式，未猜测基因名",
  formula: "请核对原始内容，需粘贴为值",
  error: "请检查错误值或布尔值",
  species: "仅支持人和小鼠，请补充准确物种",
  conflict: "请核对行内物种、指定物种和原始编号",
  invalid: "请每格填一个标识符"
};
var symbols = (xs) => xs.map((c) => c.symbol).join(" | ");
var ids = (c) => [c.entrez.join(" | "), c.ensembl.join(" | "), c.uniprot.join(" | ")];
var via = (c) => c.evidence.map((e) => basis[e.via] + " · " + e.value).join(" / ");
var ancestry = (c) => c.homologs.length > 1 ? "一对多" : c.homologs.length === 1 ? "单个候选" : "未收录";
function report(result, meta, info) {
  const audit = [
    [
      "原行号",
      "原始输入",
      "原物种",
      "使用物种",
      "状态",
      "标准符号",
      "权威编号",
      "NCBI Gene ID",
      "Ensembl Gene ID",
      "UniProt",
      "匹配依据",
      "候选数",
      "同源候选符号",
      "同源情况",
      "重复输入首行",
      "同基因首行",
      "备注",
      "快照"
    ]
  ];
  const candidates = [
    [
      "原行号",
      "原始输入",
      "范围",
      "物种",
      "候选符号",
      "权威编号",
      "匹配依据",
      "NCBI Gene ID",
      "Ensembl Gene ID",
      "UniProt",
      "名称",
      "类型",
      "同源候选数",
      "来源详情"
    ]
  ];
  const homologs = [
    [
      "原行号",
      "原始输入",
      "源匹配状态",
      "源符号",
      "源权威编号",
      "对侧物种",
      "同源候选",
      "权威编号",
      "NCBI Gene ID",
      "Ensembl Gene ID",
      "UniProt",
      "MGI 同源组",
      "源到对侧",
      "详情"
    ]
  ];
  const review = [["原行号", "原始输入", "原物种", "需复核项", "相关符号", "建议"]];
  const missed = [["原行号", "原始输入", "原物种", "状态", "建议"]];
  const duplicates = [["原行号", "原始输入", "原物种", "重复输入首行", "同基因首行", "权威编号", "标准符号"]];
  for (const r of result.rows) {
    const lead = [r.row, r.input, r.speciesInput], status = labels[r.status], valid = r.status === "unique";
    const gene2 = valid ? r.candidates[0] : null;
    audit.push([
      ...lead,
      speciesNames2[r.species] || "待确认",
      status,
      gene2?.symbol,
      gene2?.accession,
      ...gene2 ? ids(gene2) : ["", "", ""],
      gene2 ? via(gene2) : "",
      r.candidates.length,
      gene2 ? symbols(gene2.homologs) : "",
      gene2 ? ancestry(gene2) : "",
      r.duplicateOf,
      r.sameGeneAs,
      [...r.notes, hints[r.status]].filter(Boolean).join(" / "),
      meta.snapshot
    ]);
    for (const c of [...r.candidates, ...r.excluded || []]) {
      candidates.push([
        r.row,
        r.input,
        r.excluded ? "物种不符，排除" : "范围内",
        speciesNames2[c.species],
        c.symbol,
        c.accession,
        via(c),
        ...ids(c),
        c.name,
        c.type,
        c.homologs.length,
        c.url
      ]);
      if (!r.excluded)
        for (const h of c.homologs)
          homologs.push([
            r.row,
            r.input,
            status,
            c.symbol,
            c.accession,
            speciesNames2[h.species],
            h.symbol,
            h.accession,
            ...ids(h),
            h.groups.join(" | "),
            ancestry(c),
            h.url
          ]);
    }
    if (gene2 && r.notes.some((note) => /未验证异构体|未核验条目名|数字形态/.test(note)))
      review.push([...lead, "输入格式待核", gene2.symbol, r.notes.join(" / ")]);
    if (!valid) review.push([...lead, status, symbols(r.excluded || r.candidates), hints[r.status]]);
    if (!valid && !r.candidates.length) missed.push([...lead, status, hints[r.status]]);
    if (gene2?.homologs.length > 1)
      review.push([...lead, "同源一对多", symbols(gene2.homologs), "保留全部关联，请按研究目的复核"]);
    if (gene2?.evidence.some((e) => ["previous", "alias"].includes(e.via)))
      review.push([...lead, "曾用名或别名", gene2.symbol, "核对来源名称与现行符号"]);
    if (r.duplicateOf || r.sameGeneAs)
      duplicates.push([...lead, r.duplicateOf, r.sameGeneAs, gene2?.accession, gene2?.symbol]);
  }
  const s = result.summary;
  const sources = [
    ["基因身份证 0.2.1", "本批次", "说明或原始链接", "源文件 SHA-256"],
    [
      info.pastedTable ? "粘贴表格" : "输入文件",
      info.name,
      info.inline ? "粘贴的原始输入，摘要按 UTF-8 计算" : info.pastedTable ? "粘贴的文本表格，换行统一为 LF，摘要按 UTF-8 计算，未读取原始公式和格式" : "仅提取基因和物种列，原文件不改写",
      info.hash
    ],
    [
      "来源工作表",
      info.sheet || "文本表",
      "输入类型 " + (basis[info.namespace] || "混合识别") + "，指定物种 " + (speciesNames2[info.species] || "未指定")
    ],
    [
      "编号列",
      info.idColumn || "未提供",
      info.columnKind && info.columnKind !== "auto" ? "按表头限定 " + (basis[info.columnKind] || info.columnKind) : "根据指定类型及编号前缀匹配"
    ],
    [
      "物种列",
      info.speciesColumn || "未指定",
      "行内物种与用户指定相冲突时拦截。未指定物种时不按大小写猜物种"
    ],
    [
      "总行数",
      s.total,
      info.inline ? "粘贴列表从第 1 行开始，不含表头" : info.headerless ? "无表头，粘贴区域第 1 行即为数据。列按位置选取。" : "唯一匹配、多个候选、未匹配及拦截之和。行号从表头所在的第 1 行开始"
    ],
    ["唯一匹配", s.unique, "只在唯一时填入标准符号，外部数据库缺号时留空"],
    ["多个候选", s.ambiguous, "按稳定编号保留所有候选，详见候选明细"],
    ["未匹配", s.unmatched, "在指定范围内未找到候选"],
    ["拦截", s.blocked, "日期、公式、错误、空白、物种问题或无效输入"],
    ["重复输入", s.duplicateInputs, "同物种输入忽略首尾空白和大小写，不删行"],
    ["同基因重复", s.repeatedGenes, "唯一命中相同权威编号的后续输入，含重复输入"],
    ["同源一对多", s.multiHomology, "只统计唯一匹配行。按 MGI 同源组双向关联，不能推断功能等价"],
    ["未收录同源", s.noHomology, "只统计唯一匹配行。未收录不等同于不存在"],
    [
      "报告使用",
      "按源行号与原表回连",
      "同源关联来自独立同源组。未匹配不代表基因不存在。复核版本、异构体和日期风险请看逐行备注"
    ],
    [
      "离线快照",
      meta.snapshot,
      "人 " + meta.human + " 条，小鼠 " + meta.mouse + " 条。索引 SHA-256 见右列",
      meta.sha256
    ],
    ["人类来源", "HGNC · CC0", "https://www.genenames.org/about/license/"],
    [
      "小鼠和同源来源",
      "MGI · The Jackson Laboratory · CC BY 4.0",
      "https://www.informatics.jax.org/mgihome/other/copyright.shtml"
    ],
    ["整理方法", "字段筛选、合并及压缩", "https://creativecommons.org/licenses/by/4.0/"],
    ...meta.sources.map((t) => [t.file, t.date, t.url, t.sha256])
  ];
  return writeWorkbook(
    [
      ["逐行结果", audit],
      ["待复核", review],
      ["候选明细", candidates],
      ["人鼠同源", homologs],
      ["未匹配与拦截", missed],
      ["重复记录", duplicates],
      ["统计与来源", sources]
    ].map(([name2, rows]) => ({ name: name2, rows }))
  );
}

// src/node-worker.js
var { source, options, preview } = workerData;
try {
  if (preview) parentPort.postMessage({ table: inspect(source.bytes, options) });
  else {
    const engine = createEngine(new URL("../data/", import.meta.url));
    const { data, info } = await analyze(engine, source, options, sum(source.bytes));
    const content = report(data, engine.meta, info);
    parentPort.postMessage({ content, snapshot: data.snapshot, summary: data.summary }, [content.buffer]);
  }
} catch (e) {
  parentPort.postMessage({ error: e.message || "GeneID 未能处理该文件。" });
}
