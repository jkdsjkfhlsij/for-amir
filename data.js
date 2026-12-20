// =========================================================
//  DATA.JS — все тексты, имена и настройки вашей игры
// =========================================================

const CONFIG = {
    boyName: "Имя парня",        // <-- замените на имя парня
    girlName: "Ваше имя",        // <-- замените на своё имя

    unlockDate: null,
    totalPoints: 5,

    photos: [
        "photo1.jpg",
        "photo2.jpg",
        "photo3.jpg",
        "photo4.jpg",
        "photo5.jpg"
    ],

    audio: [
        "voice1.mp3",
        "voice2.mp3",
        "voice3.mp3",
        "voice4.mp3",
        "voice5.mp3"
    ]
};

const MAPS = [
    {
        title: "Поляна воспоминаний",
        subtitle: "Карта 1 — где всё начиналось",
        images: ["map.jpg.jpg", "map.jpg", "map.png", "map.jpeg"]
    },
    {
        title: "Тихий зимний берег",
        subtitle: "Карта 2 — ещё больше тепла",
        images: ["map2.jpg", "map2.png", "map2.jpeg", "map.jpg.jpg"]
    },
    {
        title: "Главная площадь",
        subtitle: "Карта 3 — самый главный подарок 🎂",
        images: ["map3.jpg", "map3.png", "map3.jpeg", "map.jpg.jpg"]
    }
];

const STORIES = [
    // === СЕРДЕЧКО 1 (Карта 1, мини-игра: найди пару) ===
    {
        title: "Наша первая встреча",
        dialog: [
            "Помнишь, как всё начиналось?",
            "Я до сих пор помню тот день... и твою улыбку.",
            "Давай найдём одинаковые карточки — как мы нашли друг друга среди всех ✨"
        ],
        miniGame: "memory",
        photo: CONFIG.photos[0],
        audio: CONFIG.audio[0]
    },

    // === СЕРДЕЧКО 2 (Карта 1, мини-игра: угадайка) ===
    {
        title: "Наше первое свидание",
        dialog: [
            "А помнишь наше первое свидание?",
            "Я так волновалась... а ты был таким милым.",
            "Проверим, насколько хорошо ты помнишь детали?"
        ],
        miniGame: "quiz",
        photo: CONFIG.photos[1],
        audio: CONFIG.audio[1]
    },

    // === СЕРДЕЧКО 3 (Карта 2, пятнашки) ===
    {
        title: "Наш первый совместный Новый год",
        dialog: [
            "Снег за окном, гирлянды, мандарины...",
            "И ты рядом. Лучше подарка не бывает.",
            "Собери нашу фотографию — как мы собирали моменты вместе 🧩"
        ],
        miniGame: "puzzle",
        photo: CONFIG.photos[2],
        audio: CONFIG.audio[2]
    },

    // === СЕРДЕЧКО 4 (Карта 2, кликер) ===
    {
        title: "Наше самое смешное воспоминание",
        dialog: [
            "А помнишь, как мы тогда... ну, ты понял 😄",
            "До сих пор смеюсь, когда вспоминаю!",
            "Собери подарок на скорость — как мы собирали наши приключения 🎁"
        ],
        miniGame: "clicker",
        photo: CONFIG.photos[3],
        audio: CONFIG.audio[3]
    },

    // === СЕРДЕЧКО 5 (Карта 2, снежинки) ===
    {
        title: "Почему я тебя люблю",
        dialog: [
            "Знаешь, за что я тебя люблю?",
            "За то, что с тобой даже обычный день становится особенным.",
            "За твою доброту, смех и то, как ты обнимаешь меня по утрам ❤️",
            "Поймай эти сердечки — каждое из них — это я."
        ],
        miniGame: "snowflakes",
        photo: CONFIG.photos[4],
        audio: CONFIG.audio[4]
    }
];

const QUIZ = [
    {
        question: "Где мы встретились в первый раз?",
        answers: ["В кафе", "В университете", "У друзей"],
        correct: 1
    },
    {
        question: "Какой мой любимый цвет?",
        answers: ["Синий", "Красный", "Зелёный"],
        correct: 0
    },
    {
        question: "Что я люблю на завтрак?",
        answers: ["Овсянку", "Блины", "Яичницу"],
        correct: 1
    },
    {
        question: "Какую песню мы слушаем чаще всего?",
        answers: ["Наша песня", "Классика рока", "Поп"],
        correct: 0
    },
    {
        question: "Куда мы мечтаем поехать вместе?",
        answers: ["В горы", "К морю", "В Париж"],
        correct: 2
    }
];

const NOTES = [
    { map: 0, x: 380, y: 420, text: "Ты — моё самое тёплое зимнее чудо ❄️" },
    { map: 0, x: 520, y: 600, text: "С тобой даже снег кажется сладким 🍬" },

    { map: 1, x: 430, y: 260, text: "Я обожаю твою улыбку, когда ты смеёшься 😊" },
    { map: 1, x: 620, y: 460, text: "Спасибо, что всегда рядом 💗" },
    { map: 1, x: 320, y: 620, text: "С тобой каждый день — маленький праздник ✨" },

    { map: 2, x: 500, y: 300, text: "С Днём Рождения, мой любимый! 🎂" }
];

const LETTER = {
    title: "С Днём Рождения, любимый ❤️",
    body:
        "Сегодня особенный день — день, когда появился ты.\n\n" +
        "Спасибо тебе за каждый наш день: за смех до слёз, за тёплые вечера, " +
        "за то, что ты всегда рядом — и когда легко, и когда сложно.\n\n" +
        "Ты делаешь меня лучше. Ты делаешь мой мир теплее.\n\n" +
        "Я желаю тебе всего самого светлого, самого доброго и самого настоящего. " +
        "Пусть этот год принесёт тебе столько счастья, сколько звёзд на зимнем небе.\n\n" +
        "Я люблю тебя. Сегодня, завтра и всегда.\n\n" +
        "С любовью,\n" +
        "твоя " + CONFIG.girlName + " 💌"
};
const WORLD=1024;
const canvas=document.getElementById('gameCanvas');
const ctx=canvas.getContext('2d');
let W=innerWidth,H=innerHeight;
canvas.width=W;canvas.height=H;
let scale=1,offX=0,offY=0,time=0;

function loadImg(names){let i=0;const img=new Image();
  const next=()=>{if(i<names.length)img.src=names[i];};
  img.onerror=()=>{i++;next();};next();return img;}

