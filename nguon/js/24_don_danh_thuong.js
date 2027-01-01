// ===== Đòn đánh thường (v6.05): vệt kiếm, khựng, tia, sóng, bụi. Chỉ là phần VẼ, không đụng logic đánh =====
// Đơn vị: px CSS tính từ tâm người (x+15, y+24), x tới trước, y xuống dưới; quay trái thì lật. Đất ở +24.
// Bảng số để chỉnh. Đổi xong gọi ddNuong(D,true) (hoặc tải lại trang) là hình nướng lại theo số mới.
var DON_DANH={
 batRung:true,      // false = tắt rung màn hình
 trangPhu:.55,      // độ trắng khi chớp của quái từ con thứ 3 trở đi (đông quái vẫn nhận ra từng con)
 trangBoss:.7,trangVat:.3, // độ trắng khi chớp của boss, và của vật to đứng yên (cổng thành, tháp) để không lóa cả màn hình
 tranHat:90,        // trần tổng số tia + bụi + đá cùng lúc
 rungNang:1.3,      // chí mạng hoặc kết liễu: rung nhân chừng này
 giuXa:40,          // lúc khựng quái được giữ lại chỗ cũ, tối đa chừng này px
 bossLui:.35,       // boss chỉ giật lùi chừng này so với quái thường
 tranKhung:.45,     // khựng không quá phần này của quãng chờ tới đòn sau (để đánh nhanh không bị dính)
 mau:{loi:"#FFFFFF",t1:"#DCEBFA",t2:"#9DBBDD",t3:"#5B83B8",vien:"#10244A", // lõi, bạc, lam giữa, lam tối, viền
  v1:"#FFF2B8",v2:"#FFC94A",v3:"#B8741A",                                   // vàng kim, chỉ chiêu 3
  bui1:"#D8C7A3",bui2:"#9C8560",buiVien:"#4A3B2A"},
 // co: cỡ vệt % (dài, rộng và dày đều theo) · day: bề dày px ở cỡ gốc · khung: khựng ms · rung: px · tia: tổng số tia mỗi đòn
 // lui: quái giật lùi px · trang: số khung quái chớp trắng · sao: bán kính chớp ở điểm chạm
 // huongTia/quat: hướng và nửa góc quạt tia, độ (0 = trước, + = xuống) · bay: quãng tia bay [gần, xa] · tiaSong: số khung tia sống
 chieu:[null,
  {co:115,day:20,khung:50, rung:2,tia:10,lui:4, trang:3,sao:15,huongTia:35, quat:30,tiaDai:11,bay:[28,44],tiaSong:9, rungHuong:[.6,.8], rungKhung:5},
  {co:140,day:26,khung:70, rung:3,tia:14,lui:6, trang:4,sao:20,huongTia:-40,quat:35,tiaDai:14,bay:[34,54],tiaSong:11,rungHuong:[.6,-.8],rungKhung:6},
  {co:190,day:38,khung:120,rung:6,tia:24,lui:12,trang:5,sao:32,huongTia:5,  quat:60,tiaDai:19,bay:[46,80],tiaSong:14,rungHuong:[.8,.6], rungKhung:9}]
};
// Hình cung từng chiêu ở cỡ gốc: tâm, bán kính elip mép ngoài, độ nghiêng, góc đuôi -> góc đầu; vo: số khung vỡ, manh: số mảnh
// nhip: giây chờ đòn sau ở tốc 1 (chỉ để tính trần khựng); rang: gai gió ở mép trong [vị trí u, dài u, cao px]
var DD_HINH=[null,
 {goc:115,cx:36,cy:-21,rx:56,ry:45,n:0,  t0:-94, t1:52, vo:5,manh:10,ranh:2,nhip:.29,rang:[[.80,.12,5],[.55,.10,3]]},
 {goc:140,cx:22,cy:-27,rx:72,ry:43,n:-20,t0:106, t1:-66,vo:5,manh:14,ranh:3,nhip:.29,rang:[[.84,.10,6],[.64,.10,5],[.44,.08,3]]},
 {goc:190,cx:20,cy:-34,rx:77,ry:57,n:0,  t0:-146,t1:60, vo:7,manh:20,ranh:4,nhip:.48,rang:[[.86,.08,8],[.70,.09,7],[.54,.08,5],[.40,.07,4]]}];
// Tư thế: [bảng khung, cột, dx, dy, nghiêng độ]. nho/gong: lấy đà, vung: vệt 60%, cham: vệt đủ + lúc khựng, thu1/thu2: thu đòn
var DD_THE=[null,
 {nho:["attack",1,-3,0,-4],gong:["attack",2,-5,0,-7], vung:["attack",4,3,0,4], cham:["attack",3,6,0,8],  thu1:["attack",3,6,0,6], thu2:["attack",5],giu:33,thu:80},
 {nho:["skill",0,-2,0,3],  gong:["skill",0,-4,2,7],   vung:["attack",4,3,0,0], cham:["skill",1,7,0,5],   thu1:["skill",1,5,0,2],  thu2:["attack",1],giu:50,thu:60},
 {nho:["skill",1,-4,0,-5], gong:["skill",1,-8,3,-10], vung:["attack",4,6,0,6], cham:["attack",3,12,0,12],thu1:["attack",3,12,1,10],thu2:["attack",5],giu:60,thu:150}];
// Mũi kiếm ở khung skill 1 (giơ quá đầu), để đặt chớp tụ sáng của chiêu 3
var DD_MUI={goc:[-28,-66],h10:[-31,-71],h20:[-28,-86],h30:[-34,-67],h50:[-30,-67],h70:[-35,-67]};
var DD_DAT=24,DD_K=1000/60;
var ddS=null,ddCu=null,ddHat=[],ddSao=[],ddMuc=[],ddR=null,ddCho=null,ddWX=0,ddWY=0,ddKho=null,ddMoi=false,ddHG=20250605,ddRoi=false; // ddRoi: đòn gần nhất là đòn thường, chưa bị ngắt
function ddNgau(){ddHG=(Math.imul(ddHG,1664525)+1013904223)>>>0;return ddHG/4294967296} // ngẫu nhiên riêng: không làm lệch kết quả đánh
function ddKhoang(a,b){return a+(b-a)*ddNgau()}
function ddKep(v,a,b){return v<a?a:v>b?b:v}

