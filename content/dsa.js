/* Data structures for testers: 21 lessons and 21 step-by-step visualizers.
   Merged from "Data Structures: Zero to Hero"; quizzes and progress now use the shared engine. */
(function () {
/* ================= Utilities ================= */
const {$,$$}=QA;
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const C=(code)=>'<pre class="code" dir="ltr"><code>'+esc(code.replace(/^\n/,'').replace(/\s+$/,''))+'</code></pre>';
const T=(head,rows)=>'<div class="tw"><table><thead><tr>'+head.map(h=>(h?'<th scope="col">'+h+'</th>':'<td></td>')).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const noop=()=>{};

/* ================= Shared drawing helpers ================= */
const cell=(v,cls='',sub='')=>'<div class="cw"><div class="cell '+cls+'">'+(v===undefined||v===null?'':esc(v))+'</div>'+(sub!==''?'<div class="sub">'+sub+'</div>':'')+'</div>';
const rc=(inner,sm)=>'<div class="rc'+(sm?' sm':'')+'">'+inner+'</div>';
const lab=t=>'<div class="lab">'+t+'</div>';
const DEFS='<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" class="ahd"/></marker><marker id="ahb" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" class="ahb"/></marker><marker id="ahr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" class="ahr"/></marker></defs>';
const arrow=(x1,y1,x2,y2,c='')=>'<line class="ln '+c+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#ah'+(c==='b'?'b':c==='r'?'r':'')+')"/>';
const svg=(w,h,inner)=>'<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="Diagram">'+DEFS+inner+'</svg>';
const txt=(x,y,s,c='t')=>'<text class="'+c+'" x="'+x+'" y="'+y+'">'+esc(s)+'</text>';

/* ================= Animation engine =================
   Every visualizer is a definition object:
     init()            -> fresh state
     draw(state, hl)   -> HTML string for the stage
     status(state)     -> {label:value} for the live status panel
     ops[name]         -> {label, args:[[name,default]...], code:[lines], big, run(state,args,F)}
   run() mutates the state step by step and calls F(narration, codeLine, highlight)
   after every visible change; F snapshots the picture, so stepping backwards is free. */
const VIZ={};
const ACTIVE=[];
function stopAll(){ACTIVE.forEach(f=>f());ACTIVE.length=0}
const SPEEDS=[0.25,0.5,1,2,4];

function mountViz(host,id){
  const def=VIZ[id]; if(!def){host.textContent='Visualizer missing: '+id;return}
  let s=def.init(), frames=[], i=0, timer=null, sp=2, cur=Object.keys(def.ops)[0];
  const uid='v'+Math.random().toString(36).slice(2,7);
  host.className='viz';
  host.innerHTML=
   '<div class="viz-h">'+def.title+'</div>'+
   '<div class="ctl"><label>Operation<select data-op>'+Object.entries(def.ops).map(([k,o])=>'<option value="'+k+'">'+o.label+'</option>').join('')+'</select></label><span data-args style="display:contents"></span>'+
   '<button class="btn pri" data-run>Run</button><button class="btn" data-fresh title="Restore the starting data">New data</button></div>'+
   '<div class="legend"><span><i style="border-color:var(--gbd);background:var(--gbg)"></i>active / compared</span><span><i style="border-color:var(--rbd);background:var(--rbg)"></i>removed</span><span><i style="border-color:var(--ybd);background:var(--ybg)"></i>moving / shifting</span><span><i style="border-color:var(--bbd);background:var(--bbg)"></i>pointer / done</span><span><i style="border-color:var(--ebd);border-style:dashed"></i>empty</span></div>'+
   '<div class="stage" data-stage></div><div class="narr" role="status" aria-live="polite" data-narr></div>'+
   '<div class="split"><div class="pc" data-code aria-label="Pseudocode"></div><dl class="st" data-st></dl></div>'+
   '<div class="tools"><button class="btn" data-a="reset" aria-label="Reset to first step">⏮</button><button class="btn" data-a="back" aria-label="Step back">◀</button><button class="btn pri" data-a="play" aria-label="Play or pause" style="min-width:74px">▶ Play</button><button class="btn" data-a="fwd" aria-label="Step forward">▶|</button>'+
   '<label>Speed <input type="range" min="0" max="4" step="1" value="2" data-sp aria-label="Speed"> <b data-spl>1×</b></label><span class="cnt" data-cnt></span></div>'+
   '<details><summary>Text transcript of every step</summary><ol data-tr></ol></details>';
  const q=k=>host.querySelector('[data-'+k+']');
  const stage=q('stage'),narr=q('narr'),codeEl=q('code'),stEl=q('st'),cnt=q('cnt'),tr=q('tr'),playB=host.querySelector('[data-a=play]'),argsEl=q('args');
  const parse=v=>{v=v.trim();return v!==''&&!isNaN(v)?Number(v):v};
  function setOp(){
    cur=q('op').value;const op=def.ops[cur];
    argsEl.innerHTML=op.args.map((a,k)=>'<label>'+a[0]+'<input data-arg="'+k+'" value="'+esc(a[1])+'" aria-label="'+a[0]+'"></label>').join('');
    codeEl.innerHTML=op.code.map((l,k)=>'<div data-l="'+k+'">'+esc(l)+'</div>').join('');
  }
  function show(){
    const f=frames[i]; if(!f) return;
    stage.innerHTML=f.html; narr.textContent=f.note;
    $$('[data-l]',codeEl).forEach(e=>e.classList.toggle('on',+e.dataset.l===f.line));
    stEl.innerHTML=Object.entries(f.st).map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v)+'</dd>').join('');
    cnt.textContent='Step '+i+' / '+(frames.length-1);
    $$('li',tr).forEach((e,k)=>e.classList.toggle('cur',k===i));
  }
  function idle(){frames=[{html:def.draw(s,{}),note:'Choose an operation, set the inputs, and press Run.',line:-1,st:def.status(s)}];i=0;tr.innerHTML='';show()}
  function stop(){if(timer){clearTimeout(timer);timer=null}playB.textContent='▶ Play'}
  function tick(){ if(i>=frames.length-1){stop();return} i++;show();timer=setTimeout(tick,1100/SPEEDS[sp]) }
  function play(){ if(i>=frames.length-1)i=0; show(); playB.textContent='⏸ Pause'; timer=setTimeout(tick,1100/SPEEDS[sp]) }
  function run(){
    stop(); const op=def.ops[cur]; const a=$$('[data-arg]',host).map(e=>parse(e.value)); frames=[];
    const F=(note,line,hl)=>frames.push({html:def.draw(s,hl||{}),note,line:line==null?-1:line,st:Object.assign({},def.status(s),op.big?{'Cost of this op':op.big}:{})});
    F('Before "'+op.label+'": current state.',-1);
    try{op.run(s,a,F)}catch(e){F('Could not run: '+e.message,-1)}
    F('Done.',-1);
    tr.innerHTML=frames.map(f=>'<li>'+esc(f.note)+'</li>').join('');
    i=0; play();
  }
  q('op').addEventListener('change',()=>{setOp()});
  q('run').addEventListener('click',run);
  q('fresh').addEventListener('click',()=>{stop();s=def.init();idle()});
  q('sp').addEventListener('input',e=>{sp=+e.target.value;q('spl').textContent=SPEEDS[sp]+'×'});
  host.querySelector('.tools').addEventListener('click',e=>{
    const b=e.target.closest('[data-a]'); if(!b||!frames.length)return; const a=b.dataset.a;
    if(a==='play'){timer?stop():play()} else {stop(); if(a==='reset')i=0; if(a==='back')i=Math.max(0,i-1); if(a==='fwd')i=Math.min(frames.length-1,i+1); show()}
  });
  ACTIVE.push(stop); setOp(); idle();
}

/* ================= Visualizers: linear structures ================= */
/* ---- 1D array ---- */
VIZ.array={title:'1D array: memory boxes, shifting, resizing',
init:()=>({a:[4,8,15,16,23],cap:8,base:1000}),
draw:(s,h)=>rc(Array.from({length:s.cap},(_,k)=>{const f=k<s.a.length;return cell(f?s.a[k]:'',f?(h[k]||''):(h[k]||'e'),'['+k+']<br>'+(s.base+k*4))}).join('')),
status:s=>({size:s.a.length,capacity:s.cap,'base address':s.base,'address of a[i]':'base + i × 4 bytes'}),
ops:{
insert:{label:'Insert at index',args:[['index',2],['value',99]],big:'O(n) — shifts n−i items',
 code:['insert(a, i, x):','  if size == capacity: grow()','  for k = size-1 down to i:','    a[k+1] = a[k]      // shift right','  a[i] = x','  size = size + 1'],
 run(s,[i,x],F){const n=s.a.length;
  if(!Number.isInteger(i)||i<0||i>n) return F('Index '+i+' is out of bounds. Valid insert positions are 0..'+n+'.',0,{});
  if(n===s.cap){F('Array is full (size = capacity). Allocate a new block with double capacity.',1,{});s.cap*=2;s.base+=500;F('Copied '+n+' items into the new block (capacity '+s.cap+'). Old block is freed.',1,Object.fromEntries(s.a.map((_,k)=>[k,'b'])))}
  for(let k=n-1;k>=i;k--){s.a[k+1]=s.a[k];F('Shift a['+k+'] to a['+(k+1)+'] to open a gap.',3,{[k]:'y',[k+1]:'y'})}
  s.a[i]=x;F('Write '+x+' at index '+i+'. Size is now '+s.a.length+'.',4,{[i]:'g'})}},
append:{label:'Append (dynamic array)',args:[['value',77]],big:'O(1) amortized, O(n) on resize',
 code:['append(a, x):','  if size == capacity:','    newBlock = allocate(2 × capacity)','    copy all items to newBlock','  a[size] = x','  size = size + 1'],
 run(s,[x],F){const n=s.a.length;
  if(n===s.cap){F('Full! Resize needed: allocate '+(s.cap*2)+' slots.',2,{});s.cap*=2;s.base+=500;F('Copied '+n+' items (this one append costs O(n)).',3,Object.fromEntries(s.a.map((_,k)=>[k,'b'])))}
  s.a.push(x);F('Write '+x+' at index '+(s.a.length-1)+' — a single O(1) step.',4,{[s.a.length-1]:'g'})}},
del:{label:'Delete at index',args:[['index',1]],big:'O(n) — shifts n−i−1 items',
 code:['delete(a, i):','  for k = i to size-2:','    a[k] = a[k+1]      // shift left','  size = size - 1'],
 run(s,[i],F){const n=s.a.length;
  if(!Number.isInteger(i)||i<0||i>=n) return F('Index '+i+' is out of bounds (valid: 0..'+(n-1)+').',0,{});
  F('Remove a['+i+'] = '+s.a[i]+'.',0,{[i]:'r'});
  for(let k=i;k<n-1;k++){s.a[k]=s.a[k+1];F('Shift a['+(k+1)+'] left into a['+k+'].',2,{[k]:'y',[k+1]:'y'})}
  s.a.pop();F('Size is now '+s.a.length+'. The last slot is free again.',3,{})}},
search:{label:'Linear search',args:[['value',16]],big:'O(n)',
 code:['search(a, x):','  for k = 0 to size-1:','    if a[k] == x: return k','  return -1'],
 run(s,[x],F){for(let k=0;k<s.a.length;k++){F('Compare a['+k+'] = '+s.a[k]+' with '+x+'.',2,{[k]:'g'});if(s.a[k]===x)return F('Found '+x+' at index '+k+'.',2,{[k]:'g'})}F(x+' is not in the array → return -1.',3,{})}}
}};

/* ---- 2D array ---- */
VIZ.matrix={title:'2D array: row-major vs column-major memory, traversals, transpose',
init:()=>({m:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]}),
draw(s,h){const R=s.m.length,Cc=s.m[0].length,seen=h.seen||{},cur=h.cur;
 const cl=(i,j)=>cur&&cur[0]===i&&cur[1]===j?'g':seen[i+','+j]?'b':'';
 const grid=(m,c)=>'<div class="grid" style="grid-template-columns:repeat('+m[0].length+',auto)">'+m.map((row,i)=>row.map((v,j)=>cell(v,c(i,j),'['+i+']['+j+']')).join('')).join('')+'</div>';
 let o=lab('Logical view: '+R+' rows × '+Cc+' columns')+grid(s.m,cl);
 if(h.t)o+=lab('Result (transposed)')+grid(h.t,(i,j)=>h.tc&&h.tc[0]===i&&h.tc[1]===j?'g':'');
 const rm=[],cm=[];for(let i=0;i<R;i++)for(let j=0;j<Cc;j++)rm.push([i,j]);for(let j=0;j<Cc;j++)for(let i=0;i<R;i++)cm.push([i,j]);
 const strip=(l,name)=>lab(name)+rc(l.map((p,k)=>cell(s.m[p[0]][p[1]],cl(p[0],p[1]),k)).join(''),true);
 return o+strip(rm,'Row-major memory (offset under each box)')+strip(cm,'Column-major memory (offset under each box)')},
status:s=>({rows:s.m.length,cols:s.m[0].length,'row-major offset':'i × C + j','column-major offset':'j × R + i'}),
ops:{
row:{label:'Traverse row by row',args:[],big:'O(R·C), cache-friendly in row-major',code:['for i in 0..R-1:','  for j in 0..C-1:','    visit a[i][j]   // offset = i*C + j'],
 run(s,a,F){const R=s.m.length,Cc=s.m[0].length,seen={};for(let i=0;i<R;i++)for(let j=0;j<Cc;j++){seen[i+','+j]=1;F('a['+i+']['+j+'] = '+s.m[i][j]+' at offset '+i+'×'+Cc+'+'+j+' = '+(i*Cc+j)+'. Neighbours in memory → fast.',2,{cur:[i,j],seen})}}},
col:{label:'Traverse column by column',args:[],big:'O(R·C), strided access',code:['for j in 0..C-1:','  for i in 0..R-1:','    visit a[i][j]   // jumps C cells each time'],
 run(s,a,F){const R=s.m.length,Cc=s.m[0].length,seen={};for(let j=0;j<Cc;j++)for(let i=0;i<R;i++){seen[i+','+j]=1;F('a['+i+']['+j+'] = '+s.m[i][j]+'. In row-major memory this jumps '+Cc+' cells from the previous visit.',2,{cur:[i,j],seen})}}},
spiral:{label:'Spiral traversal',args:[],big:'O(R·C)',code:['top=0; bottom=R-1; left=0; right=C-1','while top<=bottom and left<=right:','  walk top row L→R; top++','  walk right col T→B; right--','  if top<=bottom: walk bottom row R→L; bottom--','  if left<=right: walk left col B→T; left++'],
 run(s,a,F){const R=s.m.length,Cc=s.m[0].length;let t=0,b=R-1,l=0,r=Cc-1;const o=[];
  while(t<=b&&l<=r){for(let j=l;j<=r;j++)o.push([t,j,2]);t++;for(let i=t;i<=b;i++)o.push([i,r,3]);r--;if(t<=b){for(let j=r;j>=l;j--)o.push([b,j,4]);b--}if(l<=r){for(let i=b;i>=t;i--)o.push([i,l,5]);l++}}
  const seen={};o.forEach(p=>{seen[p[0]+','+p[1]]=1;F('Visit a['+p[0]+']['+p[1]+'] = '+s.m[p[0]][p[1]]+'.',p[2],{cur:[p[0],p[1]],seen})})}},
transpose:{label:'Transpose (build Aᵀ)',args:[],big:'O(R·C) time and space',code:['T = new matrix C × R','for i in 0..R-1:','  for j in 0..C-1:','    T[j][i] = A[i][j]'],
 run(s,a,F){const R=s.m.length,Cc=s.m[0].length,T=Array.from({length:Cc},()=>Array(R).fill(''));
  for(let i=0;i<R;i++)for(let j=0;j<Cc;j++){T[j][i]=s.m[i][j];F('T['+j+']['+i+'] = A['+i+']['+j+'] = '+s.m[i][j]+'. Rows become columns.',3,{cur:[i,j],t:T,tc:[j,i]})}
  s.m=T;F('Transpose done: the matrix is now '+Cc+' × '+R+'.',3,{})}},
addr:{label:'Address of a[i][j]',args:[['i',1],['j',2]],big:'O(1)',code:['address(i, j):','  offset = i * C + j       // row-major','  return base + offset * size'],
 run(s,[i,j],F){const R=s.m.length,Cc=s.m[0].length;if(!(i>=0&&i<R&&j>=0&&j<Cc))return F('Out of bounds: valid i is 0..'+(R-1)+', j is 0..'+(Cc-1)+'.',0,{});
  F('Locate row '+i+', column '+j+'.',0,{cur:[i,j]});const off=i*Cc+j,off2=j*R+i;
  F('Row-major offset = '+i+'×'+Cc+' + '+j+' = '+off+' → address = base + '+off+'×4 = '+(1000+off*4)+'.',1,{cur:[i,j]});
  F('Column-major offset = '+j+'×'+R+' + '+i+' = '+off2+' → address = base + '+off2+'×4 = '+(1000+off2*4)+'.',2,{cur:[i,j]})}}
}};

/* ---- 3D array ---- */
VIZ.array3d={title:'3D array: layers, rows, columns and the address formula',
init:()=>({L:2,R:3,C:4}),
draw(s,h){const {L,R,C}=s,cur=h.cur,seen=h.seen||{};
 const cl=(i,j,k)=>{const f=i*R*C+j*C+k;return cur&&cur[0]===i&&cur[1]===j&&cur[2]===k?'g':seen[f]?'b':(cur&&cur[0]===i?'y':'')};
 let o='<div style="display:flex;gap:26px;justify-content:center;flex-wrap:wrap">';
 for(let i=0;i<L;i++){o+='<div>'+lab('Layer '+i)+'<div class="grid" style="grid-template-columns:repeat('+C+',auto)">';for(let j=0;j<R;j++)for(let k=0;k<C;k++)o+=cell(i*R*C+j*C+k,cl(i,j,k),'['+i+']['+j+']['+k+']');o+='</div></div>'}
 o+='</div>'+lab('Flat memory (row-major): offset = i×(R·C) + j×C + k');
 let m='';for(let f=0;f<L*R*C;f++){const k=f%C,j=Math.floor(f/C)%R,i=Math.floor(f/(R*C));m+=cell(f,cl(i,j,k),f)}
 return o+rc(m,true)},
status:s=>({dimensions:s.L+' × '+s.R+' × '+s.C,elements:s.L*s.R*s.C,formula:'i×R×C + j×C + k'}),
ops:{
locate:{label:'Locate a[i][j][k]',args:[['i',1],['j',2],['k',3]],big:'O(1)',code:['offset(i, j, k):','  layer = i * (R * C)','  row   = j * C','  return layer + row + k'],
 run(s,[i,j,k],F){const {R,C,L}=s;if(!(i>=0&&i<L&&j>=0&&j<R&&k>=0&&k<C))return F('Out of bounds: i<'+L+', j<'+R+', k<'+C+'.',0,{});
  F('Skip '+i+' full layer(s): '+i+' × ('+R+'×'+C+') = '+i*R*C+' cells.',1,{cur:[i,j,k]});
  F('Skip '+j+' row(s) inside the layer: '+j+' × '+C+' = '+j*C+' cells.',2,{cur:[i,j,k]});
  F('Add column k = '+k+' → offset '+(i*R*C+j*C+k)+'; address = base + offset × 4.',3,{cur:[i,j,k]})}},
walk:{label:'Walk in memory order',args:[],big:'O(L·R·C)',code:['for i in layers:','  for j in rows:','    for k in cols:      // k changes fastest','      visit a[i][j][k]'],
 run(s,a,F){const seen={};for(let i=0;i<s.L;i++)for(let j=0;j<s.R;j++)for(let k=0;k<s.C;k++){const f=i*s.R*s.C+j*s.C+k;seen[f]=1;F('Visit a['+i+']['+j+']['+k+'] at offset '+f+' — the innermost index k moves fastest, matching memory order.',3,{cur:[i,j,k],seen})}}}
}};

/* ---- Linked list ---- */
function llDraw(s,h){
 const n=s.list.length,X=i=>70+i*100,Y=100,W=Math.max(400,X(n)+110),flip=h.flip||0;let o='';
 s.list.forEach((v,i)=>{const cl=(h.cls&&h.cls[i])||'';
  o+='<rect class="nd '+cl+'" x="'+X(i)+'" y="'+Y+'" width="60" height="34" rx="6"/><line class="ln" x1="'+(X(i)+40)+'" y1="'+Y+'" x2="'+(X(i)+40)+'" y2="'+(Y+34)+'" style="stroke-width:1.5"/>'+txt(X(i)+20,Y+18,v)+txt(X(i)+50,Y+18,'•','ts');
  if(i<flip){ if(i>0)o+='<path class="ln b" d="M'+(X(i)+50)+','+(Y+34)+' Q'+((X(i)+X(i-1))/2+50)+','+(Y+72)+' '+(X(i-1)+50)+','+(Y+36)+'" marker-end="url(#ahb)"/>'; else o+=arrow(X(0)+50,Y+34,X(0)+50,Y+62,'b')+txt(X(0)+50,Y+74,'NULL','ts')}
  else if(i<n-1) o+=arrow(X(i)+60,Y+17,X(i+1),Y+17,h.nw&&h.nw.stage>=2&&h.nw.at===i+1?'r':'');
  else o+=arrow(X(i)+60,Y+17,X(i)+88,Y+17)+txt(X(i)+108,Y+17,'NULL','ts')});
 const labs={};const add=(i,t)=>{if(i>=0&&i<n)(labs[i]=labs[i]||[]).push(t)};
 if(!h.noht&&!(h.nw&&h.nw.at===0&&h.nw.stage>=2)){add(0,'HEAD')}
 if(!h.noht&&n>0)add(n-1,'TAIL');
 Object.entries(h.ptr||{}).forEach(([k,i])=>add(i,k));
 Object.entries(labs).forEach(([i,l])=>{l.forEach((t,k)=>{o+=txt(X(+i)+30,Y-10-k*14,t,'tb')})});
 if(h.bypass!=null){const b=h.bypass,x1=X(b-1)+30,x2=b+1<n?X(b+1)+30:X(b)+90;if(b>0)o+='<path class="ln b" d="M'+x1+','+(Y-2)+' Q'+((x1+x2)/2)+','+(Y-52)+' '+x2+','+(Y-4)+'" marker-end="url(#ahb)"/>'}
 if(h.nw){const w=h.nw,nx=X(w.at)-50,ny=8;o+='<rect class="nd g" x="'+nx+'" y="'+ny+'" width="60" height="34" rx="6"/><line class="ln" x1="'+(nx+40)+'" y1="'+ny+'" x2="'+(nx+40)+'" y2="'+(ny+34)+'" style="stroke-width:1.5"/>'+txt(nx+20,ny+18,w.v)+txt(nx+50,ny+18,'•','ts')+txt(nx+30,ny-1,'new','tb');
  if(w.stage>=1){if(w.at<n)o+=arrow(nx+50,ny+34,X(w.at)+20,Y,'b');else o+=arrow(nx+60,ny+17,nx+90,ny+17,'b')+txt(nx+110,ny+17,'NULL','ts')}
  if(w.stage>=2){if(w.at>0)o+=arrow(X(w.at-1)+20,Y,nx+14,ny+34,'b'); else o+=txt(nx+30,ny+52,'HEAD','tb')}}
 return svg(W,190,o)}
VIZ.linkedlist={title:'Singly linked list: pointer rewiring',
init:()=>({list:[3,7,12,20]}),draw:llDraw,
status:s=>({length:s.list.length,head:s.list.length?s.list[0]:'null',tail:s.list.length?s.list[s.list.length-1]:'null','node cost':'value + next pointer'}),
ops:{
head:{label:'Insert at head',args:[['value',1]],big:'O(1)',code:['insertHead(x):','  node = new Node(x)','  node.next = head','  head = node'],
 run(s,[x],F){F('Allocate a new node holding '+x+' (anywhere in memory).',1,{nw:{v:x,at:0,stage:0}});F('Point new.next at the old head first — never lose the list.',2,{nw:{v:x,at:0,stage:1}});F('Move head to the new node. Done in O(1), no shifting.',3,{nw:{v:x,at:0,stage:2}});s.list.unshift(x);F('New head is '+x+'.',3,{cls:{0:'g'}})}},
tail:{label:'Insert at tail (walk)',args:[['value',99]],big:'O(n) without a tail pointer',code:['insertTail(x):','  cur = head','  while cur.next != null: cur = cur.next','  cur.next = new Node(x)'],
 run(s,[x],F){const n=s.list.length;for(let k=0;k<n;k++)F('Visit node '+s.list[k]+(k<n-1?' → next exists, keep walking.':' → next is NULL, this is the tail.'),2,{ptr:{cur:k},cls:{[k]:'g'}});
  F('Create node '+x+' with next = NULL.',3,{nw:{v:x,at:n,stage:1},noht:true,cls:{[n-1]:'g'}});F('Set tail.next = new node.',3,{nw:{v:x,at:n,stage:2}});s.list.push(x);F('Appended '+x+'.',3,{cls:{[n]:'g'}})}},
after:{label:'Insert after index',args:[['index',1],['value',50]],big:'O(n) to find + O(1) to link',code:['insertAfter(node, x):','  new = Node(x)','  new.next = node.next','  node.next = new'],
 run(s,[i,x],F){const n=s.list.length;if(!(i>=0&&i<n))return F('Index must be 0..'+(n-1)+'.',0,{});
  for(let k=0;k<=i;k++)F('Walk to index '+k+'.',0,{ptr:{cur:k},cls:{[k]:'g'}});
  F('Create the new node.',1,{nw:{v:x,at:i+1,stage:0},cls:{[i]:'g'}});F('new.next = node.next (link forward first).',2,{nw:{v:x,at:i+1,stage:1},cls:{[i]:'g'}});F('node.next = new (old link is bypassed).',3,{nw:{v:x,at:i+1,stage:2},cls:{[i]:'g'}});s.list.splice(i+1,0,x);F('Inserted '+x+' after index '+i+'.',3,{cls:{[i+1]:'g'}})}},
del:{label:'Delete by value',args:[['value',12]],big:'O(n) search + O(1) unlink',code:['delete(x):','  find node with value x (and its prev)','  prev.next = node.next   // bypass','  free(node)'],
 run(s,[x],F){const n=s.list.length;for(let k=0;k<n;k++){F('Compare '+s.list[k]+' with '+x+'.',1,{ptr:{cur:k},cls:{[k]:'g'}});
   if(s.list[k]===x){F('Found it. Mark the node for removal.',1,{cls:{[k]:'r'}});if(k>0)F('prev.next = node.next — the arrow now skips the node.',2,{bypass:k,cls:{[k]:'r'}});else F('Deleting the head: head = head.next.',2,{cls:{[k]:'r'}});s.list.splice(k,1);return F('Node removed and freed.',3,{})}}
  F(x+' not found; list unchanged.',1,{})}},
reverse:{label:'Reverse in place',args:[],big:'O(n) time, O(1) space',code:['prev = null; curr = head','while curr != null:','  next = curr.next','  curr.next = prev','  prev = curr; curr = next','head = prev'],
 run(s,a,F){const n=s.list.length;for(let c=0;c<n;c++){F('Save next, then flip curr.next to point backwards.',3,{flip:c,ptr:{prev:c-1,curr:c,next:c+1},cls:{[c]:'g'},noht:true});F('Advance prev and curr one node.',4,{flip:c+1,ptr:{prev:c,curr:c+1},noht:true})}
  s.list.reverse();F('head = prev → the list is reversed.',5,{cls:{0:'g'}})}},
middle:{label:'Find middle (slow/fast)',args:[],big:'O(n), one pass',code:['slow = head; fast = head','while fast != null and fast.next != null:','  slow = slow.next','  fast = fast.next.next','return slow'],
 run(s,a,F){const n=s.list.length;let sl=0,f=0;F('Both pointers start at head.',0,{ptr:{slow:0,fast:0},noht:true});while(f<n-1){sl++;f+=2;F('slow moves 1, fast moves 2.',(f>=n-1?1:3),{ptr:{slow:sl,fast:f},noht:true,cls:{[sl]:'g'}})}F('fast reached the end, so slow is at the middle: '+s.list[sl]+'.',4,{ptr:{slow:sl},cls:{[sl]:'g'},noht:true})}}
}};

