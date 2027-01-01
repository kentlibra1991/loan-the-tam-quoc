// ----- Vẽ (quái và boss dùng ảnh, vật thể và cảnh vẽ bằng canvas) -----
// Ảnh quái và boss Khăn Vàng (v5.86). Mỗi khung: [x, y, rộng, cao, thân x, chân y], nét gấp 2; tất cả quay phải.
var PB_ANH={"giao":{"m":{"idle":[[0,0,137,156,55,156],[139,0,137,159,55,159],[278,0,136,156,55,156],[416,0,136,156,55,156]],"hit":[[554,0,132,156,53,155],[688,0,139,151,59,150]],"run":[[829,0,145,149,56,150],[976,0,144,148,54,149],[1122,0,145,150,60,151],[1269,0,147,150,62,150],[0,161,143,147,57,148],[145,161,145,149,57,149]],"attack":[[292,161,134,156,51,155],[428,161,139,151,53,150],[569,161,159,151,61,150],[730,161,193,149,73,148],[925,161,221,141,90,141],[1148,161,137,152,50,152]],"death":[[1287,161,143,146,57,146],[0,319,142,139,53,139],[144,319,151,119,63,119],[297,319,178,75,72,75],[477,319,194,55,85,55]]},"src":"@@anh/PB_ANH/giao_src.webp@@"},"thuat":{"m":{"idle":[[0,0,110,170,54,169],[112,0,110,170,53,169],[224,0,109,169,53,168],[335,0,109,169,54,168]],"hit":[[446,0,109,165,49,164],[557,0,104,163,46,163]],"run":[[663,0,93,169,40,171],[758,0,94,171,40,171],[854,0,96,169,42,171],[952,0,89,171,36,171],[1043,0,89,169,42,171],[1134,0,93,169,40,171]],"attack":[[1229,0,92,169,54,168],[1323,0,101,169,54,168],[0,173,127,165,62,164],[129,173,115,168,55,167],[246,173,116,166,55,165],[364,173,100,168,53,168]],"death":[[466,173,124,166,62,165],[592,173,118,153,67,153],[712,173,139,147,67,146],[853,173,138,124,62,124],[993,173,160,62,72,61]]},"src":"@@anh/PB_ANH/thuat_src.webp@@"},"luc":{"m":{"idle":[[0,0,158,225,67,225],[160,0,158,225,68,225],[320,0,158,227,67,225],[480,0,157,225,67,225]],"hit":[[639,0,162,221,69,221],[803,0,165,217,69,217]],"run":[[970,0,151,242,59,242],[1123,0,153,238,60,240],[1278,0,151,240,60,240],[0,244,151,238,60,240],[153,244,153,240,61,240],[308,244,153,242,60,240]],"attack":[[463,244,159,225,68,224],[624,244,177,210,100,209],[803,244,170,241,94,241],[975,244,183,212,81,212],[1160,244,188,181,95,180],[0,488,158,225,67,224]],"death":[[160,488,155,217,69,216],[317,488,172,188,76,187],[491,488,212,161,102,159],[705,488,229,161,110,159],[936,488,229,124,110,122]],"dam":[[1167,488,156,208,66,207],[1325,488,129,278,55,277],[0,768,162,292,75,292],[164,768,144,201,65,200],[310,768,158,175,68,174],[470,768,158,227,67,225]]},"src":"@@anh/PB_ANH/luc_src.webp@@"},"luong":{"m":{"idle":[[0,0,139,205,53,204],[141,0,135,206,52,205],[278,0,139,211,52,210],[419,0,138,206,53,205]],"hit":[[559,0,192,192,76,191]],"run":[[753,0,173,180,114,180],[928,0,178,180,110,187],[1108,0,176,163,113,192],[1286,0,174,184,112,184],[0,213,176,175,107,177],[178,213,177,176,109,176]],"attack":[[357,213,151,190,62,189],[510,213,149,182,90,181],[661,213,154,207,85,206],[817,213,198,177,89,176],[1017,213,213,173,94,172],[1232,213,165,184,66,183]],"lao":[[0,422,194,137,129,137],[196,422,249,141,114,141],[447,422,262,149,116,148],[711,422,218,148,85,148]],"choang":[[931,422,123,198,52,197],[1056,422,118,195,55,195],[1176,422,115,189,54,189],[1293,422,139,196,53,195]],"death":[[0,622,150,181,59,181],[152,622,161,161,75,160],[315,622,165,145,83,144],[482,622,234,113,113,113],[718,622,262,81,117,81]]},"src":"@@anh/PB_ANH/luong_src.webp@@"},"bao":{"m":{"idle":[[0,0,128,209,52,208],[130,0,128,210,51,209],[260,0,129,208,52,208],[391,0,128,210,51,209]],"hit":[[521,0,142,198,61,197]],"run":[[665,0,162,196,73,196],[829,0,182,187,86,187],[1013,0,181,179,89,179],[1196,0,187,180,92,181],[0,212,175,182,76,182],[177,212,176,184,83,183]],"attack":[[355,212,145,190,62,190],[502,212,161,189,90,188],[665,212,153,211,80,210],[820,212,187,184,79,183],[1009,212,225,186,84,185],[1236,212,145,190,62,190]],"bua":[[0,425,165,209,63,208],[167,425,220,203,97,202],[389,425,144,209,61,209],[535,425,137,209,55,209]],"choang":[[674,425,139,205,77,204],[815,425,144,204,81,203],[961,425,146,199,83,198],[1109,425,142,201,81,200]],"death":[[1253,425,172,204,74,204],[0,636,186,179,70,178],[188,636,186,139,81,138],[376,636,221,112,112,111],[599,636,224,78,116,77]]},"src":"@@anh/PB_ANH/bao_src.webp@@"},"giac":{"m":{"idle":[[0,0,142,245,63,244],[144,0,143,246,64,245],[289,0,143,245,64,245],[434,0,143,246,64,245]],"hit":[[579,0,179,231,82,230]],"run":[[760,0,144,244,65,246],[906,0,150,243,70,246],[1058,0,147,246,65,246],[1207,0,155,244,67,246],[0,248,140,246,70,245],[142,248,146,241,67,243]],"attack":[[290,248,195,232,74,231],[487,248,215,255,112,254],[704,248,189,242,110,241],[895,248,241,224,91,223],[1138,248,275,200,96,200],[0,505,195,230,75,230]],"set":[[197,505,151,228,80,227],[350,505,194,277,82,275],[546,505,235,261,112,260],[783,505,234,258,109,258],[1019,505,252,210,100,209],[1273,505,160,232,71,232]],"bua":[[0,784,191,237,89,236],[193,784,197,240,83,239],[392,784,198,239,100,237],[592,784,158,239,72,237]],"choang":[[752,784,180,209,100,208],[934,784,183,209,95,208],[1119,784,188,209,101,208],[1309,784,187,209,102,208]],"death":[[0,1026,204,221,87,221],[206,1026,204,175,98,175],[412,1026,223,196,86,195],[637,1026,220,122,119,121],[859,1026,302,94,149,92]]},"src":"@@anh/PB_ANH/giac_src.webp@@"}};
// Ảnh thật phó bản Đổng Trác (v5.94)
var DT_NV={"tay_luong":{"m":{"idle":[[0,0,89,131,43,130],[91,0,86,128,44,128],[179,0,90,124,46,124],[271,0,85,133,43,132]],"run":[[547,0,105,107,56,106],[654,0,105,107,55,106],[761,0,107,112,55,111],[870,0,105,110,58,112],[977,0,104,113,58,112],[1083,0,112,111,60,110]],"attack":[[1197,0,85,121,42,120],[1284,0,81,118,38,117],[1367,0,101,123,46,123],[1470,0,136,112,44,111],[1608,0,139,110,44,110],[1749,0,87,120,42,119]],"hit":[[358,0,90,131,45,130],[450,0,95,126,53,126]],"death":[[1838,0,100,123,61,123],[1940,0,90,112,54,113],[0,135,128,91,72,91],[130,135,131,74,67,72],[263,135,156,46,74,48]]},"k":0.6192,"src":"@@anh/DT_NV/tay_luong_src.webp@@"},"thiet_ky":{"m":{"idle":[[0,0,157,148,70,148],[159,0,158,148,70,148],[319,0,157,149,70,148],[159,0,158,148,70,148]],"run":[[639,0,151,144,75,145],[792,0,150,144,76,145],[944,0,148,145,76,144],[1094,0,143,146,75,145]],"attack":[[1239,0,167,130,69,131],[1239,0,167,130,69,131],[1239,0,167,130,69,131],[1408,0,172,134,76,133],[1582,0,174,123,81,131],[1758,0,157,137,72,134]],"lao":[[1239,0,167,130,69,131],[1408,0,172,134,76,133],[1582,0,174,123,81,131],[1758,0,157,137,72,134]],"hit":[[478,0,159,143,71,142]],"death":[[0,151,145,138,68,136],[147,151,153,124,67,124],[302,151,176,97,74,96],[480,151,177,52,78,53],[480,151,177,52,78,53]]},"k":0.7065,"src":"@@anh/DT_NV/thiet_ky_src.webp@@"},"hoa_hung":{"m":{"idle":[[0,0,145,173,84,173],[147,0,144,173,84,173],[293,0,144,174,84,174],[439,0,145,173,84,173]],"run":[[877,0,140,155,68,155],[1019,0,133,156,64,155],[1154,0,134,152,65,155],[1290,0,134,155,63,153],[1426,0,140,149,74,153],[1568,0,134,155,64,153]],"attack":[[1704,0,130,163,73,162],[1836,0,142,158,79,158],[0,176,122,195,67,193],[124,176,162,172,52,171],[288,176,195,134,62,133],[485,176,156,155,53,154]],"xoay":[[1509,176,173,140,89,141],[1684,176,129,157,54,157],[1815,176,153,155,59,156],[0,373,191,157,78,156],[193,373,184,154,63,153],[379,373,143,160,52,160]],"hit":[[586,0,144,164,90,164],[732,0,143,163,90,162]],"death":[[643,176,139,152,61,151],[784,176,130,129,62,129],[916,176,184,107,87,108],[1102,176,194,80,92,81],[1298,176,209,61,100,61]]},"k":0.6395,"src":"@@anh/DT_NV/hoa_hung_src.webp@@"},"lu_bo":{"m":{"idle":[[0,0,212,195,97,193],[214,0,210,194,95,193],[0,0,212,195,97,193],[426,0,213,196,97,195]],"run":[[864,0,207,179,104,178],[1073,0,221,176,110,176],[1296,0,229,162,113,176],[1527,0,214,177,106,176]],"attack":[[1743,0,209,184,112,183],[1743,0,209,184,112,183],[0,198,208,181,99,181],[210,198,234,181,100,181],[210,198,234,181,100,181],[446,198,206,181,96,181]],"attack2":[[654,198,179,202,93,202],[654,198,179,202,93,202],[835,198,203,187,98,188],[1040,198,220,186,98,186],[1040,198,220,186,98,186],[1262,198,208,187,95,187]],"lao":[[1472,198,222,183,98,182],[1696,198,230,180,96,179],[0,402,235,156,106,181],[237,402,220,182,96,181]],"choang":[[459,402,205,199,96,200],[666,402,205,197,98,197],[873,402,215,190,104,190],[1090,402,202,196,99,195]],"chay":[[1294,402,210,206,100,204],[1506,402,216,228,99,228],[1724,402,211,205,111,206],[0,632,223,201,122,202]],"hit":[[641,0,221,188,109,188]]},"k":0.7604,"src":"@@anh/DT_NV/lu_bo_src.webp@@"},"dong_trac":{"m":{"idle":[[0,0,139,209,75,209],[141,0,137,210,74,210],[280,0,141,211,78,211],[423,0,135,209,73,209]],"run":[[717,0,140,197,67,196],[859,0,138,196,65,196],[999,0,138,196,66,196],[1139,0,138,196,66,196],[1279,0,138,195,65,195]],"attack":[[1419,0,154,173,80,172],[1419,0,154,173,80,172],[1575,0,137,207,81,207],[1714,0,183,172,79,172],[0,213,185,167,61,166],[187,213,152,173,65,173]],"dam":[[341,213,168,203,66,203],[341,213,168,203,66,203],[341,213,168,203,66,203],[511,213,182,187,97,187],[695,213,169,156,92,155],[866,213,144,203,74,203]],"lenh":[[1012,213,139,247,68,246],[1153,213,155,246,74,245],[1310,213,183,244,86,244],[1495,213,139,201,78,200]],"an":[[1636,213,141,209,76,208],[1779,213,134,207,73,207],[0,462,136,208,73,208],[138,462,130,206,71,205]],"nghen":[[270,462,155,209,70,208]],"hit":[[560,0,155,201,85,202]],"death":[[427,462,147,191,86,191],[576,462,145,165,66,164],[723,462,170,150,62,151],[895,462,165,120,81,123],[1062,462,217,101,108,100]]},"k":0.6923,"src":"@@anh/DT_NV/dong_trac_src.webp@@"}};
Object.keys(DT_NV).forEach(function(k){PB_ANH[k]=DT_NV[k]});
Object.keys(PB_ANH).forEach(function(k){PB_ANH[k].img=newImg(PB_ANH[k].src)});
// Chọn khung theo trạng thái. Chỉ đọc trạng thái đánh, không đổi giờ ra đòn.
var DT_CHAY=.5; // giây ngựa chồm lên trước khi Lữ Bố bỏ chạy
function pbXac(m){return m.dung>0?1e9:m.pb&&(m.loai==="thong_soai"||m.loai==="thuy_hoang"||m.loai==="lu_bo"||m.loai==="dong_trac"||m.loai==="ky_lan")?2:1.1} // giây còn vẽ sau khi hết máu
function pbKhung(m,d,A,now,chay){
 var q=m.ngau*9,p;
 if(m.hp<=0&&m.loai==="lu_bo"){p=m.deadAt||0;return ["chay",p<.22?0:p<DT_CHAY?1:2+Math.floor(now/90)%2]}
 if(m.tt==="an")return ["an",m.tg<.4?0:1+Math.floor(now/260)%3];
 if(m.dung>0)return ["death",Math.min(4,Math.floor(Math.min(m.dung/.14,(m.deadAt||0)/.12)))]; // tượng binh nằm thành đống đất rồi đứng dậy
 if(m.tt==="ngoi")return ["ngoi",m.ngoiT<.8?Math.floor(m.ngoiT/.2):2+Math.floor(now/420)%2];
 if(m.hp<=0)return ["death",Math.min(4,Math.floor((m.deadAt||0)/(m.loai==="dong_trac"||m.loai==="ky_lan"||m.loai==="thong_soai"||m.loai==="thuy_hoang"?.2:.12)))];
 if(m.choang>0&&A.nghen&&now-(m.nghenT||-9999)<900)return ["nghen",0];
 if(m.tt!=="nghi")m.chieu="";if(m.tt&&m.tt!=="nghi")m.vua=m.tt;
 if(m.choang>0||m.stunT>0||m.meT>0)return A.choang?["choang",Math.floor(now/190+q)%4]:["hit",Math.floor(now/260+q)%A.hit.length];
 var don=A.attack2&&m.dem%2?"attack2":"attack"; // Lữ Bố: nhát quét thứ hai là hình riêng
 if(m.tt==="bao")return [don,Math.min(2,Math.floor(m.tg/d.bao*3))];
 if(m.tt==="danh")return [don,m.tg<d.danh*.6?3:4];
 if(A.xoay&&m.tt==="dam")return ["xoay",m.tg<.62?0:Math.min(4,1+Math.floor((m.tg-.62)/.09))]; // Hoa Hùng chém vòng, trúng ở giây 0,8
 if(m.tt==="baoLao")return A.lao?["lao",0]:["attack",1];
 if(m.tt==="lao")return A.lao?["lao",1+Math.floor(now/90)%2]:["run",Math.floor(now/55)%A.run.length];
 if(m.tt==="dam")return ["dam",m.tg<.9?Math.min(2,Math.floor(m.tg/.3)):3];
 if(m.tt==="nghi"){
  if(m.chieu&&A[m.chieu]){p=(m.tg-m.chieuTu)/(d.nghi-m.chieuTu);return [m.chieu,Math.max(0,Math.min(A[m.chieu].length-1,Math.floor(p*A[m.chieu].length)))]}
  if(m.vua==="dam"&&m.tg<.5)return A.xoay?["xoay",5]:["dam",m.tg<.3?4:5];
  if(m.vua==="lao"&&A.lao&&(m.tg<.35||m.loai==="thiet_ky"))return ["lao",3]; // Thiết Kỵ thở dốc suốt lúc dừng
  if(m.vua==="danh"&&m.tg<.3)return [A.attack2&&m.dem%2===0?"attack2":"attack",m.tg<.12?4:5];
 }
 if(m.hitFlash>0&&!chay)return ["hit",m.hitFlash>.09?A.hit.length-1:0];
 if(chay)return ["run",Math.floor(now/(m.speed>70||m.suong>0?85:m.loai==="dong_trac"?165:115)+q)%A.run.length];
 return ["idle",Math.floor(now/230+q)%4];
}
function pbVe(m,x,y){
 var d=PB_QUAI[m.loai],now=performance.now(),dead=m.hp<=0,cx=x+m.w/2,fy=y+m.h+1,h=d.cao*m.to,f=m.face<0?-1:1,mau=m.anTu?AN_TU[m.anTu[0]].mau:"";
 var mo=dead?Math.max(0,Math.min(1,(pbXac(m)-(m.deadAt||0))/.35)):m.suong>0?.3:1;
 ctx.save();ctx.globalAlpha*=mo;ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(cx,fy-1,m.w*.62,5,0,0,6.284);ctx.fill();ctx.translate(cx,fy);
 if(m.vat){ddThanVe(m,130,250,20,function(){pbVeVat(m,dead)});ctx.restore();if(!dead)pbVeMau(m,cx,fy-h-8,d.ten,"#ffb45d");return}
 if(dead&&m.loai==="lu_bo"){f=1;ctx.translate(Math.max(0,m.deadAt-DT_CHAY)*620,0)} // bỏ chạy, không ngã
 var o=PB_ANH[vdAnhCua(m)];
 if(o&&o.img.complete&&o.img.naturalWidth){
  var t=pbKhung(m,d,o.m,now,now-(m.diT||-999)<110),c=o.m[t[0]][t[1]],k=m.to*(o.k||.5);
  ctx.scale(f*(o.rong||1),1);var loe=m.hitFlash>0&&!ddMucCua(m);if(!dead&&(mau||loe)){ctx.shadowColor=loe?"#fff3c0":mau;ctx.shadowBlur=loe?22:16}
  ddThan(m,function(){ddVeAnh(o.img,c[0],c[1],c[2],c[3],-c[4]*k,-c[5]*k,c[2]*k,c[3]*k)});
 }
 ctx.restore();if(dead)return;
 if(m.khien>0){ctx.save();ctx.globalAlpha=.35+.2*Math.sin(now/140);ctx.fillStyle="#ffe45a33";ctx.strokeStyle="#ffe45a";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,fy-h/2,h*.48,h*.58,0,0,6.284);ctx.fill();ctx.stroke();ctx.restore()}
 if(m.choang>0||m.stunT>0){ctx.save();ctx.fillStyle="#ffe45a";for(var i=0;i<3;i++){var a=now/220+i*2.1;ctx.beginPath();ctx.arc(cx+Math.cos(a)*16,fy-h-4+Math.sin(a)*4,3,0,6.284);ctx.fill()}ctx.restore()}
 if(!m.laBoss)pbVeMau(m,cx,fy-h-9,m.nangTa?AN_TU[m.anTu[0]].ten:m.anTu?pbTen(m):"",m.anTu?mau:"#ed6758");
}
function pbVeMau(m,cx,top,ten,mau){
 ddTren(function(){
 var bw=m.anTu?74:m.vat?62:42,bh=m.anTu?7:5;ctx.save();ctx.fillStyle="#170e0f";khungVe(cx-bw/2-1,top-1,bw+2,bh+2);ctx.fillStyle=m.vat?"#ff9b38":m.anTu?"#ffbd4a":"#ed6758";mauVe(cx-bw/2,top,bw*Math.max(0,m.hp/m.max),bh);
 if(m.giap>0){ctx.fillStyle="#b9c3cc";ctx.fillRect(cx-bw/2,top,bw*.25*m.giap/m.giapMax,bh);ctx.strokeStyle="#fff";ctx.lineWidth=1;ctx.strokeRect(cx-bw/2,top,bw*.25*m.giap/m.giapMax,bh)}
 if(ten){ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#1b1216";ctx.fillStyle=mau;ctx.strokeText(ten,cx,top-5);ctx.fillText(ten,cx,top-5)}
 if(m.anTu)m.anTu.slice(1).forEach(function(k,i){ctx.fillStyle=AN_TU[k].mau;ctx.strokeStyle="#1b1216";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx+bw/2+8+i*11,top+3,4.5,0,6.284);ctx.fill();ctx.stroke()});
 ctx.restore();});
}
function pbVeVat(m,dead){
 if(m.loai==="den"){if(!dead)tnDenVe(m);return}
 if(m.loai==="lu_doc"){if(!dead)vdVe("lu",m.hitFlash>0?Math.sin(performance.now()/16)*1.6:0,3);return}
 if(m.loai==="cong"||m.loai==="thap"){if(!dead)dtVat(m);return}
 if(m.loai==="kho"){
  if(qdCo(QD_VAT.kho)&&qdCo(QD_VAT.kho_chay)){if(dead)return;qdVat("kho",0,2,112);var kc=1-m.hp/m.max;if(kc>.02)for(i=0;i<2+kc*5;i++)pbLua(-30+i*12,-34-(i%2)*14,10+kc*14,i);return}
  rect(-40,-46,80,46,"#1d1518");rect(-37,-43,74,43,"#a8834a");for(var i=0;i<4;i++)rect(-37,-35+i*10,74,2,"#6a4a2c");rect(-10,-26,20,26,"#3a2519");ctx.fillStyle="#d8b765";ctx.beginPath();ctx.moveTo(-50,-44);ctx.lineTo(0,-82);ctx.lineTo(50,-44);ctx.fill();ctx.strokeStyle="#1d1518";ctx.lineWidth=2;ctx.stroke();
  var chay=1-Math.max(0,m.hp/m.max);if(chay>.02)for(i=0;i<2+chay*5;i++)pbLua(-30+i*12,-40-(i%2)*14,10+chay*14,i);
 }else if(qdCo(KV_VAT.dan)){if(dead)return;kvVe("dan",0,2);pbLua(-31,-94,9,1);pbLua(31,-94,9,2);pbLua(0,-92,13,3);
 }else{
  rect(-34,-12,68,12,"#4b4754");rect(-26,-22,52,10,"#6d6878");rect(-14,-52,28,30,"#7a2f1f");rect(-20,-58,40,7,"#c79a3f");ctx.fillStyle="#ffe45a";ctx.font="bold 18px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillText("天",0,-31);pbLua(0,-58,20,1);pbLua(-24,-22,10,2);pbLua(24,-22,10,3);
 }
}
// ----- ẢNH TRẠI KHĂN VÀNG (v5.88) ----- nền 16:9, vật thể nét gấp đôi cỡ hiển thị. Thiếu ảnh thì vẽ nét cũ.
var KV_NEN=["@@anh/KV_NEN/0.webp@@","@@anh/KV_NEN/1.webp@@"].map(newImg),KV_VAT={"cong":"@@anh/KV_VAT/cong.webp@@","cong_mo":"@@anh/KV_VAT/cong_mo.webp@@","dan":"@@anh/KV_VAT/dan.webp@@","dan_vo":"@@anh/KV_VAT/dan_vo.webp@@","leu":"@@anh/KV_VAT/leu.webp@@","dai":"@@anh/KV_VAT/dai.webp@@","co":"@@anh/KV_VAT/co.webp@@","duoc":"@@anh/KV_VAT/duoc.webp@@","bua":"@@anh/KV_VAT/bua.webp@@","trong":"@@anh/KV_VAT/trong.webp@@","ruong":"@@anh/KV_VAT/ruong.webp@@"};
Object.keys(KV_VAT).forEach(function(k){KV_VAT[k]=newImg(KV_VAT[k])});
// Trang trí từng tầng: [ảnh, tâm x]. Vẽ sau lưng quái, không chắn đường.
var KV_TRANG=[
 [["leu",330],["leu",735],["co",130],["co",535],["co",890]],
 [["leu",640],["co",130],["co",390],["co",890]],
 [["leu",530],["trong",215],["trong",850],["co",120],["co",345],["co",715]],
 [["bua",120],["bua",335],["bua",535],["bua",725],["bua",890]],
 [["dai",520],["bua",105],["bua",320],["bua",720],["co",890]]
];
function kvVe(k,x,y){var i=qdCo(KV_VAT[k]);if(!i)return false;ctx.drawImage(i,x-i.naturalWidth/4,y-i.naturalHeight/2,i.naturalWidth/2,i.naturalHeight/2);return true}
var kvSang=null; // quầng sáng vẽ sẵn một lần
function kvQuang(x,y,r,a){if(!kvSang){kvSang=document.createElement("canvas");kvSang.width=kvSang.height=64;var k=kvSang.getContext("2d"),g=k.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,"#ffc56a");g.addColorStop(.4,"rgba(255,170,70,.4)");g.addColorStop(1,"rgba(255,150,50,0)");k.fillStyle=g;k.fillRect(0,0,64,64)}ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation="lighter";ctx.drawImage(kvSang,x-r,y-r,r*2,r*2);ctx.restore()}
function kvNen(base){ // tầng 1–3: doanh trại; tầng 4–5: đường lên đàn tế
 var t=pb.tang>3?1:0,im=qdCo(KV_NEN[t]);if(!im)return false;
 var h=base+40,w=h*im.naturalWidth/im.naturalHeight,x0=(t&&W>w?(W-w)/2:0)-camera*.105,n;
 ctx.fillStyle="#141f27";ctx.fillRect(0,0,W,H);
 for(n=Math.floor(-x0/w);x0+n*w<W;n++){ctx.save();ctx.translate(x0+n*w+(n%2?w:0),0);if(n%2)ctx.scale(-1,1);ctx.drawImage(im,0,0,w+1,h);ctx.restore()}
 return true;
}
function pbLua(x,y,h,i){
 var t=performance.now()/110+i*1.7,l=Math.sin(t)*h*.18;[["#e0431c",1],["#ff9a35",.7],["#ffe9a0",.38]].forEach(function(c){ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(x-h*.35*c[1],y);ctx.quadraticCurveTo(x-h*.3*c[1],y-h*.6*c[1],x+l,y-h*c[1]*1.15);ctx.quadraticCurveTo(x+h*.35*c[1],y-h*.5*c[1],x+h*.35*c[1],y);ctx.fill()});
}
function pbNenTroi(base){ // tọa độ màn hình
 if(pb.ma==="dong_trac"){dtNen(base);return}if(pb.ma==="doc_ky_lan"||pb.ma==="tan_lang"){vdNen(base);return}
 if(kvNen(base))return;
 var g=ctx.createLinearGradient(0,0,0,base+30),i,x;g.addColorStop(0,"#0b1022");g.addColorStop(.6,"#252a48");g.addColorStop(1,"#5a4048");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle="#f3e6bd";ctx.beginPath();ctx.arc(W*.8,H*.2,24,0,6.284);ctx.fill();ctx.fillStyle="#1a2140";ctx.beginPath();ctx.arc(W*.8-10,H*.2-5,21,0,6.284);ctx.fill();
 ctx.fillStyle="#cfd6ee";for(i=0;i<40;i++)ctx.fillRect((i*211)%W,(i*97)%(base*.5),i%5?1.5:2.5,i%5?1.5:2.5);
 ctx.fillStyle="#1b2038";ctx.beginPath();ctx.moveTo(0,base);for(x=0;x<=W+80;x+=80)ctx.lineTo(x,base-90-Math.sin((x+camera*.08)*.011)*36-Math.sin((x+camera*.08)*.027)*14);ctx.lineTo(W+80,base);ctx.fill();
 for(i=-1;i<W/190+2;i++){x=i*190-(camera*.25)%190;ctx.fillStyle="#2a2a3e";ctx.beginPath();ctx.moveTo(x,base+4);ctx.lineTo(x+62,base-84);ctx.lineTo(x+124,base+4);ctx.fill();ctx.fillStyle="#3c3648";ctx.beginPath();ctx.moveTo(x+48,base+4);ctx.lineTo(x+62,base-60);ctx.lineTo(x+76,base+4);ctx.fill();ctx.fillStyle="#ffb34733";ctx.beginPath();ctx.arc(x+62,base-14,26,0,6.284);ctx.fill()}
}
function pbCo(x,base){
 var t=performance.now()/400+x;rect(x,base-118,4,118,"#5a3d28");ctx.fillStyle="#e0b02a";ctx.beginPath();ctx.moveTo(x+4,base-116);ctx.quadraticCurveTo(x+24,base-120+Math.sin(t)*5,x+46,base-112+Math.sin(t+1)*4);ctx.lineTo(x+44,base-76+Math.sin(t+1)*4);ctx.quadraticCurveTo(x+24,base-80+Math.sin(t)*5,x+4,base-74);ctx.fill();
 ctx.strokeStyle="#8a5a1c";ctx.lineWidth=2;ctx.stroke();ctx.fillStyle="#6e2a1c";ctx.font="bold 18px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillText("黃",x+24,base-90);ctx.textAlign="left";
}
function pbCanh(base){ // tọa độ thế giới, sau địa hình và trước quái
 if(pb.ma==="dong_trac"){dtCanh(base);return}if(pb.ma==="doc_ky_lan"){vdCanh(base);return}if(pb.ma==="tan_lang"){tnCanh(base);return}
 ctx.save();drawPalisade(-40,base,150,true);drawPalisade(PB_CUA+36,base,3200,true);
 var kvCo=!!qdCo(KV_VAT.co);if(kvCo&&pb){KV_TRANG[pb.tang-1].forEach(function(v){kvVe(v[0],v[1],base+2)});pb.vo.forEach(function(v){if(v[0]==="kho")qdVat("kho_chay",v[1],base+2,112);else kvVe("dan_vo",v[1],base+2)})}
 map().platforms.slice(1).forEach(function(f){rect(f.x,base+f.y-2,f.w,12,"#6a4a2c");for(var i=0;i<f.w;i+=24)rect(f.x+i,base+f.y-2,2,12,"#3d2a1a");rect(f.x,base+f.y-2,f.w,3,"#a8783f");rect(f.x+10,base+f.y+10,8,-f.y-10,"#4b3020");rect(f.x+f.w-18,base+f.y+10,8,-f.y-10,"#4b3020")});
 if(!kvCo)[130,470,590,850].forEach(function(x){pbCo(x,base)});
 [225,445,620,830].forEach(function(x,i){if(kvVe("duoc",x,base+2))pbLua(x,base-63,22,i);else{rect(x-2,base-56,5,56,"#4b3020");rect(x-6,base-60,13,6,"#2d2328");pbLua(x,base-58,20,i)}kvQuang(x,base-66,58,.3)});
 var x=PB_CUA,m=pb&&pb.mo&&pb.tang<5,cg=kvVe(m?"cong_mo":"cong",x+3,base+2);if(!cg){rect(x-34,base-120,10,120,"#5a3d28");rect(x+30,base-120,10,120,"#5a3d28");rect(x-44,base-132,94,14,"#7c5738");rect(x-24,base-118,54,118,m?"#120d14":"#6a4a2c")}
 if(m){var g=ctx.createLinearGradient(0,base-118,0,base);g.addColorStop(0,"#ffd76600");g.addColorStop(1,"#ffd766aa");ctx.fillStyle=g;ctx.fillRect(x-(cg?19:24),base-(cg?106:118),cg?43:54,cg?106:118);ctx.font="bold 26px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe45a";ctx.textAlign="center";ctx.fillText("▶",x+3+Math.sin(performance.now()/200)*5,base-(cg?156:140));ctx.textAlign="left"}
 else if(!cg)for(var i=0;i<4;i++)rect(x-24,base-104+i*28,54,4,"#3d2a1a");
 if(pb&&pb.ruong){var r=pb.ruong.x;if(!kvVe("ruong",r,base+2)){rect(r-20,base-24,40,24,"#1d1518");rect(r-18,base-22,36,20,"#8a5a1c");rect(r-20,base-34,40,8,"#c79a3f");rect(r-4,base-18,8,8,"#ffe45a")}kvQuang(r,base-30,46,.4+.15*Math.sin(performance.now()/200))}
 ctx.restore();
}
function pbTruoc(base){ // sương vẽ trước, vệt báo đòn vẽ sau cùng nên sương không che được
 if(!pb)return;var now=performance.now(),i;ctx.save();
 if(mobs.some(function(m){return m.suong>0&&m.hp>0})){for(i=0;i<9;i++){var fx=camera+((i*173+now*.02)%(W+260))-130;ctx.globalAlpha=.2;ctx.fillStyle="#c9d4e4";ctx.beginPath();ctx.ellipse(fx,base-20-(i%3)*34,150,30,0,0,6.284);ctx.fill()}}
 function chu(t,x,y){ctx.globalAlpha=1;ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#2a0d0d";ctx.fillStyle="#ffe3a1";ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
 dtTruoc(base);vdTruoc(base);tnTruoc(base);
 pb.vung.forEach(function(z){
  var p=1-z.t/z.tong,no=z.kieu==="no",c=no?"#ffae45":z.kieu==="doc"?"#a02fd8":"#e0231c";
  if(z.kieu==="set"){ctx.globalAlpha=.1+.12*p;ctx.fillStyle="#ffe45a";ctx.fillRect(z.x-z.r,base-430,z.r*2,430)}
  ctx.globalAlpha=.35+.3*p;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(z.x,base,z.r,11,0,0,6.284);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle="#ffd36b";ctx.lineWidth=2.5;ctx.stroke();ctx.beginPath();ctx.ellipse(z.x,base,z.r*p,11*p,0,0,6.284);ctx.stroke();
  if(z.kieu==="dam")chu("DẬM ĐẤT · TRÁNH XA",z.x,base-130);if(z.kieu==="doc")chu("ĐỘC RƠI",z.x,base-26);if(z.kieu==="ten")chu("VẠN TIỄN",z.x,base-26);if(z.kieu==="chem")chu("CHÉM VÒNG · TRÁNH XA",z.x,base-146);
 });
 mobs.forEach(function(m){
  if(!m.pb||m.hp<=0||m.vat)return;var c=m.x+m.w/2,d=PB_QUAI[m.loai],f=m.face,L,p;
  if(m.tt==="baoLao"&&m.lao){L=m.lao.dai+44;p=Math.min(1,m.tg/m.lao.bao);ctx.globalAlpha=.3+.25*p;ctx.fillStyle="#e0231c";ctx.fillRect(f>0?c:c-L,base-15,L,22);ctx.globalAlpha=.85;ctx.fillStyle="#ff5a3c";ctx.fillRect(f>0?c:c-L*p,base-15,L*p,22);ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.strokeRect(f>0?c:c-L,base-15,L,22);chu(m.tuyet?"PHƯƠNG THIÊN HỌA KÍCH":"LAO THẲNG · ĐỠ / NÉ",c+f*L*.5,base-26)}
  else if(m.tt==="bao"){
   p=Math.min(1,m.tg/d.bao);ctx.globalAlpha=.4+.5*p;
   if(d.xa){ctx.strokeStyle="#ffd36b";ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.moveTo(c+f*24,base-m.h+22);ctx.lineTo(c+f*(24+120*p),base-m.h+24);ctx.stroke();ctx.setLineDash([])}
   else{L=d.tam*m.to;ctx.fillStyle="#ff5a4a";ctx.fillRect(f>0?c+8:c-8-L*p,base-4,L*p,5);if(m.anTu||m.laBoss)chu("ĐỠ / NÉ",c,base-d.cao*m.to-(m.anTu?32:10))}
  }
 });
 pb.dan.forEach(function(p){if(p.src&&p.src.loai==="nam_yeu"){vdBaoTu(p,base);return}if(p.no||p.src&&p.src.loai==="tuong_no"){ctx.save();ctx.globalAlpha=1;ctx.translate(p.x,base+p.y-420);ctx.rotate(Math.atan2(p.vy,p.vx));ctx.shadowColor="#ffd36b";ctx.shadowBlur=8;rect(-26,-2,46,4,"#8a5a34");ctx.fillStyle="#f2ead6";ctx.beginPath();ctx.moveTo(30,0);ctx.lineTo(16,-6);ctx.lineTo(16,6);ctx.fill();rect(-28,-5,9,10,"#c8372c");ctx.restore();return}var y=base+p.y-420,q=Math.sin(p.age*16)*.2;ctx.globalAlpha=1;ctx.save();ctx.translate(p.x,y);ctx.scale(p.vx<0?-1:1,1);ctx.rotate(q);ctx.shadowColor="#ff6a24";ctx.shadowBlur=14;ctx.fillStyle="#ff7a2e";ctx.beginPath();ctx.moveTo(-28,0);ctx.lineTo(4,-9);ctx.lineTo(4,9);ctx.fill();ctx.fillStyle="#ffe08a";ctx.fillRect(-7,-9,14,18);ctx.fillStyle="#a8231c";ctx.fillRect(-3,-6,6,12);ctx.restore()});
 ctx.restore();
}

