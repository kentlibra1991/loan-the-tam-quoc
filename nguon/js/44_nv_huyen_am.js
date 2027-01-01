/*HUYEN_AM_BAT_DAU*/
// =====================================================================
// GÓI v6.39 — HUYỀN ÂM (nhân vật 4)
// HA nằm ở đầu tệp mã cạnh TM, VA. Phần A mọi nhân vật đều chạy; phần B chỉ chạy khi chơi Huyền Âm.
// =====================================================================
var HAA={"nv":{"u":"@@anh/HAA/nv_u.webp@@","m":{"chay0":[0,0,200,308],"chay1":[202,0,188,307],"chay2":[392,0,185,307],"chay3":[579,0,201,307],"chay5":[782,0,187,306],"chay4":[971,0,184,305],"quet4":[1157,0,194,302],"khien2":[1353,0,131,301],"nhay2":[1486,0,182,301],"dung0":[1670,0,141,300],"dung1":[0,310,142,300],"dung2":[144,310,152,300],"dung3":[298,310,141,300],"don0":[441,310,159,300],"don4":[602,310,156,300],"quet3":[760,310,135,300],"quet5":[897,310,201,300],"khien3":[1100,310,163,300],"khien4":[1265,310,162,300],"khien5":[1429,310,168,300],"don1":[1599,310,174,299],"don2":[0,612,160,299],"don3":[162,612,174,299],"quet0":[338,612,174,299],"quet1":[514,612,162,299],"quet2":[678,612,188,299],"khien0":[868,612,137,299],"lien0":[1007,612,233,299],"lien1":[1242,612,202,299],"lien2":[1446,612,230,299],"lien3":[0,913,241,299],"nhay3":[243,913,161,299],"don5":[406,913,187,298],"manh5":[595,913,214,297],"dau0":[811,913,168,297],"manh2":[981,913,166,296],"nhay1":[1149,913,168,296],"guc0":[1319,913,189,295],"luot3":[1510,913,234,293],"luot2":[0,1214,278,292],"dau1":[280,1214,207,292],"manh3":[489,1214,201,291],"nhay0":[692,1214,190,290],"manh0":[884,1214,187,287],"khien1":[1073,1214,198,287],"manh1":[1273,1214,246,272],"manh4":[1521,1214,214,271],"luot0":[0,1508,269,265],"luot1":[271,1508,313,264],"guc1":[586,1508,220,242],"guc2":[808,1508,254,230],"guc3":[1064,1508,375,218],"ngoi0":[1441,1508,204,197],"ngoi1":[1647,1508,204,197],"ngoi2":[0,1775,213,197],"ngoi3":[215,1775,203,197],"guc4":[420,1775,436,132]}},"fx":{"u":"@@anh/HAA/fx_u.webp@@","m":{"f_ql0":[0,0,317,321],"f_ta3":[319,0,304,302],"f_nh2":[625,0,205,296],"f_ql3":[832,0,286,296],"f_nh3":[1120,0,145,295],"f_ta1":[1267,0,318,293],"f_nh4":[1587,0,186,291],"f_ta4":[0,323,306,289],"f_ql2":[308,323,290,287],"f_ab2":[600,323,246,284],"f_ab3":[848,323,255,284],"f_dh1":[1105,323,230,282],"f_ta2":[1337,323,273,277],"f_ql5":[1612,323,277,276],"f_ql1":[0,614,279,275],"f_mv1":[281,614,286,275],"f_kt4":[569,614,317,274],"f_ab4":[888,614,288,270],"f_ql4":[1178,614,270,269],"f_dh2":[1450,614,239,266],"f_mv2":[0,891,229,265],"f_dh3":[231,891,271,261],"f_mp4":[504,891,292,259],"f_dh4":[798,891,265,255],"f_kt2":[1065,891,293,254],"f_ta0":[1360,891,242,250],"f_dh0":[1604,891,118,248],"f_nh5":[1724,891,167,248],"f_ab1":[0,1158,188,241],"f_ab5":[190,1158,233,239],"f_ta5":[425,1158,250,237],"f_dh5":[677,1158,230,230],"f_mp2":[909,1158,296,226],"f_kt5":[1207,1158,233,226],"f_kt1":[1442,1158,262,222],"f_mp1":[0,1401,296,220],"f_mp3":[298,1401,296,218],"f_nh1":[596,1401,135,211],"f_not4":[733,1401,222,209],"f_kt3":[957,1401,293,208],"f_mk2":[1252,1401,310,207],"f_not5":[1564,1401,219,207],"f_mv0":[0,1623,191,206],"f_kt0":[193,1623,215,193],"f_ab0":[410,1623,176,191],"f_mk1":[588,1623,301,190],"f_not3":[891,1623,222,181],"f_ch3":[1115,1623,300,168],"f_ch2":[1417,1623,306,167],"f_mk4":[0,1831,208,165],"f_mk5":[210,1831,206,165],"f_ch4":[418,1831,290,163],"f_mk3":[710,1831,173,161],"f_not2":[885,1831,235,161],"f_ch5":[1122,1831,273,154],"f_not1":[1397,1831,232,151],"f_mp0":[0,1998,295,149],"f_ch1":[297,1998,276,145],"f_mv5":[575,1998,258,141],"f_mv4":[835,1998,258,135],"f_mv3":[1095,1998,262,128],"f_not0":[1359,1998,222,126],"f_mp5":[1583,1998,295,121],"f_nh0":[0,2149,46,94],"f_ch0":[48,2149,162,90],"f_mk0":[212,2149,178,79]},"o":{"f_dh0":[116.8,44.0],"f_dh1":[36.8,28.0],"f_dh2":[27.2,36.0],"f_dh3":[32.0,37.6],"f_dh4":[32.0,40.0],"f_dh5":[58.4,49.6],"f_nh0":[89.6,120.0],"f_nh1":[89.6,61.6],"f_nh2":[89.6,20.0],"f_nh3":[150.4,20.0],"f_nh4":[115.2,24.0],"f_nh5":[119.2,45.6],"f_mk0":[76.0,154.4],"f_mk1":[15.2,80.8],"f_mk2":[10.4,71.2],"f_mk3":[78.4,84.0],"f_mk4":[51.2,83.2],"f_mk5":[74.4,83.2],"f_not0":[50.4,113.6],"f_not1":[40.8,75.2],"f_not2":[37.6,112.0],"f_not3":[52.8,86.4],"f_not4":[53.6,61.6],"f_not5":[56.0,61.6],"f_ch0":[85.6,125.6],"f_ch1":[27.2,98.4],"f_ch2":[13.6,86.4],"f_ch3":[16.0,85.6],"f_ch4":[21.6,87.2],"f_ch5":[31.2,89.6],"f_ta0":[40.8,44.0],"f_ta1":[8.0,21.6],"f_ta2":[30.4,40.0],"f_ta3":[14.4,20.0],"f_ta4":[14.4,25.6],"f_ta5":[43.2,54.4],"f_ql0":[8.0,6.4],"f_ql1":[25.6,32.8],"f_ql2":[21.6,23.2],"f_ql3":[23.2,19.2],"f_ql4":[29.6,35.2],"f_ql5":[28.0,28.0],"f_mv0":[68.8,24.0],"f_mv1":[21.6,32.0],"f_mv2":[48.8,40.0],"f_mv3":[36.0,111.2],"f_mv4":[37.6,103.2],"f_mv5":[37.6,99.2],"f_mp0":[19.2,144.8],"f_mp1":[18.4,75.2],"f_mp2":[18.4,70.4],"f_mp3":[19.2,76.0],"f_mp4":[20.8,36.8],"f_mp5":[18.4,180.8],"f_kt0":[60.0,88.0],"f_kt1":[38.4,58.4],"f_kt2":[20.0,44.8],"f_kt3":[20.0,90.4],"f_kt4":[6.4,42.4],"f_kt5":[48.8,60.0],"f_ab0":[78.4,116.8],"f_ab1":[72.0,64.8],"f_ab2":[42.4,21.6],"f_ab3":[72.0,20.8],"f_ab4":[21.6,44.8],"f_ab5":[48.0,59.2]}},"dan":{"u":"@@anh/HAA/dan_u.webp@@","m":{"h23":[0,0,304,133],"h22":[306,0,307,131],"h13":[615,0,300,121],"h20":[0,135,303,111],"h14":[305,135,300,105],"h15":[607,135,300,103],"h21":[0,248,308,99],"h00":[310,248,300,85],"h10":[612,248,300,76],"h11":[0,349,300,76],"h12":[302,349,300,76],"h30":[604,349,300,66],"h31":[906,349,300,66],"h32":[0,427,300,63]}},"nvm":{"dung0":[79.5,191.7],"dung1":[79.8,191.7],"dung2":[90.5,192.1],"dung3":[79.3,191.7],"chay0":[128.6,189.4],"chay1":[127.7,188.9],"chay2":[120.3,190.9],"chay3":[127.3,188.9],"chay4":[126.4,186.8],"chay5":[121.7,189.7],"don0":[95.5,192.2],"don1":[95.6,192.2],"don2":[95.1,192.3],"don3":[95.3,192.4],"don4":[89.7,190.2],"don5":[108.3,192.3],"manh0":[105.0,179.8],"manh1":[114.4,162.2],"manh2":[105.1,185.0],"manh3":[120.7,181.7],"manh4":[115.0,167.7],"manh5":[107.0,187.2],"quet0":[107.2,191.0],"quet1":[95.4,190.9],"quet2":[97.4,191.5],"quet3":[98.9,192.3],"quet4":[94.2,191.1],"quet5":[93.4,191.9],"khien0":[101.6,190.4],"khien1":[113.1,178.5],"khien2":[96.9,190.3],"khien3":[93.2,191.8],"khien4":[91.2,191.1],"khien5":[92.6,192.1],"luot0":[171.2,150.4],"luot1":[188.6,154.1],"luot2":[145.2,183.3],"luot3":[151.5,179.1],"lien0":[142.7,189.3],"lien1":[137.5,189.3],"lien2":[142.7,189.3],"lien3":[141.8,189.3],"dau0":[91.9,184.7],"dau1":[124.5,189.9],"guc0":[101.7,186.6],"guc1":[118.4,101.8],"guc2":[99.0,99.0],"guc3":[224.2,78.9],"guc4":[232.0,68.8],"nhay0":[115.9,182.4],"nhay1":[94.2,189.3],"nhay2":[109.8,195.4],"nhay3":[97.7,190.2],"ngoi0":[110.6,79.2],"ngoi1":[106.0,78.7],"ngoi2":[119.1,79.8],"ngoi3":[106.6,79.8]},"i":{"i_a0":"@@anh/HAA/i_i_a0.webp@@","i_a1":"@@anh/HAA/i_i_a1.webp@@","i_a2":"@@anh/HAA/i_i_a2.webp@@","i_a3":"@@anh/HAA/i_i_a3.webp@@","i_a4":"@@anh/HAA/i_i_a4.webp@@","i_b0":"@@anh/HAA/i_i_b0.webp@@","i_b1":"@@anh/HAA/i_i_b1.webp@@","i_b2":"@@anh/HAA/i_i_b2.webp@@","i_b3":"@@anh/HAA/i_i_b3.webp@@","i_b4":"@@anh/HAA/i_i_b4.webp@@","i_c0":"@@anh/HAA/i_i_c0.webp@@","i_c1":"@@anh/HAA/i_i_c1.webp@@","i_c2":"@@anh/HAA/i_i_c2.webp@@","i_c3":"@@anh/HAA/i_i_c3.webp@@","i_c4":"@@anh/HAA/i_i_c4.webp@@","h00":"@@anh/HAA/i_h00.webp@@","h10":"@@anh/HAA/i_h10.webp@@","h11":"@@anh/HAA/i_h11.webp@@","h12":"@@anh/HAA/i_h12.webp@@","h13":"@@anh/HAA/i_h13.webp@@","h14":"@@anh/HAA/i_h14.webp@@","h15":"@@anh/HAA/i_h15.webp@@","h20":"@@anh/HAA/i_h20.webp@@","h21":"@@anh/HAA/i_h21.webp@@","h22":"@@anh/HAA/i_h22.webp@@","h23":"@@anh/HAA/i_h23.webp@@","h30":"@@anh/HAA/i_h30.webp@@","h31":"@@anh/HAA/i_h31.webp@@","h32":"@@anh/HAA/i_h32.webp@@","mat":"@@anh/HAA/i_mat.webp@@"},"tvc":{"m":[[0,0,53,152,26],[55,0,53,152,26],[110,0,53,152,26],[165,0,53,152,26]],"k":0.5,"cao":76,"src":"@@anh/HAA/tvc_src.webp@@"}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề: ghép người và cây đàn từ hai tấm hình lớn lúc cần -----
SKIN_NHO.ha=HAA.i.mat;
HERO_SKIN.ha=(function(){var q=.62;return {q:q,cw:300,ch:200,chanX:140,chanY:196,cao:300*q*82/88,src:HAA.nv.u}})();
var HA_LUOI={idle:["dung0","dung1","dung2","dung3"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don0","don1","don2","don3","don4","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["manh0","manh1","quet1","quet2","khien4","khien5"]};
(function(){var _skinNap=skinNap,dan=null;skinNap=function(ma){
 if(ma!=="ha")return _skinNap(ma);var s=HERO_SKIN.ha,o=skinSan.ha;if(!o){o=skinSan.ha={anh:null,tai:newImg(s.src),s:s,S:s};dan=newImg(HAA.dan.u)}
 if(!o.anh&&o.tai&&o.tai.complete&&o.tai.naturalWidth&&dan.complete&&dan.naturalWidth){var c=document.createElement("canvas"),g,q=s.q,D=HAA.dan.m.h00;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(HA_LUOI).forEach(function(h){HA_LUOI[h].forEach(function(k,i){var m=HAA.nv.m[k],n=HAA.nvm[k],X=i*s.cw,Y=SKIN_HANG[h]*s.ch+s.chanY,x=Math.min(s.cw-m[2]*q,Math.max(0,s.chanX-n[0]*q)),r=54/88*q,dx=Math.min(s.cw-150*r,s.chanX+(h==="death"?60:51)*q);g.drawImage(o.tai,m[0],m[1],m[2],m[3],X+x,Y-m[3]*q,m[2]*q,m[3]*q);
   var dy=h==="death"&&i>1?-22*q:-(n[1]-30)*q;g.drawImage(dan,D[0],D[1],D[2],D[3],X+dx-150*r,Y+dy-D[3]*r/2,300*r,D[3]*r)})});o.anh=c;o.tai=null}
 return o.anh?o:null;
}})();

// ----- B. HUYỀN ÂM -----
if(HA){(function(){
// Số để chỉnh. quai: sức đánh lên quái thường, bù cho việc đứng xa đánh không phải chạy · dong: từ mục tiêu thứ ba của mỗi đòn chỉ chịu 60% · mpHoi: hồi nội lực giảm dần từ Lv20 tới Lv50, vì INT vừa là công vừa là nội lực
var C={intCong:2,thuong:.8,tamThuong:280,giuNot:10,cam:.08,du:[.08,.03],cong:[12,.8,.06],hop:{thien:6,sat:4,mi:1.5,chan:2,tap:2},khien:[.15,.04],khienNho:.08,hoi:.04,chamBoss:4,xuyenKhien:.5,me:.55,meNhip:.8,chamQL:.45,mpDon:1,mpHoi:.5,dong:[2,.6],quai:.92};
VA_INT=C.intCong;
var S={not_:[],han:0,no:null,a:null,don:null,n:0,hu:[],sau:[],bong:[],hat:[],ten:[],keo:[],day:[],pose:"dung0",dx:null,dy:0,dr:0,sang:0,khienNo:0,khienT:-9,khienDau:9,troi:0,chay:0,yen:0,dem:{}};
var K=88/300,DDAI=54,ANH={},MUC=null,muc="#17121a",hong="#f48fb1",bac="#eef3fb",MAU={S:"#ff6b85",M:"#7fd0ff",C:"#f1f3f8"},TENN={S:"Sát",M:"Mị",C:"Chấn"},DAU={S:"▲",M:"☾",C:"●"};
["nv","fx","dan"].forEach(function(k){ANH[k]=newImg(HAA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}

// ----- 1. Kỹ năng. not: nốt để lại · S Sát, M Mị, C Chấn -----
skillBranches.length=0;skillBranches.push({id:"sat",name:"SÁT KHÚC",note:"Đàn để giết, nốt Sát",color:"#ff8fa3"},{id:"mi",name:"MỊ KHÚC",note:"Ru ngủ, mê hoặc, nốt Mị",color:"#8fd4ff"},{id:"chan",name:"CHẤN KHÚC",note:"Đẩy lùi, hộ thân, nốt Chấn",color:"#e6e9f2"});
skillDefs.length=0;[
 {id:"haDoan",not:"S",ic:"i_c0",branch:"sat",name:"Đoạn Huyền",icon:"🎵",kind:"active",req:1,step:2,max:5,mp:8,cd:3.2,dur:.34,impact:.01,range:300,mult:h(1.6,.2),effect:function(r){return "Gảy đứt một dây, lưỡi sóng xuyên 300px, "+pct(this.mult(r))+" sát thương."}},
 {id:"haCam",ic:"i_c1",branch:"sat",name:"Cầm Tâm",icon:"💗",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(C.cam*r)+" mọi sát thương."}},
 {id:"haLoan",not:"S",ic:"i_c2",branch:"sat",name:"Loạn Châu",icon:"🎶",kind:"active",req:8,step:2,max:5,mp:18,cd:8,dur:.5,impact:.01,range:380,mult:h(.4,.08),effect:function(r){return (4+r)+" nốt tự tìm địch trong 380px, mỗi nốt "+pct(this.mult(r))+" sát thương. Nhiều nhất 6 phần 10 số nốt vào cùng một mục tiêu."}},
 {id:"haMai",not:"S",ic:"i_c3",branch:"sat",name:"Thập Diện Mai Phục",icon:"⚔️",kind:"active",req:14,step:2,max:5,mp:22,cd:10,dur:.52,impact:.01,range:260,mult:h(1,.25),effect:function(r){return "Hai sóng âm từ hai phía khép lại, gom quái vào giữa. Mỗi sóng "+pct(this.mult(r))+" sát thương. Boss không bị kéo."}},
 {id:"haQuang",not:"S",ic:"i_c4",branch:"sat",name:"Quảng Lăng Tuyệt Khúc",icon:"🎼",kind:"active",ult:true,mobile:true,req:35,step:8,max:3,mp:45,cd:45,dur:4,impact:.01,range:360,mult:h(.5,.1),effect:function(r){return "TUYỆT KỸ · Đàn 16 nhịp trong 4 giây, vừa đàn vừa đi chậm. Mỗi nhịp "+pct(this.mult(r))+" sát thương lên mọi kẻ địch trong 360px."}},
 {id:"haDu",ic:"i_b0",branch:"mi",name:"Dư Âm",icon:"〰️",kind:"passive",req:2,step:2,max:5,effect:function(r){return "Khống chế lâu hơn "+pct(C.du[0]*r)+". +"+pct(C.du[1]*r)+" sát thương lên kẻ đang bị khống chế."}},
 {id:"haNhiep",not:"M",ic:"i_b1",branch:"mi",name:"Nhiếp Hồn",icon:"🌙",kind:"active",req:3,step:2,max:5,mp:14,cd:7.5,dur:.4,impact:.01,range:260,mult:h(2,.2),giay:h(2,.3),effect:function(r){return "Sóng hình quạt 260px, "+pct(this.mult(r))+" sát thương, làm chậm một nửa trong "+this.giay(r).toFixed(1)+" giây."}},
 {id:"haMien",not:"M",ic:"i_b2",branch:"mi",name:"Miên Khúc",icon:"💤",kind:"active",req:10,step:2,max:5,mp:20,cd:12,dur:.5,impact:.01,range:280,mult:h(1,.2),giay:h(1.5,.2),effect:function(r){return "Ru ngủ quái trong vùng 280px "+this.giay(r).toFixed(1)+" giây, "+pct(this.mult(r))+" sát thương. Quái đang ngủ bị đánh vẫn ngủ tiếp, thức dậy thì 4 giây sau mới ngủ lại được."}},
 {id:"haMe",not:"M",ic:"i_b3",branch:"mi",name:"Mê Vũ",icon:"🦋",kind:"active",req:16,step:2,max:5,mp:24,cd:18,dur:.55,impact:.01,range:360,mult:h(C.me,0),giay:h(3,.4),effect:function(r){return (2+r)+" quái thường quay sang đánh nhau trong "+this.giay(r).toFixed(1)+" giây. Tinh Anh và boss không bị mê."}},
 {id:"haKhuynh",not:"M",ic:"i_b4",branch:"mi",name:"Khuynh Thành",icon:"❄️",kind:"active",ult:true,req:38,step:8,max:3,mp:40,cd:50,dur:.75,impact:.01,range:480,mult:h(3,.5),giay:h(2,1),effect:function(r){return "TUYỆT KỸ · Cả màn hình đứng hình "+this.giay(r)+" giây, rồi vỡ ra, "+pct(this.mult(r))+" sát thương. Boss chỉ bị đánh chậm lại."}},
 {id:"haChan",not:"C",ic:"i_a0",branch:"chan",name:"Chấn Huyền",icon:"💥",kind:"active",req:5,step:2,max:5,mp:16,cd:9,dur:.36,impact:.01,range:180,mult:h(1.8,.2),choang:h(.4,.1),effect:function(r){return "Đẩy lùi mọi kẻ địch quanh 180px, "+pct(this.mult(r))+" sát thương, choáng "+this.choang(r).toFixed(1)+" giây."}},
 {id:"haCong",ic:"i_a1",branch:"chan",name:"Huyền Công",icon:"📜",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+C.cong[0]*r+" nội lực tối đa, +"+(C.cong[1]*r).toFixed(1)+" nội lực mỗi giây, +"+pct(C.cong[2]*r)+" HP tối đa."}},
 {id:"haBich",not:"C",ic:"i_a2",branch:"chan",name:"Âm Bích",icon:"🔔",kind:"active",self:true,req:12,step:2,max:5,mp:20,cd:18,dur:.36,impact:.01,range:140,mult:h(1,.2),effect:function(r){return "Khiên bằng "+pct(C.khien[0]+C.khien[1]*r)+" HP tối đa trong 8 giây. Khiên vỡ hoặc hết giờ thì nổ, "+pct(this.mult(r))+" sát thương quanh 140px."}},
 {id:"haLuot",not:"C",ic:"i_a3",branch:"chan",name:"Lướt Âm",icon:"💨",kind:"active",req:18,step:2,max:5,mp:16,cd:9,dur:.34,impact:.01,range:220,mult:h(1,.2),effect:function(r){return "Lướt 220px, không dính đòn khi đang lướt. Chỗ vừa đứng nổ tung, "+pct(this.mult(r))+" sát thương quanh 100px."}},
 {id:"haThat",not:"C",ic:"i_a4",branch:"chan",name:"Thất Huyền Tận",icon:"🦅",kind:"active",ult:true,req:42,step:8,max:3,mp:55,cd:55,dur:1.8,impact:.01,range:420,mult:h(1,.2),effect:function(r){return "TUYỆT KỸ · Bảy dây đứt lần lượt, mỗi dây một lưỡi sóng xuyên 420px, "+pct(this.mult(r))+" sát thương. Dây thứ bảy hóa phượng, mạnh gấp ba."}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:HAA.i[d.ic]}});
skillById.scale=skillById.haBich;skillById.dash=skillById.haLuot;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:HAA.i.i_a2}); // tên cũ mà phần chung còn gọi
[["thien","Thiên Âm","mi"],["sat","Sát Âm","sat"],["mi","Mị Âm","mi"],["chan","Chấn Âm","chan"],["tap","Tạp Âm","sat"]].forEach(function(q){skillById["hop_"+q[0]]={id:"hop_"+q[0],name:q[1],branch:q[2]}});
selectedSkill="haDoan";KHIEN_LOP[0][1]="#e3e9f5";
// Tiếng: dây đàn tranh, thang ngũ cung
amThem(function(HIEU_AM){
function day_(ds,nhip,them){return function(){return amTron([[amGay(ds,"tranh",nhip),1]].concat(them||[]))}}
function gio_(a,b){return [amLoc(.3,function(t){return a+b*t},1.5,1,amGo(.3)),.5]}
var D_=function(){return [TRONG_MAU.D[1](),.7]};
Object.assign(HIEU_AM,{
 haNot:[.3,.05,.2,function(i){return amGay([67+[0,2,4,7,9][i]],"tranh",0)},5],haCham:[.22,.05,.25,function(i){return amGay([79+[0,2,4,7,9][i]],"tranh",0)},5],
 kn_haDoan:[.42,.1,.2,function(){return amTron([[amGay([69,81],"tranh",.1),1],gio_(900,5200)])}],kn_haLoan:[.36,.1,.25,day_([74,76,79,81,84,86,88,91],.045)],kn_haMai:[.5,.1,.3,function(){return amTron([[amGay([55,62,55,67],"tranh",.09),1],D_()])}],
 kn_haQuang:[.45,.1,.35,day_([57,64,69,76],.07)],kn_haNhiep:[.4,.1,.35,day_([81,76,72],.08)],kn_haMien:[.38,.1,.5,day_([84,79,76,72,67],.11)],kn_haMe:[.38,.1,.45,day_([76,81,84,81,88],.07)],kn_haKhuynh:[.5,.1,.6,day_([91,88,84,81,76,72],.08)],
 kn_haChan:[.55,.1,.3,function(){return amTron([[amGay([50,57,62],"tranh",.02),1],D_()])}],kn_haBich:[.4,.1,.4,day_([62,69,74],.06)],kn_haLuot:[.4,.1,.2,function(){return amTron([[amGay([72,79,84],"tranh",.03),.8],gio_(3000,-6000)])}],kn_haThat:[.45,.1,.35,day_([55,60,62,67,69,72,79],.12)],
 haHop:[.55,.2,.5,function(){return amTron([[amGay([57,64,69,74,81],"tranh",.045),1],[TRONG_MAU.D[1](),.7,.3]])}]
})});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};
// Đoạn Huyền cấp 1 tự có, không tính vào điểm đã dùng
function capDau(){if(!(learnedSkills.haDoan>0)){learnedSkills.haDoan=1;if(skillSlots.indexOf("haDoan")<0){var i=skillSlots.indexOf(null);if(i>=0)skillSlots[i]="haDoan"}}}
var _spent=skillSpent;skillSpent=function(){return Math.max(0,_spent()-(learnedSkills.haDoan>0?1:0))};
var _tai=loadCharacter;loadCharacter=function(){_tai();capDau()};
var _tay=respecSkills;respecSkills=function(){_tay();if(!(learnedSkills.haDoan>0)){capDau();saveCharacter();updateSkillButtons();renderSkills()}};
var _doCap=typeof lenhDatCap==="function"&&lenhDatCap;if(_doCap)lenhDatCap=function(){var r=_doCap.apply(null,arguments);capDau();return r};

// ----- 2. Chỉ số: INT cho công, STR trên đồ tính thành INT -----
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.cam*rank("haCam"))};
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.thuong)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.thuong}; // danh tướng giữ nguyên sức
var _mh=maxHp;maxHp=function(){return Math.round(_mh()*(1+C.cong[2]*rank("haCong")))};
var _mm=maxMp;maxMp=function(){return _mm()+C.cong[0]*rank("haCong")};
var _mr=mpRegen;mpRegen=function(){return (_mr()+C.cong[1]*rank("haCong"))*(1-C.mpHoi*kep((character.level-20)/30,0,1))};
var _ms=moveSpeed;moveSpeed=function(){return _ms()*(player&&player.skillCast&&player.skillCast.id==="haQuang"?C.chamQL:1)};
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="INT"});
(function(){
 var s=el("strVal").parentNode;s.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="INT: tăng công, nội lực · VIT: tăng HP tối đa<br>DEX: tăng chí mạng, tốc chạy";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","HUYỀN ÂM");
})();
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();var v=+equippedStat("str").toFixed(1);el("intVal").textContent=character.int+(v?" (+"+v+")":"")};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();var v=+equippedStat("str").toFixed(1);Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="INT")d.lastChild.textContent=character.int+(v?" (+"+v+")":"")})};

