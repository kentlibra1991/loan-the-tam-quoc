/*VO_ANH_BAT_DAU*/
// =====================================================================
// GÓI v6.34 — VÔ ẢNH (nhân vật 3)
// VA nằm ở đầu tệp mã cạnh TM. Phần A cả ba nhân vật đều chạy; phần B chỉ chạy khi chơi Vô Ảnh.
// =====================================================================
var VAA={"nv":{"u":"@@anh/VAA/nv_u.webp@@","m":{"gam4":[0,0,173,315],"gam0":[175,0,183,303],"dung2":[360,0,134,301],"gam2":[496,0,147,301],"dung1":[645,0,133,300],"dung3":[780,0,131,300],"dung0":[913,0,120,299],"gam3":[1035,0,133,298],"guc0":[1170,0,205,292],"gam5":[0,317,191,288],"dau1":[193,317,226,282],"don4":[421,317,247,279],"gam1":[670,317,198,278],"don0":[870,317,189,277],"don5":[1061,317,189,277],"xoay0":[0,607,263,277],"xoay2":[265,607,253,276],"xoay3":[520,607,248,276],"xoay1":[770,607,233,275],"dau0":[1005,607,169,274],"don1":[1176,607,234,272],"don2":[0,886,217,271],"don3":[219,886,202,268],"tu1":[423,886,214,262],"tu3":[639,886,214,262],"tu0":[855,886,226,261],"chay2":[1083,886,185,259],"tu2":[1270,886,214,257],"chay5":[0,1159,185,256],"chay0":[187,1159,187,254],"chay1":[376,1159,156,254],"chay3":[534,1159,186,254],"chay4":[722,1159,159,254],"quyen4":[883,1159,242,254],"quyen3":[1127,1159,276,251],"quyen5":[0,1417,228,251],"quyen1":[230,1417,290,249],"quyen2":[522,1417,270,248],"guc2":[794,1417,204,248],"quyen0":[1000,1417,233,245],"cuoc0":[1235,1417,173,232],"guc1":[0,1670,208,227],"cuoc3":[210,1670,261,212],"cuoc1":[473,1670,282,207],"cuoc2":[757,1670,279,205],"cuoc4":[1038,1670,294,198],"cuoc5":[0,1899,229,186],"guc3":[231,1899,300,169],"guc4":[533,1899,404,132]}},"hat":{"u":"@@anh/VAA/hat_u.webp@@","m":{"guc3":[0,0,59,88],"guc4":[61,0,45,66],"guc1":[108,0,67,63],"guc2":[177,0,54,58],"cuoc5":[233,0,48,52],"gam1":[283,0,53,51],"quyen3":[338,0,46,47],"cuoc0":[386,0,50,47],"guc0":[438,0,51,46],"don3":[491,0,45,45],"quyen1":[538,0,46,45],"quyen4":[586,0,47,45],"tu3":[635,0,46,45],"quyen2":[683,0,49,44],"quyen5":[734,0,46,43],"tu0":[782,0,49,43],"tu2":[833,0,48,43],"dau0":[0,90,53,43],"chay0":[55,90,42,42],"chay4":[99,90,33,42],"cuoc4":[134,90,50,42],"chay1":[186,90,34,41],"chay2":[222,90,41,41],"chay3":[265,90,42,41],"chay5":[309,90,43,41],"quyen0":[354,90,50,41],"gam2":[406,90,47,41],"gam5":[455,90,47,41],"dung0":[504,90,45,40],"dung1":[551,90,49,40],"dung2":[602,90,46,40],"dung3":[650,90,47,40],"cuoc1":[699,90,78,40],"cuoc2":[779,90,51,40],"cuoc3":[832,90,50,40],"tu1":[0,135,54,40],"gam3":[56,135,53,40],"don0":[111,135,50,39],"xoay0":[163,135,49,39],"xoay3":[214,135,48,39],"gam0":[264,135,48,38],"gam4":[314,135,46,38],"don4":[362,135,46,37],"don5":[410,135,24,37],"dau1":[436,135,62,35],"xoay1":[500,135,43,25],"don2":[545,135,37,22],"xoay2":[584,135,40,19],"don1":[626,135,28,14]}},"fx":{"u":"@@anh/VAA/fx_u.webp@@","m":{"f_nl2":[0,0,331,322],"f_nl3":[333,0,331,322],"f_nl1":[666,0,330,305],"f_bien5":[998,0,262,297],"f_bien3":[0,324,286,294],"f_trung4":[288,324,272,291],"f_chan3":[562,324,276,289],"f_da5":[840,324,247,287],"f_da4":[1089,324,253,286],"f_bien4":[0,620,210,284],"f_khi2":[212,620,280,275],"f_chan4":[494,620,294,274],"f_chuong5":[790,620,299,264],"f_chan0":[1091,620,271,263],"f_chan1":[0,906,294,263],"f_chan2":[296,906,280,262],"f_bien2":[578,906,279,262],"f_da3":[859,906,264,262],"f_nl4":[1125,906,324,262],"f_chuong3":[0,1171,210,256],"f_chuong2":[212,1171,210,253],"f_chuong4":[424,1171,266,253],"f_may4":[692,1171,299,250],"f_bien0":[993,1171,304,250],"f_trung5":[1299,1171,194,250],"f_gam1":[0,1429,310,249],"f_chuong1":[312,1429,222,246],"f_chan5":[536,1429,275,240],"f_qt4":[813,1429,261,237],"f_gam2":[1076,1429,270,237],"f_bien1":[0,1680,304,234],"f_khi4":[306,1680,213,233],"f_qt1":[521,1680,310,233],"f_trung1":[833,1680,235,233],"f_khi1":[1070,1680,272,225],"f_combo2":[1344,1680,154,217],"f_trung2":[0,1916,214,214],"f_may5":[216,1916,232,212],"f_combo5":[450,1916,144,212],"f_gam0":[596,1916,232,198],"f_khi5":[830,1916,242,197],"f_khi3":[1074,1916,242,194],"f_qt3":[0,2132,268,192],"f_qt5":[270,2132,261,190],"f_gam4":[533,2132,291,185],"f_khi0":[826,2132,267,180],"f_qt0":[1095,2132,243,174],"f_trung3":[1340,2132,128,174],"f_qt2":[0,2326,238,173],"f_nl0":[240,2326,331,167],"f_chuong0":[573,2326,159,166],"f_nl5":[734,2326,231,164],"f_da2":[967,2326,271,161],"f_gam5":[0,2501,275,160],"f_da1":[277,2501,268,159],"f_may2":[547,2501,286,148],"f_may0":[835,2501,285,142],"f_may1":[1122,2501,289,142],"f_trung0":[0,2663,126,127],"f_combo4":[128,2663,126,118],"f_may3":[256,2663,294,110],"f_da0":[552,2663,291,106],"f_combo1":[845,2663,125,104],"f_gam3":[972,2663,130,102],"f_combo3":[1104,2663,150,90],"f_combo0":[1256,2663,174,86]},"o":{"f_chuong0":[86.4,40.8],"f_chuong1":[60.8,40.8],"f_chuong2":[61.6,40.8],"f_chuong3":[61.6,38.4],"f_chuong4":[61.6,40.8],"f_chuong5":[16.8,37.6],"f_chan0":[30.4,37.6],"f_chan1":[7.2,37.6],"f_chan2":[20.8,38.4],"f_chan3":[48.0,26.4],"f_chan4":[16.0,28.0],"f_chan5":[21.6,50.4],"f_may0":[25.6,103.2],"f_may1":[21.6,110.4],"f_may2":[22.4,98.4],"f_may3":[20.0,187.2],"f_may4":[17.6,45.6],"f_may5":[41.6,78.4],"f_bien0":[14.4,62.4],"f_bien1":[14.4,79.2],"f_bien2":[26.4,56.0],"f_bien3":[23.2,26.4],"f_bien4":[60.8,28.8],"f_bien5":[35.2,16.8],"f_combo0":[15.2,372.0],"f_combo1":[24.0,363.2],"f_combo2":[21.6,306.4],"f_combo3":[33.6,80.8],"f_combo4":[22.4,76.0],"f_combo5":[32.8,20.0],"f_da0":[18.4,114.4],"f_da1":[34.4,100.8],"f_da2":[31.2,80.0],"f_da3":[31.2,36.8],"f_da4":[52.8,24.0],"f_da5":[56.0,23.2],"f_khi0":[30.4,128.0],"f_khi1":[30.4,81.6],"f_khi2":[26.4,35.2],"f_khi3":[48.0,84.8],"f_khi4":[56.0,50.4],"f_khi5":[44.8,84.0],"f_nl0":[0.0,8.8],"f_nl1":[1.6,0.0],"f_nl2":[1.6,0.0],"f_nl3":[0.0,1.6],"f_nl4":[3.2,56.8],"f_nl5":[45.6,142.4],"f_qt0":[47.2,84.0],"f_qt1":[4.8,52.0],"f_qt2":[36.8,82.4],"f_qt3":[32.8,69.6],"f_qt4":[34.4,51.2],"f_qt5":[28.8,72.8],"f_trung0":[103.2,104.0],"f_trung1":[48.8,50.4],"f_trung2":[60.0,60.0],"f_trung3":[99.2,81.6],"f_trung4":[59.2,20.0],"f_trung5":[88.8,44.0],"f_gam0":[45.6,70.4],"f_gam1":[10.4,54.4],"f_gam2":[24.8,51.2],"f_gam3":[101.6,116.8],"f_gam4":[20.8,75.2],"f_gam5":[28.8,86.4]}},"nvm":{"dung0":{"x":54.5,"t":[-37.9,-138.5,36.6,-215.4],"g":[39.6,36.2]},"dung1":{"x":65.6,"t":[-51.4,-138.5,38.6,-216.6],"g":[50.7,35.8]},"dung2":{"x":66.5,"t":[-48.7,-138.5,36.5,-216.6],"g":[51.6,36.2]},"dung3":{"x":64.3,"t":[-48.9,-138.5,36.3,-216.6],"g":[49.4,36.2]},"chay0":{"x":100.2,"t":[-64.8,-153.4,72.9,-174.4],"g":[98.4,30.9]},"chay1":{"x":98.2,"t":[46.1,-154.7,46.1,-154.7],"g":[99.2,30.1]},"chay2":{"x":100.4,"t":[-74.2,-165.2,68.8,-186.2],"g":[99.2,29.3]},"chay3":{"x":99.8,"t":[-65.7,-154.7,69.4,-177.0],"g":[97.6,30.9]},"chay4":{"x":92.6,"t":[53,-163.9,53,-163.9],"g":[92.7,30.9]},"chay5":{"x":99.2,"t":[-73,-166.6,64.7,-186.2],"g":[97.6,29.3]},"don0":{"x":96.6,"t":[-4.0,-197.3,59.1,-214.8],"g":[68.2,35.8]},"don1":{"x":102.0,"t":[32.2,-167.8,116.8,-213.4],"g":[95.7,34.1]},"don2":{"x":89.9,"t":[36.3,-167.8,110.1,-213.4],"g":[75.7,34.1]},"don3":{"x":98.0,"t":[-10.8,-169.1,84.6,-206.7],"g":[94.9,32.5]},"don4":{"x":87.2,"t":[-46.9,-204.0,67.2,-221.5],"g":[20.0,36.6]},"don5":{"x":87.2,"t":[2.7,-201.3,65.8,-217.5],"g":[69.1,35.8]},"quyen0":{"x":103.2,"t":[-52.2,-143.2,110.4,-196.6],"g":[79.0,36.9]},"quyen1":{"x":121.4,"t":[-4.9,-160.2,155.3,-191.8],"g":[130.9,30.9]},"quyen2":{"x":123.8,"t":[-15.8,-151.7,131.1,-190.6],"g":[112.9,31.6]},"quyen3":{"x":122.6,"t":[-20.6,-157.8,133.5,-203.9],"g":[112.9,30.1]},"quyen4":{"x":100.7,"t":[-31.5,-169.9,51.0,-162.6],"g":[90.3,31.6]},"quyen5":{"x":94.7,"t":[49.7,-150.5,104.4,-200.3],"g":[82.0,33.9]},"cuoc0":{"x":79.2,"t":[-28.0,-149.0,75.6,-175.8],"g":[79.4,28.9]},"cuoc1":{"x":87.3,"t":[-48.9,-159.5,61.7,-166.5],"g":[33.2,36.8]},"cuoc2":{"x":89.6,"t":[-46.5,-142.0,108.3,-112.9],"g":[60.6,36.1]},"cuoc3":{"x":85.0,"t":[-43.1,-139.7,74.5,-183.9],"g":[59.2,37.5]},"cuoc4":{"x":87.3,"t":[-45.4,-128.1,124.6,-154.8],"g":[59.9,35.4]},"cuoc5":{"x":86.2,"t":[-72.2,-119.9,11.6,-19.8],"g":[106.1,23.8]},"xoay0":{"x":74.3,"t":[-42.5,-195.0,95.5,-197.7],"g":[34.5,35.4]},"xoay1":{"x":58.4,"t":[95.5,-188.4,95.5,-188.4],"g":[32.1,26.3]},"xoay2":{"x":177.8,"t":[-84.9,-199.0,-84.9,-199.0],"g":[185.1,32.9]},"xoay3":{"x":74.3,"t":[-39.8,-189.7,95.5,-191.0],"g":[35.4,35.4]},"tu0":{"x":108.1,"t":[-86.5,-117.7,96.1,-116.5],"g":[84.9,38.7]},"tu1":{"x":103.3,"t":[-38.4,-136.9,55.2,-146.5],"g":[81.2,38.7]},"tu2":{"x":103.3,"t":[-36.0,-132.1,54.0,-140.5],"g":[81.9,38.0]},"tu3":{"x":104.5,"t":[9.6,-204.2,49.2,-204.2],"g":[81.9,38.0]},"gam0":{"x":84.9,"t":[-72.4,-171.1,79.3,-176.7],"g":[69.9,38.8]},"gam1":{"x":114.1,"t":[-100.2,-162.8,64.0,-162.8],"g":[97.5,29.3]},"gam2":{"x":71.0,"t":[-39.0,-147.5,58.4,-155.8],"g":[50.9,37.1]},"gam3":{"x":69.6,"t":[13.9,-215.7,13.9,-215.7],"g":[50.0,38.0]},"gam4":{"x":68.2,"t":[18.1,-215.7,84.9,-295.0],"g":[49.2,56.1]},"gam5":{"x":86.3,"t":[-23.7,-189.2,89.0,-229.6],"g":[59.5,37.1]},"dau0":{"x":84.9,"t":[7.3,-206.2,55.8,-215.9],"g":[67.2,26.2]},"dau1":{"x":99.5,"t":[-84.9,-203.8,84.9,-238.9],"g":[59.4,24.0]},"guc0":{"x":85.0,"g":[58.7,41.4]},"guc1":{"x":111.7,"g":[102.3,28.6]},"guc2":{"x":111.7,"g":[94.8,35.4]},"guc3":{"x":127.4,"g":[181.4,6.0]},"guc4":{"x":199.1,"g":[278.4,24.1]}},"i":{"i10":"@@anh/VAA/i_i10.webp@@","i11":"@@anh/VAA/i_i11.webp@@","i12":"@@anh/VAA/i_i12.webp@@","i13":"@@anh/VAA/i_i13.webp@@","i14":"@@anh/VAA/i_i14.webp@@","i20":"@@anh/VAA/i_i20.webp@@","i21":"@@anh/VAA/i_i21.webp@@","i22":"@@anh/VAA/i_i22.webp@@","i23":"@@anh/VAA/i_i23.webp@@","i24":"@@anh/VAA/i_i24.webp@@","i30":"@@anh/VAA/i_i30.webp@@","i31":"@@anh/VAA/i_i31.webp@@","i32":"@@anh/VAA/i_i32.webp@@","i33":"@@anh/VAA/i_i33.webp@@","i34":"@@anh/VAA/i_i34.webp@@","h10":"@@anh/VAA/i_h10.webp@@","h11":"@@anh/VAA/i_h11.webp@@","h12":"@@anh/VAA/i_h12.webp@@","h13":"@@anh/VAA/i_h13.webp@@","h14":"@@anh/VAA/i_h14.webp@@","h15":"@@anh/VAA/i_h15.webp@@","h20":"@@anh/VAA/i_h20.webp@@","h21":"@@anh/VAA/i_h21.webp@@","h22":"@@anh/VAA/i_h22.webp@@","h30":"@@anh/VAA/i_h30.webp@@","h31":"@@anh/VAA/i_h31.webp@@","h32":"@@anh/VAA/i_h32.webp@@","h33":"@@anh/VAA/i_h33.webp@@","mat":"@@anh/VAA/i_mat.webp@@"}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề: ghép lưới từ tấm hình lớn lúc cần -----
SKIN_NHO.va=VAA.i.mat;
HERO_SKIN.va=(function(){var q=.62;return {q:q,cw:264,ch:200,chanX:132,chanY:196,cao:300*q*82/92,src:VAA.nv.u}})();
var VA_LUOI={idle:["dung0","dung1","dung2","dung3"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don0","don1","don0","don2","don5","don4"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["tu0","tu1","tu2","gam3","gam4","gam5"]};
var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="va")return _skinNap(ma);var s=HERO_SKIN.va,o=skinSan.va;if(!o)o=skinSan.va={anh:null,tai:newImg(s.src),s:s,S:s};
 if(!o.anh&&o.tai&&o.tai.complete&&o.tai.naturalWidth){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(VA_LUOI).forEach(function(h){VA_LUOI[h].forEach(function(k,i){var m=VAA.nv.m[k],x=Math.min(s.cw-m[2]*s.q,Math.max(0,s.chanX-VAA.nvm[k].x*s.q));g.drawImage(o.tai,m[0],m[1],m[2],m[3],i*s.cw+x,SKIN_HANG[h]*s.ch+s.chanY-m[3]*s.q,m[2]*s.q,m[3]*s.q)})});o.anh=c;o.tai=null}
 return o.anh?o:null;
};

// ----- B. VÔ ẢNH -----
if(VA){(function(){
// Số để chỉnh
var C={toiDa:15,giay:20,thuong:1.3,ne:.3,chuong_:[.2,.06],hoi:[.15,.04],def:8,intDef:.3,intCong:1.75,nap:[3,3,4,4,5],buff:[.10,.04],giap:.04,noi:.06,cuoc:[1.2,.11],chuong:[4,.5],tamCuoc:104,bayMin:320,bayMax:560,cao:34,cham:.42};
VA_INT=C.intCong;
var S={khi:0,han:0,hai:0,bat:0,batT:0,giuDef:0,bu:0,a:null,don:null,n:0,du:0,hu:[],sau:[],bong:[],hat:[],keo:[],giu:{},buoc:0,pose:"dung0",khienT:-9,khienDau:9};
var K=92/300,ANH={},MUC=null,mau="#ffc94a",nga="#fff6dc",muc="#140b09";
["nv","hat","fx"].forEach(function(k){ANH[k]=newImg(VAA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function coVo(){return S.hai>0||!!(pb&&pb.moMan)}

// ----- 1. Kỹ năng. khi: khí tiêu, âm là nhận -----
skillBranches.length=0;skillBranches.push({id:"cuoc",name:"CƯỚC",note:"Tụ khí và đá",color:"#ffc94a"},{id:"quyen",name:"QUYỀN",note:"Quyền và hộ thân",color:"#ff9d6a"},{id:"thien",name:"THIỀN",note:"Gom, choáng, nội lực",color:"#f0e2b4"});
skillDefs.length=0;[
 {id:"vaTu",ic:"i20",branch:"cuoc",name:"Tụ Khí",icon:"✊",kind:"active",self:true,mobile:true,req:1,step:2,max:5,mp:0,cd:1,dur:.97,impact:.01,range:0,khi:0,effect:function(r){return "Giữ nút để tụ. Mỗi giây được "+C.nap[r-1]+" khí, tối đa 15, giữ 20 giây. Đang có khí: +"+pct(C.buff[0]+C.buff[1]*r)+" sát thương. Mỗi khí +"+C.def+" DEF."}},
 {id:"vaGiap",ic:"i11",branch:"cuoc",name:"Phá Giáp Kình",icon:"💢",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(C.giap*r)+" xuyên giáp. Xuyên giáp của Vô Ảnh có tác dụng với mọi quái và boss, tối đa 45%."}},
 {id:"vaXoay",ic:"i12",branch:"cuoc",name:"Xuất Vân Thoái",icon:"🌀",kind:"active",req:8,step:2,max:5,mp:10,cd:6,dur:.76,impact:.01,range:120,khi:3,mult:h(1,.16),effect:function(r){return "Tốn 3 khí. Xoay người đá 3 vòng quanh 120px, mỗi vòng "+pct(this.mult(r))+" sát thương, choáng 0,5 giây."}},
 {id:"vaCuoc",ic:"i13",branch:"cuoc",name:"Vô Ảnh Cước",icon:"🦶",kind:"active",req:14,step:2,max:5,mp:10,cd:0,dur:1.1,impact:.01,range:330,khi:10,mult:h(C.cuoc[0],C.cuoc[1]),effect:function(r){return "Tốn 10 khí, không hồi chiêu. Nhảy lên đá 6 cú, mỗi cú "+pct(this.mult(r))+" sát thương, rồi tung chưởng "+pct(C.chuong[0]+C.chuong[1]*r)+" bay xuyên mọi kẻ địch tới 2/3 màn hình. Đang đá thì giảm "+pct(C.ne)+" sát thương nhận."}},
 {id:"vaHai",ic:"i14",branch:"cuoc",name:"Khí Hải Vô Lượng",icon:"🌊",kind:"active",ult:true,self:true,req:35,step:8,max:3,mp:20,cd:60,dur:.6,impact:.01,range:0,khi:0,giay:h(4,2),effect:function(r){return "TUYỆT KỸ · Đầy khí ngay. Trong "+this.giay(r)+" giây, Vô Ảnh Cước không tốn khí."}},
 {id:"vaCong",ic:"i10",branch:"quyen",name:"Nội Công Tâm Kinh",icon:"📖",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(C.noi*r)+" mọi sát thương."}},
 {id:"vaQuyen",ic:"i21",branch:"quyen",name:"Kim Cang Quyền",icon:"👊",kind:"active",req:3,step:2,max:5,mp:8,cd:5,dur:.46,impact:.01,range:200,khi:2,mult:h(2.4,.4),effect:function(r){return "Tốn 2 khí. Đấm thẳng, quyền kình xuyên 200px, "+pct(this.mult(r))+" sát thương, làm chậm 2 giây."}},
 {id:"vaChuong",ic:"i22",branch:"quyen",name:"Kim Chung Tráo",icon:"🔔",kind:"active",self:true,req:10,step:2,max:5,mp:12,cd:18,dur:.4,impact:.01,range:0,khi:5,effect:function(r){return "Tốn 5 khí. Khiên chuông bằng "+pct(C.chuong_[0]+C.chuong_[1]*r)+" HP tối đa trong 8 giây, thêm 1% HP cho mỗi khí còn lại."}},
 {id:"vaDich",ic:"i23",branch:"quyen",name:"Dịch Cân Kinh",icon:"🧘",kind:"active",self:true,req:16,step:2,max:5,mp:15,cd:25,dur:1.2,impact:.01,range:0,khi:0,effect:function(r){return "Nhận 5 khí. Hồi "+pct(C.hoi[0]+C.hoi[1]*r)+" HP trong 1 giây, giải độc, cháy và chậm."}},
 {id:"vaBat",ic:"i24",branch:"quyen",name:"Kim Cang Bất Động",icon:"🗿",kind:"active",ult:true,self:true,req:38,step:8,max:3,mp:20,cd:50,dur:.5,impact:.01,range:0,khi:0,giay:h(10,2),effect:function(r){return "TUYỆT KỸ · Trong "+this.giay(r)+" giây: DEF từ khí gấp đôi, không bị đẩy lùi, tiêu khí không mất DEF."}},
 {id:"vaTrao",ic:"i30",branch:"thien",name:"Long Trảo Thủ",icon:"🐉",kind:"active",req:5,step:2,max:5,mp:10,cd:11,dur:.5,impact:.01,range:260,khi:3,mult:h(1.5,.25),effect:function(r){return "Tốn 3 khí. Kéo tối đa "+(2+r)+" quái trong 260px về trước mặt, "+pct(this.mult(r))+" sát thương. Boss không bị kéo."}},
 {id:"vaThien",ic:"i31",branch:"thien",name:"Thiền Định",icon:"🪷",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+12*r+" nội lực tối đa, +"+(.8*r).toFixed(1)+" nội lực mỗi giây."}},
 {id:"vaHong",ic:"i32",branch:"thien",name:"Sư Tử Hống",icon:"🦁",kind:"active",req:12,step:2,max:5,mp:12,cd:12,dur:.78,impact:.01,range:200,khi:4,mult:h(1.7,.3),choang:h(.5,.1),effect:function(r){return "Tốn 4 khí. Gầm quanh 200px, "+pct(this.mult(r))+" sát thương, choáng "+this.choang(r).toFixed(1)+" giây."}},
 {id:"vaTam",ic:"i33",branch:"thien",name:"Vô Ảnh Tâm Pháp",icon:"👤",kind:"passive",req:18,step:2,max:5,effect:function(r){return "Sau Vô Ảnh Cước, "+10*r+"% cơ hội hoàn 5 khí."}},
 {id:"vaNhuLai",ic:"i34",branch:"thien",name:"Như Lai Thần Chưởng",icon:"🖐️",kind:"active",ult:true,req:42,step:8,max:3,mp:30,cd:55,dur:1,impact:.01,range:380,khi:1,mult:h(3,1),effect:function(r){return "TUYỆT KỸ · Dùng hết khí. Bàn tay khổng lồ giáng xuống vùng 400px, "+pct(this.mult(r))+" sát thương, thêm 20% cho mỗi khí đã dùng, choáng 1 giây."}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:VAA.i[d.ic]}});
skillById.scale=skillById.vaChuong;skillById.dash=skillById.vaXoay;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:VAA.i.i22}); // tên cũ mà phần chung còn gọi
selectedSkill="vaTu";KHIEN_LOP[0][1]="#ffe39a";
[["vaXoay","whirl"],["vaCuoc","slash"],["vaHai","wargod"],["vaQuyen","slash"],["vaChuong","scale"],["vaDich","heal"],["vaBat","scale"],["vaTrao","dash"],["vaHong","roar"],["vaNhuLai","wargod"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
amThem(function(HIEU_AM){HIEU_AM.kn_vaTu=[.18,.1,.1,function(){return amLoc(.6,function(t){return 260+900*t},2.2,1,amGo(.6))}]});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};
// Tụ Khí cấp 1 tự có, không tính vào điểm đã dùng
function capTu(){if(!(learnedSkills.vaTu>0)){learnedSkills.vaTu=1;if(skillSlots.indexOf("vaTu")<0){var i=skillSlots.indexOf(null);if(i>=0)skillSlots[i]="vaTu"}}}
var _spent=skillSpent;skillSpent=function(){return Math.max(0,_spent()-(learnedSkills.vaTu>0?1:0))};
var _tai=loadCharacter;loadCharacter=function(){_tai();capTu()};
var _tay=respecSkills;respecSkills=function(){_tay();if(!(learnedSkills.vaTu>0)){capTu();saveCharacter();updateSkillButtons();renderSkills()}};
var _doCap=typeof lenhDatCap==="function"&&lenhDatCap;if(_doCap)lenhDatCap=function(){var r=_doCap.apply(null,arguments);capTu();return r};

// ----- 2. Chỉ số: INT cho công và DEF, STR trên đồ tính thành INT, xuyên giáp với mọi địch -----
function int(){return character.int+equippedStat("str")}
function heKhi(){return coVo()||S.khi>0||S.bu>0?C.buff[0]+C.buff[1]*rank("vaTu"):0}
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.noi*rank("vaCong"))*(1+heKhi())};
function defTong(){var k=S.bat>0?Math.max(S.khi,S.giuDef)*2:S.khi;return Math.max(0,equippedStat("def"))+(int()-5)*C.intDef+k*C.def}
var _dr=defReduction;defReduction=function(){if(hkBia)return _dr();var d=Math.max(0,defTong());return d/(d+DEF_K)};
var _pen=armorPen;armorPen=function(){return Math.min(.45,equippedStat("pen")+C.giap*rank("vaGiap"))};
finalHitDamage=function(base,critical,isBoss){return Math.max(1,Math.round(base*(critical?1.75+equippedStat("critDmg"):1)*(1+armorPen())*(isBoss?1+hkAura("boss"):1)))};
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.thuong)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.thuong}; // danh tướng giữ nguyên sức
var _mm=maxMp;maxMp=function(){return _mm()+12*rank("vaThien")};
var _mr=mpRegen;mpRegen=function(){return _mr()+.8*rank("vaThien")};
var _ms=moveSpeed;moveSpeed=function(){return _ms()*(player&&player.skillCast&&player.skillCast.id==="vaTu"?C.cham:1)};
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="INT"});
(function(){
 var s=el("strVal").parentNode;s.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="INT: tăng công, DEF, nội lực · VIT: tăng HP tối đa<br>DEX: tăng chí mạng, tốc chạy";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","VÔ ẢNH");
})();
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();var v=+equippedStat("str").toFixed(1);el("intVal").textContent=character.int+(v?" (+"+v+")":"");
 var o=el("charSummary");o.textContent=o.textContent.replace(/DEF [\d.]+ \(/,"DEF "+defTong().toFixed(1)+" (")};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();var v=+equippedStat("str").toFixed(1);Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="INT")d.lastChild.textContent=character.int+(v?" (+"+v+")":"");if(t==="DEF")d.lastChild.textContent=defTong().toFixed(1)})};

