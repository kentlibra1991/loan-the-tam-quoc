// ===== VẠN QUỶ UYÊN · map 13, mở sau Hồi 8. Ảnh VQ_ANH do van_quy_uyen/cong_cu/cat_anh.py tạo =====
// song: giây hồn chờ được gọi · mau: phần máu khi sống lại · tam: tầm chạm hồn (xa: nhân vật đánh xa) · chuoi: số hồn liên tiếp để có Tiếng Gọi
var VQ_MAP=13,VQ={song:6,mau:.5,tam:46,tamXa:76,chuoi:20,choang:2,choangTam:280,cam:4,doc:1.5,docCho:14,docTam:420,noGia:.06};
mrDung(VQ_MAP,{ten:"Vạn Quỷ Uyên",ma:"VQ_",rong:2400,sky:["#0d0f1c","#2a2446","#4a4a74"],vung:"Đáy vực dưới rừng cổ",luu:"vanQuy",an:"hon_don",manh:"Mảnh Hỗn Độn",
 be:[[260,300,-88],[860,320,-88],[1500,300,-88],[2140,200,-88],[440,260,-176],[1080,320,-176],[1660,280,-176],[620,300,-264],[1320,300,-264]],
 thang:[[300,-88,0],[500,-176,-88],[665,-264,-176],[900,-88,0],[1130,-176,-88],[1360,-264,-176],[1545,-88,0],[1730,-176,-88],[2280,-88,0]],
 kho:[{ten:"Thường",cap:66,den:70,hp:13.5,dmg:10.2,dmgBoss:6.8,xp:3.9,gold:4.1,ilvl:[66,72],xpRange:[70,.6],bossHp:800000,bossDa:3},
  {ten:"Khó",cap:70,den:70,hp:17.5,dmg:11,dmgBoss:7.2,xp:4.7,gold:5.1,ilvl:[68,72],xpRange:[70,.6],bossHp:1050000,bossDa:5},
  {ten:"Ác Mộng",cap:70,den:70,hp:22,dmg:11.9,dmgBoss:7.7,xp:5.6,gold:6.8,ilvl:[70,72],xpRange:[70,.6],bossHp:1400000,bossDa:7}],
 quai:{cap:30,every:.95,gap:30,away:240,x:[330,2340],attackers:3,mix:{vq_oan_hon:12,vq_quy_binh:6,vq_dang_quy:4,vq_dan_hon_nha:3,vq_vo_dien:5}},
 cao:[[5,"vq_dang_quy",1],[6,"vq_dang_quy",2],[7,"vq_dang_quy",1],[1,"vq_oan_hon",2],[2,"vq_oan_hon",2],[3,"vq_oan_hon",2],[4,"vq_vo_dien",1],[2,"vq_vo_dien",1],[8,"vq_oan_hon",1]],
 suong:["120,140,200",.3],
 boss:{name:"THẬP ĐIỆN QUỶ VƯƠNG",ten:"Thập Điện Quỷ Vương",goi:"QUỶ VƯƠNG",title:"VẠN QUỶ UYÊN · TRÙM KHU VỰC",damage:92,speed:66,armor:0,notice:"THẬP ĐIỆN QUỶ VƯƠNG, KẺ MƯỜI MẶT, XUẤT HIỆN!",gd2:"GIAI ĐOẠN 2 · ĐỔI MẶT!",reward:1250,xp:5400,stones:9,kind:"vq",bo:"chutuoc",x:2000,tam:650},
 bia:{x:1960,mau:"#9be7ff",toi:"#1c2440"}});
PORTALS[VQ_MAP]=[{x:60,to:HC_MAP,r:62}];PORTALS[HC_MAP].push({x:2352,to:VQ_MAP,r:46});ARRIVE[HC_MAP+">"+VQ_MAP]=130;ARRIVE[VQ_MAP+">"+HC_MAP]=2270;
Object.assign(MOB_X,{
 vq_oan_hon:{name:"Vạn Quỷ Oán Hồn",map:VQ_MAP,kind:"dash",w:36,h:46,hp:520,dmg:68,speed:96,range:320,xp:145,gold:23,windup:.45,strike:.28,recover:.4,cd:1.5,stop:86,hold:40,dash:96,hit:46,back:.3,k:1,bar:78,chu:"LƯỚT CÀO · ĐỠ / NÉ"},
 vq_quy_binh:{name:"U Giáp Quỷ Binh",map:VQ_MAP,kind:"melee",w:44,h:52,hp:1100,dmg:80,speed:54,range:280,xp:180,gold:28,windup:.7,strike:.24,recover:.8,cd:1.8,stop:66,hold:0,hit:92,chan:.6,quay:.55,k:1,bar:90,chu:"CHÉM NẶNG · ĐỠ / NÉ"},
 vq_dang_quy:{name:"Đăng Quỷ",map:VQ_MAP,kind:"ranged",w:38,h:46,hp:560,dmg:50,speed:46,range:380,xp:150,gold:24,windup:.85,strike:.22,recover:.6,cd:2.8,keep:[90,330],shot:{kind:"vqLua",v:150,life:3.4,y:50},k:1,bar:78,chu:"BA ĐỐM LỬA"},
 vq_dan_hon_nha:{name:"Dẫn Hồn Nha",map:VQ_MAP,kind:"dive",w:42,h:32,hp:400,dmg:72,speed:150,range:380,xp:150,gold:24,windup:.75,strike:.8,recover:.6,cd:2.8,fly:true,alt:[104,150],diveV:520,k:1,bar:72},
 vq_vo_dien:{name:"Vô Diện",map:VQ_MAP,kind:"dash",w:38,h:48,hp:640,dmg:64,speed:88,range:340,xp:160,gold:25,windup:.6,strike:.34,recover:.7,cd:2.4,stop:170,hold:0,dash:200,hit:44,k:1,bar:84,chu:"ÔM CHẶT · NÉ!"},
 vq_phap_quan:{name:"Minh Uyên Pháp Quan",map:VQ_MAP,kind:"melee",w:50,h:64,hp:2800,dmg:98,speed:54,range:340,xp:490,gold:49,windup:.65,strike:.24,recover:.7,cd:1.4,stop:80,hold:0,hit:112,k:1,bar:110},
 vq_bong:{name:"Bóng Hỗn Độn",map:VQ_MAP,kind:"melee",w:60,h:60,hp:10,dmg:64,speed:62,range:9999,xp:0,gold:0,windup:.8,strike:.24,recover:.9,cd:1.8,stop:80,hold:0,hit:100,k:1,bar:130}
});
mrNap("vq_",VQ_ANH,["oan_hon","quy_binh","dang_quy","dan_hon_nha","vo_dien","phap_quan"]);
var VQ_VUONG=VQ_ANH.nv.quy_vuong,VQ_HD=VQ_ANH.nv.hon_don,VQ_FXH=newImg(VQ_ANH.fx_hon.src),VQ_FXV=newImg(VQ_ANH.fx_vuong.src),VQ_VAT={};
VQ_VUONG.img=newImg(VQ_VUONG.src);VQ_HD.img=newImg(VQ_HD.src);Object.keys(VQ_ANH.vat).forEach(function(k){VQ_VAT[k]=newImg(VQ_ANH.vat[k])});
AN.ds[1].anh=VQ_ANH.icon.hon_don_manh;

