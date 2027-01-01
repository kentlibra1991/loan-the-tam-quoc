// ----- Ảnh icon và hiệu ứng kỹ năng (v6.01). Ảnh chưa tải được thì dùng emoji và nét vẽ cũ -----
// icon: 128x128 nền trong, nền ô do CSS vẽ · fx: atlas · o: ô trong atlas [x,y,rộng,cao, gốc x,gốc y (đơn vị game), đơn vị game mỗi px]
var KN_ANH={"slash":{"icon":"@@anh/KN_ANH/slash_icon.webp@@","fx":"@@anh/KN_ANH/slash_fx.webp@@"},"warSoul":{"icon":"@@anh/KN_ANH/warSoul_icon.webp@@"},"whirl":{"icon":"@@anh/KN_ANH/whirl_icon.webp@@","fx":"@@anh/KN_ANH/whirl_fx.webp@@","o":{"sac":[0,0,384,384,132,132,0.688],"kho":[384,0,384,384,132,132,0.688]}},"dash":{"icon":"@@anh/KN_ANH/dash_icon.webp@@","fx":"@@anh/KN_ANH/dash_fx.webp@@","o":{"mui":[0,0,288,128,100,44,0.694],"vet":[288,0,512,112,155,30,0.566]}},"musou":{"icon":"@@anh/KN_ANH/musou_icon.webp@@","fx":"@@anh/KN_ANH/musou_fx.webp@@","o":{"sac":[0,0,448,96,156,34,0.696],"kho":[448,0,448,96,156,34,0.696],"ket0":[0,96,448,320,56,140,0.714],"ket1":[448,96,448,320,56,140,0.714],"ket2":[0,416,448,320,56,140,0.714]}},"iron":{"icon":"@@anh/KN_ANH/iron_icon.webp@@"},"roar":{"icon":"@@anh/KN_ANH/roar_icon.webp@@","fx":"@@anh/KN_ANH/roar_fx.webp@@","o":{"sac":[0,0,384,384,132,132,0.688],"kho":[384,0,384,384,132,132,0.688]}},"scale":{"icon":"@@anh/KN_ANH/scale_icon.webp@@","fx":"@@anh/KN_ANH/scale_fx.webp@@","o":{"vo":[0,0,192,232,48,58,0.5],"vay":[192,0,40,40,10,10,0.5]}},"heal":{"icon":"@@anh/KN_ANH/heal_icon.webp@@","fx":"@@anh/KN_ANH/heal_fx.webp@@","o":{"sau":[0,0,160,224,40,62,0.5],"truoc":[160,0,160,224,40,62,0.5],"la":[320,0,48,56,12,14,0.5]}},"wargod":{"icon":"@@anh/KN_ANH/wargod_icon.webp@@","fx":"@@anh/KN_ANH/wargod_fx.webp@@","o":{"than":[0,0,284,240,81.143,132.571,0.571]}},"phoenix":{"icon":"@@anh/KN_ANH/phoenix_icon.webp@@","fx":"@@anh/KN_ANH/phoenix_fx.webp@@","o":{"bay0":[0,0,256,256,104,84,0.656],"bay1":[256,0,256,256,104,84,0.656],"bay2":[512,0,256,256,104,84,0.656]}},"focus":{"icon":"@@anh/KN_ANH/focus_icon.webp@@"},"thunder":{"icon":"@@anh/KN_ANH/thunder_icon.webp@@","fx":"@@anh/KN_ANH/thunder_fx.webp@@","o":{"set0":[0,0,104,340,50.485,328.155,0.971],"set1":[104,0,104,340,50.485,328.155,0.971],"set2":[208,0,104,340,50.485,328.155,0.971],"no":[312,0,288,124,65.455,52.727,0.455]}},"fireHeart":{"icon":"@@anh/KN_ANH/fireHeart_icon.webp@@"},"meteor":{"icon":"@@anh/KN_ANH/meteor_icon.webp@@","fx":"@@anh/KN_ANH/meteor_fx.webp@@","o":{"da":[0,0,256,96,140,33,0.688],"chay":[256,0,256,64,88,22,0.688],"no0":[512,0,224,176,92,122,0.821],"no1":[736,0,224,176,92,122,0.821],"no2":[0,176,224,176,92,122,0.821],"no3":[224,176,224,176,92,122,0.821],"no4":[448,176,224,176,92,122,0.821]}}};
Object.keys(KN_ANH).forEach(function(k){var A=KN_ANH[k];if(A.fx){A.anh=new Image();A.anh.src=A.fx}});
function knAnh(id){var A=KN_ANH[id],m=A&&A.anh;return m&&m.complete&&m.naturalWidth?m:null}
function knIcon(e,d){var A=d&&KN_ANH[d.id];e.classList.toggle("knAnh",!!A);e.textContent=A?"":d?d.icon:"+";if(A)e.style.setProperty("--anh","url("+A.icon+")");else e.style.removeProperty("--anh");return e}
function knO(id,ten,al,k){ // vẽ một ô tại gốc hiện tại, k: phóng thêm
 if(al<=.01)return;var A=KN_ANH[id],o=A.o[ten],s=o[6]*(k||1);ctx.globalAlpha=Math.min(1,al);ctx.drawImage(A.anh,o[0],o[1],o[2],o[3],-o[4]*(k||1),-o[5]*(k||1),o[2]*s,o[3]*s);
}
function knDuoi(id,ten,al,p){ // chỉ hiện phần dưới của ô, p: 0 → 1 từ chân lên
 if(al<=.01||p<=.02)return;var A=KN_ANH[id],o=A.o[ten],h=o[3]*Math.min(1,p),y=o[3]-h;ctx.globalAlpha=Math.min(1,al);ctx.drawImage(A.anh,o[0],o[1]+y,o[2],h,-o[4],-o[5]+y*o[6],o[2]*o[6],h*o[6]);
}
function knTan(n,k,fn){ // tàn lửa: fn(j) trả [x,y,góc], không tạo hạt, không shadow
 for(var j=0;j<n;j++){var p=fn(j),s=(j%3+2)*(1-k),c=Math.cos(p[2]),d=Math.sin(p[2]);ctx.save();ctx.globalAlpha=Math.min(1,2*(1-k));ctx.fillStyle=j%2?"#ffd98a":"#f0561a";ctx.transform(c,d,-d,c,p[0],p[1]);ctx.fillRect(-s*1.6,-s*.35,s*3.2,s*.7);ctx.restore()}
}
function knRa(k){return 1-(1-k)*(1-k)}
function ltKhung(m,i,al){if(al>.01){ctx.globalAlpha=al;ctx.drawImage(m,i%3*256,Math.floor(i/3)*256,256,256,-34,-88,176,176)}}
// Liệt Trảm: LT_MOC là giây bắt đầu của từng khung; khung đầu hiện đúng lúc trúng đòn
var LT_DAI=.36,LT_MOC=[0,.03,.07,.14,.21,.28,LT_DAI];
function veLietTram(m,k){
 var t=k*LT_DAI,i=5;while(i>0&&t<LT_MOC[i])i--;
 var n=(t-LT_MOC[i])/(LT_MOC[i+1]-LT_MOC[i]),q=i<2?0:n;
 ltKhung(m,i,1-q*(i<5?.75:1));if(i>1&&i<5)ltKhung(m,i+1,q);
 knTan(10,k,function(j){var g=-1.1+j*.23,v=(26+j*37%41)*knRa(k);return [37+90*Math.cos(g)+Math.cos(g+.7)*v,-18+64*Math.sin(g)+Math.sin(g+.7)*v+k*k*14,g+.7]});
}
// Gom lực trước khi ra đòn, gốc vẽ là ngực nhân vật: nhánh Võ Đạo thu vệt mực về sau lưng, nhánh khác hút tàn lửa vào người
function veKnGom(d,c,h){
 ctx.save();ctx.scale(h,1);var m=knAnh("slash");
 if(d.branch==="war"&&m){ctx.translate(0,8);ctx.rotate(-2.3+c*.7);ctx.scale(.62,.62);ltKhung(m,5,c*.9)}
 else for(var j=0;j<9;j++){var q=(c*1.5+j*.37)%1,g=j*2.4,r=8+54*(1-q),s=1.2+2.4*q;ctx.save();ctx.globalAlpha=q*Math.min(1,c*3);ctx.fillStyle=j%3===2?"#140b09":d.id==="heal"?"#8df0a4":j%3?"#ffd98a":"#f0561a";ctx.translate(Math.cos(g)*r,6+Math.sin(g)*r*.8);ctx.rotate(Math.atan2(Math.sin(g)*.8,Math.cos(g)));ctx.fillRect(-s*2.4,-s*.4,s*4.8,s*.8);ctx.restore()}
 ctx.restore();
}
function veKnXoay(f,a,truoc){ // Toàn Phong: đĩa ba lưỡi kiếm ép dẹt ngang thắt lưng, nửa sau vẽ sau lưng, nửa trước vẽ trước người
 ctx.save();ctx.beginPath();ctx.rect(-180,truoc?8:-90,360,98);ctx.clip();ctx.translate(0,8);ctx.scale(f.r/126,f.r/126*.27);ctx.rotate(performance.now()/1000*17);
 knO("whirl","kho",Math.min(1,a*2.2)*.9);knO("whirl","sac",a*1.25);ctx.restore();
}
// Bảng vẽ theo loại hiệu ứng: [kỹ năng cần ảnh, hàm(f, phần còn lại a, phần đã qua k)]. Gốc vẽ là f.x, f.y, đã lật theo hướng.
var KN_VE={
 slash:["slash",function(f,a,k){veLietTram(knAnh("slash"),k)}],
 whirl:["whirl",function(f,a){veKnXoay(f,a,false)}],
 dash:["dash",function(){}], // bóng cũ, đã có vệt mực thay
 dashVet:["dash",function(f,a){
  var A=KN_ANH.dash,o=A.o.vet,bay=player.dash&&player.dash===f.ds;if(bay)f.xa=Math.abs(player.x+player.w/2-f.x);
  var L=(f.xa||0)+34,al=Math.min(1,a*1.9);ctx.globalAlpha=al;ctx.drawImage(A.anh,o[0],o[1],o[2],o[3],-34,-o[5]+2,L+34,o[3]*o[6]);
  ctx.translate(f.xa||0,2);knO("dash","mui",bay?1:Math.max(0,al-.35),bay?1:1.12)}],
 musou:["musou",function(f,a,k){ctx.translate(0,-14);ctx.rotate(f.rot);ctx.scale((.82+.18*Math.min(1,k*6))*(.56+.44*Math.abs(Math.cos(f.rot))),1);knO("musou","sac",k<.35?1:1-(k-.35)*2.6);knO("musou","kho",k<.35?0:Math.min(1,a*2.2))}],
 musouEnd:["musou",function(f,a,k){ctx.translate(-40,0);var t=k*5,i=t<1?0:t<2.4?1:2,q=i===0?0:i===1?(t-1)/1.4:(t-2.4)/2.6;
  if(i===1)knO("musou","ket1",1);if(i<2)knO("musou","ket"+i,i?1-q*.7:1);if(i)knO("musou","ket2",i===1?q:1-q);
  knTan(16,k,function(j){var g=-1.3+j*.16,v=(40+j*37%61)*knRa(k);return [68+188*Math.cos(g)+Math.cos(g+.5)*v,-38+92*Math.sin(g)+Math.sin(g+.5)*v+k*k*22,g+.5]})}],
 roar:["roar",function(f,a,k){
  var r=205/126*(.5+.5*knRa(Math.min(1,k*2.2)));ctx.save();ctx.translate(0,19);ctx.scale(r,r*.14);ctx.rotate(k*1.1);knO("roar","sac",k<.4?1:1-(k-.4)*2.5);knO("roar","kho",k<.4?0:Math.min(1,a*1.9));ctx.restore();
  if(RONG_IMG.complete&&RONG_IMG.naturalWidth){var e=knRa(Math.min(1,k*4));ctx.globalAlpha=Math.min(1,a*2);ctx.translate(-6+e*14+k*10,-58);ctx.scale(.55+.45*e,.55+.45*e);ctx.drawImage(RONG_IMG,412,8,322,198,-62,-46,137,84)}
  knTan(12,k,function(j){var g=j*.55,v=205*(.45+.6*knRa(k));return [Math.cos(g)*v,19+Math.sin(g)*v*.14-k*30,g]})}],
 knVoVay:["scale",function(f,a,k){var A=KN_ANH.scale;ctx.translate(0,-14);knO("scale","vo",(1-k*1.8)*.8,1+k*.22);
  for(var j=0;j<14;j++){var g=j*.45,v=1+knRa(k)*1.1;ctx.save();ctx.translate(Math.cos(g)*40*v,Math.sin(g)*50*v+k*k*34);ctx.rotate(g+k*(j%2?5:-5));knO("scale","vay",a*1.6,.55+j%3*.15);ctx.restore()}}],
 knXuan:["heal",function(f,a,k){ctx.translate(0,-18);knDuoi("heal","sau",Math.min(1,a*2.4),k*2.4)}],
 knThan:["wargod",function(f,a,k){
  var v=Math.min(1,k*6),n=Math.max(0,(k-.62)/.38);ctx.translate(-4+4*n,25);knO("wargod","than",v*(1-n*n)*.96,(.9+.12*v)*(1-.5*n));
  knTan(14,k*.8,function(j){var q=(k*1.6+j*.13)%1;return [Math.sin(j*2.3)*(52-26*q),4-q*120,-1.57+Math.sin(j)*.3]})}],
 knSet:["thunder",function(f,a,k){
  var i=Math.floor(Math.abs(f.seed||0))%3,nh=k<.18?1:k<.3?.55:a*1.25;if(f.seed%2>1)ctx.scale(-1,1);knO("thunder","set"+i,nh);knO("thunder","no",Math.min(1,a*1.7),.62+.38*knRa(k));
  knTan(9,k,function(j){var g=-.25-j*.33,v=(24+j*29%37)*knRa(k)*1.5;return [Math.cos(g)*v,Math.sin(g)*v+k*k*40,g]})}],
 meteor:["meteor",function(f,a,k){
  knO("meteor","chay",.25+.6*k,.35+.65*k);var h=1-k;ctx.translate(-150*h,-340*h-14);ctx.rotate(1.155);knO("meteor","da",Math.min(1,k*8),1.12)}],
 knNo:["meteor",function(f,a,k){
  var z=f.co||1,t=k*4.6,i=Math.min(4,Math.floor(t)),q=t-i;knO("meteor","chay",Math.min(1,a*1.5)*.85,z);knO("meteor","no"+i,i<4?1-Math.max(0,q-.6)*1.6:1-q*1.6,z);if(i<4&&q>.4)knO("meteor","no"+(i+1),(q-.4)*1.6,z)}]
};
function veKn(f,a,k){var V=KN_VE[f.type];if(!V||!knAnh(V[0]))return false;V[1](f,a,k);return true}
// Phần nằm trước nhân vật, gọi sau khi vẽ người. Toạ độ thế giới như drawSkillWorld.
function veKnTruoc(){
 var px=player.x+player.w/2,py=player.y+player.h/2,anh=knAnh("scale");
 if(anh&&player.shieldHp>0){var t=8-player.shieldTimer;ctx.save();ctx.translate(px,py-14);ctx.scale(.94,.88);knDuoi("scale","vo",t<.4?1:Math.max(.42+.33*player.shieldHp/player.shieldMax,1-(t-.4)*2),t/.3);ctx.restore()}
 skillEffects.forEach(function(f){
  if(f.type!=="whirl"&&f.type!=="knXuan")return;var a=Math.max(0,f.life/f.max),k=1-a;if(!knAnh(KN_VE[f.type][0]))return;
  ctx.save();ctx.translate(px,py);
  if(f.type==="whirl")veKnXoay(f,a,true);
  else{ctx.translate(0,-18);knDuoi("heal","truoc",Math.min(1,a*2.4),k*2.4);
   for(var j=0;j<8;j++){var g=j*.8+k*5,h=1-(k*1.25+j*.05)%1;ctx.save();ctx.translate(Math.cos(g)*(24+j%3*7),-40+h*92);ctx.rotate(g*.7);knO("heal","la",Math.min(1,a*2.5)*Math.min(1,k*8),.85+j%3*.2);ctx.restore()}}
  ctx.restore()});
}
function knVoKhien(){if(knAnh("scale"))vfx("knVoVay",0,0,.5,{follow:true})}
function veKnPhuong(p){if(!knAnh("phoenix"))return false;ctx.save();ctx.translate(p.x,p.y-4);ctx.scale(p.dir,1);knO("phoenix","bay"+[0,1,2,1][Math.floor(p.age*13)%4],1,Math.min(1,.6+p.age*4));ctx.restore();return true}

