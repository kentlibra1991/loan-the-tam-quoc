// =====================================================================
// PHÓ BẢN (v5.83): khung phó bản, Giặc Khăn Vàng, Tinh Anh mang ấn từ, bộ Thái Bình, Auto phó bản
// =====================================================================
// Thêm phó bản: thêm một mục vào PB_DS (có tang thì mới vào được) và quái vào PB_QUAI. Lượt đang chạy nằm trong biến pb, không bao giờ ghi vào save.
var PB_MAP=8,PB_CAP=20,PB_CHO=600,PB_GIO=1200,PB_AN_DAU=5,pbBu=0,PB_HOI_TANG=.2;
var PB_DS={
 khan_vang:{ten:"Giặc Khăn Vàng",cap:20,bieu:"🟡",hinh:"Trại Khăn Vàng ban đêm, năm tầng, khoảng 8 phút",tang:["Cổng trại","Kho lương","Nhân Công tướng quân","Mê trận","Đàn tế"],bo:"thaibinh",tenBo:"Thái Bình",trum:"giac",tranIlvl:40},
 dong_trac:{ten:"Diệt Đổng Trác",cap:40,bieu:"🏯",hinh:"Lạc Dương trong biển lửa, bốn chặng, hai boss nối tiếp",tang:["Phá cổng thành","Đường phố Lạc Dương","Chiến thần","Bạo chúa"],bo:"tayluong",tenBo:"Tây Lương",trum:"dong_trac",tranIlvl:52,hoi:{3:.4},hoPhu:"at",tenHoPhu:"Mảnh Hổ Phù (Ất)"},doc_ky_lan:{ten:"Vạn Độc Cốc",cap:50,bieu:"🦄",hinh:"Thung lũng sương độc, bốn chặng, giải độc cho Kỳ Lân. Dính sương lâu sẽ phát độc, đứng cạnh Linh Tuyền để giải",tang:["Phá ba lư độc","Đầm lầy độc","Độc Sư","Độc Kỳ Lân"],bo:"kylan",tenBo:"Kỳ Lân Thánh Giáp",trum:"ky_lan",tranIlvl:62,hoi:{3:.4}},tan_lang:{ten:"Tần Lăng",cap:60,bieu:"🏺",hinh:"Lăng mộ Tần Thủy Hoàng, bốn chặng, hai boss. Đập Trấn Hồn Đăng để tượng binh không đứng dậy, nhảy qua sóng thủy ngân",tang:["Cửa lăng","Sông thủy ngân","Hầm binh mã","Địa cung"],bo:"tanhoang",tenBo:"Tần Hoàng Đế Giáp",trum:"thuy_hoang",tranIlvl:72,hoi:{3:.4},hoPhu:"giap",tenHoPhu:"Mảnh Hổ Phù (Giáp)"}
};
// mau: sát thương mỗi giây của nhân vật chuẩn, là đơn vị đo HP quái · don: đòn thô của một quái thường, nhân vật chuẩn mất 5–6% HP · exp, vang: tổng CẢ LƯỢT kể cả từ quái
var PB_KHO=[
 {ten:"Thường",cap:20,can:0,mau:2080,don:114,hoiSinh:2,an:1,elite:1,danh:2,boss:1.2,exp:16300,vang:2240,ilvl:20},
 {ten:"Khó",cap:25,can:3,mau:2800,don:190,hoiSinh:1,an:2,elite:2,danh:2,boss:1.38,exp:20700,vang:3070,ilvl:25},
 {ten:"Ác Mộng",cap:30,can:5,mau:3570,don:280,hoiSinh:0,an:3,elite:2,danh:2,boss:1.75,exp:24300,vang:3650,ilvl:30}
];
PB_DS.khan_vang.kho=PB_KHO;
// Diệt Đổng Trác. bossDon: hệ số đòn của Lữ Bố và Đổng Trác · exp, vang: EXP khoảng 6 phút ở Quan Độ cùng độ khó; vàng cả lượt
PB_DS.dong_trac.kho=[
 {ten:"Thường",cap:40,can:0,mau:5600,don:420,bossDon:1.6,hoiSinh:2,an:1,elite:1,danh:2,exp:20400,vang:3110,ilvl:42},
 {ten:"Khó",cap:45,can:3,mau:6900,don:480,bossDon:1.6,hoiSinh:1,an:2,elite:1,danh:2,exp:23700,vang:3570,ilvl:46},
 {ten:"Ác Mộng",cap:50,can:5,mau:8500,don:1450,bossDon:2.2,hoiSinh:0,an:3,elite:1,danh:3,exp:26900,vang:4050,ilvl:50}
];
// Vạn Độc Cốc. bossDon: hệ số đòn của Độc Sư và Kỳ Lân. Đòn lớn ở Ác Mộng giữ dưới 90% HP nhân vật chuẩn
PB_DS.doc_ky_lan.kho=[
 {ten:"Thường",cap:50,can:0,mau:7400,don:700,bossDon:2.1,hoiSinh:2,an:1,elite:1,danh:2,exp:29500,vang:4400,ilvl:52},
 {ten:"Khó",cap:55,can:3,mau:8900,don:850,bossDon:2.15,hoiSinh:1,an:2,elite:1,danh:2,exp:32800,vang:4850,ilvl:56},
 {ten:"Ác Mộng",cap:60,can:5,mau:10600,don:1050,bossDon:2.2,hoiSinh:0,an:3,elite:1,danh:3,exp:36200,vang:5300,ilvl:60}
];
// Tần Lăng. bossDon: hệ số đòn của Thống Soái và Thủy Hoàng. Đòn lớn (TN_LON) lấy khoảng 50 / 63 / 75% HP nhân vật mặc Kỳ Lân +9 đã học Thiết Cốt
PB_DS.tan_lang.kho=[
 {ten:"Thường",cap:60,can:0,mau:9600,don:780,bossDon:2.5,hoiSinh:2,an:1,elite:1,danh:2,exp:39500,vang:5600,ilvl:62},
 {ten:"Khó",cap:65,can:3,mau:11000,don:700,bossDon:2,hoiSinh:1,an:2,elite:1,danh:2,exp:43000,vang:6100,ilvl:66},
 {ten:"Ác Mộng",cap:70,can:5,mau:12600,don:1080,bossDon:2.85,hoiSinh:0,an:3,elite:1,danh:3,exp:46500,vang:6600,ilvl:70}
];
function pbKho(){return PB_DS[pb.ma].kho[pb.kho]} // số liệu độ khó của lượt đang chạy
function pbSoTang(ma){return PB_DS[ma].tang.length}
// hp tính bằng số giây đánh của nhân vật chuẩn · he: hệ số đòn thường · tam: tầm đánh · bao/danh/nghi/cho: giây tụ lực, ra đòn, khựng, chờ · phan: phần EXP, vàng của quái
var PB_QUAI={
 giao:{ten:"Giáo Binh",w:36,h:48,cao:78,hp:2.6,he:1,toc:78,tam:74,bao:.65,danh:.18,nghi:.7,cho:2.8,phan:1},
 thuat:{ten:"Thuật Sĩ",w:34,h:48,cao:84,hp:2.2,he:1.05,toc:56,xa:1,bao:.9,danh:.15,nghi:.6,cho:2.8,phan:1},
 luc:{ten:"Lực Sĩ",w:58,h:74,cao:112,hp:2.4,he:1.1,toc:58,tam:86,bao:.7,danh:.2,nghi:.7,cho:1.4,phan:1.3},
 kho:{ten:"Kho lương",w:76,h:60,cao:84,hp:3,vat:1,phan:0},
 dan:{ten:"Đàn tế",w:60,h:64,cao:108,hp:3,vat:1,phan:0},
 luong:{ten:"Trương Lương",hieu:"Nhân Công tướng quân",w:50,h:70,cao:102,hp:26,he:1.9,toc:96,tam:92,bao:.55,danh:.16,nghi:1.3,cho:2.7,boss:1,phan:4},
 bao:{ten:"Trương Bảo",hieu:"Địa Công tướng quân",w:46,h:70,cao:104,hp:15,he:2,toc:72,tam:88,bao:.65,danh:.18,nghi:.8,cho:2.4,boss:1,phan:4},
 giac:{ten:"Trương Giác",hieu:"Thiên Công tướng quân",w:56,h:80,cao:122,hp:27,he:2.2,toc:62,tam:96,bao:.7,danh:.2,nghi:.9,cho:2.6,boss:1,phan:0},
 cong:{ten:"Cổng sắt",w:84,h:74,cao:228,hp:24,vat:1,phan:0},
 thap:{ten:"Tháp nỏ",w:46,h:64,cao:152,hp:6.5,vat:1,phan:0},
 tay_luong:{ten:"Tây Lương Binh",w:36,h:48,cao:80,hp:4,he:.5,toc:92,tam:66,bao:.42,danh:.15,nghi:.45,cho:1.9,phan:1.5},
 thiet_ky:{ten:"Thiết Kỵ",w:56,h:58,cao:104,hp:5,he:.8,toc:96,tam:60,bao:.6,danh:.18,nghi:1.5,cho:2.6,phan:2},
 hoa_hung:{ten:"Hoa Hùng",w:52,h:72,cao:110,to1:1,hp:5,he:.8,toc:74,tam:96,bao:.6,danh:.18,nghi:.7,cho:1.7,phan:3},
 lu_bo:{ten:"Lữ Bố",hieu:"Phi tướng Tịnh Châu",w:70,h:78,cao:146,hp:35,he:1.2,toc:104,tam:132,bao:.6,danh:.18,nghi:.6,cho:.9,boss:1,phan:0},
 dong_trac:{ten:"Đổng Trác",hieu:"Tướng Quốc nhà Hán",w:84,h:88,cao:144,hp:50,he:1.65,toc:42,tam:116,bao:.8,danh:.2,nghi:.6,cho:.9,boss:1,phan:0},
 lu_doc:{ten:"Lư độc",w:60,h:64,cao:112,hp:7,vat:1,phan:0},
 doc_nhan:{ten:"Độc Nhân",w:36,h:48,cao:80,hp:3.2,he:.5,toc:90,tam:66,bao:.45,danh:.15,nghi:.5,cho:2,phan:1.5},
 nam_yeu:{ten:"Nấm Yêu",w:38,h:46,cao:76,hp:2.6,he:.7,toc:50,xa:1,bao:.9,danh:.15,nghi:.6,cho:3,phan:1.5},
 doc_su:{ten:"Độc Sư",hieu:"Kẻ đầu độc sơn cốc",w:50,h:76,cao:120,hp:24,he:1.15,toc:64,tam:100,bao:.65,danh:.18,nghi:.8,cho:1.6,boss:1,phan:0},
 ky_lan:{ten:"Độc Kỳ Lân",hieu:"Thụy thú hóa độc",w:96,h:86,cao:150,hp:46,he:1.3,toc:84,tam:126,bao:.6,danh:.18,nghi:.6,cho:1.1,boss:1,phan:0},
 den:{ten:"Trấn Hồn Đăng",w:60,h:64,cao:118,hp:3,vat:1,phan:0},
 tuong_giao:{ten:"Tượng Giáo Binh",w:36,h:48,cao:82,hp:3.4,he:.5,toc:86,tam:78,bao:.5,danh:.16,nghi:.5,cho:2,phan:1.5},
 tuong_no:{ten:"Tượng Nỏ Binh",w:36,h:48,cao:78,hp:2.6,he:.7,toc:52,xa:1,bao:.9,danh:.15,nghi:.6,cho:2.9,phan:1.5},
 tran_mo:{ten:"Trấn Mộ Thú",w:62,h:56,cao:96,hp:5.5,he:.8,toc:92,tam:60,bao:.6,danh:.18,nghi:1.4,cho:2.6,phan:2},
 thong_soai:{ten:"Tượng Binh Thống Soái",hieu:"Tần Lăng Đại Tướng",w:66,h:78,cao:134,hp:30,he:1.2,toc:74,tam:118,bao:.62,danh:.18,nghi:.65,cho:1.3,boss:1,phan:0},
 thuy_hoang:{ten:"Tần Thủy Hoàng",hieu:"Thiên Cổ Nhất Đế",w:60,h:86,cao:146,hp:52,he:1.35,toc:66,tam:126,bao:.6,danh:.18,nghi:.6,cho:1.1,boss:1,phan:0}
};
var PB_LON=6.9; // hệ số đòn lớn có báo trước, nhân vật chuẩn mất 35–45% HP
var AN_TU={
 cuong_no:{ten:"Cuồng Nộ",mau:"#ff5a46",goi:"dưới 40% HP sẽ đánh nhanh hơn, hãy dồn sát thương kết liễu"},
 thiet_giap:{ten:"Thiết Giáp",mau:"#b9c3cc",goi:"có lớp khiên xám, phá khiên thì nó choáng 2 giây"},
 loi_phu:{ten:"Lôi Phù",mau:"#ffd84a",goi:"gọi sét vào chỗ bạn đứng, hãy bước ra khỏi vòng"},
 than_toc:{ten:"Thần Tốc",mau:"#5aa8ff",goi:"lướt thẳng tới bạn, hãy ĐỠ hoặc NÉ"},
 huyet_te:{ten:"Huyết Tế",mau:"#5fdc7c",goi:"hồi máu cho quái khác, hãy hạ nó trước",dong:1},
 thong_linh:{ten:"Thống Lĩnh",mau:"#ff9f3d",goi:"quái quanh nó đánh đau hơn 20%, hãy hạ nó trước",dong:1}
};
var AN_CAM=[["huyet_te","thiet_giap"]];
var PB_NEN={id:"PB_KHAN_VANG",name:"TRẠI KHĂN VÀNG",width:1040,ground:0,sky:["#0f1426","#262a44","#4a3b46"],platforms:[{x:0,y:0,w:4200},{x:250,y:-62,w:170},{x:640,y:-62,w:170}],ladders:[]},PB_CUA=965,DT_NEN={id:"PB_LAC_DUONG",name:"THÀNH LẠC DƯƠNG",width:1040,ground:0,sky:["#160c18","#4a1c20","#a8401e"],platforms:[{x:0,y:0,w:4200}],ladders:[]},VD_MAP={id:"PB_VAN_DOC",name:"VẠN ĐỘC CỐC",width:1040,ground:0,sky:["#0a1220","#1b2440","#3a2a52"],platforms:[{x:0,y:0,w:4200}],ladders:[]},TN_MAP={id:"PB_TAN_LANG",name:"TẦN LĂNG",width:1040,ground:0,sky:["#0c0f1a","#1d2233","#3a2a20"],platforms:[{x:0,y:0,w:4200}],ladders:[]};
var phoBan=pbMoi(),pb=null,pbGoc=null,pbKq=null,pbAutoThua=0,pbDo=false,pbTimer=0,pbDaMo4=null,pbDaMo5=null,pbDaMo6=null,pbDaMo=null,pbXem={khan_vang:0,dong_trac:0,doc_ky_lan:0,tan_lang:0};

