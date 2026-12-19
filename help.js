const sections = ['support','privacy','terms'];
const section = location.pathname.split('/').filter(Boolean).pop();
const query = new URLSearchParams(location.search);
const requested = query.get('lang') || location.hash.slice(1) || navigator.language;
const base = requested.split('-')[0].toLowerCase();
const selected = Object.hasOwn(languages,requested) ? requested :
  base==='pt' ? 'pt-BR' : Object.hasOwn(languages,base) ? base : 'en';

function element(tag,text){
  const item=document.createElement(tag);
  item.textContent=text;
  return item;
}
function link(text,url){
  const item=element('a',text);
  item.href=url;
  return item;
}
function mail(name){
  const email=name+'@whatastrike.com';
  const a=link(email,'mailto:'+email);
  a.dir='ltr';
  return a;
}
function helpLinks(id){
  const t=guide[id];
  const names=[t.support,languages[id].words[24],t.terms];
  const links=sections.map((name,i)=>{
    const a=link(names[i],'/'+name+'/?lang='+id);
    if(section===name) a.setAttribute('aria-current','page');
    return a;
  });
  document.querySelector('#links').replaceChildren(...links);
  return names[sections.indexOf(section)];
}

if(sections.includes(section)){
  const id=selected,t=guide[id],words=languages[id].words;
  const title=helpLinks(id);
  document.documentElement.lang=id;
  document.documentElement.dir=id==='ar'?'rtl':'ltr';
  document.title=title+' · '+words[0];
  const logo=document.querySelector('.logo');
  logo.href='/?lang='+id;
  logo.querySelector('span').textContent=words[0];
  const select=document.querySelector('select');
  for(const [code,info] of Object.entries(languages))select.add(new Option(info.name,code));
  select.value=id;
  document.querySelector('#code').textContent=id.slice(0,2).toUpperCase();
  select.onchange=()=>location.assign('?lang='+select.value);
  const main=document.querySelector('main');
  main.replaceChildren(element('h1',title));
  if(section==='support'){
    main.append(element('h2',t.intro));
    for(const [question,answer] of t.faq){
      const row=element('details','');
      row.append(element('summary',question),element('p',answer));
      main.append(row);
    }
    main.append(element('p',t.contact),mail('support'),element('h2',t.press),mail('press'));
  }else if(section==='privacy'){
    for(const paragraph of policy[id])main.append(element('p',paragraph));
  }else{
    main.append(element('h2',t.license),element('p',t.summary),
      link(t.license,'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'),
      element('h2','Pro'),element('p',t.pro));
  }
  if(section!=='privacy'){
    const actions=element('div','');
    actions.className='downloads';
    actions.append(link(t.manage,'https://apps.apple.com/account/subscriptions'),
      link(t.refund,'https://reportaproblem.apple.com/'));
    main.append(actions);
  }
}
