// Rebuilds every slide, preview and PNG:  node build.mjs
// samples/ (club photos, flyers, app screenshots) is not in git: this repo is public and the photos show students.
import fs from 'fs'; import path from 'path'; import {createRequire} from 'module';
const {chromium}=createRequire(import.meta.url)('playwright');
const D=path.dirname(new URL(import.meta.url).pathname), P=D+'/project';
const tok=JSON.parse(fs.readFileSync(P+'/tokens.json','utf8'));
const vars=':root{'+tok.color.tokens.map(t=>`--${t.name}:${t.value}`).join(';')+'}';
const head=`<style>${vars}@font-face{font-family:Archivo;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(P+'/fonts/Archivo-Variable.woff2').toString('base64')})}${fs.readFileSync(P+'/components/bundle.css','utf8')}body{margin:0}</style>`;
// {{file}} becomes a data URI for the PNGs, and a copy in project/img for the previews
const find=f=>[`${D}/brand/${f}`,`${D}/samples/${f}`,`${D}/emoji/${f}`].find(fs.existsSync);
const mime={svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg'};
const local=h=>h.replace(/\{\{(.+?)\}\}/g,(_,f)=>{return `data:${mime[f.split('.').pop()]};base64,${fs.readFileSync(find(f)).toString('base64')}`});
const remote=h=>h.replace(/\{\{(.+?)\}\}/g,(_,f)=>{fs.mkdirSync(P+'/img',{recursive:true});fs.copyFileSync(find(f),P+'/img/'+f);return '../../img/'+f});

const br=s=>s.replaceAll('|','<br>');
const h=(top,px,t,st='')=>`<div class="h" style="top:${top}px;font-size:${px}px;${st}">${br(t)}</div>`;
const p=(top,t,st='')=>`<p class="p" style="top:${top}px;${st}">${br(t)}</p>`;
const logo=c=>`<img class="logo" src="{{logo-${c}.png}}" alt="VibeLink">`;
const S=(cls,inner,mark='light',st='')=>`<section class="vl-slide ${cls}" style="${st}">${logo(mark)}${inner}</section>`;
const pill=(x,y,r,t,em,st='')=>`<div class="pill" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);${st}">${em?`<img src="{{${em}.svg}}" alt="">`:''}${t}</div>`;
const card=(x,y,w,hh,r,img,st='',ist='')=>`<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;transform:rotate(${r}deg);${st}"><img src="{{${img}}}" alt="" style="${ist}"></div>`;
const phone=(x,y,w,r,inner,hh=w*2.13)=>`<div class="phone" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;transform:rotate(${r}deg)">${inner}</div>`;
const scr=(f,a='')=>`<img src="{{${f}}}" alt="${a}">`;
const play=`<svg viewBox="0 0 38 42"><path fill="#00d2ff" d="M2 2v38l19-19z"/><path fill="#00f076" d="M2 2l19 19 6-6z"/><path fill="#ff3a44" d="M2 40l19-19 6 6z"/><path fill="#ffd500" d="M27 15l10 6-10 6-6-6z"/></svg>`;
const stores=(top,st='')=>`<div class="stores" style="top:${top}px;${st}"><div class="store"><img src="{{apple.svg}}" alt=""><span>Download on the<b>App Store</b></span></div><div class="store">${play}<span>Get it on<b>Google Play</b></span></div></div>`;
const day=(x,y,px,c,t)=>`<div class="day" style="left:${x}px;top:${y}px;font-size:${px}px;color:${c}">${t}</div>`;
const who=(top,img,t,st='')=>`<div class="who" style="top:${top}px;${st}"><img src="{{${img}}}" alt="">${t}</div>`;

// ---------- 1. Popular this week. The date is the background; the flyer sits on it.
const week=[
 S('',h(212,136,'3 reasons to|leave your|dorm <span class="org">this week.</span>','font-size:118px')+pill(150,925,-3,'Thu, Oct 22','clapper-board')+pill(800,1180,5,'Wed, Oct 7','taco')+pill(24,1130,-4,'Wed, Sep 30','person-in-lotus-position')
  +card(-70,790,560,700,-13,'photoGG.jpg','','object-position:44% 50%')+card(610,770,590,770,12,'flyASCE.jpg','','')+card(250,700,610,620,-2,'flyMEB.jpg','z-index:5;height:760px','object-position:50% 0'),
  'light','background:radial-gradient(900px 800px at 85% 0,#0b7a4c 0,rgba(11,122,76,0) 100%),var(--um-green)'),
 S('',day(500,330,540,'#c9d6ad','30')+h(212,124,'Take one|night off.|You need it.','color:#24341f')+who(590,'cGG.png','Girl Gains','color:#24341f')
  +card(120,730,840,560,-3,'photoGG.jpg','','object-position:40% 50%')+pill(80,1210,0,'Wed, Sep 30, 7 PM','calendar')+pill(610,690,4,'Pause Coral Gables','round-pushpin'),
  'dark','background:#e6edcf'),
 S('',day(640,190,860,'#f9bd3c','7')+h(212,118,'See what|engineers|really do.','color:#13301c')+who(590,'cASCE.png','ASCE | FES','color:#13301c')
  +card(410,690,610,790,4,'flyASCE.jpg')+pill(120,800,-5,'Free food','taco')+pill(150,925,3,'ITD Lab','round-pushpin')+pill(50,1050,-2,'Wed, Oct 7, 6:30 PM','calendar'),
  'dark','background:#eea013'),
 S('',day(500,330,540,'#3a3214','22')+h(212,118,'Get into the|business of|<span style="color:#fbc02d">Hollywood.</span>')+who(590,'cMEB.png','MeBiz')
  +card(140,720,800,560,-3,'flyMEB.jpg','','object-position:50% 0')+pill(30,975,-4,'MGM and Universal','clapper-board')+pill(770,1010,5,'Open Q&A','microphone')+pill(80,1210,0,'Thu, Oct 22, 6:30 PM','calendar')+pill(730,1210,0,'Whitten 180','round-pushpin'),
  'light','background:#0d0c0a'),
 S('',h(212,166,'That’s|three.|There’s|more|<span style="color:#fff3e6">every|week.</span>','color:#3a1500'),
  'dark','background:radial-gradient(900px 900px at 100% 100%,#ff9a4f 0,rgba(255,154,79,0) 100%),var(--um-orange)'),
 S('vl-light',h(212,128,'All of it,|<span class="g" style="display:inline-block">in one feed.</span>')+p(500,'See what clubs are|doing this week on|<b>VibeLink</b>.')+stores(1050)+phone(520,470,500,6,scr('scrFeed.jpg','VibeLink event feed')),'dark'),
];
week[4]=week[4].replace('</section>',card(740,150,480,480,9,'photoGG.jpg','','object-position:44% 50%')+pill(690,690,-4,'Thu, Oct 22','clapper-board')+card(730,500,480,520,-7,'flyMEB.jpg','','object-position:50% 0')+card(700,880,520,680,8,'flyASCE.jpg')+'</section>');

// ---------- 2. Club spotlight. One ground seen from above, 5400px wide; the ball crosses the slide edges.
const grass=i=>{const x=i*1080;let o='';for(let k=-1;k<21;k++)if(k%2)o+=`<rect x="${k*270}" y="0" width="270" height="1350" fill="#208052"/>`;
 return `<svg class="ground" viewBox="${x} 0 1080 1350" aria-hidden="true"><defs><filter id="t${i}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55 .12" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 .12  0 0 0 0 .05  0 0 0 1.5 -.62"/></filter></defs>${o}
 <g stroke="#fff" stroke-width="12" fill="none" opacity=".92"><path d="M0 1262H4990"/><path d="M4990 -10V1360"/><path d="M3190 -10V1262" stroke-dasharray="60 46"/></g>
 <path d="M1080 1060 C1500 1160 1960 960 2160 500 C2300 420 2500 440 2700 460 M3240 1010 C3480 1000 3560 900 3780 850 C4000 800 4200 900 4320 930 C4500 960 4700 950 4900 860" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="4 30" stroke-linecap="round" opacity=".85"/>
 <rect x="${x}" width="1080" height="1350" filter="url(#t${i})" opacity=".55"/></svg>`};
const ball=(i,cx,cy,w,r,lift)=>{const x=cx-i*1080;return `<div class="abs" style="z-index:5;left:${x-w*.42+lift}px;top:${cy-w*.24+lift*1.3}px;width:${w*.84}px;height:${w*.5}px;border-radius:50%;background:rgba(0,28,14,.5);filter:blur(${10+lift*.16}px);transform:rotate(${r-45}deg)"></div><img class="ball" src="{{rugby-football.svg}}" alt="" style="left:${x-w/2}px;top:${cy-w/2}px;width:${w}px;height:${w}px;transform:rotate(${r}deg)">`};
const balls=[[1080,1085,500,20,60],[2160,520,360,95,120],[3780,850,360,160,120]];
const pitch=(i,inner)=>S('vl-pitch',grass(i)+balls.map(b=>Math.abs(b[0]-(i*1080+540))<900?ball(i,...b):'').join('')+inner);
const paint='text-shadow:0 0 1px rgba(255,255,255,.6)';
const spot=[
 pitch(0,h(212,228,'Never|played|rugby?',paint)),
 pitch(1,h(212,228,'Good.|Start|here.',paint)),
 pitch(2,`<div class="abs" style="left:300px;top:225px;width:480px;height:480px;border-radius:50%;box-shadow:0 0 0 14px #fff,0 40px 90px rgba(0,30,15,.5);z-index:6;background:#fff"><img src="{{cRugby.png}}" alt="UM Rugby crest" style="width:100%"></div>`+h(850,178,'UM Rugby',paint+';left:0;right:0;text-align:center')+p(1052,'Practice, play and have fun.|<b>No experience needed.</b>','left:0;right:0;text-align:center;font-size:42px')),
 pitch(3,h(212,196,'Tuesdays|at 5 PM.',paint)+p(1090,'Open to all men at UM.|Every level.','font-size:46px')),
 pitch(4,`<div class="abs vl-light" style="left:676px;top:0;width:404px;height:1350px"></div>`+h(212,104,'Come|to one|practice.',paint)+p(580,'Find <b>UM Rugby</b> on|VibeLink and apply|in one tap.','font-size:40px')+stores(1020)+phone(575,250,450,5,scr('scrRugby.jpg','UM Rugby on VibeLink'))),
];

// ---------- 3. Internship drop. Everything hangs from a lanyard.
const clip=`<svg class="clip" viewBox="0 0 104 108"><defs><linearGradient id="m" x1="0" x2="1"><stop stop-color="#8b93a5"/><stop offset=".35" stop-color="#f4f6fa"/><stop offset=".7" stop-color="#a7aebd"/><stop offset="1" stop-color="#6f7789"/></linearGradient></defs><rect x="8" y="0" width="88" height="34" rx="8" fill="url(#m)"/><path d="M36 30h32v34a16 16 0 0 1-32 0z" fill="url(#m)"/><path d="M44 58h16v36a8 8 0 0 1-16 0z" fill="#7b8395"/></svg>`;
const badge=(x,y,w,hh,r,inner,face='',strap='')=>`<div class="vl-badge" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;transform:rotate(${r}deg)"><div class="strap" style="${strap}"><i>VibeLink&nbsp; &nbsp;VibeLink&nbsp; &nbsp;VibeLink&nbsp; &nbsp;VibeLink</i></div>${clip}<div class="face" style="${face}"><div class="hole"></div>${inner}</div></div>`;
const lab=(x,y,k,v)=>`<div class="abs" style="left:${x}px;top:${y}px"><div style="font-weight:600;font-size:28px;color:var(--slate)">${k}</div><div style="font-weight:800;font-size:42px;letter-spacing:-.03em;margin-top:4px">${v}</div></div>`;
const intern=[
 S('vl-blue',badge(140,300,800,930,-4,
  h(118,116,'Finance|majors, this|has your|<span class="g" style="display:inline-block">name on it.</span>','left:56px')
  +`<div class="abs" style="left:56px;right:56px;bottom:56px;height:190px;border-radius:30px;background:#eaf0ff;display:flex;align-items:center;gap:32px;padding:0 34px"><div style="width:124px;height:124px;border-radius:50%;border:6px dashed #7fa3ff"></div><div><div style="font-weight:600;font-size:28px;color:var(--slate)">Summer intern</div><div style="font-weight:800;font-size:54px;letter-spacing:-.04em">Your name here</div></div></div>`)),
 S('vl-blue',h(212,150,'Meet|who’s|<span class="sky">hiring.</span>')+badge(400,690,600,600,4,
  `<div class="abs" style="left:180px;top:110px;width:240px;height:240px;border-radius:60px;background:linear-gradient(150deg,#eaf0ff,#cddcff);display:grid;place-items:center"><img src="{{briefcase.svg}}" alt="" style="width:140px"></div><div class="abs" style="left:0;right:0;top:378px;text-align:center"><div style="font-weight:900;font-size:62px;letter-spacing:-.045em">Employer name</div><div style="font-weight:500;font-size:32px;line-height:1.35;color:var(--slate);margin-top:12px">What they do and who they<br>want to hire, in one line.</div></div>`)),
 S('vl-blue',badge(110,340,860,860,-2.5,
  `<div class="abs" style="left:56px;top:108px;display:flex;gap:26px;align-items:center"><div style="width:108px;height:108px;border-radius:30px;background:#eaf0ff;display:grid;place-items:center"><img src="{{briefcase.svg}}" alt="" style="width:66px"></div><div style="font-weight:700;font-size:36px;letter-spacing:-.02em">Employer name</div></div>`
  +h(256,120,'Summer|Analyst|Intern','left:56px')+`<div class="abs" style="left:56px;right:56px;top:640px;height:2px;background:#dce7ff"></div>`+lab(56,676,'Pay','$00/hr')+lab(320,676,'Where','City')+lab(570,676,'Apply by','Mon 00'))),
 S('vl-blue',h(880,130,'They want|students from|<span class="sky">these clubs.</span>')
  +badge(200,430,280,340,6,`<img class="abs" src="{{cVCPE.png}}" alt="" style="left:50px;top:84px;width:180px"><div class="abs" style="left:0;right:0;top:278px;text-align:center;font-weight:800;font-size:32px;letter-spacing:-.03em">VCPE Club</div>`)
  +badge(628,430,280,340,-6,`<div class="abs" style="left:50px;top:84px;width:180px;height:180px;border-radius:50%;border:6px dashed #7fa3ff;display:grid;place-items:center;font-weight:900;font-size:90px;color:var(--royal)">+</div><div class="abs" style="left:0;right:0;top:278px;text-align:center;font-weight:800;font-size:32px;letter-spacing:-.03em">Your club</div>`)
  +badge(414,470,280,340,0,`<img class="abs" src="{{cSOF.png}}" alt="" style="left:50px;top:80px;width:180px"><div class="abs" style="left:0;right:0;top:267px;text-align:center;font-weight:800;font-size:28px;line-height:1.05;letter-spacing:-.03em">Scholars<br>of Finance</div>`)),
 S('vl-blue',h(760,136,'You’ve got|the club.|<span class="sky">Now get the|internship.</span>')),
 S('vl-light',h(212,100,'Apply|today on|<span class="g" style="display:inline-block">VibeLink.</span>')+p(580,'Find the posting,|tap <b>Apply</b>.')+stores(1050)
  +badge(620,300,420,895,3,'','background:none;box-shadow:none;overflow:visible','').replace('<div class="hole"></div>','').replace('</div></div>',phone(0,0,420,0,`<div style="background:radial-gradient(500px 500px at 70% 10%,#5b93ff 0,rgba(91,147,255,0) 100%),linear-gradient(#2f6aff,#123fe0);display:grid;place-items:center;text-align:center;color:#fff;font-weight:700;font-size:34px;line-height:1.3">Employer profile<br>screenshot here</div>`,895)+'</div></div>'),'dark'),
];
// straps only, above slide 5's type
intern[4]=intern[4].replace('</section>',[[560,20,420,450,5],[900,520,560,700,-8]].map(([x,y,w,hh,r],k)=>badge(x,y+260,w,hh,r,k?`<img class="abs" src="{{cVCPE.png}}" alt="" style="left:70px;top:130px;width:420px">`:`<img class="abs" src="{{cSOF.png}}" alt="" style="left:65px;top:100px;width:290px">`)).slice(0,1).join('')+'</section>');

// ---------- 4. Inside the club. Real photos, edge to edge.
const full=(img,pos,shade,st='')=>`<img class="abs" src="{{${img}}}" alt="" style="inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};${st}"><div class="abs" style="inset:0;background:${shade}"></div>`;
const top='linear-gradient(rgba(4,8,24,.94) 0,rgba(4,8,24,.8) 30%,rgba(4,8,24,0) 58%)', bot='linear-gradient(rgba(4,8,24,.72) 0,rgba(4,8,24,0) 20%,rgba(4,8,24,0) 46%,rgba(4,8,24,.86) 74%,rgba(4,8,24,.96) 100%)';
const inside=[
 S('vl-dark',full('photoA.jpg','50% 100%',top,'transform:scale(1.06) translateY(3%)')+h(212,150,'They build|<span class="org">real rockets</span>|at UM.')),
 S('vl-dark',`<div class="abs" style="left:0;right:0;top:206px;bottom:0;overflow:hidden"><img src="{{photoB.jpg}}" alt="Rocket Canes building in the lab" style="position:absolute;left:-38px;top:-418px;width:1156px"><div class="abs" style="inset:0;background:linear-gradient(rgba(4,8,24,0) 40%,rgba(4,8,24,.88) 68%,rgba(4,8,24,.97))"></div></div>`+h(930,124,'It starts with|masks, gloves|and a <span class="org">messy table.</span>','font-size:104px')),
 S('vl-dark',h(212,150,'Pick what|you build.')+`<div class="abs" style="left:80px;top:590px;font-weight:900;font-size:104px;line-height:1.22;letter-spacing:-.045em;z-index:5"><div class="org">Propulsion</div><div>Software</div><div>Aero</div><div>Structures</div></div>`+`<img class="abs" src="{{cRocket.png}}" alt="" style="left:690px;top:850px;width:640px;transform:rotate(-14deg)">`),
 S('vl-dark',who(212,'cRocket.png','Rocket ’Canes AIAA','')+h(330,138,'Then you|get to <span class="org">launch.</span>')+card(-60,720,620,760,-6,'photoB.jpg','','width:150%;height:150%;max-width:none;margin:-42% 0 0 -26%')+card(500,660,660,800,5,'photoA.jpg','z-index:5')),
 S('vl-dark',h(212,108,'Ready for|<span class="org">liftoff?</span>')+p(470,'Find <b>Rocket ’Canes</b>|on VibeLink and|apply in one tap.')+stores(1050)+phone(585,300,450,5,scr('scrRocket.jpg','Rocket Canes on VibeLink'))),
];

const sets={PopularThisWeek:[week,'','Weekly events, 6 slides'],ClubSpotlight:[spot,'flush','One club, 5 slides'],InternshipDrop:[intern,'','One internship, 6 slides'],InsideTheClub:[inside,'','Photo-led, 5 slides']};
fs.mkdirSync(D+'/png',{recursive:true});
const browser=await chromium.launch(), pg=await browser.newPage({viewport:{width:1080,height:1350}});
const only=process.argv[2];
for(const [n,[sl,cls,sub]] of Object.entries(sets)){
 fs.mkdirSync(`${P}/components/${n}`,{recursive:true});
 fs.writeFileSync(`${P}/components/${n}/preview.html`,`<!-- @dsCard group="Templates" height=796 width=964 subtitle="${sub}" -->\n<div class="vl-strip ${cls}">\n${sl.map(x=>`<div class="vl-frame">${remote(x)}</div>`).join('\n')}\n</div>\n`);
 for(let i=0;i<sl.length;i++){await pg.setContent(head+local(sl[i]));if(only&&only!==n)continue;await pg.evaluate(()=>document.fonts.ready);
  const bad=await pg.evaluate(()=>[...document.querySelectorAll('.vl-slide>.h,.vl-slide>.p')].flatMap(el=>{const r=document.createRange();r.selectNodeContents(el);const q=r.getBoundingClientRect();return q.right>1030||q.left<60||q.bottom>1300?[el.textContent+' '+[q.left,q.right,q.bottom].map(Math.round)]:[]}));
  if(bad.length)console.log('OUT',n,i+1,bad);
  await pg.screenshot({path:`${D}/png/${n}-${i+1}.png`});}
}
await browser.close();
