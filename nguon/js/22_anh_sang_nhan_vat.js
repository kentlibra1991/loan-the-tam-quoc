// ===== Ánh sáng, bóng đổ và lớp hạt theo danh hiệu (v6.24). Chỉ là phần VẼ, không đụng logic hay chỉ số =====
// Hình gốc và Du Hiệp giữ nguyên. Từ Nghĩa Sĩ (bậc 2) trở lên, bậc càng cao càng rõ.
// chinh: ánh sáng chính · vien: viền sáng phía sau · nen: sáng nền · ben: 1 là nguồn sáng bên phải map · hat: loại hạt
var AS_BAC=[0,0,.75,.85,.9,.95,1,1]; // độ mạnh theo bậc danh hiệu 0–7
var AS_MAP={
 PEACH_VILLAGE:{chinh:[.72,.66,.52],vien:[.55,.62,.6],nen:[.66,.7,.8],ben:1,hat:"hoa"},
 BINH_AN_VILLAGE:{chinh:[.72,.66,.52],vien:[.55,.62,.6],nen:[.66,.7,.8],ben:1,hat:"hoa"},
 ZHUO_COMMANDERY:{chinh:[.7,.7,.62],vien:[.52,.62,.64],nen:[.67,.71,.76],ben:1,hat:"bui"},
 BLACKWIND_DUNGEON:{chinh:[.6,.7,.8],vien:[.5,.82,.9],nen:[.62,.66,.74],ben:-1,hat:"tim"},
 GUANDU_BATTLE:{chinh:[1.05,.7,.42],vien:[1,.56,.22],nen:[.6,.57,.66],ben:1,hat:"lua"},
 RED_CLIFFS:{chinh:[1.05,.66,.4],vien:[1,.5,.2],nen:[.58,.58,.7],ben:-1,hat:"lua"},
 PB_KHAN_VANG:{chinh:[.95,.75,.42],vien:[1,.75,.3],nen:[.6,.6,.7],ben:1,hat:"lua"},
 PB_LAC_DUONG:{chinh:[1.05,.68,.4],vien:[1,.52,.22],nen:[.6,.56,.64],ben:1,hat:"lua"},
 PB_VAN_DOC:{chinh:[.62,.85,.55],vien:[.45,1,.5],nen:[.62,.68,.66],ben:-1,hat:"doc"},
 PB_TAN_LANG:{chinh:[.9,.76,.5],vien:[.45,.85,.95],nen:[.6,.62,.7],ben:1,hat:"vang"}
};
var AS_HAT={hoa:["#ffc2d6","#ff9dbd",14,16],bui:["#ffe9b8","#d9b878",10,5],tim:["#d9b8ff","#8f5cff",6,-9],lua:["#ffd98a","#ff7a2a",12,-24],doc:["#c9ff9a","#4fd06a",6,-10],vang:["#fff0b0","#e2b04a",7,-6]}; // màu lõi, màu rìa, trôi ngang, rơi (âm là bay lên)
var AS_CO=.75,asKho=null,asAnh={},asVet=[];
function asBac(){var m=uiPrefs.sang===false?"":skinMa();for(var i=0;i<DANH_HIEU.length;i++)if(DANH_HIEU[i].ma===m)return AS_BAC[i+1]?i+1:0;return 0}
function asMoi(){return AS_MAP[map().id]||AS_MAP.ZHUO_COMMANDERY}
function asDuBo(){return !!(hacLongActive()||pheDu()||boAura())} // đủ bộ đã có hào quang riêng: bớt quầng sáng và hạt của danh hiệu
function asMo(a,w,h,r){ // làm mờ hộp hai lượt
 var b=new Float32Array(a.length),n=2*r+1,x,y,s,l;
 for(l=0;l<2;l++){
  for(y=0;y<h;y++){s=0;for(x=-r;x<w+r;x++){if(x+r<w)s+=a[y*w+x+r]||0;if(x-r-1>=0)s-=a[y*w+x-r-1];if(x>=0&&x<w)b[y*w+x]=s/n}}
  for(x=0;x<w;x++){s=0;for(y=-r;y<h+r;y++){if(y+r<h&&y+r>=0)s+=b[(y+r)*w+x];if(y-r-1>=0)s-=b[(y-r-1)*w+x];if(y>=0&&y<h)a[y*w+x]=s/n}}
 }
 return a;
}
function asNuong(o,S,x,y,ben,luc){ // tô sáng một khung; ben theo khung quay phải
 var s=o.s,w=Math.round(s.cw*AS_CO),h=Math.round(s.ch*AS_CO),c=document.createElement("canvas");c.width=w;c.height=h;
 var g=c.getContext("2d",{willReadFrequently:true});g.imageSmoothingQuality="high";g.drawImage(o.anh,x*s.cw,y*s.ch,s.cw,s.ch,0,0,w,h);
 var D=g.getImageData(0,0,w,h),d=D.data,n=w*h,A=new Float32Array(n),L=new Float32Array(n),i,p,q,tren=h,duoi=0;
 for(i=0,p=0;i<n;i++,p+=4){A[i]=d[p+3]/255;L[i]=(d[p]+d[p+1]+d[p+2])/765*A[i];if(A[i]>.2){q=(i/w)|0;if(q<tren)tren=q;duoi=q}}
 var a=asMo(A.slice(),w,h,2),b=asMo(A.slice(),w,h,5),e=asMo(A.slice(),w,h,9),m=asMo(A.slice(),w,h,1);asMo(L,w,h,1);
 var H=new Float32Array(n);for(i=0;i<n;i++)H[i]=AS_CO*((9*Math.sqrt(a[i])+14*Math.sqrt(b[i])+16*Math.sqrt(e[i]))*A[i]+7*L[i]);
 var K=S.chinh,V=S.vien,N=S.nen,cao=Math.max(1,duoi-tren),mat=ben<0?.4:.95; // viền rơi vào phía mặt thì nhạt lại cho rõ mặt
 for(var v=1;v<h-1;v++){
  var t=Math.min(1,Math.max(0,(v-tren)/cao)),ao=1-.36*Math.pow(t,1.6);
  for(var u=1;u<w-1;u++){
   i=v*w+u;if(A[i]<.02)continue;p=i*4;
   var nx=(H[i-1]-H[i+1])/2,ny=(H[i-w]-H[i+w])/2,dl=Math.max(0,(nx*.62*ben-ny*.55+.616)/Math.sqrt(nx*nx+ny*ny+1.21)); // sáng từ trên, chếch về phía ben
   var du=Math.pow(Math.min(1,dl),1.15),lum=(d[p]+d[p+1]+d[p+2])/765,loe=Math.max(0,lum-.5)*Math.pow(Math.min(1,dl),4)*1.1*luc;
   var sau=m[Math.max(0,v-2)*w+Math.min(w-1,Math.max(0,u-3*ben))]; // điểm lệch ra phía sau và lên trên mà trống thì đây là mép sáng viền
   var r=Math.max(0,A[i]-sau)*Math.min(1,Math.max(0,1.15-t*.7))*mat*luc;
   for(var k=0;k<3;k++)d[p+k]=Math.min(255,d[p+k]*(1+(N[k]*ao+K[k]*du-1)*luc)+(loe*K[k]+r*V[k])*255);
  }
 }
 g.putImageData(D,0,0);return c;
}
function asBongNho(o,x,y){ // bóng: hình thu nhỏ tô đen, phóng to lại thì tự mềm
 var s=o.s,c=document.createElement("canvas");c.width=Math.round(s.cw*.13);c.height=Math.round(s.ch*.13);var g=c.getContext("2d");g.imageSmoothingQuality="high";
 g.drawImage(o.anh,x*s.cw,y*s.ch,s.cw,s.ch,0,0,c.width,c.height);g.globalCompositeOperation="source-in";g.fillStyle="#070b14";g.fillRect(0,0,c.width,c.height);return c;
}
// Mỗi lần vẽ nướng một khung, xong cả bộ mới thay để hình không nhấp nháy; đang đổi map thì dùng tạm ánh sáng cũ
function asBo(){
 var bac=asBac(),o=bac?skinDung():null;if(!o){if(asKho)asBoDi();return null}
 var S=asMoi(),K=asKho;
 if(!K||K.o!==o)K=asKho={o:o,S:null,k:null,moi:null};
 if(!K.cu)K.cu=new Map();if(K.S!==S&&K.cu.has(S)){K.S=S;K.k=K.cu.get(S);K.moi=null;K.cu.delete(S);K.cu.set(S,K.k)}
 if(K.S!==S&&(!K.moi||K.moi.S!==S)){
  K.moi={S:S,k:{},viec:[]};var so={idle:4,run:6,attack:6,hit:2,death:5,skill:6};if(TM){so.trieu=6;so.bo=6;so.luot=4}
  [1,-1].forEach(function(b){Object.keys(so).forEach(function(t){for(var i=0;i<so[t];i++)K.moi.viec.push([i,SKIN_HANG[t],b])})});
 }
 var M=K.moi;
 if(M&&!(performance.now()<M.nghi)){var v=M.viec.shift(),luc=performance.now();
  try{M.k[v[0]+","+v[1]+","+v[2]]=asNuong(o,S,v[0],v[1],v[2],AS_BAC[bac]);if(v[2]>0)M.k["b"+v[0]+","+v[1]]=asBongNho(o,v[0],v[1])}catch(e){hlLog("ánh sáng nhân vật",e);uiPrefs.sang=false;asKho=null;return null}
  if(!M.viec.length){K.S=S;K.k=M.k;K.moi=null;K.cu.set(S,M.k);if(K.cu.size>3)K.cu.delete(K.cu.keys().next().value)}
  var xong=performance.now();M.nghi=xong+Math.min(250,(xong-luc)*4);
 }
 return K.k?K:null;
}
function asBoDi(){asKho=null;asVet=[]}
function asKhung(o,h){var K=asKho;if(!K||K.o!==o||!K.k)return null;return K.k[h.col+","+SKIN_HANG[h.dt]+","+(K.S.ben*(h.face<0?-1:1))]||null}
function asTron(mau){ // đốm tròn mềm, tạo một lần cho mỗi màu
 if(asAnh[mau])return asAnh[mau];var c=asAnh[mau]=document.createElement("canvas");c.width=c.height=64;var g=c.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);
 q.addColorStop(0,"rgba("+mau+",1)");q.addColorStop(.45,"rgba("+mau+",.42)");q.addColorStop(1,"rgba("+mau+",0)");g.fillStyle=q;g.fillRect(0,0,64,64);return c;
}
// Bóng, quầng sáng chân và tàn ảnh, vẽ trước nhân vật. Trả false thì vẽ bóng bầu dục như cũ
function asSau(x,y,now,moving,air,attackP){
 var K=asBo();if(!K)return false;
 var bac=asBac(),h=heroKhung(player,now,moving,air,attackP),s=K.o.s,k=SKIN_CAO/s.cao,b=K.k["b"+h.col+","+SKIN_HANG[h.dt]],ben=K.S.ben,X=x+16,chan=player.y+player.h,dat=420,nho=false;
 map().platforms.forEach(function(f){var t=420+f.y;if(X>f.x-6&&X<f.x+f.w+6&&t>=chan-4&&t<dat){dat=t;nho=true}});
 var cach=Math.max(0,dat-chan),Y=y+player.h+cach,mo=Math.max(.2,1-cach/200),du=asDuBo(),V=K.S.vien.map(function(v){return Math.round(v*255)}).join(",");
 ctx.save();ctx.imageSmoothingEnabled=true;
 if(b){ctx.save();ctx.globalAlpha=.52*mo;ctx.translate(X,Y);ctx.transform(h.face<0?-1:1,0,ben*(nho?.16:.42),nho?-.1:-.24,0,0);ctx.drawImage(b,-s.chanX*k,-s.chanY*k,s.cw*k,s.ch*k);ctx.restore()} // bục hẹp thì bóng ngắn, không tràn ra khoảng không
 ctx.globalAlpha=.5*mo;ctx.drawImage(asTron("7,11,20"),X-27,Y-6,54,12);
 if(bac>=5&&!du&&!player.dead){
  ctx.globalCompositeOperation="lighter";var sang=K.S.hat==="hoa"||K.S.hat==="bui"?.35:1;ctx.globalAlpha=.34*mo*sang;ctx.drawImage(asTron(V),X-46,Y-9,92,20);
  if(bac>=7){ctx.globalAlpha=(.3+.05*Math.sin(now/700))*sang;ctx.drawImage(asTron(V),X-52,y-52,104,112)}
  ctx.globalCompositeOperation="source-over";
 }
 // tàn ảnh khi né, lướt và nhát chém thứ ba
 var T=ddNguoi(player,moving||air),nhanh=bac>=3&&!player.dead&&(player.dodgeTime>0||player.dash||(player.attackStage===3&&player.atk>0&&!player.skillCast)),a=asVet[asVet.length-1],img=asKhung(K.o,h);
 if(nhanh&&img&&(!a||now-a.t>32))asVet.push({x:X+(T?T.dx:0),y:y+player.h,t:now,f:h.face,a:img});
 asVet=asVet.filter(function(q){return now-q.t<170&&now>=q.t});
 asVet.forEach(function(q){if(q.t===now)return;ctx.save();ctx.globalAlpha=.3*(1-(now-q.t)/170);ctx.translate(q.x,q.y);ctx.scale(q.f<0?-.98:.98,1);ctx.drawImage(q.a,-s.chanX*k,1-s.chanY*k,s.cw*k,s.ch*k);ctx.restore()});
 ctx.restore();return true;
}
function asHinhHat(loai){
 var c=asAnh["h"+loai];if(c)return c;var M=AS_HAT[loai];c=asAnh["h"+loai]=document.createElement("canvas");c.width=c.height=24;var g=c.getContext("2d");
 if(loai==="hoa"){g.translate(12,12);g.fillStyle=M[1];g.beginPath();g.ellipse(0,0,9,5.4,0,0,Math.PI*2);g.fill();g.fillStyle=M[0];g.beginPath();g.ellipse(-1.5,-1.2,6.4,3.2,0,0,Math.PI*2);g.fill()}
 else{var q=g.createRadialGradient(12,12,0,12,12,12);q.addColorStop(0,"#fff");q.addColorStop(.25,M[0]);q.addColorStop(.5,M[1]+"aa");q.addColorStop(1,M[1]+"00");g.fillStyle=q;g.fillRect(0,0,24,24)}
 return c;
}
function asMoHat(loai){var n="m"+loai,c=asAnh[n];if(c)return c;c=asAnh[n]=document.createElement("canvas");c.width=c.height=7;var g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(asHinhHat(loai),1,1,5,5);return c} // hạt gần ống kính: thu nhỏ rồi phóng to cho nhòe
// Hạt sau lưng nhỏ và trôi chậm theo camera, hạt phía trước to, nhòe và trôi nhanh. Vị trí tính theo thời gian nên không cần lưu
function asHat(truoc){
 var bac=asBac();if(!bac||player.dead)return;if(asDuBo())bac=Math.min(bac,2);
 var loai=asMoi().hat,M=AS_HAT[loai],t=performance.now()/1000,n=truoc?Math.max(0,bac-2):6+bac*2,A=truoc?asMoHat(loai):asHinhHat(loai),R=W+120,C=H*.8;
 ctx.save();ctx.imageSmoothingEnabled=true;if(!truoc)ctx.translate(camera,0);if(loai!=="hoa"&&!truoc)ctx.globalCompositeOperation="lighter";
 for(var i=0;i<n;i++){
  var a=((i+1)*.618034+(truoc?.37:0))%1,b=((i+1)*.754878)%1,c=((i+1)*.569840)%1,toc=(truoc?2.2:.7)*(.6+c),co=truoc?20+c*18:loai==="hoa"?5+c*4:4+c*5;
  var px=((a*R+t*M[2]*toc-camera*(truoc?1.35:.45))%R+R)%R-60,q=((b+t*M[3]*toc/C)%1+1)%1,py=H*.06+q*C+Math.sin(t*(.7+c)+i)*7;
  ctx.globalAlpha=Math.sin(q*Math.PI)*(truoc?.34:.8);
  if(loai==="hoa"){ctx.save();ctx.translate(px,py);ctx.rotate(t*(.5+c)+i);ctx.scale(1,.55+.45*Math.sin(t*1.7+i*2));ctx.drawImage(A,-co/2,-co/2,co,co);ctx.restore()}
  else ctx.drawImage(A,px-co/2,py-co/2,co,co);
 }
 ctx.restore();
}
// ===== HẾT ánh sáng nhân vật =====

