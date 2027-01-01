/*VIEC_VAT_BAT_DAU*/
// ----- SỔ VIỆC VẶT CỦA BÌNH MINH, MÈO MUN ĐƯA THƯ (v6.15) -----
// Việc tự nhận: Mèo Mun chạy tới đưa thư, xong việc thì mang vàng và đá tới. Không mở hộp thoại, không đụng tới Auto.
// Trạng thái lưu ở bm.vat. pha: 0 chờ thư · 1 đang làm · 2 xong, chờ Mun mang thưởng. Thưởng chỉ cộng ở vtTra.
var VT={cap:5,ngay:20,nghi:[15,35],gio:180,chuoi:12,doi:3,giaDoi:500,choAuto:12,sap:60};
var VT_HANG=[
 {ten:"THƯỜNG",tile:60,vang:1500,da:1,nhan:1,mau:"#5f86a8"},
 {ten:"GẤP",tile:30,vang:3000,da:3,nhan:1.3,mau:"#d9652b"},
 {ten:"HIẾM",tile:10,vang:8000,da:8,nhan:1.6,mau:"#9a4fd0"}];
var VT_HE=[[20,1],[10,.45],[0,.3]];                                    // [từ cấp, phần thưởng được nhận]
var VT_MOC={5:[2000,2],10:[2500,3],15:[3500,4],20:[5000,5]};           // xong bao nhiêu việc trong ngày: [vàng, đá] thêm
var VT_THAN=[[0,"Người quen"],[20,"Bạn làm ăn"],[60,"Thân tình"],[150,"Tri kỷ"],[300,"Như người nhà"]]; // [tổng số việc đã làm, tên]. Mỗi bậc thêm 1% ra việc Hiếm
// auto: Auto có thể tự làm · ten: tên việc hiện cho người chơi
var VT_LOAI={
 quai:{auto:1,ten:function(v){return "Hạ "+v.n+" "+MOB_X[v.q].name+" ở "+MAP_TEN[v.m]}},
 bay:{auto:1,ten:function(v){return "Hạ "+v.n+" quái bất kỳ"}},
 ta:{auto:1,ten:function(v){return "Hạ "+v.n+" Tinh Anh"+(v.m>=0?" ở "+MAP_TEN[v.m]:"")}},
 boss:{auto:1,ten:function(){return "Hạ một boss bất kỳ"}},
 gom:{ten:function(v){return "Nhặt "+v.n+" gói hàng rơi ở "+MAP_TEN[v.m]}},
 be:{ten:function(v){return "Tìm hòm hàng trên bệ cao ở "+MAP_TEN[v.m]}},
 thu:{ten:function(v){return "Giao thư cho "+vtTenNpc(v.q)+" ở "+MAP_TEN[VILLAGE_MAP]}},
 trom:{ten:function(v){return "Bắt kẻ trộm tiền ở "+MAP_TEN[v.m]}},
 sap:{ten:function(v){return "Giữ sạp hàng, đuổi "+v.n+" tên cướp ở "+MAP_TEN[v.m]}},
 khat:{ten:function(v){return "Hạ "+v.n+" quái mà không uống thuốc"}},
 chuoi:{ten:function(v){return "Hạ liên tiếp "+v.n+" quái, không nghỉ quá "+VT.chuoi+" giây"}}
};
var VT_LOI={
 // Vừa chạy vừa báo hạng, theo thứ tự THƯỜNG, GẤP, HIẾM
 chay:[
  ["Meo~ Việc thường thôi, Mun đi từ từ...","Thư thường nè! Khỏi vội, Mun cũng đâu có vội.","Meo, có việc thường. Chạy chút cho tiêu cơm.","Việc thường ngày của chị Bình Minh đây, meo."],
  ["Việc gấp! Tránh đường cho mèo béo!","Gấp gấp gấp! Mun chạy rớt cả mỡ rồi nè!","Meo!! Thư gấp! Chị Bình Minh hối quá trời!","Việc gấp! Mun bỏ dở cả đĩa cá đó, meo!"],
  ["MEO!!! Việc HIẾM! Đại hiệp đứng yên đó!","Việc hiếm! Mun giấu kỹ lắm mới mang tới được!","Hiếm lắm nha! Cả tháng Mun mới chạy nhanh vầy!","Meo meo! Thư niêm phong vàng, việc HIẾM đó!"]],
 giao:{
  quai:["{ten} giúp chị Bình Minh nha.","Tụi nó cướp hàng của tiệm. {ten} nha, meo."],
  bay:["{ten}. Con nào cũng được, Mun không kén.","Đường chở hàng đông quái quá. {ten} giùm nha."],
  ta:["{ten}. Con to nhất đàn đó, meo.","Có đứa dám trêu Mun béo! {ten} cho Mun!"],
  boss:["{ten}. Mun đứng xa cổ vũ nha, meo.","Đơn hàng lớn nhất tháng: {ten}!"],
  gom:["Xe hàng đổ rồi. {ten} giùm nha.","Mun lỡ làm rơi hàng. {ten}, đừng mách chị nha."],
  be:["{ten}. Mun leo không nổi, tại... thang yếu.","Có hòm hàng bỏ quên. {ten} nha, meo."],
  thu:["{ten}, còn 3 phút thôi đó!","Mun mỏi chân rồi. {ten} giúp Mun nha."],
  trom:["{ten}! Mun rượt mà hụt hơi rồi.","Nó ôm cả túi tiền chạy kìa! {ten}!"],
  sap:["Cướp tới sạp hàng rồi! {ten} nha!","{ten}! Mun giữ... đĩa cá phía sau."],
  khat:["Có người cá là đại hiệp làm không nổi: {ten}.","{ten}. Mun nhịn ăn còn được nè, à mà không."],
  chuoi:["{ten}. Thở đều nha, meo!","Chị muốn xem đại hiệp mạnh cỡ nào: {ten}."]},
 mang:["Tiền tới! Tiền tới! Nặng quá trời, meo!","Mun mang thưởng tới nè, chưa ăn bớt đồng nào!","Leng keng, leng keng! Vàng của đại hiệp đây!","Xong việc rồi hả? Đợi Mun, Mun tới liền!"],
 tra:["{thuong}. Đếm đủ nha, Mun không chịu trách nhiệm đâu.","{thuong} nè. Chị Bình Minh khen đại hiệp giỏi đó, meo.","Của đại hiệp: {thuong}. Của Mun: một cái vuốt đầu.","{thuong}! Làm với đại hiệp thích ghê, meo.","{thuong}. Mun cắn thử rồi, vàng thật đó."],
 moc:"Xong {so} việc hôm nay! Chị Bình Minh thưởng thêm {thuong}.",
 het:"Đủ {so} việc rồi! Thưởng thêm {thuong}. Mai Mun lại tới, giờ Mun đi ngủ, meo~",
 doi:["Thấy đại hiệp bận tay, Mun đổi thư khác nè: {ten}.","Meo, thư này hợp hơn: {ten}."],
 ve:["Mun còn thư khác, đi nha, meo~","Mun giao thư rồi ăn cá đây!","Cố lên nha đại hiệp!","Đừng nói ai Mun nặng nha."],
 trom:["Mèo béo mà rượt dai dữ!","Tiền này ta nhặt được mà!","Đừng đuổi nữa, ta trả... mai trả!"],
 than:["","Dạ làm ăn với đại hiệp em yên tâm lắm ạ.","Dạ đại hiệp tới là em vui rồi, việc để đó tính sau.","Dạ có đại hiệp, em với Manh Manh ngủ ngon hẳn. Mèo Mun cũng nhắc hoài.","Dạ mời đại hiệp vô nhà uống nước. Người nhà cả, khách sáo chi ạ."]
};
var VT_ANH={"m":{"thu":[[0,0,152,95,73,2],[154,0,154,98,73,1],[310,0,152,103,73,6],[464,0,151,98,73,15],[617,0,148,100,73,0],[767,0,145,94,73,2]],"tui":[[0,105,151,96,73,2],[153,105,151,98,73,2],[306,105,153,101,73,10],[461,105,149,98,73,16],[612,105,147,101,73,0],[761,105,146,95,73,1]],"ngoi":[[0,208,130,119,70,0],[132,208,133,120,72,0],[267,208,133,121,72,0],[402,208,136,121,76,0],[540,208,139,122,68,1],[681,208,148,122,72,1]],"mat":[[0,332,170,160,0,0],[172,332,172,156,0,0],[346,332,171,164,0,0]]},"atlas":"@@anh/VT_ANH/atlas.webp@@"};VT_ANH.co=.55; // ảnh Mèo Mun: khung [x, y, rộng, cao, neo x, độ cao chân], co: cỡ vẽ so với ảnh lưu
var vtMun=null,vtVat=null,vtSap=null,vtBan=0,vtBuoc=0,vtLoiCu={}; // Mèo Mun đang có mặt · đồ cần nhặt · sạp hàng · giây việc không hợp với Auto

