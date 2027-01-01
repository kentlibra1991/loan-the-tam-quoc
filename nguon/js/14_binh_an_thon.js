// ----- 8. BÌNH AN THÔN -----
var VILLAGE_NAME="Bình An Thôn"; // Đổi tên làng: chỉ cần sửa dòng này.
var VILLAGE_MAP=maps.length,VILLAGE_SPAWN=150;
var VILLAGE_NPCS=[
 {id:"npc_luc_an",name:"Trinh sát Lục An",x:235,face:1,radius:58,sprite:"scout",dialog:{start:[{when:function(){return character.level<PB_CAP},node:"som"},{node:"a"}],nodes:{
  som:{text:"Giặc Khăn Vàng đóng trại ngoài kia, đông và hung lắm. Thiếu hiệp luyện tới Lv.20 rồi hãy quay lại gặp ta."},
  a:{text:"Trại Khăn Vàng có năm lớp canh, sâu trong cùng là Trương Giác. Vào rồi thì phải thắng, thua hay bỏ giữa chừng là về tay không.",options:[{label:"⚔ Mở bảng phó bản",run:function(){pbMoBang()}},{label:"Tinh Anh là gì?",to:"b"}]},
  b:{text:"Mỗi lượt, Tinh Anh mang ấn từ khác nhau. Nhìn màu viền và chấm cạnh thanh máu: xanh lá hồi máu cho đồng bọn, cam làm chúng đánh đau hơn. Hạ hai loại đó trước.",options:[{label:"Quay lại",to:"a"}]}}}},
 {id:"npc_luu_ba",name:"Trưởng thôn Lưu Bá",x:370,face:-1,radius:62,sprite:"elder",dialog:{
  start:[{when:function(){return !npcFlags.npc_luu_ba},node:"hello"},{node:"again"}],
  nodes:{
   hello:{text:"Thiếu hiệp đã tỉnh rồi! Đây là "+VILLAGE_NAME+", mảnh đất yên bình hiếm hoi giữa thời loạn. Cứ thong thả đi một vòng, làm quen với bà con.",options:[{label:"Ngoài kia ra sao?",to:"world"},{label:"Trong thôn có những ai?",to:"who"}]},
   again:{text:"Thiếu hiệp cần lão giúp gì chăng?",options:[{label:"Ngoài kia ra sao?",to:"world"},{label:"Trong thôn có những ai?",to:"who"}]},
   world:{text:"Ra cổng đông là Đào Nguyên, nay bị sơn tặc quấy phá. Xa hơn là Trác Quận, rồi tới Hắc Phong Động, nơi Hắc Giáp Tướng Quân trấn giữ. Nghe đồn sau động là Quan Độ, đại doanh của Viên Quân.",options:[{label:"Quay lại",to:"again"}]},
   who:{text:"Đi về phía đông sẽ gặp Võ sư Trần Phong, Y sư Hoa Nương, Thương nhân A Phúc, Quản kho Đỗ Lão, Thợ rèn Mã Thiết, Trinh sát Từ Ưng, Quân sư Tuân Du, và bà chủ thương hội Bình Minh đứng gần cổng.",options:[{label:"Quay lại",to:"again"}]}}}},
 {id:"obj_cao_thi",name:"Bảng cáo thị",x:545,face:1,radius:52,sprite:"board",dialog:{start:[{node:"a"}],nodes:{a:{text:"Bảng gỗ còn trống. Sau này nhiệm vụ và thông báo của thôn sẽ được dán tại đây."}}}},
 {id:"npc_tran_phong",name:"Võ sư Trần Phong",x:720,face:-1,radius:62,sprite:"martial",dialog:{start:[{node:"a"}],nodes:{
  a:{text:"Muốn sống sót ngoài kia thì đừng đứng yên một chỗ. Muốn nghe chỉ dẫn gì?",options:[{label:"Cách đỡ đòn",to:"guard"},{label:"Cách né đòn",to:"dodge"}]},
  guard:{text:"Quay mặt về phía địch và giữ ĐỠ (phím Shift). Giơ đỡ đúng khoảnh khắc đòn đánh tới sẽ là Đỡ Hoàn Hảo: không mất máu và khiến địch choáng.",options:[{label:"Quay lại",to:"a"}]},
  dodge:{text:"Thấy vệt đỏ dưới chân địch hoặc chữ TRỌNG KÍCH thì bấm NÉ (phím K) để lướt khỏi vùng nguy hiểm.",options:[{label:"Quay lại",to:"a"}]}}}},
 {id:"npc_hoa_nuong",name:"Y sư Hoa Nương",x:895,face:-1,radius:62,sprite:"healer",dialog:{start:[{node:"a"}],nodes:{a:{text:"Thuốc của ta còn đang sắc. Trước mắt, nhớ rằng độc và bỏng sẽ rút máu dần; Hồi Xuân Quyết có thể giải cả hai."}}}},
 {id:"npc_a_phuc",name:"Thương nhân A Phúc",x:1070,face:-1,radius:62,sprite:"merchant",dialog:{start:[{node:"a"}],nodes:{a:{text:"Hàng về rồi đây! Kim Sang Dược cầm máu, Tụ Khí Đan dưỡng khí, lại có Bùa Kinh Nghiệm cho người ham luyện võ.",options:[{label:"Xem tiệm thuốc",run:function(){moLang("tiem")}}]}}}},
 {id:"npc_do_lao",name:"Quản kho Đỗ Lão",x:1245,face:-1,radius:62,sprite:"keeper",dialog:{start:[{node:"a"}],nodes:{a:{text:"Kho đã lợp xong mái, thiếu hiệp cứ gửi đồ. Vào sổ lão rồi thì không ai bán nhầm được.",options:[{label:"Mở kho",run:function(){moLang("kho")}}]}}}},
 {id:"npc_ma_thiet",name:"Thợ rèn Mã Thiết",x:1420,face:-1,radius:62,sprite:"smith",dialog:{start:[{node:"a"}],nodes:{a:{text:"Lò đỏ rồi! Ta phân giải đồ cũ lấy đá, tẩy dòng phụ, chuyển cường hóa sang món mới. Có 50 mảnh của một boss thì ta đúc cho một món trong bộ của nó. Còn rèn thêm cấp thì cứ mở TÚI ĐỒ mà làm.",options:[{label:"Vào lò rèn",run:function(){moLang("ren")}}]}}}},
 {id:"npc_tuan_du",name:"Quân sư Tuân Du",x:1715,face:-1,radius:48,sprite:"strategist",dialog:{start:[{node:"a"}],nodes:{
  a:{text:"Một mình chống ngàn quân là dũng, có người kề vai mới là trí. Ta quen vài vị danh tướng, ta đã gửi thư giới thiệu cả rồi.",options:[{label:"Kết giao ở đâu?",to:"c"},{label:"Danh tướng giúp được gì?",to:"b"}]},
  c:{text:"Mở THIẾT LẬP rồi chọn thẻ ĐỒNG HÀNH, ở đâu cũng được. Danh tướng kề vai đánh giặc, mỹ nữ lo thuốc thang hậu cần, mỗi bên mang theo được một người.",options:[{label:"Quay lại",to:"a"}]},
  b:{text:"Mỗi lần chỉ một người theo được thiếu hiệp. Họ tự đánh kẻ địch ở gần và có tuyệt kỹ riêng. Dùng Đá Cường Hóa và vàng để họ mạnh thêm.",options:[{label:"Quay lại",to:"a"}]}}}},
 {id:"npc_tu_ung",name:"Trinh sát Từ Ưng",x:1610,face:-1,radius:62,sprite:"scout",dialog:{start:[{node:"a"}],nodes:{
  a:{text:"Bên kia cổng là Đào Nguyên. Có sói, sơn tặc và cả nỏ thủ bắn từ xa.",options:[{label:"Đối phó nỏ thủ thế nào?",to:"b"}]},
  b:{text:"Vệt chỉ vàng là lúc chúng ngắm bắn. Đỡ hoặc nhảy qua mũi tên rồi áp sát, vì chúng luôn muốn giữ khoảng cách.",options:[{label:"Quay lại",to:"a"}]}}}},
 {id:"npc_binh_minh",name:"Bình Minh",x:1850,face:-1,radius:62,sprite:"merchant",dialog:{start:[{node:"a"}],nodes:{a:{text:"Dạ, em chào đại hiệp ạ."}}}} // openNpc mở bảng riêng (bmMo), hội thoại này chỉ để đủ khuôn
];
maps.push({id:"BINH_AN_VILLAGE",name:VILLAGE_NAME.toUpperCase(),width:2160,ground:0,safe:true,sky:["#253d58","#7893a0","#d2b78d"],
 platforms:[{x:0,y:0,w:2160}],ladders:[],npcs:VILLAGE_NPCS,portal:{x:2030,label:"Đường đến Đào Nguyên"}});
