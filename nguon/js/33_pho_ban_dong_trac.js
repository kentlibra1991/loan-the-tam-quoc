// ----- C4E. PHÓ BẢN DIỆT ĐỔNG TRÁC (v5.90) -----
// Bốn chặng: phá cổng, đường phố, Lữ Bố, Đổng Trác. Dùng chung khung phó bản v5.83; phần riêng nằm hết ở đây.
// DT_LUA: sàn cháy. o: số ô sàn · bao: giây báo trước · chay: giây cháy · mat: phần HP tối đa mất mỗi giây · cho: giây chờ theo độ khó
// DT_AN: Bạo Thực. lau: giây ăn · hoi: phần HP hồi · ngat: phần HP tối đa cần đánh để ngắt · cho: giây chờ · DT_THAP: nhip giây mỗi phát, ngam giây ngắm, khoa giây khóa hướng trước khi bắn
var DT_LON=2.2; // hệ số đòn lớn có báo trước
var DT_LUA={o:6,bao:1.2,chay:4,mat:.05,cho:[10,7,6.5]},DT_AN={lau:4,hoi:.1,ngat:.03,cho:25},DT_THAP={nhip:5,ngam:1.1,khoa:.3,v:430,he:2.1};
// Mọi cách đốt hợp lệ: đốt 3–4 trong 6 ô nên luôn còn ít nhất một phần ba sàn; ô sát tường không cháy cùng ô bên cạnh, ở giữa không quá 2 ô liền, nên chỗ an toàn luôn cách không quá một ô.
var DT_MAU=(function(){
 var n=DT_LUA.o,r=[],i,j;for(i=1;i<1<<n;i++){
  var b=[],dem=0,ok=true;for(j=0;j<n;j++){b.push(i>>j&1);dem+=b[j]}
  if(dem<n/2||dem>n*2/3||b[0]&&b[1]||b[n-1]&&b[n-2])continue;
  for(j=0;j+2<n;j++)if(b[j]&&b[j+1]&&b[j+2])ok=false;if(ok)r.push(b)}
 return r;
})();
function dtDot(){ // đợt quái từng chặng, trả false khi hết
 var n=pb.tang,i=pb.dot,S=pbSinh;
 if(n===1&&i===0){S("cong",890);S("thap",330).banT=2.2;S("thap",640).banT=4.7;return true}
 if(n===2){
  if(i===0){[420,500,600,690,780,860].forEach(function(x){S("tay_luong",x)});S("thiet_ky",560);S("thiet_ky",830);return true}
  if(i===1){[500,590,770,850,900].forEach(function(x){S("tay_luong",x)});S("hoa_hung",690,{anTu:pb.an[0]});return true}
 }
 if(n===3&&i===0){S("lu_bo",690);return true}
 if(n===4&&i===0){S("dong_trac",660);return true}
 return false;
}
function dtThapTick(m,dt){
 if(m.loai!=="thap"||player.dead||dialogOpen||pb.xong||pb.mo)return;
 m.banT-=dt;if(m.banT>DT_THAP.khoa)m.dich={x:player.x+player.w/2,y:player.y+player.h/2};
 if(m.banT>0||!m.dich)return;m.banT=DT_THAP.nhip;
 var c=m.x+m.w/2,y=DT_NO,dx=m.dich.x-c,dy=m.dich.y-y,l=Math.hypot(dx,dy)||1;m.face=dx<0?-1:1;playSfx("swing");
 pb.dan.push({x:c,y:y,vx:dx/l*DT_THAP.v,vy:dy/l*DT_THAP.v,he:DT_THAP.he,src:m,life:3,age:0,no:true});
}
var DT_NO=302; // độ cao nỏ trên tháp
function dtDotSan(m){
 var K=DT_LUA,b=DT_MAU[Math.floor(Math.random()*DT_MAU.length)],w=map().width/K.o;
 pb.lua={t:0,o:[],src:m,dau:0};b.forEach(function(v,i){if(v)pb.lua.o.push([i*w,(i+1)*w])});
 combatMessage("THIÊU LẠC DƯƠNG!");playSfx("boss");
}
function dtTrongLua(x,them){return !!pb.lua&&pb.lua.o.some(function(o){return x>o[0]-them&&x<o[1]+them})}
function dtLuaTick(dt){ // mất HP theo phần trăm nên đồ phòng thủ không giảm được; trừ mỗi nửa giây đứng trong lửa
 var L=pb.lua;if(!L)return;var K=DT_LUA,truoc=L.t;L.t+=dt;
 if(truoc<K.bao&&L.t>=K.bao){shakePower=Math.max(shakePower,7);playSfx("skill")}
 if(L.t>=K.bao+K.chay||L.src&&L.src.hp<=0){pb.lua=null;return}
 if(L.t<K.bao||player.dead||gmImmortal||player.y+player.h<412||!dtTrongLua(player.x+player.w/2,0))return;
 L.dau+=dt;if(L.dau<.5)return;L.dau-=.5;
 var n=Math.max(1,Math.round(player.maxHp*K.mat*.5));player.hp=Math.max(0,player.hp-absorbDamage(n));
 floatDamage(player.x+player.w/2,player.y-8,"🔥 "+n,"#ff9a4a");playSfx("hurt");pbGuc();updateHpUI();
}
// Bạo Thực: đếm sát thương thật nhận trong lúc ăn, gọi từ anTuNhanDon
function dtAnDon(m,n){
 if(m.tt!=="an")return;m.anDon+=n;if(m.anDon<m.max*DT_AN.ngat)return;
 pbChoang(m,2);m.chieu="";m.nghenT=performance.now();floatDamage(m.x+m.w/2,m.y-46,"NGẮT BẠO THỰC!","#9de8ff");showBossNotice("ĐÃ NGẮT BẠO THỰC · ĐỔNG TRÁC CHOÁNG 2 GIÂY");playSfx("level");
}
function dtAnXong(m){
 var h=Math.min(m.max-m.hp,Math.round(m.max*DT_AN.hoi));m.hp+=h;m.tt="nghi";m.tg=0;floatDamage(m.x+m.w/2,m.y-46,"+"+vn(h),"#7df09a");spawnParticles(m.x+m.w/2,m.y+30,"#5fdc7c",18,110);
}
// Chiêu riêng của Lữ Bố và Đổng Trác, gọi từ pbBossNghi
function dtBoss(m,dt,dir,xa){
 var c=m.x+m.w/2,k=pb.kho;
 if(m.loai==="lu_bo"){
  m.laoCd-=dt;if(m.laoCd>0)return false;m.laoCd=8;
  pbLao(m,.9,dir>0?PB_CUA-22-m.w-m.x:m.x-20,DT_LON,m.hp<m.max*.4?2:1);m.lao.toc=1150;return true;
 }
 var q=m.hp/m.max,g=Math.max(m.gd,q<.3?3:q<.6?2:1);
 if(g>m.gd){m.gd=g;showBossNotice(g===2?"SÀN SẮP CHÁY · BƯỚC KHỎI Ô SÁNG":"BẠO THỰC · ĐÁNH ĐỂ NGẮT HỒI MÁU");playSfx("boss")}
 if(g>2&&m.anCd<=0&&!pb.lua){
  m.anCd=DT_AN.cho+DT_AN.lau;m.anDon=0;m.tt="an";m.tg=0;combatMessage("BẠO THỰC!");playSfx("boss");
  if(k===2&&pbQuaiSong().length<4){pbSinh("tay_luong",Math.max(60,c-190));pbSinh("tay_luong",Math.min(PB_CUA-90,c+190))}return true;
 }
 if(g>1&&m.luaCd<=0&&!pb.lua&&!(g>2&&m.anCd<3)){m.luaCd=DT_LUA.cho[k]+DT_LUA.bao+DT_LUA.chay;dtDotSan(m);m.tt="nghi";m.tg=m.chieuTu=0;m.chieu="lenh";return true}
 if(m.damCd<=0&&xa<165&&!(pb.lua&&pb.lua.t<DT_LUA.bao)){m.damCd=7;m.tt="dam";m.tg=0;pbVung(c,140,.9,DT_LON,"dam",m);return true}
 return false;
}
// Hai nửa Hổ Phù. kho: độ khó tối thiểu (1 = Khó, 2 = Ác Mộng) · ti: tỉ lệ mỗi lần thắng · chac: lần thứ mấy chưa ra thì chắc chắn ra. Có rồi thì thôi
var HO_PHU={at:{kho:1,ti:.25,chac:10},giap:{kho:2,ti:.1,chac:15}};
function hoPhuQuay(m,k){
 if(!m||k<HO_PHU[m].kho||phoBan.hoPhu[m]>0)return false;
 phoBan.hoPhuDem[m]++;if(Math.random()>=HO_PHU[m].ti&&phoBan.hoPhuDem[m]<HO_PHU[m].chac)return false;
 phoBan.hoPhu[m]=1;return true;
}

