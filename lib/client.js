window.__ModuleLoader__.load({id:"dsh-geneid",factory:require=>{var module={exports:{}};var exports=module.exports;const __GENEID_LOAD__=()=>require.async("./client.identities.js").then(m=>m.data);var bi=Object.create;var ke=Object.defineProperty;var vi=Object.getOwnPropertyDescriptor;var wi=Object.getOwnPropertyNames;var yi=Object.getPrototypeOf,Ci=Object.prototype.hasOwnProperty;var Ne=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},ki=(e,t)=>{for(var n in t)ke(e,n,{get:t[n],enumerable:!0})},ft=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of wi(t))!Ci.call(e,o)&&o!==n&&ke(e,o,{get:()=>t[o],enumerable:!(i=vi(t,o))||i.enumerable});return e};var V=(e,t,n)=>(n=e!=null?bi(yi(e)):{},ft(t||!e||!e.__esModule?ke(n,"default",{value:e,enumerable:!0}):n,e)),Ni=e=>ft(ke({},"__esModule",{value:!0}),e);var xt=Ne(D=>{"use strict";/**
 * Character classes and associated utilities for the 5th edition of XML 1.0.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(D,"__esModule",{value:!0});D.CHAR=`	
\r -퟿-�𐀀-􏿿`;D.S=` 	\r
`;D.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";D.NAME_CHAR="-"+D.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";D.CHAR_RE=new RegExp("^["+D.CHAR+"]$","u");D.S_RE=new RegExp("^["+D.S+"]+$","u");D.NAME_START_CHAR_RE=new RegExp("^["+D.NAME_START_CHAR+"]$","u");D.NAME_CHAR_RE=new RegExp("^["+D.NAME_CHAR+"]$","u");D.NAME_RE=new RegExp("^["+D.NAME_START_CHAR+"]["+D.NAME_CHAR+"]*$","u");D.NMTOKEN_RE=new RegExp("^["+D.NAME_CHAR+"]+$","u");var Oe=9,Ge=10,Xe=13,Ue=32;D.S_LIST=[Ue,Ge,Xe,Oe];function Si(e){return e>=Ue&&e<=55295||e===Ge||e===Xe||e===Oe||e>=57344&&e<=65533||e>=65536&&e<=1114111}D.isChar=Si;function Fi(e){return e===Ue||e===Ge||e===Xe||e===Oe}D.isS=Fi;function mt(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}D.isNameStartChar=mt;function Ei(e){return mt(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}D.isNameChar=Ei});var kt=Ne(N=>{"use strict";/**
 * Character classes and associated utilities for the 2nd edition of XML 1.1.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(N,"__esModule",{value:!0});N.CHAR="-퟿-�𐀀-􏿿";N.RESTRICTED_CHAR="-\b\v\f---";N.S=` 	\r
`;N.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";N.NAME_CHAR="-"+N.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";N.CHAR_RE=new RegExp("^["+N.CHAR+"]$","u");N.RESTRICTED_CHAR_RE=new RegExp("^["+N.RESTRICTED_CHAR+"]$","u");N.S_RE=new RegExp("^["+N.S+"]+$","u");N.NAME_START_CHAR_RE=new RegExp("^["+N.NAME_START_CHAR+"]$","u");N.NAME_CHAR_RE=new RegExp("^["+N.NAME_CHAR+"]$","u");N.NAME_RE=new RegExp("^["+N.NAME_START_CHAR+"]["+N.NAME_CHAR+"]*$","u");N.NMTOKEN_RE=new RegExp("^["+N.NAME_CHAR+"]+$","u");var bt=9,vt=10,wt=13,yt=32;N.S_LIST=[yt,vt,wt,bt];function Di(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}N.isChar=Di;function _i(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159}N.isRestrictedChar=_i;function Mi(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}N.isCharAndNotRestricted=Mi;function Ai(e){return e===yt||e===vt||e===wt||e===bt}N.isS=Ai;function Ct(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}N.isNameStartChar=Ct;function Ti(e){return Ct(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}N.isNameChar=Ti});var St=Ne(B=>{"use strict";/**
 * Character class utilities for XML NS 1.0 edition 3.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(B,"__esModule",{value:!0});B.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";B.NC_NAME_CHAR="-"+B.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";B.NC_NAME_START_CHAR_RE=new RegExp("^["+B.NC_NAME_START_CHAR+"]$","u");B.NC_NAME_CHAR_RE=new RegExp("^["+B.NC_NAME_CHAR+"]$","u");B.NC_NAME_RE=new RegExp("^["+B.NC_NAME_START_CHAR+"]["+B.NC_NAME_CHAR+"]*$","u");function Nt(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}B.isNCNameStartChar=Nt;function Ii(e){return Nt(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}B.isNCNameChar=Ii});var Vt=Ne(ge=>{"use strict";Object.defineProperty(ge,"__esModule",{value:!0});ge.SaxesParser=ge.EVENTS=void 0;var pe=xt(),zi=kt(),it=St(),O=pe.isS,Li=pe.isChar,me=pe.isNameStartChar,Ft=pe.isNameChar,Gt=pe.S_LIST,Pi=pe.NAME_RE,Hi=zi.isChar,Bi=it.isNCNameStartChar,Oi=it.isNCNameChar,Gi=it.NC_NAME_RE,Me="http://www.w3.org/XML/1998/namespace",de="http://www.w3.org/2000/xmlns/",Xi={__proto__:null,xml:Me,xmlns:de},Ui={__proto__:null,amp:"&",gt:">",lt:"<",quot:'"',apos:"'"},_=-1,$=-2,Et=0,$i=1,$e=2,qi=3,re=4,Vi=5,Wi=6,ji=7,qe=8,Ki=9,Zi=10,Qi=11,Yi=12,P=13,Se=14,Ve=15,Ji=16,We=17,Ri=18,en=19,je=20,tn=21,nn=22,sn=23,Dt=24,Ke=25,Fe=26,_t=27,on=28,rn=29,Mt=30,an=31,ln=32,ee=33,dn=34,Ze=35,xe=36,Qe=37,gn=38,At=39,Tt=40,pn=41,It=42,cn=43,un=44,Ye=9,X=10,Je=13,zt=32,Lt=33,Xt=34,be=38,Ut=39,Ee=45,De=47,hn=59,Z=60,ae=61,T=62,I=63,$t=91,le=93,Pt=133,Ht=8232,_e=e=>e===Xt||e===Ut,qt=[Xt,Ut],fn=[...qt,$t,T],mn=[...qt,Z,le],xn=[ae,I,...Gt],bn=[...Gt,T,be,Z];function et(e,t,n){switch(t){case"xml":n!==Me&&e.fail(`xml prefix must be bound to ${Me}.`);break;case"xmlns":n!==de&&e.fail(`xmlns prefix must be bound to ${de}.`);break;default:}switch(n){case de:e.fail(t===""?`the default namespace may not be set to ${n}.`:`may not assign a prefix (even "xmlns") to the URI ${de}.`);break;case Me:switch(t){case"xml":break;case"":e.fail(`the default namespace may not be set to ${n}.`);break;default:e.fail("may not assign the xml namespace to another prefix.")}break;default:}}function vn(e,t){for(let n of Object.keys(t))et(e,n,t[n])}var wn=e=>Gi.test(e),yn=e=>Pi.test(e),te=0,Bt=1,Re=2;ge.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var Ot={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},tt=class{constructor(t){this.opt=t??{},this.fragmentOpt=!!this.opt.fragment;let n=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,n){this.nameStartCheck=Bi,this.nameCheck=Oi,this.isName=wn,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},Xi);let i=this.opt.additionalNamespaces;i!=null&&(vn(this,i),Object.assign(this.ns,i))}else this.nameStartCheck=me,this.nameCheck=Ft,this.isName=yn,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var t;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=te,this.attribList=[];let{fragmentOpt:n}=this;this.state=n?P:Et,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=n,this.xmlDeclPossible=!n,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:i}=this.opt;if(i===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");i="1.0"}this.setXMLVersion(i),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(Ui),(t=this.readyHandler)===null||t===void 0||t.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(t,n){this[Ot[t]]=n}off(t){this[Ot[t]]=void 0}makeError(t){var n;let i=(n=this.fileName)!==null&&n!==void 0?n:"";return this.trackPosition&&(i.length>0&&(i+=":"),i+=`${this.line}:${this.column}`),i.length>0&&(i+=": "),new Error(i+t)}fail(t){let n=this.makeError(t),i=this.errorHandler;if(i===void 0)throw n;return i(n),this}write(t){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let n=!1;t===null?(n=!0,t=""):typeof t=="object"&&(t=t.toString()),this.carriedFromPrevious!==void 0&&(t=`${this.carriedFromPrevious}${t}`,this.carriedFromPrevious=void 0);let i=t.length,o=t.charCodeAt(i-1);!n&&(o===Je||o>=55296&&o<=56319)&&(this.carriedFromPrevious=t[i-1],i--,t=t.slice(0,i));let{stateTable:r}=this;for(this.chunk=t,this.i=0;this.i<i;)r[this.state].call(this);return this.chunkPosition+=i,n?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:t,i:n}=this;if(this.prevI=n,this.i=n+1,n>=t.length)return _;let i=t.charCodeAt(n);if(this.column++,i<55296){if(i>=zt||i===Ye)return i;switch(i){case X:return this.line++,this.column=0,this.positionAtNewLine=this.position,X;case Je:return t.charCodeAt(n+1)===X&&(this.i=n+2),this.line++,this.column=0,this.positionAtNewLine=this.position,$;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let o=65536+(i-55296)*1024+(t.charCodeAt(n+1)-56320);return this.i=n+2,o>1114111&&this.fail("disallowed character."),o}getCode11(){let{chunk:t,i:n}=this;if(this.prevI=n,this.i=n+1,n>=t.length)return _;let i=t.charCodeAt(n);if(this.column++,i<55296){if(i>31&&i<127||i>159&&i!==Ht||i===Ye)return i;switch(i){case X:return this.line++,this.column=0,this.positionAtNewLine=this.position,X;case Je:{let r=t.charCodeAt(n+1);(r===X||r===Pt)&&(this.i=n+2)}case Pt:case Ht:return this.line++,this.column=0,this.positionAtNewLine=this.position,$;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let o=65536+(i-55296)*1024+(t.charCodeAt(n+1)-56320);return this.i=n+2,o>1114111&&this.fail("disallowed character."),o}getCodeNorm(){let t=this.getCode();return t===$?X:t}unget(){this.i=this.prevI,this.column--}captureTo(t){let{i:n}=this,{chunk:i}=this;for(;;){let o=this.getCode(),r=o===$,d=r?X:o;if(d===_||t.includes(d))return this.text+=i.slice(n,this.prevI),d;r&&(this.text+=`${i.slice(n,this.prevI)}
`,n=this.i)}}captureToChar(t){let{i:n}=this,{chunk:i}=this;for(;;){let o=this.getCode();switch(o){case $:this.text+=`${i.slice(n,this.prevI)}
`,n=this.i,o=X;break;case _:return this.text+=i.slice(n),!1;default:}if(o===t)return this.text+=i.slice(n,this.prevI),!0}}captureNameChars(){let{chunk:t,i:n}=this;for(;;){let i=this.getCode();if(i===_)return this.name+=t.slice(n),_;if(!Ft(i))return this.name+=t.slice(n,this.prevI),i===$?X:i}}skipSpaces(){for(;;){let t=this.getCodeNorm();if(t===_||!O(t))return t}}setXMLVersion(t){this.currentXMLVersion=t,t==="1.0"?(this.isChar=Li,this.getCode=this.getCode10):(this.isChar=Hi,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=$i}sBeginWhitespace(){let t=this.i,n=this.skipSpaces();switch(this.prevI!==t&&(this.xmlDeclPossible=!1),n){case Z:if(this.state=Ve,this.text.length!==0)throw new Error("no-empty text at start");break;case _:break;default:this.unget(),this.state=P,this.xmlDeclPossible=!1}}sDoctype(){var t;let n=this.captureTo(fn);switch(n){case T:{(t=this.doctypeHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=P,this.doctype=!0;break}case _:break;default:this.text+=String.fromCodePoint(n),n===$t?this.state=re:_e(n)&&(this.state=qi,this.q=n)}}sDoctypeQuote(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.q=null,this.state=$e)}sDTD(){let t=this.captureTo(mn);t!==_&&(this.text+=String.fromCodePoint(t),t===le?this.state=$e:t===Z?this.state=Wi:_e(t)&&(this.state=Vi,this.q=t))}sDTDQuoted(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.state=re,this.q=null)}sDTDOpenWaka(){let t=this.getCodeNorm();switch(this.text+=String.fromCodePoint(t),t){case Lt:this.state=ji,this.openWakaBang="";break;case I:this.state=Qi;break;default:this.state=re}}sDTDOpenWakaBang(){let t=String.fromCodePoint(this.getCodeNorm()),n=this.openWakaBang+=t;this.text+=t,n!=="-"&&(this.state=n==="--"?qe:re,this.openWakaBang="")}sDTDComment(){this.captureToChar(Ee)&&(this.text+="-",this.state=Ki)}sDTDCommentEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),this.state=t===Ee?Zi:qe}sDTDCommentEnded(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===T?this.state=re:(this.fail("malformed comment."),this.state=qe)}sDTDPI(){this.captureToChar(I)&&(this.text+="?",this.state=Yi)}sDTDPIEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===T&&(this.state=re)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:t}=this,{chunk:n}=this;e:for(;;)switch(this.getCode()){case $:this.entity+=`${n.slice(t,this.prevI)}
`,t=this.i;break;case hn:{let{entityReturnState:i}=this,o=this.entity+n.slice(t,this.prevI);this.state=i;let r;o===""?(this.fail("empty entity name."),r="&;"):(r=this.parseEntity(o),this.entity=""),(i!==P||this.textHandler!==void 0)&&(this.text+=r);break e}case _:this.entity+=n.slice(t);break e;default:}}sOpenWaka(){let t=this.getCode();if(me(t))this.state=dn,this.unget(),this.xmlDeclPossible=!1;else switch(t){case De:this.state=cn,this.xmlDeclPossible=!1;break;case Lt:this.state=Ji,this.openWakaBang="",this.xmlDeclPossible=!1;break;case I:this.state=sn;break;default:this.fail("disallowed character in tag name"),this.state=P,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=je,this.openWakaBang="";break;case"--":this.state=We,this.openWakaBang="";break;case"DOCTYPE":this.state=$e,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(Ee)&&(this.state=Ri)}sCommentEnding(){var t;let n=this.getCodeNorm();n===Ee?(this.state=en,(t=this.commentHandler)===null||t===void 0||t.call(this,this.text),this.text=""):(this.text+=`-${String.fromCodePoint(n)}`,this.state=We)}sCommentEnded(){let t=this.getCodeNorm();t!==T?(this.fail("malformed comment."),this.text+=`--${String.fromCodePoint(t)}`,this.state=We):this.state=P}sCData(){this.captureToChar(le)&&(this.state=tn)}sCDataEnding(){let t=this.getCodeNorm();t===le?this.state=nn:(this.text+=`]${String.fromCodePoint(t)}`,this.state=je)}sCDataEnding2(){var t;let n=this.getCodeNorm();switch(n){case T:{(t=this.cdataHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=P;break}case le:this.text+="]";break;default:this.text+=`]]${String.fromCodePoint(n)}`,this.state=je}}sPIFirstChar(){let t=this.getCodeNorm();this.nameStartCheck(t)?(this.piTarget+=String.fromCodePoint(t),this.state=Dt):t===I||O(t)?(this.fail("processing instruction without a target."),this.state=t===I?Fe:Ke):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(t),this.state=Dt)}sPIRest(){let{chunk:t,i:n}=this;for(;;){let i=this.getCodeNorm();if(i===_){this.piTarget+=t.slice(n);return}if(!this.nameCheck(i)){this.piTarget+=t.slice(n,this.prevI);let o=i===I;o||O(i)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=o?ee:_t):this.state=o?Fe:Ke:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(i));break}}}sPIBody(){if(this.text.length===0){let t=this.getCodeNorm();t===I?this.state=Fe:O(t)||(this.text=String.fromCodePoint(t))}else this.captureToChar(I)&&(this.state=Fe)}sPIEnding(){var t;let n=this.getCodeNorm();if(n===T){let{piTarget:i}=this;i.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(t=this.piHandler)===null||t===void 0||t.call(this,{target:i,body:this.text}),this.piTarget=this.text="",this.state=P}else n===I?this.text+="?":(this.text+=`?${String.fromCodePoint(n)}`,this.state=Ke);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let t=this.skipSpaces();if(t===I){this.state=ee;return}t!==_&&(this.state=on,this.name=String.fromCodePoint(t))}sXMLDeclName(){let t=this.captureTo(xn);if(t===I){this.state=ee,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(O(t)||t===ae){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`)}this.state=t===ae?Mt:rn}}sXMLDeclEq(){let t=this.getCodeNorm();if(t===I){this.state=ee,this.fail("XML declaration is incomplete.");return}O(t)||(t!==ae&&this.fail("value required."),this.state=Mt)}sXMLDeclValueStart(){let t=this.getCodeNorm();if(t===I){this.state=ee,this.fail("XML declaration is incomplete.");return}O(t)||(_e(t)?this.q=t:(this.fail("value must be quoted."),this.q=zt),this.state=an)}sXMLDeclValue(){let t=this.captureTo([this.q,I]);if(t===I){this.state=ee,this.text="",this.fail("XML declaration is incomplete.");return}if(t===_)return;let n=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let i=n;this.xmlDecl.version=i,/^1\.[0-9]+$/.test(i)?this.opt.forceXMLVersion||this.setXMLVersion(i):this.fail("version number must match /^1\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(n)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=n;break;case"standalone":n!=="yes"&&n!=="no"&&this.fail('standalone value must match "yes" or "no".'),this.xmlDeclExpects=[],this.xmlDecl.standalone=n;break;default:}this.name="",this.state=ln}sXMLDeclSeparator(){let t=this.getCodeNorm();if(t===I){this.state=ee;return}O(t)||(this.fail("whitespace required."),this.unget()),this.state=_t}sXMLDeclEnding(){var t;this.getCodeNorm()===T?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(t=this.xmldeclHandler)===null||t===void 0||t.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=P):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var t;let n=this.captureNameChars();if(n===_)return;let i=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=i.ns=Object.create(null)),(t=this.openTagStartHandler)===null||t===void 0||t.call(this,i),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),n){case T:this.openTag();break;case De:this.state=Ze;break;default:O(n)||this.fail("disallowed character in tag name."),this.state=xe}}sOpenTagSlash(){this.getCode()===T?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=xe)}sAttrib(){let t=this.skipSpaces();t!==_&&(me(t)?(this.unget(),this.state=Qe):t===T?this.openTag():t===De?this.state=Ze:this.fail("disallowed character in attribute name."))}sAttribName(){let t=this.captureNameChars();t===ae?this.state=At:O(t)?this.state=gn:t===T?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):t!==_&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let t=this.skipSpaces();switch(t){case _:return;case ae:this.state=At;break;default:this.fail("attribute without value."),this.text="",this.name="",t===T?this.openTag():me(t)?(this.unget(),this.state=Qe):(this.fail("disallowed character in attribute name."),this.state=xe)}}sAttribValue(){let t=this.getCodeNorm();_e(t)?(this.q=t,this.state=Tt):O(t)||(this.fail("unquoted attribute value."),this.state=It,this.unget())}sAttribValueQuoted(){let{q:t,chunk:n}=this,{i}=this;for(;;)switch(this.getCode()){case t:this.pushAttrib(this.name,this.text+n.slice(i,this.prevI)),this.name=this.text="",this.q=null,this.state=pn;return;case be:this.text+=n.slice(i,this.prevI),this.state=Se,this.entityReturnState=Tt;return;case X:case $:case Ye:this.text+=`${n.slice(i,this.prevI)} `,i=this.i;break;case Z:this.text+=n.slice(i,this.prevI),this.fail("disallowed character.");return;case _:this.text+=n.slice(i);return;default:}}sAttribValueClosed(){let t=this.getCodeNorm();O(t)?this.state=xe:t===T?this.openTag():t===De?this.state=Ze:me(t)?(this.fail("no whitespace between attributes."),this.unget(),this.state=Qe):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let t=this.captureTo(bn);switch(t){case be:this.state=Se,this.entityReturnState=It;break;case Z:this.fail("disallowed character.");break;case _:break;default:this.text.includes("]]>")&&this.fail('the string "]]>" is disallowed in char data.'),this.pushAttrib(this.name,this.text),this.name=this.text="",t===T?this.openTag():this.state=xe}}sCloseTag(){let t=this.captureNameChars();t===T?this.closeTag():O(t)?this.state=un:t!==_&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case T:this.closeTag();break;case _:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:t,forbiddenState:n}=this,{chunk:i,textHandler:o}=this;e:for(;;)switch(this.getCode()){case Z:{if(this.state=Ve,o!==void 0){let{text:r}=this,d=i.slice(t,this.prevI);r.length!==0?(o(r+d),this.text=""):d.length!==0&&o(d)}n=te;break e}case be:this.state=Se,this.entityReturnState=P,o!==void 0&&(this.text+=i.slice(t,this.prevI)),n=te;break e;case le:switch(n){case te:n=Bt;break;case Bt:n=Re;break;case Re:break;default:throw new Error("impossible state")}break;case T:n===Re&&this.fail('the string "]]>" is disallowed in char data.'),n=te;break;case $:o!==void 0&&(this.text+=`${i.slice(t,this.prevI)}
`),t=this.i,n=te;break;case _:o!==void 0&&(this.text+=i.slice(t));break e;default:n=te}this.forbiddenState=n}handleTextOutsideRoot(){let{i:t}=this,{chunk:n,textHandler:i}=this,o=!1;e:for(;;){let r=this.getCode();switch(r){case Z:{if(this.state=Ve,i!==void 0){let{text:d}=this,l=n.slice(t,this.prevI);d.length!==0?(i(d+l),this.text=""):l.length!==0&&i(l)}break e}case be:this.state=Se,this.entityReturnState=P,i!==void 0&&(this.text+=n.slice(t,this.prevI)),o=!0;break e;case $:i!==void 0&&(this.text+=`${n.slice(t,this.prevI)}
`),t=this.i;break;case _:i!==void 0&&(this.text+=n.slice(t));break e;default:O(r)||(o=!0)}}o&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(t,n){var i;let{prefix:o,local:r}=this.qname(t),d={name:t,prefix:o,local:r,value:n};if(this.attribList.push(d),(i=this.attributeHandler)===null||i===void 0||i.call(this,d),o==="xmlns"){let l=n.trim();this.currentXMLVersion==="1.0"&&l===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[r]=l,et(this,r,l)}else if(t==="xmlns"){let l=n.trim();this.topNS[""]=l,et(this,"",l)}}pushAttribPlain(t,n){var i;let o={name:t,value:n};this.attribList.push(o),(i=this.attributeHandler)===null||i===void 0||i.call(this,o)}end(){var t,n;this.sawRoot||this.fail("document must contain a root element.");let{tags:i}=this;for(;i.length>0;){let r=i.pop();this.fail(`unclosed tag: ${r.name}`)}this.state!==Et&&this.state!==P&&this.fail("unexpected end.");let{text:o}=this;return o.length!==0&&((t=this.textHandler)===null||t===void 0||t.call(this,o),this.text=""),this._closed=!0,(n=this.endHandler)===null||n===void 0||n.call(this),this._init(),this}resolve(t){var n,i;let o=this.topNS[t];if(o!==void 0)return o;let{tags:r}=this;for(let d=r.length-1;d>=0;d--)if(o=r[d].ns[t],o!==void 0)return o;return o=this.ns[t],o!==void 0?o:(i=(n=this.opt).resolvePrefix)===null||i===void 0?void 0:i.call(n,t)}qname(t){let n=t.indexOf(":");if(n===-1)return{prefix:"",local:t};let i=t.slice(n+1),o=t.slice(0,n);return(o===""||i===""||i.includes(":"))&&this.fail(`malformed name: ${t}.`),{prefix:o,local:i}}processAttribsNS(){var t;let{attribList:n}=this,i=this.tag;{let{prefix:d,local:l}=this.qname(i.name);i.prefix=d,i.local=l;let g=i.uri=(t=this.resolve(d))!==null&&t!==void 0?t:"";d!==""&&(d==="xmlns"&&this.fail('tags may not have "xmlns" as prefix.'),g===""&&(this.fail(`unbound namespace prefix: ${JSON.stringify(d)}.`),i.uri=d))}if(n.length===0)return;let{attributes:o}=i,r=new Set;for(let d of n){let{name:l,prefix:g,local:p}=d,h,m;g===""?(h=l==="xmlns"?de:"",m=l):(h=this.resolve(g),h===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(g)}.`),h=g),m=`{${h}}${p}`),r.has(m)&&this.fail(`duplicate attribute: ${m}.`),r.add(m),d.uri=h,o[l]=d}this.attribList=[]}processAttribsPlain(){let{attribList:t}=this,n=this.tag.attributes;for(let{name:i,value:o}of t)n[i]!==void 0&&this.fail(`duplicate attribute: ${i}.`),n[i]=o;this.attribList=[]}openTag(){var t;this.processAttribs();let{tags:n}=this,i=this.tag;i.isSelfClosing=!1,(t=this.openTagHandler)===null||t===void 0||t.call(this,i),n.push(i),this.state=P,this.name=""}openSelfClosingTag(){var t,n,i;this.processAttribs();let{tags:o}=this,r=this.tag;r.isSelfClosing=!0,(t=this.openTagHandler)===null||t===void 0||t.call(this,r),(n=this.closeTagHandler)===null||n===void 0||n.call(this,r),(this.tag=(i=o[o.length-1])!==null&&i!==void 0?i:null)===null&&(this.closedRoot=!0),this.state=P,this.name=""}closeTag(){let{tags:t,name:n}=this;if(this.state=P,this.name="",n===""){this.fail("weird empty close tag."),this.text+="</>";return}let i=this.closeTagHandler,o=t.length;for(;o-- >0;){let r=this.tag=t.pop();if(this.topNS=r.ns,i?.(r),r.name===n)break;this.fail("unexpected close tag.")}o===0?this.closedRoot=!0:o<0&&(this.fail(`unmatched closing tag: ${n}.`),this.text+=`</${n}>`)}parseEntity(t){if(t[0]!=="#"){let i=this.ENTITIES[t];return i!==void 0?i:(this.fail(this.isName(t)?"undefined entity.":"disallowed character in entity name."),`&${t};`)}let n=NaN;return t[1]==="x"&&/^#x[0-9a-f]+$/i.test(t)?n=parseInt(t.slice(2),16):/^#[0-9]+$/.test(t)&&(n=parseInt(t.slice(1),10)),this.isChar(n)?String.fromCodePoint(n):(this.fail("malformed character entity."),`&${t};`)}};ge.SaxesParser=tt});var Kn={};ki(Kn,{apply:()=>jn,inject:()=>Vn});module.exports=Ni(Kn);var Ce=V(require("react"),1);var s=V(require("react"),1);var Cn=V(Vt(),1);var ts=1024*1024;var nt=e=>e.trim().toLowerCase().replace(/[\s._-]/g,""),is=new Set(["id","input","query","identifier","gene","genes","geneid","genename","genesymbol","symbol","approved symbol","official symbol","gene symbol/id","gene identifier","input id","alias","ensembl","ensembl id","ensembl gene id","entrez","entrez id","entrez gene id","ncbi gene id","uniprot","uniprot id","uniprot accession","uniprotkb","hgnc","hgnc id","mgi","mgi id","ncbi gene","ncbi geneid","ncbi id","entrezgene","ensembl gene","entrez编号","uniprot登录号","hgnc编号","mgi编号","基因","基因名","基因名称","基因符号","基因编号","基因id","基因标识符","基因标识","别名","输入","输入id","原始id","原始输入","标识符","编号","目标基因","目标","待查基因","查询值"].map(nt)),ns=new Set(["species","organism","taxon","taxid","taxon id","taxonomy id","ncbi taxon id","ncbi tax id","物种","物种名","物种名称","物种id","来源物种","物种编号"].map(nt)),ss=new Map(Object.entries({HGNC:["hgnc","hgnc id","hgnc编号"],MGI:["mgi","mgi id","mgi编号"],uniprot:["uniprot","uniprot id","uniprot accession","uniprotkb","uniprot登录号"],ensembl:["ensembl","ensembl id","ensembl gene","ensembl gene id"],entrez:["entrez","entrez id","entrez gene","entrez gene id","entrez编号","ncbi gene id","ncbi gene","ncbi id"]}).flatMap(([e,t])=>t.map(n=>[nt(n),e])));var kn="http://schemas.openxmlformats.org/spreadsheetml/2006/main";var os='<styleSheet xmlns="'+kn+'"><fonts count="3">'+["FF17375E","FFFFFFFF","FF244D92"].map((e,t)=>"<font>"+(t?"<b/>":"")+'<sz val="11"/><color rgb="'+e+'"/><name val="Microsoft YaHei"/></font>').join("")+'</fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+["FF2967C6","FFF2F7FF","FFDAEBFF","FFFFEBC9","FFFFDEDF"].map(e=>'<fill><patternFill patternType="solid"><fgColor rgb="'+e+'"/><bgColor indexed="64"/></patternFill></fill>').join("")+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">'+[0,2,3,4,5,6,0].map((e,t)=>'<xf numFmtId="'+(t===6?49:0)+'" fontId="'+(t===1?1:t>=3&&t<=5?2:0)+'" fillId="'+e+'" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>').join("")+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';var q={auto:"未指定",human:"人",mouse:"小鼠"},ie={unique:"唯一匹配",ambiguous:"多个候选",unmatched:"未匹配",date:"疑似日期",formula:"公式待核",error:"单元格异常",empty:"空值",species:"物种不支持",conflict:"物种冲突",invalid:"输入过长",namespace:"编号类型或格式冲突",multiple:"疑似多个编号",number:"数字格式待核"},Q={official:"现行符号",previous:"曾用符号",alias:"别名",authority:"权威编号",entrez:"NCBI Gene ID",ensembl:"Ensembl Gene ID",uniprot:"UniProt"};var u=V(require("react"),1);var z={created:"2026-12-27T00:34:42+00:00",sources:[{file:"hgnc_complete_set.txt",url:"https://storage.googleapis.com/public-download-files/hgnc/tsv/tsv/hgnc_complete_set.txt",date:"2026-12-18",sha256:"fc4222387a3a348f28f535ceb61155ac4924812ce980af51b7a36c9db09a2165"},{file:"MRK_List2.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_List2.rpt",date:"2026-12-21",sha256:"ec2c92633ddaebcf7933435cdc8ef503163650357349b01eb85afe1ea5819a6c"},{file:"MGI_EntrezGene.rpt",url:"https://www.informatics.jax.org/downloads/reports/MGI_EntrezGene.rpt",date:"2026-12-21",sha256:"708cfbd9bf2688c92b4f11bcfde03165343edbfcca3492088cec5a5a645b194d"},{file:"MRK_ENSEMBL.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_ENSEMBL.rpt",date:"2026-12-21",sha256:"0fa297ba71c97a6f48f8b22c86a70dc9dc81d94bfb83bb8258dab9a65cd1b079"},{file:"MRK_SwissProt.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_SwissProt.rpt",date:"2026-12-21",sha256:"af43cfe98b4168aef5dffb65cc3bd8f2921e3ea240de31736c8d69a0fefe18e8"},{file:"HOM_MouseHumanSequence.rpt",url:"https://www.informatics.jax.org/downloads/reports/HOM_MouseHumanSequence.rpt",date:"2026-12-21",sha256:"f824a9b19408052b1f02fc0869e858e51979f1c7b787ffa9085996ae78c424b3"}],human:45633,mouse:90777,groups:20179,multiGroups:1397,unlinkedHomologyRows:1,sha256:"a603cf6d4203edd4727f657b3665dd5c5e1468dc44bb22de41eb82526c6820b0",snapshot:"HGNC 2026-12-18 / MGI 2026-12-21"};var st=V(require("react"),1),Sn={card:"M2 5h20v14H2zM5 8c0 4 5 4 5 8M10 8c0 4-5 4-5 8M14 10h5M14 14h4",list:"M4 5h1M4 12h1M4 19h1M9 5h11M9 12h11M9 19h11",graph:"M2 9.5h5v5H2zM17 3h5v5h-5zM17 16h5v5h-5zM7 12h5V5.5h5M12 12v6.5h5",undo:"M3 10l6-6M3 10l6 6M3 10h12a6 6 0 0 1 0 12",download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",upload:"M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5",search:"M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5",close:"m6 6 12 12M6 18 18 6",check:"M4 12.5l5 5L20 6",right:"M9 6l6 6-6 6",left:"m15 6-6 6 6 6",down:"m6 9 6 6 6-6",arrow:"M4 12h16m-6-6 6 6-6 6",copy:"M8 8h12v13H8zM4 16H3V3h12v1",disk:"M3.5 6v12c0 4.1 17 4.1 17 0V6M3.5 6a8.5 3 0 1 1 17 0 8.5 3 0 0 1-17 0ZM4 12c0 4 16 4 16 0",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9.5a3 3 0 1 1 4.5 2.6C12 13 12 13 12 14.3M12 17h.01",table:"M4 4h16v16H4zM4 9h16M4 14.5h16M10 9v11",link:"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",text:"M5 5h14M5 10h11M5 15h14M5 20h9",guard:"M12 2 4 5v6c0 6 5 9 8 11 3-2 8-5 8-11V5zM9 11.5l2 2 4-4",redo:"M5 5v6h6M5 11a7.5 7.5 0 1 1 1 6",template:"M4 3h11l5 5v13H4zM15 3v6h5M8 12h8M8 16h3",filter:"M4 6h16M7 12h10m-7 6h4",dots:"M5 12h.1M12 12h.1M19 12h.1",info:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5M12 8h.01",pause:"M8 8h8v8H8zM21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z"};function b({n:e,size:t=16}){return st.default.createElement("svg",{width:t,height:t,fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},st.default.createElement("path",{d:Sn[e]}))}var c=V(require("react"),1);var Y=V(require("react"),1);var ve="HGNC · CC0     /     MGI · The Jackson Laboratory · CC BY 4.0",we=z.snapshot+" | HGNC (CC0). Mouse Genome Informatics, The Jackson Laboratory. Filtered and combined identifiers and homology groups. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · https://www.informatics.jax.org/",ce="Segoe UI, Microsoft YaHei, PingFang SC, Arial, sans-serif",ue=(e,t=16)=>{let n=0,i="";for(let o of e){if(n+=o.charCodeAt(0)>255?1.9:1,n>t)return i+"…";i+=o}return i};function Wt(e,t){let n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download=t,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}async function Fn(e,t,n){let i=e.cloneNode(!0),{width:o,height:r}=e.viewBox.baseVal;i.setAttribute("width",o),i.setAttribute("height",r),i.removeAttribute("class"),i.removeAttribute("style");for(let h of i.querySelectorAll("[tabindex]"))h.removeAttribute("aria-pressed"),h.removeAttribute("aria-label"),h.removeAttribute("tabindex"),h.removeAttribute("role"),h.removeAttribute("style");let d=new Blob([new XMLSerializer().serializeToString(i)],{type:"image/svg+xml;charset=utf-8"}),l="GeneID-"+n+"-"+new Date().toISOString().replace(/\D/g,"").slice(0,17)+"."+t;if(t==="svg")return Wt(d,l);let g=Math.min(2.5,12e3/r);if(g<1)throw Error("图形较长，请改用 SVG 保存完整关系。");let p=URL.createObjectURL(d);try{let h=new Image;await new Promise((y,M)=>{h.onload=y,h.onerror=()=>M(Error("渲染失败，请使用 SVG。")),h.src=p});let m=document.createElement("canvas");m.width=Math.ceil(o*g),m.height=Math.ceil(r*g);let f=m.getContext("2d");f.fillStyle="white",f.fillRect(0,0,m.width,m.height),f.drawImage(h,0,0,m.width,m.height);let w=await new Promise(y=>m.toBlob(y,"image/png"));if(!w)throw Error("生成图片失败，请改用 SVG。");Wt(w,l)}finally{URL.revokeObjectURL(p)}}function ye({chart:e,name:t}){let[n,i]=(0,Y.useState)(""),[o,r]=(0,Y.useState)(!1);async function d(l){i(""),r(!0);try{await Fn(e.current,l,t)}catch(g){i(g.message)}finally{r(!1)}}return Y.default.createElement("div",{className:"gi-chart-save"},["svg","png"].map(l=>Y.default.createElement("button",{key:l,onClick:()=>d(l),disabled:o,"aria-label":"下载"+(t==="Summary"?"概览":t.startsWith("Card-")?"身份卡":"关系图")+" "+l.toUpperCase(),title:"下载 "+l.toUpperCase()+" 图片"},Y.default.createElement(b,{n:"download",size:14}),l.toUpperCase())),n&&Y.default.createElement("small",{role:"alert"},n))}var ot=[{key:"unique",title:"唯一匹配",color:"#2a77ed"},{key:"ambiguous",title:"多候选",color:"#ef9b27"},{key:"unmatched",title:"未匹配",color:"#8498bb"},{key:"blocked",title:"已拦截",color:"#e65d79"}],rt=[{key:"single",title:"单个候选",color:"#448cf4"},{key:"multi",title:"一对多",color:"#6f67de"},{key:"none",title:"未收录",color:"#91abce"}],En=e=>["unique","ambiguous","unmatched"].includes(e.status)?e.status:"blocked",at=e=>e.status!=="unique"?null:e.candidates[0].homologs.length>1?"multi":e.candidates[0].homologs.length===1?"single":"none",Kt=(e,t)=>t==="total"||t===En(e)||t===at(e)||t==="duplicate"&&!!e.duplicateOf||t==="repeated"&&!!e.sameGeneAs,jt=(e,t)=>t?e&&e*1e3<t?"<0.1%":e<t&&e*2e3>t*1999?">99.9%":Number((100*e/t).toFixed(1))+"%":"—";function Zt(e){let{total:t,unique:n,multiHomology:i,noHomology:o}=e,r={...e,multi:i,none:o,single:n-i-o},d=0,l=ot.map(p=>{let h=t?r[p.key]/t:0,m={...p,count:r[p.key],start:d,ratio:h,label:jt(r[p.key],t)};return d+=h,m}),g=rt.map(p=>({...p,count:r[p.key],ratio:n?r[p.key]/n:0,label:jt(r[p.key],n)}));return{status:l,homology:g}}function Qt(e){let t=[],n=0;for(let i of e.candidates){let o=Math.max(1,i.homologs.length),r=i.homologs.map((l,g)=>({gene:l,y:n+g})),d=i.evidence.map(l=>Q[l.via]).join("、");t.push({gene:i,targets:r,y:n+(o-1)/2,evidence:d,species:q[i.species],other:i.species==="human"?"小鼠":"人"}),n+=o}return{branches:t,positions:n,center:(n-1)/2,links:t.reduce((i,o)=>i+o.targets.length,0)}}function Yt(e,t){let n=t.trim().toUpperCase();return!n||e.input.toUpperCase().includes(n)||e.candidates.some(i=>{let o=r=>[r.symbol,r.accession,...r.entrez,...r.ensembl,...r.uniprot].some(d=>d.toUpperCase().includes(n));return o(i)||i.homologs.some(o)})}var lt={symbol:"标准符号",accession:"权威编号",entrez:"NCBI Gene ID",ensembl:"Ensembl Gene ID",uniprot:"UniProt"};function Jt(e,t="symbol",n=!0){if(!Object.hasOwn(lt,t))throw Error("请选择有效的编号类型。");let i=0,o=0,r=[];for(let l of e){if(l.status!=="unique"){i++;continue}let g=l.candidates[0][t],p=Array.isArray(g)?g:[g];p.length||o++,r.push(...p)}let d=n?[...new Set(r)]:r;return{ids:d,excluded:i,missing:o,accepted:e.length-i-o,duplicates:r.length-d.length}}function Te({title:e,close:t,children:n,focusInput:i=!1}){let o=(0,c.useRef)();return(0,c.useEffect)(()=>{let r=o.current;return r.showModal(),i&&r.querySelector("textarea")?.focus(),()=>r.close()},[]),c.default.createElement("dialog",{className:"gi-popover",ref:o,"aria-label":e,onCancel:r=>{r.preventDefault(),t()},onClick:r=>{r.target===o.current&&t()}},c.default.createElement("section",null,c.default.createElement("header",null,c.default.createElement("h2",null,e),c.default.createElement("button",{className:"gi-icon",autoFocus:!i,"aria-label":"关闭",onClick:t},c.default.createElement(b,{n:"close",size:19}))),n))}function Dn({text:e,title:t,manual:n}){let[i,o]=(0,c.useState)(""),r=(0,c.useRef)(0);(0,c.useEffect)(()=>(o(""),()=>{r.current++}),[e]);async function d(){let l=++r.current,g=()=>{r.current===l&&(n?.current?.focus(),n?.current?.select(),o("已选中，请手动复制"))};if(!navigator.clipboard?.writeText||!document.hasFocus()){g();return}o("复制中…");let p;try{await Promise.race([navigator.clipboard.writeText(e),new Promise((h,m)=>{p=setTimeout(m,1800)})]),r.current===l&&o("已复制")}catch{g()}finally{clearTimeout(p)}}return c.default.createElement("button",{className:"gi-copy",disabled:!e||i==="复制中…",onClick:d,"aria-live":"polite"},c.default.createElement(b,{n:i==="已复制"?"check":"copy",size:15}),i||t)}function Rt({rows:e}){let[t,n]=(0,c.useState)(!1),[i,o]=(0,c.useState)("symbol"),[r,d]=(0,c.useState)(!0),l=(0,c.useRef)(null),g=(0,c.useMemo)(()=>t?Jt(e,i,r):null,[e,i,r,t]),p=g?.ids.join(`
`)||"";return c.default.createElement(c.default.Fragment,null,c.default.createElement("button",{className:"gi-link",disabled:!e.some(h=>h.status==="unique"),title:"当前筛选内唯一匹配的源基因，可选编号类型和去重",onClick:()=>n(!0)},c.default.createElement(b,{n:"copy",size:15}),"复制编号"),t&&c.default.createElement(Te,{title:"复制唯一匹配的编号",close:()=>n(!1)},c.default.createElement("p",null,"仅包括当前筛选内的源基因。按原行顺序每个编号一行，同一基因的多个编号分别列出。"),c.default.createElement("div",{className:"gi-copy-options"},c.default.createElement("label",{className:"gi-field"},"输出类型",c.default.createElement("select",{value:i,onChange:h=>o(h.target.value)},Object.entries(lt).map(([h,m])=>c.default.createElement("option",{key:h,value:h},m)))),c.default.createElement("label",null,c.default.createElement("input",{type:"checkbox",checked:r,onChange:h=>d(h.target.checked)})," ","去除重复编号")),c.default.createElement("div",{className:"gi-copy-count",role:"status"},"当前 ",e.length," 行 · 采用 ",g.accepted," 行 · 非唯一匹配 ",g.excluded," 行 · 缺编号"," ",g.missing," 行"),c.default.createElement("textarea",{ref:l,"aria-label":"待复制的编号",readOnly:!0,value:p,placeholder:"这些行没有可复制的编号。"}),c.default.createElement("footer",null,c.default.createElement("small",null,r?"已去除 "+g.duplicates+" 个重复编号":"保留重复编号"),c.default.createElement(Dn,{text:p,title:"复制 "+g.ids.length+" 个编号",manual:l}))))}function Ae(e,t){let n="",i=0,o=[];for(let r of e){let d=r.charCodeAt(0)>255?1.9:/[MW@%]/.test(r)?1.5:1;n&&i+d>t&&(o.push(n.trim()),n="",i=0),n+=r,i+=d}return n&&o.push(n.trim()),o.length?o:["未收录"]}function _n({gene:e,figure:t,context:n}){let i=120,o=Ae(e.symbol,26),r=Ae(e.name||"名称未收录",68),d=o.map((w,y)=>{let M=i;return i+=42,c.default.createElement("text",{key:y,x:"36",y:M,fontWeight:"730",fontSize:"36",fill:"#14386b"},w)});i-=11;let l=r.map((w,y)=>{let M=i;return i+=23,c.default.createElement("text",{key:y,x:"36",y:M,fontSize:"16",fill:"#49668e"},w)});i+=8;let g=[["权威编号",[e.accession]],["NCBI Gene ID",e.entrez],["Ensembl",e.ensembl],["UniProt",e.uniprot]];e.groups?.length&&g.push(["MGI 同源组",e.groups]);let p=g.map(([w,y])=>{let M=Ae(y.join("  ·  "),45),v=i;return i+=24*M.length+20,c.default.createElement("g",{key:w},c.default.createElement("path",{d:"M36 "+v+"H664",stroke:"#d3e3f9"}),c.default.createElement("text",{x:"36",y:v+27,fill:"#4d6890",fontSize:"15"},w),M.map((k,F)=>c.default.createElement("text",{key:F,x:"207",y:v+27+F*24,fontSize:"16",fontWeight:"610",fill:y.length?"#173968":"#7284a0"},k)))}),h=Ae(n,70),m=i+h.length*20+85,f=c.default.useId().replace(/[^\da-zA-Z]/g,"")+"card";return c.default.createElement("svg",{ref:t,viewBox:"0 0 700 "+m,fontFamily:ce,role:"img","aria-label":e.symbol+" 身份卡"},c.default.createElement("title",null,e.symbol+" · "+e.accession),c.default.createElement("desc",null,we),c.default.createElement("defs",null,c.default.createElement("linearGradient",{id:f},c.default.createElement("stop",{stopColor:"#2466dd"}),c.default.createElement("stop",{offset:"1",stopColor:"#4a9cf8"}))),c.default.createElement("rect",{width:"700",height:m,fill:"#f4f9ff"}),c.default.createElement("rect",{width:"700",height:"67",fill:"url(#"+f+")"}),c.default.createElement("g",{stroke:"white",strokeWidth:"2.5",strokeLinecap:"round",fill:"none"},c.default.createElement("path",{d:"M37 20C37 34 54 34 54 47M54 20C54 34 37 34 37 47M39 24H52M39 43H52"})),c.default.createElement("text",{x:"69",y:"41",fontSize:"20",fontWeight:"680",fill:"white"},"基因身份证　GeneID"),c.default.createElement("text",{x:"663",y:"40",fill:"white",textAnchor:"end",fontSize:"17"},e.species==="human"?"人　Homo sapiens":"小鼠　Mus musculus"),d,l,p,c.default.createElement("path",{d:"M36 "+i+"H664",stroke:"#d3e3f9"}),h.map((w,y)=>c.default.createElement("text",{key:y,x:"36",y:i+28+20*y,fill:"#235bb1",fontSize:"14",fontWeight:"600"},w)),c.default.createElement("text",{x:"36",y:m-38,fontSize:"12.5",fill:"#4b6486"},z.snapshot,"　·　仅供科研核对"),c.default.createElement("text",{x:"36",y:m-17,fontSize:"12",fill:"#4b6486"},ve," · 标识筛选与合并"))}function Ie({gene:e,ambiguous:t,from:n}){let[i,o]=(0,c.useState)(!1),r=(0,c.useRef)(null),d=e.accession,l=(n?"同源候选，来源 "+n.symbol+"（"+n.accession+"），关联不代表功能等价。":"")+(t?"输入命中多个源基因，本图仅展示其中一个候选分支。":n?"":"唯一匹配的源基因。编号按所列离线快照核对。"),g=e.accession.replace(":","-");return c.default.createElement(c.default.Fragment,null,c.default.createElement("button",{className:"gi-link","aria-label":"查看 "+e.symbol+" 身份卡",onClick:()=>o(!0)},c.default.createElement(b,{n:"card",size:16}),"身份卡"),i&&c.default.createElement(Te,{title:q[e.species]+" · 基因身份证",close:()=>o(!1)},c.default.createElement("div",{className:"gi-badge"},c.default.createElement(_n,{figure:r,gene:e,context:l})),c.default.createElement("p",null,"下载的卡片保留快照日期和来源，不包含原始文件名。"),c.default.createElement("footer",null,c.default.createElement("a",{href:e.url,target:"_blank",rel:"noreferrer"},d," ",c.default.createElement(b,{n:"link",size:13})),c.default.createElement(ye,{chart:r,name:"Card-"+g}))))}function ei({close:e}){let t=(0,u.useRef)(null);return(0,u.useEffect)(()=>{let n=t.current;return n.showModal(),()=>n.close()},[]),u.default.createElement("dialog",{ref:t,"aria-labelledby":"gi-dialog-title",onCancel:n=>{n.preventDefault(),e()},onClick:n=>{n.target===t.current&&e()}},u.default.createElement("section",{className:"gi-help"},u.default.createElement("header",null,u.default.createElement("h2",{id:"gi-dialog-title"},"使用说明与数据来源"),u.default.createElement("button",{className:"gi-icon","aria-label":"关闭说明",onClick:e,autoFocus:!0},u.default.createElement(b,{n:"close",size:20}))),u.default.createElement("h3",null,"如何核对"),u.default.createElement("p",null,"粘贴列表时每行放一个编号。混合物种建议用本地表格，首行为表头，每行用人、小鼠、9606 或 10090 指明输入物种。物种留空时按上方选择核对，自动模式保留可能的人和小鼠结果。"),u.default.createElement("p",null,"本地表格支持直接粘贴 Excel 多列区域或 CSV 文本。可选择首行为列名或数据。无表头时按位置选择编号列和物种列。粘贴方式只识别文本，原始日期或公式格式需选择 XLSX 文件复核。"),u.default.createElement("p",null,"可用 TP53、HGNC:11998、MGI:98834、GeneID:7157、ENSG00000141510.18 或 P04637。纯数字默认按 NCBI Gene ID 查找，HGNC 或 MGI 专用列例外。Ensembl 版本、UniProt 异构体和条目名只保留输入，不验证其有效性。"),u.default.createElement("h3",null,"结果怎么用"),u.default.createElement("p",null,"点选环形图、图例或横条筛选行，再用搜索框查源基因与同源编号。关系图可切换原始行，点选节点查看编号和证据。导出概览图始终统计全部输入，导出关系图只含当前行的全部候选。图中可能包含原始输入，分享前请核对。"),u.default.createElement("p",null,"在候选详情中点“身份卡”，可单独保存 PNG 或 SVG。“复制编号”仅采纳当前筛选内唯一匹配的源基因，可选择编号类型和去重方式。只有按下复制按钮才会写入剪贴板。"),u.default.createElement("p",null,"只有唯一匹配才给出标准符号。多候选请按权威编号复核。日期、公式和疑似科学计数法需要回查原文。标记为未匹配只表示当前快照未命中。同源候选取自 MGI 同源组，不能据此推断功能等价或作临床判断。"),u.default.createElement("p",null,"工作表导入支持 UTF-8 CSV、TSV 或 XLSX，每次最多 12 MiB、10,000 行、256 列。导出的七张表保留全部行与匹配依据，不受当前筛选影响。编号列和物种列外的原始列不会写入报告。"),u.default.createElement("h3",null,"内置离线快照"),u.default.createElement("ul",null,u.default.createElement("li",null,"人类　",z.human.toLocaleString("en-US")," 条 · HGNC ",z.sources[0].date," ·"," ",u.default.createElement("a",{href:"https://www.genenames.org/about/license/",target:"_blank",rel:"noreferrer"},"CC0")),u.default.createElement("li",null,"小鼠　",z.mouse.toLocaleString("en-US")," 条 · MGI ",z.sources[1].date," ·"," ",u.default.createElement("a",{href:"https://www.informatics.jax.org/mgihome/other/copyright.shtml",target:"_blank",rel:"noreferrer"},"CC BY 4.0")),u.default.createElement("li",null,z.groups.toLocaleString("en-US")," 个人鼠同源组，含"," ",z.multiGroups.toLocaleString("en-US")," 个多成员组。")),u.default.createElement("p",null,"数据来自 HUGO Gene Nomenclature Committee 及 Mouse Genome Informatics, The Jackson Laboratory，经筛选、合并和压缩。",u.default.createElement("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer"},"署名许可"),"。处理过程在当前窗口本地完成，不向模型传送输入。点击数据库链接时会打开相应外部站点。离开前请先导出。"),u.default.createElement("small",null,"GeneID 0.2.1 · 仅供科研核对")))}var dt=e=>e?.length?e.join(" · "):"—",Mn=e=>["unique","ambiguous","unmatched"].includes(e.status)?e.status:"blocked";function An({row:e,onMap:t}){let n=e.candidates;return u.default.createElement("section",{className:"gi-detail","aria-label":"原行 "+e.row+" 详情"},u.default.createElement("div",{className:"gi-notices"},u.default.createElement("strong",null,"原行 ",e.row),!!n.length&&u.default.createElement("button",{className:"gi-link",onClick:t},u.default.createElement(b,{n:"graph",size:15}),"查看关系图"),e.duplicateOf&&u.default.createElement("span",null,"与第 ",e.duplicateOf," 行输入相同"),e.sameGeneAs&&u.default.createElement("span",null,"与第 ",e.sameGeneAs," 行为同一基因"),e.notes.map((i,o)=>u.default.createElement("span",{key:o},i)),!n.length&&u.default.createElement("span",null,{date:"请核查日期格式与原始文件，不能从日期推断基因。",formula:"请先在原表核实公式，再粘贴值。",empty:"请补全这一行。",error:"请更正错误单元格。",unmatched:"当前快照未收录，建议检查拼写、物种和输入类型。",species:"只支持人和小鼠。",conflict:"请核对指定物种、行内物种与编号。",invalid:"单个标识符不得超过 160 个字符。"}[e.status]||"")),n.map(i=>u.default.createElement("article",{className:"gi-identity",key:i.accession},u.default.createElement("header",null,u.default.createElement("span",{className:"gi-species"},q[i.species]),u.default.createElement("b",null,i.symbol),u.default.createElement(Ie,{gene:i,ambiguous:e.status==="ambiguous"}),u.default.createElement("a",{href:i.url,target:"_blank",rel:"noreferrer"},i.accession," ",u.default.createElement(b,{n:"link",size:13}))),u.default.createElement("div",{className:"gi-name"},i.name," · ",i.type),u.default.createElement("dl",null,[["匹配依据",i.evidence.map(o=>Q[o.via]+" · "+o.value).join(" / ")],["NCBI Gene",dt(i.entrez)],["Ensembl",dt(i.ensembl)],["UniProt",dt(i.uniprot)]].map(([o,r])=>u.default.createElement("div",{key:o},u.default.createElement("dt",null,o),u.default.createElement("dd",null,r)))),u.default.createElement("div",{className:"gi-homologs"},u.default.createElement("span",null,i.species==="human"?"小鼠":"人类","同源候选"),!i.homologs.length&&u.default.createElement("em",null,"快照未收录"),i.homologs.map(o=>u.default.createElement("a",{rel:"noreferrer",target:"_blank",title:"MGI 同源组 "+o.groups.join(" / "),key:o.accession,href:o.url},u.default.createElement("b",null,o.symbol)," ",o.accession,u.default.createElement(b,{n:"link",size:12})))))),e.excluded?.length>0&&u.default.createElement("small",null,"已排除物种不符的候选　",e.excluded.map(i=>i.symbol+" · "+i.accession).join(" / ")))}function ti({row:e,active:t,toggle:n,onMap:i}){let o=e.candidates[0],r=Mn(e),d=r==="unique"?o.homologs.map(l=>l.symbol):[];return u.default.createElement("li",{className:t?"gi-active":""},u.default.createElement("button",{onClick:n,className:"gi-gridrow","aria-expanded":t},u.default.createElement("span",{className:"gi-number"},e.row),u.default.createElement("span",{className:"gi-inputvalue",title:e.input},e.input||"（空）"),u.default.createElement("span",null,u.default.createElement("span",{className:"gi-chip gi-"+r},{unique:"唯一",ambiguous:"多候选",unmatched:"未匹配",namespace:"类型冲突",multiple:"多编号",number:"数字待核"}[e.status]||ie[e.status])),u.default.createElement("span",{className:"gi-match"},r==="unique"?u.default.createElement(u.default.Fragment,null,u.default.createElement("b",null,o.symbol),u.default.createElement("small",null,o.accession)):r==="ambiguous"?u.default.createElement("span",{className:"gi-candidates"},e.candidates.length," 个候选"):"—"),u.default.createElement("span",{className:"gi-target",title:d.join("、")},d.length?d.slice(0,2).join("、")+(d.length>2?" 等 "+d.length+" 个":""):r==="unique"?"未收录":"—"),u.default.createElement(b,{n:t?"down":"right"})),t&&u.default.createElement(An,{row:e,onMap:i}))}var S=V(require("react"),1);function ii(e){if(typeof e!="string")return!1;let t=e.search(/[\r\n]/);return t<1||!/\S/.test(e.slice(t+1))?!1:/[,\t]/.test(e.slice(0,t))}function ni(e,t="auto",n=!1){if(typeof e!="string"||!e.trim())return{error:"请粘贴 Excel 区域或 CSV 文本。"};if(e.length>4194304)return{error:"粘贴内容过长，请拆分或选择本地文件。"};if(!["auto","csv","tsv"].includes(t))return{error:"请重新选择分隔符。"};if(e.includes("\0"))return{error:"请粘贴纯文本，或直接选择原表格。"};let i=e.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`),o=i.indexOf(`
`);if(!n&&(o<0||!i.slice(o+1).trim()))return{error:"还需要至少一行数据，首行用于列名。"};let r=o<0?i:i.slice(0,o);if(!r.trim())return{error:"首行为空，请检查复制的区域。"};let d=t==="auto"?r.includes("	")?"tsv":"csv":t,l=d==="tsv";if(!r.includes(l?"	":","))return{error:"首行未检测到相应分隔符。单列编号请使用“粘贴编号”。"};let g=r.replaceAll("	","  ·  ").slice(0,160)+(r.length>160?"…":""),p=r.split(l?"	":",").some(h=>/^(?:人类?|小鼠|mouse|human|9606|10090|HGNC:\d+|MGI:\d+|ENS(?:MUS)?G\d+(?:\.\d+)?)$/i.test(h.trim().replace(/^"|"$/g,"")));return{format:d,preview:g,content:i,name:"粘贴的表格."+d,possibleData:p}}function oi({seed:e,close:t,apply:n}){let[i,o]=(0,S.useState)(e.text),[r,d]=(0,S.useState)(e.format||"auto"),[l,g]=(0,S.useState)(!1),[p,h]=(0,S.useState)(!!e.headerless),m=(0,S.useMemo)(()=>ni(i,r,p),[i,r,p]);function f(){l||m.error||n(new File([m.content],m.name,{type:m.format==="tsv"?"text/tab-separated-values":"text/csv"}),{text:m.content,format:r,headerless:p})}return S.default.createElement(Te,{title:"粘贴表格区域",close:t,focusInput:!0},S.default.createElement("p",null,"从 Excel 复制多列区域，或粘贴 CSV 文本。请确认第一行是列名还是数据。"),S.default.createElement("textarea",{className:"gi-grid-text","aria-label":"带表头的表格内容",spellCheck:!1,wrap:"off",placeholder:`基因编号	物种
TP53	人
P02340	小鼠`,value:i,onChange:w=>{let y=w.target.value;g(y.length>4194304),y.length<=4194304&&o(y)}}),S.default.createElement("div",{className:"gi-grid-actions"},S.default.createElement("div",{className:"gi-toggle",role:"group","aria-label":"首行用途"},S.default.createElement("button",{"aria-pressed":!p,onClick:()=>h(!1)},"首行是列名"),S.default.createElement("button",{"aria-pressed":p,onClick:()=>h(!0)},"首行是数据")),S.default.createElement("div",{className:"gi-toggle",role:"group","aria-label":"表格分隔符"},[["auto","自动"],["tsv","制表符"],["csv","逗号"]].map(([w,y])=>S.default.createElement("button",{key:w,"aria-pressed":r===w,onClick:()=>d(w)},y))),i||l?S.default.createElement("button",{className:"gi-link",onClick:()=>{o(""),g(!1)}},"清空内容"):S.default.createElement("button",{className:"gi-link",onClick:()=>{d("auto"),h(!1),o(`基因编号	物种
TP53	人
P02340	小鼠
INS	人`)}},"试用人鼠示例")),S.default.createElement("div",{role:"status",className:"gi-grid-hint"+(i&&m.error||l||!p&&m.possibleData?" gi-grid-warning":"")},S.default.createElement(b,{n:m.error||l||!p&&m.possibleData?"info":"check"}),l?"本次粘贴超过 4,194,304 个字符。已保留之前的内容，请拆分或选择原文件。":m.error||S.default.createElement("span",null,p?"第 1 行将参与核对":m.possibleData?"首行看起来像数据，当前将跳过此行，请确认":"首行表头 · 数据从第 2 行开始"," ","· ",m.format==="tsv"?"制表符":"逗号",S.default.createElement("b",null,m.preview))),S.default.createElement("p",null,"只处理粘贴后可见的文本。若要识别原始公式或日期单元格，请直接选择 XLSX 文件。"),S.default.createElement("footer",null,S.default.createElement("button",{className:"gi-link",onClick:t},"取消"),S.default.createElement("button",{className:"gi-copy",disabled:!!m.error||l,onClick:f},p?"按列位置选择":"识别表头并选列"," ",S.default.createElement(b,{n:"arrow"}))))}var a=V(require("react"),1);var G=e=>e.toLocaleString("en-US"),Tn=e=>{e.stopPropagation(),e.preventDefault()};function ai({parts:e,total:t,active:n="total",over:i,enter:o,choose:r}){let d=e.find(g=>g.key===(i||n)),l=d?d.count:t;return a.default.createElement("svg",{viewBox:"0 0 140 140",width:"140",height:"140",fontFamily:ce,"aria-hidden":"true"},a.default.createElement("circle",{cx:"70",cy:"70",r:"56",stroke:"#ecf3fc",strokeWidth:"14",fill:"none"}),e.filter(g=>g.count).map(g=>{let p=g.ratio<1?Math.min(.008,g.ratio*.23):0,h=Math.max(1e-6,g.ratio-p);return a.default.createElement("circle",{key:g.key,cx:"70",cy:"70",r:"56",fill:"none",stroke:g.color,strokeWidth:d?.key===g.key?19:14,opacity:d&&g.key!==d.key?.43:1,transform:"rotate(-90 70 70)",strokeDasharray:h*Math.PI*112+" "+(1-h)*Math.PI*112,strokeDashoffset:(-g.start-p/2)*Math.PI*112,style:r?{cursor:"pointer"}:void 0,onClick:()=>r?.(g.key),onMouseEnter:()=>o?.(g.key),onMouseLeave:()=>o?.("")},a.default.createElement("title",null,g.title+" "+G(g.count)+" 行 · "+g.label))}),a.default.createElement("g",{onClick:()=>r?.("total"),style:r?{cursor:"pointer"}:void 0},a.default.createElement("circle",{cx:"70",cy:"70",r:"44",fill:"white"}),a.default.createElement("text",{x:"70",y:"69",textAnchor:"middle",fontSize:l>999?23:31,fill:d?.color||"#17365f",fontWeight:"700"},G(l)),a.default.createElement("text",{x:"70",y:"90",textAnchor:"middle",fontSize:"12",fill:"#567092"},d?.title||"总行数")))}function In({chart:e,status:t,homology:n,summary:i}){return a.default.createElement("svg",{ref:e,viewBox:"0 0 870 360",fontFamily:ce,fill:"#173555",role:"img","aria-label":"基因核对分类与同源候选分布"},a.default.createElement("desc",null,we),a.default.createElement("rect",{width:"870",height:"360",fill:"white"}),a.default.createElement("text",{x:"32",y:"38",fontWeight:"700",fontSize:"21"},"基因身份证 · 核对概览"),a.default.createElement("text",{x:"838",y:"38",fontWeight:"600",fontSize:"15",fill:"#336add",textAnchor:"end"},"GeneID"),a.default.createElement("path",{d:"M32 57H838M32 294H838M465 80V270",stroke:"#dfebfc"}),a.default.createElement("text",{x:"34",y:"91",fontSize:"16",fontWeight:"650"},"核对分类"),a.default.createElement("text",{x:"490",y:"91",fontSize:"16",fontWeight:"650"},"同源分布"),a.default.createElement("text",{x:"838",y:"91",fontSize:"13",textAnchor:"end",fill:"#536e96"},"仅统计 ",i.unique," 行唯一匹配"),a.default.createElement("g",{transform:"translate(23 108) scale(1.19)"},a.default.createElement(ai,{parts:t,total:i.total})),t.map((o,r)=>a.default.createElement("g",{key:o.key,transform:"translate(209 "+(131+r*39)+")"},a.default.createElement("circle",{cy:"-5",r:"5",fill:o.color}),a.default.createElement("text",{x:"16",fontSize:"15"},o.title),a.default.createElement("text",{x:"147",textAnchor:"end",fontSize:"16",fontWeight:"640"},G(o.count)),a.default.createElement("text",{x:"225",textAnchor:"end",fontSize:"14",fill:"#556d91"},o.label))),n.map((o,r)=>a.default.createElement("g",{key:o.key,transform:"translate(490 "+(134+r*53)+")"},a.default.createElement("text",{fontSize:"15"},o.title),a.default.createElement("text",{x:"348",fontSize:"15",fontWeight:"600",textAnchor:"end"},G(o.count),"　",o.label),a.default.createElement("rect",{y:"11",width:"348",height:"9",fill:"#e9f1fc",rx:"4"}),a.default.createElement("rect",{y:"11",width:348*o.ratio,height:"9",rx:"4",fill:o.color}))),a.default.createElement("text",{x:"32",y:"321",fill:"#466386",fontSize:"13"},z.snapshot),a.default.createElement("text",{x:"32",y:"343",fill:"#587291",fontSize:"12"},ve," · 标识筛选与合并"))}function li({data:e,filter:t,select:n}){let[i,o]=(0,a.useState)(""),{status:r,homology:d}=(0,a.useMemo)(()=>Zt(e.summary),[e]),l=(0,a.useRef)(null),g=p=>n(p===t?"total":p);return a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"gi-viz"},a.default.createElement("div",{className:"gi-breakdown"},a.default.createElement("div",{className:"gi-ring",title:"点击扇区筛选，点击中心显示全部行"},a.default.createElement(ai,{parts:r,total:e.summary.total,active:t,over:i,enter:o,choose:g})),a.default.createElement("div",{className:"gi-slices","aria-label":"按核对分类筛选"},r.map(p=>a.default.createElement("button",{key:p.key,className:i===p.key?"gi-over":"","aria-pressed":t===p.key,"aria-label":p.title+" "+p.count,onMouseEnter:()=>o(p.key),onMouseLeave:()=>o(""),onFocus:()=>o(p.key),onBlur:()=>o(""),title:p.title+" · 占全部输入的 "+p.label,onClick:()=>g(p.key)},a.default.createElement("i",{style:{background:p.color}}),a.default.createElement("span",null,p.title),a.default.createElement("b",null,G(p.count)),a.default.createElement("small",null,p.label))))),a.default.createElement("div",{className:"gi-links"},a.default.createElement("div",null,a.default.createElement("strong",null,"同源候选"),a.default.createElement("span",null,"按 ",G(e.summary.unique)," 条唯一匹配统计")),d.map(p=>a.default.createElement("button",{"aria-pressed":t===p.key,key:p.key,title:p.title+" · "+p.label,onClick:()=>g(p.key),disabled:!e.summary.unique},a.default.createElement("span",null,p.title),a.default.createElement("i",null,a.default.createElement("i",{style:{background:p.color,width:p.ratio*100+"%"}})),a.default.createElement("b",null,G(p.count)))))),a.default.createElement("div",{className:"gi-flags"},a.default.createElement("div",{className:"gi-switches"},a.default.createElement("button",{className:"gi-all","aria-pressed":t==="total",onClick:()=>n("total")},"全部 ",G(e.summary.total)),a.default.createElement("button",{"aria-pressed":t==="duplicate",onClick:()=>g("duplicate"),title:"同物种内，去除首尾空格、忽略大小写后重复的后续行"},"重复输入 ",G(e.summary.duplicateInputs)),a.default.createElement("button",{"aria-pressed":t==="repeated",onClick:()=>g("repeated"),title:"多个输入唯一指向同一权威编号，保留首条后的重复行"},"同基因重复 ",G(e.summary.repeatedGenes))),a.default.createElement(ye,{chart:l,name:"Summary"}),a.default.createElement("div",{hidden:!0},a.default.createElement(In,{chart:l,status:r,homology:d,summary:e.summary}))))}function gt({x:e,y:t,width:n,title:i,id:o,desc:r,active:d,choose:l,tone:g="blue",hint:p}){let h=g==="blue"?"#266ae3":g==="purple"?"#6a61d5":"#237ba8",m=g==="blue"?"#e5f1ff":g==="purple"?"#efeefe":"#e8f6ff";return a.default.createElement("g",{tabIndex:l?0:void 0,role:l?"button":void 0,"aria-label":l?i+" "+o:void 0,"aria-pressed":l?d:void 0,onClick:l,onKeyDown:f=>{l&&(f.key==="Enter"||f.key===" ")&&(Tn(f),l())},transform:"translate("+e+" "+(t-32)+")",style:l?{cursor:"pointer"}:void 0},a.default.createElement("title",null,p||[i,o,r].join(" · ")),a.default.createElement("rect",{x:"0",y:"0",width:n,height:"64",rx:"11",fill:d?m:"#fff",stroke:d?h:"#c6daf1",strokeWidth:d?1.8:1.15}),a.default.createElement("rect",{x:"10",y:"13",width:"3",height:"38",rx:"1.5",fill:h}),a.default.createElement("text",{x:"21",y:"22",fontSize:i.length>12?12:15,fill:"#143264",fontWeight:"700"},ue(i,n<180?14:16)),a.default.createElement("text",{x:"21",y:"39",fontSize:"11.8",fill:"#345682"},ue(o,20)),a.default.createElement("text",{x:"21",y:"54",fontSize:"10.8",fill:"#587598"},ue(r,19)))}function ri({from:e,to:t,y1:n,y2:i,active:o,other:r}){let d=(t-e)*.48;return a.default.createElement("path",{d:"M"+e+" "+n+"C"+(e+d)+" "+n+","+(t-d)+" "+i+","+t+" "+i,fill:"none",strokeLinecap:"round",stroke:o?r?"#8378df":"#428af4":"#c3d8f4",strokeWidth:o?3:1.7})}function zn({row:e,branches:t,chosen:n,choose:i}){let o=(r,d,l,g)=>a.default.createElement("button",{key:r.accession,"aria-pressed":n.source===d&&n.target===l,onClick:()=>i({source:d,target:l})},a.default.createElement("b",null,r.symbol),a.default.createElement("span",null,r.accession),a.default.createElement("small",null,q[r.species]," · ",g));return a.default.createElement("div",{className:"gi-narrow-map",role:"group","aria-label":"第 "+e.row+" 行基因与同源关系图"},a.default.createElement("strong",null,ue(e.input,44)),a.default.createElement("small",null,"原行 ",e.row," · ",ie[e.status]),t.map((r,d)=>a.default.createElement("div",{key:r.gene.accession,className:"gi-branch"},a.default.createElement("div",null,t.length>1?"源候选 "+(d+1):"标准基因"),o(r.gene,d,-1,r.evidence),a.default.createElement("div",{className:"gi-twigs"},a.default.createElement("div",null,r.other,"同源候选"),r.targets.map((l,g)=>o(l.gene,d,g,"MGI 同源组 "+l.gene.groups.join(", "))),!r.targets.length&&a.default.createElement("small",null,"当前快照未收录")))))}function Ln({row:e}){let{branches:t,positions:n,center:i,links:o}=(0,a.useMemo)(()=>Qt(e),[e]),[r,d]=(0,a.useState)({source:e.status==="unique"?0:-1,target:-1}),[l,g]=(0,a.useState)(!1),p=(0,a.useRef)(null);if(!t.length)return a.default.createElement("div",{className:"gi-no-map",role:"status"},a.default.createElement(b,{n:"info",size:20}),a.default.createElement("div",null,a.default.createElement("b",null,"第 ",e.row," 行 · ",ie[e.status]),a.default.createElement("p",null,e.notes.join("。")||"本行没有可采用的源基因候选。请核实原始输入或更换行号。")));let h=t[r.source],m=h?.targets[r.target]?.gene,f=m||h?.gene,w=208+Math.max(0,n-1)*90,y=v=>96+v*90,M=e.status==="unique";return a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"gi-graph-top"},a.default.createElement("span",null,M?"1 个源基因":t.length+" 个源候选，待复核","　·　",o," 条同源关联"),a.default.createElement("div",null,a.default.createElement("button",{className:"gi-link","aria-pressed":l,onClick:()=>g(!l)},l?"适应宽度":"放大"),a.default.createElement(ye,{chart:p,name:"Row-"+e.row}))),!l&&a.default.createElement(zn,{row:e,branches:t,chosen:r,choose:d}),a.default.createElement("div",{className:"gi-map-scroll"+(l?" gi-zoom":"")},a.default.createElement("svg",{ref:p,className:"gi-map",fontFamily:ce,viewBox:"0 0 702 "+w,role:"group","aria-label":"第 "+e.row+" 行基因与同源关系图"},a.default.createElement("title",null,e.input+" · 匹配与人鼠关系"),a.default.createElement("desc",null,we),a.default.createElement("rect",{width:"702",height:w,fill:"#f6faff",rx:"12"}),["原始输入",M?"标准基因":"源基因候选","对侧同源候选"].map((v,k)=>a.default.createElement("text",{key:k,x:[20,256,494][k],y:"29",fontSize:"13",fontWeight:"650",fill:"#405f8f"},v)),a.default.createElement("path",{d:"M19 42H682",stroke:"#dbe8fc"}),t.map((v,k)=>a.default.createElement("g",{key:v.gene.accession},a.default.createElement(ri,{from:188,to:256,y1:y(i),y2:y(v.y),active:r.source===k}),v.targets.map((F,H)=>a.default.createElement(ri,{key:H,from:440,to:494,y1:y(v.y),y2:y(F.y),active:r.source===k&&(r.target===-1||r.target===H),other:!0})))),a.default.createElement(gt,{x:20,y:y(i),width:168,title:e.input,id:"原行 "+e.row+" · "+(q[e.species]||"未指定"),desc:ie[e.status],tone:"cyan",active:!0,hint:e.input}),t.map((v,k)=>a.default.createElement("g",{key:v.gene.accession},a.default.createElement(gt,{x:256,y:y(v.y),width:184,title:v.gene.symbol,id:v.gene.accession,desc:v.species+" · "+v.evidence,active:r.source===k,choose:()=>d({source:k,target:-1})}),!v.targets.length&&a.default.createElement("text",{x:"510",y:y(v.y)+4,fontSize:"13",fill:"#657d9e"},"当前快照未收录"),v.targets.map((F,H)=>a.default.createElement(gt,{key:F.gene.accession,x:494,width:188,y:y(F.y),title:F.gene.symbol,id:F.gene.accession,desc:v.other+" · 组 "+F.gene.groups.join(", "),active:r.source===k&&r.target===H,tone:"purple",choose:()=>d({source:k,target:H})})))),a.default.createElement("path",{d:"M19 "+(w-56)+"H682",stroke:"#dbe8fc"}),a.default.createElement("text",{x:"20",y:w-34,fontSize:"11.5",fill:"#436489"},z.snapshot,"　·　",M?"同源组关联不代表功能等价":"多候选未消歧，请核对权威编号"),a.default.createElement("text",{x:"20",y:w-15,fontSize:"10.6",fill:"#526d93"},ve," · 标识筛选与合并"))),a.default.createElement("article",{className:"gi-profile","aria-live":"polite"},f?a.default.createElement(a.default.Fragment,null,a.default.createElement("header",null,a.default.createElement("div",null,a.default.createElement("small",null,m?"同源候选":M?"输入侧":"待核候选"," · ",q[f.species]),a.default.createElement("h3",null,f.symbol),a.default.createElement(Ie,{gene:f,ambiguous:!M,from:m?h.gene:null}),a.default.createElement("a",{href:f.url,target:"_blank",rel:"noreferrer"},f.accession,a.default.createElement(b,{n:"link",size:13})))),a.default.createElement("p",null,f.name),a.default.createElement("dl",null,[["NCBI Gene",f.entrez],["Ensembl",f.ensembl],["UniProt",f.uniprot],m?["MGI 同源组",m.groups]:["匹配依据",f.evidence.map(v=>Q[v.via]+" · "+v.value)]].map(([v,k])=>a.default.createElement("div",{key:v},a.default.createElement("dt",null,v),a.default.createElement("dd",null,k.length?k.join(" / "):"未收录")))),a.default.createElement("small",null,m?"源基因 "+h.gene.symbol+" · "+h.gene.accession+"。同源关系不代表功能等价。":"点选图中基因查看对应编号。",e.notes.length?" "+e.notes.join("。"):"")):a.default.createElement(a.default.Fragment,null,a.default.createElement("h3",null,"请核对源基因候选"),a.default.createElement("p",null,"原始输入有 ",t.length," 个候选。点击节点可以对照证据，结果仍保留所有候选。"))))}function di({items:e,selected:t,setSelected:n}){let i=e.findIndex(l=>l.row===t);i<0&&(i=0);let o=e[i],r=e.length<=300?e:e.slice(Math.max(0,i-100),i+101);function d(l){e[l]&&n(e[l].row)}return a.default.createElement("div",{className:"gi-map-pane"},a.default.createElement("div",{className:"gi-map-control"},a.default.createElement("button",{className:"gi-icon","aria-label":"上一条输入",disabled:!i,onClick:()=>d(i-1)},a.default.createElement(b,{n:"left"})),a.default.createElement("select",{title:e.length>300?"下拉显示附近的行，可输入序号跳转":"选择要查看的原始行","aria-label":"选择原始行",value:o.row,onChange:l=>n(+l.target.value)},r.map(l=>a.default.createElement("option",{key:l.row,value:l.row},"第 ",l.row," 行　",ue(l.input||"（空值）",34)," · ",ie[l.status]))),a.default.createElement("button",{className:"gi-icon","aria-label":"下一条输入",disabled:i>=e.length-1,onClick:()=>d(i+1)},a.default.createElement(b,{n:"right"})),a.default.createElement("span",null,G(i+1)," / ",G(e.length)),e.length>300&&a.default.createElement("label",{className:"gi-jump"},"跳至第"," ",a.default.createElement("input",{key:i,"aria-label":"跳至当前筛选中的第几条",type:"number",min:"1",max:e.length,defaultValue:i+1,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),l.target.blur())},onBlur:l=>{let g=Number(l.target.value);Number.isInteger(g)&&g>=1&&g<=e.length?d(g-1):l.target.value=i+1}})," ","条")),a.default.createElement(Ln,{key:o.row,row:o}))}var gi='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">%0A  <defs>%0A    <linearGradient id="b" x1="5" y1="3" x2="55" y2="64" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="%2355BDFF"/><stop offset=".55" stop-color="%232F84F8"/><stop offset="1" stop-color="%232B52D3"/>%0A    </linearGradient>%0A  </defs>%0A  <rect x="1" y="1" width="62" height="62" rx="17" fill="url(%23b)"/>%0A  <rect x="8" y="13" width="48" height="38" rx="8.5" fill="%23FFF" fill-opacity=".1" stroke="%23DFF5FF" stroke-width="2.4"/>%0A  <g stroke-width="3.1" stroke-linecap="round">%0A    <path d="M17 20c0 12 14 12 14 24" stroke="%23FFF"/>%0A    <path d="M31 20c0 12-14 12-14 24M19 23h10M19 41h10" stroke="%23B7F4FF"/>%0A    <path d="M38 25h9M38 32h9M38 39h5" stroke="%23FFF"/>%0A  </g>%0A</svg>%0A';var pi=`.geneid {
  --gi-text: #163257;
  --gi-sub: #496488;
  --gi-mute: #5e789a;
  --gi-line: #dbe7f7;
  --gi-paper: #fff;
  --gi-bg: #edf5ff;
  --gi-faint: #f6faff;
  --gi-soft: #e7f2ff;
  --gi-main: #1d61ce;
  --gi-hover: #174cad;
  --gi-blue: #255cae;
  --gi-bluelight: #e8f3ff;
  --gi-green: #1e5bac;
  --gi-mint: #e4f2ff;
  --gi-orange: #8e500c;
  --gi-gold: #fff1d8;
  --gi-red: #ab2f4e;
  --gi-pink: #ffeaf0;
  --gi-radius: 19px;
  --gi-mono: 'Cascadia Code', 'SFMono-Regular', Consolas, 'Microsoft YaHei', monospace;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  container: gi / inline-size;
  background:
    radial-gradient(ellipse 70% 460px at 88% -5%, #dcecff, transparent),
    linear-gradient(145deg, #e8f3ff, #f5f9ff 58%, #eef6ff);
  color: var(--gi-text);
  color-scheme: light;
  font:
    14px/1.55 -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    'PingFang SC',
    'Microsoft YaHei UI',
    'Microsoft YaHei',
    Arial,
    sans-serif;
  text-align: left;
  letter-spacing: normal;
  font-variant-numeric: tabular-nums;
  isolation: isolate;
}
.geneid *,
.geneid *:before,
.geneid *:after {
  box-sizing: border-box;
}
.geneid :where(p, h1, h2, h3, dl, dt, dd, ul, li, fieldset, legend, button, input, select, textarea) {
  margin: 0;
  padding: 0;
  font: inherit;
  color: inherit;
}
.geneid :where(button, input, select, textarea, fieldset) {
  border: 0;
  background: none;
  box-shadow: none;
  min-width: 0;
  letter-spacing: inherit;
}
.geneid :where(button, select) {
  cursor: pointer;
}
.geneid button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 9px;
  font-weight: 550;
  line-height: 1.35;
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s;
}
.geneid :where(button, select):disabled {
  cursor: default;
  opacity: 0.46;
}
.geneid :where(select, input, button, textarea, a):focus-visible {
  outline: 3px solid #75b5ff;
  outline-offset: 2px;
}
.geneid svg {
  flex: none;
  display: block;
}
.geneid a,
.geneid .gi-link {
  color: var(--gi-main);
  text-decoration: none;
}
.geneid a:hover,
.geneid .gi-link:hover:enabled {
  color: var(--gi-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.geneid main {
  display: block;
  width: 100%;
  max-width: 1380px;
  margin: auto;
  padding: 23px clamp(16px, 2.6cqw, 36px) 19px;
}
.geneid h1 {
  font-size: 23px;
  line-height: 1.35;
  font-weight: 720;
  letter-spacing: 0.5px;
}
.geneid h2 {
  font-size: 17px;
  font-weight: 680;
  line-height: 1.45;
}
.geneid h3 {
  font-size: 15px;
  font-weight: 660;
}
.geneid
  :is(header, .gi-title, .gi-actions, .gi-brand, .gi-toolbar, .gi-pagination, .gi-end, .gi-textbox > div) {
  display: flex;
  align-items: center;
  gap: 10px;
}
.geneid :is(header, .gi-toolbar, .gi-end, .gi-textbox > div) {
  justify-content: space-between;
}
.geneid .gi-heading {
  margin: 0 0 21px;
}
.geneid .gi-brand {
  gap: 11px;
}
.geneid .gi-brand img {
  width: 46px;
  height: 46px;
  display: block;
  filter: drop-shadow(0 4px 8px #2472ef27);
}
.geneid .gi-brand > span {
  color: #4b79b2;
  font-size: 16px;
  font-weight: 570;
  letter-spacing: 0.2px;
}
.geneid .gi-actions button,
.geneid .gi-export {
  padding: 8px 13px;
  border: 1px solid var(--gi-line);
  background: var(--gi-paper);
  color: var(--gi-text);
  font-size: 13px;
  min-height: 36px;
}
.geneid .gi-icon {
  height: 36px;
  width: 36px;
  padding: 0 !important;
  flex-shrink: 0;
}
.geneid .gi-actions button:hover:enabled,
.geneid .gi-icon:hover:enabled {
  background: var(--gi-soft);
  color: var(--gi-main);
}
.geneid .gi-export {
  color: var(--gi-main);
  border-color: color-mix(in srgb, var(--gi-main) 35%, var(--gi-paper));
  font-weight: 650;
}
.geneid .gi-export:enabled:hover {
  background: var(--gi-soft);
}
.geneid .gi-layout {
  display: grid;
  grid-template-columns: clamp(278px, 27cqw, 344px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}
.geneid .gi-card {
  background: var(--gi-paper);
  border: 1px solid var(--gi-line);
  border-radius: var(--gi-radius);
  box-shadow:
    0 12px 35px #33629c0a,
    0 2px 6px #4177c00b,
    inset 0 1px 0 #fff;
}
.geneid .gi-source {
  padding: 19px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.geneid .gi-source header {
  min-height: 31px;
}
.geneid .gi-link {
  font-size: 13px;
  font-weight: 540;
  gap: 5px;
}
.geneid .gi-toggle {
  display: flex;
  gap: 3px;
  padding: 4px;
  border-radius: 11px;
  background: var(--gi-bg);
}
.geneid .gi-toggle button {
  flex: 1;
  min-height: 33px;
  font-size: 13px;
  color: var(--gi-sub);
  border: 1px solid transparent;
  border-radius: 8px;
}
.geneid .gi-toggle button[aria-pressed='true'] {
  background: var(--gi-paper);
  color: var(--gi-main);
  font-weight: 660;
  box-shadow: 0 1px 4px #3958691c;
  border-color: var(--gi-line);
}
.geneid .gi-toggle button[aria-pressed='false']:hover {
  color: var(--gi-main);
}
.geneid .gi-textbox,
.geneid .gi-find,
.geneid .gi-field select {
  border: 1px solid var(--gi-line);
  border-radius: 10px;
  background: var(--gi-paper);
}
.geneid .gi-textbox:focus-within,
.geneid .gi-find:focus-within {
  border-color: var(--gi-main);
  box-shadow: 0 0 0 3px var(--gi-soft);
}
.geneid .gi-textbox textarea {
  display: block;
  background: linear-gradient(#f9fcff, white);
  border-radius: 10px 10px 0 0;
  width: 100%;
  font: 14px/1.58 var(--gi-mono);
  min-height: 132px;
  height: 184px;
  padding: 12px 13px;
  resize: vertical;
  outline: 0;
  white-space: pre-wrap;
  word-break: break-all;
}
.geneid .gi-textbox > div {
  padding: 8px 12px;
  color: var(--gi-sub);
  font-size: 12px;
  border-top: 1px solid var(--gi-line);
}
.geneid .gi-field,
.geneid legend {
  font-size: 13px;
  font-weight: 620;
  line-height: 1.5;
}
.geneid .gi-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.geneid .gi-field select {
  height: 40px;
  padding: 0 10px;
  color: var(--gi-text);
  font-weight: 470;
  font-size: 14px;
  width: 100%;
}
.geneid fieldset {
  display: block;
  min-inline-size: 0;
}
.geneid legend {
  padding-bottom: 7px;
}
.geneid .gi-primary {
  background: linear-gradient(105deg, #3287fa, #2363e2);
  box-shadow: 0 5px 12px #2472eb29;
  color: white;
  font-size: 15px;
  font-weight: 650;
  padding: 12px;
  min-height: 45px;
}
.geneid .gi-primary:enabled:hover {
  background: linear-gradient(105deg, #226ee9, #1952c6);
}
.geneid .gi-offline {
  padding: 17px 14px 10px;
  font-size: 12.5px;
  color: var(--gi-sub);
}
.geneid .gi-offline > div {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--gi-main);
}
.geneid .gi-offline p {
  margin: 5px 0 8px;
}
.geneid .gi-offline .gi-link {
  font-size: 12px;
  color: var(--gi-sub);
}
.geneid .gi-error,
.geneid .gi-notice {
  color: var(--gi-red);
  background: var(--gi-pink);
  padding: 12px;
  font-size: 13px;
  border-radius: 9px;
  overflow-wrap: anywhere;
}
.geneid .gi-notice {
  color: var(--gi-green);
  background: var(--gi-mint);
}
.geneid .gi-file {
  padding: 25px 10px;
  gap: 9px;
  flex-direction: column;
  min-height: 139px;
  border: 1px dashed color-mix(in srgb, var(--gi-main) 50%, var(--gi-line));
  background: var(--gi-faint);
  color: var(--gi-main);
}
.geneid .gi-file:hover,
.geneid .gi-file.gi-drag {
  background: var(--gi-soft);
  border-color: var(--gi-main);
}
.geneid .gi-file b {
  font-size: 14px;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.geneid .gi-file span,
.geneid .gi-hint {
  font-weight: 430;
  font-size: 12.5px;
  color: var(--gi-sub);
}
.geneid .gi-results {
  container: gi-results / inline-size;
  padding: 18px 21px;
  min-height: 525px;
}
.geneid .gi-demo,
.geneid .gi-species {
  font-weight: 600;
  font-size: 12px;
  border-radius: 6px;
  color: var(--gi-blue);
  background: var(--gi-bluelight);
  padding: 2px 7px;
  white-space: nowrap;
}
.geneid .gi-unique {
  --gi-accent: var(--gi-green);
  --gi-wash: var(--gi-mint);
}
.geneid .gi-ambiguous {
  --gi-accent: var(--gi-orange);
  --gi-wash: var(--gi-gold);
}
.geneid .gi-unmatched {
  --gi-accent: var(--gi-sub);
  --gi-wash: var(--gi-bg);
}
.geneid .gi-blocked {
  --gi-accent: var(--gi-red);
  --gi-wash: var(--gi-pink);
}
.geneid .gi-toolbar {
  margin: 17px 0 12px;
  color: var(--gi-sub);
  font-size: 12.5px;
}
.geneid .gi-find {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  width: min(300px, 72%);
  color: var(--gi-mute);
}
.geneid .gi-find input {
  height: 34px;
  width: 100%;
  font-size: 13px;
  outline: none;
  color: var(--gi-text);
}
.geneid .gi-find input::placeholder,
.geneid textarea::placeholder {
  color: var(--gi-mute);
  opacity: 1;
}
.geneid .gi-lines {
  display: block;
  list-style: none;
}
.geneid .gi-lines li {
  border-bottom: 1px solid var(--gi-line);
  display: block;
}
.geneid .gi-gridrow {
  display: grid;
  grid-template-columns: 34px minmax(0, 1.15fr) minmax(76px, 0.86fr) minmax(0, 1.25fr) minmax(0, 1.2fr) 18px;
  align-items: center;
  width: 100%;
  gap: 9px;
  text-align: left;
  min-height: 55px;
  border-radius: 0;
  padding: 9px 10px;
  font-size: 13.5px;
  font-weight: 460;
}
.geneid .gi-gridrow > span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.geneid .gi-columns {
  min-height: 35px;
  border-radius: 7px;
  padding-block: 7px;
  color: var(--gi-sub);
  font-size: 12px;
  font-weight: 570;
  background: var(--gi-bg);
}
.geneid button.gi-gridrow:hover {
  background: var(--gi-faint);
}
.geneid .gi-active > button.gi-gridrow,
.geneid .gi-active > button.gi-gridrow:hover {
  background: color-mix(in srgb, var(--gi-soft) 70%, var(--gi-paper));
}
.geneid .gi-gridrow > svg,
.geneid .gi-number {
  color: var(--gi-mute);
}
.geneid .gi-inputvalue {
  color: #173f79;
  font-family: var(--gi-mono);
  font-size: 13.5px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.geneid .gi-match {
  display: flex;
  flex-direction: column;
  gap: 1px;
  line-height: 1.4;
}
.geneid .gi-match b {
  color: #1b4e98;
  font-size: 14px;
  font-weight: 680;
}
.geneid .gi-match small,
.geneid .gi-candidates {
  font-size: 11.5px;
  color: var(--gi-sub);
}
.geneid .gi-candidates {
  font-size: 13px;
  color: var(--gi-orange);
}
.geneid .gi-chip {
  display: inline-block;
  white-space: normal;
  background: var(--gi-wash);
  color: var(--gi-accent);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 570;
  line-height: 1.28;
}
.geneid .gi-detail {
  padding: 5px 13px 13px;
  background: color-mix(in srgb, var(--gi-soft) 70%, var(--gi-paper));
  overflow-wrap: anywhere;
}
.geneid .gi-notices {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 12px;
  font-size: 12.5px;
  color: var(--gi-sub);
  margin: 0 0 6px;
}
.geneid .gi-notices strong:only-child {
  display: none;
}
.geneid .gi-notices:has(strong:only-child) {
  margin: 0;
}
.geneid .gi-identity {
  background: var(--gi-paper);
  border-radius: 11px;
  border: 1px solid var(--gi-line);
  padding: 14px 15px 12px;
}
.geneid .gi-identity + .gi-identity {
  margin-top: 9px;
}
.geneid .gi-identity header {
  justify-content: start;
  flex-wrap: wrap;
  gap: 7px;
}
.geneid .gi-identity b {
  font-weight: 690;
}
.geneid .gi-identity header b {
  font-size: 18px;
  line-height: 1.3;
}
.geneid .gi-identity a {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  font-size: 12.5px;
}
.geneid .gi-identity header a {
  margin-left: auto;
}
.geneid .gi-species {
  padding: 2px 7px;
  color: var(--gi-main);
  background: var(--gi-soft);
}
.geneid .gi-name {
  font-size: 12.5px;
  color: var(--gi-sub);
  margin: 4px 0 11px;
}
.geneid .gi-identity dl {
  display: grid;
  grid-template-columns: 1.1fr 0.85fr 1.35fr 0.8fr;
  gap: 10px;
}
.geneid .gi-identity dt {
  font-size: 11.5px;
  color: var(--gi-mute);
  margin-bottom: 2px;
}
.geneid .gi-identity dd {
  font: 13px/1.4 var(--gi-mono);
}
.geneid .gi-homologs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 11px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--gi-line);
  font-size: 12px;
  color: var(--gi-sub);
}
.geneid .gi-homologs b {
  color: var(--gi-text);
  margin-right: 3px;
}
.geneid .gi-homologs em {
  font-style: normal;
}
.geneid .gi-pagination {
  justify-content: center;
  font-size: 13px;
  color: var(--gi-sub);
  margin-top: 8px;
}
.geneid .gi-footer-text {
  font-size: 12px;
  color: var(--gi-sub);
}
.geneid .gi-end {
  font-size: 12px;
  color: var(--gi-mute);
  margin: 18px 3px 0;
}
.geneid .gi-empty {
  display: grid;
  justify-items: center;
  align-content: center;
  text-align: center;
  min-height: 380px;
  color: var(--gi-sub);
  gap: 10px;
}
.geneid .gi-empty p {
  font-size: 13px;
  max-width: 290px;
}
.geneid .gi-empty h3 {
  font-size: 17px;
  color: var(--gi-text);
}
.geneid .gi-empty-icon {
  border-radius: 18px;
  padding: 17px;
  background: var(--gi-soft);
  color: var(--gi-main);
  margin-bottom: 5px;
}
.geneid .gi-spin {
  width: 30px;
  height: 30px;
  border-radius: 100%;
  border: 3px solid var(--gi-line);
  border-right-color: var(--gi-main);
  animation: geneid-spin 0.8s linear infinite;
}
@keyframes geneid-spin {
  to {
    transform: rotate(360deg);
  }
}
.geneid .gi-none {
  text-align: center;
  padding: 35px 5px;
  color: var(--gi-sub);
}
.geneid dialog {
  max-height: 85vh;
  color: var(--gi-text);
  padding: 0;
  background: var(--gi-paper);
  border: 1px solid var(--gi-line);
  border-radius: 18px;
  width: min(92vw, 590px);
}
.geneid dialog::backdrop {
  background: #102d4273;
}
.geneid .gi-help {
  padding: 20px 24px;
  line-height: 1.7;
}
.geneid .gi-help h3 {
  margin: 17px 0 6px;
}
.geneid .gi-help :is(p, ul) {
  font-size: 13.5px;
  color: var(--gi-sub);
  margin: 7px 0;
}
.geneid .gi-help ul {
  padding-left: 19px;
}
.geneid .gi-help small {
  color: var(--gi-mute);
}

.geneid .gi-safe {
  font-size: 12.5px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 590;
  color: var(--gi-main);
  margin-right: 7px;
}
.geneid .gi-viz {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: clamp(20px, 3.9cqw, 42px);
  margin-top: 17px;
  align-items: center;
  padding: 15px clamp(9px, 1.9cqw, 22px);
  border: 1px solid #dceafb;
  background: linear-gradient(105deg, #f7fbff, #f1f7ff);
  border-radius: 15px;
}
.geneid .gi-breakdown {
  display: flex;
  align-items: center;
  gap: clamp(7px, 1.4cqw, 17px);
  min-width: 0;
}
.geneid .gi-ring {
  flex: 0 0 clamp(98px, 17cqw, 148px);
  min-width: 0;
}
.geneid .gi-ring > svg {
  width: 100%;
  height: auto;
  overflow: visible;
}
.geneid .gi-ring circle {
  transition:
    stroke-width 0.16s ease,
    opacity 0.16s ease;
}
.geneid .gi-slices,
.geneid .gi-links {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}
.geneid :is(.gi-slices, .gi-links) button {
  display: grid;
  grid-template-columns: 9px 1fr auto 44px;
  gap: 8px;
  text-align: left;
  align-items: center;
  color: var(--gi-sub);
  min-height: 32px;
  padding: 4px 8px;
  font-size: 12.5px;
  border: 1px solid transparent;
  white-space: nowrap;
}
.geneid .gi-slices i {
  height: 9px;
  width: 9px;
  border-radius: 3px;
}
.geneid :is(.gi-slices, .gi-links) b {
  color: var(--gi-text);
  font-size: 14px;
  font-weight: 680;
  text-align: right;
}
.geneid .gi-slices small {
  font-size: 11.5px;
  text-align: right;
  color: var(--gi-mute);
}
.geneid .gi-links {
  border-left: 1px solid #d6e5f9;
  padding: 5px 0 5px clamp(12px, 2.4cqw, 30px);
}
.geneid .gi-links > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin: 0 8px 4px;
  flex-wrap: wrap;
}
.geneid .gi-links strong {
  font-size: 13px;
  line-height: 1.35;
}
.geneid .gi-links > div span {
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--gi-sub);
}
.geneid .gi-links button {
  grid-template-columns: 54px 1fr auto;
  gap: 9px;
}
.geneid .gi-links button > b {
  min-width: 20px;
}
.geneid .gi-links i {
  height: 8px;
  display: block;
  background: #deebfc;
  border-radius: 6px;
}
.geneid .gi-links i > i {
  transition: width 0.22s;
}
.geneid :is(.gi-slices, .gi-links) :is(button:enabled:hover, button.gi-over) {
  background: #fff;
  box-shadow: 0 2px 5px #2476e80c;
}
.geneid :is(.gi-slices, .gi-links) button[aria-pressed='true'] {
  background: #fff;
  border-color: #9fc4fb;
  color: var(--gi-main);
  box-shadow: 0 2px 7px #3376e61a;
}
.geneid
  :is(
    .gi-flags,
    .gi-switches,
    .gi-chart-save,
    .gi-filter-status,
    .gi-modes,
    .gi-map-control,
    .gi-graph-top,
    .gi-graph-top > div,
    .gi-profile header > div,
    .gi-jump
  ) {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}
.geneid .gi-flags {
  margin: 13px 0 0;
  justify-content: space-between;
}
.geneid .gi-switches button {
  border: 1px solid var(--gi-line);
  border-radius: 30px;
  font-size: 12px;
  min-height: 30px;
  padding: 5px 11px;
  color: var(--gi-sub);
}
.geneid .gi-switches button[aria-pressed='true'],
.geneid .gi-switches button:hover {
  background: #eaf3ff;
  border-color: #b8d5ff;
  color: var(--gi-main);
}
.geneid .gi-chart-save {
  gap: 3px;
}
.geneid .gi-chart-save button {
  color: var(--gi-sub);
  padding: 5px 7px;
  font-size: 12px;
  gap: 4px;
}
.geneid .gi-chart-save button:hover {
  background: var(--gi-soft);
  color: var(--gi-main);
}
.geneid .gi-chart-save small {
  color: var(--gi-red);
  font-size: 12px;
}
.geneid .gi-toolbar {
  border-top: 1px solid var(--gi-line);
  padding-top: 17px;
  margin: 17px 0 0;
  flex-wrap: wrap;
  scroll-margin-block: 18px;
}
.geneid .gi-modes {
  gap: 5px;
}
.geneid .gi-modes button {
  font-size: 13.5px;
  min-height: 36px;
  padding: 6px 11px;
  border-radius: 9px;
  font-weight: 560;
}
.geneid .gi-modes button:hover {
  color: var(--gi-main);
  background: var(--gi-faint);
}
.geneid .gi-modes button[aria-pressed='true'] {
  color: var(--gi-main);
  background: var(--gi-soft);
  font-weight: 670;
}
.geneid .gi-find {
  width: min(41%, 304px);
}
.geneid .gi-find input::-webkit-search-cancel-button {
  display: none;
}
.geneid .gi-find .gi-icon {
  width: 24px;
  height: 24px;
}
.geneid .gi-filter-status {
  margin: 10px 2px 9px;
  justify-content: space-between;
  color: var(--gi-mute);
  font-size: 12px;
  gap: 4px;
}
.geneid .gi-filter-status > .gi-link {
  font-size: 12px;
}
.geneid .gi-footer-text {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 15px 0 1px;
  line-height: 1.7;
}
.geneid .gi-notices {
  align-items: center;
}
.geneid .gi-notices .gi-link {
  font-size: 12px;
}
.geneid .gi-notices strong {
  font-size: 12px;
}
.geneid .gi-map-control {
  padding: 9px 10px;
  background: var(--gi-faint);
  border: 1px solid var(--gi-line);
  border-radius: 12px;
}
.geneid .gi-map-control :is(button, select, input) {
  height: 34px;
  border: 1px solid var(--gi-line);
  border-radius: 8px;
  background: white;
}
.geneid .gi-map-control select {
  flex: 1;
  max-width: 100%;
  padding: 0 10px;
  font-size: 13px;
  color: var(--gi-text);
  font-weight: 570;
  min-width: 128px;
}
.geneid .gi-map-control > span,
.geneid .gi-jump {
  color: var(--gi-sub);
  font-size: 12px;
  padding-inline: 5px;
}
.geneid .gi-jump input {
  width: 78px;
  padding-inline: 5px;
}
.geneid .gi-graph-top {
  margin: 12px 0 8px;
  justify-content: space-between;
  font-size: 12.5px;
  color: var(--gi-sub);
}
.geneid .gi-graph-top .gi-link {
  font-size: 12.5px;
}
.geneid .gi-map-scroll {
  width: 100%;
  max-height: 552px;
  overflow: auto;
  border-radius: 13px;
  border: 1px solid var(--gi-line);
  background: #f6faff;
}
.geneid .gi-map {
  width: 100%;
  height: auto;
}
.geneid .gi-map-scroll.gi-zoom svg {
  min-width: 860px;
  width: 135%;
}
.geneid .gi-map g[role='button'] rect {
  transition:
    fill 0.16s,
    stroke 0.15s;
}
.geneid .gi-map g[role='button']:hover rect:first-of-type,
.geneid .gi-map g[role='button']:focus-visible rect:first-of-type {
  stroke: #3676ed;
  stroke-width: 2;
  fill: #edf6ff;
}
.geneid .gi-map g[role='button']:focus-visible {
  outline: none;
}
.geneid .gi-profile {
  padding: 16px 17px;
  margin-top: 12px;
  border: 1px solid var(--gi-line);
  border-radius: 13px;
  overflow-wrap: anywhere;
}
.geneid .gi-profile header > div {
  width: 100%;
  gap: 6px 12px;
}
.geneid .gi-profile h3 {
  font-size: 19px;
  line-height: 1.4;
}
.geneid .gi-profile header small {
  background: var(--gi-soft);
  color: var(--gi-main);
  border-radius: 6px;
  padding: 3px 7px;
}
.geneid .gi-profile header a {
  margin-left: auto;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.geneid .gi-profile p {
  color: var(--gi-sub);
  font-size: 13px;
  margin: 5px 0 11px;
}
.geneid .gi-profile dl {
  display: grid;
  grid-template-columns: 0.9fr 1.3fr 0.95fr 1.15fr;
  gap: 10px;
  padding: 12px 0;
  border-block: 1px solid var(--gi-line);
}
.geneid .gi-profile dt {
  font-size: 12px;
  color: var(--gi-sub);
  margin-bottom: 3px;
}
.geneid .gi-profile dd {
  font: 13px/1.52 var(--gi-mono);
}
.geneid .gi-profile small {
  font-size: 12px;
  display: block;
  color: var(--gi-mute);
}
.geneid .gi-profile > small {
  padding-top: 11px;
}
.geneid .gi-no-map {
  padding: 22px 18px;
  display: flex;
  gap: 12px;
  color: var(--gi-sub);
  background: var(--gi-faint);
  border-radius: 10px;
  margin-top: 14px;
}
.geneid .gi-no-map p {
  font-size: 13px;
  margin-top: 4px;
}

@container gi (max-width:1040px) {
  .geneid main {
    padding: 17px;
  }
  .geneid .gi-layout {
    grid-template-columns: 255px minmax(0, 1fr);
    gap: 14px;
  }
  .geneid .gi-source {
    padding: 15px;
    gap: 14px;
  }
  .geneid .gi-results {
    padding: 15px;
  }
  .geneid .gi-heading {
    margin-bottom: 15px;
  }
}
@container gi (max-width:800px) {
  .geneid main {
    padding: 12px;
  }
  .geneid .gi-layout {
    grid-template-columns: 100%;
    gap: 14px;
  }
  .geneid .gi-aside {
    display: contents;
  }
  .geneid .gi-offline {
    order: 3;
    padding: 6px 8px;
  }
  .geneid .gi-end {
    flex-wrap: wrap;
    gap: 4px;
  }
  .geneid .gi-textbox textarea {
    height: 127px;
    min-height: 100px;
  }
  .geneid .gi-empty {
    min-height: 200px;
  }
  .geneid .gi-results {
    min-height: 0;
  }
}
@container gi (min-width:540px) and (max-width:800px) {
  .geneid .gi-source {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .geneid
    .gi-source
    > :where(
      header,
      .gi-toggle,
      .gi-textbox,
      .gi-primary,
      .gi-file,
      .gi-file-options,
      .gi-column-hint,
      .gi-paste-action,
      .gi-paste-detected,
      .gi-hint,
      .gi-error,
      .gi-notice,
      .gi-split
    ) {
    grid-column: 1/-1;
  }
}
@container gi (max-width:520px) {
  .geneid .gi-brand > span {
    display: none;
  }
  .geneid .gi-brand {
    gap: 7px;
  }
  .geneid .gi-brand img {
    width: 34px;
    height: 34px;
  }
  .geneid h1 {
    font-size: 19px;
  }
  .geneid .gi-actions {
    gap: 5px;
  }
  .geneid .gi-actions button {
    padding: 6px;
    font-size: 12px;
    min-height: 32px;
  }
  .geneid .gi-actions button:first-child svg {
    display: none;
  }
  .geneid .gi-icon {
    width: 32px;
    height: 32px;
  }
  .geneid .gi-results,
  .geneid .gi-source {
    padding: 12px;
  }
  .geneid .gi-heading {
    flex-wrap: wrap;
  }
  .geneid .gi-results header {
    flex-wrap: wrap;
  }
  .geneid .gi-title {
    gap: 6px;
  }
  .geneid .gi-export {
    padding-inline: 9px;
  }
}
@container gi-results (max-width:640px) {
  .geneid .gi-gridrow {
    grid-template-columns: 28px minmax(0, 1.08fr) minmax(59px, 0.8fr) minmax(0, 1.18fr) minmax(0, 1fr) 15px;
    gap: 6px;
    padding-inline: 6px;
    font-size: 13px;
  }
  .geneid .gi-identity dl {
    grid-template-columns: 1fr 1fr;
  }
  .geneid .gi-match small {
    font-size: 11px;
  }
  .geneid .gi-chip {
    padding: 4px 5px;
    font-size: 11.5px;
  }
}
@container gi-results (max-width:470px) {
  .geneid .gi-detail {
    padding: 5px 6px 10px;
  }
  .geneid .gi-identity {
    padding: 10px;
  }
  .geneid .gi-identity dl {
    grid-template-columns: 1fr 1fr;
  }
  .geneid .gi-gridrow {
    grid-template-columns: minmax(0, 1fr) minmax(55px, 0.75fr) minmax(0, 1.2fr) 15px;
    padding-inline: 6px;
  }
  .geneid .gi-gridrow > :is(:first-child, :nth-child(5)) {
    display: none;
  }
  .geneid .gi-find {
    width: 68%;
    padding: 0 6px;
  }
  .geneid .gi-find input {
    font-size: 12px;
  }
  .geneid .gi-inputvalue {
    font-size: 12px;
  }
}
@container gi-results (max-width:310px) {
  .geneid .gi-gridrow {
    gap: 3px;
    padding-inline: 3px;
  }
  .geneid .gi-identity dl {
    grid-template-columns: 1fr;
  }
  .geneid .gi-identity header a {
    margin: 0;
  }
}

@container gi (max-width:615px) {
  .geneid .gi-safe {
    display: none;
  }
}
@container gi-results (max-width:640px) {
  .geneid .gi-viz {
    grid-template-columns: 100%;
    gap: 13px;
    padding: 13px 16px;
  }
  .geneid .gi-ring {
    flex-basis: clamp(100px, 28cqw, 135px);
  }
  .geneid .gi-breakdown {
    gap: clamp(4px, 3.6cqw, 32px);
    justify-content: space-around;
  }
  .geneid .gi-slices {
    max-width: 300px;
  }
  .geneid .gi-links {
    border-left: none;
    padding: 13px 0 0;
    border-top: 1px solid #dce9fc;
  }
  .geneid .gi-links button {
    min-height: 28px;
  }
  .geneid .gi-profile dl {
    grid-template-columns: 1fr 1fr;
  }
  .geneid .gi-switches button {
    padding: 5px 10px;
  }
  .geneid .gi-modes button {
    padding: 6px 8px;
  }
}
@container gi-results (max-width:460px) {
  .geneid .gi-find {
    width: 100%;
    padding-inline: 9px;
  }
  .geneid .gi-map-control {
    padding: 8px;
    gap: 5px;
  }
  .geneid .gi-map-control > span {
    margin-left: auto;
  }
  .geneid .gi-map-control > select {
    padding: 0 5px;
    font-size: 12px;
  }
  .geneid .gi-map-control > button {
    width: 30px;
  }
  .geneid .gi-profile {
    padding: 12px;
  }
  .geneid .gi-profile header a {
    margin: 0;
  }
  .geneid .gi-filter-status span:nth-child(2) {
    display: none;
  }
  .geneid .gi-map {
    min-width: 530px;
  }
  .geneid .gi-viz {
    padding: 11px 9px;
  }
  .geneid .gi-switches {
    gap: 4px;
  }
  .geneid .gi-switches button {
    font-size: 11.5px;
    padding: 5px 8px;
  }
  .geneid .gi-slices button {
    gap: 6px;
    padding: 4px 5px;
    font-size: 12px;
  }
  .geneid .gi-slices small {
    font-size: 11px;
  }
  .geneid .gi-slices b {
    font-size: 13px;
  }
  .geneid .gi-ring {
    flex: 0 1 125px;
  }
}
@container gi-results (max-width:325px) {
  .geneid .gi-slices button {
    gap: 4px;
    padding-inline: 3px;
    grid-template-columns: 8px 1fr auto 39px;
    min-height: 27px;
  }
  .geneid .gi-slices i {
    height: 7px;
    width: 7px;
  }
  .geneid .gi-slices small {
    font-size: 10.5px;
  }
  .geneid .gi-breakdown {
    gap: 2px;
  }
  .geneid .gi-switches button {
    padding: 4px 6px;
  }
  .geneid .gi-profile dl {
    grid-template-columns: 1fr;
  }
  .geneid .gi-links > div {
    margin-inline: 5px;
  }
  .geneid .gi-links > div span {
    font-size: 11px;
  }
  .geneid .gi-modes button {
    font-size: 12px;
  }
  .geneid .gi-modes {
    gap: 2px;
  }
}

.geneid .gi-map g[role='button']:focus {
  outline: 0;
}
.geneid .gi-map g[role='button']:focus-visible > rect:first-of-type {
  stroke: #1d54a9;
  stroke-dasharray: 5 3;
  stroke-width: 2.5;
}
.geneid .gi-narrow-map {
  display: none;
}
@container gi-results (max-width:510px) {
  .geneid .gi-map-scroll:not(.gi-zoom) {
    display: none;
  }
  .geneid .gi-narrow-map {
    display: flex;
    flex-direction: column;
    background: var(--gi-faint);
    border: 1px solid var(--gi-line);
    border-radius: 12px;
    padding: 14px 13px;
    font-size: 12px;
    color: var(--gi-sub);
    overflow-wrap: anywhere;
  }
  .geneid .gi-narrow-map strong {
    font-size: 16px;
    color: var(--gi-text);
  }
  .geneid .gi-narrow-map small {
    font-size: 11.5px;
  }
  .geneid .gi-branch,
  .geneid .gi-twigs {
    margin-left: 6px;
    padding: 10px 0 0 13px;
    border-left: 2px solid #c0d9fc;
    position: relative;
  }
  .geneid .gi-twigs {
    border-color: #dad4f8;
  }
  .geneid .gi-branch button {
    width: 100%;
    background: white;
    border: 1px solid #c9defe;
    flex-wrap: wrap;
    gap: 2px 9px;
    text-align: left;
    padding: 9px 11px;
    justify-content: space-between;
    margin-top: 5px;
    position: relative;
    min-width: 0;
  }
  .geneid .gi-branch button:before {
    content: '';
    position: absolute;
    width: 15px;
    height: 2px;
    top: 50%;
    left: -15px;
    background: #c0d9fc;
  }
  .geneid .gi-twigs button:before {
    background: #dad4f8;
  }
  .geneid .gi-branch button[aria-pressed='true'] {
    background: var(--gi-soft);
    border-color: #79a9f5;
  }
  .geneid .gi-twigs button[aria-pressed='true'] {
    background: #f0efff;
    border-color: #a7a3f6;
  }
  .geneid .gi-branch b {
    color: #1f5399;
    font-size: 14px;
  }
  .geneid .gi-twigs b {
    color: #564fc0;
  }
  .geneid .gi-branch button small {
    width: 100%;
    font-weight: 450;
    padding-top: 3px;
  }
}
@media (min-height: 880px) {
  @container gi (min-width:801px) {
    .geneid .gi-aside:not(:has(.gi-error, .gi-notice)) {
      position: sticky;
      top: 16px;
    }
  }
}

.geneid .gi-save-all,
.geneid .gi-popover footer,
.geneid .gi-popover footer > a,
.geneid .gi-copy-options {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.geneid .gi-save-all {
  margin-left: auto;
}
.geneid .gi-file-options.gi-filled {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-top: -5px;
}
.geneid .gi-filled .gi-link {
  font-size: 12px;
  gap: 4px;
}
.geneid .gi-file.gi-file-loaded {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 4px 11px;
  min-height: 72px;
  padding: 11px 16px;
  text-align: left;
}
.geneid .gi-file-loaded svg {
  grid-row: span 2;
}
.geneid .gi-file-loaded b {
  align-self: end;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.geneid .gi-file-loaded span {
  align-self: start;
}
.geneid .gi-column-hint {
  font-size: 12px;
  line-height: 1.55;
  border-radius: 9px;
  padding: 10px 12px;
  background: var(--gi-gold);
  color: var(--gi-orange);
}

.geneid .gi-popover {
  width: min(640px, 93vw);
  margin: auto;
  box-shadow: 0 25px 80px #1a4d8642;
}
.geneid .gi-popover > section {
  padding: 16px clamp(12px, 2.4vw, 24px) 21px;
}
.geneid dialog.gi-popover > section > header {
  margin: 0 0 9px;
  justify-content: space-between;
  width: 100%;
}
.geneid dialog.gi-popover > section > footer > a {
  margin: 0;
}
.geneid .gi-popover p {
  font-size: 13px;
  color: var(--gi-sub);
  margin: 9px 0;
  line-height: 1.7;
}
.geneid .gi-popover footer {
  justify-content: space-between;
  color: var(--gi-sub);
  margin-top: 13px;
}
.geneid .gi-popover footer a {
  font-size: 13.5px;
  gap: 4px;
}
.geneid .gi-popover footer small {
  font-size: 12.5px;
}
.geneid .gi-badge {
  border: 1px solid var(--gi-line);
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 7px 20px #173f7d0a;
}
.geneid .gi-badge svg {
  width: 100%;
  height: auto;
}
.geneid .gi-popover .gi-chart-save button {
  font-size: 13px;
  padding: 7px 12px;
  background: #edf5ff;
  color: var(--gi-main);
}
.geneid .gi-popover .gi-chart-save button:hover {
  background: #d9eaff;
}
.geneid .gi-copy-options {
  margin-top: 14px;
  justify-content: space-between;
  align-items: end;
}
.geneid .gi-copy-options .gi-field {
  flex: 1;
  min-width: min(100%, 170px);
}
.geneid .gi-copy-options label:nth-child(2) {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  min-height: 40px;
  cursor: pointer;
}
.geneid .gi-copy-options input[type='checkbox'] {
  width: 16px;
  height: 16px;
  accent-color: var(--gi-main);
  appearance: auto;
  cursor: pointer;
}
.geneid .gi-paste-action {
  border: 1px solid #cddff8;
  background: linear-gradient(#f9fcff, #f0f7ff);
  color: var(--gi-main);
  font-size: 13px;
  padding: 10px 8px;
  width: 100%;
}
.geneid .gi-paste-action:hover {
  background: var(--gi-soft);
  border-color: #a4c5fa;
}
.geneid .gi-paste-detected {
  display: grid;
  gap: 8px;
  color: var(--gi-sub);
  font-size: 12.5px;
}
.geneid .gi-grid-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 13px;
}
.geneid .gi-grid-actions .gi-toggle {
  flex: 1 1 193px;
  min-width: 0;
  max-width: 100%;
}
.geneid .gi-grid-actions .gi-toggle button {
  font-size: 12.5px;
  white-space: nowrap;
}
.geneid .gi-grid-actions .gi-link {
  font-size: 12.5px;
}
.geneid .gi-popover textarea.gi-grid-text {
  display: block;
  min-height: 94px;
  height: min(24vh, 180px);
  white-space: pre;
  tab-size: 14;
  overflow: auto;
  resize: vertical;
}
.geneid .gi-grid-hint {
  display: flex;
  gap: 9px;
  align-items: flex-start;
  padding: 11px 13px;
  margin-top: 12px;
  color: var(--gi-blue);
  background: var(--gi-faint);
  border: 1px solid var(--gi-line);
  border-radius: 11px;
  font-size: 13px;
}
.geneid .gi-grid-hint svg {
  margin-top: 1px;
}
.geneid .gi-grid-hint span {
  min-width: 0;
}
.geneid .gi-grid-hint b {
  display: block;
  overflow-wrap: anywhere;
  color: var(--gi-text);
  margin-top: 4px;
}
.geneid .gi-grid-warning {
  color: var(--gi-orange);
  background: var(--gi-gold);
  border-color: transparent;
}
.geneid .gi-copy-count {
  color: var(--gi-sub);
  margin: 15px 0 8px;
  font-size: 13px;
}
.geneid .gi-popover textarea {
  background: var(--gi-faint);
  border: 1px solid var(--gi-line);
  border-radius: 11px;
  padding: 12px 14px;
  width: 100%;
  height: min(27vh, 190px);
  resize: vertical;
  font: 14px/1.55 var(--gi-mono);
}
.geneid .gi-copy {
  background: var(--gi-main);
  padding: 10px 16px;
  color: white;
  font-weight: 610;
  font-size: 13px;
}
.geneid .gi-copy:enabled:hover {
  background: var(--gi-hover);
}
.geneid .gi-results > header {
  flex-wrap: wrap;
}
@container gi-results (max-width:370px) {
  .geneid .gi-save-all {
    margin-left: 0;
    width: 100%;
    justify-content: space-between;
  }
}
@container gi (min-width:540px) and (max-width:800px) {
  .geneid .gi-source > .gi-removefile {
    grid-column: 1/-1;
    justify-self: end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .geneid * {
    transition: none !important;
    animation: none !important;
  }
}
`;var Bn=`TP53
ABC1
INS
MARCH1
1-Mar
P04637
TEST_X001`,ze={mode:"text",text:Bn,species:"human",namespace:"auto",demo:!0},ne={mode:"text",text:"",species:"auto",namespace:"auto",demo:!1},On=[["total","全部"],...[...ot,...rt].map(e=>[e.key,e.title]),["duplicate","重复输入"],["repeated","同基因重复"]],Pe=e=>e.toLocaleString("en-US"),Le=20,ci={run:"核对中",inspect:"读取表头",template:"生成模板",export:"导出中"};function Gn(e,t){let n=URL.createObjectURL(new Blob([e],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),i=document.createElement("a");i.download="GeneID-"+(t==="template"?"Template-":"")+new Date().toISOString().replace(/\D/g,"").slice(0,17)+".xlsx",i.href=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}function pt(e){return e.meta?e.pasted?.headerless&&!e.idColumn?"首行是数据。请按列位置选择编号列，混合物种还需选择物种列。":e.idColumn?!e.speciesColumn&&e.meta.speciesColumns.length?"存在多个可能的物种列，请选一个。":e.idColumn===e.speciesColumn?"编号列和物种列不能相同，请更换其中一列。":[e.idColumn,e.speciesColumn].some(t=>t&&e.meta.headers.filter(n=>n.trim()===t.trim()).length>1)?"所选列有重名，请先将列名改为唯一。":"":e.meta.idColumns.length>1?"找到多个可能的编号列，请选一个。":"未识别到标准编号列，请手动选列。":""}function Xn({job:e,selectFile:t,inspect:n,edit:i,clear:o,openPaste:r,busy:d}){let l=(0,s.useRef)(null),[g,p]=(0,s.useState)(!1),h=e.meta,m=h?.headers?.filter(f=>f.trim())||[];return s.default.createElement(s.default.Fragment,null,s.default.createElement("input",{hidden:!0,type:"file",ref:l,"aria-label":"选择本机表格",accept:".csv,.tsv,.xlsx",onChange:f=>{let w=f.target.files?.[0];f.target.value="",w&&t(w)}}),s.default.createElement("button",{className:"gi-file"+(e.file?" gi-file-loaded":"")+(g?" gi-drag":""),onClick:()=>l.current.click(),onDragOver:f=>{f.preventDefault(),p(!0)},onDragLeave:()=>p(!1),onDrop:f=>{f.preventDefault(),f.stopPropagation(),p(!1),f.dataTransfer.files.length&&t(f.dataTransfer.files[0])}},s.default.createElement(b,{n:e.file?"table":"upload",size:26}),s.default.createElement("b",null,e.file?.name||"选择或拖入表格"),s.default.createElement("span",null,e.file?"点击更换 · "+Pe(Math.ceil(e.file.size/1024))+" KB":"XLSX、CSV、TSV · 最大 12 MiB")),s.default.createElement("div",{className:"gi-file-options"+(e.file?" gi-filled":"")},s.default.createElement("button",{className:e.file?"gi-link":"gi-paste-action",onClick:()=>r(e.pasted||{text:""})},s.default.createElement(b,{n:e.pasted?"text":"copy"}),e.pasted?"编辑粘贴的表格":"从 Excel 粘贴多列"),e.file&&s.default.createElement("button",{className:"gi-link","aria-label":"移除所选表格",onClick:o},s.default.createElement(b,{n:"close",size:14}),"移除")),e.file&&!h&&!d&&s.default.createElement("button",{className:"gi-link",onClick:()=>n(e.file,e.sheet,e.pasted)},"重新读取列信息"),h&&s.default.createElement(s.default.Fragment,null,h.format==="xlsx"&&s.default.createElement("label",{className:"gi-field"},"工作表",s.default.createElement("select",{value:h.sheet,onChange:f=>n(e.file,f.target.value)},h.visibleSheets.map(f=>s.default.createElement("option",{key:f},f)))),!!h.hiddenSheets&&s.default.createElement("p",{className:"gi-hint"},"已跳过 ",h.hiddenSheets," 张隐藏表。"),s.default.createElement("label",{className:"gi-field"},"编号列",s.default.createElement("select",{value:e.idColumn||"",onChange:f=>i({idColumn:f.target.value})},s.default.createElement("option",{value:""},"请选择编号列"),m.map((f,w)=>s.default.createElement("option",{key:w,value:f},f)))),s.default.createElement("label",{className:"gi-field"},"物种列",s.default.createElement("select",{value:e.speciesColumn||"",onChange:f=>i({speciesColumn:f.target.value})},!h.speciesColumns.length&&s.default.createElement("option",{value:""},"无物种列"),h.speciesColumns.length>1&&s.default.createElement("option",{value:""},"请选择物种列"),m.map((f,w)=>s.default.createElement("option",{key:w,value:f},f)))),pt(e)?s.default.createElement("div",{role:"status",className:"gi-column-hint"},pt(e)):e.pasted?.headerless&&s.default.createElement("small",{className:"gi-hint"},"首行是数据 · 从第 1 行开始核对"),h.truncated&&s.default.createElement("small",null,"表头或工作表较多，请核实已选列和表名。")),!e.file&&s.default.createElement("p",{className:"gi-hint"},"文件首行放列名，例如“基因编号”和“物种”。粘贴区域可选无表头模式。表格仅在当前面板处理。"))}function Un({data:e,job:t,busy:n,exportAll:i,showSample:o}){let[r,d]=(0,s.useState)("total"),[l,g]=(0,s.useState)(""),[p,h]=(0,s.useState)(0),[m,f]=(0,s.useState)(null),[w,y]=(0,s.useState)(!1),M=(0,s.useRef)(null),v=(0,s.useRef)(null),k=(0,s.useMemo)(()=>e?.rows.filter(E=>Kt(E,r)&&Yt(E,l))||[],[r,l,e]),F=Math.max(1,Math.ceil(k.length/Le)),H=k.slice(p*Le,(p+1)*Le);function J(E,A=l){d(E),g(A),h(0),f(null)}function W(E){f((E||k.find(A=>A.row===m)||k.find(A=>at(A)==="multi")||k.find(A=>A.candidates.length)||k[0])?.row),y(!0),E&&M.current?.scrollIntoView({block:"nearest"})}function U(){let E=m==null&&k.length?0:k.findIndex(A=>A.row===m);E>=0&&(f(k[E].row),h(Math.floor(E/Le))),y(!1),E>=0&&requestAnimationFrame(()=>M.current?.parentElement?.querySelector(".gi-active>button")?.scrollIntoView({block:"nearest"}))}let R=On.find(E=>E[0]===r)?.[1]||"全部";return s.default.createElement("section",{className:"gi-card gi-results"},s.default.createElement("header",null,s.default.createElement("div",{className:"gi-title"},s.default.createElement("h2",null,"核对结果"),t.demo&&s.default.createElement("span",{className:"gi-demo"},"示例数据")),s.default.createElement("div",{className:"gi-save-all"},e&&s.default.createElement(Rt,{rows:k}),s.default.createElement("button",{className:"gi-export",disabled:!e||!!n,title:"导出全部行和各候选的来源与依据",onClick:i},s.default.createElement(b,{n:"download"}),n==="export"?"正在导出":"导出 Excel"))),e?s.default.createElement(s.default.Fragment,null,s.default.createElement(li,{data:e,filter:r,select:J}),s.default.createElement("div",{ref:M,className:"gi-toolbar"},s.default.createElement("div",{className:"gi-modes",role:"group","aria-label":"切换结果视图"},s.default.createElement("button",{"aria-pressed":!w,onClick:()=>w&&U()},s.default.createElement(b,{n:"list"}),"逐行结果"),s.default.createElement("button",{"aria-pressed":w,onClick:()=>!w&&W()},s.default.createElement(b,{n:"graph"}),"人鼠关系图")),s.default.createElement("div",{className:"gi-find"},s.default.createElement(b,{n:"search"}),s.default.createElement("input",{"aria-label":"筛选结果",ref:v,type:"search",placeholder:"搜索编号、符号或同源基因",value:l,onChange:E=>J(r,E.target.value)}),l&&s.default.createElement("button",{className:"gi-icon","aria-label":"清空搜索",onClick:()=>{J(r,""),v.current?.focus()}},s.default.createElement(b,{n:"close"})))),s.default.createElement("div",{className:"gi-filter-status"},s.default.createElement("span",{role:"status"},R," · 显示 ",Pe(k.length)," 行"),r!=="total"||l?s.default.createElement("button",{className:"gi-link",onClick:()=>J("total","")},s.default.createElement(b,{n:"close",size:14}),"清除筛选"):s.default.createElement("span",null,w?"点选节点查看编号与证据":"点击图表筛选，展开行查看依据")),k.length?w?s.default.createElement(di,{items:k,selected:m,setSelected:f}):s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"gi-gridrow gi-columns"},s.default.createElement("span",null,"行"),s.default.createElement("span",null,"原始输入"),s.default.createElement("span",null,"判定"),s.default.createElement("span",null,"标准符号"),s.default.createElement("span",null,"同源候选"),s.default.createElement("span",null)),s.default.createElement("ul",{className:"gi-lines"},H.map(E=>s.default.createElement(ti,{key:E.row,row:E,active:m===E.row,toggle:()=>f(m===E.row?null:E.row),onMap:()=>W(E)}))),F>1&&s.default.createElement("div",{className:"gi-pagination"},s.default.createElement("button",{className:"gi-icon","aria-label":"上一页",disabled:!p,onClick:()=>{h(p-1),f(null),M.current?.scrollIntoView()}},s.default.createElement(b,{n:"left"})),s.default.createElement("span",null,p+1," / ",F),s.default.createElement("button",{className:"gi-icon","aria-label":"下一页",disabled:p+1===F,onClick:()=>{h(p+1),f(null),M.current?.scrollIntoView()}},s.default.createElement(b,{n:"right"})))):s.default.createElement("div",{className:"gi-none"},"没有符合筛选条件的行。"),s.default.createElement("div",{className:"gi-footer-text"},s.default.createElement(b,{n:"info",size:14}),"概览与 Excel 包含全部 ",Pe(e.rows.length)," 行，不受筛选影响。")):s.default.createElement("div",{className:"gi-empty",role:"status"},n?s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"gi-spin"}),s.default.createElement("h3",null,ci[n]),s.default.createElement("p",null,"正在本机处理，请稍候。")):s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"gi-empty-icon"},s.default.createElement(b,{n:"search",size:28})),s.default.createElement("h3",null,"等待核对"),s.default.createElement("p",null,"输入编号后开始核对，或用示例查看歧义和同源关系。"),!t.text&&!t.file&&s.default.createElement("button",{className:"gi-link",onClick:o},"试用人类基因示例 ",s.default.createElement(b,{n:"arrow"})))))}function ui({load:e}){let[t,n]=(0,s.useState)(ze),[i,o]=(0,s.useState)(null),[r,d]=(0,s.useState)(""),[l,g]=(0,s.useState)(""),[p,h]=(0,s.useState)(!1),[m,f]=(0,s.useState)(""),[w,y]=(0,s.useState)(null),M=(0,s.useMemo)(()=>t.mode==="text"&&ii(t.text),[t.text,t.mode]),v=(0,s.useRef)(),k=(0,s.useRef)(0),F=(0,s.useRef)({file:{...ne,mode:"file"},text:ne}),H=(0,s.useRef)(null),J=t.text?t.text.trimEnd().split(/\r\n|\r|\n/).length:0;function W(){let x=v.current;v.current=null,x?.worker?.terminate(),d("")}function U(x){W(),o(null),g(""),f(""),n(x)}function R(x){if(x.text?.length>4*1024*1024){g("粘贴内容超过 4,194,304 个字符，未替换原有输入。请拆分后再试。");return}U({...t,...x,demo:t.demo&&!Object.hasOwn(x,"text")&&!x.file})}function E(x){if(x===t.mode)return;F.current[t.mode]=t;let C=F.current[x];U(C),C.file&&!C.meta&&A("inspect",C),C.demo&&A("run",C)}async function A(x,C=t){W(),g(""),f(""),d(x),(x==="run"||x==="inspect")&&o(null);let L={};v.current=L;function se(j){v.current===L&&(W(),g(j))}try{let j={species:C.species,headerless:C.pasted?.headerless===!0,namespace:C.namespace,format:C.format,sheet:C.sheet,idColumn:C.idColumn,speciesColumn:C.speciesColumn},fe={mode:x,options:j};if(x==="run"||x==="inspect")if(C.mode==="file"){if(!C.file)throw Error("请先选择本机表格。");fe.source={name:C.file.name,pastedTable:!!C.pasted,bytes:new Uint8Array(await C.file.arrayBuffer())}}else fe.source={text:C.text,name:"粘贴的编号列表"};if(x==="run"){if(C.mode==="text"&&J>1e4&&C===t)throw Error("每次最多核对 10,000 行，请拆分后再试。");fe.index=await e()}if(x==="export"&&(fe.result=i),v.current!==L)return;let ht=URL.createObjectURL(new Blob([`(()=>{var xs=Object.create;var We=Object.defineProperty;var ws=Object.getOwnPropertyDescriptor;var Cs=Object.getOwnPropertyNames;var ys=Object.getPrototypeOf,Fs=Object.prototype.hasOwnProperty;var Wt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var As=(e,t,i,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Cs(t))!Fs.call(e,n)&&n!==i&&We(e,n,{get:()=>t[n],enumerable:!(s=ws(t,n))||s.enumerable});return e};var Es=(e,t,i)=>(i=e!=null?xs(ys(e)):{},As(t||!e||!e.__esModule?We(i,"default",{value:e,enumerable:!0}):i,e));var di=Wt(R=>{"use strict";/**
 * Character classes and associated utilities for the 5th edition of XML 1.0.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(R,"__esModule",{value:!0});R.CHAR=\`	
\\r -퟿-�𐀀-􏿿\`;R.S=\` 	\\r
\`;R.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";R.NAME_CHAR="-"+R.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";R.CHAR_RE=new RegExp("^["+R.CHAR+"]$","u");R.S_RE=new RegExp("^["+R.S+"]+$","u");R.NAME_START_CHAR_RE=new RegExp("^["+R.NAME_START_CHAR+"]$","u");R.NAME_CHAR_RE=new RegExp("^["+R.NAME_CHAR+"]$","u");R.NAME_RE=new RegExp("^["+R.NAME_START_CHAR+"]["+R.NAME_CHAR+"]*$","u");R.NMTOKEN_RE=new RegExp("^["+R.NAME_CHAR+"]+$","u");var ye=9,Fe=10,Ae=13,Ee=32;R.S_LIST=[Ee,Fe,Ae,ye];function nn(e){return e>=Ee&&e<=55295||e===Fe||e===Ae||e===ye||e>=57344&&e<=65533||e>=65536&&e<=1114111}R.isChar=nn;function rn(e){return e===Ee||e===Fe||e===Ae||e===ye}R.isS=rn;function pi(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}R.isNameStartChar=pi;function an(e){return pi(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}R.isNameChar=an});var Ci=Wt(T=>{"use strict";/**
 * Character classes and associated utilities for the 2nd edition of XML 1.1.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(T,"__esModule",{value:!0});T.CHAR="-퟿-�𐀀-􏿿";T.RESTRICTED_CHAR="-\\b\\v\\f---";T.S=\` 	\\r
\`;T.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";T.NAME_CHAR="-"+T.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";T.CHAR_RE=new RegExp("^["+T.CHAR+"]$","u");T.RESTRICTED_CHAR_RE=new RegExp("^["+T.RESTRICTED_CHAR+"]$","u");T.S_RE=new RegExp("^["+T.S+"]+$","u");T.NAME_START_CHAR_RE=new RegExp("^["+T.NAME_START_CHAR+"]$","u");T.NAME_CHAR_RE=new RegExp("^["+T.NAME_CHAR+"]$","u");T.NAME_RE=new RegExp("^["+T.NAME_START_CHAR+"]["+T.NAME_CHAR+"]*$","u");T.NMTOKEN_RE=new RegExp("^["+T.NAME_CHAR+"]+$","u");var mi=9,gi=10,vi=13,xi=32;T.S_LIST=[xi,gi,vi,mi];function on(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}T.isChar=on;function ln(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159}T.isRestrictedChar=ln;function hn(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}T.isCharAndNotRestricted=hn;function un(e){return e===xi||e===gi||e===vi||e===mi}T.isS=un;function wi(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}T.isNameStartChar=wi;function fn(e){return wi(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}T.isNameChar=fn});var Fi=Wt(V=>{"use strict";/**
 * Character class utilities for XML NS 1.0 edition 3.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(V,"__esModule",{value:!0});V.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";V.NC_NAME_CHAR="-"+V.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";V.NC_NAME_START_CHAR_RE=new RegExp("^["+V.NC_NAME_START_CHAR+"]$","u");V.NC_NAME_CHAR_RE=new RegExp("^["+V.NC_NAME_CHAR+"]$","u");V.NC_NAME_RE=new RegExp("^["+V.NC_NAME_START_CHAR+"]["+V.NC_NAME_CHAR+"]*$","u");function yi(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}V.isNCNameStartChar=yi;function cn(e){return yi(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}V.isNCNameChar=cn});var $i=Wt(At=>{"use strict";Object.defineProperty(At,"__esModule",{value:!0});At.SaxesParser=At.EVENTS=void 0;var Et=di(),pn=Ci(),Oe=Fi(),W=Et.isS,dn=Et.isChar,zt=Et.isNameStartChar,Ai=Et.isNameChar,Pi=Et.S_LIST,mn=Et.NAME_RE,gn=pn.isChar,vn=Oe.isNCNameStartChar,xn=Oe.isNCNameChar,wn=Oe.NC_NAME_RE,re="http://www.w3.org/XML/1998/namespace",Ft="http://www.w3.org/2000/xmlns/",Cn={__proto__:null,xml:re,xmlns:Ft},yn={__proto__:null,amp:"&",gt:">",lt:"<",quot:'"',apos:"'"},I=-1,at=-2,Ei=0,Fn=1,De=2,An=3,wt=4,En=5,Dn=6,Sn=7,Se=8,bn=9,Tn=10,Nn=11,Mn=12,q=13,te=14,be=15,Rn=16,Te=17,_n=18,In=19,Ne=20,kn=21,Ln=22,zn=23,Di=24,Me=25,ee=26,Si=27,Pn=28,On=29,bi=30,Bn=31,Hn=32,dt=33,Gn=34,Re=35,Pt=36,_e=37,$n=38,Ti=39,Ni=40,Xn=41,Mi=42,Un=43,qn=44,Ie=9,it=10,ke=13,Ri=32,_i=33,Oi=34,Ot=38,Bi=39,ie=45,se=47,jn=59,ct=60,Ct=61,$=62,U=63,Hi=91,yt=93,Ii=133,ki=8232,ne=e=>e===Oi||e===Bi,Gi=[Oi,Bi],Vn=[...Gi,Hi,$],Wn=[...Gi,ct,yt],Zn=[Ct,U,...Pi],Kn=[...Pi,$,Ot,ct];function ze(e,t,i){switch(t){case"xml":i!==re&&e.fail(\`xml prefix must be bound to \${re}.\`);break;case"xmlns":i!==Ft&&e.fail(\`xmlns prefix must be bound to \${Ft}.\`);break;default:}switch(i){case Ft:e.fail(t===""?\`the default namespace may not be set to \${i}.\`:\`may not assign a prefix (even "xmlns") to the URI \${Ft}.\`);break;case re:switch(t){case"xml":break;case"":e.fail(\`the default namespace may not be set to \${i}.\`);break;default:e.fail("may not assign the xml namespace to another prefix.")}break;default:}}function Qn(e,t){for(let i of Object.keys(t))ze(e,i,t[i])}var Yn=e=>wn.test(e),Jn=e=>mn.test(e),mt=0,Li=1,Le=2;At.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var zi={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},Pe=class{constructor(t){this.opt=t??{},this.fragmentOpt=!!this.opt.fragment;let i=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,i){this.nameStartCheck=vn,this.nameCheck=xn,this.isName=Yn,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},Cn);let s=this.opt.additionalNamespaces;s!=null&&(Qn(this,s),Object.assign(this.ns,s))}else this.nameStartCheck=zt,this.nameCheck=Ai,this.isName=Jn,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var t;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=mt,this.attribList=[];let{fragmentOpt:i}=this;this.state=i?q:Ei,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=i,this.xmlDeclPossible=!i,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:s}=this.opt;if(s===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");s="1.0"}this.setXMLVersion(s),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(yn),(t=this.readyHandler)===null||t===void 0||t.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(t,i){this[zi[t]]=i}off(t){this[zi[t]]=void 0}makeError(t){var i;let s=(i=this.fileName)!==null&&i!==void 0?i:"";return this.trackPosition&&(s.length>0&&(s+=":"),s+=\`\${this.line}:\${this.column}\`),s.length>0&&(s+=": "),new Error(s+t)}fail(t){let i=this.makeError(t),s=this.errorHandler;if(s===void 0)throw i;return s(i),this}write(t){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let i=!1;t===null?(i=!0,t=""):typeof t=="object"&&(t=t.toString()),this.carriedFromPrevious!==void 0&&(t=\`\${this.carriedFromPrevious}\${t}\`,this.carriedFromPrevious=void 0);let s=t.length,n=t.charCodeAt(s-1);!i&&(n===ke||n>=55296&&n<=56319)&&(this.carriedFromPrevious=t[s-1],s--,t=t.slice(0,s));let{stateTable:r}=this;for(this.chunk=t,this.i=0;this.i<s;)r[this.state].call(this);return this.chunkPosition+=s,i?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:t,i}=this;if(this.prevI=i,this.i=i+1,i>=t.length)return I;let s=t.charCodeAt(i);if(this.column++,s<55296){if(s>=Ri||s===Ie)return s;switch(s){case it:return this.line++,this.column=0,this.positionAtNewLine=this.position,it;case ke:return t.charCodeAt(i+1)===it&&(this.i=i+2),this.line++,this.column=0,this.positionAtNewLine=this.position,at;default:return this.fail("disallowed character."),s}}if(s>56319)return s>=57344&&s<=65533||this.fail("disallowed character."),s;let n=65536+(s-55296)*1024+(t.charCodeAt(i+1)-56320);return this.i=i+2,n>1114111&&this.fail("disallowed character."),n}getCode11(){let{chunk:t,i}=this;if(this.prevI=i,this.i=i+1,i>=t.length)return I;let s=t.charCodeAt(i);if(this.column++,s<55296){if(s>31&&s<127||s>159&&s!==ki||s===Ie)return s;switch(s){case it:return this.line++,this.column=0,this.positionAtNewLine=this.position,it;case ke:{let r=t.charCodeAt(i+1);(r===it||r===Ii)&&(this.i=i+2)}case Ii:case ki:return this.line++,this.column=0,this.positionAtNewLine=this.position,at;default:return this.fail("disallowed character."),s}}if(s>56319)return s>=57344&&s<=65533||this.fail("disallowed character."),s;let n=65536+(s-55296)*1024+(t.charCodeAt(i+1)-56320);return this.i=i+2,n>1114111&&this.fail("disallowed character."),n}getCodeNorm(){let t=this.getCode();return t===at?it:t}unget(){this.i=this.prevI,this.column--}captureTo(t){let{i}=this,{chunk:s}=this;for(;;){let n=this.getCode(),r=n===at,a=r?it:n;if(a===I||t.includes(a))return this.text+=s.slice(i,this.prevI),a;r&&(this.text+=\`\${s.slice(i,this.prevI)}
\`,i=this.i)}}captureToChar(t){let{i}=this,{chunk:s}=this;for(;;){let n=this.getCode();switch(n){case at:this.text+=\`\${s.slice(i,this.prevI)}
\`,i=this.i,n=it;break;case I:return this.text+=s.slice(i),!1;default:}if(n===t)return this.text+=s.slice(i,this.prevI),!0}}captureNameChars(){let{chunk:t,i}=this;for(;;){let s=this.getCode();if(s===I)return this.name+=t.slice(i),I;if(!Ai(s))return this.name+=t.slice(i,this.prevI),s===at?it:s}}skipSpaces(){for(;;){let t=this.getCodeNorm();if(t===I||!W(t))return t}}setXMLVersion(t){this.currentXMLVersion=t,t==="1.0"?(this.isChar=dn,this.getCode=this.getCode10):(this.isChar=gn,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=Fn}sBeginWhitespace(){let t=this.i,i=this.skipSpaces();switch(this.prevI!==t&&(this.xmlDeclPossible=!1),i){case ct:if(this.state=be,this.text.length!==0)throw new Error("no-empty text at start");break;case I:break;default:this.unget(),this.state=q,this.xmlDeclPossible=!1}}sDoctype(){var t;let i=this.captureTo(Vn);switch(i){case $:{(t=this.doctypeHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=q,this.doctype=!0;break}case I:break;default:this.text+=String.fromCodePoint(i),i===Hi?this.state=wt:ne(i)&&(this.state=An,this.q=i)}}sDoctypeQuote(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.q=null,this.state=De)}sDTD(){let t=this.captureTo(Wn);t!==I&&(this.text+=String.fromCodePoint(t),t===yt?this.state=De:t===ct?this.state=Dn:ne(t)&&(this.state=En,this.q=t))}sDTDQuoted(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.state=wt,this.q=null)}sDTDOpenWaka(){let t=this.getCodeNorm();switch(this.text+=String.fromCodePoint(t),t){case _i:this.state=Sn,this.openWakaBang="";break;case U:this.state=Nn;break;default:this.state=wt}}sDTDOpenWakaBang(){let t=String.fromCodePoint(this.getCodeNorm()),i=this.openWakaBang+=t;this.text+=t,i!=="-"&&(this.state=i==="--"?Se:wt,this.openWakaBang="")}sDTDComment(){this.captureToChar(ie)&&(this.text+="-",this.state=bn)}sDTDCommentEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),this.state=t===ie?Tn:Se}sDTDCommentEnded(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===$?this.state=wt:(this.fail("malformed comment."),this.state=Se)}sDTDPI(){this.captureToChar(U)&&(this.text+="?",this.state=Mn)}sDTDPIEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===$&&(this.state=wt)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:t}=this,{chunk:i}=this;t:for(;;)switch(this.getCode()){case at:this.entity+=\`\${i.slice(t,this.prevI)}
\`,t=this.i;break;case jn:{let{entityReturnState:s}=this,n=this.entity+i.slice(t,this.prevI);this.state=s;let r;n===""?(this.fail("empty entity name."),r="&;"):(r=this.parseEntity(n),this.entity=""),(s!==q||this.textHandler!==void 0)&&(this.text+=r);break t}case I:this.entity+=i.slice(t);break t;default:}}sOpenWaka(){let t=this.getCode();if(zt(t))this.state=Gn,this.unget(),this.xmlDeclPossible=!1;else switch(t){case se:this.state=Un,this.xmlDeclPossible=!1;break;case _i:this.state=Rn,this.openWakaBang="",this.xmlDeclPossible=!1;break;case U:this.state=zn;break;default:this.fail("disallowed character in tag name"),this.state=q,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=Ne,this.openWakaBang="";break;case"--":this.state=Te,this.openWakaBang="";break;case"DOCTYPE":this.state=De,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(ie)&&(this.state=_n)}sCommentEnding(){var t;let i=this.getCodeNorm();i===ie?(this.state=In,(t=this.commentHandler)===null||t===void 0||t.call(this,this.text),this.text=""):(this.text+=\`-\${String.fromCodePoint(i)}\`,this.state=Te)}sCommentEnded(){let t=this.getCodeNorm();t!==$?(this.fail("malformed comment."),this.text+=\`--\${String.fromCodePoint(t)}\`,this.state=Te):this.state=q}sCData(){this.captureToChar(yt)&&(this.state=kn)}sCDataEnding(){let t=this.getCodeNorm();t===yt?this.state=Ln:(this.text+=\`]\${String.fromCodePoint(t)}\`,this.state=Ne)}sCDataEnding2(){var t;let i=this.getCodeNorm();switch(i){case $:{(t=this.cdataHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=q;break}case yt:this.text+="]";break;default:this.text+=\`]]\${String.fromCodePoint(i)}\`,this.state=Ne}}sPIFirstChar(){let t=this.getCodeNorm();this.nameStartCheck(t)?(this.piTarget+=String.fromCodePoint(t),this.state=Di):t===U||W(t)?(this.fail("processing instruction without a target."),this.state=t===U?ee:Me):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(t),this.state=Di)}sPIRest(){let{chunk:t,i}=this;for(;;){let s=this.getCodeNorm();if(s===I){this.piTarget+=t.slice(i);return}if(!this.nameCheck(s)){this.piTarget+=t.slice(i,this.prevI);let n=s===U;n||W(s)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=n?dt:Si):this.state=n?ee:Me:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(s));break}}}sPIBody(){if(this.text.length===0){let t=this.getCodeNorm();t===U?this.state=ee:W(t)||(this.text=String.fromCodePoint(t))}else this.captureToChar(U)&&(this.state=ee)}sPIEnding(){var t;let i=this.getCodeNorm();if(i===$){let{piTarget:s}=this;s.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(t=this.piHandler)===null||t===void 0||t.call(this,{target:s,body:this.text}),this.piTarget=this.text="",this.state=q}else i===U?this.text+="?":(this.text+=\`?\${String.fromCodePoint(i)}\`,this.state=Me);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let t=this.skipSpaces();if(t===U){this.state=dt;return}t!==I&&(this.state=Pn,this.name=String.fromCodePoint(t))}sXMLDeclName(){let t=this.captureTo(Zn);if(t===U){this.state=dt,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(W(t)||t===Ct){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(\`expected the name \${this.xmlDeclExpects[0]}.\`);break;default:this.fail(\`expected one of \${this.xmlDeclExpects.join(", ")}\`)}this.state=t===Ct?bi:On}}sXMLDeclEq(){let t=this.getCodeNorm();if(t===U){this.state=dt,this.fail("XML declaration is incomplete.");return}W(t)||(t!==Ct&&this.fail("value required."),this.state=bi)}sXMLDeclValueStart(){let t=this.getCodeNorm();if(t===U){this.state=dt,this.fail("XML declaration is incomplete.");return}W(t)||(ne(t)?this.q=t:(this.fail("value must be quoted."),this.q=Ri),this.state=Bn)}sXMLDeclValue(){let t=this.captureTo([this.q,U]);if(t===U){this.state=dt,this.text="",this.fail("XML declaration is incomplete.");return}if(t===I)return;let i=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let s=i;this.xmlDecl.version=s,/^1\\.[0-9]+$/.test(s)?this.opt.forceXMLVersion||this.setXMLVersion(s):this.fail("version number must match /^1\\\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(i)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=i;break;case"standalone":i!=="yes"&&i!=="no"&&this.fail('standalone value must match "yes" or "no".'),this.xmlDeclExpects=[],this.xmlDecl.standalone=i;break;default:}this.name="",this.state=Hn}sXMLDeclSeparator(){let t=this.getCodeNorm();if(t===U){this.state=dt;return}W(t)||(this.fail("whitespace required."),this.unget()),this.state=Si}sXMLDeclEnding(){var t;this.getCodeNorm()===$?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(t=this.xmldeclHandler)===null||t===void 0||t.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=q):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var t;let i=this.captureNameChars();if(i===I)return;let s=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=s.ns=Object.create(null)),(t=this.openTagStartHandler)===null||t===void 0||t.call(this,s),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),i){case $:this.openTag();break;case se:this.state=Re;break;default:W(i)||this.fail("disallowed character in tag name."),this.state=Pt}}sOpenTagSlash(){this.getCode()===$?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=Pt)}sAttrib(){let t=this.skipSpaces();t!==I&&(zt(t)?(this.unget(),this.state=_e):t===$?this.openTag():t===se?this.state=Re:this.fail("disallowed character in attribute name."))}sAttribName(){let t=this.captureNameChars();t===Ct?this.state=Ti:W(t)?this.state=$n:t===$?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):t!==I&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let t=this.skipSpaces();switch(t){case I:return;case Ct:this.state=Ti;break;default:this.fail("attribute without value."),this.text="",this.name="",t===$?this.openTag():zt(t)?(this.unget(),this.state=_e):(this.fail("disallowed character in attribute name."),this.state=Pt)}}sAttribValue(){let t=this.getCodeNorm();ne(t)?(this.q=t,this.state=Ni):W(t)||(this.fail("unquoted attribute value."),this.state=Mi,this.unget())}sAttribValueQuoted(){let{q:t,chunk:i}=this,{i:s}=this;for(;;)switch(this.getCode()){case t:this.pushAttrib(this.name,this.text+i.slice(s,this.prevI)),this.name=this.text="",this.q=null,this.state=Xn;return;case Ot:this.text+=i.slice(s,this.prevI),this.state=te,this.entityReturnState=Ni;return;case it:case at:case Ie:this.text+=\`\${i.slice(s,this.prevI)} \`,s=this.i;break;case ct:this.text+=i.slice(s,this.prevI),this.fail("disallowed character.");return;case I:this.text+=i.slice(s);return;default:}}sAttribValueClosed(){let t=this.getCodeNorm();W(t)?this.state=Pt:t===$?this.openTag():t===se?this.state=Re:zt(t)?(this.fail("no whitespace between attributes."),this.unget(),this.state=_e):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let t=this.captureTo(Kn);switch(t){case Ot:this.state=te,this.entityReturnState=Mi;break;case ct:this.fail("disallowed character.");break;case I:break;default:this.text.includes("]]>")&&this.fail('the string "]]>" is disallowed in char data.'),this.pushAttrib(this.name,this.text),this.name=this.text="",t===$?this.openTag():this.state=Pt}}sCloseTag(){let t=this.captureNameChars();t===$?this.closeTag():W(t)?this.state=qn:t!==I&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case $:this.closeTag();break;case I:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:t,forbiddenState:i}=this,{chunk:s,textHandler:n}=this;t:for(;;)switch(this.getCode()){case ct:{if(this.state=be,n!==void 0){let{text:r}=this,a=s.slice(t,this.prevI);r.length!==0?(n(r+a),this.text=""):a.length!==0&&n(a)}i=mt;break t}case Ot:this.state=te,this.entityReturnState=q,n!==void 0&&(this.text+=s.slice(t,this.prevI)),i=mt;break t;case yt:switch(i){case mt:i=Li;break;case Li:i=Le;break;case Le:break;default:throw new Error("impossible state")}break;case $:i===Le&&this.fail('the string "]]>" is disallowed in char data.'),i=mt;break;case at:n!==void 0&&(this.text+=\`\${s.slice(t,this.prevI)}
\`),t=this.i,i=mt;break;case I:n!==void 0&&(this.text+=s.slice(t));break t;default:i=mt}this.forbiddenState=i}handleTextOutsideRoot(){let{i:t}=this,{chunk:i,textHandler:s}=this,n=!1;t:for(;;){let r=this.getCode();switch(r){case ct:{if(this.state=be,s!==void 0){let{text:a}=this,l=i.slice(t,this.prevI);a.length!==0?(s(a+l),this.text=""):l.length!==0&&s(l)}break t}case Ot:this.state=te,this.entityReturnState=q,s!==void 0&&(this.text+=i.slice(t,this.prevI)),n=!0;break t;case at:s!==void 0&&(this.text+=\`\${i.slice(t,this.prevI)}
\`),t=this.i;break;case I:s!==void 0&&(this.text+=i.slice(t));break t;default:W(r)||(n=!0)}}n&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(t,i){var s;let{prefix:n,local:r}=this.qname(t),a={name:t,prefix:n,local:r,value:i};if(this.attribList.push(a),(s=this.attributeHandler)===null||s===void 0||s.call(this,a),n==="xmlns"){let l=i.trim();this.currentXMLVersion==="1.0"&&l===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[r]=l,ze(this,r,l)}else if(t==="xmlns"){let l=i.trim();this.topNS[""]=l,ze(this,"",l)}}pushAttribPlain(t,i){var s;let n={name:t,value:i};this.attribList.push(n),(s=this.attributeHandler)===null||s===void 0||s.call(this,n)}end(){var t,i;this.sawRoot||this.fail("document must contain a root element.");let{tags:s}=this;for(;s.length>0;){let r=s.pop();this.fail(\`unclosed tag: \${r.name}\`)}this.state!==Ei&&this.state!==q&&this.fail("unexpected end.");let{text:n}=this;return n.length!==0&&((t=this.textHandler)===null||t===void 0||t.call(this,n),this.text=""),this._closed=!0,(i=this.endHandler)===null||i===void 0||i.call(this),this._init(),this}resolve(t){var i,s;let n=this.topNS[t];if(n!==void 0)return n;let{tags:r}=this;for(let a=r.length-1;a>=0;a--)if(n=r[a].ns[t],n!==void 0)return n;return n=this.ns[t],n!==void 0?n:(s=(i=this.opt).resolvePrefix)===null||s===void 0?void 0:s.call(i,t)}qname(t){let i=t.indexOf(":");if(i===-1)return{prefix:"",local:t};let s=t.slice(i+1),n=t.slice(0,i);return(n===""||s===""||s.includes(":"))&&this.fail(\`malformed name: \${t}.\`),{prefix:n,local:s}}processAttribsNS(){var t;let{attribList:i}=this,s=this.tag;{let{prefix:a,local:l}=this.qname(s.name);s.prefix=a,s.local=l;let u=s.uri=(t=this.resolve(a))!==null&&t!==void 0?t:"";a!==""&&(a==="xmlns"&&this.fail('tags may not have "xmlns" as prefix.'),u===""&&(this.fail(\`unbound namespace prefix: \${JSON.stringify(a)}.\`),s.uri=a))}if(i.length===0)return;let{attributes:n}=s,r=new Set;for(let a of i){let{name:l,prefix:u,local:f}=a,h,o;u===""?(h=l==="xmlns"?Ft:"",o=l):(h=this.resolve(u),h===void 0&&(this.fail(\`unbound namespace prefix: \${JSON.stringify(u)}.\`),h=u),o=\`{\${h}}\${f}\`),r.has(o)&&this.fail(\`duplicate attribute: \${o}.\`),r.add(o),a.uri=h,n[l]=a}this.attribList=[]}processAttribsPlain(){let{attribList:t}=this,i=this.tag.attributes;for(let{name:s,value:n}of t)i[s]!==void 0&&this.fail(\`duplicate attribute: \${s}.\`),i[s]=n;this.attribList=[]}openTag(){var t;this.processAttribs();let{tags:i}=this,s=this.tag;s.isSelfClosing=!1,(t=this.openTagHandler)===null||t===void 0||t.call(this,s),i.push(s),this.state=q,this.name=""}openSelfClosingTag(){var t,i,s;this.processAttribs();let{tags:n}=this,r=this.tag;r.isSelfClosing=!0,(t=this.openTagHandler)===null||t===void 0||t.call(this,r),(i=this.closeTagHandler)===null||i===void 0||i.call(this,r),(this.tag=(s=n[n.length-1])!==null&&s!==void 0?s:null)===null&&(this.closedRoot=!0),this.state=q,this.name=""}closeTag(){let{tags:t,name:i}=this;if(this.state=q,this.name="",i===""){this.fail("weird empty close tag."),this.text+="</>";return}let s=this.closeTagHandler,n=t.length;for(;n-- >0;){let r=this.tag=t.pop();if(this.topNS=r.ns,s?.(r),r.name===i)break;this.fail("unexpected close tag.")}n===0?this.closedRoot=!0:n<0&&(this.fail(\`unmatched closing tag: \${i}.\`),this.text+=\`</\${i}>\`)}parseEntity(t){if(t[0]!=="#"){let s=this.ENTITIES[t];return s!==void 0?s:(this.fail(this.isName(t)?"undefined entity.":"disallowed character in entity name."),\`&\${t};\`)}let i=NaN;return t[1]==="x"&&/^#x[0-9a-f]+$/i.test(t)?i=parseInt(t.slice(2),16):/^#[0-9]+$/.test(t)&&(i=parseInt(t.slice(1),10)),this.isChar(i)?String.fromCodePoint(i):(this.fail("malformed character entity."),\`&\${t};\`)}};At.SaxesParser=Pe});var _=Uint8Array,Y=Uint16Array,xe=Int32Array,Kt=new _([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qt=new _([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ce=new _([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ei=function(e,t){for(var i=new Y(31),s=0;s<31;++s)i[s]=t+=1<<e[s-1];for(var n=new xe(i[30]),s=1;s<30;++s)for(var r=i[s];r<i[s+1];++r)n[r]=r-i[s]<<5|s;return{b:i,r:n}},ii=ei(Kt,2),si=ii.b,pe=ii.r;si[28]=258,pe[258]=28;var ni=ei(Qt,0),Ds=ni.b,Ze=ni.r,de=new Y(32768);for(b=0;b<32768;++b)lt=(b&43690)>>1|(b&21845)<<1,lt=(lt&52428)>>2|(lt&13107)<<2,lt=(lt&61680)>>4|(lt&3855)<<4,de[b]=((lt&65280)>>8|(lt&255)<<8)>>1;var lt,b,rt=(function(e,t,i){for(var s=e.length,n=0,r=new Y(t);n<s;++n)e[n]&&++r[e[n]-1];var a=new Y(t);for(n=1;n<t;++n)a[n]=a[n-1]+r[n-1]<<1;var l;if(i){l=new Y(1<<t);var u=15-t;for(n=0;n<s;++n)if(e[n])for(var f=n<<4|e[n],h=t-e[n],o=a[e[n]-1]++<<h,c=o|(1<<h)-1;o<=c;++o)l[de[o]>>u]=f}else for(l=new Y(s),n=0;n<s;++n)e[n]&&(l[n]=de[a[e[n]-1]++]>>15-e[n]);return l}),ft=new _(288);for(b=0;b<144;++b)ft[b]=8;var b;for(b=144;b<256;++b)ft[b]=9;var b;for(b=256;b<280;++b)ft[b]=7;var b;for(b=280;b<288;++b)ft[b]=8;var b,It=new _(32);for(b=0;b<32;++b)It[b]=5;var b,Ss=rt(ft,9,0),bs=rt(ft,9,1),Ts=rt(It,5,0),Ns=rt(It,5,1),he=function(e){for(var t=e[0],i=1;i<e.length;++i)e[i]>t&&(t=e[i]);return t},et=function(e,t,i){var s=t/8|0;return(e[s]|e[s+1]<<8)>>(t&7)&i},ue=function(e,t){var i=t/8|0;return(e[i]|e[i+1]<<8|e[i+2]<<16)>>(t&7)},we=function(e){return(e+7)/8|0},kt=function(e,t,i){return(t==null||t<0)&&(t=0),(i==null||i>e.length)&&(i=e.length),new _(e.subarray(t,i))};var Ms=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],H=function(e,t,i){var s=new Error(t||Ms[e]);if(s.code=e,Error.captureStackTrace&&Error.captureStackTrace(s,H),!i)throw s;return s},ri=function(e,t,i,s){var n=e.length,r=s?s.length:0,a=n*8,l=!i,u=t.i,f=l||u!=2,h=t.f||0,o=t.p||0,c=t.b||0,d=t.l,x=t.d,p=t.m,C=t.n;if(!n||h&&!d)return l?new _(0):i.subarray(0,t.b||0);l&&(i=new _(n*3));var m=function(Tt){var Nt=i.length;if(Tt>Nt){var Vt=new _(Math.max(Nt*2,Tt));Vt.set(i),i=Vt}};do{if(!d){h=et(e,o,1);var v=et(e,o+1,3);if(o+=3,v)if(v==1)d=bs,x=Ns,p=9,C=5;else if(v==2){var y=et(e,o,31)+257,S=et(e,o+10,15)+4,A=y+et(e,o+5,31)+1;o+=14;for(var z=new _(A),w=new _(19),N=0;N<S;++N)w[ce[N]]=et(e,o+N*3,7);o+=S*3;for(var B=he(w),Z=(1<<B)-1,k=rt(w,B,1),N=0;N<A;){var M=k[et(e,o,Z)];o+=M&15;var g=M>>4;if(g<16)z[N++]=g;else{var L=0,P=0;for(g==16?(P=3+et(e,o,3),o+=2,L=z[N-1]):g==17?(P=3+et(e,o,7),o+=3):g==18&&(P=11+et(e,o,127),o+=7);P--;)z[N++]=L}}var j=z.subarray(0,y),X=z.subarray(y);p=he(j),C=he(X),d=rt(j,p,1),x=rt(X,C,1)}else H(1);else{var g=we(o)+4,F=e[g-4]|e[g-3]<<8,D=g+F;if(D>n){u&&H(0);break}f&&m(c+F),i.set(e.subarray(g,Math.min(D,g+i.length-c)),c),t.b=c+=F,t.p=o=D*8,t.f=h;continue}if(o>a){u&&H(0);break}}f&&m(c+131072);for(var bt=(1<<p)-1,J=(1<<C)-1,ot=o;;ot=o){var L=d[ue(e,o)&bt],K=L>>4;if(o+=L&15,o>a){u&&H(0);break}if(L||H(2),K<256)i[c++]=K;else if(K==256){ot=o,d=null;break}else{var Q=K-254;if(K>264){var N=K-257,O=Kt[N];Q=et(e,o,(1<<O)-1)+si[N],o+=O}var st=x[ue(e,o)&J],vt=st>>4;st||H(3),o+=st&15;var X=Ds[vt];if(vt>3){var O=Qt[vt];X+=ue(e,o)&(1<<O)-1,o+=O}if(o>a){u&&H(0);break}f&&m(c+131072);var xt=c+Q;if(c<X){var qt=r-X,jt=Math.min(X,xt);for(qt+c<0&&H(3);c<jt;++c)i[c]=s[qt+c]}for(;c<xt;++c)i[c]=i[c-X]}}t.l=d,t.p=ot,t.b=c,t.f=h,d&&(h=1,t.m=p,t.d=x,t.n=C)}while(!h&&(f||c<i.length));return c!=i.length&&l?kt(i,0,c):i.subarray(0,c)},ht=function(e,t,i){i<<=t&7;var s=t/8|0;e[s]|=i,e[s+1]|=i>>8},Mt=function(e,t,i){i<<=t&7;var s=t/8|0;e[s]|=i,e[s+1]|=i>>8,e[s+2]|=i>>16},fe=function(e,t){for(var i=[],s=0;s<e.length;++s)e[s]&&i.push({s,f:e[s]});var n=i.length,r=i.slice();if(n<=1){var a=n&&i[0].s,l=new _(a+1);return l[a]=1,{t:l,l:1}}i.sort(function(y,S){return y.f-S.f}),i.push({s:-1,f:25001});var u=i[0],f=i[1],h=0,o=1,c=2;for(i[0]={s:-1,f:u.f+f.f,l:u,r:f};o!=n-1;)u=i[i[h].f<i[c].f?h++:c++],f=i[h!=o&&i[h].f<i[c].f?h++:c++],i[o++]={s:-1,f:u.f+f.f,l:u,r:f};for(var d=r[0].s,s=1;s<n;++s)r[s].s>d&&(d=r[s].s);var x=new Y(d+1),p=me(i[o-1],x,0);if(p>t){var s=0,C=0,m=p-t,v=1<<m;for(r.sort(function(S,A){return x[A.s]-x[S.s]||S.f-A.f});s<n;++s){var g=r[s].s;if(x[g]>t)C+=v-(1<<p-x[g]),x[g]=t;else break}for(C>>=m;C>0;){var F=r[s].s;x[F]<t?C-=1<<t-x[F]++-1:++s}for(;s>=0&&C;--s){var D=r[s].s;x[D]==t&&(--x[D],++C)}p=t}return{t:new _(x),l:p}},me=function(e,t,i){return e.s==-1?Math.max(me(e.l,t,i+1),me(e.r,t,i+1)):t[e.s]=i},Ke=function(e){for(var t=e.length;t&&!e[--t];);for(var i=new Y(++t),s=0,n=e[0],r=1,a=function(u){i[s++]=u},l=1;l<=t;++l)if(e[l]==n&&l!=t)++r;else{if(!n&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(n),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(n);r=1,n=e[l]}return{c:i.subarray(0,s),n:t}},Rt=function(e,t){for(var i=0,s=0;s<t.length;++s)i+=e[s]*t[s];return i},ai=function(e,t,i){var s=i.length,n=we(t+2);e[n]=s,e[n+1]=s>>8,e[n+2]=e[n]^255,e[n+3]=e[n+1]^255;for(var r=0;r<s;++r)e[n+r+4]=i[r];return(n+4+s)*8},Qe=function(e,t,i,s,n,r,a,l,u,f,h){ht(t,h++,i),++n[256];for(var o=fe(n,15),c=o.t,d=o.l,x=fe(r,15),p=x.t,C=x.l,m=Ke(c),v=m.c,g=m.n,F=Ke(p),D=F.c,y=F.n,S=new Y(19),A=0;A<v.length;++A)++S[v[A]&31];for(var A=0;A<D.length;++A)++S[D[A]&31];for(var z=fe(S,7),w=z.t,N=z.l,B=19;B>4&&!w[ce[B-1]];--B);var Z=f+5<<3,k=Rt(n,ft)+Rt(r,It)+a,M=Rt(n,c)+Rt(r,p)+a+14+3*B+Rt(S,w)+2*S[16]+3*S[17]+7*S[18];if(u>=0&&Z<=k&&Z<=M)return ai(t,h,e.subarray(u,u+f));var L,P,j,X;if(ht(t,h,1+(M<k)),h+=2,M<k){L=rt(c,d,0),P=c,j=rt(p,C,0),X=p;var bt=rt(w,N,0);ht(t,h,g-257),ht(t,h+5,y-1),ht(t,h+10,B-4),h+=14;for(var A=0;A<B;++A)ht(t,h+3*A,w[ce[A]]);h+=3*B;for(var J=[v,D],ot=0;ot<2;++ot)for(var K=J[ot],A=0;A<K.length;++A){var Q=K[A]&31;ht(t,h,bt[Q]),h+=w[Q],Q>15&&(ht(t,h,K[A]>>5&127),h+=K[A]>>12)}}else L=Ss,P=ft,j=Ts,X=It;for(var A=0;A<l;++A){var O=s[A];if(O>255){var Q=O>>18&31;Mt(t,h,L[Q+257]),h+=P[Q+257],Q>7&&(ht(t,h,O>>23&31),h+=Kt[Q]);var st=O&31;Mt(t,h,j[st]),h+=X[st],st>3&&(Mt(t,h,O>>5&8191),h+=Qt[st])}else Mt(t,h,L[O]),h+=P[O]}return Mt(t,h,L[256]),h+P[256]},Rs=new xe([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_s=new _(0),Is=function(e,t,i,s,n,r){var a=r.z==null?e.length:r.z,l=new _(s+a+5*(1+Math.ceil(a/7e3))+n),u=l.subarray(s,l.length-n),f=r.l,h=(r.r||0)&7,o=r.w||0;if(t){h&&(u[0]=r.r>>3);for(var c=Rs[t-1],d=c>>13,x=c&8191,p=(1<<i)-1,C=r.p||new Y(32768),m=r.h||new Y(p+1),v=Math.ceil(i/3),g=2*v,F=function(le){return(e[le]^e[le+1]<<v^e[le+2]<<g)&p},D=new xe(25e3),y=new Y(288),S=new Y(32),A=0,z=0,w=r.i||0,N=0,B=o;w+2<a;++w){var Z=F(w),k=w&32767,M=m[Z];if(C[k]=M,m[Z]=k,o<=w){var L=a-w;if((A>7e3||N>24576)&&(L>423||!f)){h=Qe(e,u,0,D,y,S,z,N,B,w-B,h),N=A=z=0,B=w;for(var P=0;P<286;++P)y[P]=0;for(var P=0;P<30;++P)S[P]=0}var j=2,X=0,bt=x,J=k-M&32767;if(L>2&&Z==F(w-J))for(var ot=Math.min(d,L)-1,K=Math.min(32767,w),Q=Math.min(258,L);J<=K&&--bt&&k!=M;){if(e[w+j]==e[w+j-J]){for(var O=0;O<Q&&e[w+O]==e[w+O-J];++O);if(O>j){if(j=O,X=J,O>ot)break;for(var st=Math.min(J,O-2),vt=0,P=0;P<st;++P){var xt=w-J+P&32767,qt=C[xt],jt=xt-qt&32767;jt>vt&&(vt=jt,M=xt)}}}k=M,M=C[k],J+=k-M&32767}if(X){D[N++]=268435456|pe[j]<<18|Ze[X];var Tt=pe[j]&31,Nt=Ze[X]&31;z+=Kt[Tt]+Qt[Nt],++y[257+Tt],++S[Nt],o=w+j,++A}else D[N++]=e[w],++y[e[w]]}}for(w=Math.max(w,o);w<a;++w)D[N++]=e[w],++y[e[w]];h=Qe(e,u,f,D,y,S,z,N,B,w-B,h),f||(r.r=h&7|u[h/8|0]<<3,h-=7,r.h=m,r.p=C,r.i=w)}else{for(var Vt=Math.max(a,o+f),w=o;w<Vt;w+=65535){var oe=w+65535;oe>=a&&(u[h/8|0]=f,oe=a),h=ai(u,h+1,e.subarray(w,oe))}r.i=a}return kt(l,0,s+we(h)+n)},ks=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var i=t,s=9;--s;)i=(i&1&&-306674912)^i>>>1;e[t]=i}return e})(),Ls=function(){var e=-1;return{p:function(t){for(var i=e,s=0;s<t.length;++s)i=ks[i&255^t[s]]^i>>>8;e=i},d:function(){return~e}}};var zs=function(e,t,i,s,n){if(!n&&(n={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new _(r.length+e.length);a.set(r),a.set(e,r.length),e=a,n.w=r.length}return Is(e,t.level==null?6:t.level,t.mem==null?n.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,i,s,n)},Ce=function(e,t){var i={};for(var s in e)i[s]=e[s];for(var s in t)i[s]=t[s];return i};var nt=function(e,t){return e[t]|e[t+1]<<8},tt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},_t=function(e,t){return tt(e,t)+tt(e,t+4)*4294967296},G=function(e,t,i){for(;i;++t)e[t]=i,i>>>=8},ut=function(e,t,i){for(;i;++t)i-=e[t]=i%256,i/=256};var Ps=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&H(6,"invalid gzip data");var t=e[3],i=10;t&4&&(i+=(e[10]|e[11]<<8)+2);for(var s=(t>>3&1)+(t>>4&1);s>0;s-=!e[i++]);return i+(t&2)},Os=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function Bs(e,t){return zs(e,t||{},0,0)}function Hs(e,t){return ri(e,{i:2},t&&t.out,t&&t.dictionary)}function oi(e,t){var i=Ps(e),s=e.length-i-8,n=Os(e);return(s<0||n>s*1032)&&H(6,"invalid gzip data"),ri(e.subarray(i,-8),{i:2},t&&t.out||new _(n),t&&t.dictionary)}var li=function(e,t,i,s){for(var n in e){var r=e[n],a=t+n,l=s;Array.isArray(r)&&(l=Ce(s,r[1]),r=r[0]),ArrayBuffer.isView(r)?i[a]=[r,l]:(i[a+="/"]=[new _(0),l],li(r,a,i,s))}},Ye=typeof TextEncoder<"u"&&new TextEncoder,ge=typeof TextDecoder<"u"&&new TextDecoder,Gs=0;try{ge.decode(_s,{stream:!0}),Gs=1}catch{}var $s=function(e){for(var t="",i=0;;){var s=e[i++],n=(s>127)+(s>223)+(s>239);if(i+n>e.length)return{s:t,r:kt(e,i-1)};n?n==3?(s=((s&15)<<18|(e[i++]&63)<<12|(e[i++]&63)<<6|e[i++]&63)-65536,t+=String.fromCharCode(55296|s>>10,56320|s&1023)):n&1?t+=String.fromCharCode((s&31)<<6|e[i++]&63):t+=String.fromCharCode((s&15)<<12|(e[i++]&63)<<6|e[i++]&63):t+=String.fromCharCode(s)}};function Zt(e,t){if(t){for(var i=new _(e.length),s=0;s<e.length;++s)i[s]=e.charCodeAt(s);return i}if(Ye)return Ye.encode(e);for(var n=e.length,r=new _(e.length+(e.length>>1)),a=0,l=function(h){r[a++]=h},s=0;s<n;++s){if(a+5>r.length){var u=new _(a+8+(n-s<<1));u.set(r),r=u}var f=e.charCodeAt(s);f<128||t?l(f):f<2048?(l(192|f>>6),l(128|f&63)):f>55295&&f<57344?(f=65536+((f&1023)<<10)|e.charCodeAt(++s)&1023,l(240|f>>18),l(128|f>>12&63),l(128|f>>6&63),l(128|f&63)):(l(224|f>>12),l(128|f>>6&63),l(128|f&63))}return kt(r,0,a)}function Je(e,t){if(t){for(var i="",s=0;s<e.length;s+=16384)i+=String.fromCharCode.apply(null,e.subarray(s,s+16384));return i}else{if(ge)return ge.decode(e);var n=$s(e),r=n.s,i=n.r;return i.length&&H(8),r}}var Xs=function(e,t){return t+30+nt(e,t+26)+nt(e,t+28)},Us=function(e,t,i){return t?Je(e):i?i(e):Je(e,!0)},qs=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},js=function(e,t,i){var s=nt(e,t+28),n=nt(e,t+30),r=Us(e.subarray(t+46,t+46+s),nt(e,t+8)&2048,i),a=t+46+s,l=Vs(e,a,n,tt(e,t+20),tt(e,t+24),tt(e,t+42)),u=l[0],f=l[1],h=l[2];return[nt(e,t+10),qs(tt(e,t+12)),u,f,r,a+n+nt(e,t+32),tt(e,t+38),h]},Vs=function(e,t,i,s,n,r){var a=s==4294967295,l=n==4294967295,u=r==4294967295,f=t+i,h=a+l+u;if(h){for(;t+4<f;t+=4+nt(e,t+2))if(nt(e,t)==1)return[a?_t(e,t+4+8*l):s,l?_t(e,t+4):n,u?_t(e,t+4+8*(l+a)):r,1]}return[s,n,r,0]},hi=function(e){var t=0;if(e)for(var i in e){var s=e[i].length;t+=s+4}return t>65535&&H(9),t},ve=function(e,t,i){return Math.max(e,t,i)>4294967295?i<0?20:28:0},ti=function(e,t,i,s,n,r,a,l){var u=s.length,f=l&&l.length,h=i.extra,o=i.size;h&&h[1]&&H(9),G(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=i.os),e[t]=20,t+=2,e[t++]=i.flag<<1|(r<0&&8),e[t++]=n&&8,e[t++]=i.compression,e[t++]=i.compression>>8;var c=new Date(i.mtime==null?Date.now():i.mtime),d=c.getFullYear()-1980;if((d<0||d>119)&&H(10),G(e,t,d<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),t+=4,r>=0){var x=ve(o,r,a);if(x){var p=new _(x-4);h=Ce(h||{},{1:p}),ut(p,0,o),ut(p,8,r),a>=0&&(ut(p,16,a),a=4294967295),o=r=4294967295}G(e,t,i.crc),G(e,t+4,r),G(e,t+8,o)}G(e,t+12,u),G(e,t+14,hi(h)),t+=16,a>=0&&(G(e,t,f),G(e,t+6,i.attrs),G(e,t+10,a),t+=14),e.set(s,t),t+=u;for(var C in h){var m=h[C],v=m.length;G(e,t,+C),G(e,t+2,v),e.set(m,t+4),t+=4+v}return f&&(e.set(l,t),t+=f),t},Ws=function(e,t){return e>65535||t>4294967295?98:22},Zs=function(e,t,i,s,n,r){(s>65535||r>4294967295)&&(G(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ut(e,t+24,s),ut(e,t+32,s),ut(e,t+40,n),ut(e,t+48,r),G(e,t+56,117853008),ut(e,t+64,t+i),e[t+72]=1,s=65535,n=r=4294967295,t+=76),G(e,t,101010256),G(e,t+8,s),G(e,t+10,s),G(e,t+12,n),G(e,t+16,r)};function ui(e,t){t||(t={});var i=Object.create(null),s=[];li(e,"",i,t);var n=0,r=0;for(var a in i){var l=i[a],u=l[0],f=l[1],h=f.level==0?0:8,o=Zt(a),c=o.length,d=f.comment,x=d&&Zt(d),p=x?x.length:0,C=hi(f.extra);c>65535&&H(11),p>65535&&H(15);var m=h?Bs(u,f):u,v=m.length,g=Ls();g.p(u),s.push(Ce(f,{size:u.length,crc:g.d(),c:m,f:o,m:x,u:c!=a.length||x&&d.length!=p,o:n,compression:h}));var F=30+c+C+ve(u.length,v,-1)+v;r+=F+46+c+C+ve(u.length,v,n)+p,n+=F}for(var D=new _(r+Ws(s.length,n)),y=n,S=r-n,A=0;A<s.length;++A){var o=s[A];D.set(o.c,ti(D,o.o,o,o.f,o.u,o.c.length,-1)),n=ti(D,n,o,o.f,o.u,o.c.length,o.o,o.m)}return Zs(D,n,0,s.length,S,y),D}function fi(e,t){for(var i=Object.create(null),s=e.length,n=s-22;tt(e,n)!=101010256;--n)(n<0||s-n>65558)&&H(13);var r=nt(e,n+8),a=tt(e,n+16);if(tt(e,n-20)==117853008){var l=_t(e,n-12);tt(e,l)==101075792&&(r=tt(e,l+32),a=_t(e,l+48))}if(!r)return i;for(var u=t&&t.filter,f=t&&t.filenameDecoder,h=0;h<r;++h){var o=js(e,a,f),c=o[0],d=o[1],x=o[2],p=o[3],C=o[4],m=o[5],v=o[6],g=o[7],F=Xs(e,g);a=m,(a>s||F+x>s||c==8&&p>x*1032)&&H(13),(!u||u({name:C,compression:c,mtime:d,attrs:v,size:x,originalSize:p}))&&(c?c==8?i[C]=Hs(e.subarray(F,F+x),{out:new _(p)}):H(14,"unknown compression type "+c):i[C]=kt(e,F,F+x))}return i}var Yt={created:"2026-12-27T00:34:42+00:00",sources:[{file:"hgnc_complete_set.txt",url:"https://storage.googleapis.com/public-download-files/hgnc/tsv/tsv/hgnc_complete_set.txt",date:"2026-12-18",sha256:"fc4222387a3a348f28f535ceb61155ac4924812ce980af51b7a36c9db09a2165"},{file:"MRK_List2.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_List2.rpt",date:"2026-12-21",sha256:"ec2c92633ddaebcf7933435cdc8ef503163650357349b01eb85afe1ea5819a6c"},{file:"MGI_EntrezGene.rpt",url:"https://www.informatics.jax.org/downloads/reports/MGI_EntrezGene.rpt",date:"2026-12-21",sha256:"708cfbd9bf2688c92b4f11bcfde03165343edbfcca3492088cec5a5a645b194d"},{file:"MRK_ENSEMBL.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_ENSEMBL.rpt",date:"2026-12-21",sha256:"0fa297ba71c97a6f48f8b22c86a70dc9dc81d94bfb83bb8258dab9a65cd1b079"},{file:"MRK_SwissProt.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_SwissProt.rpt",date:"2026-12-21",sha256:"af43cfe98b4168aef5dffb65cc3bd8f2921e3ea240de31736c8d69a0fefe18e8"},{file:"HOM_MouseHumanSequence.rpt",url:"https://www.informatics.jax.org/downloads/reports/HOM_MouseHumanSequence.rpt",date:"2026-12-21",sha256:"f824a9b19408052b1f02fc0869e858e51979f1c7b787ffa9085996ae78c424b3"}],human:45633,mouse:90777,groups:20179,multiGroups:1397,unlinkedHomologyRows:1,sha256:"a603cf6d4203edd4727f657b3665dd5c5e1468dc44bb22de41eb82526c6820b0",snapshot:"HGNC 2026-12-18 / MGI 2026-12-21"};var Jt=/^(?:[OPQ]\\d[A-Z0-9]{3}\\d|[A-NR-Z]\\d(?:[A-Z][A-Z0-9]{2}\\d){1,2})$/,Qs=/^(ENSG\\d{11}|ENSMUSG\\d{11})(?:\\.([1-9]\\d*))?$/,Ys=/^(?:GENE[\\s_-]*ID|ENTREZ(?:[\\s_-]*GENE)?(?:[\\s_-]*ID)?|NCBI(?:[\\s_-]*GENE)?(?:[\\s_-]*ID)?)\\s*[:：]\\s*(.*)$/,Js=/^(?:UNIPROT(?:KB)?|SWISS[- ]?PROT)\\s*[:：]\\s*(.*)$/,tn=/^ENSEMBL(?:[\\s_-]*GENE)?(?:[\\s_-]*ID)?\\s*[:：]\\s*(.*)$/,en=/^(HGNC|MGI)(?:\\s*[:：]\\s*|\\s+(?=\\d+\\b))(.*)$/,Lt={HGNC:"HGNC",MGI:"MGI",uniprot:"UniProt",ensembl:"Ensembl",entrez:"NCBI Gene"},sn={HGNC:"authority",MGI:"authority"},pt=(e,t)=>({status:e,notes:[t]});function ci(e,t="auto",i="auto",s=!1){let n=e.toUpperCase(),r=n,a="",l=!1,u,f=[];if((u=en.exec(n))?(a=u[1],r=u[2],l=!0):(u=Ys.exec(n))?(a="entrez",r=u[1],l=!0):(u=Js.exec(n))?(a="uniprot",r=u[1],l=!0):(u=tn.exec(n))&&(a="ensembl",r=u[1],l=!0),(u=/^(?:SP|TR)\\|([^|]+)\\|([A-Z0-9_.-]+)$/.exec(r))&&(!a||a==="uniprot")&&(a="uniprot",r=u[1],f.push("仅按 UniProt 登录号核对基因，本次未核验条目名和审核状态")),/[\\n\\r\\t,;，；、|]/.test(r)){if(!s||a||i!=="auto")return pt("multiple","一个单元格中可能有多个编号，请拆成独立行并核对物种");f.push("按数据库收录的完整名称检索，未按标点拆分")}if(/^[+-]?\\d+(?:\\.\\d+)?E[+-]?\\d+$|^\\d+\\.\\d+$/.test(r)){if(!s||!["alias","previous"].includes(t))return pt("number","数字可能被电子表格改写，请从原始数据按文本重新导入");f.push("数字形态的名称仅按明确指定的类型核对，请核实原文")}if(i!=="auto"&&!Object.hasOwn(Lt,i))return pt("namespace","无法识别列的数据库类型");if(i!=="auto"&&a&&i!==a)return pt("namespace","数据库前缀与所选编号列不符");!a&&i!=="auto"&&(a=i,f.push("按列标题限定为 "+Lt[i]));let h=/^([A-Z0-9]{6}|[A-Z0-9]{10})-([1-9]\\d*)$/.exec(r);!a&&h&&Jt.test(h[1])&&(a="uniprot");let o=Qs.exec(r);!a&&o?.[2]&&(a="ensembl"),!a&&t==="auto"&&/^\\d+$/.test(r)&&(a="entrez",f.push("无前缀的纯数字按 NCBI Gene ID 核对，若为 HGNC 或 MGI 请补充前缀"));let c=a?sn[a]||a:t;if(a&&t!=="auto"&&t!==c)return pt("namespace","编号所指数据库与指定的检索类型不符");let d=()=>pt("namespace","请核对 "+(Lt[a]||Lt[c]||"HGNC / MGI")+" 编号格式，未跨数据库尝试匹配");if(c==="authority"){if(!["HGNC","MGI"].includes(a)||!/^[1-9]\\d*$/.test(r))return d();r=a+":"+r,r!==n&&f.push("已按 "+a+" 权威编号格式检索")}else if(c==="entrez"){if(!/^[1-9]\\d*$/.test(r))return d()}else if(c==="uniprot"){if(h&&Jt.test(h[1]))r=h[1],f.push("仅按 UniProt 主登录号 "+r+" 核对基因。GeneID 本次未验证异构体 "+h[2]+" 的存在性或功能，不能判断其他来源是否验证过该异构体");else if(!Jt.test(r))return d()}else if(c==="ensembl"){if(!o)return d();r=o[1],o[2]&&f.push("去除 Ensembl 版本后缀 ."+o[2]+" 检索，GeneID 本次未核验该版本的有效性")}else{if(t==="auto"&&/^([A-Z0-9]{6}|[A-Z0-9]{10})-\\d+$/.test(r)&&Jt.test(r.split("-")[0]))return pt("namespace","UniProt 异构体后缀应为不含前导零的正整数");t==="auto"&&/^(?:ENS(?:MUS)?[TPER]\\d{11}|[NX][MRP]_\\d+)(?:\\.\\d+)?$/.test(n)&&f.push("当前版本不做转录本、蛋白稳定编号或 RefSeq 到基因的转换，请使用基因级编号")}return l&&c!=="authority"&&f.unshift("按 "+Lt[a]+" 前缀限定检索"),{key:r,namespace:c,notes:f}}var Zi=Es($i(),1);var He=1024*1024,tr=1e4,Ki=256,Gt=32767,E=e=>{throw Error("GeneID · "+e)},St=e=>e.trim().toLowerCase().replace(/[\\s._-]/g,""),Xi=new Set(["id","input","query","identifier","gene","genes","geneid","genename","genesymbol","symbol","approved symbol","official symbol","gene symbol/id","gene identifier","input id","alias","ensembl","ensembl id","ensembl gene id","entrez","entrez id","entrez gene id","ncbi gene id","uniprot","uniprot id","uniprot accession","uniprotkb","hgnc","hgnc id","mgi","mgi id","ncbi gene","ncbi geneid","ncbi id","entrezgene","ensembl gene","entrez编号","uniprot登录号","hgnc编号","mgi编号","基因","基因名","基因名称","基因符号","基因编号","基因id","基因标识符","基因标识","别名","输入","输入id","原始id","原始输入","标识符","编号","目标基因","目标","待查基因","查询值"].map(St)),Ui=new Set(["species","organism","taxon","taxid","taxon id","taxonomy id","ncbi taxon id","ncbi tax id","物种","物种名","物种名称","物种id","来源物种","物种编号"].map(St)),er=new Map(Object.entries({HGNC:["hgnc","hgnc id","hgnc编号"],MGI:["mgi","mgi id","mgi编号"],uniprot:["uniprot","uniprot id","uniprot accession","uniprotkb","uniprot登录号"],ensembl:["ensembl","ensembl id","ensembl gene","ensembl gene id"],entrez:["entrez","entrez id","entrez gene","entrez gene id","entrez编号","ncbi gene id","ncbi gene","ncbi id"]}).flatMap(([e,t])=>t.map(i=>[St(i),e]))),qi=e=>er.get(St(e))||"auto";function ji(e,t,i,s,n=!1){let r=[];return e.forEach((a,l)=>{(t?a.trim()===t.trim():i.has(St(a)))&&r.push(l)}),r.length>1&&E(s+"匹配多列，请指定唯一的表头名称或修改重复表头。"),!r.length&&(t||!n)&&E("未找到"+s+"，请在第一行保留表头，指定列名或使用 gene 和 species。"),r[0]}var ir=/^(?:(?:\\d{4}[-/.年])?\\d{1,2}[-/.月]\\d{1,2}(?:日|[-/.]\\d{2,4})?|(?:\\d{1,2}[-/ ])?(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:[-/ ]\\d{1,4}){0,2})(?:[ t]\\d{1,2}:\\d{2}.*)?$/i;function Dt(e){let t=e.trim();return/^[=+@]|^-\\d+\\s*[+*/]/.test(t)?"formula":/\\d/.test(t)&&ir.test(t)?"date":/^#(?:N\\/A|REF!|DIV\\/0!|NAME\\?|VALUE!|NUM!|NULL!)$/i.test(t)?"error":""}function sr(e,t,i){let s=[],n="",r=!1,a=!1,l=1;function u(){(s.length===Ki||n.length>Gt)&&E("列数超过 256 或单元格超过 32767 个字符。"),s.push({value:n}),n="",a=!1}function f(){u(),i(l++,s),s=[]}for(let h=0;h<e.length;h++){let o=e[h];r?o!=='"'?n+=o:e[h+1]==='"'?(n+='"',h++):(r=!1,a=!0):o===t?u():o==="\\r"||o===\`
\`?(o==="\\r"&&e[h+1]===\`
\`&&h++,f()):a||o==='"'&&n.length?E("第 "+l+" 行的双引号位置有误。"):o==='"'?r=!0:n+=o,n.length>Gt&&E("单元格超过 32767 个字符。")}r&&E("文本表格含未闭合的引号。"),(n||a||s.length)&&f()}function Qi(e){try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{E("无法解码，请另存为 UTF-8 或标准 XLSX。")}}function Bt(e,t,i,s){e||E("XLSX 缺少必要的工作簿或工作表。");let n=new Zi.SaxesParser,r=0,a=l=>l.slice(l.indexOf(":")+1);n.on("doctype",()=>E("XLSX 不允许 XML 文档类型声明。")),n.on("error",()=>E("XLSX 内部 XML 格式错误。")),n.on("opentag",({name:l,attributes:u})=>{++r>64&&E("XLSX 内部 XML 嵌套过深。"),t(a(l),u)}),n.on("closetag",({name:l})=>{r--,i?.(a(l))}),s&&(n.on("text",s),n.on("cdata",s)),n.write(Qi(e)).close()}function nr(e){let t=0,i=0,s=new Set;try{return fi(e,{filter({name:n,size:r,originalSize:a,compression:l}){return++i>2048&&E("XLSX 压缩包条目过多。"),/^xl\\/(?:workbook\\.xml|_rels\\/workbook\\.xml\\.rels|styles\\.xml|sharedStrings\\.xml|worksheets\\/[\\w.-]+\\.xml)$/.test(n)?(t+=a,(t>48*He||r>e.length||!l&&r!==a||s.has(n))&&E("XLSX 内部文件超过 48 MiB、大小异常或有重名文件。"),s.add(n),!0):!1}})}catch(n){if(n.message.startsWith("GeneID"))throw n;E("无法打开 XLSX，请使用未加密的有效 .xlsx 文件。")}}var Yi=e=>e.replace(/_x([\\da-f]{4})_/gi,(t,i)=>String.fromCharCode(parseInt(i,16)));function rr(e){let t=[];if(!e)return t;let i="",s=!1,n=!1;return Bt(e,r=>{r==="si"&&(i=""),r==="rPh"&&(n=!0),r==="t"&&!n&&(s=!0)},r=>{r==="si"&&((t.length>=5e5||i.length>Gt)&&E("XLSX 共享字符串超限。"),t.push(Yi(i))),r==="rPh"&&(n=!1),r==="t"&&(s=!1)},r=>{s&&(i+=r)}),t}function ar(e){let t=new Map,i=[];if(!e)return i;let s=!1;return Bt(e,(n,r)=>{if(n==="numFmt"){r.formatCode?.length>1024&&E("XLSX 单元格格式过长。");let a=(r.formatCode||"").replace(/"[^"]*"|\\\\.|\\[[^\\]]*\\]/g,"");t.set(+r.numFmtId,/[ymdhs]/i.test(a)||/\\[[hms]+\\]/i.test(r.formatCode||""))}if(n==="cellXfs"&&(s=!0),s&&n==="xf"){let a=+r.numFmtId;i.push(t.get(a)??(a>=14&&a<=22||a>=27&&a<=36||a>=45&&a<=47||a>=50&&a<=58))}},n=>{n==="cellXfs"&&(s=!1)}),i}function or(e,t,i,s){let n=nr(e),r=[],a=new Map;Bt(n["xl/workbook.xml"],(m,v)=>{m==="sheet"&&r.push({name:v.name,hidden:["hidden","veryHidden"].includes(v.state),rel:v["r:id"]??v[Object.keys(v).find(g=>g.endsWith(":id"))]})});let l=r.filter(m=>!m.hidden);(!l.length||l.some(m=>!m.name||m.name.length>31)||new Set(l.map(m=>m.name.toLowerCase())).size!==l.length)&&E("需要名称有效且唯一的可见工作表。");let u=t?l.find(m=>m.name===t):l[0];s?.(l.map(m=>m.name),r.length-l.length,u?.name),u||E("未找到所选工作表，请核对表名。"),Bt(n["xl/_rels/workbook.xml.rels"],(m,v)=>{m==="Relationship"&&v.TargetMode!=="External"&&v.Target&&v.Type?.endsWith("/worksheet")&&(a.has(v.Id)&&E("工作表引用重复。"),a.set(v.Id,v.Target.startsWith("/")?v.Target.slice(1):"xl/"+v.Target.replace(/^\\.\\//,"")))}),/^xl\\/worksheets\\/[\\w.-]+\\.xml$/.test(a.get(u.rel))||E("所选页面不是可读取的工作表。");let f=rr(n["xl/sharedStrings.xml"]),h=ar(n["xl/styles.xml"]),o=0,c,d,x,p,C=!1;return Bt(n[a.get(u.rel)],(m,v)=>{if(m==="row"){let g=v.r===void 0?o+1:+v.r;(!Number.isInteger(g)||g<=o||c)&&E("工作表行号重复或无效。"),o=g,c=[]}else if(m==="c"&&c){if(d=c.length,v.r){let g=/^([A-Z]{1,3})(\\d+)$/.exec(v.r);(!g||+g[2]!==o)&&E("单元格地址无效。"),d=0;for(let F of g[1])d=d*26+F.charCodeAt(0)-64;d--}(d>=Ki||c[d])&&E("工作表列数超过 256 或存在重复单元格。"),x={type:v.t||"n",style:+v.s||0,value:""}}else x&&(m==="rPh"&&(C=!0),m==="f"&&(x.formula="",p="formula"),(m==="v"||m==="t"&&!C)&&(p="value"))},m=>{if(m==="row"&&c&&(i(o,c),c=null),m==="rPh"&&(C=!1),["t","v","f"].includes(m)&&(p=void 0),m!=="c"||!x)return;let{value:v,type:g,style:F,formula:D}=x,y="";D!==void 0?(y="formula",v="="+D):g==="s"?((!/^\\d+$/.test(v)||f[+v]===void 0)&&E("共享字符串索引无效。"),v=f[+v]):g==="inlineStr"||g==="str"?v=Yi(v):["n","d"].includes(g)?v&&(g==="d"||h[F])?y="date":v&&F!==0&&h[F]===void 0&&(y="error"):y="error",v.length>Gt&&E("单元格超过 32767 个字符。"),c[d]={value:v,issue:y},x=void 0},m=>{p&&x&&(x[p]+=m)}),u.name}function Ji(e,{format:t,sheet:i,idColumn:s,speciesColumn:n,namespace:r,headerless:a=!1}={},l=!1){a&&!["tsv","csv"].includes(t)&&E("无表头模式仅用于粘贴的文本表格。");let u=a?1:2;(!(e instanceof Uint8Array)||!e.length||e.length>12*He)&&E("请选择 12 MiB 以内的非空表格。");for(let g of[s,n,i])g!=null&&typeof g!="string"&&E("工作表与列名须使用文本。");let f=[],h=Symbol("header read"),o=[],c=0,d,x,p,C="",m=0;function v(g,F){if(g>tr+u-1&&E("每次最多处理 10000 行数据，请拆分表格。"),!d){if(a?((g!==1||!F.some(w=>w?.value?.trim()||w?.issue))&&E("请将首条数据放在第一行。"),d=Array.from(F,(w,N)=>"第 "+(N+1)+" 列")):((g!==1||F.some(w=>w.issue||/^[=+@]/.test(w.value.trim())))&&E("第一行需为纯文本表头。"),d=Array.from(F,w=>w?.value??"")),l)throw h;if(x=ji(d,s,Xi,"基因列"),p=ji(d,n,Ui,"物种列",!0),x===p&&E("基因列与物种列不能相同。"),!a)return}if(!F.some(w=>w.value||w.issue))return;for(F.length>d.length&&F.slice(d.length).some(w=>w.value||w.issue)&&E("第 "+g+(a?" 行存在超出首行的非空列，请核对制表符和字段数。":" 行存在超出表头的非空列，请检查分隔符或为每列补齐表头。"));f.length<g-u;)f.push({row:f.length+u,id:"",species:"",issue:""});let D=F[x],y=F[p],S=D?.value??"",A=y?.value??"";m+=S.length+A.length,m>4*He&&E("基因和物种两列的文本过长，请拆分表格。");let z=["alias","previous"].includes(r)&&Dt(S)==="date";f.push({row:g,id:S,species:A,issue:D?.issue||y?.issue||Dt(A)||(z?"":Dt(S))})}try{t==="xlsx"?C=or(e,i,v,(g,F,D)=>{o=g,c=F,C=D}):t==="csv"||t==="tsv"?(i&&E("仅 XLSX 可指定工作表。"),sr(Qi(e),t==="csv"?",":"	",v)):E("仅支持 csv、tsv 和 xlsx 格式。")}catch(g){if(g!==h)throw g}if((!d||!l&&!f.length)&&E("表格缺少表头或数据行。"),l){let g=y=>d.filter(S=>S.length<=80&&y.has(St(S))),F=g(Xi),D=g(Ui);return{format:t,sheet:C,...l==="local"?{headers:d.map(y=>y.length<=160?y:"")}:{},visibleSheets:l==="local"?o:o.slice(0,40),visibleSheetCount:o.length,hiddenSheets:c,columnCount:d.length,idColumns:F.slice(0,25).map(y=>({header:y,kind:qi(y)})),speciesColumns:D.slice(0,25),canAutoSelect:F.length===1&&D.length<=1,truncated:l!=="local"&&o.length>40||F.length>25||D.length>25||l==="local"&&d.some(y=>y.length>160)}}return{sheet:C,headers:d,rows:f,idColumn:d[x],speciesColumn:d[p]||"",columnKind:qi(d[x])}}function ts(e,t){return Ji(e,t)}function Ge(e,t,i=!1){return Ji(e,t,i?"local":!0)}var $e="http://schemas.openxmlformats.org/spreadsheetml/2006/main",es="http://schemas.openxmlformats.org/officeDocument/2006/relationships",Be="application/vnd.openxmlformats-officedocument.spreadsheetml.",Ht=e=>Zt('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+e),is=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Vi=e=>Ht('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+e.map(([t,i],s)=>'<Relationship Id="rId'+(s+1)+'" Type="'+es+"/"+t+'" Target="'+i+'"/>').join("")+"</Relationships>"),lr='<styleSheet xmlns="'+$e+'"><fonts count="3">'+["FF17375E","FFFFFFFF","FF244D92"].map((e,t)=>"<font>"+(t?"<b/>":"")+'<sz val="11"/><color rgb="'+e+'"/><name val="Microsoft YaHei"/></font>').join("")+'</fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+["FF2967C6","FFF2F7FF","FFDAEBFF","FFFFEBC9","FFFFDEDF"].map(e=>'<fill><patternFill patternType="solid"><fgColor rgb="'+e+'"/><bgColor indexed="64"/></patternFill></fill>').join("")+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">'+[0,2,3,4,5,6,0].map((e,t)=>'<xf numFmtId="'+(t===6?49:0)+'" fontId="'+(t===1?1:t>=3&&t<=5?2:0)+'" fillId="'+e+'" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>').join("")+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';function Wi(e){let t="";for(let i=e+1;i>0;i=Math.floor((i-1)/26))t=String.fromCharCode(65+(i-1)%26)+t;return t}function hr(e,t={}){let i=e[0]?.length;(!i||i>16384||e.length>1048576)&&E("工作表缺少表头或超出 Excel 行列限制。");let s="A1:"+Wi(i-1)+e.length,n=Array.from({length:i},(l,u)=>t.widths?.[u]||13),r=[],a=e[0].map(l=>["状态","源匹配状态","需复核项","同源情况"].includes(l));for(let[l,u]of e.entries()){u.length>i&&E("输出列数超过表头列数。");let f='<row r="'+(l+1)+'"'+(l===0?' ht="28" customHeight="1"':"")+">";for(let h=0;h<i;h++){let o=u[h]??"",c=String(o);c.length>Gt&&E("单元格超过 32767 个字符，请拆分后导出。"),l<500&&(n[h]=Math.max(n[h],Math.min(68,c.replace(/[^\\x00-\\x7f]/g,"xx").length+(l?3:6))));let d=l?l%2?0:2:1;if(l&&a[h]&&c&&(c==="唯一匹配"?d=3:["多个候选","曾用名或别名","同源一对多","一对多","未收录","输入格式待核","未匹配"].includes(c)?d=4:c!=="单个候选"&&(d=5)),f+='<c r="'+Wi(h)+(l+1)+'" s="'+d+'"',Number.isFinite(o))f+="><v>"+o+"</v></c>";else{let x=c.replace(/_x([\\da-f]{4})_/gi,"_x005F_x$1_").replace(/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\ufffe\\uffff]/g,p=>"_x"+p.charCodeAt(0).toString(16).padStart(4,"0")+"_");f+=' t="inlineStr"><is><t xml:space="preserve">'+is(x).replaceAll("\\r","&#13;")+"</t></is></c>"}}r.push(f+"</row>")}return Ht('<worksheet xmlns="'+$e+'"><dimension ref="'+s+'"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="25"/><cols>'+n.map((l,u)=>'<col min="'+(u+1)+'" max="'+(u+1)+'" width="'+l+'" customWidth="1"'+(t.textColumns?.includes(u)?' style="6"':"")+"/>").join("")+"</cols><sheetData>"+r.join("")+'</sheetData><autoFilter ref="'+s+'"/>'+(t.speciesDropDown?'<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" errorTitle="请核对物种" error="请从下拉列表中选择或留空" sqref="B2:B10001"><formula1>"人,小鼠,human,mouse,9606,10090"</formula1></dataValidation></dataValidations>':"")+"</worksheet>")}function Xe(e){e.length||E("缺少输出工作表。");let t={"_rels/.rels":Vi([["officeDocument","xl/workbook.xml"]]),"xl/styles.xml":Ht(lr)},i=new Set,s=[],n=[],r=[];for(let[l,{name:u,rows:f}]of e.entries()){(!u||u.length>31||/[:\\\\/?*[\\]\\x00-\\x1f]|^'|'$/.test(u)||i.has(u.toLowerCase()))&&E("工作表名称重复或无效。"),i.add(u.toLowerCase());let h=l+1,o="worksheets/sheet"+h+".xml";s.push('<sheet name="'+is(u)+'" sheetId="'+h+'" r:id="rId'+h+'"/>'),n.push(["worksheet",o]),r.push('<Override PartName="/xl/'+o+'" ContentType="'+Be+'worksheet+xml"/>'),t["xl/"+o]=hr(f,e[l])}t["xl/workbook.xml"]=Ht('<workbook xmlns="'+$e+'" xmlns:r="'+es+'"><bookViews><workbookView/></bookViews><sheets>'+s.join("")+"</sheets></workbook>"),t["xl/_rels/workbook.xml.rels"]=Vi([...n,["styles","styles.xml"]]),t["[Content_Types].xml"]=Ht('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+Be+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+Be+'styles+xml"/>'+r.join("")+"</Types>");let a=ui(t,{level:4,mtime:new Date(2e3,0,1)});return typeof Buffer>"u"?a:Buffer.from(a.buffer,a.byteOffset,a.byteLength)}var gt=e=>e?e.split("|"):[],$t=e=>e.toUpperCase(),ss=["authority","official","","","previous","alias","entrez","ensembl","uniprot"],os=[0,1,4,5,6,7,8],Xt={auto:"未指定",human:"人",mouse:"小鼠"},ls={unique:"唯一匹配",ambiguous:"多个候选",unmatched:"未匹配",date:"疑似日期",formula:"公式待核",error:"单元格异常",empty:"空值",species:"物种不支持",conflict:"物种冲突",invalid:"输入过长",namespace:"编号类型或格式冲突",multiple:"疑似多个编号",number:"数字格式待核"},Ut={official:"现行符号",previous:"曾用符号",alias:"别名",authority:"权威编号",entrez:"NCBI Gene ID",ensembl:"Ensembl Gene ID",uniprot:"UniProt"};function ae(e){let t=String(e??"").trim().toLowerCase();return["","auto","自动","未知","unknown"].includes(t)?"auto":["homo sapiens","h. sapiens","human","hsa","9606","人","人类","人源"].includes(t)?"human":["mus musculus","m. musculus","mouse","mmu","10090","小鼠","小鼠源"].includes(t)?"mouse":""}var Ue=e=>e.startsWith("HGNC:"),ur=e=>Ue(e)?"human":"mouse";function ns(e,t,i){let s=e.get(t);s===void 0?e.set(t,i):typeof s=="number"?s!==i&&e.set(t,[s,i]):s.at(-1)!==i&&s.push(i)}var rs=e=>e===void 0?[]:typeof e=="number"?[e]:e,hs=()=>new Promise(e=>typeof setImmediate=="function"?setImmediate(e):setTimeout(e,0));async function fr(e,t){let i=(await e()).replace(/\\n$/,"").split(\`
\`),s=new Map,n=new Map;for(let r=0;r<i.length;r++){let a=i[r].split("	");for(let l of os)for(let u of gt(a[l]))ns(s,$t(u),r);for(let l of gt(a[9]))ns(n,l,r);r%8192===0&&await hs()}if(i.length!==t.human+t.mouse)throw Error("GeneID 条目计数异常。");return{lines:i,index:s,groups:n}}function as(e){let[t,i,s,n,,,r,a,l]=e,u=ur(t);return{species:u,accession:t,symbol:i,name:s,type:n,entrez:gt(r),ensembl:gt(a),uniprot:gt(l),url:u==="human"?"https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/"+t:"https://www.informatics.jax.org/marker/"+t}}function cr(e,t,i){let s=[];for(let n of rs(e.index.get(t))){let r=e.lines[n].split("	"),a=[];for(let u of os)if(!(i!=="auto"&&i!==ss[u]))for(let f of gt(r[u]))$t(f)===t&&a.push({via:ss[u],value:f});if(!a.length)continue;let l=new Map;for(let u of gt(r[9]))for(let f of rs(e.groups.get(u)))Ue(e.lines[f])!==Ue(r[0])&&(l.has(f)||l.set(f,{...as(e.lines[f].split("	")),groups:[]}),l.get(f).groups.push(u));s.push({...as(r),evidence:a,homologs:[...l.values()]})}return s}function us(e,t){let i,s;async function n(r,a={},l){l?.throwIfAborted();let u=ae(a.species),f=a.namespace??"auto";if(!u||!["auto",...Object.keys(Ut)].includes(f))throw Error("请核对物种及输入类型。仅支持人和小鼠。");clearTimeout(s),i??=fr(t,e);let h;try{h=await i}catch(m){throw i=void 0,m}s=setTimeout(()=>{i=void 0},18e4),s.unref?.();let o=new Map,c=new Map,d=new Map,x=[],p={total:r.length,unique:0,ambiguous:0,unmatched:0,blocked:0,duplicateInputs:0,repeatedGenes:0,multiHomology:0,noHomology:0},C=0;for(let m of r){x.length&&x.length%500===0&&await hs(),l?.throwIfAborted();let v=m.id,g=v.trim(),F=ae(m.species),D=F==="auto"?u:F,y={row:m.row,input:v,speciesInput:m.species||"",species:D,notes:[],candidates:[]};x.push(y);let S=Dt(g)==="date"&&["alias","previous"].includes(f),A=m.issue||(S?"":Dt(g));if(S&&!A&&y.notes.push("文本形似日期，仅按明确指定的名称类型查找，请核实原值"),A?y.status=A:g?F?F!=="auto"&&u!=="auto"&&F!==u?y.status="conflict":g.length>160&&(y.status="invalid"):y.status="species":y.status="empty",y.status){p.blocked++;continue}g!==v&&y.notes.push("已忽略首尾空白");let z=ci(g,f,a.columnKind,h.index.has($t(g)));if(y.notes.push(...z.notes),z.status){y.status=z.status,p.blocked++;continue}let w=z.key,N=D+":"+$t(g);o.has(N)?(y.duplicateOf=o.get(N),p.duplicateInputs++):o.set(N,m.row);let B=z.namespace+"\\0"+w;d.has(B)||d.set(B,cr(h,w,z.namespace));let Z=d.get(B),k=Z.filter(M=>D==="auto"||D===M.species);if(C+=k.length?k.reduce((M,L)=>M+1+L.homologs.length,0):Z.length,C>6e4)throw Error("候选和同源关系超过 60000 行，请拆分输入后重试。");if(!k.length&&Z.length){y.status="conflict",y.notes.push("只在其他物种命中，未采纳"),y.excluded=Z,p.blocked++;continue}if(y.candidates=k,y.status=k.length===0?"unmatched":k.length===1?"unique":"ambiguous",p[y.status]++,k.length===1){let M=k[0];c.has(M.accession)?(y.sameGeneAs=c.get(M.accession),p.repeatedGenes++):c.set(M.accession,m.row),M.homologs.length||p.noHomology++,M.homologs.length>1&&p.multiHomology++,!M.evidence.some(L=>L.value===g)&&w===$t(g)&&y.notes.push("忽略大小写后匹配"),M.evidence.some(L=>["alias","previous"].includes(L.via))&&y.notes.push("请核对别名或曾用名")}k.length>1&&y.notes.push(D==="auto"?"保留全部候选，需指定物种或稳定编号":"保留全部候选，请用权威编号复核")}return l?.throwIfAborted(),{snapshot:e.snapshot,summary:p,rows:x}}return{meta:e,resolve:n}}var pr=1e4,Rr=12*1024*1024;function dr(e){if(typeof e!="string"||!e.trim())throw Error("请先输入基因编号。");let t=e.split(/\\r\\n|\\n|\\r/);for(;t.length&&!t.at(-1).trim();)t.pop();if(t.length>pr)throw Error("每次最多 10000 行，请分批核对。");if(e.length>4*1024*1024||t.some(i=>i.length>32767))throw Error("文本过长，请检查输入或分批处理。");return t.map((i,s)=>({id:i,row:s+1}))}function fs(e,t,i=!1){return i?Ge(e,t,!0):Ge(e,t)}async function cs(e,t,i,s,n){let{bytes:r,text:a,name:l}=t,u=typeof a=="string",f=u?{rows:dr(a),sheet:"粘贴输入",idColumn:"原始输入",speciesColumn:"",columnKind:"auto"}:ts(r,i),h=await e.resolve(f.rows,{species:i.species,namespace:i.namespace,columnKind:f.columnKind},n),o={name:l,hash:s,sheet:f.sheet,species:ae(i.species),namespace:i.namespace,idColumn:f.idColumn,speciesColumn:f.speciesColumn,columnKind:f.columnKind,inline:u,pastedTable:t.pastedTable===!0,headerless:i.headerless===!0};return{data:h,info:o}}var qe={namespace:"检查编号前缀、列标题和指定的检索类型。请勿把基因符号作为蛋白登录号",multiple:"请拆成每行一个标识符，并核对物种列",number:"疑似数字格式转换，请以文本形式重新导入原始数据",empty:"请补充原始编号",ambiguous:"见候选明细，用物种或权威编号核对",unmatched:"检查物种、拼写或编号类型。快照未收录也可能未命中",date:"请回到原始文件核对日期格式，未猜测基因名",formula:"请核对原始内容，需粘贴为值",error:"请检查错误值或布尔值",species:"仅支持人和小鼠，请补充准确物种",conflict:"请核对行内物种、指定物种和原始编号",invalid:"请每格填一个标识符"},je=e=>e.map(t=>t.symbol).join(" | "),Ve=e=>[e.entrez.join(" | "),e.ensembl.join(" | "),e.uniprot.join(" | ")],ps=e=>e.evidence.map(t=>Ut[t.via]+" · "+t.value).join(" / "),ds=e=>e.homologs.length>1?"一对多":e.homologs.length===1?"单个候选":"未收录";function ms(e,t,i){let s=[["原行号","原始输入","原物种","使用物种","状态","标准符号","权威编号","NCBI Gene ID","Ensembl Gene ID","UniProt","匹配依据","候选数","同源候选符号","同源情况","重复输入首行","同基因首行","备注","快照"]],n=[["原行号","原始输入","范围","物种","候选符号","权威编号","匹配依据","NCBI Gene ID","Ensembl Gene ID","UniProt","名称","类型","同源候选数","来源详情"]],r=[["原行号","原始输入","源匹配状态","源符号","源权威编号","对侧物种","同源候选","权威编号","NCBI Gene ID","Ensembl Gene ID","UniProt","MGI 同源组","源到对侧","详情"]],a=[["原行号","原始输入","原物种","需复核项","相关符号","建议"]],l=[["原行号","原始输入","原物种","状态","建议"]],u=[["原行号","原始输入","原物种","重复输入首行","同基因首行","权威编号","标准符号"]];for(let o of e.rows){let c=[o.row,o.input,o.speciesInput],d=ls[o.status],x=o.status==="unique",p=x?o.candidates[0]:null;s.push([...c,Xt[o.species]||"待确认",d,p?.symbol,p?.accession,...p?Ve(p):["","",""],p?ps(p):"",o.candidates.length,p?je(p.homologs):"",p?ds(p):"",o.duplicateOf,o.sameGeneAs,[...o.notes,qe[o.status]].filter(Boolean).join(" / "),t.snapshot]);for(let C of[...o.candidates,...o.excluded||[]])if(n.push([o.row,o.input,o.excluded?"物种不符，排除":"范围内",Xt[C.species],C.symbol,C.accession,ps(C),...Ve(C),C.name,C.type,C.homologs.length,C.url]),!o.excluded)for(let m of C.homologs)r.push([o.row,o.input,d,C.symbol,C.accession,Xt[m.species],m.symbol,m.accession,...Ve(m),m.groups.join(" | "),ds(C),m.url]);p&&o.notes.some(C=>/未验证异构体|未核验条目名|数字形态/.test(C))&&a.push([...c,"输入格式待核",p.symbol,o.notes.join(" / ")]),x||a.push([...c,d,je(o.excluded||o.candidates),qe[o.status]]),!x&&!o.candidates.length&&l.push([...c,d,qe[o.status]]),p?.homologs.length>1&&a.push([...c,"同源一对多",je(p.homologs),"保留全部关联，请按研究目的复核"]),p?.evidence.some(C=>["previous","alias"].includes(C.via))&&a.push([...c,"曾用名或别名",p.symbol,"核对来源名称与现行符号"]),(o.duplicateOf||o.sameGeneAs)&&u.push([...c,o.duplicateOf,o.sameGeneAs,p?.accession,p?.symbol])}let f=e.summary,h=[["基因身份证 0.2.1","本批次","说明或原始链接","源文件 SHA-256"],[i.pastedTable?"粘贴表格":"输入文件",i.name,i.inline?"粘贴的原始输入，摘要按 UTF-8 计算":i.pastedTable?"粘贴的文本表格，换行统一为 LF，摘要按 UTF-8 计算，未读取原始公式和格式":"仅提取基因和物种列，原文件不改写",i.hash],["来源工作表",i.sheet||"文本表","输入类型 "+(Ut[i.namespace]||"混合识别")+"，指定物种 "+(Xt[i.species]||"未指定")],["编号列",i.idColumn||"未提供",i.columnKind&&i.columnKind!=="auto"?"按表头限定 "+(Ut[i.columnKind]||i.columnKind):"根据指定类型及编号前缀匹配"],["物种列",i.speciesColumn||"未指定","行内物种与用户指定相冲突时拦截。未指定物种时不按大小写猜物种"],["总行数",f.total,i.inline?"粘贴列表从第 1 行开始，不含表头":i.headerless?"无表头，粘贴区域第 1 行即为数据。列按位置选取。":"唯一匹配、多个候选、未匹配及拦截之和。行号从表头所在的第 1 行开始"],["唯一匹配",f.unique,"只在唯一时填入标准符号，外部数据库缺号时留空"],["多个候选",f.ambiguous,"按稳定编号保留所有候选，详见候选明细"],["未匹配",f.unmatched,"在指定范围内未找到候选"],["拦截",f.blocked,"日期、公式、错误、空白、物种问题或无效输入"],["重复输入",f.duplicateInputs,"同物种输入忽略首尾空白和大小写，不删行"],["同基因重复",f.repeatedGenes,"唯一命中相同权威编号的后续输入，含重复输入"],["同源一对多",f.multiHomology,"只统计唯一匹配行。按 MGI 同源组双向关联，不能推断功能等价"],["未收录同源",f.noHomology,"只统计唯一匹配行。未收录不等同于不存在"],["报告使用","按源行号与原表回连","同源关联来自独立同源组。未匹配不代表基因不存在。复核版本、异构体和日期风险请看逐行备注"],["离线快照",t.snapshot,"人 "+t.human+" 条，小鼠 "+t.mouse+" 条。索引 SHA-256 见右列",t.sha256],["人类来源","HGNC · CC0","https://www.genenames.org/about/license/"],["小鼠和同源来源","MGI · The Jackson Laboratory · CC BY 4.0","https://www.informatics.jax.org/mgihome/other/copyright.shtml"],["整理方法","字段筛选、合并及压缩","https://creativecommons.org/licenses/by/4.0/"],...t.sources.map(o=>[o.file,o.date,o.url,o.sha256])];return Xe([["逐行结果",s],["待复核",a],["候选明细",n],["人鼠同源",r],["未匹配与拦截",l],["重复记录",u],["统计与来源",h]].map(([o,c])=>({name:o,rows:c})))}function gs(){return Xe([{name:"输入",rows:[["基因编号","物种"]],widths:[42,23],textColumns:[0,1],speciesDropDown:!0},{name:"填写说明",widths:[22,62],rows:[["基因身份证 0.2.1","如何填写"],["从哪里开始","请在第一张表「输入」的第二行开始填写，每行一个标识符。不要删除第一行表头。"],["编号列","基因符号、别名、旧名或数据库标识均可。混用数字时，请写 HGNC:11998、MGI:98834 或 GeneID:7157。"],["文本格式","编号列已设为文本。粘贴时请只粘贴值，核对日期和科学计数法。已转成日期的原文无法自动恢复。"],["物种列","按原始基因的物种填写。下拉可选人或小鼠，亦可填 human、mouse、9606 或 10090。留空会按查询指定的物种核对，否则同时查两种。"],["输出","将表保存至本机 DSH 工作区，在对话中要求用基因身份证核对。报告另存，不会回写本表。"],["歧义","请检查候选明细与待复核表。不能把多个候选直接合并成一个基因。"],["示例","第三张表仅供参考。若需试跑示例，请明确指定工作表名为示例。"]]},{name:"示例",widths:[38,18,50],textColumns:[0,1],rows:[["基因编号","物种","说明"],["TP53","人","现行符号"],["P04637","人","UniProt 登录号"],["ENSMUSG00000059552.1","小鼠","保留输入版本，未验证历史版本"],["ABC1","人","多个候选"],["INS","人","一对多同源"],["MGI:98834","小鼠","权威编号"],["1-Mar","人","疑似日期，保留原文供复核"]]}])}async function vs(e){if(!self.crypto?.subtle)throw Error("当前窗口不支持校验离线库，请在 DSH 本机窗口或安全的本地浏览器中打开。");let t=new Uint8Array(await self.crypto.subtle.digest("SHA-256",e));return Array.from(t,i=>i.toString(16).padStart(2,"0")).join("")}async function mr(e){let t=atob(e),i=new Uint8Array(t.length);for(let s=0;s<i.length;s++)i[s]=t.charCodeAt(s);if(await vs(i)!==Yt.sha256)throw Error("数据快照不完整，请重新安装基因身份证。");return new TextDecoder("utf-8",{fatal:!0}).decode(oi(i))}self.onmessage=async({data:e})=>{try{let{mode:t,source:i,options:s,result:n}=e;if(t==="template"||t==="export"){let r=t==="template"?gs():ms(n.data,Yt,n.info);self.postMessage({bytes:r},[r.buffer])}else if(t==="inspect")self.postMessage({metadata:fs(i.bytes,s,!0)});else if(t==="run"){let r=us(Yt,()=>mr(e.index)),a=await vs(i.bytes??new TextEncoder().encode(i.text));self.postMessage({result:await cs(r,i,s,a)})}else throw Error("无法识别的操作。")}catch(t){self.postMessage({error:t.message||"处理未完成，请检查文件。"})}};})();
`],{type:"text/javascript"}));try{L.worker=new Worker(ht)}finally{URL.revokeObjectURL(ht)}L.worker.onerror=()=>se("本地计算线程未能启动。请重新打开面板，或在 DSH 对话里使用基因身份证。"),L.worker.onmessage=({data:K})=>{if(v.current===L){if(K.error)return se(K.error);if(W(),K.result)k.current++,o(K.result);else if(K.metadata){let oe=K.metadata;n({...C,meta:oe,sheet:oe.sheet,idColumn:oe.idColumns.length===1?oe.idColumns[0].header:"",speciesColumn:oe.speciesColumns.length===1?oe.speciesColumns[0]:""})}else if(K.bytes)try{Gn(K.bytes,x),f(x==="export"?"已请求下载全部结果。":"已请求下载空白模板。")}catch{g("下载未能启动，请检查当前窗口的文件下载权限。")}}},L.worker.postMessage(fe)}catch(j){se(j.message||"处理失败。")}}function He(x,C="",L=null){if(!x)return;U({...ne,mode:"file"});let se=x.name.toLowerCase().split(".").at(-1);if(!["xlsx","csv","tsv"].includes(se)){g("请选择 XLSX、CSV 或 TSV 表格。");return}if(!x.size||x.size>12*1024*1024){g("文件为空或大于 12 MiB，请拆分后导入。");return}let j={...ne,mode:"file",format:se,file:x,sheet:C,pasted:L};U(j),A("inspect",j)}function mi(x,C){t.mode==="text"&&(F.current.text=t),y(null),He(x,"",C)}function ct(){t.demo||(t.mode==="file"?F.current.file=t:F.current.text=t,H.current=t.text||t.file?t:F.current.text?.text?F.current.text:null),U(ze),A("run",ze)}function xi(){let x=H.current;H.current=null,U(x),x.file&&!x.meta&&A("inspect",x)}(0,s.useEffect)(()=>(A("run",ze),()=>{v.current?.worker?.terminate(),v.current=null}),[]);let Be=(0,s.useRef)(null);(0,s.useEffect)(()=>{if(!i||t.demo||!Be.current)return;let x=Be.current,C=x.querySelector(".gi-results");if(!C)return;let L=C.getBoundingClientRect().top-x.getBoundingClientRect().top;(L<-2||L>x.clientHeight*.4)&&(x.scrollTop+=L-12)},[i,t.demo]);let ut=t.mode==="text"?!!t.text.trim()&&!M:!!t.meta&&!pt(t);return s.default.createElement("div",{className:"geneid",lang:"zh-CN",ref:Be},s.default.createElement("style",null,pi),s.default.createElement("main",null,s.default.createElement("header",{className:"gi-heading"},s.default.createElement("div",{className:"gi-brand"},s.default.createElement("img",{src:gi,alt:""}),s.default.createElement("h1",null,"基因身份证"),s.default.createElement("span",null,"GeneID")),s.default.createElement("div",{className:"gi-actions"},s.default.createElement("span",{className:"gi-safe"},s.default.createElement(b,{n:"guard",size:16}),"本机处理"),s.default.createElement("button",{disabled:!!r,onClick:()=>A("template")},s.default.createElement(b,{n:"template"}),"下载模板"),s.default.createElement("button",{className:"gi-icon",title:"使用说明与数据来源","aria-label":"使用说明与数据来源",onClick:()=>h(!0)},s.default.createElement(b,{n:"help",size:20})))),s.default.createElement("div",{className:"gi-layout"},s.default.createElement("aside",{className:"gi-aside"},s.default.createElement("section",{className:"gi-card gi-source"},s.default.createElement("header",null,s.default.createElement("h2",null,"输入基因"),t.demo&&H.current?s.default.createElement("button",{className:"gi-link",onClick:xi},s.default.createElement(b,{n:"undo",size:14}),"返回原输入"):s.default.createElement("button",{className:"gi-link",onClick:ct},s.default.createElement(b,{n:"redo",size:14}),"载入示例")),s.default.createElement("div",{className:"gi-toggle"},[["text","粘贴编号","text"],["file","本地表格","table"]].map(([x,C,L])=>s.default.createElement("button",{key:x,"aria-pressed":t.mode===x,onClick:()=>E(x)},s.default.createElement(b,{n:L}),C))),t.mode==="text"?s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"gi-textbox"},s.default.createElement("textarea",{value:t.text,spellCheck:!1,"aria-label":"基因列表",placeholder:`每行一个编号，例如
TP53
HGNC:11998
P04637`,onChange:x=>R({text:x.target.value}),onKeyDown:x=>{(x.ctrlKey||x.metaKey)&&x.key==="Enter"&&ut&&!r&&(x.preventDefault(),A("run"))}}),s.default.createElement("div",null,s.default.createElement("span",null,Pe(J)," 行 · 每行一个编号"),s.default.createElement("button",{className:"gi-link",disabled:!t.text,onClick:()=>{H.current=null,F.current.text=ne,U(ne)}},"清空"))),M&&s.default.createElement("div",{className:"gi-paste-detected"},s.default.createElement("span",null,"检测到多列，请确认首行是否为表头。"),s.default.createElement("button",{className:"gi-paste-action",onClick:()=>y({text:t.text})},s.default.createElement(b,{n:"table"}),"按表格选列")),/[，,;；、\t]/.test(t.text)&&s.default.createElement("button",{className:"gi-link gi-split",onClick:()=>R({text:t.text.replace(/[ \t]*[,，;；、\t][ \t]*/g,`
`)})},"将逗号、分号或制表符拆成多行")):s.default.createElement(Xn,{job:t,edit:R,selectFile:He,openPaste:y,busy:r,inspect:He,clear:()=>{H.current=null,F.current.file={...ne,mode:"file"},U(F.current.file)}}),s.default.createElement("fieldset",null,s.default.createElement("legend",null,"输入物种"),s.default.createElement("div",{className:"gi-toggle gi-spec"},[["auto","自动"],["human","人"],["mouse","小鼠"]].map(([x,C])=>s.default.createElement("button",{key:x,"aria-pressed":t.species===x,onClick:()=>{t.species!==x&&R({species:x})}},C)))),s.default.createElement("label",{className:"gi-field"},"编号类型",s.default.createElement("select",{value:t.namespace,onChange:x=>R({namespace:x.target.value})},s.default.createElement("option",{value:"auto"},"自动识别"),Object.entries(Q).map(([x,C])=>s.default.createElement("option",{key:x,value:x},C)))),r?s.default.createElement("button",{className:"gi-primary",onClick:W},s.default.createElement(b,{n:"pause"}),ci[r]," · 取消"):s.default.createElement("button",{className:"gi-primary",title:t.mode==="text"?"Ctrl + Enter 开始核对":"开始核对",disabled:!ut,onClick:()=>A("run")},s.default.createElement(b,{n:"search",size:18}),"开始核对"),l&&s.default.createElement("div",{className:"gi-error",role:"alert"},l),m&&s.default.createElement("div",{className:"gi-notice",role:"status"},m)),s.default.createElement("div",{className:"gi-offline"},s.default.createElement("div",null,s.default.createElement(b,{n:"guard",size:17}),s.default.createElement("b",null,"数据与隐私")),s.default.createElement("p",null,"面板离线核对，输入不发送给模型。"),s.default.createElement("button",{className:"gi-link",onClick:()=>h(!0)},s.default.createElement(b,{n:"disk",size:14}),"查看快照与来源",s.default.createElement(b,{n:"right",size:13})))),s.default.createElement(Un,{key:i?k.current:"none",data:i?.data,busy:r,job:t,exportAll:()=>A("export"),showSample:ct})),s.default.createElement("footer",{className:"gi-end"},s.default.createElement("span",null,"HGNC ",z.sources[0].date,"　·　MGI ",z.sources[1].date),s.default.createElement("span",null,"GeneID 0.2.1　·　仅供科研"))),p&&s.default.createElement(ei,{close:()=>h(!1)}),w&&s.default.createElement(oi,{seed:w,close:()=>y(null),apply:mi}))}var hi={meta:{title:"基因身份证",description:"GeneID · 离线核对人和小鼠的基因符号、别名与数据库编号，交互查看同源候选并导出身份卡及七表 Excel。"}};var fi={meta:{title:"GeneID",description:"Check human and mouse gene symbols, identifiers and homology candidates offline. Explore relationships and export gene cards or an Excel workbook."}};var he="geneid",Vn=["slots","locale","layout"];function Wn(){return Ce.default.createElement("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round","aria-hidden":"true"},Ce.default.createElement("rect",{x:"1.6",y:"4",width:"20.8",height:"16",rx:"3.4"}),Ce.default.createElement("path",{d:"M6 7.5C6 12.5 11 11.5 11 16.5M11 7.5C11 12.5 6 11.5 6 16.5M15 9h3.5M15 12h3.5M15 15h2"}))}function jn(e){e.effect(()=>e.locale.register(he,{zh:{panel:hi.meta.title},en:{panel:fi.meta.title}}),"geneid locale");let t=e.locale.bind(he);e.slots.inject("main",()=>e.slots.register({name:"main",key:he,locale:he},()=>Ce.default.createElement(ui,{load:__GENEID_LOAD__}))),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:he,locale:he,order:19,label:()=>t("panel")},Wn))}
;return module.exports},meta:()=>({})});
