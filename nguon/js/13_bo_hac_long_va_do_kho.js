// =====================================================================
// GÓI MỞ RỘNG v5.67 — BỘ HẮC LONG HOÀNG KIM · BÌNH AN THÔN · THIẾT LẬP HỢP NHẤT
// =====================================================================
function hlLog(where,e){console.error("[v5.69] "+where+":",e);logs.unshift("Lỗi "+where+": "+(e&&e.message||e));logs=logs.slice(0,3)}

// ----- 1. CẤU HÌNH BỘ HẮC LONG (dữ liệu chốt theo đặc tả, mục 2, 3, 5, 6) -----
// Phần trăm được lưu dạng thập phân và CỘNG DỒN trong cùng nhóm rồi mới nhân một lần:
//   Đòn thường = Công × (1 + physDmg + dmgAll)      Kỹ năng = Công × (1 + INT + skillPower + dmgAll)
//   HP = Gốc × (1 + Thiết Cốt + hpPct)              DEF giảm sát thương DEF/(DEF+200), nhân sau Kháng.
// v5.74: nhiều bộ trong bảng BO. Thêm bộ mới = thêm một mục ở đây rồi trỏ regionalBossDefs[].bo tới nó. Khóa của BO chính là setId ghi trong save, không được đổi.
var HL_RARITY=5,DEF_K=200;
var BO={
haclong:{ten:"HẮC LONG HOÀNG KIM",bieu:"🐉",mau:"#ffcf4a",cap:30,gia:1000,
rieng:"Long Ảnh: 10% mỗi nhát đánh thường trúng đích, 150% sát thương vật lý diện rộng, hồi 1% sát thương gây ra. Hồi chiêu 8 giây.",
mon:{
 hl_than_thuong:{name:"Hắc Long Thần Kiếm",icon:"🗡️",slot:"weapon",stats:{atk:95,str:12,physDmg:.18,crit:.04}},
 hl_chien_khoi:{name:"Hắc Long Chiến Khôi",icon:"⛑️",slot:"helmet",stats:{hp:220,str:5,resist:.02}},
 hl_chien_giap:{name:"Hắc Long Chiến Giáp",icon:"🛡️",slot:"armor",stats:{hp:400,def:18,resist:.03}},
 hl_ho_thu:{name:"Long Lân Hộ Thủ",icon:"🧤",slot:"ring",kindName:"Hộ thủ (ô Nhẫn)",stats:{atk:31,str:6,atkSpeed:.04,crit:.02}},
 hl_chien_ngoa:{name:"Hắc Long Chiến Ngoa",icon:"👢",slot:"boots",stats:{hp:150,speedPct:.06,def:8}},
 hl_ngoc_boi:{name:"Long Hồn Ngọc Bội",icon:"📿",slot:"amulet",stats:{hp:200,skillPower:.06,lifesteal:.01}}
},
thuong:[
 {need:2,stats:{str:8,hpPct:.03},text:"STR +8 · HP +3%"},
 {need:4,stats:{skillPower:.07,atkSpeed:.05},text:"Sát thương kỹ năng +7% · Tốc đánh +5%"},
 {need:6,stats:{dmgAll:.10,crit:.04},text:"Tổng sát thương +10% · Chí mạng +4% · Aura Hắc Long · Long Ảnh"}
]},
// Đổi bằng Mảnh Nộ Diệm (MANH). Có phù hiệu Ngụy để đổi ngoại hình, nhưng chỉ setId mới được tính vào bộ.
thietve:{ten:"THIẾT VỆ HỨA XƯƠNG",bieu:"🛡️",mau:"#a9c8f2",cap:40,gia:1500,ilvl:45,phe:"wei",
rieng:"Thiết Vệ Hộ Thể: khi HP dưới 40%, nhận khiên bằng 20% HP tối đa. Hồi chiêu 30 giây.",
mon:{
 tv_tram_quan:{name:"Trảm Quân Kiếm",icon:"🗡️",slot:"weapon",stats:{atk:88,hp:180,str:6,resist:.02}},
 tv_thiet_dien:{name:"Thiết Diện Khôi",icon:"⛑️",slot:"helmet",stats:{hp:380,def:12,resist:.03}},
 tv_huyen_thiet:{name:"Huyền Thiết Giáp",icon:"🛡️",slot:"armor",stats:{hp:620,def:30,resist:.04}},
 tv_ho_phu:{name:"Giới Chỉ Hổ Phù",icon:"💍",slot:"ring",stats:{atk:26,hp:160,def:8}},
 tv_thiet_ky:{name:"Ủng Thiết Kỵ",icon:"👢",slot:"boots",stats:{hp:260,def:12,speedPct:.04}},
 tv_ho_lao:{name:"Ngọc Bội Hổ Lao",icon:"📿",slot:"amulet",stats:{hp:340,resist:.03,skillPower:.03}}
},
thuong:[
 {need:2,stats:{hpPct:.05},text:"HP +5%"},
 {need:4,stats:{resist:.05,def:20},text:"Giảm sát thương +5% · DEF +20"},
 {need:6,stats:{},text:"Thiết Vệ Hộ Thể · Aura Hổ Thép"}
]},
// Phó bản Giặc Khăn Vàng (v5.83). Phẩm Truyền Thuyết, ba bậc: it.bac 1–3. goc: chỉ số gốc cùng ô của itemBases, phu: ba dòng phụ. Thưởng có bac chỉ đếm món từ bậc đó.
thaibinh:{ten:"THÁI BÌNH ĐẠO",bieu:"🟡",mau:"#f2d14b",cap:20,pham:4,bac:[{ilvl:22,he:1},{ilvl:26,he:1.05},{ilvl:30,he:1.1}],
rieng:"Lôi Phù: kỹ năng trúng đích có 15% gọi sét xuống tối đa 3 quái, mỗi tia 80% Công. Chờ 3 giây. Cần 6 món bậc 3.",
mon:{
 tb_cuu_tiet:{name:"Thái Bình Pháp Kiếm",icon:"🗡️",slot:"weapon"},
 tb_hoang_thien:{name:"Hoàng Thiên Cân",icon:"🎗️",slot:"helmet"},
 tb_dao_bao:{name:"Thái Bình Đạo Bào",icon:"🥋",slot:"armor"},
 tb_loi_phu:{name:"Lôi Phù Giới",icon:"💍",slot:"ring"},
 tb_van_du:{name:"Vân Du Hài",icon:"🥾",slot:"boots"},
 tb_yeu_thuat:{name:"Thái Bình Yếu Thuật",icon:"📜",slot:"amulet"}
},
dong:{crit:.03,skillPower:.03,pen:.02,resist:.05},
goc:{
 tb_cuu_tiet:{atk:6,phu:["crit","pen","skillPower"]},tb_hoang_thien:{hp:16,phu:["crit","resist","skillPower"]},tb_dao_bao:{hp:25,phu:["crit","pen","resist"]},
 tb_loi_phu:{atk:2,phu:["crit","pen","skillPower"]},tb_van_du:{hp:14,speed:8,phu:["crit","resist","skillPower"]},tb_yeu_thuat:{hp:12,phu:["pen","resist","skillPower"]}
},
thuong:[
 {need:2,bac:1,stats:{hpPct:.05},text:"HP +5%"},
 {need:4,bac:2,stats:{skillPower:.06},text:"Sát thương kỹ năng +6% (4 món từ bậc 2)"},
 {need:6,bac:3,stats:{},text:"Lôi Phù (6 món bậc 3)"}
]},
// Phó bản Diệt Đổng Trác (v5.90). Bậc 1, 2 Truyền Thuyết, bậc 3 Hoàng Kim nên đủ 6 món bậc 3 +12 có Kim Thân. Bộ tấn công: Công cao, HP thấp, không DEF.
tayluong:{ten:"TÂY LƯƠNG BÁ CHỦ",bieu:"🔥",mau:"#ff9a4a",cap:40,pham:4,bac:[{ilvl:42,he:1},{ilvl:46,he:1.05},{ilvl:50,he:1.1,pham:5}],
rieng:"Bạo Nộ: HP dưới 50%, hoặc đánh trúng boss, Tinh Anh dưới 30% HP: Công +20% trong 8 giây. Chờ 25 giây.",
mon:{
 tl_bao_chua:{name:"Bạo Chúa Kiếm",icon:"🗡️",slot:"weapon"},
 tl_tuong_quoc:{name:"Tướng Quốc Quan",icon:"👑",slot:"helmet"},
 tl_trong_giap:{name:"Tây Lương Trọng Giáp",icon:"🛡️",slot:"armor"},
 tl_kim_an:{name:"Lạc Dương Kim Ấn",icon:"💍",slot:"ring"},
 tl_dap_thanh:{name:"Đạp Thành Ngoa",icon:"👢",slot:"boots"},
 tl_mi_o:{name:"Mi Ổ Châu",icon:"📿",slot:"amulet"}
},
dong:{crit:.05,resist:.05,skillPower:.05,physDmg:.12,critDmg:.05,lifesteal:.01},
goc:{
 tl_bao_chua:{atk:6,phu:["crit","physDmg"]},tl_tuong_quoc:{hp:11,phu:["crit","resist"]},tl_trong_giap:{hp:17,phu:["crit","resist"]},
 tl_kim_an:{atk:2,phu:["crit"]},tl_dap_thanh:{hp:9,speed:8,phu:["critDmg"]},tl_mi_o:{hp:8,phu:["skillPower","lifesteal"]}
},
thuong:[
 {need:2,stats:{cong:.06},text:"Công +6%"},
 {need:4,stats:{crit:.04,critDmg:.15},text:"Chí mạng +4% · Sát thương chí mạng +15%"},
 {need:6,bac:3,stats:{},text:"Bạo Nộ · Aura Tàn Lửa Bạo Chúa (6 món bậc 3)"}
]},
kylan:{ten:"KỲ LÂN THÁNH GIÁP",bieu:"🦄",mau:"#5fe0c0",cap:50,pham:4,bac:[{ilvl:52,he:1},{ilvl:56,he:1.05},{ilvl:60,he:1.1,pham:5}],
rieng:"Thụy Hỏa: mỗi đòn trúng để lại một ấn trên mục tiêu, đủ 5 ấn thì nổ lửa xanh gây 150% Công lên mọi kẻ địch xung quanh và hồi 1,5% HP. Mỗi 2,5 giây tối đa một lần.",
mon:{
 kl_giac_kiem:{name:"Kỳ Lân Giác Kiếm",icon:"🗡️",slot:"weapon"},
 kl_ngoc_giac:{name:"Ngọc Giác Khôi",icon:"⛑️",slot:"helmet"},
 kl_thanh_giap:{name:"Thánh Lân Giáp",icon:"🛡️",slot:"armor"},
 kl_ngoc_gioi:{name:"Linh Ngọc Giới",icon:"💍",slot:"ring"},
 kl_dap_van:{name:"Đạp Vân Ngoa",icon:"👢",slot:"boots"},
 kl_linh_tuyen:{name:"Linh Tuyền Bội",icon:"📿",slot:"amulet"}
},
dong:{crit:.05,atkSpeed:.04,lifesteal:.008,resist:.04,skillPower:.05},
goc:{
 kl_giac_kiem:{atk:5,phu:["crit","atkSpeed"]},kl_ngoc_giac:{hp:13,phu:["crit","resist"]},kl_thanh_giap:{hp:20,phu:["resist","lifesteal"]},
 kl_ngoc_gioi:{atk:2,phu:["crit","atkSpeed"]},kl_dap_van:{hp:10,speed:8,phu:["atkSpeed"]},kl_linh_tuyen:{hp:10,phu:["skillPower","lifesteal"]}
},
thuong:[
 {need:2,stats:{hpPct:.06},text:"HP +6%"},
 {need:4,stats:{atkSpeed:.08,lifesteal:.015},text:"Tốc độ đánh +8% · Hút máu +1,5%"},
 {need:6,bac:3,stats:{},text:"Thụy Hỏa · Aura Thụy Quang (6 món bậc 3)"}
]},
tanhoang:{ten:"TẦN HOÀNG ĐẾ GIÁP",bieu:"🏺",mau:"#ff9a52",cap:60,pham:4,bac:[{ilvl:62,he:1},{ilvl:66,he:1.05},{ilvl:70,he:1.1,pham:5}],
rieng:"Binh Mã Nghe Lệnh: kỹ năng trúng đích thì ba bóng tượng binh xông lên đâm, mỗi bóng gây 100% Công lên mọi kẻ địch trong 170px phía trước, và bạn có khiên bằng 4% HP trong 4 giây. Mỗi 5 giây tối đa một lần.",
mon:{
 th_thai_a:{name:"Thái A Kiếm",icon:"🗡️",slot:"weapon"},
 th_binh_thien:{name:"Bình Thiên Quan",icon:"⛑️",slot:"helmet"},
 th_huyen_dong:{name:"Huyền Đồng Giáp",icon:"🛡️",slot:"armor"},
 th_truyen_quoc:{name:"Truyền Quốc Giới",icon:"💍",slot:"ring"},
 th_tri_dao:{name:"Trì Đạo Ngoa",icon:"👢",slot:"boots"},
 th_cuu_dinh:{name:"Cửu Đỉnh Bội",icon:"📿",slot:"amulet"}
},
dong:{crit:.05,skillPower:.06,resist:.05,critDmg:.08},
goc:{
 th_thai_a:{atk:6,phu:["crit","skillPower"]},th_binh_thien:{hp:13,phu:["skillPower","resist"]},th_huyen_dong:{hp:20,phu:["resist","critDmg"]},
 th_truyen_quoc:{atk:2,phu:["crit","skillPower"]},th_tri_dao:{hp:10,speed:8,phu:["resist"]},th_cuu_dinh:{hp:11,phu:["skillPower","critDmg"]}
},
thuong:[
 {need:2,stats:{hpPct:.07},text:"HP +7%"},
 {need:4,stats:{skillPower:.08,resist:.04},text:"Sát thương kỹ năng +8% · Giảm sát thương +4%"},
 {need:6,bac:3,stats:{},text:"Binh Mã Nghe Lệnh · Aura Binh Mã (6 món bậc 3)"}
]},
// Đổi bằng Mảnh Hỏa Hầu (MANH) ở Xích Bích. Mang phù hiệu Ngô.
chutuoc:{ten:"CHU TƯỚC ĐÔ ĐỐC",bieu:"🔥",mau:"#ff8a4a",cap:50,gia:2000,ilvl:55,phe:"wu",
rieng:"Phần Giang: đòn trúng làm kẻ địch cháy 3 giây, mất 30% Công mỗi giây, và lây sang tối đa 2 kẻ trong 120px. Kẻ đang cháy gục thì nổ cánh lửa gây 120% Công quanh nó, mỗi 1,5 giây tối đa một lần.",
mon:{
 ct_kiem:{name:"Chu Tước Kiếm",icon:"🗡️",slot:"weapon",stats:{atk:170,crit:.04}},
 ct_hoa_vu:{name:"Hỏa Vũ Khôi",icon:"⛑️",slot:"helmet",stats:{hp:290,crit:.03}},
 ct_xich_vu:{name:"Xích Vũ Giáp",icon:"🛡️",slot:"armor",stats:{hp:450,resist:.03}},
 ct_phan_giang:{name:"Phần Giang Giới",icon:"💍",slot:"ring",stats:{atk:58,atkSpeed:.04}},
 ct_dap_lang:{name:"Đạp Lãng Ngoa",icon:"👢",slot:"boots",stats:{hp:240,speed:8}},
 ct_dong_phong:{name:"Đông Phong Bội",icon:"📿",slot:"amulet",stats:{hp:215,skillPower:.05}}
},
thuong:[
 {need:2,stats:{cong:.07},text:"Công +7%"},
 {need:4,stats:{atkSpeed:.06,crit:.03},text:"Tốc độ đánh +6% · Chí mạng +3%"},
 {need:6,stats:{},text:"Phần Giang · Aura Chu Tước"}
]}
};
var TV_KHIEN={duoi:.4,tile:.2,cd:30};
var HL_PROC={chance:.10,mult:1.5,heal:.01,cd:8,range:210,height:130};
var STAT_LABEL=[["atk","Công",0],["str","STR",0],["physDmg","Sát thương vật lý",1],["hp","HP",0],["hpPct","HP",1],["def","DEF",0],["resist","Giảm sát thương",1],
 ["crit","Chí mạng",1],["critDmg","Sát thương chí mạng",1],["pen","Xuyên giáp",1],["skillPower","Sát thương kỹ năng",1],["atkSpeed","Tốc đánh",1],["speed","Tốc chạy",0],["speedPct","Tốc chạy",1],["lifesteal","Hút máu",1]];