/* ---- Stack ---- */
VIZ.stack={title:'Stack (LIFO) with overflow, underflow and bracket matching',
init:()=>({st:[1,7,3],cap:6}),
draw(s,h){let o='';if(h.str)o+=lab('Input')+rc([...h.str].map((c,k)=>cell(c,h.si===k?(h.bad?'r':'g'):k<h.si?'b':'',k)).join(''),true);
 o+=lab('Stack (top is up)')+'<div class="vst">';for(let k=0;k<s.cap-s.st.length;k++)o+=cell('','e');
 for(let k=s.st.length-1;k>=0;k--)o+=cell(s.st[k],k===s.st.length-1?(h.top||''):'',k===s.st.length-1?'← TOP':'');return o+'</div>'},
status:s=>({size:s.st.length,capacity:s.cap,top:s.st.length?s.st[s.st.length-1]:'—',empty:s.st.length===0,full:s.st.length===s.cap}),
ops:{
push:{label:'Push',args:[['value',9]],big:'O(1)',code:['push(x):','  if top == capacity-1: error "overflow"','  top = top + 1','  data[top] = x'],
 run(s,[x],F){if(s.st.length===s.cap)return F('Stack overflow: no free slot for '+x+'.',1,{top:'r'});s.st.push(x);F('Push '+x+' on top. Only the top changes.',3,{top:'g'})}},
pop:{label:'Pop',args:[],big:'O(1)',code:['pop():','  if top == -1: error "underflow"','  x = data[top]','  top = top - 1','  return x'],
 run(s,a,F){if(!s.st.length)return F('Stack underflow: nothing to pop.',1,{});F('Read the top value '+s.st[s.st.length-1]+'.',2,{top:'r'});const x=s.st.pop();F('Popped '+x+'. LIFO: last in was first out.',3,{})}},
peek:{label:'Peek',args:[],big:'O(1)',code:['peek():','  if empty: error','  return data[top]'],
 run(s,a,F){if(!s.st.length)return F('Empty stack: peek is not allowed.',1,{});F('Top is '+s.st[s.st.length-1]+' (not removed).',2,{top:'g'})}},
brackets:{label:'Check brackets',args:[['text','{[()]}(']],big:'O(n)',code:['for ch in text:','  if ch opens: push(ch)','  else if stack empty or top does not match: return false','  else pop()','return stack is empty'],
 run(s,[t],F){const keep=s.st;s.st=[];t=String(t);const pr={')':'(',']':'[','}':'{'};
  for(let k=0;k<t.length;k++){const c=t[k];if('([{'.includes(c)){s.st.push(c);F('Opening "'+c+'" → push.',1,{str:t,si:k})}
   else if(pr[c]){if(!s.st.length||s.st[s.st.length-1]!==pr[c]){F('"'+c+'" has no matching opener on top → NOT balanced.',2,{str:t,si:k,bad:1});s.st=keep;return}s.st.pop();F('"'+c+'" matches the top → pop.',3,{str:t,si:k})}}
  F(s.st.length?'Input ended but '+s.st.length+' opener(s) remain → NOT balanced.':'Stack is empty → balanced!',4,{str:t,si:t.length,bad:s.st.length});s.st=keep}}
}};

/* ---- Circular queue ---- */
VIZ.queue={title:'Circular queue (FIFO) with wrap-around index math',
init:()=>({buf:[5,8,2,null,null,null],head:0,size:3}),
draw(s,h){const cap=s.buf.length,tail=(s.head+s.size)%cap;
 return lab('Array of capacity '+cap+' treated as a ring')+rc(s.buf.map((v,k)=>cell(v,v==null?(h[k]||'e'):(h[k]||''),k+(k===s.head&&s.size>0?'<br>HEAD':'')+(k===tail?'<br>next free':''))).join(''))},
status:s=>({head:s.head,'next free slot':(s.head+s.size)%s.buf.length,size:s.size,capacity:s.buf.length,'tail formula':'(head + size) % cap'}),
ops:{
enq:{label:'Enqueue',args:[['value',6]],big:'O(1)',code:['enqueue(x):','  if size == cap: error "full"','  tail = (head + size) % cap','  data[tail] = x','  size = size + 1'],
 run(s,[x],F){const cap=s.buf.length;if(s.size===cap)return F('Queue is full.',1,{});const t=(s.head+s.size)%cap;F('tail = ('+s.head+' + '+s.size+') % '+cap+' = '+t+(s.head+s.size>=cap?' — wrapped around to the front!':'.'),2,{[t]:'g'});s.buf[t]=x;s.size++;F('Write '+x+' at index '+t+'.',3,{[t]:'g'})}},
deq:{label:'Dequeue',args:[],big:'O(1)',code:['dequeue():','  if size == 0: error "empty"','  x = data[head]','  head = (head + 1) % cap','  size = size - 1','  return x'],
 run(s,a,F){const cap=s.buf.length;if(!s.size)return F('Queue is empty.',1,{});const h=s.head;F('Front item is '+s.buf[h]+' at index '+h+'.',2,{[h]:'r'});s.buf[h]=null;s.head=(h+1)%cap;s.size--;F('head = ('+h+' + 1) % '+cap+' = '+s.head+'. No shifting needed.',3,{})}}
}};

/* ---- Hash table (separate chaining) ---- */
const hcode=k=>[...String(k)].reduce((a,c)=>a+c.charCodeAt(0),0);
function hput(s,key){const i=hcode(key)%s.b.length;if(!s.b[i].includes(key)){s.b[i].push(key);s.n++}}
VIZ.hash={title:'Hash table with chaining, load factor and rehashing',
init:()=>{const s={b:Array.from({length:7},()=>[]),n:0,nb:null};['bat','cat','dog','god'].forEach(k=>hput(s,k));return s},
draw(s,h){const rows=(b,pre)=>b.map((ch,i)=>'<div class="hrow">'+cell(i,h[pre+'i']===i?'g':'','bucket')+ch.map((k,p)=>cell(k,(h[pre+i+':'+p]||''),'')).join('<span class="sub">→</span>')+(ch.length?'':'<span class="sub">∅</span>')+'</div>').join('');
 return lab('Buckets (m = '+s.b.length+')')+rows(s.b,'')+(s.nb?lab('New table (m = '+s.nb.length+')')+rows(s.nb,'n'):'')},
status:s=>({buckets:s.b.length,items:s.n,'load factor':(s.n/s.b.length).toFixed(2),'hash(key)':'sum of char codes % m','rehash when':'load > 0.75'}),
ops:{
insert:{label:'Insert key',args:[['key','act']],big:'O(1) average, O(n) worst',code:['insert(key):','  i = hash(key) % m','  walk chain at bucket i','  if key not found: append to chain','  if n/m > 0.75: rehash()'],
 run(s,[key],F){key=String(key);const m=s.b.length,h=hcode(key),i=h%m;F('hash("'+key+'") = '+[...key].map(c=>c.charCodeAt(0)).join('+')+' = '+h+';  '+h+' % '+m+' = '+i+'.',1,{i});
  const ch=s.b[i];for(let p=0;p<ch.length;p++){F('Compare with "'+ch[p]+'" in the chain.',2,{i,[i+':'+p]:'g'});if(ch[p]===key)return F('Key already exists; nothing to add.',3,{i,[i+':'+p]:'g'})}
  if(ch.length)F('Collision! Bucket '+i+' already holds '+ch.length+' key(s); chain the new key.',3,{i});ch.push(key);s.n++;F('Appended "'+key+'" to bucket '+i+'.',3,{i,[i+':'+(ch.length-1)]:'g'});
  if(s.n/m>0.75){const m2=m*2+1;F('Load factor '+(s.n/m).toFixed(2)+' > 0.75 → rehash into '+m2+' buckets.',4,{});s.nb=Array.from({length:m2},()=>[]);
   s.b.forEach(c=>c.forEach(k=>{const j=hcode(k)%m2;s.nb[j].push(k);F('Rehash "'+k+'": '+hcode(k)+' % '+m2+' = '+j+' (positions change because m changed).',4,{['ni']:j,['n'+j+':'+(s.nb[j].length-1)]:'y'})}));
   s.b=s.nb;s.nb=null;F('Rehash complete. Load factor is now '+(s.n/s.b.length).toFixed(2)+'.',4,{})}}},
search:{label:'Search key',args:[['key','dog']],big:'O(1) average, O(n) worst',code:['search(key):','  i = hash(key) % m','  for node in chain[i]:','    if node == key: return true','  return false'],
 run(s,[key],F){key=String(key);const i=hcode(key)%s.b.length;F('hash("'+key+'") % '+s.b.length+' = '+i+'. Jump straight to bucket '+i+'.',1,{i});const ch=s.b[i];
  for(let p=0;p<ch.length;p++){F('Compare "'+key+'" with "'+ch[p]+'".',3,{i,[i+':'+p]:'g'});if(ch[p]===key)return F('Found "'+key+'".',3,{i,[i+':'+p]:'g'})}F('Chain exhausted: "'+key+'" is not present.',4,{i})}},
del:{label:'Delete key',args:[['key','dog']],big:'O(1) average',code:['delete(key):','  i = hash(key) % m','  find key in chain[i]','  unlink it from the chain'],
 run(s,[key],F){key=String(key);const i=hcode(key)%s.b.length;F('Bucket '+i+'.',1,{i});const p=s.b[i].indexOf(key);if(p<0)return F('Key not found.',2,{i});F('Found; remove from chain.',3,{i,[i+':'+p]:'r'});s.b[i].splice(p,1);s.n--;F('Removed "'+key+'".',3,{i})}}
}};

/* ================= Visualizers: trees, heaps, graphs, tries ================= */
const mk=v=>({v,l:null,r:null,h:1});
const H=n=>n?n.h:0, upd=n=>{n.h=1+Math.max(H(n.l),H(n.r))}, bal=n=>H(n.l)-H(n.r);
function treeSVG(root,h,bf){
 if(!root)return '<div class="out">The tree is empty.</div>';
 let c=0,md=0;const pos=new Map();(function go(n,d){if(!n)return;go(n.l,d+1);pos.set(n,{x:c++,d});md=Math.max(md,d);go(n.r,d+1)})(root,0);
 const W=Math.max(c,5)*52+30,Hh=(md+1)*66+24,px=n=>26+pos.get(n).x*52+(W-30-Math.max(c,5)*52)/2,py=n=>30+pos.get(n).d*66;let e='',nd='';
 pos.forEach((p,n)=>{[n.l,n.r].forEach(k=>{if(k)e+='<line class="ln" x1="'+px(n)+'" y1="'+py(n)+'" x2="'+px(k)+'" y2="'+py(k)+'"/>'})});
 pos.forEach((p,n)=>{nd+='<circle class="nd '+((h.cls&&h.cls[n.v])||'')+'" cx="'+px(n)+'" cy="'+py(n)+'" r="19"/>'+txt(px(n),py(n),n.v)+(bf?txt(px(n),py(n)+30,'bf '+bal(n),'ts'):'')});
 return svg(W,Hh+(bf?10:0),e+nd)+(h.out?'<div class="out">Visited: '+h.out.join(', ')+'</div>':'')}
const minNode=n=>{while(n.l)n=n.l;return n};
function bstIns(s,x,F){let n=s.root;if(!n){s.root=mk(x);return F('Tree is empty: the new node becomes the root.',1,{cls:{[x]:'g'}})}
 for(;;){F('Compare '+x+' with '+n.v+(x<n.v?': smaller → go left.':x>n.v?': larger → go right.':': equal.'),2,{cls:{[n.v]:'g'}});
  if(x===n.v)return F('Duplicate keys are ignored in this BST.',2,{});const k=x<n.v?'l':'r';if(!n[k]){n[k]=mk(x);return F('Empty spot found: attach '+x+' as the '+(k==='l'?'left':'right')+' child.',3,{cls:{[x]:'g'}})}n=n[k]}}
VIZ.bst={title:'Binary search tree: insert, search, delete (3 cases), traversals',
init:()=>{const s={root:null};[50,30,70,20,40,60,80].forEach(v=>bstIns(s,v,noop));return s},
draw:(s,h)=>treeSVG(s.root,h,false),
status(s){const cnt=n=>n?1+cnt(n.l)+cnt(n.r):0,ht=n=>n?1+Math.max(ht(n.l),ht(n.r)):0;return {nodes:cnt(s.root),height:ht(s.root),root:s.root?s.root.v:'null','rule':'left < node < right'}},
ops:{
insert:{label:'Insert',args:[['value',65]],big:'O(h): O(log n) balanced, O(n) skewed',code:['insert(node, x):','  if node == null: return new Node(x)','  if x < node.key: go left','  else if x > node.key: go right','  attach at the empty spot'],run:(s,[x],F)=>bstIns(s,x,F)},
search:{label:'Search',args:[['value',60]],big:'O(h)',code:['search(node, x):','  if node == null: return not found','  if x == node.key: return found','  if x < node.key: search left','  else: search right'],
 run(s,[x],F){let n=s.root;while(n){F('Compare '+x+' with '+n.v+'.',2,{cls:{[n.v]:'g'}});if(x===n.v)return F('Found '+x+'.',2,{cls:{[n.v]:'g'}});n=x<n.v?n.l:n.r}F(x+' not found: reached a null child.',1,{})}},
del:{label:'Delete',args:[['value',30]],big:'O(h)',code:['delete(x):','  find node (and its parent)','  case 1 leaf: remove it','  case 2 one child: replace node by child','  case 3 two children: copy inorder successor, delete successor'],
 run(s,[x],F){let p=null,n=s.root;while(n&&n.v!==x){F('Searching: compare '+x+' with '+n.v+'.',1,{cls:{[n.v]:'g'}});p=n;n=x<n.v?n.l:n.r}
  if(!n)return F(x+' is not in the tree.',1,{});const rep=(o,nw)=>{if(!p)s.root=nw;else if(p.l===o)p.l=nw;else p.r=nw};
  if(!n.l&&!n.r){F('Case 1: leaf node. Simply remove it.',2,{cls:{[x]:'r'}});rep(n,null);F('Removed.',2,{})}
  else if(!n.l||!n.r){F('Case 2: one child. Replace the node with its child.',3,{cls:{[x]:'r'}});rep(n,n.l||n.r);F('Child promoted; BST property still holds.',3,{})}
  else{F('Case 3: two children. Find the inorder successor (smallest node in the right subtree).',4,{cls:{[x]:'r'}});let sp=n,sc=n.r;F('Go right once.',4,{cls:{[x]:'r',[sc.v]:'y'}});while(sc.l){sp=sc;sc=sc.l;F('Then go left as far as possible.',4,{cls:{[x]:'r',[sc.v]:'y'}})}
   const sv=sc.v;F('Successor is '+sv+'. Copy its key into the node being deleted.',4,{cls:{[x]:'r',[sv]:'y'}});n.v=sv;F('Now delete the original successor (it has at most one child).',4,{cls:{[sv]:'g'}});
   if(sp===n)sp.r=sc.r;else sp.l=sc.r;F('Done. Order is preserved.',4,{cls:{[sv]:'g'}})}}},
inorder:{label:'Traverse: in-order',args:[],big:'O(n)',code:['inorder(n):','  if n == null: return','  inorder(n.left)','  visit(n)','  inorder(n.right)'],
 run(s,a,F){const out=[];(function go(n){if(!n)return;go(n.l);out.push(n.v);F('Visit '+n.v+' after finishing its left subtree. Output is sorted.',3,{cls:{[n.v]:'g'},out:out.slice()});go(n.r)})(s.root)}},
preorder:{label:'Traverse: pre-order',args:[],big:'O(n)',code:['preorder(n):','  if n == null: return','  visit(n)','  preorder(n.left)','  preorder(n.right)'],
 run(s,a,F){const out=[];(function go(n){if(!n)return;out.push(n.v);F('Visit '+n.v+' first, then its children (root-first; good for copying a tree).',2,{cls:{[n.v]:'g'},out:out.slice()});go(n.l);go(n.r)})(s.root)}},
postorder:{label:'Traverse: post-order',args:[],big:'O(n)',code:['postorder(n):','  if n == null: return','  postorder(n.left)','  postorder(n.right)','  visit(n)'],
 run(s,a,F){const out=[];(function go(n){if(!n)return;go(n.l);go(n.r);out.push(n.v);F('Visit '+n.v+' after both children (children-first; good for deleting a tree).',4,{cls:{[n.v]:'g'},out:out.slice()})})(s.root)}},
level:{label:'Traverse: level-order (BFS)',args:[],big:'O(n) time, O(width) space',code:['queue = [root]','while queue not empty:','  n = dequeue()','  visit(n)','  enqueue n.left, n.right'],
 run(s,a,F){const out=[],q=[s.root];while(q.length){const n=q.shift();out.push(n.v);F('Dequeue and visit '+n.v+'. Queue holds '+q.length+' waiting node(s).',3,{cls:{[n.v]:'g'},out:out.slice()});if(n.l)q.push(n.l);if(n.r)q.push(n.r)}}}
}};

/* ---- AVL ---- */
const rotR=z=>{const y=z.l;z.l=y.r;y.r=z;upd(z);upd(y);return y};
const rotL=z=>{const y=z.r;z.r=y.l;y.l=z;upd(z);upd(y);return y};
function avlIns(s,x,F){const path=[];let n=s.root;
 if(!n){s.root=mk(x);return F('Empty tree: '+x+' becomes the root.',0,{cls:{[x]:'g'}})}
 for(;;){path.push(n);if(x===n.v)return F('Duplicate ignored.',0,{});const k=x<n.v?'l':'r';if(!n[k]){n[k]=mk(x);break}n=n[k]}
 F('Inserted '+x+' like a normal BST. Now walk back up checking balance factors.',0,{cls:{[x]:'g'}});
 const link=(par,old,nw)=>{if(!par)s.root=nw;else if(par.l===old)par.l=nw;else par.r=nw};
 for(let i=path.length-1;i>=0;i--){const z=path[i],par=path[i-1]||null;upd(z);const b=bal(z);
  F('Node '+z.v+': height '+z.h+', balance factor '+b+(Math.abs(b)>1?' → UNBALANCED.':' → ok.'),1,{cls:{[z.v]:Math.abs(b)>1?'r':'g'}});
  if(Math.abs(b)>1){let kind;
   if(b>1){if(bal(z.l)>=0){kind='LL (left-left)';F(kind+' case → rotate right at '+z.v+'.',2,{cls:{[z.v]:'y',[z.l.v]:'y'}});link(par,z,rotR(z))}
    else{kind='LR (left-right)';F(kind+' case → rotate left at '+z.l.v+' first, then right at '+z.v+'.',3,{cls:{[z.v]:'y',[z.l.v]:'y',[z.l.r.v]:'y'}});z.l=rotL(z.l);F('Step 1 done: the left-left shape is now formed.',3,{cls:{[z.v]:'y'}});link(par,z,rotR(z))}}
   else{if(bal(z.r)<=0){kind='RR (right-right)';F(kind+' case → rotate left at '+z.v+'.',4,{cls:{[z.v]:'y',[z.r.v]:'y'}});link(par,z,rotL(z))}
    else{kind='RL (right-left)';F(kind+' case → rotate right at '+z.r.v+' first, then left at '+z.v+'.',5,{cls:{[z.v]:'y',[z.r.v]:'y',[z.r.l.v]:'y'}});z.r=rotR(z.r);F('Step 1 done: the right-right shape is now formed.',5,{cls:{[z.v]:'y'}});link(par,z,rotL(z))}}
   return F('Rotation finished. The subtree is balanced and its height is restored.',2,{})}}
 F('No rotation needed.',1,{})}
VIZ.avl={title:'AVL tree: insertion with rotations (LL, RR, LR, RL)',
init:()=>{const s={root:null};[10,20].forEach(v=>avlIns(s,v,noop));return s},
draw:(s,h)=>treeSVG(s.root,h,true),
status:s=>({height:H(s.root),root:s.root?s.root.v:'null','balance factor':'height(left) − height(right)',allowed:'−1, 0, +1'}),
ops:{
insert:{label:'Insert (auto-balance)',args:[['value',30]],big:'O(log n) guaranteed',code:['insert x as in a BST','walk up: update height, compute balance factor','LL: rotate right','LR: rotate left child, then rotate right','RR: rotate left','RL: rotate right child, then rotate left'],run:(s,[x],F)=>avlIns(s,x,F)},
seq:{label:'Insert 1..7 in order',args:[],big:'stays O(log n) high',code:['insert x as in a BST','walk up: update height, compute balance factor','LL: rotate right','LR: rotate left child, then rotate right','RR: rotate left','RL: rotate right child, then rotate left'],
 run(s,a,F){s.root=null;for(let v=1;v<=7;v++)avlIns(s,v,F);F('A plain BST would be a 7-node chain (height 7). The AVL tree has height '+H(s.root)+'.',0,{})}}
}};

