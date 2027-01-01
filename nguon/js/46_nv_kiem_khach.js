/*KIEM_KHACH_BAT_DAU*/
// =====================================================================
// GÓI v6.44 — KIẾM KHÁCH (nhân vật 1, thay hẳn hình và chiêu của Võ Tướng cũ)
// Phần A mọi nhân vật đều chạy (màn chọn); phần B chỉ chạy khi chơi nhân vật 1.
// Thanh kiếm vẽ riêng, đổi theo vũ khí đang mặc.
// =====================================================================
var KKA={"nv":{"u":"@@anh/KKA/nv_u.webp@@","m":{"don0":[0,0,191,343],"don3":[193,0,269,338],"xoay3":[464,0,192,329],"xoay5":[658,0,266,310],"cuc1":[926,0,156,308],"cuc2":[1084,0,191,308],"quyet5":[1277,0,238,307],"guc0":[1517,0,161,307],"quyet0":[1680,0,120,306],"quyet3":[0,345,125,306],"quyet4":[127,345,243,306],"khi0":[372,345,129,305],"ngu0":[503,345,218,304],"dung2":[723,345,109,303],"dung0":[834,345,109,302],"dung1":[945,345,109,302],"khi1":[1056,345,250,302],"ngu3":[1308,345,205,302],"dung3":[1515,345,108,301],"don4":[1625,345,225,301],"nhay2":[0,653,269,301],"don1":[271,653,275,298],"don5":[548,653,320,297],"khi2":[870,653,278,297],"dau0":[1150,653,169,297],"xoay2":[1321,653,215,296],"nhay1":[1538,653,269,294],"cuc0":[0,956,148,293],"don2":[150,956,275,292],"xoay1":[427,956,217,292],"dam0":[646,956,249,292],"dam1":[897,956,224,292],"dam2":[1123,956,249,292],"khi4":[1374,956,228,291],"xoay0":[1604,956,201,291],"dam3":[0,1251,351,291],"dau1":[353,1251,175,291],"cuc3":[530,1251,221,290],"khi3":[753,1251,182,288],"ngu1":[937,1251,246,284],"chay0":[1185,1251,184,282],"chay5":[1371,1251,182,282],"chay2":[1555,1251,182,281],"chay1":[0,1544,170,280],"chay3":[172,1544,184,279],"chay4":[358,1544,170,279],"khi5":[530,1544,306,279],"ngu2":[838,1544,302,269],"xoay4":[1142,1544,309,263],"nhay3":[1453,1544,202,262],"guc3":[0,1826,316,260],"guc2":[318,1826,221,254],"guc1":[541,1826,202,243],"nhay0":[745,1826,281,237],"quyet2":[1028,1826,225,225],"quyet1":[1255,1826,192,218],"guc4":[1449,1826,428,138]}},"tay":{"u":"@@anh/KKA/tay_u.webp@@","m":{"don1":[0,0,51,60],"guc1":[53,0,42,60],"cuc1":[97,0,43,54],"khi3":[142,0,61,52],"quyet2":[205,0,50,52],"khi0":[257,0,47,49],"quyet5":[306,0,52,49],"xoay3":[360,0,33,48],"quyet0":[395,0,30,48],"quyet3":[427,0,46,48],"nhay1":[475,0,27,48],"nhay3":[0,62,27,48],"don2":[29,62,32,46],"don4":[63,62,51,45],"khi1":[116,62,46,45],"don0":[164,62,26,43],"quyet4":[192,62,45,43],"cuc2":[239,62,26,41],"xoay1":[267,62,48,38],"cuc3":[317,62,58,37],"dau0":[377,62,44,37],"dam1":[423,62,41,34],"khi5":[466,62,40,29],"guc4":[0,112,41,27],"guc0":[43,112,19,26],"khi4":[64,112,46,25],"chay2":[112,112,19,24],"chay3":[133,112,18,24],"chay4":[153,112,17,24],"chay5":[172,112,19,24],"xoay2":[193,112,47,24],"dung0":[242,112,17,23],"dung1":[261,112,17,23],"dung2":[280,112,17,23],"dung3":[299,112,17,23],"chay0":[318,112,19,23],"chay1":[339,112,18,23],"don5":[359,112,45,23],"xoay0":[406,112,20,23],"xoay4":[428,112,21,23],"nhay0":[451,112,18,23],"nhay2":[471,112,17,23],"dau1":[490,112,18,22],"don3":[0,141,28,20],"dam0":[30,141,23,19],"dam2":[55,141,23,19],"dam3":[80,141,28,19],"cuc0":[110,141,20,19],"khi2":[132,141,50,18],"xoay5":[184,141,52,18],"quyet1":[238,141,19,18],"guc3":[259,141,41,16]}},"kiem":{"u":"@@anh/KKA/kiem_u.webp@@","m":{"k12":[0,0,460,89],"k07":[462,0,460,63],"k03":[0,91,460,62],"k08":[462,91,460,61],"k11":[0,155,460,60],"k10":[462,155,460,59],"k05":[0,217,460,55],"k09":[462,217,460,54],"k06":[0,274,460,52],"k00":[462,274,460,51],"k01":[0,328,460,51],"k02":[462,328,460,48],"k04":[0,381,460,44]}},"fx":{"u":"@@anh/KKA/fx_u.webp@@","m":{"tc1":[0,0,264,302],"cv0":[266,0,65,301],"ht2":[333,0,296,297],"tc0":[631,0,299,291],"ht0":[932,0,295,280],"nk3":[1229,0,296,278],"kk5":[1527,0,265,274],"ht3":[0,304,269,274],"nk4":[271,304,269,274],"kk4":[542,304,270,271],"nk5":[814,304,261,271],"ht1":[1077,304,205,266],"tc4":[1284,304,311,257],"kk3":[1597,304,212,255],"ht4":[0,580,286,251],"kk0":[288,580,152,250],"kk1":[442,580,196,250],"kk2":[640,580,154,250],"cv2":[796,580,215,249],"tc5":[1013,580,275,238],"bq5":[1290,580,242,230],"tc3":[1534,580,270,227],"vt1":[0,833,242,225],"vt0":[244,833,232,218],"bq4":[478,833,266,210],"cv1":[746,833,193,206],"nk1":[941,833,313,202],"vt3":[1256,833,182,194],"ht5":[1440,833,206,194],"vt4":[1648,833,180,192],"vt5":[0,1060,158,184],"bq1":[160,1060,282,183],"bq2":[444,1060,297,168],"nk2":[743,1060,286,163],"vn2":[1031,1060,295,158],"bq3":[1328,1060,166,155],"vn4":[1496,1060,278,153],"bq0":[0,1246,263,152],"vn1":[265,1246,302,146],"nk0":[569,1246,254,145],"vn5":[825,1246,285,141],"vn0":[1112,1246,267,131],"tc2":[1381,1246,328,131],"vn3":[0,1400,278,126],"cv3":[280,1400,184,122],"cv4":[466,1400,315,110],"cv5":[783,1400,253,83],"vt2":[1038,1400,292,75]},"o":{"vt0":[42.4,64.0],"vt1":[36.0,56.8],"vt2":[6.4,128.8],"vt3":[75.2,70.4],"vt4":[76.0,71.2],"vt5":[79.2,73.6],"kk0":[88.0,42.4],"kk1":[48.0,42.4],"kk2":[90.4,42.4],"kk3":[73.6,39.2],"kk4":[26.4,32.8],"kk5":[34.4,28.0],"vn0":[18.4,104.8],"vn1":[15.2,98.4],"vn2":[18.4,92.0],"vn3":[31.2,103.2],"vn4":[32.8,90.4],"vn5":[17.6,96.0],"bq0":[27.2,119.2],"bq1":[24.8,88.0],"bq2":[16.0,110.4],"bq3":[84.8,116.0],"bq4":[33.6,60.8],"bq5":[44.0,40.8],"ht0":[20.0,28.0],"ht1":[64.0,38.4],"ht2":[13.6,25.6],"ht3":[34.4,33.6],"ht4":[22.4,45.6],"ht5":[52.0,96.8],"nk0":[58.4,95.2],"nk1":[21.6,65.6],"nk2":[24.0,87.2],"nk3":[17.6,28.8],"nk4":[36.0,32.0],"nk5":[36.0,36.0],"tc0":[16.8,23.2],"tc1":[34.4,0.0],"tc2":[2.4,128.0],"tc3":[33.6,49.6],"tc4":[10.4,32.8],"tc5":[28.0,48.8],"cv0":[133.6,0.0],"cv1":[70.4,93.6],"cv2":[56.0,56.0],"cv3":[75.2,156.0],"cv4":[7.2,170.4],"cv5":[36.0,199.2]}},"nvm":{"dung0":[60,-25.4,-131.4,43.2,97.7,-41.5,-152.1],"dung1":[60,-25.4,-131.4,43.2,97.7,-41.5,-152.1],"dung2":[60,-26.4,-132.9,43.3,99.2,-41.4,-153.2],"dung3":[60,-25.5,-131.4,43.2,97.7,-41.5,-151.7],"chay0":[108.1,-54.8,-145.4,31.8,137.3,-74.2,-165.2],"chay1":[102.2,-55.2,-141.8,31.8,139.3,-72.6,-160.9],"chay2":[107.4,-56.3,-148.2,32.0,139.0,-74.3,-167.8],"chay3":[111.2,-57.1,-143.5,31.4,138.0,-76.4,-163.5],"chay4":[102.1,-54.0,-140.3,31.8,137.3,-72.6,-160.9],"chay5":[109.6,-57.1,-148.2,31.5,138.0,-76.5,-168.7],"don0":[90.5,-42.7,-282.4,-30.3,114.9,-69.2,-284.9],"don1":[109.5,62.1,-146.7,29.9,114.4,8.6,-191.7],"don2":[180.2,-86.6,-144.8,149.3,104.2,-85.2,-186.4],"don3":[104.2,85.8,-250.2,-48.3,111.4,58.3,-249.4],"don4":[104.6,-28.8,-191.6,16.6,121.8,-74.4,-229.9],"don5":[116.6,97.7,-230.5,-2.8,101.0,47.6,-239.6],"khi0":[79.1,15.6,-216.5,-87.2,105.9,-8.8,-220.3],"khi1":[84.2,60.7,-214.4,-16.0,104.1,11.8,-224.6],"khi2":[110.8,68.6,-237.6,-26.8,105.9,17.8,-240.0],"khi3":[90.9,-47.4,-214.9,-109.9,105.9,-67.7,-222.9],"khi4":[98.8,122.6,-237.0,-21.1,102.4,75.2,-241.7],"khi5":[115.9,86.7,-190.6,-18.3,104.1,44.4,-207.4],"xoay0":[110.6,-103.5,-171.6,160.8,116.2,-99.4,-189.4],"xoay1":[110.8,-28.4,-193.9,8.4,130.8,-71.4,-223.7],"xoay2":[84.2,124.7,-233.2,-14.8,111.0,75.2,-240.9],"xoay3":[86.8,-24.5,-280.3,-24.4,112.7,-59.4,-282.9],"xoay4":[118.5,84.7,-121.3,30.0,118.4,60.6,-140.6],"xoay5":[97.1,78.3,-229.8,-42.1,116.1,25.5,-228.9],"dam0":[104.3,140.7,-229.4,-0.5,129.0,111.5,-238.4],"dam1":[104.3,-19.8,-157.8,-0.3,135.2,-67.7,-183.1],"dam2":[104.3,140.8,-204.0,0.1,129.0,110.8,-214.3],"dam3":[104.3,120.2,-219.8,-20.7,132.1,88.2,-223.6],"quyet0":[77.4,31.5,-212.7,-88.7,111.1,8.6,-215.6],"quyet1":[102.5,79.4,-120.1,90.0,115.2,68.9,-141.8],"quyet2":[99.5,26.7,-121.7,90.2,116.8,2.1,-170.5],"quyet3":[74.1,16.4,-209.4,-89.4,112.7,-6.1,-212.3],"quyet4":[84.0,62.9,-152.4,29.1,105.5,15.2,-191.8],"quyet5":[107.7,46.3,-219.7,-46.6,116.0,-3.6,-227.9],"ngu0":[116.9],"ngu1":[113.6],"ngu2":[131.0],"ngu3":[104.0],"cuc0":[83.9,51.9,-284.1,-86.6,104.7,37.9,-278.6],"cuc1":[92.6,25.5,-255.7,-89.8,108.6,-0.1,-257.1],"cuc2":[100.4,-50.6,-282.6,-151.9,112.5,-49.8,-284.4],"cuc3":[123.8,90.7,-163.0,-11.8,128.1,29.1,-186.0],"dau0":[85.1,-26.3,-193.1,-32.6,126.8,-70.1,-214.9],"dau1":[92.2,-57.7,-133.8,30.7,120.4,-75.9,-151.8],"guc0":[88.4,-52.4,-136.5,42.4,147.5,-69.3,-158.3],"guc1":[107.9,80.0,-144.6,90.0,146.3,47.9,-206.4],"guc2":[113.5,-45.7,-29.1,9.8,149.1],"guc3":[150.4,117.8,-36.3,169.0,174.4,109.8,-66.3],"guc4":[213.4,-9.5,-27.0,172.2,177.3,-2.9,-48.9],"nhay0":[195.9,-82.7,-101.5,148.0,130.3,-83.0,-121.0],"nhay1":[197.5,-89.3,-145.0,147.0,126.0,-87.0,-190.3],"nhay2":[190.3,-81.2,-149.1,144.7,129.2,-81.5,-169.4],"nhay3":[95.9,-84.2,-118.5,145.9,128.7,-83.8,-162.9]},"gx":{"k00":104.1,"k01":96.7,"k02":96.7,"k03":114.4,"k04":98.8,"k05":107.9,"k06":113.1,"k07":114.0,"k08":121.1,"k09":115.1,"k10":129.9,"k11":139.0,"k12":140.4},"i":{"mat":"@@anh/KKA/i_mat.webp@@","kp":"@@anh/KKA/i_kp.webp@@","b0":"@@anh/KKA/i_b0.webp@@","vn":"@@anh/KKA/i_vn.webp@@","ln":"@@anh/KKA/i_ln.webp@@","tc":"@@anh/KKA/i_tc.webp@@","tt":"@@anh/KKA/i_tt.webp@@","b1":"@@anh/KKA/i_b1.webp@@","tm":"@@anh/KKA/i_tm.webp@@","bq":"@@anh/KKA/i_bq.webp@@","cv":"@@anh/KKA/i_cv.webp@@","b2":"@@anh/KKA/i_b2.webp@@","hv":"@@anh/KKA/i_hv.webp@@","nk":"@@anh/KKA/i_nk.webp@@","bl":"@@anh/KKA/i_bl.webp@@","tg":"@@anh/KKA/i_tg.webp@@","k12":"@@anh/KKA/i_k12.webp@@","k07":"@@anh/KKA/i_k07.webp@@","k03":"@@anh/KKA/i_k03.webp@@","k08":"@@anh/KKA/i_k08.webp@@","k11":"@@anh/KKA/i_k11.webp@@","k10":"@@anh/KKA/i_k10.webp@@","k05":"@@anh/KKA/i_k05.webp@@","k09":"@@anh/KKA/i_k09.webp@@","k06":"@@anh/KKA/i_k06.webp@@","k00":"@@anh/KKA/i_k00.webp@@","k01":"@@anh/KKA/i_k01.webp@@","k02":"@@anh/KKA/i_k02.webp@@","k04":"@@anh/KKA/i_k04.webp@@"}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề -----
HERO_SKIN.kk=(function(){var q=.62;return {q:q,cw:310,ch:215,chanX:150,chanY:211,cao:300*q*82/92,src:KKA.nv.u}})();
var KK_LUOI={idle:["dung1","dung1","dung1","dung1"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don0","don1","don2","don3","don4","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["quyet0","quyet1","quyet2","quyet3","quyet4","quyet5"]};
// gốc ở chắn tay, mũi sang phải theo góc g, dài L; sang: bán kính quầng quanh lưỡi
function kkKiem(c,anh,k,x,y,g,L,sang,al){var w=KKA.kiem.m[k],gx=KKA.gx[k],s=L/(w[2]-gx);c.save();c.translate(x,y);c.rotate(g);if(sang){var a=c.globalAlpha,q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,"rgba(150,220,255,1)");q.addColorStop(.45,"rgba(110,195,250,.5)");q.addColorStop(1,"rgba(95,180,230,0)");c.save();c.globalAlpha=a*(al||.6);c.translate(L*.5,0);c.scale(L*.72,sang);c.fillStyle=q;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}c.scale(s,s);c.drawImage(anh,w[0],w[1],w[2],w[3],-gx,-w[3]/2,w[2],w[3]);c.restore()}
// đơn vị px của tấm gốc (người cao 300): thân, rồi kiếm, rồi bàn tay đè lên chuôi
function kkVeNguoi(c,nv,kiem,tay,k,g,sang,al){var q=KKA.nv.m[k],m=KKA.nvm[k],t=KKA.tay.m[k];c.drawImage(nv,q[0],q[1],q[2],q[3],-m[0],-q[3],q[2],q[3]);if(m.length>4)kkKiem(c,kiem,g,m[1],m[2],m[3]*Math.PI/180,124,sang,al);if(m.length>6&&t)c.drawImage(tay,t[0],t[1],t[2],t[3],m[5],m[6],t[2],t[3])}
(function(){var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="kk")return _skinNap(ma);var s=HERO_SKIN.kk,o=skinSan.kk;if(!o)o=skinSan.kk={anh:null,tai:newImg(s.src),kiem:newImg(KKA.kiem.u),tay:newImg(KKA.tay.u),s:s,S:s};
 if(!o.anh&&qdCo(o.tai)&&qdCo(o.kiem)&&qdCo(o.tay)){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(KK_LUOI).forEach(function(h){KK_LUOI[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);kkVeNguoi(g,o.tai,o.kiem,o.tay,k,"k00");g.restore()})});o.anh=c;o.tai=o.kiem=o.tay=null}
 return o.anh?o:null}})();

