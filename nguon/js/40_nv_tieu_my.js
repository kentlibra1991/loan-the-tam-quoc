/*TIEU_MY_BAT_DAU*/
// =====================================================================
// GÓI v6.31 — HAI NHÂN VẬT, HAI Ô SAVE · TIỂU MỸ (nhân vật 2)
// NV, TM, nvKhoa nằm ở đầu tệp mã (chỗ đổi khóa lưu theo ô). Nhân vật 1 chỉ dùng phần A.
// Mọi thứ của Tiểu Mỹ nằm trong khối if(TM) ở phần B: khi chơi nhân vật 1 khối đó không chạy.
// =====================================================================
var TMA={"tm":{"cw":312,"ch":270,"chanX":161,"chanY":266,"cao":200,"src":"@@anh/TMA/tm_src.webp@@"},"loi":"@@anh/TMA/loi.webp@@","quang":"@@anh/TMA/quang.webp@@","thu":{"m":{"hon_bay":[[0,0,106,170,45,170],[108,0,107,172,46,172],[217,0,114,170,52,170],[333,0,111,171,49,171]],"hon_cao":[[446,0,117,171,45,171],[565,0,86,171,50,171],[653,0,145,157,23,157],[800,0,160,158,23,158],[962,0,95,170,49,170],[1059,0,91,171,46,171]],"ran_cho":[[1152,0,104,127,52,127],[1258,0,103,126,52,126],[1363,0,104,132,52,132],[0,174,104,122,52,122]],"ran_dau":[[106,174,106,123,53,123],[214,174,106,120,53,120]],"ran_chay":[[322,174,113,120,77,120],[437,174,114,120,78,120],[553,174,113,120,77,120],[668,174,113,118,77,118],[783,174,114,116,78,116],[899,174,116,116,79,116]],"ran_phun":[[1017,174,104,127,52,127],[1123,174,103,125,52,125],[1228,174,104,128,52,128],[1334,174,104,119,52,119],[0,304,103,126,52,126],[105,304,103,128,52,128]],"ran_tan":[[210,304,103,128,52,128],[315,304,103,125,52,125],[420,304,103,109,52,109],[525,304,105,74,52,74],[632,304,110,55,55,55]],"ca_boi":[[744,304,296,166,148,83],[1042,304,298,165,149,82],[0,472,300,146,150,73],[302,472,297,166,148,83]],"ca_dau":[[601,472,289,190,144,95],[892,472,298,212,149,106]],"ca_quat":[[1192,472,296,165,148,82],[0,686,298,225,149,112],[300,686,236,245,118,122],[538,686,233,259,116,129],[773,686,234,254,117,127],[1009,686,296,164,148,82]],"ca_bo":[[0,947,290,188,145,94],[292,947,293,257,146,128],[587,947,284,236,142,118],[873,947,300,235,150,117],[1175,947,248,256,124,128],[0,1206,298,166,149,83]],"kiem_bay":[[300,1206,199,45,100,22]],"kiem_troi":[[501,1206,36,186,18,186]],"kiem_cam":[[539,1206,59,186,30,186]]},"src":"@@anh/TMA/thu_src.webp@@"},"fx":{"danh_thuong":"@@anh/TMA/fx_danh_thuong.webp@@","trung_don":"@@anh/TMA/fx_trung_don.webp@@","doc_kiem_phi":"@@anh/TMA/fx_doc_kiem_phi.webp@@","truy_hon":"@@anh/TMA/fx_truy_hon.webp@@","kiem_tran":"@@anh/TMA/fx_kiem_tran.webp@@","van_kiem":"@@anh/TMA/fx_van_kiem.webp@@","trieu_hoi":"@@anh/TMA/fx_trieu_hoi.webp@@","khien_hon":"@@anh/TMA/fx_khien_hon.webp@@","hien_te":"@@anh/TMA/fx_hien_te.webp@@","u_linh_bo":"@@anh/TMA/fx_u_linh_bo.webp@@","kich_doc":"@@anh/TMA/fx_kich_doc.webp@@","thu_danh":"@@anh/TMA/fx_thu_danh.webp@@"},"icon":{"dkPhi":"@@anh/TMA/icon_dkPhi.webp@@","dkTam":"@@anh/TMA/icon_dkTam.webp@@","dkTruy":"@@anh/TMA/icon_dkTruy.webp@@","dkTran":"@@anh/TMA/icon_dkTran.webp@@","dkVan":"@@anh/TMA/icon_dkVan.webp@@","olThe":"@@anh/TMA/icon_olThe.webp@@","olGoi":"@@anh/TMA/icon_olGoi.webp@@","olKhien":"@@anh/TMA/icon_olKhien.webp@@","olHien":"@@anh/TMA/icon_olHien.webp@@","olCa":"@@anh/TMA/icon_olCa.webp@@","ltXa":"@@anh/TMA/icon_ltXa.webp@@","ltTam":"@@anh/TMA/icon_ltTam.webp@@","ltBo":"@@anh/TMA/icon_ltBo.webp@@","ltKich":"@@anh/TMA/icon_ltKich.webp@@","ltLan":"@@anh/TMA/icon_ltLan.webp@@"},"vat":{"ca_giay":"@@anh/TMA/vat_ca_giay.webp@@","hinh_ve":"@@anh/TMA/vat_hinh_ve.webp@@"},"vk":{"bo_ky_lan":"@@anh/TMA/vk_bo_ky_lan.webp@@","bo_tan_hoang":"@@anh/TMA/vk_bo_tan_hoang.webp@@","bo_tay_luong":"@@anh/TMA/vk_bo_tay_luong.webp@@","bo_thai_binh":"@@anh/TMA/vk_bo_thai_binh.webp@@","hiem":"@@anh/TMA/vk_hiem.webp@@","hk_chu_tuoc":"@@anh/TMA/vk_hk_chu_tuoc.webp@@","hk_hac_long":"@@anh/TMA/vk_hk_hac_long.webp@@","hk_thiet_ve":"@@anh/TMA/vk_hk_thiet_ve.webp@@","phe_ngo":"@@anh/TMA/vk_phe_ngo.webp@@","phe_nguy":"@@anh/TMA/vk_phe_nguy.webp@@","phe_thuc":"@@anh/TMA/vk_phe_thuc.webp@@","thuong":"@@anh/TMA/vk_thuong.webp@@","tinh_anh":"@@anh/TMA/vk_tinh_anh.webp@@"},"mat":"@@anh/TMA/mat.webp@@","nho":"@@anh/TMA/nho.webp@@"};
HERO_SKIN.tm=TMA.tm;Object.assign(SKIN_HANG,{trieu:6,bo:7,luot:8});

// ----- A. CHỌN NHÂN VẬT -----
var NV_DS=[null,{ten:"Kiếm Khách",mo:"Kiếm khí, trận bát quái và ngự kiếm",hinh:"kk",mau:"#9fd8ff"},{ten:"Tiểu Mỹ",mo:"Song kiếm độc, gọi oan hồn và linh thú",hinh:"tm",mau:"#c79bff"},{ten:"Vô Ảnh",mo:"Võ tăng tay không, tụ khí ra cước",hinh:"va",mau:"#ffc94a"},{ten:"Huyền Âm",mo:"Cầm sư, ghép ba nốt đàn thành Hợp Âm",hinh:"ha",mau:"#ff9dbb"},{ten:"Túy Long",mo:"Say rượu, chưởng rồng, càng đau càng mạnh",hinh:"tl",mau:"#ffb04a"},{ten:"Dương Yên",mo:"Thương kỵ, phi ngựa lấy đà rồi đâm xuyên hàng",hinh:"dy",mau:"#dfe8f2"},{ten:"Đường Vũ",mo:"Dù sắt giấu kim, ghim rồi thu, bẫy và nỏ",hinh:"dv",mau:"#bfe0f5"},{ten:"Bạch Diệm",mo:"Rìu xương, phân thân, tàng hình, chí mạng",hinh:"bd",mau:"#ff8a5c",mat:[[159.5,30.5],[166,31]]},{ten:"Ôn Hạc",mo:"Xích sắt giam trời, dồn đòn xé boss",hinh:"oh",mau:"#f0b45e",mat:[]},{ten:"Hồ Ly",mo:"Xạ thủ cáo lanh lẹ, đặt bẫy và nổ dấu ấn",hinh:"hl",mau:"#ff9d4a"}];
function nvDoc(o){ // tóm tắt ô save, đọc thẳng bộ nhớ thật
 try{var d=JSON.parse(window.localStorage.getItem(SAVE_KEY+(o>1?"__o"+o:""))||"null");if(!d||!d.character||d.moDau===0&&!(d.character.level>1))return null;
  return {lv:d.character.level||1,ten:typeof d.tenNV==="string"?d.tenNV:"",dh:d.danhHieu&&d.danhHieu.mo||0}}catch(e){return null}
}
function nvPhien(k,v){try{if(v===undefined){var r=sessionStorage.getItem(k);sessionStorage.removeItem(k);return r}sessionStorage.setItem(k,v)}catch(e){}return null}
function nvSang(o){ // đổi sang ô kia: ghi lựa chọn rồi tải lại trang
 try{window.localStorage.setItem(NV_KEY,String(o))}catch(e){showToast("Trình duyệt không cho lưu nên chưa đổi được nhân vật");return false}
 saveLocked=true;setAutoCombat(false);nvPhien("tamquoc_vao_thang","1");location.reload();return true;
}
function nvVeHinh(c,ma){ // hình đứng yên, chờ ảnh tải xong
 var o=skinNap(ma);if(!o){if(c.isConnected)setTimeout(function(){nvVeHinh(c,ma)},120);return}
 var g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);mdHero(g,ma,"idle",0,c.width/2,c.height-10,c.height-34,1);
}
// tiep: gọi khi chọn đúng nhân vật đang nạp. trongGame: mở từ MENU, phải lưu trước khi đổi
function nvMoChon(tiep,trongGame){
 var cu=el("nvChon");if(cu)cu.remove();
 var o=mk("div"),h=mk("div","nvKhung"),hai=mk("div","nvHai");o.id="nvChon";o.setAttribute("role","dialog");o.setAttribute("aria-label","Chọn nhân vật");
 h.appendChild(mk("h2","","CHỌN NHÂN VẬT"));h.appendChild(hai);
 NV_DS.forEach(function(N,i){if(!i)return;
  var N=NV_DS[i],d=nvDoc(i),kh=!d&&!!N.khoa&&N.khoa(),b=mk("button","nvThe"+(d?"":" moi")+(kh?" khoa":""));b.type="button";b.setAttribute("data-nv",i);b.style.setProperty("--nm",N.mau);
  var c=mk("canvas");c.width=300;c.height=280;b.appendChild(c);
  var t=mk("div","nvChu");t.appendChild(mk("b","",kh?"???":d&&d.ten||N.ten));t.appendChild(mk("small","",kh?"Hoàn thành Hồi 7 để đánh thức":N.mo));
  t.appendChild(mk("span","",d?"Lv. "+d.lv+(d.dh?" · "+NV_TEN_DH[i][Math.min(7,d.dh)-1]:""):kh?"Bằng nhân vật bất kỳ":"Chưa có nhân vật"));
  b.appendChild(t);b.appendChild(mk("em","",d?trongGame&&i===NV?"ĐANG CHƠI":"VÀO GAME":kh?"KHÓA":"TẠO MỚI"));
  b.onclick=function(){
   playSfx("bam");
   if(kh){b.classList.remove("rung");void b.offsetWidth;b.classList.add("rung");showToast("Hoàn thành Hồi 7 bằng nhân vật bất kỳ để đánh thức");return}
   if(i===NV){o.remove();if(tiep)tiep();return}
   if(trongGame&&!saveCharacter()){showToast("Chưa lưu được nhân vật nên chưa đổi");return}
   nvSang(i)};
  hai.appendChild(b);setTimeout(function(){kh?bdBong(c,N):nvVeHinh(c,N.hinh)},0); // chờ bảng gắn vào trang
 });
 var x=mk("button","nvDong",trongGame?"ĐÓNG":"QUAY LẠI");x.type="button";x.onclick=function(){playSfx("bam");o.remove()};h.appendChild(x);
 o.appendChild(h);document.body.appendChild(o);var nay=hai.querySelector('[data-nv="'+NV+'"]');nay.focus({preventScroll:true});hai.scrollTop=nay.offsetTop-hai.offsetTop-(hai.clientHeight-nay.offsetHeight)/2; // mở ra là thấy ngay nhân vật đang chọn
 o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();o.remove()}else if(e.key!=="Tab"&&e.key!=="Enter"&&e.key!==" ")e.stopPropagation()});
}
var NV_TEN_DH=[null,DANH_HIEU.map(function(m){return m.ten}),["Dị Nữ","Độc Y Nữ","Trấn Hồn Sứ","Dẫn Hồn Sứ","La Sát Nữ","Ngũ Độc Thánh Nữ","Vạn Linh Thần Nữ"],["Khổ Hạnh Tăng","Hộ Thôn Tăng","Tróc Quỷ Tăng","Độ Vong Tăng","Kim Cang","La Hán","Vô Ảnh Tôn Giả"],["Cầm Nữ","Nhạc Sư","Ngự Âm Sư","Đoạn Hồn Cầm","Tuyệt Âm","Thiên Âm Thánh Nữ","Huyền Âm Tiên Tử"],["Hành Khất","Túy Khách","Trúc Bổng Hiệp","Ngự Long Sứ","Túy Hiệp","Long Đầu Bang Chủ","Túy Long Tửu Thánh"],["Nghĩa Nữ","Thương Kỵ","Phi Mã Hiệu Úy","Bạch Mã Đô Úy","Hồng Anh Tướng","Dương Môn Nữ Tướng","Thương Thần"],["Ám Khách","Tán Khách","Xảo Tượng","Phi Châm Sứ","Thiên Cơ Lang","Đường Môn Chưởng Sự","Lê Hoa Tán Thánh"],["Dã Viên","Ẩn Viên","Liệp Ảnh","Cốt Phủ Sứ","Bạch Viên Vương","Hoang Thần Sứ","Chu Yếm Tái Thế"],["Thiết Thủ","Tỏa Hồn Sứ","Đoạt Mệnh Xích","Phán Quan U Minh","Trấn Ngục Hầu","Nghiệp Hỏa Đô Úy","Cửu U Xiềng Vương"],["Sơn Hồ Tập Sự","Phóng Tiễn Khách","Mật Lâm Truy Ảnh","Hồ Hỏa Trảo Sư","Phá Trận Linh Hồ","Cửu Vĩ Vọng Nguyệt","Thiên Hồ Trấn Thế"]];
MD_CHON_NV=function(tiep){nvMoChon(tiep,false)};
function nvDoi(){
 if(pb||bmHt){showToast("Hãy ra khỏi phó bản hoặc chuyến đi trước");return}
 if(!macTraTruoc())return;nvMoChon(null,true);
}
// Vừa đổi ô xong: bỏ màn tiêu đề, vào thẳng khi thanh tải chạy hết
var _mdMoDe=mdMoDe;mdMoDe=function(){
 _mdMoDe();if(nvPhien("tamquoc_vao_thang")!=="1")return;
 (function cho(){var t=el("mdTai");if(t&&!t.classList.contains("xong")){setTimeout(cho,60);return}if(md.man==="de")mdBatDau()})();
};
// Tệp save của nhân vật này không nhập nhầm sang ô của nhân vật kia
var _parseSave=parseSaveFile;parseSaveFile=function(t){
 var r=_parseSave(t),n=r.save.nv>=2&&r.save.nv<NV_DS.length?Number(r.save.nv):1;if(n!==NV)throw Error("đây là save của "+NV_DS[n].ten+". Hãy đổi sang nhân vật đó rồi nhập");return r;
};
(function(){
 var s=mk("style");s.id="nvCss";s.textContent="#nvChon{position:fixed;inset:0;z-index:9200;display:flex;align-items:center;justify-content:center;padding:10px max(10px,env(safe-area-inset-right)) 10px max(10px,env(safe-area-inset-left));background:#0d0812ee;color:#f3e2c8;font-family:'GD Icon','Be Vietnam Pro',system-ui,sans-serif;touch-action:manipulation}"
 +".nvKhung{width:min(820px,100%);max-height:100%;display:flex;flex-direction:column;align-items:center;gap:10px;min-height:0}.nvKhung h2{margin:0;font-size:20px;letter-spacing:0;color:#ffe3a0}"
 // một cột dọc ở mọi cỡ màn hình, cuộn trong khung: hình, tên và mô tả bên trái, nút bên phải
 +".nvHai{display:flex;flex-direction:column;gap:8px;width:100%;flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}.nvThe{flex:none;display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:96px;padding:4px 14px 4px 6px;border:2px solid #6b4a22;border-radius:12px;background:linear-gradient(100deg,color-mix(in srgb,var(--nm) 18%,#1b1320),#150f1a 62%);color:inherit;font:inherit;text-align:left;cursor:pointer;touch-action:pan-y}"
 +".nvThe:hover,.nvThe:focus-visible{border-color:var(--nm);outline:none}.nvThe:active{transform:translateY(1px)}.nvThe canvas{flex:none;width:auto;height:104px}.nvThe.moi canvas{filter:brightness(.75)}"
 +".nvChu{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.nvChu b{font-size:18px;color:var(--nm);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nvChu small{font-size:13px;line-height:1.35;color:#d8c9b4}.nvChu span{font-size:12.5px}.nvThe em{flex:none;min-width:116px;box-sizing:border-box;padding:13px 12px;border-radius:9px;background:#8a2117;border:1px solid #f0d79a;color:#fff3d6;font:800 13.5px 'Be Vietnam Pro',system-ui;text-align:center;white-space:nowrap}.nvThe.moi em{background:#33261d;border-color:#b98d4c}"
 +".nvDong{min-height:42px;padding:0 20px;border:1px solid #8a6a3c;border-radius:9px;background:#33261d;color:#f3e2c8;font:700 13px 'Be Vietnam Pro',system-ui;cursor:pointer}"
 +"@media(max-width:480px){.nvThe{gap:6px;padding:4px 8px 4px 2px}.nvThe canvas{height:86px}.nvThe em{min-width:88px;padding:12px 6px;font-size:12px}.nvChu b{font-size:16px}.nvChu small{font-size:12px}}@media(max-height:430px){.nvKhung{gap:6px}.nvKhung h2{font-size:16px}.nvThe{min-height:80px;padding-top:2px;padding-bottom:2px}.nvThe canvas{height:76px}.nvThe em{padding:11px 12px}.nvDong{min-height:36px}}"
 +".tmNho{position:absolute;left:50%;transform:translateX(-50%);bottom:1px;white-space:nowrap;z-index:3;padding:0 3px;border-radius:5px;background:#170e1fdd;color:#ffe9a8;font:800 10px/14px system-ui;pointer-events:none;font-variant-numeric:tabular-nums}.tmNho:empty{display:none}.tmNho.song{color:#aef5c8}.tmNho.het{color:#ff9d8a}"
 +".tmSo{width:64px;min-height:40px;box-sizing:border-box;border:1px solid #b98d6b;border-radius:9px;background:#fff7e6;color:#4a2b18;font:700 14px system-ui;text-align:center}.bmThe i img.tmVat{width:34px;height:34px;object-fit:contain;display:block}";
 document.head.appendChild(s);
 var r=mk("div","settingsRow"),d=mk("div"),b=mk("button","","ĐỔI NHÂN VẬT");d.appendChild(mk("b","","Đổi nhân vật"));d.appendChild(mk("small","","Mỗi nhân vật có save, túi đồ, kho và vàng riêng. Nhân vật đang chơi được lưu trước khi đổi."));b.type="button";b.id="nvDoi";b.onclick=nvDoi;r.appendChild(d);r.appendChild(b);
 var p=el("menuPaneSystem");p.insertBefore(r,p.firstChild);
})();
var _skinDon=skinDon;skinDon=function(){if(!el("nvChon"))_skinDon()};