// ----- Kim Thân: đủ 6 món cùng một bộ, tất cả phẩm Hoàng Kim và +12 thì giảm một nửa sát thương nhận. Bộ Truyền Thuyết không bao giờ có. -----
var KIM_THAN={giam:.5,cap:12};
function kimThan(){
 var id=null;return Object.keys(equipment).every(function(s){var it=equipment[s];if(!boCua(it)||(Number(it.rarity)||0)<HL_RARITY||enhancementLevel(it)<KIM_THAN.cap||id&&it.setId!==id)return false;id=it.setId;return true})&&boCount(id)>=6;
}
// ----- Bạo Nộ (6 món Tây Lương bậc 3): chỉ lưu giờ còn lại, Công luôn tính lại nên không thể cộng dồn -----
var BAO_NO={duoi:.5,dich:.3,cong:.2,lau:8,cho:25};
function baoNoTick(dt){
 if(player.bnCho>0)player.bnCho=Math.max(0,player.bnCho-dt);if(player.bnCon>0)player.bnCon=Math.max(0,player.bnCon-dt);
 if(player.dead||!tlDu()){player.bnCon=0;return}
 if(player.hp<player.maxHp*BAO_NO.duoi)baoNoBat();
}
function baoNoBat(){ // hai cách bật dùng chung giờ chờ
 if(player.bnCho>0||player.dead||player.hp<=0||!tlDu())return;
 player.bnCho=BAO_NO.cho;player.bnCon=BAO_NO.lau;combatMessage("BẠO NỘ!");playSfx("boss");spawnParticles(player.x+player.w/2,player.y+24,"#ff8a3c",26,170);
}
// ----- Ảnh hiệu ứng bộ Tây Lương (v5.94) -----
var TL_ANH={"dau":{"w":260,"h":231,"src":"@@anh/TL_ANH/dau_src.webp@@"},"chem":{"w":340,"h":170,"src":"@@anh/TL_ANH/chem_src.webp@@"},"vong":{"w":260,"h":252,"src":"@@anh/TL_ANH/vong_src.webp@@"}};
Object.keys(TL_ANH).forEach(function(k){TL_ANH[k].img=newImg(TL_ANH[k].src)});
function tlDu(){return boCount("tayluong",3)>=6}
// ----- AURA "TÀN LỬA BẠO CHÚA" (v5.96): đủ 6 món Tây Lương bậc 3. Chỉ là hình, không gọi Math.random -----
var TL_CB={thuong:6,no:12,dau:66,gam:.4,vong:.5,loe:4},tlHat=null,tlLech=0;
function tlHatAnh(){ // một tàn: lõi kem 2 đơn vị, quầng đồng mềm; vẽ một lần rồi dùng lại
 if(tlHat)return tlHat;
 var c=document.createElement("canvas");c.width=c.height=32;var g=c.getContext("2d"),m=g.createRadialGradient(16,16,0,16,16,16);
 m.addColorStop(0,"#ffe0b0");m.addColorStop(.24,"#ffe0b0");m.addColorStop(.36,"rgba(200,112,46,.8)");m.addColorStop(.62,"rgba(200,112,46,.3)");m.addColorStop(1,"rgba(200,112,46,0)");
 g.fillStyle=m;g.fillRect(0,0,32,32);return tlHat=c;
}
function tlTan(cx,fy,t,front,dam,them){ // them: độ hiện của nửa số tàn chỉ có khi Bạo Nộ
 var im=tlHatAnh();
 for(var i=0;i<TL_CB.no;i++){
  var a=dam*(i<TL_CB.thuong?1:them);if(a<=0||(i%2===0)!==front)continue;
  var q=t/(.7+.4*tbNgau(i+1))+tbNgau(i+31),n=Math.floor(q),p=q-n,r=n*3.7+i*17,k=8*(.75+.5*tbNgau(r+4));
  var x=cx+(tbNgau(r+1)-.5)*42+3*Math.sin(p*6+tbNgau(r+2)*6.28)-tlLech*p,y=fy-2-p*(26+14*tbNgau(r+3));
  ctx.globalAlpha=a*Math.min(1,p/.12)*Math.pow(1-p,.55);ctx.drawImage(im,x-k/2,y-k/2,k,k);
 }
}
function tlDauThu(cx,fy,co,a){var o=TL_ANH.dau,w=TL_CB.dau*co;if(!qdCo(o.img)||a<=0)return;ctx.globalAlpha=a;ctx.drawImage(o.img,cx-w/2,fy-70-w*.5,w,w*o.h/o.w)}
function tlVeQuan(x,y,front){
 if(player.dead||!tlDu())return;
 var con=player.bnCon||0,no=con>0?BAO_NO.lau-con:-1,cap=pheCapThap(),dam=pheDam(cap)*(player.bnCho>0&&no<0?.3:1),cx=x+player.w/2,fy=y+player.h,t=performance.now()/1000,p,w,o,f;
 ctx.save();ctx.globalCompositeOperation="lighter";
 if(!front){
  tlLech+=(player.vx*.07-tlLech)*.12;
  if(no>=0&&no<TL_CB.gam){p=no/TL_CB.gam;tlDauThu(cx,fy,.8+.3*Math.min(1,p/.6),Math.min(1,p*6)*(p<.6?1:(1-p)/.4)*Math.max(.6,dam))} // gầm một nhịp
  else if(no<0&&cap>=12&&t%TL_CB.loe<.2)tlDauThu(cx,fy,.95,.35*Math.sin(t%TL_CB.loe/.2*Math.PI)*dam); // đủ +12: lóe mờ
  if(no>=0&&no<TL_CB.vong&&qdCo(TL_ANH.vong.img)){p=no/TL_CB.vong;w=14+24*p;ctx.globalAlpha=(1-p)*.9*Math.max(.6,dam);ctx.drawImage(TL_ANH.vong.img,cx-w,fy-w*.26,w*2,w*.52)}
 }
 tlTan(cx,fy,t,front,dam,no>=0?Math.min(1,no/.25,con/.3):0);
 if(front&&no>=0&&player.atk>0&&qdCo(TL_ANH.chem.img)){
  p=1-player.atk/.34;o=TL_ANH.chem;w=104;f=player.attackFacing||player.face||1;ctx.translate(cx+f*30,fy-30);ctx.scale(f,1);ctx.rotate(-.35+.5*p);
  ctx.globalAlpha=Math.sin(Math.PI*Math.min(1,Math.max(0,p)))*.9*Math.max(.6,dam);ctx.drawImage(o.img,-w*.45,-w*o.h/o.w/2,w,w*o.h/o.w);
 }
 ctx.restore();
}
// Người chơi đánh trúng o bằng đòn thường hoặc kỹ năng, gọi trước khi trừ HP. Tính theo cờ thật của quái, không theo tinhAnh() vì hàm đó gồm cả quái thường ở Hắc Phong Động.
function baoNoTrung(o){if((o===boss||o.laBoss||o.elite||o.anTu)&&!o.vat&&o.hp>0&&o.hp<o.max*BAO_NO.dich)baoNoBat()}
function baoNoCong(){return player&&player.bnCon>0?BAO_NO.cong:0}

