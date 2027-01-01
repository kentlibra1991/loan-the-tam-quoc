// ===== XÍCH BÍCH HỎA HẢI (v6.19): map 10, mở ở Lv.50. Ảnh XB_ANH do cat_anh_xich_bich.py tạo =====
// Bố cục (px): 0–380 bến tre (an toàn) · bốn thuyền rộng 320 từ 380 tới 1660 · 1660–2400 soái thuyền của Xích Bích Hỏa Hầu
var XB_MAP=10,XB_SOAI=1660;
// chu: giây giữa hai trận Gió Đông · bao, chay: giây báo trước, giây cháy · lan: cháy bao lâu thì bén sang thuyền xuôi gió · cot: số nhát chém đứt xích
// dung: đứng trong lửa bao lâu thì bén · nguoi, quai: phần HP tối đa mất mỗi giây · cong: đánh quái trong mấy giây trước khi nó chết cháy thì vẫn tính công
var XB={chu:60,bao:3,chay:8,lan:4,cot:3,dung:.7,nguoi:.02,quai:.03,cong:5,no:90,noQuai:.25,co:12,coTam:200,coLau:6};
Object.assign(maps[XB_MAP],{levelMin:50,levelMax:70,platforms:[{x:0,y:0,w:2400},{x:450,y:-85,w:200},{x:770,y:-150,w:200},{x:1090,y:-85,w:200},{x:1410,y:-150,w:200},{x:1700,y:-90,w:170},{x:2190,y:-90,w:170}],
 ladders:[{x:490,top:-85,bottom:0},{x:930,top:-150,bottom:0},{x:1130,top:-85,bottom:0},{x:1570,top:-150,bottom:0},{x:1740,top:-90,bottom:0},{x:2320,top:-90,bottom:0}]});
MAP_TEN[XB_MAP]="Xích Bích Hỏa Hải";
Object.assign(autoFarmZoneInfo[XB_MAP],{min:50,max:70});
KHO[XB_MAP]=[
 {ten:"Thường",cap:50,den:60,hp:6.5,dmg:6.8,dmgBoss:5.5,xp:1.65,gold:1.1,ilvl:[50,62],xpRange:[60,.6],bossHp:320000,bossDa:0},
 {ten:"Khó",cap:60,den:70,hp:9.2,dmg:8,dmgBoss:5.8,xp:2.2,gold:1.5,ilvl:[58,68],xpRange:[70,.6],bossHp:400000,bossDa:2},
 {ten:"Ác Mộng",cap:70,den:70,hp:12,dmg:9,dmgBoss:6.2,xp:2.7,gold:1.85,ilvl:[66,72],xpRange:[70,.6],bossHp:500000,bossDa:5}
];
MOB_TUNE[XB_MAP]={dmg:66,hp:2.7};XP_CLASSIC[XB_MAP]=3.8;
SPAWN_CFG[XB_MAP]={cap:14,every:1.4,gap:44,away:240,x:[420,1720],attackers:3,mix:{thuy_dao:5,hoa_binh:3,thiet_toa:2,thuy_quy:2,cam_tu:2}};
HIGH_ZONES[XB_MAP]=[{id:"XB_THUYEN_1",plat:1,g:["thuy_dao"],cap:1},{id:"XB_DAI_2",plat:2,g:["hoa_binh"],cap:1},{id:"XB_THUYEN_3",plat:3,g:["thuy_dao"],cap:1},{id:"XB_DAI_4",plat:4,g:["hoa_binh"],cap:1}];
regionalBossDefs[XB_MAP]={name:"XÍCH BÍCH HỎA HẦU",ten:"Xích Bích Hỏa Hầu",goi:"HỎA HẦU",title:"XÍCH BÍCH HỎA HẢI · TRÙM KHU VỰC",damage:92,speed:62,armor:0,notice:"XÍCH BÍCH HỎA HẦU SÁI MẠO XUẤT HIỆN!",gd2:"GIAI ĐOẠN 2 · GIÓ ĐÔNG NỔI LÊN!",reward:1100,xp:4200,stones:9,kind:"neo",bo:"chutuoc",x:2060,tam:650};
// ky: chữ riêng trên đầu lúc ra đòn · w, h: khung va chạm · bar: độ cao thanh máu
Object.assign(MOB_X,{
 thuy_dao:{name:"Thủy Quân Đao Thủ",map:10,kind:"melee",w:38,h:46,hp:720,dmg:72,speed:78,range:290,xp:140,gold:24,windup:.5,strike:.22,recover:.6,cd:1,stop:58,hold:0,hit:78,k:1,bar:86},
 hoa_binh:{name:"Hỏa Tiễn Binh",map:10,kind:"ranged",w:36,h:46,hp:540,dmg:60,speed:60,range:360,xp:132,gold:22,windup:.75,strike:.2,recover:.5,cd:2.2,keep:[130,270],shot:{kind:"hoa",v:350,life:1.2,y:52},k:1,bar:86},
 thiet_toa:{name:"Thiết Tỏa Lực Sĩ",map:10,kind:"melee",w:48,h:52,hp:860,dmg:66,speed:52,range:300,xp:165,gold:28,windup:.8,strike:.24,recover:.9,cd:2.4,stop:200,hold:0,hit:220,k:1,bar:102,chu:"XÍCH KÉO · ĐỠ / NHẢY"},
 thuy_quy:{name:"Thủy Quỷ",map:10,kind:"melee",w:38,h:44,hp:520,dmg:70,speed:84,range:420,xp:140,gold:24,windup:.48,strike:.24,recover:.8,cd:1.1,stop:52,hold:0,hit:68,k:1,bar:82,dao:true},
 cam_tu:{name:"Cảm Tử Hỏa Thuyền",map:10,kind:"melee",w:42,h:44,hp:420,dmg:110,speed:104,range:340,xp:125,gold:22,windup:.95,strike:.1,recover:.1,cd:.4,stop:46,hold:0,hit:0,k:1,bar:80,chu:"SẮP NỔ · TRÁNH RA!"},
 do_doc:{name:"Hỏa Kỳ Đô Đốc",map:10,kind:"melee",w:48,h:54,hp:2400,dmg:92,speed:58,range:340,xp:460,gold:46,windup:.6,strike:.24,recover:.7,cd:1.3,stop:74,hold:0,hit:104,k:1,bar:106}
});
Object.keys(XB_ANH.nv).forEach(function(k){var o=XB_ANH.nv[k];if(k==="chu_du")return;if(MOB_X[k]){XSPR[k]={m:o.m,ref:86/o.k,img:newImg(o.src)};MOB_X[k].k=o.k}else o.img=newImg(o.src)});
var XB_VAT={},TERR_XB={g:newImg(XB_ANH.dat.g),gs:XB_ANH.dat.gs,c:XB_ANH.dat.c,p:newImg(XB_ANH.dat.p),ps:XB_ANH.dat.ps,l:newImg(XB_ANH.dat.l)};
Object.keys(XB_ANH.vat).forEach(function(k){XB_VAT[k]=newImg(XB_ANH.vat[k])});
function xbVat(k,x,y,h,lat){var i=qdCo(XB_VAT[k]);if(!i)return;var w=h*i.naturalWidth/i.naturalHeight;ctx.save();ctx.translate(x,y);if(lat)ctx.scale(-1,1);ctx.drawImage(i,-w/2,-h,w,h);ctx.restore()}

