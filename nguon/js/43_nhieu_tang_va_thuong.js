/*TANG_BAT_DAU*/
// ===== v6.41: QUÁI NHIỀU TẦNG và CAMERA LÊN XUỐNG =====
// Mỗi bệ: [x, rộng, y]; thang: [x, đỉnh, chân]. Bệ cũ giữ nguyên số thứ tự vì nhiệm vụ và việc vặt lưu số bệ trong save.
// Thang phải nằm trong bệ trên, và chân thang nằm trên mặt đất (0) hoặc trong bệ dưới.
var TANG={
 0:{be:[[300,320,-88],[540,300,-176],[980,330,-88],[1215,300,-176],[1780,290,-88],[1610,260,-176]],
    thang:[[345,-88,0],[580,-176,-88],[1030,-88,0],[1270,-176,-88],[1960,-88,0],[1822,-176,-88]]},
 1:{be:[[260,300,-88],[490,310,-176],[980,320,-88],[1230,310,-176],[1660,270,-88],[740,280,-264],[1460,290,-264]],
    thang:[[330,-88,0],[525,-176,-88],[1040,-88,0],[1265,-176,-88],[1720,-88,0],[772,-264,-176],[1500,-264,-176]]},
 2:{be:[[340,260,-88],[530,320,-176],[1080,260,-88],[780,270,-264],[1050,270,-176]],
    thang:[[395,-88,0],[565,-176,-88],[1290,-88,0],[815,-264,-176],[1115,-176,-88]]},
 3:{be:[[300,260,-80],[360,190,-165],[700,270,-90],[1070,260,-150],[1430,270,-90],[1840,260,-80],[1850,190,-165],[500,270,-250],[1620,270,-250]],
    thang:[[328,-80,0],[405,-165,-80],[830,-90,0],[1110,-150,0],[1560,-90,0],[2072,-80,0],[1990,-165,-80],[525,-250,-165],[1870,-250,-165]]}
};
TANG[XB_MAP]={be:[[430,250,-85],[630,270,-170],[1090,240,-85],[1290,270,-170],[1700,170,-85],[2190,170,-85],[855,250,-255],[1510,270,-255]],
    thang:[[490,-85,0],[655,-170,-85],[1140,-85,0],[1310,-170,-85],[1760,-85,0],[2320,-85,0],[880,-255,-170],[1535,-255,-170]]};
Object.keys(TANG).forEach(function(id){var T=TANG[id],m=maps[id];
 m.platforms=[{x:0,y:0,w:m.width}].concat(T.be.map(function(b){return {x:b[0],w:b[1],y:b[2]}}));
 m.ladders=T.thang.map(function(l){return {x:l[0],top:l[1],bottom:l[2]}})});
