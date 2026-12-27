/* API OPS: 25 bilingual API testing stops with a Postman-style console.
   Merged from the standalone API OPS course; progress, XP and theme now come from js/core.js. */
(function () {
const T = QA.T;
function unlock(id){ const a = ACHIEVEMENTS[id]; if(a) QA.award('api-badge-' + id, a.xp, T(a.en, a.ar)); }
function addXP(n, reason, key){ QA.award('api-' + CUR + '-' + key, n, reason); }

class Expect {
  constructor(actual){ this.actual = actual; this.negated = false; }
  get to(){ return this; }
  get be(){ return this; }
  get been(){ return this; }
  get have(){ return this; }
  get an(){ return this; }
  get is(){ return this; }
  get not(){ this.negated = !this.negated; return this; }
  _assert(cond, msg){
    const pass = this.negated ? !cond : cond;
    if(!pass) throw new Error(this.negated ? ('expected NOT: ' + msg) : msg);
  }
  equal(v){ this._assert(this.actual === v, `expected ${JSON.stringify(this.actual)} to equal ${JSON.stringify(v)}`); return this; }
  eql(v){ this._assert(JSON.stringify(this.actual) === JSON.stringify(v), `expected ${JSON.stringify(this.actual)} to deep-equal ${JSON.stringify(v)}`); return this; }
  above(n){ this._assert(this.actual > n, `expected ${this.actual} to be above ${n}`); return this; }
  below(n){ this._assert(this.actual < n, `expected ${this.actual} to be below ${n}`); return this; }
  a(type){ this._assert(typeof this.actual === type, `expected type "${type}", got "${typeof this.actual}"`); return this; }
  an(type){ return this.a(type); }
  property(name, val){
    const has = this.actual && Object.prototype.hasOwnProperty.call(this.actual, name);
    if(val !== undefined){ this._assert(has && this.actual[name] === val, `expected property "${name}" to equal ${JSON.stringify(val)}`); }
    else{ this._assert(!!has, `expected object to have property "${name}"`); }
    return this;
  }
  include(v){
    let cond;
    if(Array.isArray(this.actual)) cond = this.actual.includes(v);
    else if(typeof this.actual === 'string') cond = this.actual.includes(v);
    else cond = false;
    this._assert(cond, `expected to include ${JSON.stringify(v)}`);
    return this;
  }
  ok(){ this._assert(!!this.actual, 'expected a truthy value'); return this; }
}
function expectFn(actual){ return new Expect(actual); }

const ENV_STORE = new Map(); // shared "environment" across all console instances — mimics Postman environments
function resolveTemplate(str){
  if(typeof str !== 'string') return str;
  return str.replace(/\{\{(.*?)\}\}/g, (_, key) => {
    const k = key.trim();
    return ENV_STORE.has(k) ? ENV_STORE.get(k) : `{{${k}}}`;
  });
}

function buildPM(fetchResult){
  const { status, statusText, headers, rawText, ms } = fetchResult;
  let parsed = null; let parseError = null;
  try{ parsed = JSON.parse(rawText); } catch(e){ parseError = e; }
  return {
    response:{
      code: status,
      status: statusText,
      responseTime: ms,
      headers:{ get:(name)=> headers[String(name).toLowerCase()] || null },
      json:()=>{ if(parseError) throw new Error('Response is not valid JSON'); return parsed; },
      text:()=> rawText
    },
    environment:{
      get:(k)=> ENV_STORE.get(k),
      set:(k,v)=> ENV_STORE.set(k, v),
      unset:(k)=> ENV_STORE.delete(k)
    },
    variables:{
      get:(k)=> ENV_STORE.get(k),
      set:(k,v)=> ENV_STORE.set(k, v)
    },
    expect: expectFn,
    _results: [],
    test(name, fn){
      try{ fn(); this._results.push({name, pass:true}); }
      catch(err){ this._results.push({name, pass:false, error: err.message}); }
    }
  };
}

/* =========================================================================
   State
   ========================================================================= */
let CUR = '';
const STATE = { current: 0, done: new Set(), consoles: {}, xp: 0, achievements: new Set(), goalsDone: new Set(), _lang: null };

/* ---------- Achievements & XP ---------- */
const ACHIEVEMENTS = {
  first_request:{xp:20, en:'First Contact — sent your first real HTTP request', ar:'أول اتصال — بعتت أول طلب HTTP حقيقي'},
  first_2xx:{xp:10, en:'Green Light — received your first 2xx success', ar:'ضوء أخضر — استلمت أول 2xx ناجح'},
  first_4xx:{xp:15, en:'Error Hunter — triggered your first 4xx (errors are data!)', ar:'صيّاد أخطاء — سبّبت أول 4xx (الأخطاء معلومات!)'},
  green_suite:{xp:25, en:'All Green — every test in a console passed', ar:'كله أخضر — كل الاختبارات بكونسول واحد نجحت'},
  matcher:{xp:30, en:'Code Matcher — completed the status-code match game', ar:'مطابق الأكواد — خلّصت لعبة مطابقة أكواد الحالة'},
  token_master:{xp:30, en:'Token Master — reached a protected endpoint with a Bearer token', ar:'سيد التوكن — وصلت لـ endpoint محمي بـ Bearer token'},
  negative_ninja:{xp:20, en:'Negative Ninja — asserted a 404 on purpose', ar:'نينجا الاختبار السلبي — فحصت 404 عن قصد'},
  bug_hunter:{xp:30, en:'Bug Hunter — fixed a broken request', ar:'صيّاد باغز — صلّحت طلب معطوب'},
  polyglot:{xp:10, en:'Polyglot — switched the course language', ar:'متعدد اللغات — بدّلت لغة الكورس'},
  graduate:{xp:50, en:'Graduate — generated your certificate', ar:'خرّيج — ولّدت شهادتك'}
};

function esc(s){ return String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

function statusPillClass(code){
  if(code>=100 && code<200) return 's1';
  if(code>=200 && code<300) return 's2';
  if(code>=300 && code<400) return 's3';
  if(code>=400 && code<500) return 's4';
  return 's5';
}

function highlightJSON(obj){
  let text;
  try{ text = JSON.stringify(obj, null, 2); } catch(e){ text = String(obj); }
  text = esc(text);
  text = text.replace(/"([^"]+)":/g, '<span class="k">"$1"</span>:');
  text = text.replace(/: "([^"]*)"/g, ': <span class="s">"$1"</span>');
  text = text.replace(/: (-?\d+(\.\d+)?)/g, ': <span class="n">$1</span>');
  return text;
}

function codeBlock(code){
  return `<div class="code-block" dir="ltr"><button class="copy-btn" onclick="copyBlock(this)">${T('copy','نسخ')}</button><span class="raw" style="display:none">${esc(code)}</span>${esc(code)}</div>`;
}
function copyBlock(btn){
  const raw = btn.parentElement.querySelector('.raw').textContent;
  navigator.clipboard && navigator.clipboard.writeText(raw).catch(()=>{});
  btn.textContent = T('copied!','انسخ ✓');
  setTimeout(()=> btn.textContent = T('copy','نسخ'), 1200);
}

/* ---- Debug missions (bug hunt) ---- */
const DEBUG_GOALS = {
  fixUrl:{
    en:'Mission: this request returns 404 because the URL has a typo. Fix the URL so the request returns 200, then verify.',
    ar:'المهمة: هاد الطلب بيرجّع 404 لأنه في غلطة إملائية بالرابط. صلّح الرابط حتى يرجّع 200، بعدين تحقق.',
    check:(c)=> c.lastResult && c.lastResult.status===200 && /\/posts\/1$/.test(c.lastUrlFinal||'')
  },
  fixMethod:{
    en:'Mission: we want to CREATE a post and receive 201 Created. The method is wrong — fix it, send, then verify.',
    ar:'المهمة: بدنا ننشئ منشور وناخد 201 Created. الـ method غلط — صلّحه، ابعت، بعدين تحقق.',
    check:(c)=> c.lastResult && c.lastResult.status===201 && c.lastMethod==='POST'
  },
  fixAuth:{
    en:'Mission: this protected endpoint returns 401. Log in using the helper console above first, then add the missing Authorization header here and get 200.',
    ar:'المهمة: هاد الـ endpoint المحمي بيرجّع 401. سجّل دخول بالكونسول المساعد فوق الأول، بعدين ضيف Authorization header الناقص هون وخود 200.',
    check:(c)=> c.lastResult && c.lastResult.status===200 && /auth\/me/.test(c.lastUrlFinal||'')
  }
};
function verifyGoal(consoleId, goalId){
  const root = document.getElementById(consoleId);
  if(!root) return;
  const box = root.querySelector('[data-role=goalResult]');
  const c = STATE.consoles[consoleId];
  const g = DEBUG_GOALS[goalId];
  if(!c || !c.lastResult){
    box.innerHTML = '<span class="fail-t">✕ ' + T('Send the request first.','ابعت الطلب الأول.') + '</span>';
    return;
  }
  if(g.check(c)){
    box.innerHTML = '<span class="pass-t">✓ ' + T('Mission complete!','المهمة اكتملت!') + '</span>';
    unlock('bug_hunter');
    if(!STATE.goalsDone.has(goalId)){
      STATE.goalsDone.add(goalId);
      addXP(25, T('debug mission solved','مهمة تصحيح انحلّت'), goalId);
    }
  } else {
    box.innerHTML = '<span class="fail-t">✕ ' + T('Not yet — check the status code and try again.','لسا — تأكد من كود الحالة وجرّب كمان مرة.') + '</span>';
  }
}
function fillSandbox(url){
  const el = document.querySelector('#sandboxC [data-role=url]');
  if(el){
    el.value = url;
    el.scrollIntoView({behavior:'smooth', block:'center'});
  }
}

/* ---- Live Request Console factory ---- */
let consoleSeq = 0;
function consoleWidget(opts){
  const id = opts.fixedId || ('c' + (++consoleSeq));
  const method = opts.method || 'GET';
  const url = opts.url || '';
  const body = opts.body || '';
  const testScript = opts.testScript || `// ${T('Write assertions using pm.test + pm.expect','اكتب اختباراتك هون باستخدام pm.test و pm.expect')}\npm.test("Status code is 200", function () {\n  pm.expect(pm.response.code).to.equal(200);\n});\n\npm.test("Response time is acceptable", function () {\n  pm.expect(pm.response.responseTime).to.be.below(3000);\n});`;
  const headersDefault = opts.headers || '';
  STATE.consoles[id] = { method, url, body, lastResult:null };
  const methods = ['GET','POST','PUT','PATCH','DELETE','HEAD','OPTIONS'];
  return `
  <div class="console" id="${id}">
    <div class="console-top">
      
      <div class="console-label">${opts.label || T('live request console','مختبر طلبات حي')}</div>
    </div>
    <div class="console-body">
      <div class="req-row" dir="ltr">
        <select aria-label="Method" data-role="method" onchange="onMethodChange('${id}')">
          ${methods.map(m=>`<option ${m===method?'selected':''}>${m}</option>`).join('')}
        </select>
        <input type="text" aria-label="URL" data-role="url" value="${esc(url)}">
        <button class="btn" onclick="sendRequest('${id}')">${T('Send ▸','إرسال ▸')}</button>
      </div>
      <div class="tabs">
        <button class="tab-btn active" data-tab="body" onclick="switchTab('${id}','body')">${T('Body','المحتوى')}</button>
        <button class="tab-btn" data-tab="headers" onclick="switchTab('${id}','headers')">${T('Headers','الترويسات')}</button>
        <button class="tab-btn" data-tab="tests" onclick="switchTab('${id}','tests')">${T('Tests (JS)','اختبارات (JS)')}</button>
        <button class="tab-btn" data-tab="curl" onclick="switchTab('${id}','curl')">cURL</button>
      </div>
      <div class="tab-panel active" data-panel="body">
        <textarea class="body-input" dir="ltr" aria-label="Body" data-role="body" placeholder="${T('JSON body — used for POST / PUT / PATCH','محتوى JSON — يُستخدم مع POST / PUT / PATCH')}">${esc(body)}</textarea>
        <div class="env-note">${T('You can use','فيك تستخدم')} <code>{{variables}}</code> ${T('here — set them via','هون — عرّفها عبر')} <code>pm.environment.set()</code> ${T('in the Tests tab of an earlier request.','بتبويب Tests لطلب سابق.')}</div>
      </div>
      <div class="tab-panel" data-panel="headers">
        <textarea class="body-input" dir="ltr" aria-label="Headers" data-role="headers" placeholder="Authorization: Bearer {{token}}&#10;X-Custom-Header: value">${esc(headersDefault)}</textarea>
        <div class="env-note">${T('One header per line, "Key: Value" — this is exactly Postman\'s Headers tab.','ترويسة بكل سطر، "Key: Value" — نفس تبويب Headers بالضبط متل Postman.')}</div>
      </div>
      <div class="tab-panel" data-panel="tests">
        <textarea class="script-input" dir="ltr" aria-label="Tests" data-role="script">${esc(testScript)}</textarea>
        <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn violet" onclick="runTests('${id}')">${T('Run Tests ▸','شغّل الاختبارات ▸')}</button>
          <span class="env-note" style="margin-top:9px;">${T('Runs against the last response received above.','بيشتغل على آخر Response وصل فوق.')}</span>
        </div>
        <div class="test-results" data-role="testResults"></div>
      </div>
      <div class="tab-panel" data-panel="curl">
        <div class="code-block" dir="ltr" data-role="curlOut">${T('— send a request to generate its cURL equivalent —','— ابعت طلب حتى يظهر مكافئه بالـ cURL —')}</div>
      </div>
      <div class="resp-box" data-role="resp">
        <div class="placeholder-note">${T('No request sent yet. Hit “Send ▸” to make a real HTTP call from your browser.','لسا ما في طلب مُرسَل. دوس "إرسال ▸" لتبعت طلب HTTP حقيقي من المتصفح.')}</div>
      </div>
      ${opts.goalId ? `<div class="goal-bar">
        <div class="goal-text">${T(DEBUG_GOALS[opts.goalId].en, DEBUG_GOALS[opts.goalId].ar)}</div>
        <button class="btn secondary" onclick="verifyGoal('${id}','${opts.goalId}')">${T('Verify Mission ▸','تحقق من المهمة ▸')}</button>
        <div class="goal-result" data-role="goalResult"></div>
      </div>` : ''}
    </div>
  </div>`;
}

function switchTab(id, tab){
  const root = document.getElementById(id);
  root.querySelectorAll('.tab-btn').forEach(b=> b.classList.toggle('active', b.dataset.tab===tab));
  root.querySelectorAll('.tab-panel').forEach(p=> p.classList.toggle('active', p.dataset.panel===tab));
}
function onMethodChange(id){
  const root = document.getElementById(id);
  const method = root.querySelector('[data-role=method]').value;
  STATE.consoles[id].method = method;
}

async function sendRequest(id){
  const root = document.getElementById(id);
  const method = root.querySelector('[data-role=method]').value;
  const rawUrl = root.querySelector('[data-role=url]').value;
  const url = resolveTemplate(rawUrl);
  const bodyRaw = root.querySelector('[data-role=body]').value;
  const headersRaw = root.querySelector('[data-role=headers]').value;
  const respBox = root.querySelector('[data-role=resp]');
  const curlOut = root.querySelector('[data-role=curlOut]');
  respBox.innerHTML = `<div class="placeholder-note">${T('Sending','عم يرسل')} ${method} ${esc(url)} …</div>`;

  const fetchOpts = { method, headers:{} };
  let bodyToSend = null;
  if(['POST','PUT','PATCH'].includes(method) && bodyRaw.trim()){
    bodyToSend = resolveTemplate(bodyRaw);
    fetchOpts.headers['Content-Type'] = 'application/json';
    fetchOpts.body = bodyToSend;
  }
  const customHeaders = {};
  headersRaw.split('\n').forEach(line=>{
    const idx = line.indexOf(':');
    if(idx > 0){
      const k = line.slice(0, idx).trim();
      const v = resolveTemplate(line.slice(idx+1).trim());
      if(k){ customHeaders[k] = v; fetchOpts.headers[k] = v; }
    }
  });

  const curlParts = [`curl -X ${method} "${url}"`];
  if(fetchOpts.headers['Content-Type']) curlParts.push(`  -H "Content-Type: application/json"`);
  Object.keys(customHeaders).forEach(k=> curlParts.push(`  -H "${k}: ${customHeaders[k]}"`));
  if(bodyToSend) curlParts.push(`  -d '${bodyToSend.replace(/\n/g,'')}'`);
  curlOut.innerHTML = esc(curlParts.join(' \\\n'));

  const t0 = performance.now();
  try{
    const res = await fetch(url, fetchOpts);
    const rawText = await res.text();
    const ms = Math.round(performance.now() - t0);
    const headers = {};
    res.headers.forEach((v,k)=> headers[k]=v);
    const result = { status:res.status, statusText:res.statusText, headers, rawText, ms };
    STATE.consoles[id].lastResult = result;
    STATE.consoles[id].lastMethod = method;
    STATE.consoles[id].lastUrlFinal = url;
    unlock('first_request');
    if(res.status>=200 && res.status<300) unlock('first_2xx');
    if(res.status>=400 && res.status<500) unlock('first_4xx');
    if(url.indexOf('/auth/me')>-1 && res.status===200) unlock('token_master');
    if(!STATE.consoles[id].xpSend){ STATE.consoles[id].xpSend = true; addXP(5, T('request sent','طلب انبعت'), id); }

    let bodyHTML;
    try{ bodyHTML = `<pre class="resp-json" dir="ltr">${highlightJSON(JSON.parse(rawText))}</pre>`; }
    catch(e){ bodyHTML = `<pre class="resp-json" dir="ltr">${esc(rawText).slice(0,4000)}</pre>`; }

    respBox.innerHTML = `
      <div class="resp-meta" dir="ltr">
        <span class="status-badge pill ${statusPillClass(res.status)}">${res.status} ${esc(res.statusText||'')}</span>
        <span class="time-badge">⏱ ${ms} ms</span>
        <span class="time-badge">${esc(new URL(url, location.href).hostname)}</span>${headers['x-qaops-replica']?`<span class="time-badge rep">${T('Built-in replica answered','الرد من النسخة المدمجة')}</span>`:''}
      </div>
      ${headers['x-qaops-replica']?`<p class="env-note">${T('This server did not answer the page: either there is no connection, or it does not allow requests from web pages (CORS). A built-in copy answered instead. Send the same request from Postman to see the real one.','هالسيرفر ما رد عالصفحة: يا إما ما في اتصال، يا إما ما بيسمح بطلبات من صفحات الويب (CORS). نسخة مدمجة ردت بداله. ابعت نفس الطلب من Postman لتشوف الرد الحقيقي.')}</p>`:''}
      ${bodyHTML}`;
  }catch(err){
    const ms = Math.round(performance.now() - t0);
    STATE.consoles[id].lastResult = { status:0, statusText:'Network Error', headers:{}, rawText: String(err), ms };
    STATE.consoles[id].lastMethod = method;
    STATE.consoles[id].lastUrlFinal = url;
    respBox.innerHTML = `
      <div class="resp-meta" dir="ltr"><span class="status-badge pill s5">ERR</span><span class="time-badge">${esc(String(err.message||err))}</span></div>
      <div class="placeholder-note">${T('The request did not leave the browser: no connection, or this API blocks browser calls (CORS). Try the cURL tab in your terminal.','الطلب ما طلع من المتصفح: ما في إنترنت، أو هاد الـ API بيمنع نداءات المتصفح (CORS). جرّب أمر cURL من التيرمنال.')}</div>`;
  }
}

function runTests(id){
  const root = document.getElementById(id);
  const script = root.querySelector('[data-role=script]').value;
  const resultsBox = root.querySelector('[data-role=testResults]');
  const lastResult = STATE.consoles[id].lastResult;
  if(!lastResult){
    resultsBox.innerHTML = `<div class="test-item fail"><span class="test-icon">✕</span><span class="msg">${T('Send a request first — tests run against the last response.','ابعت طلب الأول — الاختبارات بتشتغل على آخر Response.')}</span></div>`;
    return;
  }
  const pm = buildPM(lastResult);
  try{
    const fn = new Function('pm', script);
    fn(pm);
  }catch(err){
    resultsBox.innerHTML = `<div class="test-item fail"><span class="test-icon">✕</span><span class="msg">${T('Script error:','خطأ بالسكربت:')} ${esc(err.message)}</span></div>`;
    return;
  }
  if(pm._results.length===0){
    resultsBox.innerHTML = `<div class="placeholder-note">${T('Script ran but no pm.test() blocks were found.','السكربت اشتغل بس ما لقيت أي pm.test() فيه.')}</div>`;
    return;
  }
  resultsBox.innerHTML = pm._results.map(r=>`
    <div class="test-item ${r.pass?'pass':'fail'}">
      <span class="test-icon">${r.pass?'✓':'✕'}</span>
      <span class="msg">${esc(r.name)}${r.pass?'':`<span class="err">${esc(r.error)}</span>`}</span>
    </div>`).join('');
  const allPass = pm._results.length>0 && pm._results.every(r=>r.pass);
  if(allPass){
    unlock('green_suite');
    if(!STATE.consoles[id].xpTests){ STATE.consoles[id].xpTests = true; addXP(10, T('all tests green','كل الاختبارات خضرا'), 'green-'+id); }
    if(lastResult.status===404 && /999999/.test(STATE.consoles[id].lastUrlFinal||'')) unlock('negative_ninja');
  }
}

/* ---- Quiz factory (questions: {en:{q,opts}, ar:{q,opts}, correct}) ---- */
let quizSeq = 0, qCount = 0; const WHY = {};
function quizWidget(questions){
  const qid = 'q' + (++quizSeq), base = qCount; qCount += questions.length;
  WHY[qid] = questions.map(q=>(QA.lang()==='ar' ? q.ar.why : q.en.why) || '');
  if(QA.onQuiz) QA.onQuiz(questions, base);
  return `<div id="${qid}" data-base="${base}">${questions.map((q,i)=>{
    const cur = QA.lang()==='ar' ? q.ar : q.en;
    return `<div class="quiz-q">
      <div class="qtext">${i+1}. ${cur.q}</div>
      ${QA.shuffle(cur.opts.map((o,j)=>({o,j}))).map(({o,j})=>`<button class="qopt" data-j="${j}" onclick="answerQuiz('${qid}',${i},${j},${q.correct})">${o}</button>`).join('')}
      <div class="qfeedback" data-fb="${i}"></div>
    </div>`;
  }).join('')}</div>`;
}
function answerQuiz(qid, qIndex, chosen, correct){
  const container = document.getElementById(qid).children[qIndex];
  const opts = container.querySelectorAll('.qopt');
  opts.forEach((b)=>{
    const j = +b.dataset.j;
    b.disabled = true;
    if(j===correct) b.classList.add('correct');
    else if(j===chosen) b.classList.add('wrong');
  });
  QA.answered(QA.curLesson+'-q'+(+document.getElementById(qid).dataset.base+qIndex), chosen===correct);
  const fb = container.querySelector('.qfeedback');
  fb.classList.add('show');
  if(chosen===correct){
    fb.textContent = T('✓ Correct.','✓ صح.');
    addXP(10, T('correct answer','إجابة صحيحة'), 'q'+qIndex);
  } else {
    fb.textContent = T('✕ Not quite — the highlighted option is correct.','✕ مش هيك — الخيار المُظلَّل هو الصح.');
  }
  if(WHY[qid][qIndex]) fb.insertAdjacentHTML('beforeend', ' '+WHY[qid][qIndex]);
}

/* ---- Status-code matching game ---- */
const MATCH_DATA = [
  {code:'200 OK', en:'Request succeeded', ar:'الطلب نجح'},
  {code:'201 Created', en:'A new resource was created', ar:'تم إنشاء مورد جديد'},
  {code:'204 No Content', en:'Success, nothing to return in the body', ar:'نجح، بس ما في محتوى للرجوع فيه'},
  {code:'301 Moved Permanently', en:'Resource has a new permanent URL', ar:'المورد صار إله رابط دائم جديد'},
  {code:'304 Not Modified', en:'Cached version is still valid', ar:'النسخة المخزّنة (Cache) لسا صالحة'},
  {code:'400 Bad Request', en:'Client sent malformed or invalid data', ar:'العميل بعت بيانات غلط أو مش مفهومة'},
  {code:'401 Unauthorized', en:'Authentication is missing or invalid', ar:'مافي تسجيل دخول صحيح'},
  {code:'403 Forbidden', en:'Authenticated, but not allowed to access this', ar:'مسجّل دخول، بس مش مسموحله يوصل لهون'},
  {code:'404 Not Found', en:'Resource does not exist', ar:'المورد مش موجود'},
  {code:'409 Conflict', en:'Request conflicts with current server state', ar:'الطلب بيتعارض مع الحالة الحالية عالسيرفر'},
  {code:'422 Unprocessable Entity', en:'Data is well-formed but fails validation', ar:'شكل البيانات صح بس فشل بالتحقق (Validation)'},
  {code:'429 Too Many Requests', en:'Client hit a rate limit', ar:'العميل تجاوز حد عدد الطلبات المسموح'},
  {code:'500 Internal Server Error', en:'Server crashed while handling the request', ar:'السيرفر وقع وهو عم يعالج الطلب'},
  {code:'502 Bad Gateway', en:'Upstream server sent an invalid response', ar:'سيرفر وسيط رجّع Response غلط'},
  {code:'503 Service Unavailable', en:'Server is overloaded or down for maintenance', ar:'السيرفر محمّل زيادة أو بصيانة'}
];
function shuffled(arr){ return [...arr].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]); }
let matchSelLeft = null, matchSelRight = null, matchDoneCount = 0;
function renderMatchGame(){
  const left = MATCH_DATA;
  const right = shuffled(MATCH_DATA);
  matchDoneCount = 0;
  return `
  <div class="match-wrap">
    <div class="match-col"><h3>${T('Status code','كود الحالة')}</h3>${left.map((it)=>`<button class="match-item" dir="ltr" data-side="L" data-code="${it.code}" onclick="matchClick(this)">${it.code}</button>`).join('')}</div>
    <div class="match-col"><h3>${T('Meaning','المعنى')}</h3>${right.map((it)=>`<button class="match-item" data-side="R" data-code="${it.code}" onclick="matchClick(this)">${T(it.en,it.ar)}</button>`).join('')}</div>
  </div>
  <div class="match-status" id="matchStatus">${T('Matched','تطابق')} 0 / ${left.length}</div>`;
}
function matchClick(btn){
  const side = btn.dataset.side;
  if(btn.classList.contains('matched')) return;
  if(side==='L'){
    if(matchSelLeft) matchSelLeft.classList.remove('selected');
    matchSelLeft = btn; btn.classList.add('selected');
  } else {
    if(matchSelRight) matchSelRight.classList.remove('selected');
    matchSelRight = btn; btn.classList.add('selected');
  }
  if(matchSelLeft && matchSelRight){
    if(matchSelLeft.dataset.code === matchSelRight.dataset.code){
      matchSelLeft.classList.remove('selected'); matchSelRight.classList.remove('selected');
      matchSelLeft.classList.add('matched'); matchSelRight.classList.add('matched');
      matchDoneCount++;
      document.getElementById('matchStatus').textContent = `${T('Matched','تطابق')} ${matchDoneCount} / ${MATCH_DATA.length}`;
      if(matchDoneCount === MATCH_DATA.length) unlock('matcher');
      matchSelLeft = null; matchSelRight = null;
    } else {
      [matchSelLeft, matchSelRight].forEach(b=>{ b.classList.add('shake'); setTimeout(()=>b.classList.remove('shake'),350); });
      const l = matchSelLeft, r = matchSelRight;
      setTimeout(()=>{ l.classList.remove('selected'); r.classList.remove('selected'); }, 400);
      matchSelLeft = null; matchSelRight = null;
    }
  }
}