// ----- Lưới điểm ảnh: mỗi ô là một số màu, 0 là trống; viền dựng từ khối nên luôn liền -----
var DD_BAC=["","vien","t3","t2","t1","loi","v3","v2","v1","bui1","bui2","buiVien"];
function ddLuoi(w,h){return {w:w,h:h,d:new Uint8Array(w*h)}}
function ddCham(L,x,y,m){if(x>=0&&y>=0&&x<L.w&&y<L.h)L.d[y*L.w+x]=m}
function ddVien(L,m,day,goc){ // bọc viền quanh khối; goc: bọc cả góc chéo
 for(var k=0;k<day;k++){var s=L.d,r=new Uint8Array(s),w=L.w,h=L.h;
  for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x;if(s[i])continue;
   if((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])||(goc&&k===0&&((x&&y&&s[i-w-1])||(x<w-1&&y&&s[i-w+1])||(x&&y<h-1&&s[i+w-1])||(x<w-1&&y<h-1&&s[i+w+1]))))r[i]=m}
  L.d=r}
}
function ddDon(L){ // bỏ điểm lẻ và răng cưa một ô để nét gọn như vẽ tay
 var s=L.d,r=new Uint8Array(s),w=L.w,h=L.h;
 for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var i=y*w+x,n=(s[i-1]?1:0)+(s[i+1]?1:0)+(s[i-w]?1:0)+(s[i+w]?1:0);if(s[i]){if(n<1)r[i]=0}else if(n===4)r[i]=s[i-w]}
 L.d=r;
}
function ddAnh(L){
 var c=document.createElement("canvas");c.width=L.w;c.height=L.h;ddTo(c.getContext("2d"),L,0,0);return c;
}
function ddTo(g,L,x,y){
 var I=g.createImageData(L.w,L.h),d=I.data,B=ddKho.bang;
 for(var i=0;i<L.d.length;i++){var m=L.d[i];if(!m)continue;var b=B[m];d[i*4]=b[0];d[i*4+1]=b[1];d[i*4+2]=b[2];d[i*4+3]=255}
 g.putImageData(I,x,y);
}

