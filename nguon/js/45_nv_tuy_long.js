/*TUY_LONG_BAT_DAU*/
// =====================================================================
// GÓI v6.40 — TÚY LONG (nhân vật 5)
// TLG nằm ở đầu tệp mã cạnh TM, VA. Phần A mọi nhân vật đều chạy; phần B chỉ chạy khi chơi Túy Long.
// =====================================================================
var TLA={"nv":{"u":"@@anh/TLA/nv_u.webp@@","m":{"ruou1":[0,0,158,313],"ruou0":[160,0,141,302],"dung2":[303,0,132,301],"ruou3":[437,0,154,301],"dung0":[593,0,132,300],"dung3":[727,0,131,300],"dung1":[860,0,132,299],"ruou2":[994,0,150,298],"moc5":[1146,0,178,297],"chuong3":[1326,0,170,295],"ruou4":[1498,0,166,295],"guc0":[1666,0,209,290],"quet0":[0,315,245,287],"moc4":[247,315,176,287],"don0":[425,315,188,284],"dau0":[615,315,165,284],"dau1":[782,315,199,283],"bo3":[983,315,175,281],"nhay2":[1160,315,204,280],"ruou5":[1366,315,211,279],"bo0":[1579,315,262,278],"moc1":[0,604,215,277],"bo2":[217,604,186,276],"nhay1":[405,604,187,275],"chuong0":[594,604,202,274],"chuong1":[798,604,224,274],"giang1":[1024,604,244,274],"chuong2":[1270,604,248,273],"quet4":[1520,604,204,270],"chuong5":[0,883,182,268],"quet5":[184,883,267,266],"giang0":[453,883,239,265],"moc3":[694,883,192,265],"guc1":[888,883,196,264],"quet3":[1086,883,246,261],"giang3":[1334,883,288,261],"moc2":[1624,883,241,260],"chay0":[0,1153,163,258],"chay5":[165,1153,174,258],"chay3":[341,1153,162,257],"chay4":[505,1153,160,257],"quet2":[667,1153,191,257],"moc0":[860,1153,307,257],"chay1":[1169,1153,158,256],"chay2":[1329,1153,174,256],"don2":[1505,1153,240,256],"don3":[0,1413,256,256],"lien0":[258,1413,236,256],"lien1":[496,1413,232,256],"lien2":[730,1413,237,256],"lien3":[969,1413,230,256],"nhay0":[1201,1413,202,256],"don1":[1405,1413,240,253],"don4":[0,1671,255,253],"guc2":[257,1671,153,250],"don5":[412,1671,294,249],"quet1":[708,1671,262,247],"ngoi3":[972,1671,281,239],"ngoi0":[1255,1671,281,238],"guc3":[1538,1671,320,237],"ngoi2":[0,1926,281,236],"ngoi1":[283,1926,281,232],"bo1":[566,1926,290,228],"nhay3":[858,1926,200,213],"chuong4":[1060,1926,181,208],"giang2":[1243,1926,324,190],"guc4":[0,2164,378,142]}},"fx":{"u":"@@anh/TLA/fx_u.webp@@","m":{"lg2":[0,0,241,301],"tk5":[243,0,216,301],"tk4":[461,0,208,299],"tk3":[671,0,203,294],"ht3":[876,0,310,288],"br3":[1188,0,302,283],"sl4":[1492,0,286,278],"br2":[0,303,299,278],"bg4":[301,303,297,276],"ht2":[600,303,308,276],"sl3":[910,303,285,275],"tb0":[1197,303,270,274],"br1":[1469,303,169,270],"br4":[0,583,284,267],"tb3":[286,583,258,264],"sl5":[546,583,254,260],"tb2":[802,583,270,260],"br5":[1074,583,234,254],"vg4":[1310,583,265,254],"tk0":[1577,583,261,254],"bg5":[0,852,268,252],"tb5":[270,852,265,250],"bg3":[537,852,212,250],"tb1":[751,852,280,248],"lg0":[1033,852,234,242],"tb4":[1269,852,257,242],"ht4":[1528,852,287,240],"vg0":[0,1106,229,234],"lg4":[231,1106,315,230],"lg1":[548,1106,250,229],"lg5":[800,1106,291,226],"dl3":[1093,1106,314,225],"ht5":[1409,1106,229,223],"vg5":[1640,1106,182,222],"vg3":[0,1342,230,221],"tk2":[232,1342,294,218],"dl2":[528,1342,314,212],"tk1":[844,1342,289,212],"sl1":[1135,1342,294,186],"bg1":[1431,1342,318,186],"bg2":[0,1565,298,185],"ht1":[300,1565,304,178],"dl0":[606,1565,299,175],"lg3":[907,1565,318,173],"dl1":[1227,1565,314,172],"bg0":[1543,1565,230,170],"mc2":[0,1752,298,169],"mc4":[300,1752,222,165],"ro0":[524,1752,768,163],"sl2":[1294,1752,317,161],"dl4":[0,1923,307,157],"mc3":[309,1923,302,156],"vg1":[613,1923,290,155],"sl0":[905,1923,240,154],"ht0":[1147,1923,258,154],"ro2":[0,2082,768,153],"mc1":[770,2082,298,144],"mc5":[1070,2082,133,127],"ro1":[0,2237,764,126],"dl5":[766,2237,306,122],"vg2":[1074,2237,298,118],"br0":[1374,2237,149,103],"mc0":[1525,2237,287,90]},"o":{"sl0":[41.6,96.0],"sl1":[10.4,78.4],"sl2":[-7.2,86.4],"sl3":[27.2,31.2],"sl4":[24.8,24.8],"sl5":[40.8,37.6],"lg0":[58.4,38.4],"lg1":[44.0,41.6],"lg2":[43.2,4.0],"lg3":[8.8,131.2],"lg4":[9.6,84.0],"lg5":[18.4,73.6],"dl0":[15.2,125.6],"dl1":[9.6,121.6],"dl2":[9.6,81.6],"dl3":[11.2,68.0],"dl4":[11.2,144.0],"dl5":[12.0,172.0],"tb0":[34.4,34.4],"tb1":[38.4,47.2],"tb2":[31.2,40.8],"tb3":[39.2,40.8],"tb4":[44.8,48.0],"tb5":[34.4,44.8],"br0":[94.4,216.0],"br1":[84.0,46.4],"br2":[17.6,39.2],"br3":[16.0,34.4],"br4":[25.6,44.0],"br5":[43.2,53.6],"vg0":[48.0,56.0],"vg1":[20.8,98.4],"vg2":[4.0,112.8],"vg3":[52.8,52.0],"vg4":[33.6,36.8],"vg5":[73.6,52.8],"bg0":[18.4,91.2],"bg1":[6.4,81.6],"bg2":[17.6,79.2],"bg3":[58.4,52.8],"bg4":[15.2,27.2],"bg5":[34.4,47.2],"mc0":[18.4,130.4],"mc1":[15.2,96.8],"mc2":[14.4,84.0],"mc3":[13.6,84.0],"mc4":[13.6,88.8],"mc5":[25.6,103.2],"ht0":[19.2,96.8],"ht1":[16.0,73.6],"ht2":[16.8,31.2],"ht3":[16.8,26.4],"ht4":[24.0,40.8],"ht5":[51.2,57.6],"tk0":[35.2,42.4],"tk1":[24.0,64.0],"tk2":[20.8,58.4],"tk3":[63.2,23.2],"tk4":[62.4,19.2],"tk5":[56.8,17.6]}},"gay":{"u":"@@anh/TLA/gay_u.webp@@","m":{"g31":[0,0,540,87],"g23":[542,0,540,78],"g32":[0,89,540,76],"g30":[542,89,540,73],"g21":[0,167,540,71],"g13":[542,167,540,68],"g20":[0,240,540,66],"g14":[542,240,540,65],"g22":[0,308,540,60],"g15":[542,308,540,50],"g12":[0,370,540,30],"g00":[542,370,514,28],"g11":[0,402,540,28],"g10":[542,402,540,26]}},"nvm":{"dung0":[78.9,-51.4,-13.6,-73.1,-263.0],"dung1":[78.1,-50.5,-13.6,-72.1,-263.0],"dung2":[78.8,-51.3,-12.3,-73.1,-263.4],"dung3":[77.9,-51.8,-14.3,-71.3,-263.8],"chay0":[85.4,75.5,-48.6,-42.2,-257.7],"chay1":[77.1,75.4,-46.6,-42.5,-255.6],"chay2":[92.5,76.1,-46.6,-41.2,-256.0],"chay3":[84.6,76.1,-46.8,-40.7,-256.5],"chay4":[80.4,74.3,-46.4,-41.4,-256.6],"chay5":[93.2,75.9,-47.9,-41.4,-257.3],"don0":[90.5,-130.7,-148.6,69.3,-281.1],"don1":[81.4,-35.5,-223.8,156.6,-63.5],"don2":[156.8,-179.6,-65.7,36.4,-170.3],"don3":[84.9,-84.3,-169.4,169.2,-131.5],"don4":[86.9,-88.2,-126.7,164.4,-185.2],"don5":[98.9,-68.3,-144.2,190.3,-203.4],"quet0":[121.9,-156.4,-163.9,50.9,-284.8],"quet1":[84.2,-26.8,-187.6,176.0,-59.4],"quet2":[80.2,-80.3,-114.8,109.5,-251.8],"quet3":[148.1,-147.7,-82.1,87.5,-194.6],"quet4":[131.9,-127.6,-93.9,71.8,-222.1],"quet5":[71.0,-13.2,-127.9,192.5,-251.5],"chuong0":[74.7,109.7,-73.0,-43.0,-258.1],"chuong1":[95.4,93.0,-74.3,-58.2,-260.7],"chuong2":[89.3,110.7,-72.0,-37.1,-261.1],"chuong3":[74.4,94.3,-99.8,-70.2,-274.6],"chuong4":[81.0,102.9,-9.3,-31.7,-208.0],"chuong5":[60.1,87.5,-53.8,-25.2,-265.6],"giang0":[99.6,-99.0,-108.0,106.8,-219.6],"giang1":[121.9,-107.1,-82.8,54.4,-239.8],"giang2":[140.7,157.9,-42.7,-64.1,-179.4],"giang3":[147.4,-115.8,-101.4,108.2,-178.9],"lien0":[86.0,-136.7,-66.1,90.6,-143.0],"lien1":[85.7,-137.0,-66.2,90.8,-141.9],"lien2":[86.4,-135.7,-68.1,92.6,-142.1],"lien3":[87.0,-140.8,-64.3,85.2,-145.1],"moc0":[92.8,-38.3,-198.6,208.1,-72.2],"moc1":[105.4,-105.2,-206.2,103.6,-87.8],"moc2":[89.8,-90.2,-102.6,149.9,-206.4],"moc3":[70.8,116.1,-12.6,93.5,-263.9],"moc4":[57.4,92.5,-10.9,112.6,-259.3],"moc5":[74.8,75.5,-14.2,98.5,-265.5],"ruou0":[65.5,73.7,-100.5,-63.7,-281.6],"ruou1":[77.4,78.0,-107.1,-77.2,-268.9],"ruou2":[82.9,65.4,-104.1,-83.4,-276.0],"ruou3":[75.0,65.8,-104.4,-71.8,-281.5],"ruou4":[83.4,80.6,-111.9,-84.1,-268.7],"ruou5":[98.5,83.6,-52.6,-9.1,-274.0],"bo0":[112.4,71.9,-70.9,-5.9,-277.3],"bo1":[138.4,89.7,-92.8,-139.4,-185.2],"bo2":[76.1,96.3,-87.5,-19.6,-275.2],"bo3":[72.5,101.9,-94.5,-70.9,-262.7],"dau0":[71.5,106.3,-75.9,-43.6,-263.3],"dau1":[84.3,113.0,-105.1,-81.9,-245.1],"guc0":[96.2,108.3,-20.0,65.4,-281.1],"guc1":[62.8,127.9,-5.7,99.8,-263.3],"guc2":[56.0,90.2,-2.3,-9.6,-250.2],"guc3":[139.8,-140.4,-63.4,84.5,-7.3],"guc4":[156.8,-50.0,-6.3,221.7,-51.5],"nhay0":[83.8,104.8,-62.6,-39.4,-254.4],"nhay1":[80.8,101.1,-84.3,-51.1,-269.9],"nhay2":[91.0,103.9,-96.0,-64.9,-266.6],"nhay3":[72.6,90.4,6.6,-8.3,-212.2],"ngoi0":[106.2,-136.7,-36.7,101.4,-6.2],"ngoi1":[106.2,-137.1,-36.5,101.0,-6.2],"ngoi2":[109.4,-139.8,-36.4,98.3,-6.0],"ngoi3":[103.1,-133.6,-36.4,104.5,-6.2]},"gm":{"g00":13.6,"g10":12.3,"g11":13.4,"g12":14.5,"g13":26.2,"g14":23.4,"g15":13.2,"g20":16.1,"g21":26.1,"g22":31.4,"g23":26.5,"g30":38.4,"g31":31.6,"g32":43.5},"i":{"mat":"@@anh/TLA/i_mat.webp@@","long0":"@@anh/TLA/i_long0.webp@@","long1":"@@anh/TLA/i_long1.webp@@","long2":"@@anh/TLA/i_long2.webp@@","long3":"@@anh/TLA/i_long3.webp@@","long4":"@@anh/TLA/i_long4.webp@@","truc0":"@@anh/TLA/i_truc0.webp@@","truc1":"@@anh/TLA/i_truc1.webp@@","truc2":"@@anh/TLA/i_truc2.webp@@","truc3":"@@anh/TLA/i_truc3.webp@@","truc4":"@@anh/TLA/i_truc4.webp@@","tuu0":"@@anh/TLA/i_tuu0.webp@@","tuu1":"@@anh/TLA/i_tuu1.webp@@","tuu2":"@@anh/TLA/i_tuu2.webp@@","tuu3":"@@anh/TLA/i_tuu3.webp@@","tuu4":"@@anh/TLA/i_tuu4.webp@@","g31":"@@anh/TLA/i_g31.webp@@","g23":"@@anh/TLA/i_g23.webp@@","g32":"@@anh/TLA/i_g32.webp@@","g30":"@@anh/TLA/i_g30.webp@@","g21":"@@anh/TLA/i_g21.webp@@","g13":"@@anh/TLA/i_g13.webp@@","g20":"@@anh/TLA/i_g20.webp@@","g14":"@@anh/TLA/i_g14.webp@@","g22":"@@anh/TLA/i_g22.webp@@","g15":"@@anh/TLA/i_g15.webp@@","g12":"@@anh/TLA/i_g12.webp@@","g11":"@@anh/TLA/i_g11.webp@@","g10":"@@anh/TLA/i_g10.webp@@"}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề: ghép gậy và thân từ tấm hình lớn lúc cần -----
SKIN_NHO.tl=TLA.i.mat;
HERO_SKIN.tl=(function(){var q=.62;return {q:q,cw:292,ch:200,chanX:146,chanY:196,cao:300*q*82/92,src:TLA.nv.u}})();
var TL_LUOI={idle:["dung0","dung1","dung2","dung1"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don0","don1","don2","don3","don4","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["chuong0","chuong1","chuong2","chuong3","chuong4","chuong5"]};
// gốc ở thắt lưng và bàn chân, đơn vị px của tấm gốc (người cao 300). Gậy vẽ trước, thân đè lên
function tlVeNguoi(c,nv,gay,k,g){var q=TLA.nv.m[k],m=TLA.nvm[k],w=TLA.gay.m[g]||TLA.gay.m.g00,dx=m[3]-m[1],dy=m[4]-m[2],s=Math.hypot(dx,dy)/w[2];
 c.save();c.translate(m[1],m[2]);c.rotate(Math.atan2(dy,dx));c.scale(s,s*(dx<0?-1:1));c.drawImage(gay,w[0],w[1],w[2],w[3],0,-(TLA.gm[g]||TLA.gm.g00),w[2],w[3]);c.restore();
 c.drawImage(nv,q[0],q[1],q[2],q[3],-m[0],-q[3],q[2],q[3])}
(function(){var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="tl")return _skinNap(ma);var s=HERO_SKIN.tl,o=skinSan.tl;if(!o)o=skinSan.tl={anh:null,tai:newImg(s.src),gay:newImg(TLA.gay.u),s:s,S:s};
 if(!o.anh&&qdCo(o.tai)&&qdCo(o.gay)){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(TL_LUOI).forEach(function(h){TL_LUOI[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);tlVeNguoi(g,o.tai,o.gay,k,"g00");g.restore()})});o.anh=c;o.tai=o.gay=null}
 return o.anh?o:null}})();

