// ----- C4D. ĐỒNG HÀNH HOÀNG KIM (v5.89) -----
// Có HP riêng, bị quái và boss đánh trúng. Thêm đồng hành: thêm một dòng có ky vào HOANG_KIM và một nhánh trong hkKy; dòng chưa có ky chỉ hiện thẻ "Sắp mở".
// hp: phần HP tối đa của người chơi · don: hệ số đòn thường so với skillDamage() · kyHe: hệ số kỹ năng · nhip/cho: giây mỗi đòn, hồi kỹ năng · giam: aura giảm sát thương nhận
var HOANG_KIM={
 luc_si:{ten:"Hoàng Cân Lực Sĩ",hieu:"Hoàng Thiên Hộ Pháp",pb:"khan_vang",mau:"#ffd34d",vai:"Đỡ đòn",can:30,sao:[0,0,20,40,60,80],hp:1.5,don:.46,so:2,tam:86,nhip:1.6,ky:"Dậm Đất",kyHe:.92,cho:12,giam:.04,cao:112,anh:"luc",ngan:"Lực Sĩ"},
 lu_bo:{ten:"Lữ Bố",hieu:"Cưỡi Xích Thố",pb:"dong_trac",mau:"#ff7a5c",vai:"Sát thương",roi:{kho:2,ti:.1,chac:15},sao:[0,0,20,40,60,80],hp:.8,don:.62,so:2,tam:104,nhip:1.15,ky:"Xung Phong",kyHe:1.7,cho:12,boss:.05,cao:118,anh:"lu_bo",k:.6,ngan:"Lữ Bố"},
 ky_lan:{ten:"Kỳ Lân",hieu:"Thụy thú thanh tẩy",pb:"doc_ky_lan",mau:"#5fe0c0",vai:"Hỗ trợ",giot:{kho:2,ti:.25,chac:5,can:5},sao:[0,0,20,40,60,80],hp:1,don:.4,so:2,tam:96,nhip:1.4,ky:"Linh Tuyền Chúc Phúc",kyHe:.9,cho:14,cao:96,anh:"ky_lan_thanh",k:.48,ngan:"Kỳ Lân"},
 thong_soai:{ten:"Thống Soái",hieu:"Nghe lệnh Hổ Phù",pb:"tan_lang",mau:"#e8a04c",vai:"Chỉ huy",phu:1,sao:[0,0,20,40,60,80],hp:1.2,don:.5,so:2,tam:104,nhip:1.5,ky:"Vạn Quân Hiệu Lệnh",kyHe:1.9,cho:14,cong:.04,cao:108,anh:"thong_soai",ngan:"Thống Soái"}
};
// roi: không mua bằng ấn mà rơi khi thắng phó bản. kho: độ khó tối thiểu (2 = Ác Mộng) · ti: tỉ lệ mỗi lần thắng · chac: lần thắng thứ mấy chưa ra thì chắc chắn ra
// giot: mở bằng Giọt Linh Tuyền. kho, ti, chac như roi, tính cho từng giọt · can: số giọt để thanh tẩy
// phu: mở bằng hai nửa Hổ Phù · cong: phần Công người chơi được thêm khi đồng hành có mặt
// boss: phần sát thương người chơi gây thêm lên boss khi đồng hành có mặt · k: cỡ vẽ (mặc định .5)
// nghi: giây nghỉ sau khi gục · hoi, hoiCho: hồi HP mỗi giây khi đã yên hoiCho giây · tam: chỉ đánh mục tiêu cách người chơi trong khoảng này · boss: phần đòn của boss nhắm vào đồng hành
// laoBao, laoToc, laoDai: Xung Phong tụ lực (giây), tốc độ, quãng đường · laoXa: không lao quá xa người chơi khoảng này
// dam, choang, khieu: bán kính, giây choáng, giây khiêu khích của Dậm Đất · chiu: hệ số sát thương nhận
var HK_CB={sao:[0,1,1.1,1.2,1.35,1.5],nghi:60,hoi:.02,hoiCho:5,tam:260,xa:500,lac:1.2,boss:.25,dam:150,damDai:.8,damNo:.45,danh:.6,danhNo:.24,choang:1.2,tamKhieu:200,khieu:4,chiu:.5,laoBao:.35,laoToc:900,laoDai:340,laoXa:300};
var hoangKim=hkMoi(),hk=null,hkTT={},hkBia=null,hkThat=null; // chỉ hoangKim được lưu · hk: con đang đứng trên bản đồ · hkTT[mã]={hp: phần HP còn lại 0..1, nghi, cho} giữ nguyên khi đổi con, nên không né được giờ nghỉ
function hkMoi(){return {co:{},mang:null,hien:1,dem:{},giot:{}}}
function docHoangKim(d){
 var s=d&&d.hoangKim&&typeof d.hoangKim==="object"?d.hoangKim:{},c=s.co&&typeof s.co==="object"?s.co:{},m=hkMoi();
 Object.keys(HOANG_KIM).forEach(function(k){var o=c[k],v=o&&typeof o==="object"&&typeof o.sao==="number"&&Number.isFinite(o.sao)?Math.floor(o.sao):0;if(HOANG_KIM[k].ky&&v>0)m.co[k]={sao:Math.min(5,v)};
  var G=HOANG_KIM[k].giot,R=HOANG_KIM[k].roi||G,n=R&&s.dem&&typeof s.dem==="object"?Math.floor(Number(s.dem[k])):0;if(R&&n>0)m.dem[k]=Math.min(R.chac-1,n);
  n=G&&!m.co[k]&&s.giot&&typeof s.giot==="object"?Math.floor(Number(s.giot[k])):0;if(n>0)m.giot[k]=Math.min(G.can,n)});
 m.mang=typeof s.mang==="string"&&m.co.hasOwnProperty(s.mang)?s.mang:null;m.hien=s.hien===0?0:1;hoangKim=m;hk=null;hkTT={};
}
function hkTr(k){return hkTT[k]||(hkTT[k]={hp:1,nghi:0,cho:3,yen:9})}
function hkSao(k){return HK_CB.sao[hoangKim.co[k]?hoangKim.co[k].sao:1]}
function hkMaxHp(k,s){return Math.round(maxHp()*HOANG_KIM[k].hp*(s?HK_CB.sao[s]:hkSao(k)))}
function hkDon(k,s){return hkCongChieu()*HOANG_KIM[k].don*(s?HK_CB.sao[s]:hkSao(k))}
function hkCoMat(){return !!hk&&!!hoangKim.mang&&!(hkTr(hoangKim.mang).nghi>0)&&!(hkThat||player).dead}
function hkAura(loai){return hkCoMat()&&HOANG_KIM[hoangKim.mang][loai]||0}