/* ---- Heap ---- */
VIZ.heap={title:'Binary min-heap: array + tree views, sift-up, sift-down',
init:()=>({a:[3,9,5,14,10,8,7]}),
draw(s,h){const n=s.a.length,cl=h.cls||{};if(!n)return '<div class="out">Heap is empty.</div>';const lv=Math.floor(Math.log2(n))+1,W=560,Hh=lv*60+20;let e='',nd='';
 const P=i=>{const l=Math.floor(Math.log2(i+1)),j=i-(Math.pow(2,l)-1);return[(j+0.5)/Math.pow(2,l)*W,28+l*58]};
 for(let i=1;i<n;i++){const a=P(i),b=P((i-1>>1));e+='<line class="ln" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>'}
 for(let i=0;i<n;i++){const p=P(i);nd+='<circle class="nd '+(cl[i]||'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="19"/>'+txt(p[0],p[1],s.a[i])}
 return svg(W,Hh,e+nd)+lab('Array view: children of i are 2i+1 and 2i+2')+rc(s.a.map((v,i)=>cell(v,cl[i]||'',i)).join(''),true)},
status:s=>({size:s.a.length,min:s.a.length?s.a[0]:'—','parent(i)':'⌊(i−1)/2⌋','children(i)':'2i+1, 2i+2'}),
ops:{
insert:{label:'Insert (sift up)',args:[['value',2]],big:'O(log n)',code:['insert(x):','  a.push(x)','  i = last index','  while i>0 and a[i] < a[parent(i)]:','    swap(a[i], a[parent(i)]); i = parent(i)'],
 run(s,[x],F){s.a.push(x);let i=s.a.length-1;F('Place '+x+' at the end (keeps the tree complete).',1,{cls:{[i]:'g'}});
  while(i>0){const p=(i-1)>>1;F('Compare '+s.a[i]+' with parent '+s.a[p]+'.',3,{cls:{[i]:'g',[p]:'g'}});if(s.a[i]>=s.a[p]){F('Parent is smaller or equal → heap property holds.',3,{cls:{[i]:'b'}});return}
   [s.a[i],s.a[p]]=[s.a[p],s.a[i]];F('Smaller than parent → swap up.',4,{cls:{[i]:'y',[p]:'y'}});i=p}F(x+' is the new minimum at the root.',4,{cls:{0:'b'}})}},
extract:{label:'Extract min (sift down)',args:[],big:'O(log n)',code:['extractMin():','  min = a[0]','  a[0] = a.pop()   // move last to root','  i = 0','  while a child is smaller than a[i]:','    swap with the smaller child'],
 run(s,a,F){if(!s.a.length)return F('Heap is empty.',0,{});const m=s.a[0];F('The minimum is the root: '+m+'.',1,{cls:{0:'r'}});const last=s.a.pop();if(!s.a.length)return F('Heap is now empty.',2,{});s.a[0]=last;F('Move the last item ('+last+') to the root.',2,{cls:{0:'y'}});
  let i=0;const n=s.a.length;for(;;){const l=2*i+1,r=l+1;let m2=i;if(l<n&&s.a[l]<s.a[m2])m2=l;if(r<n&&s.a[r]<s.a[m2])m2=r;
   F('Compare '+s.a[i]+' with its children.',4,{cls:Object.assign({[i]:'g'},l<n?{[l]:'g'}:{},r<n?{[r]:'g'}:{})});if(m2===i)return F('No smaller child → heap property restored.',4,{cls:{[i]:'b'}});
   [s.a[i],s.a[m2]]=[s.a[m2],s.a[i]];F('Swap down with the smaller child.',5,{cls:{[i]:'y',[m2]:'y'}});i=m2}}},
build:{label:'Build heap from [9,4,7,1,6,3,5,2]',args:[],big:'O(n) total',code:['buildHeap(a):','  for i = n/2 - 1 down to 0:','    siftDown(i)   // leaves are already heaps'],
 run(s,x,F){s.a=[9,4,7,1,6,3,5,2];const n=s.a.length;F('Start with an unordered array. Leaves are already valid heaps, so begin at the last parent.',1,{});
  for(let st=(n>>1)-1;st>=0;st--){let i=st;F('siftDown from index '+i+' (value '+s.a[i]+').',2,{cls:{[i]:'g'}});for(;;){const l=2*i+1,r=l+1;let m=i;if(l<n&&s.a[l]<s.a[m])m=l;if(r<n&&s.a[r]<s.a[m])m=r;if(m===i)break;[s.a[i],s.a[m]]=[s.a[m],s.a[i]];F('Swap '+s.a[m]+' and '+s.a[i]+'.',2,{cls:{[i]:'y',[m]:'y'}});i=m}}F('Min-heap built.',2,{cls:{0:'b'}})}}
}};

/* ---- Graph ---- */
const GN={A:[60,150],B:[170,50],C:[170,250],D:[310,50],E:[310,250],F:[440,150],G:[530,250]};
const GE=[['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','E',8],['D','E',2],['D','F',6],['E','F',3],['F','G',1]];
const nbrs=v=>GE.filter(e=>e[0]===v||e[1]===v).map(e=>[e[0]===v?e[1]:e[0],e[2]]).sort((a,b)=>a[0]<b[0]?-1:1);
const ek=(a,b)=>a<b?a+b:b+a;
VIZ.graph={title:'Weighted undirected graph: BFS, DFS, Dijkstra',
init:()=>({}),
draw(s,h){let o='';const ec=h.ec||{},cl=h.cls||{};GE.forEach(([a,b,w])=>{const c=ec[ek(a,b)]||'';o+='<line class="ln '+c+'" x1="'+GN[a][0]+'" y1="'+GN[a][1]+'" x2="'+GN[b][0]+'" y2="'+GN[b][1]+'"/>'+txt((GN[a][0]+GN[b][0])/2,(GN[a][1]+GN[b][1])/2-8,w,'ts')});
 Object.keys(GN).forEach(v=>{o+='<circle class="nd '+(cl[v]||'')+'" cx="'+GN[v][0]+'" cy="'+GN[v][1]+'" r="20"/>'+txt(GN[v][0],GN[v][1],v)+(h.d&&h.d[v]!==undefined?txt(GN[v][0],GN[v][1]+34,'d='+h.d[v],'tb'):'')});
 return svg(580,290,o)+(h.info?'<div class="out">'+esc(h.info)+'</div>':'')},
status:()=>({vertices:7,edges:GE.length,representation:'adjacency list'}),
ops:{
bfs:{label:'BFS from vertex',args:[['start','A']],big:'O(V + E)',code:['queue = [start]; visited = {start}','while queue not empty:','  u = dequeue()','  for each neighbour v of u:','    if v not visited: mark, enqueue(v)'],
 run(s,[st],F){st=String(st).toUpperCase();if(!GN[st])return F('Choose a vertex A–G.',0,{});const vis={[st]:1},q=[st],cl={[st]:'b'},ec={},order=[];F('Enqueue '+st+' and mark it visited.',0,{cls:Object.assign({},cl),info:'Queue: ['+q+']'});
  while(q.length){const u=q.shift();order.push(u);cl[u]='g';F('Dequeue '+u+'. Explore its neighbours.',2,{cls:Object.assign({},cl),ec:Object.assign({},ec),info:'Queue: ['+q+']  Order: '+order});
   nbrs(u).forEach(([v])=>{if(!vis[v]){vis[v]=1;q.push(v);cl[v]='b';ec[ek(u,v)]='g';F('Discover '+v+' via '+u+' → enqueue (BFS finds nearest vertices first).',4,{cls:Object.assign({},cl),ec:Object.assign({},ec),info:'Queue: ['+q+']'})}})}
  Object.keys(cl).forEach(k=>cl[k]='g');F('BFS visit order: '+order.join(' → ')+'.',1,{cls:cl,ec:Object.assign({},ec),info:'Order: '+order})}},
dfs:{label:'DFS from vertex',args:[['start','A']],big:'O(V + E)',code:['dfs(u):','  mark u visited','  for each neighbour v of u:','    if v not visited: dfs(v)   // go deep first','  (return = backtrack)'],
 run(s,[st],F){st=String(st).toUpperCase();if(!GN[st])return F('Choose a vertex A–G.',0,{});const vis={},cl={},ec={},stack=[],order=[];
  const go=(u,p)=>{vis[u]=1;stack.push(u);order.push(u);cl[u]='g';if(p)ec[ek(u,p)]='g';F('Visit '+u+' and go deeper. Call stack: '+stack.join(' → '),1,{cls:Object.assign({},cl),ec:Object.assign({},ec),info:'Call stack: '+stack});
   nbrs(u).forEach(([v])=>{if(!vis[v])go(v,u)});cl[u]='b';stack.pop();F('All neighbours of '+u+' done → backtrack.',4,{cls:Object.assign({},cl),ec:Object.assign({},ec),info:'Call stack: '+stack})};go(st,null);F('DFS order: '+order.join(' → ')+'.',1,{cls:cl,ec,info:'Order: '+order})}},
dijkstra:{label:'Dijkstra shortest paths',args:[['source','A']],big:'O((V+E) log V) with a heap',code:['dist[all]=∞; dist[source]=0','repeat: pick unvisited u with smallest dist','  mark u final','  for each edge (u,v,w):','    if dist[u]+w < dist[v]: dist[v] = dist[u]+w'],
 run(s,[st],F){st=String(st).toUpperCase();if(!GN[st])return F('Choose a vertex A–G.',0,{});const d={},vis={},cl={},ec={},prev={};Object.keys(GN).forEach(v=>d[v]=Infinity);d[st]=0;
  const D=()=>Object.assign({},d);const inf=()=>Object.entries(d).map(([k,v])=>k+'='+(v===Infinity?'∞':v)).join('  ');F('All distances start at ∞ except the source (0).',0,{d:D(),info:inf()});
  for(let it=0;it<7;it++){let u=null;Object.keys(d).forEach(v=>{if(!vis[v]&&d[v]<Infinity&&(u===null||d[v]<d[u]))u=v});if(u===null)break;vis[u]=1;cl[u]='g';F('Pick '+u+' (smallest tentative distance '+d[u]+'). Its distance is now final.',1,{cls:Object.assign({},cl),d:D(),ec:Object.assign({},ec),info:inf()});
   nbrs(u).forEach(([v,w])=>{if(vis[v])return;const nd=d[u]+w;if(nd<d[v]){d[v]=nd;if(prev[v])delete ec[ek(v,prev[v])];prev[v]=u;ec[ek(u,v)]='y';F('Relax '+u+'–'+v+': '+d[u]+' + '+w+' = '+nd+' is better → dist['+v+'] = '+nd+'.',4,{cls:Object.assign({},cl,{[v]:'y'}),d:D(),ec:Object.assign({},ec),info:inf()})}else F('Edge '+u+'–'+v+': '+d[u]+' + '+w+' = '+nd+' is not better than '+d[v]+'.',4,{cls:Object.assign({},cl,{[v]:'r'}),d:D(),ec:Object.assign({},ec),info:inf()})})}
  Object.keys(ec).forEach(k=>ec[k]='g');F('Shortest distances from '+st+': '+inf(),1,{cls:cl,d:D(),ec,info:inf()})}}
}};

/* ---- Trie ---- */
function tnew(p){return{c:{},e:false,p}}
function tput(root,w){let n=root;for(const ch of w){if(!n.c[ch])n.c[ch]=tnew(n.p+ch);n=n.c[ch]}n.e=true}
VIZ.trie={title:'Trie (prefix tree): insert, search, startsWith',
init:()=>{const s={root:tnew('')};['car','cat','cow','do','dog'].forEach(w=>tput(s.root,w));return s},
draw(s,h){let c=0,md=0;const pos=new Map();(function go(n,d,ch){const ks=Object.keys(n.c).sort();const xs=ks.map(k=>go(n.c[k],d+1,k));const x=ks.length?(xs[0]+xs[xs.length-1])/2:c++;pos.set(n,{x,d,ch});md=Math.max(md,d);return x})(s.root,0,'root');
 const W=Math.max(c,4)*50+30,Hh=(md+1)*62+20,px=n=>25+pos.get(n).x*50,py=n=>28+pos.get(n).d*62;let e='',nd='';const cl=h.cls||{};
 pos.forEach((p,n)=>Object.values(n.c).forEach(k=>{e+='<line class="ln" x1="'+px(n)+'" y1="'+py(n)+'" x2="'+px(k)+'" y2="'+py(k)+'"/>'}));
 pos.forEach((p,n)=>{nd+='<circle class="nd '+(cl[n.p]||'')+'" cx="'+px(n)+'" cy="'+py(n)+'" r="17"/>'+(n.e?'<circle class="ring" cx="'+px(n)+'" cy="'+py(n)+'" r="22"/>':'')+txt(px(n),py(n),p.ch==='root'?'∅':p.ch)});
 return svg(W,Hh,e+nd)+'<div class="out">Ringed nodes mark the end of a stored word.</div>'},
status(s){let n=0,w=0;(function go(x){n++;if(x.e)w++;Object.values(x.c).forEach(go)})(s.root);return{nodes:n,words:w,'cost per op':'O(L), L = word length'}},
ops:{
insert:{label:'Insert word',args:[['word','cap']],big:'O(L)',code:['insert(word):','  node = root','  for ch in word:','    if ch not in node.children: create it','    node = node.children[ch]','  node.isEnd = true'],
 run(s,[w],F){w=String(w).toLowerCase();let n=s.root;for(let k=0;k<w.length;k++){const ch=w[k];if(n.c[ch])F('"'+ch+'" already exists: reuse the shared prefix.',2,{cls:{[n.c[ch].p]:'g'}});else{n.c[ch]=tnew(n.p+ch);F('"'+ch+'" is missing: create a new node.',3,{cls:{[n.c[ch].p]:'g'}})}n=n.c[ch]}n.e=true;F('Mark the last node as the end of "'+w+'".',5,{cls:{[n.p]:'b'}})}},
search:{label:'Search word',args:[['word','cat']],big:'O(L)',code:['search(word):','  node = root','  for ch in word:','    if ch missing: return false','    node = child','  return node.isEnd'],
 run(s,[w],F){w=String(w).toLowerCase();let n=s.root;for(let k=0;k<w.length;k++){const ch=w[k];if(!n.c[ch])return F('No child "'+ch+'" → "'+w+'" is not stored.',3,{cls:{[n.p]:'r'}});n=n.c[ch];F('Follow "'+ch+'".',2,{cls:{[n.p]:'g'}})}F(n.e?'Node is an end-of-word → found "'+w+'".':'Path exists but is not a word end → "'+w+'" is only a prefix.',5,{cls:{[n.p]:n.e?'g':'y'}})}},
prefix:{label:'startsWith prefix',args:[['prefix','ca']],big:'O(L)',code:['startsWith(prefix):','  node = root','  for ch in prefix:','    if ch missing: return false','    node = child','  return true   // no isEnd check'],
 run(s,[w],F){w=String(w).toLowerCase();let n=s.root;for(let k=0;k<w.length;k++){const ch=w[k];if(!n.c[ch])return F('No child "'+ch+'" → no stored word starts with "'+w+'".',3,{cls:{[n.p]:'r'}});n=n.c[ch];F('Follow "'+ch+'".',2,{cls:{[n.p]:'g'}})}F('Prefix path exists → some word starts with "'+w+'".',5,{cls:{[n.p]:'g'}})}}
}};

/* ================= Visualizers: algorithms & advanced ================= */
const rnd=()=>Array.from({length:9},()=>1+Math.floor(Math.random()*28));
function barsDraw(s,h){const c=h.c||{},dn=h.done||[];return '<div class="bars">'+s.a.map((v,k)=>'<div class="bar '+(c[k]||(dn.includes(k)?'b':''))+'" style="height:'+(v*7+24)+'px"><span>'+v+'</span></div>').join('')+'</div>'+(h.info?'<div class="out">'+esc(h.info)+'</div>':'')}
const sortDef=(name,big,code,run)=>({label:name,args:[],big,code,run});
VIZ.sorting={title:'Sorting: bars show comparisons, swaps, partitions and merges',
init:()=>({a:rnd(),cmp:0,swp:0}),draw:barsDraw,
status:s=>({comparisons:s.cmp,'swaps / writes':s.swp,n:s.a.length}),
ops:{
bubble:sortDef('Bubble sort','O(n²) time, O(1) space, stable',['for pass = 1 to n-1:','  for j = 0 to n-pass-1:','    if a[j] > a[j+1]: swap','  (largest bubbles to the end)'],(s,x,F)=>{s.cmp=s.swp=0;const a=s.a,n=a.length,dn=[];
 for(let p=0;p<n-1;p++){let sw=false;for(let j=0;j<n-p-1;j++){s.cmp++;F('Compare '+a[j]+' and '+a[j+1]+'.',2,{c:{[j]:'g',[j+1]:'g'},done:dn});if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];s.swp++;sw=true;F('Out of order → swap.',2,{c:{[j]:'y',[j+1]:'y'},done:dn})}}dn.push(n-p-1);if(!sw)break}
 F('Sorted.',3,{done:a.map((_,k)=>k)})}),
selection:sortDef('Selection sort','O(n²) time, O(1) space, not stable',['for i = 0 to n-2:','  min = i','  for j = i+1 to n-1: if a[j] < a[min]: min = j','  swap(a[i], a[min])'],(s,x,F)=>{s.cmp=s.swp=0;const a=s.a,n=a.length;
 for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){s.cmp++;F('Is '+a[j]+' smaller than the current minimum '+a[m]+'?',2,{c:{[m]:'y',[j]:'g'},done:a.map((_,k)=>k).filter(k=>k<i)});if(a[j]<a[m])m=j}
  if(m!==i){[a[i],a[m]]=[a[m],a[i]];s.swp++}F('Place the minimum at position '+i+'.',3,{c:{[i]:'y',[m]:'y'},done:a.map((_,k)=>k).filter(k=>k<i)})}F('Sorted.',3,{done:a.map((_,k)=>k)})}),
insertion:sortDef('Insertion sort','O(n²) worst, O(n) nearly sorted, stable',['for i = 1 to n-1:','  key = a[i]; j = i-1','  while j>=0 and a[j] > key:','    a[j+1] = a[j]; j--','  a[j+1] = key'],(s,x,F)=>{s.cmp=s.swp=0;const a=s.a,n=a.length;
 for(let i=1;i<n;i++){const key=a[i];let j=i-1;F('Take '+key+' and insert it into the sorted prefix.',1,{c:{[i]:'g'},done:a.map((_,k)=>k).filter(k=>k<i)});
  while(j>=0){s.cmp++;if(a[j]>key){a[j+1]=a[j];s.swp++;F('Shift '+a[j]+' right.',3,{c:{[j]:'y',[j+1]:'y'}});j--}else break}
  a[j+1]=key;F('Drop '+key+' into position '+(j+1)+'.',4,{c:{[j+1]:'g'},done:a.map((_,k)=>k).filter(k=>k<=i)})}F('Sorted.',4,{done:a.map((_,k)=>k)})}),
merge:sortDef('Merge sort','O(n log n) always, O(n) extra space, stable',['mergeSort(lo, hi):','  if lo >= hi: return','  mid = (lo+hi)/2','  mergeSort(lo, mid); mergeSort(mid+1, hi)','  merge the two sorted halves'],(s,x,F)=>{s.cmp=s.swp=0;const a=s.a;
 const ms=(lo,hi)=>{if(lo>=hi)return;const mid=(lo+hi)>>1;F('Split ['+lo+'..'+hi+'] into ['+lo+'..'+mid+'] and ['+(mid+1)+'..'+hi+'].',2,{c:Object.fromEntries(Array.from({length:hi-lo+1},(_,k)=>[lo+k,'b'])),done:[]});ms(lo,mid);ms(mid+1,hi);
  const L=a.slice(lo,mid+1),R=a.slice(mid+1,hi+1);let i=0,j=0,k=lo;while(i<L.length||j<R.length){let v;s.cmp++;if(j>=R.length||(i<L.length&&L[i]<=R[j])){v=L[i++]}else{v=R[j++]}a[k]=v;s.swp++;F('Merge: write '+v+' at index '+k+' (smaller front of the two halves).',4,{c:{[k]:'g'}});k++}};
 ms(0,a.length-1);F('Sorted.',4,{done:a.map((_,k)=>k)})}),
quick:sortDef('Quick sort (Lomuto)','O(n log n) avg, O(n²) worst, in-place',['quickSort(lo, hi):','  pivot = a[hi]; i = lo','  for j = lo to hi-1: if a[j] < pivot: swap(a[i++], a[j])','  swap(a[i], a[hi])   // pivot in final place','  quickSort(lo, i-1); quickSort(i+1, hi)'],(s,x,F)=>{s.cmp=s.swp=0;const a=s.a,dn=[];
 const qs=(lo,hi)=>{if(lo>hi)return;if(lo===hi){dn.push(lo);return}const p=a[hi];let i=lo;F('Partition ['+lo+'..'+hi+'] around pivot '+p+'.',1,{c:{[hi]:'r'},done:dn.slice()});
  for(let j=lo;j<hi;j++){s.cmp++;F('Is '+a[j]+' < pivot '+p+'?',2,{c:{[hi]:'r',[j]:'g',[i]:'y'},done:dn.slice()});if(a[j]<p){[a[i],a[j]]=[a[j],a[i]];s.swp++;if(i!==j)F('Yes → swap into the "smaller" zone.',2,{c:{[hi]:'r',[i]:'y',[j]:'y'},done:dn.slice()});i++}}
  [a[i],a[hi]]=[a[hi],a[i]];s.swp++;dn.push(i);F('Pivot '+p+' lands at its final index '+i+'.',3,{c:{[i]:'g'},done:dn.slice()});qs(lo,i-1);qs(i+1,hi)};
 qs(0,a.length-1);F('Sorted.',4,{done:a.map((_,k)=>k)})})
}};

/* ---- Binary search ---- */
VIZ.bsearch={title:'Binary search: halve the range each step',
init:()=>({a:[2,5,8,12,16,23,38,45,56,72,91,99]}),
draw:(s,h)=>rc(s.a.map((v,k)=>{const out=h.lo!=null&&(k<h.lo||k>h.hi);return cell(v,k===h.mid?'g':out?'e':'',k+(k===h.lo?'<br>lo':'')+(k===h.hi?'<br>hi':'')+(k===h.mid?'<br>mid':''))}).join('')),
status:s=>({n:s.a.length,'max steps':'⌊log₂ n⌋ + 1 = '+(Math.floor(Math.log2(s.a.length))+1),precondition:'array must be sorted'}),
ops:{
find:{label:'Binary search',args:[['target',23]],big:'O(log n)',code:['lo = 0; hi = n-1','while lo <= hi:','  mid = lo + (hi-lo)/2','  if a[mid] == x: return mid','  if a[mid] < x: lo = mid+1','  else: hi = mid-1','return -1'],
 run(s,[x],F){let lo=0,hi=s.a.length-1;while(lo<=hi){const mid=lo+((hi-lo)>>1);F('mid = '+lo+' + ('+hi+'−'+lo+')/2 = '+mid+'; a[mid] = '+s.a[mid]+'.',2,{lo,hi,mid});
  if(s.a[mid]===x)return F('a['+mid+'] equals '+x+' → found at index '+mid+'.',3,{lo,hi,mid});
  if(s.a[mid]<x){F(s.a[mid]+' < '+x+' → discard the left half.',4,{lo,hi,mid});lo=mid+1}else{F(s.a[mid]+' > '+x+' → discard the right half.',5,{lo,hi,mid});hi=mid-1}}
  F('Range is empty (lo > hi) → '+x+' is not present.',6,{lo:0,hi:-1})}},
lower:{label:'Lower bound (first ≥ x)',args:[['target',40]],big:'O(log n)',code:['lo = 0; hi = n','while lo < hi:','  mid = lo + (hi-lo)/2','  if a[mid] < x: lo = mid+1','  else: hi = mid','return lo   // insertion point'],
 run(s,[x],F){let lo=0,hi=s.a.length;while(lo<hi){const mid=lo+((hi-lo)>>1);F('Check a['+mid+'] = '+s.a[mid]+' against '+x+'.',2,{lo,hi:hi-1,mid});if(s.a[mid]<x){lo=mid+1;F('Too small → move lo to '+lo+'.',3,{lo,hi:hi-1,mid})}else{hi=mid;F('Big enough → keep it as a candidate, hi = '+hi+'.',4,{lo,hi:hi-1,mid})}}F('First index with value ≥ '+x+' is '+lo+' (also where '+x+' would be inserted).',5,{lo,hi:lo,mid:lo<s.a.length?lo:-1})}}
}};

/* ---- Union-Find ---- */
VIZ.unionfind={title:'Union-Find: union by rank + path compression',
init:()=>({p:[0,1,2,3,4,5,6,7],r:[0,0,0,0,0,0,0,0]}),
draw(s,h){const sets={};s.p.forEach((_,i)=>{let x=i;while(s.p[x]!==x)x=s.p[x];(sets[x]=sets[x]||[]).push(i)});const cl=h.cls||{};
 return lab('parent[] — a root points to itself')+rc(s.p.map((v,i)=>cell(v,cl[i]||'',i)).join(''),true)+lab('rank[]')+rc(s.r.map((v,i)=>cell(v,'',i)).join(''),true)+'<div class="out">Sets: '+Object.values(sets).map(a=>'{'+a.join(',')+'}').join('  ')+'</div>'},
status:s=>({elements:s.p.length,sets:s.p.filter((v,i)=>v===i).length,'cost':'≈ O(α(n)) per op'}),
ops:{
find:{label:'Find root',args:[['x',6]],big:'O(α(n)) amortized',code:['find(x):','  if parent[x] != x:','    parent[x] = find(parent[x])  // compress','  return parent[x]'],
 run(s,[x],F){const f=(v,cl)=>{if(s.p[v]!==v){F(v+' is not a root; go up to '+s.p[v]+'.',1,{cls:{[v]:'g'}});const r=f(s.p[v]);if(s.p[v]!==r){s.p[v]=r;F('Path compression: point '+v+' directly at root '+r+'.',2,{cls:{[v]:'y'}})}return r}return v};const r=f(x);F('Root of '+x+' is '+r+'.',3,{cls:{[r]:'b'}})}},
union:{label:'Union(a, b)',args:[['a',0],['b',1]],big:'O(α(n)) amortized',code:['union(a, b):','  ra = find(a); rb = find(b)','  if ra == rb: return (already together)','  attach the lower-rank root under the higher-rank root','  if ranks equal: rank[winner]++'],
 run(s,[a,b],F){const fd=v=>{while(s.p[v]!==v)v=s.p[v];return v};const ra=fd(a),rb=fd(b);F('Roots: find('+a+') = '+ra+', find('+b+') = '+rb+'.',1,{cls:{[ra]:'g',[rb]:'g'}});if(ra===rb)return F('Same root → already in the same set.',2,{});
  let w=ra,l=rb;if(s.r[ra]<s.r[rb]){w=rb;l=ra}s.p[l]=w;F('Attach the lower-rank root '+l+' under '+w+' (keeps trees shallow).',3,{cls:{[l]:'y',[w]:'b'}});if(s.r[ra]===s.r[rb]){s.r[w]++;F('Ranks were equal → rank['+w+'] becomes '+s.r[w]+'.',4,{cls:{[w]:'b'}})}}}
}};

