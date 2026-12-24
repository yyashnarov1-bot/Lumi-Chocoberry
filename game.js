setTimeout(()=>{let s=document.getElementById('splash');if(s){s.style.opacity='0';setTimeout(()=>s.remove(),600)}},1600);

const GH_LVLS=[1,5,10,15,20,30];
const AVS=['🍓','🍫','👑','💎','🦊','🦁','🦄','🔥'];
const NICKS=['👑 ChocoKing','🍓 BerryQueen','💎 DiamondFarmer','🍫 SweetBoss','🔥 LumiStar','🦊 GoldenFox'];
const FR={strawberry:{n:'Qulupnay',i:'🍓',c:50,t:1800,l:1,x:15},blueberry:{n:'Golubika',i:'🫐',c:100,t:5400,l:1,x:30},banana:{n:'Banan',i:'🍌',c:180,t:9000,l:5,x:50},mandarin:{n:'Mandarin',i:'🍊',c:260,t:12600,l:15,x:80}};
const CHESTS=[
  {n:'Yog‘och',i:'📦',c:5000,w:[68,22,7,2.4,0.5,0.1]},
  {n:'Bronza',i:'🟫',c:15000,w:[55,27,11,5,1.7,0.3]},
  {n:'Kumush',i:'⬜',c:30000,w:[42,30,16,8,3.2,0.8]},
  {n:'Oltin',i:'🟨',c:60000,w:[28,30,22,13,5.5,1.5]},
  {n:'Qirollik',i:'👑',c:110000,w:[15,26,28,19,9,3]},
  {n:'Olmos',i:'💎',c:180000,w:[5,18,28,28,15,6]}
];
const TIERS=[
  {id:'red',n:'Qizil',b:'🔴',cls:'g-red',req:5,sell:1000},
  {id:'yel',n:'Sariq',b:'🟡',cls:'g-yel',req:4,sell:2500},
  {id:'choc',n:'Shokolad',b:'🍫',cls:'g-choc',req:3,sell:5000},
  {id:'silv',n:'Kumush',b:'✨',cls:'g-silv',req:2,sell:10000},
  {id:'gold',n:'Tilla',b:'👑',cls:'g-gold',req:1,sell:20000},
  {id:'diam',n:'Olmos',b:'💎',cls:'g-diam',req:1,sell:35000}
];

function loadState(){
  let keys=['LUMI_PERMANENT','LUMI_V13','LUMI_V12','LUMI_V11','LUMI_V10','LUMI_PRO_FINAL','LUMI_MASTER','lumi_v8'];
  let found=null;
  for(let k of keys){let raw=localStorage.getItem(k);if(raw){found=JSON.parse(raw);break}}
  let mc='OK-'+(1000+Math.floor(Math.random()*8999));
  let base={name:'',av:'🍓',coins:1000,xp:0,lvl:1,bot:false,aucOn:false,bid:50000,aucTitle:'Qirollik Oltin Qulupnay Seti',wk:'strawberry',prizeTxt:'6 talik kolleksiyani yig‘ing = 1 quti shokolad BEPUL!',col:{red:0,yel:0,choc:0,silv:0,gold:0,diam:0},coupons:[],used:[],inv:{strawberry:0,blueberry:0,banana:0,mandarin:0,choco:0},plots:Array(18).fill(null).map(()=>({c:null,e:0})),ovens:[],day:0,lastDay:'',refs:0,refCodes:[],myRef:mc,lastSpin:''};
  if(!found)return base;
  let pl=Array(18).fill(null).map((_,idx)=>(found.plots&&found.plots[idx])?found.plots[idx]:{c:null,e:0});
  return {...base,...found,plots:pl,col:{...base.col,...(found.col||{})},inv:{...base.inv,...(found.inv||{})},coupons:found.coupons||[],ovens:found.ovens||[],refCodes:found.refCodes||[],myRef:found.myRef||mc};
}
let st=loadState(),curFarm=0,sel=0,taps=0,selAv=st.av||'🍓',mOn=false,mT=null,ac=null;