// ----- 3. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc. S.sau vẽ sau lưng người, S.hu vẽ trước người -----
function o(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0)return;var q=HAA.fx.m[k],f=HAA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-B/2+f[1]*s,q[2]*s,q[3]*s);c.restore()}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:Math.random()<.35?muc:Math.random()<.5?"#ffffff":hong,g:420})}
function canh(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-40,10),vx:rnd(-30,30),vy:-rnd(20,90),t:0,l:rnd(.6,1.1),r:rnd(1.5,3),m:Math.random()<.6?"#f7a8c4":bac,g:20})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan(),m:huong(),k:k||1})}
function noOm(x,y,B){chop(x,y,.26,function(c,k){o(c,"f_not"+(k<.35?3:k<.72?4:5),0,0,B,k>.72?(1-k)*3.5:1)})}
// vòng dẹt trên đất: nửa sau vẽ sau người, nửa trước vẽ trước người
function dep(x,y,l,f){[1,0].forEach(function(b){chop(x,y,l,function(c,k){c.beginPath();c.rect(-700,b?-300:0,1400,300);c.clip();c.scale(1,.55);f(c,k,k*l)},b,1)})}
function vongAm(x,y,B){dep(x,y,.55,function(c,k){o(c,"f_ch"+Math.min(5,Math.floor(Math.pow(k,.75)*6)),0,0,B,k>.75?(1-k)*4:1)});for(var i=0;i<14;i++)hatThem({x:x+rnd(-B*.35,B*.35),y:y+rnd(-6,0),vx:rnd(-90,90),vy:-rnd(60,220),t:0,l:.5,r:rnd(1,2.6),m:i%3?"#e9ecf4":muc,g:600})}
function ho(x,y,B,l){dep(x,y,l,function(c,k,t){var i=t<.12?0:t<.28?1:2;o(c,"f_mk"+i,0,i===0?-14:-2,B*(i===0?.8:1),k>.78?(1-k)*4.5:Math.min(1,.4+t*6))});canh(x,y,14,B*.35)}
function rung(n){shakePower=Math.max(shakePower,n)}

