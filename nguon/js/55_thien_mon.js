// ===== THIÊN MÔN CẤM VỰC · map 14, mở sau Hồi 9. Ảnh TMON_ANH do thien_mon/cong_cu/cat_anh.py tạo =====
// chu: giây giữa hai điều cấm (chuNv: lúc đang làm 10.2) · bao, dai: giây báo trước, giây có hiệu lực · set: phần máu mất mỗi tia sét · toiDa: số tia tối đa một điều · hoi: hồi máu khi giữ trọn · quai: phần máu quái mất
var TMON_MAP=14,TMON={chu:45,chuNv:13,bao:3,dai:8,set:.15,toiDa:2,nghi:1.6,dung:1,dat:.5,hoi:.08,quai:.2,co:160,soi:150,soiHe:1.5,loanTam:180,loan:2,phuDai:6,chieu:1.5,chieuCho:16};
var TMON_CONG=2330; // tim cổng trời
var TMON_DIEU={nhay:{ten:"CẤM NHẢY",o:4,ta:"đừng rời mặt đất bằng cú nhảy"},dung:{ten:"CẤM ĐỨNG",o:5,ta:"đừng đứng yên quá một giây"},chieu:{ten:"CẤM CHIÊU",o:6,ta:"chỉ dùng đòn thường"},dat:{ten:"CẤM ĐẤT",o:7,ta:"leo lên bệ, đừng chạm mặt đất"}};
mrDung(TMON_MAP,{ten:"Thiên Môn Cấm Vực",ma:"TMON_",rong:2500,sky:["#4a5670","#a9a8b4","#efd9a4"],vung:"Cổng trời phía sau gương",luu:"thienMon",an:"thao_thiet",manh:"Mảnh Thao Thiết",
 be:[[280,280,-88],[800,280,-88],[1420,280,-88],[1960,280,-88],[500,320,-176],[1020,460,-176],[1700,310,-176],[760,280,-264],[1420,280,-264]],
 thang:[[325,-88,0],[530,-176,-88],[790,-264,-176],[905,-88,0],[1050,-176,-88],[1450,-264,-176],[1600,-88,0],[1985,-176,-88],[2190,-88,0]],
 kho:[{ten:"Thường",cap:66,den:70,hp:16.5,dmg:10.9,dmgBoss:7.1,xp:3.65,gold:3.7,ilvl:[66,72],xpRange:[70,.6],bossHp:950000,bossDa:3},
  {ten:"Khó",cap:70,den:70,hp:21,dmg:11.7,dmgBoss:7.6,xp:4.35,gold:4.6,ilvl:[68,72],xpRange:[70,.6],bossHp:1250000,bossDa:5},
  {ten:"Ác Mộng",cap:70,den:70,hp:27,dmg:12.6,dmgBoss:8.1,xp:5.1,gold:6,ilvl:[70,72],xpRange:[70,.6],bossHp:1700000,bossDa:7}],
 quai:{cap:30,every:.95,gap:30,away:240,x:[330,2280],attackers:3,mix:{tmon_thien_binh:13,tmon_ho_ve:4,tmon_loi_co:5,tmon_thien_nhan:4,tmon_ngoc_su:4}},
 cao:[[5,"tmon_loi_co",1],[6,"tmon_loi_co",2],[7,"tmon_loi_co",1],[9,"tmon_loi_co",1],[1,"tmon_thien_binh",2],[2,"tmon_thien_binh",3],[3,"tmon_thien_binh",3],[4,"tmon_ngoc_su",1],[1,"tmon_ngoc_su",1],[3,"tmon_ngoc_su",1]],
 suong:["235,225,200",.26],
 boss:{name:"VÔ THIÊN MA TÔN",ten:"Vô Thiên Ma Tôn",goi:"VÔ THIÊN",title:"THIÊN MÔN CẤM VỰC · TRÙM KHU VỰC",damage:92,speed:72,armor:0,notice:"VÔ THIÊN MA TÔN, KẺ BỊ XÓA TÊN, XUẤT HIỆN!",gd2:"GIAI ĐOẠN 2 · CỬA MỞ!",reward:1300,xp:5600,stones:9,kind:"tmon",bo:"chutuoc",x:1950,tam:650},
 bia:{x:1830,mau:"#ffe08a",toi:"#4a4232"}});
PORTALS[TMON_MAP]=[{x:60,to:VQ_MAP,r:62}];PORTALS[VQ_MAP].push({x:2358,to:TMON_MAP,r:44});ARRIVE[VQ_MAP+">"+TMON_MAP]=130;ARRIVE[TMON_MAP+">"+VQ_MAP]=2280;
Object.assign(MOB_X,{
 tmon_thien_binh:{name:"Kim Giáp Thiên Binh",map:TMON_MAP,kind:"dash",w:40,h:52,hp:640,dmg:74,speed:88,range:320,xp:155,gold:24,windup:.55,strike:.28,recover:.5,cd:1.7,stop:104,hold:0,dash:120,hit:58,k:1,bar:96,chu:"ĐÂM THẲNG · ĐỠ / NÉ"},
 tmon_ho_ve:{name:"Thiên Môn Hộ Vệ",map:TMON_MAP,kind:"melee",w:54,h:64,hp:1500,dmg:92,speed:40,range:240,xp:205,gold:32,windup:.85,strike:.26,recover:.9,cd:2.1,stop:84,hold:0,hit:112,k:1,bar:126,chu:"NỆN CÁN CỜ · ĐỠ / NÉ"},
 tmon_loi_co:{name:"Lôi Cổ Quan",map:TMON_MAP,kind:"ranged",w:40,h:48,hp:620,dmg:58,speed:42,range:400,xp:165,gold:26,windup:1.1,strike:.25,recover:.7,cd:3,keep:[90,340],shot:{kind:"tmonTrong",v:300,life:1,y:40},k:1,bar:82,chu:"BA HỒI TRỐNG"},
 tmon_thien_nhan:{name:"Thiên Nhãn",map:TMON_MAP,kind:"ranged",w:40,h:38,hp:440,dmg:60,speed:78,range:360,xp:155,gold:25,windup:.9,strike:.25,recover:.5,cd:2.4,keep:[130,240],shot:{kind:"tmonTia",v:380,life:1.3,y:22},fly:true,alt:[74,104],k:1,bar:76},
 tmon_ngoc_su:{name:"Ngọc Sư",map:TMON_MAP,kind:"dash",w:54,h:44,hp:900,dmg:84,speed:92,range:360,xp:185,gold:29,windup:.6,strike:.34,recover:.7,cd:2.3,stop:150,hold:0,dash:180,hit:50,k:1,bar:86,chu:"VỒ · ĐỠ / NÉ"},
 tmon_tien_tuong:{name:"Cấm Vực Tiên Tướng",map:TMON_MAP,kind:"melee",w:50,h:66,hp:3000,dmg:102,speed:56,range:340,xp:510,gold:50,windup:.65,strike:.24,recover:.7,cd:1.4,stop:84,hold:0,hit:118,k:1,bar:128}
});
mrNap("tmon_",TMON_ANH,["thien_binh","ho_ve","loi_co","thien_nhan","ngoc_su","tien_tuong"]);
var TMON_VT=TMON_ANH.nv.vo_thien,TMON_FXC=newImg(TMON_ANH.fx_chieu.src),TMON_FXV=newImg(TMON_ANH.fx_vo_thien.src),TMON_CUA=newImg(TMON_ANH.cong.src),TMON_VAT={};
TMON_VT.img=newImg(TMON_VT.src);Object.keys(TMON_ANH.vat).forEach(function(k){TMON_VAT[k]=newImg(TMON_ANH.vat[k])});
AN.ds[2].anh=TMON_ANH.icon.thao_thiet_manh;