// ----- B. TÚY LONG -----
if(TLG){(function(){
// Số để chỉnh
var C={cong:1.25,mau:9,thuong:1.25,lien:.3,huyet:.08,gaycho:.04,kinh:.04,bi:.10,biDef:6,say:10,sayGiam:.2,du:3,duMax:.6,rong:7,amHp:[.10,.03],amMp:[.15,.05],cho:2,tb:.3,vt:.4};
var S={vay:0,vayT:9,say:0,du:0,bt:0,btT:0,a:null,don:null,n:0,hu:[],sau:[],bong:[],hat:[],keo:[],hatT:[],ten:[],pose:"dung0",ranh:0,doi:0,gio:0,buoc:0};
var K=92/300,ANH={},MUC=null,cam="#f09a34",kem="#fff3cf",muc="#17120c",truc="#8fd05f";
["nv","fx","gay"].forEach(function(k){ANH[k]=newImg(TLA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function tran(){return !!(pb&&pb.moMan)}

// ----- 1. Kỹ năng. vay: số vảy sáng khi trúng -----
skillBranches.length=0;skillBranches.push({id:"long",name:"LONG CHƯỞNG",note:"Chưởng rồng, vảy rồng",color:"#ffb04a"},{id:"truc",name:"TRÚC BỔNG",note:"Gậy, gom, choáng",color:"#a9d97a"},{id:"tuu",name:"TÚY TỬU",note:"Rượu, máu, giữ mạng",color:"#ff9b7a"});
var RONG=" Đủ 18 vảy thì hóa thành Thần Long Hồi Thủ.";
skillDefs.length=0;[
 {id:"tlSong",ic:"long0",branch:"long",name:"Song Long Xuất Hải",icon:"🐉",kind:"active",mobile:false,req:1,step:2,max:5,mp:8,cd:3,dur:.5,impact:.01,range:280,vay:2,mult:h(.8,.12),effect:function(r){return "Hai chưởng rồng bay 280px, mỗi chưởng "+pct(this.mult(r))+" sát thương. Trúng thì sáng 2 vảy."+RONG}},
 {id:"tlKinh",ic:"long1",branch:"long",name:"Long Kình",icon:"💪",kind:"passive",req:4,step:2,max:5,effect:function(r){return "Chưởng mạnh thêm tới "+pct(C.kinh*r)+", máu càng đầy càng mạnh."}},
 {id:"tlGiang",ic:"long2",branch:"long",name:"Long Giáng Cửu Thiên",icon:"☄️",kind:"active",req:8,step:2,max:5,mp:16,cd:8,dur:.72,impact:.01,range:260,vay:3,mult:h(2,.4),effect:function(r){return "Nhảy tới giáng chưởng xuống vùng 200px, "+pct(this.mult(r))+" sát thương, choáng 0,6 giây. Đang nhảy thì không trúng đòn. Trúng thì sáng 3 vảy."+RONG}},
 {id:"tlDia",ic:"long3",branch:"long",name:"Địa Long Phiên Thân",icon:"🌋",kind:"active",req:14,step:2,max:5,mp:20,cd:10,dur:.62,impact:.01,range:320,vay:3,mult:h(1.6,.4),effect:function(r){return "Rồng đất lật hai bên 320px, "+pct(this.mult(r))+" sát thương và hất tung. Trúng thì sáng 3 vảy."+RONG}},
 {id:"tlThapBat",ic:"long4",branch:"long",name:"Túy Long Thập Bát Thức",icon:"🐲",kind:"active",ult:true,mobile:true,req:35,step:8,max:3,mp:45,cd:50,dur:4.2,impact:.01,range:320,mult:h(.6,.1),ket:h(3,1),effect:function(r){return "TUYỆT KỸ · 18 chưởng liền trong 3,6 giây, mỗi chưởng "+pct(this.mult(r))+", kết bằng bầy rồng "+pct(this.ket(r))+" sát thương. Đang ra chiêu thì nhận ít hơn "+pct(C.lien)+" sát thương. Dùng xong thì đầy 18 vảy."}},
 {id:"tlHuyet",ic:"truc0",branch:"truc",name:"Điểm Huyệt",icon:"👉",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(C.huyet*r)+" mọi sát thương. Đòn gậy có "+pct(C.gaycho*r)+" làm choáng 0,5 giây."}},
 {id:"tlPha",ic:"truc1",branch:"truc",name:"Song Trúc Phá Phong",icon:"🎋",kind:"active",req:3,step:2,max:5,mp:8,cd:5,dur:.5,impact:.01,range:150,mult:h(.7,.1),effect:function(r){return "Hai gậy liền trong tầm 150px, mỗi gậy "+pct(this.mult(r))+" sát thương."}},
 {id:"tlTao",ic:"truc2",branch:"truc",name:"Hoành Tảo Trúc Lâm",icon:"🌀",kind:"active",req:10,step:2,max:5,mp:12,cd:9,dur:.5,impact:.01,range:180,mult:h(1.4,.2),effect:function(r){return "Quét gậy quanh người 180px, "+pct(this.mult(r))+" sát thương, đẩy lùi."}},
 {id:"tlMoc",ic:"truc3",branch:"truc",name:"Trúc Câu Hoành Lộ",icon:"🪝",kind:"active",req:16,step:2,max:5,mp:14,cd:12,dur:.56,impact:.01,range:280,mult:h(.8,.2),effect:function(r){return "Móc tối đa "+(2+r)+" quái trong 280px về trước mặt, "+pct(this.mult(r))+" sát thương. Boss không bị kéo."}},
 {id:"tlVanTruc",ic:"truc4",branch:"truc",name:"Vạn Trúc Tề Thiên",icon:"🎍",kind:"active",ult:true,mobile:true,req:38,step:8,max:3,mp:40,cd:50,dur:2.6,impact:.01,range:360,mult:h(.9,.2),effect:function(r){return "TUYỆT KỸ · Rừng trúc mọc 8 đợt quanh người 360px, mỗi đợt "+pct(this.mult(r))+" sát thương. Đang ra chiêu thì nhận ít hơn "+pct(C.lien)+" sát thương."}},
 {id:"tlAm",ic:"tuu0",branch:"tuu",name:"Túy Ẩm",icon:"🍶",kind:"active",self:true,req:5,step:2,max:5,mp:0,cd:20,dur:.8,impact:.01,range:0,effect:function(r){return "Hồi "+pct(C.amHp[0]+C.amHp[1]*r)+" HP và "+pct(C.amMp[0]+C.amMp[1]*r)+" nội lực, say 10 giây. Đang say thì nhận ít hơn "+pct(C.sayGiam)+" sát thương, mỗi 1% HP mất đi cho chưởng kế tiếp thêm 3%, tối đa 60%."}},
 {id:"tlBi",ic:"tuu1",branch:"tuu",name:"Đồng Bì",icon:"🛡️",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+pct(C.bi*r)+" HP tối đa, +"+C.biDef*r+" DEF."}},
 {id:"tlHoa",ic:"tuu2",branch:"tuu",name:"Hỏa Tửu",icon:"🔥",kind:"active",req:12,step:2,max:5,mp:14,cd:9,dur:.7,impact:.01,range:220,mult:h(1.5,.3),effect:function(r){return "Phun rượu lửa 220px trước mặt, "+pct(this.mult(r))+" sát thương."}},
 {id:"tlBo",ic:"tuu3",branch:"tuu",name:"Túy Bộ",icon:"💨",kind:"active",req:18,step:2,max:5,mp:12,cd:9,dur:.4,impact:.01,range:200,mult:h(.6,.15),effect:function(r){return "Lảo đảo lướt 200px, không trúng đòn, "+pct(this.mult(r))+" sát thương cho quái trên đường."}},
 {id:"tlBatTuy",ic:"tuu4",branch:"tuu",name:"Bất Túy Bất Hưu",icon:"🏮",kind:"active",ult:true,self:true,req:42,step:8,max:3,mp:40,cd:90,dur:.8,impact:.01,range:0,effect:function(r){return "TUYỆT KỸ · Trong 10 giây HP không xuống dưới 1, không bị đẩy lùi. Hết giờ hồi "+pct(.1*r)+" HP."}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:TLA.i[d.ic]}});
skillById.scale=skillById.tlAm;skillById.dash=skillById.tlBo;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:TLA.i.tuu0}); // tên cũ mà phần chung còn gọi
var CHUONG={tlSong:1,tlGiang:1,tlDia:1};
selectedSkill="tlSong";
[["tlSong","slash"],["tlGiang","whirl"],["tlDia","roar"],["tlThapBat","wargod"],["tlPha","slash"],["tlTao","whirl"],["tlMoc","dash"],["tlVanTruc","wargod"],["tlAm","heal"],["tlHoa","phoenix"],["tlBo","dash"],["tlBatTuy","scale"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};

// ----- 2. Chỉ số: VIT cho công và HP, STR trên đồ tính thành VIT, INT chỉ cho nội lực -----
function vit(){return character.vit+equippedStat("str")}
// Mượn công thức chung: đổi tạm chỉ số gốc rồi trả lại, nên phần chung sửa công thức thì Túy Long theo cùng
function muon(doi,f){var c=character,g=[c.str,c.int,c.vit];try{doi(c);return f()}finally{c.str=g[0];c.int=g[1];c.vit=g[2]}}
var _ad=attackDamage;attackDamage=function(){return tran()?_ad():muon(function(c){var e=equippedStat("str");c.str=5-e+(c.vit+e-5)*C.cong/2},_ad)};
var _sd=skillDamage;skillDamage=function(){if(tran())return _sd();var a=attackDamage(),i=character.int;character.int=0;try{var ad=attackDamage;attackDamage=function(){return a};try{return _sd()}finally{attackDamage=ad}}finally{character.int=i}};
var _mh=maxHp;maxHp=function(){if(tran())return _mh();var p=equippedStat("hpPct"),v=muon(function(c){c.vit=5+(c.vit+equippedStat("str")-5)*C.mau/10},_mh);return Math.round(v*(1+p+C.bi*rank("tlBi"))/(1+p))};
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.huyet*rank("tlHuyet"))};
function defTong(){return Math.max(0,equippedStat("def"))+C.biDef*rank("tlBi")}
var _dr=defReduction;defReduction=function(){if(hkBia)return _dr();var d=defTong();return d/(d+DEF_K)};
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.thuong)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.thuong}; // danh tướng giữ nguyên sức
var _ms=moveSpeed;moveSpeed=function(){var c=player&&player.skillCast;return _ms()*(c?c.id==="tlThapBat"?C.tb:c.id==="tlVanTruc"?C.vt:1:1)};
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="VIT"});
(function(){
 el("strVal").parentNode.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="VIT: tăng công và HP tối đa · INT: tăng nội lực<br>DEX: tăng chí mạng, tốc chạy";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","TÚY LONG");
})();
function themVit(){var v=+equippedStat("str").toFixed(1);return character.vit+(v?" (+"+v+")":"")}
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();el("vitVal").textContent=themVit();
 var o=el("charSummary"),d=defTong(),s="DEF "+d.toFixed(1)+" (giảm "+(defReduction()*100).toFixed(1)+"%)";o.textContent=/DEF /.test(o.textContent)?o.textContent.replace(/DEF [\d.]+ \([^)]*\)/,s):o.textContent+(d?" · "+s:"")};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="VIT")d.lastChild.textContent=themVit();if(t==="DEF")d.lastChild.textContent=defTong().toFixed(1)})};