// ----- 4. Tìm mục tiêu, sát thương, khống chế -----
function to_(t){return t.kind==="boss"||!!t.ref.laBoss}
function lon(t){return to_(t)||tinhAnh(t.ref)||!!t.ref.anTu}
function lechY(t,y){var c=Math.abs(t.y-y);return to_(t)?Math.max(0,c-55):c}
function gan(tam,cao,x){x=x===undefined?giua():x;var y=player.y+player.h/2;return skillTargets().filter(function(t){return Math.abs(t.x-x)<=tam+t.ref.w*.35&&lechY(t,y)<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function biKhong(q){return q.meT>0||q.stunT>0||q.slowT>0||q.haT>0}
function heThem(q){return (biKhong(q)?1+C.du[1]*rank("haDu"):1)*(q.haMem>0?1.15:1)*(q===boss||q.laBoss?1:C.quai)}
var _hst=hitSkillTarget;hitSkillTarget=function(t,id,mult,fx){return _hst(t,id,mult*heThem(t.ref),fx)};
// kc: cham, choang, ngu, me, dong. Boss chỉ bị đánh chậm 20%; Tinh Anh chịu nửa thời gian và không bị Mê Vũ
function khong(t,kc,s){var q=t.ref;if(!(q.hp>0)||t.kind==="add")return false;s*=1+C.du[0]*rank("haDu");
 if(to_(t)){q.haT=C.chamBoss;return false}if(q.vat||q.bmNo)return false;
 if(tinhAnh(q)||q.anTu){if(kc==="me")return false;s*=.5}
 if(kc==="cham"){q.slowT=Math.max(q.slowT||0,s);return true}if(kc==="choang"){q.stunT=Math.max(q.stunT||0,s);return true}
 if(kc==="ngu"){if(q.haMien>0)return false;q.haMien=s+4}
 q.meT=Math.max(q.meT||0,s);q.haK=kc;q.haDanh=.2;q.attackState="";q.attackElapsed=0;if(q.pb){q.tt="";q.lao=null}return true}
function dayLui(t,v,x0){var q=t.ref;if(t.kind!=="mob"||q.laBoss||q.vat||q.bmNo||!v)return;S.day=S.day.filter(function(k){return k.o!==q});S.day.push({o:q,v:v*(x0===undefined?huong():t.x>=x0?1:-1)})}
function danh(ds,id,mult,fx){var n=0;fx=fx||{};ds.forEach(function(t){if(!targetAlive(t))return;var x=t.x,y=t.y;if(hitSkillTarget(t,id,n>=C.dong[0]?mult*C.dong[1]:mult,{dir:0})){n++;if(n<6){toe(x,y+rnd(-10,10),3,x>=giua()?1:-1);if(!fx.im)noOm(x,y,rnd(60,84))}if(t.ref.hp>0){if(fx.kc)khong(t,fx.kc,fx.giay);if(fx.day)dayLui(t,fx.day,fx.tu)}}});if(n){playSfx("hit");rung(fx.rung||2.5)}return n}
function hen(t,fn){later(t,fn)}
function gomTam(xa,r){var b=null,bn=-1,d=huong(),x=giua(),ds=gan(xa+20,90);ds.forEach(function(t){var e=(t.x-x)*d;if(e<-30||e>xa)return;var n=(to_(t)?2:0);ds.forEach(function(z){if(Math.abs(z.x-t.x)<r)n++});if(n>bn){bn=n;b=t.x}});return b===null?x+d*Math.min(xa,150):b}

// ----- 5. Mũi bay: nốt đánh thường, nốt tự tìm, lưỡi sóng, phượng -----
function bay(m){m.t=0;m.di=0;m.da=[];m.map=currentMap;S.ten.push(m);return m}
function buocTen(m,dt){
 m.t+=dt;if(m.dich){var q=m.dich;if(!targetAlive(q))m.dich=null;else{var tx=q.ref.x+q.ref.w/2,ty=q.ref.y+q.ref.h/2,gx=tx-m.x,gy=ty-m.y,l=Math.hypot(gx,gy)||1,v=560+m.t*500;m.vx+=(gx/l*v-m.vx)*Math.min(1,dt*9);m.vy+=(gy/l*v-m.vy)*Math.min(1,dt*9);if(l<22+q.ref.w*.3){q.x=tx;q.y=ty;danh([q],m.id,m.mult,{rung:1.5});m.het=1;return}}}
 m.x+=m.vx*dt;m.y+=(m.vy||0)*dt;m.di+=Math.abs(m.vx)*dt;
 if(!m.tim)skillTargets().forEach(function(t){if(m.het||m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>m.r+t.ref.w*.5||lechY(t,m.y)>(m.cao||62))return;m.da.push(t.ref);if(m.don)trungThuong(t,m);else danh([t],m.id,m.mult,{day:m.day,tu:m.x-m.vx,rung:m.rung});if(!m.xuyen)m.het=1});
 if(m.di>m.xa||m.t>2.6)m.het=1}
function veTen(m){var c=ctx;c.save();c.translate(m.x,m.y);var k=Math.min(1,m.di/m.xa),a=k>.85?(1-k)*6.6:1;
 if(m.l==="not"){c.rotate(Math.atan2(m.vy||0,m.vx));o(c,"f_not"+(Math.floor(m.t*14)%3),-m.S*.14,0,m.S,a)}
 else if(m.l==="kiem"){c.scale(m.vx<0?-1:1,1);o(c,"f_dh"+(m.di<26?0:Math.floor(m.t*14)%2?1:2),0,0,m.S,a)}
 else{c.scale(m.vx<0?-1:1,1);o(c,Math.floor(m.t*8)%2?"f_ta2":"f_ta3",0,0,m.S,a)}c.restore()}
// Nốt đánh thường: tính như đòn thường của phần chung, một kích hoạt hút máu và Long Ảnh cho mỗi lần gảy
function trungThuong(t,m){
 if(!targetAlive(t))return;var q=t.ref,b=t.kind==="boss",crit=rollCritical(),d=finalHitDamage(physicalDamage()*heThem(q),crit,b),kh=t.kind==="mob"&&khienChan(q),ket=m.n===2,truocHp=q.hp;
 if(kh)d=Math.max(1,Math.round(d*(1-MOB_X[q.species].chan*C.xuyenKhien)));mnDanh=true;
 if(t.kind!=="add"){baoNoTrung(q);klTrung(q);phTrung(q);ctTrung(q);if(!b)d=anTuNhanDon(q,d);d=dkChia(q,b?"boss":"mob",d)}
 m.so=(m.so||0)+1;pheTrungDon(q,m.so);
 if(b){damageBoss(d,false,true);if(ket&&!boss.dead)boss.armorBreakTimer=3.5}
 else{if(t.kind==="add")ghiST(Math.min(q.hp,d));q.hp-=d;q.hitFlash=crit?.28:.2;q.hitStun=Math.max(q.hitStun||0,.09)}
 floatDamage(t.x,q.y-12,d,crit?"#ff9dbb":kh?"#b9c3cc":"#f7dfe8");toe(t.x,t.y,crit?5:3,m.vx>0?1:-1);noOm(t.x,t.y,crit?78:58);playSfx(crit?"chiMang":"hit");
 if(!m.sh.trung){m.sh.trung=1;player.mp=Math.min(maxMp(),player.mp+C.mpDon);lifeSteal(Math.min(truocHp,d));tryHacLongProc()}
 if(q.hp<=0){if(t.kind==="mob"){if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q)}}else if(!b)dayLui(t,ket?70:25);
}

// ----- 6. Nốt và Hợp Âm -----
var HOP={
 thien:{ten:"THIÊN ÂM",mau:"#ffffff",f:function(x,y){chop(x,y-96,1.15,function(c,k){o(c,"f_ta"+Math.min(5,Math.floor(k*6)),0,0,400,k>.8?(1-k)*5:1)},1,1);hen(.34,function(){playSfx("no");danh(gan(360,130,x),"hop_thien",hopM("thien"),{kc:"choang",giay:1,rung:11,day:90,tu:x});canh(x,y-60,26,240)})}},
 sat:{ten:"SÁT ÂM",mau:MAU.S,f:function(x,y){var d=huong();bay({l:"kiem",id:"hop_sat",x:x+d*20,y:y-62,vx:d*980,r:34,xa:900,mult:hopM("sat"),xuyen:1,S:240,day:90,rung:6,cao:80})}},
 mi:{ten:"MỊ ÂM",mau:MAU.M,f:function(x,y){ho(x,y,600,1.5);var ds=gan(300,120,x);danh(ds,"hop_mi",hopM("mi"),{kc:"ngu",giay:2});ds.forEach(function(t){if(to_(t))t.ref.haMem=4})}},
 chan:{ten:"CHẤN ÂM",mau:MAU.C,f:function(x,y){vongAm(x,y,520);danh(gan(240,120,x),"hop_chan",hopM("chan"),{day:280,tu:x,rung:7});themKhien(C.khienNho);hoi(C.hoi)}},
 tap:{ten:"TẠP ÂM",mau:"#f7b6cb",f:function(x,y){var i=Math.floor(Math.random()*3);chop(x,y-52,.42,function(c,k){o(c,"f_ql"+(k<.5?i:i+3),0,0,300*(.7+.3*Math.min(1,k*4)),k>.6?(1-k)*2.5:1)},0,1);danh(gan(200,110,x),"hop_tap",hopM("tap"),{day:60,tu:x,rung:4})}}
};
function hopM(k){return C.hop[k]*kep(.5+character.level*.01,.6,1)} // Hợp Âm lớn dần, đủ sức từ Lv50
function hopNao(n){var k={};n.forEach(function(c){k[c]=1});var m=Object.keys(k).length;return m===3?"thien":m===2?"tap":n[0]==="S"?"sat":n[0]==="M"?"mi":"chan"}
function themNot(c){if(!c)return;S.not_.push(c);S.han=C.giuNot;if(S.not_.length<3)return;var k=hopNao(S.not_);S.no={n:S.not_,t:0};S.not_=[];S.dem[k]=(S.dem[k]||0)+1;
 hen(.3,function(){if(player.dead)return;playSfx("haHop");S.chu={t:0,s:HOP[k].ten,m:HOP[k].mau};HOP[k].f(giua(),chan())})}
function hoi(p){var v=Math.min(player.maxHp-player.hp,player.maxHp*p);if(!(v>0))return;player.hp+=v;updateHpUI();floatDamage(giua(),player.y-30,"+"+Math.round(v)+" HP","#b9f29a")}
function themKhien(p){player.shieldHp=Math.min(player.maxHp*.6,(player.shieldHp||0)+Math.round(player.maxHp*p));player.shieldMax=Math.max(player.shieldHp,1);player.shieldTimer=Math.max(player.shieldTimer||0,8)}
knVoKhien=function(){var r=S.khienNo;S.khienNo=0;if(!r||player.dead)return;var x=giua(),y=chan();playSfx("no");chop(x,y-50,.42,function(c,k){o(c,"f_ab"+(k<.45?4:5),0,0,150+k*60,k>.6?(1-k)*2.5:1)},0,1);hen(0,function(){danh(gan(140,100,x),"haBich",skillById.haBich.mult(r),{day:200,tu:x,rung:6})})};

// ----- 7. Mười hai chiêu -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev||[]},them||{});S.don=null}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
Object.assign(skillActions,{
 haDoan:function(d,r){lam("haDoan",.46,[[0,"manh0"],[.1,"manh1"],[.33,"manh2"]],[[.1,function(){var f=huong();S.sang=1;bay({l:"kiem",id:"haDoan",x:giua()+f*34,y:chan()-52,vx:f*760,r:20,xa:300,mult:d.mult(r),xuyen:1,S:138,day:60,rung:3.5})}]])},
 haLoan:function(d,r){var ev=[],g=skillTargets().filter(function(t){return Math.hypot(t.x-giua(),(t.y-player.y-24)*1.4)<d.range}).sort(function(a,b){return Math.abs(a.x-giua())-Math.abs(b.x-giua())}),n=4+r,toi=Math.ceil(n*.6);
  for(var i=0;i<n;i++)(function(i){ev.push([.06+i*.04,function(){S.sang=1;var f=huong(),q=g.length&&(g.length>1||i<toi)?g[i%g.length]:null,a=-1.9+i/(n-1)*2.1;bay({l:"not",tim:1,id:"haLoan",x:giua()+f*26,y:chan()-54,vx:f*Math.cos(a)*330,vy:Math.sin(a)*330,dich:q,xa:q?2000:330,mult:d.mult(r),S:62,r:10})}])})(i);
  lam("haLoan",.62,[[0,"quet0"],[.1,"quet1"],[.26,"quet2"],[.5,"don3"]],ev)},
 haMai:function(d,r){lam("haMai",.72,[[0,"manh3"],[.2,"manh4"],[.5,"manh5"]],[[.18,function(){S.sang=1;var x=gomTam(260,190),y=chan(),R=230,trung=[],san=y;
  [-1,1].forEach(function(b){var f=chop(x,y-52,.42,function(c,k){var e=k*k*.6+k*.4;c.translate(b*(-R)*(1-e)-b*30,0);c.scale(b,1);o(c,"f_mp"+(k<.2?0:k<.6?1:2),0,0,190,k>.92?(1-k)*12:1)},0,1);
   f.tick=function(){var k=Math.min(1,f.t/f.l),e=k*k*.6+k*.4,xx=b*(-R)*(1-e)-b*30;gan(R+30,85,x).forEach(function(t){if(trung.indexOf(t.ref)>=0)return;var l=(t.x-x)*b;if(l>0||l<-R-30||t.x*b>(x+xx)*b+30)return;trung.push(t.ref);danh([t],"haMai",d.mult(r),{});var q=t.ref;if(t.kind==="mob"&&!q.laBoss&&!q.vat&&!q.bmNo&&!q.fly&&q.hp>0&&Math.abs(q.y+q.h-san)<40)S.keo.push({o:q,t:0,x0:q.x,x1:x+rnd(-22,22)-q.w/2})})}});
  hen(.42,function(){playSfx("no");chop(x,y-60,.62,function(c,k){o(c,"f_mp"+(k<.22?3:k<.62?4:5),0,0,k<.22?210:230,k>.75?(1-k)*4:1)},0,1);danh(gan(100,95,x),"haMai",d.mult(r),{rung:9})})}]])},
 haNhiep:function(d,r){lam("haNhiep",.56,[[0,"quet0"],[.1,"quet1"],[.2,"quet2"],[.46,"don5"]],[[.14,function(){S.sang=1;chop(giua()+huong()*18,chan()-54,.6,function(c,k){var i=k<.1?0:k<.24?1:k<.5?2:k<.68?3:k<.86?4:5;c.scale(1,.82);o(c,"f_nh"+i,145,0,290,k>.8?(1-k)*5:1)});hen(.1,function(){danh(truoc(265,90,16),"haNhiep",d.mult(r),{kc:"cham",giay:d.giay(r),day:20,rung:3})})}]])},
 haMien:function(d,r){lam("haMien",.7,[[0,"quet3"],[.22,"quet4"],[.5,"quet5"]],[[.2,function(){S.sang=1;var x=gomTam(280,140);ho(x,chan(),330,1.7);hen(.14,function(){danh(gan(150,95,x),"haMien",d.mult(r),{kc:"ngu",giay:d.giay(r),rung:1.5})})}]])},
 haMe:function(d,r){lam("haMe",.75,[[0,"quet3"],[.26,"quet5"],[.58,"quet4"]],[[.24,function(){S.sang=1;gan(d.range,95).filter(function(t){return t.kind==="mob"&&!lon(t)&&!t.ref.vat}).slice(0,2+r).forEach(function(t){khong(t,"me",d.giay(r));var q=t.ref,f=chop(t.x,t.y,.42,function(c,k){f.x=q.x+q.w/2;o(c,"f_mv"+(k<.3?0:k<.7?1:2),0,0,120,k>.8?(1-k)*5:1)},0,1)})}]])},
 haChan:function(d,r){lam("haChan",.52,[[0,"khien0"],[.12,"khien1"],[.38,"khien2"]],[[.12,function(){S.sang=1;vongAm(giua(),chan(),410);danh(gan(185,100),"haChan",d.mult(r),{kc:"choang",giay:d.choang(r),day:260,tu:giua(),rung:7})}]])},
 haBich:function(d,r){lam("haBich",.55,[[0,"khien3"],[.1,"khien4"],[.36,"khien5"]],[[.1,function(){S.sang=1;player.shieldHp=0;themKhien(C.khien[0]+C.khien[1]*r);S.khienNo=r;S.khienT=0}]])},
 haLuot:function(d,r){var x0=giua(),y0=chan(),m=huong();player.inv=Math.max(player.inv||0,.4);hen(.16,function(){vongAm(x0,y0,240);chop(x0,y0-46,.4,function(c,k){o(c,"f_ql"+(k<.5?2:5),0,0,170,k>.6?(1-k)*2.5:1)},0,1);danh(gan(100,95,x0),"haLuot",d.mult(r),{day:80,tu:x0,rung:5})});
  lam("haLuot",.42,[[0,"luot0"],[.06,"luot1"],[.24,"luot2"],[.33,"luot3"]],[],{cap:function(t,dt){if(t<.28){vxDat(m*785,dt);player.vy=Math.min(player.vy||0,0);bongMo(.7)}}})},
 haQuang:function(d,r){var ev=[],ks=[];for(var i=0;i<16;i++)(function(i){ks.push([i*.25,"lien"+i%4]);ev.push([.1+i*.25,function(){S.sang=1;playSfx("haNot");var g=gan(360,120),y=chan(),j=i%3;for(var n=0;n<2;n++){var q=g.length?g[(i+n*2)%g.length]:null;(function(n,x,yy){chop(x,yy,.36,function(c,k){o(c,"f_ql"+(k<.45?j:j+3),0,0,(n?130:175)*(.75+.25*Math.min(1,k*4)),k>.6?(1-k)*2.5:1)},0,1)})(n,q?q.x+rnd(-12,12):giua()+rnd(-300,300),q?q.y+rnd(-14,10):y-rnd(40,70))}danh(g,"haQuang",d.mult(r),{im:1,rung:3.5})}])})(i);
  lam("haQuang",4.05,ks,ev,{toi:.3})},
 haKhuynh:function(d,r){lam("haKhuynh",.95,[[0,"quet3"],[.3,"quet4"],[.55,"quet5"]],[[.42,function(){S.sang=1;var T=d.giay(r),x=giua(),y=chan(),rg=W*.55+40;S.troi=T;var ds=gan(rg,190);ds.forEach(function(t){khong(t,"dong",T/(1+C.du[0]*rank("haDu"))*(lon(t)?2:1))});
  chop(x,y-118,T+.75,function(c,k){var t=k*(T+.75),i=t<.12?0:t<.26?1:t<.6?2:t<T?3:t<T+.32?4:5;o(c,"f_kt"+i,0,0,i===4?420:340,i===3?.55:i===5?Math.max(0,(T+.75-t)*2.3):.95)},1,1);canh(x,y-60,30,260);
  hen(T,function(){playSfx("no");playSfx("haHop");gan(rg+60,190,x).forEach(function(t){chop(t.x,t.y,.4,function(c,k){o(c,"f_kt4",0,0,110+k*40,1.2-k*1.2)},0,1)});danh(gan(rg+60,190,x),"haKhuynh",d.mult(r),{im:1,rung:13,day:120,tu:x});canh(x,y-40,40,320)})}]])},
 haThat:function(d,r){var ev=[],ks=[[0,"manh3"]];for(var i=0;i<7;i++)(function(i){var t=.2+i*.17+(i===6?.22:0),cu=i===6;ks.push([Math.max(.02,t-.05),cu?"manh4":i%2?"manh1":"don1"]);if(i<5)ks.push([t+.07,i%2?"manh0":"don0"]);if(i===5)ks.push([t+.1,"manh3"]);ev.push([t,function(){S.sang=1;var f=huong(),y=chan();if(cu){playSfx("no");playSfx("haHop")}else playSfx("haNot");
  bay(cu?{l:"phuong",id:"haThat",x:giua()+f*40,y:y-84,vx:f*640,r:70,xa:520,mult:d.mult(r)*3,xuyen:1,S:270,day:160,rung:13,cao:110}:{l:"kiem",id:"haThat",x:giua()+f*34,y:y-52+(i%3-1)*9,vx:f*860,r:24,xa:420,mult:d.mult(r),xuyen:1,S:150+i*6,day:20,rung:4});player.vx=-f*(cu?170:45)}])})(i);
  ks.push([1.62,"manh5"]);lam("haThat",1.95,ks,ev,{toi:.24})}
});
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];if(d&&player.climbing&&!player.dead&&!dialogOpen){if(!autoCombat)showToast("Không ra chiêu khi đang leo thang");return false}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;
 var ok=_cast(ix);if(ok&&d)themNot(d.not);return ok;
};
var _tin=combatMessage;combatMessage=function(s){if(s!=="TRÚNG ĐÒN!")_tin(s)};