// ----- B. KIẾM KHÁCH -----
if(NV===1){(function(){
var S={a:null,don:null,hu:[],sau:[],bong:[],hat:[],ten:[],troi:[],hatT:[],pose:"dung1",gio:0,toi:0};
var K=88/300,ANH={},MUC=null,LAM="#7cc8f2",TRANG="#ffffff",MUCS="#142338";
["nv","fx","kiem","tay"].forEach(function(k){ANH[k]=newImg(KKA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function tran(){return !!(pb&&pb.moMan)}
function so(v){return String(+v.toFixed(2)).replace(".",",")}

// ----- 1. Kỹ năng -----
skillBranches.length=0;skillBranches.push({id:"khi",name:"KIẾM KHÍ",note:"Kiếm khí, đánh rộng",color:"#7cc8f2"},{id:"y",name:"KIẾM Ý",note:"Làm chậm, khóa chân, đánh boss",color:"#c3b4ff"},{id:"ho",name:"HỘ THÂN",note:"Khiên, hồi máu, ngự kiếm",color:"#8ee9c8"});
skillDefs.length=0;[
 {id:"kkKhi",ic:"kp",branch:"khi",name:"Võ Đang Kiếm Pháp",icon:"🗡️",kind:"active",req:1,step:2,max:5,mp:8,cd:3.2,dur:.34,impact:.01,range:300,mult:h(1.5,.2),effect:function(r){return "Phóng một luồng kiếm khí bay thẳng 300px, xuyên qua mọi mục tiêu, "+pct(this.mult(r))+" sát thương."}},
 {id:"kkKinh",ic:"b0",branch:"khi",name:"Võ Đang Kiếm Kinh",icon:"📖",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(.08*r)+" sát thương đánh thường và kỹ năng."}},
 {id:"kkNghi",ic:"ln",branch:"khi",name:"Chính Lưỡng Nghi",icon:"☯️",kind:"active",req:5,step:2,max:5,mp:20,cd:10,dur:.46,impact:.01,range:330,mult:h(.75,.15),effect:function(r){return "Ba đường kiếm khí tỏa ra 330px, mỗi đường "+pct(this.mult(r))+" sát thương. Đứng gần thì trúng cả ba."}},
 {id:"kkVoNga",ic:"vn",branch:"khi",name:"Vô Ngã Tâm Pháp",icon:"🌀",kind:"active",mobile:true,req:8,step:2,max:5,mp:18,cd:8,dur:.76,impact:.01,range:138,mult:h(.6,.12),effect:function(r){return "Kiếm khí quét quanh người 138px 4 lần, mỗi lần "+pct(this.mult(r))+" sát thương. Vừa đánh vừa di chuyển được."}},
 {id:"kkCuc",ic:"tc",branch:"khi",name:"Vô Thượng Thái Cực",icon:"⚔️",kind:"active",ult:true,req:35,step:8,max:3,mp:45,cd:45,dur:2.02,impact:.01,range:300,mult:h(.8,.25),ket:h(3.5,1.2),effect:function(r){return "TUYỆT KỸ · Kiếm khổng lồ treo giữa trời: 6 nhịp kiếm áp, mỗi nhịp "+pct(this.mult(r))+", rồi giáng xuống "+pct(this.ket(r))+" sát thương trong vùng 255px. Không trúng đòn khi thi triển."}},
 {id:"kkThanh",ic:"tt",branch:"y",name:"Thái Thanh Kiếm Khí",icon:"💨",kind:"active",req:3,step:2,max:5,mp:16,cd:7.5,dur:.5,impact:.01,range:250,mult:h(2,.3),slow:h(2,.3),effect:function(r){return "Kiếm khí lan rộng 250px trước mặt, "+pct(this.mult(r))+" sát thương, làm chậm quái 50% trong "+so(this.slow(r))+" giây."}},
 {id:"kkMong",ic:"b1",branch:"y",name:"Mộng Điệp Kiếm Ý",icon:"🦋",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+12*r+" nội lực tối đa, +"+so(.8*r)+" nội lực mỗi giây."}},
 {id:"kkQuai",ic:"bq",branch:"y",name:"Bát Quái Kiếm Khí",icon:"🔯",kind:"active",req:12,step:2,max:5,mp:20,cd:12,dur:.56,impact:.01,range:270,mult:h(1.6,.28),troi:h(1,.2),effect:function(r){return "Mở trận bát quái dưới chân đám quái, "+pct(this.mult(r))+" sát thương và khóa chân tối đa 7 mục tiêu "+so(this.troi(r))+" giây. Tinh Anh bị khóa nửa thời gian, boss không bị khóa."}},
 {id:"kkMon",ic:"tm",branch:"y",name:"Thần Môn Thập Tam Kiếm",icon:"✨",kind:"active",req:18,step:2,max:5,mp:22,cd:10,dur:1.02,impact:.01,range:170,mult:h(.2,.045),effect:function(r){return "13 nhát đâm dồn vào một mục tiêu, mỗi nhát "+pct(this.mult(r))+" sát thương. Ưu tiên boss."}},
 {id:"kkChan",ic:"cv",branch:"y",name:"Chân Vũ Thất Tiệt",icon:"🌧️",kind:"active",ult:true,req:42,step:8,max:3,mp:55,cd:55,dur:2.2,impact:.01,range:300,mult:h(1,.3),effect:function(r){return "TUYỆT KỸ · 7 đợt mưa kiếm phủ vùng rộng 260px, mỗi đợt "+pct(this.mult(r))+" sát thương."}},
 {id:"kkThe",ic:"b2",branch:"ho",name:"Thái Cực Hộ Thể",icon:"🛡️",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(.12*r)+" HP tối đa."}},
 {id:"kkHuyen",ic:"hv",branch:"ho",name:"Huyền Vũ Kiếm Trận",icon:"🐢",kind:"active",self:true,req:10,step:2,max:5,mp:20,cd:18,dur:.42,impact:.01,range:0,effect:function(r){return "Kiếm xoay quanh người, chắn sát thương bằng "+pct(.15+.05*r)+" HP tối đa trong 8 giây."}},
 {id:"kkNgu",ic:"nk",branch:"ho",name:"Ngự Kiếm Quyết",icon:"🌬️",kind:"active",req:14,step:2,max:5,mp:16,cd:9,dur:.54,impact:.01,range:300,mult:h(1.6,.25),stun:h(.4,.1),effect:function(r){return "Cưỡi kiếm lao xuyên địch 300px, "+pct(this.mult(r))+" sát thương, choáng "+so(this.stun(r))+" giây. Không trúng đòn khi lao."}},
 {id:"kkLoi",ic:"bl",branch:"ho",name:"Bôn Lôi Kiếm Pháp",icon:"💧",kind:"active",self:true,req:16,step:2,max:5,mp:25,cd:22,dur:.44,impact:.01,range:0,effect:function(r){return "Đổi nội lực lấy "+pct(.14+.04*r)+" HP tối đa, giải độc, thiêu đốt và làm chậm."}},
 {id:"kkCong",ic:"tg",branch:"ho",name:"Thái Cực Thần Công",icon:"🌟",kind:"active",self:true,ult:true,req:38,step:8,max:3,mp:40,cd:50,dur:.72,impact:.01,range:0,effect:function(r){return "TUYỆT KỸ · +"+pct(.2+.1*r)+" sát thương và +15% tốc chạy trong "+(10+2*r)+" giây."}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:KKA.i[d.ic]}});
// tên cũ mà phần chung còn gọi: biểu tượng khiên và bùa công ở hàng trạng thái
skillById.scale=skillById.kkHuyen;skillById.dash=skillById.kkNgu;skillById.wargod=skillById.kkCong;
selectedSkill="kkKhi";
[["kkKhi","slash"],["kkNghi","slash"],["kkVoNga","whirl"],["kkCuc","wargod"],["kkThanh","roar"],["kkQuai","roar"],["kkMon","slash"],["kkChan","musou"],["kkHuyen","scale"],["kkNgu","dash"],["kkLoi","heal"],["kkCong","wargod"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]?ANH.fx:_knAnh(id)};
veKnGom=function(){};
// Mỗi chiêu cũ ứng với một chiêu mới cùng cấp mở, cùng số cấp tối đa: save cũ giữ nguyên cấp kỹ năng và ô phím
var DOI={slash:"kkKhi",warSoul:"kkKinh",whirl:"kkVoNga",dash:"kkNgu",musou:"kkCuc",iron:"kkThe",roar:"kkThanh",scale:"kkHuyen",heal:"kkLoi",wargod:"kkCong",phoenix:"kkNghi",focus:"kkMong",thunder:"kkQuai",fireHeart:"kkMon",meteor:"kkChan"},doiKn=false;
var _san=sanitizeSkills;sanitizeSkills=function(o){Object.keys(DOI).forEach(function(k){if(!(learnedSkills[k]>0))return;var m=DOI[k];learnedSkills[m]=Math.max(learnedSkills[m]||0,learnedSkills[k]);delete learnedSkills[k];doiKn=true});_san((Array.isArray(o)?o:["slash","roar","phoenix"]).map(function(id){return DOI[id]||id}))};
var _vaoChoi=mdVaoChoi;mdVaoChoi=function(){_vaoChoi();if(!doiKn)return;doiKn=false;saveCharacter();setTimeout(function(){showToast("Chiêu cũ đã đổi sang kiếm pháp mới, giữ nguyên cấp và ô phím")},2600)};
// công thức chung hỏi bị động theo tên cũ
var BI={warSoul:"kkKinh",iron:"kkThe",focus:"kkMong"},_rank=skillRank;skillRank=function(id){return _rank(BI[id]||id)};
(function(){var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","KIẾM KHÁCH")})();

// ----- 2. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc. o: tâm ô ở (x,y); dat_: đáy hình chạm đất; nua: nửa sau hay nửa trước của vòng quanh người -----
function o(c,k,x,y,B,a){if(!co(ANH.fx)||a<=0)return;var q=KKA.fx.m[k],f=KKA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-B/2+f[1]*s,q[2]*s,q[3]*s);c.restore()}
function dat_(c,k,x,y,B,a){if(!co(ANH.fx)||a<=0)return;var q=KKA.fx.m[k],f=KKA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-q[3]*s,q[2]*s,q[3]*s);c.restore()}
function nua(c,k,y,B,a,truoc){c.save();c.beginPath();c.rect(-B,truoc?y:y-B,B*2,B);c.clip();o(c,k,0,y,B,a);c.restore()}
function kh(k,ds){return ds[Math.min(ds.length-1,Math.floor(k*ds.length))]}
function mo(k){return k>.6?(1-k)*2.5:1}
function kiemV(c,x,y,g,L,a,sang){if(!co(ANH.kiem)||a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);kkKiem(c,ANH.kiem,kiemDang(),x,y,g,L,sang);c.restore()}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:Math.random()<.35?MUCS:Math.random()<.5?TRANG:LAM,g:420})}
function tan(x,y,n,r,m){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-40,10),vx:rnd(-40,40),vy:-rnd(30,120),t:0,l:rnd(.5,1),r:rnd(1.4,3),m:m||(Math.random()<.6?LAM:TRANG),g:30})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#7b6448":"#2c2219",g:760})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan()-nhac(),m:huong(),k:k||1})}
function rung(n){shakePower=Math.max(shakePower,n)}
function nhac(){var a=S.a;return a&&a.ngu?(a.t<.44?Math.min(20,a.t*200):Math.max(0,20*(1-(a.t-.44)/.09))):a&&a.noi&&a.t>.4&&a.t<1.7?10*Math.min(1,(a.t-.4)*5)*(a.t>1.6?(1.7-a.t)*10:1):0} // độ nhấc khỏi đất, chỉ là phần vẽ