// ----- Vệt chém -----
function ddBeDay(u){return u<=0||u>=1?0:u<=.7?Math.pow(u/.7,1.05):Math.pow(1-Math.pow((u-.7)/.3,2),.62)}
function ddNuongVet(n,g,viec){ // viec: danh sách việc nướng, mỗi khung vệt một việc
 var A=DON_DANH.chieu[n],H=DD_HINH[n],s=A.co/H.goc,W=A.day*s/g,v3=n===3;
 var cx=H.cx*s,cy=H.cy*s,rx=H.rx*s,ry=H.ry*s,q=H.n*Math.PI/180,cs=Math.cos(q),sn=Math.sin(q),t0=H.t0*Math.PI/180,T=(H.t1-H.t0)*Math.PI/180,chieu=T<0?-1:1,cung=Math.abs(T);
 var bx=Math.sqrt(rx*rx*cs*cs+ry*ry*sn*sn)+16,by=Math.sqrt(rx*rx*sn*sn+ry*ry*cs*cs)+16;
 var ox=Math.floor((cx-bx)/g),oy=Math.floor((cy-by)/g),w=Math.ceil((cx+bx)/g)-ox,h=Math.ceil((cy+by)/g)-oy;
 var U=new Float32Array(w*h),S=new Float32Array(w*h),san=Math.floor((DD_DAT-3)/g),R=(rx+ry)/2;
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){
  var i=y*w+x,px=(x+ox+.5)*g-cx,py=(y+oy+.5)*g-cy,a=(px*cs+py*sn)/rx,b=(-px*sn+py*cs)/ry,r=Math.sqrt(a*a+b*b);U[i]=-1;
  if(r>1||r<.12||y+oy>=san)continue;
  var gr=Math.sqrt(a*a/(rx*rx)+b*b/(ry*ry))/r,u=(Math.atan2(b,a)-t0)*chieu%(Math.PI*2);if(u<-.0001)u+=Math.PI*2;if(u>cung)continue;
  U[i]=u/cung;S[i]=Math.min((1-r)/gr,(1-r)*R*1.15)/g; // S: sâu bao nhiêu ô tính từ mép ngoài
 }
 function day(u,dai){ // bề dày khối (chưa kể viền) tại u, có gai gió ở mép trong
  var e=u/dai,d=W*ddBeDay(e)-(v3?4:3.4);if(e<=0||e>=1)return 0;
  for(var k=0;k<H.rang.length;k++){var z=H.rang[k],f=(e-z[0]+z[1])/z[1];if(f>0&&f<1)d+=z[2]*s/g*f*f} // răng dốc đứng phía đầu, thoải phía đuôi
  return e<.2?Math.max(d,.7+e*7):d;
 }
 function mau(u,sau,d,nong,dai){
  var e=u/dai,f=sau/d,V=v3?(sau<3/g?7:sau<5/g?8:0):0;
  if(d<3)return V&&e<.3?7:e<.12?3:4;
  if(V&&e>.04)return V;
  var lo=(nong?.62:.46)*Math.min(1,.25+e*1.15),x1=v3?Math.min(.3,5/g/d):.07;
  if(e>.94)return 5;
  // rãnh gió: vết tối chạy dọc cung ở nửa đuôi
  for(var k=0;k<H.ranh;k++){var rk=.34+k*(.5/H.ranh),dau=.1+k*.07,het=dau+.27+(k%2)*.1;if(e>dau&&e<het&&Math.abs(f-rk)*d<(v3?1:.6))return 2}
  if(f<x1)return 4;if(f<x1+lo)return 5;if(f<x1+lo+.17)return 4;if(f<x1+lo+.36)return 3;return 2;
 }
 function khungDay(dai,nong,anh){
  var L=ddLuoi(w,h);if(anh)ddDuAnh(L,anh);
  var M=ddLuoi(w,h);
  for(var i=0;i<w*h;i++){var u=U[i];if(u<0||u>=dai)continue;var d=day(u,dai);if(S[i]<d+.3)M.d[i]=mau(u,Math.max(0,S[i]),d,nong,dai)}
  return xong(L,M,dai);
 }
 function xong(L,M,dai){ // đuôi viền 1 ô cho nhọn, thân và đầu viền 2 ô
  ddDon(M);ddVien(M,1,1,true);if(g<1.3){var tr=M.d;ddVien(M,1,1);for(var j=0;j<w*h;j++)if(!tr[j]&&M.d[j]){var x=j%w,y=(j/w)|0,a=((x+ox+.5)*g-cx)*cs+((y+oy+.5)*g-cy)*sn,b=-((x+ox+.5)*g-cx)*sn+((y+oy+.5)*g-cy)*cs,u=(Math.atan2(b/ry,a/rx)-t0)*chieu%(Math.PI*2);if(u<-.3)u+=Math.PI*2;if(u<cung*(dai||1)*.2||u>Math.PI*2-.3)M.d[j]=0}}
  for(var i=0;i<w*h;i++)if(M.d[i])L.d[i]=M.d[i];return ddAnh(L)}
 function diem(u,sau){var t=t0+T*u,a=rx*Math.cos(t),b=ry*Math.sin(t),k=1-sau*g/R;return [(cx+(a*cs-b*sn)*k)/g-ox,(cy+(a*sn+b*cs)*k)/g-oy]}
 function ddDuAnh(L,so){ // dư ảnh chiêu 2: ba bóng thanh kiếm (chuôi, chắn tay, lưỡi) xoay từ dưới lên, cũ nhất mất trước
  [[52,2,3],[20,3,4],[-12,3,5]].slice(3-so).forEach(function(z){
   var M=ddLuoi(w,h),a=z[0]*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),ax=10/g-ox,ay=-30/g-oy;
   for(var y=0;y<h;y++)for(var x=0;x<w;x++){var e=((x+.5-ax)*ca+(y+.5-ay)*sa)*g,f=(-(x+.5-ax)*sa+(y+.5-ay)*ca)*g,m=0;
    if(e>4&&e<10)m=Math.abs(f)<1.1?2:0;else if(e>=10&&e<12.2)m=Math.abs(f)<4?z[1]:0;else if(e>=12.2&&e<50&&Math.abs(f)<Math.min(2.3,(50-e)*.32))m=f<.4?z[2]:z[2]-1;
    if(m)M.d[y*w+x]=m}
   ddVien(M,z[2]===5?1:2,1);for(var i=0;i<w*h;i++)if(M.d[i])L.d[i]=M.d[i]});
 }
 function khungVo(k){ // k từ 0 tới 1: vỡ thành mảnh lưỡi dao dài dọc đường chém, 3 làn so le, mất từ đuôi lên đầu
  var N=H.manh*.42,lan=3,mat=[.2,.98],M=ddLuoi(w,h),L=ddLuoi(w,h),D=[],luu=ddHG,j,buoc=k*H.vo+1;ddHG=977*n+31;
  for(j=0;j<60;j++)D.push([ddNgau(),ddNgau(),ddNgau()]);ddHG=luu;
  mat=mat[0]+(mat[1]-mat[0])*Math.pow(k,.85)*.86;
  for(var i=0;i<w*h;i++){var u=U[i];if(u<0)continue;var d=day(u,1),sa=S[i];if(sa>=d||d<1.5)continue;
   var f=sa/d,l=d<7/g?1:Math.min(lan-1,Math.floor(f*lan)),nl=d<7/g?1:lan,v=u*N*(l===1?.8:1.1)+[.15,.55,.8][l]+f*.25,m=Math.floor(v),e=v-m,z=D[(l*17+m)%60],giua=(m+.5-[.15,.55,.8][l])/(N*(l===1?.8:1.1));
   if(giua<mat+(z[0]-.5)*.22&&u<mat+.16)continue;if(k>.7&&z[1]<.3)continue;
   var fl=nl===1?(f-.5)*2:(f*lan-l-.5)*2,con=(1.25-k*.95)*(.75+z[1]*.5),ro=con*Math.pow(Math.max(0,e<.7?e/.7:(1-e)/.3),.55);if(k<.05)ro=Math.max(ro,e>.08?1.02:0);
   if(Math.abs(fl)>ro)continue;
   var c;if(k<.3)c=mau(u,sa,d,false,1);else if(k<.62)c=e>.62?5:fl<.1?4:3;else if(k<.85)c=e>.6?4:fl<.2?3:2;else c=fl<0?3:2;
   if(v3&&l===0&&k<.88&&k>=.3)c=fl<.1?7:k<.6?8:7;
   var tm=t0+T*ddKep(giua,0,1),mx=(-rx*Math.sin(tm)*cs-ry*Math.cos(tm)*sn)*chieu,my=(-rx*Math.sin(tm)*sn+ry*Math.cos(tm)*cs)*chieu,ml=Math.sqrt(mx*mx+my*my);mx/=ml;my/=ml;
   var ro2=buoc*(1+z[2]*2.2)/g,ra=buoc*(1.3-l*.9+z[0]*.5)/g*(k>0?1:0),X=Math.round(mx*ro2+my*chieu*ra),Y=Math.round(my*ro2-mx*chieu*ra),yy=((i/w)|0)+Y;
   if(yy+oy<san)ddCham(M,i%w+X,yy,c)}
  if(n===2&&k<.4)ddDuAnh(L,k<.2?2:1);
  ddDon(M);ddVien(M,1,1,true);for(i=0;i<w*h;i++)if(M.d[i])L.d[i]=M.d[i];return ddAnh(L);
 }
 var anh=n===2?3:0,F=[],k;
 viec.push(function(){F[0]=khungDay(.62,true,0)},function(){F[1]=khungDay(1,true,anh)},function(){F[2]=khungDay(1,false,anh)});
 for(k=0;k<H.vo;k++)(function(k){viec.push(function(){F[3+k]=khungVo(k/(H.vo-1))})})(k);
 // số đo để kiểm: dài đường giữa bề dày, mép trước xa nhất, biên trên dưới
 var dai=0,p0=null,xa=-999,tr=999,du=-999;for(k=0;k<=80;k++){var e=k/80,p=diem(e,W*ddBeDay(e)/2),m=diem(e,0);if(p0)dai+=Math.sqrt(Math.pow(p[0]-p0[0],2)+Math.pow(p[1]-p0[1],2))*g;p0=p;xa=Math.max(xa,(m[0]+ox)*g);tr=Math.min(tr,(m[1]+oy)*g);du=Math.max(du,(m[1]+oy)*g)}
 return {f:F,x:ox,y:oy,w:w,h:h,do:{dai:Math.round(dai),xa:Math.round(xa),tren:Math.round(tr),duoi:Math.round(du),day:Math.round(W*g)}};
}

