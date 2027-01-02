import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {Flip} from 'gsap/Flip';import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger,Flip);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wideMq=matchMedia('(min-width:1000px) and (pointer:fine)').matches;

/* header + menu */
const top=$('.top'),burger=$('.burger');let last=0,lenis;
let full=1;new ResizeObserver(()=>full=Math.max(1,document.documentElement.scrollHeight-innerHeight)).observe(document.body);
const head=()=>{const y=scrollY;top.style.setProperty('--pg',Math.min(1,y/full));top.classList.toggle('solid',y>70);top.classList.toggle('hide',y>last&&y>70);if(Math.abs(y-last)>4)last=y};
addEventListener('scroll',head,{passive:true});head();
const menu=o=>{top.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';o?lenis?.stop():lenis?.start()};
burger.onclick=()=>menu(!top.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false));

if(!calm&&wideMq){lenis=new Lenis({anchors:true,lerp:.12});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}

/* hero word: rolled out like steel, narrow and tall to wide and flat */
const words=$$('.roll b'),vid=$('.hero video');let paused=calm,cycle;
// the word changes on the film's own cuts
const CUTS=[0,3.9,8.9,12.15,16.53,20.86],END=24.54,cutAt=t=>Math.max(0,CUTS.filter(c=>t>=c).length-1),len=k=>(CUTS[k+1]??END)-CUTS[k];
if(words.length){
  const enter=w=>gsap.fromTo(w,{'--w':62,scaleY:1.5,yPercent:60,opacity:0},{'--w':116,scaleY:1,yPercent:0,opacity:1,duration:1.25,ease:'expo.out'});
  const bs=$$('.beat i'),beat=k=>bs.forEach((x,j)=>{x.className=j<k?'done':'';if(j===k){void x.offsetWidth;x.className='on';const q=cutAt(vid.currentTime);x.style.setProperty('--t',(vid.paused?3.8:len(q))+'s');x.style.setProperty('--d',-(vid.paused?0:vid.currentTime-CUTS[q])+'s')}});
  let i=0,busy=0,idle=0,seen=true;const go=k=>{busy=1;idle=0;const a=words[i];i=k;const b=words[i];beat(i);
    gsap.to(a,{'--w':125,scaleY:0,opacity:0,duration:.45,ease:'power3.in',onComplete(){a.classList.remove('on');gsap.set(a,{clearProps:'all'});b.classList.add('on');enter(b);busy=0}})};
  // a plain timer takes over if the film cannot play
  const run=()=>{clearInterval(cycle);cycle=setInterval(()=>{if(document.hidden||!seen||busy)return;if(!vid.paused&&vid.readyState>2){const k=cutAt(vid.currentTime)%words.length;idle=0;if(k!==i)go(k)}else if((idle+=.1)>=3.8)go((i+1)%words.length)},100)};
  const wait=document.documentElement.classList.contains('intro')?1.5:0;if(!calm){gsap.set(words[0],{opacity:0});gsap.delayedCall(wait,()=>{enter(words[0]);beat(0);run()});gsap.from('.lead,.hero .btns>*',{y:40,opacity:0,duration:1,ease:'expo.out',stagger:.09,delay:wait+.25});gsap.from(vid,{scale:1.2,duration:2.8,ease:'expo.out',delay:wait*.8})}
  const pb=$('.pause'),set=p=>{paused=p;clearInterval(cycle);bs.forEach(x=>x.className='');p?vid.pause():(vid.play().catch(()=>{}),run());pb.textContent=p?'Play video':'Pause video';pb.setAttribute('aria-pressed',p)};
  pb.onclick=()=>set(!paused);if(calm)set(true);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!paused)e.isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(vid);
}