/* ---- status code reference table ---- */
const STATUS_TABLE = [
  {en:'1xx — Informational', ar:'1xx — معلوماتي', accent:'s1', rows:[
    ['100 Continue','Client should continue sending the request body.','لازم العميل يكمّل يبعت محتوى الطلب.']
  ]},
  {en:'2xx — Success', ar:'2xx — نجاح', accent:'s2', rows:[
    ['200 OK','Standard success response.','استجابة نجاح عادية.'],
    ['201 Created','A new resource was created (typical for POST).','تم إنشاء مورد جديد (عادةً مع POST).'],
    ['202 Accepted','Request accepted for async processing.','الطلب انقبل ورح يُعالَج لاحقاً (Async).'],
    ['204 No Content','Success, but no body returned (typical for DELETE).','نجح، بس بدون محتوى راجع (عادةً مع DELETE).']
  ]},
  {en:'3xx — Redirection', ar:'3xx — إعادة توجيه', accent:'s3', rows:[
    ['301 Moved Permanently','Resource now lives at a new URL.','المورد صار عنوانه رابط جديد بشكل دائم.'],
    ['304 Not Modified','Cached copy is still valid — saves bandwidth.','النسخة المخزّنة لسا صالحة — بيوفّر باندويدث.']
  ]},
  {en:'4xx — Client Error', ar:'4xx — خطأ من العميل', accent:'s4', rows:[
    ['400 Bad Request','The request itself is malformed.','شكل الطلب نفسه غلط.'],
    ['401 Unauthorized','Missing/invalid credentials.','بيانات دخول ناقصة أو غلط.'],
    ['403 Forbidden','Authenticated, but access denied.','مسجّل دخول، بس ممنوع يوصل.'],
    ['404 Not Found','Resource / endpoint does not exist.','المورد أو الـ endpoint مش موجود.'],
    ['405 Method Not Allowed','Wrong HTTP verb for this endpoint.','الـ method المستخدم مش مسموح لهاد الـ endpoint.'],
    ['409 Conflict','Conflicts with the current state (e.g. duplicate).','بيتعارض مع الحالة الحالية (متل تكرار بيانات).'],
    ['422 Unprocessable Entity','Valid syntax, but failed validation rules.','الصيغة صح، بس فشل بقواعد التحقق.'],
    ['429 Too Many Requests','Rate limit exceeded.','تجاوزت الحد المسموح من الطلبات.']
  ]},
  {en:'5xx — Server Error', ar:'5xx — خطأ من السيرفر', accent:'s5', rows:[
    ['500 Internal Server Error','Generic server-side failure.','خطأ عام من طرف السيرفر.'],
    ['502 Bad Gateway','Upstream/proxy got an invalid response.','السيرفر الوسيط استلم Response غلط.'],
    ['503 Service Unavailable','Server temporarily overloaded or down.','السيرفر مؤقتاً محمّل زيادة أو واقع.'],
    ['504 Gateway Timeout','Upstream server took too long to respond.','السيرفر الوسيط تأخر كتير بالرد.']
  ]}
];
function renderStatusTable(){
  return STATUS_TABLE.map(g=>`
    <div style="margin-bottom:16px;">
      <span class="pill ${g.accent}" style="margin-bottom:8px; display:inline-block;" dir="ltr">${T(g.en,g.ar)}</span>
      <table class="cmp"><tbody>
      ${g.rows.map(r=>`<tr><td class="hl" style="width:220px;" dir="ltr">${r[0]}</td><td>${T(r[1],r[2])}</td></tr>`).join('')}
      </tbody></table>
    </div>`).join('');
}

/* =========================================================================
   LEVELS — the full curriculum
   ========================================================================= */
const RANKS = [
  {en:'Intern QA', ar:'متدرّب QA', city:{en:'Nablus', ar:'نابلس'}},
  {en:'Junior QA', ar:'QA مبتدئ', city:{en:'Amman', ar:'عمّان'}},
  {en:'QA Engineer', ar:'مهندس QA', city:{en:'Cairo', ar:'القاهرة'}},
  {en:'Senior QA', ar:'QA أوّل (Senior)', city:{en:'Istanbul', ar:'إسطنبول'}},
  {en:'API Specialist', ar:'أخصائي API', city:{en:'Berlin', ar:'برلين'}},
  {en:'Automation Engineer', ar:'مهندس أتمتة', city:{en:'Tokyo', ar:'طوكيو'}},
  {en:'QA Architect', ar:'مهندس معماري QA', city:{en:'San Francisco', ar:'سان فرانسيسكو'}}
];
function currentRankIndex(){
  let r = LEVELS[STATE.current].rank;
  STATE.done.forEach(i => { if(LEVELS[i].rank > r) r = LEVELS[i].rank; });
  return r;
}