// ----- 3. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc -----
function o(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0)return;var q=VAA.fx.m[k],f=VAA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-B/2+f[1]*s,q[2]*s,q[3]*s);c.restore()}
function h_(c,k,x,y,w,a){var i=ANH.fx;if(!co(i)||a<=0)return;var q=VAA.fx.m[k],e=w*q[3]/q[2];c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-w/2,y-e/2,w,e);c.restore()}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};(duoi?S.sau:S.hu).push(f);return f}
function vong(x,y,r,l,duoi){chop(x,y,l||.4,function(c,k){var e=1-Math.pow(1-k,3);c.globalAlpha=1-k;c.scale(1,.32);[[muc,13],[mau,8],[nga,3]].forEach(function(q){c.strokeStyle=q[0];c.lineWidth=q[1]*(1-k)+.5;c.beginPath();c.arc(0,0,r*e,0,7);c.stroke()})},duoi)}
function hatThem(p){if(S.hat.length<160)S.hat.push(p)}
function toe(x,y,n,cr,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-190,190),vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.4),m:Math.random()<.35?muc:Math.random()<.5?nga:mau,g:420});
 chop(x,y,cr?.24:.19,function(c,k){var i=k<.3?0:k<.68?1:2;o(c,"f_trung"+(cr?i+3:i),cr?22:0,0,cr?96:56,k>.68?1.6-k:1)},0,m||1)}
