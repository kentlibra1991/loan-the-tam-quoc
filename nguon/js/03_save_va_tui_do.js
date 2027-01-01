// ----- XUẤT / NHẬP SAVE (v5.69) -----
function exportSaveData(){
 if(!saveCharacter())throw Error("không ghi được dữ liệu lưu");
 return {game:"tam_quoc_loan_the",ngay:new Date().toISOString(),character:JSON.parse(localStorage.getItem(SAVE_KEY)),map:currentMap,farm:farmPrefs};
}
function exportSave(){
 if(!macTraTruoc())return;
 try{
  var d=exportSaveData(),url=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:"application/json"})),a=document.createElement("a");
  a.href=url;a.download="loan_the_lv"+character.level+"_"+d.ngay.slice(0,16).replace(/[-:]/g,"").replace("T","_")+".json";
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},60000);showToast("Đã xuất save: "+a.download);
 }catch(e){hlLog("xuất save",e);showToast("Không xuất được save: "+e.message)}
}
// Trả về {save,map,farm} đã kiểm tra, hoặc ném lỗi có câu giải thích. Không ghi gì ở bước này.
function parseSaveFile(text){
 function obj(v){return !!v&&typeof v==="object"&&!Array.isArray(v)}
 function bad(why){throw Error(why)}
 var d;try{d=JSON.parse(text)}catch(e){bad("tệp không phải JSON hợp lệ")}
 if(!obj(d))bad("tệp không phải save của Loạn Thế");
 var wrap=d.game==="tam_quoc_loan_the",sv=wrap?d.character:d; // nhận cả tệp xuất và nội dung save thô
 if(!obj(sv)||!obj(sv.character)||!Array.isArray(sv.inventory)||!obj(sv.equipment))bad("tệp không phải save của Loạn Thế");
 if(/[<>]/.test(JSON.stringify(sv)))bad("tệp có ký tự lạ"); // tên món được đưa vào HTML
 var c=sv.character;
 if(!Number.isInteger(c.level)||c.level<1||c.level>70)bad("cấp nhân vật không hợp lệ");
 ["xp","points","gold","str","dex","int","vit"].forEach(function(k){if(!Number.isFinite(c[k])||c[k]<0)bad("chỉ số nhân vật bị hỏng: "+k)});
 if(sv.inventory.length>50)bad("túi đồ có hơn 50 món");
 function item(it,slot){
  if(!slot&&tmVatHopLe(it))return;
  if(!obj(it)||typeof it.name!=="string"||!slotNames[it.slot]||!rarityNames[it.rarity]||slot&&it.slot!==slot)bad("có món đồ bị hỏng");
  HL_ALLKEYS.concat("value","ilvl","reqLevel","enhanceLevel").forEach(function(k){if(it[k]!=null&&!(Number.isFinite(it[k])&&it[k]>=0))bad("chỉ số món "+it.name+" bị hỏng")});
 }
 sv.inventory.forEach(function(it){item(it)});
 if(sv.kho!=null){if(!Array.isArray(sv.kho)||sv.kho.length>KHO_MAX)bad("dữ liệu kho bị hỏng");sv.kho.forEach(function(it){item(it)})}
 Object.keys(equipment).forEach(function(k){if(sv.equipment[k]!=null)item(sv.equipment[k],k)});
 if(obj(sv.phoBan)&&sv.phoBan.hangCho!=null){if(!Array.isArray(sv.phoBan.hangCho))bad("dữ liệu phó bản bị hỏng");sv.phoBan.hangCho.forEach(function(it){item(it)})}
 return {save:sv,map:wrap&&Number.isInteger(d.map)?d.map:VILLAGE_MAP,farm:wrap&&obj(d.farm)?d.farm:null};
}
function importSaveText(text){
 if(!macTraTruoc())return false;
 var d;try{d=parseSaveFile(text)}catch(e){showToast("Không nhập được: "+e.message);return false}
 var c=d.save.character,worn=Object.keys(equipment).filter(function(k){return d.save.equipment[k]}).length;
 if(!window.confirm("Nhập nhân vật Lv."+c.level+" · "+c.gold+" vàng · "+d.save.inventory.length+" món trong túi · "+(d.save.kho||[]).length+" món trong kho · "+worn+" món đang mặc?\n\nNhân vật hiện tại (Lv."+character.level+") sẽ bị thay thế."))return false;
 saveCharacter();var old=localStorage.getItem(SAVE_KEY);
 try{
  if(old!==null)localStorage.setItem(SAVE_BACKUP_KEY,old); // không cất được bản cũ thì dừng, chưa ghi đè gì
  localStorage.setItem(SAVE_KEY,JSON.stringify(d.save));
 }catch(e){hlLog("nhập save",e);showToast("Không nhập được: bộ nhớ trình duyệt đầy. Nhân vật cũ còn nguyên.");return false}
 saveLocked=true;
 try{localStorage.setItem("tamquoc_current_map",String(d.map));localStorage.setItem(MOC_KEY,String(Date.now()));if(d.farm)localStorage.setItem(FARM_KEY,JSON.stringify(d.farm))}catch(e){hlLog("nhập save",e)}
 location.reload();return true;
}
function updateCharacterUI(){
 updateAutoFarmZoneUI();
 character.nextXp=xpForNext();
 if(el("mdTenChu"))el("mdTenChu").textContent="Tên: "+(tenNV||"chưa đặt");el("level").textContent="Lv. "+character.level+" "+mdTenHien();el("gold").textContent=character.gold+" vàng";
 el("xpText").textContent="EXP "+character.xp+" / "+character.nextXp;
 el("xpFill").style.width=Math.min(100,character.xp/character.nextXp*100)+"%";
 el("charSummary").textContent="Cấp "+character.level+" · Điểm cộng: "+character.points+" · Điểm kỹ năng: "+skillPoints+
  " · Công "+physicalDamage()+" · Chí mạng "+(critChance()*100).toFixed(1)+"% · Xuyên giáp "+(armorPen()*100).toFixed(0)+"% · Kháng "+(damageResist()*100).toFixed(0)+"%"+(defReduction()>0?" · DEF "+(+equippedStat("def").toFixed(1))+" (giảm "+(defReduction()*100).toFixed(1)+"%)":"")+(attackSpeed()>1?" · Tốc đánh +"+((attackSpeed()-1)*100).toFixed(0)+"%":"")+(equippedStat("lifesteal")>0?" · Hút máu "+(equippedStat("lifesteal")*100).toFixed(0)+"%":"");
 el("strVal").textContent=character.str+(equippedStat("str")?" (+"+(+equippedStat("str").toFixed(1))+")":"");el("dexVal").textContent=character.dex;el("intVal").textContent=character.int;el("vitVal").textContent=character.vit;
 Array.prototype.forEach.call(document.querySelectorAll("[data-stat]"),function(b){b.disabled=character.points<=0});
 if(CS_CHINH)el("csChinhDong").textContent="Chỉ số chính "+CS_CHINH[0].toUpperCase()+": mỗi điểm +"+(CS_CHINH[1]*100).toFixed(2).replace(".",",")+"% sát thương chiêu, đang +"+(csChinhPhan()*100).toFixed(1).replace(".",",")+"%";
 tuCongVe();updateSkillBadge();
 updateHpUI();
}
// Cộng tối đa n điểm, không lưu; trả về số điểm đã cộng.
function congDiem(stat,n){
 n=Math.min(n,character.points);if(!(n>0)||["str","dex","int","vit"].indexOf(stat)<0)return 0;
 character[stat]+=n;character.points-=n;
 if(stat==="vit"){var old=player.maxHp;player.maxHp=maxHp();player.hp=Math.min(player.maxHp,player.hp+(player.maxHp-old))}
 updateCharacterUI();return n;
}
// Tự cộng 5 điểm mỗi cấp vừa lên. Điểm còn dư từ trước giữ nguyên cho người chơi tự cộng. Lưu ở character.tuCong, riêng từng nhân vật.
var TU_CONG=[3,2];
function tuCongChu(n){var k=CS_CHINH[0];return k==="vit"?"+"+5*n+" VIT":"+"+TU_CONG[0]*n+" "+k.toUpperCase()+", +"+TU_CONG[1]*n+" VIT"}
function tuCongDiem(n){if(!character.tuCong||!CS_CHINH)return "";congDiem(CS_CHINH[0],TU_CONG[0]*n);congDiem("vit",TU_CONG[1]*n);return tuCongChu(n)}
function tuCongVe(){
 var h=el("tuCongHang");if(!h||!CS_CHINH)return;
 if(!h.firstChild){var b=mk("button");b.type="button";b.id="tuCongNut";b.onclick=function(){character.tuCong=!character.tuCong;tuCongVe();saveCharacter()};h.appendChild(farmRow("Tự cộng điểm khi lên cấp","Mỗi cấp "+tuCongChu(1)+". Điểm đang dư không bị đụng tới.",b))}
 var n=el("tuCongNut");n.textContent=character.tuCong?"BẬT":"TẮT";n.classList.toggle("active",!!character.tuCong);n.setAttribute("aria-pressed",String(!!character.tuCong));
}
function allocateStat(stat){if(congDiem(stat,1))saveCharacter()}
// Giữ nút +: cộng 1 ngay, sau 0,35 giây cộng 10 điểm/giây, thêm 1 giây nữa thì 40 điểm/giây. Chỉ lưu một lần lúc dừng.
var GIU_CHO=.35,GIU_TANG=1,GIU_CHAM=10,GIU_NHANH=40,giuCong=null;
function dungCong(){if(!giuCong)return;cancelAnimationFrame(giuCong.raf);giuCong=null;saveCharacter()}
function giuCongTick(now){
 var g=giuCong;if(!g)return;
 if(!g.nut.getClientRects().length||character.points<=0){dungCong();return} // đóng bảng, đổi tab hoặc hết điểm
 var dt=Math.min(.1,Math.max(0,(now-g.luc)/1000));g.luc=now;g.t+=dt; // máy khựng thì không cộng dồn bù
 if(g.t>GIU_CHO){
  g.du+=Math.min(dt,g.t-GIU_CHO)*(g.t<GIU_CHO+GIU_TANG?GIU_CHAM:GIU_NHANH);
  var n=Math.floor(g.du);if(n){g.du-=n;congDiem(g.stat,n);if(character.points<=0){dungCong();return}}
 }
 g.raf=requestAnimationFrame(giuCongTick);
}
function ganNutCong(b){
 var stat=b.getAttribute("data-stat");
 b.addEventListener("pointerdown",function(e){
  if(e.button)return;dungCong();if(!congDiem(stat,1))return;
  giuCong={nut:b,stat:stat,id:e.pointerId,t:0,du:0,luc:performance.now()};
  if(character.points<=0)dungCong();else giuCong.raf=requestAnimationFrame(giuCongTick);
 });
 b.addEventListener("touchstart",function(e){if(e.cancelable)e.preventDefault()},{passive:false}); // chặn menu nhấn giữ, bôi đen chữ
 b.addEventListener("click",function(e){if(!e.detail)allocateStat(stat)}); // detail 0 là bàn phím; chạm và chuột đã cộng ở pointerdown
 b.addEventListener("keydown",function(e){if(e.code==="Space"||e.code==="Enter")e.stopPropagation()}); // phím Space của game chặn mất nút bấm
}
window.addEventListener("pointermove",function(e){
 if(!giuCong||e.pointerId!==giuCong.id)return;var r=giuCong.nut.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dungCong();
},true);
["pointerup","pointercancel"].forEach(function(ev){window.addEventListener(ev,function(e){if(giuCong&&e.pointerId===giuCong.id)dungCong()},true)});
["blur","pagehide"].forEach(function(ev){window.addEventListener(ev,dungCong)});
document.addEventListener("visibilitychange",function(){if(document.hidden)dungCong()});
function gainXp(amount){
 if(lenhDo.tk)lenhDo.tk.exp+=amount;
 if(autoCombat)autoFarmStats.xp+=amount;
 if(character.level>=70){character.xp=0;updateCharacterUI();saveCharacter();return}
 character.xp+=amount;var leveled=0;
 while(character.level<70&&character.xp>=xpForNext()){character.xp-=xpForNext();character.level++;character.points+=5;skillPoints++;leveled++}
 if(character.level>=70)character.xp=0;
 if(leveled){var tuC=tuCongDiem(leveled);mnKhen("lenCap");checkUnlocks();playSfx("lenCap");var old=player.maxHp;player.maxHp=maxHp();player.hp=Math.min(player.maxHp,player.hp+(player.maxHp-old));showToast("LÊN CẤP "+character.level+"! "+(tuC?"Tự cộng "+tuC:"+5 thuộc tính")+" · +1 điểm kỹ năng");logs.unshift("Level up: Lv."+character.level);logs=logs.slice(0,3)}
 updateCharacterUI();saveCharacter();
}
function addRegionalSkillVfx(skillId){
 var id=currentMap===VILLAGE_MAP?0:currentMap;
 var warm=id===0||id===3||id===8||id===10||id===12;
 var cool=id===1||id===4||id===5||id===9||id===11||id===14;
 var palette=warm?{main:"#ff9b38",edge:"#ffe29a",glow:"#ff5b22"}:
  cool?{main:"#48baff",edge:"#d7f5ff",glow:"#167dff"}:
  {main:"#b78cff",edge:"#f0d8ff",glow:"#7545c8"};
 var kind=skillId==="phoenix"?"regionFlame":skillId==="roar"?"regionShock":"regionRune";
 var life=skillId==="phoenix"?.78:.62;
 skillEffects.push({type:kind,x:player.x+player.w/2,y:player.y+player.h*.58,life:life,max:life,face:player.face||1,main:palette.main,edge:palette.edge,glow:palette.glow,region:id});
}
function skillLearned(id){return skillRank(id)>0}
function skillColor(id){var d=skillById[id];return d?skillBranches.filter(function(b){return b.id===d.branch})[0].color:"#ffe29a"}
function maxMp(){return Math.round(60+(character.level-1)+(character.int-5)*2+(skillRank("focus")+skillRank("ltTam"))*12)}
function mpRegen(){return 4+(skillRank("focus")+skillRank("ltTam"))*.8+maxMp()*.01}
function skillReqLevel(def,nextRank){return def.req+(nextRank-1)*def.step}
function skillSpent(){return skillDefs.reduce(function(s,d){return s+skillRank(d.id)},0)}
function skillBlockReason(def){
 var r=skillRank(def.id);
 if(r>=def.max)return "ĐÃ TỐI ĐA";
 if(def.need&&skillRank(def.need[0])<def.need[1])return "CẦN "+skillById[def.need[0]].name.toUpperCase()+" CẤP "+def.need[1];
 if(character.level<skillReqLevel(def,r+1))return "CẦN LV."+skillReqLevel(def,r+1);
 if(skillPoints<=0)return "HẾT ĐIỂM";
 return "";
}
function hasLearnableSkill(){return skillPoints>0&&skillDefs.some(function(d){return !skillBlockReason(d)})}
function refreshVitals(){
 if(!player)return;
 var old=player.maxHp;player.maxHp=maxHp();player.hp=Math.min(player.maxHp,player.hp+Math.max(0,player.maxHp-old));
 player.mp=Math.min(maxMp(),player.mp);
}
function learnSkill(id){
 var def=skillById[id];if(!def||skillBlockReason(def))return false;
 var first=!skillRank(id);
 learnedSkills[id]=skillRank(id)+1;skillPoints--;
 if(first&&def.kind==="active"&&skillSlots.indexOf(id)<0){var free=skillSlots.indexOf(null);if(free>=0)skillSlots[free]=id}
 refreshVitals();updateCharacterUI();saveCharacter();renderSkills();
 playSfx("level");showToast((first?"Đã học ":"Nâng cấp ")+def.name+" · Cấp "+skillRank(id));
 return true;
}
function assignSkillSlot(id,index){
 var def=skillById[id];if(!def||def.kind!=="active"||!skillLearned(id)||index<0||index>=SKILL_SLOT_COUNT)return;
 var from=skillSlots.indexOf(id);
 if(from===index)skillSlots[index]=null;
 else{if(from>=0)skillSlots[from]=skillSlots[index];skillSlots[index]=id}
 saveCharacter();renderSkills();
}
function respecCost(){return character.level*20}
function respecSkills(){
 var spent=skillSpent(),cost=respecCost();
 if(!spent){showToast("Chưa học kỹ năng nào");return}
 if(character.gold<cost){showToast("Cần "+cost+" vàng để tẩy điểm");return}
 character.gold-=cost;skillPoints+=spent;learnedSkills={};skillSlots=oTrong();nhoKyNang=null;
 clearSkillRuntime();refreshVitals();player.hp=Math.min(player.hp,player.maxHp);
 updateCharacterUI();saveCharacter();renderSkills();showToast("Đã hoàn lại "+spent+" điểm kỹ năng");
}
// Dữ liệu lưu cũ hoặc hỏng: bỏ id lạ, giới hạn cấp, giữ nguyên bố cục ô của bản trước; save 4 ô thì ô 5–8 để trống.
function sanitizeSkills(savedSlots){
 var clean={};
 skillDefs.forEach(function(d){var r=Math.floor(Number(learnedSkills[d.id])||0);if(r>0)clean[d.id]=Math.min(d.max,r)});
 learnedSkills=clean;skillPoints=Math.max(0,Math.floor(Number(skillPoints)||0));
 var src=Array.isArray(savedSlots)?savedSlots:["slash","roar","phoenix"],seen={};
 skillSlots=oTrong().map(function(_,i){
  var id=src[i];
  if(typeof id!=="string"||!clean[id]||seen[id]||skillById[id].kind!=="active")return null;
  seen[id]=1;return id;
 });
}

