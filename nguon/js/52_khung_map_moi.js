/*KHUNG_MAP_BAT_DAU*/
// ===== KHUNG MAP MỚI (v6.56) · Hồi 9, Hồi 10 dùng chung: dựng map, lưu, thưởng boss, ba ấn cổ, trận giữ người =====
// BOSS_RIENG[kind]: {buoc(dt), ve(base), chet(base,ms), ha()} · MAP_RIENG[id]: {terr, doiHinh(), nghi(m,d,dt)}. Phần lõi của game tra hai bảng này.
var BOSS_RIENG={},MAP_RIENG={},MR_DS=[]; // MR_DS: {id, luu (mục trong save), an (mã ấn), ten (tên mảnh)}
function mrDung(id,o){
 var m=maps[id];TANG[id]={be:o.be,thang:o.thang};
 Object.assign(m,{name:o.ten.toUpperCase(),width:o.rong,ground:0,sky:o.sky,levelMin:66,levelMax:72,region:o.vung,bossName:o.boss.ten,npcs:[],
  platforms:[{x:0,y:0,w:o.rong}].concat(o.be.map(function(b){return {x:b[0],w:b[1],y:b[2]}})),ladders:o.thang.map(function(l){return {x:l[0],top:l[1],bottom:l[2]}})});
 MAP_TEN[id]=o.ten;if(MAP_MO.indexOf(id)<0)MAP_MO.push(id);
 autoFarmZoneInfo[id]={id:id,name:m.name,min:66,max:70,desc:"Khu vực · "+m.name};
 KHO[id]=o.kho;khoDat[id]=0;bossHaKhac[id]={0:0,1:0,2:0};bossCho[id]=0;khoDaBao[id]=0;
 MOB_TUNE[id]={dmg:66,hp:2.7};XP_CLASSIC[id]=3.8;TANG_XP[id]=1;TOC_DO[id]=TOC_DO[XB_MAP].map(function(t){return {xp:t.xp,vang:t.vang,da:t.da}});
 SPAWN_CFG[id]=o.quai;HIGH_ZONES[id]=vungBe(o.ma,o.cao);AIR_ZONE[id]={id:o.ma+"BAY",x:[240,o.rong-40],y:[150,412]};SUONG[id]=o.suong;
 regionalBossDefs[id]=o.boss;BIA[id]=o.bia;MR_DS.push({id:id,luu:o.luu,an:o.an,ten:o.manh});
}
function mrNap(pre,ANH,ds){ds.forEach(function(k){var o=ANH.nv[k],id=pre+k;XSPR[id]={m:o.m,ref:86/o.k,img:newImg(o.src)};if(MOB_X[id])MOB_X[id].k=o.k})}
function mrTerr(d){return {g:newImg(d.g),gs:d.gs,c:d.c,p:newImg(d.p),ps:d.ps,l:newImg(d.l)}}
function mrSo(v,m){v=Number(v);return isFinite(v)?Math.max(0,Math.min(m,Math.floor(v))):0}
function mrTinhAnh(id,plat,w){var f=map().platforms[plat],m=makeSpeciesMob(id,f.x+f.w/2-w/2);m.elite=true;m.eliteRank=1;m.eliteRole="none";m.eliteAbility="none";m.abilityCooldown=1e9;m.eliteReward=78;placeHigh(m,{plat:plat,id:"TINH_ANH"});mobs.push(m)}
// Ô thứ o trong tấm hiệu ứng 4 cột, mỗi ô 220 px
function mrFx(img,o,x,y,r,xoay,mo,lat){if(!qdCo(img)||mo<=0)return;ctx.save();ctx.globalAlpha*=Math.min(1,mo);ctx.translate(x,y);if(lat)ctx.scale(-1,1);if(xoay)ctx.rotate(xoay);ctx.drawImage(img,o%4*220,Math.floor(o/4)*220,220,220,-r,-r,r*2,r*2);ctx.restore()}
function mrVat(ds,k,x,y,h,lat){var i=qdCo(ds[k]);if(!i||!hcThay(x-h*1.3,x+h*1.3))return;var w=h*i.naturalWidth/i.naturalHeight;ctx.save();ctx.translate(x,y);if(lat)ctx.scale(-1,1);ctx.drawImage(i,-w/2,-h,w,h);ctx.restore()}
function mrVung(base,x,r,cao,chu,q,san){san=san||0;ddTren(function(){ctx.save();ctx.globalAlpha=.18+.2*q;ctx.fillStyle="#e0231c";ctx.fillRect(x-r,base-san-cao,r*2,cao+6);ctx.globalAlpha=.85;ctx.fillStyle="#ff5a3c";ctx.fillRect(x-r*q,base-san-4,r*2*q,8);ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.strokeRect(x-r,base-san-cao,r*2,cao+6);ctx.setLineDash([]);if(chu)xbChu(chu,Math.max(camera+90,Math.min(camera+W-90,x)),base-san-cao-9);ctx.restore()})}
function mrChuDau(base,t,dy,mau){ddTren(function(){xbChu(t,hcPc(),base+player.y-420-(dy||26),mau||"#ffd25a")})}
// Mất một phần máu tối đa do luật của map hoặc chiêu đặc biệt. Không giết: luôn chừa 1 máu
function mrMatMau(phan,mau){if(gmImmortal||player.dead)return false;var n=Math.round(player.maxHp*phan);player.hp=Math.max(1,player.hp-n);floatDamage(hcPc(),player.y-10,n,mau||"#ff7777");playSfx("hurt");hitFeedback(true);updateHpUI();return true}
// Map gây sát thương lên quái; người chơi vừa đánh nó trong 5 giây thì vẫn được tính công
function mrDanhQuai(m,n,ten,mau){n=Math.max(1,Math.round(n));m.hp-=n;m.hitFlash=.2;floatDamage(m.x+m.w/2,m.y-10,n,mau||"#ffe08a");if(m.hp<=0){if(gioChoi-(m.mrD===undefined?-99:m.mrD)<=5)handleMobKill(m,ten);else{m.killCredited=true;if(m.deadAt===undefined)m.deadAt=0}}}