// ----- 3. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc. o: tâm ô ở (x,y); dat: đáy hình chạm đất -----
function o(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0||!TLA.fx.m[k])return;var q=TLA.fx.m[k],f=TLA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-B/2+f[1]*s,q[2]*s,q[3]*s);c.restore()}
function dat_(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0)return;var q=TLA.fx.m[k],f=TLA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-q[3]*s,q[2]*s,q[3]*s);c.restore()}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m,g){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:Math.random()<.35?muc:Math.random()<.4?kem:g?truc:cam,g:420})}
function tan(x,y,n,r,m){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-40,10),vx:rnd(-40,40),vy:-rnd(30,120),t:0,l:rnd(.5,1),r:rnd(1.4,3),m:m||(Math.random()<.6?cam:"#ffe2a0"),g:30})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#7b6448":"#2c2219",g:760})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan(),m:huong(),k:k||1})}
function vet(k,x,y,B,l){var f=huong();chop(giua()+f*x,chan()+y,l||.2,function(c,q){o(c,k,0,0,B*(.85+.15*q),q>.5?(1-q)*2:1)},0,f)}
function rung(n){shakePower=Math.max(shakePower,n)}
function chuTo(s){floatDamage(giua(),player.y-46,s,"#ffc56b")}
function vong(x,y,B,l){[1,0].forEach(function(b){chop(x,y-38,l,function(c,k){c.beginPath();c.rect(-400,b?-300:0,800,300);c.clip();c.scale(1,.62);o(c,"bg"+(k<.22?0:k<.62?1:2),0,0,B,k>.7?(1-k)*3.4:1)},b)})} // vòng gậy dẹt: nửa sau vẽ sau người