// ----- Sao chớp, tia, sóng, bụi -----
function ddHinhSao(L,cx,cy,a,dai,ngan,lo,ria){
 var c=Math.cos(a),s=Math.sin(a);
 for(var y=0;y<L.h;y++)for(var x=0;x<L.w;x++){var px=x+.5-cx,py=y+.5-cy,p=Math.abs(px*c+py*s)/dai,q=Math.abs(-px*s+py*c)/ngan,r=Math.pow(p,.45)+Math.pow(q,.45);if(r<=1)L.d[y*L.w+x]=r<.8?lo:ria}
}
function ddNuongSao(n,ti,g){
 var A=DON_DANH.chieu[n],r=A.sao*ti/g,F=[],q=Math.ceil(r*1.65)+4,a=(n===1?50:n===2?-50:20)*Math.PI/180;
 [.8,1,.72,.42].slice(0,n===3?4:3).forEach(function(k,i){var L=ddLuoi(q*2,q*2);if(n===3)ddHinhSao(L,q,q,a+Math.PI/4,r*.72*k,r*.72*k,8,7);ddHinhSao(L,q,q,a,r*1.65*k,r*(i<2?(n===3?.85:1.05):.5)*k,5,i<2?5:4);ddDon(L);ddVien(L,1,ti<1?1:n===3?2:1,true);F.push(ddAnh(L))});
 return {f:F,q:q};
}
var DD_DAI=[20,16,12,8,5],DD_HG=24; // các nấc dài của tia, số hướng
function ddNuongTia(g){
 var o=Math.ceil(24/g)+4;if(o%2)o++;var c=document.createElement("canvas");c.width=o*DD_HG;c.height=o*DD_DAI.length*2;var x2=c.getContext("2d");
 for(var v=0;v<2;v++)DD_DAI.forEach(function(d,j){for(var k=0;k<DD_HG;k++){
  var L=ddLuoi(o,o),a=k/DD_HG*Math.PI*2,cs=Math.cos(a),s=Math.sin(a),l=d/g,W=(d>=16?1.9:d>=12?1.6:1.15)/g;
  for(var y=0;y<o;y++)for(var x=0;x<o;x++){var px=x+.5-o/2,py=y+.5-o/2,e=(px*cs+py*s)/l+.5,f=Math.abs(-px*s+py*cs);if(e<0||e>1)continue;var w=W*(e>.72?Math.sqrt((1-e)/.28):e/.72);if(f<=Math.max(w,.45))L.d[y*o+x]=v?(e>.5?5:e>.28?8:7):(e>.42?5:e>.2?4:3)}
  ddVien(L,v?6:1,1);ddTo(x2,L,k*o,(v*DD_DAI.length+j)*o)}});
 return {c:c,o:o};
}
function ddNuongSong(g){ // hai cung hở quay về phía trước, mỏng dần
 var F=[],q=Math.ceil(56/g);
 for(var i=0;i<6;i++){var L=ddLuoi(q*2,q*2),k=i/5;
  [[16+34*(1-(1-k)*(1-k)),7.5-5*k],[8+22*(1-(1-k)*(1-k)),4.5-3*k]].forEach(function(z,j){if(j&&i>4)return;var R=z[0]/g,W=z[1]/g;
   for(var y=0;y<q*2;y++)for(var x=0;x<q*2;x++){var px=x+.5-q,py=y+.5-q,r=Math.sqrt(px*px+py*py),a=Math.abs(Math.atan2(py,px)-.1)/.9;if(a>1||r>R||(i>2&&((a>.2&&a<.2+k*.16)||(a>.62&&a<.62+k*.2))))continue;if(R-r<W*Math.sqrt(1-a*a)+.3)L.d[y*q*2+x]=j||i>3?3:R-r<W*.45?4:3}});
  ddVien(L,1,1,true);F.push(ddAnh(L))}
 return {f:F,q:q};
}
function ddNuongBui(g){ // 5 cỡ cụm bụi (lùi cỡ khi tan) rồi 3 hòn đá
 var o=Math.ceil(20/g)+2,c=document.createElement("canvas");c.width=o*8;c.height=o;var x2=c.getContext("2d");
 [2,3.2,4.6,6,7.5].forEach(function(r,k){r/=g;var L=ddLuoi(o,o),C=[[0,0,1],[-.75,.3,.68],[.8,.25,.62],[.2,-.5,.6]];
  for(var y=0;y<o;y++)for(var x=0;x<o;x++){var m=0;C.forEach(function(z){var px=x+.5-o/2-z[0]*r,py=y+.5-o/2-z[1]*r;if(px*px+py*py<r*r*z[2]*z[2]*.85){var s=py+px*.35<r*z[2]*.18?9:10;if(!m||s===9)m=s}});if(m)L.d[y*o+x]=m}
  ddVien(L,10,1);if(k>1)for(var i=o*Math.floor(o*.6);i<o*o;i++)if(L.d[i]===10&&i+o<o*o&&!L.d[i+o])L.d[i]=11;ddTo(x2,L,k*o,0)});
 [2.4,3.2,4].forEach(function(r,k){r/=g;var L=ddLuoi(o,o);for(var y=0;y<o;y++)for(var x=0;x<o;x++){var px=x+.5-o/2,py=y+.5-o/2;if(Math.abs(px)+Math.abs(py)*.9<r&&Math.abs(px*.8+py)<r*.9)L.d[y*o+x]=py+px<-r*.1?9:10}ddVien(L,11,1);ddTo(x2,L,(5+k)*o,0)});
 return {c:c,o:o};
}
function ddNuongTu(g){ // ánh sáng tụ ở mũi kiếm chiêu 3
 var F=[],q=Math.ceil(18/g)+3;[6,10,15].forEach(function(r){var L=ddLuoi(q*2,q*2);r/=g;ddHinhSao(L,q,q,0,r*1.1,r*1.1,5,7);ddVien(L,7,1);ddVien(L,6,1);F.push(ddAnh(L))});return {f:F,q:q};
}
// Nướng sẵn mọi khung vào canvas ẩn, chia thành việc nhỏ. ddNuongDan làm dần mỗi khung hình một ít; ddNuong làm nốt ngay (lần vẽ đầu tự gọi).
function ddNuongMo(D){
 var z=Math.max(1,Math.round(D)),g=z/D,K=ddKho={D:D,z:z,g:g,viec:[],vet:[null],sao:[null],saoNho:[null],bang:DD_BAC.map(function(t){var m=DON_DANH.mau[t]||"#000000";return [parseInt(m.substr(1,2),16),parseInt(m.substr(3,2),16),parseInt(m.substr(5,2),16)]})},n;
 for(n=1;n<4;n++)(function(n){K.viec.push(function(){K.vet[n]=ddNuongVet(n,g,K.viec)},function(){K.sao[n]=ddNuongSao(n,1,g);K.saoNho[n]=ddNuongSao(n,.5,g)})})(n);
 K.viec.push(function(){K.tia=ddNuongTia(g)},function(){K.song=ddNuongSong(g)},function(){K.bui=ddNuongBui(g);K.tu=ddNuongTu(g)});
}
function ddNuong(D,lai){D=D||1;if(!ddKho||ddKho.D!==D||lai)ddNuongMo(D);while(ddKho.viec.length)ddKho.viec.shift()();return ddKho}
function ddNuongDan(D,ms){D=D||1;if(!ddKho||ddKho.D!==D)ddNuongMo(D);if(!ddKho.viec.length)return;var t=performance.now();do ddKho.viec.shift()();while(ddKho.viec.length&&performance.now()-t<ms)}