// Quái từng bệ. Quái cận chiến yếu ở tầng 2, quái bắn xa và cầm khiên ở tầng 3, Tinh Anh ở tầng cao nhất.
function vungBe(ma,ds){return ds.map(function(z){return {id:ma+z[0],plat:z[0],g:[z[1]],cap:z[2]}})} // [bệ, loại quái, số con]
// v6.42: quái thường mỗi map nhiều hơn v6.41 đúng 50% (14, 20, 18, 21, 20 thành 21, 30, 27, 32, 30). Tinh Anh, Boss, xe lương giữ nguyên.
HIGH_ZONES[0]=vungBe("DN_",[[2,"no_thu",3],[6,"no_thu",2],[4,"no_thu",2],[1,"classic",3],[3,"classic",3],[5,"classic",2]]);
HIGH_ZONES[1]=vungBe("TQ_",[[6,"classic",2],[7,"classic",2],[1,"classic",3],[3,"classic",3],[5,"classic",2],[2,"thuong_binh",5],[4,"thuong_binh",4]]);
HIGH_ZONES[2]=vungBe("HP_",[[4,"classic",3],[1,"classic",3],[3,"classic",2],[2,"quy_binh",3],[5,"quy_binh",3]]);
HIGH_ZONES[3]=vungBe("QD_",[[3,"trong_tran",2],[5,"trong_tran",1],[4,"khien_binh",3],[2,"khien_binh",2],[7,"khien_binh",1],[8,"classic",3],[9,"classic",2],[1,"classic",3],[6,"classic",3]]);
HIGH_ZONES[XB_MAP]=vungBe("XB_",[[8,"hoa_binh",3],[2,"hoa_binh",2],[4,"hoa_binh",2],[7,"thuy_dao",3],[1,"thuy_dao",3],[3,"thuy_dao",3],[5,"thuy_dao",2]]);
(function(){var M={0:[21,{classic:9,son_lang:5,no_thu:7}],1:[30,{classic:12,thuong_binh:9,thich_khach:9}],2:[27,{classic:9,quy_binh:9,u_hon:5,doi_quy:4}],3:[32,{classic:11,khien_binh:8,cung_ky:4,trong_tran:3,dia_dao:5,xe_luong:1}]};
M[XB_MAP]=[30,{thuy_dao:14,hoa_binh:7,thiet_toa:3,thuy_quy:3,cam_tu:3}];
Object.keys(M).forEach(function(id){var c=SPAWN_CFG[id];c.cap=M[id][0];c.mix=M[id][1];c.every/=1.5;c.gap/=1.5})})();
AIR_ZONE[2].y=[190,412];
var _ifT=initFlyer;initFlyer=function(m){_ifT(m);if(AIR_ZONE[currentMap]){m.homeY=235+Math.random()*115;m.y=m.homeY-m.h}};
// Tinh Anh lên tầng cao nhất: [bệ]
var TANG_TA={0:4,1:7,3:9};
var _pdT=populateDensity;populateDensity=function(){
 _pdT();var p=TANG_TA[currentMap];if(!p||pb||bmHt)return;var f=map().platforms[p];
 mobs.concat(eliteTemplates).forEach(function(m){if(!m.elite||m.species)return;m.x=f.x+f.w/2-m.w/2;placeHigh(m,{plat:p,id:"TINH_ANH"})});
};
// Hai quái trên cùng một bệ không đứng chồng nhau
var _hsT=highSpawnX;highSpawnX=function(z,w,cfg,range){
 for(var i=0,x;i<6;i++){x=_hsT(z,w,cfg,range);if(x===null)return null;if(!mobs.some(function(m){return m.hp>0&&m.plat===z.plat&&Math.abs(m.x+m.w/2-x-w/2)<70}))return x}
 return x;
};

// ----- Auto: tìm đường qua nhiều chặng thang -----
function beCo(x,floor){ // số bệ có mặt sàn floor, gần x nhất
 if(floor>=414)return 0;var r=-1,g=31;map().platforms.forEach(function(p,i){if(!i||Math.abs(420+p.y-floor)>6)return;var d=x<p.x?p.x-x:x>p.x+p.w?x-p.x-p.w:0;if(d<g){g=d;r=i}});return r;
}
function thangCua(i){var p=map().platforms[i];return map().ladders.filter(function(l){return l.top===p.y&&l.x>p.x&&l.x<p.x+p.w})[0]||null}
function beDuoi(l){if(!l||l.bottom>=0)return 0;var r=0;map().platforms.forEach(function(p,i){if(i&&p.y===l.bottom&&l.x>p.x&&l.x<p.x+p.w)r=i});return r}
function duongLen(i){var d=[i],n=0;while(i>0&&n++<6){i=beDuoi(thangCua(i));d.push(i)}return d} // từ đích xuống tới đất
autoGo=function(x,floor){
 var c=player.x+player.w/2,feet=player.y+player.h,dir=x>=c?1:-1,P=map().platforms;
 if(player.climbing){autoV=autoNav.up!==undefined&&feet>autoNav.up+2&&autoNav.dich===floor?-1:0;return 0}
 if(Math.abs(feet-floor)<=14){autoNav={exit:0};return Math.abs(x-c)<4?0:dir}
 var at=playerPlatform();if(at===null)return autoNav.exit||dir;
 var dich=beCo(x,floor);if(dich<0)return dir;
 var d=duongLen(dich),k=d.indexOf(at);
 if(k>0){var l=thangCua(d[k-1]);if(!l)return dir;autoNav.exit=0;
  if(Math.abs(l.x-c)<9){autoNav.up=420+l.top;autoNav.dich=floor;autoV=-1;return 0}return l.x>c?1:-1}
 if(k===0)return dir;
 // đang ở bệ ngoài đường đi: tới chỗ nhảy xuống trúng bệ gần đích nhất, không có thì nhảy xuống ngay
 var f=P[at],tot=(d.length-1)*600,px=c;
 d.forEach(function(b,i){if(!b||P[b].y<=f.y)return;var a=Math.max(f.x+16,P[b].x+16),z=Math.min(f.x+f.w-16,P[b].x+P[b].w-16);if(a>z)return;var q=Math.max(a,Math.min(z,c));if(floorUnder(q,feet+12)!==420+P[b].y)return;var g=i*600+Math.abs(q-c);if(g<tot){tot=g;px=q}});
 if(Math.abs(px-c)>5)return px>c?1:-1;
 roiBe();return dir;
};
// Nhảy xuống xuyên bệ: giữ XUỐNG rồi bấm NHẢY (phím S + Space), Auto cũng dùng
function roiBe(){
 if(!(playerPlatform()>0)||player.climbing||player.hitStun>0||player.skillCast||player.dead)return false;
 player.y+=9;player.vy=80;player.ground=false;autoNav.exit=0;return true;
}
var _juT=jump;jump=function(){if(!dialogOpen&&!player.climbing&&player.ground&&(keys.KeyS||keys.ArrowDown||touchV>0)&&!autoCombat&&roiBe())return;_juT()};
// Quãng đường thật tới mục tiêu, tính cả thang; Auto dùng để chọn quái gần nhất
function duongGia(x,floor){
 var c=player.x+player.w/2,at=playerPlatform(),t=beCo(x,floor),feet=player.y+player.h,g=0;
 if(t<0||at===null)return Math.abs(x-c)+(Math.abs(floor-feet)>14?230+Math.abs(floor-feet)*.4:0);
 var d=duongLen(t),k=d.indexOf(at);if(k<0){g=60;k=d.length-1}
 for(var i=k-1;i>=0;i--){var l=thangCua(d[i]);if(!l)return 5000;g+=Math.abs(l.x-c)+(l.bottom-l.top)*1.25+25;c=l.x}
 return g+Math.abs(x-c);
}