// ----- Trạng thái, dựng lại mỗi lần vào map. hon: {x, y: chân, t, sp, plat, max, mat: hồn rơi từ mặt nạ boss} -----
var vq=null,vqXa=NV===4||NV===7||HLG;
function vqO(){return currentMap===VQ_MAP&&!pb&&!bmHt}
function vqMoi(){return {hon:[],chuoi:0,cam:0,bay:[],gio:[],cot:[],no:[],ten:null,matNa:10,goiCho:0,hienChuoi:0,toi:0}}
MAP_RIENG[VQ_MAP]={terr:mrTerr(VQ_ANH.dat),doiHinh:function(){mrTinhAnh("vq_phap_quan",9,50)},nghi:function(m){return m.vqDoc>0||!!m.vqToi}};

// ----- Luật Gọi Tên -----
function vqTha(m){var x=m.x+m.w/2,y=m.fly?floorUnder(x,m.y+m.h):m.y+m.h;vq.hon.push({x:x,y:y,t:VQ.song,sp:m.species,plat:m.fly?0:m.plat,max:m.max,ra:0})}
function vqGoi(h){ // hồn được gọi tên: bay đi, không sống lại
 h.xong=true;vq.bay.push({x:h.x,y:h.y,t:0});vq.hienChuoi=3;playSfx("loot");floatDamage(h.x,h.y-46,h.mat?"MẶT NẠ VỠ":"GỌI ĐƯỢC TÊN","#ffe08a");
 if(h.mat)return;vq.chuoi++;var q=questById.vq_goi_dung;if(q&&questStatus(q.id)==="active")questAdvance(q,q.goals.length-1,1);
}
function vqSong(h){ // không ai gọi: sống lại một lần với nửa máu, không cho thưởng nữa
 h.xong=true;vq.no.push({x:h.x,y:h.y,t:0,o:10,img:0,r:46,dai:.5});
 if(h.mat){if(bossConSong()&&boss.kind==="vq"){var n=Math.round(boss.max*.02);boss.hp=Math.min(boss.max,boss.hp+n);floatDamage(boss.x+46,boss.y-30,"+"+n,"#8df0a4");updateBossHud()}return}
 vq.chuoi=0;var m=makeSpeciesMob(h.sp,h.x-MOB_X[h.sp].w/2);if(h.plat)placeHigh(m,{plat:h.plat,id:"VQ_HOI"});if(MOB_X[h.sp].fly)initFlyer(m);
 m.max=h.max;m.hp=Math.round(h.max*VQ.mau);m.vqLai=true;m.spawnT=.6;m.attackTimer=1;mobs.push(m);playSfx("roiQuy");floatDamage(h.x,h.y-40,"SỐNG LẠI","#ff8a7a");
}
function vqTieng(){ // Tiếng Gọi: gọi hết hồn trên màn hình, quái gần đó choáng
 vq.chuoi=0;playSfx("moKhoa");combatMessage("TIẾNG GỌI!");shakePower=Math.max(shakePower,7);vq.tieng=.9;
 vq.hon.forEach(function(h){if(!h.xong&&hcThay(h.x-10,h.x+10)){vqGoi(h);vq.chuoi=0}});
 mobs.forEach(function(m){if(m.hp>0&&Math.abs(m.x+m.w/2-hcPc())<VQ.choangTam&&Math.abs(m.y+m.h-hcChan())<130)m.stunT=Math.max(m.stunT||0,VQ.choang*(m.elite?.5:1))});
}
function vqHonTick(dt){
 var pc=hcPc(),f=hcChan(),tam=vqXa?VQ.tamXa:VQ.tam;
 vq.hon.forEach(function(h){if(h.xong)return;h.t-=dt;h.ra+=dt;
  if(h.ra>.25&&vq.cam<=0&&!player.dead&&Math.abs(h.x-pc)<tam&&f>h.y-70&&f<h.y+24){vqGoi(h);return}
  if(h.t<=0)vqSong(h)});
 vq.hon=vq.hon.filter(function(h){return !h.xong});if(vq.chuoi>=VQ.chuoi)vqTieng();
}
var _xtVq=xbTick;xbTick=function(dt){_xtVq(dt);vqTick(dt)};
function vqTick(dt){
 if(!vqO()){vq=null;return}if(!vq)vq=vqMoi();if(dialogOpen)return;
 if(vq.cam>0)vq.cam-=dt;if(vq.hienChuoi>0)vq.hienChuoi-=dt;if(vq.tieng>0)vq.tieng-=dt;
 vq.bay=vq.bay.filter(function(b){return (b.t+=dt)<1});vq.no=vq.no.filter(function(n){return (n.t+=dt)<n.dai});
 vqHonTick(dt);
 mobs.forEach(function(m){if(!(m.hp>0))return;
  if(m.species==="vq_oan_hon"&&m.attackState==="windup"&&m.attackElapsed<dt*1.5)mobs.forEach(function(q){if(q!==m&&q.species==="vq_oan_hon"&&q.hp>0&&!q.attackState&&Math.abs(q.x-m.x)<150&&Math.abs(q.y-m.y)<30)q.attackTimer=Math.min(q.attackTimer||0,.12)}); // cả bọn cùng lướt
  if(m.species==="vq_dan_hon_nha")vqQua(m,dt);if(m.species==="vq_phap_quan")vqSach(m,dt)});
 vqBossPhu(dt);
}
function vqQua(m,dt){ // quạ tìm hồn: đáp lên hồn nào là hồn đó sống lại ngay
 var h=m.vqToi;if(h&&(h.xong||m.stunT>0||h.t<.3)){m.vqToi=null;h=null}
 if(!h){if(m.attackState||m.spawnT>0||m.stunT>0||(m.vqCho=(m.vqCho||1.5)-dt)>0)return;m.vqCho=1;var best=320;
  vq.hon.forEach(function(s){var d=Math.abs(s.x-m.x-m.w/2);if(!s.xong&&!s.mat&&s.t>1.2&&d<best&&!mobs.some(function(q){return q.vqToi===s})){best=d;m.vqToi=s}});return}
 var dx=h.x-m.x-m.w/2;m.face=Math.sign(dx)||m.face;m.x+=Math.sign(dx)*Math.min(Math.abs(dx),150*dt);m.home=m.x;m.wantY=h.y-14;m.movePhase=(m.movePhase||0)+dt;
 if(Math.abs(dx)<12&&Math.abs(m.y+m.h-h.y+14)<26){h.t=0;m.vqToi=null;m.vqCho=6}
}
function vqSach(m,dt){ // Pháp Quan mở sổ 1,5 giây: mọi hồn quanh đó sống lại. Đỡ hoàn hảo hoặc đòn nặng thì ngắt
 if(m.vqDoc>0){if(m.stunT>0||m.hitFlash>.21){m.vqDoc=0;m.hcGam=0;floatDamage(m.x+m.w/2,m.y-40,"NGẮT ĐƯỢC!","#9de8ff");m.stunT=Math.max(m.stunT||0,1);return}
  m.hcGam=m.vqDoc-=dt;if(m.vqDoc<=0){m.hcGam=0;vq.hon.forEach(function(h){if(!h.xong&&!h.mat&&Math.abs(h.x-m.x)<VQ.docTam)h.t=0});shakePower=Math.max(shakePower,5);playSfx("boss")}return}
 m.docCd=(m.docCd===undefined?4:m.docCd)-dt;if(m.docCd>0||m.attackState||m.stunT>0||player.dead||!vq.hon.some(function(h){return !h.mat&&h.t>VQ.doc&&Math.abs(h.x-m.x)<VQ.docTam}))return;
 m.vqDoc=VQ.doc;m.hcGam=VQ.doc;m.docCd=VQ.docCho;m.face=Math.sign(hcPc()-m.x-m.w/2)||1;floatDamage(m.x+m.w/2,m.y-52,"ĐỌC SỔ!","#9be7ff");playSfx("khoa");
}
var _xtrVq=xbTrung;xbTrung=function(m){if(!vq){_xtrVq(m);return}if(m.species==="vq_vo_dien"&&!(m.stunT>0)&&!player.blocking&&!hkBia&&!player.dead){vq.cam=VQ.cam;player.slowTimer=Math.max(player.slowTimer||0,1);combatMessage("BỊ VÔ DIỆN ÔM · KHÔNG GỌI ĐƯỢC TÊN")}};
// Ba đốm lửa bay chậm, tự bám theo người
var _fmVq=fireMobShot;fireMobShot=function(m,d){_fmVq(m,d);if(d.shot.kind!=="vqLua")return;var p=mobShots[mobShots.length-1];[-70,70].forEach(function(v){var q={};for(var k in p)q[k]=p[k];q.vy+=v;q.vx*=.86;mobShots.push(q)})};
var _umVq=updateMobShots;updateMobShots=function(dt){if(vq&&!dialogOpen)mobShots.forEach(function(p){if(p.kind!=="vqLua"||p.age>2.2)return;var dy=player.y+22-p.y,dx=hcPc()-p.x;p.vy+=Math.max(-150,Math.min(150,dy*3-p.vy*1.5))*dt;if(p.age<1.6)p.vx+=Math.sign(dx)*120*dt;p.vx=Math.max(-170,Math.min(170,p.vx))});_umVq(dt)};
var _hkVq=handleMobKill;handleMobKill=function(m,s){
 if(m.killCredited||!m.species||m.species.indexOf("vq_")!==0||m.bmCuop){_hkVq(m,s);return}
 if(m.species==="vq_bong"){m.killCredited=true;if(m.deadAt===undefined)m.deadAt=0;vqNoGia(m);return}
 if(m.vqLai){m.killCredited=true;if(m.deadAt===undefined)m.deadAt=0;kills++;playSfx("haQuai");return} // đã tính thưởng một lần rồi
 _hkVq(m,s);if(vq&&!m.elite&&!m.vqGoiRa)vqTha(m);
 if(m.species==="vq_phap_quan")mrManhTA("hon_don","Mảnh Hỗn Độn");
};
// Auto: chưa dọn xong khi còn hồn chờ
var _fsVq=farmScan;farmScan=function(){var r=_fsVq();if(vq&&r.clear&&vq.hon.length)r.clear=false;return r};
var _bqVq=xbBoQua;xbBoQua=function(o){return _bqVq(o)||!!vq&&o.species==="vq_bong"};