// ----- Trạng thái. luat: điều cấm chung · phu: điều cấm thêm của Tiên Tướng hoặc boss. L={ma,bao,t,dai,pham,cham,quai} -----
var tmn=null,tmonXa=NV===4||NV===7||HLG;
function tmonO(){return currentMap===TMON_MAP&&!pb&&!bmHt}
function tmonMoi(){return {cho:18,luat:null,phu:null,cuoi:"",yen:0,neo:0,dat:0,set:[],vong:[],the:[],chay:null,cua:null,cuaCho:25,net:null,netCho:3,nghen:0,no:[]}}
MAP_RIENG[TMON_MAP]={terr:mrTerr(TMON_ANH.dat),doiHinh:function(){mrTinhAnh("tmon_tien_tuong",8,50)},nghi:function(m){return m.tmChieu>0||!!m.tmNhay||m.tmLoan>0}};

// ----- Luật Điều Cấm -----
function tmonRa(ma,bao,dai,ai){return {ma:ma,bao:bao,bao0:bao,t:dai,dai:dai,pham:0,cham:0,quai:[],ai:ai||"",luc:0}}
function tmonChon(tranh){var ds=Object.keys(TMON_DIEU).filter(function(k){return tranh.indexOf(k)<0});return ds[Math.floor(Math.random()*ds.length)]}
function tmonCam(ma,sap){ // điều cấm ma đang có hiệu lực (sap: hoặc sẽ có hiệu lực trong chừng ấy giây)
 return tmn?[tmn.luat,tmn.phu].filter(function(L){return L&&L.ma===ma&&(L.bao<=0||L.bao<=(sap||0))})[0]||null:null}
function tmonSet(x,y,to){tmn.set.push({x:x,y:y,t:0,to:to||1})}
function tmonPham(ma){ // người chơi phạm luật
 var L=tmonCam(ma);if(!L||L.pham>=TMON.toiDa||L.cham>0||player.dead||gmImmortal)return;
 var soi=mobs.some(function(m){return m.species==="tmon_thien_nhan"&&m.hp>0&&Math.abs(m.x+m.w/2-hcPc())<TMON.soi});
 L.pham++;L.cham=TMON.nghi;tmonSet(hcPc(),hcChan(),1.2);playSfx("no");shakePower=Math.max(shakePower,10);combatMessage("PHẠM "+TMON_DIEU[ma].ten+(soi?" · THIÊN NHÃN SOI THẤY":""));mrMatMau(TMON.set*(soi?TMON.soiHe:1),"#ffe08a");
}
function tmonCoChe(m){return m.elite||mobs.some(function(q){return q.species==="tmon_ho_ve"&&q.hp>0&&Math.abs(q.x-m.x)<TMON.co&&Math.abs(q.y+q.h-m.y-m.h)<30})}
function tmonQuaiPham(L){
 mobs.forEach(function(m){if(!(m.hp>0)||m.spawnT>0||L.quai.indexOf(m)>=0)return;var d=MOB_X[m.species],p=L.ma==="dat"?!m.fly&&!m.plat&&L.luc>.6+(m.home*7%30)/10:L.ma==="nhay"?!!m.tmNhay:L.ma==="chieu"?d&&d.kind==="ranged"&&m.attackState==="strike":d&&d.kind!=="ranged"&&m.attackState==="windup"&&m.attackElapsed>.3;
  if(!p)return;L.quai.push(m);if(tmonCoChe(m)){if(!m.elite)floatDamage(m.x+m.w/2,m.y-24,"CỜ CHE","#ffe08a");return}
  if(hcThay(m.x,m.x+m.w))tmonSet(m.x+m.w/2,m.y+m.h,.7);mrDanhQuai(m,m.max*TMON.quai,"sét trời")});
}
function tmonLuat(L,dt){ // trả false khi hết
 if(L.bao>0){L.bao-=dt;if(L.bao<=0){playSfx("khoa");tmn.yen=0;tmn.neo=player.x;tmn.dat=0;if(!autoCombat)combatMessage(TMON_DIEU[L.ma].ten+"!")}return true}
 L.t-=dt;L.luc+=dt;if(L.cham>0)L.cham-=dt;
 if(!player.dead){
  if(L.ma==="dung"){if(Math.abs(player.x-tmn.neo)>12||player.climbing||player.hitStun>0||player.skillCast||dialogOpen){tmn.neo=player.x;tmn.yen=0}else if((tmn.yen+=dt)>TMON.dung){tmn.yen=0;tmonPham("dung")}}
  if(L.ma==="dat"){if(player.ground&&hcChan()>415){if((tmn.dat+=dt)>TMON.dat)tmonPham("dat")}else tmn.dat=0}
 }else L.pham=9;
 tmonQuaiPham(L);if(L.t>0)return true;
 if(!L.ai&&!L.pham&&!player.dead){healPlayer(player.maxHp*TMON.hoi,true);updateHpUI();combatMessage("GIỮ TRỌN ĐIỀU LUẬT");playSfx("uong");var q=questById.tmon_luat;if(q&&questStatus(q.id)==="active")questAdvance(q,0,1)}
 return false;
}
function tmonLuatTick(dt){
 var song=bossConSong();if(questStatus("tmon_luat")==="active")tmn.cho=Math.min(tmn.cho,TMON.chuNv);
 if(song){if(tmn.luat)tmn.luat=null;tmn.cho=Math.max(tmn.cho,12)}
 else if(!tmn.luat&&(tmn.cho-=dt)<=0&&!player.dead){var k=tmonChon([tmn.cuoi]);tmn.cuoi=k;tmn.cho=TMON.chu;tmn.luat=tmonRa(k,TMON.bao,TMON.dai);playSfx("bossRa");showBossNotice("ĐIỀU LUẬT: "+TMON_DIEU[k].ten+" · "+TMON_DIEU[k].ta)}
 if(tmn.luat&&!tmonLuat(tmn.luat,dt))tmn.luat=null;if(tmn.phu&&!tmonLuat(tmn.phu,dt))tmn.phu=null;
}
var _juTm=jump;jump=function(){var co=tmn&&tmonCam("nhay");if(co&&autoCombat)return;var d=player.ground;_juTm();if(co&&d&&!player.ground&&player.vy<-200)tmonPham("nhay")};
var _csTm=castSkill;castSkill=function(i){var co=tmn&&tmonCam("chieu",autoCombat?.15:0);if(co&&autoCombat)return false;var r=_csTm(i);if(r&&co)tmonPham("chieu");return r};

