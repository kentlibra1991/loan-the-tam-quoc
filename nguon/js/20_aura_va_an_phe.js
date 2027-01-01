// ----- B7. AURA PHE (v5.96, thay bản ảnh v5.91): đủ 6 món cùng phe, vẽ bằng code. Chỉ là hình, tháo một món là tắt ngay -----
var PHE_AURA={wei:"Gió Sói",shu:"Lông Hạc",wu:"Triều Dâng"},PHE_MA={wei:"nguy",shu:"thuc",wu:"ngo"},PHE_CAO=.15; // PHE_CAO: giây hiện vệt cào
// Bộ trong bảng BO đang có aura, null nếu không. Mỗi lúc chỉ một aura, aura của bộ được ưu tiên hơn aura phe.
function boAura(){return boCount("vodanh",3)>=6?"vodanh":hacLongActive()?"haclong":boCount("thietve")>=6?"thietve":boCount("thaibinh",3)>=6?"thaibinh":tlDu()?"tayluong":klDu()?"kylan":thDu()?"tanhoang":ctDu()?"chutuoc":null}
function pheDu(){var s=equippedFactionSet();return s&&s.count>=6&&!boAura()?s.id:null}
// Aura đang hiện: từ 4 món là bản nhạt, đủ 6 món là đầy đủ
var PHE_NHAT={mon:4,dam:.4};
function pheHien(){var s=equippedFactionSet();return s&&s.count>=PHE_NHAT.mon&&!boAura()?s.id:null}
function pheCapThap(){return Math.min.apply(null,Object.keys(equipment).map(function(k){return enhancementLevel(equipment[k])}))} // món cường hóa thấp nhất
function pheDam(cap){return cap>=12?1:cap>=9?.85:cap>=6?.65:.45}
// Aura đủ 6 món cùng phe. phe: "nguy" | "thuc" | "ngo". Vẽ hoàn toàn bằng code, không cần ảnh.
// st = {dam: độ đậm 0..1, danh: số giây từ lúc ra đòn (null là không đánh), chay: đang chạy trên đất, face: 1 hoặc -1, max: cả 6 món +12}
function phChop(t,i){return Math.max(0,1-Math.abs((t+i)%3-.25)/.25)} // chớp nhẹ 3 giây một lần
function phGio(ctx,x,base,t,st,truoc){ // Ngụy: hai sợi gió bạc sát chân
 ctx.lineCap="butt";
 for(var i=0;i<2;i++){
  var rx=23-i*5,ry=5-i,cy=base-5-i*9,g=(t/1.6+i*.5)*6.2832,sang=st.max?phChop(t,i*1.5):0;
  for(var k=0;k<26;k++){
   var q=g-k*.1,q2=q-.104;if((Math.sin(q)>=0)!==truoc)continue;
   var f=k/26,d=Math.sin(Math.min(1,(k+1)/5)*1.571)*(1-f),n=function(a){return Math.sin(a*2+t*2)*1.3};
   ctx.strokeStyle=k<9?"#f4f9ff":"#a9c4de";ctx.globalAlpha=st.dam*d*(truoc?.95:.55);ctx.lineWidth=.45+(1.15+sang*.6)*d;
   ctx.beginPath();ctx.moveTo(x+Math.cos(q)*rx,cy+Math.sin(q)*ry+n(q));ctx.lineTo(x+Math.cos(q2)*rx,cy+Math.sin(q2)*ry+n(q2));ctx.stroke();
  }
 }
}
function phLong(ctx,x,y,co,a,ngh,sang){ // một chiếc lông hạc cao khoảng 16 đơn vị: trắng, mảnh, cong, viền xanh rất nhạt
 ctx.save();ctx.translate(x,y);ctx.rotate(ngh);ctx.scale(co,co);ctx.globalAlpha=a;
 function than(){ctx.beginPath();ctx.moveTo(-.3,4.6);ctx.quadraticCurveTo(-3,2.4,-2.6,-1.6);ctx.quadraticCurveTo(-1.6,-7,4.6,-9.6);ctx.quadraticCurveTo(4.9,-5,3,-1.7);ctx.lineTo(1.5,-1.3);ctx.lineTo(2.4,-.3);ctx.quadraticCurveTo(1.9,1.4,1.3,2.2);ctx.lineTo(.4,2.1);ctx.lineTo(.8,3.2);ctx.quadraticCurveTo(.4,4.2,-.3,4.6);ctx.closePath()}
 than();var m=ctx.createLinearGradient(-3,0,4,-2);m.addColorStop(0,"#ffffff");m.addColorStop(.5,"#fffdf3");m.addColorStop(1,"#dfe6d6");
 ctx.fillStyle=m;ctx.fill();ctx.strokeStyle="#8dbb7c";ctx.lineWidth=.5;ctx.stroke();
 ctx.strokeStyle="#fffdf3";ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(-.4,4.2);ctx.quadraticCurveTo(-2.4,4.6,-2.6,6);ctx.moveTo(-.4,4.6);ctx.quadraticCurveTo(1.2,5,1.5,6.2);ctx.stroke();
 ctx.strokeStyle="#c3cdb4";ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(3.4,-8);ctx.quadraticCurveTo(-.4,-2.5,-.5,4.4);ctx.stroke();
 ctx.strokeStyle="#f3ecd2";ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-.5,4.2);ctx.quadraticCurveTo(-.5,6.6,.2,8.4);ctx.stroke();
 if(sang>0){than();ctx.globalCompositeOperation="lighter";ctx.globalAlpha=a*sang*.5;ctx.fillStyle="#c8f0b4";ctx.fill()}
 ctx.restore();
}
function phLongVong(ctx,x,base,t,st,truoc){ // Thục: ba lông hạc quanh hông, xòe ra khi đánh
 var e=st.danh!=null&&st.danh<.45?Math.sin(st.danh/.45*3.1416):0;
 for(var i=0;i<3;i++){
  var g=t*6.2832/4+i*2.0944,s=Math.sin(g),c=Math.cos(g);if((s>=0)!==truoc)continue;
  phLong(ctx,x+c*(22+9*e),base-36+s*5.5+Math.sin(t*1.9+i*2)*2-4*e,.88+.14*s,st.dam*(s<0?.65:1),c*(.45+.65*e)+Math.sin(t*1.5+i)*.14,st.max?phChop(t,i):0);
 }
}
function phSong(ctx,x,base,t,st,truoc){ // Ngô: hai gợn sóng dẹt dưới chân
 var a0=truoc?0:3.1416,i,k;
 for(i=0;i<2;i++){
  var p=(t/1.8+i*.5)%1,r=13+15*(1-Math.pow(1-p,1.6)),a=st.dam*Math.min(1,p/.12)*Math.pow(1-p,.8)*(truoc?1:.6);
  [["#e8863c",2.1,.55],["#fff0d2",.95,1]].forEach(function(v){
   ctx.strokeStyle=v[0];ctx.lineWidth=v[1]*(1-.35*p);ctx.globalAlpha=a*v[2];ctx.beginPath();
   for(k=0;k<=48;k++){var q=a0+k/48*3.1416,h=(1-Math.cos(q*8+i*2))*.75*(1-p);ctx[k?"lineTo":"moveTo"](x+Math.cos(q)*r,base-1+Math.sin(q)*r*.22-h)}
   ctx.stroke()});
 }
 if(truoc&&st.max){var c=phChop(t,0);if(c>0){ctx.globalAlpha=st.dam*c*.5;ctx.strokeStyle="#fff6e2";ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,base-1,27,6,0,.4,2.74);ctx.stroke()}}
 if(truoc&&st.chay)for(i=0;i<5;i++){ // giọt nước bắn về phía sau khi chạy
  var u=(t/.55+i*.2)%1,vx=8+(i*7%5)*2.6,gx=x-st.face*(5+vx*u*1.5),gy=base-2-(13+(i*3%4)*2.5)*4*u*(1-u)*.8;
  ctx.globalAlpha=st.dam*(1-u*u);ctx.fillStyle="#e8863c";ctx.beginPath();ctx.arc(gx,gy,1.35,0,6.2832);ctx.fill();
  ctx.fillStyle="#fff0d2";ctx.beginPath();ctx.arc(gx-.2,gy-.3,.8,0,6.2832);ctx.fill();
 }
}
function phVe(ctx,phe,x,base,now,st,truoc){
 var f={nguy:phGio,thuc:phLongVong,ngo:phSong}[phe];if(!f)return;
 ctx.save();ctx.lineCap=ctx.lineJoin="round";f(ctx,x,base,now/1000,st,truoc);ctx.restore();
}
function phSetSau(ctx,phe,x,base,now,st){phVe(ctx,phe,x,base,now,st,false)}  // gọi TRƯỚC khi vẽ người
function phSetTruoc(ctx,phe,x,base,now,st){phVe(ctx,phe,x,base,now,st,true)} // gọi SAU khi vẽ người
function phCao(ctx,x,y,face,p,dam){ // Ngụy đánh trúng: ba vệt cào bạc ở mục tiêu, p đi từ 0 tới 1 trong 0,15 giây
 if(p<0||p>=1)return;
 ctx.save();ctx.translate(x,y);ctx.scale(face,1);ctx.globalAlpha=dam*(p<.5?1:2-2*p);
 var L=Math.min(1,p/.45);
 for(var i=0;i<3;i++){
  ctx.save();ctx.translate((i-1)*6.5,(i-1)*1.5);ctx.beginPath();ctx.rect(-14,-13,28,26*L);ctx.clip();
  ctx.beginPath();ctx.moveTo(5,-11);ctx.quadraticCurveTo(2.6,1,-5,11);ctx.quadraticCurveTo(-.6,1,5,-11);ctx.closePath();
  ctx.strokeStyle="#7fa6cc";ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle="#f7fbff";ctx.fill();ctx.restore();
 }
 ctx.restore();
}
function drawPheAura(x,y,front){
 var id=!player.dead&&pheHien(),du=!!pheDu();if(!id||id==="wu"&&!player.ground)return; // Ngô: đang nhảy hoặc leo thang thì không có gợn sóng
 var cap=du?pheCapThap():0,d=gioChoi-player.danhLuc,st={dam:du?pheDam(cap):PHE_NHAT.dam,danh:d<.45?d:null,chay:player.ground&&Math.abs(player.vx)>40,face:player.face||1,max:cap>=12};
 (front?phSetTruoc:phSetSau)(ctx,PHE_MA[id],x+player.w/2,y+player.h,performance.now(),st);
}
// Gọi khi ra một nhát mới. Đánh liên tiếp thì lông hạc xòe tiếp từ chỗ đang xòe, không giật về đầu.
function pheRaDon(){var d=gioChoi-player.danhLuc;player.danhLuc=gioChoi-(d<.45?Math.min(d,.45-d):0)}
// Ngụy: vệt cào bạc ở chỗ đòn đánh thường trúng, tối đa 3 mục tiêu mỗi nhát (n: thứ tự mục tiêu).
function pheTrungDon(o,n){if(n<=3&&pheDu()==="wei")vfx("pheCao",o.x+o.w/2,o.y+o.h/2,PHE_CAO,{face:player.attackFacing||player.face||1,dam:pheDam(pheCapThap())})}
// ----- ẤN PHE (v6.20): đủ 6 món cùng phe, mỗi đòn trúng gắn một ấn, đủ ba ấn thì nổ theo phe. Hình ở PHE_TRANH, PHE_VE -----
// so: số ấn · giu: giây ấn còn lại sau đòn cuối · cho: giây giữa hai lần nổ · tu: giây tụ trước khi nổ
var PHE_AN={so:3,giu:5,cho:2.5,tu:.2,mau:{wei:"#cfe4ff",shu:"#c8f0b4",wu:"#a9f3f0"},rgb:{wei:"140,190,255",shu:"150,230,120",wu:"70,205,215"},
 wei:{ten:"Nanh Sói",he:1.2,tim:110},             // tim: mục tiêu gục trước khi ngoạm thì tìm con gần nhất trong tầm này
 shu:{ten:"Hạc Vũ",he:.8,r:120,hoi:.01},          // r: bán kính nổ · hoi: phần HP tối đa được hồi
 wu:{ten:"Sóng Dâng",he:.8,dai:210,toc:470,cham:2} // dai, toc: quãng đường và tốc độ sóng (px, px/giây) · cham: giây làm chậm, Tinh Anh một nửa, boss không bị
};
var phCho=0,phNo=null,phDs=[],phSongDs=[];
function phAnMo(id){var A=PHE_AN[id],k=pct(A.he)+" Công";return A.ten+": mỗi đòn trúng gắn một ấn lên mục tiêu, đủ "+PHE_AN.so+" ấn thì "+(id==="wei"?"đầu sói gió ngoạm mục tiêu đó, gây "+k:id==="shu"?"lông hạc nổ quanh mục tiêu, gây "+k+" và hồi "+pct(A.hoi)+" HP tối đa":"sóng quét về phía trước, gây "+k+" và làm chậm "+A.cham+" giây")+". Mỗi "+String(PHE_AN.cho).replace(".",",")+" giây tối đa một lần."}
function phConDo(o){return o.hp>0&&(o===boss||mobs.indexOf(o)>=0||eliteAdds.indexOf(o)>=0)}
function phXoa(){phNo=null;phDs=[];phSongDs=[]} // đổi map, hồi sinh
function phTrung(o){
 var id=pheDu();if(!id||!(o.hp>0))return;if(!(o.phT>gioChoi)||o.phId!==id)o.phAn=0;var cu=o.phAn||0;
 o.phId=id;o.phAn=Math.min(PHE_AN.so,cu+1);o.phT=gioChoi+PHE_AN.giu;if(o.phAn>cu)o.phMoi=gioChoi;if(phDs.indexOf(o)<0)phDs.push(o);
 if(o.phAn>=PHE_AN.so&&phCho<=0&&!phNo)phNo={id:id,o:o,t:PHE_AN.tu,moi:1,f:player.attackFacing||player.face||1,x:o.x+o.w/2,y:o.y+o.h/2,chan:o.y+o.h};
}
function phDon(t,id){ // một lần sát thương của ấn. Không qua hitSkillTarget nên không tự gắn thêm ấn
 if(!targetAlive(t))return;var o=t.ref,A=PHE_AN[id],d=finalHitDamage(attackDamage()*A.he,false,t.kind==="boss"),cu=stNguon;stNguon=A.ten;
 try{
  if(t.kind==="mob")d=anTuNhanDon(o,d);floatDamage(t.x,o.y-30,d,PHE_AN.mau[id]);
  if(t.kind==="boss")damageBoss(d);else{if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;o.hitFlash=.18;
   if(t.kind==="mob"){if(o.hp<=0)handleMobKill(o,A.ten);else if(A.cham&&!o.laBoss&&!o.vat)o.slowT=Math.max(o.slowT||0,A.cham*(tinhAnh(o)?.5:1))}}
 }finally{stNguon=cu}
}
function phTick(dt){
 if(phCho>0)phCho-=dt;var id=pheDu();
 phDs=phDs.filter(function(o){return phConDo(o)&&o.phAn>0&&o.phT>gioChoi&&o.phId===id});
 phSongDs=phSongDs.filter(function(s){
  s.di=Math.min(PHE_AN.wu.dai,s.di+PHE_AN.wu.toc*dt);s.t+=dt;
  if(!player.dead&&s.t<PHE_AN.wu.dai/PHE_AN.wu.toc+.28)skillTargets().forEach(function(t){var q=(t.x-s.x)*s.f;if(s.da.indexOf(t.ref)<0&&q>=-50&&q-t.ref.w/2<=s.di&&Math.abs(t.y-s.y)<95){s.da.push(t.ref);phDon(t,"wu")}});
  return s.t<PHE_AN.wu.dai/PHE_AN.wu.toc+PHE_VE.duoi});
 var n=phNo;if(!n)return;if(player.dead||id!==n.id){phNo=null;return}
 if(n.moi){n.moi=0;
  if(n.id==="wei"){
   if(!phConDo(n.o)){var g=skillTargets().filter(function(t){return Math.abs(t.x-n.x)<PHE_AN.wei.tim&&Math.abs(t.y-n.y)<90}).sort(function(a,b){return Math.abs(a.x-n.x)-Math.abs(b.x-n.x)})[0];if(!g){phNo=null;return}n.o=g.ref}
   vfx("phSoi",n.o.x+n.o.w/2,n.o.y+n.o.h/2,PHE_VE.soi,{face:n.f,o:n.o,dam:.8+.2*pheDam(pheCapThap())});
  }else if(n.id==="shu")vfx("phHac",n.x,n.y,PHE_VE.hac,{face:1,o:n.o,chan:n.chan-n.y,dam:.8+.2*pheDam(pheCapThap())})}
 if(phConDo(n.o)){n.x=n.o.x+n.o.w/2;n.y=n.o.y+n.o.h/2;n.chan=n.o.y+n.o.h}
 if((n.t-=dt)>0)return;
 phNo=null;n.o.phAn=0;phCho=PHE_AN.cho;shakePower=Math.max(shakePower,3);playSfx("skill");
 var ds=skillTargets(),sang=.8+.2*pheDam(pheCapThap());
 if(n.id==="wei")ds.filter(function(t){return t.ref===n.o}).forEach(function(t){phDon(t,"wei")});
 else if(n.id==="shu"){
  ds.filter(function(t){return Math.abs(t.x-n.x)<=PHE_AN.shu.r&&Math.abs(t.y-n.y)<120}).forEach(function(t){phDon(t,"shu")});
  healPlayer(player.maxHp*PHE_AN.shu.hoi,true);updateHpUI();
 }else phSongDs.push({x:n.x,y:n.y,chan:n.chan,f:n.f,di:0,t:0,da:[],dam:sang});
}
var PHE_TRANH={"wei": {"w": 340, "h": 347, "src": "@@anh/PHE_TRANH/wei_src.webp@@"}, "shu": {"w": 340, "h": 340, "src": "@@anh/PHE_TRANH/shu_src.webp@@"}, "wu": {"w": 340, "h": 340, "chan": [311, 313], "src": "@@anh/PHE_TRANH/wu_src.webp@@"}, "an": {"wei": {"w": 60, "h": 96, "src": "@@anh/PHE_TRANH/an_wei_src.webp@@"}, "shu": {"w": 61, "h": 96, "src": "@@anh/PHE_TRANH/an_shu_src.webp@@"}, "wu": {"w": 62, "h": 96, "src": "@@anh/PHE_TRANH/an_wu_src.webp@@"}}};
// ----- TRANH CỦA ẤN PHE (v6.22): ba vụ nổ 6 khung và ba hình ấn. Chỉ là hình, sát thương ở PHE_AN -----
// soi, hac: giây của cả hoạt cảnh, đòn trúng ở giây PHE_AN.tu · duoi: giây sóng tan sau khi chạy hết đường · cao: cỡ vẽ của một ô (px)
var PHE_VE={soi:.92,hac:1.05,duoi:.42,cao:{wei:158,shu:216,wu:172},an:18};
var PHE_TRANH_IMG={},phAnImg={};
["wei","shu","wu"].forEach(function(p){PHE_TRANH_IMG[p]=newImg(PHE_TRANH[p].src);phAnImg[p]=newImg(PHE_TRANH.an[p].src)});
function phKhung(p,i,co,tx,ty,a){ // khung i, một ô rộng co px, điểm (tx,ty) của ô (0..1) nằm ở gốc
 var im=PHE_TRANH_IMG[p],T=PHE_TRANH[p],h=co*T.h/T.w;if(a<=0||!im.complete||!im.naturalWidth)return;
 ctx.globalAlpha=Math.min(1,a);ctx.drawImage(im,i*T.w,0,T.w,T.h,-tx*co,-ty*h,co,h);
}
function phHinhAn(id,c,z,moi){ // một ấn. c: đã thắp · moi: 1..0 vừa gắn, lóe sáng
 var im=phAnImg[id],T=PHE_TRANH.an[id],h=PHE_VE.an*z,w=h*T.w/T.h;if(!im.complete||!im.naturalWidth)return;
 if(c)ctx.drawImage(im,-w/2,-h/2,w,h);
 else{var m=klGiu("phmo"+id,T.w,T.h,function(g){g.drawImage(im,0,0,T.w,T.h);g.globalCompositeOperation="source-atop";g.fillStyle="rgba(14,18,30,.72)";g.fillRect(0,0,T.w,T.h)});ctx.globalAlpha=.6;ctx.drawImage(m,-w/2,-h/2,w,h);ctx.globalAlpha=1}
 if(c&&moi>0)klQuang(0,0,16,16,"255,255,255",moi*.9);
}
function phVeAn(base){
 var t=performance.now()/1000,i;
 phDs.forEach(function(o){
  if(!phConDo(o)||!o.phAn)return;var id=o.phId,dang=phNo&&phNo.o===o,k=dang?klMem(1-phNo.t/PHE_AN.tu):0,moi=Math.max(0,1-(gioChoi-(o.phMoi||0))/.22),
   x=o.x+o.w/2,y=base+o.y-420-(o.pb&&PB_QUAI[o.loai]?Math.max(0,PB_QUAI[o.loai].cao*(o.to||1)-o.h):o.cao?0:18)-43;
  ctx.save();ctx.translate(x,y+Math.sin(t*3)*1.2);ctx.shadowBlur=0;ctx.globalAlpha=1;
  klQuang(0,0,17+o.phAn*4+k*18,12+o.phAn*2+k*14,PHE_AN.rgb[id],.16+.12*o.phAn+k*.5);
  for(i=0;i<PHE_AN.so;i++){var c=i<o.phAn,m=c&&i===o.phAn-1?moi:0;ctx.save();ctx.globalAlpha=1-k*.5;ctx.translate((i-1)*14*(1-k*.7),Math.abs(i-1)*1.6);phHinhAn(id,c,1+m*.6+k*.35,m);ctx.restore()}
  ctx.restore();
 });
 phSongDs.forEach(function(s){phVeSong(s,base)});
}
// --- Ngụy: đầu sói gió lao tới rồi ngoạm. p: 0..1. Gốc ở mục tiêu, quay mặt về bên phải. MUI: chỗ mũi sói trong từng khung
var PHE_MUI=[[.77,.63],[.845,.61],[.86,.55],[.755,.555],[.83,.56],[.83,.56]];
function phVeSoi(f,p){
 if(f.o&&phConDo(f.o)){f.x=f.o.x+f.o.w/2;f.y=f.o.y+f.o.h/2}
 var c=PHE_AN.tu/PHE_VE.soi,q=(p-c)/(1-c),i=p<c*.3?0:p<c*.62?1:p<c?2:q<.4?3:q<.68?4:5,toi=klMem(p/c),co=PHE_VE.cao.wei*(p<c?.86+.14*toi:1),x=18-74*(1-toi)+(q>0?5*Math.min(1,q*7):0),m;
 ctx.save();ctx.shadowBlur=0;ctx.translate(x,-10);
 function ve(j,a){m=PHE_MUI[j];phKhung("wei",j,co,m[0],m[1],a*f.dam)}
 if(i<4||q<0)ve(i,i?1:Math.min(1,p/(c*.15)));else ve(i,i===5?1-klMem((q-.72)/.28):1);
 if(i===3&&q>.3)ve(4,(q-.3)*8);if(i===4&&q>.56)ve(5,(q-.56)*8);
 if(q>=0&&q<.25){ctx.globalAlpha=1;klQuang(-8,14,46*(1+q*3),36*(1+q*3),"225,240,255",(1-q*4)*f.dam)}
 ctx.restore();
}
// --- Thục: hạc tiên tụ sáng, xòe cánh đúng lúc nổ, lông tỏa ra. Vòng dưới đất là tầm nổ
function phVeHac(f,p){
 if(f.o&&phConDo(f.o)&&p<PHE_AN.tu/PHE_VE.hac){f.x=f.o.x+f.o.w/2;f.y=f.o.y+f.o.h/2}
 var c=PHE_AN.tu/PHE_VE.hac,q=(p-c)/(1-c),i=p<c*.5?0:p<c?1:q<.1?2:q<.52?3:q<.74?4:5,R=PHE_AN.shu.r,m=q>0?1-Math.pow(1-Math.min(1,q*2.6),3):0,co=PHE_VE.cao.shu*(q>0?.94+.06*m+(q>.5?(q-.5)*.24:0):.8+.14*p/c);
 ctx.save();ctx.shadowBlur=0;
 if(q>0){var tan=1-klMem((q-.3)/.5);ctx.globalAlpha=1;klQuang(0,f.chan,R*m,24*m,PHE_AN.rgb.shu,.6*tan*f.dam);ctx.globalAlpha=tan*f.dam*.8;ctx.strokeStyle="#dcffe9";ctx.lineWidth=2.6*(1-q)+.5;ctx.beginPath();ctx.ellipse(0,f.chan,R*m,15*m,0,0,6.284);ctx.stroke()}
 ctx.translate(0,-22-(q>0?10*q:0));
 function ve(j,a){phKhung("shu",j,co,.5,.5,a*f.dam)}
 ve(i,i===5?1-klMem((q-.8)/.2):i===0?Math.min(1,p/(c*.2)):1);
 if(i===3&&q>.44)ve(4,(q-.44)*12);if(i===4&&q>.64)ve(5,(q-.64)*10);
 if(q>=0&&q<.22){ctx.globalAlpha=1;klQuang(0,8,60*(1+q*3),52*(1+q*3),"240,255,245",(1-q*4.5)*f.dam)}
 ctx.restore();
}
// --- Ngô: sóng đầu rồng chạy sát đất từ mục tiêu về phía trước, tới cuối đường thì đổ xuống
function phVeSong(s,base){
 var W=PHE_AN.wu,het=W.dai/W.toc,d=(s.t-het)/PHE_VE.duoi,i=s.t<.06?0:s.t<.13?1:d<0?2+Math.floor((s.t-.13)/.11)%2:d<.45?4:5,co=PHE_VE.cao.wu,T=PHE_TRANH.wu;
 ctx.save();ctx.shadowBlur=0;ctx.translate(s.x+s.f*s.di,base+s.chan-420+2);ctx.scale(s.f,1);
 function ve(j,a){phKhung("wu",j,co,.66,T.chan[j<3?0:1]/T.h,a*s.dam)}
 klQuang(-14,-6,88,16,PHE_AN.rgb.wu,.5*(1-Math.max(0,d)));
 ve(i,i===5?1-klMem((d-.6)/.4):Math.min(1,s.t/.04));if(i===4&&d>.3)ve(5,(d-.3)*6);
 ctx.restore();
}
// ----- AURA HỔ THÉP của bộ Thiết Vệ (v5.96): vẽ bằng code, chỉ là hình -----
// Aura "Hổ Thép" của bộ Thiết Vệ. Vẽ hoàn toàn bằng code, không cần ảnh.
// st = {dam: độ đậm 0..1, khien: số giây từ lúc khiên bật (null là không có), cho: đang chờ hồi, max: cả 6 món +12}
var TV_CO={cao:36,rx:23,ry:5.5,vong:5.2,ho:46};
var tvHoAnh=null;
function tvHo(){ // vẽ mặt hổ một lần vào canvas phụ
 if(tvHoAnh)return tvHoAnh;
 var c=document.createElement("canvas");c.width=c.height=300;var g=c.getContext("2d");
 g.translate(150,150);g.scale(2.7,2.7);g.lineJoin=g.lineCap="round";
 var vien="M0-33C9-35 17-34 23-30Q28-46 38-42 45-34 38-20C43-8 42 4 37 11L42 18 32 18 34 27 24 25C18 36 9 40 0 40",
 net=["M29-31Q33-38 37-35 39-30 35-24","M4-3L5.5 9","M0 21L0 25Q8 31 18 22"],
 dac=["M5-9L29-20 31-13 10-3Z","M0 13L8 10 6 17 0 21Z","M8 27.5L11.5 37 15 25Z","M39-6L28-2 38-1Z","M39 4L27 6 37 9Z","M34 14L26 13 32 18Z","M0-29.5L11-28 10-25.5 0-26.5Z","M0-22.5L8-21.5 7-19 0-19.5Z","M0-15.5L9-14.5 8-12 0-12.5Z","M0-29L1.6-29 1.6-13 0-13Z"];
 function doi(f){g.save();f();g.scale(-1,1);f();g.restore()}
 g.shadowColor="#4f8fc8";g.shadowBlur=14;
 doi(function(){g.fillStyle="rgba(24,46,74,.62)";g.fill(new Path2D(vien+"Z"))});
 var m=g.createLinearGradient(0,-40,0,40);m.addColorStop(0,"#ffffff");m.addColorStop(.5,"#cfe4f6");m.addColorStop(1,"#7fa9cf");
 g.shadowBlur=9;
 doi(function(){g.strokeStyle=m;g.lineWidth=2.6;g.stroke(new Path2D(vien));g.lineWidth=1.7;net.forEach(function(p){g.stroke(new Path2D(p))});g.fillStyle=m;dac.forEach(function(p){g.fill(new Path2D(p))});});
 doi(function(){g.shadowColor="#9fd4ff";g.shadowBlur=16;g.fillStyle="#ffffff";g.fill(new Path2D("M10 1Q18-8 28-8 23 3 10 1Z"))});
 return tvHoAnh=c;
}
function tvManh(ctx,x,y,co,a,sang,ngh){ // một mảnh thép hình khiên nhỏ
 ctx.save();ctx.translate(x,y);ctx.rotate(ngh);ctx.scale(co,co);ctx.globalAlpha*=a;
 ctx.beginPath();ctx.moveTo(0,-5.4);ctx.lineTo(3.8,-3.6);ctx.lineTo(3.3,2);ctx.lineTo(0,5.8);ctx.lineTo(-3.3,2);ctx.lineTo(-3.8,-3.6);ctx.closePath();
 ctx.fillStyle="#2f5f8f";ctx.fill();
 ctx.beginPath();ctx.moveTo(0,-5.4);ctx.lineTo(-3.8,-3.6);ctx.lineTo(-3.3,2);ctx.lineTo(0,5.8);ctx.closePath();ctx.fillStyle="#8fbbe0";ctx.fill();
 ctx.beginPath();ctx.moveTo(0,-5.4);ctx.lineTo(3.8,-3.6);ctx.lineTo(3.3,2);ctx.lineTo(0,5.8);ctx.lineTo(-3.3,2);ctx.lineTo(-3.8,-3.6);ctx.closePath();
 ctx.strokeStyle="#dcefff";ctx.lineWidth=.8;ctx.stroke();
 if(sang>0){ctx.globalAlpha*=sang;ctx.globalCompositeOperation="lighter";ctx.strokeStyle="#fff";ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-7,-2);ctx.lineTo(7,-2);ctx.moveTo(0,-9);ctx.lineTo(0,5);ctx.stroke()}
 ctx.restore();
}
function tvVong(ctx,x,base,now,st,truoc){
 var t=now/1000,kh=st.khien!=null,e=kh?Math.min(1,st.khien/.25):0;e=e*e*(3-2*e);
 var rx=TV_CO.rx-7*e,ry=TV_CO.ry-1.5*e,cy=base-TV_CO.cao,a=st.dam*(st.cho&&!kh?.3:1),i,k;
 ctx.save();ctx.lineCap="round";
 for(i=0;i<3;i++){
  var g=t*6.2832/TV_CO.vong+i*2.0944;
  for(k=1;k<=9;k++){var q=g-k*.075;if((Math.sin(q)>=0)!==truoc)continue; // vệt thép mảnh theo sau
   ctx.globalAlpha=a*.5*(1-k/10);ctx.strokeStyle="#a9cdec";ctx.lineWidth=1.1*(1-k/14);
   ctx.beginPath();ctx.moveTo(x+Math.cos(q)*rx,cy+Math.sin(q)*ry);ctx.lineTo(x+Math.cos(q-.075)*rx,cy+Math.sin(q-.075)*ry);ctx.stroke()}
  if((Math.sin(g)>=0)!==truoc)continue;
  var s=Math.sin(g),lo=st.max&&!st.cho?Math.max(0,1-Math.abs((t+i*1.333)%4-.2)/.2):0;
  ctx.globalAlpha=1;tvManh(ctx,x+Math.cos(g)*rx,cy+s*ry+Math.sin(t*2+i)*.8,(.8+.16*s)*(1+.25*e),a*(s<0?.65:1),lo,Math.cos(g)*.22);
 }
 ctx.restore();
}
function tvSetSau(ctx,x,base,now,st){tvVong(ctx,x,base,now,st,false)}   // gọi TRƯỚC khi vẽ người
function tvSetTruoc(ctx,x,base,now,st){                                  // gọi SAU khi vẽ người
 tvVong(ctx,x,base,now,st,true);
 if(st.khien!=null&&st.khien<.55){
  var p=st.khien/.55,a=p<.18?p/.18:p<.5?1:1-(p-.5)/.5,c=TV_CO.ho*(.82+.26*(1-Math.pow(1-p,3)));
  ctx.save();ctx.globalAlpha=a*.85*Math.max(.6,st.dam);ctx.drawImage(tvHo(),x-c/2,base-42-c/2,c,c);ctx.restore();
 }
}
// Khiên của bộ không có hạn giờ, chỉ hết khi vỡ. giapCd đếm ngược từ TV_KHIEN.cd đúng lúc khiên bật.
function tvVeQuan(x,y,front){
 if(player.dead||boAura()!=="thietve")return;
 var cap=pheCapThap(),bat=player.giapHp>0,st={dam:pheDam(cap),khien:bat?TV_KHIEN.cd-(player.giapCd||0):null,cho:!bat&&player.giapCd>0,max:cap>=12};
 (front?tvSetTruoc:tvSetSau)(ctx,x+player.w/2,y+player.h,performance.now(),st);
}
