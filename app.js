{
const $=i=>document.getElementById(i),I={s:0,p:1,b:0};let m=1,n=0,x=60,last=0,acc=0,key='';
$('rol').innerHTML=[34,114,194,274,354,434,514].map(c=>`<circle cx="${c}" cy="352" r="12" fill="#c9c6bf"/><circle cx="${c}" cy="352" r="4" fill="#17181a"/>`).join('');
$('box').innerHTML=[0,1,2].map(()=>'<g><path d="M0 262h72v66H0z" fill="url(#b)"/><path d="M56 262h16v66H56z" fill="#a66f3b"/><path d="M28 262h14v24H28z" fill="#f3dfc2"/></g>').join('');
const bs=[...$('box').children],led=(i,v)=>$(i).setAttribute('fill',v?'#19d26b':'#8d8a83');
const scan=()=>{let hit=0;bs.forEach((b,i)=>{const p=(x+i*220)%660-90;b.setAttribute('transform',`translate(${p})`);if(p<250&&p+72>250)hit=1});
 if(hit&&!I.b)n++;I.b=hit;m=+((I.s||m)&&I.p);
 const k=[I.s,I.p,I.b,m,n].join();if(k===key)return;key=k;
 led('l0',I.s);led('l1',I.p);led('l2',I.b);led('lq',m);$('cnt').textContent=n;
 const w={a:1,s:I.s,m:m,p:I.s||m,r:m};document.querySelectorAll('[data-w]').forEach(e=>e.classList.toggle('on',!!w[e.dataset.w]))};
const slow=matchMedia('(prefers-reduced-motion:reduce)');
const loop=t=>{const d=Math.min(t-last,60)/1000;last=t;if(m){if(slow.matches){acc+=d;if(acc>1){acc=0;x+=55}}else x+=d*75}scan();requestAnimationFrame(loop)};
const press=(k,v,r,msg)=>()=>{I[k]=v;scan();for(const q of['s0','s1','s2'])$(q).hidden=q!==msg;setTimeout(()=>{I[k]=r;scan()},450)};
for(const e of['start','start2'])$(e).onclick=press('s',1,0,'s1');
for(const e of['stop','stop2'])$(e).onclick=press('p',0,1,'s2');
scan();requestAnimationFrame(loop)}
{// Sprache wechseln: Deutsch / Sorani
const R=document.documentElement,b={de:document.getElementById('de'),ckb:document.getElementById('ku')};
const go=l=>{R.lang=l;R.dir=l==='ckb'?'rtl':'ltr';for(const k in b)b[k].setAttribute('aria-pressed',k===l)};
for(const k in b)b[k].onclick=()=>go(k);go(R.lang)}
{// Weitere Beispielprogramme
const $=i=>document.getElementById(i),set=(i,v)=>$(i).classList.toggle('on',!!v),on=i=>$(i).getAttribute('aria-pressed')==='true';
for(const i of['la','lb','ton','amp','val'])$(i).onclick=()=>$(i).setAttribute('aria-pressed',!on(i));
const D=[5,2,5,4,3],st=[...$('as').children];let el=0,s=0,t=0,lv=50,pump=false,last=performance.now();
setInterval(()=>{const now=performance.now(),d=Math.min((now-last)/1000,.5);last=now;
 const a=on('la'),b=on('lb');set('o1',a&&b);set('o2',a||b);set('o3',!a);
 el=on('ton')?Math.min(3,el+d):0;$('tb').style.width=el/3*100+'%';$('tt').textContent=el.toFixed(1)+' s';set('tl',el>=3);
 if(on('amp'))t+=d;if(t>=D[s]){t=0;s=(s+1)%5}
 set('ar',s<=1);set('ay',s===1||s===4);set('ag',s===2||(s===3&&t%1<.5));st.forEach((e,i)=>e.classList.toggle('on',i===s));
 if(lv<=30)pump=true;else if(lv>=80)pump=false;
 lv=Math.max(0,Math.min(100,lv+d*((pump?14:0)-(on('val')?6:0))));$('wa').style.height=lv+'%';$('lv').textContent=Math.round(lv)+' %';set('pu',pump);
},100)}