var npcFlags={}; // Cờ hội thoại đã gặp; được lưu cùng nhân vật, chưa gắn nhiệm vụ nào.
function mapEnabled(id){return MAP_MO.indexOf(id)>=0||id===VILLAGE_MAP}
function resolveStartMap(){
 var has=false,raw=null;
 try{has=["v04","v03","v02","v01"].some(function(v){return localStorage.getItem("tamquoc_character_"+v)!==null});raw=localStorage.getItem("tamquoc_current_map")}catch(e){hlLog("đọc vị trí lưu",e)}
 if(!has)return VILLAGE_MAP;                       // nhân vật mới
 if(raw!==null&&Number(raw)===PB_MAP)return VILLAGE_MAP; // tải lại trang giữa phó bản tính là rời
 var id=raw===null||raw===""?0:Number(raw);        // save cũ: giữ bản đồ đã lưu nếu còn hợp lệ
 return Number.isInteger(id)&&maps[id]&&mapEnabled(id)&&mapUnlocked(id)?id:mapUnlocked(0)?0:VILLAGE_MAP;
}
function nearestNpc(maxDist){
 if(bmHt)return null;
 var px=player.x+player.w/2,best=null,bd=1e9;
 (map().npcs||[]).forEach(function(n){var d=Math.abs(px-n.x);if(d<=(maxDist||n.radius)&&d<bd){bd=d;best=n}});
 return best;
}
function openNpc(n,nodeId){
 if(n.id===BM_ID){npcFlags[n.id]=1;bmMo();return}
 if(!nodeId){vtGapNpc(n.id);questOnTalk(n.id)}
 var dg=n.dialog,id=nodeId;
 if(!id){var s=dg.start.filter(function(o){return !o.when||o.when()})[0];id=s&&s.node}
 var node=dg.nodes[id];if(!node){hlLog("hội thoại "+n.id,Error("Thiếu nút "+id));return}
 openDialog(n.name,node.text,"Tạm biệt");
 var box=el("dialogOptions");
 (node.options||[]).filter(function(o){return !o.when||o.when()}).forEach(function(o){
  var b=mk("button","",o.label);b.type="button";b.onclick=function(){if(o.run)o.run();else openNpc(n,o.to)};box.appendChild(b)});
 if(!nodeId)questDialogOptions(n,box);
 if(!npcFlags[n.id]){npcFlags[n.id]=1;saveCharacter()}
}
// Chạm/nhấp thẳng vào NPC trên canvas.
function tapVillage(e){
 if(!map().npcs||dialogOpen||player.dead||bmHt)return;
 var wx=e.clientX+camera,wy=e.clientY-H*.73,hit=null;
 map().npcs.forEach(function(n){if(Math.abs(wx-n.x)<34&&wy>-100&&wy<14)hit=n});
 if(!hit)return;
 if(Math.abs(player.x+player.w/2-hit.x)<=150)openNpc(hit);else showToast("Hãy đến gần "+hit.name+" hơn");
}