// ----- Bị đánh: cho quái và boss thấy đồng hành thay chỗ người chơi trong đúng lượt tính của chúng, nên không phải viết lại AI nào -----
// Trong lúc hkBia khác null thì biến player là hình nhân ở chỗ đồng hành. incomingDamage, updateHpUI, hitFeedback đều biết việc này.
function hkGia(){return {x:hk.x-15,y:hk.y-48,w:30,h:48,vx:0,vy:0,hp:1e9,maxHp:1e9,mp:0,inv:Math.max(0,hk.inv),face:hk.face||1,ground:true,dead:false,blocking:false,climbing:false,curseTimer:1e9}}
function hkThay(fn){
 if(hkBia||!hkCoMat())return;
 var g=player,b=hkGia(),r;hkBia=b;hkThat=g;player=b;
 try{r=fn()}finally{player=g;hkBia=hkThat=null}
 hk.inv=Math.max(hk.inv,b.inv);if(b.hp<1e9)hkNhanDon(1e9-b.hp);return r;
}
// Đòn diện rộng: chạy thêm fn cho bên còn lại, mỗi bên tự kiểm tra tầm và nhận riêng
function hkKia(fn){
 if(!hkBia){hkThay(fn);return}
 var b=hkBia,g=hkThat;player=g;hkBia=hkThat=null;try{fn()}finally{player=b;hkBia=b;hkThat=g}
}
function hkNham(m){
 if(!hkCoMat()||m.hp<=0||m.vat||m.bmNo||m.bmCuop||map().safe)return m.hkN=false;
 if(m.laBoss){if(m.tt!==m.hkTt){if(!m.tt)m.hkN=Math.random()<HK_CB.boss;m.hkTt=m.tt}return !!m.hkN}
 if(m.attackState||m.tt||m.quet>0||m.an>0)return !!m.hkN; // đã ra đòn thì không đổi mục tiêu
 var c=m.x+m.w/2,a=Math.abs(hk.x-c),b=Math.abs(player.x+player.w/2-c),cao=Math.abs(hk.y-m.y-m.h);if(m.fly)cao=Math.max(0,cao-150);
 return m.hkN=cao<60&&(m.hkKhieu>0?a<320:a+(m.hkN?-14:14)<b);
}
function hkQuanh(fn,dt){return function(m,i){if(m.hkKhieu>0)m.hkKhieu-=dt;if(hoangKim.mang&&hkNham(m))hkThay(function(){fn(m,i)});else fn(m,i)}}
function hkQuanhBoss(dt,fn){
 if(!hoangKim.mang){fn();return}
 var ban=boss.telegraph>0||boss.xung>0;
 if(!ban&&boss.attackTimer>.3)boss.hkN=false;else if(!ban&&boss.hkLuot!==boss.attackCount){boss.hkLuot=boss.attackCount;boss.hkN=hkCoMat()&&Math.abs(hk.x-boss.x-boss.w/2)<480&&Math.random()<HK_CB.boss}
 if(boss.hkN&&hkCoMat())hkThay(fn);else fn();
}
function hkTrung(x,y,rx,ry){return hkCoMat()&&hk.inv<=0&&Math.abs(x-hk.x)<rx&&Math.abs(y-hk.y+30)<ry}
function hkNhanDon(n){
 var k=hoangKim.mang;if(!k||!hkCoMat())return;var t=hkTr(k);t.yen=0;hk.dau=.18;t.hp-=n/hkMaxHp(k);
 if(t.hp>0)return;
 t.hp=0;t.nghi=HK_CB.nghi;hk.guc=.75;hk.danh=hk.dam=0;hk.lao=null;floatDamage(hk.x,hk.y-120,"GỤC NGÃ",HOANG_KIM[k].mau);playSfx("boss");
 mobs.forEach(function(m){m.hkN=false;m.hkKhieu=0});showToast(HOANG_KIM[k].ten+" đã gục, trở lại sau "+HK_CB.nghi+" giây");
}