function tuHat(n){for(var i=0;i<n;i++){var a=rnd(0,6.28),r=rnd(50,95);hatThem({hut:1,x:giua()+Math.cos(a)*r,y:chan()-50+Math.sin(a)*r*.8,t:0,l:rnd(.3,.5),r:rnd(1.2,2.8),m:Math.random()<.3?muc:Math.random()<.5?nga:mau,vx:0,vy:0,g:0})}}
function bongMuc(manh){var mo=danhHieu.mo,n=mo>=5?3:mo>=4?2:1;for(var i=0;i<n;i++)S.bong.push({t:-i*.045,l:.38,k_:S.pose,x:giua(),y:chan(),m:huong(),k:(manh||1)*(mo<2?.6:1)*(1-i*.25)})}
function vetDa(x,y,goc,dai){chop(x,y,.17,function(c,k){c.rotate(goc);h_(c,"f_da0",dai*.42+k*16,0,dai*(.75+.35*Math.min(1,k*3)),1.25-k*k*1.2)})}
function nut(x,y){if(danhHieu.mo<5)return;var a=[];for(var i=0;i<7;i++)a.push([rnd(-1,1),rnd(18,52)]);chop(x,y,.7,function(c,k){c.globalAlpha=(1-k)*.8;c.strokeStyle=muc;c.lineWidth=2.4;a.forEach(function(q,i){var g=i/7*6.28,X=Math.cos(g),Y=Math.sin(g)*.28;c.beginPath();c.moveTo(X*6,Y*6);c.lineTo(X*q[1]*.5+q[0]*6,Y*q[1]*.5+q[0]*2);c.lineTo(X*q[1],Y*q[1]);c.stroke()})},1)}
knVoKhien=function(){if(player.dead)return;var x=giua(),y=chan();chop(x,y-55,.4,function(c,k){o(c,"f_chuong5",0,0,155+k*50,1.3-k)});playSfx("block")};

// ----- 4. Khí -----
function khiThem(n){S.khi=Math.min(C.toiDa,S.khi+n);S.han=C.giay}
function tieu(n){if(!(n>0)||pb&&pb.moMan)return;if(S.khi>0)S.bu=1.7;if(S.bat>0)S.giuDef=Math.max(S.giuDef,S.khi);S.khi=Math.max(0,S.khi-n)}
function gan(tam,cao,x){x=x===undefined?giua():x;var y=player.y+player.h/2;return skillTargets().filter(function(t){var c=Math.abs(t.y-y);if(t.kind==="boss"||t.ref.laBoss)c=Math.max(0,c-55);return Math.abs(t.x-x)<=tam+t.ref.w*.35&&c<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function danh(ds,id,mult,fx){var n=0;fx=fx||{};ds.forEach(function(t){var x=t.x,y=t.y;if(hitSkillTarget(t,id,mult,Object.assign({dir:Math.sign(x-giua())||huong()},fx))){n++;if(n<5)toe(x-(x-giua())*.1,y+rnd(-8,8),fx.nang?6:3,fx.nang,huong())}});if(n)playSfx("hit");return n}
function lyDo(id){ // "" là ra được
 var d=skillById[id];if(!d)return "";if(id==="vaTu")return player.climbing||!player.ground?"Đứng trên mặt đất mới tụ khí được":"";
 if(player.climbing)return "Không ra chiêu khi đang leo thang";
 if(pb&&pb.moMan||id==="vaCuoc"&&S.hai>0)return "";
 return S.khi<d.khi?"Thiếu khí: cần "+d.khi+", đang có "+S.khi+". Giữ Tụ Khí để tụ thêm":"";
}
function boTu(){var c=player.skillCast;if(c&&c.id==="vaTu"){player.skillCast=null;player.atk=0;S.a=null;return true}return false} // ngắt tụ khí để ra đòn khác
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _tin=combatMessage;combatMessage=function(s){if(s!=="TỤ KHÍ")_tin(s)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];
 if(d&&!player.dead&&!dialogOpen){
  if(id!=="vaTu"&&player.skillCast&&player.skillCast.id==="vaTu"&&!(skillCd[id]>0)&&!lyDo(id)&&player.mp>=d.mp)boTu();
  if(!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat&&!S.giu.im)showToast(l);return false}}
 }
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;
 return _cast(ix);
};