// ----- Ấn cổ: Hỗn Độn và Thao Thiết. Ấn Cùng Kỳ vẫn dùng hcAn, hcManh của Hồi 8 -----
var anCo={hon_don:{an:0,manh:0},thao_thiet:{an:0,manh:0}};
function anSo(ma){return ma==="cung_ky"?hcAn:anCo[ma].an}
function anManhSo(ma){return ma==="cung_ky"?hcManh:anCo[ma].manh}
function anThemManh(ma,n){anCo[ma].manh+=n}
function anPhan(ma){return anSo(ma)?AN.ds.filter(function(a){return a.ma===ma})[0].muc[anSo(ma)]:0}
var HD_AN={nguong:.3,giay:3,cho:[0,60,60,50,50,40]},TT_AN={moi:.01,tran:15,giay:[0,10,10,12,12,15]},CO_LUC={cong:.3,giay:12,cho:120};
Object.assign(AN.ds[0],{map:HC_MAP,muc:AN.muc,manh:"Mảnh Cùng Kỳ",chua:"Hạ Cùng Kỳ trong nhiệm vụ “Hổ có cánh” để nhận.",ta:"Sơn Tiêu Vương",ke:function(n){return ["Tốc chạy và tốc đánh +"+pct(AN.muc[n])+".","Hạ một quái: hồi chiêu nhanh hơn 20% trong 4 giây. Mỗi 5% máu boss mất đi cũng tính như hạ một quái."]},anh:HC_ANH.icon.manh});
Object.assign(AN.ds[1],{map:13,muc:[0,.03,.04,.06,.08,.1],manh:"Mảnh Hỗn Độn",chua:"Hạ Thập Điện Quỷ Vương trong nhiệm vụ “Kẻ mười mặt” để nhận.",ta:"Minh Uyên Pháp Quan",ke:function(n){return ["Sát thương phải chịu −"+pct(this.muc[n])+".","Máu dưới 30%: ẩn thân "+HD_AN.giay+" giây, để lại một bóng giả cho địch đánh. Chờ "+HD_AN.cho[n]+" giây."]}});
Object.assign(AN.ds[2],{map:14,muc:[0,.04,.06,.08,.1,.12],manh:"Mảnh Thao Thiết",chua:"Hạ Vô Thiên Ma Tôn trong nhiệm vụ “Gọi tên hắn” để nhận.",ta:"Cấm Vực Tiên Tướng",ke:function(n){return ["Sát thương +"+pct(this.muc[n])+".","Mỗi quái hạ được: +1% sát thương trong "+TT_AN.giay[n]+" giây, cộng dồn tối đa "+TT_AN.tran+"%. Mỗi 5% máu boss mất đi cũng tính như hạ một quái."]}});
anNang=function(ma){
 ma=typeof ma==="string"?ma:"cung_ky";var n=anSo(ma),a=AN.ds.filter(function(q){return q.ma===ma})[0],g=AN.gia[n+1];if(!n||!g||anManhSo(ma)<g)return false;
 if(ma==="cung_ky"){hcManh-=g;hcAn++}else{anCo[ma].manh-=g;anCo[ma].an++}
 refreshVitals();saveCharacter();playSfx("moKhoa");showToast(a.ten+" lên cấp "+anSo(ma));anVe();updateCharacterUI();return true};