if(!calm){
  $$('[data-roll]').forEach(h=>gsap.from(h,{'--w':64,yPercent:45,clipPath:'inset(-10% -10% 100% -10%)',duration:1.4,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:h,start:'top 90%'}}));
  $$('[data-words]').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');gsap.fromTo(p.children,{'--o':.16},{'--o':1,stagger:.1,ease:'none',scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 50%',scrub:.4}})});
  // pictures are cut open along the logo's slash
  $$('[data-open]').forEach(f=>{gsap.fromTo(f,{clipPath:'polygon(0% 78%,100% 22%,100% 22%,0% 78%)'},{clipPath:'polygon(0% 0%,100% -56%,100% 100%,0% 156%)',duration:1.5,ease:'expo.inOut',scrollTrigger:{trigger:f,start:'top 78%'},onComplete(){f.style.clipPath=''}})});
  const par=(t,a,b)=>t&&gsap.fromTo(t,{yPercent:a},{yPercent:b,ease:'none',scrollTrigger:{trigger:t.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
  par($('.aerial img'),-12,0);$$('.photo>img').forEach(i=>par(i,-6,6));$$('.phero>img').forEach(i=>gsap.to(i,{yPercent:6,ease:'none',scrollTrigger:{trigger:i.parentElement,start:'top top',end:'bottom top',scrub:true}}));
  // leaving a hero shears its lower edge along the slash
  const hr=$('.shear');if(hr)gsap.fromTo(hr,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:hr.parentElement,start:'top top',end:'bottom top',scrub:true}});
  $$('.phero>img').forEach(i=>gsap.from(i,{scale:1.14,duration:1.9,ease:'expo.out'}));
  // figures roll up like a counter
  $$('[data-n]').forEach(d=>{const t=d.textContent;d.setAttribute('aria-label',t);d.innerHTML=[...t].map(c=>`<span class="dig" aria-hidden="true">${Array.from({length:+c+11},(_,k)=>`<span>${k%10}</span>`).join('')}</span>`).join('');
    [...d.children].forEach((g,k)=>gsap.fromTo(g.children,{yPercent:0},{yPercent:-100*(g.children.length-1),duration:1.8+k*.35,ease:'expo.inOut',scrollTrigger:{trigger:d,start:'top 92%'}}))});
  // the film seen through the logo; scrolling flies through the emblem's middle bar
  const reel=$('.reel');if(reel){reel.classList.add('moving');const cv=$('.win'),g=cv.getContext('2d'),ps=$$('.giant path').map(p=>new Path2D(p.getAttribute('d')));let W,H,D,z=0;
    const draw=()=>{const u=gsap.utils.clamp(0,1,(z-.12)/.66);cv.style.visibility=u>=1?'hidden':'';if(u>=1)return;
      const s0=W*(W<760?.9:.84)/1616,s1=(H*1.1+W*.5)/40,e=u*u*(3-2*u),s=s0*Math.pow(s1/s0,e),k=Math.pow(1-e,1.6);
      // the middle bar (180,180) travels from its place in the logo to the centre of the screen
      const x=W/2+(180-808)*s0*k,y=H/2;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#F3F4F4';g.fillRect(0,0,cv.width,cv.height);
      g.globalCompositeOperation='destination-out';g.setTransform(D*s,0,0,D*s,D*(x-180*s),D*(y-180*s));ps.forEach(p=>g.fill(p))};
    const fit=()=>{W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio,1.5);cv.width=W*D;cv.height=H*D;draw()};new ResizeObserver(fit).observe(cv);fit();
    const o={z:0};gsap.timeline({scrollTrigger:{trigger:reel,start:'top top',end:'bottom bottom',scrub:.5}})
      .to(o,{z:1,duration:1,ease:'none',onUpdate(){z=o.z;draw();reel.style.setProperty('--dim',gsap.utils.clamp(0,1,(z-.6)/.2))}}).fromTo('.reel-t',{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:.16,ease:'power2.out',immediateRender:true},.76)}
  $$('.wall-g>div').forEach((d,k)=>gsap.fromTo(d,{y:()=>(k%2?-1:1)*innerHeight*.2},{y:()=>(k%2?1:-1)*innerHeight*.2,ease:'none',scrollTrigger:{trigger:'.wall',start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}}));
  const rows=$('.rows');if(rows){rows.classList.add('lit');$$('article',rows).forEach(a=>{a.prepend(document.createElement('i'));gsap.fromTo(a,{'--l':0},{'--l':1,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:a,start:'top 92%'}});ScrollTrigger.create({trigger:a,start:'top 58%',end:'bottom 58%',toggleClass:'now'})})}
  $$('.deck article').forEach((a,i,all)=>{gsap.from($('h3',a),{xPercent:5,ease:'none',scrollTrigger:{trigger:a,start:'top bottom',end:'top top',scrub:true}});if(all[i+1])gsap.to($('.wrap',a),{yPercent:-14,opacity:.25,ease:'none',scrollTrigger:{trigger:all[i+1],start:'top bottom',end:'top top',scrub:true}})});
  ScrollTrigger.batch('.prod',{start:'top 94%',once:true,onEnter:b=>gsap.from(b.map(x=>$('.im',x)),{clipPath:'polygon(0% 100%,100% 100%,100% 100%,0% 100%)',duration:1.1,ease:'expo.out',stagger:.07,clearProps:'clipPath'})});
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

