{
const PATH=window.SITE_PATH||(p=>p),grab=window.SITE_GET||(u=>fetch(u,{cache:u.endsWith('.json')?'no-store':'default'}).then(r=>{if(!r.ok)throw 0;return r}));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,main=$('#main');
const pic={},img=s=>pic[s]||(pic[s]=Object.assign(new Image,{src:PATH(s)})),ok=i=>i.complete&&i.naturalWidth,rnd=(a,b)=>a+Math.random()*(b-a);
const RARE=[['Common','#9aa8cc'],['Uncommon','#5fd068'],['Rare','#4ea6ff'],['Epic','#c78bff'],['Legendary','#ff9c3c']];
const R={
 sanctuary:{n:'The Fallen Sanctuary',c:'#8fe07a',f:1,k:'Court',mu:'MainMenu',b:'Guardian',bn:'The Forest Guardian',bt:'Warden of the First Root',he:'his',t:'Every run begins in this courtyard. The Heart of the world broke here, its song woke the roots, and the oldest thing in the forest has been standing on the pieces ever since.',rooms:['The courtyard'],air:'#8fe07a',foes:['Thrall','Slime','Acolyte','Golem'],base:[512,372]},
 depths:{n:'The Burning Depths',c:'#ff9a4a',f:2,k:'Depths',mu:'Depths',loot:'Depths',b:'InfernalKing',bn:'The Infernal King',bt:'Crowned in Fire',he:'his',t:'Lava rivers with burning bridges, floor vents that answer back, and temples somebody still prays in. At the bottom sits a king who has been on fire for nine hundred years, and is a little proud of it.',rooms:['The throne','Burning bridges','Fire traps'],air:'#ff9a4a',up:1,foes:['Imp','Hound','Wisp','BoneWarrior','Demon','LavaBrute','Ashen','Captain'],base:[416,303]},
 frozen:{n:'The Frozen Kingdom',c:'#8ad6f6',f:3,k:'Frozen',mu:'Frozen',loot:'Frozen',b:'FrostQueen',bn:'The Frost Queen',bt:'Mother of the Long Night',he:'her',t:'A whole people, frozen so that nothing could ever hurt them again. The lake is slippery, the ice slows whoever it touches, and the only one still awake would like it to stay quiet.',rooms:['The throne','Frozen rivers','The lake'],air:'#eaf6ff',foes:['IceWolf','FrostArcher','IceSpirit','FrozenKnight','IceWarden'],base:[416,303]},
 void:{n:'The Void',c:'#f778da',f:4,k:'Void',mu:'Void',loot:'Void',b:'ShatteredGod',bn:'The Shattered God',bt:'He Who Was One',he:'his',t:'There is no floor. There is a picture of a floor, and now and then it forgets what it looks like. Everything you broke on the way down belongs to the one waiting here, and he has been counting.',rooms:['The throne','Broken bridges','Floating islands'],air:'#f778da',foes:['VoidCrawler','Shade','VoidKnight','Horror','VoidCaptain'],base:[416,303]}};
const FOE={Thrall:['Hollow Thrall',42,'Walks at you and swings. There is never only one.'],Slime:['Gloom Slime',26,'Slow, until it jumps.'],Acolyte:['Hex Acolyte',30,'Keeps its distance and throws curses.'],Golem:['Moss Golem',170,'Watch the ground turn red, then move.'],
 Imp:['Ember Imp',26,'Throws embers and runs away laughing.'],Hound:['Hellhound',34,'Crouches for a moment before it leaps.'],Wisp:['Cinder Wisp',20,'Wants to hug you. Explodes.'],BoneWarrior:['Skeleton Warrior',50,'Still following orders from the last war.'],Demon:['Fire Demon',66,'Fire from far away, claws up close.'],LavaBrute:['Lava Brute',150,'One slow slam. One is enough.'],Ashen:['Ashen Knight',74,'He came down here for the same reason you did.'],Captain:['Ashen Captain',260,'Keeper of the last door before the king.'],
 IceWolf:['Ice Wolf',62,'Hunts in pairs. You only ever see one.'],FrostArcher:['Frost Skeleton',58,'Long bow, longer patience.'],IceSpirit:['Ice Spirit',48,'Drifts near and lets go of its shards.'],FrozenKnight:['Frozen Knight',138,'Heavy armor, heavy sword, no hurry.'],IceWarden:['The Ice Warden',470,'He never left his post.'],
 VoidCrawler:['Void Crawler',86,'Eight legs, one long jump.'],Shade:['Living Shadow',78,'Fast claws. Look for the outline.'],VoidKnight:['Corrupted Knight',185,'Its sword leaves a cut in the air.'],Horror:['Ancient Horror',270,'Slow, and surrounded by a ring of stars.'],VoidCaptain:['The Hollow Captain',760,'The last one who tried this. He is still trying.']};
const SAY={K:['The Knight','Knight','#ffb35c',29],T:['The Forest Guardian','Guardian','#b98bff',23],I:['The Infernal King','InfernalKing','#ff9a4a',25],Q:['The Frost Queen','FrostQueen','#8ad6f6',22],G:['The Shattered God','ShatteredGod','#f778da',19]};
const OFF={Guardian:-56,InfernalKing:-58,FrostQueen:-58,ShatteredGod:-66};
let G,man=null,news=[],stage=null,frame=null,live=[];

// ---- sound. Nothing plays until you ask for it
let ac=null,out,on=false,tune=null,want='',buf={};
const load=n=>buf[n]||(buf[n]=grab('sound/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)));
const play=(n,v=1,rate=1)=>{if(!on||!ac)return;load(n).then(b=>{if(!on)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(out);s.start()}).catch(()=>{})};
const music=(n,v=.5)=>{want=n;if(!ac)return;if(tune&&tune.n==n&&on)return;if(tune){const o=tune;o.g.gain.setTargetAtTime(0,ac.currentTime,.35);setTimeout(()=>o.s.stop(),1800);tune=null}if(!on||!n)return;load('Music_'+n).then(b=>{if(want!=n||!on||tune)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.03;s.loopEnd=b.duration-.04;g.gain.value=0;g.gain.setTargetAtTime(v,ac.currentTime,.6);s.connect(g).connect(out);s.start();tune={n,s,g}}).catch(()=>{})};
$('#sound').onclick=()=>{on=!on;if(on&&!ac){ac=new(window.AudioContext||webkitAudioContext);out=ac.createGain();out.gain.value=.45;out.connect(ac.destination)}if(on)ac.resume();else if(tune){tune.s.stop();tune=null}const b=$('#sound');b.setAttribute('aria-pressed',on);b.textContent=on?'Sound on':'Sound off';if(on)music(want||'MainMenu')};
document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()});

// ---- moving pictures, drawn only while they are on screen
const seen=new WeakMap,eye=new IntersectionObserver(e=>e.forEach(x=>seen.set(x.target,x.isIntersecting)),{rootMargin:'60px'});
const strip=(c,src,w,h,n,fps,from=0)=>{c.width=w;c.height=h;eye.observe(c);const im=img(src),a={c,from,n,fps,t0:rnd(0,3),once:0,draw(t){if(!ok(im)||!seen.get(c))return;const k=(t-a.t0)*a.fps|0;if(a.once&&k>=a.n){a.once();return}const f=a.from+(a.once?k:((k%a.n)+a.n)%a.n);if(f===a.f)return;a.f=f;const g=c.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(im,f*w,0,w,h,0,0,w,h)}};live.push(a);return a};
const beast=(c,k)=>{const[w,h,cut]=G.foes[k],a=strip(c,`art/${k}.png`,w,h,cut[0][1],cut[0][2]);c.style.width=w*2+'px';c.style.height=h*2+'px';c.style.marginBlock=(150-h*2)/2+'px';const go=(i,next)=>{a.from=cut[i][0];a.n=cut[i][1];a.fps=cut[i][2];a.t0=performance.now()/1000;a.f=-1;a.once=next||0};a.hit=()=>{if(a.once)return;go(2,()=>go(3,()=>{a.once=()=>{};setTimeout(()=>go(0),900)}))};return a};
const clock=ms=>{const t=ms/1000;if(frame)frame(t);if(stage)stage.tick(t);for(const a of live)a.draw(t);requestAnimationFrame(clock)};

// ---- the castle from the game's own menu, layer by layer
const castle=cv=>{const g=cv.getContext('2d'),L=G.scene.map(l=>({n:l[0],w:l[1],h:l[2],k:l[3],f:l[4],at:l[5],g:l[6],im:img(`scene/${l[0]}.png`),o:l[5].map(()=>l[6].includes('Phase')?rnd(0,9):0)}));
 let W=640,X=0,star=4,st=-1,sa=[0,0],gl=3,last=-1,drawn=0;eye.observe(cv);
 const fit=()=>{const r=cv.parentNode.getBoundingClientRect(),d=devicePixelRatio||1,s=Math.ceil(Math.max(r.height/360,r.width/960)*d)/d;W=Math.min(960,Math.ceil(r.width/s));cv.width=W;cv.height=360;cv.style.width=W*s+'px';cv.style.height=360*s+'px';X=Math.max(-160,Math.min(800-W,(W<420?452:320)-W/2));g.imageSmoothingEnabled=false;last=-1;drawn=0};
 const slide=(t,k)=>t.includes('CloudFar')?-k/6|0:t.includes('CloudNear')?-k/4|0:t.includes('FogFar')?k/5|0:t.includes('FogMid')?-k/3|0:t.includes('FogNear')?k/2|0:0;
 fit();const o=()=>cv.isConnected?fit():removeEventListener('resize',o);addEventListener('resize',o);
 return t=>{const k=t*12|0;if(k==last||!seen.get(cv)||still&&drawn>40)return;last=k;drawn++;g.clearRect(0,0,W,360);for(const l of L){if(!ok(l.im))continue;l.at.forEach((p,i)=>{let[x,y]=p,f=l.k>1?((t+l.o[i])*l.f|0)%l.k:0;
  if(l.g.includes('Scroll')){const s=((x+160+slide(l.g,k))%1920+1920)%1920;x=s-160;if(x>800)x-=1920}
  else if(l.g.includes('Bob')){if((k+l.n.charCodeAt(l.n.length-1)*17)%48<24)y--}
  else if(l.g.includes('Bat')){x+=Math.sin(t*.31+i*.4)*46+Math.sin(t*.9+i)*6|0;y+=Math.sin(t*.7+i*1.3)*9|0}
  else if(l.g.includes('ShootingStar')){if(st<0){if(t<star)return;st=t;sa=[150+Math.random()*270|0,8+Math.random()*32|0]}f=(t-st)*l.f|0;if(f>=l.k){st=-1;star=t+9+Math.random()*14;return}[x,y]=sa}
  else if(l.g.includes('Glint')){if(t<gl)return;f=(t-gl)*l.f|0;if(f>=l.k){gl=t+6+Math.random()*5;return}}
  x-=Math.round(X);if(x<W&&x+l.w>0)g.drawImage(l.im,f*l.w,0,l.w,l.h,x,y,l.w,l.h)})}}};

// ---- a room of the game, and its boss scenes, read from the game's own scene scripts
class Stage{
 constructor(el,r){this.r=r;this.el=el;this.cv=$('canvas',el);this.g=this.cv.getContext('2d');this.box=$('.say',el);this.nm=$('.name',el);this.B=r.base;this.room=0;this.reset();this.air=Array.from({length:46},()=>[rnd(0,832),rnd(0,544),rnd(.4,1.4),rnd(0,9)]);
  this.fit();this.rs=()=>this.fit();addEventListener('resize',this.rs);this.box.onclick=()=>this.next();this.last=0}
 fit(){const w=this.el.clientWidth;this.W=w<560?380:640;this.cv.width=this.W;this.cv.height=360}
 reset(){this.fx=[];this.boss=true;this.roar=0;this.hero=[0,122];this.goal=null;this.cam=[0,-24,1.08];this.to=[0,-24,1.08,2];this.dark=0;this.dk=[0,1];this.fl=0;this.sh=0;this.bars=0;this.run=null;this.line=null;this.box.hidden=true;this.nm.hidden=true}
 leave(){removeEventListener('resize',this.rs);this.run=null}
 start(which){this.reset();this.room=0;this.run=G.scenes[this.r.b][which].split('|').map(s=>s.split(' '));this.at=0;this.until=0;this.which=which;this.el.dispatchEvent(new CustomEvent('scene',{detail:true}));if(which=='i'){this.boss=false;this.hero=[0,205]}else{this.boss=false;this.hero=[0,150]}}
 stop(){const w=this.which;this.reset();if(w=='o')this.boss=true;this.el.dispatchEvent(new CustomEvent('scene',{detail:false}));music(this.r.mu)}
 next(){const l=this.line;if(!l)return;if(l.n<l.t.length)l.n=l.t.length;else this.line=null}
 spawn(n,x,y,d,lay,loop){this.fx.push({n,x:+x,y:+y,d:+d,lay,t:this.now,loop:loop||n.includes('Kneel')})}
 step(){while(this.run&&this.now>=this.until&&!this.line){const[o,...a]=this.run[this.at++]||['end'];
  if(o=='wait'){this.until=this.now+ +a[0]}
  else if(o=='quiet')music('');
  else if(o=='cam')this.to=[+a[0],+a[1],+a[2],+a[3]];
  else if(o=='walk')this.goal=[+a[0],+a[1]];
  else if(o=='dark')this.dk=[+a[0],+a[1]];
  else if(o=='flash')this.fl=still?0:Math.min(1,+a[0]);
  else if(o=='shake')this.sh=still?0:+a[0];
  else if(o=='snd')play(a[0],+a[1]);
  else if(o=='fx')this.spawn(...a);
  else if(o=='loop')this.spawn(a[0],a[1],a[2],a[3],a[4],1);
  else if(o=='clear')this.fx=this.fx.filter(f=>f.lay!='body'&&f.d==0);
  else if(o=='show')this.boss=true;
  else if(o=='roar'){this.roar=this.now;play(this.r.b+'_Roar');music(this.r.b,.55)}
  else if(o=='title')this.title(this.r.bn,this.r.bt);
  else if(o=='card')this.title(a[0].replaceAll('_',' '),a[1].replaceAll('_',' '));
  else if(o=='hush'){this.box.hidden=true}
  else if(o=='say'){const[w,t,s]=G.lines[a[0]],p=SAY[w];this.line={t,n:0,w:p,s,at:this.now,v:-9,done:0};this.to=w=='K'?[this.hero[0],this.hero[1]+4,1.5,6]:[0,-34,1.35,6];if(s)this.sh=still?0:4;const b=this.box;b.hidden=false;b.className='say'+(w=='K'?' k':'')+(s?' loud':'');b.style.setProperty('--s',p[2]);b.style.setProperty('--p',`url(${PATH(`fx/Face_${p[1]}.png`)})`);$('b',b).textContent=p[0];$('span',b).textContent='\u00a0'}
  else if(o=='end'){this.stop();return}}}
 title(a,b){$('b',this.nm).textContent=a;$('span',this.nm).textContent=b.toUpperCase();this.nm.hidden=false;clearTimeout(this.tt);this.tt=setTimeout(()=>this.nm.hidden=true,3000)}
 talk(dt){const l=this.line;if(!l)return;const was=l.n|0;l.n=Math.min(l.t.length,l.n+dt*l.w[3]*1.15);const n=l.n|0,i=$('i',this.box);if(n!=was){$('span',this.box).textContent=l.t.slice(0,n);if(n-l.v>=3&&/\w/.test(l.t[n-1])){l.v=n;play(`Voice_${l.w[1]}_0${1+Math.random()*G.voices[l.w[1]]|0}`,l.s?.95:.7,rnd(.94,1.07))}i.style.backgroundPosition=`${[0,50,l.s?100:50,0][(this.now*9|0)%4]}% 0`}
  if(n>=l.t.length){if(!l.done){l.done=this.now;i.style.backgroundPosition='0 0'}if(this.now-l.done>1.5+l.t.length*.028)this.line=null}}
 book(n,x,y,t,loop,hold){const f=G.fx[n];if(!f)return true;const im=img(`fx/${n}.png`),[w,h,c,fps]=f;let k=t*fps|0;if(!loop&&k>=c){if(!hold)return false;k=c-1}k%=c;if(ok(im))this.g.drawImage(im,k*w,0,w,h,Math.round(x-w/2),Math.round(y-h/2),w,h);return true}
 tick(t){const dt=Math.min(.05,t-this.last);this.last=t;this.now=t;if(!this.cv.isConnected||still&&!this.run&&this.shown>90)return;this.shown=(this.shown||0)+1;
  if(this.run){this.talk(dt);this.step()}const g=this.g,W=this.W,[bx,by]=this.B,ease=(a,b,s)=>a+(b-a)*(1-Math.exp(-s*dt)),big=this.r.k=='Court'?[1024,704]:[832,544];
  for(let i=0;i<3;i++)this.cam[i]=ease(this.cam[i],this.to[i],this.to[3]);
  let moving=false;if(this.goal){const dx=this.goal[0]-this.hero[0],dy=this.goal[1]-this.hero[1],d=Math.hypot(dx,dy),s=82*dt;if(d<=s){this.hero=this.goal;this.goal=null}else{this.hero=[this.hero[0]+dx/d*s,this.hero[1]+dy/d*s];moving=true}}
  this.dark=ease(this.dark,this.dk[0],this.dk[1]*2.5);this.fl=Math.max(0,this.fl-dt*1.6);this.sh*=Math.exp(-dt*5);this.bars=ease(this.bars,this.run?1:0,5);
  const z=this.cam[2],hw=W/2/z,hh=180/z,cx=Math.max(hw,Math.min(big[0]-hw,bx+this.cam[0]))+rnd(-1,1)*this.sh,cy=Math.max(hh,Math.min(big[1]-hh,by+this.cam[1]))+rnd(-1,1)*this.sh;
  g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#04040c';g.fillRect(0,0,W,360);g.setTransform(z,0,0,z,W/2-cx*z,180-cy*z);
  const key=this.r.k+this.room,bg=img(`fx/room_${key}.png`);if(ok(bg))g.drawImage(bg,0,0);
  G.rooms[key].forEach(([n,x,y],i)=>{const[w,h,c,fps]=G.fx[n],im=img(`fx/${n}.png`);if(ok(im))g.drawImage(im,(((t+i*.37)*fps|0)%c)*w,0,w,h,x,y,w,h)});
  const lay=L=>{this.fx=this.fx.filter(f=>{if(f.lay!=L)return true;const age=t-f.t;if(f.d>0&&age>f.d&&!f.loop)return false;return this.book(f.n,bx+f.x,by+f.y,age,f.loop,f.d>0)})};
  lay('floor');
  if(this.room==0){if(this.boss){this.book('ShadowBoss',bx,by,0,1);const y=by+OFF[this.r.b];if(!this.roar||!this.book(this.r.b+'_Roar',bx,y,t-this.roar,0,0)){this.roar=0;this.book(this.r.b+'_Stand',bx,y,t,1)}}}
  lay('body');if(this.room==0||!this.run)this.book(moving?'Knight_RunN':'Knight_IdleN',bx+this.hero[0],by+this.hero[1]-18,t,1);lay('top');
  g.fillStyle=this.r.air;for(const p of this.air){p[1]+=(this.r.up?-1:this.r.k=='Frozen'?1:-.25)*p[2]*26*dt;p[0]+=Math.sin(t*.8+p[3])*10*dt;if(p[1]<90)p[1]=big[1]-34;if(p[1]>big[1]-30)p[1]=92;g.globalAlpha=.25+.6*Math.abs(Math.sin(t*1.3+p[3]));g.fillRect(p[0]*big[0]/832|0,p[1]|0,p[2]>1?2:1,p[2]>1?2:1)}g.globalAlpha=1;
  g.setTransform(1,0,0,1,0,0);if(this.dark>.01){g.fillStyle=`rgba(6,6,20,${this.dark})`;g.fillRect(0,0,W,360)}if(this.fl>.01){g.fillStyle=`rgba(236,230,250,${this.fl*.8})`;g.fillRect(0,0,W,360)}
  if(this.bars>.01){g.fillStyle='#04040c';const b=34*this.bars;g.fillRect(0,0,W,b);g.fillRect(0,360-b,W,b)}}
}

// ---- the same rules that build a dungeon in the game
const roll=()=>{const g=Array(49).fill(0),nb=(i,s)=>[i>=7?i-7:-1,i%7<6?i+1:-1,i<42?i+7:-1,i%7?i-1:-1][s],crowd=i=>[0,1,2,3].filter(s=>nb(i,s)>=0&&g[nb(i,s)]).length,rooms=[24];g[24]=1;
 for(let n=0;rooms.length<10&&n<500;n++){const j=nb(rooms[Math.random()*rooms.length|0],Math.random()*4|0);if(j>=0&&!g[j]&&(crowd(j)<2||n>300)){g[j]=2;rooms.push(j)}}
 const D={24:0},q=[24];for(let h=0;h<q.length;h++)for(let s=0;s<4;s++){const j=nb(q[h],s);if(j>=0&&g[j]&&D[j]==null){D[j]=D[q[h]]+1;q.push(j)}}
 const end=q[q.length-1];g[end]=5;for(let s=0;s<4;s++){const j=nb(end,s);if(j>=0&&D[j]==D[end]-1&&g[j]==2){g[j]=4;break}}
 for(const k of[3,6,7]){const f=rooms.filter(r=>g[r]==2).sort((a,b)=>crowd(a)-crowd(b));if(f.length)g[f[0]]=k}return{g,D,nb}};
const KIND={1:['Start','#e6ecfa'],2:['Fight','#5a6aa6'],3:['Healing spring','#5fd068'],4:['Elite','#ff8656'],5:['Boss','#f05cd0'],6:['Treasure','#ffd160'],7:['Trader','#c78bff']};
const drawMap=(c,m)=>{const g=c.getContext('2d'),t0=performance.now();c.width=322;c.height=238;const f=()=>{const k=still?99:(performance.now()-t0)/90;g.clearRect(0,0,322,238);for(let i=0;i<49;i++)if(m.g[i]&&m.D[i]*1.6<k){const x=i%7*46+4,y=(i/7|0)*34+4;g.fillStyle='#33406c';if(m.g[i+1]&&i%7<6)g.fillRect(x+36,y+10,12,6);if(m.g[i+7])g.fillRect(x+16,y+24,6,12)}
 for(let i=0;i<49;i++)if(m.g[i]&&m.D[i]*1.6<k){const x=i%7*46+4,y=(i/7|0)*34+4;g.fillStyle='#090a1e';g.fillRect(x-1,y-1,40,28);g.fillStyle=KIND[m.g[i]][1];g.fillRect(x,y,38,26);g.fillStyle='#0003';g.fillRect(x,y+20,38,6)}if(k<20&&c.isConnected)requestAnimationFrame(f)};f()};

// ---- pages
const slotName=s=>({Helm:'Helmet',Chest:'Armor',Boots:'Boots',Charm:'Charm',Special:'Ability (Q)',Ultimate:'Ultimate (R)'})[s]||'Weapon',ico=i=>`<i class="ico" style="background-position:${-(i%18)*24}px ${-(i/18|0)*24}px"></i>`;
const STAT={Health:['health',0],Armor:['armor',0],Damage:['damage',1],Crit:['critical chance',1],Speed:['speed',1],Leech:['life steal',1],Cooldown:['shorter cooldowns',1],Coins:['coins found',1]},WHERE={Depths:'depths',Frozen:'frozen',Void:'void'};
const getBtn=()=>man?`<a class="btn" href="${encodeURI(man.setup||man.url)}">Download for Windows</a>`:`<a class="btn" aria-disabled="true" role="link">First release soon</a>`;
const card=i=>{const[n,r,s,b,w,st]=G.items[i];return`${ico(i)}<h2>${n}</h2><small>${RARE[r][0]} ${slotName(s).toLowerCase()}</small><p>${b}</p>${Object.keys(st).length?`<ul>${Object.entries(st).map(([k,v])=>`<li>+${STAT[k][1]?Math.round(v*100)+'%':v} ${STAT[k][0]}</li>`).join('')}</ul>`:''}${w?`<em>Found only in ${R[WHERE[w]].n.replace('The','the')}</em>`:''}`};
const beasts=(L,mini)=>`<ul class="beasts${mini?' mini':''}">${L.map(([k,r])=>`<li><button type="button" id="foe-${k}" data-k="${k}" style="--c:${R[r].c}"><canvas aria-hidden="true"></canvas><b>${FOE[k][0]}</b><small>${FOE[k][1]} health</small><span>${FOE[k][2]}</span></button></li>`).join('')}</ul>`;
const wake=root=>$$('[data-k]',root).forEach(b=>{const a=beast($('canvas',b),b.dataset.k);b.onclick=()=>a.hit()});
const chips=(id,L,now,pick)=>{const d=$(id);d.innerHTML=L.map(([v,t])=>`<button type="button" class="key" aria-pressed="${v===now}">${t}</button>`).join('');$$('button',d).forEach((b,i)=>b.onclick=()=>{$$('button',d).forEach(x=>x.setAttribute('aria-pressed',x==b));pick(L[i][0])})};
const P={
 home(){main.innerHTML=`<section class="hero"><canvas id="scene" aria-hidden="true"></canvas><div class="lead"><h1><img src="${PATH('art/logo.png')}" width="408" height="159" alt="Shattered Realms"></h1><p>One knight, four broken worlds, and something at the bottom that wants its pieces back.</p>${getBtn()}<small>${man?`Version ${man.version}, Windows 10 and 11`:'For Windows 10 and 11'}</small></div></section>
 <section class="doors" aria-label="The four realms">${Object.entries(R).map(([k,r])=>`<a href="#/realm/${k}" style="--c:${r.c};--f:url(${PATH(`art/floor${r.f}.png`)})"><span class="bg"></span><canvas data-b="${r.b}" aria-hidden="true"></canvas><h2>${r.n}</h2></a>`).join('')}</section>
 <section class="wrap pad two"><div><h2>The map is never the same twice</h2><p>Each time you walk through a gate, ten rooms grow out of the dark. One hides a spring, one a trader, one a room full of chests. The boss always waits in the deepest one. This is what the game builds:</p><button type="button" class="key" id="again">Roll another map</button></div><div><canvas id="map" role="img" aria-label="A randomly built dungeon map"></canvas><div class="legend">${Object.values(KIND).map(k=>`<span><i style="--k:${k[1]}"></i>${k[0]}</span>`).join('')}</div></div></section>
 ${news[0]?`<section class="last"><div class="wrap pad"><h2>${news[0].title}</h2><p style="margin:10px 0 20px">Version ${news[0].version}. ${news[0].notes[0]}.</p><a href="#/news">Everything that changed</a></div></section>`:''}`;
 frame=castle($('#scene'));$$('[data-b]').forEach(c=>{const n=c.dataset.b+'_Stand',f=G.fx[n];strip(c,`fx/${n}.png`,...f)});drawMap($('#map'),roll());$('#again').onclick=()=>drawMap($('#map'),roll());music('MainMenu');return'Shattered Realms'},
 realm(k){const r=R[k]||R.sanctuary;main.style.setProperty('--c',r.c);main.innerHTML=`<div class="wrap"><nav class="tabs" aria-label="Realms">${Object.entries(R).map(([q,x])=>`<a href="#/realm/${q}" style="--c:${x.c}"${x==r?' aria-current="page"':''}>${x.n.replace('The ','')}</a>`).join('')}</nav></div>
 <div class="stage"><canvas role="img" aria-label="${r.bn} in ${r.n}"></canvas><div class="name" hidden><b></b><span></span></div><button type="button" class="say" hidden aria-live="polite"><i></i><div><b></b><span></span></div></button></div>
 <div class="wrap"><div class="ctl"><button type="button" class="key" id="in">Watch ${r.he} entrance</button><button type="button" class="key" id="outro">Watch ${r.he} farewell</button><button type="button" class="key" id="stop" hidden>Skip</button><span class="gap"></span>${r.rooms.length>1?`<div class="chips" id="rooms"></div>`:''}</div>
 <div class="about pad" style="padding-top:22px"><div><h1>${r.n}</h1><p>${r.t}</p>${r.loot?`<h2 style="margin-top:34px">Found only here</h2><div class="cells" id="loot"></div><p id="lootsay" aria-live="polite" style="margin-top:14px;min-height:3em;color:var(--dim)">Pick one to see what it is.</p>`:''}</div><div><h2>Who lives here</h2>${beasts(r.foes.map(f=>[f,k]),1)}</div></div></div>`;
 const el=$('.stage');stage=new Stage(el,r);if(r.rooms.length>1)chips('#rooms',r.rooms.map((n,i)=>[i,n]),0,i=>{if(stage.run)stage.stop();stage.room=i;stage.shown=0});$('#in').onclick=()=>stage.start('i');$('#outro').onclick=()=>stage.start('o');$('#stop').onclick=()=>stage.stop();
 el.addEventListener('scene',e=>{$('#stop').hidden=!e.detail;$('#in').hidden=$('#outro').hidden=e.detail;const c=$('#rooms');if(c){c.hidden=e.detail;if(e.detail)$$('button',c).forEach((b,i)=>b.setAttribute('aria-pressed',i==0))}});
 if(r.loot){const L=G.items.map((a,i)=>[a,i]).filter(x=>x[0][4]==r.loot);$('#loot').innerHTML=L.map(([a,i])=>`<button type="button" aria-label="${a[0]}" style="--r:${RARE[a[1]][1]}">${ico(i)}</button>`).join('');$$('#loot button').forEach((b,j)=>b.onclick=()=>{const a=L[j][0];$('#lootsay').textContent=`${a[0]}. ${RARE[a[1]][0]} ${slotName(a[2]).toLowerCase()}. ${a[3]}`})}
 wake(main);music(r.mu);return r.n},
 monsters(){main.innerHTML=`<div class="wrap pad"><div class="head"><div><h1>Monsters</h1><p>Hit one. They don't mind, they come back.</p></div><div class="chips" id="who"></div></div><div id="list"></div></div>`;const all=Object.entries(R).flatMap(([k,r])=>r.foes.map(f=>[f,k])),show=v=>{live=[];$('#list').innerHTML=beasts(all.filter(x=>!v||x[1]==v));wake($('#list'))};chips('#who',[['','Everyone'],...Object.entries(R).map(([k,r])=>[k,r.n.replace('The ','')])],'',show);show('');return'Monsters'},
 treasure(){main.innerHTML=`<div class="wrap pad"><div class="head"><div><h1>Treasure</h1><p>All ${G.items.length} things you can find, wear, swing or cast.</p></div></div><div class="find"><div><input type="search" id="q" placeholder="Search by name" aria-label="Search treasure by name"></div><div id="ty"></div><div id="ra"></div><div id="wh"></div></div><div class="hoard"><div class="cells" id="cells"></div><aside class="card" id="card" aria-live="polite"></aside></div></div>`;
 let q='',ty='',ra='',wh='',pick=G.items.findIndex(a=>a[0]=='Blade of the Shattered');const TY={Weapons:s=>slotName(s)=='Weapon',Armor:s=>['Helm','Chest','Boots'].includes(s),Charms:s=>s=='Charm',Abilities:s=>s=='Special'||s=='Ultimate'};
 const see=i=>{pick=i;const c=$('#card');c.innerHTML=card(i);c.style.setProperty('--r',RARE[G.items[i][1]][1]);$$('#cells button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i))},list=()=>{const L=G.items.map((a,i)=>[a,i]).filter(([a])=>(!q||a[0].toLowerCase().includes(q))&&(!ty||TY[ty](a[2]))&&(ra===''||a[1]==ra)&&(!wh||a[4]==wh));$('#cells').innerHTML=L.map(([a,i])=>`<button type="button" data-i="${i}" id="item-${i}" aria-label="${a[0]}" style="--r:${RARE[a[1]][1]}">${ico(i)}</button>`).join('')||`<p class="none">Nothing by that name down here.</p>`;$('#cells').style.display=L.length?'':'block';$$('#cells button').forEach(b=>{b.onclick=b.onfocus=()=>see(+b.dataset.i);b.onmouseenter=()=>see(+b.dataset.i)});if(L.length)see(L.some(x=>x[1]==pick)?pick:L[0][1])};
 $('#q').oninput=e=>{q=e.target.value.trim().toLowerCase();list()};chips('#ty',[['','Everything'],...Object.keys(TY).map(k=>[k,k])],'',v=>{ty=v;list()});chips('#ra',[['','Any rarity'],...RARE.map((r,i)=>[i,r[0]])],'',v=>{ra=v;list()});chips('#wh',[['','Any realm'],...Object.entries(WHERE).map(([k,v])=>[k,R[v].n.replace('The ','')])],'',v=>{wh=v;list()});list();return'Treasure'},
 news(){main.innerHTML=`<div class="wrap pad"><h1 style="margin-bottom:26px">Updates</h1><div id="posts"></div></div>`;for(const n of news){const a=document.createElement('article');a.className='post';a.innerHTML='<div><b></b><br><time></time></div><div><h2></h2><ul></ul></div>';$('b',a).textContent='Version '+n.version;$('time',a).textContent=n.date;$('h2',a).textContent=n.title;for(const x of n.notes){const l=document.createElement('li');l.textContent=x;$('ul',a).append(l)}$('#posts').append(a)}if(!news.length)$('#posts').textContent='The update notes could not be loaded. Try again in a moment.';return'Updates'},
 download(){const mb=n=>Math.round(n/1048576)+' MB';main.innerHTML=`<div class="wrap pad get"><div><h1>Download</h1>${getBtn()}<p>${man?`Version ${man.version}. The installer is small and fetches the game (${mb(man.size)}) by itself.`:'The first public version is on its way. This button wakes up the moment it is out.'}</p>
 <h2>How to install</h2><ol><li>Download the installer and open it.</li><li>Press Install. The game goes into its own folder, with an icon on your desktop if you want one.</li><li>Press Play.</li></ol>
 <h2>Updates come by themselves</h2><p>The launcher looks for a new version whenever you start the game, installs it and keeps your save. No internet? You just play the version you have.</p>
 <h2>If Windows asks</h2><p>Windows may say it doesn't know the maker yet. That is normal for a small game that isn't signed by a company. If you trust this page, choose More info, then Run anyway.</p>${man&&man.launcher?`<p style="margin-top:14px">To be sure the installer is the real one, compare its SHA-256:<br><code>${man.launcher.sha256}</code></p>`:''}</div>
 <div><h2 style="margin-top:0">What you need</h2><table><tr><th>System</th><td>Windows 10 or 11, 64-bit</td></tr><tr><th>Graphics</th><td>A card that runs DirectX 12</td></tr><tr><th>Space</th><td>${man?mb(man.unpacked+man.size)+' while installing, '+mb(man.unpacked)+' after':'About 1 GB while installing'}</td></tr></table>
 <h2>Controls</h2><table><tr><th>Do this</th><th>Keyboard</th><th>Controller</th></tr>${[['Move','WASD or arrows','Left stick'],['Aim','Mouse','Right stick'],['Attack','Left click','RT or X'],['Heavy attack','Right click','LT'],['Ability','Q','LB'],['Ultimate','R','RB'],['Dodge','Space','B'],['Use','E','A'],['Inventory','Tab or I','View'],['Pause','Esc','Menu']].map(r=>`<tr><td>${r.join('</td><td>')}</td></tr>`).join('')}</table></div></div>`;return'Download'}};
let first=true;
const go=()=>{const[,p='',a='']=location.hash.split('/');if(location.hash&&!location.hash.startsWith('#/'))return;if(stage)stage.leave();stage=null;frame=null;live=[];main.removeAttribute('style');const t=(P[p]||P.home)(a);document.title=t=='Shattered Realms'?t:t+' | Shattered Realms';$$('#bar nav a').forEach(x=>{const h=x.dataset.n||x.hash.slice(2);h==p?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});if(!first){scrollTo(0,0);main.focus({preventScroll:true})}first=false};
addEventListener('click',e=>{const a=e.target.closest('[aria-disabled=true]');if(a)e.preventDefault()});
const get=u=>grab(u).then(r=>r.json());
Promise.all([get('game.json'),get('manifest.json').catch(()=>null),get('news.json').catch(()=>[])]).then(([g,m,n])=>{G=g;man=m;news=n;addEventListener('hashchange',go);go();requestAnimationFrame(clock)}).catch(()=>{main.innerHTML='<div class="wrap pad"><h1>The castle is dark</h1><p style="margin-top:14px">Part of the page did not arrive. Reload it to try again.</p></div>'});
}