// ----- Vẽ hiệu ứng kỹ năng (toạ độ thế giới) -----
function drawSkillVfx(f,a,k){
 if(veKn(f,a,k))return true;
 if(f.type==="whirl"){
  ctx.globalAlpha=a*.85;ctx.lineCap="round";ctx.shadowColor="#ffd98a";ctx.shadowBlur=12;
  for(var i=0;i<3;i++){ctx.strokeStyle=i===1?"#fff6d8":"#ffc65c";ctx.lineWidth=7-i*2;ctx.beginPath();
   ctx.ellipse(0,4+i*5,f.r*(.75+.12*i),f.r*.27,0,k*7+i*2.1,k*7+i*2.1+2.3);ctx.stroke()}
 }else if(f.type==="dash"){
  ctx.globalAlpha=a*.55;var g=ctx.createLinearGradient(-70,0,15,0);g.addColorStop(0,"rgba(255,217,138,0)");g.addColorStop(1,"#fff1c4");
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-70,0);ctx.lineTo(12,-20);ctx.lineTo(18,0);ctx.lineTo(12,20);ctx.closePath();ctx.fill();
 }else if(f.type==="musou"){
  ctx.rotate(f.rot);ctx.globalAlpha=a;ctx.shadowColor="#ff9b38";ctx.shadowBlur=16;var L=60+k*90;
  ctx.fillStyle="#ffb347";ctx.beginPath();ctx.moveTo(-L,0);ctx.quadraticCurveTo(0,-15*a,L,0);ctx.quadraticCurveTo(0,15*a,-L,0);ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle="#fffbe8";ctx.beginPath();ctx.moveTo(-L*.9,0);ctx.quadraticCurveTo(0,-6*a,L*.9,0);ctx.quadraticCurveTo(0,6*a,-L*.9,0);ctx.fill();
 }else if(f.type==="musouEnd"){
  ctx.globalAlpha=a;ctx.lineCap="round";ctx.shadowColor="#ff6a24";ctx.shadowBlur=22;
  for(var j=0;j<3;j++){ctx.strokeStyle=["#ff7a2e","#ffcf70","#fffbe8"][j];ctx.lineWidth=(20-j*7)*(1-k*.5);ctx.beginPath();ctx.arc(k*120,0,70+k*35,-1.25,1.25);ctx.stroke()}
 }else if(f.type==="bolt"){
  ctx.globalAlpha=a;ctx.shadowColor="#7fc4ff";ctx.shadowBlur=18;ctx.lineJoin="round";
  for(var w=0;w<2;w++){ctx.strokeStyle=w?"#ffffff":"#7fc4ff";ctx.lineWidth=w?2.5:8;ctx.beginPath();ctx.moveTo(Math.sin(f.seed)*30,-330);
   for(var s=1;s<9;s++)ctx.lineTo(Math.sin(f.seed+s*2.7)*(22-s),-330+s*36);ctx.lineTo(0,0);ctx.stroke()}
  ctx.globalAlpha=a*.6;ctx.fillStyle="#bfe4ff";ctx.beginPath();ctx.ellipse(0,0,20+k*40,6+k*8,0,0,Math.PI*2);ctx.fill();
 }else if(f.type==="meteor"){
  ctx.globalAlpha=.25+.45*k;ctx.strokeStyle="#ff6a24";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,85*k+8,15*k+3,0,0,Math.PI*2);ctx.stroke();
  var h=1-k,mx=-150*h,my=-340*h-10;ctx.globalAlpha=1;ctx.translate(mx,my);ctx.rotate(1.155);
  var tg=ctx.createLinearGradient(-95,0,0,0);tg.addColorStop(0,"rgba(255,90,30,0)");tg.addColorStop(1,"#ffb347");
  ctx.fillStyle=tg;ctx.beginPath();ctx.moveTo(-95,0);ctx.lineTo(0,-14);ctx.lineTo(0,14);ctx.closePath();ctx.fill();
  ctx.fillStyle="#7a2d1c";ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.fill();ctx.fillStyle="#ffdf8a";ctx.beginPath();ctx.arc(4,0,8,0,Math.PI*2);ctx.fill();
 }else if(f.type==="blast"){
  ctx.globalAlpha=a;var R=22+k*62,bg=ctx.createRadialGradient(0,-8,2,0,-8,R);
  bg.addColorStop(0,"#fff6cf");bg.addColorStop(.4,"#ffae45");bg.addColorStop(1,"rgba(255,70,20,0)");
  ctx.fillStyle=bg;ctx.beginPath();ctx.arc(0,-8,R,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#ffce7a";ctx.lineWidth=4*a;ctx.beginPath();ctx.ellipse(0,0,R*1.25,R*.3,0,0,Math.PI*2);ctx.stroke();
 }else if(f.type==="ring"){
  ctx.globalAlpha=a;ctx.strokeStyle=f.color;ctx.shadowColor=f.color;ctx.shadowBlur=14;ctx.lineWidth=5*a+1;
  for(var q=0;q<2;q++){ctx.beginPath();ctx.ellipse(0,24-k*(46+q*22),(18+k*34)*(1-q*.2),(6+k*10)*(1-q*.2),0,0,Math.PI*2);ctx.stroke()}
 }else return drawHacLongVfx(f,a,k);
 return true;
}
function drawSkillWorld(){
 var now=performance.now();
 skillProjectiles.forEach(function(p){
  if(veKnPhuong(p))return;
  var flap=Math.sin(p.age*26)*16;ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.dir,1);ctx.shadowColor="#ff5b22";ctx.shadowBlur=20;
  ctx.fillStyle="#ff7a2e";ctx.beginPath();ctx.moveTo(8,0);ctx.quadraticCurveTo(-14,-24-flap,-50,-40-flap);ctx.quadraticCurveTo(-28,-10,-62,0);ctx.quadraticCurveTo(-28,10,-50,40+flap);ctx.quadraticCurveTo(-14,24+flap,8,0);ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle="#ffd56b";ctx.beginPath();ctx.moveTo(30,0);ctx.quadraticCurveTo(6,-15,-34,0);ctx.quadraticCurveTo(6,15,30,0);ctx.fill();
  ctx.fillStyle="#fffbe0";ctx.beginPath();ctx.arc(14,-2,4,0,Math.PI*2);ctx.fill();ctx.restore();
 });
 mobs.concat(boss&&!boss.dead?[boss]:[]).forEach(function(m){
  if(m.hp<=0)return;var cx=m.x+m.w/2;
  if(m.stunT>0){ctx.fillStyle="#ffe16b";for(var i=0;i<3;i++){var an=now/160+i*2.09;ctx.beginPath();ctx.arc(cx+Math.cos(an)*14,m.y-8+Math.sin(an)*4,2.6,0,Math.PI*2);ctx.fill()}}
  if(m.slowT>0){ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle="#8ee9f0";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,m.y+m.h,m.w*.7,6,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
  if(m.burnT>0){ctx.save();ctx.globalAlpha=.75;for(var j=0;j<4;j++){var ph=(now/420+j*.27)%1;ctx.fillStyle=j%2?"#ffd56b":"#ff6a24";ctx.fillRect(cx-m.w*.35+j*m.w*.22,m.y+m.h-ph*m.h,4,6)}ctx.restore()}
 });
 var x=player.x+player.w/2,y=player.y+player.h/2;
 if(player.warTimer>0){
  ctx.save();ctx.globalAlpha=.3+.12*Math.sin(now/90);var ag=ctx.createRadialGradient(x,y,6,x,y,48);ag.addColorStop(0,"#ffcf70");ag.addColorStop(.5,"#ff5a3a");ag.addColorStop(1,"rgba(255,60,30,0)");
  ctx.fillStyle=ag;ctx.beginPath();ctx.ellipse(x,y-4,38,52,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 if(player.tuongHp>0){
  ctx.save();ctx.globalAlpha=.35+.35*player.tuongHp/player.tuongMax;ctx.strokeStyle="#ffd98a";ctx.lineWidth=2.5;ctx.shadowColor="#ffb84a";ctx.shadowBlur=10;ctx.beginPath();ctx.ellipse(x,y-4,39,47,0,0,Math.PI*2);ctx.stroke();ctx.restore();
 }
 if(player.giapHp>0){
  ctx.save();ctx.globalAlpha=.4+.4*player.giapHp/player.giapMax;ctx.strokeStyle="#cfe0fa";ctx.fillStyle="rgba(120,160,215,.18)";ctx.lineWidth=2.5;ctx.shadowColor="#7fa9e6";ctx.shadowBlur=12;ctx.beginPath();
  for(var gi=0;gi<6;gi++){var ga=gi*Math.PI/3+Math.PI/6;ctx.lineTo(x+Math.cos(ga)*42,y-4+Math.sin(ga)*48)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 }
 if(player.shieldHp>0&&!knAnh("scale")){
  ctx.save();ctx.globalAlpha=.35+.4*player.shieldHp/player.shieldMax;ctx.strokeStyle="#8ee9f0";ctx.fillStyle="rgba(120,220,240,.16)";ctx.lineWidth=2.5;ctx.shadowColor="#63e4ff";ctx.shadowBlur=12;
  ctx.beginPath();ctx.ellipse(x,y-4,34,42,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();
 }
}
var DONG_PHU=["crit","pen","resist","skillPower"];
function rollItemAffixes(it,rarity){
 var tier=[0,.012,.022,.035,.05][rarity]||0;
 var affixCount=rarity>=4?3:rarity>=2?2:rarity>=1?1:0;
 var pool=DONG_PHU.slice();
 for(var n=0;n<affixCount;n++){
  var key=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
  var scale=.65+Math.random()*.7;
  it[key]=Number((tier*scale).toFixed(3));
 }
 return it;
}