const LEVELS = [
{
  id:'intro', verb:'GET', path:'/start', rank:0,
  title:{en:'Welcome to API OPS', ar:'أهلاً فيك بـ API OPS'},
  sub:{en:'A hands-on course in game form', ar:'كورس تفاعلي عملي بشكل لعبة'},
  render: () => `
  <p class="stage-sub">${T('You\'re about to learn API testing from zero to "I can test a real API on my own machine." Every lab in this course sends <strong>real HTTP requests</strong> from your browser to real public APIs. If an API cannot be reached, a built-in copy answers instead and tells you so.',
  'رح تتعلم API Testing من الصفر لحتى توصل تقدر تختبر API حقيقي عالجهاز يلي قدامك. كل مختبر (lab) بهاد الكورس بيبعت <strong>طلبات HTTP حقيقية</strong> من المتصفح تبعك لـ APIs عامة وحقيقية. وإذا ما قدرنا نوصل للـ API، بترد عليك نسخة مدمجة وبتحكيلك إنها نسخة.')}</p>
  <div class="card" style="border-color:rgba(245,166,35,.35); background:linear-gradient(135deg, var(--bg-panel), rgba(245,166,35,.05));">
    <p style="margin:0;"><strong style="color:var(--amber);">${T('STORY','القصة')}:</strong> ${T('You have just been recruited by <strong>API OPS</strong>, an international QA agency. HQ moves you from city to city — Nablus, Amman, Cairo, Istanbul, Berlin, Tokyo, then San Francisco — and every promotion unlocks harder missions. You start today as an <strong>Intern QA</strong> in Nablus. Earn XP, collect achievements, and climb to <strong>QA Architect</strong>.',
    'لسا هلق انضميت لـ <strong>API OPS</strong>، وكالة QA عالمية. المقر الرئيسي بينقلك من مدينة لمدينة — نابلس، عمّان، القاهرة، إسطنبول، برلين، طوكيو، وبعدين سان فرانسيسكو — وكل ترقية بتفتح مهمات أصعب. بتبلّش اليوم كـ <strong>متدرّب QA</strong> بنابلس. اجمع XP، حقّق إنجازات، واطلع لرتبة <strong>مهندس معماري QA</strong>.')}</p>
  </div>
  <div class="section-block">
    <h2>${T('What you\'ll walk away with','شو رح تطلع فيه من هاد الكورس')}</h2>
    <div class="card-grid">
      <div class="mini-card" style="--accent:var(--cyan)"><span class="k">${T('Concepts','مفاهيم')}</span><h2>${T('APIs & how they talk','الـ APIs وكيف بتحكي مع بعض')}</h2><p>${T('REST vs SOAP vs GraphQL, HTTP methods, requests & responses, status codes.','REST مقابل SOAP و GraphQL، الـ HTTP methods، الـ requests والـ responses، وأكواد الحالة.')}</p></div>
      <div class="mini-card" style="--accent:var(--violet)"><span class="k">${T('Testing','الاختبار')}</span><h2>${T('What "API testing" means', 'شو يعني "API Testing"')}</h2><p>${T('Manual vs automated, functional vs performance vs security testing.','يدوي مقابل أوتوماتيكي، اختبار وظيفي مقابل أداء مقابل أمان.')}</p></div>
      <div class="mini-card" style="--accent:var(--amber)"><span class="k">${T('Tools','الأدوات')}</span><h2>Postman, Swagger, cURL, Newman</h2><p>${T('What each tool is for, and when to reach for which one.','شو دور كل أداة، وامتى تستخدم أي وحدة فيهم.')}</p></div>
      <div class="mini-card" style="--accent:var(--green)"><span class="k">${T('Hands-on','عملي')}</span><h2>${T('Write real test scripts','اكتب سكربتات اختبار حقيقية')}</h2><p>${T('A working in-browser Postman-style sandbox:','مختبر شغّال جوا المتصفح على طراز Postman:')} <code>pm.test()</code>, <code>pm.expect()</code>, ${T('live responses.','ردود حية.')}</p></div>
    </div>
  </div>
  <div class="info-note"><strong>${T('How to use this:','كيف تستخدم هاد الكورس:')}</strong> ${T('work through the stops in order — each one builds on the last. Anything in a dark terminal box is a live lab: change values and press <strong>Send ▸</strong>.','اشتغل عالمحطات بالترتيب — كل وحدة مبنية عاللي قبلها. أي صندوق داكن شكله Terminal هو مختبر حي: غيّر القيم ودوس <strong>إرسال ▸</strong>.')}</div>
  `
},
{
  id:'internet-basics', verb:'GET', path:'/learn/internet-basics', rank:0,
  title:{en:'What Happens When You Press "Login"?', ar:'شو بيصير لما تدوس "تسجيل دخول"؟'},
  sub:{en:'Internet, servers, and clients — from zero', ar:'الإنترنت، السيرفرات، والعملاء — من الصفر'},
  render: () => `
  <p class="stage-sub">${T('Before APIs, let\'s ground the basics. Every app you use is really just two computers talking over a network.','قبل ما نحكي عن الـ API، خلينا نثبّت الأساسيات. أي تطبيق بتستخدمه هو أصلاً حاسوبين عم يحكوا مع بعض عبر شبكة.')}</p>
  <div class="card-grid">
    <div class="mini-card" style="--accent:var(--cyan)"><span class="k">${T('The Internet','الإنترنت')}</span><h2>${T('A network of networks','شبكة من الشبكات')}</h2><p>${T('Millions of computers connected together, all able to send data to each other using agreed-upon rules (protocols) like HTTP.','ملايين الحواسيب متوصلة مع بعض، كل واحد فيها فيه يبعت بيانات للتاني حسب قواعد متفق عليها (بروتوكولات) متل HTTP.')}</p></div>
    <div class="mini-card" style="--accent:var(--violet)"><span class="k">${T('Client','العميل')}</span><h2>${T('The one who asks','يلي بيطلب')}</h2><p>${T('Your browser, phone app, or Postman — anything that initiates a request.','المتصفح، تطبيق الموبايل، أو Postman — أي شي بيبلّش الطلب.')}</p></div>
    <div class="mini-card" style="--accent:var(--amber)"><span class="k">${T('Server','السيرفر')}</span><h2>${T('The one who answers','يلي بيرد')}</h2><p>${T('A computer (usually always-on, in a data center) that listens for requests and responds.','حاسوب (عادةً شغّال دايماً، بمركز بيانات) عم يستنى الطلبات ويرد عليها.')}</p></div>
  </div>
  <div class="section-block">
    <h2>${T('Step by step: what happens when you press "Login"','خطوة بخطوة: شو بيصير لما تدوس "تسجيل دخول"')}</h2>
    <ol>
      <li>${T('Your app (client) collects the username and password you typed.','التطبيق (العميل) بيلمّ اسم المستخدم وكلمة السر يلي كتبتها.')}</li>
      <li>${T('It sends them over the internet as an HTTP request to the server\'s login endpoint.','بيبعتهم عبر الإنترنت كطلب HTTP لـ endpoint تسجيل الدخول بالسيرفر.')}</li>
      <li>${T('The server checks the credentials against its database.','السيرفر بيتحقق من البيانات مقابل قاعدة البيانات تبعه.')}</li>
      <li>${T('If correct, the server generates a token proving "this user is authenticated" and sends it back.','إذا صح، السيرفر بيولّد token بيثبت "هاد المستخدم مسجّل دخول" وبيرجعه.')}</li>
      <li>${T('The client stores that token and attaches it to every future request so it doesn\'t need to log in again.','العميل بيخزّن الـ token وبيرفقه مع كل طلب جاي حتى ما يحتاج يسجّل دخول من جديد.')}</li>
    </ol>
    <p>${T('That entire exchange — client asks, server answers — is exactly what an API formalizes. You\'re about to learn its rules.','هاد التبادل كله — العميل بيطلب، السيرفر بيرد — هو بالضبط يلي الـ API بيرسمّه بقواعد واضحة. رح تتعلم هاي القواعد هلق.')}</p>
  </div>
  `
},
{
  id:'what-is-api', verb:'GET', path:'/learn/what-is-api', rank:0,
  title:{en:'What is an API?', ar:'شو هو الـ API؟'},
  sub:{en:'The waiter analogy', ar:'تشبيه الجرسون'},
  render: () => `
  <p class="stage-sub">${T('<strong>API</strong> stands for <strong>Application Programming Interface</strong>. It\'s a contract that lets two pieces of software talk to each other — one asks for something, the other responds, without either needing to know how the other works internally.',
  '<strong>API</strong> اختصار لـ <strong>Application Programming Interface</strong>. هو "اتفاق" بيخلي برنامجين يحكوا مع بعض — وحد بيطلب شي، والتاني بيرد عليه، بدون ما أي وحد فيهم يعرف كيف الطرف التاني شغّال من جوا.')}</p>

  <div class="section-block">
    <h2><span class="tag">${T('Analogy','تشبيه')}</span> ${T('The restaurant waiter','الجرسون بالمطعم')}</h2>
    <div class="card">
      <p style="margin:0;">${T('You (the <strong>client</strong>) don\'t walk into the kitchen to cook your own food. You tell the waiter (the <strong>API</strong>) what you want from the menu. The waiter takes your order to the kitchen (the <strong>server</strong>), the kitchen prepares it, and the waiter brings back your plate (the <strong>response</strong>). You never see the kitchen — you just need the menu (the <strong>API documentation</strong>) and the waiter.',
      'انت (الـ <strong>Client</strong>) مش رايح عالمطبخ تطبخ حالك. انت بتقول للجرسون (الـ <strong>API</strong>) شو بدك من المنيو. الجرسون بياخد طلبك عالمطبخ (الـ <strong>Server</strong>)، المطبخ بيحضّره، والجرسون بيرجعلك الصحن (الـ <strong>Response</strong>). انت أصلاً ما بتشوف المطبخ — كل يلي محتاجه هو المنيو (توثيق الـ API) والجرسون.')}</p>
    </div>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Real world','بالواقع')}</span> ${T('APIs you already use','APIs انت أصلاً بتستخدمها')}</h2>
    <ul>
      <li>${T('Weather app on your phone → calls a weather API to get today\'s forecast.','تطبيق الطقس عالموبايل → بينادي API طقس حتى يجيب حالة الجو اليوم.')}</li>
      <li>${T('"Log in with Google" button → calls Google\'s authentication API.','زر "سجّل دخول بجوجل" → بينادي API تسجيل الدخول تبع جوجل.')}</li>
      <li>${T('Booking a ride → the app calls a maps API for the route and a payments API to charge you.','حجز مشوار → التطبيق بينادي API خرايط للمسار وAPI دفع حتى يخصم منك.')}</li>
      <li>${T('Your Magento store → its Admin/REST API is what lets external tools sync inventory and orders.','متجر Magento تبعك → الـ Admin/REST API هو يلي بيخلي أدوات خارجية تزامن المخزون والطلبات.')}</li>
    </ul>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Vocabulary','مصطلحات')}</span> ${T('Terms you\'ll see everywhere','مصطلحات رح تشوفها بكل مكان')}</h2>
    <table class="cmp"><tbody>
      <tr><td class="hl" style="width:160px;">Client</td><td>${T('The thing making the request — a browser, mobile app, Postman, or another server.','الطرف يلي عم يبعت الطلب — متصفح، تطبيق موبايل، Postman، أو سيرفر تاني.')}</td></tr>
      <tr><td class="hl">Server</td><td>${T('Where the API lives and processes the request.','المكان يلي فيه الـ API وبيعالج الطلب.')}</td></tr>
      <tr><td class="hl">Endpoint</td><td>${T('A specific URL the API exposes, e.g.','رابط محدد الـ API بيعرضه، متل')} <code>/users/5</code>.</td></tr>
      <tr><td class="hl">Request</td><td>${T('What the client sends: method + URL + headers + (optional) body.','يلي العميل بيبعته: method + URL + headers + body (اختياري).')}</td></tr>
      <tr><td class="hl">Response</td><td>${T('What the server sends back: status code + headers + body.','يلي السيرفر بيرجعه: status code + headers + body.')}</td></tr>
    </tbody></table>
  </div>
  `
},
{
  id:'api-types', verb:'GET', path:'/learn/api-types', rank:0,
  title:{en:'API Types', ar:'أنواع الـ API'},
  sub:{en:'REST vs SOAP vs GraphQL vs gRPC vs WebSocket', ar:'REST مقابل SOAP و GraphQL و gRPC و WebSocket'},
  render: () => `
  <p class="stage-sub">${T('Not all APIs work the same way. The style (or "architecture") an API uses affects how you test it.','مش كل الـ APIs شغّالة بنفس الطريقة. الطراز (Architecture) يلي الـ API مبني عليه بيأثر كيف رح تختبره.')}</p>
  <div class="section-block">
    <table class="cmp">
      <thead><tr><th>${T('Type','النوع')}</th><th>${T('Data format','صيغة البيانات')}</th><th>${T('Style','الطراز')}</th><th>${T('Best for','الأفضل له')}</th></tr></thead>
      <tbody>
        <tr><td class="hl">REST</td><td>${T('Usually JSON','عادةً JSON')}</td><td>${T('Resources over HTTP verbs (GET/POST/PUT/DELETE)','موارد فوق HTTP verbs (GET/POST/PUT/DELETE)')}</td><td>${T('Most modern web & mobile APIs — the main focus of this course','أغلب APIs الويب والموبايل الحديثة — هاد التركيز الأساسي بالكورس')}</td></tr>
        <tr><td class="hl">SOAP</td><td>${T('XML only','XML بس')}</td><td>${T('Strict, contract-based (WSDL), heavier envelopes','صارم ومبني على عقد (WSDL)، رسائل أثقل')}</td><td>${T('Legacy enterprise systems, banking, telecom','أنظمة قديمة بالشركات، بنوك، اتصالات')}</td></tr>
        <tr><td class="hl">GraphQL</td><td>JSON</td><td>${T('Single endpoint, client asks for exactly the fields it needs','endpoint واحد، العميل بيطلب بالضبط الحقول يلي محتاجها')}</td><td>${T('Complex apps that need flexible, efficient data fetching','تطبيقات معقدة محتاجة جلب بيانات مرن وفعّال')}</td></tr>
        <tr><td class="hl">gRPC</td><td>Protocol Buffers (binary)</td><td>${T('Contract-first, very fast, built for service-to-service calls','مبني على عقد أول شي، سريع كتير، لخدمات بتحكي مع بعض')}</td><td>${T('Internal microservices, low-latency systems','خدمات داخلية مصغّرة، أنظمة محتاجة استجابة فورية')}</td></tr>
        <tr><td class="hl">WebSocket</td><td>${T('Any','أي صيغة')}</td><td>${T('Persistent two-way connection, not request/response','اتصال دائم بالاتجاهين، مش request/response عادي')}</td><td>${T('Real-time chat, live prices, notifications','شات فوري، أسعار حية، إشعارات')}</td></tr>
      </tbody>
    </table>
  </div>
  <div class="info-note"><strong>${T('Why this matters for testing:','ليش هاد مهم بالاختبار:')}</strong> ${T('a REST API is tested request-by-request with tools like Postman. A SOAP API needs an XML envelope and often a WSDL-aware tool like SoapUI. GraphQL is usually tested with a single POST endpoint and a query string. This course focuses on REST since it\'s what you\'ll meet ~90% of the time, but the testing mindset transfers.',
  'الـ REST API بتختبره طلب-طلب بأدوات متل Postman. الـ SOAP محتاج XML envelope وغالباً أداة بتفهم WSDL متل SoapUI. الـ GraphQL عادةً بتختبره بـ endpoint واحد POST مع query string. هاد الكورس مركّز على REST لأنه يلي رح تشوفه ~90% من الوقت، بس طريقة التفكير بالاختبار بتنطبق على الباقي.')}</div>

  <div class="section-block">
    <h2>${T('Quick check','فحص سريع')}</h2>
    ${quizWidget([
      {correct:2, en:{q:'Which API style typically lets the client request exactly the fields it needs, no more, no less?', opts:['REST','SOAP','GraphQL','WebSocket'], why:"A GraphQL query lists the fields it wants, and the answer contains only those."}, ar:{q:'أي نوع API بيخلي العميل يطلب بالضبط الحقول يلي محتاجها، لا أكتر ولا أقل؟', opts:['REST','SOAP','GraphQL','WebSocket'], why:"استعلام GraphQL بيكتب الحقول اللي بده ياها، والرد بيرجع فيها بس."}},
      {correct:1, en:{q:'Which style exclusively uses XML and a formal contract (WSDL)?', opts:['REST','SOAP','gRPC','GraphQL'], why:"SOAP messages are always XML, and the WSDL file describes every operation."}, ar:{q:'أي طراز بيستخدم XML بس ومعه عقد رسمي (WSDL)؟', opts:['REST','SOAP','gRPC','GraphQL'], why:"رسائل SOAP دايماً XML، وملف الـ WSDL بيوصف كل عملية."}},
      {correct:1, en:{q:'Which one is not really "request/response" at all, but a persistent open connection?', opts:['REST','WebSocket','SOAP','GraphQL'], why:"After the first handshake, both sides can send messages at any time."}, ar:{q:'أي وحدة مش "request/response" أصلاً، وإنما اتصال مفتوح دائم؟', opts:['REST','WebSocket','SOAP','GraphQL'], why:"بعد أول اتصال، الطرفين بيقدروا يبعثوا رسائل بأي وقت."}}
    ])}
  </div>
  `
},
{
  id:'data-formats', verb:'GET', path:'/learn/data-formats', rank:0,
  title:{en:'Data Formats: JSON vs XML vs YAML', ar:'صيغ البيانات: JSON و XML و YAML'},
  sub:{en:'The same data, three different shapes', ar:'نفس البيانات، بثلاث أشكال مختلفة'},
  render: () => `
  <p class="stage-sub">${T('APIs need to send structured data. Here are the three formats you\'ll run into, all describing the exact same thing.','الـ APIs محتاجة تبعت بيانات منظّمة. هاي الثلاث صيغ يلي رح تصادفهم، وكلهم عم يوصفوا نفس الشي بالضبط.')}</p>
  <div class="card-grid">
    <div class="mini-card" style="--accent:var(--cyan)"><span class="k">JSON</span><h2>${T('The REST default','الافتراضي مع REST')}</h2>
      <div class="code-block" dir="ltr" style="margin-top:8px;">{
  "name": "Badawi",
  "role": "QA Engineer",
  "active": true
}</div></div>
    <div class="mini-card" style="--accent:var(--violet)"><span class="k">XML</span><h2>${T('The SOAP default','الافتراضي مع SOAP')}</h2>
      <div class="code-block" dir="ltr" style="margin-top:8px;">&lt;user&gt;
  &lt;name&gt;Badawi&lt;/name&gt;
  &lt;role&gt;QA Engineer&lt;/role&gt;
  &lt;active&gt;true&lt;/active&gt;
&lt;/user&gt;</div></div>
    <div class="mini-card" style="--accent:var(--amber)"><span class="k">YAML</span><h2>${T('Common for config & OpenAPI specs','شائع بملفات الإعداد وOpenAPI')}</h2>
      <div class="code-block" dir="ltr" style="margin-top:8px;">name: Badawi
role: QA Engineer
active: true</div></div>
  </div>
  <div class="info-note"><strong>${T('As a tester:','كـ تستر:')}</strong> ${T('you\'ll read/write JSON constantly (Postman bodies, response validation), see XML mostly with SOAP or legacy systems, and see YAML mostly in OpenAPI specs and CI config files.','رح تقرا/تكتب JSON بشكل دائم (محتوى Postman، فحص الـ Response)، وتشوف XML أساساً مع SOAP أو أنظمة قديمة، وتشوف YAML أساساً بملفات OpenAPI وإعدادات الـ CI.')}</div>
  `
},
{
  id:'anatomy', verb:'GET', path:'/learn/anatomy', rank:1,
  title:{en:'Anatomy of a Request & Response', ar:'تشريح الـ Request والـ Response'},
  sub:{en:'Method, URL, headers, body — then status, headers, body back', ar:'Method، URL، Headers، Body — ورجوع Status و Headers و Body'},
  render: () => `
  <p class="stage-sub">${T('Every HTTP call has the same shape. Learn these five pieces and you can read <em>any</em> API call.','كل نداء HTTP إله نفس الشكل. تعلّم هاي الخمس قطع وبتقدر تقرا <em>أي</em> نداء API.')}</p>
  <div class="card-grid">
    <div class="mini-card" style="--accent:var(--cyan)"><span class="k">Method</span><h2>${T('The verb','الفعل')}</h2><p>${T('GET, POST, PUT, PATCH, DELETE — what you want to do.','GET, POST, PUT, PATCH, DELETE — شو بدك تعمل.')}</p></div>
    <div class="mini-card" style="--accent:var(--violet)"><span class="k">URL</span><h2>${T('The address','العنوان')}</h2><p>${T('e.g.','متل')} <code>https://api.site.com/users/5</code> — ${T('which resource.','أي مورد.')}</p></div>
    <div class="mini-card" style="--accent:var(--amber)"><span class="k">Headers</span><h2>${T('Metadata','بيانات وصفية')}</h2><p>${T('e.g.','متل')} <code>Content-Type</code>, <code>Authorization</code> — ${T('info about the request.','معلومات عن الطلب.')}</p></div>
    <div class="mini-card" style="--accent:var(--green)"><span class="k">Body</span><h2>${T('The payload','المحتوى')}</h2><p>${T('Data you\'re sending — mainly used with POST/PUT/PATCH.','البيانات يلي عم تبعتها — بيُستخدم أساساً مع POST/PUT/PATCH.')}</p></div>
  </div>

  <div class="section-block">
    <h2>${T('Try it — live request','جرّبها — طلب حي')}</h2>
    <p>${T('This box calls','هاد الصندوق بينادي')} <code>jsonplaceholder.typicode.com</code>${T(', a free public sandbox API made for testing/practice. Press <strong>Send ▸</strong> and read the real response below it.',
    '، وهو API عام ومجاني مصمم للتجربة والممارسة. دوس <strong>إرسال ▸</strong> واقرا الـ Response الحقيقي تحته.')}</p>
    ${consoleWidget({label:T('lab-01 · your first live request','مختبر-01 · أول طلب حي إلك'), method:'GET', url:'https://jsonplaceholder.typicode.com/posts/1'})}
  </div>

  <div class="section-block">
    <h2>${T('Reading the response back','كيف تقرا الـ Response')}</h2>
    <ul>
      <li><strong>${T('Status code','كود الحالة')}</strong> — ${T('a 3-digit number telling you what happened (200 = OK, 404 = not found...). Full breakdown in the next stop.','رقم من 3 خانات بيقلك شو صار (200 = تمام، 404 = مش موجود...). تفصيل كامل بالمحطة الجاية.')}</li>
      <li><strong>Headers</strong> — ${T('metadata about the response, like','بيانات وصفية عن الـ Response، متل')} <code>Content-Type: application/json</code>.</li>
      <li><strong>Body</strong> — ${T('the actual data, usually JSON: keys and values like','البيانات الفعلية، عادةً JSON: مفاتيح وقيم متل')} <code>{"id": 1, "title": "..."}</code>.</li>
    </ul>
  </div>
  `
},
{
  id:'http-methods', verb:'GET', path:'/learn/http-methods', rank:1,
  title:{en:'HTTP Methods', ar:'HTTP Methods'},
  sub:{en:'GET · POST · PUT · PATCH · DELETE — with live examples', ar:'GET · POST · PUT · PATCH · DELETE — بأمثلة حية'},
  render: () => `
  <p class="stage-sub">${T('Methods (a.k.a. "verbs") tell the server what action you want. Try each one live below against the same practice API.','الـ Methods (أو "الأفعال") بتقول للسيرفر شو الحركة يلي بدك ياها. جرّب كل وحدة تحت حياً على نفس الـ API التدريبي.')}</p>

  <div class="section-block">
    <div class="card-grid">
      <div class="mini-card" style="--accent:var(--green)"><span class="k"><span class="pill get">GET</span></span><h2>${T('Read data','قراءة البيانات')}</h2><p>${T('Fetch a resource. No body. Safe — never changes anything.','بتجيب مورد. بدون body. آمن — أبداً ما بيغيّر شي.')}</p></div>
      <div class="mini-card" style="--accent:var(--violet)"><span class="k"><span class="pill post">POST</span></span><h2>${T('Create data','إنشاء بيانات')}</h2><p>${T('Send a body to create a new resource. Usually returns 201.','بتبعت body حتى تنشئ مورد جديد. عادةً بيرجّع 201.')}</p></div>
      <div class="mini-card" style="--accent:var(--amber)"><span class="k"><span class="pill put">PUT</span></span><h2>${T('Replace data','استبدال البيانات')}</h2><p>${T('Send a full body to fully replace an existing resource.','بتبعت body كامل حتى تستبدل مورد موجود بالكامل.')}</p></div>
      <div class="mini-card" style="--accent:var(--blue)"><span class="k"><span class="pill patch">PATCH</span></span><h2>${T('Update data','تحديث جزئي')}</h2><p>${T('Send a partial body to update just some fields.','بتبعت جزء بس من الـ body حتى تحدّث بعض الحقول.')}</p></div>
      <div class="mini-card" style="--accent:var(--coral)"><span class="k"><span class="pill delete">DELETE</span></span><h2>${T('Remove data','حذف البيانات')}</h2><p>${T('Delete a resource. Usually returns 200 or 204, no body.','بتحذف مورد. عادةً بيرجّع 200 أو 204، بدون body.')}</p></div>
      <div class="mini-card" style="--accent:var(--blue)"><span class="k"><span class="pill get">HEAD</span></span><h2>${T('Like GET, no body back','متل GET، بدون body راجع')}</h2><p>${T('Fetches only the headers — useful to check if a resource exists or its size without downloading it.','بيجيب الـ headers بس — مفيد لتتأكد إذا مورد موجود أو حجمه بدون ما تحمّله كامل.')}</p></div>
      <div class="mini-card" style="--accent:var(--green)"><span class="k"><span class="pill get">OPTIONS</span></span><h2>${T('What\'s allowed here?','شو المسموح هون؟')}</h2><p>${T('Asks the server which methods/headers are allowed on an endpoint — this is also what browsers send automatically as a CORS "preflight" check.','بيسأل السيرفر أي methods/headers مسموحة عالـ endpoint — وهاد كمان يلي المتصفح بيبعته أوتوماتيكياً كفحص CORS "preflight".')}</p></div>
    </div>
  </div>

  <div class="section-block">
    <h2>${T('Try it — GET a list','جرّبها — GET لقايمة')}</h2>
    ${consoleWidget({label:T('lab-02 · GET','مختبر-02 · GET'), method:'GET', url:'https://jsonplaceholder.typicode.com/users/1/posts'})}
  </div>

  <div class="section-block">
    <h2>${T('Try it — POST to create','جرّبها — POST للإنشاء')}</h2>
    ${consoleWidget({label:T('lab-03 · POST','مختبر-03 · POST'), method:'POST', url:'https://jsonplaceholder.typicode.com/posts', body:'{\n  "title": "Testing from Nablus",\n  "body": "My first API OPS request",\n  "userId": 1\n}'})}
  </div>

  <div class="section-block">
    <h2>${T('Try it — PUT / PATCH / DELETE','جرّبها — PUT / PATCH / DELETE')}</h2>
    <p>${T('Change the method dropdown in the console below and hit Send — the same endpoint accepts all three.','غيّر الـ method من القايمة تحت ودوس إرسال — نفس الـ endpoint بيقبل الثلاثة.')}</p>
    ${consoleWidget({label:T('lab-04 · PUT / PATCH / DELETE','مختبر-04 · PUT / PATCH / DELETE'), method:'PATCH', url:'https://jsonplaceholder.typicode.com/posts/1', body:'{\n  "title": "Updated title"\n}'})}
  </div>

  <div class="warn-note"><strong>${T('Note on this practice API:','ملاحظة عن الـ API التدريبي:')}</strong> ${T('jsonplaceholder is a fake sandbox — POST/PUT/PATCH/DELETE are accepted and return realistic responses, but nothing is actually saved on their server. That\'s exactly what makes it safe to practice on.',
  'jsonplaceholder هو Sandbox مزيّف — بيقبل POST/PUT/PATCH/DELETE وبيرجّع Responses واقعية، بس مافي ولا شي بينحفظ فعلياً عالسيرفر تبعه. هاد بالضبط يلي بيخليه آمن للتدريب.')}</div>
  `
},
{
  id:'headers', verb:'GET', path:'/learn/headers', rank:1,
  title:{en:'HTTP Headers Deep-Dive', ar:'الترويسات (Headers) بالتفصيل'},
  sub:{en:'Authorization, Content-Type, Accept, Cookies, Cache, CORS', ar:'Authorization و Content-Type و Accept و Cookies و Cache و CORS'},
  render: () => `
  <p class="stage-sub">${T('Headers carry metadata about the request or response — not the actual data, but info describing it. You\'ll read and set these constantly.','الـ Headers بتحمل بيانات وصفية عن الطلب أو الـ Response — مش البيانات نفسها، بس معلومات عنها. رح تقرا وتحدد هاي بشكل دائم.')}</p>
  <table class="cmp">
    <thead><tr><th>${T('Header','الترويسة')}</th><th>${T('Purpose','الغرض')}</th><th>${T('Example','مثال')}</th></tr></thead>
    <tbody>
      <tr><td class="hl">Authorization</td><td>${T('Proves who you are','بيثبت مين انت')}</td><td dir="ltr"><code>Bearer eyJhbGciOi...</code></td></tr>
      <tr><td class="hl">Content-Type</td><td>${T('Tells the server what format the body is in','بيقول للسيرفر شو صيغة الـ body')}</td><td dir="ltr"><code>application/json</code></td></tr>
      <tr><td class="hl">Accept</td><td>${T('Tells the server what format you want back','بيقول للسيرفر شو الصيغة يلي بدك ياها بالرد')}</td><td dir="ltr"><code>application/json</code></td></tr>
      <tr><td class="hl">Cookie / Set-Cookie</td><td>${T('Small pieces of state stored by the browser, sent back on every request','قطع صغيرة من الحالة مخزّنة بالمتصفح، بترجع مع كل طلب')}</td><td dir="ltr"><code>session_id=abc123</code></td></tr>
      <tr><td class="hl">Cache-Control</td><td>${T('How long a response can be reused without asking the server again','قديش فيك تعيد استخدام الـ Response بدون ما تسأل السيرفر من جديد')}</td><td dir="ltr"><code>max-age=3600</code></td></tr>
      <tr><td class="hl">Access-Control-Allow-Origin</td><td>${T('Part of CORS — which websites are allowed to call this API from a browser','جزء من CORS — أي مواقع مسموحلها تنادي هاد الـ API من متصفح')}</td><td dir="ltr"><code>*</code></td></tr>
    </tbody>
  </table>

  <div class="section-block">
    <h2>${T('What is CORS, really?','شو هو CORS فعلياً؟')}</h2>
    <p>${T('CORS (Cross-Origin Resource Sharing) is a browser security rule: a web page on site-a.com can\'t call an API on site-b.com from JavaScript unless site-b.com explicitly allows it via headers. This is exactly why some live labs in this course might fail with a network error if the target API doesn\'t allow browser calls — it\'s not a bug, it\'s the API protecting itself. Tools like Postman aren\'t browsers, so CORS doesn\'t apply to them — one more reason API testers rely on Postman/cURL rather than just a browser.',
    'CORS (مشاركة الموارد عبر الأصول) هو قاعدة أمان بالمتصفح: صفحة ويب على site-a.com ما فيها تنادي API على site-b.com من JavaScript إلا إذا site-b.com سمح بهيك صراحةً عبر الـ headers. هاد بالضبط سبب إنه بعض المختبرات الحية بهاد الكورس ممكن تفشل بخطأ شبكة إذا الـ API المستهدف ما بيسمح بنداءات من متصفح — مش خطأ (bug)، هاد الـ API عم يحمي حاله. أدوات متل Postman مش متصفح، فـ CORS ما بينطبق عليها — سبب إضافي ليش مختبري الـ API بيعتمدوا على Postman/cURL مش بس المتصفح.')}</p>
  </div>

  <div class="section-block">
    <h2>${T('Try it — inspect headers live','جرّبها — افحص الـ headers حياً')}</h2>
    <p>${T('This calls Postman\'s own echo service, built specifically to test requests — it reflects back exactly what you sent, including headers.','هاد بينادي خدمة الـ echo تبع Postman نفسه، مبنية خصيصاً لتجربة الطلبات — بترجعلك بالضبط يلي بعتّه، بما فيه الـ headers.')}</p>
    ${consoleWidget({label:T('lab-04b · header inspection','مختبر-04ب · فحص الترويسات'), method:'GET', url:'https://postman-echo.com/headers', headers:'X-API-OPS-Test: hello-from-nablus'})}
  </div>
  `
},
{
  id:'status-codes', verb:'GET', path:'/learn/status-codes', rank:1,
  title:{en:'HTTP Status Codes', ar:'أكواد الحالة (Status Codes)'},
  sub:{en:'Reading the 3-digit truth', ar:'كيف تقرا الرقم المكوّن من 3 خانات'},
  render: () => `
  <p class="stage-sub">${T('The status code is the single fastest way to know if a request succeeded, and if not, whose fault it was — yours (4xx) or the server\'s (5xx).',
  'كود الحالة هو أسرع طريقة تعرف فيها إذا الطلب نجح، وإذا لأ مين الغلطان — انت (4xx) ولا السيرفر (5xx).')}</p>
  <div class="section-block">
    <h2>${T('Reference table','جدول مرجعي')}</h2>
    ${renderStatusTable()}
  </div>
  <div class="section-block">
    <h2>${T('Match the code to its meaning','طابق الكود مع معناه')}</h2>
    <div id="matchGameHost">${renderMatchGame()}</div>
  </div>
  `
},
{
  id:'what-is-testing', verb:'GET', path:'/learn/what-is-testing', rank:2,
  title:{en:'What is API Testing?', ar:'شو هو الـ API Testing؟'},
  sub:{en:'And why bother, if the UI "looks fine"?', ar:'وليش نتعب فيه إذا الواجهة "شكلها تمام"؟'},
  render: () => `
  <p class="stage-sub">${T('<strong>API testing</strong> means verifying an API directly — its logic, data, status codes, performance and security — <em>without going through a UI</em>. You send requests straight to the endpoints and check what comes back.',
  '<strong>API Testing</strong> يعني إنك تفحص الـ API مباشرة — المنطق تبعه، البيانات، أكواد الحالة، الأداء، والأمان — <em>بدون ما تعدّي عبر الواجهة (UI)</em>. بترسل طلبات مباشرة للـ endpoints وبتتأكد شو رجع.')}</p>

  <div class="section-block">
    <h2>${T('Why test the API instead of (or in addition to) the UI?','ليش تختبر الـ API بدل (أو بالإضافة لـ) الواجهة؟')}</h2>
    <ul>
      <li><strong>${T('Faster','أسرع')}</strong> — ${T('no browser rendering, no clicking through screens.','بدون رندر متصفح، بدون ما تدوس عالشاشات وحدة-وحدة.')}</li>
      <li><strong>${T('More stable','أثبت')}</strong> — ${T('UI layout changes don\'t break your tests.','تغييرات شكل الواجهة ما بتكسر اختباراتك.')}</li>
      <li><strong>${T('Catches bugs earlier','بتلاقي الأخطاء أبكر')}</strong> — ${T('the API is usually built before the UI, so you can test it first.','الـ API عادةً بينبنى قبل الواجهة، فبتقدر تختبره الأول.')}</li>
      <li><strong>${T('Tests the real logic','بتختبر المنطق الحقيقي')}</strong> — ${T('the UI might hide a bug (e.g. wrong data quietly formatted to "look" right).','الواجهة ممكن تخبي خطأ (متل بيانات غلط بس متنسّقة "شكلها" صح).')}</li>
      <li><strong>${T('Security & edge cases','الأمان والحالات الحدّية')}</strong> — ${T('easy to send malformed data, missing auth, huge payloads — things hard to trigger by clicking.','سهل تبعت بيانات غلط، تسجيل دخول ناقص، أو محتوى ضخم — أشياء صعب تسببها بالدوس بس.')}</li>
    </ul>
  </div>

  <div class="section-block">
    <h2>${T('Types of API testing','أنواع اختبار الـ API')}</h2>
    <div class="card-grid">
      <div class="mini-card" style="--accent:var(--cyan)"><span class="k">Functional</span><h2>${T('Does it do what it should?','هل بيعمل يلي المفروض؟')}</h2><p>${T('Correct status codes, correct data, correct behavior for valid & invalid input.','أكواد حالة صح، بيانات صح، سلوك صح مع مدخلات صحيحة وغلط.')}</p></div>
      <div class="mini-card" style="--accent:var(--violet)"><span class="k">Integration</span><h2>${T('Do systems work together?','هل الأنظمة عم تشتغل مع بعض؟')}</h2><p>${T('Verifying the API correctly talks to databases, other services, third parties.','التأكد إن الـ API عم يحكي صح مع قواعد البيانات، خدمات تانية، أطراف خارجية.')}</p></div>
      <div class="mini-card" style="--accent:var(--amber)"><span class="k">Contract</span><h2>${T('Does it match the spec?','هل متطابق مع التوثيق؟')}</h2><p>${T('Response shape matches the documented schema (e.g. OpenAPI/Swagger contract).','شكل الـ Response مطابق للمخطط الموثّق (متل عقد OpenAPI/Swagger).')}</p></div>
      <div class="mini-card" style="--accent:var(--green)"><span class="k">Load / Performance</span><h2>${T('Does it hold up?','هل بيصمد؟')}</h2><p>${T('Response times and stability under many concurrent requests (tools: k6, JMeter).','أوقات الاستجابة والثبات تحت ضغط طلبات كتيرة بنفس الوقت (أدوات: k6, JMeter).')}</p></div>
      <div class="mini-card" style="--accent:var(--coral)"><span class="k">Security</span><h2>${T('Can it be abused?','ممكن يُستغَل؟')}</h2><p>${T('Auth bypass, injection, rate limiting, exposed sensitive data.','تجاوز تسجيل الدخول، حقن (Injection)، حد الطلبات، بيانات حساسة مكشوفة.')}</p></div>
      <div class="mini-card" style="--accent:var(--blue)"><span class="k">Regression</span><h2>${T('Did we break something?','هل كسرنا شي؟')}</h2><p>${T('Re-running past tests after changes to catch new breakage.','إعادة تشغيل اختبارات قديمة بعد أي تعديل حتى تمسك أي كسر جديد.')}</p></div>
    </div>
  </div>

  <div class="section-block">
    <h2>${T('Manual vs Automated','يدوي مقابل أوتوماتيكي')}</h2>
    <table class="cmp">
      <thead><tr><td></td><th>${T('Manual (exploratory)','يدوي (استكشافي)')}</th><th>${T('Automated (scripted)','أوتوماتيكي (سكربتات)')}</th></tr></thead>
      <tbody>
        <tr><td class="hl">${T('Tool','الأداة')}</td><td>${T('Postman UI, clicking Send','واجهة Postman، دوس إرسال')}</td><td>${T('Postman scripts + Collection Runner, or Newman/CI','سكربتات Postman + Collection Runner، أو Newman/CI')}</td></tr>
        <tr><td class="hl">${T('Speed to write','سرعة الكتابة')}</td><td>${T('Fast for one-off checks','سريع لفحص لمرة وحدة')}</td><td>${T('Slower to write, instant to re-run','أبطأ بالكتابة، فوري بإعادة التشغيل')}</td></tr>
        <tr><td class="hl">${T('Best for','الأفضل له')}</td><td>${T('Investigating a bug, first-time exploring a new API','التحقيق بخطأ، أو استكشاف API جديد لأول مرة')}</td><td>${T('Regression, CI/CD pipelines, repeated checks','اختبار الرجوع، خطوط CI/CD، فحوصات متكررة')}</td></tr>
      </tbody>
    </table>
  </div>
  `
},
{
  id:'authentication', verb:'POST', path:'/learn/authentication', rank:2,
  title:{en:'Authentication', ar:'المصادقة (Authentication)'},
  sub:{en:'Basic · Bearer/JWT · OAuth 2.0 · API Key · Sessions', ar:'Basic · Bearer/JWT · OAuth 2.0 · API Key · جلسات (Sessions)'},
  render: () => `
  <p class="stage-sub">${T('Most real APIs need to know who is calling them. Here are the schemes you\'ll meet, then two live labs using real JWT auth.','معظم الـ APIs الحقيقية لازم تعرف مين عم يناديها. هاي الأنظمة يلي رح تصادفها، وبعدين مختبرين حيين بمصادقة JWT حقيقية.')}</p>
  <table class="cmp">
    <thead><tr><th>${T('Scheme','النظام')}</th><th>${T('How it works','كيف بيشتغل')}</th></tr></thead>
    <tbody>
      <tr><td class="hl">Basic Auth</td><td>${T('Username:password encoded in Base64, sent in the Authorization header on every request.','اسم المستخدم:كلمة السر مشفّرين Base64، ومبعوتين بـ Authorization header مع كل طلب.')}</td></tr>
      <tr><td class="hl">Bearer Token / JWT</td><td>${T('You log in once, get a signed token back, then attach "Authorization: Bearer &lt;token&gt;" to every request after.','بتسجّل دخول مرة وحدة، بتاخد token موقّع، وبترفقه "Authorization: Bearer &lt;token&gt;" مع كل طلب بعدين.')}</td></tr>
      <tr><td class="hl">API Key</td><td>${T('A fixed secret string identifying an app/project, sent as a header or query param — common for public APIs.','سلسلة سرية ثابتة بتعرّف تطبيق/مشروع، بتنبعت كـ header أو query param — شائعة بالـ APIs العامة.')}</td></tr>
      <tr><td class="hl">OAuth 2.0</td><td>${T('A delegation protocol — "log in with Google" flows. An auth server issues short-lived access tokens after the user approves.','بروتوكول تفويض — تدفقات "سجّل دخول بجوجل". سيرفر مصادقة بيصدر tokens قصيرة العمر بعد ما المستخدم يوافق.')}</td></tr>
      <tr><td class="hl">Session Auth</td><td>${T('The server keeps track of your login in memory/DB and gives your browser a cookie referencing it.','السيرفر بيحتفظ بتسجيل دخولك بالذاكرة/قاعدة البيانات وبيعطي متصفحك cookie بيشير إله.')}</td></tr>
      <tr><td class="hl">Refresh Tokens</td><td>${T('A longer-lived token used to get a brand-new access token once the short-lived one expires, without logging in again.','token أطول عمراً بيُستخدم لتحصل على access token جديد لما القديم ينتهي، بدون ما تسجل دخول من جديد.')}</td></tr>
    </tbody>
  </table>

  <div class="section-block">
    <h2>${T('Live lab — real JWT login flow','مختبر حي — تدفق تسجيل دخول JWT حقيقي')}</h2>
    <p>${T('This uses a real public test API. Send the login below, then run its Tests tab to save the token — then use it in the second request via the Headers tab.','هاد بيستخدم API عام حقيقي للتجربة. ابعت تسجيل الدخول تحت، بعدين شغّل تبويب Tests حتى يتحفظ الـ token — واستخدمه بالطلب التاني عبر تبويب Headers.')}</p>
    <p><strong>${T('Lab A — log in and get a token','مختبر A — سجّل دخول واحصل على token')}</strong></p>
    ${consoleWidget({label:T('lab-09 · POST /auth/login','مختبر-09 · POST /auth/login'), method:'POST', url:'https://dummyjson.com/auth/login', body:'{\n  "username": "emilys",\n  "password": "emilyspass",\n  "expiresInMins": 30\n}', testScript:`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});