// ----- 4. Vảy rồng, rượu, sát thương -----
function moVay(n){return {n:n,xong:false}}
function sangVay(v){if(!v||v.xong||tran())return;v.xong=true;var cu=S.vay;S.vay=Math.min(18,S.vay+v.n);S.vayT=0;if(cu<18&&S.vay>=18){chuTo("ĐỦ 18 VẢY");playSfx("level");tan(giua(),chan()-50,14,30)}}
function layDu(){var k=1+S.du;if(S.du>.03)floatDamage(giua(),player.y-30,"CHƯỞNG +"+Math.round(S.du*100)+"%","#ffd08a");S.du=0;return k} // ra chưởng là dùng hết phần thưởng của rượu
function gan(tam,cao,x){x=x===undefined?giua():x;var y=player.y+player.h/2;return skillTargets().filter(function(t){var c=Math.abs(t.y-y);if(t.kind==="boss"||t.ref.laBoss)c=Math.max(0,c-55);return Math.abs(t.x-x)<=tam+t.ref.w*.35&&c<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function lonBoss(t){return t.kind==="boss"||t.ref.laBoss||t.ref.vat}
// fx.c: hệ số rượu, có nghĩa là chưởng · fx.gay: đòn gậy · fx.hat: hất tung · fx.tu: đẩy ra từ điểm này
function danh(ds,id,mult,fx){var n=0;fx=fx||{};if(fx.c)mult*=fx.c*(1+C.kinh*rank("tlKinh")*kep(player.hp/player.maxHp,0,1));
 ds.forEach(function(t){var x=t.x,y=t.y,f=Object.assign({dir:fx.tu===undefined?Math.sign(x-giua())||huong():x>=fx.tu?1:-1},fx);if(fx.gay&&Math.random()<C.gaycho*rank("tlHuyet"))f.stun=Math.max(f.stun||0,.5);if(fx.hat)f.stun=Math.max(f.stun||0,.7);
  if(!hitSkillTarget(t,id,mult,f))return;n++;if(fx.hat&&t.ref.hp>0)hatTung(t,fx.hat);
  if(n<5&&!fx.im){toe(x,y+rnd(-10,10),fx.nang?6:3,x>=giua()?1:-1,fx.gay);chop(x,y,.24,fx.gay?function(c,k){o(c,k<.5?"vg3":"vg4",0,0,66,k>.72?(1-k)*3.5:1)}:function(c,k){o(c,k<.45?"sl3":"sl4",0,0,88,k>.72?(1-k)*3.5:1)},0,x>=giua()?1:-1)}});
 if(n&&!fx.lang)playSfx("hit");return n}
function hatTung(t,cao){var q=t.ref;if(t.kind!=="mob"||lonBoss(t)||q.fly||q.bmNo||S.hatT.some(function(k){return k.o===q}))return;S.hatT.push({o:q,t:0,y:q.y,c:tinhAnh(q)?cao*.5:cao})}
function lyDo(id){return player.climbing?"Không ra chiêu khi đang leo thang":!player.ground&&id!=="tlSong"&&id!=="tlBo"?"Đứng trên mặt đất mới ra được chiêu này":""}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];
 if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;
 var ok=_cast(ix);if(ok&&CHUONG[id]&&S.vay>=18&&!tran()){player.skillCast.rong=1;player.skillCast.duration=player.atk=.72;combatMessage("THẦN LONG HỒI THỦ")}return ok};

// ----- 5. Động tác: khung hình theo thời gian và việc xảy ra trong lúc ra chiêu -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev},them||{});S.don=null}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
// mũi bay: đầu rồng của Song Long và cả con rồng của Hồi Thủ
function bay(m){m.t=0;m.di=0;m.da=[];S.ten.push(m);return m}
function buocTen(m,dt){m.t+=dt;var b=m.v*dt;m.x+=m.d*b;m.di+=b;
 if(!m.gia)skillTargets().forEach(function(t){if(m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>m.r+t.ref.w*.5||Math.abs(t.y-m.y)>(lonBoss(t)?130:m.cao||62))return;m.da.push(t.ref);if(danh([t],m.id,m.mult,{c:m.c,push:m.push,dir:m.d,nang:m.rong,stun:m.stun})){sangVay(m.vay);rung(m.rung||3)}});
 if(m.rong){if(!m.ve&&m.di>m.xa){m.ve=1;m.d=-m.d;m.di=0;m.da=[];playSfx("boss")}else if(m.ve&&m.di>m.xa+260)m.het=1;if(Math.random()<.6)tan(m.x-rnd(0,180)*m.d,m.y,1,14)}
 else if(m.di>m.xa)m.het=1}
function hoi(p){var v=Math.min(player.maxHp-player.hp,player.maxHp*p);player.hp+=v;updateHpUI();floatDamage(giua(),player.y-30,"+"+Math.round(v)+" HP","#b9f29a")}
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
var LAM={
 rong:function(d,r,id){var k=layDu();S.vay=0;S.vayT=9;S.doi=0;lam("rong",.85,[[0,"chuong0"],[.2,"lien3"],[.7,"chuong5"]],[[.05,function(){playSfx("boss")}],[.2,function(){var f=huong();playSfx("no");rung(8);S.toi=.9;chop(giua()+f*30,chan()-54,.35,function(c,k){o(c,"sl"+(k<.5?3:4),0,0,190,k>.6?(1-k)*2.5:1)});
  bay({rong:1,id:id,x:giua()+f*30,y:chan()-52,d:f,v:900,r:70,cao:80,xa:kep(W*.6+120,440,640),mult:C.rong,c:k,push:26,rung:8,stun:.3})}]],{nham:1})},
 tlSong:function(d,r){var k=layDu(),v=moVay(d.vay);function f(y){return function(){playSfx("swing");var h=huong();bay({id:"tlSong",x:giua()+h*36,y:chan()+y,d:h,v:720,r:24,xa:d.range-36,mult:d.mult(r),c:k,vay:v,B:150,push:12})}}
  lam("tlSong",.62,[[0,"chuong0"],[.1,"chuong1"],[.27,"chuong0"],[.32,"chuong2"]],[[.11,f(-56)],[.33,f(-48)]])},
 tlGiang:function(d,r){var k=layDu(),v=moVay(d.vay),f=huong(),ds=truoc(260,85,30),x=giua()+f*150,tot=-1;ds.forEach(function(t){var n=ds.filter(function(q){return Math.abs(q.x-t.x)<110}).length+(lonBoss(t)?3:0);if(n>tot){tot=n;x=t.x}});x=kep(x,40,map().width-40);
  var x0=giua(),dx=kep(x-f*34,24,map().width-24),no=false,san=floorUnder(x,chan());playSfx("swing");
  chop(x,san,1.05,function(c,_){var t=this.t;if(t<.24)o(c,"lg0",0,-175,190,t*8);else if(t<.36)o(c,"lg1",0,-165,210);else if(t<.5)dat_(c,"lg2",0,-120*(1-(t-.36)/.14),220);else dat_(c,t<.62?"lg3":t<.8?"lg4":"lg5",0,12,t<.62?250:240,(1.05-t)*5)},0,1);
  lam("tlGiang",.86,[[0,"giang0"],[.14,"giang1"],[.36,"giang2"],[.5,"giang3"]],[[.5,function(){playSfx("no");rung(10);bui(x,chan(),18,80);if(danh(gan(100,90,x),"tlGiang",d.mult(r),{c:k,stun:.6,push:8,tu:x,nang:1}))sangVay(v)}]],{cap:function(t,dt){
   if(t<.56)player.inv=Math.max(player.inv||0,.08);if(t>.62)return;var u=Math.min(1,t/.5),X=x0+(dx-x0)*u;vxDat(kep((X-giua())/Math.max(dt,.008),-900,900),dt);
   var cao=t<.5?104*Math.sin(Math.PI*Math.pow(u,.75)):0,l=floorUnder(giua(),chan())-cao-chan();player.vy=kep(l/Math.max(dt,.008),-900,900);if(cao>2)player.ground=false}})},
 tlDia:function(d,r){var k=layDu(),v=moVay(d.vay),x=giua(),da=[];lam("tlDia",.78,[[0,"chuong3"],[.2,"chuong4"],[.56,"chuong5"]],[[.2,function(){playSfx("no");rung(8);bui(x,chan(),12,40);var y=chan();
  [0,1,2].forEach(function(i){later(i*.11,function(){[-1,1].forEach(function(b){var xx=x+b*(78+i*105);chop(xx,y,.72,function(c,k){dat_(c,"dl"+(k<.12?0:k<.26?1:k<.44?2:k<.62?3:k<.8?4:5),0,12,168+i*14,k>.8?(1-k)*5:1)},0,b);bui(xx,y,5,40)});
   var ds=gan(110+i*105,80,x).filter(function(t){return da.indexOf(t.ref)<0});ds.forEach(function(t){da.push(t.ref)});if(danh(ds,"tlDia",d.mult(r),{c:k,hat:46,push:6,tu:x,nang:1}))sangVay(v);rung(6)})})}]],{nham:1})},
 tlThapBat:function(d,r){var k=layDu(),ev=[],ks=[];for(var i=0;i<18;i++)(function(i){ks.push([i*.2,"lien"+i%4]);ev.push([.07+i*.2,function(){playSfx(i%3?"swing":"hit");if(!tran()){S.vay=Math.max(S.vay,i+1);S.vayT=0}var f=huong(),j=i%3,xx=70+(i*67)%190,yy=-34-(i*29)%52;
   chop(giua()+f*xx,chan()+yy,.34,function(c,k){o(c,"tb"+(k<.5?j:j+3),0,0,(j===2?150:130)*(.7+.3*Math.min(1,k*5)),k>.6?(1-k)*2.5:1)});if(i%4===0)bay({gia:1,x:giua()+f*36,y:chan()-54,d:f,v:760,r:0,xa:300,B:140});
   if(danh(truoc(d.range,90,60),"tlThapBat",d.mult(r),{c:k,push:2,stun:.25,im:i%2,lang:1}))rung(4)}])})(i);
  ks.push([3.6,"chuong3"],[3.85,"lien3"]);ev.push([3.86,function(){var x=giua()+huong()*130;playSfx("no");playSfx("boss");rung(14);chuTo("BẦY RỒNG XUẤT THẾ");chop(x,chan()+8,1.15,function(c,k){dat_(c,"br"+(k<.1?0:k<.24?1:k<.4?2:k<.66?3:k<.84?4:5),0,0,400,k>.85?(1-k)*6:1)},1,1);bui(x,chan(),24,150);danh(gan(270,120,x),"tlThapBat",d.ket(r),{c:k,hat:60,push:14,nang:1})}]);
  lam("tlThapBat",4.4,ks,ev,{nham:1})},
 tlPha:function(d,r){lam("tlPha",.6,[[0,"quet0"],[.12,"quet1"],[.3,"quet2"],[.42,"quet5"]],[[.13,function(){playSfx("swing");vet("vg0",62,-48,150);if(danh(truoc(d.range,75),"tlPha",d.mult(r),{gay:1,push:4}))rung(3)}],[.38,function(){playSfx("swing3");vet("vg1",70,-46,185);if(danh(truoc(d.range,75),"tlPha",d.mult(r),{gay:1,push:16,nang:1}))rung(5)}]])},
 tlTao:function(d,r){lam("tlTao",.6,[[0,"quet3"],[.12,"quet4"],[.26,"quet3"],[.38,"quet5"]],[[.12,function(){playSfx("swing3");vong(giua(),chan(),390,.45);if(danh(gan(d.range,85),"tlTao",d.mult(r),{gay:1,push:46,nang:1}))rung(7)}]])},
 tlMoc:function(d,r){lam("tlMoc",.7,[[0,"moc1"],[.1,"moc0"],[.36,"moc2"]],[[.1,function(){playSfx("swing");var x0=giua(),f=huong(),y=chan(),g=truoc(d.range,72,40),xa=g.length?Math.min(280,Math.max.apply(0,g.map(function(t){return Math.abs(t.x-x0)}))+20):280,fc;
  fc=chop(x0,y-46,.62,function(c){var t=fc.t,l=t<.14?t/.14*xa:t<.26?xa:Math.max(50,xa*(1-(t-.26)/.3));if(t>.5)c.globalAlpha*=Math.max(0,(.62-t)*8);c.strokeStyle="#2f4a1d";c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(40,2);c.lineTo(Math.max(41,l-50),0);c.stroke();c.strokeStyle="#86bf57";c.lineWidth=2.8;c.stroke();o(c,t<.07?"mc0":t<.14?"mc1":t<.26?"mc2":t<.52?"mc3":"mc4",l-20,8,150)});
  later(.16,function(){var n=0;g=g.filter(targetAlive);danh(g,"tlMoc",d.mult(r),{gay:1,stun:.6});g.forEach(function(t){var q=t.ref;if(n>=2+r||!(q.hp>0)||t.kind!=="mob"||lonBoss(t)||q.bmNo||Math.abs(q.y+q.h-y)>40)return;S.keo.push({o:q,t:0,x0:q.x,x1:x0+f*(48+(n++)*9)-q.w/2})});if(g.length)rung(4)})}]])},
 tlVanTruc:function(d,r){var ev=[],ks=[];for(var i=0;i<8;i++)(function(i){ks.push([i*.3,"quet3"],[i*.3+.09,"quet4"],[i*.3+.19,i%2?"quet0":"quet5"]);ev.push([.1+i*.3,function(){playSfx("swing");var x=giua(),y=chan();if(i%2===0)vong(x,y,330,.4);
   for(var n=0;n<3;n++)(function(xx,B,w){chop(xx,y+6,.62,function(c,k){dat_(c,"bg"+(k<.2?3:k<.68?4:5),0,0,B,k>.8?(1-k)*5:1)},w,Math.random()<.5?1:-1);bui(xx,y,3,30)})(x+((n*2-2)*115+rnd(-60,60))*(i%2?1:.55),rnd(170,230),n%2);
   if(danh(gan(d.range,100),"tlVanTruc",d.mult(r),{gay:1,push:-4,im:i%2}))rung(6)}])})(i);ks.push([2.45,"quet5"]);lam("tlVanTruc",2.75,ks,ev,{nham:1})},
 tlAm:function(d,r){lam("tlAm",.95,[[0,"ruou0"],[.2,"ruou1"],[.68,"ruou2"]],[[.55,function(){hoi(C.amHp[0]+C.amHp[1]*r);player.mp=Math.min(maxMp(),player.mp+maxMp()*(C.amMp[0]+C.amMp[1]*r));S.say=C.say;S.du=0;chop(giua(),chan()-46,.5,function(c,k){o(c,"tk0",0,0,150+k*70,(1-k)*2)});tan(giua(),chan()-30,12,26)}]])},
 tlHoa:function(d,r){lam("tlHoa",.85,[[0,"ruou3"],[.2,"ruou4"],[.32,"ruou5"]],[[.32,function(){var f=huong(),da=[];playSfx("no");chop(giua()+f*26,chan()-60,.62,function(c,k){var i=k<.08?0:k<.22?1:k<.44?2:k<.68?3:k<.86?4:5;o(c,"ht"+i,112,0,226,k>.86?(1-k)*7:1)});
  [.04,.15,.26].forEach(function(t,i){later(t,function(){if(danh(truoc(d.range,78,20),"tlHoa",d.mult(r)/3,{push:4,im:i!==1}))rung(4)})})}]])},
 tlBo:function(d,r){var f=huong(),da=[],x0=giua();lam("tlBo",.46,[[0,"bo0"],[.13,"bo1"],[.28,"bo2"],[.38,"bo3"]],[],{nham:1,cap:function(t,dt){if(t<.42)player.inv=Math.max(player.inv||0,.1);vxDat(t<.33&&Math.abs(giua()-x0)<d.range?f*625:f*40,dt);if(t<.36){bongMo(.8);player.vy=Math.min(player.vy,0)}var ds=gan(40,65).filter(function(t){return da.indexOf(t.ref)<0});ds.forEach(function(t){da.push(t.ref)});if(ds.length)danh(ds,"tlBo",d.mult(r),{push:6,stun:.3})}})},
 tlBatTuy:function(d,r){lam("tlBatTuy",1,[[0,"moc3"],[.3,"moc4"],[.55,"moc5"]],[[.4,function(){S.bt=10;S.btT=0;S.btR=r;playSfx("boss");rung(9);chop(giua(),chan()-46,.55,function(c,k){o(c,"tb2",0,0,160+k*190,(1-k)*1.6)});tan(giua(),chan()-20,26,40)}]],{nham:1})}
};
skillDefs.forEach(function(d){if(d.kind==="active")skillActions[d.id]=function(q,r){if(player.skillCast&&player.skillCast.rong)LAM.rong(q,r,d.id);else LAM[d.id](q,r)}});

// ----- 6. Chuỗi 3 đòn gậy: quất, quét, chọc. Phần chung giữ nhịp và sát thương, tầm gậy ở resolvePlayerAttack -----
var DON=[["don0","don1",.34],["don2","don3",.34],["don4","don5",.44]],VET=[["vg0",58,-52,130],["vg1",64,-46,150],["vg2",78,-55,150]];
var _attack=attack;attack=function(){var cu=player.atk,cd=player.cd;_attack();if(player.cd>0&&player.cd!==cd&&player.atk>0&&!player.skillCast){var n=player.attackStage-1;S.don={n:n,t:0};S.a=null;later(.1/attackSpeed(),function(){vet(VET[n][0],VET[n][1],VET[n][2],VET[n][3],.18)})}};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
var _ddTrung=ddTrung;ddTrung=function(ds,wx,wy,nang){_ddTrung(ds,wx,wy,nang);var p=C.gaycho*rank("tlHuyet");ds.forEach(function(d,i){var q=d.ref;if(i<3)toe(q.x+q.w/2,q.y+q.h/2,2,player.face||1,1);if(!d.boss&&!d.yen&&q.hp>0&&Math.random()<p)q.stunT=Math.max(q.stunT||0,tinhAnh(q)?.25:.5)})};
tmVet=function(){return true}; // vệt chém của phần chung không vẽ, đã có vệt gậy riêng
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.tl=[40,-60];
Object.assign(DON_DANH.mau,{t1:"#FBFFE8",t2:"#D9F0A8",t3:"#7DB04A",vien:"#17240C",v1:"#FFFDF2",v2:"#E8F5C0",v3:"#B7DB7A"});

// ----- 7. Mỗi khung hình -----
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);S.gio+=dt;S.vayT+=dt;S.toi=Math.max(0,(S.toi||0)-dt);
 if(player.dead){if(S.vay||S.a||S.say||S.bt||S.ten.length){S.vay=S.say=S.du=S.bt=0;S.a=S.don=null;S.keo=[];S.ten=[]}}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>DON[S.don.n][2])S.don=null}
 S.hatT=S.hatT.filter(function(k){k.t+=dt/.55;if(k.t>=1||!(k.o.hp>0)){k.o.y=k.y;if(k.o.hp>0)bui(k.o.x+k.o.w/2,k.y+k.o.h,3,12);return false}k.o.y=k.y-k.c*4*k.t*(1-k.t);return true});
 if(dialogOpen||player.dead)return;
 S.ten.forEach(function(m){buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 if(S.say>0&&(S.say-=dt)<=0){S.say=0;S.du=0}
 if(S.bt>0){S.btT+=dt;S.bt-=dt;player.hitStun=0;if(S.bt<=0){S.bt=0;hoi(.1*(S.btR||1));chop(giua(),chan()-46,.5,function(c,k){o(c,"tk0",0,0,150+k*80,(1-k)*2)})}}
 S.keo=S.keo.filter(function(k){if(!(k.o.hp>0))return false;k.t+=dt/.28;var e=Math.min(1,k.t);k.o.x=k.x0+(k.x1-k.x0)*e*e;return e<1});
 var a=S.a;if(a){a.t+=dt;if(a.nham)player.hitStun=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
 S.doi=S.vay>=18&&autoCombat?S.doi+dt:0;
 if(autoCombat||pb||player.skillCast||player.atk>0||Math.abs(player.vx)>20||!player.ground||player.hitStun>0)S.ranh=0;else S.ranh+=dt;
};
var _hap=absorbDamage;absorbDamage=function(n){ // say: đỡ đau và tích lực cho chưởng · Bất Túy: HP không xuống dưới 1
 if(hkBia)return _hap(n);if(player.skillCast&&NHAM[player.skillCast.id])n*=1-C.lien;if(S.say>0)n*=1-C.sayGiam;n=_hap(n);if(S.say>0&&n>0)S.du=Math.min(C.duMax,S.du+n/player.maxHp*C.du);
 if(S.bt>0&&n>=player.hp){n=Math.max(0,player.hp-1);if(S.gio-(S.btNoi||-9)>.8){S.btNoi=S.gio;floatDamage(giua(),player.y-34,"BẤT TÚY","#ffc56b")}}return n};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.hatT.forEach(function(k){k.o.y=k.y});S.a=S.don=null;S.keo=[];S.hatT=[];S.ten=[];S.say=S.du=S.bt=0;S.hu=[];S.sau=[];S.bong=[]};

// ----- 8. Vẽ người -----
var NHAM={tlThapBat:1,tlVanTruc:1};
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.3?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";
 if(p.dodgeTime>0)return p.dodgeTime>.08?"bo0":"bo2";if(S.don){var D=DON[S.don.n];return S.don.t<.1?D[0]:D[1]}
 if(p.blocking)return "moc2";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<-60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/150000%1*6);if(p.landFx>.1)return "nhay3";
 if(S.ranh>9){var t=(S.ranh-9)%9;return "ngoi"+(t<4?0:t<5.6?1:t<7?2:3)}
 return "dung"+[0,1,2,1][Math.floor(now/385)%4]}