// ----- Nhịp map -----
var _xtTm=xbTick;xbTick=function(dt){_xtTm(dt);tmonTick(dt)};
function tmonTick(dt){
 if(!tmonO()){tmn=null;return}if(!tmn)tmn=tmonMoi();if(dialogOpen)return;
 tmn.set=tmn.set.filter(function(s){return (s.t+=dt)<.55});tmn.no=tmn.no.filter(function(n){return (n.t+=dt)<n.dai});
 mobs.forEach(function(m){if(!(m.hp>0))return;if(m.hitFlash>0)m.mrD=gioChoi;if(m.tmLoan>0)m.tmLoan-=dt;
  if(m.species==="tmon_ngoc_su")tmonSu(m,dt);if(m.species==="tmon_tien_tuong")tmonTuong(m,dt)});
 tmonLuatTick(dt);
 tmn.vong=tmn.vong.filter(function(v){v.t-=dt;if(v.t>0)return true;tmonSet(v.x,v.y,.8);shakePower=Math.max(shakePower,3);
  function trung(){return Math.abs(hcPc()-v.x)<32&&Math.abs(hcChan()-v.y)<60&&(v.boss?bossConSong()&&bossHit(bossDmg(v.dmg),Math.sign(hcPc()-v.x)||1,false):speciesHit(null,v.dmg,Math.sign(hcPc()-v.x)||1,{shot:true}))}
  trung();if(!hkBia)hkThay(trung);return false});
 tmonBossPhu(dt);
}
function tmonSu(m,dt){ // Ngọc Sư nhảy từ bệ này sang bệ khác, đáp xuống hất ngã
 var N=m.tmNhay;if(N){N.t+=dt;var p=Math.min(1,N.t/.62);m.x=N.x0+(N.x1-N.x0)*p;m.y=N.y0+(N.y1-N.y0)*p-Math.sin(p*Math.PI)*78;if(p<1)return;
  m.tmNhay=null;m.y=N.y1;m.plat=N.plat;m.home=m.x;m.attackTimer=.8;shakePower=Math.max(shakePower,5);playSfx("dap");tmn.no.push({x:m.x+m.w/2,y:m.y+m.h,t:0,dai:.4,o:10,r:54});
  if(Math.abs(hcPc()-m.x-m.w/2)<74&&Math.abs(hcChan()-m.y-m.h)<36&&speciesHit(m,MOB_X[m.species].dmg*trongNhan(m),Math.sign(hcPc()-m.x-m.w/2)||1,{})&&!player.blocking)player.hitStun=Math.max(player.hitStun,.5);return}
 m.nhayCd=(m.nhayCd===undefined?3:m.nhayCd)-dt;if(m.nhayCd>0||m.attackState||m.stunT>0||m.spawnT>0||m.bmCuop||player.dead)return;
 var at=playerPlatform();if(at===null||at===(m.plat||0)||Math.abs(hcPc()-m.x)>430){m.nhayCd=1;return}
 var f=map().platforms[at],x=Math.max(f.x+10,Math.min(f.x+f.w-m.w-10,hcPc()-m.w/2+(Math.random()-.5)*90));m.nhayCd=6;m.face=Math.sign(x-m.x)||1;m.tmNhay={t:0,x0:m.x,y0:m.y,x1:x,y1:420+f.y-m.h,plat:at||undefined};playSfx("jump");
}
function tmonTuong(m,dt){ // Tiên Tướng mở chiếu: thêm một điều cấm 6 giây
 if(m.tmChieu>0){if(m.stunT>0||m.hitFlash>.21){m.tmChieu=0;m.hcGam=0;floatDamage(m.x+m.w/2,m.y-46,"NGẮT ĐƯỢC!","#9de8ff");m.stunT=Math.max(m.stunT||0,1);return}
  m.hcGam=m.tmChieu-=dt;if(m.tmChieu<=0){m.hcGam=0;var k=tmonChon(["dat",tmn.luat?tmn.luat.ma:""]);tmn.phu=tmonRa(k,.8,TMON.phuDai,"ta");showBossNotice("TIÊN TƯỚNG HẠ CHIẾU: "+TMON_DIEU[k].ten)}return}
 m.chieuCd=(m.chieuCd===undefined?4:m.chieuCd)-dt;if(m.chieuCd>0||m.attackState||m.stunT>0||player.dead||tmn.phu||Math.abs(player.x-m.x)>420||feetGap(m)>40)return;
 m.tmChieu=m.hcGam=TMON.chieu;m.chieuCd=TMON.chieuCho;m.face=Math.sign(hcPc()-m.x-m.w/2)||1;playSfx("khoa");floatDamage(m.x+m.w/2,m.y-58,"MỞ CHIẾU!","#ffe08a");
}
var _fmTm=fireMobShot;fireMobShot=function(m,d){
 if(d.shot.kind!=="tmonTrong"){_fmTm(m,d);return}if(!tmn)return;playSfx("trieu");
 var x=hcPc(),y=floorUnder(x,hcChan());[0,-92,92].forEach(function(h,i){tmn.vong.push({x:x+h,y:y,t:.7+i*.16,dai:.7+i*.16,dmg:d.dmg*trongNhan(m)})})};
