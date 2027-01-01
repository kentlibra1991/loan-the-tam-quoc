// ----- CẤP VẬT PHẨM (v5.69): mọi món rơi đều đi qua createDropItem; đồ cũ không có ilvl được coi là cấp 1 và giữ nguyên chỉ số -----
var ILVL_RANGE={0:[1,12],1:[10,25],3:[35,52]}; // Hắc Phong Động và Quan Độ: xem KHO
function itemLevel(it){return Math.max(1,Number(it&&it.ilvl)||1)}
function rollItemLevel(mapId,lv){
 var m=maps[mapId]||{},r=KHO[mapId]?KHO[mapId][khoMuc(mapId)].ilvl:ILVL_RANGE[mapId]||[m.levelMin||1,m.levelMax||m.levelMin||1];
 return Math.max(r[0],Math.min(r[1],lv-2+Math.floor(Math.random()*4)));
}
// muc (tùy chọn) = {map,ilvl}: món không rơi tại chỗ đang đứng, ví dụ Rương Ngày mở trong làng.
function createDropItem(rarity,prefix,muc){
 var base=itemBases[Math.floor(Math.random()*itemBases.length)],lv=character.level||1,ilvl=muc?muc.ilvl:rollItemLevel(currentMap,lv);
 var mult=[1,1.35,1.8,2.5,3.5][rarity],k=1+.12*(ilvl-1); // k chỉ nhân Công và HP; tốc chạy và dòng phần trăm không theo cấp
 var it={id:itemSeq++,name:(prefix||"")+base.name,icon:base.icon,slot:base.slot,rarity:rarity,ilvl:ilvl,reqLevel:Math.max(1,Math.min(lv,ilvl-2)),
  atk:Math.round((base.atk||0)*mult*k),hp:Math.round((base.hp||0)*mult*k),speed:Math.round((base.speed||0)*mult),value:Math.round([12,30,75,180,500][rarity]*(1+.04*(ilvl-1)))};
 applyDropFaction(it,muc&&muc.map);return rollItemAffixes(it,rarity);
}










function sortInventory(){
 if(!inventory.length){showToast("Túi đồ đang trống");return}
 var slotOrder={weapon:0,armor:1,helmet:2,boots:3,ring:4,amulet:5};
 inventory.sort(function(a,b){
  var r=(b.rarity||0)-(a.rarity||0);if(r)return r;
  var s=(slotOrder[a.slot]??99)-(slotOrder[b.slot]??99);if(s)return s;
  var v=(b.value||0)-(a.value||0);if(v)return v;
  return String(a.name||"").localeCompare(String(b.name||""),"vi");
 });
 selectedItem=-1;selectedEquip="";
 renderInventory();saveCharacter();showToast("Đã sắp xếp túi đồ theo phẩm chất và loại");
}

var pendingQuickSale=null;




function closeQuickSell(){pendingQuickSale=null;el("quickSellConfirm").style.display="none"}