// ----- Lưu -----
// hoPhu: hai nửa Hổ Phù đã có, at từ Diệt Đổng Trác, giap từ Tần Lăng · hoPhuDem: số lần thắng đủ mức mà chưa ra
function pbMoi(){
 function ba(){return {khan_vang:[0,0,0],dong_trac:[0,0,0],doc_ky_lan:[0,0,0],tan_lang:[0,0,0]}}function mot(){return {khan_vang:0,dong_trac:0,doc_ky_lan:0,tan_lang:0}}
 return {thang:ba(),an:mot(),manhBo:{haclong:0,thietve:0,thaibinh:0,tayluong:0,kylan:0,tanhoang:0,chutuoc:0,vodanh:0},anDau:ba(),cho:mot(),hoPhu:{at:0,giap:0},hoPhuDem:{at:0,giap:0},hangCho:[],gapAnTu:{},nvDau:0,auto:{ma:null,kho:0,bat:0}}
}
function docPhoBan(d){
 var s=d&&d.phoBan&&typeof d.phoBan==="object"?d.phoBan:{},m=pbMoi();
 function o(v){return v&&typeof v==="object"?v:{}}
 function so(v,max){return typeof v==="number"&&Number.isFinite(v)&&v>0?Math.min(max||1e9,Math.floor(v)):0}
 Object.keys(m.thang).forEach(function(k){
  [0,1,2].forEach(function(i){m.thang[k][i]=so(o(o(s.thang)[k])[i]);});
  m.an[k]=so(o(s.an)[k]);m.cho[k]=so(o(s.cho)[k],1e15);
 });
 // Mảnh (v6.04): save cũ có mảnh theo bậc, 15 mảnh đổi một món. Quy sang mảnh mới theo cùng giá trị, làm tròn lên
 Object.keys(m.manhBo).forEach(function(b){
  if(s.manhBo){m.manhBo[b]=so(o(s.manhBo)[b]);return}
  var c=o(o(s.manh)[MANH[b].ma]);m.manhBo[b]=Math.ceil((so(c[0])+so(c[1])+so(c[2]))*MANH_DOI/15)});
 if(Array.isArray(s.hangCho))m.hangCho=s.hangCho.filter(function(it){return it&&typeof it==="object"&&typeof it.name==="string"&&slotNames[it.slot]&&rarityNames[it.rarity]});
 Object.keys(AN_TU).forEach(function(k){if(o(s.gapAnTu)[k])m.gapAnTu[k]=1});
 // Thưởng 5 ấn lần thắng đầu (v5.89): save cũ đã thắng mức nào mà chưa có cờ thì nhận bù một lần
 pbBu=0;Object.keys(m.anDau).forEach(function(k){[0,1,2].forEach(function(i){m.anDau[k][i]=o(o(s.anDau)[k])[i]?1:0;if(m.thang[k][i]>0&&!m.anDau[k][i]){m.anDau[k][i]=1;m.an[k]+=PB_AN_DAU;pbBu+=PB_AN_DAU}})});
 Object.keys(m.hoPhu).forEach(function(k){m.hoPhu[k]=o(s.hoPhu)[k]?1:0;m.hoPhuDem[k]=so(o(s.hoPhuDem)[k],HO_PHU[k].chac)});
 m.nvDau=s.nvDau?1:0;var a=o(s.auto);
 if(typeof a.ma==="string"&&m.thang.hasOwnProperty(a.ma)){m.auto.ma=a.ma;m.auto.kho=so(a.kho,2);m.auto.bat=a.bat&&m.thang[a.ma][m.auto.kho]>0?1:0}
 phoBan=m;pb=null;pbDaMo=pbDaMo4=pbDaMo5=pbDaMo6=null;
}
// Giây còn phải chờ, luôn trong 0–10 phút. Đồng hồ máy bị lùi thì đặt lại mốc để không khóa phó bản.
function pbCho(ma){
 var c=phoBan.cho[ma]-Date.now();if(lenh.xpb||!(c>0))return 0;
 if(c>PB_CHO*1000){phoBan.cho[ma]=Date.now()+PB_CHO*1000;c=PB_CHO*1000}return c/1000;
}
function pbKhoThieu(ma,k){
 var K=PB_DS[ma].kho[k],t=[];if(character.level<K.cap)t.push("Lv."+K.cap);
 if(k&&phoBan.thang[ma][k-1]<K.can)t.push("thắng "+PB_KHO[k-1].ten+" "+phoBan.thang[ma][k-1]+"/"+K.can);return t.join(" · ");
}
function pbSong(m){return !!m&&m.hp>0}
function pbQuaiSong(){return pb?mobs.filter(function(m){return m.pb&&m.hp>0&&!m.vat}):[]}

// ----- Ấn từ -----
// so: số ấn từ · coDongBon: có quái khác đi kèm. Ấn từ đầu tiên quyết định tên và viền thân.
function quayAnTu(so,coDongBon){
 for(;;){
  var ds=Object.keys(AN_TU).filter(function(k){return coDongBon||!AN_TU[k].dong}),r=[];
  while(r.length<so&&ds.length)r.push(ds.splice(Math.floor(Math.random()*ds.length),1)[0]);
  if(!AN_CAM.some(function(c){return r.indexOf(c[0])>=0&&r.indexOf(c[1])>=0}))return r;
 }
}
function pbCungAn(a,b){return a.slice().sort().join()===b.slice().sort().join()}
function coAn(m,k){return !!m.anTu&&m.anTu.indexOf(k)>=0}
function pbGan(m,o){return Math.abs(o.x+o.w/2-m.x-m.w/2)<=250}
// Đòn lớn của các Tinh Anh phải cách nhau ít nhất 0,8 giây. Trả false nếu lúc rơi trùng một đòn lớn khác.
function pbXin(sau){
 var t=pb.dong+sau;pb.lich=pb.lich.filter(function(x){return x>pb.dong-1});
 if(pb.lich.some(function(x){return Math.abs(x-t)<.8}))return false;pb.lich.push(t);return true;
}
function anTuTick(m,dt){
 if(!m.anTu)return;var d=PB_QUAI[m.loai],A=m.anCd;for(var k in A)A[k]-=dt;
 m.nhanh=coAn(m,"cuong_no")&&m.hp<m.max*.4?1.3:1;if(m.loai==="hoa_hung"&&m.hp<m.max*.4)m.nhanh*=1.25;
 if(A.loi_phu<=0&&pbXin(1)){A.loi_phu=6;pbVung(player.x+player.w/2,56,1,(pb.ma==="khan_vang"?PB_LON:DT_LON)*.9,"set",m)}
 if(A.than_toc<=0&&!m.tt){A.than_toc=7;pbLao(m,.6,Math.min(420,Math.abs(player.x-m.x)+90),d.he*1.5,1)}
 if(A.huyet_te<=0){
  A.huyet_te=5;pbQuaiSong().forEach(function(o){
   if(o===m||o.laBoss||!pbGan(m,o)||o.hp>=o.max)return;var h=Math.min(o.max-o.hp,Math.round(o.max*.08));o.hp+=h;
   floatDamage(o.x+o.w/2,o.y-16,"+"+h,"#7df09a");spawnParticles(o.x+o.w/2,o.y+20,"#5fdc7c",8,70)});
  vfx("ring",m.x+m.w/2,410,.6,{color:"#5fdc7c"});
 }
}
// Mọi sát thương lên quái đều qua đây trước khi trừ HP. n: sát thương · dot: thiêu đốt, không tính là một đòn trúng. Trả về phần thật sự trừ vào HP.
function anTuNhanDonGoc(m,n,dot){
 if(!m.pb||!(n>0))return n;
 var cx=m.x+m.w/2;
 if(m.khien>0){n=Math.max(1,Math.round(n*.1))}
 if(m.giap>0){
  var a=Math.min(m.giap,n);m.giap-=a;n-=a;floatDamage(cx,m.y-24,"GIÁP -"+Math.round(a),"#c9d2da");
  if(m.giap<=0){m.giap=0;pbChoang(m,2);floatDamage(cx,m.y-40,"VỠ GIÁP!","#ffffff");spawnParticles(cx,m.y+24,"#c9d2da",22,150);playSfx("boss")}
 }
 if(!dot){
  if(m.loai==="thuat"&&m.tt==="bao"&&!(m.lienCd>0)){m.tt="";m.cho=1.2;m.lienCd=m.anTu?3:.4;floatDamage(cx,m.y-30,"ĐỨT CHIÊU","#9de8ff")}
  if(m.suong>0&&++m.suongTrung>=3){m.suong=0;m.suongCd=15;pbChoang(m,2);floatDamage(cx,m.y-34,"TAN SƯƠNG!","#d9ecff");playSfx("level")}
 }
 dtAnDon(m,n);return n;
}
function pbChoang(m,t){m.choang=Math.max(m.choang||0,t);m.tt="";m.tg=0;m.lao=null}