const mapImgs = MAPS.map(m => loadImg(m.images));
const boyImg=loadImg(['boy.png','boy.png.png','boy (1).png','boy (1).png.png','boy.jpg','boy.jpg.jpg']);
const girlImg=loadImg(['girl.png','girl.png.png','girl (1).png','girl (1).png.png','girl.jpg','girl.jpg.jpg']);
const cat1Img=loadImg(['cat1.png','cat1.png.png','cat1 (1).png','cat1 (1).png.png','cat1.jpg','cat1.jpg.jpg']);
const cat2Img=loadImg(['cat2.png','cat2.png.png','cat2 (1).png','cat2 (1).png.png','cat2.jpg','cat2.jpg.jpg']);
const cat3Img=loadImg(['cat3.png','cat3.png.png','cat3 (1).png','cat3 (1).png.png','cat3.jpg','cat3.jpg.jpg']);
const cat4Img=loadImg(['cat4.png','cat4.png.png','cat4 (1).png','cat4 (1).png.png','cat4.jpg','cat4.jpg.jpg']);
const cat5Img=loadImg(['cat5.png','cat5.png.png','cat5 (1).png','kot.png','kot.png.png','cat.png','cat.png.png']);
const cakeImg=loadImg(['cake.png','cake.png.png','cake (1).png','cake (1).png.png','cake.jpg','cake.jpg.jpg']);
const sakuraImg=loadImg(['sakura.png','sakura.png.png','sakura (1).png','sakura (1).png.png','sakura.jpg','sakura.jpg.jpg']);

let cakeCanvas=null,sakuraCanvas=null;
function removeBg(img){
  if(!img.naturalWidth)return null;
  const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
  const x=c.getContext('2d');x.drawImage(img,0,0);
  const id=x.getImageData(0,0,c.width,c.height),d=id.data;
  const br=d[0],bg=d[1],bb=d[2];
  const light=br>220&&bg>220&&bb>220, dark=br<40&&bg<40&&bb<40;
  if(light||dark){const tol=35;
    for(let i=0;i<d.length;i+=4){
      if(Math.abs(d[i]-br)+Math.abs(d[i+1]-bg)+Math.abs(d[i+2]-bb)<tol*3)d[i+3]=0;
    }
  }
  x.putImageData(id,0,0);return c;
}
cakeImg.onload=function(){cakeCanvas=removeBg(cakeImg);};
sakuraImg.onload=function(){sakuraCanvas=removeBg(sakuraImg);};

let progress=0,cur=-1,dIdx=0,typing=false,tText='',fText='',tInt=null;
let currentMap=0,bannerTimer=null;
let candleMode=false,candlesBlown=0;

const boy={x:380,y:520,size:56,speed:3.2,name:CONFIG.boyName,wf:0,rot:0};
const girl={x:430,y:560,size:56,speed:2.7,name:CONFIG.girlName,wf:0,rot:0};

const obstacles=[
 {x:480,y:180,r:45},{x:920,y:180,r:45},{x:280,y:180,r:40},{x:130,y:430,r:40},{x:200,y:580,r:40},
 {x:900,y:480,r:40},{x:920,y:700,r:40},{x:170,y:160,r:95},{x:290,y:540,r:12},
 {x:240,y:340,r:10},{x:820,y:340,r:10},{x:870,y:620,r:10},{x:180,y:820,r:10},
 {x:650,y:520,r:75},{x:790,y:520,r:75},{x:500,y:850,r:85},{x:700,y:850,r:85},
 {x:400,y:70,r:15},{x:600,y:70,r:15},{x:800,y:70,r:15},{x:970,y:300,r:15},{x:970,y:500,r:15},
 {x:970,y:700,r:15},{x:400,y:960,r:15},{x:600,y:960,r:15},{x:800,y:960,r:15},
 {x:350,y:280,r:30},{x:920,y:880,r:40},{x:100,y:900,r:40}];

const ALL_POINTS=[
  {map:0,x:250,y:360,size:46,opened:false,index:0},
  {map:0,x:660,y:280,size:46,opened:false,index:1},
  {map:1,x:340,y:550,size:46,opened:false,index:2},
  {map:1,x:620,y:720,size:46,opened:false,index:3},
  {map:1,x:270,y:760,size:46,opened:false,index:4}
];

let mainGift={x:460,y:410,size:80,opened:false};

const cats=[
  {img:cat1Img,x:130,y:300,size:90,anim:'breathe'},
  {img:cat2Img,x:750,y:280,size:90,anim:'play'},
  {img:cat3Img,x:210,y:800,size:90,anim:'look'},
  {img:cat4Img,x:720,y:725,size:90,anim:'hop'},
  {img:cat5Img,x:330,y:520,size:72,anim:'follow',dir:1,wf:0}
];

const keys={};let jAct=false,jX=0,jY=0;
const snow=[];function initSnow(){snow.length=0;for(let i=0;i<40;i++)snow.push({x:Math.random()*W,y:Math.random()*H,sz:1.5+Math.random()*2.5,sp:0.5+Math.random()*1.2,dr:Math.random()*0.8-0.4,op:0.4+Math.random()*0.3});}initSnow();
const petals=[];function initPetals(){petals.length=0;for(let i=0;i<30;i++)petals.push({x:Math.random()*W,y:Math.random()*H,sz:4+Math.random()*5,sp:0.4+Math.random()*0.9,dr:Math.random()*1.4-0.7,rot:Math.random()*6.28,rotSp:Math.random()*0.04-0.02,op:0.5+Math.random()*0.4});}initPetals();
const hearts=[];function initHearts(){hearts.length=0;for(let i=0;i<6;i++)hearts.push({x:Math.random()*W,y:Math.random()*H,sz:16+Math.random()*8,sp:0.3+Math.random()*0.4,op:0.3+Math.random()*0.2,rot:Math.random()*6.28,emoji:['💕','🌸','💗'][i%3]});}initHearts();

const footprints=[];
const fxCanvas=document.getElementById('fxCanvas');
const fxCtx=fxCanvas?fxCanvas.getContext('2d'):null;
let fxParticles=[],fxConfetti=[],fxActive=false,fxTimer=0,fxBurstTimer=0;

function cam(){scale=Math.min(W,H)/WORLD;offX=(W-WORLD*scale)/2;offY=(H-WORLD*scale)/2;}
function scr(x,y){return{x:x*scale+offX,y:y*scale+offY};}
function dist(a,b,c,d){return Math.hypot(c-a,d-b);}
function hit(x,y,r){for(const o of obstacles)if(dist(x,y,o.x,o.y)<r+o.r)return true;return x-r<0||x+r>WORLD||y-r<0||y+r>WORLD;}

function resizeAll(){W=innerWidth;H=innerHeight;canvas.width=W;canvas.height=H;if(fxCanvas){fxCanvas.width=W;fxCanvas.height=H;}initSnow();initPetals();initHearts();}
window.addEventListener('resize',resizeAll);
if(fxCanvas){fxCanvas.width=W;fxCanvas.height=H;}

window.addEventListener('keydown',e=>{
  keys[e.key.toLowerCase()]=true;
  const k=e.key.toLowerCase();
  if(candleMode && (k===' '||k==='e'||k==='enter')){
    if(e.key===' '||e.key==='Enter')e.preventDefault();
    blowNextCandle();
  }else if(k==='e'){interact();}
});
window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});