// ----- B. TIỂU MỸ -----
var TM_VAT={ca_giay:{ten:"Cá Chép Giấy",gia:30,mo:"Dùng 20 tờ mỗi lần gọi Cá Chép Oán Linh."},hinh_ve:{ten:"Hình Vẽ Kỳ Lân",gia:100,mo:"Dùng 20 tờ mỗi lần gọi Triệu Độc Kỳ Lân."}},TM_CHONG=200,TM_TON=20;
function tmLaVat(it){return !!it&&typeof it.tmVat==="string"&&TM_VAT.hasOwnProperty(it.tmVat)}
function tmVatHopLe(it){return TM&&tmLaVat(it)&&Number.isInteger(it.n)&&it.n>0&&it.n<=TM_CHONG} // cho parseSaveFile
function tmMuaThe(){}  // thẻ ở tiệm Bình Minh, khối dưới gán lại
function tmAnhDat(){return null}
function tmVet(){return false}
if(TM){(function(){
// Số để chỉnh. hon: Oán Khí · doc: tầng độc · ca, lan: máu theo phần của chủ, nhịp đòn (giây)
var C={honDay:10,honNhan:1.5,honTa:3,docTran:5,docGiay:5,docSat:.05,
 oan:{giay:15,nhip:1.2,he:[.14,.02],tam:300},ran:{giay:18,nhip:1.5,he:[.35,.07],tam:260,ganh:.25,ganhMau:[.2,.04]},
 ca:{ten:"Cá Chép Oán Linh",vat:"ca_giay",skill:"olCa",giay:[50,50,50],mau:[1.5,2,2.5],nhip:1.6,he:[.7,.15],lon:8,heLon:[1.6,.4],tam:104,rong:135,cao:84,m:"#ff9db0"},
 lan:{ten:"Độc Kỳ Lân",vat:"hinh_ve",skill:"ltLan",giay:[90,135,180],mau:[3,4,5],nhip:1.4,he:[.8,.2],lon:6,heLon:[1.6,.4],tam:104,rong:155,cao:104,m:"#8be06a",toa:180,toaSat:.01,toaBoss:3},
 so:3,xa:520};
var mauDoc="#b9f06a",mauTim="#c79bff",S={hon:0,ds:[],ran:null,ca:null,lan:null,kiem:[],phi:[],nuoc:[],tran:[],cat:1,noi:0},anh={},cho=null,X=TMA.thu.m;
function img(k,src){return anh[k]||(anh[k]=newImg(src))}
function coAnh(i){return !!i&&i.complete&&i.naturalWidth>0}
Object.keys(TMA.fx).forEach(function(k){img("fx_"+k,TMA.fx[k])});img("thu",TMA.thu.src);img("loi",TMA.loi);img("quang",TMA.quang);

// ----- 1. Kỹ năng -----
function h(a,b){return function(r){return a+b*r}}
skillBranches.length=0;skillBranches.push({id:"dk",name:"ĐỘC KIẾM",note:"Kiếm và độc",color:"#c79bff"},{id:"ol",name:"OAN LINH",note:"Hồn và máu",color:"#8fb8ff"},{id:"lt",name:"LINH THÚ",note:"Thú và độc",color:"#9be08a"});
skillDefs.length=0;[
 {id:"dkPhi",branch:"dk",name:"Độc Kiếm Phi",icon:"🗡️",kind:"active",req:1,step:2,max:5,mp:8,cd:3.2,dur:.42,impact:.18,range:320,mult:h(.8,.1),effect:function(r){return "Phóng 2 phi kiếm xuyên hàng địch, mỗi kiếm "+pct(this.mult(r))+" sát thương và 1 tầng độc."}},
 {id:"dkTam",branch:"dk",name:"Vạn Độc Tâm Kinh",icon:"📖",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(.04*r)+" sát thương, +"+pct(.12*r)+" sát thương độc."}},
 {id:"dkTruy",branch:"dk",name:"Truy Hồn Kiếm",icon:"⚔️",kind:"active",req:8,step:2,max:5,mp:18,cd:9,dur:.6,impact:.12,range:380,mult:h(.4,.08),effect:function(r){return "6 thanh kiếm xoay quanh người rồi tự tìm địch gần, mỗi thanh "+pct(this.mult(r))+" sát thương."}},
 {id:"dkTran",branch:"dk",name:"Ngũ Độc Kiếm Trận",icon:"🌀",kind:"active",req:14,step:2,max:5,mp:20,cd:12,dur:.55,impact:.24,range:300,mult:h(1.2,.2),effect:function(r){return "5 thanh kiếm cắm xuống, gây "+pct(this.mult(r))+" sát thương rồi để lại đầm độc 6 giây: "+pct(.35+.05*r)+" mỗi giây, chậm 30%, thêm độc mỗi 2 giây."}},
 {id:"dkVan",branch:"dk",name:"Vạn Kiếm Quy Địa",icon:"☄️",kind:"active",ult:true,req:38,step:8,max:3,mp:45,cd:90,dur:1.5,impact:.36,range:9999,mult:h(2,.8),effect:function(r){return "TUYỆT KỸ · Mưa kiếm 3 đợt xuống mọi kẻ địch trên bản đồ, mỗi đợt "+pct(this.mult(r))+" sát thương và 1 tầng độc."}},
 {id:"olThe",branch:"ol",name:"Linh Thể",icon:"👻",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(.08*r)+" HP tối đa."}},
 {id:"olGoi",branch:"ol",name:"Gọi Oan Hồn",icon:"👻",kind:"active",req:3,step:2,max:5,mp:24,cd:16,dur:.6,impact:.12,range:320,mult:h(C.oan.he[0],C.oan.he[1]),so:function(r){return r>=5?5:r>=3?4:3},effect:function(r){return "Gọi "+this.so(r)+" oan hồn trong 15 giây, mỗi hồn cào "+pct(this.mult(r))+" sát thương mỗi 1,2 giây."}},
 {id:"olKhien",branch:"ol",name:"Khiên Hồn",icon:"🛡️",kind:"active",self:true,req:10,step:2,max:5,mp:20,cd:18,dur:.4,impact:.12,range:0,effect:function(r){return "Khiên bằng "+pct(.12+.04*r)+" HP tối đa trong 8 giây. Mỗi oan hồn đang có thêm 2%, tối đa 10%."}},
 {id:"olHien",branch:"ol",name:"Hiến Tế",icon:"💥",kind:"active",self:true,req:16,step:2,max:5,mp:25,cd:22,dur:.5,impact:.25,range:0,mult:h(.8,.12),effect:function(r){return "Cho nổ mọi oan hồn và linh xà, mỗi con "+pct(this.mult(r))+" sát thương trong 110px. Hồi "+pct(.06+.02*r)+" HP, thêm 3% mỗi con, giải độc, cháy và chậm."}},
 {id:"olCa",branch:"ol",name:"Cá Chép Oán Linh",icon:"🐟",kind:"active",ult:true,req:35,step:8,max:3,mp:30,cd:0,dur:1.1,impact:.35,range:9999,vat:"ca_giay",mult:h(.7,.15),effect:function(r){return "TUYỆT KỸ · Tốn 20 Cá Chép Giấy. Cá chép có "+pct(C.ca.mau[r-1])+" HP của bạn, theo đánh 50 giây: quật đuôi "+pct(this.mult(r))+", mỗi 8 giây bổ xuống "+pct(1.6+.4*r)+" và choáng 1 giây."}},
 {id:"ltXa",branch:"lt",name:"Gọi Linh Xà",icon:"🐍",kind:"active",req:5,step:2,max:5,mp:20,cd:20,dur:.6,impact:.12,range:320,mult:h(C.ran.he[0],C.ran.he[1]),effect:function(r){return "Linh xà theo 18 giây, phun nọc "+pct(this.mult(r))+" sát thương mỗi 1,5 giây kèm độc. Gánh thay bạn 25% sát thương, tới khi hết "+pct(.2+.04*r)+" HP."}},
 {id:"ltTam",branch:"lt",name:"Ngự Linh Tâm Pháp",icon:"💠",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+12*r+" nội lực tối đa, +"+(.8*r).toFixed(1)+" nội lực mỗi giây, hồn và thú +"+pct(.04*r)+" sát thương."}},
 {id:"ltBo",branch:"lt",name:"U Linh Bộ",icon:"💨",kind:"active",req:12,step:2,max:5,mp:16,cd:9,dur:.38,impact:.04,range:230,effect:function(r){return "Lướt 230px, không trúng đòn khi lướt. Kẻ địch trên đường dính "+Math.min(5,1+r)+" tầng độc."}},
 {id:"ltKich",branch:"lt",name:"Kích Độc",icon:"☠️",kind:"active",req:18,step:2,max:5,mp:16,cd:8,dur:.5,impact:.22,range:300,mult:h(.4,.06),effect:function(r){return "Cho nổ độc trên mọi kẻ địch trong 300px, mỗi tầng "+pct(this.mult(r))+" sát thương, rồi lây 2 tầng sang kẻ gần đó."}},
 {id:"ltLan",branch:"lt",name:"Triệu Độc Kỳ Lân",icon:"🦄",kind:"active",ult:true,req:42,step:8,max:3,mp:40,cd:0,dur:1.1,impact:.35,range:9999,vat:"hinh_ve",mult:h(.8,.2),effect:function(r){return "TUYỆT KỸ · Tốn 20 Hình Vẽ Kỳ Lân. Kỳ lân có "+pct(C.lan.mau[r-1])+" HP của bạn, theo đánh "+C.lan.giay[r-1]+" giây: vồ "+pct(this.mult(r))+", mỗi 6 giây dậm gấp đôi và choáng 1 giây. Độc tỏa 180px bào 1% máu hiện tại."}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:TMA.icon[d.id]}});