function playN(f,d){try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();let o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,ac.currentTime);g.gain.setValueAtTime(0.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function toggleMusic(){mOn=!mOn;document.getElementById('sndBtn').innerText=mOn?'🎶 Yoqilgan':'🎵 Musiqa';if(mOn){let ns=[523,659,784,1046,784,659],x=0;playN(ns[0],0.4);mT=setInterval(()=>{x=(x+1)%ns.length;playN(ns[x],0.45)},550)}else clearInterval(mT)}
function spark(txt){for(let i=0;i<6;i++){let s=document.createElement('div');s.className='ptc';s.innerText=txt;s.style.left=(40+Math.random()*20)+'%';s.style.top='45%';s.style.setProperty('--x',(Math.random()*140-70)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),950)}}
function save(){localStorage.setItem('LUMI_PERMANENT',JSON.stringify(st));render()}
function randNick(){document.getElementById('nInp').value=NICKS[Math.floor(Math.random()*NICKS.length)]}
function pickAv(a){selAv=a;renderAvs()}
function renderAvs(){const d=document.getElementById('av-opts');if(d)d.innerHTML=AVS.map(a=>'<div onclick="pickAv(\''+a+'\')" style="font-size:24px;padding:6px;border-radius:10px;background:'+(selAv===a?'#06d6a0':'#0d1a13')+';cursor:pointer">'+a+'</div>').join('')}
function saveName(){let v=document.getElementById('nInp').value.trim();if(!v)return alert('Nik yozing!');st.name=v;st.av=selAv;closeM('nameM');save()}
function addXP(a){st.xp+=a;while(st.xp>=st.lvl*100){st.xp-=st.lvl*100;st.lvl++;spark('🎉')}}
function fmt(s){if(s<=0)return'00:00:00';let h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sc=s%60;return(h<10?'0'+h:h)+':'+(m<10?'0'+m:m)+':'+(sc<10?'0'+sc:sc)}

function openFarm(f){
  if(st.lvl<GH_LVLS[f])return alert((f+1)+'-Issiqxona '+GH_LVLS[f]+'-darajada ochiladi!');
  let g=document.getElementById('gate');g.style.display='block';g.classList.remove('open');
  playN(300,0.3);setTimeout(()=>g.classList.add('open'),40);
  setTimeout(()=>{g.style.display='none';curFarm=f;document.getElementById('farm-list').style.display='none';document.getElementById('farm-inside').style.display='block';document.getElementById('farm-title').innerText=(f+1)+'-Issiqxona (3 ta joy)';render()},800);
}
function closeFarm(){document.getElementById('farm-list').style.display='block';document.getElementById('farm-inside').style.display='none'}
function fastGrow(){let any=false;st.plots.forEach(p=>{if(p.c&&p.e>Date.now()){p.e-=900000;any=true}});if(!any)return alert('O‘sayotgan ekin yo‘q!');if(st.coins<200)return alert('200 ⭐ kerak!');st.coins-=200;spark('⚡');save()}

function openChest(idx){
  let ch=CHESTS[idx];if(st.coins<ch.c)return alert(ch.c.toLocaleString()+' ⭐ kerak!');
  st.coins-=ch.c;
  let r=Math.random()*100,sum=0,win=0;
  for(let i=0;i<6;i++){sum+=ch.w[i];if(r<=sum){win=i;break}}
  let tr=TIERS[win],wf=FR[st.wk||'strawberry'];
  st.col[tr.id]=(st.col[tr.id]||0)+1;
  playN(880,0.25);spark(tr.b);
  document.getElementById('drop-card').innerHTML='<div class="g-card '+tr.cls+'" style="padding:14px"><div class="g-ico" style="font-size:38px">'+wf.i+'<span class="g-bdg">'+tr.b+'</span></div><h4>'+tr.n+' '+wf.n+'</h4><p style="font-size:11px;color:#a3e635;margin-top:4px">Sotish narxi: '+tr.sell.toLocaleString()+' ⭐</p></div>';
  openM('dropM');save();
}
function sellGem(id){if((st.col[id]||0)<=0)return;let tr=TIERS.find(t=>t.id===id);st.col[id]-=1;st.coins+=tr.sell;playN(650,0.15);save()}

function claimCollection(){
  let ok=TIERS.every(t=>(st.col[t.id]||0)>=t.req);
  if(!ok)return alert('Kolleksiya hali to‘liq emas! Barcha 6 ta turni kerakli miqdorda yig‘ing.');
  TIERS.forEach(t=>st.col[t.id]-=t.req);
  let wf=FR[st.wk||'strawberry'];
  let code='WIN-'+wf.n.toUpperCase()+'-'+Math.floor(1000+Math.random()*9000);
  st.coupons.push({code:code,txt:st.prizeTxt});spark('🎁');
  alert('TABRIKLAYMIZ! Yutuq kuponi Yutuqlar bo‘limiga tushdi! Uni @yashnarov ga yuboring.');
  save();
}

