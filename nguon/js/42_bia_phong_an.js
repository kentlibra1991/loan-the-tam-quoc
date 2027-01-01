/*BIA_BAT_DAU*/
// ===== v6.38: BIA PHONG ẤN (gọi boss) và PHÂN GIẢI TRONG TÚI =====
// Boss khu vực không tự ra nữa. Đứng cạnh bia, giữ nút NÓI (phím E) BIA_LUAT.boc giây để bóc bùa. Thêm map: thêm một dòng vào BIA.
var BIA={2:{x:985,mau:"#c98cff",toi:"#3a2a4c"},3:{x:2128,mau:"#ff9a4a",toi:"#4a3020"}};BIA[XB_MAP]={x:1950,mau:"#ff6a4a",toi:"#46242a"};
var BIA_LUAT={boc:1.5,ban:46,xa:200,troi:.9,doTi:10,doHp:1.5,doDmg:1.2,autoHp:.6}; // doTi: cứ 1 trong 10 lượt là bùa đỏ
var bia={t:0,ngon:null,hp:0,cho:0,map:-1,bay:0,bayDo:false,autoT:0,bao:{}},biaMoc={bia:true,hp:1,x:0,y:420,w:0,h:0};
function biaCo(){return !pb&&!bmHt&&bossMapActive()&&BIA[currentMap]||null}
function biaSan(){return !!biaCo()&&choBoss()<=0&&(!boss||boss.dead)}
function biaGan(){var b=biaCo();return !!b&&!player.dead&&player.ground&&player.y+player.h>412&&Math.abs(player.x+player.w/2-b.x)<=BIA_LUAT.ban}
function biaDo(){var h=khoHa(currentMap),n=(h[0]||0)+(h[1]||0)+(h[2]||0);return n>0&&((n*2654435761+currentMap*97)>>>0)%BIA_LUAT.doTi===0} // tính từ số lần đã hạ nên tải lại game không đổi được
function biaChu(nut){
 if(biaSan())return "GIỮ "+(CAM_UNG?"NÓI":"E")+" · BÓC "+(biaDo()?"BÙA ĐỎ":"BÙA")+" GỌI BOSS";
 return choBoss()>0?"Bùa mới sau "+dongHo(choBoss()):"Bia đã nứt · boss đang ở ngoài";
}
function goiBoss(){ // làm mới bãi quái không được xóa boss đang đánh dở
 if(boss&&!boss.dead&&boss.hp>0&&boss.bia===currentMap&&boss.kho===khoSo()&&bossMapActive()){updateBossHud();return}
 boss=null;bossDefeated=false;updateBossHud();
}
var _spB=spawnBoss;spawnBoss=function(){_spB();if(boss)boss.bia=currentMap};
function biaGoi(tuAuto){
 var b=biaCo(),d=biaDo()&&!tuAuto,c=player.x+player.w/2,phia=b.x>map().width-420?-1:b.x<420?1:c<b.x?1:-1;
 bia.t=0;bia.bay=1.1;bia.bayDo=biaDo();spawnBoss();if(!boss)return;
 boss.x=b.x+phia*BIA_LUAT.xa-boss.w/2;boss.face=-phia;boss.troi=BIA_LUAT.troi;boss.attackTimer=2.2;
 if(d){boss.doBua=true;boss.hp=boss.max=Math.round(boss.max*BIA_LUAT.doHp);boss.damage*=BIA_LUAT.doDmg;showBossNotice("BÙA ĐỎ! "+boss.name+" CUỒNG NỘ · GẤP ĐÔI MẢNH")}
 shakePower=Math.max(shakePower,16);playSfx("no");updateBossHud();
 spawnParticles(b.x,370,"#ffe08a",20,160);spawnParticles(boss.x+boss.w/2,414,BIA[currentMap].mau,34,220);
}
function biaTick(dt){
 if(boss&&boss.troi>0){boss.troi=Math.max(0,boss.troi-dt);if(Math.random()<.5)spawnParticles(boss.x+boss.w/2+(Math.random()-.5)*80,416,"#a08a70",2,110)}
 if(bia.bay>0)bia.bay-=dt;if(bia.autoT>0)bia.autoT-=dt;
 var b=biaCo();if(!b){bia.t=0;bia.map=-1;return}
 if(boss&&boss.dead&&choBoss()<=0){boss=null;bossDefeated=false;updateBossHud()}
 if(bia.map!==currentMap){bia.map=currentMap;bia.cho=0;bia.t=0;
  if(!bia.bao[currentMap]&&biaSan()&&!autoCombat){bia.bao[currentMap]=1;later(2.2,function(){if(biaSan())showToast(currentBossDef().ten+" bị nhốt trong Bia Phong Ấn · tới bia, giữ "+(CAM_UNG?"NÓI":"phím E")+" để bóc bùa")})}}
 if(bia.cho>0&&choBoss()<=0&&biaSan()&&!autoCombat)showToast("Bia Phong Ấn đã có bùa mới"+(biaDo()?" · lần này là BÙA ĐỎ":""));
 bia.cho=choBoss();
 var auto=bia.autoT>0,giu=auto||keys.KeyE||bia.ngon!==null,mat=bia.hp-player.hp;bia.hp=player.hp;
 if(!(giu&&biaSan()&&biaGan()&&!dialogOpen&&!nearestNpc())){bia.t=Math.max(0,bia.t-dt*3);return}
 if(bia.t>0&&(player.hitStun>0||mat>player.maxHp*.02)){bia.t=0;bia.ngon=null;if(!auto)showToast("Bị đánh trúng · phải bóc lại từ đầu");return}
 if(!auto&&(touchDir||keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight||player.atk>0||player.dodgeTime>0)){bia.t=0;return}
 player.vx=0;player.face=b.x>=player.x+player.w/2?1:-1;
 if(!(bia.t>0))playSfx("khoa");
 bia.t+=dt;if(Math.random()<.35)spawnParticles(b.x+(Math.random()-.5)*22,350+Math.random()*30,biaDo()?"#ff5a4a":"#ffd86a",2,70);
 if(bia.t>=BIA_LUAT.boc)biaGoi(auto);
}
var _khB=khoTick;khoTick=function(dt){_khB(dt);biaTick(dt)};
(function(){ // ngón tay đang giữ nút NÓI
 var n=el("interact");n.addEventListener("pointerdown",function(e){bia.ngon=e.pointerId});
 ["pointerup","pointercancel"].forEach(function(k){window.addEventListener(k,function(e){if(e.pointerId===bia.ngon)bia.ngon=null},true)});
 window.addEventListener("blur",function(){bia.ngon=null;keys.KeyE=false});
})();
var _itB=interact;interact=function(){
 if(!dialogOpen&&!nearestNpc()&&!nearestPortal()&&biaGan()){if(!biaSan())showToast(choBoss()>0?"Bia Phong Ấn sẽ có bùa mới sau "+dongHo(choBoss()):"Boss đã ra khỏi bia rồi");return}
 _itB();
};