const jB=document.getElementById('joystickBase'),jS=document.getElementById('joystickStick'),aB=document.getElementById('actionBtn');
jB.addEventListener('touchstart',e=>{jAct=true;jMove(e);});
jB.addEventListener('touchmove',jMove);
jB.addEventListener('touchend',()=>{jAct=false;jX=0;jY=0;jS.style.transform='translate(-50%,-50%)';});
function jMove(e){if(!jAct)return;const t=e.touches[0],r=jB.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=t.clientX-cx,dy=t.clientY-cy;const d=Math.hypot(dx,dy),m=r.width/2-25;if(d>m){dx=dx/d*m;dy=dy/d*m;}jX=dx/m;jY=dy/m;jS.style.transform=`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;}
aB.addEventListener('touchstart',()=>{if(candleMode)blowNextCandle();else interact();});
aB.addEventListener('click',()=>{if(candleMode)blowNextCandle();else interact();});

const noteToast=document.createElement('div');
noteToast.style.cssText='position:fixed;bottom:140px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(45,27,78,.96);border:3px solid #ffd700;border-radius:14px;padding:14px 24px;color:#fff;font-family:"VT323",monospace;font-size:22px;z-index:1200;opacity:0;pointer-events:none;transition:all .35s ease;box-shadow:0 0 24px rgba(255,215,0,.55);text-align:center;max-width:90vw;';
document.body.appendChild(noteToast);
let noteTimer=null;
function showNote(n){
  noteToast.textContent='✨ '+n.text+' ✨';
  noteToast.style.opacity='1';noteToast.style.transform='translateX(-50%) translateY(0)';
  clearTimeout(noteTimer);
  noteTimer=setTimeout(()=>{noteToast.style.opacity='0';noteToast.style.transform='translateX(-50%) translateY(20px)';},3600);
}

const navWrap=document.createElement('div');
navWrap.style.cssText='position:fixed;top:10px;right:10px;z-index:200;display:flex;gap:6px;';
MAPS.forEach((m,i)=>{
  const b=document.createElement('button');
  b.textContent=(i+1);b.title=m.title;
  b.style.cssText='width:34px;height:34px;border-radius:50%;border:2px solid #ffd700;background:rgba(45,27,78,.9);color:#ffd700;font-family:"Press Start 2P",cursive;font-size:11px;cursor:pointer;';
  b.onclick=()=>transitionToMap(i);
  navWrap.appendChild(b);
});
document.body.appendChild(navWrap);

function updateTopHUD(){
  const el=document.getElementById('progressText');
  if(el)el.textContent=`Карта ${currentMap+1} • Воспоминания: ${progress} / ${CONFIG.totalPoints}`;
}

function showMapBanner(idx){
  const m=MAPS[idx]||{title:'Карта '+(idx+1),subtitle:''};
  const el=document.getElementById('mapBanner');
  el.innerHTML=`<div>${m.title}</div><small>${m.subtitle}</small>`;
  el.classList.remove('hidden');
  clearTimeout(bannerTimer);
  bannerTimer=setTimeout(()=>{el.classList.add('hidden');},3600);
}

function transitionToMap(newIdx){
  const fade=document.getElementById('fadeScreen');
  if(fade)fade.classList.add('active');
  setTimeout(()=>{
    currentMap=newIdx;
    boy.x=380;boy.y=520;boy.wf=0;
    girl.x=430;girl.y=560;girl.wf=0;
    const fc=cats.find(c=>c.anim==='follow');
    if(fc){fc.x=330;fc.y=520;}
    footprints.length=0;
    updateTopHUD();
    showMapBanner(newIdx);
    if(fade)fade.classList.remove('active');
  },500);
}

function pointsOnMap(m){return ALL_POINTS.filter(p=>p.map===m);}
function isMapDone(m){const ps=pointsOnMap(m);return ps.length>0&&ps.every(p=>p.opened);}

function interact(){
  if(candleMode)return;
  for(const p of pointsOnMap(currentMap)){
    if(!p.opened&&dist(boy.x,boy.y,p.x,p.y)<p.size+boy.size){openP(p);return;}
  }
  for(const n of NOTES){
    if(n.map===currentMap&&dist(boy.x,boy.y,n.x,n.y)<75){showNote(n);return;}
  }
  if(currentMap===2&&!mainGift.opened&&dist(boy.x,boy.y,mainGift.x,mainGift.y)<mainGift.size+boy.size+10){
    openG();return;
  }
}

canvas.addEventListener('pointerdown',e=>{
  if(candleMode||!document.getElementById('overlay').classList.contains('hidden'))return;
  cam();
  const wx=(e.clientX-offX)/scale,wy=(e.clientY-offY)/scale;
  for(const n of NOTES){
    if(n.map===currentMap&&dist(wx,wy,n.x,n.y)<55){showNote(n);return;}
  }
});

function openP(p){
  cur=p.index;dIdx=0;show();
  document.getElementById('overlayTitle').textContent=STORIES[cur].title;
  dlg(STORIES[cur].dialog[0]);
}

function openG(){
  if(!ALL_POINTS.every(p=>p.opened)){
    show();
    document.getElementById('overlayTitle').textContent='🎂 Торт закрыт';
    document.getElementById('overlayContent').textContent=`Сначала открой все сердечки!\n\nПройдено: ${progress} / ${CONFIG.totalPoints}`;
    const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
    return;
  }
  startCandles();
}

function startCandles(){
  candleMode=true;candlesBlown=0;
  show();
  document.getElementById('overlayTitle').textContent='🕯️ Задуй свечки на торте!';
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
  renderCandles();
}

function renderCandles(){
  let html=`<div style="text-align:center;"><div style="font-size:20px;margin-bottom:14px;color:#ffd700;">Нажимай на свечки или жми ПРОБЕЛ / E</div><div style="display:flex;justify-content:center;gap:22px;margin:16px 0 20px;">`;
  for(let i=0;i<3;i++){
    const blown=i<candlesBlown;
    html+=`<button onclick="window.__blowCandle(${i})" style="width:64px;height:120px;border-radius:14px;border:3px solid ${blown?'#666':'#ffd700'};background:${blown?'#2a2038':'#3d2458'};cursor:${blown?'default':'pointer'};display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:12px;position:relative;">
      <div style="font-size:34px;margin-bottom:8px;filter:${blown?'grayscale(1) opacity(.35)':'drop-shadow(0 0 10px #ffaa00)'};">${blown?'💨':'🔥'}</div>
      <div style="width:18px;height:42px;background:repeating-linear-gradient(45deg,#ff8fb3 0 6px,#fff 6px 12px);border-radius:4px;border:2px solid #2d1b4e;"></div>
      <div style="position:absolute;bottom:4px;font-size:12px;color:${blown?'#888':'#ffd700'};">${blown?'погашена':'гори!'}</div>
    </button>`;
  }
  html+=`</div><div style="font-size:22px;color:#ffb7d5;">Осталось свечек: <b>${3-candlesBlown}</b></div></div>`;
  document.getElementById('overlayContent').innerHTML=html;
}

window.__blowCandle=function(idx){
  if(!candleMode||idx!==candlesBlown)return;
  candlesBlown++;
  if(candlesBlown<3){
    renderCandles();
  }else{
    renderCandles();
    document.getElementById('overlayTitle').textContent='🎂 Желание загадано!';
    const b=document.getElementById('overlayBtn');
    b.textContent='Открыть письмо 💌';b.classList.remove('hidden');
    b.onclick=()=>{
      candleMode=false;mainGift.opened=true;startFireworks();openLetter();
    };
  }
};

function blowNextCandle(){
  if(candleMode&&candlesBlown<3)window.__blowCandle(candlesBlown);
}

function openLetter(){
  show();
  document.getElementById('overlayTitle').textContent=LETTER.title;
  document.getElementById('overlayContent').textContent=LETTER.body;
  const b=document.getElementById('overlayBtn');
  b.textContent='Закрыть ❤️';b.classList.remove('hidden');b.onclick=()=>{hide();};
}

function dlg(t){
  fText=t;tText='';typing=true;
  document.getElementById('overlayContent').textContent='';
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');
  let i=0;
  tInt=setInterval(()=>{
    if(i<fText.length){tText+=fText[i];document.getElementById('overlayContent').textContent=tText;i++;}
    else{clearInterval(tInt);typing=false;b.classList.remove('hidden');b.textContent='Далее ▶';}
  },30);
  b.onclick=()=>{
    if(typing){clearInterval(tInt);document.getElementById('overlayContent').textContent=fText;typing=false;b.classList.remove('hidden');b.textContent='Далее ▶';return;}
    dIdx++;
    if(dIdx<STORIES[cur].dialog.length)dlg(STORIES[cur].dialog[dIdx]);
    else startMiniGame(STORIES[cur].miniGame);
  };
}

function startMiniGame(t){
  if(t==='snowflakes')mSnow();
  else if(t==='quiz')mQuiz();
  else if(t==='puzzle')mPuzzle();
  else if(t==='clicker')mClick();
  else if(t==='memory')mMemory();
}

// === НОВАЯ МИНИ-ИГРА: НАЙДИ ПАРУ ===
function mMemory(){
  document.getElementById('overlayTitle').textContent='💞 Найди пару!';
  document.getElementById('overlayContent').innerHTML=`<div style="text-align:center;margin-bottom:14px;color:#ffb7d5;font-size:18px;">Найди 4 пары одинаковых карточек</div><div id="memGrid" style="display:grid;grid-template-columns:repeat(4, 74px);gap:8px;justify-content:center;margin:0 auto;"></div>`;
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;

  const icons=['❤️','❄️','🐱','🎁'];
  let deck=[...icons,...icons].sort(()=>Math.random()-0.5);
  let opened=[],matched=0,busy=false;
  const grid=document.getElementById('memGrid');
  const btns=[];

  deck.forEach((icon,idx)=>{
    const btn=document.createElement('button');
    btn.style.cssText='width:74px;height:74px;border-radius:14px;border:3px solid #ff6b9d;background:linear-gradient(135deg,#3d2458,#2d1b4e);color:#fff;font-size:32px;cursor:pointer;transition:transform .2s,background .2s;display:flex;align-items:center;justify-content:center;';
    btn.textContent='?';
    btn.dataset.icon=icon;
    btn.onclick=()=>{
      if(busy||opened.includes(idx)||btn.dataset.done==='1')return;
      btn.textContent=icon;
      btn.style.background='#4a2e6e';
      opened.push(idx);
      if(opened.length===2){
        busy=true;
        const [a,c]=opened;
        if(btns[a].dataset.icon===btns[c].dataset.icon){
          btns[a].dataset.done='1';btns[c].dataset.done='1';
          btns[a].style.borderColor='#ffd700';btns[c].style.borderColor='#ffd700';
          btns[a].style.background='#6a3a8e';btns[c].style.background='#6a3a8e';
          matched++;opened=[];busy=false;
          if(matched===4){
            document.getElementById('overlayTitle').textContent='🎉 Все пары найдены!';
            document.getElementById('overlayContent').innerHTML='<div style="text-align:center;font-size:22px;color:#ffb7d5;">Ты нашла все пары! Совсем как мы нашли друг друга 💕</div>';
            b.textContent='Дальше';b.classList.remove('hidden');b.onclick=()=>{win2();};
          }
        }else{
          setTimeout(()=>{
            btns[a].textContent='?';btns[c].textContent='?';
            btns[a].style.background='linear-gradient(135deg,#3d2458,#2d1b4e)';
            btns[c].style.background='linear-gradient(135deg,#3d2458,#2d1b4e)';
            opened=[];busy=false;
          },700);
        }
      }
    };
    grid.appendChild(btn);
    btns.push(btn);
  });
}

function mSnow(){
  document.getElementById('overlayTitle').textContent='❄️ Поймай сердечки!';
  document.getElementById('overlayContent').innerHTML=`<div style="text-align:center;margin-bottom:20px;"><div style="font-size:24px;color:#ff6b9d;">Счёт: <span id="gs">0</span> / 10</div></div><canvas id="mg" width="500" height="400" style="border:2px solid #ff6b9d;background:#1a1a2e;display:block;margin:0 auto;max-width:100%;"></canvas>`;
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
  const c=document.getElementById('mg'),x=c.getContext('2d');let sc=0,stopped=false;const hs=[];
  for(let i=0;i<15;i++)hs.push({x:Math.random()*c.width,y:Math.random()*-c.height,sp:2+Math.random()*2,ok:false});
  const bk={x:c.width/2,y:c.height-40,w:60,h:30};
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();bk.x=(e.clientX-r.left)*(c.width/r.width)-bk.w/2;});
  c.addEventListener('touchmove',e=>{e.preventDefault();const r=c.getBoundingClientRect();bk.x=(e.touches[0].clientX-r.left)*(c.width/r.width)-bk.w/2;});
  (function L(){
    if(stopped)return;
    x.clearRect(0,0,c.width,c.height);
    hs.forEach(h=>{
      if(!h.ok){
        h.y+=h.sp;
        if(h.y>bk.y&&h.x>bk.x&&h.x<bk.x+bk.w){h.ok=true;sc++;document.getElementById('gs').textContent=sc;if(sc>=10){stopped=true;win();}}
        x.fillStyle='#ff6b9d';x.font='20px Arial';x.fillText('❤️',h.x,h.y);
      }
    });
    x.fillStyle='#ffd700';x.fillRect(bk.x,bk.y,bk.w,bk.h);
    x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(bk.x,bk.y,bk.w,bk.h);
    if(!stopped)requestAnimationFrame(L);
  })();
  function win(){
    document.getElementById('overlayTitle').textContent='🎉 Готово!';
    document.getElementById('overlayContent').textContent='Ты поймала все сердечки! ❤️';
    b.textContent='Дальше';b.classList.remove('hidden');b.onclick=()=>{win2();};
  }
}

function mQuiz(){
  const q=QUIZ[cur%QUIZ.length];
  document.getElementById('overlayTitle').textContent='🤔 Угадайка про нас!';
  document.getElementById('overlayContent').innerHTML=`<div style="font-size:22px;margin-bottom:20px;text-align:center;">${q.question}</div><div style="display:flex;flex-direction:column;gap:10px;">${q.answers.map((a,i)=>`<button class="qb" data-i="${i}" style="background:#2d1b4e;border:2px solid #ff6b9d;color:#fff;padding:15px;font-family:'VT323',monospace;font-size:18px;cursor:pointer;border-radius:8px;">${a}</button>`).join('')}</div>`;
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
  document.querySelectorAll('.qb').forEach(btn=>btn.addEventListener('click',()=>{
    if(+btn.dataset.i===q.correct){
      document.getElementById('overlayTitle').textContent='🎉 Верно!';
      document.getElementById('overlayContent').textContent='Ты помнишь наши моменты! ❤️';
      b.textContent='Дальше';b.classList.remove('hidden');b.onclick=()=>{win2();};
    }else{btn.style.background='#ff4444';setTimeout(()=>btn.style.background='#2d1b4e',500);}
  }));
}

function mPuzzle(){
  document.getElementById('overlayTitle').textContent='🧩 Собери фото!';
  document.getElementById('overlayContent').innerHTML=`<div style="text-align:center;margin-bottom:20px;color:#ff6b9d;">Нажимай на кусочки рядом с пустым</div><div id="pg" style="display:grid;grid-template-columns:repeat(3,90px);grid-template-rows:repeat(3,90px);gap:2px;margin:0 auto;width:276px;background:#ff6b9d;padding:2px;"></div>`;
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
  const g=document.getElementById('pg'),ts=[];let eI=8,mv=0;
  for(let i=0;i<9;i++){
    const t=document.createElement('div');
    t.style.cssText='width:90px;height:90px;display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff;font-family:"Press Start 2P",cursive;';
    t.style.background=i===eI?'transparent':'linear-gradient(135deg,#ff6b9d,#4a90e2)';
    t.style.cursor=i===eI?'default':'pointer';
    if(i!==eI){t.textContent=i+1;t.onclick=()=>mvT(i);}
    g.appendChild(t);ts.push(t);
  }
  function mvT(i){
    const eR=Math.floor(eI/3),eC=eI%3,cR=Math.floor(i/3),cC=i%3;
    if((Math.abs(eR-cR)===1&&eC===cC)||(Math.abs(eC-cC)===1&&eR===cR)){
      const et=ts[eI],ct=ts[i],tc=ct.textContent,bg=ct.style.background;
      ct.textContent='';ct.style.background='transparent';ct.style.cursor='default';ct.onclick=null;
      et.textContent=tc;et.style.background=bg;et.style.cursor='pointer';et.onclick=()=>mvT(eI);
      ts[eI]=ct;ts[i]=et;eI=i;mv++;
      if(mv>=25){
        document.getElementById('overlayTitle').textContent='🎉 Собрано!';
        document.getElementById('overlayContent').textContent='Наше фото собрано! 📸';
        b.textContent='Дальше';b.classList.remove('hidden');b.onclick=()=>{win2();};
      }
    }
  }
}

function mClick(){
  document.getElementById('overlayTitle').textContent='🎁 Собери подарок!';
  document.getElementById('overlayContent').innerHTML=`<div style="text-align:center;margin-bottom:20px;"><div style="font-size:24px;color:#ff6b9d;">Клик: <span id="cc">0</span> / 30 | <span id="tl">10</span>с</div></div><div style="text-align:center;"><button id="cb" style="width:180px;height:180px;background:linear-gradient(135deg,#ff6b9d,#ffd700);border:4px solid #fff;border-radius:20px;font-size:70px;cursor:pointer;">🎁</button></div>`;
  const b=document.getElementById('overlayBtn');b.classList.add('hidden');b.onclick=null;
  const cb=document.getElementById('cb'),ce=document.getElementById('cc'),te=document.getElementById('tl');
  let cl=0,t=10,on=true;
  const tm=setInterval(()=>{
    t--;te.textContent=t;
    if(t<=0){
      clearInterval(tm);on=false;
      if(cl>=30)done();
      else{
        document.getElementById('overlayTitle').textContent='😅 Не успел!';
        document.getElementById('overlayContent').textContent='Попробуй ещё раз!';
        b.textContent='Заново';b.classList.remove('hidden');b.onclick=()=>{b.onclick=null;mClick();};
      }
    }
  },1000);
  cb.onclick=()=>{
    if(!on)return;
    cl++;ce.textContent=cl;cb.style.transform='scale(0.9)';
    setTimeout(()=>cb.style.transform='scale(1)',100);
    if(cl>=30){clearInterval(tm);on=false;done();}
  };
  function done(){
    document.getElementById('overlayTitle').textContent='🎉 Успел!';
    document.getElementById('overlayContent').textContent='Подарок собран! 🎁';
    b.textContent='Дальше';b.classList.remove('hidden');b.onclick=()=>{win2();};
  }
}

function win2(){
  const s=STORIES[cur];
  const point=ALL_POINTS[cur];
  if(point)point.opened=true;
  progress=ALL_POINTS.filter(p=>p.opened).length;
  updateTopHUD();
  document.getElementById('overlayTitle').textContent='✨ Отлично!';
  const ph=`<img src="${s.photo}" style="max-width:100%;max-height:300px;border:3px solid #ff6b9d;border-radius:8px;" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect fill=%22%232d1b4e%22 width=%22300%22 height=%22200%22/%3E%3Ctext fill=%22%23ff6b9d%22 font-size=%2220%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22%3EВаше фото%3C/text%3E%3C/svg%3E'">`;
  const ah=s.audio?`<audio controls style="margin-top:20px;width:100%;"><source src="${s.audio}"></audio>`:'';
  document.getElementById('overlayContent').innerHTML=`<div style="text-align:center;"><div style="font-size:20px;margin-bottom:20px;">Воспоминание открыто! 💕</div>${ph}${ah}</div>`;
  const b=document.getElementById('overlayBtn');
  const mapComplete=isMapDone(currentMap);
  if(mapComplete && currentMap<2){
    b.textContent = currentMap===0 ? 'Перейти на карту 2 →' : 'К торту на главной площади 🎂 →';
    b.classList.remove('hidden');b.onclick=()=>{hide();transitionToMap(currentMap+1);};
  }else{
    b.textContent='Закрыть';b.classList.remove('hidden');b.onclick=()=>{hide();};
  }
}