/* ---- DP tables ---- */
VIZ.dp={title:'Dynamic programming: watch the table fill',
init:()=>({t:[],rows:[],cols:[],ttl:''}),
draw(s,h){if(!s.t.length)return '<div class="out">Run an operation to fill a DP table.</div>';const cl=h.cls||{};
 return '<table class="dp"><tr><td></td>'+s.cols.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr>'+s.t.map((row,i)=>'<tr><th>'+esc(s.rows[i])+'</th>'+row.map((v,j)=>'<td class="'+(cl[i+','+j]||'')+'">'+(v===null?'':v)+'</td>').join('')+'</tr>').join('')+'</table>'},
status:s=>({table:s.ttl||'—',cells:s.t.length?s.t.length*s.t[0].length:0}),
ops:{
lcs:{label:'Longest common subsequence',args:[['string A','ABCBD'],['string B','BDCB']],big:'O(m·n) time and space',code:['for i = 1..m, j = 1..n:','  if A[i] == B[j]:','    dp[i][j] = dp[i-1][j-1] + 1','  else:','    dp[i][j] = max(dp[i-1][j], dp[i][j-1])'],
 run(s,[A,B],F){A=String(A);B=String(B);s.ttl='LCS('+A+', '+B+')';s.rows=['∅',...A];s.cols=['∅',...B];s.t=Array.from({length:A.length+1},()=>Array(B.length+1).fill(null));for(let i=0;i<=A.length;i++)s.t[i][0]=0;for(let j=0;j<=B.length;j++)s.t[0][j]=0;
  F('Row/column 0 is the empty prefix, so LCS length is 0.',0,{});
  for(let i=1;i<=A.length;i++)for(let j=1;j<=B.length;j++){if(A[i-1]===B[j-1]){s.t[i][j]=s.t[i-1][j-1]+1;F(A[i-1]+' = '+B[j-1]+' → take diagonal + 1 = '+s.t[i][j]+'.',2,{cls:{[i+','+j]:'g',[(i-1)+','+(j-1)]:'b'}})}
   else{s.t[i][j]=Math.max(s.t[i-1][j],s.t[i][j-1]);F(A[i-1]+' ≠ '+B[j-1]+' → max(up '+s.t[i-1][j]+', left '+s.t[i][j-1]+') = '+s.t[i][j]+'.',4,{cls:{[i+','+j]:'g',[(i-1)+','+j]:'b',[i+','+(j-1)]:'b'}})}}
  F('LCS length = '+s.t[A.length][B.length]+' (bottom-right cell).',4,{cls:{[A.length+','+B.length]:'y'}})}},
coin:{label:'Coin change (min coins)',args:[['amount',7],['coins','1,3,4']],big:'O(amount × coins)',code:['dp[0] = 0; dp[1..amount] = ∞','for a = 1..amount:','  for coin in coins:','    if coin <= a: dp[a] = min(dp[a], dp[a-coin] + 1)'],
 run(s,[amt,cs],F){amt=Math.min(+amt,15);const coins=String(cs).split(',').map(Number).filter(x=>x>0);s.ttl='min coins for amounts 0..'+amt+' using ['+coins+']';s.rows=['dp'];s.cols=Array.from({length:amt+1},(_,k)=>k);s.t=[Array(amt+1).fill(null)];s.t[0][0]=0;F('dp[0] = 0: zero coins make amount 0.',0,{cls:{'0,0':'g'}});
  for(let a=1;a<=amt;a++){let best=Infinity,bc=null;for(const c of coins)if(c<=a&&s.t[0][a-c]+1<best){best=s.t[0][a-c]+1;bc=c}s.t[0][a]=best===Infinity?'∞':best;F('Amount '+a+': '+(bc?'best is coin '+bc+' + dp['+(a-bc)+'] → '+best+' coin(s).':'no coin fits → ∞.'),3,{cls:Object.assign({['0,'+a]:'g'},bc?{['0,'+(a-bc)]:'b'}:{})})}
  F('Answer for '+amt+': '+s.t[0][amt]+' coin(s).',3,{cls:{['0,'+amt]:'y'}})}}
}};

/* ---- N-Queens backtracking ---- */
VIZ.nqueens={title:'Backtracking: N-Queens',
init:()=>({n:4,q:[]}),
draw(s,h){const n=s.n;let o='<div class="grid" style="grid-template-columns:repeat('+n+',auto)">';for(let r=0;r<n;r++)for(let c=0;c<n;c++){const has=s.q[r]===c;const cl=h.bad&&h.bad[0]===r&&h.bad[1]===c?'r':has?'g':h.try&&h.try[0]===r&&h.try[1]===c?'y':(r+c)%2?'b':'';o+=cell(has?'♛':'',cl,'')}return o+'</div>'},
status:s=>({'board':s.n+'×'+s.n,queens:s.q.length,rule:'no shared row, column or diagonal'}),
ops:{
solve:{label:'Solve (first solution)',args:[['N (4–6)',4]],big:'exponential, pruned',code:['place(row):','  if row == N: solution found','  for col in 0..N-1:','    if safe(row, col): put queen; place(row+1)','    (if that fails) remove queen  // backtrack'],
 run(s,[n],F){n=Math.min(6,Math.max(4,n|0));s.n=n;s.q=[];const safe=(r,c)=>s.q.every((qc,qr)=>qc!==c&&Math.abs(qc-c)!==r-qr);
  const go=r=>{if(r===n){F('All '+n+' queens placed — solution found!',0,{});return true}for(let c=0;c<n;c++){if(safe(r,c)){s.q[r]=c;F('Row '+r+', column '+c+' is safe → place a queen.',3,{});if(go(r+1))return true;s.q.length=r;F('Dead end below → backtrack: remove the queen from row '+r+', column '+c+'.',4,{try:[r,c]})}else F('Row '+r+', column '+c+' is attacked → skip.',3,{bad:[r,c]})}return false};
  if(!go(0))F('No solution.',0,{})}}
}};

/* ---- Growth of complexity classes ---- */
VIZ.growth={title:'Big-O growth: how many steps for input size n?',
init:()=>({}),
draw(s,h){const rows=h.rows||[];if(!rows.length)return '<div class="out">Press Run to compare growth rates.</div>';const mx=Math.log10(Math.max(...rows.map(r=>r[1]))+1)||1;
 return rows.map(r=>'<div class="gbar"><b>'+r[0]+'</b><i style="width:'+Math.max(2,Math.log10(r[1]+1)/mx*62)+'%"></i><span>'+(r[1]>1e9?r[1].toExponential(1):Math.round(r[1]).toLocaleString('en-US'))+'</span></div>').join('')+'<div class="sub" style="text-align:start">Bar length uses a log scale, otherwise O(n²) would hide everything smaller.</div>'},
status:()=>({rule:'drop constants and lower-order terms'}),
ops:{run:{label:'Compare classes for n',args:[['n',20]],big:'',code:['O(1)      constant','O(log n)  halving','O(n)      one pass','O(n log n) good sorting','O(n²)     nested loops','O(2ⁿ)     all subsets'],
 run(s,[n],F){n=Math.max(2,Math.min(+n||20,60));const all=[['O(1)',1],['O(log n)',Math.log2(n)],['O(n)',n],['O(n log n)',n*Math.log2(n)],['O(n²)',n*n],['O(2ⁿ)',Math.pow(2,n)]];
  const notes=['constant — array index','logarithmic — binary search','linear — scan the array','linearithmic — merge sort','quadratic — nested loops','exponential — try every subset'];
  all.forEach((r,k)=>F('n = '+n+': '+r[0]+' ≈ '+(r[1]>1e9?r[1].toExponential(1):Math.round(r[1]))+' steps ('+notes[k]+').',k,{rows:all.slice(0,k+1)}))}}}};

/* ---- Naive string search ---- */
VIZ.strsearch={title:'Pattern matching: sliding the pattern along the text',
init:()=>({}),
draw(s,h){if(h.t===undefined)return '<div class="out">Press Run to slide the pattern.</div>';const T=String(h.t),P=String(h.p),sh=h.shift||0,cm=h.j;
 return lab('Text')+rc([...T].map((c,k)=>cell(c,h.hit&&k>=sh&&k<sh+P.length?'g':(cm!=null&&k===sh+cm?(h.ok?'g':'r'):''),k)).join(''),true)+lab('Pattern (shift = '+sh+')')+rc(Array.from({length:sh},()=>'<div class="cw"><div class="cell" style="visibility:hidden;min-width:34px;height:34px"></div></div>').join('')+[...P].map((c,k)=>cell(c,k<(cm==null?0:cm)?'b':(k===cm?(h.ok?'g':'r'):''),'')).join(''),true)},
status:()=>({naive:'O(n·m) worst case',KMP:'O(n + m) using the failure table'}),
ops:{naive:{label:'Naive search',args:[['text','ABABCABABA'],['pattern','ABABA']],big:'O(n·m)',code:['for shift = 0 to n-m:','  j = 0','  while j < m and text[shift+j] == pattern[j]: j++','  if j == m: match at shift'],
 run(s,[T,P],F){T=String(T);P=String(P);for(let sh=0;sh+P.length<=T.length;sh++){let j=0;while(j<P.length){const ok=T[sh+j]===P[j];F('Shift '+sh+': compare text['+(sh+j)+'] = '+T[sh+j]+' with pattern['+j+'] = '+P[j]+(ok?' ✓':' ✗ → slide by one.'),2,{t:T,p:P,shift:sh,j,ok});if(!ok)break;j++}
  if(j===P.length)return F('Full match at index '+sh+'.',3,{t:T,p:P,shift:sh,hit:1})}F('No match found.',3,{t:T,p:P,shift:0})}}}};

/* ---- Set operations ---- */
VIZ.sets={title:'Set operations on two sets',
init:()=>({A:[1,2,3,4],B:[3,4,5,6]}),
draw:(s,h)=>lab('Set A')+rc(s.A.map(v=>cell(v,(h.cls&&h.cls['A'+v])||'','')).join(''),true)+lab('Set B')+rc(s.B.map(v=>cell(v,(h.cls&&h.cls['B'+v])||'','')).join(''),true)+lab('Result')+rc((h.res||[]).map(v=>cell(v,'g','')).join('')||'<div class="sub">empty</div>',true),
status:s=>({'|A|':s.A.length,'|B|':s.B.length,'set cost':'O(1) add/contains (hash set)'}),
ops:{
union:{label:'Union A ∪ B',args:[],big:'O(|A|+|B|)',code:['result = new Set()','for x in A: result.add(x)','for x in B: result.add(x)   // duplicates ignored'],run(s,a,F){const r=[];s.A.forEach(v=>{r.push(v);F('Add '+v+' from A.',1,{res:r.slice(),cls:{['A'+v]:'g'}})});s.B.forEach(v=>{if(r.includes(v))F(v+' is already in the result → ignored.',2,{res:r.slice(),cls:{['B'+v]:'y'}});else{r.push(v);F('Add '+v+' from B.',2,{res:r.slice(),cls:{['B'+v]:'g'}})}})}},
inter:{label:'Intersection A ∩ B',args:[],big:'O(min(|A|,|B|))',code:['result = new Set()','for x in A:','  if B.has(x): result.add(x)'],run(s,a,F){const r=[];s.A.forEach(v=>{if(s.B.includes(v)){r.push(v);F(v+' is in both → keep.',2,{res:r.slice(),cls:{['A'+v]:'g',['B'+v]:'g'}})}else F(v+' is not in B → skip.',2,{res:r.slice(),cls:{['A'+v]:'r'}})})}},
diff:{label:'Difference A − B',args:[],big:'O(|A|)',code:['result = new Set()','for x in A:','  if not B.has(x): result.add(x)'],run(s,a,F){const r=[];s.A.forEach(v=>{if(!s.B.includes(v)){r.push(v);F(v+' is only in A → keep.',2,{res:r.slice(),cls:{['A'+v]:'g'}})}else F(v+' is also in B → drop.',2,{res:r.slice(),cls:{['A'+v]:'r'}})})}}
}};

/* ---- Fenwick tree ---- */
function fwUpd(t,i,d){for(;i<t.length;i+=i&-i)t[i]+=d}
VIZ.fenwick={title:'Fenwick tree (Binary Indexed Tree): prefix sums in O(log n)',
init:()=>{const a=[3,2,-1,6,5,4,-3,3],t=Array(9).fill(0);a.forEach((v,k)=>fwUpd(t,k+1,v));return{a,t}},
draw:(s,h)=>lab('Original values (1-indexed)')+rc(s.a.map((v,k)=>cell(v,'',k+1)).join(''),true)+lab('BIT: tree[i] stores the sum of the last lowbit(i) values ending at i')+rc(s.t.slice(1).map((v,k)=>{const i=k+1,lb=i&-i;return cell(v,(h.cls&&h.cls[i])||'',i+'<br>('+(i-lb+1)+'..'+i+')')}).join(''),true)+(h.info?'<div class="out">'+esc(h.info)+'</div>':''),
status:()=>({'lowbit(i)':'i & −i',update:'i += lowbit(i)',query:'i −= lowbit(i)'}),
ops:{
query:{label:'Prefix sum query',args:[['index',6]],big:'O(log n)',code:['query(i):','  sum = 0','  while i > 0:','    sum += tree[i]','    i -= i & -i'],
 run(s,[i],F){if(!(i>=1&&i<=8))return F('Index must be 1..8.',0,{});let sum=0;while(i>0){sum+=s.t[i];F('Add tree['+i+'] = '+s.t[i]+' → running sum '+sum+'. Next i = '+i+' − '+(i&-i)+' = '+(i-(i&-i))+'.',3,{cls:{[i]:'g'},info:'sum = '+sum});i-=i&-i}F('Prefix sum = '+sum+'.',1,{info:'sum = '+sum})}},
update:{label:'Add delta at index',args:[['index',3],['delta',5]],big:'O(log n)',code:['update(i, d):','  while i <= n:','    tree[i] += d','    i += i & -i'],
 run(s,[i,d],F){if(!(i>=1&&i<=8))return F('Index must be 1..8.',0,{});s.a[i-1]+=d;for(;i<=8;i+=i&-i){s.t[i]+=d;F('tree['+i+'] += '+d+'. Next i = '+i+' + '+(i&-i)+' = '+(i+(i&-i))+'.',2,{cls:{[i]:'y'}})}F('Update propagated to every node that covers the index.',1,{})}}
}};

/* ================= Lesson content ================= */
const SECTIONS=['Foundations','Linear structures','Non-linear structures','Algorithms','Advanced','Interview prep'];
const LESSONS=[];const L=o=>LESSONS.push(o);
const QANOTE=t=>'<div class="callout">'+t+'</div>';

L({id:'intro',sec:0,t:'Course introduction',
obj:['Know what this course covers and how to study it','Follow a 4-week plan that fits interview preparation','Use one repeatable method for every interview problem'],
why:'<p>Under stress people rarely forget how to think — they forget names, formulas and code shapes. This course rebuilds the mental models first (what is stored, where, and what each operation costs) so the syntax follows naturally. Every structure has an animation you can pause and step through.</p>',
qa:QANOTE('<p>QA and SDET interviews mix coding with test design. Expect to write a small function <em>and</em> list the edge cases you would test. Each lesson ends with QA-flavoured questions for exactly this.</p>'),
model:'<p>Think of a data structure as a <strong>container with rules</strong>. Arrays are numbered lockers, linked lists are a treasure hunt of clues, stacks are plates, queues are a line at a shop, hash tables are a filing cabinet with a smart index, trees are org charts, graphs are road maps.</p>',
def:'<p><strong>Data structure</strong>: a way of organising data in memory so specific operations are efficient. <strong>Algorithm</strong>: a finite sequence of steps that solves a problem. <strong>Complexity</strong>: how time or memory grows as input size <em>n</em> grows.</p>',
walk:'<h3>How to use these lessons</h3><ul><li>Each visualizer has Play, Pause, Step back, Step forward, Reset and a speed slider (0.25× to 4×). The highlighted pseudocode line matches the current step.</li></ul><h3>Four-week study plan</h3>'+T(['Week','Focus','Lessons'],[['1','Foundations, arrays, strings, linked lists','Complexity, Arrays, Strings, Linked lists'],['2','Stacks, queues, hash tables, trees','Stacks, Queues, Hash tables, Trees, BST'],['3','Heaps, graphs, tries, sorting, searching','Heaps, Graphs, Tries, Sorting, Searching'],['4','Recursion, DP, advanced, mock interviews','Recursion, DP, Advanced, Question bank']])+'<h3>The six-step interview method</h3><ol><li><strong>Clarify</strong>: inputs, outputs, size limits, duplicates, empty input?</li><li><strong>Examples</strong>: one normal case, one edge case.</li><li><strong>Brute force</strong>: say it out loud, state its complexity.</li><li><strong>Optimise</strong>: which structure removes the repeated work? (hash map for lookups, heap for top-k, stack for nesting, two pointers for sorted data.)</li><li><strong>Code</strong> cleanly with meaningful names.</li><li><strong>Test</strong>: walk your examples and edge cases by hand.</li></ol>',
code:['function solve(input):\n  validate(input)            // empty? null? wrong type?\n  brute = simplestCorrectWay(input)\n  return optimise(brute)     // pick the structure that removes repeated work',`// Interview skeleton in JavaScript
function solve(input) {
  if (!Array.isArray(input) || input.length === 0) return null; // edge cases first
  // 1) simplest correct version
  // 2) improve using the right data structure
}
console.assert(solve([]) === null, "empty input");`],
pit:['Coding before clarifying the problem','Optimising before having a correct brute force','Skipping the manual test at the end'],
cmp:'<p>There is no "best" structure — only the best trade-off for the operations you need most. Every lesson has a comparison section to help you choose.</p>',
real:['Databases (B-trees, hash indexes)','Browsers (DOM tree, call stack, event queue)','Operating systems (schedulers use queues and heaps)'],
iq:[['How do you approach an unfamiliar problem?','Clarify, give examples, state a brute force with its cost, then look for the structure that removes repeated work, code, and test with edge cases.'],['Why does Big-O ignore constants?','Because it describes growth as n gets large; a constant factor does not change the growth curve.'],['What is the difference between a data structure and an algorithm?','A structure organises data; an algorithm is a procedure that uses structures to solve a problem.'],['Which structure gives fast lookup by key?','A hash table (average O(1)); a balanced tree gives O(log n) with sorted order.'],['Why practise by hand?','Interviews test whether you can explain each step, not whether you remember a library call.']],
ex:[['List three real programs you use daily and guess one data structure inside each.','Browser back button → stack; print queue → queue; contacts search-as-you-type → trie or sorted array.'],['Write the six-step method from memory.','Clarify, Examples, Brute force, Optimise, Code, Test.']],
quiz:[['What do you do FIRST in an interview problem?',['Write code','Clarify inputs and edge cases','Optimise',"Pick the data structure and state its complexity"],1,'Clarifying prevents solving the wrong problem.'],['Big-O describes…',['exact running time in seconds','growth rate as n grows','memory address size','number of lines'],1,'It is about how cost grows.'],['A brute-force solution is…',["a last resort when no better idea appears",'a correct baseline to improve','always O(1)','forbidden'],1,'It gives a correct starting point.'],['Your code works for the example. What do you do before you say you are done?',['Rename the variables','Try an empty and a one-item input','Explain how the language runs it','Rewrite it with recursion'],1,'Empty and tiny inputs break more solutions than large ones do.'],['Test design belongs in QA interviews because…',['coding is irrelevant','you must show edge-case thinking','tests are automatic','APIs never fail'],1,'Interviewers look for edge-case thinking.']],
sum:['Structures trade time, memory and simplicity','Follow the six-step method every time','Practise by stepping through animations','Always finish with edge-case tests'],
quick:'Data structures organise data for fast operations. I clarify the problem, give a brute force with complexity, optimise with the right structure, code it, and test edge cases.'});

L({id:'complexity',sec:0,t:'Foundations & complexity',
obj:['Explain ADT vs implementation, and stack vs heap memory','Read and write Big-O, Big-Omega and Big-Theta','Analyse loops, recursion and amortized cost'],
why:'<p>Complexity is the language interviewers use to compare solutions. Memory knowledge explains why arrays are fast, why linked lists are not, and why some bugs (null pointers, stack overflow) exist at all.</p>',
qa:QANOTE('<p>Performance tests are complexity in practice: run with n, 10n, 100n and see how time grows. A test that passes with 10 rows but times out with 1 million rows found an O(n²) bug.</p>'),
model:'<p><strong>Memory</strong> is a huge row of numbered boxes (bytes). The <strong>stack</strong> holds function calls and local variables (fast, small, automatic). The <strong>heap</strong> holds objects created at run time (large, flexible, must be managed or garbage collected). A <strong>pointer/reference</strong> is a box holding another box\'s address.</p><pre class="code" dir="ltr">Stack (fast, small)         Heap (large, flexible)\n+----------------+          +--------------------+\n| n = 5          |          | 0x9A10: [3,8,1,...] |\n| arr -> 0x9A10  |--------->| 0x9B44: {name:..}   |\n+----------------+          +--------------------+</pre>',
def:'<p><strong>Abstract Data Type (ADT)</strong>: what operations exist and what they promise (e.g. Stack: push, pop, peek). <strong>Implementation</strong>: how it is built (array or linked list). <strong>Big-O</strong>: an upper bound on growth. <strong>Big-Omega</strong>: a lower bound. <strong>Big-Theta</strong>: a tight bound (both). <strong>Amortized</strong>: average cost per operation over a long sequence. <strong>Contiguous</strong>: stored side by side. <strong>Cache locality</strong>: nearby memory is loaded together, so sequential access is fast. <strong>Linear</strong> structures have one successor per item; <strong>non-linear</strong> ones (trees, graphs) do not. <strong>Primitive</strong> types are built in (int, boolean); <strong>composite</strong> types combine them (arrays, objects).</p>',
viz:['growth'],
walk:'<h3>How to analyse code</h3><ol><li>Count how many times the innermost statement runs as a function of n.</li><li>Sequential blocks add: O(n) + O(n²) = O(n²).</li><li>Nested loops multiply: n × n = O(n²).</li><li>Halving the input each step gives O(log n).</li><li>Recursion: count calls × work per call (Fibonacci without memo is O(2ⁿ)).</li><li>Space: extra memory you allocate, including the recursion stack.</li></ol><h3>Amortized analysis</h3><p>Appending to a dynamic array occasionally copies everything (O(n)) but that happens so rarely (doubling) that the average cost per append is O(1).</p>',
cx:[['Array index','O(1)','O(1)','O(1)','Address arithmetic'],['Binary search','O(1)','O(log n)','O(log n)','Halves range'],['Single loop','O(n)','O(n)','O(n)','Touches each item once'],['Merge sort','O(n log n)','O(n log n)','O(n log n)','log n levels × n work'],['Nested loops','O(n²)','O(n²)','O(n²)','n × n pairs'],['All subsets','O(2ⁿ)','O(2ⁿ)','O(2ⁿ)','Each item in or out']],
code:['// count operations\nsum = 0                    // O(1)\nfor i in 0..n-1:           // n times\n  sum += a[i]              // O(1)   → total O(n)',`function pairs(a) {            // O(n^2) time, O(1) space
  let count = 0;
  for (let i = 0; i < a.length; i++)       // n iterations
    for (let j = i + 1; j < a.length; j++) // about n/2 iterations each
      count++;                              // constant work
  return count;                             // n(n-1)/2 -> O(n^2)
}`],
pit:['Saying O(2n) is different from O(n) — constants are dropped','Forgetting recursion uses stack space (O(depth))','Confusing worst case with average case','Treating amortized as "usually" instead of "over any sequence"'],
cmp:'<p>Time vs space: a hash set trades O(n) memory for O(1) lookups. Always state both costs when you propose a solution.</p>',
real:['Database query planners choose algorithms by estimated complexity','Load-test analysis of response time versus users','Choosing sort algorithms in language libraries'],
iq:[['Difference between O, Ω and Θ?','O is an upper bound, Ω a lower bound, Θ a tight bound. People say "O" informally for the tight worst case.'],['Why is dynamic array append O(1) amortized?','Doubling means the total copy work over n appends is about 2n, so each append costs a constant on average.'],['What is the space complexity of recursion?','O(depth of recursion) for the call stack.'],['Stack vs heap memory?','Stack: automatic, fast, small, per call. Heap: dynamic, larger, needs allocation and freeing or GC.'],['What is O(log n) intuitively?','Each step throws away a constant fraction of the input, like halving.']],
ex:[['Complexity of: for i in 1..n: for j in 1..i: work()','n(n+1)/2 → O(n²).'],['Complexity of: i = n; while i > 1: i = i/2','O(log n).']],
quiz:[["What is the time cost of for i in 0..n: for j in 0..n?",['O(n)','O(n log n)','O(n²)','O(log n)'],2,'Nested loops multiply.'],["A loop halves the remaining range each time. What does it cost?",['O(n)','O(log n)','O(1)','O(n²)'],1,'Repeated halving gives log n steps.'],['Which memory holds call frames?',['Heap','Stack','Disk','Cache only'],1,'Function calls use the call stack.'],["In complexity notation, Θ (theta) gives the…",['upper bound','lower bound','tight bound','average only'],2,'Theta bounds from both sides.'],['Amortized O(1) means…',['every op is O(1)','average over a sequence is O(1)',"the worst case is O(1) when the input is sorted",'uses no memory'],1,'Individual ops can be expensive.']],
sum:['ADT = promises, implementation = how','Drop constants and lower-order terms','Loops multiply, blocks add','Recursion costs stack space'],
quick:'Big-O bounds how cost grows with n. I count loop iterations, multiply nested loops, add sequential blocks, and remember recursion uses O(depth) stack. Amortized means average over a sequence.'});

L({id:'arrays',sec:1,t:'Arrays (flagship lesson)',
obj:['Compute the address of any element in 1D, 2D and 3D arrays','Explain static vs dynamic arrays and amortized append','Solve classic array patterns: two pointers, sliding window, Kadane, prefix sums'],
why:'<p>Arrays are the foundation: strings, matrices, heaps, hash tables and dynamic lists are all built on them. Their power is <strong>O(1) random access</strong> and cache-friendly layout; their cost is <strong>O(n) insertion and deletion</strong> in the middle because elements must shift.</p>',
qa:QANOTE('<p>Arrays are the test data provider: parameterised tests iterate over arrays of inputs. Probe empty arrays, a single element, all duplicates, negative or out-of-bounds indices, very large arrays, and <code>null</code>/<code>undefined</code> entries. To unit-test insert/delete, assert size, order of the remaining items and that no stale value remains.</p>'),
model:'<p>An array is a row of same-sized boxes placed side by side. Knowing where box 0 sits (the <strong>base address</strong>) and how big each box is (<strong>element size</strong>), the computer jumps straight to any box with one multiplication and one addition.</p><pre class="code" dir="ltr">index:     0     1     2     3     4\nvalue:   [ 4 ] [ 8 ] [15 ] [16 ] [23 ]\naddress: 1000  1004  1008  1012  1016   (4 bytes per int)\n\naddress(i) = base + i * element_size</pre>',
def:'<p><strong>Array</strong>: a fixed or growable sequence of elements of the same type stored in <strong>contiguous</strong> memory and accessed by a zero-based integer <strong>index</strong>. <strong>Capacity</strong>: slots allocated. <strong>Size (length)</strong>: slots in use. <strong>Static array</strong>: capacity fixed at creation. <strong>Dynamic array</strong>: reallocates to a bigger block when full (JS Array, Python list, Java ArrayList, C++ vector). <strong>Row-major</strong>: rows stored one after another (C, Java, JS, Python, NumPy default). <strong>Column-major</strong>: columns stored one after another (Fortran, MATLAB, R).</p>',
viz:['array','matrix','array3d'],
walk:`<h3>1D operations</h3><ul><li><strong>Access / update</strong> <code>a[i]</code>: O(1) via the address formula. Check <code>0 ≤ i &lt; size</code>.</li><li><strong>Traverse</strong>: visit each index, O(n).</li><li><strong>Insert at index i</strong>: shift items i..end right by one, write, size++. Cost n−i shifts. Start = worst (n), end = best (0 shifts).</li><li><strong>Delete at index i</strong>: shift items i+1..end left, size−−. Same shifting cost.</li><li><strong>Linear search</strong>: O(n). <strong>Binary search</strong> on sorted data: O(log n).</li><li><strong>Reverse</strong> in place with two indices swapping toward the middle: O(n) time, O(1) space.</li><li><strong>Rotate</strong> by k: reverse whole array, reverse first k, reverse the rest — O(n), O(1) space.</li></ul>
<h3>Static vs dynamic arrays</h3><p>When a dynamic array is full it allocates a bigger block (growth factor 2× in many runtimes, about 1.5× in others), copies everything, and frees the old block. One resize costs O(n), but with geometric growth the total copying over n appends is 1+2+4+…+n &lt; 2n, so <strong>append is amortized O(1)</strong>. A factor of 1.5 wastes less memory and lets freed blocks be reused; 2 needs fewer copies.</p>
<h3>2D arrays (matrices)</h3><p>Row-major address of <code>a[i][j]</code> in an R×C matrix: <code>base + (i*C + j) * size</code>. Column-major: <code>base + (j*R + i) * size</code>. Iterate in the order the memory is stored (row by row for row-major) for cache speed; walking the other way jumps C elements at a time. <strong>Jagged arrays</strong> are arrays of arrays with different row lengths (Java <code>int[][]</code>, JS, Python); C's <code>int a[R][C]</code> is one contiguous block.</p>
${C(`// Matrix patterns (JavaScript)
const transpose = m => m[0].map((_, j) => m.map(row => row[j]));
function multiply(A, B) {                    // (r x k) * (k x c), O(r*k*c)
  const r = A.length, k = B.length, c = B[0].length;
  const R = Array.from({ length: r }, () => Array(c).fill(0));
  for (let i = 0; i < r; i++)
    for (let j = 0; j < c; j++)
      for (let t = 0; t < k; t++) R[i][j] += A[i][t] * B[t][j];
  return R;
}
// Diagonal: for i: m[i][i]. Anti-diagonal: m[i][n-1-i].
// Zig-zag: group cells by i+j; reverse every other group.
// 2D prefix sums: P[i][j] = m[i-1][j-1] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]
// sum of rectangle (r1,c1)-(r2,c2) = P[r2+1][c2+1]-P[r1][c2+1]-P[r2+1][c1]+P[r1][c1]`)}
<h3>3D and N-D arrays</h3><p>An L×R×C array is L layers, each an R×C matrix. Row-major address of <code>a[i][j][k]</code> = <code>base + (i*R*C + j*C + k) * size</code>. Generally, for dimensions d₁…dₙ the offset is a sum of index × product of all later dimensions. Uses: colour images (height × width × channels), video frames, tensors in machine learning, time × row × column reports.</p>
<h3>Multi-dimensional pitfalls</h3><ul><li>JS: <code>Array(3).fill([])</code> makes three references to the <strong>same</strong> row. Use <code>Array.from({length:3},()=>[])</code>.</li><li>Java/JS/Python "2D arrays" are arrays of references (rows can differ); C multidimensional arrays are one block.</li><li>Passing an array to a function passes a reference (JS, Java, Python): mutations are visible to the caller. C passes a pointer and loses the length — pass it separately.</li><li>Confusing <code>[row][col]</code> with <code>[x][y]</code> (which is often column first).</li></ul>
<h3>Arrays of objects, parallel arrays, copying, typed arrays</h3><p>An array of objects stores <em>references</em>; parallel arrays keep <code>names[i]</code> and <code>ages[i]</code> aligned by index (compact, but easy to desync). Copies: <code>[...a]</code>, <code>a.slice()</code> are <strong>shallow</strong> (nested objects are shared); <code>structuredClone(a)</code> is deep. JS <code>ArrayBuffer</code> + typed arrays (<code>Uint8Array</code>, <code>Float64Array</code>) give true contiguous fixed-type memory.</p>
<h3>Classic patterns</h3>${C(`// Two pointers on a sorted array: pair with target sum, O(n)
function twoSum(a, t){ let l=0, r=a.length-1;
  while (l<r){ const s=a[l]+a[r]; if(s===t) return [l,r]; s<t ? l++ : r--; } return null; }

// Sliding window: max sum of any k consecutive items, O(n)
function maxWindow(a,k){ let w=0,best=-Infinity;
  for(let i=0;i<a.length;i++){ w+=a[i]; if(i>=k) w-=a[i-k]; if(i>=k-1) best=Math.max(best,w);} return best; }

// Kadane: maximum subarray sum, O(n)
function kadane(a){ let cur=a[0], best=a[0];
  for(let i=1;i<a.length;i++){ cur=Math.max(a[i],cur+a[i]); best=Math.max(best,cur);} return best; }

// Dutch national flag: sort 0/1/2 in place, one pass
function sort012(a){ let lo=0,mid=0,hi=a.length-1;
  while(mid<=hi){ if(a[mid]===0){[a[lo],a[mid]]=[a[mid],a[lo]];lo++;mid++;}
    else if(a[mid]===1) mid++; else {[a[mid],a[hi]]=[a[hi],a[mid]];hi--;} } }

// Prefix sums: sum of a[l..r] in O(1) after O(n) setup
const prefix=a=>a.reduce((p,x,i)=>(p.push(p[i]+x),p),[0]); // sum(l,r)=P[r+1]-P[l]

// Difference array: add v to a[l..r] in O(1); rebuild with a running sum
// d[l]+=v; d[r+1]-=v;  final a[i] = a[i-1] + d[i]

// Merge intervals: sort by start, extend the last interval when overlapping
function merge(iv){ iv.sort((x,y)=>x[0]-y[0]); const out=[iv[0]];
  for(const [s,e] of iv.slice(1)){ const last=out[out.length-1];
    s<=last[1] ? last[1]=Math.max(last[1],e) : out.push([s,e]); } return out; }`)}`,
cx:[['Access a[i]','O(1)','O(1)','O(1)','Address arithmetic'],['Update a[i]','O(1)','O(1)','O(1)','Direct write'],['Append (dynamic)','O(1)','O(1) amortized','O(n)','Resize copies all items'],['Insert at index i','O(1) at end','O(n)','O(n)','Shift n−i items right'],['Delete at index i','O(1) at end','O(n)','O(n)','Shift n−i−1 items left'],['Linear search','O(1)','O(n)','O(n)','Scan until found'],['Binary search (sorted)','O(1)','O(log n)','O(log n)','Halve the range'],['Space','—','O(n)','O(n)','Dynamic arrays may keep spare capacity']],
code:['insert(a, i, x):\n  if size == capacity: grow()\n  for k = size-1 down to i:\n    a[k+1] = a[k]\n  a[i] = x\n  size++',`class DynamicArray {
  constructor() { this.cap = 2; this.size = 0; this.data = new Array(this.cap); }
  get(i) { if (i < 0 || i >= this.size) throw new RangeError("index"); return this.data[i]; }
  append(x) {
    if (this.size === this.cap) this._grow();   // occasional O(n)
    this.data[this.size++] = x;                 // usual O(1)
  }
  insert(i, x) {
    if (i < 0 || i > this.size) throw new RangeError("index");
    if (this.size === this.cap) this._grow();
    for (let k = this.size - 1; k >= i; k--) this.data[k + 1] = this.data[k]; // shift right
    this.data[i] = x; this.size++;
  }
  remove(i) {
    if (i < 0 || i >= this.size) throw new RangeError("index");
    for (let k = i; k < this.size - 1; k++) this.data[k] = this.data[k + 1];  // shift left
    this.data[--this.size] = undefined;          // clear the stale slot
  }
  _grow() { this.cap *= 2; const n = new Array(this.cap);
    for (let i = 0; i < this.size; i++) n[i] = this.data[i]; this.data = n; }
}`],
pit:['Off-by-one: valid indices are 0..n−1, and insert positions are 0..n','Shifting in the wrong direction and overwriting data (shift right from the end, left from the start)','Assuming <code>a.length</code> equals capacity','Modifying an array while iterating over it','Shallow copies sharing nested objects','Integer overflow when summing large values (in C/Java)'],
cmp:'<p><strong>Array vs linked list</strong>: arrays win on access, cache locality and memory per item; lists win on insertion/deletion when you already hold the node. In practice arrays (dynamic) win most benchmarks because of cache behaviour. Use a hash set when you mainly need membership tests; a deque when you add/remove at both ends.</p>',
real:['JS <code>Array</code>, Python <code>list</code>, Java <code>ArrayList</code>, C++ <code>std::vector</code>','Image buffers, audio samples, game grids','NumPy / tensors (N-dimensional arrays)','Backing storage for heaps, hash tables, stacks, queues'],
iq:[['Why is array access O(1)?','The address is base + index × element size: one multiplication and one addition regardless of n.'],['Why is inserting in the middle O(n)?','Every element after the position must shift one slot to keep the memory contiguous.'],['Explain amortized O(1) append.','Resizing doubles capacity, so the total copying over n appends is under 2n; the average cost per append is constant.'],['Row-major vs column-major?','Row-major stores each row contiguously (address = base + (i·C + j)·size); column-major stores each column contiguously (base + (j·R + i)·size). Traverse in storage order for speed.'],['Reverse an array in place.','Swap a[l] and a[r] while l < r, moving inward. O(n) time, O(1) space.'],['Find the maximum subarray sum.','Kadane: cur = max(x, cur + x); best = max(best, cur). O(n).'],['QA: how do you test an array-based feature?','Empty, single element, duplicates, boundaries (first/last index), out-of-range and negative indices, huge sizes, and invalid types.']],
ex:[['Rotate [1,2,3,4,5] right by 2 in O(1) extra space.','Reverse all → [5,4,3,2,1]; reverse first 2 → [4,5,3,2,1]; reverse the rest → [4,5,1,2,3].'],['Address of a[2][3] in a 4×5 int matrix at base 2000, row-major?','offset = 2×5 + 3 = 13 → 2000 + 13×4 = 2052.'],['Address of a[1][2][3] in a 2×3×4 int array at base 500?','offset = 1×12 + 2×4 + 3 = 23 → 500 + 92 = 592.'],['Remove duplicates from a sorted array in place.','Keep a write index w; copy a[r] to a[++w] whenever a[r] ≠ a[w]. Return w+1.']],
quiz:[['Address of a[i] with base B and element size s?',['B + i','B + i·s','B·i·s','B − i·s'],1,'Offset is index times element size.'],['Cost to insert at the start of an array of n items?',['O(1)','O(log n)','O(n)','O(n²)'],2,'Everything shifts right.'],['Row-major offset of a[i][j] in R×C?',['i·R + j','i·C + j','j·C + i','i + j'],1,'Each row has C items.'],['Why is dynamic append amortized O(1)?',['it never copies','doubling makes copies rare','it uses linked nodes','it sorts data'],1,'Geometric growth keeps total copying linear.'],['Array(3).fill([]) in JS creates…',['three separate arrays','three references to one array','a 3×3 matrix','an error'],1,'fill reuses the same object.'],['Kadane\'s algorithm finds…',['median','max subarray sum','duplicates','the mode'],1,'Best sum of a contiguous run.']],
sum:['Contiguous memory gives O(1) access via base + i·size','Insert/delete shift items: O(n)','Dynamic append is amortized O(1)','Row-major: i·C + j; 3D: i·R·C + j·C + k','Patterns: two pointers, sliding window, Kadane, prefix sums'],
quick:'An array stores same-sized items contiguously, so any index is found by base plus index times size in O(1). Inserting or deleting in the middle shifts items, O(n). Dynamic arrays double when full, making append amortized O(1).'});

L({id:'strings',sec:1,t:'Strings',
obj:['Explain immutability, encodings and string vs char array','Use a builder to avoid O(n²) concatenation','Trace naive pattern matching and describe KMP and Rabin–Karp'],
why:'<p>Text is everywhere: logs, URLs, JSON, test data. Most string interview questions are array problems with characters instead of numbers.</p>',
qa:QANOTE('<p>Test with empty strings, whitespace, very long text, Unicode (emoji, accents, right-to-left text), mixed case, and special characters like quotes and newlines. Off-by-one and encoding bugs hide here.</p>'),
model:'<p>A string is a sequence of characters, often stored as an array of code units. In many languages (JS, Java, Python, C#) strings are <strong>immutable</strong>: "changing" one creates a new string.</p>',
def:'<p><strong>ASCII</strong>: 128 characters in 7 bits. <strong>Unicode</strong>: a catalogue giving every symbol a code point. <strong>UTF-8</strong>: variable-length encoding (1–4 bytes) — ASCII stays 1 byte. <strong>Immutable</strong>: cannot be modified after creation. <strong>Palindrome</strong>: reads the same both ways. <strong>Anagram</strong>: same letters, different order.</p>',
viz:['strsearch'],
walk:`<ul><li><strong>Concatenation in a loop</strong> copies every time: O(n²). Collect pieces in an array and <code>join</code> (a StringBuilder).</li><li><strong>Anagram check</strong>: count letters in a 26-slot array or hash map, O(n).</li><li><strong>Palindrome</strong>: two pointers from both ends, O(n).</li><li><strong>KMP</strong> precomputes a failure table (longest proper prefix that is also a suffix) so the text pointer never moves backwards: O(n+m).</li><li><strong>Rabin–Karp</strong> compares rolling hashes of windows, verifying only on hash equal: average O(n+m), worst O(nm).</li></ul>${C(`function isPalindrome(s){ s=s.toLowerCase().replace(/[^a-z0-9]/g,"");
  let l=0,r=s.length-1; while(l<r) if(s[l++]!==s[r--]) return false; return true; }
function isAnagram(a,b){ if(a.length!==b.length) return false; const c={};
  for(const ch of a) c[ch]=(c[ch]||0)+1;
  for(const ch of b){ if(!c[ch]) return false; c[ch]--; } return true; }
function failureTable(p){ const f=[0]; let k=0;          // KMP prefix function
  for(let i=1;i<p.length;i++){ while(k&&p[i]!==p[k]) k=f[k-1]; if(p[i]===p[k]) k++; f[i]=k; } return f; }`)}`,
cx:[['Index s[i]','O(1)','O(1)','O(1)','Array-backed'],['Concatenate two','O(n+m)','O(n+m)','O(n+m)','New string copied'],['Naive search','O(n)','O(nm)','O(nm)','Restart at each shift'],['KMP','O(n+m)','O(n+m)','O(n+m)','No backtracking on text'],['Rabin–Karp','O(n+m)','O(n+m)','O(nm)','Hash collisions']],
code:['naive(text, pat):\n  for shift = 0..n-m:\n    j = 0\n    while j<m and text[shift+j]==pat[j]: j++\n    if j==m: report shift',`function naive(t,p){ const hits=[];
  for(let s=0;s+p.length<=t.length;s++){ let j=0;
    while(j<p.length && t[s+j]===p[j]) j++;
    if(j===p.length) hits.push(s); }
  return hits; }`],
pit:['Using <code>+=</code> in big loops','Assuming one character equals one byte or one JS code unit (emoji use two UTF-16 units)','Comparing with <code>==</code> in Java (use equals)','Ignoring case and locale'],
cmp:'<p>Char array for in-place edits; string for safe sharing; builder for many appends; trie for many prefix queries; hash map of counts for anagram-style problems.</p>',
real:['Search boxes, grep, spell check','Log parsing and templating','Compilers (tokenising)'],
iq:[['Why are strings immutable?','Safe sharing, thread safety, hash caching, and security (keys, URLs cannot change after validation).'],['Detect an anagram.','Compare character counts: O(n) time, O(1) space for a fixed alphabet.'],['What does KMP improve?','It avoids re-comparing text characters after a mismatch by using the failure table.'],['Reverse words in a sentence.','Split by spaces, reverse the array, join — or reverse the whole string then each word.'],['QA: string edge cases?','Empty, whitespace only, very long, Unicode, injection characters, leading/trailing spaces, case differences.']],
ex:[['First non-repeating character.','Count with a map, then scan the string again for count 1. O(n).'],['Longest common prefix of ["flower","flow","flight"].','Compare column by column until a mismatch: "fl".']],
quiz:[["Building a string of n characters with += in a loop costs…",['O(n)','O(n²)','O(log n)','O(1)'],1,'Each concatenation copies the growing string.'],["How many bytes does one character take in UTF-8?",['always 1 byte','always 4 bytes','1–4 bytes','8 bytes'],2,'Variable length.'],['KMP\'s failure table stores…',["the position of the last match for every character in the text",'longest proper prefix that is also a suffix','word counts','indexes of vowels'],1,'That is the prefix function.'],["What is the worst case of naive text search, for a text of n and a pattern of m characters?",['O(n)','O(nm)','O(log n)','O(1)'],1,'Repeated near-matches.'],['Anagram check needs…',['sorting only','character counts','recursion','a trie'],1,'Counting works in O(n).']],
sum:['Strings are usually immutable arrays of characters','Use a builder or join for many appends','KMP is O(n+m)','Watch Unicode'],
quick:'Strings are immutable character sequences; repeated concatenation is O(n²) so use a builder. Naive search is O(nm); KMP is O(n+m) using a prefix table; Rabin–Karp uses rolling hashes.'});

L({id:'linked-lists',sec:1,t:'Linked lists',
obj:['Rewire pointers safely for insert, delete and reverse','Use slow/fast pointers for middle and cycle detection','Choose between arrays and linked lists'],
why:'<p>Linked lists teach pointer thinking, which underlies trees, graphs and hash-table chains. They are also a favourite interview topic.</p>',
qa:QANOTE('<p>Test empty list, single node, operations at head/tail, deleting a missing value, and cycles (which cause infinite loops). Add a timeout in tests that traverse.</p>'),
model:'<p>A treasure hunt: each clue (node) holds a value and tells you where the next clue is. Nodes can live anywhere in memory; only the <em>pointers</em> connect them.</p><pre class="code" dir="ltr">head -> [3|•]->[7|•]->[12|•]->[20|•]-> NULL</pre>',
def:'<p><strong>Node</strong>: value + pointer(s). <strong>Singly linked</strong>: next only. <strong>Doubly linked</strong>: next and prev (O(1) delete given the node). <strong>Circular</strong>: tail links back to head. <strong>Dummy (sentinel) head</strong>: a fake first node that removes special cases for head operations. <strong>Cycle</strong>: a node reachable from itself.</p>',
viz:['linkedlist'],
walk:`<ul><li><strong>Insert at head</strong>: new.next = head; head = new — O(1).</li><li><strong>Insert after a node</strong>: new.next = node.next, then node.next = new (order matters!).</li><li><strong>Delete</strong>: prev.next = node.next. Need the previous node (or use a doubly linked list).</li><li><strong>Reverse</strong>: keep prev, curr, next; flip curr.next = prev; advance.</li><li><strong>Middle</strong>: slow moves 1, fast moves 2; when fast ends, slow is the middle.</li><li><strong>Cycle detection (Floyd)</strong>: if slow and fast ever meet there is a cycle. To find its start, restart one pointer at head and move both one step at a time.</li><li><strong>Merge two sorted lists</strong>: use a dummy head and append the smaller front each time.</li></ul>${T(['','Array','Linked list'],[['Access by index','O(1)','O(n)'],['Insert/delete at front','O(n)','O(1)'],['Insert/delete in middle (node known)','O(n)','O(1)'],['Memory per item','value only','value + pointer(s)'],['Cache locality','excellent','poor']])}`,
cx:[['Access by index','O(1)','O(n)','O(n)','Walk from head'],['Insert at head','O(1)','O(1)','O(1)','Two pointer updates'],['Insert at tail (no tail ptr)','O(n)','O(n)','O(n)','Walk to end'],['Delete given node (doubly)','O(1)','O(1)','O(1)','Rewire neighbours'],['Search','O(1)','O(n)','O(n)','Walk and compare']],
code:['reverse(head):\n  prev = null\n  while head != null:\n    next = head.next\n    head.next = prev\n    prev = head; head = next\n  return prev',`class Node { constructor(v){ this.val=v; this.next=null; } }
function reverse(head){ let prev=null;
  while(head){ const next=head.next; head.next=prev; prev=head; head=next; }
  return prev; }
function hasCycle(head){ let s=head,f=head;
  while(f&&f.next){ s=s.next; f=f.next.next; if(s===f) return true; }
  return false; }
function mergeSorted(a,b){ const dummy=new Node(0); let t=dummy;
  while(a&&b){ if(a.val<=b.val){t.next=a;a=a.next;} else {t.next=b;b=b.next;} t=t.next; }
  t.next=a||b; return dummy.next; }`],
pit:['Losing the rest of the list by overwriting a pointer before saving it','Forgetting to update head/tail','Not handling empty or single-node lists','Null dereference when moving fast.next.next','Memory leaks in manual-memory languages'],
cmp:'<p>Prefer dynamic arrays by default. Choose linked lists when you frequently insert/remove at known positions (LRU cache with hash map + doubly linked list) or need stable node references.</p>',
real:['LRU caches','Undo history, music playlists','Hash table chains','Java <code>LinkedList</code>, Linux kernel lists'],
iq:[['Reverse a linked list.','Iterate with prev/curr/next flipping pointers: O(n) time, O(1) space.'],['Detect a cycle.','Floyd\'s tortoise and hare: pointers at speed 1 and 2 meet if a cycle exists.'],['Find the middle in one pass.','Slow/fast pointers.'],['Why can\'t you binary search a linked list?','No O(1) random access; reaching the middle costs O(n).'],['Delete a node given only that node.','Copy the next node\'s value into it and unlink next (fails for the tail).']],
ex:[['Remove the nth node from the end.','Move a fast pointer n steps ahead, then advance both; slow stops before the target.'],['Palindrome linked list?','Find the middle, reverse the second half, compare, optionally restore.']],
quiz:[['Insert at head of a singly linked list?',['O(n)','O(1)','O(log n)','O(n²)'],1,'Only two pointers change.'],['Accessing the k-th node costs…',['O(1)','O(k)','O(log n)','O(n²)'],1,"There are no indexes, so you follow k links from the head."],["Floyd's cycle detection uses…",['a hash set','two speeds','sorting','recursion only'],1,"A slow and a fast pointer meet inside the cycle, without extra memory."],['Doubly linked lists allow…',['O(1) delete of a known node','random access',"O(1) access to the middle of the list",'faster search'],0,'prev pointer avoids a walk.'],['Best first step before rewiring a pointer?',['free the node','save the next pointer','sort','copy the list'],1,'Or the list is lost.']],
sum:['Nodes hold value + pointer','Head insert is O(1); access is O(n)','Save next before rewiring','Slow/fast pointers solve middle and cycle'],
quick:'A linked list chains nodes by pointers: O(1) insert/delete at a known node, O(n) access. Reverse by flipping next pointers with prev/curr/next; find middle or cycles with slow/fast pointers.'});

L({id:'stacks',sec:1,t:'Stacks',
obj:['Implement a stack with an array and with a linked list','Apply stacks to brackets, expression evaluation and DFS','Build a min-stack and a monotonic stack'],
why:'<p>Every program you run has a stack (the call stack). Undo/redo, browser back, and parsers use the same idea: the most recent thing is handled first.</p>',
qa:QANOTE('<p>Probe pop/peek on an empty stack (underflow), pushing beyond capacity (overflow), and LIFO order. In test automation, a stack of page objects models navigation history.</p>'),
model:'<p>A stack of plates: you add and remove only at the top. <strong>Last In, First Out (LIFO)</strong>.</p>',
def:'<p><strong>push</strong> adds to the top; <strong>pop</strong> removes the top; <strong>peek</strong> reads it. <strong>Overflow</strong>: push when full. <strong>Underflow</strong>: pop when empty. <strong>Call stack</strong>: frames of active function calls.</p>',
viz:['stack'],
walk:`<ul><li><strong>Brackets matching</strong>: push openers; on a closer the top must match; empty at the end.</li><li><strong>Infix → postfix (shunting-yard)</strong>: output operands; push operators by precedence, popping higher-or-equal precedence first.</li><li><strong>Postfix evaluation</strong>: push numbers; on an operator pop two, apply, push the result.</li><li><strong>Iterative DFS / backtracking</strong>: the stack replaces recursion.</li><li><strong>Min-stack</strong>: keep a second stack of running minimums to get min in O(1).</li><li><strong>Monotonic stack</strong>: keep elements in increasing/decreasing order to find the next greater element in O(n).</li></ul>${C(`function nextGreater(a){ const res=Array(a.length).fill(-1), st=[];   // stack of indices
  for(let i=0;i<a.length;i++){
    while(st.length && a[st[st.length-1]]<a[i]) res[st.pop()]=a[i];
    st.push(i); }
  return res; }
class MinStack{ constructor(){this.s=[];this.m=[];}
  push(x){this.s.push(x); this.m.push(this.m.length?Math.min(x,this.m[this.m.length-1]):x);}
  pop(){this.m.pop(); return this.s.pop();}
  min(){return this.m[this.m.length-1];} }
function evalPostfix(tokens){ const st=[];
  for(const t of tokens){ if("+-*/".includes(t)&&t.length===1){ const b=st.pop(),a=st.pop();
      st.push(t==="+"?a+b:t==="-"?a-b:t==="*"?a*b:a/b); } else st.push(Number(t)); }
  return st.pop(); }`)}`,
cx:[['push','O(1)','O(1)','O(1)','Write at top'],['pop','O(1)','O(1)','O(1)','Move top down'],['peek','O(1)','O(1)','O(1)','Read top'],['search','O(1)','O(n)','O(n)','Not a stack operation'],['Space','—','O(n)','O(n)','n stored items']],
code:['push(x): if top==cap-1: overflow; data[++top]=x\npop(): if top==-1: underflow; return data[top--]\npeek(): return data[top]',`class Stack{ constructor(){this.a=[];}
  push(x){this.a.push(x);}
  pop(){ if(!this.a.length) throw new Error("underflow"); return this.a.pop(); }
  peek(){ return this.a[this.a.length-1]; }
  get size(){ return this.a.length; } }`],
pit:['Popping an empty stack','Forgetting to check the stack is empty at the end of bracket matching','Mixing up precedence/associativity in expression conversion','Using shift() (O(n)) instead of pop() in JS'],
cmp:'<p>Array-backed stacks are compact and fast; linked stacks avoid resizing. A stack is a restricted list — if you need access to the middle, use another structure.</p>',
real:['Call stack, recursion','Undo/redo, browser history','Compilers and calculators','Depth-first search'],
iq:[['Valid parentheses?','Stack of openers; each closer must match the top; stack empty at the end. O(n).'],['Implement a queue with two stacks.','Push to an in-stack; when dequeuing move all to an out-stack if it is empty. Amortized O(1).'],['Min-stack in O(1)?','Parallel stack of running minimums.'],['Next greater element?','Monotonic decreasing stack of indices.'],['Why does infinite recursion crash?','Each call adds a frame; the call stack overflows.']],
ex:[['Evaluate "3 4 + 2 *".','Push 3,4 → + gives 7 → push 2 → * gives 14.'],['Daily temperatures.','Monotonic stack of indices; pop while the current temperature is greater and record the distance.']],
quiz:[["In which order do items leave a stack?",['FIFO','LIFO','sorted','random'],1,'Last in, first out.'],['Pop on an empty stack is…',['overflow','underflow','peek','valid'],1,"There is nothing to remove, so it is an error the code has to handle."],['Which structure backs recursion?',["priority queue",'call stack','queue','trie'],1,'Function frames.'],["The bracket checker says \"balanced\" when, at the end, the…",['stack is empty','stack is full','input is sorted','top is 0'],0,'No unmatched openers remain.'],["A monotonic stack is typically used to find the…",['sorted arrays','next greater/smaller element',"longest increasing subsequence",'medians'],1,"Each element is pushed and popped once, so the whole scan is O(n)."]],
sum:['LIFO with push/pop/peek in O(1)','Overflow and underflow','Powers recursion, undo, parsing, DFS','Min-stack and monotonic stack patterns'],
quick:'A stack is LIFO with O(1) push, pop and peek. It handles nesting problems like brackets and expression evaluation, replaces recursion in DFS, and a monotonic stack finds next-greater elements in O(n).'});

L({id:'queues',sec:1,t:'Queues',
obj:['Explain FIFO and the circular buffer index maths','Describe deques and priority queues','Build a queue from two stacks'],
why:'<p>Queues model fairness: first come, first served. They connect producers to consumers in schedulers, networks and message brokers.</p>',
qa:QANOTE('<p>Test enqueue on a full bounded queue, dequeue from empty, wrap-around at the end of the buffer, and ordering under concurrency. Test runners use queues to distribute tests to parallel workers.</p>'),
model:'<p>A line at a shop: join at the back, leave from the front. <strong>First In, First Out (FIFO)</strong>. A <strong>circular queue</strong> reuses the array as a ring so no shifting is needed.</p>',
def:'<p><strong>enqueue</strong> adds at the rear; <strong>dequeue</strong> removes from the front. <strong>Deque</strong>: double-ended queue. <strong>Priority queue</strong>: dequeues the highest-priority item first (usually a heap). <strong>Circular queue</strong>: index arithmetic wraps with <code>% capacity</code>.</p>',
viz:['queue'],
walk:`<ul><li><strong>Naive array queue</strong>: dequeue with <code>shift()</code> costs O(n).</li><li><strong>Circular queue</strong>: <code>tail = (head + size) % cap</code>; dequeue does <code>head = (head + 1) % cap</code>. Both O(1).</li><li><strong>Linked queue</strong>: keep head and tail pointers.</li><li><strong>BFS</strong> uses a queue; <strong>schedulers</strong> and <strong>buffers</strong> too.</li><li><strong>Two stacks</strong>: in-stack for enqueue, out-stack for dequeue; refill out-stack only when empty (amortized O(1)).</li></ul>${C(`class CircularQueue{ constructor(cap){this.b=new Array(cap);this.h=0;this.n=0;}
  enqueue(x){ if(this.n===this.b.length) throw new Error("full");
    this.b[(this.h+this.n)%this.b.length]=x; this.n++; }
  dequeue(){ if(!this.n) throw new Error("empty");
    const x=this.b[this.h]; this.b[this.h]=undefined; this.h=(this.h+1)%this.b.length; this.n--; return x; } }
class QueueTwoStacks{ constructor(){this.i=[];this.o=[];}
  enqueue(x){this.i.push(x);}
  dequeue(){ if(!this.o.length) while(this.i.length) this.o.push(this.i.pop()); return this.o.pop(); } }`)}`,
cx:[['enqueue','O(1)','O(1)','O(1)','Write at tail'],['dequeue (circular/linked)','O(1)','O(1)','O(1)','Move head'],['dequeue (array shift)','O(1)','O(n)','O(n)','Shift everything'],['peek','O(1)','O(1)','O(1)','Read head'],['Priority queue insert/extract','O(1)','O(log n)','O(log n)','Heap sift']],
code:['enqueue(x): if size==cap: full; data[(head+size)%cap]=x; size++\ndequeue(): if size==0: empty; x=data[head]; head=(head+1)%cap; size--; return x','// see CircularQueue above'],
pit:['Using array.shift() in hot paths','Confusing full and empty states when head == tail (track size)','Losing wrap-around logic','Unbounded queues that exhaust memory'],
cmp:'<p>Queue vs stack: order of removal. Queue vs priority queue: arrival order vs importance. Deque when you need both ends.</p>',
real:['Print queues, task schedulers','Message brokers (Kafka, RabbitMQ)','BFS, network buffers','Parallel test execution work queues'],
iq:[['Why circular?','To reuse freed space at the front without shifting elements.'],['Queue with two stacks?','Amortized O(1): move items between stacks only when the out-stack is empty.'],['Where is a queue used in BFS?','It holds vertices to visit in discovery order so nearest vertices are processed first.'],['Sliding window maximum?','Monotonic deque of indices, O(n).'],['QA: full vs empty?','Ensure size is tracked; head == tail is ambiguous alone.']],
ex:[['Implement a queue using an array without shift.','Use head index and size with modulo arithmetic.'],['Number of recent calls in the last 3000 ms.','Queue of timestamps; pop from the front while too old.']],
quiz:[["In which order do items leave a queue?",['LIFO','FIFO','random','sorted'],1,'First in, first out.'],["In a circular queue, where does the next item go?",['head+size','(head+size)%cap','head−1','cap−size'],1,'Wrap with modulo.'],["What does array.shift() cost on an array of n items?",['O(1)','O(n)','O(log n)','O(n²)'],1,'It moves all items.'],['Priority queue is usually a…',['stack','heap','array of strings','trie'],1,'Heaps give O(log n).'],["Breadth-first search keeps the nodes to visit in a…",['stack','queue','heap only','trie'],1,'Nearest-first order.']],
sum:['FIFO; enqueue/dequeue O(1)','Circular buffer avoids shifting','Deque = both ends','BFS and schedulers rely on queues'],
quick:'A queue is FIFO with O(1) enqueue and dequeue when implemented as a linked list or circular buffer. It powers BFS and scheduling; a priority queue is a heap; two stacks can build one.'});

L({id:'hash-tables',sec:1,t:'Hash tables',
obj:['Explain hash functions, collisions and load factor','Compare chaining with open addressing','Describe rehashing and why average lookup is O(1)'],
why:'<p>Hash tables give near-instant lookup by key, which turns many O(n²) solutions into O(n). They are the most useful structure in interviews.</p>',
qa:QANOTE('<p>Test duplicate keys, missing keys, <code>null</code>/<code>undefined</code> keys, keys that collide, case sensitivity, and very large numbers of entries (resizing). Test data in automation is often a map: name → credentials.</p>'),
model:'<p>A filing cabinet with numbered drawers. A <strong>hash function</strong> turns a key into a drawer number. If two keys pick the same drawer, they share it (chaining) or one moves to another drawer (probing).</p>',
def:'<p><strong>Hash function</strong>: maps a key to an integer. <strong>Bucket</strong>: a slot in the table. <strong>Collision</strong>: two keys map to the same bucket. <strong>Chaining</strong>: each bucket holds a list. <strong>Open addressing</strong>: on collision probe other buckets — <em>linear</em> (i+1, i+2…), <em>quadratic</em> (i+1², i+2²…), or <em>double hashing</em> (step from a second hash). <strong>Load factor</strong> = items / buckets. <strong>Rehashing</strong>: growing the table and reinserting every key.</p>',
viz:['hash'],
walk:`<ul><li><strong>Insert</strong>: index = hash(key) % m; add to the chain (or probe) if not present.</li><li><strong>Search</strong>: compute the index; scan only that bucket.</li><li><strong>Delete</strong>: chaining removes from the list; open addressing needs a <em>tombstone</em> marker so probe sequences stay valid.</li><li><strong>Rehash</strong> when load factor exceeds a threshold (about 0.75 for chaining; lower for open addressing). Indexes change because m changes.</li><li><strong>Good hash</strong>: deterministic, uniform, fast. <strong>Bad hash</strong>: sum of characters (anagrams collide), constant, or a poor modulus.</li><li><strong>HashMap vs HashSet</strong>: map stores key→value; set stores keys only.</li><li><strong>Consistent hashing</strong>: keys and servers on a ring so adding a server moves only a small fraction of keys.</li></ul>${C(`class HashMap{ constructor(m=8){this.b=Array.from({length:m},()=>[]);this.n=0;}
  _h(k){ let h=0; for(const c of String(k)) h=(h*31+c.charCodeAt(0))>>>0; return h%this.b.length; }
  set(k,v){ const bucket=this.b[this._h(k)];
    for(const e of bucket) if(e[0]===k){e[1]=v;return;}
    bucket.push([k,v]); this.n++; if(this.n/this.b.length>0.75) this._rehash(); }
  get(k){ for(const e of this.b[this._h(k)]) if(e[0]===k) return e[1]; return undefined; }
  _rehash(){ const old=this.b; this.b=Array.from({length:old.length*2},()=>[]); this.n=0;
    for(const bucket of old) for(const [k,v] of bucket) this.set(k,v); } }
// Two-sum with a map: O(n)
function twoSum(a,t){ const seen=new Map(); for(let i=0;i<a.length;i++){ if(seen.has(t-a[i])) return [seen.get(t-a[i]),i]; seen.set(a[i],i);} }`)}`,
cx:[['Insert','O(1)','O(1)','O(n)','All keys in one bucket'],['Search','O(1)','O(1)','O(n)','Long chain or probe run'],['Delete','O(1)','O(1)','O(n)','Same as search'],['Rehash','O(n)','O(n)','O(n)','Every key moves'],['Space','—','O(n)','O(n)','Buckets + entries']],
code:['insert(key):\n  i = hash(key) % m\n  if key not in bucket[i]: append\n  if n/m > 0.75: rehash()',`const m=new Map(); m.set("cat",1); m.has("cat"); m.get("cat"); m.delete("cat");
const s=new Set([1,2,2,3]);  // {1,2,3}`],
pit:['Using mutable objects as keys','Assuming iteration order in unordered maps','Poor hash → O(n) lookups (and hash-flooding attacks)','Deleting in open addressing without tombstones','Using floating-point numbers as keys'],
cmp:'<p>Hash map: fastest lookup, unordered. Balanced tree map: O(log n), sorted order and range queries. Array: only integer keys. Trie: prefix search.</p>',
real:['JS <code>Map</code>/<code>Set</code>/objects, Python <code>dict</code>/<code>set</code>, Java <code>HashMap</code>','Caches, symbol tables, database indexes','Deduplication, counting frequencies'],
iq:[['How does a hash table work?','Hash the key, mod by the bucket count, store/lookup there; handle collisions by chaining or probing.'],['Why O(1) average but O(n) worst?','A good hash spreads keys evenly; if all keys collide, one bucket holds everything.'],['Chaining vs open addressing?','Chaining stores lists per bucket and tolerates high load; open addressing keeps everything in the array (cache-friendly) but needs low load and tombstones.'],['What is load factor and why rehash?','Items/buckets. Rehashing keeps chains short so operations stay O(1).'],['Find the first duplicate.','Scan with a set; return when an item is already present. O(n).']],
ex:[['Group anagrams.','Key = sorted letters (or 26-count signature); map key → list of words.'],['Longest substring without repeating characters.','Sliding window with a map of last seen indexes.']],
quiz:[['Average search in a good hash table?',['O(n)','O(1)','O(log n)','O(n²)'],1,'One bucket lookup on average.'],["The load factor of a hash table is…",['items/buckets','buckets/items','hash/size','keys/values'],0,"It says how full the table is. When it gets too high, the table grows."],['Deleting in open addressing needs…',['nothing','tombstones','a tree','sorting'],1,'Otherwise probes break.'],["What does rehashing do?",['removes keys','grows the table and reinserts keys',"adds a linked list to every bucket that is full",'frees memory'],1,'Indexes change with m.'],['A map with ordered range queries should be…',['hash map','balanced tree map','stack','set of strings'],1,'Trees keep order.']],
sum:['hash(key) % m picks a bucket','Collisions: chaining or probing','Load factor triggers rehash','Average O(1), worst O(n)'],
quick:'A hash table maps keys to buckets with a hash function; collisions are handled by chaining or probing. Average operations are O(1) if the load factor is kept low by rehashing; the worst case is O(n).'});

L({id:'trees',sec:2,t:'Trees & traversals',
obj:['Use tree terminology precisely','Classify binary trees (full, complete, perfect, balanced, degenerate)','Perform pre-, in-, post- and level-order traversals and rebuild a tree from two of them'],
why:'<p>Trees represent hierarchy: file systems, the DOM, org charts, expression parsers. They also power fast search (BSTs, heaps, tries, B-trees).</p>',
qa:QANOTE('<p>The browser DOM is a tree: locators (XPath/CSS) walk it. Test null root, a single node, a skewed tree (deep recursion may overflow) and duplicate values.</p>'),
model:'<p>An upside-down family tree: one <strong>root</strong> at the top, each node has children, nodes with no children are <strong>leaves</strong>.</p><pre class="code" dir="ltr">        A            depth 0\n       / \\\n      B   C          depth 1\n     / \\   \\\n    D   E   F        depth 2 (leaves: D, E, F)</pre>',
def:'<p><strong>Root</strong>: top node. <strong>Parent/child</strong>: connected nodes one level apart. <strong>Leaf</strong>: no children. <strong>Depth</strong>: edges from the root to a node. <strong>Height</strong>: edges from a node down to its deepest leaf. <strong>Degree</strong>: number of children. <strong>Subtree</strong>: a node and all its descendants. <strong>Ancestor/descendant</strong>: any node above/below on the path. <strong>Binary tree</strong>: each node has at most 2 children. <strong>Full</strong>: every node has 0 or 2 children. <strong>Complete</strong>: all levels filled except possibly the last, filled left to right. <strong>Perfect</strong>: all levels full (2ʰ⁺¹−1 nodes). <strong>Balanced</strong>: height is O(log n). <strong>Degenerate</strong>: every node has one child (a linked list).</p>',
viz:['bst'],
walk:`<ul><li><strong>Pre-order</strong> (root, left, right): copy a tree, prefix expressions.</li><li><strong>In-order</strong> (left, root, right): sorted order for a BST.</li><li><strong>Post-order</strong> (left, right, root): delete a tree, evaluate expressions.</li><li><strong>Level-order (BFS)</strong>: queue; level by level.</li><li><strong>Build from traversals</strong>: pre-order (or post-order) gives the root; in-order splits left and right subtrees. Pre-order alone or in-order alone is not enough.</li><li>Use the "Traverse" operations in the visualizer above (choose in-order, pre-order, post-order or level-order).</li></ul>${C(`class TreeNode{ constructor(v,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
const height=n=>n?1+Math.max(height(n.left),height(n.right)):-1;   // edges; empty tree = -1
function buildTree(pre,ino){                       // O(n) with a map of inorder indexes
  const idx=new Map(ino.map((v,i)=>[v,i])); let p=0;
  const go=(lo,hi)=>{ if(lo>hi) return null; const v=pre[p++], m=idx.get(v);
    const node=new TreeNode(v); node.left=go(lo,m-1); node.right=go(m+1,hi); return node; };
  return go(0,ino.length-1); }
function levelOrder(root){ const out=[],q=root?[root]:[];
  while(q.length){ const n=q.shift(); out.push(n.val); if(n.left)q.push(n.left); if(n.right)q.push(n.right);} return out; }`)}`,
cx:[['Traversal (any)','O(n)','O(n)','O(n)','Visit each node once'],['Height','O(n)','O(n)','O(n)','Must see all nodes'],['Recursion space','O(log n)','O(log n)','O(n)','Depth = height'],['Level-order space','O(1)','O(width)','O(n)','Queue holds a level']],
code:['inorder(n):\n  if n == null: return\n  inorder(n.left); visit(n); inorder(n.right)',`function inorder(n,out=[]){ if(!n) return out; inorder(n.left,out); out.push(n.val); inorder(n.right,out); return out; }`],
pit:['Mixing up height and depth, and edges vs nodes counting','Forgetting the null base case','Deep recursion on skewed trees','Assuming any binary tree is sorted'],
cmp:'<p>Tree vs array: hierarchical relations and O(log n) search vs simple indexing. Tree vs graph: a tree is a connected acyclic graph with n−1 edges.</p>',
real:['DOM, file systems, XML/JSON','Compilers (abstract syntax trees)','Databases and heaps'],
iq:[['Max depth of a binary tree?','1 + max(depth(left), depth(right)); O(n).'],['Which traversal gives sorted output for a BST?','In-order.'],['Rebuild a tree from pre-order and in-order.','Pre-order gives the root; find it in in-order to split left and right; recurse.'],['Check if a tree is balanced.','Compute heights bottom-up; return −1 early if a subtree is unbalanced. O(n).'],['Lowest common ancestor?','Recurse: if the current node is p or q return it; if both sides return non-null, this node is the LCA.']],
ex:[['Invert a binary tree.','Swap left and right at every node.'],['Level order with each level separate.','Process the queue length at the start of each level.']],
quiz:[['Nodes in a perfect tree of height h?',["2^(h−1) + h + 1",'2^(h+1) − 1','h²','h+1'],1,'Sum of powers of two.'],["Level-order traversal uses a…",['stack','queue','heap','hash'],1,"It is a breadth-first search: nodes wait in line, level by level."],['A leaf has…',['two children','no children','one child','a parent only'],1,"A leaf is a node at the end of a branch."],['Degenerate tree behaves like…',['array','linked list','heap','graph with cycles'],1,'One child per node.'],['Post-order suits…',['copying a tree','deleting a tree','sorted output','BFS'],1,'Children before the parent.']],
sum:['Root, parent, child, leaf, depth, height','Four traversals: pre, in, post, level','In-order + pre/post rebuilds a tree','Recursion depth = tree height'],
quick:'A tree is a hierarchy of nodes with one root. Pre/in/post-order are DFS variants and level-order is BFS with a queue; all are O(n). A balanced tree has height O(log n).'});

L({id:'bst',sec:2,t:'Binary search trees & AVL',
obj:['State the BST property and implement insert, search and delete (three cases)','Find min, max, successor and predecessor','Explain AVL rotations and why balance matters'],
why:'<p>A BST keeps data sorted while allowing O(log n) search, insert and delete — if it stays balanced. Self-balancing trees guarantee that.</p>',
qa:QANOTE('<p>Test inserting sorted data (creates a skewed tree), duplicates, deleting root/leaf/one-child/two-child nodes, and verifying the BST property with an in-order check.</p>'),
model:'<p>Twenty questions: at every node you throw away half the tree. Smaller keys go left, larger go right.</p>',
def:'<p><strong>BST property</strong>: for every node, all keys in its left subtree are smaller and all keys in its right subtree are larger. <strong>Successor</strong>: the next larger key (leftmost node of the right subtree). <strong>Balance factor</strong>: height(left) − height(right). <strong>AVL tree</strong>: a BST where every balance factor is −1, 0 or +1. <strong>Rotation</strong>: a local rewiring that keeps order but lowers height. <strong>Red-black tree</strong>: a looser balanced tree using node colours (root and leaves black, no two adjacent reds, equal black height on every path) with at most ~2·log n height and fewer rotations on updates.</p>',
viz:['bst','avl'],
walk:`<ul><li><strong>Search/insert</strong>: compare and go left or right until found or null.</li><li><strong>Delete</strong>: (1) leaf → remove; (2) one child → replace by the child; (3) two children → copy the in-order successor's key here, then delete the successor.</li><li><strong>Min/max</strong>: keep going left/right.</li><li><strong>Unbalanced</strong>: inserting 1,2,3,4,5 in order makes a chain; operations become O(n).</li><li><strong>AVL rotations</strong>: LL → rotate right; RR → rotate left; LR → rotate left on the child, then right; RL → rotate right on the child, then left. Insertion needs at most one rotation case (one or two rotations).</li><li><strong>Red-black</strong>: recolour and rotate on insert/delete; used in Java <code>TreeMap</code>, C++ <code>std::map</code>.</li></ul>${C(`class BST{ constructor(){this.root=null;}
  insert(v){ const n={v,l:null,r:null}; if(!this.root){this.root=n;return;}
    let c=this.root; for(;;){ if(v===c.v) return; const k=v<c.v?"l":"r"; if(!c[k]){c[k]=n;return;} c=c[k]; } }
  has(v){ let c=this.root; while(c){ if(v===c.v) return true; c=v<c.v?c.l:c.r; } return false; }
  remove(v){ this.root=this._del(this.root,v); }
  _del(n,v){ if(!n) return null;
    if(v<n.v) n.l=this._del(n.l,v); else if(v>n.v) n.r=this._del(n.r,v);
    else { if(!n.l) return n.r; if(!n.r) return n.l;          // cases 1 and 2
      let s=n.r; while(s.l) s=s.l; n.v=s.v; n.r=this._del(n.r,s.v); } // case 3
    return n; } }
const isBST=(n,lo=-Infinity,hi=Infinity)=>!n||(n.v>lo&&n.v<hi&&isBST(n.l,lo,n.v)&&isBST(n.r,n.v,hi));`)}`,
cx:[['Search','O(1)','O(log n)','O(n) skewed / O(log n) AVL','Height decides'],['Insert','O(1)','O(log n)','O(n) skewed / O(log n) AVL','Walk down'],['Delete','O(1)','O(log n)','O(n) skewed / O(log n) AVL','Find + rewire'],['Min / max','O(1)','O(log n)','O(n) skewed / O(log n) AVL','Follow one side'],['Space','—','O(n)','O(n)','One node per key']],
code:['insert(node, x):\n  if node == null: return new Node(x)\n  if x < node.key: node.left = insert(node.left, x)\n  else if x > node.key: node.right = insert(node.right, x)\n  return node','// see BST class above'],
pit:['Checking only the immediate children when validating a BST (use min/max bounds)','Forgetting to reattach the child after recursive delete','Duplicate-key policy not defined','Inserting sorted data into an unbalanced BST'],
cmp:'<p>Hash map: faster lookup but unsorted. Sorted array: O(log n) search but O(n) insert. AVL: stricter balance → faster lookups; red-black: fewer rotations → faster updates.</p>',
real:['Java <code>TreeMap</code>/<code>TreeSet</code>, C++ <code>std::map</code>/<code>set</code>','Ordered indexes, range queries','Linux scheduler (red-black tree)'],
iq:[['Validate a BST.','Pass (min, max) bounds down recursively, or check that in-order output is strictly increasing.'],['Delete a node with two children.','Replace with the in-order successor (or predecessor) and delete that node.'],['Why balance?','Height determines cost; balancing keeps height O(log n).'],['Kth smallest in a BST?','In-order traversal, stop at k. O(h + k).'],['AVL vs red-black?','AVL is more strictly balanced (faster lookup); red-black rebalances less (faster insert/delete).']],
ex:[['Insert 1..5 in a plain BST. What is the height?','A chain: height 4 edges (5 nodes).'],['Which rotation fixes inserting 30 after 10 → 20?','RR case: rotate left at 10.']],
quiz:[['In-order traversal of a BST is…',['random','sorted','reversed','level by level'],1,'Left, node, right.'],["What is the allowed balance factor of an AVL tree node?",['−1..1','0..2','−2..2','any'],0,'Otherwise rotate.'],["How do you fix a left-right (LR) imbalance?",['rotate right only','rotate left child then right','rotate left only','recolour'],1,'Double rotation.'],['Delete node with two children uses…',['its parent','in-order successor','root','a leaf at random'],1,"The next larger value takes its place, so the order stays correct."],["What does a search cost in a badly unbalanced BST?",['O(1)','O(log n)','O(n)','O(n log n)'],2,"Inserting sorted data creates a chain, and you walk all of it."]],
sum:['left < node < right','Delete has three cases','Height governs cost','AVL rotations LL, RR, LR, RL'],
quick:'A BST keeps left < node < right, giving O(h) operations. Unbalanced trees degrade to O(n), so AVL and red-black trees rotate to keep height O(log n). Delete has three cases; two children use the in-order successor.'});

L({id:'heaps',sec:2,t:'Heaps & priority queues',
obj:['Explain the heap property and array layout','Perform sift-up and sift-down','Use heaps for heap sort and top-k problems'],
why:'<p>When you repeatedly need the smallest or largest item, a heap gives it in O(1) and updates in O(log n).</p>',
qa:QANOTE('<p>Test duplicates, ties, single element, extracting from empty, and stability expectations (heaps are not stable). Priority queues schedule tests by risk or duration.</p>'),
model:'<p>A tournament bracket where the winner (smallest) is always on top. It is a <strong>complete binary tree</strong> stored in an array, so no pointers are needed.</p>',
def:'<p><strong>Min-heap</strong>: every parent ≤ its children. <strong>Max-heap</strong>: every parent ≥ its children. Array layout (0-based): parent(i) = ⌊(i−1)/2⌋, left = 2i+1, right = 2i+2. <strong>Sift up (bubble up)</strong>: swap with the parent while smaller. <strong>Sift down (heapify)</strong>: swap with the smaller child while larger. <strong>Priority queue</strong>: an ADT usually implemented with a heap.</p>',
viz:['heap'],
walk:`<ul><li><strong>Insert</strong>: append, sift up. O(log n).</li><li><strong>Extract min</strong>: take the root, move the last item to the root, sift down. O(log n).</li><li><strong>Build heap in O(n)</strong>: sift down from the last parent to the root. Most nodes are near the bottom and sift very little: Σ (n/2ʰ⁺¹)·h = O(n).</li><li><strong>Heap sort</strong>: build a max-heap, then repeatedly swap the root with the last item and sift down: O(n log n), in place, not stable.</li><li><strong>Top-k largest</strong>: keep a min-heap of size k; O(n log k). <strong>Median of a stream</strong>: a max-heap and a min-heap.</li></ul>${C(`class MinHeap{ constructor(){this.a=[];}
  push(x){ const a=this.a; a.push(x); let i=a.length-1;
    while(i>0){ const p=(i-1)>>1; if(a[p]<=a[i]) break; [a[p],a[i]]=[a[i],a[p]]; i=p; } }
  pop(){ const a=this.a; if(!a.length) return undefined; const top=a[0], last=a.pop();
    if(a.length){ a[0]=last; let i=0;
      for(;;){ const l=2*i+1,r=l+1; let m=i;
        if(l<a.length&&a[l]<a[m]) m=l; if(r<a.length&&a[r]<a[m]) m=r;
        if(m===i) break; [a[i],a[m]]=[a[m],a[i]]; i=m; } }
    return top; } }
function kLargest(nums,k){ const h=new MinHeap(); for(const x of nums){ h.push(x); if(h.a.length>k) h.pop(); } return h.a; }`)}`,
cx:[['Peek min','O(1)','O(1)','O(1)','Root'],['Insert','O(1)','O(1) avg','O(log n)','Sift up'],['Extract min','O(log n)','O(log n)','O(log n)','Sift down'],['Build heap','O(n)','O(n)','O(n)','Bottom-up'],['Heap sort','O(n log n)','O(n log n)','O(n log n)','n extracts']],
code:['siftDown(i):\n  loop:\n    m = i\n    if left < n and a[left] < a[m]: m = left\n    if right < n and a[right] < a[m]: m = right\n    if m == i: stop\n    swap(a[i], a[m]); i = m','// see MinHeap above'],
pit:['Using 1-based formulas with a 0-based array','Not sifting after replacing the root','Assuming a heap is sorted (only the root is guaranteed)','Searching a heap for an arbitrary value is O(n)'],
cmp:'<p>Heap vs sorted array: O(log n) insert vs O(n). Heap vs BST: heap is simpler and faster for min/max; BST also supports search and ordered traversal.</p>',
real:['Task schedulers, Dijkstra, A*','Top-k, streaming median','JS lacks a built-in heap; Java <code>PriorityQueue</code>, Python <code>heapq</code>'],
iq:[['Why is build-heap O(n)?','Most nodes are at the bottom and sift zero or one level; the sum of heights converges to O(n).'],['K largest elements?','Min-heap of size k: O(n log k).'],['Merge k sorted lists?','Heap of the current heads; pop the smallest and push its successor. O(N log k).'],['Heap vs BST?','Heap: O(1) min, no ordered iteration; BST: ordered but O(log n) min.'],['Is heap sort stable?','No.']],
ex:[['Insert 5,3,8,1 into a min-heap. Show the array.','[1,3,8,5]'],['Third largest of an array.','Min-heap of size 3; the root is the answer.']],
quiz:[["In a heap stored as an array, what is the parent of index i (0-based)?",['i/2','⌊(i−1)/2⌋',"⌊(i+1)/2⌋ + 1",'i−1'],1,'Standard formula.'],["What does extract-min cost in a heap of n items?",['O(1)','O(log n)','O(n)','O(n log n)'],1,"The last item moves to the top and sinks down one level at a time."],["What does it cost to build a heap from n items at once?",['O(n)','O(n log n)','O(log n)','O(n²)'],0,'Bottom-up sums to O(n).'],["The items of a heap are…",['sorted','partially ordered','a BST','a queue of arrays'],1,'Only parent-child order.'],['Top-k with a min-heap costs…',['O(n)','O(n log k)','O(k log n)','O(n²)'],1,'Each of n items costs log k.']],
sum:['Complete tree in an array','Parent ≤ children (min-heap)','Sift up/down are O(log n)','Build heap O(n); heap sort O(n log n)'],
quick:'A heap is a complete binary tree in an array where each parent is smaller (min-heap) than its children. Insert and extract are O(log n), peek is O(1), build-heap is O(n). It implements priority queues and top-k.'});

L({id:'graphs',sec:2,t:'Graphs',
obj:['Represent graphs with matrices, lists and edge lists','Run BFS and DFS, and know what each finds','Explain Dijkstra, topological sort, MST and cycle detection'],
why:'<p>Graphs model networks: maps, social networks, dependencies, workflows. Many hard-looking problems are graph traversals in disguise.</p>',
qa:QANOTE('<p>Application flows and page navigation are graphs; state-machine testing walks them. Probe disconnected graphs, self-loops, cycles, duplicate edges, a single vertex, and negative weights.</p>'),
model:'<p>Dots (<strong>vertices</strong>) connected by lines (<strong>edges</strong>). Roads between cities; followers between people; tasks that must finish before others.</p>',
def:'<p><strong>Directed/undirected</strong>: edges have or lack direction. <strong>Weighted</strong>: edges carry costs. <strong>Cyclic/acyclic</strong>: contains a loop or not. <strong>DAG</strong>: directed acyclic graph. <strong>Connected</strong>: every vertex reachable. <strong>Bipartite</strong>: vertices split in two groups with edges only between groups (2-colourable). <strong>Degree</strong>: edges at a vertex. <strong>Adjacency list</strong>: each vertex lists its neighbours. <strong>Adjacency matrix</strong>: V×V table of edge presence/weights.</p>',
viz:['graph'],
walk:`${T(['Representation','Space','Edge check','List neighbours','Best for'],[['Adjacency matrix','O(V²)','O(1)','O(V)','Dense graphs'],['Adjacency list','O(V+E)','O(deg)','O(deg)','Sparse graphs (most)'],['Edge list','O(E)','O(E)','O(E)','Kruskal, simple input']])}<ul><li><strong>BFS</strong> (queue): explores by distance; finds shortest paths in <em>unweighted</em> graphs. <strong>DFS</strong> (stack/recursion): goes deep; used for cycles, components, topological order.</li><li><strong>Topological sort</strong> (DAG): Kahn's algorithm — repeatedly remove vertices with in-degree 0 — or DFS finishing order reversed.</li><li><strong>Cycle detection</strong>: undirected — DFS seeing a visited non-parent neighbour; directed — DFS seeing a vertex on the current recursion stack (or Kahn leaves vertices unprocessed).</li><li><strong>Dijkstra</strong>: non-negative weights; repeatedly finalise the closest unvisited vertex and relax its edges. O((V+E) log V) with a heap. <strong>Bellman-Ford</strong>: handles negative edges, O(VE), detects negative cycles. <strong>Floyd-Warshall</strong>: all pairs, O(V³).</li><li><strong>Minimum spanning tree</strong>: <strong>Prim</strong> grows one tree by the cheapest crossing edge (heap); <strong>Kruskal</strong> sorts edges and adds those joining different components (Union-Find).</li></ul>${C(`function bfs(adj,s){ const dist={[s]:0}, q=[s];
  while(q.length){ const u=q.shift(); for(const v of adj[u]) if(!(v in dist)){ dist[v]=dist[u]+1; q.push(v);} }
  return dist; }
function dfs(adj,u,seen=new Set()){ seen.add(u); for(const v of adj[u]) if(!seen.has(v)) dfs(adj,v,seen); return seen; }
function topo(adj){ const indeg={}; for(const u in adj){ indeg[u]??=0; for(const v of adj[u]) indeg[v]=(indeg[v]||0)+1; }
  const q=Object.keys(indeg).filter(k=>!indeg[k]), out=[];
  while(q.length){ const u=q.shift(); out.push(u); for(const v of adj[u]||[]) if(--indeg[v]===0) q.push(v); }
  return out.length===Object.keys(indeg).length?out:null; }   // null => cycle`)}`,
cx:[['BFS / DFS','O(V+E)','O(V+E)','O(V+E)','Each vertex and edge once'],['Topological sort','O(V+E)','O(V+E)','O(V+E)','Kahn or DFS'],['Dijkstra (heap)','—','O((V+E) log V)','O((V+E) log V)','Heap operations'],['Bellman-Ford','O(E)','O(VE)','O(VE)','V−1 relaxation rounds'],['Floyd-Warshall','O(V³)','O(V³)','O(V³)','Triple loop'],['Kruskal','—','O(E log E)','O(E log E)','Sorting edges']],
code:['BFS(start):\n  queue=[start]; visited={start}\n  while queue: u=dequeue(); for v in adj[u]: if v not visited: mark; enqueue(v)','// see bfs/dfs/topo above'],
pit:['Forgetting a visited set (infinite loops on cycles)','Using BFS for weighted shortest paths','Dijkstra with negative edges','Assuming the graph is connected (loop over all start vertices)','Treating undirected edges as one-directional in the list'],
cmp:'<p>Tree: connected, acyclic, n−1 edges; graph is more general. Choose lists for sparse graphs, matrices for dense graphs or O(1) edge checks.</p>',
real:['Maps and GPS routing (Dijkstra/A*)','Social networks, recommendations','Build systems and package managers (DAGs)','Web crawlers, network analysis'],
iq:[['BFS vs DFS?','BFS: queue, level by level, shortest path in unweighted graphs. DFS: stack/recursion, deep first, good for cycles, components and ordering.'],['Detect a cycle in a directed graph.','DFS with a recursion-stack set, or Kahn\'s algorithm leaving vertices unprocessed.'],['Why can\'t Dijkstra handle negative edges?','Once a vertex is finalised it may later be improved via a negative edge; the greedy choice is no longer safe.'],['Number of islands?','Grid DFS/BFS marking visited land cells; count starts. O(R·C).'],['Course schedule feasibility?','Build a dependency graph; possible iff topological sort covers every vertex.']],
ex:[['Adjacency list for edges (0,1),(0,2),(1,2).','0:[1,2], 1:[0,2], 2:[0,1]'],['Shortest path in a maze?','BFS from the start over cells.']],
quiz:[['Shortest path in an unweighted graph?',['DFS','BFS','Dijkstra with negatives','heap sort'],1,'BFS explores by distance.'],["How much space does an adjacency list need?",['O(V²)','O(V+E)','O(E²)','O(1)'],1,'Sparse-friendly.'],["A topological order exists only for a…",['any graph','DAG','undirected graph','complete graph'],1,"With a cycle, no task could come first."],['Kruskal uses…',['Union-Find','a trie','a stack','recursion only'],0,'Detects cycles.'],['Negative edges require…',['Dijkstra','Bellman-Ford','BFS','Prim'],1,'Bellman-Ford handles them.']],
sum:['Vertices + edges; lists for sparse graphs','BFS = queue, DFS = stack','Dijkstra for non-negative weights','Topological sort for DAG dependencies'],
quick:'A graph is vertices and edges, usually stored as adjacency lists (O(V+E)). BFS finds fewest-edge paths, DFS explores deeply for cycles and ordering, Dijkstra handles non-negative weights, and topological sort orders a DAG.'});

L({id:'tries',sec:2,t:'Tries',
obj:['Insert, search and prefix-search in a trie','Compare tries with hash sets','Describe compressed tries and uses'],
why:'<p>When the question is "which words start with…?", a trie answers in time proportional to the prefix length, regardless of how many words are stored.</p>',
qa:QANOTE('<p>Test empty string, words that are prefixes of others (car, card), non-letter characters, case, and Unicode. Autocomplete tests need ordering and result limits.</p>'),
model:'<p>A dictionary\'s thumb index that keeps splitting by the next letter. Words sharing a prefix share the same path.</p>',
def:'<p><strong>Trie (prefix tree)</strong>: a tree where each edge is a character and each root-to-node path spells a prefix. <strong>isEnd flag</strong>: marks a complete word. <strong>Compressed (radix) trie</strong>: merges chains of single-child nodes into one edge labelled with a string.</p>',
viz:['trie'],
walk:`<ul><li><strong>Insert</strong>: follow/create one node per character; mark the last as a word end.</li><li><strong>Search</strong>: follow the path; success only if the last node is a word end.</li><li><strong>startsWith</strong>: follow the path; any existing path is enough.</li><li><strong>Autocomplete</strong>: walk to the prefix node, then DFS to collect words.</li><li><strong>Memory</strong>: 26 pointers per node wastes space; use a hash map per node or compressed tries.</li></ul>${C(`class Trie{ constructor(){this.root={c:new Map(),end:false};}
  insert(w){ let n=this.root; for(const ch of w){ if(!n.c.has(ch)) n.c.set(ch,{c:new Map(),end:false}); n=n.c.get(ch);} n.end=true; }
  _find(p){ let n=this.root; for(const ch of p){ n=n.c.get(ch); if(!n) return null;} return n; }
  search(w){ const n=this._find(w); return !!(n&&n.end); }
  startsWith(p){ return this._find(p)!==null; }
  autocomplete(p,limit=5){ const out=[], n=this._find(p); if(!n) return out;
    (function go(x,s){ if(out.length>=limit) return; if(x.end) out.push(s); for(const [ch,k] of x.c) go(k,s+ch); })(n,p); return out; } }`)}`,
cx:[['Insert word length L','O(L)','O(L)','O(L)','One step per character'],['Search','O(L)','O(L)','O(L)','Independent of word count'],['Prefix query','O(P)','O(P)','O(P)','P = prefix length'],['Space','—','O(total chars)','O(26·N·L)','Array children waste memory']],
code:['insert(word):\n  node = root\n  for ch in word:\n    if ch not in node.children: create\n    node = node.children[ch]\n  node.isEnd = true','// see Trie above'],
pit:['Returning true for prefixes in search (forgetting isEnd)','Fixed 26-array with mixed-case input','High memory usage','Not deleting unused nodes on word removal'],
cmp:'<p>Hash set: O(L) exact lookup, no prefix support. Sorted array + binary search: prefix ranges but slow inserts. Trie: best for many prefix queries.</p>',
real:['Autocomplete, spell check','IP routing (longest prefix match)','T9 keyboards, word games'],
iq:[['Trie vs hash set?','Trie supports prefix queries and ordered enumeration; hash set only exact lookups but uses less memory.'],['Complexity of search?','O(L), independent of the number of words.'],['Implement autocomplete.','Find the prefix node then DFS to collect words.'],['Longest common prefix of many words?','Walk down while the node has exactly one child and is not a word end.'],['Word search II?','Build a trie of words and DFS the grid, pruning when the path is not a prefix.']],
ex:[['Add "car" and "card". How many nodes (excluding root)?','4: c, a, r, d — "car" shares the path.'],['Delete a word.','Unmark isEnd; remove nodes that have no children and are not word ends, walking back up.']],
quiz:[["What does it cost to look up a word of length L in a trie?",['O(n)','O(L)','O(log n)','O(n²)'],1,'One step per character.'],["In a trie, what does the isEnd flag mark?",['leaf only','complete words','root','depth'],1,'A word may be a prefix of another.'],["Which structure is best for prefix queries, such as autocomplete?",['hash set','trie','stack','array'],1,'Shared prefixes.'],["How does a radix trie save memory compared with a plain trie?",['stores numbers','compresses single-child chains',"keeps every child in a balanced tree",'is sorted'],1,'Edges hold strings.'],["What does startsWith check in a trie?",['isEnd','path existence','depth',"that a full word ends there"],1,'No end flag needed.']],
sum:['One node per character, shared prefixes','O(L) insert/search/prefix','Autocomplete by DFS below the prefix','Memory is the trade-off'],
quick:'A trie stores words character by character so shared prefixes share nodes. Insert, search and prefix queries cost O(L); it powers autocomplete and spell check at the price of extra memory.'});

L({id:'sets-maps',sec:2,t:'Sets & maps',
obj:['Perform union, intersection and difference','Choose HashSet, TreeSet or LinkedHashSet','Choose an ordered or unordered map'],
why:'<p>Sets remove duplicates and answer "is it there?" fast. Maps associate keys with values. Together they solve most counting, grouping and lookup problems.</p>',
qa:QANOTE('<p>Test duplicates, empty sets, null keys, ordering assumptions, and mutating keys after insertion. Test data is often a map from case name to inputs.</p>'),
model:'<p>A set is a bag with no repeats. A map is a dictionary from keys to values.</p>',
def:'<p><strong>Set</strong>: unique elements. <strong>Union</strong> A∪B, <strong>intersection</strong> A∩B, <strong>difference</strong> A−B. <strong>HashSet</strong>: unordered, O(1) average. <strong>TreeSet</strong>: sorted, O(log n). <strong>LinkedHashSet</strong>: keeps insertion order. <strong>Map</strong>: key → value; same three flavours.</p>',
viz:['sets'],
walk:`<ul><li>Union: add all of A then all of B. Intersection: iterate the smaller set and test membership in the other. Difference: keep items of A not in B.</li><li>Ordered maps support <em>floor/ceiling</em> and range queries; hash maps do not.</li><li>JS <code>Map</code> and <code>Set</code> keep insertion order; plain objects convert keys to strings.</li></ul>${C(`const union=(a,b)=>new Set([...a,...b]);
const inter=(a,b)=>new Set([...a].filter(x=>b.has(x)));
const diff =(a,b)=>new Set([...a].filter(x=>!b.has(x)));
const freq=arr=>arr.reduce((m,x)=>m.set(x,(m.get(x)||0)+1),new Map());`)}`,
cx:[['HashSet add/contains','O(1)','O(1)','O(n)','Collisions'],['TreeSet add/contains','O(log n)','O(log n)','O(log n)','Balanced tree'],['LinkedHashSet','O(1)','O(1)','O(n)','Hash + linked order'],['Union / intersection','—','O(n+m)','O(n+m)','Hash-based']],
code:['intersection(A,B):\n  result = new Set()\n  for x in A: if B.has(x): result.add(x)','// see helpers above'],
pit:['Objects as keys in a Set compare by reference','Relying on order in a hash set in languages that do not guarantee it','Mutating an element after it is in a set'],
cmp:'<p>List: keeps duplicates and order. Set: uniqueness. Sorted set: order plus range queries.</p>',
real:['Deduplication, permissions, tags','Word frequency, group-by','Java collections, Python set/dict'],
iq:[['Set vs list?','Set: unique and fast membership; list: ordered with duplicates.'],['HashSet vs TreeSet?','Hash: O(1) unordered; Tree: O(log n) sorted with range operations.'],['Intersection of two arrays?','Put one in a set; scan the other. O(n+m).'],['Contains duplicate?','Add to a set; if already present return true.'],['Most frequent element?','Frequency map then take the max, or a heap for top-k.']],
ex:[['A={1,2,3}, B={2,3,4}. Give A∪B, A∩B, A−B.','{1,2,3,4}, {2,3}, {1}'],['Longest consecutive sequence in O(n).','Put values in a set; start counting only from numbers with no predecessor.']],
quiz:[["A set keeps…",['duplicates','unique items','order only','pairs'],1,"Adding a value that is already there changes nothing."],["What does contains cost in a hash set?",['O(1) avg','O(n)','O(log n) always','O(n²)'],0,"The hash leads straight to the right bucket, on average."],["A sorted set gives you…",['O(1)','ranges and order','no order','duplicates'],1,"It is a balanced tree inside, so neighbors and ranges are easy to find."],["A fast intersection of two sets goes through…",['both sets nested','one set + lookups in the other','sort only',"both sets after sorting them by hash value"],1,"Go through the smaller set and look each value up in the other: O(n) on average."],["A map stores…",['keys only','key-value pairs','indexes only','trees'],1,"Each key leads to one value, such as an id to its order."]],
sum:['Sets: uniqueness and fast membership','Union, intersection, difference','Hash = fast, tree = sorted','Maps add values to keys'],
quick:'A set stores unique items with O(1) average membership (hash) or O(log n) sorted (tree). Maps associate keys with values. Union, intersection and difference are O(n+m) with hashing.'});

L({id:'sorting',sec:3,t:'Sorting algorithms',
obj:['Trace bubble, selection, insertion, merge and quick sort','Explain stability, in-place and adaptive','Pick a sort for a given situation'],
why:'<p>Sorting is the most studied algorithmic problem and a gateway to searching, deduplication and many greedy solutions.</p>',
qa:QANOTE('<p>Test empty, one element, already sorted, reverse sorted, all equal, duplicates (stability), negative numbers, and huge inputs. Verify the output is a permutation of the input and sorted.</p>'),
model:'<p>Sorting a hand of cards: insertion sort slides each card into place; merge sort splits the pile, sorts halves and merges; quick sort picks a pivot and splits into smaller and larger.</p>',
def:'<p><strong>Stable</strong>: equal items keep their original relative order. <strong>In-place</strong>: O(1) extra memory (or O(log n) for recursion). <strong>Adaptive</strong>: faster on nearly sorted input. <strong>Comparison sort</strong>: uses &lt;; cannot beat O(n log n) in the worst case. <strong>Non-comparison</strong>: counting, radix and bucket sort use digits or ranges.</p>',
viz:['sorting'],
walk:`${T(['Algorithm','Best','Average','Worst','Space','Stable','Notes'],[['Bubble','O(n)','O(n²)','O(n²)','O(1)','Yes','Early exit if no swaps'],['Selection','O(n²)','O(n²)','O(n²)','O(1)','No','Few swaps'],['Insertion','O(n)','O(n²)','O(n²)','O(1)','Yes','Great for small/nearly sorted'],['Merge','O(n log n)','O(n log n)','O(n log n)','O(n)','Yes','Predictable'],['Quick','O(n log n)','O(n log n)','O(n²)','O(log n)','No','Fast in practice; random pivot'],['Heap','O(n log n)','O(n log n)','O(n log n)','O(1)','No','In place'],['Counting','O(n+k)','O(n+k)','O(n+k)','O(k)','Yes','Integers in range k'],['Radix','O(d(n+k))','O(d(n+k))','O(d(n+k))','O(n+k)','Yes','Digit by digit'],['Bucket','O(n+k)','O(n+k)','O(n²)','O(n+k)','Yes','Uniform data']])}<ul><li><strong>Merge sort</strong>: split, sort halves, merge two sorted lists — n per level, log n levels.</li><li><strong>Quick sort</strong>: partition around a pivot so smaller items go left; recursion on both sides. Bad pivots (always the min) give O(n²): randomise or use median-of-three.</li><li><strong>Counting sort</strong>: count each value, prefix-sum the counts, place items — no comparisons.</li><li><strong>Timsort</strong> (Python, Java objects, modern JS engines): merge sort + insertion sort exploiting existing runs. <strong>Introsort</strong> (C++ std::sort): quick sort that switches to heap sort when recursion gets deep.</li></ul>${C(`function mergeSort(a){ if(a.length<2) return a; const m=a.length>>1, L=mergeSort(a.slice(0,m)), R=mergeSort(a.slice(m)), out=[];
  let i=0,j=0; while(i<L.length&&j<R.length) out.push(L[i]<=R[j]?L[i++]:R[j++]);   // <= keeps it stable
  return out.concat(L.slice(i),R.slice(j)); }
function quickSort(a,lo=0,hi=a.length-1){ if(lo>=hi) return a;
  const p=a[hi]; let i=lo; for(let j=lo;j<hi;j++) if(a[j]<p){ [a[i],a[j]]=[a[j],a[i]]; i++; }
  [a[i],a[hi]]=[a[hi],a[i]]; quickSort(a,lo,i-1); quickSort(a,i+1,hi); return a; }
function countingSort(a,k){ const c=Array(k+1).fill(0); for(const x of a) c[x]++;
  return c.flatMap((n,v)=>Array(n).fill(v)); }
// JS gotcha: [10,9,1].sort() sorts as strings! use sort((a,b)=>a-b)`)}`,
cx:[['Comparison sort lower bound','Ω(n log n)','Ω(n log n)','Ω(n log n)','Decision tree has n! leaves']],
code:['quickSort(lo,hi):\n  pivot=a[hi]; i=lo\n  for j in lo..hi-1: if a[j]<pivot: swap(a[i++],a[j])\n  swap(a[i],a[hi])\n  quickSort(lo,i-1); quickSort(i+1,hi)','// see mergeSort / quickSort above'],
pit:['Default JS sort compares as strings','Recursive quick sort on sorted data with a bad pivot','Assuming stability when it is not guaranteed','Comparator that is not a consistent ordering'],
cmp:'<p>Small or nearly sorted → insertion. General purpose → library sort (Timsort/introsort). Guaranteed O(n log n) and stable → merge. Memory constrained → heap. Integers in a small range → counting/radix.</p>',
real:['Library sorts in every language','Database ORDER BY, external merge sort for huge data','Ranking, leaderboards'],
iq:[['Stable sort?','Equal keys keep original order; matters when sorting by multiple fields.'],['Why is quick sort fast in practice?','In-place partitioning, cache friendly, small constants; average O(n log n).'],['Lower bound for comparison sorting?','Ω(n log n) from the decision tree with n! leaves.'],['When is insertion sort best?','Small or nearly sorted arrays.'],['Sort 0/1/2 in one pass?','Dutch national flag.'],['QA: how do you test a sort?','Check the output is sorted, is a permutation of the input, stable if promised, and try edge cases.']],
ex:[['Sort [5,2,9,1] with insertion sort, show each pass.','[2,5,9,1] → [2,5,9,1] → [1,2,5,9]'],['Sort by score desc, then name asc.','sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name))']],
quiz:[["What is the average cost of quick sort?",['O(n)','O(n log n)','O(n²)','O(log n)'],1,'Balanced partitions.'],["Which of these sorts is stable?",['quick','heap','merge','selection'],2,'Merge keeps order.'],["Which sort is best for data that is nearly in order?",['insertion','selection','heap','bubble without early exit'],0,"It moves each item only a short way, so the cost is close to O(n)."],['Counting sort needs…',['comparisons','a small integer range','recursion',"input that is almost sorted"],1,"It keeps one counter per possible value, so a huge range needs huge memory."],['JS default sort orders numbers…',['numerically','as strings','randomly','descending'],1,'Provide a comparator.']],
sum:['n log n is the comparison-sort limit','Merge: stable, O(n) space','Quick: in place, worst O(n²)','Know stability, in-place, adaptive'],
quick:'Comparison sorts cannot beat O(n log n). Merge sort is stable with O(n) space, quick sort is in-place with O(n²) worst case, heap sort is in-place, and counting or radix sort beat n log n for bounded integers.'});

L({id:'searching',sec:3,t:'Searching',
obj:['Write binary search without off-by-one bugs','Apply lower/upper bound and binary search on the answer','Describe interpolation and exponential search'],
why:'<p>Searching sorted data by halving turns a million-item lookup into about 20 comparisons.</p>',
qa:QANOTE('<p>Test empty array, one element, target at first/last position, target absent (smaller/larger than all), duplicates, and integer overflow of <code>(lo+hi)/2</code> in fixed-width languages.</p>'),
model:'<p>Guess a number 1–100: ask "higher or lower?" and always guess the middle. Seven guesses suffice.</p>',
def:'<p><strong>Linear search</strong>: check each item. <strong>Binary search</strong>: repeatedly compare with the middle of a sorted range. <strong>Lower bound</strong>: first index with value ≥ x. <strong>Upper bound</strong>: first index with value &gt; x. <strong>Invariant</strong>: a condition true before and after each loop step.</p>',
viz:['bsearch'],
walk:`<ul><li><strong>Iterative</strong> uses lo/hi; mid = lo + (hi−lo)/2 avoids overflow.</li><li><strong>Recursive</strong> version passes lo/hi; O(log n) stack.</li><li><strong>Lower/upper bound</strong> handle duplicates and give insertion points. Count of x = upper − lower.</li><li><strong>Binary search on the answer</strong>: when feasibility is monotonic (e.g. "can we ship in D days with capacity C?"), binary search the value C.</li><li><strong>Interpolation search</strong>: guess the position from the values; O(log log n) for uniform data, O(n) worst case. <strong>Exponential search</strong>: double the index until you pass the target, then binary search — great for unbounded or huge arrays.</li></ul>${C(`function binarySearch(a,x){ let lo=0,hi=a.length-1;
  while(lo<=hi){ const mid=lo+((hi-lo)>>1);
    if(a[mid]===x) return mid; a[mid]<x ? lo=mid+1 : hi=mid-1; }
  return -1; }
function lowerBound(a,x){ let lo=0,hi=a.length; while(lo<hi){ const m=lo+((hi-lo)>>1); a[m]<x ? lo=m+1 : hi=m; } return lo; }
function minCapacity(weights,days){                  // binary search on the answer
  let lo=Math.max(...weights), hi=weights.reduce((s,x)=>s+x,0);
  const ok=c=>{ let d=1,cur=0; for(const w of weights){ if(cur+w>c){d++;cur=0;} cur+=w; } return d<=days; };
  while(lo<hi){ const m=lo+((hi-lo)>>1); ok(m)?hi=m:lo=m+1; } return lo; }`)}`,
cx:[['Linear search','O(1)','O(n)','O(n)','Scan'],['Binary search','O(1)','O(log n)','O(log n)','Needs sorted data'],['Interpolation','O(1)','O(log log n)','O(n)','Uniform data'],['Exponential','O(1)','O(log i)','O(log i)','i = target index']],
code:['lo=0; hi=n-1\nwhile lo<=hi:\n  mid=lo+(hi-lo)/2\n  if a[mid]==x: return mid\n  if a[mid]<x: lo=mid+1 else hi=mid-1\nreturn -1','// see binarySearch above'],
pit:['Using it on unsorted data','lo+hi overflow','Infinite loops from wrong bound updates','Mixing inclusive and exclusive upper bounds'],
cmp:'<p>Hash lookup is O(1) but unordered; binary search needs order but no extra memory and supports range and nearest queries.</p>',
real:['Database indexes, dictionaries','git bisect, debugging regressions','Capacity planning, tuning thresholds'],
iq:[['Why must the array be sorted?','Comparing with the middle only tells which half to discard if the order is guaranteed.'],['Search in a rotated sorted array.','Find which half is sorted, check whether the target lies in it, then continue. O(log n).'],['First bad version?','Binary search on a monotonic predicate.'],['Square root by binary search?','Search the integer range for the largest m with m² ≤ x.'],['QA: git bisect?','Binary search over commits to find the first failing one.']],
ex:[['How many comparisons for 1,000,000 items?','At most ⌊log₂ 1,000,000⌋ + 1 = 20.'],['Insertion index of 40 in [2,5,8,12,16,23,38,45].','Lower bound = 7.']],
quiz:[['Binary search requires…',['sorted data','hash table','tree','stack'],0,"It throws away half of the data, which works only if the data is in order."],["What does a binary search cost on n sorted items?",['O(n)','O(log n)','O(1)','O(n log n)'],1,"Each step halves what is left, so a million items need about 20 steps."],["Which formula for the middle index cannot overflow?",['(lo+hi)/2','lo+(hi−lo)/2','hi−lo','lo·hi'],1,'Avoids overflow.'],["The lower bound of x in a sorted array is the…",['last index','first index ≥ x','count','max'],1,"It is where x is, or where it would be inserted."],['Binary search on the answer needs…',['sorted array','monotonic feasibility','a heap','a graph'],1,'Yes/no flips once.']],
sum:['Halve the range each step','Sorted data or monotonic predicate','Lower/upper bound for duplicates','Beware of overflow and bounds'],
quick:'Binary search halves a sorted range each step for O(log n). I keep an invariant with lo/hi, use lower bound for duplicates, and can binary-search an answer whenever feasibility is monotonic.'});

L({id:'recursion',sec:3,t:'Recursion & backtracking',
obj:['Write recursion with a base case and progress','Read a recursion tree and stack frames','Solve N-Queens, permutations, subsets with backtracking'],
why:'<p>Recursion expresses self-similar problems (trees, divide and conquer, search). Backtracking tries choices and undoes them when they fail.</p>',
qa:QANOTE('<p>Test the base case, the smallest input, and deep inputs that overflow the stack. Backtracking tests check that all solutions are found exactly once.</p>'),
model:'<p>Russian dolls: to open the biggest doll, open it, then solve "open the next smaller doll". Backtracking is exploring a maze: at a dead end, step back to the last junction and try another path.</p>',
def:'<p><strong>Base case</strong>: input small enough to answer directly. <strong>Recursive case</strong>: reduce to a smaller subproblem. <strong>Stack frame</strong>: memory for one call. <strong>Memoization</strong>: cache results of calls. <strong>Backtracking</strong>: build a candidate step by step, prune when it cannot succeed, undo the last step (choose → explore → un-choose).</p>',
viz:['nqueens'],
walk:`<ul><li><strong>Factorial</strong>: n! = n × (n−1)! with base case 0! = 1. Depth n.</li><li><strong>Fibonacci</strong>: naive recursion is O(2ⁿ) because subproblems repeat; memoization makes it O(n).</li><li><strong>Subsets</strong>: for each item choose include or exclude: 2ⁿ results. <strong>Permutations</strong>: pick each unused item at each position: n! results.</li><li><strong>N-Queens</strong>: place one queen per row; skip columns/diagonals under attack; on dead end remove and try the next column.</li><li><strong>Sudoku</strong>: choose an empty cell, try digits 1–9 that are valid, recurse, undo on failure.</li></ul>${C(`function subsets(a){ const res=[], cur=[];
  (function go(i){ if(i===a.length){ res.push([...cur]); return; }
    go(i+1);                  // exclude a[i]
    cur.push(a[i]); go(i+1);  // include a[i]
    cur.pop();                // undo (backtrack)
  })(0); return res; }
function permutations(a){ const res=[], used=Array(a.length).fill(false), cur=[];
  (function go(){ if(cur.length===a.length){ res.push([...cur]); return; }
    for(let i=0;i<a.length;i++){ if(used[i]) continue; used[i]=true; cur.push(a[i]); go(); cur.pop(); used[i]=false; } })();
  return res; }
const fib=(n,m=new Map())=>n<2?n:m.get(n)??(m.set(n,fib(n-1,m)+fib(n-2,m)),m.get(n));`)}`,
cx:[['Factorial','O(n)','O(n)','O(n)','n calls; O(n) stack'],['Naive Fibonacci','O(2ⁿ)','O(2ⁿ)','O(2ⁿ)','Repeated subproblems'],['Memoized Fibonacci','O(n)','O(n)','O(n)','Each n once'],['Subsets','O(n·2ⁿ)','O(n·2ⁿ)','O(n·2ⁿ)','Copy each subset'],['Permutations','O(n·n!)','O(n·n!)','O(n·n!)','n! results']],
code:['solve(state):\n  if complete: record; return\n  for choice in options(state):\n    if valid: apply(choice); solve(state); undo(choice)','// see subsets / permutations above'],
pit:['Missing or unreachable base case','Not making progress toward the base case','Mutating shared state without undoing','Copying arrays inefficiently','Stack overflow for deep recursion'],
cmp:'<p>Recursion vs iteration: recursion is clearer for trees/backtracking; iteration avoids stack limits. Any recursion can be converted using an explicit stack.</p>',
real:['Tree/graph traversal, divide and conquer','Solvers (Sudoku, puzzles), parsers','Combinatorial search'],
iq:[['What is a base case?','The condition where recursion stops without further calls.'],['Fibonacci complexity?','Naive O(2ⁿ); memoized or iterative O(n).'],['Generate all subsets.','Include/exclude decision per item: 2ⁿ subsets.'],['Backtracking vs brute force?','Backtracking prunes invalid partial solutions early.'],['Stack overflow cause?','Too-deep or infinite recursion exhausting the call stack.']],
ex:[['Print all permutations of [1,2,3].','123,132,213,231,312,321'],['Count paths in an n×m grid moving right/down.','paths(r,c)=paths(r−1,c)+paths(r,c−1) with memo; equals C(n+m−2,n−1).']],
quiz:[['Every recursion needs…',['a loop','a base case','a heap','a queue'],1,"Without a case that returns directly, the calls never stop."],["How fast does naive recursive Fibonacci grow?",['O(n)','O(2ⁿ)','O(log n)','O(1)'],1,'Exponential calls.'],["In which order does backtracking work?",['explore, choose, undo','choose, explore, undo','undo, choose','choose only'],1,'Choose → explore → un-choose.'],["How many subsets does a set of n items have?",['n','n²','2ⁿ','n!'],2,"Each item is either in or out, which doubles the number every time."],["What does memoization do?",['sorts','caches results','removes recursion','uses graphs'],1,'Avoids recomputation.']],
sum:['Base case + progress','Recursion depth = stack space','Memoize overlapping subproblems','Backtracking = choose, explore, undo, with pruning'],
quick:'Recursion solves a problem via smaller copies with a base case; depth costs stack space. Memoization removes repeated work. Backtracking builds solutions step by step, prunes dead ends, and undoes choices.'});

L({id:'dp',sec:3,t:'Dynamic programming basics',
obj:['Recognise overlapping subproblems and optimal substructure','Convert recursion to top-down memo and bottom-up tables','Solve Fibonacci, knapsack, LCS, coin change and LIS'],
why:'<p>DP turns exponential recursion into polynomial time by solving each subproblem once and reusing the answer.</p>',
qa:QANOTE('<p>Test zero and one sizes, impossible cases (coin change with no solution), duplicates, and large inputs where the recursion needs memoization to finish.</p>'),
model:'<p>Writing intermediate results on a notepad instead of recalculating: the notepad is the DP table.</p>',
def:'<p><strong>Overlapping subproblems</strong>: the same smaller question appears repeatedly. <strong>Optimal substructure</strong>: the best answer is built from best answers to subproblems. <strong>State</strong>: the parameters that identify a subproblem. <strong>Top-down</strong>: recursion + memo. <strong>Bottom-up (tabulation)</strong>: fill a table from small to large. <strong>Transition</strong>: formula linking a state to smaller states.</p>',
viz:['dp'],
walk:`<ol><li>Define the state ("dp[i] = best answer for the first i items").</li><li>Write the transition (recurrence).</li><li>Set base cases.</li><li>Choose the order (small → large) and read the answer cell.</li><li>Optionally compress space (keep only the previous row).</li></ol><ul><li><strong>Fibonacci</strong>: dp[i] = dp[i−1] + dp[i−2]; O(n), O(1) space with two variables.</li><li><strong>Coin change</strong>: dp[a] = min over coins of dp[a−c] + 1.</li><li><strong>LCS</strong>: equal characters → 1 + diagonal, else max(up, left).</li><li><strong>0/1 knapsack</strong>: dp[w] = max(dp[w], dp[w−wt] + val), iterating w downward.</li><li><strong>LIS</strong>: dp[i] = 1 + max dp[j] for j &lt; i with a[j] &lt; a[i] (O(n²)); patience sorting with binary search gives O(n log n).</li></ul>${C(`function coinChange(coins,amount){ const dp=Array(amount+1).fill(Infinity); dp[0]=0;
  for(let a=1;a<=amount;a++) for(const c of coins) if(c<=a) dp[a]=Math.min(dp[a],dp[a-c]+1);
  return dp[amount]===Infinity?-1:dp[amount]; }
function knapsack(w,v,cap){ const dp=Array(cap+1).fill(0);
  for(let i=0;i<w.length;i++) for(let c=cap;c>=w[i];c--) dp[c]=Math.max(dp[c],dp[c-w[i]]+v[i]);
  return dp[cap]; }
function lis(a){ const dp=a.map(()=>1);
  for(let i=1;i<a.length;i++) for(let j=0;j<i;j++) if(a[j]<a[i]) dp[i]=Math.max(dp[i],dp[j]+1);
  return Math.max(0,...dp); }`)}`,
cx:[['Fibonacci','O(n)','O(n)','O(n)','O(1) space possible'],['Coin change','O(A·k)','O(A·k)','O(A·k)','A amount, k coins'],['LCS','O(mn)','O(mn)','O(mn)','Table m×n'],['Knapsack','O(nW)','O(nW)','O(nW)','Pseudo-polynomial'],['LIS','O(n log n)','O(n²) simple','O(n²)','Binary search version faster']],
code:['dp[0]=0\nfor a in 1..amount:\n  for coin in coins:\n    if coin<=a: dp[a]=min(dp[a], dp[a-coin]+1)','// see functions above'],
pit:['Wrong state definition','Missing base cases','Iterating knapsack capacity in the wrong direction','Using greedy when it is not optimal (coins 1,3,4 for amount 6: greedy 4+1+1, optimal 3+3)'],
cmp:'<p>Greedy: pick the locally best choice (only correct with a proof). Divide and conquer: subproblems do not overlap. DP: subproblems overlap.</p>',
real:['Text diff (LCS), spell correction (edit distance)','Route/resource optimisation','Bioinformatics alignment'],
iq:[['How do you recognise DP?','Asking for a count/min/max, overlapping subproblems, and choices that depend on smaller cases.'],['Top-down vs bottom-up?','Top-down is easier to write; bottom-up avoids recursion depth and enables space compression.'],['Edit distance recurrence?','If equal: dp[i−1][j−1]; else 1 + min(insert, delete, replace).'],['Why greedy fails for coin change?','With coins 1,3,4 and amount 6, greedy picks 4+1+1 (3 coins); the optimum is 3+3.'],['Space optimisation?','Keep only the previous row when the transition looks back one row.']],
ex:[['Climbing stairs (1 or 2 steps) for n=5.','dp = 1,2,3,5,8 → 8 ways.'],['House robber.','dp[i] = max(dp[i−1], dp[i−2] + a[i]).']],
quiz:[["Dynamic programming helps when there are…",['no repetition','overlapping subproblems','a graph','sorting'],1,"The same small answers are needed again, so storing them saves work."],["Bottom-up dynamic programming means…",["calling the largest subproblem first",'filling a table small to large','random guesses','using a heap'],1,"You start with the smallest cases and use them to build the larger ones."],["In coin change (fewest coins), what is dp[0]?",['∞','0','1','−1'],1,'Zero coins for amount 0.'],["In the LCS table, what do you write when the two characters are equal?",['max(up,left)','1 + diagonal','0','up'],1,'Extend the diagonal.'],['Memoization stores…',['inputs','results of subproblems',"the order in which calls were made",'pointers'],1,"Each answer is computed once, and then it is looked up."]],
sum:['State, transition, base cases, order','Top-down = memo, bottom-up = table','Space can often be compressed','Greedy is not always optimal'],
quick:'Dynamic programming solves problems with overlapping subproblems and optimal substructure by storing subproblem answers — top-down with memoization or bottom-up in a table — turning exponential time into polynomial.'});

L({id:'advanced',sec:4,t:'Advanced structures',
obj:['Use Union-Find with path compression and union by rank','Explain Fenwick and segment trees for range queries','Design LRU/LFU caches and describe skip lists, Bloom filters, B-trees and suffix arrays'],
why:'<p>These structures solve specific problems far faster than the basics and are common in senior-level interviews and system design.</p>',
qa:QANOTE('<p>Test range boundaries (l = r, whole array), updates followed by queries, duplicate union operations, and cache eviction order. Bloom filters need false-positive rate checks.</p>'),
model:'<p>Specialised tools: a phone-book index (B-tree), a group-membership tracker (Union-Find), a running total board (Fenwick), a bouncer with a probable-guest list (Bloom filter).</p>',
def:'<p><strong>Union-Find (Disjoint Set Union)</strong>: tracks which items are in the same set. <strong>Fenwick tree / BIT</strong>: prefix sums with point updates. <strong>Segment tree</strong>: a tree where each node stores an aggregate (sum/min/max) for a range. <strong>LRU cache</strong>: evicts the least recently used item. <strong>LFU</strong>: evicts the least frequently used. <strong>Skip list</strong>: a linked list with express lanes. <strong>Bloom filter</strong>: bit array + several hashes; "definitely not present" or "probably present". <strong>B-tree / B+ tree</strong>: wide balanced tree with many keys per node.</p>',
viz:['unionfind','fenwick'],
walk:`<ul><li><strong>Union-Find</strong>: find follows parents to the root; path compression flattens the path; union by rank attaches the shorter tree under the taller. Nearly O(1): O(α(n)), where α grows extremely slowly. Used by Kruskal's MST and connected-component questions.</li><li><strong>Fenwick tree</strong>: tree[i] covers the last <code>i &amp; −i</code> items ending at i. Query goes down by removing the lowest set bit; update goes up by adding it. Both O(log n).</li><li><strong>Segment tree</strong>: build in O(n), query/update in O(log n); supports min, max, gcd, and (with lazy propagation) range updates.</li><li><strong>LRU cache</strong>: hash map (key → node) + doubly linked list ordered by recency; get/put in O(1).</li><li><strong>LFU cache</strong>: map key→(value, frequency) and frequency→ordered keys; evict from the lowest frequency, oldest first.</li><li><strong>Skip list</strong>: multiple levels of forward pointers, promotion by coin flips; O(log n) expected search/insert, simpler than balanced trees (used in Redis sorted sets).</li><li><strong>Bloom filter</strong>: set k bits per item; if any bit is 0 the item is definitely absent; false positives possible, no false negatives; cannot delete.</li><li><strong>B-tree / B+ tree</strong>: each node fills a disk page and holds hundreds of keys, so height stays 3–4 even for millions of rows — minimising slow disk reads. B+ trees keep all values in linked leaves, ideal for range scans (database indexes).</li><li><strong>Suffix array</strong>: sorted list of all suffixes' start positions; enables fast substring search and longest-repeated-substring in O(n log n) build.</li></ul>${C(`class DSU{ constructor(n){this.p=[...Array(n).keys()];this.r=Array(n).fill(0);}
  find(x){ return this.p[x]===x?x:(this.p[x]=this.find(this.p[x])); }        // path compression
  union(a,b){ let x=this.find(a),y=this.find(b); if(x===y) return false;
    if(this.r[x]<this.r[y]) [x,y]=[y,x]; this.p[y]=x; if(this.r[x]===this.r[y]) this.r[x]++; return true; } }
class Fenwick{ constructor(n){this.t=Array(n+1).fill(0);}
  add(i,d){ for(;i<this.t.length;i+=i&-i) this.t[i]+=d; }
  sum(i){ let s=0; for(;i>0;i-=i&-i) s+=this.t[i]; return s; } }
class LRU{ constructor(cap){this.cap=cap;this.m=new Map();}          // Map keeps insertion order
  get(k){ if(!this.m.has(k)) return -1; const v=this.m.get(k); this.m.delete(k); this.m.set(k,v); return v; }
  put(k,v){ this.m.delete(k); this.m.set(k,v); if(this.m.size>this.cap) this.m.delete(this.m.keys().next().value); } }`)}`,
cx:[['Union-Find find/union','O(1)','O(α(n))','O(α(n)) amortized','With both optimisations'],['Fenwick update/query','O(1)','O(log n)','O(log n)','Bit tricks'],['Segment tree query/update','O(1)','O(log n)','O(log n)','Height log n'],['LRU get/put','O(1)','O(1)','O(1)','Map + linked list'],['Skip list search','O(1)','O(log n)','O(n)','Probabilistic'],['B-tree search','O(1)','O(log n)','O(log n)','Base is large, few disk reads'],['Bloom filter query','O(k)','O(k)','O(k)','k hash functions']],
code:['find(x):\n  if parent[x] != x: parent[x] = find(parent[x])\n  return parent[x]\nunion(a,b): attach lower-rank root under higher-rank root','// see DSU / Fenwick / LRU above'],
pit:['Forgetting path compression','Fenwick indexes start at 1','Bloom filter false positives and no deletion','Off-by-one in segment tree ranges','LRU without updating recency on get'],
cmp:'<p>Range sums with updates: Fenwick (simple) or segment tree (flexible). Connectivity queries: Union-Find. Ordered map with simple code: skip list. Disk-based indexes: B+ tree.</p>',
real:['Databases (B+ trees), Redis (skip lists)','CDNs and browsers (Bloom filters, LRU)','Kruskal MST, network connectivity'],
iq:[['How does path compression work?','During find, point every visited node directly at the root, flattening the tree.'],['Design an LRU cache.','Hash map + doubly linked list; move to front on access; evict from the tail. O(1).'],['Why do databases use B+ trees?','Wide nodes fit disk pages, keeping height tiny; leaf links make range scans fast.'],['Bloom filter guarantees?','No false negatives; false positives possible.'],['Fenwick vs segment tree?','Fenwick is shorter to code for prefix sums; segment trees support more operations.']],
ex:[['Number of connected components.','Union-Find: start with n components, decrement on every successful union.'],['Range sum with updates.','Fenwick tree add and sum.']],
quiz:[['Union-Find complexity?',['O(n)','≈O(1) amortized','O(log n) worst','O(n²)'],1,'Inverse Ackermann.'],["An LRU cache is usually built from a…",['heap only','hash map + doubly linked list','queue only',"two stacks and a counter for each key"],1,"The map finds an item in O(1), and the list moves it to the front in O(1)."],['Bloom filter can produce…',['false negatives','false positives','both','none'],1,'Only false positives.'],['B+ trees are used for…',['recursion','database indexes','sorting strings','GUIs'],1,"Their nodes are wide, so a lookup needs only a few disk reads."],['Fenwick lowbit is…',['i & −i','i | 1','i ^ i','i >> 1'],0,'Lowest set bit.']],
sum:['DSU: connectivity in ≈O(1)','Fenwick/segment: range queries in O(log n)','LRU = map + doubly linked list','B+ trees power database indexes'],
quick:'Union-Find with compression and rank is near constant time. Fenwick and segment trees answer range queries in O(log n). LRU caches combine a hash map with a doubly linked list. B+ trees are wide, shallow trees for disk-based indexes.'});

L({id:'interview-bank',sec:5,t:'Interview question bank',custom:'bank',
obj:['Practise 60+ problems grouped by structure','Recognise the pattern behind each problem','State an approach and complexity before coding'],
why:'<p>Use this list after each lesson. Cover the approach, try the problem, then compare. Problems with a link open in the <a href="#lab-coding">coding interview lab</a>, where you write the code and hidden tests check it.</p>',
qa:QANOTE('<p>For each problem also write three edge-case tests before coding: empty input, single element and a large or extreme case.</p>'),
sum:['Name the pattern first','State complexity before coding','Test edge cases aloud'],
quick:'Work each problem in this order: clarify, example, brute force, optimise with the right structure, code, test.'});

L({id:'cheat-sheet',sec:5,t:'Cheat sheet',custom:'cheat',
obj:['Review every structure on one page','Memorise the complexities that interviewers ask most','Print this page for offline revision'],
why:'<p>Use this the evening before your interview. It prints cleanly (Ctrl/Cmd + P).</p>',
qa:QANOTE('<p>For every structure ask: what are the empty, single, full and duplicate cases, and how would I assert each one?</p>'),
sum:['Arrays: O(1) access','Hash: O(1) lookup','Balanced trees and heaps: O(log n)','Sorting: n log n'],
quick:'Access: array O(1). Lookup: hash O(1) average. Sorted lookup/insert: balanced tree O(log n). Min/max: heap O(1) peek. Traversal: O(V+E) for graphs.'});

/* ---- Interview bank data: group | title | approach | complexity ---- */
const BANK=`Arrays|Two Sum|Hash map of value→index while scanning|O(n) / O(n)
Arrays|Best time to buy and sell stock|Track minimum so far and best profit|O(n) / O(1)
Arrays|Maximum subarray|Kadane: cur = max(x, cur+x)|O(n) / O(1)
Arrays|Product of array except self|Prefix and suffix products|O(n) / O(1) extra
Arrays|Rotate array by k|Reverse all, then the two parts|O(n) / O(1)
Arrays|Move zeroes|Two pointers: write index for non-zeros|O(n) / O(1)
Arrays|Merge intervals|Sort by start, extend last interval|O(n log n) / O(n)
Arrays|Sort colors (0/1/2)|Dutch national flag three pointers|O(n) / O(1)
Arrays|Container with most water|Two pointers, move the shorter side|O(n) / O(1)
Arrays|Subarray sum equals k|Prefix sums with a hash map of counts|O(n) / O(n)
Arrays|Spiral matrix|Shrink top/bottom/left/right bounds|O(R·C) / O(1)
Arrays|Rotate image (matrix)|Transpose then reverse each row|O(n²) / O(1)
Strings|Valid palindrome|Two pointers skipping non-alphanumerics|O(n) / O(1)
Strings|Valid anagram|Character counts|O(n) / O(1)
Strings|Longest substring without repeats|Sliding window with last-seen map|O(n) / O(min(n,k))
Strings|Longest common prefix|Compare columns|O(total chars) / O(1)
Strings|Group anagrams|Sorted string or count signature as map key|O(n·k log k) / O(nk)
Strings|Implement strStr|KMP or naive|O(n+m) KMP / O(m)
Strings|Longest palindromic substring|Expand around each centre|O(n²) / O(1)
Linked lists|Reverse linked list|Prev/curr/next pointers|O(n) / O(1)
Linked lists|Detect cycle|Floyd slow/fast|O(n) / O(1)
Linked lists|Merge two sorted lists|Dummy head and compare fronts|O(n+m) / O(1)
Linked lists|Middle of the list|Slow/fast pointers|O(n) / O(1)
Linked lists|Remove nth from end|Fast pointer n ahead|O(n) / O(1)
Linked lists|LRU cache|Hash map + doubly linked list|O(1) per op
Stacks|Valid parentheses|Stack of openers|O(n) / O(n)
Stacks|Min stack|Parallel stack of minimums|O(1) per op
Stacks|Evaluate reverse Polish notation|Push numbers, pop two on operators|O(n) / O(n)
Stacks|Daily temperatures|Monotonic decreasing stack of indices|O(n) / O(n)
Stacks|Largest rectangle in histogram|Monotonic increasing stack|O(n) / O(n)
Queues|Implement queue using stacks|In-stack and out-stack|Amortized O(1)
Queues|Sliding window maximum|Monotonic deque of indices|O(n) / O(k)
Queues|Number of recent calls|Queue of timestamps|Amortized O(1)
Queues|Rotting oranges|Multi-source BFS|O(R·C) / O(R·C)
Hash tables|Contains duplicate|Set|O(n) / O(n)
Hash tables|First non-repeating character|Frequency map + second pass|O(n) / O(1)
Hash tables|Longest consecutive sequence|Set and start only at sequence heads|O(n) / O(n)
Hash tables|Top K frequent elements|Frequency map + heap or bucket sort|O(n log k) / O(n)
Hash tables|Design a hash map|Buckets with chaining + rehash|O(1) average
Trees|Maximum depth|Recursion: 1 + max(children)|O(n) / O(h)
Trees|Invert binary tree|Swap children recursively|O(n) / O(h)
Trees|Level order traversal|BFS with queue|O(n) / O(w)
Trees|Lowest common ancestor|Recurse; both sides non-null → node|O(n) / O(h)
Trees|Validate BST|Pass min/max bounds|O(n) / O(h)
Trees|Kth smallest in BST|In-order with counter|O(h + k)
Trees|Serialize and deserialize a tree|Pre-order with null markers|O(n)
Trees|Diameter of binary tree|Height recursion tracking max left+right|O(n) / O(h)
Heaps|Kth largest element|Min-heap of size k|O(n log k) / O(k)
Heaps|Merge k sorted lists|Heap of list heads|O(N log k)
Heaps|Find median from data stream|Two heaps (max-heap low, min-heap high)|O(log n) add, O(1) median
Heaps|Task scheduler|Max-heap of counts or formula|O(n)
Graphs|Number of islands|DFS/BFS on grid|O(R·C)
Graphs|Clone graph|DFS/BFS with old→new map|O(V+E)
Graphs|Course schedule|Topological sort / cycle detection|O(V+E)
Graphs|Shortest path in weighted graph|Dijkstra with a heap|O((V+E) log V)
Graphs|Word ladder|BFS over one-letter transformations|O(N·L²)
Graphs|Connected components|Union-Find or DFS|O(V+E)
Tries|Implement trie|Nodes with children map + end flag|O(L) per op
Tries|Word search II|Trie + DFS on the grid|O(R·C·4^L) worst
Tries|Autocomplete system|Trie with prefix DFS or stored top results|O(P + results)
Searching|Binary search|Halve the range|O(log n)
Searching|Search in rotated sorted array|Find the sorted half|O(log n)
Searching|First bad version|Binary search on predicate|O(log n)
Searching|Koko eating bananas|Binary search on the answer|O(n log max)
Sorting|Sort an array of 0/1/2|Counting or three pointers|O(n)
Sorting|Meeting rooms II|Sort starts and ends, or min-heap of end times|O(n log n)
Recursion|Subsets|Include/exclude backtracking|O(n·2ⁿ)
Recursion|Permutations|Used-array backtracking|O(n·n!)
Recursion|N-Queens|Row by row with column/diagonal sets|Exponential, pruned
Dynamic programming|Climbing stairs|dp[i] = dp[i−1] + dp[i−2]|O(n) / O(1)
Dynamic programming|Coin change|dp over amounts|O(A·k)
Dynamic programming|Longest increasing subsequence|dp or patience sorting|O(n log n)
Dynamic programming|Longest common subsequence|2D table|O(mn)
Dynamic programming|0/1 knapsack|1D dp iterating capacity downward|O(nW)
Dynamic programming|Edit distance|2D table with insert/delete/replace|O(mn)`.split('\n').map(l=>l.split('|'));

const CHEAT=[
['Array','O(1)','O(n)','O(n) shift / O(1) end','O(n) shift','Contiguous, index access, patterns','Dynamic arrays, buffers, matrices'],
['Linked list','O(n)','O(n)','O(1) at head / known node','O(1) known node','Pointer rewiring','LRU, chains, undo history'],
['Stack','O(n)','O(n)','O(1) push','O(1) pop','LIFO','Undo, parsing, DFS, call stack'],
['Queue','O(n)','O(n)','O(1) enqueue','O(1) dequeue','FIFO, circular buffer','BFS, scheduling, buffers'],
['Hash table','—','O(1) avg','O(1) avg','O(1) avg','Hash + buckets, load factor','Caches, counting, dedup, lookups'],
['BST (balanced)','O(log n)','O(log n)','O(log n)','O(log n)','left < node < right','Ordered maps, range queries'],
['Heap','—','O(n)','O(log n)','O(log n) extract','Complete tree in array','Priority queue, top-k, heap sort'],
['Graph (list)','—','O(V+E) traversal','O(1) add edge','O(deg) remove','Vertices + edges','Maps, networks, dependencies'],
['Trie','—','O(L)','O(L)','O(L)','One node per character','Autocomplete, prefix search'],
['Set','—','O(1) hash / O(log n) tree','same','same','Unique items','Deduplication, membership'],
['Union-Find','—','≈O(1)','≈O(1) union','—','Parent array, rank, compression','Connectivity, Kruskal'],
['Fenwick / segment tree','—','O(log n) query','O(log n) update','—','Bit tricks / range tree','Range sums, min/max']];
const SORTS=[['Bubble / Insertion / Selection','O(n²)','O(1)','Small inputs; insertion is O(n) on nearly sorted'],['Merge','O(n log n)','O(n)','Stable, predictable'],['Quick','O(n log n) avg, O(n²) worst','O(log n)','Fast in practice'],['Heap','O(n log n)','O(1)','In place, not stable'],['Counting / Radix','O(n + k)','O(k)','Bounded integers']];

const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const sec=(title,body)=>body?'<section class="sec"><h2>'+title+'</h2>'+body+'</section>':'';
function codeTabs(pair,uid){
  return '<div class="tabs" data-tabs><div role="tablist" style="display:flex;gap:6px;margin-bottom:6px">'+
    '<button class="btn pri" role="tab" aria-selected="true" data-t="0">Pseudocode</button>'+
    '<button class="btn" role="tab" aria-selected="false" data-t="1">JavaScript</button></div>'+
    '<div data-p="0">'+C(pair[0])+'</div><div data-p="1" hidden>'+C(pair[1])+'</div></div>';
}
function customBody(l){
  if(l.custom==='bank'){
    const groups={};BANK.forEach(r=>{(groups[r[0]]=groups[r[0]]||[]).push(r)});
    return sec('Question bank ('+BANK.length+' problems)',Object.entries(groups).map(([g,rows])=>
      '<h3>'+esc(g)+'</h3>'+T(['Problem','Approach','Time / space'],rows.map(r=>{const p=QA.PROBLEMS.find(x=>(x[5]||x[1])===r[1]);return [p?'<a href="#lab-coding-'+p[0]+'">'+esc(r[1])+'</a>':esc(r[1]),esc(r[2]),esc(r[3])]}))).join(''));
  }
  if(l.custom==='cheat'){
    return sec('Data structures at a glance',T(['Structure','Access','Search','Insert','Delete','Key idea','Typical uses'],CHEAT.map(r=>r.map(esc))))+
      sec('Sorting at a glance',T(['Algorithm','Time','Extra space','Notes'],SORTS.map(r=>r.map(esc))));
  }
  return '';
}
function lessonHtml(l,idx){
  let h='';
  
  h+=sec('Why it matters',l.why);
  h+=sec('QA relevance',l.qa);
  h+=sec('Mental model',l.model);
  h+=sec('Definition',l.def);
  if(l.viz) h+='<section class="sec"><h2>Interactive visualizers</h2><p class="lead">Pick an operation, press Run, then use play, pause, step and speed. The highlighted line shows which step of the algorithm is running.</p>'+l.viz.map(v=>'<div data-viz="'+v+'"></div>').join('')+'</section>';
  h+=sec('Worked walkthroughs',l.walk);
  if(l.cx) h+=sec('Complexity',T(['Operation','Best','Average','Worst','Why'],l.cx));
  if(l.code) h+=sec('Pseudocode and code',codeTabs(l.code));
  if(l.pit) h+=sec('Common pitfalls',ul(l.pit));
  h+=sec('Comparison',l.cmp);
  if(l.real) h+=sec('Real-world uses',ul(l.real));
  h+=customBody(l);
  if(l.iq) h+=sec('Interview questions',l.iq.map(x=>'<details class="ex"><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>').join(''));
  if(l.ex) h+=sec('Exercises',l.ex.map((x,i)=>'<details class="ex"><summary>Exercise '+(i+1)+': '+x[0]+'</summary><p><b>Solution.</b> '+x[1]+'</p></details>').join(''));
  
  if(l.sum) h+=sec('Summary',ul(l.sum));
  if(l.quick) h+='<div class="callout quick"><b>Quick answer</b>'+l.quick+'</div>';
  return h;
}

QA.packs = QA.packs || {};
QA.packs.dsa = {
  lessons: LESSONS,
  render(host, id){
    stopAll(); const i = LESSONS.findIndex(l => l.id === id), l = LESSONS[i];
    host.className = 'pack-dsa'; host.innerHTML = lessonHtml(l, i);
    $$('[data-viz]', host).forEach(v => mountViz(v, v.dataset.viz));
    host.onclick = e => { const t = e.target.closest('[data-t]'); if(!t) return; const w = t.closest('[data-tabs]');
      $$('[data-t]', w).forEach(b => { const on = b === t; b.classList.toggle('pri', on); b.setAttribute('aria-selected', on); }); $$('[data-p]', w).forEach(p => p.hidden = p.dataset.p !== t.dataset.t); };
  },
  stop: stopAll
};
})();
