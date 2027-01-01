// =====================================================================
// GÓI v5.68 (B) — EXP · QUÁI TẦNG CAO · QUÁI BAY · AUTO FARM · AUTO SELL · ĐỒ RƠI · AURA THỤC
// =====================================================================

// ----- B1. ĐƯỜNG CONG EXP -----
// Mỗi mốc = [cấp, số phút Auto mục tiêu để lên cấp đó, EXP/phút đo được với đồ cơ bản ở map hợp cấp].
// Từ Lv.21: đo ở Hắc Phong Động, đồ Tinh Anh cùng cấp, mức Thường tới Lv.39, Khó Lv.40–54, Ác Mộng từ Lv.55 (v5.70).
// EXP cần = phút × EXP/phút, nội suy theo cấp số nhân giữa hai mốc. Muốn lên cấp nhanh/chậm hơn chỉ cần sửa cột phút.
var XP_CURVE=[[1,1,1060],[10,5,1250],[11,6,2280],[20,11,2760],[21,13,3100],[30,22,3350],[39,30,3400],[40,31,4300],[45,36,4650],[54,47,4950],[55,48,5550],[60,55,5750],[61,58,5750],[69,80,5750]];
function xpNeed(lv){
 var i=1;while(i<XP_CURVE.length-1&&XP_CURVE[i][0]<lv)i++;
 var a=XP_CURVE[i-1],b=XP_CURVE[i],k=Math.max(0,Math.min(1,(lv-a[0])/(b[0]-a[0]))),A=a[1]*a[2],B=b[1]*b[2];
 return Math.round(A*Math.pow(B/A,k)/10)*10;
}
function xpForNext(){return xpNeed(character.level)}
// EXP quái cổ điển theo map; vượt cấp tối đa của map thì mỗi cấp mất 10% cho tới sàn.
// Hắc Phong Động và Quan Độ lấy khoảng cấp theo độ khó (KHO, cột xpRange); Thường và Khó có sàn 60%, Ác Mộng đủ EXP tới Lv.70.
var XP_CLASSIC={0:1,1:1.45,2:2.2,3:3.4},XP_RANGE={0:[10,.1],1:[34,.3],3:[50,.3]};
function xpFactor(mapId,lv,kho){var r=KHO[mapId]?KHO[mapId][kho===undefined?khoMuc(mapId):kho].xpRange:XP_RANGE[mapId];return r?Math.max(r[1],1-Math.max(0,lv-r[0])*.1):1}
function mobXp(m){
 var d=m.species?MOB_X[m.species]:null,base=d?d.xp:(m.type===1?35:25)*(XP_CLASSIC[currentMap]||1)+(m.eliteXp||0);
 return Math.max(1,Math.round(base*khoNay().xp*xpFactor(currentMap,character.level)/(MAP_GATES[currentMap]?matDo:1)));
}
function handleMobKill(m,source){
 if(m.killCredited)return;m.killCredited=true;
 if(m.deadAt===undefined)m.deadAt=0;
 if(m.pb){if(pb){vtHa(m);kills++;playSfx("haQuai");pbHa(m)}return} // phó bản: không EXP, vàng, đồ rơi ngay
 if(bmChan(m)){playSfx("hit");return} // Con Nợ, cướp đường: Bình Minh tự tính thưởng
 vtHa(m);kills++;visitKills++;if(autoCombat)autoFarmStats.kills++;
 playSfx("haQuai");if(TOC_DO[currentMap])baiGan={m:currentMap,k:khoSo()};viecDem("quai");if(tinhAnh(m))viecDem("ta");
 var d=m.species?MOB_X[m.species]:null;
 if(d){var dg=vangFarm(Math.floor(Math.round(d.gold*khoNay().gold)/(matDo*1.3)+Math.random()));character.gold+=dg;if(autoCombat)autoFarmStats.gold+=dg}
 if(m.species==="xe_luong")phaXe(m);if(m.species==="cam_tu"&&xb)xbThungNo(m);
 questOnKill(m);dhDem("quai");gainXp(expFarm(mobXp(m)));
 if(Math.random()<(tinhAnh(m)?ROI.ta:ROI.thuong*bmPhuc()))makeDrop(m);
 if(m.elite){var eg=vangFarm(Math.round((m.eliteReward||9)*khoNay().gold));character.gold+=eg;if(autoCombat)autoFarmStats.gold+=eg;saveCharacter();showToast("Hạ Tinh Anh! +"+eg+" vàng · EXP thưởng")}
 logs.unshift("Hạ "+mobName(m)+(source?" bằng "+source:""));logs=logs.slice(0,2);
}

// ----- B2. QUÁI TẦNG CAO: mỗi vùng có ID, bệ (plat) và giới hạn riêng; tổng số quái của map không đổi -----
var HIGH_ZONES={
 0:[{id:"DN_BE_2",plat:2,g:["no_thu"],cap:1},{id:"DN_BE_3",plat:3,g:["classic"],cap:1},{id:"DN_BE_4",plat:4,g:["no_thu"],cap:1}],
 1:[{id:"TQ_BE_1",plat:1,g:["classic"],cap:1},{id:"TQ_BE_2",plat:2,g:["thuong_binh"],cap:1},{id:"TQ_BE_3",plat:3,g:["classic"],cap:1},{id:"TQ_BE_4",plat:4,g:["thuong_binh"],cap:1}],
 2:[{id:"HP_BE_1",plat:1,g:["classic"],cap:1},{id:"HP_BE_2",plat:2,g:["quy_binh"],cap:1},{id:"HP_BE_3",plat:3,g:["classic"],cap:1}],
 3:[{id:"QD_TRAI_TAY",plat:3,g:["trong_tran"],cap:1},{id:"QD_TRAI_DONG",plat:5,g:["trong_tran"],cap:1},{id:"QD_CAU",plat:4,g:["khien_binh"],cap:1}]
};
SPAWN_CFG[0].x=[450,2020];SPAWN_CFG[1].x=[430,1840];
SPAWN_CFG[2].mix={classic:3,quy_binh:3,u_hon:3,doi_quy:3};
function platOf(m){return m.plat?map().platforms[m.plat]:null}
function highZoneFor(g){
 return (HIGH_ZONES[currentMap]||[]).filter(function(z){return z.g.indexOf(g)>=0&&mobs.filter(function(m){return m.hp>0&&m.zone===z.id}).length<z.cap})[0]||null;
}
// Kiểm tra mặt sàn, chỗ trống, thang lên và khoảng cách với người chơi trước khi đặt quái.
function highSpawnX(z,w,cfg,range){
 var f=map().platforms[z.plat];if(!f||f.w<w+60||!map().ladders.some(function(l){return l.top===f.y&&l.x>f.x&&l.x<f.x+f.w}))return null;
 for(var i=0;i<SPAWN_TRIES;i++){
  var x=f.x+20+Math.random()*(f.w-w-40),c=x+w/2;
  if(range&&(c<range[0]||c>=range[1]))continue;
  if(Math.abs(c-player.x-player.w/2)<cfg.away*.7&&Math.abs(player.y+player.h-420-f.y)<120)continue;
  return x;
 }
 return null;
}
function placeHigh(m,z){var f=map().platforms[z.plat];m.plat=z.plat;m.zone=z.id;m.y=420+f.y-m.h;m.home=m.x;m.range=Math.min(m.range||200,m.species==="no_thu"?330:230)}
function clampPlat(m){var f=platOf(m);if(f)m.x=Math.max(f.x+3,Math.min(f.x+f.w-m.w-3,m.x))}
function mobSight(m){return m.species&&MOB_X[m.species].fly?330:m.plat&&m.species&&MOB_X[m.species].kind==="ranged"?210:80}
function feetGap(m){return Math.abs(player.y+player.h-m.y-m.h)}
function spawnOne(cfg,fade,range){
 if(bmHt)return false;
 if(aliveNormal()+pendingReinforcements.length>=cfg.cap)return false;
 var g=neededGroup(cfg);if(!g)return false;
 var w=g==="classic"?38:MOB_X[g].w,z=highZoneFor(g),x=z?highSpawnX(z,w,cfg,range):null;if(x===null){z=null;x=findSpawnX(cfg,w,range)}
 if(x===null){spawnStat.skip++;spawnStat.last="hết chỗ: "+g;return false}
 var m=g==="classic"?makeClassicMob(x):makeSpeciesMob(g,x);if(!m)return false;
 if(z)placeHigh(m,z);if(m.species&&MOB_X[m.species].fly)initFlyer(m);
 if(fade){m.spawnT=.5;spawnParticles(x+m.w/2,m.y+m.h-16,currentMap===2?"#a98be0":"#d7c39a",8,60)}
 mobs.push(m);spawnStat.ok++;spawnStat.last=g+(z?" "+z.id:"")+" @"+Math.round(x);return true;
}
function findSpawnX(cfg,w,range){
 var best=null,bestGap=-1,px=player.x+player.w/2,x0=range?Math.max(cfg.x[0],range[0]):cfg.x[0],x1=range?Math.min(cfg.x[1],range[1]):cfg.x[1];if(x1-x0<w+20)return null;
 for(var i=0;i<SPAWN_TRIES;i++){
  var x=x0+Math.random()*(x1-x0-w),c=x+w/2,gap=9999;
  if(Math.abs(c-px)<cfg.away||xb&&xbLuaO(c,3))continue;
  if(boss&&bossMapActive()&&!boss.dead&&Math.abs(c-boss.x-boss.w/2)<80)continue;
  for(var j=0;j<mobs.length;j++){if(mobs[j].hp>0&&!mobs[j].plat)gap=Math.min(gap,Math.abs(mobs[j].x+mobs[j].w/2-c))}
  if(gap>=cfg.gap&&gap>bestGap){best=x;bestGap=gap}
 }
 return best;
}
function populateDensity(){
 mobShots=[];visitKills=0;spawnTimer=0;classicSeq=0;
 classicTemplates=mobs.filter(function(m){return !m.elite}).map(function(m){var c={};for(var k in m)c[k]=m[k];return c});
 eliteTemplates=mobs.filter(function(m){return m.elite}).map(function(m){var c={};for(var k in m)c[k]=m[k];return c});
 var cfg=spawnCfg();if(!cfg)return;
 // Chuyển bớt quái cổ điển của đội hình gốc lên bệ thay vì thêm quái mới.
 mobs.forEach(function(m){if(m.elite||m.species)return;var z=highZoneFor("classic"),x=z&&highSpawnX(z,m.w,cfg);if(z&&x!==null){m.x=x;placeHigh(m,z)}});
 datDoanXe(cfg);
 for(var i=0;i<cfg.cap*3&&aliveNormal()<cfg.cap;i++)spawnOne(cfg,false);
}
var eliteTemplates=[];
// Nhân vật dưới Lv.5 ở Đào Nguyên chỉ bị một quái thường ra đòn mỗi lúc.
function spawnLimit(){var c=spawnCfg();return !c?3:currentMap===0&&character.level<5?1:c.attackers}

