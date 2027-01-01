// ----- C4B. DANH TƯỚNG ĐỒNG HÀNH (v5.75) -----
// Quái không nhắm vào tướng và tướng không chết, nên không phải sửa AI quái. dam: hệ số đòn thường · so: số mục tiêu mỗi đòn · boss: [map, số lần hạ boss, tên]
var TUONG={
 trieu_van:{ten:"Triệu Vân",hinh:"officer",w:54,h:84,mau:"#7dffb0",vai:"Sát thương đơn",cap:20,vang:30000,cd:12,dam:1,so:1,ky:"Thương Xuất Như Long",mo:"phóng thương xuyên thẳng 220px"},
 truong_phi:{ten:"Trương Phi",hinh:"brigand",w:78,h:84,mau:"#ffb45d",vai:"Đánh nhiều quái",cap:30,vang:80000,boss:[2,10,"Hắc Giáp Tướng Quân"],cd:16,dam:.9,so:2,ky:"Tiếng Thét Trường Bản",mo:"làm quái quanh 150px choáng 1 giây, boss không choáng"},
 tao_nhan:{ten:"Tào Nhân",hinh:"guard",w:80,h:80,mau:"#8db8ff",vai:"Phòng thủ",cap:40,vang:150000,boss:[3,5,"Nộ Diệm Chiến Tướng"],cd:20,dam:.6,so:1,ky:"Kiên Thủ",mo:"tạo khiên cho bạn bằng 10% HP tối đa"}
};
// don: phần physicalDamage() mỗi đòn ở cấp 1, them: cộng mỗi cấp · tam: chỉ đánh mục tiêu cách người chơi trong khoảng này · ky: hệ số tuyệt kỹ so với một đòn
var TUONG_CB={don:.25,them:.045,max:10,tam:260,voi:72,nhip:1,xa:500,lac:1.2,da:40,vang:5000,ky:{trieu_van:2.5,truong_phi:1.5},khien:.1};
var tuong={mang:"",cap:{trieu_van:0,truong_phi:0,tao_nhan:0}},tg=null,tuongCd={}; // cap 0 = chưa mở · tg: tướng đang đứng trên bản đồ, không lưu
function docTuong(d){
 var t=d&&d.tuong&&typeof d.tuong==="object"?d.tuong:{},c=t.cap&&typeof t.cap==="object"?t.cap:{};
 Object.keys(TUONG).forEach(function(k){var v=Math.floor(Number(c[k]));tuong.cap[k]=v>0?Math.min(TUONG_CB.max,v):0});
 tuong.mang=typeof t.mang==="string"&&TUONG.hasOwnProperty(t.mang)&&tuong.cap[t.mang]?t.mang:"";
}
function tuongDon(k,lv){return physicalDamage()*(TUONG_CB.don+TUONG_CB.them*(lv-1))*TUONG[k].dam}
function tuongHoi(k,lv){return TUONG[k].cd*(lv>=5?.85:1)}
function tuongManh(lv){return lv>=10?1.3:1}
function tuongThieu(k){
 var q=TUONG[k],t=[];if(character.level<q.cap)t.push("Lv."+q.cap);
 if(q.boss){var h=khoHa(q.boss[0]),n=(h[0]||0)+(h[1]||0)+(h[2]||0);if(n<q.boss[1])t.push("hạ "+q.boss[2]+" "+n+"/"+q.boss[1])}
 return t.join(" · ");
}
function tuongPhi(lv){return {da:TUONG_CB.da*lv,vang:TUONG_CB.vang*lv}} // phí để lên cấp lv
function moTuong(k){
 var q=TUONG[k];if(tuong.cap[k])return false;var th=tuongThieu(k);if(th)return langBao("Còn cần "+th);if(!langDu(q.vang))return false;
 character.gold-=q.vang;tuong.cap[k]=1;if(!tuong.mang)mangTuong(k);langLuu();playSfx("level");return langBao(q.ten+" đã nhận lời kết giao · -"+vn(q.vang)+" vàng",true);
}
function mangTuong(k){
 if(k&&!tuong.cap[k])return false;tuong.mang=k;tg=null;player.tuongHp=0;langLuu();
 return langBao(k?TUONG[k].ten+" sẽ theo bạn ra trận":"Danh tướng đã về nghỉ",true);
}
function nangTuong(k){
 var lv=tuong.cap[k]+1,p=tuongPhi(lv);if(lv<2||lv>TUONG_CB.max)return false;
 if(character.level<lv*5)return langBao("Cần nhân vật đạt Lv."+lv*5);if(!langDu(p.vang,p.da))return false;
 character.gold-=p.vang;enhancementStones-=p.da;tuong.cap[k]=lv;langLuu();playSfx("level");
 return langBao(TUONG[k].ten+" lên cấp "+lv+" · -"+vn(p.vang)+" vàng · -"+p.da+" đá",true);
}
function veTuongBang(p){
 p.appendChild(langGhi("Mang theo một danh tướng mỗi lúc. Tướng tự đánh kẻ địch gần bạn, không bị thương, và mọi quái họ hạ đều tính cho bạn."));
 Object.keys(TUONG).forEach(function(k){
  var q=TUONG[k],lv=tuong.cap[k],c=mk("div","langMoTa"),x=lv||1,img=mk("img"),n=mk("div","langNut");c.setAttribute("data-tuong",k);
  img.src=TUONG_SPR[k]?TUONG_SPR[k].cd:castSprites[q.hinh].src;img.alt="";img.style.cssText="float:left;width:62px;height:70px;object-fit:contain;margin-right:10px";c.appendChild(img);
  var b=mk("b","",q.ten+(lv?" · cấp "+lv+"/"+TUONG_CB.max:"")+" · "+q.vai+(tuong.mang===k?" · ĐANG THEO":""));b.style.color=q.mau;c.appendChild(b);
  function dong(t,cls){c.appendChild(mk("div",cls||"",t))}
  function so(l){return "Mỗi đòn "+vn(tuongDon(k,l))+(q.so>1?" lên "+q.so+" mục tiêu":"")+" · hồi tuyệt kỹ "+(+tuongHoi(k,l).toFixed(1)).toLocaleString("vi-VN")+" giây"}
  dong(so(x));dong(q.ky+": "+q.mo+(lv>=10?", mạnh thêm 30%":"")+".");
  if(!lv){var th=tuongThieu(k);if(th)dong("🔒 Cần "+th,"qNo");n.appendChild(langNut("KẾT GIAO · "+vn(q.vang)+" VÀNG",function(){moTuong(k)},"langChinh"))}
  else{
   n.appendChild(langNut(tuong.mang===k?"CHO NGHỈ":"MANG THEO",function(){mangTuong(tuong.mang===k?"":k)}));
   if(lv<TUONG_CB.max){var f=tuongPhi(lv+1);dong("Cấp "+(lv+1)+": "+so(lv+1)+(lv+1===5?" (giảm 15%)":lv+1===10?" · tuyệt kỹ mạnh thêm 30%":""),"qOk");if(character.level<(lv+1)*5)dong("Cần nhân vật đạt Lv."+(lv+1)*5,"qNo");
    n.appendChild(langNut("NÂNG CẤP · "+vn(f.vang)+" VÀNG · "+f.da+" ĐÁ",function(){nangTuong(k)},"langChinh"))}
   else dong("Đã đạt cấp tối đa","qDim");
  }
  n.style.clear="both";c.appendChild(n);p.appendChild(c);
 });
}
function tuongChu(){
 var k=tuong.mang;if(!k)return "";var cd=tuongCd[k]||0;
 return "🎖 "+TUONG[k].ten+(player.tuongHp>0?" · khiên "+Math.ceil(player.tuongHp):"")+(cd>0?" · "+Math.ceil(cd)+"s":"");
}
// Gây sát thương thay người chơi: không chí mạng, không hút máu, không gọi Long Ảnh. handleMobKill và damageBoss tự chống trả thưởng hai lần.
function tuongTrung(t,dmg,choang){stNguon=TUONG[tuong.mang].ten;try{tuongTrungGoc(t,dmg,choang)}finally{stNguon=""}}
function tuongTrungGoc(t,dmg,choang){
 var o=t.ref,q=TUONG[tuong.mang];if(!targetAlive(t))return;dmg=Math.max(1,Math.round(dmg));
 if(t.kind==="mob")dmg=anTuNhanDon(o,dmg);floatDamage(t.x,o.y-26,dmg,q.mau);spawnParticles(t.x,t.y,q.mau,6,100);
 if(t.kind==="boss"){damageBoss(dmg,true);return}
 if(t.kind==="add")ghiST(Math.min(o.hp,dmg));o.hp-=dmg;o.hitFlash=.16;
 if(t.kind==="mob"){if(o.hp<=0)handleMobKill(o,q.ten);else if(choang)o.stunT=Math.max(o.stunT||0,tinhAnh(o)?choang*.5:choang)}
}
function tuongVe(){ // đứng cạnh người chơi, dùng khi mới ra trận, bị bỏ xa hoặc khác tầng quá lâu
 var x=Math.max(20,Math.min(map().width-20,player.x+player.w/2-(player.face||1)*(mnCoMat()?112:64)));
 tg={x:x,y:floorUnder(x,player.y+player.h),face:player.face||1,cd:.5,danh:0,ky:0,lac:0,chay:0};
}
function tuongTick(dt){
 for(var i in tuongCd)if(tuongCd[i]>0)tuongCd[i]=Math.max(0,tuongCd[i]-dt);
 var k=tuong.mang;if(!k){tg=null;return}
 if(player.dead){player.tuongHp=0;return}
 if(dialogOpen)return;
 var B=TUONG_CB,q=TUONG[k],lv=tuong.cap[k],pc=player.x+player.w/2,chan=player.y+player.h;
 if(!tg||Math.abs(tg.x-pc)>B.xa)tuongVe();
 tg.cd-=dt;tg.danh=Math.max(0,tg.danh-dt);tg.ky=Math.max(0,tg.ky-dt);
 tg.lac=player.ground&&!player.climbing&&Math.abs(chan-tg.y)>20?tg.lac+dt:0;if(tg.lac>B.lac)tuongVe();
 var ds=map().safe?[]:skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-pc)<=B.tam&&Math.abs(t.y-(tg.y-34))<=(t.kind==="boss"?130:72)}).sort(function(a,b){return Math.abs(a.x-tg.x)-Math.abs(b.x-tg.x)});
 var t=ds[0],voi=t?B.voi+t.ref.w/2-19:0,dich=t?t.x:pc-phiaSau(tg,dt)*(mnCoMat()?116:74);
 diTheo(tg,dich,dt,t?voi-4:26,t?voi-22:6);
 tg.x=Math.max(20,Math.min(map().width-20,tg.x));tg.y=Math.min(floorUnder(tg.x,tg.y),tg.y+620*dt);
 if(!t)return;
 if(!tg.chay)tg.face=Math.sign(t.x-tg.x)||tg.face;
 if(!(tuongCd[k]>0)&&tuongKy(k,lv,ds,voi)){tuongCd[k]=tuongHoi(k,lv);tg.ky=.45;tg.cd=Math.max(tg.cd,.5);showToastTuong(q);return}
 if(tg.cd<=0&&Math.abs(t.x-tg.x)<=voi){
  tg.cd=B.nhip;tg.danh=.28;var dmg=tuongDon(k,lv);
  ds.filter(function(u){return Math.abs(u.x-tg.x)<=B.voi+u.ref.w/2}).slice(0,q.so).forEach(function(u){tuongTrung(u,dmg)});
 }
}
function showToastTuong(q){floatDamage(tg.x,tg.y-q.h-16,q.ky.toUpperCase()+"!",q.mau)}
// Trả true nếu đã tung tuyệt kỹ.
function tuongKy(k,lv,ds,voi){
 var manh=tuongManh(lv),dmg=tuongDon(k,lv)*(TUONG_CB.ky[k]||0)*manh;
 if(k==="chu_du")return xbChuDu(dmg,ds);
 if(k==="tao_nhan"){if(player.tuongHp>0)return false;player.tuongMax=player.tuongHp=Math.round(player.maxHp*TUONG_CB.khien*manh);playSfx("level");return true}
 if(k==="truong_phi"){
  var gan=ds.filter(function(u){return Math.abs(u.x-tg.x)<=150});if(!gan.length)return false;
  gan.forEach(function(u){tuongTrung(u,dmg,manh)});shakePower=Math.max(shakePower,6);playSfx("skill");return true;
 }
 var f=Math.sign(ds[0].x-tg.x)||1;tg.face=f;var tr=ds.filter(function(u){var dx=(u.x-tg.x)*f;return dx>=-20&&dx<=220});
 if(Math.abs(ds[0].x-tg.x)>220)return false;tr.forEach(function(u){tuongTrung(u,dmg)});playSfx("skill");return true;
}
// ----- ẢNH DANH TƯỚNG (v5.77) -----
var TUONG_SPR={"trieu_van":{"m":{"idle":[[0,0,119,168,74],[121,0,125,168,81],[248,0,127,168,83],[377,0,120,168,76]],"run":[[499,0,198,115,75],[699,0,209,116,80],[910,0,210,115,81],[1122,0,206,104,78],[1330,0,202,120,72],[1534,0,195,118,72]],"attack":[[1731,0,181,133,46],[0,170,188,130,88],[190,170,194,130,98],[386,170,230,120,38],[618,170,235,117,41],[855,170,198,130,50]],"skill":[[1055,170,152,130,50],[1209,170,173,125,20],[1384,170,195,125,13],[1581,170,235,109,8],[0,302,252,109,8],[254,302,176,121,25]]},"src":"@@anh/TUONG_SPR/trieu_van_src.webp@@","cd":"@@anh/TUONG_SPR/trieu_van_cd.webp@@"},"truong_phi":{"m":{"idle":[[0,0,102,168,53],[104,0,102,167,54],[208,0,102,168,53],[312,0,102,168,54]],"run":[[416,0,201,125,76],[619,0,201,123,77],[822,0,196,125,71],[1020,0,202,124,80],[1224,0,198,123,70],[1424,0,196,125,73]],"attack":[[1622,0,179,145,30],[1803,0,180,144,30],[0,170,188,148,94],[190,170,245,137,32],[437,170,250,132,36],[689,170,193,140,50]],"skill":[[884,170,101,152,61],[987,170,112,152,65],[1101,170,128,152,76],[1231,170,140,153,83],[1373,170,145,151,83],[1520,170,130,152,74]]},"src":"@@anh/TUONG_SPR/truong_phi_src.webp@@","cd":"@@anh/TUONG_SPR/truong_phi_cd.webp@@"},"tao_nhan":{"m":{"idle":[[0,0,148,160,75],[150,0,145,160,75],[297,0,148,160,56],[447,0,144,160,58]],"run":[[593,0,172,121,74],[767,0,168,119,68],[937,0,171,120,73],[1110,0,178,120,75],[1290,0,178,119,79],[1470,0,180,118,76]],"attack":[[1652,0,168,141,48],[1822,0,183,140,58],[0,162,156,141,34],[158,162,222,140,47],[382,162,218,140,45],[602,162,170,140,47]],"skill":[[774,162,155,140,72],[931,162,130,141,66],[1063,162,127,127,71],[1192,162,134,105,77],[1328,162,126,99,67],[1456,162,132,105,71]]},"src":"@@anh/TUONG_SPR/tao_nhan_src.webp@@","cd":"@@anh/TUONG_SPR/tao_nhan_cd.webp@@"}};
Object.keys(TUONG_SPR).forEach(function(k){var o=TUONG_SPR[k];o.img=new Image();o.img.src=o.src});
function tuongSpr(k){var o=TUONG_SPR[k];return o&&o.img.complete&&o.img.naturalWidth?o:null}
function veTuongAnh(o){ // gốc tọa độ ở chân tướng
 var now=performance.now(),a="idle",i;
 if(tg.ky>0){a="skill";i=Math.min(5,Math.floor((1-tg.ky/.45)*6))}
 else if(tg.danh>0){a="attack";i=Math.min(5,Math.floor((1-tg.danh/.28)*6))}
 else if(tg.chay){a="run";i=Math.floor((tg.buoc||0)/20)%6}
 else i=Math.floor(now/220)%4;
 var f=o.m[a][i],k=o.k||1/2;
 ctx.save();if((tg.face||1)<0)ctx.scale(-1,1);ctx.drawImage(o.img,f[0],f[1],f[2],f[3],-f[4]*k,-f[3]*k,f[2]*k,f[3]*k);ctx.restore();
}
function veTuong(base){
 if(!tg||!uiPrefs.tuong||player.dead)return;
 var q=TUONG[tuong.mang];if(!q)return;var y=base+tg.y-420,now=performance.now()/1000,f=tg.face||1,nhun=tg.chay?Math.abs(Math.sin(now*11))*5:Math.sin(now*2.6)*1;
 ctx.save();ctx.globalAlpha=.3;ctx.fillStyle="#05070c";ctx.beginPath();ctx.ellipse(tg.x,y-1,q.w*.36,5,0,0,6.284);ctx.fill();
 if(tg.ky>0&&tuong.mang==="trieu_van"){
  var p=1-tg.ky/.45;ctx.globalAlpha=1-p;ctx.lineCap="round";ctx.shadowColor="#5dffa0";ctx.shadowBlur=14;[["#5dffa0",9],["#f2fff6",3]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1];ctx.beginPath();ctx.moveTo(tg.x+f*(20+p*60),y-29);ctx.lineTo(tg.x+f*(20+Math.min(1,p*2)*200),y-29);ctx.stroke()});ctx.shadowBlur=0}
 if(tg.ky>0&&tuong.mang==="truong_phi"){var h=1-tg.ky/.45;ctx.globalAlpha=1-h;ctx.strokeStyle="#ffb45d";ctx.lineWidth=5;[1,.7].forEach(function(z){ctx.beginPath();ctx.ellipse(tg.x,y-34,150*h*z,70*h*z,0,0,6.284);ctx.stroke()})}
 var spr=tuongSpr(tuong.mang);if(spr)nhun=0;
 ctx.globalAlpha=1;ctx.translate(tg.x,y-nhun);ctx.save();
 if(spr){}else if(tg.danh>0){var a=Math.sin((1-tg.danh/.28)*Math.PI);ctx.translate(f*12*a,0);ctx.rotate(f*.2*a)}else if(tg.chay)ctx.rotate(f*.05);
 if(spr)veTuongAnh(spr);else drawCastSprite(q.hinh,-q.w/2,-q.h,q.w,q.h,f<0,1,ctx);ctx.restore();
 ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#14101a";ctx.fillStyle=q.mau;var ten=q.ten+" · "+tuong.cap[tuong.mang];ctx.strokeText(ten,0,-q.h-5);ctx.fillText(ten,0,-q.h-5);ctx.restore();
}