var KB={hl_than_thuong:["g30","Hắc Long Cốt Trượng"],tv_tram_quan:["g31","Bạch Hổ Trượng"],ct_kiem:["g32","Chu Tước Vũ Trượng"],tb_cuu_tiet:["g20","Lôi Phù Trượng"],tl_bao_chua:["g21","Huyết Lang Trượng"],kl_giac_kiem:["g22","Kỳ Lân Giác Trượng"],th_thai_a:["g23","Hàm Dương Trượng"],vd_tuoc_danh:["g23","Tước Danh Trượng"]};
function gayDang(){var it=equipment.weapon;if(!it||tran())return "g00";if(boCua(it))return KB[it.itemKey]?KB[it.itemKey][0]:"g00";return vkMa(it)[0]}
function sang(c,x,y,r,al){var g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,"rgba(255,214,130,"+al+")");g.addColorStop(.4,"rgba(250,160,50,"+al*.45+")");g.addColorStop(1,"rgba(240,130,20,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
// Rồng hổ phách quấn quanh tay: danh hiệu càng cao càng rõ, cấp 70 thành rồng đủ thân. truocNguoi: nửa vòng trước hay sau
function rongTay(c,mo,t,truocNguoi){if(!mo||!co(ANH.fx))return;var u=t*.9,al=[0,.28,.38,.48,.58,.68,.8,.95][mo],w=[0,56,62,68,68,74,82,0][mo];
 if(mo>=7){c.save();c.beginPath();c.rect(-120,truocNguoi?-44:-140,240,truocNguoi?64:96);c.clip();c.globalAlpha*=truocNguoi?.5:.6;o(c,Math.floor(t*4)%2?"tk4":"tk5",0,-50,158+Math.sin(t*2.4)*3);c.restore();return}
 for(var i=0;i<(mo>=4?2:1);i++){var g=u+i*Math.PI,X=Math.cos(g),Y=Math.sin(g);if(Y>0!==truocNguoi)continue;var q=TLA.fx.m["ro"+[0,1,2,1][Math.floor(t*7+i*2)%4]],e=w*q[3]/q[2];c.save();c.translate(X*(mo<4?34:24),-52+Y*8+i*14);c.scale(Y>0?-1:1,1);c.globalAlpha*=al;c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],-w/2,-e/2,w,e);c.restore()}}
skinMa=function(){return "tl"};dhMaCua=function(){return "tl"};mdSkin=function(){return "tl"};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 if(!co(ANH.nv)||!co(ANH.gay))return false;var t=now/1000,mo=danhHieu.mo,f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air),song=!p.dead;c.save();c.translate(0,SKIN_CHAN);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 if(song&&!S.a)rongTay(c,mo,t,false);
 c.save();c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.8;c.save();c.scale(K,K);tlVeNguoi(c,ANH.nv,ANH.gay,k,gayDang());c.restore();
 if(song&&mo&&S.a){c.globalCompositeOperation="lighter";var m=TLA.nv.m[k];sang(c,(m[2]-TLA.nvm[k][0])*K*.8,-58,14+mo*3,.16+.05*mo)}c.restore();
 if(song&&!S.a)rongTay(c,mo,t,true);c.restore();return true};
function veBong(b){if(!co(ANH.nv))return;
 var q=TLA.nv.m[b.k_],m=TLA.nvm[b.k_];ctx.save();ctx.globalAlpha=(1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*K,K);ctx.drawImage(oMau(ANH.nv,"#e8a04a",q),0,0,q[2],q[3],-m[0],-q[3],q[2],q[3]);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l));ctx.restore()})}
function veTen(m){ctx.save();ctx.translate(m.x,m.y);ctx.scale(m.d,1);var k=Math.min(1,m.di/m.xa);
 if(m.rong){if(co(ANH.fx)){var q=TLA.fx.m["ro"+[0,1,2,1][Math.floor(m.t*9)%4]],w=400,e=w*q[3]/q[2];ctx.globalAlpha=Math.min(1,m.t*6,m.ve?Math.max(0,(m.xa+260-m.di)/120):1);ctx.drawImage(ANH.fx,q[0],q[1],q[2],q[3],-w+70,-e/2+Math.sin(m.t*7)*5,w,e)}}
 else o(ctx,m.di<34?"sl0":Math.floor(m.t*13)%2?"sl1":"sl2",-m.B*.12,0,m.B,k>.85?(1-k)*6.6:1);ctx.restore()}
function veKhi(b){if(player.dead)return;var x=giua(),y=chan(),t=S.gio;if(S.say>0){ctx.save();ctx.translate(x,y-40);ctx.beginPath();ctx.rect(-90,b?-60:2,180,62);ctx.clip();o(ctx,Math.floor(t*5)%2?"tk1":"tk2",0,0,118,Math.min(.85,S.say*1.2));ctx.restore()}
 if(!b&&S.bt>0){ctx.save();ctx.translate(x,y-48);ctx.scale(huong(),1);o(ctx,S.btT<.18?"tk3":Math.floor(t*4)%2?"tk4":"tk5",0,0,172+Math.sin(t*5)*4,Math.min(.95,S.bt*1.5));ctx.restore()}}