// ----- Camera lên xuống: chỉ chạy khi nhân vật đứng cao tới mức sắp khuất mép trên -----
var camY=0,camDich=0;
function camTick(dt){
 var y=0;if(!pb&&!bmHt&&!map().safe&&TANG[currentMap]){
  if(player.ground||player.climbing||player.y+player.h>420+camLuc)camLuc=player.y+player.h-420;
  y=Math.max(0,Math.min(H*.63,270)-(H*.73+camLuc))}else camLuc=0;
 camDich=y;camY+=(y-camY)*Math.min(1,dt*4.5);if(Math.abs(camY-y)<.3)camY=y;
}
// Màn hình thấp (điện thoại xoay ngang) mới cần camera dọc; nền phía sau trôi chậm hơn cảnh trước
function camCo(){return !!TANG[currentMap]&&!pb&&!bmHt&&H*.73-270<Math.min(H*.63,270)}
function nenDoc(y,cao,base){return camCo()?Math.min(0,Math.max(y+camY*.4,Math.min(H,base+camY)-cao)):y}
var camLuc=0,_ktT=khoTick;khoTick=function(dt){_ktT(dt);camTick(dt)};
var _cmT=changeMap;changeMap=function(t){var r=_cmT(t);if(r){camLuc=0;camY=0}return r};
// Quan Độ: cột chống cho hai chòi cao mới
var _qdT=veQuanDo;veQuanDo=function(base){
 [8,9].forEach(function(i){var f=map().platforms[i];if(!f||f.x+f.w<camera-20||f.x>camera+W+20)return;[f.x+16,f.x+f.w-26].forEach(function(x){rect(x-1,base+f.y+12,11,-f.y-10,"#211712");rect(x,base+f.y+12,9,-f.y-12,"#5a4632");rect(x,base+f.y+12,2,-f.y-12,"#7a6146")});
  ctx.save();ctx.strokeStyle="#4a3929";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(f.x+20,base-92);ctx.lineTo(f.x+f.w-22,base+f.y+22);ctx.moveTo(f.x+f.w-22,base-92);ctx.lineTo(f.x+20,base+f.y+22);ctx.stroke();ctx.restore()});
 _qdT(base)};
