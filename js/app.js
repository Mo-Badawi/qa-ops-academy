/* Shell: routes, header, search dialog, theme and language. */
(function () {
  const { $, $$, esc, T } = QA, S = QA.S, view = $("#view"), root = document.documentElement; let stop = null, token = 0;
  const NAV = [["map", "Map", "الخريطة"], ["practice", "Practice", "تدريب"], ["review", "Review", "مراجعة"], ["exam", "Exam", "امتحان"], ["passport", "Passport", "الجواز"]];
  const hostTheme = root.getAttribute("data-theme"); // a viewer that embeds the course may set its own theme
  const theme = () => { if (S.theme === "auto") hostTheme ? root.setAttribute("data-theme", hostTheme) : root.removeAttribute("data-theme"); else root.setAttribute("data-theme", S.theme); };
  const chrome = (at) => {
    root.lang = QA.lang(); root.dir = QA.lang() === "ar" ? "rtl" : "ltr"; const due = QA.srsDue().length;
    $("#nav").innerHTML = NAV.map(([k, en, ar]) => `<a href="#${k}" ${k === at ? 'aria-current="page"' : ""}>${T(en, ar)}${k === "review" && due ? `<b>${due > 99 ? "99+" : due}<span class="sr-only"> ${T("due", "مستحقة")}</span></b>` : ""}</a>`).join("");
    $("#lang").textContent = QA.lang() === "ar" ? "English" : "العربية"; $("#lang").lang = QA.lang() === "ar" ? "en" : "ar"; $("#find span").textContent = T("Search", "بحث");
    const th = { auto: T("Theme: auto", "المظهر: تلقائي"), light: T("Theme: light", "المظهر: فاتح"), dark: T("Theme: dark", "المظهر: داكن") }[S.theme]; $("#theme").textContent = th; $("#skip").textContent = T("Skip to content", "تخطَّ إلى المحتوى"); $("#nav").setAttribute("aria-label", T("Main", "الرئيسية")); xp();
  };
  const xp = () => { $("#xp").textContent = S.xp.toLocaleString("en-US") + " XP"; };
  document.addEventListener("qa:xp", xp);

  QA.go = async () => {
    let h = location.hash.slice(1) || "map"; const my = ++token; try { h = decodeURIComponent(h); } catch (e) { /* a broken address shows the "No such stop" page */ } theme(); if (stop) { try { stop(); } catch (e) { /* page already gone */ } stop = null; } if (QA.packs && QA.packs.dsa) QA.packs.dsa.stop();
    view.onclick = null; view.className = ""; const box = document.createElement("div"); view.replaceChildren(box);
    const lab = /^lab-(\w+?)(?:-([\w-]+))?$/.exec(h), fin = /^(m\d\d)-final$/.exec(h), top = NAV.some((n) => n[0] === h) ? h : lab ? "practice" : "map"; chrome(top); let r;
    try {
      if (QA.views[h] && NAV.some((n) => n[0] === h)) r = QA.views[h](box); else if (lab) r = QA.views.lab(box, lab[1], lab[2]); else if (fin && QA.M[fin[1]]) r = QA.viewFinal(box, fin[1]); else if (QA.M[h]) r = QA.views.module(box, h); else if (QA.modOf(h) && QA.findLesson(h)) r = QA.viewLesson(box, h); else r = QA.views.missing(box);
      const x = await r; if (typeof x === "function") { if (my === token) stop = x; else x(); }
    } catch (e) { if (my === token) box.innerHTML = `<h1>${T("This page did not load", "الصفحة ما تحمّلت")}</h1><p class="err">${esc(e.message)}</p><button type="button" class="btn pri" onclick="QA.go()">${T("Try again", "جرّب كمان مرة")}</button>`; console.error(e); }
    const t = $("h1", box); document.title = (t && h !== "map" ? t.textContent + " · " : "") + "QA OPS Academy";
    if (my === token && booted) { scrollTo(0, 0); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } booted = true;
  }; let booted = false;

  // A box that scrolls must be reachable with the keyboard. Which boxes scroll depends on the screen and on results that arrive later.
  let queued = 0; const reach = () => { queued = 0; $$("pre,table,ol,.scroll,.tw,.phone,.example-box,.example-box code,.stage,.pc,.log,.js-app", view).forEach((e) => { const s = getComputedStyle(e), on = (/auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1) || (/auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 1); if (on && !e.hasAttribute("tabindex")) { e.tabIndex = 0; e.dataset.reach = 1; } else if (!on && e.dataset.reach) { e.removeAttribute("tabindex"); delete e.dataset.reach; } }); };
  const later = () => { if (!queued) queued = requestAnimationFrame(reach); }; new MutationObserver(later).observe(view, { childList: true, subtree: true }); addEventListener("resize", later);

  /* search */
  const dlg = $("#search"), inp = $("#sq"), res = $("#sr");
  const open = () => { inp.placeholder = T("Lesson, topic or lab", "درس أو موضوع أو مختبر"); inp.value = ""; list(); dlg.showModal(); inp.focus(); };
  const list = () => { const r = QA.search(inp.value); res.innerHTML = r.length ? r.map((x) => `<li><a href="#${x[1]}"><b>${esc(x[2])}</b><small>${esc(x[3])}</small></a></li>`).join("") : `<li class="note">${inp.value.trim() ? T("Nothing matches. Try one word.", "ما في نتائج. جرّب كلمة وحدة.") : T("Try boundary, SQL, flaky or token.", "جرّب boundary أو SQL أو token.")}</li>`; };
  $("#find").onclick = open; inp.oninput = list; res.onclick = (e) => { const a = e.target.closest("a"); if (!a) return; if (!(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); location.hash = a.hash; } dlg.close(); }; /* Firefox sometimes does not follow a link that is hidden by then, so the address is set here */ dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); }; $("#sx").onclick = () => dlg.close();
  dlg.onkeydown = (e) => { if (e.key === "Escape") { e.preventDefault(); dlg.close(); return; } const a = $$("a", res); if (!a.length || !/Arrow|Enter/.test(e.key)) return; const i = a.indexOf(document.activeElement); if (e.key === "ArrowDown") { e.preventDefault(); (a[i + 1] || a[0]).focus(); } if (e.key === "ArrowUp") { e.preventDefault(); i > 0 ? a[i - 1].focus() : inp.focus(); } if (e.key === "Enter" && i < 0) { e.preventDefault(); a[0].click(); } };
  addEventListener("keydown", (e) => { if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); if (!dlg.open) open(); } });
  $("#lang").onclick = () => { S.lang = QA.lang() === "ar" ? "en" : "ar"; QA.save(); QA.go(); };
  $("#theme").onclick = () => { S.theme = { auto: "light", light: "dark", dark: "auto" }[S.theme]; QA.save(); theme(); chrome($("#nav [aria-current]") ? $("#nav [aria-current]").hash.slice(1) : "map"); };
  addEventListener("hashchange", QA.go);

  theme(); const got = QA.maybeImport(); QA.go(); if (got) QA.toast(T(`Imported ${got} finished lessons from the earlier versions`, `استوردنا ${got} درس من النسخ السابقة`), "big");
  // Offline support, only where the course is served as its own site.
  // An answer button is disabled once it is used. For keyboard users, focus then moves to the next thing they can use, not to the top of the page.
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("#view button"); if (!b || e.detail || !b.matches(".opt,.qopt,.pair,.hot,.log button")) return;
    setTimeout(() => { if (!b.disabled || (document.activeElement && document.activeElement !== document.body && document.activeElement !== b)) return; const all = [...document.querySelectorAll("#view button,#view a[href],#view input,#view textarea,#view select")].filter((x) => x === b || (!x.disabled && x.offsetParent)), box = b.closest(".q,.quiz-q,.pairs,.log,.opts"), in_ = box && all.find((x) => x !== b && box.contains(x) && !x.disabled), n = in_ || all[all.indexOf(b) + 1]; if (n) n.focus(); });
  });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && document.querySelector("link[rel=manifest]") && window.top === window) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