function vayRong(c,x,y,r,s,day){c.beginPath();c.moveTo(x-r*.8,y-r);c.quadraticCurveTo(x,y-r*.5,x+r*.8,y-r);c.quadraticCurveTo(x+r,y+r*.5,x,y+r*1.3);c.quadraticCurveTo(x-r,y+r*.5,x-r*.8,y-r);c.closePath();c.fillStyle=s?(day?"#ffd36e":"#f0902a"):"rgba(30,22,14,.7)";c.strokeStyle=s?"#3a1c05":"rgba(255,226,170,.35)";c.lineWidth=r*.3;c.fill();c.stroke()}
function veVay(){if(player.dead||S.vay<=0||tran())return;var day=S.vay>=18,a=day?1:Math.min(1,4.5-S.vayT);if(a<=0)return;ctx.save();ctx.globalAlpha=a;for(var i=0;i<18;i++)vayRong(ctx,giua()+(i-8.5)*5,chan()-110-Math.cos(i/17*Math.PI-Math.PI/2)*7+(day?Math.sin(S.gio*8+i*.7)*1.2:0),3.1,i<S.vay,day);ctx.restore()}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người, trước quái
 _veTren(base);ctx.save();ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";lop(S.sau);S.bong.forEach(veBong);veKhi(1);S.ten.forEach(veTen);lop(S.hu);ctx.restore()};
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";veKhi(0);veVay();S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
// Danh hiệu: tên riêng, không đổi trang phục
var DH_MO=["Hơi rồng hổ phách mờ quanh tay.","Hơi rồng rõ đầu, rõ đuôi.","Tay sáng khi ra chưởng.","Hai con rồng nhỏ quấn quanh người.","Rồng hiện vảy, bay chậm quanh tay.","Đôi rồng sáng rực.","Rồng lớn đủ thân cuộn quanh người."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=TLA.i.mat});
var DS=NV_TEN_DH[5],TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=DS[i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","RỒNG QUANH TAY"));p.appendChild(mk("div","dhKe",danhHieu.mo?DH_MO[Math.min(6,danhHieu.mo-1)]:"Có danh hiệu thì hơi rồng bắt đầu hiện quanh tay, danh hiệu càng cao rồng càng rõ."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,danhHieu.mo-1)]+" +1% HP, +1% công"};

// ----- 9. Vũ khí: cùng chỉ số, đổi tên và hình thành gậy; cây đang mặc hiện trên tay -----
var I=TLA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I[KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"VIT")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"VIT")});
[["shu","g13"],["wei","g14"],["wu","g15"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["g10","Khô Trúc Trượng"],["g11","Ngân Hoàn Trượng"],["g12","Lam Tinh Trượng"]],TP={shu:["g13","Bạch Hạc Trượng"],wei:["g14","Huyền Thiết Trượng"],wu:["g15","Xích Lân Trượng"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k=vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I[vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 10. Nút chiêu: số vảy, dòng trạng thái -----
var nhan3=[],dong=mk("span");dong.id="tlBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho tlNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var s=mk("style");s.textContent=".tlGoi{box-shadow:0 0 0 2px #ffd36e,0 0 14px 3px #ff9d2fcc!important}.tlNho.day{color:#ffd36e}#tlBuff{color:#ffd08a}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;var mo=tran();
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],c=!mo&&CHUONG[id],day=c&&S.vay>=18,t=c?day?"RỒNG":S.vay+"/18":"";
  uiSet("tlN"+i,t+"|"+day,function(){e.textContent=t;e.className="tmNho tlNho"+(day?" day":"");el("skill"+(i+1)).classList.toggle("tlGoi",!!day)})});
 var b=[];if(S.vay>0&&!mo)b.push(S.vay>=18?"🐉 Đủ 18 vảy: ra chưởng để gọi rồng":"🐉 Vảy "+S.vay+"/18");if(S.say>0)b.push("🍶 Say "+Math.ceil(S.say)+"s"+(S.du>.005?" · chưởng +"+Math.round(S.du*100)+"%":""));if(S.bt>0)b.push("Bất Túy "+Math.ceil(S.bt)+"s");
 uiSet("tlKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong)};

// ----- 11. Auto: móc, lật đất, giáng chưởng; đủ vảy thì chờ quái đứng hàng -----
["tlTK","tlHT","tlCho"].forEach(function(k){if(farmPrefs[k]===undefined)farmPrefs[k]=true});
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 function dong(t,s,k,id){return farmRow(t,s,farmToggle(id,function(){return farmPrefs[k]!==false},function(v){farmPrefs[k]=v}))}
 [mk("div","qHead","CHIÊU CỦA TÚY LONG"),dong("Dùng tuyệt kỹ","Thập Bát Thức và Vạn Trúc khi gặp boss hoặc đông quái, Bất Túy khi HP dưới 20%.","tlTK","autoTlTK"),dong("Uống rượu","Túy Ẩm khi HP dưới 70% hoặc nội lực dưới 30%.","tlHT","autoTlHT"),dong("Chờ thả rồng","Đủ 18 vảy thì chờ tối đa 2 giây cho quái đứng thành hàng.","tlCho","autoTlCho")].forEach(function(e){p.insertBefore(e,n)})};
function raO(id,f){var i=skillSlots.indexOf(id);if(i<0||!skillReady(id))return false;if(f)player.face=f;return castSkill(i)}
function san(id){return skillSlots.indexOf(id)>=0&&skillReady(id)}
BUFF_TRUOC=[{id:"tlAm",con:function(){return S.say>0}}];
autoSelfSkill=function(){
 var hp=player.hp/player.maxHp,t=autoTarget,x=giua(),dich=t&&t.kind!=="loot"&&Math.abs(t.ref.x+t.ref.w/2-x)<420&&Math.abs(t.ref.y+t.ref.h-chan())<160;
 if(player.climbing||t&&t.kind==="bia")return false; // đang bóc bùa ở bia thì đứng yên
 if(farmPrefs.tlTK!==false&&hp<.2&&!(S.bt>0)&&gan(420,160).length&&raO("tlBatTuy"))return true;
 if(farmPrefs.tlHT!==false&&!(S.say>0)&&(hp<.7||dich&&player.mp<maxMp()*.3)&&raO("tlAm"))return true;
 if(!player.ground||!dich)return false;
 if(hp<.35&&S.bt<=0&&gan(120,80).length>=3){var f=gan(300,80).filter(function(q){return q.x>x}).length*2>gan(300,80).length?-1:1;if(x+f*220>30&&x+f*220<map().width-30&&!(pb&&dtTrongLua(x+f*200,10))&&raO("tlBo",f))return true}
 return false};
autoCastSkill=function(t,dx,dy){
 if(pb&&(pbDeDoa()||dtTrongLua(giua(),4)))return false;
 var a=Math.abs(dx),b=Math.abs(dy),d=dx<0?-1:1,x=giua(),to=lonBoss(t)||t.ref.elite||t.ref.anTu,ds=gan(640,82);if(b>110)return false;
 function n(r,f){return ds.filter(function(q){var e=(q.x-x)*(f||1);return f?e>-20&&e<r:Math.abs(e)<r}).length}
 var g2=n(300,-d)>n(300,d)&&!to?-d:d; // quay về phía đông quái hơn
 if(S.vay>=18){var hang=n(520,g2);if(to&&a<420||hang>=3||farmPrefs.tlCho===false||S.doi>C.cho&&hang){if(["tlSong","tlDia","tlGiang"].some(function(id){return raO(id,to?d:g2)}))return true}else if(raO("tlMoc",g2))return true}
 var chuong=S.vay<18;
 if(farmPrefs.tlTK!==false){if((to&&a<300||n(320,g2)>=4)&&raO("tlThapBat",to?d:g2))return true;if((to&&a<330||n(340)>=5)&&raO("tlVanTruc"))return true}
 if(ds.filter(function(q){var e=(q.x-x)*g2;return e>90&&e<280&&!lonBoss(q)}).length>=2&&raO("tlMoc",g2))return true;
 if(chuong){if((n(310)>=2||to&&a<300)&&raO("tlDia"))return true;if((n(250,d)>=2||to||n(120)>=1)&&a<260&&!(pb&&dtTrongLua(x+dx,10))&&raO("tlGiang",d))return true}
 if((n(215,g2)>=2||to&&a<215)&&raO("tlHoa",to?d:g2))return true;
 if((n(175)>=3||to&&a<170)&&raO("tlTao"))return true;
 if(chuong&&a<290&&raO("tlSong",to?d:g2))return true;
 if(a<215&&raO("tlHoa",d))return true;
 if(a<145&&b<70&&raO("tlPha",d))return true;
 return false};
// đang ra Thập Bát Thức hoặc Vạn Trúc thì quay mặt và bước theo mục tiêu
var _buocAuto=autoCombatStep;autoCombatStep=function(dt){var c=player.skillCast,t=autoTarget;if(!c||!NHAM[c.id]||!t||t.kind==="loot"||!(t.ref.hp>0))return _buocAuto(dt);
 var dx=t.ref.x+t.ref.w/2-giua();if(Math.abs(dx)>40)c.face=player.face=dx<0?-1:1;var d=Math.abs(dx)>120&&Math.abs(t.ref.y+t.ref.h-chan())<20?Math.sign(dx):0,f=playerPlatform(),p=f>0&&map().platforms[f];if(p&&(giua()+d*24<p.x||giua()+d*24>p.x+p.w))d=0;return pb?pbTranh(d):xbTranh(ndTranh(d))};

// ----- 12. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=5;return r};
mdTenHien=function(){return tenNV||"Túy Long"};
mdTenNgau=function(){var h1=["Túy","Lạc","Cửu","Đại","Tửu","Hồ","Phong","Khất"],t=["Long","Tử","Khách","Hồ","Cái","Thạch","Tiếu","Vân"],r,a,b;do{a=h1[Math.floor(Math.random()*8)];b=t[Math.floor(Math.random()*8)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Thiếu hiệp|Đại hiệp/g,"Tráng sĩ").replace(/thiếu hiệp|đại hiệp/g,"tráng sĩ").replace(/ngoại hình mới, /g,"rồng quanh tay rõ hơn, ").replace(/Du Hiệp/g,DS[0]).replace(/Nghĩa Sĩ/g,DS[1]).replace(/Kiếm Khách/g,DS[2]).replace(/Kiếm Thánh/g,DS[6])}
function loiNang(s){return s.replace(/Đẹp trai ghê/g,"Phong trần ghê").replace(/Đường kiếm/g,"Đường gậy")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=DS[a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("để chém liên tục","để đánh liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Túy Long";mdMoTen("Người ta gọi lão khất cái là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["tlSong","tlDia","tlTao","tlThapBat"];
window.TL_THU={S:S,C:C,def:defTong,vit:vit,gay:gayDang};
})()}
// =====================================================================
// TÚY LONG, CỐT TRUYỆN (v6.40): lời riêng, chuỗi Bầu rượu không cạn, trailer, trận giữ cầu
// =====================================================================
if(TLG){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",MT="npc_ma_thiet",Q=questById,S=window.TL_THU.S;

// ----- 1. Người nói -----
NPC_ANH.tl={img:newImg(TLA.i.mat),m:[[0,0,128,305]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="tl"?mdTenHien():_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Tráng sĩ tỉnh rồi à? Lúc lão vớt lên, một tay tráng sĩ nắm mảnh vải có dấu đầu hổ này, tay kia ôm bầu rượu, gỡ mãi không ra. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[["tl","Rượu còn là tốt rồi! Lão trượng làm một ngụm không?"],[LB,"…Thôi. Rượu ấy tráng sĩ cứ giữ lấy mà uống."],["mun","Mun ngửi bầu rượu nào… Thôi, Mun đứng xa một chút."]]},
 luyen_vo:{done:"Đứng không vững mà gậy nào cũng trúng. Ta dạy võ ba mươi năm, chưa thấy ai say giỏi như ngươi. Trinh sát ở Đào Nguyên đang cần người như thế.",sau:[["tl","Lão khất cái mà tỉnh thì đánh dở lắm, sư phụ đừng thử."]]},
 don_duong:{them:[["tl","Sơn tặc mà không đứa nào chịu cướp bầu rượu. Khinh nhau quá!"]]},
 the_tre:{them:[["tl","Tìm kẻ trốn quân? Ta có trốn đâu. Ta chỉ quên đường về thôi."]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình ngươi."],["tl","Giữ cổng à… Hình như có lần ta cũng đứng chặn một chỗ như thế này."],["mun","Mun ngửi thử nào… Lạ ghê, không nghe mùi người. Chỉ nghe mùi rượu, với mùi nhang."]]},
 du_hiep:{moi:[[LB,"Cả làng hỏi lão nhặt ai về. Lão bảo: một người say. Họ cười, mà không ai dám lại gần. Đi đi, để họ có cái tên mà gọi."]],xong:[[LB,"Nghe không? Hành Khất, cả làng gọi thế đấy! Muốn biết mình từ đâu tới thì sang Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["tl","Hành khất thì đúng rồi còn gì! Khen ta mà như không khen."]]},
 son_tac:{them:[["tl","Xác tự đi mất à? Vậy chắc còn khát. Để ta rót cho cái bãi một chén."]]},
 lenh_bai:{sau:[["tl","Đọc chậm thôi. Mỗi cái tên, lão khất cái mời một ngụm."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn tráng sĩ. Đưa tay đây ta xem mạch cho. …Rượu này tráng sĩ uống từ bao giờ? Bầu nhỏ thế kia mà. Thôi, thuốc này tráng sĩ không cần uống đâu.",sau:[["tl","Từ hôm tỉnh dậy. Uống mãi không hết, sướng thật!"],[HN,"…Ừ. Sướng thật."]]},
 a_tu:{them:[["tl","Người lính ấy uống với ta một chén. Hắn khen rượu có vị nước mắt. Khen kiểu gì lạ đời."]]},
 nghia_si:{them:[["tl","Đi hang thì đi. Trong đó có ai bán đồ nhắm không?"]]},
 dep_khan_vang:{sau:[["tl","Đắp lại mộ đi, Lục huynh đệ. Nhớ rót cho ông ấy chén rượu. Nằm không thì buồn lắm."]]},
 loi_bia:{them:[["tl","Canh một con đường. Nghe quen quá. Canh đường thì phải có rượu mới đứng lâu được."]]},
 hang_o:{sau:[["tl","Mời hắn một chén mà hắn không có miệng để uống. Tội nghiệp."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Ngươi cũng nghe tiếng gọi, phải không?” …Hắn hỏi tráng sĩ à? Có ai gọi tráng sĩ đâu, đúng không?",sau:[["tl","Có chứ. Mà toàn giọng con nít."]]},
 kiem_khach:{xong:[["boss","Bọn ta khát bốn trăm năm. Sao bầu của ngươi lúc nào cũng đầy?"],["tl","Ta cũng đang muốn hỏi đây."],[LB,"Trúc Bổng Hiệp rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."],["tl","Uống hết bầu này là ta về."],[LB,"…Câu ấy, tráng sĩ hay nói lắm à?"]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên mà còn thở, lại còn say. Hiếm đấy. Ta là Triệu Dực. Sang Quan Độ đi, ta đang thiếu người gan."],["tl","Gan thì nhiều. Đồ nhắm thì thiếu."]]},
 do_tham:{sau:[["tl","Đếm lính làm gì cho mệt. Mời mỗi đứa một chén là biết ngay đứa nào còn sống."]]},
 o_sao:{sau:[["tl","Đốt một kho gạo. Hồi trước, chừng ấy gạo ta nuôi bọn nhỏ được mười năm."],[TD,"Bọn nhỏ nào?"],["tl","…Uống đi."]]},
 thu_nha:{xong:[["","Trong bọc có một lá thư không đề tên người nhận, chỉ vẽ một bầu rượu. Nét vẽ của trẻ con."],["tl","“Bọn cháu qua cầu rồi. Bọn cháu đợi ở gốc đa. Ông về nhanh nhé.”"],[TD,"Thư của ai thế?"],["","Lần đầu tiên, {ten} không cười."]]},
 dao_di_dau:{them:[["tl","Đào mãi về phía tây. Bọn nhỏ của ta thì đi về phía đông. Vậy là tốt."]]},
 dh_do_uy:{xong:[[TD,"Ngự Long Sứ! Cả ba mươi người đều còn đây. Ngươi cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["tl","Lạc Dương à. Dưới gầm cầu bên ấy có chỗ ngủ ấm lắm."]]},
 tra_no:{loi:[[.3,"lu_bo","Kẻ ăn mày. Ngươi xin ta một canh giờ, ta nhớ mãi."],[.31,"tl","Ta có trả lại đâu mà ngươi đòi!"],[.6,"lu_bo","Hôm ấy ngươi ngã rồi, mà ta vẫn không qua cầu. Ta đứng đợi ngươi dậy. Ngươi không dậy."]],xong:[["","Lữ Bố ngã xuống. Lần này bạn là người đứng lại."],["tl","Hắn nói bậy. Ta đang đứng sờ sờ đây còn gì. Phải không?"],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]]},
 no_diem:{sau:[["tl","Nghỉ được là phúc. Ta thì còn dở bầu rượu, chưa nghỉ được."]]},
 phi_tuong:{them:[["tl","Để ta nhắn cho. Còn ngươi, uống với ta một chén, coi như huề cái canh giờ kia."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],["tl","Nhan huynh, chén này tiễn huynh."],[TD,"Ba quân đang hô tên ngươi đấy, Túy Hiệp! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ ngươi ở thôn."]]},
 bia_tay_thanh:{done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Trước bia có chén rượu ai mới rót. Ngươi tự xem đi."},
 ky_lan_khoc:{them:[["tl","Cúi đầu làm gì, anh bạn. Lại đây, liếm một ngụm cho ấm bụng."]]},
 kho_nhuc_ke:{sau:[["tl","Lão huynh chịu đòn giỏi thật! Ta thì phải uống mới chịu được."]]},
 chat_xich:{done:"Đường gậy khá lắm! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém."},
 thuyen_khong_lai:{them:[[HC,"Rượu của ngươi đâu, rót cho lão một chén. …Phì! Mặn như nước mắt."],["tl","Mặn à? Ta uống ở đâu cũng thấy một vị khác. Ở đây thì đúng là mặn."]]},
 van_nguoi:{them:[["tl","Một vạn ba nghìn chén. Rót tới sáng cũng được, rượu này không cạn đâu."]]},
 dh_dai_tuong:{loi2:"Ngươi còn uống được à? Người chết như ta, rượu rót xuống sông mới tới miệng.",xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy. Còn rượu thì người khác nuôi."],["","Bạn cầm bầu rượu lên lắc. Vẫn đầy."],[HC,"Long Đầu Bang Chủ, cửa Tần Lăng mở rồi! Nhưng ngươi về thôn trước đi. Lão thấy mặt ngươi trắng bệch."]]},
 loi_luu_ba:{done:"Sái Mạo nói với tráng sĩ rồi à. Để bầu rượu xuống đây. Lão biết sớm muộn gì cũng phải kể."},
 cua_lang:{loi:[[.3,"thong_soai","Kẻ trốn quân. Ta đợi ngươi lâu rồi. Khoan… Ai rót rượu cho ngươi?"],[.31,"tl","Bọn nhỏ nhà ta. Ghen không?"],[.6,"thong_soai","Tám nghìn quân của ta, bốn trăm năm không ai rót cho một chén."]]},
 giu_den:{xong:[[TP,"Giữ được rồi! Ba mươi năm nay ta chưa đánh trận nào đáng như trận này."],["mun","Mun cũng cào được một tên! Cào vào ủng thôi, nhưng mà cào rồi."],["tl","Lần này giữ xong mà vẫn còn đứng. Khá hơn lần trước rồi."],[LB,"Đèn còn. Lửa nhỏ hơn trước, mà vẫn còn. Đi thôi, phải cắt từ gốc."]]},
 song_ngung:{xong:[["hoa_hau","Ta… không phải chèo nữa à? Được. Vậy ta ngủ đây."],[HC,"Sông chảy xuôi rồi! Uống với lão một chén đã. Mặn cũng uống!"],["tl","Cạn!"]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Trẫm gọi thì phải tới! Một kẻ ăn mày mà dám không tới?"],[.34,"tl","Ta ăn mày, có ăn lương của bệ hạ đâu mà bệ hạ gọi."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["tl","Doanh Chính. Mẹ gọi về kìa. Con nít đứa nào chơi khuya cũng phải về."],["thuy_hoang","…Mẹ gọi. Trẫm về."],["","Trong bầu chỉ còn nghe tiếng sóng sánh rất khẽ. Lần đầu tiên, rượu vơi đi."],[LB,"Túy Long Tửu Thánh. Thiên hạ gọi tráng sĩ như thế đấy. Về thôn đi, có người đang chờ."]]},
 binh_an:{done:"Tráng sĩ về đúng lúc lắm. Đèn sắp cạn dầu rồi, lão không châm thêm nữa. Bầu rượu còn không? Lại đây ngồi với lão."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them);if(r.loi2&&q.loi&&q.loi[1])q.loi[1]=[q.loi[1][0],q.loi[1][1],r.loi2]});
Q.chat_xich.ask=Q.chat_xich.ask.replace("chém đứt","đập gãy");Q.chat_xich.moi.forEach(function(l){l[1]=l[1].replace("chém đứt","đập gãy")});Q.chat_xich.desc=Q.chat_xich.desc.replace("Chém đứt","Đập gãy");
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});return ok};

// ----- 3. Chuỗi phụ Bầu rượu không cạn: tự nhận, tự xong -----
var CH=[
 {id:"bau_men",name:"Thứ men lạ",giver:HN,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Hoa Nương muốn biết rượu trong bầu nấu bằng gì. Gom hèm rượu của bọn cướp ở Trác Quận để so.",
  moi:[[HN,"Cho ta ngửi bầu rượu của tráng sĩ một chút. Lạ lắm. Bọn cướp cũng nấu rượu trong rừng, tráng sĩ lấy ít hèm về cho ta so."]],xong:[[HN,"Không giống. Rượu của tráng sĩ mỗi lần ngửi một mùi. Lúc nãy là gạo nếp, giờ lại là ngô."],["tl","Thì mỗi hôm nó ngon một kiểu!"],[HN,"Như thể mỗi hôm có một người khác nấu."]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Hèm Rượu (từ quái Trác Quận)"}]},
 {id:"bau_nhang",name:"Mùi nhang trong hang",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Trong Hắc Phong Động thoảng mùi nhang, giống mùi trong bầu rượu. Tìm nơi mùi ấy bay ra.",
  moi:[["tl","Trong hang có mùi nhang. Mà khoan… mùi này từ bầu rượu của ta ra."]],xong:[[HP,"Chỉ có một bó nhang cháy dở, ai đó cắm cho lính của ta. Nhang cúng với rượu cúng, mùi quyện vào nhau là vậy đấy."],["tl","Ngươi nói rượu gì?"],[HP,"Rượu cúng. Rót xuống đất cho người chết. Sao thế?"],["tl","Không sao. Tự nhiên thấy lạnh."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Bó Nhang Cháy Dở (từ quái Hắc Phong)"}]},
 {id:"bau_bat",name:"Cái bát mẻ",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Lính Viên nhặt được một cái bát mẻ có khắc hình đầu rồng. Tìm lại cái bát ấy.",
  moi:[[TD,"Lính Viên có đứa ăn cơm bằng bát khắc đầu rồng. Dân bảo đó là dấu của đám hành khất Lạc Dương. Người của ngươi à?"]],xong:[["tl","Bát của thằng Tí Sún. Nó mẻ răng, ta mẻ bát cho nó khỏi tủi."],["tl","Mười tám đứa, mười tám cái bát. Mỗi chưởng của ta cũng đặt theo tên một đứa."],[TD,"Giờ chúng ở đâu?"],["tl","Qua cầu rồi. Qua cầu là sống. Ta đã hứa uống hết bầu này thì về."]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Bát Khắc Đầu Rồng (từ Viên Quân)"}]},
 {id:"bau_cau",name:"Cây cầu cũ",giver:TU,sau1:"tra_no",cap:40,lv:44,gold:3000,stones:6,desc:"Cây cầu ngoài thành Lạc Dương vẫn còn. Thắng Diệt Đổng Trác thêm một lần để ra tới đó.",
  moi:[[TU,"Cây cầu ngoài thành vẫn còn. Muốn ra đó thì phải qua Đổng Trác lần nữa. Ngươi có chắc muốn xem không?"]],xong:[["","Ván cầu còn hằn vết kích. Đầu cầu có một nấm đất nhỏ, trước nấm đất xếp mười tám cái chén. Chén nào cũng còn ướt."],["tl","Đứa nào nghịch, đắp mộ ngay đầu cầu thế này."],["","Không ai trả lời. Trong bầu, rượu lại đầy thêm một chút."],[TU,"…Về thôi. Lưu Bá chờ cơm."]],goals:[{k:"phoban",ma:"dong_trac",n:1,moiTinh:1,label:"Thắng Diệt Đổng Trác, ra cây cầu cũ"}]}
];
CH.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Bầu rượu không cạn",tuTra:true,share:.8,after:[q.sau1].concat(i?[CH[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
function nhanMoi(q){var ok=acceptQuest(q.id);if(ok&&q.goals[0].moiTinh){questState[q.id].c[0]=0;questState[q.id].s="active"}return ok}
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<CH.length;i++){var q=CH[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(nhanMoi(q))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};

// ----- 4. Tranh: bảy cảnh vẽ, tấm bia ghép từ hình có sẵn -----
var VTR={"1": "@@anh/VTR_tuy_long/1.webp@@", "2": "@@anh/VTR_tuy_long/2.webp@@", "3": "@@anh/VTR_tuy_long/3.webp@@", "4": "@@anh/VTR_tuy_long/4.webp@@", "5": "@@anh/VTR_tuy_long/5.webp@@", "6": "@@anh/VTR_tuy_long/6.webp@@", "lat": "@@anh/VTR_tuy_long/lat.webp@@", "ket": "@@anh/VTR_tuy_long/ket.webp@@"},LAN=TR_GOC["7"],nv=newImg(TLA.nv.u),gay=newImg(TLA.gay.u),MUC={};
function nguoi(g,k,x,y,cao,f){if(!qdCo(nv)||!qdCo(gay))return;var s=cao/300;g.save();g.translate(x,y);g.scale((f<0?-1:1)*s,s);g.imageSmoothingQuality="high";tlVeNguoi(g,nv,gay,k,"g00");g.restore()}
function toi(ma,im,q,mau){var c=MUC[ma];if(c||!qdCo(im))return c;c=MUC[ma]=document.createElement("canvas");c.width=q[2];c.height=q[3];var h=c.getContext("2d");h.drawImage(im,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);h.globalCompositeOperation="source-atop";h.fillStyle=mau;h.globalAlpha=.55;h.fillRect(0,0,q[2],q[3]);return c}
var DAN=["npc_hoa_nuong","npc_a_phuc","npc_do_lao","npc_luc_an","npc_tuan_du"];
function dan(g,i,x,y,cao,f,mau){var o=NPC_ANH[DAN[i%DAN.length]],q=o&&o.m[0],c=o&&toi("dan"+i%DAN.length+mau,o.img,q,mau),k=cao/(q?q[3]:1);if(!c)return;g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(c,-q[2]*k/2,-cao,q[2]*k,cao);g.restore()}
function chen(g,x,y,r){g.fillStyle="#3a241a";g.beginPath();g.ellipse(x,y,r,r*.34,0,0,7);g.fill();g.fillStyle="#c9a06a";g.beginPath();g.moveTo(x-r,y);g.quadraticCurveTo(x-r*.7,y+r*.9,x,y+r*.9);g.quadraticCurveTo(x+r*.7,y+r*.9,x+r,y);g.ellipse(x,y,r,r*.34,0,0,Math.PI);g.fill();g.fillStyle="#f0d9a0";g.beginPath();g.ellipse(x,y+r*.05,r*.8,r*.24,0,0,7);g.fill()}
function veBia(g,w,h){trNen(g,DT_NEN_ANH.cong.img,w,h,1.15,.6);trDoc(g,w,h,"#f0a05a66","#3a1a1888");trSang2(g,w*.12,h*.3,640,"#ffd08a99");
 g.fillStyle="#6d675f";g.beginPath();g.moveTo(w*.56,h*.8);g.lineTo(w*.56,h*.1);g.quadraticCurveTo(w*.67,h*-.02,w*.78,h*.1);g.lineTo(w*.78,h*.8);g.fill();g.fillStyle="#7f786e";g.fillRect(w*.575,h*.1,w*.19,h*.68);g.strokeStyle="#4a453f";g.lineWidth=5;for(var i=0;i<8;i++)for(var j=0;j<4;j++){g.beginPath();g.moveTo(w*(.59+i*.022),h*(.12+j*.075));g.lineTo(w*(.59+i*.022)+(i*7+j*5)%9-4,h*(.165+j*.075));g.stroke()}
 g.strokeStyle="#3a332c";g.lineWidth=7;g.beginPath();g.arc(w*.67,h*.555,38,0,7);g.moveTo(w*.67+24,h*.555-60);g.arc(w*.67,h*.555-60,24,0,7);g.moveTo(w*.67,h*.555-84);g.lineTo(w*.67+6,h*.555-102);g.stroke();chen(g,w*.67,h*.745,44); // bầu rượu khắc ở dòng cuối, chén rượu trước bia
 mdNpc(g,TU,w*.2,h*.78,370,1);nguoi(g,"dung0",w*.42,h*.78,405,1)}
function lao(g,x,y,cao){var e=ELDER.m[0];if(!qdCo(ELDER.img))return;var k=cao/e[3];g.drawImage(ELDER.img,e[0],e[1],e[2],e[3],x-e[2]*k/2,y-cao,e[2]*k,cao)}
function veDen(g,w,h,tat){mdPhu(g,w,h,"#1b100c");trSang2(g,w*.5,h*.46,tat?420:760,tat?"#ffb85a55":"#ffb85acc");g.fillStyle="#2c1a12";g.fillRect(0,h*.68,w,h*.32);
 g.strokeStyle="#00000038";g.lineWidth=6;for(var i=1;i<11;i++){g.beginPath();g.moveTo(w*i/11,0);g.lineTo(w*i/11,h*.68);g.stroke()}
 lao(g,w*.3,h*.76,370);nguoi(g,tat?"dung0":"ruou1",w*.72,h*.76,405,-1);
 g.fillStyle="#5a3a22";g.fillRect(w*.42,h*.62,w*.16,h*.03);g.fillRect(w*.44,h*.65,w*.012,h*.12);g.fillRect(w*.55,h*.65,w*.012,h*.12);
 g.fillStyle="#b98a4a";g.beginPath();g.ellipse(w*.5,h*.61,46,14,0,0,7);g.fill();var a=tat?22:46;g.fillStyle="#ffcf6a";g.beginPath();g.moveTo(w*.5-a*.36,h*.595);g.quadraticCurveTo(w*.5-a*.2,h*.595-a,w*.5,h*.595-a*1.7);g.quadraticCurveTo(w*.5+a*.45,h*.595-a*.7,w*.5+a*.36,h*.595);g.fill()}
function veVe(g,w,h){trNen(g,thonBackdrop,w,h,1.05,.62);trDoc(g,w,h,"#ffe9b022","#8a4a2033");trSang2(g,w*.72,h*.32,700,"#fff2c8aa");lao(g,w*.18,h*.75,350);nguoi(g,"dung0",w*.38,h*.76,410,1);
 for(var i=0;i<9;i++)dan(g,i,w*(.56+i*.052),h*(.7+i%3*.035),190+i*7%5*9,-1,"#5a3a2a")}
var tranh={};function T(k,ve,tat){return function(){var W=innerHeight>innerWidth?Math.round(Math.max(440,941*innerWidth/innerHeight)):1672,o=k+W;if(tranh[o])return tranh[o];var c=document.createElement("canvas"),t=1248/1672,g,r;c.width=Math.round(W*t);c.height=702;g=c.getContext("2d");g.scale(t,t);ve(g,W,941,tat);r=c.toDataURL("image/jpeg",.86);if(qdCo(nv)&&qdCo(gay))tranh[o]=r;return r}}
var bia=T("bia",veBia),DEN=T("den",veDen),TAT=T("tat",veDen,1),VE=T("ve",veVe);
CANH_TRUYEN.bia=[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",bia],["","Những cái tên xếp hàng dài. Dòng cuối không có tên, chỉ khắc một bầu rượu. Bên cạnh là mấy chữ xiêu vẹo: mười tám đứa nhỏ lập."],["tl","Ha! Bạn rượu nào đây? Chết mà còn được khắc cả bầu, sướng nhé."],[TU,"Dân kể hôm ấy có người ăn mày đứng chặn cầu, xin Lữ Bố một canh giờ cho dân chạy."],["tl","Rồi sao nữa?"],[TU,"…Bia này chỉ ghi người tử trận thôi."],["","{ten} cúi xuống ngửi chén rượu trước bia. Đúng mùi rượu trong bầu của mình."]];
CANH_TRUYEN.lat=[[LB,"Hôm ấy lão không vớt được người. Lão vớt được một bầu rượu, có một cái bóng ôm lấy không chịu buông.",DEN],[LB,"Tráng sĩ chết trên cầu, dưới kích của Lữ Bố. Đứng mà chết. Hắn đợi hết canh giờ mới dám qua."],["tl","Lão trượng say rồi. Ta đang ngồi đây, còn uống được cơ mà."],[LB,"Vậy tráng sĩ có bao giờ hỏi, sao bầu rượu ấy không cạn?"],["","Ngoài thành Lạc Dương có một nấm đất. Chiều nào cũng có người tới, mỗi người một chén, rót xuống.",VTR.lat],[LB,"Người già trong bang, rồi bọn nhỏ. Họ rót bao nhiêu, bầu của tráng sĩ đầy bấy nhiêu. Nhà nghèo, mỗi hôm mua được thứ gì thì cúng thứ ấy, nên mỗi hôm một vị."],["tl","…Hèn gì có hôm mặn thế."],["","{ten} đặt bầu rượu xuống bàn, rất nhẹ, như đặt một đứa trẻ đang ngủ.",DEN],["tl","Ta hứa với chúng, uống hết bầu này ta về. Vậy mà chúng cứ rót mãi. Bọn ngốc, thế thì bao giờ ta mới về được?"],[LB,"Người dưới lăng đang gọi những người không ai nhớ tên. Còn tráng sĩ, có mười tám đứa gọi mỗi chiều. Chỉ tráng sĩ mới vào đó mà ra được.",LAN],["tl","Đi. Xong việc này, ta phải về sớm."]];
CANH_TRUYEN.ket=[["","Dưới lăng, trước lúc trở lên, {ten} đi qua tám nghìn bộ giáp đang quỳ. Trong bầu còn đúng một chén.",VTR.ket],["tl","Bốn trăm năm không ai mời các ngươi. Lão khất cái mời. Chén cuối, cạn nhé."],["","Rượu rót xuống nền đá. Tám nghìn bộ giáp cùng thở ra, rồi lặng im."],["tl","Hết rồi. Hết thật rồi. Lần đầu tiên trong đời, ta mừng vì hết rượu."],[LB,"Đèn cũng cạn dầu rồi. Lão tắt nhé.",TAT],["","Đèn tắt. Cả thôn nín thở. {ten} vẫn ngồi đó, tay cầm bầu rượu rỗng."],["mun","Mun ngửi lại nào… Có mùi người! Mà vẫn nồng mùi rượu."],["","Ngoài cổng thôn có tiếng chân chạy. Một đứa mẻ răng, cao hơn trước cả gang tay, dừng lại nhìn, không nói được câu nào.",VE],["tl","Uống hết bầu này ta về. Ta về rồi đây."],["","Mười tám đứa, không thiếu đứa nào."],[LB,"Loạn thế chưa hết đâu. Nhưng sáng nay ăn đã. Lão nấu nồi to."]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["tl","Cô bé uống không? Rượu này không hết đâu."],["co_gai","Không. Rượu ấy có phải của ngươi đâu. Của người khóc ngươi đấy."],["","Ngẩng lên thì cô gái đeo chuông bạc đã đi mất."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["tl","Này, đêm lạnh lắm. Cầm lấy cái áo."],["co_gai","…Ngươi là ăn mày mà."],["tl","Thì ăn mày mới biết lạnh."]]);

// ----- 5. Trailer: sáu tranh -----
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=VTR[i];
var _st=document.createElement("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:21%;top:26%;width:min(460px,34vw)}}@media (orientation:portrait){#mdLogo{top:56%;width:min(440px,70vw)}}";document.head.appendChild(_st); // logo nằm ở khoảng trời trống
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Lạc Dương có vua có chúa. Dưới gầm cầu thì có ta, một bầu rượu và một lũ nhóc.",[.5,.6,1.2],[.5,.45,1.03],[.54,.46],"lua"],
 ["Rồi Lữ Bố tới. Ngựa của hắn nhanh hơn chân người già và trẻ con.",[.4,.35,1.2],[.55,.6,1.04],[.36,.56],"lua"],
 ["Ta bảo bọn nhỏ: cứ đi trước, uống hết bầu này ta về.",[.56,.6,1.04],[.56,.3,1.16],[.6,.55],"mua"],
 ["Hắn hỏi ta là ai. Ta bảo: kẻ ăn mày, xin ngươi một canh giờ.",[.45,.5,1.03],[.52,.4,1.14],[.36,.62],"lua"],
 ["Mười tám chưởng. Chưởng cuối cùng, ta để rồng tự chọn đường về.",[.62,.4,1.14],[.5,.5,1.02],[.66,.48],"vang"],
 ["Ta tỉnh dậy ở Bình An Thôn. Lạ thật, bầu rượu này uống mãi không hết.",[.6,.5,1.12],[.5,.5,1],[.76,.6],"bui"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){mdPhu(g,w,h,"#1a1210")}})});

// ----- 6. Trận mở màn: giữ cầu cho bọn nhỏ chạy -----
var D={ds:[],qua:0,hen:0},CAU=[34,300],DU=18;
var _vao=mdTranVao;mdTranVao=function(){D={ds:[],qua:0,hen:0};_vao();showBossNotice("CẦU NGOÀI THÀNH · GIỮ CHO BỌN NHỎ QUA");ten()};
function ten(){el("mapName").textContent="CẦU NGOÀI THÀNH · BỌN NHỎ QUA CẦU "+D.qua+"/"+DU}
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;_tick(dt);if(!pb)return;
 if(b<4&&D.qua+D.ds.length<DU){D.hen-=dt;if(D.hen<=0){D.hen=1.5+Math.random();var x=960+Math.random()*60,n=Math.min(1+Math.floor(Math.random()*2),DU-D.qua-D.ds.length);for(var j=0;j<n;j++)D.ds.push({x:x+j*30,i:Math.floor(Math.random()*5),v:120+Math.random()*30,t:Math.random()*6,c:44+Math.random()*16})}}
 if(pb.buoc>=4&&D.ds.length+D.qua<DU)D.qua=DU-D.ds.length; // Lữ Bố ra đòn cuối: những đứa sau cùng cũng kịp qua cầu
 for(var i=D.ds.length-1;i>=0;i--){var o=D.ds[i];o.t+=dt;o.x-=o.v*dt*(pb.buoc>=4?3:1);if(o.x<CAU[0]){D.ds.splice(i,1);D.qua++}}ten();
 if(b===2&&pb.buoc===3)mdGoi((CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né")+". Bọn nhỏ vẫn đang chạy qua cầu!","dodge");
 if(b===3&&pb.buoc===4)mdGoi("Đứa cuối cùng đã qua cầu.");
 if(b===4&&pb.buoc===5)mdGoi("Lữ Bố: “Ăn mày. Ta đợi ngươi hết canh giờ.”");
};
function cau(g){var a=CAU[0]-60,b=CAU[1],i;g.save();g.lineCap="round";
 g.fillStyle="#3b2618";g.fillRect(a,418,b-a,12);for(i=a;i<b;i+=16){g.fillStyle=(i/16|0)%2?"#7a5534":"#6a482b";g.fillRect(i,416,15,8)}
 for(i=0;i<5;i++){var x=a+30+i*(b-a-50)/4;g.fillStyle="#2c1b10";g.fillRect(x-5,350,10,72);g.fillStyle="#6b472a";g.fillRect(x-4,351,6,70);g.fillStyle="#8a6038";g.fillRect(x-6,346,12,6);if(i<4){var X=a+30+(i+1)*(b-a-50)/4;[360,384].forEach(function(y){g.strokeStyle="#2c1b10";g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2,y+14,X,y);g.stroke();g.strokeStyle="#b08a55";g.lineWidth=2.6;g.stroke()})}}g.restore()}
var _tren=veHkTren;veHkTren=function(base){
 if(tranDau()){ctx.save();ctx.translate(0,base-420);cau(ctx);D.ds.forEach(function(o){dan(ctx,o.i,o.x,420-Math.abs(Math.sin(o.t*10))*5,o.c,-1,"#2a1a24")});ctx.restore()}
 _tren(base)};
function tranDau(){return !!(pb&&pb.moMan)}
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu("Mười tám đứa nhỏ qua được cầu. "+mdTenHien()+" thì không. Dân Bình An Thôn vớt được một người ôm bầu rượu bên bờ sông: công lực mất hết, chuyện cũ nhớ lơ mơ. Chỉ nhớ đã hứa với ai đó là sẽ về.")};
window.TL_THU.CH=CH;
})()}
/*TUY_LONG_HET*/