// ----- Auto: dọn hết quái rồi mới bóc bùa, đủ máu mới làm -----
function autoBiaCan(){return autoCombat&&!farmPrefs.boQua&&biaSan()&&!player.dead&&player.hp>=player.maxHp*BIA_LUAT.autoHp&&(farmPrefs.mode!=="area"||!autoArea||BIA[currentMap].x>=autoArea.x[0]&&BIA[currentMap].x<autoArea.x[1])}
var _fsB=farmScan;farmScan=function(){var r=_fsB();if(r.clear&&autoBiaCan())r.clear=false;return r};
var _ftB=findAutoTarget;findAutoTarget=function(){var t=_ftB();if(!t&&autoBiaCan()){biaMoc.x=BIA[currentMap].x;t={kind:"bia",ref:biaMoc,x:biaMoc.x,y:420}}return t};
function biaAuto(){
 var c=player.x+player.w/2,x=BIA[currentMap]?BIA[currentMap].x:c;
 if(player.climbing||!player.ground||player.y+player.h<412||Math.abs(x-c)>30)return autoGo(x,420);
 bia.autoT=.12;return 0;
}
var _ghB=bossGhiChu;bossGhiChu=function(){return (boss&&boss.doBua?" · BÙA ĐỎ":"")+_ghB()};