// ----- 5. Động tác: khung hình theo thời gian và việc xảy ra trong lúc ra chiêu -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev},them||{});S.don=null}
function chuongChan(mult){
 var tam=kep(W*2/3,C.bayMin,C.bayMax),d=huong(),x0=giua()+d*30,y=chan()-20,trung=[],f=chop(x0,y,tam/820,function(c,k){var x=k*tam;c.translate(x,0);o(c,"f_chan"+(Math.floor(f.t/.06)%3),-14,0,165,k>.85?(1-k)*6.6:1)},0,d);
 f.tick=function(){var x=x0+d*tam*Math.min(1,f.t/f.l);skillTargets().forEach(function(t){if(trung.indexOf(t.ref)>=0||(t.x-x0)*d<-40||(t.x-x)*d>44+t.ref.w*.5||Math.abs(t.y-y)>(t.kind==="boss"||t.ref.laBoss?130:75))return;trung.push(t.ref);if(danh([t],"vaCuoc",mult,{push:16,stun:.3,dir:d,nang:1}))shakePower=Math.max(shakePower,5)});
  if(Math.random()<.7)hatThem({x:x-d*rnd(10,70),y:y+rnd(-50,40),vx:-d*rnd(20,120),vy:rnd(-40,40),t:0,l:.4,r:rnd(1,2.6),m:Math.random()<.4?muc:"#ffe39a",g:0});
  if(f.t>=f.l&&!f.no){f.no=1;chop(x,y,.3,function(c,k){o(c,"f_chan5",0,0,150+k*30,1.3-k)},0,d)}};
}
function hoi(p){var v=Math.min(player.maxHp-player.hp,player.maxHp*p);player.hp+=v;updateHpUI();floatDamage(giua(),player.y-30,"+"+Math.round(v)+" HP","#b9f29a");vong(giua(),chan(),58,.5,1);for(var i=0;i<12;i++)hatThem({x:giua()+rnd(-30,30),y:chan()-rnd(0,30),vx:rnd(-8,8),vy:-rnd(50,120),t:0,l:.9,r:rnd(1,2.6),m:Math.random()<.5?nga:mau,g:0})}
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
var LAM={
 vaTu:function(d,r){lam("vaTu",1,[[0,"tu0"],[.16,"tu1"],[.62,"tu2"]],[[.05,function(){tuHat(12)}],[.35,function(){tuHat(10)}],[.7,function(){khiThem(C.nap[r-1]);vong(giua(),chan(),46,.35,1);chop(giua(),chan()-46,.34,function(c,k){o(c,"f_khi"+(k<.35?3:k<.7?4:5),0,0,74+k*46,.9-k*.8)});floatDamage(giua(),player.y-34,"KHÍ "+S.khi,mau)}]])},
 vaCuoc:function(d,r){
  var m=d.mult(r),ks=[[0,"cuoc5"],[.24,"cuoc0"]],ev=[[.12,function(){vong(giua(),chan(),60,.35,1);chop(giua(),chan()-50,.26,function(c,k){o(c,"f_da3",0,0,118,1.2-k)},1);playSfx("swing")}]],DA=[["cuoc2",-30,.3],["cuoc1",-50,-.06],["cuoc2",-30,.34],["cuoc3",-68,-.5],["cuoc1",-50,.02],["cuoc2",-30,.3]];
  for(var i=0;i<6;i++)(function(i){var t=.27+i*.09,q=DA[i];ks.push([t+.005,q[0]]);if(i<5)ks.push([t+.07,"cuoc0"]);
   ev.push([t+.02,function(){playSfx("swing");bongMuc(1);vetDa(giua()+huong()*26,chan()+q[1],q[2],118);if(i===2||i===4)chop(giua()+huong()*66,chan()-46,.2,function(c,k){o(c,"f_da"+(k<.5?4:5),0,0,150,1.1-k)});if(danh(truoc(C.tamCuoc,85,30),"vaCuoc",m,{push:2,stun:.22}))shakePower=Math.max(shakePower,2)}])})(i);
  ks.push([.84,"cuoc0"],[.97,"cuoc4"],[1.12,"cuoc0"]);
  ev.push([.95,function(){bongMuc(1);vetDa(giua()+huong()*24,chan()-49,0,165);chop(giua()+huong()*70,chan()-49,.22,function(c,k){o(c,k<.5?"f_chan3":"f_chan4",0,0,120,1.3-k)});shakePower=Math.max(shakePower,7);playSfx("no");chuongChan(C.chuong[0]+C.chuong[1]*r);if(!coVo()&&Math.random()<.1*rank("vaTam")){khiThem(5);floatDamage(giua(),player.y-40,"HOÀN 5 KHÍ",mau)}}]);
  lam("vaCuoc",1.28,ks,ev,{cap:function(t,dt){
   if(t>1.1){return}
   var san=floorUnder(giua(),chan()),dich=san-C.cao,l=dich-chan(),v=t<.12?0:t<1.02?kep(l/.07,-300,60):120;
   if(t>.12){player.ground=false;player.vy=v}
   vxDat(t>.12&&t<.86?huong()*(t<.3?300:truoc(46,85,10).length?20:120):0,dt);if(t>.12&&t<.3&&Math.random()<.3)bongMuc(.6)}})},
 vaXoay:function(d,r){var m=d.mult(r),ks=[[0,"cuoc5"]],ev=[[.06,function(){chop(giua(),chan()-46,.3,function(c,k){o(c,"f_may3",0,-20,190,1.3-k)},1)}]];for(var j=0;j<13;j++)ks.push([.1+j*.05,"xoay"+j%4]);ks.push([.78,"don0"]);
  for(var i=0;i<3;i++)(function(i){ev.push([.16+i*.2,function(){playSfx("swing");bongMuc(.8);chop(giua(),chan()-50-i*7,.24,function(c,k){o(c,"f_may"+Math.min(2,Math.floor(k*3)),0,18,255+k*25,1.35-k)});if(i===2)chop(giua(),chan()-60,.42,function(c,k){o(c,k<.55?"f_may4":"f_may5",0,-14,165,k<.55?.85:(1-k)*2)},1);danh(gan(d.range,85),"vaXoay",m,{push:4,stun:i===2?.5:.25})}])})(i);
  lam("vaXoay",.9,ks,ev,{nang:function(t){return Math.sin(kep(t/.86,0,1)*Math.PI)*16}})},
 vaQuyen:function(d,r){lam("vaQuyen",.62,[[0,"quyen0"],[.25,"quyen1"],[.46,"quyen2"]],[[.02,function(){tuHat(8)}],[.25,function(){playSfx("no");shakePower=Math.max(shakePower,5);chop(giua()+huong()*40,chan()-66,.36,function(c,k){var e=1-Math.pow(1-k,2);o(c,k<.2?"f_qt0":k<.74?"f_qt1":"f_qt2",20+e*140,0,150,k>.74?(1-k)*4:1)});vong(giua(),chan(),50,.3,1);danh(truoc(d.range,70),"vaQuyen",d.mult(r),{push:14,slow:2,nang:1})}]],{cap:function(t,dt){if(t>.25&&t<.36)vxDat(huong()*170,dt)}})},
 vaTrao:function(d,r){lam("vaTrao",.66,[[0,"don0"],[.12,"quyen3"],[.26,"quyen4"],[.46,"quyen5"]],[[.14,function(){playSfx("swing");var x=giua(),f=huong(),n=0;chop(x,chan()-54,.5,function(c,k){var X=k<.32?60+k/.32*185:k<.8?245-(k-.32)/.48*175:70;o(c,k<.32?"f_qt3":k<.8?"f_qt4":"f_qt5",X,0,150,k>.8?(1-k)*5:1)});
   var ds=truoc(d.range,70).slice(0,2+r);ds.forEach(function(t){var q=t.ref;if(t.kind==="mob"&&!q.laBoss&&!q.vat&&!q.bmNo&&Math.abs(q.y+q.h-chan())<40)S.keo.push({o:q,t:0,x0:q.x,x1:x+f*(46+(n++)*8)-q.w/2})});danh(ds,"vaTrao",d.mult(r),{stun:.7});shakePower=Math.max(shakePower,4)}]])},
 vaHong:function(d,r){lam("vaHong",.95,[[0,"gam0"],[.32,"gam1"],[.7,"gam2"]],[[.3,function(){playSfx("boss");shakePower=Math.max(shakePower,8);chop(giua(),chan()-60,.7,function(c,k){var e=1-Math.pow(1-k,2);o(c,k<.25?"f_gam3":k<.65?"f_gam4":"f_gam5",0,0,150+e*300,k>.65?(1-k)*2.9:1)});chop(giua()+huong()*46,chan()-112,.75,function(c,k){o(c,k<.14?"f_gam0":k<.7?"f_gam1":"f_gam2",0,-k*8,128+Math.min(1,k*5)*24,k>.7?(1-k)*3.3:1)},1);danh(gan(d.range,110),"vaHong",d.mult(r),{push:14,stun:d.choang(r)})}]])},
 vaChuong:function(d,r){lam("vaChuong",.6,[[0,"gam3"],[.2,"tu3"]],[[.2,function(){playSfx("kn_scale");vong(giua(),chan(),70,.4);player.shieldMax=player.shieldHp=Math.round(player.maxHp*(C.chuong_[0]+C.chuong_[1]*r+.01*S.khi));player.shieldTimer=8;S.khienT=0}]])},
 vaDich:function(d,r){var p=(C.hoi[0]+C.hoi[1]*r)/3;lam("vaDich",1.4,[[0,"gam3"]],[[.1,function(){khiThem(5);player.poisonTimer=player.burnTimer=player.slowTimer=0}],[.3,function(){hoi(p)}],[.65,function(){hoi(p)}],[1,function(){hoi(p)}]],{nang:function(t){return 10*Math.min(1,t*6,Math.max(0,(1.4-t)*6))}})},
 vaHai:function(d,r){lam("vaHai",.75,[[0,"tu0"],[.2,"tu1"],[.48,"gam0"]],[[.05,function(){tuHat(30)}],[.45,function(){playSfx("boss");S.hai=d.giay(r);khiThem(15);vong(giua(),chan(),130,.6);vong(giua(),chan(),80,.4,1);shakePower=Math.max(shakePower,6)}]])},
 vaBat:function(d,r){lam("vaBat",.7,[[0,"don0"],[.12,"gam3"],[.5,"gam2"]],[[.2,function(){playSfx("kn_scale");S.bat=d.giay(r);S.batT=0;S.giuDef=S.khi;vong(giua(),chan(),90,.5)}]])},
 vaNhuLai:function(d,r,kh){lam("vaNhuLai",1.2,[[0,"gam3"],[.16,"gam4"],[.56,"gam5"]],[[.05,function(){tuHat(26)}],[.3,function(){
   var t=truoc(400,120,40)[0],x=kep(t?t.x+huong()*50:giua()+huong()*170,60,map().width-60),y=chan(),f=chop(x,y,1.2,function(c,k){var t=f.t,i=t<.15?0:t<.32?1:t<.5?2:t<.78?3:t<1?4:5;o(c,"f_nl"+i,0,-150,330,i===5?(1.2-t)*5:1)},1);
   later(.32,function(){shakePower=Math.max(shakePower,14);playSfx("no");playSfx("boss");vong(x,y,230,.6);danh(gan(200,120,x),"vaNhuLai",d.mult(r)*(1+.2*kh),{stun:1,push:6,nang:1});for(var j=0;j<34;j++)hatThem({x:x+rnd(-170,170),y:y-rnd(0,20),vx:rnd(-160,160),vy:rnd(-380,-60),t:0,l:rnd(.4,.9),r:rnd(1.5,4),m:[muc,mau,nga,"#6d5a35"][j%4],g:700})})}]])}
};
Object.keys(LAM).forEach(function(id){skillActions[id]=function(d,r){var kh=pb&&pb.moMan?15:S.khi;if(id==="vaNhuLai")tieu(S.khi);else if(!(id==="vaCuoc"&&S.hai>0))tieu(d.khi);LAM[id](d,r,kh)}});
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ

// ----- 6. Chuỗi 4 đòn thường. attackStage giữ 1–3 cho phần chung: đòn 4 là đòn kết -----
var BAC=[1,2,2,3],DON=[["don0","don1",.34],["don0","don3",.36],["quyen0","quyen1",.38],["don5","don4",.5]];
attack=function(){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast&&!(player.skillCast.id==="vaTu"&&!autoCombat))return;boTu();
 if(!(player.comboWindow>0))S.n=0;var n=S.n;S.n=(n+1)%4;if(!n)S.du=0;player.comboIndex=BAC[n];player.comboWindow=.7;
 player.attackStage=BAC[n];player.atk=.34;player.cd=n===3?.48:.29;player.attackResolved=false;player.attackFacing=player.face||1;S.don={n:n,t:0};S.a=null;pheRaDon();
 ddRaDon(player.attackStage,player.attackFacing,attackSpeed());if(hacLongActive())vfx("hlClaw",giua(),player.y+player.h/2,.26,{face:player.attackFacing});
 later(.1/attackSpeed(),function(){var f=player.face||1,y=chan();if(n===3){bongMuc(.8);chop(giua()+f*52,y-60,.26,function(c,k){h_(c,k<.55?"f_combo2":"f_combo5",k*14,0,64,1.4-k)},0,f)}else{if(danhHieu.mo>=2)bongMuc(.5);chop(giua()+f*(n===2?50:42),y-(n===1?62:n===2?66:70),.2,function(c,k){h_(c,(n===1?["f_combo1","f_combo4"]:["f_combo0","f_combo3"])[k<.5?0:1],k*16,0,n===1?44:n===2?82:64,1.4-k)},0,f)}});
 playSfx(n===3?"swing3":"swing");
};
var _ne=dodge;dodge=function(){if(!(player.dodgeCooldown>0))boTu();_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
var _ddTrung=ddTrung;ddTrung=function(ds,wx,wy,nang){_ddTrung(ds,wx,wy,nang);S.du++;ds.slice(0,3).forEach(function(d){toe(d.ref.x+d.ref.w/2,d.ref.y+d.ref.h/2,2,S.don&&S.don.n===3,player.face||1)});if(S.don&&S.don.n===3&&S.du>=4){khiThem(1);floatDamage(giua(),player.y-34,"+1 KHÍ",mau)}};
tmVet=function(){return true}; // vệt chém của phần chung không vẽ, đã có vệt quyền cước riêng
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.va=[24,-62];
Object.assign(DON_DANH.mau,{t1:"#FFF6DC",t2:"#FFD98A",t3:"#D99A2B",vien:"#140B09",v1:"#FFFDF2",v2:"#FFE39A",v3:"#FFC94A"});

// ----- 7. Mỗi khung hình -----
// Giữ nút hoặc phím của ô đang gắn Tụ Khí thì tụ liên tục
for(var i0=0;i0<SKILL_TRANG;i0++)(function(i){nhanGiu(el("skill"+(i+1)),function(){S.giu["n"+i]=1},function(){delete S.giu["n"+i]})})(i0);
window.addEventListener("keydown",function(e){var m=/^Digit([1-4])$/.exec(e.code);if(m)S.giu["n"+(m[1]-1)]=1});
window.addEventListener("keyup",function(e){var m=/^Digit([1-4])$/.exec(e.code);if(m)delete S.giu["n"+(m[1]-1)]});window.addEventListener("blur",function(){S.giu={}});
function dangGiuTu(){for(var i=0;i<SKILL_TRANG;i++)if(S.giu["n"+i]&&skillSlots[skillTrang*SKILL_TRANG+i]==="vaTu")return skillTrang*SKILL_TRANG+i;return -1}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dead){if(S.khi||S.a||S.hai||S.bat){S.khi=S.han=S.hai=S.bat=S.bu=S.giuDef=0;S.a=S.don=null;S.keo=[]}}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.tick&&!dialogOpen)f.tick();if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}if(q.hut){var u=dt/(q.l-q.t+dt);q.x+=(giua()+huong()*6-q.x)*u;q.y+=(chan()-48-q.y)*u}else{q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}}
 S.khienT+=dt;S.khienDau+=dt;
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>DON[S.don.n][2])S.don=null}
 if(dialogOpen||player.dead)return;
 if(S.khi>0&&(S.han-=dt)<=0){S.khi=0;S.han=0;floatDamage(giua(),player.y-34,"KHÍ ĐÃ TAN","#d8c9a4")}
 S.bu=Math.max(0,S.bu-dt);S.hai=Math.max(0,S.hai-dt);if(S.bat>0){S.batT+=dt;S.bat-=dt;player.hitStun=0;if(S.bat<=0){S.bat=0;S.giuDef=0}}
 S.keo=S.keo.filter(function(k){if(!(k.o.hp>0))return false;k.t+=dt/.24;var e=Math.min(1,k.t);k.o.x=k.x0+(k.x1-k.x0)*e*e;return e<1});
 var a=S.a;if(a){a.t+=dt;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
 var g=dangGiuTu();if(g>=0&&!player.skillCast&&!(player.atk>0)&&player.ground&&skillReady("vaTu")){S.giu.im=1;castSkill(g);delete S.giu.im}
};
var _vaoSat=incomingDamage;incomingDamage=function(b){var n=_vaoSat(b);return !hkBia&&player.skillCast&&player.skillCast.id==="vaCuoc"?Math.max(1,Math.round(n*(1-C.ne))):n}; // đang đá trên không thì đỡ đau
var _hap=absorbDamage;absorbDamage=function(n){if(!hkBia&&player.shieldHp>0)S.khienDau=0;return _hap(n)};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.a=S.don=null;S.keo=[];S.hai=S.bat=S.giuDef=0;S.hu=[];S.sau=[];S.bong=[]};

