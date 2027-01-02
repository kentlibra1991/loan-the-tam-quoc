// ===== HỆ THỐNG KỸ NĂNG v5.64 =====
// Tổng cấp tối đa của cả cây = 69, đúng bằng số điểm nhận được từ Lv.1 đến Lv.70.
var SKILL_SLOT_COUNT=12,SKILL_TRANG=4,skillTrang=0; // 12 ô chia 3 trang, mỗi lúc hiện 4 nút của trang skillTrang
function oTrong(){var a=[];for(var i=0;i<SKILL_SLOT_COUNT;i++)a.push(null);return a}
function tenO(ix){return ix<SKILL_TRANG?String(ix+1):"T"+(Math.floor(ix/SKILL_TRANG)+1)+"·"+(ix%SKILL_TRANG+1)}
var skillBranches=[
 {id:"war",name:"VÕ ĐẠO",note:"Cận chiến",color:"#ffd98a"},
 {id:"dragon",name:"LONG HỒN",note:"Phòng thủ",color:"#8ee9f0"},
 {id:"fire",name:"HỎA MƯU",note:"Tầm xa",color:"#ff9b52"}
];
function pct(v){return Math.round(v*100)+"%"}
// mult(r): hệ số sát thương ở cấp r · step: số cấp nhân vật cần thêm cho mỗi cấp kỹ năng
var skillDefs=[
 {id:"slash",branch:"war",name:"Liệt Trảm",icon:"⚔️",kind:"active",req:1,step:2,max:5,mp:8,cd:3.2,dur:.42,impact:.22,range:125,
  mult:function(r){return 1.6+.2*r},effect:function(r){return "Chém nhanh phía trước, gây "+pct(this.mult(r))+" sát thương."}},
 {id:"warSoul",branch:"war",name:"Võ Hồn",icon:"☯️",kind:"passive",req:4,step:2,max:5,need:["slash",1],
  effect:function(r){return "+"+pct(.08*r)+" sát thương đánh thường và kỹ năng."}},
 {id:"whirl",branch:"war",name:"Toàn Phong",icon:"🌀",kind:"active",req:8,step:2,max:5,need:["slash",2],mp:18,cd:8,dur:.72,impact:.08,range:130,mobile:true,loops:2,
  mult:function(r){return .6+.12*r},effect:function(r){return "Xoay chém quanh thân 4 lần, mỗi lần "+pct(this.mult(r))+" sát thương. Có thể vừa xoay vừa di chuyển."}},
 {id:"dash",branch:"war",name:"Phi Vân Đột",icon:"💨",kind:"active",req:14,step:2,max:5,need:["whirl",1],mp:16,cd:9,dur:.38,impact:.04,range:230,
  mult:function(r){return 1.6+.25*r},stun:function(r){return .4+.1*r},effect:function(r){return "Lao xuyên hàng địch, gây "+pct(this.mult(r))+" sát thương, choáng "+this.stun(r).toFixed(1)+" giây. Bất khả xâm phạm khi lao."}},
 {id:"musou",branch:"war",name:"Vô Song Loạn Vũ",icon:"🗡️",kind:"active",ult:true,req:35,step:8,max:3,need:["dash",3],mp:45,cd:45,dur:1.35,impact:.1,range:215,loops:4,
  mult:function(r){return 1.2+.4*r},effect:function(r){return "TUYỆT KỸ · 6 nhát chém "+pct(this.mult(r))+" và đòn kết "+pct(this.mult(r)*3.5)+" sát thương. Bất khả xâm phạm khi thi triển."}},

 {id:"iron",branch:"dragon",name:"Thiết Cốt",icon:"🛡️",kind:"passive",req:2,step:2,max:5,
  effect:function(r){return "+"+pct(.12*r)+" HP tối đa."}},
 {id:"roar",branch:"dragon",name:"Long Hống",icon:"🐉",kind:"active",req:3,step:2,max:5,mp:16,cd:7.5,dur:.62,impact:.34,range:205,
  mult:function(r){return 2.1+.3*r},effect:function(r){return "Long khí bùng nổ quanh thân, gây "+pct(this.mult(r))+" sát thương và làm chậm quái 50% trong "+(2+.3*r).toFixed(1)+" giây."}},
 {id:"scale",branch:"dragon",name:"Long Lân Hộ Thể",icon:"🐲",kind:"active",self:true,req:10,step:2,max:5,need:["iron",2],mp:20,cd:18,dur:.4,impact:.15,range:0,
  effect:function(r){return "Tạo khiên hấp thụ sát thương bằng "+pct(.15+.05*r)+" HP tối đa trong 8 giây."}},
 {id:"heal",branch:"dragon",name:"Hồi Xuân Quyết",icon:"🌿",kind:"active",self:true,req:16,step:2,max:5,need:["scale",1],mp:25,cd:22,dur:.55,impact:.25,range:0,
  effect:function(r){return "Hồi "+pct(.14+.04*r)+" HP tối đa, giải độc, thiêu đốt và làm chậm."}},
 {id:"wargod",branch:"dragon",name:"Chiến Thần Giáng Thế",icon:"👹",kind:"active",self:true,ult:true,req:38,step:8,max:3,need:["heal",3],mp:40,cd:50,dur:.6,impact:.25,range:0,
  effect:function(r){return "TUYỆT KỸ · +"+pct(.2+.1*r)+" sát thương và +15% tốc chạy trong "+(10+2*r)+" giây."}},

 {id:"phoenix",branch:"fire",name:"Hỏa Phượng",icon:"🔥",kind:"active",req:5,step:2,max:5,mp:24,cd:12,dur:.6,impact:.3,range:340,
  mult:function(r){return 2.9+.4*r},burn:function(r){return .1+.03*r},effect:function(r){return "Phóng hỏa phượng xuyên mục tiêu, gây "+pct(this.mult(r))+" sát thương và thiêu đốt "+pct(this.burn(r))+" mỗi giây trong 4 giây."}},
 {id:"focus",branch:"fire",name:"Tụ Khí",icon:"💠",kind:"passive",req:6,step:2,max:5,
  effect:function(r){return "+"+12*r+" nội lực tối đa, +"+(.8*r).toFixed(1)+" nội lực mỗi giây."}},
 {id:"thunder",branch:"fire",name:"Thiên Lôi Dẫn",icon:"⚡",kind:"active",req:12,step:2,max:5,need:["phoenix",2],mp:22,cd:10,dur:.55,impact:.28,range:380,
  mult:function(r){return 1.5+.25*r},stun:function(r){return .5+.1*r},effect:function(r){return "Giáng sét lên "+(2+r)+" mục tiêu gần nhất, gây "+pct(this.mult(r))+" sát thương, choáng "+this.stun(r).toFixed(1)+" giây."}},
 {id:"fireHeart",branch:"fire",name:"Hỏa Tâm",icon:"🌋",kind:"passive",req:18,step:2,max:5,need:["phoenix",3],
  effect:function(r){return "+"+pct(.06*r)+" sát thương nhánh Hỏa Mưu, +"+pct(.15*r)+" sát thương thiêu đốt."}},
 {id:"meteor",branch:"fire",name:"Lưu Tinh Hỏa Vũ",icon:"☄️",kind:"active",ult:true,req:42,step:8,max:3,need:["thunder",3],mp:55,cd:55,dur:.8,impact:.3,range:400,
  mult:function(r){return 1+.2*r},burn:function(r){return .15+.05*r},effect:function(r){return "TUYỆT KỸ · Gọi "+(6+2*r)+" thiên thạch, mỗi quả "+pct(this.mult(r))+" sát thương vùng và thiêu đốt."}}
];
var skillById={};skillDefs.forEach(function(d){skillById[d.id]=d});
var inventory=[],equipment={weapon:null,armor:null,helmet:null,boots:null,ring:null,amulet:null},groundLoot=[],selectedItem=-1,selectedEquip="";
var itemSeq=1;
var enhancementStones=0;
var rarityNames=["Thường","Hiếm","Tinh Anh","Sử Thi","Truyền Thuyết","Hoàng Kim"];
var rarityColors=["#d0d6dc","#57c7a0","#5d9be8","#b47be2","#f2b94b","#ffcf4a"];
var slotNames={weapon:"Vũ khí",armor:"Giáp",helmet:"Mũ",boots:"Giày",ring:"Nhẫn",amulet:"Dây chuyền"};
var itemBases=[
 {name:"Đao Sơn Tặc",icon:"🗡️",slot:"weapon",atk:4},
 {name:"Thương Hàn",icon:"🔱",slot:"weapon",atk:6},
 {name:"Giáp Da",icon:"🥋",slot:"armor",hp:18},
 {name:"Hộ Tâm Kính",icon:"🛡️",slot:"armor",hp:25},
 {name:"Nón Trúc",icon:"🎍",slot:"helmet",hp:10},
 {name:"Mũ Chiến Binh",icon:"⛑️",slot:"helmet",hp:16},
 {name:"Ủng Vải",icon:"🥾",slot:"boots",speed:5,hp:10},
 {name:"Giày Hành Quân",icon:"👢",slot:"boots",speed:8,hp:14},
 {name:"Nhẫn Đồng",icon:"💍",slot:"ring",atk:2},
 {name:"Ngọc Bội",icon:"📿",slot:"amulet",hp:12}
];
// Faction identity is cosmetic metadata. Existing saved equipment remains valid.
var factionDefs={
 shu:{id:"shu",name:"THỤC",color:"#5dbb78",accent:"#d8efb1",mark:"THỤC"},
 wei:{id:"wei",name:"NGỤY",color:"#8da9d2",accent:"#e0e9f5",mark:"NGỤY"},
 wu:{id:"wu",name:"NGÔ",color:"#d58a4b",accent:"#ffe0a1",mark:"NGÔ"}
};
// Phù hiệu phe: chủ yếu đổi ngoại hình. Riêng phe Thục có thưởng nhẹ khi cày (SHU_THUONG). Bộ Thiết Vệ có chỉ số nằm ở BO.thietve, không tính theo phù hiệu.
var factionSetDefs={
 shu:{title:"HỘ VỆ ĐÀO NGUYÊN",subtitle:"Thanh Mộc · Bộ giáp hộ thôn",sigil:"Đào",pieces:["Hộ Uyên Đao","Thanh Mộc Giáp","Nón Hộ Thôn","Ủng Trường Hành","Nhẫn Đào Mộc","Ngọc Bội Thanh Tuyền"]},
 wei:{title:"PHÙ HIỆU HỨA XƯƠNG",subtitle:"Huyền Thiết · Quân trang Ngụy",sigil:"Ngụy",pieces:["Trảm Quân Đao","Huyền Thiết Giáp","Thiết Diện Khôi","Ủng Thiết Kỵ","Giới Chỉ Hổ Phù","Ngọc Bội Hổ Lao"]},
 wu:{title:"THỦY SƯ GIANG ĐÔNG",subtitle:"Xích Lân · Chiến trang Ngô",sigil:"Ngô",pieces:["Xích Lân Kiếm","Giáp Thủy Sư","Khôi Vũ Lân","Ủng Sóng Xanh","Nhẫn Giao Long","Ngọc Bội Đông Ngô"]}
};
function factionForMap(mapId){
 // Regions are grouped by their campaign allegiance; late mystical regions are neutral.
 if(mapId>=0&&mapId<=2)return factionDefs.shu;
 if(mapId>=3&&mapId<=7)return factionDefs.wei;
 if(mapId>=8&&mapId<=10)return factionDefs.wu;
 return null;
}
function applyDropFaction(item,mapId){var f=factionForMap(mapId===undefined?currentMap:mapId);if(f){item.faction=f.id;item.factionName=f.name}return item}
function factionOf(item){return item&&item.faction&&factionDefs[item.faction]?factionDefs[item.faction]:null}
function equippedFactionSet(){
 var counts={shu:0,wei:0,wu:0},total=0;
 Object.keys(equipment||{}).forEach(function(slot){var f=factionOf(equipment[slot]);if(f){counts[f.id]++;total++}});
 var best=null;Object.keys(counts).forEach(function(id){if(!best||counts[id]>best.count)best={id:id,count:counts[id],def:factionDefs[id]}});
 return best&&best.count>=2?best:null;
}
function renderFactionSetStatus(){
 var box=el("factionSetStatus");if(!box)return;
 var set=equippedFactionSet();
 if(!set){box.innerHTML="<b>BỘ TRANG BỊ PHE</b><br>Trang bị ít nhất 2 món cùng phe để kích hoạt phù hiệu. Đủ 6 món cùng phe thì đòn đánh gắn ấn, đủ 3 ấn sẽ nổ.<br><small style='color:#9eacbc'>Phe Thục có thêm thưởng: 3 món +3% EXP, 6 món +5% vàng khi cày.</small>";return}
 var c=set.count,f=set.def,d=factionSetDefs[set.id];
 var slots=Object.keys(equipment||{}).filter(function(k){return factionOf(equipment[k])&&factionOf(equipment[k]).id===set.id});
 var slotLabel={weapon:"Vũ khí",armor:"Giáp",helmet:"Mũ",boots:"Giày",ring:"Nhẫn",amulet:"Ngọc bội"};
 var pieces=slots.map(function(k){return slotLabel[k]||k}).join(" · ");
 box.innerHTML="<div style='display:flex;align-items:center;gap:8px'><span style='display:inline-grid;place-items:center;width:31px;height:31px;border:1px solid "+f.color+";border-radius:8px;color:"+f.accent+";font-size:11px;font-weight:1000'>"+d.sigil+"</span><div><b style='color:"+f.color+"'>"+d.title+"</b><br><small style='color:#b9c8d8'>"+d.subtitle+"</small></div></div>"+
  "<div style='margin:7px 0;color:#f2dfb5;font-weight:900'>"+"PHE "+f.name+" — "+c+"/6 món</div>"+
  "<div style='font-size:10px;color:#aebdce;margin-bottom:5px'>Đang mặc: "+(pieces||"Chưa có")+"</div>"+
  (c>=2?"<span style='color:#d9e8f5'>◆ 2 món: Phù hiệu "+d.sigil+" thức tỉnh</span>":"◇ 2 món: Phù hiệu phe thức tỉnh")+"<br>"+
  (c>=4?"<span style='color:#d9e8f5'>":"")+(c>=4?"◆":"◇")+" 4 món: Aura "+PHE_AURA[set.id]+" bản nhạt"+(c>=4?"</span>":"")+"<br>"+
  (c>=6?"<span style='color:"+(set.id==="shu"?"#7dffb0":"#d9e8f5")+"'>":"")+(c>=6?"◆":"◇")+" 6 món: Aura "+(c>=6&&boAura()?boAura()==="thietve"?"Hổ Thép của bộ Thiết Vệ, thay cho ":"của bộ "+BO[boAura()].ten+", thay cho ":"")+PHE_AURA[set.id]+(c>=6?" · độ đậm "+Math.round(pheDam(pheCapThap())*100)+"%":"")+(c>=6?"</span>":"")+
  "<br><span style='color:"+(pheDu()?"#ffe39a":"#77818c")+"'>"+(pheDu()?"◆ ":"◇ ")+"6 món: "+phAnMo(set.id)+"</span>"+(c>=6&&!pheDu()?"<br><small style='color:#ffb08a'>Đang dùng hiệu ứng riêng của bộ đang mặc nên không có ấn phe.</small>":"")+"<br><small style='color:#9eacbc'>Aura và ấn sáng dần khi cả 6 món đạt +6, +9, +12, sát thương không đổi.</small>"+(set.id==="shu"?"<br>"+[[3,"+3% EXP từ quái và boss"],[6,"+5% vàng từ quái, boss và bán đồ"]].map(function(t){return "<span style='color:"+(c>=t[0]?"#8fe0a8":"#77818c")+"'>"+(c>=t[0]?"◆ ":"◇ ")+t[0]+" món: "+t[1]+"</span>"}).join("<br>"):"")+
  "<br><small style='color:#aeb9c8'>"+(set.id==="shu"?"Thưởng nhẹ cho người mới, không cộng Công hay HP.":set.id==="wei"?"Bộ Thiết Vệ Hứa Xương có chỉ số là đồ Hoàng Kim, đổi bằng Mảnh Nộ Diệm ở thợ rèn.":"")+"</small>";
}
var maps=[
 {id:"PEACH_VILLAGE",name:"ĐÀO NGUYÊN",width:2200,ground:0,sky:["#253d58","#7893a0","#d2b78d"],platforms:[{x:0,y:0,w:2200},{x:300,y:-90,w:230},{x:650,y:-155,w:230},{x:1060,y:-85,w:250},{x:1470,y:-150,w:250},{x:1840,y:-95,w:250}],ladders:[{x:390,top:-90,bottom:0},{x:740,top:-155,bottom:-90},{x:1150,top:-85,bottom:0},{x:1570,top:-150,bottom:-85},{x:1940,top:-95,bottom:0}],npc:{x:220,name:"Trưởng thôn",line:"Thiếu hiệp! Sơn tặc đang quấy phá con đường phía đông. Hãy giúp dân làng tiêu diệt 3 tên sơn tặc."},portal:{x:2110,label:"Đường đến Trác Quận"}},
 {id:"ZHUO_COMMANDERY",name:"TRÁC QUẬN",width:2200,ground:0,sky:["#392e40","#88716e","#c39a79"],platforms:[{x:0,y:0,w:2200},{x:260,y:-100,w:250},{x:620,y:-165,w:240},{x:1020,y:-95,w:260},{x:1450,y:-160,w:240},{x:1840,y:-105,w:260}],ladders:[{x:360,top:-100,bottom:0},{x:700,top:-165,bottom:-100},{x:1120,top:-95,bottom:0},{x:1530,top:-160,bottom:-95},{x:1930,top:-105,bottom:0}],npc:{x:170,name:"Lính gác",line:"Trác Quận đang bất ổn. Hãy chuẩn bị vũ khí trước khi tiến sâu vào vùng chiến sự."},portal:{x:60,label:"Trở về Đào Nguyên"},dungeonPortal:{x:1980,label:"Vào Hắc Phong Động"}},
 {id:"BLACKWIND_DUNGEON",name:"HẮC PHONG ĐỘNG",width:1500,ground:0,sky:["#101a2b","#352c3d","#554044"],platforms:[{x:0,y:0,w:1500},{x:320,y:-85,w:190},{x:700,y:-135,w:210},{x:1080,y:-75,w:210}],ladders:[{x:385,top:-85,bottom:0},{x:770,top:-135,bottom:-85},{x:1150,top:-75,bottom:0}],npc:{x:300,name:"Bia Trấn Yêu",line:"Hắc Phong Động phong ấn một tên ma tướng. Hãy đánh bại hắn để phá giải lời nguyền."},portal:{x:60,label:"Trở về Trác Quận"}}
,
 {id:'GUANDU_BATTLE',name:'QUAN ĐỘ CHIẾN TRƯỜNG',width:2400,ground:0,sky:['#394653', '#9b8064', '#d4ad7b'],levelMin:35,levelMax:50,region:'Đồng bằng chiến trận · doanh trại Viên Quân',bossName:'Nộ Diệm Chiến Tướng',
  // 1–2: tháp canh Tây hai tầng · 3, 5: sạp doanh trại · 4: cầu treo trên hào · 6–7: tháp canh Đông hai tầng
  platforms:[{x:0,y:0,w:2400},{x:300,y:-80,w:260},{x:360,y:-165,w:190},{x:700,y:-90,w:270},{x:1070,y:-150,w:260},{x:1430,y:-90,w:270},{x:1840,y:-80,w:260},{x:1850,y:-165,w:190}],
  ladders:[{x:328,top:-80,bottom:0},{x:470,top:-165,bottom:-80},{x:830,top:-90,bottom:0},{x:1110,top:-150,bottom:0},{x:1560,top:-90,bottom:0},{x:2072,top:-80,bottom:0},{x:1930,top:-165,bottom:-80}],hao:{x:1070,w:260}},
 {id:'XUCHANG_CITY',name:'HỨA XƯƠNG CỔ THÀNH',width:2200,ground:0,sky:['#342e3d', '#806b68', '#c49b80'],levelMin:13,levelMax:28,region:'Cổ thành · cung điện và phố đèn lồng',bossName:'Trấn Thành Hổ Vệ',platforms:[{x:0,y:0,w:2200},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Hứa Xương Cổ Thành',line:'Cổ thành · cung điện và phố đèn lồng · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2110,label:'Khu vực tiếp theo'}},
 {id:'HULAOGUAN_PASS',name:'HỔ LAO QUAN',width:2400,ground:0,sky:['#303b4c', '#78818a', '#c0a78c'],levelMin:16,levelMax:32,region:'Ải quan · vách núi và cầu treo',bossName:'Hổ Lao Chiến Thần',platforms:[{x:0,y:0,w:2400},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Hổ Lao Quan',line:'Ải quan · vách núi và cầu treo · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2310,label:'Khu vực tiếp theo'}},
 {id:'DARK_BAMBOO',name:'U MINH TRÚC LÂM',width:2300,ground:0,sky:['#101f28', '#354b4b', '#7b8272'],levelMin:25,levelMax:40,region:'Rừng trúc ma · miếu cổ và sương tím',bossName:'U Minh Kiếm Chủ',platforms:[{x:0,y:0,w:2300},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra U Minh Trúc Lâm',line:'Rừng trúc ma · miếu cổ và sương tím · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2210,label:'Khu vực tiếp theo'}},
 {id:'QIN_MAUSOLEUM',name:'TẦN LĂNG CẤM ĐỊA',width:2100,ground:0,sky:['#171d2a', '#49404a', '#8a715d'],levelMin:28,levelMax:43,region:'Lăng mộ · tượng binh mã và quan tài ngọc',bossName:'Tần Lăng Đại Tướng',platforms:[{x:0,y:0,w:2100},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Tần Lăng Cấm Địa',line:'Lăng mộ · tượng binh mã và quan tài ngọc · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2010,label:'Khu vực tiếp theo'}},
 {id:'RED_FLAME_MOUNTAIN',name:'XÍCH VIÊM SƠN',width:2300,ground:0,sky:['#301b24', '#713d35', '#d17a45'],levelMin:32,levelMax:47,region:'Núi lửa · dung nham và điện thờ cổ',bossName:'Xích Viêm Ma Quân',platforms:[{x:0,y:0,w:2300},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Xích Viêm Sơn',line:'Núi lửa · dung nham và điện thờ cổ · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2210,label:'Khu vực tiếp theo'}},
 {id:'JIANGLING_WATER_CITY',name:'GIANG LĂNG THỦY THÀNH',width:2300,ground:0,sky:['#1b3446', '#527b83', '#b1a88d'],levelMin:40,levelMax:55,region:'Thủy thành · cầu đá và bến thuyền',bossName:'Giao Long Thủy Tướng',platforms:[{x:0,y:0,w:2300},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Giang Lăng Thủy Thành',line:'Thủy thành · cầu đá và bến thuyền · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2210,label:'Khu vực tiếp theo'}},
 {id:'RED_CLIFFS',name:'XÍCH BÍCH HỎA HẢI',width:2400,ground:0,sky:['#242c3b', '#78534b', '#d18b68'],levelMin:43,levelMax:58,region:'Đại chiến Trường Giang · chiến thuyền cháy',bossName:'Xích Bích Hỏa Hầu',platforms:[{x:0,y:0,w:2400},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Xích Bích Hỏa Hải',line:'Đại chiến Trường Giang · chiến thuyền cháy · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2310,label:'Khu vực tiếp theo'}},
 {id:'LU_MOUNTAIN',name:'LƯ SƠN TIÊN CẢNH',width:2300,ground:0,sky:['#243d46', '#73918a', '#d6c7a1'],levelMin:46,levelMax:60,region:'Núi tiên · thác nước và cầu mây',bossName:'Cửu Thiên Sơn Quân',platforms:[{x:0,y:0,w:2300},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Lư Sơn Tiên Cảnh',line:'Núi tiên · thác nước và cầu mây · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2210,label:'Khu vực tiếp theo'}},
 {id:'LUOYANG_RUINS',name:'LẠC DƯƠNG PHẾ ĐÔ',width:2400,ground:0,sky:['#211e2c', '#65464b', '#aa7967'],levelMin:55,levelMax:65,region:'Kinh đô đổ nát · cung điện cháy',bossName:'Lạc Dương Ma Hoàng',platforms:[{x:0,y:0,w:2400},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Lạc Dương Phế Đô',line:'Kinh đô đổ nát · cung điện cháy · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2310,label:'Khu vực tiếp theo'}},
 {id:'TEN_THOUSAND_GHOSTS',name:'VẠN QUỶ UYÊN',width:2300,ground:0,sky:['#171528', '#49345f', '#8b597b'],levelMin:60,levelMax:68,region:'Vực sâu ma giới · đá bay và cổng không gian',bossName:'Thập Điện Quỷ Vương',platforms:[{x:0,y:0,w:2300},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Vạn Quỷ Uyên',line:'Vực sâu ma giới · đá bay và cổng không gian · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2210,label:'Khu vực tiếp theo'}},
 {id:'HEAVEN_GATE',name:'THIÊN MÔN CẤM VỰC',width:2500,ground:0,sky:['#30384c', '#8c8a9a', '#e6c98d'],levelMin:65,levelMax:70,region:'Thiên môn · điện ngọc và mây thần',bossName:'Vô Thiên Ma Tôn',platforms:[{x:0,y:0,w:2500},{x:300,y:-90,w:210},{x:680,y:-155,w:230},{x:1080,y:-95,w:210},{x:1510,y:-165,w:230},{x:1900,y:-105,w:210}],ladders:[{x:370,top:-90,bottom:0},{x:750,top:-155,bottom:-90},{x:1150,top:-95,bottom:-155},{x:1580,top:-165,bottom:-95},{x:1970,top:-105,bottom:-165}],npc:{x:180,name:'Tuần tra Thiên Môn Cấm Vực',line:'Thiên môn · điện ngọc và mây thần · Hãy chuẩn bị trước khi tiến vào khu vực nguy hiểm.'},portal:{x:2410,label:'Khu vực tiếp theo'}}];