// ----- Đi theo và đánh -----
function hkVe(){
 var x=Math.max(30,Math.min(map().width-30,player.x+player.w/2-(player.face||1)*110)),f=player.face||1;
 hk={x:x,y:floorUnder(x,player.y+player.h),face:f,map:currentMap,cd:.5,inv:.6,danh:0,dam:0,dau:0,guc:0,lac:0,chay:0,mo:1};
}
function hkGayDon(t,dmg,choang){stNguon=HOANG_KIM[hoangKim.mang].ten;try{hkGayDonGoc(t,dmg,choang)}finally{stNguon=""}}
function hkGayDonGoc(t,dmg,choang){ // không chí mạng, không hút máu. handleMobKill và damageBoss tự chống trả thưởng hai lần
 var o=t.ref,q=HOANG_KIM[hoangKim.mang];if(!targetAlive(t))return;dmg=Math.max(1,Math.round(dmg));
 if(t.kind==="mob")dmg=anTuNhanDon(o,dmg);floatDamage(t.x,o.y-26,dmg,q.mau);spawnParticles(t.x,t.y,q.mau,5,100);
 if(t.kind==="boss"){damageBoss(dmg,true);return}
 if(t.kind==="add")ghiST(Math.min(o.hp,dmg));o.hp-=dmg;o.hitFlash=.16;if(t.kind!=="mob")return;
 if(o.hp<=0){handleMobKill(o,q.ten);return}
 if(choang&&!o.laBoss&&!o.vat)o.stunT=Math.max(o.stunT||0,tinhAnh(o)?choang*.5:choang);
}
// Ưu tiên con đang ra đòn vào người chơi, rồi con sát người chơi, rồi con gần đồng hành nhất
function hkMucTieu(){
 if(map().safe)return [];var pc=player.x+player.w/2;
 function diem(t){var o=t.ref,d=Math.abs(t.x-pc);return Math.abs(t.x-hk.x)-((o.attackState||o.tt||t.kind==="boss"&&o.telegraph>0)&&!o.hkN&&d<160?400:d<90?150:0)}
 return skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-pc)<=HK_CB.tam&&Math.abs(t.y-(hk.y-34))<=(t.kind==="boss"||t.ref.laBoss?130:80)}).sort(function(a,b){return diem(a)-diem(b)});
}
function hkTick(dt){
 var k=hoangKim.mang,i,t,C=HK_CB;
 for(i in hkTT){t=hkTT[i];if(t.cho>0)t.cho=Math.max(0,t.cho-dt);t.yen+=dt;
  if(t.nghi>0){t.nghi=Math.max(0,t.nghi-dt);if(!t.nghi){t.hp=1;if(i===k){hk=null;showToast(HOANG_KIM[i].ten+" đã trở lại")}}}
  else if(t.yen>=C.hoiCho&&t.hp<1)t.hp=Math.min(1,t.hp+C.hoi*dt)}
 hkCapNhatO();
 if(!k){hk=null;return}
 t=hkTr(k);if(hk){["inv","danh","dau","guc"].forEach(function(n){if(hk[n]>0)hk[n]=Math.max(0,hk[n]-dt)})}
 if(player.dead||t.nghi>0||dialogOpen)return;
 var q=HOANG_KIM[k],pc=player.x+player.w/2,chan=player.y+player.h;
 if(!hk||hk.map!==currentMap||hk.lai||Math.abs(hk.x-pc)>C.xa)hkVe();
 hk.lac=player.ground&&!player.climbing&&Math.abs(chan-hk.y)>20?hk.lac+dt:0;if(hk.lac>C.lac)hkVe();
 hk.cd-=dt;
 if(hk.dam>0){
  var truoc=hk.dam;hk.dam=Math.max(0,hk.dam-dt);hk.chay=0;hk.v=0;hk.px=pc;
  if(truoc>C.damDai-C.damNo&&hk.dam<=C.damDai-C.damNo)hkKyNo(k);return;
 }
 if(hk.lao){hkLaoTick(k,dt);return}
 var ds=hkMucTieu(),m=ds[0],voi=m?q.tam+m.ref.w/2-19:0,sau=phiaSau(hk,dt);
 if(hk.danh>0){hk.chay=0;hk.v=0;hk.px=pc}
 else diTheo(hk,m?m.x:pc-sau*(mnCoMat()?(tuong.mang?168:112):(tuong.mang?128:84)),dt,m?voi-6:30,m?voi-26:8);
 hk.x=Math.max(30,Math.min(map().width-30,hk.x));hk.y=Math.min(floorUnder(hk.x,hk.y),hk.y+620*dt);
 if(hk.danh>0&&!hk.trung&&hk.danh<=C.danhNo){
  hk.trung=true;playSfx("swing");var d=hkDon(k);
  ds.filter(function(u){var x=(u.x-hk.x)*hk.face;return x>-30&&x<=q.tam+u.ref.w/2}).slice(0,q.so).forEach(function(u){hkGayDon(u,d);if(k==="ky_lan"&&hk.dem%KL_CB.huc===0)hkHucLui(u)});
 }
 if(k==="ky_lan"&&!(t.cho>0)&&!(hk.danh>0)&&hkCanHoi()){hk.dam=C.damDai;t.cho=q.cho;floatDamage(hk.x,hk.y-q.cao-22,q.ky.toUpperCase()+"!",q.mau);return}
 if(!m||hk.danh>0)return;if(!hk.chay)hk.face=Math.sign(m.x-hk.x)||hk.face;
 if(!(t.cho>0)&&hkKy(k,ds)){t.cho=q.cho;hk.cd=Math.max(hk.cd,.9);floatDamage(hk.x,hk.y-q.cao-22,q.ky.toUpperCase()+"!",q.mau);return}
 if(hk.cd<=0&&Math.abs(m.x-hk.x)<=voi){hk.cd=q.nhip;hk.danh=C.danh;hk.dem=(hk.dem||0)+1;hk.trung=false;hk.face=Math.sign(m.x-hk.x)||hk.face}
}
// Trả true nếu bắt đầu kỹ năng. Sát thương ra ở hkKyNo, giữa động tác.
function hkKy(k,ds){
 if(k==="lu_bo")return hkLao(ds);
 var gan=ds.filter(function(u){return Math.abs(u.x-hk.x)<=HK_CB.dam-20});
 if(k==="thong_soai"){var hQ=hkQuanHuong(ds);if(!hQ||hkQuan)return false;hk.face=hQ;hk.dam=HK_CB.damDai;return true}
 if(k!=="luc_si"||gan.length<2&&!gan.some(function(u){return u.kind==="boss"||u.ref.laBoss||u.ref.elite||u.ref.anTu}))return false;
 hk.dam=HK_CB.damDai;return true;
}
// Xung Phong: chọn phía trúng nhiều mục tiêu hơn, lao xuyên qua, mỗi mục tiêu chỉ trúng một lần. Trả false nếu chỉ có một quái thường.
function hkLaoDich(h){var pc=player.x+player.w/2,C=HK_CB;return Math.max(30,pc-C.laoXa,Math.min(map().width-30,pc+C.laoXa,hk.x+h*C.laoDai))}
function hkLao(ds){
 function dem(h){var den=hkLaoDich(h);return ds.reduce(function(a,u){var o=u.ref;return a+((u.x-hk.x)*h>-10&&(den-u.x)*h>-o.w/2-30?(u.kind==="boss"||o.laBoss||o.elite||o.anTu?2:1):0)},0)}
 var p=dem(1),t=dem(-1),h=p===t?hk.face||1:p>t?1:-1;if(Math.max(p,t)<2)return false;
 hk.face=h;hk.lao={t:0,h:h,den:hkLaoDich(h),trung:[]};hk.chay=0;hk.v=0;return true;
}
function hkLaoTick(k,dt){
 var L=hk.lao,C=HK_CB,cu=hk.x,d;L.t+=dt;hk.px=player.x+player.w/2;hk.v=0;hk.chay=0;
 if(L.t<C.laoBao)return;if(!L.keu){L.keu=true;playSfx("skill")}
 hk.x=L.h>0?Math.min(L.den,hk.x+C.laoToc*dt):Math.max(L.den,hk.x-C.laoToc*dt);hk.y=Math.min(floorUnder(hk.x,hk.y),hk.y+620*dt);
 if(hk.x===cu&&hk.x!==L.den||(L.den-hk.x)*L.h<0)L.den=hk.x;
 d=hkDon(k)/HOANG_KIM[k].don*HOANG_KIM[k].kyHe;var a=Math.min(cu,hk.x),b=Math.max(cu,hk.x);
 skillTargets().filter(function(u){return targetAlive(u)&&L.trung.indexOf(u.ref)<0&&u.x>a-u.ref.w/2-34&&u.x<b+u.ref.w/2+34&&Math.abs(u.y-(hk.y-34))<=(u.kind==="boss"||u.ref.laBoss?130:80)}).forEach(function(u){L.trung.push(u.ref);hkGayDon(u,d);shakePower=Math.max(shakePower,3)});
 spawnParticles(hk.x-L.h*40,hk.y-4,"#d9b46a",1,60);if(hk.x===L.den)hk.lao=null;
}
function hkKyNo(k){
 var C=HK_CB,d=hkDon(k)/HOANG_KIM[k].don*HOANG_KIM[k].kyHe;
 if(k==="ky_lan"){hkChucPhuc(k,d);return}if(k==="thong_soai"){hkQuanGoi(d);return}
 vfx("ring",hk.x,hk.y-4,.45,{color:"#ffd34d"});spawnParticles(hk.x,hk.y-4,"#d9b46a",16,170);shakePower=Math.max(shakePower,5);playSfx("boss");
 skillTargets().filter(function(u){return targetAlive(u)&&Math.abs(u.x-hk.x)<=C.dam&&Math.abs(u.ref.y+u.ref.h-hk.y)<60}).forEach(function(u){hkGayDon(u,d,C.choang)});
 mobs.forEach(function(m){if(m.hp>0&&!m.elite&&!m.anTu&&!m.laBoss&&!m.vat&&Math.abs(m.x+m.w/2-hk.x)<=C.tamKhieu&&Math.abs(m.y+m.h-hk.y)<60)m.hkKhieu=C.khieu});
}

