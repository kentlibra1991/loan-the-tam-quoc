// ----- C4G. PHÓ BẢN TẦN LĂNG (v6.12) -----
// Bốn chặng: cửa lăng, sông thủy ngân, Thống Soái, Tần Thủy Hoàng. Dùng chung khung phó bản v5.83; phần riêng, bộ Tần Hoàng Đế Giáp và Tinh Anh Thống Soái nằm hết ở đây.
// Trấn Hồn Đăng: còn một đèn sáng thì tượng binh gục xuống thành đống đất, day giây sau đứng dậy với hoi phần HP, tối đa lan lần. Đèn vỡ hết thì đất nằm yên.
// Sóng thủy ngân: bao giây báo trước, chạy ngang sàn tốc độ v; nhảy hoặc né qua được. mat: phần HP tối đa mất · cham: giây bị chậm · songCho: giây giữa hai đợt ở chặng 2
// Trường Sinh của Thủy Hoàng: moc các mốc HP · ngoi giây ngồi tối đa · ngoiHoi phần HP hồi mỗi giây · choang giây choáng khi hai đèn vỡ
var TN={day:5,hoi:.4,lan:2,bao:1.2,v:420,cao:22,mat:.08,cham:2,songCho:9,moc:[.6,.3],ngoi:10,ngoiHoi:.012,choang:3};
var TN_LON=2.2;
function tnO(){return !!pb&&pb.ma==="tan_lang"}
function tnDen(){return mobs.some(function(m){return m.loai==="den"&&m.hp>0})}
function tnTang(){if(tnO()){pb.song=[];pb.songCd=7;pb.songH=-1}}
function tnDon(){if(tnO())pb.song=[]}
function tnDot(){
 var n=pb.tang,i=pb.dot,S=pbSinh;
 if(n===1&&i===0){[360,800].forEach(function(x){S("den",x-30)});[440,530,630,730,860].forEach(function(x){S("tuong_giao",x)});S("tuong_no",690);S("tuong_no",890);return true}
 if(n===2){
  if(i===0){[430,520,620,720,860].forEach(function(x){S("tuong_giao",x)});S("tran_mo",560);S("tran_mo",820);return true}
  if(i===1){[500,640,860].forEach(function(x){S("tuong_giao",x)});S("tuong_no",780);S("tuong_no",900);S(pb.loaiE[0]==="giao"?"tuong_giao":"tuong_no",720,{anTu:pb.an[0]});return true}
 }
 if(n===3&&i===0){S("thong_soai",660);return true}
 if(n===4&&i===0){S("thuy_hoang",660);return true}
 return false;
}
// ----- Tượng binh tan rã và đứng dậy -----
// Gọi đầu pbHa. Trả true nếu con này đã được tính thưởng ở lần gục trước.
function tnNga(m){
 if(!tnO()||m.anTu&&!m.nangTa||m.loai!=="tuong_giao"&&m.loai!=="tuong_no")return false;
 var da=m.daThuong;m.daThuong=1;spawnParticles(m.x+m.w/2,m.y+m.h-14,"#c98a52",14,120);
 if(tnDen()&&(m.lanDay||0)<TN.lan)m.dung=TN.day;return !!da;
}
function tnCho(){return mobs.some(function(m){return m.dung>0})} // còn đống đất sắp đứng dậy
function tnDay(m,dt){
 if(!(m.dung>0))return;if(!tnDen()){m.dung=0;m.deadAt=.4;return}
 m.dung-=dt;if(m.dung>0)return;
 m.dung=0;m.lanDay=(m.lanDay||0)+1;m.hp=Math.round(m.max*TN.hoi);m.killCredited=false;m.deadAt=undefined;m.tt="";m.tg=0;m.cho=.9;m.lao=null;m.choang=m.stunT=m.meT=m.slowT=m.burnT=0;m.hitFlash=0;
 floatDamage(m.x+m.w/2,m.y-16,"ĐỨNG DẬY","#ffcf8a");playSfx("block");
}
function tnTatDen(){mobs.forEach(function(o){if(o.loai==="den"&&o.hp>0){o.hp=0;o.deadAt=0;o.killCredited=true;pb.vo.push(["den",o.x+o.w/2])}})}
function tnTuongTan(){tnTatDen();mobs.forEach(function(o){if((o.loai==="tuong_giao"||o.loai==="tuong_no")&&o.hp>0){o.hp=0;o.deadAt=0;o.killCredited=true;spawnParticles(o.x+o.w/2,o.y+30,"#c98a52",10,110)}})} // chủ tướng gục thì quân của nó tan theo

// ----- Sóng thủy ngân -----
function tnSong(h){pb.song.push({h:h,t:TN.bao,x:h>0?0:map().width,dinh:false});playSfx("skill")}
function tnTick(dt){
 if(!tnO())return;
 if(pb.tang===2&&!pb.mo&&pb.dot>0&&(pb.songCd-=dt)<=0){pb.songCd=TN.songCho;pb.songH=-pb.songH;tnSong(pb.songH)}
 var pc=player.x+player.w/2;
 pb.song=pb.song.filter(function(s){
  if(s.t>0){s.t-=dt;return true}
  var cu=s.x;s.x+=s.h*TN.v*dt;
  if(!s.dinh&&(pc-cu)*s.h>-24&&(pc-s.x)*s.h<24&&player.y+player.h>420-TN.cao&&!(player.inv>0)&&!gmImmortal&&!player.dead){
   s.dinh=true;var n=Math.max(1,Math.round(player.maxHp*TN.mat));player.hp=Math.max(0,player.hp-absorbDamage(n));player.inv=.35;player.slowTimer=Math.max(player.slowTimer||0,TN.cham);
   floatDamage(pc,player.y-8,n,"#dfe8f2");spawnParticles(pc,412,"#dfe8f2",14,120);playSfx("hurt");hitFeedback(true);pbGuc();updateHpUI();
  }
  return s.x>-60&&s.x<map().width+60;
 });
}
// Auto: sóng sắp tới chân thì nhảy
function tnAuto(){
 if(!tnO()||!pb.song||!player.ground)return;var pc=player.x+player.w/2;
 if(pb.song.some(function(s){var g=(pc-s.x)*s.h,t=Math.max(0,s.t)+g/TN.v;return !s.dinh&&g>-10&&t<.2}))jump();
}