var HL_ALLKEYS=STAT_LABEL.map(function(s){return s[0]});

function boCua(it){var id=it&&it.setId,b=typeof id==="string"&&BO.hasOwnProperty(id)?BO[id]:null;return b&&b.mon.hasOwnProperty(it.itemKey)?b:null} // bộ của món đồ, null nếu không thuộc bộ nào
function isHacLong(it){return boCua(it)===BO.haclong}
// Ghi đúng dữ liệu cấu hình lên vật phẩm; dùng cả khi tạo mới và khi đọc save.
function applyBoDef(it){
 var b=boCua(it);if(!b)throw Error("Không có định nghĩa vật phẩm: "+it.setId+"/"+it.itemKey);
 var d=b.mon[it.itemKey],plus=Math.floor(enhancementLevel(it));HL_ALLKEYS.forEach(function(k){delete it[k]});delete it.enhanceLevel;delete it.noEnhance;if(plus)it.enhanceLevel=plus;delete it.faction;delete it.factionName;
 if(b.bac)it.bac=Math.max(1,Math.min(b.bac.length,Math.floor(Number(it.bac))||1));
 var cs=b.bac?boBacChiSo(b,it.itemKey,it.bac):d.stats;for(var k in cs)it[k]=cs[k];
 it.name=d.name;it.icon=d.icon;it.slot=d.slot;it.rarity=b.bac&&b.bac[it.bac-1].pham||b.pham||HL_RARITY;it.reqLevel=b.cap;it.value=b.bac?Math.round((it.rarity>=HL_RARITY?700:500)*(1+.04*(b.bac[it.bac-1].ilvl-1))):b.gia;
 if(b.bac)it.ilvl=b.bac[it.bac-1].ilvl;else if(b.ilvl)it.ilvl=b.ilvl;if(b.phe){it.faction=b.phe;it.factionName=factionDefs[b.phe].name}
 return it;
}
// Chỉ đồ set boss (có trong BO) mới tự khóa khi rơi. Muốn đổi luật, ví dụ chỉ khóa món đầu tiên mỗi loại, sửa đúng hàm này.
function tuKhoaBo(id,key){return BO.hasOwnProperty(id)}
function makeBo(id,key,bac){return applyBoDef({id:itemSeq++,setId:id,itemKey:key,bac:bac,locked:tuKhoaBo(id,key)})}
function normalizeLoadedItems(){
 function fix(it){if(it&&BO.hasOwnProperty(it.setId)){try{applyBoDef(it)}catch(e){hlLog("đọc vật phẩm bộ",e)}}}
 inventory=inventory.filter(function(it){return it&&typeof it==="object"});inventory.forEach(fix);
 kho=kho.filter(function(it){return it&&typeof it==="object"});kho.forEach(fix);
 phoBan.hangCho.forEach(fix);
 Object.keys(equipment).forEach(function(k){fix(equipment[k])});
}

// ----- 2. HIỆU ỨNG BỘ: luôn tính lại từ ô trang bị, không lưu trạng thái nên không thể cộng lặp -----
// bac (tùy chọn): chỉ đếm món từ bậc này trở lên
function boCount(id,bac){
 var b=BO[id],seen={},n=0;
 Object.keys(equipment).forEach(function(s){var it=equipment[s];if(boCua(it)===b&&b.mon[it.itemKey].slot===s&&!seen[it.itemKey]&&!(bac>(it.bac||1))){seen[it.itemKey]=1;n++}});
 return n;
}
function hacLongCount(){return boCount("haclong")}
function hacLongActive(){return hacLongCount()>=6}
function boBonus(key){
 var v=0;
 for(var id in BO){var n=boCount(id);if(n>1)BO[id].thuong.forEach(function(b){if(n>=b.need&&b.stats[key]&&(!(b.bac>1)||boCount(id,b.bac)>=b.need))v+=b.stats[key]})}
 return v;
}
// Khiên của bộ Thiết Vệ nằm riêng với khiên Long Lân nên hai lớp không ghi đè nhau. Hồi chiêu chạy cả khi đã tháo đồ hoặc gục.
function thietVeTick(dt){
 if(player.giapCd>0)player.giapCd=Math.max(0,player.giapCd-dt);
 if(player.dead||boCount("thietve")<6){player.giapHp=0;return}
 if(player.giapCd>0||player.hp<=0||player.hp>=player.maxHp*TV_KHIEN.duoi)return;
 player.giapCd=TV_KHIEN.cd;player.giapMax=player.giapHp=Math.round(player.maxHp*TV_KHIEN.tile);
 combatMessage("THIẾT VỆ HỘ THỂ!");playSfx("level");spawnParticles(player.x+player.w/2,player.y+24,"#a9c8f2",24,150);
}
function physicalDamage(){return Math.round(attackDamage()*(1+equippedStat("physDmg")+equippedStat("dmgAll")))}
function attackSpeed(){return Math.min(TOC_DANH_MAX,1+equippedStat("atkSpeed")+myNuBuff("tocDanh")+mnGio()+bmTocDanh()+anTang())}
function defReduction(){var d=Math.max(0,equippedStat("def"));return d/(d+DEF_K)}
// Hút máu từ trang bị: chỉ từ đòn đánh/kỹ năng trúng trực tiếp, theo sát thương thực gây ra, không vượt HP tối đa.
function healPlayer(v,show){
 if(!(v>0)||player.dead||player.hp<=0)return 0;
 var h=Math.min(player.maxHp-player.hp,v);if(h<=0)return 0;
 player.hp+=h;if(show)floatDamage(player.x+player.w/2,player.y-22,"+"+Math.max(1,Math.round(h))+" HP","#8df0a4");
 return h;
}
function lifeSteal(dealt){healPlayer(dealt*equippedStat("lifesteal"),false)}

