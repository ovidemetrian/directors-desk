/* Director's Desk · VIDEO (test link ?new only)
   One screen for the picture side of the show, gear-neutral:
   1 Switcher   preview / program, CUT, AUTO, lower third (DSK), Fade to black (human only)
   2 Routing    which source feeds each screen: projectors, LED wall, confidence monitor, overflow room, encoder, record
   3 Playback   clips, lower thirds and BACKSTAGE backgrounds as sources
   4 Output     stream and record, remote feed in, health
   Every key becomes one action from the VIDEO action map below. Today no video gear is linked, so every action logs
   "sent · not verified: no video link". When a switcher connector (ATEM, vMix, OBS, NDI router…) joins the show box,
   only the box's read-back from that gear turns a line green. Same rule as audio. */
(function(){
if(!true /* live since Dec 9 (was the ?new test link) */)return;
const desk=()=>window.deskAPI||{};
const $=s=>document.querySelector(s);

/* ---------- The show's video plan (Hall A). Change these lists, not the code. ---------- */
const SRC=[
  {id:'cam1',k:'CAM 1',name:'Wide',kind:'cam',hue:210},
  {id:'cam2',k:'CAM 2',name:'Presenter',kind:'cam',hue:28},
  {id:'cam3',k:'CAM 3',name:'Audience',kind:'cam',hue:150},
  {id:'remote',k:'REMOTE',name:'Meet feed',kind:'in',hue:265},
  {id:'slides',k:'SLIDES',name:'Presenter laptop',kind:'in',hue:48},
  {id:'pb',k:'PLAY',name:'Playback',kind:'pb',hue:330},
  {id:'gfx',k:'GFX',name:'Backstage',kind:'gfx',hue:190},
  {id:'black',k:'BLACK',name:'Black',kind:'black',hue:0}
];
const DST=[
  {id:'projL',name:'Projector left',grp:'Room'},
  {id:'projR',name:'Projector right',grp:'Room'},
  {id:'wall',name:'LED wall',grp:'Room'},
  {id:'conf',name:'Confidence monitor',grp:'Stage'},
  {id:'over',name:'Overflow room',grp:'Room'},
  {id:'enc',name:'Stream encoder',grp:'Out'},
  {id:'rec',name:'Recorder',grp:'Out'},
  {id:'meet',name:'Meet send',grp:'Out'}
];
const CLIPS=[
  {id:'walkin',name:'Walk-in loop',len:'loop'},
  {id:'count',name:'Countdown',len:'5:00'},
  {id:'sponsor',name:'Sponsor reel',len:'1:30'},
  {id:'brk',name:'Break loop',len:'loop'}
];
const L3=[
  {id:'pres',top:'Presenter name',sub:'Title · Company'},
  {id:'qa',top:'Q&A',sub:'Raise your hand for a mic'},
  {id:'guest',top:'Remote guest',sub:'Joining from New York'}
];
const BG=[{id:'hall',name:'Hall A · blue'},{id:'warm',name:'Break · warm'},{id:'title',name:'Show title'}];
/* Default routing: the room sees program, the stage sees the slides, everything out takes program */
const ROUTE0={projL:'pgm',projR:'pgm',wall:'pgm',conf:'slides',over:'pgm',enc:'pgm',rec:'pgm',meet:'pgm'};

/* ---------- VIDEO action map: desk key → one gear-neutral action. The switcher connector on the show box speaks it to the gear natively. ---------- */
const ACT={
  pvw:s=>({key:'pvw:'+s,title:'Preview → '+lab(s),own:'camera'}),
  pgm:s=>({key:'pgm:'+s,title:'Program → '+lab(s),own:'camera'}),
  cut:()=>({key:'cut',title:'CUT',own:'camera'}),
  auto:ms=>({key:'auto',title:'AUTO · mix '+(ms/1000)+' s',own:'camera'}),
  dsk:(on,id)=>({key:'dsk:'+(on?id:'off'),title:on?'Lower third on · '+L3.find(x=>x.id===id).top:'Lower third off',own:'camera'}),
  ftb:on=>({key:'ftb:'+(on?1:0),title:on?'Fade to black':'Fade up from black',own:'camera',human:true}),
  route:(d,s)=>({key:'route:'+d+'='+s,title:DST.find(x=>x.id===d).name+' ← '+(s==='pgm'?'Program':s==='pvw'?'Preview':lab(s)),own:'camera'}),
  clip:(id,play)=>({key:'clip:'+(play?'play:':'stop:')+id,title:(play?'Play ':'Stop ')+CLIPS.find(c=>c.id===id).name,own:'camera'}),
  bg:id=>({key:'bg:'+id,title:'Background → '+BG.find(b=>b.id===id).name,own:'camera'}),
  rec:on=>({key:'rec:'+(on?1:0),title:on?'Record start':'Record stop',own:'stream'})
};
const lab=s=>{const x=SRC.find(v=>v.id===s);return x?x.k+' '+x.name:s;};

/* ---------- State: lives in the shared show as S.vid (whole object written each time) ---------- */
const V0=()=>({pgm:'cam1',pvw:'cam2',dsk:null,ftb:false,route:Object.assign({},ROUTE0),clip:null,bg:'hall',rec:false,mix:1000,trans:false});
let V=V0();
function pull(S){const v=S&&S.vid;if(!v)return;const d=V0();V=Object.assign(d,JSON.parse(JSON.stringify(v)));V.route=Object.assign({},ROUTE0,v.route||{});}

function owns(k){const a=desk();return a.owns?a.owns(k):true;}
function send(a,patch){
  const d=desk();
  if(!owns(a.own)){d.toast&&d.toast('Video',(d.role?d.role():'Your role')+' doesn’t own '+(a.own==='stream'?'the stream':'the cameras')+'. Call the Director.');return false;}
  Object.assign(V,patch);
  /* gear link: none yet. The switcher connector will answer here with its read-back; until then the line says so plainly. */
  const linked=window.ShowBox&&ShowBox.live()&&ShowBox.video;
  if(d.write)d.write({vid:JSON.parse(JSON.stringify(V))},'DIR',a.title+(linked?'':' · sent · not verified: no video link'));
  else render();
  if(linked)ShowBox.video(a).catch(()=>{});
  return true;
}

/* ---------- Switcher ---------- */
function take(to){ // AUTO: a mix from program to preview
  if(V.trans||V.ftb)return;
  const a=ACT.auto(V.mix); if(!owns(a.own))return send(a,{});
  V.trans=true; render(); const fromP=V.pgm, toP=V.pvw;
  send(a,{trans:true});
  setTimeout(()=>{send(ACT.pgm(toP),{pgm:toP,pvw:fromP,trans:false});},V.mix);
}
function cut(){if(V.trans||V.ftb)return;send(ACT.cut(),{pgm:V.pvw,pvw:V.pgm});}

/* ---------- Markup + styles, injected so index.html stays untouched ---------- */
const CSS=`
#video{display:none}
body[data-screen="video"] #app #strips,body[data-screen="video"] #app #scenes,body[data-screen="video"] #app #cue,body[data-screen="video"] #app #rooms{display:none!important}
body[data-screen="video"] #app #video{display:block;overflow:auto}
html:has(body[data-screen="video"]),body[data-screen="video"]{height:auto!important;overflow:auto!important}
body[data-screen="video"] #app,body[data-screen="video"] #app .grid{height:auto!important;grid-template-rows:none!important}
#video{padding:12px}
#video h3{font-family:var(--display);font-size:20px;letter-spacing:.06em;text-transform:uppercase;margin:0}
#video .vh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:14px 0 8px}
#video .vh .lbl{font-size:13px;color:var(--dim)}
.vtop{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.vmon{position:relative;aspect-ratio:16/9;border-radius:8px;border:3px solid var(--line);background:#000;overflow:hidden}
.vmon.pgm{border-color:var(--red)} .vmon.pvw{border-color:var(--ok)}
.vmon .pic,.vsrc .pic{position:absolute;inset:0;transition:opacity .2s}
.vmon .tag{position:absolute;left:8px;top:6px;font:700 14px var(--display);letter-spacing:.08em;padding:2px 8px;border-radius:4px;background:rgba(0,0,0,.6)}
.vmon.pgm .tag{color:var(--red)} .vmon.pvw .tag{color:var(--ok)}
.vmon .nm{position:absolute;left:8px;bottom:6px;font:600 18px var(--display);letter-spacing:.04em;text-shadow:0 1px 3px #000}
.vmon .l3{position:absolute;left:6%;bottom:14%;padding:6px 12px;background:rgba(10,14,30,.85);border-left:4px solid var(--yellow);border-radius:3px}
.vmon .l3 b{display:block;font:700 16px var(--display);letter-spacing:.03em} .vmon .l3 small{font-size:11px;color:#cfd3dc}
.vmon .ftbv{position:absolute;inset:0;background:#000;opacity:0;transition:opacity 1s}
.vmon.black .ftbv{opacity:1}
.vbus{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;margin-top:8px}
.vbus .row{display:contents}
.vbus .bl{grid-column:1/-1;font-size:12px;color:var(--dim);letter-spacing:.08em;text-transform:uppercase;margin-top:4px}
.vk{min-height:58px;border-radius:7px;border:1px solid var(--line);background:var(--panel2);font:600 15px var(--display);letter-spacing:.04em;cursor:pointer;line-height:1.05;padding:4px 2px}
.vk small{display:block;font:500 10px var(--body);color:var(--dim);letter-spacing:0;margin-top:2px}
.vk.on-pgm{background:#5a0f14;border-color:var(--red);box-shadow:0 0 12px rgba(255,64,64,.45)}
.vk.on-pvw{background:#0f4a33;border-color:var(--ok);box-shadow:0 0 12px rgba(63,217,154,.4)}
.vtr{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:10px}
.vtr .vk{min-height:66px;font-size:20px}
.vtr .go{background:#3a2a05;border-color:var(--yellow);color:var(--yellow)}
.vtr .ftb{border-color:var(--red);color:var(--red)} .vtr .ftb.on{background:var(--red);color:#000}
.vtr select{min-height:66px;border-radius:7px;background:var(--panel2);color:var(--fg);border:1px solid var(--line);font:600 16px var(--display);padding:0 6px}
.vgrid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.vroute{display:grid;gap:6px}
.vroute .r{display:grid;grid-template-columns:150px 1fr;gap:6px;align-items:center}
.vroute .r>span{font-size:14px} .vroute .r>span small{display:block;color:var(--dim);font-size:11px}
.vroute .opts{display:flex;flex-wrap:wrap;gap:4px}
.vroute .opts button{padding:6px 8px;border-radius:5px;border:1px solid var(--line);background:var(--panel2);font:600 13px var(--display);letter-spacing:.03em;cursor:pointer}
.vroute .opts button.on{background:var(--blue);border-color:var(--blue);color:#fff}
.vroute .opts button.pg.on{background:var(--red);border-color:var(--red)}
.vlist{display:grid;gap:6px}
.vlist .it{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:var(--panel2)}
.vlist .it b{font:600 16px var(--display);letter-spacing:.03em} .vlist .it small{display:block;color:var(--dim);font-size:11px}
.vlist .it.on{border-color:var(--yellow);box-shadow:inset 3px 0 0 var(--yellow)}
.vlist .act{padding:8px 12px}
.vout{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.vout .st{padding:10px;border:1px solid var(--line);border-radius:7px;background:var(--panel2)}
.vout .st b{display:block;font:700 18px var(--display);letter-spacing:.04em} .vout .st small{color:var(--dim);font-size:11px}
.vout .st.live{border-color:var(--red)} .vout .st.live b{color:var(--red)}
.vout .st.ok b{color:var(--ok)}
.vout .act{width:100%;margin-top:6px}
.vnote{font-size:12px;color:var(--dim);margin-top:10px}
@media (max-width:820px){.vgrid2,.vtop{grid-template-columns:1fr}.vbus{grid-template-columns:repeat(4,minmax(0,1fr))}.vout{grid-template-columns:1fr 1fr}}`;

function pic(id){const s=SRC.find(v=>v.id===id)||SRC[7];
  if(s.kind==='black')return 'background:#000';
  if(s.kind==='gfx'){const g={hall:'linear-gradient(135deg,#071a4a,#1b4fd0 60%,#0a1230)',warm:'linear-gradient(120deg,#e8590c,#ffb020 50%,#2a3a9a)',title:'radial-gradient(circle at 50% 45%,#ffcc3d 0 8%,#1b2a6b 9% 40%,#05081a)'}[V.bg];return 'background:'+(g||'#123');}
  if(s.kind==='pb')return 'background:'+(V.clip?'repeating-linear-gradient(90deg,hsl(330 70% 30%) 0 40px,hsl(300 60% 22%) 40px 80px)':'#110a12');
  return 'background:radial-gradient(ellipse at 50% 70%,hsl('+s.hue+' 45% 42%),hsl('+s.hue+' 35% 14%) 70%)';}

function build(){
  if($('#video'))return;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const opt=$('#screen');if(opt&&!opt.querySelector('option[value="video"]')){const o=document.createElement('option');o.value='video';o.textContent='Video';const r=opt.querySelector('option[value="rooms"]');opt.insertBefore(o,r||null);}
  const sec=document.createElement('section');sec.className='panel';sec.id='video';sec.setAttribute('aria-label','Video');
  sec.innerHTML=`
  <header><h2>Video</h2><span class="lbl" id="vNow">—</span></header>
  <div class="vtop">
    <div class="vmon pvw" id="vPvw"><div class="pic"></div><span class="tag">PREVIEW</span><span class="nm"></span></div>
    <div class="vmon pgm" id="vPgm"><div class="pic"></div><div class="l3" hidden><b></b><small></small></div><div class="ftbv"></div><span class="tag">PROGRAM</span><span class="nm"></span></div>
  </div>
  <div class="vbus" id="vBus"></div>
  <div class="vtr">
    <button class="vk" type="button" id="vCut">CUT</button>
    <button class="vk go" type="button" id="vAuto">AUTO</button>
    <select id="vMix" aria-label="Mix time"><option value="500">MIX 0.5 s</option><option value="1000">MIX 1 s</option><option value="2000">MIX 2 s</option></select>
    <button class="vk" type="button" id="vDskOff">L3 OFF</button>
    <button class="vk ftb" type="button" id="vFtb">FTB<small>Human only</small></button>
  </div>
  <div class="vgrid2">
    <div><div class="vh"><h3>Routing</h3><span class="lbl">tap a source for each screen</span></div><div class="vroute" id="vRoute"></div></div>
    <div>
      <div class="vh"><h3>Playback</h3><span class="lbl">feeds PLAY</span></div><div class="vlist" id="vClips"></div>
      <div class="vh"><h3>Lower thirds</h3><span class="lbl">over program</span></div><div class="vlist" id="vL3"></div>
      <div class="vh"><h3>Backgrounds</h3><span class="lbl">from BACKSTAGE · feeds GFX</span></div><div class="vlist" id="vBg"></div>
    </div>
  </div>
  <div class="vh"><h3>Output</h3><span class="lbl" id="vOutNow"></span></div>
  <div class="vout" id="vOut"></div>
  <p class="vnote">Gear-neutral video layer. No switcher or router is linked yet, so every key logs “sent · not verified: no video link”. When a switcher joins the show box, its own read-back turns the line green. Fade to black stays human only, like HUSH and Blackout.</p>`;
  const rooms=$('#rooms'); (rooms&&rooms.parentNode?rooms.parentNode:document.querySelector('#app .grid')||document.body).insertBefore(sec,rooms||null);

  const bus=$('#vBus');
  bus.insertAdjacentHTML('beforeend','<span class="bl">Program</span>');
  for(const s of SRC){const b=document.createElement('button');b.type='button';b.className='vk';b.dataset.bus='pgm';b.dataset.s=s.id;b.innerHTML=s.k+'<small>'+s.name+'</small>';bus.append(b);}
  bus.insertAdjacentHTML('beforeend','<span class="bl">Preview</span>');
  for(const s of SRC){const b=document.createElement('button');b.type='button';b.className='vk';b.dataset.bus='pvw';b.dataset.s=s.id;b.innerHTML=s.k+'<small>'+s.name+'</small>';bus.append(b);}
  bus.addEventListener('click',e=>{const b=e.target.closest('.vk');if(!b||V.trans)return;const s=b.dataset.s;
    if(b.dataset.bus==='pvw'){if(s!==V.pvw)send(ACT.pvw(s),{pvw:s});}
    else if(s!==V.pgm&&!V.ftb)send(ACT.pgm(s),{pgm:s});});
  $('#vCut').onclick=cut; $('#vAuto').onclick=()=>take();
  $('#vMix').onchange=e=>{V.mix=Number(e.target.value)||1000;};
  $('#vDskOff').onclick=()=>{if(V.dsk)send(ACT.dsk(false),{dsk:null});};
  $('#vFtb').onclick=()=>send(ACT.ftb(!V.ftb),{ftb:!V.ftb}); /* human key: never in the grammar, never a Claude tool */

  const rt=$('#vRoute');
  for(const d of DST){const r=document.createElement('div');r.className='r';r.innerHTML='<span>'+d.name+'<small>'+d.grp+'</small></span><div class="opts"></div>';
    const o=r.querySelector('.opts');
    for(const s of ['pgm','pvw',...SRC.filter(x=>x.kind!=='black').map(x=>x.id),'black']){const b=document.createElement('button');b.type='button';b.dataset.d=d.id;b.dataset.s=s;if(s==='pgm')b.className='pg';
      b.textContent=s==='pgm'?'PGM':s==='pvw'?'PVW':(SRC.find(x=>x.id===s)||{}).k;o.append(b);}
    rt.append(r);}
  rt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset.d,s=b.dataset.s;if(V.route[d]===s)return;
    send(ACT.route(d,s),{route:Object.assign({},V.route,{[d]:s})});});

  const cl=$('#vClips');
  for(const c of CLIPS){const it=document.createElement('div');it.className='it';it.dataset.id=c.id;it.innerHTML='<span><b>'+c.name+'</b><small>'+c.len+'</small></span><button class="act" type="button">Play</button>';cl.append(it);}
  cl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.it').dataset.id;
    send(ACT.clip(id,V.clip!==id),{clip:V.clip===id?null:id});});
  const l3=$('#vL3');
  for(const x of L3){const it=document.createElement('div');it.className='it';it.dataset.id=x.id;it.innerHTML='<span><b>'+x.top+'</b><small>'+x.sub+'</small></span><button class="act" type="button">On</button>';l3.append(it);}
  l3.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.it').dataset.id;
    send(ACT.dsk(V.dsk!==id,id),{dsk:V.dsk===id?null:id});});
  const bg=$('#vBg');
  for(const x of BG){const it=document.createElement('div');it.className='it';it.dataset.id=x.id;it.innerHTML='<span><b>'+x.name+'</b></span><button class="act" type="button">Use</button>';bg.append(it);}
  bg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.it').dataset.id;if(V.bg!==id)send(ACT.bg(id),{bg:id});});

  $('#vOut').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.id==='vRec')send(ACT.rec(!V.rec),{rec:!V.rec});
    if(b.id==='vStream'){const d=desk();d.toast&&d.toast('Stream','Use Go live / End stream on the Picture screen: ending the stream needs a human confirm.');}});
}