function show(){document.getElementById('overlay').classList.remove('hidden');}
function hide(){document.getElementById('overlay').classList.add('hidden');}

function hint(){
  const h=document.getElementById('hintBox');
  let s=false;
  for(const p of pointsOnMap(currentMap)){
    if(!p.opened&&dist(boy.x,boy.y,p.x,p.y)<p.size+boy.size+20){s=true;break;}
  }
  if(currentMap===2&&!mainGift.opened&&dist(boy.x,boy.y,mainGift.x,mainGift.y)<mainGift.size+boy.size+20)s=true;
  h.classList.toggle('hidden',!s||candleMode);
}

function startFireworks(){
  if(!fxCanvas||!fxCtx)return;
  fxCanvas.width=W;fxCanvas.height=H;fxCanvas.classList.add('active');
  fxActive=true;fxTimer=0;fxBurstTimer=0;fxParticles=[];fxConfetti=[];
  const colors=['#ff6b9d','#ffd700','#b590dc','#8fd9ff','#fbf0e4','#ffb7d5'];
  for(let i=0;i<90;i++){
    fxConfetti.push({x:Math.random()*W,y:Math.random()*H-H,w:4+Math.random()*6,h:3+Math.random()*5,vx:(Math.random()-0.5)*1.5,vy:1+Math.random()*2,rot:Math.random()*6.28,rotSp:(Math.random()-0.5)*0.1,col:colors[Math.floor(Math.random()*colors.length)]});
  }
}
function spawnBurst(){
  const cx=W*(0.15+Math.random()*0.7),cy=H*(0.12+Math.random()*0.35);
  const cols=['#ff6b9d','#ffd700','#b590dc','#8fd9ff','#fbf0e4','#ffb7d5'];
  for(let i=0;i<34;i++){
    const a=Math.random()*Math.PI*2,sp=1.5+Math.random()*4;
    fxParticles.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,sz:3+Math.random()*4,life:1,decay:0.012+Math.random()*0.012,col:cols[Math.floor(Math.random()*cols.length)]});
  }
}
function updateFx(){
  if(!fxActive||!fxCtx)return;
  const dt=0.016;fxTimer+=dt;fxBurstTimer+=dt;
  if(fxTimer<8&&fxBurstTimer>0.55){fxBurstTimer=0;spawnBurst();}
  fxCtx.clearRect(0,0,W,H);
  for(let i=fxParticles.length-1;i>=0;i--){
    const p=fxParticles[i];
    p.x+=p.vx;p.y+=p.vy;p.vy+=0.06;p.vx*=0.99;p.life-=p.decay;
    if(p.life<=0){fxParticles.splice(i,1);continue;}
    fxCtx.globalAlpha=Math.max(0,p.life);
    fxCtx.fillStyle=p.col;fxCtx.fillRect(p.x,p.y,p.sz,p.sz);
  }
  for(const c of fxConfetti){
    c.x+=c.vx+Math.sin(time+c.y*0.05)*0.5;c.y+=c.vy;c.rot+=c.rotSp;
    if(c.y>H+10){c.y=-10;c.x=Math.random()*W;}
    fxCtx.save();fxCtx.translate(c.x,c.y);fxCtx.rotate(c.rot);
    fxCtx.globalAlpha=0.85;fxCtx.fillStyle=c.col;fxCtx.fillRect(-c.w/2,-c.h/2,c.w,c.h);
    fxCtx.restore();
  }
  fxCtx.globalAlpha=1;
  if(fxTimer>14&&fxParticles.length===0){
    fxActive=false;fxCanvas.classList.remove('active');fxCtx.clearRect(0,0,W,H);
  }
}