pm.test("Response has an accessToken", function () {
    const body = pm.response.json();
    pm.expect(body).to.have.property("accessToken");
    pm.environment.set("authToken", body.accessToken);
});`})}
    <p><strong>${T('Lab B — use the token to access a protected endpoint','مختبر B — استخدم الـ token لتوصل لـ endpoint محمي')}</strong></p>
    ${consoleWidget({label:T('lab-10 · GET /auth/me (protected)','مختبر-10 · GET /auth/me (محمي)'), method:'GET', url:'https://dummyjson.com/auth/me', headers:'Authorization: Bearer {{authToken}}', testScript:`pm.test("Status code is 200 (token accepted)", function () {
    pm.expect(pm.response.code).to.equal(200);
});`})}
    <p><strong>${T('Lab C — Basic Auth example','مختبر C — مثال Basic Auth')}</strong></p>
    <p>${T('This public echo endpoint expects Basic auth for user "postman" / password "password" — the header below is already the correct Base64-encoded value.','هاد الـ endpoint العام بيتوقع Basic auth للمستخدم "postman" وكلمة السر "password" — الـ header تحت هو أصلاً القيمة الصح مشفّرة Base64.')}</p>
    ${consoleWidget({label:T('lab-11 · Basic Auth','مختبر-11 · Basic Auth'), method:'GET', url:'https://postman-echo.com/basic-auth', headers:'Authorization: Basic cG9zdG1hbjpwYXNzd29yZA==', testScript:`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});`})}
  </div>
  `
},
{
  id:'request-body-types', verb:'POST', path:'/learn/body-types', rank:2,
  title:{en:'Request Body Types', ar:'أنواع محتوى الطلب (Body)'},
  sub:{en:'Raw JSON · form-data · x-www-form-urlencoded · multipart/file upload', ar:'JSON خام · form-data · x-www-form-urlencoded · multipart/رفع ملفات'},
  render: () => `
  <p class="stage-sub">${T('The body carries the data you\'re sending — but it can be packaged in several ways, and the Content-Type header must match.','الـ body بيحمل البيانات يلي عم تبعتها — بس فيه أكتر من طريقة يتغلّف فيها، ولازم Content-Type header يطابق الطريقة.')}</p>
  <table class="cmp">
    <thead><tr><th>Content-Type</th><th>${T('Used for','بيُستخدم لـ')}</th><th>${T('Looks like','شكله')}</th></tr></thead>
    <tbody>
      <tr><td class="hl" dir="ltr">application/json</td><td>${T('The default for modern REST APIs','الافتراضي بمعظم REST APIs الحديثة')}</td><td dir="ltr"><code>{"name":"Badawi"}</code></td></tr>
      <tr><td class="hl" dir="ltr">application/x-www-form-urlencoded</td><td>${T('Classic HTML form submissions','إرسال نماذج HTML الكلاسيكية')}</td><td dir="ltr"><code>name=Badawi&role=QA</code></td></tr>
      <tr><td class="hl" dir="ltr">multipart/form-data</td><td>${T('File uploads mixed with regular fields','رفع ملفات ممزوج مع حقول عادية')}</td><td>${T('binary file chunks + fields, boundary-separated','قطع ملف ثنائية + حقول، مفصولة بـ boundary')}</td></tr>
      <tr><td class="hl">binary</td><td>${T('Sending a raw file as the entire body (e.g. image upload)','إرسال ملف خام كامل كـ body (متل رفع صورة)')}</td><td>${T('raw bytes, no wrapping','بايتات خام، بدون تغليف')}</td></tr>
    </tbody>
  </table>
  <div class="info-note"><strong>${T('In Postman:','بـ Postman:')}</strong> ${T('the Body tab has radio buttons for exactly these — "raw" (pick JSON), "x-www-form-urlencoded", "form-data" (lets you attach real files), and "binary". Picking the right one automatically sets the Content-Type header for you.',
  'تبويب Body فيه أزرار اختيار بالضبط لهاي الأنواع — "raw" (اختار JSON)، "x-www-form-urlencoded"، "form-data" (بيخليك ترفق ملفات حقيقية)، و"binary". اختيار النوع الصح بيحدد Content-Type أوتوماتيكياً إلك.')}</div>

  <div class="section-block">
    <h2>${T('Try it — form-urlencoded body','جرّبها — body نوع form-urlencoded')}</h2>
    <p>${T('This sends the raw text below with a urlencoded Content-Type header, exactly like a login form would. Change the Headers tab if you want to experiment further.','هاد بيبعت النص تحت مع Content-Type header نوع urlencoded، بالضبط متل ما بيعمل نموذج تسجيل دخول. غيّر تبويب Headers إذا بدك تجرب أكتر.')}</p>
    ${consoleWidget({label:T('lab-12 · form-urlencoded','مختبر-12 · form-urlencoded'), method:'POST', url:'https://postman-echo.com/post', headers:'Content-Type: application/x-www-form-urlencoded', body:'name=Badawi&role=QA+Engineer'})}
  </div>
  `
},
{
  id:'response-validation', verb:'GET', path:'/learn/response-validation', rank:2,
  title:{en:'Validating Responses', ar:'فحص محتوى الـ Response'},
  sub:{en:'Nested JSON, arrays, pagination, filtering, sorting, searching', ar:'JSON متداخل، مصفوفات، ترقيم صفحات، فلترة، فرز، بحث'},
  render: () => `
  <p class="stage-sub">${T('Real responses are rarely one flat object — you\'ll validate nested fields, arrays, and list-style endpoints with pagination.','الـ Responses الحقيقية نادراً ما تكون object مسطّح بسيط — رح تفحص حقول متداخلة، مصفوفات، و endpoints نوع قوائم فيها ترقيم صفحات.')}</p>

  <div class="section-block">
    <h2>${T('Try it — pagination','جرّبها — ترقيم الصفحات (Pagination)')}</h2>
    <p>${T('limit/skip control how many items come back and from where — very common in list endpoints.','limit/skip بيتحكموا قديش عنصر بيرجع ومن وين — شائع كتير بـ endpoints القوائم.')}</p>
    ${consoleWidget({label:T('lab-13 · GET /products (paginated)','مختبر-13 · GET /products (بصفحات)'), method:'GET', url:'https://dummyjson.com/products?limit=5&skip=10', testScript:`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});