skillById.scale=skillById.olKhien;skillById.dash=skillById.ltBo; // tên cũ mà phần chung còn gọi: khiên trên thanh trạng thái, cú lướt
selectedSkill="dkPhi";KHIEN_LOP[0][1]=mauTim;
[["dkPhi","slash"],["dkTruy","whirl"],["dkTran","slash"],["dkVan","meteor"],["olGoi","roar"],["olKhien","scale"],["olHien","phoenix"],["olCa","wargod"],["ltXa","roar"],["ltBo","dash"],["ltKich","phoenix"],["ltLan","wargod"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
function rank(id){return skillRank(id)}
function mucThu(){return 1+.04*rank("ltTam")}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}

// ----- 2. Hiệu ứng: ô ảnh 258, neo tính theo ô gốc 416 -----
function veO(n,i,x,y,k,ay,al,sx){var a=anh["fx_"+n];if(!coAnh(a)||al<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,al===undefined?1:al);ctx.imageSmoothingQuality="high";ctx.translate(x,y);ctx.scale((sx||1)*k,k);ctx.drawImage(a,i%3*258,(i/3|0)*258,258,258,-129,-(ay||208)*.62,258,258);ctx.restore()}
function fx(n,seq,x,y,k,them){var d=0;seq.forEach(function(q){d+=q[1]});var f=vfx("tmfx",x,y,d,them);f.n=n;f.seq=seq;f.k=k;return f}
var _dsv=drawSkillVfx;drawSkillVfx=function(f,a,e){
 if(f.type==="tmhon"){ // hồn bay về người
  var u=1-a,x=(giua()-f.x)*u*u,y=(player.y+18-f.y)*u*u-40*Math.sin(u*3.14),r=9;ctx.globalAlpha=Math.min(1,a*3)*.9;var g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,"#f3eaff");g.addColorStop(.4,"#b98cff");g.addColorStop(1,"rgba(120,60,220,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();return true}
 if(f.type!=="tmfx")return _dsv(f,a,e);
 var t=f.max-f.life,i=0;while(i<f.seq.length-1&&t>=f.seq[i][1]){t-=f.seq[i][1];i++}
 var cuoi=i===f.seq.length-1?1-Math.max(0,t/f.seq[i][1]-.35)/.65:1;veO(f.n,f.seq[i][0],0,0,f.k,f.ay,cuoi*(f.al||1),f.sx);return true;
};
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?anh.thu:_knAnh(id)}; // chiêu của Tiểu Mỹ luôn có hình riêng, khỏi chớp màn hình
veKnGom=function(d,c){ // tụ khí tím quanh người trước khi ra chiêu
 for(var j=0;j<9;j++){var q=(c*1.5+j*.37)%1,g=j*2.4,r=8+50*(1-q);ctx.globalAlpha=q*Math.min(1,c*3)*.8;ctx.fillStyle=j%3===2?"#140a1e":j%3?"#c79bff":"#bfe3ff";ctx.beginPath();ctx.arc(Math.cos(g)*r,6+Math.sin(g)*r*.8,1.2+2*q,0,7);ctx.fill()}
};
knVoKhien=function(){fx("khien_hon",[[5,.22]],0,-14,.5,{follow:true})};
veKnTruoc=function(){
 if(player.shieldHp>0){var t=8-player.shieldTimer,i=t<.1?0:t<.22?1:[2,3,2,4,3,4][Math.floor(t/.2)%6];veO("khien_hon",i,giua(),chan()-41,.5,208,t<.5?.95:.4+.35*player.shieldHp/player.shieldMax)}
 veTruoc();
};

// ----- 3. Độc và Oán Khí -----
function docThem(o,n){
 if(!o||!(o.hp>0)||o.vat||o.dead)return;
 o.tmDoc=Math.min(C.docTran,(o.tmDocT>0?o.tmDoc||0:0)+n);o.tmDocT=C.docGiay;if(!(o.tmTick>0))o.tmTick=.5;
}
function docTick(dt){
 skillTargets().forEach(function(t){
  var o=t.ref;if(!(o.tmDocT>0))return;o.tmDocT-=dt;o.tmTick-=dt;if(o.tmDocT<=0){o.tmDoc=0;return}
  if(o.tmTick>0)return;o.tmTick+=.5;gay(t,skillDamage()*C.docSat*o.tmDoc*(1+.12*rank("dkTam"))*.5,"độc",0,mauDoc,true);
 });
}
// Sát thương không chí mạng, không hiệu ứng bộ: độc, hồn, thú. ten: ghi vào bảng /dps
function gay(t,d,ten,choang,mau,nhe){
 var o=t.ref;if(!targetAlive(t))return;d=Math.max(1,Math.round(d));var cu=stNguon;stNguon=ten;
 try{
  if(t.kind==="mob")d=anTuNhanDon(o,d,nhe);floatDamage(t.x+(nhe?10:0),o.y-(nhe?2:24),d,mau);if(!nhe)spawnParticles(t.x,t.y,mau,4,90);
  if(t.kind==="boss"){damageBoss(d,true);return}
  if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;if(!nhe)o.hitFlash=.14;
  if(o.hp<=0){handleMobKill(o,ten);return}
  if(choang&&t.kind==="mob"&&!o.laBoss&&!o.vat)o.stunT=Math.max(o.stunT||0,tinhAnh(o)?choang*.5:choang);
 }finally{stNguon=cu}
}
function honThem(n,x,y){for(var i=0;i<Math.min(n,3);i++)vfx("tmhon",x+(i-1)*12,y,.5+i*.08);S.hon=Math.min(C.honDay,S.hon+n)}
var _kill=handleMobKill;handleMobKill=function(m,s){var da=m.killCredited;_kill(m,s);if(!da&&m.killCredited&&!m.vat&&m.x!==undefined)honThem(tinhAnh(m)?C.honTa:1,m.x+m.w/2,m.y+m.h/2)};
function honBoss(){ // boss: mỗi 5% máu đánh được là một hồn
 mobs.filter(function(m){return m.laBoss}).concat(boss?[boss]:[]).forEach(function(b){
  var q=Math.floor((1-Math.max(0,b.hp)/(b.max||1))*20+1e-6);if(b.tmMoc===undefined||q<b.tmMoc)b.tmMoc=q;if(q>b.tmMoc){honThem(q-b.tmMoc,b.x+b.w/2,b.y+b.h/2);b.tmMoc=q}});
}

// ----- 4. Ra chiêu -----
function demVat(k){return inventory.reduce(function(s,it){return s+(it&&it.tmVat===k?it.n:0)},0)}
function truVat(k,n){for(var i=inventory.length-1;i>=0&&n>0;i--){var it=inventory[i];if(!it||it.tmVat!==k)continue;var a=Math.min(n,it.n);it.n-=a;n-=a;if(it.n<=0)inventory.splice(i,1)}selectedItem=-1;renderInventory()}
function gan(tam,cao,x,y){x=x===undefined?giua():x;y=y===undefined?player.y+player.h/2:y;return skillTargets().filter(function(t){var c=Math.abs(t.y-y);if(t.kind==="boss")c=Math.max(0,c-55);return Math.abs(t.x-x)<=tam&&c<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function lyDo(id){ // "" là ra được
 var d=skillById[id];if(!d)return "";
 if(id==="olCa"&&S.ca)return "Cá chép đang ở đây, còn "+Math.ceil(S.ca.t)+" giây";
 if(id==="ltLan"&&S.lan)return "Kỳ lân đang ở đây, còn "+Math.ceil(S.lan.t)+" giây";
 if(d.vat&&!(pb&&pb.moMan)&&demVat(d.vat)<TM_TON)return "Cần "+TM_TON+" "+TM_VAT[d.vat].ten+", đang có "+demVat(d.vat)+". Mua ở tiệm Bình Minh";
 if(id==="ltKich"&&!gan(d.range,150).some(function(t){return t.ref.tmDocT>0}))return "Chưa có kẻ địch nào trúng độc ở gần";
 if(id==="ltBo"&&player.climbing)return "Không lướt được khi đang leo thang";
 return "";
}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];
 if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){showToast(l);return false}}
 if(!_cast(ix))return false;
 if(d.vat&&!(pb&&pb.moMan)){truVat(d.vat,TM_TON);saveCharacter()}
 var nhan=d.mult&&id!=="olGoi"&&id!=="ltXa"&&id!=="olCa"&&id!=="ltLan"&&S.hon>=C.honDay;
 player.skillCast.tmN=nhan?C.honNhan:1;if(nhan){S.hon=0;floatDamage(giua(),player.y-34,"OÁN KHÍ ×1,5",mauTim)}
 return true;
};
function heSo(){return player.skillCast&&player.skillCast.tmN||1}
function goiHon(n,x,y,k,them){fx("trieu_hoi",[[0,.1],[1,.12],[2,.14],[3,.2],[4,.14],[5,.14]],x,y+5,k,Object.assign({ay:364},them||{}))}
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
Object.assign(skillActions,{
 dkPhi:function(d,r,dir){var n=heSo();[0,.12].forEach(function(t,j){later(t,function(){if(player.dead)return;var x=giua()+dir*34,y=chan()-(j?51:36);fx("doc_kiem_phi",[[3,.1]],x+dir*10,y,.34,{face:dir});S.phi.push({x:x,y:y,dir:dir,left:d.range,hit:[],mult:d.mult(r)*n,age:0});playSfx("swing")})})},
 dkTruy:function(d,r){var n=heSo();S.kiem=[];for(var i=0;i<6;i++)S.kiem.push({i:i,t:0,di:.45+i*.09,mult:d.mult(r)*n})},
 dkTran:function(d,r,dir){var n=heSo(),t=gan(d.range,90).filter(function(q){return (q.x-giua())*dir>-30})[0],x=Math.max(90,Math.min(map().width-90,t?t.x:giua()+dir*130));S.tran=S.tran.filter(function(z){return z.t<5.6}).slice(-1);S.tran.push({x:x,y:floorUnder(x,chan()),t:0,mult:d.mult(r)*n,ve:(.35+.05*r)*n,nhip:1,doc:0,no:false})},
 dkVan:function(d,r){var n=heSo();for(var w=0;w<3;w++)(function(w){later(w*.42,function(){
   if(player.dead)return;var ds=skillTargets(),ve=ds.filter(function(t){return t.x>camera-60&&t.x<camera+W+60}).slice(0,9);
   ve.forEach(function(t,i){mua(t.x+(w-1)*22,Math.min(420,t.ref.y+t.ref.h),.55+.05*(w%2),i*.03)});for(var i=0;i<4&&ve.length+i<7;i++)mua(camera+W*(.12+.25*i+.06*w),420,.5,i*.05);
   later(.17,function(){ds.forEach(function(t){if(hitSkillTarget(t,"dkVan",d.mult(r)*n,{}))docThem(t.ref,1)});shakePower=Math.max(shakePower,9);playSfx("no")})})})(w)},
 olGoi:function(d,r){var so=d.so(r),f=player.face||1;S.ds=[];for(var i=0;i<so;i++){var x=giua()+f*(50+i*34)*(i%2?-1:1);x=Math.max(30,Math.min(map().width-30,x));S.ds.push({x:x,y:chan(),face:f,t:C.oan.giay,xuat:.4+i*.1,cd:.6+i*.15,i:i,danh:0,he:d.mult(r),map:currentMap});(function(x,i){later(i*.1,function(){goiHon(1,x,chan(),.42)})})(x,i)}},
 olKhien:function(d,r){player.shieldMax=player.shieldHp=Math.round(player.maxHp*(.12+.04*r+Math.min(.1,.02*S.ds.length)));player.shieldTimer=8},
 olHien:function(d,r){
  var n=heSo(),ds=S.ds.map(function(o){return {x:o.x,y:o.y}});if(S.ran)ds.push({x:S.ran.x,y:S.ran.y});S.ds=[];S.ran=null;
  ds.forEach(function(o,i){later(i*.06,function(){fx("hien_te",[[0,.06],[1,.07],[2,.12],[3,.12],[4,.12],[5,.14]],o.x,o.y-40,.6);
   later(.1,function(){gan(110,85,o.x,o.y-24).forEach(function(t){hitSkillTarget(t,"olHien",d.mult(r)*n,{push:6})});shakePower=Math.max(shakePower,6);playSfx("no")})})});
  var v=Math.min(player.maxHp-player.hp,player.maxHp*Math.min(.34,.06+.02*r+.03*ds.length));player.hp+=v;player.poisonTimer=player.burnTimer=player.slowTimer=0;updateHpUI();
  floatDamage(giua(),player.y-16,"+"+Math.round(v)+" HP","#8df0a4");fx("khien_hon",[[0,.1],[1,.14],[5,.2]],0,-14,.46,{follow:true})},
 olCa:function(d,r){thuGoi("ca",r)},
 ltLan:function(d,r){thuGoi("lan",r)},
 ltXa:function(d,r){var f=player.face||1,x=Math.max(30,Math.min(map().width-30,giua()-f*50));S.ran={x:x,y:floorUnder(x,chan()),face:f,t:C.ran.giay,xuat:.4,cd:.7,phun:0,tan:0,he:d.mult(r),mau:player.maxHp*(C.ran.ganhMau[0]+C.ran.ganhMau[1]*r),map:currentMap,lac:0};goiHon(1,x,S.ran.y,.42)},
 ltBo:function(d,r,dir){player.dash={dir:dir,t:.3,hit:{indexOf:function(){return 0}},mult:0,stun:0,ghost:9,tm:[],doc:Math.min(5,1+r)};player.inv=Math.max(player.inv||0,.45);player.vy=Math.min(player.vy||0,0);
  fx("u_linh_bo",[[0,.08],[1,.18],[2,.22]],giua()+dir*115,chan()-38,.42,{face:dir,sx:2.1})},
 ltKich:function(d,r){var n=heSo(),ds=gan(d.range,150).filter(function(t){return t.ref.tmDocT>0&&t.ref.tmDoc>0}).map(function(t){return [t,t.ref.tmDoc]});
  ds.forEach(function(q){q[0].ref.tmDoc=0;q[0].ref.tmDocT=0});
  ds.forEach(function(q,i){later(i*.05,function(){var t=q[0],o=t.ref,x=o.x+o.w/2,y=o.y+o.h/2;fx("kich_doc",[[0,.05],[1,.07],[2,.13],[3,.12],[4,.12],[5,.13]],x,y,.5);if(targetAlive(t))hitSkillTarget(t,"ltKich",d.mult(r)*q[1]*n,{});playSfx("no");
   gan(110,90,x,y).forEach(function(z){if(z.ref!==o)docThem(z.ref,2)})})});shakePower=Math.max(shakePower,5)}
});
function mua(x,y,k,tre){later(tre,function(){fx("van_kiem",[[0,.1],[1,.06],[2,.14],[3,.1],[4,.1],[5,.12]],x,y+5,k,{ay:362})})}

