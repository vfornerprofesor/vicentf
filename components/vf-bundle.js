/* GENERAT per scripts/build-bundle.sh — NO EDITES aquest fitxer:
   edita components/vf-*.js i torna a executar l'script. */
;/* ---- scripts/highlight/highlight.min.js ---- */
/*!
  Highlight.js v11.7.0 (git: 82688fad18)
  (c) 2006-2022 undefined and other contributors
  License: BSD-3-Clause
 */
var hljs=function(){"use strict";var e={exports:{}};function t(e){
return e instanceof Map?e.clear=e.delete=e.set=()=>{
throw Error("map is read-only")}:e instanceof Set&&(e.add=e.clear=e.delete=()=>{
throw Error("set is read-only")
}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach((n=>{var i=e[n]
;"object"!=typeof i||Object.isFrozen(i)||t(i)})),e}
e.exports=t,e.exports.default=t;class n{constructor(e){
void 0===e.data&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}
ignoreMatch(){this.isMatchIgnored=!0}}function i(e){
return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")
}function r(e,...t){const n=Object.create(null);for(const t in e)n[t]=e[t]
;return t.forEach((e=>{for(const t in e)n[t]=e[t]})),n}
const s=e=>!!e.scope||e.sublanguage&&e.language;class o{constructor(e,t){
this.buffer="",this.classPrefix=t.classPrefix,e.walk(this)}addText(e){
this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=""
;t=e.sublanguage?"language-"+e.language:((e,{prefix:t})=>{if(e.includes(".")){
const n=e.split(".")
;return[`${t}${n.shift()}`,...n.map(((e,t)=>`${e}${"_".repeat(t+1)}`))].join(" ")
}return`${t}${e}`})(e.scope,{prefix:this.classPrefix}),this.span(t)}
closeNode(e){s(e)&&(this.buffer+="</span>")}value(){return this.buffer}span(e){
this.buffer+=`<span class="${e}">`}}const a=(e={})=>{const t={children:[]}
;return Object.assign(t,e),t};class c{constructor(){
this.rootNode=a(),this.stack=[this.rootNode]}get top(){
return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){
this.top.children.push(e)}openNode(e){const t=a({scope:e})
;this.add(t),this.stack.push(t)}closeNode(){
if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){
for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}
walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){
return"string"==typeof t?e.addText(t):t.children&&(e.openNode(t),
t.children.forEach((t=>this._walk(e,t))),e.closeNode(t)),e}static _collapse(e){
"string"!=typeof e&&e.children&&(e.children.every((e=>"string"==typeof e))?e.children=[e.children.join("")]:e.children.forEach((e=>{
c._collapse(e)})))}}class l extends c{constructor(e){super(),this.options=e}
addKeyword(e,t){""!==e&&(this.openNode(t),this.addText(e),this.closeNode())}
addText(e){""!==e&&this.add(e)}addSublanguage(e,t){const n=e.root
;n.sublanguage=!0,n.language=t,this.add(n)}toHTML(){
return new o(this,this.options).value()}finalize(){return!0}}function g(e){
return e?"string"==typeof e?e:e.source:null}function d(e){return p("(?=",e,")")}
function u(e){return p("(?:",e,")*")}function h(e){return p("(?:",e,")?")}
function p(...e){return e.map((e=>g(e))).join("")}function f(...e){const t=(e=>{
const t=e[e.length-1]
;return"object"==typeof t&&t.constructor===Object?(e.splice(e.length-1,1),t):{}
})(e);return"("+(t.capture?"":"?:")+e.map((e=>g(e))).join("|")+")"}
function b(e){return RegExp(e.toString()+"|").exec("").length-1}
const m=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./
;function E(e,{joinWith:t}){let n=0;return e.map((e=>{n+=1;const t=n
;let i=g(e),r="";for(;i.length>0;){const e=m.exec(i);if(!e){r+=i;break}
r+=i.substring(0,e.index),
i=i.substring(e.index+e[0].length),"\\"===e[0][0]&&e[1]?r+="\\"+(Number(e[1])+t):(r+=e[0],
"("===e[0]&&n++)}return r})).map((e=>`(${e})`)).join(t)}
const x="[a-zA-Z]\\w*",w="[a-zA-Z_]\\w*",y="\\b\\d+(\\.\\d+)?",_="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",O="\\b(0b[01]+)",v={
begin:"\\\\[\\s\\S]",relevance:0},N={scope:"string",begin:"'",end:"'",
illegal:"\\n",contains:[v]},k={scope:"string",begin:'"',end:'"',illegal:"\\n",
contains:[v]},M=(e,t,n={})=>{const i=r({scope:"comment",begin:e,end:t,
contains:[]},n);i.contains.push({scope:"doctag",
begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0})
;const s=f("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/)
;return i.contains.push({begin:p(/[ ]+/,"(",s,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),i
},S=M("//","$"),R=M("/\\*","\\*/"),j=M("#","$");var A=Object.freeze({
__proto__:null,MATCH_NOTHING_RE:/\b\B/,IDENT_RE:x,UNDERSCORE_IDENT_RE:w,
NUMBER_RE:y,C_NUMBER_RE:_,BINARY_NUMBER_RE:O,
RE_STARTERS_RE:"!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
SHEBANG:(e={})=>{const t=/^#![ ]*\//
;return e.binary&&(e.begin=p(t,/.*\b/,e.binary,/\b.*/)),r({scope:"meta",begin:t,
end:/$/,relevance:0,"on:begin":(e,t)=>{0!==e.index&&t.ignoreMatch()}},e)},
BACKSLASH_ESCAPE:v,APOS_STRING_MODE:N,QUOTE_STRING_MODE:k,PHRASAL_WORDS_MODE:{
begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
},COMMENT:M,C_LINE_COMMENT_MODE:S,C_BLOCK_COMMENT_MODE:R,HASH_COMMENT_MODE:j,
NUMBER_MODE:{scope:"number",begin:y,relevance:0},C_NUMBER_MODE:{scope:"number",
begin:_,relevance:0},BINARY_NUMBER_MODE:{scope:"number",begin:O,relevance:0},
REGEXP_MODE:{begin:/(?=\/[^/\n]*\/)/,contains:[{scope:"regexp",begin:/\//,
end:/\/[gimuy]*/,illegal:/\n/,contains:[v,{begin:/\[/,end:/\]/,relevance:0,
contains:[v]}]}]},TITLE_MODE:{scope:"title",begin:x,relevance:0},
UNDERSCORE_TITLE_MODE:{scope:"title",begin:w,relevance:0},METHOD_GUARD:{
begin:"\\.\\s*[a-zA-Z_]\\w*",relevance:0},END_SAME_AS_BEGIN:e=>Object.assign(e,{
"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{
t.data._beginMatch!==e[1]&&t.ignoreMatch()}})});function I(e,t){
"."===e.input[e.index-1]&&t.ignoreMatch()}function T(e,t){
void 0!==e.className&&(e.scope=e.className,delete e.className)}function L(e,t){
t&&e.beginKeywords&&(e.begin="\\b("+e.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",
e.__beforeBegin=I,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,
void 0===e.relevance&&(e.relevance=0))}function B(e,t){
Array.isArray(e.illegal)&&(e.illegal=f(...e.illegal))}function D(e,t){
if(e.match){
if(e.begin||e.end)throw Error("begin & end are not supported with match")
;e.begin=e.match,delete e.match}}function H(e,t){
void 0===e.relevance&&(e.relevance=1)}const P=(e,t)=>{if(!e.beforeMatch)return
;if(e.starts)throw Error("beforeMatch cannot be used with starts")
;const n=Object.assign({},e);Object.keys(e).forEach((t=>{delete e[t]
})),e.keywords=n.keywords,e.begin=p(n.beforeMatch,d(n.begin)),e.starts={
relevance:0,contains:[Object.assign(n,{endsParent:!0})]
},e.relevance=0,delete n.beforeMatch
},C=["of","and","for","in","not","or","if","then","parent","list","value"]
;function $(e,t,n="keyword"){const i=Object.create(null)
;return"string"==typeof e?r(n,e.split(" ")):Array.isArray(e)?r(n,e):Object.keys(e).forEach((n=>{
Object.assign(i,$(e[n],t,n))})),i;function r(e,n){
t&&(n=n.map((e=>e.toLowerCase()))),n.forEach((t=>{const n=t.split("|")
;i[n[0]]=[e,U(n[0],n[1])]}))}}function U(e,t){
return t?Number(t):(e=>C.includes(e.toLowerCase()))(e)?0:1}const z={},K=e=>{
console.error(e)},W=(e,...t)=>{console.log("WARN: "+e,...t)},X=(e,t)=>{
z[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),z[`${e}/${t}`]=!0)
},G=Error();function Z(e,t,{key:n}){let i=0;const r=e[n],s={},o={}
;for(let e=1;e<=t.length;e++)o[e+i]=r[e],s[e+i]=!0,i+=b(t[e-1])
;e[n]=o,e[n]._emit=s,e[n]._multi=!0}function F(e){(e=>{
e.scope&&"object"==typeof e.scope&&null!==e.scope&&(e.beginScope=e.scope,
delete e.scope)})(e),"string"==typeof e.beginScope&&(e.beginScope={
_wrap:e.beginScope}),"string"==typeof e.endScope&&(e.endScope={_wrap:e.endScope
}),(e=>{if(Array.isArray(e.begin)){
if(e.skip||e.excludeBegin||e.returnBegin)throw K("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),
G
;if("object"!=typeof e.beginScope||null===e.beginScope)throw K("beginScope must be object"),
G;Z(e,e.begin,{key:"beginScope"}),e.begin=E(e.begin,{joinWith:""})}})(e),(e=>{
if(Array.isArray(e.end)){
if(e.skip||e.excludeEnd||e.returnEnd)throw K("skip, excludeEnd, returnEnd not compatible with endScope: {}"),
G
;if("object"!=typeof e.endScope||null===e.endScope)throw K("endScope must be object"),
G;Z(e,e.end,{key:"endScope"}),e.end=E(e.end,{joinWith:""})}})(e)}function V(e){
function t(t,n){
return RegExp(g(t),"m"+(e.case_insensitive?"i":"")+(e.unicodeRegex?"u":"")+(n?"g":""))
}class n{constructor(){
this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}
addRule(e,t){
t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),
this.matchAt+=b(e)+1}compile(){0===this.regexes.length&&(this.exec=()=>null)
;const e=this.regexes.map((e=>e[1]));this.matcherRe=t(E(e,{joinWith:"|"
}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex
;const t=this.matcherRe.exec(e);if(!t)return null
;const n=t.findIndex(((e,t)=>t>0&&void 0!==e)),i=this.matchIndexes[n]
;return t.splice(0,n),Object.assign(t,i)}}class i{constructor(){
this.rules=[],this.multiRegexes=[],
this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){
if(this.multiRegexes[e])return this.multiRegexes[e];const t=new n
;return this.rules.slice(e).forEach((([e,n])=>t.addRule(e,n))),
t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){
return 0!==this.regexIndex}considerAll(){this.regexIndex=0}addRule(e,t){
this.rules.push([e,t]),"begin"===t.type&&this.count++}exec(e){
const t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex
;let n=t.exec(e)
;if(this.resumingScanAtSamePosition())if(n&&n.index===this.lastIndex);else{
const t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}
return n&&(this.regexIndex+=n.position+1,
this.regexIndex===this.count&&this.considerAll()),n}}
if(e.compilerExtensions||(e.compilerExtensions=[]),
e.contains&&e.contains.includes("self"))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.")
;return e.classNameAliases=r(e.classNameAliases||{}),function n(s,o){const a=s
;if(s.isCompiled)return a
;[T,D,F,P].forEach((e=>e(s,o))),e.compilerExtensions.forEach((e=>e(s,o))),
s.__beforeBegin=null,[L,B,H].forEach((e=>e(s,o))),s.isCompiled=!0;let c=null
;return"object"==typeof s.keywords&&s.keywords.$pattern&&(s.keywords=Object.assign({},s.keywords),
c=s.keywords.$pattern,
delete s.keywords.$pattern),c=c||/\w+/,s.keywords&&(s.keywords=$(s.keywords,e.case_insensitive)),
a.keywordPatternRe=t(c,!0),
o&&(s.begin||(s.begin=/\B|\b/),a.beginRe=t(a.begin),s.end||s.endsWithParent||(s.end=/\B|\b/),
s.end&&(a.endRe=t(a.end)),
a.terminatorEnd=g(a.end)||"",s.endsWithParent&&o.terminatorEnd&&(a.terminatorEnd+=(s.end?"|":"")+o.terminatorEnd)),
s.illegal&&(a.illegalRe=t(s.illegal)),
s.contains||(s.contains=[]),s.contains=[].concat(...s.contains.map((e=>(e=>(e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map((t=>r(e,{
variants:null},t)))),e.cachedVariants?e.cachedVariants:q(e)?r(e,{
starts:e.starts?r(e.starts):null
}):Object.isFrozen(e)?r(e):e))("self"===e?s:e)))),s.contains.forEach((e=>{n(e,a)
})),s.starts&&n(s.starts,o),a.matcher=(e=>{const t=new i
;return e.contains.forEach((e=>t.addRule(e.begin,{rule:e,type:"begin"
}))),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:"end"
}),e.illegal&&t.addRule(e.illegal,{type:"illegal"}),t})(a),a}(e)}function q(e){
return!!e&&(e.endsWithParent||q(e.starts))}class J extends Error{
constructor(e,t){super(e),this.name="HTMLInjectionError",this.html=t}}
const Y=i,Q=r,ee=Symbol("nomatch");var te=(t=>{
const i=Object.create(null),r=Object.create(null),s=[];let o=!0
;const a="Could not find the language '{}', did you forget to load/include a language module?",c={
disableAutodetect:!0,name:"Plain text",contains:[]};let g={
ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,
languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",
cssSelector:"pre code",languages:null,__emitter:l};function b(e){
return g.noHighlightRe.test(e)}function m(e,t,n){let i="",r=""
;"object"==typeof t?(i=e,
n=t.ignoreIllegals,r=t.language):(X("10.7.0","highlight(lang, code, ...args) has been deprecated."),
X("10.7.0","Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"),
r=e,i=t),void 0===n&&(n=!0);const s={code:i,language:r};k("before:highlight",s)
;const o=s.result?s.result:E(s.language,s.code,n)
;return o.code=s.code,k("after:highlight",o),o}function E(e,t,r,s){
const c=Object.create(null);function l(){if(!N.keywords)return void M.addText(S)
;let e=0;N.keywordPatternRe.lastIndex=0;let t=N.keywordPatternRe.exec(S),n=""
;for(;t;){n+=S.substring(e,t.index)
;const r=y.case_insensitive?t[0].toLowerCase():t[0],s=(i=r,N.keywords[i]);if(s){
const[e,i]=s
;if(M.addText(n),n="",c[r]=(c[r]||0)+1,c[r]<=7&&(R+=i),e.startsWith("_"))n+=t[0];else{
const n=y.classNameAliases[e]||e;M.addKeyword(t[0],n)}}else n+=t[0]
;e=N.keywordPatternRe.lastIndex,t=N.keywordPatternRe.exec(S)}var i
;n+=S.substring(e),M.addText(n)}function d(){null!=N.subLanguage?(()=>{
if(""===S)return;let e=null;if("string"==typeof N.subLanguage){
if(!i[N.subLanguage])return void M.addText(S)
;e=E(N.subLanguage,S,!0,k[N.subLanguage]),k[N.subLanguage]=e._top
}else e=x(S,N.subLanguage.length?N.subLanguage:null)
;N.relevance>0&&(R+=e.relevance),M.addSublanguage(e._emitter,e.language)
})():l(),S=""}function u(e,t){let n=1;const i=t.length-1;for(;n<=i;){
if(!e._emit[n]){n++;continue}const i=y.classNameAliases[e[n]]||e[n],r=t[n]
;i?M.addKeyword(r,i):(S=r,l(),S=""),n++}}function h(e,t){
return e.scope&&"string"==typeof e.scope&&M.openNode(y.classNameAliases[e.scope]||e.scope),
e.beginScope&&(e.beginScope._wrap?(M.addKeyword(S,y.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),
S=""):e.beginScope._multi&&(u(e.beginScope,t),S="")),N=Object.create(e,{parent:{
value:N}}),N}function p(e,t,i){let r=((e,t)=>{const n=e&&e.exec(t)
;return n&&0===n.index})(e.endRe,i);if(r){if(e["on:end"]){const i=new n(e)
;e["on:end"](t,i),i.isMatchIgnored&&(r=!1)}if(r){
for(;e.endsParent&&e.parent;)e=e.parent;return e}}
if(e.endsWithParent)return p(e.parent,t,i)}function f(e){
return 0===N.matcher.regexIndex?(S+=e[0],1):(I=!0,0)}function b(e){
const n=e[0],i=t.substring(e.index),r=p(N,e,i);if(!r)return ee;const s=N
;N.endScope&&N.endScope._wrap?(d(),
M.addKeyword(n,N.endScope._wrap)):N.endScope&&N.endScope._multi?(d(),
u(N.endScope,e)):s.skip?S+=n:(s.returnEnd||s.excludeEnd||(S+=n),
d(),s.excludeEnd&&(S=n));do{
N.scope&&M.closeNode(),N.skip||N.subLanguage||(R+=N.relevance),N=N.parent
}while(N!==r.parent);return r.starts&&h(r.starts,e),s.returnEnd?0:n.length}
let m={};function w(i,s){const a=s&&s[0];if(S+=i,null==a)return d(),0
;if("begin"===m.type&&"end"===s.type&&m.index===s.index&&""===a){
if(S+=t.slice(s.index,s.index+1),!o){const t=Error(`0 width match regex (${e})`)
;throw t.languageName=e,t.badRule=m.rule,t}return 1}
if(m=s,"begin"===s.type)return(e=>{
const t=e[0],i=e.rule,r=new n(i),s=[i.__beforeBegin,i["on:begin"]]
;for(const n of s)if(n&&(n(e,r),r.isMatchIgnored))return f(t)
;return i.skip?S+=t:(i.excludeBegin&&(S+=t),
d(),i.returnBegin||i.excludeBegin||(S=t)),h(i,e),i.returnBegin?0:t.length})(s)
;if("illegal"===s.type&&!r){
const e=Error('Illegal lexeme "'+a+'" for mode "'+(N.scope||"<unnamed>")+'"')
;throw e.mode=N,e}if("end"===s.type){const e=b(s);if(e!==ee)return e}
if("illegal"===s.type&&""===a)return 1
;if(A>1e5&&A>3*s.index)throw Error("potential infinite loop, way more iterations than matches")
;return S+=a,a.length}const y=O(e)
;if(!y)throw K(a.replace("{}",e)),Error('Unknown language: "'+e+'"')
;const _=V(y);let v="",N=s||_;const k={},M=new g.__emitter(g);(()=>{const e=[]
;for(let t=N;t!==y;t=t.parent)t.scope&&e.unshift(t.scope)
;e.forEach((e=>M.openNode(e)))})();let S="",R=0,j=0,A=0,I=!1;try{
for(N.matcher.considerAll();;){
A++,I?I=!1:N.matcher.considerAll(),N.matcher.lastIndex=j
;const e=N.matcher.exec(t);if(!e)break;const n=w(t.substring(j,e.index),e)
;j=e.index+n}
return w(t.substring(j)),M.closeAllNodes(),M.finalize(),v=M.toHTML(),{
language:e,value:v,relevance:R,illegal:!1,_emitter:M,_top:N}}catch(n){
if(n.message&&n.message.includes("Illegal"))return{language:e,value:Y(t),
illegal:!0,relevance:0,_illegalBy:{message:n.message,index:j,
context:t.slice(j-100,j+100),mode:n.mode,resultSoFar:v},_emitter:M};if(o)return{
language:e,value:Y(t),illegal:!1,relevance:0,errorRaised:n,_emitter:M,_top:N}
;throw n}}function x(e,t){t=t||g.languages||Object.keys(i);const n=(e=>{
const t={value:Y(e),illegal:!1,relevance:0,_top:c,_emitter:new g.__emitter(g)}
;return t._emitter.addText(e),t})(e),r=t.filter(O).filter(N).map((t=>E(t,e,!1)))
;r.unshift(n);const s=r.sort(((e,t)=>{
if(e.relevance!==t.relevance)return t.relevance-e.relevance
;if(e.language&&t.language){if(O(e.language).supersetOf===t.language)return 1
;if(O(t.language).supersetOf===e.language)return-1}return 0})),[o,a]=s,l=o
;return l.secondBest=a,l}function w(e){let t=null;const n=(e=>{
let t=e.className+" ";t+=e.parentNode?e.parentNode.className:""
;const n=g.languageDetectRe.exec(t);if(n){const t=O(n[1])
;return t||(W(a.replace("{}",n[1])),
W("Falling back to no-highlight mode for this block.",e)),t?n[1]:"no-highlight"}
return t.split(/\s+/).find((e=>b(e)||O(e)))})(e);if(b(n))return
;if(k("before:highlightElement",{el:e,language:n
}),e.children.length>0&&(g.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),
console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),
console.warn("The element with unescaped HTML:"),
console.warn(e)),g.throwUnescapedHTML))throw new J("One of your code blocks includes unescaped HTML.",e.innerHTML)
;t=e;const i=t.textContent,s=n?m(i,{language:n,ignoreIllegals:!0}):x(i)
;e.innerHTML=s.value,((e,t,n)=>{const i=t&&r[t]||n
;e.classList.add("hljs"),e.classList.add("language-"+i)
})(e,n,s.language),e.result={language:s.language,re:s.relevance,
relevance:s.relevance},s.secondBest&&(e.secondBest={
language:s.secondBest.language,relevance:s.secondBest.relevance
}),k("after:highlightElement",{el:e,result:s,text:i})}let y=!1;function _(){
"loading"!==document.readyState?document.querySelectorAll(g.cssSelector).forEach(w):y=!0
}function O(e){return e=(e||"").toLowerCase(),i[e]||i[r[e]]}
function v(e,{languageName:t}){"string"==typeof e&&(e=[e]),e.forEach((e=>{
r[e.toLowerCase()]=t}))}function N(e){const t=O(e)
;return t&&!t.disableAutodetect}function k(e,t){const n=e;s.forEach((e=>{
e[n]&&e[n](t)}))}
"undefined"!=typeof window&&window.addEventListener&&window.addEventListener("DOMContentLoaded",(()=>{
y&&_()}),!1),Object.assign(t,{highlight:m,highlightAuto:x,highlightAll:_,
highlightElement:w,
highlightBlock:e=>(X("10.7.0","highlightBlock will be removed entirely in v12.0"),
X("10.7.0","Please use highlightElement now."),w(e)),configure:e=>{g=Q(g,e)},
initHighlighting:()=>{
_(),X("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")},
initHighlightingOnLoad:()=>{
_(),X("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
},registerLanguage:(e,n)=>{let r=null;try{r=n(t)}catch(t){
if(K("Language definition for '{}' could not be registered.".replace("{}",e)),
!o)throw t;K(t),r=c}
r.name||(r.name=e),i[e]=r,r.rawDefinition=n.bind(null,t),r.aliases&&v(r.aliases,{
languageName:e})},unregisterLanguage:e=>{delete i[e]
;for(const t of Object.keys(r))r[t]===e&&delete r[t]},
listLanguages:()=>Object.keys(i),getLanguage:O,registerAliases:v,
autoDetection:N,inherit:Q,addPlugin:e=>{(e=>{
e["before:highlightBlock"]&&!e["before:highlightElement"]&&(e["before:highlightElement"]=t=>{
e["before:highlightBlock"](Object.assign({block:t.el},t))
}),e["after:highlightBlock"]&&!e["after:highlightElement"]&&(e["after:highlightElement"]=t=>{
e["after:highlightBlock"](Object.assign({block:t.el},t))})})(e),s.push(e)}
}),t.debugMode=()=>{o=!1},t.safeMode=()=>{o=!0
},t.versionString="11.7.0",t.regex={concat:p,lookahead:d,either:f,optional:h,
anyNumberOfTimes:u};for(const t in A)"object"==typeof A[t]&&e.exports(A[t])
;return Object.assign(t,A),t})({});return te}()
;"object"==typeof exports&&"undefined"!=typeof module&&(module.exports=hljs);/*! `makefile` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const i={className:"variable",
variants:[{begin:"\\$\\("+e.UNDERSCORE_IDENT_RE+"\\)",
contains:[e.BACKSLASH_ESCAPE]},{begin:/\$[@%<?\^\+\*]/}]},a={className:"string",
begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,i]},n={className:"variable",
begin:/\$\([\w-]+\s/,end:/\)/,keywords:{
built_in:"subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value"
},contains:[i]},s={begin:"^"+e.UNDERSCORE_IDENT_RE+"\\s*(?=[:+?]?=)"},r={
className:"section",begin:/^[^\s]+:/,end:/$/,contains:[i]};return{
name:"Makefile",aliases:["mk","mak","make"],keywords:{$pattern:/[\w-]+/,
keyword:"define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath"
},contains:[e.HASH_COMMENT_MODE,i,a,n,s,{className:"meta",begin:/^\.PHONY:/,
end:/$/,keywords:{$pattern:/[\.\w]+/,keyword:".PHONY"}},r]}}})()
;hljs.registerLanguage("makefile",e)})();/*! `kotlin` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;var e="\\.([0-9](_*[0-9])*)",n="[0-9a-fA-F](_*[0-9a-fA-F])*",a={
className:"number",variants:[{
begin:`(\\b([0-9](_*[0-9])*)((${e})|\\.)?|(${e}))[eE][+-]?([0-9](_*[0-9])*)[fFdD]?\\b`
},{begin:`\\b([0-9](_*[0-9])*)((${e})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{
begin:`(${e})[fFdD]?\\b`},{begin:"\\b([0-9](_*[0-9])*)[fFdD]\\b"},{
begin:`\\b0[xX]((${n})\\.?|(${n})?\\.(${n}))[pP][+-]?([0-9](_*[0-9])*)[fFdD]?\\b`
},{begin:"\\b(0|[1-9](_*[0-9])*)[lL]?\\b"},{begin:`\\b0[xX](${n})[lL]?\\b`},{
begin:"\\b0(_*[0-7])*[lL]?\\b"},{begin:"\\b0[bB][01](_*[01])*[lL]?\\b"}],
relevance:0};return e=>{const n={
keyword:"abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
built_in:"Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
literal:"true false null"},i={className:"symbol",begin:e.UNDERSCORE_IDENT_RE+"@"
},s={className:"subst",begin:/\$\{/,end:/\}/,contains:[e.C_NUMBER_MODE]},t={
className:"variable",begin:"\\$"+e.UNDERSCORE_IDENT_RE},r={className:"string",
variants:[{begin:'"""',end:'"""(?=[^"])',contains:[t,s]},{begin:"'",end:"'",
illegal:/\n/,contains:[e.BACKSLASH_ESCAPE]},{begin:'"',end:'"',illegal:/\n/,
contains:[e.BACKSLASH_ESCAPE,t,s]}]};s.contains.push(r);const l={
className:"meta",
begin:"@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*"+e.UNDERSCORE_IDENT_RE+")?"
},c={className:"meta",begin:"@"+e.UNDERSCORE_IDENT_RE,contains:[{begin:/\(/,
end:/\)/,contains:[e.inherit(r,{className:"string"}),"self"]}]
},o=a,b=e.COMMENT("/\\*","\\*/",{contains:[e.C_BLOCK_COMMENT_MODE]}),E={
variants:[{className:"type",begin:e.UNDERSCORE_IDENT_RE},{begin:/\(/,end:/\)/,
contains:[]}]},d=E;return d.variants[1].contains=[E],E.variants[1].contains=[d],
{name:"Kotlin",aliases:["kt","kts"],keywords:n,
contains:[e.COMMENT("/\\*\\*","\\*/",{relevance:0,contains:[{className:"doctag",
begin:"@[A-Za-z]+"}]}),e.C_LINE_COMMENT_MODE,b,{className:"keyword",
begin:/\b(break|continue|return|this)\b/,starts:{contains:[{className:"symbol",
begin:/@\w+/}]}},i,l,c,{className:"function",beginKeywords:"fun",end:"[(]|$",
returnBegin:!0,excludeEnd:!0,keywords:n,relevance:5,contains:[{
begin:e.UNDERSCORE_IDENT_RE+"\\s*\\(",returnBegin:!0,relevance:0,
contains:[e.UNDERSCORE_TITLE_MODE]},{className:"type",begin:/</,end:/>/,
keywords:"reified",relevance:0},{className:"params",begin:/\(/,end:/\)/,
endsParent:!0,keywords:n,relevance:0,contains:[{begin:/:/,end:/[=,\/]/,
endsWithParent:!0,contains:[E,e.C_LINE_COMMENT_MODE,b],relevance:0
},e.C_LINE_COMMENT_MODE,b,l,c,r,e.C_NUMBER_MODE]},b]},{
begin:[/class|interface|trait/,/\s+/,e.UNDERSCORE_IDENT_RE],beginScope:{
3:"title.class"},keywords:"class interface trait",end:/[:\{(]|$/,excludeEnd:!0,
illegal:"extends implements",contains:[{
beginKeywords:"public protected internal private constructor"
},e.UNDERSCORE_TITLE_MODE,{className:"type",begin:/</,end:/>/,excludeBegin:!0,
excludeEnd:!0,relevance:0},{className:"type",begin:/[,:]\s*/,end:/[<\(,){\s]|$/,
excludeBegin:!0,returnEnd:!0},l,c]},r,{className:"meta",begin:"^#!/usr/bin/env",
end:"$",illegal:"\n"},o]}}})();hljs.registerLanguage("kotlin",e)})();/*! `bash` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const s=e.regex,t={},n={begin:/\$\{/,
end:/\}/,contains:["self",{begin:/:-/,contains:[t]}]};Object.assign(t,{
className:"variable",variants:[{
begin:s.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},n]});const a={
className:"subst",begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},i={
begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,
end:/(\w+)/,className:"string"})]}},c={className:"string",begin:/"/,end:/"/,
contains:[e.BACKSLASH_ESCAPE,t,a]};a.contains.push(c);const o={begin:/\$?\(\(/,
end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},e.NUMBER_MODE,t]
},r=e.SHEBANG({binary:"(fish|bash|zsh|sh|csh|ksh|tcsh|dash|scsh)",relevance:10
}),l={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,
contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0};return{
name:"Bash",aliases:["sh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,
keyword:["if","then","else","elif","fi","for","while","in","do","done","case","esac","function"],
literal:["true","false"],
built_in:["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset","alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","type","typeset","ulimit","unalias","set","shopt","autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp","chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"]
},contains:[r,e.SHEBANG(),l,o,e.HASH_COMMENT_MODE,i,{match:/(\/[a-z._-]+)+/},c,{
className:"",begin:/\\"/},{className:"string",begin:/'/,end:/'/},t]}}})()
;hljs.registerLanguage("bash",e)})();/*! `lua` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const t="\\[=*\\[",a="\\]=*\\]",n={
begin:t,end:a,contains:["self"]
},o=[e.COMMENT("--(?!\\[=*\\[)","$"),e.COMMENT("--\\[=*\\[",a,{contains:[n],
relevance:10})];return{name:"Lua",keywords:{$pattern:e.UNDERSCORE_IDENT_RE,
literal:"true false nil",
keyword:"and break do else elseif end for goto if in local not or repeat return then until while",
built_in:"_G _ENV _VERSION __index __newindex __mode __call __metatable __tostring __len __gc __add __sub __mul __div __mod __pow __concat __unm __eq __lt __le assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall arg self coroutine resume yield status wrap create running debug getupvalue debug sethook getmetatable gethook setmetatable setlocal traceback setfenv getinfo setupvalue getlocal getregistry getfenv io lines write close flush open output type read stderr stdin input stdout popen tmpfile math log max acos huge ldexp pi cos tanh pow deg tan cosh sinh random randomseed frexp ceil floor rad abs sqrt modf asin min mod fmod log10 atan2 exp sin atan os exit setlocale date getenv difftime remove time clock tmpname rename execute package preload loadlib loaded loaders cpath config path seeall string sub upper len gfind rep find match char dump gmatch reverse byte format gsub lower table setn insert getn foreachi maxn foreach concat sort remove"
},contains:o.concat([{className:"function",beginKeywords:"function",end:"\\)",
contains:[e.inherit(e.TITLE_MODE,{
begin:"([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*"}),{className:"params",
begin:"\\(",endsWithParent:!0,contains:o}].concat(o)
},e.C_NUMBER_MODE,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{className:"string",
begin:t,end:a,contains:[n],relevance:5}])}}})();hljs.registerLanguage("lua",e)
})();/*! `scss` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;const e=["a","abbr","address","article","aside","audio","b","blockquote","body","button","canvas","caption","cite","code","dd","del","details","dfn","div","dl","dt","em","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","html","i","iframe","img","input","ins","kbd","label","legend","li","main","mark","menu","nav","object","ol","p","q","quote","samp","section","span","strong","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","ul","var","video"],r=["any-hover","any-pointer","aspect-ratio","color","color-gamut","color-index","device-aspect-ratio","device-height","device-width","display-mode","forced-colors","grid","height","hover","inverted-colors","monochrome","orientation","overflow-block","overflow-inline","pointer","prefers-color-scheme","prefers-contrast","prefers-reduced-motion","prefers-reduced-transparency","resolution","scan","scripting","update","width","min-width","max-width","min-height","max-height"],i=["active","any-link","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder-shown","read-only","read-write","required","right","root","scope","target","target-within","user-invalid","valid","visited","where"],t=["after","backdrop","before","cue","cue-region","first-letter","first-line","grammar-error","marker","part","placeholder","selection","slotted","spelling-error"],o=["align-content","align-items","align-self","all","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-repeat","background-size","block-size","border","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","clip-path","clip-rule","color","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","content-visibility","counter-increment","counter-reset","cue","cue-after","cue-before","cursor","direction","display","empty-cells","filter","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","flow","font","font-display","font-family","font-feature-settings","font-kerning","font-language-override","font-size","font-size-adjust","font-smoothing","font-stretch","font-style","font-synthesis","font-variant","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","glyph-orientation-vertical","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","ime-mode","inline-size","isolation","justify-content","left","letter-spacing","line-break","line-height","list-style","list-style-image","list-style-position","list-style-type","margin","margin-block","margin-block-end","margin-block-start","margin-bottom","margin-inline","margin-inline-end","margin-inline-start","margin-left","margin-right","margin-top","marks","mask","mask-border","mask-border-mode","mask-border-outset","mask-border-repeat","mask-border-slice","mask-border-source","mask-border-width","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","nav-down","nav-index","nav-left","nav-right","nav-up","none","normal","object-fit","object-position","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-wrap","overflow-x","overflow-y","padding","padding-block","padding-block-end","padding-block-start","padding-bottom","padding-inline","padding-inline-end","padding-inline-start","padding-left","padding-right","padding-top","page-break-after","page-break-before","page-break-inside","pause","pause-after","pause-before","perspective","perspective-origin","pointer-events","position","quotes","resize","rest","rest-after","rest-before","right","row-gap","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-stop","scroll-snap-type","scrollbar-color","scrollbar-gutter","scrollbar-width","shape-image-threshold","shape-margin","shape-outside","speak","speak-as","src","tab-size","table-layout","text-align","text-align-all","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-indent","text-justify","text-orientation","text-overflow","text-rendering","text-shadow","text-transform","text-underline-position","top","transform","transform-box","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","unicode-bidi","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index"].reverse()
;return n=>{const a=(e=>({IMPORTANT:{scope:"meta",begin:"!important"},
BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:"number",
begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},FUNCTION_DISPATCH:{
className:"built_in",begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{
scope:"selector-attr",begin:/\[/,end:/\]/,illegal:"$",
contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{
scope:"number",
begin:e.NUMBER_RE+"(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
relevance:0},CSS_VARIABLE:{className:"attr",begin:/--[A-Za-z][A-Za-z0-9_-]*/}
}))(n),l=t,s=i,d="@[a-z-]+",c={className:"variable",
begin:"(\\$[a-zA-Z-][a-zA-Z0-9_-]*)\\b",relevance:0};return{name:"SCSS",
case_insensitive:!0,illegal:"[=/|']",
contains:[n.C_LINE_COMMENT_MODE,n.C_BLOCK_COMMENT_MODE,a.CSS_NUMBER_MODE,{
className:"selector-id",begin:"#[A-Za-z0-9_-]+",relevance:0},{
className:"selector-class",begin:"\\.[A-Za-z0-9_-]+",relevance:0
},a.ATTRIBUTE_SELECTOR_MODE,{className:"selector-tag",
begin:"\\b("+e.join("|")+")\\b",relevance:0},{className:"selector-pseudo",
begin:":("+s.join("|")+")"},{className:"selector-pseudo",
begin:":(:)?("+l.join("|")+")"},c,{begin:/\(/,end:/\)/,
contains:[a.CSS_NUMBER_MODE]},a.CSS_VARIABLE,{className:"attribute",
begin:"\\b("+o.join("|")+")\\b"},{
begin:"\\b(whitespace|wait|w-resize|visible|vertical-text|vertical-ideographic|uppercase|upper-roman|upper-alpha|underline|transparent|top|thin|thick|text|text-top|text-bottom|tb-rl|table-header-group|table-footer-group|sw-resize|super|strict|static|square|solid|small-caps|separate|se-resize|scroll|s-resize|rtl|row-resize|ridge|right|repeat|repeat-y|repeat-x|relative|progress|pointer|overline|outside|outset|oblique|nowrap|not-allowed|normal|none|nw-resize|no-repeat|no-drop|newspaper|ne-resize|n-resize|move|middle|medium|ltr|lr-tb|lowercase|lower-roman|lower-alpha|loose|list-item|line|line-through|line-edge|lighter|left|keep-all|justify|italic|inter-word|inter-ideograph|inside|inset|inline|inline-block|inherit|inactive|ideograph-space|ideograph-parenthesis|ideograph-numeric|ideograph-alpha|horizontal|hidden|help|hand|groove|fixed|ellipsis|e-resize|double|dotted|distribute|distribute-space|distribute-letter|distribute-all-lines|disc|disabled|default|decimal|dashed|crosshair|collapse|col-resize|circle|char|center|capitalize|break-word|break-all|bottom|both|bolder|bold|block|bidi-override|below|baseline|auto|always|all-scroll|absolute|table|table-cell)\\b"
},{begin:/:/,end:/[;}{]/,relevance:0,
contains:[a.BLOCK_COMMENT,c,a.HEXCOLOR,a.CSS_NUMBER_MODE,n.QUOTE_STRING_MODE,n.APOS_STRING_MODE,a.IMPORTANT,a.FUNCTION_DISPATCH]
},{begin:"@(page|font-face)",keywords:{$pattern:d,keyword:"@page @font-face"}},{
begin:"@",end:"[{;]",returnBegin:!0,keywords:{$pattern:/[a-z-]+/,
keyword:"and or not only",attribute:r.join(" ")},contains:[{begin:d,
className:"keyword"},{begin:/[a-z-]+(?=:)/,className:"attribute"
},c,n.QUOTE_STRING_MODE,n.APOS_STRING_MODE,a.HEXCOLOR,a.CSS_NUMBER_MODE]
},a.FUNCTION_DISPATCH]}}})();hljs.registerLanguage("scss",e)})();/*! `xml` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const a=e.regex,n=a.concat(/[\p{L}_]/u,a.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),s={
className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},t={begin:/\s/,
contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]
},i=e.inherit(t,{begin:/\(/,end:/\)/}),c=e.inherit(e.APOS_STRING_MODE,{
className:"string"}),l=e.inherit(e.QUOTE_STRING_MODE,{className:"string"}),r={
endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",
begin:/[\p{L}0-9._:-]+/u,relevance:0},{begin:/=\s*/,relevance:0,contains:[{
className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[s]},{
begin:/'/,end:/'/,contains:[s]},{begin:/[^\s"'=<>`]+/}]}]}]};return{
name:"HTML, XML",
aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],
case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,
end:/>/,relevance:10,contains:[t,l,c,i,{begin:/\[/,end:/\]/,contains:[{
className:"meta",begin:/<![a-z]/,end:/>/,contains:[t,i,l,c]}]}]
},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,
relevance:10},s,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,
relevance:10,contains:[l]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",
begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[r],starts:{
end:/<\/style>/,returnEnd:!0,subLanguage:["css","xml"]}},{className:"tag",
begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[r],starts:{
end:/<\/script>/,returnEnd:!0,subLanguage:["javascript","handlebars","xml"]}},{
className:"tag",begin:/<>|<\/>/},{className:"tag",
begin:a.concat(/</,a.lookahead(a.concat(n,a.either(/\/>/,/>/,/\s/)))),
end:/\/?>/,contains:[{className:"name",begin:n,relevance:0,starts:r}]},{
className:"tag",begin:a.concat(/<\//,a.lookahead(a.concat(n,/>/))),contains:[{
className:"name",begin:n,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}
})();hljs.registerLanguage("xml",e)})();/*! `markdown` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n={begin:/<\/?[A-Za-z_]/,
end:">",subLanguage:"xml",relevance:0},a={variants:[{begin:/\[.+?\]\[.*?\]/,
relevance:0},{
begin:/\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
relevance:2},{
begin:e.regex.concat(/\[.+?\]\(/,/[A-Za-z][A-Za-z0-9+.-]*/,/:\/\/.*?\)/),
relevance:2},{begin:/\[.+?\]\([./?&#].*?\)/,relevance:1},{
begin:/\[.*?\]\(.*?\)/,relevance:0}],returnBegin:!0,contains:[{match:/\[(?=\])/
},{className:"string",relevance:0,begin:"\\[",end:"\\]",excludeBegin:!0,
returnEnd:!0},{className:"link",relevance:0,begin:"\\]\\(",end:"\\)",
excludeBegin:!0,excludeEnd:!0},{className:"symbol",relevance:0,begin:"\\]\\[",
end:"\\]",excludeBegin:!0,excludeEnd:!0}]},i={className:"strong",contains:[],
variants:[{begin:/_{2}(?!\s)/,end:/_{2}/},{begin:/\*{2}(?!\s)/,end:/\*{2}/}]
},s={className:"emphasis",contains:[],variants:[{begin:/\*(?![*\s])/,end:/\*/},{
begin:/_(?![_\s])/,end:/_/,relevance:0}]},c=e.inherit(i,{contains:[]
}),t=e.inherit(s,{contains:[]});i.contains.push(t),s.contains.push(c)
;let g=[n,a];return[i,s,c,t].forEach((e=>{e.contains=e.contains.concat(g)
})),g=g.concat(i,s),{name:"Markdown",aliases:["md","mkdown","mkd"],contains:[{
className:"section",variants:[{begin:"^#{1,6}",end:"$",contains:g},{
begin:"(?=^.+?\\n[=-]{2,}$)",contains:[{begin:"^[=-]*$"},{begin:"^",end:"\\n",
contains:g}]}]},n,{className:"bullet",begin:"^[ \t]*([*+-]|(\\d+\\.))(?=\\s+)",
end:"\\s+",excludeEnd:!0},i,s,{className:"quote",begin:"^>\\s+",contains:g,
end:"$"},{className:"code",variants:[{begin:"(`{3,})[^`](.|\\n)*?\\1`*[ ]*"},{
begin:"(~{3,})[^~](.|\\n)*?\\1~*[ ]*"},{begin:"```",end:"```+[ ]*$"},{
begin:"~~~",end:"~~~+[ ]*$"},{begin:"`.+?`"},{begin:"(?=^( {4}|\\t))",
contains:[{begin:"^( {4}|\\t)",end:"(\\n)$"}],relevance:0}]},{
begin:"^[-\\*]{3,}",end:"$"},a,{begin:/^\[[^\n]+\]:/,returnBegin:!0,contains:[{
className:"symbol",begin:/\[/,end:/\]/,excludeBegin:!0,excludeEnd:!0},{
className:"link",begin:/:\s*/,end:/$/,excludeBegin:!0}]}]}}})()
;hljs.registerLanguage("markdown",e)})();/*! `cpp` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const t=e.regex,a=e.COMMENT("//","$",{
contains:[{begin:/\\\n/}]
}),n="[a-zA-Z_]\\w*::",r="(?!struct)(decltype\\(auto\\)|"+t.optional(n)+"[a-zA-Z_]\\w*"+t.optional("<[^<>]+>")+")",i={
className:"type",begin:"\\b[a-z\\d_]*_t\\b"},s={className:"string",variants:[{
begin:'(u8?|U|L)?"',end:'"',illegal:"\\n",contains:[e.BACKSLASH_ESCAPE]},{
begin:"(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
end:"'",illegal:"."},e.END_SAME_AS_BEGIN({
begin:/(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,end:/\)([^()\\ ]{0,16})"/})]},c={
className:"number",variants:[{begin:"\\b(0b[01']+)"},{
begin:"(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)"
},{
begin:"(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
}],relevance:0},o={className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,keywords:{
keyword:"if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"
},contains:[{begin:/\\\n/,relevance:0},e.inherit(s,{className:"string"}),{
className:"string",begin:/<.*?>/},a,e.C_BLOCK_COMMENT_MODE]},l={
className:"title",begin:t.optional(n)+e.IDENT_RE,relevance:0
},d=t.optional(n)+e.IDENT_RE+"\\s*\\(",u={
type:["bool","char","char16_t","char32_t","char8_t","double","float","int","long","short","void","wchar_t","unsigned","signed","const","static"],
keyword:["alignas","alignof","and","and_eq","asm","atomic_cancel","atomic_commit","atomic_noexcept","auto","bitand","bitor","break","case","catch","class","co_await","co_return","co_yield","compl","concept","const_cast|10","consteval","constexpr","constinit","continue","decltype","default","delete","do","dynamic_cast|10","else","enum","explicit","export","extern","false","final","for","friend","goto","if","import","inline","module","mutable","namespace","new","noexcept","not","not_eq","nullptr","operator","or","or_eq","override","private","protected","public","reflexpr","register","reinterpret_cast|10","requires","return","sizeof","static_assert","static_cast|10","struct","switch","synchronized","template","this","thread_local","throw","transaction_safe","transaction_safe_dynamic","true","try","typedef","typeid","typename","union","using","virtual","volatile","while","xor","xor_eq"],
literal:["NULL","false","nullopt","nullptr","true"],built_in:["_Pragma"],
_type_hints:["any","auto_ptr","barrier","binary_semaphore","bitset","complex","condition_variable","condition_variable_any","counting_semaphore","deque","false_type","future","imaginary","initializer_list","istringstream","jthread","latch","lock_guard","multimap","multiset","mutex","optional","ostringstream","packaged_task","pair","promise","priority_queue","queue","recursive_mutex","recursive_timed_mutex","scoped_lock","set","shared_future","shared_lock","shared_mutex","shared_timed_mutex","shared_ptr","stack","string_view","stringstream","timed_mutex","thread","true_type","tuple","unique_lock","unique_ptr","unordered_map","unordered_multimap","unordered_multiset","unordered_set","variant","vector","weak_ptr","wstring","wstring_view"]
},p={className:"function.dispatch",relevance:0,keywords:{
_hint:["abort","abs","acos","apply","as_const","asin","atan","atan2","calloc","ceil","cerr","cin","clog","cos","cosh","cout","declval","endl","exchange","exit","exp","fabs","floor","fmod","forward","fprintf","fputs","free","frexp","fscanf","future","invoke","isalnum","isalpha","iscntrl","isdigit","isgraph","islower","isprint","ispunct","isspace","isupper","isxdigit","labs","launder","ldexp","log","log10","make_pair","make_shared","make_shared_for_overwrite","make_tuple","make_unique","malloc","memchr","memcmp","memcpy","memset","modf","move","pow","printf","putchar","puts","realloc","scanf","sin","sinh","snprintf","sprintf","sqrt","sscanf","std","stderr","stdin","stdout","strcat","strchr","strcmp","strcpy","strcspn","strlen","strncat","strncmp","strncpy","strpbrk","strrchr","strspn","strstr","swap","tan","tanh","terminate","to_underlying","tolower","toupper","vfprintf","visit","vprintf","vsprintf"]
},
begin:t.concat(/\b/,/(?!decltype)/,/(?!if)/,/(?!for)/,/(?!switch)/,/(?!while)/,e.IDENT_RE,t.lookahead(/(<[^<>]+>|)\s*\(/))
},_=[p,o,i,a,e.C_BLOCK_COMMENT_MODE,c,s],m={variants:[{begin:/=/,end:/;/},{
begin:/\(/,end:/\)/},{beginKeywords:"new throw return else",end:/;/}],
keywords:u,contains:_.concat([{begin:/\(/,end:/\)/,keywords:u,
contains:_.concat(["self"]),relevance:0}]),relevance:0},g={className:"function",
begin:"("+r+"[\\*&\\s]+)+"+d,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,
keywords:u,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:"decltype\\(auto\\)",
keywords:u,relevance:0},{begin:d,returnBegin:!0,contains:[l],relevance:0},{
begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[s,c]},{
relevance:0,match:/,/},{className:"params",begin:/\(/,end:/\)/,keywords:u,
relevance:0,contains:[a,e.C_BLOCK_COMMENT_MODE,s,c,i,{begin:/\(/,end:/\)/,
keywords:u,relevance:0,contains:["self",a,e.C_BLOCK_COMMENT_MODE,s,c,i]}]
},i,a,e.C_BLOCK_COMMENT_MODE,o]};return{name:"C++",
aliases:["cc","c++","h++","hpp","hh","hxx","cxx"],keywords:u,illegal:"</",
classNameAliases:{"function.dispatch":"built_in"},
contains:[].concat(m,g,p,_,[o,{
begin:"\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function)\\s*<(?!<)",
end:">",keywords:u,contains:["self",i]},{begin:e.IDENT_RE+"::",keywords:u},{
match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],
className:{1:"keyword",3:"title.class"}}])}}})();hljs.registerLanguage("cpp",e)
})();/*! `java` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;var e="\\.([0-9](_*[0-9])*)",a="[0-9a-fA-F](_*[0-9a-fA-F])*",n={
className:"number",variants:[{
begin:`(\\b([0-9](_*[0-9])*)((${e})|\\.)?|(${e}))[eE][+-]?([0-9](_*[0-9])*)[fFdD]?\\b`
},{begin:`\\b([0-9](_*[0-9])*)((${e})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{
begin:`(${e})[fFdD]?\\b`},{begin:"\\b([0-9](_*[0-9])*)[fFdD]\\b"},{
begin:`\\b0[xX]((${a})\\.?|(${a})?\\.(${a}))[pP][+-]?([0-9](_*[0-9])*)[fFdD]?\\b`
},{begin:"\\b(0|[1-9](_*[0-9])*)[lL]?\\b"},{begin:`\\b0[xX](${a})[lL]?\\b`},{
begin:"\\b0(_*[0-7])*[lL]?\\b"},{begin:"\\b0[bB][01](_*[01])*[lL]?\\b"}],
relevance:0};function s(e,a,n){return-1===n?"":e.replace(a,(t=>s(e,a,n-1)))}
return e=>{
const a=e.regex,t="[\xc0-\u02b8a-zA-Z_$][\xc0-\u02b8a-zA-Z_$0-9]*",i=t+s("(?:<"+t+"~~~(?:\\s*,\\s*"+t+"~~~)*>)?",/~~~/g,2),r={
keyword:["synchronized","abstract","private","var","static","if","const ","for","while","strictfp","finally","protected","import","native","final","void","enum","else","break","transient","catch","instanceof","volatile","case","assert","package","default","public","try","switch","continue","throws","protected","public","private","module","requires","exports","do","sealed","yield","permits"],
literal:["false","true","null"],
type:["char","boolean","long","float","int","byte","short","double"],
built_in:["super","this"]},l={className:"meta",begin:"@"+t,contains:[{
begin:/\(/,end:/\)/,contains:["self"]}]},c={className:"params",begin:/\(/,
end:/\)/,keywords:r,relevance:0,contains:[e.C_BLOCK_COMMENT_MODE],endsParent:!0}
;return{name:"Java",aliases:["jsp"],keywords:r,illegal:/<\/|#/,
contains:[e.COMMENT("/\\*\\*","\\*/",{relevance:0,contains:[{begin:/\w+@/,
relevance:0},{className:"doctag",begin:"@[A-Za-z]+"}]}),{
begin:/import java\.[a-z]+\./,keywords:"import",relevance:2
},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,
className:"string",contains:[e.BACKSLASH_ESCAPE]
},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{
match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,t],className:{
1:"keyword",3:"title.class"}},{match:/non-sealed/,scope:"keyword"},{
begin:[a.concat(/(?!else)/,t),/\s+/,t,/\s+/,/=(?!=)/],className:{1:"type",
3:"variable",5:"operator"}},{begin:[/record/,/\s+/,t],className:{1:"keyword",
3:"title.class"},contains:[c,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{
beginKeywords:"new throw return else",relevance:0},{
begin:["(?:"+i+"\\s+)",e.UNDERSCORE_IDENT_RE,/\s*(?=\()/],className:{
2:"title.function"},keywords:r,contains:[{className:"params",begin:/\(/,
end:/\)/,keywords:r,relevance:0,
contains:[l,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,n,e.C_BLOCK_COMMENT_MODE]
},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},n,l]}}})()
;hljs.registerLanguage("java",e)})();/*! `ruby` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const n=e.regex,a="([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",s=n.either(/\b([A-Z]+[a-z0-9]+)+/,/\b([A-Z]+[a-z0-9]+)+[A-Z]+/),i=n.concat(s,/(::\w+)*/),t={
"variable.constant":["__FILE__","__LINE__","__ENCODING__"],
"variable.language":["self","super"],
keyword:["alias","and","begin","BEGIN","break","case","class","defined","do","else","elsif","end","END","ensure","for","if","in","module","next","not","or","redo","require","rescue","retry","return","then","undef","unless","until","when","while","yield","include","extend","prepend","public","private","protected","raise","throw"],
built_in:["proc","lambda","attr_accessor","attr_reader","attr_writer","define_method","private_constant","module_function"],
literal:["true","false","nil"]},c={className:"doctag",begin:"@[A-Za-z]+"},r={
begin:"#<",end:">"},b=[e.COMMENT("#","$",{contains:[c]
}),e.COMMENT("^=begin","^=end",{contains:[c],relevance:10
}),e.COMMENT("^__END__",e.MATCH_NOTHING_RE)],l={className:"subst",begin:/#\{/,
end:/\}/,keywords:t},d={className:"string",contains:[e.BACKSLASH_ESCAPE,l],
variants:[{begin:/'/,end:/'/},{begin:/"/,end:/"/},{begin:/`/,end:/`/},{
begin:/%[qQwWx]?\(/,end:/\)/},{begin:/%[qQwWx]?\[/,end:/\]/},{
begin:/%[qQwWx]?\{/,end:/\}/},{begin:/%[qQwWx]?</,end:/>/},{begin:/%[qQwWx]?\//,
end:/\//},{begin:/%[qQwWx]?%/,end:/%/},{begin:/%[qQwWx]?-/,end:/-/},{
begin:/%[qQwWx]?\|/,end:/\|/},{begin:/\B\?(\\\d{1,3})/},{
begin:/\B\?(\\x[A-Fa-f0-9]{1,2})/},{begin:/\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/},{
begin:/\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/},{
begin:/\B\?\\(c|C-)[\x20-\x7e]/},{begin:/\B\?\\?\S/},{
begin:n.concat(/<<[-~]?'?/,n.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/)),
contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,
contains:[e.BACKSLASH_ESCAPE,l]})]}]},o="[0-9](_?[0-9])*",g={className:"number",
relevance:0,variants:[{
begin:`\\b([1-9](_?[0-9])*|0)(\\.(${o}))?([eE][+-]?(${o})|r)?i?\\b`},{
begin:"\\b0[dD][0-9](_?[0-9])*r?i?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*r?i?\\b"
},{begin:"\\b0[oO][0-7](_?[0-7])*r?i?\\b"},{
begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b"},{
begin:"\\b0(_?[0-7])+r?i?\\b"}]},_={variants:[{match:/\(\)/},{
className:"params",begin:/\(/,end:/(?=\))/,excludeBegin:!0,endsParent:!0,
keywords:t}]},u=[d,{variants:[{match:[/class\s+/,i,/\s+<\s+/,i]},{
match:[/\b(class|module)\s+/,i]}],scope:{2:"title.class",
4:"title.class.inherited"},keywords:t},{match:[/(include|extend)\s+/,i],scope:{
2:"title.class"},keywords:t},{relevance:0,match:[i,/\.new[. (]/],scope:{
1:"title.class"}},{relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,
className:"variable.constant"},{relevance:0,match:s,scope:"title.class"},{
match:[/def/,/\s+/,a],scope:{1:"keyword",3:"title.function"},contains:[_]},{
begin:e.IDENT_RE+"::"},{className:"symbol",
begin:e.UNDERSCORE_IDENT_RE+"(!|\\?)?:",relevance:0},{className:"symbol",
begin:":(?!\\s)",contains:[d,{begin:a}],relevance:0},g,{className:"variable",
begin:"(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"},{
className:"params",begin:/\|/,end:/\|/,excludeBegin:!0,excludeEnd:!0,
relevance:0,keywords:t},{begin:"("+e.RE_STARTERS_RE+"|unless)\\s*",
keywords:"unless",contains:[{className:"regexp",contains:[e.BACKSLASH_ESCAPE,l],
illegal:/\n/,variants:[{begin:"/",end:"/[a-z]*"},{begin:/%r\{/,end:/\}[a-z]*/},{
begin:"%r\\(",end:"\\)[a-z]*"},{begin:"%r!",end:"![a-z]*"},{begin:"%r\\[",
end:"\\][a-z]*"}]}].concat(r,b),relevance:0}].concat(r,b)
;l.contains=u,_.contains=u;const m=[{begin:/^\s*=>/,starts:{end:"$",contains:u}
},{className:"meta.prompt",
begin:"^([>?]>|[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]|(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>)(?=[ ])",
starts:{end:"$",keywords:t,contains:u}}];return b.unshift(r),{name:"Ruby",
aliases:["rb","gemspec","podspec","thor","irb"],keywords:t,illegal:/\/\*/,
contains:[e.SHEBANG({binary:"ruby"})].concat(m).concat(b).concat(u)}}})()
;hljs.registerLanguage("ruby",e)})();/*! `yaml` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const n="true false yes no null",a="[\\w#;/?:@&=+$,.~*'()[\\]]+",s={
className:"string",relevance:0,variants:[{begin:/'/,end:/'/},{begin:/"/,end:/"/
},{begin:/\S+/}],contains:[e.BACKSLASH_ESCAPE,{className:"template-variable",
variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]}]},i=e.inherit(s,{
variants:[{begin:/'/,end:/'/},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),l={
end:",",endsWithParent:!0,excludeEnd:!0,keywords:n,relevance:0},t={begin:/\{/,
end:/\}/,contains:[l],illegal:"\\n",relevance:0},g={begin:"\\[",end:"\\]",
contains:[l],illegal:"\\n",relevance:0},b=[{className:"attr",variants:[{
begin:"\\w[\\w :\\/.-]*:(?=[ \t]|$)"},{begin:'"\\w[\\w :\\/.-]*":(?=[ \t]|$)'},{
begin:"'\\w[\\w :\\/.-]*':(?=[ \t]|$)"}]},{className:"meta",begin:"^---\\s*$",
relevance:10},{className:"string",
begin:"[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"},{
begin:"<%[%=-]?",end:"[%-]?%>",subLanguage:"ruby",excludeBegin:!0,excludeEnd:!0,
relevance:0},{className:"type",begin:"!\\w+!"+a},{className:"type",
begin:"!<"+a+">"},{className:"type",begin:"!"+a},{className:"type",begin:"!!"+a
},{className:"meta",begin:"&"+e.UNDERSCORE_IDENT_RE+"$"},{className:"meta",
begin:"\\*"+e.UNDERSCORE_IDENT_RE+"$"},{className:"bullet",begin:"-(?=[ ]|$)",
relevance:0},e.HASH_COMMENT_MODE,{beginKeywords:n,keywords:{literal:n}},{
className:"number",
begin:"\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b"
},{className:"number",begin:e.C_NUMBER_RE+"\\b",relevance:0},t,g,s],r=[...b]
;return r.pop(),r.push(i),l.contains=r,{name:"YAML",case_insensitive:!0,
aliases:["yml"],contains:b}}})();hljs.registerLanguage("yaml",e)})();/*! `javascript` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;const e="[A-Za-z$_][0-9A-Za-z$_]*",n=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends"],a=["true","false","null","undefined","NaN","Infinity"],t=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],s=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],r=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],c=["arguments","this","super","console","window","document","localStorage","module","global"],i=[].concat(r,t,s)
;return o=>{const l=o.regex,b=e,d={begin:/<[A-Za-z0-9\\._:-]+/,
end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,n)=>{
const a=e[0].length+e.index,t=e.input[a]
;if("<"===t||","===t)return void n.ignoreMatch();let s
;">"===t&&(((e,{after:n})=>{const a="</"+e[0].slice(1)
;return-1!==e.input.indexOf(a,n)})(e,{after:a})||n.ignoreMatch())
;const r=e.input.substring(a)
;((s=r.match(/^\s*=/))||(s=r.match(/^\s+extends\s+/))&&0===s.index)&&n.ignoreMatch()
}},g={$pattern:e,keyword:n,literal:a,built_in:i,"variable.language":c
},u="\\.([0-9](_?[0-9])*)",m="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",E={
className:"number",variants:[{
begin:`(\\b(${m})((${u})|\\.)?|(${u}))[eE][+-]?([0-9](_?[0-9])*)\\b`},{
begin:`\\b(${m})\\b((${u})\\b|\\.)?|(${u})\\b`},{
begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{
begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{
begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{
begin:"\\b0[0-7]+n?\\b"}],relevance:0},A={className:"subst",begin:"\\$\\{",
end:"\\}",keywords:g,contains:[]},y={begin:"html`",end:"",starts:{end:"`",
returnEnd:!1,contains:[o.BACKSLASH_ESCAPE,A],subLanguage:"xml"}},N={
begin:"css`",end:"",starts:{end:"`",returnEnd:!1,
contains:[o.BACKSLASH_ESCAPE,A],subLanguage:"css"}},_={className:"string",
begin:"`",end:"`",contains:[o.BACKSLASH_ESCAPE,A]},h={className:"comment",
variants:[o.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{
begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",
begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,
excludeBegin:!0,relevance:0},{className:"variable",begin:b+"(?=\\s*(-)|$)",
endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]
}),o.C_BLOCK_COMMENT_MODE,o.C_LINE_COMMENT_MODE]
},f=[o.APOS_STRING_MODE,o.QUOTE_STRING_MODE,y,N,_,{match:/\$\d+/},E]
;A.contains=f.concat({begin:/\{/,end:/\}/,keywords:g,contains:["self"].concat(f)
});const v=[].concat(h,A.contains),p=v.concat([{begin:/\(/,end:/\)/,keywords:g,
contains:["self"].concat(v)}]),S={className:"params",begin:/\(/,end:/\)/,
excludeBegin:!0,excludeEnd:!0,keywords:g,contains:p},w={variants:[{
match:[/class/,/\s+/,b,/\s+/,/extends/,/\s+/,l.concat(b,"(",l.concat(/\./,b),")*")],
scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{
match:[/class/,/\s+/,b],scope:{1:"keyword",3:"title.class"}}]},R={relevance:0,
match:l.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
className:"title.class",keywords:{_:[...t,...s]}},O={variants:[{
match:[/function/,/\s+/,b,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],
className:{1:"keyword",3:"title.function"},label:"func.def",contains:[S],
illegal:/%/},k={
match:l.concat(/\b/,(I=[...r,"super","import"],l.concat("(?!",I.join("|"),")")),b,l.lookahead(/\(/)),
className:"title.function",relevance:0};var I;const x={
begin:l.concat(/\./,l.lookahead(l.concat(b,/(?![0-9A-Za-z$_(])/))),end:b,
excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},T={
match:[/get|set/,/\s+/,b,/(?=\()/],className:{1:"keyword",3:"title.function"},
contains:[{begin:/\(\)/},S]
},C="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+o.UNDERSCORE_IDENT_RE+")\\s*=>",M={
match:[/const|var|let/,/\s+/,b,/\s*/,/=\s*/,/(async\s*)?/,l.lookahead(C)],
keywords:"async",className:{1:"keyword",3:"title.function"},contains:[S]}
;return{name:"Javascript",aliases:["js","jsx","mjs","cjs"],keywords:g,exports:{
PARAMS_CONTAINS:p,CLASS_REFERENCE:R},illegal:/#(?![$_A-z])/,
contains:[o.SHEBANG({label:"shebang",binary:"node",relevance:5}),{
label:"use_strict",className:"meta",relevance:10,
begin:/^\s*['"]use (strict|asm)['"]/
},o.APOS_STRING_MODE,o.QUOTE_STRING_MODE,y,N,_,h,{match:/\$\d+/},E,R,{
className:"attr",begin:b+l.lookahead(":"),relevance:0},M,{
begin:"("+o.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",
keywords:"return throw case",relevance:0,contains:[h,o.REGEXP_MODE,{
className:"function",begin:C,returnBegin:!0,end:"\\s*=>",contains:[{
className:"params",variants:[{begin:o.UNDERSCORE_IDENT_RE,relevance:0},{
className:null,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,
excludeEnd:!0,keywords:g,contains:p}]}]},{begin:/,/,relevance:0},{match:/\s+/,
relevance:0},{variants:[{begin:"<>",end:"</>"},{
match:/<[A-Za-z0-9\\._:-]+\s*\/>/},{begin:d.begin,
"on:begin":d.isTrulyOpeningTag,end:d.end}],subLanguage:"xml",contains:[{
begin:d.begin,end:d.end,skip:!0,contains:["self"]}]}]},O,{
beginKeywords:"while if switch catch for"},{
begin:"\\b(?!function)"+o.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
returnBegin:!0,label:"func.def",contains:[S,o.inherit(o.TITLE_MODE,{begin:b,
className:"title.function"})]},{match:/\.\.\./,relevance:0},x,{match:"\\$"+b,
relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},
contains:[S]},k,{relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,
className:"variable.constant"},w,T,{match:/\$[(.]/}]}}})()
;hljs.registerLanguage("javascript",e)})();/*! `rust` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const t=e.regex,a={
className:"title.function.invoke",relevance:0,
begin:t.concat(/\b/,/(?!let\b)/,e.IDENT_RE,t.lookahead(/\s*\(/))
},n="([ui](8|16|32|64|128|size)|f(32|64))?",s=["drop ","Copy","Send","Sized","Sync","Drop","Fn","FnMut","FnOnce","ToOwned","Clone","Debug","PartialEq","PartialOrd","Eq","Ord","AsRef","AsMut","Into","From","Default","Iterator","Extend","IntoIterator","DoubleEndedIterator","ExactSizeIterator","SliceConcatExt","ToString","assert!","assert_eq!","bitflags!","bytes!","cfg!","col!","concat!","concat_idents!","debug_assert!","debug_assert_eq!","env!","panic!","file!","format!","format_args!","include_bytes!","include_str!","line!","local_data_key!","module_path!","option_env!","print!","println!","select!","stringify!","try!","unimplemented!","unreachable!","vec!","write!","writeln!","macro_rules!","assert_ne!","debug_assert_ne!"],r=["i8","i16","i32","i64","i128","isize","u8","u16","u32","u64","u128","usize","f32","f64","str","char","bool","Box","Option","Result","String","Vec"]
;return{name:"Rust",aliases:["rs"],keywords:{$pattern:e.IDENT_RE+"!?",type:r,
keyword:["abstract","as","async","await","become","box","break","const","continue","crate","do","dyn","else","enum","extern","false","final","fn","for","if","impl","in","let","loop","macro","match","mod","move","mut","override","priv","pub","ref","return","self","Self","static","struct","super","trait","true","try","type","typeof","unsafe","unsized","use","virtual","where","while","yield"],
literal:["true","false","Some","None","Ok","Err"],built_in:s},illegal:"</",
contains:[e.C_LINE_COMMENT_MODE,e.COMMENT("/\\*","\\*/",{contains:["self"]
}),e.inherit(e.QUOTE_STRING_MODE,{begin:/b?"/,illegal:null}),{
className:"string",variants:[{begin:/b?r(#*)"(.|\n)*?"\1(?!#)/},{
begin:/b?'\\?(x\w{2}|u\w{4}|U\w{8}|.)'/}]},{className:"symbol",
begin:/'[a-zA-Z_][a-zA-Z0-9_]*/},{className:"number",variants:[{
begin:"\\b0b([01_]+)"+n},{begin:"\\b0o([0-7_]+)"+n},{
begin:"\\b0x([A-Fa-f0-9_]+)"+n},{
begin:"\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)"+n}],relevance:0},{
begin:[/fn/,/\s+/,e.UNDERSCORE_IDENT_RE],className:{1:"keyword",
3:"title.function"}},{className:"meta",begin:"#!?\\[",end:"\\]",contains:[{
className:"string",begin:/"/,end:/"/}]},{
begin:[/let/,/\s+/,/(?:mut\s+)?/,e.UNDERSCORE_IDENT_RE],className:{1:"keyword",
3:"keyword",4:"variable"}},{
begin:[/for/,/\s+/,e.UNDERSCORE_IDENT_RE,/\s+/,/in/],className:{1:"keyword",
3:"variable",5:"keyword"}},{begin:[/type/,/\s+/,e.UNDERSCORE_IDENT_RE],
className:{1:"keyword",3:"title.class"}},{
begin:[/(?:trait|enum|struct|union|impl|for)/,/\s+/,e.UNDERSCORE_IDENT_RE],
className:{1:"keyword",3:"title.class"}},{begin:e.IDENT_RE+"::",keywords:{
keyword:"Self",built_in:s,type:r}},{className:"punctuation",begin:"->"},a]}}})()
;hljs.registerLanguage("rust",e)})();/*! `r` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const a=e.regex,n=/(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/,i=a.either(/0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/,/0[xX][0-9a-fA-F]+(?:[pP][+-]?\d+)?[Li]?/,/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[Li]?/),s=/[=!<>:]=|\|\||&&|:::?|<-|<<-|->>|->|\|>|[-+*\/?!$&|:<=>@^~]|\*\*/,t=a.either(/[()]/,/[{}]/,/\[\[/,/[[\]]/,/\\/,/,/)
;return{name:"R",keywords:{$pattern:n,
keyword:"function if in break next repeat else for while",
literal:"NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10",
built_in:"LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm"
},contains:[e.COMMENT(/#'/,/$/,{contains:[{scope:"doctag",match:/@examples/,
starts:{end:a.lookahead(a.either(/\n^#'\s*(?=@[a-zA-Z]+)/,/\n^(?!#')/)),
endsParent:!0}},{scope:"doctag",begin:"@param",end:/$/,contains:[{
scope:"variable",variants:[{match:n},{match:/`(?:\\.|[^`\\])+`/}],endsParent:!0
}]},{scope:"doctag",match:/@[a-zA-Z]+/},{scope:"keyword",match:/\\[a-zA-Z]+/}]
}),e.HASH_COMMENT_MODE,{scope:"string",contains:[e.BACKSLASH_ESCAPE],
variants:[e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\(/,end:/\)(-*)"/
}),e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\{/,end:/\}(-*)"/
}),e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\[/,end:/\](-*)"/
}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\(/,end:/\)(-*)'/
}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\{/,end:/\}(-*)'/
}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\[/,end:/\](-*)'/}),{begin:'"',end:'"',
relevance:0},{begin:"'",end:"'",relevance:0}]},{relevance:0,variants:[{scope:{
1:"operator",2:"number"},match:[s,i]},{scope:{1:"operator",2:"number"},
match:[/%[^%]*%/,i]},{scope:{1:"punctuation",2:"number"},match:[t,i]},{scope:{
2:"number"},match:[/[^a-zA-Z0-9._]|^/,i]}]},{scope:{3:"operator"},
match:[n,/\s+/,/<-/,/\s+/]},{scope:"operator",relevance:0,variants:[{match:s},{
match:/%[^%]*%/}]},{scope:"punctuation",relevance:0,match:t},{begin:"`",end:"`",
contains:[{begin:/\\./}]}]}}})();hljs.registerLanguage("r",e)})();/*! `c` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n=e.regex,t=e.COMMENT("//","$",{
contains:[{begin:/\\\n/}]
}),s="[a-zA-Z_]\\w*::",a="(decltype\\(auto\\)|"+n.optional(s)+"[a-zA-Z_]\\w*"+n.optional("<[^<>]+>")+")",r={
className:"type",variants:[{begin:"\\b[a-z\\d_]*_t\\b"},{
match:/\batomic_[a-z]{3,6}\b/}]},i={className:"string",variants:[{
begin:'(u8?|U|L)?"',end:'"',illegal:"\\n",contains:[e.BACKSLASH_ESCAPE]},{
begin:"(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
end:"'",illegal:"."},e.END_SAME_AS_BEGIN({
begin:/(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,end:/\)([^()\\ ]{0,16})"/})]},l={
className:"number",variants:[{begin:"\\b(0b[01']+)"},{
begin:"(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)"
},{
begin:"(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
}],relevance:0},o={className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,keywords:{
keyword:"if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"
},contains:[{begin:/\\\n/,relevance:0},e.inherit(i,{className:"string"}),{
className:"string",begin:/<.*?>/},t,e.C_BLOCK_COMMENT_MODE]},c={
className:"title",begin:n.optional(s)+e.IDENT_RE,relevance:0
},d=n.optional(s)+e.IDENT_RE+"\\s*\\(",u={
keyword:["asm","auto","break","case","continue","default","do","else","enum","extern","for","fortran","goto","if","inline","register","restrict","return","sizeof","struct","switch","typedef","union","volatile","while","_Alignas","_Alignof","_Atomic","_Generic","_Noreturn","_Static_assert","_Thread_local","alignas","alignof","noreturn","static_assert","thread_local","_Pragma"],
type:["float","double","signed","unsigned","int","short","long","char","void","_Bool","_Complex","_Imaginary","_Decimal32","_Decimal64","_Decimal128","const","static","complex","bool","imaginary"],
literal:"true false NULL",
built_in:"std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr"
},g=[o,r,t,e.C_BLOCK_COMMENT_MODE,l,i],m={variants:[{begin:/=/,end:/;/},{
begin:/\(/,end:/\)/},{beginKeywords:"new throw return else",end:/;/}],
keywords:u,contains:g.concat([{begin:/\(/,end:/\)/,keywords:u,
contains:g.concat(["self"]),relevance:0}]),relevance:0},p={
begin:"("+a+"[\\*&\\s]+)+"+d,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,
keywords:u,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:"decltype\\(auto\\)",
keywords:u,relevance:0},{begin:d,returnBegin:!0,contains:[e.inherit(c,{
className:"title.function"})],relevance:0},{relevance:0,match:/,/},{
className:"params",begin:/\(/,end:/\)/,keywords:u,relevance:0,
contains:[t,e.C_BLOCK_COMMENT_MODE,i,l,r,{begin:/\(/,end:/\)/,keywords:u,
relevance:0,contains:["self",t,e.C_BLOCK_COMMENT_MODE,i,l,r]}]
},r,t,e.C_BLOCK_COMMENT_MODE,o]};return{name:"C",aliases:["h"],keywords:u,
disableAutodetect:!0,illegal:"</",contains:[].concat(m,p,g,[o,{
begin:e.IDENT_RE+"::",keywords:u},{className:"class",
beginKeywords:"enum class struct union",end:/[{;:<>=]/,contains:[{
beginKeywords:"final class struct"},e.TITLE_MODE]}]),exports:{preprocessor:o,
strings:i,keywords:u}}}})();hljs.registerLanguage("c",e)})();/*! `graphql` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const a=e.regex;return{name:"GraphQL",
aliases:["gql"],case_insensitive:!0,disableAutodetect:!1,keywords:{
keyword:["query","mutation","subscription","type","input","schema","directive","interface","union","scalar","fragment","enum","on"],
literal:["true","false","null"]},
contains:[e.HASH_COMMENT_MODE,e.QUOTE_STRING_MODE,e.NUMBER_MODE,{
scope:"punctuation",match:/[.]{3}/,relevance:0},{scope:"punctuation",
begin:/[\!\(\)\:\=\[\]\{\|\}]{1}/,relevance:0},{scope:"variable",begin:/\$/,
end:/\W/,excludeEnd:!0,relevance:0},{scope:"meta",match:/@\w+/,excludeEnd:!0},{
scope:"symbol",begin:a.concat(/[_A-Za-z][_0-9A-Za-z]*/,a.lookahead(/\s*:/)),
relevance:0}],illegal:[/[;<']/,/BEGIN/]}}})();hljs.registerLanguage("graphql",e)
})();/*! `json` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const a=["true","false","null"],n={
scope:"literal",beginKeywords:a.join(" ")};return{name:"JSON",keywords:{
literal:a},contains:[{className:"attr",begin:/"(\\.|[^\\"\r\n])*"(?=\s*:)/,
relevance:1.01},{match:/[{}[\],:]/,className:"punctuation",relevance:0
},e.QUOTE_STRING_MODE,n,e.C_NUMBER_MODE,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE],
illegal:"\\S"}}})();hljs.registerLanguage("json",e)})();/*! `shell` grammar compiled for Highlight.js 11.7.0 */
(()=>{var s=(()=>{"use strict";return s=>({name:"Shell Session",
aliases:["console","shellsession"],contains:[{className:"meta.prompt",
begin:/^\s{0,3}[/~\w\d[\]()@-]*[>%$#][ ]?/,starts:{end:/[^\\](?=\s*$)/,
subLanguage:"bash"}}]})})();hljs.registerLanguage("shell",s)})();/*! `wasm` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{e.regex;const a=e.COMMENT(/\(;/,/;\)/)
;return a.contains.push("self"),{name:"WebAssembly",keywords:{$pattern:/[\w.]+/,
keyword:["anyfunc","block","br","br_if","br_table","call","call_indirect","data","drop","elem","else","end","export","func","global.get","global.set","local.get","local.set","local.tee","get_global","get_local","global","if","import","local","loop","memory","memory.grow","memory.size","module","mut","nop","offset","param","result","return","select","set_global","set_local","start","table","tee_local","then","type","unreachable"]
},contains:[e.COMMENT(/;;/,/$/),a,{match:[/(?:offset|align)/,/\s*/,/=/],
className:{1:"keyword",3:"operator"}},{className:"variable",begin:/\$[\w_]+/},{
match:/(\((?!;)|\))+/,className:"punctuation",relevance:0},{
begin:[/(?:func|call|call_indirect)/,/\s+/,/\$[^\s)]+/],className:{1:"keyword",
3:"title.function"}},e.QUOTE_STRING_MODE,{match:/(i32|i64|f32|f64)(?!\.)/,
className:"type"},{className:"keyword",
match:/\b(f32|f64|i32|i64)(?:\.(?:abs|add|and|ceil|clz|const|convert_[su]\/i(?:32|64)|copysign|ctz|demote\/f64|div(?:_[su])?|eqz?|extend_[su]\/i32|floor|ge(?:_[su])?|gt(?:_[su])?|le(?:_[su])?|load(?:(?:8|16|32)_[su])?|lt(?:_[su])?|max|min|mul|nearest|neg?|or|popcnt|promote\/f32|reinterpret\/[fi](?:32|64)|rem_[su]|rot[lr]|shl|shr_[su]|store(?:8|16|32)?|sqrt|sub|trunc(?:_[su]\/f(?:32|64))?|wrap\/i64|xor))\b/
},{className:"number",relevance:0,
match:/[+-]?\b(?:\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?|0x[\da-fA-F](?:_?[\da-fA-F])*(?:\.[\da-fA-F](?:_?[\da-fA-D])*)?(?:[pP][+-]?\d(?:_?\d)*)?)\b|\binf\b|\bnan(?::0x[\da-fA-F](?:_?[\da-fA-D])*)?\b/
}]}}})();hljs.registerLanguage("wasm",e)})();/*! `python` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const n=e.regex,a=/[\p{XID_Start}_]\p{XID_Continue}*/u,i=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],s={
$pattern:/[A-Za-z]\w+|__\w+__/,keyword:i,
built_in:["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],
literal:["__debug__","Ellipsis","False","None","NotImplemented","True"],
type:["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union"]
},t={className:"meta",begin:/^(>>>|\.\.\.) /},r={className:"subst",begin:/\{/,
end:/\}/,keywords:s,illegal:/#/},l={begin:/\{\{/,relevance:0},b={
className:"string",contains:[e.BACKSLASH_ESCAPE],variants:[{
begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,
contains:[e.BACKSLASH_ESCAPE,t],relevance:10},{
begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,
contains:[e.BACKSLASH_ESCAPE,t],relevance:10},{
begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,
contains:[e.BACKSLASH_ESCAPE,t,l,r]},{begin:/([fF][rR]|[rR][fF]|[fF])"""/,
end:/"""/,contains:[e.BACKSLASH_ESCAPE,t,l,r]},{begin:/([uU]|[rR])'/,end:/'/,
relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{
begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,
end:/"/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,
contains:[e.BACKSLASH_ESCAPE,l,r]},{begin:/([fF][rR]|[rR][fF]|[fF])"/,end:/"/,
contains:[e.BACKSLASH_ESCAPE,l,r]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]
},o="[0-9](_?[0-9])*",c=`(\\b(${o}))?\\.(${o})|\\b(${o})\\.`,d="\\b|"+i.join("|"),g={
className:"number",relevance:0,variants:[{
begin:`(\\b(${o})|(${c}))[eE][+-]?(${o})[jJ]?(?=${d})`},{begin:`(${c})[jJ]?`},{
begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${d})`},{
begin:`\\b0[bB](_?[01])+[lL]?(?=${d})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${d})`
},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${d})`},{begin:`\\b(${o})[jJ](?=${d})`
}]},p={className:"comment",begin:n.lookahead(/# type:/),end:/$/,keywords:s,
contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},m={
className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,
end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,
contains:["self",t,g,b,e.HASH_COMMENT_MODE]}]};return r.contains=[b,g,t],{
name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:s,
illegal:/(<\/|->|\?)|=>/,contains:[t,g,{begin:/\bself\b/},{beginKeywords:"if",
relevance:0},b,p,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,a],scope:{
1:"keyword",3:"title.function"},contains:[m]},{variants:[{
match:[/\bclass/,/\s+/,a,/\s*/,/\(\s*/,a,/\s*\)/]},{match:[/\bclass/,/\s+/,a]}],
scope:{1:"keyword",3:"title.class",6:"title.class.inherited"}},{
className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[g,m,b]}]}}})()
;hljs.registerLanguage("python",e)})();/*! `python-repl` grammar compiled for Highlight.js 11.7.0 */
(()=>{var a=(()=>{"use strict";return a=>({aliases:["pycon"],contains:[{
className:"meta.prompt",starts:{end:/ |$/,starts:{end:"$",subLanguage:"python"}
},variants:[{begin:/^>>>(?=[ ]|$)/},{begin:/^\.\.\.(?=[ ]|$)/}]}]})})()
;hljs.registerLanguage("python-repl",a)})();/*! `ini` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n=e.regex,a={className:"number",
relevance:0,variants:[{begin:/([+-]+)?[\d]+_[\d_]+/},{begin:e.NUMBER_RE}]
},s=e.COMMENT();s.variants=[{begin:/;/,end:/$/},{begin:/#/,end:/$/}];const i={
className:"variable",variants:[{begin:/\$[\w\d"][\w\d_]*/},{begin:/\$\{(.*?)\}/
}]},t={className:"literal",begin:/\bon|off|true|false|yes|no\b/},r={
className:"string",contains:[e.BACKSLASH_ESCAPE],variants:[{begin:"'''",
end:"'''",relevance:10},{begin:'"""',end:'"""',relevance:10},{begin:'"',end:'"'
},{begin:"'",end:"'"}]},l={begin:/\[/,end:/\]/,contains:[s,t,i,r,a,"self"],
relevance:0},c=n.either(/[A-Za-z0-9_-]+/,/"(\\"|[^"])*"/,/'[^']*'/);return{
name:"TOML, also INI",aliases:["toml"],case_insensitive:!0,illegal:/\S/,
contains:[s,{className:"section",begin:/\[+/,end:/\]+/},{
begin:n.concat(c,"(\\s*\\.\\s*",c,")*",n.lookahead(/\s*=\s*[^#\s]/)),
className:"attr",starts:{end:/$/,contains:[s,l,t,i,r,a]}}]}}})()
;hljs.registerLanguage("ini",e)})();/*! `css` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;const e=["a","abbr","address","article","aside","audio","b","blockquote","body","button","canvas","caption","cite","code","dd","del","details","dfn","div","dl","dt","em","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","html","i","iframe","img","input","ins","kbd","label","legend","li","main","mark","menu","nav","object","ol","p","q","quote","samp","section","span","strong","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","ul","var","video"],i=["any-hover","any-pointer","aspect-ratio","color","color-gamut","color-index","device-aspect-ratio","device-height","device-width","display-mode","forced-colors","grid","height","hover","inverted-colors","monochrome","orientation","overflow-block","overflow-inline","pointer","prefers-color-scheme","prefers-contrast","prefers-reduced-motion","prefers-reduced-transparency","resolution","scan","scripting","update","width","min-width","max-width","min-height","max-height"],r=["active","any-link","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder-shown","read-only","read-write","required","right","root","scope","target","target-within","user-invalid","valid","visited","where"],t=["after","backdrop","before","cue","cue-region","first-letter","first-line","grammar-error","marker","part","placeholder","selection","slotted","spelling-error"],o=["align-content","align-items","align-self","all","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-repeat","background-size","block-size","border","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","clip-path","clip-rule","color","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","content-visibility","counter-increment","counter-reset","cue","cue-after","cue-before","cursor","direction","display","empty-cells","filter","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","flow","font","font-display","font-family","font-feature-settings","font-kerning","font-language-override","font-size","font-size-adjust","font-smoothing","font-stretch","font-style","font-synthesis","font-variant","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","glyph-orientation-vertical","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","ime-mode","inline-size","isolation","justify-content","left","letter-spacing","line-break","line-height","list-style","list-style-image","list-style-position","list-style-type","margin","margin-block","margin-block-end","margin-block-start","margin-bottom","margin-inline","margin-inline-end","margin-inline-start","margin-left","margin-right","margin-top","marks","mask","mask-border","mask-border-mode","mask-border-outset","mask-border-repeat","mask-border-slice","mask-border-source","mask-border-width","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","nav-down","nav-index","nav-left","nav-right","nav-up","none","normal","object-fit","object-position","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-wrap","overflow-x","overflow-y","padding","padding-block","padding-block-end","padding-block-start","padding-bottom","padding-inline","padding-inline-end","padding-inline-start","padding-left","padding-right","padding-top","page-break-after","page-break-before","page-break-inside","pause","pause-after","pause-before","perspective","perspective-origin","pointer-events","position","quotes","resize","rest","rest-after","rest-before","right","row-gap","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-stop","scroll-snap-type","scrollbar-color","scrollbar-gutter","scrollbar-width","shape-image-threshold","shape-margin","shape-outside","speak","speak-as","src","tab-size","table-layout","text-align","text-align-all","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-indent","text-justify","text-orientation","text-overflow","text-rendering","text-shadow","text-transform","text-underline-position","top","transform","transform-box","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","unicode-bidi","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index"].reverse()
;return n=>{const a=n.regex,l=(e=>({IMPORTANT:{scope:"meta",begin:"!important"},
BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:"number",
begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},FUNCTION_DISPATCH:{
className:"built_in",begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{
scope:"selector-attr",begin:/\[/,end:/\]/,illegal:"$",
contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{
scope:"number",
begin:e.NUMBER_RE+"(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
relevance:0},CSS_VARIABLE:{className:"attr",begin:/--[A-Za-z][A-Za-z0-9_-]*/}
}))(n),s=[n.APOS_STRING_MODE,n.QUOTE_STRING_MODE];return{name:"CSS",
case_insensitive:!0,illegal:/[=|'\$]/,keywords:{keyframePosition:"from to"},
classNameAliases:{keyframePosition:"selector-tag"},contains:[l.BLOCK_COMMENT,{
begin:/-(webkit|moz|ms|o)-(?=[a-z])/},l.CSS_NUMBER_MODE,{
className:"selector-id",begin:/#[A-Za-z0-9_-]+/,relevance:0},{
className:"selector-class",begin:"\\.[a-zA-Z-][a-zA-Z0-9_-]*",relevance:0
},l.ATTRIBUTE_SELECTOR_MODE,{className:"selector-pseudo",variants:[{
begin:":("+r.join("|")+")"},{begin:":(:)?("+t.join("|")+")"}]},l.CSS_VARIABLE,{
className:"attribute",begin:"\\b("+o.join("|")+")\\b"},{begin:/:/,end:/[;}{]/,
contains:[l.BLOCK_COMMENT,l.HEXCOLOR,l.IMPORTANT,l.CSS_NUMBER_MODE,...s,{
begin:/(url|data-uri)\(/,end:/\)/,relevance:0,keywords:{built_in:"url data-uri"
},contains:[...s,{className:"string",begin:/[^)]/,endsWithParent:!0,
excludeEnd:!0}]},l.FUNCTION_DISPATCH]},{begin:a.lookahead(/@/),end:"[{;]",
relevance:0,illegal:/:/,contains:[{className:"keyword",begin:/@-?\w[\w]*(-\w+)*/
},{begin:/\s/,endsWithParent:!0,excludeEnd:!0,relevance:0,keywords:{
$pattern:/[a-z-]+/,keyword:"and or not only",attribute:i.join(" ")},contains:[{
begin:/[a-z-]+(?=:)/,className:"attribute"},...s,l.CSS_NUMBER_MODE]}]},{
className:"selector-tag",begin:"\\b("+e.join("|")+")\\b"}]}}})()
;hljs.registerLanguage("css",e)})();/*! `less` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;const e=["a","abbr","address","article","aside","audio","b","blockquote","body","button","canvas","caption","cite","code","dd","del","details","dfn","div","dl","dt","em","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","html","i","iframe","img","input","ins","kbd","label","legend","li","main","mark","menu","nav","object","ol","p","q","quote","samp","section","span","strong","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","ul","var","video"],t=["any-hover","any-pointer","aspect-ratio","color","color-gamut","color-index","device-aspect-ratio","device-height","device-width","display-mode","forced-colors","grid","height","hover","inverted-colors","monochrome","orientation","overflow-block","overflow-inline","pointer","prefers-color-scheme","prefers-contrast","prefers-reduced-motion","prefers-reduced-transparency","resolution","scan","scripting","update","width","min-width","max-width","min-height","max-height"],r=["active","any-link","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder-shown","read-only","read-write","required","right","root","scope","target","target-within","user-invalid","valid","visited","where"],i=["after","backdrop","before","cue","cue-region","first-letter","first-line","grammar-error","marker","part","placeholder","selection","slotted","spelling-error"],o=["align-content","align-items","align-self","all","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-repeat","background-size","block-size","border","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","clip-path","clip-rule","color","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","content-visibility","counter-increment","counter-reset","cue","cue-after","cue-before","cursor","direction","display","empty-cells","filter","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","flow","font","font-display","font-family","font-feature-settings","font-kerning","font-language-override","font-size","font-size-adjust","font-smoothing","font-stretch","font-style","font-synthesis","font-variant","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","glyph-orientation-vertical","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","ime-mode","inline-size","isolation","justify-content","left","letter-spacing","line-break","line-height","list-style","list-style-image","list-style-position","list-style-type","margin","margin-block","margin-block-end","margin-block-start","margin-bottom","margin-inline","margin-inline-end","margin-inline-start","margin-left","margin-right","margin-top","marks","mask","mask-border","mask-border-mode","mask-border-outset","mask-border-repeat","mask-border-slice","mask-border-source","mask-border-width","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","nav-down","nav-index","nav-left","nav-right","nav-up","none","normal","object-fit","object-position","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-wrap","overflow-x","overflow-y","padding","padding-block","padding-block-end","padding-block-start","padding-bottom","padding-inline","padding-inline-end","padding-inline-start","padding-left","padding-right","padding-top","page-break-after","page-break-before","page-break-inside","pause","pause-after","pause-before","perspective","perspective-origin","pointer-events","position","quotes","resize","rest","rest-after","rest-before","right","row-gap","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-stop","scroll-snap-type","scrollbar-color","scrollbar-gutter","scrollbar-width","shape-image-threshold","shape-margin","shape-outside","speak","speak-as","src","tab-size","table-layout","text-align","text-align-all","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-indent","text-justify","text-orientation","text-overflow","text-rendering","text-shadow","text-transform","text-underline-position","top","transform","transform-box","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","unicode-bidi","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index"].reverse(),n=r.concat(i)
;return a=>{const l=(e=>({IMPORTANT:{scope:"meta",begin:"!important"},
BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:"number",
begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},FUNCTION_DISPATCH:{
className:"built_in",begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{
scope:"selector-attr",begin:/\[/,end:/\]/,illegal:"$",
contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{
scope:"number",
begin:e.NUMBER_RE+"(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
relevance:0},CSS_VARIABLE:{className:"attr",begin:/--[A-Za-z][A-Za-z0-9_-]*/}
}))(a),s=n,d="([\\w-]+|@\\{[\\w-]+\\})",c=[],g=[],b=e=>({className:"string",
begin:"~?"+e+".*?"+e}),m=(e,t,r)=>({className:e,begin:t,relevance:r}),p={
$pattern:/[a-z-]+/,keyword:"and or not only",attribute:t.join(" ")},u={
begin:"\\(",end:"\\)",contains:g,keywords:p,relevance:0}
;g.push(a.C_LINE_COMMENT_MODE,a.C_BLOCK_COMMENT_MODE,b("'"),b('"'),l.CSS_NUMBER_MODE,{
begin:"(url|data-uri)\\(",starts:{className:"string",end:"[\\)\\n]",
excludeEnd:!0}
},l.HEXCOLOR,u,m("variable","@@?[\\w-]+",10),m("variable","@\\{[\\w-]+\\}"),m("built_in","~?`[^`]*?`"),{
className:"attribute",begin:"[\\w-]+\\s*:",end:":",returnBegin:!0,excludeEnd:!0
},l.IMPORTANT,{beginKeywords:"and not"},l.FUNCTION_DISPATCH);const h=g.concat({
begin:/\{/,end:/\}/,contains:c}),f={beginKeywords:"when",endsWithParent:!0,
contains:[{beginKeywords:"and not"}].concat(g)},k={begin:d+"\\s*:",
returnBegin:!0,end:/[;}]/,relevance:0,contains:[{begin:/-(webkit|moz|ms|o)-/
},l.CSS_VARIABLE,{className:"attribute",begin:"\\b("+o.join("|")+")\\b",
end:/(?=:)/,starts:{endsWithParent:!0,illegal:"[<=$]",relevance:0,contains:g}}]
},w={className:"keyword",
begin:"@(import|media|charset|font-face|(-[a-z]+-)?keyframes|supports|document|namespace|page|viewport|host)\\b",
starts:{end:"[;{}]",keywords:p,returnEnd:!0,contains:g,relevance:0}},v={
className:"variable",variants:[{begin:"@[\\w-]+\\s*:",relevance:15},{
begin:"@[\\w-]+"}],starts:{end:"[;}]",returnEnd:!0,contains:h}},y={variants:[{
begin:"[\\.#:&\\[>]",end:"[;{}]"},{begin:d,end:/\{/}],returnBegin:!0,
returnEnd:!0,illegal:"[<='$\"]",relevance:0,
contains:[a.C_LINE_COMMENT_MODE,a.C_BLOCK_COMMENT_MODE,f,m("keyword","all\\b"),m("variable","@\\{[\\w-]+\\}"),{
begin:"\\b("+e.join("|")+")\\b",className:"selector-tag"
},l.CSS_NUMBER_MODE,m("selector-tag",d,0),m("selector-id","#"+d),m("selector-class","\\."+d,0),m("selector-tag","&",0),l.ATTRIBUTE_SELECTOR_MODE,{
className:"selector-pseudo",begin:":("+r.join("|")+")"},{
className:"selector-pseudo",begin:":(:)?("+i.join("|")+")"},{begin:/\(/,
end:/\)/,relevance:0,contains:h},{begin:"!important"},l.FUNCTION_DISPATCH]},x={
begin:`[\\w-]+:(:)?(${s.join("|")})`,returnBegin:!0,contains:[y]}
;return c.push(a.C_LINE_COMMENT_MODE,a.C_BLOCK_COMMENT_MODE,w,v,x,k,y,f,l.FUNCTION_DISPATCH),
{name:"Less",case_insensitive:!0,illegal:"[=>'/<($\"]",contains:c}}})()
;hljs.registerLanguage("less",e)})();/*! `diff` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const a=e.regex;return{name:"Diff",
aliases:["patch"],contains:[{className:"meta",relevance:10,
match:a.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,/^\*\*\* +\d+,\d+ +\*\*\*\*$/,/^--- +\d+,\d+ +----$/)
},{className:"comment",variants:[{
begin:a.either(/Index: /,/^index/,/={3,}/,/^-{3}/,/^\*{3} /,/^\+{3}/,/^diff --git/),
end:/$/},{match:/^\*{15}$/}]},{className:"addition",begin:/^\+/,end:/$/},{
className:"deletion",begin:/^-/,end:/$/},{className:"addition",begin:/^!/,
end:/$/}]}}})();hljs.registerLanguage("diff",e)})();/*! `go` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n={
keyword:["break","case","chan","const","continue","default","defer","else","fallthrough","for","func","go","goto","if","import","interface","map","package","range","return","select","struct","switch","type","var"],
type:["bool","byte","complex64","complex128","error","float32","float64","int8","int16","int32","int64","string","uint8","uint16","uint32","uint64","int","uint","uintptr","rune"],
literal:["true","false","iota","nil"],
built_in:["append","cap","close","complex","copy","imag","len","make","new","panic","print","println","real","recover","delete"]
};return{name:"Go",aliases:["golang"],keywords:n,illegal:"</",
contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:"string",
variants:[e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{begin:"`",end:"`"}]},{
className:"number",variants:[{begin:e.C_NUMBER_RE+"[i]",relevance:1
},e.C_NUMBER_MODE]},{begin:/:=/},{className:"function",beginKeywords:"func",
end:"\\s*(\\{|$)",excludeEnd:!0,contains:[e.TITLE_MODE,{className:"params",
begin:/\(/,end:/\)/,endsParent:!0,keywords:n,illegal:/["']/}]}]}}})()
;hljs.registerLanguage("go",e)})();/*! `vbnet` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const n=e.regex,t=/\d{1,2}\/\d{1,2}\/\d{4}/,a=/\d{4}-\d{1,2}-\d{1,2}/,i=/(\d|1[012])(:\d+){0,2} *(AM|PM)/,s=/\d{1,2}(:\d{1,2}){1,2}/,r={
className:"literal",variants:[{begin:n.concat(/# */,n.either(a,t),/ *#/)},{
begin:n.concat(/# */,s,/ *#/)},{begin:n.concat(/# */,i,/ *#/)},{
begin:n.concat(/# */,n.either(a,t),/ +/,n.either(i,s),/ *#/)}]
},l=e.COMMENT(/'''/,/$/,{contains:[{className:"doctag",begin:/<\/?/,end:/>/}]
}),o=e.COMMENT(null,/$/,{variants:[{begin:/'/},{begin:/([\t ]|^)REM(?=\s)/}]})
;return{name:"Visual Basic .NET",aliases:["vb"],case_insensitive:!0,
classNameAliases:{label:"symbol"},keywords:{
keyword:"addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
built_in:"addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
type:"boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
literal:"true false nothing"},
illegal:"//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",contains:[{
className:"string",begin:/"(""|[^/n])"C\b/},{className:"string",begin:/"/,
end:/"/,illegal:/\n/,contains:[{begin:/""/}]},r,{className:"number",relevance:0,
variants:[{begin:/\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/
},{begin:/\b\d[\d_]*((U?[SIL])|[%&])?/},{begin:/&H[\dA-F_]+((U?[SIL])|[%&])?/},{
begin:/&O[0-7_]+((U?[SIL])|[%&])?/},{begin:/&B[01_]+((U?[SIL])|[%&])?/}]},{
className:"label",begin:/^\w+:/},l,o,{className:"meta",
begin:/[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
end:/$/,keywords:{
keyword:"const disable else elseif enable end externalsource if region then"},
contains:[o]}]}}})();hljs.registerLanguage("vbnet",e)})();/*! `objectivec` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n=/[a-zA-Z@][a-zA-Z0-9_]*/,_={
$pattern:n,keyword:["@interface","@class","@protocol","@implementation"]}
;return{name:"Objective-C",
aliases:["mm","objc","obj-c","obj-c++","objective-c++"],keywords:{
"variable.language":["this","super"],$pattern:n,
keyword:["while","export","sizeof","typedef","const","struct","for","union","volatile","static","mutable","if","do","return","goto","enum","else","break","extern","asm","case","default","register","explicit","typename","switch","continue","inline","readonly","assign","readwrite","self","@synchronized","id","typeof","nonatomic","IBOutlet","IBAction","strong","weak","copy","in","out","inout","bycopy","byref","oneway","__strong","__weak","__block","__autoreleasing","@private","@protected","@public","@try","@property","@end","@throw","@catch","@finally","@autoreleasepool","@synthesize","@dynamic","@selector","@optional","@required","@encode","@package","@import","@defs","@compatibility_alias","__bridge","__bridge_transfer","__bridge_retained","__bridge_retain","__covariant","__contravariant","__kindof","_Nonnull","_Nullable","_Null_unspecified","__FUNCTION__","__PRETTY_FUNCTION__","__attribute__","getter","setter","retain","unsafe_unretained","nonnull","nullable","null_unspecified","null_resettable","class","instancetype","NS_DESIGNATED_INITIALIZER","NS_UNAVAILABLE","NS_REQUIRES_SUPER","NS_RETURNS_INNER_POINTER","NS_INLINE","NS_AVAILABLE","NS_DEPRECATED","NS_ENUM","NS_OPTIONS","NS_SWIFT_UNAVAILABLE","NS_ASSUME_NONNULL_BEGIN","NS_ASSUME_NONNULL_END","NS_REFINED_FOR_SWIFT","NS_SWIFT_NAME","NS_SWIFT_NOTHROW","NS_DURING","NS_HANDLER","NS_ENDHANDLER","NS_VALUERETURN","NS_VOIDRETURN"],
literal:["false","true","FALSE","TRUE","nil","YES","NO","NULL"],
built_in:["dispatch_once_t","dispatch_queue_t","dispatch_sync","dispatch_async","dispatch_once"],
type:["int","float","char","unsigned","signed","short","long","double","wchar_t","unichar","void","bool","BOOL","id|0","_Bool"]
},illegal:"</",contains:[{className:"built_in",
begin:"\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+"
},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,e.C_NUMBER_MODE,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{
className:"string",variants:[{begin:'@"',end:'"',illegal:"\\n",
contains:[e.BACKSLASH_ESCAPE]}]},{className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,
keywords:{
keyword:"if else elif endif define undef warning error line pragma ifdef ifndef include"
},contains:[{begin:/\\\n/,relevance:0},e.inherit(e.QUOTE_STRING_MODE,{
className:"string"}),{className:"string",begin:/<.*?>/,end:/$/,illegal:"\\n"
},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:"class",
begin:"("+_.keyword.join("|")+")\\b",end:/(\{|$)/,excludeEnd:!0,keywords:_,
contains:[e.UNDERSCORE_TITLE_MODE]},{begin:"\\."+e.UNDERSCORE_IDENT_RE,
relevance:0}]}}})();hljs.registerLanguage("objectivec",e)})();/*! `php` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const t=e.regex,a=/(?![A-Za-z0-9])(?![$])/,r=t.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/,a),n=t.concat(/(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/,a),o={
scope:"variable",match:"\\$+"+r},c={scope:"subst",variants:[{begin:/\$\w+/},{
begin:/\{\$/,end:/\}/}]},i=e.inherit(e.APOS_STRING_MODE,{illegal:null
}),s="[ \t\n]",l={scope:"string",variants:[e.inherit(e.QUOTE_STRING_MODE,{
illegal:null,contains:e.QUOTE_STRING_MODE.contains.concat(c)
}),i,e.END_SAME_AS_BEGIN({begin:/<<<[ \t]*(\w+)\n/,end:/[ \t]*(\w+)\b/,
contains:e.QUOTE_STRING_MODE.contains.concat(c)})]},_={scope:"number",
variants:[{begin:"\\b0[bB][01]+(?:_[01]+)*\\b"},{
begin:"\\b0[oO][0-7]+(?:_[0-7]+)*\\b"},{
begin:"\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b"},{
begin:"(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?"
}],relevance:0
},d=["false","null","true"],p=["__CLASS__","__DIR__","__FILE__","__FUNCTION__","__COMPILER_HALT_OFFSET__","__LINE__","__METHOD__","__NAMESPACE__","__TRAIT__","die","echo","exit","include","include_once","print","require","require_once","array","abstract","and","as","binary","bool","boolean","break","callable","case","catch","class","clone","const","continue","declare","default","do","double","else","elseif","empty","enddeclare","endfor","endforeach","endif","endswitch","endwhile","enum","eval","extends","final","finally","float","for","foreach","from","global","goto","if","implements","instanceof","insteadof","int","integer","interface","isset","iterable","list","match|0","mixed","new","never","object","or","private","protected","public","readonly","real","return","string","switch","throw","trait","try","unset","use","var","void","while","xor","yield"],b=["Error|0","AppendIterator","ArgumentCountError","ArithmeticError","ArrayIterator","ArrayObject","AssertionError","BadFunctionCallException","BadMethodCallException","CachingIterator","CallbackFilterIterator","CompileError","Countable","DirectoryIterator","DivisionByZeroError","DomainException","EmptyIterator","ErrorException","Exception","FilesystemIterator","FilterIterator","GlobIterator","InfiniteIterator","InvalidArgumentException","IteratorIterator","LengthException","LimitIterator","LogicException","MultipleIterator","NoRewindIterator","OutOfBoundsException","OutOfRangeException","OuterIterator","OverflowException","ParentIterator","ParseError","RangeException","RecursiveArrayIterator","RecursiveCachingIterator","RecursiveCallbackFilterIterator","RecursiveDirectoryIterator","RecursiveFilterIterator","RecursiveIterator","RecursiveIteratorIterator","RecursiveRegexIterator","RecursiveTreeIterator","RegexIterator","RuntimeException","SeekableIterator","SplDoublyLinkedList","SplFileInfo","SplFileObject","SplFixedArray","SplHeap","SplMaxHeap","SplMinHeap","SplObjectStorage","SplObserver","SplPriorityQueue","SplQueue","SplStack","SplSubject","SplTempFileObject","TypeError","UnderflowException","UnexpectedValueException","UnhandledMatchError","ArrayAccess","BackedEnum","Closure","Fiber","Generator","Iterator","IteratorAggregate","Serializable","Stringable","Throwable","Traversable","UnitEnum","WeakReference","WeakMap","Directory","__PHP_Incomplete_Class","parent","php_user_filter","self","static","stdClass"],E={
keyword:p,literal:(e=>{const t=[];return e.forEach((e=>{
t.push(e),e.toLowerCase()===e?t.push(e.toUpperCase()):t.push(e.toLowerCase())
})),t})(d),built_in:b},u=e=>e.map((e=>e.replace(/\|\d+$/,""))),g={variants:[{
match:[/new/,t.concat(s,"+"),t.concat("(?!",u(b).join("\\b|"),"\\b)"),n],scope:{
1:"keyword",4:"title.class"}}]},h=t.concat(r,"\\b(?!\\()"),m={variants:[{
match:[t.concat(/::/,t.lookahead(/(?!class\b)/)),h],scope:{2:"variable.constant"
}},{match:[/::/,/class/],scope:{2:"variable.language"}},{
match:[n,t.concat(/::/,t.lookahead(/(?!class\b)/)),h],scope:{1:"title.class",
3:"variable.constant"}},{match:[n,t.concat("::",t.lookahead(/(?!class\b)/))],
scope:{1:"title.class"}},{match:[n,/::/,/class/],scope:{1:"title.class",
3:"variable.language"}}]},I={scope:"attr",
match:t.concat(r,t.lookahead(":"),t.lookahead(/(?!::)/))},f={relevance:0,
begin:/\(/,end:/\)/,keywords:E,contains:[I,o,m,e.C_BLOCK_COMMENT_MODE,l,_,g]
},O={relevance:0,
match:[/\b/,t.concat("(?!fn\\b|function\\b|",u(p).join("\\b|"),"|",u(b).join("\\b|"),"\\b)"),r,t.concat(s,"*"),t.lookahead(/(?=\()/)],
scope:{3:"title.function.invoke"},contains:[f]};f.contains.push(O)
;const v=[I,m,e.C_BLOCK_COMMENT_MODE,l,_,g];return{case_insensitive:!1,
keywords:E,contains:[{begin:t.concat(/#\[\s*/,n),beginScope:"meta",end:/]/,
endScope:"meta",keywords:{literal:d,keyword:["new","array"]},contains:[{
begin:/\[/,end:/]/,keywords:{literal:d,keyword:["new","array"]},
contains:["self",...v]},...v,{scope:"meta",match:n}]
},e.HASH_COMMENT_MODE,e.COMMENT("//","$"),e.COMMENT("/\\*","\\*/",{contains:[{
scope:"doctag",match:"@[A-Za-z]+"}]}),{match:/__halt_compiler\(\);/,
keywords:"__halt_compiler",starts:{scope:"comment",end:e.MATCH_NOTHING_RE,
contains:[{match:/\?>/,scope:"meta",endsParent:!0}]}},{scope:"meta",variants:[{
begin:/<\?php/,relevance:10},{begin:/<\?=/},{begin:/<\?/,relevance:.1},{
begin:/\?>/}]},{scope:"variable.language",match:/\$this\b/},o,O,m,{
match:[/const/,/\s/,r],scope:{1:"keyword",3:"variable.constant"}},g,{
scope:"function",relevance:0,beginKeywords:"fn function",end:/[;{]/,
excludeEnd:!0,illegal:"[$%\\[]",contains:[{beginKeywords:"use"
},e.UNDERSCORE_TITLE_MODE,{begin:"=>",endsParent:!0},{scope:"params",
begin:"\\(",end:"\\)",excludeBegin:!0,excludeEnd:!0,keywords:E,
contains:["self",o,m,e.C_BLOCK_COMMENT_MODE,l,_]}]},{scope:"class",variants:[{
beginKeywords:"enum",illegal:/[($"]/},{beginKeywords:"class interface trait",
illegal:/[:($"]/}],relevance:0,end:/\{/,excludeEnd:!0,contains:[{
beginKeywords:"extends implements"},e.UNDERSCORE_TITLE_MODE]},{
beginKeywords:"namespace",relevance:0,end:";",illegal:/[.']/,
contains:[e.inherit(e.UNDERSCORE_TITLE_MODE,{scope:"title.class"})]},{
beginKeywords:"use",relevance:0,end:";",contains:[{
match:/\b(as|const|function)\b/,scope:"keyword"},e.UNDERSCORE_TITLE_MODE]},l,_]}
}})();hljs.registerLanguage("php",e)})();/*! `perl` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const n=e.regex,t=/[dualxmsipngr]{0,12}/,r={$pattern:/[\w.]+/,
keyword:"abs accept alarm and atan2 bind binmode bless break caller chdir chmod chomp chop chown chr chroot close closedir connect continue cos crypt dbmclose dbmopen defined delete die do dump each else elsif endgrent endhostent endnetent endprotoent endpwent endservent eof eval exec exists exit exp fcntl fileno flock for foreach fork format formline getc getgrent getgrgid getgrnam gethostbyaddr gethostbyname gethostent getlogin getnetbyaddr getnetbyname getnetent getpeername getpgrp getpriority getprotobyname getprotobynumber getprotoent getpwent getpwnam getpwuid getservbyname getservbyport getservent getsockname getsockopt given glob gmtime goto grep gt hex if index int ioctl join keys kill last lc lcfirst length link listen local localtime log lstat lt ma map mkdir msgctl msgget msgrcv msgsnd my ne next no not oct open opendir or ord our pack package pipe pop pos print printf prototype push q|0 qq quotemeta qw qx rand read readdir readline readlink readpipe recv redo ref rename require reset return reverse rewinddir rindex rmdir say scalar seek seekdir select semctl semget semop send setgrent sethostent setnetent setpgrp setpriority setprotoent setpwent setservent setsockopt shift shmctl shmget shmread shmwrite shutdown sin sleep socket socketpair sort splice split sprintf sqrt srand stat state study sub substr symlink syscall sysopen sysread sysseek system syswrite tell telldir tie tied time times tr truncate uc ucfirst umask undef unless unlink unpack unshift untie until use utime values vec wait waitpid wantarray warn when while write x|0 xor y|0"
},s={className:"subst",begin:"[$@]\\{",end:"\\}",keywords:r},i={begin:/->\{/,
end:/\}/},a={variants:[{begin:/\$\d/},{
begin:n.concat(/[$%@](\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/,"(?![A-Za-z])(?![@$%])")
},{begin:/[$%@][^\s\w{]/,relevance:0}]
},c=[e.BACKSLASH_ESCAPE,s,a],o=[/!/,/\//,/\|/,/\?/,/'/,/"/,/#/],g=(e,r,s="\\1")=>{
const i="\\1"===s?s:n.concat(s,r)
;return n.concat(n.concat("(?:",e,")"),r,/(?:\\.|[^\\\/])*?/,i,/(?:\\.|[^\\\/])*?/,s,t)
},l=(e,r,s)=>n.concat(n.concat("(?:",e,")"),r,/(?:\\.|[^\\\/])*?/,s,t),d=[a,e.HASH_COMMENT_MODE,e.COMMENT(/^=\w/,/=cut/,{
endsWithParent:!0}),i,{className:"string",contains:c,variants:[{
begin:"q[qwxr]?\\s*\\(",end:"\\)",relevance:5},{begin:"q[qwxr]?\\s*\\[",
end:"\\]",relevance:5},{begin:"q[qwxr]?\\s*\\{",end:"\\}",relevance:5},{
begin:"q[qwxr]?\\s*\\|",end:"\\|",relevance:5},{begin:"q[qwxr]?\\s*<",end:">",
relevance:5},{begin:"qw\\s+q",end:"q",relevance:5},{begin:"'",end:"'",
contains:[e.BACKSLASH_ESCAPE]},{begin:'"',end:'"'},{begin:"`",end:"`",
contains:[e.BACKSLASH_ESCAPE]},{begin:/\{\w+\}/,relevance:0},{
begin:"-?\\w+\\s*=>",relevance:0}]},{className:"number",
begin:"(\\b0[0-7_]+)|(\\b0x[0-9a-fA-F_]+)|(\\b[1-9][0-9_]*(\\.[0-9_]+)?)|[0_]\\b",
relevance:0},{
begin:"(\\/\\/|"+e.RE_STARTERS_RE+"|\\b(split|return|print|reverse|grep)\\b)\\s*",
keywords:"split return print reverse grep",relevance:0,
contains:[e.HASH_COMMENT_MODE,{className:"regexp",variants:[{
begin:g("s|tr|y",n.either(...o,{capture:!0}))},{begin:g("s|tr|y","\\(","\\)")},{
begin:g("s|tr|y","\\[","\\]")},{begin:g("s|tr|y","\\{","\\}")}],relevance:2},{
className:"regexp",variants:[{begin:/(m|qr)\/\//,relevance:0},{
begin:l("(?:m|qr)?",/\//,/\//)},{begin:l("m|qr",n.either(...o,{capture:!0
}),/\1/)},{begin:l("m|qr",/\(/,/\)/)},{begin:l("m|qr",/\[/,/\]/)},{
begin:l("m|qr",/\{/,/\}/)}]}]},{className:"function",beginKeywords:"sub",
end:"(\\s*\\(.*?\\))?[;{]",excludeEnd:!0,relevance:5,contains:[e.TITLE_MODE]},{
begin:"-\\w\\b",relevance:0},{begin:"^__DATA__$",end:"^__END__$",
subLanguage:"mojolicious",contains:[{begin:"^@@.*",end:"$",className:"comment"}]
}];return s.contains=d,i.contains=d,{name:"Perl",aliases:["pl","pm"],keywords:r,
contains:d}}})();hljs.registerLanguage("perl",e)})();/*! `php-template` grammar compiled for Highlight.js 11.7.0 */
(()=>{var n=(()=>{"use strict";return n=>({name:"PHP template",
subLanguage:"xml",contains:[{begin:/<\?(php|=)?/,end:/\?>/,subLanguage:"php",
contains:[{begin:"/\\*",end:"\\*/",skip:!0},{begin:'b"',end:'"',skip:!0},{
begin:"b'",end:"'",skip:!0},n.inherit(n.APOS_STRING_MODE,{illegal:null,
className:null,contains:null,skip:!0}),n.inherit(n.QUOTE_STRING_MODE,{
illegal:null,className:null,contains:null,skip:!0})]}]})})()
;hljs.registerLanguage("php-template",n)})();/*! `sql` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{
const r=e.regex,t=e.COMMENT("--","$"),n=["true","false","unknown"],a=["bigint","binary","blob","boolean","char","character","clob","date","dec","decfloat","decimal","float","int","integer","interval","nchar","nclob","national","numeric","real","row","smallint","time","timestamp","varchar","varying","varbinary"],i=["abs","acos","array_agg","asin","atan","avg","cast","ceil","ceiling","coalesce","corr","cos","cosh","count","covar_pop","covar_samp","cume_dist","dense_rank","deref","element","exp","extract","first_value","floor","json_array","json_arrayagg","json_exists","json_object","json_objectagg","json_query","json_table","json_table_primitive","json_value","lag","last_value","lead","listagg","ln","log","log10","lower","max","min","mod","nth_value","ntile","nullif","percent_rank","percentile_cont","percentile_disc","position","position_regex","power","rank","regr_avgx","regr_avgy","regr_count","regr_intercept","regr_r2","regr_slope","regr_sxx","regr_sxy","regr_syy","row_number","sin","sinh","sqrt","stddev_pop","stddev_samp","substring","substring_regex","sum","tan","tanh","translate","translate_regex","treat","trim","trim_array","unnest","upper","value_of","var_pop","var_samp","width_bucket"],s=["create table","insert into","primary key","foreign key","not null","alter table","add constraint","grouping sets","on overflow","character set","respect nulls","ignore nulls","nulls first","nulls last","depth first","breadth first"],o=i,c=["abs","acos","all","allocate","alter","and","any","are","array","array_agg","array_max_cardinality","as","asensitive","asin","asymmetric","at","atan","atomic","authorization","avg","begin","begin_frame","begin_partition","between","bigint","binary","blob","boolean","both","by","call","called","cardinality","cascaded","case","cast","ceil","ceiling","char","char_length","character","character_length","check","classifier","clob","close","coalesce","collate","collect","column","commit","condition","connect","constraint","contains","convert","copy","corr","corresponding","cos","cosh","count","covar_pop","covar_samp","create","cross","cube","cume_dist","current","current_catalog","current_date","current_default_transform_group","current_path","current_role","current_row","current_schema","current_time","current_timestamp","current_path","current_role","current_transform_group_for_type","current_user","cursor","cycle","date","day","deallocate","dec","decimal","decfloat","declare","default","define","delete","dense_rank","deref","describe","deterministic","disconnect","distinct","double","drop","dynamic","each","element","else","empty","end","end_frame","end_partition","end-exec","equals","escape","every","except","exec","execute","exists","exp","external","extract","false","fetch","filter","first_value","float","floor","for","foreign","frame_row","free","from","full","function","fusion","get","global","grant","group","grouping","groups","having","hold","hour","identity","in","indicator","initial","inner","inout","insensitive","insert","int","integer","intersect","intersection","interval","into","is","join","json_array","json_arrayagg","json_exists","json_object","json_objectagg","json_query","json_table","json_table_primitive","json_value","lag","language","large","last_value","lateral","lead","leading","left","like","like_regex","listagg","ln","local","localtime","localtimestamp","log","log10","lower","match","match_number","match_recognize","matches","max","member","merge","method","min","minute","mod","modifies","module","month","multiset","national","natural","nchar","nclob","new","no","none","normalize","not","nth_value","ntile","null","nullif","numeric","octet_length","occurrences_regex","of","offset","old","omit","on","one","only","open","or","order","out","outer","over","overlaps","overlay","parameter","partition","pattern","per","percent","percent_rank","percentile_cont","percentile_disc","period","portion","position","position_regex","power","precedes","precision","prepare","primary","procedure","ptf","range","rank","reads","real","recursive","ref","references","referencing","regr_avgx","regr_avgy","regr_count","regr_intercept","regr_r2","regr_slope","regr_sxx","regr_sxy","regr_syy","release","result","return","returns","revoke","right","rollback","rollup","row","row_number","rows","running","savepoint","scope","scroll","search","second","seek","select","sensitive","session_user","set","show","similar","sin","sinh","skip","smallint","some","specific","specifictype","sql","sqlexception","sqlstate","sqlwarning","sqrt","start","static","stddev_pop","stddev_samp","submultiset","subset","substring","substring_regex","succeeds","sum","symmetric","system","system_time","system_user","table","tablesample","tan","tanh","then","time","timestamp","timezone_hour","timezone_minute","to","trailing","translate","translate_regex","translation","treat","trigger","trim","trim_array","true","truncate","uescape","union","unique","unknown","unnest","update","upper","user","using","value","values","value_of","var_pop","var_samp","varbinary","varchar","varying","versioning","when","whenever","where","width_bucket","window","with","within","without","year","add","asc","collation","desc","final","first","last","view"].filter((e=>!i.includes(e))),l={
begin:r.concat(/\b/,r.either(...o),/\s*\(/),relevance:0,keywords:{built_in:o}}
;return{name:"SQL",case_insensitive:!0,illegal:/[{}]|<\//,keywords:{
$pattern:/\b[\w\.]+/,keyword:((e,{exceptions:r,when:t}={})=>{const n=t
;return r=r||[],e.map((e=>e.match(/\|\d+$/)||r.includes(e)?e:n(e)?e+"|0":e))
})(c,{when:e=>e.length<3}),literal:n,type:a,
built_in:["current_catalog","current_date","current_default_transform_group","current_path","current_role","current_schema","current_transform_group_for_type","current_user","session_user","system_time","system_user","current_time","localtime","current_timestamp","localtimestamp"]
},contains:[{begin:r.either(...s),relevance:0,keywords:{$pattern:/[\w\.]+/,
keyword:c.concat(s),literal:n,type:a}},{className:"type",
begin:r.either("double precision","large object","with timezone","without timezone")
},l,{className:"variable",begin:/@[a-z0-9]+/},{className:"string",variants:[{
begin:/'/,end:/'/,contains:[{begin:/''/}]}]},{begin:/"/,end:/"/,contains:[{
begin:/""/}]},e.C_NUMBER_MODE,e.C_BLOCK_COMMENT_MODE,t,{className:"operator",
begin:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,relevance:0}]}}})()
;hljs.registerLanguage("sql",e)})();/*! `plaintext` grammar compiled for Highlight.js 11.7.0 */
(()=>{var t=(()=>{"use strict";return t=>({name:"Plain text",
aliases:["text","txt"],disableAutodetect:!0})})()
;hljs.registerLanguage("plaintext",t)})();/*! `typescript` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict"
;const e="[A-Za-z$_][0-9A-Za-z$_]*",n=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends"],a=["true","false","null","undefined","NaN","Infinity"],t=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],s=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],c=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],r=["arguments","this","super","console","window","document","localStorage","module","global"],i=[].concat(c,t,s)
;function o(o){const l=o.regex,d=e,b={begin:/<[A-Za-z0-9\\._:-]+/,
end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,n)=>{
const a=e[0].length+e.index,t=e.input[a]
;if("<"===t||","===t)return void n.ignoreMatch();let s
;">"===t&&(((e,{after:n})=>{const a="</"+e[0].slice(1)
;return-1!==e.input.indexOf(a,n)})(e,{after:a})||n.ignoreMatch())
;const c=e.input.substring(a)
;((s=c.match(/^\s*=/))||(s=c.match(/^\s+extends\s+/))&&0===s.index)&&n.ignoreMatch()
}},g={$pattern:e,keyword:n,literal:a,built_in:i,"variable.language":r
},u="\\.([0-9](_?[0-9])*)",m="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",E={
className:"number",variants:[{
begin:`(\\b(${m})((${u})|\\.)?|(${u}))[eE][+-]?([0-9](_?[0-9])*)\\b`},{
begin:`\\b(${m})\\b((${u})\\b|\\.)?|(${u})\\b`},{
begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{
begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{
begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{
begin:"\\b0[0-7]+n?\\b"}],relevance:0},y={className:"subst",begin:"\\$\\{",
end:"\\}",keywords:g,contains:[]},A={begin:"html`",end:"",starts:{end:"`",
returnEnd:!1,contains:[o.BACKSLASH_ESCAPE,y],subLanguage:"xml"}},p={
begin:"css`",end:"",starts:{end:"`",returnEnd:!1,
contains:[o.BACKSLASH_ESCAPE,y],subLanguage:"css"}},_={className:"string",
begin:"`",end:"`",contains:[o.BACKSLASH_ESCAPE,y]},N={className:"comment",
variants:[o.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{
begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",
begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,
excludeBegin:!0,relevance:0},{className:"variable",begin:d+"(?=\\s*(-)|$)",
endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]
}),o.C_BLOCK_COMMENT_MODE,o.C_LINE_COMMENT_MODE]
},f=[o.APOS_STRING_MODE,o.QUOTE_STRING_MODE,A,p,_,{match:/\$\d+/},E]
;y.contains=f.concat({begin:/\{/,end:/\}/,keywords:g,contains:["self"].concat(f)
});const h=[].concat(N,y.contains),v=h.concat([{begin:/\(/,end:/\)/,keywords:g,
contains:["self"].concat(h)}]),S={className:"params",begin:/\(/,end:/\)/,
excludeBegin:!0,excludeEnd:!0,keywords:g,contains:v},w={variants:[{
match:[/class/,/\s+/,d,/\s+/,/extends/,/\s+/,l.concat(d,"(",l.concat(/\./,d),")*")],
scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{
match:[/class/,/\s+/,d],scope:{1:"keyword",3:"title.class"}}]},R={relevance:0,
match:l.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
className:"title.class",keywords:{_:[...t,...s]}},x={variants:[{
match:[/function/,/\s+/,d,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],
className:{1:"keyword",3:"title.function"},label:"func.def",contains:[S],
illegal:/%/},k={
match:l.concat(/\b/,(O=[...c,"super","import"],l.concat("(?!",O.join("|"),")")),d,l.lookahead(/\(/)),
className:"title.function",relevance:0};var O;const I={
begin:l.concat(/\./,l.lookahead(l.concat(d,/(?![0-9A-Za-z$_(])/))),end:d,
excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},C={
match:[/get|set/,/\s+/,d,/(?=\()/],className:{1:"keyword",3:"title.function"},
contains:[{begin:/\(\)/},S]
},T="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+o.UNDERSCORE_IDENT_RE+")\\s*=>",M={
match:[/const|var|let/,/\s+/,d,/\s*/,/=\s*/,/(async\s*)?/,l.lookahead(T)],
keywords:"async",className:{1:"keyword",3:"title.function"},contains:[S]}
;return{name:"Javascript",aliases:["js","jsx","mjs","cjs"],keywords:g,exports:{
PARAMS_CONTAINS:v,CLASS_REFERENCE:R},illegal:/#(?![$_A-z])/,
contains:[o.SHEBANG({label:"shebang",binary:"node",relevance:5}),{
label:"use_strict",className:"meta",relevance:10,
begin:/^\s*['"]use (strict|asm)['"]/
},o.APOS_STRING_MODE,o.QUOTE_STRING_MODE,A,p,_,N,{match:/\$\d+/},E,R,{
className:"attr",begin:d+l.lookahead(":"),relevance:0},M,{
begin:"("+o.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",
keywords:"return throw case",relevance:0,contains:[N,o.REGEXP_MODE,{
className:"function",begin:T,returnBegin:!0,end:"\\s*=>",contains:[{
className:"params",variants:[{begin:o.UNDERSCORE_IDENT_RE,relevance:0},{
className:null,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,
excludeEnd:!0,keywords:g,contains:v}]}]},{begin:/,/,relevance:0},{match:/\s+/,
relevance:0},{variants:[{begin:"<>",end:"</>"},{
match:/<[A-Za-z0-9\\._:-]+\s*\/>/},{begin:b.begin,
"on:begin":b.isTrulyOpeningTag,end:b.end}],subLanguage:"xml",contains:[{
begin:b.begin,end:b.end,skip:!0,contains:["self"]}]}]},x,{
beginKeywords:"while if switch catch for"},{
begin:"\\b(?!function)"+o.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
returnBegin:!0,label:"func.def",contains:[S,o.inherit(o.TITLE_MODE,{begin:d,
className:"title.function"})]},{match:/\.\.\./,relevance:0},I,{match:"\\$"+d,
relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},
contains:[S]},k,{relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,
className:"variable.constant"},w,C,{match:/\$[(.]/}]}}return t=>{
const s=o(t),c=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],l={
beginKeywords:"namespace",end:/\{/,excludeEnd:!0,
contains:[s.exports.CLASS_REFERENCE]},d={beginKeywords:"interface",end:/\{/,
excludeEnd:!0,keywords:{keyword:"interface extends",built_in:c},
contains:[s.exports.CLASS_REFERENCE]},b={$pattern:e,
keyword:n.concat(["type","namespace","interface","public","private","protected","implements","declare","abstract","readonly","enum","override"]),
literal:a,built_in:i.concat(c),"variable.language":r},g={className:"meta",
begin:"@[A-Za-z$_][0-9A-Za-z$_]*"},u=(e,n,a)=>{
const t=e.contains.findIndex((e=>e.label===n))
;if(-1===t)throw Error("can not find mode to replace");e.contains.splice(t,1,a)}
;return Object.assign(s.keywords,b),
s.exports.PARAMS_CONTAINS.push(g),s.contains=s.contains.concat([g,l,d]),
u(s,"shebang",t.SHEBANG()),u(s,"use_strict",{className:"meta",relevance:10,
begin:/^\s*['"]use strict['"]/
}),s.contains.find((e=>"func.def"===e.label)).relevance=0,Object.assign(s,{
name:"TypeScript",aliases:["ts","tsx"]}),s}})()
;hljs.registerLanguage("typescript",e)})();/*! `csharp` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";return e=>{const n={
keyword:["abstract","as","base","break","case","catch","class","const","continue","do","else","event","explicit","extern","finally","fixed","for","foreach","goto","if","implicit","in","interface","internal","is","lock","namespace","new","operator","out","override","params","private","protected","public","readonly","record","ref","return","scoped","sealed","sizeof","stackalloc","static","struct","switch","this","throw","try","typeof","unchecked","unsafe","using","virtual","void","volatile","while"].concat(["add","alias","and","ascending","async","await","by","descending","equals","from","get","global","group","init","into","join","let","nameof","not","notnull","on","or","orderby","partial","remove","select","set","unmanaged","value|0","var","when","where","with","yield"]),
built_in:["bool","byte","char","decimal","delegate","double","dynamic","enum","float","int","long","nint","nuint","object","sbyte","short","string","ulong","uint","ushort"],
literal:["default","false","null","true"]},a=e.inherit(e.TITLE_MODE,{
begin:"[a-zA-Z](\\.?\\w)*"}),i={className:"number",variants:[{
begin:"\\b(0b[01']+)"},{
begin:"(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)(u|U|l|L|ul|UL|f|F|b|B)"},{
begin:"(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
}],relevance:0},s={className:"string",begin:'@"',end:'"',contains:[{begin:'""'}]
},t=e.inherit(s,{illegal:/\n/}),r={className:"subst",begin:/\{/,end:/\}/,
keywords:n},l=e.inherit(r,{illegal:/\n/}),c={className:"string",begin:/\$"/,
end:'"',illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/
},e.BACKSLASH_ESCAPE,l]},o={className:"string",begin:/\$@"/,end:'"',contains:[{
begin:/\{\{/},{begin:/\}\}/},{begin:'""'},r]},d=e.inherit(o,{illegal:/\n/,
contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:'""'},l]})
;r.contains=[o,c,s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,i,e.C_BLOCK_COMMENT_MODE],
l.contains=[d,c,t,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,i,e.inherit(e.C_BLOCK_COMMENT_MODE,{
illegal:/\n/})];const g={variants:[o,c,s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]
},E={begin:"<",end:">",contains:[{beginKeywords:"in out"},a]
},_=e.IDENT_RE+"(<"+e.IDENT_RE+"(\\s*,\\s*"+e.IDENT_RE+")*>)?(\\[\\])?",b={
begin:"@"+e.IDENT_RE,relevance:0};return{name:"C#",aliases:["cs","c#"],
keywords:n,illegal:/::/,contains:[e.COMMENT("///","$",{returnBegin:!0,
contains:[{className:"doctag",variants:[{begin:"///",relevance:0},{
begin:"\x3c!--|--\x3e"},{begin:"</?",end:">"}]}]
}),e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:"meta",begin:"#",
end:"$",keywords:{
keyword:"if else elif endif define undef warning error line region endregion pragma checksum"
}},g,i,{beginKeywords:"class interface",relevance:0,end:/[{;=]/,
illegal:/[^\s:,]/,contains:[{beginKeywords:"where class"
},a,E,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:"namespace",
relevance:0,end:/[{;=]/,illegal:/[^\s:]/,
contains:[a,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{
beginKeywords:"record",relevance:0,end:/[{;=]/,illegal:/[^\s:]/,
contains:[a,E,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:"meta",
begin:"^\\s*\\[(?=[\\w])",excludeBegin:!0,end:"\\]",excludeEnd:!0,contains:[{
className:"string",begin:/"/,end:/"/}]},{
beginKeywords:"new return throw await else",relevance:0},{className:"function",
begin:"("+_+"\\s+)+"+e.IDENT_RE+"\\s*(<[^=]+>\\s*)?\\(",returnBegin:!0,
end:/\s*[{;=]/,excludeEnd:!0,keywords:n,contains:[{
beginKeywords:"public private protected static internal protected abstract async extern override unsafe virtual new sealed partial",
relevance:0},{begin:e.IDENT_RE+"\\s*(<[^=]+>\\s*)?\\(",returnBegin:!0,
contains:[e.TITLE_MODE,E],relevance:0},{match:/\(\)/},{className:"params",
begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:n,relevance:0,
contains:[g,i,e.C_BLOCK_COMMENT_MODE]
},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},b]}}})()
;hljs.registerLanguage("csharp",e)})();/*! `swift` grammar compiled for Highlight.js 11.7.0 */
(()=>{var e=(()=>{"use strict";function e(e){
return e?"string"==typeof e?e:e.source:null}function a(e){return t("(?=",e,")")}
function t(...a){return a.map((a=>e(a))).join("")}function n(...a){const t=(e=>{
const a=e[e.length-1]
;return"object"==typeof a&&a.constructor===Object?(e.splice(e.length-1,1),a):{}
})(a);return"("+(t.capture?"":"?:")+a.map((a=>e(a))).join("|")+")"}
const i=e=>t(/\b/,e,/\w$/.test(e)?/\b/:/\B/),s=["Protocol","Type"].map(i),u=["init","self"].map(i),c=["Any","Self"],r=["actor","any","associatedtype","async","await",/as\?/,/as!/,"as","break","case","catch","class","continue","convenience","default","defer","deinit","didSet","distributed","do","dynamic","else","enum","extension","fallthrough",/fileprivate\(set\)/,"fileprivate","final","for","func","get","guard","if","import","indirect","infix",/init\?/,/init!/,"inout",/internal\(set\)/,"internal","in","is","isolated","nonisolated","lazy","let","mutating","nonmutating",/open\(set\)/,"open","operator","optional","override","postfix","precedencegroup","prefix",/private\(set\)/,"private","protocol",/public\(set\)/,"public","repeat","required","rethrows","return","set","some","static","struct","subscript","super","switch","throws","throw",/try\?/,/try!/,"try","typealias",/unowned\(safe\)/,/unowned\(unsafe\)/,"unowned","var","weak","where","while","willSet"],o=["false","nil","true"],l=["assignment","associativity","higherThan","left","lowerThan","none","right"],m=["#colorLiteral","#column","#dsohandle","#else","#elseif","#endif","#error","#file","#fileID","#fileLiteral","#filePath","#function","#if","#imageLiteral","#keyPath","#line","#selector","#sourceLocation","#warn_unqualified_access","#warning"],p=["abs","all","any","assert","assertionFailure","debugPrint","dump","fatalError","getVaList","isKnownUniquelyReferenced","max","min","numericCast","pointwiseMax","pointwiseMin","precondition","preconditionFailure","print","readLine","repeatElement","sequence","stride","swap","swift_unboxFromSwiftValueWithType","transcode","type","unsafeBitCast","unsafeDowncast","withExtendedLifetime","withUnsafeMutablePointer","withUnsafePointer","withVaList","withoutActuallyEscaping","zip"],d=n(/[/=\-+!*%<>&|^~?]/,/[\u00A1-\u00A7]/,/[\u00A9\u00AB]/,/[\u00AC\u00AE]/,/[\u00B0\u00B1]/,/[\u00B6\u00BB\u00BF\u00D7\u00F7]/,/[\u2016-\u2017]/,/[\u2020-\u2027]/,/[\u2030-\u203E]/,/[\u2041-\u2053]/,/[\u2055-\u205E]/,/[\u2190-\u23FF]/,/[\u2500-\u2775]/,/[\u2794-\u2BFF]/,/[\u2E00-\u2E7F]/,/[\u3001-\u3003]/,/[\u3008-\u3020]/,/[\u3030]/),F=n(d,/[\u0300-\u036F]/,/[\u1DC0-\u1DFF]/,/[\u20D0-\u20FF]/,/[\uFE00-\uFE0F]/,/[\uFE20-\uFE2F]/),b=t(d,F,"*"),h=n(/[a-zA-Z_]/,/[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,/[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,/[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,/[\u1E00-\u1FFF]/,/[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,/[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,/[\u2C00-\u2DFF\u2E80-\u2FFF]/,/[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,/[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,/[\uFE47-\uFEFE\uFF00-\uFFFD]/),f=n(h,/\d/,/[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),w=t(h,f,"*"),y=t(/[A-Z]/,f,"*"),g=["autoclosure",t(/convention\(/,n("swift","block","c"),/\)/),"discardableResult","dynamicCallable","dynamicMemberLookup","escaping","frozen","GKInspectable","IBAction","IBDesignable","IBInspectable","IBOutlet","IBSegueAction","inlinable","main","nonobjc","NSApplicationMain","NSCopying","NSManaged",t(/objc\(/,w,/\)/),"objc","objcMembers","propertyWrapper","requires_stored_property_inits","resultBuilder","testable","UIApplicationMain","unknown","usableFromInline"],E=["iOS","iOSApplicationExtension","macOS","macOSApplicationExtension","macCatalyst","macCatalystApplicationExtension","watchOS","watchOSApplicationExtension","tvOS","tvOSApplicationExtension","swift"]
;return e=>{const d={match:/\s+/,relevance:0},h=e.COMMENT("/\\*","\\*/",{
contains:["self"]}),v=[e.C_LINE_COMMENT_MODE,h],A={match:[/\./,n(...s,...u)],
className:{2:"keyword"}},N={match:t(/\./,n(...r)),relevance:0
},C=r.filter((e=>"string"==typeof e)).concat(["_|0"]),D={variants:[{
className:"keyword",
match:n(...r.filter((e=>"string"!=typeof e)).concat(c).map(i),...u)}]},k={
$pattern:n(/\b\w+/,/#\w+/),keyword:C.concat(m),literal:o},B=[A,N,D],_=[{
match:t(/\./,n(...p)),relevance:0},{className:"built_in",
match:t(/\b/,n(...p),/(?=\()/)}],S={match:/->/,relevance:0},M=[S,{
className:"operator",relevance:0,variants:[{match:b},{match:`\\.(\\.|${F})+`}]
}],x="([0-9a-fA-F]_*)+",I={className:"number",relevance:0,variants:[{
match:"\\b(([0-9]_*)+)(\\.(([0-9]_*)+))?([eE][+-]?(([0-9]_*)+))?\\b"},{
match:`\\b0x(${x})(\\.(${x}))?([pP][+-]?(([0-9]_*)+))?\\b`},{
match:/\b0o([0-7]_*)+\b/},{match:/\b0b([01]_*)+\b/}]},L=(e="")=>({
className:"subst",variants:[{match:t(/\\/,e,/[0\\tnr"']/)},{
match:t(/\\/,e,/u\{[0-9a-fA-F]{1,8}\}/)}]}),O=(e="")=>({className:"subst",
match:t(/\\/,e,/[\t ]*(?:[\r\n]|\r\n)/)}),T=(e="")=>({className:"subst",
label:"interpol",begin:t(/\\/,e,/\(/),end:/\)/}),$=(e="")=>({begin:t(e,/"""/),
end:t(/"""/,e),contains:[L(e),O(e),T(e)]}),j=(e="")=>({begin:t(e,/"/),
end:t(/"/,e),contains:[L(e),T(e)]}),P={className:"string",
variants:[$(),$("#"),$("##"),$("###"),j(),j("#"),j("##"),j("###")]},K={
match:t(/`/,w,/`/)},z=[K,{className:"variable",match:/\$\d+/},{
className:"variable",match:`\\$${f}+`}],q=[{match:/(@|#(un)?)available/,
className:"keyword",starts:{contains:[{begin:/\(/,end:/\)/,keywords:E,
contains:[...M,I,P]}]}},{className:"keyword",match:t(/@/,n(...g))},{
className:"meta",match:t(/@/,w)}],U={match:a(/\b[A-Z]/),relevance:0,contains:[{
className:"type",
match:t(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,f,"+")
},{className:"type",match:y,relevance:0},{match:/[?!]+/,relevance:0},{
match:/\.\.\./,relevance:0},{match:t(/\s+&\s+/,a(y)),relevance:0}]},Z={
begin:/</,end:/>/,keywords:k,contains:[...v,...B,...q,S,U]};U.contains.push(Z)
;const V={begin:/\(/,end:/\)/,relevance:0,keywords:k,contains:["self",{
match:t(w,/\s*:/),keywords:"_|0",relevance:0
},...v,...B,..._,...M,I,P,...z,...q,U]},W={begin:/</,end:/>/,contains:[...v,U]
},G={begin:/\(/,end:/\)/,keywords:k,contains:[{
begin:n(a(t(w,/\s*:/)),a(t(w,/\s+/,w,/\s*:/))),end:/:/,relevance:0,contains:[{
className:"keyword",match:/\b_\b/},{className:"params",match:w}]
},...v,...B,...M,I,P,...q,U,V],endsParent:!0,illegal:/["']/},R={
match:[/func/,/\s+/,n(K.match,w,b)],className:{1:"keyword",3:"title.function"},
contains:[W,G,d],illegal:[/\[/,/%/]},X={
match:[/\b(?:subscript|init[?!]?)/,/\s*(?=[<(])/],className:{1:"keyword"},
contains:[W,G,d],illegal:/\[|%/},H={match:[/operator/,/\s+/,b],className:{
1:"keyword",3:"title"}},J={begin:[/precedencegroup/,/\s+/,y],className:{
1:"keyword",3:"title"},contains:[U],keywords:[...l,...o],end:/}/}
;for(const e of P.variants){const a=e.contains.find((e=>"interpol"===e.label))
;a.keywords=k;const t=[...B,..._,...M,I,P,...z];a.contains=[...t,{begin:/\(/,
end:/\)/,contains:["self",...t]}]}return{name:"Swift",keywords:k,
contains:[...v,R,X,{beginKeywords:"struct protocol class extension enum actor",
end:"\\{",excludeEnd:!0,keywords:k,contains:[e.inherit(e.TITLE_MODE,{
className:"title.class",begin:/[A-Za-z$_][\u00C0-\u02B80-9A-Za-z$_]*/}),...B]
},H,J,{beginKeywords:"import",end:/$/,contains:[...v],relevance:0
},...B,..._,...M,I,P,...z,...q,U,V]}}})();hljs.registerLanguage("swift",e)})();
;/* ---- scripts/utils.js ---- */

function processStyles(element, styles) {
    // Exigim que hi haja almenys uns dos punts perque siga una declaracio CSS:
    // aixi styles="col-md-4" (que en realitat hauria de ser classes=) segueix
    // sense fer res, en lloc de deixar un style="" buit a l'element.
    if (styles && styles.indexOf(':') !== -1) {
        // Deixem que el navegador parsege la declaracio: amb split(':') es
        // perdia qualsevol valor que continguera dos punts, com ara
        // background: url(https://...) o els gradients.
        element.style.cssText += ';' + styles;
    }
    return element;
}

function processClasses(element, classes) {
    if (classes && classes.length > 0) {
        // Separem per qualsevol espai en blanc i descartem els buits: amb
        // split(' ') un doble espai generava '' i classList.add('') llancava
        // InvalidCharacterError, que trencava el render del component.
        classes = classes.trim().split(/\s+/).filter(c => c.length > 0);
        for (let c of classes) {
            element.classList.add(c);
        }
    }
    return element;
}

function isExternalUrl(url) {
    try {
        return new URL(url, window.location.href).hostname !== window.location.hostname;
    } catch (e) {
        // URL relativa mal formada o similar: la tractem com a interna.
        return false;
    }
}

function processTextBoldAndLinks(text) {
    // Negreta: *text*. Exclou l'asterisc mateix del contingut (perque no
    // s'ho mengera tot fins al darrer asterisc de la frase quan n'hi ha mes
    // d'un parell) i exigeix que no hi haja espai enganxat als asteriscs
    // (perque /* comentaris */ de codi no es confonguen amb negreta).
    let formattedText = text.replace(/\*([^*\s](?:[^*]*?[^*\s])?)\*/g, '<strong>$1</strong>');

    // Cursiva: ~text~. Amb el mateix criteri que la negreta.
    formattedText = formattedText.replace(/~([^~\s](?:[^~]*?[^~\s])?)~/g, '<em>$1</em>');

    // Enllaços [text](url), amb suport per a |download. Nomes s'obrin en
    // pestanya nova si son a un altre lloc: un enllaç intern (a una altra
    // pagina del mateix lloc) navega a la mateixa pestanya, com faria
    // qualsevol enllaç normal.
    const finalText = formattedText.replace(
        /\[([^\]|]+)(\|download)?\]\((.*?)\)/g,
        (match, linkText, downloadFlag, url) => {
            const downloadAttr = downloadFlag ? ' download' : '';
            const targetAttr = isExternalUrl(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `<a href="${url}"${targetAttr}${downloadAttr}>${linkText}</a>`;
        }
    );

    return finalText;
}

function removeAllChildren(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Copia text al porta-retalls.
 *
 * navigator.clipboard NOMES existeix en contextos segurs (https:// o
 * http://localhost). Obrint el lloc per file://, per la IP de la xarxa
 * (http://192.168.x.x:8000) o per qualsevol http:// que no siga localhost,
 * `navigator.clipboard` es undefined i el `.writeText()` peta amb
 * "Cannot read properties of undefined (reading 'writeText')".
 *
 * Per a eixos casos caiem al metode antic: un <textarea> fora de pantalla,
 * seleccionar-lo i document.execCommand('copy'). Esta obsolet pero funciona
 * en tots els navegadors i no exigix context segur.
 *
 * Torna una Promise<boolean>: true si s'ha copiat, false si no s'ha pogut.
 */
async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Pot fallar si l'usuari denega el permis: provem el fallback.
            console.warn('copyToClipboard: ha fallat navigator.clipboard, provem execCommand', err);
        }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    // Fora de la vista i sense provocar scroll ni zoom al mobil.
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);

    // En iOS .select() a soles no basta.
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let ok = false;
    try {
        ok = document.execCommand('copy');
    } catch (err) {
        console.error('copyToClipboard: execCommand tambe ha fallat', err);
    }

    document.body.removeChild(textarea);
    return ok;
}

/**
 * Llig un text en veu alta amb la síntesi de veu del navegador (DUA:
 * «botó d'escoltar» dels jocs i de les missions). Tria una veu catalana si
 * n'hi ha; si no, una de castellana; si no, la que done el navegador.
 * Torna false si el navegador no té síntesi de veu.
 */
function vfSpeak(text) {
    if (!('speechSynthesis' in window) || !text) {
        return false;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ca-ES';
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => /^ca/i.test(v.lang)) || voices.find((v) => /^es/i.test(v.lang));
    if (voice) {
        u.voice = voice;
    }
    window.speechSynthesis.speak(u);
    return true;
}

/**
 * Crea un botó-icona d'«Escolta» (classe .vf-icon-btn) que llig en veu alta
 * el text que torna getText() en el moment del clic. Si el navegador no té
 * síntesi de veu, no crea res (torna null).
 */
function vfSpeakButton(getText, label) {
    if (!('speechSynthesis' in window)) {
        return null;
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.classList.add('vf-icon-btn', 'vf-speak-btn');
    btn.setAttribute('aria-label', label || 'Escolta el text');
    btn.title = label || 'Escolta el text';
    btn.innerHTML = '<i class="fas fa-volume-up" aria-hidden="true"></i>';
    btn.addEventListener('click', () => {
        vfSpeak(typeof getText === 'function' ? getText() : getText);
    });
    return btn;
}

/**
 * Magatzem de segells i missions de l'Agència de Ciberagents (vf-stamp,
 * vf-levels i el carnet digital de unitats/ordinadors/agencia-ciberagents/).
 * Es guarda en localStorage del navegador de l'alumne: res ix de l'ordinador.
 */
const VF_AGENCIA_KEY = 'vf-agencia-segells';

function vfAgenciaGet() {
    try {
        return JSON.parse(localStorage.getItem(VF_AGENCIA_KEY)) || {};
    } catch (e) {
        return {};
    }
}

function vfAgenciaSet(id, value) {
    const data = vfAgenciaGet();
    if (value) {
        data[id] = true;
    } else {
        delete data[id];
    }
    try {
        localStorage.setItem(VF_AGENCIA_KEY, JSON.stringify(data));
    } catch (e) {
        // Navegació privada o emmagatzematge ple: el segell es veu en
        // aquesta pàgina però no es recordarà.
    }
    document.dispatchEvent(new CustomEvent('vf-agencia-change', { detail: { id: id, value: value } }));
}

;/* ---- components/vf-element.js ---- */
// Classe base comuna per als components vf-*. NOMES aporta la guarda que
// evita renderitzar dues vegades el mateix element (vegeu
// mejoras/2026_09_02_mejoras_componentes.md, ID X5): vf-content i vf-list
// desconnecten i tornen a connectar els seus fills en construir el seu
// propi contingut, i sense aquesta guarda qualsevol listener afegit en
// render() (per exemple el click de vf-col) acabaria duplicat.
//
// Cada component nomes ha d'implementar render(). Els dos que necessiten
// retardar el primer render amb un setTimeout(0) (vf-text i vf-img) ho
// declaren amb "static deferRender = true;" en lloc d'escriure el seu propi
// connectedCallback.
//
// IMPORTANT: aquest fitxer s'ha de carregar (i, per tant, aparèixer al
// <script src> de header.html) ABANS que cap altre components/vf-*.js,
// perque totes les classes vf-* l'esteneixen amb "extends VFElement".
class VFElement extends HTMLElement {
    connectedCallback() {
        if (this.dataset.vfRendered) {
            return;
        }
        this.dataset.vfRendered = 'true';

        if (this.constructor.deferRender) {
            setTimeout(() => this.render(), 0);
        } else {
            this.render();
        }
    }
}

;/* ---- components/vf-badge.js ---- */
class VFBadge extends VFElement {

    render() {
        const text = this.textContent.trim();

        const span = document.createElement('span');
        span.classList.add('vf-badge');
        span.textContent = text;

        processClasses(span, this.getAttribute('classes'));
        processStyles(span, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(span);
    }

}

customElements.define('vf-badge', VFBadge);

;/* ---- components/vf-btn.js ---- */
class VFBtn extends VFElement {

    render() {
        // Si no hay link, usar un <button> en lugar de <a>
        const hasLink = this.getAttribute('link');
        let element;
        
        if (hasLink) {
            element = document.createElement('a');
            element.href = hasLink;
            if (this.hasAttribute('newtab')) {
                element.target = "_blank";
                element.rel = "noopener noreferrer"; // Seguridad
            }
            if (this.hasAttribute('download')) {
                element.setAttribute('download', '');
            }
        } else {
            element = document.createElement('button');
            element.type = "button";
        }

        element.classList.add('btn', 'btn-primary');

        if (this.hasAttribute('inverse')) {
            element.classList.add('btn-primary-inverse');
        }

        element = processClasses(element, this.getAttribute('classes'));
        element = processStyles(element, this.getAttribute('styles'));
        // Movem els nodes en lloc de copiar nomes el text: aixi es pot
        // posar una icona o <b>/<i> dins del boto, no nomes text pla.
        element.append(...this.childNodes);

        this.innerHTML = '';
        this.appendChild(element);
    }


}

customElements.define('vf-btn', VFBtn);

;/* ---- components/vf-callout.js ---- */
class VFCallout extends VFElement {

    static ICONS = {
        atencio: 'fa-exclamation-triangle',
        consell: 'fa-lightbulb',
        exercici: 'fa-pencil-alt',
        recorda: 'fa-thumbtack'
    };

    render() {
        const type = this.getAttribute('type') || 'atencio';
        const icon = VFCallout.ICONS[type] || VFCallout.ICONS.atencio;
        // Igual que vf-quote: innerHTML per a no perdre el HTML interior,
        // i passat pel mini-llenguatge (*negreta*, [enllaç](url)...).
        const text = this.innerHTML.trim();
        const text_processed = processTextBoldAndLinks(text);

        const wrapper = document.createElement('div');
        wrapper.classList.add('vf-callout', 'vf-callout-' + type);

        const iconEl = document.createElement('i');
        iconEl.classList.add('fas', icon);
        iconEl.setAttribute('aria-hidden', 'true');

        const body = document.createElement('div');
        body.classList.add('vf-callout-body');
        body.innerHTML = text_processed;

        wrapper.appendChild(iconEl);
        wrapper.appendChild(body);

        processClasses(wrapper, this.getAttribute('classes'));
        processStyles(wrapper, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(wrapper);
    }

}

customElements.define('vf-callout', VFCallout);

;/* ---- components/vf-card.js ---- */
class VFCard extends VFElement {

    render() {
        const link = this.getAttribute('link');
        const img = this.getAttribute('img');
        const alt = this.getAttribute('alt');
        // Text pla: el titol de la targeta es sempre curt, no cal admetre
        // HTML interior com a vf-text.
        const title = this.textContent.trim();

        // Sense link (o amb el link="None" que deixava el generador quan la
        // unitat encara no existix) la targeta no es un enllaç trencat cap a
        // /None: es mostra apagada, amb l'etiqueta "Pròximament".
        const hasLink = !!link && link !== 'None' && link !== '#';
        if (!img) {
            console.warn('vf-card: falta el atributo "img"');
            return;
        }

        this.classList.add('col');

        const a = document.createElement(hasLink ? 'a' : 'div');
        a.classList.add('vf-card-link');
        if (hasLink) {
            a.href = link;
            // Com vf-btn: `newtab` obri en pestanya nova. Els enllaços a un
            // altre lloc (ferramentes externes) s'hi obrin sempre.
            if (this.hasAttribute('newtab') || isExternalUrl(link)) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
        } else {
            a.classList.add('vf-card-disabled');
        }

        const image = document.createElement('img');
        image.src = img;
        // Si no hi ha alt explicit, usem el titol: es millor descripcio
        // que alt="" per a una miniatura que enllaça a eixe mateix
        // contingut (vegeu mejoras/2026_09_03_mejoras_esteticas.md, EA1).
        image.alt = alt || title;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.classList.add('vf-card-img');
        // Logotips i captures amb fons blanc: `contain` els mostra sencers
        // en lloc de retallar-los com una foto.
        if (this.hasAttribute('contain')) {
            image.classList.add('vf-card-img-contain');
        }

        const titleEl = document.createElement('span');
        titleEl.classList.add('vf-card-title');
        titleEl.textContent = title;

        // La imatge va dins d'un marc de proporcio fixa (16:10): amb
        // l'aspect-ratio directament a l'<img>, les imatges verticals
        // (logotips) feien la targeta mes alta que les seues veines.
        const media = document.createElement('span');
        media.classList.add('vf-card-media');
        media.appendChild(image);

        a.appendChild(media);
        a.appendChild(titleEl);
        if (!hasLink) {
            const soon = document.createElement('span');
            soon.classList.add('vf-badge', 'vf-card-soon');
            soon.textContent = 'Pròximament';
            a.appendChild(soon);
        }

        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(a);
    }

}

customElements.define('vf-card', VFCard);

;/* ---- components/vf-classdata.js ---- */
// vf-classdata: dades anònimes de la classe. S'introdueix una fitxa per
// alumne (hores de son, hores de pantalla, mòbil a l'habitació) i calcula les
// mitjanes i dibuixa gràfics de columnes i de sectors, descarregables en PNG.
//
//   <vf-classdata key="ds-dades"></vf-classdata>
//
// Atributs: key (nom per a desar les dades en el navegador), styles, classes.
class VFClassdata extends VFElement {

    render() {
        this.storeKey = 'vf-classdata-' + (this.getAttribute('key') || 'classe');
        try {
            this.rows = JSON.parse(localStorage.getItem(this.storeKey)) || [];
        } catch (e) {
            this.rows = [];
        }

        const box = document.createElement('div');
        box.classList.add('vf-classdata');
        box.innerHTML =
            '<form class="vf-cd-form" autocomplete="off" novalidate>' +
            '<label>Hores que va dormir anit<input name="son" class="form-control" inputmode="decimal" placeholder="8,5"></label>' +
            '<label>Hores de pantalla ahir fora de classe<input name="pantalla" class="form-control" inputmode="decimal" placeholder="3"></label>' +
            '<label>Dorm amb el mòbil a l\'habitació?<select name="mobil" class="form-control"><option>Sí</option><option>No</option><option>No en té</option></select></label>' +
            '<button type="submit" class="btn btn-primary">Afig la fitxa</button>' +
            '</form>' +
            '<p class="vf-cd-msg" aria-live="polite"></p>' +
            '<div class="vf-cd-stats"></div>' +
            '<div class="vf-cd-charts"></div>' +
            '<details class="vf-cd-list"><summary></summary><ol></ol></details>' +
            '<button type="button" class="btn btn-link vf-cd-clear">Esborra totes les dades</button>';

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
        this.box = box;

        const form = box.querySelector('form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const num = (v) => (v.trim() === '' ? NaN : Number(v.trim().replace(',', '.')));
            const son = num(form.elements.son.value);
            const pantalla = num(form.elements.pantalla.value);
            const msg = box.querySelector('.vf-cd-msg');
            if (!(son >= 0 && son <= 24 && pantalla >= 0 && pantalla <= 24)) {
                msg.textContent = 'Escriu les dues quantitats d\'hores (entre 0 i 24).';
                return;
            }
            msg.textContent = '';
            this.rows.push({ son: son, pantalla: pantalla, mobil: form.elements.mobil.value });
            form.reset();
            form.elements.son.focus();
            this.refresh();
        });
        box.querySelector('.vf-cd-clear').addEventListener('click', () => {
            vfConfirm('S\'esborraran totes les fitxes. Continuem?').then((si) => {
                if (si) {
                    this.rows = [];
                    this.refresh();
                }
            });
        });
        this.refresh();
    }

    refresh() {
        try {
            localStorage.setItem(this.storeKey, JSON.stringify(this.rows));
        } catch (e) {
            // Sense emmagatzematge les dades duren fins que es tanca la pàgina.
        }
        const n = this.rows.length;
        const stats = this.box.querySelector('.vf-cd-stats');
        const charts = this.box.querySelector('.vf-cd-charts');
        const list = this.box.querySelector('.vf-cd-list');
        stats.innerHTML = '';
        charts.innerHTML = '';
        list.hidden = n === 0;
        this.box.querySelector('.vf-cd-clear').hidden = n === 0;
        if (!n) {
            stats.textContent = 'Encara no hi ha cap fitxa. Afig-ne i els gràfics apareixeran sols.';
            return;
        }

        const fmt = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');
        const mean = (k) => this.rows.reduce((s, r) => s + r[k], 0) / n;
        const son = fmt(mean('son'));
        const pantalla = fmt(mean('pantalla'));
        [['Fitxes', n], ['Mitjana de son', son + ' h'], ['Mitjana de pantalla', pantalla + ' h']].forEach((s) => {
            const d = document.createElement('div');
            d.innerHTML = '<strong>' + s[1] + '</strong><span>' + s[0] + '</span>';
            stats.appendChild(d);
        });

        const count = (key) => {
            const c = {};
            this.rows.forEach((r) => {
                const h = Math.round(r[key]);
                c[h] = (c[h] || 0) + 1;
            });
            return Object.keys(c).map(Number).sort((a, b) => a - b).map((h) => [h + ' h', c[h]]);
        };
        const mobil = ['Sí', 'No', 'No en té'].map((o) => [o, this.rows.filter((r) => r.mobil === o).length]);

        this.chart(charts, 'Hores de son (mitjana: ' + son + ' h)', count('son'), 'bars', 'son');
        this.chart(charts, 'Hores de pantalla (mitjana: ' + pantalla + ' h)', count('pantalla'), 'bars', 'pantalla');
        this.chart(charts, 'Mòbil a l\'habitació', mobil, 'pie', 'mobil');

        list.querySelector('summary').textContent = 'Veure o corregir les ' + n + ' fitxes';
        const ol = list.querySelector('ol');
        ol.innerHTML = '';
        this.rows.forEach((r, i) => {
            const li = document.createElement('li');
            li.textContent = 'Son ' + fmt(r.son) + ' h · Pantalla ' + fmt(r.pantalla) + ' h · Mòbil: ' + r.mobil + ' ';
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'btn btn-link';
            del.textContent = 'Esborra';
            del.addEventListener('click', () => {
                this.rows.splice(i, 1);
                this.refresh();
            });
            li.appendChild(del);
            ol.appendChild(li);
        });
    }

    chart(parent, title, data, type, name) {
        const css = getComputedStyle(document.documentElement);
        const v = (n) => css.getPropertyValue(n).trim();
        const colors = [v('--main-color'), v('--accent-color'), v('--accent-secondary')];
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 420;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', title + ': ' + data.map((d) => d[0] + ', ' + d[1]).join('; '));
        const c = canvas.getContext('2d');
        c.fillStyle = v('--white-color');
        c.fillRect(0, 0, 640, 420);
        c.fillStyle = v('--black-color');
        c.textAlign = 'center';
        c.font = 'bold 24px sans-serif';
        c.fillText(title, 320, 36);
        c.font = '18px sans-serif';
        const total = data.reduce((s, d) => s + d[1], 0);

        if (type === 'bars') {
            const max = Math.max.apply(null, data.map((d) => d[1]));
            const step = 580 / data.length;
            data.forEach((d, i) => {
                const h = 280 * d[1] / max;
                const x = 30 + i * step;
                c.fillStyle = colors[0];
                c.fillRect(x + step * 0.15, 370 - h, step * 0.7, h);
                c.fillStyle = v('--black-color');
                c.fillText(d[1], x + step / 2, 362 - h);
                c.fillText(d[0], x + step / 2, 394);
            });
            c.fillRect(30, 370, 580, 2);
        } else {
            let a = -Math.PI / 2;
            data.forEach((d, i) => {
                const b = a + 2 * Math.PI * d[1] / total;
                c.fillStyle = colors[i];
                if (d[1]) {
                    c.beginPath();
                    c.moveTo(210, 230);
                    c.arc(210, 230, 150, a, b);
                    c.fill();
                }
                a = b;
                c.fillRect(400, 170 + i * 46, 24, 24);
                c.fillStyle = v('--black-color');
                c.textAlign = 'left';
                c.fillText(d[0] + ': ' + d[1] + ' (' + Math.round(100 * d[1] / total) + ' %)', 434, 189 + i * 46);
            });
        }

        const fig = document.createElement('figure');
        const link = document.createElement('a');
        link.className = 'btn btn-primary btn-short';
        link.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega el gràfic';
        link.href = canvas.toDataURL('image/png');
        link.download = 'grafic-' + name + '.png';
        fig.appendChild(canvas);
        fig.appendChild(link);
        parent.appendChild(fig);
    }

}

customElements.define('vf-classdata', VFClassdata);

;/* ---- components/vf-code.js ---- */
class VFCode extends VFElement {

    render() {
        let pre = document.createElement('pre');
        pre.classList.add('pre_code');
        let code = document.createElement('code');
        code.classList.add('code_block');
 
        if(this.getAttribute('language')) {
            code.classList.add('language-'+this.getAttribute('language'));
        }
        const lines = this.innerHTML.trim().split('\n');

        // Indentacio a llevar de cada linia: la de la segona linia del bloc.
        // Si el codi s'ha escrit en una sola linia no hi ha segona linia; abans
        // aixo llancava TypeError i el bloc no es renderitzava.
        const secondLine = this.innerHTML.split('\n')[1];
        const totalSpaces = secondLine ? secondLine.match(/^\s*/)[0].length : 0;

        let newLines = '';
        for(let l of lines) {
            if(totalSpaces > 0 && l.substring(0, totalSpaces) === ' '.repeat(totalSpaces)) {
                l = l.substring(totalSpaces);
            }
            newLines += l + '\n';
        }

        code.innerHTML = newLines;
        pre.appendChild(code);
        this.innerHTML = '';
        this.appendChild(pre);


        // Icona dins d'un boto real: activable amb teclat i anunciada per
        // lectors de pantalla (abans era un <i> nu, nomes clicable amb ratoli).
        let iconGlyph = document.createElement('i');
        iconGlyph.classList.add('fas', 'fa-copy');
        iconGlyph.setAttribute('aria-hidden', 'true');

        let icon = document.createElement('button');
        icon.type = 'button';
        icon.classList.add('vf-icon', 'vf-icon-btn');
        icon.setAttribute('aria-label', 'Copiar codi');
        icon.appendChild(iconGlyph);
        icon.addEventListener('click', async () => {
            // Copiem el TEXT del <code>, no la cadena `newLines`: aquesta ve de
            // this.innerHTML i encara porta les entitats escapades (&lt;h1&gt;),
            // aixi que en apegar eixia el codi sense desescapar. textContent ja
            // dona els caracters reals i no s'altera pel ressaltat de hljs (que
            // nomes afig <span>).
            // copyToClipboard (scripts/utils.js) cau a execCommand quan no hi ha
            // context segur (file://, IP de la xarxa), on navigator.clipboard
            // ni tan sols existix.
            const ok = await copyToClipboard(code.textContent);
            if (!ok) {
                console.error('vf-code: no s\'ha pogut copiar el codi');
                return;
            }

            message.style.display = 'block';
            message.style.opacity = '1';

            setTimeout(() => {
                message.style.transition = 'opacity 1s';
                message.style.opacity = '0';
                setTimeout(() => message.style.display = 'none', 1000);
            }, 500);
        });

        let message = document.createElement('p');
        message.textContent = 'Copiat!';
        message.classList.add('code_copied');
        message.style.display = 'none';

        this.appendChild(icon);
        this.appendChild(message);
        // Ressaltem nomes aquest bloc, no hljs.highlightAll(): highlightAll()
        // recorre TOT el document cada vegada, i amb N blocs de codi a la
        // pagina aixo era treball O(N) per bloc (O(N²) en total) i generava
        // avisos "element already highlighted" a la consola.
        if (typeof hljs !== 'undefined') {
            hljs.highlightElement(code);
        }
    }


}

customElements.define('vf-code', VFCode);
// TO USE HTML CODE GO TO /html-helper.html
;/* ---- components/vf-col.js ---- */
class VFCol extends VFElement {
  render() {
    this.classList.add('col');

    if (this.hasAttribute('link')) {
      // Un <a> real en lloc d'un listener de click sobre l'element: aixi es
      // pot obrir amb Ctrl+clic, clic central, menu contextual ("Obrir en
      // pestanya nova"...), es pot arribar per teclat, i el navegador
      // mostra la URL de destinacio en passar-hi el ratolí per damunt.
      const a = document.createElement('a');
      a.href = this.getAttribute('link');
      // Com vf-btn: per defecte navega a la mateixa pestanya (la majoria de
      // vf-col enllacen a altres seccions del mateix lloc, com les targetes
      // d'unitats/index.html); amb l'atribut newtab s'obri en una de nova.
      if (this.hasAttribute('newtab')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.classList.add('vf-col-link');
      a.append(...this.childNodes);
      this.appendChild(a);
    }

    processClasses(this, this.getAttribute('classes'));
    processStyles(this, this.getAttribute('styles'));
  }
}
customElements.define('vf-col', VFCol);

;/* ---- components/vf-concept.js ---- */
// vf-concepts / vf-concept: teoria curta en targetes amb icona.
//
//   <vf-concepts>
//       <vf-concept icon="fa-microchip" title="Processador">
//           El *cervell*: com de ràpid pensa.
//           <vf-details summary="Vull saber-ne més">...</vf-details>
//       </vf-concept>
//   </vf-concepts>
//
// vf-concepts nomes posa la graella. vf-concept: icon (classe de
// FontAwesome, per defecte fa-lightbulb), title, color (opcional: «verd»,
// «groc», «roig», «blau» per a la vora superior), styles, classes. El
// contingut passa pel mini-llenguatge (com vf-callout) i pot portar un
// <vf-details> per a ampliar.
class VFConcepts extends VFElement {
    render() {
        this.classList.add('vf-concepts');
        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));
    }
}

class VFConcept extends VFElement {

    render() {
        const icon = this.getAttribute('icon') || 'fa-lightbulb';
        const title = this.getAttribute('title') || '';
        this.removeAttribute('title');
        const color = this.getAttribute('color');

        const html = processTextBoldAndLinks(this.innerHTML.trim());

        const card = document.createElement('div');
        card.classList.add('vf-concept');
        if (color) {
            card.classList.add('vf-concept-' + color);
        }

        const iconWrap = document.createElement('div');
        iconWrap.classList.add('vf-concept-icon');
        const i = document.createElement('i');
        // Admet «fa-x» (s'hi afig «fas») o la classe completa «far fa-x».
        icon.split(/\s+/).forEach((c) => i.classList.add(c));
        if (!/\bfa[srb]\b/.test(icon)) {
            i.classList.add('fas');
        }
        i.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(i);

        const t = document.createElement('p');
        t.classList.add('vf-concept-title');
        t.textContent = title;

        const body = document.createElement('div');
        body.classList.add('vf-concept-body');
        body.innerHTML = html;

        card.appendChild(iconWrap);
        card.appendChild(t);
        card.appendChild(body);

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-concepts', VFConcepts);
customElements.define('vf-concept', VFConcept);

;/* ---- components/vf-content.js ---- */
class VFContent extends VFElement {
    render() {
      let div = document.createElement('div');
      div.classList.add('block');

      if(this.hasAttribute('colored')) {
        div.classList.add('block_color');
      }
      div = processClasses(div, this.getAttribute('classes'));

      // Movem els nodes originals (no els reserialitzem amb innerHTML): aixi
      // no es destrueixen ni es tornen a crear els components que ja hi haja
      // a dins (vf-list, vf-title...), i no es dupliquen si ja havien
      // renderitzat abans que vf-content s'executara.
      div.append(...this.childNodes);

      // Taules escrites sense el seu <div class="table-responsive">: en
      // mobil eixamplaven la pagina sencera. Les emboliquem ací perque
      // facen scroll horitzontal dins del bloc.
      for (const table of div.querySelectorAll('table')) {
        if (table.closest('.table-responsive, vf-code, vf-preview, pre')) {
          continue;
        }
        const wrap = document.createElement('div');
        wrap.classList.add('table-responsive');
        table.replaceWith(wrap);
        wrap.appendChild(table);
      }

      this.innerHTML = '';
      this.appendChild(div);
    }

  }
  
  customElements.define('vf-content', VFContent);
  
;/* ---- components/vf-details.js ---- */
class VFDetails extends VFElement {

    render() {
        const summaryText = this.getAttribute('summary') || 'Mostra més';

        const details = document.createElement('details');
        details.classList.add('vf-details');

        const summary = document.createElement('summary');
        summary.textContent = summaryText;

        const body = document.createElement('div');
        body.classList.add('vf-details-body');
        // Movem els nodes originals (no els reserialitzem): aixi no es
        // destrueixen ni es tornen a crear els components vf-* que hi
        // haja a dins.
        body.append(...this.childNodes);

        details.appendChild(summary);
        details.appendChild(body);

        processClasses(details, this.getAttribute('classes'));
        processStyles(details, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(details);
    }

}

customElements.define('vf-details', VFDetails);

;/* ---- components/vf-diana.js ---- */
// vf-diana: diana d'autoavaluació. Cada eix es puntua de 1 a 4 i es dibuixa
// un gràfic de radar en SVG. Formativa: no es guarda enlloc.
//
//   <vf-diana axes="Participe|Cuide el que publique|Contraste el que llig|Respecte en línia"></vf-diana>
//
// Atributs: axes (obligatori, separats per «|»), max (per defecte 4),
// styles, classes.
class VFDiana extends VFElement {

    render() {
        const axes = (this.getAttribute('axes') || '').split('|').map((a) => a.trim()).filter((a) => a);
        if (axes.length < 3) {
            console.warn('vf-diana: l\'atribut "axes" necessita almenys 3 eixos');
            return;
        }
        const max = parseInt(this.getAttribute('max'), 10) || 4;
        const values = axes.map(() => 0);

        const box = document.createElement('div');
        box.classList.add('vf-diana');

        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '-130 -130 260 260');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', 'Diana d\'autoavaluació');
        svg.classList.add('vf-diana-svg');
        const R = 90;
        const pt = (i, r) => {
            const ang = -Math.PI / 2 + i * 2 * Math.PI / axes.length;
            return [Math.cos(ang) * r, Math.sin(ang) * r];
        };
        for (let ring = 1; ring <= max; ring++) {
            const c = document.createElementNS(ns, 'polygon');
            c.setAttribute('points', axes.map((a, i) => pt(i, R * ring / max).join(',')).join(' '));
            c.classList.add('vf-diana-ring');
            svg.appendChild(c);
        }
        axes.forEach((a, i) => {
            const l = document.createElementNS(ns, 'line');
            const p = pt(i, R);
            l.setAttribute('x1', 0);
            l.setAttribute('y1', 0);
            l.setAttribute('x2', p[0]);
            l.setAttribute('y2', p[1]);
            l.classList.add('vf-diana-axis');
            svg.appendChild(l);
            const tx = document.createElementNS(ns, 'text');
            const q = pt(i, R + 22);
            tx.setAttribute('x', q[0]);
            tx.setAttribute('y', q[1]);
            tx.setAttribute('text-anchor', Math.abs(q[0]) < 5 ? 'middle' : (q[0] > 0 ? 'start' : 'end'));
            tx.setAttribute('dominant-baseline', 'middle');
            tx.classList.add('vf-diana-text');
            tx.textContent = (i + 1);
            svg.appendChild(tx);
        });
        const shape = document.createElementNS(ns, 'polygon');
        shape.classList.add('vf-diana-shape');
        svg.appendChild(shape);

        const draw = () => {
            shape.setAttribute('points', values.map((v, i) => pt(i, R * v / max).join(',')).join(' '));
        };

        const list = document.createElement('div');
        list.classList.add('vf-diana-list');
        axes.forEach((a, i) => {
            const row = document.createElement('div');
            row.classList.add('vf-diana-row');
            const name = document.createElement('span');
            name.classList.add('vf-diana-name');
            name.textContent = (i + 1) + '. ' + a;
            const stars = document.createElement('span');
            stars.classList.add('vf-diana-stars');
            stars.setAttribute('role', 'radiogroup');
            stars.setAttribute('aria-label', a);
            for (let s = 1; s <= max; s++) {
                const b = document.createElement('button');
                b.type = 'button';
                b.classList.add('vf-icon-btn');
                b.setAttribute('role', 'radio');
                b.setAttribute('aria-label', s + ' de ' + max);
                b.innerHTML = '<i class="far fa-star" aria-hidden="true"></i>';
                b.addEventListener('click', () => {
                    values[i] = s;
                    stars.querySelectorAll('button').forEach((x, k) => {
                        x.innerHTML = '<i class="' + (k < s ? 'fas' : 'far') + ' fa-star" aria-hidden="true"></i>';
                        x.setAttribute('aria-checked', k === s - 1 ? 'true' : 'false');
                    });
                    draw();
                });
                stars.appendChild(b);
            }
            row.append(name, stars);
            list.appendChild(row);
        });

        // Descàrrega en PNG: es dibuixa en un llenç (l'SVG de la pàgina depén
        // del CSS i en exportar-lo perdria els colors).
        const png = document.createElement('button');
        png.type = 'button';
        png.className = 'btn btn-primary btn-short vf-diana-png';
        png.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega la diana';
        png.addEventListener('click', () => {
            if (values.some((v) => !v)) {
                vfAlert('Puntua tots els sectors abans de descarregar la diana.');
                return;
            }
            const canvas = document.createElement('canvas');
            canvas.width = 700;
            canvas.height = 620 + axes.length * 34;
            const c = canvas.getContext('2d');
            c.fillStyle = '#fff';
            c.fillRect(0, 0, canvas.width, canvas.height);
            c.textAlign = 'center';
            c.fillStyle = '#222';
            c.font = 'bold 30px sans-serif';
            c.fillText('La meua diana d\'agent', 350, 45);
            const k = 2.4;
            const path = (radius) => {
                c.beginPath();
                axes.forEach((a, i) => {
                    const p = pt(i, radius(i));
                    c.lineTo(350 + p[0] * k, 320 + p[1] * k);
                });
                c.closePath();
            };
            c.strokeStyle = '#ccc';
            c.lineWidth = 2;
            for (let ring = 1; ring <= max; ring++) {
                path(() => R * ring / max);
                c.stroke();
            }
            path((i) => R * values[i] / max);
            c.fillStyle = 'rgba(109, 95, 179, .45)';
            c.fill();
            c.strokeStyle = '#6d5fb3';
            c.lineWidth = 4;
            c.stroke();
            c.fillStyle = '#222';
            c.font = 'bold 24px sans-serif';
            axes.forEach((a, i) => {
                const p = pt(i, R + 14);
                c.fillText(i + 1, 350 + p[0] * k, 328 + p[1] * k);
            });
            c.textAlign = 'left';
            c.font = '22px sans-serif';
            axes.forEach((a, i) => c.fillText((i + 1) + '. ' + a + ': ' + values[i] + ' de ' + max, 150, 610 + i * 34));
            const link = document.createElement('a');
            link.download = 'la-meua-diana.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });

        box.append(svg, list, png);
        draw();
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-diana', VFDiana);

;/* ---- components/vf-exif.js ---- */
// vf-exif: visor de metadades EXIF d'una foto JPG, i (amb l'atribut
// `clean`) eina «Neteja la foto» que en genera una còpia sense metadades.
// TOT passa dins del navegador: la foto no es puja a cap servidor.
//
//   <vf-exif sample="assets/.../bruno_al_parc.jpg" clean></vf-exif>
//
// Atributs: sample (foto d'exemple: afig un botó per a descarregar-la i un
// altre per a obrir-la directament en el visor), clean (mostra l'eina de
// neteja), styles, classes.
class VFExif extends VFElement {

    render() {
        const sample = this.getAttribute('sample');
        const withClean = this.hasAttribute('clean');

        const box = document.createElement('div');
        box.classList.add('vf-exif');

        const head = document.createElement('div');
        head.classList.add('vf-exif-head');
        head.innerHTML = '<i class="fas fa-search-location" aria-hidden="true"></i> <span>Visor de metadades</span>'
            + '<small><i class="fas fa-lock" aria-hidden="true"></i> La foto no ix del teu ordinador</small>';
        box.appendChild(head);

        const controls = document.createElement('div');
        controls.classList.add('vf-exif-controls');

        const fileLabel = document.createElement('label');
        fileLabel.classList.add('btn', 'btn-primary', 'btn-short', 'vf-exif-file');
        fileLabel.innerHTML = '<i class="fas fa-folder-open" aria-hidden="true"></i> Tria una foto';
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/jpeg,image/*';
        input.classList.add('vf-exif-input');
        fileLabel.appendChild(input);
        controls.appendChild(fileLabel);

        if (sample) {
            const dl = document.createElement('a');
            dl.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
            dl.href = sample;
            dl.setAttribute('download', '');
            dl.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega la foto';
            controls.appendChild(dl);

            const direct = document.createElement('button');
            direct.type = 'button';
            direct.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
            direct.innerHTML = '<i class="fas fa-bolt" aria-hidden="true"></i> Obri-la directament';
            direct.addEventListener('click', () => {
                fetch(sample)
                    .then((r) => {
                        if (!r.ok) {
                            throw new Error(r.status);
                        }
                        return r.blob();
                    })
                    .then((b) => this.load(b, sample.split('/').pop()))
                    .catch(() => this.showError('No s\'ha pogut obrir la foto d\'exemple.'));
            });
            controls.appendChild(direct);
        }
        box.appendChild(controls);

        // Arrossegar i deixar anar damunt del visor.
        box.addEventListener('dragover', (e) => {
            e.preventDefault();
            box.classList.add('vf-exif-drag');
        });
        box.addEventListener('dragleave', () => box.classList.remove('vf-exif-drag'));
        box.addEventListener('drop', (e) => {
            e.preventDefault();
            box.classList.remove('vf-exif-drag');
            if (e.dataTransfer.files[0]) {
                this.load(e.dataTransfer.files[0], e.dataTransfer.files[0].name);
            }
        });

        input.addEventListener('change', () => {
            if (input.files[0]) {
                this.load(input.files[0], input.files[0].name);
            }
            input.value = '';
        });

        this.result = document.createElement('div');
        this.result.classList.add('vf-exif-result');
        this.result.setAttribute('aria-live', 'polite');
        this.result.innerHTML = '<p class="vf-exif-hint">Tria una foto JPG (o arrossega-la ací) i mira què diu sense que ningú ho sàpia.</p>';
        box.appendChild(this.result);

        if (withClean) {
            this.cleanBox = document.createElement('div');
            this.cleanBox.classList.add('vf-exif-clean');
            this.cleanBox.hidden = true;
            box.appendChild(this.cleanBox);
        }

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

    showError(msg) {
        this.result.innerHTML = '';
        const p = document.createElement('p');
        p.classList.add('vf-exif-error');
        p.innerHTML = '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ';
        p.appendChild(document.createTextNode(msg));
        this.result.appendChild(p);
    }

    load(blob, name, isClean) {
        blob.arrayBuffer().then((buf) => {
            let tags = null;
            let unsupported = false;
            try {
                tags = VFExif.parse(new DataView(buf));
            } catch (e) {
                unsupported = true;
            }
            this.show(blob, name, tags, unsupported, isClean);
        });
    }

    show(blob, name, tags, unsupported, isClean) {
        const url = URL.createObjectURL(blob);
        this.result.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.classList.add('vf-exif-grid');

        const img = document.createElement('img');
        img.src = url;
        img.alt = 'Foto oberta en el visor: ' + name;
        img.classList.add('vf-exif-thumb');
        wrap.appendChild(img);

        const data = document.createElement('div');
        const fname = document.createElement('p');
        fname.classList.add('vf-exif-name');
        fname.innerHTML = '<i class="far fa-file-image" aria-hidden="true"></i> ';
        fname.appendChild(document.createTextNode(name));
        data.appendChild(fname);

        const rows = tags ? VFExif.rows(tags) : [];
        if (rows.length === 0) {
            const ok = document.createElement('p');
            ok.classList.add('vf-exif-empty');
            ok.innerHTML = unsupported
                ? '<i class="fas fa-question-circle" aria-hidden="true"></i> Aquest visor només llig fotos JPG. Prova amb una foto .jpg.'
                : '<i class="fas fa-shield-alt" aria-hidden="true"></i> <strong>Aquesta foto no porta metadades. Bona feina!</strong>';
            data.appendChild(ok);
        } else {
            const table = document.createElement('table');
            table.classList.add('vf-exif-table');
            rows.forEach((r) => {
                const tr = document.createElement('tr');
                const th = document.createElement('th');
                th.innerHTML = '<i class="fas ' + r.icon + '" aria-hidden="true"></i> ';
                th.appendChild(document.createTextNode(r.label));
                const td = document.createElement('td');
                td.textContent = r.value;
                if (r.map) {
                    const a = document.createElement('a');
                    a.href = r.map;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.classList.add('btn', 'btn-primary', 'btn-short', 'vf-exif-map');
                    a.innerHTML = '<i class="fas fa-map-marked-alt" aria-hidden="true"></i> Obri en el mapa';
                    td.appendChild(document.createElement('br'));
                    td.appendChild(a);
                }
                tr.append(th, td);
                table.appendChild(tr);
            });
            data.appendChild(table);
            const warn = document.createElement('p');
            warn.classList.add('vf-exif-warn');
            warn.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i> Tot açò viatja amagat dins de la foto si l\'envies o la penges tal com està.';
            data.appendChild(warn);
        }
        wrap.appendChild(data);
        this.result.appendChild(wrap);

        if (this.cleanBox) {
            this.renderClean(img, name, rows.length > 0 && !isClean);
        }
    }

    renderClean(img, name, hasMeta) {
        this.cleanBox.innerHTML = '';
        this.cleanBox.hidden = !hasMeta;
        if (!hasMeta) {
            return;
        }
        const p = document.createElement('p');
        p.innerHTML = '<i class="fas fa-broom" aria-hidden="true"></i> <strong>Neteja la foto</strong>: fes-ne una còpia sense metadades (es crea en el teu navegador).';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('btn', 'btn-primary', 'btn-short');
        btn.innerHTML = '<i class="fas fa-magic" aria-hidden="true"></i> Neteja la foto';
        btn.addEventListener('click', () => {
            const draw = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
                canvas.getContext('2d').drawImage(img, 0, 0);
                canvas.toBlob((blob) => {
                    if (!blob) {
                        this.showError('No s\'ha pogut netejar la foto.');
                        return;
                    }
                    const cleanName = name.replace(/\.(jpe?g|png|webp)$/i, '') + '_neta.jpg';
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = cleanName;
                    a.classList.add('btn', 'btn-primary', 'btn-short');
                    a.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega ' + cleanName;
                    // Comprovem la còpia amb el mateix visor: ha de dir que
                    // ja no porta metadades.
                    this.load(blob, cleanName, true);
                    this.cleanBox.hidden = false;
                    this.cleanBox.innerHTML = '<p><i class="fas fa-check-circle" aria-hidden="true"></i> Còpia neta creada i comprovada amb el visor (mira dalt). Descarrega-la:</p>';
                    this.cleanBox.appendChild(a);
                }, 'image/jpeg', 0.92);
            };
            if (img.complete) {
                draw();
            } else {
                img.addEventListener('load', draw, { once: true });
            }
        });
        this.cleanBox.append(p, btn);
    }

    // ---- Lectura de l'EXIF -------------------------------------------------
    static parse(view) {
        if (view.getUint16(0) !== 0xFFD8) {
            throw new Error('no-jpeg');
        }
        let offset = 2;
        while (offset + 4 < view.byteLength) {
            if (view.getUint8(offset) !== 0xFF) {
                return null;
            }
            const marker = view.getUint8(offset + 1);
            const size = view.getUint16(offset + 2);
            // APP1 amb capçalera «Exif\0\0»
            if (marker === 0xE1 && view.getUint32(offset + 4) === 0x45786966 && view.getUint16(offset + 8) === 0) {
                return VFExif.readTiff(view, offset + 10);
            }
            if (marker === 0xDA) {
                return null;
            }
            offset += 2 + size;
        }
        return null;
    }

    static readTiff(view, start) {
        const little = view.getUint16(start) === 0x4949;
        const u16 = (o) => view.getUint16(start + o, little);
        const u32 = (o) => view.getUint32(start + o, little);
        const tags = {};
        const readIfd = (ifdOffset, names) => {
            const count = u16(ifdOffset);
            for (let i = 0; i < count; i++) {
                const e = ifdOffset + 2 + i * 12;
                const tag = u16(e);
                const type = u16(e + 2);
                const num = u32(e + 4);
                const sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
                const total = (sizes[type] || 1) * num;
                const valOff = total > 4 ? u32(e + 8) : e + 8;
                const name = names[tag];
                if (!name) {
                    continue;
                }
                if (type === 2) {
                    const bytes = new Uint8Array(view.buffer, view.byteOffset + start + valOff, num);
                    tags[name] = new TextDecoder('utf-8').decode(bytes).replace(/\0+$/, '').trim();
                } else if (type === 3) {
                    tags[name] = u16(valOff);
                } else if (type === 4) {
                    tags[name] = u32(valOff);
                } else if (type === 5) {
                    const vals = [];
                    for (let k = 0; k < num; k++) {
                        const den = u32(valOff + k * 8 + 4);
                        vals.push(den ? u32(valOff + k * 8) / den : 0);
                    }
                    tags[name] = vals;
                }
            }
        };
        const IFD0 = {
            0x010E: 'ImageDescription', 0x010F: 'Make', 0x0110: 'Model', 0x0131: 'Software',
            0x0132: 'DateTime', 0x013B: 'Artist', 0x8298: 'Copyright', 0x8769: 'ExifIFD', 0x8825: 'GPSIFD'
        };
        readIfd(u32(4), IFD0);
        if (tags.ExifIFD) {
            readIfd(tags.ExifIFD, { 0x9003: 'DateTimeOriginal' });
        }
        if (tags.GPSIFD) {
            readIfd(tags.GPSIFD, { 1: 'GPSLatitudeRef', 2: 'GPSLatitude', 3: 'GPSLongitudeRef', 4: 'GPSLongitude' });
        }
        return tags;
    }

    static rows(t) {
        const rows = [];
        if (t.Artist) {
            rows.push({ icon: 'fa-user', label: 'Autor/a', value: t.Artist });
        }
        const dt = t.DateTimeOriginal || t.DateTime;
        if (dt) {
            rows.push({ icon: 'fa-clock', label: 'Data i hora', value: VFExif.formatDate(dt) });
        }
        if (t.Make || t.Model) {
            const model = t.Model || '';
            const value = t.Make && model.toLowerCase().indexOf(t.Make.toLowerCase()) !== 0
                ? t.Make + ' ' + model : (model || t.Make);
            rows.push({ icon: 'fa-mobile-alt', label: 'Mòbil', value: value.trim() });
        }
        if (t.Software) {
            rows.push({ icon: 'fa-cog', label: 'Programa', value: t.Software });
        }
        if (t.ImageDescription) {
            rows.push({ icon: 'fa-comment-alt', label: 'Descripció', value: t.ImageDescription });
        }
        if (t.Copyright) {
            rows.push({ icon: 'fa-copyright', label: 'Drets', value: t.Copyright });
        }
        if (Array.isArray(t.GPSLatitude) && Array.isArray(t.GPSLongitude)) {
            const toDec = (a, ref, neg) => {
                const d = a[0] + (a[1] || 0) / 60 + (a[2] || 0) / 3600;
                return ref === neg ? -d : d;
            };
            const lat = toDec(t.GPSLatitude, t.GPSLatitudeRef, 'S');
            const lon = toDec(t.GPSLongitude, t.GPSLongitudeRef, 'W');
            const la = lat.toFixed(5);
            const lo = lon.toFixed(5);
            rows.push({
                icon: 'fa-map-marker-alt',
                label: 'Ubicació',
                value: 'Latitud ' + la + ' · Longitud ' + lo,
                map: 'https://www.openstreetmap.org/?mlat=' + la + '&mlon=' + lo + '#map=18/' + la + '/' + lo
            });
        }
        return rows;
    }

    static formatDate(s) {
        const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2})/.exec(s);
        if (!m) {
            return s;
        }
        const d = new Date(+m[1], +m[2] - 1, +m[3]);
        const days = ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'];
        return days[d.getDay()] + ' ' + m[3] + '/' + m[2] + '/' + m[1] + ', a les ' + m[4] + ':' + m[5];
    }

}

customElements.define('vf-exif', VFExif);

;/* ---- components/vf-frame.js ---- */
class VFFrame extends VFElement {

    render() {
      const link = this.getAttribute('link');
        if (!link) {
            console.warn('vf-frame: falta el atributo "link"');
            return;
        }
        
        const frame = document.createElement('iframe');
        frame.src = link;
        // frame-title en lloc de reusar title=: title es un atribut global
        // de HTML, aixi que si es posava directament sobre <vf-frame> el
        // navegador tambe mostrava un rotol flotant no volgut en passar-hi
        // el ratoli per damunt. Es manté title= com a alternativa per si ja
        // s'havia fet servir aixi en algun lloc (avui, cap).
        frame.title = this.getAttribute('frame-title') || this.getAttribute('title') || 'Contingut incrustat';
        // Carrega diferida: els iframes (LearningApps, Genially, Scratch,
        // YouTube...) son el mes pesat del lloc; que no baixen fins que
        // s'apropen al viewport.
        frame.loading = 'lazy';
        // Alguns embeds (Scratch, video) ofereixen el seu propi boto de
        // pantalla completa; sense aquest atribut el navegador el bloqueja.
        frame.allowFullscreen = true;
        
        processClasses(frame, this.getAttribute('classes'));
        processStyles(frame, this.getAttribute('styles'));
        
        this.appendChild(frame);
    }


}

customElements.define('vf-frame', VFFrame);

;/* ---- components/vf-hr.js ---- */
class VFHr extends VFElement {

    render() {
       const hr = document.createElement('hr');
        hr.classList.add('vf-hr');

        if (this.hasAttribute('inverse')) {
            hr.classList.add('vf-hr-inverse');
        }

        processClasses(hr, this.getAttribute('classes'));
        processStyles(hr, this.getAttribute('styles'));

        this.appendChild(hr);
    }


}

customElements.define('vf-hr', VFHr);

;/* ---- components/vf-hunt.js ---- */
// vf-hunt: «caça de dades». Una sèrie d'elements clicables; l'alumne ha de
// trobar els bons (atribut `ok`). Els bons s'il·luminen amb una explicació;
// els altres fan un «no» suau. Quan els troba tots, missatge final.
//
//   <vf-hunt title="Troba les 4 dades de la radiografia" done="Radiografia completa!">
//       <vf-item>Color: blau nit</vf-item>
//       <vf-item ok explain="El cervell del mòbil">Processador: vuit nuclis a 2,4 GHz</vf-item>
//   </vf-hunt>
//
// vf-item NO és un component (només marcatge). Atributs de vf-hunt: title,
// done (missatge final), styles, classes. De vf-item: ok, explain (text
// que apareix en trobar-lo), no (text que apareix si no ho és).
class VFHunt extends VFElement {

    render() {
        const items = Array.from(this.querySelectorAll('vf-item'));
        if (!items.length) {
            console.warn('vf-hunt: no hi ha cap <vf-item>');
            return;
        }
        const title = this.getAttribute('title') || 'Troba les dades';
        this.removeAttribute('title');
        const done = this.getAttribute('done') || 'Les has trobat totes!';
        const total = items.filter((i) => i.hasAttribute('ok')).length;
        let found = 0;

        const box = document.createElement('div');
        box.classList.add('vf-hunt');
        const head = document.createElement('div');
        head.classList.add('vf-hunt-head');
        const t = document.createElement('span');
        t.innerHTML = '<i class="fas fa-search" aria-hidden="true"></i> ';
        t.appendChild(document.createTextNode(title));
        const count = document.createElement('span');
        count.classList.add('vf-hunt-count');
        head.append(t, count);
        box.appendChild(head);

        const grid = document.createElement('div');
        grid.classList.add('vf-hunt-items');
        const msg = document.createElement('p');
        msg.classList.add('vf-hunt-msg');
        msg.setAttribute('aria-live', 'polite');

        const paint = () => {
            count.textContent = found + ' / ' + total;
        };

        items.forEach((it) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.classList.add('vf-hunt-item');
            b.innerHTML = processTextBoldAndLinks(it.innerHTML.trim());
            const ok = it.hasAttribute('ok');
            b.addEventListener('click', () => {
                if (ok) {
                    if (b.classList.contains('vf-hunt-found')) {
                        return;
                    }
                    b.classList.add('vf-hunt-found');
                    b.insertAdjacentHTML('afterbegin', '<i class="fas fa-check-circle" aria-hidden="true"></i> ');
                    b.setAttribute('aria-pressed', 'true');
                    found++;
                    paint();
                    msg.textContent = it.getAttribute('explain') || 'Molt bé!';
                    if (found === total) {
                        box.classList.add('vf-hunt-done');
                        msg.innerHTML = '<i class="fas fa-trophy" aria-hidden="true"></i> ' + processTextBoldAndLinks(done);
                    }
                } else {
                    b.classList.remove('vf-hunt-no');
                    void b.offsetWidth;
                    b.classList.add('vf-hunt-no');
                    msg.textContent = it.getAttribute('no') || 'Aquesta no és. Busca una altra!';
                }
            });
            grid.appendChild(b);
        });
        box.append(grid, msg);
        paint();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-hunt', VFHunt);

;/* ---- components/vf-img.js ---- */
class VFImage extends VFElement {
    // El primer render es retarda amb un setTimeout(0) (vegeu vf-element.js).
    static deferRender = true;

    render() {

        const link = this.getAttribute('link');
        const src = this.getAttribute('src');
        const alt = this.getAttribute('alt') || '';

        if (!src) {
            console.warn('vf-img: falta el atributo "src"');
            return;
        }

        // EA1: avisem quan falta l'atribut sencer (no quan es alt=""
        // explicit, que es la manera correcta de marcar una imatge
        // purament decorativa).
        if (!this.hasAttribute('alt')) {
            console.warn('vf-img: falta el atributo "alt" (' + src + '). Si la imatge es decorativa, posa alt="" explicit.');
        }
        
        const img = document.createElement('img');
        img.src = src;
        img.alt = alt;
        // Carrega diferida: moltes pagines (graelles d'unitats, cursos...)
        // tenen moltes imatges de colp; aixi el navegador nomes descarrega
        // les que arriben a estar a prop del viewport.
        img.loading = 'lazy';
        img.decoding = 'async';
        img.classList.add('my-3', 'center', 'vf-img');
        
        processClasses(img, this.getAttribute('classes'));
        processStyles(img, this.getAttribute('styles'));
        // styles="max-width:400px" (o width fixa) en una pantalla mes
        // estreta desbordava: el limit en px passa a ser min(px, 100%).
        for (const prop of ['maxWidth', 'width']) {
            const v = img.style[prop];
            if (v && /^\d+(\.\d+)?px$/.test(v)) {
                img.style[prop] = 'min(' + v + ', 100%)';
            }
        }

        // Node que es substituix si la imatge falla: la imatge o el seu <a>.
        let holder = img;

        // Imatge que no existix (captura encara pendent, ruta mal escrita):
        // en lloc de la icona d'imatge trencada del navegador, un requadre
        // discret amb el text alternatiu.
        img.addEventListener('error', () => {
            const ph = document.createElement('div');
            ph.classList.add('vf-img-missing');
            const icon = document.createElement('i');
            icon.classList.add('far', 'fa-image');
            icon.setAttribute('aria-hidden', 'true');
            const txt = document.createElement('span');
            txt.textContent = alt || 'Imatge no disponible';
            ph.append(icon, txt);
            holder.replaceWith(ph);
            console.warn('vf-img: no s\'ha pogut carregar ' + src);
        }, { once: true });

        if (link && link !== "") {
            const a = document.createElement('a');
            a.href = link;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.appendChild(img);
            holder = a;
            this.appendChild(a);
        } else {
            this.appendChild(img);
        }
        
       
    }


}

customElements.define('vf-img', VFImage);


;/* ---- components/vf-levels.js ---- */
// vf-levels / vf-level: mapa de progrés d'una unitat com els nivells d'un
// videojoc. Cada nivell mostra quants segells (vf-stamp) s'han aconseguit
// en eixe nivell, llegint el mateix localStorage que vf-stamp.
//
//   <vf-levels>
//       <vf-level number="1" icon="fa-microscope" sessions="S1 · S2 · S3"
//                 stamps="ds-s1,ds-guardia-claus,ds-salvadispositius"
//                 link="unitats/ordinadors/digitalitzacio-saludable/1-dispositius-digitals.html">
//           Laboratori de dispositius
//       </vf-level>
//   </vf-levels>
//
// Atributs de vf-level: number, icon, sessions, stamps (claus de vf-stamp
// separades per comes), link, desc (frase curta), styles, classes. El text
// interior és el nom del nivell.
class VFLevels extends VFElement {
    render() {
        this.classList.add('vf-levels');
        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));
    }
}

class VFLevel extends VFElement {

    render() {
        const number = this.getAttribute('number') || '';
        const icon = this.getAttribute('icon') || 'fa-gamepad';
        const sessions = this.getAttribute('sessions') || '';
        const link = this.getAttribute('link');
        const desc = this.getAttribute('desc') || '';
        const stamps = (this.getAttribute('stamps') || '').split(',').map((s) => s.trim()).filter((s) => s);
        const name = this.textContent.trim();

        const card = document.createElement(link ? 'a' : 'div');
        card.classList.add('vf-level');
        if (link) {
            card.href = link;
        }

        const node = document.createElement('span');
        node.classList.add('vf-level-node');
        node.setAttribute('aria-hidden', 'true');
        node.innerHTML = '<i class="fas ' + icon + '"></i>';

        const body = document.createElement('span');
        body.classList.add('vf-level-body');
        const lab = document.createElement('span');
        lab.classList.add('vf-level-number');
        lab.textContent = 'Nivell ' + number;
        const t = document.createElement('span');
        t.classList.add('vf-level-name');
        t.textContent = name;
        body.append(lab, t);
        if (desc) {
            const d = document.createElement('span');
            d.classList.add('vf-level-desc');
            d.textContent = desc;
            body.appendChild(d);
        }
        if (sessions) {
            const s = document.createElement('span');
            s.classList.add('vf-level-sessions');
            s.textContent = sessions;
            body.appendChild(s);
        }

        const stars = document.createElement('span');
        stars.classList.add('vf-level-stars');
        body.appendChild(stars);

        const paint = () => {
            const data = vfAgenciaGet();
            const got = stamps.filter((k) => data[k]).length;
            removeAllChildren(stars);
            stamps.forEach((k) => {
                const st = document.createElement('i');
                st.classList.add(data[k] ? 'fas' : 'far', 'fa-star');
                st.setAttribute('aria-hidden', 'true');
                stars.appendChild(st);
            });
            if (stamps.length) {
                const txt = document.createElement('span');
                txt.classList.add('vf-level-count');
                txt.textContent = got + '/' + stamps.length;
                stars.appendChild(txt);
            }
            card.classList.toggle('vf-level-done', stamps.length > 0 && got === stamps.length);
            card.classList.toggle('vf-level-started', got > 0 && got < stamps.length);
        };
        document.addEventListener('vf-agencia-change', paint);
        paint();

        card.append(node, body);
        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-levels', VFLevels);
customElements.define('vf-level', VFLevel);

;/* ---- components/vf-list.js ---- */
class VFList extends VFElement {
    render() {
        const ordered = this.hasAttribute('ordered');
        const listElement = ordered ?
            document.createElement('ol') :
            document.createElement('ul');

        processClasses(listElement, this.getAttribute('classes'));
        processStyles(listElement, this.getAttribute('styles'));

        // Movem els <li> originals en lloc de reserialitzar-los amb innerHTML,
        // per no destruir ni duplicar components que ja hi haja a dins.
        listElement.append(...this.childNodes);

        // Si no s'ha escrit cap <li> (nomes text solt, una linia per
        // element), en generem un per linia no buida. Nomes actua quan no
        // hi ha CAP <li>: cap llista existent que ja escriga els <li> a ma
        // es veu afectada per aixo.
        if (!listElement.querySelector('li')) {
            const lines = listElement.textContent
                .split('\n')
                .map(l => l.trim())
                .filter(l => l.length > 0);
            listElement.innerHTML = '';
            for (const line of lines) {
                const li = document.createElement('li');
                li.textContent = line;
                listElement.appendChild(li);
            }
        }

        // El mini-llenguatge (*negreta* i [text](url)) tambe funciona als <li>,
        // com a vf-text i vf-quote. S'exclouen els <li> que continguen codi:
        // alli un asterisc es part del codi, no format.
        for (const li of listElement.querySelectorAll('li')) {
            if (li.querySelector('vf-code, code, pre')) {
                continue;
            }
            li.innerHTML = processTextBoldAndLinks(li.innerHTML);
        }

        this.innerHTML = '';
        this.appendChild(listElement);
    }
}
customElements.define('vf-list', VFList);
;/* ---- components/vf-mission.js ---- */
// vf-mission: «Missió del dia» de l'Agència de Ciberagents. Targeta fosca
// d'estil «expedient secret» amb l'etiqueta de la sessió, un títol i el text
// de la missió (admet el mini-llenguatge de processTextBoldAndLinks) i un
// botó per a escoltar-la en veu alta.
//
//   <vf-mission session="S1" title="Radiografia del meu dispositiu">
//       Benvinguts a l'Agència. Pau s'ha comprat un mòbil...
//   </vf-mission>
//
// Atributs: session (text curt de l'etiqueta, p. ex. «S1»), title, label
// (substituïx «Missió del dia», p. ex. «Briefing»), mute (sense botó
// d'escoltar), styles, classes.
class VFMission extends VFElement {

    render() {
        const session = this.getAttribute('session') || '';
        const title = this.getAttribute('title') || '';
        const labelText = this.getAttribute('label') || 'Missió del dia';
        // L'atribut title faria eixir un tooltip natiu en tota la targeta.
        this.removeAttribute('title');

        const html = processTextBoldAndLinks(this.innerHTML.trim());

        const card = document.createElement('div');
        card.classList.add('vf-mission');

        const head = document.createElement('div');
        head.classList.add('vf-mission-head');
        head.innerHTML = '<i class="fas fa-user-secret" aria-hidden="true"></i>';
        const label = document.createElement('span');
        label.classList.add('vf-mission-label');
        label.textContent = labelText + (session ? ' · ' + session : '');
        head.appendChild(label);

        const body = document.createElement('div');
        body.classList.add('vf-mission-text');
        body.innerHTML = html;

        const speak = this.hasAttribute('mute') ? null : vfSpeakButton(() => (title ? title + '. ' : '') + body.textContent.trim(), 'Escolta la missió');
        if (speak) {
            head.appendChild(speak);
        }

        card.appendChild(head);
        if (title) {
            const t = document.createElement('p');
            t.classList.add('vf-mission-title');
            t.textContent = title;
            card.appendChild(t);
        }
        card.appendChild(body);

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-mission', VFMission);

;/* ---- components/vf-modal.js ---- */
// vf-modal: finestres emergents amb <dialog> (en lloc d'alert/confirm/prompt).
//
//   <vf-modal title="Exemples de phishing" button="Veure exemples">
//       <p>contingut HTML</p>
//   </vf-modal>
//
// Des de JavaScript (tornen una promesa):
//   vfAlert('Text');                      // quan es tanca
//   vfConfirm('Segur?').then(si => {});   // true / false
//   vfPrompt('Codi:').then(valor => {});  // text, o null si es cancel·la
function vfDialog(title) {
    const d = document.createElement('dialog');
    d.className = 'vf-modal';
    const f = document.createElement('form');
    f.method = 'dialog';
    const h = document.createElement('p');
    h.className = 'vf-modal-title';
    h.textContent = title;
    const body = document.createElement('div');
    body.className = 'vf-modal-body';
    const foot = document.createElement('div');
    foot.className = 'vf-modal-foot';
    f.append(h, body, foot);
    d.appendChild(f);
    const button = (text, value, inverse) => {
        const b = document.createElement('button');
        b.className = 'btn btn-primary btn-short' + (inverse ? ' btn-primary-inverse' : '');
        b.value = value;
        b.textContent = text;
        foot.appendChild(b);
        return b;
    };
    return { d, body, button };
}

function vfAsk(message, type) {
    return new Promise((resolve) => {
        const { d, body, button } = vfDialog(type === 'alert' ? 'Avís' : 'Confirma');
        const p = document.createElement('p');
        p.textContent = message;
        body.appendChild(p);
        let input = null;
        if (type === 'prompt') {
            input = document.createElement('input');
            input.type = 'password';
            input.className = 'form-control';
            input.autocomplete = 'off';
            input.setAttribute('aria-label', message);
            body.appendChild(input);
        }
        // El primer botó és el que activa la tecla Retorn.
        button('D\'acord', 'ok');
        if (type !== 'alert') {
            button('Cancel·la', '', true);
        }
        d.addEventListener('close', () => {
            const ok = d.returnValue === 'ok';
            d.remove();
            resolve(type === 'prompt' ? (ok ? input.value : null) : ok);
        });
        document.body.appendChild(d);
        d.showModal();
        if (input) {
            input.focus();
        }
    });
}

window.vfAlert = (message) => vfAsk(message, 'alert');
window.vfConfirm = (message) => vfAsk(message, 'confirm');
window.vfPrompt = (message) => vfAsk(message, 'prompt');

class VFModal extends VFElement {
    static deferRender = true;

    render() {
        const title = this.getAttribute('title') || '';
        this.removeAttribute('title');
        const { d, body, button } = vfDialog(title);
        while (this.firstChild) {
            body.appendChild(this.firstChild);
        }
        button('Tanca', '');
        const open = document.createElement('button');
        open.type = 'button';
        open.className = 'btn btn-primary btn-short';
        open.textContent = this.getAttribute('button') || 'Obri';
        open.addEventListener('click', () => d.showModal());
        this.append(open, d);
    }
}

customElements.define('vf-modal', VFModal);

;/* ---- components/vf-passcheck.js ---- */
// vf-passcheck: verificador de contrasenyes «Quant de temps tardaria un
// atacant a endevinar-la?». Tot es calcula en el navegador: la contrasenya
// no s'envia enlloc ni es guarda.
//
//   <vf-passcheck></vf-passcheck>
//
// Estimació senzilla a l'estil de zxcvbn: el text es talla en trossos i
// cada tros costa uns bits segons siga una paraula de diccionari (comuna o
// no), un any, una seqüència (1234, qwerty) o caràcters solts. Les
// majúscules i les substitucions «l33t» (3 per e, 4 per a...) sumen pocs
// bits: els atacants ja les proven. Velocitat suposada: 10.000 milions
// d'intents per segon (atac fora de línia amb ordinadors potents).
// Atributs: styles, classes.
class VFPasscheck extends VFElement {

    render() {
        const box = document.createElement('div');
        box.classList.add('vf-passcheck');
        box.innerHTML =
            '<div class="vf-passcheck-head"><i class="fas fa-user-ninja" aria-hidden="true"></i> Verificador de contrasenyes de l\'Agència</div>' +
            '<label class="vf-passcheck-label">Escriu una contrasenya inventada (mai una que uses de veritat)</label>' +
            '<div class="vf-passcheck-row">' +
            '<input type="password" class="vf-passcheck-input form-control" autocomplete="off" spellcheck="false" autocapitalize="off">' +
            '<button type="button" class="vf-icon-btn vf-passcheck-eye" aria-label="Mostra o amaga la contrasenya"><i class="fas fa-eye" aria-hidden="true"></i></button>' +
            '</div>' +
            '<div class="vf-passcheck-bar" aria-hidden="true"><span></span></div>' +
            '<p class="vf-passcheck-time" aria-live="polite"></p>' +
            '<ul class="vf-passcheck-checks"></ul>' +
            '<p class="vf-passcheck-privacy"><i class="fas fa-lock" aria-hidden="true"></i> Res del que escrius ací ix del teu ordinador.</p>';

        const input = box.querySelector('input');
        const label = box.querySelector('label');
        const id = 'vf-passcheck-' + Math.random().toString(36).slice(2, 8);
        input.id = id;
        label.htmlFor = id;

        box.querySelector('.vf-passcheck-eye').addEventListener('click', (e) => {
            input.type = input.type === 'password' ? 'text' : 'password';
            e.currentTarget.innerHTML = input.type === 'password'
                ? '<i class="fas fa-eye" aria-hidden="true"></i>'
                : '<i class="fas fa-eye-slash" aria-hidden="true"></i>';
        });

        const update = () => this.update(box, input.value);
        input.addEventListener('input', update);
        update();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

    update(box, pw) {
        const bar = box.querySelector('.vf-passcheck-bar span');
        const timeEl = box.querySelector('.vf-passcheck-time');
        const checks = box.querySelector('.vf-passcheck-checks');

        const r = VFPasscheck.estimate(pw);
        const levels = [
            { min: 0, cls: 'vf-pc-0', txt: 'Molt feble', emoji: '😱' },
            { min: 28, cls: 'vf-pc-1', txt: 'Feble', emoji: '😟' },
            { min: 40, cls: 'vf-pc-2', txt: 'Regular', emoji: '😐' },
            { min: 56, cls: 'vf-pc-3', txt: 'Forta', emoji: '💪' },
            { min: 72, cls: 'vf-pc-4', txt: 'Molt forta', emoji: '🛡️' }
        ];
        let lv = levels[0];
        levels.forEach((l) => {
            if (r.bits >= l.min) {
                lv = l;
            }
        });

        box.classList.remove('vf-pc-0', 'vf-pc-1', 'vf-pc-2', 'vf-pc-3', 'vf-pc-4');
        if (!pw) {
            bar.style.width = '0';
            timeEl.innerHTML = 'Comença a escriure i veuràs quant de temps aguantaria.';
        } else {
            box.classList.add(lv.cls);
            bar.style.width = Math.min(100, Math.max(6, r.bits / 90 * 100)) + '%';
            timeEl.innerHTML = '<span class="vf-passcheck-emoji" aria-hidden="true">' + lv.emoji + '</span> <strong>' + lv.txt +
                '</strong> · Un atacant tardaria <strong>' + VFPasscheck.human(r.seconds) + '</strong> a endevinar-la.';
        }

        const items = [
            [pw.length >= 12, 'Almenys 12 caràcters (en té ' + pw.length + ')'],
            [/[A-Z]/.test(pw), 'Majúscules'],
            [/[a-z]/.test(pw), 'Minúscules'],
            [/[0-9]/.test(pw), 'Números'],
            [/[^A-Za-z0-9]/.test(pw), 'Símbols (#, @, %, ., !…)'],
            [pw.length > 0 && !r.personal, 'Sense noms ni anys que et puguen identificar'],
            [pw.length > 0 && !r.common, 'No és una contrasenya ni una seqüència típica']
        ];
        checks.innerHTML = '';
        items.forEach((it) => {
            const li = document.createElement('li');
            li.classList.add(it[0] ? 'vf-pc-ok' : 'vf-pc-ko');
            li.innerHTML = '<i class="fas ' + (it[0] ? 'fa-check-circle' : 'fa-times-circle') + '" aria-hidden="true"></i> ';
            li.appendChild(document.createTextNode(it[1]));
            li.setAttribute('aria-label', (it[0] ? 'Complit: ' : 'Falta: ') + it[1]);
            checks.appendChild(li);
        });
    }

    static estimate(pw) {
        if (!pw) {
            return { bits: 0, seconds: 0, personal: false, common: false };
        }
        const D = VFPasscheck.dict();
        let pool = 0;
        if (/[a-z]/.test(pw)) { pool += 26; }
        if (/[A-Z]/.test(pw)) { pool += 26; }
        if (/[0-9]/.test(pw)) { pool += 10; }
        if (/[^A-Za-z0-9]/.test(pw)) { pool += 33; }
        const charBits = Math.log2(Math.max(pool, 10));

        const leet = { '4': 'a', '@': 'a', '3': 'e', '1': 'i', '!': 'i', '0': 'o', '5': 's', '$': 's', '7': 't' };
        const lower = pw.toLowerCase();
        const norm = lower.split('').map((c) => leet[c] || c).join('');
        const n = pw.length;
        const best = new Array(n + 1).fill(Infinity);
        best[0] = 0;
        let personal = false;
        let common = false;
        const why = new Array(n + 1).fill(null);
        const prev = new Array(n + 1).fill(0);
        for (let i = 1; i <= n; i++) {
            // Caràcter solt
            best[i] = best[i - 1] + charBits;
            why[i] = 'char';
            prev[i] = i - 1;
            for (let j = Math.max(0, i - 20); j < i; j++) {
                const len = i - j;
                const segN = norm.slice(j, i);
                const segRaw = lower.slice(j, i);
                let cost = Infinity;
                let kind = null;
                if (len >= 2 && D.top[segN]) {
                    cost = 7; kind = 'top';
                } else if (len >= 3 && D.words[segN]) {
                    cost = 15; kind = 'word';
                }
                if (len >= 3 && D.names[segN]) {
                    cost = Math.min(cost, 11); kind = 'name';
                }
                if (len >= 4 && D.pass[segN]) {
                    cost = 4; kind = 'pass';
                }
                if (len === 4 && /^(19[5-9]\d|20[0-3]\d)$/.test(segRaw)) {
                    cost = 7; kind = 'year';
                }
                if (len >= 3 && VFPasscheck.isSequence(segRaw)) {
                    cost = Math.min(cost, 5); kind = kind || 'seq';
                }
                if (len >= 3 && /^(.)\1+$/.test(segRaw)) {
                    cost = Math.min(cost, 5); kind = kind || 'seq';
                }
                if (cost < Infinity) {
                    // Majúscules i substitucions dins del tros: pocs bits.
                    const raw = pw.slice(j, i);
                    const ups = (raw.match(/[A-Z]/g) || []).length;
                    const subs = segRaw.split('').filter((c) => leet[c]).length;
                    cost += Math.min(ups, 2) + Math.min(subs, 3);
                    if (best[j] + cost < best[i]) {
                        best[i] = best[j] + cost;
                        why[i] = kind;
                        prev[i] = j;
                    }
                }
            }
        }
        // Recorregut cap arrere pel camí guanyador: quins trossos s'han usat.
        for (let i = n; i > 0; i = prev[i]) {
            const k = why[i];
            if (k === 'name' || k === 'year') { personal = true; }
            if (k === 'pass' || k === 'seq') { common = true; }
        }
        if (D.pass[norm] || D.pass[lower]) {
            common = true;
        }
        const bits = best[n];
        const seconds = Math.pow(2, bits - 1) / 1e10;
        return { bits: bits, seconds: seconds, personal: personal, common: common };
    }

    static isSequence(s) {
        const rows = ['abcdefghijklmnopqrstuvwxyz', '01234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
        return rows.some((r) => r.indexOf(s) !== -1 || r.split('').reverse().join('').indexOf(s) !== -1);
    }

    static human(sec) {
        if (sec < 1) { return 'menys d\'un segon'; }
        const units = [
            [60, 'segon', 'segons'],
            [60, 'minut', 'minuts'],
            [24, 'hora', 'hores'],
            [30.44, 'dia', 'dies'],
            [12, 'mes', 'mesos'],
            [100, 'any', 'anys'],
            [10, 'segle', 'segles']
        ];
        let v = sec;
        for (let i = 0; i < units.length; i++) {
            if (v < units[i][0] || i === units.length - 1) {
                if (i === units.length - 1 && v >= 10000) {
                    return 'més d\'un milió d\'anys';
                }
                const r = Math.round(v);
                return r + ' ' + (r === 1 ? units[i][1] : units[i][2]);
            }
            v = v / units[i][0];
        }
        return '';
    }

    static dict() {
        if (VFPasscheck.cache) {
            return VFPasscheck.cache;
        }
        const set = (s) => {
            const o = {};
            s.split(' ').forEach((w) => { o[w] = true; });
            return o;
        };
        VFPasscheck.cache = {
            // Paraules molt freqüents: un atacant les prova primer.
            top: set('el la els les un una de del i o a en per amb que es is no si al me te se ma mi tu yo the to of and in my is it on lo los las y del meu meua teu seu gos gat mar sol casa amor love dia pa ok hola adeu'),
            words: set('perro gato caballo delfin conejo amarillo verde rojo azul violeta nadando corriendo saltando volando durmiendo guitarra bateria trompeta tambor flauta profesor rotulador recreo libreta escuela peluche muneca tractor patinete bloques ' +
                'gos gossa cavall dofi conill groc vermell roig blau negre blanc rosa taronja lila gris marro nedant corrent saltant volant dormint guitarra flauta tambor professor professora retolador pati llibreta escola institut nino ninot patinet blocs ' +
                'menja menjar deures pizza futbol basquet joc jocs partida consola mobil movil ordinador portatil tauleta pantalla internet xarxa contrasenya clau secret drac dragon estrella lluna nebulosa galaxia galaxy clash pixel gamer noticies ' +
                'dimarts dijous dilluns dimecres divendres dissabte diumenge gener febrer marc abril maig juny juliol agost setembre octubre novembre desembre poma pomes platano platan tomaca taronja llimona formatge xocolate ' +
                'house water fire dragon monkey shadow master super hello welcome summer winter football soccer music happy family friend school pokemon minecraft fortnite roblox mario sonic batman superman princess star moon sun ' +
                'cotxe moto bici bicicleta avio vaixell tren arbre flor riu muntanya platja cel nuvol pluja neu vent foc aigua terra amic amiga germa germana pare mare iaia iaio cosi bruno luna toby max rocky kira coco'),
            names: set('pau noa mar laia vega marc ona biel hugo carla yasmin eric nil sira joel aina kai rut didac zoe maria jose juan pablo lucia paula martina sofia alex daniel david sergio ferrer garcia martinez lopez soler vilasol bruno'),
            pass: set('password contrasenya contrasena qwerty 123456 12345678 123456789 111111 000000 abc123 iloveyou admin letmein welcome monkey dragon football azerty pau2013 noa2013 gamer13')
        };
        return VFPasscheck.cache;
    }

}

customElements.define('vf-passcheck', VFPasscheck);

;/* ---- components/vf-passmemory.js ---- */
// vf-passmemory: «Recordes la teua contrasenya?». Es fa en dos moments:
// 1) en crear-la, l'alumne l'escriu i es guarda només una empremta (mai el text);
// 2) al final de la classe l'escriu de memòria i diu si és la mateixa.
// Tot es queda en el navegador.
//
//   <vf-passmemory key="ds-clau"></vf-passmemory>
//
// Atributs: key (nom per a desar l'empremta), styles, classes.
class VFPassmemory extends VFElement {

    render() {
        this.storeKey = 'vf-passmemory-' + (this.getAttribute('key') || 'clau');
        const box = document.createElement('div');
        box.classList.add('vf-passmemory');
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
        this.box = box;
        this.show();
    }

    read() {
        try {
            return JSON.parse(localStorage.getItem(this.storeKey));
        } catch (e) {
            return null;
        }
    }

    write(data) {
        try {
            if (data) {
                localStorage.setItem(this.storeKey, JSON.stringify(data));
            } else {
                localStorage.removeItem(this.storeKey);
            }
        } catch (e) {
            this.memory = data;
        }
    }

    show(message, cls) {
        const saved = this.read() || this.memory;
        const step = saved ? 2 : 1;
        this.box.innerHTML =
            '<p class="vf-passmemory-head"><i class="fas fa-brain" aria-hidden="true"></i> ' +
            (step === 1 ? 'Pas 1 (ara): guarda la teua clau' : 'Pas 2 (al final de la classe): escriu-la de memòria') + '</p>' +
            '<form autocomplete="off">' +
            '<input type="password" class="form-control" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="' +
            (step === 1 ? 'Contrasenya inventada' : 'Contrasenya de memòria') + '">' +
            '<button type="submit" class="btn btn-primary">' + (step === 1 ? 'Guarda' : 'Comprova') + '</button>' +
            '</form>' +
            '<p class="vf-passmemory-msg" aria-live="polite"></p>' +
            (step === 2 ? '<button type="button" class="btn btn-link vf-passmemory-reset">Comença de nou (altre alumne/a)</button>' : '');

        const msg = this.box.querySelector('.vf-passmemory-msg');
        msg.textContent = message || (step === 1
            ? 'No es guarda la contrasenya, només una empremta per a comparar-la. Mai una que uses de veritat.'
            : 'Clau guardada. No mires cap apunt!');
        if (cls) {
            msg.classList.add(cls);
        }

        const input = this.box.querySelector('input');
        this.box.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            const pw = input.value;
            if (!pw) {
                return;
            }
            if (step === 1) {
                const salt = Math.random().toString(36).slice(2);
                VFPassmemory.hash(salt + pw).then((h) => {
                    this.write({ salt: salt, hash: h, tries: 0 });
                    this.show();
                });
            } else {
                VFPassmemory.hash(saved.salt + pw).then((h) => {
                    saved.tries += 1;
                    this.write(saved);
                    const ok = h === saved.hash;
                    this.show((ok ? '✅ CORRECTA! L\'has recordada' : '❌ No és la mateixa. Revisa majúscules i símbols') +
                        ' (intent ' + saved.tries + '). ' + (ok ? 'Ensenya-ho al professorat.' : ''),
                        ok ? 'vf-pm-ok' : 'vf-pm-ko');
                });
            }
        });

        const reset = this.box.querySelector('.vf-passmemory-reset');
        if (reset) {
            reset.addEventListener('click', () => {
                vfConfirm('S\'esborrarà la clau guardada. Continuem?').then((si) => {
                    if (si) {
                        this.memory = null;
                        this.write(null);
                        this.show();
                    }
                });
            });
        }
    }

    static hash(text) {
        if (window.crypto && window.crypto.subtle) {
            return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
                .then((buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join(''));
        }
        // Sense HTTPS no hi ha crypto.subtle: empremta senzilla.
        let h = 5381;
        for (let i = 0; i < text.length; i++) {
            h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
        }
        return Promise.resolve('d' + h.toString(16));
    }

}

customElements.define('vf-passmemory', VFPassmemory);

;/* ---- components/vf-password.js ---- */
class VFPassword extends VFElement {
    render() {
        const password = this.getAttribute('pass');

        // Estat propi de cada instancia (en lloc d'IDs fixos cercats amb
        // getElementById): aixi es poden posar diverses <vf-password> a la
        // mateixa pagina (per exemple, diversos reptes en un joc) sense que
        // es trepitgen les unes a les altres.
        this._password = password;
        this._failedAttempts = 0;

        const div = document.createElement('div');
        div.classList.add('vf-modal');

        const paragraph = document.createElement('vf-text');
        paragraph.textContent = 'Indica la contrasenya per accedir:';
        div.appendChild(paragraph);

        const input = document.createElement('input');
        input.type = 'password';
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.checkPassword();
            }
        });
        div.appendChild(input);
        this._input = input;

        const btn = document.createElement('vf-btn');
        btn.addEventListener('click', () => this.checkPassword());
        btn.textContent = 'Accedir';
        div.appendChild(btn);

        const error = document.createElement('p');
        error.style.color = 'red';
        div.appendChild(error);
        this._error = error;

        this.appendChild(div);
    }

    checkPassword() {
        if (this._password != this._input.value) {
            this._failedAttempts++;

            // Els dos primers intents fallits nomes deixen tornar a provar:
            // no te sentit expulsar per una errada en teclejar. Nomes al
            // tercer intent fallit expulsem de la pagina.
            if (this._failedAttempts < 3) {
                this._error.textContent = 'Contrasenya incorrecta. Torna-ho a provar.';
                this._input.value = '';
                this._input.focus();
                return;
            }

            this._input.disabled = true;
            this._startExpulsionCountdown();
            return;
        }

        // Encertada: aquesta instancia ja no fa falta. Si era l'ultima
        // <vf-password> que quedava a la pagina (el cas normal, amb una
        // sola), es mostra el contingut; si n'hi havia mes d'una (diversos
        // reptes seguits), cal encertar-les totes abans de mostrar-lo.
        this.remove();
        if (document.getElementsByTagName('vf-password').length === 0) {
            showBlock('content');
        }
    }

    _startExpulsionCountdown() {
        let secondsLeft = 3;
        this._error.textContent = 'Contrasenya incorrecta massa vegades... Redirigint en ' + secondsLeft + 's';

        const interval = setInterval(() => {
            secondsLeft--;
            if (secondsLeft <= 0) {
                clearInterval(interval);
                // Si la pagina es va obrir directament (enllaç compartit,
                // pestanya nova) no hi ha historial i history.back() deixava
                // l'usuari atrapat.
                if (history.length > 1) {
                    history.back();
                } else {
                    location.href = 'index.html';
                }
                return;
            }
            this._error.textContent = 'Contrasenya incorrecta massa vegades... Redirigint en ' + secondsLeft + 's';
        }, 1000);
    }
}

customElements.define('vf-password', VFPassword);

;/* ---- components/vf-post.js ---- */
// vf-post: publicació simulada de xarxa social (Píxel Notícies, perfils
// de l'Institut Píxel, fòrums...). Tot és fictici.
//
//   <vf-post author="Píxel Notícies" handle="@pixel_noticies"
//            avatar="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg"
//            time="fa 2 h" likes="2.341" shares="518"
//            photo="Foto d'un pavelló buit amb una marca d'aigua d'un altre torneig"
//            comments="Sabia que era així!!|Ho passe al grup 😱">
//       Text de la publicació (*negreta*, [enllaç](url)...)
//   </vf-post>
//
// Atributs: author (obligatori), handle, avatar (imatge) o initials (si no
// hi ha imatge), time, likes, shares, photo (descripció d'una imatge que no
// existeix: es dibuixa un requadre amb la descripció), img (imatge real),
// video (vídeo curt sense so, amb img com a caràtula),
// location (etiqueta de lloc), comments (separats per «|»; «Nom: text» per
// a posar autor), network (nom de la xarxa simulada, p. ex. FotoNova),
// label (etiqueta curta a dalt, p. ex. «P2»), styles, classes.
class VFPost extends VFElement {

    render() {
        const author = this.getAttribute('author');
        if (!author) {
            console.warn('vf-post: falta el atributo "author"');
            return;
        }
        const html = processTextBoldAndLinks(this.innerHTML.trim());
        const get = (a) => this.getAttribute(a) || '';

        const card = document.createElement('article');
        card.classList.add('vf-post');

        if (get('label') || get('network')) {
            const top = document.createElement('div');
            top.classList.add('vf-post-top');
            if (get('label')) {
                const l = document.createElement('span');
                l.classList.add('vf-post-label');
                l.textContent = get('label');
                top.appendChild(l);
            }
            if (get('network')) {
                const n = document.createElement('span');
                n.classList.add('vf-post-network');
                n.textContent = get('network');
                top.appendChild(n);
            }
            card.appendChild(top);
        }

        const head = document.createElement('header');
        head.classList.add('vf-post-head');
        let av;
        if (get('avatar')) {
            av = document.createElement('img');
            av.src = get('avatar');
            av.alt = '';
        } else {
            av = document.createElement('span');
            av.textContent = get('initials') || author.charAt(0).toUpperCase();
            av.setAttribute('aria-hidden', 'true');
        }
        av.classList.add('vf-post-avatar');
        const who = document.createElement('div');
        const a = document.createElement('p');
        a.classList.add('vf-post-author');
        a.textContent = author;
        who.appendChild(a);
        const meta = [get('handle'), get('time')].filter((x) => x).join(' · ');
        if (meta) {
            const m = document.createElement('p');
            m.classList.add('vf-post-meta');
            m.textContent = meta;
            who.appendChild(m);
        }
        if (get('location')) {
            const loc = document.createElement('p');
            loc.classList.add('vf-post-location');
            loc.innerHTML = '<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ';
            loc.appendChild(document.createTextNode(get('location')));
            who.appendChild(loc);
        }
        head.append(av, who);
        card.appendChild(head);

        if (html) {
            const body = document.createElement('div');
            body.classList.add('vf-post-body');
            body.innerHTML = html;
            card.appendChild(body);
        }

        if (get('video')) {
            // Vídeo curt en bucle i sempre sense so; «img» fa de caràtula.
            const v = document.createElement('video');
            v.muted = true;
            v.loop = true;
            v.autoplay = true;
            v.controls = true;
            v.setAttribute('muted', '');
            v.setAttribute('playsinline', '');
            v.setAttribute('aria-label', get('photo'));
            v.poster = get('img');
            v.src = get('video');
            v.classList.add('vf-post-img');
            card.appendChild(v);
        } else if (get('img')) {
            const im = document.createElement('img');
            im.src = get('img');
            im.alt = get('photo') || '';
            im.loading = 'lazy';
            im.classList.add('vf-post-img');
            // En tocar la foto s'amplia en una finestra emergent.
            const zoom = document.createElement('button');
            zoom.type = 'button';
            zoom.classList.add('vf-post-zoom');
            zoom.setAttribute('aria-label', 'Amplia la foto');
            zoom.appendChild(im);
            zoom.addEventListener('click', () => {
                const { d, body, button } = vfDialog(get('label') || author);
                d.classList.add('vf-modal-photo');
                body.appendChild(im.cloneNode());
                button('Tanca', '');
                d.addEventListener('close', () => d.remove());
                document.body.appendChild(d);
                d.showModal();
            });
            card.appendChild(zoom);
        } else if (get('photo')) {
            const ph = document.createElement('div');
            ph.classList.add('vf-post-photo');
            ph.innerHTML = '<i class="fas fa-camera" aria-hidden="true"></i>';
            const t = document.createElement('span');
            t.textContent = get('photo');
            ph.appendChild(t);
            card.appendChild(ph);
        }

        if (get('likes') || get('shares')) {
            const bar = document.createElement('div');
            bar.classList.add('vf-post-bar');
            if (get('likes')) {
                bar.insertAdjacentHTML('beforeend', '<span><i class="fas fa-heart" aria-hidden="true"></i> ' + VFPost.esc(get('likes')) + '</span>');
            }
            if (get('shares')) {
                bar.insertAdjacentHTML('beforeend', '<span><i class="fas fa-share" aria-hidden="true"></i> ' + VFPost.esc(get('shares')) + '</span>');
            }
            card.appendChild(bar);
        }

        if (get('comments')) {
            const list = document.createElement('ul');
            list.classList.add('vf-post-comments');
            get('comments').split('|').forEach((c) => {
                c = c.trim();
                if (!c) {
                    return;
                }
                const li = document.createElement('li');
                const m = /^([^:]{1,30}):\s(.*)$/.exec(c);
                if (m) {
                    const b = document.createElement('strong');
                    b.textContent = m[1] + ' ';
                    li.appendChild(b);
                    li.appendChild(document.createTextNode(m[2]));
                } else {
                    li.textContent = c;
                }
                list.appendChild(li);
            });
            card.appendChild(list);
        }

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(card);
    }

    static esc(s) {
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

}

customElements.define('vf-post', VFPost);

;/* ---- components/vf-preview.js ---- */
// Renderitza en viu el codi HTML que se li passa dins, al costat (o davall)
// del vf-code corresponent. Pensat per a la unitat de HTML+CSS: l'alumnat
// veu el codi i el resultat sense haver d'obrir res.
//
// El contingut es llig amb this.textContent, NO this.innerHTML: el parser
// ja ha decodificat les entitats (&lt; -> <) en construir el node de text,
// aixi que textContent dona el HTML real, llest per a servir com a
// document complet dins de l'iframe (via srcdoc). vf-code, en canvi, fa
// servir innerHTML perque vol el HTML tornar a escapar (per a mostrar-lo
// com a text, no per a executar-lo).
//
// sandbox="allow-same-origin" i prou: sense allow-scripts, cap <script>
// del codi d'exemple s'executa mai (l'alumnat pot enganxar-hi el que
// vullga). allow-same-origin es nomes per a poder llegir contentDocument
// des d'ací i ajustar l'alcada de l'iframe al contingut real.
class VFPreview extends VFElement {

    render() {
        const html = this.textContent.trim();
        this.innerHTML = '';

        if (!html) {
            console.warn('vf-preview: no hi ha contingut per a renderitzar');
            return;
        }

        const wrapper = document.createElement('div');
        wrapper.classList.add('vf-preview');

        const label = document.createElement('div');
        label.classList.add('vf-preview-label');
        const icon = document.createElement('i');
        icon.classList.add('fas', 'fa-eye');
        icon.setAttribute('aria-hidden', 'true');
        label.appendChild(icon);
        label.appendChild(document.createTextNode(this.getAttribute('label') || 'Result in the browser'));
        wrapper.appendChild(label);

        const frame = document.createElement('iframe');
        frame.classList.add('vf-preview-frame');
        frame.setAttribute('sandbox', 'allow-same-origin');
        frame.title = this.getAttribute('frame-title') || 'Live preview of the code above';
        frame.srcdoc = html;
        frame.addEventListener('load', () => {
            // Alcada real del contingut, no una alcada fixa a ull. Si el
            // sandbox bloqueja la lectura (no hauria de passar amb
            // allow-same-origin), es queda amb l'alcada minima del CSS.
            try {
                const doc = frame.contentDocument;
                const h = doc.documentElement.scrollHeight;
                if (h > 0) {
                    frame.style.height = h + 'px';
                }
            } catch (err) {
                console.warn('vf-preview: no se ha pogut ajustar l\'alcada', err);
            }
        });

        wrapper.appendChild(frame);

        processClasses(wrapper, this.getAttribute('classes'));
        processStyles(wrapper, this.getAttribute('styles'));

        this.appendChild(wrapper);
    }

}

customElements.define('vf-preview', VFPreview);

;/* ---- components/vf-prompt.js ---- */
// vf-prompts: graella de targetes vf-prompt.
// vf-prompt: targeta amb títol, descripció breu i un botó que obri el
// contingut (normalment un o més vf-code amb el prompt) en una finestra
// modal (<dialog> natiu: Esc i clic fora la tanquen).
//
//   <vf-prompts>
//       <vf-prompt title="Ruleta de preguntes" desc="Per a 3r de primària.">
//           <vf-code language="plaintext">...</vf-code>
//       </vf-prompt>
//   </vf-prompts>
//
// Atributs de vf-prompt: title (obligatori), desc (admet el mini-llenguatge
// de processTextBoldAndLinks), label (text del botó, per defecte «Veure el
// prompt»), link (URL externa: afig un segon botó davall del de veure el
// prompt, que s'obri en pestanya nova), link-label (text d'eixe botó, per
// defecte «Prova l'activitat»), sticker (text curt, p. ex. «*», que es
// mostra com una xapa a dalt a la dreta de la targeta), example-label (text
// del botó de l'exemple, per defecte «Veure l'exemple»), styles, classes.
//
// Exemple: si dins del vf-prompt hi ha un <div data-example>...</div>, el
// seu contingut (imatges, text...) NO va al modal del prompt: la targeta
// mostra un botó «Veure l'exemple» davall de «Veure el prompt» que l'obri
// en un altre modal.

class VFPrompts extends VFElement {
    render() {
        this.classList.add('vf-prompts');
        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));
    }
}

class VFPrompt extends VFElement {
    render() {
        const title = this.getAttribute('title');
        if (!title) {
            console.warn('vf-prompt: falta l\'atribut "title"');
            return;
        }
        // L'atribut title faria eixir un tooltip natiu en tota la targeta.
        this.removeAttribute('title');
        this.dataset.title = title;

        const desc = this.getAttribute('desc') || '';
        const label = this.getAttribute('label') || 'Veure el prompt';

        // L'exemple (si n'hi ha) es trau abans: té el seu propi modal.
        const exampleEl = this.querySelector(':scope > [data-example]');
        if (exampleEl) {
            exampleEl.remove();
        }

        // Contingut del modal: els nodes originals es mouen (no es
        // reserialitzen) perquè els vf-* de dins no es tornen a crear.
        const dialog = VFPrompt.makeDialog(title, this.childNodes);
        const exampleDialog = exampleEl
            ? VFPrompt.makeDialog(title + ' · exemple', exampleEl.childNodes)
            : null;

        // Targeta visible
        const card = document.createElement('div');
        card.classList.add('vf-prompt-card');

        const t = document.createElement('div');
        t.classList.add('vf-prompt-title');
        t.textContent = title;
        card.appendChild(t);

        if (desc) {
            const d = document.createElement('p');
            d.classList.add('vf-prompt-desc');
            d.innerHTML = processTextBoldAndLinks(desc);
            card.appendChild(d);
        }

        const open = document.createElement('button');
        open.type = 'button';
        open.classList.add('btn', 'btn-primary', 'btn-short', 'vf-prompt-open');
        open.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i> ';
        open.appendChild(document.createTextNode(label));
        open.addEventListener('click', () => VFPrompt.show(dialog));
        card.appendChild(open);

        if (exampleDialog) {
            const ex = document.createElement('button');
            ex.type = 'button';
            ex.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short', 'vf-prompt-link');
            ex.innerHTML = '<i class="fas fa-image" aria-hidden="true"></i> ';
            ex.appendChild(document.createTextNode(this.getAttribute('example-label') || 'Veure l\'exemple'));
            ex.addEventListener('click', () => VFPrompt.show(exampleDialog));
            card.appendChild(ex);
        }

        const link = this.getAttribute('link');
        if (link) {
            const a = document.createElement('a');
            a.href = link;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short', 'vf-prompt-link');
            a.innerHTML = '<i class="fas fa-external-link-alt" aria-hidden="true"></i> ';
            a.appendChild(document.createTextNode(this.getAttribute('link-label') || 'Prova l\'activitat'));
            card.appendChild(a);
        }

        const sticker = this.getAttribute('sticker');
        if (sticker) {
            const st = document.createElement('span');
            st.classList.add('vf-prompt-sticker');
            st.textContent = sticker;
            st.setAttribute('aria-hidden', 'true');
            card.appendChild(st);
        }

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.append(card, dialog);
        if (exampleDialog) {
            this.appendChild(exampleDialog);
        }
    }

    static makeDialog(title, nodes) {
        const dialog = document.createElement('dialog');
        dialog.classList.add('vf-prompt-dialog');
        dialog.setAttribute('aria-label', title);

        const header = document.createElement('div');
        header.classList.add('vf-prompt-dialog-header');
        const h = document.createElement('h3');
        h.textContent = title;
        const close = document.createElement('button');
        close.type = 'button';
        close.classList.add('vf-icon-btn', 'vf-prompt-close');
        close.setAttribute('aria-label', 'Tanca');
        close.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
        close.addEventListener('click', () => dialog.close());
        header.append(h, close);

        const body = document.createElement('div');
        body.classList.add('vf-prompt-dialog-body');
        body.append(...nodes);

        dialog.append(header, body);
        // Clic al fons (fora de la caixa) tanca el modal.
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) {
                dialog.close();
            }
        });
        return dialog;
    }

    static show(dialog) {
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    }
}

customElements.define('vf-prompts', VFPrompts);
customElements.define('vf-prompt', VFPrompt);

;/* ---- components/vf-quiz.js ---- */
// vf-quiz: qüestionari amb retroacció immediata, una pregunta per pantalla
// i pantalla final amb la nota per a ensenyar al professorat.
//
//   <vf-quiz title="Repara o tira?" scale="10">
//       <vf-q explain="És una decisió de disseny, no un desgast normal.">
//           Què és l'obsolescència programada?
//           <vf-opt>Que un aparell es fa vell perquè l'usem molt</vf-opt>
//           <vf-opt correct>Dissenyar un producte perquè...</vf-opt>
//       </vf-q>
//       ...
//   </vf-quiz>
//
// Tres tipus de pregunta:
//   - Resposta única (per defecte): un clic i es corregeix.
//   - Resposta múltiple: <vf-q multi>. Es marquen totes les opcions que
//     calga (poden ser `correct` diverses) i es prem «Comprova». Només
//     compta com a encert si la selecció coincideix exactament.
//   - Classificar: <vf-q groups="Activa|Passiva">. Cada <vf-opt group="Activa">
//     s'ha d'assignar a un dels grups; encert si totes van al seu lloc.
//
// vf-q i vf-opt NO són components: només marcatge que llig vf-quiz.
// Atributs de vf-quiz: title, scale (nota màxima, per defecte 10; «0» amaga
// la nota i només mostra els encerts), final (missatge de la pantalla
// final, per defecte «Ensenya aquesta pantalla al professorat»), styles,
// classes. Atributs de vf-q: explain (retroacció general que es mostra en
// respondre, tant si s'encerta com si no; admet el mini-llenguatge),
// multi, groups. Atributs de vf-opt: correct, group (en preguntes de
// classificar), explain (per què és o no és correcta aquesta opció; es
// mostra davall de cada opció després de respondre).
class VFQuiz extends VFElement {

    render() {
        const qs = Array.from(this.querySelectorAll('vf-q'));
        if (qs.length === 0) {
            console.warn('vf-quiz: no hi ha cap <vf-q>');
            return;
        }
        this.title_ = this.getAttribute('title') || 'Qüestionari';
        this.removeAttribute('title');
        const scaleAttr = this.getAttribute('scale');
        this.scale = scaleAttr === null ? 10 : parseFloat(scaleAttr) || 0;
        this.finalMsg = this.getAttribute('final') || 'Ensenya aquesta pantalla al professorat.';

        this.questions = qs.map((q) => {
            const groups = (q.getAttribute('groups') || '').split('|').map((g) => g.trim()).filter((g) => g);
            const opts = Array.from(q.querySelectorAll('vf-opt')).map((o) => ({
                html: processTextBoldAndLinks(o.innerHTML.trim()),
                correct: o.hasAttribute('correct'),
                group: (o.getAttribute('group') || '').trim(),
                explain: o.hasAttribute('explain') ? processTextBoldAndLinks(o.getAttribute('explain')) : ''
            }));
            const clone = q.cloneNode(true);
            clone.querySelectorAll('vf-opt').forEach((o) => o.remove());
            return {
                html: processTextBoldAndLinks(clone.innerHTML.trim()),
                explain: q.hasAttribute('explain') ? processTextBoldAndLinks(q.getAttribute('explain')) : '',
                type: groups.length > 1 ? 'sort' : (q.hasAttribute('multi') ? 'multi' : 'single'),
                groups: groups,
                opts: opts
            };
        });

        this.box = document.createElement('div');
        this.box.classList.add('vf-quiz');
        processClasses(this.box, this.getAttribute('classes'));
        processStyles(this.box, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(this.box);
        this.start();
    }

    start() {
        this.current = 0;
        this.hits = 0;
        this.answers = [];
        this.showQuestion();
    }

    header() {
        const head = document.createElement('div');
        head.classList.add('vf-quiz-head');
        const t = document.createElement('span');
        t.classList.add('vf-quiz-title');
        t.innerHTML = '<i class="fas fa-gamepad" aria-hidden="true"></i> ';
        t.appendChild(document.createTextNode(this.title_));
        head.appendChild(t);

        const dots = document.createElement('div');
        dots.classList.add('vf-quiz-dots');
        dots.setAttribute('aria-hidden', 'true');
        this.questions.forEach((q, i) => {
            const d = document.createElement('span');
            d.classList.add('vf-quiz-dot');
            if (i < this.answers.length) {
                d.classList.add(this.answers[i] ? 'vf-quiz-dot-ok' : 'vf-quiz-dot-ko');
            } else if (i === this.current) {
                d.classList.add('vf-quiz-dot-now');
            }
            dots.appendChild(d);
        });
        head.appendChild(dots);
        return head;
    }

    showQuestion() {
        const q = this.questions[this.current];
        removeAllChildren(this.box);
        this.box.appendChild(this.header());

        const counter = document.createElement('p');
        counter.classList.add('vf-quiz-counter');
        counter.textContent = 'Pregunta ' + (this.current + 1) + ' de ' + this.questions.length;
        this.box.appendChild(counter);

        const qRow = document.createElement('div');
        qRow.classList.add('vf-quiz-question');
        const qText = document.createElement('div');
        qText.classList.add('vf-quiz-question-text');
        qText.innerHTML = q.html;
        qRow.appendChild(qText);
        const speak = this.hasAttribute('mute') ? null : vfSpeakButton(() => {
            return qText.textContent + '. ' + q.opts.map((o, i) => 'Opció ' + 'ABCDEFGHIJ'[i] + ': ' + VFQuiz.plain(o.html)).join('. ');
        }, 'Escolta la pregunta');
        if (speak) {
            qRow.appendChild(speak);
        }
        this.box.appendChild(qRow);

        if (q.type !== 'single') {
            const hint = document.createElement('p');
            hint.classList.add('vf-quiz-hint');
            hint.innerHTML = q.type === 'multi'
                ? '<i class="fas fa-check-double" aria-hidden="true"></i> Pot haver-hi més d\'una resposta correcta: marca-les totes i prem «Comprova».'
                : '<i class="fas fa-random" aria-hidden="true"></i> Tria un grup per a cada element i prem «Comprova».';
            this.box.appendChild(hint);
        }

        const list = document.createElement('div');
        list.classList.add('vf-quiz-options');
        this.box.appendChild(list);

        this.feedback = document.createElement('div');
        this.feedback.classList.add('vf-quiz-feedback');
        this.feedback.setAttribute('aria-live', 'polite');

        if (q.type === 'sort') {
            this.buildSort(q, list);
        } else {
            this.buildChoice(q, list);
        }
        this.box.appendChild(this.feedback);
    }

    // Opcions de resposta única o múltiple.
    buildChoice(q, list) {
        const selected = new Set();
        const rows = q.opts.map((o, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.classList.add('vf-quiz-option');
            const letter = document.createElement('span');
            letter.classList.add('vf-quiz-letter');
            letter.textContent = 'ABCDEFGHIJ'[i];
            const txt = document.createElement('span');
            txt.classList.add('vf-quiz-option-text');
            txt.innerHTML = o.html;
            b.append(letter, txt);
            if (q.type === 'multi') {
                b.setAttribute('aria-pressed', 'false');
                b.addEventListener('click', () => {
                    if (selected.has(i)) {
                        selected.delete(i);
                    } else {
                        selected.add(i);
                    }
                    b.setAttribute('aria-pressed', selected.has(i) ? 'true' : 'false');
                    b.classList.toggle('vf-quiz-selected', selected.has(i));
                    check.disabled = selected.size === 0;
                });
            } else {
                b.addEventListener('click', () => {
                    selected.add(i);
                    this.correctChoice(q, rows, selected);
                });
            }
            const wrap = document.createElement('div');
            wrap.classList.add('vf-quiz-option-wrap');
            wrap.appendChild(b);
            list.appendChild(wrap);
            return { wrap: wrap, btn: b };
        });

        let check = null;
        if (q.type === 'multi') {
            check = this.checkButton(() => this.correctChoice(q, rows, selected));
            check.disabled = true;
            list.appendChild(check);
        }
    }

    correctChoice(q, rows, selected) {
        let ok = true;
        q.opts.forEach((o, i) => {
            if (o.correct !== selected.has(i)) {
                ok = false;
            }
        });
        rows.forEach((r, i) => {
            const o = q.opts[i];
            const sel = selected.has(i);
            r.btn.disabled = true;
            if (o.correct && sel) {
                r.btn.classList.add('vf-quiz-correct');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>');
            } else if (o.correct) {
                // Correcta però no marcada (només en resposta múltiple, o la bona en resposta única)
                r.btn.classList.add(q.type === 'multi' ? 'vf-quiz-missed' : 'vf-quiz-correct');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>');
            } else if (sel) {
                r.btn.classList.add('vf-quiz-wrong');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-times vf-quiz-mark" aria-label="la teua resposta"></i>');
            }
            this.optExplain(r.wrap, o);
        });
        // L'explicació de cada opció ja es veu davall d'ella; ací només va
        // l'explicació general de la pregunta (si n'hi ha).
        this.finish(ok, q.explain);
    }

    // Preguntes de classificar.
    buildSort(q, list) {
        const choice = new Array(q.opts.length).fill(null);
        let check = null;
        const rows = q.opts.map((o, i) => {
            const row = document.createElement('div');
            row.classList.add('vf-quiz-sort-row');
            const txt = document.createElement('span');
            txt.classList.add('vf-quiz-option-text');
            txt.innerHTML = o.html;
            const chips = document.createElement('span');
            chips.classList.add('vf-quiz-sort-chips');
            chips.setAttribute('role', 'group');
            chips.setAttribute('aria-label', 'Grup per a: ' + VFQuiz.plain(o.html));
            const btns = q.groups.map((g, gi) => {
                const c = document.createElement('button');
                c.type = 'button';
                c.classList.add('vf-quiz-chip');
                c.textContent = g;
                c.setAttribute('aria-pressed', 'false');
                c.addEventListener('click', () => {
                    choice[i] = gi;
                    btns.forEach((x, xi) => {
                        x.classList.toggle('vf-quiz-chip-on', xi === gi);
                        x.setAttribute('aria-pressed', xi === gi ? 'true' : 'false');
                    });
                    check.disabled = choice.some((x) => x === null);
                });
                chips.appendChild(c);
                return c;
            });
            row.append(txt, chips);
            const wrap = document.createElement('div');
            wrap.classList.add('vf-quiz-option-wrap');
            wrap.appendChild(row);
            list.appendChild(wrap);
            return { wrap: wrap, row: row, btns: btns };
        });
        check = this.checkButton(() => {
            let ok = true;
            rows.forEach((r, i) => {
                const o = q.opts[i];
                const right = q.groups[choice[i]] === o.group;
                if (!right) {
                    ok = false;
                }
                r.btns.forEach((b) => { b.disabled = true; });
                r.row.classList.add(right ? 'vf-quiz-correct' : 'vf-quiz-wrong');
                r.row.insertAdjacentHTML('beforeend', right
                    ? '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>'
                    : '<i class="fas fa-times vf-quiz-mark" aria-label="incorrecta"></i>');
                if (!right) {
                    const p = document.createElement('p');
                    p.classList.add('vf-quiz-opt-explain');
                    p.innerHTML = '<strong>Va en: ' + o.group + '.</strong> ' + o.explain;
                    r.wrap.appendChild(p);
                } else {
                    this.optExplain(r.wrap, o);
                }
            });
            this.finish(ok, q.explain);
        });
        check.disabled = true;
        list.appendChild(check);
    }

    checkButton(fn) {
        const b = document.createElement('button');
        b.type = 'button';
        b.classList.add('btn', 'btn-primary', 'btn-short', 'vf-quiz-check');
        b.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Comprova';
        b.addEventListener('click', () => {
            b.remove();
            fn();
        });
        return b;
    }

    optExplain(wrap, o) {
        if (!o.explain) {
            return;
        }
        const p = document.createElement('p');
        p.classList.add('vf-quiz-opt-explain');
        p.innerHTML = o.explain;
        wrap.appendChild(p);
    }

    finish(ok, explain) {
        this.answers.push(ok);
        if (ok) {
            this.hits++;
        }

        // Actualitza els punts del marcador superior.
        const dots = this.box.querySelectorAll('.vf-quiz-dot');
        if (dots[this.current]) {
            dots[this.current].classList.remove('vf-quiz-dot-now');
            dots[this.current].classList.add(ok ? 'vf-quiz-dot-ok' : 'vf-quiz-dot-ko');
        }

        this.feedback.classList.add(ok ? 'vf-quiz-feedback-ok' : 'vf-quiz-feedback-ko');
        const msg = document.createElement('p');
        msg.innerHTML = (ok
            ? '<i class="fas fa-check-circle" aria-hidden="true"></i> <strong>Correcte!</strong> '
            : '<i class="fas fa-times-circle" aria-hidden="true"></i> <strong>No és aquesta.</strong> ')
            + (explain || '');
        this.feedback.appendChild(msg);

        const next = document.createElement('button');
        next.type = 'button';
        next.classList.add('btn', 'btn-primary', 'btn-short');
        const last = this.current === this.questions.length - 1;
        next.innerHTML = last
            ? 'Veure el resultat <i class="fas fa-flag-checkered" aria-hidden="true"></i>'
            : 'Següent <i class="fas fa-arrow-right" aria-hidden="true"></i>';
        next.addEventListener('click', () => {
            if (last) {
                this.showEnd();
            } else {
                this.current++;
                this.showQuestion();
            }
        });
        this.feedback.appendChild(next);
        next.focus({ preventScroll: true });
    }

    showEnd() {
        removeAllChildren(this.box);
        this.current = this.questions.length;
        this.box.appendChild(this.header());

        const n = this.questions.length;
        const ratio = this.hits / n;
        const end = document.createElement('div');
        end.classList.add('vf-quiz-end');

        const trophy = document.createElement('div');
        trophy.classList.add('vf-quiz-trophy');
        trophy.innerHTML = ratio >= 0.9 ? '🏆' : ratio >= 0.7 ? '🥇' : ratio >= 0.5 ? '👍' : '💪';
        trophy.setAttribute('aria-hidden', 'true');
        end.appendChild(trophy);

        const hits = document.createElement('p');
        hits.classList.add('vf-quiz-hits');
        hits.textContent = 'Has encertat ' + this.hits + ' de ' + n;
        end.appendChild(hits);

        if (this.scale > 0) {
            const nota = Math.round(this.hits * this.scale / n * 100) / 100;
            const p = document.createElement('p');
            p.classList.add('vf-quiz-score');
            p.textContent = 'Nota: ' + String(nota).replace('.', ',') + ' / ' + this.scale;
            end.appendChild(p);
        }

        const stamp = document.createElement('p');
        stamp.classList.add('vf-quiz-time');
        const now = new Date();
        stamp.textContent = this.title_ + ' · ' + now.toLocaleDateString('ca-ES') + ' ' + now.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        end.appendChild(stamp);

        const msg = document.createElement('p');
        msg.classList.add('vf-quiz-final');
        msg.innerHTML = '<i class="fas fa-user-secret" aria-hidden="true"></i> ' + processTextBoldAndLinks(this.finalMsg);
        end.appendChild(msg);

        const again = document.createElement('button');
        again.type = 'button';
        again.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
        again.innerHTML = '<i class="fas fa-redo" aria-hidden="true"></i> Torna a començar';
        again.addEventListener('click', () => this.start());
        end.appendChild(again);

        this.box.appendChild(end);
    }

    static plain(html) {
        const d = document.createElement('div');
        d.innerHTML = html;
        return d.textContent;
    }

}

customElements.define('vf-quiz', VFQuiz);

;/* ---- components/vf-quote.js ---- */
class VFQuote extends VFElement {
    render() {
        // Vegeu vf-text: innerHTML per a no perdre el HTML interior.
        const text = this.innerHTML.trim();
        const text_processed = processTextBoldAndLinks(text);
        let blockquote = document.createElement('blockquote');
        blockquote = processStyles(blockquote, this.getAttribute('styles'));
        blockquote = processClasses(blockquote, this.getAttribute('classes'));
        
        blockquote.innerHTML = text_processed;
        this.innerHTML = "";
        this.appendChild(blockquote);
    }
}
customElements.define('vf-quote', VFQuote);
;/* ---- components/vf-row.js ---- */
class VFRow extends VFElement {
  render() {
    this.classList.add('row');
    if (this.hasAttribute('centered')) {
      this.classList.add('row-center');
    }

  }

}

customElements.define('vf-row', VFRow);

;/* ---- components/vf-screentime.js ---- */
// vf-screentime: el registre de 5 dies convertit en gràfic. L'alumne escriu
// les hores de pantalla i com s'ha sentit (1-5), i es descarrega el gràfic
// en PNG. Les dades només es guarden en el navegador (localStorage).
//
//   <vf-screentime key="ds-pantalla"></vf-screentime>
class VFScreentime extends VFElement {

    render() {
        const KEY = 'vf-screentime-' + (this.getAttribute('key') || 'x');
        const DAYS = 5;
        let data = null;
        try {
            data = JSON.parse(localStorage.getItem(KEY));
        } catch (e) {
            data = null;
        }
        const blank = () => Array.from({ length: DAYS }, () => ({ h: '', m: '' }));
        if (!Array.isArray(data) || data.length !== DAYS) {
            data = blank();
        }

        const box = document.createElement('div');
        box.className = 'vf-classdata vf-screentime';
        let rows = '';
        for (let i = 0; i < DAYS; i++) {
            rows += '<tr><th scope="row">Dia ' + (i + 1) + '</th>' +
                '<td><input class="form-control vf-st-h" inputmode="decimal" aria-label="Hores de pantalla del dia ' + (i + 1) + '" placeholder="p. ex. 1,5"></td>' +
                '<td><select class="form-control vf-st-m" aria-label="Com em vaig sentir el dia ' + (i + 1) + '"><option value="">—</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></td></tr>';
        }
        box.innerHTML = '<table class="table table-bordered"><thead><tr><th>Dia</th><th>Hores de pantalla</th><th>Com em sent (1-5)</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '<p class="vf-st-msg" aria-live="polite"></p><canvas width="900" height="520" role="img"></canvas>' +
            '<p><button type="button" class="btn btn-primary btn-short vf-st-png"><i class="fas fa-download" aria-hidden="true"></i> Descarrega el gràfic</button> ' +
            '<button type="button" class="btn btn-primary btn-primary-inverse btn-short vf-st-clear"><i class="fas fa-trash-alt" aria-hidden="true"></i> Esborra les dades</button></p>';

        const hours = box.querySelectorAll('.vf-st-h');
        const moods = box.querySelectorAll('.vf-st-m');
        const msg = box.querySelector('.vf-st-msg');
        const canvas = box.querySelector('canvas');
        const png = box.querySelector('.vf-st-png');
        const num = (v) => {
            const n = Number(String(v).trim().replace(',', '.'));
            return String(v).trim() !== '' && n >= 0 && n <= 24 ? n : null;
        };
        const fmt = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');

        const draw = () => {
            const vals = data.map((d) => num(d.h));
            const ok = vals.filter((v) => v !== null);
            const bad = data.some((d) => String(d.h).trim() !== '' && num(d.h) === null);
            const mean = ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : 0;
            msg.textContent = bad ? 'Escriu les hores amb un número entre 0 i 24 (1 h 30 min = 1,5).'
                : ok.length ? 'Mitjana: ' + fmt(mean) + ' hores al dia (' + ok.length + ' dies).' : 'Escriu les teues hores i el gràfic apareixerà.';
            png.disabled = !ok.length;

            const c = canvas.getContext('2d');
            c.fillStyle = '#fff';
            c.fillRect(0, 0, 900, 520);
            c.textAlign = 'center';
            c.fillStyle = '#222';
            c.font = 'bold 28px sans-serif';
            c.fillText('El meu temps de pantalla', 450, 40);
            const top = Math.max(1, Math.ceil(Math.max(0, ...ok)));
            const x0 = 80, y0 = 420, H = 320, W = 780;
            c.font = '18px sans-serif';
            const step = Math.max(1, Math.ceil(top / 6));
            for (let v = 0; v <= top; v += step) {
                const y = y0 - H * v / top;
                c.fillStyle = '#ddd';
                c.fillRect(x0, y, W, 1);
                c.fillStyle = '#555';
                c.fillText(v + ' h', x0 - 32, y + 6);
            }
            vals.forEach((v, i) => {
                const cx = x0 + W * (i + 0.5) / DAYS;
                c.fillStyle = '#222';
                c.fillText('Dia ' + (i + 1), cx, y0 + 30);
                c.fillStyle = '#555';
                c.fillText('Ànim: ' + (data[i].m || '—'), cx, y0 + 58);
                if (v === null) {
                    return;
                }
                c.fillStyle = '#6d5fb3';
                c.fillRect(cx - 45, y0 - H * v / top, 90, H * v / top);
            });
            if (ok.length) {
                c.fillStyle = '#c0392b';
                c.fillRect(x0, y0 - H * mean / top, W, 3);
                c.fillText('Línia roja: mitjana (' + fmt(mean) + ' h)', 450, 510);
                // Xifres damunt de cada columna, per davant de la línia.
                vals.forEach((v, i) => {
                    if (v === null) {
                        return;
                    }
                    const cx = x0 + W * (i + 0.5) / DAYS, y = y0 - H * v / top;
                    c.fillStyle = '#fff';
                    c.fillRect(cx - 36, y - 28, 72, 24);
                    c.fillStyle = '#222';
                    c.fillText(fmt(v) + ' h', cx, y - 9);
                });
            }
            canvas.setAttribute('aria-label', 'Gràfic de columnes de les hores de pantalla. ' + msg.textContent);
        };

        const save = () => {
            try {
                localStorage.setItem(KEY, JSON.stringify(data));
            } catch (e) {
                // Sense emmagatzematge les dades duren fins que es tanca la pàgina.
            }
            draw();
        };
        const fill = () => data.forEach((d, i) => {
            hours[i].value = d.h;
            moods[i].value = d.m;
        });
        hours.forEach((el, i) => el.addEventListener('input', () => { data[i].h = el.value; save(); }));
        moods.forEach((el, i) => el.addEventListener('change', () => { data[i].m = el.value; save(); }));
        png.addEventListener('click', () => {
            const a = document.createElement('a');
            a.download = 'el-meu-temps-de-pantalla.png';
            a.href = canvas.toDataURL('image/png');
            a.click();
        });
        box.querySelector('.vf-st-clear').addEventListener('click', () => {
            vfConfirm('S\'esborraran les teues dades. Continuem?').then((si) => {
                if (si) {
                    data = blank();
                    fill();
                    save();
                }
            });
        });

        fill();
        draw();
        this.innerHTML = '';
        this.appendChild(box);
    }
}

customElements.define('vf-screentime', VFScreentime);

;/* ---- components/vf-semafor.js ---- */
// vf-semafor: «Semàfor de fonts» interactiu. Per a una font, l'alumne
// valora 5 aspectes (autor, data, fonts que cita, domini i to) en verd,
// groc o roig, i el semàfor li diu si se'n pot fiar.
//
//   <vf-semafor></vf-semafor>
//
// Regla: 4-5 verds, font fiable; 2-3 verds, fiable amb cautela; 0-1, no te'n
// fies. Atributs: styles, classes.
class VFSemafor extends VFElement {

    render() {
        const box = document.createElement('div');
        box.classList.add('vf-semafor');

        const head = document.createElement('div');
        head.classList.add('vf-semafor-head');
        head.innerHTML = '<span class="vf-semafor-lights" aria-hidden="true"><i></i><i></i><i></i></span> Semàfor de fonts';
        box.appendChild(head);

        const nameLabel = document.createElement('label');
        nameLabel.classList.add('vf-semafor-name');
        nameLabel.textContent = 'Font que valores (nom o adreça):';
        const name = document.createElement('input');
        name.type = 'text';
        name.classList.add('form-control');
        name.placeholder = 'p. ex. web del fabricant del mòbil';
        nameLabel.appendChild(name);
        box.appendChild(nameLabel);

        const choices = {};
        const table = document.createElement('div');
        table.classList.add('vf-semafor-rows');
        VFSemafor.ASPECTS.forEach((a, idx) => {
            const row = document.createElement('div');
            row.classList.add('vf-semafor-row');
            const q = document.createElement('p');
            q.classList.add('vf-semafor-q');
            q.innerHTML = '<i class="fas ' + a.icon + '" aria-hidden="true"></i> <strong>' + a.name + '</strong> · ' + a.q;
            row.appendChild(q);
            const opts = document.createElement('div');
            opts.classList.add('vf-semafor-opts');
            opts.setAttribute('role', 'radiogroup');
            opts.setAttribute('aria-label', a.name);
            ['verd', 'groc', 'roig'].forEach((c, k) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.classList.add('vf-semafor-opt', 'vf-semafor-' + c);
                b.setAttribute('role', 'radio');
                b.setAttribute('aria-checked', 'false');
                const icons = ['fa-check', 'fa-question', 'fa-times'];
                b.innerHTML = '<i class="fas ' + icons[k] + '" aria-hidden="true"></i> ' + a.opts[k];
                b.addEventListener('click', () => {
                    choices[idx] = c;
                    opts.querySelectorAll('button').forEach((x) => {
                        x.classList.toggle('vf-semafor-on', x === b);
                        x.setAttribute('aria-checked', x === b ? 'true' : 'false');
                    });
                    paint();
                });
                opts.appendChild(b);
            });
            row.appendChild(opts);
            table.appendChild(row);
        });
        box.appendChild(table);

        const result = document.createElement('div');
        result.classList.add('vf-semafor-result');
        result.setAttribute('aria-live', 'polite');
        box.appendChild(result);

        const reset = document.createElement('button');
        reset.type = 'button';
        reset.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
        reset.innerHTML = '<i class="fas fa-redo" aria-hidden="true"></i> Valora una altra font';
        reset.addEventListener('click', () => {
            Object.keys(choices).forEach((k) => delete choices[k]);
            name.value = '';
            box.querySelectorAll('.vf-semafor-opt').forEach((x) => {
                x.classList.remove('vf-semafor-on');
                x.setAttribute('aria-checked', 'false');
            });
            paint();
        });
        box.appendChild(reset);

        const paint = () => {
            const vals = Object.keys(choices).map((k) => choices[k]);
            const verds = vals.filter((v) => v === 'verd').length;
            const missing = VFSemafor.ASPECTS.length - vals.length;
            result.className = 'vf-semafor-result';
            if (vals.length === 0) {
                result.innerHTML = 'Valora els 5 aspectes per a encendre el semàfor.';
                return;
            }
            let txt = '<strong>' + verds + ' verds</strong> de 5. ';
            if (missing > 0) {
                txt += 'Et falten ' + missing + ' aspectes per valorar.';
            } else if (verds >= 4) {
                result.classList.add('vf-semafor-res-verd');
                txt = '<i class="fas fa-check-circle" aria-hidden="true"></i> ' + txt + '<strong>Font fiable.</strong> Igualment, contrasta-la amb altres fonts.';
            } else if (verds >= 2) {
                result.classList.add('vf-semafor-res-groc');
                txt = '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> ' + txt + '<strong>Fiable amb cautela.</strong> Busca què diuen altres fonts.';
            } else {
                result.classList.add('vf-semafor-res-roig');
                txt = '<i class="fas fa-times-circle" aria-hidden="true"></i> ' + txt + '<strong>No te\'n fies.</strong> Busca una font millor.';
            }
            result.innerHTML = txt;
        };
        paint();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

VFSemafor.ASPECTS = [
    { name: 'Autor', icon: 'fa-user-tie', q: 'Qui ho signa? Té nom i en sap del tema?', opts: ['Expert identificable', 'Signa, però no sé qui és', 'Anònim o àlies'] },
    { name: 'Data', icon: 'fa-calendar-alt', q: 'Quan es va publicar? Està al dia?', opts: ['Recent o encara vàlida', 'Antiga, però el tema canvia poc', 'Sense data o desfasada'] },
    { name: 'Fonts que cita', icon: 'fa-link', q: 'D\'on trau les dades?', opts: ['Cita fonts que puc consultar', '«Diuen els experts»', 'No cita res'] },
    { name: 'Domini', icon: 'fa-globe', q: 'De qui és la web?', opts: ['Organisme, universitat, mitjà o fabricant', 'Blog, fòrum o botiga', 'Web estranya o plena d\'anuncis'] },
    { name: 'To', icon: 'fa-comment-dots', q: 'Com ho explica?', opts: ['Neutre, amb dades', 'Una mica persuasiu', 'Alarmista: «comparteix ja!»'] }
];

customElements.define('vf-semafor', VFSemafor);

;/* ---- components/vf-stamp.js ---- */
// vf-stamp: segell (o casella de missió) de l'Agència de Ciberagents.
//
//   <vf-stamp key="ds-guardia-claus" icon="fa-key" session="S2"
//             condition="Crea una contrasenya forta i la recorda al final de la classe.">
//       Guardià de claus
//   </vf-stamp>
//
//   <vf-stamp key="ds-s1" kind="missio" session="S1">Missió complida</vf-stamp>
//
// L'alumne el marca quan el professorat li l'ha donat; es guarda en el
// localStorage del navegador (vfAgenciaSet, scripts/utils.js) i el lligen
// també vf-levels i el carnet digital. Atributs: key (obligatori, únic en
// tot el lloc: prefixa'l amb la unitat, p. ex. «ds-»), icon (FontAwesome),
// session, condition, kind («segell» per defecte o «missio»), styles,
// classes.
class VFStamp extends VFElement {

    render() {
        const key = this.getAttribute('key');
        if (!key) {
            console.warn('vf-stamp: falta el atributo "key"');
            return;
        }
        const kind = this.getAttribute('kind') === 'missio' ? 'missio' : 'segell';
        const icon = this.getAttribute('icon') || (kind === 'missio' ? 'fa-check' : 'fa-certificate');
        const session = this.getAttribute('session') || '';
        const condition = this.getAttribute('condition') || '';
        const name = this.textContent.trim() || (kind === 'missio' ? 'Missió complida' : 'Segell');

        const box = document.createElement('div');
        box.classList.add('vf-stamp', 'vf-stamp-' + kind);

        const badge = document.createElement('div');
        badge.classList.add('vf-stamp-badge');
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML = '<i class="fas ' + icon + '"></i>';

        const info = document.createElement('div');
        info.classList.add('vf-stamp-info');
        const label = document.createElement('p');
        label.classList.add('vf-stamp-label');
        label.textContent = (kind === 'missio' ? 'Casella de missió' : 'Segell') + (session ? ' · ' + session : '');
        const title = document.createElement('p');
        title.classList.add('vf-stamp-name');
        title.textContent = name;
        info.append(label, title);
        if (condition) {
            const c = document.createElement('p');
            c.classList.add('vf-stamp-condition');
            c.innerHTML = processTextBoldAndLinks(condition);
            info.appendChild(c);
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('btn', 'btn-short', 'vf-stamp-btn');
        info.appendChild(btn);

        const paint = () => {
            const got = !!vfAgenciaGet()[key];
            box.classList.toggle('vf-stamp-got', got);
            btn.setAttribute('aria-pressed', got ? 'true' : 'false');
            btn.innerHTML = got
                ? '<i class="fas fa-check-circle" aria-hidden="true"></i> Aconseguit! (desmarca)'
                : '<i class="far fa-circle" aria-hidden="true"></i> El professorat me l\'ha donat';
        };
        btn.addEventListener('click', () => {
            const got = !!vfAgenciaGet()[key];
            vfAgenciaSet(key, !got);
            if (!got) {
                box.classList.add('vf-stamp-pop');
                setTimeout(() => box.classList.remove('vf-stamp-pop'), 700);
            }
        });
        document.addEventListener('vf-agencia-change', paint);
        paint();

        box.append(badge, info);
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-stamp', VFStamp);

;/* ---- components/vf-step.js ---- */
class VFStep extends VFElement {

    render() {
        const title = this.getAttribute('title') || '';

        // El numero es la posicio entre els germans <vf-step> del mateix
        // <vf-steps>, no un comptador global: aixi dos <vf-steps>
        // independents a la mateixa pagina tornen a començar per 1.
        const parent = this.parentElement;
        const siblings = parent
            ? Array.from(parent.children).filter((c) => c.tagName === 'VF-STEP')
            : [this];
        const number = siblings.indexOf(this) + 1;

        const wrapper = document.createElement('div');
        wrapper.classList.add('vf-step');

        const marker = document.createElement('div');
        marker.classList.add('vf-step-marker');
        marker.textContent = number > 0 ? number : '';

        const body = document.createElement('div');
        body.classList.add('vf-step-body');

        if (title) {
            const titleEl = document.createElement('p');
            titleEl.classList.add('vf-step-title');
            titleEl.textContent = title;
            body.appendChild(titleEl);
        }

        // Movem els nodes originals (no els reserialitzem): aixi no es
        // destrueixen components vf-* que hi haja a dins (vf-img, vf-code...).
        body.append(...this.childNodes);

        wrapper.appendChild(marker);
        wrapper.appendChild(body);

        processClasses(wrapper, this.getAttribute('classes'));
        processStyles(wrapper, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(wrapper);
    }

}

customElements.define('vf-step', VFStep);

;/* ---- components/vf-steps.js ---- */
// Contenidor de <vf-step>. No genera cap element propi: nomes marca la
// classe que dona el layout en columna i la linia de continuitat entre
// passos (vegeu components/vf-step.js i styles/general.css).
class VFSteps extends VFElement {
    render() {
        this.classList.add('vf-steps');
    }
}

customElements.define('vf-steps', VFSteps);

;/* ---- components/vf-text.js ---- */
class VFText extends VFElement {
    // El primer render es retarda amb un setTimeout(0) (vegeu vf-element.js).
    static deferRender = true;

    render() {
        // innerHTML i no textContent: aixi es respecta el HTML que s'haja
        // escrit dins (<b>, <i>, <br>...) i les entitats &lt; &gt; no es
        // reinterpreten com a etiquetes.
        const text = this.innerHTML.trim();

        const text_processed = processTextBoldAndLinks(text);
        let p = document.createElement('p');
        p = processStyles(p, this.getAttribute('styles'));
        p = processClasses(p, this.getAttribute('classes'));
        p.innerHTML = text_processed;
        this.innerHTML = '';
        this.appendChild(p);
    }


}

customElements.define('vf-text', VFText);

;/* ---- components/vf-title.js ---- */
class VFTitle extends VFElement {
    render() {
        const level = parseInt(this.getAttribute('level')) || 1;
        const textTitle = this.textContent.trim();
        const textSubtitle = this.getAttribute('subtitle');
        const centered = this.hasAttribute('centered');

        if (!textTitle) {
            // Sense text no rep id: no ix a l'index ni es pot enllaçar amb
            // #hash. Sol passar per oblit (etiqueta buida), no te sentit
            // deixar-ho passar en silenci.
            console.warn('vf-title: no te text (buit o nomes espais); no rebra id ni apareixera a l\'index.');
        }

        let div_title = document.createElement('div');
        let title = null;
        let subtitle = null;
        if (level === 1) {
            div_title.classList.add('jumbotron');
            title = document.createElement('h1');
            title.classList.add('display-4');

            if (textSubtitle) {
                subtitle = document.createElement('p');
                subtitle.classList.add('lead');
            }
        } else {
            if (level == 2) {
                title = document.createElement('h2');
                title.classList.add('block_colored', 'block_h2');
            } else {
                if (level == 3) {
                    title = document.createElement('h3');
                    title.classList.add('block_black', 'block_h3');

                } else {
                    title = document.createElement('h4');
                }
            }

        }
        if (textTitle) {
            title.textContent = textTitle;
            title.id = this.getUniqueId(this.createValidId(textTitle));
        }
        if (subtitle && textSubtitle) {
            subtitle.textContent = textSubtitle;
        }
        title = processStyles(title, this.getAttribute('styles'));
        title = processClasses(title, this.getAttribute('classes'));

        if (level != 1) {
            // Marca el titol com a contenidor posicionat perque la icona de
            // copiar enllac (position:absolute) es col·loque dins del titol i
            // no a la cantonada del document.
            title.classList.add('vf-title-anchor');

            const url = new URL(window.location.href);
                url.hash = title.id;

            // La icona nomes decora el boto; el boto es qui rep el clic i el
            // focus de teclat. Abans tot el titol era clicable en silenci
            // (un clic accidental sobre el text copiava l'enllaç sense avis
            // ni manera d'activar-ho amb teclat).
            const iconGlyph = document.createElement('i');
            iconGlyph.classList.add('fas', 'fa-copy');
            iconGlyph.setAttribute('aria-hidden', 'true');

            const button = document.createElement('button');
            button.type = 'button';
            button.classList.add('vf-icon-copy', 'vf-icon-btn', 'vf-icon-copy-hide');
            button.setAttribute('aria-label', 'Copiar enllaç a aquest apartat');
            button.dataset.href = url.toString();
            button.id = title.id + '_icon';
            button.appendChild(iconGlyph);

            const copiedMsg = document.createElement('span');
            copiedMsg.classList.add('vf-title-copied');
            copiedMsg.textContent = 'Enllaç copiat!';
            copiedMsg.style.display = 'none';
            button.appendChild(copiedMsg);

            title.appendChild(button);

            title.addEventListener('mouseover', () => {
                button.classList.remove('vf-icon-copy-hide');
            });

            title.addEventListener('mouseout', () => {
                button.classList.add('vf-icon-copy-hide');
            });

            button.addEventListener('click', async (event) => {
                // Evitem que el clic "puge" fins al titol (per si algun dia
                // torna a tindre algun altre listener) i que el boto siga
                // l'unica cosa que reacciona al clic.
                event.stopPropagation();
                // copyToClipboard (scripts/utils.js) cau a execCommand quan no
                // hi ha context segur (file://, IP de la xarxa), on
                // navigator.clipboard ni tan sols existix.
                const ok = await copyToClipboard(button.dataset.href);
                if (!ok) {
                    console.error('vf-title: no s\'ha pogut copiar l\'enllac');
                    return;
                }

                copiedMsg.style.display = 'inline';
                copiedMsg.style.opacity = '1';
                setTimeout(() => {
                    copiedMsg.style.transition = 'opacity 1s';
                    copiedMsg.style.opacity = '0';
                    setTimeout(() => copiedMsg.style.display = 'none', 1000);
                }, 500);
            });

        }

        if (centered) {
            title.classList.add('center');
        }

        div_title.appendChild(title);
        if (subtitle) {
            if (centered) {
                subtitle.classList.add('center');
            }
            div_title.appendChild(subtitle);
        }
        this.innerHTML = '';
        this.appendChild(div_title);
    }

    createValidId(text) {
        // Crear ID mes robust i llegible: separem lletra+accent (NFD) i
        // llevem les marques d'accent, aixi "Intel·ligència" dona
        // "intelligencia" en lloc de "intel-lig-ncia". El punt volat (l·l)
        // tambe es lleva, no es un separador de paraules.
        //
        // ATENCIO: canviar aquest algorisme canvia els id de TOTS els
        // titols existents i, per tant, trenca qualsevol enllaç extern ja
        // compartit cap a un #apartat concret d'una pagina.
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\u00b7/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    getUniqueId(baseId) {
        // Si dos titols de la mateixa pagina generen el mateix slug (mateix
        // text, o textos diferents que es normalitzen igual), l'index i els
        // enllacos #hash sempre anaven al primer. Afegim un sufix -2, -3...
        // al segon i seguents perque cada id siga unic al document.
        if (!baseId || !document.getElementById(baseId)) {
            return baseId;
        }
        let suffix = 2;
        let candidate = baseId + '-' + suffix;
        while (document.getElementById(candidate)) {
            suffix++;
            candidate = baseId + '-' + suffix;
        }
        return candidate;
    }

}

customElements.define('vf-title', VFTitle);

;/* ---- components/vf-video.js ---- */
class VFVideo extends VFElement {
    render() {
        const src = this.getAttribute('src');

        if (!src) {
            console.warn('vf-video: falta el atributo "src"');
            return;
        }

        const video = document.createElement('video');
        video.controls = true;
        video.setAttribute('preload', 'metadata');
        video.classList.add('my-3', 'center', 'vf-video');

        const source = document.createElement('source');
        source.src = src;
        source.type = this.getAttribute('type') || 'video/mp4';
        video.appendChild(source);

        processClasses(video, this.getAttribute('classes'));
        processStyles(video, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(video);
    }
}

customElements.define('vf-video', VFVideo);

