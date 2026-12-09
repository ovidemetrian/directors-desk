/* Director's Desk · SOUND ✦ VIDEO ✦ LIGHTS (test link ?new only)
   Three department keys, each in its own colour, and the same colour wherever that department shows up:
   its key, its panel, its tag. The scene keys become ACTION: one GO moves sound, video and lights together.
   Colours are Ovi's key set: SOUND dark blue, VIDEO cherry red, LIGHTS orange-to-yellow. */
(function(){
if(!true /* live since Dec 9 (was the ?new test link) */)return;
const $=s=>document.querySelector(s);
const DEPT=[
  {id:'audio',k:'SOUND',key:'linear-gradient(180deg,#1a3f9e,#0d2a78)',ink:'#6f97ff',panel:'#strips'},
  {id:'video',k:'VIDEO',key:'linear-gradient(180deg,#9a1530,#74091c)',ink:'#ff4d63',panel:'#video'},
  {id:'lights',k:'LIGHTS',key:'linear-gradient(180deg,#f4b322,#d97a06)',ink:'#f4b322',panel:'#lights'}
];
const css=`
.dbar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,.7fr);gap:10px;margin:0 0 12px}
.dk{position:relative;min-height:64px;border:0;border-radius:10px;color:#fff;font:700 24px var(--display);letter-spacing:.14em;cursor:pointer;
  box-shadow:0 5px 0 rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .06s,box-shadow .06s,filter .2s}
.dk:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.2)}
.dk small{display:block;font:500 11px var(--body);letter-spacing:.04em;opacity:.85;margin-top:2px}
.dk.all{background:linear-gradient(180deg,#2d3242,#1d2130);font-size:18px}
.dk.on{filter:brightness(1.18);box-shadow:0 5px 0 rgba(0,0,0,.55),0 0 22px 3px var(--glow),inset 0 1px 0 rgba(255,255,255,.3)}
.dk.lights{text-shadow:0 1px 2px rgba(80,30,0,.55)}
${DEPT.map(d=>`${d.panel}{border-top:3px solid ${d.ink}!important} ${d.panel} h2{color:${d.ink}}`).join('\n')}
#scenes .scenepanel{border-top:3px solid #fff!important}
#scenes .scenepanel h2 .act3{font-size:12px;letter-spacing:.06em;margin-left:8px;font-family:var(--body);font-weight:500}
#scenes .scenepanel h2 .act3 b{font-weight:700}
@media (max-width:620px){.dbar{grid-template-columns:repeat(3,1fr)}.dk.all{grid-column:1/-1;min-height:44px}.dk{font-size:20px}}`;
function build(){
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const crew=document.querySelector('#app > .crew')||document.querySelector('.crew');
  const bar=document.createElement('nav');bar.className='dbar';bar.setAttribute('aria-label','Departments');
  bar.innerHTML=DEPT.map(d=>`<button type="button" class="dk ${d.id==='lights'?'lights':''}" data-s="${d.id}" style="background:${d.key};--glow:${d.ink}">${d.k}</button>`).join('')
    +'<button type="button" class="dk all" data-s="all" style="--glow:#fff">ALL<small>whole desk</small></button>';
  if(crew&&crew.parentNode)crew.after(bar);else return;
  bar.addEventListener('click',e=>{const b=e.target.closest('.dk');if(!b)return;const a=window.deskAPI;if(a&&a.setScreen)a.setScreen(b.dataset.s,true);});
  const mark=()=>{const v=document.body.dataset.screen||'all';bar.querySelectorAll('.dk').forEach(b=>b.classList.toggle('on',b.dataset.s===v));};
  new MutationObserver(mark).observe(document.body,{attributes:true,attributeFilter:['data-screen']});mark();
  const sh=document.querySelector('#strips h2');if(sh&&/audio/i.test(sh.textContent))sh.textContent='Sound';
  /* Scenes → ACTION: one GO moves all three departments */
  const h=document.querySelector('#scenes .scenepanel h2');
  if(h)h.innerHTML='ACTION <span class="act3"><b style="color:#6f97ff">SOUND</b> ✦ <b style="color:#ff4d63">VIDEO</b> ✦ <b style="color:#f4b322">LIGHTS</b> · one GO</span>';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