// ----- 3. LONG ẢNH: gọi MỘT lần sau mỗi nhát đánh thường có trúng mục tiêu -----
function tryHacLongProc(){
 if(player.dead||player.hlCd>0||!hacLongActive()||Math.random()>=HL_PROC.chance)return false;
 return fireHacLongProc();
}
function fireHacLongProc(){
 player.hlCd=HL_PROC.cd;
 var px=player.x+player.w/2,py=player.y+player.h/2,dealt=0,dir=player.attackFacing||player.face||1;
 vfx("hlDragon",px,py,.85,{face:dir,r:HL_PROC.range});
 // skillTargets() trả mỗi mục tiêu đúng một phần tử nên mỗi mục tiêu chỉ nhận một lần sát thương.
 skillTargets().forEach(function(t){
  var o=t.ref,dy=Math.abs(t.y-py);if(t.kind==="boss")dy=Math.max(0,dy-55);
  if(!targetAlive(t)||Math.abs(t.x-px)>HL_PROC.range+o.w/2||dy>HL_PROC.height)return;
  var dmg=finalHitDamage(physicalDamage()*HL_PROC.mult,false,t.kind==="boss"),before=o.hp;
  if(t.kind==="mob")dmg=anTuNhanDon(o,dmg);floatDamage(t.x,o.y-20,dmg,"#ffcf4a");spawnParticles(t.x,t.y,"#ffcf4a",10,140);
  if(t.kind==="boss")damageBoss(dmg);
  else{if(t.kind==="add")ghiST(Math.min(o.hp,dmg));o.hp-=dmg;o.hitFlash=.24;if(o.hp<=0&&t.kind==="mob")handleMobKill(o,"Long Ảnh")}
  dealt+=Math.max(0,before-Math.max(0,o.hp));
 });
 healPlayer(dealt*HL_PROC.heal,true);
 combatMessage("HẮC LONG GIÁNG THẾ!");playSfx("boss");shakePower=Math.max(shakePower,9);
 return true;
}

// ----- 4. MẢNH BOSS (v6.04): boss không rơi đồ. Mỗi boss một loại mảnh, đủ MANH_DOI mảnh đổi một món trong bộ của boss đó ở thợ rèn -----
// Số mảnh nằm ở phoBan.manhBo[mã bộ]. ma: mã phó bản, mảnh trao khi thắng cả lượt; không có ma là boss bản đồ.
var MANH_DOI=50,MANH_KHO=[1,2,3],MANH_THANG=.02; // số mảnh đổi một món · mảnh theo Thường, Khó, Ác Mộng · tỉ lệ thắng phó bản ra thẳng một món bậc cao nhất
var MANH={
 haclong:{ten:"Mảnh Hắc Giáp",bo:"Hắc Long",nguon:"hạ Hắc Giáp Tướng Quân ở Hắc Phong Động"},
 thietve:{ten:"Mảnh Nộ Diệm",bo:"Thiết Vệ",nguon:"hạ Nộ Diệm Chiến Tướng ở Quan Độ"},
 thaibinh:{ten:"Mảnh Trương Giác",bo:"Thái Bình",nguon:"thắng phó bản Giặc Khăn Vàng",ma:"khan_vang"},
 tayluong:{ten:"Mảnh Đổng Trác",bo:"Tây Lương",nguon:"thắng phó bản Diệt Đổng Trác",ma:"dong_trac"},
 kylan:{ten:"Mảnh Kỳ Lân",bo:"Kỳ Lân",nguon:"thắng phó bản Vạn Độc Cốc",ma:"doc_ky_lan",doi:60},
 tanhoang:{ten:"Mảnh Tần Hoàng",bo:"Tần Hoàng",nguon:"thắng phó bản Tần Lăng",ma:"tan_lang",doi:60},
 chutuoc:{ten:"Mảnh Hỏa Hầu",bo:"Chu Tước",nguon:"hạ Xích Bích Hỏa Hầu ở Xích Bích Hỏa Hải"}
};
function manhDoi(id){return MANH[id].doi||MANH_DOI} // số mảnh đổi một món của bộ này
function manhCo(id){return phoBan.manhBo[id]}
function manhNhan(id,k){var n=MANH_KHO[k]||MANH_KHO[0];phoBan.manhBo[id]+=n;return n}
function manhChu(id){return MANH[id].ten+" "+manhCo(id)+"/"+manhDoi(id)}