anVe=function(){
 var o=el("anCo"),dau=JSON.stringify([hcAn,hcManh,anCo,AN.ds.map(function(a){return !!unlocked[a.map]})]);if(o._dau===dau)return;o._dau=dau;o.innerHTML="";o.style.display=unlocked[HC_MAP]?"block":"none";if(!unlocked[HC_MAP])return;
 o.appendChild(mk("h4","","ẤN CỔ"));
 AN.ds.forEach(function(a){
  var n=anSo(a.ma),co=n>0,d=mk("div","anO "+(co?"mo":"khoa")),h=mk("img"),c=mk("div");h.src=HC_ANH.icon[a.ma];h.alt="";d.appendChild(h);d.appendChild(c);c.appendChild(mk("b","",a.ten+(co?" · Cấp "+n+"/5":"")));
  if(!co){c.appendChild(mk("div","",unlocked[a.map]?a.chua:"Mở ở Hồi "+a.hoi+"."));o.appendChild(d);return}
  a.ke(n).forEach(function(t){c.appendChild(mk("div","",t))});
  var g=AN.gia[n+1],s=anManhSo(a.ma),m=mk("div","anM"),q=mk("img");q.src=a.anh||"";q.alt="";m.appendChild(q);
  if(g){var v=mk("i"),u=mk("u");u.style.width=Math.min(100,s/g*100)+"%";v.appendChild(u);m.appendChild(mk("span","",s+"/"+g+" mảnh"));m.appendChild(v);c.appendChild(m);c.appendChild(mk("div","anKe","Cấp "+(n+1)+": "+pct(a.muc[n+1])+(n<3?" · mở độ "+KHO[a.map][n].ten+" ở "+MAP_TEN[a.map]:"")));
   var b=mk("button","","NÂNG CẤP");b.type="button";b.id=a.ma==="cung_ky"?"anNangNut":"anNang_"+a.ma;b.disabled=s<g;b.onclick=function(){anNang(a.ma)};d.appendChild(b)}
  else{m.appendChild(mk("span","","Đã đạt cấp cao nhất · còn "+s+" mảnh"));c.appendChild(m)}
  c.appendChild(mk("div","anKe",a.manh+": hạ "+regionalBossDefs[a.map].ten+" được 1–10 mảnh, hạ Tinh Anh "+a.ta+" có cơ hội được 1 mảnh."));o.appendChild(d)});
 if(coLucCo())o.appendChild(mk("div","anKe","Đủ ba ấn: mở Cổ Lực. Bấm nút Cổ Lực (phím R) để sát thương +"+pct(CO_LUC.cong)+" trong "+CO_LUC.giay+" giây, chờ "+CO_LUC.cho+" giây."));
};
// Giảm sát thương, tăng sát thương. Đồng hành Hoàng Kim không hưởng phần giảm
var _idMr=incomingDamage;incomingDamage=function(b){var n=_idMr(b);return hkBia||!anCo.hon_don.an?n:Math.max(1,Math.round(n*(1-anPhan("hon_don"))))};
var ttDon=0,ttGio=0,coLuc=0,coLucCho=0,hdAn=0,hdCho=0,hdBong=null;
function coLucCo(){return hcAn>0&&anCo.hon_don.an>0&&anCo.thao_thiet.an>0}
var _adMr=attackDamage;attackDamage=function(){var k=1+anPhan("thao_thiet")+(ttGio>0?ttDon*TT_AN.moi:0);if(coLuc>0)k*=1+CO_LUC.cong;return k===1?_adMr():Math.round(_adMr()*k)};
var _abMr=anBat;anBat=function(){_abMr();if(anCo.thao_thiet.an&&!player.dead){ttDon=ttGio>0?Math.min(TT_AN.tran,ttDon+1):1;ttGio=TT_AN.giay[anCo.thao_thiet.an]}};
function coLucBat(){
 if(!coLucCo()||coLucCho>0||coLuc>0||player.dead||dialogOpen)return false;
 coLuc=CO_LUC.giay;coLucCho=CO_LUC.cho;playSfx("boss");playSfx("moKhoa");shakePower=Math.max(shakePower,10);spawnParticles(hcPc(),player.y+24,"#ffc24a",34,220);combatMessage("CỔ LỰC!");updateCharacterUI();return true}
