import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {Flip} from 'gsap/Flip';import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger,Flip);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wideMq=matchMedia('(min-width:1000px) and (pointer:fine)').matches;

/* header + menu */
const top=$('.top'),burger=$('.burger');let last=0,lenis;
const head=()=>{const y=scrollY;top.classList.toggle('solid',y>innerHeight*.55);top.classList.toggle('hide',y>last&&y>innerHeight*.6);if(Math.abs(y-last)>4)last=y};
addEventListener('scroll',head,{passive:true});head();
const menu=o=>{top.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';o?lenis?.stop():lenis?.start()};
burger.onclick=()=>menu(!top.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false));

if(!calm&&wideMq){lenis=new Lenis({anchors:true,lerp:.12});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}

/* hero word: rolled out like steel, narrow and tall to wide and flat */
const words=$$('.roll b'),vid=$('.hero video');let paused=calm,cycle;
if(words.length){
  const enter=w=>gsap.fromTo(w,{'--w':62,scaleY:1.5,yPercent:60,opacity:0},{'--w':116,scaleY:1,yPercent:0,opacity:1,duration:1.25,ease:'expo.out'});
  let i=0;const next=()=>{const a=words[i];i=(i+1)%words.length;const b=words[i];
    gsap.to(a,{'--w':125,scaleY:0,opacity:0,duration:.45,ease:'power3.in',onComplete(){a.classList.remove('on');gsap.set(a,{clearProps:'all'});b.classList.add('on');enter(b)}})};
  const run=()=>{cycle=setInterval(()=>{if(!document.hidden)next()},3800)};
  const wait=document.documentElement.classList.contains('intro')?1.5:0;if(!calm){gsap.set(words[0],{opacity:0});gsap.delayedCall(wait,()=>{enter(words[0]);run()});gsap.from('.lead,.hero .btns>*',{y:40,opacity:0,duration:1,ease:'expo.out',stagger:.09,delay:wait+.25})}
  const pb=$('.pause'),set=p=>{paused=p;clearInterval(cycle);p?vid.pause():(vid.play().catch(()=>{}),run());pb.textContent=p?'Play video':'Pause video';pb.setAttribute('aria-pressed',p)};
  pb.onclick=()=>set(!paused);if(calm)set(true);
  new IntersectionObserver(([e])=>{if(!paused)e.isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(vid);
}

if(!calm){
  $$('[data-roll]').forEach(h=>gsap.from(h,{'--w':64,y:50,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
  $$('[data-words]').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');gsap.fromTo(p.children,{'--o':.16},{'--o':1,stagger:.1,ease:'none',scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 50%',scrub:.4}})});
  // pictures are cut open along the logo's slash
  $$('[data-open]').forEach(f=>{gsap.fromTo(f,{clipPath:'polygon(0% 78%,100% 22%,100% 22%,0% 78%)'},{clipPath:'polygon(0% 0%,100% -56%,100% 100%,0% 156%)',duration:1.5,ease:'expo.inOut',scrollTrigger:{trigger:f,start:'top 78%'},onComplete(){f.style.clipPath=''}})});
  const par=(t,a,b)=>t&&gsap.fromTo(t,{yPercent:a},{yPercent:b,ease:'none',scrollTrigger:{trigger:t.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
  par($('.aerial img'),-12,0);$$('.photo>img').forEach(i=>par(i,-6,6));$$('.phero>img').forEach(i=>gsap.to(i,{yPercent:6,ease:'none',scrollTrigger:{trigger:i.parentElement,start:'top top',end:'bottom top',scrub:true}}));
  ScrollTrigger.batch('[data-up]',{start:'top 90%',once:true,onEnter:b=>gsap.from(b,{y:60,opacity:0,duration:1.1,ease:'expo.out',stagger:.08})});
  gsap.from('.giant path',{yPercent:110,duration:1.2,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:'.giant',start:'top 96%'}});
  const rail=$('.rail');
  if(rail&&wideMq){$('.cats').classList.add('pinned');const d=()=>rail.scrollWidth-innerWidth;
    gsap.to(rail,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'.cats',pin:'.pin',start:'top top',end:()=>'+='+d(),scrub:.5,invalidateOnRefresh:true}});
    rail.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;rail.parentElement.scrollLeft=0;const st=ScrollTrigger.getAll().find(s=>s.pin===$('.pin'));const c=e.target.closest('.cat');scrollTo(0,st.start+Math.min(c.offsetLeft-40,d()))});
  }
}
const ops=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('in',e.isIntersecting);const s=e.target;if(s.pauseAnimations)e.isIntersecting&&!calm?s.unpauseAnimations():s.pauseAnimations()}));$$('.op').forEach(o=>ops.observe(o));

/* values: the logo extruded into a real beam */
const val=$('.values');
if(val&&!calm){let gl;try{gl=document.createElement('canvas').getContext('webgl2')}catch{}
  if(gl){val.classList.add('live');const lis=$$('li',val),tk=$$('.ticks i',val);let beam,cur=0;
    const upd=p=>{const f=p*6,n=Math.min(5,Math.floor(f));if(n!==cur){cur=n;lis.forEach((l,i)=>{l.classList.toggle('on',i===n);l.classList.toggle('past',i<n)})}tk.forEach((t,i)=>t.style.setProperty('--p',Math.max(0,Math.min(1,f-i))));beam?.set(p)};
    const st=ScrollTrigger.create({trigger:val,start:'top top',end:'bottom bottom',onUpdate:s=>upd(s.progress)});
    new IntersectionObserver(async(es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();try{const m=await import('./beam.js');beam=m.default($('canvas',val),$$('.flat path',val).map(p=>p.getAttribute('d')));beam.set(st.progress,true);new IntersectionObserver(([e])=>beam.run(e.isIntersecting)).observe(val)}catch(e){console.error(e);val.classList.remove('live');ScrollTrigger.refresh()}},{rootMargin:'1200px'}).observe(val);
  }}
