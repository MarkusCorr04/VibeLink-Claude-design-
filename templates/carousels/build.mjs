// Rebuilds every slide, preview and PNG:  node build.mjs
import fs from 'fs'; import path from 'path'; import {createRequire} from 'module';
const {chromium}=createRequire(import.meta.url)('playwright');
const D=path.dirname(new URL(import.meta.url).pathname), P=D+'/project';
const tok=JSON.parse(fs.readFileSync(P+'/tokens.json','utf8'));
const vars=':root{'+['color','spacing','radius'].flatMap(k=>tok[k].tokens).map(t=>`--${t.name}:${typeof t.value==='string'?t.value:t.value.light}`).join(';')+'}';
const b=(f)=>fs.readFileSync(P+'/fonts/'+f).toString('base64');
const head=`<style>${vars}@font-face{font-family:"Archivo Expanded";font-weight:900;src:url(data:font/woff2;base64,${b('ArchivoExpanded-Black.woff2')})}@font-face{font-family:Archivo;font-weight:100 900;src:url(data:font/woff2;base64,${b('Archivo-Variable.woff2')})}body{margin:0}${fs.readFileSync(P+'/components/bundle.css','utf8')}</style>`;
const br=s=>s.replaceAll('|','<br>');
const d=(s,px)=>`<div class="d" style="font-size:${px}px">${br(s)}</div>`, s=t=>`<p class="s">${t}</p>`;

// ---------- One Line: a single path drawn on a 6480px wide canvas, each slide is a window onto it
const chair=(x,back=1)=>back>0?`L${x} 1150 L${x-24} 730 L${x} 960 L${x+300} 960 L${x+300} 1150`:`L${x} 1150 L${x} 960 L${x+300} 960 L${x+324} 730 L${x+300} 1150`;
const person=(x,r)=>{const t=1150-r*1.45;return `L${x-r*1.25} 1150 C${x-r*1.25} ${t+20} ${x-r*.5} ${t} ${x} ${t} A${r*.72} ${r*.72} 0 1 1 ${x+.1} ${t} C${x+r*.5} ${t} ${x+r*1.25} ${t+20} ${x+r*1.25} 1150`};
const box=(x,y,w,h)=>`L${x} ${y} L${x} ${y-h} L${x+w} ${y-h} L${x+w} ${y} L${x} ${y}`;
const line=[`M-40 1150 L500 1150 L300 800 Q540 690 780 800 L580 1150 L1080 1150`,
 chair(1080+400), `L${2160+340} 1150 L${2160+340} 740 L${2160+470} 740 L${2160+470} 690 L${2160+610} 690 L${2160+610} 740 L${2160+740} 740 L${2160+740} 1150 L${2160+340} 1150`,
 person(3240+225,100),person(3240+540,130),person(3240+855,100),
 box(4580,1150,560,120)+' L4580 1030'+box(4610,1030,560,120)+' L4610 910'+box(4570,910,560,120)+' L4610 910 L4610 1030 L4580 1030 L4580 1150',
 chair(5400+180),chair(5400+600,-1)].join(' ');
const extra=`<circle cx="455" cy="830" r="24"/><circle cx="610" cy="850" r="24"/><circle cx="535" cy="960" r="24"/><path d="M${2160+430} 850H${2160+650}M${2160+430} 940H${2160+650}M${2160+430} 1030H${2160+560}"/>`;
const L=(i,txt,px,sup)=>`<section class="vl-slide vl-line"><svg class="art" viewBox="${i*1080} 0 1080 1350" aria-hidden="true"><path d="${line}"/>${extra}</svg><div class="t" style="top:100px">${d(txt,px)}${sup?s(sup):''}</div></section>`;
const one=[L(0,'You came|for the|free|pizza.',148),L(1,'You stayed|because|someone saved|you a seat.',94),L(2,'Then|someone|handed you|the clipboard.',106),L(3,'Now you know|everyone’s|name.',100,'And who has a car.'),L(4,'And you|order|the pizza.',150),L(5,'Who saved|you a seat?',130,'Send them this one.')];

