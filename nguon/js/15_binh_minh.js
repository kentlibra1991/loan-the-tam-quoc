/*BINH_MINH_BAT_DAU*/
var BM_ANH={"m":[[0,0,55,150,24],[57,0,55,150,24],[114,0,55,150,24],[171,0,55,150,24]],"atlas":"@@anh/BM_ANH/atlas.webp@@","chanDung":"@@anh/BM_ANH/chanDung.webp@@"};
// ----- NPC BÌNH MINH & MANH MANH -----
// Khối này chỉ chạm vào game qua đối tượng BMG (cau_noi.js) và biến vẽ `ctx`. Chỉnh số ở ngay dưới đây.
var BM_ID="npc_binh_minh",BM_V=[[20,6200],[10,2800],[0,2000]]; // [từ cấp, vàng mỗi phút]
var BM_BINH={toiDa:3,giay:1200,tang:.10,gia:function(c){return 500+30*c}};
var BM_NO={cap:10,phut:5,da:5,hp:8,thay:260,chay:.85,chayGiay:3,thoGiay:1.3};
var BM_VON={cap:10,min:1000,phut:10,gio:8,lai:[5,15]};
var BM_HT={cap:20,phut:20,da:20,dot:[8,10,12],cungLuc:6,tocXe:70,danh:1.6,mat:1,matTL:3,gioiHan:480,suThi:.8};
var BM_QUA={cachNgay:2,tiLe:.02,chac:100,giay:1800,nhan:1.10,loai:{trong:["🥁","trống lắc"],chong:["🎏","chong chóng"],keo:["🍡","kẹo hồ lô"]}};
var BM_LOI={
 chao:["Dạ, em chào đại hiệp ạ. Hôm nay mình kiếm tiền tiếp nha!","Dạ đại hiệp mới về ạ. Uống miếng nước rồi mình tính chuyện làm ăn."],
 som:["Gà chưa gáy em đã dậy rồi ạ. Tiền đâu có đợi mình."],
 toi:["Em vừa về tới. Manh Manh ngủ rồi, đại hiệp nói khẽ thôi nhé."],
 khuya:["Giờ này đại hiệp còn thức ạ? Y hệt chồng em, làm game quên cả ngủ."],
 dieu:"Dạ, chị ấy cũng xinh ạ.",thieu:"Dạ không sao ạ, đại hiệp đi cày thêm rồi quay lại, em chờ.",
 binh:"Dạ của đại hiệp đây ạ. Uống xong khỏe như trâu luôn!",hetBinh:"Dạ thôi ạ, em cũng chỉ được uống ba bình thôi.",
 giaoNo:"Dạ có người thiếu tiền em ba tháng rồi. Đại hiệp nhắc giúp em, nhẹ tay thôi ạ.",xongNo:"Đủ không thiếu một đồng! Phần này em gửi đại hiệp ạ.",
 nhanVon:"Đại hiệp yên tâm, tiền vào tay em chỉ có sinh sôi thôi ạ.",traVon:"Dạ vốn đây, lãi đây. Mình làm tiếp chuyến nữa nha?",
 giaoHT:"Chuyến hàng này là tiền sữa của Manh Manh, em trông cậy đại hiệp ạ.",thangHT:"Hàng về đủ rồi! Manh Manh có tiền sữa rồi, em cảm ơn đại hiệp nhiều ạ.",
 thuaHT:"Người không sao là em mừng rồi ạ. Hàng mình chở lại chuyến khác.",doi:"Dạ bé cứ chỉ ra ngoài thôn đòi quà, em dỗ mãi không được.",
 tang:"Manh Manh cười rồi kìa! Bé chúc đại hiệp gặp nhiều may mắn đó ạ.",xu:"Manh Manh cười khanh khách, dúi cho đại hiệp 1 đồng vàng!",
 tienBay:"Dạ em xin lỗi, tiền cứ tự tìm tới em ạ.",doGui:"Dạ đồ của đại hiệp em giữ kỹ lắm, đủ cả đây ạ."};
var BM_LOI_NO=["Mai trả! Mai nhất định trả!","Ta không có nhà!","Đừng đuổi nữa, ta khất tháng sau!","Bà chủ tính kỹ quá mà!","Hộc... hộc... cho ta thở cái!"];
var bm=null,bmHt=null,bmChay={gan:false,ma:0,noi:null,hat:[],be:0,cau:"",quay:0,no:null,luc:0};

// ----- Lưu -----
function bmMoi(){return {ngay:"",binh:0,giayBinh:0,no:{tt:0,map:0,ngay:""},von:{tien:0,lai:0,luc:0,ngay:""},hoTong:"",doCho:0,qua:{ngay:"",loai:"",co:0,dem:0},giayPhuc:0,xu:0,vat:vtMoi()}}
function bmDoc(o){ // đọc từ save, thiếu hoặc sai thì lấy mặc định
 var m=bmMoi();o=o&&typeof o==="object"?o:{};
 function so(v,max){v=Number(v);return isFinite(v)&&v>0?Math.min(v,max):0}
 function chu(v){return typeof v==="string"&&v.length<12?v:""}
 var n=o.no||{},v=o.von||{},q=o.qua||{};
 m.ngay=chu(o.ngay);m.binh=Math.floor(so(o.binh,BM_BINH.toiDa));m.giayBinh=so(o.giayBinh,BM_BINH.giay*BM_BINH.toiDa*2);
 m.no={tt:Math.floor(so(n.tt,3)),map:Math.floor(so(n.map,99)),ngay:chu(n.ngay)};
 m.von={tien:Math.floor(so(v.tien,1e9)),lai:0,luc:so(v.luc,1e15),ngay:chu(v.ngay)};m.von.lai=Math.floor(so(v.lai,m.von.tien*BM_VON.lai[1]/100+1));
 m.hoTong=chu(o.hoTong);m.doCho=Math.floor(so(o.doCho,99));
 m.qua={ngay:chu(q.ngay),loai:BM_QUA.loai[q.loai]?q.loai:"",co:q.co?1:0,dem:Math.floor(so(q.dem,BM_QUA.chac))};
 m.giayPhuc=so(o.giayPhuc,BM_QUA.giay);m.xu=o.xu?1:0;m.vat=vtDoc(o.vat);vtMun=vtVat=vtSap=null;bm=m;bmHt=null;bmChay.no=null;bmSang();return m}
function bmXuat(){if(!bm)bm=bmMoi();return JSON.parse(JSON.stringify(bm))}

