// ----- C4C. MỸ NỮ ĐỒNG HÀNH (v5.78) -----
// Không gây sát thương, không bị quái nhắm, không chết. Chỉ buff, đưa bình và đi mua thuốc.
var MY_NU={
 dieu_thuyen:{ten:"Điêu Thuyền",hieu:"Bế Nguyệt",lv:20,gia:20000,dk:{quaiMap2:100},cong:.05,hoiHp:.005,h:78,mau:"#ff9d8f",ky:"Bế Nguyệt Vũ",
  mo:"mê hoặc quái trong 220px 2,5 giây (boss chỉ đánh chậm lại 15%), hồi cho bạn 10% HP",
  loi:{chieuMo:"Loạn thế này, thiếp nguyện theo chàng.",hetVang:"Ngân lượng đã cạn, chàng ơi...",yeu:"Chàng cẩn thận!",hoangKim:"Bảo vật này thật xứng với chàng.",tuiDay:"Hành trang đã đầy rồi, chàng ạ."}},
 tieu_kieu:{ten:"Tiểu Kiều",hieu:"Giang Đông Khuynh Thành",lv:30,gia:40000,dk:{boss:3},tocDanh:.05,hoiMp:.005,h:74,mau:"#7fe8cf",ky:"Gió Xuân",
  mo:"tốc đánh và tốc chạy của bạn +15% trong 8 giây",
  loi:{chieuMo:"Đi theo chàng chắc là vui lắm đây!",hetVang:"Hết tiền rồi! Lo đi kiếm vàng đi!",yeu:"Này, đừng có gục đấy!",hoangKim:"Oa, lấp lánh quá!",tuiDay:"Túi nặng quá, bán bớt đi!"}}
};
var MY_NU_CAP=[null, // buff: cộng thêm vào cong hoặc tocDanh · tui: số bình mỗi loại · di: giây đi mua · cho: hồi tuyệt kỹ
 {buff:0,tui:10,di:20,cho:45},
 {buff:.005,tui:12,di:18,cho:43,vang:20000,da:10,lv:30},
 {buff:.01,tui:14,di:16,cho:41,vang:50000,da:20,lv:40},
 {buff:.015,tui:16,di:14,cho:39,vang:120000,da:40,lv:50},
 {buff:.02,tui:20,di:12,cho:36,vang:250000,da:80,lv:60}];
// hoi: hồi chiêu bình sau khi nàng đưa · nhip: giây mỗi lần hồi buff · me/cham: mê hoặc và phần chậm của boss · gio: Gió Xuân · thieu: còn từ mức này thì đi mua · itNhat: số bình tối thiểu phải mua được
var MY_NU_CB={hoi:15,nhip:5,tamMe:220,me:2.5,cham:.15,hoiKy:.10,tamGio:300,gio:8,tangGio:.15,thieu:2,itNhat:3,nhac:60,noiCach:20,noi:2.5,xa:500,lac:1.2,hat:40,bayBinh:.35,ky:.6};
var TOC_DANH_MAX=1.6; // giới hạn tốc đánh; đồ mạnh nhất hiện có khoảng 1,12, cộng nàng và Gió Xuân vẫn dưới mức này
var myNu=myNuMoi(),mn=null,mnCd={},mnHat=[],mnNhac=0,mnNoiCd=0,mnYeu=false,mnXet=0,mnBinh="",mnDanh=false; // chỉ myNu được lưu; mn: nàng đang mang, mn.vang: số giây còn đi vắng
function myNuMoi(){return {cap:{},mang:null,hp:0,mp:0,tang:0,nguongHp:40,nguongMp:20,tuMua:1,giuVang:5000,hien:1,aura:1,coVu:1,tab:"tuong"}}
function docMyNu(d){
 var s=d&&d.myNu&&typeof d.myNu==="object"?d.myNu:{},c=s.cap&&typeof s.cap==="object"?s.cap:{},m=myNuMoi();
 function so(v,min,max,macDinh){return typeof v==="number"&&Number.isFinite(v)?Math.max(min,Math.min(max,Math.floor(v))):macDinh}
 Object.keys(MY_NU).forEach(function(k){var v=so(c[k],0,MY_NU_CAP.length-1,0);if(v>0)m.cap[k]=v});
 m.mang=typeof s.mang==="string"&&m.cap.hasOwnProperty(s.mang)?s.mang:null;
 m.hp=so(s.hp,0,20,0);m.mp=so(s.mp,0,20,0);m.tang=s.tang||Object.keys(m.cap).length?1:0;
 m.nguongHp=so(s.nguongHp,20,80,40);m.nguongMp=so(s.nguongMp,10,60,20);m.giuVang=so(s.giuVang,0,1e12,5000);
 m.tuMua=s.tuMua===0?0:1;m.hien=s.hien===0?0:1;m.aura=s.aura===0?0:1;m.coVu=s.coVu===0?0:1;m.tab=s.tab==="mynu"||s.tab==="hoangkim"?s.tab:"tuong";
 myNu=m;mn=null;mnCd={};mnxHuy();
}
// ----- MỸ NHÂN: BAY ĐI, RƠI VỀ, AURA, CỔ VŨ -----
// Khối này không tự đụng vào save, vàng, bình thuốc hay vị trí quái. Mọi hình vẽ lấy gốc tọa độ ở chân nàng.
var MNX_BAY=4,MNX_CAO=150,MNX_CO_VU=[45,90];
var MNX_MAU={dieu_thuyen:{sang:"255,190,120",vien:"255,226,150",hoa:["#ff9db5","#ffd0dc","#fff1d0"]},
 tieu_kieu:{sang:"120,235,190",vien:"190,255,225",hoa:["#bff5d8","#fff3a8","#ffffff"]}};
var MNX_LOI={
 dieu_thuyen:{di:["Chàng cố cầm cự, thiếp về ngay!","Thuốc sắp cạn, thiếp đi lấy cho chàng."],
  ve:["Thiếp đã về, chàng có sao không?","Để chàng đợi lâu rồi, thuốc đây ạ."],
  coVu:["Chàng thật là mạnh mẽ!","Có chàng ở đây, thiếp chẳng sợ gì.","Đường kiếm của chàng đẹp quá!","Anh hùng thiên hạ, thiếp chỉ thấy có chàng.","Chàng đánh hăng quá, nhớ giữ sức nhé.","Thiếp múa một khúc cổ vũ chàng!","Bọn chúng sao là đối thủ của chàng.","Được theo chàng là phúc của thiếp."],
  boss:["Hạ được cả tướng địch, chàng giỏi quá!"],lenCap:["Chàng lại mạnh hơn rồi!"]},
 tieu_kieu:{di:["Hết thuốc rồi! Chờ ta một chút nhé!","Ta bay đi mua thuốc đây, đừng gục nha!"],
  ve:["Ta về rồi! Có nhớ ta không?","Tránh ra nào, ta rơi xuống đây!"],
  coVu:["Chàng thật là mạnh mẽ!","Oa, chém thêm nhát nữa đi!","Đẹp trai ghê, à không, đánh hay ghê!","Cố lên, cố lên!","Mấy tên này yếu xìu à!","Có ta quạt mát, chàng cứ đánh thỏa thích!","Hihi, chúng sợ chàng rồi kìa!","Đánh xong nhớ mua kẹo cho ta nhé!"],
  boss:["Boss gì mà yếu thế, chàng đỉnh quá!"],lenCap:["Lên cấp rồi! Khao ta đi!"]}};
var mnx={luc:0,vang:0,tong:0,map:null,anDi:false,x:0,y:0,cao:MNX_CAO,noi:null,cho:60,danh:99,gan:[],kho:{}};