// ----- Lưu -----
function vtMoi(){return {xong:0,doi:0,than:0,truoc:"",pha:0,cho:8,h:-1,v:null}}
function vtDoc(o){
 var m=vtMoi();if(!o||typeof o!=="object")return m;
 function so(x,a,b){x=Number(x);return isFinite(x)?Math.max(a,Math.min(b,x)):a}
 m.xong=Math.floor(so(o.xong,0,VT.ngay));m.doi=Math.floor(so(o.doi,0,999));m.than=Math.floor(so(o.than,0,1e6));m.cho=so(o.cho,0,VT.nghi[1]);m.h=Math.floor(so(o.h,-1,2));
 m.truoc=VT_LOAI[o.truoc]?o.truoc:"";
 var v=o.v,p=Math.floor(so(o.pha,0,2));
 if(p&&v&&VT_LOAI[v.l]){
  var x={l:v.l,h:Math.floor(so(v.h,0,2)),m:Math.floor(so(v.m,-1,99)),q:typeof v.q==="string"?v.q:"",p:Math.floor(so(v.p,0,99)),n:Math.floor(so(v.n,1,200)),c:0,t:so(v.t,0,VT.gio)};x.c=Math.floor(so(v.c,0,x.n));
  if((x.m<0||MAP_MO.indexOf(x.m)>=0)&&(x.l!=="quai"||MOB_X[x.q])&&(x.l!=="thu"||vtNpcCo(x.q))&&(x.l!=="be"||maps[x.m]&&maps[x.m].platforms[x.p])&&(!/^(quai|gom|be|trom|sap)$/.test(x.l)||x.m>=0)){m.v=x;m.pha=p}
 }
 return m}