ScrollTrigger.sort();

/* services */
const pans=$$('.pan');const openPan=p=>pans.forEach(q=>{q.classList.toggle('on',q===p);$('button',q).setAttribute('aria-expanded',q===p)});
pans.forEach(p=>{p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')openPan(p)});p.addEventListener('click',()=>openPan(p));p.addEventListener('focusin',()=>openPan(p))});

/* dialogs */
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
const note=(t,m,href,label)=>{$('#note-t').textContent=t;$('#note-m').textContent=m;const a=$('#note-a');a.textContent='';if(href){const l=document.createElement('a');l.href=href;l.textContent=label;a.append(l)}$('#note').showModal()};

/* products */
const grid=$('.pgrid');
if(grid){const items=$$('.prod',grid),q=$('#q'),chips=$$('.chips button');let cat='';
  const apply=()=>{const s=q.value.trim().toLowerCase(),state=calm?null:Flip.getState(items);let n=0;
    items.forEach(i=>{const ok=(!cat||i.dataset.cat===cat)&&(i.dataset.name+' '+i.dataset.cat).toLowerCase().includes(s);i.hidden=!ok;n+=ok});
    chips.forEach(c=>c.setAttribute('aria-pressed',c.dataset.f===cat));$('#none').hidden=n>0;$('#count').textContent=n+(n===1?' product':' products');
    if(state)Flip.from(state,{duration:.6,ease:'expo.out',onEnter:e=>gsap.fromTo(e,{opacity:0,y:30},{opacity:1,y:0,duration:.5}),onComplete:()=>{gsap.set(items,{clearProps:'transform,opacity'});ScrollTrigger.refresh()}})};
  chips.forEach(c=>c.onclick=()=>{cat=c.dataset.f;apply()});q.oninput=apply;$('#clear').onclick=()=>{cat='';q.value='';apply()};
  const want=new URLSearchParams(location.search).get('cat');if(want&&chips.some(c=>c.dataset.f===want)){cat=want;apply();setTimeout(()=>{const y=$('.ph').getBoundingClientRect().top+scrollY-110;lenis?lenis.scrollTo(y):scrollTo(0,y)},150)}
  items.forEach(i=>i.onclick=()=>{const d=$('#pd');$('img',d).src=$('img',i).src;$('img',d).alt=i.dataset.name;$('#pd-t').textContent=i.dataset.name;$('#pd-c').textContent=i.dataset.cat;$('a',d).href='contact.html?product='+encodeURIComponent(i.dataset.name);d.showModal()});
  const film=$('.film'),fv=$('video',film);$('#play').onclick=()=>{film.classList.add('playing');fv.controls=true;fv.play().catch(()=>{})};const stop=()=>{film.classList.remove('playing');fv.pause()};fv.onended=stop;addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
  new IntersectionObserver(([e])=>{if(!e.isIntersecting&&film.classList.contains('playing'))stop()}).observe(film);
}

/* forms: post to the same PHP endpoints the previous site used; if the host has none, offer email instead */
const MAIL='info@zeennisteel.com',api={contact:'controllers/submitContactMessage.php',subscribe:'controllers/submitSubscribtion.php',apply:'controllers/submitFreeJobApplication.php'};
const subj={contact:'Website message',subscribe:'Newsletter subscription',apply:'Job application'};
const wanted=new URLSearchParams(location.search).get('product');if(wanted&&$('#message')){$('#message').value=`I would like to ask about: ${wanted.slice(0,80)}\n`;$('#reason').value='Quote'}
const anon=$('#anonymous');anon?.addEventListener('change',()=>['name','email','phone'].forEach(k=>{const i=$('#'+k);i.readOnly=anon.checked;i.required=!anon.checked;if(anon.checked)i.value=''}));
const cap=$$('.captcha');if(cap.length&&/(^|\.)zeennisteel\.com$/.test(location.hostname)){cap.forEach(c=>{const d=document.createElement('div');d.className='g-recaptcha';d.dataset.sitekey='6LfGyzwnAAAAAPMnEBwsu3dtrrzdA9EOveCVthBT';c.append(d)});const s=document.createElement('script');s.src='https://www.google.com/recaptcha/api.js';s.async=true;document.head.append(s)}
$$('form[data-form]').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const k=f.dataset.form,fd=new FormData(f),b=$('button[type=submit]',f);b.disabled=true;
  const offline=()=>{const body=[...fd].filter(([n,v])=>typeof v==='string'&&v&&n!=='honeypot'&&!n.startsWith('g-')).map(([n,v])=>`${n}: ${v}`).join('\n');
    note('Not sent yet','The online form is not available right now. You can send the same details by email'+(k==='apply'?', with your resume attached.':'.'),`mailto:${MAIL}?subject=${encodeURIComponent(subj[k])}&body=${encodeURIComponent(body)}`,'Write to '+MAIL)};
  try{const r=await fetch(api[k],{method:'POST',body:fd}),t=await r.text();
    if([404,405,501].includes(r.status)||/^\s*<(!doctype|html)/i.test(t))offline();
    else{let j;try{j=JSON.parse(t)}catch{}const ok=j&&'success'in j?j.success:r.ok;
      if(ok){note('Success',j?.message||'Your message has been submitted successfully.');f.reset();anon?.dispatchEvent(new Event('change'))}else note('Failed',j?.message||t||'Something went wrong.');window.grecaptcha?.reset?.()}
  }catch{offline()}b.disabled=false}));
addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