function oHTML(it,vien){return (vien?vienBoc(it,"28px",false,false,vienGoc(it)):iconHTML(it,"28px"))+(enhancementLevel(it)?'<span style="position:absolute;left:2px;bottom:0;font-size:9px;color:#ffe08b;font-weight:1000">+'+enhancementLevel(it)+'</span>':"")+(isHacLong(it)?"":'<span class="qty">'+itemLevel(it)+'</span>')+(isUpgrade(it)?'<span class="up">▲</span>':"")+(it.locked?'<span style="position:absolute;right:2px;top:0;font-size:10px">🔒</span>':"")+(it.fav?'<span style="position:absolute;left:2px;top:0;font-size:11px;color:#ffd766">★</span>':"")}
function dangHien(id){return el(id).getClientRects().length>0}
function chonMon(i,slot){
 selectedItem=i;selectedEquip=slot;chKetQua=null;renderInventory();
 el("itemDetail").scrollTop=0;el("monPop").querySelector("[data-dong]").focus({preventScroll:true});
}
function dongTuiPop(){
 var i=selectedItem,k=selectedEquip;selectedItem=-1;selectedEquip="";el("monPop").style.display=el("boPop").style.display="none";renderInventory();
 var b=document.querySelector(i>=0?'[data-bag-index="'+i+'"]':'[data-equip-slot="'+k+'"]');if(b&&dangHien("inventory"))b.focus({preventScroll:true});
}
function datLoc(v){bagFilter=v;el("bagFilter").value=v;renderInventory()}
function renderTuiChiSo(){
 function pt(v){return +(v*100).toFixed(1)+"%"}
 function cong(k){var v=+equippedStat(k).toFixed(1);return character[k]+(v?" (+"+v+")":"")}
 el("tuiCo").textContent="Lv."+character.level+" · "+character.gold+" vàng · "+enhancementStones+" đá";
 el("tuiChiSo").innerHTML=[["Công",physicalDamage()],["Công kỹ năng",skillDamage()],["HP tối đa",maxHp()],["Nội lực",maxMp()],
  ["DEF",+equippedStat("def").toFixed(1)],["DEF giảm đòn",pt(defReduction())],["Kháng",pt(damageResist())],["Xuyên giáp",pt(armorPen())],
  ["Chí mạng",pt(critChance())+" · ×"+(+(1.75+equippedStat("critDmg")).toFixed(2))],["Tốc đánh",pt(attackSpeed())],["Tốc chạy",Math.round(moveSpeed())],["Hút máu",pt(equippedStat("lifesteal"))],
  ["STR",cong("str")],["DEX",cong("dex")],["INT",cong("int")],["VIT",cong("vit")]].map(function(r){return "<div><span>"+r[0]+"</span><b>"+r[1]+"</b></div>"}).join("");
}
function renderInventory(){
 var grid=el("bagGrid"),thay=0;grid.innerHTML="";
 for(var i=0;i<50;i++){
  var it=inventory[i];if(bagFilter!=="all"&&(!it||!bagMatch(it)))continue;
  var b=document.createElement("button");b.type="button";b.className="bagSlot"+(selectedItem===i?" selected":"")+boLop(it)+(vienCo(it)?" coV":"");b.setAttribute("data-bag-index",i);b.style.borderColor=it?rarityColors[it.rarity]:"#687687";b.innerHTML=it?oHTML(it,true):"";
  if(it)b.setAttribute("aria-label",tenMon(it)+(isUpgrade(it)?", mạnh hơn món đang mặc":""));else b.tabIndex=-1;
  grid.appendChild(b);thay++;
 }
 if(!thay)grid.innerHTML="<div class='tuiTrong'>Không có món nào khớp bộ lọc.</div>";
 document.querySelectorAll("#bagFilterRow [data-loc]").forEach(function(b){var on=b.getAttribute("data-loc")===bagFilter;b.classList.toggle("active",on);b.setAttribute("aria-pressed",on)});
 el("bagCount").textContent=inventory.length+" / 50";
 el("bagUnlockAllBtn").textContent="🔓 MỞ KHÓA ("+inventory.filter(function(it){return it.locked}).length+")";
 var eg=el("equipmentGrid");eg.innerHTML="";
 Object.keys(slotNames).forEach(function(k){var it=equipment[k],lv=enhancementLevel(it),b=document.createElement("button");b.type="button";b.className="equipSlot"+boLop(it)+(vienCo(it)?" coV":"")+(selectedEquip===k?" selected":"");b.setAttribute("data-equip-slot",k);b.setAttribute("aria-label",slotNames[k]+": "+(it?tenMon(it):"trống"));b.style.borderColor=it?rarityColors[it.rarity]:"#687687";b.innerHTML="<small>"+slotNames[k]+"</small><b>"+(it?vienBoc(it,"30px",true,!!boCua(it)&&boCount(it.setId)>=6):"—")+"</b>"+(lv?"<em>+"+lv+"</em>":"")+"<span>"+(it?it.name:"Trống")+"</span>";eg.appendChild(b)});
 var bo=Object.keys(BO).filter(function(id){return boCount(id)}).map(function(id){return BO[id].bieu+" "+BO[id].ten+" "+boCount(id)+"/6"}),phe=equippedFactionSet();
 if(phe)bo.push("Phe "+phe.def.name+" "+phe.count+"/6");
 el("boNhan").textContent=(bo.join(" · ")||"Bộ trang bị")+" ›";
 renderTuiChiSo();renderHacLongStatus();renderFactionSetStatus();
 showItemDetail();
}