// ----- Đòn đánh vào người chơi -----
// Trả 0: không trúng · 1: trúng hoặc đỡ thường · 2: đỡ hoàn hảo.
function pbDon(m,he,dir,xa){
 if(!pb||pb.xong||player.inv>0||gmImmortal||player.dead)return 0;
 var px=player.x+player.w/2,guarded=player.blocking&&(!dir||player.face===-dir);
 if(guarded&&guardAge<=.18){player.inv=.4;playSfx("doHoanHao");combatMessage("ĐỠ HOÀN HẢO!");hitFeedback(false);spawnParticles(px,player.y+24,"#8feaff",18,145);return 2}
 if(m&&!m.laBoss&&pbQuaiSong().some(function(o){return o!==m&&coAn(o,"thong_linh")&&pbGan(o,m)}))he*=1.2;
 var dmg=incomingDamage(Math.max(1,Math.round(pbKho().don*(m&&m.laBoss&&pbKho().bossDon||1)*he*(guarded?.25:1))));
 player.hp=Math.max(0,player.hp-absorbDamage(dmg));player.inv=guarded?.28:.65;playSfx(guarded?"block":"hurt");hitFeedback(!guarded);
 floatDamage(px,player.y-8,dmg,guarded?"#9de8ff":"#ff7777");spawnParticles(px,player.y+25,guarded?"#9de8ff":"#d94d4d",guarded?8:12,100);
 if(guarded)combatMessage("ĐỠ ĐÒN");else{player.hitStun=.18;player.hitDir=dir||1;player.vx=(dir||0)*(xa?90:165);if(!xa&&dir)player.vy=-120}
 pbGuc();updateHpUI();return 1;
}
function pbGuc(){if(pb.moMan){if(player.hp<=0){player.hp=1;pb.guc=1}return}if(player.hp<=0&&!player.dead){player.hp=0;player.dead=true;showToast(pb.hoiSinh>0?"Bạn đã gục ngã · chạm màn hình để làm lại tầng này (còn "+pb.hoiSinh+" lượt hồi sinh)":"Bạn đã gục ngã · chạm màn hình để rời phó bản")}}
function pbVung(x,r,t,he,kieu,src){pb.vung.push({x:Math.max(20,Math.min(map().width-20,x)),r:r,t:t,tong:t,he:he,kieu:kieu,src:src})}
function pbDan(m,vx,vy,he){pb.dan.push({x:m.x+m.w/2+m.face*20,y:m.y+22,vx:vx,vy:vy,he:he,src:m,life:4,age:0,hkN:!!hkBia})}
function pbVungTick(dt){
 pb.vung=pb.vung.filter(function(z){
  if(z.src&&z.src.anTu&&z.src.hp<=0)return false; // Tinh Anh chết thì ấn từ hết tác dụng ngay
  z.t-=dt;if(z.t>0)return true;
  var px=player.x+player.w/2,trung=Math.abs(px-z.x)<z.r+6;
  if(z.kieu==="no"){vfx("blast",z.x,416,.45);shakePower=Math.max(shakePower,8);playSfx("boss");pbQuaiSong().forEach(function(o){if(!o.laBoss&&Math.abs(o.x+o.w/2-z.x)<z.r){pbChoang(o,o.anTu?1:2);floatDamage(o.x+o.w/2,o.y-20,"CHOÁNG","#ffe08a")}});return false}
  hkThay(function(){if(Math.abs(player.x+player.w/2-z.x)<z.r+6)pbDon(z.src,z.he,0,true)});
  if(z.kieu==="dam"){vfx("ring",z.x,416,.45,{color:"#ffb36a"});shakePower=Math.max(shakePower,9);playSfx("boss");trung=trung&&player.y+player.h>392;if(trung&&pbDon(z.src,z.he,Math.sign(px-z.x)||1)===1&&!player.blocking){player.hitStun=.8;floatDamage(px,player.y-30,"CHOÁNG","#ffe08a")}return false}
  if(z.kieu==="chem"){vfx("ring",z.x,404,.4,{color:"#ffd36b"});shakePower=Math.max(shakePower,6);playSfx("swing");if(trung&&player.y+player.h>372)pbDon(z.src,z.he,Math.sign(px-z.x)||1);return false}
  if(z.kieu==="doc"){vfx("ring",z.x,416,.4,{color:"#c08cff"});spawnParticles(z.x,412,"#b45cff",12,120);playSfx("hit");if(pb.mu)pb.mu.push({x:z.x,r:z.r*1.1,t:6});if(trung)pbDon(z.src,z.he,0,true);return false}
  if(z.kieu==="ten"||z.kieu==="kiem"){var laT=z.kieu==="ten";vfx(laT?"tnTen":"tnKiem",z.x,420,laT?.7:.55);spawnParticles(z.x,414,laT?"#c9a06a":"#ffd77a",12,130);shakePower=Math.max(shakePower,laT?4:7);playSfx(laT?"hit":"boss");if(trung)pbDon(z.src,z.he,0,true);return false}
  vfx("bolt",z.x,420,.35,{seed:z.x});shakePower=Math.max(shakePower,5);playSfx("hit");if(trung)pbDon(z.src,z.he,0,true);return false;
 });
 pb.dan=pb.dan.filter(function(p){
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.age+=dt;
  if(!player.dead&&Math.abs(p.x-player.x-player.w/2)<20&&Math.abs(p.y-player.y-player.h/2)<30&&pbDon(p.src,p.he,Math.sign(p.vx)||1,true)){spawnParticles(p.x,p.y,"#ffb347",8,80);return false}
  if(p.hkN&&hkTrung(p.x,p.y,24,36)&&hkThay(function(){return pbDon(p.src,p.he,Math.sign(p.vx)||1,true)})){spawnParticles(p.x,p.y,"#ffb347",8,80);return false}
  return p.life>0&&p.y<420&&p.x>-20&&p.x<map().width+20;
 });
}