// ----- Rơi khi thắng phó bản: gọi đúng một lần từ phoBanThang. Trả mã đồng hành nếu lần này rơi. -----
function hkRoi(ma,kho){
 var k=Object.keys(HOANG_KIM).filter(function(x){var q=HOANG_KIM[x];return q.roi&&q.pb===ma&&kho>=q.roi.kho&&!hoangKim.co[x]})[0];if(!k)return "";
 var R=HOANG_KIM[k].roi,n=(hoangKim.dem[k]||0)+1;if(Math.random()>=R.ti&&n<R.chac){hoangKim.dem[k]=n;return ""}
 hkNhan(k,1);return k;
}
function hkNhan(k,sao){delete hoangKim.dem[k];hoangKim.co[k]={sao:sao};if(!hoangKim.mang){hoangKim.mang=k;hk=null}}
function hkRoiChu(k,gon){var q=HOANG_KIM[k],R=q.roi,m=PB_DS[q.pb].kho[R.kho].ten;return (gon?"chưa có · thắng "+m+" có ":"Rơi khi thắng "+PB_DS[q.pb].ten+" mức "+m+": ")+pct(R.ti)+(gon?"":" mỗi lần")+", chắc chắn ở lần "+R.chac+" (đã "+(hoangKim.dem[k]||0)+")"}

