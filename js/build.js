/* Short builders shared by the newer content files (m20 to m22), so a lesson reads as a lesson. */
(function () {
  QA.lessonOf = (num, title, o) => Object.assign({ id: "c" + num, num, title, objectives: [], quiz: [] }, o);
  QA.q = (q, opts, correct, exp) => ({ q, opts, correct, exp });
  QA.opt = (label, correct, feedback) => ({ label, correct: !!correct, feedback });
  QA.tier = (label, weak, ok, best) => ({ key: label.toLowerCase().replace(/\W+/g, "-"), label, options: [{ text: weak[0], tier: "weak", feedback: weak[1] }, { text: ok[0], tier: "ok", feedback: ok[1] }, { text: best[0], tier: "best", feedback: best[1] }] });
})();