// Bóng giả: trong lúc ẩn thân, quái và boss nhìn vào cái bóng thay vì người thật
function hdGia(fn){if(!(hdAn>0)||hkBia||!hdBong)return fn();var p=player;player=hdBong;player.inv=9;try{return fn()}finally{player=p}}
var _stMr=speciesThink;speciesThink=function(m,dt){hdGia(function(){_stMr(m,dt)})};
var _ftMr=flyThink;flyThink=function(m,dt){if(m.vqToi){m.attackState="";return}hdGia(function(){_ftMr(m,dt)})};
function hdAnThan(){hdAn=HD_AN.giay;hdCho=HD_AN.cho[anCo.hon_don.an];player.inv=Math.max(player.inv||0,HD_AN.giay);var b={};for(var k in player)b[k]=player[k];b.vx=b.vy=0;b.dodgeTime=0;b.hp=b.maxHp;b.dash=null;b.skillCast=null;hdBong=b;playSfx("dodge");combatMessage("ẨN THÂN");floatDamage(hcPc(),player.y-26,"ẨN THÂN "+HD_AN.giay+" GIÂY","#9be7ff");spawnParticles(hcPc(),player.y+24,"#9be7ff",22,140)}
var _usMr=updateSkillSystem;updateSkillSystem=function(dt){
 _usMr(dt);if(ttGio>0&&(ttGio-=dt)<=0)ttDon=0;if(coLuc>0&&(coLuc-=dt)<=0){coLuc=0;updateCharacterUI()}if(coLucCho>0)coLucCho-=dt;if(hdCho>0)hdCho-=dt;if(hdAn>0&&(hdAn-=dt)<=0)hdBong=null;
 if(player.dead){hdAn=0;hdBong=null;coLuc=0;ttDon=0;return}
 if(anCo.hon_don.an&&hdCho<=0&&player.hp>0&&player.hp<player.maxHp*HD_AN.nguong&&!(pb&&pb.moMan))hdAnThan();
 if(autoCombat&&coLucCo()&&coLucCho<=0&&autoTarget&&autoTarget.ref&&autoTarget.ref.hp>0&&(autoTarget.kind==="boss"||autoTarget.ref.laBoss||autoTarget.ref.elite)&&Math.abs(autoTarget.ref.x+autoTarget.ref.w/2-hcPc())<320)coLucBat();
};
// Nút Cổ Lực cạnh cụm kỹ năng, phím R trên máy tính
(function(){
 var st=mk("style");st.textContent="#coLucNut{display:none;position:relative;width:52px;height:52px;border-radius:50%;border:2px solid #ffd66e;background:radial-gradient(circle at 50% 40%,#7c3a1c,#1c0d0a 78%);padding:0;color:#fff;pointer-events:auto;touch-action:manipulation;overflow:hidden}#coLucNut.co{display:block}#coLucNut img{width:78%;height:78%;object-fit:contain;pointer-events:none}#coLucNut small{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;text-shadow:0 0 4px #000,0 0 4px #000;background:#0009}#coLucNut small:empty{display:none}#coLucNut.bat{box-shadow:0 0 14px #ffc24a}@media (pointer:coarse){#rightDock #coLucNut{--d:44px;--x:318px;--y:38px}body.nutNgang #rightDock #coLucNut{--d:44px;--x:279px;--y:79px}}@media (pointer:coarse) and (orientation:portrait){#rightDock #coLucNut{--x:92px;--y:196px}}";
 document.head.appendChild(st);var b=mk("button");b.type="button";b.id="coLucNut";b.setAttribute("aria-label","Cổ Lực");b.title="Cổ Lực (phím R)";var i=mk("img");i.src=HC_ANH.icon.thao_thiet;i.alt="";b.appendChild(i);b.appendChild(mk("small"));
 b.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();if(!coLucBat()&&coLucCho>0)showToast("Cổ Lực còn "+Math.ceil(coLucCho)+" giây")});el("skillBar").appendChild(b);
 window.addEventListener("keydown",function(e){if(e.code!=="KeyR"||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||md.mo||gamePaused())return;coLucBat()});
})();
var _ubMr=updateSkillButtons;updateSkillButtons=function(){
 _ubMr();if(!player)return;uiSet("coLucCo",coLucCo(),function(v){el("coLucNut").classList.toggle("co",v)});uiSet("coLucBat",coLuc>0,function(v){el("coLucNut").classList.toggle("bat",v)});
 uiSet("coLucSo",coLuc>0?"":coLucCho>0?Math.ceil(coLucCho):"",function(v){el("coLucNut").querySelector("small").textContent=v});
};
// Hình: bóng giả khi ẩn thân, quầng Cổ Lực, số tầng Thao Thiết
var MR_ICON={};AN.ds.forEach(function(a){MR_ICON[a.ma]=newImg(HC_ANH.icon[a.ma])});
var _vtMr=veHkTren;veHkTren=function(base){
 _vtMr(base);if(player.dead)return;var t=performance.now()/1000,x=hcPc(),y=base+hcChan()-420,i;
 if(hdAn>0&&hdBong){var b=hdBong,bx=b.x+b.w/2,by=base+b.y+b.h-420;ctx.save();ctx.globalAlpha=.5+.15*Math.sin(t*9);klQuang(bx,by-34,40,52,"155,231,255",.6);ctx.fillStyle="#9be7ff";ctx.beginPath();ctx.ellipse(bx,by-52,10,12,0,0,6.284);ctx.ellipse(bx,by-24,13,24,0,0,6.284);ctx.fill();ctx.restore();klQuang(x,y-34,34,46,"155,231,255",.35)}
 if(coLuc>0){var m=Math.min(1,coLuc*2,(CO_LUC.giay-coLuc)*4);klQuang(x,y-40,86,92,"255,150,50",.42*m);klQuang(x,y-4,70,18,"255,210,110",.7*m);ctx.save();AN.ds.forEach(function(a,k){var g=t*1.7+k*2.094,im=qdCo(MR_ICON[a.ma]);if(!im)return;ctx.globalAlpha=m*(.72+.28*Math.sin(g));ctx.drawImage(im,x+Math.cos(g)*50-15,y-62+Math.sin(g)*14-15,30,30)});ctx.restore()}
};
// Ba độ khó của hai map mới: Khó cần ấn cấp 2, Ác Mộng cần cấp 3
function mrCua(id){return MR_DS.filter(function(q){return q.id===id})[0]}
function mrAnTen(ma){return AN.ds.filter(function(a){return a.ma===ma})[0].ten}
var _kmMr=khoMo;khoMo=function(i,id){id=id||KHO_MAP;var q=mrCua(id);return _kmMr(i,id)&&(!q||i===0||anCo[q.an].an>i)};
var _ktMr=khoThieu;khoThieu=function(i,id){id=id||KHO_MAP;var q=mrCua(id),t=_ktMr(i,id);return q&&i>0&&anCo[q.an].an<=i?(t?t+" · ":"")+mrAnTen(q.an)+" cấp "+(i+1):t};
// Lưu: mỗi map một mục riêng, phần cũ giữ nguyên
var _qsMr=questSave;questSave=function(){var r=_qsMr();MR_DS.forEach(function(q){r[q.luu]={kho:khoDat[q.id],ha:bossHaKhac[q.id],cho:Math.ceil(bossCho[q.id]),manh:anCo[q.an].manh,an:anCo[q.an].an}});return r};
var _dkMr=docKho;docKho=function(d){_dkMr(d);MR_DS.forEach(function(q){var o=d&&d[q.luu]||{},h=o.ha||{},id=q.id;[0,1,2].forEach(function(i){bossHaKhac[id][i]=mrSo(h[i],1e9)});bossCho[id]=mrSo(o.cho,BOSS_HOI);anCo[q.an].manh=mrSo(o.manh,1e6);anCo[q.an].an=mrSo(o.an,5);
 khoDat[id]=mrSo(o.kho,2);if(!khoMo(khoDat[id],id))khoDat[id]=0;khoDaBao[id]=khoMoToi(id)})};