// Pha tính thẳng từ đồng hồ đi vắng có sẵn: "di" | "an" | "ve" | "" (đang ở cạnh)
function mnxPha(){if(!(mnx.vang>0))return "";if(mnx.vang<=MNX_BAY)return "ve";return mnx.tong-mnx.vang<MNX_BAY&&!mnx.anDi?"di":"an"}
function mnxBatDau(ma,tong,x,y,map){mnx.tong=mnx.vang=Math.max(tong,MNX_BAY*2);mnx.x=x;mnx.y=y;mnx.map=map;mnx.anDi=false;mnxNoi(mnxChon(ma,"di"),3,3.4);return mnx.vang}
// Gọi mỗi khung hình khi đang đi vắng. o={ma,map,guc,px,py,cho}; cho() trả {x,y} chỗ đứng hợp lệ cạnh người chơi.
// Trả về số giây còn lại; bằng 0 nghĩa là vừa chạm đất, lúc đó mới mua bình và trừ vàng.
function mnxDem(dt,o){
 var cu=mnx.vang,moi=Math.max(0,cu-dt),q;
 if(o.map!==mnx.map){ // đổi map giữa chừng
  if(mnxPha()==="di")mnx.anDi=true;
  mnx.map=o.map;q=o.cho();mnx.x=q.x;mnx.y=q.y;
 }
 if(cu>MNX_BAY&&moi<=MNX_BAY){
  if(o.guc){mnx.vang=MNX_BAY+.001;return mnx.vang} // người chơi đang gục: đợi hồi sinh
  if(Math.abs(o.px-mnx.x)>350||Math.abs(o.py-mnx.y)>120){q=o.cho();mnx.x=q.x;mnx.y=q.y}
  moi=MNX_BAY;mnxNoi(mnxChon(o.ma,"ve"),3,3.4);
 }
 mnx.vang=moi;return moi;
}
function mnxHuy(){mnx.vang=0;mnx.anDi=false;mnx.noi=null}

// ----- Lời thoại. Ưu tiên: 3 đi/về, 2 lời nhắc cũ, 1 cổ vũ -----
function mnxChon(ma,loai){
 var a=(MNX_LOI[ma]||MNX_LOI.dieu_thuyen)[loai],b=a.filter(function(c){return mnx.gan.indexOf(c)<0});
 var c=(b.length?b:a)[Math.floor(Math.random()*(b.length||a.length))];
 mnx.gan.push(c);if(mnx.gan.length>4)mnx.gan.shift();return c}
function mnxNoi(cau,uu,giay){if(mnx.noi&&mnx.noi.uu>uu)return false;mnx.noi={cau:cau,uu:uu,t:giay||2.5,g:giay||2.5};return true}
// Gọi mỗi khung hình. danhNhau=true ở khung hình người chơi vừa đánh trúng quái.
function mnxTick(dt,ma,danhNhau,batCoVu){
 mnx.luc+=dt;mnx.danh=danhNhau?0:mnx.danh+dt;
 if(mnx.noi&&(mnx.noi.t-=dt)<=0)mnx.noi=null;
 if(!batCoVu||mnxPha()||mnx.danh>6)return;
 if((mnx.cho-=dt)<=0&&!mnx.noi){mnxNoi(mnxChon(ma,"coVu"),1,2.8);mnx.cho=MNX_CO_VU[0]+Math.random()*(MNX_CO_VU[1]-MNX_CO_VU[0])}
}

// ----- Vẽ -----
function mnxMem(a){a=Math.max(0,Math.min(1,a));return a*a*(3-2*a)}
function mnxSang(ma){ // quầng sáng vẽ sẵn một lần, không tạo gradient mỗi khung hình
 if(mnx.kho[ma])return mnx.kho[ma];
 var c=document.createElement("canvas"),g,k=c.getContext("2d"),m=MNX_MAU[ma]||MNX_MAU.dieu_thuyen;c.width=c.height=128;
 g=k.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,"rgba("+m.sang+",.75)");g.addColorStop(.45,"rgba("+m.sang+",.28)");g.addColorStop(1,"rgba("+m.sang+",0)");
 k.fillStyle=g;k.fillRect(0,0,128,128);return mnx.kho[ma]=c}
function mnxCot(ma){ // cột sáng vẽ sẵn, mờ dần về đỉnh
 var q="cot_"+ma;if(mnx.kho[q])return mnx.kho[q];
 var c=document.createElement("canvas"),k=c.getContext("2d"),m=MNX_MAU[ma]||MNX_MAU.dieu_thuyen,g;c.width=68;c.height=256;
 g=k.createLinearGradient(0,0,68,0);g.addColorStop(0,"rgba("+m.sang+",0)");g.addColorStop(.5,"rgba("+m.vien+",.5)");g.addColorStop(1,"rgba("+m.sang+",0)");k.fillStyle=g;k.fillRect(0,0,68,256);
 k.globalCompositeOperation="destination-in";g=k.createLinearGradient(0,0,0,256);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.4,"#000");k.fillStyle=g;k.fillRect(0,0,68,256);return mnx.kho[q]=c}
function mnxCanh(x,y,r,xoay,mau){ctx.save();ctx.translate(x,y);ctx.rotate(xoay);ctx.fillStyle=mau;ctx.beginPath();ctx.ellipse(0,0,r,r*.5,0,0,7);ctx.fill();ctx.restore()}
function mnxVong(ma,r,a,xoay){ // vòng phép dẹt nằm ngang
 var m=MNX_MAU[ma]||MNX_MAU.dieu_thuyen;ctx.save();ctx.scale(1,.3);ctx.rotate(xoay);ctx.strokeStyle="rgba("+m.vien+","+a+")";
 ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(0,0,r*.72,0,7);ctx.stroke();ctx.restore()}
// Aura khi nàng đứng cạnh. a: độ đậm 0..1. Vẽ TRƯỚC khi vẽ nàng.
function mnxAura(ma,a){
 var t=mnx.luc,m=MNX_MAU[ma]||MNX_MAU.dieu_thuyen,nhip=1+.06*Math.sin(t*2),i,p,g;
 ctx.save();ctx.globalAlpha*=a;ctx.globalCompositeOperation="lighter";
 ctx.globalAlpha*=.55;ctx.drawImage(mnxSang(ma),-58*nhip,-98*nhip,116*nhip,116*nhip);ctx.globalAlpha/=.55;
 ctx.globalCompositeOperation="source-over";mnxVong(ma,34*nhip,.6,t*.5);
 if(ma==="tieu_kieu"){ctx.strokeStyle="rgba("+m.vien+",.5)";ctx.lineWidth=2;for(i=0;i<2;i++){g=t*1.6+i*3.14;ctx.beginPath();ctx.ellipse(0,-34-i*18,34,10,0,g,g+1.7);ctx.stroke()}}
 else{ctx.strokeStyle="rgba("+m.vien+",.7)";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-58,30,-2.5,.9);ctx.stroke()}
 for(i=0;i<8;i++){p=(t*.22+i/8)%1;g=t*.9+i*2.4;ctx.globalAlpha=a*Math.sin(p*3.14)*.9;mnxCanh(Math.cos(g)*(24+10*p),-8-p*84,3.4,g,m.hoa[i%3])}
 ctx.restore()}
// Vẽ cảnh bay đi hoặc rơi về, gốc ở (mnx.x,mnx.y). ve(quay): vẽ nàng, chân ở gốc tọa độ; quay=0..1 lặp để chọn khung múa, -1 là đứng.
function mnxVeBay(ma,ve){
 var ph=mnxPha();if(ph!=="di"&&ph!=="ve")return;
 var m=MNX_MAU[ma]||MNX_MAU.dieu_thuyen,t=ph==="di"?mnx.tong-mnx.vang:MNX_BAY-mnx.vang,H=mnx.cao,h,a,cot,quay=-1,co=1,i,p,g;
 if(ph==="di"){ // 0-.3 nhún, .3-1 bật lên, 1-3.3 xoay giữa trời, 3.3-4 tan vào cột sáng
  h=H*mnxMem((t-.3)/.7);a=1-mnxMem((t-3.3)/.6);cot=mnxMem((t-.9)/.7)*(1-mnxMem((t-3.5)/.5));
  if(t<.3)co=1-.14*Math.sin(t/.3*3.14);if(t>=1)quay=(t*1.3)%1;h+=t>1?4*Math.sin(t*4):0;if(t>3.3)h+=40*mnxMem((t-3.3)/.7);
 }else{ // 0-.7 cột sáng mở, .5-1.1 hiện ra trên cao, 1.1-3.5 rơi chậm, 3.5-4 chạm đất
  a=mnxMem((t-.5)/.6);cot=mnxMem(t/.6)*(1-mnxMem((t-3)/.8));h=H*(1-mnxMem((t-1.1)/2.4));
  if(t<3.3)quay=(t*.8)%1;if(t>3.5)co=1-.12*Math.sin((t-3.5)/.5*3.14);
 }
 ctx.save();
 if(cot>0){ctx.save();ctx.globalCompositeOperation="lighter";
  ctx.globalAlpha=cot;ctx.drawImage(mnxCot(ma),-34,-H-130,68,H+130);ctx.restore();
  mnxVong(ma,52,.9*cot,t*1.8);ctx.save();ctx.translate(0,-h+4);mnxVong(ma,38,.8*cot,-t*2.4);ctx.restore()}
 for(i=0;i<22;i++){p=(t*.55+i/22)%1;if(ph==="ve")p=1-p;g=i*2.4+t*2.6;ctx.globalAlpha=Math.sin(p*3.14)*Math.max(cot,.25*a);mnxCanh(Math.cos(g)*(22+26*Math.sin(p*3.14)),-p*(H+70),4,g*1.5,m.hoa[i%3])}
 if(a>0){ctx.globalAlpha=a;ctx.translate(0,-h);ctx.save();ctx.globalCompositeOperation="lighter";ctx.drawImage(mnxSang(ma),-62,-102,124,124);ctx.restore();ctx.scale(2-co,co);ve(quay)}
 ctx.restore();
 mnx.dinh=h}