// ----- Sự kiện: bấm đánh, trúng, trượt, hủy -----
// huong: 1 phải, -1 trái. toc: attackSpeed. Đòn mới giành tư thế ngay; mảnh vỡ của đòn cũ sống tới khi vệt mới hiện.
function ddRaDon(chieu,huong,toc){
 if(ddS)ddCu=ddVetTuoi(ddS)>=0?ddS:null;
 ddRoi=true;ddS={n:ddKep(chieu|0||1,1,3),h:huong<0?-1:1,toc:Math.max(.5,toc||1),t:0,sau:-1,trung:false,khung:0};
}
// wx,wy (không bắt buộc): tâm người theo tọa độ thế giới đúng lúc trúng; bỏ trống thì lấy số của ddTick gần nhất
// ds: [{ref,x,y,boss,x0,yen}] x, y tính từ tâm người (x tới trước). x0: ref.x trước khi bị đẩy (bỏ trống: không giữ). yen: vật đứng yên, không giật lùi. nang: chí mạng, kết liễu
function ddTrung(ds,wx,wy,nang){
 if(!ds||!ds.length){ddTruot();return}
 var s=ddS;if(!s||s.sau>=0)return;
 if(wx!==undefined){ddWX=wx;ddWY=wy}
 var A=DON_DANH.chieu[s.n],i,k;s.trung=true;s.sau=0;ddMoi=true;s.khung=Math.min(A.khung,DON_DANH.tranKhung*(DD_HINH[s.n].nhip-.135)/s.toc*1000);
 ds=ds.slice().sort(function(a,b){return Math.abs(a.x)-Math.abs(b.x)});
 var phu=Math.min(3,ds.length-1),con=phu?A.tia-Math.round(A.tia*.6):0,chinh=A.tia-con;
 for(i=0;i<ds.length;i++){var o=ds[i];
  for(k=ddMuc.length-1;k>=0;k--)if(ddMuc[k].ref===o.ref)ddMuc.splice(k,1);
  ddMuc.push({ref:o.ref,t:0,khung:s.khung,x0:o.x0,lui:o.yen?0:A.lui*(o.boss?DON_DANH.bossLui:1)*s.h,trang:A.trang*DD_K,ro:o.yen?DON_DANH.trangVat:o.boss?DON_DANH.trangBoss:i>1?DON_DANH.trangPhu:1});
  if(i>3)continue;
  var px=Math.max(12,Math.min(o.x-6,84)),py=ddKep(o.y,-44,10),so=i?Math.floor(con/phu)+(i<=con%phu?1:0):chinh;
  ddSao.push({l:i?"nho":"to",n:s.n,h:s.h,x:ddWX+px*s.h,y:ddWY+py,t:0,song:(s.n===3?4:3)*DD_K+s.khung*.35});
  if(s.n===3&&!i)ddSao.push({l:"song",n:3,h:s.h,x:ddWX+px*s.h,y:ddWY+py,t:-s.khung*.55,song:7*DD_K});
  for(k=0;k<so;k++)ddThem({l:"tia",uu:i?1:2,v:s.n===3&&k%2,h:s.h,x:ddWX+px*s.h,y:ddWY+py,a:(A.huongTia+A.quat*((k+ddKhoang(.1,.9))/so*2-1))*Math.PI/180,
   xa:ddKhoang(A.bay[0],A.bay[1]),dai:A.tiaDai*(k%3?ddKhoang(.45,.8):ddKhoang(.95,1.15)),dau:s.n===3?ddKhoang(.42,.8):ddKhoang(.28,.72),t:0,song:A.tiaSong*DD_K*ddKhoang(.8,1.1),khung:s.khung});
 }
 // rung: đòn mới thay đòn cũ, giữ biên độ lớn hơn, không cộng
 var cu=ddR&&ddR.t<ddR.song?ddR.bien*(1-ddR.t/ddR.song):0;ddR={t:0,song:A.rungKhung*DD_K,bien:Math.max(A.rung*(nang?DON_DANH.rungNang:1),cu),x:A.rungHuong[0]*s.h,y:A.rungHuong[1]};
 if(s.n===3)ddCho={h:s.h,da:true,khung:s.khung};
}
function ddTruot(){var s=ddS;if(!s||s.sau>=0)return;s.sau=0;if(s.n===3)ddCho={h:s.h,da:false,khung:0}}
function ddHuy(){ddRoi=false;ddS=null;ddCu=null;ddCho=null} // vệt và tư thế tắt ngay; tia, bụi đã bắn ra thì bay nốt
function ddXoa(){ddHuy();ddHat.length=ddSao.length=ddMuc.length=0;ddR=null} // đổi map: dọn sạch
function ddThem(p){ // đầy trần thì bỏ bụi đá trước, rồi tia của quái phụ
 if(ddHat.length>=DON_DANH.tranHat){var j=-1,u=p.uu;for(var i=0;i<ddHat.length;i++)if(ddHat[i].uu<u){u=ddHat[i].uu;j=i}if(j<0)return;ddHat.splice(j,1)}
 ddHat.push(p);
}
function ddRaBui(h,da){ // bụi, đá dưới chân chiêu 3
 var i;for(i=0;i<(da?8:3);i++)ddThem({l:"bui",uu:0,h:h,x:ddWX+h*(da?ddKhoang(10,62):ddKhoang(6,34)),y:ddWY+DD_DAT-3,xa:h*ddKhoang(20,36)*(da?1:.5),c:da?ddKhoang(2.6,4.99):ddKhoang(1.5,3),t:0,song:16*DD_K*ddKhoang(.8,1.15),khung:0});
 if(da)for(i=0;i<6;i++)ddThem({l:"da",uu:0,h:h,x:ddWX+h*ddKhoang(18,66),y:ddWY+DD_DAT-2,xa:h*ddKhoang(12,46),cao:ddKhoang(18,36),c:5+(i%3),t:0,song:20*DD_K*ddKhoang(.85,1.1),khung:0});
}

