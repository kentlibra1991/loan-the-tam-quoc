// ===== PHẦN MỞ ĐẦU (v6.07, trailer và màn tiêu đề mới ở v6.16): màn tải, màn tiêu đề, trailer, đặt tên, trận mở màn, hướng dẫn =====
// Người mới: tiêu đề → trailer → đặt tên → trận Lạc Dương → lời nối → hướng dẫn ở Bình An Thôn. Người có save: tiêu đề → vào chơi.
// Lưu thêm ba khóa trong save: tenNV (tên) · moDau (0 chưa xem xong, 1 xong; save cũ không có khóa này coi như xong) · huongDan (bước đang làm, 9 là xong).
var MD_HD_XONG=9,MD_TEN_DAI=12,tenNV="",moDau=1,huongDan=MD_HD_XONG;
var md={mo:false,man:"",t:0,tranh:7,phu:"",veDau:false,xemLai:false,nhac:"quando",sauTen:null,hd:null,goi:""};
// Số để chỉnh trận mở màn. cong: phần máu lính mất mỗi đòn thường · mau: HP của bạn · boss: máu Lữ Bố so với phó bản mức Thường · thua: Lữ Bố còn chừng này máu thì tung đòn cuối
var MD_TRAN={cong:.6,mau:16000,boss:3,thua:.5,dot1:16,dot2:20,trum:32,kyNang:["whirl","phoenix","thunder","musou"]};