// Bong bóng thoại. dinh: khoảng cách từ chân tới đỉnh đầu; trai, phai, tren: mép màn hình tính theo gốc tọa độ hiện tại; tren(trái,phải): mép dưới của bảng đang nằm trên khoảng đó.
function mnxVeNoi(dinh,trai,phai,tren){
 var n=mnx.noi;if(!n)return;
 ctx.save();ctx.font="600 13px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.textBaseline="middle";
 var tu=n.cau.split(" "),d=[""],i,w=0,H,x,y;
 for(i=0;i<tu.length;i++){var th=(d[d.length-1]+" "+tu[i]).trim();if(ctx.measureText(th).width>168&&d[d.length-1])d.push(tu[i]);else d[d.length-1]=th}
 for(i=0;i<d.length;i++)w=Math.max(w,ctx.measureText(d[i]).width);
 w+=20;H=d.length*17+12;x=Math.max(trai+w/2+4,Math.min(phai-w/2-4,0));y=-dinh-14-H;if(n.canh||y<tren(x-w/2,x+w/2)+4){n.canh=n.canh||(trai+phai>0?1:-1);x=Math.max(trai+w/2+4,Math.min(phai-w/2-4,n.canh*(w/2+36)));y=Math.max(tren(x-w/2,x+w/2)+4,-dinh+4)}
 ctx.globalAlpha=Math.min(1,n.t/.3,(n.g-n.t)/.2+.05);
 ctx.fillStyle="rgba(255,250,240,.95)";ctx.strokeStyle="#b8863b";ctx.lineWidth=1.5;ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x-w/2,y,w,H,9);else ctx.rect(x-w/2,y,w,H);ctx.fill();ctx.stroke();
 if(y+H<-dinh-4){ctx.beginPath();ctx.moveTo(-5,y+H-1);ctx.lineTo(0,y+H+8);ctx.lineTo(5,y+H-1);ctx.fill()}
 ctx.fillStyle="#4a2b18";for(i=0;i<d.length;i++)ctx.fillText(d[i],x,y+6+8.5+i*17);
 ctx.restore()}
// ----- HẾT KHỐI MỸ NHÂN -----
function mnVang(){return !!mn&&mn.vang>0}
function mnCoMat(){return !!myNu.mang&&!mnVang()}
function mnCap(){return MY_NU_CAP[myNu.cap[myNu.mang]||1]}
// loai: "cong" hoặc "tocDanh". Trả 0 khi không mang ai hoặc nàng đi vắng.
function myNuBuff(loai){var v=mnCoMat()&&MY_NU[myNu.mang][loai];return v?v+mnCap().buff:0}
function mnGio(){return mnCoMat()&&mn&&mn.gio>0?MY_NU_CB.tangGio:0}
function mnDongVat(){return player.x+player.w/2}

// Lời thoại. luon: bỏ qua khoảng cách 20 giây
function mnNoi(k,luon){
 if(!mn||!myNu.mang||!luon&&(mnVang()||mnNoiCd>0))return false;
 if(!mnxNoi(MY_NU[myNu.mang].loi[k],2,MY_NU_CB.noi))return false;mnNoiCd=MY_NU_CB.noiCach;return true;
}
// Khen khi hạ boss ("boss") hoặc lên cấp ("lenCap"); chỉ khi nàng đang có mặt
function mnKhen(loai){if(mn&&mnCoMat()&&myNu.coVu)mnxNoi(mnxChon(myNu.mang,loai),2)}

// Đưa bình: hồi ngay khi ném, chung hồi chiêu với bình của người chơi
function myNuDuaBinh(k){
 if(!mnCoMat()||!mn||player.dead||binhCd>0||!(myNu[k]>0))return false;
 myNu[k]--;binhCd=MY_NU_CB.hoi;hoiBinh(k);mn.dua=MY_NU_CB.bayBinh;mn.binh=k;mn.face=Math.sign(mnDongVat()-mn.x)||mn.face;saveCharacter();return true;
}
function mnXetBinh(){
 var h=player.hp/player.maxHp*100<myNu.nguongHp;
 if(h&&myNu.hp>0)return myNuDuaBinh("hp");
 if(player.mp/maxMp()*100<myNu.nguongMp&&(!h||!binh.hp))myNuDuaBinh("mp"); // HP thấp mà người chơi còn bình HP thì không chiếm hồi chiêu bằng bình MP
}

// Đi mua thuốc
function mnNganSach(){return Math.max(0,character.gold-myNu.giuVang)}
// Tính số bình mua được: mỗi lần 1 bình cho loại đang ít hơn, tới khi đầy túi hoặc hết ngân sách.
function mnTinhMua(){
 var tui=mnCap().tui,co={hp:myNu.hp,mp:myNu.mp},con=mnNganSach(),r={hp:0,mp:0,vang:0};
 for(;;){
  var k=co.hp<=co.mp?"hp":"mp";if(co[k]>=tui)break;
  var g=BINH[k].gia();if(r.vang+g>con)break;
  co[k]++;r[k]++;r.vang+=g;
 }
 return r;
}
function mnMua(){
 var r=mnTinhMua();if(!r.vang)return null;
 character.gold-=r.vang;myNu.hp+=r.hp;myNu.mp+=r.mp;langLuu();
 var t=[];if(r.hp)t.push(r.hp+" HP");if(r.mp)t.push(r.mp+" MP");
 showToast(MY_NU[myNu.mang].ten+" mua "+t.join(", ")+": −"+vn(r.vang)+" vàng");playSfx("loot");return r;
}
function mnDuTien(){var k=myNu.hp<=myNu.mp?"hp":"mp";return mnNganSach()>=MY_NU_CB.itNhat*BINH[k].gia()}
function mnDanhBoss(){
 if(!boss||!bossMapActive()||boss.dead)return false;
 var d=Math.abs(boss.x+boss.w/2-mnDongVat()),tam=currentBossDef().tam;return d<560&&(!tam||boss.hp<boss.max||d<tam);
}
function myNuDi(){
 if(!mnCoMat()||!mn||player.dead||map().safe)return false;
 if(mn.lai)mnDat();
 mn.vang=mnxBatDau(myNu.mang,mnCap().di,mn.x,mn.y,currentMap);mn.gio=mn.ky=mn.dua=0;
 if(!myNu.hien)showToast(MY_NU[myNu.mang].ten+" đi mua thuốc");
 return true;
}
// Về tới nơi: chỗ duy nhất mua bình và trừ vàng của một chuyến đi. cho: chỗ vừa chạm đất, bỏ trống thì đứng sau lưng người chơi.
function myNuVe(cho){
 mn.vang=0;mn.hoi=0;mnDat();if(cho){mn.x=cho.x;mn.y=cho.y;mn.face=Math.sign(mnDongVat()-mn.x)||mn.face}
 if(!mnMua())showToast(MY_NU[myNu.mang].ten+" đã về, không đủ vàng mua thuốc");
}
function mnXetMua(){
 if(pb)return; // trong phó bản không đi mua thuốc, để vàng không đổi
 var tui=mnCap().tui,thieu=Math.min(myNu.hp,myNu.mp);
 if(map().safe){ // trong thôn mua ngay; gom ít nhất 3 bình hoặc đủ đầy túi để không trừ lắt nhắt
  if(langMo()||thieu>=tui&&Math.max(myNu.hp,myNu.mp)>=tui)return;
  var r=mnTinhMua(),can=Math.max(0,tui-myNu.hp)+Math.max(0,tui-myNu.mp);if(r.hp+r.mp>=Math.min(MY_NU_CB.itNhat,can))mnMua();
  return;
 }
 if(thieu>(mnDanhBoss()?0:MY_NU_CB.thieu))return;
 if(mnDuTien()){myNuDi();return}
 if(mnNhac<=0){mnNhac=MY_NU_CB.nhac;if(myNu.hien)mnNoi("hetVang");else showToast(MY_NU[myNu.mang].ten+": không đủ vàng mua thuốc")}
}
// Nút trong bảng, dùng cả khi tắt tự đi mua
function mnNhoMua(){
 if(!mnCoMat())return false;if(pb)return langBao("Trong phó bản không đi mua thuốc được");if(player.dead)return langBao("Hãy hồi sinh trước");
 var r=mnTinhMua(),tui=mnCap().tui;if(myNu.hp>=tui&&myNu.mp>=tui)return langBao("Túi thuốc đã đầy");
 if(!r.vang)return langBao("Không đủ vàng: cần chừa lại "+vn(myNu.giuVang)+" vàng");
 if(map().safe){r=mnMua();return langBao("Đã mua "+(r.hp+r.mp)+" bình · -"+vn(r.vang)+" vàng",true)}
 return myNuDi()&&langBao(MY_NU[myNu.mang].ten+" đi mua thuốc, "+mnCap().di+" giây nữa về",true);
}