// ----- Chiêu của hai boss, gọi từ pbBossNghi. Trả true nếu lượt này đã ra chiêu -----
function tnBoss(m,dt,dir,xa){
 var pc=player.x+player.w/2,c=m.x+m.w/2,k=pb.kho;
 function tung(chieu,tu){m.tt="nghi";m.tg=m.chieuTu=tu;m.chieu=chieu}
 function binh(x,loai){pbSinh(loai||"tuong_giao",Math.max(30,Math.min(PB_CUA-90,x)))}
 if(m.loai==="thong_soai"){
  m.damCd-=dt;m.laoCd-=dt;m.tenCd-=dt;
  if(!m.goi&&m.hp<m.max*.5){
   m.goi=true;[250,770].forEach(function(x){pbSinh("den",x-30)});binh(c-170);binh(c+170);if(k===2)binh(c+240,"tuong_no");
   showBossNotice("ĐẬP HAI TRẤN HỒN ĐĂNG ĐỂ TƯỢNG BINH KHÔNG ĐỨNG DẬY");playSfx("boss");tung("dam",-.3);return true;
  }
  if(m.laoCd<=0&&xa>110){m.laoCd=10;pbLao(m,.85,dir>0?PB_CUA-22-m.w-m.x:m.x-20,TN_LON,1);m.lao.toc=1000;return true}
  if(m.damCd<=0&&xa<160){m.damCd=8;m.tt="dam";m.tg=0;pbVung(c,130,.9,TN_LON,"dam",m);return true}
  if(m.tenCd<=0){m.tenCd=7.5;combatMessage("VẠN TIỄN!");playSfx("skill");(k?[0,-150,150,-300,300]:[0,-150,150]).forEach(function(g){var x=pc+g;if(x>10&&x<map().width-10)pbVung(x,52,1.15,TN_LON*.75,"ten",m)});tung("dam",-.4);return true}
  return false;
 }
 var gd=m.hp<m.max*.3?3:m.hp<m.max*.6?2:1;
 if(m.tsLan<TN.moc.length&&m.hp<m.max*TN.moc[m.tsLan]){
  m.tsLan++;m.tt="ngoi";m.tg=0;m.ngoiT=0;m.lenhCd=2.5;m.songCd=5;tnTatDen();
  [[230,470],[770,540]].forEach(function(o){pbSinh("den",(Math.abs(o[0]-c)<90?o[1]:o[0])-30)});if(k===2&&pbQuaiSong().length<4){binh(c-150);binh(c+150)}
  showBossNotice("TRƯỜNG SINH · ĐẬP HAI TRẤN HỒN ĐĂNG");playSfx("boss");return true;
 }
 if(gd===3&&m.nhanh<1.25){m.nhanh=1.25;showBossNotice("THỦY HOÀNG NỔI GIẬN · SÓNG DÂNG HAI PHÍA");playSfx("boss")}
 m.lenhCd-=dt;m.songCd-=dt;
 if(m.lenhCd<=0){
  m.lenhCd=8;combatMessage("THIÊN TỬ LỆNH!");playSfx("skill");tung("lenh",-.5);
  [0,.5,1].forEach(function(s){later(s,function(){if(tnO()&&!pb.xong&&pb.tang===4&&m.hp>0&&!(m.choang>0)&&!player.dead)pbVung(player.x+player.w/2,56,1,TN_LON*.8,"kiem",m)})});return true;
 }
 if(gd>1&&m.songCd<=0){m.songCd=10;combatMessage("SÓNG THỦY NGÂN!");if(gd===3){tnSong(1);tnSong(-1)}else{pb.songH=-pb.songH;tnSong(pb.songH)}tung("lenh",-.3);return true}
 return false;
}
function tnNgoi(m,dt){
 m.ngoiT+=dt;
 if(!tnDen()){pbChoang(m,TN.choang);floatDamage(m.x+m.w/2,m.y-30,"ĐỨT TRƯỜNG SINH","#ffe08a");showBossNotice("HAI ĐÈN ĐÃ VỠ · THỦY HOÀNG CHOÁNG "+TN.choang+" GIÂY");playSfx("level");shakePower=Math.max(shakePower,8);return}
 m.hp=Math.min(m.max,m.hp+m.max*TN.ngoiHoi*dt);m.hoiT=(m.hoiT||0)+dt;
 if(m.hoiT>=1){m.hoiT-=1;floatDamage(m.x+m.w/2,m.y-20,"+"+Math.round(m.max*TN.ngoiHoi),"#7df09a")}
 if(m.ngoiT>=TN.ngoi){tnTuongTan();m.tt="nghi";m.tg=0}
}

// ----- Bộ Tần Hoàng Đế Giáp: Binh Mã Nghe Lệnh. Kỹ năng trúng đích thì ba bóng tượng binh xông lên đâm và người chơi có khiên -----
// so, he: số bóng, hệ số Công mỗi bóng · tam: tầm phía trước · khien, lau: phần HP tối đa, giây của khiên · cho: giây hồi
var BINH_MA={so:3,he:1,tam:170,khien:.04,lau:4,cho:5};
var thCho=0,thGoi=null,thMac=null,thDuCu=null;
function thDu(){return boCount("tanhoang",3)>=6}
function thTrung(o){ // gọi từ hitSkillTarget, trước khi trừ HP
 if(thCho>0||thGoi||player.dead||!thDu())return;
 var pc=player.x+player.w/2;thCho=BINH_MA.cho;thGoi={x:pc,y:player.y+player.h,f:Math.sign(o.x+o.w/2-pc)||player.face||1,t:0,no:0};
 player.thMax=player.thHp=Math.round(player.maxHp*BINH_MA.khien);player.thT=BINH_MA.lau;floatDamage(pc,player.y-30,"BINH MÃ NGHE LỆNH","#ffcf8a");playSfx("skill");
}
var thCan=0,thDem=0,thLap=0,thNoi=""; // thCan: 1 chờ diễn, 2 vừa mặc đủ bộ nên có tiếng · thDem: đã đứng yên bao lâu
function thRanh2(can){ // đứng yên, không có cửa sổ hay bảng thông tin góc trái che, không có quái ở gần
 if(player.dead||!player.ground||Math.abs(player.vx)>25||player.atk>0||player.skillCast||thGoi||dialogOpen||player.x-camera<W*.4||document.body.classList.contains("popup")||chatDangMo()||(can===undefined?thCan:can)<2&&el("chatLog").classList.contains("hien"))return false;
 if(["gameMenuOverlay","langOverlay","worldMapOverlay"].some(function(i){return el(i).style.display==="flex"}))return false;
 return !skillTargets().some(function(t){return targetAlive(t)&&Math.abs(t.x-player.x)<260});
}
function thTick(dt){
 var du=thDu(),noi=pb?pb.ma+pb.tang:"m"+currentMap;
 // cảnh mũ miện, tượng binh: mặc đủ bộ, vào game, đổi map hay sang chặng thì chờ diễn; sau đó cứ TH_HINH.lap giây được diễn lại
 if(du&&(!thDuCu||noi!==thNoi)){thCan=thDuCu===false?2:Math.max(1,thCan);thMac=null}if(!du){thCan=0;thMac=null}
 thDuCu=du;thNoi=noi;if(du&&!thMac&&!thCan&&(thLap+=dt)>=TH_HINH.lap)thCan=1;
 if(thMac&&(thMac.t+=dt)>=TH_HINH.mac)thMac=null;
 if(thCan&&!thMac&&thRanh2()){var oC=el("chatLog").classList;if((thDem+=dt)>=(oC.contains("hien")?1.6:TH_HINH.cho)){if(thCan===2){playSfx("moKhoa");oC.remove("hien")}thMac={t:0,x:player.x,y:player.y};thCan=thDem=thLap=0}}else thDem=0;
 if(thCho>0)thCho-=dt;if(player.thHp>0&&((player.thT-=dt)<=0||player.dead))player.thHp=0;
 var g=thGoi;if(!g)return;g.t+=dt;if(player.dead){thGoi=null;return}
 while(g.no<BINH_MA.so&&g.t>=.26+g.no*.13){
  g.no++;playSfx("swing");var cu=stNguon;stNguon="Binh Mã";
  try{skillTargets().filter(function(t){var x=(t.x-g.x)*g.f;return targetAlive(t)&&x>-30&&x<=BINH_MA.tam+t.ref.w/2&&Math.abs(t.ref.y+t.ref.h-g.y)<90}).forEach(function(t){
   var o=t.ref,d=finalHitDamage(attackDamage()*BINH_MA.he,false,t.kind==="boss");
   if(t.kind==="mob")d=anTuNhanDon(o,d);floatDamage(t.x+(g.no-2)*14,o.y-24-g.no*7,d,"#ffb45d");spawnParticles(t.x,t.y,"#e0a060",5,110);
   if(t.kind==="boss")damageBoss(d);else{if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;o.hitFlash=.18;if(o.hp<=0&&t.kind==="mob")handleMobKill(o,"Binh Mã")}
  })}finally{stNguon=cu}
 }
 if(g.t>TH_HINH.goi)thGoi=null;
}

