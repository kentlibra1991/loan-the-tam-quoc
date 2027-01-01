// ===== DANH TƯỚNG CHU DU =====
TUONG.chu_du={ten:"Chu Du",hinh:"officer",w:50,h:80,mau:"#ff9a6a",vai:"Đánh diện rộng",cap:50,vang:250000,boss:[10,5,"Xích Bích Hỏa Hầu"],cd:18,dam:.7,so:2,ky:"Đông Phong Hỏa Kế",mo:"gọi mưa lửa xuống vùng rộng 220px trong 3 giây"};
TUONG_CB.ky.chu_du=.4;tuong.cap.chu_du=0;
TUONG_SPR.chu_du={k:XB_ANH.nv.chu_du.k,m:XB_ANH.nv.chu_du.m,src:XB_ANH.nv.chu_du.src,cd:XB_ANH.chan_dung,img:newImg(XB_ANH.nv.chu_du.src)};
var xbMua=[]; // mưa lửa của Chu Du
function xbChuDu(dmg,ds){
 var b=null,bn=0;ds.forEach(function(u){var n=ds.reduce(function(a,v){return a+(Math.abs(v.x-u.x)<=110?v.kind==="boss"||v.ref.elite||v.ref.anTu||v.ref.laBoss?2:1:0)},0);if(n>bn){bn=n;b=u}});
 if(!b||bn<2)return false;tg.face=Math.sign(b.x-tg.x)||tg.face;xbMua=[{x:b.x,y:b.ref.fly?tg.y:b.ref.y+b.ref.h,t:3,n:.25,d:dmg,m:currentMap}];playSfx("skill");return true;
}
function xbMuaTick(dt){xbMua=xbMua.filter(function(q){
 q.t-=dt;q.n-=dt;if(q.m!==currentMap||tuong.mang!=="chu_du")return false;
 if(q.n<=0){q.n+=.5;shakePower=Math.max(shakePower,2);skillTargets().filter(function(u){return targetAlive(u)&&Math.abs(u.x-q.x)<=110+u.ref.w/2&&Math.abs(u.ref.y+u.ref.h-q.y)<(u.ref.fly?200:110)}).forEach(function(u){tuongTrung(u,q.d)})}
 return q.t>0})}
function xbVeMua(q,base,t){
 var y=base+q.y-420,a=Math.min(1,q.t*2,(3-q.t)*4),i;klQuang(q.x,y-8,130,30,"255,130,50",.6*a);ctx.globalAlpha=a;ctx.strokeStyle="#ffb04a";ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(q.x,y,110,13,0,0,6.284);ctx.stroke();
 for(i=0;i<12;i++){var p=(t*1.9+i*.37)%1,x=q.x-104+(i*61%208)-(1-p)*46,z=y-(1-p)*230;ctx.save();ctx.globalAlpha=a*Math.min(1,p*4);ctx.translate(x,z);ctx.rotate(-2.94);ctx.drawImage(xbLuaAnh(i%4),-7,-30,14,32);ctx.restore();if(p>.86)klQuang(x,y-4,16,10,"255,220,130",a)}
 for(i=0;i<6;i++){var h=16+i%3*7;ctx.globalAlpha=a*.85;ctx.drawImage(xbLuaAnh((Math.floor(t*10)+i)%4),q.x-92+i*36-h*.3,y+3-h,h*.62,h)}
}

// ----- Danh hiệu mốc 70 chuyển sang boss Xích Bích; ai đã nhận mốc này từ trước thì vẫn làm theo đề cũ -----
function dhMoc(i){var m=DANH_HIEU[i];if(!m)return m;if(m.quai!==undefined)return Object.assign({},m,{n:(m.cu&&i<(danhHieu.so||0)?m.cu:m.n)*matDo});return i===6&&danhHieu.cu?Object.assign({},m,{boss:3}):m}