var _hkTm=handleMobKill;handleMobKill=function(m,s){
 var moi=!m.killCredited;_hkTm(m,s);if(!moi||!tmn)return;
 if(m.species==="tmon_thien_binh")mobs.forEach(function(q){if(q!==m&&q.species===m.species&&q.hp>0&&Math.abs(q.x-m.x)<TMON.loanTam&&Math.abs(q.y-m.y)<30&&!(q.tmLoan>0)){q.tmLoan=TMON.loan;q.attackState="";floatDamage(q.x+q.w/2,q.y-20,"RỐI HÀNG","#9de8ff")}});
 if(m.species==="tmon_tien_tuong")mrManhTA("thao_thiet","Mảnh Thao Thiết")};

// ----- BOSS VÔ THIÊN MA TÔN -----
// b.k: 1 Tước Danh · 2 Trúc Giản · 3 Sét Chạy · 4 Hạ Chiếu · 5 Cửa Mở. b.thao: đã bị cổng nuốt, chỉ còn mặt Thao Thiết
var TMB={tuoc:{bao:.9,tam:330,giay:.34,dmg:32},truc:{bao:.9,v:340,cach:.24,dmg:15,dai:1.7},chay:{bao:1.1,v:560,xa:520,dmg:33},ha:{bao:1,dai:6,choang:2.5},cua:{cho:25,bao:1.3,dai:3,keo:158,phan:.2},thao:{net:8,lai:10,nghen:6,phan:.25,he:1.5,sam:3.4,dmg:24}};
var TMB_TEN=["","TƯỚC DANH — ĐỠ HOẶC NÉ!","TRÚC GIẢN — THẺ THẤP THÌ NHẢY!","SÉT CHẠY — LƯỚT XUYÊN QUA!","HẠ CHIẾU!","CỬA MỞ — CHẠY KHỎI MIỆNG CỔNG!"];
function tmonBossBuoc(dt){ // chạy trong hkQuanhBoss nên player có thể đang là đồng hành
 var b=boss,bc=b.x+46,dx=hcPc()-bc,xa=Math.abs(dx),C;b.hitFlash=Math.max(0,b.hitFlash-dt);
 if(b.thao){tmonThaoBuoc(dt);return}
 if(b.st==="choang"){b.t+=dt;if(b.t>=b.dai)mrNghi(.9);return}
 if(!b.st){
  if(b.hp<=b.max*.2){tmonNuot();return}
  b.face=Math.sign(dx)||b.face;if(xa>150&&(b.hp<b.max||xa<currentBossDef().tam))b.x+=Math.sign(dx)*b.speed*(b.gd2?1.3:1)*dt;
  b.attackTimer=Math.max(0,b.attackTimer-dt*(b.meT>0?1-MY_NU_CB.cham:1));
  if(b.attackTimer<=0&&xa<800){b.attackCount++;var k;
   if(b.gd2&&tmn.cuaCho<=0){k=5;tmn.cuaCho=TMB.cua.cho}else{var ds=b.gd2?[3,1,2,4,1,3,2,1]:[1,2,1,3,1,4];k=ds[(b.attackCount-1)%ds.length];if(k===1&&xa>TMB.tuoc.tam)k=b.attackCount%2?2:3;if(k===4&&tmn.phu)k=2}
   mrBao(k,TMB[["","tuoc","truc","chay","ha","cua"][k]].bao*(k===5?1:mrNhanh()),TMB_TEN[k]);playSfx("bossRa");if(k===3){b.huong=dx>=0?1:-1;if(hcPc()<200)b.huong=1;if(hcPc()>map().width-200)b.huong=-1}}
 }else if(b.st==="bao"){
  b.t+=dt;b.telegraph=Math.max(.001,b.dai-b.t);if(b.t<b.dai)return;b.telegraph=0;b.t=0;b.st="ra";b.so=0;playSfx("boss");
  if(b.k===1)b.dai=TMB.tuoc.giay;
  else if(b.k===2)b.dai=TMB.truc.dai;
  else if(b.k===3){b.dai=.7;tmn.chay={x:Math.max(20,Math.min(map().width-20,hcPc()-b.huong*TMB.chay.xa*.5)),dir:b.huong,x0:0,t:0};tmn.chay.x0=tmn.chay.x;playSfx("no")}
  else if(b.k===4){b.dai=.5;var k4=tmonChon(["dat"]);tmn.phu=tmonRa(k4,.7,TMB.ha.dai,"boss");showBossNotice("HẠ CHIẾU: "+TMON_DIEU[k4].ten+" · ĐỠ CHUẨN ĐỂ PHẢN")}
  else{b.dai=TMB.cua.dai;tmn.cua={trung:false}}
 }else{
  b.t+=dt;
  if(b.k===1){C=TMB.tuoc;mrTrungHai(function(){var d=(hcPc()-bc)*b.face;return d>-30&&d<C.tam&&hcChan()>420-88&&bossHit(bossDmg(C.dmg),b.face,true)})}
  else if(b.k===2){C=TMB.truc;while(b.so<6&&b.t>=b.so*C.cach){var cao=[0,0,1,0,1,0][b.so];tmn.the.push({x:bc+b.face*40,y:cao?336:400,v:b.face*C.v,t:0});b.so++;playSfx("swing")}}
  else if(b.k===5){C=TMB.cua;if(!hkBia&&!player.dead&&!player.climbing&&player.dodgeTime<=0){var mieng=TMON_CONG-70-hcPc();if(mieng>0)player.x+=Math.min(mieng,C.keo*(hcChan()>415?1:.6)*dt)}
   if(!hkBia&&tmn.cua&&!tmn.cua.trung&&hcPc()>TMON_CONG-96&&hcChan()>300){tmn.cua.trung=true;mrMatMau(C.phan);combatMessage("BỊ CỔNG CẮN!");player.hitStun=.4;player.hitDir=-1;player.vx=-430;player.vy=-250;player.ground=false;player.inv=1;b.t=Math.max(b.t,b.dai-.2)}
   if(b.t>=b.dai)tmn.cua=null}
  if(b.st==="ra"&&b.t>=b.dai)mrNghi(b.k===4?.5:b.k===1?1:1.3);
 }
 b.x=Math.max(150,Math.min(map().width-330,b.x));
}
function tmonNuot(){ // dưới 20% máu, một lần: cổng nuốt Vô Thiên, mặt Thao Thiết hiện ra mang số máu còn lại
 var b=boss;b.thao=true;b.st="thao";b.t=0;b.telegraph=0;b.x0=b.x;b.face=-1;tmn.phu=tmn.cua=tmn.chay=null;tmn.the=[];tmn.net=null;tmn.netCho=3;tmn.nghen=0;tmn.sam=2;
 playSfx("roiQuy");playSfx("no");shakePower=Math.max(shakePower,20);showBossNotice("CỔNG TRỜI NUỐT VÔ THIÊN · THAO THIẾT HIỆN MẶT!");truyenNoi("tmon_vt","Đừng… Ta mới viết được ba nét…");if(!autoCombat)combatMessage("CHẠM BA NÉT CHỮ VÀNG");
}
function tmonThaoBuoc(dt){ // mặt cổng đứng yên một chỗ
 var b=boss;b.t+=dt;b.x=b.t<.9?b.x0+(TMON_CONG-76-b.x0)*Math.min(1,b.t/.9):TMON_CONG-76;if(hkBia||tmn.nghen>0||b.t<1.2)return;
 if((tmn.sam-=dt)<=0){tmn.sam=TMB.thao.sam;var x=hcPc(),y=floorUnder(x,hcChan());playSfx("trieu");[0,-100,100].forEach(function(h,i){tmn.vong.push({x:x+h,y:y,t:.85+i*.15,dai:.85+i*.15,dmg:TMB.thao.dmg,boss:true})})}
}
function tmonBossPhu(dt){
 var b=bossConSong()&&boss.kind==="tmon"?boss:null;
 if(!b){tmn.the=[];tmn.chay=tmn.cua=tmn.net=null;tmn.nghen=0;tmn.cuaCho=8;if(tmn.phu&&tmn.phu.ai==="boss")tmn.phu=null;return}
 if(b.gd2&&!b.thao)tmn.cuaCho-=dt;
 tmn.the=tmn.the.filter(function(q){q.x+=q.v*dt;q.t+=dt;function trung(){return Math.abs(q.x-hcPc())<24&&Math.abs(q.y-player.y-24)<30&&bossHit(bossDmg(TMB.truc.dmg),Math.sign(q.v),false)}
  if(trung()){tmn.no.push({x:q.x,y:q.y+30,t:0,dai:.3,o:3,r:30,v:1});return false}if(hkCoMat()&&hkTrung(q.x,q.y,24,36)&&hkThay(trung))return false;return q.t<2.4&&q.x>-30&&q.x<map().width+30});
 var c=tmn.chay;if(c){c.t+=dt;c.x+=c.dir*TMB.chay.v*dt;shakePower=Math.max(shakePower,4);function dinh(){return Math.abs(hcPc()-c.x)<28&&bossHit(bossDmg(TMB.chay.dmg),c.dir,false)}
  if(!c.trung&&dinh())c.trung=true;if(!c.kia)hkKia(function(){if(dinh())c.kia=true});if(Math.abs(c.x-c.x0)>TMB.chay.xa*1.7||c.x<-40||c.x>map().width+40)tmn.chay=null}
 if(!b.thao)return;
 if(tmn.nghen>0){tmn.nghen-=dt;if(tmn.nghen<=0)tmn.netCho=TMB.thao.lai*.6;return}
 if(!tmn.net){if((tmn.netCho-=dt)<=0){tmn.net={t:TMB.thao.net,ds:[150,290,430].sort(function(){return Math.random()-.5}).map(function(h,i){return {x:TMON_CONG-90-h,o:4+i,co:false}})};playSfx("moKhoa");showBossNotice("BA NÉT CHỮ RƠI RA · CHẠM ĐỦ TRONG "+TMB.thao.net+" GIÂY!")}return}
 var n=tmn.net,tam=tmonXa?64:36;n.t-=dt;if(!player.dead&&hcChan()>340)n.ds.forEach(function(q){if(!q.co&&Math.abs(q.x-hcPc())<tam){q.co=true;playSfx("loot");floatDamage(q.x,330,"MỘT NÉT","#ffe08a");spawnParticles(q.x,370,"#ffd25a",14,150)}});
 if(n.ds.every(function(q){return q.co})){tmn.net=null;tmn.nghen=TMB.thao.nghen;b.armorBreakTimer=Math.max(b.armorBreakTimer||0,TMB.thao.nghen);playSfx("no");shakePower=Math.max(shakePower,14);showBossNotice("THAO THIẾT MẮC NGHẸN "+TMB.thao.nghen+" GIÂY · +50% SÁT THƯƠNG!")}
 else if(n.t<=0){tmn.net=null;tmn.netCho=TMB.thao.lai;if(!(player.inv>.5)){mrMatMau(TMB.thao.phan);combatMessage("THAO THIẾT NUỐT BA NÉT CHỮ")}}
}
var _dbTm=damageBoss;damageBoss=function(n,q,t){_dbTm(tmn&&tmn.nghen>0&&boss&&boss.thao?n*TMB.thao.he/1.25:n,q,t)}; // 1,25 đã có từ phá giáp
var _bhTm=bossHit;bossHit=function(raw,dir,cc){
 var b=boss,hh=player.blocking&&guardAge<=.18&&player.face===-dir&&!(player.inv>0)&&!hkBia,r=_bhTm(raw,dir,cc);
 if(r&&hh&&tmn&&b.kind==="tmon"&&!b.thao&&tmn.phu&&tmn.phu.ai==="boss"&&tmn.phu.bao<=0){tmn.phu=null;tmonSet(b.x+46,420,1.5);mrChoang(TMB.ha.choang,"TỰ PHẠM ĐIỀU CẤM")}
 return r};