// ----- BOSS THẬP ĐIỆN QUỶ VƯƠNG -----
// b.k: 1 Phán Bút · 2 Vạc Dầu · 3 Cầu Nại Hà · 4 Điểm Danh · 5 Hỗn Độn húc (sau khi mặt nạ rơi hết)
var VQB={but:{bao:.85,tam:225,giay:.34,dmg:31},vac:{bao:1.15,r:48,cach:140,cao:190,giay:.55,dmg:33},nai:{bao:1,v:400,cao:46,tam:760,dmg:27},danh:{bao:3,phan:.25,r:34},hon:{bao:.8,dai:260,giay:.45,dmg:34},toi:{giay:11,cho:.9,choang:2.5},goi:20};
var VQB_TEN=["","PHÁN BÚT — ĐỠ HOẶC NÉ!","VẠC DẦU — RỜI VÙNG ĐỎ!","CẦU NẠI HÀ — NHẢY!","ĐIỂM DANH — GIÀNH LẠI TÊN!","HÚC — ĐỠ HOẶC NÉ!"];
function vqChon(xa){
 var b=boss,ds=b.lo?[5,2,5,3,5,4]:b.gd2?[2,1,3,1,4,2,1,3]:[1,2,1,3,2,1,4],k=ds[(b.attackCount-1)%ds.length];
 if(k===1&&xa>VQB.but.tam+30)k=b.attackCount%2?2:3;if(k===5&&xa>VQB.hon.dai+40)k=2;return k}
