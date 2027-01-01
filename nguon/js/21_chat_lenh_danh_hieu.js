// ----- C1. CHAT VÀ LỆNH (v5.69.1) -----
var CHO_PHEP_LENH=true; // đổi thành false khi phát hành cho người chơi khác
var LENH_KEY="tamquoc_lenh_v1",LENH_EXP=3; // 3 = 100% gốc + 200% thêm
var lenh={exp:false,legend:false},chatLog=[],chatHen=0,resetHan=0;
try{var lenhLuu=JSON.parse(localStorage.getItem(LENH_KEY)||"{}");lenh.exp=CHO_PHEP_LENH&&lenhLuu.exp===true;lenh.legend=CHO_PHEP_LENH&&lenhLuu.legend===true;lenh.xpb=CHO_PHEP_LENH&&lenhLuu.xpb===true;lenh.xb=CHO_PHEP_LENH&&lenhLuu.xb===true}catch(e){hlLog("đọc trạng thái lệnh",e)}
function expFarm(v){return Math.round((lenh.exp?v*LENH_EXP:v)*(buaExp>0?BUA.nhan:1)*(shuCount()>=3?1+SHU_THUONG.xp:1))}
function lenhLuuLai(){try{localStorage.setItem(LENH_KEY,JSON.stringify(lenh))}catch(e){hlLog("lưu trạng thái lệnh",e)}lenhNhan()}
function lenhNhan(){var t=[];if(lenh.exp)t.push("EXP +200%");if(lenh.legend)t.push("LEGEND");if(lenh.xpb)t.push("PB KHÔNG CHỜ");if(lenh.xb)t.push("BOSS KHÔNG CHỜ");if(gmImmortal)t.push("BẤT TỬ");if(mac)t.push("ĐỒ THỬ");el("lenhTag").textContent=t.join(" · ");el("lenhTag").style.display=t.length?"block":"none"}
function chatThem(ten,noi,loai){
 chatLog.push({t:ten,n:noi,l:loai||""});if(chatLog.length>30)chatLog.shift();
 var box=el("chatLog");box.textContent="";
 chatLog.slice(-5).forEach(function(c){var d=mk("div",c.l,"");if(c.t)d.appendChild(mk("b","",c.t+": "));d.appendChild(document.createTextNode(c.n));box.appendChild(d)});
 box.classList.add("hien");clearTimeout(chatHen);chatHen=setTimeout(function(){if(!chatDangMo())box.classList.remove("hien")},7000);
}
function chatDangMo(){return el("chatBar").style.display==="flex"}
function moChat(){if(chatDangMo()||gamePaused())return;keys={};el("chatBar").style.display="flex";el("chatLog").classList.add("hien");el("chatInput").value="";el("chatInput").focus()}
function dongChat(){el("chatBar").style.display="none";el("chatInput").blur();clearTimeout(chatHen);chatHen=setTimeout(function(){el("chatLog").classList.remove("hien")},4000)}
function guiChat(){
 var s=el("chatInput").value.trim();el("chatInput").value="";dongChat();if(!s)return;
 if(s.charAt(0)==="/"&&CHO_PHEP_LENH)chayLenh(s);else chatThem(tenNV||"Bạn",s);
}
function tangCap(n){
 var g=Math.min(70-character.level,n);if(g<=0)return 0;
 character.level+=g;character.points+=g*5;skillPoints+=g;tuCongDiem(g);character.xp=character.level>=70?0:Math.min(character.xp,xpForNext()-1);
 player.maxHp=maxHp();player.hp=player.dead?0:player.maxHp;player.mp=maxMp();checkUnlocks();updateCharacterUI();renderSkills();saveCharacter();playSfx("level");return g;
}
function resetNhanVat(){
 if(!macTraTruoc())return;
 saveLocked=true;setAutoCombat(false); // không cho Auto Farm ghi lại nhân vật cũ trước khi trang tải lại
 try{var cu=localStorage.getItem("tamquoc_character_v04");if(cu)localStorage.setItem("tamquoc_character_v04_truoc_reset",cu)}catch(e){hlLog("giữ bản trước reset",e)}
 ["tamquoc_character_v04","tamquoc_character_v03","tamquoc_character_v02","tamquoc_character_v01","tamquoc_current_map","tamquoc_gm_immortal",FARM_KEY,LENH_KEY,MOC_KEY].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});
 location.reload();
}
function chayLenh(s){
 var p=s.slice(1).trim().toLowerCase().split(/\s+/),c=p[0],a=p[1];
 function bao(t,l){chatThem("Hệ thống",t,l||"he")}
 if(c==="lvup"){
  var n=a===undefined?1:Number(a);if(!Number.isInteger(n)||n<1||n>69){bao("Cách dùng: /lvup hoặc /lvup 10","loi");return}
  if(!lenhCat()){bao("Không cất được save nên chưa chạy lệnh","loi");return}
  var g=tangCap(n);bao(g?"Lên cấp "+character.level+" · +"+g*5+" thuộc tính · +"+g+" điểm kỹ năng":"Nhân vật đã ở cấp tối đa 70");
 }else if(c==="exp"){lenh.exp=!lenh.exp;lenhLuuLai();bao(lenh.exp?"BẬT +200% EXP khi farm (nhận gấp "+LENH_EXP+" lần). Gõ /exp lần nữa để tắt.":"TẮT tăng EXP.")}
 else if(c==="legend"){lenh.legend=!lenh.legend;lenhLuuLai();bao(lenh.legend?"BẬT: quái chỉ rơi đồ Truyền Thuyết trở lên. Túi sẽ đầy nhanh. Gõ /legend lần nữa để tắt.":"TẮT: đồ rơi trở lại bình thường.")}
 else if(c==="reset"){
  if(a==="ok"&&performance.now()<resetHan){resetNhanVat();return}
  resetHan=performance.now()+20000;bao("Sẽ xóa cấp, vàng, đồ, kỹ năng, nhiệm vụ và về Lv.1 ở làng. Gõ /reset ok trong 20 giây để xác nhận.","loi");
 }else if(!lenhTest(c,p.slice(1),bao))bao("Không có lệnh /"+c+". Gõ /help để xem các lệnh.","loi");
}
(function(){
 var bar=mk("div","",""),inp=document.createElement("input"),gui=mk("button","","GỬI"),log=mk("div","",""),tag=mk("div","",""),nut=mk("button","","CHAT");
 bar.id="chatBar";inp.id="chatInput";gui.id="chatGui";log.id="chatLog";tag.id="lenhTag";nut.id="chatToggle";gui.type=nut.type="button";
 inp.type="text";inp.maxLength=120;inp.placeholder="Nhập tin nhắn hoặc /lệnh";inp.setAttribute("autocomplete","off");inp.setAttribute("autocapitalize","off");inp.setAttribute("enterkeyhint","send");
 bar.appendChild(inp);bar.appendChild(gui);document.body.appendChild(log);document.body.appendChild(bar);el("navRow").appendChild(nut);el("hud").appendChild(tag);
 ["keydown","keyup"].forEach(function(t){inp.addEventListener(t,function(e){
  e.stopPropagation(); // phím gõ trong ô chat không được điều khiển nhân vật
  if(t!=="keydown"||e.isComposing||e.keyCode===229)return; // đang gõ dấu tiếng Việt
  if(e.key==="Enter"){e.preventDefault();guiChat()}else if(e.key==="Escape"){e.preventDefault();dongChat()}
 })});
 gui.addEventListener("pointerdown",function(e){e.preventDefault()});gui.onclick=guiChat;nut.onclick=function(){chatDangMo()?dongChat():moChat()};
 window.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.repeat&&!chatDangMo()&&!gamePaused()){e.preventDefault();moChat()}});
 lenhNhan();
})();
// ----- DANH HIỆU VÀ NGOẠI HÌNH (v5.93) -----
// Mỗi mốc: cap (cấp nhận), ma (mã hình), ten, n (số cần hạ) và một trong hai: quai (map đếm quái) hoặc boss (map của boss).
// U Minh Trúc Lâm chưa mở nên mốc 60 là hạ boss Quan Độ 5 lần. Khi mở, đổi số ở đây là đủ. Mốc 70 tính boss của map xa nhất đang mở, mọi độ khó.
var DANH_HIEU=[
 {cap:10,ma:"h10",ten:"Du Hiệp",quai:0,n:200,cu:100},{cap:20,ma:"h20",ten:"Nghĩa Sĩ",quai:1,n:1500,cu:200},{cap:30,ma:"h30",ten:"Kiếm Khách",boss:2,n:3},
 {cap:40,ma:"h40",ten:"Đô Úy",quai:3,n:500},{cap:50,ma:"h50",ten:"Tướng Quân",boss:3,n:3},{cap:60,ma:"h60",ten:"Đại Tướng",boss:3,n:5},{cap:70,ma:"h70",ten:"Kiếm Thánh",boss:10,n:10}];