// ----- Tinh Anh Thống Soái: mở bằng hai nửa Hổ Phù; Vạn Quân Hiệu Lệnh gọi hàng tượng binh xông qua -----
// so: số tượng · toc, dai: tốc độ, quãng đường. Mỗi mục tiêu chỉ trúng một lần mỗi lượt gọi
var TS_CB={so:4,toc:560,dai:430};
var hkQuan=null;
function hkHopDu(){return phoBan.hoPhu.at>0&&phoBan.hoPhu.giap>0}
function hkHopPhu(k){
 var q=HOANG_KIM[k];if(!q||!q.phu||hoangKim.co[k])return false;
 if(!hkHopDu())return langBao("Cần đủ hai nửa Hổ Phù");
 hkNhan(k,1);hk=null;langLuu();playSfx("moKhoa");return langBao("Hổ Phù đã hợp, Thống Soái nghe lệnh"+(hoangKim.mang===k?" và đang theo bạn ra trận":""),true);
}
function hkQuanHuong(ds){ // phía có đủ địch để gọi quân: 0 nếu chỉ có một quái thường
 function dem(h){return ds.reduce(function(a,u){var g=(u.x-hk.x)*h,o=u.ref;return a+(g>-10&&g<TS_CB.dai-40?(u.kind==="boss"||o.laBoss||o.elite||o.anTu?2:1):0)},0)}
 var p=dem(1),t=dem(-1);return Math.max(p,t)<2?0:p===t?hk.face||1:p>t?1:-1;
}
function hkQuanGoi(d){hkQuan={x0:hk.x-hk.face*70,x:hk.x-hk.face*70,y:hk.y,f:hk.face,d:d,trung:[]};vfx("ring",hk.x,hk.y-4,.45,{color:"#e8a04c"});shakePower=Math.max(shakePower,4);playSfx("boss")}
function hkQuanTick(dt){
 var Q=hkQuan;if(!Q)return;if(hoangKim.mang!=="thong_soai"||player.dead||!hk||hk.map!==currentMap){hkQuan=null;return}
 var cu=Q.x;Q.x+=Q.f*TS_CB.toc*dt;var a=Math.min(cu,Q.x)-30,b=Math.max(cu,Q.x)+30;
 skillTargets().filter(function(u){return targetAlive(u)&&Q.trung.indexOf(u.ref)<0&&u.x>a-u.ref.w/2&&u.x<b+u.ref.w/2&&Math.abs(u.ref.y+u.ref.h-Q.y)<80}).forEach(function(u){Q.trung.push(u.ref);hkGayDon(u,Q.d);shakePower=Math.max(shakePower,2)});
 if(Math.abs(Q.x-Q.x0)>TS_CB.dai+70+(TS_CB.so-1)*34)hkQuan=null;
}
function hoPhuDong(h){ // chữ tiến độ một nửa Hổ Phù
 var ma=Object.keys(PB_DS).filter(function(x){return PB_DS[x].hoPhu===h})[0],R=HO_PHU[h];
 return PB_DS[ma].tenHoPhu+": "+(phoBan.hoPhu[h]?"✓ đã có":"chưa có · thắng "+PB_DS[ma].ten+" mức "+PB_KHO[R.kho].ten+(R.kho<2?" trở lên":"")+" có "+pct(R.ti)+", chắc chắn ở lần "+R.chac+" (đã "+phoBan.hoPhuDem[h]+")");
}

