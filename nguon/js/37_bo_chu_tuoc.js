// ===== BỘ CHU TƯỚC ĐÔ ĐỐC: Phần Giang =====
// he: Công mỗi giây · giay: thời gian cháy · lan, so: tầm và số kẻ lây · no: hệ số Công khi kẻ đang cháy gục · cho: giây giữa hai lần nổ
var PHAN_GIANG={he:.3,giay:3,lan:120,so:2,no:1.2,cho:1.5};
var CT_HINH={mac:2.4,lap:25,cho:.45};
var ctDs=[],ctCho=0,ctNo=[],ctDuCu=null,ctCan=0,ctDem=0,ctLap=0,ctNoi="",ctMac=null;
function ctDu(){return boCount("chutuoc")>=6}
function ctTrung(o){ // mọi đòn trúng của người chơi, gọi trước khi trừ HP
 if(!ctDu()||!(o.hp>0)||player.dead)return;var moi=!(o.ctT>0);ctChay(o);if(!moi)return;
 var x=o.x+o.w/2,y=o.y+o.h/2;skillTargets().filter(function(t){return t.ref!==o&&targetAlive(t)&&!(t.ref.ctT>0)&&Math.abs(t.x-x)<=PHAN_GIANG.lan&&Math.abs(t.y-y)<90}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)}).slice(0,PHAN_GIANG.so).forEach(function(t){ctChay(t.ref)});
}
function ctChay(o){if(!(o.ctT>0))o.ctN=.5;o.ctT=PHAN_GIANG.giay;if(ctDs.indexOf(o)<0)ctDs.push(o)}
function ctGay(t,d,chet){
 var o=t.ref;if(t.kind==="mob")d=anTuNhanDon(o,d,true);floatDamage(t.x+8,o.y-18,d,"#ff9a3c");
 if(t.kind==="boss")damageBoss(d,true);else{if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;if(o.hp<=0&&t.kind==="mob")handleMobKill(o,chet)}
}
function ctTick(dt){
 var du=ctDu(),noi=pb?pb.ma+pb.tang:"m"+currentMap;
 if(du&&(!ctDuCu||noi!==ctNoi)){ctCan=ctDuCu===false?2:Math.max(1,ctCan);ctMac=null}if(!du){ctCan=0;ctMac=null}ctDuCu=du;ctNoi=noi;
 if(du&&!ctMac&&!ctCan&&(ctLap+=dt)>=CT_HINH.lap)ctCan=1;if(ctMac&&(ctMac.t+=dt)>=CT_HINH.mac)ctMac=null;
 if(ctCan&&!ctMac&&thRanh2(ctCan)){var C=el("chatLog").classList;if((ctDem+=dt)>=(C.contains("hien")?1.6:CT_HINH.cho)){if(ctCan===2){playSfx("moKhoa");C.remove("hien")}ctMac={t:0};ctCan=ctDem=ctLap=0}}else ctDem=0;
 if(ctCho>0)ctCho-=dt;ctNo=ctNo.filter(function(n){return (n.t+=dt)<CT_VE.noGiay});if(!ctDs.length)return;
 var cu=stNguon;stNguon="Phần Giang";try{
  var tat=skillTargets();ctDs=ctDs.filter(function(o){
   if(!(o.hp>0)||o.dead){if(o.ctT>0&&du&&ctCho<=0&&!player.dead){ctCho=PHAN_GIANG.cho;var x=o.x+o.w/2,y=o.y+o.h;ctNo.push({x:x,y:y,t:0});playSfx("no");shakePower=Math.max(shakePower,5);spawnParticles(x,y-26,"#ff7a2e",20,210);
     skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-x)<=PHAN_GIANG.lan+t.ref.w/2&&Math.abs(t.ref.y+t.ref.h-y)<90}).forEach(function(t){ctGay(t,finalHitDamage(attackDamage()*PHAN_GIANG.no,false,t.kind==="boss"),"Phần Giang")})}
    o.ctT=0;return false}
   o.ctT-=dt;o.ctN-=dt;if(o.ctN<=0){o.ctN+=.5;var t=tat.filter(function(q){return q.ref===o})[0];if(t&&targetAlive(t))ctGay(t,Math.max(1,Math.round(attackDamage()*PHAN_GIANG.he*.5)),"Phần Giang")}
   return o.ctT>0||!(o.hp>0)});
 }finally{stNguon=cu}
}
var CT_TRANH={"no": {"w": 340, "h": 340, "src": "@@anh/CT_TRANH/no_src.webp@@"}, "chim": {"w": 340, "h": 340, "src": "@@anh/CT_TRANH/chim_src.webp@@"}, "lua": {"w": 340, "h": 340, "src": "@@anh/CT_TRANH/lua_src.webp@@"}};
// ----- TRANH BỘ CHU TƯỚC (v6.23): no: vụ nổ 6 khung · chim: một vòng vỗ cánh 6 khung, quay phải · lua: 3 khung lửa đứng, 3 khung vòng lửa. Chỉ là hình -----
// cỡ là bề rộng một ô ảnh trên màn hình (px) · noGiay: giây của cảnh nổ
var CT_VE={noGiay:1.05,no:232,lua:70,vong:116,chim:[44,50,54,58]};
var ctImg={};Object.keys(CT_TRANH).forEach(function(k){ctImg[k]=newImg(CT_TRANH[k].src)});
function ctKhung(k,i,co,tx,ty,a,y0,y1){ // điểm (tx,ty) của ô nằm ở gốc · y0,y1: chỉ vẽ dải này của ô (0..1)
 var im=ctImg[k],T=CT_TRANH[k],h=co*T.h/T.w;if(a<=0||!im.complete||!im.naturalWidth)return;y0=y0||0;y1=y1||1;
 var cu=ctx.globalAlpha;ctx.globalAlpha=cu*Math.min(1,a);ctx.drawImage(im,i*T.w,y0*T.h,T.w,(y1-y0)*T.h,-tx*co,(y0-ty)*h,co,(y1-y0)*h);ctx.globalAlpha=cu;
}
function ctLongTranh(x,y,goc,co,a){ // một chiếc lông lửa, lấy từ khung cuối của vụ nổ
 var im=ctImg.no,T=CT_TRANH.no;if(a<=0||!im.complete||!im.naturalWidth)return;
 ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.rotate(goc-.5);ctx.drawImage(im,5*T.w+224,48,44,60,-co*.37,-co*.5,co*.74,co);ctx.restore();
}
function ctVeQuan(x,y,front){
 if(player.dead||boAura()!=="chutuoc")return;
 var t=klT(),cap=pheCapThap(),bac=cap>=12?3:cap>=9?2:cap>=6?1:0,cx=x+player.w/2,fy=y+player.h,m=ctMac?ctMac.t:99,hien=ctMac?klMem((m-1.5)/.6):1,luc=[.65,.8,.92,1][bac],i,p,g,s;ctx.save();ctx.shadowBlur=0;ctx.globalAlpha=1;
 if(!front){klQuang(cx,fy-40,50,60,"255,120,50",.3*luc*hien);klQuang(cx,fy-1,50,11,"255,170,60",.6*luc*hien);if(ctMac)ctVeGiang(cx,fy,m)}
 // vòng lửa dưới chân: nửa sau vẽ trước người, nửa trước vẽ đè lên chân
 ctx.save();ctx.translate(cx,fy);ctKhung("lua",3+Math.floor(t*7)%3,CT_VE.vong*(.86+.14*luc),.5,.69,hien*(player.ground?1:.45)*(.7+.3*luc),front?.69:0,front?1:.69);ctx.restore();
 // Chu Tước nhỏ bay vòng quanh người; +12 có hai con
 for(i=0;i<(bac===3?2:1);i++){g=t*1.7+i*Math.PI;s=Math.sin(g);if(s>=0!==front)continue;
  var bx=cx+Math.cos(g)*54,by=fy-50+s*9+Math.sin(t*2.3+i*2)*5,qx=Math.max(.3,Math.min(1,Math.abs(s)*2.4))*(s>0?-1:1);
  for(p=1;p<5;p++){var u=g-p*.13;klQuang(cx+Math.cos(u)*54,fy-50+Math.sin(u)*9+Math.sin(t*2.3+i*2)*5+3,9-p*1.3,6-p,"255,150,50",(.55-p*.1)*hien)}
  klQuang(bx,by,24,18,"255,150,60",.4*hien);ctx.save();ctx.translate(bx,by);ctx.scale(qx,1);ctx.rotate(-.12*Math.cos(g)*(s>0?-1:1));ctKhung("chim",Math.floor(t*11+i*3)%6,CT_VE.chim[bac]*(1+.12*s),.5,.58,hien*(front?1:.85));ctx.restore()}
 for(i=0;i<(bac?8:4);i++){p=(t*.5+i*.27)%1;if((i%2===0)!==front)continue;klQuang(cx+Math.sin(i*2.6+t*1.3)*30,fy-6-p*96,4,4,i%3?"255,140,50":"255,232,150",Math.sin(p*3.14)*hien)}
 if(ctMac&&front){ // lông lửa bay ốp vào người, vòng sáng nở ra
  for(i=0;i<16;i++){p=(m-.9-(i%8)*.07)/.7;if(p<=0||p>=1)continue;g=i*2.399+p*3;var r=(1-klMem(p))*(86+i%4*14);ctLongTranh(cx+Math.cos(g)*r,fy-14-(i*31%62)+Math.sin(g)*r*.3-(1-p)*40,g,22,Math.min(1,p*5)*Math.min(1,(1-p)*4))}
  p=(m-1.6)/.7;if(p>0&&p<1){klQuang(cx,fy-40,70,80,"255,210,120",(1-p)*1.2);[["#ff8a2c",4.4],["#fff0b8",1.8]].forEach(function(c){ctx.globalAlpha=1-p;ctx.strokeStyle=c[0];ctx.lineWidth=c[1]*(1-p*.5);ctx.beginPath();ctx.ellipse(cx,fy,22+p*104,5+p*16,0,0,6.284);ctx.stroke()})}}
 ctx.restore();
}
function ctVeGiang(cx,fy,m){ // mặc đủ 6 món: Chu Tước lớn lao xuống (0 → .7), xòe cánh sau lưng (→ 1.5), tan thành lửa hòa vào người (→ 2.1)
 var f=player.face||1,p;ctx.save();
 if(m<.72){p=klMem(m/.72);ctx.translate(cx-f*250*(1-p),fy-62-150*(1-p)*(1-p)-20*Math.sin(p*3.14));klQuang(0,0,110,80,"255,130,40",.6*Math.min(1,m*5));ctx.scale(f,1);ctx.rotate(.42*(1-p));ctKhung("chim",Math.floor(m*14)%6,190,.52,.58,Math.min(1,m*6)*(1-klMem((m-.62)/.1)))}
 if(m>=.62&&m<2.15){p=klMem((m-1.5)/.6);var co=(196+50*klMem((m-.62)/.35))*(1-.55*p),hienA=klMem((m-.62)/.12);ctx.translate(cx,fy-70+26*p);
  klQuang(0,0,150*(1-.5*p),120*(1-.5*p),"255,130,40",.65*hienA*(1-p));klQuang(0,0,80,80,"255,240,190",1.1*Math.max(0,1-Math.abs(m-.8)/.3));
  ctx.scale(f,1);if(m<1.62)ctKhung("no",m<.86?2:3,co,.5,.47,hienA*(1-klMem((m-1.48)/.14)));if(m>1.45)ctKhung("no",4,co,.5,.47,klMem((m-1.45)/.12)*(1-p))}
 ctx.restore();
}
function ctVe(base){ // lửa bám trên kẻ địch và Chu Tước vút lên khi kẻ đang cháy gục, tọa độ thế giới
 var t=klT(),i,p;ctx.save();
 ctDs.forEach(function(o,j){if(!(o.ctT>0)||!(o.hp>0))return;var a=Math.min(1,o.ctT*2),to=o===boss||o.laBoss,n=to?3:1;for(i=0;i<n;i++){ctx.save();ctx.translate(o.x+o.w/2+(i-(n-1)/2)*o.w*.5,base+o.y+o.h-420+3);ctx.scale((i+j)%2?-1:1,1);ctKhung("lua",(Math.floor(t*9)+i+j)%3,CT_VE.lua*(to?1.35-.25*(i%2):1)*(.96+.04*Math.sin(t*7+i)),.5,.935,a*.86);ctx.restore()}});
 ctNo.forEach(function(n){p=n.t/CT_VE.noGiay;var y=base+n.y-420,m=1-Math.pow(1-Math.min(1,p*2.6),3),a=1-klMem((p-.35)/.45),R=PHAN_GIANG.lan,k=p<.06?0:p<.14?1:p<.24?2:p<.55?3:p<.76?4:5,co=CT_VE.no*(.84+.16*m);ctx.globalAlpha=1;
  klQuang(n.x,y-34,R*1.1*m,80*m,"255,130,40",.7*a);klQuang(n.x,y-40,60*m,56*m,"255,245,200",1.1*(1-klMem(p/.3)));
  ctx.globalAlpha=a;ctx.strokeStyle="#ffc94f";ctx.lineWidth=3.4*(1-p)+.6;ctx.beginPath();ctx.ellipse(n.x,y,R*m,15*m,0,0,6.284);ctx.stroke();ctx.globalAlpha=1;
  ctx.save();ctx.translate(n.x,y-64-p*26);function ve(q,b){ctKhung("no",q,co,.5,q<2?.52:.48,b)}
  ve(k,k===5?1-klMem((p-.84)/.16):1);if(k===3&&p>.47)ve(4,(p-.47)*12);if(k===4&&p>.68)ve(5,(p-.68)*12);ctx.restore()});
 xbMua.forEach(function(q){xbVeMua(q,base,t)});ctx.restore();
}