// ----- Nhiệm vụ: ghi rõ phải bóc bùa, có mũi tên chỉ về phía bia -----
QUESTS.forEach(function(q){q.goals.forEach(function(g){if(g.k==="boss"&&BIA[g.map])g.label="Bóc bùa ở Bia Phong Ấn, "+g.label.charAt(0).toLowerCase()+g.label.slice(1)})});
function biaViec(){
 if(danhHieu.nhan){var m=dhMoc(danhHieu.nhan-1);if(m&&m.boss===currentMap)return true}
 return QUESTS.some(function(q){return questStatus(q.id)==="active"&&q.goals.some(function(g,i){return g.k==="boss"&&g.map===currentMap&&questState[q.id].c[i]<g.n&&(!g.kho||khoSo()>=g.kho)})});
}

// ----- Vẽ -----
function veLaBua(x,y,w,h,do_,gio,lat){ // lá bùa giấy, (x,y) là mép trên; lat 0..1: đã bóc được bao nhiêu
 var i,n=8,k;ctx.save();ctx.translate(x,y);
 for(i=0;i<n;i++){k=i/n;var cong=Math.max(0,k-(1-lat))*2.2,dx=gio*k*k*5+cong*cong*13,dy=k*h-cong*h*.62;
  rect(dx-w/2,dy,w,h/n+1.4,do_?(i%2?"#c22a22":"#cf352b"):(i%2?"#efc84a":"#f6d560"));
  rect(dx-w/2,dy,1.5,h/n+1.4,do_?"#7c1210":"#b98a22");rect(dx+w/2-1.5,dy,1.5,h/n+1.4,do_?"#7c1210":"#b98a22")}
 if(lat<.4){ctx.strokeStyle=do_?"#ffe08a":"#b01f1a";ctx.lineWidth=1.8;ctx.lineCap="round";ctx.beginPath();
  var q=h/44;ctx.moveTo(-5,5*q);ctx.lineTo(5,5*q);ctx.moveTo(0,3*q);ctx.lineTo(0,12*q);ctx.moveTo(-5,10*q);ctx.lineTo(5,10*q);ctx.moveTo(-4,15*q);ctx.lineTo(4,15*q);ctx.lineTo(-3,21*q);ctx.lineTo(4,21*q);
  ctx.moveTo(1,24*q);ctx.bezierCurveTo(-7,27*q,8,30*q,0,33*q);ctx.bezierCurveTo(-6,35*q,5,37*q,1,41*q);ctx.stroke()}
 ctx.restore();
}
function veBia(base){
 var b=biaCo();if(!b)return;var t=performance.now()/1000,x=b.x,san=biaSan(),song=!!boss&&!boss.dead,cho=choBoss(),do_=biaDo(),gan=biaGan(),k=Math.min(1,bia.t/BIA_LUAT.boc),i;
 if(san&&biaViec()&&(x<camera+30||x>camera+W-30)){ // mũi tên ở mép màn hình
  var d=x<camera+30?-1:1,ax=d<0?camera+26:camera+W-26,ay=base-104+Math.sin(t*4)*3;ctx.save();ctx.fillStyle="#ffd23f";ctx.strokeStyle="#2a140d";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ax+d*14,ay);ctx.lineTo(ax-d*4,ay-12);ctx.lineTo(ax-d*4,ay+12);ctx.closePath();ctx.stroke();ctx.fill();
  ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign=d<0?"left":"right";ctx.strokeText("Bia Phong Ấn",ax-d*10,ay-18);ctx.fillText("Bia Phong Ấn",ax-d*10,ay-18);ctx.restore()}
 if(x<camera-110||x>camera+W+110)return;
 ctx.save();var rung=k>0?Math.sin(t*60)*k*1.6:0;ctx.translate(x+rung,base);
 ctx.fillStyle="rgba(0,0,0,.34)";ctx.beginPath();ctx.ellipse(0,0,46,7,0,0,Math.PI*2);ctx.fill();
 if(san||song){var g=ctx.createRadialGradient(0,-50,6,0,-50,78),m=song?"255,70,40":do_?"255,60,50":"255,205,90",a=song?.34:.2+.08*Math.sin(t*2.4)+k*.35;g.addColorStop(0,"rgba("+m+","+a+")");g.addColorStop(1,"rgba("+m+",0)");ctx.fillStyle=g;ctx.fillRect(-80,-130,160,132)}
 // bệ ba bậc
 rect(-40,-8,80,8,"#2c2a33");rect(-39,-8,78,2,"#5d5a68");rect(-33,-15,66,7,"#383641");rect(-32,-15,64,2,"#6a6776");rect(-27,-21,54,6,"#43404d");rect(-26,-21,52,2,"#767386");
 // thân bia
 rect(-21,-96,42,75,"#24222b");rect(-19,-95,38,74,"#66626f");rect(-19,-95,5,74,"#87839180");rect(13,-95,6,74,"#4a4753");rect(-14,-90,28,66,"#4d4957");rect(-14,-90,28,2,"#2e2b35");rect(-14,-90,2,66,"#36333e");
 // mái bia cong
 ctx.fillStyle="#24222b";ctx.beginPath();ctx.moveTo(-31,-94);ctx.quadraticCurveTo(-21,-99,-17,-111);ctx.quadraticCurveTo(0,-121,17,-111);ctx.quadraticCurveTo(21,-99,31,-94);ctx.lineTo(27,-90);ctx.lineTo(-27,-90);ctx.fill();
 ctx.fillStyle="#6f6b7b";ctx.beginPath();ctx.moveTo(-26,-95);ctx.quadraticCurveTo(-18,-99,-14,-109);ctx.quadraticCurveTo(0,-117,14,-109);ctx.quadraticCurveTo(18,-99,26,-95);ctx.fill();rect(-26,-95,52,2,"#8f8b9c");rect(-4,-109,8,8,b.toi);rect(-2,-107,4,4,b.mau);
 // rêu và sứt mẻ
 [[-19,-30,7,3],[-17,-34,4,4],[10,-24,9,3],[-26,-17,9,2],[14,-88,5,3]].forEach(function(r){rect(r[0],r[1],r[2],r[3],"#5e7447")});rect(16,-60,3,5,"#24222b");rect(-19,-74,2,6,"#24222b");
 // chữ khắc hai bên
 ctx.globalAlpha=san?.55+.25*Math.sin(t*2):.35;for(i=0;i<5;i++){rect(-12,-84+i*12,4,6,b.mau);rect(8,-84+i*12,4,6,b.mau);rect(-11,-82+i*12,2,2,"#2e2b35");rect(9,-80+i*12,2,2,"#2e2b35")}ctx.globalAlpha=1;
 // vết nứt: sáng khi boss đang ở ngoài, liền dần khi chờ bùa mới
 var nut=song?1:cho>0?Math.max(.12,Math.min(1,cho/BOSS_HOI)):0;
 if(nut>0){ctx.globalAlpha=nut;ctx.lineJoin="round";[["#120d14",4.5],[song?"#ff7a3a":"#2a2430",song?1.8:1]].forEach(function(s){ctx.strokeStyle=s[0];ctx.lineWidth=s[1];if(song&&s[1]<2){ctx.shadowColor="#ff5a2a";ctx.shadowBlur=10}
  ctx.beginPath();ctx.moveTo(3,-108);ctx.lineTo(-5,-88);ctx.lineTo(4,-72);ctx.lineTo(-7,-54);ctx.lineTo(5,-40);ctx.lineTo(-2,-21);ctx.moveTo(4,-72);ctx.lineTo(16,-64);ctx.moveTo(-7,-54);ctx.lineTo(-18,-46);ctx.stroke()});ctx.shadowBlur=0;ctx.globalAlpha=1}
 if(san){ // xích và lá bùa
  ctx.strokeStyle="#8d8f99";ctx.lineWidth=2;for(i=0;i<9;i++){var q=i/8;[[-23+q*46,-80+Math.sin(q*3.14)*9],[-23+q*46,-38+Math.sin(q*3.14)*7]].forEach(function(p){ctx.beginPath();ctx.ellipse(p[0],p[1],3.6,i%2?1.4:2.5,0,0,Math.PI*2);ctx.stroke()})}
  var gio=Math.sin(t*1.9);veLaBua(-14,-78,9,24,do_,gio*.6,0);veLaBua(14,-76,9,24,do_,gio*.7,0);veLaBua(0,-86,17,46,do_,gio,k);
 }
 if(bia.bay>0){var e=1-bia.bay/1.1;ctx.globalAlpha=1-e;ctx.save();ctx.translate(e*46,-70-e*70);ctx.rotate(e*5);veLaBua(0,-22,17,46,bia.bayDo,1,0);ctx.restore();ctx.globalAlpha=1}
 if(k>0){rect(-32,-134,64,8,"#101a26");rect(-31,-133,62*k,6,do_?"#ff5a4a":"#ffd23f")}
 ctx.textAlign="center";ctx.strokeStyle="#1b1216";ctx.lineWidth=3;ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle=san?(do_?"#ff9a8a":gan?"#ffe07a":"#fff0c0"):"#b9b6c2";
 var chu=san?(do_?"Bia Phong Ấn · BÙA ĐỎ":"Bia Phong Ấn"):cho>0?"Bùa mới sau "+dongHo(cho):"Bia Phong Ấn";ctx.strokeText(chu,0,-122);ctx.fillText(chu,0,-122);
 if(san&&!k&&biaViec()){ctx.font="bold 24px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe07a";var y=-138-Math.abs(Math.sin(t*3.3))*5;ctx.strokeText("!",0,y);ctx.fillText("!",0,y)}
 ctx.restore();
}
var _dpB=drawPortals;drawPortals=function(base){veBia(base);_dpB(base)};