var DH_THUONG=.01,DH_HIEN={auto:"Tự động",luon:"Luôn hiện",tat:"Tắt"},DH_MAU=["#d8f0e6","#a9ccff","#e6f1f7","#bfe9ff","#ffe09a","#ff9d8a","#ffd24a"];
// mo: mốc cao nhất đã xong · nhan: mốc đang làm, 0 là chưa nhận · dem: tiến độ · chon: "goc" hoặc mã hình, null là theo mốc cao nhất
var danhHieu={mo:0,nhan:0,dem:0,chon:null,hien:"auto"};
function docDanhHieu(d){
 var v=d&&d.danhHieu,o={mo:0,nhan:0,dem:0,chon:null,hien:"auto"};
 if(v&&typeof v==="object"){
  if(Number.isInteger(v.mo)&&v.mo>=0&&v.mo<=DANH_HIEU.length)o.mo=v.mo;
  if(v.nhan===o.mo+1&&v.nhan<=DANH_HIEU.length){o.nhan=v.nhan;if(Number.isInteger(v.dem)&&v.dem>0)o.dem=v.dem}
  if(Number.isInteger(v.so)&&v.so>0)o.so=Math.min(3,v.so);
  if(o.nhan===7&&(v.cu||!d.xichBich))o.cu=1; // nhận mốc 70 từ trước v6.19: giữ đề cũ là boss Quan Độ
  if(v.chon==="goc"||DANH_HIEU.slice(0,o.mo).some(function(m){return m.ma===v.chon}))o.chon=v.chon;
  if(Object.prototype.hasOwnProperty.call(DH_HIEN,v.hien))o.hien=v.hien;
 }
 danhHieu=o;
}
function dhThuong(){return danhHieu.mo*DH_THUONG}
function dhViec(m){return m.boss!==undefined?"Hạ "+regionalBossDefs[m.boss].ten+" "+m.n+" lần":"Hạ "+m.n+" quái ở "+MAP_TEN[m.quai]}
function dhNhanDuoc(){var m=DANH_HIEU[danhHieu.mo];return !danhHieu.nhan&&!!m&&character.level>=m.cap&&!CHINH.some(function(q){return q.goals[0].dh===danhHieu.mo&&questStatus(q.id)!=="done"})}
function dhCoNut(){return danhHieu.nhan>0||dhNhanDuoc()}
function dhNhan(){
 if(!dhNhanDuoc())return;
 danhHieu.nhan=danhHieu.mo+1;danhHieu.dem=0;saveCharacter();skinNap(dhMaCua(danhHieu.nhan));
 showToast("Đã nhận: "+dhViec(dhMoc(danhHieu.nhan-1)));
}
function dhMoViec(){ // hội thoại của Trưởng thôn Lưu Bá
 var ten=npcById("npc_luu_ba").npc.name,m=dhMoc(danhHieu.mo);
 if(danhHieu.nhan)openDialog(ten,"Danh hiệu "+m.ten+" đang chờ thiếu hiệp.\n\n• "+dhViec(m)+": "+danhHieu.dem+"/"+m.n+"\n\nĐủ số là nhận danh hiệu ngay, không cần quay về đây.","Đóng");
 else if(dhNhanDuoc())openDialog(ten,"Thiếu hiệp đã đủ sức xông pha. Làm xong việc này, thiên hạ sẽ gọi thiếu hiệp là "+m.ten+".\n\n• "+dhViec(m)+"\nThưởng: danh hiệu "+m.ten+", ngoại hình mới, +1% HP tối đa, +1% công","NHẬN NHIỆM VỤ",dhNhan);
}
// Gọi khi quái thường (loai "quai") hoặc boss khu vực (loai "boss") vừa bị hạ, mỗi con đúng một lần. Quái phó bản không đi qua đây.
function dhDem(loai){
 if(!danhHieu.nhan||pb)return;var m=dhMoc(danhHieu.nhan-1);if(m[loai]!==currentMap)return;
 questUiDirty=true;if(++danhHieu.dem<m.n)return;
 danhHieu.mo=danhHieu.nhan;danhHieu.nhan=0;danhHieu.dem=0;
 refreshVitals();updateCharacterUI();saveCharacter();dhMung(m);
}
function dhMung(m){
 var o=el("dhMung");o.innerHTML="";var i=mk("img");i.src=SKIN_NHO[m.ma];i.alt="";o.appendChild(i);
 var c=mk("div");c.appendChild(mk("small","","DANH HIỆU MỚI"));c.appendChild(mk("b","",m.ten));c.appendChild(mk("span","",(danhHieu.chon?"Ngoại hình mới đã có trong tủ áo":"Đã đổi ngoại hình")+" · +1% HP, +1% công"));o.appendChild(c);
 o.classList.remove("hien");void o.offsetWidth;o.classList.add("hien");clearTimeout(dhMung.hen);dhMung.hen=setTimeout(function(){o.classList.remove("hien")},2200);
 playSfx("moKhoa");
}