// ----- 8. Đánh thường: ba nốt nối nhau, nốt thứ ba xuyên -----
attack=function(){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast||player.climbing)return;
 if(!(player.comboWindow>0))S.n=0;var n=S.n;S.n=(n+1)%3;player.comboIndex=n+1;player.comboWindow=.9;
 player.attackStage=n+1;player.atk=.34;player.cd=n===2?.48:.3;player.attackResolved=false;player.attackFacing=player.face||1;S.don={n:n,t:0};S.a=null;pheRaDon();dkRa(n+1);
 later(.1/attackSpeed(),function(){if(player.dead)return;var f=player.face||1,x=giua()+f*32,y=chan()-50,dich=truoc(C.tamThuong+20,130)[0],vy=0;if(dich){var dx=Math.max(60,Math.abs(dich.x-x)),dy=dich.y-y;if(to_(dich))dy=kep(dy,-40,40);vy=kep(dy/dx*600,-420,420)}
  S.sang=Math.max(S.sang,.6);bay({l:"not",don:1,n:n,sh:{},x:x,y:y,vx:f*600,vy:vy,r:9,xa:C.tamThuong,xuyen:n===2,S:n===2?88:66,cao:34})});
 playSfx(n===2?"haCham":"haNot");
};
resolvePlayerAttack=function(){if(player.attackResolved)return;player.attackResolved=true;xbChem(player.face||1)};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
tmVet=function(){return true};
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.ha=[24,-50];

