// ===== Đại Kiếm của Kiếm Thánh (v6.29) =====
// Kiếm bay thẳng đứng sau lưng, mũi xuống đất, hào quang đỏ. Mỗi đòn của chủ nhân: kiếm lao vào sau một nhịp.
// Sát thương KHÔNG tăng: dkChia giữ lại DK_PHAN của đòn, kiếm chạm địch thì mới trừ nốt. Đòn đủ hạ gục thì không chia.
var DK_PHAN=.3,DK_DAI=92,DK_NHIP={gom:.12,cham:.23,het:.44},DK_ANH_SRC="@@anh/chung/DK_ANH_SRC.webp@@"; // nhịp giây, chia cho tốc độ đánh
var DK_HU={"dam": {"w": 312, "h": 138, "n": 6, "x": 284.0, "y": 69.5, "k": 0.62, "src": "@@anh/DK_HU/dam_src.webp@@"}, "quet": {"w": 250, "h": 250, "n": 6, "x": 117.6, "y": 129.6, "k": 0.6333333333333334, "src": "@@anh/DK_HU/quet_src.webp@@"}, "bo": {"w": 258, "h": 258, "n": 6, "x": 128.96, "y": 200.88, "k": 0.6451612903225807, "src": "@@anh/DK_HU/bo_src.webp@@"}, "trung": {"w": 172, "h": 178, "n": 4, "x": 85.80000000000001, "y": 88.55000000000001, "k": 0.5818181818181818, "src": "@@anh/DK_HU/trung_src.webp@@"}, "aura": {"w": 162, "h": 397, "n": 5, "x": 80.6, "y": 223.2, "k": 0.0035063113604488078, "src": "@@anh/DK_HU/aura_src.webp@@"}}; // tranh hiệu ứng: w,h ô · n khung · x,y neo · k đơn vị game mỗi điểm ảnh
// khung trước lúc kiếm chạm · thời lượng từng khung sau đó
var DK_CHIEU={dam:[2,[.07,.06,.06,.05]],quet:[2,[.07,.06,.06,.06]],bo:[1,[.05,.07,.11,.13,.2]],trung:[0,[.035,.07,.07,.07]]};
function dkTranh(l){var A=DK_HU[l];if(!A)return null;if(!A.anh)A.anh=newImg(A.src);return A.anh.complete&&A.anh.naturalWidth?A:null}
function dkO(A,i,x,y,co,a,d){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(d||1,1);var k=A.k*co;ctx.drawImage(A.anh,i*A.w,0,A.w,A.h,-A.x*k,-A.y*k,A.w*k,A.h*k);ctx.restore()}
var DK=null,dkVfx=[],dkAnhSan=null;
function dkCo(){return !!player&&!hkBia&&skinMa()==="h70"}
function dkMoi(){Object.keys(DK_HU).forEach(dkTranh);return {x:player.x+16-34*(player.face||1),y:player.y-4,r:0,co:1,nong:0,map:currentMap,don:null,cho:[],vet:[],dat:0}}
// Kiếm vẽ bằng nét, dùng khi chưa có ảnh. Trục giữa ảnh là trục kiếm, mũi ở đáy.
function dkVeTam(){
 var c=document.createElement("canvas");c.width=120;c.height=400;var g=c.getContext("2d"),m;g.translate(60,0);g.lineJoin="round";
 function hinh(ds,mau,vien){g.beginPath();ds.forEach(function(p,i){g[i?"lineTo":"moveTo"](p[0],p[1])});g.closePath();g.fillStyle=mau;g.fill();if(vien){g.strokeStyle="#160a10";g.lineWidth=vien;g.stroke()}}
 m=g.createLinearGradient(-24,0,24,0);m.addColorStop(0,"#4c5566");m.addColorStop(.5,"#8b97a8");m.addColorStop(.52,"#c4cedb");m.addColorStop(1,"#f3f7ff");
 hinh([[-21,104],[-24,300],[0,392],[24,300],[21,104]],m,5);
 hinh([[-9,108],[-10,302],[0,346],[10,302],[9,108]],"#2a1c26",0);
 g.strokeStyle="#ff3b2e";g.lineWidth=3;g.beginPath();g.moveTo(0,118);g.lineTo(0,322);for(var i=0;i<6;i++){var y=134+i*30;g.moveTo(-6,y+7);g.lineTo(0,y);g.lineTo(6,y+7)}g.stroke();
 hinh([[-9,34],[-9,92],[9,92],[9,34]],"#6b1420",4);g.strokeStyle="#2c070c";g.lineWidth=3;for(i=0;i<5;i++){g.beginPath();g.moveTo(-8,44+i*10);g.lineTo(8,38+i*10);g.stroke()}
 hinh([[-52,84],[-40,104],[-16,112],[0,124],[16,112],[40,104],[52,84],[28,90],[0,82],[-28,90]],"#d9a23c",5);
 g.beginPath();g.arc(0,101,7,0,7);g.fillStyle="#ff3b2e";g.fill();g.lineWidth=3;g.strokeStyle="#160a10";g.stroke();
 g.beginPath();g.arc(0,21,12,0,7);g.lineWidth=11;g.stroke();g.strokeStyle="#e8b84c";g.lineWidth=6;g.stroke();
 return c;
}
// Nướng sẵn: kiếm thường và lớp hào quang đỏ ôm theo dáng kiếm (không dùng shadowBlur mỗi khung hình)
function dkAnh(){
 if(dkAnhSan)return dkAnhSan;var goc=null;
 if(DK_ANH_SRC){var t=dkAnh.tai||(dkAnh.tai=newImg(DK_ANH_SRC));if(t.complete&&t.naturalWidth)goc=t}
 goc=goc||dkVeTam();var w=goc.naturalWidth||goc.width,h=goc.naturalHeight||goc.height,H=230,k=H/h,le=34,W=Math.round(w*k);
 var a=document.createElement("canvas");a.width=W+le*2;a.height=H+le*2;var g=a.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(goc,le,le,W,H);
 var q=document.createElement("canvas");q.width=a.width;q.height=a.height;g=q.getContext("2d");g.shadowOffsetX=4000;
 [["#ff1a10",26,2],["#ff5a2a",9,1]].forEach(function(s){g.shadowColor=s[0];g.shadowBlur=s[1];for(var i=0;i<s[2];i++)g.drawImage(a,-4000,0)});
 var v=document.createElement("canvas");v.width=a.width;v.height=a.height;g=v.getContext("2d");g.drawImage(a,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#ff3424";g.fillRect(0,0,v.width,v.height);
 var o={a:a,q:q,v:v,k:DK_DAI/H,w:a.width,h:a.height};if(!DK_ANH_SRC||goc===dkAnh.tai)dkAnhSan=o;return o;
}
function dkGan(tam){ // địch gần nhất phía trước, để kiếm tự tìm tới
 var px=player.x+16,py=player.y+24,d=player.attackFacing||player.face||1,t=null,bd=1e9;
 skillTargets().forEach(function(q){var dx=(q.x-px)*d,dy=Math.abs(q.y-py)-(q.kind==="boss"?55:0);if(dx<-12||dx>tam+q.ref.w/2||dy>85)return;var v=dx+Math.max(0,dy)*1.5;if(v<bd){bd=v;t=q}});
 return t;
}
function dkRa(n,chieu,cham){ // n: nhát 1..3 · chieu: kỹ năng · cham: giây tới lúc kiếm chạm
 if(!dkCo()||!DK)return;dkTra();var t=dkGan(chieu?260:110),d=player.attackFacing||player.face||1,v=chieu?1:attackSpeed();
 DK.don={n:chieu?3:n,chieu:!!chieu,t:0,d:d,ref:t&&t.ref,tx:t?t.x:player.x+16+d*(chieu?110:66),dat:player.y+player.h,gom:chieu?cham*.7:DK_NHIP.gom/v,cham:chieu?cham:DK_NHIP.cham/v,het:chieu?cham+.32:DK_NHIP.het/v,x0:DK.x,y0:DK.y,r0:DK.r,no:false};
 if(t)DK.don.dat=Math.min(420,t.ref.y+t.ref.h+8);DK.nong=Math.min(1,DK.nong+(chieu?.5:.14));
}
function dkChia(o,loai,dmg){ // trả phần của chủ nhân, phần còn lại chờ kiếm chạm
 if(!DK||!DK.don||DK.don.no||!dkCo()||stNguon||!(dmg>=4)||dmg>=o.hp)return dmg;
 var p=Math.round(dmg*DK_PHAN),c=DK.cho.filter(function(q){return q.o===o})[0];if(c)c.n+=p;else DK.cho.push({o:o,loai:loai,n:p});return dmg-p;
}
function dkTra(){ // kiếm chạm: trừ nốt phần đã giữ lại
 if(!DK||!DK.cho.length)return;var ds=DK.cho;DK.cho=[];
 ds.forEach(function(c){var o=c.o,truoc=o.hp;if(!(o.hp>0)||o.dead)return;
  if(c.loai==="boss"){if(o!==boss||!bossMapActive())return;damageBoss(c.n,true)}
  else{if(mobs.indexOf(o)<0)return;o.hp-=c.n;o.hitFlash=.16}
  floatDamage(o.x+o.w/2+16,o.y-28,c.n,"#ff5a48");lifeSteal(truoc-Math.max(0,o.hp));
  spawnParticles(o.x+o.w/2,o.y+o.h/2,"#ff4030",7,130);
  if(c.loai!=="boss"&&o.hp<=0)handleMobKill(o,"Đại Kiếm");
 });
}
function dkNo(l,x,y,d,co,truoc,D){dkVfx.push({l:l,x:x,y:y,d:d,co:co||1,t:0,truoc:truoc||0,D:D});if(dkVfx.length>10)dkVfx.shift()}
function dkKhung(f){var C=DK_CHIEU[f.l],t=f.t;if(t<f.truoc)return Math.min(C[0]-1,Math.floor(t/f.truoc*C[0]));t-=f.truoc;for(var i=0;i<C[1].length;i++){if(t<C[1][i])return C[0]+i;t-=C[1][i]}return -1}
function dkMuot(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function dkTick(dt){
 dkVfx=dkVfx.filter(function(f){f.t+=dt;if(f.D&&!f.D.no&&f.D===(DK&&DK.don)){f.x=f.D.tx+f.d*(f.l==="dam"?84:f.l==="quet"?-14:0)}return dkKhung(f)>=0});
 if(!dkCo()){if(DK){dkTra();DK=null}return}
 if(!DK||DK.map!==currentMap||Math.abs(DK.x-player.x)>420){if(DK)dkTra();DK=dkMoi()}
 DK.nong=Math.max(0,DK.nong-dt*.16);var D=DK.don,f=player.face||1;
 DK.vet=DK.vet.filter(function(q){return (q.t+=dt)<.15});
 if(player.dead){dkTra();DK.don=null;var g=player.y+player.h+4-DK_DAI*.42;DK.x+=(player.x+16-46*f-DK.x)*Math.min(1,dt*6);DK.r*=Math.max(0,1-dt*9);DK.y=Math.min(g,DK.y+dt*420);DK.dat=DK.y>=g?1:0;return}
 DK.dat=0;
 if(D){
  D.t+=dt;if(D.ref&&D.ref.hp>0&&!D.no)D.tx+=(D.ref.x+D.ref.w/2-D.tx)*Math.min(1,dt*14);
  var u=dkMuot(D.t/D.gom),v=Math.max(0,Math.min(1,(D.t-D.gom)/(D.cham-D.gom))),w=Math.max(0,(D.t-D.cham)/(D.het-D.cham)),tam=D.dat-40,X,Y,R,co=1,x1,y1,r1;
  if(D.n===1){x1=player.x+16-D.d*34;y1=tam;r1=-D.d*Math.PI/2;var dx=D.tx+D.d*34-x1;X=x1+dx*(v*v);Y=y1;R=r1} // đâm thẳng
  else if(D.n===2){x1=D.tx-D.d*54;y1=tam-26;r1=D.d*2.5;var a=dkMuot(v);X=x1+D.d*(26+44*a);Y=y1+26*a;R=r1-D.d*(3.9*a)} // quét ngang
  else{co=D.chieu?1.5:1.15;x1=D.tx;y1=D.dat-DK_DAI*co*.5-(D.chieu?120:88);r1=0;X=x1;Y=y1+(D.dat+9-DK_DAI*co*.5-y1)*v*v;R=0} // bổ xuống đất
  if(!D.ve&&D.t>=D.gom){D.ve=true;var tr=D.cham-D.gom;if(D.n===1)dkNo("dam",D.tx+D.d*84,tam,D.d,1,tr,D);else if(D.n===2)dkNo("quet",D.tx-D.d*14,tam-4,D.d,1,tr,D);else dkNo("bo",D.tx,D.dat+1,D.d,D.chieu?1.5:1,tr,D)}
  if(D.t<D.gom){DK.x=D.x0+(x1-D.x0)*u;DK.y=D.y0+(y1-D.y0)*u;DK.r=D.r0+(r1-D.r0)*u;DK.co=1+(co-1)*u}
  else{DK.x=X;DK.y=Y;DK.r=R;DK.co=co;if(w<.5)DK.vet.push({x:X,y:Y,r:R,co:co,t:0})}
  if(!D.no&&D.t>=D.cham){D.no=true;var trung=DK.cho.length>0||!!D.ref;dkTra();
   if(trung&&D.n<3)dkNo("trung",D.tx,tam-2,D.d,.62);
   if(D.n===3){shakePower=Math.max(shakePower,D.chieu?7:4);spawnParticles(D.tx,D.dat-6,"#ff4030",D.chieu?12:6,150);DK.nong=1}
  }
  if(D.t>=D.het)DK.don=null;return;
 }
 var bay=Math.sin(gioChoi*2.3)*3.5,k=Math.min(1,dt*(player.blocking?16:7.5)),tx=player.blocking?player.x+16+30*f:player.x+16-37*f,ty=player.y+(player.blocking?6:-3)+bay,vx=DK.x;
 DK.x+=(tx-DK.x)*k;DK.y+=(ty-DK.y)*k;vx=dt>0?(DK.x-vx)/dt:0;DK.co+=(1-DK.co)*k;
 var nghieng=player.blocking?0:Math.max(-.32,Math.min(.32,vx*.0011));DK.r=Math.atan2(Math.sin(DK.r),Math.cos(DK.r));DK.r+=(nghieng-DK.r)*Math.min(1,dt*11);
}
function dkVeHinh(anh,A,x,y,r,co,a){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(r);var k=A.k*co;ctx.drawImage(anh,-A.w*k/2,-A.h*k/2,A.w*k,A.h*k);ctx.restore()}
function dkVe(truoc){ // gọi hai lần: sau lưng và trước mặt nhân vật
 if(truoc)dkVeVfx(true);if(!DK||!dkCo())return;var ra=!!DK.don||player.blocking;if(ra!==truoc)return;
 var A=dkAnh(),x=DK.x,y=DK.y,r=DK.r,co=DK.co,n=DK.nong,t=gioChoi,du=asDuBo();ctx.save();ctx.imageSmoothingEnabled=true;
 if(!DK.don&&!DK.dat){var dat=420;map().platforms.forEach(function(f){var q=420+f.y;if(x>f.x&&x<f.x+f.w&&q>=player.y+player.h-4&&q<dat)dat=q});ctx.globalAlpha=.35;ctx.drawImage(asTron("7,11,20"),x-13,dat-2,26,7);ctx.globalCompositeOperation="lighter";ctx.globalAlpha=.25+.3*n;ctx.drawImage(asTron("255,60,40"),x-22,dat-5,44,13)}
 ctx.globalCompositeOperation="lighter";
 DK.vet.forEach(function(q){dkVeHinh(A.v,A,q.x,q.y,q.r,q.co,.26*(1-q.t/.15))});
 var tho=.5+.5*Math.sin(t*4.2),Q=dkTranh("aura");dkVeHinh(A.q,A,x,y,r,co*(1.02+.03*tho),(Q?.2:.62)+.08*tho+.22*n);
 // lửa đỏ vẽ tay ôm thân kiếm: 5 khung nối vòng, hòa dần sang khung kế cho mượt
 if(Q){ctx.globalCompositeOperation="source-over";var kh=t*(8+5*n),o1=Math.floor(kh)%Q.n,o2=(o1+1)%Q.n,le=kh%1,am=((du?.72:.86)+.14*n)*(DK.don&&DK.don.ve?.6:1);ctx.save();ctx.translate(x,y);ctx.rotate(r);var cl=co*DK_DAI;dkO(Q,o1,0,0,cl,am);dkO(Q,o2,0,0,cl,am*le*le);ctx.restore()}
 ctx.globalCompositeOperation="source-over";dkVeHinh(A.a,A,x,y,r,co,1);
 ctx.globalCompositeOperation="lighter";dkVeHinh(A.v,A,x,y,r,co,.04+.06*tho+.07*n);ctx.restore();
}
function dkVeVfx(sau){ // sau: nhát bổ vẽ sau thanh kiếm, để thấy kiếm cắm giữa vụ nổ
 if(!dkVfx.length)return;ctx.save();ctx.imageSmoothingEnabled=true;
 dkVfx.forEach(function(f){var A=dkTranh(f.l),i=dkKhung(f);if(!A||i<0||(f.l==="bo")!==!!sau)return;var no=1+(f.l==="bo"?0:.06*Math.min(1,f.t/.2));dkO(A,i,f.x,f.y,f.co*no,1,f.d)});
 ctx.restore();
}