// ----- 5. Cá chép và kỳ lân: có máu, bị quái và boss đánh -----
function thuMau(k){return maxHp()*C[k].mau[Math.max(1,rank(C[k].skill))-1]}
function thuDat(o){var f=player.face||1;o.x=Math.max(40,Math.min(map().width-40,giua()-f*(o.k==="ca"?70:118)));o.y=floorUnder(o.x,chan());o.face=f;o.map=currentMap;o.lac=0;o.v=0;o.di=false;o.px=undefined;o.danh=null;o.inv=Math.max(o.inv||0,.8)}
function thuTao(k,t,hp){return {k:k,t:t,hp:hp,cd:.8,lon:3,toa:1,toaB:C[k].toaBoss||0,inv:1,dau:0,xuat:.45,mo:1}}
function thuGoi(k,r){S[k]=thuTao(k,C[k].giay[r-1],1);thuDat(S[k]);S[k].x=Math.max(50,Math.min(map().width-50,giua()+(player.face||1)*95));goiHon(1,S[k].x,S[k].y,.8);shakePower=Math.max(shakePower,8);playSfx("boss");combatMessage(C[k].ten.toUpperCase());saveCharacter()}
function thuCo(k){var o=S[k];return !!o&&!player.dead&&!(hkThat&&hkThat.dead)&&o.map===currentMap&&!(o.xuat>0)}
function thuDs(){return ["ca","lan"].filter(thuCo).map(function(k){return S[k]})}
function thuThay(o,fn){ // trong lượt tính của quái, người chơi là hình nhân ở chỗ con thú
 if(hkBia||!thuCo(o.k))return;
 var g=player,b={x:o.x-15,y:o.y-48,w:30,h:48,vx:0,vy:0,hp:1e9,maxHp:1e9,mp:0,inv:Math.max(0,o.inv),face:o.face||1,ground:true,dead:false,blocking:false,climbing:false,curseTimer:1e9},r;
 hkBia=b;hkThat=g;player=b;try{r=fn()}finally{player=g;hkBia=hkThat=null}
 o.inv=Math.max(o.inv,b.inv);if(b.hp<1e9)thuDau(o,(1e9-b.hp)/HK_CB.chiu*(kimThan()?1-KIM_THAN.giam:1));return r; // giảm đòn như chủ, bỏ hệ số riêng của đồng hành
}
function thuDau(o,n){
 o.dau=.18;o.hp-=n/thuMau(o.k);if(o.hp>0||S[o.k]!==o)return;
 S[o.k]=null;floatDamage(o.x,o.y-C[o.k].cao-14,"TAN BIẾN",C[o.k].m);fx("trieu_hoi",[[4,.14],[5,.2]],o.x,o.y+5,.8,{ay:364});spawnParticles(o.x,o.y-40,C[o.k].m,24,150);playSfx("boss");showToast(C[o.k].ten+" đã bị đánh tan");saveCharacter();
}
function nham(m){
 var ds=thuDs();if(!ds.length||m.hp<=0||m.vat||m.bmNo||m.bmCuop||map().safe){m.tmN="";return null}
 if(m.laBoss){if(m.tt!==m.tmTt){if(!m.tt)m.tmN=Math.random()<.3?ds[Math.floor(Math.random()*ds.length)].k:"";m.tmTt=m.tt}return thuCo(m.tmN)?S[m.tmN]:null}
 if(m.attackState||m.tt||m.quet>0||m.an>0)return thuCo(m.tmN)?S[m.tmN]:null;
 var c=m.x+m.w/2,b=Math.abs(giua()-c),nh=null;
 ds.forEach(function(o){var cao=Math.abs(o.y-m.y-m.h);if(m.fly)cao=Math.max(0,cao-150);var a=Math.abs(o.x-c)+(m.tmN===o.k?-14:14);if(cao<60&&a<b){b=a;nh=o}});
 m.tmN=nh?nh.k:"";return nh;
}
var _quanh=hkQuanh;hkQuanh=function(fn,dt){var g=_quanh(fn,dt);return function(m,i){var o=nham(m);if(o)thuThay(o,function(){fn(m,i)});else g(m,i)}};
var _quanhBoss=hkQuanhBoss;hkQuanhBoss=function(dt,fn){
 var ds=thuDs();if(!ds.length){boss.tmN="";_quanhBoss(dt,fn);return}
 var ban=boss.telegraph>0||boss.xung>0;
 if(!ban&&boss.attackTimer>.3)boss.tmN="";else if(!ban&&boss.tmLuot!==boss.attackCount){boss.tmLuot=boss.attackCount;var g=ds.filter(function(o){return Math.abs(o.x-boss.x-boss.w/2)<480});boss.tmN=g.length&&Math.random()<.3?g[Math.floor(Math.random()*g.length)].k:""}
 if(thuCo(boss.tmN))thuThay(S[boss.tmN],fn);else _quanhBoss(dt,fn);
};
var _trung=hkTrung;hkTrung=function(x,y,rx,ry){cho=null;if(_trung(x,y,rx,ry))return true;cho=thuDs().filter(function(o){return !(o.inv>0)&&Math.abs(x-o.x)<rx+10&&Math.abs(y-o.y+30)<ry+10})[0]||null;return !!cho};
var _thay=hkThay;hkThay=function(fn){if(cho){var o=cho;cho=null;return thuThay(o,fn)}return _thay(fn)};
var _kia=hkKia;hkKia=function(fn){var b=hkBia;cho=null;_kia(fn);if(!b)thuDs().forEach(function(o){thuThay(o,fn)})};
// Linh xà gánh một phần đòn đánh vào chủ
var _hap=absorbDamage;absorbDamage=function(n){
 var o=S.ran;if(!hkBia&&o&&!(o.xuat>0)&&n>0){var a=Math.min(o.mau,n*C.ran.ganh);o.mau-=a;n-=a;floatDamage(o.x,o.y-62,"-"+Math.round(a),mauDoc);if(o.mau<=0){S.ran=null;S.tan={x:o.x,y:o.y,face:o.face,t:0}}}
 return _hap(n);
};
function ganThu(o,tam,cao){return skillTargets().filter(function(t){return Math.abs(t.x-giua())<=300&&Math.abs(t.x-o.x)<=tam+t.ref.w/2&&Math.abs(t.y-(o.y-34))<=(t.kind==="boss"||t.ref.laBoss?130:cao||80)}).sort(function(a,b){return Math.abs(a.x-o.x)-Math.abs(b.x-o.x)})}
var DON={quat:{dai:.95,trung:.38,k:[0,.15,.3,.4,.6,.8],b:"ca_quat"},bo:{dai:1,trung:.53,k:[0,.12,.3,.42,.52,.8],b:"ca_bo"},vo:{dai:.62,trung:.32,k:[0,.1,.2,.3,.4,.5],b:"attack"},dam:{dai:.85,trung:.45,k:[0,.12,.26,.42,.55,.7],b:"dam"}};
function buocK(a,t){var i=0;while(i<a.length-1&&t>=a[i+1])i++;return i}
function thuTick(o,dt){
 var Q=C[o.k],r=Math.max(1,rank(Q.skill)),D,ds,m;
 o.t-=dt;if(o.t<=0||!rank(Q.skill)){S[o.k]=null;fx("trieu_hoi",[[4,.14],[5,.2]],o.x,o.y+5,.8,{ay:364});saveCharacter();return}
 if(player.dead)return;
 if(o.map!==currentMap||Math.abs(o.x-giua())>C.xa)thuDat(o);
 o.inv=Math.max(0,o.inv-dt);o.dau=Math.max(0,o.dau-dt);if(o.xuat>0){o.xuat-=dt;return}
 o.lac=player.ground&&!player.climbing&&Math.abs(chan()-o.y)>20?(o.lac||0)+dt:0;if(o.lac>1.2)thuDat(o);
 o.cd-=dt;o.lon-=dt;
 if(o.k==="lan"){o.toa-=dt;o.toaB-=dt;if(o.toa<=0){var bB=o.toaB<=0;o.toa+=1;if(bB)o.toaB=Q.toaBoss;ganThu(o,Q.toa,120).forEach(function(t){var B=t.kind==="boss"||t.ref.laBoss;if(t.ref.vat||B&&!bB)return;gay(t,t.ref.hp*Q.toaSat,Q.ten,0,mauDoc,true)})}}
 if(o.danh){
  D=DON[o.danh.l];o.danh.t+=dt;o.v=0;o.chay=0;o.px=giua();
  if(!o.danh.no&&o.danh.t>=D.trung){o.danh.no=true;var to=o.danh.l==="bo"||o.danh.l==="dam",he=(to?Q.heLon[0]+Q.heLon[1]*r:Q.he[0]+Q.he[1]*r)*mucThu(),x=o.x+o.face*(to&&o.k==="ca"?70:to?0:52),d=skillDamage()*he;
   if(to){fx("thu_danh",o.k==="ca"?[[1,.18],[2,.2]]:[[4,.18],[5,.22]],x,o.y+6,.85,{ay:355});shakePower=Math.max(shakePower,7);playSfx("boss");gan(Q.rong,90,x,o.y-30).forEach(function(t){gay(t,d,Q.ten,1,Q.m)});if(o.k==="ca")o.x=Math.max(40,Math.min(map().width-40,x))}
   else{fx("thu_danh",[[o.k==="ca"?0:3,.2]],x+o.face*14,o.k==="ca"?o.y+4:o.y-40,.5,{face:o.face,ay:o.k==="ca"?350:208});playSfx("swing");ganThu(o,Q.tam).filter(function(t){return (t.x-o.x)*o.face>-34}).slice(0,C.so).forEach(function(t){gay(t,d,Q.ten,0,Q.m)})}}
  if(o.danh.t>=D.dai)o.danh=null;return}
 ds=map().safe?[]:ganThu(o,420);m=ds[0];
 diTheo(o,m?m.x-(Math.sign(m.x-o.x)||1)*(o.k==="ca"?44:50):giua()-phiaSau(o,dt)*(o.k==="ca"?78:124),dt,m?26:34,m?12:8);
 o.x=Math.max(40,Math.min(map().width-40,o.x));o.y=Math.min(floorUnder(o.x,o.y),o.y+620*dt);
 if(!m)return;var xa=Math.abs(m.x-o.x);if(!o.chay)o.face=Math.sign(m.x-o.x)||o.face;
 if(o.lon<=0&&xa<=Q.rong-20){o.lon=Q.lon;o.cd=Math.max(o.cd,.9);o.danh={l:o.k==="ca"?"bo":"dam",t:0};o.face=Math.sign(m.x-o.x)||o.face}
 else if(o.cd<=0&&xa<=Q.tam+m.ref.w/2){o.cd=Q.nhip;o.danh={l:o.k==="ca"?"quat":"vo",t:0};o.face=Math.sign(m.x-o.x)||o.face}
}