// ----- 3. Chọn mục tiêu và gây sát thương -----
function lonBoss(t){return t.kind==="boss"||t.ref.laBoss||t.ref.vat}
function gan(tam,cao,x){x=x===undefined?giua():x;var y=player.y+player.h/2;return skillTargets().filter(function(t){var c=Math.abs(t.y-y);if(t.kind==="boss"||t.ref.laBoss)c=Math.max(0,c-55);return Math.abs(t.x-x)<=tam+t.ref.w*.35&&c<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function gom(xa,r){var x=giua(),ds=truoc(xa,90,30),b=x+huong()*Math.min(xa,150),bn=-1;ds.forEach(function(t){var n=ds.filter(function(q){return Math.abs(q.x-t.x)<r}).length+(lonBoss(t)?3:0);if(n>bn){bn=n;b=t.x}});return kep(b,20,map().width-20)}
// fx.tu: đẩy ra từ điểm này · fx.hat: hất tung · fx.im, fx.lang: bớt tia lửa, bớt tiếng
function danh(ds,id,mult,fx){var n=0;fx=fx||{};ds.forEach(function(t){var x=t.x,y=t.y,f=Object.assign({dir:fx.tu===undefined?Math.sign(x-giua())||huong():x>=fx.tu?1:-1},fx);
  if(!hitSkillTarget(t,id,mult,f))return;n++;if(fx.hat&&t.ref.hp>0)hatTung(t,fx.hat);if(n<5&&!fx.im)toe(x,y+rnd(-10,10),fx.nang?6:3,x>=giua()?1:-1)});
 if(n&&!fx.lang)playSfx("hit");return n}
function hatTung(t,cao){var q=t.ref;if(t.kind!=="mob"||lonBoss(t)||q.fly||q.bmNo||S.hatT.some(function(k){return k.o===q}))return;S.hatT.push({o:q,t:0,y:q.y,c:tinhAnh(q)?cao*.5:cao})}
function troi(t,s){var q=t.ref;if(t.kind!=="mob"||lonBoss(t)||!(q.hp>0))return;S.troi=S.troi.filter(function(k){return k.o!==q});S.troi.push({o:q,x:q.x,t:tinhAnh(q)?s*.5:s})}
function lyDo(id){return player.climbing?"Không ra chiêu khi đang leo thang":!player.ground&&id!=="kkKhi"&&id!=="kkNgu"?"Đứng trên mặt đất mới ra được chiêu này":""}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];
 if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;
 return _cast(ix)};

// ----- 4. Động tác: khung hình theo thời gian và việc xảy ra trong lúc ra chiêu -----
function lam(id,dur,ks,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:ks,ev:ev},them||{});S.don=null}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
function bay(m){m.t=0;m.di=0;m.da=[];S.ten.push(m)}
function buocTen(m,dt){m.t+=dt;var b=m.v*dt;m.x+=m.d*b;m.y+=(m.vy||0)*dt;m.di+=b;
 skillTargets().forEach(function(t){if(m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>m.r+t.ref.w*.5||Math.abs(t.y-m.y)>(lonBoss(t)?130:62))return;m.da.push(t.ref);if(danh([t],m.id,m.mult,{push:m.push,dir:m.d}))rung(3)});
 if(m.di>m.xa)m.het=1}
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
Object.assign(skillActions,{
 kkKhi:function(d,r){lam("kkKhi",.5,[[0,"khi0"],[.13,"khi1"],[.24,"khi2"]],[[.14,function(){playSfx("swing3");var f=huong();bay({id:"kkKhi",x:giua()+f*46,y:chan()-54,d:f,v:760,r:20,xa:d.range,mult:d.mult(r),S:46,push:18})}]])},
 kkVoNga:function(d,r){var ev=[],ks=[];for(var i=0;i<4;i++)(function(i){ks.push([i*.19,"xoay0"],[i*.19+.07,"xoay1"],[i*.19+.13,"xoay2"]);ev.push([.06+i*.19,function(){playSfx("swing");[0,1].forEach(function(z){chop(giua(),chan()-44,.3,function(c,k){c.scale(i%2?-1:1,1);nua(c,kh(k,["vn0","vn1","vn2"]),0,300,mo(k),z)},!z,1)});if(danh(gan(d.range,85),"kkVoNga",d.mult(r),{push:5,im:i%2}))rung(3)}])})(i);lam("kkVoNga",.84,ks,ev)},
 kkNghi:function(d,r){lam("kkNghi",.62,[[0,"khi3"],[.17,"khi4"],[.36,"khi5"]],[[.18,function(){playSfx("swing3");var f=huong();[-1,0,1].forEach(function(i){bay({id:"kkNghi",x:giua()+f*40,y:chan()-54+i*9,d:f,v:740-Math.abs(i)*50,vy:i*62,r:18,xa:d.range,mult:d.mult(r),S:36,push:10})})}]])},
 kkThanh:function(d,r){lam("kkThanh",.66,[[0,"khi0"],[.2,"xoay3"],[.3,"xoay4"]],[[.3,function(){playSfx("swing3");rung(6);var f=huong(),x=giua(),y=chan();chop(x+f*60,y-66,.52,function(c,k){o(c,kh(k,["kk3","kk4","kk4","kk5"]),k*120,0,200+k*70,mo(k))},0,f);bui(x+f*90,y,10,90);if(danh(truoc(d.range,90,40),"kkThanh",d.mult(r),{push:18,slow:d.slow(r),nang:1}))rung(7)}]])},
 kkMon:function(d,r){var ev=[],ks=[],t=null;for(var i=0;i<13;i++)(function(i){ks.push([i*.075,["dam0","dam1","dam3","dam1"][i%4]]);ev.push([.03+i*.075,function(){
   if(!t||!targetAlive(t))t=truoc(d.range,85).sort(function(a,b){return lonBoss(b)-lonBoss(a)||(b.ref.hp||0)-(a.ref.hp||0)})[0]||null;else t=skillTargets().filter(function(q){return q.ref===t.ref})[0]||null;
   if(i%2===0)playSfx("swing");var f=huong(),y=chan()-54+((i*29)%34-17);if(i===12)chop(giua()+f*110,chan()-54,.3,function(c,k){o(c,"vn5",k*16,0,230,mo(k))},0,f);else if(i%2===0)chop(giua()+f*104,y+4,.17,function(c,k){o(c,i%4?"vn4":"vn3",k*14,0,165,mo(k))},0,f);
   if(t&&danh([t],"kkMon",d.mult(r),{push:1,lang:i%3,im:i%2}))rung(2.5)}])})(i);ks.push([.98,"don5"]);lam("kkMon",1.15,ks,ev)},
 kkQuai:function(d,r){var x=gom(d.range,120),y=chan();if(Math.abs(x-giua())>8)player.face=player.skillCast.face=x>giua()?1:-1;lam("kkQuai",.8,[[0,"quyet0"],[.2,"quyet1"],[.34,"quyet2"]],[[.24,function(){playSfx("no");rung(7);
   chop(x,y+2,2.2,function(c,k,f){c.scale(1,.62);o(c,f.t<.12?"bq0":k<.72?"bq1":"bq2",0,0,300,k>.85?(1-k)*6.6:1)},1,1);chop(x,y+6,.62,function(c,k){dat_(c,kh(k,["bq3","bq4","bq4","bq5"]),0,0,275,mo(k))},0,1);
   var ds=gan(125,85,x).slice(0,7);danh(ds,"kkQuai",d.mult(r),{nang:1});ds.forEach(function(t){troi(t,d.troi(r))})}]])},
 kkHuyen:function(d,r){lam("kkHuyen",.6,[[0,"quyet3"],[.22,"quyet4"],[.4,"quyet5"]],[[.22,function(){player.shieldMax=player.shieldHp=Math.round(player.maxHp*(.15+.05*r));player.shieldTimer=8;chop(giua(),chan()-50,.36,function(c,k){o(c,"ht0",0,0,250-k*70,1)},0,1)}]])},
 kkLoi:function(d,r){lam("kkLoi",.6,[[0,"quyet3"],[.24,"quyet4"]],[[.26,function(){var v=Math.min(player.maxHp-player.hp,player.maxHp*(.14+.04*r));player.hp+=v;player.poisonTimer=player.burnTimer=player.slowTimer=0;updateHpUI();floatDamage(giua(),player.y-16,"+"+Math.round(v)+" HP","#8df0a4");
   chop(giua(),chan()-52,.6,function(c,k){o(c,kh(k,["ht3","ht4","ht5"]),0,-k*10,185,mo(k))},0,1);tan(giua(),chan()-30,12,24,"#bfeaff")}]])},
 kkNgu:function(d,r){var f=huong(),da=[];playSfx("swing3");lam("kkNgu",.62,[[0,"ngu0"],[.09,"ngu1"],[.18,"ngu2"],[.5,"ngu3"]],[],{ngu:1,nham:1,cap:function(t,dt){
   if(t<.54)player.inv=Math.max(player.inv||0,.1);vxDat(t<.08?f*150:t<.5?f*690:f*90,dt);if(t<.5){player.vy=Math.min(player.vy,0);bongMo(.7);if(Math.random()<.7)tan(giua()-f*40,chan()-12,1,10,"#bfeaff");
   var ds=gan(44,70).filter(function(q){return da.indexOf(q.ref)<0});ds.forEach(function(q){da.push(q.ref)});if(ds.length&&danh(ds,"kkNgu",d.mult(r),{push:10,dir:f,stun:d.stun(r)}))rung(5)}}})},
 // kiếm khổng lồ: mây xoáy trên trời, 6 nhịp kiếm áp rồi bổ xuống
 kkCuc:function(d,r){var f=huong(),x=kep(giua()+f*135,20,map().width-20),y=chan(),ev=[];for(var i=0;i<6;i++)ev.push([.42+i*.2,function(){chop(x,y,.4,function(c,k){c.scale(1,.7);o(c,"tc2",0,0,230+k*260,(1-k)*1.4)},1,1);if(danh(gan(215,110,x),"kkCuc",d.mult(r),{push:-3,tu:x}))rung(5)}]);
  ev.unshift([.12,function(){playSfx("boss");chop(x,y,1.8,function(c,k,q){var a=Math.min(1,q.t*3)*(k>.85?(1-k)*6.6:1);c.save();c.translate(0,-300);c.scale(1,.5);c.rotate(-q.t*2.4);o(c,"tc0",0,0,400,a);c.restore();o(c,"tc1",0,-150,330,a*.55)},1,1);
   chop(x,y,2.12,function(c,k,q){var t=q.t,xu=t<1.62?0:Math.min(1,(t-1.62)/.13);kiemV(c,0,-268+Math.sin(t*3)*4+xu*62,Math.PI/2,190+xu*22,Math.min(1,t*3)*(t>1.85?(2.12-t)*3.7:1),26)},0,1)}]);
  ev.push([1.78,function(){playSfx("no");rung(15);bui(x,y,26,130);chop(x,y-2,.7,function(c,k){c.scale(1,.7);o(c,"tc2",0,0,320+k*420,(1-k)*1.6)},1,1);chop(x,y+8,.72,function(c,k){dat_(c,kh(k,["tc3","tc4","tc4","tc5"]),0,0,430,mo(k))},0,1);danh(gan(255,120,x),"kkCuc",d.ket(r),{push:24,tu:x,hat:56,nang:1})}]);
  lam("kkCuc",2.2,[[0,"cuc0"],[.4,"cuc1"],[1.45,"cuc2"],[1.76,"cuc3"]],ev,{nham:1,noi:1,toi:.42,cap:function(t){if(t<2.02)player.inv=Math.max(player.inv||0,.1)}})},
 kkChan:function(d,r){var ev=[],ks=[],x=gom(260,200),y=chan();for(var i=0;i<7;i++)(function(i){ks.push([i*.28,["xoay3","xoay4","xoay5"][i%3]]);ev.push([.1+i*.28,function(){playSfx("swing");for(var j=0;j<5;j++)chop(x+(j-2)*92+rnd(-34,34),y+4,.62,function(c,k){dat_(c,k<.35?"cv0":k<.75?"cv1":"cv2",0,k<.35?-280*(1-k/.35):0,165,k>.75?(1-k)*4:1)},j%2,1);
   later(.2,function(){bui(x,y,8,190);if(danh(gan(260,110,x),"kkChan",d.mult(r),{im:i%2}))rung(6);for(var n=0;n<2;n++)chop(x+(n?1:-1)*rnd(40,180),y+5,.34,function(c,k){dat_(c,kh(k,["cv3","cv4","cv5"]),0,0,175,mo(k))},0,1)})}])})(i);ks.push([1.98,"don5"]);lam("kkChan",2.4,ks,ev,{nham:1,toi:.28})},
 kkCong:function(d,r){lam("kkCong",.9,[[0,"quyet3"],[.36,"quyet4"],[.6,"quyet5"]],[[.4,function(){player.warPower=.2+.1*r;player.warTimer=10+2*r;updateCharacterUI();playSfx("boss");rung(8);chop(giua(),chan()-50,.5,function(c,k){o(c,"nk3",0,0,120+k*260,(1-k)*1.6)},0,1);tan(giua(),chan()-20,22,36,"#d8f3ff")}]],{nham:1})}
});
knVoKhien=function(){chop(giua(),chan()-50,.4,function(c,k){o(c,"ht2",0,0,170+k*90,mo(k))},0,1);toe(giua(),chan()-44,10,1)};