function vqBao(k){
 var b=boss,pc=hcPc(),R=map().width;mrBao(k,VQB[["","but","vac","nai","danh","hon"][k]].bao*(k===4?1:mrNhanh()),VQB_TEN[k]);playSfx("bossRa");
 if(k===2){var f=hkBia?420:floorUnder(pc,hcChan());b.cot=[0,-1,1].map(function(i){return {x:Math.max(60,Math.min(R-60,pc+i*VQB.vac.cach)),y:f}})}
 if(k===4){var g=b.x+46;vq.ten=[-205,190,pc<g?-330:330].map(function(h){var x=pc+h;if(x<90)x=90+Math.abs(h)*.6;if(x>R-90)x=R-90-Math.abs(h)*.6;return {x:x}});if(!autoCombat)combatMessage("CHẠM MỘT MẢNH TÊN")}
}
function vqBossBuoc(dt){ // chạy trong hkQuanhBoss nên player có thể đang là đồng hành
 var b=boss,bc=b.x+46,dx=hcPc()-bc,xa=Math.abs(dx),C;b.hitFlash=Math.max(0,b.hitFlash-dt);
 if(b.st==="choang"){b.t+=dt;if(b.t>=b.dai)mrNghi(.9);return}
 if(b.st==="toi"){vqToiBuoc(dt);return}
 if(!b.st){
  if(!b.lo&&b.hp<=b.max*.2){vqHonDon();return}
  b.face=Math.sign(dx)||b.face;if(xa>(b.lo?120:140)&&(b.hp<b.max||xa<currentBossDef().tam))b.x+=Math.sign(dx)*b.speed*(b.gd2?1.35:1)*dt;
  b.attackTimer=Math.max(0,b.attackTimer-dt*(b.meT>0?1-MY_NU_CB.cham:1));if(b.attackTimer<=0&&xa<780){b.attackCount++;vqBao(vqChon(xa))}
 }else if(b.st==="bao"){
  b.t+=dt;b.telegraph=Math.max(.001,b.dai-b.t);if(b.t<b.dai)return;b.telegraph=0;b.t=0;b.st="ra";b.x0=b.x;playSfx("boss");
  if(b.k===1)b.dai=VQB.but.giay;else if(b.k===5)b.dai=VQB.hon.giay;
  else if(b.k===2){b.dai=VQB.vac.giay;shakePower=Math.max(shakePower,11);b.cot.forEach(function(c){vq.cot.push({x:c.x,y:c.y,t:0});spawnParticles(c.x,c.y-20,"#9be7ff",12,200)})}
  else if(b.k===3){b.dai=.6;shakePower=Math.max(shakePower,8);[-1,1].forEach(function(h){vq.gio.push({x:bc+h*50,x0:bc,dir:h})})}
  else{b.dai=.5;if(vq.ten){vq.ten=null;if(!hkBia&&!(player.inv>.5)){mrMatMau(VQB.danh.phan,"#ffd25a");combatMessage("TÊN BỊ ĐỌC MẤT")}}}
 }else{
  b.t+=dt;
  if(b.k===1){C=VQB.but;mrTrungHai(function(){var d=(hcPc()-bc)*b.face;return d>-30&&d<C.tam&&hcChan()>420-84&&bossHit(bossDmg(C.dmg),b.face,true)})}
  else if(b.k===5){C=VQB.hon;b.x=b.x0+b.face*C.dai*Math.min(1,b.t/C.giay);mrTrungHai(function(){return Math.abs(hcPc()-b.x-46)<70&&hcChan()>420-76&&bossHit(bossDmg(C.dmg),b.face,true)})}
  else if(b.k===2){C=VQB.vac;if(b.t<.4)mrTrungHai(function(){return b.cot.some(function(c){return Math.abs(hcPc()-c.x)<C.r&&hcChan()>c.y-C.cao+40&&hcChan()<c.y+20})&&bossHit(bossDmg(C.dmg),Math.sign(hcPc()-bc)||1,false)})}
  if(b.t>=b.dai)mrNghi(b.k===1?1:b.k===4?.9:1.35);
 }
 b.x=Math.max(150,Math.min(map().width-230,b.x));
}
function vqHonDon(){ // dưới 20% máu, một lần: ba mặt nạ cuối rơi, ba cái bóng, chỉ bóng thật không có lửa xanh dưới chân
 var b=boss,R=map().width,g=Math.max(420,Math.min(R-420,b.x+46)),cho=[-270,0,270].sort(function(){return Math.random()-.5});
 b.lo=true;b.st="toi";b.t=0;b.telegraph=0;b.toiHp=0;vq.matNa=0;vq.ten=null;vq.gio=[];b.x=g+cho[0]-46;playSfx("roiQuy");shakePower=Math.max(shakePower,14);
 showBossNotice("MẶT NẠ CUỐI CÙNG RƠI XUỐNG · TÌM KẺ KHÔNG CÓ LỬA DƯỚI CHÂN!");truyenNoi("vq_hd","Nhìn đi. Kẻ nào là ta?");
 [1,2].forEach(function(i){var m=makeSpeciesMob("vq_bong",g+cho[i]-30);m.home=m.x;m.spawnT=.5;m.hp=m.max=10;m.attackTimer=1.5+i*.5;mobs.push(m)});
}
function vqToiBuoc(dt){
 var b=boss,dx=hcPc()-b.x-46;b.t+=dt;b.face=Math.sign(dx)||b.face;if(Math.abs(dx)>110)b.x+=Math.sign(dx)*58*dt;if(b.t<VQB.toi.cho){b.toiHp=b.hp;return}
 if(b.hp<b.toiHp){vqXoaBong();mrChoang(VQB.toi.choang,"NHẬN RA NGƯƠI RỒI");spawnParticles(b.x+46,360,"#9be7ff",30,200);return}
 if(b.t>=VQB.toi.giay){vqXoaBong();mrNghi(.6);showBossNotice("HỖN ĐỘN: “KHÔNG AI NHẬN RA TA CẢ.”")}
}
function vqXoaBong(){mobs.forEach(function(m){if(m.species==="vq_bong"&&m.hp>0){m.hp=0;m.killCredited=true;m.deadAt=0}})}
function vqNoGia(m){if(!vq)return;var x=m.x+m.w/2;vq.no.push({x:x,y:420,t:0,o:7,img:1,r:90,dai:.55});playSfx("no");shakePower=Math.max(shakePower,6);floatDamage(x,m.y-20,"BÓNG GIẢ","#9be7ff");if(Math.abs(hcPc()-x)<130&&!(player.inv>.4))mrMatMau(VQ.noGia)}
function vqBossPhu(dt){
 if(vq.toi>0||boss&&boss.st==="toi")vq.toi=Math.max(0,Math.min(1,vq.toi+(boss&&!boss.dead&&boss.st==="toi"?dt*3:-dt*3)));
 vq.cot=vq.cot.filter(function(c){return (c.t+=dt)<VQB.vac.giay});
 if(!bossConSong()||boss.kind!=="vq"){vq.gio=[];vq.ten=null;vq.matNa=10;vqXoaBong();mobs.forEach(function(m){if(m.vqGoiRa&&m.hp>0){m.hp=0;m.killCredited=true;m.deadAt=0}});return}
 var b=boss,n=b.lo?0:Math.max(b.hp<=b.max*.2?0:1,Math.ceil(b.hp/b.max*10));
 while(vq.matNa>n){vq.matNa--;playSfx("block");spawnParticles(b.x+46,b.y+10,"#e8e4da",10,160);if(vq.matNa>=3&&vq.matNa<=9&&!b.lo){var d=(vq.matNa%2?1:-1)*(90+Math.random()*80),x=Math.max(90,Math.min(map().width-90,b.x+46+d));vq.hon.push({x:x,y:420,t:VQ.song,ra:0,mat:true})}}
 if(vq.ten&&!player.dead&&vq.ten.some(function(t){return Math.abs(t.x-hcPc())<VQB.danh.r&&hcChan()>330})){vq.ten=null;playSfx("moKhoa");combatMessage("GIỮ ĐƯỢC TÊN!");spawnParticles(hcPc(),player.y+20,"#ffe08a",20,150);if(b.st==="bao"&&b.k===4)mrNghi(1.1)}
 if(b.gd2&&!b.lo&&b.st!=="toi"&&(vq.goiCho-=dt)<=0){vq.goiCho=VQB.goi;showBossNotice("QUỶ VƯƠNG ĐỔI MẶT · OÁN HỒN TRỒI LÊN");playSfx("roiQuy");[-190,0,190].forEach(function(h){if(mobs.filter(function(m){return m.vqGoiRa&&m.hp>0}).length>=6)return;var m=makeSpeciesMob("vq_oan_hon",Math.max(120,Math.min(map().width-160,b.x+46+h)));m.hp=m.max=Math.round(m.max*.6);m.home=m.x;m.range=9999;m.spawnT=.5;m.vqGoiRa=m.vqLai=true;mobs.push(m)})}
 var Q=VQB.nai;vq.gio=vq.gio.filter(function(g){g.x+=g.dir*Q.v*dt;function trung(){return Math.abs(hcPc()-g.x)<34&&hcChan()>420-Q.cao&&bossHit(bossDmg(Q.dmg),g.dir,false)}
  if(!g.trung&&trung())g.trung=true;if(!g.kia)hkKia(function(){if(trung())g.kia=true});return Math.abs(g.x-g.x0)<Q.tam});
}
BOSS_RIENG.vq={buoc:vqBossBuoc,ve:vqVeBoss,chet:vqVeBossChet,ha:function(){if(vq){vq.gio=[];vq.ten=null}vqXoaBong()}};