function drawHeart(x,y,size,opened){
  const pulse=1+Math.sin(time*3)*0.08,s=size*pulse,glow=s*1.5;
  const g=ctx.createRadialGradient(x,y,0,x,y,glow);
  if(opened){g.addColorStop(0,'rgba(255,150,200,0.3)');g.addColorStop(1,'rgba(255,150,200,0)');}
  else{g.addColorStop(0,'rgba(255,50,100,0.5)');g.addColorStop(1,'rgba(255,50,100,0)');}
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,glow,0,7);ctx.fill();
  ctx.save();ctx.translate(x,y);ctx.scale(pulse,pulse);
  const hs=s*0.5;
  ctx.beginPath();ctx.moveTo(0,hs*0.3);
  ctx.bezierCurveTo(-hs,-hs*0.5,-hs*1.2,hs*0.2,0,hs);
  ctx.bezierCurveTo(hs*1.2,hs*0.2,hs,-hs*0.5,0,hs*0.3);
  ctx.closePath();
  if(opened){ctx.fillStyle='rgba(255,180,210,0.5)';ctx.strokeStyle='rgba(255,150,180,0.6)';}
  else{const hg=ctx.createLinearGradient(0,-hs*0.5,0,hs);hg.addColorStop(0,'#ff4080');hg.addColorStop(1,'#c02050');ctx.fillStyle=hg;ctx.strokeStyle='#ff6b9d';}
  ctx.lineWidth=2;ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.4)';ctx.beginPath();ctx.ellipse(-hs*0.25,-hs*0.1,hs*0.15,hs*0.1,-0.5,0,7);ctx.fill();
  ctx.restore();
}