BOSS_RIENG.tmon={buoc:tmonBossBuoc,ve:tmonVeBoss,chet:tmonVeBossChet,ha:function(){if(tmn){tmn.the=[];tmn.chay=tmn.cua=tmn.net=tmn.phu=null;tmn.nghen=0}}};

// ----- AUTO: tuân điều cấm, né chiêu -----
var _bqTm=xbBoQua;xbBoQua=function(o){return _bqTm(o)||!!tmn&&o!==boss&&!!o.fly&&!!bossConSong()&&boss.hp<boss.max||!!tmn&&!o.plat&&!o.fly&&o!==boss&&!!tmonCam("dat",1)}; // Cấm Đất thì không đuổi quái dưới đất
var _abTm=autoBuoc;autoBuoc=function(dt){
 if(!tmn||!autoCombat||player.dead||dialogOpen)return _abTm(dt);
 var L=tmonCam("dat",TMON.bao);if(!L||L.bao<=0&&L.t<.15)return _abTm(dt);
 if(player.hitStun>0||player.skillCast)return _abTm(dt);
 if(player.climbing||hcChan()>415){var c=hcPc(),l=map().ladders.filter(function(q){return q.bottom===0}).sort(function(p,q){return Math.abs(p.x-c)-Math.abs(q.x-c)})[0];autoV=0;return autoGo(l.x,420+l.top)}
 var o=autoTarget&&autoTarget.ref;if(o&&!o.plat&&!o.fly)autoTarget=null;if(L.bao>0&&!autoTarget)return 0;
 var d=_abTm(dt),at=playerPlatform(),f=at>0&&map().platforms[at];if(f&&d&&!player.climbing){var x=hcPc()+d*26;if(x<f.x||x>f.x+f.w)return 0}return d};