function vtNgayMoi(){var a=bm.vat;a.xong=0;a.doi=0} // việc đang làm và thưởng đang chờ được giữ sang ngày mới

// ----- Số liệu -----
function vtHe(){var c=BMG.cap();for(var i=0;i<VT_HE.length;i++)if(c>=VT_HE[i][0])return VT_HE[i][1];return VT_HE[VT_HE.length-1][1]}
function vtThuong(vang,da){var k=vtHe();return {vang:Math.round(vang*k/10)*10,da:Math.max(1,Math.round(da*k))}}
function vtChuThuong(r){return "+"+bmSo(r.vang)+" vàng, +"+r.da+" đá"}
function vtBac(){var b=0;VT_THAN.forEach(function(t,i){if(bm.vat.than>=t[0])b=i});return b}
function vtMo(){return !!bm&&BMG.cap()>=VT.cap&&!!unlocked[0]}
function vtTen(v){return VT_LOAI[v.l].ten(v)}
function vtNpcCo(id){return id!==BM_ID&&VILLAGE_NPCS.some(function(n){return n.id===id})}
function vtTenNpc(id){var n=VILLAGE_NPCS.filter(function(k){return k.id===id})[0];return n?n.name:""}
function vtBoc(a){return a[Math.floor(Math.random()*a.length)]}
function vtNoi(khoa,a,the){ // chọn một câu, không trùng câu vừa nói
 var c=vtBoc(a);if(a.length>1)while(c===vtLoiCu[khoa])c=vtBoc(a);vtLoiCu[khoa]=c;
 for(var k in the||{})c=c.split("{"+k+"}").join(the[k]);return c}
function vtRutHang(){var t=[VT_HANG[0].tile,VT_HANG[1].tile,VT_HANG[2].tile+vtBac()],r=Math.random()*(t[0]+t[1]+t[2]);return r<t[2]?2:r<t[2]+t[1]?1:0}

// ----- Chọn việc -----
function vtLoaiQuai(m){var c=SPAWN_CFG[m];return c?Object.keys(c.mix).filter(function(g){return MOB_X[g]&&g!=="xe_luong"&&g!=="trong_tran"}):[]}
function vtBe(m){return maps[m].platforms.map(function(p,i){return i}).filter(function(i){return i>0&&maps[m].ladders.some(function(l){var p=maps[m].platforms[i];return l.top===p.y&&l.x>p.x&&l.x<p.x+p.w})})}
function vtMap(){if(MAP_MO.indexOf(currentMap)>=0)return currentMap;if(autoCombat&&mapUnlocked(autoFarmTargetMap))return autoFarmTargetMap;return vtBoc(BMG.mapNo())}
// Việc v có làm được với Auto đang chạy không. Dùng cả lúc chọn việc lẫn lúc đổi việc bị kẹt.
function vtHopAuto(v){
 if(!VT_LOAI[v.l].auto)return false;if(v.l==="bay")return true;
 var khu=farmPrefs.mode==="area",vong=farmPrefs.mode==="travel";
 if(v.l==="quai"||v.l==="ta"&&v.m>=0)return !vong&&v.m===currentMap&&(!khu||v.l==="ta"); // tự chuyển khu vực thì việc gắn với một map sẽ phải chờ rất lâu
 if(v.l==="ta")return !khu&&!MAP_TINH_ANH[currentMap];
 return v.l==="boss"&&!khu&&bossMapActive()}
function vtTao(l,h){
 var m=vtMap(),k=VT_HANG[h].nhan,v={l:l,h:h,m:-1,q:"",p:0,n:1,c:0,t:0};
 if(l==="quai"){v.m=m;var ds=vtLoaiQuai(m);if(!ds.length)return null;v.q=vtBoc(ds);v.n=Math.round(15*k)}
 else if(l==="bay")v.n=Math.round(35*k);
 else if(l==="ta"){if(MAP_TINH_ANH[m]){v.m=m;v.n=Math.round(15*k)}else{v.n=autoCombat?2:1;if(!autoCombat&&!mobs.some(function(o){return o.elite&&o.hp>0}))return null}}
 else if(l==="boss"){if(!bossMapActive()&&(BMG.cap()<20||!unlocked[2]))return null}
 else if(l==="gom"){v.m=m;v.n=8}
 else if(l==="be"){v.m=m;var b=vtBe(m);if(!b.length)return null;v.p=vtBoc(b)}
 else if(l==="thu"){v.q=vtBoc(VILLAGE_NPCS.filter(function(n){return n.id!==BM_ID})).id;v.t=VT.gio}
 else if(l==="trom"){if(bm.no.tt===1)return null;v.m=m}
 else if(l==="sap"){if(BMG.cap()<20)return null;v.m=m;v.n=Math.round(6*k)}
 else if(l==="khat")v.n=Math.round(15*k);
 else if(l==="chuoi")v.n=Math.round(16*k);
 return !autoCombat||vtHopAuto(v)?v:null}