pm.test("Response has a products array", function () {
    const body = pm.response.json();
    pm.expect(body).to.have.property("products");
    pm.expect(Array.isArray(body.products)).to.equal(true);
});
pm.test("Returned exactly 5 items (matches limit)", function () {
    const body = pm.response.json();
    pm.expect(body.products.length).to.equal(5);
});
pm.test("total field exists for pagination", function () {
    pm.expect(pm.response.json()).to.have.property("total");
});`})}
  </div>

  <div class="section-block">
    <h2>${T('Try it — searching & sorting','جرّبها — البحث والفرز')}</h2>
    ${consoleWidget({label:T('lab-14 · GET /products/search','مختبر-14 · GET /products/search'), method:'GET', url:'https://dummyjson.com/products/search?q=phone', testScript:`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});
pm.test("Every result title relates to the search", function () {
    const body = pm.response.json();
    pm.expect(body.products.length).to.be.above(0);
});`})}
    ${consoleWidget({label:T('lab-15 · GET /products (sorted)','مختبر-15 · GET /products (مفروزة)'), method:'GET', url:'https://dummyjson.com/products?sortBy=title&order=asc&limit=5'})}
  </div>

  <div class="section-block">
    <h2>${T('Reading nested JSON','قراءة JSON متداخل')}</h2>
    ${codeBlock(`{
  "id": 1,
  "title": "Essence Mascara",
  "dimensions": { "width": 15.14, "height": 13.08, "depth": 22.99 },
  "reviews": [
    { "rating": 5, "comment": "Great!" }
  ]
}
// Access with plain JS dot / bracket notation:
const w = body.dimensions.width;
const firstReviewRating = body.reviews[0].rating;`)}
  </div>
  `
},
{
  id:'tools', verb:'GET', path:'/learn/tools', rank:3,
  title:{en:'The Toolbox', ar:'صندوق الأدوات'},
  sub:{en:'Postman, Swagger, cURL, Insomnia, Newman & friends', ar:'Postman و Swagger و cURL و Insomnia و Newman وغيرها'},
  render: () => `
  <p class="stage-sub">${T('Different tools shine at different jobs. Here\'s the landscape — you\'ll actually use several of these hands-on later in this course.','كل أداة عندها شي بتتميز فيه. هاي الخريطة العامة — ورح تستخدم كم وحدة فيهم عملياً بباقي الكورس.')}</p>
  <table class="cmp">
    <thead><tr><th>${T('Tool','الأداة')}</th><th>${T('What it is','شو هي')}</th><th>${T('Use it for','استخدمها لـ')}</th></tr></thead>
    <tbody>
      <tr><td class="hl">Postman</td><td>${T('Desktop/web GUI API client','برنامج واجهة رسومية (Desktop/Web) لتجربة الـ API')}</td><td>${T('Manual testing, building collections, writing JS test scripts, environments','اختبار يدوي، بناء Collections، كتابة سكربتات JS، بيئات (Environments)')}</td></tr>
      <tr><td class="hl">Swagger / OpenAPI</td><td>${T('A specification format + tools (Swagger UI, Swagger Editor) that describe an API','صيغة توثيق + أدوات (Swagger UI, Swagger Editor) بتوصف الـ API')}</td><td>${T('Reading API docs, trying endpoints straight from documentation, contract testing','قراءة توثيق الـ API، تجربة الـ endpoints مباشرة من التوثيق، اختبار العقد')}</td></tr>
      <tr><td class="hl">cURL</td><td>${T('Command-line HTTP client, built into most OSes','أداة سطر أوامر لـ HTTP، موجودة بمعظم أنظمة التشغيل')}</td><td>${T('Quick one-off calls, scripting, sharing exact reproducible requests','طلبات سريعة لمرة وحدة، سكربتة، مشاركة طلبات قابلة للتكرار بالضبط')}</td></tr>
      <tr><td class="hl">Insomnia</td><td>${T('GUI API client, Postman alternative','برنامج واجهة رسومية بديل عن Postman')}</td><td>${T('Same as Postman — lighter weight, also supports GraphQL well','نفس استخدام Postman — أخف، وبيدعم GraphQL منيح')}</td></tr>
      <tr><td class="hl">Bruno</td><td>${T('Open-source, offline-first API client — collections live as plain files in a Git repo','أداة مفتوحة المصدر بتشتغل بدون إنترنت — الـ Collections بتنحفظ كملفات عادية جوا Git repo')}</td><td>${T('Teams who want API collections version-controlled next to their code, no cloud account needed','فرق بدها الـ Collections تكون بنظام إصدارات جنب الكود، بدون حساب سحابي')}</td></tr>
      <tr><td class="hl">Hoppscotch</td><td>${T('Free, open-source, browser-based API client','أداة مجانية مفتوحة المصدر شغّالة بالمتصفح')}</td><td>${T('Zero-install quick testing, works entirely in the browser','اختبار سريع بدون تنصيب، كله بالمتصفح')}</td></tr>
      <tr><td class="hl">Newman</td><td>${T('Postman\'s official CLI runner','أداة سطر أوامر رسمية من Postman')}</td><td>${T('Running Postman collections from the terminal / CI pipelines','تشغيل Collections تبع Postman من التيرمنال أو خطوط CI')}</td></tr>
      <tr><td class="hl">SoapUI</td><td>${T('GUI client focused on SOAP (also supports REST)','برنامج واجهة رسومية مركّز على SOAP (وبيدعم REST كمان)')}</td><td>${T('Testing legacy SOAP/XML APIs','اختبار APIs قديمة نوع SOAP/XML')}</td></tr>
      <tr><td class="hl">k6 / JMeter</td><td>${T('Load-testing tools','أدوات اختبار الحمل (Load Testing)')}</td><td>${T('Simulating many concurrent users, measuring performance under load','محاكاة عدد كبير من المستخدمين بنفس الوقت، وقياس الأداء تحت الضغط')}</td></tr>
      <tr><td class="hl">VS Code REST Client</td><td>${T('VS Code extension','إضافة على VS Code')}</td><td>${T('Writing requests as plain-text .http files next to your code','كتابة طلبات كملفات نصية .http جنب الكود تبعك')}</td></tr>
    </tbody>
  </table>
  <div class="info-note"><strong>${T('Rule of thumb:','قاعدة عامة:')}</strong> ${T('start exploring in <strong>Postman</strong> or <strong>Swagger UI</strong> → once you know what "correct" looks like, write it as an automated <strong>Postman test script</strong> → run the whole suite with <strong>Newman</strong> in your CI pipeline.',
  'ابدأ تستكشف بـ <strong>Postman</strong> أو <strong>Swagger UI</strong> ← لما تعرف شكل "الصح"، اكتبه كـ <strong>سكربت اختبار</strong> بـ Postman ← شغّل كل الاختبارات بـ <strong>Newman</strong> جوا خط الـ CI.')}</div>
  `
},
{
  id:'postman', verb:'GET', path:'/learn/postman', rank:3,
  title:{en:'Postman, Step by Step', ar:'Postman خطوة بخطوة'},
  sub:{en:'Installing it and building your first collection', ar:'تنصيبه وبناء أول Collection'},
  render: () => `
  <p class="stage-sub">${T('Postman is the most widely used API client. Here\'s how to get it running on your own PC and build the exact structure real QA teams use.','Postman هو أكتر أداة API client مستخدمة. هاد كيف تشغّله عالجهاز تبعك وتبني نفس البنية يلي فرق QA الحقيقية بتستخدمها.')}</p>

  <div class="section-block">
    <h2><span class="tag">${T('Step 1','خطوة 1')}</span> ${T('Install','تنصيب')}</h2>
    <ul>
      <li>${T('Go to','روح لـ')} <a href="https://www.postman.com/downloads/" target="_blank" rel="noopener">postman.com/downloads</a> ${T('and get the desktop app for your OS (Windows/macOS/Linux) — or use the web version at','ونزّل برنامج الـ Desktop المناسب لنظامك (Windows/macOS/Linux) — أو استخدم نسخة الويب على')} <a href="https://web.postman.co" target="_blank" rel="noopener">web.postman.co</a>.</li>
      <li>${T('Create a free account (needed to sync collections, but you can also work fully local).','اعمل حساب مجاني (لازم لمزامنة الـ Collections، بس فيك كمان تشتغل محلي بالكامل).')}</li>
    </ul>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Step 2','خطوة 2')}</span> ${T('Understand the building blocks','افهم المكونات الأساسية')}</h2>
    <table class="cmp"><tbody>
      <tr><td class="hl" style="width:160px;">Request</td><td>${T('One saved call: method + URL + headers + body + tests.','نداء واحد محفوظ: method + URL + headers + body + tests.')}</td></tr>
      <tr><td class="hl">Collection</td><td>${T('A folder of related requests, e.g. "Users API" with Login, Get User, Update User.','مجلد فيه طلبات مرتبطة، متل "Users API" فيه Login و Get User و Update User.')}</td></tr>
      <tr><td class="hl">Environment</td><td>${T('A set of variables (like {{base_url}}, {{token}}) that change between dev/staging/prod.','مجموعة متغيرات (متل {{base_url}}, {{token}}) بتتغير بين dev/staging/prod.')}</td></tr>
      <tr><td class="hl">Variable</td><td>${T('A placeholder value, e.g. {{base_url}}, reused across requests.','قيمة بديلة (Placeholder)، متل {{base_url}}، بتنعاد استخدامها بأكتر من طلب.')}</td></tr>
      <tr><td class="hl">Collection Runner</td><td>${T('Runs every request in a collection automatically, in order.','بيشغّل كل طلب بالـ Collection أوتوماتيكياً وبالترتيب.')}</td></tr>
    </tbody></table>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Step 3','خطوة 3')}</span> ${T('Build your first request in the real app','ابني أول طلب إلك بالبرنامج الحقيقي')}</h2>
    <ol>
      <li>${T('Click <strong>New → HTTP Request</strong>.','دوس <strong>New → HTTP Request</strong>.')}</li>
      <li>${T('Set the method to GET and URL to','حدد الـ method على GET والـ URL')} <code>https://jsonplaceholder.typicode.com/posts/1</code>.</li>
      <li>${T('Click <strong>Send</strong> — see the response, status code and time at the bottom.','دوس <strong>Send</strong> — شوف الـ Response وكود الحالة والوقت تحت.')}</li>
      <li>${T('Click <strong>Save</strong>, put it in a new collection called','دوس <strong>Save</strong>، وحطه بـ Collection جديدة اسمها')} <code>API OPS Practice</code>.</li>
    </ol>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Step 4','خطوة 4')}</span> ${T('Import the practice collection used in this course','استورد الـ Collection التدريبية المستخدمة بهاد الكورس')}</h2>
    <p>${T('Below is a ready-made Postman collection covering everything in this course — GET/POST/PUT/PATCH/DELETE against the same practice API, with test scripts already attached. Download it and import it into your own Postman (File → Import) to keep practicing offline.',
    'تحت في Collection جاهزة بتغطي كل شي بهاد الكورس — GET/POST/PUT/PATCH/DELETE على نفس الـ API التدريبي، ومعها سكربتات اختبار جاهزة. نزّلها واستوردها عالـ Postman تبعك (File → Import) حتى تكمل تتمرن بدون إنترنت.')}</p>
    <div class="download-row">
      <button class="btn secondary" onclick="downloadCollection()">⬇ api-ops-collection.json</button>
      <button class="btn ghost" onclick="downloadEnv()">⬇ api-ops-env.json</button>
    </div>
  </div>
  `
},
{
  id:'swagger', verb:'GET', path:'/learn/swagger', rank:3,
  title:{en:'Swagger & OpenAPI', ar:'Swagger و OpenAPI'},
  sub:{en:'Reading docs you can click "Try it out" on', ar:'توثيق تقدر تجرب منه الـ endpoints مباشرة'},
  render: () => `
  <p class="stage-sub">${T('<strong>OpenAPI</strong> (formerly "Swagger") is a standard, machine-readable format (YAML/JSON) for describing an API\'s endpoints, parameters, and responses. <strong>Swagger UI</strong> renders that spec as interactive documentation — you can literally send test requests from the docs page.',
  '<strong>OpenAPI</strong> (كان اسمه "Swagger") هو صيغة موحّدة (YAML/JSON) بتوصف endpoints الـ API والـ parameters والـ responses تبعه، بشكل تقدر البرامج تقرأه. <strong>Swagger UI</strong> بيحوّل هاد التوثيق لصفحة تفاعلية — تقدر حرفياً تبعت طلبات تجريبية من صفحة التوثيق نفسها.')}</p>

  <div class="section-block">
    <h2>${T('What an OpenAPI spec looks like (simplified)','شكل ملف OpenAPI (مبسّط)')}</h2>
    ${codeBlock(`openapi: 3.0.0
info:
  title: Petstore API
  version: 1.0.0
paths:
  /pet/findByStatus:
    get:
      summary: Finds pets by status
      parameters:
        - name: status
          in: query
          schema: { type: string, enum: [available, pending, sold] }
      responses:
        '200': { description: successful operation }`)}
  </div>

  <div class="section-block">
    <h2>${T('Try it — the live Swagger Petstore demo','جرّبها — نسخة Swagger Petstore الحية')}</h2>
    <p>${T('This is the classic public demo API that ships with Swagger\'s own docs. The console below calls it exactly like Swagger UI\'s "Try it out" button would.','هاد الـ API التجريبي الكلاسيكي يلي جاي مع توثيق Swagger نفسه. الصندوق تحت بينادي عليه بالضبط متل ما بيعمل زر "Try it out" بـ Swagger UI.')}</p>
    ${consoleWidget({label:T('lab-05 · Swagger Petstore','مختبر-05 · Swagger Petstore'), method:'GET', url:'https://petstore.swagger.io/v2/pet/findByStatus?status=available'})}
    <p>${T('You can also open the interactive docs directly at','وكمان فيك تفتح التوثيق التفاعلي مباشرة على')} <a href="https://petstore.swagger.io/" target="_blank" rel="noopener">petstore.swagger.io</a> ${T('and click "Try it out" on any endpoint yourself.','وتدوس "Try it out" على أي endpoint بنفسك.')}</p>
  </div>

  <div class="section-block">
    <h2>${T('Running Swagger UI / Editor on your own PC','تشغيل Swagger UI / Editor عالجهاز تبعك')}</h2>
    <ul>
      <li><strong>Swagger Editor</strong> (${T('write/validate specs','كتابة والتحقق من ملفات التوثيق')}): <code dir="ltr">docker run -p 8080:8080 swaggerapi/swagger-editor</code>${T(', then open','، بعدين افتح')} <code dir="ltr">http://localhost:8080</code>.</li>
      <li><strong>Swagger UI</strong> (${T('render docs from a spec file','عرض التوثيق من ملف spec')}): <code dir="ltr">docker run -p 8081:8080 -e SWAGGER_JSON=/spec/openapi.yaml -v $(pwd):/spec swaggerapi/swagger-ui</code>.</li>
      <li>${T('No Docker? Both also ship as npm packages / static HTML you can self-host.','ما عندك Docker؟ الاثنين متوفرين كمان كـ npm packages أو HTML ثابت فيك تستضيفه بنفسك.')}</li>
    </ul>
  </div>

  <div class="section-block">
    <h2>${T('Why this matters for testing','ليش هاد مهم بالاختبار')}</h2>
    <p>${T('Swagger/OpenAPI gives you a <strong>contract</strong>. "Contract testing" means checking the real API response actually matches what the spec promises — same fields, same types, same required/optional rules. Postman can even <strong>generate a collection directly from an OpenAPI file</strong> (Import → File → your spec).',
    'Swagger/OpenAPI بيعطيك <strong>عقد (Contract)</strong>. "Contract Testing" يعني تتأكد إن الـ Response الحقيقي فعلاً مطابق يلي وعد فيه التوثيق — نفس الحقول، نفس الأنواع، نفس قواعد الإلزامي/الاختياري. حتى Postman فيه <strong>يولّد Collection كاملة مباشرة من ملف OpenAPI</strong> (Import → File → ملفك).')}</p>
    <p>${T('Also worth knowing: <strong>Redoc</strong> renders the same OpenAPI spec as a clean, read-only three-panel reference site — prettier for public documentation — while Swagger UI adds the interactive "Try it out" button.',
    'وكمان مفيد تعرف: <strong>Redoc</strong> بيعرض نفس ملف OpenAPI كموقع توثيق مرجعي أنيق بثلاث أعمدة للقراءة فقط — أجمل للتوثيق العام — بينما Swagger UI بيضيف زر "Try it out" التفاعلي.')}</p>
  </div>
  `
},
{
  id:'js-basics', verb:'GET', path:'/learn/js-basics', rank:4,
  title:{en:'JavaScript Crash Course (for Testers)', ar:'كورس JavaScript سريع (للتسترز)'},
  sub:{en:'Only the JS you need before writing Postman tests', ar:'بس الـ JS يلي محتاجه قبل ما تكتب اختبارات Postman'},
  render: () => `
  <p class="stage-sub">${T('You do not need to be a developer to write Postman tests — you need exactly these six ideas. Every line is explained.','مش لازم تكون مبرمج حتى تكتب اختبارات Postman — محتاج بالضبط هاي الست أفكار. كل سطر مشروح.')}</p>

  <div class="section-block">
    <h2><span class="tag">1</span> ${T('Variables & types','المتغيرات والأنواع')}</h2>
    ${codeBlock(`const name = "Badawi";   // const = a value that will not change
let count = 3;           // let = a value you may change later
const isQA = true;       // boolean: true / false
const price = 19.99;     // number`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">2</span> ${T('Objects & arrays — how API data looks','الكائنات والمصفوفات — شكل بيانات الـ API')}</h2>
    ${codeBlock(`const user = { id: 7, name: "Badawi", tags: ["qa", "api"] };

user.name        // "Badawi"   -> dot notation
user["id"]       // 7          -> bracket notation
user.tags[0]     // "qa"       -> arrays are zero-indexed
user.tags.length // 2          -> how many items`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">3</span> ${T('Conditions','الشروط')}</h2>
    ${codeBlock(`if (user.id === 7) {          // === means exactly equal (value AND type)
  console.log("found him");
} else {
  console.log("someone else");
}`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">4</span> ${T('Loops — checking every item in a response','الحلقات — فحص كل عنصر بالـ Response')}</h2>
    ${codeBlock(`const products = [ { price: 10 }, { price: 25 } ];

for (const p of products) {     // runs once per item
  if (p.price <= 0) {
    console.log("BUG: invalid price!");
  }
}`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">5</span> ${T('Functions','الدوال')}</h2>
    ${codeBlock(`function isValidPrice(p) {      // reusable check
  return p > 0;
}
isValidPrice(25);  // true`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">6</span> ${T('JSON.parse & JSON.stringify','JSON.parse و JSON.stringify')}</h2>
    ${codeBlock(`const text = '{"id": 1}';        // a STRING that looks like JSON
const obj  = JSON.parse(text);   // -> a real object you can use: obj.id
const back = JSON.stringify(obj) // -> back to a string: '{"id":1}'
// pm.response.json() does JSON.parse for you automatically`)}
  </div>

  <div class="section-block">
    <h2>${T('Predict the output','توقّع النتيجة')}</h2>
    ${quizWidget([
      {correct:1, en:{q:'const u = { name: "Sara", roles: ["admin","qa"] }; What is u.roles[1]?', opts:['"admin"','"qa"','2','undefined'], why:"Array positions start at 0, so [1] is the second role."}, ar:{q:'const u = { name: "Sara", roles: ["admin","qa"] }; شو قيمة u.roles[1]؟', opts:['"admin"','"qa"','2','undefined'], why:"العدّ بالمصفوفة بيبدأ من 0، فالـ [1] هو الدور الثاني."}},
      {correct:2, en:{q:'What does (5 === "5") evaluate to?', opts:['true, values match','error','false, types differ','undefined'], why:"=== compares the type as well, and a number is not a text. With == it would be true."}, ar:{q:'شو نتيجة (5 === "5")؟', opts:['true، القيم متطابقة','خطأ','false، الأنواع مختلفة','undefined'], why:"الـ === بتقارن النوع كمان، والرقم مش نص. مع == كانت بتطلع true."}},
      {correct:0, en:{q:'const b = JSON.parse(pm.response.text()); is roughly the same as which built-in?', opts:['pm.response.json()','pm.response.code','pm.environment.get()','pm.test()'], why:"Both read the body as text and turn it into an object. pm.response.json() is the short form."}, ar:{q:'const b = JSON.parse(pm.response.text()); تقريباً بتساوي أي دالة جاهزة؟', opts:['pm.response.json()','pm.response.code','pm.environment.get()','pm.test()'], why:"الاثنين بيقرأوا الـ body كنص وبيحوّلوه لـ object. pm.response.json() هي الطريقة المختصرة."}}
    ])}
  </div>
  `
},
{
  id:'writing-tests', verb:'POST', path:'/lab/write-tests', rank:4,
  title:{en:'Writing Test Scripts (JavaScript)', ar:'كتابة سكربتات الاختبار (JavaScript)'},
  sub:{en:'The core skill: pm.test + pm.expect', ar:'المهارة الأساسية: pm.test + pm.expect'},
  render: () => `
  <p class="stage-sub">${T('This is the heart of automated API testing. In Postman, every request has a <strong>Tests</strong> tab where you write plain JavaScript. It runs after the response comes back, using the built-in <code>pm</code> object.',
  'هاي قلب الاختبار الأوتوماتيكي. بـ Postman، كل طلب إله تبويب <strong>Tests</strong> بتكتب فيه JavaScript عادي. بيشتغل بعد ما يوصل الـ Response، مستخدم الكائن الجاهز <code>pm</code>.')}</p>

  <div class="section-block">
    <h2>${T('The pattern','الطريقة')}</h2>
    ${codeBlock(`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});

pm.test("Response has a title field", function () {
    const body = pm.response.json();
    pm.expect(body).to.have.property("title");
});

pm.test("Response time is under 1000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(1000);
});`)}
    <p>${T('Every pm.test() is independent — one failing doesn\'t stop the others from running, and Postman shows a pass/fail list for the whole request.','كل pm.test() مستقل عن التاني — إذا وحد فشل، الباقي بيكمل يشتغل، و Postman بيوريك قايمة نجاح/فشل لكل الطلب.')}</p>
  </div>

  <div class="section-block">
    <h2>${T('Cheat sheet — things you\'ll check most often','ورقة غش — أشياء رح تفحصها كتير')}</h2>
    <table class="cmp"><tbody>
      <tr><td class="hl" style="width:260px;"><code>pm.response.code</code></td><td>${T('The status code, e.g.','كود الحالة، متل')} <code>200</code>.</td></tr>
      <tr><td class="hl"><code>pm.response.json()</code></td><td>${T('Parsed response body as an object.','محتوى الـ Response مُحوَّل لـ object.')}</td></tr>
      <tr><td class="hl"><code>pm.response.responseTime</code></td><td>${T('How long the request took, in ms.','قديش استغرق الطلب، بالميلي ثانية.')}</td></tr>
      <tr><td class="hl"><code>pm.expect(x).to.equal(y)</code></td><td>${T('Strict equality check.','فحص تساوي دقيق.')}</td></tr>
      <tr><td class="hl"><code>pm.expect(x).to.have.property("id")</code></td><td>${T('Checks a key exists on the object.','بيفحص إذا مفتاح معيّن موجود بالـ object.')}</td></tr>
      <tr><td class="hl"><code>pm.expect(x).to.be.above(n)</code></td><td>${T('Numeric comparison.','مقارنة رقمية.')}</td></tr>
      <tr><td class="hl"><code>pm.environment.set("token", val)</code></td><td>${T('Save a value for later requests to reuse.','بتحفظ قيمة حتى الطلبات الجاية تستخدمها.')}</td></tr>
    </table>
  </div>

  <div class="section-block">
    <h2>${T('Chaining requests: save a value, reuse it','ربط الطلبات ببعض: احفظ قيمة واستخدمها')}</h2>
    <p>${T('A very common real pattern: POST creates something and returns an id — save it, then GET that exact resource in the next request. Run these two labs in order.','نمط شائع كتير بالواقع: POST بينشئ شي وبيرجّع id — احفظه، وبعدين اعمل GET لنفس المورد بالطلب يلي بعده. شغّل هالمختبرين بالترتيب.')}</p>
    <p><strong>${T('Lab A','مختبر A')}</strong> — ${T('send this POST, then open its Tests tab and hit "Run Tests" to save the returned id into {{lastPostId}}:','ابعت هاد الـ POST، بعدين افتح تبويب Tests ودوس "شغّل الاختبارات" حتى يتحفظ الـ id يلي رجع بـ {{lastPostId}}:')}</p>
    ${consoleWidget({label:T('lab-06 · POST + save id','مختبر-06 · POST + حفظ الـ id'), method:'POST', url:'https://jsonplaceholder.typicode.com/posts', body:'{\n  "title": "Chained request demo",\n  "body": "saving the id for the next call",\n  "userId": 1\n}', testScript:`pm.test("Status code is 201 Created", function () {
    pm.expect(pm.response.code).to.equal(201);
});

pm.test("Response has an id", function () {
    const body = pm.response.json();
    pm.expect(body).to.have.property("id");
    // save it for the next request to reuse
    pm.environment.set("lastPostId", body.id);
});`})}
    <p><strong>${T('Lab B','مختبر B')}</strong> — ${T('this GET already uses {{lastPostId}} in its URL. Run Lab A\'s tests first, then Send this one:','هاد الـ GET أصلاً مستخدم {{lastPostId}} بالرابط. شغّل اختبارات مختبر A الأول، وبعدين دوس إرسال هون:')}</p>
    ${consoleWidget({label:T('lab-07 · GET using saved variable','مختبر-07 · GET بمتغير محفوظ'), method:'GET', url:'https://jsonplaceholder.typicode.com/posts/{{lastPostId}}', testScript:`pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});
pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(3000);
});`})}
  </div>

  <div class="section-block">
    <h2>${T('Your turn — write a test from scratch','دورك — اكتب اختبار من الصفر')}</h2>
    <p>${T('Send the request below, then edit the Tests tab yourself: write a test asserting the JSON body has a property called "name". (Hint: use pm.response.json() and .to.have.property().)',
    'ابعت الطلب تحت، وبعدين عدّل تبويب Tests بنفسك: اكتب اختبار يتأكد إن محتوى JSON فيه property اسمها "name". (تلميح: استخدم pm.response.json() و .to.have.property().)')}</p>
    ${consoleWidget({label:T('lab-08 · your turn','مختبر-08 · دورك'), method:'GET', url:'https://jsonplaceholder.typicode.com/users/1', testScript:`// TODO: write a test that checks the response has a "name" property
pm.test("Status code is 200", function () {
    pm.expect(pm.response.code).to.equal(200);
});
`})}
  </div>
  `
},
{
  id:'pm-advanced', verb:'POST', path:'/lab/pm-advanced', rank:4,
  title:{en:'Pre-request Scripts & Mock Servers', ar:'سكربتات ما قبل الطلب والسيرفرات الوهمية (Mock)'},
  sub:{en:'What runs before the request, and testing without a real backend', ar:'شو يلي بيشتغل قبل الطلب، والاختبار بدون backend حقيقي'},
  render: () => `
  <div class="section-block">
    <h2><span class="tag">1</span> ${T('Pre-request Scripts','سكربتات ما قبل الطلب')}</h2>
    <p>${T('Every Postman request also has a <strong>Pre-request Script</strong> tab — JavaScript that runs <em>before</em> the request is sent. Common uses:','كل طلب بـ Postman فيه كمان تبويب <strong>Pre-request Script</strong> — كود JS بيشتغل <em>قبل</em> ما يُبعث الطلب. استخدامات شائعة:')}</p>
    <ul>
      <li>${T('Generating a timestamp or random value the API expects.','توليد timestamp أو قيمة عشوائية الـ API متوقعها.')}</li>
      <li>${T('Computing a signature/hash required by the API.','حساب signature أو hash الـ API طالبه.')}</li>
      <li>${T('Automatically refreshing an expired token before the real request runs.','تجديد token منتهي أوتوماتيكياً قبل ما الطلب الحقيقي يشتغل.')}</li>
    </ul>
    ${codeBlock(`// Pre-request Script tab
pm.environment.set("timestamp", Date.now());`)}
  </div>
  <div class="section-block">
    <h2><span class="tag">2</span> ${T('Mock Servers','السيرفرات الوهمية (Mock)')}</h2>
    <p>${T('Sometimes the real backend isn\'t ready yet, but you still need to test. Postman can spin up a <strong>Mock Server</strong> — a fake URL that returns saved example responses, so the frontend/QA team can keep working in parallel with backend development.','أحياناً الـ backend الحقيقي لسا مش جاهز، بس لسا محتاج تختبر. Postman فيه ينشئ <strong>Mock Server</strong> — رابط وهمي بيرجّع Responses أمثلة محفوظة مسبقاً، حتى فريق الواجهة/QA يقدروا يكملوا شغل بالتوازي مع تطوير الـ backend.')}</p>
    <p>${T('In Postman: right-click a collection → Mock Collection → Postman gives you a URL like','بـ Postman: كبسة يمين على Collection ← Mock Collection ← Postman بيعطيك رابط متل')} <code dir="ltr">https://xxxx.mock.pstmn.io</code> ${T('that behaves like the real API using your saved example responses.','بيتصرف متل الـ API الحقيقي مستخدم الأمثلة المحفوظة عندك.')}</p>
  </div>
  <div class="section-block">
    <h2><span class="tag">3</span> ${T('Monitors','المراقبة (Monitors)')}</h2>
    <p>${T('Postman can run a collection on a recurring schedule (e.g. every hour) in the cloud and alert you the moment something breaks in production — turning your test collection into a live health check.','Postman فيه يشغّل Collection على جدول متكرر (متل كل ساعة) بالسحابة وينبّهك أول ما شي ينكسر بالإنتاج — وهيك الـ Collection تبعك بيصير فحص صحّة حي (Health Check).')}</p>
  </div>
  `
},
{
  id:'automation', verb:'POST', path:'/lab/automation', rank:5,
  title:{en:'Collections, Runner & Newman', ar:'Collections والـ Runner و Newman'},
  sub:{en:'Running a whole suite, on demand or in CI', ar:'تشغيل كل الاختبارات دفعة وحدة، يدوياً أو عبر CI'},
  render: () => `
  <p class="stage-sub">${T('One request at a time is manual testing. Real automation means running a whole <strong>collection</strong> of requests — each with its own tests — in one go, repeatably.',
  'طلب-طلب هاد اختبار يدوي. الأتمتة الحقيقية يعني تشغّل <strong>Collection</strong> كاملة من الطلبات — كل وحدة معها اختباراتها — دفعة وحدة، وبشكل قابل للتكرار.')}</p>

  <div class="section-block">
    <h2><span class="tag">${T('Option 1','خيار 1')}</span> ${T('Postman\'s Collection Runner (GUI)','Collection Runner تبع Postman (واجهة رسومية)')}</h2>
    <ol>
      <li>${T('Open your collection → click <strong>Run</strong>.','افتح الـ Collection تبعك ← دوس <strong>Run</strong>.')}</li>
      <li>${T('Pick an environment, set iterations (how many times to repeat) and delay between requests.','اختار Environment، وحدد عدد مرات التكرار والتأخير بين الطلبات.')}</li>
      <li>${T('Click <strong>Run API OPS Practice</strong> — Postman fires every request in order and shows a pass/fail summary for every test.','دوس <strong>Run API OPS Practice</strong> — Postman بيشغّل كل طلب بالترتيب وبيوريك ملخص نجاح/فشل لكل اختبار.')}</li>
    </ol>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Option 2','خيار 2')}</span> ${T('Newman — run it from your terminal','Newman — شغّلها من التيرمنال')}</h2>
    <p>${T('Newman is Postman\'s official CLI runner. Install it with Node.js:','Newman هي أداة سطر أوامر رسمية من Postman. نصّبها مع Node.js:')}</p>
    ${codeBlock(`npm install -g newman

# run a collection you exported/downloaded:
newman run api-ops-collection.json -e api-ops-env.json

# save an HTML report:
npm install -g newman-reporter-htmlextra
newman run api-ops-collection.json -e api-ops-env.json -r htmlextra`)}
    <p>${T('This is exactly how QA teams plug Postman tests into CI/CD — no GUI needed, just a terminal command.','هيك بالضبط فرق QA بتدمج اختبارات Postman جوا CI/CD — بدون واجهة رسومية، بس أمر تيرمنال.')}</p>
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Option 3','خيار 3')}</span> ${T('Wire it into GitHub Actions','اربطها مع GitHub Actions')}</h2>
    ${codeBlock(`# .github/workflows/api-tests.yml
name: API Tests
on: [push]
jobs:
  newman:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install -g newman
      - run: newman run api-ops-collection.json -e api-ops-env.json`)}
    <p>${T('Now every push to your repo automatically re-runs the whole API test suite.','هلق كل push عالـ repo تبعك بيشغّل أوتوماتيكياً كل اختبارات الـ API.')}</p>
    <p>${T('The exact same one-line newman command drops into <strong>Jenkins</strong> (as a shell build step) or <strong>Azure DevOps</strong> (as a script task in the pipeline YAML) — CI platforms differ, the command stays identical. Add <code>-r htmlextra</code> to publish an HTML report as a build artifact your team can open.',
    'نفس أمر newman بسطر واحد بينحط بـ <strong>Jenkins</strong> (كخطوة shell بالـ build) أو بـ <strong>Azure DevOps</strong> (كـ script task جوا YAML الـ pipeline) — منصات الـ CI بتختلف، بس الأمر بيضل نفسه. ضيف <code>-r htmlextra</code> حتى يطلع تقرير HTML كـ artifact فريقك يقدر يفتحه.')}</p>
  </div>

  `
},
{
  id:'debug-hunt', verb:'GET', path:'/lab/bug-hunt', rank:5,
  title:{en:'Bug Hunt: Fix the Broken Requests', ar:'صيد الباغز: صلّح الطلبات المعطوبة'},
  sub:{en:'Three broken requests. Diagnose, fix, verify.', ar:'ثلاث طلبات معطوبة. شخّص، صلّح، تحقق.'},
  render: () => `
  <p class="stage-sub">${T('Real QA work is exactly this: something fails, and you figure out why. Each console below is broken on purpose. Send it, read the status code, fix the problem, then hit <strong>Verify Mission</strong>.',
  'شغل الـ QA الحقيقي هو بالضبط هيك: شي بيفشل، وانت بتكتشف ليش. كل كونسول تحت معطوب عن قصد. ابعته، اقرا كود الحالة، صلّح المشكلة، وبعدين دوس <strong>تحقق من المهمة</strong>.')}</p>

  <div class="section-block">
    <h2><span class="tag">${T('Bug 1','باغ 1')}</span> ${T('The 404 mystery','لغز الـ 404')}</h2>
    <details class="hint"><summary>${T('Hint','تلميح')}</summary><p>${T('Read the URL character by character. Compare it with the endpoints you used in earlier labs.','اقرا الرابط حرف حرف. قارنه مع الـ endpoints يلي استخدمتها بالمختبرات السابقة.')}</p></details>
    ${consoleWidget({label:T('bug-01 · broken URL','باغ-01 · رابط معطوب'), method:'GET', url:'https://jsonplaceholder.typicode.com/postz/1', goalId:'fixUrl'})}
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Bug 2','باغ 2')}</span> ${T('Creating... with the wrong verb','عم ننشئ... بالفعل الغلط')}</h2>
    <details class="hint"><summary>${T('Hint','تلميح')}</summary><p>${T('Which HTTP method creates resources and returns 201? Check the method dropdown.','أي HTTP method بينشئ موارد وبيرجّع 201؟ شيّك على قايمة الـ method.')}</p></details>
    ${consoleWidget({label:T('bug-02 · wrong method','باغ-02 · method غلط'), method:'GET', url:'https://jsonplaceholder.typicode.com/posts', body:'{\n  "title": "fixing this mission",\n  "userId": 1\n}', goalId:'fixMethod'})}
  </div>

  <div class="section-block">
    <h2><span class="tag">${T('Bug 3','باغ 3')}</span> ${T('The locked door (401)','الباب المقفول (401)')}</h2>
    <p>${T('Step 1 — get yourself a token with this helper console (send it, then run its Tests to save the token):','خطوة 1 — جيب لحالك token بهاد الكونسول المساعد (ابعته، وبعدين شغّل الـ Tests تبعه حتى يتحفظ الـ token):')}</p>
    ${consoleWidget({label:T('helper · login','مساعد · تسجيل دخول'), method:'POST', url:'https://dummyjson.com/auth/login', body:'{\n  "username": "emilys",\n  "password": "emilyspass"\n}', testScript:`pm.test("Login OK", function () {
    pm.expect(pm.response.code).to.equal(200);
    pm.environment.set("authToken", pm.response.json().accessToken);
});`})}
    <p>${T('Step 2 — this request is missing its auth. Fix it:','خطوة 2 — هاد الطلب ناقصه المصادقة. صلّحه:')}</p>
    <details class="hint"><summary>${T('Hint','تلميح')}</summary><p>${T('Open the Headers tab and add: Authorization: Bearer {{authToken}}','افتح تبويب Headers وضيف: Authorization: Bearer {{authToken}}')}</p></details>
    ${consoleWidget({label:T('bug-03 · missing auth header','باغ-03 · auth header ناقص'), method:'GET', url:'https://dummyjson.com/auth/me', goalId:'fixAuth'})}
  </div>
  `
},
{
  id:'advanced-testing', verb:'GET', path:'/learn/advanced-testing', rank:6,
  title:{en:'Advanced Testing Concepts', ar:'مفاهيم اختبار متقدمة'},
  sub:{en:'Performance, security, contracts, mocking, DB validation, async', ar:'الأداء، الأمان، العقود، المحاكاة، فحص قاعدة البيانات، الأنظمة غير المتزامنة'},
  render: () => `
  <p class="stage-sub">${T('A survey of what a QA Architect worries about beyond "does the endpoint return 200."','نظرة عامة على يلي مهندس QA المعماري (QA Architect) بيفكر فيه أبعد من "هل الـ endpoint بيرجّع 200".')}</p>

  <div class="section-block">
    <h2><span class="tag">1</span> ${T('Performance, Load & Stress Testing','اختبار الأداء والحمل والإجهاد')}</h2>
    <p>${T('Load testing checks behavior under expected traffic; stress testing pushes past it to find the breaking point. Tools like k6 or JMeter simulate many virtual users hitting your API at once.','اختبار الحمل بيفحص السلوك تحت الحركة المتوقعة؛ اختبار الإجهاد بيدفع لأبعد منها لتلاقي نقطة الانهيار. أدوات متل k6 أو JMeter بتحاكي عدد كبير من المستخدمين الوهميين عم يضربوا الـ API بنفس الوقت.')}</p>
    ${codeBlock(`// a minimal k6 load test script
import http from 'k6/http';
export const options = { vus: 50, duration: '30s' };
export default function () {
  http.get('https://api.example.com/products');
}`)}
  </div>

  <div class="section-block">
    <h2><span class="tag">2</span> ${T('Security Testing — OWASP API Top Risks','اختبار الأمان — أهم مخاطر OWASP API')}</h2>
    <table class="cmp"><tbody>
      <tr><td class="hl" style="width:230px;">${T('Broken Object Level Authorization','كسر التفويض على مستوى الكائن (BOLA)')}</td><td>${T('User A can access User B\'s data just by changing an ID in the URL.','المستخدم A فيه يوصل لبيانات المستخدم B بس بتغيير ID بالرابط.')}</td></tr>
      <tr><td class="hl">${T('Broken Authentication','كسر المصادقة')}</td><td>${T('Weak tokens, no expiry, predictable credentials.','tokens ضعيفة، بدون انتهاء صلاحية، بيانات دخول يمكن توقّعها.')}</td></tr>
      <tr><td class="hl">${T('Excessive Data Exposure','كشف بيانات زايدة')}</td><td>${T('API returns more fields than the client needs (e.g. password hashes).','الـ API بيرجّع حقول أكتر من يلي محتاجه العميل (متل password hashes).')}</td></tr>
      <tr><td class="hl">${T('Rate Limiting missing','غياب حد الطلبات')}</td><td>${T('No limit on requests → brute force or denial-of-service becomes easy.','ما في حد على عدد الطلبات ← سهل تصير هجمات تخمين أو حجب خدمة.')}</td></tr>
      <tr><td class="hl">${T('Mass Assignment','التخصيص الجماعي')}</td><td>${T('API blindly accepts every field in the body, letting a user set fields like "isAdmin": true.','الـ API بيقبل كل حقل بالـ body بشكل أعمى، وبيسمح للمستخدم يحدد حقول متل "isAdmin": true.')}</td></tr>
      <tr><td class="hl">${T('Injection','الحقن (Injection)')}</td><td>${T('Unsanitized input reaching a database query or command.','مدخلات غير منظّفة بتوصل لاستعلام قاعدة بيانات أو أمر نظام.')}</td></tr>
    </tbody></table>
    <p>${T('As a tester: try sending someone else\'s ID, remove the auth header entirely, send extra unexpected fields, and send the same request 100 times in a row — see what the API actually does.','كـ تستر: جرّب تبعت ID شخص تاني، شيل الـ auth header بالكامل، ابعت حقول زيادة مش متوقعة، وابعت نفس الطلب 100 مرة ورا بعض — شوف شو الـ API فعلياً بيعمل.')}</p>
  </div>

  <div class="section-block">
    <h2><span class="tag">3</span> ${T('Contract Testing & Mocking, revisited','اختبار العقود والمحاكاة، مرة تانية')}</h2>
    <p>${T('Contract testing verifies the real API matches its OpenAPI spec field-for-field. Mocking/"virtual APIs" (Postman Mock Servers, WireMock) let you test against a fake version of a dependency that isn\'t ready or is unreliable — for example, mocking a flaky payment provider so your checkout tests run reliably.',
    'اختبار العقود بيتأكد إن الـ API الحقيقي مطابق لمواصفة OpenAPI حقل-حقل. المحاكاة/"الـ APIs الوهمية" (Postman Mock Servers، WireMock) بتخليك تختبر مقابل نسخة وهمية من اعتمادية (dependency) مش جاهزة أو مش موثوقة — متلاً محاكاة مزوّد دفع غير مستقر حتى اختبارات الدفع تشتغل بثبات.')}</p>
  </div>

  <div class="section-block">
    <h2><span class="tag">4</span> ${T('Database Validation','فحص قاعدة البيانات')}</h2>
    <p>${T('An API can return 200 and a "correct-looking" response while silently failing to actually save the data. Strong QA teams double-check by querying the database directly after a write, confirming the record genuinely exists with the right values — not just trusting the API\'s word for it.',
    'الـ API فيه يرجّع 200 و Response "شكله صح" وبنفس الوقت يفشل بصمت بحفظ البيانات فعلياً. فرق QA القوية بتتأكد مرتين بالاستعلام مباشرة من قاعدة البيانات بعد عملية كتابة، وبتتحقق إن السجل موجود فعلياً بالقيم الصح — مش بس تصدّق كلام الـ API.')}</p>
  </div>

  <div class="section-block">
    <h2><span class="tag">5</span> ${T('Async APIs: Webhooks, Polling & Message Queues','الأنظمة غير المتزامنة: Webhooks والـ Polling وطوابير الرسائل')}</h2>
    <ul>
      <li><strong>${T('Polling','الاستقصاء (Polling)')}</strong> — ${T('the client repeatedly asks "is it done yet?" until the answer is yes.','العميل عم يسأل بشكل متكرر "خلص لسا؟" لحتى الجواب يصير نعم.')}</li>
      <li><strong>Webhooks</strong> — ${T('the reverse — the server calls YOUR endpoint the moment something happens (e.g. a payment confirmation).','بالعكس — السيرفر بينادي الـ endpoint تبعك أول ما شي يصير (متل تأكيد دفع).')}</li>
      <li><strong>${T('Message Queues','طوابير الرسائل')}</strong> — ${T('a background system (e.g. RabbitMQ, SQS) decouples "receiving a request" from "processing it," useful for slow or heavy tasks.','نظام خلفي (متل RabbitMQ, SQS) بيفصل "استقبال الطلب" عن "معالجته"، مفيد للمهام البطيئة أو الثقيلة.')}</li>
    </ul>
  </div>
  `
},
{
  id:'final-project', verb:'POST', path:'/lab/final-project', rank:6,
  title:{en:'Capstone: Test an E-Commerce Backend', ar:'المشروع الختامي: اختبر backend متجر إلكتروني'},
  sub:{en:'Put everything together in one real mission', ar:'اجمع كل شي مع بعض بمهمة حقيقية وحدة'},
  render: () => `
  <p class="stage-sub">${T('This is the final mission: a real, live e-commerce-style backend (dummyjson.com) with products, carts, and auth. Work through this checklist using everything you\'ve learned — every lab below is a real request.',
  'هاي المهمة الأخيرة: backend حقيقي وحي بطراز متجر إلكتروني (dummyjson.com) فيه منتجات وسلال وتسجيل دخول. اشتغل عهاي القايمة مستخدم كل يلي تعلمته — كل مختبر تحت هو طلب حقيقي.')}</p>

  <div class="section-block">
    <h2>1. ${T('Authenticate','سجّل دخول')}</h2>
    <p>${T('Log in first — you\'ll reuse this token for the rest of the mission (same as the Authentication level).','سجّل دخول الأول — رح تعيد استخدام هاد الـ token لباقي المهمة (نفس مستوى المصادقة).')}</p>
    ${consoleWidget({label:T('mission-01 · login','مهمة-01 · تسجيل دخول'), method:'POST', url:'https://dummyjson.com/auth/login', body:'{\n  "username": "emilys",\n  "password": "emilyspass"\n}', testScript:`pm.test("Login succeeded", function () {
    pm.expect(pm.response.code).to.equal(200);
});
pm.test("Save token for later missions", function () {
    const body = pm.response.json();
    pm.environment.set("authToken", body.accessToken);
});`})}
  </div>

  <div class="section-block">
    <h2>2. ${T('Browse the product catalog','تصفّح كتالوج المنتجات')}</h2>
    ${consoleWidget({label:T('mission-02 · GET /products','مهمة-02 · GET /products'), method:'GET', url:'https://dummyjson.com/products?limit=10', testScript:`pm.test("Status 200", function(){ pm.expect(pm.response.code).to.equal(200); });
pm.test("Has products array", function(){
    pm.expect(pm.response.json()).to.have.property("products");
});`})}
  </div>

  <div class="section-block">
    <h2>3. ${T('Inspect a single product','افحص منتج واحد')}</h2>
    ${consoleWidget({label:T('mission-03 · GET /products/1','مهمة-03 · GET /products/1'), method:'GET', url:'https://dummyjson.com/products/1', testScript:`pm.test("Status 200", function(){ pm.expect(pm.response.code).to.equal(200); });
pm.test("Has a price field", function(){
    pm.expect(pm.response.json()).to.have.property("price");
});
pm.test("Price is a positive number", function(){
    pm.expect(pm.response.json().price).to.be.above(0);
});`})}
  </div>

  <div class="section-block">
    <h2>4. ${T('Add a product to a cart','ضيف منتج عالسلة')}</h2>
    ${consoleWidget({label:T('mission-04 · POST /carts/add','مهمة-04 · POST /carts/add'), method:'POST', url:'https://dummyjson.com/carts/add', body:'{\n  "userId": 1,\n  "products": [ { "id": 1, "quantity": 2 } ]\n}', testScript:`pm.test("Status 200/201", function(){
    pm.expect([200,201].includes(pm.response.code)).to.equal(true);
});
pm.test("Cart has a total", function(){
    pm.expect(pm.response.json()).to.have.property("total");
});`})}
  </div>

  <div class="section-block">
    <h2>5. ${T('Negative test — invalid product ID','اختبار سلبي — ID منتج غير صحيح')}</h2>
    <p>${T('Good QA always tests the unhappy path too. Try a product that doesn\'t exist and confirm the API fails gracefully.','الـ QA الجيد دايماً بيختبر المسار "غير السعيد" كمان. جرّب منتج مش موجود وتأكد إن الـ API بيفشل بطريقة لائقة.')}</p>
    ${consoleWidget({label:T('mission-05 · GET /products/999999','مهمة-05 · GET /products/999999'), method:'GET', url:'https://dummyjson.com/products/999999', testScript:`pm.test("Returns 404 for a missing product", function(){
    pm.expect(pm.response.code).to.equal(404);
});`})}
  </div>

  <div class="section-block">
    <h2>6. ${T('Simulate deleting a product','حاكِ حذف منتج')}</h2>
    ${consoleWidget({label:T('mission-06 · DELETE /products/1','مهمة-06 · DELETE /products/1'), method:'DELETE', url:'https://dummyjson.com/products/1', testScript:`pm.test("Status 200", function(){ pm.expect(pm.response.code).to.equal(200); });
pm.test("Response marks it deleted", function(){
    pm.expect(pm.response.json()).to.have.property("isDeleted", true);
});`})}
  </div>

  <div class="info-note"><strong>${T('You just performed a real, professional QA mission:','لسا هلق نفذت مهمة QA احترافية حقيقية:')}</strong> ${T('authentication, positive tests, negative tests, chained requests via saved variables, and full pass/fail assertions — the exact workflow used in real jobs. Now export this into your own Postman using what you learned in the Postman lesson, and you have a portfolio piece.',
  'مصادقة، اختبارات إيجابية، اختبارات سلبية، طلبات مربوطة ببعض عبر متغيرات محفوظة، وتأكيدات نجاح/فشل كاملة — بالضبط سير العمل المستخدم بالوظايف الحقيقية. هلق صدّر هاد لـ Postman تبعك مستخدم يلي تعلمته بدرس Postman، وصار عندك قطعة portfolio.')}</div>
  `
},
{
  id:'sandbox', verb:'GET', path:'/play/sandbox', rank:6,
  title:{en:'Sandbox: Free Play', ar:'الساندبوكس: لعب حر'},
  sub:{en:'One open console + 8 real public APIs to explore', ar:'كونسول مفتوح + 8 APIs عامة حقيقية تستكشفها'},
  render: () => `
  <p class="stage-sub">${T('No mission here — just you and real APIs. Tap any API below to load its example endpoint into the console, then explore: change paths, add query params, write tests.',
  'ما في مهمة هون — بس انت والـ APIs الحقيقية. دوس على أي API تحت حتى ينحط مثاله بالكونسول، وبعدين استكشف: غيّر المسارات، ضيف query params، اكتب اختبارات.')}</p>
  <div class="card-grid">
    <button class="api-chip" onclick="fillSandbox('https://jsonplaceholder.typicode.com/posts/1')"><span class="n">JSONPlaceholder</span><span class="d">${T('Posts, users, comments — the classic practice API','منشورات، مستخدمين، تعليقات — الـ API التدريبي الكلاسيكي')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://dummyjson.com/products?limit=3')"><span class="n">DummyJSON</span><span class="d">${T('Products, carts, users, auth — e-commerce style','منتجات، سلال، مستخدمين، مصادقة — بطراز متجر إلكتروني')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://fakestoreapi.com/products/1')"><span class="n">Fake Store API</span><span class="d">${T('Another e-commerce practice API','API تدريبي تاني بطراز متجر')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://pokeapi.co/api/v2/pokemon/pikachu')"><span class="n">PokeAPI</span><span class="d">${T('Deeply nested JSON — great for practicing response navigation','JSON متداخل بعمق — ممتاز لتمرين قراءة الـ Response')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://api.open-meteo.com/v1/forecast?latitude=32.22&longitude=35.26&current_weather=true')"><span class="n">Open-Meteo</span><span class="d">${T('Live weather for Nablus — real query params, no key needed','طقس نابلس الحي — query params حقيقية، بدون مفتاح')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://api.github.com/users/octocat')"><span class="n">GitHub API</span><span class="d">${T('A real production API (rate-limited to 60 req/hr without auth)','API إنتاجي حقيقي (محدود 60 طلب/ساعة بدون مصادقة)')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://petstore.swagger.io/v2/pet/findByStatus?status=available')"><span class="n">Swagger Petstore</span><span class="d">${T('The classic OpenAPI demo backend','الـ backend التجريبي الكلاسيكي لـ OpenAPI')}</span></button>
    <button class="api-chip" onclick="fillSandbox('https://catfact.ninja/fact')"><span class="n">Cat Facts</span><span class="d">${T('Tiny random-fact API — fun for quick test-writing drills','API حقائق عشوائية صغير — ممتع لتمارين كتابة اختبارات سريعة')}</span></button>
  </div>
  ${consoleWidget({fixedId:'sandboxC', label:T('sandbox · open console','ساندبوكس · كونسول مفتوح'), method:'GET', url:'https://jsonplaceholder.typicode.com/posts/1'})}
  <div class="info-note"><strong>${T('Drill idea:','فكرة تمرين:')}</strong> ${T('for each API — send a valid request, then break it on purpose (bad path, bad param) and predict the status code before you hit Send. Then write one pm.test() that would catch the difference.',
  'لكل API — ابعت طلب صحيح، بعدين خرّبه عن قصد (مسار غلط، بارامتر غلط) وتوقّع كود الحالة قبل ما تدوس إرسال. بعدين اكتب pm.test() واحد يمسك الفرق.')}</div>
  `
},
{
  id:'boss', verb:'POST', path:'/lab/final-check', rank:6,
  title:{en:'Final Check', ar:'الفحص الأخير'},
  sub:{en:'Everything, mixed together', ar:'كل شي مع بعض'},
  render: () => `
  <p class="stage-sub">${T('Last stop. Answer these, then generate your completion certificate.','آخر محطة. جاوب عهاي، وبعدين ولّد شهادة إنهاء الكورس تبعك.')}</p>
  <div class="section-block">
    ${quizWidget([
      {correct:1, en:{q:'A client sends a request with an expired auth token. What status code should the API return?', opts:['200 OK','401 Unauthorized','500 Internal Server Error','301 Moved Permanently'], why:"401 means \"I do not know who you are\". An expired token no longer proves it."}, ar:{q:'عميل بعت طلب بـ auth token منتهي الصلاحية. أي status code المفروض الـ API يرجّع؟', opts:['200 OK','401 Unauthorized','500 Internal Server Error','301 Moved Permanently'], why:"401 يعني \"ما بعرف مين إنت\". والتوكن المنتهي ما عاد يثبت هويتك."}},
      {correct:2, en:{q:'Which HTTP method should NOT change any data on the server?', opts:['POST','PUT','GET','PATCH'], why:"GET only reads. If a GET changes data, that is a defect worth reporting."}, ar:{q:'أي HTTP method المفروض ما يغيّر ولا شي عالسيرفر؟', opts:['POST','PUT','GET','PATCH'], why:"الـ GET بيقرأ بس. إذا غيّر بيانات، هاد خطأ لازم تبلّغ عنه."}},
      {correct:1, en:{q:'In a Postman test script, which line checks that the response body has a field called "email"?', opts:['pm.response.code === "email"','pm.expect(body).to.have.property("email")','pm.environment.get("email")','pm.test.property("email")'], why:"to.have.property checks that the field exists. The other lines read a variable or compare the status code."}, ar:{q:'بسكربت اختبار Postman، أي سطر بيفحص إن محتوى الـ Response فيه حقل اسمه "email"؟', opts:['pm.response.code === "email"','pm.expect(body).to.have.property("email")','pm.environment.get("email")','pm.test.property("email")'], why:"to.have.property بتتأكد إنه الحقل موجود. باقي السطور بتقرأ متغير أو بتقارن كود الحالة."}},
      {correct:1, en:{q:'What does Newman let you do that the Postman desktop app alone does not?', opts:['Write test scripts','Run collections from the command line / CI',"Share a collection with the other people on your team",'Read Swagger docs'], why:"Newman is a command-line tool, so a pipeline can run your collection without the app."}, ar:{q:'شو Newman بيخليك تعمله وما فيك تعمله ببرنامج Postman الديسكتوب لحاله؟', opts:['كتابة سكربتات اختبار','تشغيل Collections من سطر الأوامر / CI',"مشاركة Collection مع باقي الفريق",'قراءة توثيق Swagger'], why:"Newman أداة سطر أوامر، فالـ pipeline بيقدر يشغّل الـ collection بدون البرنامج."}},
      {correct:1, en:{q:'A response returns 201. What most likely just happened?', opts:['A resource was deleted','A resource was created','The server crashed','Nothing changed'], why:"201 Created means that something new exists. The answer usually carries its id."}, ar:{q:'الـ Response رجع 201. غالباً شو صار؟', opts:['تم حذف مورد','تم إنشاء مورد','السيرفر وقع','ولا شي تغيّر'], why:"201 Created يعني في إشي جديد انعمل، وعادةً الرد بيرجع الـ id تبعه."}},
      {correct:1, en:{q:'What is the main purpose of an OpenAPI/Swagger spec?', opts:['To load-test an API','To describe an API endpoints and schema in a standard, machine-readable way','To replace HTTP with a faster protocol',"To list the bugs that were found in each endpoint, with the date and the fix"], why:"People read it as documentation, and tools use it to create clients, mocks and tests."}, ar:{q:'شو الهدف الأساسي من ملف OpenAPI/Swagger؟', opts:['اختبار حمل للـ API','وصف endpoints وschema الـ API بصيغة موحّدة تفهمها البرامج','استبدال HTTP ببروتوكول أسرع',"تسجيل الأخطاء اللي انلقت بكل endpoint مع التاريخ والحل"], why:"الناس بتقرأه كتوثيق، والأدوات بتستخدمه لتعمل clients و mocks واختبارات."}},
      {correct:0, en:{q:'Which header do you attach a Bearer/JWT token to on every authenticated request?', opts:['Authorization','Content-Type','Accept','Cache-Control'], why:"The header looks like this: Authorization: Bearer &lt;token>."}, ar:{q:'أي header بترفق فيه Bearer/JWT token مع كل طلب مصادق عليه؟', opts:['Authorization','Content-Type','Accept','Cache-Control'], why:"شكل الـ header هيك: Authorization: Bearer &lt;token>."}},
      {correct:2, en:{q:'A browser blocks a JavaScript call from site-a.com to an API on site-b.com because the API doesn\'t allow it. What is this called?', opts:['A 500 error','A DNS failure','CORS','A timeout'], why:"The browser blocks it until the API allows the origin. Tools such as Postman do not apply this rule."}, ar:{q:'المتصفح بيمنع نداء JavaScript من site-a.com لـ API على site-b.com لأنه الـ API ما بيسمح. شو اسم هاد؟', opts:['خطأ 500','فشل DNS','CORS','انتهاء وقت (Timeout)'], why:"المتصفح بيمنعه لحد ما الـ API يسمح للموقع. أدوات زي Postman ما بتطبق هالقاعدة."}},
      {correct:1, en:{q:'In OWASP API security terms, a user accessing another user\'s data just by changing an ID in the URL is called:', opts:["Security misconfiguration in the gateway",'Broken Object Level Authorization (BOLA)','Mass assignment','Contract testing'], why:"The server checked who you are but not whether the object is yours."}, ar:{q:'بمصطلحات أمان OWASP API، وصول مستخدم لبيانات مستخدم تاني بس بتغيير ID بالرابط اسمه:', opts:["إعدادات أمان غلط بالـ gateway (Security misconfiguration)",'كسر التفويض على مستوى الكائن (BOLA)','التخصيص الجماعي (Mass assignment)','اختبار العقود'], why:"السيرفر تأكد مين إنت، بس ما تأكد إذا هالبيانات إلك."}}
    ])}
  </div>
  <p class="info-note">${T('That was the last API stop. Your certificate covers the whole academy and lives in your','هاي آخر محطة API. شهادتك لكل الأكاديمية موجودة بـ')} <a href="#passport">${T('passport','جواز السفر')}</a>.</p>
  `
}
];

/* =========================================================================
   Downloads — Postman collection + environment, generated to match the labs
   ========================================================================= */
function downloadBlob(filename, obj){
  const blob = new Blob([JSON.stringify(obj, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
}
function pmReq(name, method, url, body, tests){
  const item = {
    name, request:{ method, header: body ? [{key:'Content-Type', value:'application/json'}] : [],
      url:{ raw:url, host:[url] }, body: body ? { mode:'raw', raw: body } : undefined },
    response: []
  };
  if(tests){
    item.event = [{ listen:'test', script:{ type:'text/javascript', exec: tests.split('\\n') } }];
  }
  return item;
}
function downloadCollection(){
  const collection = {
    info:{ name:'API OPS Practice', schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json' },
    item:[
      pmReq('Get a post', 'GET', '{{base_url}}/posts/1', null, 'pm.test("Status code is 200", function () {\\n    pm.expect(pm.response.code).to.equal(200);\\n});'),
      pmReq('Create a post', 'POST', '{{base_url}}/posts', JSON.stringify({title:'Testing from Nablus', body:'My first API OPS request', userId:1}, null, 2),
        'pm.test("Status code is 201", function () {\\n    pm.expect(pm.response.code).to.equal(201);\\n});\\nconst body = pm.response.json();\\npm.environment.set("lastPostId", body.id);'),
      pmReq('Update a post (PATCH)', 'PATCH', '{{base_url}}/posts/1', JSON.stringify({title:'Updated title'}, null, 2),
        'pm.test("Status code is 200", function () {\\n    pm.expect(pm.response.code).to.equal(200);\\n});'),
      pmReq('Delete a post', 'DELETE', '{{base_url}}/posts/1', null,
        'pm.test("Status code is 200", function () {\\n    pm.expect(pm.response.code).to.equal(200);\\n});')
    ]
  };
  downloadBlob('api-ops-collection.json', collection);
}
function downloadEnv(){
  const env = { name:'API OPS Env', values:[
    { key:'base_url', value:'https://jsonplaceholder.typicode.com', enabled:true },
    { key:'lastPostId', value:'1', enabled:true }
  ]};
  downloadBlob('api-ops-env.json', env);
}

Object.assign(window, { switchTab, onMethodChange, sendRequest, runTests, verifyGoal, answerQuiz, matchClick, copyBlock, fillSandbox, downloadCollection, downloadEnv });
QA.packs = QA.packs || {};
QA.packs.api = {
  levels: LEVELS,
  render(host, id){
    const lv = LEVELS.find(l => l.id === id); CUR = id; consoleSeq = 0; qCount = 0; STATE.consoles = {}; matchSelLeft = matchSelRight = null;
    host.className = 'pack-api'; host.innerHTML = lv.render();
  }
};
})();