// ---------- Countdown
const arts=[
 `<rect class="f1" width="1080" height="1350"/><path class="f2" d="M330 0H1080V900H330z" opacity=".35"/><path class="f2" d="M470 150H900V900H470z"/><path class="f1" d="M500 180H870V900H500z"/><circle class="f3" cx="820" cy="560" r="22"/>`,
 `<rect class="f1" width="1080" height="1350"/><path class="f2" d="M0 760H1080V1350H0z" opacity=".3"/><path class="f2" d="M560 200H1000V760H560z"/><path class="f3" d="M750 430a34 34 0 1 1 60 0l18 100h-96z"/>`,
 `<rect class="f1" width="1080" height="1350"/>${[0,1,2,3,4,5].map(i=>`<path class="k" d="M${520+i*22} ${720-i*62}h250M${770+i*22} ${720-i*62}l34-190"/>`).join('')}<path class="k" d="M530 730V900M770 730V900"/>`,
 `<rect class="f1" width="1080" height="1350"/><path class="k" d="M1120 260C820 180 520 260 560 440S980 640 960 460S600 300 480 520S640 820 900 740S1010 640 1120 660"/>`,
 `<rect class="f2" width="1080" height="1350"/><path class="f3" d="M380 0H700L960 700H120z" opacity=".45"/>${[[90,690,95],[290,620,85],[480,700,100],[690,610,88],[880,680,98],[1050,620,85],[190,850,120],[430,880,125],[700,850,120],[950,880,125]].map(([x,y,r])=>`<circle class="f1" cx="${x}" cy="${y}" r="${r}"/><path class="f1" d="M${x-r*1.5} 1350V${y+r*2}a${r*1.5} ${r*1.1} 0 0 1 ${r*3} 0V1350z"/>`).join('')}`,
 `<rect class="f1" width="1080" height="1350"/><path class="f2" d="M0 760H1080V1350H0z" opacity=".3"/>${[[330,430,95],[540,390,105],[760,430,95]].map(([x,y,r])=>`<circle class="f2" cx="${x}" cy="${y}" r="${r}"/><path class="f2" d="M${x-r*1.35} 1350V${y+r*2.2}a${r*1.35} ${r} 0 0 1 ${r*2.7} 0V1350z"/>`).join('')}`];
const shots=['someone waiting at the venue door','the locked door, from the hallway','two people, too many chairs','the hunt for the cable','the full room, from the back','the setup crew, tired and laughing'];
const C=(i,inner)=>`<section class="vl-slide vl-count"><!-- Replace this svg with <img class="photo" src="..." alt="..."> and delete .slot --><svg class="art" viewBox="0 0 1080 1350" aria-hidden="true">${arts[i]}</svg><div class="shade"></div><p class="slot">Your photo: ${shots[i]}</p><div class="t" style="bottom:120px">${inner}</div></section>`;
const count=[C(0,d('Doors at 7.|You got|here at 3.',138)),C(1,d('3:00',190)+s('Someone has the key. Nobody knows who.')),C(2,d('4:20',240)+s('Forty chairs. Two people.')),C(3,d('5:45',295)+s('The speaker cable is in somebody’s car.')),C(4,d('7:00',350)+s('And everyone thinks it was easy.')),C(5,d('Who was|there at 3?',136)+s('Tag the people who carried the chairs.'))];

// ---------- To Scale (30px = 1 minute)
const slab=(a,m,cls,inner='')=>`<div class="slab ${cls}" style="top:${a*30}px;height:${m*30}px">${inner}</div>`;
const S=x=>`<section class="vl-slide vl-scale">${x}</section>`;
const at=(top,inner)=>`<div class="t" style="top:${top}px">${inner}</div>`;
const pad=(px,inner)=>`<div style="padding-top:${px}px">${inner}</div>`;
const scale=[
 S(at(100,d('Your first|meeting is|too long.',138)+s('This one takes 45 minutes. The taller the blue, the longer it gets.'))+slab(40,5,'now')),
 S(slab(0,10,'now',pad(76,d('10 min',150)))+at(400,d('Names first.|Slides never.',116)+s('Go around once. Your name, and the last thing you ate.'))),
 S(slab(0,10,'past')+slab(10,20,'now',pad(60,d('20 min',150)+`<div style="height:44px"></div>`+d('Do the|actual thing.',84)+s('Chess club plays chess. Explain the club later.')))),
 S(slab(0,30,'past')+at(100,d('Give|everyone|one job.',138)+s('Small and real: book the room, bring the speaker, text the group.'))+slab(30,10,'now',pad(76,d('10 min',150)))),
 S(slab(0,40,'past')+at(100,d('Pick the|next date.',144)+s('Before anyone stands up.'))+slab(40,5,'now',pad(26,d('5 min',104)))),
 S(slab(0,10,'now',pad(70,d('Names',92)+`<p class="s" style="margin-top:12px">10 min</p>`))+slab(10,20,'navy',pad(70,d('The actual|thing',92)+`<p class="s" style="margin-top:20px">20 min</p>`)+`<p class="s" style="position:absolute;bottom:64px">Save this for the first week back.</p>`)+slab(30,10,'tint',pad(70,d('One job each',92)+`<p class="s" style="margin-top:12px">10 min</p>`))+slab(40,5,'now',`<div style="display:flex;align-items:center;justify-content:space-between;height:100%">${d('Next date',76)}<p class="s">5 min</p></div>`))];

