// ===== HẾT GÓI MỞ RỘNG QUÁI v5.66 =====








var autoFarmZoneInfo=[
 {id:0,name:'ĐÀO NGUYÊN',min:1,max:10,desc:'Khu vực · ĐÀO NGUYÊN'},
 {id:1,name:'TRÁC QUẬN',min:8,max:25,desc:'Khu vực · TRÁC QUẬN'},
 {id:2,name:'HẮC PHONG ĐỘNG',min:20,max:60,desc:'Khu vực · HẮC PHONG ĐỘNG'},
 {id:3,name:'QUAN ĐỘ CHIẾN TRƯỜNG',min:35,max:50,desc:'Khu vực · QUAN ĐỘ CHIẾN TRƯỜNG'},
 {id:4,name:'HỨA XƯƠNG CỔ THÀNH',min:13,max:28,desc:'Khu vực · HỨA XƯƠNG CỔ THÀNH'},
 {id:5,name:'HỔ LAO QUAN',min:16,max:32,desc:'Khu vực · HỔ LAO QUAN'},
 {id:6,name:'U MINH TRÚC LÂM',min:25,max:40,desc:'Khu vực · U MINH TRÚC LÂM'},
 {id:7,name:'TẦN LĂNG CẤM ĐỊA',min:28,max:43,desc:'Khu vực · TẦN LĂNG CẤM ĐỊA'},
 {id:8,name:'XÍCH VIÊM SƠN',min:32,max:47,desc:'Khu vực · XÍCH VIÊM SƠN'},
 {id:9,name:'GIANG LĂNG THỦY THÀNH',min:40,max:55,desc:'Khu vực · GIANG LĂNG THỦY THÀNH'},
 {id:10,name:'XÍCH BÍCH HỎA HẢI',min:43,max:58,desc:'Khu vực · XÍCH BÍCH HỎA HẢI'},
 {id:11,name:'LƯ SƠN TIÊN CẢNH',min:46,max:60,desc:'Khu vực · LƯ SƠN TIÊN CẢNH'},
 {id:12,name:'LẠC DƯƠNG PHẾ ĐÔ',min:55,max:65,desc:'Khu vực · LẠC DƯƠNG PHẾ ĐÔ'},
 {id:13,name:'VẠN QUỶ UYÊN',min:60,max:68,desc:'Khu vực · VẠN QUỶ UYÊN'},
 {id:14,name:'THIÊN MÔN CẤM VỰC',min:65,max:70,desc:'Khu vực · THIÊN MÔN CẤM VỰC'}
];