// ----- Hình. TN_ANH do cat_anh_tan_lang.py tạo -----
Object.keys(TN_ANH.nv).forEach(function(k){PB_ANH[k]=TN_ANH.nv[k];PB_ANH[k].img=newImg(PB_ANH[k].src)});
var TN_NEN=TN_ANH.nen.map(newImg),TN_VAT={};
Object.keys(TN_ANH.vat).forEach(function(k){TN_VAT[k]=newImg(TN_ANH.vat[k])});
function tnVe(k,x,y){var i=qdCo(TN_VAT[k]);if(i)ctx.drawImage(i,x-i.naturalWidth/4,y-i.naturalHeight/2,i.naturalWidth/2,i.naturalHeight/2);return !!i}
function tnBong(ma,dt,i,mau){ // khung hình nhuộm một màu, làm bóng quân. mau: [trên, dưới]
 var o=PB_ANH[ma],f=o.m[dt][i%o.m[dt].length];if(!qdCo(o.img))return null;
 return {f:f,k:o.k,im:klGiu("tn"+ma+dt+i+mau[0],f[2],f[3],function(g,w,h){g.drawImage(o.img,f[0],f[1],w,h,0,0,w,h);g.globalCompositeOperation="source-atop";var r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,mau[0]);r.addColorStop(1,mau[1]);g.fillStyle=r;g.fillRect(0,0,w,h)})};
}
var TN_MAU=["rgba(255,214,140,.5)","rgba(190,70,34,.62)"];
function tnVeBong(b,x,y,co,f,a){if(!b||a<=0)return;var z=b.k*co,c=b.f;ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.scale(f<0?-1:1,1);ctx.drawImage(b.im,-c[4]*z,-c[5]*z,c[2]*z,c[3]*z);ctx.restore()}
function tnDenVe(m){ // gốc tọa độ ở chân đèn
 var now=performance.now();tnVe("den",m.hitFlash>0?Math.sin(now/16)*1.6:0,3);
 var i=qdCo(TN_VAT.den),h=i?i.naturalHeight/2:110;klQuang(0,-h+6,58+4*Math.sin(now/130),48,"255,150,60",.5);pbLua(0,-h+13,20,m.ngau*5);
}
function tnCanh(base){
 ctx.save();pb.vo.forEach(function(v){if(v[0]==="den")tnVe("den_vo",v[1],base+3)});
 if(!pb.mo&&pb.tang<4)dtRao(PB_CUA+8,base);if(pb.mo&&pb.tang<4)dtLoi(PB_CUA+4,base,120);ctx.restore();
}
function tnChu(t,x,y,mau){ctx.globalAlpha=1;ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#20140c";ctx.fillStyle=mau;ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
function tnSongAnh(){ // một ngọn sóng thủy ngân, đầu sóng ở bên phải
 return klGiu("tnsong",220,92,function(g){
  function than(p){g.beginPath();g.moveTo(2,86+p);g.bezierCurveTo(50,80-p,92,66-p,124,38-p);g.bezierCurveTo(142,20-p,170,10-p,192+p,24-p);g.bezierCurveTo(206+p,34,204+p,46,192,46);g.bezierCurveTo(180,44,172,50,176,62);g.bezierCurveTo(182,76,198,84,216+p,86+p);g.closePath()}
  than(3);g.fillStyle="#2c3442";g.fill();than(0);var r=g.createLinearGradient(0,10,0,88);r.addColorStop(0,"#ffffff");r.addColorStop(.3,"#c9d4e0");r.addColorStop(.62,"#76859a");r.addColorStop(1,"#d5dee8");g.fillStyle=r;g.fill();
  g.save();than(0);g.clip();g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=3;g.beginPath();g.moveTo(60,82);g.bezierCurveTo(110,74,136,46,158,32);g.stroke();g.strokeStyle="rgba(50,60,78,.55)";g.lineWidth=4;g.beginPath();g.moveTo(96,86);g.bezierCurveTo(134,76,146,58,164,48);g.stroke();g.restore();
  [[206,20,4],[214,34,2.6],[182,8,3]].forEach(function(c){g.fillStyle="#2c3442";g.beginPath();g.arc(c[0],c[1],c[2]+1.4,0,6.284);g.fill();g.fillStyle="#eef4fa";g.beginPath();g.arc(c[0],c[1],c[2],0,6.284);g.fill()})});
}
function tnTruoc(base){
 if(!tnO()||!pb.song)return;var now=performance.now(),i;ctx.save();
 // đống đất sắp đứng dậy: vòng đếm và hồn bay từ đèn
 mobs.forEach(function(m){if(!(m.dung>0))return;var x=m.x+m.w/2,p=1-m.dung/TN.day;ctx.globalAlpha=.8;ctx.lineWidth=3;ctx.strokeStyle="#20140c";ctx.beginPath();ctx.arc(x,base-38,8,0,6.284);ctx.stroke();ctx.strokeStyle="#ffb45d";ctx.beginPath();ctx.arc(x,base-38,8,-1.57,-1.57+p*6.284);ctx.stroke();
  for(i=0;i<3;i++){var q=(now/900+i/3+m.ngau)%1;klQuang(x+Math.sin(q*6+i*2)*12,base-6-q*30,6,6,"255,170,80",.8*(1-q))}});
 // sóng
 pb.song.forEach(function(s){
  if(s.t>0){var w=map().width,p=1-s.t/TN.bao;ctx.globalAlpha=.25+.3*Math.abs(Math.sin(now/90));ctx.fillStyle="#dfe8f2";ctx.fillRect(0,base-4,w,7);ctx.globalAlpha=.95;ctx.fillStyle="#ffffff";ctx.fillRect(s.h>0?0:w*(1-p),base-2,w*p,3);
   var cx=s.h>0?Math.max(90,camera+92):Math.min(w-90,camera+W-92);tnChu((s.h>0?"▶ ":"◀ ")+"SÓNG THỦY NGÂN · NHẢY",cx,base-54+Math.sin(now/110)*3,"#eef4fa");return}
  ctx.globalAlpha=1;ctx.save();ctx.translate(s.x,base+4);ctx.scale(s.h,1+.06*Math.sin(now/70));ctx.drawImage(tnSongAnh(),-84,-40,100,42);ctx.restore();klQuang(s.x-s.h*10,base-14,46,26,"220,232,246",.35);
 });
 // tên và kiếm sắp rơi trong vòng báo
 pb.vung.forEach(function(z){
  if(z.kieu==="ten"&&z.t<.24)for(i=0;i<6;i++)tnTen(z.x-z.r*.8+i*z.r*.32,base-z.t/.24*(230+i%3*40)-4,1);
  if(z.kieu==="kiem")tnKiem(z.x,base-Math.min(1,z.t/.16)*150-(z.t>.16?4*Math.sin(now/90):0),z.t>.16?Math.min(.75,(1-z.t/z.tong)*1.2):1);
 });
 ctx.restore();
}
function tnTen(x,y,a){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.fillStyle="#20140c";ctx.fillRect(-2,-34,4,30);ctx.fillStyle="#c9a06a";ctx.fillRect(-1,-33,2,28);ctx.fillStyle="#eef4fa";ctx.beginPath();ctx.moveTo(-3.5,-9);ctx.lineTo(3.5,-9);ctx.lineTo(0,0);ctx.fill();ctx.fillStyle="#c8372c";ctx.fillRect(-3.5,-38,7,7);ctx.restore()}
function tnKiem(x,y,a){ // Thái A Kiếm bằng ánh vàng, mũi ở (x,y)
 var im=klGiu("tnkiem",60,240,function(g){g.translate(30,236);
  function luoi(p){g.beginPath();g.moveTo(0,p);g.lineTo(-9-p,-22);g.lineTo(-9-p,-160);g.lineTo(9+p,-160);g.lineTo(9+p,-22);g.closePath()}
  luoi(3);g.fillStyle="#5a2a10";g.fill();luoi(0);var r=g.createLinearGradient(-9,0,9,0);r.addColorStop(0,"#fff6d0");r.addColorStop(.49,"#ffd77a");r.addColorStop(.51,"#d98a2c");r.addColorStop(1,"#ffe7a8");g.fillStyle=r;g.fill();
  g.fillStyle="#5a2a10";g.fillRect(-25,-174,50,18);g.fillStyle="#e0a23c";g.fillRect(-22,-171,44,12);g.fillStyle="#5a2a10";g.fillRect(-7,-220,14,48);g.fillStyle="#b8321f";g.fillRect(-4,-217,8,43);g.fillStyle="#5a2a10";g.beginPath();g.arc(0,-223,10,0,6.284);g.fill();g.fillStyle="#ffd77a";g.beginPath();g.arc(0,-223,6.5,0,6.284);g.fill()});
 klQuang(x,y-50,26,66,"255,200,90",.6*a);ctx.save();ctx.globalAlpha=a;ctx.drawImage(im,x-15,y-118,30,120);ctx.restore();
}
function tnVfx(f,a,k){ // vệt sau khi rơi, gốc tọa độ ở mặt đất. a: 1..0 · k: 0..1
 var i;if(f.type==="tnTen"){for(i=0;i<6;i++)tnTen(-42+i*16.6,2+i%2*3,Math.min(1,a*2));return true}
 tnKiem(0,10,Math.min(1,a*2));ctx.globalAlpha=a;ctx.strokeStyle="#ffd77a";ctx.lineWidth=4*a;ctx.beginPath();ctx.ellipse(0,0,14+k*56,4+k*9,0,0,6.284);ctx.stroke();return true;
}
// Bóng binh mã của bộ đồ và của Thống Soái, tọa độ thế giới
function tnVeQuan(base){
 var g=thGoi,i,p,a,now=performance.now();

 var Q=hkQuan;if(!Q)return;
 for(i=0;i<TS_CB.so;i++){var qx=Q.x-Q.f*i*34,d=(qx-Q.x0)*Q.f;if(d<0||d>TS_CB.dai+60)continue;a=Math.min(1,d/50,(TS_CB.dai+60-d)/70);klQuang(qx,base+Q.y-440,34,36,"255,150,70",.25*a);tnVeBong(tnBong("tuong_giao",i?"run":"attack",i?Math.floor(now/70+i*2)%6:3,TN_MAU),qx,base+Q.y-420+1-i%2*4,.94,Q.f,a*.95)}
}
var TH_NGAI="@@anh/chung/TH_NGAI.webp@@";
// ----- HÌNH BỘ TẦN HOÀNG: mặc đủ 6 món, aura Thiên Cổ Nhất Đế, Binh Mã Nghe Lệnh. Chỉ là hình, sát thương giữ nguyên -----
// TH_HINH: mac giây mặc đủ bộ · goi giây còn vẽ của một lần gọi quân · an: +12 cứ bao giây đóng ấn một lần · ngai: chiều cao ngai rồng · lap: bao giây thì được diễn lại cảnh mũ và lính · cho: đứng yên bao giây thì cảnh bắt đầu
var TH_HINH={mac:2.3,goi:1.25,an:6,ngai:146,lap:25,cho:.45};
var thVet=[],thVetX=null,thTam=null,thKhienCu=0,thManh=[],thRo=0; // thRo: độ rõ của ngai, đứng yên thì 1, chạy hay ra đòn thì giảm · thVet: vệt bạc khi chạy · thManh: mảnh giáp vỡ của khiên
function thNet(g,ve,a){a.forEach(function(c){g.strokeStyle=c[0];g.lineWidth=c[1];ve();g.stroke()})}
var thNgaiAnh=new Image();thNgaiAnh.src=TH_NGAI; // ảnh ngai rồng thật, đã tách nền
function thVeNgai(cx,y,h){var o=thNgaiAnh;if(o.complete&&o.naturalWidth){var w=h*o.naturalWidth/o.naturalHeight;ctx.drawImage(o,cx-w/2,y-h,w,h)}} // y: chân ngai
// ----- Dòng thủy ngân chảy trong rãnh chữ Hồi -----
var TH_O=11;
function thHoi(g,r0,r1){ // đường chữ Hồi quanh vòng tròn, nét liền nên thủy ngân chảy hết một vòng
 var n=TH_O,b=6.2832/n;g.beginPath();
 for(var i=0;i<n;i++)[[0,1],[.72,1],[.72,.3],[.34,.3],[.34,.64],[.5,.64],[.5,.5],[.5,.64],[.2,.64],[.2,0],[1,0],[1,1]].forEach(function(q,k){var a=(i+q[0])*b,r=r0+(r1-r0)*q[1];g[i||k?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r)});
}
function thRanh(){return klGiu("thranh",320,320,function(g){g.translate(160,160);g.lineJoin="round";
 [[152,"#3a1e0c",9],[152,"#e2a24a",5],[153,"#fff0c0",1.6],[86,"#3a1e0c",7],[86,"#c98a38",3.6]].forEach(function(c){g.strokeStyle=c[1];g.lineWidth=c[2];g.beginPath();g.arc(0,0,c[0],0,6.284);g.stroke()});
 thHoi(g,98,142);thNet(g,function(){},[]);g.strokeStyle="rgba(30,14,6,.9)";g.lineWidth=9;g.stroke();g.strokeStyle="#6c7a8e";g.lineWidth=4.6;g.stroke()})}
function thSoi(){return klGiu("thsoi",320,320,function(g){g.translate(160,160);g.lineJoin="round";thHoi(g,98,142);g.strokeStyle="#fff";g.lineWidth=5.4;g.stroke()})}
function thSan(cx,fy,co,t,a){ // vòng sàn. co: cỡ
 if(a<=0)return;if(!thTam){thTam=document.createElement("canvas");thTam.width=thTam.height=320}var g=thTam.getContext("2d");g.globalCompositeOperation="source-over";g.clearRect(0,0,320,320);
 for(var i=0;i<3;i++)for(var j=0;j<14;j++){g.fillStyle="rgba(250,253,255,"+(1-j/14)+")";g.beginPath();g.moveTo(160,160);var q=t*1.9+i*2.094-j*.1;g.arc(160,160,170,q-.1,q+.01);g.fill()} // ba đợt sáng nối đuôi nhau
 g.globalCompositeOperation="destination-in";g.drawImage(thSoi(),0,0);
 ctx.save();ctx.globalAlpha*=a;ctx.translate(cx,fy);ctx.scale(co,co*.27);ctx.drawImage(thRanh(),-60,-60,120,120);ctx.drawImage(thTam,-60,-60,120,120);ctx.restore();
}
// ----- Đỉnh đồng -----
function thDinh(){return klGiu("thdinh",120,130,function(g){
 function than(p){g.beginPath();g.moveTo(16-p,46-p);g.lineTo(104+p,46-p);g.quadraticCurveTo(108+p,92+p,60,96+p);g.quadraticCurveTo(12-p,92+p,16-p,46-p);g.closePath()}
 [[24,86,18,126],[96,86,102,126],[60,92,60,128]].forEach(function(c){thNet(g,function(){g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[2],c[3])},[["#2a1408",17],["#9a6024",10]])});
 [28,92].forEach(function(x){thNet(g,function(){g.beginPath();g.rect(x-9,16,18,28)},[["#2a1408",12],["#e2a24a",6]])});
 than(5);g.fillStyle="#2a1408";g.fill();than(0);var r=g.createLinearGradient(16,0,104,0);r.addColorStop(0,"#8a5420");r.addColorStop(.35,"#ffd98a");r.addColorStop(.7,"#b9772c");r.addColorStop(1,"#5c3212");g.fillStyle=r;g.fill();
 g.fillStyle="#2a1408";g.fillRect(8,38,104,14);g.fillStyle="#ffdf94";g.fillRect(12,41,96,7);
 g.strokeStyle="#4a2810";g.lineWidth=4;for(var i=0;i<3;i++){g.strokeRect(29+i*22,60,14,14);g.fillStyle="#2f8a78";g.fillRect(33+i*22,64,6,6)}});
}
function thLua(x,y,h,i,a){var t=klT()*9+i*1.7,l=Math.sin(t)*h*.2;ctx.save();ctx.globalAlpha*=a;[["#a8500f",1.18,1.1],["#ffae30",1,1],["#ffe27a",.66,.72],["#fffbe0",.32,.42]].forEach(function(c){var w=h*.34*c[1],H=h*c[2];ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w,y-H*.55,x+l*c[2],y-H);ctx.quadraticCurveTo(x+w,y-H*.5,x+w,y);ctx.quadraticCurveTo(x,y+w*.5,x-w,y);ctx.fill()});ctx.restore()}
function thVeDinh(x,y,s,a,lua,i){ctx.save();ctx.globalAlpha*=a;if(lua)thLua(x,y-s*.62,s*.95,i,1);ctx.drawImage(thDinh(),x-s*.5,y-s,s,s*1.083);ctx.restore();if(lua)klQuang(x,y-s*1.05,s*.8,s*.8,"255,180,70",.5*a)}
// ----- Phiến giáp đồng -----
function thPhien(){return klGiu("thphien",60,76,function(g){
 function o(p){g.beginPath();g.moveTo(8-p,10-p);g.lineTo(52+p,10-p);g.lineTo(52+p,52);g.quadraticCurveTo(50+p,68+p,30,70+p);g.quadraticCurveTo(10-p,68+p,8-p,52);g.closePath()}
 o(5);g.fillStyle="#2a1408";g.fill();o(0);var r=g.createLinearGradient(8,8,50,68);r.addColorStop(0,"#fff0b8");r.addColorStop(.35,"#dd9a40");r.addColorStop(1,"#7a4418");g.fillStyle=r;g.fill();
 o(-6);g.strokeStyle="rgba(255,240,190,.55)";g.lineWidth=2;g.stroke();[[17,19],[43,19],[17,34],[43,34]].forEach(function(c){g.fillStyle="#7a1a10";g.fillRect(c[0]-4,c[1]-4,8,8);g.fillStyle="#ff7a48";g.fillRect(c[0]-2,c[1]-3,4,4)})})}