// ----- Trạng thái, dựng lại mỗi lần vào map -----
var xb=null,xbMoXem=0;
function xbO(){return currentMap===XB_MAP&&!pb&&!bmHt}
function xbMoi(){return {cho:22,gio:1,lua:[null,null,null,null],cot:[0,1,2].map(function(){return {hp:XB.cot,rung:0}}),dung:0,nhip:0,vung:[],thuyen:[],nua:null,nuaCho:8,ben:0,keo:null,no:[],goi:0}}
function xbThuyen(x){return x>=380&&x<XB_SOAI?Math.floor((x-380)/320):-1} // số thứ tự thuyền ở hoành độ x, -1 là bến hoặc soái thuyền
function xbCotX(i){return 700+320*i}
function xbNuaX(b){return b?[2030,2400]:[XB_SOAI,2030]}
// Có lửa ở x không. sap: tính cả chỗ sẽ cháy trong chừng ấy giây
function xbLuaO(x,sap){
 if(!xb)return false;var i=xbThuyen(x),l=i>=0&&xb.lua[i],n=xb.nua;
 if(l&&(l.chay||l.t<=(sap||0)))return true;
 if(n&&(n.chay||n.t<=(sap||0))){var q=xbNuaX(n.ben);if(x>=q[0]-8&&x<=q[1])return true}
 return xb.vung.some(function(v){return Math.abs(v.x-x)<v.r+6});
}
function xbDot(i,lan){if(i<0||i>3||xb.lua[i]||i===3&&bossConSong())return false;xb.lua[i]={chay:false,t:XB.bao,lan:false,nguon:!lan};return true}
function xbTranGio(){ // chọn một thuyền để bén lửa; hướng gió đổi ngẫu nhiên mỗi trận
 var ds=[0,1,2];if(!bossConSong())ds.push(3);xb.gio=Math.random()<.5?-1:1;
 if(xbDot(ds[Math.floor(Math.random()*ds.length)])){playSfx("khoa");if(!autoCombat)showBossNotice("GIÓ ĐÔNG NỔI · THUYỀN SẮP CHÁY!")}
}
function xbXichChay(i){return !!(xb.lua[i]||xb.lua[i+1])}
// Chém cột xích bằng đòn thường. Gọi một lần mỗi nhát, từ resolvePlayerAttack
function xbChem(dir){
 if(!xb||!xbO())return;var pc=player.x+player.w/2;if(player.y+player.h<372)return;
 xb.cot.forEach(function(c,i){
  var x=xbCotX(i),d=(x-pc)*dir;if(c.hp<=0||d<-14||d>88)return;
  c.hp--;c.rung=.3;spawnParticles(x,388,"#ffd9a0",8,140);playSfx("block");
  if(c.hp>0){floatDamage(x,340,"XÍCH "+c.hp+"/"+XB.cot,"#cfd8e2");return}
  floatDamage(x,340,"ĐỨT XÍCH!","#ffe08a");playSfx("no");shakePower=Math.max(shakePower,5);spawnParticles(x,390,"#9aa4b0",18,190);
  if(xbXichChay(i)){if(!autoCombat)showToast("Lửa không lan qua được nữa");QUESTS.forEach(function(q){if(questStatus(q.id)==="active")q.goals.forEach(function(g,j){if(g.k==="xich")questAdvance(q,j,1)})})}
 });
}

