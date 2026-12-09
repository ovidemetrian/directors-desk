/* Showcase splash: the story of the Desk, shown first on every new session, before the desk itself.
   A fixed phone-shaped stage (same picture on phone, tablet and TV), page to page with three push keys.
   Design by Ovi Demetrian. Built with Claude. */
(function(){
  let seen=false;try{seen=sessionStorage.getItem('desk.showcase')==='1';}catch(_){}
  const NEW=true; /* the new opening is live (tested on the ?new link first) */
  const DEPTS=/[?&]new\b/.test(location.search); /* SOUND ✦ VIDEO ✦ LIGHTS · ACTION under the title: ?new link only */
  const TRY=true; /* dissolves and the matching last frame: approved on the ?new link, now live */
  const TRY2=true; /* every page change dissolves, layers held steady: live from v82 */
  const force=NEW||/[?&]story\b/.test(location.search);
  const unveil=()=>document.documentElement.classList.remove('sc-wait'); /* lifts the black cover sw.js adds on the test link */
  if((seen&&!force)||location.hash||!document.getElementById('introCard')){unveil();return;} /* the desk only, never Crew Radio */

  const PAGES=[
    {k:'Director\'s Desk',cover:true,
     t:'The whole show<br>on one desk<em>Sound · Cameras<br>Lights · Crew</em>',
     s:'The same show, every time'},
    {k:'1 · 3',t:'How it works',items:[
      ['One desk','sound, cameras, lights and stream from one tablet'],
      ['Its own show box','runs offline on EPIC/OS'],
      ['Crew Radio','silent messages to every crew phone'],
      ['Pre-show check','every link verified before the first cue']]},
    {k:'2 · 3',t:'The AI’s role',items:[
      ['Prepares','drafts the cues and crew tasks before the show'],
      ['Verifies','checks every step and agrees the next one with the Director']]},
    {k:'3 · 3',t:'Status',items:[
      ['Built','the desk, Crew Radio, the show box'],
      ['Next','a live test on a Q-SYS Core'],
      ['Then','the first real show']]},
    {k:'',end:true,t:''}
  ];
  if(DEPTS){const i=PAGES.findIndex(p=>p.cover);if(i>=0)PAGES.splice(i,1);} /* ?new: the 'whole show on one desk' page is gone; the entrance carries SOUND ✦ VIDEO ✦ LIGHTS */
  if(NEW)PAGES.unshift({k:'',title:true,t:''});
  if(DEPTS)PAGES.splice(1); /* ?new: one clean entrance, nothing after it */ /* the title page opens the story and closes it */
  /* test link: the splash font lives inside the app (splash-font.css), asked for before anything moves */
  let fontIn=Promise.resolve();
  if(NEW){const l=document.createElement('link');l.rel='stylesheet';l.href='splash-font.css';
    fontIn=new Promise(r=>{l.onload=l.onerror=r;}).then(()=>document.fonts&&document.fonts.load?document.fonts.load('700 100px "DeskSplash"'):0).catch(()=>{});
    document.head.append(l);}

  const W=1000,H=1950; /* a long modern phone shape; the same picture on every screen */
  const css=`
.sc{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(180deg,#000 0%,#02040c 58%,#000 100%);font-family:var(--body);color:#fff;touch-action:pan-y}
/* Infinite grid: a neon floor rolling toward you forever, mirrored above, meeting at a horizon in the middle of the screen. Never arriving. */
.sc .tg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block}
.sc .hz{position:absolute;left:0;right:0;top:80%;height:2px;background:#8fe9ff;box-shadow:0 0 16px 3px rgba(0,190,255,.6),0 0 60px 12px rgba(0,120,255,.22);pointer-events:none}
.sc::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:rgba(0,0,0,.25)} /* dims the moving background only; the glass sits above it */
.sc .sc-stage{z-index:2}
/* The glass rim: a thin light frame that slowly turns through sky blue, warm yellow and soft red, like light moving on glass,
   and the same colours glow a little way into the glass from the edge. Very slow on purpose. */
@property --scA{syntax:'<angle>';inherits:false;initial-value:0deg}
.sc .sc-stage::before{content:'';position:absolute;inset:-2px;border-radius:46px;padding:3px;pointer-events:none;z-index:3;
  background:conic-gradient(from var(--scA),#bfe6ff,#fff4c8,#ffd27a,#ffb3a6,#e8f6ff,#9fd8ff,#ffe7a0,#ffc2b8,#bfe6ff);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  opacity:.9;animation:scRim 14s linear infinite}
.sc .sc-stage::after{content:'';position:absolute;inset:0;border-radius:44px;pointer-events:none;z-index:3;animation:scGlow 10s ease-in-out infinite}
@keyframes scRim{to{--scA:360deg}}
@keyframes scGlow{0%,100%{box-shadow:inset 0 0 30px 3px rgba(150,210,255,.4),inset 0 0 80px rgba(150,210,255,.13)}
  33%{box-shadow:inset 0 0 30px 3px rgba(255,220,130,.38),inset 0 0 80px rgba(255,220,130,.12)}
  66%{box-shadow:inset 0 0 30px 3px rgba(255,160,145,.36),inset 0 0 80px rgba(255,160,145,.11)}}
.sc .sc-stage{position:relative;width:${W}px;height:${H}px;flex:none;transform-origin:center;border-radius:44px;
  background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.08));border:2px solid rgba(255,255,255,.1);box-shadow:0 0 0 1px rgba(0,0,0,.5),0 30px 90px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,255,255,.22)}
.sc .sc-pg{position:absolute;inset:0;padding:120px 64px 250px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-transform:uppercase;opacity:0;transform:translateX(60px);transition:opacity .6s ease,transform .6s ease;pointer-events:none}
.sc .sc-pg.on{opacity:1;transform:none;pointer-events:auto}
.sc .sc-pg.sc-out{transform:translateX(-60px)}
.sc .sc-mark{margin:0 0 6px;font-family:var(--display);font-weight:700;font-size:84px;line-height:1;letter-spacing:-.01em;
  background:linear-gradient(90deg,#f4b322,#ffffff 55%,#8fb3ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.sc .sc-mark small{display:block;margin-top:10px;font-family:var(--body);font-weight:500;font-size:26px;letter-spacing:.32em;text-transform:uppercase;color:#cfd3e6;-webkit-text-fill-color:#cfd3e6}
.sc .sc-kick{position:absolute;top:52px;right:60px;margin:0;font-family:var(--display);font-weight:600;font-size:28px;letter-spacing:.16em;text-transform:uppercase;color:#f4b322}
.sc h2{font-family:var(--display);font-weight:700;font-size:80px;line-height:1;margin:10px 0 34px;letter-spacing:.01em}
.sc .sc-cover .sc-mark{font-size:128px}
/* List pages: the name in the top-left corner, the count top-right, and the list fills everything down to the keys */
.sc .sc-corner{position:absolute;top:30px;left:34px;margin:0;font-size:62px}
.sc .sc-pg:not(.sc-list) .sc-corner{position:static;font-size:72px}
.sc .sc-list{justify-content:flex-start;padding:112px 30px 252px}
.sc .sc-list .sc-kick{display:none}
.sc .sc-list .sc-tag{top:38px;font-size:52px;letter-spacing:.02em}
.sc .sc-list h2{margin:0 0 16px;font-size:84px}
.sc .sc-list ul{flex:1;display:flex;flex-direction:column;gap:22px;min-height:0;margin-top:20px}
.sc .sc-list li{flex:1 1 auto}
.sc .sc-list li{padding:10px 22px}
.sc .sc-list li b{font-size:60px}
.sc .sc-list li span{font-size:44px;line-height:1.15;letter-spacing:0}
.sc .sc-cover h2{font-size:82px;margin-top:80px;line-height:1.04}
.sc .sc-cover h2 em{display:block;margin-top:34px;font-size:.84em;font-style:normal;color:#8fe9ff;text-shadow:0 0 28px rgba(0,190,255,.45)}
.sc .sc-cover .sc-mark small{letter-spacing:.24em}
/* Last page: the title split by the horizon, one word above the line and one below, mirrored */
.sc .sc-pg.sc-end .sc-corner{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:64px;font-size:156px;line-height:.98;margin:0}
.sc .sc-end .sc-corner span{display:block}
.sc .sc-clap{position:absolute;left:50%;top:9%;width:62%;transform:translateX(-50%);pointer-events:none;animation:scClap .8s ease both}
.sc .sc-clap img{display:block;width:100%;filter:drop-shadow(0 0 22px rgba(143,233,255,.55)) drop-shadow(0 0 60px rgba(60,160,255,.3)) drop-shadow(0 18px 30px rgba(0,0,0,.5))}
.sc .sc-clap .sc-scr{position:absolute;left:5.5%;top:35.5%;width:87.5%;height:56%;transform:rotate(-1.2deg);opacity:.92;filter:drop-shadow(0 0 6px rgba(143,233,255,.35))}
@keyframes scClap{from{opacity:0;transform:translate(-50%,-14px)}to{opacity:1;transform:translateX(-50%)}}
.sc .sc-ddl{position:absolute;left:0;right:0;bottom:17%;margin:0 auto;width:820px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;transition:opacity .3s;pointer-events:none}
.sc .sc-ddl .k{--c:#fff;display:flex;align-items:center;justify-content:center;height:84px;border-radius:8px;color:#fff;font-family:var(--display);font-weight:600;font-size:40px;letter-spacing:.16em;
  border:var(--px,3px) solid var(--c);
  box-shadow:0 0 calc(var(--px,3px)*3) var(--c),0 0 calc(var(--px,3px)*12) color-mix(in srgb,var(--c) 45%,transparent),inset 0 0 calc(var(--px,3px)*8) color-mix(in srgb,var(--c) 30%,transparent);
  text-shadow:0 0 calc(var(--px,3px)*6) color-mix(in srgb,var(--c) 70%,transparent)}
.sc .sc-ddl .r{--c:#ff1f45;background:rgba(70,4,16,.62)}
.sc .sc-ddl .y{--c:#ffe600;background:rgba(80,46,0,.55)}
.sc .sc-ddl .b{--c:#2f8cff;background:rgba(6,22,70,.66)}
.sc .sc-ddl .g{--c:#00ff6a;grid-column:1/-1;justify-self:center;width:62%;letter-spacing:.32em;background:rgba(4,50,26,.62)}
.sc .sc-pg:not(.on) .sc-ddl{opacity:0!important}
.sc.sc-clean{cursor:pointer}
.sc.sc-clean .sc-dots,.sc.sc-clean .sc-keys,.sc.sc-clean #scBar{display:none!important}
.sc .sc-end .sc-kick{display:none}
.sc .sc-sub{font-size:46px;line-height:1.3;color:#f4b322;margin:0}
.sc .sc-end .sc-sub{font-size:44px;max-width:860px}
.sc ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;width:100%;text-align:left}
.sc li{display:flex;flex-direction:column;justify-content:center;gap:10px;padding:15px 40px;border-radius:18px;background:rgba(0,0,0,.34);border:1px solid rgba(255,255,255,.2)}
.sc li i{font-style:normal;font-size:54px;text-align:center}
.sc li b{display:block;font-family:var(--display);font-weight:700;font-size:42px;letter-spacing:.02em;line-height:1.05;margin-bottom:4px}
.sc li span{display:block;font-size:28px;line-height:1.2;letter-spacing:.02em;color:#f4b322}
.sc .sc-credit{position:absolute;left:0;right:0;text-align:center;bottom:270px;font-size:28px;color:#cfd3e6;margin:0}
.sc .sc-dots{position:absolute;left:0;right:0;bottom:200px;display:flex;justify-content:center;gap:16px}
.sc .sc-dots b{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.28)}
.sc .sc-dots b.on{background:#f4b322;box-shadow:0 0 14px #f4b322}
.sc .sc-keys{position:absolute;left:90px;right:90px;bottom:56px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px}
.sc .sc-key{height:96px;border:2px solid rgba(255,255,255,.35);border-radius:26px;color:#fff;font-family:var(--display);font-weight:700;font-size:52px;letter-spacing:.03em;text-transform:uppercase;line-height:1.05;padding:0 8px;white-space:nowrap;cursor:pointer;text-shadow:0 2px 3px rgba(0,0,0,.5);
  box-shadow:0 9px 0 rgba(0,0,0,.6),inset 0 3px 0 rgba(255,255,255,.35),0 18px 30px rgba(0,0,0,.5);transform:translateY(0);transition:transform .08s,box-shadow .08s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.sc .sc-key:active,.sc .sc-key.sc-down{transform:translateY(8px);border-color:#fff;box-shadow:0 1px 0 rgba(0,0,0,.6),inset 0 3px 0 rgba(255,255,255,.35),0 0 44px 6px rgba(255,255,255,.75)}
/* pause: two plain bars drawn in the text colour, not an icon */
.sc .sc-pz{display:inline-block;width:24px;height:30px;margin-right:12px;border-left:8px solid currentColor;border-right:8px solid currentColor;box-sizing:border-box;vertical-align:-2px}
.sc .sc-key.red{background:linear-gradient(180deg,rgba(163,16,43,.6),rgba(116,9,28,.6))}
.sc .sc-key.org{background:linear-gradient(180deg,rgba(244,179,34,.6),rgba(217,122,6,.6))}
.sc .sc-key.blu{background:linear-gradient(180deg,rgba(26,67,176,.6),rgba(13,42,120,.6))}
.sc .sc-bar{position:absolute;left:90px;right:90px;bottom:176px;height:6px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}
.sc .sc-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f4b322,#fff,#8fb3ff)}
/* Test link opening: only the title moves. Glass, grid and keys stand still; the two words come from deep inside,
   far away at the horizon, and grow to full size in 3 s */
.sc.sc-boot .sc-pg{transition:none}
/* test link: into and out of the title frames, the pages dissolve instead of sliding */
.sc .sc-stage.sc-dis .sc-pg{transform:none;transition:opacity 1.1s ease}
.sc .sc-stage.sc-dis.sc-slow .sc-pg{transition:opacity 2.5s ease} /* test link: the title fades out slowly into the next page */
.sc .sc-stage.sc-steady .sc-pg{will-change:opacity;backface-visibility:hidden;transform:translateZ(0)} /* each page keeps its own layer, so nothing repaints (blinks) when a fade ends */
.sc.sc-new{--display:'DeskSplash','Barlow Condensed','Arial Narrow',sans-serif} /* test link: the app's own copy of the title font */
.sc.sc-new .sc-key.org{background:linear-gradient(180deg,rgba(255,214,64,.85),rgba(244,179,34,.85))} /* test link: a truly yellow middle key */
.sc.sc-new{z-index:101} /* test link: above the black cover, so the scene can fade up out of it */
.sc.sc-new.sc-fade{animation:scIn .9s ease-out both}
@keyframes scIn{from{opacity:0}to{opacity:1}}
.sc.sc-new .sc-title .sc-corner{opacity:0;will-change:transform,opacity} /* its own layer: the flight stays smooth even while the desk loads underneath */
.sc.sc-new .sc-title .sc-corner.sc-zoom{opacity:1;animation:scZoom 3s cubic-bezier(.3,.55,.4,1) both}
@keyframes scZoom{from{opacity:0;transform:translateY(-50%) scale(.02)}15%{opacity:1}to{opacity:1;transform:translateY(-50%) scale(1)}}
@media (prefers-reduced-motion:reduce){.sc.sc-new.sc-fade,.sc.sc-new .sc-title .sc-corner.sc-zoom{animation:none}.sc .sc-pg{transition:none}.sc .sc-stage::before,.sc .sc-stage::after{animation:none}}
`;
  const st=document.createElement('style');st.textContent=css;document.head.append(st);

  const bg=`<canvas class="tg" aria-hidden="true"></canvas><div class="hz"></div>`;

  const esc=s=>s;
  const pageHTML=(p,i)=>{
    let h=`<section class="sc-pg${p.cover?' sc-cover':''}${p.end||p.title?' sc-end':''}${p.title?' sc-title':''}${p.items?' sc-list':''}" data-i="${i}" aria-hidden="true">`+(p.cover?'<p class="sc-mark">Director\'s Desk</p>':(p.title?'<p class="sc-mark sc-corner"><span>Director</span><span>Desk</span></p>':p.end?'<p class="sc-mark sc-corner"><span>'+(TRY?'Director':'Director\'s')+'</span><span>Desk</span></p>':'<p class="sc-mark sc-corner sc-tag">An EPIC show run by an EPIC/OS</p>')+'<p class="sc-kick">'+esc(p.k)+'</p>')+(p.t?`<h2>${p.t}</h2>`:'');
    if(p.title&&DEPTS)h+='<div class="sc-clap"><img src="clapper.webp" alt=""><svg class=\"sc-scr\" viewBox=\"0 0 400 240\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"236\" height=\"132\" rx=\"4\" fill=\"#0a1a33\" stroke=\"#ff3b5c\" stroke-width=\"3\"/><text x=\"24\" y=\"36\" fill=\"#ff3b5c\" font-size=\"14\" font-family=\"sans-serif\" font-weight=\"700\">PGM</text><rect x=\"40\" y=\"70\" width=\"70\" height=\"60\" rx=\"30\" fill=\"#1b3a6b\"/><rect x=\"130\" y=\"56\" width=\"90\" height=\"74\" rx=\"6\" fill=\"#163056\"/><rect x=\"262\" y=\"14\" width=\"124\" height=\"38\" rx=\"3\" fill=\"#10213d\" stroke=\"#3dff8a\" stroke-width=\"2\"/><rect x=\"262\" y=\"61\" width=\"124\" height=\"38\" rx=\"3\" fill=\"#10213d\"/><rect x=\"262\" y=\"108\" width=\"124\" height=\"38\" rx=\"3\" fill=\"#10213d\"/><g stroke-width=\"6\" stroke-linecap=\"round\"><line x1=\"40\" y1=\"222\" x2=\"40\" y2=\"166\" stroke=\"#ff3b5c\" opacity=\".35\"/><line x1=\"40\" y1=\"222\" x2=\"40\" y2=\"190\" stroke=\"#ff3b5c\"/><line x1=\"90\" y1=\"222\" x2=\"90\" y2=\"166\" stroke=\"#ffd24a\" opacity=\".35\"/><line x1=\"90\" y1=\"222\" x2=\"90\" y2=\"178\" stroke=\"#ffd24a\"/><line x1=\"140\" y1=\"222\" x2=\"140\" y2=\"166\" stroke=\"#5b8cff\" opacity=\".35\"/><line x1=\"140\" y1=\"222\" x2=\"140\" y2=\"200\" stroke=\"#5b8cff\"/><line x1=\"190\" y1=\"222\" x2=\"190\" y2=\"166\" stroke=\"#3dff8a\" opacity=\".35\"/><line x1=\"190\" y1=\"222\" x2=\"190\" y2=\"184\" stroke=\"#3dff8a\"/></g><rect x=\"262\" y=\"170\" width=\"124\" height=\"52\" rx=\"5\" fill=\"rgba(15,107,58,.5)\" stroke=\"#3dff8a\" stroke-width=\"2\"/><text x=\"324\" y=\"203\" fill=\"#eafff2\" font-size=\"18\" font-family=\"sans-serif\" font-weight=\"700\" text-anchor=\"middle\" letter-spacing=\"3\">GO</text></svg></div><div class="sc-ddl"><span class="k r">SOUND</span><span class="k y">LIGHT</span><span class="k b">CAMERA</span><span class="k g">ACTION</span></div>'; /* clean entrance: labels, not keys; tap anywhere or 3 s */
    if(p.s)h+=`<p class="sc-sub">${p.s}</p>`;
    if(p.items)h+='<ul>'+p.items.map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('')+'</ul>';
    if(p.end)h+='<p class="sc-credit">Design by Ovi Demetrian</p>';
    return h+'</section>';};

  const sc=document.createElement('div');sc.className='sc';sc.setAttribute('role','dialog');sc.setAttribute('aria-modal','true');sc.setAttribute('aria-label','Director\'s Desk: the story');
  sc.innerHTML=`${bg}<div class="sc-stage">${PAGES.map(pageHTML).join('')}
<div class="sc-dots">${PAGES.map(()=>'<b></b>').join('')}</div>
<div class="sc-keys"><button type="button" class="sc-key red" id="scBack">Back</button><button type="button" class="sc-key org" id="scMid"></button><button type="button" class="sc-key blu" id="scNext">Next</button></div></div>`;

  const mount=()=>{
    if(NEW){
      /* the black cover with the horizon holds until the app's own splash font is in; then the whole scene appears at once,
         complete (no empty keys, no letter changing shape), and only the title starts its flight */
      Promise.race([fontIn,new Promise(r=>setTimeout(r,2500))]).then(()=>{
        sc.classList.add('sc-new','sc-boot');document.body.append(sc);fit();show(0);hold=Infinity;raf=requestAnimationFrame(tick);
        sc.classList.add('sc-fade'); /* the scene fades up out of the black, the title already on its way */
        requestAnimationFrame(()=>requestAnimationFrame(()=>{sc.classList.remove('sc-boot');
          $m('.sc-title .sc-corner').classList.add('sc-zoom');hold=performance.now()+3000;setTimeout(unveil,1000);}));
        setTimeout(()=>{try{$m('#scNext').focus();}catch(_){}},60);});
      return;}
    document.body.append(sc);fit();show(0);raf=requestAnimationFrame(tick);setTimeout(()=>{try{$m('#scNext').focus();}catch(_){}},60);};
  const $m=s=>sc.querySelector(s);
  const stage=()=>sc.querySelector('.sc-stage');
  function fit(){const s=Math.min(innerWidth*.84/W,innerHeight*.93/H);stage().style.transform='scale('+s+')';stage().style.setProperty('--px',(1/s).toFixed(3)+'px'); /* one real screen pixel inside the scaled stage */
    HZ=Math.round(innerHeight/2);const hz=sc.querySelector('.hz');if(hz)hz.style.top=HZ+'px';
    DPR=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;}
  addEventListener('resize',fit);

  /* The story plays by itself and loops forever: page after page, back to the start. The keys only steer it.
     No skip anywhere: the way into the desk is at the end of the story. */
  let cur=0,playing=true,t0=0,raf=0,hold=0; /* hold: on the test link the first page waits for the title to arrive */
  const cv=sc.querySelector('.tg'),gx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let HZ=0,DPR=1;
  /* the grid: square tiles rolling in forever on the floor, mirrored on the ceiling, meeting at the horizon in the middle of the screen */
  function grid(ms){if(!gx)return;const W=innerWidth,H=innerHeight,cx=W/2,hz=HZ,deep=H-hz;gx.setTransform(DPR,0,0,DPR,0,0);gx.clearRect(0,0,W,H);if(deep<8)return;
    /* true perspective of square tiles: the camera sits one unit above the floor; tiles are 91 px wide at the bottom edge;
       the ceiling is the same floor mirrored above the horizon, like a reflection */
    const f=deep,sq=91/deep,ph=still?0:(ms/2600)%1;gx.lineWidth=1.2;
    const line=(x1,y1,x2,y2,a)=>{gx.strokeStyle='rgba(0,200,255,'+a.toFixed(3)+')';gx.beginPath();gx.moveTo(x1,y1);gx.lineTo(x2,y2);gx.stroke();
      gx.strokeStyle='rgba(0,200,255,'+(a*.55).toFixed(3)+')';gx.beginPath();gx.moveTo(x1,2*hz-y1);gx.lineTo(x2,2*hz-y2);gx.stroke();};
    for(let k=-160;k<=160;k++){const X=k*sq;line(cx,hz,cx+f*X/.5,hz+f/.5,.34);}
    for(let n=0;n<400;n++){const Z=1+(n-ph)*sq;if(Z<=.05)continue;const y=hz+f/Z;if(y>H+2)continue;if(y-hz<.7)break;line(0,y,W,y,Math.min(.5,(y-hz)/deep*1.2));}
    /* the horizon swallows the far lines: fade both halves into it */
    const d=Math.min(deep,110),dn=gx.createLinearGradient(0,hz,0,hz+d),up=gx.createLinearGradient(0,hz,0,hz-d);
    [dn,up].forEach(g=>{g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');});
    gx.fillStyle=dn;gx.fillRect(0,hz,W,d);gx.fillStyle=up;gx.fillRect(0,hz-d,W,d);}

  const N=PAGES.length,wrap=i=>(i%N+N)%N,DUR=i=>TRY&&PAGES[i].title?400:PAGES[i].items?9000:6000; /* test link: right after the title lands, it starts fading out */
  function tick(now){
    if(!t0||now<hold)t0=now;
    const p=Math.min(1,(now-t0)/DUR(cur)),bar=$m('#scBar');if(bar)bar.style.width=(playing?p*100:0).toFixed(1)+'%';
    if(playing&&p>=1)show(cur+1);
    grid(now);raf=requestAnimationFrame(tick);
  }
  function show(i){
    const was=PAGES[cur];cur=wrap(i);t0=0;
    if(TRY){const now=PAGES[cur],t=p=>p&&(p.title||p.end);stage().classList.toggle('sc-dis',!!(TRY2||t(was)||t(now)));stage().classList.toggle('sc-steady',TRY2);
      stage().classList.toggle('sc-slow',!!(was&&was.title&&!now.title));
      /* back to the title after a full cycle: it flies in again from the horizon */
      if(now.title&&was&&was!==now){const c=$m('.sc-title .sc-corner');if(c){c.classList.remove('sc-zoom');void c.offsetWidth;c.classList.add('sc-zoom');hold=performance.now()+3000;}}}
    sc.querySelectorAll('.sc-pg').forEach((el,j)=>{el.classList.toggle('on',j===cur);el.classList.toggle('sc-out',j<cur);el.setAttribute('aria-hidden',j===cur?'false':'true');});
    sc.querySelectorAll('.sc-dots b').forEach((d,j)=>d.classList.toggle('on',j===cur));
    const p=PAGES[cur],back=$m('#scBack'),mid=$m('#scMid'),next=$m('#scNext');
    back.textContent='Back';
    mid.style.fontSize=next.style.fontSize=p.end?'44px':''; /* the two longer last-page labels still fit on one line */
    if(p.end){mid.textContent='60s show';next.textContent='Open desk';}
    else{mid.innerHTML=playing?'<i class="sc-pz" aria-hidden="true"></i>Pause':'Play';next.textContent='Next';}
  }
  function close(then){
    try{sessionStorage.setItem('desk.showcase','1');}catch(_){}
    cancelAnimationFrame(raf);removeEventListener('resize',fit);removeEventListener('keydown',keys);sc.remove();
    const ic=document.getElementById('introCard'),open=ic&&!ic.hidden;
    if(then==='demo'){const b=open?document.getElementById('introPlay'):document.getElementById('demoBtn');if(b)b.click();}
    else if(open){const s=document.getElementById('introSkip');if(s)s.click();}
  }
  if(DEPTS){sc.classList.add('sc-clean');let gone=false;const go=()=>{if(!gone){gone=true;close('desk');}};sc.addEventListener('click',go);const arm=()=>sc.isConnected?setTimeout(go,3000):requestAnimationFrame(arm);arm();} /* 3 s from when the entrance is on screen */
  $m('#scBack').onclick=()=>show(cur-1);
  $m('#scNext').onclick=()=>PAGES[cur].end?close('desk'):show(cur+1);
  $m('#scMid').onclick=()=>{if(PAGES[cur].end)return close('demo');playing=!playing;t0=0;show(cur);};
  sc.querySelectorAll('.sc-key').forEach(k=>{k.addEventListener('pointerdown',()=>k.classList.add('sc-down'));['pointerup','pointercancel','pointerleave'].forEach(ev=>k.addEventListener(ev,()=>k.classList.remove('sc-down')));});
  function keys(e){if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1);}
  addEventListener('keydown',keys);
  let x0=null;sc.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))x0=e.clientX;});
  sc.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));});

  if(document.body)mount();else addEventListener('DOMContentLoaded',mount);
})();