// ----- AUTO: gom hồn cùng tầng, né chiêu của Quỷ Vương -----
function vqHonGan(tam){var pc=hcPc(),f=hcChan(),best=null,bd=tam;if(vq.cam>.6)return null;vq.hon.forEach(function(h){var d=Math.abs(h.x-pc);if(!h.xong&&h.ra>.2&&Math.abs(h.y-f)<26&&d<bd&&h.t>d/230+.1){bd=d;best=h}});return best}
var _xtnVq=xbTranh;xbTranh=function(d){return vq?vqTranh(d):_xtnVq(d)};
var _abVq=autoBuoc;autoBuoc=function(dt){
 if(vq&&autoCombat&&!player.dead&&!dialogOpen&&!player.climbing&&player.ground&&player.hitStun<=0&&!player.skillCast&&player.atk<=0&&!(bossConSong()&&Math.abs(boss.x-player.x)<520)){
  var h=vqHonGan(540);if(h){var gan=mobs.some(function(m){return m.hp>0&&!m.fly&&Math.abs(m.x+m.w/2-hcPc())<105&&feetGap(m)<30});
   if(!gan||h.t<2.6+Math.abs(h.x-hcPc())/230){autoV=0;return h.x>hcPc()?1:-1}}}
 return _abVq(dt)};