// ----- Hình (v5.94): ảnh thật. Nhân vật nằm trong DT_NV; ở đây là nền, cổng, tháp và hiệu ứng bộ Tây Lương. -----
var DT_NEN_ANH={"cong":{"w":1560,"h":876,"dung":731,"src":"@@anh/DT_NEN_ANH/cong_src.webp@@"},"pho":{"w":1560,"h":876,"dung":727,"src":"@@anh/DT_NEN_ANH/pho_src.webp@@"},"dien":{"w":1560,"h":876,"dung":703,"src":"@@anh/DT_NEN_ANH/dien_src.webp@@"}},DT_VAT={"cong":{"w":217.5,"h":229.5,"src":"@@anh/DT_VAT/cong_src.webp@@"},"cong_vo":{"w":217.5,"h":231.5,"src":"@@anh/DT_VAT/cong_vo_src.webp@@"},"thap":{"w":102.0,"h":161.0,"src":"@@anh/DT_VAT/thap_src.webp@@"},"thap_vo":{"w":104.0,"h":87.5,"src":"@@anh/DT_VAT/thap_vo_src.webp@@"}};
[DT_NEN_ANH,DT_VAT].forEach(function(o){Object.keys(o).forEach(function(k){o[k].img=newImg(o[k].src)})});
// Nền phủ cả phòng và trôi cùng sàn, mặt đường nằm sẵn trong ảnh nên không vẽ thêm mặt đất. dung: dòng ảnh ứng với mặt đất.
function dtNen(base){
 var o=DT_NEN_ANH[pb.tang===1?"cong":pb.tang===2?"pho":"dien"],R=map().width,now=performance.now(),i,x,y;ctx.fillStyle="#201e27";ctx.fillRect(0,0,W,H);
 if(qdCo(o.img)){
  var s=Math.max(R/o.w,W/o.w,base/o.dung),w=o.w*s,h=o.h*s,y0=base-o.dung*s,x0=R>W?-camera*(w-W)/(R-W):(W-w)/2;
  ctx.drawImage(o.img,x0,y0,w,h);if(y0+h<H)ctx.drawImage(o.img,0,o.h-3,o.w,2,x0,y0+h-1,w,H-y0-h+1);
 }
 if(pb.tang===4){ctx.fillStyle="rgba(150,50,10,.16)";ctx.fillRect(0,0,W,H)}
 if(pb.tang===3)return;ctx.save(); // tàn lửa bay, chỉ để trang trí
 for(i=0;i<14;i++){x=((i*167+now*.03*(1+i%3))%(W+40))-20;y=base-((i*83+now*.045)%(base*.95));ctx.globalAlpha=.45*(y/base);ctx.fillStyle=i%3?"#ff9a3a":"#ffd37a";ctx.fillRect(x,y,2,2)}ctx.restore();
}
function dtVatVe(k,x,y,co,f){var o=DT_VAT[k];if(!qdCo(o.img))return;co=co||1;ctx.save();ctx.translate(x,y);if(f<0)ctx.scale(-1,1);ctx.drawImage(o.img,-o.w*co/2,-o.h*co,o.w*co,o.h*co);ctx.restore()}
function dtO(){return !!pb&&pb.ma!=="khan_vang"} // đang ở Lạc Dương hoặc Vạn Độc Cốc: không vẽ cỏ, đom đóm của map ngoài trời
var DT_THAP_CO=.935; // cỡ tháp: đầu mũi tên trên nỏ ngang đúng DT_NO
function dtMuiTen(m){var f=m.dich&&m.dich.x>m.x+m.w/2?-1:1;return m.x+m.w/2-f*DT_VAT.thap.w*DT_THAP_CO/2}
function dtVat(m){ // gốc tọa độ ở chân vật thể
 var x=m.hitFlash>0?Math.sin(performance.now()/16)*1.6:0;if(m.hitFlash>0&&!ddMucCua(m)){ctx.shadowColor="#fff3c0";ctx.shadowBlur=18}
 if(m.loai==="cong")dtVatVe("cong",x,3);else dtVatVe("thap",x,2,DT_THAP_CO,m.dich&&m.dich.x>m.x+m.w/2?-1:1);
}
function dtLoi(x,base,cao){ // lối đã mở: quầng sáng và mũi tên
 var g=ctx.createLinearGradient(0,base-cao,0,base);g.addColorStop(0,"#ffb04a00");g.addColorStop(1,"#ffb04a99");ctx.fillStyle=g;ctx.fillRect(x-34,base-cao,68,cao);
 ctx.font="bold 26px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe45a";ctx.textAlign="center";ctx.fillText("▶",x+Math.sin(performance.now()/200)*5,base-cao*.45);
}
function dtCanh(base){ // tọa độ thế giới, trước quái
 var t=pb.tang,n=PB_DS[pb.ma].tang.length;ctx.save();
 pb.vo.forEach(function(v){if(v[0]==="thap")dtVatVe("thap_vo",v[1],base+3,DT_THAP_CO);else if(v[0]==="cong")dtVatVe("cong_vo",v[1],base+3)});
 if(t===2&&!pb.mo)dtRao(PB_CUA+8,base);
 if(pb.mo&&t<n)dtLoi(t===1?926:PB_CUA+4,base,120);
 ctx.restore();
}
function dtRao(x,base){for(var i=0;i<4;i++){ctx.save();ctx.translate(x-30+i*20,base+3);ctx.rotate(i%2?.32:-.32);rect(-4,-74,8,74,"#1a1216");rect(-2.5,-72,5,72,"#4b3527");ctx.restore()}rect(x-42,base-42,86,8,"#1a1216");rect(x-41,base-40.5,84,5,"#5e4431")} // hàng rào chặn cuối phố
function dtTruoc(base){ // sàn cháy, vệt ngắm của tháp, thanh Bạo Thực. Lửa gây sát thương luôn có viền sáng.
 var L=pb.lua,now=performance.now(),i,x;
 if(L)L.o.forEach(function(o,k){
  var a=o[0]+3,b=o[1]-3,bao=L.t<DT_LUA.bao,p=Math.min(1,L.t/DT_LUA.bao);ctx.save();
  ctx.globalAlpha=bao?.2+.25*p:.42;ctx.fillStyle="#ff5a1c";ctx.fillRect(a,base-(bao?10:16),b-a,bao?22:28);
  if(!bao)for(x=a+12,i=0;x<b-6;x+=20,i++)pbLua(x,base+6,34+(i%3)*8,i+k*3);
  ctx.globalAlpha=bao?.6+.4*Math.abs(Math.sin(now/90)):1;ctx.strokeStyle=bao?"#ffe45a":"#fff6c8";ctx.lineWidth=3;ctx.shadowColor="#ffd23a";ctx.shadowBlur=10;ctx.strokeRect(a,base-(bao?10:16),b-a,bao?22:28);
  if(bao){ctx.shadowBlur=0;ctx.globalAlpha=1;ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffe3a1";ctx.strokeText("SẮP CHÁY",(a+b)/2,base-18);ctx.fillText("SẮP CHÁY",(a+b)/2,base-18)}
  ctx.restore();
 });
 mobs.forEach(function(m){
  if(!m.pb||m.hp<=0)return;var c=m.x+m.w/2;
  if(m.loai==="thap"&&m.dich&&m.banT<DT_THAP.ngam){var kh=m.banT<DT_THAP.khoa,p=1-m.banT/DT_THAP.ngam;ctx.save();ctx.globalAlpha=.4+.5*p;ctx.strokeStyle=kh?"#ff5a3c":"#ffd36b";ctx.lineWidth=kh?3:1.6;if(!kh)ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(dtMuiTen(m),base+DT_NO-420);ctx.lineTo(m.dich.x,base+m.dich.y-420);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(m.dich.x,base+m.dich.y-420,13-5*p,0,6.284);ctx.stroke();ctx.restore()}
  if(m.tt==="an"){var y=base-PB_QUAI[m.loai].cao-30,q=Math.min(1,m.tg/DT_AN.lau),d=Math.min(1,m.anDon/(m.max*DT_AN.ngat));ctx.save();ctx.textAlign="center";
   rect(c-61,y-1,122,8,"#1b1216");rect(c-60,y,120*q,6,"#5fdc7c");rect(c-61,y+9,122,8,"#1b1216");rect(c-60,y+10,120*d,6,"#9de8ff");ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#1b1216";ctx.fillStyle="#ffe3a1";var s="BẠO THỰC · ĐÁNH ĐỂ NGẮT";ctx.strokeText(s,c,y-7);ctx.fillText(s,c,y-7);ctx.restore()}
 });
}

var VD_ANH={"nv":{"ky_lan_doc":{"m":{"idle":[[0,0,235,206,145,207],[237,0,232,206,144,207],[471,0,226,211,142,212],[699,0,228,209,143,209]],"hit":[[929,0,230,200,134,201],[1161,0,240,205,129,206]],"run":[[1403,0,240,185,152.5,185],[1645,0,237,182,148.5,188],[0,213,231,166,140.5,195],[233,213,236,178,144.5,190],[471,213,236,183,144.5,184],[709,213,239,181,148.5,181]],"attack":[[950,213,230,189,138,191],[1182,213,238,177,141,179],[1422,213,246,187,133,188],[1670,213,266,164,150,169],[0,404,238,187,143,189],[240,404,231,197,142,197]],"dam":[[473,404,249,171,143,172],[724,404,207,213,116,215],[933,404,210,247,102,247],[1145,404,238,186,137,186],[1385,404,242,181,139,181],[1629,404,240,208,147,208]],"lao":[[0,653,274,164,160,165],[276,653,288,168,164,177],[566,653,322,146,182,164],[890,653,294,154,164,154]],"death":[[1186,653,241,210,145,212],[1429,653,256,194,149,196],[1687,653,267,186,155,186],[0,865,271,160,161,160],[273,865,298,122,163,122]]},"k":0.7229,"src":"@@anh/VD_ANH/nv_ky_lan_doc_src.webp@@"},"ky_lan_thanh":{"m":{"idle":[[0,0,243,212,149,212],[245,0,241,212,148,212],[488,0,229,215,142,215],[719,0,236,212,145,212]],"hit":[[957,0,232,209,133,210],[1191,0,246,206,128,207]],"run":[[1439,0,241,190,148.5,190],[1682,0,236,180,141.5,188],[0,217,237,165,134.5,198],[239,217,244,181,146.5,196],[485,217,243,190,149.5,190],[730,217,242,187,148.5,188]],"attack":[[974,217,237,193,144,194],[1213,217,239,178,141,179],[1454,217,249,186,134,187],[1705,217,269,164,148,168],[0,412,240,187,140,188],[242,412,234,199,142,199]],"dam":[[478,412,259,180,151,181],[739,412,212,228,118,229],[953,412,222,260,106,261],[1177,412,251,192,148,192],[1430,412,248,187,144,188],[1680,412,249,212,150,212]],"lao":[[0,674,281,167,159,168],[283,674,302,173,170,181],[587,674,341,150,193,170],[930,674,309,158,174,158]],"death":[[1241,674,250,220,149,220],[1493,674,262,205,154,205],[1757,674,277,184,163,185],[0,896,281,165,166,165],[283,896,303,120,165,120]]},"k":0.7075,"src":"@@anh/VD_ANH/nv_ky_lan_thanh_src.webp@@"},"doc_su":{"m":{"idle":[[0,0,147,192,60,192],[149,0,146,192,61,192],[297,0,147,192,62,192],[446,0,147,192,62,192]],"hit":[[595,0,147,186,82,186],[744,0,169,190,107,191]],"run":[[915,0,152,192,77.5,192],[1069,0,157,192,81.5,192],[1228,0,158,192,82.5,192],[1388,0,157,192,82.5,192],[1547,0,147,192,72.5,192],[1696,0,147,191,72.5,191]],"attack":[[1845,0,150,193,65,193],[0,195,166,182,64,183],[168,195,173,221,73,222],[343,195,249,170,78,171],[594,195,220,173,76,174],[816,195,147,194,62,194]],"bua":[[965,195,152,192,67,194],[1119,195,152,192,67,193],[1273,195,165,190,74,190],[1440,195,214,187,66,188],[1656,195,191,187,68,187],[1849,195,152,192,64,192]],"choang":[[0,418,170,189,61,191],[172,418,163,190,62,191],[337,418,156,186,60,187],[495,418,155,185,61,185]],"death":[[652,418,159,182,95,184],[813,418,181,167,67,169],[996,418,198,157,70,159],[1196,418,220,129,102,131],[1418,418,315,77,139,77]]},"k":0.625,"src":"@@anh/VD_ANH/nv_doc_su_src.webp@@"},"doc_nhan":{"m":{"idle":[[0,0,106,128,54,129],[108,0,100,128,48,129],[210,0,99,128,47,129],[311,0,100,127,48,128]],"hit":[[413,0,120,132,92,133],[535,0,138,126,111,126]],"run":[[675,0,121,111,36.5,111],[798,0,106,110,33.5,111],[906,0,117,109,40.5,111],[1025,0,138,106,54.5,111],[1165,0,129,108,45.5,109],[1296,0,126,110,44.5,111]],"attack":[[1424,0,114,123,65,123],[1540,0,110,121,56,121],[1652,0,105,144,31,144],[1759,0,191,112,83,112],[0,146,171,110,86,110],[173,146,105,117,55,117]],"death":[[280,146,105,121,52,122],[387,146,113,98,42,101],[502,146,136,83,63,84],[640,146,165,64,79,65],[807,146,180,51,102,51]]},"k":0.625,"src":"@@anh/VD_ANH/nv_doc_nhan_src.webp@@"},"nam_yeu":{"m":{"idle":[[0,0,123,119,63,119],[125,0,121,123,60,123],[248,0,122,128,61,128],[372,0,123,121,62,121]],"hit":[[497,0,137,110,66,110],[636,0,130,117,64,117]],"run":[[768,0,119,111,58.5,111],[889,0,114,116,53.5,117],[1005,0,114,116,53.5,117],[1121,0,115,114,53.5,114],[1238,0,117,114,55.5,114],[1357,0,117,114,55.5,114]],"attack":[[1476,0,123,115,62,115],[1601,0,126,116,62,116],[1729,0,126,117,64,117],[1857,0,128,115,65,115],[0,130,130,112,64,112],[132,130,124,112,62,112]],"death":[[258,130,130,125,62,128],[390,130,124,121,56,124],[516,130,145,99,80,100],[663,130,155,76,83,76],[820,130,173,63,84,63]]},"k":0.625,"src":"@@anh/VD_ANH/nv_nam_yeu_src.webp@@"}},"nen":["@@anh/VD_ANH/nen_0.webp@@","@@anh/VD_ANH/nen_1.webp@@","@@anh/VD_ANH/nen_2.webp@@","@@anh/VD_ANH/nen_3.webp@@"],"vat":{"lu":"@@anh/VD_ANH/vat_lu.webp@@","lu_vo":"@@anh/VD_ANH/vat_lu_vo.webp@@","tuyen":"@@anh/VD_ANH/vat_tuyen.webp@@","tuyen_can":"@@anh/VD_ANH/vat_tuyen_can.webp@@"},"bo":{"kl_giac_kiem":"@@anh/BO_ANH/kl_giac_kiem.webp@@","kl_ngoc_giac":"@@anh/BO_ANH/kl_ngoc_giac.webp@@","kl_thanh_giap":"@@anh/BO_ANH/kl_thanh_giap.webp@@","kl_ngoc_gioi":"@@anh/BO_ANH/kl_ngoc_gioi.webp@@","kl_dap_van":"@@anh/BO_ANH/kl_dap_van.webp@@","kl_linh_tuyen":"@@anh/BO_ANH/kl_linh_tuyen.webp@@"},"icon":{"giot":"@@anh/VD_ANH/icon_giot.webp@@","manh":"@@anh/VD_ANH/icon_manh.webp@@"}};
// ----- C4F. PHÓ BẢN VẠN ĐỘC CỐC (v6.06) -----
// Bốn chặng: phá ba lư độc, đầm lầy, Độc Sư, Độc Kỳ Lân. Dùng chung khung phó bản v5.83; phần riêng, bộ Kỳ Lân Thánh Giáp và Tinh Anh Kỳ Lân nằm hết ở đây.
// Nhiễm Độc (pb.doc, 0..100): đứng trong sương thì đầy, đầy rồi thì mất HP tới khi xuống dưới 50. Đứng cạnh Linh Tuyền còn nước thì sạch; suối cạn thì suối kia sáng.
// day: giây đầy thanh trong sương · dayTran: trong Vạn Độc Trận · giam: tự giảm mỗi giây ngoài sương · mat: phần HP tối đa mất mỗi giây khi phát độc
// rua: độ sạch mỗi giây cạnh suối · tam: tầm suối · nuoc: giây nước của một suối · can: giây chờ suối kia sáng
// tran: Vạn Độc Trận của Độc Sư, bao giây báo trước, lau giây sương phủ, cho giây chờ theo độ khó
var VD={day:9,dayTran:3.6,giam:5,mat:.03,rua:75,tam:62,nuoc:2.6,can:3,bao:1.8,lau:5.5,cho:[20,17,15]};
var VD_LON=2.2,VD_TUYEN=[[205,480],[240,760],[190,790],[190,790]];
function vdO(){return !!pb&&pb.ma==="doc_ky_lan"}
function vdTang(){ // gọi ở đầu mỗi chặng
 if(!vdO())return;pb.mu=[];pb.doc=0;pb.phat=false;pb.docT=0;pb.tran=null;pb.tuyen={o:VD_TUYEN[pb.tang-1],i:0,nuoc:VD.nuoc,cho:0};
 if(pb.tang===2)[300,700].forEach(function(x,i){pb.mu.push({x:x,r:125,vx:i?-34:34})});
}
function vdDon(){if(vdO()){pb.mu=[];pb.tran=null;pb.doc=0;pb.phat=false}}
function vdDot(){
 var n=pb.tang,i=pb.dot,S=pbSinh;
 if(n===1&&i===0){[340,590,850].forEach(function(x){var m=S("lu_doc",x-30);pb.mu.push({x:x,r:105,src:m})});[430,520,690,780].forEach(function(x){S("doc_nhan",x)});S("nam_yeu",640);S("nam_yeu",900);return true}
 if(n===2){
  if(i===0){[430,530,640,760,860].forEach(function(x){S("doc_nhan",x)});S("nam_yeu",700);S("nam_yeu",900);return true}
  if(i===1){[520,640,850].forEach(function(x){S("doc_nhan",x)});S("nam_yeu",900);S(pb.loaiE[0]==="giao"?"doc_nhan":"nam_yeu",720,{anTu:pb.an[0]});return true}
 }
 if(n===3&&i===0){S("doc_su",660);return true}
 if(n===4&&i===0){S("ky_lan",660);return true}
 return false;
}
function vdTrongMu(x){return !!pb.mu&&pb.mu.some(function(u){return Math.abs(u.x-x)<u.r})}
function vdSuoi(){var t=pb.tuyen;return t&&!(t.cho>0)?t.o[t.i]:null} // x của suối đang có nước
function vdSachDoc(){player.poisonTimer=player.burnTimer=player.slowTimer=0;if(vdO()){pb.doc=0;pb.phat=false}}
function vdTick(dt){
 if(!vdO())return;var pc=player.x+player.w/2,t=pb.tuyen,T=pb.tran,s;
 pb.mu=pb.mu.filter(function(u){
  if(u.src)return u.src.hp>0;if(u.vx){u.x+=u.vx*dt;if(u.x<150&&u.vx<0||u.x>PB_CUA-120&&u.vx>0)u.vx=-u.vx;return true}return (u.t-=dt)>0});
 if(T){T.t+=dt;if(!T.no&&T.t>=VD.bao){T.no=true;playSfx("boss");shakePower=Math.max(shakePower,7)}if(T.t>=VD.bao+VD.lau)pb.tran=T=null}
 if(t.cho>0){t.cho-=dt;if(t.cho<=0){t.i=1-t.i;t.nuoc=VD.nuoc}}
 s=vdSuoi();var gan=s!==null&&Math.abs(pc-s)<VD.tam,phu=!!T&&T.no;
 if(gan){
  if(pb.doc>0&&!phu&&!T){t.nuoc-=dt;if(t.nuoc<=0){t.cho=VD.can;showToast("Linh Tuyền đã cạn, suối kia sắp có nước")}} // trong Vạn Độc Trận suối không cạn
  pb.doc=Math.max(0,pb.doc-VD.rua*dt);
 }else if(phu)pb.doc+=100/VD.dayTran*dt;else if(vdTrongMu(pc))pb.doc+=100/VD.day*dt;else pb.doc=Math.max(0,pb.doc-VD.giam*dt);
 if(pb.doc>=100){pb.doc=100;if(!pb.phat){pb.phat=true;combatMessage("PHÁT ĐỘC!");showToast("Trúng độc: tới cạnh Linh Tuyền để giải");playSfx("hurt")}}
 if(pb.phat&&pb.doc<50)pb.phat=false;
 pb.docT+=dt;if(pb.docT<.5)return;pb.docT-=.5;
 if(!pb.phat||gmImmortal||player.dead)return;
 var n=Math.max(1,Math.round(player.maxHp*VD.mat*.5));player.hp=Math.max(0,player.hp-absorbDamage(n));floatDamage(pc,player.y-8,"☠ "+n,"#c58aff");pbGuc();updateHpUI();
}
function vdVung(x,m,he){pbVung(x,58,1.1,he,"doc",m)}
// Chiêu riêng của Độc Sư và Kỳ Lân, gọi từ pbBossNghi. Trả true nếu lượt này đã ra chiêu.
function vdBoss(m,dt,dir,xa){
 var pc=player.x+player.w/2,c=m.x+m.w/2,k=pb.kho;
 function tung(){m.tt="nghi";m.tg=m.chieuTu=-.3;m.chieu="bua"}
 if(m.loai==="doc_su"){
  m.binhCd-=dt;m.tranCd-=dt;
  if(!m.goi&&m.hp<m.max*.5){m.goi=true;pbSinh("doc_nhan",Math.max(40,c-170));pbSinh("doc_nhan",Math.min(PB_CUA-90,c+170));if(k===2)pbSinh("nam_yeu",Math.min(PB_CUA-90,c+230));combatMessage("ĐỘC NHÂN, LÊN!");playSfx("boss");tung();return true}
  if(m.hp<m.max*.7&&m.tranCd<=0){m.tranCd=VD.cho[k]+VD.bao+VD.lau;pb.tran={t:0};if(pb.tuyen.cho>0)pb.tuyen.cho=.01;else pb.tuyen.nuoc=VD.nuoc;showBossNotice("VẠN ĐỘC TRẬN · CHẠY VỀ LINH TUYỀN");playSfx("boss");tung();return true}
  if(m.binhCd<=0){m.binhCd=6;[0,k?-150:150,k?150:0].slice(0,k?3:2).forEach(function(g){vdVung(pc+g,m,VD_LON*.75)});tung();playSfx("skill");return true}
  return false;
 }
 if(m.gd<2&&m.hp<m.max*.4){
  m.gd=2;m.nhanh=1.25;pb.vung=[];vdDon();pbChoang(m,1.6);m.damCd=2;m.laoCd=4;m.binhCd=5;
  vfx("blast",c,380,.6);spawnParticles(c,350,"#b45cff",34,210);spawnParticles(c,340,"#ffe07a",26,170);shakePower=Math.max(shakePower,12);playSfx("boss");
  showBossNotice("LỚP ĐỘC ĐÃ VỠ · KỲ LÂN VẪN CÒN HOẢNG LOẠN");return true;
 }
 m.damCd-=dt;m.laoCd-=dt;m.binhCd-=dt;
 if(m.laoCd<=0&&xa>110){m.laoCd=m.gd>1?9:11;pbLao(m,.85,dir>0?PB_CUA-22-m.w-m.x:m.x-20,VD_LON,m.gd>1?2:1);m.lao.toc=1050;return true}
 if(m.damCd<=0&&xa<165){m.damCd=m.gd>1?6.5:8;m.tt="dam";m.tg=0;pbVung(c,135,.9,VD_LON,"dam",m);return true}
 if(m.binhCd<=0){
  m.binhCd=m.gd>1?7:8;m.tt="nghi";m.tg=0;combatMessage(m.gd>1?"THỤY QUANG!":"PHUN ĐỘC!");playSfx("skill");
  if(m.gd>1)[0,.45,.9].forEach(function(s){later(s,function(){if(vdO()&&!pb.xong&&pb.tang===4&&m.hp>0&&!player.dead)pbVung(player.x+player.w/2,56,1,VD_LON*.8,"set",m)})});
  else [0,-155,155].forEach(function(g){vdVung(pc+g,m,VD_LON*.8)});
  return true;
 }
 return false;
}
// Auto: thanh độc cao hoặc sắp có Vạn Độc Trận thì về suối đang có nước, sạch rồi mới đánh tiếp. Trả hướng đi, null nếu không cần.
function vdAuto(){
 if(!vdO()||pb.mo||pb.xong)return null;var pc=player.x+player.w/2,s=vdSuoi();if(s===null)return null;
 if(pb.doc>68||pb.tran)pb.veSuoi=true;else if(pb.doc<8)pb.veSuoi=false;if(!pb.veSuoi)return null;
 return Math.abs(pc-s)<VD.tam-24?0:Math.sign(s-pc);
}

// ----- Bộ Kỳ Lân Thánh Giáp: Thụy Hỏa. Mỗi đòn trúng để lại một ấn, đủ so ấn thì nổ. he: hệ số Công · r: tầm nổ · hoi: phần HP hồi · cho: giây chờ -----
var THUY_HOA={so:5,he:1.5,r:130,hoi:.015,cho:2.5,giu:5};
var klCho=0,klNo=null,klDs=[];
function klDu(){return boCount("kylan",3)>=6}
// ----- HÌNH BỘ KỲ LÂN: mặc đủ 6 món, aura Thụy Quang, Thụy Hỏa. Thay klTrung, klTick, klVeNo, klVeAn, klVeQuan của v6.09. Chỉ là hình, sát thương giữ nguyên. -----
// KL_HINH: mac giây mặc đủ bộ · khep giây sen khép trước khi nổ · no giây vụ nổ · chay cứ bao giây có bóng Kỳ Lân chạy quanh, vong giây một vòng (chỉ ở +12)
var KL_HINH={mac:1.7,khep:.2,no:.8,chay:7,vong:1.5};
var klDem={},klMac=null,klDuCu=null,klBuoc=[],klBuocX=null,klDom=[]; // klBuoc: dấu móng · klDom: đốm lửa hồi máu bay về người
function klT(){return performance.now()/1000}
function klMem(p){p=Math.max(0,Math.min(1,p));return p*p*(3-2*p)}
function klGiu(k,w,h,ve){if(!klDem[k]){var c=document.createElement("canvas");c.width=w;c.height=h;ve(c.getContext("2d"),w,h);klDem[k]=c}return klDem[k]} // hình tĩnh vẽ một lần rồi dùng lại
function klQuang(x,y,rx,ry,mau,a){ // quầng sáng. mau: "r,g,b"
 if(a<=0)return;var im=klGiu("q"+mau,64,64,function(g){var r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba("+mau+",1)");r.addColorStop(.35,"rgba("+mau+",.45)");r.addColorStop(1,"rgba("+mau+",0)");g.fillStyle=r;g.fillRect(0,0,64,64)});
 ctx.save();ctx.globalCompositeOperation="lighter";ctx.globalAlpha=Math.min(1,a);ctx.drawImage(im,x-rx,y-ry,rx*2,ry*2);ctx.restore();
}
function klLua(g,h,w,lac){ // một lưỡi lửa vẽ sẵn, gốc ở chân, vươn lên. lac: độ nghiêng của ngọn
 var im=klGiu("lua",56,92,function(g){g.translate(28,86);
  [["#0b4f4a",1.12,1.05],["#1fae95",1,1],["#5cf0cd",.74,.8],["#c9ffe9",.48,.58],["#fffbe2",.26,.36]].forEach(function(c){
  var W=30*c[1],H=76*c[2],d=0;g.fillStyle=c[0];g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-W*.75,-H*.05,-W*.62,-H*.42,-W*.12+d*.3,-H*.62);g.quadraticCurveTo(d*.5-W*.04,-H*.82,d,-H);g.quadraticCurveTo(d*.6+W*.3,-H*.72,W*.36+d*.2,-H*.46);g.bezierCurveTo(W*.72,-H*.26,W*.62,-H*.02,0,0);g.fill()});});
 g.save();g.transform(w/30,0,-lac/76,h/76,0,0);g.drawImage(im,-28,-86);g.restore();
}
function klVay(x,y,s,q,a){ // vảy rồng vàng. q: góc lật
 var im=klGiu("vay",40,48,function(g){g.translate(20,4);function o(k){g.beginPath();g.moveTo(-15*k,2);g.quadraticCurveTo(0,-5*k,15*k,2);g.bezierCurveTo(17*k,22*k,8*k,34*k,0,40*k);g.bezierCurveTo(-8*k,34*k,-17*k,22*k,-15*k,2)}
  o(1);g.fillStyle="#5a3608";g.fill();o(.84);var r=g.createLinearGradient(-10,0,10,36);r.addColorStop(0,"#fff3b0");r.addColorStop(.45,"#f5bd3c");r.addColorStop(1,"#b9731a");g.fillStyle=r;g.fill();g.strokeStyle="#fff8d6";g.lineWidth=1.6;g.beginPath();g.moveTo(-9,6);g.quadraticCurveTo(-9,20,-3,28);g.stroke()});
 ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.rotate(Math.sin(q*.7)*.7);ctx.scale(Math.cos(q)*.85+(Math.cos(q)<0?-.15:.15),1);ctx.drawImage(im,-s*.42,-s*.5,s*.84,s);ctx.restore();
}
function klMay(x,y,s,a,lat){ // cụm mây lành, hai vòng cuộn
 var im=klGiu("may",120,56,function(g){
  function xoay(x,y,r,h){g.beginPath();for(var i=0;i<=26;i++){var k=i/26,q=h*(k*7.4)-Math.PI/2,R=r*(1-k*.86);g[i?"lineTo":"moveTo"](x+Math.cos(q)*R,y+Math.sin(q)*R)}g.stroke()}
  function than(p){g.beginPath();g.ellipse(38,30,19+p,16+p,0,0,6.284);g.ellipse(66,24,21+p,19+p,0,0,6.284);g.ellipse(90,33,14+p,12+p,0,0,6.284);g.ellipse(60,40,46+p,8+p,0,0,6.284);g.ellipse(14,42,12+p,3.4+p,0,0,6.284);g.ellipse(108,42,10+p,3+p,0,0,6.284);g.fill()}
  g.fillStyle="#17685f";than(2.4);var r=g.createLinearGradient(0,6,0,50);r.addColorStop(0,"#fffdf0");r.addColorStop(.6,"#cdf6e6");r.addColorStop(1,"#63cdb4");g.fillStyle=r;than(0);
  g.lineCap="round";g.strokeStyle="#2c9c88";g.lineWidth=2.6;xoay(38,30,12,1);xoay(67,24,14,-1);xoay(90,33,8,1)});
 ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(lat?-1:1,1);ctx.drawImage(im,-s/2,-s*.3,s,s*.467);ctx.restore();
}
function klSung(cx,y,a){ // cặp sừng ánh sáng sau đầu, thân thuôn dần về ngọn
 var im=klGiu("sung",240,180,function(g){
  function nhanh(P,r0,r1,them,mau){g.fillStyle=mau;for(var i=0;i<=60;i++){var u=i/60,v=1-u,x=v*v*v*P[0]+3*v*v*u*P[2]+3*v*u*u*P[4]+u*u*u*P[6],y=v*v*v*P[1]+3*v*v*u*P[3]+3*v*u*u*P[5]+u*u*u*P[7];g.beginPath();g.arc(x-(them<0?1.6:0),y-(them<0?1:0),Math.max(.5,(r0+(r1-r0)*u)*(them<0?.38:1)+Math.max(0,them)),0,6.284);g.fill()}}
  function mot(t,m){nhanh([132,172,138,138,186,140,190,92],8,5.4,t,m);nhanh([190,92,193,64,180,44,168,26],5.4,1,t,m);nhanh([188,100,206,88,214,72,212,48],4.6,1,t,m);nhanh([168,134,154,116,148,102,152,78],4.8,1,t,m)}
  [[9,"rgba(80,240,205,.045)"],[4.5,"rgba(110,250,215,.08)"],[2.6,"#17564c"],[0,"#f2c25a"],[-1,"#fffbe2"]].forEach(function(c){mot(c[0],c[1]);g.save();g.translate(240,0);g.scale(-1,1);mot(c[0],c[1]);g.restore()});
  g.globalCompositeOperation="source-atop";var r=g.createLinearGradient(0,20,0,178);r.addColorStop(0,"rgba(255,255,240,.5)");r.addColorStop(.45,"rgba(255,220,130,0)");r.addColorStop(1,"rgba(60,220,185,.75)");g.fillStyle=r;g.fillRect(0,0,240,180)});
 klQuang(cx,y-12,34,26,"110,245,210",a*.45);ctx.save();ctx.globalAlpha*=a;ctx.translate(cx,y);ctx.scale(1+.015*Math.sin(klT()*2.4),1);ctx.drawImage(im,-32,-46,64,48);ctx.restore();
}
function klBong(dt,i){ // bóng Kỳ Lân bằng ánh sáng, lấy từ ảnh thật. Trả {im,f}
 var o=PB_ANH.ky_lan_thanh,f=o.m[dt][i];if(!qdCo(o.img))return null;
 return {f:f,im:klGiu("b"+dt+i,f[2],f[3],function(g,w,h){g.drawImage(o.img,f[0],f[1],w,h,0,0,w,h);g.globalCompositeOperation="source-atop";var r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,"rgba(255,246,196,.72)");r.addColorStop(.5,"rgba(120,255,222,.62)");r.addColorStop(1,"rgba(40,200,170,.75)");g.fillStyle=r;g.fillRect(0,0,w,h)})};
}
function klVeBong(b,x,y,cao,face,a){ // cao: chiều cao khung đứng trên màn hình
 if(!b||a<=0)return;var z=cao/PB_ANH.ky_lan_thanh.m.idle[0][3],f=b.f;ctx.save();ctx.translate(x,y);ctx.scale(face<0?-1:1,1);
 if(a>.4||cao>100){ctx.globalAlpha=a*.55;ctx.drawImage(b.im,-f[4]*z,-f[5]*z,f[2]*z,f[3]*z)}ctx.globalCompositeOperation="lighter";ctx.globalAlpha=a*.5;ctx.drawImage(b.im,-f[4]*z,-f[5]*z,f[2]*z,f[3]*z);ctx.restore();
}

// ----- Ấn và vụ nổ: đủ ấn thì sen khép lại một nhịp rồi mới nổ -----
function klTrung(o){
 if(!klDu()||!(o.hp>0))return;if(!(o.klT>gioChoi))o.klAn=0;var cu=o.klAn||0;
 o.klAn=Math.min(THUY_HOA.so,cu+1);o.klT=gioChoi+THUY_HOA.giu;if(o.klAn>cu)o.klMoi=gioChoi;if(klDs.indexOf(o)<0)klDs.push(o);
 if(o.klAn>=THUY_HOA.so&&klCho<=0&&!klNo)klNo={o:o,t:KL_HINH.khep,x:o.x+o.w/2,y:o.y+o.h/2,chan:o.y+o.h};
}
function klTick(dt){
 var du=klDu();if(du&&klDuCu===false){klMac={t:0};playSfx("moKhoa")}klDuCu=du;if(klMac&&(klMac.t+=dt)>=KL_HINH.mac)klMac=null;
 if(klCho>0)klCho-=dt;klDs=klDs.filter(function(o){return o.hp>0&&o.klAn>0&&o.klT>gioChoi});klDom=klDom.filter(function(d){return (d.t+=dt)<d.het});
 klBuoc=klBuoc.filter(function(b){return (b.t+=dt)<.9});
 if(du&&player.ground&&(klBuocX===null||Math.abs(player.x-klBuocX)>30)){if(klBuocX!==null&&Math.abs(player.x-klBuocX)<90)klBuoc.push({x:player.x+player.w/2-player.face*6,y:player.y+player.h,f:player.face,t:0});klBuocX=player.x}
 var n=klNo;if(!n)return;if(n.o.hp>0){n.x=n.o.x+n.o.w/2;n.y=n.o.y+n.o.h/2;n.chan=n.o.y+n.o.h}if((n.t-=dt)>0)return;
 klNo=null;n.o.klAn=0;if(player.dead||!du)return;klCho=THUY_HOA.cho;
 var cu=stNguon;stNguon="Thụy Hỏa";
 try{skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-n.x)<=THUY_HOA.r&&Math.abs(t.y-n.y)<130}).forEach(function(t){
  var o=t.ref,d=finalHitDamage(attackDamage()*THUY_HOA.he,false,t.kind==="boss");
  if(t.kind==="mob")d=anTuNhanDon(o,d);floatDamage(t.x,o.y-30,d,"#7df5dc");
  if(t.kind==="boss")damageBoss(d);else{if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;o.hitFlash=.18;if(o.hp<=0&&t.kind==="mob")handleMobKill(o,"Thụy Hỏa")}
 })}finally{stNguon=cu}
 healPlayer(player.maxHp*THUY_HOA.hoi,true);updateHpUI();vfx("klNo",n.x,n.chan,KL_HINH.no);shakePower=Math.max(shakePower,4);playSfx("skill");
 for(var i=0;i<9;i++)klDom.push({x:n.x+(i-4)*15,y:n.chan-26-(i*37%50),t:-.18-i*.035,het:.55,c:(i%3-1)*46-30});
}
function klCanhHoa(){ // một cánh sen lửa: mép lửa cháy, ruột chuyển từ trắng ngà ở gốc sang ngọc rồi vàng ở ngọn
 return klGiu("canh",200,320,function(g){g.translate(100,312);
  function vien(W,Z,ran){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-W*1.05,-Z*.24,-W*1.02,-Z*.5,-W*.62,-Z*.68);if(ran){g.quadraticCurveTo(-W*.66,-Z*.78,-W*.56,-Z*.86);g.quadraticCurveTo(-W*.34,-Z*.83,-W*.26,-Z*.84)}g.quadraticCurveTo(-W*.1,-Z*.93,0,-Z);g.quadraticCurveTo(W*.1,-Z*.93,W*.26,-Z*.84);if(ran){g.quadraticCurveTo(W*.4,-Z*.84,W*.6,-Z*.93);g.quadraticCurveTo(W*.6,-Z*.79,W*.62,-Z*.68)}else g.lineTo(W*.62,-Z*.68);g.bezierCurveTo(W*1.02,-Z*.5,W*1.05,-Z*.24,0,0)}
  g.shadowColor="rgba(80,250,210,.9)";g.shadowBlur=16;vien(78,292,0);g.fillStyle="rgba(8,78,72,.9)";g.fill();g.shadowBlur=0;
  var r=g.createLinearGradient(0,0,0,-290);r.addColorStop(0,"#fffbe0");r.addColorStop(.22,"#8ff6da");r.addColorStop(.55,"#25b39a");r.addColorStop(.8,"#8be9b4");r.addColorStop(1,"#ffe08a");vien(70,282,0);g.fillStyle=r;g.fill();
  g.save();vien(70,282,0);g.clip();r=g.createRadialGradient(0,-70,6,0,-90,120);r.addColorStop(0,"rgba(255,255,240,.95)");r.addColorStop(.4,"rgba(200,255,236,.55)");r.addColorStop(1,"rgba(120,250,215,0)");g.fillStyle=r;g.fillRect(-90,-300,180,300);
  g.lineCap="round";for(var i=-3;i<=3;i++){g.strokeStyle=i%2?"rgba(255,214,110,.6)":"rgba(240,255,240,.6)";g.lineWidth=i?2.4:3.4;g.beginPath();g.moveTo(i*3,-8);g.bezierCurveTo(i*24,-80,i*22,-170,i*7,-236-(3-Math.abs(i))*12);g.stroke()}g.restore();
  vien(70,282,0);g.strokeStyle="#ffd467";g.lineWidth=4.5;g.stroke();vien(66,276,0);g.strokeStyle="rgba(255,253,230,.6)";g.lineWidth=1.6;g.stroke()});
}
function klVeNo(a,p){ // gốc tọa độ ở chân mục tiêu · a: 1..0 · p: 0..1
 var R=THUY_HOA.r,m=1-Math.pow(1-Math.min(1,p*2.1),3),tan=1-klMem((p-.5)/.5),t=klT(),i,g,x,h;ctx.save();ctx.shadowBlur=0;ctx.globalAlpha=1;
 klQuang(0,-30,R*1.25*m,92*m,"60,235,195",.75*tan);klQuang(0,-34,70*m,62*m,"255,250,215",1.1*(1-klMem(p/.45)));
 // vòng sóng đúng tầm nổ
 ctx.globalAlpha=tan;[["#0d5a52",7],["#ffcf5c",4.4],["#fffbe0",1.7]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1]*(1-p*.6);ctx.beginPath();ctx.ellipse(0,0,R*m,17*m,0,0,6.284);ctx.stroke()});
 // lửa chạy theo vòng, hàng sau rồi hàng trước
 for(i=0;i<16;i++){g=i/16*6.284-Math.PI/2+.2;h=(46+11*Math.sin(i*2.7+t*13))*Math.sin(Math.min(1,p*1.5+.12)*2.9);if(h<2)continue;x=Math.cos(g)*R*m;ctx.save();ctx.globalAlpha=tan*(Math.sin(g)<0?.7:1);ctx.translate(x,Math.sin(g)*15*m);klLua(ctx,h,17,Math.sin(t*11+i)*8+Math.cos(g)*12);ctx.restore()}
 // bông sen lửa ở giữa: 5 cánh sau, 4 cánh trước
 var no=klMem(p/.32),H=112*no*(1-.35*klMem((p-.45)/.55));
 [[-1.18,.8],[1.18,.8],[-.6,.95],[.6,.95],[0,1.08],[-.95,.56],[.95,.56],[-.34,.66],[.34,.66]].forEach(function(c,j){
  var L=H*c[1],w=L*.3;if(L<3)return;ctx.save();ctx.globalAlpha=Math.min(.94,tan*1.1);ctx.translate(Math.sin(c[0])*26*(1-tan),-2-44*(1-tan));ctx.rotate(c[0]*no);
var lay=Math.sin(t*14+j*1.9)*.035*no;ctx.rotate(lay);var im=klCanhHoa();ctx.drawImage(im,-w*1.25,-L*1.1,w*2.5,L*1.14);ctx.restore()});
 for(i=0;i<14;i++){g=i*2.399;var q=Math.min(1,p*1.15);x=Math.cos(g)*(30+i*8)*(1-Math.pow(1-q,2));h=-20-(i*29%70)*q-60*q+70*q*q;if(i%3)klQuang(x,h,7,7,"150,255,225",tan);else klVay(x,h,12,t*9+i,tan)}
 ctx.restore();
}
function klCanh(L,w,sang){ // cánh sen lửa trên đầu quái. sang: 0 chưa thắp, 1 đang cháy, 2 lóe
 var im=klGiu("canhNho"+sang,48,72,function(g){g.translate(24,66);
  (sang?[["#08302e",1.25,1.08],["#ffc84a",1.05,1],[sang>1?"#d8fff0":"#1fae95",.8,.9],[sang>1?"#ffffff":"#8cf8dc",.42,.66]]:[["#5fae9c",1.1,1.02],["#143f3b",.88,.93]]).forEach(function(k){g.fillStyle=k[0];var W=17*k[1],Z=56*k[2];g.beginPath();g.moveTo(0,2);g.bezierCurveTo(-W,-Z*.3,-W*.8,-Z*.7,0,-Z);g.bezierCurveTo(W*.8,-Z*.7,W,-Z*.3,0,2);g.fill()})});
 var x=w/17,y=L/56;ctx.drawImage(im,-24*x,-66*y,48*x,72*y);
}
function klVeAn(base){
 var t=klT(),G=[-1.15,1.15,-.58,.58,0]; // thứ tự thắp: ngoài vào trong, cánh giữa thắp cuối
 klBuoc.forEach(function(b){var a=1-b.t/.9;ctx.save();ctx.translate(b.x,base+b.y-420+1);klQuang(0,0,15,6,"80,240,205",a*.8);ctx.globalAlpha=a;ctx.scale(b.f,1);[["#1c9c87",1.3],["#eafff4",.8]].forEach(function(c){ctx.fillStyle=c[0];[-1.9,1.9].forEach(function(z){ctx.beginPath();ctx.ellipse(1,z,5.4*c[1],1.5*c[1],z*.06,0,6.284);ctx.fill()})});if(b.t>.05)for(var i=0;i<2;i++){ctx.save();ctx.translate(i*7-3,0);klLua(ctx,12*a+3,5,Math.sin(t*12+i*2+b.x)*3);ctx.restore()}ctx.restore()});
 klDs.forEach(function(o){
  if(!(o.hp>0)||!(o.klT>gioChoi)||!o.klAn)return;var x=o.x+o.w/2,y=base+o.y-420-(o.pb&&PB_QUAI[o.loai]?Math.max(0,PB_QUAI[o.loai].cao*(o.to||1)-o.h):o.cao?0:18)-24,dang=klNo&&klNo.o===o,k=dang?klMem(1-klNo.t/KL_HINH.khep):0,moi=Math.max(0,1-(gioChoi-(o.klMoi||0))/.22),i;
  ctx.save();ctx.translate(x,y+Math.sin(t*3)*1.2);klQuang(0,-7,20+o.klAn*2+k*22,17+o.klAn*2+k*18,"70,240,200",.25+.1*o.klAn+k*.6);
  for(i=0;i<5;i++){var c=i<o.klAn;ctx.save();ctx.rotate(G[i]*(1-k*.9));if(!c){ctx.globalAlpha=.75;klCanh(20,5.6,0)}
   else{var z=1+(i===o.klAn-1?moi*.7:0)+k*.35+.05*Math.sin(t*9+i*2);klCanh(23*z,7.2*z*(1-k*.25),k>.55||i===o.klAn-1&&moi>.5?2:1)}ctx.restore()}
  ctx.restore()});
 klDom.forEach(function(d){if(d.t<0)return;var p=klMem(d.t/d.het),tx=player.x+player.w/2,ty=player.y+player.h*.45,i;
  for(i=4;i>=0;i--){var q=Math.max(0,p-i*.05),x=d.x+(tx-d.x)*q,y=d.y+(ty-d.y)*q+d.c*Math.sin(q*3.14);klQuang(x,base+y-420,(9-i*1.3),(9-i*1.3),i?"60,230,190":"255,252,225",1-i*.17)}
  if(p>.9)klQuang(tx,base+ty-420,34,44,"110,255,220",(1-p)*6)});
}

