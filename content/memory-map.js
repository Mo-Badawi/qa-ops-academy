/* Memory map: seven bilingual "poke the memory" labs.
   Merged from the Data Structure Game; each lab sits inside its matching data structures lesson. */
(function () {
/* ============ language core ============ */
let activeTab = 'array';
function t(ar, en){ return QA.lang() === 'ar' ? ar : en; }

function complexityTable(rows){
  const cls = v => v.includes('1') ? 'good' : v.includes('log') ? 'mid' : 'bad';
  return `<table><tr><th>${t('العملية','Operation')}</th><th>${t('الزمن','Time')}</th></tr>` +
    rows.map(r=>`<tr><td>${r[0]}</td><td><span class="O ${cls(r[1])}">${r[1]}</span></td></tr>`).join('') +
    `</table>`;
}
function useCaseTags(list){
  return `<footer class="usecase"><h3>${t('وين بتستخدمها فعلياً','Where it\'s actually used')}</h3>${list.map(x=>`<span class="tag">${x}</span>`).join('')}</footer>`;
}

let arr = [12, 47, 8, 93];
const baseAddr = 4096;
function buildArray(){
  const panel = document.getElementById('panel-array');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('المصفوفة — خانات متجاورة برقم واحد','Array — adjacent cells, one numbering')}</h2>
      <p>${t('كل عنصر جنب التاني بذاكرة متتالية (العناوين هون رمزية 0x تخيّلية). هاد يعطيك <b>وصول فوري</b> لأي مكان عن طريق الإندكس، بس الإضافة أو الحذف من النص أو البداية بتعمل "إزاحة" لكل الي بعده.',
                    'Every element sits right next to the next one in consecutive memory (the 0x addresses here are illustrative). This gives you <b>instant access</b> to any spot via its index, but inserting or removing from the middle or start "shifts" everything after it.')}</p>
      <div class="memstrip" id="arrStrip"></div>
      <div class="controls">
        <input type="number" id="arrVal" placeholder="${t('قيمة','value')}" aria-label="${t('قيمة','value')}">
        <input type="number" id="arrIdx" placeholder="${t('إندكس (اختياري)','index (optional)')}" aria-label="${t('إندكس (اختياري)','index (optional)')}">
        <button class="op" onclick="arrPush()">${t('إضافة بالنهاية','Push at end')}</button>
        <button class="op" onclick="arrInsert()">${t('إضافة بإندكس','Insert at index')}</button>
        <button class="op danger" onclick="arrPop()">${t('حذف الأخير','Remove last')}</button>
        <button class="op danger" onclick="arrRemove()">${t('حذف بإندكس','Remove at index')}</button>
        <button class="op" onclick="arrAccess()">${t('وصول بإندكس','Access by index')}</button>
      </div>
      <div class="log" id="arrLog">${t('جرّب تضيف قيمة، أو دوّر على إندكس معيّن.','Try adding a value, or look up a specific index.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([
        [t('وصول (Access)','Access'),'O(1)'],
        [t('بحث (Search)','Search'),'O(n)'],
        [t('إضافة بالنهاية','Insert at end'),'O(1)*'],
        [t('إضافة بالبداية/الوسط','Insert at start/middle'),'O(n)'],
        [t('حذف بالبداية/الوسط','Delete at start/middle'),'O(n)'],
      ])}
      <p style="font-size:13px;color:var(--muted);margin-top:6px">${t('* أحياناً O(n) لو احتاجت تكبير المصفوفة (resize)','* Sometimes O(n) if the array needs to resize')}</p>
      ${useCaseTags([
        t('قوائم ثابتة الحجم تقريباً','Roughly fixed-size lists'),
        t('جداول ولوحات (matrix)','Grids and matrices'),
        t('لما بدك وصول سريع بالإندكس','Fast index-based access'),
        t('buffers وتخزين بيانات متسلسلة','Buffers and sequential data')
      ])}
    </div>
  </div>`;
}
function renderArr(hiIdx=-1, newIdx=-1){
  const strip = document.getElementById('arrStrip');
  strip.innerHTML = arr.map((v,i)=>`
    <div class="cell ${i===hiIdx?'hi':''} ${i===newIdx?'new':''}">
      <div class="addr">0x${(baseAddr+i*4).toString(16)}</div>
      <div class="val">${v}</div>
      <div class="addr" style="margin-top:4px;color:var(--violet)">[${i}]</div>
    </div>`).join('');
}
function arrLog(msg){document.getElementById('arrLog').textContent = msg;}
function arrPush(){
  const v = document.getElementById('arrVal').value;
  if(v===''){arrLog(t('لازم تحط قيمة الأول.','Enter a value first.')); return;}
  arr.push(Number(v)); renderArr(-1, arr.length-1);
  arrLog(t(`أضفنا ${v} بالإندكس [${arr.length-1}] — عملية O(1) لأنها بالنهاية.`,`Added ${v} at index [${arr.length-1}] — O(1) since it's at the end.`));
}
function arrInsert(){
  const v = document.getElementById('arrVal').value, idx = Number(document.getElementById('arrIdx').value||0);
  if(v===''){arrLog(t('لازم تحط قيمة.','Enter a value.')); return;}
  if(idx<0||idx>arr.length){arrLog(t('الإندكس برا المدى.','Index out of range.')); return;}
  arr.splice(idx,0,Number(v)); renderArr(-1, idx);
  arrLog(t(`أضفنا ${v} بالإندكس [${idx}] — لاحظ إنه كل العناصر بعده انزاحت مكان: عملية O(n).`,`Added ${v} at index [${idx}] — notice everything after it shifted one spot: O(n).`));
}
function arrPop(){
  if(!arr.length){arrLog(t('المصفوفة فاضية.','Array is empty.')); return;}
  const v = arr.pop(); renderArr();
  arrLog(t(`شلنا ${v} من النهاية — O(1)، ما احتجنا نزحزح شي.`,`Removed ${v} from the end — O(1), nothing needed to shift.`));
}
function arrRemove(){
  const idx = Number(document.getElementById('arrIdx').value||-1);
  if(idx<0||idx>=arr.length){arrLog(t('حدد إندكس صحيح.','Pick a valid index.')); return;}
  const v = arr.splice(idx,1)[0]; renderArr();
  arrLog(t(`شلنا ${v} من الإندكس [${idx}] — كل العناصر بعده رجعت خطوة: O(n).`,`Removed ${v} from index [${idx}] — everything after it shifted back one spot: O(n).`));
}
function arrAccess(){
  const idx = Number(document.getElementById('arrIdx').value||-1);
  if(idx<0||idx>=arr.length){arrLog(t('حدد إندكس صحيح.','Pick a valid index.')); return;}
  renderArr(idx);
  arrLog(t(`arr[${idx}] = ${arr[idx]} — وصول مباشر O(1)، ما احتجنا نمر عالعناصر التانية.`,`arr[${idx}] = ${arr[idx]} — direct access O(1), no need to pass through other elements.`));
}