// ----- Lưu và tên -----
function mdXuat(){return {tenNV:tenNV,moDau:moDau,huongDan:huongDan}}
function mdDoc(d){
 if(!d){tenNV="";moDau=0;huongDan=0;return}
 tenNV=mdLocTen(d.tenNV);moDau=d.moDau===0?0:1;huongDan=Number.isInteger(d.huongDan)&&d.huongDan>=0?Math.min(MD_HD_XONG,d.huongDan):moDau?MD_HD_XONG:0;
}
function mdLocTen(s){return typeof s==="string"?Array.from(s.normalize("NFC").replace(/[<>\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,"").replace(/\s+/g," ").trim()).slice(0,MD_TEN_DAI).join("").trim():""}
function mdTenHien(){return tenNV||"Võ Tướng"}
function mdTenNgau(){
 var h=["Hàn","Lục","Tạ","Bạch","Cố","Diệp","Mạc","Sở","Tần","Vân"],t=["Phong","Vũ","Minh","Thiên","Long","Sơn","Hải","Nguyệt","Tuyết","Kiếm"],r;
 do r=h[Math.floor(Math.random()*h.length)]+" "+t[Math.floor(Math.random()*t.length)];while(r===el("mdNhap").value);return r;
}

// ----- Khung màn hình -----
function mdLop(id){["mdDe","mdTranh","mdTen","mdCai","mdThu"].forEach(function(k){el(k).classList.toggle("mo",k===id)})}
function mdMo(man,lop){md.mo=true;md.man=man;md.phu="";md.t=0;el("mdMan").classList.add("mo");mdLop(lop);keys={};attackHeld=guardHeld=false;touchDir=touchV=0}
function mdDong(){md.mo=false;md.man="";el("mdMan").classList.remove("mo");mdLop("");last=performance.now()}
function mdChop(den,giay){var e=el("mdChop");e.className=den?"den":"";e.style.transition="none";e.style.opacity=1;void e.offsetWidth;e.style.transition="opacity "+giay+"s";e.style.opacity=0}
function mdBam(id,fn){el(id).addEventListener("click",function(e){e.stopPropagation();playSfx("bam");fn()})}

function mdBat(){ // gọi ở cuối init: đợi các hình chính giải mã xong rồi mới mở màn tiêu đề
 mdBam("mdVao",mdSauTieuDe);
 mdDungTieuDe();
 mdBam("mdBoQua",trXong);
 el("mdTranh").addEventListener("click",trCham);
 mdBam("mdNgau",function(){el("mdNhap").value=mdTenNgau();el("mdLoi").textContent=""});
 el("mdForm").addEventListener("submit",function(e){e.preventDefault();var t=mdLocTen(el("mdNhap").value);if(!t){el("mdLoi").textContent="Hãy nhập tên, hoặc bấm GỢI Ý.";el("mdNhap").focus();return}el("mdNhap").blur();tenNV=t;var f=md.sauTen;md.sauTen=null;f()});
 el("mdBoTran").onclick=function(){if(pb&&pb.moMan)mdTranXong()};
 el("mdXemLai").onclick=mdXemLai;
 var hang=mk("div"),ten=mk("span"),doi=mk("button","","ĐỔI TÊN");hang.id="mdTenHang";ten.id="mdTenChu";doi.type="button";hang.appendChild(ten);hang.appendChild(doi);el("charPanel").insertBefore(hang,el("charSummary"));
 doi.onclick=function(){mdMoTen("Đổi tên nhân vật",function(){saveCharacter();updateCharacterUI();mdDong()})};
 // Bàn phím chỉ dùng cho màn mở đầu khi nó đang mở, không điều khiển nhân vật phía sau
 window.addEventListener("keydown",function(e){
  if(!md.mo)return;e.stopImmediatePropagation();if(e.target===el("mdNhap")||/^(BUTTON|SELECT)$/.test(e.target.tagName)&&(e.key==="Enter"||e.key===" ")||e.key==="Tab")return;
  if(md.phu){if(e.key==="Escape")mdPhuDong();return}
  if(!e.repeat&&md.man==="de"&&e.key==="Enter"){e.preventDefault();el("mdVao").click()}
  else if(!e.repeat&&(md.man==="tranh"||md.man==="noi")&&(e.key==="Enter"||e.key===" "||e.key==="ArrowRight")){e.preventDefault();trCham()}else if(e.key==="Escape"&&(md.man==="tranh"||md.man==="noi"))trXong();
 },true);
 updateCharacterUI();
 var bd=performance.now(),can=[heroAtlas,sceneBackdrop,thonBackdrop,KV_NEN[0],KV_NEN[1],DT_NEN_ANH.cong.img,DT_NEN_ANH.pho.img,DT_VAT.cong.img,PB_ANH.lu_bo.img,PB_ANH.dong_trac.img,PB_ANH.giao.img,castSprites.boss];
 mdMoDe();
 (function cho(){
  skinNap(mdSkin());var n=can.filter(function(i){return i.complete}).length,q=performance.now()-bd;window.mdPT(70+30*n/can.length);
  if(q<600||n<can.length&&q<8000){setTimeout(cho,60);return} // một ảnh hỏng cũng không được giữ người chơi ở màn tải
  var t=el("mdTai");t.classList.add("xong");setTimeout(function(){t.remove()},400);
 })();
}
function mdSkin(){return moDau?skinMa():"h70"}
function mdMoDe(){
 md.nhac="quando";mdDongTacGia();var b=el("mdVao");b.textContent="";b.appendChild(mk("span","",moDau?"TIẾP TỤC":"BẮT ĐẦU"));
 if(moDau)b.appendChild(mk("small","",(tenNV?tenNV+" · ":"")+"Lv. "+character.level+" · "+map().name));
 el("mdBan").textContent=document.title.replace(/^.*—\s*/,"");mdMo("de","mdDe");
}
function mdVaoChoi(){mdDong();mdChop(true,.6)}

// ----- Sau màn tiêu đề -----
// Chỗ nối cho màn chọn nhân vật: gán hàm nhận một tham số tiep, gọi tiep() khi đã nạp xong nhân vật được chọn. Để null thì vào thẳng.
var MD_CHON_NV=null;
function mdSauTieuDe(){if(MD_CHON_NV)MD_CHON_NV(mdBatDau);else mdBatDau()}
function mdBatDau(){
 if(moDau)mdVaoChoi();
 else if(tenNV)mdTranVao(); // đã xem trailer và đặt tên, thoát giữa trận
 else trMo(mdDatTen);
}
function mdDatTen(){mdMoTen("Bạn tên là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()})}
function mdMoTen(tieuDe,xong){md.sauTen=xong;el("mdTieu").textContent=tieuDe;el("mdLoi").textContent="";el("mdNhap").value=tenNV;md.tranh=TRAILER.length-1;if(!moDau)md.nhac="trailer";mdMo("ten","mdTen");if(!CAM_UNG)el("mdNhap").focus()}
function mdXemLai(){
 if(pb||bmHt){showToast("Hãy ra khỏi phó bản hoặc chuyến đi trước");return}
 if(!macTraTruoc())return;setAutoCombat(false);
 if(!saveCharacter()){showToast("Chưa lưu được nhân vật nên không mở phần này");return}
 saveLocked=true;md.xemLai=true;el("gameMenuClose").click();trMo(mdTranVao);
}

// ----- Trận mở màn: mượn khung phó bản Lạc Dương, không EXP, không đồ, không lưu -----
function mdTranVao(){
 var g=md.giu={c:JSON.stringify(character),hoc:learnedSkills,o:skillSlots,dh:JSON.stringify(danhHieu),ha:kills,khoa:saveLocked};
 saveLocked=true;setAutoCombat(false);closeDialog();cancelRecall();
 pb={moMan:1,buoc:0,t:0,guc:0,ma:"dong_trac",kho:0,tang:2,hoiSinh:0,giay:0,tam:{exp:0,vang:0,da:0,do:[]},xong:0,an:[],loaiE:[],goi:[],dong:0,datGiu:[],ve:{map:currentMap,x:player.x}};
 pbGoc=maps[PB_MAP];maps[PB_MAP]=DT_NEN;currentMap=PB_MAP;boss=null;bossDefeated=false;updateBossHud();clearCurse();clearSkillRuntime();eliteAdds=[];pendingReinforcements=[];
 document.body.classList.add("moMan");danhHieu.mo=DANH_HIEU.length;danhHieu.chon="h70";
 character.vit=5+Math.round((MD_TRAN.mau-100)/10);character.int=205;character.dex=30;
 character.str=5+Math.round((PB_QUAI.tay_luong.hp*pbKho().mau*MD_TRAN.cong-24)/2);
 learnedSkills={};skillSlots=oTrong();skillTrang=0;skillCd={};MD_TRAN.kyNang.forEach(function(k,i){learnedSkills[k]=1;skillSlots[i]=k});
 pbTang(2);pb.cho=1e9; // đợt quái do mdTranTick thả
 player.dead=false;player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();player.inv=1.5;
 updateCharacterUI();updateSkillButtons();capNhatKho();el("mapName").textContent="THÀNH LẠC DƯƠNG";mdDong();mdChop(true,.7);el("toast").style.display="none";toastTimer=0;showBossNotice("LẠC DƯƠNG · PHÁ VÒNG VÂY TÂY LƯƠNG");playSfx("bossRa");
}
function mdTranTick(dt){
 var q=pb,song=pbQuaiSong().length;q.t+=dt;
 function qua(n){q.buoc=n;q.t=0}
 function tha(ds){ds.forEach(function(o){pbSinh(o[0],o[1])})}
 if(dialogOpen)closeDialog();
 if(q.buoc===0){if(q.t>.7){tha([["tay_luong",330],["tay_luong",420],["tay_luong",520],["tay_luong",640]]);mdGoi(CAM_UNG?"Giữ nút ĐÁNH để chém liên tục":"Giữ phím J để chém liên tục, A và D để di chuyển","attack");qua(1)}}
 else if(q.buoc===1){if(song<=1||q.t>MD_TRAN.dot1){tha([["tay_luong",player.x>500?120:760],["tay_luong",player.x>500?200:840],["tay_luong",880],["tay_luong",60],["thiet_ky",860]]);mdGoi(CAM_UNG?"Bấm các ô kỹ năng để quét sạch quân địch":"Bấm phím 1 đến 4 để tung kỹ năng","skill1");qua(2)}}
 else if(q.buoc===2){if(song<=1||q.t>MD_TRAN.dot2){
   q.lb=pbSinh("lu_bo",player.x>520?110:830);q.lb.hp=q.lb.max=Math.round(q.lb.max*MD_TRAN.boss);
   player.hp=Math.min(player.maxHp,player.hp+player.maxHp*.4);updateHpUI();showBossNotice("LỮ BỐ XUẤT TRẬN!");playSfx("bossRa");mdGoi(CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né","dodge");qua(3)}}
 else if(q.buoc===3){if(q.guc||q.lb.hp<q.lb.max*MD_TRAN.thua||q.t>MD_TRAN.trum){
   q.lb.hp=Math.max(q.lb.hp,q.lb.max*.3);q.lb.deadAt=undefined;mobs=mobs.filter(function(m){return m===q.lb||m.hp<=0});pb.vung=[];pb.dan=[];clearSkillRuntime();
   mdGoi("");showBossNotice("VÔ SONG · PHƯƠNG THIÊN HỌA KÍCH");playSfx("boss");
   q.lb.choang=q.lb.stunT=0;q.lb.tuyet=1;pbLao(q.lb,.9,Math.abs(player.x-q.lb.x)+130,0,1);q.lb.lao.trung=true;player.inv=9;qua(4)}}
 else if(q.buoc===4){player.hitStun=.2;player.atk=0;attackHeld=false;if(q.t>1.12){
   shakePower=16;mdChop(false,.5);player.hp=0;player.dead=true;updateHpUI();vfx("ring",player.x+player.w/2,410,.5,{color:"#ffb36a"});spawnParticles(player.x+player.w/2,player.y+24,"#ffd98a",30,190);qua(5)}}
 else if(q.t>2)mdTranXong();
}
function mdTranXong(){ // trả mọi thứ về như trước trận rồi mới mở lời nối
 var g=md.giu,ve=pb.ve;md.giu=null;mdGoi("");document.body.classList.remove("moMan");
 maps[PB_MAP]=pbGoc;pbGoc=null;pb=null;pbDo=false;mobs=[];
 var c=JSON.parse(g.c);Object.keys(character).forEach(function(k){delete character[k]});Object.assign(character,c);c=JSON.parse(g.dh);Object.keys(danhHieu).forEach(function(k){delete danhHieu[k]});Object.assign(danhHieu,c);
 learnedSkills=g.hoc;skillSlots=g.o;skillCd={};kills=g.ha;player.dead=false;player.hitStun=0;clearSkillRuntime();clearCurse();
 el("bossNotice").style.display="none";bossNoticeTimer=0;pbHud();
 currentMap=ve.map;
 if(!md.xemLai){saveLocked=g.khoa;changeMap(VILLAGE_MAP);player.inv=0;el("toast").style.display="none";toastTimer=0;updateSkillButtons();updateCharacterUI();saveCharacter()}
 mdChop(true,.8);
 if(md.xemLai){location.reload();return} // xem lại: save chưa bị đụng tới, tải lại là về đúng chỗ cũ
 moDau=1;huongDan=0;saveCharacter();mdMoNoi(); // lưu ngay: thoát lúc đang đọc lời nối vẫn tính là xong
}
function mdMoNoi(){
 md.nhac="thon";mdMo("noi","mdTranh");el("mdTranh").classList.remove("cuoi");el("mdCham").innerHTML="";
 md.dai=7.5;trChu(mdTenHien()+" trọng thương, công lực mất hết. Dân Bình An Thôn tìm thấy bạn bên bờ sông. Từ đây, hãy luyện lại từ đầu.");
}

// ----- Gợi ý và vòng sáng -----
function mdGoi(chu,nut,boQua){
 if(md.goi===chu+"|"+(nut||""))return;md.goi=chu+"|"+(nut||"");md.nut=nut||"";
 var g=el("mdGoi");g.innerHTML="";g.style.display=chu?"block":"none";if(chu)g.appendChild(mk("span","",chu));
 if(chu&&boQua){var b=mk("button","","Bỏ qua hướng dẫn");b.type="button";b.onclick=function(){mdHdDat(MD_HD_XONG)};g.appendChild(b)}
}
function mdVongDat(an){
 var v=el("mdVong"),n=!an&&md.nut&&el(md.nut),r=n&&n.getBoundingClientRect();if(!r||!r.width){v.style.display="none";return}
 var d=Math.max(r.width,r.height)+12;v.style.display="block";v.style.width=v.style.height=d+"px";v.style.left=r.left+r.width/2-d/2+"px";v.style.top=r.top+r.height/2-d/2+"px";
}

// ----- Hướng dẫn trong phút đầu -----
function mdHdDat(n){huongDan=n;md.hd=null;saveCharacter();if(n>=MD_HD_XONG)mdGoi("")}
function mdHdTick(dt){ // chạy mỗi khung khi đang chơi
 if(pb&&pb.moMan){mdVongDat(player.dead);return}
 if(huongDan>=MD_HD_XONG){if(md.nut||md.goi.length>1)mdGoi("");mdVongDat(true);return}
 if(currentMap!==VILLAGE_MAP){mdHdDat(MD_HD_XONG);return} // đã tự ra khỏi thôn thì không cần chỉ nữa
 var an=gamePaused();el("mdGoi").style.visibility=an?"hidden":"";mdVongDat(an);if(an)return;
 var h=md.hd||(md.hd={x:player.x,n:0});
 if(huongDan===0){mdGoi(CAM_UNG?"Kéo cần tròn để di chuyển":"Bấm A và D, hoặc phím mũi tên, để di chuyển","pad",true);if(Math.abs(player.x-h.x)>70)mdHdDat(1)}
 else if(huongDan===1){
  var lb=npcById("npc_luu_ba").npc,gan=Math.abs(lb.x-player.x-player.w/2)<=lb.radius;
  if(gan)mdGoi(CAM_UNG?"Bấm NÓI để trò chuyện với Trưởng thôn":"Bấm phím E để trò chuyện với Trưởng thôn","interact",true);else mdGoi("Đi tới chỗ Trưởng thôn Lưu Bá","pad",true);
  if(npcFlags.npc_luu_ba)mdHdDat(2)}
 else if(huongDan===2){mdGoi(CAM_UNG?"Bấm ĐÁNH ba lần liền để ra đủ ba chiêu":"Bấm J ba lần liền để ra đủ ba chiêu","attack",true);if(player.atk>0&&player.attackStage===3)mdHdDat(3)}
 else if(huongDan===3){mdGoi(CAM_UNG?"Bấm NÉ để lướt tránh đòn":"Bấm K để lướt tránh đòn","dodge",true);if(player.dodgeTime>0){mdHdDat(4)}}
 else{mdGoi("Xong rồi! Dòng nhiệm vụ ở góc trái sẽ chỉ việc tiếp theo.");h.n+=dt;if(h.n>4.5)mdHdDat(MD_HD_XONG)}
}

// ----- Vẽ cảnh: ghép từ tranh nền và nhân vật có sẵn trong game -----
function mdVe(dt){
 md.t+=dt;var c=el("mdCanh"),D=Math.min(devicePixelRatio||1,1.75),w=innerWidth,h=innerHeight,a=Math.round(w*D),b=Math.round(h*D);
 if(c.width!==a||c.height!==b){c.width=a;c.height=b}
 var g=c.getContext("2d");g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.fillStyle="#170e0f";g.fillRect(0,0,w,h);
 if(md.man==="de")mdVeDe(g,w,h);
 else if(md.man==="noi")mdVeNoi(g,w,h);
 else trVe(g,w,h);
 if(md.man==="tranh"||md.man==="noi")trTick();
}
function mdVeNoi(g,w,h){ // dần mở mắt ở Bình An Thôn
 var im=qdCo(thonBackdrop),k=Math.min(1,md.t/5);if(im){trPhu(g,im,w,h,.5,.6,1.12-.06*k);g.globalAlpha=.86-.5*k;mdPhu(g,w,h,"#120a0b");g.globalAlpha=1}trToi(g,w,h);
}
// Phủ kín khung; dat: dòng ảnh (0–1) được đặt ở độ cao y. Phóng nhẹ theo thời gian
function mdNen(g,im,w,h,dat,y,keo,t){
 if(!qdCo(im))return;var iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(w/iw,y/(ih*dat),(h-y)/(ih*(1-dat)))*(1.06+.05*Math.min(1,(t||0)/12));
 g.imageSmoothingEnabled=true;g.drawImage(im,(w-iw*s)*(keo===undefined?.5:keo),y-ih*dat*s,iw*s,ih*s);
}
function mdQuan(g,ma,dt,i,x,y,cao,f,toi){ // một nhân vật của phó bản, chân ở (x,y)
 var o=PB_ANH[ma];if(!o||!qdCo(o.img))return;var d=o.m[dt]||o.m.idle,c=d[i%d.length],k=cao/o.m.idle[0][3];
 g.save();g.translate(x,y);g.scale(f<0?-1:1,1);if(toi)g.filter="brightness("+toi+")";g.drawImage(o.img,c[0],c[1],c[2],c[3],-c[4]*k,-c[5]*k,c[2]*k,c[3]*k);g.restore();
}
function mdHero(g,ma,dt,i,x,y,cao,f){
 var o=ma?skinNap(ma):null;g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 if(o){var s=o.s,k=cao/s.cao;g.drawImage(o.anh,i*s.cw,SKIN_HANG[dt]*s.ch,s.cw,s.ch,-s.chanX*k,-s.chanY*k,s.cw*k,s.ch*k)}
 else if(qdCo(heroAtlas)){var c=HERO_KHUNG[dt][i],q=cao/169;g.drawImage(ddHero(),c[0],c[1],c[2],c[3],-c[4]*q,-c[5]*q,c[2]*q,c[3]*q)}
 g.restore();
}
function mdNpc(g,id,x,y,cao,f){var o=NPC_ANH[id];if(!o||!qdCo(o.img))return;var c=o.m[Math.floor(performance.now()/260)%o.m.length],k=cao/o.m[0][3];g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(o.img,c[0],c[1],c[2],c[3],-c[4]*k,-c[3]*k,c[2]*k,c[3]*k);g.restore()}
function mdTan(g,w,h,n,mau){var now=performance.now();for(var i=0;i<n;i++){var x=(i*167+now*.03*(1+i%3))%(w+40)-20,y=h-(i*83+now*.05*(1+i%2))%h;g.globalAlpha=.8*y/h;g.fillStyle=i%3?mau||"#ff9a3a":"#ffd37a";g.fillRect(x,y,i%4?2:3,i%4?2:3)}g.globalAlpha=1}
function mdBong(g,x,y,r){g.fillStyle="#0006";g.beginPath();g.ellipse(x,y,r,r*.16,0,0,6.284);g.fill()}
function mdPhu(g,w,h,m){g.fillStyle=m;g.fillRect(0,0,w,h)}
function mdNhip(ms){return Math.floor(performance.now()/ms)}
function mdVeDe(g,w,h){ // cổng thành lúc chạng vạng, nhân vật đứng gác phía trước
 var doc=h>w,y=h*(doc?.7:.86),t=md.t,cao=doc?Math.min(h*.24,w*.55):Math.min(h*.5,w*.27),x=doc?w*.5:w*.79;
 mdNen(g,DT_NEN_ANH.cong.img,w,h,DT_NEN_ANH.cong.dung/DT_NEN_ANH.cong.h,y,.5,t);
 var o=DT_VAT.cong,k=cao*1.75/o.h;if(qdCo(o.img))g.drawImage(o.img,x-o.w*k/2,y-o.h*k+4,o.w*k,o.h*k);
 var q=g.createRadialGradient(x,y-cao*.5,10,x,y-cao*.5,cao*1.3);q.addColorStop(0,"#ffb04a55");q.addColorStop(1,"#ffb04a00");g.fillStyle=q;g.fillRect(0,0,w,h);
 mdBong(g,x,y+cao*.05,cao*.34);mdHero(g,mdSkin(),"idle",mdNhip(240)%4,x,y+cao*.06,cao,doc?1:-1);mdTan(g,w,h,30);
 if(!doc){var v=g.createLinearGradient(0,0,w*.62,0);v.addColorStop(0,"#170e0fb8");v.addColorStop(1,"#170e0f00");mdPhu(g,w,h,v)}
}
// ----- Trailer "Loạn Thế Khởi Phong" -----
// Mỗi tranh: chu (lời dẫn) · tu/den: [tâm ngang, tâm dọc, độ phóng] lúc đầu và lúc cuối, tâm tính 0–1 theo tranh · doc: tâm ngang khi cầm dọc · bay: hạt bay phủ lên · tam: vẽ hình tạm khi chưa có tranh thật
// Tranh thật nằm ở TR_ANH["1"].."8", tiếng đọc ở TR_TIENG["1"].."8" (data URI). Script ghép tự điền từ thư mục tranh/ và tieng/.
var TR_ANH={"1": "@@anh/TR_ANH/1.webp@@", "2": "@@anh/TR_ANH/2.webp@@", "3": "@@anh/TR_ANH/3.webp@@", "4": "@@anh/TR_ANH/4.webp@@", "5": "@@anh/TR_ANH/5.webp@@", "6": "@@anh/TR_ANH/6.webp@@", "7": "@@anh/TR_ANH/7.webp@@", "8": "@@anh/TR_ANH/8.webp@@"},TR_TIENG={};
var TR_GIAY=7.2,TR_MO=.9,TR_CHU=.19,TR_LOGO=5.4,TR_HET=11; // giây mỗi tranh · giây chuyển tranh · giây mỗi chữ · lúc logo hiện và lúc tự sang màn sau ở tranh cuối
var TRAILER=[
 {chu:"Trời xanh đã chết. Dân đói cầm cuốc đứng lên, và thiên hạ chìm trong lửa.",tu:[.42,.5,1.05],den:[.58,.45,1.2],doc:[.12,.85],bay:"lua",tam:trTam1},
 {chu:"Bạo chúa đốt kinh thành. Lữ Bố một ngựa chặn cả vạn quân.",tu:[.38,.3,1.16],den:[.54,.36,1.03],doc:[.15,.6],bay:"lua",tam:trTam2},
 {chu:"Một ông lão gom người sống sót, dựng nên Bình An Thôn.",tu:[.36,.48,1.1],den:[.62,.48,1.1],doc:[.15,.8],bay:"bui",tam:trTam3},
 {chu:"Thợ rèn đúc cày thành kiếm. Võ sư dạy lũ trẻ cách sống sót.",tu:[.32,.58,1.06],den:[.62,.42,1.04],doc:[.15,.8],bay:"tia",tam:trTam4},
 {chu:"Quân sư từ quan, trinh sát đêm đêm mang tin dữ trở về.",tu:[.35,.5,1.15],den:[.62,.52,1.12],doc:[.12,.88],bay:"mua",tam:trTam5},
 {chu:"Loạn thế thứ gì cũng quý. Chỉ có nụ cười của Bình Minh là miễn phí... chắc vậy.",tu:[.42,.4,1.02],den:[.64,.44,1.1],doc:[.15,.9],bay:"vang",tam:trTam6},
 {chu:"Nhưng dưới lòng đất, có thứ còn cổ xưa hơn chiến tranh vừa tỉnh giấc.",tu:[.36,.42,1.14],den:[.66,.42,1.06],doc:[.14,.86],bay:"doc",tam:trTam7},
 {chu:"Loạn thế cần một cái tên. Hãy cho họ biết tên bạn.",tu:[.5,.6,1.3],den:[.5,.4,1.02],doc:[.5,.5],bay:"lua",tam:trTam8}
];
var trGiu={},trNay={anh:null,noi:null},trCu=null; // hình đang giữ · tiếng đang đọc · tranh vừa rời đi {i,t}

function trMo(xong){md.sauTranh=xong;trCu=null;md.nhac="trailer";am.chon=0;trDat(0)}
function trDat(i){
 trTiengTat();trCu=md.man==="tranh"?{i:md.tranh,t:md.t}:null;md.tranh=i;mdMo("tranh","mdTranh");
 var o=el("mdCham"),cuoi=i===TRAILER.length-1;o.innerHTML="";TRAILER.forEach(function(_,k){o.appendChild(mk("i",k<=i?"on":""))});
 el("mdTranh").classList.remove("cuoi");md.dai=cuoi?TR_HET:TR_GIAY;md.trong=0;md.logo=false;trChu(TRAILER[i].chu);trTieng(i);
 [i,i+1].forEach(function(k){if(TRAILER[k])trHinh(k)});Object.keys(trGiu).forEach(function(k){if(k<i-1)delete trGiu[k]}); // chỉ giữ tranh cũ, tranh này và tranh kế
}
function trChu(c){
 var p=el("mdCau");p.textContent="";md.chu=c.split(" ").map(function(x){var s=mk("span","",x+" ");s.setAttribute("aria-hidden","true");p.appendChild(s);return s});md.chuHien=0;
 p.setAttribute("aria-label",c);el("mdTranh").classList.remove("du");
}
function trDu(){return md.chuHien>=md.chu.length}
function trTick(){ // chạy sau mỗi khung vẽ
 var n=Math.min(md.chu.length,Math.floor((md.t-.7)/TR_CHU)+1);
 while(md.chuHien<n)md.chu[md.chuHien++].className="hien";
 if(trDu())el("mdTranh").classList.add("du");
 if(md.man==="tranh"&&md.tranh===TRAILER.length-1){
  if(!md.trong&&md.t>TR_LOGO-1.9){md.trong=1;trTrong()}
  if(!md.logo&&md.t>TR_LOGO){md.logo=true;el("mdTranh").classList.add("cuoi");mdChop(false,.9)}
 }
 if(md.t>md.dai)trSang();
}
function trSang(){if(md.man==="noi"||md.tranh>=TRAILER.length-1)trXong();else trDat(md.tranh+1)}
function trCham(){ // chạm lần đầu hiện hết chữ, chạm lần nữa sang tranh sau
 if(md.t<.35)return;playSfx("bam");
 if(!trDu()){md.t=Math.max(md.t,.7+md.chu.length*TR_CHU);return}
 if(md.man==="tranh"&&md.tranh===TRAILER.length-1&&!md.logo){md.t=Math.max(md.t,TR_LOGO-(md.trong?.01:1.89));return}
 trSang();
}
function trXong(){
 trTiengTat();trCu=null;if(md.man==="noi"){mdVaoChoi();return}
 var f=md.sauTranh;md.sauTranh=null;trGiu={};if(f)f();
}

// ----- Tiếng: hồi trống trước logo, và chỗ gắn giọng đọc -----
function trChayDuoc(){return am.mo&&!am.chet&&amTuy.bat&&am.ac&&am.ac.state==="running"}
function trTrong(){
 if(!trChayDuoc()||amTuy.hieu<=0)return;
 try{var t=am.ac.currentTime+.05,k,b=.26,x=t,ra={kho:am.kHieu,vang:am.vHieu};
  for(k=0;x<t+1.8;k++){amNot(k%2?"d":"D",0,x,1,.35+.6*(x-t)/1.8,ra);b=Math.max(.075,b*.88);x+=b}
  amNot("D",0,t+1.86,1,1.3,ra);amNot("G",0,t+1.86,1,1.1,ra);amNot("c",0,t+1.86,1,1,ra);
 }catch(e){hlLog("trống trailer",e)}
}
function trTieng(i){ // có tiếng đọc thì tranh đợi đọc xong, nhạc nền nhỏ lại
 var u=TR_TIENG[i+1];if(!u||!trChayDuoc())return;
 fetch(u).then(function(r){return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,loi){am.ac.decodeAudioData(b,ok,loi)})}).then(function(b){
  if(md.man!=="tranh"||md.tranh!==i||trNay.noi)return;var s=trNay.noi=am.ac.createBufferSource();s.buffer=b;s.connect(am.kHieu);s.start(am.ac.currentTime+.3);
  am.duck=am.ac.currentTime+b.duration+.4;md.dai=Math.max(md.dai,md.t+b.duration+1.2);
 }).catch(function(e){hlLog("tiếng đọc trailer",e)});
}
function trTiengTat(){if(trNay.noi){try{trNay.noi.stop()}catch(e){}trNay.noi=null;am.duck=0}}

// ----- Vẽ -----
function trHinh(i){ // tranh thật nếu có và đã giải mã, không thì hình tạm ghép từ hình trong game
 var o=trGiu[i]||(trGiu[i]={}),u=TR_ANH[i+1];if(u&&!o.im)o.im=newImg(u);if(qdCo(o.im))return o.im;if(u&&!o.im.complete)return null;
 if(!o.tam){var c=o.tam=document.createElement("canvas");c.width=1672;c.height=941;var g=c.getContext("2d");g.imageSmoothingQuality="high";g.save();TRAILER[i].tam(g,1672,941);g.restore()}
 return o.tam;
}
function trPhu(g,im,w,h,cx,cy,z){ // phủ kín khung, tâm nhìn ở (cx,cy) của tranh
 var iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.max(w/iw,h/ih)*z,x=Math.max(w-iw*s,Math.min(0,w/2-cx*iw*s)),y=Math.max(h-ih*s,Math.min(0,h/2-cy*ih*s));
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(im,x,y,iw*s,ih*s);
}
function trMot(g,w,h,i,t){
 var T=TRAILER[i],im=trHinh(i);if(!im)return;var dai=i===TRAILER.length-1?TR_LOGO+2:TR_GIAY+TR_MO,k=Math.min(1.15,t/dai),a=T.tu,b=T.den;k=k<1?k*(1.35-.35*k*k):1;
 function n(x){return a[x]+(b[x]-a[x])*k}
 trPhu(g,im,w,h,h>w?T.doc[0]+(T.doc[1]-T.doc[0])*k:n(0),n(1),h>w?1.02+.06*k:n(2));trBay(g,w,h,T.bay);
}
function trVe(g,w,h){
 if(trCu&&md.t<TR_MO)trMot(g,w,h,trCu.i,trCu.t+md.t);
 var a=md.man==="tranh"?Math.min(1,md.t/TR_MO):1;g.globalAlpha=a;
 if(a<1){var c=trVe.c||(trVe.c=document.createElement("canvas")),D=Math.min(1,1280/Math.max(w,h));c.width=w*D;c.height=h*D;var q=c.getContext("2d");q.scale(D,D);trMot(q,w,h,md.tranh,md.t);g.drawImage(c,0,0,w,h)}else trMot(g,w,h,md.tranh,md.t);
 g.globalAlpha=1;trToi(g,w,h);
}
function trToi(g,w,h){var v=g.createLinearGradient(0,h*.5,0,h);v.addColorStop(0,"#120a0b00");v.addColorStop(.62,"#120a0bb0");v.addColorStop(1,"#120a0bf2");g.fillStyle=v;g.fillRect(0,h*.5,w,h*.5)}
function trBay(g,w,h,k){
 if(k==="lua")return mdTan(g,w,h,34);
 if(k==="bui")return mdTan(g,w,h,16,"#ffe9b0");
 if(k==="vang")return mdTan(g,w,h,20,"#ffd75a");
 if(k==="doc")return mdTan(g,w,h,26,"#b46cff");
 var now=performance.now(),a=g.globalAlpha,i;
 if(k==="tia"){mdTan(g,w,h,22,"#ffb84a");return}
 g.strokeStyle="#b9cbe655";g.lineWidth=1.2;g.beginPath();for(i=0;i<70;i++){var x=(i*137+now*.12)%(w+60)-30,y=(i*211+now*(.9+i%4*.15))%(h+40)-20;g.moveTo(x,y);g.lineTo(x-4,y+18)}g.stroke();g.globalAlpha=a;
}

// ----- Hình tạm: ghép từ nền và nhân vật có sẵn, khổ 1672×941, chân người ở khoảng 74% chiều cao -----
function trNen(g,im,w,h,z,cy){if(qdCo(im))trPhu(g,im,w,h,.5,cy===undefined?.5:cy,z||1.05);else mdPhu(g,w,h,"#2a1a18")}
function trSang2(g,x,y,r,m){var q=g.createRadialGradient(x,y,4,x,y,r);q.addColorStop(0,m);q.addColorStop(1,m.slice(0,7)+"00");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function trDoc(g,w,h,a,b){var v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,a);v.addColorStop(1,b);mdPhu(g,w,h,v)}
function trAnhCat(g,im,c,x,y,cao,f){if(!qdCo(im))return;var k=cao/c[3];g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(im,c[0],c[1],c[2],c[3],-c[2]*k/2,-cao,c[2]*k,cao);g.restore()}
function trTam1(g,w,h){
 trNen(g,KV_NEN[0],w,h,1.1,.6);trDoc(g,w,h,"#b8501890","#6a2a1040");trSang2(g,w*.5,h*.5,620,"#ff9a3a66");var i;
 for(i=0;i<16;i++)mdQuan(g,i%4?"giao":"thuat","run",i*2,w*(i/15),h*.62+(i%3)*8,170,-1);trDoc(g,w,h,"#7a351400","#7a351466");
 for(i=0;i<9;i++)mdQuan(g,i%3?"giao":"luc","run",i,w*(.04+i*.115),h*.7+(i%2)*10,230,-1);
 mdQuan(g,"giao","idle",0,w*.2,h*.82,330,1);mdQuan(g,"luc","idle",0,w*.4,h*.84,400,1);mdQuan(g,"giac","idle",0,w*.6,h*.85,440,-1);mdQuan(g,"thuat","idle",1,w*.8,h*.82,330,-1);
}
function trTam2(g,w,h){
 trNen(g,DT_NEN_ANH.pho.img,w,h,1.05,.6);trDoc(g,w,h,"#c0401855","#40100830");trSang2(g,w*.5,h*.55,560,"#ff8a3a77");
 for(var i=0;i<7;i++)mdQuan(g,"tay_luong","idle",i,w*(.72+i*.047),h*.68+(i%2)*8,150,-1);
 mdQuan(g,"dong_trac","idle",0,w*.2,h*.74,430,1);mdBong(g,w*.52,h*.8,220);mdQuan(g,"lu_bo","idle",0,w*.52,h*.8,520,1);
}
function trTam3(g,w,h){
 trNen(g,thonBackdrop,w,h,1.1,.55);var v=g.createLinearGradient(0,0,w,0);v.addColorStop(0,"#1c2436d8");v.addColorStop(.45,"#4a405055");v.addColorStop(1,"#ffd98a30");mdPhu(g,w,h,v);
 var i,D=["npc_a_phuc","npc_dn_trinh_sat","npc_do_lao","npc_ma_thiet"];D.forEach(function(n,k){mdNpc(g,n,w*(.05+k*.065),h*.75,200,1)});
 trAnhCat(g,ELDER.img,ELDER.m[0],w*.38,h*.79,360,1);mdHero(g,"","death",4,w*.76,h*.8,300,1);mdNpc(g,"npc_hoa_nuong",w*.64,h*.79,350,1);
}
function trTam4(g,w,h){
 trNen(g,thonBackdrop,w,h,1.25,.6);trDoc(g,w,h,"#6a301030","#2a140c70");trSang2(g,w*.2,h*.62,430,"#ff7a2add");mdNpc(g,"npc_ma_thiet",w*.27,h*.8,430,-1);
 g.fillStyle="#3a3238";g.fillRect(w*.1,h*.72,150,30);g.fillRect(w*.125,h*.75,70,50);g.fillStyle="#ffb04a";g.fillRect(w*.09,h*.705,230,12);
 mdNpc(g,"npc_tran_phong",w*.58,h*.8,430,1);for(var i=0;i<4;i++)mdHero(g,"",i%2?"idle":"attack",1,w*(.7+i*.075),h*.8,210,-1);
}
function trTam5(g,w,h){
 trNen(g,KV_NEN[1],w,h,1.1,.6);trDoc(g,w,h,"#16264a88","#0c142a88");trSang2(g,w*.22,h*.55,440,"#ffc46a88");
 g.fillStyle="#4a2f20";g.fillRect(w*.24,h*.66,330,22);g.fillRect(w*.26,h*.68,18,100);g.fillRect(w*.41,h*.68,18,100);g.fillStyle="#e6cf9a";g.fillRect(w*.255,h*.645,270,16);
 mdNpc(g,"npc_tuan_du",w*.2,h*.8,410,1);mdNpc(g,"npc_tu_ung",w*.52,h*.8,390,-1);mdQuan(g,"thiet_ky","run",2,w*.9,h*.72,240,-1);mdNpc(g,"npc_luc_an",w*.76,h*.8,400,-1);
}
function trTam6(g,w,h){
 trNen(g,thonBackdrop,w,h,1.2,.6);trDoc(g,w,h,"#ffe9a833","#ffb04a22");mdNpc(g,"npc_a_phuc",w*.17,h*.8,380,1);mdNpc(g,"npc_do_lao",w*.33,h*.79,370,-1);
 trSang2(g,w*.53,h*.55,360,"#ffe08aaa");trAnhCat(g,bmAnh,BM_ANH.m[0],w*.53,h*.82,460,1);
 var i,x=w*.79,y=h*.81;for(i=0;i<70;i++){var a=i*2.4,r=(i%10)*22;g.fillStyle=i%3?"#e8a92e":"#ffdf74";g.beginPath();g.ellipse(x+Math.cos(a)*r,y-Math.max(0,90-r*.42)*(i%7)/7,20,10,0,0,6.284);g.fill();g.strokeStyle="#8a5512";g.lineWidth=2;g.stroke()}
 trAnhCat(g,vtAnh,VT_ANH.m.tui[0],x,y-56,230,-1);
}
function trTam7(g,w,h){
 var i,k;trNen(g,TN_NEN[2],w,h,1.05,.55);trDoc(g,w,h,"#0a0710b0","#0a0710c0");trSang2(g,w*.24,h*.66,460,"#8a3cff88");trSang2(g,w*.72,h*.55,480,"#c8782a55");
 for(k=0;k<2;k++)for(i=0;i<7;i++)mdQuan(g,(i+k)%2?"tuong_no":"tuong_giao","idle",i,w*(.5+k*.03+i*.075),h*(.62+k*.07),150+k*50,-1,.55);
 mdQuan(g,"thong_soai","idle",0,w*.73,h*.83,460,-1);mdQuan(g,"ky_lan_doc","idle",0,w*.25,h*.8,400,1);
}
function trTam8(g,w,h){
 trDoc(g,w,h,"#5a2440","#f0a04a");trSang2(g,w*.5,h*.6,640,"#ffe9a8ee");g.fillStyle="#7a3a50";nui(.62,90,"#8a4658");nui(.68,60,"#5e2e46");nui(.75,34,"#34182c");
 function nui(y,b,m){g.fillStyle=m;g.beginPath();g.moveTo(0,h);for(var x=0;x<=w;x+=16)g.lineTo(x,h*y-Math.abs(Math.sin(x*.0043+b)+.5*Math.sin(x*.011+b*2))*b);g.lineTo(w,h);g.fill()}
 g.fillStyle="#170c14";g.beginPath();g.ellipse(w*.5,h*.98,w*.62,h*.25,0,0,6.284);g.fill();
 var c=document.createElement("canvas");c.width=600;c.height=520;var q=c.getContext("2d");mdHero(q,"h70","idle",0,300,500,420,1);q.globalCompositeOperation="source-in";q.fillStyle="#170c14";q.fillRect(0,0,600,520);g.shadowColor="#ffd98a";g.shadowBlur=18;g.drawImage(c,w*.5-300,h*.74-500);g.shadowBlur=0;
}

// ----- Màn tiêu đề: cài đặt, dòng tác giả, quân thư -----
var MD_TAC_GIA="Đô Úy Nguyễn Tùng Linh",TAC_GIA_KEY="tamquoc_tac_gia_v1";
// Mỗi lần mở game hiện một câu khác câu lần trước. Câu đầu là câu gốc, luôn hiện ở lần mở đầu tiên.
var TAC_GIA_CAU=["đang trấn ải biên cương dẹp giặc Khăn Vàng","đang đi đòi nợ giúp Bình Minh","đang bị Mèo Mun chiếm ghế soái","đang năn nỉ Mã Thiết đập thêm một búa nữa","đang hỏi A Phúc sao bình máu đắt thế","đang chờ rơi món đồ 2%, chờ từ đầu loạn thế","đang trốn Đỗ Lão vì chưa trả tiền kho","đang tập né đòn Lữ Bố, lần thứ một trăm","đang dỗ Manh Manh để Bình Minh đếm vàng","đang nhờ Hoa Nương băng lại ngón tay gõ phím","đang ngồi uống trà với Tuân Du, bàn chuyện bản sau","đang lạc trong Vạn Độc Cốc, đừng tìm"];
var mdCauTG=-1,mdMuon=[]; // câu của lần mở này · các hàng đang mượn từ Thiết lập
function mdDongTacGia(){
 if(mdCauTG<0){var cu=-1,n=TAC_GIA_CAU.length;try{cu=parseInt(localStorage.getItem(TAC_GIA_KEY),10)}catch(e){}
  mdCauTG=cu>=0&&cu<n?(cu+1+Math.floor(Math.random()*(n-1)))%n:0;try{localStorage.setItem(TAC_GIA_KEY,String(mdCauTG))}catch(e){}}
 el("mdTGCau").textContent=TAC_GIA_CAU[mdCauTG];el("mdTGTen").textContent=MD_TAC_GIA;
}
function mdDungTieuDe(){
 el("mdLogo").src=el("mdDe").querySelector("img").src;
 mdBam("mdXem",function(){trMo(mdMoDe)});mdBam("mdCaiNut",function(){mdPhuMo("mdCai")});
 ["mdTGNut","mdTacGia"].forEach(function(k){mdBam(k,function(){mdPhuMo("mdThu")})});
 ["mdCai","mdThu"].forEach(function(k){el(k).addEventListener("click",function(e){if(e.target===this)mdPhuDong()});el(k).querySelector(".dong").addEventListener("click",function(){playSfx("bam");mdPhuDong()})});
}
function mdPhuMo(id){
 md.phu=id;if(id==="mdCai")mdCaiVe();else el("mdThuGui").textContent="Gửi "+(tenNV||"vị tướng chưa rõ tên")+",";
 el(id).classList.add("mo");el("mdDe").inert=true;el(id).querySelector(".dong").focus({preventScroll:true});
}
function mdPhuDong(){
 var k=md.phu;if(!k)return;md.phu="";el(k).classList.remove("mo");el("mdDe").inert=false;el(k==="mdCai"?"mdCaiNut":"mdTGNut").focus({preventScroll:true});
 if(k==="mdCai"){while(mdMuon.length){var o=mdMuon.pop();o.moc.parentNode.replaceChild(o.n,o.moc)}buildUiPane()}
}
// Mượn đúng các hàng của bảng Thiết lập trong game rồi trả lại khi đóng, nên hai nơi luôn cùng một giá trị
function mdCaiVe(){
 var g=el("mdCaiRuot");g.textContent="";
 function muon(n){var moc=document.createComment("");n.parentNode.replaceChild(moc,n);mdMuon.push({n:n,moc:moc});g.appendChild(n)}
 function hang(id){return el(id).closest(".settingsRow")}
 muon(hang("soundToggle"));muon(el("amBang"));
 UI_ROWS.forEach(function(r){if(r.k==="rung"||r.k==="chu")g.appendChild(uiHang(r))});
 if(moDau)muon(hang("exportSave"));muon(hang("importSave"));
 g.scrollTop=0;
}
// ===== HẾT phần mở đầu =====
var TN_ANH={"nv":{"thong_soai":{"m":{"idle":[[0,0,194,214,100,214],[196,0,191,215,95,215],[389,0,194,217,100,217],[585,0,194,214,101,214]],"hit":[[781,0,194,216,102,216],[977,0,198,214,95,214]],"run":[[1177,0,193,209,106.5,209],[1372,0,197,208,111.5,209],[1571,0,194,212,112.5,213],[1767,0,195,211,109.5,213],[0,219,194,209,108.5,210],[196,219,194,211,107.5,212]],"attack":[[392,219,191,208,101,208],[585,219,177,205,105,205],[764,219,170,240,92,240],[936,219,257,199,106,199],[1195,219,253,187,110,187],[1450,219,177,207,89,207]],"dam":[[1629,219,205,188,109,188],[1836,219,182,233,70,233],[0,461,188,257,69,257],[190,461,214,188,105,188],[406,461,193,182,94,182],[601,461,194,214,109,214]],"lao":[[797,461,268,189,112,189],[1067,461,281,182,110,185],[1350,461,314,175,82,182],[1666,461,262,187,106,187]],"death":[[0,720,193,230,108,237],[195,720,219,200,102,207],[416,720,222,180,95,187],[640,720,239,125,115,132],[881,720,297,90,154,90]]},"k":0.625,"src":"@@anh/TN_ANH/nv_thong_soai_src.webp@@"},"thuy_hoang":{"m":{"idle":[[0,0,136,217,72,217],[138,0,142,221,75,221],[282,0,143,222,74,223],[427,0,136,217,73,218]],"hit":[[565,0,165,214,93,215],[732,0,183,209,98,210]],"run":[[917,0,135,205,72.5,205],[1054,0,146,200,75.5,203],[1202,0,143,203,75.5,207],[1347,0,149,202,75.5,204],[1498,0,138,203,69.5,204],[1638,0,123,205,66.5,205]],"attack":[[1763,0,130,212,67,213],[0,224,157,196,81,200],[159,224,149,217,78,221],[310,224,221,195,68,199],[533,224,226,183,87,186],[761,224,140,212,73,212]],"lenh":[[903,224,136,225,70,225],[1041,224,176,223,77,223],[1219,224,164,264,73,266],[1385,224,223,214,82,216],[1610,224,214,207,77,209],[1826,224,140,219,72,219]],"ngoi":[[0,490,228,182,116,182],[230,490,232,177,115,177],[464,490,239,169,119,169],[705,490,235,164,118,164]],"death":[[942,490,161,230,85,230],[1105,490,203,184,101,186],[1310,490,208,163,103,165],[1520,490,219,114,108,116],[1741,490,250,76,122,80]]},"k":0.6667,"src":"@@anh/TN_ANH/nv_thuy_hoang_src.webp@@"},"tuong_giao":{"m":{"idle":[[0,0,77,132,42,132],[79,0,76,131,41,132],[157,0,78,131,43,132],[237,0,76,131,41,132]],"hit":[[315,0,95,131,65,132],[412,0,108,129,62,131]],"run":[[522,0,86,120,25,120],[610,0,97,118,36,119],[709,0,99,118,39,123],[810,0,98,118,40,119],[910,0,83,114,24,116],[995,0,74,114,15,115]],"attack":[[1071,0,78,126,43,127],[1151,0,88,122,27,123],[1151,0,88,122,27,123],[1336,0,156,113,28,114],[1622,0,80,124,44,124],[1622,0,80,124,44,124]],"death":[[1704,0,79,133,43,133],[1785,0,92,124,45,125],[1879,0,115,113,55,115],[0,135,140,82,69,84],[142,135,183,62,70,63]]},"k":0.625,"src":"@@anh/TN_ANH/nv_tuong_giao_src.webp@@"},"tuong_no":{"m":{"idle":[[0,0,90,126,35,126],[92,0,90,125,36,126],[184,0,90,125,37,126],[276,0,90,123,37,124]],"hit":[[368,0,114,118,63,119],[484,0,119,115,45,116]],"run":[[605,0,102,117,29,117],[709,0,106,116,33,117],[817,0,111,108,38,116],[930,0,105,112,33,116],[1037,0,90,113,15,114],[1129,0,93,111,20,112]],"attack":[[1224,0,89,122,35,122],[1315,0,102,101,34,103],[1419,0,112,102,36,104],[1533,0,117,102,39,104],[1652,0,103,102,35,104],[1757,0,88,122,37,123]],"death":[[1847,0,92,125,38,125],[0,128,108,109,36,110],[110,128,123,95,45,96],[235,128,143,69,60,70],[380,128,172,58,75,58]]},"k":0.625,"src":"@@anh/TN_ANH/nv_tuong_no_src.webp@@"},"tran_mo":{"m":{"idle":[[0,0,198,147,103,147],[200,0,195,152,102,153],[397,0,196,155,103,155],[595,0,193,159,105,159]],"hit":[[790,0,186,161,106,162],[978,0,191,159,96,160]],"run":[[1171,0,202,136,112,138],[1375,0,194,133,101,136],[1571,0,201,138,111,142],[1774,0,208,142,120,142],[0,163,186,141,95,143],[188,163,192,137,102,138]],"attack":[[382,163,191,115,95,117],[575,163,194,126,106,126],[771,163,195,150,107,166],[968,163,211,146,114,157],[1181,163,191,125,100,127],[1374,163,192,133,101,135]],"death":[[1568,163,199,152,106,152],[1769,163,206,141,107,141],[0,317,222,114,125,114],[224,317,246,87,124,89],[472,317,261,85,137,86]]},"k":0.625,"src":"@@anh/TN_ANH/nv_tran_mo_src.webp@@"}},"nen":["@@anh/TN_ANH/nen_0.webp@@","@@anh/TN_ANH/nen_1.webp@@","@@anh/TN_ANH/nen_2.webp@@","@@anh/TN_ANH/nen_3.webp@@"],"vat":{"den":"@@anh/TN_ANH/vat_den.webp@@","den_vo":"@@anh/TN_ANH/vat_den_vo.webp@@"},"icon":{"ho_phu_giap":"@@anh/TN_ANH/icon_ho_phu_giap.webp@@","ho_phu_at":"@@anh/TN_ANH/icon_ho_phu_at.webp@@","manh_th":"@@anh/TN_ANH/icon_manh_th.webp@@"}};