// ----- Ngày giờ -----
function bmGio(){return BMG.gio?BMG.gio():Date.now()}
function bmHai(n){return (n<10?"0":"")+n}
function bmNgay(t){var d=new Date(t===undefined?bmGio():t);return d.getFullYear()+"-"+bmHai(d.getMonth()+1)+"-"+bmHai(d.getDate())}
function bmTuan(){var d=new Date(bmGio());d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return bmNgay(d.getTime())} // ngày thứ Hai của tuần
function bmCach(a,b){function t(s){var p=s.split("-");return Date.UTC(+p[0],+p[1]-1,+p[2])}return Math.round((t(b)-t(a))/864e5)}
function bmSang(){ // sang ngày mới, sửa mốc khi đồng hồ máy lùi
 var h=bmNgay(),g=bmGio();if(!bm)bm=bmMoi();
 if(bm.ngay!==h){bm.ngay=h;bm.binh=0;bm.xu=0;bmChay.be=0;vtNgayMoi();if(bm.no.tt===3)bm.no={tt:0,map:0,ngay:""}} // việc đang làm (1) hoặc chờ thưởng (2) được giữ
 if(bm.von.tien&&g<bm.von.luc)bm.von.luc=g}

// ----- Tác dụng để game hỏi -----
function bmTocDanh(){return bm&&bm.giayBinh>0?BM_BINH.tang:0}
function bmPhuc(){return bm&&bm.giayPhuc>0?BM_QUA.nhan:1}
function bmDongHo(s){s=Math.ceil(s);var h=Math.floor(s/3600),p=Math.floor(s%3600/60);return (h?h+":"+bmHai(p):p)+":"+bmHai(s%60)}
function bmChuBuff(){return !bm?"":[bm.giayBinh>0?"⚡ "+bmDongHo(bm.giayBinh):"",bm.giayPhuc>0?"🍀 "+bmDongHo(bm.giayPhuc):""].filter(Boolean).join("  ")}