function bindControls(){
 window.addEventListener("keydown",function(e){keys[e.code]=true;if(["Space","ArrowLeft","ArrowRight","ArrowUp"].indexOf(e.code)>=0)e.preventDefault();if(e.code==="Space"||e.code==="ArrowUp"||e.code==="KeyW")jump();if(e.code==="KeyJ"||e.code==="KeyZ")attack();if(e.code==="KeyK")dodge();if(e.code==="KeyE")interact();if(!e.repeat&&/^Digit[1-4]$/.test(e.code))bamKyNang(Number(e.code.slice(5))-1);if(!e.repeat&&e.code==="KeyQ")doiTrangKyNang();if(!e.repeat&&(e.code==="Digit5"||e.code==="Digit6"))uongBinh(e.code==="Digit5"?"hp":"mp");if(e.code==="KeyR")respawn();if(e.code==="KeyH"&&!e.repeat)startRecall();if(e.code==="F3"){debug=!debug;el("debug").style.display=debug?"block":"none"}});
 window.addEventListener("keyup",function(e){keys[e.code]=false});
 nhan(el("jump"),jump);nhan(el("attack"),attack);nhan(el("dodge"),dodge);nhan(el("interact"),interact);
 nhanGiu(el("attack"),function(){attackHeld=true},function(){attackHeld=false});
 nhanGiu(el("guard"),function(){guardHeld=true},function(){guardHeld=false});
 el("guard").addEventListener("touchstart",function(e){if(e.cancelable)e.preventDefault()},{passive:false});
 var autoBtn=document.createElement("button");autoBtn.id="autoCombatBtn";autoBtn.type="button";autoBtn.textContent="AUTO: TẮT";
 autoBtn.style.cssText="position:fixed;left:14px;bottom:18px;z-index:90;padding:10px 15px;border:2px solid #8294a8;border-radius:12px;background:linear-gradient(#4c5c70,#26384c);color:#fff2c9;font-weight:900;font-size:13px;letter-spacing:.3px;box-shadow:0 3px 10px #0008;touch-action:manipulation";
 nhan(autoBtn,function(){setAutoCombat(!autoCombat)});el("autoCot").appendChild(autoBtn);
 createAutoFarmPanel();
 for(var o=0;o<SKILL_TRANG;o++)(function(i){nhan(el("skill"+(i+1)),function(){if(skillSlots[skillTrang*SKILL_TRANG+i])bamKyNang(i);else el("skillToggle").click()})})(o);
 nhan(el("skillTrang"),doiTrangKyNang);
 el("skillToggle").onclick=function(){el("gameMenuToggle").click();selectGameMenuTab("skills")};
 el("skillClose").onclick=function(){el("skillPanel").style.display="none"};

// Unified character hub: reuse the existing functional panels inside three tabs.
var menuChar=el("charPanel"),menuSkills=el("skillPanel"),menuBag=el("inventory");
el("menuPaneCharacter").appendChild(menuChar);
el("menuPaneSkills").appendChild(menuSkills);
el("menuPaneBag").appendChild(menuBag);
["monPop","boPop","quickSellConfirm"].forEach(function(id){el("gameMenuWindow").appendChild(el(id))}); // phủ cả bảng Thiết Lập nên không trôi theo danh sách đang cuộn
menuChar.style.display="block";menuSkills.style.display="block";menuBag.style.display="flex";
function closeGameMenu(){closeQuickSell();selectedItem=-1;selectedEquip="";el("monPop").style.display=el("boPop").style.display="none";el("gameMenuOverlay").style.display="none"}
function selectGameMenuTab(name){
 selectedItem=-1;selectedEquip="";el("monPop").style.display=el("boPop").style.display="none";closeQuickSell(); // hộp xác nhận bỏ dở không được hiện lại khi mở bảng lần sau
 document.querySelectorAll(".gameMenuTab").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-menu-tab")===name)});
 document.querySelectorAll(".gameMenuPane").forEach(function(p){p.classList.toggle("active",p.id==="menuPane"+name.charAt(0).toUpperCase()+name.slice(1))});
 if(name==="character")updateCharacterUI();
 if(name==="skills")renderSkills();
 if(name==="bag")renderInventory();
 if(name==="quest")renderQuestBook();
 if(name==="farm"){updateAutoFarmZoneUI();updateAutoFarmStatsUI()}
 if(name==="ui")buildUiPane();
 if(name==="companion")moTabDongHanh();
 var on=document.querySelector(".gameMenuTab.active");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest",inline:"center"});
}
document.querySelectorAll(".gameMenuTab").forEach(function(b){b.onclick=function(){selectGameMenuTab(b.getAttribute("data-menu-tab"))}});
el("gameMenuToggle").onclick=function(){el("gameMenuOverlay").style.display="flex";selectGameMenuTab("character")};
el("gameMenuClose").onclick=closeGameMenu;
el("gameMenuOverlay").addEventListener("click",function(e){if(e.target===el("gameMenuOverlay"))closeGameMenu()});
// Legacy close controls now close the shared menu instead of hiding an individual pane.
el("charClose").onclick=closeGameMenu;
el("skillClose").onclick=closeGameMenu;

 el("dungeonToggle").onclick=function(){var p=PORTALS[1][1];if(currentMap===1&&Math.abs(player.x-p.x)<130)usePortal(p);else showToast("Hãy đến cổng Hắc Phong Động ở phía đông Trác Quận.")};
 el("recallBtn").onclick=startRecall;el("recallBtn2").onclick=function(){el("gameMenuClose").click();startRecall()};
 ganCan();
 var phu=el("phuBtn"),nav=el("navRow");
 if(CAM_UNG){document.body.appendChild(nav);nav.addEventListener("click",function(){moPhu(false)})} // máy cảm ứng: các nút phụ nằm trong menu ☰
 function moPhu(mo){nav.classList.toggle("mo",mo);phu.setAttribute("aria-expanded",mo)}
 phu.onclick=function(){moPhu(!nav.classList.contains("mo"))};
 nhanCham(phu,true);nhanCham(el("gameMenuToggle"),true);
 Array.prototype.forEach.call(nav.querySelectorAll("button"),function(b){nhanCham(b)});
 ["questBody","questBookBtn","dungeonToggle","mnO"].forEach(function(id){nhanCham(el(id))});
 if(window.visualViewport)["resize","scroll"].forEach(function(ev){visualViewport.addEventListener(ev,chinhKhung)});
 ["orientationchange","focusout","pageshow"].forEach(function(ev){window.addEventListener(ev,function(){setTimeout(chinhKhung,80);setTimeout(chinhKhung,500)})});
 window.addEventListener("pointerdown",function(e){if(!e.target.closest||!e.target.closest("#navRow,#phuBtn"))moPhu(false)},true);
}
var CAM_UNG=matchMedia("(pointer:coarse)").matches;
// Cần điều khiển. Nổi: chạm đâu trong vùng dưới bên cần thì tâm cần nhảy tới ngón tay. Cố định: phải chạm đúng vòng.
function ganCan(){
 var pad=el("pad"),knob=el("knob"),id=null,tamX=0,tamY=0,lim=34,cham=null;
 function keo(e){
  var dx=e.clientX-tamX,dy=e.clientY-tamY,len=Math.hypot(dx,dy);if(len>lim){dx=dx/len*lim;dy=dy/len*lim}
  knob.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))";touchDir=Math.abs(dx)<8?0:(dx>0?1:-1);touchV=Math.abs(dy)<10?0:(dy>0?1:-1);
 }
 function batDau(e,noi){
  id=e.pointerId;pad.style.translate="";var r=pad.getBoundingClientRect(),b=r.width/2;tamX=r.left+b;tamY=r.top+b;lim=b*.72;
  if(noi){var x=Math.max(b+4,Math.min(innerWidth-b-4,e.clientX)),y=Math.min(innerHeight-b-4,e.clientY);pad.style.translate=(x-tamX)+"px "+(y-tamY)+"px";tamX=x;tamY=y}
  pad.classList.add("dang");keo(e);
 }
 function tha(e){
  if(id===null||e&&e.pointerId!==undefined&&e.pointerId!==id)return;
  id=null;touchDir=0;touchV=0;knob.style.transform="translate(-50%,-50%)";pad.style.translate="";pad.classList.remove("dang");
  if(e&&e.type==="pointerup"&&cham&&performance.now()-cham.luc<300&&Math.hypot(e.clientX-cham.x,e.clientY-cham.y)<10)tapVillage(e); // chạm nhanh vẫn là chạm NPC
  cham=null;
 }
 pad.addEventListener("pointerdown",function(e){if(id!==null||e.button)return;try{pad.setPointerCapture(e.pointerId)}catch(x){}batDau(e,uiPrefs.canNoi&&e.pointerType!=="mouse")});
 canvas.addEventListener("pointerdown",function(e){
  if(!uiPrefs.canNoi||e.pointerType==="mouse"||id!==null||dialogOpen||player.dead||!trongVungCan(e)){tapVillage(e);return}
  try{canvas.setPointerCapture(e.pointerId)}catch(x){}cham={x:e.clientX,y:e.clientY,luc:performance.now()};batDau(e,true);
 });
 window.addEventListener("pointermove",function(e){if(id!==null&&e.pointerId===id)keo(e)});
 ["pointerup","pointercancel"].forEach(function(ev){window.addEventListener(ev,tha)});window.addEventListener("blur",tha);
}
function trongVungCan(e){return e.clientY>innerHeight*.4&&(uiPrefs.swap?e.clientX>innerWidth*.55:e.clientX<innerWidth*.45)}
function jump(){if(!dialogOpen&&!player.dead&&player.ground&&!player.climbing){player.vy=-390;player.ground=false;playSfx("jump")}}
function dodge(){
 if(dialogOpen||player.dead||player.dodgeTime>0||player.dodgeCooldown>0||player.blocking||player.skillCast||player.climbing)return;
 var d=touchDir||(keys.KeyA||keys.ArrowLeft?-1:keys.KeyD||keys.ArrowRight?1:player.face||1);
 player.face=d;player.dodgeDir=d;player.dodgeTime=.22;player.dodgeCooldown=1.15;
 player.inv=Math.max(player.inv||0,.25);player.vx=d*520;player.vy=Math.min(player.vy||0,-24);
 player.atk=0;player.attackResolved=true;player.comboWindow=0;ddHuy();
 spawnParticles(player.x+player.w/2,player.y+player.h*.72,"#b9e8ff",9,105);
 playSfx("dodge");
}
function attack(){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast)return;
 if(!player.comboWindow||player.comboWindow<=0)player.comboIndex=0;
 player.comboIndex=((player.comboIndex||0)%3)+1;player.comboWindow=.62;
 player.attackStage=player.comboIndex;player.atk=.34;player.cd=player.comboIndex===3?.48:.29;
 player.attackResolved=false;player.attackFacing=player.face||1;pheRaDon();dkRa(player.attackStage);
 ddRaDon(player.attackStage,player.attackFacing,attackSpeed());if(hacLongActive())vfx("hlClaw",player.x+player.w/2,player.y+player.h/2,.26,{face:player.attackFacing});
 playSfx(player.attackStage===3?"swing3":"swing");
}
function addRegionalImpactVfx(x,y){
 var id=currentMap===VILLAGE_MAP?0:currentMap;
 var warm=id===0||id===3||id===8||id===10||id===12;
 var cool=id===1||id===4||id===5||id===9||id===11||id===14;
 var color=warm?"#ffc16a":cool?"#8cddff":"#d6aaff";
 var life=.22;
 skillEffects.push({type:"regionImpact",x:x,y:y,life:life,max:life,color:color});
}
function resolvePlayerAttack(){
 if(player.attackResolved)return;
 player.attackResolved=true;
 var dir=player.attackFacing||player.face||1;
 var hit=0,dealt=0,dir=player.face||1;
 var ddDs=[],ddNang=false; // mục tiêu trúng, cho phần vẽ: vị trí tính trước khi quái bị đẩy
 function ddGom(o,laBoss){ddDs.push({ref:o,x:(o.x+o.w/2-player.x-player.w/2)*dir,y:o.y+o.h/2-player.y-player.h/2,boss:laBoss||!!o.laBoss,x0:laBoss||o.vat?undefined:o.x,yen:!!o.vat})}
 // The visible sword sweep reaches roughly 70 px from the player's centre.
 // Use the same forward-facing zone for mobs and boss; no rear hits.
 function inSwordSweep(targetX,targetY,targetW,targetH){
   var px=player.x+player.w/2,py=player.y+player.h/2;
   var tx=targetX+targetW/2,ty=targetY+targetH/2;
   var forward=(tx-px)*dir;
   var vertical=ty-py;
   return forward>=(DYE?DYS:-4)&&forward<=(TLG||NV===1?106:DYE?DYT:88)&&vertical>=-48&&vertical<=52;
 }
 if(boss&&bossMapActive()&&!boss.dead){
   if(inSwordSweep(boss.x,boss.y,boss.w,boss.h)){
     var critical=rollCritical(),bd=finalHitDamage(physicalDamage(),critical,true);ddGom(boss,true);ddNang=ddNang||critical;
     mnDanh=true;baoNoTrung(boss);klTrung(boss);phTrung(boss);ctTrung(boss);var bossBefore=boss.hp;bd=dkChia(boss,"boss",bd);damageBoss(bd,false,true);dealt+=bossBefore-boss.hp;
     floatDamage(boss.x+boss.w/2,boss.y-16,bd,critical?"#ffe16b":"#f2c77e");hit++;pheTrungDon(boss,hit);
     if(critical){combatMessage("CHÍ MẠNG!");playSfx("chiMang")}
     if(player.attackStage===3&&!boss.dead){boss.armorBreakTimer=3.5;showBossNotice("PHÁ GIÁP! BOSS SUY YẾU · +25% SÁT THƯƠNG");spawnParticles(boss.x+boss.w/2,boss.y+boss.h*.45,"#ffe07a",24,150)}
   }
 }
 mobs.forEach(function(m){
   if(m.hp<=0||duoiDat(m))return;
   if(inSwordSweep(m.x,m.y,m.w,m.h)){
     var critical=rollCritical(),dmg=finalHitDamage(physicalDamage(),critical,false),chan=khienChan(m);if(chan)dmg=Math.max(1,Math.round(dmg*(1-MOB_X[m.species].chan)));
     baoNoTrung(m);klTrung(m);phTrung(m);ctTrung(m);dmg=dkChia(m,"mob",anTuNhanDon(m,dmg));mnDanh=true;dealt+=Math.min(m.hp,dmg);m.hp-=dmg;m.hitFlash=critical?.28:.2;
     m.hitStun=Math.max(m.hitStun||0,critical?.16:.09);
     if(m.hp<=0&&m.deadAt===undefined)m.deadAt=0;
     var finisher=m.hp<=0&&player.attackStage===3;
     ddGom(m);ddNang=ddNang||finisher||critical;m.x+=dir*(finisher?27:critical?18:8);hit++;pheTrungDon(m,hit);
     floatDamage(m.x+m.w/2,m.y-12,finisher?"KẾT LIỄU":chan?"🛡 "+dmg:dmg,finisher?"#ff9a62":chan?"#b9c3cc":critical?"#ffe16b":"#f2c77e");
     if(finisher)combatMessage("KẾT LIỄU!");
     else if(critical)combatMessage("CHÍ MẠNG!");
     playSfx(finisher||critical?"chiMang":"hit");
     if(m.hp<=0){
       handleMobKill(m);
     }
   }
 });
 eliteAdds.forEach(function(a){if(a.hp>0&&inSwordSweep(a.x,a.y,a.w,a.h)){var d=finalHitDamage(physicalDamage(),false,false);dealt+=Math.min(a.hp,d);ghiST(Math.min(a.hp,d));a.hp-=d;hit++;ddGom(a);floatDamage(a.x+a.w/2,a.y-8,d,"#c69aff")}});
 if(ddS)ddS.h=dir<0?-1:1;
 xbChem(dir);
 if(hit)ddTrung(ddDs,player.x+player.w/2,player.y+player.h/2,ddNang);else ddTruot();
 if(hit){player.mp=Math.min(maxMp(),player.mp+2);combatMessage("TRÚNG ĐÒN!");lifeSteal(dealt);tryHacLongProc()}
 else{logs.unshift("Đòn đánh hụt");logs=logs.slice(0,2)}

}