function vtChon(h){
 var ds=Object.keys(VT_LOAI).filter(function(l){return l!==bm.vat.truoc&&l!=="boss"}),i,j,v;
 for(i=ds.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));v=ds[i];ds[i]=ds[j];ds[j]=v}
 if(h===2&&bm.vat.truoc!=="boss"&&Math.random()<.5)ds.unshift("boss");
 for(i=0;i<ds.length;i++){v=vtTao(ds[i],h);if(v)return v}
 return vtTao("bay",h)} // Auto theo khu chỉ làm được loại này

// ----- Tiến độ. Các hàm dưới được game gọi ở đúng chỗ xảy ra sự việc. -----
function vtDangLam(l){var a=bm&&bm.vat;return !!a&&a.pha===1&&!!a.v&&(!l||a.v.l===l)}
function vtCong(){var a=bm.vat,v=a.v;v.c=Math.min(v.n,v.c+1);if(v.c>=v.n)vtXong()}
function vtXong(){var a=bm.vat;a.pha=2;a.cho=1.2;playSfx("duViec");BMG.luu()}
function vtHa(m){ // hạ một quái, kể cả trong phó bản
 if(!vtDangLam()||m.vat)return;var v=bm.vat.v,ta=!!(m.elite||m.anTu||m.laBoss),d=false;
 if(v.l==="bay")d=true;
 else if(v.l==="khat")d=true;
 else if(v.l==="chuoi"){d=true;v.t=VT.chuoi}
 else if(v.l==="quai")d=!m.pb&&currentMap===v.m&&m.species===v.q;
 else if(v.l==="ta")d=v.m>=0?!m.pb&&currentMap===v.m:ta;
 else if(v.l==="boss")d=!!m.laBoss;
 if(d)vtCong()}
function vtBoss(){if(vtDangLam("boss"))vtCong()}
function vtTromHa(){if(vtDangLam("trom"))vtCong()}
function vtCuopHa(){if(vtDangLam("sap"))vtCong()}
function vtGapNpc(id){if(vtDangLam("thu")&&bm.vat.v.q===id)vtCong()}
function vtUong(){if(vtDangLam("khat")&&bm.vat.v.c>0){bm.vat.v.c=0;BMG.bao("🐾 Lỡ uống thuốc, đếm lại từ đầu")}}
function vtHong(cau){ // hỏng việc: không mất lượt, thư sau cùng hạng
 var a=bm.vat;a.h=a.v.h;a.truoc=a.v.l;a.v=null;a.pha=0;a.cho=4;vtDon();BMG.luu();BMG.bao("🐾 "+cau+" Không mất lượt, Mèo Mun sẽ mang thư khác.")}
function vtDon(){vtVat=null;vtSap=null;mobs=mobs.filter(function(m){return !m.bmTrom&&!(m.bmCuop&&!bmHt)})}

// ----- Nhận và trả thưởng: chỉ xảy ra khi Mèo Mun đã chạy tới nơi -----
function vtNhan(v){var a=bm.vat;vtDon();a.v=v;a.pha=1;a.h=-1;vtBan=0;BMG.luu()}
function vtTra(){
 var a=bm.vat,g=VT_HANG[a.v.h],r=vtThuong(g.vang,g.da),moc,q=null;
 a.truoc=a.v.l;a.v=null;a.pha=0;a.cho=VT.nghi[0]+Math.random()*(VT.nghi[1]-VT.nghi[0]);a.xong++;a.than++; // đổi trạng thái trước rồi mới cộng, nên không trả hai lần
 moc=VT_MOC[a.xong];if(moc)q=vtThuong(moc[0],moc[1]);
 BMG.themVang(r.vang+(q?q.vang:0));BMG.themDa(r.da+(q?q.da:0));BMG.luu();playSfx("vang");
 return {r:r,q:q,so:a.xong}}
function vtDoiViec(){ // nút ĐỔI VIỆC: 3 lần miễn phí mỗi ngày, sau đó tốn vàng; hạng giữ nguyên
 bmSang();var a=bm.vat;if(a.pha!==1||vtMun)return false;var g=vtGiaDoi();if(BMG.vang()<g)return false;
 a.doi++;if(g)BMG.themVang(-g);a.truoc=a.v.l;vtNhan(vtChon(a.v.h));return true}
function vtGiaDoi(){return bm.vat.doi<VT.doi?0:Math.round(VT.giaDoi*vtHe()/10)*10}
function vtDoiKhoa(){return bm.vat.pha!==1||!!vtMun||BMG.vang()<vtGiaDoi()}
function vtDoiChu(){var c=VT.doi-bm.vat.doi;return c>0?"ĐỔI VIỆC ("+c+")":"ĐỔI · "+bmSo(vtGiaDoi())+" vàng"}