function thVePhien(x,y,s,goc,lat,a){ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.rotate(goc);ctx.scale(Math.abs(lat)<.12?.12:lat,1);ctx.drawImage(thPhien(),-s*.4,-s*.5,s*.8,s);ctx.restore()}
// ----- Ấn ngọc: khối ngọc xanh viền vàng, núm là con thú phục -----
function thTruyenQuoc(){return klGiu("thngoc",190,170,function(g){
 function khoi(p){g.beginPath();g.rect(14-p,88-p,162+p*2,70+p*2)}
 function thu(){g.beginPath();g.moveTo(28,88);g.quadraticCurveTo(20,58,42,50);g.quadraticCurveTo(28,34,40,24);g.quadraticCurveTo(48,36,58,42);g.quadraticCurveTo(84,30,106,40);g.quadraticCurveTo(108,20,124,16);g.lineTo(130,4);g.lineTo(140,15);g.quadraticCurveTo(164,16,168,34);g.quadraticCurveTo(170,46,156,50);g.quadraticCurveTo(146,54,144,62);g.quadraticCurveTo(160,66,166,88);g.closePath()} // mình thú nằm, đầu ngẩng bên phải, đuôi cong bên trái
 thu();g.lineJoin="round";g.strokeStyle="#2a1408";g.lineWidth=12;g.stroke();var r=g.createLinearGradient(0,8,0,88);r.addColorStop(0,"#fff0b0");r.addColorStop(.5,"#e8a83e");r.addColorStop(1,"#94561c");g.fillStyle=r;g.fill();
 g.strokeStyle="#6a3a14";g.lineWidth=4;g.beginPath();g.moveTo(146,38);g.lineTo(166,38);g.moveTo(112,42);g.quadraticCurveTo(122,58,112,72);g.moveTo(60,60);g.quadraticCurveTo(76,66,74,84);g.stroke();g.fillStyle="#2a1408";g.beginPath();g.arc(146,27,4.4,0,6.284);g.fill();
 khoi(6);g.fillStyle="#2a1408";g.fill();khoi(0);r=g.createLinearGradient(0,88,60,158);r.addColorStop(0,"#d8fbe4");r.addColorStop(.35,"#6fc79c");r.addColorStop(1,"#22694e");g.fillStyle=r;g.fill();
 g.fillStyle="#ffcf6a";g.fillRect(14,88,162,8);g.fillRect(14,148,162,10);g.strokeStyle="#1b5440";g.lineWidth=4.5;for(var i=0;i<5;i++){var x=25+i*30;g.beginPath();g.moveTo(x,142);g.lineTo(x,104);g.lineTo(x+20,104);g.lineTo(x+20,134);g.lineTo(x+9,134);g.lineTo(x+9,116);g.stroke()}})}
function thAn(){return klGiu("than2",120,120,function(g){g.lineJoin="miter";g.strokeStyle="#4a2410";g.lineWidth=11;g.strokeRect(9,9,102,102);g.strokeStyle="#ffc85c";g.lineWidth=5.5;g.strokeRect(9,9,102,102);
 [["#4a2410",11],["#ffe7a0",6]].forEach(function(c){g.strokeStyle=c[0];g.lineWidth=c[1];g.beginPath();[[34,31,86,31],[38,41,82,41],[28,52,92,52],[60,23,60,52],[57,52,26,74],[63,52,94,74],[72,63,50,68],[36,77,84,77],[60,66,60,99],[57,79,38,95],[63,79,82,95]].forEach(function(n){g.moveTo(n[0],n[1]);g.lineTo(n[2],n[3])});g.stroke()})})}