// Tuyệt kỹ
function mnGan(tam){return skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-mnDongVat())<=tam+t.ref.w/2&&Math.abs(t.y-(player.y+player.h/2))<=130})}
function mnDangDanh(){return player.atk>0||player.comboWindow>0||!!player.skillCast||!!player.dash}
function mnTuyetKy(){
 var k=myNu.mang,B=MY_NU_CB,q=MY_NU[k];
 if(k==="dieu_thuyen"){
  var gan=mnGan(B.tamMe),quai=gan.filter(function(t){return t.kind!=="boss"});
  if(!(quai.length>=3||gan.length&&player.hp<player.maxHp*.5))return false;
  gan.forEach(function(t){if(t.kind!=="add")t.ref.meT=B.me}); // boss chỉ đánh chậm, vật triệu hồi không bị ảnh hưởng
  healPlayer(player.maxHp*B.hoiKy,true);updateHpUI();
 }else{
  if(!mnDangDanh()||!mnGan(B.tamGio).length)return false;
  mn.gio=B.gio;mnThem(12,mnDongVat(),player.y+24,["#8ff0d6","#d9fff3","#ffe9a8"],"gio");
 }
 mn.ky=B.ky;mnCd[k]=mnCap().cho;playSfx("skill");if(myNu.hien)floatDamage(mn.x,mn.y-q.h-14,q.ky.toUpperCase()+"!",q.mau);return true;
}

// Bước theo dùng chung cho danh tướng và mỹ nữ: vận tốc tăng giảm dần và bám theo tốc độ thật của người chơi.
// bat: xa hơn mức này mới bắt đầu chạy · dung: gần hơn mức này mới dừng. Hai mức khác nhau nên không còn chạy, dừng liên tục.
function diTheo(o,dich,dt,bat,dung){
 var pc=player.x+player.w/2,vp=dt>0&&o.px!==undefined?(pc-o.px)/dt:0;o.px=pc;if(Math.abs(vp)>420)vp=0; // bỏ qua lúc lướt, dịch chuyển
 o.vp=(o.vp||0)+(vp-(o.vp||0))*Math.min(1,dt*8);o.v=o.v||0;
 var d=dich-o.x,a=Math.abs(d),h=Math.sign(d),cung=o.vp*h>40?Math.abs(o.vp):0;
 if(!o.di&&a>bat)o.di=true;else if(o.di&&a<=dung&&!cung)o.di=false;
 var muon=o.di?h*Math.min(Math.max(270,cung*1.35),Math.max(cung?0:55,cung+(a-dung)*2.6)):0;
 o.v+=(muon-o.v)*Math.min(1,dt*(o.di?9:14));if(!o.di&&Math.abs(o.v)<10)o.v=0;
 o.x+=o.v*dt;
 var nhanh=Math.abs(o.v);o.chay=nhanh>(o.chay?18:45)?Math.sign(o.v):0;if(o.chay)o.face=o.chay;
 o.buoc=(o.buoc||0)+nhanh*dt; // khung chạy tính theo quãng đường nên chân không trượt
}
// Phía sau lưng chỉ đổi khi người chơi đã quay hẳn 0,5 giây, để đánh qua lại không kéo đệ chạy theo.
function phiaSau(o,dt){
 var f=player.face||1;if(!o.phia)o.phia=f;o.phiaT=f===o.phia?0:(o.phiaT||0)+dt;if(o.phiaT>.5){o.phia=f;o.phiaT=0}return o.phia;
}
function mnCho(){var x=Math.max(20,Math.min(map().width-20,mnDongVat()-(player.face||1)*46));return {x:x,y:floorUnder(x,player.y+player.h)}} // chỗ đứng sau lưng người chơi
function mnDat(){
 var o=mnCho();mn.x=o.x;mn.y=o.y;mn.face=player.face||1;mn.lac=0;mn.lai=false;mn.v=0;mn.di=false;mn.px=undefined;mn.phia=mn.face;
}
function mnThem(n,x,y,mau,kieu){
 if(!myNu.hien)return;
 for(var i=0;i<n&&mnHat.length<MY_NU_CB.hat;i++){var a=Math.random()*6.284,v=30+Math.random()*70,s=.6+Math.random()*.6;mnHat.push({x:x+(Math.random()-.5)*22,y:y+(Math.random()-.5)*44,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-(kieu==="gio"?10:34),g:kieu==="gio"?0:60,life:s,max:s,q:a,mau:mau[i%mau.length]})}
}
function myNuTick(dt){
 var B=MY_NU_CB,k=myNu.mang;
 for(var i in mnCd)if(mnCd[i]>0)mnCd[i]=Math.max(0,mnCd[i]-dt);
 if(mnNoiCd>0)mnNoiCd-=dt;if(mnNhac>0)mnNhac-=dt;
 mnHat=mnHat.filter(function(p){p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.q+=dt*5;return p.life>0});
 mnCapNhatO();
 if(!k){mn=null;mnxHuy();mnDanh=false;return}
 if(!mn){mn={x:0,y:0,face:1,chay:0,dua:0,ky:0,vang:0,cho:0,hoi:0,gio:0,lac:0,lai:true,binh:"hp"}}
 ["dua","ky","gio"].forEach(function(n){if(mn[n]>0)mn[n]=Math.max(0,mn[n]-dt)});mn.cho=mnCd[k]||0;
 if(mn.vang>0){
  mn.vang=mnxDem(dt,{ma:k,map:currentMap,guc:player.dead,px:mnDongVat(),py:player.y+player.h,cho:mnCho});
  if(mnxPha()==="ve")mn.face=Math.sign(mnDongVat()-mnx.x)||mn.face;
  if(!(mn.vang>0))myNuVe({x:mnx.x,y:mnx.y});
  mnxTick(dt,k,mnDanh,false);mnDanh=false;return;
 }
 mnxTick(dt,k,mnDanh,myNu.coVu!==0&&!player.dead&&!dialogOpen);mnDanh=false;
 if(mn.lai||Math.abs(mn.x-mnDongVat())>B.xa)mnDat();
 if(player.dead||dialogOpen){mn.chay=0;return}
 // đi theo, cùng cách với tuongTick
 var pc=mnDongVat(),chan=player.y+player.h;
 mn.lac=player.ground&&!player.climbing&&Math.abs(chan-mn.y)>20?mn.lac+dt:0;if(mn.lac>B.lac)mnDat();
 var sau=phiaSau(mn,dt);diTheo(mn,mn.ky>0?mn.x:pc-sau*46,dt,26,6);
 if(!mn.chay&&!(mn.dua>0))mn.face=sau;
 mn.x=Math.max(20,Math.min(map().width-20,mn.x));mn.y=Math.min(floorUnder(mn.x,mn.y),mn.y+620*dt);
 if(mn.gio>0&&Math.random()<dt*8)mnThem(1,pc,player.y+30,["#8ff0d6"],"gio");
 // buff hồi mỗi 5 giây
 mn.hoi+=dt;if(mn.hoi>=B.nhip){mn.hoi-=B.nhip;var q=MY_NU[k];if(q.hoiHp)healPlayer(player.maxHp*q.hoiHp,false);if(q.hoiMp)player.mp=Math.min(maxMp(),player.mp+maxMp()*q.hoiMp)}
 mnXetBinh();
 var yeu=player.hp<player.maxHp*.25;if(yeu&&!mnYeu)mnNoi("yeu");mnYeu=yeu;
 if(!map().safe&&!(mnCd[k]>0))mnTuyetKy();
 if((mnXet-=dt)<=0){mnXet=.5;if(myNu.tuMua)mnXetMua()}
}