var selectedSkill="slash",respecArmed=false;
function mk(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function renderSkills(){
 el("skillPoints").textContent="Điểm kỹ năng: "+skillPoints+" · Đã dùng: "+skillSpent()+" · Cấp "+character.level+" · Nội lực "+maxMp()+" (+"+mpRegen().toFixed(1)+"/giây)";
 var root=el("skillList");root.innerHTML="";
 var tree=mk("div","skTree"),side=mk("div","skSide");
 skillBranches.forEach(function(b){
  var col=mk("div","skCol");col.style.setProperty("--bc",b.color);
  var head=mk("div","skColHead",b.name);head.appendChild(mk("small","",b.note));col.appendChild(head);
  skillDefs.filter(function(d){return d.branch===b.id}).forEach(function(d){
   var r=skillRank(d.id),why=skillBlockReason(d),n=mk("button","skNode");n.type="button";n.setAttribute("data-skill",d.id);
   if(r)n.classList.add("learned");else if(why&&why!=="HẾT ĐIỂM")n.classList.add("locked");
   if(!why)n.classList.add("ready");
   if(d.ult)n.classList.add("ult");if(d.kind==="passive")n.classList.add("passive");
   if(d.id===selectedSkill)n.classList.add("selected");
   n.appendChild(knIcon(mk("span","skIcon"),d));
   var t=mk("span","skName",d.name);t.appendChild(mk("small","",r?r+"/"+d.max:!r&&character.level<d.req?"Lv."+d.req:"0/"+d.max));n.appendChild(t);
   var slot=skillSlots.indexOf(d.id);if(slot>=0)n.appendChild(mk("i","skSlotTag",tenO(slot)));
   n.onclick=function(){selectedSkill=d.id;respecArmed=false;renderSkills()};
   col.appendChild(n);
  });
  tree.appendChild(col);
 });
 renderSkillDetail(side);
 root.appendChild(tree);root.appendChild(side);
 updateSkillButtons();
}
function renderSkillDetail(side){
 var d=skillById[selectedSkill],r=skillRank(d.id),why=skillBlockReason(d);
 var box=mk("div","skDetail");box.style.setProperty("--bc",skillColor(d.id));
 var h=mk("div","skDetailHead");h.appendChild(knIcon(mk("span","skIcon"),d));
 var hh=mk("div");hh.appendChild(mk("b","",d.name));
 hh.appendChild(mk("small","",(d.ult?"Tuyệt kỹ":d.kind==="active"?"Chủ động":"Bị động")+(d.kind==="active"?" · "+d.mp+" nội lực · Hồi "+d.cd+" giây":"")));
 h.appendChild(hh);box.appendChild(h);
 var pips=mk("div","skPips");for(var i=0;i<d.max;i++)pips.appendChild(mk("i",i<r?"on":""));box.appendChild(pips);
 if(r)box.appendChild(mk("p","","Hiện tại: "+d.effect(r)));
 if(r<d.max)box.appendChild(mk("p","skNext",(r?"Cấp "+(r+1)+": ":"")+d.effect(r+1)));
 var learn=mk("button","skLearn",why||(r?"NÂNG CẤP (1 ĐIỂM)":"HỌC (1 ĐIỂM)"));learn.type="button";learn.id="skLearnBtn";learn.disabled=!!why;
 learn.onclick=function(){learnSkill(d.id)};box.appendChild(learn);
 if(d.kind==="active"&&r){
  box.appendChild(mk("div","skSlotLabel","Gắn vào ô kỹ năng (chạm lại để gỡ)"));
  for(var tr=0;tr<SKILL_SLOT_COUNT/SKILL_TRANG;tr++){
   box.appendChild(mk("div","skTrangTen","Trang "+(tr+1)));var row=mk("div","skSlots");
   skillSlots.slice(tr*SKILL_TRANG,(tr+1)*SKILL_TRANG).forEach(function(id,k){
    var ix=tr*SKILL_TRANG+k,b=mk("button",id===d.id?"on":"",(k+1)+" "+(id?"":"—"));if(id)b.appendChild(knIcon(mk("span","knNho"),skillById[id]));b.type="button";b.setAttribute("data-slot",ix);
    b.onclick=function(){assignSkillSlot(d.id,ix)};row.appendChild(b);
   });box.appendChild(row);
  }
 }
 side.appendChild(box);
 var rs=mk("button","skRespec",respecArmed?"CHẠM LẦN NỮA ĐỂ XÁC NHẬN":"TẨY ĐIỂM · "+respecCost()+" VÀNG");rs.type="button";rs.id="skRespecBtn";
 rs.disabled=!skillSpent();
 rs.onclick=function(){if(!respecArmed){respecArmed=true;renderSkills();return}respecArmed=false;respecSkills();renderSkills()};
 side.appendChild(rs);
}

// Chạy mỗi khung hình: chỉ ghi DOM khi trạng thái hiển thị thật sự đổi.
var skillUiCache={};
function uiSet(key,value,apply){if(skillUiCache[key]!==value){skillUiCache[key]=value;apply(value)}}
function updateSkillButtons(){
 if(!player)return;
 uiSet("trang",skillTrang,function(v){el("skillTrang").querySelector("small").textContent=(v+1)+"/"+SKILL_SLOT_COUNT/SKILL_TRANG});
 for(var i=0;i<SKILL_TRANG;i++)(function(i){
  var id=skillSlots[skillTrang*SKILL_TRANG+i],b=el("skill"+(i+1)),d=id&&skillById[id],cd=id?(skillCd[id]||0):0;
  uiSet("icon"+i,id||"",function(){
   knIcon(b.querySelector(".ico"),d);b.classList.toggle("empty",!d);b.classList.toggle("ult",!!(d&&d.ult));
   b.title=d?d.name+" · "+d.mp+" nội lực":"Ô trống · chạm để mở cây kỹ năng";b.setAttribute("aria-label",b.title);
  });
  uiSet("cool"+i,cd>0,function(v){b.classList.toggle("cooling",v)});
  uiSet("coolSo"+i,cd>0?(cd<1?cd.toFixed(1):Math.ceil(cd)):"",function(v){b.querySelector(".cdMask").textContent=v});
  if(cd>0)uiSet("coolPhan"+i,Math.round(cd/d.cd*100)+"%",function(v){b.querySelector(".cdMask").style.setProperty("--cd",v)});
  uiSet("nomp"+i,!!d&&player.mp<d.mp,function(v){b.classList.toggle("nomp",v)});
  uiSet("dead"+i,!!player.dead,function(v){b.disabled=v});
 })(i);
 if(nutGon)nutDaiVe();
 var mm=maxMp();
 uiSet("mp",Math.floor(player.mp)+"/"+mm,function(v){el("mpFill").style.width=Math.min(100,player.mp/mm*100)+"%";el("mpText").textContent="MP "+v});
 var buffs=[];
 if(player.shieldHp>0)buffs.push("@scale "+Math.ceil(player.shieldHp)+" · "+Math.ceil(player.shieldTimer)+"s");
 if(player.warTimer>0)buffs.push("@wargod +"+pct(player.warPower)+" · "+Math.ceil(player.warTimer)+"s");
 if(player.curseTimer>0)buffs.push("☠ -12% công · "+Math.ceil(player.curseTimer)+"s");
 if(player.hlCd>0&&hacLongActive())buffs.push("🐉 Long Ảnh · "+Math.ceil(player.hlCd)+"s");
 if(player.giapHp>0)buffs.push("🛡️ Thiết Vệ "+Math.ceil(player.giapHp));else if(player.giapCd>0&&boCount("thietve")>=6)buffs.push("🛡️ Thiết Vệ · "+Math.ceil(player.giapCd)+"s");
 if(kimThan())buffs.push("✨ Kim Thân -"+pct(KIM_THAN.giam));
 if(player.bnCon>0)buffs.push("🔥 Bạo Nộ +"+pct(BAO_NO.cong)+" · "+Math.ceil(player.bnCon)+"s");else if(player.bnCho>0&&tlDu())buffs.push("🔥 Bạo Nộ · "+Math.ceil(player.bnCho)+"s");
 var bt=tuongChu();if(bt)buffs.push(bt);
 if(buaExp>0)buffs.push("📜 EXP +25% · "+dongHo(buaExp));
 var bmb=bmChuBuff();if(bmb)buffs.push(bmb);
 uiSet("buffs",buffs.join("|"),function(){var r=el("buffRow");r.innerHTML="";buffs.forEach(function(t){var m=/^@(\w+) /.exec(t),e=mk("span","",m?t.slice(m[0].length):t);if(m)e.insertBefore(knIcon(mk("i","knBuff"),skillById[m[1]]),e.firstChild);r.appendChild(e)})});
}
function updateSkillBadge(){
 var on=hasLearnableSkill();
 el("gameMenuToggle").classList.toggle("hasPoints",on);
 var tab=document.querySelector('[data-menu-tab="skills"]');if(tab)tab.classList.toggle("hasPoints",on);
}

function clearSkillRuntime(){phXoa();
 skillTasks=[];skillProjectiles=[];
 if(!player)return;
 if(player.skillCast){player.skillCast=null;player.atk=0}
 player.dash=null;player.shieldHp=0;player.shieldTimer=0;player.warTimer=0;player.warPower=0;
}
// Trả về phần sát thương còn lại sau khi khiên Long Lân hấp thụ.
// Ba lớp khiên độc lập, trừ lần lượt: Long Lân, Thiết Vệ, Tào Nhân. Thêm lớp mới = thêm một dòng.
var KHIEN_LOP=[["shieldHp","#8ee9f0"],["giapHp","#a9c8f2"],["tuongHp","#ffd98a"],["thHp","#ffb06a"]];
function tongKhien(){return KHIEN_LOP.reduce(function(s,l){return s+(player[l[0]]||0)},0)}
function absorbDamage(amount){
 KHIEN_LOP.forEach(function(l){
  if(!(player[l[0]]>0)||!(amount>0))return;
  var a=Math.min(player[l[0]],amount);player[l[0]]-=a;amount-=a;
  floatDamage(player.x+player.w/2,player.y-26,"KHIÊN -"+Math.round(a),l[1]);
  if(player[l[0]]<=0){player[l[0]]=0;if(l[0]==="shieldHp"){player.shieldTimer=0;knVoKhien()}spawnParticles(player.x+player.w/2,player.y+24,l[1],18,150)}
 });
 return amount;
}


function skillTargets(){
 var out=[];
 function add(kind,o){out.push({kind:kind,ref:o,x:o.x+o.w/2,y:o.y+o.h/2})}
 mobs.forEach(function(m){if(m.hp>0&&!duoiDat(m))add("mob",m)});
 eliteAdds.forEach(function(a){if(a.hp>0)add("add",a)});
 if(boss&&bossMapActive()&&!boss.dead&&boss.hp>0)add("boss",boss);
 return out;
}
function targetAlive(t){return t.ref.hp>0&&!t.ref.dead&&!duoiDat(t.ref)}
function hitSkillTarget(t,id,mult,fx){
 if(!targetAlive(t))return false;
 fx=fx||{};
 var def=skillById[id],o=t.ref,cx=o.x+o.w/2,cy=o.y+o.h/2,crit=rollCritical();
 var raw=skillDamage()*(def.branch==="fire"?1+.06*skillRank("fireHeart"):1);
 var dmg=finalHitDamage(raw*mult,crit,t.kind==="boss"),color=crit?"#ffe16b":skillColor(id);
 mnDanh=true;baoNoTrung(o);klTrung(o);phTrung(o);thTrung(o);ctTrung(o);if(t.kind==="mob")dmg=anTuNhanDon(o,dmg);if(t.kind!=="add")dmg=dkChia(o,t.kind,dmg);
 addRegionalImpactVfx(cx,cy);floatDamage(cx,o.y-14,dmg,color);
 spawnParticles(cx,cy,color,crit?14:8,crit?150:110);
 var hpBefore=o.hp;if(t.kind==="boss")damageBoss(dmg);
 lifeSteal(hpBefore-Math.max(0,t.kind==="boss"?o.hp:o.hp-dmg));
 if(t.kind!=="boss"){
  if(t.kind==="add")ghiST(Math.min(o.hp,dmg));o.hp-=dmg;o.hitFlash=.18;o.x+=(fx.dir||0)*(fx.push||0);
  if(t.kind==="mob"){
   if(o.hp<=0){handleMobKill(o,def.name);thaiBinhSet(o);return true}
   if(fx.stun)o.stunT=Math.max(o.stunT||0,fx.stun*(tinhAnh(o)?.5:1));
   if(fx.slow)o.slowT=Math.max(o.slowT||0,fx.slow);
  }
 }
 if(fx.burn&&t.kind!=="add"&&o.hp>0){o.burnT=4;o.burnTick=.5;o.burnDmg=raw*fx.burn*(1+.15*skillRank("fireHeart"))*.5}
 thaiBinhSet(o);return true;
}
// test(dx,|dy|,target) với gốc là tâm nhân vật; Boss cao hơn nên được nới biên dọc.
function strikeArea(id,mult,test,fx){
 var px=player.x+player.w/2,py=player.y+player.h/2,n=0;
 skillTargets().forEach(function(t){
  var dx=t.x-px,dy=Math.abs(t.y-py);if(t.kind==="boss")dy=Math.max(0,dy-55);
  if(test(dx,dy,t)){
   var f={};for(var k in fx)f[k]=fx[k];
   if(!f.dir)f.dir=Math.sign(dx)||player.face;
   if(hitSkillTarget(t,id,mult,f))n++;
  }
 });
 if(n)playSfx("hit");return n;
}
function inFront(range,dir,height){return function(dx,dy){return dx*dir>=-12&&dx*dir<=range&&dy<height}}
function around(range,height){return function(dx,dy){return Math.abs(dx)<range&&dy<height}}
function later(delay,fn){skillTasks.push({t:delay,fn:fn})}
function vfx(type,x,y,life,extra){var f={type:type,x:x,y:y,life:life,max:life,face:1};for(var k in extra)f[k]=extra[k];skillEffects.push(f);return f}
function flashSkill(){el("skillFlash").style.opacity=".85";setTimeout(function(){el("skillFlash").style.opacity="0"},100)}

var skillActions={
 slash:function(d,r,dir){strikeArea("slash",d.mult(r),inFront(d.range,dir,75),{dir:dir,push:18});
  vfx("slash",player.x+player.w/2,player.y+player.h/2,knAnh("slash")?LT_DAI:.48,{face:dir});if(!knAnh("slash"))addRegionalSkillVfx("slash")},
 whirl:function(d,r){for(var i=0;i<4;i++)later(i*.16,function(){
   strikeArea("whirl",d.mult(r),around(d.range,80),{push:5});playSfx("swing");
   vfx("whirl",0,0,.26,{follow:true,r:d.range})})},
 dash:function(d,r,dir){player.dash={dir:dir,t:.3,hit:[],mult:d.mult(r),stun:d.stun(r),ghost:0};
  player.inv=Math.max(player.inv||0,.45);player.vy=Math.min(player.vy||0,0);if(knAnh("dash"))vfx("dashVet",player.x+player.w/2,player.y+player.h/2,.62,{face:dir,ds:player.dash})},
 musou:function(d,r,dir){
  player.inv=Math.max(player.inv||0,d.dur);
  for(var i=0;i<6;i++)(function(i){later(i*.15,function(){
   strikeArea("musou",d.mult(r),inFront(d.range,dir,95),{dir:dir,push:2,stun:.3});playSfx("swing");shakePower=Math.max(shakePower,5);
   vfx("musou",player.x+player.w/2+dir*95,player.y+player.h/2,.3,{face:dir,rot:(i*2.4)%3.1-1.5})})})(i);
  later(1.02,function(){
   strikeArea("musou",d.mult(r)*3.5,inFront(d.range+40,dir,110),{dir:dir,push:55,stun:.8});playSfx("boss");hitFeedback(true);flashSkill();
   vfx("musouEnd",player.x+player.w/2+dir*40,player.y+player.h/2,.5,{face:dir})})},
 roar:function(d,r){strikeArea("roar",d.mult(r),around(d.range,100),{push:18,slow:2+.3*r});
  vfx("roar",player.x+player.w/2,player.y+player.h/2,.48);if(!knAnh("roar"))addRegionalSkillVfx("roar")},
 scale:function(d,r){player.shieldMax=player.shieldHp=Math.round(player.maxHp*(.15+.05*r));player.shieldTimer=8;
  if(!knAnh("scale"))vfx("ring",0,0,.5,{follow:true,color:"#8ee9f0"})},
 heal:function(d,r){var v=Math.min(player.maxHp-player.hp,player.maxHp*(.14+.04*r));player.hp+=v;
  player.poisonTimer=player.burnTimer=player.slowTimer=0;updateHpUI();
  floatDamage(player.x+player.w/2,player.y-16,"+"+Math.round(v)+" HP","#8df0a4");
  vfx(knAnh("heal")?"knXuan":"ring",0,0,knAnh("heal")?.75:.6,{follow:true,color:"#8df0a4"});spawnParticles(player.x+player.w/2,player.y+30,"#8df0a4",20,110)},
 wargod:function(d,r){player.warPower=.2+.1*r;player.warTimer=10+2*r;updateCharacterUI();
  vfx(knAnh("wargod")?"knThan":"ring",0,0,knAnh("wargod")?.9:.7,{follow:true,face:player.face||1,color:"#ff6a4a"});shakePower=Math.max(shakePower,9);playSfx("boss")},
 phoenix:function(d,r,dir){skillProjectiles.push({x:player.x+player.w/2+dir*20,y:player.y+player.h/2,dir:dir,left:d.range,hit:[],mult:d.mult(r),burn:d.burn(r),age:0});
  if(!knAnh("phoenix"))addRegionalSkillVfx("phoenix")},
 thunder:function(d,r){
  var px=player.x+player.w/2,py=player.y+player.h/2;
  skillTargets().filter(function(t){return Math.abs(t.x-px)<d.range&&Math.abs(t.y-py)<190})
   .sort(function(a,b){return Math.abs(a.x-px)-Math.abs(b.x-px)}).slice(0,2+r)
   .forEach(function(t,i){later(i*.07,function(){
    if(!targetAlive(t))return;
    var o=t.ref;vfx(knAnh("thunder")?"knSet":"bolt",o.x+o.w/2,o.y+o.h,.34,{seed:Math.random()*99});
    hitSkillTarget(t,"thunder",d.mult(r),{stun:d.stun(r)});playSfx("set");shakePower=Math.max(shakePower,5)})})},
 meteor:function(d,r,dir){
  var n=6+2*r;
  for(var i=0;i<n;i++)(function(i){later(i*.14,function(){
   var px=player.x+player.w/2,py=player.y+player.h/2;
   var list=skillTargets().filter(function(t){return Math.abs(t.x-px)<d.range&&Math.abs(t.y-py)<190});
   var t=list.length?list[i%list.length]:null;
   var x=t?t.x+(Math.random()-.5)*50:px+dir*(60+Math.random()*(d.range-90)),y=t?t.ref.y+t.ref.h:player.y+player.h;
   x=Math.max(20,Math.min(map().width-20,x));
   vfx("meteor",x,y,.42);
   later(.42,function(){
    vfx(knAnh("meteor")?"knNo":"blast",x,y,.42);spawnParticles(x,y-8,"#ff9b52",12,170);shakePower=Math.max(shakePower,8);playSfx("no");
    strikeArea("meteor",d.mult(r),function(dx,dy,q){return Math.abs(q.x-x)<85+q.ref.w/2&&Math.abs(q.ref.y+q.ref.h-y)<80},{burn:d.burn(r),push:6});
   })})})(i)}
};
function skillReady(id){
 var d=skillById[id];
 return !!d&&skillLearned(id)&&!(skillCd[id]>0)&&player.mp>=d.mp&&!player.skillCast&&!player.dead&&!dialogOpen&&!(id==="dash"&&player.climbing);
}
// Người chơi bấm: chiêu bị từ chối vì đang tung chiêu khác hoặc sắp hồi xong thì nhớ lại 0,5 giây rồi tự tung.
var NHO_LENH=.5,nhoKyNang=null;
function bamKyNang(k){
 var ix=skillTrang*SKILL_TRANG+k,id=skillSlots[ix];nhoKyNang=null;
 if(castSkill(ix)||!id||player.dead||dialogOpen)return;
 if((player.skillCast||skillCd[id]>0)&&(skillCd[id]||0)<=NHO_LENH)nhoKyNang={id:id,con:NHO_LENH};
}
function nhoKyNangTick(dt){
 var n=nhoKyNang;if(!n)return;
 var ix=skillSlots.indexOf(n.id);if((n.con-=dt)<0||ix<0||player.dead||dialogOpen){nhoKyNang=null;return}
 if(!player.skillCast&&!(skillCd[n.id]>0)){nhoKyNang=null;castSkill(ix)}
}
function doiTrangKyNang(){skillTrang=(skillTrang+1)%(SKILL_SLOT_COUNT/SKILL_TRANG);updateSkillButtons()}
function castSkill(index){
 var id=skillSlots[index],def=id&&skillById[id];
 if(player.dead||dialogOpen)return false;
 if(!def){showToast("Ô "+tenO(index)+" đang trống · Mở MENU → KỸ NĂNG để gắn");return false}
 if(skillCd[id]>0||player.skillCast)return false;
 if(player.mp<def.mp){showToast("Không đủ nội lực ("+def.mp+")");return false}
 if(!skillReady(id))return false;
 player.mp-=def.mp;skillCd[id]=def.cd;
 player.skillCast={id:id,elapsed:0,duration:def.dur,impact:def.impact,resolved:false,face:player.face||1,mobile:!!def.mobile,loops:def.loops||1};
 player.atk=def.dur;player.attackStage=3;player.comboWindow=0;player.attackFacing=player.skillCast.face;player.attackResolved=true;if(!def.self)dkRa(3,true,Math.max(.2,def.impact+.08));
 playSfx(HIEU_AM["kn_"+id]?"kn_"+id:"skill");combatMessage(def.name.toUpperCase());updateSkillButtons();
 return true;
}
function updateSkillSystem(dt){
 Object.keys(skillCd).forEach(function(id){skillCd[id]=Math.max(0,skillCd[id]-dt*anHoi())});
 if(player.dead){if(player.skillCast||player.dash||skillTasks.length||player.warTimer>0||player.shieldHp>0)clearSkillRuntime()}
 else player.mp=Math.min(maxMp(),player.mp+mpRegen()*dt);
 if(player.shieldTimer>0){player.shieldTimer-=dt;if(player.shieldTimer<=0){player.shieldTimer=0;player.shieldHp=0;knVoKhien()}}
 if(player.warTimer>0){player.warTimer-=dt;if(player.warTimer<=0){player.warTimer=0;player.warPower=0;updateCharacterUI()}}
 var sc=player.skillCast;
 if(sc){
  sc.elapsed+=dt;
  if(!sc.resolved&&sc.elapsed>=sc.impact){
   sc.resolved=true;var d=skillById[sc.id];
   if(!d.mobile&&!d.self&&sc.id!=="dash"&&(!knAnh(sc.id)||sc.id==="meteor"))flashSkill();
   skillActions[sc.id](d,skillRank(sc.id),sc.face);
  }
  if(sc.elapsed>=sc.duration){player.skillCast=null;player.atk=0}
 }
 if(player.dash){
  var ds=player.dash;ds.t-=dt;ds.ghost-=dt;
  if(ds.ghost<=0){ds.ghost=.045;vfx("dash",player.x+player.w/2,player.y+player.h/2,.28,{face:ds.dir})}
  strikeArea("dash",ds.mult,function(dx,dy,t){if(Math.abs(dx)>=34+t.ref.w/2||dy>=70||ds.hit.indexOf(t.ref)>=0)return false;ds.hit.push(t.ref);return true},{dir:ds.dir,push:14,stun:ds.stun});
  if(ds.t<=0)player.dash=null;
 }
 if(skillTasks.length){
  var run=skillTasks;skillTasks=[];
  run.forEach(function(k){k.t-=dt;if(k.t<=0)k.fn();else skillTasks.push(k)});
 }
 skillProjectiles=skillProjectiles.filter(function(p){
  var step=Math.min(p.left,620*dt);p.x+=p.dir*step;p.left-=step;p.age+=dt;
  if(Math.random()<.7)particles.push({x:p.x-p.dir*20,y:p.y+(Math.random()-.5)*30,vx:-p.dir*60,vy:-20,life:.35,max:.45,size:3+Math.random()*3,color:Math.random()<.5?"#ff8b35":"#ffe29a"});
  skillTargets().forEach(function(t){
   if(p.hit.indexOf(t.ref)<0&&Math.abs(t.x-p.x)<30+t.ref.w/2&&Math.abs(t.y-p.y)<45+t.ref.h/2){
    p.hit.push(t.ref);hitSkillTarget(t,"phoenix",p.mult,{dir:p.dir,push:30,burn:p.burn});playSfx("no");shakePower=Math.max(shakePower,6)}
  });
  if(p.left<=0){vfx(knAnh("meteor")?"knNo":"blast",p.x,p.y+16,.36,{co:.75});return false}
  return p.x>-60&&p.x<map().width+60;
 });
 skillTargets().forEach(function(t){
  var o=t.ref;if(!(o.burnT>0))return;
  o.burnT-=dt;o.burnTick-=dt;
  if(o.burnTick<=0){
   o.burnTick+=.5;var bd=Math.max(1,Math.round(o.burnDmg));if(t.kind==="mob")bd=anTuNhanDon(o,bd,true);
   floatDamage(t.x,o.y-4,bd,"#ff9b52");spawnParticles(t.x,t.y,"#ff8b35",3,60);
   if(t.kind==="boss")damageBoss(bd,true);
   else{if(t.kind==="add")ghiST(Math.min(o.hp,bd));o.hp-=bd;if(o.hp<=0)handleMobKill(o,"thiêu đốt")}
  }
 });
}
// Auto: hồi phục khi nguy cấp, tuyệt kỹ chỉ dành cho Boss, Tinh Anh hoặc đám đông.
function autoSelfSkill(){
 var ratio=player.hp/player.maxHp;
 for(var i=0;i<SKILL_SLOT_COUNT;i++){
  var id=skillSlots[i];
  if((id==="heal"&&ratio<.55||id==="scale"&&ratio<.8&&!(player.shieldHp>0))&&skillReady(id))return castSkill(i);
 }
 return false;
}
// Chiêu buff Auto bật khi mục tiêu đã gần mà chưa đánh. Mỗi nhân vật tự khai: id · con: buff còn không · to: chỉ khi gặp boss, Tinh Anh hoặc từ 3 quái · tam: khoảng cách tới mục tiêu
var BUFF_TRUOC=[],BUFF_TAM=420;
function khienCon(){return player.shieldHp>0}
function autoBuffTruoc(){
 var t=autoTarget,c=player.x+player.w/2;
 if(!BUFF_TRUOC.length||!t||t.kind==="loot"||t.kind==="bia"||!(t.ref.hp>0)||player.climbing||!player.ground||pb&&(pbDeDoa()||dtTrongLua(c,4)))return false;
 var o=t.ref,xa=Math.abs(o.x+o.w/2-c);if(xa>BUFF_TAM||!o.fly&&Math.abs(o.y+o.h-player.y-player.h)>160)return false;
 var to=t.kind==="boss"||o.elite||o.anTu||o.laBoss||skillTargets().filter(function(q){return Math.abs(q.x-c)<300}).length>=3;
 return BUFF_TRUOC.some(function(b){var i=skillSlots.indexOf(b.id);return i>=0&&(!b.to||to)&&xa<=(b.tam||BUFF_TAM)&&!b.con()&&skillReady(b.id)&&castSkill(i)});
}
function autoCastSkill(t,dx,dy){
 if(pb&&(pbDeDoa()||dtTrongLua(player.x+player.w/2,4)))return false;
 var near=skillTargets().filter(function(q){return Math.abs(q.x-player.x-player.w/2)<300}).length;
 var big=t.kind==="boss"||t.ref.elite||t.ref.anTu||t.ref.laBoss||near>=3;
 var order=skillSlots.map(function(_,i){return i}).filter(function(i){return skillSlots[i]&&skillReady(skillSlots[i])}).sort(function(a,b){return skillById[skillSlots[b]].cd-skillById[skillSlots[a]].cd});
 for(var k=0;k<order.length;k++){
  var id=skillSlots[order[k]],d=skillById[id];
  if(id==="heal"||id==="scale"||d.ult&&!big||id==="dash"&&pb&&dtTrongLua(player.x+player.w/2+(dx<0?-1:1)*d.range,10))continue;
  if(id==="wargod"){if(Math.abs(dx)<260)return castSkill(order[k]);continue}
  var vertical=id==="thunder"||id==="meteor"?150:id==="roar"?90:65;
  if(Math.abs(dx)<=d.range*.85&&Math.abs(dy)<vertical)return castSkill(order[k]);
 }
 return false;
}