// ----- 8. Vẽ người -----
var NANG={cuoc1:-16,cuoc2:-16,cuoc3:-16,cuoc4:-16};
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.28?0:k<.62?1:k<.98?2:k<1.3?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.08?"dau1":"dau0";
 if(p.dodgeTime>0)return "chay2";if(S.don){var D=DON[S.don.n];return S.don.t<.12?D[0]:S.don.t<D[2]*.8?D[1]:"don0"}
 if(p.blocking)return "tu3";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return "cuoc0";
 if(moving){return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/132000%1*6)}
 return "dung"+Math.floor(now/310)%4;
}
function sang(c,x,y,r,al){var g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,"rgba(255,226,140,"+al+")");g.addColorStop(.4,"rgba(255,180,50,"+al*.45+")");g.addColorStop(1,"rgba(255,150,20,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function veNV(c,k,khi,t){ // gốc ở bàn chân, đơn vị px thế giới. khi: số hạt sáng
 var i=ANH.nv;if(!co(i))return false;var q=VAA.nv.m[k],m=VAA.nvm[k],mo=danhHieu.mo;c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.translate(0,NANG[k]||0);c.scale(K,K);
 c.drawImage(i,q[0],q[1],q[2],q[3],-m.x,-q[3],q[2],q[3]);
 var H=VAA.hat.m[k],s=.35+.65*khi/15;
 if(H&&co(ANH.hat)&&(khi||mo>=4)){var x=m.g[0]-m.x,y=m.g[1]-q[3],cx=x+H[2]/2,cy=y+H[3]*.42,n=khi;c.save();
  if(!khi){c.globalAlpha*=.3+.1*Math.sin(t*2);n=15}
  if(n<15){c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,140,220*Math.PI/180,(220-260*n/15)*Math.PI/180,true);c.closePath();c.clip()}
  c.drawImage(ANH.hat,H[0],H[1],H[2],H[3],x,y,H[2],H[3]);if(khi){c.globalCompositeOperation="lighter";c.globalAlpha*=.22+.12*Math.sin(t*6);c.drawImage(ANH.hat,H[0],H[1],H[2],H[3],x,y,H[2],H[3])}c.restore()}
 c.globalCompositeOperation="lighter";
 if(khi&&m.t)for(var j=0;j<4;j+=2){if(j&&m.t[0]===m.t[2]&&m.t[1]===m.t[3])break;sang(c,m.t[j],m.t[j+1],(20+s*17)*(1+.09*Math.sin(t*17+j)),.32+.3*s)}
 if(mo>=1){var ra=mo>=3&&(S.a||S.don);sang(c,-14,-34,ra?58:36,(.1+.03*mo)*(ra?1.7:1));sang(c,18,-34,ra?58:36,(.1+.03*mo)*(ra?1.7:1))} // băng chân sáng theo danh hiệu
 c.restore();return true;
}
skinMa=function(){return "va"};dhMaCua=function(){return "va"};mdSkin=function(){return "va"};asBac=function(){return 0};
asSau=function(){return true}; // không có bóng dưới chân; va2.js cho bóng trở về ở cuối truyện
veHero=function(c,p,now,moving,air){
 var t=now/1000,mo=danhHieu.mo,f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air);c.save();c.translate(0,SKIN_CHAN);
 if(S.a&&S.a.nang)c.translate(0,-S.a.nang(S.a.t));
 if(mo>=7&&!p.dead){c.save();c.translate(0,-72);c.globalAlpha=.55+.12*Math.sin(t*1.6);c.strokeStyle="#ffe39a";c.lineWidth=2.4;c.beginPath();c.arc(0,0,30,0,7);c.stroke();c.lineWidth=1;c.beginPath();c.arc(0,0,35,0,7);c.stroke();for(var i=0;i<12;i++){var g=i*.5236+t*.25;c.beginPath();c.moveTo(Math.cos(g)*37,Math.sin(g)*37);c.lineTo(Math.cos(g)*(i%2?42:46),Math.sin(g)*(i%2?42:46));c.stroke()}c.globalCompositeOperation="lighter";c.globalAlpha=1;sang(c,0,0,46,.28);c.restore()}
 c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.75;var ok=veNV(c,k,p.dead?0:pb&&pb.moMan?15:S.khi,t);c.restore();
 if(ok&&mo>=6&&!p.dead){c.save();c.font="700 9px serif";c.textAlign="center";c.fillStyle="#ffdf8a";for(i=0;i<6;i++){g=i*1.047+t*.8;c.globalAlpha=.35+.35*Math.sin(g);c.fillText("唵嘛呢叭咪吽"[i],Math.cos(g)*36,-34+Math.sin(g)*9)}c.restore()}
 return ok;
};
function veBong(b){if(b.t<0)return;if(!co(ANH.nv))return;
 var q=VAA.nv.m[b.k_],m=VAA.nvm[b.k_];ctx.save();ctx.globalAlpha=Math.max(0,1-b.t/b.l)*.55*b.k;ctx.translate(b.x-b.m*b.t*46,b.y+(NANG[b.k_]||0));ctx.scale(b.m*K,K);ctx.drawImage(oMau(ANH.nv,"#1c0f0b",q),0,0,q[2],q[3],-m.x,-q[3],q[2],q[3]);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l));ctx.restore()})}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người, trước quái
 _veTren(base);var t=performance.now()/1000,x=giua(),y=chan();ctx.save();ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";lop(S.sau);S.bong.forEach(veBong);
 if(!player.dead){ctx.save();ctx.translate(x,y);
  if(S.bat>0)o(ctx,S.batT<.22?"f_bien2":"f_bien3",0,-104,235,S.batT<.22?.9:Math.min(.5,S.bat*.5)*(.9+.1*Math.sin(t*3)));
  if(S.hai>0)o(ctx,Math.floor(t*6)%2?"f_bien0":"f_bien1",0,-74,195,Math.min(.6,S.hai*1.5));
  if(S.a&&S.a.id==="vaDich"){var u=S.a.t;o(ctx,u<.4?"f_bien4":"f_bien5",0,-20,125,Math.min(1,u*6,(1.4-u)*6))}ctx.restore()}
 lop(S.hu.slice());ctx.restore()};
veKnTruoc=function(){
 var x=giua(),y=chan(),t=S.khienT,k;ctx.save();ctx.imageSmoothingQuality="medium";
 if(S.a&&S.a.id==="vaTu"){t=S.a.t;ctx.save();ctx.translate(x,y-58);ctx.scale(huong(),1);o(ctx,"f_khi"+(t<.2?0:t<.42?1:Math.floor(t*9)%2?2:1),0,0,150,t>.8?(1-t)*5:1);ctx.restore();t=S.khienT}
 if(player.shieldHp>0&&!player.dead){k=t<.09?"f_chuong0":t<.18?"f_chuong1":S.khienDau<.14?"f_chuong4":Math.floor(t*2.5)%2?"f_chuong3":"f_chuong2";ctx.save();ctx.translate(x,y-52);o(ctx,k,0,0,158,t<.5||k==="f_chuong4"?.95:.6);ctx.restore()}
 S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore();
};
// Danh hiệu: tên riêng, không đổi hình
var DH_MO=["Băng chân có ánh kinh mờ.","Đánh thường cũng để lại bóng mực.","Băng chân sáng khi ra đòn.","Hai bóng mực, chuỗi hạt luôn phát sáng.","Ba bóng mực, đất nứt dưới chân.","Chữ kinh bay quanh người.","Vòng sáng sau lưng."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=VAA.i.mat});
var TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=NV_TEN_DH[3][i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","BÓNG MỰC"));p.appendChild(mk("div","dhKe",danhHieu.mo?DH_MO.slice(0,danhHieu.mo).join(" "):"Có danh hiệu thì băng chân bắt đầu có ánh kinh, danh hiệu càng cao bóng mực càng rõ."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,danhHieu.mo-1)]+" +1% HP, +1% công"};

// ----- 9. Vũ khí: cùng chỉ số, đổi tên và hình thành song quyền hộ thủ -----
var KB={hl_than_thuong:["h20","Hắc Long Trảo"],tv_tram_quan:["h21","Bạch Hổ Quyền"],ct_kiem:["h22","Chu Tước Quyền"],tb_cuu_tiet:["h30","Lôi Phù Quyền"],tl_bao_chua:["h31","Huyết Lang Quyền"],kl_giac_kiem:["h32","Kỳ Lân Quyền"],th_thai_a:["h33","Trấn Quốc Quyền"],vd_tuoc_danh:["h33","Tước Danh Quyền"]},I=VAA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I[KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"INT")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"INT")});
[["shu","h13"],["wei","h14"],["wu","h15"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["h10","Thô Bố Quyền Sáo"],["h11","Thanh Đồng Hộ Thủ"],["h12","Lam Cương Hộ Thủ"]],TP={shu:["h13","Bạch Hạc Hộ Thủ"],wei:["h14","Huyền Thiết Hộ Thủ"],wu:["h15","Xích Lân Hộ Thủ"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k=vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I[vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 10. Nút chiêu: số khí, giá khí, dòng trạng thái -----
var nhan3=[],dong=mk("span");dong.id="vaBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho vaNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var s=mk("style");s.textContent=".vaThieu .ico{filter:grayscale(.75) brightness(.6)}#vaBuff{color:#ffdf8a}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;var tran=!!(pb&&pb.moMan);
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],d=id&&skillById[id],mien=tran||id==="vaCuoc"&&S.hai>0,t=!d?"":id==="vaTu"?S.khi+"/15":d.khi>0&&!mien?d.khi+" khí":"",thieu=!!d&&d.khi>0&&!mien&&S.khi<d.khi;
  uiSet("vaN"+i,t+"|"+thieu,function(){e.textContent=t;e.className="tmNho vaNho"+(id==="vaTu"?" song":thieu?" het":"");el("skill"+(i+1)).classList.toggle("vaThieu",thieu)})});
 var b=[];if(S.khi>0&&!tran)b.push("✊ Khí "+S.khi+"/15 · "+Math.ceil(S.han)+"s");if(S.hai>0)b.push("Khí Hải "+Math.ceil(S.hai)+"s");if(S.bat>0)b.push("Bất Động "+Math.ceil(S.bat)+"s");
 uiSet("vaKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong);
};
var _chiTietKn=renderSkillDetail;renderSkillDetail=function(side){_chiTietKn(side);var d=skillById[selectedSkill],s=side.querySelector(".skDetailHead small");if(d.kind==="active"&&s)s.textContent=(d.ult?"Tuyệt kỹ":"Chủ động")+" · "+(d.id==="vaTu"?"Giữ nút để tụ":d.id==="vaDich"?"Nhận 5 khí":d.id==="vaNhuLai"?"Dùng hết khí":d.khi?"Tốn "+d.khi+" khí":"Không tốn khí")+" · "+d.mp+" nội lực · "+(d.cd?"Hồi "+d.cd+" giây":"Không hồi chiêu")};

// ----- 11. Auto: tụ khí, gom, xài khí dư, Vô Ảnh Cước, chen chuỗi 4 đòn -----
if(farmPrefs.vaTK===undefined)farmPrefs.vaTK=true;if(farmPrefs.vaHT===undefined)farmPrefs.vaHT=true;
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 [mk("div","qHead","CHIÊU CỦA VÔ ẢNH"),farmRow("Dùng tuyệt kỹ","Khí Hải Vô Lượng, Kim Cang Bất Động và Như Lai Thần Chưởng khi gặp boss hoặc đông quái.",farmToggle("autoVaTK",function(){return farmPrefs.vaTK!==false},function(v){farmPrefs.vaTK=v})),farmRow("Dùng chiêu hỗ trợ","Kim Chung Tráo khi bị vây, Dịch Cân Kinh khi HP dưới 60%.",farmToggle("autoVaHT",function(){return farmPrefs.vaHT!==false},function(v){farmPrefs.vaHT=v}))].forEach(function(e){p.insertBefore(e,n)})};
function raO(id){var i=skillSlots.indexOf(id);return i>=0&&skillReady(id)&&castSkill(i)}
// Tụ rồi đá có lời hơn đánh thường không: sát thương Vô Ảnh Cước chia cho thời gian tụ đủ 10 khí cộng thời gian đá
function dangTu(){var r=rank("vaCuoc"),g=C.nap[Math.max(1,rank("vaTu"))-1];return r>0&&(6*(C.cuoc[0]+C.cuoc[1]*r)+C.chuong[0]+C.chuong[1]*r)/(Math.ceil(10/g)*.97+1.28)>3.9}
function lon(t){return t.kind==="boss"||t.ref.elite||t.ref.anTu||t.ref.laBoss}
BUFF_TRUOC=[{id:"vaChuong",con:function(){return khienCon()||S.khi<5}}];
autoSelfSkill=function(){
 var hp=player.hp/player.maxHp,t=autoTarget,k=S.khi,vo=coVo(),dich=t&&t.kind!=="loot"&&Math.abs(t.ref.x+t.ref.w/2-giua())<420&&Math.abs(t.ref.y+t.ref.h-chan())<160,xa=dich?Math.abs(t.ref.x+t.ref.w/2-giua()):999;
 if(farmPrefs.vaHT!==false&&hp<.6&&raO("vaDich"))return true;
 if(!player.ground||player.climbing)return false;
 if(dich){var g=gan(150,90),to=lon(t);
  if(farmPrefs.vaHT!==false&&!(player.shieldHp>0)&&(to&&xa<220||g.length>=3||g.length&&hp<.7)&&raO("vaChuong"))return true;
  if(farmPrefs.vaTK!==false){if(k>=10&&(to&&xa<260||g.length>=4)&&raO("vaBat"))return true;if(k<10&&!vo&&rank("vaCuoc")&&(to&&xa<200||g.length>=3)&&raO("vaHai"))return true}}
 if(vo)return false;
 var to_=lon(t||{ref:{}}),nguy=pb&&(pbDeDoa()||dtTrongLua(giua(),4)),gang=C.nap[Math.max(1,rank("vaTu"))-1],muc=rank("vaCuoc")&&(dangTu()||gang>3&&gan(260,85).length>=3)?rank("vaTrao")&&skillSlots.indexOf("vaTrao")>=0&&!(skillCd.vaTrao>0)?13:10:1;if(nguy)return false;
 if(!t||t.kind==="loot")return k<15&&!(t&&t.kind==="loot")&&raO("vaTu");
 if(!dich)return k>0&&S.han<3&&raO("vaTu");
 if(k>=muc)return false;
 if(!k&&(to_||gan(260,85).length>1)&&raO("vaTu"))return true; // có khí là có thêm sát thương
 // còn ngoài tầm đòn thì vừa đi vừa tụ; áp sát rồi chỉ tụ khi mỗi nhịp đủ lời so với đánh thường
 var ho=xa-t.ref.w/2;if(ho>62&&ho<270)return raO("vaTu");
 return (gang>=4||gang>=3&&(k+gang>=10||gan(110,85).length>=3))&&rank("vaCuoc")>0&&!(S.n>0&&player.comboWindow>0&&k<5)&&raO("vaTu");
};
autoCastSkill=function(t,dx,dy){
 if(pb&&(pbDeDoa()||dtTrongLua(giua(),4)))return false;
 var a=Math.abs(dx),b=Math.abs(dy),k=S.khi,vo=coVo(),to=lon(t),coc=rank("vaCuoc")&&skillSlots.indexOf("vaCuoc")>=0,giu=coc&&(dangTu()||gan(260,85).length>=3)?10:0,d=dx<0?-1:1,x=giua(),hp=player.hp/player.maxHp;
 var g2=gan(200,90),hang=gan(390,85).filter(function(q){return (q.x-x)*d>-16}),sat=hang.filter(function(q){return Math.abs(q.x-x)<150}).length;
 if(b>110)return false;
 if(farmPrefs.vaTK!==false&&!vo&&k>=15&&(to||hang.length>=5)&&a<360&&raO("vaNhuLai"))return true;
 if(!vo){
  if(hp<.45&&g2.length>=3&&k>=4&&k<10&&raO("vaHong"))return true;
  var gom=hang.filter(function(q){return Math.abs(q.x-x)<260});
  if(k>=giu+3&&gom.length>=2&&gom.some(function(q){return Math.abs(q.x-x)>85})&&raO("vaTrao"))return true;
  if(k>=giu+4&&(g2.length>=3||to&&a<180)&&raO("vaHong"))return true;
  if(k>=giu+3&&(gan(120,85).length>=2||!coc&&a<100||to&&a<110)&&raO("vaXoay"))return true;
  if(k>=giu+2&&a<190&&b<60&&raO("vaQuyen"))return true;
 }
 if((sat||hang.length>=2)&&a<340&&raO("vaCuoc"))return true;
 return false;
};
// vừa tụ vừa bước tới mục tiêu
var _buocAuto=autoCombatStep;autoCombatStep=function(dt){
 var c=player.skillCast,t=autoTarget;if(c&&c.id==="vaTu"&&pb&&(pbDeDoa()||dtTrongLua(giua(),4))){boTu();return _buocAuto(dt)}if(!c||c.id!=="vaTu"||!t||t.kind==="loot"||player.hitStun>0)return _buocAuto(dt);
 var dx=t.ref.x+t.ref.w/2-giua(),d=Math.abs(dx)>90&&Math.abs(t.ref.y+t.ref.h-chan())<20?Math.sign(dx):0,f=playerPlatform(),p=f>0&&map().platforms[f];if(p&&(giua()+d*24<p.x||giua()+d*24>p.x+p.w))d=0;return pb?pbTranh(d):xbTranh(ndTranh(d))};