// Chiêu mộ, mang theo, nâng cấp: mỗi hàm tự kiểm tra lại rồi trừ phí trong cùng một lượt
function mnTienDo(k){
 var dk=MY_NU[k].dk;return dk.quaiMap2?{chu:"Hạ quái "+MAP_TEN[2],co:Math.min(dk.quaiMap2,mapKills[2]||0),can:dk.quaiMap2}:{chu:"Hạ boss",co:Math.min(dk.boss,character.bossWins||0),can:dk.boss};
}
function mnThieuPhi(lv,vang,da){
 var t=[];if(character.level<lv)t.push("Lv."+lv);if(character.gold<vang)t.push(vn(vang-character.gold)+" vàng");if(enhancementStones<(da||0))t.push((da-enhancementStones)+" đá");return t;
}
function chieuMo(k){
 var q=MY_NU[k];if(!q||myNu.cap[k])return false;
 var t=mnThieuPhi(q.lv,q.gia),p=mnTienDo(k);if(p.co<p.can)t.push(p.chu.toLowerCase().replace("hắc phong động","Hắc Phong Động")+" "+p.co+"/"+p.can);
 if(t.length)return langBao("Còn thiếu "+t.join(" · "));
 character.gold-=q.gia;myNu.cap[k]=1;var tang="";
 if(!myNu.tang){myNu.tang=1;myNu.hp=Math.max(myNu.hp,MY_NU_CAP[1].tui);myNu.mp=Math.max(myNu.mp,MY_NU_CAP[1].tui);tang=" · tặng đầy túi thuốc"}
 if(!myNu.mang){mangMyNu(k);myNuTick(0);mnNoi("chieuMo",true)}
 langLuu();playSfx("level");return langBao(q.ten+" đã theo bạn · -"+vn(q.gia)+" vàng"+tang,true);
}
function mangMyNu(k){
 if(mnVang())return langBao(MY_NU[myNu.mang].ten+" đang đi mua thuốc, đợi nàng về đã");
 if(k&&!myNu.cap[k])return false;
 myNu.mang=k||null;mn=null;mnxHuy();mnYeu=false;langLuu();return langBao(k?MY_NU[k].ten+" sẽ theo bạn":"Nàng đã về nghỉ",true);
}
function nangMyNu(k){
 if(mnVang())return langBao(MY_NU[myNu.mang].ten+" đang đi mua thuốc, đợi nàng về đã");
 var lv=(myNu.cap[k]||0)+1,p=MY_NU_CAP[lv];if(lv<2||!p)return false;
 var t=mnThieuPhi(p.lv,p.vang,p.da);if(t.length)return langBao("Còn thiếu "+t.join(" · "));
 character.gold-=p.vang;enhancementStones-=p.da;myNu.cap[k]=lv;langLuu();playSfx("level");
 return langBao(MY_NU[k].ten+" lên cấp "+lv+" · -"+vn(p.vang)+" vàng · -"+p.da+" đá",true);
}

