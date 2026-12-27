/* Coding lab: every solution gives the hand-written answers, every tricky case is really tested, and wrong or slow code is caught. */
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path"), build = require("../tools/build-index.js");
const { QA } = build(), P = QA.CODING, run = (p, mode, user, mine) => new Function(QA.codingBody(p, mode, user, mine))();
new Function("QA", "window", fs.readFileSync(path.join(__dirname, "../js/labs-coding.js"), "utf8"))(QA, { QA });

test("every problem is complete", () => {
  assert.ok(P.length >= 30); assert.equal(new Set(P.map((p) => p.id)).size, P.length); const lessons = QA.packs.dsa.lessons.map((l) => l.id);
  P.forEach((p) => { assert.match(p.id, /^[a-z0-9-]+$/); assert.ok([1, 2].includes(p.lv) && lessons.includes(p.les), p.id); assert.ok(p.tests.length >= 5 && p.edges.length >= 3 && p.hints.length >= 2 && p.rules.length && p.more.length === 2, p.id); ["q", "why", "cx", "valid", "top"].forEach((k) => assert.ok(p[k], p.id + " " + k)); });
});
test("the solutions pass, and the starting code does not", () => P.forEach((p) => {
  const good = run(p, "submit", p.sol); assert.deepEqual(good.rows.filter((r) => !r.ok), [], p.id); if (p.big) assert.equal(run(p, "big", p.sol).ok, true, p.id);
  assert.ok(run(p, "submit", QA.codingStart(p)).rows.some((r) => !r.ok), p.id);
}));
test("every test follows the rules of its problem, and every tricky case is among the tests", () => P.forEach((p) => {
  const ok = new Function("return (" + p.valid + ")")(), hit = new Set();
  p.tests.forEach(([a, want]) => { assert.ok(ok(...a), p.id + " " + JSON.stringify(a)); p.edges.forEach((e, i) => { let y = false; try { y = new Function("want", "return (" + e[1] + ")")(want)(...a); } catch (x) { /* does not apply */ } if (y) hit.add(i); }); });
  assert.deepEqual(p.edges.filter((_, i) => !hit.has(i)).map((e) => e[0]), [], p.id);
}));
test("every example of a tricky case is right and is recognised", () => P.forEach((p) => p.edges.forEach((e, i) => {
  if (/=> the |^the same/.test(e[2])) return; const [r] = run(p, "cases", "", e[2]); assert.ok(r.ok, `${p.id}: ${e[2]}: ${r.note}`); assert.ok(r.edges.includes(i), `${p.id}: ${e[2]} does not match "${e[0]}"`);
})));
test("typical wrong solutions fail", () => {
  const wrong = {
    "fizz-buzz": "function fizzBuzz(n){return Array.from({length:n},(_,i)=>(i+1)%3===0?'Fizz':(i+1)%5===0?'Buzz':String(i+1))}", "reverse-words": "function reverseWords(s){return s.split(' ').reverse().join(' ')}", "valid-anagram": "function isAnagram(a,b){return a.length===b.length&&[...a].every(c=>b.includes(c))}",
    compress: "function compress(s){return s.replace(/(.)\\1*/g,m=>m[0]+(m.length%10))}", "longest-unique": "function longestUnique(s){const m={};let a=0,b=0;for(let i=0;i<s.length;i++){if(s[i] in m)a=m[s[i]]+1;m[s[i]]=i;b=Math.max(b,i-a+1)}return b}",
    "two-sum": "function twoSum(n,t){for(let i=0;i<n.length;i++){const j=n.indexOf(t-n[i]);if(j>=0)return [i,j]}}", "move-zeroes": "function moveZeroes(a){for(let i=0;i<a.length;i++)if(a[i]===0){a.splice(i,1);a.push(0)}return a}", "remove-duplicates": "function unique(a){const o={};return a.filter(x=>!(x in o)&&(o[x]=1))}",
    "second-largest": "function secondLargest(a){let x=0,y=0;for(const n of a){if(n>x){y=x;x=n}else if(n>y&&n<x)y=n}return y||null}", percentile: "function percentile(t,p){return [...t].sort()[Math.ceil(p/100*t.length)-1]}", "max-subarray": "function maxSubarray(a){let h=0,b=0;for(const x of a){h=Math.max(0,h+x);b=Math.max(b,h)}return b}",
    "product-except-self": "function productExceptSelf(a){const p=a.reduce((x,y)=>x*y,1);return a.map(x=>p/x)}", "merge-intervals": "function mergeIntervals(l){l.sort((a,b)=>a[0]-b[0]);const o=[];for(const x of l){const t=o[o.length-1];if(t&&x[0]<=t[1])t[1]=x[1];else o.push(x)}return o}", "top-k": "function topK(a,k){const c={};a.forEach(x=>c[x]=(c[x]||0)+1);return Object.keys(c).sort((x,y)=>c[y]-c[x]).slice(0,k)}",
    "valid-parentheses": "function isBalanced(s){return ['()','[]','{}'].every(p=>s.split(p[0]).length===s.split(p[1]).length)}", "first-bad-build": "function firstBad(n,b){for(let i=1;i<=n;i++)if(b(i))return i}", islands: "function countIslands(g){let n=0;g.forEach((r,y)=>r.forEach((c,x)=>{if(c&&!(r[x-1])&&!(g[y-1]&&g[y-1][x]))n++}));return n}",
    "coin-change": "function fewestCoins(c,a){let n=0;for(const x of [...c].sort((p,q)=>q-p)){n+=Math.floor(a/x);a%=x}return a?-1:n}", "flaky-tests": "function findFlaky(r){return [...new Set(r.filter(a=>r.some(b=>a.test===b.test&&a.ok!==b.ok)).map(a=>a.test))].sort()}", "compare-versions": "function compareVersions(a,b){return a>b?1:a<b?-1:0}",
    "deep-equal": "function deepEqual(a,b){return JSON.stringify(a)===JSON.stringify(b)}", flatten: "function flatten(a){return String(a).split(',')}", "lru-cache": "class LRUCache{constructor(c){this.c=c;this.m=new Map()}get(k){return this.m.get(k)||-1}put(k,v){this.m.set(k,v);if(this.m.size>this.c)this.m.delete(this.m.keys().next().value)}}"
  };
  Object.entries(wrong).forEach(([id, code]) => { const r = run(P.find((p) => p.id === id), "submit", code); assert.ok(!r.load && r.rows.some((x) => !x.ok), id + " accepts a wrong solution"); });
});
test("the runner explains what went wrong", () => {
  const p = P.find((x) => x.id === "two-sum"); assert.match(run(p, "run", "function twoSum( {").load, /SyntaxError/); assert.match(run(p, "run", "function other() {}").load, /twoSum/); assert.match(run(p, "run", "function twoSum() { null.x }").rows[0].err, /TypeError/); assert.equal(run(p, "run", "function twoSum() {}").rows[0].none, true);
  assert.deepEqual(run(p, "run", "function twoSum(a) { console.log('hi', a.length, NaN); a.length = 0; }").logs, ["hi 4 NaN", "hi 3 NaN"]);
  const notes = run(p, "cases", "", "[1, 2], 3\n[1, 2], 3 => [1, 1]\n[1, 1, 1], 2 => [0, 1]\n[1, 2] => [0, 1]\n[1, => 2\n[1, 2], 3 => [1, 0]").map((r) => r.note || "ok"); assert.match(notes[0], /input => answer/); assert.match(notes[1], /answer is \[0,1\]/); assert.match(notes[2], /breaks the rules/); assert.match(notes[3], /takes 2 values/); assert.match(notes[4], /cannot be read/); assert.equal(notes[5], "ok");
  const l = P.find((x) => x.id === "reverse-list"); assert.match(run(l, "run", "function reverseList(h){ if(h) h.next = h; return h }").rows[0].err, /never ends/);
});