/* ================= LINKED LIST ================= */
let list = [{v:5,a:'0x9a2'},{v:19,a:'0x1f4'},{v:3,a:'0xc71'}];
function buildLinkedList(){
  const panel = document.getElementById('panel-linkedlist');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('اللستة المترابطة — كل خانة بتعرف وين اللي بعدها بس','Linked List — each cell only knows the next one')}</h2>
      <p>${t('العناصر مش لازم تكون جنب بعض بالذاكرة؛ كل عقدة (node) فيها قيمة + مؤشر (pointer) لمكان العقدة التالية. هيك الإضافة أو الحذف من البداية سريعة جداً، بس ما تقدر توصل لعنصر بالنص إلا بالمشي من الأول.',
                    'Elements don\'t have to sit next to each other in memory; each node holds a value + a pointer to the next node\'s location. This makes inserting or removing from the start very fast, but you can\'t reach a middle element without walking from the beginning.')}</p>
      <div class="memstrip" id="llStrip"></div>
      <div class="controls">
        <input type="number" id="llVal" placeholder="${t('قيمة','value')}" aria-label="${t('قيمة','value')}">
        <button class="op" onclick="llAddHead()">${t('إضافة بالبداية (head)','Add at head')}</button>
        <button class="op" onclick="llAddTail()">${t('إضافة بالنهاية (tail)','Add at tail')}</button>
        <button class="op danger" onclick="llRemoveHead()">${t('حذف الأول','Remove head')}</button>
        <input type="number" id="llSearch" placeholder="${t('دوّر عن قيمة','search value')}" aria-label="${t('دوّر عن قيمة','search value')}">
        <button class="op" onclick="llSearch()">${t('بحث','Search')}</button>
      </div>
      <div class="log" id="llLog">${t('لاحظ إن العناوين مبعثرة — مش متسلسلة متل المصفوفة.','Notice the addresses are scattered — not sequential like the array.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([
        [t('إضافة/حذف من البداية','Insert/delete at start'),'O(1)'],
        [t('إضافة/حذف من النهاية','Insert/delete at end'),'O(n) *'],
        [t('وصول/بحث بالنص','Access/search in middle'),'O(n)'],
      ])}
      <p style="font-size:13px;color:var(--muted);margin-top:6px">${t('* O(1) لو محتفظين بمؤشر tail بالإضافة','* O(1) if a tail pointer is kept')}</p>
      ${useCaseTags([
        t('Undo/Redo وقوائم تشغيل','Undo/Redo and play queues'),
        t('تنفيذ Stack و Queue من تحت','Implementing Stack/Queue internally'),
        t('لما الإضافة/الحذف من البداية كتير صايرة','Frequent inserts/deletes at the start'),
        t('بيانات ما بتعرف حجمها مسبقاً','Data with unknown size upfront')
      ])}
    </div>
  </div>`;
}
function renderLL(hiIdx=-1,newIdx=-1){
  const strip = document.getElementById('llStrip');
  let html='';
  list.forEach((n,i)=>{
    html += `<div class="cell ${i===hiIdx?'hi':''} ${i===newIdx?'new':''}">
      <div class="addr">${n.a}</div><div class="val">${n.v}</div>
      <div class="addr" style="margin-top:4px;color:var(--violet)">${t('عقدة','node')}</div></div>`;
    if(i<list.length-1) html += `<div class="arrow">${QA.lang()==='ar'?'←':'→'}</div>`;
  });
  html += `<div class="arrow">${list.length? (QA.lang()==='ar'?'← NULL':'→ NULL') : 'NULL'}</div>`;
  strip.innerHTML = html;
}
function llLog(m){document.getElementById('llLog').textContent=m;}
function rndAddr(){return '0x'+Math.floor(Math.random()*0xfff).toString(16).padStart(3,'0');}
function llAddHead(){
  const v=document.getElementById('llVal').value; if(v==='')return llLog(t('حط قيمة الأول.','Enter a value first.'));
  list.unshift({v:Number(v), a:rndAddr()}); renderLL(-1,0);
  llLog(t(`أضفنا ${v} كـ head جديد — بس غيّرنا مؤشر واحد، O(1).`,`Added ${v} as the new head — we only changed one pointer, O(1).`));
}
function llAddTail(){
  const v=document.getElementById('llVal').value; if(v==='')return llLog(t('حط قيمة الأول.','Enter a value first.'));
  list.push({v:Number(v), a:rndAddr()}); renderLL(-1,list.length-1);
  llLog(t(`أضفنا ${v} بالنهاية — لو ما عنا مؤشر tail كان لازم نمشي كل اللستة الأول: O(n).`,`Added ${v} at the end — without a tail pointer we'd have to walk the whole list first: O(n).`));
}
function llRemoveHead(){
  if(!list.length) return llLog(t('اللستة فاضية.','List is empty.'));
  const n=list.shift(); renderLL();
  llLog(t(`شلنا ${n.v} من البداية — بس فكّينا مؤشر واحد، O(1).`,`Removed ${n.v} from the start — just detached one pointer, O(1).`));
}
function llSearch(){
  const v=Number(document.getElementById('llSearch').value);
  const idx=list.findIndex(n=>n.v===v);
  renderLL(idx);
  llLog(idx===-1? t(`ما لقينا ${v} — مشينا كل اللستة (O(n)) ورجعنا خالين.`,`Couldn't find ${v} — walked the whole list (O(n)) and came back empty.`)
                : t(`لقينا ${v} بعد ما مشينا ${idx+1} عقدة — بحث خطي O(n).`,`Found ${v} after walking ${idx+1} node(s) — linear search O(n).`));
}