// ----- 5. Chuỗi 3 đòn: chém xuống, vớt lên, đâm. Phần chung giữ nhịp và sát thương, tầm kiếm ở resolvePlayerAttack -----
var DON=[["don0","don1",.34],["don2","don3",.34],["don4","don5",.44]];
function vet(n){var f=huong();if(n<2)chop(giua()+f*50,chan()-52,.22,function(c,k){c.rotate(n?.3-k*.45:-.3+k*.45);o(c,"vt"+n,0,0,205,mo(k))},0,f);else chop(giua()+f*92,chan()-55,.22,function(c,k){o(c,"vt2",k*14,0,185,mo(k))},0,f)}
var _attack=attack;attack=function(){var cd=player.cd;_attack();if(player.cd>0&&player.cd!==cd&&player.atk>0&&!player.skillCast){var n=player.attackStage-1;S.don={n:n,t:0};S.a=null;later(.1/attackSpeed(),function(){vet(n)})}};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
var _ddTrung=ddTrung;ddTrung=function(ds,wx,wy,nang){_ddTrung(ds,wx,wy,nang);ds.forEach(function(d,i){var q=d.ref;if(i<3)toe(q.x+q.w/2,q.y+q.h/2,2,player.face||1)})};
tmVet=function(){return true}; // vệt chém của phần chung không vẽ, đã có vệt kiếm riêng
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.kk=[40,-60];
Object.assign(DON_DANH.mau,{t1:"#FAFDFF",t2:"#CBE9FF",t3:"#5FB4E6",vien:"#142338",v1:"#FFFFFF",v2:"#D9F0FF",v3:"#8CCBF0"});