// ----- B3. QUÁI BAY (chỉ ở Hắc Phong Động) -----
MOB_X.quy_binh.xp=74;MOB_X.thuong_binh.xp=42;MOB_X.thich_khach.xp=47;
Object.assign(MOB_X.u_hon,{xp:64,speed:78,range:360,alt:[26,74],shot:{kind:"soul",v:185,life:2.6,y:22}});
MOB_X.doi_quy={name:"Dơi Quỷ Hắc Phong",map:2,kind:"dive",w:42,h:26,hp:130,dmg:36,speed:165,range:380,xp:62,gold:6,windup:.6,strike:.75,recover:.55,cd:2.3,fly:true,alt:[104,142],diveV:470,k:1,bar:40};
var AIR_ZONE={2:{id:"HP_BAY",x:[400,1440],y:[222,412]}}; // giới hạn vùng bay: x và cao độ (y của chân quái)
function initFlyer(m){var d=MOB_X[m.species];m.fly=true;m.type=2;m.homeY=300+Math.random()*50;m.y=m.homeY-m.h;m.whim=0;m.side=Math.random()<.5?-1:1;m.rad=170;m.phase=Math.random()*6.28;m.vy=0;m.alt=d.alt[0]+Math.random()*(d.alt[1]-d.alt[0])}
function flyThink(m,dt){
 var d=MOB_X[m.species],px=player.x+player.w/2,py=player.y+player.h/2,cx=m.x+m.w/2,cy=m.y+m.h/2,dx=px-cx,dir=Math.sign(dx)||m.face||1;
 if(player.dead||dialogOpen){m.attackState="";m.attackElapsed=0;m.wantY=m.homeY;return}
 if(m.attackState){
  m.attackElapsed+=dt;
  if(m.attackState==="windup"){
   m.face=dir;
   if(d.kind==="dive"&&m.attackElapsed<d.windup*.6||!m.lock)m.lock={x:px,y:py}; // chốt điểm lao trước khi lao để né được
   if(m.attackElapsed>=d.windup){
    m.attackState="strike";m.attackElapsed=0;m.struck=false;
    if(d.kind==="dive"){var L=Math.max(1,Math.hypot(m.lock.x-cx,m.lock.y-cy));m.dvx=(m.lock.x-cx)/L*d.diveV;m.dvy=(m.lock.y-cy)/L*d.diveV;m.face=Math.sign(m.dvx)||m.face;playSfx("swing")}else fireMobShot(m,d);
   }
  }else if(m.attackState==="strike"){
   if(d.kind==="dive"){
    var foot=m.y+m.h,nf=foot+m.dvy*dt,stop=420-4;
    map().platforms.slice(1).forEach(function(f){var t=420+f.y;if(cx>f.x&&cx<f.x+f.w&&foot<=t&&nf>t)stop=Math.min(stop,t)}); // bệ đá chặn cú lao
    m.x+=m.dvx*dt;m.y=Math.min(nf,stop)-m.h;
    if(!m.struck&&Math.abs(px-m.x-m.w/2)<32&&Math.abs(py-m.y-m.h/2)<38&&speciesHit(m,d.dmg,Math.sign(m.dvx)||m.face,{}))m.struck=true;
    if(nf>=stop||m.struck)m.attackElapsed=d.strike;
   }
   if(m.attackElapsed>=d.strike){m.attackState="recover";m.attackElapsed=0;m.lock=null}
  }else if(m.attackElapsed>=d.recover){m.attackState="";m.attackElapsed=0;m.attackTimer=d.cd*(.8+Math.random()*.5)}
  return;
 }
 m.face=dir;m.whim-=dt;
 if(m.whim<=0){m.whim=.7+Math.random()*1.1;m.rad=d.kind==="dive"?40+Math.random()*130:125+Math.random()*115;if(Math.random()<.35)m.side*=-1;m.alt=d.alt[0]+Math.random()*(d.alt[1]-d.alt[0])}
 var goal=px+m.side*m.rad+Math.sin(m.animTime*2.1+m.phase)*26,gx=goal-cx;
 if(Math.abs(gx)>6){m.x+=Math.sign(gx)*Math.min(Math.abs(gx),m.speed*dt);m.movePhase=(m.movePhase||0)+dt}
 m.wantY=player.y+player.h-m.alt+Math.sin(m.animTime*3+m.phase)*9;
 if(m.attackTimer<=0&&!(m.spawnT>0)&&Math.abs(dx)<(d.kind==="dive"?240:300)&&attackersNow()<spawnLimit()&&xbDuoc(m)){m.attackState="windup";m.attackElapsed=0;m.lock=null}
}
// Cao độ của quái bay tách hẳn khỏi trọng lực/mặt sàn của quái đất. Xác rơi xuống sàn gần nhất.
function updateFlyers(dt){
 var z=AIR_ZONE[currentMap];
 mobs.forEach(function(m){
  if(!m.fly||m.meT>0&&m.hp>0)return;
  if(m.hp<=0){m.vy=Math.min(520,(m.vy||0)+900*dt);var fl=floorUnder(m.x+m.w/2,m.y+m.h);m.y=Math.min(fl,m.y+m.h+m.vy*dt)-m.h;return}
  var diving=m.attackState==="strike"&&MOB_X[m.species].kind==="dive";
  if(!diving){
   var active=m.wantY!==undefined&&!m.returning,want=active?m.wantY:m.homeY+Math.sin((m.animTime||0)*2+m.phase)*10,foot=m.y+m.h;
   if(z)want=Math.max(z.y[0],Math.min(z.y[1],want));
   map().platforms.slice(1).forEach(function(f){var t=420+f.y;if(m.x+m.w>f.x&&m.x<f.x+f.w&&want>t-4&&want-m.h<t+20)want=want-m.h/2<t+8?t-6:t+22+m.h}); // không nằm trong bệ đá
   var inSlab=map().platforms.some(function(f){var t=420+f.y;return f.y<0&&m.x+m.w/2>f.x&&m.x+m.w/2<f.x+f.w&&foot>t&&m.y<t+16}),v=(inSlab?360:190)*dt; // lướt nhanh qua bệ khi đổi cao độ
   m.y+=Math.max(-v,Math.min(v,(want-foot)*Math.min(1,dt*(inSlab?14:5))));m.wantY=undefined;
  }
  if(z){m.x=Math.max(z.x[0],Math.min(z.x[1]-m.w,m.x));m.y=Math.max(z.y[0]-m.h,Math.min(420-m.h,m.y))}
 });
}
function floorUnder(x,foot){var r=420;map().platforms.forEach(function(f){var t=420+f.y;if(x>=f.x&&x<=f.x+f.w&&t>=foot-3&&t<r)r=t});return r}
// Dơi Quỷ: hình tạm vẽ điểm ảnh bằng code (40×26, phóng 2 lần): 6 khung bay, 1 lao, 1 trúng đòn, 3 chết.
var batCache={};
function batFrame(kind,i){
 var key=kind+i;if(batCache[key])return batCache[key];
 var c=document.createElement("canvas"),g=c.getContext("2d");c.width=44;c.height=30;
 function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
 var hit=kind==="hit",dead=kind==="death",B=hit?"#f3dcff":"#3a2150",D=hit?"#d9b8f2":"#21122f",M=hit?"#ffffff":"#7a3fa0",a=kind==="dive"?-.95:dead?[.2,-.4,-.7][i]:Math.sin(i/6*Math.PI*2)*.95,cx=22,cy=15;
 [-1,1].forEach(function(s){for(var k=0;k<17;k++){
  var y=cy-1-Math.sin(k/17*1.6)*a*11,len=kind==="dive"?9-k*.35:9-Math.abs((k%6)-3)*1.3-k*.18;
  r(cx+s*(4+k)-(s<0?1:0),y,1,Math.max(2,len),k%6===0?D:M);r(cx+s*(4+k)-(s<0?1:0),y-1,1,2,D)}});
 r(cx-4,cy-6,8,13,D);r(cx-3,cy-5,6,11,B);r(cx-5,cy-10,3,5,D);r(cx+2,cy-10,3,5,D);r(cx-4,cy-9,1,3,M);r(cx+3,cy-9,1,3,M);
 if(dead){r(cx,cy-3,3,1,"#120a18")}else{r(cx-2,cy-3,2,2,"#ff4b3a");r(cx+2,cy-3,2,2,"#ff4b3a");r(cx,cy,1,2,"#fff");r(cx+2,cy,1,2,"#fff")}
 r(cx-3,cy+7,2,2,D);r(cx+1,cy+7,2,2,D);
 return batCache[key]=c;
}
function drawFlyer(m,x,y){
 var d=MOB_X[m.species],S=XSPR[m.species],now=performance.now(),dead=m.hp<=0,st=m.attackState,e=m.attackElapsed||0,cx=x+m.w/2,fy=y+m.h,face=(m.face||-1)<0?-1:1,dy=y-m.y,gy=floorUnder(m.x+m.w/2,m.y+m.h)+dy,i;
 ctx.save();var hgt=Math.max(0,gy-fy);ctx.fillStyle="rgba(0,0,0,"+Math.max(.08,.28-hgt/700)+")";ctx.beginPath();ctx.ellipse(cx,gy-1,Math.max(8,m.w*.5-hgt*.05),3.5,0,0,Math.PI*2);ctx.fill();
 if(st==="windup"){
  ddTren(function(){
  var w=Math.min(1,e/d.windup),to=m.lock||{x:player.x+player.w/2,y:player.y+player.h/2},ox=cx,oy=fy-m.h/2,tx=to.x,ty=to.y+dy;
  ctx.save();ctx.globalAlpha=.3+.5*w;ctx.strokeStyle=d.kind==="dive"?"#ff4a3c":"#c69aff";ctx.lineWidth=d.kind==="dive"?2.5:1.4;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+(tx-ox)*w,oy+(ty-oy)*w);ctx.stroke();ctx.setLineDash([]);
  if(d.kind==="dive"){ctx.beginPath();ctx.arc(tx,ty,24-8*w,0,Math.PI*2);ctx.stroke()}ctx.restore();});
 }
 if(dead)ctx.globalAlpha=Math.max(0,Math.min(1,(1-(m.deadAt||0))/.25));
 if(m.species==="doi_quy"){
  var fr=dead?batFrame("death",Math.min(2,Math.floor((m.deadAt||0)/.2))):m.hitFlash>.06?batFrame("hit",1):st==="strike"?batFrame("dive",0):batFrame("fly",Math.floor(now/(st==="windup"?45:70)+m.home)%6);
  ctx.translate(cx,fy-m.h/2);ctx.scale(face,1);if(dead)ctx.rotate(Math.min(1.5,(m.deadAt||0)*4));else if(st==="strike")ctx.rotate(Math.atan2(m.dvy,Math.abs(m.dvx))*.8);
  ctx.imageSmoothingEnabled=false;ddThan(m,function(){ddVeAnh(fr,0,0,fr.width,fr.height,-42,-30,84,58)});
 }else{
  var a="idle";if(dead){a="death";i=Math.min(4,Math.floor((m.deadAt||0)/.14))}else if(st){a="attack";i=st==="windup"?Math.min(2,Math.floor(e/d.windup*3)):st==="strike"?3:5}else if(m.hitFlash>0){a="hit";i=m.hitFlash>.08?1:0}else if(near01(m,now)){a="run";i=Math.floor(now/100+m.home)%6}else i=Math.floor(now/220+m.home)%4;
  ctx.translate(cx,fy+3);ctx.scale(face,1);
  if(S&&S.img.complete&&S.img.naturalWidth)ddThan(m,function(){blit(S.img,S.m[a][i],d.k*(tinhAnh(m)?1.12:1))});else{ctx.fillStyle="#7c5bb0";ctx.beginPath();ctx.ellipse(0,-26,15,24,0,0,Math.PI*2);ctx.fill()}
 }
 ctx.restore();
 if(!dead){
  ddTren(function(){var top=(m.species==="doi_quy"?fy-m.h/2-34:fy-d.bar*(tinhAnh(m)?.96:.86)),ta=tinhAnh(m),bw=ta?54:42;ctx.save();ctx.fillStyle="#170e0f";khungVe(cx-bw/2-1,top-1,bw+2,7);ctx.fillStyle=ta?"#ffbd4a":d.kind==="dive"?"#c05cf0":"#5de1b4";mauVe(cx-bw/2,top,bw*Math.max(0,m.hp/m.max),5);
  if(ta&&st!=="windup"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";ctx.fillText("TINH ANH",cx,top-4)}
  if(st==="windup"){ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";ctx.fillText(d.kind==="dive"?"LAO XUỐNG!":"MA KHÍ!",cx,top-4)}ctx.restore()});
 }
}
function near01(m,now){if(m._bx!==undefined&&Math.abs(m.x-m._bx)>9*lastDt)m._moved=now;m._bx=m.x;return now-(m._moved||-999)<120}

// ----- B4. AUTO FARM -----
var FARM_KEY="tamquoc_farm_v1",farmPrefs={mode:"all",loot:true,lootMin:0,sell:false,keep:2,when:"wave",limit:40,pg:false,pot:true,mua:true,boQua:false};
function boQuaBoss(){return autoCombat&&farmPrefs.boQua&&!pb}
var FARM_MODES=[["all","Farm toàn bản đồ","Tìm quái ở mọi tầng, hết quái thì làm mới bãi."],["area","Farm khu vực hiện tại","Chỉ đánh trong khu bạn đang đứng khi bật Auto."],["once","Không tự làm mới","Dọn sạch bản đồ rồi dừng Auto."],["travel","Tự chuyển khu vực","Hết quái thì sang bản đồ đã mở kế tiếp."]];
var AUTO_CONFIRM=1.5,autoNav={exit:0},autoV=0,autoState="Đang tắt",autoArea=null,autoSkip=[],autoStuck={ref:null,hp:0,t:0};
function loadFarmPrefs(){
 try{var d=JSON.parse(localStorage.getItem(FARM_KEY)||"{}");for(var k in farmPrefs)if(typeof d[k]===typeof farmPrefs[k])farmPrefs[k]=d[k];if(d.mua===undefined)farmPrefs.pot=true}catch(e){hlLog("đọc thiết lập Auto Farm",e)}
 if(!FARM_MODES.some(function(m){return m[0]===farmPrefs.mode}))farmPrefs.mode="all";
 if(["pick","wave","limit"].indexOf(farmPrefs.when)<0)farmPrefs.when="wave";farmPrefs.keep=Math.max(1,Math.min(5,Math.round(farmPrefs.keep)));farmPrefs.limit=Math.max(10,Math.min(50,farmPrefs.limit));
}
function saveFarmPrefs(){try{localStorage.setItem(FARM_KEY,JSON.stringify(farmPrefs))}catch(e){hlLog("lưu thiết lập Auto Farm",e)}}
function areaCount(){return map().width>1800?3:2}
function areaAt(x){var n=areaCount(),w=map().width/n,i=Math.max(0,Math.min(n-1,Math.floor(x/w)));return {i:i,x:[i*w,i===n-1?1e9:(i+1)*w],name:n===2?["Khu Tây","Khu Đông"][i]:["Khu Tây","Khu Giữa","Khu Đông"][i]}}
function inScope(m){if(bmHt||farmPrefs.mode!=="area"||!autoArea)return true;var c=(m===boss||m.home===undefined?m.x:m.home)+m.w/2;return c>=autoArea.x[0]&&c<autoArea.x[1]}
// Nguồn sự thật duy nhất để quyết định làm mới: quét toàn bộ danh sách quái, không phụ thuộc camera, tầng hay mục tiêu hiện tại.
function farmScan(){
 var r={alive:0,high:0,air:0,pending:pendingReinforcements.length,adds:eliteAdds.filter(function(a){return a.hp>0}).length,boss:0};
 mobs.forEach(function(m){if(!m||!(m.hp>0)||m.bmNo||!inScope(m))return;r.alive++;if(m.fly)r.air++;else if(m.plat)r.high++;if(m.spawnT>0)r.pending++});
 if(bossMapActive()&&boss&&!boss.dead&&boss.hp>0&&inScope(boss)){r.boss=1;r.alive++}
 r.clear=r.alive===0&&r.pending===0&&r.adds===0;return r;
}
function countLivingFarmTargets(){return farmScan().alive}
function tierName(o){if(!o)return "";if(o===boss)return "Boss";if(o.bia)return "Bia Phong Ấn";if(o.fly)return "Trên không";return o.plat?"Bệ "+o.plat:"Mặt đất"}
function autoStatusLine(){var s=farmScan();return autoState+" · còn "+s.alive+" · hạ "+autoFarmStats.kills}
function setAutoCombat(on,msg){
 on=!!on;
 if(on&&!pb&&!mapUnlocked(autoFarmTargetMap)){showToast("🔒 "+MAP_TEN[autoFarmTargetMap]+" chưa mở: "+missingText(autoFarmTargetMap));on=false;if(!autoCombat)return}
 autoCombat=on;autoTarget=null;autoThinkTimer=0;autoFarmPhase="idle";autoFarmTimer=0;autoV=0;autoNav={exit:0};autoSkip=[];autoStuck={ref:null,hp:0,t:0};autoArea=null;autoState=on?"Tìm quái":"Đang tắt";
 if(on){
  langNghi=0;autoLyDo="";autoChet=[];binhBaoHet={};muaCho=0;
  autoFarmStats={xp:0,gold:0,looted:0,sold:0,sellGold:0,broken:0,stones:0,cycles:0,kills:0,boss:0,t:0,luc:0,tot:null};bagFullNotified=false;
  if(!pb&&currentMap!==autoFarmTargetMap)changeMap(autoFarmTargetMap);
  autoArea=areaAt(player.x+player.w/2);
 }
 document.body.classList.toggle("autoOn",on);if(on)nutHien=0;
 var sw=el("autoFarmSwitch");if(sw){sw.textContent=on?"BẬT":"TẮT";sw.classList.toggle("active",on)}
 var b=el("autoCombatBtn");if(b){b.textContent=on?"AUTO: BẬT":"AUTO: TẮT";b.classList.toggle("active",on);b.style.background=on?"linear-gradient(#e8c77e,#9b672d)":"linear-gradient(#4c5c70,#26384c)";b.style.borderColor=on?"#ffe4a0":"#8294a8"}
 updateAutoFarmZoneUI();updateAutoFarmStatsUI();questUiDirty=true;showToast(msg||(on?"Tự động chiến đấu đã bật":"Đã tắt tự động chiến đấu"));
}
function autoFarmUpdate(dt){
 if(!autoCombat){autoFarmPhase="idle";autoFarmTimer=0;return}
 if(player.dead||dialogOpen||recall.t>0||el("worldMapOverlay").style.display==="flex")return;
 if(pb){autoFarmPhase="idle";autoState="Phó bản · tầng "+pb.tang+"/"+pbSoTang(pb.ma);return}
 if(bmHt){autoFarmPhase="idle";autoState=bmHt.C&&bmHt.C.dem?"Giữ hàng rào":"Hộ tống hàng";return}
 if(langNghi>0){langNghi-=dt;if(currentMap===VILLAGE_MAP){autoState="Nghỉ ở "+VILLAGE_NAME;return}langNghi=0}
 if(currentMap===autoFarmTargetMap&&pbAutoVao())return;
 if(currentMap!==autoFarmTargetMap){
  if(!mapUnlocked(autoFarmTargetMap)||!changeMap(autoFarmTargetMap)){setAutoCombat(false,"Khu farm chưa mở khóa · đã dừng Auto");return}
  autoArea=areaAt(player.x+player.w/2);
 }
 var s=farmScan();
 if(!s.clear){autoFarmPhase="idle";autoFarmTimer=0;autoState=autoTarget&&autoTarget.kind!=="loot"&&Math.abs(autoTarget.x-player.x)<140?"Chiến đấu · "+tierName(autoTarget.ref):"Tìm quái · "+(autoTarget?tierName(autoTarget.ref):"toàn map");return}
 // Đã hết quái: chờ xác nhận, nhặt nốt đồ rơi, rồi quét lại lần cuối.
 if(autoFarmPhase!=="verify"){autoFarmPhase="verify";autoFarmTimer=0}
 autoFarmTimer+=dt;autoState=findAutoLoot()?"Nhặt đồ":"Kiểm tra hết quái";
 if(autoFarmTimer<AUTO_CONFIRM||(findAutoLoot()&&autoFarmTimer<12))return;
 if(!farmScan().clear)return;
 if(farmPrefs.sell&&farmPrefs.when==="wave")runAutoSell(true);
 if(inventory.length>=50&&mapLoot().some(function(d){return !!boCua(d.item)})){setAutoCombat(false,"Túi đầy, còn đồ Hoàng Kim dưới đất · đã dừng Auto");return}
 autoFarmPhase="idle";autoFarmTimer=0;autoTarget=null;
 if(farmPrefs.mode==="once"){setAutoCombat(false,"Đã dọn sạch "+MAP_TEN[currentMap]+" · Auto dừng");return}
 autoFarmCycles++;autoFarmStats.cycles++;
 if(farmPrefs.mode==="travel"){
  for(var i=1,vt=MAP_MO.indexOf(currentMap);i<=MAP_MO.length;i++){var t=MAP_MO[(vt+i)%MAP_MO.length];if(mapUnlocked(t)&&t!==currentMap){autoState="Chuyển khu vực";var mau=player.hp;autoFarmTargetMap=t;if(changeMap(t)){player.hp=Math.min(player.maxHp,mau);hoiKhiLamMoi()}return}}
 }
 if(farmPrefs.mode==="area"&&autoArea)refreshArea(autoArea);else refreshMap();
}
// Làm mới tại chỗ, không còn đi vòng qua bản đồ khác (nên không thể lọt qua cổng khóa).
function refreshMap(doiKho){
 var conNo=mobs.filter(function(m){return m.bmNo&&m.hp>0});
 clearMapLoot(currentMap);mobShots=[];bossProjectiles=[];eliteAdds=[];pendingReinforcements=[];autoTarget=null;autoSkip=[];
 spawnMobs();
 mobs.forEach(function(m){ // không cho quái hiện ngay cạnh nhân vật
  var c=m.x+m.w/2,px=player.x+player.w/2;if(!m.plat&&!m.fly&&Math.abs(c-px)<230){var r=px+260<map().width-60,l=px-260>400;m.x=m.home=(c>=px&&r)||!l?Math.min(map().width-m.w-40,px+260):px-260-m.w}m.spawnT=.5});
 mobs=mobs.concat(conNo);
 bossTranhXa();
 player.inv=Math.max(player.inv||0,1);if(doiKho)return;hoiKhiLamMoi();
 showToast("Đã hết quái · làm mới bãi lần "+autoFarmStats.cycles);
}
function refreshArea(a){
 groundLoot=groundLoot.filter(function(d){return d.mapId!==currentMap||d.x<a.x[0]||d.x>=a.x[1]});mapSession++;
 var cfg=spawnCfg(),want=Math.ceil(cfg.cap/areaCount()),n=0,near={cap:cfg.cap,gap:40,away:130,x:cfg.x,mix:cfg.mix};
 for(var i=0;i<want*4&&n<want;i++)if(spawnOne(i<want*2?cfg:near,true,a.x))n++;
 eliteTemplates.forEach(function(t){if(t.home>=a.x[0]&&t.home<a.x[1]&&!mobs.some(function(m){return m.elite&&m.hp>0})){var m={};for(var k in t)m[k]=t[k];m.spawnT=.5;mobs.push(m)}});
 if(!farmScan().alive){ // khu không còn chỗ đặt quái: báo rõ thay vì lặp vô ích
  setAutoCombat(false,a.name+" không có chỗ xuất hiện quái · đã dừng Auto");return}
 hoiKhiLamMoi();showToast("Làm mới "+a.name);
}
function mapLoot(){return groundLoot.filter(function(d){return d.mapId===currentMap})}
function lootWanted(d){return autoLootEnabled&&(Number(d.item.rarity)||0)>=autoLootMinRarity&&inventory.length<50}
function findAutoLoot(){
 var best=null,bd=1e9;mapLoot().forEach(function(d){if(!lootWanted(d)||(farmPrefs.mode==="area"&&autoArea&&(d.x<autoArea.x[0]||d.x>=autoArea.x[1])))return;var v=Math.abs(d.x-player.x)+Math.abs((d.floor||420)-player.y-player.h)*2;if(v<bd){bd=v;best=d}});
 return best;
}
function findAutoTarget(){
 var px=player.x+player.w/2,py=player.y+player.h,best=null,bs=Infinity;
 function see(kind,o,extra){
  var x=o.x+o.w/2,fl=o.fly?py:o.y+o.h,s=(o.fly||pb?Math.abs(x-px)+(Math.abs(fl-py)>14?230+Math.abs(fl-py)*.4:0):duongGia(x,fl))+(extra||0);
  if(o.species==="trong_tran"&&Math.abs(x-px)<520)s*=.05;else if(o===(autoTarget&&autoTarget.ref))s*=.72;if(autoSkip.some(function(k){return k.ref===o}))s+=6000;
  if(s<bs){bs=s;best={kind:kind,ref:o,x:x,y:o.y+o.h}}
 }
 if(bossMapActive()&&boss&&!boss.dead&&boss.hp>0&&(inScope(boss)||Math.abs(boss.x+boss.w/2-px)<260))see("boss",boss);
 mobs.forEach(function(m){if(m.pb){if(m.hp>0)see("mob",m,pbUuTien(m));return}if(m.bmNo&&Math.abs(m.x-px)>160)return;if(m.hp>0&&!duoiDat(m)&&!xbBoQua(m)&&(inScope(m)||m.attackState&&Math.abs(m.x-px)<110))see("mob",m)});
 eliteAdds.forEach(function(a){if(a.hp>0&&Math.abs(a.x-px)<160)see("add",a,40)});
 if(!best&&autoFarmPhase==="verify"){var d=findAutoLoot();if(d)best={kind:"loot",ref:d,x:d.x+10,y:d.floor||420}}
 return best;
}
function playerPlatform(){var f=null,feet=player.y+player.h,c=player.x+player.w/2;if(!player.ground)return null;map().platforms.forEach(function(p,i){if(Math.abs(420+p.y-feet)<4&&c>=p.x-player.w/2&&c<=p.x+p.w+player.w/2)f=i});return f}
// Thang dẫn lên bệ có mặt sàn floor chứa x; null nếu không có.
function thangToi(x,floor){
 var lad=null;map().platforms.forEach(function(p,i){if(!i||Math.abs(420+p.y-floor)>6||x<p.x-30||x>p.x+p.w+30)return;map().ladders.forEach(function(l){if(l.top===p.y&&l.x>p.x&&l.x<p.x+p.w)lad=l})});
 return lad;
}
// Đi tới (x, mặt sàn floor): leo thang của đúng bệ khi cần lên, bước khỏi mép khi cần xuống. Trả hướng ngang, đặt autoV khi leo.
// Bệ tầng hai có chân thang nằm trên bệ tầng một: leo từng chặng, autoNav.up là chặng đang leo, autoNav.via là đích cuối.
function autoGo(x,floor){
 var c=player.x+player.w/2,feet=player.y+player.h,dir=x>=c?1:-1;
 if(player.climbing){autoV=autoNav.up!==undefined&&feet>autoNav.up+2&&(autoNav.up===floor||autoNav.via===floor)?-1:0;return 0}
 if(Math.abs(feet-floor)<=14){autoNav.exit=0;autoNav.up=autoNav.via=undefined;return Math.abs(x-c)<4?0:dir}
 var at=playerPlatform(),lad=thangToi(x,floor),f=at>0?map().platforms[at]:null;
 if(f&&!(lad&&lad.bottom<0&&lad.bottom===f.y&&lad.x>f.x&&lad.x<f.x+f.w)){ // đang ở một bệ khác: xuống đất trước
  if(!autoNav.exit)autoNav.exit=x<f.x?-1:x>f.x+f.w?1:(c-f.x<f.x+f.w-c?-1:1);return autoNav.exit}
 if(at===null)return autoNav.exit||dir;
 autoNav.exit=0;autoNav.via=undefined;
 if(!lad)return dir;
 if(lad.bottom<0&&!f){var duoi=thangToi(lad.x,420+lad.bottom);if(!duoi)return dir;autoNav.via=floor;floor=420+lad.bottom;lad=duoi}
 if(Math.abs(lad.x-c)<9){autoNav.up=floor;autoV=-1;return 0}
 return lad.x>c?1:-1;
}
// Khiên Binh đang chắn: chạy xuyên qua để ra sau lưng. Trên bệ thì chỉ làm khi còn chỗ đứng phía sau.
function vongSau(o){
 if(!khienChan(o))return 0;
 var d=-(o.face||1),x=o.x+o.w/2+d*34,f=o.plat?map().platforms[o.plat]:map().platforms[0];
 return x>f.x+16&&x<f.x+f.w-16?d:0;
}
// Auto rời vùng mưa tên sắp rơi. Vệt lửa chỉ tránh khi HP dưới 45%, vì đứng chờ lửa tắt lúc còn khỏe làm chậm farm hơn là lợi. d: hướng Auto đang muốn đi.
function autoCombatStep(dt){return pb?pbTranh(autoBuoc(dt)):xbTranh(ndTranh(autoBuoc(dt)))}
function ndTranh(d){
 if(!ndMua.length&&!ndLua.length||!player.ground||player.climbing||player.dead)return d;
 var pc=player.x+player.w/2,dat=player.y+player.h>415&&player.hp<player.maxHp*.45,i;
 function nguy(x,them){return x<20||x>map().width-20||ndMua.some(function(z){return z.t<.75&&Math.abs(z.x-x)<ND.mua.r+6+them})||dat&&ndLua.some(function(z){return Math.abs(z.x-x)<ND.lua.r+4+them})}
 if(nguy(pc,4)){for(i=6;i<330;i+=6){var a=nguy(pc+i,8),b=nguy(pc-i,8);if(!a||!b)return !a&&!b?(d||1):a?-1:1}return d}
 return d&&nguy(pc+d*14,4)?0:d;
}
function autoBuoc(dt){
 autoV=0;
 if(!autoCombat||player.dead||dialogOpen||recall.t>0)return 0;
 if(player.climbing&&autoNav.up!==undefined&&player.y+player.h>autoNav.up+2&&(player.hitStun>0||player.skillCast)){autoV=-1;return 0} // bị đánh giữa thang vẫn bám thang
 if(player.skillCast||player.hitStun>0)return 0;
 autoThinkTimer=Math.max(0,autoThinkTimer-dt);
 var gone=!autoTarget||(autoTarget.kind==="loot"?groundLoot.indexOf(autoTarget.ref)<0||!farmScan().clear:!(autoTarget.ref.hp>0)||autoTarget.ref.dead||duoiDat(autoTarget.ref));
 if(gone||autoThinkTimer<=0&&!player.climbing){autoTarget=findAutoTarget();autoThinkTimer=.15}
 if(!player.climbing&&autoSelfSkill())return 0;
 var t=autoTarget;if(!t)return pb&&pb.mo?autoGo(PB_CUA,420):bmHt&&bmHt.xe&&Math.abs(bmHt.xe.x-player.x)>70?autoGo(bmHt.xe.x,420):0;
 if(t.kind==="loot")return autoGo(t.x,t.y);
 if(t.kind==="bia")return biaAuto();
 var o=t.ref;t.x=o.x+o.w/2;t.y=o.y+o.h;watchStuck(o,dt);
 var c=player.x+player.w/2,cy=player.y+player.h/2,feet=player.y+player.h,dx=t.x-c,adx=Math.abs(dx),face=dx>=0?1:-1;
 if(o.fly){ // quái bay: áp sát theo phương ngang, đứng cùng tầng rồi nhảy chém khi nó ở trên cao
  var up=o.y+o.h/2-cy;if(!player.climbing&&adx<130)player.face=face;
  if(player.climbing)return 0;
  if(player.cd<=0&&adx<300&&autoCastSkill(t,dx,up))return 0;
  if(adx<=82&&up>=-44&&up<=48){attack();return adx>60?face:0}
  if(adx<70&&up<-44&&player.ground&&player.cd<=0&&!player.blocking){jump();return 0}
  if(adx<60)return 0;
  var at=playerPlatform(),f=at>0&&map().platforms[at];if(f&&(t.x<f.x-20||t.x>f.x+f.w+20)&&o.homeY>feet)return autoGo(t.x,420);
  return face;
 }
 if(t.kind==="add"){player.face=face;if(adx<=78)attack();return adx>60?face:0}
 var floor=t.kind==="boss"?420:o.plat?420+map().platforms[o.plat].y:420,same=!player.climbing&&Math.abs(feet-floor)<(player.ground?20:48);
 if(!player.climbing&&same)player.face=face;
 if(same&&player.cd<=0&&!player.climbing&&autoCastSkill(t,dx,t.y-feet))return 0;
 if(!same||adx>(t.kind==="boss"?80:74))return autoGo(t.x,floor);
 var vong=t.kind==="mob"&&player.ground&&player.atk<=0?vongSau(o):0;if(vong)return vong;
 attack();return 0;
}
// Quái còn sống nhưng 12 giây không hạ được máu: đổi mục tiêu; nếu lặp lại thì đưa quái về tổ. Không bao giờ reset bãi vì lý do này.
function watchStuck(o,dt){
 autoSkip=autoSkip.filter(function(k){k.t-=dt;return k.t>0&&k.ref.hp>0});
 if(autoStuck.ref!==o||o.hp<autoStuck.hp){autoStuck={ref:o,hp:o.hp,t:0};return}
 autoStuck.t+=dt;if(autoStuck.t<12)return;
 autoStuck.t=0;autoSkip.push({ref:o,t:6});autoTarget=null;autoNav={exit:0};o.stuckN=(o.stuckN||0)+1;
 if(o.stuckN>1&&o!==boss&&o.home!==undefined){o.x=o.home;o.attackState="";o.returning=false;if(o.fly)o.y=o.homeY-o.h}
}
function updateSpawner(dt){
 var cfg=spawnCfg();
 mobs=mobs.filter(function(m){return m.hp>0||!(m.deadAt>(m.pb?pbXac(m):1.1))});
 mobs.forEach(function(m){if(m.spawnT>0)m.spawnT=Math.max(0,m.spawnT-dt)});
 if(!cfg||autoCombat||bmHt){spawnTimer=0;return} // Auto đánh theo đợt: chỉ sinh đợt mới sau khi xác nhận hết quái
 var live=aliveNormal();if(live>=cfg.cap){spawnTimer=0;return}
 spawnTimer+=dt;if(spawnTimer<cfg.every*(live<cfg.cap*.6?.6:1)||gamePaused())return;
 spawnTimer=0;spawnOne(cfg,true);
}
function updateAutoFarmZoneUI(){
 if(MAP_MO.indexOf(autoFarmTargetMap)<0)autoFarmTargetMap=0;
 capNhatKho();var info=khoInfo(autoFarmTargetMap),lvl=character.level||1,f=xpFactor(autoFarmTargetMap,lvl),st=el("autoFarmZoneStatus");
 if(st)st.textContent=mapUnlocked(autoFarmTargetMap)?info.name+" · Lv."+info.min+"–"+info.max+" · "+(lvl<info.min?"Cấp nhân vật thấp hơn khuyến nghị.":f<1?"Vượt cấp khu vực: chỉ nhận "+pct(f)+" EXP.":"Cấp độ phù hợp."):"🔒 "+info.name+" chưa mở · "+missingText(autoFarmTargetMap);
 document.querySelectorAll("[data-auto-farm-zone]").forEach(function(b){var id=Number(b.getAttribute("data-auto-farm-zone")),on=id===autoFarmTargetMap,open=mapUnlocked(id),z=khoInfo(id);
  var chu=(open?"":"🔒 ")+z.name+" · Lv."+z.min+"–"+z.max;if(b.textContent!==chu)b.textContent=chu;b.style.opacity=open?1:.55;b.style.borderColor=on?"#ffe08b":"#9b825d";b.style.background=on?"linear-gradient(#94703d,#59402a)":"linear-gradient(#3a4653,#202b38)"});
}
autoFarmZoneInfo[1].min=10;autoFarmZoneInfo[2].max=70;
function selectAutoFarmZone(id){
 id=Number(id);if(MAP_MO.indexOf(id)<0)return;
 if(!mapUnlocked(id)){showToast("🔒 Chưa mở: "+missingText(id));return}
 autoFarmTargetMap=id;updateAutoFarmZoneUI();if(autoCombat&&currentMap!==id){autoTarget=null;changeMap(id);autoFarmTargetMap=id;autoArea=areaAt(player.x)}
 showToast("Khu Auto Farm: "+autoFarmZoneInfo[id].name);
}
function updateAutoFarmStatsUI(){
 var n=el("autoFarmStats");if(!n)return;var s=farmScan(),a=autoFarmStats;
 n.innerHTML="<b>Trạng thái: "+autoState+"</b>"+(autoLyDo?"<br><span class='qNo'>⚠ "+autoLyDo+"</span>":"")+"<br>Quái còn sống: "+s.alive+" (bệ cao "+s.high+" · bay "+s.air+(s.boss?" · Boss":"")+")"+(bossMapActive()&&choBoss()>0?" · bùa mới sau "+dongHo(choBoss()):"")+"<br>Đã hạ trong phiên: "+(a.kills||0)+" · Làm mới "+a.cycles+" lần"+(autoCombat&&farmPrefs.mode==="area"&&autoArea?"<br>Khu vực: "+autoArea.name:"")+"<br>EXP "+a.xp+" · Vàng +"+a.gold+" · Nhặt "+a.looted+"<br>Đã bán "+a.sold+" món · +"+(a.sellGold||0)+" vàng"+(a.broken?"<br>Đã phân giải "+a.broken+" món · +"+a.stones+" đá":"")+thongKePhien(a);
}
function farmRow(t,s,c){var r=mk("div","settingsRow"),l=mk("div");l.appendChild(mk("b","",t));if(s)l.appendChild(mk("small","",s));r.appendChild(l);r.appendChild(c);return r}
function farmSelect(id,opts,val,fn){var s=mk("select");s.id=id;opts.forEach(function(o){var p=mk("option","",o[1]);p.value=o[0];s.appendChild(p)});s.value=String(val);s.onchange=function(){fn(s.value);saveFarmPrefs();syncFarmPanel()};return s}
function farmToggle(id,get,set){var b=mk("button");b.id=id;b.type="button";b.setAttribute("data-toggle",id);b._get=get;b.onclick=function(){set(!get());saveFarmPrefs();syncFarmPanel()};return b}
function createAutoFarmPanel(){
 if(el("autoFarmPanel"))return;
 var p=mk("div");p.id="autoFarmPanel";var sw=mk("button","","TẮT");sw.id="autoFarmSwitch";sw.type="button";sw.onclick=function(){setAutoCombat(!autoCombat)};
 p.appendChild(farmRow("Tự động chiến đấu","Tự tìm quái ở mọi tầng, đánh, dùng kỹ năng và nhặt đồ.",sw));
 var st=mk("div");st.id="autoFarmStats";p.appendChild(st);
 p.appendChild(farmRow("Chế độ","",farmSelect("autoFarmMode",FARM_MODES,farmPrefs.mode,function(v){farmPrefs.mode=v;autoTarget=null;autoArea=areaAt(player.x+player.w/2)})));
 var note=mk("div","qDim");note.id="autoFarmModeNote";p.appendChild(note);
 p.appendChild(farmRow("Tự bóc bùa gọi boss","Dọn hết quái, Auto tới Bia Phong Ấn bóc bùa rồi đánh boss. Tắt nút này nếu chỉ muốn đánh quái. Gặp bùa đỏ, Auto chỉ gọi boss thường.",farmToggle("autoBoQuaBoss",function(){return !farmPrefs.boQua},function(v){farmPrefs.boQua=!v})));
 p.appendChild(mk("div","qHead","KHU VỰC FARM"));var z=mk("div");z.id="autoZones";autoFarmZoneInfo.filter(function(q){return MAP_MO.indexOf(q.id)>=0}).forEach(function(q){var b=mk("button");b.type="button";b.setAttribute("data-auto-farm-zone",q.id);b.style.cssText="padding:9px;border:1px solid #9b825d;border-radius:8px;color:#fff0ce;font-weight:900;text-align:left";b.onclick=function(){selectAutoFarmZone(q.id)};z.appendChild(b)});p.appendChild(z);taoHangKho(p);
 var zs=mk("div");zs.id="autoFarmZoneStatus";zs.style.cssText="margin:9px 0;line-height:1.5;color:#d9d0bb";p.appendChild(zs);
 var R=function(from,suffix){return rarityNames.map(function(n,i){return [i,n+(suffix||"")]}).slice(from)};
 p.appendChild(mk("div","qHead","NHẶT ĐỒ"));
 p.appendChild(farmRow("Tự nhặt vật phẩm","Bán kính rộng khi bật Auto.",farmToggle("autoLootToggle",function(){return farmPrefs.loot},function(v){autoLootEnabled=farmPrefs.loot=v})));
 p.appendChild(farmRow("Chỉ nhặt từ","",farmSelect("autoLootRarity",R(0," trở lên"),farmPrefs.lootMin,function(v){autoLootMinRarity=farmPrefs.lootMin=Number(v)})));
 p.appendChild(mk("div","qHead","THUỐC"));
 p.appendChild(farmRow("Tự mua thuốc","Khi Auto đang bật và một loại còn từ 3 bình trở xuống thì mua thêm tới 15 bình, mỗi lần tiêu không quá nửa số vàng. Trong phó bản không mua.",farmToggle("autoBuyToggle",function(){return farmPrefs.mua},function(v){farmPrefs.mua=v;muaCho=0})));
 p.appendChild(farmRow("Tự uống thuốc","Khi HP dưới 40% hoặc nội lực dưới 20%, ưu tiên HP.",farmToggle("autoPotToggle",function(){return farmPrefs.pot},function(v){farmPrefs.pot=v;binhBaoHet={}})));
 p.appendChild(mk("div","qHead","TỰ BÁN ĐỒ"));
 p.appendChild(farmRow("Tự động bán đồ","Hoạt động cả khi Auto Farm đang tắt.",farmToggle("autoSellJunkToggle",function(){return farmPrefs.sell},function(v){farmPrefs.sell=v;if(v)runAutoSell(false)})));
 p.appendChild(farmRow("Phân giải thay vì bán","Đồ từ Hiếm trở lên thành Đá Cường Hóa, đồ Thường vẫn bán lấy vàng.",farmToggle("autoBreakToggle",function(){return farmPrefs.pg},function(v){farmPrefs.pg=v})));
 p.appendChild(farmRow("Giữ lại từ","Món thấp hơn mức này sẽ được bán hoặc phân giải.",farmSelect("autoSellKeepRarity",R(1," trở lên"),farmPrefs.keep,function(v){farmPrefs.keep=Number(v)})));
 p.appendChild(farmRow("Thời điểm bán","",farmSelect("autoSellWhen",[["wave","Sau mỗi đợt farm"],["limit","Khi túi đạt ngưỡng"],["pick","Ngay khi nhặt"]],farmPrefs.when,function(v){farmPrefs.when=v})));
 p.appendChild(farmRow("Ngưỡng túi đồ","Dùng cho lựa chọn “Khi túi đạt ngưỡng”.",farmSelect("autoSellLimit",[[20,"20 món"],[30,"30 món"],[40,"40 món"],[45,"45 món"],[50,"50 món (đầy)"]],farmPrefs.limit,function(v){farmPrefs.limit=Number(v)})));
 pbAutoBang(p);
 p.appendChild(mk("div","qDim","Không bao giờ tự bán hay phân giải: đồ khóa 🔒, yêu thích ★, đang mặc, đã cường hóa, vật phẩm nhiệm vụ và mọi trang bị Hoàng Kim."));
 el("menuPaneFarm").appendChild(p);el("bagFilter").onchange=function(){datLoc(this.value)};
 autoLootEnabled=farmPrefs.loot;autoLootMinRarity=farmPrefs.lootMin;syncFarmPanel();updateAutoFarmZoneUI();updateAutoFarmStatsUI();
}
function syncFarmPanel(){
 pbAutoUI();
 document.querySelectorAll("#autoFarmPanel [data-toggle]").forEach(function(b){var v=b._get();b.textContent=v?"BẬT":"TẮT";b.classList.toggle("active",v)});
 var m=FARM_MODES.filter(function(q){return q[0]===farmPrefs.mode})[0];if(el("autoFarmModeNote"))el("autoFarmModeNote").textContent=m[2];
 el("bagAuto").textContent=(farmPrefs.pg?"Tự phân giải đồ: ":"Tự bán đồ: ")+(farmPrefs.sell?"BẬT, giữ từ "+rarityNames[farmPrefs.keep]+" trở lên":"TẮT")+" · chỉnh trong thẻ Auto Farm.";updateAutoFarmStatsUI();
}

// ----- B5. AUTO SELL + BẢO VỆ VẬT PHẨM -----
function isProtected(it){return !it||!!it.thu||!!it.locked||!!it.fav||!!it.quest||!!it.special||(Number(it.rarity)||0)>=HL_RARITY||!!it.setId}
function autoSellable(it){return !isProtected(it)&&!enhancementLevel(it)&&!!slotNames[it.slot]&&(Number(it.rarity)||0)<farmPrefs.keep}
function itemValue(it){return Math.max(0,Math.round((Number(it.value)||0)*(shuCount()>=6?1+SHU_THUONG.vang:1)))}
var sellToastAt=-1e9,sellPending={n:0,g:0,pn:0,da:0};
// r: kết quả của thuHoiDo {n món bán, g vàng, pn món phân giải, da đá}
function reportSale(r){
 if(autoCombat){autoFarmStats.sold+=r.n;autoFarmStats.sellGold+=r.g;autoFarmStats.broken+=r.pn;autoFarmStats.stones+=r.da}
 for(var k in sellPending)sellPending[k]+=r[k];var now=performance.now();if(now-sellToastAt<5000)return; // gộp thông báo, không báo dồn dập
 var p=sellPending,t=[];if(p.n)t.push("Tự bán "+p.n+" món · +"+p.g+" vàng");if(p.pn)t.push("Phân giải "+p.pn+" món · +"+p.da+" đá");
 sellToastAt=now;showToast(t.join(" · "));sellPending={n:0,g:0,pn:0,da:0};
}
function runAutoSell(silentEmpty){
 var sold=inventory.filter(autoSellable);if(!sold.length)return 0;
 var keepSel=inventory[selectedItem];
 inventory=inventory.filter(function(it){return sold.indexOf(it)<0});selectedItem=keepSel?inventory.indexOf(keepSel):-1;
 bagFullNotified=false;reportSale(thuHoiDo(sold));saveCharacter();updateCharacterUI();renderInventory();return sold.length;
}
function collectLoot(){
 var auto=autoCombat&&autoLootEnabled,changed=false;
 for(var i=groundLoot.length-1;i>=0;i--){
  var d=groundLoot[i];if(!d||!d.item||d.mapId!==currentMap)continue;
  if(Math.abs(player.x-d.x)>=(auto?190:42)||Math.abs(player.y+player.h-(d.floor||420))>=(auto?125:50))continue;
  var r=Number(d.item.rarity)||0;if(auto&&r<autoLootMinRarity)continue;
  if(farmPrefs.sell&&farmPrefs.when==="pick"&&autoSellable(d.item)){groundLoot.splice(i,1);nhatDuoc(d.item);reportSale(thuHoiDo([d.item]));changed=true;continue}
  if(inventory.length>=50&&farmPrefs.sell)runAutoSell(true); // túi đầy: bán theo quy tắc, không bao giờ tự xóa đồ
  if(inventory.length>=50){if(!bagFullNotified){showToast("Túi đồ đầy · vật phẩm vẫn nằm dưới đất");mnNoi("tuiDay");bagFullNotified=true}continue}
  groundLoot.splice(i,1);inventory.push(d.item);nhatDuoc(d.item);changed=true;if(autoCombat)autoFarmStats.looted++;else showToast("Đã nhặt: "+d.item.name);playSfx("loot");
  if(farmPrefs.sell&&farmPrefs.when==="limit"&&inventory.length>=farmPrefs.limit)runAutoSell(true);
 }
 if(changed){saveCharacter();updateCharacterUI();renderInventory()}
}
// Bán tay: người chơi tự bấm và có hộp xác nhận nên được bán cả Hoàng Kim. Tự bán và phân giải vẫn dùng isProtected.
function khongBanTay(it){return !it||!!it.thu||!!it.locked||!!it.fav||!!it.quest||!!it.special}
function hoiTui(title,text,ok){el("quickSellTitle").textContent=title;el("quickSellSummary").textContent=text;el("quickSellConfirmBtn").textContent=ok;el("quickSellConfirm").style.display="flex"}
function bulkSale(list,text){
 if(!list.length){showToast("Không có vật phẩm phù hợp để bán");return}
 var total=list.reduce(function(s,it){return s+itemValue(it)},0),hk=list.filter(function(it){return (Number(it.rarity)||0)>=HL_RARITY||!!it.setId}).length,ch=list.filter(enhancementLevel).length,canh=[];
 if(hk)canh.push(hk+" món đồ bộ hoặc Hoàng Kim");if(ch)canh.push(ch+" món đã cường hóa");
 pendingQuickSale={items:list,count:list.length,total:total};
 hoiTui("💰 XÁC NHẬN BÁN",text.replace("#",list.length)+(canh.length?"\n⚠ Trong đó có "+canh.join(" và ")+".":"")+"\nĐồ khóa, yêu thích và vật phẩm nhiệm vụ, đặc biệt được giữ lại.\nTổng nhận: "+total+" vàng.","XÁC NHẬN BÁN");
}
function sellAllUnlocked(){bulkSale(inventory.filter(function(it){return !khongBanTay(it)}),"Bán TẤT CẢ # vật phẩm chưa khóa, không phân biệt phẩm chất.")}
function unlockAllInventory(){
 var list=inventory.filter(function(it){return it.locked});if(!list.length){showToast("Không có món nào đang khóa trong túi");return}
 pendingQuickSale={unlock:true,items:list};
 hoiTui("🔓 MỞ KHÓA TẤT CẢ","Mở khóa "+list.length+" món trong túi đồ? Sau đó BÁN TẤT CẢ sẽ bán được cả những món này.\nDấu yêu thích, đồ đang mặc và đồ trong kho giữ nguyên.","MỞ KHÓA");
}
function confirmQuickSell(){
 if(!pendingQuickSale)return;
 var cho=pendingQuickSale;closeQuickSell();
 if(cho.unlock){cho.items.forEach(function(it){it.locked=false});saveCharacter();renderInventory();showToast("Đã mở khóa "+cho.items.length+" món");return}
 var list=cho.items.filter(function(it){return inventory.indexOf(it)>=0&&!khongBanTay(it)}),total=list.reduce(function(s,it){return s+itemValue(it)},0);
 if(!list.length){showToast("Không tìm thấy vật phẩm hợp lệ để bán");return}
 inventory=inventory.filter(function(it){return list.indexOf(it)<0});bagFullNotified=false;character.gold+=total;playSfx("vang");selectedItem=-1;selectedEquip="";
 saveCharacter();updateCharacterUI();renderInventory();showToast("Đã bán "+list.length+" món · +"+total+" vàng");
}
function toggleFavorite(){var it=monDangChon();if(!it)return;it.fav=!it.fav;saveCharacter();renderInventory();showToast(it.fav?"★ Đã đánh dấu yêu thích: "+it.name:"Đã bỏ yêu thích: "+it.name)}

// ----- B6. ĐỒ RƠI THEO PHIÊN BẢN ĐỒ -----
// Đồ rơi chỉ là phần tử trong groundLoot (tuổi thọ và hiệu ứng nằm ngay trên phần tử, không có timer riêng) nên gỡ khỏi mảng là dọn sạch.
var mapSession=0;
function clearMapLoot(id){mapSession++;groundLoot=groundLoot.filter(function(d){return d.mapId!==id})}
function dropLoot(it,x,foot,extra){
 var c=Math.max(8,Math.min(map().width-28,x)),fl=floorUnder(c+10,foot),d={x:c,y:fl-16,floor:fl,item:it,life:90,mapId:currentMap,session:mapSession};for(var k in extra||{})d[k]=extra[k];groundLoot.push(d);if((Number(it.rarity)||0)>=HL_RARITY)playSfx("hoangKim");else if((Number(it.rarity)||0)>=4)playSfx("roiQuy");return d;
}
// ----- ĐỒ QUÁI RƠI (v6.03) -----
// Phần số lần hạ quái có rơi đồ. ta: Tinh Anh theo đợt và mọi quái ở map toàn Tinh Anh (MAP_TINH_ANH). Đổi thì sửa cột vang, da của TOC_DO.
var ROI={thuong:.02,ta:.05};
var ROI_PHAM=[.50,.33,.13,.035,.005]; // Thường, Hiếm, Tinh Anh, Sử Thi, Truyền Thuyết; tổng bằng 1
var ROI_DA=.12;                       // mỗi lần rơi đồ có thêm từng này cơ hội ra 1 đá; đổi thì sửa cột da của TOC_DO
function phamRoi(){var x=Math.random(),i=ROI_PHAM.length-1;while(i>0&&(x-=ROI_PHAM[i])>=0)i--;return i}
function makeDrop(m){
 if(Math.random()<ROI_DA){enhancementStones++;saveCharacter();showToast("Nhận Đá Cường Hóa · Tổng: "+enhancementStones)}
 var rarity=lenh.legend?4:phamRoi(),it=createDropItem(rarity);
 var x=(m?m.x+m.w/2-10:player.x+player.face*35)+(Math.random()-.5)*36,f=m&&platOf(m);if(f)x=Math.max(f.x+4,Math.min(f.x+f.w-26,x));
 dropLoot(it,x,m?m.y+m.h:player.y+player.h,{dropStyle:rarity>=4?"legendary":rarity>=3?"epic":rarity>=2?"rare":"basic",beam:rarity>=2,beamLife:rarity>=3?2.8:1.8});
 if(!autoCombat||rarity>=3)showToast("Rơi vật phẩm: "+it.name+" ["+rarityNames[rarity]+"]");
}

// ----- Phe Thục: thưởng nhẹ khi cày -----
function shuCount(){return Object.keys(equipment).filter(function(k){var f=factionOf(equipment[k]);return f&&f.id==="shu"}).length}
var SHU_THUONG={xp:.03,vang:.05}; // 3 món: EXP · 6 món: vàng
function vangFarm(v){if(shuCount()<6)return v;v*=1+SHU_THUONG.vang;return Math.floor(v)+(Math.random()<v%1?1:0)} // phần lẻ trả theo xác suất, để quái cho 3 vàng vẫn có thưởng