// ----- Quái -----
function pbSinh(loai,x,opt){
 opt=opt||{};var d=PB_QUAI[loai],K=pbKho(),an=opt.anTu,to=an&&loai!=="luc"&&!d.to1?1.25:1,hp=Math.round(d.hp*K.mau*(an?4:1)*(loai==="giac"?K.boss:1));
 var m={pb:true,loai:loai,x:x,w:Math.round(d.w*to),h:Math.round(d.h*to),to:to,hp:hp,max:hp,speed:d.toc||0,baseSpeed:d.toc||1,face:-1,type:0,elite:false,vat:!!d.vat,laBoss:!!d.boss,tt:"",tg:0,cho:.5+Math.random()*.8,spawnT:.5,ngau:Math.random(),nhanh:1,giap:0,khien:0,dem:0};
 m.y=420-m.h;m.px=x;
 if(an){m.anTu=an.slice();m.anCd={loi_phu:coAn(m,"loi_phu")?3:1e9,than_toc:coAn(m,"than_toc")?4:1e9,huyet_te:coAn(m,"huyet_te")?5:1e9};if(coAn(m,"thiet_giap"))m.giap=m.giapMax=Math.round(hp*.25);
  an.forEach(function(k){if(!phoBan.gapAnTu[k]){phoBan.gapAnTu[k]=1;pb.goi.push(AN_TU[k].ten+": "+AN_TU[k].goi)}})}
 if(loai==="luong")m.laoCd=5;if(loai==="bao"){m.suongCd=4;m.setCd=2}if(loai==="giac"){m.setCd=3;m.buaCd=1.5}
 if(loai==="lu_bo")m.laoCd=4;if(loai==="dong_trac"){m.gd=1;m.damCd=4;m.luaCd=0;m.anCd=0;m.anDon=0}
 if(loai==="doc_su"){m.binhCd=3;m.tranCd=0}if(loai==="ky_lan"){m.gd=1;m.damCd=3;m.laoCd=6;m.binhCd=5}
 if(loai==="thong_soai"){m.damCd=3;m.laoCd=6;m.tenCd=4.5}if(loai==="thuy_hoang"){m.lenhCd=3;m.songCd=4;m.tsLan=0}
 mobs.push(m);return m;
}
function pbTen(m){var d=PB_QUAI[m.loai];return m.anTu?AN_TU[m.anTu[0]].ten+" · "+d.ten:d.ten}
function pbLao(m,bao,dai,he,lan){m.tt="baoLao";m.tg=0;m.face=Math.sign(player.x+player.w/2-m.x-m.w/2)||m.face;m.lao={bao:bao,dai:dai,con:dai,he:he,lan:lan,trung:false}}
function pbQuai(m,dt){
 m.animTime=(m.animTime||0)+dt;if(!pb){return}
 // Đẩy lùi do bị đánh: quái thường nhận đủ, Tinh Anh 30%, boss và vật thể đứng yên.
 m.x=m.px+(m.x-m.px)*(m.vat||m.laBoss?0:m.anTu?.3:1);
 if(m.hp<=0){m.deadAt=(m.deadAt||0)+dt;m.px=m.x;tnDay(m,dt);return}
 m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);
 if(m.vat){m.stunT=m.meT=0;dtThapTick(m,dt);return}
 if(m.laBoss)m.stunT=m.meT=0;
 function giu(){m.x=m.px=Math.max(20,Math.min(PB_CUA-20-m.w,m.x));m.y=420-m.h}
 if(m.choang>0){m.choang-=dt;giu();return}
 if(m.stunT>0){m.stunT-=dt;m.tt="";m.lao=null;giu();return}
 if(m.meT>0){m.meT-=dt;giu();return}
 if(player.dead||dialogOpen||m.spawnT>0||pb.xong){giu();return}
 if(m.slowT>0)m.slowT-=dt;if(m.lienCd>0)m.lienCd-=dt;
 anTuTick(m,dt);pbNghi(m,dt);giu();
}
function pbNghi(m,dt){
 var d=PB_QUAI[m.loai],pc=player.x+player.w/2,c=m.x+m.w/2,dx=pc-c,xa=Math.abs(dx),dir=Math.sign(dx)||m.face,v=m.speed*(m.slowT>0?.5:1)*m.nhanh,cao=Math.abs(player.y+player.h-420),dn=dt*m.nhanh;
 function di(s,k){m.x+=s*v*k*dt;m.diT=performance.now()}
 m.tg+=dn;
 if(m.tt==="baoLao"){if(m.tg>=m.lao.bao){m.tt="lao";m.tg=0;playSfx("swing")}return}
 if(m.tt==="lao"){
  var L=m.lao,b=Math.min(L.con,(L.toc||Math.max(620,L.dai/.45))*dt);L.con-=b;m.x+=m.face*b;m.diT=performance.now();
  if(!L.trung&&Math.abs(pc-m.x-m.w/2)<44&&cao<62){
   var kq=pbDon(m,L.he,m.face);if(kq)L.trung=true;
   if(kq===2){floatDamage(m.x+m.w/2,m.y-20,"PARRY","#9de8ff");pbChoang(m,m.laBoss?2:.7);return}
  }
  if(!L.kia)hkKia(function(){if(Math.abs(player.x+player.w/2-m.x-m.w/2)<44&&Math.abs(player.y+player.h-420)<62&&pbDon(m,L.he,m.face))L.kia=true});
  if(L.con<=0||m.x<=20||m.x>=PB_CUA-22-m.w){if(L.lan>1){pbLao(m,L.toc?.7:.55,L.dai,L.he,L.lan-1);if(L.toc){m.lao.toc=L.toc;m.lao.dai=m.lao.con=m.face>0?PB_CUA-22-m.w-m.x:m.x-20}}else{m.tt="nghi";m.tg=0;m.lao=null}}return;
 }
 if(m.loai==="dong_trac"){m.damCd-=dt;m.luaCd-=dt;m.anCd-=dt} // Đổng Trác: hồi chiêu chạy theo giờ thật, kể cả lúc đang đánh
 if(m.tt==="an"){if(m.tg>=DT_AN.lau)dtAnXong(m);return}
 if(m.tt==="ngoi"){tnNgoi(m,dt);return}
 if(m.tt==="bao"){
  if(d.xa)m.face=dir;
  if(m.tg>=d.bao){m.tt="danh";m.tg=0;m.trung=false;playSfx("swing");if(d.xa){var bay=Math.max(.3,xa/190);pbDan(m,m.face*190,Math.max(-60,Math.min(60,(player.y+24-m.y-22)/bay)),d.he*(m.anTu&&!m.nangTa?1.5:1))}}return;
 }
 if(m.tt==="danh"){
  if(!d.xa&&!m.trung){var tr=(pc-c)*m.face;if(tr>=-18&&tr<=d.tam*m.to&&cao<58){var r=pbDon(m,d.he*(m.anTu&&!m.nangTa?1.5:1),m.face);if(r)m.trung=true;if(r===2){floatDamage(c,m.y-14,"PARRY","#9de8ff");pbChoang(m,m.laBoss?.8:.7);return}}}
  if(m.tg>=d.danh){if(m.loai==="luong"&&++m.dem%3||m.loai==="lu_bo"&&++m.dem%2){m.tt="bao";m.tg=d.bao-.26;m.face=dir;m.x+=m.face*Math.min(18,Math.max(0,xa-60))}else{m.tt="nghi";m.tg=0}}return;
 }
 if(m.tt==="dam"){if(m.tg>=.95){m.tt="nghi";m.tg=0}return}
 if(m.tt==="nghi"){if(m.tg>=d.nghi){m.tt="";m.tg=0;m.cho=d.cho*(.85+Math.random()*.35)}return}
 m.cho-=dn;m.face=dir;
 if(m.laBoss&&pbBossNghi(m,dt,dir,xa,di))return;
 if(m.loai==="luc"){m.damCd=(m.damCd===undefined?3:m.damCd)-dn;if(m.damCd<=0&&xa<150&&pbXin(.9)){m.damCd=6.5;m.tt="dam";m.tg=0;pbVung(c,118,.9,PB_LON,"dam",m);return}}
 if(m.loai==="hoa_hung"){m.damCd=(m.damCd===undefined?2.5:m.damCd)-dn;if(m.damCd<=0&&xa<125&&pbXin(.8)){m.damCd=5.5;m.tt="dam";m.tg=0;pbVung(c,122,.8,DT_LON*.7,"chem",m);return}}
 // Giãn cách để quái không chồng lên nhau
 mobs.forEach(function(o){if(o!==m&&o.pb&&o.hp>0&&!o.vat){var g=m.x+m.w/2-o.x-o.w/2;if(Math.abs(g)<34)m.x+=(g>=0?1:-1)*(34-Math.abs(g))*1.6*dt}});
 var luot=m.laBoss||m.anTu&&!m.nangTa||pbQuaiSong().filter(function(o){return !o.laBoss&&(!o.anTu||o.nangTa)&&(o.tt==="bao"||o.tt==="danh"||o.lao)}).length<pbKho().danh;
 if(m.loai==="thiet_ky"||m.loai==="tran_mo"){if(xa>330)di(dir,1);else if(xa<110)di(-dir,.8);if(m.cho<=0&&luot&&xa<400){pbLao(m,.7,xa+170,d.he*1.4,1);m.lao.toc=760}return}
 if(d.xa){
  if(m.lui>0){m.lui-=dt;m.face=-dir;di(-dir,1.3);return}
  if(xa<130&&!(m.luiCd>pb.dong)){m.lui=.8;m.luiCd=pb.dong+3.5;return}
  if(xa>300)di(dir,1);else if(m.cho<=0&&luot){m.tt="bao";m.tg=0}return;
 }
 if(xa>d.tam*m.to*.8*(.85+m.ngau*.15))di(dir,1);else if(m.cho<=0&&luot&&cao<58){m.tt="bao";m.tg=0}
}
// Chiêu riêng của boss. Trả true nếu lượt này đã dùng chiêu.
function pbBossNghi(m,dt,dir,xa,di){
 var pc=player.x+player.w/2,c=m.x+m.w/2,i;
 if(m.loai==="luong"){
  m.laoCd-=dt;if(m.laoCd<=0&&xa>60){m.laoCd=7;pbLao(m,.8,430,PB_LON,m.hp<m.max*.4?2:1);return true}return false;
 }
 if(m.loai==="bao"){
  m.setCd-=dt;
  if(m.suong>0){
   m.suong-=dt;if(m.suong<=0){m.suong=0;m.suongCd=15}
   if(!m.dich||Math.abs(m.dich-c)<20)m.dich=120+Math.random()*(PB_CUA-240);di(Math.sign(m.dich-c),1.9);m.face=Math.sign(m.dich-c)||m.face;
   if(m.setCd<=0){m.setCd=2.6;pbVung(pc,62,1.05,PB_LON*.95,"set",m)}return true;
  }
  m.suongCd-=dt;if(m.suongCd<=0){m.suong=6;m.suongTrung=0;m.dich=0;m.setCd=1;combatMessage("SƯƠNG MÙ!");playSfx("boss");return true}
  if(m.setCd<=0){m.setCd=5.5;[-14,0,14].forEach(function(g){pbDan(m,dir*210,g*2.2,1.7)});m.tt="nghi";m.tg=0;m.chieu="bua";m.chieuTu=0;return true}return false;
 }
 if(m.loai==="lu_bo"||m.loai==="dong_trac")return dtBoss(m,dt,dir,xa);
 if(m.loai==="doc_su"||m.loai==="ky_lan")return vdBoss(m,dt,dir,xa);
 if(m.loai==="thong_soai"||m.loai==="thuy_hoang")return tnBoss(m,dt,dir,xa);
 if(m.loai==="giac"){
  if(m.khien>0&&!pbSongDan()){m.khien=0;pbChoang(m,4);showBossNotice("ĐÀN TẾ ĐỔ! TRƯƠNG GIÁC CHOÁNG 4 GIÂY");playSfx("level");return true}
  if(!m.daDung&&m.hp<m.max*.5){
   m.daDung=true;m.khien=1;pbSinh("dan",215);pbSinh("dan",760);if(pb.kho===1)[330,520,690].forEach(function(x){pbSinh("giao",x)});
   showBossNotice("PHÁ HAI ĐÀN TẾ ĐỂ MẤT KHIÊN CỦA TRƯƠNG GIÁC");playSfx("boss");m.tt="nghi";m.tg=m.chieuTu=0;m.chieu="set";return true;
  }
  m.setCd-=dt;m.buaCd-=dt;
  if(m.setCd<=0){
   m.setCd=8;m.tt="nghi";m.tg=m.chieuTu=-.4;m.chieu="set";combatMessage("GỌI SÉT!");
   if(pb.kho===2)for(i=0;i<5;i++)(function(n){later(n*.4,function(){if(pb&&!pb.xong&&pb.tang===5&&m.hp>0&&!player.dead)pbVung(player.x+player.w/2,58,1,PB_LON,"set",m)})})(i);
   else [0,-150,150].forEach(function(g){pbVung(pc+g,58,1,PB_LON,"set",m)});return true;
  }
  if(m.buaCd<=0){m.buaCd=6;[-26,0,26].forEach(function(g){pbDan(m,dir*230,g,1.9)});m.tt="nghi";m.tg=m.chieuTu=0;m.chieu="bua";playSfx("skill");return true}
 }
 return false;
}
function pbSongDan(){return mobs.some(function(m){return m.loai==="dan"&&m.hp>0})}
// Gọi từ handleMobKill, đúng một lần cho mỗi con. Không cộng EXP, vàng, không thả đồ: tất cả vào phần tạm giữ.
function pbHa(m){
 if(pb.moMan)return; // trận mở màn: không thưởng, không tính vào việc hằng ngày
 if(tnNga(m))return; // tượng binh gục lần hai trở đi: không thưởng thêm
 if(m.vat)pb.vo.push([m.loai,m.x+m.w/2]); // tàn tích nằm lại tới hết tầng
 var K=pbKho(),d=PB_QUAI[m.loai],t=pb.tam,cx=m.x+m.w/2;
 if(!m.vat){viecDem("quai");if(m.anTu)viecDem("ta")}
 t.exp=Math.min(K.exp,t.exp+Math.round(K.exp*.5*d.phan*(m.anTu&&!m.nangTa?3:1)/36));t.vang=Math.min(K.vang,t.vang+Math.round(K.vang*.5*d.phan*(m.anTu&&!m.nangTa?3:1)/36));
 if(m.loai==="kho"){pbVung(cx,135,1,0,"no",null);return}
 if(m.anTu&&!m.nangTa){
  t.da+=tron43((1+Math.floor(Math.random()*2))*T43.da);
  if(Math.random()<.25){var it=createDropItem(Math.random()<.2?4:3,"",{map:PB_MAP,ilvl:pbIlvl(pb.kho)});t.do.push(it);floatDamage(cx,m.y-30,"🎁 "+it.name,rarityColors[it.rarity])}
 }
 if(m.loai==="luong"){var da=tron43((5+Math.floor(Math.random()*6))*T43.da);t.da+=da;pb.ruong={x:Math.min(cx,880),t:0};floatDamage(cx,m.y-30,"🎁 +"+da+" đá","#ffe08a");showToast("Rương của Trương Lương: "+da+" Đá Cường Hóa, giữ tới khi thắng")}
 if(m.laBoss)mnKhen("boss");
 if(m.loai==="cong"){shakePower=Math.max(shakePower,12);playSfx("boss");spawnParticles(cx,350,"#8a939c",30,190);mobs.forEach(function(o){if(o.loai==="thap"&&o.hp>0){o.hp=0;o.deadAt=0;o.killCredited=true;pb.vo.push(["thap",o.x+o.w/2])}});pb.dan=[]}
 if(m.loai==="ky_lan"){floatDamage(cx,m.y-30,"ĐÃ GIẢI ĐỘC","#7df5dc");spawnParticles(cx,350,"#7df5dc",40,200)}
 if(m.loai==="den"){spawnParticles(cx,340,"#ffb45d",24,170);playSfx("boss");if(!tnDen())showToast("Trấn Hồn Đăng đã tắt, tượng binh không đứng dậy nữa")}
 if(m.loai==="thong_soai"){pb.vung=[];tnTuongTan();shakePower=Math.max(shakePower,10)}
 if(m.loai==="lu_bo"){pb.vung=[];showBossNotice("LỮ BỐ THÚC NGỰA BỎ CHẠY!")} // không chết, không thưởng, không tính thắng
 if(m.loai===PB_DS[pb.ma].trum)phoBanThang();
}
function pbIlvl(k){return Math.max(pbKho().ilvl,Math.min(PB_DS[pb.ma].tranIlvl,character.level-2+Math.floor(Math.random()*4)))}