// ----- 6. Mỗi khung hình -----
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);S.gio+=dt;
 if(player.dead&&(S.a||S.ten.length)){S.a=S.don=null;S.ten=[]}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>DON[S.don.n][2])S.don=null}
 S.hatT=S.hatT.filter(function(k){k.t+=dt/.55;if(k.t>=1||!(k.o.hp>0)){k.o.y=k.y;if(k.o.hp>0)bui(k.o.x+k.o.w/2,k.y+k.o.h,3,12);return false}k.o.y=k.y-k.c*4*k.t*(1-k.t);return true});
 S.troi=S.troi.filter(function(k){if(!(k.o.hp>0)||(k.t-=dt)<=0)return false;k.o.x=k.x;return true});
 S.toi+=((S.a&&S.a.toi||0)-S.toi)*Math.min(1,dt*8);
 if(dialogOpen||player.dead)return;
 S.ten.forEach(function(m){buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 var a=S.a;if(a){a.t+=dt;if(a.nham)player.hitStun=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.hatT.forEach(function(k){k.o.y=k.y});S.a=S.don=null;S.troi=[];S.hatT=[];S.ten=[];S.hu=[];S.sau=[];S.bong=[]};

// ----- 7. Vẽ người -----
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.3?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";
 if(p.dodgeTime>0)return p.dodgeTime>.08?"nhay1":"nhay3";if(S.don){var D=DON[S.don.n];return S.don.t<.1?D[0]:D[1]}
 if(p.blocking)return "quyet1";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<-60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/150000%1*6);if(p.landFx>.1)return "nhay3";
 return "dung1"}