function el(id){return document.getElementById(id)}
function showError(title,detail,where){el("errWrap").style.display="flex";el("errMsg").textContent=(title||"Lỗi game")+"\n\n"+String(detail||"Không có chi tiết")+"\n\nVị trí: "+String(where||"Không rõ")+"\nTrình duyệt: "+navigator.userAgent+"\nURL: "+location.href;el("status").style.display="none"}
window.addEventListener("error",function(e){showError("JavaScript error",e.message||e.error||"Unknown","Line "+e.lineno+", column "+e.colno)});
window.addEventListener("unhandledrejection",function(e){showError("Promise rejection",e.reason&&e.reason.stack?e.reason.stack:e.reason,"Async task")});
window.addEventListener("DOMContentLoaded",function(){try{init()}catch(e){showError("Không thể khởi tạo game",e.stack||e,"init")}});
function init(){
 // iPhone hủy click nếu touchmove bị chặn, nên ngón tay chỉ cần nhích nhẹ là mất lệnh: không chặn trên nút bấm.
 document.addEventListener("contextmenu",function(e){e.preventDefault()});document.addEventListener("gesturestart",function(e){e.preventDefault()},{passive:false});document.addEventListener("touchmove",function(e){if(!(e.target.closest&&e.target.closest("button,#dialog,#quest,#langWindow,#gameMenuWindow,#settingsWindow,#worldMapOverlay,#autoFarmPanel")))e.preventDefault()},{passive:false});
 canvas=el("game");if(!canvas)throw Error("Missing canvas");ctx=canvas.getContext("2d",{alpha:false});
sceneBackdrop=new Image();
sceneBackdrop.src="@@anh/chung/sceneBackdrop.webp@@";
window.thonBackdrop=new Image();window.thonBackdrop.src="@@anh/chung/thonBackdrop.webp@@";
sceneBackdrop.onload=function(){sceneBackdropReady=true};
window.regionSceneImages={};window.regionSceneReady={};
window.tracQuanBackdrop=new Image();window.tracQuanBackdropReady=false;
window.tracQuanBackdrop.onload=function(){window.tracQuanBackdropReady=true};
window.tracQuanBackdrop.src="@@anh/chung/tracQuanBackdrop.webp@@";
window.dongBackdrop=new Image();window.dongBackdrop.src="@@anh/chung/dongBackdrop.webp@@";
var regionSceneData={
3:"@@anh/nen_map/3.webp@@",
4:"@@anh/nen_map/4.jpg@@",
5:"@@anh/nen_map/5.jpg@@",
6:"@@anh/nen_map/6.jpg@@",
7:"@@anh/nen_map/7.jpg@@",
8:"@@anh/nen_map/8.jpg@@",
9:"@@anh/nen_map/9.jpg@@",
10:"@@anh/nen_map/10.webp@@",
11:"@@anh/nen_map/11.jpg@@",
12:"@@anh/nen_map/12.jpg@@"
};
regionSceneData[HC_MAP]=HC_ANH.nen;regionSceneData[VQ_MAP]=VQ_ANH.nen;regionSceneData[TMON_MAP]=TMON_ANH.nen;
Object.keys(regionSceneData).forEach(function(key){
 var im=new Image();window.regionSceneImages[key]=im;
 im.onload=function(){window.regionSceneReady[key]=true};
 im.src=regionSceneData[key];
});


ctx.imageSmoothingEnabled=false;if(!ctx)throw Error("Canvas 2D không khả dụng");resize();
 loadCharacter();mdDoc(savedProgress);docDanhHieu(savedProgress);bmDoc(savedProgress&&savedProgress.binhMinh);docLang(savedProgress);docTuong(savedProgress);docMyNu(savedProgress);docViec(savedProgress);docPhoBan(savedProgress);docHoangKim(savedProgress);normalizeLoadedItems();var mdq=0;try{mdq=Number(localStorage.getItem("tamquoc_mat_do"))}catch(e){hlLog("đọc mật độ quái",e)}datMatDo(mdq||MAT_DO);if(savedProgress)migrateProgress(savedProgress);docKho(savedProgress);macDoc();loadFarmPrefs();bindQuestHud();loadUiPrefs();applyUiPrefs(false);buildUiPane();bindGmUnlock();
 currentMap=resolveStartMap();try{localStorage.setItem("tamquoc_current_map",String(currentMap))}catch(e){hlLog("ghi vị trí",e)}
 if(!savedProgress)startNewCharacter();
 player={x:currentMap===VILLAGE_MAP?VILLAGE_SPAWN:120,y:372,vx:0,vy:0,w:30,h:48,hp:maxHp(),maxHp:maxHp(),ground:false,face:1,atk:0,cd:0,inv:0,dead:false,climbing:false,mp:maxMp(),shieldHp:0,shieldTimer:0,warTimer:0,warPower:0};
 spawnMobs();bindControls();updateSkillButtons();el("dungeonToggle").style.display=currentMap===1?"block":"none";capNhatKho();el("villageCardName").textContent=VILLAGE_NAME.toUpperCase();updateGMButton();window.addEventListener("resize",resize);if(window.visualViewport){window.visualViewport.addEventListener("resize",resize);window.visualViewport.addEventListener("scroll",resize);}
 amBang();
 el("copyErr").onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(el("errMsg").textContent).catch(function(){})};
 el("reload").onclick=function(){location.reload()};