// ----- 6. Mỗi khung hình -----
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dash&&player.dash.tm)gan(34,70).concat(gan(60,70).filter(function(t){return Math.abs(t.x-giua())<34+t.ref.w/2})).forEach(function(t){if(player.dash.tm.indexOf(t.ref)<0){player.dash.tm.push(t.ref);docThem(t.ref,player.dash.doc)}});
 if(player.dead){S.ds=[];S.ran=null;S.kiem=[];S.phi=[];S.nuoc=[];S.tran=[]}
 if(dialogOpen)return;
 docTick(dt);honBoss();if(S.ca)thuTick(S.ca,dt);if(S.lan)thuTick(S.lan,dt);if(player.dead)return;
 honTick(dt);ranTick(dt);kiemTick(dt);tranTick(dt);
};
function honTick(dt){
 if(!S.ds.length)return;var dich=map().safe?[]:gan(C.oan.tam,130);
 S.ds=S.ds.filter(function(o){
  o.t-=dt;if(o.t<=0){spawnParticles(o.x,o.y-34,mauTim,8,60);return false}
  if(o.map!==currentMap||Math.abs(o.x-giua())>C.xa){o.map=currentMap;o.x=giua();o.y=chan()}
  if(o.xuat>0){o.xuat-=dt;return true}
  var t=dich.length?dich[o.i%dich.length]:null,b=o.i%2?1:-1,x=t?t.x+b*(30+t.ref.w*.3):giua()+(o.i-(S.ds.length-1)/2)*40,y=t?Math.min(420,t.ref.y+t.ref.h):chan(),dx=x-o.x,dy=y-o.y,v=(t?330:240)*dt;
  o.x+=Math.sign(dx)*Math.min(Math.abs(dx),Math.max(v*Math.min(1,Math.abs(dx)/50),.4));o.y+=Math.sign(dy)*Math.min(Math.abs(dy),v);o.bay=Math.abs(dx)>14;
  if(t)o.face=Math.sign(t.x-o.x)||o.face;else if(o.bay)o.face=Math.sign(dx);else o.face=player.face||1;
  o.cd-=dt;if(o.danh>0){var c=o.danh;o.danh-=dt;if(c>.24&&o.danh<=.24&&o.td&&targetAlive(o.td))gay(o.td,skillDamage()*o.he*mucThu(),"Oan Hồn",0,mauTim)}
  else if(t&&o.cd<=0&&Math.abs(dx)<26&&Math.abs(dy)<40){o.cd=C.oan.nhip;o.danh=.48;o.td=t}
  return true});
}
function ranTick(dt){
 if(S.tan&&(S.tan.t+=dt)>.55)S.tan=null;var o=S.ran;if(!o)return;
 o.t-=dt;if(o.t<=0){S.ran=null;S.tan={x:o.x,y:o.y,face:o.face,t:0};return}
 if(o.map!==currentMap||Math.abs(o.x-giua())>C.xa||o.lac>1.2){o.map=currentMap;o.x=Math.max(30,Math.min(map().width-30,giua()-(player.face||1)*50));o.y=floorUnder(o.x,chan());o.lac=0;o.px=undefined;o.v=0}
 if(o.xuat>0){o.xuat-=dt;return}
 o.lac=player.ground&&!player.climbing&&Math.abs(chan()-o.y)>20?o.lac+dt:0;o.cd-=dt;
 if(o.phun>0){var c=o.phun;o.phun-=dt;o.v=0;o.chay=0;o.px=giua();if(c>.26&&o.phun<=.26&&o.td&&targetAlive(o.td)){S.nuoc.push({x:o.x+o.face*24,y:o.y-40,t:o.td,he:o.he,age:0});playSfx("swing")}return}
 diTheo(o,giua()-phiaSau(o,dt)*52,dt,26,8);o.x=Math.max(30,Math.min(map().width-30,o.x));o.y=Math.min(floorUnder(o.x,o.y),o.y+620*dt);
 if(o.cd>0||map().safe)return;var t=gan(C.ran.tam,120,o.x,o.y-30)[0];if(!t)return;o.cd=C.ran.nhip;o.phun=.5;o.td=t;o.face=Math.sign(t.x-o.x)||o.face;
}
function kiemTick(dt){
 S.phi=S.phi.filter(function(p){
  var b=Math.min(p.left,640*dt);p.x+=p.dir*b;p.left-=b;p.age+=dt;
  skillTargets().forEach(function(t){if(p.hit.indexOf(t.ref)>=0||Math.abs(t.x-p.x)>=26+t.ref.w/2||Math.abs(t.y-p.y)>=34+t.ref.h/2)return;p.hit.push(t.ref);if(hitSkillTarget(t,"dkPhi",p.mult,{dir:p.dir,push:6}))docThem(t.ref,1);fx("doc_kiem_phi",[[4,.1]],t.x,p.y,.38,{face:p.dir});fx("trung_don",[[3,.06],[4,.1],[5,.14]],t.x,p.y,.28);playSfx("hit")});
  if(p.left<=0){fx("doc_kiem_phi",[[5,.14]],p.x,p.y,.4,{face:p.dir});return false}return p.x>-60&&p.x<map().width+60});
 S.kiem=S.kiem.filter(function(k){
  k.t+=dt;var a=k.t*6.6+k.i*1.047;if(k.t<k.di){k.x=giua()+Math.cos(a)*47;k.y=chan()-48+Math.sin(a)*21;k.a=Math.atan2(Math.cos(a)*21,-Math.sin(a)*47);return true}
  if(!k.bay){var ds=gan(skillById.dkTruy.range,170);if(!ds.length){k.cho=(k.cho||0)+dt;if(k.cho>1.2)return false;k.x=giua()+Math.cos(a)*47;k.y=chan()-48+Math.sin(a)*21;k.a=Math.atan2(Math.cos(a)*21,-Math.sin(a)*47);return true}k.bay=true;k.u=0;k.dich=ds[k.i%ds.length];k.x0=k.x;k.y0=k.y;playSfx("swing")}
  k.u+=dt/.28;var o=k.dich.ref,X1=o.x+o.w/2,Y1=o.y+o.h/2+(k.i%3-1)*8,e=Math.min(1,k.u*k.u),nx=k.x0+(X1-k.x0)*e,ny=k.y0+(Y1-k.y0)*e-36*Math.sin(Math.min(1,k.u)*3.14);k.a=Math.atan2(ny-k.y,nx-k.x);k.x=nx;k.y=ny;
  if(k.u<1)return true;fx("truy_hon",[[3,.05],[4,.09],[5,.1]],X1,Y1,.28);if(targetAlive(k.dich)&&hitSkillTarget(k.dich,"dkTruy",k.mult,{}))playSfx("hit");return false});
 S.nuoc=S.nuoc.filter(function(p){
  p.age+=dt;var o=p.t.ref,x=o.x+o.w/2,y=o.y+o.h/2,dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),b=560*dt;p.a=Math.atan2(dy,dx);
  if(d<=b+14){fx("u_linh_bo",[[5,.18]],x,y,.34);if(targetAlive(p.t)){gay(p.t,skillDamage()*p.he*mucThu(),"Linh Xà",0,mauDoc);docThem(o,1)}return false}
  p.x+=dx/d*b;p.y+=dy/d*b;return p.age<1.2});
}
function tranTick(dt){
 S.tran=S.tran.filter(function(z){
  z.t+=dt;function trong(){return gan(160,80,z.x,z.y-30)}
  if(!z.no&&z.t>.2){z.no=true;shakePower=Math.max(shakePower,6);playSfx("no");trong().forEach(function(t){if(hitSkillTarget(t,"dkTran",z.mult,{slow:.8}))docThem(t.ref,1)})}
  if(z.no&&(z.nhip-=dt)<=0&&z.t<6.3){z.nhip+=1;z.doc++;trong().forEach(function(t){gay(t,skillDamage()*z.ve,"Kiếm Trận",0,mauTim);if(z.doc%2===0)docThem(t.ref,1);if(t.kind==="mob"&&t.ref.hp>0)t.ref.slowT=Math.max(t.ref.slowT||0,1.1)})}
  return z.t<6.4});
}
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.kiem=[];S.phi=[];S.nuoc=[];S.tran=[];S.tan=null};

// ----- 7. Vẽ hồn, thú (tọa độ thế giới, gốc ở mặt đất 420) -----
function veKhung(ten,i,x,y,k,f,al,rot){var a=X[ten][i%X[ten].length];if(!coAnh(anh.thu)||!a)return;ctx.save();ctx.globalAlpha=al===undefined?1:al;ctx.imageSmoothingQuality="high";ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.scale(f<0?-k:k,k);ctx.drawImage(anh.thu,a[0],a[1],a[2],a[3],-a[4],-a[5],a[2],a[3]);ctx.restore()}
function bongChan(x,y,r,al,m){ctx.save();ctx.globalAlpha=al;ctx.fillStyle="#07040c";ctx.beginPath();ctx.ellipse(x,y-1,r,r*.17,0,0,7);ctx.fill();if(m){ctx.globalAlpha=al*1.4;ctx.strokeStyle=m;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y-1,r*1.12,r*.21,0,0,7);ctx.stroke()}ctx.restore()}
function caoChim(o){var D=o.danh;return D&&D.l==="bo"?90*Math.sin(Math.min(1,D.t/.55)*3.14):0}
function veThu(o,now){
 if(!thuCo(o.k))return;var D=o.danh&&DON[o.danh.l],al,i,che=Math.abs(o.x-giua())<40||!!boss&&!boss.dead&&Math.abs(o.x-boss.x-boss.w/2)<70;o.mo+=((che?.6:1)-o.mo)*.15;al=o.mo*Math.min(1,o.t*2);
 bongChan(o.x,o.y,o.k==="ca"?34:46,.3*al,C[o.k].m);
 if(o.k==="ca"){var y=o.y-34-caoChim(o)+(D?0:3*Math.sin(now/260)),a=D?D.b:o.dau>.02?"ca_dau":"ca_boi";i=D?buocK(D.k,o.danh.t):o.dau>.02?(o.dau>.09?1:0):Math.floor(now/130)%4;veKhung(a,i,o.x,y,.5,o.face,al);return}
 var P=PB_ANH.ky_lan_doc;if(!P||!coAnh(P.img))return;var ten=D?D.b:o.dau>.02?"hit":o.chay?"run":"idle";i=D?buocK(D.k,o.danh.t):o.dau>.02?(o.dau>.09?1:0):o.chay?Math.floor((o.buoc||0)/26)%6:Math.floor(now/230)%4;
 var f=P.m[ten][Math.min(i,P.m[ten].length-1)],k=.5;ctx.save();ctx.globalAlpha=al*.16*(1+.3*Math.sin(now/300));ctx.fillStyle="#6fd24a";ctx.beginPath();ctx.ellipse(o.x,o.y-2,C.lan.toa*.92,15,0,0,7);ctx.fill();ctx.globalAlpha=al;ctx.imageSmoothingQuality="high";ctx.translate(o.x,o.y+1);if(o.face<0)ctx.scale(-1,1);ctx.drawImage(P.img,f[0],f[1],f[2],f[3],-f[4]*k,-f[5]*k,f[2]*k,f[3]*k);ctx.restore();
}
function veThuTren(o){
 if(!thuCo(o.k))return;var Q=C[o.k],y=o.y-Q.cao-caoChim(o)-8,w=56;ctx.save();ctx.globalAlpha=.95;ctx.fillStyle="#170e0f";khungVe(o.x-w/2-1,y-1,w+2,6);ctx.fillStyle=o.hp<.3?"#ff8a4a":Q.m;ctx.fillRect(o.x-w/2,y,w*Math.max(0,o.hp),4);
 ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#14101a";ctx.fillStyle=Q.m;var s=Q.ten+" · "+Math.ceil(o.t)+"s";ctx.strokeText(s,o.x,y-4);ctx.fillText(s,o.x,y-4);ctx.restore();
}
var _veHk=veHk;veHk=function(base){
 _veHk(base);if(player.dead)return;var now=performance.now();ctx.save();ctx.translate(0,base-420);
 S.tran.forEach(function(z){if(z.t>.35)[-80,80].forEach(function(d,j){veO("kiem_tran",3+(Math.floor(z.t*6)+j)%3,z.x+d,z.y+8,.72,300,Math.min(1,(z.t-.35)/.25,(6.4-z.t)/.5)*.9)})});
 if(S.lan)veThu(S.lan,now);if(S.ca)veThu(S.ca,now);
 var o=S.ran;if(o&&!(o.xuat>0)){bongChan(o.x,o.y,17,.3);var p=o.phun>0;veKhung(p?"ran_phun":o.chay?"ran_chay":"ran_cho",p?Math.min(5,Math.floor((.5-o.phun)/.5*6)):Math.floor(o.chay?(o.buoc||0)/12:now/200),o.x,o.y,.46,o.face,1)}
 if(S.tan)veKhung("ran_tan",Math.min(4,Math.floor(S.tan.t/.11)),S.tan.x,S.tan.y,.46,S.tan.face,1);
 S.ds.forEach(function(g){if(g.xuat>0)return;var y=g.y-5+4*Math.sin(now/250+g.i*1.7),al=Math.min(.9,g.t*2,(C.oan.giay-g.t)*3);bongChan(g.x,g.y,13,.2*al);if(g.danh>0)veKhung("hon_cao",Math.min(5,Math.floor((.48-g.danh)/.08)),g.x,y,.43,g.face,al);else veKhung("hon_bay",Math.floor(now/140)+g.i,g.x,y,.43,g.face,al)});
 ctx.restore();
};
var _veHkTren=veHkTren;veHkTren=function(base){_veHkTren(base);if(player.dead)return;ctx.save();ctx.translate(0,base-420);thuDs().forEach(veThuTren);ctx.restore()};
function veTruoc(){ // kiếm, nọc, tầng độc: vẽ trước nhân vật
 var now=performance.now();
 S.tran.forEach(function(z){for(var i=0;i<5;i++){var x=z.x+(i-2)*62,u=(z.t-i*.05)/.12;if(u<0)continue;var al=Math.min(1,u*2,(6.4-z.t)/.4);veKhung("kiem_cam",0,x,z.y+3-(1-Math.min(1,u))*190,.29,1,al);var q=z.t-i*.05-.12;if(q>=0&&q<.27)veO("kiem_tran",q<.05?0:q<.15?1:2,x,z.y+5,.36,316)}});
 S.phi.forEach(function(p){veO("doc_kiem_phi",Math.floor(p.age*15)%3,p.x,p.y,.42,208,1,p.dir)});
 S.kiem.forEach(function(k){if(k.x===undefined)return;if(k.bay)veO("truy_hon",Math.floor(now/66)%3,k.x-Math.cos(k.a)*24,k.y,.28,208,.9,k.dich.ref.x+k.dich.ref.w/2<k.x0?-1:1);veKhung("kiem_bay",0,k.x,k.y,.2,1,Math.min(1,k.t*5),k.a)});
 S.nuoc.forEach(function(p){var a=anh.fx_u_linh_bo;if(!coAnh(a))return;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);var i=3+Math.floor(p.age*12)%2;ctx.scale(.24,.24);ctx.drawImage(a,i%3*258,258,258,258,-129,-129,258,258);ctx.restore()});
 mobs.concat(boss&&!boss.dead?[boss]:[],eliteAdds).forEach(function(m){if(!(m.tmDocT>0)||!(m.hp>0)||!m.tmDoc)return;var cx=m.x+m.w/2;ctx.save();for(var i=0;i<m.tmDoc;i++){ctx.globalAlpha=.95;ctx.fillStyle="#2a1244";ctx.beginPath();ctx.arc(cx+(i-(m.tmDoc-1)/2)*8,m.y+m.h+13,3.6,0,7);ctx.fill();ctx.fillStyle="#b9f06a";ctx.beginPath();ctx.arc(cx+(i-(m.tmDoc-1)/2)*8,m.y+m.h+13,2.3,0,7);ctx.fill()}ctx.restore()});
}