var KB={hl_than_thuong:"k10",tv_tram_quan:"k11",ct_kiem:"k12",tb_cuu_tiet:"k06",tl_bao_chua:"k07",kl_giac_kiem:"k08",th_thai_a:"k09",vd_tuoc_danh:"k09"},TV=["k00","k01","k02"],TP={shu:"k03",wei:"k04",wu:"k05"};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function kiemDang(){var it=equipment.weapon;if(!it||tran())return "k00";return boCua(it)?KB[it.itemKey]||"k05":vkMa(it)}
skinMa=function(){return "kk"};dhMaCua=function(){return "kk"};mdSkin=function(){return "kk"};asBac=function(){return 0};asSau=function(){return false};
var _mdHero=mdHero;mdHero=function(g,ma,dt,i,x,y,cao,f){_mdHero(g,!ma||/^h\d/.test(ma)?"kk":ma,dt,i,x,y,cao,f)}; // hình cũ trong đoạn mở đầu
// Danh hiệu không đổi trang phục, chỉ làm kiếm quang và kiếm khí quanh người rõ dần
function khiQuanh(c,m,t,truocNguoi){if(!co(ANH.fx))return;if(!truocNguoi&&m>=6){c.save();c.scale(1,.3);c.rotate(t*.5);o(c,"bq1",0,0,m>=7?150:128,m>=7?.45:.3);c.restore()}
 if(m>=3&&!(player.warTimer>0))nua(c,Math.floor(t*5)%2?"nk4":"nk5",-46,[0,0,0,118,126,134,140,150][m],[0,0,0,.13,.17,.21,.25,.3][m],truocNguoi)}
