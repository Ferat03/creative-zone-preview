const photos=[['fleet','LIKI',0,1],['team','DND',1,2],['web','',5,4],['sign','I&M Maler',4,3],['vanprint','MEKSHI',0,1],['print','',2,3]];
const paths=['M2 16V6h12v10H9m5-7h5l3 4v3h-2m-6 0h1M2 16h2m5 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m11 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0','M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z','M3 9h18v11H3zM12 9v11M2 6h20v4H2zM12 6C3 7 6-4 12 6c9 1 6-10 0 0','M12 2l8 12-8 8-8-8zM12 2v8m2 2a2 2 0 1 1-4 0 2 2 0 1 1 4 0M4 14h3m10 0h3','M3 3v18m18-18v18M3 5h18v12H3M7 13l4-4 3 3 2-2 2 3','M2 4h20v14H2zM8 21h8m-4-3v3M2 8h20M6 6h.1M9 6h.1'];
let lang='sq',s=0,f=0,t,labels,view,selected=new Set();
const icon=i=>'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>';
function fitTitle(){
 let head=$('slogan').querySelector('h1');
 head.style.fontSize='';
 let size=parseFloat(getComputedStyle(head).fontSize),w=Math.max($('first').offsetWidth,$('second').offsetWidth);
 let available=head.clientWidth*(innerWidth>755?.83:.99);
 if(w>available)head.style.fontSize=(size*available/w)+'px'
}
window.addEventListener('resize',fitTitle);
document.fonts.ready.then(fitTitle);
function switchSlide(i){
 s=i;let parts=words[lang][s+1].split('|');
 ['first','second','desc'].forEach((id,j)=>$(id).textContent=parts[j]);
 [...$('visual').children].forEach((n,j)=>{n.classList.toggle('current',j===i);n.alt=j===i?labels[i]:''});
 [...$('switches').children].forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.querySelector('span').textContent=[t.vehicle,t.clothing,t.print][j]});
 fitTitle();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('slogan').animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:330})
}
function gallery(){
 $('filters').innerHTML=[t.all,t.vehicle,t.clothing,t.print,t.digital].map((x,i)=>'<button data-f="'+i+'" aria-pressed="'+(i===f)+'">'+x+'</button>').join('');
 $('projects').innerHTML=photos.map(([img,brand,kind,cat],i)=>f&&cat!==f?'':'<button data-item="'+i+'"><span class="photo"><img loading="lazy" src="'+img+'.webp" alt=""><i><svg><use href="#plus"/></svg></i></span><span class="meta">'+labels[kind]+'<small>'+brand+'</small></span></button>').join('')
}
function draft(){
 let msg=t.greet+' '+[...selected].map(i=>labels[i]).join(', ')+($('notes').value.trim()?'\n'+$('notes').value.trim():'');
 $('preview').textContent=msg;$('send').href='https://wa.me/38349330042?text='+encodeURIComponent(msg.trim());$('email').href='mailto:info@printcreativezone.com?subject='+encodeURIComponent(t.quote)+'&body='+encodeURIComponent(msg.trim());
}
function refresh(){
 document.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',selected.has(+b.dataset.pick)));
 document.querySelectorAll('[data-count]').forEach(b=>{b.hidden=!selected.size;b.textContent=selected.size});draft()
}
function quote(i){if(i!==undefined)selected.add(i);refresh();$('brief').showModal();$('brief').scrollTop=0}
function menu(active){$('menu').setAttribute('aria-expanded',active);$('nav').classList.toggle('open',active)}
function render(){
 lang=$('lang').value;document.documentElement.lang=lang;let a=words[lang][0].split('|');t=Object.fromEntries(keys.map((k,i)=>[k,a[i]]));labels=words[lang][4].split('|');
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);$('notes').placeholder=t.placeholder;
 switchSlide(s);gallery();
 for(let id of ['choices','picks'])$(id).innerHTML=labels.map((x,i)=>'<button data-pick="'+i+'">'+(id==='choices'?icon(i):'')+x+'<i></i></button>').join('');
 let q=words[lang][5].split('|');$('qa').innerHTML=[0,2,4].map(i=>'<details name="q"><summary>'+q[i]+'</summary><p>'+q[i+1]+'</p></details>').join('');
 refresh()
}
$('lang').onchange=render;$('notes').oninput=draft;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b===$('menu'))return menu(!$('nav').classList.contains('open'));
 menu(false);
 if(e.target.tagName==='DIALOG'){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}
 if(!b)return;let d=b.dataset;
 if(b.matches('.close'))b.closest('dialog').close();
 if('quote'in d)quote();
 if('slide'in d)switchSlide(+d.slide);
 if('f'in d){f=+d.f;gallery();$('filters').children[f].focus({preventScroll:true})}
 if('pick'in d){let i=+d.pick;selected.has(i)?selected.delete(i):selected.add(i);refresh()}
 if(b.id==='heroQuote')quote(s);
 if('item'in d){view=photos[+d.item];$('piece').textContent=[view[1],labels[view[2]]].filter(Boolean).join(' · ');$('large').src=view[0]+'.webp';$('large').alt=$('piece').textContent;$('viewer').showModal()}
 if(b.id==='like'){$('viewer').close();quote(view[2])}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let startPos;
$('visual').ontouchstart=e=>startPos=e.touches[0].clientX;
$('visual').ontouchend=e=>{let dx=e.changedTouches[0].clientX-startPos;if(Math.abs(dx)>55)switchSlide((s+(dx>0?2:1))%3)};
render()