// Vùng cắt [x, y, rộng] theo tỉ lệ ảnh.
var THE_CAT={15:[0,.25,1],0:[0,.25,1],1:[0,.33,1],2:[0,.26,1]},theXong={};
function theAnh(id){return id===VILLAGE_MAP?window.thonBackdrop:id===0?sceneBackdrop:id===1?window.tracQuanBackdrop:id===2?window.dongBackdrop:window.regionSceneImages[id]}
function theVe(b,id){
 if(theXong[id])return;var c=document.createElement("canvas"),w=c.width=540,h=c.height=180,g=c.getContext("2d");
  var o=qdCo(theAnh(id));if(!o)return;
  var k=THE_CAT[id]||[0,.3,1],sw=o.naturalWidth*k[2],sh=sw*h/w;g.imageSmoothingQuality="high";
  g.drawImage(o,o.naturalWidth*k[0],Math.min(o.naturalHeight*k[1],o.naturalHeight-sh),sw,sh,0,0,w,h);
 b.style.setProperty("--canh","url("+c.toDataURL("image/jpeg",.86)+")");b.classList.add("coCanh");theXong[id]=1;
}
function closeWorldMap(){el("worldMapOverlay").style.display="none"}
function openWorldMap(){
 if(pb){showToast("Đang trong phó bản. Bấm RỜI ở phía trên để ra ngoài");return}if(bmHt){showToast(BM_BAN);return}pbNutBanDo();
 el("worldCurrentLabel").textContent="Hiện tại: "+map().name;
 el("worldMapOverlay").style.display="flex";
 document.querySelectorAll(".worldRegion[data-world-map]").forEach(function(b){
   var targetId=Number(b.getAttribute("data-world-map")),targetMap=maps[targetId],active=targetId===currentMap;theVe(b,targetId);
   var closed=!mapEnabled(targetId),locked=closed||!mapUnlocked(targetId);
   b.disabled=closed;
   b.style.opacity=locked?".48":"1";
   var em=b.querySelector("em");if(em)em.textContent=closed?"TẠM ĐÓNG":locked?"🔒 "+missingText(targetId):active?"ĐANG Ở ĐÂY":targetMap.safe?"BIẾN VỀ (3 GIÂY)":"DỊCH CHUYỂN";
   b.style.borderColor=active?"#ffe08b":"#b89a66";
   b.style.boxShadow=active?"0 0 0 2px #ffe08b55,0 4px 12px #0005":"0 4px 12px #0005";
 });
}
el("worldMapToggle").onclick=openWorldMap;
el("worldMapClose").onclick=closeWorldMap;
el("worldMapOverlay").addEventListener("click",function(e){if(e.target===el("worldMapOverlay"))closeWorldMap()});
document.querySelectorAll(".worldRegion[data-world-map]").forEach(function(b){
 b.onclick=function(){
   var target=Number(b.getAttribute("data-world-map"));
   if(!mapUnlocked(target)){closeWorldMap();showLockedGate(target);return}
   if(target===currentMap){closeWorldMap();showToast("Bạn đang ở "+map().name);return}
   closeWorldMap();if(maps[target].safe)startRecall();else changeMap(target);
 };
});