// ----- Một lượt chạy -----
function pbChan(ma,k){
 var q=PB_DS[ma];if(!q||!q.tang)return "Phó bản này sắp mở";
 if(pb)return "Đang ở trong phó bản";if(bmHt)return BM_BAN;if(!pbEp&&character.level<q.cap)return "Phó bản mở ở Lv."+q.cap+", còn thiếu "+(q.cap-character.level)+" cấp";
 var t=!pbEp&&pbKhoThieu(ma,k);if(t)return PB_KHO[k].ten+": cần "+t;
 var c=pbEp?0:pbCho(ma);if(c>0)return "Vào lại được sau "+dongHo(c);
 if(player.dead)return "Hãy hồi sinh trước";if(!pbEp&&bossFight())return "Không thể vào khi đang đánh boss";return "";
}
function pbVao(ma,k,auto){
 var ly=pbChan(ma,k);if(ly){showToast(ly);return false}
 closeDialog();if(langMo())dongLang();el("worldMapOverlay").style.display="none";cancelRecall();if(mnVang()){mnxHuy();myNuVe()}
 pbKq=null;saveCharacter();
 var ds=[],i;for(i=0;i<4;i++){var a;do a=quayAnTu(PB_DS[ma].kho[k].an,true);while(i===3&&pbCungAn(a,ds[2]));ds.push(a)}
 pb={ma:ma,kho:k,tang:1,hoiSinh:PB_DS[ma].kho[k].hoiSinh,giay:0,ve:{map:currentMap,x:player.x},tam:{exp:0,vang:0,da:0,do:[]},xong:0,
  tuDong:!!auto,an:ds,loaiE:[Math.random()<.6?"giao":"thuat",Math.random()<.5?"giao":"thuat"],goi:[],dong:0,datGiu:groundLoot.slice()};
 pbGoc=maps[PB_MAP];maps[PB_MAP]=ma==="dong_trac"?DT_NEN:ma==="doc_ky_lan"?VD_MAP:ma==="tan_lang"?TN_MAP:PB_NEN;currentMap=PB_MAP;
 boss=null;bossDefeated=false;updateBossHud();clearCurse();clearSkillRuntime();eliteAdds=[];pendingReinforcements=[];mnHat=[];player.tuongHp=0;player.poisonTimer=player.burnTimer=player.slowTimer=0;
 bossNoticeTimer=Math.min(bossNoticeTimer,.01);
 try{localStorage.setItem("tamquoc_current_map",String(PB_MAP))}catch(e){hlLog("ghi vị trí",e)}
 player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();
 capNhatKho();updateQuestUI();el("dungeonToggle").style.display="none";document.body.classList.add("pb");
 pbTang(1);showToast("Phó bản "+PB_DS[ma].ten+" · "+PB_KHO[k].ten);return true;
}
function pbChep(t){return {exp:t.exp,vang:t.vang,da:t.da,do:t.do.slice()}}
function pbTang(n,lai){
 if(lai)pb.tam=pbChep(pb.tamDau);else pb.tamDau=pbChep(pb.tam);
 pb.tang=n;pb.dot=0;pb.mo=false;pb.vung=[];pb.dan=[];pb.lua=null;pb.lich=[];pb.ruong=null;pb.vo=[];pb.cho=.6;pb.moT=0;
 mobs=[];mobShots=[];bossProjectiles=[];skillEffects=[];skillTasks=[];skillProjectiles=[];particles=[];autoTarget=null;autoSkip=[];autoStuck={ref:null,hp:0,t:0};autoNav={exit:0};
 player.x=60;player.y=420-player.h;player.vx=player.vy=0;player.face=1;player.ground=true;player.climbing=false;player.dash=null;player.dodgeTime=0;player.hitStun=0;player.inv=Math.max(player.inv||0,1.2);
 camera=0;tg=null;if(mn)mn.lai=true;if(hk)hk.lai=true;
 vdTang();tnTang();showBossNotice("TẦNG "+n+"/"+pbSoTang(pb.ma)+" · "+PB_DS[pb.ma].tang[n-1].toUpperCase());
}
// Đợt quái của từng tầng. Trả false khi đã hết đợt.
function pbDot(){
 if(pb.ma==="dong_trac")return dtDot();if(pb.ma==="doc_ky_lan")return vdDot();if(pb.ma==="tan_lang")return tnDot();
 var n=pb.tang,i=pb.dot,A=pb.an,S=pbSinh,mot=pbKho().elite<2;
 if(n===1){
  if(i===0){[480,560,700,820].forEach(function(x){S("giao",x)});return true}
  if(i===1){[520,640,760,900].forEach(function(x){S("giao",x)});S(pb.loaiE[0],840,{anTu:A[0]});return true}
 }else if(n===2&&i===0){
  [250,510,780].forEach(function(x){S("kho",x)});[330,440,640,860].forEach(function(x){S("giao",x)});S("thuat",600);S("thuat",890);S(pb.loaiE[1],545,{anTu:A[1]});return true;
 }else if(n===3&&i===0){S("luong",640);S("giao",520);S("giao",780);return true}
 else if(n===4){
  if(mot){if(i<2){S("luc",660,{anTu:A[2+i]});S("giao",540);S("giao",800);return true}if(i===2){S("bao",680);return true}}
  else{if(i===0){S("luc",560,{anTu:A[2]});S("luc",800,{anTu:A[3]});return true}if(i===1){S("bao",680);return true}}
 }else if(n===5&&i===0){S("giac",620);return true}
 return false;
}
function pbTick(dt){
 if(pb&&pb.moMan)mdTranTick(dt);
 if(!pb||dialogOpen)return;
 if(pb.xong){pb.raT-=dt;if(player.dead){player.dead=false;player.hp=player.maxHp;updateHpUI()}if(pb.raT<=0)pbRa();return}
 if(player.dead)return;
 pb.giay+=dt;pb.dong+=dt;
 if(pb.giay>=PB_GIO){pbThua("Hết 20 phút");return}
 pbVungTick(dt);if(!pb||pb.xong)return;dtLuaTick(dt);if(player.dead)return;vdTick(dt);if(player.dead)return;tnTick(dt);if(player.dead)return;if(pb.ruong)pb.ruong.t+=dt;
 if(pb.goi.length&&(pb.goiT=(pb.goiT||0)-dt)<=0&&bossNoticeTimer<=0){pb.goiT=2.4;showBossNotice("ẤN TỪ "+pb.goi.shift())}
 var song=pbQuaiSong();pb.cho-=dt;
 if(!pb.mo&&pb.cho<=0&&!player.dead){
  var e=song.some(function(m){return m.anTu&&!m.nangTa||m.laBoss}),vat=mobs.some(function(m){return m.vat&&m.hp>0});
  if(!tnCho()&&(pb.dot===0||song.length<2&&!e&&(pb.ma!=="khan_vang"||pb.tang!==4||!song.length))){if(pbDot()){pb.dot++;pb.cho=.8}else if(!song.length&&!vat)pbMoCua()}
 }
 if(pb.mo){pb.moT+=dt;if(player.x+player.w/2>PB_CUA-22&&pb.moT>.5)pbTang(pb.tang+1)}
}
function pbMoCua(){
 pb.mo=true;pb.moT=0;pb.vung=[];pb.dan=[];pb.lua=null;vdDon();tnDon();autoTarget=null;var hoi=PB_DS[pb.ma].hoi;healPlayer(player.maxHp*(hoi&&hoi[pb.tang]||PB_HOI_TANG),true);updateHpUI();playSfx("level");
 showBossNotice("CỬA ĐÃ MỞ · ĐI SANG PHẢI ▶");
}
// respawn() chuyển sang đây khi đang trong phó bản.
function pbHoiSinh(){
 if(!player.dead){player.x=60;player.y=420-player.h;player.vy=0;return}
 if(pb.xong)return;
 if(pb.hoiSinh<=0){pbThua("Bạn đã gục ngã");return}
 pb.hoiSinh--;player.dead=false;player.reviveFx=1.25;clearSkillRuntime();clearCurse();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();player.poisonTimer=player.burnTimer=player.slowTimer=0;player.inv=2;
 pbTang(pb.tang,true);updateHpUI();showToast("Đã hồi sinh ở đầu tầng "+pb.tang+" · còn "+pb.hoiSinh+" lượt");
}
// Về đúng chỗ đã đứng trước khi vào. Đồ còn nằm dưới đất ở bãi cũ được giữ nguyên.
function pbRa(){
 var ve=pb.ve,dat=pb.datGiu.filter(function(d){return d.mapId===ve.map}),k=pbKq,tu=pb.tuDong;
 maps[PB_MAP]=pbGoc;pbGoc=null;pb=null;pbDo=false;document.body.classList.remove("pb");player.dead=false;mobs=[];
 currentMap=ve.map; // để changeMap dựng lại đúng bãi cũ như khi làm mới
 if(!changeMap(ve.map))changeMap(VILLAGE_MAP);else{player.x=Math.max(20,Math.min(map().width-60,ve.x));player.y=420-player.h;autoArea=areaAt(player.x);groundLoot=groundLoot.concat(dat);camera=0;bossTranhXa()}
 saveCharacter();pbHud();
 if(!tu&&k){moLang("pbkq")}
 else if(k)showToast(k.thang?"Thắng phó bản "+k.ten+" · +"+vn(k.exp)+" EXP · +"+vn(k.vang)+" vàng"+(k.hk?" · 👑 Đã thu phục "+HOANG_KIM[k.hk].ten+"!":""):"Phó bản "+k.ten+": không nhận thưởng ("+k.ly+")");
}
function pbThua(ly){
 if(!pb||pb.xong)return false;
 playSfx("thua");pb.xong=-1;pbKq={thang:false,ly:ly,ma:pb.ma,kho:pb.kho,ten:PB_KHO[pb.kho].ten,giay:pb.giay,tang:pb.tang};
 if(pb.tuDong){
  pbAutoThua++;if(pbAutoThua>=2){phoBan.auto.bat=0;pbAutoThua=0;autoLyDo="Auto phó bản đã tắt: thua 2 lần liên tiếp ở mức "+PB_KHO[pb.kho].ten+" ("+ly.toLowerCase()+" ở tầng "+pb.tang+"). Nên nâng đồ hoặc hạ độ khó.";pbKq.autoTat=autoLyDo}
 }
 var tat=pbKq.autoTat;pbRa();if(tat)showBossNotice(tat);else if(langMo()===false)showBossNotice("KHÔNG NHẬN THƯỞNG · "+ly.toUpperCase());return true;
}
function pbNhanDo(it){if(inventory.length<50){inventory.push(it);nhatDuoc(it);return true}phoBan.hangCho.push(it);return false}
// Nơi DUY NHẤT trao thưởng thắng: đặt cờ trước rồi mới trao, nên boss chết hai lần trong một khung hình vẫn chỉ thưởng một lần.
function phoBanThang(){
 if(!pb||pb.xong)return false;pb.xong=1;pb.raT=1.8;pb.vung=[];pb.dan=[];pb.lua=null;vdDon();tnDon();
 var k=pb.kho,ma=pb.ma,K=pbKho(),t=pb.tam;
 var dau=phoBan.anDau[ma][k]?0:PB_AN_DAU;phoBan.anDau[ma][k]=1;
 phoBan.thang[ma][k]++;phoBan.an[ma]+=k+1+dau;var mn=manhNhan(PB_DS[ma].bo,k);phoBan.cho[ma]=Date.now()+PB_CHO*1000;pbAutoThua=0;
 var ds=t.do.slice(),bo=pbRoiBo(ma);if(bo)ds.push(bo);
 var hp=hoPhuQuay(PB_DS[ma].hoPhu,k),hkR=hkRoi(ma,k),giot=hkGiot(ma,k);
 var cho=ds.filter(function(it){return !pbNhanDo(it)}).length;
 pbKq={thang:true,ma:ma,kho:k,ten:K.ten,giay:pb.giay,exp:K.exp,vang:K.vang,da:t.da,do:ds,an:k+1+dau,dau:dau,manh:mn,cho:cho,hoPhu:hp,hk:hkR,giot:giot};
 trao({xp:K.exp,vang:K.vang,da:t.da});questOnPhoBan(ma,k);saveCharacter();renderInventory();
 mobs.forEach(function(m){if(m.hp>0){m.hp=0;m.deadAt=0;m.killCredited=true}});
 showBossNotice("CHIẾN THẮNG! +"+vn(K.vang)+" VÀNG · +"+vn(K.exp)+" EXP"+(hkR?" · 👑 THU PHỤC "+HOANG_KIM[hkR].ten.toUpperCase()+"!":"")+(giot?" · 💧 +1 GIỌT LINH TUYỀN":""));playSfx("thang");return true;
}
function pbRoiBo(ma){var b=PB_DS[ma].bo,m=Object.keys(BO[b].mon);return Math.random()<MANH_THANG?makeBo(b,m[Math.floor(Math.random()*m.length)],BO[b].bac.length):null}
function questOnPhoBan(ma,kho){QUESTS.forEach(function(q){if(questStatus(q.id)==="active")q.goals.forEach(function(g,i){if(g.k==="phoban"&&g.ma===ma&&kho>=(g.kho||0))questAdvance(q,i,1)})})}
function pbHoiRoi(){
 if(!pb||pb.xong||player.dead)return;
 openDialog("RỜI PHÓ BẢN?","Rời bây giờ sẽ mất hết phần thưởng đang giữ của lượt này. Bạn vào lại được ngay.","Ở LẠI");
 var b=mk("button","","RỜI, BỎ PHẦN THƯỞNG");b.type="button";b.onclick=function(){closeDialog();pbThua("Đã rời giữa chừng")};el("dialogOptions").appendChild(b);
}
function pbXemRuong(){
 if(!pb||pb.xong||player.dead)return;var t=pb.tam;
 openDialog("🎁 PHẦN THƯỞNG ĐANG GIỮ","Chỉ trao khi thắng. Thua hoặc rời thì mất.\n\n"+vn(t.exp)+" EXP · "+vn(t.vang)+" vàng · "+t.da+" đá"+(t.do.length?"\n"+t.do.map(function(it){return "• "+it.name+" ["+rarityNames[it.rarity]+"] cấp "+itemLevel(it)}).join("\n"):""),"TIẾP TỤC");
}