// ----- Ngoại hình: atlas 6 cột x 6 hàng, ô bằng nhau, mặt quay phải. h20, h40, h60 lấy atlas gốc (tu) rồi đổi màu hoặc thêm quầng một lần lúc nạp -----
// co: gốc cổ của từng khung trong ô (px), để áo choàng phe bám đúng vai
var HERO_SKIN={"h10": {"cw": 293, "ch": 267, "chanX": 127, "chanY": 262, "cao": 220, "src": "@@anh/HERO_SKIN/h10_src.webp@@"}, "h30": {"cw": 280, "ch": 264, "chanX": 94, "chanY": 260, "cao": 220, "src": "@@anh/HERO_SKIN/h30_src.webp@@"}, "h50": {"cw": 307, "ch": 277, "chanX": 106, "chanY": 270, "cao": 220, "src": "@@anh/HERO_SKIN/h50_src.webp@@"}, "h70": {"cw": 324, "ch": 260, "chanX": 111, "chanY": 252, "cao": 220, "src": "@@anh/HERO_SKIN/h70_src.webp@@"}};
var SKIN_CO={"h10":{"idle":[[131,84],[131,84],[130,84],[131,84]],"run":[[131,88],[133,88],[134,88],[133,88],[133,88],[137,88]],"attack":[[125,86],[132,88],[141,99],[151,102],[154,104],[129,86]],"hit":[[134,92],[111,81]],"death":[[100,84],[162,132],[159,135],[206,164],[200,217]],"skill":[[133,112],[135,93],[135,93],[167,84],[143,102],[140,111]]},"h30":{"idle":[[96,86],[94,84],[94,84],[95,86]],"run":[[102,84],[110,84],[115,84],[107,84],[107,84],[103,84]],"attack":[[97,84],[102,90],[107,95],[119,99],[123,100],[97,84]],"hit":[[101,92],[82,81]],"death":[[101,92],[82,81],[82,81],[82,81],[82,81]],"skill":[[114,126],[83,101],[97,101],[176,80],[133,124],[97,86]]},"h50":{"idle":[[106,91],[106,91],[108,91],[106,91]],"run":[[110,95],[116,95],[121,95],[107,95],[120,95],[108,95]],"attack":[[106,93],[113,99],[124,115],[117,115],[117,115],[102,92]],"hit":[[113,102],[79,91]],"death":[[95,97],[139,151],[131,167],[145,206],[160,237]],"skill":[[131,133],[110,114],[100,114],[200,78],[158,129],[105,95]]},"h70":{"idle":[[122,80],[114,80],[112,80],[122,80]],"run":[[112,81],[125,81],[127,81],[115,81],[120,81],[118,81]],"attack":[[114,79],[117,89],[139,97],[126,96],[122,96],[116,80]],"hit":[[126,85],[80,76]],"death":[[98,73],[136,114],[140,138],[160,182],[179,210]],"skill":[[136,120],[113,100],[109,100],[214,62],[193,119],[113,88]]}};
var SKIN_NHO={"goc": "@@anh/SKIN_NHO/goc.webp@@", "h10": "@@anh/SKIN_NHO/h10.webp@@", "h20": "@@anh/SKIN_NHO/h20.webp@@", "h30": "@@anh/SKIN_NHO/h30.webp@@", "h40": "@@anh/SKIN_NHO/h30.webp@@", "h50": "@@anh/SKIN_NHO/h50.webp@@", "h60": "@@anh/SKIN_NHO/h60.webp@@", "h70": "@@anh/SKIN_NHO/h70.webp@@"};
Object.keys(SKIN_CO).forEach(function(k){HERO_SKIN[k].co=SKIN_CO[k]});
var SKIN_HANG={idle:0,run:1,attack:2,hit:3,death:4,skill:5},SKIN_CAO=82,SKIN_CHAN=10,skinSan={};
// mau: độ sáng của điểm áo xanh nhân với ba số này · quang: viền sáng quanh người · chan: hào quang dưới chân
HERO_SKIN.h20={"cw": 256, "ch": 248, "chanX": 105, "chanY": 246, "cao": 200, "src": "@@anh/HERO_SKIN_h20/src.webp@@"};HERO_SKIN.h40={tu:"h30",quang:"#a8e4ff"};HERO_SKIN.h60={tu:"h50",mau:[1.5, 0.28, 0.3],chan:true};
// Hình của mốc i; mốc chưa có ảnh thì dùng hình gần nhất đã có
function dhMaCua(i){for(;i>0;i--)if(HERO_SKIN[DANH_HIEU[i-1].ma])return DANH_HIEU[i-1].ma;return ""}
function skinMa(){return danhHieu.chon==="goc"?"":danhHieu.chon&&HERO_SKIN[danhHieu.chon]?danhHieu.chon:dhMaCua(danhHieu.mo)}
function skinDoiMau(anh,m){
 var c=document.createElement("canvas");c.width=anh.naturalWidth||anh.width;c.height=anh.naturalHeight||anh.height;var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(anh,0,0);
 var D=g.getImageData(0,0,c.width,c.height),d=D.data;
 for(var i=0;i<d.length;i+=4){
  if(!d[i+3])continue;var r=d[i],v=d[i+1],b=d[i+2],M=Math.max(v,b);if(b<=r||M>=200)continue; // chỉ xanh áo; thép và vệt chém sáng giữ nguyên
  var w=Math.min(1,Math.max(0,((M-r)/M-.2)/.15))*Math.min(1,(200-M)/25);if(!w)continue;
  var L=r*.3+v*.59+b*.11;d[i]=r+(L*m[0]-r)*w;d[i+1]=v+(L*m[1]-v)*w;d[i+2]=b+(L*m[2]-b)*w;
 }
 g.putImageData(D,0,0);return c;
}
var QUANG_LE=16; // lề quanh mỗi ô để quầng không lem sang ô bên
function skinQuang(anh,s,mau){ // nửa cỡ cho nhẹ
 var c=document.createElement("canvas"),w=(s.cw+QUANG_LE*2)/2,h=(s.ch+QUANG_LE*2)/2;c.width=Math.ceil(w*6);c.height=Math.ceil(h*6);var g=c.getContext("2d");g.shadowColor=mau;g.shadowBlur=6;g.shadowOffsetX=4000;
 for(var y=0;y<6;y++)for(var x=0;x<6;x++){g.save();g.beginPath();g.rect(x*w,y*h,w,h);g.clip();for(var k=0;k<2;k++)g.drawImage(anh,x*s.cw,y*s.ch,s.cw,s.ch,x*w+QUANG_LE/2-4000,y*h+QUANG_LE/2,s.cw/2,s.ch/2);g.restore()}
 return c;
}
// Trả bộ hình đã sẵn sàng, hoặc null trong lúc ảnh còn đang tải
var SKIN_LECH={h70:[[-9,0],[0,0],[1,1],[-10,0]]}; // độ dời [ngang, dọc] từng khung đứng yên, điểm ảnh gốc
function skinCanh(anh,s,L){
 if(!L)return anh;var c=document.createElement("canvas");c.width=anh.naturalWidth||anh.width;c.height=anh.naturalHeight||anh.height;var g=c.getContext("2d");g.drawImage(anh,0,0);
 g.clearRect(0,0,L.length*s.cw,s.ch);L.forEach(function(d,i){g.save();g.beginPath();g.rect(i*s.cw,0,s.cw,s.ch);g.clip();g.drawImage(anh,i*s.cw,0,s.cw,s.ch,i*s.cw+d[0],d[1],s.cw,s.ch);g.restore()});
 return c;
}
function skinNap(ma){
 if(!ma)return null;var S=HERO_SKIN[ma],goc=S.tu?HERO_SKIN[S.tu]:S,o=skinSan[ma];
 if(!o)o=skinSan[ma]={anh:null,tai:newImg(goc.src),s:goc,S:S};
 if(!o.anh&&!o.hong&&o.tai.complete&&o.tai.naturalWidth&&ddSachCo(S.tu||ma)){
  try{var va=skinCanh(ddVaAnh(o.tai,S.tu||ma),goc,SKIN_LECH[S.tu||ma]);o.anh=S.mau?skinDoiMau(va,S.mau):va;if(S.quang)o.quang=skinQuang(va,goc,S.quang)}catch(e){o.hong=true;hlLog("ngoại hình "+ma,e)}
  o.tai=null;
 }
 return o.anh?o:null;
}
function skinDung(){return skinNap(skinMa())}
function skinDon(){var giu=[skinMa(),dhMaCua(danhHieu.nhan)];Object.keys(skinSan).forEach(function(k){if(giu.indexOf(k)<0){["anh","quang"].forEach(function(t){var c=skinSan[k][t];if(c&&c.getContext)c.width=0});delete skinSan[k]}})}
// Vẽ hình danh hiệu. Trả false khi chưa mở mốc nào, chọn hình gốc hoặc ảnh chưa tải: khi đó nhân vật vẽ như cũ.
function veHero(c,p,now,moving,air,attackP){
 var o=skinDung();if(!o)return false;
 var h=heroKhung(p,now,moving,air,attackP),s=o.s,k=SKIN_CAO/s.cao,x=h.col,y=SKIN_HANG[h.dt];
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 if(o.S.chan&&!p.dead){
  var n=.5+.5*Math.sin(now/520);c.save();c.translate(0,SKIN_CHAN-1);c.scale(1,.24);var g=c.createRadialGradient(0,0,6,0,0,34);
  g.addColorStop(0,"rgba(255,196,96,"+(.5+.15*n)+")");g.addColorStop(.6,"rgba(214,52,36,"+(.4+.15*n)+")");g.addColorStop(1,"rgba(150,20,20,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,34,0,Math.PI*2);c.fill();
  c.strokeStyle="rgba(255,206,120,"+(.45+.3*n)+")";c.lineWidth=2;c.beginPath();c.arc(0,0,25+2*n,0,Math.PI*2);c.stroke();c.restore();
 }
 c.scale(h.face<0?-1:1,1);
 if(o.quang){var w=s.cw+QUANG_LE*2,e=s.ch+QUANG_LE*2,a=c.globalAlpha;c.globalAlpha=a*(.7+.2*Math.sin(now/600));c.drawImage(o.quang,x*w/2,y*e/2,w/2,e/2,-(s.chanX+QUANG_LE)*k,SKIN_CHAN-(s.chanY+QUANG_LE)*k,w*k,e*k);c.globalAlpha=a}
 var L=asKhung(o,h);if(L)c.drawImage(L,-s.chanX*k,SKIN_CHAN-s.chanY*k,s.cw*k,s.ch*k);else c.drawImage(o.anh,x*s.cw,y*s.ch,s.cw,s.ch,-s.chanX*k,SKIN_CHAN-s.chanY*k,s.cw*k,s.ch*k);
 c.restore();return true;
}