el("miniMapToggle").onclick=function(){
 var p=el("miniMapPanel");p.style.display=p.style.display==="block"?"none":"block";
 if(p.style.display==="block")drawMiniMap();
 updateInteractHint();
};

function updateGMButton(){
 var b=el("gmToggle");b.textContent=gmImmortal?"BẤT TỬ: BẬT":"ĐANG TẮT";
 b.classList.toggle("active",gmImmortal);
}
el("gmToggle").onclick=function(){
 gmImmortal=!gmImmortal;updateGMButton();lenhNhan();
 if(gmImmortal){player.hp=player.maxHp;player.dead=false;player.inv=0;showToast("GM BẤT TỬ ĐÃ BẬT")}
 else showToast("GM BẤT TỬ ĐÃ TẮT");
 updateCharacterUI();
};
el("gmLevel70").onclick=function(){
 var oldLevel=Math.min(70,Math.max(1,character.level||1));
 var gained=70-oldLevel;
 if(gained>0){character.points+=gained*5;skillPoints+=gained}
 character.level=70;character.xp=0;character.nextXp=xpForNext();
 var oldMax=player.maxHp;player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();player.dead=false;player.inv=0;
 MAP_MO.forEach(function(i){unlocked[i]=1});updateQuestUI();updateCharacterUI();renderSkills();saveCharacter();
 showToast(gained>0?"GM: LÊN CẤP 70 VÀ MỞ MỌI BẢN ĐỒ!":"NHÂN VẬT ĐÃ Ở CẤP 70");
};
el("exportSave").onclick=exportSave;
el("importSave").onclick=function(){el("importSaveFile").click()};
el("importSaveFile").onchange=function(){
 var f=this.files&&this.files[0];this.value="";if(!f)return;
 if(f.size>3e6){showToast("Không nhập được: tệp quá lớn");return}
 var rd=new FileReader();rd.onload=function(){importSaveText(String(rd.result))};rd.onerror=function(){showToast("Không đọc được tệp")};rd.readAsText(f);
};
el("resetGame").onclick=function(){
 if(!window.confirm("Reset toàn bộ nhân vật, túi đồ, trang bị, kỹ năng và tiến trình? Không thể hoàn tác."))return;
 resetNhanVat();
};

 el("dialogAction").onclick=closeDialog;
 el("charToggle").onclick=function(){el("gameMenuToggle").click();selectGameMenuTab("character")};
 el("charClose").onclick=function(){el("charPanel").style.display="none"};
 el("bagToggle").onclick=function(){el("gameMenuToggle").click();selectGameMenuTab("bag")};
 el("bagBestBtn").onclick=equipBest;
 el("bagSortBtn").onclick=sortInventory;
 el("bagUnlockAllBtn").onclick=unlockAllInventory;
 el("bagSellAllBtn").onclick=sellAllUnlocked;
 el("quickSellCancel").onclick=closeQuickSell;
 el("quickSellConfirmBtn").onclick=confirmQuickSell;
 el("inventory").addEventListener("click",function(e){
  var bi=e.target.closest("[data-bag-index]"),es=e.target.closest("[data-equip-slot]"),lo=e.target.closest("[data-loc]");
  if(bi){if(inventory[Number(bi.getAttribute("data-bag-index"))])chonMon(Number(bi.getAttribute("data-bag-index")),"")}
  else if(es){var k=es.getAttribute("data-equip-slot");if(equipment[k])chonMon(-1,k);else{datLoc(k);showToast("Ô "+slotNames[k]+" đang trống · Túi đang lọc theo loại này")}}
  else if(lo)datLoc(lo.getAttribute("data-loc"));
 });
 el("boNhan").onclick=function(){el("boPop").style.display="flex";el("boPop").querySelector("[data-dong]").focus({preventScroll:true})};
 ["monPop","boPop"].forEach(function(id){el(id).addEventListener("click",function(e){if(e.target===el(id)||e.target.closest("[data-dong]"))dongTuiPop()})});
 // Phím không điều khiển nhân vật sau lưng cửa sổ; Esc đóng lớp trên cùng trước.
 window.addEventListener("keydown",function(e){
  var hoi=dangHien("quickSellConfirm");if(!hoi&&!dangHien("monPop")&&!dangHien("boPop"))return;
  if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();if(hoi)closeQuickSell();else dongTuiPop()}
  else if(!/^(Tab|Enter)$/.test(e.key)){e.stopImmediatePropagation();if(e.code==="Space"&&e.target.tagName!=="BUTTON")e.preventDefault()}
 },true);

 el("saveChar").onclick=function(){saveCharacter();showToast("Đã lưu nhân vật trên thiết bị này")};
 Array.prototype.forEach.call(document.querySelectorAll("[data-stat]"),ganNutCong);
 updateCharacterUI();
 el("status").style.display="none";
 updateQuestUI();mdBat();last=performance.now();requestAnimationFrame(loop);
}
// Tự chỉnh độ nét cảnh để giữ 60 khung hình: máy hụt khung thì vẽ ít điểm ảnh hơn, chữ và nút vẫn nét. Máy đủ sức thì luôn ở mức 1.
var NET_BAC=[1,.8,.64,.5,.4,.3],net={bac:0,ds:[],t:0,cho:1.5,truoc:0,tu:0,hut:0,xau:0,tot:0,hen:10,map:-1,nghi:0};
function netGoc(){return Math.min(devicePixelRatio||1,1.75)}
function netDat(b){net.ds=[];net.t=net.xau=net.tot=0;if(b===net.bac)return;net.bac=b;net.cho=.6;resize()}
function netNhip(s){ // s: thời gian thật của khung vừa rồi, tính bằng giây
 if(!uiPrefs.muot){netDat(0);net.truoc=0;return}
 if(net.map!==currentMap){net.map=currentMap;netDat(net.bac);net.cho=1.5;net.truoc=0;return}
 if(s>.3||gamePaused()){net.ds=[];net.t=0;net.cho=Math.max(net.cho,.4);return}
 if((net.cho-=s)>0||(net.nghi-=s)>0)return;
 net.ds.push(s);net.t+=s;if(net.t<.8)return;
 var d=net.ds.sort(function(a,b){return a-b}),n=Math.max(1,Math.ceil(d.length*.92)),tb=0,i;for(i=0;i<n;i++)tb+=d[i]/n; // bỏ vài khung khựng lẻ, vì giảm nét không chữa được chúng
 net.ds=[];net.t=0;
 if(net.truoc){ // vừa giảm nét xong: không nhanh hơn thì nghẽn ở chỗ khác hoặc máy khóa 30 khung, trả lại độ nét cũ
  if(tb>net.truoc*.93){if(++net.hut>=2){netDat(net.tu);net.truoc=net.hut=0;net.nghi=60;return}}else net.hut=0;
 }
 if(tb>.0174){
  net.tot=0;if(tb<.021&&++net.xau<2)return; // hụt nhẹ thì phải hụt hai nhịp liền
  var can=NET_BAC[net.bac]*Math.sqrt(.0165/tb),b=Math.min(net.bac+1,NET_BAC.length-1);while(b<NET_BAC.length-1&&NET_BAC[b]>can)b++;
  while(b>net.bac&&netGoc()*NET_BAC[b]<.5)b--;
  if(b>net.bac){if(!net.hut)net.tu=net.bac;if(net.len){net.len=0;net.hen=Math.min(160,net.hen*2)}net.truoc=tb;netDat(b)}else net.truoc=0;
 }else{ // đủ 60 khung một lúc thì thử nét hơn một bậc; thử hỏng thì lần sau chờ lâu gấp đôi
  net.truoc=net.xau=0;net.tot+=.8;if(net.len&&net.tot>6)net.len=0;
  if(net.bac&&net.tot>=net.hen){netDat(net.bac-1);net.len=1}
 }
}
function resize(){W=innerWidth;H=innerHeight;D=netGoc()*NET_BAC[net.bac];canvas.style.imageRendering=net.bac?"auto":"";canvas.width=Math.max(1,Math.floor(W*D));canvas.height=Math.max(1,Math.floor(H*D));ctx.setTransform(D,0,0,D,0,0);ctx.drawImage=veCat}
// Hệ số cường hóa dùng chung cho chỉ số thật và chữ mô tả. Chỉ số thường: +8% mỗi cấp, thêm +5% tại +6, +9, +12. Chỉ số phần trăm: +5% mỗi cấp.
function enhanceMult(lv,laPhanTram){return laPhanTram?1+lv*.05:1+lv*.08+((lv>=6)+(lv>=9)+(lv>=12))*.05}
// Tốc chạy là số cộng thẳng vào tốc gốc 175 nên cũng theo mức 5%, để nhân vật không chạy nhanh hơn trước.
function slowGrowKey(key){return key==="speed"||STAT_LABEL.some(function(s){return s[0]===key&&s[2]})}
function itemStat(it,key,lv){var v=Number(it&&it[key]);return v?v*enhanceMult(lv===undefined?enhancementLevel(it):lv,slowGrowKey(key)):0}
function equippedStat(key){var total=0;Object.keys(equipment).forEach(function(k){if(equipment[k])total+=itemStat(equipment[k],key)});return total+boBonus(key)}
function skillRank(id){return Number(learnedSkills[id]||0)}
function passiveMultiplier(){return (1+skillRank("warSoul")*.08+skillRank("dkTam")*.04)*(1+(player&&player.warTimer>0?player.warPower:0))*(player&&player.curseTimer>0?.88:1)}
function maxHp(){return Math.round((100+(character.vit-5)*10+equippedStat("hp"))*(1+skillRank("iron")*.12+skillRank("olThe")*.08+equippedStat("hpPct"))*(1+dhThuong()))}
function critChance(){return Math.min(.55,.05+(character.dex+(TM?equippedStat("str"):0)-5)*.004+equippedStat("crit"))}
function armorPen(){return Math.min(.45,equippedStat("pen"))}
function damageResist(){return Math.min(.45,equippedStat("resist")+(hkBia?0:hkAura("giam")))}
function attackDamage(){return Math.round((24+(VA||HA?(character.int+equippedStat("str")-5)*VA_INT:((TM?character.dex:character.str)+equippedStat("str")-5)*2)+equippedStat("atk"))*passiveMultiplier()*(1+myNuBuff("cong")+boBonus("cong")+baoNoCong()+hkAura("cong"))*(1+dhThuong()))} // skillDamage và physicalDamage đều gọi hàm này nên buff chỉ nhân một lần
// v6.47: chỉ số chính của từng nhân vật cộng thẳng vào sát thương chiêu, mỗi điểm một phần (STR trên đồ tính cùng). Tiểu Mỹ đã có sẵn .0025 trong skillDamage.
var CS_CHINH={1:["str",.001],2:["dex",.0025],3:["int",.001],4:["int",.001],5:["vit",.0006],6:["str",.001],7:["dex",.0005],8:["dex",.0005],9:["str",.001],10:["dex",.0005]}[NV],csKhongChinh=false;
function csChinhPhan(){return CS_CHINH?(character[CS_CHINH[0]]+equippedStat("str"))*CS_CHINH[1]:0}
function csChinhThang(){return TM||csKhongChinh||pb&&pb.moMan?0:csChinhPhan()}
function hkCongChieu(){csKhongChinh=true;try{return skillDamage()}finally{csKhongChinh=false}} // Hoàng Kim đồng hành giữ nguyên sức
function skillDamage(){return Math.round(attackDamage()*(1+(TM?(character.dex+equippedStat("str"))*.0025:VA||HA?0:character.int*.012)+csChinhThang()+equippedStat("skillPower")+equippedStat("dmgAll")))}
function moveSpeed(){return (175+(TM?Math.min(60,(character.dex-5)*2):(character.dex-5)*2)+equippedStat("speed"))*(1+equippedStat("speedPct"))*(player&&player.warTimer>0?1.15:1)*(1+mnGio())}
function rollCritical(){return Math.random()<critChance()}
function finalHitDamage(base,critical,isBoss){var pen=armorPen();var value=base*(critical?1.75+equippedStat("critDmg"):1)*(isBoss?(1+pen)*(1+hkAura("boss")):1);return Math.max(1,Math.round(value))}
function incomingDamage(base){return Math.max(1,Math.round(base*(1-damageResist())*(1-defReduction())*(hkBia?HK_CB.chiu:kimThan()?1-KIM_THAN.giam:1)))}