// ----- 12. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=3;return r};
mdTenHien=function(){return tenNV||"Vô Ảnh"};
mdTenNgau=function(){var h1=["Vô","Tịnh","Giác","Huệ","Tuệ","Không","Viên","Thiện"],t=["Ảnh","Không","Tâm","Minh","Trần","Hải","Viễn","Giác"],r,a,b;do{a=h1[Math.floor(Math.random()*8)];b=t[Math.floor(Math.random()*8)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Thiếu hiệp|Đại hiệp/g,"Đại sư").replace(/thiếu hiệp|đại hiệp/g,"đại sư").replace(/ngoại hình mới, /g,"bóng mực rõ hơn, ").replace(/Du Hiệp/g,NV_TEN_DH[3][0]).replace(/Nghĩa Sĩ/g,NV_TEN_DH[3][1]).replace(/Kiếm Khách/g,NV_TEN_DH[3][2]).replace(/Kiếm Thánh/g,NV_TEN_DH[3][6])}
function loiNang(s){return s.replace(/Đẹp trai ghê/g,"Ngầu ghê").replace(/Đường kiếm/g,"Đường quyền").replace(/Thiếp múa/g,"Tiểu nữ múa").replace(/Chàng/g,"Đại sư").replace(/chàng/g,"đại sư").replace(/Thiếp/g,"Tiểu nữ").replace(/thiếp/g,"tiểu nữ")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=NV_TEN_DH[3][a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("ba lần liền để ra đủ ba chiêu","bốn lần liền để ra đủ bốn chiêu").replace("để chém liên tục","để đánh liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Vô Ảnh";mdMoTen("Pháp danh của đại sư là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["vaCuoc","vaXoay","vaHong","vaNhuLai"];
var _vao=mdTranVao;mdTranVao=function(){_vao();character.int=5+Math.round((character.str-5)*2/C.intCong);character.str=5;updateCharacterUI();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI()};
window.VA_THU={S:S,C:C,khiThem:khiThem,def:defTong,int:int};
})()}
// =====================================================================
// VÔ ẢNH, ĐỢT 2 (v6.35): lời riêng, chuỗi Cuốn sổ độ điệp, mở đầu chùa Bạch Mã, cái bóng trở về ở Lv70
// =====================================================================
if(VA){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",Q=questById,S=window.VA_THU.S;

// ----- 1. Người nói -----
NPC_ANH.va={img:newImg(VAA.i.mat),m:[[0,0,128,305]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="va"?mdTenHien():_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};
// Người trong thôn, trong quân gọi Vô Ảnh là đại sư; kẻ địch vẫn gọi ngươi
var QUEN=[LB,TP,DN,TL,HN,HP,TD,TU,HC,"npc_ma_thiet","npc_luc_an","npc_tq_linh_gac","npc_tuan_du","chu_du"];
function goi(s){return s.replace(/(^|[.!?…] |“)Ngươi(?!\p{L})/gu,"$1Đại sư").replace(/(?<!\p{L}|các )ngươi(?!\p{L})/gu,"đại sư")}
CHINH.forEach(function(q){["ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=goi(q[k])});["moi","xong"].forEach(function(k){(q[k]||[]).forEach(function(l){if(QUEN.indexOf(l[0])>=0)l[1]=goi(l[1])})});(q.loi||[]).forEach(function(l){if(QUEN.indexOf(l[1])>=0)l[2]=goi(l[2])})});

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Đại sư tỉnh rồi à? Ba ngày nay bụng đại sư réo to hơn trống làng. Đây, mảnh vải có dấu đầu hổ đại sư nắm chặt lúc lão vớt lên. Ăn cháo đi, rồi ghé Võ sư Trần Phong.",sau:[["va","Đa tạ lão trượng. Còn cháo không ạ?"],["mun","Meo. Đầu trơn ghê, mà ấm nữa. Mun ngủ đây một lát."]]},
 luyen_vo:{done:"Không đao không kiếm mà hạ tám tên. Ta đứng xem kỹ lắm, vẫn không thấy bóng chân đại sư đâu. Đá nhanh tới vậy là cùng! Trinh sát ở Đào Nguyên đang cần người như đại sư.",sau:[["va","Tiểu tăng có xin lỗi họ trước rồi mới đá."]]},
 don_duong:{them:[["va","Họ đánh hăng thế mà không ai thở dốc. Lạ thật."]]},
 the_tre:{them:[["va","Tiểu tăng không nhớ mình từng đi lính. Tiểu tăng chỉ nhớ quét sân."]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình đại sư."],["va","Giữ cổng thì tiểu tăng quen lắm. Mà quen từ bao giờ nhỉ?"],["mun","Mun ngửi thử nào… Lạ ghê, Mun không nghe mùi người. Chỉ nghe mùi cháo."]]},
 du_hiep:{moi:[[LB,"Cả làng hỏi lão nhặt ai về. Lão hỏi tên cha mẹ đặt, đại sư bảo đi tu thì để lại ngoài cổng chùa rồi. Vậy đi đi, để họ có cái tên mà gọi."]],xong:[[LB,"Nghe không? Khổ Hạnh Tăng, cả làng gọi thế đấy! Đại sư muốn biết mình từ đâu tới thì sang Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["va","Có người gọi thì vui thật. Sao lão trượng lại thở dài?"]]},
 son_tac:{them:[["va","Vậy để tiểu tăng tụng cho họ một bài. Không có xác thì tụng cho cái bãi cũng được."]]},
 lenh_bai:{sau:[["va","Thí chủ đọc to từng tên giúp. Tên người khác thì tiểu tăng nhớ giỏi lắm."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn đại sư. Đưa tay đây ta xem mạch cho. …Đại sư ngồi yên, ta bắt lại lần nữa. Thôi, thuốc này đại sư không cần uống đâu.",sau:[["va","Tiểu tăng bệnh nặng lắm sao?"],[HN,"Không. Mạch của người đói thôi. Về ăn cháo đi."]]},
 a_tu:{them:[["va","Quên tên à? Tiểu tăng cũng đang quên đây. Hôm nào gặp lại, hai người hỏi giúp nhau."]]},
 nghia_si:{them:[["va","Tiểu tăng đi ngay. Trong động… có gì ăn không?"]]},
 dep_khan_vang:{sau:[["va","Lục thí chủ, đắp lại mộ cho ông ấy đi. Bị gọi dậy hoài chắc mệt lắm."]]},
 loi_bia:{them:[["va","Đường xuống lòng đất mà gió lại thổi lên. Như có ai đang hít thở."]]},
 hang_o:{sau:[["va","Giáp rỗng mà biết đau. Lúc nãy tiểu tăng xin lỗi, nó có dừng lại một nhịp."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Ngươi cũng nghe tiếng gọi, phải không?” …Hắn hỏi đại sư à? Mà sao đại sư cứ nhìn xuống chân mình thế?"},
 kiem_khach:{xong:[["boss","Bọn ta mất cả mặt lẫn tên. Ngươi mất tên mà vẫn còn mặt. Vậy ngươi để quên thứ gì?"],["va","Tiểu tăng cũng đang tìm."],[LB,"Tróc Quỷ Tăng rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi ngang đèn, đại sư nhớ đi nhanh nhanh một chút."],["va","Sao vậy lão trượng?"],[LB,"…Gió. Gió làm tắt đèn của lão."]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên mà còn thở, hiếm đấy. Ta là Triệu Dực. Nắng chang chang mà nhìn đại sư cứ thấy thiếu thiếu cái gì. Thôi, sang Quan Độ đi, ta đang thiếu người gan."]]},
 o_sao:{sau:[["va","Tiểu tăng đốt lương, giờ mười vạn người đói. Đêm nay tiểu tăng nhịn cùng họ."]]},
 thu_nha:{xong:[["","Trong bọc có một lá thư gửi chùa Bạch Mã. Chỗ ghi tên người nhận đã nhòe nước."],["va","“Con ở chùa nhớ ăn cho no. Thầy bảo mẹ không được gọi tên con nữa, nên mẹ gọi thầm trong bụng.”"],[TD,"Thư của ai thế?"],["va","Tiểu tăng không biết. Đọc xong tự nhiên thấy đói."]]},
 dh_do_uy:{xong:[[TD,"Độ Vong Tăng! Cả ba mươi người đều còn đây. Đại sư cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["va","Lạc Dương. Hình như tiểu tăng để quên cây chổi ở đó."]]},
 tra_no:{loi:[[.3,"lu_bo","Nhà sư giữ cổng. Hôm đó ngươi xin lỗi ta trước khi đá, ta nhớ mãi."],[.31,"va","Vậy hôm nay cũng xin lỗi thí chủ trước."],[.6,"lu_bo","Chùa cháy rồi mà cổng vẫn có người gác. Đêm nào ta cũng thấy. Hắn đứng y như ngươi."]],xong:[["","Lữ Bố ngã xuống. Lần này đại sư là người đứng lại."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"],["va","Còn người gác cổng chùa Bạch Mã là ai, thí chủ có biết không?"],[TU,"Ta tới xem rồi. Cổng trống không, chỉ có một vệt bóng trên tường."]]},
 phi_tuong:{them:[["va","Hai chữ đó tiểu tăng nhớ giùm. Thí chủ yên tâm."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],["va","Thí chủ nhớ ra tên rồi. Mừng thật. Tiểu tăng hơi ghen tị."],[TD,"Ba quân đang hô tên đại sư đấy, Kim Cang! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ đại sư ở thôn."]]},
 bia_tay_thanh:{done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Dòng cuối lạ lắm. Đại sư tự xem đi."},
 ky_lan_khoc:{them:[["va","Nó chào nhầm người rồi. Tiểu tăng chỉ là người quét sân."]]},
 chat_xich:{done:"Cú đá khá lắm! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém."},
 van_nguoi:{them:[["va","Một vạn ba nghìn cái tên. Tiểu tăng thuộc được bảy trăm rồi, còn lại tối nay học tiếp."]]},
 dh_dai_tuong:{loi2:"Ngươi còn đánh hộ ai? Dưới chân ngươi trống trơn kìa, tự nhìn đi.",xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy."],["va","Nuôi tiểu tăng chỉ có lão trượng nấu cháo ở thôn thôi."],["",  "Đại sư nhớ tới ngọn đèn đêm nào lão cũng thắp."],[HC,"La Hán, cửa Tần Lăng mở rồi! Nhưng đại sư về thôn trước đi. Lão thấy mặt đại sư trắng bệch."]]},
 cua_lang:{loi:[[.3,"thong_soai","Kẻ không bóng. Ta đợi ngươi lâu rồi. Khoan… Ngươi còn tên?"],[.31,"va","Tiểu tăng đang đi tìm. Thí chủ có thấy ở đâu không?"],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Kẻ không tên không bóng, nhập ngũ!"],[.34,"va","Thưa bệ hạ, tiểu tăng đang đói, không đi được."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["va","Doanh Chính thí chủ. Về thôi, mẹ thí chủ đợi cơm."],["thuy_hoang","…Mẹ gọi. Trẫm về."],["","Giữa kho sách của lăng có một cuốn sổ cháy mất góc. Ngoài bìa đề: Bạch Mã Tự, sổ độ điệp."],[LB,"Vô Ảnh Tôn Giả. Thiên hạ gọi đại sư như thế đấy. Về thôn đi, nhớ mang cả cuốn sổ ấy theo."]]},
 binh_an:{done:"Đại sư về đúng lúc lắm. Đèn sắp cạn dầu rồi, lão không châm thêm nữa. Cuốn sổ đâu? Lại đây ngồi với lão."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them);if(r.loi2)q.loi[1]=[q.loi[1][0],q.loi[1][1],r.loi2]});
Q.chat_xich.ask=Q.chat_xich.ask.replace("chém đứt","đá gãy");Q.chat_xich.moi.forEach(function(l){l[1]=l[1].replace("chém đứt","đá gãy")});Q.chat_xich.desc=Q.chat_xich.desc.replace("Chém đứt","Đá gãy");
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});if(ok&&id==="binh_an")veBong=-1;return ok};

// ----- 3. Chuỗi phụ Cuốn sổ độ điệp: tự nhận, tự xong -----
var SO=[
 {id:"so_giay_goi",name:"Tờ giấy gói thuốc",giver:HN,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Giấy gói thuốc của Hoa Nương có dấu chùa Bạch Mã. Gom thêm từ bọn cướp ở Trác Quận.",
  moi:[[HN,"Đại sư xem tờ giấy ta gói thuốc này, có dấu chùa Bạch Mã. Bọn cướp bán giấy vụn cả xấp, chắc còn nữa."]],xong:[["va","Đây là sổ độ điệp của chùa. Ai xuống tóc cũng được ghi lại tên thật. Vậy là có cả tên tiểu tăng."]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Giấy Có Dấu Chùa (từ quái Trác Quận)"}]},
 {id:"so_bia_chay",name:"Nửa bìa sổ cháy",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Trong Hắc Phong Động có kinh sách của chùa. Tìm bìa cuốn sổ độ điệp.",
  moi:[["va","Trong hang này có mùi kinh cũ. Ai mang sách chùa xuống đây làm gì?"]],xong:[[HP,"Chúng gom sổ sách để dò tên. Tên nào không còn ai nhớ thì chúng gọi đi."],["va","Thầy tiểu tăng từng dặn: tên để ngoài cổng chùa, đừng cho ai nhặt mất."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Nửa Bìa Sổ Cháy (từ quái Hắc Phong)"}]},
 {id:"so_trang_chao",name:"Trang sổ dính cháo",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Lính Viên lấy trang sổ chùa lót nồi. Tìm lại trang ấy.",
  moi:[[TD,"Lính Viên xé sổ nhà chùa lót nồi cháo. Đại sư muốn tìm thì lục trại chúng xem."]],xong:[["va","“Đứa trẻ thứ bảy. Ăn khỏe, ngủ khỏe, làm đổ cây chổi cũng xin lỗi cây chổi.”"],[TD,"Nghe giống ai quá nhỉ."],["va","Chỗ ghi tên thì cháy mất rồi."]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Trang Sổ Dính Cháo (từ Viên Quân)"}]},
 {id:"so_kho_chua",name:"Tro trong kho chùa",giver:TU,sau1:"tra_no",cap:40,lv:44,gold:3000,stones:6,desc:"Kho chùa Bạch Mã ở Lạc Dương chưa cháy hết. Thắng Diệt Đổng Trác thêm một lần để vào tìm.",
  moi:[[TU,"Kho chùa Bạch Mã chưa cháy hết đâu. Muốn vào thì phải qua Đổng Trác lần nữa, đại sư chịu khó."]],xong:[["","Trong lớp tro còn một mẩu giấy, trên đó đúng một chữ: Thạch."],["va","Họ Thạch. Tiểu tăng họ Thạch."],[TU,"Còn tên thì sao?"],["va","Nửa trang ấy bị mang xuống lăng mất rồi."]],goals:[{k:"phoban",ma:"dong_trac",n:1,moiTinh:1,label:"Thắng Diệt Đổng Trác, vào kho chùa"}]}
];
SO.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Cuốn sổ độ điệp",tuTra:true,share:.8,after:[q.sau1].concat(i?[SO[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
function nhanMoi(q){var ok=acceptQuest(q.id);if(ok&&q.goals[0].moiTinh){questState[q.id].c[0]=0;questState[q.id].s="active"}return ok}
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<SO.length;i++){var q=SO[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(nhanMoi(q))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};

// ----- 4. Tranh ghép từ hình có sẵn: chùa Bạch Mã, ngọn đèn, cái bóng -----
var nv=newImg(VAA.nv.u),MUC={};
function nguoi(g,k,x,y,cao,f){if(!qdCo(nv))return;var q=VAA.nv.m[k],m=VAA.nvm[k],s=cao/300;g.save();g.translate(x,y);g.scale((f<0?-1:1)*s,s);g.imageSmoothingQuality="high";g.drawImage(nv,q[0],q[1],q[2],q[3],-m.x,-q[3],q[2],q[3]);g.restore()}
function toi(ma,im,q,mau){var c=MUC[ma];if(c||!qdCo(im))return c;c=MUC[ma]=document.createElement("canvas");c.width=q[2];c.height=q[3];var h=c.getContext("2d");h.drawImage(im,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);h.globalCompositeOperation="source-atop";h.fillStyle=mau;h.fillRect(0,0,q[2],q[3]);return c}
function bongNgam(g,k,x,y,cao,f,al){var q=VAA.nv.m[k],c=toi("va"+k,nv,q,"#0d0709"),s=cao/300;if(!c)return;g.save();g.globalAlpha=al||1;g.translate(x,y);g.scale((f<0?-1:1)*s,s);g.drawImage(c,-VAA.nvm[k].x,-q[3]);g.restore()} // bóng đứng một mình
function bongDat(g,k,x,y,cao,nghieng,al){var q=VAA.nv.m[k],c=toi("va"+k,nv,q,"#0d0709"),s=cao/300;if(!c)return;g.save();g.globalAlpha=al;g.translate(x,y);g.transform(s,0,nghieng*s,.42*s,0,0);g.scale(1,-1);g.drawImage(c,-VAA.nvm[k].x,-q[3]);g.restore()} // bóng đổ dài về phía trước
var DAN=["npc_hoa_nuong","npc_a_phuc","npc_do_lao","npc_luc_an","npc_tuan_du"];
function dan(g,i,x,y,cao,f,mau){var o=NPC_ANH[DAN[i%DAN.length]],q=o&&o.m[0],c=o&&toi("dan"+i%DAN.length+mau,o.img,q,mau),k=cao/(q?q[3]:1);if(!c)return;g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(c,-q[2]*k/2,-cao,q[2]*k,cao);g.restore()}
function lao(g,x,y,cao){var e=ELDER.m[0];if(!qdCo(ELDER.img))return;var k=cao/e[3];g.drawImage(ELDER.img,e[0],e[1],e[2],e[3],x-e[2]*k/2,y-cao,e[2]*k,cao)} // Lưu Bá
function cong(g,x,y,cao){var o=DT_VAT.cong;if(!qdCo(o.img))return;var k=cao/o.h,w=o.w*k;g.save();g.imageSmoothingQuality="high";g.drawImage(o.img,x-w/2,y-cao,w,cao);
 var bw=w*.46,bh=cao*.105,by=y-cao*.755;g.fillStyle="#2a1109";g.fillRect(x-bw/2-cao*.012,by-cao*.012,bw+cao*.024,bh+cao*.024);g.fillStyle="#7d1f16";g.fillRect(x-bw/2,by,bw,bh);g.strokeStyle="#e0b45c";g.lineWidth=Math.max(1,cao*.006);g.strokeRect(x-bw/2+cao*.008,by+cao*.008,bw-cao*.016,bh-cao*.016);
 g.fillStyle="#ffe3a0";g.font="700 "+cao*.062+"px Grenze,'Be Vietnam Pro',serif";g.textAlign="center";g.textBaseline="middle";g.fillText("BẠCH MÃ TỰ",x,by+bh*.54);g.restore()}
function pho(g,w,h,z){trNen(g,DT_NEN_ANH.pho.img,w,h,z||1.05,.62)}
var VE={
 chieu:function(g,w,h){pho(g,w,h,1.3);trDoc(g,w,h,"#f2a45a88","#6b341e99");trSang2(g,w*.2,h*.25,700,"#ffd98a99");cong(g,w*.66,h*.86,h*.72);bongDat(g,"dung0",w*.36,h*.9,430,1.1,.5);nguoi(g,"dung0",w*.36,h*.9,430,1);g.strokeStyle="#8a5a2c";g.lineWidth=10;g.lineCap="round";g.beginPath();g.moveTo(w*.43,h*.52);g.lineTo(w*.455,h*.86);g.stroke();g.strokeStyle="#c79a55";g.lineWidth=5;for(var i=-4;i<5;i++){g.beginPath();g.moveTo(w*.455,h*.83);g.lineTo(w*.458+i*9,h*.915);g.stroke()}},
 chay:function(g,w,h){pho(g,w,h);trDoc(g,w,h,"#5a120c66","#e0581a55");trSang2(g,w*.24,h*.42,620,"#ff7a2a99");trSang2(g,w*.9,h*.4,460,"#ff9a3a77");cong(g,w*.5,h*.88,h*.78);for(var i=0;i<9;i++)dan(g,i,w*(.08+i*.105),h*(.93+i%3*.02),190+i%3*24,i<5?1:-1,"#1a0c10")},
 giu:function(g,w,h){pho(g,w,h,1.15);trDoc(g,w,h,"#3a0c1077","#c0481a55");cong(g,w*.2,h*.86,h*.8);trSang2(g,w*.45,h*.6,420,"#ffc94a77");for(var i=0;i<5;i++)dan(g,i,w*(.03+i*.062),h*.93,170,-1,"#160a0e");bongDat(g,"tu3",w*.44,h*.93,440,-.9,.5);nguoi(g,"tu3",w*.44,h*.93,440,1);for(i=0;i<4;i++)mdQuan(g,"tay_luong","run",i,w*(.68+i*.1),h*(.92+i%2*.03),300,-1)},
 lubo:function(g,w,h){pho(g,w,h,1.3);trDoc(g,w,h,"#1a0a1e99","#7a201899");trSang2(g,w*.42,h*.48,430,"#ffd98aaa");mdQuan(g,"lu_bo","attack",1,w*.75,h*.93,560,-1);for(var i=3;i>0;i--)bongNgam(g,"cuoc2",w*.36-i*74,h*.76+i*6,470,1,.34-i*.07);nguoi(g,"cuoc2",w*.36,h*.76,470,1)},
 but:function(g,w,h){mdPhu(g,w,h,"#efe2c4");trSang2(g,w*.5,h*.45,900,"#fff8e6ff");for(var i=5;i>0;i--)bongNgam(g,["cuoc1","cuoc3","cuoc2","cuoc1","cuoc3"][i-1],w*(.6-i*.09),h*(.8-(i%2)*.07),520,1,.12+.09*(6-i));nguoi(g,"cuoc2",w*.62,h*.78,560,1)},
 sang:function(g,w,h){trNen(g,thonBackdrop,w,h,1.15,.6);trDoc(g,w,h,"#ffd98a33","#7a402055");trSang2(g,w*.68,h*.35,560,"#fff0c0bb");nguoi(g,"dung0",w*.5,h*.95,600,1)},
 den:function(g,w,h,het){mdPhu(g,w,h,"#1b100c");trSang2(g,w*.5,h*.46,het?420:760,het?"#ffb85a55":"#ffb85acc");g.fillStyle="#2c1a12";g.fillRect(0,h*.68,w,h*.32);
  g.strokeStyle="#00000038";g.lineWidth=6;for(var i=1;i<11;i++){g.beginPath();g.moveTo(w*i/11,0);g.lineTo(w*i/11,h*.68);g.stroke()}
  if(!het){var v=toi("vach",ELDER.img,ELDER.m[0],"#120908"),e=ELDER.m[0];if(v){g.save();g.globalAlpha=.6;g.drawImage(v,w*.17-e[2]*560/e[3]/2,h*.68-560,e[2]*560/e[3],560);g.restore()}}
  lao(g,w*.3,h*.76,370);nguoi(g,"dung0",w*.72,h*.76,405,-1);
  g.fillStyle="#5a3a22";g.fillRect(w*.42,h*.62,w*.16,h*.03);g.fillRect(w*.44,h*.65,w*.012,h*.12);g.fillRect(w*.55,h*.65,w*.012,h*.12);
  g.fillStyle="#b98a4a";g.beginPath();g.ellipse(w*.5,h*.61,46,14,0,0,7);g.fill();var a=het?22:46;g.fillStyle="#ffcf6a";g.beginPath();g.moveTo(w*.5-a*.36,h*.595);g.quadraticCurveTo(w*.5-a*.2,h*.595-a,w*.5,h*.595-a*1.7);g.quadraticCurveTo(w*.5+a*.45,h*.595-a*.7,w*.5+a*.36,h*.595);g.fill()},
 bia:function(g,w,h){trNen(g,DT_NEN_ANH.cong.img,w,h,1.15,.6);trDoc(g,w,h,"#f0a05a66","#3a1a1888");trSang2(g,w*.12,h*.3,640,"#ffd08a99");
  g.fillStyle="#6d675f";g.beginPath();g.moveTo(w*.56,h*.8);g.lineTo(w*.56,h*.1);g.quadraticCurveTo(w*.67,h*-.02,w*.78,h*.1);g.lineTo(w*.78,h*.8);g.fill();g.fillStyle="#7f786e";g.fillRect(w*.575,h*.12,w*.19,h*.66);g.strokeStyle="#4a453f";g.lineWidth=5;for(var i=0;i<8;i++)for(var j=0;j<5;j++){g.beginPath();g.moveTo(w*(.59+i*.022),h*(.16+j*.09));g.lineTo(w*(.59+i*.022)+(i*7+j*5)%9-4,h*(.215+j*.09));g.stroke()}
  g.save();g.globalAlpha=.75;bongNgam(g,"tu3",w*.67,h*.765,100,1,.9);g.restore();
  var o=NPC_ANH[TU],c=toi("bia"+TU,o&&o.img,o&&o.m[0],"#120c0c");if(c){g.save();g.globalAlpha=.5;g.translate(w*.2,h*.78);g.transform(1,0,-1.3,.6,0,0);g.drawImage(c,-80,-420,170,420);g.restore()}
  mdNpc(g,TU,w*.2,h*.78,370,1);nguoi(g,"dung0",w*.42,h*.78,405,1)},
 cho:function(g,w,h){trNen(g,thonBackdrop,w,h,1.15,.62);trDoc(g,w,h,"#ffe0a033","#8a4a2044");trSang2(g,w*.72,h*.36,600,"#fff2c8cc");bongNgam(g,"dung0",w*.68,h*.74,400,-1,.86);nguoi(g,"dung0",w*.32,h*.76,410,1)},
 ve:function(g,w,h){trNen(g,thonBackdrop,w,h,1.05,.62);trDoc(g,w,h,"#ffe9b022","#8a4a2033");trSang2(g,w*.72,h*.32,700,"#fff2c8aa");bongDat(g,"dung0",w*.5,h*.75,430,-1.1,.7);nguoi(g,"dung0",w*.5,h*.75,430,1);lao(g,w*.26,h*.75,360)}
};
var tranh={};function T(k,het){return tranh[k]||(tranh[k]=(function(){var u={};return function(){var doc=innerHeight>innerWidth,W=doc?Math.round(Math.max(440,941*innerWidth/innerHeight)):1672,H=941;if(u[W])return u[W];var c=document.createElement("canvas"),t=1248/1672;c.width=Math.round(W*t);c.height=702;var g=c.getContext("2d");g.scale(t,t);VE[k.replace(/\d/,"")](g,W,H,het);var r=c.toDataURL("image/jpeg",.86);if(qdCo(nv))u[W]=r;return r}})())}
var LANG=TR_GOC["7"],DUONG=TR_GOC["8"];
CANH_TRUYEN.bia=[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",T("bia")],["","Những cái tên xếp hàng dài. Tay đại sư lần xuống từng dòng."],["","Dòng cuối cùng không có tên. Thợ khắc một hình người nhỏ, hai tay chắp trước ngực."],[TU,"Dân kể hôm ấy có một nhà sư đứng giữ cổng chùa cho họ chạy. Không ai biết tên, nên đành khắc như vậy."],["va","Nhà sư ấy sau đó ra sao?"],[TU,"…Bia này chỉ ghi người tử trận thôi, đại sư."],["","Nắng chiều kéo bóng Từ Ưng đổ dài trên đất. Hai người đứng đó, mà chỉ có một cái bóng."]];
CANH_TRUYEN.lat=[[LB,"Lão là người giữ lăng cuối cùng. Nhà lão có một ngọn đèn. Ai chết trận mà còn người gọi tên, đèn giữ lại được.",T("den")],[LB,"Đêm ấy lão vớt được một nhà sư. Trên người không có lấy một cái tên."],["va","Đi tu là để tên lại ngoài cổng chùa rồi ạ."],[LB,"Lão có biết đâu. Lão cuống quá, gọi đại tên cái thôn này. Bình An ơi, về. Bình An ơi, về. Tới lần thứ một nghìn thì đại sư mở mắt."],[LB,"Nhưng chỉ về có một nửa. Đại sư nhìn xuống chân mình đi."],["","Đèn vẫn sáng. Bóng Lưu Bá in rõ trên vách. Sau lưng đại sư, vách trống trơn."],["va","Vậy ra… không phải do tiểu tăng đá nhanh."],[LB,"Cái bóng còn ở Lạc Dương, chỗ đại sư ngã xuống. Nó chờ có người gọi đúng tên.",T("chay")],["va","Nó đang giữ cổng. Chưa ai nói với nó là dân đã chạy hết rồi."],[LB,"Người dưới lăng gom hết sổ sách có tên người. Cuốn sổ của chùa chắc cũng ở đó. Tìm được tên thì gọi nó về.",LANG],["va","Dạ. Mà… ăn bát cháo đã, được không ạ?",T("den")]];
CANH_TRUYEN.ket=[["","Đèn sắp cạn dầu. Trên bàn là cuốn sổ độ điệp của chùa Bạch Mã.",T("den1",true)],[LB,"Mắt lão kém rồi. Đại sư tự đọc đi."],["va","“Năm Hy Bình thứ hai. Nhận một đứa trẻ năm tuổi, ăn liền ba bát cháo.”"],["va","“Họ Thạch. Mẹ đặt tên là… An.”"],[LB,"An à? Vậy đêm đó lão gọi Bình An, là gọi trúng được một nửa."],["va","Thạch An. Con là Thạch An."],["","Đèn tắt. Cửa mở ra, trời vừa sáng. Ngoài sân có một cái bóng đứng chờ, dáng mệt như vừa đi đường xa.",T("cho")],["mun","Nó đi bộ từ Lạc Dương về đó. Thảo nào lâu!"],["va","Dân chạy hết rồi. Ngươi giữ cổng giỏi lắm. Về thôi."],["","Cái bóng bước tới, nằm xuống dưới chân {ten}, vừa khít.",T("ve")],["mun","Mun ngửi lại nào… Có mùi người! Với mùi cháo."],[LB,"Loạn thế chưa hết đâu. Nhưng sáng nay ăn đã. Lão nấu ba bát."],["","Thạch An ăn bốn bát."]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["co_gai","Mà này, đại sư đánh rơi thứ gì kìa. Dưới chân ấy."],["","Đại sư cúi xuống tìm. Dưới chân không có gì cả. Ngẩng lên thì cô gái đeo chuông bạc đã đi mất."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["va","Nữ thí chủ ăn gì chưa?"],["co_gai","…Đại sư là người đầu tiên hỏi ta câu đó."]]);

// ----- 5. Trailer: sáu cảnh ghép. Có tranh thật thì gán TR_ANH["1"].."6" -----
for(var i=1;i<=8;i++)delete TR_ANH[i];
var _st=document.createElement("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:20%;top:24%;width:min(460px,33vw)}}@media (orientation:portrait){#mdLogo{top:55%;width:min(440px,70vw)}}";document.head.appendChild(_st); // logo né mặt đại sư và Mèo Mun
var VTR={"1": "@@anh/VTR_vo_anh/1.webp@@", "2": "@@anh/VTR_vo_anh/2.webp@@", "3": "@@anh/VTR_vo_anh/3.webp@@", "4": "@@anh/VTR_vo_anh/4.webp@@", "6": "@@anh/VTR_vo_anh/6.webp@@", "5": "@@anh/VTR_vo_anh/5.webp@@"};for(i in VTR)TR_ANH[i]=VTR[i]; // tranh thật cho cả sáu cảnh
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Chùa Bạch Mã có một võ tăng ít nói. Quét sân rất sạch, ăn cháo rất nhiều.",[.44,.26,1.05],[.52,.3,1.14],[.4,.51],"vang","chieu"],
 ["Rồi Đổng Trác đốt Lạc Dương. Dân chạy về phía cổng chùa.",[.5,.6,1.18],[.5,.5,1.03],[.36,.58],"lua","chay"],
 ["Cổng phải có người giữ. Võ tăng ấy đặt chổi xuống.",[.44,.45,1.04],[.52,.42,1.14],[.24,.5],"lua","giu"],
 ["“Thí chủ, xin lỗi trước.” Rồi mới đá.",[.55,.38,1.04],[.47,.3,1.12],[.3,.64],"lua","lubo"],
 ["Cú đá nhanh tới mức không ai thấy bóng. Người ta gọi đại sư là Vô Ảnh.",[.42,.3,1.03],[.58,.28,1.12],[.22,.56],"bui","but"],
 ["Loạn thế còn dài. Đại sư chỉ xin một bát cháo.",[.5,.3,1.25],[.5,.2,1.03],[.5,.5],"vang","sang"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:VE[c[5]]})});
var _hinh=trHinh;trHinh=function(i){return qdCo(nv)||TR_ANH[i+1]?_hinh(i):null}; // đợi hình nhân vật rồi mới ghép, vì tranh ghép chỉ vẽ một lần

// ----- 6. Trận mở màn: giữ cổng chùa Bạch Mã -----
var D={ds:[],qua:0,hen:0},CONG=172,DU=40;
var _vao=mdTranVao;mdTranVao=function(){D={ds:[],qua:0,hen:0};_vao();showBossNotice("CHÙA BẠCH MÃ · GIỮ CỔNG CHO DÂN CHẠY");ten()};
function ten(){el("mapName").textContent="CHÙA BẠCH MÃ · DÂN QUA CỔNG "+D.qua+"/"+DU}
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;_tick(dt);if(!pb)return;
 if(b<4&&D.qua+D.ds.length<DU){D.hen-=dt;if(D.hen<=0){D.hen=.55+Math.random()*.5;D.ds.push({x:1040+Math.random()*60,i:Math.floor(Math.random()*5),v:120+Math.random()*50,t:Math.random()*6})}}
 if(pb.buoc>=4&&D.ds.length+D.qua<DU)D.qua=DU-D.ds.length; // Lữ Bố ra đòn cuối: những người sau cùng cũng kịp qua cổng
 for(var i=D.ds.length-1;i>=0;i--){var o=D.ds[i];o.t+=dt;o.x-=o.v*dt*(pb.buoc>=4?3:1);if(o.x<CONG){D.ds.splice(i,1);D.qua++}}ten();
 if(b===2&&pb.buoc===3)mdGoi((CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né")+". Dân vẫn đang chạy qua cổng!","dodge");
 if(b===3&&pb.buoc===4)mdGoi("Người cuối cùng đã qua cổng.");
 if(b===4&&pb.buoc===5)mdGoi("Lữ Bố: “Nhà sư… hắn vừa xin lỗi ta à?”");
};
var _tren=veHkTren;veHkTren=function(base){
 if(pb&&pb.moMan){ctx.save();ctx.translate(0,base-420);cong(ctx,CONG,421,250);D.ds.forEach(function(o){dan(ctx,o.i,o.x,420-Math.abs(Math.sin(o.t*9))*4,74,-1,"#5a3c4e")});ctx.restore()}
 _tren(base)};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu("Bốn mươi người qua được cổng. "+mdTenHien()+" thì ngã lại trước cổng chùa. Dân Bình An Thôn vớt được đại sư bên bờ sông: công lực mất hết, tên cha mẹ đặt cũng quên. Chỉ nhớ là đang đói.")};

// ----- 7. Cái bóng: có ở trận mở màn, mất khi tỉnh dậy, trở về khi xong nhiệm vụ Bình An -----
var veBong=0;
asSau=function(x,y){
 if(pb&&pb.moMan)return false;if(questStatus("binh_an")!=="done")return true;
 if(!veBong||player.dead)return false;var t=performance.now();if(veBong<0){if(gamePaused())return true;veBong=t}
 var k=Math.min(1,(t-veBong)/2600),e=1-Math.pow(1-k,3);ctx.save();ctx.globalAlpha=.28+.4*(1-k);ctx.fillStyle="#09131b";ctx.beginPath();ctx.ellipse(x+16-(1-e)*230,y+48,27+9*(1-k),6,0,0,Math.PI*2);ctx.fill();ctx.restore();
 if(k>=1){veBong=0;showToast("Cái bóng đã về dưới chân "+mdTenHien())}return true};
window.VA_THU.SO=SO;window.VA_THU.VE=VE;
})()}
/*VO_ANH_HET*/