// ----- Bộ Thái Bình -----
// Chỉ số = món Truyền Thuyết cùng ô, cùng ilvl (Công, HP nhân hệ số bậc); các dòng % lấy ở bảng dong của từng bộ, không nhân hệ số bậc.
function boBacChiSo(b,key,bac){
 var g=b.goc[key],B=b.bac[bac-1],k=3.5*(1+.12*(B.ilvl-1))*B.he,s={};
 if(g.atk)s.atk=Math.round(g.atk*k);if(g.hp)s.hp=Math.round(g.hp*k);if(g.speed)s.speed=Math.round(g.speed*3.5);
 g.phu.forEach(function(p){s[p]=b.dong[p]});return s;
}
function thaiBinhSet(o){ // bộ đủ 6 món bậc 3: kỹ năng trúng đích có 15% gọi sét. Gây sát thương thẳng, không qua hitSkillTarget nên không tự gọi tiếp.
 if(thaiBinhCho>gioChoi||Math.random()>=.15||boCount("thaibinh",3)<6)return false;
 thaiBinhCho=gioChoi+3;var x=o.x+o.w/2,n=0;
 skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-x)<=300&&Math.abs(t.y-o.y-o.h/2)<150}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)}).slice(0,3).forEach(function(t){
  var d=finalHitDamage(attackDamage()*.8,false,t.kind==="boss");n++;vfx("tbSet",t.x,t.ref.y+t.ref.h,.5,{seed:n,cao:t.ref.h});if(t.kind==="mob")d=anTuNhanDon(t.ref,d);floatDamage(t.x,t.ref.y-30,d,"#ffe45a");
  if(t.kind==="boss")damageBoss(d);else{if(t.kind==="add")ghiST(Math.min(t.ref.hp,d));t.ref.hp-=d;t.ref.hitFlash=.18;if(t.ref.hp<=0&&t.kind==="mob")handleMobKill(t.ref,"Lôi Phù")}
 });
 playSfx("hit");return n>0;
}
var thaiBinhCho=0;
// Bộ phó bản có ba bậc: đổi được bậc nào tùy độ khó cao nhất đã thắng. Trả câu còn thiếu, rỗng là đổi được.
function manhBacThieu(id,bac){var ma=MANH[id].ma;return !ma||phoBan.thang[ma].some(function(n,i){return n>0&&i>=bac-1})?"":"thắng "+PB_DS[ma].ten+" mức "+PB_KHO[bac-1].ten}
function doiManh(id,key,bac){
 if(!MANH.hasOwnProperty(id)||!BO[id].mon.hasOwnProperty(key))return false;
 if(BO[id].bac){if(!(bac>=1&&bac<=BO[id].bac.length))return false;var th=manhBacThieu(id,bac);if(th)return langBao("Bậc "+bac+" cần "+th)}else bac=undefined;
 if(manhCo(id)<manhDoi(id))return langBao("Còn thiếu "+(manhDoi(id)-manhCo(id))+" "+MANH[id].ten);
 if(inventory.length>=50)return langBao("Túi đồ đã đầy 50/50 ô. Chưa trừ mảnh nào");
 phoBan.manhBo[id]-=manhDoi(id);var it=makeBo(id,key,bac);inventory.push(it);nhatDuoc(it);lang.tbKey=null;langLuu();playSfx("level");return langBao("Đã đổi: "+it.name+(bac?" bậc "+bac:"")+" · đã khóa trong túi",true);
}
function veDoiManh(p){
 var id=lang.tbBo||"haclong",q=MANH[id],B=BO[id],b=B.bac?lang.tbBac||1:undefined,c=mk("div","langNut trai manhLuoi");
 if(b&&manhBacThieu(id,b))b=lang.tbBac=1;
 Object.keys(MANH).forEach(function(x){c.appendChild(langNut(BO[x].bieu+" "+MANH[x].bo.toUpperCase()+" · "+manhCo(x)+"/"+manhDoi(x),function(){lang.tbBo=x;lang.tbKey=null;lang.bao=null},id===x?"active":""))});p.appendChild(c);
 p.appendChild(langGhi(manhDoi(id)+" "+q.ten+" đổi một món "+q.bo+" tự chọn. Mỗi lần "+q.nguon+" nhận "+(q.so||"ngẫu nhiên 1 đến "+T43.manh)+" mảnh."));if(id==="chutuoc")p.lastChild.insertBefore(vdIcon("manh_ct"),p.lastChild.firstChild);
 if(b){var h=mk("div","langNut trai");[1,2,3].forEach(function(i){var th=manhBacThieu(id,i);h.appendChild(langNut((th?"🔒 ":"")+"BẬC "+i,function(){if(th)langBao("Bậc "+i+" cần "+th);else{lang.tbBac=i;lang.bao=null}},b===i?"active":""))});p.appendChild(h)}
 var g=mk("div","langNut trai manhLuoi");Object.keys(B.mon).forEach(function(k){var d=B.mon[k];g.appendChild(langNut(d.icon+" "+d.name,function(){lang.tbKey=k;lang.bao=null},lang.tbKey===k?"active":""))});p.appendChild(g);
 if(lang.tbKey&&B.mon[lang.tbKey]){p.appendChild(langMoTa(applyBoDef({setId:id,itemKey:lang.tbKey,bac:b})));p.appendChild(langNut("ĐỔI "+manhDoi(id)+" MẢNH"+(b?" · BẬC "+b:""),function(){doiManh(id,lang.tbKey,b)},"langChinh"))}
 else p.appendChild(langGhi("Chạm một món để xem chỉ số trước khi đổi."));
 p.appendChild(mk("div","qHead","THƯỞNG BỘ"));B.thuong.forEach(function(t){p.appendChild(langGhi(t.need+" món"+(t.bac>1?" từ bậc "+t.bac:"")+": "+t.text))});p.appendChild(langGhi(B.rieng));
}