// ----- Phân giải ngay trong túi. Số đá, món được phân giải: dùng chung daCua với Thợ rèn -----
var pgMuc={1:true,2:true}; // phẩm chất đang chọn: mặc định Hiếm và Tinh Anh
function pgHop(){var h=el("pgHang");if(!h){h=mk("div");h.id="pgHang";el("quickSellSummary").parentNode.insertBefore(h,el("quickSellSummary"))}return h}
var _htB=hoiTui;hoiTui=function(a,b,c){pgHop().style.display="none";el("quickSellConfirmBtn").disabled=false;_htB(a,b,c)};
function pgDa(l){return l.reduce(function(s,it){return s+daCua(it)},0)}
function pgCanh(l){var n=l.filter(isUpgrade).length;return n?"\n⚠ Trong đó có "+n+" món mạnh hơn đồ đang mặc.":""}
function pgMot(){
 var it=inventory[selectedItem],d=daCua(it);if(!d)return;
 if((Number(it.rarity)||0)<3&&!isUpgrade(it)){pgLam([it]);return}
 pendingQuickSale={pg:true,items:[it]};hoiTui("🔨 PHÂN GIẢI",it.name+" ("+rarityNames[it.rarity]+") sẽ thành "+d+" Đá Cường Hóa. Không hoàn tác được."+pgCanh([it]),"PHÂN GIẢI · +"+d+" ĐÁ");
}
function pgNhieu(){
 var ds=inventory.filter(function(it){return daCua(it)>0});
 if(!ds.length){showToast("Trong túi không có món nào phân giải được");return}
 var l=ds.filter(function(it){return pgMuc[it.rarity]}),da=pgDa(l);
 pendingQuickSale={pg:true,items:l};
 hoiTui("🔨 PHÂN GIẢI HÀNG LOẠT",(l.length?l.length+" món sẽ thành "+da+" Đá Cường Hóa. Không hoàn tác được."+pgCanh(l):"Chọn ít nhất một phẩm chất.")+"\nĐồ khóa, yêu thích, đã cường hóa, Hoàng Kim và đồ Thường được giữ lại.",l.length?"PHÂN GIẢI · +"+da+" ĐÁ":"PHÂN GIẢI");
 el("quickSellConfirmBtn").disabled=!l.length;
 var h=pgHop();h.innerHTML="";h.style.display="flex";
 [1,2,3,4].forEach(function(r){var n=ds.filter(function(it){return Number(it.rarity)===r}).length,b=mk("button",pgMuc[r]&&n?"on":"",(pgMuc[r]&&n?"✔ ":"")+rarityNames[r]+" ("+n+")");b.type="button";b.disabled=!n;b.style.color=rarityColors[r];b.setAttribute("aria-pressed",!!(pgMuc[r]&&n));b.onclick=function(){pgMuc[r]=!pgMuc[r];pgNhieu()};h.appendChild(b)});
}
function pgLam(l){
 l=l.filter(function(it){return inventory.indexOf(it)>=0&&daCua(it)>0});if(!l.length){showToast("Không còn món nào phân giải được");return}
 var da=pgDa(l);inventory=inventory.filter(function(it){return l.indexOf(it)<0});enhancementStones+=da;bagFullNotified=false;selectedItem=-1;selectedEquip="";
 playSfx("hit");langLuu();renderInventory();showToast("Đã phân giải "+l.length+" món · +"+da+" Đá Cường Hóa");
}
var _cqB=confirmQuickSell;confirmQuickSell=function(){if(pendingQuickSale&&pendingQuickSale.pg){var l=pendingQuickSale.items;closeQuickSell();pgLam(l);return}_cqB()};
el("quickSellConfirmBtn").onclick=function(){confirmQuickSell()};
(function(){var b=mk("button","","🔨 PHÂN GIẢI");b.type="button";b.id="bagPgBtn";b.onclick=pgNhieu;el("bagSellAllBtn").parentNode.insertBefore(b,el("bagSellAllBtn"));
 var s=mk("style");s.textContent="html #menuPaneBag #bagQuickTools{grid-template-columns:repeat(5,minmax(0,1fr))}#menuPaneBag #bagPgBtn{background:#2b4a63!important;border-color:#8fc7e8!important}#pgHang{display:none;flex-wrap:wrap;gap:6px;margin-bottom:10px}#pgHang button{flex:1 1 40%;min-height:42px;padding:6px;font-weight:800;font-size:13px;opacity:.75;background:#22303f}#pgHang button.on{opacity:1;background:#3d5268;box-shadow:inset 0 0 0 2px #ffd98a}#pgHang button:disabled{opacity:.35}#quickSellConfirmBtn:disabled{opacity:.45}@media (max-width:600px),(orientation:portrait) and (pointer:coarse){html #menuPaneBag #bagQuickTools{grid-template-columns:repeat(6,minmax(0,1fr))}#bagQuickTools button{grid-column:span 2}#bagQuickTools button:nth-child(n+4){grid-column:span 3}}";document.head.appendChild(s)})();
/*BIA_HET*/