var SAVE_KEY="tamquoc_character_v04",SAVE_BACKUP_KEY="tamquoc_character_v04_truoc_nhap",saveLocked=false; // saveLocked: chặn tự lưu trong lúc chờ tải lại sau khi nhập save hoặc reset
function saveCharacter(){if(saveLocked)return false;try{localStorage.setItem("tamquoc_character_v04",JSON.stringify(Object.assign(mdXuat(),questSave(),langSave(),viecSave(),{tuong:tuong,myNu:myNu,phoBan:phoBan,hoangKim:hoangKim,binhMinh:bmXuat(),danhHieu:danhHieu},{character:character,inventory:inventory,equipment:equipment,itemSeq:itemSeq,enhancementStones:enhancementStones,skillPoints:skillPoints,learnedSkills:learnedSkills,skillSlots:skillSlots,npcFlags:npcFlags})));return true}catch(e){logs.unshift("Không thể lưu: "+e.message);return false}}
function loadCharacter(){try{var raw=localStorage.getItem("tamquoc_character_v04");if(raw){try{savedProgress=JSON.parse(raw)}catch(e){localStorage.setItem("tamquoc_character_v04_hong",raw);throw e}var d=savedProgress;var c=d.character||d;["level","xp","points","gold","str","dex","int","vit","bossWins"].forEach(function(k){if(Number.isFinite(c[k]))character[k]=Math.max(0,c[k])});character.tuCong=c.tuCong===true;if(Array.isArray(d.inventory))inventory=d.inventory.slice(0,50);if(d.equipment)Object.keys(equipment).forEach(function(k){equipment[k]=d.equipment[k]||null});if(Number.isFinite(d.itemSeq))itemSeq=d.itemSeq;if(Number.isFinite(d.enhancementStones))enhancementStones=d.enhancementStones;if(Number.isFinite(d.skillPoints))skillPoints=d.skillPoints;if(d.learnedSkills&&typeof d.learnedSkills==="object")learnedSkills=d.learnedSkills;sanitizeSkills(d.skillSlots);if(d.npcFlags&&typeof d.npcFlags==="object")npcFlags=d.npcFlags}
 else {var old=localStorage.getItem("tamquoc_character_v03");if(old){var c0=savedProgress=JSON.parse(old);["level","xp","points","gold","str","dex","int","vit","bossWins"].forEach(function(k){if(Number.isFinite(c0[k]))character[k]=Math.max(0,c0[k])})}}}catch(e){hlLog("đọc dữ liệu lưu",e)};character.nextXp=xpForNext()}