function thDauAn(x,y,co,a){ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(co,co*.32);ctx.drawImage(thAn(),-44,-44,88,88);ctx.restore()}
function thNut(x,y,R,a,s){ // vết nứt đất sáng vàng, vẽ theo phối cảnh sàn
 if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.lineCap="round";ctx.lineJoin="round";
 [["#1c0e06",3.2],["#ff9a2e",1.5],["#fff2b4",.6]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1];ctx.beginPath();for(var i=0;i<9;i++){var g=i*.698+s,q=R*(.65+.35*((i*37+s*10)%7)/7);ctx.moveTo(x+Math.cos(g)*5,y+Math.sin(g)*1.4);for(var k=1;k<4;k++){var u=g+((i*5+k*3)%7/7-.5)*.62;ctx.lineTo(x+Math.cos(u)*q*k/3,y+Math.sin(u)*q*k/3*.27)}}ctx.stroke()});ctx.restore();
}
function thLinhLen(f,dt,i,x,y,co,mat,len,a,mau){ // tượng binh trồi từ dưới đất. len: 0 chìm hẳn, 1 đứng trên mặt đất
 if(a<=0||len<=0)return;ctx.save();ctx.beginPath();ctx.rect(x-90,y-120,180,121);ctx.clip();tnVeBong(tnBong("tuong_giao",dt,i,mau||TH_GOM),x,y+(1-len)*56*co,co,f,a);ctx.restore();
 if(len<1)for(var k=0;k<5;k++){ctx.fillStyle=k%2?"#8a5a34":"#5c3a20";ctx.globalAlpha=a*.9;ctx.beginPath();ctx.arc(x+(k-2)*8,y-Math.abs(Math.sin(len*3.14+k))*9,2.6+k%3,0,6.284);ctx.fill()}
}
var TH_GOM=["rgba(255,236,170,.26)","rgba(255,170,70,.14)"],TH_VANG=["rgba(255,248,205,.82)","rgba(255,190,80,.74)"];
function thVo(x,y,p,n,xa,s){ // vỡ thành mảnh gốm
 for(var i=0;i<n;i++){var g=i*2.399+s,q=p*(xa*(.5+(i*7%10)/14)),yy=y-8-(i*31%44)-Math.sin(p*3.14)*18+p*p*46;if(yy>y)yy=y;ctx.save();ctx.globalAlpha=Math.min(1,(1-p)*2);ctx.translate(x+Math.cos(g)*q,yy);ctx.rotate(g+p*7);var k=2.6+i%4;ctx.fillStyle="#3a1e0c";ctx.beginPath();ctx.moveTo(-k-1.3,-k);ctx.lineTo(k+1,-k-1);ctx.lineTo(k,k+1);ctx.lineTo(-k,k*.4+1);ctx.fill();ctx.fillStyle=i%3?"#c9824a":"#ffca7c";ctx.beginPath();ctx.moveTo(-k,-k+1);ctx.lineTo(k,-k);ctx.lineTo(k-1,k);ctx.lineTo(-k+1,k*.4);ctx.fill();ctx.restore()}
}
// ----- Mặc đủ bộ và aura -----
function thVeQuan(x,y,front){
 if(player.dead||boAura()!=="tanhoang"){thKhienCu=0;return}
 var t=klT(),cap=pheCapThap(),cx=x+player.w/2,fy=y+player.h,f=player.face||1,m=thMac?thMac.t:99,M=TH_HINH.mac,hien=thMac?klMem((m-1.55)/.6):1,luc=cap>=12?1:cap>=9?.94:cap>=6?.84:.68,i,g,s,a,p;
 ctx.save();ctx.shadowBlur=0;
 var chuky=cap>=12&&!thMac&&!thGoi&&Math.abs(player.vx)<25?(t%TH_HINH.an)/1.6:2,an=chuky<.12?chuky/.12:chuky<1?1-klMem((chuky-.5)/.5):0;
 var dong=Math.abs(player.vx)>25||player.atk>0||player.skillCast||thGoi||!player.ground;if(!front)thRo+=((thDem>0?0:dong?.14:1)-thRo)*(dong||thDem>0?.2:.05);
 if(!front){
  // vệt bạc khi chạy
  var cy=y-player.y;if(player.ground&&(thVetX===null||Math.abs(player.x-thVetX)>15)){if(thVetX!==null&&Math.abs(player.x-thVetX)<90)thVet.push({x:cx-f*8,y:player.y+player.h,t:t});thVetX=player.x}
  thVet=thVet.filter(function(v){return t-v.t<1.5});thVet.forEach(function(v,n){p=(t-v.t)/1.5;ctx.globalAlpha=(1-p)*luc;[["#3a4658",15,4],["#b7c4d4",13,3],["#ffffff",7,1.2]].forEach(function(c,k){ctx.fillStyle=c[0];ctx.beginPath();ctx.ellipse(v.x-(k>1?2:0),v.y+cy-(k>1?.8:0),c[1]*(1-p*.5),c[2]*(1-p*.4),0,0,6.284);ctx.fill()})});ctx.globalAlpha=1;
  // ngai rồng
  if(cap>=9||thMac){a=(cap>=9?hien:0)*thRo*(.84+.04*Math.sin(t*1.6))*(cap>=12?1:.85);if(a>0){var len=thMac?1-klMem((m-1.55)/.6):0;klQuang(cx,fy-66,86,92,"255,170,70",.55*a);ctx.save();ctx.beginPath();ctx.rect(cx-120,fy-200,240,203);ctx.clip();ctx.globalAlpha=a;thVeNgai(cx,fy+3+len*80,TH_HINH.ngai);ctx.restore();klQuang(cx,fy+3-TH_HINH.ngai*.872+len*80,17,17,"225,238,255",a*(.4+.25*Math.sin(t*2.6)))}}
  else klQuang(cx,fy-36,42,56,"255,170,70",.3*luc*hien);
  // hai tượng binh hầu
  if(cap>=6)[-1,1].forEach(function(h,n){var di=Math.abs(player.vx)>25;tnVeBong(tnBong("tuong_giao",di?"run":"idle",Math.floor(t*(di?11:3)+n)%(di?6:4),TH_GOM),cx+h*(cap>=9?66:40),fy-3,.74,di?f:h,(cap>=9?.82:.68)*hien)});
  thSan(cx,fy,1,t,hien*luc*(1-.7*an));
  if(an>0){p=chuky<.12?2-chuky/.12:1;thDauAn(cx,fy,p,an);klQuang(cx,fy-2,64*p,14,"255,214,120",an*.6)}
  if(chuky>.12&&chuky<.5){p=(chuky-.12)/.38;ctx.globalAlpha=1-p;ctx.strokeStyle="#ffd77a";ctx.lineWidth=4*(1-p)+.6;ctx.beginPath();ctx.ellipse(cx,fy,44+p*62,12+p*13,0,0,6.284);ctx.stroke()}
 }
 // đỉnh đồng xoay quanh: +6 ba, +9 sáu, +12 chín đỉnh cháy lửa
 var N=cap>=12?9:cap>=9?6:cap>=6?3:0;for(i=0;i<N;i++){g=t*.62+i*6.2832/N;s=Math.sin(g);if(s>=0!==front)continue;ctx.globalAlpha=1;thVeDinh(cx+Math.cos(g)*57,fy-13+s*11+Math.sin(t*2+i*1.4)*1.6,13+s*2.4,hien*(front?1:.8),cap>=12,i)}
 for(i=0;i<(cap>=6?8:4);i++){p=(t*.34+i*.29)%1;if((i%2===0)!==front)continue;klQuang(cx+Math.sin(i*2.6+t)*34,fy-4-p*100,4.2,4.2,i%3?"255,196,90":"235,243,255",Math.sin(p*3.14)*hien*1.2)}
 if(thMac)thCanhMac(cx,fy,f,m,front);
 thKhien(cx,fy,t,front);ctx.restore();if(front)thVeGoi(y-player.y+420);
}
// Cảnh mặc đủ bộ: đất nứt → phiến giáp bay lên ốp vào người → tượng binh trồi lên, quỳ → rèm ngọc buông rồi vén → ngai hiện
function thCanhMac(cx,fy,f,m,front){
 var i,p,a,g,cx0=cx,fy0=fy;
 if(!front){if(thMac.x!=null){cx+=thMac.x-player.x;fy+=thMac.y-player.y}
  a=Math.min(1,m/.2)*(1-klMem((m-1.4)/.5));thNut(cx,fy,18+60*klMem(m/.4),a,.4);klQuang(cx,fy-4,90,22,"255,160,50",a*.8);
  for(i=0;i<8;i++){var h=i%2?1:-1,x=cx+h*(50+Math.floor(i/2)*31),t0=.42+Math.floor(i/2)*.07,q=(m-t0)/.34;if(q<=0)continue;p=(m-1.62)/.42;var quy=m>1.02+Math.floor(i/2)*.03;if(p<1)thLinhLen(-h,quy?"death":"idle",quy?1:0,x,fy-1-(i%4>1?4:0),.88,1,klMem(q),(1-klMem(p*1.4))*.96);
   if(p>0&&p<1)for(var k=0;k<9;k++)klQuang(x+Math.sin(k*2.4+i)*15,fy-6-k*6-p*42,5,5,k%3?"255,196,90":"255,244,200",(1-p)*1.3)}
  cx=cx0;fy=fy0;
 }
 // 24 phiến giáp, ốp dần từ chân lên vai
 for(i=0;i<24;i++){g=i*2.399+1;if(Math.sin(g)>=0!==front)continue;var d0=.12+i*.032;p=(m-d0)/.62;if(p<=0)continue;var hang=Math.floor(i/4),dx=((i%4)-1.5)*6.4*(hang>4?1.25:1),dy=10+hang*10;
  if(p<1){var k2=klMem(p),r=(1-k2)*(58+i%3*16),gg=g+p*3.4;thVePhien(cx+dx*k2+Math.cos(gg)*r,fy-dy*k2-Math.sin(p*3.14)*34*(1-k2)+Math.sin(gg)*r*.26,13-2.5*k2,(1-k2)*(g+m*4),Math.cos((1-k2)*9+i*(1-k2)),Math.min(1,p*5));if(p>.86)klQuang(cx+dx,fy-dy,11,11,"255,236,160",(1-p)*7)}
  else if(m<1.5){a=1-klMem((m-1.12)/.36);thVePhien(cx+dx,fy-dy,10.5,0,1,a)}}
 if(front){
  a=klMem((m-1.05)/.14)*(1-klMem((m-1.24)/.3));klQuang(cx,fy-32,52,62,"255,214,110",a*1.1);klQuang(cx,fy-32,24,44,"255,252,230",a);
  if(m>1.12){p=(m-1.12)/.5;if(p<1){ctx.globalAlpha=1-p;[["#6a3a16",7],["#ffc85c",4],["#fff8dc",1.4]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1]*(1-p*.6);ctx.beginPath();ctx.ellipse(cx,fy,22+p*110,6+p*24,0,0,6.284);ctx.stroke()})}}
  // mũ miện: tấm bình thiên hạ xuống đầu, mười hai chuỗi ngọc buông rồi vén sang hai bên
  a=klMem((m-1.08)/.2)*(1-klMem((m-2.02)/.26));if(a>0){var yy=fy-83-(1-klMem((m-1.08)/.26))*22,buong=klMem((m-1.26)/.22),ven=klMem((m-1.6)/.3);ctx.globalAlpha=a;
   ctx.fillStyle="#2a1408";ctx.beginPath();ctx.moveTo(cx-17,yy+2);ctx.lineTo(cx-12,yy-5);ctx.lineTo(cx+12,yy-5);ctx.lineTo(cx+17,yy+2);ctx.lineTo(cx+17,yy+4.6);ctx.lineTo(cx-17,yy+4.6);ctx.fill();ctx.fillStyle="#241a22";ctx.beginPath();ctx.moveTo(cx-15,yy+1.4);ctx.lineTo(cx-11,yy-3.6);ctx.lineTo(cx+11,yy-3.6);ctx.lineTo(cx+15,yy+1.4);ctx.fill();ctx.fillStyle="#ffc85c";ctx.fillRect(cx-16,yy+1.8,32,1.7);
   for(i=0;i<9;i++){var vx=(i-4)*3.5,lech=(i-4||.5)>0?1:-1,xe=vx+lech*ven*(15-Math.abs(vx))*.95;for(k=0;k<6;k++){var u=k/5;if(u>buong)break;var bx=cx+vx+(xe-vx)*(.25+u*.75)+Math.sin(m*13+i+k*.5)*.8*u*(1-ven*.5),by=yy+6.4+k*3;ctx.fillStyle="#2a1408";ctx.beginPath();ctx.arc(bx,by,1.6,0,6.284);ctx.fill();ctx.fillStyle=k%3===2?"#ff7a48":"#eaf4ff";ctx.beginPath();ctx.arc(bx,by,1.1,0,6.284);ctx.fill()}}}
  // mắt lóe vàng lúc rèm vén
  a=klMem((m-1.66)/.12)*(1-klMem((m-1.86)/.3));if(a>0){var ex=cx+f*3,ey=fy-70;klQuang(ex,ey,9,7,"255,214,90",a*1.2);ctx.globalAlpha=a;ctx.fillStyle="#fffbe0";ctx.beginPath();ctx.moveTo(ex-14*a,ey);ctx.lineTo(ex,ey-1.3);ctx.lineTo(ex+14*a,ey);ctx.lineTo(ex,ey+1.3);ctx.fill()}
 }
}
function thKhien(cx,fy,t,front){ // sáu phiến giáp xoay quanh, vỡ dần theo khiên còn lại
 var c=player.thHp>0?Math.max(1,Math.ceil(6*player.thHp/player.thMax)):0,i,g,s,p;
 if(!front){if(c<thKhienCu)for(i=c;i<thKhienCu;i++){g=t*2.1+i*1.0472;thManh.push({x:Math.cos(g)*38,t:t,s:i})}thKhienCu=c}
 for(i=0;i<c;i++){g=t*2.1+i*1.0472;s=Math.sin(g);if(s>=0!==front)continue;ctx.globalAlpha=1;var x=cx+Math.cos(g)*38,y=fy-32+s*6;klQuang(x,y,13,17,"255,200,90",.5);thVePhien(x,y,18+s*2.4,0,.35+.65*Math.abs(s),front?.92:.7)}
 if(front){thManh=thManh.filter(function(v){return t-v.t<.5});thManh.forEach(function(v){p=(t-v.t)/.5;thVo(cx+v.x,fy-12,p,7,26,v.s)})}
}
// ----- Binh Mã Nghe Lệnh: ấn ngọc đóng xuống → ba tượng binh phá đất lao lên đâm lần lượt → vỡ thành mảnh gốm -----
function thVeGoi(base){
 var g=thGoi;if(!g)return;var i,p,a,q,t=g.t,y=base+g.y-420,ax=g.x+g.f*48;ctx.save();
 // ấn ngọc
 a=t<.12?1:1-klMem((t-.34)/.2);if(t<.54){p=Math.min(1,t/.12);var ay=y-(1-p*p)*96;klQuang(ax,ay-22,50,46,"150,240,190",.5*a);ctx.globalAlpha=a*Math.min(1,t*20);ctx.drawImage(thTruyenQuoc(),ax-33,ay-56,66,59)}
 if(t>.12){p=(t-.12)/.7;if(p<1){thDauAn(ax,y,1+.12*p,1-klMem((p-.35)/.65));[0,.16].forEach(function(d){var k=(p-d)/.62;if(k<=0||k>=1)return;ctx.globalAlpha=1-k;[["#8a5a2c",9],["#ffd98a",4]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1]*(1-k);ctx.beginPath();ctx.ellipse(ax,y,30+k*150,7+k*20,0,0,6.284);ctx.stroke()})});
  for(i=0;i<14;i++){var h=i%2?1:-1,k=Math.min(1,p*1.7),bx=ax+h*(24+(i>>1)*17+k*46);ctx.globalAlpha=(1-k)*.62;ctx.fillStyle=i%3?"#b98d5c":"#e6c48c";ctx.beginPath();ctx.arc(bx,y-4-k*(9+i%4*5),7+k*9,0,6.284);ctx.fill()}}}
 // ba tượng binh
 for(i=0;i<BINH_MA.so;i++){var no=.26+i*.13,t0=no-.16,x0=g.x+g.f*(30+i*26),to=i===2,co=to?1.16:.96,x1=x0+g.f*(to?62:42),yy=y+(i===1?-5:0)+1,vo=no+(to?.42:.36);q=t-t0;if(q<=0)continue;
  thNut(x0,yy,24*klMem(q/.12),1-klMem((q-.3)/.4),i+.2);
  if(t<vo){var len=klMem(q/.13),lao=klMem((t-no+.05)/.1),kh=t<no-.03?1:3,x=x0+(x1-x0)*lao;klQuang(x,yy-30,44,44,"255,190,80",.22);thLinhLen(g.f,"attack",kh,x,yy,co,1,len,1);
   // vệt đâm
   p=(t-no)/.2;if(p>-.1&&p<1){a=1-Math.max(0,p);var mx=x+g.f*(62*co),my=yy-31*co,L=(to?96:56);ctx.globalAlpha=a;[["#ff9a2e",to?15:8],["#ffe08a",to?9:5],["#fffdf0",to?4:2]].forEach(function(c){ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(mx+g.f*(22+(to?26:8)),my);ctx.lineTo(mx-g.f*L*.35,my-c[1]*a);ctx.lineTo(mx-g.f*L,my);ctx.lineTo(mx-g.f*L*.35,my+c[1]*a);ctx.fill()});klQuang(mx+g.f*14,my,to?46:24,to?34:18,"255,226,140",a);
    if(to&&p>0){ctx.globalAlpha=a;ctx.strokeStyle="#ffe9a8";ctx.lineWidth=5*a;ctx.beginPath();ctx.ellipse(mx+g.f*20,my,8+p*16,16+p*36,0,0,6.284);ctx.stroke()}}
  }else{p=(t-vo)/.42;if(p<1){if(p<.2)klQuang(x1,yy-28,40,40,"255,220,130",1-p*5);thVo(x1,yy,p,to?26:18,to?64:46,i)}}
 }
 ctx.restore();
}