// ----- Aura Thụy Quang và khoảnh khắc mặc đủ bộ -----
function klVeQuan(x,y,front){
 if(player.dead||boAura()!=="kylan")return;var t=klT(),cap=pheCapThap(),cx=x+player.w/2,fy=y+player.h,M=klMac?klMac.t/KL_HINH.mac:1,i,j,g,s,a,hien=klMac?klMem((M-.62)/.38):1,luc=cap>=12?1:cap>=9?.92:cap>=6?.8:.55;
 ctx.save();
 if(!front){
  if(klMac){ // bóng Kỳ Lân ngẩng đầu sau lưng
   var b=M<.3?klBong("idle",0):M<.42?klBong("hit",0):klBong("hit",1);a=klMem((M-.12)/.22)*(1-klMem((M-.68)/.26));
   klQuang(cx,fy-70,120,110,"70,235,200",a*.55);klVeBong(b,cx-player.face*14,fy-4,158,player.face,a)}
  klQuang(cx,fy-36,40,56,"60,230,190",.34*luc*hien);
  if(cap>=9)klSung(cx+player.face*3,fy-player.h-16,(.8+.12*Math.sin(t*2))*hien);
 }
 // mây lành xoay quanh chân
 klQuang(cx,fy-1,46,11,"90,240,205",front?0:.7*luc*hien);
 for(i=0;i<5;i++){g=t*.95+i*1.2566;s=Math.sin(g);if(s>=0!==front)continue;ctx.globalAlpha=hien;klMay(cx+Math.cos(g)*33,fy+s*6.5-2,25+s*4,(.72+.24*s)*(.55+.45*luc),Math.cos(g)>0)}
 // hai dải lửa ngọc lượn chéo nhau: mỗi dải là một chuỗi lưỡi lửa nhỏ dần, đuôi kéo theo đầu
 var N=cap>=6?13:8;for(j=0;j<2;j++)for(i=N;i>=0;i--){
  g=(t*2.5-i*.135)*(j?-1:1)+j*3.1416;s=Math.sin(g);if(s>=0!==front)continue;var u=1-i/(N+1),px=cx+Math.cos(g)*30,py=fy-27+Math.sin(g*(j?-1:1)*.5+j*1.57+(j?0:.6))*15+s*4;
  if(!i)klQuang(px,py-6,17,17,"110,250,215",.7*hien*luc);ctx.save();ctx.globalAlpha=hien*(.35+.65*u)*(front?1:.7)*(.5+.5*luc);ctx.translate(px,py+5*u);klLua(ctx,(6+17*u)*(cap>=6?1:.8),(3+7.5*u)*(cap>=6?1:.8),Math.sin(t*11+i*1.3+j)*3+Math.sin(g)*(j?-1:1)*7*u);ctx.restore()}
 // vảy vàng trôi lên
 for(i=0;i<(cap>=6?6:3);i++){j=(t*.42+i*.377)%1;g=i*2.4+j*2.2;if(Math.sin(g)>=0!==front)continue;ctx.globalAlpha=1;klVay(cx+Math.cos(g)*(25+i%3*5),fy-6-j*92,8.5,t*3.2+i*2,Math.sin(j*3.14)*hien)}
 // +12: bóng Kỳ Lân chạy một vòng quanh người
 if(cap>=12&&!klMac){j=(t%KL_HINH.chay)/KL_HINH.vong;if(j<1){g=-1.5708+j*6.284;s=Math.sin(g);if(s>=0===front){a=Math.sin(j*3.14);for(i=3;i>=0;i--){var q=g-i*.17;klVeBong(klBong("run",Math.floor(t*13)%6),cx+Math.cos(q)*62,fy+Math.sin(q)*9,48+Math.sin(q)*7,-Math.sin(q)||1,Math.min(1,a*2)*(i?.32-i*.07:1))}}}}
 if(klMac){ // vảy bay từ dưới chân lên rồi ốp vào người
  for(i=0;i<34;i++){var v=(M-.02-(i%17)*.022)/.42;if(v<=0||v>=1)continue;g=i*2.399+v*5.2;var r=(1-klMem(v))*74+4,dy=(i*53%80)+6;s=Math.sin(g);if(s>=0!==front)continue;ctx.globalAlpha=1;var yy=fy-dy*klMem(v*1.15);klQuang(cx+Math.cos(g)*r,yy+s*r*.16,9,9,"255,205,90",.45);klVay(cx+Math.cos(g)*r,yy+s*r*.16,13-v*3,t*8+i,Math.min(1,v*6))}
  if(front){a=klMem((M-.3)/.18)*(1-klMem((M-.5)/.25));klQuang(cx,fy-44,44,66,"255,226,140",a);klQuang(cx,fy-44,24,50,"255,255,240",a*.8);
   if(M>.44){j=(M-.44)/.4;if(j<1){ctx.globalAlpha=1-j;[["#1d9c86",6],["#ffd467",3.4],["#fffce6",1.3]].forEach(function(c){ctx.strokeStyle=c[0];ctx.lineWidth=c[1]*(1-j*.5);ctx.beginPath();ctx.ellipse(cx,fy-1,24+j*96,5+j*14,0,0,6.284);ctx.stroke()})}}
   if(M>.62)for(i=0;i<26;i++){j=(M-.62)/.38;g=i*2.399;klQuang(cx-player.face*14+Math.cos(g)*(26+i*2.4)*(1+j*.5),fy-40-(i*37%110)-j*46,6,6,i%3?"100,250,215":"255,222,130",(1-j)*1.1)}}}
 ctx.restore();
}