// ----- ẢNH MỸ NỮ (v5.78): script ghep_my_nu.py điền ảnh vào dòng dưới -----
var MY_NU_SPR={"dieu_thuyen":{"m":{"idle":[[0,0,95,156,43],[97,0,103,156,52],[202,0,114,156,73],[318,0,109,156,57]],"run":[[429,0,121,132,61],[552,0,132,132,81],[686,0,141,127,80],[829,0,133,129,76],[964,0,133,133,81],[1099,0,131,133,81]],"give":[[1232,0,120,146,55],[1354,0,104,146,55],[1460,0,110,146,55],[1572,0,131,146,54],[1705,0,144,146,53],[1851,0,151,146,53]],"skill":[[0,158,125,152,53],[127,158,128,149,62],[257,158,137,149,76],[396,158,153,146,88],[551,158,144,149,78],[697,158,111,154,44]]},"src":"@@anh/MY_NU_SPR/dieu_thuyen_src.webp@@","cd":"@@anh/MY_NU_SPR/dieu_thuyen_cd.webp@@"},"tieu_kieu":{"m":{"idle":[[0,0,82,148,39],[84,0,76,148,35],[162,0,77,148,36],[241,0,82,147,36]],"run":[[325,0,99,128,56],[426,0,98,130,54],[526,0,100,128,55],[628,0,107,127,61],[737,0,104,128,57],[843,0,99,128,53]],"give":[[944,0,83,145,44],[1029,0,80,145,41],[1111,0,94,143,50],[1207,0,96,143,46],[1305,0,105,143,64],[1412,0,114,144,54]],"skill":[[1528,0,86,143,42],[1616,0,118,140,49],[1736,0,139,138,71],[1877,0,116,142,68],[0,150,105,144,56],[107,150,133,141,64]]},"src":"@@anh/MY_NU_SPR/tieu_kieu_src.webp@@","cd":"@@anh/MY_NU_SPR/tieu_kieu_cd.webp@@"}};
Object.keys(MY_NU_SPR).forEach(function(k){var o=MY_NU_SPR[k];o.img=new Image();o.img.src=o.src});
function myNuSpr(k){var o=MY_NU_SPR[k];return o&&o.img.complete&&o.img.naturalWidth?o:null}
function veMyNuAnh(o,quay){ // gốc tọa độ ở chân nàng; quay 0..1: đang múa lúc bay, -1: đứng; mn.ky đếm lùi từ .6, mn.dua từ .35
 var now=performance.now(),a="idle",i;
 if(quay>=0){a="skill";i=Math.min(5,Math.floor(quay*6))}
 else if(mn.ky>0){a="skill";i=Math.min(5,Math.floor((1-mn.ky/.6)*6))}
 else if(mn.dua>0){a="give";i=Math.min(5,Math.floor((1-mn.dua/.35)*6))}
 else if(mn.chay){a="run";i=Math.floor((mn.buoc||0)/20)%6}
 else i=Math.floor(now/220)%4;
 var f=o.m[a][i],k=1/2;
 ctx.save();if((mn.face||1)<0)ctx.scale(-1,1);
 ctx.drawImage(o.img,f[0],f[1],f[2],f[3],-f[4]*k,-f[3]*k,f[2]*k,f[3]*k);ctx.restore();
}
// Hình vẽ tạm khi chưa có ảnh: gốc tọa độ ở chân, quay phải. o: {t: giây, chay, ky: 0..1 hoặc -1, dua: 0..1 hoặc -1}
function veNangTam(c,k,o){
 var D=k==="dieu_thuyen",A=D?"#d9372f":"#22a48e",A2=D?"#9c1f24":"#126b5e",S=D?"#fff5e8":"#fbf0d0",G="#f2c65a",T=D?"#1f1a22":"#54301f",T2=D?"#453c4d":"#7d4c31",N="#2a1a1c",da="#ffe2cb";
 var l=Math.sin(o.t*(o.chay?12:2.3)),l2=Math.cos(o.t*(o.chay?12:2.3)),sau=o.chay?9:0,i;
 function dg(ve,to,vien,day){c.beginPath();ve();if(to){c.fillStyle=to;c.fill()}if(vien){c.strokeStyle=vien;c.lineWidth=day||1.2;c.stroke()}}
 function lua(x0,y0,x1,y1,x2,y2){dg(function(){c.moveTo(x0,y0);c.quadraticCurveTo(x1,y1,x2,y2)},null,"#8f8177",4.6);dg(function(){c.moveTo(x0,y0);c.quadraticCurveTo(x1,y1,x2,y2)},null,"#ffffff",3.2)}
 function quat(x,y,g){c.save();c.translate(x,y);c.rotate(g);dg(function(){c.moveTo(0,0);c.lineTo(0,-5)},null,"#7a4a22",2);dg(function(){c.arc(0,-11,6.6,0,6.284)},"#fff3cf",N,1.1);dg(function(){c.arc(0,-11,4.6,0,6.284)},null,G,1);dg(function(){c.arc(0,-11,1.8,0,6.284)},"#e2574a");c.restore()}
 c.save();c.lineCap=c.lineJoin="round";
 c.translate(0,-(o.chay?Math.abs(l)*3:0));if(o.chay)c.rotate(.07);
 if(o.ky>=0){var q=Math.cos(o.ky*12.566);c.scale((q<0?-1:1)*Math.max(.35,Math.abs(q)),1)}
 // dải lụa và tay áo phía sau
 if(D){lua(-4,-49,-19-sau,-47+l*4,-21-sau*1.4,-22+l2*5);if(o.ky>=0){c.save();c.globalAlpha*=.9;dg(function(){c.ellipse(0,-34,27,11,0,0,6.284)},null,"#ffffff",3);c.restore()}}
 else quat(-9,-33,-.7-l*.12-(o.ky>=0?.9:0));
 // giày và váy
 dg(function(){c.ellipse(-3-l*(o.chay?6:0),-1.8,4.2,2.2,0,0,6.284)},A2,N,1);dg(function(){c.ellipse(5+l*(o.chay?6:0),-1.8,4.2,2.2,0,0,6.284)},A2,N,1);
 dg(function(){c.moveTo(-5,-39);c.bezierCurveTo(-8,-26,-13-sau,-14,-15-sau+l,-3);c.quadraticCurveTo(0,1.5,14+l,-3);c.bezierCurveTo(11,-15,7,-27,5.5,-39);c.closePath()},S,N);
 dg(function(){c.moveTo(-5,-39);c.bezierCurveTo(-8,-26,-13-sau,-14,-15-sau+l,-3);c.quadraticCurveTo(-8-sau*.5,-.6,-3,-2.4);c.bezierCurveTo(0,-14,1,-27,1.5,-39);c.closePath()},A,N,1);
 dg(function(){c.moveTo(5.5,-39);c.bezierCurveTo(7,-27,11,-15,14+l,-3);c.lineTo(8+l,-1.6);c.bezierCurveTo(6.5,-14,4,-27,3,-39);c.closePath()},A,N,1);
 dg(function(){c.moveTo(-14.4-sau+l,-5.2);c.quadraticCurveTo(-8-sau*.5,-2.8,-2.6,-4.6)},null,G,1.5);
 dg(function(){c.moveTo(-3.2,-31);c.quadraticCurveTo(-6,-20,-8-sau*.6,-10)},null,A2,1.1);
 // thân áo, đai
 dg(function(){c.moveTo(-6.5,-52);c.quadraticCurveTo(0,-55.5,6.5,-52);c.lineTo(5.5,-38);c.lineTo(-5.2,-38);c.closePath()},A,N);
 dg(function(){c.moveTo(-1,-54);c.lineTo(3.4,-46);c.lineTo(6,-52.6);c.closePath()},S);dg(function(){c.moveTo(-1.4,-54);c.lineTo(3.4,-45.6);c.lineTo(6.2,-52.4)},null,G,1.2);
 dg(function(){c.rect(-5.6,-41.6,11.4,3.6)},D?S:G,N,1);dg(function(){c.moveTo(1,-38);c.quadraticCurveTo(3+l*.6,-30,1.6+l,-22)},null,D?G:"#ffe089",2);
 // tóc sau, đầu
 dg(function(){c.moveTo(-6,-67);c.quadraticCurveTo(-12-sau*.6,-56,-9-sau+l*.8,-41);c.quadraticCurveTo(-4,-47,-2,-56);c.closePath()},T,N,1);
 dg(function(){c.rect(-1.6,-56,3.6,4)},da);
 dg(function(){c.ellipse(1.2,-62.5,8,8.4,0,0,6.284)},da,N,1.1);
 dg(function(){c.moveTo(9,-65);c.bezierCurveTo(9.5,-75,-9,-76,-8.4,-62);c.quadraticCurveTo(-8,-57,-5.2,-55);c.quadraticCurveTo(-4.6,-62,-2.2,-65.4);c.quadraticCurveTo(3.4,-65.2,5,-69);c.quadraticCurveTo(6.4,-66,9,-65);c.closePath()},T,N,1);
 dg(function(){c.moveTo(-5,-69.5);c.quadraticCurveTo(-1,-73,4,-71.6)},null,T2,1.4);
 // mắt, má, miệng
 [2.2,6.6].forEach(function(x){dg(function(){c.ellipse(x,-61.6,1.05,1.9,0,0,6.284)},N);dg(function(){c.arc(x+.35,-62.3,.45,0,6.284)},"#fff")});
 [.4,8].forEach(function(x){dg(function(){c.ellipse(x,-58.7,1.3,.8,0,0,6.284)},"#f79a86")});
 dg(function(){c.arc(4.6,-58.6,1.25,.25,2.9)},null,"#c23a35",1);
 // trâm cài
 if(D){dg(function(){c.ellipse(-2.5,-75,5,4,-.2,0,6.284)},T,N,1);dg(function(){c.arc(4.6,-73.6,3.5,.5,4.2);c.arc(5.6,-74.4,2.6,3.9,.7,true);c.closePath()},G,N,.7);dg(function(){c.arc(1.6,-66.4,.9,0,6.284)},"#e8433a")}
 else{[[-7.4,-71.5],[4.6,-73.6]].forEach(function(p){dg(function(){c.ellipse(p[0],p[1],3.4,4,.2,0,6.284)},null,N,4.6);dg(function(){c.ellipse(p[0],p[1],3.4,4,.2,0,6.284)},null,T,3)});for(i=0;i<5;i++)dg(function(){c.arc(-2+Math.cos(i*1.257)*1.9,-72.6+Math.sin(i*1.257)*1.9,1.3,0,6.284)},G);dg(function(){c.arc(-2,-72.6,1,0,6.284)},"#fff6d8")}
 // tay áo trước
 var g=o.dua>=0?-1.35+Math.sin(o.dua*3.14)*.5:o.ky>=0?-1.1:o.chay?.35+l*.25:.1+l*.05;
 c.save();c.translate(1.5,-50);c.rotate(g);
 dg(function(){c.moveTo(-2.8,-1);c.lineTo(-5.4,14);c.quadraticCurveTo(0,17.5,6,14.4);c.lineTo(3,-1);c.closePath()},A,N);dg(function(){c.moveTo(-5.2,13.2);c.quadraticCurveTo(0,16.4,5.8,13.6)},null,G,1.5);
 dg(function(){c.arc(.8,17,2,0,6.284)},da,N,.9);
 if(!D&&!(o.dua>=0))quat(.8,17.4,1.9-g+l*.1);
 c.restore();
 if(D)lua(7,-47,18-sau,-43-l*3,15-sau*1.2,-20-l2*4);
 c.restore();
}
var mnChanDung={};
function mnAnhDaiDien(k){
 if(MY_NU_SPR[k])return MY_NU_SPR[k].cd;if(mnChanDung[k])return mnChanDung[k];
 var c=document.createElement("canvas"),g=c.getContext("2d");c.width=124;c.height=140;g.translate(56,238);g.scale(2.9,2.9);veNangTam(g,k,{t:0,chay:0,ky:-1,dua:-1});return mnChanDung[k]=c.toDataURL();
}
function mnTraiTim(x,y,r,mau){ctx.fillStyle=mau;ctx.beginPath();ctx.moveTo(x,y+r);ctx.bezierCurveTo(x-r*1.8,y-r*.4,x-r*.8,y-r*1.5,x,y-r*.4);ctx.bezierCurveTo(x+r*.8,y-r*1.5,x+r*1.8,y-r*.4,x,y+r);ctx.fill()}
function veMyNu(base){
 var L=base-420,now=performance.now()/1000;
 mobs.forEach(function(m){if(m.meT>0&&m.hp>0&&!m.haK){var x=m.x+m.w/2,y=L+m.y-16+Math.sin(now*6+m.x)*2;mnTraiTim(x,y,6.4,"#4a1015");mnTraiTim(x,y,5,"#ff5a5f")}});
 if(!myNu.hien)return;
 mnHat.forEach(function(p){ctx.save();ctx.globalAlpha=Math.min(1,p.life/p.max*1.6);ctx.translate(p.x,L+p.y);ctx.rotate(p.q);ctx.fillStyle=p.mau;ctx.beginPath();ctx.ellipse(0,0,4,2.1,0,0,6.284);ctx.fill();ctx.restore()});
 if(!mn||!myNu.mang)return;
 var k=myNu.mang,q=MY_NU[k],y=L+mn.y,f=mn.face||1,pha=mnxPha();
 function ve(quay){ // thân nàng, chân ở gốc tọa độ
  var o=myNuSpr(k);if(o){veMyNuAnh(o,quay);return}
  ctx.save();if(f<0)ctx.scale(-1,1);ctx.scale(q.h/80,q.h/80);veNangTam(ctx,k,{t:now,chay:mn.chay,ky:quay>=0?quay:mn.ky>0?1-mn.ky/.6:-1,dua:mn.dua>0?1-mn.dua/.35:-1});ctx.restore();
 }
 if(pha!==mnx.phaCu){mnx.phaCu=pha;if(pha==="di"||pha==="ve"){var sx=mnx.x-camera,tr=L+mnx.y-q.h-mnHudDay(sx-40,sx+40);mnx.cao=tr>=130?Math.min(MNX_CAO,tr-70):Math.max(24,tr-8)}} // tính một lần mỗi lượt bay, chừa chỗ cho nàng và bong bóng
 if(pha){if(pha!=="an"){ctx.save();ctx.translate(mnx.x,L+mnx.y);mnxVeBay(k,ve);ctx.restore()}}
 else if(!player.dead&&!mn.lai){
  if(mn.ky>0){
   var p=1-mn.ky/.6,tam=k==="dieu_thuyen";ctx.save();ctx.globalAlpha=(1-p)*.8;ctx.strokeStyle=tam?"#ffb3a8":"#8ff0d6";ctx.lineWidth=4;ctx.beginPath();var px=mnDongVat(),R=tam?220*p:70*p;ctx.ellipse(px,L+player.y+player.h-8,R,R*.22,0,0,6.284);ctx.stroke();ctx.restore();
  }
  ctx.save();ctx.translate(mn.x,y);if(myNu.aura)mnxAura(k,1);
  ctx.save();ctx.globalAlpha=.28;ctx.fillStyle="#05070c";ctx.beginPath();ctx.ellipse(0,-1,16,4.4,0,0,6.284);ctx.fill();ctx.restore();ve(-1);ctx.restore();
  ctx.save();ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#14101a";ctx.fillStyle=q.mau;var ten=q.ten+" · "+myNu.cap[k];ctx.strokeText(ten,mn.x,y-q.h-5);ctx.fillText(ten,mn.x,y-q.h-5);ctx.restore();
 }
 if(mn.dua>0&&!mnVang()){
  var b=1-mn.dua/.35,x0=mn.x+f*12,y0=y-48,x1=mnDongVat(),y1=L+player.y+18,bx=x0+(x1-x0)*b,by=y0+(y1-y0)*b-Math.sin(b*3.14)*26,mau=mn.binh==="hp"?"#e8433a":"#3f8fe8";
  ctx.save();ctx.translate(bx,by);ctx.rotate(b*6.3);ctx.strokeStyle="#2a1a1c";ctx.lineWidth=1.2;ctx.fillStyle=mau;
  ctx.beginPath();ctx.arc(0,3,4.6,0,6.284);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,-2.6,2.9,0,6.284);ctx.fill();ctx.stroke();ctx.fillStyle="#f2c65a";ctx.fillRect(-1.4,-7.6,2.8,2.8);ctx.restore();
 }
}
// Mép dưới của các bảng HTML phía trên màn hình trong khoảng ngang l..r. Đo lại nhiều nhất hai lần mỗi giây.
var mnHud={luc:-1e9,o:[]};
function mnHudDay(l,r){
 var t=performance.now();
 if(t-mnHud.luc>500){mnHud.luc=t;mnHud.o=["hud","quest","phuBtn","gameMenuToggle","dungeonToggle","bossHud","bossNotice","pbHud"].map(function(id){var e=el(id);return e&&e.getBoundingClientRect()}).filter(function(b){return b&&b.width>0&&b.top<H*.45})}
 return mnHud.o.reduce(function(m,b){return b.right>l&&b.left<r?Math.max(m,b.bottom):m},0);
}
// Bong bóng thoại: gọi sau khi vẽ người chơi nên không bị che
function veMyNuNoi(base){
 if(!myNu.hien||!mn||!myNu.mang||!mnx.noi)return;
 var pha=mnxPha();if(pha==="an"||!pha&&(player.dead||mn.lai))return;
 var X=pha?mnx.x:mn.x,Y=base-420+(pha?mnx.y:mn.y),h=MY_NU[myNu.mang].h;
 ctx.save();ctx.translate(X,Y);mnxVeNoi(pha?(mnx.dinh||0)+h:h+8,camera-X,camera+W-X,function(l,r){return mnHudDay(X-camera+l,X-camera+r)-Y});ctx.restore();
}