function drawCake(x,y,size){
  if(size<=0)return;
  const pulse=1+Math.sin(time*2)*0.03,s=size*pulse,glow=s*1.6;
  const g=ctx.createRadialGradient(x,y,0,x,y,glow);
  g.addColorStop(0,'rgba(255,180,220,0.6)');g.addColorStop(1,'rgba(255,180,220,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,glow,0,7);ctx.fill();
  const src=cakeCanvas||(cakeImg.complete&&cakeImg.naturalWidth>0?cakeImg:null);
  if(src){
    ctx.imageSmoothingEnabled=false;
    const iw=src.width,ih=src.height,th=s*1.3,sc=th/ih,w=iw*sc,h=ih*sc;
    ctx.drawImage(src,x-w/2,y-h/2,w,h);return;
  }
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#f4a4b4';ctx.fillRect(-s*0.5,-s*0.1,s,s*0.5);
  ctx.fillStyle='#e8909f';ctx.fillRect(-s*0.5,-s*0.1,s,s*0.1);
  ctx.fillStyle='#ffb6c1';ctx.fillRect(-s*0.35,-s*0.4,s*0.7,s*0.35);
  ctx.fillStyle='#ff9eb0';ctx.fillRect(-s*0.35,-s*0.4,s*0.7,s*0.08);
  const fl=Math.sin(time*8)*0.5+0.5;
  for(let i=-1;i<=1;i++){
    ctx.fillStyle='#fff8dc';ctx.fillRect(i*s*0.2-s*0.03,-s*0.55,s*0.06,s*0.2);
    ctx.fillStyle=`rgba(255,${180+fl*75},0,0.9)`;
    ctx.beginPath();ctx.ellipse(i*s*0.2,-s*0.6,s*0.05,s*0.08+fl*s*0.02,0,0,7);ctx.fill();
    ctx.fillStyle=`rgba(255,220,100,${0.3+fl*0.2})`;
    ctx.beginPath();ctx.arc(i*s*0.2,-s*0.6,s*0.12,0,7);ctx.fill();
  }
  ctx.restore();
}

function drawNotes(){
  for(const n of NOTES){
    if(n.map!==currentMap)continue;
    const s=scr(n.x,n.y);
    const pulse=1+Math.sin(time*4+n.x)*0.15;
    const glow=28*scale*pulse;
    const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,glow);
    g.addColorStop(0,'rgba(255,240,160,0.75)');g.addColorStop(1,'rgba(255,240,160,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,glow,0,7);ctx.fill();
    ctx.save();ctx.translate(s.x,s.y);ctx.scale(pulse,pulse);
    ctx.fillStyle='#fff8c0';ctx.strokeStyle='#ffd700';ctx.lineWidth=2;
    const r=11*scale;
    ctx.beginPath();
    ctx.moveTo(0,-r);ctx.quadraticCurveTo(0,0,r,0);
    ctx.quadraticCurveTo(0,0,0,r);ctx.quadraticCurveTo(0,0,-r,0);
    ctx.quadraticCurveTo(0,0,0,-r);ctx.closePath();
    ctx.fill();ctx.stroke();ctx.restore();
  }
}

function drawFootprints(){
  for(const f of footprints){
    const s=scr(f.x,f.y);
    ctx.save();
    ctx.translate(s.x,s.y);
    ctx.rotate(f.rot);
    ctx.globalAlpha=f.alpha;
    ctx.fillStyle=f.col||'rgba(255,195,228,0.82)';
    const k=scale*1.05;
    ctx.beginPath();ctx.ellipse(0,2.4*k,3.8*k,2.9*k,0,0,Math.PI*2);ctx.fill();
    const toes=[[-4.3,-2.2],[-1.6,-4.4],[1.6,-4.4],[4.3,-2.2]];
    for(const t of toes){
      ctx.beginPath();ctx.ellipse(t[0]*k,t[1]*k,1.45*k,1.85*k,0,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  ctx.globalAlpha=1;
}

function drawSakura(){
  const sw=Math.sin(time*0.8)*0.02;
  ctx.imageSmoothingEnabled=false;
  const s1=sakuraCanvas||(sakuraImg.complete&&sakuraImg.naturalWidth>0?sakuraImg:null);
  if(!s1)return;
  const bw=Math.max(W*0.34,260);
  const bh=bw*(s1.height/s1.width);
  ctx.save();ctx.translate(-bw*0.18,-bh*0.18);ctx.rotate(0.10+sw);ctx.globalAlpha=0.95;ctx.drawImage(s1,0,0,bw,bh);ctx.restore();
  ctx.save();ctx.translate(-bw*0.12,H-bh*0.82);ctx.scale(0.86,-0.86);ctx.rotate(-0.14+sw*0.7);ctx.globalAlpha=0.9;ctx.drawImage(s1,0,0,bw,bh);ctx.restore();
  ctx.save();ctx.translate(W+bw*0.18,-bh*0.15);ctx.scale(-1,1);ctx.rotate(0.12+sw*0.8);ctx.globalAlpha=0.92;ctx.drawImage(s1,0,0,bw,bh);ctx.restore();
  ctx.save();ctx.translate(W+bw*0.12,H-bh*0.78);ctx.scale(-0.84,-0.84);ctx.rotate(-0.12+sw*1.1);ctx.globalAlpha=0.88;ctx.drawImage(s1,0,0,bw,bh);ctx.restore();
  ctx.globalAlpha=1;
}

function drawPetals(){
  petals.forEach(p=>{
    p.y+=p.sp;p.x+=p.dr+Math.sin(time+p.rot)*0.5;p.rot+=p.rotSp;
    if(p.y>H+10){p.y=-10;p.x=Math.random()*W;}
    if(p.x>W+10)p.x=-10;if(p.x<-10)p.x=W+10;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
    ctx.globalAlpha=p.op;
    ctx.fillStyle='#ffb7d5';ctx.beginPath();ctx.ellipse(0,0,p.sz,p.sz*0.6,0,0,7);ctx.fill();
    ctx.fillStyle='#ff8fc0';ctx.beginPath();ctx.ellipse(0,0,p.sz*0.4,p.sz*0.25,0,0,7);ctx.fill();
    ctx.restore();
  });
  ctx.globalAlpha=1;
}

function draw(){
  time+=0.016;cam();
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#2a1a3e');g.addColorStop(0.5,'#4a2d5c');g.addColorStop(1,'#7a4a7c');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  stars();sideWalls();
  const mImg=mapImgs[currentMap];
  if(mImg&&mImg.complete&&mImg.naturalWidth>0){
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(mImg,offX,offY,WORLD*scale,WORLD*scale);
  }
  if(currentMap===1){ctx.fillStyle='rgba(65,90,165,0.22)';ctx.fillRect(offX,offY,WORLD*scale,WORLD*scale);}
  else if(currentMap===2){ctx.fillStyle='rgba(255,170,90,0.20)';ctx.fillRect(offX,offY,WORLD*scale,WORLD*scale);}
  drawFootprints();
  drawCats();
  for(const p of pointsOnMap(currentMap)){
    const s=scr(p.x,p.y);
    drawHeart(s.x,s.y,p.size*scale,p.opened);
  }
  if(currentMap===2&&!mainGift.opened){
    const s=scr(mainGift.x,mainGift.y);
    drawCake(s.x,s.y,mainGift.size*scale);
  }
  drawNotes();
  const bs=scr(boy.x,boy.y),gs=scr(girl.x,girl.y);
  sh(gs.x,gs.y,girl.size*scale);sh(bs.x,bs.y,boy.size*scale);
  spr(gs.x,gs.y,girl.size*scale,girl.name,girlImg,'girl',girl.wf);
  spr(bs.x,bs.y,boy.size*scale,boy.name,boyImg,'boy',boy.wf);
  if(Math.random()<0.02){
    const hx=(bs.x+gs.x)/2,hy=(bs.y+gs.y)/2-30*scale;
    ctx.fillStyle='#ff6b9d';ctx.font=`${20*scale}px Arial`;ctx.fillText('❤️',hx,hy);
  }
  drawSakura();
  romanticHearts();sn();drawPetals();
}

function stars(){ctx.fillStyle='#fff';for(let i=0;i<30;i++){const x=(Math.sin(i*127.1)*0.5+0.5)*W,y=(Math.cos(i*311.7)*0.5+0.5)*H*0.7,s=1+Math.sin(time*2+i)*0.5;ctx.globalAlpha=0.5+Math.sin(time*3+i)*0.3;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}ctx.globalAlpha=1;}
function sideWalls(){
  const left=offX,right=W-offX;
  if(left<10&&right<10)return;
  let lg=ctx.createLinearGradient(0,0,left,0);lg.addColorStop(0,'rgba(255,107,157,0.3)');lg.addColorStop(1,'rgba(255,107,157,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,left,H);
  let rg=ctx.createLinearGradient(right,0,W,0);rg.addColorStop(0,'rgba(255,107,157,0)');rg.addColorStop(1,'rgba(255,107,157,0.3)');ctx.fillStyle=rg;ctx.fillRect(right,0,W-right,H);
}
function romanticHearts(){
  hearts.forEach(h=>{
    h.y-=h.sp;h.rot+=0.01;
    if(h.y<-20){h.y=H+20;h.x=Math.random()*W;}
    ctx.save();ctx.translate(h.x,h.y);ctx.rotate(Math.sin(h.rot)*0.3);
    ctx.globalAlpha=h.op;ctx.font=`${h.sz}px Arial`;ctx.textAlign='center';
    ctx.fillText(h.emoji,0,0);ctx.restore();
  });
  ctx.globalAlpha=1;
}
function spr(x,y,size,name,img,type,wf){
  const b=Math.sin(wf*0.3)*2;
  if(img.complete&&img.naturalWidth>0){
    ctx.imageSmoothingEnabled=false;
    const iw=img.naturalWidth,ih=img.naturalHeight,th=size*1.8,s=th/ih,w=iw*s,h=ih*s;
    ctx.drawImage(img,x-w/2,y+size/2-h+b,w,h);
  }else{
    ctx.fillStyle=type==='boy'?'#4a90e2':'#ff6b9d';
    ctx.fillRect(x-size/4,y-size/2+b,size/2,size*0.7);
    ctx.fillStyle='#ffdbac';ctx.beginPath();ctx.arc(x,y-size/2-size/4+b,size/2.5,0,7);ctx.fill();
  }
  ctx.font=`bold ${Math.max(11,13*scale)}px "Press Start 2P",cursive`;
  ctx.textAlign='center';ctx.strokeStyle='#000';ctx.lineWidth=3;
  ctx.strokeText(name,x,y-size-10+b);ctx.fillStyle='#fff';ctx.fillText(name,x,y-size-10+b);
}
function sh(x,y,s){ctx.fillStyle='rgba(0,0,0,0.25)';ctx.beginPath();ctx.ellipse(x,y+s/2,s/2,s/5,0,0,7);ctx.fill();}
function sn(){
  ctx.fillStyle='#fff';
  snow.forEach(f=>{
    f.y+=f.sp;f.x+=f.dr;
    if(f.y>H){f.y=-10;f.x=Math.random()*W;}
    if(f.x>W)f.x=0;if(f.x<0)f.x=W;
    ctx.globalAlpha=f.op;ctx.beginPath();ctx.arc(f.x,f.y,f.sz,0,7);ctx.fill();
  });
  ctx.globalAlpha=1;
}
function drawCats(){
  cats.forEach(c=>{
    if(!c.img.complete||!c.img.naturalWidth)return;
    const s=scr(c.x,c.y),sz=c.size*scale;
    ctx.imageSmoothingEnabled=false;
    let ox=0,oy=0,sc=1,rot=0;
    if(c.anim==='follow'){oy=-Math.abs(Math.sin(time*6))*4;sc=1+Math.sin(time*8)*0.03;}
    if(c.anim==='breathe'){sc=1+Math.sin(time*1.5)*0.04;}
    if(c.anim==='play'){const t=time*2.5;oy=-Math.abs(Math.sin(t))*12;rot=Math.sin(t)*0.15;sc=1+Math.abs(Math.sin(t))*0.08;}
    if(c.anim==='look'){const t=time*1.8;ox=Math.sin(t)*8;rot=Math.sin(t)*0.2;sc=1+Math.sin(t*2)*0.03;}
    if(c.anim==='hop'){oy=-Math.abs(Math.sin(time*3))*6;sc=1+Math.abs(Math.sin(time*3))*0.06;}
    const iw=c.img.naturalWidth,ih=c.img.naturalHeight;
    const th=sz*sc,s2=th/ih,w=iw*s2,h=ih*s2;
    ctx.save();
    ctx.translate(s.x+ox,s.y);
    if(c.anim==='follow'&&c.dir<0)ctx.scale(-1,1);
    ctx.rotate(rot);
    if(c.anim!=='breathe'){
      ctx.fillStyle='rgba(0,0,0,0.15)';
      ctx.beginPath();ctx.ellipse(0,sz*0.1,w*0.3,h*0.08,0,0,7);ctx.fill();
    }
    ctx.drawImage(c.img,-w/2,-h+oy+sz*0.3,w,h);
    ctx.restore();
  });
}

let fpTimer=0;
function update(){
  let dx=0,dy=0;
  if(keys['w']||keys['ц']||keys['arrowup'])dy-=1;
  if(keys['s']||keys['ы']||keys['arrowdown'])dy+=1;
  if(keys['a']||keys['ф']||keys['arrowleft'])dx-=1;
  if(keys['d']||keys['в']||keys['arrowright'])dx+=1;
  if(jAct){dx+=jX;dy+=jY;}
  const l=Math.hypot(dx,dy);
  if(l>0){dx=dx/l*boy.speed;dy=dy/l*boy.speed;}
  const bR=boy.size/2,gR=girl.size/2;
  if(!hit(boy.x+dx,boy.y,bR))boy.x+=dx;
  if(!hit(boy.x,boy.y+dy,bR))boy.y+=dy;
  if(dist(girl.x,girl.y,boy.x,boy.y)>45){
    const a=Math.atan2(boy.y-girl.y,boy.x-girl.x);
    const gx=Math.cos(a)*girl.speed,gy=Math.sin(a)*girl.speed;
    if(!hit(girl.x+gx,girl.y,gR))girl.x+=gx;
    if(!hit(girl.x,girl.y+gy,gR))girl.y+=gy;
  }
  if(l>0){boy.wf+=0.15;girl.wf+=0.15;boy.rot=Math.atan2(dy,dx)+Math.PI/2;}else{boy.wf=0;girl.wf=0;}

  const fc=cats.find(c=>c.anim==='follow');
  if(fc){
    const tx=girl.x-44,ty=girl.y+20;
    const prevX=fc.x;
    fc.x+=(tx-fc.x)*0.045;
    fc.y+=(ty-fc.y)*0.045;
    const moving=Math.hypot(tx-fc.x,ty-fc.y)>3;
    fc.wf=moving?(fc.wf+0.12):0;
    if(Math.abs(fc.x-prevX)>0.12)fc.dir=fc.x>prevX?-1:1;
  }

  if(l>0||dist(girl.x,girl.y,boy.x,boy.y)>45){
    fpTimer++;
    if(fpTimer>11){
      fpTimer=0;
      const cols=['rgba(255,195,228,0.85)','rgba(220,185,245,0.8)'];
      footprints.push({x:boy.x+(Math.random()*10-5),y:boy.y+18,rot:(Math.random()-0.5)*0.5,alpha:0.88,col:cols[0]});
      footprints.push({x:girl.x+(Math.random()*10-5),y:girl.y+18,rot:(Math.random()-0.5)*0.5,alpha:0.88,col:cols[1]});
      if(footprints.length>160)footprints.shift();
    }
  }
  for(let i=footprints.length-1;i>=0;i--){
    footprints[i].alpha-=0.0022;
    if(footprints[i].alpha<=0)footprints.splice(i,1);
  }
  hint();
}

function loop(){
  update();draw();updateFx();
  requestAnimationFrame(loop);
}

updateTopHUD();
showMapBanner(0);
loop();