var _rbTm=roiBe;roiBe=function(){return tmn&&autoCombat&&tmonCam("dat",TMON.bao)?false:_rbTm()};
var _xtnTm=xbTranh;xbTranh=function(d){return tmn?tmonTranh(d):_xtnTm(d)};
function tmonTranh(d){
 if(player.dead||player.climbing||player.hitStun>0||player.skillCast)return d;
 var pc=hcPc(),R=map().width,b=bossConSong()&&boss.kind==="tmon"?boss:null,o=autoTarget&&autoTarget.ref,l;
 if(b){var dx=pc-b.x-46;
  if(tmn.cua||b.st==="bao"&&b.k===5&&b.telegraph<.8){if(pc>TMON_CONG-820){if(pc>TMON_CONG-260&&player.dodgeCooldown<=0)hcNe(-1);return -1}return d>0?0:d}
  if(tmn.net){var n=tmn.net.ds.filter(function(q){return !q.co}).sort(function(p,q){return Math.abs(p.x-pc)-Math.abs(q.x-pc)})[0];if(n)return Math.abs(n.x-pc)<8?0:n.x>pc?1:-1}
  if(b.st==="bao"&&b.k===1&&b.telegraph<.12&&dx*b.face>-40&&Math.abs(dx)<360&&player.dodgeCooldown<=0){hcNe(-b.face);return -b.face}
  var c=tmn.chay;if(c&&!c.trung){l=(pc-c.x)*c.dir;if(l>0&&l<120&&player.dodgeCooldown<=0){hcNe(-c.dir);return -c.dir}}
  if(player.ground&&tmn.the.some(function(q){l=(pc-q.x)*Math.sign(q.v);return q.y>380&&l>20&&l<96})){jump();if(player.ground&&player.dodgeCooldown<=0)hcNe(-Math.sign(b.face));return d}
 }
 var v=tmn.vong.filter(function(v){return v.t<.75&&Math.abs(v.x-pc)<40&&Math.abs(v.y-hcChan())<40})[0];if(v&&!tmn.cua){l=pc>=v.x?1:-1;if(pc<60)l=1;if(pc>R-60)l=-1;var at=playerPlatform(),f=at>0&&map().platforms[at];if(f&&(pc+l*50<f.x||pc+l*50>f.x+f.w))l=-l;return l}
 if(tmonCam("dung")&&!d&&tmn.yen>.45){l=o&&Math.abs(o.x+o.w/2-pc)>26?(o.x+o.w/2>pc?1:-1):player.face||1;var a2=playerPlatform(),g=a2>0&&map().platforms[a2];if(g&&(pc+l*26<g.x||pc+l*26>g.x+g.w)||pc+l*26<30||pc+l*26>R-30)l=-l;return l}
 return d;
}