// Nhân vật tạm (placeholder) vẽ điểm ảnh 14×24, phóng 3 lần; thay bằng sprite thật khi có tài sản.
var NPC_ROWS=[
"....OOOOOO....","...OHHHHHHO...","..OHHHHHHHHO..","..OHHHSSSHHO..","..OHSSSSSSHO..","..OHSESSESHO..","...OSSSSSSO...","...OSSMMSSO...","....OSSSSO....",
"...OTTRRTTO...","..OORRTTRROO..",".ORRRRTTRRRRO.",".ORRRRTTRRRRO.",".ORDRRTTRRDRO.",".ORDRRRRRRDRO.",".OSOTTTTTTOSO.","..OOTTTTTTOO..","...ORRRRRRO...","...ORRDDRRO...","...ORRDDRRO...","...ORRDDRRO...","...ORDOODRO...","...OBBOOBBO...","..OBBBOOBBBO.."];
var NPC_LOOK={
 martial:{H:"#2a2228",R:"#8d2f2b",D:"#5f1e20",T:"#e4b95f",B:"#2d2328"},
 healer:{H:"#3a2530",R:"#4f9a86",D:"#33695e",T:"#f0dfe2",B:"#5a3f4a",long:1},
 merchant:{H:"#4a3222",R:"#b9803a",D:"#7e5323",T:"#7a2f35",B:"#3a2a22",hat:"#3f3a55"},
 keeper:{H:"#c9c4bb",R:"#4a5d7c",D:"#31405a",T:"#b9a77d",B:"#2c2a30",beard:1},
 smith:{H:"#33241d",R:"#6b5646",D:"#463729",T:"#3b2a22",B:"#241c1a",band:"#a8382d",bare:1},
 strategist:{H:"#2b2a33",R:"#e4e0d2",D:"#a9a48f",T:"#3f6a8f",B:"#33313a",beard:1,hat:"#3d4f6b"},
 scout:{H:"#29262f",R:"#46663c",D:"#2f4629",T:"#8a6a3e",B:"#3b2c22",hat:"#5b4a2c"}
},npcCache={};
function npcSprite(kind){
 if(npcCache[kind])return npcCache[kind];
 var L=NPC_LOOK[kind],c=document.createElement("canvas"),g=c.getContext("2d");c.width=14;c.height=24;
 var col={O:"#1d1518",H:L.H,S:"#e3b48d",E:"#1d1518",M:"#a35a4a",R:L.R,D:L.D,T:L.T,B:L.B};
 NPC_ROWS.forEach(function(r,y){for(var x=0;x<14;x++){var ch=r[x];if(ch!=="."){if(L.bare&&ch==="R"&&y>9&&y<15&&(x<4||x>9))ch="S";g.fillStyle=col[ch];g.fillRect(x,y,1,1)}}});
 function px(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
 if(L.beard){px(L.H,4,7,6,1);px(L.H,5,8,4,3)}
 if(L.band)px(L.band,2,3,10,1);
 if(L.hat){px("#1d1518",1,2,12,2);px(L.hat,2,2,10,1);px(L.hat,4,0,6,2)}
 if(L.long){px(L.H,1,4,2,8);px(L.H,11,4,2,8);px("#e98aa0",9,1,2,2)}
 return npcCache[kind]=c;
}
// ----- ẢNH NPC, do ghep_npc.py điền -----
/*NPC_ANH_BAT_DAU*/var NPC_ANH={"npc_a_phuc":{"m":[[0,0,79,152,39],[81,0,80,153,39],[163,0,80,154,40],[245,0,79,152,39]],"k":0.5,"cao":77,"src":"@@anh/NPC_ANH/npc_a_phuc_src.webp@@"},"npc_dn_trinh_sat":{"m":[[0,0,64,152,34],[66,0,63,153,34],[131,0,63,151,34],[196,0,64,152,34]],"k":0.5,"cao":76,"src":"@@anh/NPC_ANH/npc_dn_trinh_sat_src.webp@@"},"npc_do_lao":{"m":[[0,0,61,149,24],[63,0,63,151,23],[128,0,63,149,23],[193,0,61,149,23]],"k":0.5,"cao":76,"src":"@@anh/NPC_ANH/npc_do_lao_src.webp@@"},"npc_hoa_nuong":{"m":[[0,0,57,148,23],[59,0,57,148,23],[118,0,56,148,22],[176,0,56,148,23]],"k":0.5,"cao":74,"src":"@@anh/NPC_ANH/npc_hoa_nuong_src.webp@@"},"npc_hp_trinh_sat":{"m":[[0,0,68,154,38],[70,0,68,155,38],[140,0,68,154,38],[210,0,68,154,38]],"k":0.5,"cao":78,"src":"@@anh/NPC_ANH/npc_hp_trinh_sat_src.webp@@"},"npc_ma_thiet":{"m":[[0,0,73,161,37],[75,0,74,162,38],[151,0,75,163,38],[228,0,73,161,37]],"k":0.5,"cao":82,"src":"@@anh/NPC_ANH/npc_ma_thiet_src.webp@@"},"npc_qd_trinh_sat":{"m":[[0,0,73,170,40],[75,0,74,165,41],[151,0,74,170,40],[227,0,73,170,40]],"k":0.5,"cao":85,"src":"@@anh/NPC_ANH/npc_qd_trinh_sat_src.webp@@"},"npc_tq_linh_gac":{"m":[[0,0,73,178,25],[75,0,73,178,25],[150,0,73,178,25],[225,0,73,178,25]],"k":0.5,"cao":89,"src":"@@anh/NPC_ANH/npc_tq_linh_gac_src.webp@@"},"npc_tran_liet":{"m":[[0,0,91,174,36],[93,0,91,174,36],[186,0,91,175,36],[279,0,91,174,36]],"k":0.5,"cao":88,"src":"@@anh/NPC_ANH/npc_tran_liet_src.webp@@"},"npc_tran_phong":{"m":[[0,0,59,170,22],[61,0,59,170,22],[122,0,59,170,22],[183,0,59,170,22]],"k":0.5,"cao":85,"src":"@@anh/NPC_ANH/npc_tran_phong_src.webp@@"},"npc_tu_ung":{"m":[[0,0,79,157,40],[81,0,79,157,40],[162,0,79,157,40],[243,0,79,157,40]],"k":0.5,"cao":78,"src":"@@anh/NPC_ANH/npc_tu_ung_src.webp@@"},"npc_tuan_du":{"m":[[0,0,65,160,29],[67,0,68,160,29],[137,0,68,160,28],[207,0,66,160,29]],"k":0.5,"cao":80,"src":"@@anh/NPC_ANH/npc_tuan_du_src.webp@@"},"obj_bia_tran_yeu":{"m":[[0,0,93,176,46]],"k":0.5,"cao":88,"src":"@@anh/NPC_ANH/obj_bia_tran_yeu_src.webp@@"},"obj_cao_thi":{"m":[[0,0,168,152,84]],"k":0.5,"cao":76,"src":"@@anh/NPC_ANH/obj_cao_thi_src.webp@@"},"npc_luc_an":{"m":[[0,0,67,154,40],[69,0,70,154,42],[141,0,65,154,38],[208,0,66,154,38]],"k":0.5,"cao":77,"src":"@@anh/NPC_ANH/npc_luc_an_src.webp@@"}};/*NPC_ANH_HET*/
Object.assign(NPC_ANH,{"npc_xb_hoang_cai":{"m":[[0,0,75,164,35],[77,0,76,165,35],[155,0,75,164,35],[77,0,76,165,35]],"k":0.5,"cao":82,"src":"@@anh/npc_xb_hoang_cai/src.webp@@"},"npc_a_tu":{"m":[[0,0,53,154,26],[55,0,53,156,26],[110,0,53,154,26],[55,0,53,156,26]],"k":0.5,"cao":77,"src":"@@anh/npc_a_tu/src.webp@@"},"npc_dn_truong_thon":{"m":[[0,0,68,140,32],[70,0,69,142,32],[141,0,68,140,32],[70,0,69,142,32]],"k":0.5,"cao":70,"src":"@@anh/npc_dn_truong_thon/src.webp@@"}});
// Ảnh hộ tống và đồ vật trong làng: khung [x,y,w,h,neo], vẽ gấp đôi cỡ hiện
var HT_ANH={"m":{"bo":[[0,0,166,112,79],[168,0,166,110,79],[336,0,175,114,87],[513,0,168,117,80],[683,0,171,108,82],[856,0,173,111,85],[1031,0,174,113,87],[1207,0,175,112,88],[0,119,174,112,87],[176,119,174,110,87],[352,119,175,123,90]],"xe":[[529,119,240,141,79]],"thuoc":[[771,119,227,130,66]],"hong":[[1000,119,237,140,81]],"banh":[[1239,119,89,98,44]],"rao":[[0,262,200,182,100],[202,262,211,182,106],[415,262,200,182,100]],"duoc":[[617,262,48,215,23],[667,262,48,215,23],[717,262,48,213,24]],"no":[[767,262,62,140,36],[831,262,61,143,34],[894,262,63,139,37],[959,262,58,142,31]],"no_dau":[[1019,262,86,140,29],[1107,262,64,135,14]],"no_chay":[[1173,262,87,134,48],[1262,262,81,134,42],[1345,262,87,132,47],[0,479,96,129,59],[98,479,96,129,58],[196,479,92,130,56]],"no_guc":[[290,479,100,123,46],[392,479,75,106,31],[469,479,108,96,53],[579,479,106,73,58],[687,479,109,51,56],[798,479,112,38,75]]},"src":"@@anh/HT_ANH/src.webp@@"},LANG_ANH={"m":{"cong":[[0,0,326,299,163]],"coc":[[328,0,156,128,78]],"gian":[[486,0,168,115,84]],"quay":[[656,0,200,173,100]],"thung":[[0,301,184,113,92]],"lo":[[186,301,176,178,88]]},"src":"@@anh/LANG_ANH/src.webp@@"};
[HT_ANH,LANG_ANH].forEach(function(o){o.img=newImg(o.src)});
function htVe(o,k,i,x,y){if(!o.img.naturalWidth)return;ctx.save();ctx.translate(x,y);blit(o.img,o.m[k][i],.5);ctx.restore()}
Object.keys(NPC_ANH).forEach(function(k){NPC_ANH[k].img=newImg(NPC_ANH[k].src)});
function npcAnh(n){var o=NPC_ANH[n.id];return o&&o.img.complete&&o.img.naturalWidth?o:null}
function npcCao(n,cu){var o=npcAnh(n);return o?Math.max(84,o.cao+8):cu} // độ cao đặt tên NPC
function veNpcAnh(n,x,base){ // đứng 4 khung, quay về phía người chơi khi ở gần; vật thể chỉ có 1 khung và không quay
 var o=npcAnh(n);if(!o)return false;
 var dem=o.m.length,i=dem>1?Math.floor((performance.now()+n.x*7)/300)%dem:0,cx=player.x+player.w/2,face=dem<2?1:Math.abs(cx-x)<220?(cx<x?-1:1):n.face;
 if(dem>1&&bmNgoaiNhin()&&map().safe&&Math.abs(1850-x)<450)face=1; // ngoái nhìn Bình Minh
 ctx.save();ctx.translate(x,base+1);if(face<0)ctx.scale(-1,1);blit(o.img,o.m[i],o.k);ctx.restore();return true;
}