function render(){
  let nm=st.name||'Mijoz';
  document.getElementById('unm').innerText=nm;document.getElementById('avt').innerText=st.av||'🍓';
  document.getElementById('cns').innerText=st.coins.toLocaleString();
  ['strawberry','blueberry','banana','mandarin','choco'].forEach(k=>document.getElementById('i-'+k).innerText=st.inv[k]||0);
  document.getElementById('xpt').innerText=st.lvl+'-daraja • '+st.xp+'/'+(st.lvl*100)+' XP';
  document.getElementById('xpf').style.width=Math.min(100,(st.xp/(st.lvl*100))*100)+'%';
  document.getElementById('onl').innerText=((st.refs||0)+1)+' kishi';
  if(st.bot){document.getElementById('bd').innerText='✅ Faol! O‘zi ekib teradi';document.getElementById('bb').innerText='Ishlamoqda';document.getElementById('bb').disabled=true}

  const now=Date.now();let ch=false;
  if(st.bot){st.plots.forEach((p,i)=>{let gh=Math.floor(i/3);if(st.lvl>=GH_LVLS[gh]){if(p.c&&now>=p.e){st.inv[p.c]+=2;addXP(FR[p.c].x);p.c=null;ch=true}if(!p.c&&st.coins>=50){st.coins-=50;p.c='strawberry';p.e=now+1800000;ch=true}}})}

  const gg=document.getElementById('gh-grid');
  gg.innerHTML=GH_LVLS.map((lv,x)=>{
    let lk=st.lvl<lv;
    return '<div class="gh-card '+(lk?'lk':'')+'" onclick="openFarm('+x+')"><div class="gh-dome">'+(lk?'🔒':'🏡')+'</div><b style="font-size:12px">'+(x+1)+'-Issiqxona</b><div style="font-size:10px;color:'+(lk?'#ff4d6d':'#a3e635')+';margin-top:3px">'+(lk?lv+'-darajada ochiladi':'✅ Ochiq (3 ta joy)')+'</div></div>';
  }).join('');

  const pd=document.getElementById('plots');pd.innerHTML='';
  [0,1,2].forEach(idx=>{
    let i=curFarm*3+idx,p=st.plots[i],ic='🟫',tx='Ekish (+)',cls='b3d',rd=false;
    if(p.c){let lf=Math.ceil((p.e-now)/1000);ic=FR[p.c].i;if(lf<=0){tx='✨ Terish!';rd=true}else{cls='b3d grw';tx='⏳ '+fmt(lf)}}
    pd.innerHTML+='<div class="pl" onclick="clkP('+i+')"><div class="'+cls+'">'+ic+'</div><div class="ps" style="'+(rd?'color:#ffd166':'')+'">'+tx+'</div></div>';
  });

  const ov=document.getElementById('ovens');
  ov.innerHTML=(st.ovens||[]).map((o,idx)=>{let lf=Math.ceil((o.e-now)/1000);return lf<=0?'<div class="cd" style="border-color:#ffd166"><div><h4>🫙 #'+(idx+1)+' Banka tayyor!</h4><p style="font-size:12px;color:#ffd166">+'+o.r.toLocaleString()+' ⭐</p></div><button class="bt btg" onclick="claimO('+idx+')">Sotish</button></div>':'<div class="cd"><div><h4>🏭 #'+(idx+1)+' Konveyer...</h4><p style="font-size:12px;color:#a3e635">'+fmt(lf)+'</p></div><button class="bt" disabled>Kuting</button></div>'}).join('');

  if(st.lvl<8){document.getElementById('auc-lock').style.display='block';document.getElementById('auc-open').style.display='none'}
  else{
    document.getElementById('auc-lock').style.display='none';document.getElementById('auc-open').style.display='block';
    let wf=FR[st.wk||'strawberry'];
    document.getElementById('week-badge').innerText='BU HAFTA: '+wf.n.toUpperCase()+' '+wf.i;
    document.getElementById('prize-desc').innerText=st.prizeTxt;
    document.getElementById('chest-grid').innerHTML=CHESTS.map((c,x)=>'<div class="ch-card" onclick="openChest('+x+')"><div style="font-size:26px">'+c.i+'</div><b style="font-size:11px">'+c.n+'</b><div style="font-size:10px;color:#ffd166">'+(c.c/1000)+'k ⭐</div></div>').join('');
    document.getElementById('col-grid').innerHTML=TIERS.map(t=>{
      let cnt=st.col[t.id]||0;
      return '<div class="g-card '+t.cls+'"><div class="g-ico">'+wf.i+'<span class="g-bdg">'+t.b+'</span></div><b style="font-size:10px">'+t.n+' '+wf.n+'</b><div style="font-size:11px;color:#ffd166;margin:2px 0">'+cnt+' / '+t.req+'</div>'+(cnt>0?'<button class="bt btg" style="padding:3px 6px;font-size:9px" onclick="sellGem(\''+t.id+'\')">Sotish ('+(t.sell/1000)+'k)</button>':'<span style="font-size:9px;color:#888">Yo‘q</span>')+'</div>';
    }).join('');
    document.getElementById('extra-auc').style.display=st.aucOn?'block':'none';
    document.getElementById('auc-title').innerText=st.aucTitle;
    document.getElementById('bid').innerText=st.bid.toLocaleString();
  }

  document.getElementById('win-coupons').innerHTML=(st.coupons||[]).map(cp=>'<div class="cd" style="border-color:#ffd166"><div><h4>🎟 '+cp.code+'</h4><p style="font-size:10px;color:#a3e635">'+cp.txt+'</p></div><button class="bt btg" onclick="sendR()">Olish</button></div>').join('');
  if(ch)localStorage.setItem('LUMI_PERMANENT',JSON.stringify(st));
}