// Hạ boss của map mới
var _hbMr=hamBoss;hamBoss=function(){
 var R=BOSS_RIENG[boss.kind];if(!R){_hbMr();return}
 var id=currentMap,q=mrCua(id),n=1+Math.floor(Math.random()*T43.manh);if(boss.doBua)n+=1+Math.floor(Math.random()*T43.manh);
 var vang=vangFarm(boss.reward),xp=expFarm(boss.xp),da=tron43(boss.stones*T43.da),ha=khoHa(id);R.ha();
 spawnParticles(boss.x+46,boss.y+50,"#ffd25a",46,210);boss.dead=true;bossDefeated=true;bossProjectiles=[];playSfx("thang");
 character.bossWins=(character.bossWins||0)+1;ha[boss.kho]=(ha[boss.kho]||0)+1;bossCho[id]=BOSS_HOI;ndXoa();vtBoss();viecDem("boss");dhDem("boss");mnKhen("boss");baiGan={m:id,k:boss.kho};
 character.gold+=vang;enhancementStones+=da;if(autoCombat){autoFarmStats.gold+=vang;autoFarmStats.boss++}anThemManh(q.an,n);gainXp(xp);questOnBoss(boss);saveCharacter();
 showBossNotice("CHIẾN THẮNG! +"+vang+" VÀNG · +"+da+" ĐÁ · +"+n+" "+q.ten.toUpperCase());showToast("+"+n+" "+q.ten+" · đang có "+anCo[q.an].manh+" · Bia có bùa mới sau 3 phút");updateBossHud();checkUnlocks();
};
function mrManhTA(ma,ten){if(Math.random()<HC.manhTA){anThemManh(ma,1);saveCharacter();showToast("+1 "+ten+" · đang có "+anCo[ma].manh)}}
// Máy trạng thái chung của boss riêng. st: "" đi lại · "bao" tụ lực · "ra" ra đòn · "choang"
function mrNhanh(){return boss.gd2?.82:1}
function mrNghi(g){boss.st="";boss.attackTimer=g*mrNhanh()}
function mrBao(k,dai,chu){var b=boss;b.k=k;b.attackKind=k+20;b.st="bao";b.t=0;b.dai=dai;b.telMax=b.telegraph=dai;b.trung=b.kia=false;if(chu)showBossNotice(currentBossDef().ten.toUpperCase()+": "+chu)}
function mrChoang(g,chu){var b=boss;b.st="choang";b.t=0;b.dai=g;b.telegraph=0;b.armorBreakTimer=Math.max(b.armorBreakTimer||0,g);floatDamage(b.x+46,b.y-20,chu||"CHOÁNG","#ffe07a");showBossNotice(currentBossDef().ten.toUpperCase()+" CHOÁNG "+String(g).replace(".",",")+" GIÂY · ĐÁNH MẠNH!")}
function mrTrungHai(fn,luon){var b=boss;if(!b.trung&&fn())b.trung=true;if(!b.kia)hkKia(function(){if(fn())b.kia=true})}
function mrSaoChoang(x,y){var t=performance.now()/1000;for(var s=0;s<5;s++){var a=t*4+s*1.257;ctx.fillStyle="#ffe07a";ctx.beginPath();ctx.arc(x+Math.cos(a)*34,y+Math.sin(a)*9,3.6,0,6.284);ctx.fill()}}
// Trận giữ người: MR_CANH[mã nhiệm vụ]={canh, map, bao, vo, sinh(o)}
var MR_CANH={},mrVe=null;
function mrCanh(nv,o){
 MR_CANH[nv]=o;CANH_NV[o.canh]={map:o.map,x:o.x,so:5,dot:o.dot||[6,7,8,9,10],moc:[o.x,o.x,o.x,o.x,o.x],dich:o.x+6,bao:o.loi,ten:o.bieu,vat:o.ten,dem:1,ve:function(h,base){
  var x=h.xe;if(o.them)o.them(h,base);mdNpc(ctx,o.npc,x.x+(x.rung>0?Math.sin(x.rung*90)*2.5:0),base+1,o.cao||88,Math.sign(player.x-x.x)||1);xbChu(o.ten,x.x,base-112,"#ffe08a");
  ctx.fillStyle="#3a1713";ctx.fillRect(x.x-36,base-105,72,7);ctx.fillStyle=x.hp>=60?"#7fd069":x.hp>30?"#f0b840":"#e2553e";ctx.fillRect(x.x-35,base-104,70*Math.max(0,x.hp)/100,5)}}}
