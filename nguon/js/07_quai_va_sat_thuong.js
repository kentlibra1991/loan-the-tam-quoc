function spawnParticles(x,y,color,count,force){
 for(var i=0;i<count;i++){var a=Math.random()*Math.PI*2,sp=(force||90)*(.35+Math.random());particles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-18,life:.28+Math.random()*.28,max:.56,size:2+Math.random()*4,color:color})}
}
function floatDamage(x,y,value,color){
 if(value===0)return; // khiên đã chặn hết, có chữ riêng
 damageTexts.push({x:x,y:y,text:typeof value==="string"?value:String(Math.round(value)),life:.68,max:.68,color:color||"#fff0b0"});
}
function combatMessage(text){el("combatToast").textContent=text;el("combatToast").style.opacity="1";combatToastTimer=.75}
function hitFeedback(strong){
 if(hkBia)return; // đồng hành bị đánh thì không chớp màn hình
 el("hitFlash").style.opacity=strong?".5":".22";setTimeout(function(){el("hitFlash").style.opacity="0"},85);
 shakePower=Math.max(shakePower,strong?8:3);
}
function map(){return maps[currentMap]}
function nearbyLadder(){
 var list=map().ladders||[],px=player.x+player.w/2;
 for(var i=0;i<list.length;i++){
   var l=list[i],top=420+l.top,bottom=420+l.bottom;
   if(Math.abs(px-l.x)<31&&player.y+player.h>=top-18&&player.y<=bottom+8)return l;
 }
 return null;
}
function platformFloor(x,prev,next){
 var result=null;
 (map().platforms||[]).forEach(function(f){
   var top=420+f.y;
   if(x+player.w>f.x&&x<f.x+f.w&&prev+player.h<=top+8&&next+player.h>=top){
     if(result===null||top<result)result=top;
   }
 });
 return result;
}


function eliteAbilityFor(m){
 if(!m||!m.elite)return "none";
 var r=currentMap,t=m.type||0;
 if(r===6||r===11)return t===0?"summon":t===1?"shield":"frost";
 if(r===7||r===13)return t===0?"poison":t===1?"reflect":"summon";
 if(r===8||r===10)return t===0?"rage":t===1?"burn":"rage";
 if(r===9)return t===0?"frost":t===1?"shield":"poison";
 if(r===14)return t===0?"shield":t===1?"reflect":"frost";
 if(r===3||r===5)return t===0?"rage":t===1?"shield":"reflect";
 if(r===4||r===12)return t===0?"poison":t===1?"reflect":"summon";
 return t===0?"rage":t===1?"shield":"poison";
}
function eliteAbilityLabel(id){
 return ({rage:"CUỒNG NỘ",summon:"TRIỆU HỒI",shield:"HỘ THỂ",poison:"ĐỘC VỤ",frost:"HÀN BĂNG",reflect:"PHẢN KÍCH",burn:"HỎA ẤN"})[id]||"TINH ANH";
}
function triggerEliteAbility(m){
 if(!m||!m.elite||m.abilityCooldown>0||m.hp<=0)return;
 var id=m.eliteAbility||eliteAbilityFor(m),dist=Math.abs((player.x+player.w/2)-(m.x+m.w/2));
 if(dist>230)return;
 m.abilityCooldown=id==="summon"?10:7;
 m.abilityTime=id==="rage"?3.5:2.5;m.abilityActive=id;
 var col=({rage:"#ff654f",summon:"#bd92ff",shield:"#ffd36b",poison:"#78d66b",frost:"#8eeaff",reflect:"#e6c4ff",burn:"#ff9a45"})[id]||"#ffd36b";
 spawnParticles(m.x+m.w/2,m.y+18,col,16,110);
 if(id==="rage"){m.speed=m.baseSpeed*1.3;m.eliteDamage=2.1}
 if(id==="shield")m.shieldHp=Math.max(25,m.max*.25);
 if(id==="poison"&&dist<180){player.poisonTimer=3;player.poisonDps=4}
 if(id==="frost"&&dist<180)player.slowTimer=2.5;
 if(id==="burn"&&dist<180){player.burnTimer=2.5;player.burnDps=6}
 if(id==="summon"){
  m.summonPulse=2;
  // Two short-lived spectral guards. They are deliberately separate from mobs
  // so they cannot affect normal drops, EXP, quest counters, or map spawn counts.
  for(var si=0;si<2;si++){
   eliteAdds.push({x:m.x+(si===0?-34: m.w+22),y:m.y+5,w:25,h:31,hp:(30+character.level*1.5)*khoNay().hp,
    life:13,attackCd:.8+si*.35,face:-1,phase:Math.random()*6.28,eliteSource:m});
  }
 }
 showToast("Tinh Anh: "+eliteAbilityLabel(id)+"!");
}