// ----- Bốn nhiệm vụ và bình nước. Mỗi hàm kiểm tra lại, đổi trạng thái TRƯỚC, rồi mới cộng trừ. -----
function bmV(){var c=BMG.cap();for(var i=0;i<BM_V.length;i++)if(c>=BM_V[i][0])return BM_V[i][1];return 2000}
function bmSo(n){return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function bmXong(cau,duoc){bmChay.cau=cau;if(duoc!==false)BMG.luu();bmVeBang();return duoc!==false}
function bmMuaBinh(){bmSang();var g=BM_BINH.gia(BMG.cap());
 if(bm.binh>=BM_BINH.toiDa)return bmXong(BM_LOI.hetBinh,false);
 if(BMG.vang()<g)return bmXong(BM_LOI.thieu,false);
 bm.binh++;bm.giayBinh+=BM_BINH.giay;BMG.themVang(-g);return bmXong(BM_LOI.binh)}
function bmNhanNo(){bmSang();if(bm.no.tt!==0||BMG.cap()<BM_NO.cap)return false;
 var ds=BMG.mapNo();if(!ds.length)return bmXong("Dạ đại hiệp mở thêm bản đồ rồi giúp em nha.",false);
 bm.no={tt:1,map:ds[Math.floor(Math.random()*ds.length)],ngay:bmNgay()};return bmXong(BM_LOI.giaoNo)}
function bmHaConNo(){if(bm.no.tt!==1)return false;bm.no.tt=2;bmChay.no=null;BMG.luu();BMG.bao("Đã đòi được nợ! Về gặp Bình Minh nhận hoa hồng.");return true}
function bmTraNo(){bmSang();if(bm.no.tt!==2)return false;
 bm.no=bm.no.ngay===bmNgay()?{tt:3,map:0,ngay:bm.no.ngay}:{tt:0,map:0,ngay:""}; // việc hôm trước: trả thưởng rồi mở việc hôm nay
 var t=BM_NO.phut*bmV();BMG.themVang(t);BMG.themDa(BM_NO.da);BMG.bao("+"+bmSo(t)+" vàng, +"+BM_NO.da+" đá");return bmXong(BM_LOI.xongNo)}
function bmVonMax(){return BM_VON.phut*bmV()}
function bmVonCon(){return bm.von.tien?Math.max(0,bm.von.luc+BM_VON.gio*36e5-bmGio())/1000:0}
function bmGuiVon(tien){bmSang();tien=Math.floor(Math.min(tien,bmVonMax()));
 if(BMG.cap()<BM_VON.cap||bm.von.tien||bm.von.ngay===bmNgay()||!(tien>=BM_VON.min))return false;
 if(BMG.vang()<tien)return bmXong(BM_LOI.thieu,false);
 var p=BM_VON.lai[0]+Math.random()*(BM_VON.lai[1]-BM_VON.lai[0]);
 bm.von={tien:tien,lai:Math.round(tien*p/100),luc:bmGio(),ngay:bmNgay()};BMG.themVang(-tien);return bmXong(BM_LOI.nhanVon)}
function bmNhanVon(){bmSang();if(!bm.von.tien||bmVonCon()>0)return false;
 var t=bm.von.tien+bm.von.lai,l=bm.von.lai;bm.von={tien:0,lai:0,luc:0,ngay:bm.von.ngay};BMG.themVang(t);BMG.bao("Nhận lại "+bmSo(t)+" vàng (lãi "+bmSo(l)+")");return bmXong(BM_LOI.traVon)}
function bmQuaMo(){ // bé đòi quà mới khi đã đủ số ngày; gọi lúc mở bảng
 var q=bm.qua,c=q.ngay?bmCach(q.ngay,bmNgay()):99;if(q.loai||(c>=0&&c<BM_QUA.cachNgay))return false;
 var k=Object.keys(BM_QUA.loai);q.loai=k[Math.floor(Math.random()*k.length)];q.co=0;q.dem=0;return true}
function bmQuaHa(){ // gọi khi hạ một quái thường
 var q=bm&&bm.qua;if(!q||!q.loai||q.co)return false;q.dem++;
 if(Math.random()<BM_QUA.tiLe||q.dem>=BM_QUA.chac){q.co=1;BMG.luu();BMG.bao(BM_QUA.loai[q.loai][0]+" Nhặt được "+BM_QUA.loai[q.loai][1]+" cho Manh Manh!");return true}return false}
function bmTangQua(){bmSang();var q=bm.qua;if(!q.loai||!q.co)return false;bm.qua={ngay:bmNgay(),loai:"",co:0,dem:0};bm.giayPhuc=BM_QUA.giay;return bmXong(BM_LOI.tang)}
function bmChoiBe(){bmSang();bmChay.be++;bmTim();if(bmChay.be>=10&&!bm.xu){bm.xu=1;BMG.themVang(1);return bmXong(BM_LOI.xu)}return false}
function bmNhanDo(){var n=0;while(bm.doCho>0&&BMG.doSuThi()){bm.doCho--;n++}return n?bmXong(BM_LOI.doGui):bmXong("Dạ túi đại hiệp đầy rồi, dọn bớt rồi lấy nha.",false)}

// ----- Con Nợ -----
// Gọi mỗi khung hình trong update. Tự thả Con Nợ khi người chơi tới đúng map.
function bmTick(dt){
 if(!bm)return;bmChay.luc+=dt;
 if((bmChay.ma-=dt)<=0){bmChay.ma=5;bmSang()}
 if(bm.giayBinh>0)bm.giayBinh=Math.max(0,bm.giayBinh-dt);if(bm.giayPhuc>0)bm.giayPhuc=Math.max(0,bm.giayPhuc-dt);
 if(bmChay.quay>0)bmChay.quay-=dt;if(bmChay.noi&&(bmChay.noi.t-=dt)<=0)bmChay.noi=null;
 for(var i=bmChay.hat.length-1;i>=0;i--){var h=bmChay.hat[i];h.t-=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=700*dt;if(h.t<=0)bmChay.hat.splice(i,1)}
 if(bmHt&&bmHt.xe)bmHoTongTick(dt);
 else if(!bmHt&&bm.no.tt===1&&BMG.map()===bm.no.map&&!BMG.coConNo()){bmChay.no={tho:0,chay:BM_NO.chayGiay,huong:1,moc:3,ne:0,cau:0};BMG.taoConNo(BM_NO.hp)}
}
// AI Con Nợ: gọi thay cho AI quái khi m.bmNo. o={px,py,y,trai,phai,toc}; trai, phai là mép chỗ đứng. Trả x mới (tâm).
function bmConNoBuoc(m,x,dt,o){
 var s=bmChay.no||(bmChay.no={tho:0,chay:BM_NO.chayGiay,huong:1,moc:3,ne:0,cau:0}),d=o.px-x,gan=Math.abs(d)<BM_NO.thay&&Math.abs(o.py-o.y)<140,tl=m.hp/(m.maxHp||m.hpMax||m.hp||1);
 while(s.moc>0&&tl<=s.moc*.25){s.moc--;bmTung(x,o.y-40,9);bmNoi((m.bmTrom?VT_LOI.trom:BM_LOI_NO)[Math.floor(Math.random()*3)],2)}
 m.bmChay=false;if(s.tho>0){s.tho-=dt;return x}
 if(!gan){s.chay=Math.min(BM_NO.chayGiay,s.chay+dt);return x}
 if((s.cau-=dt)<=0){s.cau=6;bmNoi(m.bmTrom?vtBoc(VT_LOI.trom):BM_LOI_NO[Math.floor(Math.random()*4)],2.2)}
 if((s.chay-=dt)<=0){s.chay=BM_NO.chayGiay;s.tho=BM_NO.thoGiay;bmNoi(BM_LOI_NO[4],1.3);return x} // chạy một lúc phải đứng thở, nên luôn đuổi kịp
 if(s.ne>0)s.ne-=dt;else s.huong=d>0?-1:1;
 if((s.huong<0&&x<=o.trai+22)||(s.huong>0&&x>=o.phai-22)){s.huong*=-1;s.ne=1.1} // sát mép thì vụt ngược qua người chơi
 m.bmChay=true;m.bmMat=s.huong;return Math.max(o.trai+20,Math.min(o.phai-20,x+s.huong*o.toc*BM_NO.chay*dt))}
// Gọi ở đầu handleMobKill. Trả true nghĩa là quái của Bình Minh: không cho EXP, đồ, vàng thường.
function bmChan(m){if(!m)return false;if(m.bmNo){bmTung(BMG.tam(m),BMG.chanQuai(m)-40,22);if(m.bmTrom)vtTromHa();else bmHaConNo();return true}if(m.bmCuop){if(!bmHt)vtCuopHa();return true}bmQuaHa();return false}

// ----- Hộ tống -----
function bmHoTongVao(){bmSang();if(bmHt||BMG.cap()<BM_HT.cap||bm.hoTong===bmTuan())return false;
 bmDong();bmHt={};var b=BMG.vaoHoTong(); // bmHt khác null TRƯỚC khi đổi map để game không thả quái thường
 if(!b){bmHt=null;return false}
 var r=b.phai-b.trai;bmHt={dot:0,pha:"di",cho:0,con:0,tl:false,ra:0,t:0,dich:b.phai-90,diem:[.27,.53,.79].map(function(k){return b.trai+r*k}),xe:{x:b.trai+130,hp:100,rung:0}};
 BMG.bao(BM_LOI.giaoHT);bmThanh();return true}
function bmHoTongTick(dt){
 var h=bmHt,x=h.xe;h.t+=dt;if(x.rung>0)x.rung-=dt;
 if(BMG.guc())return bmHoTongKet(false,"Đại hiệp đã gục");if(x.hp<=0)return bmHoTongKet(false,h.C&&h.C.song?"Ngọn đèn đã tắt":"Xe hàng đã vỡ");if(h.t>BM_HT.gioiHan*(h.C&&h.C.so?2:1))return bmHoTongKet(false,"Trễ giờ giao hàng");
 if(h.pha==="di"){x.x+=BM_HT.tocXe*dt;x.lan=(x.lan||0)+BM_HT.tocXe*dt;
  var soD=h.C&&h.C.so||3;if(h.dot<soD&&x.x>=h.diem[h.dot]){x.x=h.diem[h.dot];h.pha="danh";h.con=(h.dots||BM_HT.dot)[h.dot];h.tl=h.dot===soD-1;h.cho=.4;BMG.bao((h.C&&h.C.song?"Quân lăng tới! Đợt ":"Có cướp! Đợt ")+(h.dot+1)+"/"+soD)}
  else if(x.x>=h.dich)return bmHoTongKet(true)}
 else{var song=BMG.demCuop();h.cho-=dt;
  if((h.con>0||h.tl)&&song<BM_HT.cungLuc&&h.cho<=0){h.cho=.7;h.ra++;var tl=h.con<=0;if(tl)h.tl=false;else h.con--;
   BMG.taoCuop({x:x.x+(h.ra%4<2?1:-1)*(330+Math.random()*60),nhamXe:!tl&&h.ra%2===0,thuLinh:tl})}
  else if(h.con<=0&&!h.tl&&song===0){h.dot++;h.pha="di";BMG.bao(h.dot<(h.C&&h.C.so||3)?(h.C&&h.C.dem?"Hết một toán, giữ chắc nhé!":"Sạch bóng cướp, đi tiếp nào!"):h.C&&h.C.dem?"Chúng rút rồi!":"Đường thông rồi, sắp tới nơi!")}}
 bmThanh()}
// AI cướp nhắm xe: gọi thay AI quái khi m.bmXe. Trả x mới (tâm); tới nơi thì tự đập xe.
function bmCuopBuoc(m,x,dt,toc){var dich=bmDich();if(!dich)return x;var d=dich.x-x;
 if(Math.abs(d)>64){m.bmCho=.6;return x+(d>0?1:-1)*(toc||95)*dt}
 if((m.bmCho=(m.bmCho||0)-dt)<=0){m.bmCho=BM_HT.danh;bmXeDau(m.bmTL?BM_HT.matTL:BM_HT.mat)}return x}
function bmXeDau(n){var x=bmDich();if(!x)return;x.hp=Math.max(0,x.hp-n);x.rung=.25} // vỡ xe được xử lý ở bmHoTongTick, để không đổi map giữa vòng lặp quái
function bmHoTongKet(thang,vi){
 if(!bmHt)return;var hp=bmHt.xe?bmHt.xe.hp/100:0,chu="",nvh=bmHt.nv?bmHt:null;bmHt=null;bmThanh();if(nvh)return canhXong(nvh,thang,vi); // xóa trạng thái trước để không thưởng hai lần
 if(thang){bm.hoTong=bmTuan();var t=Math.round(BM_HT.phut*bmV()*(.5+.5*hp));BMG.themVang(t);BMG.themDa(BM_HT.da);chu="+"+bmSo(t)+" vàng, +"+BM_HT.da+" đá";
  if(hp>=BM_HT.suThi){if(BMG.doSuThi())chu+=", +1 món Sử Thi";else{bm.doCho++;chu+=", 1 món Sử Thi gửi chỗ Bình Minh"}}}
 BMG.veThon();BMG.luu();BMG.bao(thang?"Giao hàng xong! "+chu:"Hộ tống thất bại: "+vi+". Không mất lượt.");bmMo(thang?BM_LOI.thangHT:BM_LOI.thuaHT)}

// ----- Bảng của Bình Minh -----
function bmLoiChao(){var h=new Date(bmGio()).getHours(),k=h>=23||h<4?"khuya":h<8?"som":h>=19?"toi":"chao";if(BMG.dieuThuyen&&BMG.dieuThuyen()&&Math.random()<.35){bmChay.quay=4;return BM_LOI.dieu}if(vtBac()&&Math.random()<.45)return VT_LOI.than[vtBac()];return BM_LOI[k][Math.floor(Math.random()*BM_LOI[k].length)]}
function bmDangMo(){var b=document.getElementById("bmBang");return !!b&&b.style.display!=="none"}
function bmMo(cau){
 bmSang();if(bmHt)return;var moi=bmQuaMo();if(moi)BMG.luu();bmChay.cau=cau||(moi?BM_LOI.doi:bmLoiChao());
 var b=document.getElementById("bmBang");
 if(!b){
  var st=document.createElement("style");st.textContent=BM_CSS;document.head.appendChild(st);
  b=document.createElement("div");b.id="bmBang";b.setAttribute("role","dialog");b.setAttribute("aria-modal","true");b.setAttribute("aria-label","Bình Minh");
  b.innerHTML='<div class="bmKhung"><div class="bmTrai"><div class="bmHinh"><img alt="Bình Minh bế Manh Manh" src="'+BM_ANH.chanDung+'"><button type="button" class="bmBe" data-bm="be" aria-label="Chơi với Manh Manh"></button><div class="bmBay"></div></div><b>Bình Minh</b><small>Đệ Nhất Mỹ Nhân</small></div><div class="bmPhai"><div class="bmDau"><p class="bmCau" aria-live="polite"></p><button type="button" class="bmTat" data-bm="dong" aria-label="Đóng">✕</button></div><div class="bmTien"></div><div class="bmDs"></div></div></div>';
  document.body.appendChild(b);
  b.addEventListener("click",function(e){var n=e.target.closest("[data-bm]");if(e.target===b)return bmDong();if(!n||n.disabled)return;var ma=n.getAttribute("data-bm"),l=performance.now();if(ma!=="be"&&ma===bmChay.nutCu&&l-bmChay.bam<400)return;bmChay.nutCu=ma;bmChay.bam=l;var f=BM_NUT[n.getAttribute("data-bm")];if(f)f(n)});
  ["pointerdown","touchstart","touchmove","mousedown","wheel"].forEach(function(s){b.addEventListener(s,function(e){e.stopPropagation()},{passive:true})});
  window.addEventListener("keydown",function(e){if(!bmDangMo())return;if(e.key==="Escape"){e.preventDefault();bmDong()}if(!/^(Tab|Enter| )$/.test(e.key)||e.key==="Escape")e.stopImmediatePropagation();else e.stopPropagation()},true);
 }
 b.style.display="flex";b.querySelector(".bmDs").scrollTop=0;bmVeBang();b.querySelector(".bmTat").focus({preventScroll:true});
 if(!cau&&Math.random()<.2)bmTienBay();
 clearInterval(bmChay.hen);bmChay.hen=setInterval(function(){if(bmDangMo())bmVeBang()},1000)}
function bmDong(){var b=document.getElementById("bmBang");if(b)b.style.display="none";clearInterval(bmChay.hen)}
var BM_NUT={dong:bmDong,be:bmChoiBe,binh:bmMuaBinh,no:bmNhanNo,tra:bmTraNo,gui:function(n){bmGuiVon(+n.getAttribute("data-tien"))},von:bmNhanVon,ht:bmHoTongVao,tang:bmTangQua,dogui:bmNhanDo,vtdoi:function(){vtDoiViec();bmVeBang()}};
function bmVeBang(){
 if(!bmDangMo())return;bmSang();var b=document.getElementById("bmBang"),c=BMG.cap(),v=BMG.vang(),h=[],g=BM_BINH.gia(c),i;
 function nut(ma,chu,tat,them){return '<button type="button" data-bm="'+ma+'"'+(tat?" disabled":"")+(them||"")+'>'+chu+"</button>"}
 function the(bieu,ten,mo,nuts,noi){h.push('<div class="bmThe'+(noi?" noi":"")+'"><i>'+bieu+'</i><div><b>'+ten+"</b><span>"+mo+'</span></div><div class="bmNuts">'+nuts+"</div></div>")}
 if(bm.doCho)the("🎁","Đồ gửi","Có "+bm.doCho+" món Sử Thi đang chờ.",nut("dogui","NHẬN"),1);
 the("🍶","Thần Ngưu Thủy","Tốc đánh +10% trong 20 phút. Hôm nay "+bm.binh+"/"+BM_BINH.toiDa+" bình."+(bm.giayBinh>0?" Còn "+bmDongHo(bm.giayBinh)+".":""),nut("binh",bm.binh>=BM_BINH.toiDa?"HẾT LƯỢT":bmSo(g)+" vàng"));
 var n=bm.no;
 the("💰","Đòi nợ giúp nàng",c<BM_NO.cap?"Mở ở Lv."+BM_NO.cap+".":n.tt===1?"Con Nợ đang trốn ở <u>"+BMG.tenMap(n.map)+"</u>. Đuổi theo, hắn hay đứng lại thở!":n.tt===2?"Đã đòi được nợ. Nhận hoa hồng nhé!":n.tt===3?"Hôm nay xong rồi, mai lại có người thiếu nợ.":"Thưởng "+bmSo(BM_NO.phut*bmV())+" vàng, "+BM_NO.da+" đá.",n.tt===2?nut("tra","NHẬN THƯỞNG"):nut("no",n.tt===1?"ĐANG LÀM":n.tt===3?"MAI NHÉ":"NHẬN VIỆC",n.tt!==0||c<BM_NO.cap),n.tt===2);
 the("🐾","Sổ việc vặt",vtMo()?vtMoTa()+" Thân thiết: <u>"+VT_THAN[vtBac()][1]+"</u>.":"Mèo Mun bắt đầu đưa thư từ Lv."+VT.cap+".",nut("vtdoi",vtDoiChu(),!vtMo()||vtDoiKhoa()));
 var con=bmVonCon(),max=bmVonMax(),w=bm.von;
 if(c<BM_VON.cap)the("📈","Góp vốn làm ăn","Mở ở Lv."+BM_VON.cap+".",nut("gui","KHÓA",1));
 else if(w.tien)the("📈","Góp vốn làm ăn",con>0?"Đang gửi "+bmSo(w.tien)+" vàng. Nhận sau "+bmDongHo(con)+".":"Vốn "+bmSo(w.tien)+" và lãi "+bmSo(w.lai)+" vàng đã về!",nut("von","NHẬN VỐN + LÃI",con>0),con<=0);
 else if(w.ngay===bmNgay())the("📈","Góp vốn làm ăn","Hôm nay đã góp rồi, mai mình làm tiếp ạ.",nut("gui","MAI NHÉ",1));
 else{var ds=[],coThe=Math.min(v,max);[.25,.5,1].forEach(function(k){var t=Math.floor(max*k/100)*100;if(t>=BM_VON.min)ds.push(nut("gui",bmSo(t),v<t,' data-tien="'+t+'"'))});
  the("📈","Góp vốn làm ăn","Gửi 8 giờ, lãi 5–15%, không bao giờ lỗ."+(coThe<BM_VON.min?" Cần ít nhất "+bmSo(BM_VON.min)+" vàng.":""),ds.join(""))}
 var htx=bm.hoTong===bmTuan();
 the("🐂","Hộ tống chuyến hàng",c<BM_HT.cap?"Mở ở Lv."+BM_HT.cap+".":htx?"Tuần này đã giao hàng. Thứ Hai có chuyến mới.":"Ba đợt cướp. Tới "+bmSo(BM_HT.phut*bmV())+" vàng, "+BM_HT.da+" đá. Xe còn 80% thêm đồ Sử Thi.",nut("ht",htx?"XONG TUẦN":"LÊN ĐƯỜNG",htx||c<BM_HT.cap));
 var q=bm.qua,ql=BM_QUA.loai[q.loai];
 the(ql?ql[0]:"👶","Manh Manh đòi quà",(!ql?"Bé đang vui, chưa đòi gì thêm.":q.co?"Đã có "+ql[1]+". Tặng bé thôi!":"Bé đòi "+ql[1]+". Hạ quái để tìm, "+q.dem+"/"+BM_QUA.chac+" là chắc chắn có.")+(bm.giayPhuc>0?" Phúc của bé còn "+bmDongHo(bm.giayPhuc)+".":""),nut("tang","TẶNG BÉ",!q.co),q.co);
 if(TM)tmMuaThe(the,nut,v);
 b.querySelector(".bmCau").textContent=bmChay.cau;b.querySelector(".bmTien").textContent="🪙 "+bmSo(v)+" vàng";
 var html=h.join(""),d=b.querySelector(".bmDs");
 if(d.__h!==html){var a=document.activeElement,f=a&&d.contains(a)?a.getAttribute("data-bm"):"";d.innerHTML=html;d.__h=html;if(f){i=d.querySelector('[data-bm="'+f+'"]:not([disabled])');(i||b.querySelector(".bmTat")).focus({preventScroll:true})}}
}
function bmBayLen(chu,so,lop){var o=document.querySelector("#bmBang .bmBay");if(!o)return;for(var i=0;i<so;i++){var s=document.createElement("span");s.textContent=chu;s.className=lop;s.style.left=20+Math.random()*60+"%";s.style.animationDelay=i*.09+"s";o.appendChild(s);setTimeout(function(e){e.remove()},2600,s)}}
function bmTim(){bmBayLen("♥",2,"tim")}
function bmTienBay(){bmBayLen("🪙",7,"xu");setTimeout(function(){if(bmDangMo()){bmChay.cau=BM_LOI.tienBay;bmVeBang()}},1500)}
function bmThanh(){ // thanh trạng thái trên cùng lúc hộ tống
 var t=document.getElementById("bmThanh"),h=bmHt;if(!h||!h.xe){if(t)t.style.display="none";return}
 if(!t){if(!document.getElementById("bmCss2")){var st=document.createElement("style");st.id="bmCss2";st.textContent=BM_CSS2;document.head.appendChild(st)}
  t=document.createElement("div");t.id="bmThanh";t.innerHTML='<span></span><div class="bmMau"><i></i></div><button type="button">RỜI</button>';document.body.appendChild(t);
  t.querySelector("button").onclick=function(){if(!bmHt)return;var n=this;if(n.__hoi){clearTimeout(n.__hen);n.__hoi=0;n.textContent="RỜI";bmHoTongKet(false,"Đại hiệp đã rời đi")}else{n.__hoi=1;n.textContent="CHẮC CHỨ?";n.__hen=setTimeout(function(){n.__hoi=0;n.textContent="RỜI"},3000)}}}
 t.style.display="flex";var c=(h.C?h.C.ten:"🐂")+" "+(h.pha==="danh"?"Đợt "+(h.dot+1)+"/"+(h.C&&h.C.so||3)+" · còn "+(h.con+(h.tl?1:0)+BMG.demCuop())+" tên":"Đang đi · "+h.dot+"/3 đợt")+" · "+(h.C?h.C.vat:"Xe")+" "+Math.ceil(h.xe.hp)+"%";
 if(t.__c!==c){t.__c=c;t.querySelector("span").textContent=c;t.querySelector("i").style.width=h.xe.hp+"%"}}
var BM_CSS="#bmBang{position:fixed;inset:0;z-index:9000;display:none;align-items:center;justify-content:center;padding:8px;background:#060b12cc;font:13px/1.4 system-ui,sans-serif;color:#f3e6cb;touch-action:pan-y}"
+"#bmBang *{box-sizing:border-box}.bmKhung{display:flex;gap:12px;width:min(780px,100%);max-height:100%;padding:12px;border:2px solid #d6ad62;border-radius:14px;background:radial-gradient(circle at 12% 20%,#6b4a24,transparent 45%),linear-gradient(145deg,#3d2a1b,#171c2b);box-shadow:0 12px 40px #000b,inset 0 0 0 1px #6b4a22,inset 0 1px 0 2px #ffe6a733}"
+".bmTrai{flex:0 0 158px;display:flex;flex-direction:column;align-items:center;min-height:0}.bmHinh{position:relative;flex:0 1 auto;min-height:0;display:flex;align-items:flex-end;justify-content:center;width:100%;border-radius:10px;background:radial-gradient(circle at 50% 38%,#ffdf8f,#d98b3a 48%,#5a2f1a 100%);border:1px solid #e8c273;overflow:hidden}.bmHinh img{display:block;width:100%;height:auto;object-fit:contain}"
+".bmBe{position:absolute;right:4%;top:32%;width:44%;height:52%;border:0;background:none;cursor:pointer;border-radius:50%}.bmBe:focus-visible{outline:2px solid #fff}.bmTrai b{margin-top:6px;font-size:17px;color:#ffe3a0}.bmTrai small{color:#d9b98a}"
+".bmPhai{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px}.bmDau{display:flex;gap:8px;align-items:flex-start}.bmCau{flex:1;margin:0;padding:8px 12px;min-height:40px;border-radius:10px;background:#fff7e6;color:#4a2b18;font-weight:600;border:1px solid #b8863b}.bmTat{flex:none;width:42px;height:42px;border:1px solid #b98d6b;border-radius:9px;background:#5a2f27;color:#fff;font-size:16px;cursor:pointer}"
+".bmTien{font-weight:700;color:#ffe08b;font-variant-numeric:tabular-nums}.bmDs{overflow-y:auto;overscroll-behavior:contain;min-height:0;display:grid;gap:6px;padding-right:3px}.bmThe{display:flex;align-items:center;gap:9px;padding:7px 9px;border:1px solid #8a6a3c;border-radius:10px;background:linear-gradient(#33261d,#231c1d)}.bmThe.noi{border-color:#ffd66e;background:linear-gradient(#5a4222,#33261d)}.bmThe i{flex:none;width:30px;text-align:center;font:24px/1 system-ui}.bmThe>div:nth-child(2){flex:1;min-width:0}.bmThe b{display:block;color:#ffe3a0}.bmThe span{display:block;font-size:12px;color:#e3d3b6}.bmThe u{text-decoration:none;color:#ffd66e;font-weight:700}"
+".bmNuts{flex:none;display:flex;gap:5px}.bmNuts button{min-height:40px;min-width:62px;padding:4px 10px;border:1px solid #f0d79a;border-radius:9px;background:linear-gradient(#c2452f,#8a2117);color:#fff3d6;font:800 12px system-ui;cursor:pointer;font-variant-numeric:tabular-nums}.bmNuts button:active{transform:translateY(1px)}.bmNuts button:disabled{background:#3a3533;border-color:#6d6256;color:#b5a894;cursor:default}"
+".bmBay{position:absolute;inset:0;pointer-events:none}.bmBay span{position:absolute;bottom:35%;opacity:0;font-size:20px}.bmBay .tim{color:#ff5d6c;animation:bmLen 1.1s ease-out}.bmBay .xu{animation:bmXu 2s ease-in-out}@keyframes bmLen{0%{opacity:1}to{opacity:0;transform:translateY(-80px)}}@keyframes bmXu{0%{opacity:0;transform:translate(160px,-90px)}40%,60%{opacity:1;transform:none}to{opacity:0;transform:translate(160px,-90px)}}"
+"@media(max-width:620px){.bmKhung{flex-direction:column}.bmTrai{flex:none;flex-direction:row;gap:10px;align-items:center}.bmHinh{width:92px;flex:none}.bmThe{flex-wrap:wrap}.bmThe>div:nth-child(2){flex:1 1 60%}.bmNuts{width:100%}.bmNuts button{flex:1}}@media(max-height:480px){.bmKhung{padding:8px}.bmTrai{flex-basis:140px}}@media(prefers-reduced-motion:reduce){.bmBay{display:none}}";
var BM_CSS2="#bmThanh{position:fixed;left:50%;top:calc(6px + env(safe-area-inset-top));transform:translateX(-50%);z-index:800;display:none;align-items:center;gap:9px;padding:4px 5px 4px 12px;border:1px solid #d6ad62;border-radius:22px;background:#1d1613e6;color:#ffe9bd;font:700 12px system-ui;white-space:nowrap}#bmThanh .bmMau{width:80px;height:9px;border-radius:5px;background:#4a1d17;overflow:hidden}#bmThanh i{display:block;height:100%;background:linear-gradient(#8fe07a,#3f9a3b)}#bmThanh button{min-height:40px;padding:0 13px;border:1px solid #b98d6b;border-radius:20px;background:#5a2f27;color:#fff;font:700 12px system-ui}";

// ----- Vẽ. Gốc tọa độ là thế giới game (sau khi đã dời camera). -----
var bmAnh=new Image();bmAnh.src=BM_ANH.atlas;
function bmLaNang(n){return !!n&&n.id===BM_ID}
function bmVeNguoi(x,base){ // nàng đứng ở x (tâm), base (mặt đất)
 var t=performance.now(),p=BMG.chan(),d=p.x-x,g;if(Math.abs(d)<150&&!bmChay.gan){bmChay.gan=true;bmChay.ui=t+2600}
 ctx.save();ctx.translate(x,base+1);g=ctx.createRadialGradient(0,-44,4,0,-44,58);g.addColorStop(0,"rgba(255,222,140,.42)");g.addColorStop(1,"rgba(255,200,100,0)");ctx.fillStyle=g;ctx.fillRect(-60,-104,120,106); // nắng sớm sau lưng
 if(Math.abs(d)<260&&d<0)ctx.scale(-1,1);
 if(bmAnh.complete&&bmAnh.naturalWidth){var f=BM_ANH.m[Math.floor(t/340)%4],k=.5;ctx.drawImage(bmAnh,f[0],f[1],f[2],f[3],-f[4]*k,-f[3]*k,f[2]*k,f[3]*k)}
 else{ctx.fillStyle="#e9b24c";ctx.fillRect(-11,-52,22,52);ctx.fillStyle="#f2cfae";ctx.fillRect(-7,-68,14,16)}
 ctx.restore()}
function bmNgoaiNhin(){return bmChay.ui>performance.now()} // các NPC gần đó quay nhìn nàng khi hàm này đúng
function bmBong(x,y,c){ctx.save();ctx.font="600 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.textBaseline="middle";var w=ctx.measureText(c).width+16;ctx.fillStyle="rgba(255,250,240,.95)";ctx.strokeStyle="#b8863b";ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-w/2,y-24,w,22,8);else ctx.rect(x-w/2,y-24,w,22);ctx.fill();ctx.stroke();ctx.fillStyle="#4a2b18";ctx.fillText(c,x,y-12.5);ctx.restore()}
function bmNoi(c,t){bmChay.noi={c:c,t:t}}
function bmTung(x,y,n){for(var i=0;i<n&&bmChay.hat.length<60;i++)bmChay.hat.push({x:x,y:y,vx:(Math.random()-.5)*260,vy:-160-Math.random()*190,t:.8+Math.random()*.4})}
function bmVeHat(){var h=bmChay.hat;ctx.save();for(var i=0;i<h.length;i++){ctx.globalAlpha=Math.min(1,h[i].t*3);ctx.fillStyle="#ffd34d";ctx.strokeStyle="#9a6212";ctx.beginPath();ctx.ellipse(h[i].x,h[i].y,Math.abs(Math.cos(h[i].t*14))*4+1,4.5,0,0,7);ctx.fill();ctx.stroke()}ctx.restore()}
function bmVeConNo(m,x,base){ // ông Con Nợ ôm túi vàng, cao 70px
 var t=performance.now(),k=m.hp<=0?"no_guc":m.bmChay?"no_chay":m.hitFlash>0||m.stunT>0?"no_dau":"no",i=k==="no_guc"?Math.min(5,Math.floor((m.deadAt||0)/.11)):k==="no_dau"?(m.hitFlash>0?0:1):k==="no_chay"?[0,2,4,2][Math.floor(t/95)%4]:Math.floor(t/230)%4;
 ctx.save();ctx.translate(x,base);if((m.bmMat||1)<0)ctx.scale(-1,1);htVe(HT_ANH,k,i,0,0);ctx.restore();
 if(bmChay.noi)bmBong(x,base-78,bmChay.noi.c)}
function bmVeXe(base){ // xe bò chở hàng; base: mặt đất tại bmHt.xe.x
 var h=bmHt;if(!h||!h.xe)return;if(h.C&&h.C.dem){(h.C.ve||veHangRao)(h,base);return}var x=h.xe,l=(x.lan||0)/22,di=h.pha==="di",t=performance.now(),e=h.C?"thuoc":x.hp>40?"xe":"hong",f=HT_ANH.m[e][0],g=Math.round(f[2]*.72);
 ctx.save();ctx.translate(x.x+(x.rung>0?Math.sin(x.rung*90)*2.5:0),base);
 if(HT_ANH.img.naturalWidth){ // trục bánh ở x=-14, cao 22px; càng xe gần nằm trước mình bò
  htVe(HT_ANH,e,0,-14,-12);htVe(HT_ANH,"bo",x.rung>0?10:di?4+Math.floor((x.lan||0)/9)%6:Math.floor(t/260)%4,78,1);
  ctx.drawImage(HT_ANH.img,f[0]+g,f[1]+f[3]-26,f[2]-g,14,-14+(g-f[4])/2,-25,(f[2]-g)/2,7);
  ctx.strokeStyle="#4b3020";ctx.lineWidth=2;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-15+(f[2]-f[4])/2-5,-21);ctx.lineTo(100,-38);ctx.stroke();
  ctx.translate(-14,-22);ctx.rotate(l);htVe(HT_ANH,"banh",0,0,22)}
 ctx.restore();
 ctx.fillStyle="#3a1713";ctx.fillRect(x.x-36,base-104,72,7);ctx.fillStyle=x.hp>=80?"#7fd069":x.hp>40?"#f0b840":"#e2553e";ctx.fillRect(x.x-35,base-103,70*x.hp/100,5)}
function bmVeUiDa(){if(!bmNgoaiNhin()||!BMG.viTriNpc)return;var p=BMG.viTriNpc("npc_ma_thiet");if(p)bmBong(p.x,p.y-92,"Ui da!")} // Mã Thiết mải nhìn, đập búa trúng tay

// ----- Tự kiểm: trả danh sách hàm cầu nối còn thiếu -----
function bmKiem(){return "cap vang themVang themDa map tenMap mapNo chan guc luu bao tam chanQuai coConNo taoConNo vaoHoTong veThon demCuop taoCuop doSuThi".split(" ").filter(function(k){return typeof BMG[k]!=="function"})}
// ----- HẾT KHỐI BÌNH MINH -----
// ----- CẦU NỐI BÌNH MINH (đã đối chiếu với code v5.88): nơi khối Bình Minh chạm vào biến của game -----
// Quy ước: x là TÂM theo chiều ngang, y là CHÂN, hệ tọa độ của game (mặt đất = 420). BM_DAT trả mặt đất theo tọa độ VẼ.
var BMG={
 cap:function(){return character.level},
 vang:function(){return character.gold},
 themVang:function(n){character.gold=Math.max(0,character.gold+n);updateCharacterUI()},
 themDa:function(n){enhancementStones+=n;renderInventory()},
 luu:function(){saveCharacter()},
 bao:function(c){showToast(c)},
 map:function(){return currentMap},
 tenMap:function(i){return MAP_TEN[i]},
 guc:function(){return !!player.dead},
 chan:function(){return {x:player.x+player.w/2,y:player.y+player.h}},
 dieuThuyen:function(){return myNu.mang==="dieu_thuyen"},
 viTriNpc:function(id){var n=VILLAGE_NPCS.filter(function(k){return k.id===id})[0];return n?{x:n.x,y:BM_DAT(n.x)-18}:null},
 // Map farm đã mở và hợp cấp để thả Con Nợ. Không có map hợp cấp thì lấy map đã mở cao nhất.
 mapNo:function(){
  var mo=MAP_MO.filter(function(i){return unlocked[i]}),cap={0:[1,15],1:[10,30],2:[20,99],3:[KHO[3][0].cap,99],10:[KHO[10][0].cap,99]},c=character.level;
  var hop=mo.filter(function(i){var k=cap[i]||[1,99];return c>=k[0]&&c<=k[1]});return hop.length?hop:mo.slice(-1)},
 // ---- quái ----
 tam:function(m){return m.x+m.w/2},
 chanQuai:function(m){return m.y+m.h},
 coConNo:function(){return mobs.some(function(m){return m.bmNo&&m.hp>0})},
 taoConNo:function(lanHp){ // một quái thường của map, máu ×lanHp, đứng trên mặt đất cách người chơi vừa phải
  var p=BMG.chan().x,x=p+(p<BM_RONG()/2?520:-520),m=makeSpeciesMob({0:"no_thu",1:"thuong_binh",2:"quy_binh",3:"cung_ky"}[currentMap]||"thuong_binh",x);
  m.hp=m.max=Math.round(m.max*lanHp);m.bmNo=true;m.name="Con Nợ";m.spawnT=.5;mobs.push(m)},
 taoCuop:function(o){ // o={x,nhamXe,thuLinh}
  var m=makeSpeciesMob(o.thuLinh||o.nhamXe||Math.random()<.5?"thuong_binh":"thich_khach",Math.max(40,Math.min(BM_RONG()-80,o.x)));BM_CAP_CUOP(m);
  if(o.thuLinh){m.hp=m.max=m.max*4;m.bmNhan*=1.5;m.bmTL=true}
  m.bmCuop=true;m.bmXe=!!o.nhamXe;m.range=9999;m.spawnT=.5;m.bmLech=(Math.random()-.5)*44;m.name=o.thuLinh?"Thủ Lĩnh Cướp":"Cướp Đường";mobs.push(m)},
 demCuop:function(){return mobs.filter(function(m){return m.bmCuop&&m.hp>0}).length},
 // ---- hộ tống ----
 vaoHoTong:function(m){ // bmHt đã khác null nên spawnMobs không thả quái. Trả mép đường xe đi, null nếu không vào được.
  var cu=autoFarmTargetMap;if(!changeMap(m===undefined?1:m))return null;
  bmFarmCu=cu;try{localStorage.setItem("tamquoc_current_map",String(VILLAGE_MAP))}catch(e){hlLog("ghi vị trí",e)} // tải lại trang thì về thôn
  document.body.classList.add("bmht");el("dungeonToggle").style.display="none";player.x=70;return {trai:0,phai:BM_RONG()}},
 veThon:function(){
  document.body.classList.remove("bmht");if(player.dead)respawn();changeMap(VILLAGE_MAP);player.x=1770;player.face=1;
  if(bmFarmCu!==null){autoFarmTargetMap=bmFarmCu;bmFarmCu=null;updateAutoFarmZoneUI()}},
 doSuThi:function(){ // thêm một món Sử Thi đúng cấp; túi đầy thì trả false, Bình Minh giữ hộ
  if(inventory.length>=50)return false;
  var ds=BMG.mapNo(),b=ds[ds.length-1],it=createDropItem(3,"",{map:b,ilvl:rollItemLevel(b,character.level)});
  inventory.push(it);nhatDuoc(it);renderInventory();return true}
};
var bmFarmCu=null,bmVeTL=false;
function BM_RONG(){return map().width}      // bề ngang map hiện tại
function BM_DAT(x){return H*.73}            // mặt đất tại x, tọa độ vẽ
// Sức cướp theo cấp. Mốc: [cấp, máu, hệ số sát thương so với quái Trác Quận]. Số đo ghi trong nhật ký v5.88.
var BM_CUOP=[[20,540,2],[25,740,2.25],[40,1450,3],[60,2600,4],[70,3300,4.5]];
function BM_CAP_CUOP(m){
 var c=character.level,i=1;if(c<20&&bmHt&&bmHt.nv){m.hp=m.max=Math.round(45+c*c*1.1);m.bmNhan=.5+c*.06;return}while(i<BM_CUOP.length-1&&BM_CUOP[i][0]<c)i++;
 var a=BM_CUOP[i-1],b=BM_CUOP[i],k=Math.max(0,Math.min(1,(c-a[0])/(b[0]-a[0])));
 m.hp=m.max=Math.round(a[1]+(b[1]-a[1])*k);m.bmNhan=a[2]+(b[2]-a[2])*k}
// Gọi đầu vòng AI quái. Trả true khi đã xử lý xong (Con Nợ, cướp nhắm xe). Cướp nhắm người chơi vẫn dùng AI thường nhưng không có tổ để quay về.
function bmQuaiBuoc(m,dt){
 if(!m.bmNo&&!m.bmCuop)return false;
 m.isReinforcement=true; // chết không gọi viện binh
 if(!m.bmNo&&!m.bmXe){m.home=player.x;m.returning=false;return false}
 m.animTime=(m.animTime||0)+dt;m.home=m.x;m.rallyTimer=0;
 if(m.hp<=0){m.deadAt=(m.deadAt||0)+dt;return true}
 m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);
 if(m.stunT>0){m.stunT-=dt;m.bmChay=false;m.attackState="";return true}
 if(m.meT>0){m.meT-=dt;m.bmChay=false;m.attackState="";return true}
 if(dialogOpen||player.dead||m.spawnT>0)return true;
 var cham=1;if(m.slowT>0){m.slowT-=dt;cham=.5}
 var nua=m.w/2,x=m.x+nua,p=BMG.chan();
 if(m.bmNo){m.maxHp=m.max;m.x=bmConNoBuoc(m,x,dt,{px:p.x,py:p.y,y:m.y+m.h,trai:0,phai:BM_RONG(),toc:175*cham})-nua}
 else if(bmDich()){
  var l=m.bmLech||0,dX=bmDich().x;m.face=Math.sign(dX-x)||1;m.x=bmCuopBuoc(m,x+l,dt,(m.bmTocXe||95)*cham)-l-nua;
  var t=BM_HT.danh-(m.bmCho||0),gan=Math.abs(dX-x-l)<=64;m.attackState=gan&&t>=0&&t<.24?"strike":"";m.attackElapsed=t} // chỉ để chọn khung vung vũ khí
 m.x=Math.max(0,Math.min(BM_RONG()-m.w,m.x));m.y=420-m.h;return true}