function vqTranh(d){
 if(player.dead||player.climbing||player.hitStun>0||player.skillCast)return d;
 var b=bossConSong()&&boss.kind==="vq"?boss:null;if(!b)return d;
 var pc=hcPc(),dx=pc-b.x-46,R=map().width,l,h;
 if(vq.ten){var t=vq.ten.slice().sort(function(p,q){return Math.abs(p.x-pc)-Math.abs(q.x-pc)})[0];return t.x>pc?1:-1}
 if(b.st==="bao"&&(b.k===1||b.k===5)&&b.telegraph<.12&&dx*b.face>-40&&Math.abs(dx)<(b.k===1?250:330)&&player.dodgeCooldown<=0){hcNe(-b.face);return -b.face}
 if(b.st==="bao"&&b.k===2&&b.cot){var c=b.cot.filter(function(c){return Math.abs(pc-c.x)<VQB.vac.r+18})[0];if(c&&Math.abs(c.y-hcChan())<40){l=pc-c.x>=0?1:-1;if(c.x<130)l=1;if(c.x>R-130)l=-1;return l}}
 if(player.ground&&hcChan()>415&&vq.gio.some(function(g){l=(pc-g.x)*g.dir;return l>0&&l<150})){jump();return d}
 if(b.st==="bao"&&b.k===3&&b.telegraph<.12&&Math.abs(dx)<150&&player.ground){jump();return d}
 if(b.st!=="bao"||b.k===3){h=vqHonGan(280);if(h)return h.x>pc?1:-1}
 return d;
}