// ----- Nhịp của map -----
function xbTick(dt){
 if(!xbMoXem){xbMoXem=1;checkUnlocks()} // save cũ đã đủ điều kiện thì mở cổng ngay lúc vào game
 if(!xbO()){xb=null;return}if(!xb)xb=xbMoi();if(dialogOpen)return;
 var i,l,pc=player.x+player.w/2,feet=player.y+player.h;
 xb.cot.forEach(function(c){if(c.rung>0)c.rung-=dt});xb.no=xb.no.filter(function(n){return (n.t+=dt)<.55});
 // trận Gió Đông
 if(!xb.lua.some(Boolean)){xb.cot.forEach(function(c){if(c.hp<=0){c.nghi=(c.nghi||0)+dt;if(c.nghi>4){c.hp=XB.cot;c.nghi=0}}});if((xb.cho-=dt)<=0){xb.cho=XB.chu;xbTranGio()}}
 for(i=0;i<4;i++){
  l=xb.lua[i];if(!l)continue;l.t-=dt;
  if(!l.chay){if(l.t<=0){l.chay=true;l.t=XB.chay;playSfx("no");shakePower=Math.max(shakePower,4)}continue}
  if(!l.lan&&l.t<=XB.chay-XB.lan){l.lan=true;var k=i+xb.gio,c=xb.cot[xb.gio>0?i:i-1];if(k>=0&&k<4&&c&&c.hp>0)xbDot(k,true)}
  if(l.t<=0)xb.lua[i]=null;
 }
 // lửa của Hỏa Hầu: mỗi lần một nửa soái thuyền
 if(xb.nua){xb.nua.t-=dt;if(xb.nua.t<=0){if(xb.nua.chay)xb.nua=null;else{xb.nua.chay=true;xb.nua.t=6;playSfx("no");shakePower=Math.max(shakePower,6)}}}
 xb.vung=xb.vung.filter(function(v){return (v.t-=dt)>0});
 // người chơi đứng trong lửa: tới .7 giây mới bén
 var trong=!player.dead&&!gmImmortal&&feet>415&&xbLuaO(pc);xb.dung=trong?xb.dung+dt:Math.max(0,xb.dung-dt*2);
 if(trong&&xb.dung>=XB.dung){
  if(!(player.burnTimer>0))combatMessage("ĐANG CHÁY! RỜI KHỎI LỬA");var n=xb.nua,q=n&&n.chay?xbNuaX(n.ben):null;
  player.burnTimer=.35;player.burnDps=boss&&q&&pc>=q[0]&&pc<=q[1]?incomingDamage(bossDmg(4)*BOSS_ST):player.maxHp*XB.nguoi;
 }
 // quái đứng trong lửa
 mobs.forEach(function(m){if(m.hitFlash>0)m.xbD=gioChoi;if(m.xbHang>0){m.xbHang-=dt;m.attackTimer=Math.max(0,(m.attackTimer||0)-dt*.15)}});
 if((xb.nhip-=dt)<=0){xb.nhip=.5;mobs.forEach(function(m){
  if(!(m.hp>0)||m.plat||m.elite||m.td||m.bmNo||m.bmCuop||m.spawnT>0||duoiDat(m))return;var j=xbThuyen(m.x+m.w/2);if(j<0||!xb.lua[j]||!xb.lua[j].chay)return;
  var d=Math.max(1,Math.round(m.max*XB.quai*.5));m.hp-=d;floatDamage(m.x+m.w/2,m.y-8,d,"#ff9b52");spawnParticles(m.x+m.w/2,m.y+20,"#ff8b35",3,60);
  if(m.hp<=0){if(gioChoi-(m.xbD===undefined?-99:m.xbD)<=XB.cong)handleMobKill(m,"lửa Gió Đông");else{m.killCredited=true;if(m.deadAt===undefined)m.deadAt=0}}
 })}
 // bị xích kéo
 if(xb.keo){var K=xb.keo;K.t-=dt;if(player.dead||K.t<=0)xb.keo=null;else{var s=Math.min(1,dt/Math.max(dt,K.t+dt));player.x+=(K.x-player.w/2-player.x)*s;player.vx=0}}
 mobs.forEach(function(m){if(m.species==="do_doc"&&m.hp>0)xbCo(m,dt)});
 xbBossTick(dt);
}
// Hỏa Kỳ Đô Đốc phất cờ: đổi hướng gió, quân quanh đó ra đòn nhanh hơn
function xbCo(m,dt){
 if(m.co>0){m.co-=dt;if(m.co<=.35&&!m.daCo){m.daCo=true;xb.gio*=-1;playSfx("skill");floatDamage(m.x+m.w/2,m.y-46,"ĐỔI GIÓ "+(xb.gio>0?"▶":"◀"),"#ffb45d");
  mobs.forEach(function(q){if(q!==m&&q.hp>0&&Math.abs(q.x-m.x)<=XB.coTam)q.xbHang=XB.coLau})}return}
 m.coCd=(m.coCd===undefined?3:m.coCd)-dt;if(m.coCd>0||m.attackState||m.stunT>0||m.spawnT>0||player.dead||Math.abs(player.x-m.x)>340)return;
 m.co=1;m.daCo=false;m.coCd=XB.co;
}

// ----- Luật riêng của quái -----
function xbDoiHinh(){ // spawnMobs gọi: chỉ đặt Tinh Anh, quái thường do populateDensity rải
 var m=makeSpeciesMob("do_doc",1500);m.elite=true;m.eliteRank=1;m.eliteRole="none";m.eliteAbility="none";m.abilityCooldown=1e9;m.eliteReward=74;mobs.push(m);
}
function xbDuoc(m){return m.species!=="thiet_toa"||!mobs.some(function(q){return q!==m&&q.species==="thiet_toa"&&q.hp>0&&(q.attackState==="windup"||q.attackState==="strike")})} // mỗi lúc một sợi xích
function xbNghi(m,d,dt){ // trả true khi đã tự xử lý lượt này
 if(m.species==="do_doc"&&m.co>0)return true;
 if(m.species!=="cam_tu"||m.attackState!=="windup")return false;
 m.attackElapsed+=dt;if(m.attackElapsed>=d.windup)xbTuNo(m,d);return true;
}
function xbTuNo(m,d){ // tự nổ: không thưởng
 var x=m.x+m.w/2,y=m.y+m.h;function don(){var dx=player.x+player.w/2-x;if(!player.dead&&Math.abs(dx)<=XB.no&&Math.abs(player.y+player.h-y)<70)speciesHit(m,d.dmg*trongNhan(m),Math.sign(dx)||1,{shot:true})}
 don();hkKia(don);m.hp=0;m.killCredited=true;m.deadAt=0;m.attackState="";xbNoHinh(x,y);
}
function xbNoHinh(x,y){if(xb)xb.no.push({x:x,y:y,t:0});spawnParticles(x,y-22,"#ff9a35",26,230);spawnParticles(x,y-22,"#3a2a24",12,150);shakePower=Math.max(shakePower,7);playSfx("no")}
function xbThungNo(m){ // bị hạ trước khi tới nơi: thùng lửa nổ vào đồng bọn
 var x=m.x+m.w/2,y=m.y+m.h,s=mapSession;later(.14,function(){
  if(!xbO()||s!==mapSession)return;xbNoHinh(x,y);
  mobs.forEach(function(q){if(q===m||!(q.hp>0)||q.elite||q.td||duoiDat(q)||Math.abs(q.x+q.w/2-x)>XB.no+q.w/2||Math.abs(q.y+q.h-y)>70)return;
   var h=Math.round(q.max*XB.noQuai);floatDamage(q.x+q.w/2,q.y-14,h,"#ffb45d");q.hp-=h;q.hitFlash=.2;if(q.hp<=0)handleMobKill(q,"thùng lửa")});
 });
}
function xbTrung(m){ // đòn của quái vừa chạm người chơi
 if(m.species!=="thiet_toa")return;if(m.stunT>0){m.stunT=1.5;return}
 if(!player.blocking&&!hkBia&&!player.dead&&xb)xb.keo={x:m.x+m.w/2+m.face*50,t:.22};
}
function xbTenRoi(p){if(p.kind==="hoa"&&xb&&p.y>395&&p.x>380&&p.x<2390){xb.vung.push({x:p.x,t:2,r:24});if(xb.vung.length>6)xb.vung.shift();spawnParticles(p.x,414,"#ff9a35",7,90)}}