var MAP_TINH_ANH={2:1}; // map mà mọi quái đều là Tinh Anh
// Không gán m.elite cho quái thường: m.elite bị loại khỏi phép đếm số quái, làm map sinh quái quá mức.
function tinhAnh(m){return !!m&&(!!m.elite||!!m.anTu||!!MAP_TINH_ANH[currentMap])}
function mobName(m){
 if(m&&m.pb)return pbTen(m);
 if(m&&(m.bmNo||m.bmCuop))return m.name;
 if(m&&m.daiKich)return "Tinh Anh Đại Kích Sĩ";if(m&&m.td)return "Trương Doãn";
 if(m&&m.species&&MOB_X[m.species])return (tinhAnh(m)?"Tinh Anh ":"")+MOB_X[m.species].name;
 var type=m&&Number.isFinite(m.type)?m.type:0;
 var regional={
  0:["Sơn Tặc","Đao Binh","U Linh"],
  1:["Lưu Khấu","Trác Quận Vệ","Hắc Y Tu Sĩ"],
  2:["Hắc Phong Đao Khách","Hắc Giáp Vệ","U Minh Pháp Sư"],
  3:["Viên Quân Tiên Phong","Nỏ Binh Quan Độ","Thiết Giáp Đô Úy"],
  4:["Hứa Xương Du Côn","Ngự Lâm Vệ","Cấm Quân Hiệu Úy"],
  5:["Hổ Lao Sơn Tặc","Quan Môn Trọng Giáp","Phi Tướng Tiên Phong"],
  6:["Trúc Lâm Oán Linh","Mộc Yêu","U Trúc Đạo Nhân"],
  7:["Tần Lăng Thi Binh","Mộ Vệ","Lăng Tướng"],
  8:["Xích Viêm Thạch Quỷ","Dung Nham Vệ","Hỏa Sơn Tế Sư"],
  9:["Thủy Khấu Giang Lăng","Thủy Thành Vệ","Hà Bá Thuật Sĩ"],
  10:["Xích Bích Hỏa Binh","Thủy Chiến Đao Binh","Hỏa Kỳ Đô Đốc"],
  11:["Lư Sơn Linh Hầu","Tiên Sơn Kiếm Vệ","Vân Du Đạo Trưởng"],
  12:["Lạc Dương Loạn Binh","Tàn Thành Vệ","Hỏa Tế Tư"],
  13:["Vạn Quỷ Oán Hồn","U Giáp Quỷ Binh","Minh Uyên Pháp Quan"],
  14:["Thiên Môn Hộ Vệ","Kim Giáp Thiên Binh","Cấm Vực Tiên Tướng"]
 };
 var base=(regional[currentMap]||regional[0])[type]||"Quái Vật";
 return tinhAnh(m)?"Tinh Anh "+base:base;
}
function drawRegionalMobMotion(m,dead,now,moving,strike,attackP,dir){
 var id=currentMap===VILLAGE_MAP?0:currentMap;
 var warm=id===0||id===3||id===8||id===10||id===12;
 var cool=id===1||id===4||id===5||id===9||id===11||id===14;
 var main=warm?"#ffad52":cool?"#72caff":"#c19aff";
 var glow=warm?"#ff642e":cool?"#238cff":"#9258d8";
 ctx.save();
 // Region-specific movement trails and footfall dust.
 if(moving&&!dead){
  var step=(Math.floor(now/105+m.home*2)%2);
  ctx.globalAlpha=.42;
  ctx.fillStyle=warm?"#d8a36c":cool?"#9bc9d8":"#9b83bd";
  ctx.beginPath();ctx.ellipse(-17-step*5,15,8+step*3,3,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.7;ctx.strokeStyle=main;ctx.lineWidth=2;
  if(id===6||id===7||id===13){ctx.shadowColor=glow;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(-4,-12,18+step*3,2.5,4.8);ctx.stroke()}
  else if(id===8||id===10){ctx.beginPath();ctx.moveTo(-10,7);ctx.lineTo(-28-step*4,12);ctx.lineTo(-37-step*4,17);ctx.stroke()}
  else if(id===9){ctx.beginPath();ctx.moveTo(-12,8);ctx.quadraticCurveTo(-26,0,-34,8);ctx.stroke()}
  ctx.shadowBlur=0;
 }
 // Distinct weapon arc while enemy attack animation is in its strike phase.
 if(strike&&!dead){
  var p=animEase(Math.max(0,Math.min(1,attackP)));
  ctx.globalAlpha=Math.sin(Math.min(1,attackP)*Math.PI)*.9;
  ctx.translate(0,-7);if(dir>0)ctx.scale(-1,1);
  ctx.shadowColor=glow;ctx.shadowBlur=14;
  ctx.strokeStyle=main;ctx.lineWidth=m.type===2?6:4;ctx.lineCap="round";
  ctx.beginPath();
  if(id===6||id===7||id===13){ctx.arc(9,0,30+p*8,-1.15,.7);ctx.stroke();ctx.fillStyle=glow;ctx.globalAlpha*=.45;ctx.beginPath();ctx.arc(8,0,19+p*6,0,Math.PI*2);ctx.fill()}
  else if(id===8||id===10){ctx.arc(8,0,34+p*8,-1.25,.5);ctx.stroke();ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(43+p*8,10);ctx.stroke()}
  else if(id===9){ctx.moveTo(-4,0);ctx.quadraticCurveTo(20,-27-p*8,48,2);ctx.stroke();ctx.beginPath();ctx.moveTo(8,7);ctx.quadraticCurveTo(28,22,52,5);ctx.stroke()}
  else if(id===11||id===14){ctx.arc(10,0,36+p*7,-1.05,.55);ctx.stroke();ctx.beginPath();ctx.moveTo(12,-3);ctx.lineTo(46+p*8,-19);ctx.stroke()}
  else{ctx.arc(12,0,32+p*8,-1.1,.72);ctx.stroke()}
 }
 // Hit reaction: brief colored outline and recoil streak.
 if(m.hitFlash>0&&!dead&&!ddMucCua(m)){
  ctx.globalAlpha=Math.min(.9,m.hitFlash*5);ctx.shadowColor=main;ctx.shadowBlur=16;
  ctx.strokeStyle="#ffffff";ctx.lineWidth=2;ctx.strokeRect(-23,-43,46,54);
  ctx.strokeStyle=glow;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-25,-8);ctx.lineTo(-38,-4);ctx.stroke();
 }
 // Death dissolve: region-colored motes rise as the sprite fades.
 if(dead){
  var d=Math.max(0,Math.min(1,(m.deadAt||0)/.42));
  ctx.globalAlpha=(1-d)*.75;ctx.fillStyle=main;ctx.shadowColor=glow;ctx.shadowBlur=10;
  for(var k=0;k<5;k++){
   var mx=Math.sin(k*7.3+(m.deadAt||0)*9)*19;
   var my=-18-d*(22+k*4)+(k%2)*8;
   ctx.fillRect(mx,my,3+(k%2)*2,3+(k%3));
  }
 }
 ctx.restore();
}
function drawRegionalMobDetails(m,dead,now){
 if(dead)return;
 var id=currentMap,type=m.type||0;
 var palette={
  1:["#8b453d","#e8c58a","#4d302d"],2:["#202b3c","#a7aeb8","#111b2b"],
  3:["#80603b","#d7bd7b","#48372b"],4:["#843b42","#e8c77b","#372b35"],
  5:["#525b68","#d9c18b","#252e3d"],6:["#315f4e","#a6c99a","#172f30"],
  7:["#78634f","#d4b88c","#39343a"],8:["#9b4930","#ffc36a","#40252b"],
  9:["#386d78","#b9d8c8","#203c4b"],10:["#a34835","#ffd17b","#42262a"],
  11:["#567b69","#d9e2bd","#293e42"],12:["#66515a","#e3a16e","#302b36"],
  13:["#49365f","#d6a5ff","#211b39"],14:["#9c8753","#fff0b4","#443d42"]
 };
 var c=palette[id];if(!c)return;
 // Local coordinates are centered on the mob torso.
 ctx.save();
 ctx.globalAlpha=.96;
 // Regional shoulder mantle and chest insignia.
 ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(-17,-25);ctx.lineTo(-11,-32);ctx.lineTo(0,-27);ctx.lineTo(11,-32);ctx.lineTo(18,-24);ctx.lineTo(13,-12);ctx.lineTo(-13,-12);ctx.closePath();ctx.fill();
 ctx.fillStyle=c[1];ctx.fillRect(-3,-26,6,3);ctx.fillRect(-2,-20,4,7);
 ctx.strokeStyle=c[2];ctx.lineWidth=2;ctx.strokeRect(-14,-24,28,12);
 // Distinct head silhouette / regional ornament.
 ctx.fillStyle=c[2];
 if(id===1){ // Trac Quan: rural militia straw brim and red scarf
  ctx.fillRect(-19,-48,38,4);ctx.fillRect(-12,-53,24,6);ctx.fillStyle="#d9b36c";ctx.fillRect(-16,-46,32,2);
  ctx.fillStyle="#a8433e";ctx.fillRect(-18,-13,17,4);ctx.fillRect(-22,-10,8,9);
 }else if(id===3||id===5){ // battlefield / pass: crested war helmet
  ctx.beginPath();ctx.moveTo(-13,-43);ctx.lineTo(-8,-57);ctx.lineTo(0,-63);ctx.lineTo(8,-57);ctx.lineTo(13,-43);ctx.closePath();ctx.fill();
  ctx.fillStyle=c[1];ctx.fillRect(-2,-61,4,12);ctx.fillRect(-17,-43,34,3);
 }else if(id===4||id===12){ // imperial guard / ruined capital: plume and cheek plates
  ctx.fillRect(-12,-51,24,7);ctx.fillRect(-16,-45,32,4);ctx.fillStyle=c[1];ctx.fillRect(7,-60,3,12);ctx.fillRect(-14,-37,5,9);ctx.fillRect(9,-37,5,9);
 }else if(id===6||id===11){ // forest / mountain: leaf or feather crown
  ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(-12,-43);ctx.lineTo(-17,-58);ctx.lineTo(-5,-51);ctx.lineTo(0,-65);ctx.lineTo(6,-51);ctx.lineTo(17,-58);ctx.lineTo(12,-43);ctx.fill();
  ctx.fillStyle=c[1];ctx.fillRect(-2,-58,4,8);
 }else if(id===7||id===13){ // mausoleum / abyss: spectral crown and glowing eyes
  ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(-14,-43);ctx.lineTo(-13,-57);ctx.lineTo(-5,-50);ctx.lineTo(0,-63);ctx.lineTo(7,-50);ctx.lineTo(14,-57);ctx.lineTo(14,-43);ctx.fill();
  ctx.shadowColor=c[1];ctx.shadowBlur=9;ctx.fillStyle=c[1];ctx.fillRect(-8,-39,5,2);ctx.fillRect(4,-39,5,2);
 }else if(id===8||id===10){ // fire regions: horned / flame crest
  ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(-12,-43);ctx.lineTo(-20,-57);ctx.lineTo(-7,-51);ctx.lineTo(0,-64);ctx.lineTo(7,-51);ctx.lineTo(20,-57);ctx.lineTo(12,-43);ctx.fill();
  ctx.shadowColor=c[1];ctx.shadowBlur=10;ctx.fillStyle=c[1];ctx.fillRect(-2,-60,4,10);
 }else if(id===9){ // river troops: wrapped head and water crest
  ctx.fillRect(-14,-49,28,6);ctx.fillRect(-18,-44,36,3);ctx.fillStyle=c[1];ctx.fillRect(-2,-55,4,8);ctx.fillRect(-8,-40,16,2);
 }else if(id===14){ // celestial gate: halo crest
  ctx.strokeStyle=c[1];ctx.lineWidth=3;ctx.shadowColor=c[1];ctx.shadowBlur=12;ctx.beginPath();ctx.arc(0,-47,13,Math.PI,Math.PI*2);ctx.stroke();
  ctx.fillStyle=c[1];ctx.fillRect(-2,-63,4,8);
 }
 // Type-specific shoulder markings keep three enemy classes readable.
 ctx.shadowBlur=0;ctx.fillStyle=type===0?c[0]:type===1?c[1]:c[2];
 if(type===0){ctx.fillRect(-20,-24,5,13);ctx.fillRect(15,-24,5,13)}
 else if(type===1){ctx.fillRect(-23,-28,7,18);ctx.fillRect(16,-28,7,18);ctx.strokeStyle=c[1];ctx.strokeRect(-24,-29,9,20);ctx.strokeRect(15,-29,9,20)}
 else{ctx.fillRect(-17,-30,5,15);ctx.fillRect(12,-30,5,15);ctx.fillStyle=c[1];ctx.fillRect(-2,-33,4,3)}
 ctx.restore();
}