// Leo thang tốn thời gian nên quái thường ở các map nhiều tầng cho thêm chút EXP, để EXP mỗi giờ giữ như trước. Vàng không nhân.
// v6.42: quái nhiều hơn 50% nên EXP mỗi con chia lại, EXP mỗi giờ của Auto giữ gần như v6.41
var TANG_XP={0:.82,1:1.03,2:1.02,3:.93};TANG_XP[XB_MAP]=.89;
var _mxT=mobXp;mobXp=function(m){var x=_mxT(m),k=TANG_XP[currentMap];return k&&!m.boss?Math.round(x*k):x};
/*TANG_HET*/
/*PB42_BAT_DAU*/
// v6.42: mọi quái trong phó bản là Tinh Anh; Tinh Anh và boss thêm 50% máu. Vật thể (cổng, tháp, lư, đèn, đàn) và trận mở màn giữ nguyên.
// nangTa: quái thường được nâng lên Tinh Anh. Thưởng, lượt ra đòn và nhịp gọi đợt vẫn tính như quái thường để đồ không rơi ồ ạt.
var PB_MAU=1.5,PB_AN_TOI={huyet_te:1,thong_linh:1,loi_phu:1,than_toc:2}; // Trại Khăn Vàng là phó bản đầu nên quái nâng cấp không gọi sét, không lướt. Số: số con còn sống được mang cùng một ấn từ
function pbAnLe(){var ds=Object.keys(AN_TU).filter(function(k){return !((k==="loi_phu"||k==="than_toc")&&pb.ma==="khan_vang")&&!(PB_AN_TOI[k]<=mobs.filter(function(m){return m.pb&&m.hp>0&&coAn(m,k)}).length)});return ds[Math.floor(Math.random()*ds.length)]}
var _psM=pbSinh;pbSinh=function(loai,x,opt){
 var d=PB_QUAI[loai],o=Object.assign({},opt);if(!pb||pb.moMan||d.vat)return _psM(loai,x,opt);
 var nang=!d.boss&&!o.anTu;if(nang)o.anTu=[pbAnLe()];
 var m=_psM(loai,x,o);m.hp=m.max=Math.round(m.max*PB_MAU);if(m.giap)m.giap=m.giapMax=Math.round(m.giap*PB_MAU);m.nangTa=nang;return m;
};
/*PB42_HET*/
/*THUONG43_BAT_DAU*/
// v6.43: tăng thưởng ở map ngoài và phó bản. Tỉ lệ rơi item giữ nguyên.
var T43={xp:1.2,vang:1.25,da:1.25,mun:1.5,manh:10,munManh:10};
function tron43(v){return Math.floor(v)+(Math.random()<v%1?1:0)} // phần lẻ trả theo xác suất nên trung bình đúng
var _efT=expFarm;expFarm=function(v){return Math.round(_efT(v)*T43.xp)};
var _vfT=vangFarm;vangFarm=function(v){return tron43(_vfT(v)*T43.vang)};
ROI_DA*=T43.da;
// Thưởng lúc rời game và việc hằng ngày tính theo tốc độ Auto, nên bảng tốc độ tăng theo
Object.keys(TOC_DO).forEach(function(m){TOC_DO[m].forEach(function(t){t.xp=Math.round(t.xp*T43.xp);t.vang=Math.round(t.vang*T43.vang);t.da*=T43.da})});
Object.keys(PB_DS).forEach(function(ma){PB_DS[ma].kho.forEach(function(K){K.exp=Math.round(K.exp*T43.xp/10)*10;K.vang=Math.round(K.vang*T43.vang/10)*10})});
// Mỗi lần thắng boss map hoặc phó bản: ngẫu nhiên 1 đến 10 mảnh, mọi độ khó như nhau
manhNhan=function(id){var n=1+Math.floor(Math.random()*T43.manh);phoBan.manhBo[id]+=n;return n};
// Mèo Mun: 100 việc mỗi ngày, đủ 100 tặng mảnh của boss hợp cấp
VT.ngay=100;VT_HANG.forEach(function(g){g.vang*=T43.mun;g.da=Math.round(g.da*T43.mun)});Object.keys(VT_MOC).forEach(function(k){VT_MOC[k]=[VT_MOC[k][0]*T43.mun,Math.round(VT_MOC[k][1]*T43.mun)]});
var MANH_CAP={haclong:20,thaibinh:20,thietve:35,tayluong:40,chutuoc:50,kylan:50,tanhoang:60}; // cấp mở boss của từng loại mảnh
function manhHopCap(){var lv=Math.max(20,character.level),c=0;Object.keys(MANH_CAP).forEach(function(k){if(MANH_CAP[k]<=lv)c=Math.max(c,MANH_CAP[k])});return Object.keys(MANH_CAP).filter(function(k){return MANH_CAP[k]===c})}
var _traT=vtTra;vtTra=function(){var k=_traT();if(k.so===VT.ngay){var id=vtBoc(manhHopCap());phoBan.manhBo[id]+=T43.munManh;k.manh=id;BMG.luu()}return k};
var _mkT=vtMocKe;vtMocKe=function(){var c=_mkT(),t=bm.vat.xong<VT.ngay?"Đủ "+VT.ngay+" việc tặng "+T43.munManh+" "+manhHopCap().map(function(k){return MANH[k].ten}).join(" hoặc ")+".":"";return c+(c&&t?" ":"")+t};
/*THUONG43_HET*/
