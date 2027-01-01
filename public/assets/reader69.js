// Three switchable views of the same collection. No journal writes here.
(()=>{
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const motifs={back:'M18 4l-8 8 8 8M10 12h13',close:'M5 5l14 14M19 5L5 19',next:'M8 4l8 8-8 8',prev:'M16 4l-8 8 8 8',go:'M3 12h17m-6-6 6 6-6 6',up:'M5 18 18 5M6 5h12v12',find:'M17 17l5 5M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10',book:'M12 6c-3-2-6-3-10-2v15c5-1 8 0 10 2 2-2 5-3 10-2V4c-4-1-7 0-10 2v15',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',pin:'M12 22Q4 13 4 9a8 8 0 1 1 16 0q0 4-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',menu:'M2 5h20M2 12h20M2 19h20',list:'M3 5h2m3 0h13M3 12h2m3 0h13M3 19h2m3 0h13',favs:'M5 3h14v18l-7-5-7 5z',star:'M12 0q.8 11.2 12 12Q12.8 12.8 12 24 11.2 12.8 0 12 11.2 11.2 12 0',grid:'M2 3h8v18H2zm12 0h8v8h-8zm0 12h8v6h-8z',film:'M2 3h20v12H2zm0 16h5m2 0h6m2 0h5'};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+motifs[k]+'"/></svg>';
const cap=n=>('0'+n).slice(n>99?1:-2);
const names={
 'VI.8.5':['House of the Tragic Poet','Дом трагического поэта'],
 'VIII.1.1':['Basilica','Базилика'],
 'VII.7.31':['Measuring Table','Мерный стол'],
 'IX.2.26':['Regio IX','Район IX'],
 'VIII.7.20':['Theater passage','Проход к театрам'],
 'IX.8.2':['Via di Nola','Ноланская улица'],
 'I.3.24':['House of Capella','Дом Капеллы'],
 'IX.13.5':['House of the Origins of Rome','Дом истоков Рима']
};
const spots={'EDCS-11400969':'VI.8.5','EDCS-11400877':'VII.7.31'};
let free;
window.journal69=function(opts){
 free?.();const el=document.createElement('section');el.id='volume69';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
 const ru=opts.language==='ru',t=(a,b)=>ru?b:a;el.lang=opts.language;el.setAttribute('aria-label',t('Journal','Журнал'));
 document.body.append(el);
 let view=opts.model||'D',rows=[],chosen,all=[],q='',observer,open=false,showList=false,top=0;
 const button=(cmd,label,inside,cls='')=>'<button data-j="'+cmd+'" title="'+esc(label)+'" aria-label="'+esc(label)+'" class="'+cls+'">'+inside+'</button>';
 const get=k=>el.querySelector(k);
 const loc=r=>names[r.address]?.[ru?1:0]||r.address||t('From the archive','Из архива');
 const short=r=>r.ru.replace(/\s+/g,' ').slice(0,142);
 const id=r=>{const m=(r.pub||'').match(/^CIL 0?(\d+), 0*([\da-zA-Z*,.]+)/);return m?'CIL '+({4:'IV',10:'X'}[m[1]]||m[1])+' '+m[2]:r.id.replace('EDCS-','EDCS ')};
 const place=r=>r.address&&loc(r)!==r.address?loc(r)+'   ·   '+r.address:loc(r);
 const favouriteKey='p79.bookmarks';let favorites;try{favorites=new Set(JSON.parse(localStorage.getItem(favouriteKey)||'[]'))}catch{favorites=new Set()}
 let filtered=false;
 function prep(){
  all=opts.rows.map((r,i)=>({...r,base:r,ru:t(r.en||r.ru,r.ru),address:spots[r.id]||r.a||'',serial:i+1}));chosen=all[0];matches()
 }
 function matches(){
  let f=q.trim().toLowerCase();rows=all.filter(r=>(!filtered||favorites.has(r.id))&&(!f||[r.ru,r.base.ru,r.en,loc(r),r.address,id(r),r.s,r.alt65,r.id].some(z=>z?.toLowerCase().includes(f))));
  if(!rows.includes(chosen))chosen=rows[0]
 }
 const remember=()=>{top=get('.jRows')?.scrollTop||0};
 const focusRow=r=>{remember();chosen=r;showList=false;open=false;render();get('.jCurrent')?.scrollIntoView({block:'nearest'})};
 function select(step){if(!rows.length)return;let n=rows.indexOf(chosen);focusRow(rows[(n+rows.length+step)%rows.length])}
 function render(){
  observer?.();observer=null;
  const r=chosen,mode=view;
  const title=t('Journal','Журнал'),saved=t('Saved','Избранное'),find=t('Search entries','Поиск по записям');
  const latin=r&&(r.alt65||r.s||'').replace(/\s*\/{1,2}\s*/g,'\n');
  const fav=r&&favorites.has(r.id);
  const empty=all.length?filtered?t('No saved entries yet','В избранном пока пусто'):t('No matches','Совпадений нет'):t('No entries yet','Записей пока нет');
  const menu=t('All entries','Все записи'),close=t('Close','Закрыть'),label=t('Journal','Журнал');
  el.className='jStyle'+mode+(open?' jInfo':'')+(showList?' jSee':'')+(r?'':' jBlank')+(opts.demo?' jDemo':'');
  const back=button('exit',opts.demo?t('Next design','Другой вариант'):t('Back to Pompeii','В город'),icon(opts.demo?'go':'close'),'jExit');
  const opt=button('tools',t('Journal options and transfer','Настройки и перенос журнала'),'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h.1M12 12h.1M20 12h.1" stroke-width="3.7" stroke-linecap="round"/></svg>','jTools');
  const list='<section class="jSide"><div class="jHead"><h1>'+title+'</h1><div>'+opt+button('all',close,icon('close'),'jHide')+'</div></div><div class="jFilters"><label>'+icon('find')+'<input type="search" autocomplete="off" placeholder="'+find+'" aria-label="'+find+'" value="'+esc(q)+'"></label>'+button('favs',saved,icon('favs'),filtered?'jOn':'')+'</div><div class="jRows"></div></section>';
  const tag=r?'<span class="jKicker">'+esc(id(r))+'</span>':'';
  const sticker=r?button('pin',fav?t('Remove bookmark','Убрать закладку'):t('Add bookmark','Добавить закладку'),icon('favs'),fav?'jOn jMark':'jMark'):'';
  const num=r?cap(rows.indexOf(r)+1):'00',dots='<span>'+num+' <i>/</i> '+cap(rows.length)+'</span>';
  const prev=button('prev',t('Previous','Назад'),icon('prev')),next=button('next',t('Next','Дальше'),icon('next'));
  const bar=r?'<div class="jStep">'+prev+dots+next+'</div>':'';
  const detail=button('info',t('Read the original','Подробнее'),t('Details','Подробнее'),'jMore');
  const visit=button('go',t('Show in the city','В город'),t('Visit','Перейти')+' '+icon('go'),'jVisit');
  const where=r?'<div class="jAddress">'+esc(loc(r))+'</div>':'';
  const text=r?'<div class="jQuote" tabindex="0" data-size="'+(r.ru.length>126?'long':r.ru.length>55?'med':'short')+'">'+esc(r.ru)+'</div>':'';
  const none='<div class="jEmpty"><h2>'+empty+'</h2>'+(all.length?button('clear',menu,menu):'<p>'+t('Read a wall in Pompeii to keep its words here.','Прочтите надпись на улице, и она появится здесь.')+'</p>'+button('begin',t('At the mosaic','К мозаике'),t('Visit the mosaic','К мозаике')+' '+icon('go')))+ '</div>';
  const show=button('all',menu,icon('list')+menu,'jIndex');
  const nib='<svg viewBox="0 0 82 36" class="jNib" aria-hidden="true"><path d="M3 30Q22 21 55 12M10 28Q23 15 39 13Q37 15 32 19Q42 12 56 8L53 11L77 5Q61 19 48 18L54 14Q32 24 21 23M5 33Q19 30 32 30"/></svg>';
  let main='';
  if(mode==='E'){
   main='<section class="jMain">'+show+(r?'<div class="jPlace">'+where+sticker+'</div>'+text+'<div class="jLinks">'+detail+visit+'</div>':none)+bar+'</section>';
  }
  el.innerHTML='<div class="jBoard" data-fit>'+back+main+list+'<div class="jOverlay" hidden></div></div>';
  let chunk=0,last=0,curr=rows.indexOf(r);const rowEl=get('.jRows');
  const loadList=(limit)=>{
   const fragment=document.createDocumentFragment();
   for(;last<Math.min(rows.length,limit);last++){
    const x=rows[last],b=document.createElement('button');
    b.className='jLine'+(x===r?' jCurrent':'');b.dataset.record=x.id;
    b.setAttribute('aria-current',String(x===r));
    b.innerHTML='<small>'+cap(x.serial)+'</small><span><b>'+esc(short(x))+'</b><i>'+esc(loc(x))+'</i></span>'+(favorites.has(x.id)?icon('favs'):icon('next'));
    b.onclick=()=>focusRow(x);fragment.append(b)
   }
   rowEl.append(fragment)
  };
  loadList(Math.max(36,curr+10));rowEl.scrollTop=top;
  rowEl.onscroll=()=>{if(rowEl.scrollTop+rowEl.clientHeight>rowEl.scrollHeight-640&&last<rows.length)loadList(last+38)};
  if(!rows.length)rowEl.textContent=empty;

  get('input').oninput=e=>{q=e.target.value;top=0;matches();render();get('input').focus({preventScroll:true})};
  function overlay(content){
   open=true;const div=get('.jOverlay');div.hidden=false;
   div.innerHTML='<article><div>'+tag+button('dismiss',t('Close','Закрыть'),icon('close'))+'</div>'+content+'</article>';
   div.querySelector('[data-j=dismiss]').focus({preventScroll:true})
  }
  el.onclick=e=>{
   const k=e.target.closest('button')?.dataset.j;
   if(e.target===get('.jOverlay')||k==='dismiss'){open=false;get('.jOverlay').hidden=true;return}
   if(!k)return;remember();
 
   if(k==='exit')opts.onClose()
   if(k==='lang')opts.switchLanguage();
   if(k==='pin'&&r){if(fav)favorites.delete(r.id);else favorites.add(r.id);
    if(!opts.demo)try{localStorage.setItem(favouriteKey,JSON.stringify([...favorites]))}catch{}
    matches();render()}
   if(k==='favs'||k==='clear'){filtered=k==='clear'?false:!filtered;q='';top=0;matches();render()}
   if(k==='next'||k==='prev')select(k==='next'?1:-1);
   if(k==='go'&&r)opts.go(r);
   if(k==='begin')opts.go({id:'EDCS-11400969'});
   if(k==='all'){showList=!showList;render();if(showList)get('input').focus({preventScroll:true})}if(k.startsWith('jump-'))focusRow(rows[+k.slice(5)])
   if(k==='info'&&r)overlay('<h3>'+esc(place(r))+'</h3>'+(latin&&latin!=='?'?'<blockquote>'+esc(latin)+'</blockquote>':'')+'<p>'+esc((ru?r.ruNote:r.enNote)||'')+'</p><p>'+esc((ru?r.note:r.enLocation)||'')+'</p><small>'+esc(r.pub||r.id)+'</small>'+(r.source65!==r.source70&&r.source65?.startsWith('https://')?'<a target="_blank" rel="noopener noreferrer" href="'+esc(r.source65)+'">'+t('Source','Источник')+' ↗</a>':''));
   if(k==='info'&&r?.source70)window.pompeiiTracing70?.(el.querySelector('.jOverlay article'),r);
   if(k==='tools'){
    overlay('<h3>'+title+'</h3><div class="jOpt">'+button('lang',t('Русский','English'),t('Русский','English'))+'</div>'+(opts.demo?'':'<div id="journalTransfer"></div><div class="jOpt">'+button('trail',t('Three Walls','Три стены'),t('Three Walls','Три стены'))+button('rufus',t('Rufinus','Руфин'),t('Rufinus','Руфин'))+'</div>'));
    if(!opts.demo)opts.transfer(get('#journalTransfer'))
   }
   if(k==='trail'||k==='rufus')opts.quest(k)
  }
 }
 function keys(e){
  if(e.key==='Escape'){if(open){get('[data-j=dismiss]')?.click()}else if(showList){showList=false;render()}else opts.onClose()}
  else if(e.target instanceof HTMLInputElement){e.stopImmediatePropagation();return}
  else if(e.code==='KeyJ')opts.onClose();
  else if(!open&&['ArrowLeft','ArrowRight'].includes(e.key)){select(e.key==='ArrowLeft'?-1:1)}
  else if(e.key==='Tab'||e.key==='Enter'||e.key===' '){e.stopImmediatePropagation();return}
  else {e.stopImmediatePropagation();return}
  e.stopImmediatePropagation();e.preventDefault()
 }
 window.addEventListener('keydown',keys,true);
 free=()=>{window.removeEventListener('keydown',keys,true);observer?.();el.remove();free=null};
 prep();render();return free
}
})();