function showToast(t){el("toast").textContent=t;el("toast").style.display="block";toastTimer=2.4}

function openDialog(title,text,action,callback){dialogOpen=true;el("dialogOptions").innerHTML="";el("dialogTitle").textContent=title;el("dialogText").textContent=text;el("dialogAction").textContent=action||"Đóng";el("dialog").style.display="block";el("dialogAction").onclick=function(){closeDialog();if(callback)callback()}}
window.closeDialog=function(){closeDialog()};function closeDialog(){dialogOpen=false;el("dialogOptions").innerHTML="";el("dialog").style.display="none"}




// Bản đồ chiến đấu đang mở, theo thứ tự hành trình. Mở map mới: thêm id ở đây, rồi MAP_TEN, MAP_GATES, PORTALS, ARRIVE, SPAWN_CFG, HIGH_ZONES, MOB_TUNE, XP_CLASSIC, XP_RANGE, ILVL_RANGE, TOC_DO; có độ khó thì thêm KHO, khoDat, bossHaKhac, khoDaBao; có boss thì thêm regionalBossDefs, bossCho và chỗ lưu trong questSave/docKho.
var MAP_MO=[0,1,2,3,10];

function update(dt){
 bmTick(bmHt&&dialogOpen?0:dt);vtTick(dt);
 if(player.reviveFx>0)player.reviveFx=Math.max(0,player.reviveFx-dt);

 if(player.poisonTimer>0){player.poisonTimer=Math.max(0,player.poisonTimer-dt);player.hp=Math.max(1,player.hp-(player.poisonDps||4)*dt);updateHpUI()}
 if(player.burnTimer>0){player.burnTimer=Math.max(0,player.burnTimer-dt);player.hp=Math.max(1,player.hp-(player.burnDps||6)*dt);updateHpUI()}
 if(player.slowTimer>0)player.slowTimer=Math.max(0,player.slowTimer-dt);
 player.dodgeCooldown=Math.max(0,(player.dodgeCooldown||0)-dt);
 player.dodgeTime=Math.max(0,(player.dodgeTime||0)-dt);

 khoTick(dt);thietVeTick(dt);baoNoTick(dt);klTick(dt);phTick(dt);thTick(dt);ctTick(dt);dkTick(dt);xbTick(dt);xbMuaTick(dt);hkQuanTick(dt);tuongTick(dt);myNuTick(dt);hkTick(dt);langTick(dt);viecTick(dt);hqQuai();bossHoiMau(dt);autoFarmUpdate(dt);questTick(dt);recallUpdate(dt);updatePortalFx(dt);if(autoCombat&&(statTimer-=dt)<=0){statTimer=.4;updateAutoFarmStatsUI();questUiDirty=true}
 if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)el("toast").style.display="none"}
 if(player.cd>0)player.cd-=dt*attackSpeed();if(player.hlCd>0)player.hlCd=Math.max(0,player.hlCd-dt);
 if(player.comboWindow>0)player.comboWindow=Math.max(0,player.comboWindow-dt);
 if(player.landFx>0)player.landFx=Math.max(0,player.landFx-dt);
 if(player.hitStun>0)player.hitStun=Math.max(0,player.hitStun-dt);
 mobs.forEach(function(m){if(m.hitStun>0)m.hitStun=Math.max(0,m.hitStun-dt)});
 updateSkillSystem(dt);nhoKyNangTick(dt);
 if(attackHeld){if(gamePaused())attackHeld=false;else attack()}
 if(player.atk>0&&!player.skillCast){
  var atkBefore=player.atk;player.atk=Math.max(0,player.atk-dt*attackSpeed());
  if(!player.attackResolved&&atkBefore>.205&&player.atk<=.205)resolvePlayerAttack();
 }if(player.inv>0)player.inv-=dt;
 if(!dialogOpen&&!player.dead){
  var guardNow=!!(keys.ShiftLeft||keys.ShiftRight||guardHeld||pbDo&&pb&&autoCombat);
  if(guardNow){guardAge=player.blocking?guardAge+dt:0}else guardAge=99;
  player.blocking=guardNow;
  var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);if(touchDir)dir=touchDir;
  autoV=0;if(autoCombat&&!touchDir&&!keys.KeyA&&!keys.ArrowLeft&&!keys.KeyD&&!keys.ArrowRight)dir=autoCombatStep(dt);
  if(player.blocking||(player.skillCast&&!player.skillCast.mobile)||player.dodgeTime>0||player.hitStun>0)dir=0;
  var vdir=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(touchV)vdir=touchV;if(!vdir&&autoV)vdir=autoV;
  var ladder=nearbyLadder();
  if(player.climbing&&(!ladder||!vdir))player.climbing=false;
  if(ladder&&vdir!==0&&!player.dead){
    player.climbing=true;player.ground=false;player.vx=0;player.vy=0;
    player.x+=(ladder.x-(player.x+player.w/2))*Math.min(1,dt*14);
    player.y+=vdir*155*dt;
    var topY=420+ladder.top-player.h,bottomY=420+ladder.bottom-player.h;
    if(player.y<=topY){player.y=topY;player.climbing=false;player.ground=true;player.vy=0}
    if(player.y>=bottomY){player.y=bottomY;player.climbing=false;player.ground=true;player.vy=0}
  }else{
    player.climbing=false;
    var slowFactor=player.slowTimer>0?.52:1;
    if(player.dash)player.vx=player.dash.dir*760;
    else if(player.dodgeTime>0){player.vx=player.dodgeDir*520}
    else{player.vx+=(dir*moveSpeed()*slowFactor-player.vx)*Math.min(1,dt*12);if(dir)player.face=dir}
    player.x=Math.max(0,Math.min(map().width-player.w,player.x+player.vx*dt));
    var wasGround=player.ground,prev=player.y,next=player.y+player.vy*dt;player.vy=Math.min(650,player.vy+1050*dt);var f=platformFloor(player.x,prev,next);
   if(f!==null){player.y=f-player.h;player.vy=0;player.ground=true;if(!wasGround){player.landFx=.22;playSfx("dap");spawnParticles(player.x+player.w/2,player.y+player.h,"#d7c39a",8,65)}}
   else{player.y=next;player.ground=false}
  }
  if(player.y>1000)respawn();
 }
 // Elite summons pursue and harass the player; they expire without rewards.
 eliteAdds=eliteAdds.filter(function(a){
  a.life-=dt;a.phase+=dt*7;a.attackCd-=dt;
  if(a.life<=0||a.hp<=0){spawnParticles(a.x+a.w/2,a.y+a.h/2,"#bd92ff",7,55);return false}
  var dx=(player.x+player.w/2)-(a.x+a.w/2),dy=(player.y+player.h/2)-(a.y+a.h/2);
  if(!player.dead&&!dialogOpen){
   if(Math.abs(dx)>27)a.x+=Math.sign(dx)*92*dt;
   if(Math.abs(dy)>42)a.y+=Math.sign(dy)*45*dt;
   a.face=Math.sign(dx)||a.face;
   if(Math.abs(dx)<38&&Math.abs(dy)<48&&a.attackCd<=0&&player.inv<=0&&!gmImmortal){
    var ad=incomingDamage(5*khoNay().dmg);player.hp=Math.max(0,player.hp-absorbDamage(ad));player.inv=.35;a.attackCd=1.15;
    floatDamage(player.x+player.w/2,player.y-8,ad,"#c69aff");
    spawnParticles(player.x+player.w/2,player.y+24,"#bd92ff",6,55);updateHpUI();
    if(player.hp===0){player.dead=true;showToast("Bạn đã gục ngã — chạm màn hình để về làng")}
   }
  }
  return true;
 });
 mobs.forEach(hkQuanh(function(m,mi){
  if(m.pb){pbQuai(m,dt);return}
  if(bmQuaiBuoc(m,dt))return;
  if(!(m.baseSpeed>0))m.baseSpeed=m.speed>0?m.speed:48;
  m.animTime=(m.animTime||0)+dt;
  // Lightweight squad awareness: count nearby living allies and avoid stacking.
  var squadCount=0,squadPressure=0,separation=0;
  mobs.forEach(function(a,ai){
   if(ai===mi||a.hp<=0)return;
   var ax=(a.x+a.w/2)-(m.x+m.w/2),ay=(a.y+a.h/2)-(m.y+m.h/2),ad=Math.hypot(ax,ay);
   if(ad<190){squadCount++;if(ad<54)separation-=Math.sign(ax||1)*(54-ad)*.65}
   if(ad<245&&a.type===1)squadPressure++;
  });
  m.squadCount=squadCount;
  m.squadRole=m.elite?"elite":(m.type===0?"flanker":m.type===1?"bruiser":"support");
  // Regional faction doctrine: each map biases how its packs approach and regroup.
  var doctrine=currentMap===3?1:currentMap%5; // Viên Quân đánh theo đội hình
  m.factionDoctrine=["ambush","formation","swarm","ranged","guarded"][doctrine];
  m.factionPhase=(m.factionPhase||0)+dt;
  if(m.species&&!m.attackState)separation*=2.2;
  var me=m.meT>0&&m.hp>0;if(me)m.meT=Math.max(0,m.meT-dt);else m.x+=separation*dt;
  if(m.elite&&!me){
   m.abilityCooldown=Math.max(0,(m.abilityCooldown||0)-dt);
   m.abilityTime=Math.max(0,(m.abilityTime||0)-dt);
   m.tacticCooldown=Math.max(0,(m.tacticCooldown||0)-dt);
   m.tacticModeTimer=Math.max(0,(m.tacticModeTimer||0)-dt);
   m.telegraph=Math.max(0,(m.telegraph||0)-dt);
   if(m.abilityTime<=0&&m.abilityActive==="rage"){m.speed=m.baseSpeed;m.eliteDamage=1.75;m.abilityActive=""}
   if(m.abilityTime<=0&&m.abilityActive==="shield"){m.shieldHp=0;m.abilityActive=""}
   if(!m.abilityActive)triggerEliteAbility(m);
  }
  if(m.hp<=0){
   if(!m.deathHandled){
    m.deathHandled=true;m.deadAt=m.deadAt||0;
    if(!m.deathAlert&&m.squadCount>0){
     m.deathAlert=true;
     // Nearby allies become aggressive after witnessing a squadmate fall.
     mobs.forEach(function(ally){
      if(ally!==m&&ally.hp>0&&Math.abs(ally.x-m.x)<220){
       ally.rallyTimer=4.5;ally.rallyBoost=1.16;ally.rallySource="ally_fallen";
      }
     });
     // One non-Elite reinforcement may answer a nearby pack's call.
     if(!m.elite&&!m.isReinforcement&&canReinforce()&&Math.random()<.38){
      pendingReinforcements.push({x:Math.max(24,Math.min(map().width-60,m.x+(m.x<player.x?-260:260))),
       y:382,w:34,h:40,hp:Math.round((28+character.level*4)*khoNay().hp),max:Math.round((28+character.level*4)*khoNay().hp),
       speed:48,home:m.x,range:185,face:m.x<player.x?-1:1,type:(m.type+1)%3,
       level:m.level||1,elite:false,isReinforcement:true,attackTimer:1.2,baseSpeed:48,
       attackState:"",attackElapsed:0,movePhase:0});
      showToast("Quái địch gọi viện binh!");
     }
    }
   }else m.deadAt+=dt;
   return;
  }
  if(me&&!(m.stunT>0)&&!duoiDat(m)){m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);return} // mê hoặc: đứng yên, đồng hồ đòn đánh tạm dừng, hết thì chạy tiếp
  if(m.stunT>0){m.stunT-=dt;m.quet=0;m.attackState="";m.attackElapsed=0;m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);return}
  var slowX=m.x;if(m.slowT>0)m.slowT-=dt;
  m.rallyTimer=Math.max(0,(m.rallyTimer||0)-dt);
  if(m.rallyTimer>0)m.speed=m.baseSpeed*1.16;
  else if(m.rallyBoost){m.speed=m.baseSpeed;m.rallyBoost=0;}
  var dx=player.x-m.x;
  var homeX=(m.home===undefined?m.x:m.home);
  var leashRadius=m.elite?390:315;
  var off=Math.abs(m.x-homeX),playerFar=Math.abs(player.x-homeX)>leashRadius+115;
  if(off>leashRadius||(playerFar&&off>65))m.returning=true;
  else if(off<=8)m.returning=false;
  var outsideLeash=!!m.returning;
  var near=!outsideLeash&&!playerFar&&Math.abs(dx)<m.range&&feetGap(m)<mobSight(m)&&!player.dead&&!dialogOpen;
  m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);
  m.attackTimer=Math.max(0,(m.attackTimer||0)-dt);
  if(m.daoCd>0)m.daoCd-=dt;
  if(duoiDat(m))daoTick(m,dt);
  else if(m.daiKich&&quetTick(m,dt,near)){}
  else if(outsideLeash){
   // Break pursuit and return to the original patrol anchor.
   m.attackState="";m.attackElapsed=0;m.rallyTimer=0;m.rallyBoost=0;
   m.speed=m.baseSpeed;
   var homeDelta=homeX-m.x;
   if(Math.abs(homeDelta)>7){
    m.face=Math.sign(homeDelta);
    m.x+=m.face*m.speed*.9*dt;
    m.movePhase=(m.movePhase||0)+dt;
   }else{
    m.x=homeX;
    m.patrolPause=(m.patrolPause||0)+dt;
    if(m.patrolPause>1.2){m.face*=-1;m.patrolPause=0}
   }
  }else if(m.species&&(near||m.attackState)){
   (m.fly?flyThink:speciesThink)(m,dt);
  }else if(m.attackState){
   m.attackElapsed=(m.attackElapsed||0)+dt;
   if(m.attackState==="windup"&&m.attackElapsed>=classicWindup(m)){
    m.attackState="strike";m.attackElapsed=0;
    if(m.heavy)hkKia(function(){if(player.inv<=0&&!player.dead&&Math.abs(player.x-m.x)<HEAVY.reach&&feetGap(m)<74)speciesHit(m,mobTune().dmg/khoNay().dmg*(m.eliteDamage||1)*HEAVY.mult*trongNhan(m),Math.sign(player.x-m.x)||m.face)});
    if(m.heavy){shakePower=Math.max(shakePower,9);spawnParticles(m.x+m.w/2,m.y+m.h,"#ff8a4c",18,170)}
    if(Math.abs(dx)<(m.heavy?HEAVY.reach:57)&&feetGap(m)<74&&player.inv<=0&&!gmImmortal){
     var guarded=player.blocking&&player.face===-m.face;
     var perfectGuard=guarded&&guardAge<=.18;
     if(perfectGuard){
      // A precisely timed directional guard cancels the hit and briefly staggers the attacker.
      player.inv=.32;m.attackState="recover";m.attackElapsed=0;m.attackTimer=1.35;
      playSfx("doHoanHao");combatMessage("ĐỠ HOÀN HẢO!");hitFeedback(false);
      spawnParticles(player.x+player.w/2,player.y+24,"#8feaff",18,145);
      spawnParticles(m.x+m.w/2,m.y+m.h*.55,"#b8f5ff",10,95);
      floatDamage(m.x+m.w/2,m.y-12,"PARRY","#9de8ff");
     }else{
      var rawMobDamage=mobTune().dmg*(guarded?.25:1)*(m.eliteDamage||1)*(m.heavy?HEAVY.mult:1)*trongNhan(m);
      var mobDmg=incomingDamage(Math.max(1,Math.round(rawMobDamage)));
      player.hp=Math.max(0,player.hp-absorbDamage(mobDmg));player.inv=guarded?.28:.65;playSfx(guarded?"block":"hurt");hitFeedback(!guarded);
      floatDamage(player.x+player.w/2,player.y-8,mobDmg,guarded?"#9de8ff":"#ff7777");
      if(guarded){spawnParticles(player.x+player.w/2,player.y+25,"#9de8ff",10,90);combatMessage("ĐỠ ĐÒN")}
      else{player.hitStun=.18;player.hitDir=m.face||-player.face;}
      spawnParticles(player.x+player.w/2,player.y+25,"#d94d4d",guarded?4:10,guarded?65:95);
      if(!guarded){player.vx=m.face*165;player.vy=-145}
      if(player.hp===0){player.dead=true;showToast("Bạn đã gục ngã — chạm màn hình để về làng")}
     }
    }
   }else if(m.attackState==="strike"&&m.attackElapsed>=.22){m.attackState="recover";m.attackElapsed=0}
   else if(m.attackState==="recover"&&m.attackElapsed>=.28){m.attackState="";m.attackElapsed=0;m.attackTimer=m.elite?.62:.45}
  }else if(near){
   m.face=Math.sign(dx)||m.face;
   if(!m.elite){
    // Regional pack tactics use horizontal spacing so they remain stable on platforms.
    var mobDist=Math.abs(dx),mobDir=m.face||1;
    var packSide=(mi%2===0?1:-1);
    if(m.factionDoctrine==="ambush"){
     // Alternating flankers approach at different speeds instead of forming one line.
     if(mobDist>54){m.x+=mobDir*m.speed*(packSide>0?1.18:.82)*dt;m.movePhase=(m.movePhase||0)+dt}
     else if(m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
    }else if(m.factionDoctrine==="formation"){
     // Hold a loose front: the first two press, the others keep a support gap.
     var formationPress=mi%3===0||m.squadCount===0;
     if(mobDist>(formationPress?58:92)){m.x+=mobDir*m.speed*(formationPress?1:.72)*dt;m.movePhase=(m.movePhase||0)+dt}
     else if(mobDist<42&&m.squadCount>0)m.x-=mobDir*m.speed*.24*dt;
     else if(mobDist<=58&&m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
    }else if(m.factionDoctrine==="swarm"){
     // Swarm closes quickly, but separation above prevents exact overlap.
     if(mobDist>43){m.x+=mobDir*m.speed*(1.12+Math.min(.24,m.squadCount*.035))*dt;m.movePhase=(m.movePhase||0)+dt}
     else if(m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
    }else if(m.factionDoctrine==="ranged"){
     // Keep a firing lane; close only when far away and retreat if crowded.
     if(mobDist<112&&m.squadCount>0)m.x-=mobDir*m.speed*.72*dt;
     else if(mobDist>158){m.x+=mobDir*m.speed*.78*dt;m.movePhase=(m.movePhase||0)+dt}
     else if(mobDist<=125&&m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
    }else if(m.factionDoctrine==="guarded"){
     // Guarded packs advance cautiously and leave room for nearby allies.
     if(mobDist>86){m.x+=mobDir*m.speed*.76*dt;m.movePhase=(m.movePhase||0)+dt}
     else if(mobDist<48&&m.squadCount>0)m.x-=mobDir*m.speed*.32*dt;
     else if(mobDist<=58&&m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
    }else if(mobDist>52){
     m.x+=mobDir*m.speed*dt;m.movePhase=(m.movePhase||0)+dt;
    }else if(m.attackTimer<=0){
     m.attackState="windup";m.attackElapsed=0;
    }
   }else if(m.elite){
    // Role identity: assassin rushes, guardian holds ground, mage and summoner kite.
    if(m.eliteRole==="assassin"&&Math.abs(dx)>44){
     m.x+=m.face*m.speed*1.12*dt;m.movePhase=(m.movePhase||0)+dt;
    }else if(m.eliteRole==="guardian"&&Math.abs(dx)<76){
     m.x-=m.face*18*dt;
    }else if((m.eliteRole==="mage"||m.eliteRole==="summoner")&&Math.abs(dx)<145){
     m.x-=m.face*m.speed*.58*dt;
    }else if(m.tacticCooldown<=0){
     m.tacticCooldown=1.25+((m.regionIndex||0)%3)*.22;
     var roll=((m.regionIndex||0)+(m.typeIndex||0)+(Math.floor(m.x/40)))%3;
     m.tacticMode=roll===0?"pressure":roll===1?"sidestep":"feint";
     m.tacticModeTimer=.72;
     if(m.tacticMode==="feint")m.telegraph=.42;
    }
    if(m.tacticMode==="sidestep"&&m.tacticModeTimer>0&&Math.abs(dx)>68){
     m.x+=m.face*m.speed*.42*dt;
     m.y+=Math.sin((m.movePhase||0)*8)*13*dt;
     m.movePhase=(m.movePhase||0)+dt;
    }else if(m.tacticMode==="feint"&&m.tacticModeTimer>0&&Math.abs(dx)<105){
     // A feint pauses briefly, then resumes a committed attack.
     if(m.tacticModeTimer<.3&&m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0;m.attackTimer=.22}
    }else if(Math.abs(dx)>58){
     m.x+=m.face*m.speed*(m.tacticMode==="pressure"?1.18:1)*dt;
     m.movePhase=(m.movePhase||0)+dt;
    }else if(m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
   }else if(Math.abs(dx)>52){m.x+=m.face*m.speed*dt;m.movePhase=(m.movePhase||0)+dt}
   else if(m.attackTimer<=0){m.attackState="windup";m.attackElapsed=0}
  }else{
   var patrolHome=(m.home===undefined?m.x:m.home);
   m.x+=m.face*m.speed*.35*dt;m.movePhase=(m.movePhase||0)+dt;
   if(Math.abs(m.x-patrolHome)>65)m.face=Math.sign(patrolHome-m.x);
  }
  gateClassicAttack(m);
  if(m.slowT>0)m.x=slowX+(m.x-slowX)*.5;
  m.x=Math.max(0,Math.min(map().width-m.w,m.x));
  if(m.fly)return;
  if(m.species==="trong_tran")m.x=m.home;
  clampPlat(m);
  var fy=420;map().platforms.forEach(function(f){var top=420+f.y;if(m.x+m.w>f.x&&m.x<f.x+f.w&&top>=m.y+m.h-2&&top<fy)fy=top});m.y=fy-m.h;
 },dt));
 updateFlyers(dt);pbTick(dt);pbKhungTick(dt);
 if(pendingReinforcements.length){
  pendingReinforcements.forEach(function(reinforce){mobs.push(reinforce)});
  pendingReinforcements=[];
 }
 if(boss&&boss.meT>0)boss.meT=Math.max(0,boss.meT-dt);
 if(boss&&boss.armorBreakTimer>0)boss.armorBreakTimer=Math.max(0,boss.armorBreakTimer-dt);
 if(boss&&bossMapActive()&&!boss.dead&&!(boss.troi>0)&&!player.dead&&!dialogOpen)hkQuanhBoss(dt,function(){
  if(boss.kind==="hc"){hcBossBuoc(dt);return}
  if(BOSS_RIENG[boss.kind]){BOSS_RIENG[boss.kind].buoc(dt);return}
  if(boss.animPlaying){
   boss.animTimer=(boss.animTimer||0)+dt;
   if(boss.animTimer>=(boss.animDuration||1.08)){boss.animTimer=boss.animDuration||1.08;boss.animPlaying=false}
  }
  var bdx=(player.x+player.w/2)-(boss.x+boss.w/2);
  if(boss.xung>0)bossXungTick(dt);
  else if(boss.telegraph>0){
   boss.telegraph-=dt;
   boss.attackElapsed=(boss.attackElapsed||0)+dt;
   // Impact is resolved only when the visible wind-up finishes.
   if(boss.telegraph<=0){
    boss.attackElapsed=0;
    if(boss.attackKind>=4)(boss.kind==="neo"?xbRaDon:ndRaDon)();
    else if(boss.attackKind===3){boss.xung=BOSS_XUNG.dai/BOSS_XUNG.v;boss.xungTrung=boss.xungKia=false;playSfx("boss");shakePower=Math.max(shakePower,10)}
    else if(boss.attackKind===2){
      var fireDir=player.x-boss.x>0?1:-1,rage=boss.gd2;
      var boltColor=boss.kind==="bandit"?"#ffb347":boss.kind==="commander"?"#8fdcff":"#d45cff";
      if(boss.kind==="bandit"){
       var count=rage?5:3;
       for(var ai=0;ai<count;ai++){var spread=ai-(count-1)/2;bossProjectiles.push({x:boss.x+boss.w/2+fireDir*34,y:boss.y+30+spread*5,vx:fireDir*(310-Math.abs(spread)*12),vy:spread*68,life:2.4,damage:bossDmg(rage?19:16),type:"fire",age:0,color:boltColor})}
       showBossNotice(rage?"SƠN TẶC: VẠN TIỄN HỎA VŨ!":"SƠN TẶC: HỎA TIỄN!");
      }else if(boss.kind==="commander"){
       [-1,0,1].forEach(function(offset){bossProjectiles.push({x:boss.x+boss.w/2+fireDir*34,y:boss.y+38+offset*12,vx:fireDir*(rage?330:290),vy:offset*38,life:2.8,damage:bossDmg(rage?25:20),type:"fire",age:0,color:boltColor})});
       if(rage)bossProjectiles.push({x:boss.x+boss.w/2+fireDir*34,y:boss.y+8,vx:fireDir*270,vy:-95,life:2.8,damage:bossDmg(22),type:"fire",age:0,color:boltColor});
       showBossNotice(rage?"ĐÔ ĐỐC: LIÊN NỎ TỨ HƯỚNG!":"ĐÔ ĐỐC: LIÊN CHÂU NỎ!");
      }else if(rage){
       [-1,0,1].forEach(function(offset){bossProjectiles.push({x:boss.x+boss.w/2+fireDir*34,y:boss.y+38+offset*7,vx:fireDir*285,vy:offset*92,life:2.5,damage:bossDmg(24),type:"fire",age:0,color:boltColor})});
       skillEffects.push({type:"bossRune",x:boss.x+boss.w/2,y:boss.y+boss.h*.65,life:.62,max:.62});showBossNotice("HẮC GIÁP: HẮC LONG TAM LIÊN PHÁO!");
      }else{bossProjectiles.push({x:boss.x+boss.w/2+fireDir*34,y:boss.y+38,vx:fireDir*300,vy:0,life:3.2,damage:bossDmg(30),type:"fire",age:0,color:boltColor});showBossNotice("HẮC GIÁP: HẮC LONG PHÁO!")}
      playSfx("boss");shakePower=Math.max(shakePower,rage?13:9);spawnParticles(boss.x+boss.w/2,boss.y+42,boltColor,24,150);
    }else{
      // Distinct ground patterns for each regional warlord.
      if(boss.kind==="bandit"){var raidDir=player.x<boss.x+boss.w/2?-1:1;bossProjectiles.push({x:boss.x+boss.w/2+raidDir*12,y:boss.y+boss.h-8,vx:raidDir*440,life:1.45,damage:bossDmg(boss.attackKind===1?27:21),type:"quake",color:"#ffb347"})}
      else if(boss.kind==="commander"){[-1,0,1].forEach(function(lane){bossProjectiles.push({x:boss.x+boss.w/2+lane*10,y:boss.y+boss.h-8,vx:lane*235+(player.x<boss.x?-210:210),life:1.55,damage:bossDmg(boss.attackKind===1?25:19),type:"quake",color:"#8fdcff"})})}
      else{bossProjectiles.push({x:boss.x+boss.w/2-8,y:boss.y+boss.h-8,vx:-360,life:1.8,damage:bossDmg(22),type:"quake",color:"#d45cff"});bossProjectiles.push({x:boss.x+boss.w/2+8,y:boss.y+boss.h-8,vx:360,life:1.8,damage:bossDmg(22),type:"quake",color:"#d45cff"})}
      shakePower=Math.max(shakePower,boss.attackKind===1?15:11);
      spawnParticles(boss.x+boss.w/2,boss.y+boss.h-5,"#ff8a4c",34,210);
      bossProjectiles.push({x:boss.x+boss.w/2,y:boss.y+boss.h-4,vx:0,life:.42,damage:0,type:"impact"});
      showBossNotice(boss.attackKind===1?"HẮC GIÁP: CUỒNG NỘ · LIÊN TRẢM!":"HẮC GIÁP: PHÁ ĐỊA TRẢM!");
      var distance=Math.abs(player.x+player.w/2-(boss.x+boss.w/2));
      if(distance<BOSS_TAM)bossHit(bossDmg(boss.attackKind===1?28:20),bdx>=0?1:-1,true);
      hkKia(function(){var x=player.x+player.w/2-boss.x-boss.w/2;if(Math.abs(x)<BOSS_TAM)bossHit(bossDmg(boss.attackKind===1?28:20),x>=0?1:-1,true)});
    }
    boss.attackTimer+=BOSS_NHIP[boss.gd2?1:0].cd*BOSS_HOI_CHIEU;
   }
  }else{
   var tam=currentBossDef().tam;if(Math.abs(bdx)>135&&(!tam||boss.hp<boss.max||Math.abs(bdx)<tam))boss.x+=Math.sign(bdx)*boss.speed*dt;
   boss.face=Math.sign(bdx)||boss.face;boss.attackTimer=Math.max(0,boss.attackTimer-dt*(boss.meT>0?1-MY_NU_CB.cham:1));
   if(boss.attackTimer<=0&&Math.abs(bdx)<560){
    boss.attackElapsed=0;
    boss.animTimer=0;boss.animPlaying=true;
    boss.attackCount++;
    boss.attackKind=boss.gd2?[3,1,2][(boss.attackCount-1)%3]:0;
    if(boss.kind==="flame")boss.attackKind=ndChon(Math.abs(bdx));else if(boss.kind==="neo")boss.attackKind=xbChon(Math.abs(bdx));
    boss.telMax=boss.kind==="neo"?xbBao(boss.attackKind):boss.attackKind===3?1:BOSS_NHIP[boss.gd2?1:0].wind;boss.telegraph=boss.animDuration=boss.telMax;
    if(boss.attackKind===3)boss.xungDir=boss.face||1;
    if(boss.attackKind===5)(boss.kind==="neo"?xbGoiThuyen:ndGieoMua)();
    var bossPrefix=boss.kind==="bandit"?"SƠN TẶC":boss.kind==="commander"?"ĐÔ ĐỐC":currentBossDef().goi;
    var attackNames=boss.kind==="neo"?XB_DON:boss.kind==="bandit"?["LIÊN HOÀNH TRẢM","SƠN TẶC XUNG PHONG","NỔ PHÁO HỎA TIỄN"]:
      boss.kind==="flame"?["","","","LAO THẲNG","CHÉM LỬA","MƯA TÊN LỬA"]:boss.kind==="commander"?["TRỌNG KÍCH","THIẾT KỴ XUNG PHONG","LIÊN CHÂU HỎA PHÁO"]:
      ["PHÁ ĐỊA TRẢM","CUỒNG NỘ LIÊN TRẢM","HẮC LONG TAM LIÊN PHÁO","HẮC LONG XUNG TRẬN"];
    showBossNotice(bossPrefix+": "+(attackNames[boss.attackKind]||"XUNG TRẬN")+" — TỤ LỰC!");
   }
  }
  boss.x=Math.max(boss.kind==="neo"?XB_SOAI+10:260,Math.min(map().width-180,boss.x));boss.hitFlash=Math.max(0,boss.hitFlash-dt);
 });
 ndTick(dt);updateMobShots(dt);updateSpawner(dt);
 bossProjectiles.forEach(function(p){p.x+=p.vx*dt;p.y+=(p.vy||0)*dt;p.life-=dt;p.age=(p.age||0)+dt;if(p.type!=="impact"&&(p.type==="quake"?Math.abs(p.x-(player.x+player.w/2))<30&&Math.abs(p.y-(player.y+player.h*.72))<34:Math.abs(p.x-(player.x+player.w/2))<28&&Math.abs(p.y-(player.y+player.h/2))<48)&&player.inv<=0&&!gmImmortal&&p.damage>0&&bossHit(p.damage,Math.sign(p.vx)||-player.face,false)){spawnParticles(player.x+player.w/2,player.y+20,p.color||"#a96bdb",12,110);p.life=0}
  if(p.life>0&&!p.hkDa&&p.damage>0&&p.type!=="impact"&&hkTrung(p.x,p.y,30,p.type==="quake"?34:48)&&hkThay(function(){return bossHit(p.damage,Math.sign(p.vx)||1,false)}))p.hkDa=true}); // đạn boss xuyên qua đồng hành, vẫn tới được người chơi
 bossProjectiles=bossProjectiles.filter(function(p){return p.life>0&&p.x>-80&&p.x<map().width+80});
 if(bossNoticeTimer>0){bossNoticeTimer-=dt;if(bossNoticeTimer<=0)el("bossNotice").style.display="none"}
 particles.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;p.life-=dt});particles=particles.filter(function(p){return p.life>0});
 damageTexts.forEach(function(d){d.y-=34*dt;d.life-=dt});damageTexts=damageTexts.filter(function(d){return d.life>0});
 skillEffects.forEach(function(f){f.life-=dt});skillEffects=skillEffects.filter(function(f){return f.life>0});updateSkillButtons();groundLoot.forEach(function(d){if(typeof d.mapId!=="number"||d.mapId===currentMap){d.life-=dt;if(d.beamLife>0)d.beamLife=Math.max(0,d.beamLife-dt)}});groundLoot=groundLoot.filter(function(d){return d.life>0});if(!player.dead&&!dialogOpen)collectLoot();
 if(combatToastTimer>0){combatToastTimer-=dt;if(combatToastTimer<=0)el("combatToast").style.opacity="0"}
 shakePower=Math.max(0,shakePower-34*dt);ddCapNhat(dt);
 updateInteractHint();camera=Math.max(0,Math.min(map().width-W,player.x-W*.42));updateHpUI();
}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}

function animEase(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