/* company film */
// background loops run only while they can be seen
if(!calm)$$('.reel [data-loop],.phero [data-loop]').forEach(v=>{const at=+v.dataset.at||0;v.addEventListener('loadedmetadata',()=>{v.currentTime=at},{once:true});v.addEventListener('playing',()=>{const ok=()=>v.currentTime>=at-.1&&!v.seeking?v.classList.add('rolling'):requestAnimationFrame(ok);ok()},{once:true});new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:v.closest('.reel')?'0px 0px -12% 0px':'0px'}).observe(v)});
const th=$('#theatre');if(th){const v=$('video',th);$('#watch').onclick=()=>{th.showModal();lenis?.stop();v.play().catch(()=>{})};th.addEventListener('close',()=>{v.pause();lenis?.start()})}

/* services */
const pans=$$('.pan');
const openPan=p=>{if(p.classList.contains('on'))return;pans.forEach(q=>{q.classList.toggle('on',q===p);$('button',q).setAttribute('aria-expanded',q===p)})};
// on a computer the six services open one after another as the page scrolls
if(pans.length&&!calm&&wideMq){let step=0;ScrollTrigger.create({trigger:'.acc',pin:true,start:'center 54%',end:'+=170%',onUpdate(s){const k=Math.min(5,Math.floor(s.progress*6));if(k!==step){step=k;openPan(pans[k])}}})}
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
  const pd=$('#pd');let at;const show=i=>{at=i;const d=pd;$('img',d).src=$('img',i).src;$('img',d).alt=i.dataset.name;$('#pd-t').textContent=i.dataset.name;$('#pd-c').textContent=i.dataset.cat;$('a',d).href='contact.html?product='+encodeURIComponent(i.dataset.name);if(!d.open)d.showModal();if(!calm)gsap.fromTo($('img',d),{clipPath:'polygon(0% 0%,0% 0%,-36% 100%,0% 100%)'},{clipPath:'polygon(0% 0%,136% 0%,100% 100%,0% 100%)',duration:.9,ease:'expo.out'})};
  const step=n=>{const v=items.filter(i=>!i.hidden);show(v[(v.indexOf(at)+n+v.length)%v.length])};items.forEach(i=>i.onclick=()=>show(i));$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);pd.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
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

/* pointer: cards lean, red buttons pull */
if(!calm&&wideMq){$$('.prod .im,.cat').forEach(c=>{c.classList.add('lean');gsap.set(c,{transformPerspective:900});const rx=gsap.quickTo(c,'rotationX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(c,'rotationY',{duration:.5,ease:'power3'});
    c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.classList.add('lit');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');rx((.5-y)*9);ry((x-.5)*11)});c.addEventListener('pointerleave',()=>{c.classList.remove('lit');rx(0);ry(0)})});
  $$('main .btn.red').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.6,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.6,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.18);y((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('pointerleave',()=>{x(0);y(0)})})}
ScrollTrigger.sort();ScrollTrigger.refresh();