veHero=function(c,p,now,moving,air){
 if(!co(ANH.nv)||!co(ANH.kiem)||!co(ANH.tay))return false;var t=now/1000,m=Math.min(7,danhHieu.mo||0),f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air),song=!p.dead;c.save();c.translate(0,SKIN_CHAN);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 if(song&&!S.a)khiQuanh(c,m,t,0);
 c.save();c.translate(0,-nhac());c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.8;var tho=k==="dung1"?1+.006*Math.sin(t*2.2):1;c.scale(K,K*tho);kkVeNguoi(c,ANH.nv,ANH.kiem,ANH.tay,k,kiemDang(),song&&m?10+m*4.5+Math.sin(t*2.6)*2:0,.3+.08*m);c.restore();
 if(song&&!S.a)khiQuanh(c,m,t,1);c.restore();return true};
function veBong(b){if(!co(ANH.nv))return;
 var q=KKA.nv.m[b.k_],m=KKA.nvm[b.k_];ctx.save();ctx.globalAlpha=(1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*K,K);ctx.drawImage(oMau(ANH.nv,LAM,q),0,0,q[2],q[3],-m[0],-q[3],q[2],q[3]);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l),f);ctx.restore()})}
function veTen(m){ctx.save();ctx.translate(m.x,m.y);ctx.scale(m.d,1);ctx.rotate(Math.atan2(m.vy||0,m.v));var k=m.di/m.xa;o(ctx,"kk"+Math.floor(m.t*16)%3,0,0,m.S*2.7,Math.min(1,m.t*14)*(k>.75?(1-k)*4:1));ctx.restore()}
// quanh người: mai rùa và kiếm xoay khi có Huyền Vũ, hai dải khí khi có Thái Cực Thần Công, gió và kiếm dưới chân khi Ngự Kiếm
function veKhi(b){if(player.dead)return;var c=ctx,x=giua(),y=chan()-nhac(),t=S.gio,sh=player.shieldHp>0?player.shieldTimer:0,a=S.a;
 if(player.warTimer>0){c.save();c.translate(x,y);nua(c,Math.floor(t*6)%2?"nk4":"nk5",-50,165,Math.min(.8,player.warTimer),!b);c.restore()}
 if(!b&&sh>0){c.save();c.translate(x,y);o(c,"ht1",0,-50,180,Math.min(.45,sh));c.restore()}
 if(sh>0)for(var i=0;i<5;i++){var g=t*2.6+i*Math.PI*2/5,z=Math.sin(g);if((z<0)!==!!b)continue;kiemV(c,x+Math.cos(g)*64,y-64+z*10,Math.PI/2,64,Math.min(1,sh*2)*(b?.75:1),10)}
 if(b&&a&&a.ngu&&a.t<.54){c.save();c.translate(x,y);c.scale(huong(),1);c.save();c.scale(-1,1);o(c,a.t<.1?"nk0":a.t<.42?"nk1":"nk2",10,-34,220,Math.min(1,(.54-a.t)*8));c.restore();kiemV(c,-26,4,0,72,1,9);c.restore()}}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người, trước quái
 _veTren(base);if(S.toi>.01){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle="rgba(8,16,30,"+S.toi+")";ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}
 ctx.save();ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";lop(S.sau);S.bong.forEach(veBong);S.troi.forEach(function(k){var q=k.o;ctx.save();ctx.translate(q.x+q.w/2,q.y+q.h);ctx.scale(1,.35);o(ctx,"bq1",0,0,q.w*2.2,Math.min(.8,k.t*3));ctx.restore()});veKhi(1);S.ten.forEach(veTen);lop(S.hu);ctx.restore()};
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";veKhi(0);S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
var DH_MO=["Lưỡi kiếm ánh lên hơi lạnh.","Kiếm quang sáng rõ hơn.","Kiếm khí bắt đầu quấn quanh người.","Kiếm khí dày hơn, kiếm quang sáng hơn.","Hai dải kiếm khí hiện rõ quanh thân.","Vòng bát quái hiện dưới chân.","Bát quái sáng rực, kiếm khí phủ kín quanh người."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=KKA.i.mat});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","KIẾM QUANG"));p.appendChild(mk("div","dhKe",danhHieu.mo?DH_MO[Math.min(6,danhHieu.mo-1)]:"Có danh hiệu thì lưỡi kiếm bắt đầu sáng, danh hiệu càng cao kiếm khí quanh người càng rõ."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,Math.min(6,danhHieu.mo-1))]+" +1% HP, +1% công"};
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,String(s).replace(/ngoại hình mới, /g,"kiếm quang rõ hơn, "),a,f)};