// ----- BOSS SÁI MẠO -----
// attackKind: 4 Trảm Neo (trước mặt) · 6 Thiết Tỏa Hoành Giang (quét sát đất hai phía, nhảy qua, trúng thì bị kéo) · 5 Hỏa Thuyền (vùng báo dưới chân)
var XB_BOSS={chem:{dai:190,cao:120,dmg:28,bao:1},quet:{dai:330,dmg:24,bao:1.15},thuyen:{r:130,dmg:34,bao:1.4},gio:{moi:14,bao:3}};
var XB_DON=["","","","","TRẢM NEO","HỎA THUYỀN","THIẾT TỎA HOÀNH GIANG"];
function xbChon(xa){
 var k=(boss.gd2?[6,5,4,5]:[4,6,5])[(boss.attackCount-1)%(boss.gd2?4:3)];
 if(k===6&&(xb&&xb.nua||xa>XB_BOSS.quet.dai))k=5;if(k===4&&xa>XB_BOSS.chem.dai-20)k=5;return k;
}
function xbBao(k){return (k===6?XB_BOSS.quet:k===5?{bao:.8}:XB_BOSS.chem).bao*(boss.gd2&&k!==6?.9:1)}
function xbGoiThuyen(){if(!xb)return;var r=XB_BOSS.thuyen.r;xb.thuyen.push({x:Math.max(420,Math.min(2400-r,player.x+player.w/2)),t:XB_BOSS.thuyen.bao,h:player.x<boss.x+boss.w/2?1:-1})}
function xbRaDon(){
 var bc=boss.x+boss.w/2,d=boss.face||1,C=XB_BOSS.chem,Q=XB_BOSS.quet;playSfx("boss");shakePower=Math.max(shakePower,boss.attackKind===5?4:10);boss.xbRa={k:boss.attackKind,t:0,f:d};
 function chem(){var x=(player.x+player.w/2-bc)*d;if(x>-46&&x<C.dai&&player.y+player.h>420-C.cao)bossHit(bossDmg(C.dmg),d,true)}
 function quet(){var x=player.x+player.w/2-bc,mau=player.hp;if(Math.abs(x)<Q.dai&&player.y+player.h>420-34&&bossHit(bossDmg(Q.dmg),x>=0?1:-1,true)&&player.hp<mau&&!player.blocking&&!hkBia&&xb)xb.keo={x:bc+(x>=0?1:-1)*74,t:.25}}
 if(boss.attackKind===4){for(var i=0;i<4;i++)spawnParticles(bc+d*(40+i*42),412,i%2?"#ffd9a0":"#ff7a2e",9,170);chem();hkKia(chem)}
 else if(boss.attackKind===6){quet();hkKia(quet)}
}
function xbBossTick(dt){
 if(boss&&boss.xbRa&&(boss.xbRa.t+=dt)>.5)boss.xbRa=null;
 if(!bossConSong()){xb.thuyen=[];xb.nua=null;xb.goi=0;xb.nuaCho=6;return}
 xb.thuyen=xb.thuyen.filter(function(z){
  z.t-=dt;if(z.t>0)return true;var T=XB_BOSS.thuyen;function trung(){var x=player.x+player.w/2-z.x;if(Math.abs(x)<T.r&&player.y+player.h>420-96)bossHit(bossDmg(T.dmg),z.h,false)}
  trung();hkKia(trung);xbNoHinh(z.x-40,420);xbNoHinh(z.x+40,420);shakePower=Math.max(shakePower,11);return false});
 if(boss.gd2&&!xb.nua&&!(boss.telegraph>0&&boss.attackKind===6)&&(xb.nuaCho-=dt)<=0){xb.nuaCho=XB_BOSS.gio.moi-9;xb.ben=1-xb.ben;xb.nua={ben:xb.ben,chay:false,t:XB_BOSS.gio.bao};showBossNotice("GIÓ ĐÔNG NỔI · "+(xb.ben?"MŨI":"ĐUÔI")+" SOÁI THUYỀN SẮP CHÁY!");playSfx("khoa")}
 if(!xb.goi&&boss.hp<=boss.max*.3){
  xb.goi=1;showBossNotice("HỎA HẦU: THỦY QUỶ, LÊN THUYỀN!");
  function dat(id,x){var m=makeSpeciesMob(id,Math.max(XB_SOAI+20,Math.min(2340,x)));m.spawnT=.5;m.home=m.x;mobs.push(m);return m}
  dat("thuy_quy",boss.x-150);dat("thuy_quy",boss.x+190);if(boss.kho===2){var d=dat("do_doc",boss.x-230);d.td=true;d.hp=d.max=Math.round(d.max*.7)}
 }
}
function xbKhungBoss(){
 var b=boss,now=performance.now(),k;if(b._qx!==undefined&&Math.abs(b.x-b._qx)>.05)b._qm=now;b._qx=b.x;
 if(b.telegraph>0){k=Math.max(0,Math.min(.999,1-b.telegraph/(b.telMax||1)));return b.attackKind===6?["quet",Math.floor(k*3)]:b.attackKind===5?["goi",Math.floor(k*4)]:["attack",Math.floor(k*3)]}
 if(b.xbRa){k=Math.min(.999,b.xbRa.t/.5);return b.xbRa.k===6?["quet",3+Math.floor(k*3)]:b.xbRa.k===5?["goi",4+Math.floor(k*2)]:["attack",3+Math.floor(k*3)]}
 if(b.hitFlash>.1)return ["hit",0];if(now-(b._qm||-999)<120)return ["run",Math.floor(now/130)%6];return ["idle",Math.floor(now/250)%4];
}
function xbVeBoss(a,i){var o=XB_ANH.nv.sai_mao;if(!qdCo(o.img))return;ctx.save();if((boss.face||1)<0)ctx.scale(-1,1);blit(o.img,o.m[a][i],o.k);ctx.restore()}