// ----- 8. Hình người, ba nhát, ánh sáng song kiếm -----
skinMa=function(){return "tm"};dhMaCua=function(){return "tm"};mdSkin=function(){return "tm"};
AS_BAC[1]=.4;asBac=function(){return uiPrefs.sang===false?0:1}; // ánh sáng theo cảnh giữ mức nhẹ: danh hiệu chỉ làm sáng song kiếm
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=TMA.nho});DD_MUI.tm=[-22,-70];
[["attack",1,3,-3],["attack",2,4,-3],["attack",1,3,-7]].forEach(function(q,i){var a=q[0],to=i===2;DD_THE[i+1]={nho:[a,q[1],q[3],0,-3],gong:[a,q[1],q[3]-3,0,to?-9:-6],vung:[a,q[2],to?7:3,0,to?5:3],cham:[a,q[2],to?12:7,0,to?9:6],thu1:[a,q[2],to?11:6,0,to?7:4],thu2:[a,5],giu:to?60:36,thu:to?150:80}});
Object.assign(DON_DANH.mau,{t1:"#E9DFFF",t2:"#C3A0F5",t3:"#8B52D6",vien:"#1D0A34",v1:"#E8FBFF",v2:"#BFE3FF",v3:"#6A8FE0"});
// Vệt chém bằng tranh. s: nhát đang vẽ, k: tuổi vệt (0 mới hiện, 2 đủ, từ 3 tan dần)
tmVet=function(c,s,k,x,y,m){
 var a=anh.fx_danh_thuong;if(!coAnh(a))return true;var n=s.n-1,V=DD_HINH[s.n],i=k<2?n:n+3,z=[.46,.54,.62][n]*(k===0?.88:1),X0=[34,36,56][n]; // tâm vệt trước người
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.setTransform(m.a*s.h*z,0,0,m.d*z,m.a*(x+s.h*X0)+m.e,m.d*(y-17)+m.f);c.globalAlpha=k<3?1:Math.max(0,1-(k-2)/(V.vo+1));c.drawImage(a,i%3*258,(i/3|0)*258,258,258,-129,-129,258,258);c.restore();return true;
};
var _ddTrung=ddTrung;ddTrung=function(ds,wx,wy,nang){
 _ddTrung(ds,wx,wy,nang);var ket=player.attackStage===3;
 ds.slice(0,3).forEach(function(d){var o=d.ref;fx("trung_don",ket?[[0,.05],[1,.08],[3,.07],[4,.12],[5,.14]]:[[0,.05],[1,.08],[2,.1]],o.x+o.w/2,o.y+o.h/2,ket?.38:.28)});if(ket)ds.forEach(function(d){docThem(d.ref,1)});
};
// Khung tay chiêu: [hàng, [giây, cột]...]
var TAY={dkPhi:["skill",[0,0],[.08,1],[.18,3],[.34,4]],dkTruy:["trieu",[0,1],[.45,3]],dkTran:["skill",[0,0],[.08,1],[.22,3],[.45,5]],dkVan:["bo",[0,0],[.1,1],[.24,2],[.36,3],[.7,4],[1.35,5]],
 olGoi:["trieu",[0,0],[.08,1],[.35,3]],ltXa:["trieu",[0,0],[.08,1],[.35,3]],olKhien:["trieu",[0,0],[.1,1]],olHien:["trieu",[0,1],[.22,3]],olCa:["trieu",[0,0],[.12,1],[.4,3],[.75,4],[1,5]],ltLan:["trieu",[0,0],[.12,1],[.4,3],[.75,4],[1,5]],ltKich:["trieu",[0,1],[.2,4],[.42,5]],ltBo:["luot",[0,0],[.06,1],[.2,2],[.31,3]]};
var _khung=heroKhung;heroKhung=function(p,now,moving,air,ap){
 if(!p.dead&&!(p.hitStun>0)){var c=p.skillCast,T=c&&TAY[c.id];if(T){var i=1;while(i<T.length-1&&c.elapsed>=T[i+1][0])i++;return {dt:T[0],col:T[i][1],face:c.face||p.face||1}}
  if(!c&&p.dodgeTime>0){var u=1-p.dodgeTime/.22;return {dt:"luot",col:Math.min(3,Math.floor(u*4)),face:p.face||1}}}
 return _khung(p,now,moving,air,ap);
};
var to={};function toMau(k,m){var i=anh[k];if(!coAnh(i))return null;if(to[k])return to[k];var c=document.createElement("canvas");c.width=i.naturalWidth;c.height=i.naturalHeight;var g=c.getContext("2d");g.drawImage(i,0,0);g.globalCompositeOperation="source-in";g.fillStyle=m;g.fillRect(0,0,c.width,c.height);return to[k]=c}
var SANG=[0,.28,.4,.52,.64,.76,.88,1]; // độ sáng song kiếm theo danh hiệu 0–7
var _veHero=veHero;veHero=function(c,p,now,moving,air,ap){
 var mo=danhHieu.mo,o=skinDung(),i;
 if(o&&mo>=7&&!p.dead){ // Vạn Linh Thần Nữ: khói xanh lá bốc chậm
  c.save();c.globalCompositeOperation="lighter";for(i=0;i<9;i++){var u=(now/2600+i*.113)%1,x=Math.sin(i*2.4+now/1500)*(17-6*u),r=13+15*u;c.globalAlpha=.34*Math.sin(u*3.14);c.drawImage(asTron(i%3?"70,200,120":"150,240,150"),x-r,SKIN_CHAN-6-u*84-r,r*2,r*2)}c.globalAlpha=.4+.1*Math.sin(now/420);c.drawImage(asTron("70,200,120"),-34,SKIN_CHAN-7,68,13);c.restore()}
 if(!_veHero(c,p,now,moving,air,ap))return false;
 if(!mo||p.dead)return true;
 var h=heroKhung(p,now,moving,air,ap),s=o.s,k=SKIN_CAO/s.cao,cw=s.cw/2,ch=s.ch/2,q=toMau("quang","#4f9dff"),l=toMau("loi","#cfeaff"),m=SANG[mo],n=.9+.1*Math.sin(now/380);
 c.save();c.imageSmoothingQuality="high";c.scale(h.face<0?-1:1,1);c.globalCompositeOperation="lighter";
 function ve(a,al){if(a){c.globalAlpha=Math.min(1,al);c.drawImage(a,h.col*cw,SKIN_HANG[h.dt]*ch,cw,ch,-s.chanX*k,SKIN_CHAN-s.chanY*k,s.cw*k,s.ch*k)}}
 ve(q,m*n);if(m>.6)ve(q,(m-.6)*1.6*n);ve(l,m*.75);c.restore();return true;
};
// Khung chạy của tấm hình lệch nhau vài px: kéo thân về cùng một trục
var TM_CHAY=[-4,1,7,4,-1,-1],_veTm=veHero;veHero=function(c,p,now,moving,air,ap){
 var h=heroKhung(p,now,moving,air,ap),d=h.dt==="run"&&!p.dead?TM_CHAY[h.col]*SKIN_CAO/200:0;if(!d)return _veTm(c,p,now,moving,air,ap);
 c.save();c.translate(h.face<0?d:-d,0);var r=_veTm(c,p,now,moving,air,ap);c.restore();return r;
};
// Danh hiệu: tên riêng, không đổi hình, song kiếm sáng dần
DANH_HIEU.forEach(function(m,i){m.ten=NV_TEN_DH[2][i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var o=el("dhPane"),t=o.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();o.appendChild(mk("h4","","SONG KIẾM"));o.appendChild(mk("div","dhKe",danhHieu.mo?"Ánh kiếm xanh bậc "+danhHieu.mo+"/7"+(danhHieu.mo>=7?", kèm linh khí xanh lá quanh người.":". Danh hiệu càng cao, song kiếm càng sáng."):"Có danh hiệu thì song kiếm bắt đầu phát sáng, danh hiệu càng cao càng sáng."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=(danhHieu.mo>=7?"Linh khí xanh lá hộ thân":"Song kiếm sáng hơn")+" · +1% HP, +1% công"};

// ----- 9. Vũ khí: cùng chỉ số, đổi tên và hình thành song kiếm -----
var KB={hl_than_thuong:["hk_hac_long","Hắc Long Song Nha"],tv_tram_quan:["hk_thiet_ve","Bạch Hổ Song Nha"],ct_kiem:["hk_chu_tuoc","Chu Tước Song Vũ"],tb_cuu_tiet:["bo_thai_binh","Lôi Phù Song Kiếm"],tl_bao_chua:["bo_tay_luong","Huyết Lang Song Kiếm"],kl_giac_kiem:["bo_ky_lan","Kỳ Lân Song Giác"],th_thai_a:["bo_tan_hoang","Can Tương Mạc Tà"],vd_tuoc_danh:["bo_tan_hoang","Tước Danh Song Kiếm"]};
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=TMA.vk[KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"DEX")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"DEX")});
[["shu","phe_thuc"],["wei","phe_nguy"],["wu","phe_ngo"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=TMA.vk[q[1]];PHE_IMG[q[0]].weapon=newImg(TMA.vk[q[1]])}});
var TV=[["thuong","Thanh Đồng Song Kiếm"],["hiem","Miêu Ngân Song Kiếm"],["tinh_anh","Lam Văn Song Kiếm"]],TP={shu:["phe_thuc","Bạch Hạc Song Kiếm"],wei:["phe_nguy","Huyền Thiết Song Kiếm"],wu:["phe_ngo","Xích Lân Song Kiếm"]};
function vkMa(it){var r=Number(it.rarity)||0;return TV[r]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
tmAnhDat=function(it){return it&&it.slot==="weapon"&&!boCua(it)?img("vk_"+vkMa(it)[0],TMA.vk[vkMa(it)[0]]):null};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon);inventory=inventory.filter(function(it){return it.tmVat===undefined||tmVatHopLe(it)});inventory.concat(kho).forEach(function(it){if(tmLaVat(it))vatDien(it)})};
var _icon=iconHTML;iconHTML=function(it,size){
 if(tmLaVat(it))return '<img alt="" src="'+TMA.vat[it.tmVat]+'" style="height:'+size+';max-width:100%;object-fit:contain;vertical-align:middle;pointer-events:none">';
 if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=TMA.vk[vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}
};

// ----- 10. Chỉ số: STR của đồ tính vào DEX, INT chỉ cho nội lực -----
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="DEX"});
(function(){
 var s=el("strVal").parentNode;s.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="DEX: tăng công, sát thương kỹ năng, chí mạng, tốc chạy<br>INT: tăng nội lực · VIT: tăng HP tối đa";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","TIỂU MỸ");
})();
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();var v=+equippedStat("str").toFixed(1);el("dexVal").textContent=character.dex+(v?" (+"+v+")":"")};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();var v=+equippedStat("str").toFixed(1);Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="DEX")d.lastChild.textContent=character.dex+(v?" (+"+v+")":"")})};

// ----- 11. Vật phẩm chồng được, tiệm Bình Minh -----
function vatDien(it){var V=TM_VAT[it.tmVat];it.name=V.ten;it.icon="📜";it.slot="vat_pham";it.rarity=2;it.special=true;it.value=0;return it}
function vatTao(k,n){return vatDien({id:itemSeq++,tmVat:k,n:n})}
function choTrong(k){return inventory.reduce(function(s,it){return s+(it&&it.tmVat===k?TM_CHONG-it.n:0)},0)+(50-inventory.length)*TM_CHONG}
function mua1(k,n){
 var V=TM_VAT[k],g;n=Math.floor(Number(n));if(!V||!(n>0)){BMG.bao("Nhập số tờ muốn mua");return}
 n=Math.min(n,9999,choTrong(k));if(n<=0){BMG.bao("Túi đồ đã đầy");return}g=n*V.gia;if(character.gold<g){BMG.bao("Thiếu "+bmSo(g-character.gold)+" vàng");return}
 character.gold-=g;var c=n;inventory.forEach(function(it){if(c>0&&it&&it.tmVat===k&&it.n<TM_CHONG){var a=Math.min(c,TM_CHONG-it.n);it.n+=a;c-=a}});while(c>0){var q=Math.min(c,TM_CHONG);inventory.push(vatTao(k,q));c-=q}
 selectedItem=-1;updateCharacterUI();renderInventory();saveCharacter();playSfx("vang");BMG.bao("Đã mua "+n+" "+V.ten+" · -"+bmSo(g)+" vàng");bmVeBang();
}
BM_NUT.tmmua=function(n){var k=n.getAttribute("data-vat"),s=n.getAttribute("data-so");mua1(k,s||(document.getElementById("tmSo_"+k)||{}).value)};
tmMuaThe=function(the,nut,v){Object.keys(TM_VAT).forEach(function(k){var V=TM_VAT[k];function b(s){return nut("tmmua",s?"MUA "+s:"MUA",s&&v<s*V.gia,' data-vat="'+k+'"'+(s?' data-so="'+s+'"':""))}
 the('<img class="tmVat" alt="" src="'+TMA.vat[k]+'">',V.ten,V.mo+" Giá "+V.gia+" vàng mỗi tờ. Đang có <u>"+demVat(k)+"</u>.",b(20)+b(100)+'<input class="tmSo" id="tmSo_'+k+'" type="number" inputmode="numeric" min="1" max="9999" placeholder="Số" aria-label="Số '+V.ten+' muốn mua">'+b(0))})};
// Bảng của tiệm vẽ lại mỗi giây: giữ số đang gõ
var _bmVe=bmVeBang;bmVeBang=function(){var g={},f=document.activeElement&&document.activeElement.id;Object.keys(TM_VAT).forEach(function(k){var e=document.getElementById("tmSo_"+k);if(e)g[k]=e.value});_bmVe();Object.keys(g).forEach(function(k){var e=document.getElementById("tmSo_"+k);if(e&&e.value!==g[k])e.value=g[k];if(e&&f===e.id)e.focus({preventScroll:true})})};
var _oHTML=oHTML;oHTML=function(it,v){return tmLaVat(it)?iconHTML(it,"28px")+'<span class="qty">'+it.n+"</span>"+(it.locked?'<span style="position:absolute;right:2px;top:0;font-size:10px">🔒</span>':""):_oHTML(it,v)};
var _tenMon=tenMon;tenMon=function(it){return tmLaVat(it)?it.name+" ×"+it.n:_tenMon(it)};
var _moTa=langMoTa;langMoTa=function(it){if(!tmLaVat(it))return _moTa(it);var d=mk("div","langMoTa");d.innerHTML="<b>"+iconHTML(it,"20px")+" "+it.name+" ×"+it.n+"</b><br>"+TM_VAT[it.tmVat].mo;return d};
var _chiTiet=showItemDetail;showItemDetail=function(){
 var it=monDangChon();el("monCh").style.display=tmLaVat(it)?"none":"";if(!tmLaVat(it)){_chiTiet();return}
 el("itemActions").innerHTML="";el("monPop").style.display="flex";el("monAnh").innerHTML=iconHTML(it,"40px");el("monAnh").className="";el("monTen").textContent=it.name;el("monTen").style.color=mauTim;el("monLoai").textContent="Vật phẩm triệu hồi · "+it.n+"/"+TM_CHONG;
 el("itemDetail").innerHTML="<div class='monPhu'><span>"+TM_VAT[it.tmVat].mo+"</span><span>Mua ở tiệm Bình Minh, "+TM_VAT[it.tmVat].gia+" vàng mỗi tờ. Không mặc, không bán, không phân giải được.</span></div>";el("monCh").innerHTML="";
};

