const byId = id => document.getElementById(id);
const film = byId('film'), picker = byId('language');
const nav = document.querySelector('nav');
const times = [0,1.5,6.766667,15.633334,17.066667,22.633334];
let player = 0;
for (const [id,info] of Object.entries(languages)) picker.add(new Option(info.name,id));

function play(i){
  film.currentTime=times[i];
  film.play().catch(()=>film.focus());
}
function menu(open){
  nav.classList.toggle('open',open);
  byId('menu').setAttribute('aria-expanded',String(open));
}
byId('menu').onclick=()=>menu(!nav.classList.contains('open'));
nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
byId('watch').onclick=()=>play(0);
byId('tactics').onclick=()=>play(2);
function buttons(id,items,choose){
  const box=byId(id);
  box.replaceChildren();
  items.forEach((name,i)=>{
    const b=document.createElement('button');
    if(id==='moments'){
      const time=document.createElement('time');
      time.dir='ltr';
      time.textContent='0:'+String(Math.floor(times[i])).padStart(2,'0');
      b.append(time);
    }
    b.append(name);
    b.onclick=()=>choose(i);
    box.append(b);
  });
}
function mark(id,i){
  [...byId(id).children].forEach((b,n)=>{
    b.classList.toggle('on',i===n);
    b.setAttribute('aria-pressed',String(i===n));
  });
}
film.ontimeupdate=()=>mark('moments',times.filter(t=>t<=film.currentTime+.001).length-1);
function render(id){
  const t=languages[id].words, tr=id==='tr';
  document.documentElement.lang=id;
  document.documentElement.dir=id==='ar'?'rtl':'ltr';
  picker.value=id;
  document.title=t[0]+' — '+t[6];
  byId('code').textContent=id.slice(0,2).toUpperCase();
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
  byId('first').textContent=tr?'SÜPER':'WHAT A';
  byId('last').textContent=tr?'VOLE!':'STRIKE!';
  byId('ticker').dir='ltr';
  byId('ticker').replaceChildren();
  const phrases=[t[12],t[30],'Dragon Rush',t[31],'Phoenix',t[28]];
  for(let n=0;n<4;n++) for(const label of phrases){
    const span=document.createElement('span');span.textContent=label;byId('ticker').append(span);
  }
  film.poster=id+'.jpg';
  film.src=byId('clip').href=id+'.mp4';
  film.setAttribute('aria-label',t[8]);
  byId('privacy').href='https://barisozcelik.dev/supervole/privacy/#'+id;
  byId('clubshot').src='club-'+id+'.jpg';
  byId('clubshot').alt=t[3];
  byId('reaction').textContent=t[30];
  buttons('moments',[t[1],t[28],t[3],'Dragon Rush','Phoenix',t[29]],play);
  mark('moments',0);
  function pick(i){
    player=i; mark('players',i);
    byId('bio').textContent=t[25+i];
  }
  buttons('players',['Yui','Nina','Aras'],pick);
  pick(player);
}
picker.onchange=()=>{
  const url=new URL(location.href);
  url.searchParams.set('lang',picker.value);
  history.replaceState(null,'',url);
  render(picker.value);
};
const wanted=new URLSearchParams(location.search).get('lang')||navigator.language;
const short=wanted.split('-')[0];
render(Object.hasOwn(languages,wanted)?wanted:short==='pt'?'pt-BR':Object.hasOwn(languages,short)?short:'en');