// ----- AUTO: rời thuyền sắp cháy, nhảy qua xích, tránh hỏa thuyền, chém xích khi tiện tay -----
function xbBoQua(o){return !!xb&&o!==boss&&!o.plat&&xbLuaO(o.x+o.w/2,.8)} // không chọn mục tiêu đang ở trong lửa
function xbTranh(d){
 if(!xb||!xbO()||player.dead||player.climbing)return d;
 var pc=player.x+player.w/2,i;if(bossConSong()&&boss.telegraph>0&&boss.attackKind===6&&boss.telegraph<.24&&player.ground&&Math.abs(boss.x+boss.w/2-pc)<XB_BOSS.quet.dai+20&&player.y+player.h>415){jump();return 0}
 if(!player.ground||player.y+player.h<415)return d;
 function nguy(x,them){return x<20||x>2380||xbLuaO(x,1.6)||xb.thuyen.some(function(z){return Math.abs(z.x-x)<XB_BOSS.thuyen.r+8+them})}
 if(nguy(pc,4)){for(i=8;i<700;i+=8){var a=nguy(pc+i,10),b=nguy(pc-i,10);if(!a||!b)return !a&&!b?(d||-xb.gio):a?-1:1}return d}
 for(i=0;i<3;i++){var c=xb.cot[i],x=xbCotX(i);if(c.hp>0&&xbXichChay(i)&&Math.abs(x-pc)<74&&player.cd<=0&&!player.skillCast&&!(player.hitStun>0)){player.face=x>=pc?1:-1;attack();return 0}}
 return d&&bossConSong()&&autoTarget&&autoTarget.kind==="boss"&&nguy(pc+d*16,4)?0:d; // chờ lửa tắt rồi mới bước vào chỗ boss đứng
}