var SCORE_WEIGHT={atk:2.4,hp:.035,speed:1.8,crit:115,critDmg:60,pen:95,resist:100,skillPower:90,def:1.7,str:4.8,physDmg:160,atkSpeed:130,speedPct:300,lifesteal:400};
// lv: chấm điểm như thể món đồ ở cấp cường hóa này; bỏ trống = cấp thật của món.
function equipmentScore(it,lv){
 return it?Object.keys(SCORE_WEIGHT).reduce(function(t,k){return t+itemStat(it,k,lv)*SCORE_WEIGHT[k]},0):0;
}
function isUpgrade(it){return !!it&&!!slotNames[it.slot]&&meetsItemLevel(it)&&(!equipment[it.slot]||equipmentScore(it)>equipmentScore(equipment[it.slot])+.01)}
function compareEquipment(item,current){
 if(!item)return "";
 if(!current)return "<div style='margin-top:7px;color:#7fe0a0;font-weight:900'>↑ Ô trang bị đang trống · Có thể nâng cấp</div>";
 function color(d){return d>.01?"#79e2a1":d<-.01?"#ff9292":"#e8d39b"}
 function label(d){return d>.01?"TỐT HƠN":d<-.01?"YẾU HƠN":"TƯƠNG ĐƯƠNG"}
 function num(d){return (d>0?"+":"")+d.toFixed(1)}
 var delta=equipmentScore(item)-equipmentScore(current),lv=enhancementLevel(current),same="";
 if(enhancementLevel(item)!==lv){lv=Math.max(lv,enhancementLevel(item));var d2=equipmentScore(item,lv)-equipmentScore(current,lv);same="<br><span style='color:"+color(d2)+"'>Nếu cùng cấp cường hóa (+"+lv+"): "+label(d2)+" ("+num(d2)+")</span>"}
 return "<div style='margin-top:7px;padding:6px;border-radius:6px;background:#101923;color:"+color(delta)+"'><b>So với đang mặc: "+label(delta)+"</b><br>Chênh lệch sức mạnh ước tính: "+num(delta)+same+"</div>";
}
// Mỗi ô lấy món điểm cao nhất đủ cấp trong túi. Ô đang mặc đồ Hoàng Kim được giữ nguyên.
function equipBest(){
 var n=0;
 Object.keys(equipment).forEach(function(slot){
  var cur=equipment[slot],best=null;if(cur&&(isHacLong(cur)||(Number(cur.rarity)||0)>=HL_RARITY))return;
  inventory.forEach(function(it){if(it.slot===slot&&isUpgrade(it)&&(!best||equipmentScore(it)>equipmentScore(best)))best=it});
  if(!best)return;
  var i=inventory.indexOf(best);if(cur)inventory[i]=cur;else inventory.splice(i,1);
  equipment[slot]=best;n++;
 });
 if(!n){showToast("Đang mặc đồ tốt nhất rồi");return 0}
 if(inventory.length<50)bagFullNotified=false;
 selectedItem=-1;selectedEquip="";player.maxHp=maxHp();player.hp=Math.min(player.hp,player.maxHp);updateCharacterUI();saveCharacter();renderInventory();showToast("Đã thay "+n+" món tốt hơn");return n;
}



