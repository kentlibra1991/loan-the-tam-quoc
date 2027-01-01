// ===== GÓI MỞ RỘNG QUÁI v5.66 =====
// Sáu loại quái mới dùng khoá m.species riêng; m.type (0-2) của quái cũ giữ nguyên ý nghĩa.
// kind: melee (áp sát) · dash (lao có báo hiệu) · ranged (giữ khoảng cách, bắn đạn).
var MOB_X={
 son_lang:{name:"Sơn Lang",map:0,kind:"dash",w:44,h:34,hp:34,dmg:8,speed:92,range:270,xp:24,gold:3,windup:.42,strike:.3,recover:.3,cd:1.7,stop:104,hold:58,dash:112,hit:36,back:.55,k:.68,bar:52},
 no_thu:{name:"Sơn Tặc Nỏ Thủ",map:0,kind:"ranged",w:36,h:40,hp:32,dmg:9,speed:40,range:330,xp:27,gold:4,windup:.72,strike:.2,recover:.5,cd:1.9,keep:[120,250],shot:{kind:"bolt",v:330,life:1.25,y:38},k:.68,bar:80},
 thuong_binh:{name:"Sơn Tặc Thương Binh",map:1,kind:"melee",w:38,h:40,hp:120,dmg:19,speed:60,range:250,xp:36,gold:8,windup:.46,strike:.2,recover:.62,cd:.9,stop:78,hold:46,hit:92,k:.68,bar:82},
 thich_khach:{name:"Hắc Y Thích Khách",map:1,kind:"dash",w:34,h:40,hp:84,dmg:22,speed:118,range:310,xp:40,gold:10,windup:.5,strike:.28,recover:.42,cd:2.7,stop:138,hold:88,dash:160,hit:38,back:.5,k:.7,bar:70},
 quy_binh:{name:"Hắc Phong Quỷ Binh",map:2,kind:"melee",w:42,h:46,hp:290,dmg:54,speed:42,range:250,xp:52,gold:7,windup:.7,strike:.24,recover:.75,cd:1.1,stop:58,hold:0,hit:74,curse:4,k:.78,bar:94},
 u_hon:{name:"U Hồn",map:2,kind:"ranged",w:36,h:42,hp:190,dmg:44,speed:60,range:340,xp:44,gold:7,windup:.75,strike:.25,recover:.45,cd:2.2,keep:[130,240],shot:{kind:"soul",v:185,life:2.3,y:50},fly:true,k:.7,bar:88}
};
// Quan Độ (v5.73). quay: số giây Khiên Binh cần để xoay người · chan: phần đòn đánh thường bị khiên cản · kite: [giây lùi, giây chờ, hệ số tốc] · drum: đứng yên, không ra đòn
Object.assign(MOB_X,{
 khien_binh:{name:"Khiên Binh Viên Quân",map:3,kind:"melee",w:44,h:48,hp:880,dmg:80,speed:46,range:260,xp:125,gold:21,windup:.7,strike:.24,recover:.8,cd:1.1,stop:60,hold:0,hit:78,k:1,bar:84,quay:1.2,chan:.7},
 cung_ky:{name:"Cung Kỵ Viên Quân",map:3,kind:"ranged",w:54,h:50,hp:560,dmg:62,speed:92,range:360,xp:112,gold:19,windup:.7,strike:.2,recover:.45,cd:2.1,keep:[150,290],kite:[1,2.8,1.45],shot:{kind:"bolt",v:360,life:1.4,y:50},k:1,bar:92},
 trong_tran:{name:"Trống Trận",map:3,kind:"drum",w:50,h:50,hp:620,dmg:0,speed:1,range:280,xp:100,gold:18,windup:1,strike:1,recover:1,cd:9,k:1,bar:84},
 // v5.76. dao: chui đất (DAO) · cart: không đánh, chỉ đi tuần quanh tổ; range 0 nên không bao giờ vào giao chiến
 dia_dao:{name:"Địa Đạo Binh",map:3,kind:"melee",w:38,h:44,hp:520,dmg:66,speed:70,range:420,xp:112,gold:19,windup:.5,strike:.24,recover:1,cd:1.2,stop:52,hold:0,hit:66,k:1,bar:74,dao:true},
 xe_luong:{name:"Xe Lương Ô Sào",map:3,kind:"cart",w:64,h:46,hp:1100,dmg:0,speed:74,range:0,xp:150,gold:60,windup:1,strike:1,recover:1,cd:9,k:1,bar:78}
});
// ----- ĐỊA ĐẠO BINH, XE LƯƠNG, ĐẠI KÍCH SĨ (v5.76) -----
// m.an: số giây còn được chạy ngầm (>0 = đang dưới đất, không trúng đòn) · m.roi: ụ đất đang rung trước khi trồi lên
var DAO={xa:110,ngam:2.5,toc:150,rung:.7,cho:7,tam:46};
var XE={cho:45,hoi:.12},xeCho=0; // giây chờ xe mới, tính từ lúc phá xe; giữ nguyên khi đổi map hoặc làm mới bãi
var QUET={bao:.9,cho:6,tam:110,gan:90,nhan:1.6};
function duoiDat(o){return o.an>0}
function datBui(m,n){spawnParticles(m.x+m.w/2,m.y+m.h-3,m.species==="thuy_quy"?"#8fdce4":"#a07a4e",n,110)}
function daoTick(m,dt){
 if(dialogOpen)return;
 var dx=player.x+player.w/2-m.x-m.w/2;
 m.attackState="";m.attackElapsed=0;
 if(!(m.roi>0)){
  if(m.species==="thuy_quy")dx-=(player.face||1)*36; // Thủy Quỷ trồi lên sau lưng
  m.an-=dt;m.face=Math.sign(dx)||m.face;
  var toi=Math.min(Math.abs(dx),DAO.toc*(m.slowT>0?.5:1)*dt);if(!player.dead)m.x+=m.face*toi;
  if(Math.abs(dx)<24||m.an<=0||player.dead||feetGap(m)>mobSight(m)){m.an=1;m.roi=DAO.rung}
  return;
 }
 m.roi-=dt;if(m.roi>0)return;
 m.an=0;m.roi=0;m.daoCd=DAO.cho;m.home=m.x;m.returning=false;m.attackState="recover";datBui(m,16);
 if(player.dead)return;
 playSfx("swing");if(Math.abs(dx)<=DAO.tam&&feetGap(m)<52)speciesHit(m,MOB_X[m.species].dmg*trongNhan(m),Math.sign(dx)||m.face);
}
// Đợt mới ở Quan Độ: đặt xe trước, kèm hai Khiên Binh lấy từ chỉ tiêu có sẵn nên tổng số quái không đổi.
function datDoanXe(cfg){
 if(!cfg.mix.xe_luong||xeCho>0)return;
 var x=findSpawnX(cfg,MOB_X.xe_luong.w);if(x===null)return;
 mobs.push(makeSpeciesMob("xe_luong",x));
 [-62,82].forEach(function(d){mobs.push(makeSpeciesMob("khien_binh",Math.max(cfg.x[0],Math.min(cfg.x[1]-44,x+d))))});
}
function phaXe(m){
 xeCho=XE.cho;if(player.dead)return;
 var h=Math.min(player.maxHp-player.hp,Math.round(player.maxHp*XE.hoi));
 spawnParticles(m.x+m.w/2,m.y+20,"#ffd36b",22,150);
 if(h>0){player.hp+=h;floatDamage(player.x+player.w/2,player.y-22,"+"+Math.round(h)+" HP","#8dffad");updateHpUI()}
 if(!autoCombat)showToast("Phá Xe Lương! Hồi "+pct(XE.hoi)+" HP");
}
// Tinh Anh Quan Độ: Quét Kích thay cho Trọng Kích, đánh cả hai phía. Trả true khi đang đứng gồng.
function quetTick(m,dt,gan){
 m.quetCd=Math.max(0,(m.quetCd===undefined?2:m.quetCd)-dt);
 var dx=player.x+player.w/2-m.x-m.w/2;
 if(!(m.quet>0)){
  if(!gan||m.attackState||m.quetCd>0||m.spawnT>0||Math.abs(dx)>QUET.gan||feetGap(m)>=52)return false;
  m.quet=QUET.bao;m.face=Math.sign(dx)||m.face;return true;
 }
 if(dialogOpen)return true;
 m.quet-=dt;if(m.quet>0)return true;
 m.quet=0;m.quetCd=QUET.cho;m.attackState="strike";m.attackElapsed=.001;m.daQuet=true;m.attackToken=true;m.heavy=false;
 shakePower=Math.max(shakePower,8);playSfx("swing");spawnParticles(m.x+m.w/2,m.y+m.h,"#ff8a4c",18,170);
 hkKia(function(){var x=player.x+player.w/2-m.x-m.w/2;if(!player.dead&&Math.abs(x)<=QUET.tam&&feetGap(m)<52)speciesHit(m,MOB_TUNE[3].dmg*(m.eliteDamage||1)*QUET.nhan*trongNhan(m),Math.sign(x)||m.face)});
 if(!player.dead&&Math.abs(dx)<=QUET.tam&&feetGap(m)<52)speciesHit(m,MOB_TUNE[3].dmg*(m.eliteDamage||1)*QUET.nhan*trongNhan(m),Math.sign(dx)||m.face);
 return true;
}
var TRONG={tam:280,cao:150,nhan:1.3};
function trongGan(m){ // m có đang được Trống Trận tăng sức không
 if(!m||m.species==="trong_tran")return false;
 return mobs.some(function(q){return q.species==="trong_tran"&&q.hp>0&&Math.abs(q.x+q.w/2-m.x-m.w/2)<=TRONG.tam&&Math.abs(q.y+q.h-m.y-m.h)<=TRONG.cao});
}
function trongNhan(m){return (trongGan(m)?TRONG.nhan:1)*(m&&m.bmNhan||1)}
// Khiên chỉ cản đòn đánh thường từ phía trước mặt; choáng thì khiên hạ xuống. Kỹ năng và thiêu đốt không bị cản.
function khienChan(m){
 var d=m.species&&MOB_X[m.species];if(!d||!d.chan||m.stunT>0)return false;
 var s=Math.sign(player.x+player.w/2-m.x-m.w/2);return !s||s===(m.face||1);
}
// cap = số quái THƯỜNG sống tối đa (Elite/Boss quản lý riêng). mix cộng lại bằng cap.
var SPAWN_CFG={
 0:{cap:10,every:1.5,gap:62,away:270,x:[340,2060],attackers:2,mix:{classic:4,son_lang:3,no_thu:3}},
 1:{cap:14,every:1.3,gap:56,away:270,x:[250,1890],attackers:3,mix:{classic:5,thuong_binh:4,thich_khach:5}},
 2:{cap:12,every:1.5,gap:44,away:210,x:[390,1440],attackers:3,mix:{classic:3,quy_binh:4,u_hon:5}},
 3:{cap:14,every:1.4,gap:56,away:270,x:[430,2260],attackers:3,mix:{classic:2,khien_binh:3,cung_ky:3,trong_tran:2,dia_dao:3,xe_luong:1}}
};
var SPAWN_TRIES=14;
var mobShots=[],spawnTimer=0,visitKills=0,classicTemplates=[],classicSeq=0,spawnStat={ok:0,skip:0,last:"—"};
function spawnCfg(){return SPAWN_CFG[currentMap]||null}
function mobGroup(m){return m.species||"classic"}
function aliveNormal(group){return mobs.reduce(function(n,m){return n+(m.hp>0&&!m.elite&&!m.bmNo&&(!group||mobGroup(m)===group)?1:0)},0)}
function makeSpeciesMob(id,x){
 var d=MOB_X[id];
 return {species:id,x:x,y:420-d.h,w:d.w,h:d.h,hp:Math.round(d.hp*khoNay().hp),max:Math.round(d.hp*khoNay().hp),speed:d.speed,baseSpeed:d.speed,home:x,range:d.range,face:-1,type:d.kind==="ranged"?2:d.kind==="melee"?1:0,
  elite:false,attackTimer:.6+Math.random()*.9,attackState:"",attackElapsed:0,backT:0,kiteT:0,kiteCd:0,struck:false,dashLeft:0,stopK:.78+Math.random()*.22};
}
function makeClassicMob(x){
 var t=classicTemplates[classicSeq++%Math.max(1,classicTemplates.length)],m={};if(!t)return null;
 for(var k in t)m[k]=t[k];
 m.x=m.home=x;m.y=382;m.attackTimer=1;return m;
}
// Thử tối đa SPAWN_TRIES vị trí, chọn chỗ thoáng nhất; trả null nếu không có chỗ hợp lệ.