// ----- TAB ĐỒNG HÀNH (v5.78): hai thẻ nhỏ Danh tướng, Mỹ nữ. Dùng langBao, langNut của khung bảng làng -----
function dhMo(){return el("gameMenuOverlay").style.display==="flex"&&el("menuPaneCompanion").classList.contains("active")}
function moDongHanh(the){if(the)myNu.tab=the;el("gameMenuToggle").click();document.querySelector('[data-menu-tab="companion"]').click()}
function moTabDongHanh(){lang.bao=null;veDongHanh();el("menuPaneCompanion").scrollTop=0}
function veDongHanh(){
 var p=el("menuPaneCompanion"),giu=p.scrollTop;p.textContent="";
 var dai=mk("div","dhMang");dai.appendChild(mk("b","","ĐANG MANG"));
 function o(ten,loai,src){var c=mk("div","dhO"+(ten?"":" trong"));if(src){var i=mk("img");i.src=src;i.alt="";c.appendChild(i)}else c.appendChild(mk("i","","+"));var t=mk("span");t.appendChild(mk("small","",loai));t.appendChild(mk("b","",ten||"Trống"));c.appendChild(t);dai.appendChild(c)}
 var t=tuong.mang,m=myNu.mang;
 o(t?TUONG[t].ten+" · "+tuong.cap[t]:"","Danh tướng",t&&(TUONG_SPR[t]?TUONG_SPR[t].cd:castSprites[TUONG[t].hinh].src));
 o(m?MY_NU[m].ten+" · "+myNu.cap[m]:"","Mỹ nữ",m&&mnAnhDaiDien(m));
 var g=hoangKim.mang;o(g?HOANG_KIM[g].ten+" · "+hoangKim.co[g].sao+"★":"","Hoàng Kim",g&&hkChanDung(g));
 dai.appendChild(mk("span","dhVi",vn(character.gold)+" vàng · "+vn(enhancementStones)+" đá"));p.appendChild(dai);
 var the=mk("div","dhThe");[["tuong","🎖 DANH TƯỚNG"],["mynu","🌸 MỸ NỮ"],["hoangkim","👑 HOÀNG KIM"]].forEach(function(x){var b=mk("button",myNu.tab===x[0]?"active":"",x[1]);b.type="button";b.setAttribute("data-dh",x[0]);b.onclick=function(){if(myNu.tab===x[0])return;myNu.tab=x[0];saveCharacter();moTabDongHanh()};the.appendChild(b)});p.appendChild(the);
 if(lang.bao){var bao=mk("div","dhBao "+(lang.bao.duoc?"qOk":"qNo"),lang.bao.chu);bao.setAttribute("role","status");p.appendChild(bao)}
 var body=mk("div");body.id="dhBody";p.appendChild(body);
 if(myNu.tab==="mynu")veMyNuBang(body);
 else if(myNu.tab==="hoangkim")veHkBang(body);
 else{veTuongBang(body);body.appendChild(farmRow("Hiện danh tướng","Tắt hình cho máy yếu, tướng vẫn đánh.",langNut(uiPrefs.tuong?"BẬT":"TẮT",function(){uiPrefs.tuong=!uiPrefs.tuong;applyUiPrefs(true)},uiPrefs.tuong?"active":"")))}
 p.scrollTop=giu;mnBinh=mnKhoaBang();
}
function mnKhoaBang(){return [myNu.mang,mnVang(),myNu.hp,myNu.mp].join()}
function mnPhanTram(v){return (+(v*100).toFixed(1)).toLocaleString("vi-VN")+"%"}
function veMyNuBang(p){
 var hai=mk("div","langHai"),vang=mnVang();p.appendChild(hai);
 Object.keys(MY_NU).forEach(function(k){
  var q=MY_NU[k],lv=myNu.cap[k]||0,x=MY_NU_CAP[lv||1],c=mk("div","langMoTa dhNang"+(lv?"":" khoa")),img=mk("img"),n=mk("div","langNut"),mang=myNu.mang===k;c.setAttribute("data-mynu",k);
  img.src=mnAnhDaiDien(k);img.alt="";c.appendChild(img);
  var b=mk("b","",q.ten+(lv?" · cấp "+lv+"/"+(MY_NU_CAP.length-1):""));b.style.color=q.mau;c.appendChild(b);
  function dong(t,cls){c.appendChild(mk("div",cls||"",t))}
  function buff(l){return q.cong?"Công +"+mnPhanTram(q.cong+MY_NU_CAP[l].buff):"Tốc đánh +"+mnPhanTram(q.tocDanh+MY_NU_CAP[l].buff)}
  function so(l){var a=MY_NU_CAP[l];return buff(l)+" · túi "+a.tui+" bình mỗi loại · đi mua "+a.di+" giây · chờ tuyệt kỹ "+a.cho+" giây"}
  dong(q.hieu+(mang?vang?" · ĐANG ĐI MUA THUỐC":" · ĐANG THEO":""),"dhHieu");
  dong(so(lv||1)+" · hồi "+(q.hoiHp?"0,5% HP":"0,5% nội lực")+" mỗi 5 giây");dong("Aura Mỹ Nhân: tác dụng trên chỉ có khi nàng ở cạnh và hào quang đang sáng.");dong(q.ky+": "+q.mo+".");
  if(!lv){
   var t=mnTienDo(k);dong((character.level>=q.lv?"✓ ":"🔒 ")+"Lv."+q.lv,character.level>=q.lv?"qOk":"qNo");dong((t.co>=t.can?"✓ ":"🔒 ")+t.chu+" "+t.co+"/"+t.can,t.co>=t.can?"qOk":"qNo");
   n.appendChild(langNut("CHIÊU MỘ · "+vn(q.gia)+" VÀNG",function(){chieuMo(k)},"langChinh"));
  }else{
   var m=langNut(mang?"CHO NGHỈ":"MANG THEO",function(){mangMyNu(mang?null:k)});m.disabled=vang;n.appendChild(m);
   var f=MY_NU_CAP[lv+1];
   if(f){dong("Cấp "+(lv+1)+": "+so(lv+1),"qOk");if(character.level<f.lv)dong("Cần nhân vật đạt Lv."+f.lv,"qNo");var u=langNut("NÂNG CẤP · "+vn(f.vang)+" VÀNG · "+f.da+" ĐÁ",function(){nangMyNu(k)},"langChinh");u.disabled=vang;n.appendChild(u)}
   else dong("Đã đạt cấp tối đa","qDim");
  }
  c.appendChild(n);hai.appendChild(c);
 });
 // Hậu cần
 var tui=mnCap().tui,h=mk("div","langMoTa"),d=mk("div","");h.id="dhHauCan";h.appendChild(mk("b","","🧺 HẬU CẦN"));p.appendChild(h);
 d.textContent=BINH.hp.icon+" "+BINH.hp.ten+" "+myNu.hp+"/"+tui+" · "+BINH.mp.icon+" "+BINH.mp.ten+" "+myNu.mp+"/"+tui+" · giá "+vn(BINH.hp.gia())+" và "+vn(BINH.mp.gia())+" vàng";h.appendChild(d);
 h.appendChild(langGhi("Túi dùng chung cho hai nàng, tách với bình của bạn nhưng chung hồi chiêu: "+MY_NU_CB.hoi+" giây sau khi nàng đưa, "+BINH_CD+" giây sau khi bạn tự uống."));
 if(vang){var v=mk("div","qNo","");v.id="dhDem";v.textContent=mnDem();h.appendChild(v)}
 else if(myNu.mang){var nn=mk("div","langNut");nn.appendChild(langNut(map().safe?"MUA ĐẦY TÚI":"NHỜ NÀNG ĐI MUA",mnNhoMua));h.appendChild(nn)}
 function buoc(ten,khoa,min,max,ghi){
  var st=mk("div","uiStep"),s=mk("span","",myNu[khoa]+"%");
  [-5,5].forEach(function(b){var e=mk("button","",b<0?"−":"+");e.type="button";e.setAttribute("aria-label",(b<0?"Giảm ":"Tăng ")+ten);e.onclick=function(){myNu[khoa]=Math.max(min,Math.min(max,myNu[khoa]+b));s.textContent=myNu[khoa]+"%";saveCharacter()};if(b>0)st.appendChild(s);st.appendChild(e)});
  h.appendChild(farmRow(ten,ghi,st));
 }
 function batTat(ten,khoa,ghi){h.appendChild(farmRow(ten,ghi,langNut(myNu[khoa]?"BẬT":"TẮT",function(){myNu[khoa]=myNu[khoa]?0:1;saveCharacter()},myNu[khoa]?"active":"")))}
 buoc("Đưa bình HP khi HP dưới","nguongHp",20,80,"HP luôn được ưu tiên trước nội lực.");buoc("Đưa bình MP khi nội lực dưới","nguongMp",10,60);
 batTat("Tự đi mua thuốc","tuMua","Đi khi một loại còn từ "+MY_NU_CB.thieu+" bình. Đang đánh boss thì đợi tới khi hết hẳn.");
 var i=mk("input");i.type="number";i.min="0";i.step="1000";i.inputMode="numeric";i.value=myNu.giuVang;i.id="dhGiuVang";i.setAttribute("aria-label","Luôn giữ lại số vàng");
 i.onkeydown=i.onkeyup=function(e){e.stopPropagation();if(e.key==="Enter")i.blur()};i.onchange=function(){var x=Math.floor(Number(i.value));myNu.giuVang=i.value!==""&&x>=0&&x<=1e12?x:myNu.giuVang;i.value=myNu.giuVang;saveCharacter()};
 h.appendChild(farmRow("Luôn giữ lại số vàng","Nàng không bao giờ tiêu vào phần này.",i));
 batTat("Hào quang mỹ nhân","aura","Chỉ là hình ảnh. Tắt khi nàng đi vắng, nên nhìn là biết đang có tác dụng hay không.");
 batTat("Lời cổ vũ","coVu","Thỉnh thoảng nàng khen khi bạn đang đánh quái.");
 batTat("Hiện mỹ nữ","hien","Tắt thì ẩn hình, hào quang và lời thoại, tác dụng vẫn còn.");
}
function mnDem(){return mnVang()?MY_NU[myNu.mang].ten+" đang đi mua thuốc, còn "+Math.ceil(mn.vang)+" giây":""}
// Ô nhỏ cạnh hai nút bình thuốc
function mnCapNhatO(){
 var k=myNu.mang,v=mnVang()?Math.ceil(mn.vang):0;
 uiSet("mno",(k||"")+"|"+v+"|"+myNu.hp+"|"+myNu.mp,function(){
  var o=el("mnO");o.style.display=k?"flex":"none";if(!k)return;
  var i=o.querySelector("img"),s=mnAnhDaiDien(k);if(i.src!==s)i.src=s;o.classList.toggle("vang",v>0);o.querySelector("em").textContent=v||"";
  o.querySelector(".h").textContent=myNu.hp;o.querySelector(".m").textContent=myNu.mp;o.setAttribute("aria-label",MY_NU[k].ten+(v?", đi mua thuốc, còn "+v+" giây":"")+", "+myNu.hp+" bình HP, "+myNu.mp+" bình MP");
 });
 if(!dhMo())return;var d=el("dhDem");if(d&&d.textContent!==mnDem()&&v)d.textContent=mnDem();
 if(myNu.tab==="mynu"&&mnBinh!==mnKhoaBang()&&document.activeElement!==el("dhGiuVang"))veDongHanh();
}
(function(){
 var o=mk("button"),kh=mk("span","kh"),s=mk("span","so");o.id="mnO";o.type="button";kh.appendChild(mk("img")).alt="";kh.appendChild(mk("em"));s.appendChild(mk("span","h","0"));s.appendChild(mk("span","m","0"));
 o.appendChild(kh);o.appendChild(s);o.style.display="none";o.onclick=function(){moDongHanh("mynu")};el("binhBar").appendChild(o);
})();