// ----- Thu phục, nâng sao: kiểm tra lại, trừ ấn và lưu trong cùng một lượt -----
function hkAn(k){return phoBan.an[HOANG_KIM[k].pb]||0}
function hkThuPhuc(k){
 var q=HOANG_KIM[k];if(!q||!q.ky||q.roi||q.giot||q.phu||hoangKim.co[k])return false;
 if(hkAn(k)<q.can)return langBao("Còn thiếu "+(q.can-hkAn(k))+" ấn "+PB_DS[q.pb].ten);
 phoBan.an[q.pb]-=q.can;hoangKim.co[k]={sao:1};if(!hoangKim.mang)hoangKim.mang=k;hk=null;langLuu();playSfx("level");
 return langBao("Đã thu phục "+q.ten+(hoangKim.mang===k?", đang theo bạn ra trận":""),true);
}
function hkNangSao(k){
 var q=HOANG_KIM[k],o=hoangKim.co[k];if(!o||o.sao>=5)return false;var c=q.sao[o.sao+1];
 if(hkAn(k)<c)return langBao("Còn thiếu "+(c-hkAn(k))+" ấn "+PB_DS[q.pb].ten);
 phoBan.an[q.pb]-=c;o.sao++;langLuu();playSfx("level");return langBao(q.ten+" lên "+o.sao+" sao · -"+c+" ấn",true);
}
function hkMang(k){
 if(k&&!hoangKim.co[k])return false;hoangKim.mang=k||null;hk=null;langLuu();
 return langBao(k?HOANG_KIM[k].ten+" sẽ theo bạn ra trận":"Đồng hành Hoàng Kim đã về nghỉ",true);
}