// ----- HÌNH -----
function tmonVeCong(base){ // cổng trời ở cuối map, là một tấm hình đổi trạng thái
 if(!qdCo(TMON_CUA)||!hcThay(TMON_CONG-180,TMON_CONG+180))return;var C=TMON_ANH.cong,t=performance.now(),b=bossConSong()&&boss.kind==="tmon"?boss:null,o=0,k=.62;
 if(questStatus("tmon_goi_ten")==="done"&&!b)o=10;
 if(b){if(b.thao)o=tmn.nghen>0?9:b.hitFlash>.08?8:b.t<.9?3:4+Math.floor(t/230)%4;else if(tmn.cua)o=3;else if(b.k===5&&b.st==="bao")o=b.t/b.dai<.5?1:2;else o=b.gd2?1:0}
 var x=TMON_CONG,rung=b&&b.thao&&tmn.nghen>0?Math.sin(t/25)*3:0;if(o>=2&&o<10)klQuang(x,base-90,150,120,"255,70,30",.3+.1*Math.sin(t/200));
 ctx.drawImage(TMON_CUA,o%4*C.w,Math.floor(o/4)*C.h,C.w,C.h,x-C.w*k/2+rung,base-C.h*k+5,C.w*k,C.h*k);
 if(o<4||o===10)mrVat(TMON_VAT,"bien",x,base-C.h*k*.62,26);
}
function tmonVeSau(base){
 tmonVeCong(base);
 [[240,96,0],[1180,100,0],[1750,92,1]].forEach(function(q){mrVat(TMON_VAT,"cot",q[0],base+3,q[1],q[2])});
 [[700,58],[1370,62],[1905,56]].forEach(function(q,n){mrVat(TMON_VAT,"dinh",q[0],base+3,q[1]);if(hcThay(q[0]-40,q[0]+40))for(var i=0;i<3;i++){var k=(performance.now()/2600+i/3+n*.2)%1;klQuang(q[0]+Math.sin(k*5+n)*8,base-q[1]-k*60,12+k*16,10+k*12,"235,235,245",.16*(1-k))}});
 mrVat(TMON_VAT,"choi",392,base+3,38);[[940,88],[1300,176],[1590,264]].forEach(function(q){mrVat(TMON_VAT,"bia",q[0],base-q[1]+3,76)});
 var s=questState.tmon_ba_bia,q=questById.tmon_ba_bia;if(s&&s.s==="active")q.goals.forEach(function(g,i){if(!s.c[i])klQuang((g.x[0]+g.x[1])/2,base+g.feet-420-40,50,58,"255,215,110",.42+.12*Math.sin(performance.now()/300))});
 mobs.forEach(function(m){if(m.species!=="tmon_ho_ve"||!(m.hp>0)||!hcThay(m.x-TMON.co,m.x+TMON.co))return;ctx.save();ctx.globalAlpha=.26;ctx.strokeStyle="#ffe08a";ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.ellipse(m.x+m.w/2,base+m.y+m.h-420,TMON.co,13,0,0,6.284);ctx.stroke();ctx.restore();mrVat(TMON_VAT,"co",m.x+m.w/2-m.face*34,base+m.y+m.h-420+3,92)});
}
function tmonVeSet(x,y,p,to,base){var i=qdCo(TMON_VAT.set);klQuang(x,base+y-420-10,60*to,40*to,"255,230,150",1.2*(1-p));if(i&&p<.6){var h=330*to,w=h*i.naturalWidth/i.naturalHeight*.6;ctx.save();ctx.globalAlpha*=Math.min(1,(1-p/.6)*1.6);ctx.drawImage(i,x-w/2,base+y-420-h+6,w,h);ctx.restore()}mrFx(TMON_FXC,10,x,base+y-420-18*to,46*to,0,(1-p)*1.5)}
function tmonVeTruoc(base){
 var t=performance.now()/1000,c=tmn.chay,b=boss;
 tmn.vong.forEach(function(v){var p=1-v.t/v.dai;ctx.save();ctx.translate(v.x,base+v.y-420-2);ctx.scale(1,.34);mrFx(TMON_FXC,8,0,0,44+Math.sin(t*16)*2,0,.5+.5*p);ctx.globalAlpha=.3*p+.1;ctx.fillStyle="#ff5a3c";ctx.beginPath();ctx.arc(0,0,32*p,0,6.284);ctx.fill();ctx.restore()});
 tmn.set.forEach(function(s){tmonVeSet(s.x,s.y,s.t/.55,s.to,base)});
 tmn.no.forEach(function(n){var p=n.t/n.dai;mrFx(n.v?TMON_FXV:TMON_FXC,n.o,n.x,base+n.y-420-n.r*.4,n.r*(.8+.3*p),0,(1-p)*1.5)});
 tmn.the.forEach(function(q){mrFx(TMON_FXV,2,q.x,base+q.y-420,30,q.v>0?.32:-.32,1,q.v<0)});
 if(c){tmonVeSet(c.x,420,.12+.25*(Math.floor(t*22)%2),1.15,base)}
 if(tmn.cua&&b){for(var i=0;i<9;i++){var k=(t*.9+i/9)%1,x=TMON_CONG-70-(1-k)*620;mrFx(TMON_FXV,8+i%2,x,base-34-(i*37%110),34+30*(1-k),0,Math.sin(k*3.14)*.75)}}
 if(tmn.net){tmn.net.ds.forEach(function(q){if(q.co)return;var y=base-48+Math.sin(t*4+q.o)*6;klQuang(q.x,y,54,54,"255,215,110",.6);mrFx(TMON_FXV,q.o,q.x,y,42,0,1)});ddTren(function(){xbChu("CHẠM BA NÉT CHỮ · "+Math.max(0,tmn.net?tmn.net.t:0).toFixed(1)+" GIÂY",camera+W/2,base-210,"#ffe08a")})}
 mobs.forEach(function(m){if(!(m.hp>0))return;var x=m.x+m.w/2,y=base+m.y+m.h-420;
  if(m.species==="tmon_thien_nhan"&&hcThay(x-TMON.soi,x+TMON.soi)){var g=ctx.createLinearGradient(0,y-20,0,y+110);g.addColorStop(0,"rgba(255,235,160,.26)");g.addColorStop(1,"rgba(255,235,160,0)");ctx.save();ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-8,y-20);ctx.lineTo(x+8,y-20);ctx.lineTo(x+70,y+110);ctx.lineTo(x-70,y+110);ctx.fill();ctx.restore()}
  if(m.tmLoan>0)mrSaoChoang(x,y-86);if(m.tmChieu>0){var p=1-m.tmChieu/TMON.chieu;mrFx(TMON_FXC,Math.min(2,Math.floor(p*3)),x,y-150,40,0,1);ddTren(function(){xbChu("MỞ CHIẾU · ĐÁNH CHÍ MẠNG ĐỂ NGẮT",x,y-182,"#ffe08a")})}});
 tmonVeLuat(base);
}
function tmonVeLuat(base){ // chiếu chỉ ở giữa màn hình và dấu nhỏ trên đầu người chơi
 var ds=[tmn.luat,tmn.phu].filter(Boolean);if(!ds.length)return;var cx=camera+W/2,y0=base-Math.min(262,Math.max(150,H*.73-84));
 ddTren(function(){ds.forEach(function(L,i){var Q=TMON_DIEU[L.ma],x=cx+(ds.length>1?(i?118:-118):0),sap=L.bao>0,a=sap?1:Math.min(1,L.t*3),t=performance.now(),p=sap?1-L.bao/L.bao0:1;ctx.save();
   mrFx(TMON_FXC,sap?Math.min(2,Math.floor(p*4)):L.t<.5?3:2,x,y0,66,0,a);mrFx(TMON_FXC,Q.o,x,y0,22+(sap?0:Math.sin(t/140)*1.4),0,a);ctx.globalAlpha=a;
   xbChu(Q.ten+" · "+(sap?"SAU "+Math.ceil(L.bao):Math.ceil(L.t)+" GIÂY"),x,y0+48,sap?"#ffe08a":L.pham?"#ff9a8a":"#fff3c8");ctx.restore()});
  ds.forEach(function(L,i){if(L.bao<=0)mrFx(TMON_FXC,TMON_DIEU[L.ma].o,hcPc()+(ds.length>1?(i?12:-12):0),base+player.y-420-34,11,0,1)})});
}
var _dpTm=drawPortals;drawPortals=function(base){if(tmonO()&&!dtO()&&tmn)tmonVeSau(base);_dpTm(base)};
var _dsTm=drawMobShots;drawMobShots=function(base){
 if(!tmn){_dsTm(base);return}var tat=mobShots,h=tat.filter(function(p){return p.kind==="tmonTia"});mobShots=tat.filter(function(p){return p.kind!=="tmonTia"});try{_dsTm(base)}finally{mobShots=tat}
 h.forEach(function(p){var y=base+p.y-420,g=Math.atan2(p.vy,p.vx);ctx.save();ctx.translate(p.x,y);ctx.rotate(g);ctx.globalAlpha=.9;[["rgba(255,200,90,.5)",9,46],["#ffe9a8",5,40],["#ffffff",2.2,34]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1];ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-c[2],0);ctx.lineTo(0,0);ctx.stroke()});ctx.restore()});tmonVeTruoc(base)};