// ----- C3. CƯỜNG HÓA: đồ trong túi và đồ đang mặc (v5.70.1) -----
var CH_MAX=12; // cấp tối đa, chỉ khai báo ở đây
var enhanceRates=[100,95,90,85,80,70,60,50,40,30,20,15]; // ô thứ n: tỉ lệ từ +n lên +(n+1), phải đủ CH_MAX ô
function enhancementLevel(it){return Math.max(0,Math.min(CH_MAX,Math.floor(Number(it&&it.enhanceLevel)||0)))}
function monDangChon(){return selectedItem>=0?inventory[selectedItem]||null:selectedEquip?equipment[selectedEquip]||null:null}
// Kết quả ghi ngay dưới nút cường hóa; không báo nổi vì sẽ che cửa sổ món đồ.
var chKetQua=null;
function chBao(it,chu,duoc){chKetQua={it:it,chu:chu,duoc:!!duoc};renderInventory()}
function enhanceSelectedItem(){
 var it=monDangChon();if(!it)return;
 if(it.thu){chBao(it,"Đồ mặc thử không cường hóa được, hãy gõ /mac kèm cấp hoặc /cuong");return}
 var lv=enhancementLevel(it);
 if(lv>=CH_MAX){chBao(it,"Trang bị đã đạt cấp cường hóa tối đa +"+CH_MAX);return}
 var cost=enhancementCost(lv),rate=enhanceRates[lv];
 if(character.gold<cost.gold){chBao(it,"Lên +"+(lv+1)+" cần "+cost.gold+" vàng, còn thiếu "+(cost.gold-character.gold));return}
 if(enhancementStones<cost.stones){chBao(it,"Lên +"+(lv+1)+" cần "+cost.stones+" đá, còn thiếu "+(cost.stones-enhancementStones));return}
 character.gold-=cost.gold;enhancementStones-=cost.stones;viecDem("ch");
 if(Math.random()*100<rate){it.enhanceLevel=lv+1;playSfx("cuongOk")}else playSfx("cuongHong");
 refreshVitals();updateCharacterUI();saveCharacter();
 if(enhancementLevel(it)>lv)chBao(it,"Cường hóa thành công · "+it.name+" +"+it.enhanceLevel,true);
 else chBao(it,"Lên +"+(lv+1)+" thất bại (tỉ lệ "+rate+"%) · Đồ vẫn giữ +"+lv);
}
function enhancementCost(level){return {gold:Math.round(120*Math.pow(1.72,level)),stones:Math.max(1,Math.ceil((level+1)/2))}}
function renderEnhancementPanel(it){
 var lv=enhancementLevel(it),box=el("monCh"),giuFocus=document.activeElement&&document.activeElement.id==="chNut";
 if(lv>=CH_MAX)box.innerHTML="<div class='chGia'>⚒ Đã đạt cấp cường hóa tối đa +"+CH_MAX+"</div>";
 else{
  var c=enhancementCost(lv),thieu=function(co,can,ten){return "<span"+(co<can?" class='thieu'":"")+">"+can+" "+ten+" <small>(có "+co+")</small></span>"};
  box.innerHTML="<div class='chGia'>"+thieu(character.gold,c.gold,"vàng")+thieu(enhancementStones,c.stones,"đá")+"</div><button type='button' id='chNut'>⚒ CƯỜNG HÓA +"+(lv+1)+" · TỈ LỆ "+enhanceRates[lv]+"%</button>";
  el("chNut").onclick=enhanceSelectedItem;if(giuFocus)el("chNut").focus({preventScroll:true});
 }
 var kq=document.createElement("div");kq.id="chKetQua";kq.setAttribute("aria-live","polite");
 if(chKetQua&&chKetQua.it===it){kq.textContent=chKetQua.chu;kq.className=chKetQua.duoc?"duoc":"hong"}
 else kq.textContent=lv>=CH_MAX?"":"Thất bại chỉ mất vàng và đá, không mất đồ, không tụt cấp.";
 box.appendChild(kq);
}
// Bảng chỉ số của một món: hiện tại, cấp cường hóa kế tiếp, chênh lệch với món đang mặc cùng ô (chỉ với đồ trong túi).
function bangChiSo(it,mac){
 var lv=enhancementLevel(it),sau=lv<CH_MAX;
 function f(s,v){return s[2]?+(v*100).toFixed(1)+"%":+v.toFixed(1)}
 return "<table><tr><th></th><th>Hiện tại</th>"+(sau?"<th>Lên +"+(lv+1)+"</th>":"")+(mac?"<th>So đồ mặc</th>":"")+"</tr>"+STAT_LABEL.map(function(s){
  var k=s[0];if(!it[k]&&!(mac&&mac[k]))return "";
  var v=itemStat(it,k),d=mac?v-itemStat(mac,k):0,z=Math.abs(d)<(s[2]?.0005:.05);
  return "<tr><td>"+s[1]+(k==="pen"?"<br><small>chỉ với boss bản đồ</small>":"")+"</td><td>"+(it[k]?f(s,v):"—")+"</td>"+(sau?"<td class='tang'>"+(it[k]?f(s,itemStat(it,k,lv+1)):"")+"</td>":"")+(mac?"<td class='"+(z?"":d>0?"tang":"giam")+"'>"+(z?"=":(d>0?"▲ ":"▼ ")+f(s,Math.abs(d)))+"</td>":"")+"</tr>";
 }).join("")+"</table>";
}
function showItemDetail(){
 var it=monDangChon(),tui=selectedItem>=0,pop=el("monPop");el("itemActions").innerHTML="";
 if(!it){pop.style.display="none";return}
 pop.style.display="flex";
 var mac=tui?equipment[it.slot]:null,bo=boCua(it),phe=factionOf(it),du=meetsItemLevel(it);
 el("monAnh").innerHTML=vienBoc(it,"40px",true);el("monAnh").className=(boLop(it)+(vienCo(it)?" coV":"")).trim();
 el("monTen").textContent=tenMon(it);el("monTen").style.color=rarityColors[it.rarity];
 el("monLoai").textContent=(bo&&bo.mon[it.itemKey].kindName||slotNames[it.slot])+" · "+rarityNames[it.rarity]+(it.bac&&bo?" · Bậc "+it.bac:"")+" · "+(tui?"Trong túi":"Đang mặc")+(it.thu?" · 🧪 ĐỒ THỬ":"")+(it.locked?" · 🔒 Khóa":"")+(it.fav?" · ★":"");
 var h="<div class='monPhu'>"+(it.reqLevel?"<span class='"+(du?"tang":"giam")+"'>Yêu cầu Lv."+it.reqLevel+(du?"":" (đang Lv."+character.level+")")+"</span>":"")+(isHacLong(it)?"":"<span>Cấp đồ "+itemLevel(it)+"</span>")+(phe?"<span style='color:"+phe.color+"'>Phe "+phe.name+"</span>":"")+"<span>Bán "+itemValue(it)+" vàng</span></div>"+bangChiSo(it,mac);
 if(tui){
  h+=compareEquipment(it,mac);
  var boMac=boCua(mac);if(boMac&&boMac!==bo){var n=boCount(mac.setId);h+="<div class='monCanh'>⚠ Mặc món này thì bộ "+boMac.ten+" giảm từ "+n+"/6 còn "+(n-1)+"/6. Chênh lệch ở trên chưa tính thưởng bộ.</div>"}
 }
 el("itemDetail").innerHTML=h;
 renderEnhancementPanel(it);
 if(tui){addItemButton(du?"MẶC":"CẦN LV."+it.reqLevel,equipSelected).className="mac";if(!du)el("itemActions").lastChild.disabled=true}
 else addItemButton("THÁO",unequipSelected).className="mac";
 addItemButton(it.locked?"🔓 MỞ KHÓA":"🔒 KHÓA",toggleItemLock);
 addItemButton(it.fav?"★ BỎ THÍCH":"☆ YÊU THÍCH",toggleFavorite);
 if(tui&&daCua(it))addItemButton("PHÂN GIẢI +"+daCua(it),pgMot).className="pg";
 if(tui&&!it.thu)addItemButton("BÁN",sellSelected).className="ban";
}
function addItemButton(label,fn){var b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=fn;el("itemActions").appendChild(b);return b}