function mrDangCanh(){return bmHt&&MR_CANH[bmHt.nv]||null}
var _tcMr=BMG.taoCuop;BMG.taoCuop=function(o){var C=mrDangCanh();if(!C)return _tcMr(o);
 var m=makeSpeciesMob(o.thuLinh?C.thuLinh:C.quai[Math.floor(Math.random()*C.quai.length)],Math.max(40,Math.min(BM_RONG()-80,o.x)));if(o.thuLinh)m.hp=m.max=m.max*2;
 m.bmCuop=true;m.bmXe=!!o.nhamXe;m.range=9999;m.spawnT=.5;m.bmLech=(Math.random()-.5)*44;mobs.push(m)};
var _bMr=BMG.bao;BMG.bao=function(c){var C=mrDangCanh();_bMr(C?String(c).replace("Có cướp!",C.bao):c)};
var _vtnMr=BMG.veThon;BMG.veThon=function(){if(mrVe===null)return _vtnMr();document.body.classList.remove("bmht");if(player.dead)respawn();changeMap(mrVe);player.face=1;if(bmFarmCu!==null){autoFarmTargetMap=bmFarmCu;bmFarmCu=null;updateAutoFarmZoneUI()}};
var _cxMr=canhXong;canhXong=function(h,thang,vi){var C=MR_CANH[h.nv];mrVe=C?C.map:null;try{_cxMr(h,thang,C&&vi==="Xe hàng đã vỡ"?C.vo:C&&vi==="Trễ giờ giao hàng"?"hết giờ":vi)}finally{mrVe=null}};
// Lời của người không có trong danh sách NPC
var MR_TEN={};var _ttMr=truyenTen;truyenTen=function(ai){return MR_TEN[ai]||_ttMr(ai)};
/*KHUNG_MAP_HET*/
/*VAN_QUY_BAT_DAU*/
var VQ_ANH={"nv": {"quy_vuong": {"m": {"idle": [[0, 0, 152, 237, 68], [154, 0, 152, 237, 68], [308, 0, 152, 237, 68], [462, 0, 151, 235, 68]], "hit": [[615, 0, 167, 225, 81], [784, 0, 165, 225, 81]], "run": [[951, 0, 149, 234, 68], [1102, 0, 153, 233, 68], [1257, 0, 150, 233, 66], [1409, 0, 155, 232, 70], [0, 239, 167, 230, 82], [169, 239, 152, 230, 69]], "but": [[323, 239, 184, 206, 94], [509, 239, 180, 244, 104], [691, 239, 186, 214, 72], [879, 239, 186, 209, 78], [1067, 239, 154, 235, 69]], "vac": [[1223, 239, 185, 237, 83], [0, 485, 213, 237, 79], [215, 485, 188, 265, 80], [405, 485, 227, 223, 101], [634, 485, 206, 215, 89], [842, 485, 186, 237, 84]], "nai_ha": [[1030, 485, 203, 245, 93], [1235, 485, 217, 245, 103], [0, 752, 228, 245, 103], [230, 752, 234, 249, 113], [466, 752, 203, 245, 96], [671, 752, 176, 244, 78]], "diem_danh": [[849, 752, 174, 242, 72], [1025, 752, 183, 242, 73], [1210, 752, 182, 240, 74], [0, 1003, 221, 251, 76], [223, 1003, 220, 251, 76], [445, 1003, 172, 249, 74]], "death": [[619, 1003, 213, 253, 125], [834, 1003, 180, 245, 80], [1016, 1003, 233, 189, 118], [1251, 1003, 246, 165, 136], [0, 1258, 249, 86, 142]]}, "k": 0.6667, "src": "@@anh/VQ_ANH/nv_quy_vuong_src.webp@@"}, "hon_don": {"m": {"idle": [[0, 0, 232, 218, 116], [234, 0, 234, 232, 119], [470, 0, 236, 232, 119], [708, 0, 231, 215, 115]], "hit": [[941, 0, 234, 228, 114], [1177, 0, 233, 221, 112]], "run": [[0, 234, 236, 218, 118], [238, 234, 237, 219, 122], [477, 234, 236, 222, 120], [715, 234, 239, 218, 120], [956, 234, 238, 222, 118], [1196, 234, 240, 214, 120]], "attack": [[0, 458, 228, 193, 111], [230, 458, 231, 233, 120], [463, 458, 249, 244, 117], [714, 458, 242, 230, 121], [958, 458, 251, 195, 120], [1211, 458, 234, 218, 118]], "death": [[0, 704, 236, 223, 121], [238, 704, 228, 197, 116], [468, 704, 243, 163, 124], [713, 704, 256, 139, 130], [971, 704, 246, 119, 122]]}, "k": 0.6667, "src": "@@anh/VQ_ANH/nv_hon_don_src.webp@@"}, "oan_hon": {"m": {"idle": [[0, 0, 81, 126, 45], [83, 0, 81, 126, 45], [166, 0, 81, 126, 45], [249, 0, 77, 125, 43]], "hit": [[328, 0, 111, 123, 52], [441, 0, 111, 123, 52]], "run": [[554, 0, 90, 122, 53], [646, 0, 105, 120, 65], [753, 0, 111, 118, 69], [866, 0, 116, 118, 69], [984, 0, 122, 115, 68], [1108, 0, 117, 116, 63]], "attack": [[1227, 0, 96, 118, 55], [1325, 0, 96, 114, 54], [1423, 0, 131, 131, 62], [0, 133, 123, 113, 56], [125, 133, 93, 116, 52], [220, 133, 80, 126, 45]], "death": [[302, 133, 75, 119, 44], [379, 133, 84, 106, 50], [465, 133, 95, 92, 54], [562, 133, 123, 68, 63], [687, 133, 118, 34, 58]]}, "k": 0.5882, "src": "@@anh/VQ_ANH/nv_oan_hon_src.webp@@"}, "quy_binh": {"m": {"idle": [[0, 0, 96, 138, 57], [98, 0, 97, 137, 58], [197, 0, 102, 138, 59], [301, 0, 98, 137, 59]], "hit": [[401, 0, 103, 132, 33], [506, 0, 108, 128, 41]], "run": [[616, 0, 103, 136, 67], [721, 0, 106, 135, 64], [829, 0, 107, 138, 47], [938, 0, 108, 135, 64], [1048, 0, 103, 134, 44], [1153, 0, 106, 135, 66]], "attack": [[1261, 0, 118, 138, 32], [1381, 0, 130, 134, 91], [0, 140, 133, 131, 36], [135, 140, 122, 131, 22], [259, 140, 101, 132, 59], [362, 140, 105, 136, 30]], "death": [[469, 140, 102, 137, 53], [573, 140, 106, 107, 56], [681, 140, 137, 86, 83], [820, 140, 141, 62, 80], [963, 140, 141, 46, 64]]}, "k": 0.625, "src": "@@anh/VQ_ANH/nv_quy_binh_src.webp@@"}, "dang_quy": {"m": {"idle": [[0, 0, 129, 122, 34], [131, 0, 129, 117, 56], [262, 0, 127, 125, 32], [391, 0, 129, 122, 34]], "hit": [[522, 0, 132, 121, 41], [656, 0, 134, 118, 49]], "run": [[792, 0, 130, 122, 34], [924, 0, 129, 121, 51], [1055, 0, 128, 119, 41], [1185, 0, 128, 122, 33], [1315, 0, 128, 121, 49], [1445, 0, 127, 123, 32]], "attack": [[0, 127, 136, 117, 33], [138, 127, 133, 144, 44], [273, 127, 130, 134, 25], [405, 127, 133, 120, 23], [540, 127, 135, 121, 20], [677, 127, 128, 123, 34]], "death": [[807, 127, 129, 121, 54], [938, 127, 124, 117, 88], [1064, 127, 128, 106, 60], [1194, 127, 146, 85, 100], [1342, 127, 148, 64, 99]]}, "k": 0.5882, "src": "@@anh/VQ_ANH/nv_dang_quy_src.webp@@"}, "dan_hon_nha": {"m": {"idle": [[0, 0, 123, 127, 57], [125, 0, 128, 119, 62], [255, 0, 124, 91, 66], [381, 0, 121, 94, 57]], "hit": [[504, 0, 112, 100, 55], [618, 0, 112, 103, 61]], "run": [[732, 0, 127, 114, 56], [861, 0, 127, 88, 66], [990, 0, 128, 89, 67], [1120, 0, 125, 119, 55], [1247, 0, 125, 121, 57], [1374, 0, 127, 91, 58]], "attack": [[0, 129, 122, 127, 58], [124, 129, 117, 95, 56], [243, 129, 116, 108, 56], [361, 129, 122, 125, 61], [485, 129, 124, 124, 62], [611, 129, 124, 127, 58]], "death": [[737, 129, 130, 114, 61], [869, 129, 121, 120, 60], [992, 129, 120, 113, 65], [1114, 129, 136, 68, 62], [1252, 129, 119, 56, 68]]}, "k": 0.5882, "src": "@@anh/VQ_ANH/nv_dan_hon_nha_src.webp@@"}, "vo_dien": {"m": {"idle": [[0, 0, 51, 134, 19], [53, 0, 52, 133, 19], [107, 0, 52, 132, 19], [161, 0, 52, 130, 20]], "hit": [[215, 0, 96, 124, 25], [313, 0, 102, 121, 27]], "run": [[417, 0, 97, 119, 83], [516, 0, 88, 118, 21], [606, 0, 100, 118, 86], [708, 0, 84, 121, 34], [794, 0, 90, 120, 8], [886, 0, 103, 118, 19]], "attack": [[991, 0, 87, 101, 28], [1080, 0, 136, 130, 50], [1218, 0, 132, 128, 23], [1352, 0, 65, 117, 12], [1419, 0, 82, 94, 47], [1503, 0, 65, 128, 19]], "death": [[0, 136, 66, 128, 19], [68, 136, 78, 96, 38], [148, 136, 131, 74, 87], [281, 136, 127, 55, 76], [410, 136, 122, 46, 69]]}, "k": 0.5882, "src": "@@anh/VQ_ANH/nv_vo_dien_src.webp@@"}, "phap_quan": {"m": {"idle": [[0, 0, 83, 156, 28], [85, 0, 83, 156, 28], [170, 0, 83, 156, 28], [255, 0, 83, 156, 28]], "hit": [[340, 0, 97, 147, 45], [439, 0, 90, 141, 35]], "run": [[531, 0, 90, 155, 33], [623, 0, 93, 156, 37], [718, 0, 96, 154, 40], [816, 0, 94, 154, 38], [912, 0, 96, 155, 39], [1010, 0, 93, 154, 36]], "attack": [[1105, 0, 88, 156, 29], [1195, 0, 84, 156, 28], [1281, 0, 106, 153, 47], [1389, 0, 109, 148, 39], [0, 158, 139, 147, 43], [141, 158, 85, 156, 28]], "death": [[228, 158, 111, 146, 32], [341, 158, 95, 110, 42], [438, 158, 140, 65, 65], [580, 158, 151, 59, 94], [733, 158, 152, 45, 93]]}, "k": 0.6667, "src": "@@anh/VQ_ANH/nv_phap_quan_src.webp@@"}, "manh_ba": {"m": {"idle": [[0, 0, 94, 219, 37], [96, 0, 95, 221, 37], [193, 0, 94, 218, 36], [289, 0, 91, 213, 35]]}, "k": 0.3846, "src": "@@anh/VQ_ANH/nv_manh_ba_src.webp@@"}}, "vat": {"quan": "@@anh/VQ_ANH/vat_quan.webp@@", "ngai": "@@anh/VQ_ANH/vat_ngai.webp@@", "bia": "@@anh/VQ_ANH/vat_bia.webp@@", "den": "@@anh/VQ_ANH/vat_den.webp@@", "cau": "@@anh/VQ_ANH/vat_cau.webp@@"}, "dat": {"g": "@@anh/VQ_ANH/dat_g.webp@@", "gs": 4, "c": "rgb(18,25,32)", "p": "@@anh/VQ_ANH/dat_p.webp@@", "ps": 5, "l": "@@anh/VQ_ANH/dat_l.webp@@"}, "icon": {"hon_don_manh": "@@anh/VQ_ANH/icon_hon_don_manh.webp@@"}, "fx_hon": {"src": "@@anh/VQ_ANH/fx_hon_src.webp@@", "o": 220}, "fx_vuong": {"src": "@@anh/VQ_ANH/fx_vuong_src.webp@@", "o": 220}, "nen": "@@anh/VQ_ANH/nen.webp@@"};