// ----- Mỗi khung hình -----
function vtTick(dt){
 if(!bm||!bm.vat)return;vtThanh();var noi=!!(vtMun&&vtMun.cau&&vtMun.tt!=="di");if(noi!==vtTick.noi){vtTick.noi=noi;document.body.classList.toggle("munNoi",noi)} // lúc Mun nói thì tạm ẩn chữ TRÚNG ĐÒN giữa màn hình
 if(vtMun&&(vtMun.map!==currentMap||pb||bmHt))vtMun=null; // đổi map giữa chừng: chưa nhận, chưa trả gì cả, Mun sẽ chạy lại
 if(!vtMo()||pb||bmHt)return;
 var a=bm.vat,nghi=gamePaused();
 if(vtMun)vtMunTick(dt);
 else if(!nghi&&!recall.t){
  if(a.pha===0&&a.xong<VT.ngay&&(a.cho-=dt)<=0){if(a.h<0)a.h=vtRutHang();vtGoiMun("thu",vtChon(a.h),a.h)}
  else if(a.pha===2&&(a.cho-=dt)<=0)vtGoiMun("mang",null,a.v.h);
 }
 if(a.pha!==1||nghi)return;var v=a.v;
 if(autoCombat&&!vtHopAuto(v)){if((vtBan+=dt)>=VT.choAuto&&!vtMun){vtBan=0;a.truoc=v.l;vtGoiMun("doi",vtChon(v.h),v.h)}}else vtBan=0;
 if(v.l==="thu"&&(v.t-=dt)<=0)return vtHong("Trễ giờ giao thư rồi!");
 if(v.l==="chuoi"&&v.c>0&&(v.t-=dt)<=0){v.c=0;BMG.bao("🐾 Đứt chuỗi, đếm lại từ đầu")}
 if(v.m!==currentMap||autoCombat&&!VT_LOAI[v.l].auto){vtVat=null;if(vtSap){vtSap=null;v.c=0}return}
 if(v.l==="gom"||v.l==="be")vtNhat(v);
 else if(v.l==="trom"){if(!BMG.coConNo()&&bm.no.tt!==1){bmChay.no=null;BMG.taoConNo(5);var t=mobs[mobs.length-1];t.bmTrom=true;t.name="Kẻ Trộm"}}
 else if(v.l==="sap")vtSapTick(v,dt)}
function vtNhat(v){
 var i,p=BMG.chan();
 if(!vtVat){
  vtVat=[];var w=BM_RONG(),con=v.n-v.c;
  if(v.l==="be"){var f=map().platforms[v.p],l=map().ladders.filter(function(k){return k.top===f.y&&k.x>f.x&&k.x<f.x+f.w})[0];vtVat.push({x:l.x>f.x+f.w/2?f.x+34:f.x+f.w-34,y:420+f.y,to:1})}
  else for(i=0;i<con;i++)vtVat.push({x:150+(w-300)*(i+.2+Math.random()*.6)/con,y:420,to:0});
 }
 for(i=vtVat.length-1;i>=0;i--){var o=vtVat[i];if(Math.abs(o.x-p.x)<30&&Math.abs(o.y-p.y)<34){vtVat.splice(i,1);spawnParticles(o.x,o.y-14,"#ffd98a",12,110);playSfx("loot");vtCong();if(!vtVat||!vtDangLam())return}}}
function vtSapTick(v,dt){
 if(player.dead)return;
 if(!vtSap){v.c=0;mobs=mobs.filter(function(m){return !m.bmCuop});var p=BMG.chan().x;vtSap={x:p+(p<BM_RONG()/2?190:-190),hp:VT.sap,rung:0,cho:2.5,ra:0};BMG.bao("🐾 Dựng sạp xong! Cướp sắp tới, giữ sạp nhé")}
 var s=vtSap;if(s.rung>0)s.rung-=dt;if(s.hp<=0)return vtHong("Sạp hàng vỡ mất rồi!");
 if((s.cho-=dt)<=0&&s.ra<v.n&&BMG.demCuop()<5){s.cho=.7;s.ra++;BMG.taoCuop({x:s.x+(s.ra%2?1:-1)*(330+Math.random()*60),nhamXe:s.ra%3!==0,thuLinh:false})}}
function bmDich(){return bmHt&&bmHt.xe?bmHt.xe:vtSap} // thứ bọn cướp đang nhắm: xe hàng hoặc sạp

// ----- Mèo Mun. viec: thu (đưa thư) · mang (mang thưởng) · doi (đổi thư cho hợp với Auto) -----
function vtGoiMun(viec,v,h){
 var tr=camera,ph=Math.min(camera+W,map().width),ben=Math.random()<.5?-1:1,p=BMG.chan().x;
 vtMun={viec:viec,v:v,h:h,map:currentMap,ben:ben,x:ben<0?tr-60:ph+60,y:420,mat:-ben,tt:"den",t:0,chay:true,phach:0,nhay:0,
  ngam:viec==="mang"?"tui":"thu",cau:viec==="mang"?vtNoi("mang",VT_LOI.mang):vtNoi("chay"+h,VT_LOI.chay[h]),nhan:viec==="mang"?"THƯỞNG VIỆC "+VT_HANG[h].ten:"VIỆC "+VT_HANG[h].ten};
 playSfx("meo")}