function toggleItemLock(){
 var it=monDangChon();if(!it)return;it.locked=!it.locked;
 saveCharacter();renderInventory();
 showToast(it.locked?"Đã khóa "+it.name:"Đã mở khóa "+it.name);
}

function equipSelected(){
 if(selectedItem<0||!inventory[selectedItem])return;
 if(!meetsItemLevel(inventory[selectedItem])){showToast("Cần đạt cấp "+inventory[selectedItem].reqLevel+" để mặc "+inventory[selectedItem].name);return}
 var it=inventory.splice(selectedItem,1)[0],old=equipment[it.slot];bagFullNotified=false;equipment[it.slot]=it;playSfx("macDo");if(old)inventory.push(old);
 selectedItem=-1;selectedEquip="";player.maxHp=maxHp();player.hp=Math.min(player.hp,player.maxHp);updateCharacterUI();saveCharacter();renderInventory();showToast("Đã trang bị: "+it.name);
}
function unequipSelected(){if(!selectedEquip||!equipment[selectedEquip])return;if(inventory.length>=50){showToast("Túi đồ đã đầy, chưa tháo được");return}showToast("Đã tháo "+tenMon(equipment[selectedEquip]));inventory.push(equipment[selectedEquip]);equipment[selectedEquip]=null;selectedEquip="";player.maxHp=maxHp();player.hp=Math.min(player.hp,player.maxHp);updateCharacterUI();saveCharacter();renderInventory()}
function sellSelected(){
 var it=inventory[selectedItem];if(!it)return;
 if(it.locked||it.fav){showToast("Hãy "+(it.locked?"mở khóa":"bỏ yêu thích")+" trước khi bán "+it.name);return}
 if(khongBanTay(it)){showToast("Không bán được vật phẩm này");return}
 pendingQuickSale={items:[it],count:1,total:itemValue(it)};
 hoiTui("💰 BÁN MÓN NÀY?",tenMon(it)+" · "+rarityNames[it.rarity]+(enhancementLevel(it)?"\n⚠ Món này đã cường hóa.":"")+"\nNhận: "+itemValue(it)+" vàng.","BÁN");
}