// ----- 12. Nút chiêu: thời gian thú còn lại, số vật phẩm, Oán Khí -----
var nhan=[],buff=mk("span");buff.id="tmBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho");el("skill"+(i+1)).appendChild(e);nhan.push(e)}})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;
 nhan.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],d=id&&skillById[id],k=id==="olCa"?"ca":id==="ltLan"?"lan":"",o=k&&S[k],n=d&&d.vat&&!o?demVat(d.vat):0,t=o?Math.ceil(o.t)+"s":d&&d.vat?String(n):"";
  uiSet("tmN"+i,t+"|"+k,function(){e.textContent=t;e.className="tmNho"+(o?" song":d&&d.vat&&n<TM_TON?" het":"")})});
 uiSet("tmHon",S.hon,function(v){buff.style.display=v?"":"none";buff.textContent=v>=C.honDay?"👻 Oán Khí đầy · chiêu sau ×1,5":"👻 Oán Khí "+v+"/"+C.honDay});
 var r=el("buffRow");if(S.hon&&buff.parentNode!==r)r.appendChild(buff); // hàng này bị ghi lại mỗi khi trạng thái đổi
};
var _chiTietKn=renderSkillDetail;renderSkillDetail=function(side){_chiTietKn(side);var d=skillById[selectedSkill],s=side.querySelector(".skDetailHead small");if(d.vat&&s)s.textContent="Tuyệt kỹ · "+d.mp+" nội lực · "+TM_TON+" "+TM_VAT[d.vat].ten+" · Không hồi chiêu"};

// ----- 13. Auto -----
farmPrefs.tmThu="boss";
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var co=!!el("autoFarmPanel");_bang();if(co)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 [mk("div","qHead","THÚ TRIỆU HỒI"),farmRow("Tự gọi cá chép và kỳ lân","Mỗi lần gọi tốn 20 Cá Chép Giấy hoặc 20 Hình Vẽ Kỳ Lân.",farmSelect("autoTmThu",[["tat","Tắt"],["boss","Chỉ khi gặp boss"],["luon","Luôn giữ thú"]],["tat","boss","luon"].indexOf(farmPrefs.tmThu)<0?"boss":farmPrefs.tmThu,function(v){farmPrefs.tmThu=v}))].forEach(function(e){p.insertBefore(e,n)})};
function raO(id){var i=skillSlots.indexOf(id);return i>=0&&skillReady(id)&&castSkill(i)}
BUFF_TRUOC=[{id:"olKhien",con:khienCon}];
autoSelfSkill=function(){
 var hp=player.hp/player.maxHp,t=autoTarget,dich=t&&t.kind!=="loot"&&Math.abs(t.ref.x+t.ref.w/2-giua())<420,so=S.ds.length+(S.ran?1:0);
 if(hp<.55&&(so>=2||hp<.4)&&raO("olHien"))return true;
 if(hp<.8&&!(player.shieldHp>0)&&dich&&raO("olKhien"))return true;
 if(!dich||player.climbing)return false;
 if(!S.ds.length&&raO("olGoi")||!S.ran&&raO("ltXa"))return true;
 if(farmPrefs.tmThu==="luon"||farmPrefs.tmThu==="boss"&&(t.kind==="boss"||t.ref.laBoss))return !S.lan&&raO("ltLan")||!S.ca&&raO("olCa");
 return false;
};
autoCastSkill=function(t,dx,dy){
 if(pb&&(pbDeDoa()||dtTrongLua(giua(),4)))return false;
 var a=Math.abs(dx),b=Math.abs(dy),dong=skillTargets().filter(function(q){return Math.abs(q.x-giua())<420}).length,to=t.kind==="boss"||t.ref.elite||t.ref.anTu||t.ref.laBoss;
 if((to||dong>=4)&&a<420&&raO("dkVan"))return true;
 if(a<290&&b<80&&raO("dkTran")||a<340&&b<150&&raO("dkTruy"))return true;
 if(gan(300,150).some(function(q){return q.ref.tmDocT>0&&q.ref.tmDoc>=(to?4:3)})&&raO("ltKich"))return true;
 if(a<290&&b<60&&raO("dkPhi"))return true;
 if(a>90&&a<230&&b<50&&!(pb&&dtTrongLua(giua()+(dx<0?-1:1)*230,10))&&raO("ltBo"))return true;
 return false;
};

// ----- 14. Save: đánh dấu nhân vật, thời gian và máu của thú -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=2;r.tmS={hon:S.hon};["ca","lan"].forEach(function(k){if(S[k])r.tmS[k]={t:+S[k].t.toFixed(1),hp:+S[k].hp.toFixed(4)}});return r};
var _doc=mdDoc;mdDoc=function(d){_doc(d);var s=d&&d.tmS;if(!s||typeof s!=="object")return;function so(v,a,b){v=Number(v);return isFinite(v)?Math.max(a,Math.min(b,v)):0}
 S.hon=Math.floor(so(s.hon,0,C.honDay));["ca","lan"].forEach(function(k){var o=s[k];if(!o||typeof o!=="object"||!rank(C[k].skill))return;var t=so(o.t,0,C[k].giay[2]),p=so(o.hp,0,1);if(t>1&&p>0){S[k]=thuTao(k,t,p);S[k].map=-1}})};
window.addEventListener("pagehide",function(){if(S.ca||S.lan)saveCharacter()});