// ----- Đồng hồ phần vẽ. dt: giây thật. wx,wy: tâm người theo tọa độ thế giới -----
function ddTick(dt,wx,wy){
 var ms=ddMoi?0:ddKep(dt||0,0,.25)*1000,i,p;ddMoi=false; // khung vừa trúng vẽ đúng nhịp đầu, chưa tính giờ
 if(wx!==undefined){ddWX=wx;ddWY=wy}
 var s=ddS;
 if(s){if(s.sau>=0)s.sau+=ms;else{s.t+=ms*s.toc;if(s.t>190)ddTruot()}if(ddVetTuoi(s)>=0)ddCu=null;if(s.sau>=0&&ddHet(s))ddS=null}
 if(ddCu){if(ddCu.sau<0)ddCu.sau=0;ddCu.sau+=ms;if(ddVetTuoi(ddCu)<0)ddCu=null}
 for(i=ddHat.length-1;i>=0;i--){p=ddHat[i];var m=Math.min(ms,Math.max(0,p.khung));p.khung-=m;p.t+=m*.25+(ms-m);if(p.t>=p.song)ddHat.splice(i,1)}
 for(i=ddSao.length-1;i>=0;i--){p=ddSao[i];p.t+=ms;if(p.t>=p.song)ddSao.splice(i,1)}
 for(i=ddMuc.length-1;i>=0;i--){p=ddMuc[i];p.t+=ms;if(p.t>p.khung+10*DD_K&&p.t>p.trang)ddMuc.splice(i,1)}
 if(ddR){ddR.t+=ms;if(ddR.t>=ddR.song)ddR=null}
}
// Số thứ tự khung vệt của một đòn, -1 là chưa hiện hoặc đã tan. 0: 60% cung, 1: đủ và nóng, 2: đủ, 3..: vỡ
function ddVetTuoi(s){
 if(s.sau<0)return s.t<95?-1:s.t<112?0:1;
 var giu=s.trung?s.khung+33:17,H=DD_HINH[s.n];if(s.sau<=(s.trung?s.khung:0)+1)return 1;if(s.sau<=giu+1)return 2;
 var k=Math.floor((s.sau-giu-1)/DD_K);return k<H.vo?3+k:-1;
}
function ddHet(s){var T=DD_THE[s.n];return ddVetTuoi(s)<0&&s.sau>s.khung+T.giu+T.thu}

// ----- Các số cho phần ghép đọc -----
// null: không đánh. dt: hàng khung ("attack" hoặc "skill"), col: cột; dx,dy px đã nhân hướng; rot rad đã nhân hướng, xoay quanh bàn chân (0,+24)
function ddTuThe(){
 var s=ddS;if(!s)return null;var T=DD_THE[s.n],p,k=1;
 if(s.sau<0)p=s.t<50?T.nho:s.t<95?T.gong:s.t<112?T.vung:T.cham;
 else if(s.sau<=s.khung)p=T.cham;
 else{var t=s.sau-s.khung;if(t<=T.giu)p=T.thu1;else if(t<=T.giu+T.thu){k=1-(t-T.giu)/T.thu;p=[T.thu2[0],T.thu2[1],T.thu1[2],0,T.thu1[4]*.5]}else return null}
 return {h:s.h,thu:p[0]===T.thu2[0]&&p[1]===T.thu2[1]&&s.sau>s.khung+T.giu,dt:p[0],col:p[1],dx:Math.round(p[2]*k)*s.h,dy:Math.round((p[3]||0)*k),rot:(p[4]||0)*k*s.h*Math.PI/180};
}
function ddMucCua(ref){for(var i=0;i<ddMuc.length;i++)if(ddMuc[i].ref===ref)return ddMuc[i];return null}
// px lệch phần hình, cộng thẳng vào x lúc vẽ quái. Đang khựng: giữ ở chỗ trước khi bị đẩy; hết khựng: bật ra trong 2 khung, vượt thêm lui rồi về
function ddLui(ref){
 var m=ddMucCua(ref);if(!m)return 0;var k=(m.t-m.khung)/DD_K,g=m.x0===undefined?0:m.x0-ref.x;if(Math.abs(g)>DON_DANH.giuXa)g=0;
 return k<=0?g:Math.round(k<2?g*(1-k/2)+m.lui*k/2:k<10?m.lui*(1-(k-2)/8):0);
}
function ddTrang(ref){var m=ddMucCua(ref);return m&&m.t<m.trang?m.ro:0} // độ trắng 0..1
function ddRung(){
 if(!ddR||!DON_DANH.batRung)return {x:0,y:0};var a=[1,-.6,.35,-.2,0][Math.min(4,Math.floor(ddR.t/ddR.song*5))]*ddR.bien;
 return {x:Math.round(a*ddR.x),y:Math.round(a*ddR.y)};
}