var XB_ANH={"nv":{"sai_mao":{"m":{"idle":[[0,0,187,225,94,225],[189,0,185,225,91,225],[376,0,191,225,97,225],[569,0,190,225,92,225]],"hit":[[761,0,207,208,100,208],[970,0,185,200,81,200]],"run":[[1157,0,182,223,96,223],[1341,0,190,220,102,222],[1533,0,202,220,109,221],[1737,0,192,221,110,221],[0,227,181,221,109,221],[183,227,178,221,104,221]],"attack":[[363,227,193,218,97,219],[558,227,178,215,118,217],[738,227,212,254,120,256],[952,227,233,184,85,185],[1187,227,236,188,116,189],[1425,227,194,220,97,220]],"quet":[[1621,227,190,226,95,226],[1813,227,211,179,123,180],[0,483,198,200,109,201],[200,483,267,172,101,173],[469,483,181,201,88,202],[652,483,191,225,95,225]],"goi":[[845,483,191,218,96,219],[1038,483,183,216,105,217],[1223,483,194,260,116,261],[1419,483,239,203,118,204],[1660,483,241,204,124,204],[0,745,185,219,90,219]],"death":[[187,745,202,217,91,219],[391,745,179,183,86,184],[572,745,191,147,98,148],[765,745,216,115,107,115],[983,745,254,91,124,92]]},"k":0.6667,"src":"@@anh/XB_ANH/nv_sai_mao_src.webp@@"},"thuy_dao":{"m":{"idle":[[0,0,73,127,47,128],[75,0,70,128,41,128],[147,0,71,130,48,130],[220,0,73,128,48,128]],"hit":[[295,0,73,122,55,123],[370,0,85,121,27,122]],"run":[[457,0,90,116,72,116],[549,0,85,115,68,115],[636,0,88,117,71,117],[726,0,86,118,68,118],[814,0,84,115,66,115],[900,0,88,116,70,117]],"attack":[[990,0,75,121,50,121],[1067,0,71,118,53,119],[1140,0,84,134,24,144],[1226,0,110,115,42,119],[1338,0,103,108,52,109],[1443,0,74,125,48,125]],"death":[[1519,0,86,117,66,119],[1607,0,88,101,46,104],[1697,0,96,91,50,93],[1795,0,95,64,42,65],[1892,0,102,39,64,39]]},"k":0.625,"src":"@@anh/XB_ANH/nv_thuy_dao_src.webp@@"},"hoa_binh":{"m":{"idle":[[0,0,90,128,41,128],[92,0,91,128,40,128],[185,0,90,128,40,128],[277,0,77,128,34,128]],"hit":[[356,0,75,125,27,125],[433,0,82,122,36,122]],"run":[[517,0,94,118,57.5,118],[613,0,79,118,44.5,118],[694,0,90,117,57.5,119],[786,0,96,118,62.5,118],[884,0,90,118,58.5,118],[976,0,85,118,59.5,119]],"attack":[[1063,0,76,125,42,125],[1141,0,85,125,47,125],[1228,0,86,152,44,152],[1316,0,89,154,45,154],[1407,0,82,150,46,150],[1491,0,76,126,38,126]],"death":[[1569,0,78,126,34,128],[1649,0,82,102,24,105],[1733,0,91,111,59,113],[1826,0,98,95,60,97],[1926,0,114,50,50,50]]},"k":0.625,"src":"@@anh/XB_ANH/nv_hoa_binh_src.webp@@"},"thiet_toa":{"m":{"idle":[[0,0,96,153,26,153],[98,0,95,154,26,154],[195,0,95,154,26,154],[292,0,96,153,26,153]],"hit":[[390,0,94,149,34,149],[486,0,94,149,34,149]],"run":[[582,0,95,149,46.5,150],[679,0,95,150,48.5,150],[776,0,84,149,43.5,151],[862,0,75,150,40.5,151],[939,0,91,151,45.5,151],[1032,0,90,150,43.5,151]],"attack":[[1124,0,101,142,24,142],[1227,0,117,136,49,136],[1346,0,124,141,45,141],[1472,0,128,136,22,136],[1602,0,105,134,39,134],[1709,0,97,148,26,148]],"death":[[1808,0,102,144,47,144],[1912,0,79,107,30,109],[0,156,139,98,10,100],[141,156,151,49,96,49],[294,156,123,38,68,38]]},"k":0.625,"src":"@@anh/XB_ANH/nv_thiet_toa_src.webp@@"},"thuy_quy":{"m":{"idle":[[0,0,67,120,40,120],[69,0,67,125,39,125],[138,0,67,123,12,123],[207,0,66,119,39,119]],"hit":[[275,0,89,128,23,128],[275,0,89,128,23,128]],"run":[[457,0,96,66,55.5,66],[555,0,99,59,55.5,59],[656,0,100,56,56.5,59],[758,0,98,63,56.5,63],[858,0,100,58,54.5,61],[960,0,99,57,56.5,58]],"attack":[[1061,0,83,78,32,78],[1146,0,91,125,23,125],[1239,0,74,150,22,150],[1315,0,119,118,13,118],[1436,0,97,110,13,110],[1535,0,68,121,12,121]],"death":[[1605,0,68,117,13,120],[1675,0,78,88,37,92],[1755,0,98,64,55,65],[1855,0,103,44,76,44],[0,152,101,40,64,40]]},"k":0.625,"src":"@@anh/XB_ANH/nv_thuy_quy_src.webp@@"},"cam_tu":{"m":{"idle":[[0,0,72,118,14,118],[74,0,72,118,14,118],[148,0,71,118,13,118],[221,0,69,116,13,116]],"hit":[[383,0,92,120,37,120],[383,0,92,120,37,120]],"run":[[477,0,100,110,68,110],[579,0,89,118,56,118],[670,0,90,116,57,116],[762,0,93,117,60,117],[857,0,88,121,53,121],[947,0,93,117,59,117]],"attack":[[1042,0,78,103,13,103],[1122,0,82,116,20,117],[1206,0,65,151,17,152],[1273,0,111,111,6,123],[1386,0,77,94,42,95],[1465,0,78,81,42,83]],"death":[[1545,0,82,118,33,118],[1629,0,82,85,39,87],[1713,0,101,85,57,85],[1816,0,112,67,58,67],[1930,0,82,45,28,45]]},"k":0.625,"src":"@@anh/XB_ANH/nv_cam_tu_src.webp@@"},"do_doc":{"m":{"idle":[[0,0,65,160,29,161],[67,0,64,160,29,161],[133,0,64,160,29,161],[199,0,63,161,29,161]],"hit":[[264,0,79,158,35,159],[345,0,77,160,32,161]],"run":[[424,0,72,157,42.5,157],[498,0,75,157,44.5,158],[575,0,74,156,43.5,157],[651,0,75,156,44.5,157],[728,0,75,155,44.5,156],[805,0,77,155,46.5,156]],"attack":[[884,0,65,160,29,160],[951,0,76,133,54,134],[1029,0,82,160,49,161],[1113,0,127,120,25,121],[1242,0,120,120,27,121],[1364,0,65,160,30,160]],"death":[[1431,0,71,160,33,169],[1504,0,68,136,35,147],[1574,0,94,65,54,70],[1670,0,91,41,52,43],[1763,0,93,37,52,37]]},"k":0.625,"src":"@@anh/XB_ANH/nv_do_doc_src.webp@@"},"chu_du":{"m":{"idle":[[0,0,91,159,38,159],[93,0,91,158,38,158],[186,0,91,158,37,158],[279,0,91,159,55,159]],"run":[[372,0,106,142,87.5,142],[480,0,98,142,84.5,142],[580,0,99,144,79.5,144],[681,0,102,140,81.5,142],[785,0,113,145,77.5,145],[900,0,114,143,79.5,146]],"attack":[[1016,0,108,149,34,149],[1126,0,95,167,75,167],[1223,0,100,172,79,172],[1325,0,178,143,33,143],[1505,0,161,143,34,143],[0,0,91,159,38,159]],"skill":[[1668,0,91,159,56,159],[1761,0,92,158,56,159],[1855,0,85,195,51,195],[0,197,155,157,70,158],[157,197,116,157,62,158],[275,197,91,157,56,158]]},"k":0.5556,"src":"@@anh/XB_ANH/nv_chu_du_src.webp@@"}},"vat":{"cot":"@@anh/XB_ANH/vat_cot.webp@@","cot_dut":"@@anh/XB_ANH/vat_cot_dut.webp@@","buom":"@@anh/XB_ANH/vat_buom.webp@@","thuyen_lua":"@@anh/XB_ANH/vat_thuyen_lua.webp@@"},"icon":{"manh_ct":"@@anh/XB_ANH/icon_manh_ct.webp@@"},"dat":{"g":"@@anh/XB_ANH/dat_g.webp@@","gs":1,"c":"rgb(68,55,39)","p":"@@anh/XB_ANH/dat_p.webp@@","ps":2,"l":"@@anh/XB_ANH/dat_l.webp@@"},"chan_dung":"@@anh/XB_ANH/chan_dung.webp@@"};