function tmonKhung(){
 var b=boss,now=performance.now(),p=b.dai?Math.min(.999,b.t/b.dai):0;if(b._qx!==undefined&&Math.abs(b.x-b._qx)>.05)b._qm=now;b._qx=b.x;
 if(b.thao)return ["hit",1];if(b.st==="choang")return ["hit",1];
 if(b.st==="bao"||b.st==="ra"){var r=b.st==="ra";return b.k===1?["tuoc",r?2+Math.floor(p*3):Math.floor(p*2)]:b.k===2?["truc",r?2+Math.floor(now/120)%4:Math.floor(p*2)]:b.k===3?["set",r?4+Math.floor(p*2):Math.floor(p*4)]:["chieu",r?b.k===5?4+Math.floor(now/260)%2:5:Math.floor(p*5)]}
 if(b.hitFlash>.1)return ["hit",0];if(now-(b._qm||-999)<120)return ["run",Math.floor(now/120)%6];return ["idle",Math.floor(now/260)%4];
}
function tmonVeThan(a,i){if(!qdCo(TMON_VT.img))return;ctx.save();if((boss.face||1)<0)ctx.scale(-1,1);blit(TMON_VT.img,TMON_VT.m[a][i],TMON_VT.k);ctx.restore()}
function tmonVeBoss(base){
 if(!tmn)return;var b=boss,bc=b.x+46+ddLui(b),t=performance.now()/1000,p=b.st==="bao"?Math.min(1,b.t/b.dai):0,d=b.face||1,i;
 if(b.thao){if(b.t<.9){ctx.save();ctx.globalAlpha=1-b.t/.9;ctx.translate(bc,base+3-Math.sin(b.t*3.4)*60);ctx.rotate(b.t*5);ctx.scale(1-b.t*.7,1-b.t*.7);tmonVeThan("hit",1);ctx.restore()}
  if(b.armorBreakTimer>0)ddTren(function(){xbChu((tmn&&tmn.nghen>0?"MẮC NGHẸN":"PHÁ GIÁP")+" · "+b.armorBreakTimer.toFixed(1)+"s",TMON_CONG,base-288,"#ffe17a")});return}
 if(p&&b.k===1)mrVung(base,bc+d*(TMB.tuoc.tam/2-15),TMB.tuoc.tam/2+15,88,"TƯỚC DANH · ĐỠ / NÉ",p);
 if(p&&b.k===2)ddTren(function(){ctx.save();ctx.globalAlpha=.4+.4*p;ctx.fillStyle="#ffd36b";ctx.fillRect(d>0?bc+30:bc-30-460*p,base-22,460*p,3);ctx.fillRect(d>0?bc+30:bc-30-460*p,base-84,460*p,3);ctx.restore();xbChu("TRÚC GIẢN · THẺ THẤP THÌ NHẢY",Math.max(camera+90,Math.min(camera+W-90,bc)),base-176,"#ffe08a")});
 if(p&&b.k===3)ddTren(function(){ctx.save();ctx.fillStyle="#ffd36b";ctx.globalAlpha=.5+.4*Math.sin(t*12);var x0=hcPc()-b.huong*TMB.chay.xa*.5;for(i=0;i<5;i++){var x=x0+b.huong*(i*60+(t*200)%60);ctx.beginPath();ctx.moveTo(x-b.huong*10,base-34);ctx.lineTo(x+b.huong*12,base-22);ctx.lineTo(x-b.huong*10,base-10);ctx.fill()}ctx.restore();xbChu("SÉT CHẠY · LƯỚT XUYÊN QUA",Math.max(camera+90,Math.min(camera+W-90,bc)),base-176,"#ffe08a")});
 if(tmn.cua||p&&b.k===5)ddTren(function(){xbChu("CỬA MỞ · CHẠY SANG TRÁI!",hcPc(),base+player.y-420-44,"#ff9a8a")});
 ctx.save();ctx.globalAlpha=.36;ctx.fillStyle="#05070c";ctx.beginPath();ctx.ellipse(bc,base-1,42,8,0,0,6.284);ctx.fill();ctx.restore();
 ctx.save();klQuang(bc,base-80,90,110,b.gd2?"255,120,70":"255,220,150",.18+.05*Math.sin(t*3));if(b.troi>0){ctx.beginPath();ctx.rect(bc-240,base-420,480,422);ctx.clip();ctx.translate(0,b.troi/BIA_LUAT.troi*170)}
 ctx.translate(bc,base+3);ddThan(b,function(){tmonVeThan.apply(null,tmonKhung())});ctx.restore();
 if(b.st==="ra"&&b.k===1){var q=b.t/b.dai;mrFx(TMON_FXV,q<.55?0:1,bc+d*(70+q*150),base-58,104,0,1.5-q,d<0)}
 if(b.st==="choang")mrSaoChoang(bc,base-160);
 if(b.armorBreakTimer>0)ddTren(function(){xbChu((b.st==="choang"?"CHOÁNG":"PHÁ GIÁP")+" · "+b.armorBreakTimer.toFixed(1)+"s",bc,base-174,"#ffe17a")});
}
function tmonVeBossChet(base,t){
 var a=Math.min(1,(2200-t)/500),x=boss.thao?TMON_CONG-150:boss.x+46,i;ctx.save();ctx.globalAlpha=a;xbChu("Tư Danh… Lâu quá rồi.",x,base-150-t/50);ctx.translate(x,base+3);tmonVeThan("death",Math.min(4,Math.floor(t/220)));ctx.restore();
 for(i=0;i<18;i++){var k=t/2200,g=i*2.4;mrFx(TMON_FXV,4+i%3,x+Math.cos(g)*(30+k*260),base-60-k*(150+i*13%90),10+i%5,g,(1-k)*.9)}
}
var TMON_TRUYEN=["@@anh/TMON_TRUYEN/0.webp@@", "@@anh/TMON_TRUYEN/1.webp@@", "@@anh/TMON_TRUYEN/2.webp@@", "@@anh/TMON_TRUYEN/3.webp@@"];