// ----- Bảng phó bản -----
function pbMoBang(){
 var q=PB_CAP-character.level;if(q>0){showToast("🔒 Phó bản mở ở Lv."+PB_CAP+", còn thiếu "+q+" cấp");return false}
 if(pb){showToast("Đang ở trong phó bản");return false}
 el("worldMapOverlay").style.display="none";moLang("pb");return true;
}
function pbNut(chu,fn,cls){var b=langNut(chu,fn,cls);nhanCham(b);return b} // nút chạm theo cách của v5.82.1, ngón nhích nhẹ vẫn ăn
function vePhoBan(p){
 if(phoBan.hangCho.length){
  var h=mk("div","langGhim");h.appendChild(pbNut("NHẬN "+phoBan.hangCho.length+" MÓN ĐANG CHỜ (TÚI "+inventory.length+"/50)",pbNhanCho,"langChinh"));p.appendChild(h)}
 var hang=mk("div");hang.id="pbHang";p.appendChild(hang);
 Object.keys(PB_DS).forEach(function(ma){
  var q=PB_DS[ma],thap=character.level<q.cap,c=mk("div","pbThe"+(q.tang&&!thap?"":" khoa"));c.setAttribute("data-pb",ma);hang.appendChild(c);
  c.appendChild(mk("b","",q.bieu+" "+q.ten.toUpperCase()));
  if(!q.tang||thap){c.appendChild(mk("div","qDim","Mở ở Lv."+q.cap));c.appendChild(mk("em","",q.tang?"🔒 Còn thiếu "+(q.cap-character.level)+" cấp":"Sắp mở"));return}
  if(pbXem[ma]&&pbKhoThieu(ma,pbXem[ma]))pbXem[ma]=0;var xem=pbXem[ma];
  c.appendChild(mk("div","qDim",q.hinh));
  var n=mk("div","pbKho");q.kho.forEach(function(K,i){
   var th=pbKhoThieu(ma,i),b=pbNut("",function(){if(th)langBao(K.ten+": cần "+th);else{pbXem[ma]=i;lang.bao=null}},(i===xem?"on":"")+(th?" khoa":""));b.setAttribute("data-pbkho",i);
   b.appendChild(mk("span","",(th?"🔒 ":"")+K.ten));b.appendChild(mk("small","",th?th:"Thắng "+phoBan.thang[ma][i]+" lần"));n.appendChild(b)});c.appendChild(n);
  var hkM=Object.keys(HOANG_KIM).filter(function(x){return HOANG_KIM[x].pb===ma&&HOANG_KIM[x].ky})[0],hkC=hkM&&hoangKim.co[hkM],hkS=hkC?HOANG_KIM[hkM].sao[hkC.sao+1]:hkM?HOANG_KIM[hkM].can||0:0;
  c.appendChild(mk("div","","Ấn Thu Phục "+phoBan.an[ma]+(hkS?"/"+hkS+(hkC?" để nâng "+(hkC.sao+1)+" sao ":" để thu phục ")+HOANG_KIM[hkM].ten:"")));
  if(hkS&&phoBan.an[ma]>=hkS)c.appendChild(pbNut(hkC?"★ NÂNG SAO":"👑 THU PHỤC",function(){dongLang();moDongHanh("hoangkim")},"langChinh pbHk"));
  var mC=mk("div","",manhChu(q.bo));if(q.bo==="kylan"||q.bo==="tanhoang")mC.insertBefore(vdIcon(q.bo==="kylan"?"manh":"manh_th"),mC.firstChild);c.appendChild(mC);
  if(hkM&&!hkC&&HOANG_KIM[hkM].roi)c.appendChild(mk("div","","👑 "+HOANG_KIM[hkM].ten+": "+hkRoiChu(hkM,1)));
  if(hkM&&!hkC&&HOANG_KIM[hkM].giot){var gC=mk("div",hkGiotCo(hkM)>=HOANG_KIM[hkM].giot.can?"qOk":"",hkGiotChu(hkM));gC.insertBefore(vdIcon("giot"),gC.firstChild);c.appendChild(gC);if(hkGiotCo(hkM)>=HOANG_KIM[hkM].giot.can)c.appendChild(pbNut("👑 THANH TẨY KỲ LÂN",function(){dongLang();moDongHanh("hoangkim")},"langChinh pbHk"))}
  if(q.hoPhu){
   var hP=mk("div",phoBan.hoPhu[q.hoPhu]?"qOk":"",hoPhuDong(q.hoPhu));hP.insertBefore(vdIcon("ho_phu_"+q.hoPhu),hP.firstChild);c.appendChild(hP);
   if(hkHopDu()&&!hoangKim.co.thong_soai)c.appendChild(pbNut("🐯 HỢP HỔ PHÙ",function(){dongLang();moDongHanh("hoangkim")},"langChinh pbHk"));
  }
  var K=q.kho[xem];
  c.appendChild(mk("div","qReward","Thắng "+K.ten+": "+vn(K.exp)+" EXP · "+vn(K.vang)+" vàng · "+(xem+1)+" ấn · 1–"+T43.manh+" "+MANH[q.bo].ten));
  if(!phoBan.anDau[ma][xem])c.appendChild(mk("div","qReward","Thắng "+K.ten+" lần đầu: +"+PB_AN_DAU+" ấn"));
  c.appendChild(mk("div","qReward","Có thể rơi: "+pct(MANH_THANG)+" một món "+q.tenBo+" bậc 3"+(BO[q.bo].bac[2].pham===HL_RARITY?" (Hoàng Kim)":"")+", đồ Sử Thi trở lên từ Tinh Anh"));
  c.appendChild(mk("div","qNo","Thua hoặc rời giữa chừng sẽ không nhận thưởng."));
  var v=pbNut("",function(){var ly=pbChan(ma,xem);if(ly)langBao(ly);else pbVao(ma,xem)},"langChinh pbVaoNut");v.setAttribute("data-pbvao",ma);c.appendChild(v);
 });
 var d=mk("div","langNut trai");d.appendChild(pbNut("⚒ ĐỔI MẢNH BOSS",function(){moLang("ren","tb")}));p.appendChild(d);pbDongHo();
}
function pbNhanCho(){
 var n=0;while(phoBan.hangCho.length&&inventory.length<50){var it=phoBan.hangCho.shift();inventory.push(it);nhatDuoc(it);n++}
 if(!n)return langBao("Túi đồ đã đầy 50/50 ô. Đồ vẫn được giữ ở đây");langLuu();return langBao("Đã nhận "+n+" món"+(phoBan.hangCho.length?", còn "+phoBan.hangCho.length+" món chờ":""),true);
}
function veKetQua(p){
 var k=pbKq;if(!k){p.appendChild(langGhi("Chưa có kết quả."));return}
 var c=mk("div","langMoTa pbKq");p.appendChild(c);
 c.appendChild(mk("b",k.thang?"qOk":"qNo",(k.thang?"CHIẾN THẮNG · ":"THẤT BẠI · ")+PB_DS[k.ma].ten+" · "+k.ten));
 c.appendChild(mk("div","","Thời gian "+dongHo(k.giay)+(k.thang?"":" · dừng ở tầng "+k.tang+"/"+pbSoTang(k.ma))));
 if(!k.thang)c.appendChild(mk("div","qNo","Không nhận thưởng: "+k.ly+". Vào lại được ngay."));
 else{
  c.appendChild(mk("div","qReward","+"+vn(k.exp)+" EXP · +"+vn(k.vang)+" vàng · +"+k.da+" đá"));
  c.appendChild(mk("div","qReward","+"+k.an+" Ấn Thu Phục"+(k.dau?" (gồm "+k.dau+" ấn thắng lần đầu)":"")+" · đang có "+phoBan.an[k.ma]+" · +"+k.manh+" "+MANH[PB_DS[k.ma].bo].ten+" ("+manhCo(PB_DS[k.ma].bo)+"/"+manhDoi(PB_DS[k.ma].bo)+")"));
  if(k.hoPhu){var hp=mk("div","","NHẬN "+PB_DS[k.ma].tenHoPhu.toUpperCase());hp.insertBefore(vdIcon("ho_phu_"+PB_DS[k.ma].hoPhu),hp.firstChild);hp.style.color=rarityColors[HL_RARITY];hp.style.fontWeight=900;c.appendChild(hp)}
  if(k.hk){var hR=mk("div","","👑 ĐÃ THU PHỤC "+HOANG_KIM[k.hk].ten.toUpperCase()+(hoangKim.mang===k.hk?" · đang theo bạn":" · mang theo ở thẻ Đồng Hành"));hR.style.color=HOANG_KIM[k.hk].mau;hR.style.fontWeight=900;c.appendChild(hR)}
  if(k.giot){var gR=mk("div","","+1 Giọt Linh Tuyền");gR.style.color="#7df5dc";gR.style.fontWeight=900;gR.insertBefore(vdIcon("giot"),gR.firstChild);c.appendChild(gR)}
  if(k.do.length)k.do.forEach(function(it){var e=mk("div","","🎁 "+it.name+" ["+rarityNames[it.rarity]+"] · cấp "+itemLevel(it));e.style.color=rarityColors[it.rarity];c.appendChild(e)});else c.appendChild(mk("div","qDim","Lượt này không rơi trang bị."));
  if(k.cho)c.appendChild(mk("div","qNo","Túi đầy: "+k.cho+" món đang chờ ở bảng phó bản."));
 }
 var n=mk("div","langNut"),v=pbNut("",function(){var ly=pbChan(k.ma,k.kho);if(ly)langBao(ly);else pbVao(k.ma,k.kho)},"langChinh pbVaoNut");v.setAttribute("data-pbvao",k.ma);v.setAttribute("data-chu","ĐÁNH LẠI");
 n.appendChild(pbNut("BẢNG PHÓ BẢN",function(){moLang("pb")},"langChinh"));n.appendChild(v);p.appendChild(n);pbDongHo();
}
function pbDongHo(){
 document.querySelectorAll("[data-pbvao]").forEach(function(b){var c=pbCho(b.getAttribute("data-pbvao")),t=(b.getAttribute("data-chu")||"VÀO "+PB_KHO[pbXem[b.getAttribute("data-pbvao")]].ten.toUpperCase())+(c>0?" · chờ "+dongHo(c):"");if(b.textContent!==t)b.textContent=t;b.style.opacity=c>0?.6:1});
}
// ----- Thanh thông tin trong phó bản -----
function pbHud(){
 var h=el("pbHud");h.style.display=pb&&!pb.xong?"flex":"none";
 var b=mobs.filter(function(m){return m.pb&&m.laBoss&&m.hp>0})[0];el("pbBoss").style.display=pb&&!pb.xong&&b?"block":"none";if(!pb)return;
 var n=pbQuaiSong().length,v=mobs.filter(function(m){return m.vat&&m.hp>0}).length;
 var t="Tầng "+pb.tang+"/"+pbSoTang(pb.ma)+" · "+PB_DS[pb.ma].tang[pb.tang-1]+" · "+(pb.mo?"cửa đã mở ▶":"còn "+(v&&pb.ma==="dong_trac"?v:n+(v?" + "+v+(pb.ma==="doc_ky_lan"?" lư":pb.ma==="tan_lang"?" đèn":pb.tang===2?" kho":" đàn"):"")))+" · "+dongHo(pb.giay)+" · hồi sinh "+pb.hoiSinh;
 if(el("pbChu").textContent!==t)el("pbChu").textContent=t;
 if(b){el("pbBossTen").textContent=PB_QUAI[b.loai].ten+" · "+PB_QUAI[b.loai].hieu+(b.tt==="an"?" · BẠO THỰC, HÃY NGẮT":b.tt==="ngoi"?" · ĐẬP ĐÈN!":b.khien>0?" · KHIÊN ĐÀN TẾ":b.choang>0?" · CHOÁNG":b.suong>0?" · ẨN TRONG SƯƠNG "+b.suongTrung+"/3":"");el("pbBossMau").style.width=Math.max(0,b.hp/b.max*100)+"%"}
}
function pbKhungTick(dt){ // chạy ở mọi bản đồ
 var du=character.level>=PB_CAP;if(pbDaMo===null)pbDaMo=du;else if(du&&!pbDaMo){pbDaMo=true;showBossNotice("🔓 ĐÃ MỞ PHÓ BẢN · XEM Ở BẢN ĐỒ HOẶC TRINH SÁT LỤC AN");playSfx("moKhoa");questUiDirty=true}
 var c4=character.level>=PB_DS.dong_trac.cap;if(pbDaMo4===null||!c4)pbDaMo4=c4;else if(!pbDaMo4){pbDaMo4=true;showBossNotice("🔓 ĐÃ MỞ PHÓ BẢN DIỆT ĐỔNG TRÁC");playSfx("moKhoa")}
 var c5=character.level>=PB_DS.doc_ky_lan.cap;if(pbDaMo5===null||!c5)pbDaMo5=c5;else if(!pbDaMo5){pbDaMo5=true;showBossNotice("🔓 ĐÃ MỞ PHÓ BẢN VẠN ĐỘC CỐC");playSfx("moKhoa")}
 var c6=character.level>=PB_DS.tan_lang.cap;if(pbDaMo6===null||!c6)pbDaMo6=c6;else if(!pbDaMo6){pbDaMo6=true;showBossNotice("🔓 ĐÃ MỞ PHÓ BẢN TẦN LĂNG");playSfx("moKhoa")}
 if(pbBu&&!dialogOpen&&!langMo()){showBossNotice("NHẬN BÙ "+pbBu+" ẤN KHĂN VÀNG · THƯỞNG THẮNG LẦN ĐẦU");pbBu=0;saveCharacter()}
 pbTimer-=dt;if(pbTimer>0)return;pbTimer=.2;pbHud();if(lang.bang==="pb"||lang.bang==="pbkq")pbDongHo();
}
(function(){
 var h=mk("div"),t=mk("span"),r=mk("button","","🎁"),x=mk("button","","RỜI"),b=mk("div"),n=mk("span"),m=mk("div"),f=mk("i");
 h.id="pbHud";t.id="pbChu";r.id="pbRuong";x.id="pbRoi";b.id="pbBoss";n.id="pbBossTen";f.id="pbBossMau";r.type=x.type="button";r.setAttribute("aria-label","Xem phần thưởng đang giữ");x.setAttribute("aria-label","Rời phó bản");
 m.appendChild(f);b.appendChild(n);b.appendChild(m);h.appendChild(t);h.appendChild(r);h.appendChild(x);document.body.appendChild(h);document.body.appendChild(b);
 r.onclick=pbXemRuong;x.onclick=pbHoiRoi;nhanCham(r);nhanCham(x);
 el("pbMo").onclick=pbMoBang;nhanCham(el("pbMo"));
})();
function pbNutBanDo(){var b=el("pbMo"),k=character.level<PB_CAP;b.classList.toggle("khoa",k);b.textContent=k?"🔒 PHÓ BẢN · Mở ở Lv."+PB_CAP:"⚔ PHÓ BẢN"}