// ----- Tinh Anh Kỳ Lân: hồi máu, giải độc, thỉnh thoảng húc lùi quái -----
// duoi: HP người chơi dưới mức này thì chúc phúc (hoặc đang dính độc, cháy, chậm) · hoi: phần HP tối đa hồi ở 1 sao, nhân theo sao · huc: cứ mấy đòn thì một đòn húc lùi, day: px
var KL_CB={duoi:.7,hoi:.12,huc:4,day:60};
function hkHoi(s){return KL_CB.hoi*(s?HK_CB.sao[s]:hkSao("ky_lan"))}
function hkCanHoi(){return player.hp<player.maxHp*KL_CB.duoi||player.poisonTimer>0||player.burnTimer>0||player.slowTimer>0||vdO()&&pb.doc>55}
function hkChucPhuc(k,d){
 healPlayer(player.maxHp*hkHoi(),true);vdSachDoc();updateHpUI();
 vfx("ring",player.x+player.w/2,player.y+player.h-4,.6,{color:"#6ff0d4"});vfx("ring",hk.x,hk.y-4,.5,{color:"#6ff0d4"});spawnParticles(player.x+player.w/2,player.y+24,"#8dffdf",18,110);playSfx("level");
 skillTargets().filter(function(u){return targetAlive(u)&&Math.abs(u.x-hk.x)<=HK_CB.dam&&Math.abs(u.ref.y+u.ref.h-hk.y)<60}).forEach(function(u){hkGayDon(u,d);hkHucLui(u)});
}
function hkHucLui(u){var o=u.ref;if(u.kind!=="mob"||o.hp<=0||o.laBoss||o.vat)return;o.x=Math.max(20,Math.min(map().width-20-o.w,o.x+(Math.sign(u.x-hk.x)||hk.face)*KL_CB.day*(tinhAnh(o)?.5:1)))}
// Giọt Linh Tuyền: thắng từ mức giot.kho có ti cơ hội ra một giọt, lần thứ chac liên tiếp chưa ra thì chắc chắn. Đủ can giọt thì thanh tẩy ở thẻ Đồng Hành.
function hkGiotCo(k){return hoangKim.giot[k]||0}
function hkGiot(ma,kho){
 var k=Object.keys(HOANG_KIM).filter(function(x){var q=HOANG_KIM[x];return q.giot&&q.pb===ma&&kho>=q.giot.kho&&!hoangKim.co[x]&&hkGiotCo(x)<q.giot.can})[0];if(!k)return 0;
 var R=HOANG_KIM[k].giot,n=(hoangKim.dem[k]||0)+1;if(Math.random()>=R.ti&&n<R.chac){hoangKim.dem[k]=n;return 0}
 delete hoangKim.dem[k];hoangKim.giot[k]=hkGiotCo(k)+1;return 1;
}
function hkGiotChu(k){var q=HOANG_KIM[k],R=q.giot;return "Giọt Linh Tuyền "+hkGiotCo(k)+"/"+R.can+(hkGiotCo(k)<R.can?" · thắng "+PB_DS[q.pb].kho[R.kho].ten+" có "+pct(R.ti)+", chắc chắn ở lần "+R.chac+" (đã "+(hoangKim.dem[k]||0)+")":" · đủ để thanh tẩy")}
function hkThanhTay(k){
 var q=HOANG_KIM[k];if(!q||!q.giot||hoangKim.co[k])return false;
 if(hkGiotCo(k)<q.giot.can)return langBao("Còn thiếu "+(q.giot.can-hkGiotCo(k))+" Giọt Linh Tuyền");
 delete hoangKim.giot[k];hkNhan(k,1);hk=null;langLuu();playSfx("moKhoa");return langBao("Kỳ Lân đã được thanh tẩy"+(hoangKim.mang===k?", đang theo bạn ra trận":""),true);
}

