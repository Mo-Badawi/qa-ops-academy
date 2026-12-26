/* The curriculum: seven lines, 28 modules. Lesson titles come from js/index.data.js (generated). */
(function () {
  QA.LINES = [
    { id: 1, en: "Foundations", ar: "الأساسيات", mods: ["m01", "m02", "m03", "m04"] },
    { id: 2, en: "Team and delivery", ar: "الفريق والتسليم", mods: ["m05", "m06", "m13", "m18"] },
    { id: 3, en: "Code and data", ar: "الكود والبيانات", mods: ["d1", "d2", "d3", "m08"] },
    { id: 4, en: "API", ar: "الـ API", mods: ["a1", "m07", "a2", "a3", "m22"] },
    { id: 5, en: "Automation", ar: "الأتمتة", mods: ["m09", "m20", "m10", "m17"] },
    { id: 6, en: "Beyond functional", ar: "ما بعد الوظيفي", mods: ["m11", "m12", "m16"] },
    { id: 7, en: "AI", ar: "الذكاء الاصطناعي", mods: ["m15", "m21"] },
    { id: 1, launch: true, en: "Launch", ar: "الانطلاق", mods: ["m14", "m19"] }
  ];
  // [short label for the map, full title, one-line promise, skill for the passport, Arabic title]
  const M = {
    m01: ["Intro to QA", "Introduction to software quality", "What quality is, why bugs exist, and who a tester is.", "Testing fundamentals", "مقدمة في جودة البرمجيات"],
    m02: ["Manual testing", "Manual testing fundamentals", "Read a requirement, find its gaps, and test it by hand.", "Manual testing", "أساسيات الاختبار اليدوي"],
    m03: ["Test design", "Test design and documentation", "Scenarios, cases, techniques and traceability.", "Test design techniques", "تصميم الاختبارات وتوثيقها"],
    m04: ["Bug reports", "Defect management and bug reporting", "Reports developers act on, severity against priority, triage.", "Defect reporting and triage", "إدارة العيوب وتقارير الأخطاء"],
    m05: ["Agile", "Agile, Scrum and Jira", "Where a tester adds value in every ceremony.", "Agile QA", "أجايل وسكرم وجيرا"],
    m06: ["Git", "Git and GitHub for QA", "Branch, commit, review and recover, in a practice terminal.", "Git and pull requests", "Git و GitHub للمختبرين"],
    m07: ["NimbusCart API", "API testing on NimbusCart", "Authenticate, assert and break a working REST API.", "REST API testing", "اختبار API على NimbusCart"],
    m08: ["SQL", "Database testing and SQL", "Write queries against a SQLite database in your browser.", "SQL and data validation", "اختبار قواعد البيانات و SQL"],
    m09: ["Selenium", "Automation with Java and Selenium", "Java basics to Page Object Model, waits and parallel runs.", "Selenium WebDriver with Java", "الأتمتة بجافا وسيلينيوم"],
    m10: ["Mobile", "Mobile testing", "Android, iOS and Appium, with a phone simulator.", "Mobile testing and Appium", "اختبار تطبيقات الموبايل"],
    m11: ["Performance", "Performance testing", "Load, stress and percentiles with JMeter and k6.", "Performance testing", "اختبار الأداء"],
    m12: ["Security", "Security testing for QA", "OWASP Top 10, checked against a running API.", "Security testing basics", "اختبار الأمان"],
    m13: ["CI/CD", "CI/CD and DevOps for QA", "Pipelines, quality gates, Docker and release strategy.", "CI/CD quality gates", "التكامل والتسليم المستمر"],
    m14: ["Capstone", "NimbusCart internship", "Five sprints, one team, one release decision.", "End-to-end release ownership", "تدريب NimbusCart العملي"],
    m15: ["AI for QA", "AI for QA engineers", "Prompts that produce usable test work, and how to verify it.", "AI-assisted testing", "الذكاء الاصطناعي للمختبرين"],
    m16: ["Accessibility", "Accessibility testing", "WCAG 2.2, keyboard and screen reader checks.", "Accessibility testing (WCAG)", "اختبار إمكانية الوصول"],
    m17: ["Cross-browser", "Cross-browser and compatibility", "Engines, viewports, storage and visual diffs.", "Compatibility testing", "التوافق بين المتصفحات"],
    m18: ["QA leadership", "Test strategy and QA leadership", "Risk, metrics and defensible release calls.", "Test strategy", "استراتيجية الاختبار والقيادة"],
    m19: ["Career", "Career launch", "Resume, portfolio and interview practice.", "Interview readiness", "إطلاق المسار المهني"],
    m20: ["Playwright", "Modern automation with Playwright", "TypeScript, auto-waiting, API setup, traces and flake control.", "Playwright with TypeScript", "الأتمتة الحديثة مع Playwright"],
    m21: ["Testing AI", "Testing AI features", "Evals, graders, prompt injection and drift.", "LLM evaluation", "اختبار ميزات الذكاء الاصطناعي"],
    m22: ["Microservices", "Contracts, events and observability", "Contract tests, queues, flags, canaries and SLOs.", "Contract testing and observability", "العقود والأحداث والمراقبة"],
    a1: ["API basics", "API OPS 1: how APIs talk", "Requests, methods, headers and status codes, in English or Arabic.", "HTTP fundamentals", "API OPS 1: كيف بتحكي الـ APIs"],
    a2: ["API tooling", "API OPS 2: testing and tools", "Auth, validation, Postman and Swagger.", "Postman and OpenAPI", "API OPS 2: الاختبار والأدوات"],
    a3: ["API scripting", "API OPS 3: scripts to pipeline", "pm.test scripts, chaining, Newman and an API project.", "API test scripting", "API OPS 3: من السكربت للـ pipeline"],
    d1: ["Linear data", "Data structures 1: linear", "Arrays, strings, lists, stacks, queues and hash tables, step by step.", "Core data structures", "بنى المعطيات 1: الخطية"],
    d2: ["Trees, graphs", "Data structures 2: trees and graphs", "Traversals, heaps, tries and shortest paths.", "Trees and graphs", "بنى المعطيات 2: الأشجار والرسوم"],
    d3: ["Algorithms", "Data structures 3: algorithms", "Sorting, searching, recursion, DP and a coding interview bank.", "Algorithms for SDET interviews", "بنى المعطيات 3: الخوارزميات"]
  };
  QA.API_SPLIT = { a1: [0, 1], a2: [2, 3], a3: [4, 5, 6] };
  QA.DSA_SPLIT = { d1: [0, 1], d2: [2], d3: [3, 4, 5] };
  // Memory map labs that belong inside a data structures lesson.
  QA.MEMORY = { arrays: "array", "linked-lists": "linkedlist", stacks: "stack", queues: "queue", "hash-tables": "hash", bst: "tree", graphs: "graph" };
  QA.M = {};
  QA.LINES.forEach((l) => l.mods.forEach((id) => { const m = M[id]; QA.M[id] = { id, line: l, short: m[0], title: m[1], promise: m[2], skill: m[3], ar: m[4], pack: id[0] === "a" ? "api" : id[0] === "d" ? "dsa" : "" }; }));
  QA.order = ["m01", "m02", "m03", "m04", "m05", "m06", "a1", "m07", "a2", "a3", "d1", "d2", "d3", "m08", "m09", "m20", "m10", "m17", "m11", "m12", "m16", "m13", "m22", "m15", "m21", "m18", "m14", "m19"];

  QA.lessons = (id) => (QA.INDEX[id] || []);
  QA.findLesson = (lid) => { const m = QA.modOf(lid); return m && QA.lessons(m).find((l) => l.id === lid); };
  QA.modOf = (lid) => { const m = String(lid).split("-")[0]; return QA.M[m] ? m : null; };
  QA.lessonByPack = (pack, key) => { for (const id in QA.M) if (QA.M[id].pack === pack) { const l = QA.lessons(id).find((x) => x.key === key || x.n === key); if (l) return l.id; } return null; };
  QA.modStat = (id) => { const ls = QA.lessons(id), done = ls.filter((l) => QA.S.done[l.id]).length; return { done, total: ls.length, final: !!QA.S.finals[id], hasFinal: !QA.M[id].pack }; };
  QA.modules = () => QA.order.map((id) => Object.assign({ id, title: QA.M[id].title }, QA.modStat(id)));
  QA.skills = () => QA.order.filter((id) => { const s = QA.modStat(id); return s.done >= Math.ceil(s.total * 0.6); }).map((id) => QA.M[id].skill);
  QA.careerStats = () => ({ xp: QA.S.xp, lessons: Object.keys(QA.S.done).length, finals: Object.keys(QA.S.finals).length });
  QA.totalLessons = () => QA.order.reduce((n, id) => n + QA.lessons(id).length, 0);
  QA.mTitle = (id) => QA.T(QA.M[id].title, QA.M[id].ar);
  QA.nextLesson = (from) => {
    if (from) { const m = QA.modOf(from), ls = QA.lessons(m), i = ls.findIndex((l) => l.id === from); if (ls[i + 1]) return ls[i + 1].id; if (!QA.M[m].pack) return m + "-final"; const k = QA.order.indexOf(m); return QA.order[k + 1] ? QA.lessons(QA.order[k + 1])[0].id : null; }
    for (const id of QA.order) { const l = QA.lessons(id).find((x) => !QA.S.done[x.id]); if (l) return l.id; if (!QA.M[id].pack && !QA.S.finals[id]) return id + "-final"; } return null;
  };
})();