/* ================= STACK ================= */
let stack=[3,7,2];
function buildStack(){
  const panel = document.getElementById('panel-stack');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('المكدّس — آخر واحد فوق، بيطلع هو الأول (LIFO)','Stack — last one in comes out first (LIFO)')}</h2>
      <p>${t('فكّر فيه صحن أطباق: بتحط الطبق الجديد فوق، وبتاخد من فوق. ما تقدر توصل لأي طبق بالنص من دون ما تشيل الي فوقه.',
                    'Think of a stack of plates: you place the new plate on top, and take from the top. You can\'t reach a plate in the middle without removing the ones above it.')}</p>
      <div id="stkViz" style="display:flex;flex-direction:column-reverse;align-items:center;gap:6px;min-height:220px;justify-content:flex-start;padding-top:10px;"></div>
      <div class="controls" style="justify-content:center">
        <input type="number" id="stkVal" placeholder="${t('قيمة','value')}" aria-label="${t('قيمة','value')}">
        <button class="op" onclick="stkPush()">Push ⬆</button>
        <button class="op danger" onclick="stkPop()">Pop ⬇</button>
        <button class="op" onclick="stkPeek()">Peek </button>
      </div>
      <div class="log" id="stkLog">${t('جرّب تضيف وتشيل — راقب إنه دايماً من نفس الطرف.','Try pushing and popping — notice it\'s always from the same end.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([['Push','O(1)'],['Pop','O(1)'],['Peek','O(1)'],[t('بحث بالنص','Search in middle'),'O(n)']])}
      ${useCaseTags([
        t('Undo بالمحررات','Undo in editors'),
        t('تقييم التعابير الرياضية','Evaluating math expressions'),
        t('Call Stack بلغات البرمجة','The call stack in programming languages'),
        t('خوارزمية DFS بالغرافات','DFS traversal in graphs'),
        t('زر الرجوع بالمتصفح','Browser back button')
      ])}
    </div>
  </div>`;
}
function renderStack(){
  const v=document.getElementById('stkViz');
  v.innerHTML = stack.map((x,i)=>`<div class="cell ${i===stack.length-1?'hi':''}" style="width:120px">
    <div class="addr">${i===stack.length-1?t('⬅ فوق','⬅ top'):''}</div><div class="val">${x}</div></div>`).join('');
}
function stkLog(m){document.getElementById('stkLog').textContent=m;}
function stkPush(){
  const v=document.getElementById('stkVal').value; if(v==='')return stkLog(t('حط قيمة.','Enter a value.'));
  stack.push(Number(v)); renderStack(); stkLog(t(`Push(${v}) — صار فوق الكوم، top الجديد.`,`Push(${v}) — now on top, the new top.`));
}
function stkPop(){
  if(!stack.length) return stkLog(t('المكدّس فاضي.','Stack is empty.'));
  const v=stack.pop(); renderStack(); stkLog(t(`Pop() رجّع ${v} — كان هو آخر شي انضاف (LIFO).`,`Pop() returned ${v} — it was the last thing added (LIFO).`));
}
function stkPeek(){
  if(!stack.length) return stkLog(t('المكدّس فاضي.','Stack is empty.'));
  stkLog(t(`Peek() = ${stack[stack.length-1]} — بس نظرنا عليه، ما شلناه.`,`Peek() = ${stack[stack.length-1]} — just looked, didn't remove it.`));
}

/* ================= QUEUE ================= */
let q=[5,9,1];
function buildQueue(){
  const panel = document.getElementById('panel-queue');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('الطابور — أول واحد دخل، هو أول واحد بيطلع (FIFO)','Queue — first one in is the first one out (FIFO)')}</h2>
      <p>${t('متل طابور الكاشير: بتدخل من الآخر وبتطلع من الأول. ولا حدا بيتخطى دوره.','Like a checkout line: you join at the back and leave from the front. No one skips their turn.')}</p>
      <div class="memstrip" id="qViz"></div>
      <div class="controls">
        <input type="number" id="qVal" placeholder="${t('قيمة','value')}" aria-label="${t('قيمة','value')}">
        <button class="op" onclick="qEnqueue()">${t('Enqueue (دخول)','Enqueue')}</button>
        <button class="op danger" onclick="qDequeue()">${t('Dequeue (خروج)','Dequeue')}</button>
      </div>
      <div class="log" id="qLog">${t('الداخل الجديد بيروح آخر الطابور دايماً.','A new arrival always goes to the back of the line.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([['Enqueue','O(1)'],['Dequeue','O(1)'],['Peek','O(1)'],[t('بحث بالنص','Search in middle'),'O(n)']])}
      ${useCaseTags([
        t('جدولة المهام (task scheduling)','Task scheduling'),
        t('طابور الطباعة','Print queues'),
        t('خوارزمية BFS بالغرافات','BFS traversal in graphs'),
        t('معالجة الطلبات بالسيرفرات','Request handling on servers'),
        t('buffer بالبث المباشر','Live-streaming buffers')
      ])}
    </div>
  </div>`;
}
function renderQueue(){
  const v=document.getElementById('qViz');
  v.innerHTML = q.map((x,i)=>`<div class="cell ${i===0?'hi':''}">
    <div class="addr">${i===0?t('أول','front'):i===q.length-1?t('آخر','rear'):''}</div><div class="val">${x}</div></div>`).join('');
}
function qLog(m){document.getElementById('qLog').textContent=m;}
function qEnqueue(){
  const v=document.getElementById('qVal').value; if(v==='')return qLog(t('حط قيمة.','Enter a value.'));
  q.push(Number(v)); renderQueue(); qLog(t(`Enqueue(${v}) — دخل من آخر الطابور.`,`Enqueue(${v}) — joined at the back of the line.`));
}
function qDequeue(){
  if(!q.length) return qLog(t('الطابور فاضي.','Queue is empty.'));
  const v=q.shift(); renderQueue(); qLog(t(`Dequeue() رجّع ${v} — كان أول واحد فش (FIFO).`,`Dequeue() returned ${v} — it was first in line (FIFO).`));
}

/* ================= HASH TABLE ================= */
const HSIZE=7;
let buckets = Array.from({length:HSIZE},()=>[]);
function hashKey(key){
  let h=0; for(const c of String(key)) h += c.charCodeAt(0);
  return h % HSIZE;
}
['name','age','city'].forEach(k=>buckets[hashKey(k)].push([k, k==='name'?'"badawi"':k==='age'?'27':'"nablus"']));
function buildHash(){
  const panel = document.getElementById('panel-hash');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('جدول التجزئة — دالة رياضية بتحدد وين تروح القيمة','Hash Table — a math function decides where a value goes')}</h2>
      <p>${t('كل مفتاح (key) بيمر على دالة hash بترجع رقم "دلو" (bucket). لو مفتاحين وقعوا بنفس الدلو (تصادم/collision) بيترصّوا وراء بعض بقائمة صغيرة جوا الدلو.',
                    'Each key passes through a hash function that returns a "bucket" number. If two keys land in the same bucket (a collision) they queue up together in a small list inside that bucket.')}</p>
      <div id="hashViz"></div>
      <div class="controls">
        <input type="text" id="hKey" placeholder="key" aria-label="key" style="width:100px">
        <input type="text" id="hVal" placeholder="value" aria-label="value" style="width:100px">
        <button class="op" onclick="hInsert()">${t('إضافة','Insert')}</button>
        <button class="op" onclick="hLookup()">${t('بحث بالـ key','Lookup by key')}</button>
        <button class="op danger" onclick="hDelete()">${t('حذف','Delete')}</button>
      </div>
      <div class="log" id="hLog">${t('جرّب تضيف مفاتيح متل: name, age, city، أو أي شي وشوف وين بتوقع.','Try adding keys like: name, age, city, or anything — see where they land.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([[t('إضافة (Insert)','Insert'),'O(1)*'],[t('بحث (Lookup)','Lookup'),'O(1)*'],[t('حذف (Delete)','Delete'),'O(1)*']])}
      <p style="font-size:13px;color:var(--muted);margin-top:6px">${t('* بالمعدّل (average). أسوأ حالة كل شي بنفس الدلو = O(n)','* On average. Worst case (everything in one bucket) = O(n)')}</p>
      ${useCaseTags([
        t('قواميس ومعاجم (dictionaries)','Dictionaries and maps'),
        t('كاش (caching)','Caching'),
        t('فهرسة قواعد البيانات','Database indexing'),
        t('تتبع عناصر مكررة (Set)','Tracking duplicates (Set)'),
        t('تخزين إعدادات key-value','Key-value config storage')
      ])}
    </div>
  </div>`;
}
function renderHash(hiBucket=-1){
  const v=document.getElementById('hashViz');
  v.innerHTML = buckets.map((b,i)=>`
    <div class="bucket-row">
      <div class="bucket-idx" style="${i===hiBucket?'color:var(--mint);font-weight:700':''}">${i}</div>
      <div class="bucket">${b.length? b.map(([k,val])=>`<div class="kv"><span class="k">${k}</span>: <span class="v">${val}</span></div>`).join(''):`<span style="color:var(--muted);font-family:var(--mono);font-size:13px">${t('فاضي','empty')}</span>`}</div>
    </div>`).join('');
}
function hLog(m){document.getElementById('hLog').textContent=m;}
function hInsert(){
  const k=document.getElementById('hKey').value, val=document.getElementById('hVal').value;
  if(!k) return hLog(t('لازم مفتاح.','A key is required.'));
  const idx=hashKey(k);
  const existing = buckets[idx].find(p=>p[0]===k);
  if(existing) existing[1]=val||'true'; else buckets[idx].push([k,val||'true']);
  renderHash(idx);
  hLog(t(`hash("${k}") = ${idx} → راحت للدلو رقم ${idx}. ${buckets[idx].length>1?'صار في تصادم بهاد الدلو.':''}`,
         `hash("${k}") = ${idx} → landed in bucket ${idx}. ${buckets[idx].length>1?'A collision happened in this bucket.':''}`));
}
function hLookup(){
  const k=document.getElementById('hKey').value; if(!k) return hLog(t('حط مفتاح.','Enter a key.'));
  const idx=hashKey(k); renderHash(idx);
  const found=buckets[idx].find(p=>p[0]===k);
  hLog(found? t(`لقينا "${k}" بالدلو ${idx} مباشرة — ما احتجنا نمر على باقي الجدول.`,`Found "${k}" directly in bucket ${idx} — no need to scan the rest of the table.`)
            : t(`"${k}" مش موجود بالدلو ${idx}.`,`"${k}" isn't in bucket ${idx}.`));
}
function hDelete(){
  const k=document.getElementById('hKey').value; if(!k) return hLog(t('حط مفتاح.','Enter a key.'));
  const idx=hashKey(k); const before=buckets[idx].length;
  buckets[idx]=buckets[idx].filter(p=>p[0]!==k); renderHash(idx);
  hLog(before>buckets[idx].length? t(`حذفنا "${k}" من الدلو ${idx}.`,`Deleted "${k}" from bucket ${idx}.`)
                                   : t(`"${k}" ما كان موجود أصلاً.`,`"${k}" wasn't there.`));
}

/* ================= BST TREE ================= */
let root=null;
function bstInsert(node,v){
  if(!node) return {v, left:null, right:null};
  if(v<node.v) node.left=bstInsert(node.left,v);
  else if(v>node.v) node.right=bstInsert(node.right,v);
  return node;
}
[50,30,70,20,40,60,80].forEach(v=>root=bstInsert(root,v));
function buildTree(){
  const panel = document.getElementById('panel-tree');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('شجرة البحث الثنائية — كل عقدة بتفرّق يمين ويسار','Binary Search Tree — every node splits left and right')}</h2>
      <p>${t('كل عقدة إلها ابنين: الصغير عن قيمتها بيروح شمال، الأكبر بيروح يمين. هيك البحث بيصير متل "خمّن الرقم" — بكل خطوة بتلغي نص الاحتمالات تقريباً.',
                    'Every node has two children: smaller values go left, bigger values go right. Search becomes like "guess the number" — each step roughly cuts the possibilities in half.')}</p>
      <svg id="treeSvg" viewBox="0 0 600 260"></svg>
      <div class="controls">
        <input type="number" id="tVal" placeholder="${t('قيمة','value')}" aria-label="${t('قيمة','value')}">
        <button class="op" onclick="tInsert()">${t('إضافة','Insert')}</button>
        <input type="number" id="tSearch" placeholder="${t('دوّر عن قيمة','search value')}" aria-label="${t('دوّر عن قيمة','search value')}">
        <button class="op" onclick="tSearch()">${t('بحث','Search')}</button>
      </div>
      <div class="log" id="tLog">${t('شجرة متوازنة تقريباً بحدود log(n) خطوة للوصول لأي عنصر.','A roughly balanced tree takes about log(n) steps to reach any element.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص (بشجرة متوازنة)','Properties (balanced tree)')}</h3>
      ${complexityTable([[t('بحث (Search)','Search'),'O(log n)'],[t('إضافة (Insert)','Insert'),'O(log n)'],[t('حذف (Delete)','Delete'),'O(log n)']])}
      <p style="font-size:13px;color:var(--muted);margin-top:6px">${t('لو الشجرة "غير متوازنة" (كل عنصر بس يمين مثلاً) بتصير فعلياً لستة مترابطة: O(n)','If the tree is "unbalanced" (e.g. everything to the right) it degrades into a linked list: O(n)')}</p>
      ${useCaseTags([
        t('قواعد البيانات (B-Trees/Indexes)','Databases (B-Trees/Indexes)'),
        t('الفهرسة والترتيب المستمر','Indexing and continuous ordering'),
        t('Autocomplete بمحركات البحث','Search-engine autocomplete'),
        t('ضغط الملفات (Huffman)','File compression (Huffman)')
      ])}
    </div>
  </div>`;
}
function treeLayout(node,x,y,dx,depth=0,positions={}){
  if(!node) return positions;
  positions[node.v]={x,y,node};
  if(node.left) treeLayout(node.left, x-dx, y+60, dx/1.7, depth+1, positions);
  if(node.right) treeLayout(node.right, x+dx, y+60, dx/1.7, depth+1, positions);
  return positions;
}
function renderTree(hiPath=[]){
  const svg=document.getElementById('treeSvg');
  const pos = treeLayout(root,300,30,140);
  let edges='', nodes='';
  function walk(n){
    if(!n) return;
    const p=pos[n.v];
    if(n.left){const c=pos[n.left.v]; edges+=`<line class="edge ${hiPath.includes(n.v)&&hiPath.includes(n.left.v)?'hi':''}" x1="${p.x}" y1="${p.y}" x2="${c.x}" y2="${c.y}"/>`; walk(n.left);}
    if(n.right){const c=pos[n.right.v]; edges+=`<line class="edge ${hiPath.includes(n.v)&&hiPath.includes(n.right.v)?'hi':''}" x1="${p.x}" y1="${p.y}" x2="${c.x}" y2="${c.y}"/>`; walk(n.right);}
  }
  walk(root);
  Object.values(pos).forEach(({x,y,node})=>{
    nodes+=`<circle class="node-circle ${hiPath.includes(node.v)?'hi':''}" cx="${x}" cy="${y}" r="20"/><text class="node-text" x="${x}" y="${y+5}">${node.v}</text>`;
  });
  svg.innerHTML = edges+nodes;
}
function tLog(m){document.getElementById('tLog').textContent=m;}
function tInsert(){
  const v=Number(document.getElementById('tVal').value);
  if(isNaN(v)) return tLog(t('حط رقم.','Enter a number.'));
  let path=[]; let n=root;
  while(n){path.push(n.v); if(v<n.v){if(!n.left)break; n=n.left;} else if(v>n.v){if(!n.right)break; n=n.right;} else break;}
  root = root? bstInsert(root,v) : {v,left:null,right:null};
  renderTree(path);
  tLog(t(`أضفنا ${v} — نزلنا ${path.length} خطوة بالشجرة لنلاقي مكانها الصح.`,`Added ${v} — walked down ${path.length} step(s) to find its correct spot.`));
}
function tSearch(){
  const v=Number(document.getElementById('tSearch').value);
  let path=[]; let n=root; let found=false;
  while(n){path.push(n.v); if(v===n.v){found=true;break;} n = v<n.v? n.left : n.right;}
  renderTree(path);
  tLog(found? t(`لقينا ${v} بعد ${path.length} خطوة فقط — O(log n).`,`Found ${v} after just ${path.length} step(s) — O(log n).`)
            : t(`${v} مش موجود — دورنا ${path.length} خطوة ووصلنا لطرف الشجرة.`,`${v} isn't in the tree — searched ${path.length} step(s) and hit a dead end.`));
}

/* ================= GRAPH ================= */
const gnodes = {A:[300,40], B:[150,120], C:[450,120], D:[80,220], E:[300,220], F:[520,220]};
let gedges = [['A','B'],['A','C'],['B','D'],['B','E'],['C','F'],['C','E']];
function buildGraph(){
  const panel = document.getElementById('panel-graph');
  panel.innerHTML = `
  <div class="grid">
    <div class="card">
      <h2>${t('الغراف — عناصر مربوطة بعلاقات بأي شكل، مو بس أب وابن','Graph — nodes linked by any relationship, not just parent-child')}</h2>
      <p>${t('الغراف أعم بنية: عقد (nodes) وحواف (edges) بينهم بأي ترتيب. فكر فيه شبكة أصدقاء أو خريطة طرق — مو بالضرورة في "أعلى" و"أسفل" متل الشجرة.',
                    'The graph is the most general structure: nodes and edges between them in any arrangement. Think of a friend network or a road map — there\'s no strict "top" and "bottom" like a tree.')}</p>
      <svg id="graphSvg" viewBox="0 0 600 260"></svg>
      <div class="controls">
        <select id="gStart" aria-label="${t('البداية','start node')}">
          ${Object.keys(gnodes).map(n=>`<option value="${n}">${n}</option>`).join('')}
        </select>
        <button class="op" onclick="gBFS()">${t('تشغيل BFS (بالعرض)','Run BFS (breadth-first)')}</button>
        <button class="op" onclick="gDFS()">${t('تشغيل DFS (بالعمق)','Run DFS (depth-first)')}</button>
      </div>
      <div class="log" id="gLog">${t('شغّل BFS أو DFS من أي عقدة وشوف ترتيب الزيارة يتغيّر باختلاف الاستراتيجية.','Run BFS or DFS from any node and watch the visit order change with the strategy.')}</div>
    </div>
    <div class="card">
      <h3>${t('الخصائص','Properties')}</h3>
      ${complexityTable([[t('اجتياز (Traversal) BFS/DFS','Traversal BFS/DFS'),'O(V + E)'],[t('بحث عن حافة','Edge lookup'),'O(V)'],[t('إضافة عقدة','Add node'),'O(1)']])}
      <p style="font-size:13px;color:var(--muted);margin-top:6px">${t('V = عدد العقد، E = عدد الحواف (العلاقات)','V = number of nodes, E = number of edges (relationships)')}</p>
      ${useCaseTags([
        t('خرائط GPS وأقصر طريق','GPS maps and shortest paths'),
        t('شبكات التواصل الاجتماعي','Social networks'),
        t('أنظمة التوصية','Recommendation systems'),
        t('شبكات الحاسوب والراوتينغ','Computer networks and routing'),
        t('جدولة المهام المترابطة','Dependent-task scheduling')
      ])}
    </div>
  </div>`;
}
function gAdj(n){
  const out=new Set();
  gedges.forEach(([a,b])=>{ if(a===n) out.add(b); if(b===n) out.add(a); });
  return [...out];
}
function renderGraph(order=[], currentIdx=-1){
  const svg=document.getElementById('graphSvg');
  let e='', n='';
  gedges.forEach(([a,b])=>{
    const [x1,y1]=gnodes[a], [x2,y2]=gnodes[b];
    e+=`<line class="edge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  });
  Object.entries(gnodes).forEach(([k,[x,y]])=>{
    const visited = order.slice(0,currentIdx+1).includes(k);
    n+=`<circle class="node-circle ${visited?'hi':''}" cx="${x}" cy="${y}" r="20"/><text class="node-text" x="${x}" y="${y+5}">${k}</text>`;
  });
  svg.innerHTML = e+n;
}
function gLog(m){document.getElementById('gLog').textContent=m;}
function gAnimate(order, label){
  renderGraph(order,-1);
  order.forEach((_,i)=>setTimeout(()=>{
    renderGraph(order,i);
    gLog(`${label}: ${order.slice(0,i+1).join(' → ')}`);
  }, i*500));
}
function gBFS(){
  const start=document.getElementById('gStart').value;
  let visited=new Set([start]), queue=[start], order=[];
  while(queue.length){
    const cur=queue.shift(); order.push(cur);
    gAdj(cur).forEach(nb=>{if(!visited.has(nb)){visited.add(nb); queue.push(nb);}});
  }
  gAnimate(order, t('BFS (طابور)','BFS (queue)'));
}
function gDFS(){
  const start=document.getElementById('gStart').value;
  let visited=new Set(), order=[];
  (function dfs(n){ if(visited.has(n))return; visited.add(n); order.push(n); gAdj(n).forEach(dfs); })(start);
  gAnimate(order, t('DFS (مكدّس/تكرار)','DFS (stack/recursion)'));
}

/* ================= QUIZ ================= */
const questions = [
  {ar:{q:'بدك تخزن قائمة عناصر وبتحتاج توصل لأي عنصر فيها بسرعة عن طريق رقمه (index). أفضل خيار؟', opts:['Array','Linked List','Graph'], why:'المصفوفة بتعطي وصول O(1) لأي إندكس لأن الخانات متجاورة بالذاكرة.'},
   en:{q:'You need to store a list and quickly reach any element by its index number. Best choice?', opts:['Array','Linked List','Graph'], why:'An array gives O(1) access to any index because the cells are adjacent in memory.'}, correct:0},
  {ar:{q:'شو بنية المعطيات المناسبة لتنفيذ خاصية "تراجع" (Undo) بمحرر نصوص؟', opts:['Queue','Stack','Hash Table'], why:'آخر عملية سويتها هي أول وحدة لازم تترجع (LIFO) — هاد بالضبط سلوك الـ Stack.'},
   en:{q:'Which data structure fits implementing "Undo" in a text editor?', opts:['Queue','Stack','Hash Table'], why:"The last action you did should be the first one undone (LIFO) — exactly how a Stack behaves."}, correct:1},
  {ar:{q:'بدك تعالج طلبات المستخدمين بالترتيب اللي وصلوا فيه (أول واحد طلب، أول واحد ينخدم). أنسب بنية؟', opts:['Stack','Tree','Queue'], why:'FIFO — أول داخل أول خارج، وهاد بالضبط تعريف الـ Queue.'},
   en:{q:'You need to process requests in the order they arrived (first request, first served). Best structure?', opts:['Stack','Tree','Queue'], why:'FIFO — first in, first out — that\'s exactly the definition of a Queue.'}, correct:2},
  {ar:{q:'ليش الإضافة أو الحذف من بداية Linked List أسرع من بداية Array؟', opts:['لأن اللستة أصغر بالحجم','لأنه بس بنغيّر مؤشر واحد بدل ما نزحزح كل العناصر','لأن اللستة مرتبة تلقائياً'], why:'بالمصفوفة، الإضافة بالبداية بتوجب إزاحة كل عنصر خطوة، أما باللستة بس بنعيد توجيه مؤشر.'},
   en:{q:'Why is inserting/deleting at the start of a Linked List faster than at the start of an Array?', opts:['Because the list is smaller in size','Because we only change one pointer instead of shifting every element','Because the list is automatically sorted'], why:"In an array, inserting at the start shifts every element one step; in a linked list we just redirect one pointer."}, correct:1},
  {ar:{q:'ليش ممكن يصير "تصادم" (collision) بجدول التجزئة (Hash Table)؟', opts:['لأن الجدول امتلأ بالكامل','لأن مفتاحين مختلفين طلعت نفس نتيجة دالة الـ hash',"لأنه قيمتين انضافوا عالجدول بنفس اللحظة بالضبط"], why:'دالة الـ hash ممكن تعطي نفس الرقم لمفتاحين مختلفين — هاد اسمه تصادم، وبنعالجه بقائمة جوا كل دلو.'},
   en:{q:'Why can a "collision" happen in a Hash Table?', opts:['Because the table is completely full','Because two different keys produced the same hash function result',"Because two values were added to the table at the same moment in time"], why:'The hash function can map two different keys to the same number — that\'s a collision, handled with a small list inside each bucket.'}, correct:1},
  {ar:{q:'شجرة البحث الثنائية (BST) بتوصلك للعنصر بزمن O(log n) بدل O(n) — ليش؟', opts:["لأنها بتخلي العناصر اللي انستخدمت آخر إشي قريبة من الجذر",'لأنها مرتبة بس مو منطقياً','لأنه بكل خطوة عم تلغي نص العناصر المحتملة (يمين أو شمال)'], why:'متل لعبة "خمّن الرقم": كل مقارنة بتلغي نص الاحتمالات — هيك log n خطوة تكفي بدل ما نفحص الكل.'},
   en:{q:'A BST reaches an element in O(log n) instead of O(n) — why?', opts:["Because it keeps the elements that were used most recently close to the root",'Because it\'s sorted, but not logically','Because each step eliminates half the remaining candidates (left or right)'], why:'Like "guess the number": each comparison cuts the possibilities in half — so log n steps suffice instead of checking everything.'}, correct:2},
  {ar:{q:'الفرق الجوهري بين الشجرة (Tree) والغراف (Graph)؟', opts:['الشجرة نوع خاص من الغراف بدون دورات (cycles) وبعلاقة أب-ابن واضحة','ما في فرق، نفس الشي',"الشجرة بتخزن العقد بمصفوفة، والغراف دايماً بيستخدم linked lists"], why:'كل شجرة هي غراف، بس مو كل غراف شجرة — الغراف أعم وبيسمح بعلاقات ودورات حرة أكتر.'},
   en:{q:'What\'s the core difference between a Tree and a Graph?', opts:['A tree is a special graph with no cycles and a clear parent-child relationship','No difference, they\'re the same thing',"A tree stores its nodes in an array, while a graph always uses linked lists for them"], why:'Every tree is a graph, but not every graph is a tree — a graph is more general and allows free relationships and cycles.'}, correct:0},
  {ar:{q:'بدك تبني نظام "كاش" (cache) يخزن نتائج ويرجعها بسرعة فائقة بالمفتاح. أنسب بنية؟', opts:['Hash Table','Queue','Linked List'], why:'جدول التجزئة بيعطي وصول وإضافة وحذف بمتوسط O(1) عن طريق المفتاح — بالضبط اللي بدنا ياه بالكاش.'},
   en:{q:'You\'re building a "cache" that stores results and returns them super fast by key. Best structure?', opts:['Hash Table','Queue','Linked List'], why:'A hash table gives average O(1) access, insert, and delete by key — exactly what a cache needs.'}, correct:0},
];

Object.assign(window, { arrAccess, arrInsert, arrPop, arrPush, arrRemove, gBFS, gDFS, hDelete, hInsert, hLookup, llAddHead, llAddTail, llRemoveHead, llSearch, qDequeue, qEnqueue, stkPeek, stkPop, stkPush, tInsert, tSearch });
const BUILD = { array: buildArray, linkedlist: buildLinkedList, stack: buildStack, queue: buildQueue, hash: buildHash, tree: buildTree, graph: buildGraph };
QA.packs = QA.packs || {};
QA.packs.memory = { questions, render(host, id){ host.className = 'pack-mem'; host.innerHTML = '<section id="panel-' + id + '"></section>'; BUILD[id](); } };
})();