// ----- Hình. VD_ANH do cat_anh.py tạo: nhân vật, bốn nền, vật thể, icon -----
Object.keys(VD_ANH.nv).forEach(function(k){PB_ANH[k]=VD_ANH.nv[k];PB_ANH[k].img=newImg(PB_ANH[k].src)});
var VD_NEN=VD_ANH.nen.map(newImg),VD_VAT={},VD_DUNG=.83; // VD_DUNG: mặt đất ở phần nào của ảnh nền
Object.keys(VD_ANH.vat).forEach(function(k){VD_VAT[k]=newImg(VD_ANH.vat[k])});
function vdAnhCua(m){return m.loai==="ky_lan"?(m.gd>1||m.hp<=0?"ky_lan_thanh":"ky_lan_doc"):m.loai}
function vdIcon(k){var i=mk("img");i.src=VD_ANH.icon[k]||TN_ANH.icon[k]||XB_ANH.icon[k];i.alt="";i.style.cssText="width:20px;height:20px;vertical-align:-5px;margin-right:4px";return i}
function vdVe(k,x,y){var i=qdCo(VD_VAT[k]);if(i)ctx.drawImage(i,x-i.naturalWidth/4,y-i.naturalHeight/2,i.naturalWidth/2,i.naturalHeight/2);return !!i}
function vdNen(base){
 var lang=tnO(),o=qdCo((lang?TN_NEN:VD_NEN)[pb.tang-1]),R=map().width,now=performance.now(),i,x,y;ctx.fillStyle="#10131f";ctx.fillRect(0,0,W,H);
 if(o){var ow=o.naturalWidth,oh=o.naturalHeight,s=Math.max(R/ow,W/ow,base/(oh*VD_DUNG)),w=ow*s,h=oh*s,y0=base-oh*VD_DUNG*s,x0=R>W?-camera*(w-W)/(R-W):(W-w)/2;
  ctx.drawImage(o,x0,y0,w,h);if(y0+h<H)ctx.drawImage(o,0,oh-3,ow,2,x0,y0+h-1,w,H-y0-h+1)}
 ctx.save();for(i=0;i<14;i++){x=((i*167+now*.012*(1+i%3))%(W+40))-20;y=base-((i*83+now*.018)%(base*.9));ctx.globalAlpha=.3+.3*Math.sin(now/500+i*2);ctx.fillStyle=lang?i%3?"#c9a878":"#ffb45d":i%3?"#6fe6c8":"#c39aff";ctx.fillRect(x,y,2,2)}ctx.restore(); // bào tử bay
}
var vdMuAnh=null;
function vdMuVe(x,y,rx,ry,a){ // cụm sương vẽ sẵn một lần
 if(!vdMuAnh){vdMuAnh=document.createElement("canvas");vdMuAnh.width=vdMuAnh.height=64;var k=vdMuAnh.getContext("2d"),g=k.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,"rgba(150,84,214,.85)");g.addColorStop(.55,"rgba(118,62,178,.45)");g.addColorStop(1,"rgba(96,48,150,0)");k.fillStyle=g;k.fillRect(0,0,64,64)}
 ctx.globalAlpha=a;ctx.drawImage(vdMuAnh,x-rx,y-ry,rx*2,ry*2);
}
function vdCanh(base){ // tọa độ thế giới, trước quái
 var t=pb.tuyen,now=performance.now(),s=vdSuoi();ctx.save();
 pb.vo.forEach(function(v){if(v[0]==="lu_doc")vdVe("lu_vo",v[1],base+3)});
 if(t)t.o.forEach(function(x){var sang=x===s;vdVe(sang?"tuyen":"tuyen_can",x,base+3);if(!sang)return;
  ctx.save();ctx.globalCompositeOperation="lighter";ctx.translate(x,base-22);ctx.scale(1,.8);var g=ctx.createRadialGradient(0,0,8,0,0,VD.tam+14);g.addColorStop(0,"rgba(80,240,205,"+(.34+.1*Math.sin(now/260))+")");g.addColorStop(1,"rgba(80,240,205,0)");ctx.fillStyle=g;ctx.fillRect(-VD.tam-14,-VD.tam-14,VD.tam*2+28,VD.tam*2+28);ctx.restore()});
 if(!pb.mo&&pb.tang<4)dtRao(PB_CUA+8,base);if(pb.mo&&pb.tang<4)dtLoi(PB_CUA+4,base,120);ctx.restore();
}
function vdTruoc(base){ // sương, chỉ đường tới suối, thanh Nhiễm Độc
 if(!vdO()||!pb.mu)return;var now=performance.now(),pc=player.x+player.w/2,s=vdSuoi(),T=pb.tran,i;ctx.save();
 pb.mu.forEach(function(u,n){var a=u.t<1?u.t:1;for(i=0;i<4;i++)vdMuVe(u.x+(i-1.5)*u.r*.42+Math.sin(now/900+i*2+n)*9,base-24-(i%2)*24,u.r*.62,44,.42*a);ctx.globalAlpha=.7*a;ctx.strokeStyle="#c08cff";ctx.lineWidth=2;ctx.setLineDash([8,7]);ctx.beginPath();ctx.ellipse(u.x,base+2,u.r,9,0,0,6.284);ctx.stroke();ctx.setLineDash([])});
 if(T){var d=T.no?Math.min(1,(VD.bao+VD.lau-T.t)*2):T.t/VD.bao*.35;for(i=0;i<9;i++){var x=60+i*115;if(s!==null&&Math.abs(x-s)<100)continue;vdMuVe(x+Math.sin(now/700+i)*16,base-50-(i%3)*22,105,92,.5*d)}}
 function chu(t,x,y,m){ctx.globalAlpha=1;ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#0c1f22";ctx.fillStyle=m;ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
 if(s!==null&&(pb.doc>50||T))chu("▼ LINH TUYỀN",s,base-96+Math.sin(now/160)*4,"#9dffe6");
 if(pb.doc>1&&!player.dead){var y=base+player.y-420-20,w=46;ctx.globalAlpha=1;ctx.fillStyle="#170e1c";ctx.fillRect(pc-w/2-1,y-1,w+2,7);ctx.fillStyle=pb.phat?(Math.sin(now/70)>0?"#ff7ad9":"#b45cff"):pb.doc>65?"#c86cff":"#8a55c8";ctx.fillRect(pc-w/2,y,w*pb.doc/100,5);if(pb.phat||pb.doc>65)chu(pb.phat?"PHÁT ĐỘC":"NHIỄM ĐỘC",pc,y-5,"#e6c4ff")}
 ctx.restore();
}
function vdBaoTu(p,base){var y=base+p.y-420;ctx.save();ctx.globalAlpha=1;[["#4a1f6e",9],["#9a4fd8",6.5],["#ecd0ff",2.6]].forEach(function(c){ctx.fillStyle=c[0];ctx.beginPath();ctx.arc(p.x,y,c[1]+Math.sin(p.age*18)*.8,0,6.284);ctx.fill()});ctx.restore()}