// ---------- The Climb: the blue edge is one continuous line, right end of slide n = left end of slide n+1
const edge=[1350,1010,850,700,550,400,0];
const K=(i,top,bot,bt)=>`<section class="vl-slide vl-climb"><svg class="art" viewBox="0 0 1080 1350" aria-hidden="true"><polygon points="0,${edge[i]} 1080,${edge[i+1]} 1080,1350 0,1350"/></svg>${top?`<div class="t say" style="top:100px">${top}</div>`:''}${bot?`<div class="t better" style="${bt}">${bot}</div>`:''}</section>`;
const you=(t,px)=>`<p class="n" style="margin-bottom:20px">You say</p>`+d(t,px), say=(t,px)=>`<p class="n" style="margin-bottom:20px">Say this</p>`+d(t,px);
const climb=[K(0,d('Stop saying|you were|“just in|a club.”',128),''),
 K(1,you('“I made|the flyers.”',128),say('“I ran promotion|for our events.”',84),'bottom:110px'),
 K(2,you('“I collected|dues.”',108),say('“I kept the|club’s budget.”',98),'bottom:110px'),
 K(3,you('“I set up|chairs.”',92),say('“I ran the|room on|event day.”',124),'bottom:110px'),
 K(4,you('“I was president,|I guess.”',66),say('“I led|the club|for a year.”',134),'bottom:110px'),
 K(5,'',d('What did|you really|do?',150)+s('Comment the short version. Someone will help you say it better.'),'bottom:110px')];

const sets={OneLine:[one,'flush'],Countdown:[count,''],ToScale:[scale,'',1],TheClimb:[climb,'flush',1]};
const meta={OneLine:'Story or opinion',Countdown:'Photo-led, behind the scenes',ToScale:'How-to worth saving',TheClimb:'Career and confidence'};
const browser=await chromium.launch(), pg=await browser.newPage({viewport:{width:1080,height:1350}});
for(const [n,[sl,cls,e]] of Object.entries(sets)){
 fs.mkdirSync(`${P}/components/${n}`,{recursive:true});
 fs.writeFileSync(`${P}/components/${n}/preview.html`,`<!-- @dsCard group="Templates" height=800 width=964 subtitle="${meta[n]}" -->\n<div class="vl-strip ${cls}">\n${sl.map(x=>`<div class="vl-frame${e?' edge':''}">${x}</div>`).join('\n')}\n</div>\n`);
 for(let i=0;i<sl.length;i++){await pg.setContent(head+sl[i]);await pg.evaluate(()=>document.fonts.ready);
  const bad=await pg.evaluate(()=>[...document.querySelectorAll('.d,.s,.n')].flatMap(el=>{const r=document.createRange();r.selectNodeContents(el);const q=r.getBoundingClientRect();return q.right>1010||q.left<70||q.bottom>1290||q.top<20?[el.textContent+' '+[q.left,q.top,q.right,q.bottom].map(Math.round)]:[]}));
  const wrap=await pg.evaluate(()=>[...document.querySelectorAll('.d')].filter(e=>Math.round(e.offsetHeight/(parseFloat(getComputedStyle(e).fontSize)*.94))!==e.querySelectorAll('br').length+1).map(e=>e.textContent));
  if(wrap.length)console.log('WRAPS',n,i+1,wrap);
  if(bad.length)console.log('OUT',n,i+1,bad);
  await pg.screenshot({path:`${D}/png/${n}-${i+1}.png`});}
}
const pv=process.argv[2]; if(pv){await pg.setViewportSize({width:964,height:800});for(const n of Object.keys(sets)){await pg.setContent(head+fs.readFileSync(`${P}/components/${n}/preview.html`,'utf8'));await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`${pv}/${n}.png`})}
 for(const n of ['SlideGrid','Cover']){const f=`${P}/components/${n}/preview.html`;if(fs.existsSync(f)){await pg.setViewportSize({width:960,height:n==='Cover'?320:560});await pg.setContent(head+fs.readFileSync(f,'utf8'));await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`${pv}/${n}.png`})}}}
await browser.close();