function vtMunTick(dt){
 var u=vtMun,p=BMG.chan(),dich=Math.max(34,Math.min(BM_RONG()-34,p.x+u.ben*62)),d,toc=Math.max(300,Math.abs(player.vx)*1.35+90),y=420;u.t+=dt;
 if(u.tt==="di"){
  u.x+=u.ben*300*dt;u.mat=u.ben;u.chay=true;if(u.t>1.3)u.cau="";if(u.x<camera-80||u.x>camera+W+80||u.t>5){vtMun=null;return}
 }else{
  d=dich-u.x;
  if(u.tt==="den"&&u.t>6)u.x=dich,d=0; // người chơi chạy quá nhanh: nhảy vọt tới nơi
  u.chay=u.tt==="den"?Math.abs(d)>8:Math.abs(d)>(u.chay?10:80);
  if(u.chay){u.x+=Math.sign(d)*Math.min(Math.abs(d),toc*dt);u.mat=Math.sign(d)||u.mat}else u.mat=Math.sign(p.x-u.x)||u.mat;
  if(Math.abs(p.x-u.x)<150)y=u.san=player.ground?p.y:u.san||420;
  if(u.tt==="den"&&!u.chay)vtToi(u);
  else if(u.tt==="dung"&&u.t>u.lau){if(u.sau){u.cau=u.sau;u.sau="";u.t=0;u.lau=4.2}else{u.tt="di";u.t=0;u.cau=vtNoi("ve",VT_LOI.ve)}}
 }
 var dy=y-u.y;if(Math.abs(dy)>2){u.y+=Math.sign(dy)*Math.min(Math.abs(dy),420*dt);u.nhay=Math.min(1,u.nhay+dt*6)}else{u.y=y;u.nhay=Math.max(0,u.nhay-dt*6)}
 if(u.chay){u.phach+=dt*11;if((vtBuoc-=dt)<=0){vtBuoc=.16;spawnParticles(u.x-u.mat*22,u.y-3,"#cbb894",2,45)}}}
function vtToi(u){
 u.tt="dung";u.t=0;u.lau=5;u.ngam="thu";
 if(u.viec==="mang"){
  var k=vtTra(),c=vtChuThuong(k.r);u.cau=vtNoi("tra",VT_LOI.tra,{thuong:c});bmTung(u.x,u.y-30,14);floatDamage(u.x,u.y-58,"+"+bmSo(k.r.vang)+" vàng","#ffe16b");floatDamage(u.x,u.y-76,"+"+k.r.da+" đá","#9fd8ff");
  if(k.manh){u.lau=3.6;u.sau=VT_LOI.het.replace("{so}",k.so).replace("{thuong}",T43.munManh+" "+MANH[k.manh].ten);showToast("🐾 +"+T43.munManh+" "+MANH[k.manh].ten+" · đang có "+manhCo(k.manh)+"/"+manhDoi(k.manh))}
  else if(k.q){u.lau=3.6;u.sau=(k.so>=VT.ngay?VT_LOI.het:VT_LOI.moc).replace("{so}",k.so).replace("{thuong}",vtChuThuong(k.q))}
 }else{
  // Auto có thể vừa bật hoặc vừa đổi map trong lúc Mun chạy: thư không còn hợp thì chọn lại, giữ nguyên hạng
  if(!u.v||autoCombat&&!vtHopAuto(u.v))u.v=vtChon(u.h);
  vtNhan(u.v);u.cau=vtNoi(u.viec+u.v.l,u.viec==="doi"?VT_LOI.doi:VT_LOI.giao[u.v.l],{ten:vtTen(u.v)});playSfx("loot");questUiDirty=true}
}