// ----- 15. Vào game lần đầu, lời xưng hô -----
mdTenHien=function(){return tenNV||"Tiểu Mỹ"};
mdTenNgau=function(){var h1=["Tiểu","Vân","Bạch","Lam","Tử","Nguyệt","Hàn","Thanh"],t=["Mỹ","Nhi","Sương","Yên","Linh","Tuyết","Dao","Vũ"],r;do r=h1[Math.floor(Math.random()*h1.length)]+" "+t[Math.floor(Math.random()*t.length)];while(r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Thiếu hiệp/g,"Nữ hiệp").replace(/thiếu hiệp/g,"nữ hiệp").replace(/ngoại hình mới, /g,"song kiếm sáng hơn, ").replace(/Du Hiệp/g,"Dị Nữ").replace(/Nghĩa Sĩ/g,"Độc Y Nữ").replace(/Kiếm Khách/g,"Trấn Hồn Sứ")}
function loiNang(s){return s.replace(/Đẹp trai ghê/g,"Xinh ghê").replace(/Chàng/g,"Tỷ tỷ").replace(/chàng/g,"tỷ tỷ").replace(/Thiếp/g,"Muội").replace(/thiếp/g,"muội")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k")o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
window.TM_THU={S:S,C:C,tao:thuTao,goiHon:goiHon,fx:fx};
})()}
// ===== TIỂU MỸ, ĐỢT 2 (v6.32): lời riêng, chuỗi Năm lá bùa, trailer, trận mở màn =====
if(TM){(function(){
var S=window.TM_THU.S,LB="npc_luu_ba",TD="npc_qd_trinh_sat",TU="npc_tu_ung",Q=questById;

// ----- 1. Người nói: Tiểu Mỹ và năm sư muội. Hình sư muội là hình oan hồn, viền màu khác nhau -----
var MUOI={thanh_xa:["Thanh Xà","#7fd69a"],hong_hat:["Hồng Hạt","#ff8f80"],tu_thu:["Tử Thù","#c79bff"],bach_thiem:["Bạch Thiềm","#dfe9f5"],kim_ngo:["Kim Ngô","#f2c65a"]},TEN={tm:1,nam:"Năm sư muội",manh:"Manh Manh",la_thu:"Lá thư",minh:"Bình Minh"};
NPC_ANH.tm={img:newImg(TMA.nho),m:[[0,0,160,381]]};
var honAnh=newImg(TMA.thu.src),oHon=TMA.thu.m.hon_bay[0];Object.keys(MUOI).forEach(function(k){NPC_ANH[k]={img:honAnh,m:[[oHon[0],oHon[1],oHon[2],oHon[3]*.9]]}});NPC_ANH.nam=NPC_ANH.thanh_xa;
if(typeof bmAnh!=="undefined")NPC_ANH.minh={img:bmAnh,m:[BM_ANH.m[0]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="tm"?mdTenHien():MUOI[ai]?MUOI[ai][0]:TEN[ai]||_ten(ai)};
var _ve=truyenVe;truyenVe=function(){_ve();var b=el("truyenBong"),m=trDang&&MUOI[trDang.ai];b.style.borderColor=m?m[1]:"";var t=b.querySelector("b");if(m&&t)t.style.color=m[1]};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()).replace(/\{TEN\}/g,mdTenHien().toUpperCase()))};

// ----- 2. Lời riêng theo nhiệm vụ. sau: bong bóng nối thêm khi nhiệm vụ báo cáo tận nơi vừa xong -----
var R={
 khoi_hanh:{done:"Cô tỉnh rồi à? Lão tưởng đêm đó sông chỉ đưa về một người. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[["tm","Đa tạ lão bá. Đôi kiếm của ta đâu? Trong đó có người nhà ta."],["mun","Meo. Mun ngửi thấy sáu mùi, đều lành lạnh như nhau."]]},
 luyen_vo:{done:"Song kiếm mà nhẹ như múa. Ta dạy võ ba mươi năm, lần đầu nghe kiếm chém xong còn ngân tiếng chuông. Trinh sát ở Đào Nguyên đang cần người như cô."},
 the_tre:{xong:[["npc_dn_trinh_sat","Thẻ nào cũng ghi một câu: “Tìm sáu kẻ trốn quân, đi cùng nhau, trên người có bùa.” Chúng không cướp đường. Chúng đang tìm người."],["tm","Sáu? Nhà ta chỉ có năm người đi theo thôi. Chúng đếm sai rồi."]]},
 giu_cong:{xong:[["npc_tran_phong","Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình cô."],["mun","Mun đếm lại rồi, vẫn sáu mùi. Mun đếm giỏi lắm đó."]]},
 du_hiep:{name:"Danh hiệu Dị Nữ",moi:[[LB,"Cả làng xì xào về cô gái trôi sông, đi một mình mà cứ nói chuyện với ai. Đi đi, để họ có cái tên mà gọi."]],loi:[[.5,"npc_dn_trinh_sat","Đường phía đông vắng hẳn. Người gánh hàng kháo nhau có cô gái đeo chuông bạc đi dẹp giặc."]],xong:[[LB,"Họ gọi cô là Dị Nữ. Nghe hơi lạ, nhưng họ gọi bằng giọng quý mến đấy. Muốn biết ai sai bọn giặc thì tới Trác Quận, tìm Trần Liệt."],["tm","Dị Nữ cũng được. Có người gọi là tốt rồi."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn cô nương. Đưa tay đây ta xem mạch cho. Mạch của cô nương… đập năm nhịp khác nhau, thay phiên từng nhịp.",sau:[["tm","Ta luyện độc từ bé, mạch lạ cũng phải thôi."],["npc_hoa_nuong","Ừ. Chắc là vậy. Thuốc này cô nương không cần uống đâu."]]},
 a_tu:{xong:[["npc_tran_liet","Ta nghe chuyện A Tú rồi. Cô đã chọn thì ta không hỏi nữa. Một người lính quên tên mình… Ta cầm quân hai mươi năm chưa gặp."],["tm","Quên thì để ta nhớ giùm. Nghề của ta mà."]]},
 nghia_si:{name:"Danh hiệu Độc Y Nữ",loi:[[.34,"npc_tran_liet","Ta đếm xác giặc mỗi sáng. Sáng nay thiếu mất một nửa. Không ai dọn cả."],[.67,"npc_tq_linh_gac","Đêm qua đổi phiên, bọn tôi lấy tên cô nương làm mật khẩu. Nghe tên ấy là đỡ sợ hẳn."]],xong:[["npc_tran_liet","Độc Y Nữ! Hoa Nương bảo thuốc của cô đắng nhất quận, mà ai uống cũng sống. Cổng động mở rồi. Lục An ở Bình An Thôn cũng đang tìm cô, chuyện gấp."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Sáu người các ngươi cũng nghe tiếng gọi, phải không?” …Cô nương đi có một mình mà, đúng không?"},
 kiem_khach:{name:"Danh hiệu Trấn Hồn Sứ",xong:[["boss","Ai dán bùa cho ngươi?"],["tm","Ngươi hỏi ngược rồi. Ta dán cho người khác."],["boss","…Vậy sao."],[LB,"Trấn Hồn Sứ rồi đấy. Lão vẫn thắp đèn mỗi tối. Dạo này lão thắp sáu ngọn, chẳng hiểu sao lại thấy phải thắp chừng ấy."]]},
 duong_bac:{them:[["tm","Bình Minh, con cá giấy này ngươi gấp à? Nó đang quẫy."],["minh","Ơ, ta gấp cho vui thôi mà!"],["tm","Mảng sườn kia… là nhát kích của Lữ Bố. Thì ra ngươi vẫn canh sông chờ ta."]]},
 thu_nha:{xong:[["la_thu","Bọn muội tới trễ, tỷ đừng giận. Kim Ngô."],["tm","Ngốc. Tới trễ là tỷ chứ."],["tm","Ở đây còn bao nhiêu thư chưa ai đọc? Đưa hết cho ta. Ta đọc tên, các ngươi cho ta mượn kiếm."]]},
 dh_do_uy:{name:"Danh hiệu Dẫn Hồn Sứ",xong:[[TD,"Lính gọi cô là Dẫn Hồn Sứ. Cả ba mươi người đều còn đây. Cô cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["kim_ngo","Lạc Dương… Tỷ ơi, muội nhớ mùi khói ở đó."]]},
 tra_no:{loi:[[.3,"lu_bo","Lại là ngươi. Hôm đó kích của ta không dính máu."],[.31,"tm","Chê ta gầy à? Hôm nay ta tới đòi nợ, không tới tán gẫu."],[.6,"dong_trac","Ngũ Độc giáo? Cháy sạch rồi mà. Ta chỉ lấy hũ cổ, có người dưới đất cần nó."]],xong:[["","Lữ Bố ngã xuống. Hũ Vong Danh Cổ trong kho Đổng Trác đã rỗng từ lâu."],["tu_thu","Tỷ, người lấy hũ cổ ở dưới lăng."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]]},
 no_diem:{sau:[["manh","Tỷ tỷ xem nè, muội vẽ con chó!"],["tm","Đây là Kỳ Lân. Ngày bé ta hay ngủ trên lưng nó. Muội thấy nó ở đâu?"],["manh","Trong mơ. Nó khóc, nên muội tô màu tím."]]},
 dh_tuong_quan:{name:"Danh hiệu La Sát Nữ",xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],[TD,"Ba quân sợ cô mà vẫn hô tên cô, La Sát Nữ! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ cô ở thôn."],["hong_hat","La Sát! Nghe oai ghê. Muội cũng muốn một cái."]]},
 bia_tay_thanh:{done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Cô nương tự dò lấy nhé."},
 ky_lan_khoc:{xong:[["tm","Là ta đây. Đứng lên nào, ai lại cúi đầu với người nhà."],["bach_thiem","Tỷ… Kỳ Lân chỉ cúi đầu trước vong linh thôi."],["tm","Thì nó chào các muội đó."],["bach_thiem","Dạ. Chắc vậy."]]},
 dh_dai_tuong:{name:"Danh hiệu Ngũ Độc Thánh Nữ",xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy."],["tm","Người giữ cửa lăng? Lưu Bá à? …Các muội, sao im hết vậy?"],["npc_xb_hoang_cai","Ngũ Độc Thánh Nữ, cửa Tần Lăng mở rồi! Nhưng cô về thôn trước đi. Lão thấy mặt cô trắng bệch."]]},
 loi_luu_ba:{done:"Sái Mạo nói với cô rồi à. Ngồi xuống đây. Chuyện này lão chỉ biết một nửa."},
 dh_kiem_thanh:{name:"Danh hiệu Vạn Linh Thần Nữ",moi:[[LB,"Còn một người cuối cùng chưa chịu ngủ. Hắn dậy bao nhiêu lần, cô đọc bấy nhiêu cái tên. Mỗi cái tên tắt một ngọn đèn trong lăng."]],
  loi:[[.33,"thuy_hoang","Kẻ không còn ai gọi tên, nhập ngũ!"],[.34,"nam","{TEN}!"],[.35,"tm","Bệ hạ nghe rồi đó. Ta có người gọi rồi."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["tm","Doanh Chính. Tới lượt bệ hạ được gọi tên rồi đó."],["thuy_hoang","…Mẹ gọi. Trẫm về."],[LB,"Vạn Linh Thần Nữ. Thiên hạ gọi cô như thế đấy. Về thôn đi, lão có chuyện muốn cho xem."]]},
 binh_an:{done:"Cô về đúng lúc lắm. Đèn sắp cạn dầu rồi. Lão không châm thêm nữa. Lại đây, cả sáu người."},
 giap_rong:{loi3:"Một bộ giáp quỳ xuống trước mặt bạn rồi mới đổ. Năm oan hồn sau lưng bạn bỗng im bặt."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;
 ["name","done","ask","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});
 if(r.them)q.xong=(q.xong||[]).concat(r.them);if(r.loi3)q.loi[2]=[q.loi[2][0],q.loi[2][1],r.loi3]});
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});return ok};
["dh_do_uy","dh_tuong_quan","dh_dai_tuong","dh_kiem_thanh"].forEach(function(id){Q[id].desc=Q[id].desc.replace(/thiếu hiệp/g,"nữ hiệp")});

// Cảnh truyện của riêng Tiểu Mỹ
var T=TM_TRANH,THON=TR_GOC["3"];
CANH_TRUYEN.bia=[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",TR_GOC["2"]],["tm","Để ta dò. Không có. Không có tên ta. Thấy chưa, ta đã bảo ta còn sống mà."],[TU,"Bia này chỉ ghi người chết ở Lạc Dương thôi, cô nương."],["tm","Thì ta có chết ở đâu nữa đâu."],["","Phía sau bạn, không oan hồn nào lên tiếng."]];
CANH_TRUYEN.lat=[[LB,"Lão là người giữ lăng cuối cùng. Nhà lão có một ngọn đèn, giữ được người chết trận nếu còn ai gọi tên họ.",THON],[LB,"Đêm đó lão chỉ gọi một người. Còn cô, lão chưa từng gọi."],["tm","Vậy ai gọi ta?"],[LB,"Cô vén tóc lên đi."],["","Sau gáy có một lá bùa, giống hệt năm lá cô đã dán. Nét chữ run rẩy, là chữ của Thanh Xà.",T.lat],["tm","Ta dán cho các muội năm lá. Lá thứ sáu… là của ai?"],["thanh_xa","Tỷ đi trước bọn muội mà. Bọn muội chỉ kịp dán cho tỷ thôi."],["tm","Bấy lâu nay, sao không muội nào nói?"],["hong_hat","Tại tỷ cười hoài. Bọn muội không nỡ."],["tm","…Lạnh thật. Giờ tỷ mới thấy lạnh."],["kim_ngo","Vậy sáu người đứng sát vào nhau là được."]];
CANH_TRUYEN.ket=[["tm","Tỷ gỡ bùa cho các muội nhé. Nợ đòi xong rồi, đi đi.",T["3"]],["hong_hat","Nợ đòi xong rồi thì đi chơi. Tỷ hứa mà."],["thanh_xa","Tỷ gỡ của tỷ trước đi."],["","Tay bạn chạm ra sau gáy. Tờ giấy vàng rơi xuống, nhẹ như không.",T["6"]],[LB,"Bùa rơi rồi. Cô vẫn đứng đó kìa."],["mun","Mun đếm lại nhé. Năm mùi lành lạnh, một mùi người!"],["tm","Vậy… sáng mai ăn gì đây?",THON]];

// ----- 3. Chuỗi phụ Năm lá bùa: tự nhận, tự xong, không cần gặp ai -----
var BUA=[
 {id:"bua_bach_thiem",name:"Lá bùa của Bạch Thiềm",giver:"npc_hoa_nuong",sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Chữ trên bùa của Bạch Thiềm phai rồi. Tìm lại vị thuốc đắng muội ấy hay lén đổ đi.",
  moi:[["bach_thiem","Tỷ ơi, muội tên gì ấy nhỉ?"],["tm","Đợi tỷ. Muội ghét nhất là thuốc đắng, để tỷ đi tìm cho muội một thang."]],xong:[["bach_thiem","Đắng quá! Muội nhớ rồi, muội là Bạch Thiềm!"]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Vị Thuốc Đắng (từ quái Trác Quận)"}]},
 {id:"bua_hong_hat",name:"Lá bùa của Hồng Hạt",giver:"npc_hp_trinh_sat",sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Hồng Hạt quên tên. Tìm cây trâm gãy rơi trong Hắc Phong Động.",
  moi:[["hong_hat","Ai giành trâm với ta? Mà ta là ai?"],["tm","Vẫn hung như thế là còn khỏe. Trâm gãy đâu rồi nhỉ, lũ quái trong động hay nhặt đồ lắm."]],xong:[["hong_hat","Hồng Hạt! Trâm này tỷ bẻ, đền đi!"]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Cây Trâm Gãy (từ quái Hắc Phong)"}]},
 {id:"bua_kim_ngo",name:"Lá bùa của Kim Ngô",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Kim Ngô viết thư mà quên gửi cho ai. Tìm phong bì trong trại Viên.",
  moi:[["kim_ngo","Muội viết thư cho ai… muội quên rồi."],["tm","Thư thì phải có phong bì. Để tỷ lục trại Viên."]],xong:[["kim_ngo","Gửi tỷ. Ký tên: Kim Ngô. Lần này kịp rồi."]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Phong Bì Thư (từ Viên Quân)"}]},
 {id:"bua_tu_thu",name:"Lá bùa của Tử Thù",giver:TU,sau1:"tra_no",cap:40,lv:44,gold:3000,stones:6,desc:"Tử Thù không nói nữa, tay vẫn làm động tác dệt. Tấm lụa của muội ấy bị quân Đổng Trác cướp về Lạc Dương.",
  moi:[["","Tử Thù im lặng. Tay muội ấy vẫn đưa qua đưa lại, dệt một tấm lụa không có ở đó."],["tm","Tấm lụa ở Lạc Dương. Chờ tỷ đi lấy về."]],xong:[["tu_thu","Còn thiếu một ô. Ô đó là tỷ."]],goals:[{k:"phoban",ma:"dong_trac",n:1,moiTinh:1,label:"Thắng Diệt Đổng Trác, lấy lại tấm lụa"}]},
 {id:"bua_thanh_xa",name:"Lá bùa của Thanh Xà",giver:LB,sau1:"chat_xich",cap:50,lv:52,gold:3000,stones:6,desc:"Thanh Xà muốn nói chuyện. Về Bình An Thôn nghỉ một lát.",
  moi:[["thanh_xa","Tỷ, về thôn ngồi với muội một lát được không? Không phải đánh ai đâu."]],xong:[["thanh_xa","Tỷ có hay đau sau gáy không?"],["tm","Có, từ ngày lên phương Bắc. Sao muội biết?"],["thanh_xa","Không có gì. Bùa muội để tỷ viết lại nhé, chữ muội xấu lắm."]],goals:[{k:"reach",map:VILLAGE_MAP,x:[0,99999],feet:99999,n:1,label:"Về Bình An Thôn"}]}
];
BUA.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Năm lá bùa",tuTra:true,tuBua:true,share:.8,after:[q.sau1].concat(i?[BUA[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<BUA.length;i++){var q=BUA[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(nhanMoi(q))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};
function nhanMoi(q){var ok=acceptQuest(q.id);if(ok&&q.goals[0].moiTinh){questState[q.id].c[0]=0;questState[q.id].s="active"}return ok} // tấm lụa phải lấy ở lượt mới, không tính lượt đã thắng

// ----- 4. Trailer: sáu tranh, khoảng 40 giây -----
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=T[i];
TR_GIAY=6.4;TR_CHU=.24;TR_LOGO=5.6;TR_HET=10.5;
function den(g,w,h){mdPhu(g,w,h,"#0c0810")}
TRAILER.length=0;[
 ["Ở Nam Cương, người chết được gọi tên trước khi chôn.",[.5,.5,1.22],[.5,.48,1.04],[.36,.62],"doc"],
 ["Đêm ấy, không còn ai để gọi.",[.5,.62,1.16],[.5,.46,1.03],[.3,.7],"lua"],
 ["Thanh Xà. Hồng Hạt. Tử Thù. Bạch Thiềm. Kim Ngô.",[.4,.5,1.05],[.58,.46,1.16],[.35,.62],"doc"],
 ["Ngủ đủ rồi. Đi đòi nợ với tỷ nào.",[.5,.4,1.2],[.5,.46,1.03],[.42,.56],"doc"],
 ["",[.42,.55,1.03],[.56,.45,1.18],[.2,.8],"tia"],
 ["Một người chết thì đáng thương. Sáu người thì đáng sợ.",[.54,.42,1.03],[.46,.4,1.22],[.42,.55],"doc"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:den})});
mdDatTen=function(){if(!tenNV)tenNV="Tiểu Mỹ";mdMoTen("Tên của nữ hiệp là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};

// ----- 5. Trận mở màn: chiêu của Tiểu Mỹ, cá chép đỡ kích, chìm xuống nước -----
MD_TRAN.kyNang=["dkVan","olCa","ltLan","dkTran"];
var hetDon=0,giuS=null;
function doiS(o){["hon","ds","ran","ca","lan","kiem","phi","nuoc","tran"].forEach(function(k){S[k]=o?o[k]:k==="hon"?0:k==="ca"||k==="lan"||k==="ran"?null:[]})}
var _vao=mdTranVao;mdTranVao=function(){
 giuS={};["hon","ds","ran","ca","lan","kiem","phi","nuoc","tran"].forEach(function(k){giuS[k]=S[k]});doiS();hetDon=0;_vao();
 character.dex=character.str;character.str=5;character.int=205;updateCharacterUI();
 player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI();for(var i=0;i<5;i++)S.ds.length=0};
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;
 if(b===5){hetDon+=dt;if(hetDon<.9){pb.t=Math.min(pb.t,.5)}else if(hetDon<5.4){if(!pb.tmNoi){pb.tmNoi=1;mdGoi("Lữ Bố: “Lạ thật. Kích của ta chém trúng, sao không thấy máu?”")}pb.t=Math.min(pb.t,.5)}}
 if(b===3&&pb.lb&&pb.t<13&&!pb.guc)pb.lb.hp=Math.max(pb.lb.hp,pb.lb.max*(.62+.38*Math.max(0,1-pb.t/12))); // đủ lâu để thử cả ba tuyệt kỹ
 _tick(dt);
 if(!pb)return;
 if(b===3&&pb.buoc===4){ // oan hồn và kỳ lân tan, cá chép lao ra đứng giữa
  S.ds.forEach(function(g){window.TM_THU.goiHon(1,g.x,g.y,.5)});S.ds=[];if(S.lan){window.TM_THU.goiHon(1,S.lan.x,S.lan.y,.9);S.lan=null}S.ran=null;
  var c=S.ca||window.TM_THU.tao("ca",20,1),f=pb.lb.x>player.x?1:-1;c.t=20;c.hp=Math.max(c.hp,.4);c.xuat=0;c.x=player.x+player.w/2+f*46;c.y=floorUnder(c.x,player.y+player.h);c.face=f;c.map=currentMap;c.lac=0;c.v=0;c.di=false;c.inv=9;c.danh=null;S.ca=c;mdGoi("Cá chép lao ra đỡ thay bạn một kích!")}
 else if(pb.buoc===4&&S.ca){S.ca.x=player.x+player.w/2+(pb.lb.x>player.x?46:-46);S.ca.inv=9}
 else if(b===4&&pb.buoc===5){if(S.ca)window.TM_THU.goiHon(1,S.ca.x,S.ca.y,1.1);S.ca=null;mdGoi("");S.ds=[]}
};
var _xong=mdTranXong;mdTranXong=function(){doiS(giuS);giuS=null;_xong()};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=9.5;trChu("Cá chép cõng "+mdTenHien()+" ngược dòng, tới bờ sông Bình An Thôn. Năm oan hồn đã ngủ hết, công lực cũng mất sạch. Từ đây, hãy luyện lại từ đầu.")};
var _veNoi=mdVeNoi;mdVeNoi=function(g,w,h){ // trồi dần từ đáy nước lên
 _veNoi(g,w,h);var k=Math.max(0,1-md.t/5.5),n=performance.now()/1000,i;if(!k)return;
 g.save();var v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,"rgba(20,86,104,"+.55*k+")");v.addColorStop(1,"rgba(4,20,38,"+.92*k+")");g.fillStyle=v;g.fillRect(0,0,w,h);
 g.globalAlpha=.3*k;g.strokeStyle="#a9eef0";g.lineWidth=1.5;for(i=0;i<26;i++){var r=2+i%5,x=(i*149+Math.sin(n+i)*14)%w,y=h-((i*97+n*(26+i%4*12))%(h+40));g.beginPath();g.arc(x,y,r,0,7);g.stroke()}g.restore()};
})()}
/*TIEU_MY_HET*/