function neededGroup(cfg){
 var best=null,lack=0;
 Object.keys(cfg.mix).forEach(function(g){if(g==="xe_luong"&&xeCho>0)return;var d=(cfg.mix[g]-aliveNormal(g))/cfg.mix[g];if(d>lack){lack=d;best=g}});
 return best;
}

// Gọi ngay sau khi spawnMobs() tạo đội hình gốc của bản đồ.

var cheNho={};
function biChe(){ // chỉ tính kiểu lại khi bảng vừa mở hoặc màn hình đổi cỡ
 return ["gameMenuOverlay","worldMapOverlay","langOverlay"].some(function(id){
  var e=el(id),m=e&&e.style.display;if(!m||m==="none"){cheNho[id]=null;return false}
  var k=W+"/"+H,c=cheNho[id];if(!c||c.k!==k){var s=getComputedStyle(e),r=e.getBoundingClientRect();c=cheNho[id]={k:k,v:/^rgb\(/.test(s.backgroundColor)&&s.opacity==="1"&&s.visibility==="visible"&&r.left<=0&&r.top<=0&&r.right>=W&&r.bottom>=H}}
  return c.v});
}
function gamePaused(){return md.mo||dialogOpen||player.dead||document.hidden||["gameMenuOverlay","settingsOverlay","worldMapOverlay","langOverlay","bmBang"].some(function(id){var e=el(id);return !!e&&e.style.display!==""&&e.style.display!=="none"})}

function canReinforce(){
 if(pb||bmHt)return false;
 var cfg=spawnCfg();if(!cfg)return mobs.length<11;
 return aliveNormal()+pendingReinforcements.length<cfg.cap&&aliveNormal("classic")+pendingReinforcements.length<cfg.mix.classic;
}
// Auto Farm chỉ đổi bản đồ khi Elite/Boss đã hạ và đã dọn đủ một đợt, nên Elite/Boss vẫn được làm mới như trước.

// Một đòn trúng người chơi: dùng chung cho cận chiến, lao và đạn của quái mới. dir = hướng đòn đánh.
function speciesHit(m,raw,dir,opt){
 opt=opt||{};
 if(player.inv>0||gmImmortal||player.dead)return false;
 var guarded=player.blocking&&player.face===-dir,px=player.x+player.w/2;
 if(guarded&&guardAge<=.18){
  player.inv=.32;playSfx("doHoanHao");combatMessage("ĐỠ HOÀN HẢO!");hitFeedback(false);spawnParticles(px,player.y+24,"#8feaff",18,145);
  if(m&&!opt.shot){m.stunT=Math.max(m.stunT||0,.7);m.attackTimer=1.35;floatDamage(m.x+m.w/2,m.y-12,"PARRY","#9de8ff")}
  return true;
 }
 var dmg=incomingDamage(Math.max(1,Math.round(raw*khoNay().dmg*(guarded?.25:1))));
 player.hp=Math.max(0,player.hp-absorbDamage(dmg));player.inv=guarded?.28:.65;playSfx(guarded?"block":"hurt");hitFeedback(!guarded);
 floatDamage(px,player.y-8,dmg,guarded?"#9de8ff":"#ff7777");spawnParticles(px,player.y+25,guarded?"#9de8ff":"#d94d4d",guarded?8:10,95);
 if(guarded)combatMessage("ĐỠ ĐÒN");
 else{
  player.hitStun=.18;player.hitDir=dir;player.vx=dir*(opt.shot?90:165);if(!opt.shot)player.vy=-120;
  if(opt.curse){var fresh=!(player.curseTimer>0);player.curseTimer=opt.curse;if(fresh){floatDamage(px,player.y-28,"NGUYỀN RỦA","#c69aff");updateCharacterUI()}}
 }
 if(player.hp<=0){player.hp=0;player.dead=true;showToast("Bạn đã gục ngã — chạm màn hình để về làng")}
 updateHpUI();return true;
}
function aimSlope(m,d){return Math.min(1.2,(player.y+24-m.y-m.h+d.shot.y)/Math.max(60,Math.abs(player.x-m.x)))}
var statTimer=0;
function clearCurse(){if(player&&player.curseTimer>0){player.curseTimer=0;updateCharacterUI()}}
function fireMobShot(m,d){
 var dir=m.face||1,s=d.shot,x=m.x+m.w/2+dir*24,y=m.y+m.h-s.y,tx=player.x+player.w/2,ty=player.y+player.h/2;
 var flight=Math.max(.2,Math.abs(tx-x)/s.v),vy=Math.max(-55,Math.min(m.plat||m.fly?230:55,(ty-y)/flight));
 mobShots.push({kind:s.kind,x:x,y:y,vx:dir*s.v,vy:vy,life:s.life,damage:d.dmg*trongNhan(m),age:0,hkN:!!hkBia});
 playSfx("swing");
}
function updateMobShots(dt){
 if(dialogOpen)return;
 mobShots=mobShots.filter(function(p){
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.age+=dt;
  if(!player.dead&&Math.abs(p.x-(player.x+player.w/2))<20&&Math.abs(p.y-(player.y+player.h/2))<30&&speciesHit(null,p.damage,Math.sign(p.vx)||1,{shot:true})){
   spawnParticles(p.x,p.y,p.kind==="soul"?"#b58cff":"#e6d2a4",7,80);return false}
  if(p.hkN&&hkTrung(p.x,p.y,24,36)&&hkThay(function(){return speciesHit(null,p.damage,Math.sign(p.vx)||1,{shot:true})})){spawnParticles(p.x,p.y,"#e6d2a4",7,80);return false}
  if(p.life>0&&p.y<420&&p.x>-20&&p.x<map().width+20)return true;xbTenRoi(p);return false;
 });
 if(player.curseTimer>0){player.curseTimer-=dt;if(player.curseTimer<=0){player.curseTimer=0;updateCharacterUI()}}
}

// AI của quái mới khi đang giao chiến. Tuần tra, quay về tổ, choáng và làm chậm vẫn dùng vòng lặp chung.
function speciesThink(m,dt){
 var d=MOB_X[m.species],dx=player.x+player.w/2-(m.x+m.w/2),dist=Math.abs(dx),dir=Math.sign(dx)||m.face||1;
 var level=Math.abs(player.y+player.h-(m.y+m.h));
 function step(sign,rate){m.x+=sign*m.speed*rate*dt;m.movePhase=(m.movePhase||0)+dt}
 if(player.dead||dialogOpen){m.attackState="";m.attackElapsed=0;return}
 if(d.kind==="drum"){m.face=dir;return}
 if(xb&&xbNghi(m,d,dt)||hc&&hcNghi(m,d,dt)||MAP_RIENG[currentMap]&&MAP_RIENG[currentMap].nghi(m,d,dt))return;
 if(m.attackState){
  m.attackElapsed+=dt;
  if(m.attackState==="windup"){
   if(d.kind==="ranged")m.face=dir;
   if(m.attackElapsed>=d.windup){m.attackState="strike";m.attackElapsed=0;m.struck=false;m.dashLeft=d.dash||0;if(d.kind==="ranged")fireMobShot(m,d);else playSfx("swing")}
  }else if(m.attackState==="strike"){
   if(m.dashLeft>0){var go=Math.min(m.dashLeft,d.dash/d.strike*dt);m.dashLeft-=go;m.x+=m.face*go}
   if(d.kind!=="ranged"&&!m.struck){
    var fwd=(player.x+player.w/2-(m.x+m.w/2))*m.face;
    if(fwd>=-16&&fwd<=d.hit&&level<52&&speciesHit(m,d.dmg*trongNhan(m),m.face,{curse:d.curse})){m.struck=true;xbTrung(m)}
   }
   if(m.attackElapsed>=d.strike){m.attackState="recover";m.attackElapsed=0;if(m.species==="quy_binh")shakePower=Math.max(shakePower,3)}
  }else if(m.attackElapsed>=d.recover){m.attackState="";m.attackElapsed=0;m.attackTimer=d.cd*(.85+Math.random()*.35);m.backT=d.back||0}
  return;
 }
 if(!d.quay||dir===m.face){m.face=dir;m.quayT=0}else if((m.quayT=(m.quayT||0)+dt)>=d.quay){m.face=dir;m.quayT=0}
 if(d.dao&&!(m.daoCd>0)&&!(m.spawnT>0)&&dist>DAO.xa&&player.y+player.h>415){m.an=DAO.ngam;m.roi=0;datBui(m,12);return}
 m.kiteCd=Math.max(0,m.kiteCd-dt);
 function begin(){if(m.attackTimer<=0&&!(m.spawnT>0)&&m.face===dir&&level<(d.kind==="ranged"?mobSight(m):52)&&attackersNow()<spawnLimit()&&xbDuoc(m)){m.attackState="windup";m.attackElapsed=0}}
 if(d.kind==="ranged"){
  if(m.kiteT>0){m.kiteT-=dt;m.face=-dir;step(-dir,d.kite?d.kite[2]:1.35);return}
  if(dist<d.keep[0]&&m.kiteCd<=0){m.kiteT=d.kite?d.kite[0]:.8;m.kiteCd=d.kite?d.kite[1]:3.2;return}
  if(dist>d.keep[1])step(dir,1);else begin();
  return;
 }
 if(m.backT>0){m.backT-=dt;step(-dir,.75);return}
 if(dist>d.stop*(m.stopK||1))step(dir,1);
 else{if(dist<d.hold&&m.attackTimer>.25)step(-dir,.6);begin()}
}

function drawSpeciesMob(m,x,y){
 if(m.fly){drawFlyer(m,x,y);return}
 var d=MOB_X[m.species],S=m.td?xbDoan():XSPR[m.species],now=performance.now(),dead=m.hp<=0,st=m.attackState,e=m.attackElapsed||0,a="idle",i;
 if(m._bx!==undefined&&Math.abs(m.x-m._bx)>9*lastDt)m._moved=now;m._bx=m.x;
 if(dead){a="death";i=Math.min(4,Math.floor((m.deadAt||0)/.14))}
 else if(st){a="attack";i=st==="windup"?Math.min(2,Math.floor(e/d.windup*3)):st==="strike"?(e<d.strike*.65?3:4):5}
 else if(m.hcGam>0){a="attack";i=4}
 else if(m.co>0){a="attack";i=m.co>.35?Math.min(2,Math.floor((1-m.co)*4.6)):3}
 else if(m.hitFlash>0){a="hit";i=m.hitFlash>.08?1:0}
 else if(now-(m._moved||-999)<120){a="run";i=Math.floor(now/(d.speed>80?75:d.speed<45?135:100)+m.home)%6}
 else i=Math.floor(now/220+m.home)%4;
 var day=m.species==="thuy_dao"&&m.spawnT>0&&!m.plat&&!dead;if(day)y-=xbRoiDay(m,x,y);
 var cx=x+m.w/2,fy=y+m.h+1,lift=d.fly&&!dead?9+Math.sin(now/420+m.home)*4:0,face=(m.face||-1)<0?-1:1;
 ctx.save();
 if(!day){ctx.fillStyle="rgba(0,0,0,"+(d.fly?.2:.3)+")";ctx.beginPath();ctx.ellipse(cx,fy-1,m.w*.55,4,0,0,Math.PI*2);ctx.fill()}
 if(dead)ctx.globalAlpha=Math.max(0,Math.min(1,(1-(m.deadAt||0))/.25));
 if(st==="windup"){
  ddTren(function(){
  var w=Math.min(1,e/d.windup);ctx.save();ctx.globalAlpha=.25+.5*w;ctx.strokeStyle=ctx.fillStyle=d.kind==="ranged"?"#ffd36b":"#ff5a4a";
  if(d.kind==="dash"){ctx.fillRect(face>0?cx+10:cx-10-d.dash*w,fy-3,d.dash*w,3)}
  else if(d.kind==="ranged"){ctx.lineWidth=1.2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.moveTo(cx+face*30,fy-d.shot.y);ctx.lineTo(cx+face*(30+110*w),fy-d.shot.y+(m.plat?aimSlope(m,d)*110:6)*w);ctx.stroke()}
  else ctx.fillRect(face>0?cx+8:cx-8-d.hit*w,fy-3,d.hit*w,3);
  ctx.restore();});
 }
 ctx.translate(cx,fy-lift);ctx.scale(face,1);
 if(S&&S.img.complete&&S.img.naturalWidth)ddThan(m,function(){blit(S.img,S.m[a][i],d.k*(tinhAnh(m)?1.12:1))});
 else if(VE_TAM[m.species])ddThanVe(m,75,100,20,function(){VE_TAM[m.species](a,i,m,now)});
 else{ // Dự phòng khi thiếu ảnh: khối đơn giản, không làm hỏng vòng lặp vẽ.
  ctx.fillStyle=d.kind==="ranged"?"#4f8d7c":d.kind==="dash"?"#6b4a52":"#7a5a3a";ctx.fillRect(-m.w/2,-m.h-8,m.w,m.h+8);ctx.fillStyle="#ffe6a6";ctx.fillRect(m.w/2-12,-m.h,6,5);
 }
 ctx.restore();
 if(!dead){
  ddTren(function(){ctx.save();var ta=tinhAnh(m),top=fy-lift-d.bar*(ta?1.12:1)-7,bw=ta?58:44;
  ctx.fillStyle="#170e0f";khungVe(cx-bw/2-1,top-1,bw+2,7);ctx.fillStyle=ta?"#ffbd4a":d.kind==="ranged"?"#5de1b4":d.kind==="dash"?"#f0a04b":d.kind==="drum"||d.kind==="cart"?"#ffd36b":"#ed6758";mauVe(cx-bw/2,top,bw*Math.max(0,m.hp/m.max),5);
  if(ta&&st!=="windup"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";ctx.fillText("TINH ANH",cx,top-4)}
  if(d.kind==="drum"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffd36b";ctx.fillText("TĂNG 30% SÁT THƯƠNG",cx,top-4)}
  if(d.kind==="cart"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffd36b";ctx.fillText("XE LƯƠNG",cx,top-4)}
  if(m.td||m.co>0){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle=m.co>0?"#ffb45d":"#9cc8ff";if(!st)ctx.fillText(m.co>0?"PHẤT CỜ!":"TRƯƠNG DOÃN",cx,top-(ta?15:4))}
  if(st==="windup"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";ctx.fillText(d.chu?d.chu:d.kind==="melee"?"ĐỠ / NÉ":d.kind==="dash"?"LAO TỚI!":d.fly?"MA KHÍ!":"NGẮM BẮN",cx,top-4)}
  ctx.restore()})
 }
}
function drawMobShots(base){
 mobShots.forEach(function(p){
  ctx.save();ctx.translate(p.x,base+(p.y-420));ctx.rotate(Math.atan2(p.vy,p.vx));
  if(p.kind==="bolt"){
   ctx.globalAlpha=.35;ctx.fillStyle="#fff2cc";ctx.fillRect(-34,-1,24,2);ctx.globalAlpha=1;
   ctx.fillStyle="#241712";ctx.fillRect(-14,-2,24,4);ctx.fillStyle="#b98a52";ctx.fillRect(-13,-1,22,2);
   ctx.fillStyle="#c7483f";ctx.fillRect(-15,-3,5,2);ctx.fillRect(-15,1,5,2);ctx.fillStyle="#dfe7ec";ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(8,-4);ctx.lineTo(8,4);ctx.closePath();ctx.fill();
  }else if(p.kind==="hoa"){
   for(var j=5;j>0;j--){ctx.globalAlpha=.16*(6-j);ctx.fillStyle=j>3?"#7d2a16":j>1?"#ff7a2e":"#ffd55e";ctx.beginPath();ctx.arc(4-j*8,Math.sin(p.age*30+j)*2.4,7-j*.8,0,6.284);ctx.fill()}
   ctx.globalAlpha=1;ctx.fillStyle="#241712";ctx.fillRect(-14,-2,26,4);ctx.fillStyle="#b98a52";ctx.fillRect(-13,-1,22,2);ctx.fillStyle="#ff9a2c";ctx.beginPath();ctx.arc(10,0,7+Math.sin(p.age*40)*1.4,0,6.284);ctx.fill();ctx.fillStyle="#fff3b8";ctx.beginPath();ctx.arc(12,0,3.4,0,6.284);ctx.fill();
  }else{
   for(var i=4;i>0;i--){ctx.globalAlpha=.13*(5-i);ctx.fillStyle="#7b3fe0";ctx.beginPath();ctx.arc(-i*8,Math.sin(p.age*14+i)*3,9-i*1.3,0,Math.PI*2);ctx.fill()}
   ctx.globalAlpha=.45;ctx.fillStyle="#8a4cff";ctx.beginPath();ctx.arc(0,0,12+Math.sin(p.age*20)*1.5,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=1;ctx.fillStyle="#c49bff";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();ctx.fillStyle="#f6eeff";ctx.fillRect(-2,-4,5,5);
  }
  ctx.restore();
 });
}
function speciesDebug(){
 var c=spawnCfg(),g=c?Object.keys(c.mix).map(function(k){return k+" "+aliveNormal(k)+"/"+c.mix[k]}).join(" · "):"—";
 return "\nMẬT ĐỘ: "+aliveNormal()+"/"+(c?c.cap:"—")+" · "+g+"\nSPAWN: "+spawnStat.ok+" ok · "+spawnStat.skip+" bỏ · "+spawnStat.last+"\nĐẠN QUÁI: "+mobShots.length+" · ĐỢT: "+visitKills;
}
// ----- HÌNH TẠM QUAN ĐỘ (v5.73) -----
// Vẽ bằng code, gốc tọa độ ở giữa bàn chân, quay phải. Có ảnh thật thì thêm mục cùng tên vào XSPR là hình này tự nhường chỗ.
function qdR(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function qdNguoi(y,hit,mu){ // thân lính: đầu, mũ, giáp
 qdR(-9,y-34,18,20,"#1d1518");qdR(-8,y-33,16,18,hit?"#fff3d0":"#b98a2e");qdR(-8,y-24,16,3,hit?"#ffe6a6":"#6f4d1c");qdR(-8,y-17,16,3,"#4a3018");
 qdR(-7,y-48,14,14,"#1d1518");qdR(-5,y-44,11,9,hit?"#fff":"#e3b48d");qdR(2,y-41,2,3,"#1d1518");qdR(-7,y-50,14,6,hit?"#fff":mu);qdR(-1,y-56,3,6,"#c7483f");
}
var VE_TAM={
 khien_binh:function(a,i,m,now){
  var hit=a==="hit",run=a==="run"?[0,3,5,3,0,-3][i]:0,dam=a==="attack"?[-3,-6,-8,16,12,4][i]:0,ha=a==="attack"&&i>=3?8:0,nho=a==="idle"?[0,1,1,0][i]:0;
  if(a==="death"){ctx.rotate(-Math.min(1.4,(i+1)*.3));nho=0}
  qdR(-8+run,-15,6,15,"#2d2328");qdR(2-run,-15,6,15,"#3b2c22");
  qdNguoi(nho,hit,"#5d6470");
  qdR(-20+dam,-30+nho,44,3,"#7a5530");qdR(22+dam,-32+nho,9,7,"#dfe7ec"); // thương
  ctx.save();ctx.translate(12-ha,nho+ha*.6);qdR(-1,-56,14,52,"#1d1518");qdR(1,-54,10,48,hit?"#fff":"#7f2f33");qdR(1,-54,10,4,"#d9b45c");qdR(1,-10,10,4,"#d9b45c");qdR(3,-35,7,9,"#d9b45c");qdR(5,-33,3,5,"#fff0c0");ctx.restore();
  if(khienChan(m)&&a!=="death"){ctx.globalAlpha=.35+.15*Math.sin(now/160);qdR(25-ha,-56,2,52,"#bfe4ff")}
 },
 cung_ky:function(a,i,m,now){
  var hit=a==="hit",g=a==="run"?i:0,phi=a==="run"?[0,-3,-5,-3,0,1][i]:0,keo=a==="attack"?[2,5,8,0,0,0][i]:0,N=hit?"#fff3d0":"#6b4630",D="#3a2519";
  if(a==="death")ctx.rotate(-Math.min(1.3,(i+1)*.28));
  [[-20,1],[-13,-1],[12,-1],[19,1]].forEach(function(c){var b=a==="run"?Math.sin(g/6*6.283+c[1])*7*c[1]:0;qdR(c[0]+b,-17,5,17,c[1]>0?D:"#52341f");qdR(c[0]+b,-3,5,3,"#1d1518")});
  qdR(-25,-35+phi,50,20,"#1d1518");qdR(-24,-34+phi,48,18,N);qdR(-32,-33+phi,8,17,D);                                     // thân, đuôi
  qdR(18,-50+phi,11,22,"#1d1518");qdR(19,-49+phi,9,21,N);qdR(24,-54+phi,15,11,"#1d1518");qdR(25,-53+phi,13,9,N);qdR(33,-51+phi,2,2,"#1d1518");qdR(17,-52+phi,4,20,D);qdR(24,-57+phi,3,4,D);
  qdR(-10,-36+phi,20,8,"#7f2f33");qdR(-10,-29+phi,20,2,"#d9b45c");
  ctx.save();ctx.translate(-2,-18+phi);ctx.scale(.86,.86);qdNguoi(-4,hit,"#8d5a24");ctx.restore();
  ctx.strokeStyle="#1d1518";ctx.lineWidth=4;ctx.beginPath();ctx.arc(8,-46+phi,15,-1.25,1.25);ctx.stroke();ctx.strokeStyle="#c08a45";ctx.lineWidth=2;ctx.stroke();
  ctx.strokeStyle="#f3ead2";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(13,-60+phi);ctx.lineTo(12-keo,-46+phi);ctx.lineTo(13,-32+phi);ctx.stroke();if(keo)qdR(12-keo,-47+phi,20,2,"#e6d2a4");
 },
 trong_tran:function(a,i,m,now){
  var hit=a==="hit",nhip=(now/1000*2.4+m.home)%1,go=a==="death"?0:nhip<.25?1-nhip*4:0,tay=a==="death"?0:Math.sin(nhip*6.283)*9;
  if(a==="death")ctx.rotate(-Math.min(.9,(i+1)*.2));
  else if(m.hp>0){ctx.save();ctx.globalAlpha=.35*(1-nhip);ctx.strokeStyle="#ff7a4a";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-2,24+nhip*40,5+nhip*7,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
  ctx.save();ctx.translate(-20,0);qdR(-6,-15,5,15,"#2d2328");qdR(2,-15,5,15,"#3b2c22");qdNguoi(0,hit,"#7f2f33");ctx.restore();
  qdR(-4,-10,5,10,"#4a2f1c");qdR(20,-10,5,10,"#4a2f1c");qdR(-6,-5,33,4,"#6a4a2c");
  ctx.fillStyle="#1d1518";ctx.beginPath();ctx.arc(10,-28,22+go*2,0,6.284);ctx.fill();ctx.fillStyle=hit?"#fff":"#a3342f";ctx.beginPath();ctx.arc(10,-28,20+go*2,0,6.284);ctx.fill();ctx.fillStyle=hit?"#fff":"#ecd9ae";ctx.beginPath();ctx.arc(10,-28,15+go*2,0,6.284);ctx.fill();
  ctx.strokeStyle="#7a4a26";ctx.lineWidth=2;ctx.beginPath();ctx.arc(10,-28,9,0,6.284);ctx.stroke();ctx.fillStyle="#7a4a26";ctx.beginPath();ctx.arc(10,-28,4,0,6.284);ctx.fill();
  ctx.strokeStyle="#7a5530";ctx.lineWidth=3;[-1,1].forEach(function(s){ctx.beginPath();ctx.moveTo(-14,-36);ctx.lineTo(2,-46+tay*s);ctx.stroke();qdR(1,-49+tay*s,5,5,"#c7483f")});
 }
};
Object.assign(VE_TAM,{
 dia_dao:function(a,i,m,now){ // lính đào hầm: khăn đất, cuốc chim
  var hit=a==="hit",run=a==="run"?[0,4,6,4,0,-4][i]:0,goc=a==="attack"?[-.9,-1.3,-1.6,.5,.9,.4][i]:-.35;
  if(a==="death")ctx.rotate(-Math.min(1.4,(i+1)*.3));
  qdR(-8+run,-15,6,15,"#3a2c20");qdR(2-run,-15,6,15,"#4a3826");
  qdNguoi(a==="idle"?[0,1,1,0][i]:0,hit,"#8a6a43");
  qdR(-9,-46,18,3,"#c9a26a");qdR(-13,-44,5,9,"#c9a26a");qdR(-9,-33,18,3,"#6d5233");
  ctx.save();ctx.translate(7,-26);ctx.rotate(goc);qdR(-2,-34,4,42,"#1d1518");qdR(-1,-33,2,40,"#8a5c33");
  ctx.fillStyle="#1d1518";ctx.beginPath();ctx.moveTo(-15,-27);ctx.quadraticCurveTo(2,-42,21,-26);ctx.lineTo(2,-31);ctx.fill();
  ctx.fillStyle=hit?"#fff":"#aeb9c2";ctx.beginPath();ctx.moveTo(-12,-29);ctx.quadraticCurveTo(2,-39,18,-28);ctx.lineTo(2,-33);ctx.fill();ctx.restore();
 },
 xe_luong:function(a,i,m,now){ // xe đẩy hai bánh chất bao lương, cờ Viên
  var hit=a==="hit",g=m.x/13,nay=a==="run"?Math.sin(now/90):0;
  if(a==="death"){ctx.rotate(Math.min(.35,(i+1)*.08));ctx.scale(1,1-i*.1)}
  qdR(26,-20,20,4,"#5b3c22");qdR(-34,-25+nay,64,9,"#1d1518");qdR(-33,-24+nay,62,7,hit?"#fff3d0":"#7a5230");
  [[-22,-38],[-4,-38],[13,-38],[-13,-51],[5,-51]].forEach(function(b){ctx.fillStyle="#1d1518";ctx.beginPath();ctx.ellipse(b[0],b[1]+6+nay,11,8.5,0,0,6.284);ctx.fill();ctx.fillStyle=hit?"#fff":"#cfae74";ctx.beginPath();ctx.ellipse(b[0],b[1]+6+nay,9.5,7,0,0,6.284);ctx.fill();qdR(b[0]-2,b[1]-1+nay,4,3,"#8b5f34")});
  qdR(-31,-74+nay,3,50,"#4a2f1c");ctx.fillStyle="#a3342f";ctx.beginPath();ctx.moveTo(-28,-73+nay);ctx.lineTo(-7,-68+nay+Math.sin(now/170)*2);ctx.lineTo(-28,-58+nay);ctx.fill();
  [-18,17].forEach(function(x){ctx.save();ctx.translate(x,-11);ctx.rotate(g);ctx.fillStyle="#1d1518";ctx.beginPath();ctx.arc(0,0,12,0,6.284);ctx.fill();ctx.strokeStyle="#93683d";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,9.5,0,6.284);ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.moveTo(0,-9);ctx.lineTo(0,9);ctx.stroke();ctx.restore()});
 },
 dai_kich:function(a,i,m,now){ // giáp nặng, đại kích hai lưỡi
  var hit=a==="hit",run=a==="run"?[0,3,5,3,0,-3][i]:0,q=m.quet>0?1-m.quet/QUET.bao:0,goc=m.quet>0?-.4-q*1.1:a==="attack"?[-.5,-.9,-1.2,1.5,1.7,.8][i]:.12;
  if(a==="death")ctx.rotate(-Math.min(1.4,(i+1)*.3));
  qdR(-9+run,-15,7,15,"#2d2328");qdR(2-run,-15,7,15,"#3b2c22");qdR(-9+run,-9,7,5,"#8d99a6");qdR(2-run,-9,7,5,"#8d99a6");
  qdNguoi(a==="idle"?[0,1,1,0][i]:0,hit,"#39414f");
  qdR(-14,-36,8,9,"#1d1518");qdR(-13,-35,6,7,"#d9b45c");qdR(6,-36,8,9,"#1d1518");qdR(7,-35,6,7,"#d9b45c");qdR(-7,-30,14,8,hit?"#fff":"#6f7d8d");qdR(-3,-62,6,8,"#e04b3c");
  ctx.save();ctx.translate(9,-26);ctx.rotate(goc);qdR(-2,-46,5,68,"#1d1518");qdR(-1,-45,3,66,"#7f2f33");
  ctx.fillStyle="#1d1518";ctx.beginPath();ctx.moveTo(1,-66);ctx.lineTo(8,-46);ctx.lineTo(-6,-46);ctx.fill();ctx.beginPath();ctx.arc(8,-42,13,-1.4,1.4);ctx.fill();ctx.beginPath();ctx.arc(-6,-42,9,1.75,4.53);ctx.fill();
  ctx.fillStyle=hit?"#fff":"#dfe7ec";ctx.beginPath();ctx.moveTo(1,-62);ctx.lineTo(5,-47);ctx.lineTo(-3,-47);ctx.fill();ctx.beginPath();ctx.arc(9,-42,10,-1.3,1.3);ctx.fill();ctx.beginPath();ctx.arc(-7,-42,6,1.85,4.43);ctx.fill();ctx.restore();
 }
});
function veUDat(m,x,y){ // ụ đất chạy ngầm; rung và có vệt đỏ trước khi trồi lên
 var cx=x+m.w/2,fy=y+m.h+1,now=performance.now(),k=m.roi>0?1-m.roi/DAO.rung:0,dx=k?Math.sin(now/22)*2:0;
 ctx.save();
 if(k)ddTren(function(){ctx.globalAlpha=.3+.45*k;ctx.fillStyle="#ff5a4a";ctx.fillRect(cx-DAO.tam*k,fy-3,DAO.tam*2*k,4)});
 ctx.fillStyle="#2a1c10";ctx.beginPath();ctx.ellipse(cx+dx,fy+1,27+k*5,14+k*9,0,Math.PI,0);ctx.fill();
 ctx.fillStyle="#9a6a38";ctx.beginPath();ctx.ellipse(cx+dx,fy+1,23+k*5,10+k*9,0,Math.PI,0);ctx.fill();
 if(!k)for(var j=1;j<4;j++){ctx.globalAlpha=.55-j*.13;ctx.fillStyle="#e0c08a";ctx.beginPath();ctx.arc(cx-(m.face||1)*(18+j*11),fy-5-j*3,5+j*1.6,0,6.284);ctx.fill()}
 ctx.globalAlpha=1;ctx.fillStyle="#e8c78e";for(var i=0;i<5;i++)ctx.fillRect(Math.round(cx+dx-16+i*7),Math.round(fy-5-k*7-Math.abs(Math.sin(now/90+i*1.7))*6),4,3);
 if(k){ddTren(function(){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffe6a6";ctx.strokeText("TRỒI LÊN!",cx,fy-32);ctx.fillText("TRỒI LÊN!",cx,fy-32)})}
 ctx.restore();
}
var DK_CAO=1.4; // Đại Kích Sĩ vẽ to hơn lính thường
function veDaiKich(m,x,y){
 var S=XSPR.dai_kich,now=performance.now(),dead=m.hp<=0,st=m.attackState,e=m.attackElapsed||0,a="idle",i,cx=x+m.w/2,fy=y+m.h+1,f=(m.face||-1)<0?-1:1;
 if(m._bx!==undefined&&Math.abs(m.x-m._bx)>.05)m._moved=now;m._bx=m.x;
 if(dead){a="death";i=Math.min(4,Math.floor((m.deadAt||0)/.14))}
 else if(m.quet>0){a="attack";i=Math.min(2,Math.floor((1-m.quet/QUET.bao)*3))}
 else if(st){a="attack";i=st==="windup"?Math.min(2,Math.floor(e/classicWindup(m)*3)):st==="strike"?(e<.11?3:4):5}
 else if(m.hitFlash>0){a="hit";i=m.hitFlash>.08?1:0}
 else if(now-(m._moved||-999)<120){a="run";i=Math.floor(now/95+m.home)%6}
 else i=Math.floor(now/220+m.home)%4;
 ctx.save();ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(cx,fy-1,28,4,0,0,Math.PI*2);ctx.fill();
 if(m.quet>0&&!dead)ddTren(function(){var k=1-m.quet/QUET.bao;ctx.globalAlpha=.22+.35*k;ctx.fillStyle="#f0443b";ctx.beginPath();ctx.ellipse(cx,fy-1,QUET.tam,9,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,fy-1,QUET.tam*k,9*k,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1});
 if(m.daQuet&&st==="strike"&&!dead){ctx.globalAlpha=.8*(1-e/.22);ctx.strokeStyle="#ffe6a6";ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(cx,fy-32,QUET.tam*(.6+.4*e/.22),20,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
 if(dead)ctx.globalAlpha=Math.max(0,Math.min(1,(1-(m.deadAt||0))/.25));
 ctx.translate(cx,fy);
 if(S&&S.img.complete&&S.img.naturalWidth){ctx.scale(f,1);ddThan(m,function(){blit(S.img,S.m[a][i],86/S.ref)})}
 else{ctx.scale(f*DK_CAO,DK_CAO);ddThanVe(m,75,100,20,function(){VE_TAM.dai_kich(a,i,m,now)})}
 ctx.restore();
 if(dead)return;
 ddTren(function(){ctx.save();var top=fy-116;ctx.fillStyle="#170e0f";khungVe(cx-30,top-1,60,9);ctx.fillStyle="#ffbd4a";mauVe(cx-29,top,58*Math.max(0,m.hp/m.max),7);
 ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";ctx.fillText("ĐẠI KÍCH SĨ · TINH ANH",cx,top-4);
 if(m.quet>0){ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffb09a";ctx.strokeText("QUÉT KÍCH!",cx,top-17);ctx.fillText("QUÉT KÍCH!",cx,top-17)}
 else if(st==="windup")ctx.fillText("ĐỠ / NÉ",cx,top-14);
 ctx.restore();});
}
// Phong cảnh Quan Độ: hào nước và cầu gỗ (đi qua bình thường), chân tháp canh, lều trại, kho lương Ô Sào.
var chuKho=new Map();
function chuSan(s,x,y,font,mau,vien){ // chữ canh giữa tại x, chân chữ tại y; vien: [màu viền, độ dày]
 var k=s+"|"+font+"|"+mau+"|"+vien+"|"+D,c=chuKho.get(k);
 if(!c){var g,w;c=document.createElement("canvas");g=c.getContext("2d");g.font=font;w=Math.ceil(g.measureText(s).width)+12;c.w=w;c.width=Math.ceil(w*D);c.height=Math.ceil(44*D);
  g.scale(c.width/w,c.height/44);g.font=font;g.textAlign="center";g.fillStyle=mau;if(vien){g.strokeStyle=vien[0];g.lineWidth=vien[1];g.strokeText(s,w/2,30)}g.fillText(s,w/2,30);if(chuKho.size>40)chuKho.clear();chuKho.set(k,c)}
 ctx.drawImage(c,x-c.w/2,y-30,c.w,44);
}
function veQuanDo(base){
 var now=performance.now(),h=map().hao,i,x;
 function thay(a,b){return b>camera-60&&a<camera+W+60}
 function lua(x,y,s){for(var k=0;k<7;k++){var q=(now/700+k/7)%1;ctx.globalAlpha=(1-q)*.8;ctx.fillStyle=k%3?"#ff8a35":"#ffd56b";ctx.fillRect(x+Math.sin(k*2.3+now/300)*s*(1-q),y-q*s*2.2,5*(1-q)+2,7*(1-q)+2)}ctx.globalAlpha=1}
 if(thay(h.x,h.x+h.w)){
  if(!qdDatMoi())qdR(h.x,base-30,h.w,34,"#3a2a22");qdR(h.x,base+4,h.w,canvas.height,"#231a18");
  qdR(h.x+10,base+22,h.w-20,canvas.height,"#274a58");for(i=0;i<9;i++){x=h.x+16+(i*61+now*.012)%(h.w-60);ctx.globalAlpha=.45;qdR(x,base+28+i%4*12,30,2,"#7fb3bd")}ctx.globalAlpha=1;
  if(!qdDatMoi()){ctx.fillStyle="#17212b";ctx.fillRect(h.x,base-30,h.w,30);ctx.globalAlpha=.55;qdR(h.x,base-30,h.w,30,"#5a5a52");ctx.globalAlpha=1}
  for(i=0;i<5;i++)qdR(h.x+18+i*(h.w-44)/4,base+8,8,canvas.height,"#3d2818");
  if(!qdVat("cau",h.x+h.w/2,base+52,h.w+28)){qdR(h.x-14,base-1,h.w+28,12,"#241712");for(x=h.x-13;x<h.x+h.w+10;x+=16)qdR(x,base,14,8,(x/16|0)%2?"#7a5530":"#8a6238");
  for(i=0;i<=6;i++)qdR(h.x-10+i*(h.w+14)/6,base-26,5,26,"#5a3c22");qdR(h.x-10,base-24,h.w+20,4,"#8a6238");qdR(h.x-10,base-13,h.w+20,3,"#6a4a2c")}
 }
 // chân tháp và giằng chéo, đặt sau lưng nhân vật
 [[300,260,0,80],[360,190,80,165],[1850,190,80,165],[1840,260,0,80],[700,270,0,90],[1430,270,0,90]].forEach(function(p){
  if(!thay(p[0],p[0]+p[1]))return;var y0=base-p[2],y1=base-p[3]+10,a=p[0]+12,b=p[0]+p[1]-18,tw=(y0-y1)*.62;
  if(qdVat("thap",p[0]+8+tw/2,y0,tw,y0-y1)){qdVat("thap",p[0]+p[1]-8-tw/2,y0,tw,y0-y1);return}
  ctx.globalAlpha=.8;qdR(a,y1,6,y0-y1,"#4a3222");qdR(b,y1,6,y0-y1,"#4a3222");ctx.strokeStyle="#4a3222";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a+3,y0);ctx.lineTo(b+3,y1);ctx.moveTo(b+3,y0);ctx.lineTo(a+3,y1);ctx.stroke();ctx.globalAlpha=1;
 });
 // cờ Viên trên tháp và trại
 [[545,165],[1855,165],[715,90],[1685,90]].forEach(function(p){
  if(!thay(p[0],p[0]+50))return;var y=base-p[1],w=Math.sin(now/260+p[0])*3;qdR(p[0],y-62,3,62,"#4a3222");ctx.fillStyle="#b98a2e";ctx.beginPath();ctx.moveTo(p[0]+3,y-61);ctx.lineTo(p[0]+36,y-57+w);ctx.lineTo(p[0]+30,y-45+w);ctx.lineTo(p[0]+36,y-33+w);ctx.lineTo(p[0]+3,y-35);ctx.fill();
  chuSan("袁",p[0]+16,y-42+w*.6,"bold 13px GD Icon,Be Vietnam Pro,system-ui","#3a1c14");
 });
 [[770,1],[880,.8],[1480,1],[1610,.8]].forEach(function(p){ // lều dưới sạp
  if(!thay(p[0]-50,p[0]+50))return;var s=p[1];if(qdVat("leu",p[0],base+2,0,66*s))return;ctx.globalAlpha=.85;ctx.fillStyle="#8b7a5c";ctx.beginPath();ctx.moveTo(p[0]-44*s,base);ctx.lineTo(p[0],base-60*s);ctx.lineTo(p[0]+44*s,base);ctx.fill();ctx.fillStyle="#2c211b";ctx.beginPath();ctx.moveTo(p[0]-12*s,base);ctx.lineTo(p[0],base-34*s);ctx.lineTo(p[0]+12*s,base);ctx.fill();ctx.globalAlpha=1;
 });
 KHO_LUONG.forEach(function(k){if(thay(k.x-60,k.x+60)&&khoChay(k.id)){lua(k.x-18,base-34,20);lua(k.x+14,base-46,24)}});
}
function veTrongUy(base){ // dấu đỏ trên đầu quái đang được Trống Trận tăng sức
 mobs.forEach(function(m){
  if(m.hp<=0||duoiDat(m)||!trongGan(m))return;var x=m.x+m.w/2+30,y=base+m.y+m.h-420-((m.species&&MOB_X[m.species].bar)||(m.elite?86:72))-2;
  ctx.fillStyle="#2a0d0d";ctx.beginPath();ctx.moveTo(x-6,y+2);ctx.lineTo(x,y-8);ctx.lineTo(x+6,y+2);ctx.fill();ctx.fillStyle="#ff6a45";ctx.beginPath();ctx.moveTo(x-4,y+1);ctx.lineTo(x,y-6);ctx.lineTo(x+4,y+1);ctx.fill();
 });
}