// ----- 8. Vũ khí: giữ tên và chỉ số, đổi hình theo thanh kiếm trên tay -----
var I=KKA.i,vkAnh={};
Object.keys(KB).forEach(function(k){if(!BO_ANH.hasOwnProperty(k))return;BO_ANH[k]=I[KB[k]];BO_IMG[k]=newImg(BO_ANH[k])});
Object.keys(TP).forEach(function(p){if(PHE_ANH[p]){PHE_ANH[p].weapon=I[TP[p]];PHE_IMG[p].weapon=newImg(I[TP[p]])}});
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k=vkMa(it);return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I[vkMa(it)];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 9. Auto -----
function raO(id,f){var i=skillSlots.indexOf(id);if(i<0||!skillReady(id))return false;if(f)player.face=f;return castSkill(i)}
BUFF_TRUOC=[{id:"kkCong",to:1,con:function(){return player.warTimer>0}},{id:"kkHuyen",con:khienCon}];
autoSelfSkill=function(){
 var hp=player.hp/player.maxHp;if(player.climbing||autoTarget&&autoTarget.kind==="bia")return false;
 return hp<.55&&raO("kkLoi")||hp<.8&&!(player.shieldHp>0)&&raO("kkHuyen")||false};
autoCastSkill=function(t,dx,dy){
 if(pb&&(pbDeDoa()||dtTrongLua(giua(),4)))return false;
 var a=Math.abs(dx),b=Math.abs(dy),d=dx<0?-1:1,x=giua(),to=lonBoss(t)||t.ref.elite||t.ref.anTu,ds=gan(640,82);if(b>110)return false;
 function n(r,f){return ds.filter(function(q){var e=(q.x-x)*(f||1);return f?e>-20&&e<r:Math.abs(e)<r}).length}
 var g=to?d:n(300,-d)>n(300,d)?-d:d; // quay về phía đông quái hơn
 if((to&&a<260||n(300)>=3)&&raO("kkCong"))return true;
 if((to&&a<300||n(300,g)>=3)&&raO("kkCuc",g))return true;
 if((to&&a<280||n(300,g)>=3)&&raO("kkChan",g))return true;
 if(to&&a<150&&b<85&&raO("kkMon",d))return true;
 if((n(280,g)>=2||to&&a<260)&&raO("kkQuai",g))return true;
 if((n(138)>=2||to&&a<130)&&raO("kkVoNga"))return true;
 if((n(240,g)>=2||to&&a<240)&&raO("kkThanh",g))return true;
 if((n(300,g)>=2||a<200)&&raO("kkNghi",g))return true;
 if(a<290&&b<62&&raO("kkKhi",g))return true;
 if(a<120&&b<85&&raO("kkMon",d))return true;
 if(a>150&&a<320&&b<40&&player.ground&&!(pb&&dtTrongLua(x+d*300,10))&&x+d*310>30&&x+d*310<map().width-30&&raO("kkNgu",d))return true;
 if(a<120&&raO("kkVoNga"))return true;
 return a<230&&raO("kkThanh",g)};

// ----- 10. Tên gọi, trận mở đầu -----
mdTenHien=function(){return tenNV||"Kiếm Khách"};
MD_TRAN.kyNang=["kkKhi","kkVoNga","kkThanh","kkCuc"];
window.KK_THU={S:S,kiem:kiemDang};
})()}
/*KIEM_KHACH_HET*/