// ----- HÌNH -----
function vqVeSau(base){
 mrVat(VQ_VAT,"quan",248,base+4,118);
 [[1010,74,0],[1120,86,1],[1235,74,0]].forEach(function(q){mrVat(VQ_VAT,"ngai",q[0],base+3,q[1],q[2])});
 [[560,58,0],[1440,64,1],[2080,56,0]].forEach(function(q){mrVat(VQ_VAT,"bia",q[0],base+4,q[1],q[2])});
 [[400,104],[820,96],[1640,108],[2230,98]].forEach(function(q,n){mrVat(VQ_VAT,"den",q[0],base+3,q[1],n%2);if(hcThay(q[0]-60,q[0]+60))klQuang(q[0],base-q[1]*.66,50,44,"120,215,255",.24+.07*Math.sin(performance.now()/700+n))});
 mrVat(VQ_VAT,"cau",700,base-258,46);mrVat(VQ_VAT,"cau",1480,base-258,44,1);
 var s=questState.vq_dom_do,q=questById.vq_dom_do,t=performance.now();if(s&&s.s==="active")q.goals.forEach(function(g,i){if(s.c[i])return;var x=(g.x[0]+g.x[1])/2,y=base+g.feet-420;klQuang(x,y-26,46,46,"255,80,40",.5);mrFx(VQ_FXH,8+Math.floor(t/160)%2,x,y-30+Math.sin(t/400)*3,34,0,1)});
}
function vqVeHon(h,base){
 var t=performance.now(),x=h.x,y=base+h.y-420-26+Math.sin(t/330+h.x)*3,gap=h.t<2;if(!hcThay(x-40,x+40))return;
 if(h.mat){klQuang(x,y,38,38,"255,220,130",.5);mrFx(VQ_FXV,8+Math.floor(h.x)%3,x,y-4,24,Math.sin(t/300)*.15,1)}
 else{klQuang(x,y,30,32,gap?"255,150,140":"140,220,255",.34);mrFx(VQ_FXH,gap?4:Math.floor(t/170+h.x)%4,x,y-2,26+(gap?Math.sin(t/60)*1.6:0),0,Math.min(1,h.ra*4))}
 ctx.save();ctx.strokeStyle=gap?"#ff8a7a":"#9be7ff";ctx.lineWidth=2.4;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x,y+2,19,-1.571,-1.571+6.283*Math.max(0,h.t/VQ.song));ctx.stroke();ctx.restore();
}
function vqVeTruoc(base){
 var t=performance.now()/1000;
 vq.hon.forEach(function(h){vqVeHon(h,base)});
 vq.bay.forEach(function(b){var p=b.t;mrFx(VQ_FXH,p<.5?6:7,b.x,base+b.y-420-34-p*120,30+p*10,0,1-p)});
 vq.no.forEach(function(n){var p=n.t/n.dai;mrFx(n.img?VQ_FXV:VQ_FXH,n.o,n.x,base+n.y-420-n.r*.5,n.r*(.7+.4*p),0,(1-p)*1.6)});
 vq.cot.forEach(function(c){var p=c.t/VQB.vac.giay,a=Math.min(1,(1-p)*2.4);klQuang(c.x,base+c.y-420-60,80,110,"120,215,255",.5*a);for(var i=0;i<3;i++)mrFx(VQ_FXV,2+(Math.floor(t*14)+i)%2,c.x,base+c.y-420-44-i*52*Math.min(1,p*5),60-i*9,0,a)});
 vq.gio.forEach(function(g){var p=Math.abs(g.x-g.x0)/VQB.nai.tam,a=Math.min(1,(1-p)*4);klQuang(g.x,base-18,70,30,"120,215,255",.3*a);mrFx(VQ_FXV,4+Math.floor(t*9)%2,g.x-g.dir*14,base-40,58,0,a,g.dir>0)});
 if(vq.ten)vq.ten.forEach(function(q){var y=base-44+Math.sin(t*5+q.x)*5;klQuang(q.x,y,48,48,"255,215,110",.6);mrFx(VQ_FXV,6,q.x,y,36,Math.sin(t*3)*.1,1);ddTren(function(){xbChu("TÊN CỦA BẠN",q.x,y-42,"#ffe08a")})});
 if(vq.tieng>0){var k=1-vq.tieng/.9;ctx.save();ctx.globalAlpha=1-k;ctx.strokeStyle="#ffe08a";ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.ellipse(hcPc(),base+hcChan()-420-30,40+k*300,24+k*130,0,0,6.284);ctx.stroke();ctx.restore()}
 if(vq.cam>0)mrChuDau(base,"KHÔNG GỌI ĐƯỢC TÊN · "+vq.cam.toFixed(1)+"s",26,"#ff9a8a");else if(vq.hienChuoi>0&&vq.chuoi>1)mrChuDau(base,"GỌI TÊN "+vq.chuoi+"/"+VQ.chuoi,26,"#9be7ff");
}
var _dpVq=drawPortals;drawPortals=function(base){if(vqO()&&!dtO())vqVeSau(base);_dpVq(base)};
var _dsVq=drawMobShots;drawMobShots=function(base){
 if(!vq){_dsVq(base);return}var tat=mobShots,h=tat.filter(function(p){return p.kind==="vqLua"});mobShots=tat.filter(function(p){return p.kind!=="vqLua"});try{_dsVq(base)}finally{mobShots=tat}
 h.forEach(function(p){var y=base+p.y-420;klQuang(p.x,y,26,26,"255,90,50",.55);mrFx(VQ_FXH,8+Math.floor(p.age*9)%2,p.x,y-3,17,0,1,p.vx<0)});vqVeTruoc(base)};