// ----- 9. Mỗi khung hình -----
function quaiTick(dt){
 mobs.forEach(function(q){if(q.haMien>0)q.haMien-=dt;if(q.haMem>0)q.haMem-=dt;if(q.haT>0){q.haT-=dt;if(q.laBoss&&q.tg>.1)q.tg-=dt*.2}
  if(q.haK){if(!(q.meT>0)||!(q.hp>0)){q.haK="";return}
   if(q.haK==="me"&&!(q.stunT>0)&&!q.fly){var x=q.x+q.w/2,b=null;mobs.forEach(function(z){if(z===q||!(z.hp>0)||z.vat||z.bmNo||duoiDat(z)||Math.abs(z.y+z.h-q.y-q.h)>50||!!z.pb!==!!q.pb)return;var l=Math.abs(z.x+z.w/2-x);if(l<420&&(!b||l<b.l))b={z:z,l:l}});q.haDanh-=dt;
    if(b){q.face=b.z.x>q.x?1:-1;if(b.l>40)q.x+=q.face*110*dt;else if(q.haDanh<=0){q.haDanh=C.meNhip;q.haVung=.2;var t={kind:"mob",ref:b.z,x:b.z.x+b.z.w/2,y:b.z.y+b.z.h/2};hitSkillTarget(t,"haMe",C.me,{});noOm(t.x,t.y,62)}}}}});
 if(boss&&!boss.dead){if(boss.haMem>0)boss.haMem-=dt;if(boss.haT>0){boss.haT-=dt;if(boss.attackTimer>0)boss.attackTimer+=dt*.2}}
}
function gioiHan(q){var f=q.plat&&map().platforms[q.plat];return f?[f.x+4,f.x+f.w-q.w-4]:[12,map().width-q.w-12]}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dead&&(S.not_.length||S.a||S.ten.length||S.khienNo)){S.not_=[];S.no=null;S.a=S.don=null;S.ten=[];S.keo=[];S.day=[];S.khienNo=0;S.troi=0}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.tick&&!dialogOpen)f.tick();if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 S.khienT+=dt;S.khienDau+=dt;S.sang=Math.max(S.a&&S.a.toi?.5:0,S.sang-dt*2.2);S.troi=Math.max(0,S.troi-dt);
 if(S.no&&(S.no.t+=dt/.3)>=1)S.no=null;if(S.chu&&(S.chu.t+=dt)>.95)S.chu=null;
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>(S.don.n===2?.46:.36))S.don=null}
 buocDan(dt);
 if(dialogOpen||player.dead)return;
 if(S.not_.length&&(S.han-=dt)<=0)S.not_=[];
 S.yen=player.ground&&Math.abs(player.vx)<5&&!(player.atk>0)&&!player.skillCast&&map().safe&&!autoCombat?S.yen+dt:0;
 S.ten.forEach(function(m){if(m.map!==currentMap)m.het=1;else buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 S.keo=S.keo.filter(function(k){if(!(k.o.hp>0))return false;k.t+=dt/.4;var e=Math.min(1,k.t),g=gioiHan(k.o);k.o.x=kep(k.x0+(k.x1-k.x0)*e*e,g[0],g[1]);return e<1});
 S.day=S.day.filter(function(k){if(!(k.o.hp>0))return false;var g=gioiHan(k.o),x=k.o.x+k.v*dt;k.o.x=k.v>0?Math.max(k.o.x,Math.min(x,g[1])):Math.min(k.o.x,Math.max(x,g[0]));k.v*=Math.pow(.004,dt);return Math.abs(k.v)>6});
 quaiTick(dt);
 var a=S.a;if(a){a.t+=dt;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
var _hap=absorbDamage;absorbDamage=function(n){if(!hkBia&&player.shieldHp>0)S.khienDau=0;return _hap(n)};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.a=S.don=null;S.keo=[];S.day=[];S.ten=[];S.hu=[];S.sau=[];S.bong=[];S.khienNo=0;S.troi=0;S.no=null};

// ----- 10. Vẽ người và cây đàn lơ lửng -----
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.25?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.08?"dau1":"dau0";
 if(p.dodgeTime>0)return p.dodgeTime>.16?"luot0":p.dodgeTime>.05?"luot1":"luot3";if(S.don)return "don"+(S.don.n*2+(S.don.t<.1?0:1));
 if(p.blocking)return "khien4";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<-190?"nhay0":p.vy<60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/150000%1*6);
 if(p.landFx>.08)return "nhay3";if(S.yen>7)return "ngoi"+[0,1,2,1,0,3][Math.floor(now/420)%6];
 return "dung"+Math.floor(now/385)%4;
}
function buocDan(dt){
 var m=HAA.nvm[S.pose]||[0,190],f=huong(),chay=/^(chay|luot|nhay)/.test(S.pose),ngoi=S.pose.indexOf("ngoi")===0,t=performance.now()/1000,tx=giua()+f*(chay?14:ngoi?22:15),ty=chan()-m[1]*K+(ngoi?2:9)+(ngoi?0:Math.sin(t*2.4)*1.6),r=f*(chay?-.1:0),chet=player.dead;if(chet){tx=giua()+f*44;ty=chan()-6;r=f*.12}
 if(S.dx===null||Math.abs(tx-S.dx)>70||Math.abs(ty-S.dy)>120){S.dx=tx;S.dy=ty}var e=1-Math.pow(chet?.02:1e-9,dt);S.dx+=(tx-S.dx)*e;S.dy+=(ty-S.dy)*e;S.dr+=(r-S.dr)*Math.min(1,dt*10)}
function veDan(c,k,x,y,r,f,s,sang,mo,t){ // mo: số dây sáng theo danh hiệu
 var i=ANH.dan;if(!co(i))return;var q=HAA.dan.m[k]||HAA.dan.m.h00;c.save();c.translate(x,y);c.rotate(r);c.scale(f*s,s);c.imageSmoothingQuality="high";
 var g=c.createRadialGradient(0,0,10,0,0,170);g.addColorStop(0,"rgba(240,244,255,"+(.12+.03*mo+.42*sang)+")");g.addColorStop(.5,"rgba(247,150,185,"+(.05+.012*mo+.2*sang)+")");g.addColorStop(1,"rgba(247,150,185,0)");c.save();c.scale(1,.42);c.fillStyle=g;c.beginPath();c.arc(0,0,170,0,7);c.fill();c.restore();
 c.drawImage(i,q[0],q[1],q[2],q[3],-150,-q[3]/2,300,q[3]);
 var n=Math.max(mo,sang>.05?5:0);if(n){c.globalCompositeOperation="lighter";c.lineWidth=2.2;for(var j=0;j<n;j++){var a=j<mo?.34+.1*Math.sin(t*2+j):0;a=Math.max(a,sang*(j===4?.8:.65));c.strokeStyle=j===6?"rgba(255,120,165,"+Math.min(1,a+.25)+")":"rgba(235,242,255,"+a+")";c.beginPath();var y0=-15+j*4.4;for(var x0=-120;x0<=112;x0+=16)c[x0===-120?"moveTo":"lineTo"](x0,y0-x0*.045+Math.sin(x0*.09+t*70+j)*3.4*sang*Math.cos(x0*.0128));c.stroke()}}c.restore()}
function veNV(c,k){var i=ANH.nv;if(!co(i))return false;var q=HAA.nv.m[k],m=HAA.nvm[k];c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.scale(K,K);c.drawImage(i,q[0],q[1],q[2],q[3],-m[0],-q[3],q[2],q[3]);c.restore();return true}
skinMa=function(){return "ha"};dhMaCua=function(){return "ha"};mdSkin=function(){return "ha"};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 var f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air);c.save();c.translate(0,SKIN_CHAN);
 c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.75;var ok=veNV(c,k);c.restore();return ok;
};
function veBong(b){if(!co(ANH.nv))return;
 var q=HAA.nv.m[b.k_],m=HAA.nvm[b.k_];ctx.save();ctx.globalAlpha=Math.max(0,1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*K,K);ctx.drawImage(oMau(ANH.nv,"#f3a6c2",q),0,0,q[2],q[3],-m[0],-q[3],q[2],q[3]);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l));ctx.restore()})}
function veNot(c,l,x,y,r,a){c.save();c.translate(x,y);c.globalAlpha*=a;c.fillStyle=MAU[l];c.strokeStyle=muc;c.lineWidth=r*.3;c.lineJoin="round";c.beginPath();if(l==="S"){c.moveTo(0,-r);c.lineTo(r*.95,r*.75);c.lineTo(-r*.95,r*.75);c.closePath()}else if(l==="M"){c.arc(0,0,r,.9,5.4);c.arc(r*.5,0,r*.72,4.7,1.6,true);c.closePath()}else c.arc(0,0,r*.88,0,7);c.stroke();c.fill();c.restore()}
function veNotDau(){var x=giua(),y=chan()-104,n=S.not_,r=5.2,t=performance.now()/1000,i;if(player.dead)return;
 if(S.no){var k=S.no.t;for(i=0;i<3;i++)veNot(ctx,S.no.n[i],x+(i-1)*17*(1-k*k),y-k*12,r*(1+k*.9),1);return}
 if(!n.length)return;for(i=0;i<3;i++){if(i<n.length)veNot(ctx,n[i],x+(i-1)*17,y+Math.sin(t*4+i)*1.3,r,Math.min(1,S.han/1.5));else{ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x+(i-1)*17,y,3.6,0,7);ctx.stroke()}}}
function veTrangThai(){var t=performance.now()/1000;mobs.forEach(function(q){if(!(q.hp>0)||!(q.meT>0)||!q.haK)return;var x=q.x+q.w/2,y=q.y;
 if(q.haK==="ngu")o(ctx,"f_mk"+(3+Math.floor(t*3+q.home)%3||3),x,y-26,56);else if(q.haK==="dong")o(ctx,"f_kt3",x,q.y+q.h-10,84,.62);else o(ctx,"f_mv"+(3+Math.floor(t*7+q.x*.02)%3),x,y+q.h*.5,96,.95)})}
var _veTren=veHkTren;veHkTren=function(base){_veTren(base);ctx.save();
 var toi=S.a&&S.a.toi||0;S.toi=(S.toi||0)+(toi-(S.toi||0))*.12;if(S.toi>.01){ctx.fillStyle="rgba(24,14,28,"+S.toi+")";ctx.fillRect(camera-80,-1200,W+160,2400)}if(S.troi>0){ctx.fillStyle="rgba(150,205,240,"+.26*Math.min(1,S.troi*3)+")";ctx.fillRect(camera-80,-1200,W+160,2400)}
 ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";lop(S.sau);S.bong.forEach(veBong);ctx.restore()};
veKnTruoc=function(){
 var x=giua(),y=chan(),t=S.khienT,n=performance.now()/1000;ctx.save();ctx.imageSmoothingQuality="medium";
 if(S.dx!==null&&!(player.dead&&n*1000-(player.deathAt||0)>9000))veDan(ctx,danNay(),S.dx,S.dy+(player.dead?0:0),S.dr,huong(),DDAI/300,S.sang,danhHieu.mo,n);
 if(player.shieldHp>0&&!player.dead){if(S.khienNo)o(ctx,t<.12?"f_ab0":t<.24?"f_ab1":S.khienDau<.15?"f_ab3":"f_ab2",x,y-52,142,.85);else{ctx.strokeStyle="rgba(235,240,255,.55)";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-48,36,54,0,0,7);ctx.stroke()}}
 veTrangThai();S.ten.forEach(veTen);lop(S.hu.slice());veNotDau();
 if(S.chu){var k=S.chu.t/.95,e=kep(S.chu.t/.1,0,1);ctx.globalAlpha=k>.6?(1-k)*2.5:1;ctx.textAlign="center";ctx.font="800 "+22*(1.5-.5*e)+"px 'Be Vietnam Pro',system-ui";ctx.lineWidth=5;ctx.lineJoin="round";ctx.strokeStyle=muc;ctx.fillStyle=S.chu.m;ctx.strokeText(S.chu.s,x,y-128-k*26);ctx.fillText(S.chu.s,x,y-128-k*26);ctx.globalAlpha=1}
 S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore();
};
// Danh hiệu: mỗi bậc thắp sáng thêm một dây đàn
var DH_MO=["Dây thứ nhất sáng lên.","Dây thứ hai sáng lên.","Dây thứ ba sáng lên.","Dây thứ tư sáng lên.","Dây thứ năm sáng lên.","Dây thứ sáu sáng lên.","Dây thứ bảy ngân trở lại."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=HAA.i.mat});
var TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=NV_TEN_DH[4][i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","BẢY DÂY ĐÀN"));p.appendChild(mk("div","dhKe",danhHieu.mo?"Đã sáng "+danhHieu.mo+" trên 7 dây. "+DH_MO[danhHieu.mo-1]:"Mỗi danh hiệu thắp sáng thêm một dây trên cây đàn."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,danhHieu.mo-1)]+" +1% HP, +1% công"};

// ----- 11. Vũ khí: cùng chỉ số, đổi tên và hình thành đàn tranh -----
var KB={tb_cuu_tiet:["h20","Lôi Phù Cầm"],tl_bao_chua:["h21","Huyết Lang Cầm"],kl_giac_kiem:["h22","Kỳ Lân Giác Cầm"],th_thai_a:["h23","Hàm Dương Cổ Cầm"],vd_tuoc_danh:["h23","Tước Danh Cầm"],hl_than_thuong:["h30","Hắc Long Cốt Cầm"],tv_tram_quan:["h31","Bạch Hổ Cầm"],ct_kiem:["h32","Chu Tước Vũ Cầm"]},I=HAA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I[KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"INT")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"INT")});
[["shu","h13"],["wei","h14"],["wu","h15"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["h10","Đồng Mộc Cầm"],["h11","Ngân Văn Cầm"],["h12","Lam Huyền Cầm"]],TP={shu:["h13","Bạch Hạc Cầm"],wei:["h14","Huyền Thiết Cầm"],wu:["h15","Xích Lân Cầm"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
function danNay(){var it=equipment&&equipment.weapon;if(!it||pb&&pb.moMan)return "h00";if(boCua(it))return (KB[it.itemKey]||["h00"])[0];return vkMa(it)[0]}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k=vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I[vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 12. Nút chiêu: dấu nốt, dòng nhắc Hợp Âm -----
var nhan4=[],dong=mk("span");dong.id="haBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho haNho");el("skill"+(i+1)).appendChild(e);nhan4.push(e)}
 var s=mk("style");s.textContent=".haNho{font-size:11px!important}.haNho.S{color:#ff8fa3}.haNho.M{color:#8fd4ff}.haNho.C{color:#fff}.haGoi{box-shadow:0 0 0 2px #fff,0 0 12px 3px #f7a8c4!important}#haBuff{color:#ffd3e2}#haBuff b{font-weight:800}";document.head.appendChild(s)})();