// ----- Vẽ: (x,y) tâm người trên canvas hiện hành, datY: y mặt đất trên canvas (null khi đang ở trên không) -----
// Vệt bám người; tia, sao, bụi nằm theo thế giới: chỗ vẽ = x + (vị trí thế giới - wx của ddTick gần nhất).
function ddVe(c,x,y,datY,D){
 if(ddCho){if(datY!==null&&datY!==undefined&&Math.abs(datY-y-DD_DAT)<6)ddRaBui(ddCho.h,ddCho.da);ddCho=null}
 if(!ddS&&!ddCu&&!ddHat.length&&!ddSao.length)return;
 var K=ddNuong(D),z=K.z,g=K.g,m=c.getTransform?c.getTransform():{a:K.D,d:K.D,e:0,f:0},i,p;
 var X=m.a*x+m.e,Y=m.d*y+m.f,nx=function(v){return Math.round(X+m.a*(v-ddWX))},ny=function(v){return Math.round(Y+m.d*(v-ddWY))};
 c.save();c.globalAlpha=1;c.imageSmoothingEnabled=false;
 function dat(a,b,h){c.setTransform(h*z,0,0,z,a,b)}
 [ddCu,ddS].forEach(function(s){if(!s)return;var k=ddVetTuoi(s);if(k<0)return;if(tmVet(c,s,k,x,y,m))return;var V=K.vet[s.n];dat(Math.round(X),Math.round(Y),s.h);c.drawImage(V.f[k],V.x,V.y)});
 if(ddS&&ddS.n===3&&ddS.sau<0&&ddS.t<95)ddVeTu(c,K,X,Y,m,dat);
 for(i=0;i<ddHat.length;i++){p=ddHat[i];var a=ddKep(p.t/p.song,0,1),q=1-(1-a)*(1-a),o;
  if(p.l==="tia"){var xa=p.xa*(p.dau+(1-p.dau)*q),px=p.x+Math.cos(p.a)*xa*p.h,py=p.y+Math.sin(p.a)*xa+a*a*6;if(datY!==null&&datY!==undefined&&y+py-ddWY>datY-2)continue;
   var dai=p.dai*(a<.35?1:1-(a-.35)/.65*.85),j=0;while(j<DD_DAI.length-1&&DD_DAI[j]>dai+1.5)j++;o=K.tia.o;
   var hg=Math.round(p.a/(Math.PI*2)*DD_HG);hg=(hg%DD_HG+DD_HG)%DD_HG;dat(nx(px),ny(py),p.h);c.drawImage(K.tia.c,hg*o,((p.v?DD_DAI.length:0)+j)*o,o,o,-o/2,-o/2,o,o)}
  else{o=K.bui.o;var bx=p.x+p.xa*q,by,cot;if(p.l==="bui"){cot=Math.max(0,Math.min(4,Math.floor(p.c*(a<.25?.7+a*1.2:1-(a-.25)*1.15))));by=p.y-q*5-cot*.8}else{cot=p.c;by=p.y-p.cao*4*Math.min(1,a*1.15)*(1-Math.min(1,a*1.15))}
   dat(nx(bx),ny(by),p.h);c.drawImage(K.bui.c,cot*o,0,o,o,-o/2,-o/2,o,o)}
 }
 for(i=0;i<ddSao.length;i++){p=ddSao[i];if(p.t<0)continue;var B=p.l==="song"?K.song:(p.l==="to"?K.sao:K.saoNho)[p.n];dat(nx(p.x),ny(p.y),p.h);var cd=B.q*2; // không vẽ lấn xuống dưới mặt đất (tránh lẫn với vệt báo đòn)
  if(datY!==null&&datY!==undefined)cd=Math.min(cd,Math.floor((Y+m.d*(datY-y)-ny(p.y))/z)+B.q);if(cd>0)c.drawImage(B.f[Math.min(B.f.length-1,Math.floor(p.t/p.song*B.f.length))],0,0,B.q*2,cd,-B.q,-B.q,B.q*2,cd)}
 c.restore();
}
function ddVeTu(c,K,X,Y,m,dat){
 var s=ddS,T=ddTuThe(),b="goc";try{var ma=skinMa();if(ma)b=HERO_SKIN[ma].tu||ma}catch(e){}
 var M=DD_MUI[b]||DD_MUI.goc,r=T.rot*s.h,cs=Math.cos(r),sn=Math.sin(r),mx=M[0],my=M[1]-DD_DAT,px=mx*cs-my*sn+T.dx*s.h,py=mx*sn+my*cs+DD_DAT+T.dy,a=s.t/95;
 dat(Math.round(X+m.a*px*s.h),Math.round(Y+m.d*py),s.h);
 c.fillStyle=DON_DANH.mau.v3;for(var l=0;l<2;l++){for(var i=0;i<6;i++){var R=(24-20*((a+i*.13)%1))/K.g,g=i*1.047+.5,ux=Math.round(Math.cos(g)*R),uy=Math.round(Math.sin(g)*R);if(l)c.fillRect(ux-1,uy-1,2,2);else c.fillRect(ux-2,uy-2,4,4)}c.fillStyle=DON_DANH.mau.v2}
 var B=K.tu;c.drawImage(B.f[Math.min(2,Math.floor(a*3))],-B.q,-B.q);
}
// ----- Nối đòn đánh vào game: vá ảnh, tư thế, chớp trắng, lớp chữ, mỗi khung hình -----
// Khung sạch: vệt cũ vẽ chết trong khung chém 3-4 được xóa khỏi ảnh nhân vật lúc nạp, trước khi đổi màu hay thêm quầng.
var DD_SACH=[{"bo":"goc","khung":3,"x":1107,"y":0,"w":49,"h":146,"src":"@@anh/DD_SACH/0_src.webp@@"},{"bo":"goc","khung":4,"x":1221,"y":0,"w":49,"h":146,"src":"@@anh/DD_SACH/1_src.webp@@"},{"bo":"h10","khung":3,"x":1059,"y":600,"w":92,"h":109,"src":"@@anh/DD_SACH/2_src.webp@@"},{"bo":"h10","khung":4,"x":1338,"y":657,"w":124,"h":50,"src":"@@anh/DD_SACH/3_src.webp@@"},{"bo":"h30","khung":3,"x":991,"y":595,"w":85,"h":103,"src":"@@anh/DD_SACH/4_src.webp@@"},{"bo":"h30","khung":4,"x":1270,"y":648,"w":107,"h":48,"src":"@@anh/DD_SACH/5_src.webp@@"},{"bo":"h50","khung":3,"x":1048,"y":671,"w":111,"h":52,"src":"@@anh/DD_SACH/6_src.webp@@"},{"bo":"h50","khung":4,"x":1355,"y":671,"w":111,"h":52,"src":"@@anh/DD_SACH/7_src.webp@@"},{"bo":"h70","khung":3,"x":1137,"y":583,"w":66,"h":112,"src":"@@anh/DD_SACH/8_src.webp@@"},{"bo":"h70","khung":4,"x":1356,"y":628,"w":201,"h":69,"src":"@@anh/DD_SACH/9_src.webp@@"}],ddHeroSan=null;
DD_SACH.forEach(function(q){q.anh=newImg(q.src)});
function ddSachCo(bo){return DD_SACH.every(function(q){return q.bo!==bo||q.anh.complete})}
function ddVaAnh(anh,bo){ // ảnh hỏng thì giữ khung cũ
 var c=document.createElement("canvas"),g=c.getContext("2d");c.width=anh.naturalWidth;c.height=anh.naturalHeight;g.drawImage(anh,0,0);
 DD_SACH.forEach(function(q){if(q.bo===bo&&q.anh.naturalWidth){g.clearRect(q.x,q.y,q.w,q.h);g.drawImage(q.anh,q.x,q.y)}});return c;
}
function ddHero(){if(!ddHeroSan&&heroAtlas.complete&&heroAtlas.naturalWidth&&ddSachCo("goc"))ddHeroSan=ddVaAnh(heroAtlas,"goc");return ddHeroSan||heroAtlas}
// Tư thế đòn thường, null khi không áp dụng. Bị đánh, chết và kỹ năng được ưu tiên hơn; đã hết giờ đánh mà đang chạy thì bỏ phần thu đòn.
function ddNguoi(p,dong){
 if(!ddS||p.dead||p.hitStun>0||p.skillCast)return null;var T=ddTuThe();return T&&T.thu&&dong&&!(p.atk>0)?null:T;
}
// Chớp trắng: mỗi khung ảnh quái có một bóng trắng đúng hình, tạo một lần rồi dùng lại
var ddDangTrang=0,ddMat=null,ddTrangKho=new Map();
function ddThan(m,ve){ddDangTrang=ddTrang(m);try{ve()}finally{ddDangTrang=0}}
function ddVeAnh(img,x,y,w,h,dx,dy,dw,dh){
 if(ddDangTrang<1){ctx.drawImage(img,x,y,w,h,dx,dy,dw,dh);if(!ddDangTrang)return}
 var o=ddTrangKho.get(img),k=x+","+y+","+w,c;if(!o){o={};ddTrangKho.set(img,o)}c=o[k];
 if(!c){c=o[k]=document.createElement("canvas");c.width=Math.ceil(w);c.height=Math.ceil(h);var g=c.getContext("2d");g.drawImage(img,x,y,w,h,0,0,w,h);g.globalCompositeOperation="source-in";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height)}
 var al=ctx.globalAlpha;ctx.globalAlpha=al*ddDangTrang;ctx.drawImage(c,0,0,w,h,dx,dy,dw,dh);ctx.globalAlpha=al;
}
// Quái vẽ bằng nét: vẽ ra canvas ẩn quanh gốc tọa độ hiện hành (rong: nửa bề ngang, tren, duoi: px) rồi tô trắng
function ddThanVe(m,rong,tren,duoi,ve){
 var ro=ddTrang(m);if(ro<1){ve();if(!ro)return}
 var c=ctx,t=c.getTransform(),k=Math.sqrt(t.a*t.a+t.b*t.b),w=Math.ceil(rong*2*k),h=Math.ceil((tren+duoi)*k),X=Math.round(t.e-rong*k),Y=Math.round(t.f-tren*k);
 if(!ddMat)ddMat=document.createElement("canvas");if(ddMat.width<w)ddMat.width=w;if(ddMat.height<h)ddMat.height=h;
 var g=ddMat.getContext("2d");g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,ddMat.width,ddMat.height);g.setTransform(t.a,t.b,t.c,t.d,t.e-X,t.f-Y);
 ctx=g;try{ve()}finally{ctx=c}g.restore();
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#fff";g.fillRect(0,0,ddMat.width,ddMat.height);g.restore();
 c.save();c.setTransform(1,0,0,1,0,0);c.shadowBlur=0;c.globalAlpha*=ro;c.drawImage(ddMat,0,0,w,h,X,Y,w,h);c.restore();
}
// Thanh máu, chữ trên đầu và vệt báo đòn được gom lại, vẽ sau vệt chém để không bị che
var ddChuCho=[];
function ddTren(ve){ddChuCho.push([ctx.getTransform(),ctx.globalAlpha,ve])}
function ddVeTren(){
 var ds=ddChuCho;ddChuCho=[];if(!ds.length)return;
 ctx.fillText=function(t,x,y){this.save();this.lineWidth=3;this.lineJoin="round";this.strokeStyle="#1b1216";this.strokeText(t,x,y);this.restore();CanvasRenderingContext2D.prototype.fillText.call(this,t,x,y)}; // chữ sáng nằm trên vệt trắng: thêm viền tối cho đọc được
 try{ds.forEach(function(o){ctx.save();ctx.setTransform(o[0]);ctx.globalAlpha=o[1];o[2]();ctx.restore()})}finally{delete ctx.fillText}
}
// Vẽ vệt chém rồi tới lớp chữ. base: mặt đất trên màn hình
function ddLop(base){
 var y=base+player.y-420;ddVe(ctx,player.x+player.w/2,y+DD_DAT,player.ground?y+player.h:null,D);ddVeTren();
}
var ddNoi="";
function ddCapNhat(dt){ // cuối update, sau khi mọi thứ đã di chuyển
 var noi=currentMap+(pb?":"+pb.tang:"");if(noi!==ddNoi){ddNoi=noi;ddXoa()}
 if(player.dead||player.skillCast)ddHuy();
 if(ddS&&ddS.sau<0&&ddS.t<95)ddS.h=(player.face||1)<0?-1:1; // logic đánh theo hướng mặt lúc trúng: còn lấy đà mà quay người thì đòn quay theo
 ddTick(dt,player.x+player.w/2,player.y+DD_DAT);ddNuongDan(D,4);
}
// ===== HẾT đòn đánh thường =====