// ----- HÌNH CỦA MAP -----
function xbLuaAnh(n){ // bốn dáng lưỡi lửa vẽ sẵn: chân vàng, thân cam, mép đỏ gạch
 return klGiu("xblua"+n,72,112,function(g){g.translate(36,106);var L=[-9,6,-3,10][n];
  [["#6a2410",1.12,1.03],["#e2571a",1,1],["#ff9a2c",.76,.8],["#ffd55e",.5,.56],["#fff6cf",.26,.32]].forEach(function(c){
  var W=30*c[1],H=96*c[2],e=L*c[2];g.fillStyle=c[0];g.beginPath();g.moveTo(-W*.5,0);g.bezierCurveTo(-W*1.15,-H*.2,-W*.7,-H*.42,-W*.42+e*.3,-H*.66);g.quadraticCurveTo(-W*.16+e*.4,-H*.5,-W*.1+e*.5,-H*.58);g.quadraticCurveTo(e*.4,-H*.84,e,-H);g.quadraticCurveTo(W*.34+e*.6,-H*.74,W*.3+e*.3,-H*.52);g.quadraticCurveTo(W*.56,-H*.56,W*.66,-H*.72);g.bezierCurveTo(W*.98,-H*.36,W*.98,-H*.14,W*.5,0);g.closePath();g.fill()})});
}
function xbKhoi(x,y,r,a){if(a<=0)return;var im=klGiu("xbkhoi",64,64,function(g){var q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,"rgba(26,20,22,.85)");q.addColorStop(.6,"rgba(34,26,28,.4)");q.addColorStop(1,"rgba(34,26,28,0)");g.fillStyle=q;g.fillRect(0,0,64,64)});var al=ctx.globalAlpha;ctx.globalAlpha=al*a;ctx.drawImage(im,x-r,y-r,r*2,r*2);ctx.globalAlpha=al}
function xbLuaHang(x0,x1,base,a,truoc){ // một dải lửa trên boong. truoc: hàng thấp phía trước nhân vật
 var t=performance.now(),buoc=truoc?34:27,x,n;if(x1<camera-40||x0>camera+W+40||a<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,a);
 for(x=x0+12,n=0;x<x1-6;x+=buoc,n++){if(x<camera-40||x>camera+W+40)continue;
  var h=((truoc?24:50)+(n*37%5)*(truoc?3:7))*(.82+.22*Math.sin(t/90+n*2.3))*Math.min(1,a*1.2),w=h*.62;
  if(!truoc)xbKhoi(x+xb.gio*((t/14+n*31)%60)*.6,base-h-((t/14+n*31)%60)*1.5,20,.5*(1-((t/14+n*31)%60)/60));
  ctx.drawImage(xbLuaAnh((Math.floor(t/110)+n)%4),x-w/2+(truoc?9:0),base+(truoc?7:3)-h,w,h)}
 ctx.restore();if(!truoc)klQuang((x0+x1)/2,base-20,(x1-x0)*.62,70,"255,140,50",.3*a);
}
function xbXich(x0,y0,x1,y1,vong,a){ // dây xích võng
 var n=Math.max(2,Math.round(Math.abs(x1-x0)/9)),i;ctx.save();ctx.globalAlpha*=a;for(i=0;i<=n;i++){var k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k+vong*4*k*(1-k);ctx.fillStyle="#1c1f26";ctx.beginPath();ctx.ellipse(x,y,5.4,i%2?2.2:3.6,0,0,6.284);ctx.fill();ctx.fillStyle=i%2?"#77808c":"#9aa3af";ctx.beginPath();ctx.ellipse(x,y,3.8,i%2?1:2.2,0,0,6.284);ctx.fill();if(!(i%2)){ctx.fillStyle="#2a2e37";ctx.fillRect(x-1.6,y-.8,3.2,1.6)}}ctx.restore();
}
function xbChu(t,x,y,mau){ctx.globalAlpha=1;ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle=mau||"#ffe3a1";ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
function xbVe(base){ // sau lưng nhân vật
 if(!xb)xb=xbMoi();var t=performance.now()/1000,i;function thay(a,b){return b>camera-80&&a<camera+W+80}
 // khe nước giữa các thuyền
 [380,700,1020,1340,1660].forEach(function(x){if(!thay(x-20,x+20))return;var w=x===1660?34:24;ctx.fillStyle="#0d1a2a";ctx.fillRect(x-w/2,base+13,w,canvas.height);ctx.fillStyle="#1f3d55";ctx.fillRect(x-w/2,base+34+Math.sin(t*1.6+x)*2,w,canvas.height);ctx.fillStyle="#c98a55";ctx.globalAlpha=.55;for(i=0;i<4;i++)ctx.fillRect(x-w/2+3+(i*7+t*6)%(w-10),base+42+i*13+Math.sin(t*2+i)*2,7,1.6);ctx.globalAlpha=1;ctx.fillStyle="#2a1a12";ctx.fillRect(x-w/2-3,base+3,w+6,11);ctx.fillStyle="#8a6238";ctx.fillRect(x-w/2-2,base+2,w+4,7);ctx.fillStyle="#b98a52";ctx.fillRect(x-w/2-2,base+2,w+4,2)});
 // bến tre: hàng cọc tre buộc dây
 for(i=0;i<9;i++){var bx=22+i*42;if(bx>375||!thay(bx,bx+8))continue;var bh=i%3?26:44;ctx.fillStyle="#26351f";ctx.fillRect(bx-1,base-bh-1,9,bh+3);ctx.fillStyle="#7f9a4a";ctx.fillRect(bx,base-bh,7,bh+2);ctx.fillStyle="#b9cc78";ctx.fillRect(bx+1,base-bh,2,bh);ctx.fillStyle="#4d6530";ctx.fillRect(bx,base-bh*.45,7,2)}
 if(thay(0,380)){ctx.strokeStyle="#c9a66a";ctx.lineWidth=2;ctx.beginPath();for(i=0;i<8;i++){ctx.moveTo(26+i*42,base-20);ctx.quadraticCurveTo(47+i*42,base-10,68+i*42,base-20)}ctx.stroke()}
 // cột buồm
 [560,860,1190,1500,1880,2170].forEach(function(x,n){if(thay(x-70,x+70))xbVat("buom",x,base+3,n>3?236:204,n%2)});
 // chân đài gỗ dưới bệ
 map().platforms.forEach(function(f,n){if(!n||!thay(f.x,f.x+f.w))return;ctx.globalAlpha=.92;[f.x+14,f.x+f.w-22].forEach(function(px){ctx.fillStyle="#2a1a12";ctx.fillRect(px-1,base+f.y+10,10,-f.y-9);ctx.fillStyle="#6b4a2c";ctx.fillRect(px,base+f.y+10,8,-f.y-10);ctx.fillStyle="#8a6238";ctx.fillRect(px,base+f.y+10,2,-f.y-10)});ctx.globalAlpha=1});
 // cờ Tào trên soái thuyền
 [1716,2338].forEach(function(px,n){if(!thay(px-10,px+50))return;var y=base-90,w=Math.sin(t*4+n)*3*xb.gio;ctx.fillStyle="#3a2618";ctx.fillRect(px,y-70,3,70);ctx.save();ctx.translate(px+1.5,0);ctx.scale(xb.gio,1);ctx.fillStyle="#15233c";ctx.beginPath();ctx.moveTo(1,y-70);ctx.lineTo(40,y-65+w);ctx.lineTo(33,y-52+w);ctx.lineTo(40,y-38+w);ctx.lineTo(1,y-40);ctx.fill();ctx.fillStyle="#2f4f86";ctx.beginPath();ctx.moveTo(2,y-68);ctx.lineTo(36,y-63+w);ctx.lineTo(30,y-52+w);ctx.lineTo(36,y-41+w);ctx.lineTo(2,y-42);ctx.fill();ctx.restore();chuSan("曹",px+17*xb.gio,y-50+w*.6,"bold 14px GD Icon,Be Vietnam Pro,system-ui","#f0d58a")});
 veSuong(base); // phủ thuyền, cột buồm; xích, cọc, lửa vẫn rõ
 // xích liên hoàn và cột
 xb.cot.forEach(function(c,n){var x=xbCotX(n);if(!thay(x-130,x+130))return;var r=c.rung>0?Math.sin(t*70)*2.4:0;
  if(c.hp>0){xbXich(x-10,base-48,x-108,base-6,16,1);xbXich(x+10,base-48,x+108,base-6,16,1)}
  xbVat(c.hp>0?"cot":"cot_dut",x+r,base+4,66);
  if(c.hp>0&&xbXichChay(n))ddTren(function(){var y=base-78+Math.sin(t*6)*3;xbChu("CHÉM XÍCH "+c.hp+"/"+XB.cot,x,y,"#ffe08a")})});
 // lửa đang cháy, chỗ sắp cháy
 xb.lua.forEach(function(l,n){if(!l)return;var a=380+n*320+8,b=a+304;
  if(l.chay){xbLuaHang(a,b,base,Math.min(1,(XB.chay-l.t)*2+.2,l.t*1.4),false);return}xbBaoLua(a,b,base,1-l.t/XB.bao,"THUYỀN SẮP CHÁY · RỜI ĐI "+(xb.gio>0?"▶":"◀"))});
 if(xb.nua){var q=xbNuaX(xb.nua.ben);if(xb.nua.chay)xbLuaHang(q[0]+4,q[1]-4,base,Math.min(1,(6-xb.nua.t)*2+.2,xb.nua.t*1.4),false);else xbBaoLua(q[0],q[1],base,1-xb.nua.t/3,"GIÓ ĐÔNG · RỜI ĐI")}
 xb.vung.forEach(function(v){xbLuaHang(v.x-v.r,v.x+v.r,base,Math.min(1,v.t*1.5)*.8,false)});
 xbVeBossDuoi(base,t);
}
function xbBaoLua(a,b,base,p,chu){
 ctx.save();ctx.globalAlpha=.2+.3*p+.12*Math.sin(performance.now()/70);ctx.fillStyle="#e0231c";ctx.fillRect(a,base-5,b-a,13);ctx.globalAlpha=.95;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.strokeRect(a,base-5,b-a,13);ctx.fillStyle="#ff7a2e";ctx.fillRect(a,base-1,(b-a)*p,4);
 for(var i=0;i<8;i++){var x=a+(i+.5)*(b-a)/8;xbKhoi(x+xb.gio*p*16,base-14-(performance.now()/16+i*23)%46,12,.55*p)}ctx.restore();
 ddTren(function(){xbChu(chu,Math.max(a+80,Math.min(b-80,camera+W/2)),base-66)});
}
function xbVeBossDuoi(base,t){
 if(!bossConSong())return;var bc=boss.x+boss.w/2,d=boss.face||1,C=XB_BOSS.chem,Q=XB_BOSS.quet;
 xb.thuyen.forEach(function(z){var p=1-z.t/XB_BOSS.thuyen.bao,r=XB_BOSS.thuyen.r;ddTren(function(){ctx.save();ctx.globalAlpha=.16+.16*p;ctx.fillStyle="#e0231c";ctx.fillRect(z.x-r,base-96,r*2,100);ctx.globalAlpha=.9;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.strokeRect(z.x-r,base-96,r*2,100);ctx.setLineDash([]);ctx.fillStyle="#ff5a3c";ctx.fillRect(z.x-r,base-3,r*2*p,7);xbChu("HỎA THUYỀN · RỜI VÙNG ĐỎ",z.x,base-104);ctx.restore()})});
 if(!(boss.telegraph>0))return;var p=1-boss.telegraph/(boss.telMax||1);
 if(boss.attackKind===4)ddTren(function(){var x0=d>0?bc-46:bc-C.dai,L=C.dai+46;ctx.save();ctx.globalAlpha=.16+.2*p;ctx.fillStyle="#e0231c";ctx.fillRect(x0,base-C.cao,L,C.cao+8);ctx.globalAlpha=.75;ctx.fillStyle="#ff5a3c";ctx.fillRect(d>0?x0:x0+L*(1-p),base-10,L*p,18);ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.strokeRect(x0,base-C.cao,L,C.cao+8);xbChu("TRẢM NEO · ĐỠ / NÉ",x0+L/2,base-C.cao-8);ctx.restore()});
 if(boss.attackKind===6)ddTren(function(){ctx.save();ctx.globalAlpha=.3+.25*p;ctx.fillStyle="#e0231c";ctx.fillRect(bc-Q.dai,base-24,Q.dai*2,30);ctx.globalAlpha=.85;ctx.fillStyle="#ff5a3c";ctx.fillRect(bc-Q.dai*p,base-20,Q.dai*2*p,22);ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.strokeRect(bc-Q.dai,base-24,Q.dai*2,30);xbChu("XÍCH QUÉT · NHẢY LÊN!",Math.max(camera+90,Math.min(camera+W-90,player.x+player.w/2)),base-70-6*Math.abs(Math.sin(t*9)));ctx.restore()});
}
function xbTruoc(base){ // trước mặt nhân vật
 if(!xb)return;var t=performance.now()/1000,i,p;
 xb.lua.forEach(function(l,n){if(l&&l.chay)xbLuaHang(388+n*320,692+n*320,base,Math.min(1,l.t*1.4),true)});if(xb.nua&&xb.nua.chay){var q=xbNuaX(xb.nua.ben);xbLuaHang(q[0]+4,q[1]-4,base,Math.min(1,xb.nua.t*1.4),true)}
 ctx.save();
 mobs.forEach(function(m){
  if(!(m.hp>0))return;var x=m.x+m.w/2,y=base+m.y+m.h-420;
  if(m.species==="cam_tu"&&m.attackState==="windup"){p=m.attackElapsed/MOB_X.cam_tu.windup;ctx.globalAlpha=.18+.22*p;ctx.fillStyle="#e0231c";ctx.beginPath();ctx.ellipse(x,y,XB.no,13,0,0,6.284);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,XB.no,13,0,0,6.284);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y,XB.no*p,13*p,0,0,6.284);ctx.stroke();klQuang(x+m.face*14,y-46,10+8*Math.abs(Math.sin(t*20)),10,"255,220,120",1)}
  if(m.species==="cam_tu")for(i=0;i<4;i++)klQuang(x+m.face*15-m.face*i*3,y-56-i*4-Math.sin(t*22+i)*2,5-i,5-i,"255,"+(200-i*30)+",90",.9);
  if(m.species==="thiet_toa"&&m.attackState==="strike"){p=Math.min(1,m.attackElapsed/.12);ctx.globalAlpha=1;xbXich(x+m.face*26,y-46,x+m.face*(26+194*p),y-30,6,1);ctx.strokeStyle="#c9d2dc";ctx.lineWidth=4;ctx.beginPath();ctx.arc(x+m.face*(26+194*p),y-27,7,0,4.2);ctx.stroke()}
  if(m.xbHang>0){ctx.globalAlpha=.9;ctx.fillStyle="#ffb45d";ctx.beginPath();ctx.moveTo(x+24,y-m.h-30);ctx.lineTo(x+30,y-m.h-40);ctx.lineTo(x+36,y-m.h-30);ctx.fill()}
 });
 if(boss&&boss.xbRa&&!boss.dead){var R=boss.xbRa,bc=boss.x+boss.w/2;p=Math.min(1,R.t/.3);
  if(R.k===6&&R.t<.45){ctx.globalAlpha=1-Math.max(0,(R.t-.25)/.2);[-1,1].forEach(function(h){xbXich(bc+h*20,base-26,bc+h*(20+(XB_BOSS.quet.dai-20)*p),base-10,5,1);klQuang(bc+h*(20+(XB_BOSS.quet.dai-20)*p),base-10,34,14,"255,170,80",.8)})}
  if(R.k===4&&R.t<.35){ctx.save();ctx.translate(bc+R.f*36,base-50);ctx.scale(R.f,1);var a0=-1.5+p*.5,a1=-.3+p*1.35;[["#7d2a16",52,.75],["#ff7a2e",38,.9],["#ffd55e",22,1],["#fffbe6",9,1]].forEach(function(c){ctx.globalAlpha=c[2]*(1-R.t/.35);ctx.fillStyle=c[0];ctx.beginPath();for(i=0;i<=20;i++){var g=a0+(a1-a0)*i/20;ctx.lineTo(6+Math.cos(g)*132,Math.sin(g)*84)}for(i=20;i>=0;i--){var u=i/20,h=a0+(a1-a0)*u,d=c[1]*Math.sin(Math.PI*Math.pow(u,.7));ctx.lineTo(6+Math.cos(h)*(132-d),Math.sin(h)*(84-d*.7))}ctx.fill()});klQuang(70,10,90,60,"255,150,60",.5*(1-R.t/.35));ctx.restore()}}
 xb.thuyen.forEach(function(z){if(z.t>.42)return;p=1-z.t/.42;var x=z.x-z.h*(1-p)*420;ctx.globalAlpha=1;xbVat("thuyen_lua",x,base+10-Math.sin(p*3.14)*26,104,z.h>0);for(i=0;i<5;i++){var h=52+i%2*18;ctx.drawImage(xbLuaAnh((Math.floor(t*10)+i)%4),x-54+i*22,base-60-h+22-Math.sin(p*3.14)*26,h*.6,h)}});
 xb.no.forEach(function(n){p=n.t/.55;var y=base+n.y-420,r=XB.no*(1-Math.pow(1-Math.min(1,p*1.8),3));klQuang(n.x,y-26,r*1.2,r*.95,"255,170,70",(1-p)*1.3);klQuang(n.x,y-26,r*.6,r*.5,"255,250,210",(1-p*1.8)*1.2);ctx.globalAlpha=1-p;ctx.strokeStyle="#ffd36b";ctx.lineWidth=5*(1-p)+1;ctx.beginPath();ctx.ellipse(n.x,y,r,r*.16,0,0,6.284);ctx.stroke();for(i=0;i<7;i++)xbKhoi(n.x+Math.cos(i*.9)*r*.7,y-24-p*50-(i*17%30),16+p*14,(1-p)*.8)});
 // tàn lửa bay theo hướng gió
 for(i=0;i<16;i++){var v=60+i%4*26,x=camera+(((i*97+t*v*xb.gio)%(W+60))+W+60)%(W+60)-30,y=base-20-(i*53%190)+Math.sin(t*2+i)*10;ctx.globalAlpha=.35+.4*Math.abs(Math.sin(t*3+i));ctx.fillStyle=i%3?"#ff9a3c":"#ffe08a";ctx.fillRect(x,y,xb.lua.some(Boolean)?7:3,2)}
 ctx.restore();
}
function xbRoiDay(m,x,y){ // Thủy Quân đu dây xuống: trả độ cao còn lại
 var k=m.spawnT/.5,h=170*k*k;ctx.save();ctx.globalAlpha=.55;ctx.fillStyle="#120a0a";ctx.beginPath();ctx.ellipse(x+m.w/2,y+m.h,22*(1-k*.5),5,0,0,6.284);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle="#c9a66a";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+m.w/2+6,y-h-260);ctx.lineTo(x+m.w/2+6,y-h+20);ctx.stroke();ctx.restore();return h;
}
function xbVeUNuoc(m,x,y){ // Thủy Quỷ dưới boong: vệt nước chạy, sôi lên trước khi trồi
 var t=performance.now()/1000,cx=x+m.w/2,fy=y+m.h,r=m.roi>0?1-m.roi/DAO.rung:0,i;ctx.save();
 if(r>0){ctx.globalAlpha=.3+.4*r;ctx.fillStyle="#e0231c";ctx.beginPath();ctx.ellipse(cx,fy,DAO.tam,8,0,0,6.284);ctx.fill();ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.stroke()}
 ctx.globalAlpha=.9;ctx.fillStyle="#0f2a3a";ctx.beginPath();ctx.ellipse(cx,fy,26+r*8,6,0,0,6.284);ctx.fill();ctx.fillStyle="#4fa9b8";ctx.beginPath();ctx.ellipse(cx,fy-1,20+r*7,3.6,0,0,6.284);ctx.fill();
 for(i=0;i<6;i++){var q=(t*(1.4+r*2)+i/6)%1;ctx.globalAlpha=(1-q)*.9;ctx.fillStyle=i%2?"#c9f2f5":"#7fd0da";ctx.beginPath();ctx.arc(cx+Math.sin(i*2.4)*18,fy-3-q*(10+r*24),2.6*(1-q)+.6,0,6.284);ctx.fill()}ctx.restore();
}
function xbDoan(){ // Trương Doãn: ảnh Đô Đốc đổi đỏ thành xanh, làm một lần
 var S=XSPR.do_doc;if(XSPR.truong_doan)return XSPR.truong_doan;if(!qdCo(S.img))return S;
 try{var c=document.createElement("canvas"),g=c.getContext("2d");c.width=S.img.naturalWidth;c.height=S.img.naturalHeight;g.drawImage(S.img,0,0);var d=g.getImageData(0,0,c.width,c.height),p=d.data,r;for(var i=0;i<p.length;i+=4)if(p[i+3]&&p[i]>p[i+2]*1.6&&p[i]>p[i+1]*1.9){r=p[i];p[i]=r*.25;p[i+1]=r*.5;p[i+2]=Math.min(255,r*1.05)}g.putImageData(d,0,0);
 return XSPR.truong_doan={m:S.m,ref:S.ref,img:newImg(c.toDataURL())}}catch(e){hlLog("đổi màu Trương Doãn",e);return S}
}