function clkP(i){let p=st.plots[i];if(!p.c){sel=i;const od=document.getElementById('sopt');od.innerHTML='';Object.keys(FR).forEach(k=>{let f=FR[k],lk=st.lvl<f.l;od.innerHTML+='<div onclick="plant(\''+k+'\')" style="background:#13241b;border:1.5px solid #3c634c;border-radius:12px;padding:10px;text-align:center;cursor:pointer;opacity:'+(lk?.45:1)+'"><div style="font-size:26px">'+f.i+'</div><b>'+f.n+'</b><div style="font-size:10px;color:#ffd166">'+(lk?f.l+'-daraja':f.c+'⭐ • '+(f.t/60)+'m')+'</div></div>'});openM('seedM')}else if(Date.now()>=p.e){st.inv[p.c]+=2;addXP(FR[p.c].x);spark(FR[p.c].i);p.c=null;save()}}
function plant(k){let f=FR[k];if(st.lvl<f.l)return alert(f.l+'-daraja kerak!');if(st.coins<f.c)return alert('Tanga yetarli emas!');st.coins-=f.c;st.plots[sel]={c:k,e:Date.now()+f.t*1000};closeM('seedM');save()}
function buyBot(){if(st.bot)return;if(st.coins<170000)return alert('170 000 ⭐ kerak!');st.coins-=170000;st.bot=true;spark('🤖');save()}
function buyChoco(){if(st.coins<50)return alert('50 ⭐ kerak!');st.coins-=50;st.inv.choco=(st.inv.choco||0)+1;spark('🍫');save()}
function cook(tp,sc,rw){if((st.ovens||[]).length>=3)return alert('3 ta konveyer band!');if((st.inv.choco||0)<1)return alert('Avval 50 ⭐ ga xom shokolad oling!');if(tp==='sb'){if(st.inv.strawberry<3)return alert('3 ta 🍓 kerak!');st.inv.strawberry-=3}else if(tp==='bl'){if(st.inv.blueberry<3)return alert('3 ta 🫐 kerak!');st.inv.blueberry-=3}else if(tp==='bn'){if(st.lvl<5)return alert('5-daraja kerak!');if(st.inv.banana<2)return alert('2 ta 🍌 kerak!');st.inv.banana-=2}else{if(st.lvl<15)return alert('15-daraja kerak!');if(st.inv.mandarin<2)return alert('2 ta 🍊 kerak!');st.inv.mandarin-=2}st.inv.choco-=1;st.ovens.push({e:Date.now()+sc*1000,r:rw});save()}
function claimO(idx){let o=st.ovens[idx];if(!o||Date.now()<o.e)return;st.coins+=o.r;addXP(60);spark('⭐');st.ovens.splice(idx,1);save()}
function claimDaily(){let td=new Date().toDateString();if(st.lastDay===td)return alert('Bugungi bonus olingan!');st.day=(st.day%30)+1;st.lastDay=td;let rw=st.day===30?2000:st.day===20?1000:st.day===10?500:100;st.coins+=rw;spark('⭐');alert(st.day+'-kun: +'+rw+' ⭐!');renderDaily();save()}
function renderDaily(){const g=document.getElementById('day-grid');if(!g)return;let h='';for(let d=1;d<=30;d++){let rw=d===30?'2k':d===20?'1k':d===10?'500':'100';h+='<div style="padding:5px 2px;border-radius:7px;background:'+(d<=st.day?'#06d6a0':'#0d1a13')+';border:1px solid #3c634c"><b>'+d+'</b><br>'+rw+'</div>'}g.innerHTML=h}
function shareBotLink(){let txt=encodeURIComponent('🍓 Lumi Chocoberry oyiniga qoshil! Kirib mening kodimni yubor: '+st.myRef+' 👉 @Lumi_Chocoberrybot');location.href='tg://msg?text='+txt}
function verifyFriend(){if((st.refs||0)>=20)return alert('20 ta limit to‘lgan!');let c=document.getElementById('friendCodeInp').value.trim().toUpperCase();if(!c.startsWith('OK-')||c.length!==7||c===st.myRef||st.refCodes.includes(c))return alert('Noto‘g‘ri yoki ishlatilgan kod!');st.refCodes.push(c);st.refs=(st.refs||0)+1;let rw=st.refs===3?2000:st.refs*500;st.coins+=rw;document.getElementById('friendCodeInp').value='';document.getElementById('ref-cnt').innerText=st.refs+' / 20';spark('👥');alert('Tasdiqlandi! +'+rw+' ⭐!');save()}
function spinWheel(){let td=new Date().toDateString();if(st.lastSpin===td)return alert('Bugun aylantirgansiz!');st.lastSpin=td;let ps=[500,1000,3000,5000];let p=ps[Math.floor(Math.random()*ps.length)];st.coins+=p;spark('🎡');alert('Yutuq: +'+p+' ⭐!');save()}
function addBid(){let nb=st.bid+5000;if(st.coins<nb)return alert('Tanga yetarli emas!');st.coins-=nb;st.bid=nb;alert('Stavkangiz qabul qilindi!');save()}
function orderBox(){location.href='tg://resolve?domain=yashnarov'}
function tab(t,el){document.querySelectorAll('.sec').forEach(s=>s.classList.remove('act'));document.querySelectorAll('.nb').forEach(b=>b.classList.remove('act'));document.getElementById('t-'+t).classList.add('act');el.classList.add('act')}
function openM(id){if(id==='nameM')renderAvs();if(id==='dailyM')renderDaily();if(id==='refM'){document.getElementById('ref-cnt').innerText=(st.refs||0)+' / 20';document.getElementById('my-ref-code').innerText=st.myRef}document.getElementById(id).classList.add('open')}
function closeM(id){document.getElementById(id).classList.remove('open')}
function copyC(){navigator.clipboard.writeText('5614684607552450');alert('Karta raqami nusxalandi!')}
function sendR(){location.href='tg://resolve?domain=yashnarov'}
function tapAdmin(){taps++;if(taps>=3){taps=0;let p=prompt('Admin paroli:');if(p==='Ayyub2027')openM('adminM');else if(p)alert('Noto‘g‘ri!')}}
function setWeek(w){st.wk=w;st.col={red:0,yel:0,choc:0,silv:0,gold:0,diam:0};alert('Yangi hafta meva kolleksiyasi yoqildi!');save()}
function saveWeekTxt(){let t=document.getElementById('admPrize').value.trim();if(t){st.prizeTxt=t;alert('Sovrin matni yangilandi!');save()}}
function toggleAuc(){st.aucOn=!st.aucOn;alert(st.aucOn?'Auksion YOQILDI!':'Auksion O‘CHIRILDI!');save()}
function genCode(){let a=parseInt(document.getElementById('admAmt').value);if(!a||a<=0)return alert('Tanga sonini yozing!');let r=Math.floor(1000+Math.random()*9000);let sig=(a*7+r)%97;let c='LUMI-'+a+'-'+r+sig;let box=document.getElementById('genOut');box.style.display='block';box.innerText=c;navigator.clipboard.writeText(c);alert('Kod: '+c)}
function redeemCode(){let c=document.getElementById('promoInp').value.trim().toUpperCase();if(st.used.includes(c))return alert('Ishlatilgan!');let pt=c.split('-');if(pt.length!==3||pt[0]!=='LUMI')return alert('Noto‘g‘ri!');let a=parseInt(pt[1]),tail=pt[2];let r=parseInt(tail.slice(0,4)),sig=parseInt(tail.slice(4));if((a*7+r)%97!==sig)return alert('Yaroqsiz!');st.used.push(c);st.coins+=a;document.getElementById('promoInp').value='';closeM('coinM');alert('+'+a.toLocaleString()+' ⭐ qo‘shildi!');save()}
function updAuc(){let t=document.getElementById('admLot').value.trim(),b=parseInt(document.getElementById('admBid').value);if(t)st.aucTitle=t;if(b>0)st.bid=b;alert('Lot yangilandi!');save()}
function selfCoins(){st.coins+=500000;if(st.lvl<8)st.lvl=8;alert('+500 000 ⭐ va 8-Daraja berildi!');save()}
if(!st.name)openM('nameM');
setInterval(render,1000);render();