// ----- Giao diện -----
var hkCdAnh={};
function hkChanDung(k){ // cắt từ khung đứng đầu tiên của ảnh có sẵn
 var o=PB_ANH[HOANG_KIM[k].anh];if(hkCdAnh[k])return hkCdAnh[k];if(!o||!o.img.complete||!o.img.naturalWidth)return "";
 var f=o.m.idle[0],c=document.createElement("canvas"),s=Math.min(124/f[2],140/f[3]);c.width=Math.round(f[2]*s);c.height=Math.round(f[3]*s);
 c.getContext("2d").drawImage(o.img,f[0],f[1],f[2],f[3],0,0,c.width,c.height);
 try{hkCdAnh[k]=c.toDataURL("image/png")}catch(e){hlLog("chân dung Hoàng Kim",e);return ""}return hkCdAnh[k];
}
function hkSaoChu(n){return "★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n)}
function veHkBang(p){
 p.appendChild(langGhi("Mang theo một đồng hành Hoàng Kim, cùng lúc với danh tướng và mỹ nữ. Đồng hành này có HP riêng và bị quái đánh thay bạn; gục thì nghỉ "+HK_CB.nghi+" giây rồi tự trở lại, không tốn gì."));
 var hai=mk("div","langHai"),sap=mk("div");p.appendChild(hai);
 Object.keys(HOANG_KIM).forEach(function(k){
  var q=HOANG_KIM[k],P=PB_DS[q.pb],o=hoangKim.co[k],c=mk("div","langMoTa dhNang"+(o?"":" khoa")),n=mk("div","langNut"),mang=hoangKim.mang===k,s=o?o.sao:1;c.setAttribute("data-hk",k);(q.ky?hai:sap).appendChild(c);
  function dong(t,cls){var e=mk("div",cls||"",t);c.appendChild(e);return e}
  if(!q.ky){c.appendChild(mk("i","hkBong",P.bieu));c.appendChild(mk("b","",q.ten));dong(q.hieu,"dhHieu");dong("Sắp mở · phó bản "+P.ten+" (Lv."+P.cap+")","qDim");return}
  var img=mk("img"),src=hkChanDung(k);if(src)img.src=src;img.alt="";c.appendChild(img);
  var b=mk("b","",q.ten+" ");b.style.color=q.mau;if(o)b.appendChild(mk("span","",hkSaoChu(s)));c.appendChild(b);
  dong(q.hieu+" · "+q.vai+(mang?hkTr(k).nghi>0?" · ĐANG NGHỈ":" · ĐANG THEO":""),"dhHieu");
  function so(x){return "HP "+vn(hkMaxHp(k,x))+" · mỗi đòn "+vn(hkDon(k,x))}
  dong(so(s));
  if(k==="lu_bo"){
   dong(q.ky+": cưỡi ngựa lao tới "+HK_CB.laoDai+"px, gây "+vn(hkDon(k,s)/q.don*q.kyHe)+" lên mọi kẻ địch trên đường. Hồi "+q.cho+" giây.");
   dong("Uy Chiến Thần: bạn gây thêm "+mnPhanTram(q.boss)+" sát thương lên boss khi Lữ Bố có mặt.");
  }else if(k==="ky_lan"){
   dong(q.ky+": hồi cho bạn "+vn(player.maxHp*hkHoi(s))+" HP, giải độc, cháy, làm chậm; quái quanh Kỳ Lân nhận "+vn(hkDon(k,s)/q.don*q.kyHe)+" sát thương và bị đẩy lùi. Tự dùng khi bạn dưới "+pct(KL_CB.duoi)+" HP hoặc trúng độc. Hồi "+q.cho+" giây.");
   dong("Húc: cứ "+KL_CB.huc+" đòn thường có một đòn đẩy lùi quái (Tinh Anh một nửa, boss không).");
  }else if(k==="thong_soai"){
   dong(q.ky+": gọi "+TS_CB.so+" tượng binh xông thẳng tới, gây "+vn(hkDon(k,s)/q.don*q.kyHe)+" lên mọi kẻ địch trên đường. Hồi "+q.cho+" giây.");
   dong("Quân Uy: bạn được +"+mnPhanTram(q.cong)+" Công khi Thống Soái có mặt.");
  }else{
   dong(q.ky+": quái quanh "+HK_CB.dam+"px choáng "+pt1(HK_CB.choang)+" giây (Tinh Anh một nửa, boss không), quái thường quay sang đánh Lực Sĩ "+HK_CB.khieu+" giây. Hồi "+q.cho+" giây.");
   dong("Hào quang Hoàng Thiên: bạn giảm "+mnPhanTram(q.giam)+" sát thương nhận khi Lực Sĩ có mặt.");
  }
  if(!o&&q.roi)dong("🔒 "+hkRoiChu(k),"qNo");
  else if(!o&&q.phu){
   ["at","giap"].forEach(function(h){var e=dong(hoPhuDong(h),phoBan.hoPhu[h]?"qOk":"qNo");e.insertBefore(vdIcon("ho_phu_"+h),e.firstChild)});
   var hT=langNut("HỢP HỔ PHÙ",function(){hkHopPhu(k)},"langChinh");hT.style.opacity=hkHopDu()?1:.55;n.appendChild(hT);
  }
  else if(!o&&q.giot){
   var gD=dong(hkGiotChu(k),hkGiotCo(k)>=q.giot.can?"qOk":"qNo");gD.insertBefore(vdIcon("giot"),gD.firstChild);
   var gT=langNut("THANH TẨY · "+q.giot.can+" GIỌT",function(){hkThanhTay(k)},"langChinh");gT.style.opacity=hkGiotCo(k)>=q.giot.can?1:.55;n.appendChild(gT);
  }
  else if(!o){
   dong((hkAn(k)>=q.can?"✓ ":"🔒 ")+"Ấn "+hkAn(k)+"/"+q.can+", thắng "+P.ten+" để nhận",hkAn(k)>=q.can?"qOk":"qNo");
   var t=langNut("THU PHỤC · "+q.can+" ẤN",function(){hkThuPhuc(k)},"langChinh");t.style.opacity=hkAn(k)>=q.can?1:.55;n.appendChild(t);
  }else{
   var e=dong(hkDem(k),"qNo");e.id="hkDem";n.appendChild(langNut(mang?"CHO NGHỈ":"MANG THEO",function(){hkMang(mang?null:k)}));
   if(s<5){dong((s+1)+" sao: "+so(s+1),"qOk");dong("Ấn "+P.ten+": "+hkAn(k)+"/"+q.sao[s+1],hkAn(k)>=q.sao[s+1]?"qOk":"qNo");n.appendChild(langNut("NÂNG SAO · "+q.sao[s+1]+" ẤN",function(){hkNangSao(k)},"langChinh"))}
   else dong("Đã đạt 5 sao · còn "+hkAn(k)+" ấn","qDim");
  }
  c.appendChild(n);
 });
 if(sap.firstChild)hai.appendChild(sap);
 p.appendChild(farmRow("Hiện đồng hành Hoàng Kim","Tắt thì ẩn hình, tác dụng vẫn còn.",langNut(hoangKim.hien?"BẬT":"TẮT",function(){hoangKim.hien=hoangKim.hien?0:1;saveCharacter()},hoangKim.hien?"active":"")));
}
function pt1(v){return (+v.toFixed(1)).toLocaleString("vi-VN")}
function hkDem(k){var t=hkTr(k);return hoangKim.mang===k&&t.nghi>0?"Đã gục, trở lại sau "+Math.ceil(t.nghi)+" giây":""}
function hkCapNhatO(){
 var k=hoangKim.mang,t=k&&hkTr(k),v=t&&t.nghi>0?Math.ceil(t.nghi):0,cd=k?hkChanDung(k):"";
 uiSet("hko",(k||"")+"|"+v+"|"+(t?Math.round(t.hp*20):0)+"|"+(cd?1:0),function(){
  var o=el("hkO");o.style.display=k?"flex":"none";if(!k)return;var i=o.querySelector("img");if(cd&&i.src!==cd)i.src=cd;
  o.classList.toggle("vang",v>0);o.querySelector("em").textContent=v||"";o.querySelector("u").style.width=Math.round(t.hp*100)+"%";
  o.setAttribute("aria-label",HOANG_KIM[k].ten+(v?", đang nghỉ, còn "+v+" giây":", còn "+Math.round(t.hp*100)+"% HP"));
 });
 if(dhMo()&&myNu.tab==="hoangkim"&&k){var d=el("hkDem");if(d&&d.textContent!==hkDem(k)&&hoangKim.co[k])d.textContent=hkDem(k)}
}
(function(){
 var o=mk("button"),kh=mk("span","kh"),b=mk("s");o.id="hkO";o.type="button";kh.appendChild(mk("img")).alt="";kh.appendChild(mk("em"));b.appendChild(mk("u"));kh.appendChild(b);
 o.appendChild(kh);o.style.display="none";o.onclick=function(){moDongHanh("hoangkim")};el("binhBar").appendChild(o);
})();

// ----- Vẽ: thân đứng sau quái, boss và mọi vệt báo đòn; tên và thanh HP vẽ sau -----
function hkHienHinh(){return !!hk&&!!hoangKim.mang&&hoangKim.hien&&hk.map===currentMap&&!hk.lai&&!player.dead&&(!(hkTr(hoangKim.mang).nghi>0)||hk.guc>0)}
function hkKhungLb(now){ // khung của Lữ Bố; ảnh không có động tác ngã nên gục thì ngựa chồm lên rồi quay đầu chạy
 var C=HK_CB,p;
 if(hkTr("lu_bo").nghi>0)return ["chay",hk.guc>.6?0:hk.guc>.45?1:2+Math.floor(now/90)%2];
 if(hk.lao)return ["lao",hk.lao.t<C.laoBao?0:1+Math.floor(now/80)%2];
 if(hk.danh>0){p=C.danh-hk.danh;return [hk.dem%2?"attack":"attack2",p<C.danh-C.danhNo?Math.min(2,Math.floor(p/(C.danh-C.danhNo)*3)):3+Math.min(2,Math.floor((p-C.danh+C.danhNo)/C.danhNo*3))]}
 if(hk.chay)return ["run",Math.floor((hk.buoc||0)/34)%4];
 if(hk.dau>.02)return ["hit",0];
 return ["idle",Math.floor(now/230)%4];
}
function veHk(base){
 if(!hkHienHinh())return;
 var k=hoangKim.mang,q=HOANG_KIM[k],o=PB_ANH[q.anh],y=base+hk.y-420+1,now=performance.now(),a="idle",i=Math.floor(now/230)%4,C=HK_CB,p;
 if(!o||!o.img.complete||!o.img.naturalWidth)return;
 if(k==="lu_bo"){a=hkKhungLb(now);i=a[1];a=a[0]}
 else if(hkTr(k).nghi>0){a="death";i=Math.min(4,Math.floor((.75-hk.guc)/.13))}
 else if(hk.dam>0){p=C.damDai-hk.dam;a="dam";i=p<C.damNo?Math.min(2,Math.floor(p/C.damNo*3)):3+Math.min(2,Math.floor((p-C.damNo)/(C.damDai-C.damNo)*3))}
 else if(hk.danh>0){p=C.danh-hk.danh;a="attack";i=p<C.danh-C.danhNo?Math.min(2,Math.floor(p/(C.danh-C.danhNo)*3)):3+Math.min(2,Math.floor((p-C.danh+C.danhNo)/C.danhNo*3))}
 else if(hk.chay){a="run";i=Math.floor((hk.buoc||0)/26)%6}
 else if(hk.dau>.02){a="hit";i=hk.dau>.09?1:0}
 var che=Math.abs(hk.x-player.x-player.w/2)<44||!!boss&&!boss.dead&&Math.abs(hk.x-boss.x-boss.w/2)<80;hk.mo+=((che?.55:1)-hk.mo)*.15;
 var f=o.m[a][i],sao=hoangKim.co[k].sao,z=q.k||.5,bk=k==="lu_bo"||k==="ky_lan"?1.35:1,dx=hkTr(k).nghi>0&&k==="lu_bo"?-hk.face*Math.max(0,.45-hk.guc)*520:0;
 ctx.save();ctx.globalAlpha=.3*hk.mo;ctx.fillStyle="#05070c";ctx.beginPath();ctx.ellipse(hk.x+dx,y-1,34*bk,6,0,0,6.284);ctx.fill();
 ctx.globalAlpha=(.55+.15*Math.sin(now/300))*hk.mo;ctx.strokeStyle=q.mau;ctx.lineWidth=sao>=5?3:1.6;ctx.beginPath();ctx.ellipse(hk.x+dx,y-1,40*bk,8,0,0,6.284);ctx.stroke();
 ctx.globalAlpha=hk.mo*(hkTr(k).nghi>0?Math.min(1,hk.guc*3):1);ctx.translate(hk.x+dx,y);if(dx?hk.face>0:hk.face<0)ctx.scale(-1,1);ctx.shadowColor=hk.dau>0?"#ff8a6a":q.mau;ctx.shadowBlur=sao>=5?18:10;
 ctx.drawImage(o.img,f[0],f[1],f[2],f[3],-f[4]*z,-f[5]*z,f[2]*z,f[3]*z);ctx.restore();
}
function veHkTren(base){ // hào quang dưới chân người chơi, tên và thanh HP
 if(!hoangKim.mang||!hoangKim.hien||!hkCoMat())return;
 var k=hoangKim.mang,q=HOANG_KIM[k],t=hkTr(k),now=performance.now(),py=base+player.y+player.h-420;
 ctx.save();if((q.giam||q.cong)&&player.ground){ctx.globalAlpha=.4+.12*Math.sin(now/420);ctx.strokeStyle=q.mau;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(player.x+player.w/2,py,27,6,0,0,6.284);ctx.stroke()}
 if(hkHienHinh()){
  var top=base+hk.y-420-q.cao-12,bw=54;ctx.globalAlpha=Math.max(.7,hk.mo);ctx.fillStyle="#170e0f";khungVe(hk.x-bw/2-1,top-1,bw+2,6);ctx.fillStyle=t.hp<.3?"#ff8a4a":q.mau;ctx.fillRect(hk.x-bw/2,top,bw*Math.max(0,t.hp),4);
  ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#14101a";ctx.fillStyle=q.mau;var ten=(q.ngan||q.ten)+" "+"★".repeat(hoangKim.co[k].sao);ctx.strokeText(ten,hk.x,top-4);ctx.fillText(ten,hk.x,top-4);
 }
 ctx.restore();
}