var _dmVq=drawMob;drawMob=function(m,x,y){
 if(m.species==="vq_bong"){var cx=x+m.w/2,fy=y+m.h;ctx.save();if(m.hp<=0)ctx.globalAlpha=Math.max(0,1-(m.deadAt||0)*2);else for(var i=-1;i<2;i++)mrFx(VQ_FXH,Math.floor(performance.now()/130+i)%4+0,cx+i*26,fy-10,17,0,.95);
  ctx.translate(cx,fy+2);ctx.scale(m.face<0?-1:1,1);var e=m.attackState,a=e?"attack":"run",k=e==="windup"?1:e==="strike"?3:e?5:Math.floor(performance.now()/130)%6;blit(VQ_HD.img,VQ_HD.m[a][k],VQ_HD.k);ctx.restore();return}
 _dmVq(m,x,y);
 if(m.hp>0&&m.vqLai&&!m.vqGoiRa)ddTren(function(){xbChu("SỐNG LẠI",x+m.w/2,y+m.h-(MOB_X[m.species]||{bar:80}).bar-22,"#ff9a8a")});
 if(m.hp>0&&m.vqDoc>0){var p=1-m.vqDoc/VQ.doc,mx=x+m.w/2,my=y+m.h;klQuang(mx,my-60,70,70,"120,215,255",.3+.4*p);ddTren(function(){xbChu("ĐỌC SỔ · ĐÁNH CHÍ MẠNG ĐỂ NGẮT",mx,my-130,"#9be7ff")})}
};
function vqKhung(){
 var b=boss,now=performance.now(),p=b.dai?Math.min(.999,b.t/b.dai):0;if(b._qx!==undefined&&Math.abs(b.x-b._qx)>.05)b._qm=now;b._qx=b.x;
 if(b.st==="choang")return ["hit",1];
 if(b.lo){if(b.st==="bao")return ["attack",Math.floor(p*3)];if(b.st==="ra")return ["attack",3+Math.floor(p*2)]}
 else if(b.st==="bao"||b.st==="ra"){var r=b.st==="ra";return b.k===1?["but",r?2+Math.floor(p*3):Math.floor(p*2)]:b.k===2?["vac",r?4+Math.floor(p*2):Math.floor(p*4)]:b.k===3?["nai_ha",r?4+Math.floor(p*2):Math.floor(p*4)]:["diem_danh",r?5:Math.floor(now/260)%5]}
 if(b.hitFlash>.1)return ["hit",0];if(now-(b._qm||-999)<120)return ["run",Math.floor(now/130)%6];return ["idle",Math.floor(now/260)%4];
}
function vqVeThan(S,a,i){if(!qdCo(S.img))return;ctx.save();if((boss.face||1)<0)ctx.scale(-1,1);blit(S.img,S.m[a][i],S.k);ctx.restore()}
function vqVeBoss(base){
 if(!vq)return;var b=boss,bc=b.x+46+ddLui(b),t=performance.now()/1000,p=b.st==="bao"?Math.min(1,b.t/b.dai):0,d=b.face||1,S=b.lo?VQ_HD:VQ_VUONG,i;
 if(p&&b.k===1)mrVung(base,bc+d*(VQB.but.tam/2-15),VQB.but.tam/2+15,84,"PHÁN BÚT · ĐỠ / NÉ",p);
 if(p&&b.k===5)mrVung(base,bc+d*(VQB.hon.dai/2+20),VQB.hon.dai/2+50,76,"HÚC · ĐỠ / NÉ",p);
 if(p&&b.k===2)b.cot.forEach(function(c,n){mrVung(base,c.x,VQB.vac.r,VQB.vac.cao,n?"":"VẠC DẦU · RỜI VÙNG ĐỎ",p,420-c.y)});
 if(p&&b.k===3)mrVung(base,bc,VQB.nai.tam*.9,34,"CẦU NẠI HÀ · NHẢY!",p);
 if(p&&b.k===4)ddTren(function(){xbChu("ĐIỂM DANH · "+(b.dai-b.t).toFixed(1)+" GIÂY",Math.max(camera+90,Math.min(camera+W-90,bc)),base-196,"#ffe08a")});
 ctx.save();ctx.globalAlpha=.4;ctx.fillStyle="#05070c";ctx.beginPath();ctx.ellipse(bc,base-1,b.lo?70:46,8,0,0,6.284);ctx.fill();ctx.restore();
 ctx.save();klQuang(bc,base-76,110,110,b.gd2?"150,110,255":"110,200,255",.15+.05*Math.sin(t*3));if(b.troi>0){ctx.beginPath();ctx.rect(bc-240,base-420,480,422);ctx.clip();ctx.translate(0,b.troi/BIA_LUAT.troi*180)}
 for(i=0;i<vq.matNa;i++){var g=t*.5+i/vq.matNa*6.284,m=.72+.28*Math.sin(g);mrFx(VQ_FXV,8+i%3,bc+Math.cos(g)*74,base-104+Math.sin(g)*30,15+5*m,0,.55+.4*m)}
 ctx.translate(bc,base+3);ddThan(b,function(){vqVeThan.apply(null,[S].concat(vqKhung()))});ctx.restore();
 if(b.st==="ra"&&b.k===1){var q=b.t/b.dai;mrFx(VQ_FXV,q<.5?0:1,bc+d*(70+q*70),base-50,92,0,1.5-q,d<0)}
 if(b.st==="choang")mrSaoChoang(bc,base-(b.lo?140:166));
 if(b.armorBreakTimer>0)ddTren(function(){xbChu((b.st==="choang"?"CHOÁNG":"PHÁ GIÁP")+" · "+b.armorBreakTimer.toFixed(1)+"s",bc,base-182,"#ffe17a")});
}
function vqVeBossChet(base,t){
 var a=Math.min(1,(2200-t)/500),x=boss.x+46;ctx.save();ctx.globalAlpha=a;xbChu("Ngươi… vừa nhìn ta à?",x,base-150-t/50);ctx.translate(x,base+3);vqVeThan(VQ_HD,"death",Math.min(4,Math.floor(t/220)));ctx.restore();
 for(var i=0;i<10;i++){var k=t/2200,g=i*.63;mrFx(VQ_FXV,8+i%3,x+Math.cos(g)*(40+k*170),base-60-Math.sin(g*2)*30-k*90,15,k*4+i,(1-k)*.9)}
}
// Lúc Hỗn Độn lộ mặt: tối màn hình, chỉ sáng quanh người chơi. Vẽ trước lớp chữ
var _kvVq=veKnTruoc;veKnTruoc=function(){
 if(vq&&vq.toi>0&&!player.dead){var x=hcPc(),y=hcChan()-30,r=ctx.createRadialGradient(x,y,120,x,y,430);r.addColorStop(0,"rgba(4,6,16,0)");r.addColorStop(.6,"rgba(4,6,16,"+.55*vq.toi+")");r.addColorStop(1,"rgba(4,6,16,"+.86*vq.toi+")");ctx.save();ctx.fillStyle=r;ctx.fillRect(camera-80,-1200,W+160,2400);ctx.restore()}
 _kvVq()};
var VQ_TRUYEN=["@@anh/VQ_TRUYEN/0.webp@@", "@@anh/VQ_TRUYEN/1.webp@@", "@@anh/VQ_TRUYEN/2.webp@@"];