// ----- 5. AURA: hàm thuần theo thời gian, không tạo hạt/timer nên gỡ là hết ngay -----
var RONG_ANH="@@anh/chung/RONG_ANH.webp@@";
// ----- RỒNG HẮC LONG (ảnh ghép từng bộ phận): RONG_ANH do ghep_rong.py điền. Một ảnh dùng cho cả rồng quấn và rồng phi. -----
// Tọa độ trong ảnh gốc 1536×1024. Thân dày 130, tim thân ở dòng 588. RONG_TL: tỉ lệ ảnh nhúng so với ảnh gốc.
var RONG_IMG=newImg(RONG_ANH),RONG_TL=.5,rongLoi=false,rongXong=-9999;
var RONG_QUAN={day:1.5,dau:.62,vong:2.4,rong:40,cao:-42,nghieng:15,dai:330,luon:2.6},rongVx=0,RONG_PHI={day:27,cao:-20,tu:-310,den:112}; // quấn: bề dày sợi, cỡ đầu, số giây một vòng, bán kính, độ cao, độ nghiêng, chiều dài, độ lượn · phi: cỡ thân, độ cao, điểm cổ bắt đầu và kết thúc
function rongCo(){return !rongLoi&&RONG_IMG.complete&&RONG_IMG.naturalWidth>0}
function rongVe(sx,sy,sw,sh,dx,dy,dw,dh){var k=RONG_TL;ctx.drawImage(RONG_IMG,sx*k,sy*k,sw*k,sh*k,dx,dy,dw,dh)}
// P: các điểm cách đều từ cổ về đuôi. Trả độ dài cộng dồn.
function rongDo(P){var L=[0],i;for(i=1;i<P.length;i++)L[i]=L[i-1]+Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);return L}
// Vẽ thân và đuôi bằng các lát ảnh xoay theo đường cong. mo(i): độ đậm từng lát. loc(i): có vẽ lát này không.
function rongThan(P,day,mo,loc){
 var L=rongDo(P),n=P.length-1,tong=L[n],kt=day*.78/96,dDuoi=Math.min(tong*.55,885*kt),dThan=tong-dDuoi,i,a0=ctx.globalAlpha;
 for(i=n;i>0;i--){
  if(loc&&!loc(i))continue;
  var p=P[i-1],q=P[i],d=L[i]-L[i-1],s=(L[i]+L[i-1])/2,m=mo?mo(i):1;if(m<=.01||d<.05)continue;
  // xoay theo tiếp tuyến của hai điểm lân cận để khớp không gãy
  var u=P[Math.max(0,i-2)],v=P[Math.min(n,i+1)],g=Math.atan2(u.y-v.y,u.x-v.x);
  ctx.save();ctx.globalAlpha=a0*m;ctx.translate((p.x+q.x)/2,(p.y+q.y)/2);ctx.rotate(g);
  if(s<dThan){
   var w=day*(1-.22*s/dThan),k=w/130,sw=d/k,sx=1484-(s/k)%1420-sw;if(sx<44)sx=44;
   rongVe(sx,486,sw+8,176,-d/2-.4,-102*k,d+1.3+8*k,176*k);
  }else{
   var e=(s-dThan)/dDuoi,sw2=885*d/dDuoi,sx2=916-e*882-sw2/2,yt=880-22*e;
   rongVe(Math.max(33,sx2),760,sw2+6,206,-d/2-.4,(760-yt)*kt,d+1.3,206*kt);
  }
  ctx.restore();
 }
 ctx.globalAlpha=a0;
}
function rongDau(P,day,ha,lac){
 var k=day/138,g=Math.atan2(P[0].y-P[2].y,P[0].x-P[2].x)+(lac||0),x0=ha?878:167;
 ctx.save();ctx.translate(P[0].x,P[0].y);ctx.rotate(g);rongVe(ha?820:118,16,612,388,((ha?820:118)-x0-26)*k,(16-322)*k,612*k,388*k);ctx.restore();
}
function rongChan(P,i,day,goc){
 var p=P[i],q=P[Math.min(P.length-1,i+2)],k=day/170,g=Math.atan2(p.y-q.y,p.x-q.x)+goc;
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(g);rongVe(1016,716,436,292,-52*k,-40*k,436*k,292*k);ctx.restore();
}
function rongDauBay(P,co,huong){ // đầu rồng tí hon vẽ bằng nét để vẫn sắc ở cỡ nhỏ. huong: -1 → 1, đầu hẹp lại lúc quay mặt
 var k=co*(P[0].co||1),h=huong<0?Math.min(-.45,huong):Math.max(.45,huong),doc=Math.max(-.6,Math.min(.6,(P[0].y-P[4].y)/12));
 function ve(m){ctx.beginPath();m.forEach(function(q,i){ctx[i?"lineTo":"moveTo"](q[0],q[1])})}
 ctx.save();ctx.translate(P[0].x,P[0].y);ctx.scale(h*k,k);ctx.rotate(doc);ctx.lineJoin=ctx.lineCap="round";
 ctx.fillStyle="#ff5a22";var a0=ctx.globalAlpha;ctx.globalAlpha=a0*.22;ctx.beginPath();ctx.arc(4,-1,8,0,Math.PI*2);ctx.fill();ctx.globalAlpha=a0;
 [["#3a1410",1.9],["#ffcf5e",.8]].forEach(function(n){ctx.strokeStyle=n[0];ctx.lineWidth=n[1];
  ve([[2,-2.4],[-2,-5.2],[-5.5,-5.6]]);ctx.stroke();ve([[3.4,-2.6],[.6,-6.4],[-2,-7.6]]);ctx.stroke(); // sừng
  ve([[0,1.6],[-3.4,3.2],[-6,2.6]]);ctx.stroke();ctx.beginPath();ctx.moveTo(9,.4);ctx.quadraticCurveTo(8,4.6,4,5);ctx.stroke()}); // bờm, râu
 ve([[-1.6,-1.6],[2.4,-2.9],[5.4,-1.9],[9.6,-1.5],[10.2,0],[6,.7],[9,1.8],[8.2,2.8],[3.4,2.3],[-1.6,1.6]]);ctx.closePath();ctx.strokeStyle="#3a1410";ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle="#ffcf5e";ctx.fill();
 ctx.fillStyle="#e0301a";ctx.beginPath();ctx.arc(4.4,-1,.85,0,Math.PI*2);ctx.fill();ctx.restore();
}
// Thân mảnh như sợi chỉ: quầng than hồng mờ, viền sẫm, lõi vàng, nhỏ dần rồi tan ở đuôi.
function rongSoi(P,day,loc){
 var n=P.length-1,a0=ctx.globalAlpha,v,i;ctx.lineCap="butt";
 for(v=0;v<3;v++){ctx.strokeStyle=v===0?"#ff5a22":"#3a1410";
  for(i=1;i<=n;i++)if(loc(i)){var e=i/n,w=day*(1-.8*e)*P[i].co,p=P[i-1],q=P[i],r=P[Math.min(n,i+1)];
   ctx.globalAlpha=a0*(e>.6?(1-e)/.4:1)*(v===0?.18:v===1?.45:1)*(P[i].z<0?.8:1);ctx.lineWidth=v===0?w*4.5:v===1?w+.7:w;if(v===2)ctx.strokeStyle=e<.25?"#ffe9a8":e<.6?"#ffc04a":"#ff8a34";
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(v?q.x+(r.x-q.x)*.35:q.x,v?q.y+(r.y-q.y)*.35:q.y);ctx.stroke()}}
 ctx.globalAlpha=a0;
}
function rongDangPhi(){for(var i=0;i<skillEffects.length;i++)if(skillEffects[i].type==="hlDragon"&&skillEffects[i].life>0)return skillEffects[i];return null}
// Rồng bay vòng quanh người trên một vòng nghiêng: lướt ngang hông phía trước, vòng lên khuất sau lưng. Trả false thì dùng nét vẽ cũ.
function rongVeQuan(x,y,front){
 if(!rongCo())return false;
 try{
  var now=performance.now(),t=now/1000,cx=x+player.w/2,feet=y+player.h,phi=rongDangPhi(),hien=1;
  if(phi){rongXong=now;hien=Math.max(0,1-(1-phi.life/phi.max)/.13)}else hien=Math.min(1,(now-rongXong)/600);
  ctx.save();ctx.translate(cx,feet);var i;
  if(!front){ // vòng sáng dưới chân
   ctx.globalAlpha=.28+.08*Math.sin(t*2);var g=ctx.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,"#ff7a3a");g.addColorStop(.6,"#c2381c");g.addColorStop(1,"rgba(120,20,10,0)");ctx.save();ctx.scale(1,.2);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,46,0,Math.PI*2);ctx.fill();ctx.restore();
   ctx.globalAlpha=.6;ctx.strokeStyle="#e0a93a";ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,-1,37+Math.sin(t*2)*1.5,6.5,0,0,Math.PI*2);ctx.stroke();
  }
  if(hien>0){
   ctx.save();ctx.globalAlpha=hien;ctx.imageSmoothingQuality="high";
   var C=RONG_QUAN,N=120,P=[],goc=t*Math.PI*2/C.vong;if(!front)rongVx+=(player.vx-rongVx)*.08;
   var buoc=C.dai/N;
   for(i=0;i<=N;i++){ // z > 0: phía trước người. Bay ngang trước mặt từ trái sang phải.
    var e=i/N,th=goc-i*buoc/C.rong,z=Math.cos(th);
    var son=Math.min(1,.15+e*3.2),lu=Math.sin(e*11-t*5.2)*C.luon*son; // sóng chạy từ cổ xuống đuôi
    P.push({x:Math.sin(th)*(C.rong+Math.cos(e*9-t*3.4)*4*son)-rongVx*.10*e,y:C.cao+Math.sin(t*1.3)*2.5+30*e+z*C.nghieng+lu,z:z,co:1+.12*z});
   }
   var truoc=function(j){return (P[j].z+P[j-1].z>=0)===!!front};
   rongSoi(P,C.day,truoc);
   if((P[0].z>=-.4)===!!front)rongDauBay(P,C.dau,Math.cos(goc)*1.25>1?1:Math.max(-1,Math.cos(goc)*1.25));
   ctx.restore();
  }
  if(front)for(i=0;i<7;i++){ // tàn lửa
   var k=(t*.42+i/7)%1,an=i*2.399+t*.5;ctx.globalAlpha=.85*Math.sin(k*Math.PI)*hien;ctx.fillStyle=i%3?"#ff6a34":"#ffd27a";ctx.fillRect(Math.cos(an)*(26+i%3*7)-1,-6-k*92,2,2);
  }
  ctx.restore();return true;
 }catch(e){ctx.restore();rongLoi=true;hlLog("vẽ rồng quấn",e);return false}
}
// Rồng phi: ctx đã dời tới giữa thân người chơi và đã lật theo hướng đánh. k: 0 → 1 trong 0,85 giây.
function rongVePhi(f,a,k){
 if(!rongCo())return false;
 try{
  var C=RONG_PHI,p=Math.max(0,Math.min(1,(k-.07)/.55)),di=1-Math.pow(1-p,1.8),can=Math.max(0,Math.min(1,(k-.60)/.14)),tan=Math.max(0,Math.min(1,(k-.74)/.26)),i,j;
  var hx=C.tu+(C.den-C.tu)*di+can*14*(1-tan);
  function duong(hx,k){var P=[];for(var s=0;s<=440;s+=6){var x=hx-s*.97,b=Math.min(1,s/70+.25);P.push({x:x,y:C.cao+Math.sin(x*.0185-k*3.2+1.1)*23*b-can*3})}return P}
  if(k<.16){ctx.globalAlpha=(1-k/.16)*.8;ctx.fillStyle="#ff5a2c";ctx.beginPath();ctx.ellipse(0,0,30+k*160,42+k*120,0,0,Math.PI*2);ctx.globalAlpha*=.35;ctx.fill()}
  if(k>.02&&p>0){
   var hienDau=Math.min(1,p*5);ctx.imageSmoothingQuality="high";
   if(p<1)for(j=2;j>0;j--){ // bóng mờ phía sau đầu
    var pj=Math.max(0,p-j*.07),hj=C.tu+(C.den-C.tu)*(1-Math.pow(1-pj,1.8));ctx.globalAlpha=.16*hienDau;rongDau(duong(hj,k),C.day,true,0)}
   var P=duong(hx,k),n=P.length-1;
   function dam(i){var q=P[i],m=Math.max(0,Math.min(1,(q.x+300)/70));if(tan>0)m*=Math.max(0,Math.min(1,(1-tan)*1.45-(i/n)*.45-(tan>.02?tan*(i/n):0)));return m}
   ctx.globalAlpha=1;
   var ch=[13,38];ch.forEach(function(c,z){ctx.globalAlpha=dam(c+3);rongChan(P,c+3,C.day*.92,.35+Math.sin(k*15+z)*.25)}); // chân bên kia
   ctx.globalAlpha=1;rongThan(P,C.day,dam);
   ch.forEach(function(c,z){ctx.globalAlpha=dam(c);rongChan(P,c,C.day,.1+Math.sin(k*15+z+2)*.25)});
   ctx.globalAlpha=hienDau*Math.min(1,(1-tan)*1.6);rongDau(P,C.day,can<.55,can>.55?.05:-.05*Math.sin(p*Math.PI));
   for(i=0;i<26;i++){ // tàn lửa bám theo thân, bung mạnh lúc tan
    var q=P[Math.floor(i*2.7)%n],r=(i*.618+k*3)%1,b=tan>0?1+tan*2.2:1;if(q.x<-290)continue;ctx.globalAlpha=(1-r)*(tan>0?1-tan:.8)*hienDau;ctx.fillStyle=i%4?"#ff5a2c":"#ffd27a";var z2=2+i%3;ctx.fillRect(q.x-r*26,q.y+(i%2?-1:1)*(8+r*16*b)-tan*14,z2,z2)}
  }
  if(can>0){ // cú cắn: chớp sáng và sóng đất
   var gd=Math.atan2(P[0].y-P[2].y,P[0].x-P[2].x),mx=P[0].x+Math.cos(gd)*98+Math.sin(gd)*14,my=P[0].y+Math.sin(gd)*98-Math.cos(gd)*14,w=Math.min(1,(k-.60)/.4);
   ctx.globalAlpha=(1-can)*.9;ctx.fillStyle="#fff1c4";ctx.beginPath();for(i=0;i<16;i++){var an=i*Math.PI/8,R=(i%2?9:34)*(0.5+can);ctx.lineTo(mx+Math.cos(an)*R,my+Math.sin(an)*R)}ctx.fill();
   ctx.globalAlpha=(1-w)*.85;ctx.strokeStyle="#ff7a3a";ctx.lineWidth=5*(1-w)+1;ctx.beginPath();ctx.ellipse(0,30,f.r*(.35+.65*w),f.r*.13*(.35+.65*w),0,0,Math.PI*2);ctx.stroke();
   ctx.strokeStyle="#ffd27a";ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(0,30,f.r*(.25+.65*w),f.r*.10*(.3+.65*w),0,0,Math.PI*2);ctx.stroke();
   if(!f.rung){f.rung=true;shakePower=Math.max(shakePower,5)}
  }
  return true;
 }catch(e){rongLoi=true;hlLog("vẽ rồng phi",e);return false}
}
var LOI_ANH="@@anh/chung/LOI_ANH.webp@@";
// ----- HIỆU ỨNG BỘ THÁI BÌNH: sợi sét mang bùa quanh người, và Lôi Phù. LOI_ANH do ghep_thai_binh.py điền. -----
var LOI_IMG=newImg(LOI_ANH),LOI_TL=.5,tbLoi=false; // tọa độ bên dưới theo ảnh gốc 1536×1024
var TB_QUAN={vong:3.4,rong:38,cao:-36,nghieng:11,bua:8,day:1},TB_SET={cao:290,no:150,bua:46}; // quanh người · tia sét, vụ nổ, lá bùa
var TB_TIA=[[60,240,176],[325,265,452],[600,275,718]]; // x, rộng, x của mũi sét
function tbVe(sx,sy,sw,sh,dx,dy,dw,dh){var k=LOI_TL;ctx.drawImage(LOI_IMG,sx*k,sy*k,sw*k,sh*k,dx,dy,dw,dh)}
function tbCo(){return !tbLoi&&LOI_IMG.complete&&LOI_IMG.naturalWidth>0}
function tbDu(){return !player.dead&&boCount("thaibinh",3)>=6}
function tbNgau(n){var s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)}
// Đủ 6 món bậc 3. Gọi hai lần mỗi khung: phần sau lưng (front=false) rồi phần trước người.
function tbVeQuan(x,y,front){
 if(!tbCo()||!tbDu())return;
 ctx.save();
 try{
  var t=performance.now()/1000,C=TB_QUAN,cho=thaiBinhCho>gioChoi,sang=cho?.38:1,i,N=72,goc=t*Math.PI*2/C.vong,nhip=Math.floor(t*11),chop=tbNgau(nhip)>.8;
  ctx.translate(x+player.w/2,y+player.h);
  if(!front){ // bát quái dưới chân
   ctx.save();ctx.scale(1,.2);ctx.rotate(t*.35);ctx.globalAlpha=(.42+.08*Math.sin(t*2))*(cho?.55:1);tbVe(1014,332,310,310,-41,-41,82,82);ctx.restore();
  }
  function diem(e){ // e: 0 đầu sợi → 1 cuối sợi, dài hơn nửa vòng một chút
   var th=goc-e*4.5,z=Math.cos(th),r=tbNgau(Math.floor(e*N)+nhip*13)-.5,g=chop?5:1.6;return {x:Math.sin(th)*C.rong+r*g,y:C.cao+e*7+z*C.nghieng+Math.sin(th*2+t*2)*1.5+(tbNgau(Math.floor(e*N)*3+nhip*7)-.5)*g,z:z}}
  var P=[];for(i=0;i<=N;i+=2)P.push(diem(i/N));
  ctx.lineCap="round";
  for(var v=0;v<3;v++){ctx.strokeStyle=v===0?"#48b4ff":v===1?"#1d7fd6":"#f4fcff";
   for(i=1;i<P.length;i++)if((P[i].z>=0)===!!front){var e=i/P.length,m=Math.sin(Math.min(1,e*1.15+.08)*Math.PI);
    ctx.globalAlpha=sang*m*(v===0?.2:v===1?.75:1);ctx.lineWidth=C.day*(v===0?5:v===1?2:.95)*(chop&&v?1.35:1);ctx.beginPath();ctx.moveTo(P[i-1].x,P[i-1].y);ctx.lineTo(P[i].x,P[i].y);ctx.stroke()}}
  [.14,.46,.78].forEach(function(e,j){ // ba lá bùa tí hon
   var th=goc-e*4.5,z=Math.cos(th);if((z>=0)!==!!front)return;
   var bx=Math.sin(th)*C.rong,by=C.cao+e*7+z*C.nghieng+Math.sin(th*2+t*2)*1.5,h=C.bua*(1+.14*z),w=h*.52*Math.max(.35,Math.abs(z));
   ctx.save();ctx.globalAlpha=sang;ctx.translate(bx,by);ctx.rotate(Math.sin(t*3+j*2)*.16);
   ctx.fillStyle="#5a3208";ctx.fillRect(-w/2-.7,-h/2-.7,w+1.4,h+1.4);ctx.fillStyle="#ffd95a";ctx.fillRect(-w/2,-h/2,w,h);
   ctx.strokeStyle="#c22a16";ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,-h*.32);ctx.lineTo(w*.2,-h*.05);ctx.lineTo(-w*.2,h*.08);ctx.lineTo(0,h*.34);ctx.stroke();ctx.restore();
  });
 }catch(e){tbLoi=true;hlLog("vẽ bùa Thái Bình",e)}
 ctx.restore();
}
// Lôi Phù: ctx đã dời tới chân quái. k: 0 → 1 trong 0,5 giây. Sét đánh ngay ở khung đầu vì sát thương tính lúc đó.
function tbVeSet(f,a,k){
 if(!tbCo())return drawSkillVfx(Object.assign({},f,{type:"bolt"}),a,k);
 ctx.save();
 try{
  var C=TB_SET,i,mo,n=(f.seed||0),cao=Math.min(150,f.cao||60),ten=-cao-26;
  mo=Math.min(1,k*14)*Math.max(0,1-Math.max(0,k-.35)/.65); // bát quái dưới chân
  ctx.save();ctx.scale(1,.24);ctx.rotate(k*1.3+n);ctx.globalAlpha=mo;var r=25+k*9;tbVe(1014,332,310,310,-r,-r,r*2,r*2);ctx.restore();
  if(k<.42){ // tia sét: đổi hình mỗi 0,05 giây
   var T=TB_TIA[(Math.floor(k*10)+n)%3],s=C.cao/950,lat=(Math.floor(k*10)+n)%2?-1:1;
   ctx.save();ctx.scale(lat,1);ctx.globalAlpha=k<.24?1:Math.max(0,1-(k-.24)/.18);
   for(i=0;i<(k<.12?2:1);i++)tbVe(T[0],26,T[1],958,(T[0]-T[2])*s,-954*s,T[1]*s,958*s);
   ctx.restore();
  }
  if(k<.6){ // vụ nổ dưới chân
   var g=C.no/590*(.62+.5*Math.min(1,k/.22));ctx.globalAlpha=Math.max(0,1-Math.max(0,k-.2)/.4);tbVe(878,640,606,330,(878-1168)*g,(640-938)*g+2,606*g,330*g);
  }
  if(k<.12){var gr=ctx.createRadialGradient(0,-12,2,0,-12,62);gr.addColorStop(0,"rgba(240,251,255,.95)");gr.addColorStop(.4,"rgba(150,215,255,.4)");gr.addColorStop(1,"rgba(120,200,255,0)");ctx.globalAlpha=1-k/.12;ctx.fillStyle=gr;ctx.fillRect(-62,-74,124,124)}
  if(k<.86){ // lá bùa trên đầu quái, cháy từ dưới lên
   var chay=Math.max(0,Math.min(1,(k-.26)/.6)),h=C.bua*(k<.1?1.35-k*3.5:1),w=h*.62,con=1-chay;
   ctx.save();ctx.translate(0,ten-h*.35-k*9);ctx.rotate(Math.sin(n+k*7)*.07);ctx.globalAlpha=1;
   if(con>.02){tbVe(1080,16,184,312*con,-w/2,-h/2,w,h*con);
    if(chay>0){ctx.fillStyle="#ff7a24";for(i=0;i<7;i++){var q=(tbNgau(i+Math.floor(k*24)*7)-.5);ctx.globalAlpha=.9;ctx.fillRect(-w/2+w*(i+.3)/7,-h/2+h*con-2+q*5,w/7,2.6)}}}
   ctx.restore();
  }
  for(i=0;i<9;i++){ // tàn giấy và tia lửa điện
   var u=tbNgau(i*3+n*17),v2=tbNgau(i*5+n*11),d=i%3?1:0;if(d){ctx.globalAlpha=Math.max(0,1-k*1.25);ctx.fillStyle="#d8f3ff";var q2=(u-.5)*2;ctx.fillRect(q2*(18+k*85),-6-Math.sin(Math.min(1,k*1.5)*Math.PI)*(18+v2*36),2.2,2.2)}
   else if(k>.3){ctx.globalAlpha=Math.max(0,1-(k-.3)/.7);ctx.fillStyle="#ffb03a";ctx.fillRect((u-.5)*34,ten-18-(k-.3)*(26+v2*34),2.4,2.4)}
  }
 }catch(e){tbLoi=true;hlLog("vẽ Lôi Phù",e)}
 ctx.restore();return true;
}
var hlAuraBroken=false;
function drawHacLongAura(x,y,front){
 if(player.dead||!hacLongActive())return;
 if(rongVeQuan(x,y,front)||hlAuraBroken)return; // ảnh chưa tải hoặc lỗi thì vẽ nét cũ bên dưới
 try{
  var t=performance.now()/1000,cx=x+player.w/2,feet=y+player.h,i,N=34,moving=Math.abs(player.vx)>18;
  ctx.save();
  if(!front){
   var g=ctx.createRadialGradient(cx,feet-32,8,cx,feet-32,62);
   g.addColorStop(0,"rgba(8,5,12,.78)");g.addColorStop(.55,"rgba(16,9,16,.55)");g.addColorStop(.8,"rgba(224,168,50,.32)");g.addColorStop(1,"rgba(214,158,46,0)");
   ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,feet-32,52+Math.sin(t*2.6)*3,60,0,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=.7;ctx.strokeStyle="#e0a93a";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,feet-1,36+Math.sin(t*3)*2,7,0,0,Math.PI*2);ctx.stroke();
   for(i=0;i<9;i++){ // khói đen
    var sp=(t*.55+i*.111)%1,sx=cx+Math.sin(i*2.4+t*1.3)*(16+sp*16)-(moving?(player.face||1)*sp*22:0);
    ctx.globalAlpha=.55*(1-sp);ctx.fillStyle="#08060c";ctx.beginPath();ctx.arc(sx,feet-6-sp*74,5+sp*9,0,Math.PI*2);ctx.fill();
   }
  }
  // Thân rồng: xoắn ốc quanh người, nửa sau vẽ trước nhân vật, nửa trước vẽ sau.
  function pt(s){var a=-t*2.3+s*Math.PI*3.5;return {x:cx+Math.cos(a)*(35-s*5),y:feet-64+s*58+Math.sin(a)*6,z:Math.sin(a)}}
  ctx.lineCap="round";
  for(var pass=0;pass<2;pass++)for(i=1;i<N;i++){
   var p=pt(i/N),q=pt((i+1)/N);if((p.z>=0)!==!!front)continue;
   var w=7.5*(1-i/N)+1.4;var hh=feet-p.y;ctx.globalAlpha=front?(hh>34&&hh<70?.38:.88):.8; // mờ đi khi lướt ngang mặt
   
   ctx.strokeStyle=pass?"#17111c":"#dca236";ctx.lineWidth=pass?w:w+2.6;
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
   if(pass&&i%3===0){ctx.fillStyle="#ffd766";ctx.fillRect(p.x-1,p.y-w*.5-1,2,2)}
  }
  var h=pt(1/N),h2=pt(2.4/N);
  if((h.z>=0)===!!front)drawDragonHead(h.x,h.y,Math.atan2(h.y-h2.y,h.x-h2.x),.62);
  if(front)for(i=0;i<10;i++){ // hạt vàng
   var k=(t*.7+i*.1)%1,an=i*2.399+t*.8;ctx.globalAlpha=.9*Math.sin(k*Math.PI);ctx.fillStyle=i%3?"#ffcf4a":"#fff3c0";
   ctx.fillRect(cx+Math.cos(an)*(30+i%4*4)-1,feet-k*78,2+i%2,2+i%2);
  }
  ctx.restore();
 }catch(e){ctx.restore();hlAuraBroken=true;hlLog("vẽ Aura Hắc Long",e)}
}
function drawDragonHead(x,y,ang,k){
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);if(Math.cos(ang)<0)ctx.scale(1,-1);ctx.scale(k,k);ctx.globalAlpha=1;
 ctx.strokeStyle="#e8b344";ctx.lineWidth=2.4;ctx.lineJoin="round";ctx.fillStyle="#17111c";
 ctx.beginPath();ctx.moveTo(-9,-8);ctx.lineTo(5,-10);ctx.lineTo(13,-5);ctx.lineTo(26,-4);ctx.lineTo(27,1);ctx.lineTo(12,3);ctx.lineTo(23,7);ctx.lineTo(20,11);ctx.lineTo(4,9);ctx.lineTo(-9,8);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(1,-9);ctx.lineTo(-13,-20);ctx.moveTo(6,-9);ctx.lineTo(-5,-23);ctx.stroke(); // sừng
 ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(24,-3);ctx.quadraticCurveTo(34,-12,24,-19);ctx.moveTo(23,8);ctx.quadraticCurveTo(32,15,23,21);ctx.stroke(); // râu
 ctx.fillStyle="#ff5136";ctx.fillRect(6,-6,5,3);ctx.fillStyle="#fff3c0";ctx.fillRect(15,2,2,3);ctx.fillRect(20,2,2,3);
 ctx.restore();
}
// Hiệu ứng ngắn dùng chung hàng đợi skillEffects (tự hết theo life, tự xoá khi đổi bản đồ).
function drawHacLongVfx(f,a,k){
 if(f.type==="tbSet")return tbVeSet(f,a,k);if(f.type==="klNo"){klVeNo(a,k);return true}if(f.type==="tnTen"||f.type==="tnKiem")return tnVfx(f,a,k);
 var i;
 if(f.type==="hlClaw"){
  ctx.globalAlpha=a*.9;ctx.lineCap="round";
  for(i=0;i<3;i++){var o=(i-1)*13;ctx.strokeStyle="#17111c";ctx.lineWidth=7*a+1;ctx.beginPath();ctx.moveTo(18+o*.3,-34+o);ctx.quadraticCurveTo(66+k*20,-20+o,52+k*26,26+o);ctx.stroke();
   ctx.strokeStyle="#ffcf4a";ctx.lineWidth=2.4*a+.6;ctx.stroke()}
  return true;
 }
 if(f.type==="hlDragon"){
  if(rongVePhi(f,a,k))return true;
  var R=f.r,grow=Math.min(1,k*1.9),N=30,j;
  ctx.globalAlpha=a*.55;ctx.strokeStyle="#ffcf4a";ctx.lineWidth=5*a+1;ctx.beginPath();ctx.ellipse(0,24,R*grow,R*.16*grow,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle="rgba(10,6,14,.45)";ctx.fill();
  function dp(s){var u=s*2-1;return {x:u*R*.95,y:-14-Math.sin(s*Math.PI)*58+Math.sin(s*13-k*9)*13}}
  var headAt=.08+.92*grow,tail=Math.max(0,headAt-.85);ctx.lineCap="round";
  for(var pass=0;pass<2;pass++)for(j=0;j<N;j++){
   var s0=tail+(headAt-tail)*j/N,s1=tail+(headAt-tail)*(j+1)/N,p=dp(s0),q=dp(s1),w=3+16*(j/N);
   ctx.globalAlpha=Math.min(1,a*1.7);ctx.strokeStyle=pass?"#17111c":"#e8b344";ctx.lineWidth=pass?w:w+5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
   if(pass&&j%2){ctx.fillStyle="#ffd766";ctx.fillRect(p.x-2,p.y-w/2-3,4,5)}
  }
  var h=dp(headAt),b=dp(headAt-.03);ctx.save();drawDragonHead(h.x,h.y,Math.atan2(h.y-b.y,h.x-b.x),1.5);ctx.restore();
  return true;
 }
 return false;
}

// ----- 6. HIỂN THỊ THÔNG TIN BỘ -----
function statLines(it){
 var lv=enhancementLevel(it);function f(s,v){return s[2]?+(v*100).toFixed(1)+"%":+v.toFixed(1)}
 return STAT_LABEL.map(function(s){var v=it[s[0]];return v?s[1]+(s[0]==="pen"?" (chỉ với boss bản đồ)":"")+": +"+f(s,v)+(lv?" <span style='color:#8fe0a8'>→ +"+f(s,itemStat(it,s[0]))+"</span>":"")+"<br>":""}).join("");
}
function renderHacLongStatus(){ // bảng các bộ Hoàng Kim đang mặc
 var box=el("hacLongStatus");if(!box)return;
 var ds=Object.keys(BO).filter(function(id){return boCount(id)});box.style.display=ds.length?"block":"none";
 box.innerHTML=ds.map(function(id){
  var b=BO[id],n=boCount(id),worn={};Object.keys(equipment).forEach(function(k){if(boCua(equipment[k])===b)worn[equipment[k].itemKey]=1});
  return "<b style='color:"+b.mau+"'>"+b.bieu+" "+b.ten+" — "+n+"/6 món</b><br>"+
  Object.keys(b.mon).map(function(k){return "<span style='color:"+(worn[k]?"#ffe39a":"#77818c")+"'>"+(worn[k]?"◆ ":"◇ ")+b.mon[k].name+"</span>"}).join("<br>")+"<hr style='border:0;border-top:1px solid #ffffff22;margin:6px 0'>"+
  b.thuong.map(function(t){var du=boCount(id,t.bac)>=t.need;return "<span style='color:"+(du?"#8fe0a8":"#77818c")+"'>"+(du?"◆ ":"◇ ")+t.need+" món: "+t.text+"</span>"}).join("<br>")+
  "<br><span style='color:"+(boCount(id,b.thuong[2].bac)>=6?"#cbd6de":"#77818c")+"'>"+b.rieng+"</span>"+(b.pham&&!(b.bac&&b.bac[2].pham)?"":"<br><span style='color:"+(n>=6&&kimThan()?"#ffe39a":"#77818c")+"'>"+(n>=6&&kimThan()?"◆ ":"◇ ")+"Kim Thân: đủ 6 món Hoàng Kim +"+KIM_THAN.cap+", giảm "+pct(KIM_THAN.giam)+" sát thương nhận</span>");
 }).join("<hr style='border:0;border-top:1px solid #ffcf4a66;margin:9px 0'>");
}
function meetsItemLevel(it){return !it||!!it.thu||!it.reqLevel||(character.level||1)>=it.reqLevel}

// ----- 7. CÂN BẰNG QUÁI: chỉ quái thường + Tinh Anh ở ba bản đồ; Boss, EXP, vàng, tỷ lệ rơi giữ nguyên -----
// dmg: sát thương quái cổ điển · hp: hệ số HP quái cổ điển (Tinh Anh giữ tỷ lệ 2.8 lần quái thường).
var MOB_TUNE={0:{dmg:8,hp:1.2},1:{dmg:15,hp:1.35},2:{dmg:40,hp:1.9},3:{dmg:60,hp:2.5}};
var HEAVY={windup:.85,mult:1.6,reach:88,every:3};
function mobTune(){var t=MOB_TUNE[currentMap]||{dmg:8,hp:1},k=khoNay();return {dmg:t.dmg*k.dmg,hp:t.hp*k.hp}}
function classicWindup(m){return m.heavy?HEAVY.windup:m.elite?.52:.46}
function attackersNow(){return mobs.reduce(function(n,m){return n+(m.hp>0&&(m.attackState==="windup"||m.attackState==="strike"||m.roi>0)?1:0)},0)}
// Mọi quái (cũ lẫn mới) dùng chung giới hạn số kẻ ra đòn cùng lúc. Tinh Anh cứ 3 đòn có 1 Trọng Kích báo trước.
function gateClassicAttack(m){
 if(m.species)return;
 if(m.attackState!=="windup"){if(!m.attackState){m.attackToken=false;m.heavy=false;m.daQuet=false}return}
 if(m.attackToken)return;
 if(!m.elite&&attackersNow()>spawnLimit()){m.attackState="";m.attackElapsed=0;m.attackTimer=.2+Math.random()*.25;return}
 m.attackToken=true;m.swings=(m.swings||0)+1;m.heavy=!!m.elite&&!m.daiKich&&m.swings%HEAVY.every===0;
}
function drawHeavyTelegraphs(base){
 mobs.forEach(function(m){
  if(!m.heavy||m.hp<=0||m.attackState!=="windup")return;
  var k=Math.min(1,(m.attackElapsed||0)/HEAVY.windup),cx=m.x+m.w/2,y=base+(m.y+m.h-420);
  ctx.save();ctx.globalAlpha=.25+.35*k;ctx.fillStyle="#f0443b";ctx.beginPath();ctx.ellipse(cx,y,HEAVY.reach,9,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.9;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,y,HEAVY.reach*k,9*k,0,0,Math.PI*2);ctx.stroke();
  ctx.textAlign="center";ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.strokeStyle="#2a0d0d";ctx.lineWidth=3;ctx.fillStyle="#ffb09a";ctx.strokeText("TRỌNG KÍCH!",cx,y-m.h-62);ctx.fillText("TRỌNG KÍCH!",cx,y-m.h-62);ctx.restore();
 });
}

// ----- 7B. ĐỘ KHÓ HẮC PHONG ĐỘNG VÀ NHỊP BOSS (v5.70) -----
// Hệ số nhân lên số gốc của map. cap: cấp mở; cần hạ boss ở mức ngay trước. xpRange: [cấp bắt đầu giảm EXP, sàn].
var KHO_MAP=2;
// v5.79: mốc cân bằng là đủ bộ Hắc Long +12 và một mỹ nữ thì Auto trụ được; đồ yếu hơn phải đánh tay, đỡ, né và uống thuốc.
var DO_KHO=[
 {ten:"Thường",cap:20,den:40,hp:10,dmg:8,dmgBoss:2.6,xp:1.35,gold:1.35,ilvl:[20,40],xpRange:[60,.6],bossHp:110000,bossDa:0},
 {ten:"Khó",cap:40,den:55,hp:22,dmg:9.5,dmgBoss:8,xp:2.5,gold:2.5,ilvl:[36,55],xpRange:[60,.6],bossHp:260000,bossDa:2},
 {ten:"Ác Mộng",cap:55,den:70,hp:36,dmg:11,dmgBoss:8.2,xp:3.5,gold:3.5,ilvl:[50,70],xpRange:[70,.6],bossHp:350000,bossDa:5}
];
// Quan Độ (v5.74): sát thương ở đây nhân cho cả quái và boss; HP boss nằm ở bossHp.
var DO_KHO_QD=[
 {ten:"Thường",cap:35,den:50,hp:3.5,dmg:5.5,dmgBoss:5.3,xp:1.3,gold:1.3,ilvl:[35,52],xpRange:[50,.3],bossHp:240000,bossDa:0},
 {ten:"Khó",cap:50,den:60,hp:6,dmg:6.5,dmgBoss:5.6,xp:1.7,gold:1.7,ilvl:[48,62],xpRange:[60,.6],bossHp:300000,bossDa:2},
 {ten:"Ác Mộng",cap:60,den:70,hp:8.5,dmg:7.7,dmgBoss:5.8,xp:2.1,gold:2.1,ilvl:[56,70],xpRange:[70,.6],bossHp:380000,bossDa:5}
];
var KHO_NEN={ten:"Thường",cap:20,den:40,hp:1,dmg:1,xp:1,gold:1,ilvl:[20,40],xpRange:[60,.6],bossHp:200000,bossDa:0}; // map không có độ khó: Đào Nguyên, Trác Quận
var KHO={2:DO_KHO,3:DO_KHO_QD}; // map có độ khó. Mức đang chọn: doKho cho Hắc Phong Động, khoDat[id] cho map khác
var BOSS_HOI_XB=3,BOSS_HOI=180,BOSS_GD2=.5,BOSS_TAM=150; // giây hồi sinh · mốc máu giai đoạn 2 · tầm đòn cận chiến
var BOSS_NHIP=[{wind:1.08,cd:2.1},{wind:.864,cd:1.68}]; // giai đoạn 2 nhanh hơn 25%
var BOSS_XUNG={dai:430,v:860};
var AUTO_HOI=.3,AUTO_CHET={so:3,trong:300,cho:2}; // Auto làm mới bãi chỉ hồi 30% HP; gục 3 lần trong 300 giây thì dừng
var doKho=0,bossHa={0:0,1:0,2:0},khoTimer=0;
var khoDat={3:0,10:0},bossHaKhac={3:{0:0,1:0,2:0},10:{0:0,1:0,2:0}},bossCho={2:0,3:0,10:0},khoDaBao={2:0,3:0,10:0}; // bossCho, khoDaBao theo map
var autoChet=[],autoLyDo="",gioChoi=0,hoiSinhCho=0;

function khoMuc(id){return id===KHO_MAP?doKho:khoDat[id]||0}
function khoHa(id){return id===KHO_MAP?bossHa:bossHaKhac[id]}
function khoSo(){return KHO[currentMap]?khoMuc(currentMap):0}
function khoNay(){return KHO[currentMap]?KHO[currentMap][khoSo()]:KHO_NEN}
function choBoss(){return bossCho[currentMap]||0}
// id bỏ trống = Hắc Phong Động
function khoMo(i,id){id=id||KHO_MAP;return i===0||character.level>=KHO[id][i].cap&&khoHa(id)[i-1]>0}
function khoMoToi(id){return khoMo(2,id)?2:khoMo(1,id)?1:0}
function khoThieu(i,id){id=id||KHO_MAP;var K=KHO[id],t=[];if(character.level<K[i].cap)t.push("Lv."+K[i].cap);if(!(khoHa(id)[i-1]>0))t.push("hạ boss "+K[i-1].ten);return t.join(" · ")}
function khoInfo(id){var z=autoFarmZoneInfo[id],k=KHO[id]&&KHO[id][khoMuc(id)];return k?{id:id,name:z.name+" · "+k.ten.toUpperCase(),min:k.cap,max:k.den}:z}
function khoBang(){return KHO[autoFarmTargetMap]?autoFarmTargetMap:KHO[currentMap]?currentMap:KHO_MAP} // map mà hàng nút độ khó trong thẻ Auto Farm đang chỉnh
function dongHo(t){t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+":"+("0"+t%60).slice(-2)}
// Save cũ không có các trường này: vào mức Thường; đã từng hạ boss thì tính là đã hạ boss Thường.
function docKho(d){
 function so(v,max){v=Number(v);return Number.isFinite(v)?Math.max(0,Math.min(max,v)):0}
 function cho(v){v=so(v,BOSS_HOI);return v&&Number.isFinite(d.bossLuc)?Math.max(0,v-Math.max(0,Date.now()-d.bossLuc)/1000):v}
 d=d||{};var h=d.bossHa&&typeof d.bossHa==="object"?d.bossHa:{0:character.bossWins},q=d.quanDo&&typeof d.quanDo==="object"?d.quanDo:{},qh=q.ha&&typeof q.ha==="object"?q.ha:{},x=d.xichBich&&typeof d.xichBich==="object"?d.xichBich:{},xh=x.ha&&typeof x.ha==="object"?x.ha:{};
 [0,1,2].forEach(function(i){bossHa[i]=Math.floor(so(h[i],1e9));bossHaKhac[3][i]=Math.floor(so(qh[i],1e9));bossHaKhac[10][i]=Math.floor(so(xh[i],1e9))});
 bossCho[2]=cho(d.bossCho);bossCho[3]=cho(q.cho);bossCho[10]=cho(x.cho);
 doKho=Math.floor(so(d.doKho,2));if(!khoMo(doKho))doKho=0;khoDat[3]=Math.floor(so(q.kho,2));if(!khoMo(khoDat[3],3))khoDat[3]=0;khoDat[10]=Math.floor(so(x.kho,2));if(!khoMo(khoDat[10],10))khoDat[10]=0;
 khoDaBao[2]=khoMoToi(2);khoDaBao[3]=khoMoToi(3);khoDaBao[10]=khoMoToi(10);
}
function datKho(i,quiet,id){
 id=id||KHO_MAP;var K=KHO[id];
 if(!khoMo(i,id)){showToast("🔒 "+K[i].ten+": cần "+khoThieu(i,id));return false}
 if(i===khoMuc(id))return true;
 if(id===KHO_MAP)doKho=i;else khoDat[id]=i;saveCharacter();
 if(currentMap===id){refreshMap(true);autoChet=[];autoLyDo=""}
 updateAutoFarmZoneUI();if(!quiet)showToast(MAP_TEN[id]+": độ khó "+K[i].ten);return true;
}
function moChonKho(id){
 var K=KHO[id];
 openDialog("⚔ "+MAP_TEN[id].toUpperCase()+" · CHỌN ĐỘ KHÓ",K.map(function(k,i){return "• "+k.ten+": quái HP ×"+k.hp+", sát thương ×"+k.dmg+", EXP và vàng ×"+k.xp+", đồ tới cấp "+k.ilvl[1]+(khoMo(i,id)?"":" · 🔒 cần "+khoThieu(i,id))}).join("\n").replace(/(\d)\.(\d)/g,"$1,$2"),"Đóng");
 K.forEach(function(k,i){
  var mo=khoMo(i,id),b=mk("button",i===khoMuc(id)?"qOpt":"",(mo?"":"🔒 ")+k.ten);b.type="button";b.setAttribute("data-kho-cong",i);
  b.onclick=function(){if(!mo){showToast("🔒 "+k.ten+": cần "+khoThieu(i,id));return}closeDialog();datKho(i,true,id);changeMap(id)};el("dialogOptions").appendChild(b);
 });
}
function taoHangKho(p){
 var t=mk("div","qHead");t.id="khoTieuDe";p.appendChild(t);var h=mk("div");h.id="khoHang";
 DO_KHO.forEach(function(k,i){var b=mk("button");b.type="button";b.setAttribute("data-kho",i);b.onclick=function(){datKho(i,false,khoBang())};b.appendChild(mk("span"));b.appendChild(mk("small"));h.appendChild(b)});p.appendChild(h);
}
function capNhatKho(){
 var co=!!KHO[currentMap],ten=khoNay().ten.toUpperCase(),id=khoBang();
 function chu(e,t){if(e&&e.textContent!==t)e.textContent=t}
 chu(el("mapName"),map().name+(co?" · "+ten:""));chu(el("khoTag"),co?"⚔ "+ten:"");chu(el("khoTieuDe"),"ĐỘ KHÓ "+MAP_TEN[id].toUpperCase());
 document.querySelectorAll("[data-kho]").forEach(function(b){
  var i=Number(b.getAttribute("data-kho")),mo=khoMo(i,id),k=KHO[id][i];b.classList.toggle("on",i===khoMuc(id));b.classList.toggle("khoa",!mo);
  chu(b.firstChild,(mo?"":"🔒 ")+k.ten);chu(b.lastChild,mo?"Lv."+k.cap+"–"+k.den+" · đồ tới cấp "+k.ilvl[1]:"Cần "+khoThieu(i,id));
 });
}
// Đồng hồ boss chạy ở mọi map, nên ra vào động hay Auto làm mới bãi đều không gọi boss sớm được.
function khoTick(dt){
 gioChoi+=dt;if(xeCho>0)xeCho=Math.max(0,xeCho-dt);
 for(var bm in bossCho)if(bossCho[bm]>0)bossCho[bm]=Math.max(0,Math.min(bossCho[bm],lenh.xb?BOSS_HOI_XB:BOSS_HOI)-dt);
 khoTimer-=dt;if(khoTimer<=0){
  khoTimer=.5;if(bossMapActive()&&(!boss||boss.dead))updateBossHud();
  for(var km in KHO){var m=khoMoToi(Number(km));if(m>khoDaBao[km]){khoDaBao[km]=m;showBossNotice("🔓 "+MAP_TEN[km].toUpperCase()+" MỞ ĐỘ KHÓ: "+KHO[km][m].ten.toUpperCase());playSfx("moKhoa")}}capNhatKho();
 }
 if(player.dead&&autoCombat){hoiSinhCho+=dt;if(hoiSinhCho>=AUTO_CHET.cho)respawn()}else hoiSinhCho=0;
}
function hoiKhiLamMoi(){player.maxHp=maxHp();player.hp=Math.min(player.maxHp,player.hp+player.maxHp*AUTO_HOI);player.mp=maxMp()}
function autoGucNga(){
 autoChet=autoChet.filter(function(t){return gioChoi-t<AUTO_CHET.trong});autoChet.push(gioChoi);
 if(autoChet.length<AUTO_CHET.so)return;
 var ly="Gục "+AUTO_CHET.so+" lần trong "+AUTO_CHET.trong/60+" phút, Auto đã dừng. "+(khoSo()?"Nên hạ xuống mức "+KHO[currentMap][khoSo()-1].ten+".":"Nên nâng đồ hoặc về khu thấp hơn.")+(bossMapActive()&&!farmPrefs.boQua?" Có thể tắt Tự bóc bùa gọi boss trong thẻ Auto Farm.":"");
 setAutoCombat(false,ly);autoLyDo=ly;updateAutoFarmStatsUI();
}

// Số đòn viết theo mốc 20 = 1 lần regionalBossDefs[].damage.
function bossDmg(n){return Math.round(n/20*boss.damage)}
// BOSS_ST chỉ nhân một lần ở đây, không nhân thêm lúc tạo đạn.
// Mọi đòn của boss (cận chiến, chấn động, đạn, xung trận) đều qua đây: né được, đỡ được, đỡ hoàn hảo thì không mất máu.
function bossHit(raw,dir,canChien){
 if(player.inv>0||gmImmortal||player.dead)return false;
 var px=player.x+player.w/2,guarded=player.blocking&&player.face===-dir;
 if(guarded&&guardAge<=.18){
  player.inv=.5;playSfx("doHoanHao");hitFeedback(false);spawnParticles(px,player.y+24,"#8feaff",18,145);combatMessage("ĐỠ HOÀN HẢO!");
  if(canChien){boss.armorBreakTimer=Math.max(boss.armorBreakTimer||0,3);boss.attackTimer=Math.max(0,boss.attackTimer)+.7;floatDamage(boss.x+boss.w/2,boss.y-12,"PARRY","#9de8ff")}
  return true;
 }
 var dmg=incomingDamage(Math.max(1,Math.round(raw*BOSS_ST*(guarded?.25:1))));
 player.hp=Math.max(0,player.hp-absorbDamage(dmg));player.inv=guarded?.3:.8;floatDamage(px,player.y-10,dmg,guarded?"#9de8ff":"#ff7777");
 if(guarded){playSfx("block");spawnParticles(px,player.y+25,"#9de8ff",16,115);combatMessage("ĐỠ ĐÒN")}
 else{playSfx("hurt");hitFeedback(true);spawnParticles(px,player.y+25,"#e75b48",18,135);player.hitStun=.24;player.hitDir=dir;if(canChien){player.vx=dir*245;player.vy=-225}}
 if(player.hp<=0){player.hp=0;player.dead=true;showToast("Bị "+currentBossDef().ten+" đánh bại — chạm màn hình để về làng")}
 updateHpUI();return true;
}
// Giai đoạn 2: xung trận theo vệt đỏ đã báo; hướng chốt từ lúc tụ lực nên bước ra, nhảy, né hoặc đỡ đều được.
function bossXungTick(dt){
 boss.xung-=dt;boss.x+=boss.xungDir*BOSS_XUNG.v*dt;boss.face=boss.xungDir;
 if(!boss.xungTrung&&Math.abs(player.x+player.w/2-boss.x-boss.w/2)<62&&player.y+player.h>420-58&&bossHit(bossDmg(32),boss.xungDir,true))boss.xungTrung=true;
 if(!boss.xungKia)hkKia(function(){if(Math.abs(player.x+player.w/2-boss.x-boss.w/2)<62&&player.y+player.h>420-58&&bossHit(bossDmg(32),boss.xungDir,true))boss.xungKia=true});
 if(Math.random()<.6)spawnParticles(boss.x+boss.w/2,416,"#ff5a3c",3,90);
 if(boss.kind==="flame"&&boss.gd2&&(boss.xungLua=(boss.xungLua||0)-dt)<=0){boss.xungLua=.2;ndThemLua(boss.x+boss.w/2)}
}
function veVetXung(base){
 var p=1-boss.telegraph/(boss.telMax||1),x0=boss.x+boss.w/2,d=boss.xungDir,L=BOSS_XUNG.dai+62,i;
 ctx.save();ctx.globalAlpha=.3+.3*p;ctx.fillStyle="#e0231c";ctx.fillRect(d>0?x0:x0-L,base-16,L,24);
 ctx.globalAlpha=.85;ctx.fillStyle="#ff5a3c";ctx.fillRect(d>0?x0:x0-L*p,base-16,L*p,24);
 ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.strokeRect(d>0?x0:x0-L,base-16,L,24);
 ctx.lineWidth=3;for(i=1;i<8;i++){var ax=x0+d*L*i/8;ctx.beginPath();ctx.moveTo(ax-d*6,base-12);ctx.lineTo(ax+d*4,base-4);ctx.lineTo(ax-d*6,base+4);ctx.stroke()}
 ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillStyle="#ffe3a1";ctx.strokeStyle="#2a0d0d";var chu=boss.kind==="flame"?"LAO THẲNG · NÉ!":"XUNG TRẬN · NÉ!";ctx.strokeText(chu,x0+d*L*.55,base-24);ctx.fillText(chu,x0+d*L*.55,base-24);ctx.restore();
}
function hamBoss(){
 var vang=vangFarm(boss.reward),xp=expFarm(boss.xp),da=tron43(boss.stones*T43.da);
 spawnParticles(boss.x+boss.w/2,boss.y+boss.h/2,"#ffb45d",42,190);boss.dead=true;bossDefeated=true;bossProjectiles=[];playSfx("thang");
 character.bossWins=(character.bossWins||0)+1;var ha=khoHa(currentMap);ha[boss.kho]=(ha[boss.kho]||0)+1;bossCho[currentMap]=BOSS_HOI;ndXoa();vtBoss();viecDem("boss");dhDem("boss");mnKhen("boss");baiGan={m:currentMap,k:boss.kho};
 character.gold+=vang;enhancementStones+=da;if(autoCombat){autoFarmStats.gold+=vang;autoFarmStats.boss++}
 gainXp(xp);questOnBoss(boss);var bo=currentBossDef().bo,mn=manhNhan(bo,boss.kho)+(boss.doBua?manhNhan(bo,boss.kho):0);saveCharacter();spawnParticles(boss.x+boss.w/2,boss.y+30,BO[bo].mau,40,220);
 showBossNotice("CHIẾN THẮNG! +"+vang+" VÀNG · +"+xp+" EXP · +"+da+" ĐÁ · +"+mn+" "+MANH[bo].ten.toUpperCase());
 showToast(BO[bo].bieu+" +"+mn+" "+MANH[bo].ten+" · đang có "+manhCo(bo)+"/"+manhDoi(bo)+(manhCo(bo)>=manhDoi(bo)?" · Đổi đồ ở Thợ rèn Mã Thiết":" · Bia có bùa mới sau 3 phút"));updateBossHud();checkUnlocks();
}

// ----- 7C. BOSS NỘ DIỆM CHIẾN TƯỚNG (v5.74) -----
// attackKind: 3 lao thẳng (dùng chung Xung Trận) · 4 chém lửa · 5 mưa tên lửa. Mọi đòn trúng đều qua bossHit nên đã nhân BOSS_ST và độ khó.
// chem: tầm trước mặt, độ cao · mua.so: số vùng ở giai đoạn 1, 2 · mua.cho: giây báo trước, nhip: giây giữa hai vùng · lua: vệt lửa giai đoạn 2, đứng quá lua.cho giây thì cháy
var ND={chem:{dai:230,cao:145,dmg:27},mua:{so:[4,6],r:46,xa:330,cho:1.25,nhip:.14,dmg:22},lua:{r:34,song:4.5,max:5,cho:.7,dmg:4,keo:1.2}};
var ndMua=[],ndLua=[],ndDung=0,ndAnh=null;
function ndXoa(){ndMua=[];ndLua=[];ndDung=0}
function ndThemLua(x){x=Math.max(60,Math.min(map().width-60,x));if(ndLua.some(function(z){return Math.abs(z.x-x)<30&&(z.t=ND.lua.song)}))return;ndLua.push({x:x,t:ND.lua.song});if(ndLua.length>ND.lua.max)ndLua.shift()}
function ndChon(xa){var k=(boss.gd2?[3,5,4]:[4,3,5])[(boss.attackCount-1)%3];return k===4&&xa>ND.chem.dai-20?3:k}
// Vùng đầu nhắm chỗ người chơi đang đứng, các vùng sau rải quanh, cách nhau để luôn có chỗ trống đứng.
function ndGieoMua(){
 var M=ND.mua,n=M.so[boss.gd2?1:0],pc=player.x+player.w/2,ds=[pc],thu=0,x;
 while(ds.length<n&&thu++<60){x=pc+(Math.random()*2-1)*M.xa;if(x>50&&x<map().width-50&&ds.every(function(y){return Math.abs(x-y)>M.r*2+34}))ds.push(x)}
 ds.forEach(function(x,i){ndMua.push({x:x,t:M.cho+i*M.nhip,tong:M.cho+i*M.nhip,lua:i%3===0})});
}
function ndRaDon(){
 var bc=boss.x+boss.w/2,C=ND.chem,d=boss.face||1;playSfx("boss");shakePower=Math.max(shakePower,9);
 if(boss.attackKind!==4)return;
 var dx=(player.x+player.w/2-bc)*d;boss.chemT=.3;
 for(var i=0;i<4;i++)spawnParticles(bc+d*(50+i*50),408,i%2?"#ffb347":"#ff6a2e",9,150);
 if(dx>-46&&dx<C.dai&&player.y+player.h>420-C.cao)bossHit(bossDmg(C.dmg),d,true);
 hkKia(function(){var x=(player.x+player.w/2-bc)*d;if(x>-46&&x<C.dai&&player.y+player.h>420-C.cao)bossHit(bossDmg(C.dmg),d,true)});
 if(boss.gd2)ndThemLua(bc+d*165); // chừa chỗ áp sát boss
}
function ndTick(dt){
 if(!bossConSong()||boss.kind!=="flame"){if(ndMua.length||ndLua.length)ndXoa();return}
 if(dialogOpen)return;
 if(boss.chemT>0)boss.chemT-=dt;
 var pc=player.x+player.w/2;
 ndMua=ndMua.filter(function(z){
  z.t-=dt;if(z.t>0)return true;
  spawnParticles(z.x,412,"#ff8a35",14,170);shakePower=Math.max(shakePower,5);
  if(Math.abs(pc-z.x)<ND.mua.r+6)bossHit(bossDmg(ND.mua.dmg),-(player.face||1),false); // tên rơi từ trên xuống: đỡ hướng nào cũng được
  hkKia(function(){if(Math.abs(player.x+player.w/2-z.x)<ND.mua.r+6)bossHit(bossDmg(ND.mua.dmg),-(player.face||1),false)});
  if(boss.gd2&&z.lua)ndThemLua(z.x);return false;
 });
 ndLua=ndLua.filter(function(z){z.t-=dt;return z.t>0});
 var tren=!player.dead&&!gmImmortal&&player.ground&&player.y+player.h>415&&ndLua.some(function(z){return Math.abs(pc-z.x)<ND.lua.r+4});
 ndDung=tren?ndDung+dt:Math.max(0,ndDung-dt*2);
 if(ndDung<ND.lua.cho)return;
 if(!(player.burnTimer>0))combatMessage("ĐANG CHÁY! RỜI VỆT LỬA");
 player.burnTimer=ND.lua.keo;player.burnDps=incomingDamage(bossDmg(ND.lua.dmg)*BOSS_ST);
}
// Hình boss: dùng bộ ảnh võ tướng có sẵn trong game, đổi quầng tím và trắng thành lửa đúng một lần. Có ảnh riêng thì thay ở đây.
function ndHinh(){
 if(ndAnh)return ndAnh;if(!castSpriteReady("boss"))return null;
 var c=document.createElement("canvas"),g=c.getContext("2d"),w=c.width=540,h=c.height=444;g.drawImage(castSprites.boss,0,0,w,h);
 try{
  var d=g.getImageData(0,0,w,h),p=d.data;
  for(var i=0;i<p.length;i+=4){var R=p[i],G=p[i+1],B=p[i+2];if(p[i+3]&&B>G+18&&B>=R*.72){p[i]=Math.min(255,B*1.05+20);p[i+1]=Math.min(255,G*.75+R*.35);p[i+2]=G*.35}else if(R>222&&G>205&&B>205){p[i+1]=G*.8;p[i+2]=B*.42;p[i+3]*=.7}}
  g.putImageData(d,0,0);
 }catch(e){hlLog("đổi màu Nộ Diệm",e)}
 return ndAnh=c;
}
function ndVeThan(x,y,lat,mo){
 var c=ndHinh();if(!c)return;ctx.save();ctx.globalAlpha=mo;if(lat){ctx.translate(x+180,y);ctx.scale(-1,1);x=y=0}ctx.drawImage(c,x,y,180,148);ctx.restore();
}
function ndTuThe(){ // gốc tọa độ ở chân boss: ngả ra sau khi tụ lực, chồm tới khi ra đòn
 var f=boss.face||1,k=boss.telegraph>0?1-boss.telegraph/(boss.telMax||1):0;
 if(boss.xung>0)ctx.rotate(f*.2);else if(boss.chemT>0)ctx.rotate(f*.26*boss.chemT/.3);
 else if(k>0){ctx.rotate(-f*(boss.attackKind===5?.05:.15)*k);if(boss.attackKind===5)ctx.translate(0,-6*Math.sin(k*Math.PI))}
}
function veNoDiemTruoc(base){ // vẽ sau boss và quái: tên đang rơi, chữ cảnh báo
 if(!ndMua.length||!bossConSong())return;var k;ctx.save();ctx.textAlign="center";
 ndMua.forEach(function(z){
  if(z.t<.32)for(k=-1;k<2;k++){var ax=z.x+k*24,ay=base-z.t/.32*400-Math.abs(k)*18;ctx.globalAlpha=1;ctx.fillStyle="#ff8a35";ctx.fillRect(ax-3,ay-46,6,22);ctx.fillStyle="#5a3c22";ctx.fillRect(ax-1.5,ay-30,3,24);ctx.fillStyle="#ffe08a";ctx.beginPath();ctx.moveTo(ax-5,ay-8);ctx.lineTo(ax+5,ay-8);ctx.lineTo(ax,ay+2);ctx.fill()}
 });
 ctx.globalAlpha=1;ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffe3a1";ctx.strokeText("MƯA TÊN LỬA · RỜI VÙNG ĐỎ!",ndMua[0].x,base-58);ctx.fillText("MƯA TÊN LỬA · RỜI VÙNG ĐỎ!",ndMua[0].x,base-58)
 ctx.restore();
}
function veNoDiem(base){
 if(!bossConSong()||boss.kind!=="flame")return;
 var now=performance.now()/1000,M=ND.mua,C=ND.chem,d=boss.face||1,bc=boss.x+boss.w/2,i,k;
 ctx.save();ctx.textAlign="center";
 ndLua.forEach(function(z){
  var a=Math.min(1,z.t)*Math.min(1,(ND.lua.song-z.t)*4+.2);ctx.globalAlpha=.75*a;ctx.fillStyle="#c8321a";ctx.beginPath();ctx.ellipse(z.x,base+1,ND.lua.r,7,0,0,6.284);ctx.fill();
  for(k=0;k<6;k++){ // lưỡi lửa
   var fx=z.x+(k-2.5)*11,fh=(22+(k%3)*9)*(.75+.35*Math.sin(now*11+k*2.1+z.x)),lx=Math.sin(now*7+k)*5;ctx.globalAlpha=.85*a;
   ctx.fillStyle="#e8481c";ctx.beginPath();ctx.moveTo(fx-9,base+2);ctx.quadraticCurveTo(fx-7,base-fh*.5,fx+lx,base-fh);ctx.quadraticCurveTo(fx+8,base-fh*.45,fx+9,base+2);ctx.fill();
   ctx.fillStyle="#ffc24a";ctx.beginPath();ctx.moveTo(fx-5,base+2);ctx.quadraticCurveTo(fx-3,base-fh*.3,fx+lx*.6,base-fh*.6);ctx.quadraticCurveTo(fx+4,base-fh*.25,fx+5,base+2);ctx.fill();
  }
 });
 if(ndMua.length)ddTren(function(){ndMua.forEach(function(z){
  var p=1-z.t/z.tong;ctx.globalAlpha=.10+.12*p;ctx.fillStyle="#ff5a2e";ctx.fillRect(z.x-M.r,base-430,M.r*2,430); // cột sáng: đứng trên bệ cũng thấy vùng rơi
  ctx.globalAlpha=.35+.3*p;ctx.fillStyle="#e0231c";ctx.beginPath();ctx.ellipse(z.x,base,M.r,10,0,0,6.284);ctx.fill();
  ctx.globalAlpha=.95;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(z.x,base,M.r,10,0,0,6.284);ctx.stroke();ctx.beginPath();ctx.ellipse(z.x,base,M.r*p,10*p,0,0,6.284);ctx.stroke();
 })});
 if(boss.telegraph>0&&boss.attackKind===4){
  ddTren(function(){ctx.textAlign="center";
  var t=1-boss.telegraph/(boss.telMax||1),x0=d>0?bc-46:bc-C.dai,L=C.dai+46;
  ctx.globalAlpha=.16+.2*t;ctx.fillStyle="#e0231c";ctx.fillRect(x0,base-C.cao,L,C.cao+8);ctx.globalAlpha=.7;ctx.fillStyle="#ff5a3c";ctx.fillRect(d>0?x0:x0+L*(1-t),base-10,L*t,18);
  ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.strokeRect(x0,base-C.cao,L,C.cao+8);ctx.setLineDash([]);
  ctx.globalAlpha=1;ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffe3a1";ctx.strokeText("CHÉM LỬA · ĐỠ / NÉ",x0+L/2,base-C.cao-8);ctx.fillText("CHÉM LỬA · ĐỠ / NÉ",x0+L/2,base-C.cao-8);});
 }
 if(boss.chemT>0){
  var h=1-boss.chemT/.3;ctx.translate(bc+d*30,base-52);if(d<0)ctx.scale(-1,1);
  for(i=0;i<3;i++){ctx.globalAlpha=(1-h)*(.9-i*.25);ctx.strokeStyle=["#fff0b0","#ff9a35","#e0431c"][i];ctx.lineWidth=7+i*8;ctx.beginPath();ctx.ellipse(20,0,150-i*10,78-i*6,0,-1.3+h*.7,-.2+h*1.3);ctx.stroke()}
 }
 ctx.restore();
}