// Vẽ Con Nợ và Thủ Lĩnh. Trả true khi đã vẽ thay hình thường. y: mép trên của quái, tọa độ vẽ.
function bmVeQuai(m,x,y){
 var cx=x+m.w/2,dat=y+m.h;
 if(m.bmNo){
  ctx.save();if(m.hp<=0)ctx.globalAlpha*=Math.max(0,Math.min(1,(1-(m.deadAt||0))/.4));
  ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(cx,dat,20,4,0,0,7);ctx.fill();
  if(m.hitFlash>0&&!ddMucCua(m)){ctx.shadowColor="#fff1bd";ctx.shadowBlur=16}ctx.save();ctx.translate(cx,dat);ddThanVe(m,40,82,10,function(){bmVeConNo(m,0,0)});ctx.restore();ctx.shadowBlur=0;
  if(m.hp>0){ddTren(function(){ctx.fillStyle="#170e0f";khungVe(cx-28,dat+6,56,7);ctx.fillStyle="#ffd34d";mauVe(cx-27,dat+7,54*Math.max(0,m.hp/m.max),5);
   if(!bmChay.noi)bmTen(m.bmTrom?"KẺ TRỘM":"CON NỢ",cx,dat-80,"#ffe08a")})}
  ctx.restore();return true}
 if(m.bmTL&&!bmVeTL){
  bmVeTL=true;ctx.save();ctx.translate(cx,dat);ctx.scale(1.3,1.3);ctx.translate(-cx,-dat);drawMob(m,x,y);ctx.restore();bmVeTL=false;
  if(m.hp>0)ddTren(function(){bmTen("THỦ LĨNH CƯỚP",cx,dat-132,"#ff9a8a")});return true}
 return false}
function bmTen(t,x,y,mau){ctx.save();ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#1b1216";ctx.fillStyle=mau;ctx.strokeText(t,x,y);ctx.fillText(t,x,y);ctx.restore()}
// ----- HẾT CẦU NỐI -----
/*BINH_MINH_HET*/