function render(){
  if(!$('#video'))return;
  const S=desk().state?desk().state():null; pull(S);
  const show=(el,id)=>{el.querySelector('.pic').setAttribute('style',pic(id));el.querySelector('.nm').textContent=lab(id);};
  show($('#vPvw'),V.pvw); const pg=$('#vPgm'); show(pg,V.pgm); pg.classList.toggle('black',!!V.ftb);
  pg.querySelector('.pic').style.opacity=V.trans?'.35':'1';
  const l=pg.querySelector('.l3'),x=L3.find(v=>v.id===V.dsk); l.hidden=!x; if(x){l.querySelector('b').textContent=x.top;l.querySelector('small').textContent=x.sub;}
  document.querySelectorAll('#vBus .vk').forEach(b=>{const on=b.dataset.bus==='pgm'?V.pgm===b.dataset.s:V.pvw===b.dataset.s;b.classList.toggle('on-pgm',on&&b.dataset.bus==='pgm');b.classList.toggle('on-pvw',on&&b.dataset.bus==='pvw');});
  $('#vFtb').classList.toggle('on',!!V.ftb); $('#vFtb').firstChild.textContent=V.ftb?'FADE UP':'FTB';
  $('#vMix').value=String(V.mix);
  document.querySelectorAll('#vRoute button').forEach(b=>b.classList.toggle('on',V.route[b.dataset.d]===b.dataset.s));
  document.querySelectorAll('#vClips .it').forEach(it=>{const on=V.clip===it.dataset.id;it.classList.toggle('on',on);it.querySelector('button').textContent=on?'Stop':'Play';});
  document.querySelectorAll('#vL3 .it').forEach(it=>{const on=V.dsk===it.dataset.id;it.classList.toggle('on',on);it.querySelector('button').textContent=on?'Off':'On';});
  document.querySelectorAll('#vBg .it').forEach(it=>{const on=V.bg===it.dataset.id;it.classList.toggle('on',on);it.querySelector('button').textContent=on?'In use':'Use';});
  const stream=S&&S.stream==='live';
  $('#vOut').innerHTML=
    '<div class="st'+(stream?' live':'')+'"><b>'+(stream?'LIVE':'OFF AIR')+'</b><small>Stream · SRT to the platform, RTMP backup</small><button class="act" type="button" id="vStream">Stream controls</button></div>'+
    '<div class="st'+(V.rec?' live':'')+'"><b>'+(V.rec?'● REC':'REC STOP')+'</b><small>Recorder ← '+(V.route.rec==='pgm'?'Program':lab(V.route.rec))+'</small><button class="act" type="button" id="vRec">'+(V.rec?'Stop record':'Start record')+'</button></div>'+
    '<div class="st"><b>REMOTE IN</b><small>Meet feed · simulated, no link</small></div>'+
    '<div class="st"><b>NO LINK</b><small>Video gear · not verified</small></div>';
  $('#vNow').textContent='PGM '+lab(V.pgm)+(V.ftb?' · BLACK':'')+(V.dsk?' · L3':'');
  $('#vOutNow').textContent=(stream?'Stream live':'Stream off')+' · '+(V.rec?'recording':'not recording');
}

/* ACTION: what each scene's one GO does to video. Same keys as the desk's scenes. */
const SCENE_V={
  walkin:{pgm:'pb',pvw:'cam1',clip:'walkin',dsk:null,bg:'hall'},
  presentation:{pgm:'cam2',pvw:'slides',clip:null,dsk:'pres'},
  qa:{pgm:'cam3',pvw:'cam2',clip:null,dsk:'qa'},
  brk:{pgm:'pb',pvw:'cam1',clip:'brk',dsk:null,bg:'warm'}
};
function scenePatch(k,S){if(!SCENE_V[k])return null;pull(S);return JSON.parse(JSON.stringify(Object.assign({},V,SCENE_V[k],{ftb:false,trans:false})));}
window.VideoDesk={render,actions:ACT,sources:SRC,destinations:DST,scenePatch};
const go=()=>{build();render();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