function conThieu(){var n=S.not_;return n.length===2&&n[0]!==n[1]?"SMC".replace(n[0],"").replace(n[1],""):""}
function goiY(){var n=S.not_;if(!n.length)return "";if(n.length===1)return "đủ ba màu ra Thiên Âm";var c=conThieu();return c?"thêm "+DAU[c]+" "+TENN[c]+" ra Thiên Âm":"thêm "+DAU[n[0]]+" "+TENN[n[0]]+" ra "+{S:"Sát",M:"Mị",C:"Chấn"}[n[0]]+" Âm"}
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;var con=conThieu();
 nhan4.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],d=id&&skillById[id],n=d&&d.not||"",goi=!!n&&n===con&&!(skillCd[id]>0);
  uiSet("haN"+i,n+goi,function(){e.textContent=n?DAU[n]:"";e.style.display=n?"":"none";e.className="tmNho haNho "+n;el("skill"+(i+1)).classList.toggle("haGoi",goi)})});
 var n=S.not_,b=n.length?n.map(function(c){return DAU[c]}).join(" ")+" · "+goiY():"";
 uiSet("haNot",b,function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b&&dong.parentNode!==r)r.appendChild(dong);
};
var _chiTietKn=renderSkillDetail;renderSkillDetail=function(side){_chiTietKn(side);var d=skillById[selectedSkill],s=side.querySelector(".skDetailHead small");if(d.kind==="active"&&s)s.textContent=(d.ult?"Tuyệt kỹ":"Chủ động")+" · Để lại nốt "+DAU[d.not]+" "+TENN[d.not]+" · "+d.mp+" nội lực · Hồi "+d.cd+" giây"};

// ----- 13. Auto: giữ khoảng cách, ưu tiên màu còn thiếu để ra Thiên Âm -----
if(farmPrefs.haTK===undefined)farmPrefs.haTK=true;if(farmPrefs.haKC===undefined)farmPrefs.haKC=true;
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 [mk("div","qHead","CHIÊU CỦA HUYỀN ÂM"),farmRow("Dùng tuyệt kỹ","Quảng Lăng, Khuynh Thành và Thất Huyền Tận khi gặp boss, Tinh Anh hoặc đông quái.",farmToggle("autoHaTK",function(){return farmPrefs.haTK!==false},function(v){farmPrefs.haTK=v})),farmRow("Dùng khống chế và lướt","Miên Khúc, Mê Vũ khi đông quái; Lướt Âm khi bị áp sát.",farmToggle("autoHaKC",function(){return farmPrefs.haKC!==false},function(v){farmPrefs.haKC=v}))].forEach(function(e){p.insertBefore(e,n)})};
function san(id){return skillSlots.indexOf(id)>=0&&skillReady(id)}
function raO(id,d){if(d)player.face=d;var i=skillSlots.indexOf(id);return i>=0&&castSkill(i)}
function bien(){var f=playerPlatform(),p=f>0&&map().platforms[f];return p?[p.x+10,p.x+p.w-10]:pb?[24,PB_CUA-24]:[40,map().width-40]}
function thoang(ds,m){var x=giua(),b=bien(),tr=0,ph=0;ds.forEach(function(z){var d=z.x-x;if(Math.abs(d)<330)d<0?tr++:ph++});var d=tr<ph?-1:tr>ph?1:-m;if(x-b[0]<230&&d<0)d=1;if(b[1]-x<230&&d>0)d=b[1]-b[0]>520?-1:d;return d}
function chuaKhong(t){return !(t.ref.meT>0)}
BUFF_TRUOC=[{id:"haBich",con:khienCon}];
autoSelfSkill=function(){
 var t=autoTarget;if(!t||t.kind==="loot"||t.kind==="bia"||player.climbing||!(player.ground||t.ref.fly))return false;
 var x=giua(),ds=gan(430,110);if(!ds.length)return false;
 var hp=player.hp/player.maxHp,khien=player.shieldHp>0,m=ds[0].x>=x?1:-1,TK=farmPrefs.haTK!==false,KC=farmPrefs.haKC!==false,nguy=pb&&(pbDeDoa()||dtTrongLua(x,4))||boss&&!boss.dead&&boss.telegraph>0&&Math.abs(boss.x+boss.w/2-x)<240;
 var bg=ds.filter(lon)[0],sat=ds.filter(function(z){return chuaKhong(z)&&Math.abs(z.x-x)<115}).length;
 if(nguy){if(!khien&&hp<.85&&san("haBich"))return raO("haBich");return false}
 function dem(r,s){return ds.filter(function(z){var d=(z.x-x)*(s||1);return s?d>-20&&d<r:Math.abs(d)<r}).length}
 var dR=dem(300,1),dL=dem(300,-1),d=dR===dL?m:dR>dL?1:-1,dg=Math.max(dR,dL),kcB=bg?Math.abs(bg.x-x):999,dB=bg?bg.x>=x?1:-1:d,tinh=ds.filter(function(z){return chuaKhong(z)&&!lon(z)&&Math.abs(z.x-x)<300}).length;
 var U=[];function them(id,diem,h_){if(san(id))U.push([id,diem,h_||d])}
 if(!khien&&(hp<.5||sat>=3||bg&&to_(bg)&&kcB<200))them("haBich",hp<.5?30:14);
 if(sat>=2)them("haChan",sat*4+(hp<.5?8:0));
 if(KC&&(sat>=2||sat&&hp<.45))them("haLuot",7+sat,thoang(ds,m));
 if(dg)them("haDoan",6+Math.min(3,dg)*1.5+(bg?1:0));
 if(dem(370))them("haLoan",9+Math.min(4,dem(370)));
 if(dg>=2||kcB<270)them("haMai",7+dg*2.5,kcB<270&&dg<3?dB:d);
 if(dem(262,d))them("haNhiep",6+dg*1.4);
 if(KC){if(tinh>=3)them("haMien",9+tinh*1.5);if(tinh>=4||tinh>=3&&hp<.6)them("haMe",10+tinh)}
 if(TK){if(dem(350)>=4||kcB<340)them("haQuang",24);if(dem(400)>=5&&(hp<.75||S.not_.length!==1)||kcB<400&&hp<.55)them("haKhuynh",22);if(kcB<400)them("haThat",26,dB);else if(dg>=4)them("haThat",18)}
 // đang có hai màu khác nhau: ưu tiên chiêu màu thứ ba, chờ tối đa 2,5 giây cho nó hồi
 var N=S.not_,con=conThieu(),kc=Math.abs(ds[0].x-x),sap=con&&skillSlots.some(function(id){var s=id&&skillById[id];return s&&s.not===con&&!s.ult&&(skillCd[id]||0)<2.5});
 if(con==="C"||N.length===1&&N[0]!=="C"){if(kc<180)them("haChan",8);if(kc<230&&KC)them("haLuot",7,thoang(ds,m));if(kc<300&&!khien)them("haBich",6)}
 if(con==="M"&&tinh&&KC)them("haMien",8);
 if(N.length)U.forEach(function(u){var s=skillById[u[0]];u[1]+=N.indexOf(s.not)<0?9:con&&sap&&!s.ult?-30:-2});
 U.sort(function(a,b){return b[1]-a[1]});return !!(U.length&&U[0][1]>5&&raO(U[0][0],U[0][2]));
};
autoCastSkill=function(){return false};
var _buocA=autoBuoc,lui={t:0,cho:0};autoBuoc=function(dt){
 var t=autoTarget,o_=t&&t.ref;lui.cho=Math.max(0,lui.cho-dt);
 if(!autoCombat||player.dead||dialogOpen||recall.t>0||player.climbing||player.skillCast||player.hitStun>0||!t||t.kind==="loot"||t.kind==="bia"||!(o_.hp>0)||o_.dead||duoiDat(o_))return _buocA(dt);
 autoThinkTimer=Math.max(0,autoThinkTimer-dt);if(autoThinkTimer<=0){t=autoTarget=findAutoTarget()||t;o_=t.ref;autoThinkTimer=.15;if(t.kind==="loot"||t.kind==="bia")return _buocA(dt)}
 var x=giua(),feet=chan(),tx=o_.x+o_.w/2,adx=Math.abs(tx-x),face=tx>=x?1:-1,floor=t.kind==="boss"||t.kind==="add"?420:o_.plat?420+map().platforms[o_.plat].y:420,vua=o_.fly?Math.abs(o_.y+o_.h/2-feet+50)<150:Math.abs(feet-floor)<(player.ground?20:48);
 if(!vua||adx>C.tamThuong-14)return _buocA(dt);
 t.x=tx;t.y=o_.y+o_.h;watchStuck(o_,dt);if(autoSelfSkill())return 0;
 // giữ khoảng cách khoảng 200px
 var ds=gan(lui.m?180:110,70).filter(chuaKhong),b=bien(),m=lui.m||(ds.length&&ds[0].x>=x?1:-1);if(ds.length&&player.ground&&lui.cho<=0&&(m>0?x-b[0]>110:b[1]-x>110)&&(lui.t+=dt)<=.8){lui.m=m;return -m}if(lui.m){lui.m=0;lui.cho=1.2}lui.t=0;
 player.face=face;attack();return 0;
};
var _buocAuto=autoCombatStep;autoCombatStep=function(dt){
 var c=player.skillCast;if(!c||c.id!=="haQuang"||player.hitStun>0||!autoCombat)return _buocAuto(dt);
 var g=gan(130,80)[0],x=giua(),b=bien(),d=g?g.x>x?-1:1:0;if(d<0&&x-b[0]<60||d>0&&b[1]-x<60)d=0;return pb?pbTranh(d):xbTranh(ndTranh(d))};

