// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const LIGHT_THEME: Record<string, any> = {
  'code[class*="language-"]': { color: "#18181b", background: "transparent", fontFamily: 'ui-monospace,"Geist Mono",SFMono-Regular,Menlo,monospace', fontSize: "13.5px", lineHeight: "1.7" },
  'pre[class*="language-"]':  { color: "#18181b", background: "transparent", margin: 0, padding: 0 },
  comment:      { color: "#a1a1aa", fontStyle: "italic" },
  prolog:       { color: "#a1a1aa" },
  doctype:      { color: "#a1a1aa" },
  cdata:        { color: "#a1a1aa" },
  punctuation:  { color: "#71717a" },
  property:     { color: "#d946ef" },
  tag:          { color: "#2563eb" },
  boolean:      { color: "#ea580c" },
  number:       { color: "#ea580c" },
  constant:     { color: "#dc2626" },
  symbol:       { color: "#dc2626" },
  deleted:      { color: "#dc2626" },
  selector:     { color: "#059669" },
  "attr-name":  { color: "#7c3aed" },
  string:       { color: "#059669" },
  char:         { color: "#059669" },
  builtin:      { color: "#0891b2" },
  inserted:     { color: "#059669" },
  operator:     { color: "#71717a" },
  entity:       { color: "#0891b2" },
  url:          { color: "#0891b2" },
  variable:     { color: "#0891b2" },
  atrule:       { color: "#7c3aed" },
  "attr-value": { color: "#059669" },
  function:     { color: "#2563eb" },
  "class-name": { color: "#d946ef" },
  keyword:      { color: "#7c3aed", fontWeight: "500" },
  regex:        { color: "#ea580c" },
  important:    { color: "#ea580c", fontWeight: "500" },
};

export const LANG_PATTERNS: [string, RegExp][] = [
  ["markdown",   /^#\s+.+$|^##\s+.+$|^\*\*.+\*\*$|^\[.+\]\(.+\)$|^>\s+.+$/m],
  ["tsx",        /import\s+.*from\s+['"]react['"]|React\.|<[A-Z]\w+[\s/>]|useState|useEffect/],
  ["typescript", /:\s*(string|number|boolean|void|any|Record|Array|Promise|null)\b|interface\s+\w+\s*{|type\s+\w+\s*=/],
  ["python",     /^\s*def\s+\w+\s*\(|^\s*class\s+\w+.*:|from\s+\w+\s+import/m],
  ["sql",        /^\s*(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE)/im],
  ["css",        /[.#][\w-]+\s*{|@media\s+|@keyframes/],
  ["html",       /<!DOCTYPE\s+html|<html[\s>]|<head[\s>]|<body[\s>]/i],
  ["json",       /^\s*[{[][\s\S]{0,20}"[\w-]+":/],
  ["bash",       /#!\/bin\/|npm (install|run|start|build)|yarn /m],
  ["javascript", /\bfunction\s+\w+\s*\(|const\s+\w+\s*=|let\s+\w+\s*=|=>\s*[{(]/],
];

export const LANG_COLORS: Record<string, string> = {
  markdown:   "bg-pink-50    text-pink-600    border-pink-100",
  tsx:        "bg-sky-50     text-sky-600     border-sky-100",
  typescript: "bg-blue-50    text-blue-600    border-blue-100",
  javascript: "bg-yellow-50  text-yellow-700  border-yellow-100",
  python:     "bg-emerald-50 text-emerald-600 border-emerald-100",
  sql:        "bg-orange-50  text-orange-600  border-orange-100",
  css:        "bg-purple-50  text-purple-600  border-purple-100",
  html:       "bg-rose-50    text-rose-600    border-rose-100",
  json:       "bg-zinc-100   text-zinc-500    border-zinc-200",
  bash:       "bg-green-50   text-green-600   border-green-100",
};

export const LS_KEY = "codevault_w_v1";
export const VISIT_KEY = "cv_visit_count";