// ----- Vẽ -----
function vtVe(base){ // đồ vật dưới đất, vẽ sau lưng quái
 var t=performance.now(),k=base-420;
 if(vtDangLam("thu")&&currentMap===VILLAGE_MAP&&!pb){var n=BMG.viTriNpc(bm.vat.v.q);if(n)bmBong(n.x,n.y-104+Math.sin(t/260)*3,"✉ Giao thư ở đây")}
 if(vtVat)vtVat.forEach(function(o){
  var y=o.y+k;ctx.save();ctx.translate(o.x,y);ctx.globalAlpha=.35+.2*Math.sin(t/200+o.x);ctx.fillStyle="#ffd98a";ctx.beginPath();ctx.ellipse(0,-2,o.to?30:20,o.to?8:5,0,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.lineWidth=2;ctx.lineJoin="round";ctx.strokeStyle="#2b1a14";var w=o.to?17:11,h=o.to?22:15;
  ctx.fillStyle=o.to?"#9a5a2a":"#b9874a";ctx.beginPath();ctx.roundRect(-w,-h,w*2,h,3);ctx.fill();ctx.stroke();ctx.fillStyle="#a83a2a";ctx.fillRect(-2.5,-h+1,5,h-2);
  if(o.to){ctx.fillStyle="#ffd34d";ctx.beginPath();ctx.roundRect(-5,-15,10,9,2);ctx.fill();ctx.stroke()}else{ctx.fillStyle="#d9c08a";ctx.beginPath();ctx.ellipse(0,-h-2,5,3,0,0,7);ctx.fill();ctx.stroke()}
  ctx.fillStyle="#ffe9a8";ctx.font="900 13px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillText("▼",0,-h-12+Math.sin(t/180+o.x)*3);ctx.restore()});
 if(vtSap){var s=vtSap;ctx.save();ctx.translate(s.x+(s.rung>0?Math.sin(s.rung*90)*2.5:0),base);ctx.lineWidth=2;ctx.lineJoin="round";ctx.strokeStyle="#2b1a14";
  var o=function(m,x,y,w,h,r){ctx.fillStyle=m;ctx.beginPath();ctx.roundRect(x,y,w,h,r||2);ctx.fill();ctx.stroke()};
  o("#6a4526",-42,-78,5,78);o("#6a4526",37,-78,5,78);o("#8a5a2c",-46,-34,92,34,3);o("#a8743c",-50,-39,100,8,3);
  o("#b9874a",-32,-55,18,16,5);o("#d9a441",-8,-53,16,14,3);o("#a83a2a",16,-57,15,18,3);
  for(var i=0;i<6;i++){ctx.fillStyle=i%2?"#f1e6cd":"#c2452f";ctx.beginPath();ctx.moveTo(-54+i*18,-78);ctx.lineTo(-36+i*18,-78);ctx.lineTo(-36+i*18,-64);ctx.quadraticCurveTo(-45+i*18,-56,-54+i*18,-64);ctx.closePath();ctx.fill();ctx.stroke()}
  o("#7e2a20",-56,-86,112,9,3);ctx.restore();
  ctx.fillStyle="#3a1713";ctx.fillRect(s.x-36,base-104,72,7);ctx.fillStyle=s.hp>VT.sap*.4?"#7fd069":"#e2553e";ctx.fillRect(s.x-35,base-103,70*Math.max(0,s.hp)/VT.sap,5)}}
var vtAnh=new Image();vtAnh.src=VT_ANH.atlas;
function vtVeMun(u,k){ // x là tâm, y là chân. Ảnh gốc quay mặt sang phải
 var m=VT_ANH.m,i,f,z=VT_ANH.co,y=u.y+k-u.nhay*8;
 if(u.chay)f=m[u.ngam==="tui"?"tui":"thu"][Math.floor(u.phach)%6];
 else{i=u.t%3.2;f=m.ngoi[u.t<2.2?4+Math.floor(u.t/.18)%2:i>2.9?2:Math.floor(i/.5)%2]} // vừa tới thì vẫy chân kêu meo, sau đó ngồi yên, thỉnh thoảng chớp mắt
 ctx.save();ctx.translate(u.x,y);ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(0,u.nhay*8-1,Math.max(20,33-f[5]*.8),5,0,0,7);ctx.fill();
 if(vtAnh.complete&&vtAnh.naturalWidth){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.scale(u.mat<0?-1:1,1);ctx.drawImage(vtAnh,f[0],f[1],f[2],f[3],-f[4]*z,-(f[3]+f[5])*z+2,f[2]*z,f[3]*z)}
 ctx.restore()}
function vtXuongDong(c,w){var d=[],s="";c.split(" ").forEach(function(x){var y=s?s+" "+x:x;if(s&&ctx.measureText(y).width>w){d.push(s);s=x}else s=y});d.push(s);return d}
function vtHud(){var r={phai:0,duoi:0,trai:1e9,tren:0,day:0},o=document.getElementById("buffRow"),c=o&&o.getBoundingClientRect();if(c&&c.width&&c.height){r.trai=c.left;r.tren=c.top;r.day=c.bottom}["quest","vtThanh"].forEach(function(i){var e=document.getElementById(i),b=e&&e.getBoundingClientRect();if(b&&b.width){r.phai=Math.max(r.phai,b.right);r.duoi=Math.max(r.duoi,b.bottom)}});return r}
function vtVeLoi(base){ // Mèo Mun và bong bóng lời kèm chân dung, vẽ sau cùng để không bị quái che; bong bóng luôn nằm gọn trong màn hình
 var u=vtMun;if(u)vtVeMun(u,base-420);if(!u||!u.cau)return;var phong=" GD Icon,Be Vietnam Pro,system-ui";
 ctx.save();ctx.font="600 13px"+phong;ctx.textBaseline="middle";ctx.textAlign="left";
 if(u.cauCu!==u.cau){u.cauCu=u.cau;u.dong=vtXuongDong(u.cau,Math.min(215,W-120))}
 var di=u.tt==="di",g=VT_HANG[u.h],w=Math.max.apply(null,u.dong.map(function(d){return ctx.measureText(d).width})),nhan=di?"":u.nhan,mat=di?0:62;
 ctx.font="800 11px"+phong;w=Math.max(w,nhan?ctx.measureText(nhan).width:0)+20+mat;
 var cao=Math.max(u.dong.length*18+12+(nhan?19:0),di?0:62),x=Math.max(camera+8,Math.min(camera+W-w-8,u.x-w/2)),y=Math.max(8,u.y+base-420-(u.chay?70:82)-cao);
 if(u.neCau!==u.cau){u.neCau=u.cau;u.ne=vtHud()} // né bảng thông tin ở góc trái và hàng hiệu lực ở bên phải
 if(y<u.ne.duoi&&x-camera<u.ne.phai)x=Math.min(camera+W-w-8,camera+u.ne.phai+8);
 else if(y<u.ne.day&&y+cao>u.ne.tren&&x+w-camera>u.ne.trai-6)x=Math.max(camera+8,camera+u.ne.trai-6-w);
 ctx.fillStyle="#fff8ea";ctx.strokeStyle=g.mau;ctx.lineWidth=2;ctx.lineJoin="round";
 var mx=Math.max(x+14,Math.min(x+w-14,u.x));ctx.beginPath();ctx.roundRect(x,y,w,cao,9);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(mx-7,y+cao-1.2);ctx.lineTo(mx,y+cao+8);ctx.lineTo(mx+7,y+cao-1.2);ctx.fill();ctx.beginPath();ctx.moveTo(mx-7,y+cao);ctx.lineTo(mx,y+cao+8);ctx.lineTo(mx+7,y+cao);ctx.stroke();
 if(nhan){ctx.fillStyle=g.mau;ctx.beginPath();ctx.roundRect(x+1,y+1,w-2,19,[8,8,0,0]);ctx.fill();ctx.fillStyle="#fff";ctx.fillText(nhan,x+8+mat,y+11)}
 if(mat&&vtAnh.complete&&vtAnh.naturalWidth){var f=VT_ANH.m.mat[u.viec==="mang"?2:u.h],z=64/f[2];ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(vtAnh,f[0],f[1],f[2],f[3],x+2,y+cao-f[3]*z-1,64,f[3]*z)}
 ctx.font="600 13px"+phong;ctx.fillStyle="#3b2618";var y0=y+(nhan?19:0),le=(cao-(nhan?19:0)-u.dong.length*18)/2;u.dong.forEach(function(d,i){ctx.fillText(d,x+10+mat,y0+le+9+i*18)});ctx.restore()}

// ----- Dòng theo dõi dưới bảng nhiệm vụ, thẻ trong Sổ nhiệm vụ và bảng Bình Minh -----
function vtDongTin(){
 var a=bm.vat,v=a.v;
 if(a.pha===2)return "Xong! Mèo Mun đang mang thưởng tới";
 if(a.pha===1)return vtTen(v)+(v.n>1?" · "+v.c+"/"+v.n:"")+(v.l==="thu"?" · còn "+bmDongHo(v.t):v.l==="chuoi"&&v.c>0?" · "+Math.ceil(v.t)+"s":"");
 return a.xong>=VT.ngay?"Hôm nay đủ việc rồi, mai Mèo Mun lại tới":"Mèo Mun sắp mang thư tới"}
function vtThanh(){
 var a=bm.vat,hien=vtMo()&&a.pha>0&&!bmHt&&!pb,t=document.getElementById("vtThanh");
 if(!t){var q=document.getElementById("quest");if(!q||!hien)return;
  t=document.createElement("div");t.id="vtThanh";t.setAttribute("role","button");t.setAttribute("aria-label","Việc vặt đang làm, mở Sổ nhiệm vụ");t.innerHTML="<b></b><span></span>";t.onclick=openQuestBook;q.parentNode.insertBefore(t,q.nextSibling)}
 var c=hien?a.v.h+"|"+vtDongTin():"";if(t.__c===c)return;t.__c=c;t.style.display=hien?"flex":"none";
 if(hien){var g=VT_HANG[a.v.h];t.firstChild.textContent="🐾 "+g.ten;t.firstChild.style.background=g.mau;t.lastChild.textContent=vtDongTin()}}
function vtMocKe(){for(var k in VT_MOC)if(bm.vat.xong<+k){var r=vtThuong(VT_MOC[k][0],VT_MOC[k][1]);return "Đủ "+k+" việc thêm "+bmSo(r.vang)+" vàng, "+r.da+" đá."}return ""}
function vtMoTa(){var a=bm.vat,s="Hôm nay "+a.xong+"/"+VT.ngay+" việc. ";
 if(a.v&&a.pha){var g=VT_HANG[a.v.h],r=vtThuong(g.vang,g.da);s+="Việc "+g.ten.toLowerCase()+": "+vtDongTin()+". Thưởng "+bmSo(r.vang)+" vàng, "+r.da+" đá. "}else s+=vtDongTin()+". ";
 return s+vtMocKe()}
function vtThe(root){ // thẻ trong Sổ nhiệm vụ
 if(!bm||!bm.vat)return;var c=mk("div","qCard"+(bm.vat.pha?" on":""));c.appendChild(mk("b","","🐾 Sổ việc vặt · Mèo Mun đưa thư"));
 if(!vtMo())c.appendChild(mk("div","qDim","Mèo Mun bắt đầu đưa thư từ Lv."+VT.cap+", sau khi mở Đào Nguyên."));
 else{c.appendChild(mk("div","",vtMoTa()));c.appendChild(mk("div","qDim","Thân thiết với Bình Minh: "+VT_THAN[vtBac()][1]+" ("+bm.vat.than+" việc). Việc tự nhận, thưởng do Mèo Mun mang tới. Khi bật Auto, Mun chỉ giao việc Auto làm được."));
  var b=mk("button","",vtDoiChu());b.type="button";b.disabled=vtDoiKhoa();b.onclick=function(){if(vtDoiViec()){playSfx("loot");renderQuestBook()}};c.appendChild(b)}
 root.appendChild(c)}
var VT_CSS="#vtThanh{display:none;align-items:center;gap:7px;pointer-events:auto;cursor:pointer;max-width:min(300px,62vw);padding:4px 9px 4px 4px;border-radius:9px;background:#17110fd9;border:1px solid #6b5138;color:#f6ead2;font:500 11.5px/1.3 var(--f-chu,system-ui);touch-action:manipulation;grid-column:1/-1}#vtThanh b{flex:none;padding:3px 6px;border-radius:6px;color:#fff;font-weight:800;font-size:10px;white-space:nowrap}body.no-quest #vtThanh,body.moMan #vtThanh{display:none!important}body.munNoi #combatToast{opacity:0!important}";
(function(){var st=document.createElement("style");st.textContent=VT_CSS;document.head.appendChild(st)})();
/*VIEC_VAT_HET*/