// ----- 14. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=4;return r};
mdTenHien=function(){return tenNV||"Huyền Âm"};
mdTenNgau=function(){var h1=["Huyền","Nguyệt","Lan","Tố","Vân","Tịch","Dao","Thanh"],t=["Âm","Cầm","Sương","Dao","Vận","Huyền","Tịch","Nhạn"],r,a,b;do{a=h1[Math.floor(Math.random()*8)];b=t[Math.floor(Math.random()*8)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Thiếu hiệp|Đại hiệp/g,"Cô nương").replace(/thiếu hiệp|đại hiệp/g,"cô nương").replace(/ngoại hình mới, /g,"thêm một dây đàn sáng, ").replace(/Du Hiệp/g,NV_TEN_DH[4][0]).replace(/Nghĩa Sĩ/g,NV_TEN_DH[4][1]).replace(/Kiếm Khách/g,NV_TEN_DH[4][2]).replace(/Kiếm Thánh/g,NV_TEN_DH[4][6])}
function loiNang(s){return s.replace(/Đẹp trai ghê/g,"Xinh ghê").replace(/Đường kiếm/g,"Tiếng đàn").replace(/Chàng/g,"Tỷ tỷ").replace(/chàng/g,"tỷ tỷ").replace(/Thiếp/g,"Muội").replace(/thiếp/g,"muội")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=NV_TEN_DH[4][a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("ba lần liền để ra đủ ba chiêu","ba lần liền để gảy đủ ba nốt").replace("để chém liên tục","để gảy đàn liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Huyền Âm";mdMoTen("Tên của cầm sư là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["haDoan","haLoan","haChan","haThat"];
var _vao=mdTranVao;mdTranVao=function(){_vao();S.not_=[];character.int=5+Math.round((character.str-5)*2/C.intCong);character.str=5;updateCharacterUI();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI()};
window.HA_THU={S:S,C:C,khong:khong,themNot:themNot,veDan:veDan,ANH:ANH};
})()}
// =====================================================================
// HUYỀN ÂM, PHẦN TRUYỆN (v6.39): lời riêng, chuỗi phụ Dây đàn thứ bảy, Thái Văn Cơ, trailer, đêm Lạc Dương
// =====================================================================
if(HA){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",CO="npc_thai_van_co",Q=questById,HT={"1": "@@anh/HT/1.webp@@", "2": "@@anh/HT/2.webp@@", "3": "@@anh/HT/3.webp@@", "4": "@@anh/HT/4.webp@@", "5": "@@anh/HT/5.webp@@", "6": "@@anh/HT/6.webp@@", "lat": "@@anh/HT/lat.webp@@", "ket": "@@anh/HT/ket.webp@@"};

// ----- 1. Thái Văn Cơ và người nói -----
NPC_ANH.ha={img:newImg(HAA.i.mat),m:[[0,0,128,128]]};
NPC_ANH[CO]={m:HAA.tvc.m,k:HAA.tvc.k,cao:HAA.tvc.cao,src:HAA.tvc.src,img:newImg(HAA.tvc.src)};
function daDen(){return questStatus("o_sao")==="done"}
var coNv={id:CO,name:"Thái Văn Cơ",x:-9999,face:-1,radius:44,sprite:"healer",dialog:{start:[{when:function(){return questStatus("binh_an")==="done"},node:"ket"},{when:function(){return questStatus("loi_luu_ba")==="done"},node:"biet"},{node:"a"}],nodes:{
 a:{text:"Người ta đồn ở đây có tiếng đàn làm giặc đứng im. Cả đời thầy chỉ dạy một đứa gảy được như thế, nên thầy tìm tới."},
 biet:{text:"Con đàn cho ai nghe cũng được. Người sống hay người chết, đàn cho tử tế thì họ đều nhớ."},
 ket:{text:"Hồi nhỏ con hay hỏi thầy: người ta có xứng nghe không? Lâu rồi thầy không thấy con hỏi nữa."}}}};
maps[VILLAGE_MAP].npcs.push(coNv);
function coDat(){coNv.x=daDen()?632:-9999}
var _ten=truyenTen;truyenTen=function(ai){return ai==="ha"?mdTenHien():ai===CO?"Thái Văn Cơ":_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};
// Người trong thôn, trong quân gọi cô nương; kẻ địch vẫn gọi ngươi
var QUEN=[LB,TP,DN,TL,HN,HP,TD,TU,HC,"npc_ma_thiet","npc_luc_an","npc_tq_linh_gac","npc_tuan_du","chu_du"];
function goi(s){return s.replace(/(^|[.!?…] |“)Ngươi(?!\p{L})/gu,"$1Cô nương").replace(/(?<!\p{L}|các )ngươi(?!\p{L})/gu,"cô nương")}
CHINH.forEach(function(q){["ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=goi(q[k])});["moi","xong"].forEach(function(k){(q[k]||[]).forEach(function(l){if(QUEN.indexOf(l[0])>=0)l[1]=goi(l[1])})});(q.loi||[]).forEach(function(l){if(QUEN.indexOf(l[1])>=0)l[2]=goi(l[2])})});

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Lúc lão vớt lên, cô nương ôm cây đàn chặt tới mức ba người gỡ không ra. Đầu dây đứt có quấn mảnh vải dấu đầu hổ này, lão cất giúp. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[["ha","Đàn ta ướt hết rồi. Thôn này có ai biết lên dây không?"],[LB,"Có thằng A Phúc biết gõ mõ."],["ha","…Thôi, ta tự làm."]]},
 luyen_vo:{done:"Cô nương gảy một tiếng, tám đứa đứng sững như tượng rồi mới ngã. Ta dạy võ ba mươi năm chưa thấy thế bao giờ. Trinh sát ở Đào Nguyên đang cần người như cô nương.",sau:[["ha","Lúc chúng đứng im là ta gảy dây thứ bảy."],[TP,"Dây thứ bảy? Đàn cô nương chỉ có sáu dây thôi mà."]]},
 don_duong:{them:[["ha","Hàng lối thì đều, bước chân thì sai nhịp cả."]]},
 the_tre:{xong:[[DN,"Thẻ nào cũng ghi một câu: “Tìm kẻ trốn quân, trên người có dấu hổ.” Chúng không cướp đường. Chúng đang tìm một người."],["","Bạn lấy mảnh vải quấn đầu dây đứt ra so. Hai dấu đầu hổ giống hệt nhau."],["ha","Ta là nhạc sư, chưa từng đi lính. Tìm nhầm người mà còn vẽ xấu."]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình cô nương."],["mun","Tai Mun dựng lên trước cả lúc cô nương chạm dây. Lạ ghê, sao Mun nghe thấy trước nhỉ?"],["ha","Con mèo này kêu đúng cung Vũ. Cả thôn chỉ có nó là biết nhạc."]]},
 du_hiep:{moi:[[LB,"Cả làng hỏi lão nhặt ai về. Lão bảo là người đàn hay lắm. Họ xin nghe thử một khúc, cô nương thấy sao?"],["ha","Họ vừa khen A Phúc gõ mõ hay. Để ta đi đánh giặc."]],xong:[[LB,"Nghe không? Cầm Nữ, cả làng gọi thế đấy! Cô nương muốn biết mình từ đâu tới thì sang Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["ha","Ở Lạc Dương người ta gọi ta bằng tên dài hơn thế. Thôi, cũng được."]]},
 son_tac:{them:[["ha","Xác không tự đi được. Trừ khi có người gọi đúng nhịp."]]},
 lenh_bai:{sau:[["ha","Đọc lại ba cái tên đầu đi. Ta muốn nhớ."],[TL,"Để làm gì?"],["ha","Khúc nào cũng phải có người nghe. Vậy thôi."]]},
 khong_mau:{sau:[["ha","Ta gảy dây thứ bảy, nó nghiêng đầu nghe. Đất nung mà biết nghe đàn, còn lính ông thì không."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn cô nương. Đưa tay đây ta xem mạch cho. …Tay cô nương lạnh quá. Thôi, thuốc này cô nương không cần uống đâu.",sau:[["ha","Người gảy đàn ai chẳng lạnh tay."],[HN,"Ừ. Chắc là vậy."]]},
 a_tu:{them:[["ha","Hắn quên tên mà vẫn nhớ một câu hát ru. Ta sửa cho hắn hai chỗ lạc giọng rồi."]]},
 nghia_si:{them:[["ha","Lấy tên ta làm mật khẩu? Đọc sai dấu là ta không nhận đâu."]]},
 dep_khan_vang:{sau:[["ha","Lúc tế trời hắn gõ chiêng, nhịp ấy không phải của hắn. Có kẻ khác đang giữ nhịp."]]},
 loi_bia:{them:[["ha","Dưới đó có tiếng vọng. Ta gảy một tiếng, nó trả lại bảy tiếng."]]},
 hang_o:{sau:[["ha","Rỗng thì mới vang. Hắn là cái hộp đàn to nhất ta từng gặp."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Người gảy đàn, sao ngươi còn ngồi ở phía bên ấy?” …Hắn hỏi cô nương à? Phía bên ấy là phía nào?"},
 giap_rong:{them:[["ha","Nhà Tần. Vậy mấy bộ giáp ấy nghe nhạc đời Tần. Để ta nhớ lại vài khúc."]]},
 kiem_khach:{xong:[["boss","Bọn ta mất cả mặt lẫn tên. Đêm ấy nghe tiếng đàn, bọn ta mới mở mắt."],["ha","Đêm nào?"],["","Bộ giáp đổ xuống, không trả lời."],[LB,"Ngự Âm Sư rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."],["ha","Lão ngủ trễ thế không phải vì đợi ta chứ? …Ta hỏi vậy thôi."]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên mà áo không dính bụi, hiếm đấy. Ta là Triệu Dực. Quan Độ thiếu người gan, có cả người đàn thì càng tốt."],["ha","Quân ông có trống trận không? Đánh sai nhịp thì đừng gọi ta."]]},
 o_sao:{them:[["ha","Đêm nay ta đàn. Không phải cho ông, cho cái trại bên kia."],["","Sáng hôm sau, có người ở Bình An Thôn nhắn: một phụ nữ ôm đàn, tự xưng họ Thái, tới tìm học trò."]]},
 thu_nha:{xong:[["","Trong bọc thư có một lá không đề tên, chỉ vẽ một cây đàn bảy dây."],["ha","“Đêm thành cháy, ta dắt con chạy theo tiếng đàn mà ra được. Xin gửi lời cảm ơn, không biết gửi về đâu.”"],[TD,"Thư này gửi cho ai?"],["ha","…Cho người gảy đàn. Đưa ta giữ."]]},
 dh_do_uy:{xong:[[TD,"Đoạn Hồn Cầm! Cả ba mươi người đều còn đây. Cô nương cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["ha","Lạc Dương. Ta còn một khúc bỏ dở ở đó."]]},
 tra_no:{loi:[[.3,"lu_bo","Người gảy đàn. Đêm đó ta bảo ngươi dừng tay, ngươi không dừng."],[.31,"ha","Ngươi cắt ngang giữa đoạn hay nhất. Ta nhớ mãi."],[.6,"lu_bo","Kích của ta hạ xuống rồi mà tiếng đàn chưa dứt. Tới giờ ta vẫn nghe."]],xong:[["","Lữ Bố ngã xuống. Lần này khúc đàn đi tới nốt cuối."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"],["ha","Hắn bảo kích đã hạ xuống. Vậy sao ta còn ngồi đây?"],[TU,"…Cô nương nghỉ một chút đi."]]},
 linh_cua_ai:{them:[["ha","Ta gảy dây thứ bảy giữa bãi, cả hai phe cùng dừng. Triệu Dực, lúc ấy ông có nghe thấy gì không?"],[TD,"Ta chỉ thấy tay cô nương gảy vào chỗ không có dây."]]},
 phi_tuong:{them:[["ha","Điêu Thuyền múa đẹp lắm. Ta từng đàn cho nàng một lần. Ta sẽ nhắn."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],["ha","Tên đẹp. Lần sau đừng để ai đổi."],[TD,"Ba quân đang hô tên cô nương đấy, Tuyệt Âm! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ cô nương ở thôn."]]},
 bia_tay_thanh:{done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Ta dò từ trên xuống. Tới dòng cuối thì ta không đọc to được."},
 ky_lan_khoc:{them:[["ha","Nó khóc đúng giọng. Ta không gảy đè lên, chỉ đệm theo thôi."]]},
 chat_xich:{done:"Một tiếng đàn mà đứt cả xích sắt! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém."},
 van_nguoi:{them:[["ha","Đô đốc, đoạn cuối ông đàn sai một nốt."],["chu_du","Ta biết. Cô nương là người đầu tiên dám nói."],["ha","Sai mà hay. Cứ để vậy."]]},
 dh_dai_tuong:{loi2:"Ngươi đàn cho ai nghe thế? Người sống có ai nghe thấy dây thứ bảy của ngươi đâu.",xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy."],["","Bạn nhớ tới ông lão đêm nào cũng thắp đèn, và chưa lần nào khen dây thứ bảy của bạn hay."],[HC,"Thiên Âm Thánh Nữ, cửa Tần Lăng mở rồi! Nhưng cô nương về thôn trước đi. Lão thấy mặt cô nương trắng bệch."]]},
 cua_lang:{loi:[[.3,"thong_soai","Người gảy đàn. Bọn ta nghe khúc ấy từ dưới đất. Khoan… Ngươi còn tên?"],[.31,"ha","Còn. Ngươi nghe thấy khúc nào, hát lại ta nghe."],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]]},
 giu_den:{them:[["ha","Ngọn đèn đó thắp cho ta. Lần sau lão nói sớm, ta còn đàn cho nó nghe."]]},
 song_ngung:{them:[["ha","Sông im rồi. Lần đầu ta thấy im lặng mà không phải là hết khúc."]]},
 hai_nua:{moi:[["npc_ma_thiet","Ta nhóm lò sẵn rồi. Hai nửa hổ đồng, ghép lại thì gọi được cả đạo quân, đập ra thì chẳng gọi được ai. Ghé lò rồi cô nương quyết."],["ha","Tiếng búa của ông là thứ duy nhất trong thôn đúng nhịp, sau con mèo."]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Tiếng đàn của ngươi đánh thức trẫm. Vậy thì đàn tiếp, gọi cả đạo quân của trẫm dậy!"],[.34,"ha","Ta chưa từng đàn theo lệnh ai."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["","Bạn đọc cái tên cuối cùng: Doanh Chính. Ngọn đèn cuối trong lăng tắt."],["thuy_hoang","…Mẹ gọi. Trẫm về."],[LB,"Huyền Âm Tiên Tử. Thiên hạ gọi cô nương như thế đấy. Về thôn đi, lão có chuyện muốn nhờ."]]},
 binh_an:{done:"Cô nương về đúng lúc lắm. Đèn sắp cạn dầu rồi, lão không châm thêm nữa. Dưới lăng còn tám nghìn người chưa ngủ lại được. Lão không biết nhờ ai khác."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them);if(r.loi2)q.loi[1]=[q.loi[1][0],q.loi[1][1],r.loi2]});
Q.chat_xich.ask=Q.chat_xich.ask.replace("chém đứt","gảy đứt");(Q.chat_xich.moi||[]).forEach(function(l){l[1]=l[1].replace("chém đứt","gảy đứt")});Q.chat_xich.desc=Q.chat_xich.desc.replace("Chém đứt","Gảy đứt");
// lời "them" của nhiệm vụ báo cáo tận nơi thì nói ngay sau khi trả
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id),q=Q[id];if(ok&&q&&!q.tuTra)(q.sau||[]).concat(R[id]&&R[id].them||[]).forEach(function(l){truyenNoi(l[0],l[1])});if(ok)coDat();return ok};

// ----- 3. Chuỗi phụ Dây đàn thứ bảy: tự nhận, tự xong -----
var SO=[
 {id:"ha_pho_nhac",name:"Phổ nhạc gói bánh",giver:TL,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Bọn cướp ở Trác Quận xé phổ nhạc để gói bánh. Gom lại xem là phổ của ai.",
  moi:[["ha","Trần Liệt, tờ giấy gói bánh của ông là phổ nhạc. Ở đâu ra?"],[TL,"Lấy từ bọn cướp đấy. Chúng có cả xấp. Bánh vẫn ngon mà."]],xong:[["ha","Lời phê bên lề: “Huyền Âm, đoạn này con đàn nhanh quá.” Chữ của sư phụ ta."],["ha","Ta đàn thế là vừa. …Chậm lại một chút cũng được."]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Mảnh Phổ Nhạc (từ quái Trác Quận)"}]},
 {id:"ha_truc_dan",name:"Trục đàn bằng ngọc",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Giáp rỗng trong Hắc Phong Động đứng quây quanh một vật gì đó. Lấy về xem.",
  moi:[[HP,"Có một tốp giáp rỗng đứng quây thành vòng, không đánh ai. Hình như chúng đang canh một thứ nhỏ xíu."]],xong:[["ha","Trục lên dây bằng ngọc. Của đàn ta, trục thứ bảy."],[HP,"Chúng giữ thứ này làm gì? Bọn chúng có biết đàn đâu."],["ha","Chúng không canh. Chúng đang đợi nghe."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Trục Đàn Ngọc (từ quái Hắc Phong)"}]},
 {id:"ha_su_phu",name:"Người thầy tìm tới",giver:CO,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Thái Văn Cơ đã tới Bình An Thôn. Về gặp sư phụ.",
  moi:[[LB,"Có vị phu nhân họ Thái ngồi đợi cô nương ở đầu thôn từ sáng. Mời cháo cũng không ăn, chỉ hỏi cô nương còn đàn nhanh như trước không."]],xong:[[CO,"Con gầy đi. Đàn cho thầy nghe một khúc xem nào."],["ha","Sư phụ nghe đoạn này. Con thêm dây thứ bảy vào."],[CO,"Con gảy dây nào vậy? Thầy không nghe thấy."],["ha","Dây này. Con vẫn nghe nó ngân mỗi đêm mà."],[CO,"…Để thầy nghĩ đã. Con giữ tay cho ấm."]],goals:[{k:"talk",npc:CO,map:VILLAGE_MAP,n:1,label:"Gặp Thái Văn Cơ ở Bình An Thôn"}]},
 {id:"ha_day_dut",name:"Sợi dây trong tro",giver:TU,sau1:"tra_no",cap:40,lv:44,gold:3000,stones:6,desc:"Tìm lại chỗ ngồi đàn đêm Lạc Dương cháy. Thắng Diệt Đổng Trác thêm một lần để vào thành.",
  moi:[[TU,"Người ta chỉ cho ta chỗ có tiếng đàn đêm ấy, ngay trước cổng tây. Muốn vào thì phải qua Đổng Trác lần nữa, cô nương chịu khó."]],xong:[["","Dưới lớp tro trước cổng tây có một sợi dây đàn đứt đôi, đầu dây cháy sém."],["ha","Dây thứ bảy. Vậy từ đó tới giờ ta gảy cái gì?"],[TU,"Cô nương ngồi giữa lửa, gảy cho tới khi người cuối cùng ra khỏi thành. Dân kể vậy."],["ha","Họ kể thiếu. Khúc ấy ta chưa đàn xong."]],goals:[{k:"phoban",ma:"dong_trac",n:1,moiTinh:1,label:"Thắng Diệt Đổng Trác, tìm chỗ cổng tây"}]},
 {id:"ha_khuc_ru",name:"Khúc ru của sư phụ",giver:CO,sau1:"loi_luu_ba",cap:60,lv:62,gold:6000,stones:8,desc:"Kể cho sư phụ nghe chuyện Lưu Bá nói.",
  moi:[["ha","Phải nói với sư phụ. Người biết chuyện sau cùng thì giận nhất."]],xong:[["ha","Sư phụ. Con chết rồi."],[CO,"Thầy biết. Thầy nghe tin đêm ấy, nên thầy mới đi tìm."],[CO,"Con hỏi vì sao không ai nghe được dây thứ bảy. Thầy cũng không nghe được. Nhưng thầy nhìn tay con, thầy biết con đang đàn gì."],["ha","Con đánh thức họ dậy. Giờ con không biết khúc nào để ru người ta ngủ lại."],[CO,"Có. Hồi con năm tuổi, đêm nào thầy cũng phải đàn nó con mới chịu ngủ. Ngồi xuống đây, đoạn đầu chậm thôi."]],goals:[{k:"talk",npc:CO,map:VILLAGE_MAP,n:1,label:"Nói chuyện với Thái Văn Cơ"}]}
];
SO.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Dây đàn thứ bảy",tuTra:true,share:.8,after:[q.sau1].concat(i?[SO[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
function nhanMoi(q){var ok=acceptQuest(q.id);if(ok&&q.goals[0].moiTinh){questState[q.id].c[0]=0;questState[q.id].s="active"}return ok}
var _nhip=truyenNhip;truyenNhip=function(){
 coDat();_nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<SO.length;i++){var q=SO[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(nhanMoi(q))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};

// gặp Thái Văn Cơ là xong ngay, hai thầy trò nói chuyện bằng bong bóng
var _gapNv=openNpc;openNpc=function(n,nut){_gapNv(n,nut);if(nut||n.id!==CO)return;SO.forEach(function(q){if(q.giver===CO&&questStatus(q.id)==="ready"){closeDialog();if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])})}})};

// ----- 4. Cảnh truyện -----
var THON=HT["6"]||TR_GOC["3"],CHAY=HT["2"]||TR_GOC["2"],LANG=TR_GOC["7"],DUONG=TR_GOC["8"];
CANH_TRUYEN.bia=[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",CHAY],["","Những cái tên xếp hàng dài. Tay cô lần xuống từng dòng, như lần theo dây đàn."],["","Dòng cuối cùng khắc: {ten}, nhạc sư."],[TU,"Thợ khắc nhầm thôi. Phải là khắc nhầm. Cô nương đang đứng sờ sờ ở đây mà."],["ha","Khắc nhầm thật. Phải là “đệ nhất nhạc sư”."],["","Cô nói rất nhẹ. Bàn tay đặt trên bia thì không nhấc lên nữa."]];
CANH_TRUYEN.lat=[[LB,"Lão không giỏi nghe đàn. Nhưng đêm ấy lão nghe được. Từ Lạc Dương vọng tới tận cửa lăng.",THON],[LB,"Cô nương đàn cho dân chạy ra khỏi thành. Khi người cuối cùng ra được, kích của Lữ Bố hạ xuống. Dây thứ bảy đứt.",CHAY],["ha","Ta nhớ. Ta chỉ không nhớ là sau đó mình có đứng dậy."],[LB,"Không. Cô nương không đứng dậy."],[LB,"Tiếng dây ấy không tắt. Nó đi xuống đất, tới Tần Lăng, và những người ngủ dưới đó mở mắt.",LANG],["ha","Là ta đánh thức họ."],["","Cô gảy thử dây thứ bảy. Lưu Bá không nghe thấy gì. Nhưng trong căn phòng trống, có người ngồi xuống.",HT.lat],["","Một người lính. Một cụ già. Một đứa trẻ. Từng người một, ngồi quanh cây đàn, im lặng nghe."],[LB,"Dây ấy chỉ người chết mới nghe. Lão giữ cô nương lại bằng ngọn đèn này, nên cô nương ở giữa hai bên. Chỉ cô nương mới đàn cho họ được."],["ha","Bao năm ta chê thiên hạ không ai biết nghe. Hóa ra người nghe ta vẫn ngồi đây."]];
CANH_TRUYEN.ket=[["","Đèn sắp cạn dầu. Lưu Bá không châm thêm nữa.",THON],[LB,"Tám nghìn người dưới lăng. Đọc tên thì họ thôi đánh, mà vẫn không ngủ được."],["ha","Vậy để ta. Ta đánh thức họ thì ta ru họ ngủ."],["mun","Mun đi với! Mun nằm im, không kêu đâu."],["","Cô ngồi xuống bậc đá giữa lăng, đặt đàn lên gối. Lần đầu tiên, cô không hỏi người nghe có xứng hay không.",HT.ket],["","Khúc ru của sư phụ, đoạn đầu rất chậm. Một bộ giáp hạ giáo, tựa đầu vào vai người bên cạnh."],["thong_soai","Ngày trước, mẹ ta cũng hát thế này. …Tên ta, ta nhớ ra rồi."],["","Tới nốt cuối, cô gảy dây thứ bảy. Lần này nó vang thật, trong và ấm, vọng lên tận mặt đất."],[LB,"Lão nghe thấy rồi! {ten} à, lão nghe thấy dây thứ bảy rồi!",THON],["","Ngọn đèn đã tắt từ lúc nào. Cô vẫn ngồi đó, tay còn đặt trên dây."],["mun","Có mùi người! Mà tay cô nương ấm rồi kìa."],["npc_thai_van_co","Đoạn đầu con đàn chậm đúng như thầy dặn."],["ha","Con thấy… chậm cũng hay."],[LB,"Loạn thế chưa hết đâu. Nhưng sáng mai, A Phúc xin gõ mõ đệm cho cô nương một bài."],["ha","Một bài thôi đấy.",DUONG]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["ha","Chuông của cô lệch nửa cung."],["co_gai","…Người chết khen chuông này kêu hay lắm đấy."],["","Cô gái đeo chuông bạc cười, rồi biến mất trong sương."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["ha","Chuông của cô, hôm nay đúng cung rồi."],["co_gai","Ta nhờ người chỉnh lại đấy. Vì có kẻ khó tính chê."]]);

// ----- 5. Trailer: sáu tranh -----
var i;for(i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)if(HT[i])TR_ANH[i]=HT[i];
var _st=mk("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:24%;top:27%;width:min(460px,36vw)}}@media (orientation:portrait){#mdLogo{top:57%;width:min(420px,74vw)}}";document.head.appendChild(_st); // ngang: khoảng trời trống bên trái; dọc: dưới khuôn mặt
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Vua chúa Lạc Dương chờ cả tháng, chỉ để nghe ta gảy một khúc.",[.5,.3,1.14],[.5,.36,1.02],[.42,.55],"vang"],
 ["Đêm ấy thành cháy. Khói dày đến mức không ai còn thấy đường ra.",[.5,.35,1.04],[.5,.7,1.2],[.42,.54],"lua"],
 ["Ta ở lại. Ai muốn sống thì cứ đi theo tiếng đàn.",[.5,.5,1.16],[.5,.46,1.03],[.4,.56],"lua"],
 ["Lữ Bố bảo ta dừng tay. Ta chưa từng bỏ dở khúc nào vì một kẻ không biết nghe.",[.4,.5,1.12],[.6,.46,1.08],[.38,.62],"lua"],
 ["Giờ ta đàn cho kẻ thù nghe. Một lần là đủ.",[.46,.5,1.03],[.54,.48,1.16],[.4,.58],"bui"],
 ["Dây thứ bảy đứt từ đêm ấy. Vậy mà đêm nào ta cũng nghe nó ngân.",[.62,.3,1.14],[.5,.4,1.02],[.58,.64],"bui"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){g.fillStyle="#120c12";g.fillRect(0,0,w,h)}})});

// ----- 6. Trận mở màn: đêm Lạc Dương, dân chạy theo tiếng đàn ra cổng tây -----
var D={ds:[],qua:0,hen:0},CONG=172,DU=40,DAN=["npc_hoa_nuong","npc_a_phuc","npc_do_lao","npc_luc_an","npc_tuan_du"],BONG={};
function dan(g,i,x,y,cao,f){var q0=NPC_ANH[DAN[i]],q=q0&&q0.m[0],c=BONG[i];if(!c&&q0&&qdCo(q0.img)){c=BONG[i]=document.createElement("canvas");c.width=q[2];c.height=q[3];var h=c.getContext("2d");h.drawImage(q0.img,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);h.globalCompositeOperation="source-atop";h.fillStyle="#3a2230b0";h.fillRect(0,0,q[2],q[3])}if(!c)return;var k=cao/q[3];g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(c,-q[2]*k/2,-cao,q[2]*k,cao);g.restore()}
function cong(g,x,y,cao){var v=DT_VAT.cong;if(!qdCo(v.img))return;var k=cao/v.h,w=v.w*k;g.save();g.imageSmoothingQuality="high";g.drawImage(v.img,x-w/2,y-cao,w,cao);
 var bw=w*.4,bh=cao*.105,by=y-cao*.755;g.fillStyle="#2a1109";g.fillRect(x-bw/2-cao*.012,by-cao*.012,bw+cao*.024,bh+cao*.024);g.fillStyle="#3a2a52";g.fillRect(x-bw/2,by,bw,bh);g.strokeStyle="#d9dfec";g.lineWidth=Math.max(1,cao*.006);g.strokeRect(x-bw/2+cao*.008,by+cao*.008,bw-cao*.016,bh-cao*.016);
 g.fillStyle="#eef3fb";g.font="700 "+cao*.062+"px Grenze,'Be Vietnam Pro',serif";g.textAlign="center";g.textBaseline="middle";g.fillText("TÂY MÔN",x,by+bh*.54);g.restore()}
var _vao=mdTranVao;mdTranVao=function(){D={ds:[],qua:0,hen:0};_vao();player.x=300;player.face=1;showBossNotice("LẠC DƯƠNG · ĐÀN CHO DÂN TÌM ĐƯỜNG RA CỔNG TÂY");ten()};
function ten(){el("mapName").textContent="TÂY MÔN · DÂN THOÁT KHỎI THÀNH "+D.qua+"/"+DU}
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;_tick(dt);if(!pb)return;
 D.nghe=Math.max(0,(D.nghe||0)-dt);if(player.atk>0||player.skillCast)D.nghe=1.2; // còn tiếng đàn thì dân chạy nhanh, đàn im thì họ mò mẫm
 if(b<4&&D.qua+D.ds.length<DU){D.hen-=dt*(D.nghe>0?1:.45);if(D.hen<=0){D.hen=.5+Math.random()*.45;D.ds.push({x:1040+Math.random()*60,i:Math.floor(Math.random()*5),v:120+Math.random()*50,t:Math.random()*6})}}
 if(pb.buoc>=4&&D.ds.length+D.qua<DU)D.qua=DU-D.ds.length;
 for(var i=D.ds.length-1;i>=0;i--){var p=D.ds[i],v=pb.buoc>=4?3:D.nghe>0?1.15:.35;p.t+=dt*v;p.x-=p.v*dt*v;if(p.x<CONG){D.ds.splice(i,1);D.qua++}}ten();
 if(b===0&&pb.buoc===1)mobs.forEach(function(m){if(m.x<620)m.x+=240;if(m.px!==undefined)m.px=m.x}); // chừa khoảng trống cho người đánh xa
 if(b===0&&pb.buoc===1)mdGoi((CAM_UNG?"Giữ nút ĐÁNH để gảy đàn":"Giữ phím J để gảy đàn, A và D để di chuyển")+". Dân nghe tiếng đàn mà chạy ra cổng","attack");
 if(b===2&&pb.buoc===3)mdGoi((CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né")+". Đừng để tiếng đàn dứt!","dodge");
 if(b===3&&pb.buoc===4)mdGoi("Người cuối cùng đã ra khỏi thành.");
 if(b===4&&pb.buoc===5)mdGoi("Dây thứ bảy đứt.");
};
var _tren=veHkTren;veHkTren=function(base){
 if(pb&&pb.moMan){ctx.save();ctx.translate(0,base-420);cong(ctx,CONG,421,250);D.ds.forEach(function(p){dan(ctx,p.i,p.x,420-Math.abs(Math.sin(p.t*9))*4,74,-1)});ctx.restore()}
 _tren(base)};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu("Bốn mươi người theo tiếng đàn ra được cổng tây. "+mdTenHien()+" thì gục xuống trên cây đàn. Dân Bình An Thôn vớt được cô bên bờ sông: công lực mất hết, đàn còn sáu dây. Vậy mà đêm nào cô cũng nghe đủ bảy.")};
window.HA_THU.SO=SO;
})()}
/*HUYEN_AM_HET*/