// Mỗi boss: goi = tiền tố câu báo · ten = tên trong câu · gd2 = câu báo giai đoạn 2 · bo = bộ Hoàng Kim đổi bằng mảnh của boss (BO, MANH) · x = chỗ đứng · tam = chưa bị đánh thì chỉ đuổi trong tầm này · doiHinh = đội hình quái riêng của map (bỏ trống: dùng đội hình thường)
var regionalBossDefs={
  2:{name:"HẮC GIÁP TƯỚNG QUÂN",ten:"Hắc Giáp Tướng Quân",goi:"HẮC GIÁP",title:"HẮC PHONG ĐỘNG · TRÙM KHU VỰC",damage:62,speed:46,armor:0,notice:"HẮC GIÁP TƯỚNG QUÂN XUẤT HIỆN!",gd2:"GIAI ĐOẠN 2 · HẮC GIÁP CUỒNG NỘ!",reward:500,xp:1500,stones:5,kind:"dark",bo:"haclong",x:1120,doiHinh:[430,720,920]},
  3:{name:"NỘ DIỆM CHIẾN TƯỚNG",ten:"Nộ Diệm Chiến Tướng",goi:"NỘ DIỆM",title:"QUAN ĐỘ · TRÙM KHU VỰC",damage:86,speed:58,armor:0,notice:"NỘ DIỆM CHIẾN TƯỚNG XUẤT HIỆN!",gd2:"GIAI ĐOẠN 2 · MẶT ĐẤT BỐC LỬA!",reward:800,xp:3000,stones:7,kind:"flame",bo:"thietve",x:1700,tam:650}
};
function bossMapActive(){return !!regionalBossDefs[currentMap]}
function currentBossDef(){return regionalBossDefs[currentMap]||null}
// Boss mới xuất hiện không được đứng sát người chơi.
function bossTranhXa(){
 if(!boss||Math.abs(boss.x+46-player.x)>=330)return;
 boss.x=player.x<map().width/2?Math.min(map().width-180,player.x+460):Math.max(260,player.x-460);
}
function spawnMobs(){
 mobs=[];
 if(bmHt){boss=null;bossDefeated=false;updateBossHud();mobShots=[];spawnTimer=0;classicTemplates=[];eliteTemplates=[];return}
 if(map().safe){boss=null;bossDefeated=false;updateBossHud();populateDensity();return}
 var bd=currentBossDef();
 if(MAP_RIENG[currentMap]){MAP_RIENG[currentMap].doiHinh();goiBoss();populateDensity();return}
 if(currentMap===HC_MAP){hcDoiHinh();goiBoss();populateDensity();return}
 if(currentMap===XB_MAP){xbDoiHinh();goiBoss();populateDensity();return}
 if(bd&&bd.doiHinh){
  var starts=bd.doiHinh;var bh=Math.round((75+currentMap*12)*mobTune().hp);starts.forEach(function(x,i){mobs.push({x:x,y:382,w:38,h:40,hp:bh,max:bh,speed:52,home:x,range:210,face:-1,type:2})});
  goiBoss();populateDensity();return;
 }
 var cfg=map(),starts=currentMap===3?[430,1120,1900]:cfg.width>2300?[430,760,1120,1510,1900]:[400,720,1100,1540];
 var minLv=cfg.levelMin|| (currentMap===0?1:currentMap===1?8:20);
 var scale=1+Math.max(0,minLv-1)*.085;
 starts.forEach(function(x,i){
  var hp=Math.round((currentMap===0?35:currentMap===1?48:58)*scale*mobTune().hp);
  var elite=(i===starts.length-1);
  var eliteScale=elite?2.8:1;
  mobs.push({x:x,y:382,w:elite?46:36,h:elite?46:40,hp:Math.round(hp*eliteScale),max:Math.round(hp*eliteScale),
   speed:(42+Math.min(28,minLv*.35))*(elite?1.08:1),home:x,range:190+minLv*2+(elite?45:0),face:-1,
   type:(i+currentMap)%3,level:minLv+Math.floor(i/2),elite:elite,eliteRank:elite?1:0,
   eliteRole:elite?["assassin","guardian","mage","summoner"][(currentMap+i)%4]:"none",
   eliteDamage:elite?1.75:1,eliteReward:elite?Math.round(9+minLv*1.2):0,eliteXp:elite?Math.round(55+minLv*7):0,
   attackTimer:elite?.35:.65,baseSpeed:(42+Math.min(28,minLv*.35))*(elite&&((currentMap+i)%4===0)?1.28:1),
   eliteAbility:elite?eliteAbilityFor({elite:true,type:(i+currentMap)%3}):"none",
   abilityCooldown:elite?2.5:99,abilityTime:0,abilityActive:"",shieldHp:elite&&((currentMap+i)%4===1)?Math.round(hp*.35):0});
 });
 if(currentMap===3){var dk=mobs[mobs.length-1];dk.daiKich=true;dk.type=1;dk.eliteAbility="shield";dk.eliteRole="vanguard"}
 goiBoss();populateDensity();
}
var langNghi=0,LANG_NGHI=3; // giây Auto đứng nghỉ trong thôn trước khi trở lại bãi farm
function respawn(){
 var veLang=player.dead;
 if(pb&&pb.moMan)return;if(pb){pbHoiSinh();return}
 if(bmHt&&bmHt.xe){bmHoTongKet(false,"Đại hiệp đã gục");return}
 player.reviveFx=1.25;player.dead=false;player.hp=player.maxHp;player.inv=2;player.vx=0;player.vy=0;player.x=120;player.y=420-player.h;player.ground=true;player.hitStun=0;if(mn)mn.lai=true;if(hk)hk.lai=true;
 clearSkillRuntime();player.mp=maxMp();player.poisonTimer=0;player.burnTimer=0;player.slowTimer=0;eliteAdds=[];pendingReinforcements=[];autoTarget=null;
 mobs.forEach(function(m){if(m.hp>0){m.x=m.home;m.attackState="";m.attackElapsed=0;m.returning=false;m.an=m.roi=m.quet=m.meT=0}});
 mobShots=[];clearCurse();
 if(autoCombat&&veLang)autoGucNga();
 if(veLang&&!bmHt&&currentMap!==VILLAGE_MAP){
  var con=autoCombat;autoCombat=false; // changeMap vào thôn sẽ tắt hẳn Auto, nên cất trạng thái lại
  if(changeMap(VILLAGE_MAP)){player.x=VILLAGE_SPAWN;player.reviveFx=1.25;player.inv=2;showToast("Đã hồi sinh ở "+VILLAGE_NAME+(con?" · Auto sẽ tự quay lại "+MAP_TEN[autoFarmTargetMap]:""));if(con)langNghi=LANG_NGHI;saveCharacter()}
  autoCombat=con;updateHpUI();return;
 }
 updateHpUI();showToast("Đã hồi sinh");
}
function updateHpUI(){if(!hkBia)uiSet("hp",Math.ceil(player.hp)+" / "+player.maxHp,function(v){
 var k=Math.max(0,Math.min(1,player.hp/player.maxHp));el("hp").textContent="HP "+v;el("hpFill").style.width=k*100+"%";el("hpTrack").classList.toggle("nguy",k<.3);
})}
function spawnBoss(){
 var def=currentBossDef(),k=khoNay();if(!def)return;
 ndXoa();boss={x:def.x,y:320,w:92,h:100,hp:k.bossHp,max:k.bossHp,damage:def.damage*(k.dmgBoss||k.dmg),face:-1,speed:def.speed,attackTimer:2.0,telegraph:0,attackElapsed:0,attackKind:0,hitFlash:0,dead:false,attackCount:0,kind:def.kind,name:def.name,reward:Math.round(def.reward*k.gold),xp:Math.round(def.xp*k.xp),stones:def.stones+k.bossDa,kho:khoSo(),telMax:BOSS_NHIP[0].wind};
 bossDefeated=false;updateBossHud();showBossNotice(def.notice+(khoSo()?" · "+k.ten.toUpperCase():""));playSfx("bossRa");
}
function updateBossHud(){
 var hud=el("bossHud");if(!hud)return;
 var song=!!boss&&!boss.dead,def=currentBossDef(),cho=choBoss();if(!def){hud.style.display="none";return}var kt=khoSo()?" · "+khoNay().ten.toUpperCase():"";
 hud.style.display=boss||cho>0?"block":"none";
 el("bossName").textContent=(boss?boss.name||def.name:def.name)+kt;
 el("bossFill").style.width=(song?Math.max(0,boss.hp/boss.max*100):cho>0?(1-cho/BOSS_HOI)*100:0)+"%";el("bossFill").style.filter=song?"":"grayscale(1)";
 el("bossSub").textContent=song?Math.max(0,Math.ceil(boss.hp))+" / "+boss.max+" HP"+(boss.gd2?" · CUỒNG NỘ":"")+bossGhiChu():"⏳ Bia có bùa mới sau "+dongHo(cho);
}
function showBossNotice(t){el("bossNotice").textContent=t;el("bossNotice").style.display="block";bossNoticeTimer=2}
function damageBoss(amount,quiet,donThuong){ // donThuong: đòn thường có rung riêng (ddRung), không lóe đỏ
 if(!boss||boss.dead||boss.hp<=0)return;
 var finalDamage=Math.max(1,Math.round(amount*(boss.armorBreakTimer>0?1.25:1)));
 ghiST(Math.min(boss.hp,finalDamage));boss.hp=Math.max(0,boss.hp-finalDamage);boss.hitFlash=.18;updateBossHud();if(!quiet){playSfx("bossHit");if(!donThuong)hitFeedback(false)}
 if(boss.hp>0&&!boss.gd2&&boss.hp<=boss.max*BOSS_GD2){boss.gd2=true;boss.attackCount=0;updateBossHud();showBossNotice(currentBossDef().gd2);if(boss.kind==="flame")[-150,0,150].forEach(function(d){ndThemLua(boss.x+46+d)});shakePower=Math.max(shakePower,12)}
 if(boss.hp<=0)hamBoss();
}
var guardHeld=false,attackHeld=false;
// Trình duyệt không phát click cho ngón thứ hai, nên nút chiến đấu chạy ngay ở pointerdown. Chặn touchstart để không sinh click ma lên bảng vừa mở.
function nhan(b,fn){
 b.addEventListener("pointerdown",function(e){if(e.button)return;e.preventDefault();fn()});
 b.addEventListener("touchstart",function(e){if(e.cancelable)e.preventDefault()},{passive:false});
 b.addEventListener("click",function(e){if(!e.detail)fn()}); // bàn phím, trình đọc màn hình
}
// Nút mở bảng, menu: không chờ trình duyệt sinh click (dễ mất khi ngón nhích hoặc ngón khác đang giữ cần).
// ngay=true: chạy lúc vừa chạm. Còn lại chạy lúc nhấc tay, lệch ra ngoài tối đa 20px vẫn tính (ô chat cần vậy mới mở được bàn phím iPhone).
function nhanCham(b,ngay){
 var id=null;
 b.addEventListener("touchstart",function(e){
  if(e.cancelable)e.preventDefault();if(id!==null&&Array.prototype.some.call(e.touches,function(t){return t.identifier===id}))return;
  id=e.changedTouches[0].identifier;b.classList.add("nhan");if(ngay)b.click();
 },{passive:false});
 b.addEventListener("touchend",function(e){
  var t=Array.prototype.filter.call(e.changedTouches,function(t){return t.identifier===id})[0];if(!t)return;
  id=null;b.classList.remove("nhan");if(e.cancelable)e.preventDefault();if(ngay)return;
  var r=b.getBoundingClientRect();if(t.clientX>r.left-20&&t.clientX<r.right+20&&t.clientY>r.top-20&&t.clientY<r.bottom+20)b.click();
 },{passive:false});
 b.addEventListener("touchcancel",function(){id=null;b.classList.remove("nhan")});
}
// Safari iPhone có thể để trang lệch vài chục px sau khi xoay máy, ẩn thanh địa chỉ hoặc đóng bàn phím; khi đó chỗ bấm không trùng chỗ nhìn thấy.
function chinhKhung(){
 if(document.activeElement&&/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName))return;
 var v=window.visualViewport;if(window.scrollX||window.scrollY||v&&(v.offsetTop>.5||v.offsetLeft>.5))window.scrollTo(0,0);
}
// Nút giữ: chỉ nhả khi đúng ngón đang giữ rời ra, ngón khác không ảnh hưởng.
function nhanGiu(b,bat,tat){
 var id=null;
 function tha(e){if(id===null||e&&e.pointerId!==undefined&&e.pointerId!==id)return;id=null;b.classList.remove("active");tat()}
 b.addEventListener("pointerdown",function(e){if(e.button)return;id=e.pointerId;try{b.setPointerCapture(id)}catch(x){}b.classList.add("active");bat()});
 ["pointerup","pointercancel"].forEach(function(ev){window.addEventListener(ev,tha,true)});
 b.addEventListener("lostpointercapture",tha);window.addEventListener("blur",tha);
}
var guardAge=99;
var eliteAdds=[];
var pendingReinforcements=[];