// ----- Auto phó bản -----
function pbAutoMoc(ma){return [2,1,0].filter(function(i){return phoBan.thang[ma][i]>0})[0]} // mức cao nhất đã tự thắng
function pbAutoDoi(k){
 var ma=phoBan.auto.ma||"khan_vang";k=Number(k);if(!(phoBan.thang[ma][k]>0)){showToast("🔒 Hãy tự thắng mức "+PB_KHO[k].ten+" ít nhất một lần");pbAutoUI();return}
 phoBan.auto.ma=ma;phoBan.auto.kho=k;pbAutoThua=0;saveCharacter();pbAutoUI();
}
function pbAutoDoiMa(ma){
 var k=phoBan.thang[ma]&&pbAutoMoc(ma);if(k===undefined){showToast("🔒 Hãy tự thắng "+PB_DS[ma].ten+" ít nhất một lần");pbAutoUI();return}
 var a=phoBan.auto;a.ma=ma;if(!(phoBan.thang[ma][a.kho]>0))a.kho=k;pbAutoThua=0;saveCharacter();pbAutoUI();
}
function pbAutoBat(v){
 var a=phoBan.auto;if(v){
  if(!a.ma)a.ma="khan_vang";if(!(phoBan.thang[a.ma][a.kho]>0)){var k=pbAutoMoc(a.ma);if(k===undefined){showToast("🔒 Hãy tự thắng phó bản ít nhất một lần");return}a.kho=k}
 }
 a.bat=v?1:0;pbAutoThua=0;saveCharacter();pbAutoUI();
}
function pbAutoUI(){
 var s=el("pbAutoKho"),b=el("pbAutoBat");if(!s)return;var ma=phoBan.auto.ma||"khan_vang",sm=el("pbAutoMa");s.value=String(phoBan.auto.kho);sm.value=ma;Array.prototype.forEach.call(sm.options,function(o){o.textContent=(pbAutoMoc(o.value)===undefined?"🔒 ":"")+PB_DS[o.value].ten});b.textContent=phoBan.auto.bat?"BẬT":"TẮT";b.classList.toggle("active",!!phoBan.auto.bat);
 Array.prototype.forEach.call(s.options,function(o,i){o.textContent=(phoBan.thang[ma][i]>0?"":"🔒 ")+PB_KHO[i].ten});
}
function pbAutoBang(p){
 p.appendChild(mk("div","qHead","AUTO PHÓ BẢN"));
 p.appendChild(farmRow("Phó bản","Mỗi lúc Auto chỉ đánh một phó bản.",farmSelect("pbAutoMa",Object.keys(phoBan.thang).map(function(m){return [m,PB_DS[m].ten]}),phoBan.auto.ma||"khan_vang",pbAutoDoiMa)));
 p.appendChild(farmRow("Độ khó phó bản","Chỉ chọn được mức đã tự thắng ít nhất một lần.",farmSelect("pbAutoKho",PB_KHO.map(function(k,i){return [i,k.ten]}),phoBan.auto.kho,pbAutoDoi)));
 var b=mk("button");b.id="pbAutoBat";b.type="button";b.onclick=function(){pbAutoBat(!phoBan.auto.bat)};
 p.appendChild(farmRow("Tự vào phó bản","Khi Auto Farm đang bật: hết giờ chờ thì vào, đánh xong trở về bãi cũ farm tiếp. Thua 2 lần liên tiếp thì tự tắt.",b));pbAutoUI();
}
// Gọi mỗi khung hình khi Auto Farm đang bật và đang ở bãi. Trả true nếu vừa vào phó bản.
function pbAutoVao(){
 var a=phoBan.auto;if(!a.bat||!a.ma||pb||gamePaused()||map().safe||pbCho(a.ma)>0||!player.ground||player.skillCast||player.hitStun>0||findAutoLoot()||!(phoBan.thang[a.ma][a.kho]>0)||pbChan(a.ma,a.kho))return false;
 return pbVao(a.ma,a.kho,true);
}
// Điểm cộng thêm khi chọn mục tiêu: vật thể, Tinh Anh hỗ trợ, quái thường, Tinh Anh khác, boss.
// Tinh Anh hoặc boss ở gần đang ra đòn: Auto không tung chiêu, để kịp đỡ hoặc né
function pbDeDoa(){var pc=player.x+player.w/2;return mobs.some(function(m){return m.pb&&m.hp>0&&(m.anTu||m.laBoss)&&(m.tt==="bao"||m.tt==="danh"||m.lao)&&Math.abs(pc-m.x-m.w/2)<(m.lao?460:130)})}
function pbUuTien(m){return m.loai==="cong"?2500:m.tt==="an"?-3000:m.vat?0:coAn(m,"huyet_te")||coAn(m,"thong_linh")?3000:m.anTu&&!m.nangTa?9000:m.laBoss?12000:6000}
function pbNguy(x,them){return x<18||x>map().width-18||dtTrongLua(x,2+them)||pb.vung.some(function(z){return z.kieu!=="no"&&Math.abs(z.x-x)<z.r+10+them})}
function pbTranh(d){ // d: hướng Auto đang muốn đi. Bước khỏi vòng báo đòn, né cú lao, giơ đỡ đòn của Tinh Anh và boss.
 pbDo=false;if(!autoCombat||player.dead||dialogOpen||pb.xong)return d;
 tnAuto();var pc=player.x+player.w/2,i,s=0,tMin=9;
 if(pbNguy(pc,2)){
  pb.vung.forEach(function(z){if(z.kieu!=="no"&&Math.abs(z.x-pc)<z.r+12)tMin=Math.min(tMin,z.t)});
  if(dtTrongLua(pc,12))tMin=Math.min(tMin,Math.max(0,DT_LUA.bao-pb.lua.t));
  for(i=6;i<420;i+=6){var a=pbNguy(pc+i,4),b=pbNguy(pc-i,4);if(!a||!b){s=!a&&!b?(d||1):a?-1:1;break}}
  if(s){if(player.skillCast&&!player.skillCast.mobile||player.hitStun>0)return s;if(i/moveSpeed()>tMin-.08&&!(player.dodgeCooldown>0)){player.face=s;dodge()}return s}
 }
 var lao=mobs.filter(function(m){return m.pb&&m.hp>0&&m.lao&&(pc-m.x-m.w/2)*m.face>-30&&(m.tt==="lao"&&Math.abs(pc-m.x-m.w/2)<170||m.tt==="baoLao"&&m.lao.bao-m.tg<.12&&Math.abs(pc-m.x-m.w/2)<m.lao.dai+60)})[0];
 if(lao){if(!(player.dodgeCooldown>0)&&lao.tt==="lao"&&!player.skillCast){player.face=-lao.face;dodge();return player.face}if(!player.skillCast){player.face=-lao.face;pbDo=true;return 0}}
 var bay=pb.dan.filter(function(q){var g=(pc-q.x)*Math.sign(q.vx);return g>0&&g<Math.abs(q.vx)*.24+16&&Math.abs(q.y+q.vy*.2-player.y-24)<46})[0];
 if(bay&&!player.skillCast){player.face=-(Math.sign(bay.vx)||1);pbDo=true;return 0}
 var dn=mobs.filter(function(m){return m.pb&&m.hp>0&&(m.anTu||m.laBoss)&&!PB_QUAI[m.loai].xa&&(m.tt==="bao"&&PB_QUAI[m.loai].bao-m.tg<.24||m.tt==="danh"&&!m.trung)&&(pc-m.x-m.w/2)*m.face>-20&&Math.abs(pc-m.x-m.w/2)<PB_QUAI[m.loai].tam*m.to+14})[0];
 if(dn&&!player.skillCast&&player.ground){player.face=-dn.face;pbDo=true;return 0}
 var veSuoi=vdAuto();if(veSuoi!==null)d=veSuoi;
 return d&&pbNguy(pc+d*16,2)?0:d;
}

