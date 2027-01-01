/*DUONG_VU_BAT_DAU*/
// =====================================================================
// GÓI v6.46 — ĐƯỜNG VŨ (nhân vật 7)
// DVG nằm ở đầu tệp mã cạnh TM, VA. Phần A mọi nhân vật đều chạy; phần B chỉ chạy khi chơi Đường Vũ.
// =====================================================================
var DVA={"nv":{"u":"@@anh/DVA/nv_u.webp@@","m":{"nhay1":[0,0,216,316],"bv2":[218,0,127,314],"bv3":[347,0,218,309],"hh5":[567,0,108,305],"bv5":[677,0,111,305],"dung2":[790,0,104,302],"bv1":[896,0,122,302],"nhay2":[1020,0,173,302],"dung0":[1195,0,104,301],"dung1":[1301,0,104,301],"don0":[1407,0,107,301],"hh2":[1516,0,109,301],"dung3":[1627,0,104,300],"qt3":[1733,0,119,299],"qt4":[0,318,196,299],"guc0":[198,318,183,299],"kt0":[383,318,151,298],"hh3":[536,318,157,297],"bv0":[695,318,108,294],"kt5":[805,318,172,293],"hh4":[979,318,184,292],"bv4":[1165,318,223,291],"ph0":[1390,318,164,290],"cq4":[1556,318,168,289],"ph1":[1726,318,183,288],"dau1":[0,619,180,288],"chay2":[182,619,155,287],"don1":[339,619,170,287],"ph4":[511,619,197,287],"dau0":[710,619,172,286],"chay0":[884,619,159,283],"chay1":[1045,619,145,282],"chay4":[1192,619,141,281],"chay5":[1335,619,158,281],"ph2":[1495,619,201,281],"chay3":[1698,619,162,279],"don2":[0,909,160,279],"cq0":[162,909,156,278],"cq2":[320,909,197,278],"qt5":[519,909,184,277],"don4":[705,909,181,276],"kt1":[888,909,194,274],"nhay0":[1084,909,187,274],"don3":[1273,909,172,271],"hh1":[1447,909,181,271],"kt3":[1630,909,159,268],"qt0":[0,1190,171,268],"qt2":[173,1190,201,263],"kt2":[376,1190,191,261],"ph5":[569,1190,165,259],"qt1":[736,1190,204,259],"cq5":[942,1190,251,258],"don5":[1195,1190,220,250],"guc1":[1417,1190,193,249],"ph3":[1612,1190,224,237],"guc2":[0,1460,155,228],"guc3":[157,1460,281,218],"hh0":[440,1460,160,204],"nhay3":[602,1460,209,202],"kt4":[813,1460,254,193],"cq1":[1069,1460,151,192],"cq3":[1222,1460,200,186],"guc4":[1424,1460,379,114]}},"va":{"u":"@@anh/DVA/va_u.webp@@","m":{"nhay1":[0,0,101,130],"nhay3":[103,0,123,97],"bv0":[228,0,15,96],"nhay0":[245,0,128,94],"chay2":[375,0,104,93],"dung1":[481,0,71,87],"dung2":[554,0,72,87],"cq5":[628,0,56,87],"chay5":[686,0,103,84],"guc0":[791,0,85,83],"dung3":[878,0,72,81],"chay4":[0,132,104,79],"chay3":[106,132,87,78],"dau0":[195,132,89,78],"hh5":[286,132,65,75],"don0":[353,132,63,73],"kt3":[418,132,48,73],"dung0":[468,132,61,72],"chay0":[531,132,81,67],"chay1":[614,132,85,64],"dau1":[701,132,81,64],"cq0":[784,132,85,63],"ph0":[871,132,81,61],"cq4":[954,132,52,60],"hh2":[0,213,43,59],"hh3":[45,213,106,52],"guc2":[153,213,13,50],"kt0":[168,213,115,48],"ph5":[285,213,96,46],"qt0":[383,213,45,46],"ph2":[430,213,37,41],"kt2":[469,213,104,39],"kt5":[575,213,33,39],"don3":[610,213,100,36],"nhay2":[712,213,11,35],"qt1":[725,213,109,33],"don2":[836,213,25,31],"bv5":[863,213,7,30],"cq3":[872,213,133,28],"kt1":[0,274,105,27],"cq2":[107,274,33,27],"kt4":[142,274,7,22],"don4":[151,274,39,21],"hh1":[192,274,73,21],"ph4":[267,274,5,17],"guc1":[274,274,10,17],"ph1":[286,274,46,15],"hh4":[334,274,57,14],"hh0":[393,274,98,12],"don1":[493,274,33,7],"don5":[528,274,35,6],"ph3":[565,274,2,4],"bv1":[569,274,6,3],"cq1":[577,274,2,2],"qt2":[581,274,1,1]}},"du":{"u":"@@anh/DVA/du_u.webp@@","m":{"m12":[0,0,420,525],"m11":[422,0,420,524],"m10":[844,0,420,523],"m04":[0,527,420,437],"m03":[422,527,420,435],"m05":[844,527,420,435],"m02":[0,966,420,434],"m01":[422,966,420,426],"m00":[844,966,420,404],"m07":[0,1402,420,368],"m06":[422,1402,420,367],"m08":[844,1402,420,366],"m09":[0,1772,420,366],"c06":[422,1772,520,73],"c08":[944,1772,520,70],"c09":[0,2140,520,70],"c07":[522,2140,520,69],"c00":[1044,2140,520,68],"c01":[0,2212,520,68],"c03":[522,2212,520,68],"c05":[1044,2212,520,68],"c02":[0,2282,520,67],"c04":[522,2282,520,67],"c10":[1044,2282,520,62],"c11":[0,2351,520,62],"c12":[522,2351,520,62]}},"fx":{"u":"@@anh/DVA/fx_u.webp@@","m":{"ph4":[0,0,288,287],"kt0":[290,0,218,283],"tl1":[510,0,282,282],"bv3":[794,0,266,279],"tl2":[1062,0,278,279],"di0":[1342,0,302,278],"bv4":[0,289,268,277],"kt1":[270,289,162,276],"kt2":[434,289,184,276],"kt3":[620,289,242,276],"kt4":[864,289,225,276],"tl0":[1091,289,277,275],"tl4":[1370,289,274,272],"qt0":[0,568,274,269],"ph5":[276,568,269,268],"hh4":[547,568,196,265],"tl3":[745,568,253,265],"kt5":[1000,568,194,257],"di3":[1196,568,267,254],"qt1":[1465,568,266,254],"pl4":[0,839,270,253],"pl1":[272,839,312,242],"pl5":[586,839,238,242],"ph1":[826,839,216,239],"pl2":[1044,839,218,237],"tl5":[1264,839,247,232],"bv2":[1513,839,298,230],"dv1":[0,1094,270,229],"km4":[272,1094,208,227],"hh0":[482,1094,262,227],"ph3":[746,1094,224,224],"km3":[972,1094,126,222],"cq4":[1100,1094,253,222],"ph2":[1355,1094,189,221],"cq3":[1546,1094,280,216],"dv2":[0,1325,262,215],"di4":[264,1325,283,210],"di5":[549,1325,243,206],"qt4":[794,1325,302,206],"dv5":[1098,1325,228,203],"bv0":[1328,1325,293,202],"bv1":[0,1542,286,202],"hh3":[288,1542,216,201],"km2":[506,1542,232,200],"cq2":[740,1542,164,199],"qt2":[906,1542,211,193],"py1":[1119,1542,281,188],"vt4":[1402,1542,182,187],"di2":[0,1746,313,184],"cq5":[315,1746,246,184],"vt5":[563,1746,176,181],"qt3":[741,1746,257,174],"hh5":[1000,1746,153,168],"py2":[1155,1746,257,166],"pl0":[1414,1746,204,164],"py4":[1620,1746,222,161],"py3":[0,1932,271,160],"km1":[273,1932,242,159],"cq1":[517,1932,293,158],"vt2":[812,1932,239,147],"qt5":[1053,1932,250,145],"vt3":[1305,1932,138,142],"dv3":[1445,1932,178,141],"hh1":[0,2094,281,139],"di1":[283,2094,309,138],"bv5":[594,2094,278,133],"ph0":[874,2094,217,128],"py0":[1093,2094,230,123],"cq0":[1325,2094,214,122],"vt0":[1541,2094,146,113],"hh2":[0,2235,288,109],"pl3":[290,2235,262,99],"py5":[554,2235,206,95],"km0":[762,2235,238,80],"vt1":[1002,2235,255,74],"dv0":[1259,2235,254,62],"km5":[1515,2235,248,55],"dv4":[0,2346,256,54]},"o":{"vt0":[85.6,111.2],"vt1":[44.0,129.6],"vt2":[60.0,92.8],"vt3":[96.8,96.0],"vt4":[84.0,76.8],"vt5":[74.4,72.8],"km0":[48.8,119.2],"km1":[49.6,88.8],"km2":[54.4,72.8],"km3":[104.0,62.4],"km4":[63.2,61.6],"km5":[42.4,139.2],"ph0":[67.2,103.2],"ph1":[80.8,47.2],"ph2":[90.4,58.4],"ph3":[54.4,54.4],"ph4":[22.4,23.2],"ph5":[32.0,32.8],"di0":[5.6,28.0],"di1":[-1.6,100.0],"di2":[-1.6,76.0],"di3":[53.6,41.6],"di4":[24.8,80.8],"di5":[42.4,80.8],"hh0":[33.6,53.6],"hh1":[20.8,100.8],"hh2":[25.6,113.6],"hh3":[45.6,64.8],"hh4":[65.6,31.2],"hh5":[92.8,82.4],"kt0":[80.8,28.0],"kt1":[88.0,29.6],"kt2":[73.6,29.6],"kt3":[74.4,29.6],"kt4":[84.8,29.6],"kt5":[72.8,36.0],"py0":[30.4,149.6],"py1":[26.4,79.2],"py2":[32.0,85.6],"py3":[29.6,88.0],"py4":[33.6,68.8],"py5":[58.4,168.8],"dv0":[37.6,224.8],"dv1":[29.6,58.4],"dv2":[32.8,84.8],"dv3":[136.8,97.6],"dv4":[32.0,140.8],"dv5":[19.2,65.6],"pl0":[64.8,124.0],"pl1":[5.6,61.6],"pl2":[53.6,47.2],"pl3":[46.4,181.6],"pl4":[32.8,39.2],"pl5":[41.6,52.0],"bv0":[20.0,71.2],"bv1":[27.2,71.2],"bv2":[14.4,71.2],"bv3":[33.6,22.4],"bv4":[32.0,24.8],"bv5":[22.4,172.8],"qt0":[29.6,36.0],"qt1":[33.6,40.8],"qt2":[61.6,75.2],"qt3":[24.8,80.0],"qt4":[13.6,64.8],"qt5":[27.2,92.0],"tl0":[28.0,31.2],"tl1":[24.8,27.2],"tl2":[27.2,28.8],"tl3":[40.0,36.0],"tl4":[29.6,31.2],"tl5":[42.4,50.4],"cq0":[61.6,130.4],"cq1":[20.0,124.0],"cq2":[92.0,68.8],"cq3":[30.4,64.0],"cq4":[26.4,57.6],"cq5":[38.4,96.0]}},"nvm":{"dung0":[47.8,300.9,-49.7,-162.8,58.6,-37.2,17.8,0,-27.4,-138.8],"dung1":[48.0,300.9,-49.8,-162.9,58.8,-37.2,17.8,0,-38.0,-153.9],"dung2":[47.8,302.2,-50.0,-162.9,58.9,-37.0,17.8,0,-38.7,-153.9],"dung3":[47.6,300.0,-49.4,-162.8,58.9,-37.2,17.8,0,-38.5,-147.8],"chay0":[90.1,283.3,-72.1,-164.9,68.9,-62.7,19.6,0,-56.7,-158.0],"chay1":[78.5,281.8,-72.1,-163.7,68.9,-62.4,19.6,0,-56.5,-151.9],"chay2":[83.3,287.1,-75.5,-175.7,57.5,-65.7,19.6,0,-60.5,-167.8],"chay3":[92.4,279.5,-71.2,-163.2,69.4,-61.6,19.6,0,-55.2,-156.5],"chay4":[77.5,281.0,-73.1,-164.1,68.6,-66.5,19.6,0,-57,-157.2],"chay5":[87.5,281.0,-76.3,-170.6,55.8,-64.9,19.0,0,-61.7,-158.0],"don0":[49.0,300.8,-51.3,-162.9,60.1,-37.9,18.3,0,-28.6,-139.4],"don1":[59.1,287.5,204.1,-230.9,77.1,-226.6,14.2,0,76.4,-229.5],"don2":[79.5,278.9,36.0,-145.4,125.3,-251.9,16.2,0,34.9,-173.9],"don3":[85.4,271.0,-43.0,-149.4,111.2,-187.4,17.9,0,-44.6,-178.6],"don4":[99.1,275.7,154.1,-94.3,26.9,-154.0,15.1,0,22.3,-159.0],"don5":[92.0,249.9,210.3,-200.8,90.4,-191.1,14.3,0,89.7,-195.8],"ph0":[81.5,289.5,-52.6,-187.4,88.7,-280.6,20.8,0,-48.4,-248.4],"ph1":[91.1,287.9,189.6,-244.6,36.3,-214.3,19.1,0,32.3,-221.8],"ph2":[94.0,281.5,-43.7,-160.3,-153.7,-66.2,17.8,0,-74.6,-165.3],"ph3":[85.9,237.1,-54.3,-172.7,-148.0,-152.5,15.0,0,-54.4,-174.2],"ph4":[103.2,287.1,-98.8,-147.5,-82.2,-305.6,18.1,0,-96.8,-187.9],"ph5":[82.3,258.9,-38.8,-130.8,118.4,-186.8,20.7,0,-41.9,-172.6],"hh0":[77.4,204.0,-24.3,-158.0,148.4,-163.6,17.8,0,-25.8,-165.3],"hh1":[92.3,271.0,-20.5,-204.1,118.9,-219.9,18.7,0,-21.4,-216.1],"hh2":[50.4,300.8,8.0,-200.8,-70.9,-315.7,18.6,0,-31.9,-257.3],"hh3":[74.2,296.8,-42.0,-162.3,108.9,-216.0,17.6,0,-41.9,-208.1],"hh4":[86.3,291.9,41.8,-193.1,168.3,-213.9,149.9,1,38.7,-203.2],"hh5":[49.6,304.8,-51.9,-164.6,60.6,-38.5,18.3,0,-30.2,-141.9],"kt0":[70.0,298.3,-38.5,-171.4,120.2,-235.4,20.5,0,-43.5,-213.0],"kt1":[96.5,274.3,-40.9,-170.9,121.9,-199.2,154.8,1,-48.5,-190.6],"kt2":[94.9,261.0,-49.5,-174.6,115.4,-226.0,153.7,1,-53.5,-208.8],"kt3":[19.9,267.7,89.8,-168.6,176.2,-298.3,147.1,1,86.2,-236.2],"kt4":[82.9,193.1,42.9,-136.7,37.4,-279.2,161.7,1,39.0,-177.3],"kt5":[97.0,293.4,-69.5,-168.9,-170.0,-51.5,19.5,0,-96.1,-173.2],"cq0":[77.8,278.3,89.1,-189.4,-46.5,-288.0,18.6,0,-11.2,-259.9],"cq1":[63.8,191.7,13.3,-203.8,-70.9,-54.9,19.8,0,1.2,-158.8],"cq2":[108.3,278.3,54.5,-144.4,175.4,-242.6,18.4,0,52.9,-170.1],"cq3":[99.5,186.1,53.7,-77.4,-100.3,-99.9,17.5,0,-77.8,-102.7],"cq4":[73.0,288.8,-78.2,-154.4,29.1,-27.5,18.4,0,-55.3,-128.3],"cq5":[134.0,258.3,-111.3,-168.1,-23.1,-29.8,18.0,0,-98.7,-155.6],"bv0":[50.6,294.5,29.0,-190.5,29.3,-344.2,25.8,0,18.4,-284.4],"bv1":[41.7,302.1,74.3,-271.2,65.7,-384.5,143.5,1,70.6,-287.2],"bv2":[52.0,313.8],"bv3":[107.2,309.2],"bv4":[89.7,290.8],"bv5":[50.6,304.6,36.5,-209.5,27.6,-356.8,163.1,1,33.1,-235.6],"qt0":[100.1,268.3,10.5,-169.2,110.8,-270.8,143.3,1,6.7,-210.6],"qt1":[101.7,258.8,-52.8,-162.9,110.4,-135.5,20.3,0,-40.0,-165.4],"qt2":[115.6,262.8,66.6,-210.4,171.0,-217.3,18.4,0,65.7,-211.3],"qt3":[50.7,299.2,86.2,-172.7,62.7,-12.6,20.8,0],"qt4":[93.8,299.2,86.2,-172.7,62.7,-12.6,20.8,0],"qt5":[91.4,277.0,86.2,-172.7,62.7,-12.6,20.8,0],"nhay0":[100.9,273.9,-103.1,-147.4,48.6,-42.4,22.4,0,-83.5,-138.3],"nhay1":[107.8,315.7,-114.1,-211.8,-4.6,-66.8,20.5,0,-100.9,-195.7],"nhay2":[86.7,301.9,-44.1,-225.9,-56.7,-373.7,169.0,1,-49.7,-256.1],"nhay3":[117.4,201.7,-109.1,-111.0,36.7,3.3,22.3,0,-90.4,-101.7],"dau0":[85.8,286.4,-64.6,-156.4,81.3,-278.2,19.7,0,-50.6,-244.7],"dau1":[95.2,287.8,-105.8,-155.0,27.3,-54.0,18.8,0,-91.9,-144.4],"guc0":[84.5,299.2,-94.2,-152.8,34.6,-30.5,18.8,0,-80.4,-144.2],"guc1":[100.3,248.6,80.5,-175.7,80.0,-0.8,21.6,0,75.4,-176.5],"guc2":[81.2,227.9,38.4,-169.7,106.3,-14.7,21.2,0,35.6,-171.5],"guc3":[140.5,218.0,141.3,-30.7,-35.2,29.1,21.7,0],"guc4":[189.4,114.4,188.7,-27.6,-4.7,22.6,22.9,0]},"gt":{"c00":33.5,"c01":33.5,"c02":33.5,"c03":33.5,"c04":33.5,"c05":33.9,"m00":210.0,"m01":210.0,"m02":210.0,"m03":210.0,"m04":209.4,"m05":210.0,"c06":35.6,"c07":34.1,"c08":34.1,"c09":34.3,"m06":209.0,"m07":209.0,"m08":209.0,"m09":209.0,"c10":30.5,"c11":31.0,"c12":30.7,"m10":208.9,"m11":209.4,"m12":210.0},"i":{"mat":"@@anh/DVA/i_mat.webp@@","ph":"@@anh/DVA/i_ph.webp@@","b0":"@@anh/DVA/i_b0.webp@@","tn":"@@anh/DVA/i_tn.webp@@","di":"@@anh/DVA/i_di.webp@@","bv":"@@anh/DVA/i_bv.webp@@","b1":"@@anh/DVA/i_b1.webp@@","hh":"@@anh/DVA/i_hh.webp@@","kt":"@@anh/DVA/i_kt.webp@@","py":"@@anh/DVA/i_py.webp@@","qt":"@@anh/DVA/i_qt.webp@@","dv":"@@anh/DVA/i_dv.webp@@","b2":"@@anh/DVA/i_b2.webp@@","ln":"@@anh/DVA/i_ln.webp@@","pl":"@@anh/DVA/i_pl.webp@@","tl":"@@anh/DVA/i_tl.webp@@","d00":"@@anh/DVA/i_d00.webp@@","d01":"@@anh/DVA/i_d01.webp@@","d02":"@@anh/DVA/i_d02.webp@@","d03":"@@anh/DVA/i_d03.webp@@","d04":"@@anh/DVA/i_d04.webp@@","d05":"@@anh/DVA/i_d05.webp@@","d06":"@@anh/DVA/i_d06.webp@@","d07":"@@anh/DVA/i_d07.webp@@","d08":"@@anh/DVA/i_d08.webp@@","d09":"@@anh/DVA/i_d09.webp@@","d10":"@@anh/DVA/i_d10.webp@@","d11":"@@anh/DVA/i_d11.webp@@","d12":"@@anh/DVA/i_d12.webp@@"}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề: ghép miếng vá, cây dù và thân từ các tấm hình lớn lúc cần -----
SKIN_NHO.dv=DVA.i.mat;
HERO_SKIN.dv=(function(){var q=.62;return {q:q,cw:260,ch:226,chanX:124,chanY:204,cao:300*q*82/90,src:DVA.nv.u}})();
var DV_LUOI={idle:["dung0","dung1","dung2","dung3"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don2","don1","don3","don3","don4","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["ph0","ph1","ph2","kt0","kt1","kt2"]};
// DVA.nvm[k] = [neo x, neo y trong ảnh, cán x,y, mũi x,y, bề ngang tán, mở hay cụp, miếng vá x,y], px của tấm gốc (người cao 300), tính từ bàn chân.
// Thứ tự vẽ: miếng vá, dù, thân. Chỗ dù nằm trước thân đã khoét sẵn trong ảnh thân
function dvVeNguoi(c,nv,du,va,k,g){var q=DVA.nv.m[k],m=DVA.nvm[k],v=DVA.va.m[k],n=m.length,w,s,dx,dy;if(v)c.drawImage(va,v[0],v[1],v[2],v[3],m[n-2],m[n-1],v[2],v[3]);
 if(n>=8){w=DVA.du.m[(m[7]?"m":"c")+g];dx=m[4]-m[2];dy=m[5]-m[3];c.save();c.translate(m[4],m[5]);
  if(m[7]){s=156/w[2];c.rotate(Math.atan2(dy,dx)+Math.PI/2);c.scale(s,s);c.drawImage(du,w[0],w[1],w[2],w[3],-DVA.gt["m"+g],0,w[2],w[3])}
  else{s=168/w[2];c.rotate(Math.atan2(dy,dx));c.scale(s,s*(dx<0?-1:1));c.drawImage(du,w[0],w[1],w[2],w[3],-w[2],-DVA.gt["c"+g],w[2],w[3])}c.restore()}
 c.drawImage(nv,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2],q[3])}
(function(){var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="dv")return _skinNap(ma);var s=HERO_SKIN.dv,o=skinSan.dv;if(!o)o=skinSan.dv={anh:null,tai:newImg(s.src),du:newImg(DVA.du.u),va:newImg(DVA.va.u),s:s,S:s};
 if(!o.anh&&qdCo(o.tai)&&qdCo(o.du)&&qdCo(o.va)){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(DV_LUOI).forEach(function(h){DV_LUOI[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);dvVeNguoi(g,o.tai,o.du,o.va,k,"00");g.restore()})});o.anh=c;o.tai=o.du=o.va=null}
 return o.anh?o:null}})();

// ----- B. ĐƯỜNG VŨ -----
if(DVG){(function(){
// Số để chỉnh. dex: chí mạng mỗi điểm DEX · am: Ám Thủ [sát thương, chí mạng] mỗi cấp · xao: Xảo Thủ [nội lực, nội lực mỗi giây] mỗi cấp · quet: phần sát thương kim bay về gây cho quái trên đường
// dong: từ mục tiêu thứ ba của mỗi đòn chỉ chịu một phần
var C={cong:1,dex:.0015,am:[.05,.02],cot:.06,xao:[8,.5],thuong:.8,lan:[1,1,1.35],tamThuong:270,giu:10,toiDa:9,datGiu:8,quet:.35,khien:[.15,.02],tra:.65,mpDon:1,dong:[4,.7],xuyenKhien:.5,quai:1,mau:1,nham:.25};
var S={ten:[],dat:[],may:[],a:null,don:null,n:0,hu:[],sau:[],bong:[],hat:[],day:[],pose:"dung0",gio:0,khienT:9,khienDau:9,doH:1,toi:0,nhanT:-9};
var K=88/300,ANH={},MUC=null,muc="#10141a",bac="#f4f7fa",bang="#bfddf0";
["nv","va","du","fx"].forEach(function(k){ANH[k]=newImg(DVA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function nguc(){return chan()-53}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function tran(){return !!(pb&&pb.moMan)}

// ----- 1. Kỹ năng -----
skillBranches.length=0;skillBranches.push({id:"cham",name:"CHÂM",note:"Ghim kim lên quái",color:"#e8f1f8"},{id:"tan",name:"TÁN",note:"Thu kim, đỡ đòn, lướt",color:"#7fc0e6"},{id:"coquan",name:"CƠ QUAN",note:"Bẫy, nỏ, bom",color:"#d9bd84"});
skillDefs.length=0;[
 {id:"dvPhi",ic:"ph",branch:"cham",name:"Phi Hoa Châm",icon:"🌸",kind:"active",mobile:false,req:1,step:2,max:5,mp:8,cd:3.2,dur:.32,impact:.01,range:330,mult:h(.4,.05),effect:function(r){return "Quạt 5 cây kim bay 330px, mỗi kim "+pct(this.mult(r))+" sát thương. Mỗi quái dính nhiều nhất 3 kim."}},
 {id:"dvAm",ic:"b0",branch:"cham",name:"Ám Thủ",icon:"🖐️",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(C.am[0]*r)+" mọi sát thương, +"+pct(C.am[1]*r)+" chí mạng."}},
 {id:"dvThien",ic:"tn",branch:"cham",name:"Thiên Nữ Tán Hoa",icon:"🌼",kind:"active",req:8,step:2,max:5,mp:18,cd:9,dur:.5,impact:.01,range:205,mult:h(.5,.06),effect:function(r){return "Xoay người tung kim quanh 205px, mỗi quái dính 3 kim, mỗi kim "+pct(this.mult(r))+" sát thương."}},
 {id:"dvDinh",ic:"di",branch:"cham",name:"Thấu Cốt Đinh",icon:"📌",kind:"active",req:14,step:2,max:5,mp:16,cd:10,dur:.56,impact:.01,range:460,mult:h(2.15,.25),effect:function(r){return "Một chiếc đinh lớn "+pct(this.mult(r))+" sát thương, tính bằng 4 kim, đóng quái đứng yên 1,5 giây. Boss chỉ bị đánh chậm lại."}},
 {id:"dvBao",ic:"bv",branch:"cham",name:"Bão Vũ Lê Hoa",icon:"🌧️",kind:"active",ult:true,req:35,step:8,max:3,mp:45,cd:50,dur:2.2,impact:.01,range:330,mult:h(.85,.15),effect:function(r){return "TUYỆT KỸ · Tung dù lên trời, mưa kim 10 đợt trong vùng 250px, mỗi đợt "+pct(this.mult(r))+" sát thương và ghim 1 kim."}},
 {id:"dvCot",ic:"b1",branch:"tan",name:"Huyền Thiết Cốt",icon:"🛡️",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(C.cot*r)+" HP tối đa."}},
 {id:"dvHoi",ic:"hh",branch:"tan",name:"Hồi Hoa",icon:"🌀",kind:"active",self:true,req:3,step:2,max:5,mp:8,cd:4,dur:.42,impact:.01,range:620,mult:h(.4,.05),effect:function(r){return "Rút mọi cây kim trong 620px bay về dù. Mỗi kim gây "+pct(this.mult(r))+" sát thương lên quái đang bị ghim, quái đứng trên đường kim bay về chịu "+pct(C.quet)+" của mức đó. Kim giữ trên quái 10 giây, nhiều nhất 9 cây."}},
 {id:"dvKhai",ic:"kt",branch:"tan",name:"Khai Tán",icon:"☂️",kind:"active",self:true,req:10,step:2,max:5,mp:20,cd:18,dur:.4,impact:.01,range:0,effect:function(r){return "Mở dù thành khiên bằng "+pct(C.khien[0]+C.khien[1]*r)+" HP tối đa trong 8 giây. Mỗi đòn đỡ được bắn trả 2 kim, mỗi kim "+pct(C.tra)+" sát thương."}},
 {id:"dvYen",ic:"py",branch:"tan",name:"Phi Yến",icon:"🐦",kind:"active",req:16,step:2,max:5,mp:14,cd:9,dur:.52,impact:.01,range:220,mult:h(1,.12),effect:function(r){return "Nương dù lướt 220px qua đầu quái, "+pct(this.mult(r))+" sát thương và ghim 1 kim. Đang lướt thì không trúng đòn."}},
 {id:"dvQuy",ic:"qt",branch:"tan",name:"Vạn Hoa Quy Tán",icon:"💮",kind:"active",ult:true,req:38,step:8,max:3,mp:40,cd:50,dur:1.74,impact:.01,range:560,mult:h(10.5,1.5),effect:function(r){return "TUYỆT KỸ · Thu kim khắp bản đồ, rồi dồn thành một phát bắn xuyên 560px, "+pct(this.mult(r))+" sát thương."}},
 {id:"dvVong",ic:"dv",branch:"coquan",name:"Địa Võng",icon:"🕸️",kind:"active",req:5,step:2,max:5,mp:16,cd:11,dur:.46,impact:.01,range:180,mult:h(1.4,.2),effect:function(r){return "Đặt bẫy trước mặt. Quái giẫm vào chịu "+pct(this.mult(r))+" sát thương và dính 2 kim. Bẫy nằm lại 25 giây."}},
 {id:"dvXao",ic:"b2",branch:"coquan",name:"Xảo Thủ",icon:"⚙️",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+C.xao[0]*r+" nội lực tối đa, +"+(C.xao[1]*r).toFixed(1)+" nội lực mỗi giây. Địa Võng đặt "+soBay(r)+" bẫy một lần."}},
 {id:"dvNo",ic:"ln",branch:"coquan",name:"Liên Nỗ",icon:"🏹",kind:"active",req:12,step:2,max:5,mp:20,cd:16,dur:.56,impact:.01,range:350,mult:h(.2,.03),effect:function(r){return "Dựng nỏ tự bắn 12 phát trong tầm 350px, mỗi phát "+pct(this.mult(r))+" sát thương, cứ 3 phát ghim 1 kim."}},
 {id:"dvLich",ic:"pl",branch:"coquan",name:"Phích Lịch Tử",icon:"💣",kind:"active",req:18,step:2,max:5,mp:20,cd:10,dur:.4,impact:.01,range:330,mult:h(2.15,.25),effect:function(r){return "Ném bom nổ quanh 128px, "+pct(this.mult(r))+" sát thương, kích nổ luôn mọi bẫy đang đặt."}},
 {id:"dvLa",ic:"tl",branch:"coquan",name:"Thiên La Địa Võng",icon:"🕷️",kind:"active",ult:true,req:42,step:8,max:3,mp:50,cd:55,dur:1.8,impact:.01,range:270,mult:h(1.45,.25),effect:function(r){return "TUYỆT KỸ · Lưới tơ thép trói quái 2 giây rồi cắt 5 lần, mỗi lần "+pct(this.mult(r))+" sát thương, ghim 3 kim. Boss chỉ bị đánh chậm lại."}}
].forEach(function(d){skillDefs.push(d)});
function soBay(r){return r<1?1:r<3?2:3}
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:DVA.i[d.ic]}});
skillById.scale=skillById.dvKhai;skillById.dash=skillById.dvYen;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:DVA.i.kt}); // tên cũ mà phần chung còn gọi
selectedSkill="dvPhi";KHIEN_LOP[0][1]="#cfe6f5";
[["dvThien","whirl"],["dvBao","wargod"],["dvKhai","scale"],["dvYen","dash"],["dvQuy","wargod"],["dvLich","dash"],["dvLa","roar"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
amThem(function(HIEU_AM){
function gio_(a,b,d,m){return [amLoc(d,function(t){return Math.max(200,a+b*t)},1.8,1,amGo(d)),m]}
function got(ds,n){return [amGay(ds,"tranh",n),.35]}
Object.assign(HIEU_AM,{dvKim:[.3,.05,.12,function(){return amTron([gio_(7200,-26000,.14,1)])}],dvKhoa:[.3,.05,.15,function(){return amTron([gio_(2400,-9000,.1,1),got([50],0)])}],
 kn_dvPhi:[.42,.08,.2,function(){return amTron([gio_(7600,-22000,.2,1),got([88,93],.03)])}],kn_dvDinh:[.46,.08,.25,function(){return amTron([gio_(4200,-11000,.26,1),got([45,57],.02)])}],kn_dvHoi:[.42,.08,.3,function(){return amTron([gio_(1400,14000,.34,1),got([81,86,93],.05)])}],
 kn_dvVong:[.36,.08,.2,function(){return amTron([gio_(1800,-6000,.14,1),got([48,55],.06)])}],kn_dvNo:[.4,.08,.25,function(){return amTron([gio_(1500,-4000,.2,1),got([43,50,55],.08)])}]})});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};

// ----- 2. Chỉ số: DEX cho công, STR trên đồ tính thành DEX -----
function dex(){return character.dex+equippedStat("str")}
// Mượn công thức chung: đổi tạm chỉ số gốc rồi trả lại, nên phần chung sửa công thức thì Đường Vũ theo cùng
function muon(doi,f){var c=character,g=[c.str,c.int,c.dex];try{doi(c);return f()}finally{c.str=g[0];c.int=g[1];c.dex=g[2]}}
var _ad=attackDamage;attackDamage=function(){return muon(function(c){c.str=5+(c.dex-5)*C.cong},_ad)};
var _sd=skillDamage;skillDamage=function(){return muon(function(c){c.int=0},_sd)};
var _cc=critChance;critChance=function(){return Math.min(.55,muon(function(c){c.dex=5+(dex()-5)*C.dex/.004},_cc)+C.am[1]*rank("dvAm"))};
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.am[0]*rank("dvAm"))};
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.thuong)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.thuong}; // danh tướng giữ nguyên sức
var _mh=maxHp;maxHp=function(){return Math.round(_mh()*(1+C.cot*rank("dvCot"))*C.mau)};
var _mm=maxMp;maxMp=function(){return _mm()+C.xao[0]*rank("dvXao")};
var _mr=mpRegen;mpRegen=function(){return _mr()+C.xao[1]*rank("dvXao")};
var _ms=moveSpeed;moveSpeed=function(){return muon(function(c){c.dex=Math.min(35,c.dex)},_ms)};
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="DEX"});
(function(){
 el("strVal").parentNode.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="DEX: tăng công, chí mạng, tốc chạy<br>VIT: tăng HP tối đa · INT: tăng nội lực";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","ĐƯỜNG VŨ");
})();
function themDex(){var v=+equippedStat("str").toFixed(1);return character.dex+(v?" (+"+v+")":"")}
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();el("dexVal").textContent=themDex()};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="DEX")d.lastChild.textContent=themDex()})};

// ----- 3. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc. o: tâm ô ở (x,y) · dat_: vạch đất trong ô nằm đúng mặt đất. S.sau vẽ sau lưng người, S.hu vẽ trước người -----
var VACH={km3:272,km4:272,di4:267,di5:267,py0:262,py5:244,dv0:253,dv1:256,dv2:262,pl0:273,pl1:273,pl2:273,pl3:273,pl4:273,pl5:273,bv5:276,cq0:247,cq1:250,cq2:260,cq3:266,cq4:266,cq5:262};
function ve_(c,k,x,y,s,a){if(!co(ANH.fx)||a<=0)return;var q=DVA.fx.m[k];c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],x,y,q[2]*s,q[3]*s);c.restore()}
function o(c,k,x,y,B,a){var f=DVA.fx.o[k],s=B/333;ve_(c,k,x-B/2+f[0]*s,y-B/2+f[1]*s,s,a)}
function dat_(c,k,x,y,B,a){var f=DVA.fx.o[k],s=B/333;ve_(c,k,x-B/2+f[0]*s,y+(f[1]-VACH[k])*s,s,a)}
function mo(k){return k>.6?(1-k)*2.5:1}
function kh(k,ds){return ds[Math.min(ds.length-1,Math.floor(k*ds.length))]}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:Math.random()<.35?muc:Math.random()<.6?bac:bang,g:420})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#7b6448":"#2c2219",g:760})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan()-caoBay(),m:huong(),k:k||1})}
function rung(n){shakePower=Math.max(shakePower,n)}
function chuTo(s,m){floatDamage(giua(),player.y-46,s,m||bang)}
function trongMan(x){return x>camera-140&&x<camera+W+140}

// ----- 4. Mục tiêu, sát thương, khống chế, kim ghim -----
function to_(t){return t.kind==="boss"||!!t.ref.laBoss}
function lon(t){return to_(t)||tinhAnh(t.ref)||!!t.ref.anTu}
function lechY(t,y){var c=Math.abs(t.y-y);return to_(t)?Math.max(0,c-55):c}
function gan(tam,cao,x,dat){x=x===undefined?giua():x;var y=(dat===undefined?chan():dat)-player.h/2;return skillTargets().filter(function(t){return Math.abs(t.x-x)<=tam+t.ref.w*.35&&lechY(t,y)<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function ghim(t,n){var q=t.ref;if(!(q.hp>0)||q.vat)return;q.dvK=Math.min(C.toiDa,(q.dvKT>S.gio?q.dvK||0:0)+n);q.dvKT=S.gio+C.giu;q.dvKM=giua()>q.x+q.w/2?1:-1}
function soKim(q){return q.dvKT>S.gio&&q.hp>0?q.dvK||0:0}
function rot(x,y){S.dat.push({x:kep(x,20,map().width-20),y:y,t:S.gio+C.datGiu,map:currentMap});if(S.dat.length>24)S.dat.shift()}
function dayLui(t,v,x0){var q=t.ref;if(t.kind!=="mob"||q.laBoss||q.vat||q.bmNo||!v)return;S.day=S.day.filter(function(k){return k.o!==q});S.day.push({o:q,v:v*(x0===undefined?huong():t.x>=x0?1:-1)})}
function giu(t,s){var q=t.ref;if(!(q.hp>0)||t.kind==="add")return;if(to_(t)){q.dvT=Math.max(q.dvT||0,s*2);return}if(q.vat||q.bmNo)return;if(lon(t))s*=.5;q.stunT=Math.max(q.stunT||0,s);q.dvGiu=S.gio+s;return s}
// fx: day đẩy lùi (px/giây), tu đẩy ra từ điểm này, kim số kim ghim, giu đứng yên, im không vẽ vệt trúng, rung
function danh(ds,id,mult,fx){var n=0;fx=fx||{};ds.forEach(function(t){if(!targetAlive(t))return;var x=t.x,y=t.y,q=t.ref;if(!hitSkillTarget(t,id,(n>=C.dong[0]?mult*C.dong[1]:mult)*(to_(t)?1:C.quai),{dir:0}))return;n++;
  if(n<6){toe(x,y+rnd(-10,10),fx.im?2:4,x>=giua()?1:-1);if(!fx.im){var g=rnd(-.3,.3);chop(x,y,.22,function(c,k){c.rotate(g);o(c,k>.6?"vt5":"vt3",0,0,78,mo(k))},0,x>=giua()?1:-1)}}
  if(q.hp>0){if(fx.kim)ghim(t,fx.kim);if(fx.day)dayLui(t,fx.day,fx.tu);if(fx.giu)giu(t,fx.giu)}});if(n){if(!fx.lang)playSfx("hit");rung(fx.rung||2.5)}return n}
function hen(t,fn){later(t,function(){if(!player.dead)fn()})}
function gomTam(xa,r){var b=null,bn=-1,d=huong(),x=giua(),ds=gan(xa+20,90);ds.forEach(function(t){var e=(t.x-x)*d;if(e<-30||e>xa)return;var n=to_(t)?2:0;ds.forEach(function(z){if(Math.abs(z.x-t.x)<r)n++});if(n>bn){bn=n;b=t.x}});return kep(b===null?x+d*Math.min(xa,150):b,30,map().width-30)}
function gioiHan(q){var f=q.plat&&map().platforms[q.plat];return f?[f.x+4,f.x+f.w-q.w-4]:[12,map().width-q.w-12]}
function lyDo(id){return player.climbing?"Không ra chiêu khi đang leo thang":id==="dvHoi"&&!coKim()?"Chưa có kim nào để thu":!player.ground&&!TREN_KHONG[id]?"Đứng trên mặt đất mới ra được chiêu này":""}
var TREN_KHONG={dvPhi:1,dvHoi:1,dvKhai:1,dvYen:1};
function coKim(){return S.dat.some(function(k){return k.map===currentMap&&Math.abs(k.x-giua())<620})||skillTargets().some(function(t){return soKim(t.ref)&&Math.abs(t.x-giua())<620})}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;return _cast(ix)};

// ----- 5. Vật bay: kim, đinh, tên nỏ, bom, kim bay về -----
function bay(m){m.t=0;m.di=0;m.da=[];m.map=currentMap;m.dat=chan();S.ten.push(m);return m}
// lo: bộ đếm chung của loạt, mỗi con dính nhiều nhất toi kim
function kim(x,y,m,doc,id,mult,xa,o_){return bay(Object.assign({l:"kim",id:id,x:x,y:y,vx:m*880,vy:doc*880,mult:mult,xa:xa,toi:9,g:1},o_||{}))}
function trungLoat(m,q){if(!m.lo)return true;var n=0;(m.lo.c=m.lo.c||[]).forEach(function(z){if(z===q)n++});if(n>=m.toi)return false;m.lo.c.push(q);return true}
function buocTen(m,dt){
 m.t+=dt;
 if(m.l==="bom"){var k=Math.min(1,m.t/m.tg);m.x=m.x0+(m.x1-m.x0)*k;m.y=m.y0+(m.y1-14-m.y0)*k-90*Math.sin(Math.PI*k);if(k>=1){m.het=1;noBom(m.x1,m.y1,m.r)}return}
 if(m.l==="thu"){var d=giua()-m.x,b=760*dt+Math.abs(d)*dt*2;m.y+=(nguc()-m.y)*Math.min(1,dt*9);
  skillTargets().forEach(function(t){if(t.ref===m.goc||m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>t.ref.w*.5+20||lechY(t,m.y)>62)return;m.da.push(t.ref);danh([t],"dvHoi",m.mult*C.quet*m.n,{im:1,lang:1,rung:2})});
  if(Math.abs(d)<=b){m.het=1;if(S.gio-S.nhanT>.09){S.nhanT=S.gio;chop(giua()+huong()*30,nguc(),.24,function(c,k){c.rotate(-k*3);o(c,"hh5",0,0,120-k*50,mo(k))});playSfx("dvKhoa")}return}m.m=d>0?1:-1;m.x+=m.m*b;return}
 m.x+=m.vx*dt;m.y+=(m.vy||0)*dt;m.di+=Math.abs(m.vx)*dt;
 var ds=skillTargets();for(var i=0;i<ds.length&&!m.het;i++){var t=ds[i],q=t.ref;if(m.da.indexOf(q)>=0||Math.abs(t.x-m.x)>q.w*.5+12||lechY(t,m.y)>(m.cao||44))continue;m.da.push(q);if(!trungLoat(m,q))continue;m.het=1;
  if(m.don)trungThuong(t,m);else if(m.l==="dinh"){danh([t],m.id,m.mult,{kim:4,giu:1.5,day:24,rung:7});playSfx("dvKhoa");chop(t.x,t.y,.34,function(c,k){o(c,"di3",-34,0,172,mo(k))},0,m.vx>0?1:-1)}
  else danh([t],m.id,m.mult,{kim:m.g,day:10,im:m.im,lang:m.im,rung:1.6})}
 if(!m.het&&m.di>m.xa){m.het=1;if(m.l==="kim"&&m.g)rot(m.x,floorUnder(kep(m.x,20,map().width-20),m.dat))}}
function veTen(m){if(!trongMan(m.x))return;var c=ctx;c.save();c.translate(m.x,m.y);
 if(m.l==="thu"){c.scale(-(m.m||1),1);o(c,m.n>=5?"hh1":"hh2",30,0,m.n>=5?150:120,Math.min(1,m.t*14))}
 else if(m.l==="bom"){c.rotate(m.t*9);o(c,"cq2",0,0,74)}
 else{c.rotate(Math.atan2(m.vy||0,m.vx));if(m.l==="dinh")o(c,Math.floor(m.t*14)%2?"di2":"di1",-34,0,190);else if(m.l==="ten")o(c,"dv4",-14,0,84);else o(c,"km5",-16,0,66)}c.restore()}
// thu kim: tat là cả bản đồ. Sát thương tính theo cấp Hồi Hoa
function thuKim(tat){var n=0,k=skillById.dvHoi.mult(Math.max(1,rank("dvHoi"))),x=giua();
 skillTargets().forEach(function(t){var s=soKim(t.ref);if(!s||!tat&&Math.abs(t.x-x)>620)return;n+=s;t.ref.dvK=0;var m=x>t.x?1:-1,X=t.x,Y=t.y;chop(X,Y,.3,function(c,z){o(c,"hh3",20,0,150,mo(z))},0,-m);danh([t],"dvHoi",k*s,{im:1,rung:3});bay({l:"thu",x:X,y:Y,n:s,goc:t.ref,m:m,mult:k})});
 S.dat=S.dat.filter(function(z){if(z.map!==currentMap||!tat&&Math.abs(z.x-x)>620)return true;n++;bay({l:"thu",x:z.x,y:z.y-12,n:1,m:x>z.x?1:-1,mult:k});return false});
 if(n){rung(Math.min(9,2+n*.4));chuTo("THU "+n+" KIM")}return n}
// Kim đánh thường: tính như đòn thường của phần chung, một lần hút máu và Long Ảnh cho mỗi phát
function trungThuong(t,m){
 if(!targetAlive(t))return;var q=t.ref,b=t.kind==="boss",crit=rollCritical(),d=finalHitDamage(physicalDamage()*C.lan[m.n]*(to_(t)?1:C.quai),crit,b),kh=t.kind==="mob"&&khienChan(q),ket=m.n===2,truocHp=q.hp;
 if(kh)d=Math.max(1,Math.round(d*(1-MOB_X[q.species].chan*C.xuyenKhien)));mnDanh=true;
 if(t.kind!=="add"){baoNoTrung(q);klTrung(q);phTrung(q);ctTrung(q);if(!b)d=anTuNhanDon(q,d);d=dkChia(q,b?"boss":"mob",d)}
 pheTrungDon(q,1);
 if(b){damageBoss(d,false,true);if(ket&&!boss.dead)boss.armorBreakTimer=3.5}
 else{if(t.kind==="add")ghiST(Math.min(q.hp,d));q.hp-=d;q.hitFlash=crit?.28:.2;q.hitStun=Math.max(q.hitStun||0,.09)}
 floatDamage(t.x,q.y-12,d,crit?"#ffe16b":kh?"#b9c3cc":"#e8f1f8");toe(t.x,t.y,crit?6:3,m.vx>0?1:-1);var g=rnd(-.3,.3);chop(t.x,t.y,.22,function(c,k){c.rotate(g);o(c,k>.6?"vt5":crit?"vt4":"vt3",0,0,crit?96:78,mo(k))},0,m.vx>0?1:-1);playSfx(crit?"chiMang":"hit");
 player.mp=Math.min(maxMp(),player.mp+C.mpDon);lifeSteal(Math.min(truocHp,d));tryHacLongProc();ghim(t,1);
 if(q.hp<=0){if(t.kind==="mob"){if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q)}}else if(!b)dayLui(t,ket?70:25)}

// ----- 6. Bẫy, nỏ, bom -----
function dungBay(x,y,r){var b=S.may.filter(function(z){return z.l==="bay"&&!z.no}),n=soBay(rank("dvXao"));while(b.length>=n)b.shift().het=1;S.may.push({l:"bay",x:kep(x,40,map().width-40),y:y,t:S.gio,h:S.gio+25,r:r,map:currentMap})}
function sapBay(b,nhanh){b.no=S.gio;b.h=S.gio+.5;playSfx("dvKhoa");rung(5);chop(b.x,b.y+3,nhanh?.5:.42,function(c,k){if(nhanh)dat_(c,k<.2?"pl3":k<.7?"pl4":"pl5",0,0,210,mo(k));else dat_(c,k<.7?"dv1":"dv2",0,0,190,mo(k))});danh(gan(72,70,b.x,b.y),"dvVong",skillById.dvVong.mult(b.r),{kim:2,im:1,rung:5})}
function noBom(x,y,r){playSfx("no");rung(12);bui(x,y,18,100);chop(x,y+4,.62,function(c,k){dat_(c,k<.14?"pl0":k<.62?"pl1":"pl2",0,0,290+k*40,mo(k))});danh(gan(128,100,x,y),"dvLich",skillById.dvLich.mult(r),{day:70,tu:x,im:1,rung:12});
 S.may.filter(function(b){return b.l==="bay"&&!b.no&&b.map===currentMap}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)}).forEach(function(b,i){b.cho=1;hen(.1+i*.12,function(){if(!b.no&&!b.het)sapBay(b,1)})})}
function buocMay(){S.may.forEach(function(b){if(b.map!==currentMap){b.het=1;return}
  if(b.l==="bay"){if(!b.no&&!b.cho&&S.gio-b.t>.35&&skillTargets().some(function(t){return !t.ref.fly&&!t.ref.vat&&Math.abs(t.ref.y+t.ref.h-b.y)<34&&Math.abs(t.x-b.x)<26+t.ref.w*.5}))sapBay(b);return}
  if(b.n<12&&S.gio>=b.nhip){var g=gan(350,95,b.x,b.y)[0];if(!g){if(S.gio>b.h)b.n=12;b.nhip=S.gio+.15;return}b.m=g.x>=b.x?1:-1;b.nhip=S.gio+1;b.ban=S.gio;b.n++;playSfx("dvKim");chop(b.x+b.m*30,b.y-26,.14,function(c,k){o(c,"dv3",14,0,90,mo(k))},0,b.m);var dx=Math.max(40,Math.abs(g.x-b.x-b.m*30));bay({l:"ten",id:"dvNo",x:b.x+b.m*30,y:b.y-26,vx:b.m*820,vy:kep((g.y-b.y+26)/dx*820,-420,420),mult:skillById.dvNo.mult(b.r),xa:380,g:b.n%3?0:1,im:1});if(b.n>=12)b.h=S.gio+.7}
  if(S.gio>b.t+16)b.h=Math.min(b.h,S.gio)});
 S.may=S.may.filter(function(b){return !b.het&&(b.l==="no"?b.n<12||S.gio<b.h:S.gio<b.h)});S.dat=S.dat.filter(function(k){return k.t>S.gio&&k.map===currentMap})}

// ----- 7. Mười hai chiêu. cao: độ cao lúc bay chỉ để vẽ, nằm trong chiêu nên chiêu dứt hay bị ngắt là chân về đất ngay -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev},them||{});S.don=null}
function caoBay(){return S.a&&S.a.cao?S.a.cao(S.a.t):0}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
function themKhien(p){player.shieldHp=Math.min(player.maxHp*.6,Math.round(player.maxHp*p));player.shieldMax=Math.max(player.shieldHp,1);player.shieldTimer=8}
// cây dù đang mặc, mở ra và xoay trên trời
function duBay(c,x,y,rong,t){var g="m"+duDang(),w=DVA.du.m[g];if(!co(ANH.du))return;var s=rong/w[2];c.save();c.translate(x,y+Math.sin(t*5)*3);c.rotate(Math.sin(t*7)*.05);c.scale(s*(.93+.07*Math.cos(t*26)),s);c.drawImage(ANH.du,w[0],w[1],w[2],w[3],-DVA.gt[g],0,w[2],w[3]);c.restore()}
var LAM={
 dvPhi:function(d,r){lam("dvPhi",.5,[[0,"ph0"],[.1,"ph1"],[.28,"ph2"]],[[.12,function(){var m=huong(),lo={},x=giua(),y=nguc(),dich=truoc(d.range,130)[0],e=dich&&!to_(dich)?kep((dich.y-y)/Math.max(80,Math.abs(dich.x-x)),-.5,.5):0;chop(x+m*92,y-8,.2,function(c,k){o(c,k<.5?"ph0":"ph2",k*26,0,170,mo(k)*.9)});for(var i=-2;i<=2;i++)kim(x+m*58,y-10+i*3,m,e+i*.075,"dvPhi",d.mult(r),d.range,{lo:lo,toi:3,im:i%2})}]])},
 dvThien:function(d,r){lam("dvThien",.72,[[0,"ph3"],[.16,"ph4"],[.46,"ph5"]],[[.2,function(){var x=giua(),y=nguc(),ds=gan(d.range,95);chop(x,y,.42,function(c,k){o(c,kh(k,["ph3","ph4","ph5"]),0,0,190+k*210,mo(k))});
  [0,1,2].forEach(function(i){hen(.02+.05*i,function(){danh(ds,"dvThien",d.mult(r),{kim:1,day:i===2?40:0,tu:x,im:i!==1,lang:i===1})})});rung(5);for(var i=0;i<3;i++){var X=kep(x+rnd(-210,210),20,map().width-20);rot(X,floorUnder(X,chan()))}}]],{cao:function(t){return t>.14&&t<.46?24*Math.sin(Math.PI*(t-.14)/.32):0}})},
 dvDinh:function(d,r){lam("dvDinh",.78,[[0,"hh0"],[.26,"hh1"],[.52,"hh2"]],[[.26,function(){var m=huong(),x=giua(),y=nguc()-8;playSfx("swing3");chop(x+m*78,y,.24,function(c,k){o(c,"di0",0,0,150,mo(k))});var dich=truoc(d.range,120)[0],e=dich&&!to_(dich)?kep((dich.y-y)/Math.max(90,Math.abs(dich.x-x)),-.4,.4):0;bay({l:"dinh",id:"dvDinh",x:x+m*70,y:y,vx:m*980,vy:e*980,mult:d.mult(r),xa:d.range,cao:58});rung(5);player.vx=-m*70}]])},
 dvHoi:function(d,r){lam("dvHoi",.62,[[0,"hh3"],[.13,"hh4"],[.44,"hh5"]],[[.14,function(){thuKim(0)}]])},
 dvKhai:function(d,r){lam("dvKhai",.6,[[0,"kt0"],[.12,"kt1"]],[[.12,function(){themKhien(C.khien[0]+C.khien[1]*r);S.khienT=0;S.khienDau=9;rung(4);bui(giua(),chan(),8,50)}]])},
 dvYen:function(d,r){var m=huong(),da=[],x0=giua(),y0=chan(),xa=d.range;player.inv=Math.max(player.inv||0,.5);bui(x0,y0,8,30);chop(x0-m*6,y0+3,.34,function(c,k){dat_(c,"py0",0,0,150,mo(k))},1,m);chop(x0+m*xa/2,y0-66,.44,function(c,k){o(c,k<.55?"py1":"py2",0,0,250,mo(k)*.9)},1,m);
  lam("dvYen",.62,[[0,"kt3"],[.12,"kt4"],[.46,"kt5"]],[[.46,function(){if(player.ground)chop(giua(),chan()+4,.3,function(c,k){dat_(c,"py5",0,0,140,mo(k))},1)}]],{nham:1,cao:function(t){return t<.46?50*Math.sin(Math.PI*t/.46):0},cap:function(t,dt){
   if(t<.48)player.inv=Math.max(player.inv||0,.08);if(t<.46&&Math.abs(giua()-x0)<xa){vxDat(m*xa/.46,dt);player.vy=Math.min(player.vy||0,0);if(Math.random()<.5)bongMo(.45)}else if(t<.5)player.vx=0;
   var ds=gan(36,75).filter(function(t){return da.indexOf(t.ref)<0});ds.forEach(function(t){da.push(t.ref)});if(t<.5&&ds.length)danh(ds,"dvYen",d.mult(r),{kim:1,rung:3})}})},
 dvVong:function(d,r){var m=huong(),n=soBay(rank("dvXao"));lam("dvVong",.62,[[0,"cq0"],[.16,"cq3"]],[[.24,function(){var x=giua(),y=chan(),g=playerPlatform(),f=g>0&&map().platforms[g];(n===1?[80]:n===2?[60,140]:[46,112,178]).forEach(function(e,i){hen(.01+i*.07,function(){var X=x+m*e;if(f)X=kep(X,f.x+20,f.x+f.w-20);dungBay(X,y,r);playSfx("dvKhoa");bui(kep(X,40,map().width-40),y,4,14)})})}]])},
 dvNo:function(d,r){var m=huong();lam("dvNo",.78,[[0,"cq1"],[.42,"cq4"]],[[.4,function(){var g=playerPlatform(),f=g>0&&map().platforms[g],x=giua()+m*52;x=f?kep(x,f.x+20,f.x+f.w-20):kep(x,40,map().width-40);S.may=S.may.filter(function(b){return b.l!=="no"});S.may.push({l:"no",x:x,y:chan(),t:S.gio,m:m,n:0,nhip:S.gio+.35,h:S.gio+12.6,r:r,map:currentMap});bui(x,chan(),6,24)}]])},
 dvLich:function(d,r){var m=huong();lam("dvLich",.62,[[0,"cq2"],[.2,"cq5"]],[[.22,function(){var x=giua()+m*40,x1=gomTam(d.range,120);playSfx("swing");bay({l:"bom",x:x,y:nguc()-20,x0:x,y0:nguc()-20,x1:x1,y1:floorUnder(x1,chan()),tg:.42,r:r})}]])},
 dvBao:function(d,r){var x=gomTam(d.range,220),m=huong(),y=chan(),ev=[[.3,function(){playSfx("boss")}]],X0=giua(),f;
  f=chop(X0+m*18,y,2.35,function(c){if(f.t<.34)return;var u=Math.min(1,(f.t-.34)/.3),l=Math.max(0,(f.t-1.98)/.37),e=l?1-l:u;f.x=X0+(x-X0)*(l?1-l:u*.8);duBay(c,0,-118-104*e,120+60*e,f.t)},0,1);
  for(var i=0;i<10;i++)(function(i){ev.push([.72+i*.12,function(){playSfx("dvKim");for(var j=-1;j<=1;j++)(function(j){chop(x+j*150+rnd(-24,24),y-104,.3,function(c,k){o(c,(i+j)%2?"bv3":"bv4",k*22,-40+k*92,230,k<.25?k*4:mo(k))},0,m)})(j);danh(gan(250,120,x,y),"dvBao",d.mult(r),{kim:1,im:i%3,lang:i%2,rung:4});if(i%3===1){var z=kep(x+rnd(-240,240),20,map().width-20);rot(z,floorUnder(z,y))}}])})(i);
  ev.push([1.5,function(){for(var j=-1;j<=1;j++)chop(x+j*165,y+6,.9,function(c,k){dat_(c,"bv5",0,0,200*Math.min(1,.5+k*3),mo(k))},1,1)}]);
  lam("dvBao",2.45,[[0,"bv0"],[.22,"bv1"],[.4,"bv2"],[.66,"bv3"],[1.2,"bv4"],[2.16,"bv5"]],ev,{nham:1,toi:.32})},
 dvQuy:function(d,r){var m=huong();lam("dvQuy",1.95,[[0,"qt0"],[.62,"qt1"],[1.02,"qt2"],[1.7,"hh5"]],[[.06,function(){playSfx("boss");thuKim(1);chop(giua()+m*30,nguc()-12,.62,function(c,k){c.rotate(-k*4);o(c,k<.5?"qt0":"qt1",0,0,330-k*170,k<.15?k*6:1)})}],[.64,function(){chop(giua()+m*70,nguc()+6,.38,function(c,k){c.rotate(k*5);o(c,"qt2",0,0,110-k*30,1)})}],
  [1.02,function(){playSfx("no");var y=nguc()-14;rung(15);chop(giua()+m*60,y,.6,function(c,k){c.scale(k<.12?1:1.5,1);o(c,k<.12?"qt3":k<.72?"qt4":"qt5",190,0,390,mo(k))},0,m);danh(truoc(d.range,100,20),"dvQuy",d.mult(r),{day:170,rung:15});player.vx=-m*150}]],{nham:1,toi:.26})},
 dvLa:function(d,r){var x=gomTam(260,240),y=chan(),ev=[[.1,function(){playSfx("boss")}],[.3,function(){[0,1].forEach(function(j){chop(x,y-70,1.65,function(c,k){c.scale(1.5,.72);if(j)c.scale(-1,1);o(c,k<.1?"tl0":k<.22?"tl1":k<.86?"tl2":"tl5",0,0,430,mo(k)*.55)},j?0:1,1)});gan(270,110,x,y).forEach(function(t){giu(t,2);t.ref.dvTo=S.gio+1.45})}]];
  for(var i=0;i<5;i++)(function(i){ev.push([.56+i*.24,function(){playSfx("swing");var ds=gan(270,110,x,y);ds.slice(0,8).forEach(function(t){var g=rnd(-.6,.6);chop(t.x,t.y,.2,function(c,k){c.rotate(g);o(c,"tl4",0,0,150+k*40,mo(k))})});danh(ds,"dvLa",d.mult(r),{kim:i>1?1:0,im:1,rung:i===4?11:5})}])})(i);
  lam("dvLa",2,[[0,"qt3"],[.3,"qt4"],[1.46,"qt5"]],ev,{nham:1,toi:.26})}
};
skillDefs.forEach(function(d){if(d.kind==="active")skillActions[d.id]=function(q,r){LAM[d.id](q,r)}});

// ----- 8. Đánh thường: ba phát kim nối nhau, bắn xa, mỗi phát ghim 1 kim -----
attack=function(){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast||player.climbing)return;
 if(!(player.comboWindow>0))S.n=0;var n=S.n;S.n=(n+1)%3;player.comboIndex=n+1;player.comboWindow=.9;
 player.attackStage=n+1;player.atk=.34;player.cd=n===2?.48:.3;player.attackResolved=false;player.attackFacing=player.face||1;S.don={n:n,t:0};S.a=null;pheRaDon();dkRa(n+1);
 later(.1/attackSpeed(),function(){if(player.dead)return;var f=player.face||1,x=giua()+f*[76,62,82][n],y=nguc()+[-15,2,-12][n],dich=truoc(C.tamThuong+20,130)[0],e=0;if(dich){e=dich.y-y;if(to_(dich))e=kep(e,-40,40);e=kep(e/Math.max(60,Math.abs(dich.x-x)),-.7,.7)}
  if(dich&&(dich.x-x)*f<0)x=giua()+f*8;chop(x,y,.13,function(c,k){o(c,"vt0",14,0,84,mo(k))},0,f);kim(x,y,f,e,"",0,C.tamThuong-50,{don:1,n:n,cao:34})});
 playSfx("dvKim");
};
resolvePlayerAttack=function(){if(player.attackResolved)return;player.attackResolved=true;xbChem(player.face||1)};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
tmVet=function(){return true};
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.dv=[40,-60];

// ----- 9. Mỗi khung hình -----
function quaiTick(dt){mobs.forEach(function(q){if(q.dvK&&!(q.hp>0))q.dvK=0;if(q.dvT>0){q.dvT-=dt;if(q.tg>.1)q.tg-=dt*.25}});if(boss&&!boss.dead&&boss.dvT>0){boss.dvT-=dt;if(boss.attackTimer>0)boss.attackTimer+=dt*.25}}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dead&&(S.a||S.ten.length||S.may.length)){S.a=S.don=null;S.ten=[];S.may=[];S.day=[]}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>(S.don.n===2?.46:.36))S.don=null}
 var toi=S.a&&S.a.toi||0;S.toi+=(toi-S.toi)*Math.min(1,dt*8);
 if(dialogOpen||player.dead)return;
 S.gio+=dt;S.khienT+=dt;S.khienDau+=dt;
 S.ten.forEach(function(m){if(m.map!==currentMap)m.het=1;else buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 S.day=S.day.filter(function(k){if(!(k.o.hp>0))return false;var g=gioiHan(k.o),x=k.o.x+k.v*dt;k.o.x=k.v>0?Math.max(k.o.x,Math.min(x,g[1])):Math.min(k.o.x,Math.max(x,g[0]));k.v*=Math.pow(.004,dt);return Math.abs(k.v)>6});
 buocMay();quaiTick(dt);
 var a=S.a;if(a){a.t+=dt;if(a.nham)player.hitStun=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground&&!a.cap||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
// Khai Tán: mỗi đòn đỡ được bắn trả 2 kim về phía kẻ gần nhất
var _hap=absorbDamage;absorbDamage=function(n){
 if(hkBia)return _hap(n);if(player.skillCast&&NHAM[player.skillCast.id])n*=1-C.nham;var c=player.shieldHp>0&&n>0;n=_hap(n);if(c&&S.gio-(S.traT||-9)>.12){S.traT=S.gio;S.khienDau=0;var g=gan(320,110)[0],d=S.doH=g?g.x>=giua()?1:-1:huong();for(var i=0;i<2;i++)kim(giua()+d*30,nguc()-8+i*14,d,i?.04:-.04,"dvKhai",C.tra,300,{im:1});playSfx("dvKhoa")}return n};
var NHAM={dvBao:1,dvQuy:1,dvLa:1};
knVoKhien=function(){if(player.dead)return;var d=S.doH;chop(giua()+d*18,nguc(),.4,function(c,k){o(c,"kt5",0,0,190,mo(k))},0,d);playSfx("block")};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.a=S.don=null;S.ten=[];S.may=[];S.dat=[];S.day=[];S.hu=[];S.sau=[];S.bong=[]};

// ----- 10. Vẽ người, cây dù đang mặc, kim, bẫy -----
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.25?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";
 if(p.dodgeTime>0)return p.dodgeTime>.06?"nhay1":"nhay3";if(S.don){var n=S.don.n,t=S.don.t;return n===1?"don3":n?t<.09?"don4":"don5":t<.07?"don2":"don1"}
 if(p.blocking)return "kt1";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/150000%1*6);if(p.landFx>.1)return "nhay3";
 return "dung"+[0,1,2,1][Math.floor(now/590)%4]}
var KB={hl_than_thuong:["10","Hắc Long Thần Tán"],tv_tram_quan:["11","Bạch Hổ Tán"],ct_kiem:["12","Chu Tước Tán"],tb_cuu_tiet:["06","Lôi Phù Tán"],tl_bao_chua:["07","Huyết Lang Tán"],kl_giac_kiem:["08","Kỳ Lân Tán"],th_thai_a:["09","Hàm Dương Tán"],vd_tuoc_danh:["09","Tước Danh Tán"]};
function duDang(){var it=equipment.weapon;if(!it||tran())return "00";if(boCua(it))return KB[it.itemKey]?KB[it.itemKey][0]:"00";return vkMa(it)[0]}
// Danh hiệu: cánh hoa lê bay quanh người, mỗi bậc thêm một cánh, bậc cuối thành một vòng hoa
function canhLe(c,mo_,t,truocNguoi){if(!mo_)return;var n=mo_>=7?12:mo_;for(var i=0;i<n;i++){var g=t*(mo_>=7?1.5:1.1)+i*Math.PI*2/n,X=Math.cos(g),Y=Math.sin(g);if(Y>0!==truocNguoi)continue;c.save();c.translate(X*34,-50+Y*9+Math.sin(t*1.7+i*2.1)*9+(i%3-1)*10);c.rotate(g*1.7+i);c.scale(1,.55+.45*Math.abs(Math.sin(t*2.3+i)));c.globalAlpha*=Y>0?.95:.6;
  c.fillStyle="#ffffff";c.strokeStyle="rgba(120,150,175,.8)";c.lineWidth=.7;c.beginPath();c.moveTo(0,3.4);c.bezierCurveTo(-4,1.2,-3.2,-3.6,0,-2.6);c.bezierCurveTo(3.2,-3.6,4,1.2,0,3.4);c.fill();c.stroke();c.fillStyle="#d98fa6";c.beginPath();c.arc(0,2.3,.8,0,7);c.fill();c.restore()}}
skinMa=function(){return "dv"};dhMaCua=function(){return "dv"};mdSkin=function(){return "dv"};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 if(!co(ANH.nv)||!co(ANH.du)||!co(ANH.va))return false;var f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air),song=!p.dead,t=now/1000,mo_=tran()?0:danhHieu.mo;c.save();c.translate(0,SKIN_CHAN-(song?caoBay():0));c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 if(song)canhLe(c,mo_,t,false);c.save();c.scale(f<0?-K:K,K);if(p.dodgeTime>0)c.globalAlpha*=.75;dvVeNguoi(c,ANH.nv,ANH.du,ANH.va,k,duDang());c.restore();if(song)canhLe(c,mo_,t,true);c.restore();return true};
function veBong(b){if(!co(ANH.nv))return;
 var q=DVA.nv.m[b.k_],m=DVA.nvm[b.k_];ctx.save();ctx.globalAlpha=Math.max(0,1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*K,K);ctx.drawImage(oMau(ANH.nv,"#8fb4cc",q),0,0,q[2],q[3],-m[0],-m[1],q[2],q[3]);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l));ctx.restore()})}
function so(s,x,y,m,c){ctx.textAlign="center";ctx.font="800 "+c+"px 'Be Vietnam Pro',system-ui";ctx.lineWidth=2.8;ctx.lineJoin="round";ctx.strokeStyle=muc;ctx.fillStyle=m;ctx.strokeText(s,x,y);ctx.fillText(s,x,y)}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người
 _veTren(base);ctx.save();if(S.toi>.01){ctx.fillStyle="rgba(10,14,22,"+S.toi+")";ctx.fillRect(camera-80,-1200,W+160,2400)}ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";
 S.dat.forEach(function(k){if(trongMan(k.x))dat_(ctx,"km3",k.x,k.y+3,58,Math.min(1,(k.t-S.gio)*2))});
 S.may.forEach(function(z){if(!trongMan(z.x))return;var a=Math.min(1,(z.h-S.gio)*3+.2),u=S.gio-z.t;if(z.l==="bay"){if(!z.no){dat_(ctx,u<.18?"cq0":"cq1",z.x,z.y+3,70);if(u>.3)dat_(ctx,"dv0",z.x,z.y+3,104,.35+.2*Math.sin(S.gio*5))}return}
  ctx.save();ctx.translate(z.x,z.y+3);ctx.scale(z.m,1);dat_(ctx,z.n>=12?"cq5":S.gio-(z.ban||-9)<.14?"cq4":"cq3",0,0,98,a);ctx.restore();if(z.n<12)so(12-z.n,z.x,z.y-46,"#e8f1f8",9)});
 lop(S.sau);S.bong.forEach(veBong);ctx.restore()};
function veKim(){skillTargets().forEach(function(t){var q=t.ref,n=soKim(q),x=t.x,y=t.y,b=to_(t);if(!trongMan(x))return;
  if(n){var B=b?104:80,a=Math.min(1,(q.dvKT-S.gio)*2);ctx.save();ctx.translate(x,y);ctx.scale(q.dvKM||1,1);o(ctx,n<2?"km0":n<5?"km1":"km2",16,0,B,a);if(n>6)o(ctx,"km1",10,14,B*.9,a);ctx.restore();so(n+" kim",x,q.y-24,n>=9?"#ffd98a":"#e8f1f8",10)}
  if(q.dvGiu>S.gio&&!(q.dvTo>S.gio))dat_(ctx,"di4",x,q.y+q.h+4,130,Math.min(1,(q.dvGiu-S.gio)*4));
  if(q.dvTo>S.gio){ctx.save();ctx.translate(x,y);ctx.rotate(-.75);o(ctx,"tl3",0,0,b?190:130,Math.min(1,(q.dvTo-S.gio)*5)*.9);ctx.restore()}})}
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";veKim();S.ten.forEach(veTen);
 // khiên: mờ hẳn khi chạy, chỉ sáng lên lúc đỡ đòn
 if(player.shieldHp>0&&!player.dead){var u=S.khienDau,d=u<.22,f=d?S.doH:huong();ctx.save();ctx.translate(giua()+f*16,nguc());ctx.scale(f,1);o(ctx,S.khienT<.14?"kt0":d?u<.1?"kt3":"kt4":Math.floor(S.gio*3)%2?"kt1":"kt2",0,0,150,Math.min(1,player.shieldTimer*2)*(d?.95:S.khienT<.5?.8:Math.abs(player.vx)>60?.16:.34));ctx.restore()}
 lop(S.hu.slice());S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
var DH_MO=["Một cánh hoa lê bay quanh người.","Hai cánh hoa lê bay quanh người.","Ba cánh hoa lê bay quanh người.","Bốn cánh hoa lê bay quanh người.","Năm cánh hoa lê bay quanh người.","Sáu cánh hoa lê bay quanh người.","Hoa lê nở thành vòng quanh người."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=DVA.i.mat});
var DS=NV_TEN_DH[7],TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=DS[i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","HOA LÊ QUANH NGƯỜI"));p.appendChild(mk("div","dhKe",danhHieu.mo?DH_MO[Math.min(6,danhHieu.mo-1)]:"Mỗi danh hiệu thêm một cánh hoa lê bay quanh người."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,danhHieu.mo-1)]+" +1% HP, +1% công"};

// ----- 11. Vũ khí: cùng chỉ số, đổi tên và hình thành dù; cây đang mặc hiện trên tay -----
var I=DVA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I["d"+KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"DEX")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"DEX")});
[["shu","d03"],["wei","d04"],["wu","d05"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["00","Thiết Tán"],["01","Thanh Trúc Tán"],["02","Lam Tinh Tán"]],TP={shu:["03","Bạch Hạc Tán"],wei:["04","Huyền Lang Tán"],wu:["05","Thương Lãng Tán"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k="d"+vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I["d"+vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 12. Nút chiêu: số kim sẽ thu, dòng trạng thái -----
function dem(){var n=0,x=giua();skillTargets().forEach(function(t){if(Math.abs(t.x-x)<620)n+=soKim(t.ref)});S.dat.forEach(function(k){if(Math.abs(k.x-x)<620)n++});return n}
var nhan3=[],dong=mk("span");dong.id="dvBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho dvNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var s=mk("style");s.textContent=".dvGoi{box-shadow:0 0 0 2px #e8f1f8,0 0 14px 3px #7fc0e6cc!important}.dvNho.day{color:#e8f6ff}#dvBuff{color:#cfe6f5}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;var n=dem(),bn=0;S.may.forEach(function(b){if(b.l==="bay"&&!b.no)bn++});
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],c=id==="dvHoi"||id==="dvQuy",day=c&&n>=6,t=c&&n?n+" kim":"";uiSet("dvN"+i,t+"|"+day,function(){e.textContent=t;e.className="tmNho dvNho"+(day?" day":"");el("skill"+(i+1)).classList.toggle("dvGoi",!!day&&id==="dvHoi")})});
 var b=[];if(n)b.push("Kim "+n+(n>=6?": thu được rồi":""));if(player.shieldHp>0)b.push("☂️ Khiên "+Math.ceil(player.shieldTimer)+"s");if(bn)b.push("Bẫy "+bn);
 uiSet("dvKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong)};

// ----- 13. Auto: giữ khoảng cách, ghim đủ kim rồi mới thu; đông quái thì lướt sang bên kia trước cho kim quét ngược lại -----
["dvTK","dvLuot","dvCho"].forEach(function(k){if(farmPrefs[k]===undefined)farmPrefs[k]=true});
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 function dong_(t,s,k,id){return farmRow(t,s,farmToggle(id,function(){return farmPrefs[k]!==false},function(v){farmPrefs[k]=v}))}
 [mk("div","qHead","CHIÊU CỦA ĐƯỜNG VŨ"),dong_("Dùng tuyệt kỹ","Bão Vũ, Quy Tán và Thiên La khi gặp boss, Tinh Anh hoặc đông quái.","dvTK","autoDvTK"),dong_("Dùng Phi Yến","Lướt qua đầu quái trước khi thu kim, hoặc khi bị áp sát.","dvLuot","autoDvLuot"),dong_("Chờ đủ kim rồi thu","Có từ 6 kim trên một quái, hoặc 10 kim tất cả, mới dùng Hồi Hoa.","dvCho","autoDvCho")].forEach(function(e){p.insertBefore(e,n)})};
function san(id){return skillSlots.indexOf(id)>=0&&skillReady(id)}
function raO(id,d){if(d)player.face=d;var i=skillSlots.indexOf(id);return i>=0&&castSkill(i)}
function bien(){var f=playerPlatform(),p=f>0&&map().platforms[f];return p?[p.x+10,p.x+p.w-10]:pb?[24,PB_CUA-24]:[40,map().width-40]}
function yenOk(d){var b=bien(),x=giua()+d*225;return x>b[0]&&x<b[1]&&!(pb&&dtTrongLua(x,10))}
BUFF_TRUOC=[{id:"dvKhai",con:khienCon}];
autoSelfSkill=function(){
 var t=autoTarget;if(!t||t.kind==="loot"||t.kind==="bia"||player.climbing||!(player.ground||t.ref.fly))return false;
 var x=giua(),ds=gan(430,110);if(!ds.length)return false;
 var hp=player.hp/player.maxHp,khien=player.shieldHp>0,m=ds[0].x>=x?1:-1,TK=farmPrefs.dvTK!==false,LU=farmPrefs.dvLuot!==false,nguy=pb&&(pbDeDoa()||dtTrongLua(x,4))||boss&&!boss.dead&&boss.telegraph>0&&Math.abs(boss.x+boss.w/2-x)<240,bg=ds.filter(lon)[0];
 function n_(r,s){return ds.filter(function(z){var d=(z.x-x)*(s||1);return s?d>-20&&d<r:Math.abs(d)<r}).length}
 var dR=n_(300,1),dL=n_(300,-1),d=dR===dL?m:dR>dL?1:-1,kcB=bg?Math.abs(bg.x-x):999,dB=bg?bg.x>=x?1:-1:d,e=kcB<300?dB:d,ganN=n_(130),tr=dR<dL?1:-1;
 if(nguy){if(!khien&&hp<.9&&raO("dvKhai"))return true;return false}
 if(!khien&&((ganN>=2||kcB<220&&to_(bg))&&hp<.85||hp<.5)&&raO("dvKhai"))return true;
 if(LU&&hp<.5&&ganN&&!khien){if(yenOk(tr)&&raO("dvYen",tr))return true;if(yenOk(-tr)&&raO("dvYen",-tr))return true}
 var tong=dem(),nhat=0;ds.forEach(function(z){nhat=Math.max(nhat,soKim(z.ref))});
 if(TK){if((nhat>=6||tong>=16)&&(kcB<420||n_(420,e)>=4)&&raO("dvQuy",e))return true;if((kcB<300||n_(300,d)>=4)&&raO("dvBao",e))return true;if((kcB<270||n_(270)>=4)&&raO("dvLa",e))return true}
 var du=farmPrefs.dvCho===false?tong>=1:nhat>=6||tong>=10;
 if(du&&san("dvHoi")){if(LU&&n_(230,d)>=3&&S.gio-(S.xuyen||-9)>4&&yenOk(d)&&raO("dvYen",d)){S.xuyen=S.gio;return true}if(raO("dvHoi",e))return true}
 var U=[],coBay=S.may.some(function(b){return b.l==="bay"&&!b.no}),nT=n_(330,e);function them(id,diem){if(san(id))U.push([id,diem])}
 if(nT){them("dvPhi",12+nT*2);them("dvDinh",bg?17:11);them("dvLich",11+nT*2+(coBay?6:0));if(!S.may.some(function(b){return b.l==="no"}))them("dvNo",13)}
 if(n_(190))them("dvThien",9+n_(190)*3);if(kcB<200||n_(230,e)>=2)them("dvVong",12+(kcB<200?3:0));
 U.sort(function(a,b){return b[1]-a[1]});for(var i=0;i<U.length;i++)if(raO(U[i][0],e))return true;return false;
};
autoCastSkill=function(){return false};
var _buocA=autoBuoc,lui={t:0,cho:0};autoBuoc=function(dt){
 var t=autoTarget,o_=t&&t.ref;lui.cho=Math.max(0,lui.cho-dt);
 if(!autoCombat||player.dead||dialogOpen||recall.t>0||player.climbing||player.skillCast||player.hitStun>0||!t||t.kind==="loot"||t.kind==="bia"||!(o_.hp>0)||o_.dead||duoiDat(o_))return _buocA(dt);
 autoThinkTimer=Math.max(0,autoThinkTimer-dt);if(autoThinkTimer<=0){t=autoTarget=findAutoTarget()||t;o_=t.ref;autoThinkTimer=.15;if(t.kind==="loot"||t.kind==="bia")return _buocA(dt)}
 var x=giua(),feet=chan(),tx=o_.x+o_.w/2,adx=Math.abs(tx-x),face=tx>=x?1:-1,floor=t.kind==="boss"||t.kind==="add"?420:o_.plat?420+map().platforms[o_.plat].y:420,vua=o_.fly?Math.abs(o_.y+o_.h/2-feet+50)<150:Math.abs(feet-floor)<(player.ground?20:48);
 if(!vua||adx>C.tamThuong-20)return _buocA(dt);
 t.x=tx;t.y=o_.y+o_.h;watchStuck(o_,dt);if(autoSelfSkill())return 0;
 var ds=gan(lui.m?170:100,70).filter(function(z){return !(z.ref.stunT>0)}),b=bien(),m=lui.m||(ds.length&&ds[0].x>=x?1:-1);if(ds.length&&player.ground&&lui.cho<=0&&(m>0?x-b[0]>110:b[1]-x>110)&&(lui.t+=dt)<=.7){lui.m=m;return -m}if(lui.m){lui.m=0;lui.cho=1.4}lui.t=0;
 player.face=face;attack();return 0;
};

// ----- 14. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=7;return r};
mdTenHien=function(){return tenNV||"Đường Vũ"};
mdTenNgau=function(){var h1=["Đường","Lê","Mặc","Hàn","Vũ","Ảnh","Thiết","Dạ"],t=["Vũ","Hoa","Tán","Châm","Ảnh","Lãnh","Thanh","Yên"],r,a,b;do{a=h1[Math.floor(Math.random()*8)];b=t[Math.floor(Math.random()*8)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/ngoại hình mới, /g,"thêm một cánh hoa lê, ").replace(/Du Hiệp/g,DS[0]).replace(/Nghĩa Sĩ/g,DS[1]).replace(/Kiếm Khách/g,DS[2]).replace(/Kiếm Thánh/g,DS[6])}
function loiNang(s){return s.replace(/Đường kiếm/g,"Đường kim")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=DS[a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("ba lần liền để ra đủ ba chiêu","ba lần liền để bắn đủ ba kim").replace("để chém liên tục","để bắn kim liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Đường Vũ";mdMoTen("Truyền nhân Đường Môn tên gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["dvPhi","dvHoi","dvThien","dvBao"];
var _vao=mdTranVao;mdTranVao=function(){_vao();character.dex=5+Math.round((character.str-5)/C.cong);character.str=5;updateCharacterUI();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI()};
window.DV_THU={S:S,C:C,dem:dem,soKim:soKim,dex:dex,du:duDang};
})()}
// =====================================================================
// ĐƯỜNG VŨ, CỐT TRUYỆN (v6.46): lời riêng, chuỗi Đếm kim, trailer, đêm mưa Lạc Dương
// =====================================================================
if(DVG){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",Q=questById;

// ----- 1. Người nói -----
NPC_ANH.dv={img:newImg(DVA.i.mat),m:[[0,0,176,176]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="dv"?mdTenHien():_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Lúc lão vớt lên, thiếu hiệp nắm chặt mảnh vải có dấu đầu hổ này, lưng đè lên một cây dù sắt. Lão cất giúp cả hai, giờ trả lại. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[["dv","Hai mươi bốn, hai mươi lăm, hai mươi sáu."],[LB,"Thiếu hiệp đếm gì thế?"],["dv","Kim. Thiếu một cây."],["mun","Mun nghe trong người anh có tiếng leng keng."]]},
 luyen_vo:{done:"Ta đứng nhìn mà không thấy ngươi ra tay lúc nào. Chỉ thấy giặc ngã, rồi ngươi đi nhặt lại từng cây kim. Trinh sát ở Đào Nguyên đang cần người như thế.",sau:[["dv","Bắn ra bao nhiêu, nhặt về bấy nhiêu. Luật nhà ta."]]},
 don_duong:{them:[["dv","Có hàng có lối thì dễ trúng hơn."]]},
 the_tre:{them:[["dv","Ta không trốn quân. Ta chỉ đang thiếu một cây kim."]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình ngươi."],["mun","Mun ngửi thử nào… Không nghe mùi người. Chỉ nghe mùi sắt, với mùi hoa lê."],["dv","Mùi sắt là của ta."]]},
 du_hiep:{xong:[[LB,"Nghe không? Ám Khách, cả làng đang gọi thiếu hiệp như thế. Muốn biết mình là ai thì tới Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["dv","Biết tên rồi. Thứ ta tìm nhỏ hơn."]]},
 son_tac:{them:[["dv","Xác mất. Kim thì còn. Chúng rút kim ra, đặt ngay ngắn trên cỏ rồi mới đi."]]},
 lenh_bai:{sau:[["dv","Khắc tên lên đồ mình mang theo. Nhà ta cũng làm vậy."]]},
 khong_mau:{sau:[["dv","Kim đi xuyên qua, không gặp gì bên trong. Đất nung thì không biết đau."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn thiếu hiệp. Đưa tay đây ta xem mạch cho. …Lạ nhỉ. Mỗi nhịp lại khựng một chút, như vướng phải thứ gì. Thuốc này thiếu hiệp không cần uống đâu.",sau:[["dv","Trời mưa thì ngực hơi nhói. Nắng lên là hết."],[HN,"…Vậy thì nhớ che dù."]]},
 a_tu:{them:[["dv","Hắn nghe tiếng gọi mỗi đêm. Ta thì không nghe gì cả."],[TL,"Không nghe gì là phúc."]]},
 nghia_si:{them:[["dv","Tiếng gọi nào? Lính ông nghe thấy, Mun nghe thấy. Có mỗi ta là không."]]},
 dep_khan_vang:{sau:[["dv","Đắp lại mộ đi. Kim ta nhặt đủ rồi, trong đó không còn gì đâu."]]},
 loi_bia:{them:[["dv","Canh một con đường thì cần bẫy, không cần bia."]]},
 hang_o:{sau:[["dv","Giáp rỗng. Hèn gì tiếng kim rơi nghe vang thế."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Sao ngươi không nghe tiếng gọi?” …Hắn hỏi thiếu hiệp à? Không nghe thì tốt chứ, đúng không?",sau:[["dv","Tốt. Chỉ là lạ."]]},
 giap_rong:{them:[["dv","Bộ giáp lúc nãy áp tai vào ngực ta. Như nghe thử xem có gì."]]},
 kiem_khach:{xong:[["boss","Bọn ta ai cũng phải trả lời tiếng gọi. Còn ngươi… bên trong ngươi khóa rồi."],["dv","Khóa gì?"],[LB,"Xảo Tượng rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."],["dv","Lão trượng, lúc vớt ta lên, lão có thấy cây kim nào không?"],[LB,"…Đêm ấy tối lắm. Lão không nhớ."]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên mà còn thở, hiếm đấy. Lại còn che dù. Ta là Triệu Dực. Sang Quan Độ đi, ta đang thiếu người gan."],["dv","Trong hầm có nước nhỏ xuống."]]},
 do_tham:{sau:[["","Một thợ nỏ già đi ngang, đứng lại nhìn cây dù rất lâu."],["","“Bão Vũ Lê Hoa của Đường Môn. Hộp này đã bắn hết rồi. Người giữ nó còn sống sao được?”"],["dv","Còn thiếu một cây."],["","Người thợ nhìn ngực áo của {ten}, rồi cúi đầu đi mất."]]},
 o_sao:{sau:[["dv","Tiếng khóc thì ta nghe được. Tiếng gọi thì không."]]},
 thu_nha:{xong:[["","Trong bọc có một lá thư đóng dấu hoa lê, đề tên bạn."],["dv","“Sư đệ, đủ hai mươi bảy cây thì hẵng về. Thiếu một cây cũng cứ về. Sư phụ chờ cơm.”"],[TD,"Nhà ngươi à?"],["dv","Ừ. Chờ ta tìm nốt đã."]]},
 dao_di_dau:{them:[["dv","Đào về phía tiếng gọi. Ta mà nghe được thì chắc cũng đào rồi."]]},
 dh_do_uy:{xong:[[TD,"Phi Châm Sứ! Cả ba mươi người đều còn đây. Ngươi cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["dv","Lạc Dương. Vậy là cây kim ở đó."]]},
 tra_no:{loi:[[.3,"lu_bo","Kẻ che dù. Ta nhớ đêm mưa ấy. Mưa của trời, rồi tới mưa của ngươi."],[.6,"lu_bo","Ta trúng hai mươi sáu cây kim. Cây cuối ngươi không bắn ta."],[.61,"dv","Vậy ta bắn ai?"]],xong:[["","Lữ Bố ngã xuống. Lần này bạn là người đứng lại."],["dv","Hai mươi sáu cây, trúng cả hai mươi sáu. Cây thứ hai mươi bảy, ta đã giữ lại làm gì?"],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]]},
 no_diem:{sau:[["dv","Nghỉ được thì nghỉ. Ta còn thiếu một cây."]]},
 linh_cua_ai:{them:[["dv","Người lính hỏi ta tên anh ta là gì. Ta xem dưới cán giáo, có khắc. Lần sau ta đọc cho anh ta nghe."]]},
 phi_tuong:{them:[["dv","Ta sẽ nói lại với nàng. Hai mươi sáu cây kim kia, coi như trả xong."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],[TD,"Ba quân đang hô tên ngươi đấy, Thiên Cơ Lang! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ ngươi ở thôn."]]},
 ky_lan_khoc:{them:[["","Trước khi đi, Kỳ Lân ghé tai vào ngực {ten}, nghe một lúc, rồi khịt mũi như thở dài."]]},
 kho_nhuc_ke:{sau:[["dv","Giấu kim trong dù, giấu thuyền trong cỏ. Lão tướng quân hợp với nhà ta."]]},
 chat_xich:{done:"Tay nghề khá lắm! Đứt gọn ngay mối nối. Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém.",sau:[["dv","Xích nào cũng có một mắt yếu nhất. Tìm ra là xong."]]},
 dong_phong:{sau:[["dv","Sông chảy ngược. Kim ta bắn ra cũng quay về, nhưng là ta gọi. Sông thì ai gọi?"]]},
 thuyen_khong_lai:{them:[["dv","Họ đi theo tiếng gọi. Ta đứng giữa họ mà chẳng nghe gì. Như người điếc trong chợ."]]},
 van_nguoi:{them:[["dv","Một vạn ba nghìn. Ta chỉ thiếu một, mà đã thấy khó chịu thế này."]]},
 dh_dai_tuong:{xong:[["hoa_hau","Chết rồi thì phải nghe lệnh. Ta nghe, vạn người nghe. Chỉ kẻ tự khóa tim mình lại mới không nghe thôi."],["dv","Khóa bằng gì?"],["hoa_hau","Ngươi hỏi người giữ cửa lăng ấy. Hắn nhặt được ngươi mà."],[HC,"Đường Môn Chưởng Sự, cửa Tần Lăng mở rồi! Nhưng ngươi về thôn trước đi. Lão thấy mặt ngươi trắng bệch."]]},
 loi_luu_ba:{done:"Sái Mạo nói với thiếu hiệp rồi à. Mang cái hộp kim lại đây. Lão biết sớm muộn gì cũng phải kể."},
 cua_lang:{loi:[[.3,"thong_soai","Kẻ trốn quân. Ta gọi ngươi bốn mùa, ngươi không thưa. Ngươi điếc hay ngươi gan?"],[.31,"dv","Ta khóa cửa."],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]]},
 giu_den:{xong:[[TP,"Giữ được rồi! Ba mươi năm nay ta chưa đánh trận nào đáng như trận này."],["mun","Mun cũng cào được một tên! Cào vào ủng thôi, nhưng mà cào rồi."],["dv","Kim nhặt về đủ cả. Dân trong thôn cũng đủ cả."],[LB,"Đèn còn. Lửa nhỏ hơn trước, mà vẫn còn. Đi thôi, phải cắt từ gốc."]]},
 song_ngung:{xong:[["hoa_hau","Ta… không phải chèo nữa à? Được. Vậy ta ngủ đây."],[HC,"Sông chảy xuôi rồi! Uống với lão một chén đã, rồi đi đâu hẵng đi."],["dv","Một chén thôi. Tay ta còn phải bắn kim."]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Trẫm gọi thì phải tới! Sao một mình ngươi không thưa?"],[.34,"dv","Ta không nghe thấy. Có cây kim chặn ở cửa rồi."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["","Bạn đọc cái tên cuối cùng: Doanh Chính. Ngọn đèn cuối trong lăng tắt."],["thuy_hoang","…Mẹ gọi. Trẫm về."],["","Dưới lăng im hẳn. Lần đầu tiên, {ten} nghe rõ tim mình. Từng nhịp một, có tiếng kim loại rất khẽ."],[LB,"Lê Hoa Tán Thánh. Thiên hạ gọi thiếu hiệp như thế đấy. Về thôn đi, mang theo cái hộp."]]},
 binh_an:{done:"Thiếu hiệp về đúng lúc lắm. Đèn sắp cạn dầu rồi, lão không châm thêm nữa. Ngồi xuống đây, đặt cái hộp lên bàn."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them)});
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});return ok};

// ----- 3. Chuỗi phụ Đếm kim: tự nhận, tự xong. Cây nào cũng là kim của đồng môn, không phải cây thứ 27 -----
var CH=[
 {id:"kim_mot",name:"Cây kim trong giỏ thuốc",giver:HN,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Hoa Nương nhớ có người bệnh từ Lạc Dương mang theo một cây kim lạ, bị cướp ở Trác Quận. Tìm lại túi thuốc của người ấy.",
  moi:[[HN,"Kim của thiếu hiệp ta từng thấy một cây rồi. Có bà cụ chạy từ Lạc Dương tới, giữ nó như giữ bùa. Bọn cướp ở Trác Quận giật mất túi thuốc của bà."]],xong:[[HN,"Đây rồi, kẹp trong gói cam thảo. Bà cụ kể đêm ấy mưa to, có người che dù cho bà qua hết con phố đang cháy."],["dv","Kim này khắc chữ “Nhị”. Của nhị sư huynh, ta cầm nhầm. Không phải cây ta tìm."],[HN,"Vậy còn bà cụ, thiếu hiệp có nhớ không?"],["dv","…Nhớ. Bà cứ lo ta bị ướt."]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Túi Thuốc Bị Cướp (từ quái Trác Quận)"}]},
 {id:"kim_hai",name:"Cây kim trên cửa hang",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Có người cắm một cây kim lên vách Hắc Phong Động để đánh dấu đường về. Tìm lại cây kim ấy.",
  moi:[[HP,"Lính ta bảo sâu trong hang có vật gì nhỏ, sáng như giọt nước, cứ rơi từ con quái này sang con quái khác. Giống đồ của thiếu hiệp lắm."]],xong:[[HP,"Người cắm nó là một anh thợ rèn trốn từ Lạc Dương. Anh ta nói có kẻ bắn kim ghim cánh cổng sắp đổ, giữ được đủ lâu cho cả xóm chui qua."],["dv","Chữ “Ngũ”. Của ngũ sư tỷ. Cũng không phải."],[HP,"Ngươi dùng kim để giữ cổng à?"],["dv","Lúc ấy chỉ có kim."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Cây Kim Bạc (từ quái Hắc Phong)"}]},
 {id:"kim_ba",name:"Cây kim trong lá thư",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Một người lính Viên giữ cây kim bạc cài trong thư nhà. Tìm lại lá thư ấy.",
  moi:[[TD,"Lính Viên có đứa cài một cây kim bạc vào thư nhà, dặn vợ giữ hộ tới khi gặp người che dù. Nghe quen không?"]],xong:[["dv","“Hôm ấy ta là lính giữ cổng. Hắn bắn rơi giáo của ta chứ không bắn ta, rồi bảo ta cõng thằng bé kia đi.”"],[TD,"Thằng bé nào?"],["dv","Một đứa lạc mẹ. Kim này chữ “Tam”, của tam sư huynh. Vẫn không phải."],[TD,"Ngươi cứu bao nhiêu người đêm ấy?"],["dv","Ta chỉ đếm kim."]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Lá Thư Cài Kim (từ Viên Quân)"}]},
 {id:"kim_bon",name:"Cây kim dưới sông",giver:HC,sau1:"thuyen_khong_lai",lv:52,gold:3500,stones:6,desc:"Hoàng Cái kể trên thuyền ma có người lính cài kim bạc trên áo. Tìm lại cây kim ấy.",
  moi:[[HC,"Trên thuyền ma có thằng lính cài cây kim bạc trên ngực áo. Lão gọi mãi nó không thưa. Ngươi xem có phải đồ nhà ngươi không."]],xong:[["dv","Chữ “Tiểu”. Của tiểu sư muội. Nó khóc mất ba ngày vì tưởng làm rơi."],[HC,"Vậy là đủ chưa?"],["dv","Hai mươi sáu của ta, bốn của đồng môn. Cây thứ hai mươi bảy vẫn không có."],[HC,"Lão đi tìm đồ cả đời, học được một điều. Tìm khắp nơi không thấy thì thường nó ở ngay trên người mình."],["dv","…"],["mun","Mun đã bảo là nghe tiếng leng keng rồi mà."]],goals:[{k:"collect",map:10,who:["*"],chance:.01,n:1,label:"Cây Kim Trên Áo Lính (từ thủy quân Xích Bích)"}]}
];
CH.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Đếm kim",tuTra:true,share:.8,after:[q.sau1].concat(i?[CH[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<CH.length;i++){var q=CH[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(acceptQuest(q.id))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};

// ----- 4. Cảnh truyện -----
var VTR={"1": "@@anh/VTR_duong_vu/1.webp@@", "2": "@@anh/VTR_duong_vu/2.webp@@", "3": "@@anh/VTR_duong_vu/3.webp@@", "4": "@@anh/VTR_duong_vu/4.webp@@", "5": "@@anh/VTR_duong_vu/5.webp@@", "6": "@@anh/VTR_duong_vu/6.webp@@", "lat": "@@anh/VTR_duong_vu/lat.webp@@", "ket": "@@anh/VTR_duong_vu/ket.webp@@", "hop": "@@anh/VTR_duong_vu/hop.webp@@"},THON=TR_GOC["3"],LANG=TR_GOC["7"];
CANH_TRUYEN.bia=[[TU,"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",VTR[2]],["","Những cái tên xếp hàng dài. {ten} dò từng dòng, như đếm kim."],["","Dòng cuối cùng khắc: {ten}, Đường Môn. Bên cạnh vẽ một bông hoa lê, hai mươi bảy nhụy."],["dv","Thợ khắc đếm sai. Phải là hai mươi sáu."],[TU,"Thiếu hiệp… thấy tên mình trên bia mà chỉ để ý chuyện đó thôi sao?"],["","{ten} đặt tay lên ngực. Ngoài trời bắt đầu mưa."]];
CANH_TRUYEN.lat=[["","Trên bàn, hộp kim mở ra. Hai mươi sáu bông hoa bạc, và một chỗ trống.",VTR.hop],[LB,"Thiếu hiệp tìm cây kim ấy lâu rồi. Lão biết nó ở đâu. Lão biết từ đầu."],["","Đêm tuyết ở bờ sông. Một ông lão soi đèn xuống mặt người vừa vớt lên.",VTR.lat],[LB,"Người đã lạnh. Lão thấy đầu một cây kim ló ra ở ngực áo, đúng chỗ tim. Lão định rút ra."],[LB,"Tay vừa chạm vào thì đèn tắt. Lão buông tay, đèn lại cháy."],["dv","Cây cuối cùng ta không bắn Lữ Bố."],[LB,"Không. Thiếu hiệp tự đóng nó vào tim mình. Người chết ở Lạc Dương đêm ấy, ai cũng nghe tiếng gọi mà đứng dậy cầm giáo. Thiếu hiệp khóa cửa lại trước khi họ gọi tới.",LANG],["dv","Nên ta không nghe gì cả."],[LB,"Kim giữ hồn thiếu hiệp ở lại. Đèn của lão giữ hơi ấm. Rút kim ra lúc này thì tiếng gọi vào được ngay.",VTR.hop],["dv","Vậy làm cho tiếng gọi im trước. Rồi rút."],[LB,"Rút rồi mà tim không đập nữa thì sao?"],["dv","Thì hộp cũng đủ hai mươi bảy cây. Luật nhà ta là phải nhặt về."],["mun","Mun không thích luật nhà anh đâu."]];
CANH_TRUYEN.ket=[["","Dưới lăng không còn ai gọi nữa. Đèn trên bàn sắp cạn dầu.",THON],[LB,"Lão không châm thêm. Tới lượt thiếu hiệp đấy."],["","{ten} cởi găng, đặt hai ngón tay lên ngực trái. Cả thôn nín thở."],["dv","Kim bắn ra thì phải nhặt về."],["","Cây kim rời ra rất nhẹ, đầu kim nở thành một bông hoa lê. Ngọn đèn tắt."],["","Một nhịp. Rồi một nhịp nữa. Không còn tiếng leng keng nào."],["mun","Có mùi người! Tim anh kêu thình thịch kìa!"],["","Sáng hôm sau, dưới gốc lê đầu thôn, hộp kim mở trên đầu gối. Chỗ trống cuối cùng vừa khít.",VTR.ket],["dv","Hai mươi bảy."],[LB,"Đủ rồi. Vậy giờ thiếu hiệp về nhà chứ?"],["dv","Về. Sư phụ chờ cơm. Nhưng trưa nay A Phúc nhờ ta vá cái dù."],["","Trời mưa bóng mây. Lần đầu tiên, ngực {ten} không nhói nữa."],[LB,"Loạn thế chưa hết đâu. Mà có người che dù thì cũng đỡ ướt."]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["dv","Tiếng gọi nào?"],["co_gai","…Ngươi không nghe thật à? Ai khóa ngươi kỹ thế?"],["","Ngẩng lên thì cô gái đeo chuông bạc đã đi mất."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["dv","Mưa rồi. Cầm lấy cây dù này."],["co_gai","Dù này có kim không?"],["dv","Cây này thì không."]]);

// ----- 5. Trailer: sáu tranh. Không lộ cây kim thứ 27 ở đâu -----
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=VTR[i];
var _st=mk("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:25%;top:24%;width:min(460px,36vw)}}@media (orientation:portrait){#mdLogo{top:57%;width:min(420px,74vw)}}";document.head.appendChild(_st); // ngang: khoảng trời trống bên trái
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Hộp Bão Vũ Lê Hoa có hai mươi bảy cây kim. Luật nhà ta: bắn ra bao nhiêu, nhặt về bấy nhiêu.",[.42,.4,1.14],[.5,.5,1.02],[.4,.5],"bui"],
 ["Lạc Dương cháy. Người ta chạy ra, ta đi vào.",[.5,.5,1.03],[.6,.4,1.16],[.57,.5],"mua"],
 ["Dù này che mưa được. Che tên cũng được.",[.55,.35,1.16],[.5,.5,1.03],[.47,.52],"lua"],
 ["Lữ Bố hỏi trong tay ta có gì. Ta bảo: một cây dù.",[.4,.45,1.12],[.6,.45,1.08],[.3,.5],"mua"],
 ["Đêm ấy trời mưa hai lần. Lần thứ hai là mưa của ta.",[.45,.3,1.03],[.5,.4,1.15],[.36,.5],"mua"],
 ["Ta tỉnh dậy, đếm đi đếm lại. Hai mươi sáu. Thiếu một cây.",[.65,.45,1.14],[.5,.5,1.02],[.72,.66],"bui"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){mdPhu(g,w,h,"#10151c")}})});

// ----- 6. Trận mở màn: đêm mưa Lạc Dương, mỗi lần bắn là hộp vơi kim -----
var D={ds:[],qua:0,hen:0,kim:27,t:0},DU=26,DAN=["npc_hoa_nuong","npc_a_phuc","npc_do_lao","npc_luc_an","npc_tuan_du"],BONG={},MUA=[];
for(i=0;i<70;i++)MUA.push([Math.random(),Math.random(),.7+Math.random()*.6]);
function tranDau(){return !!(pb&&pb.moMan)}
function dan(g,i,x,y,cao,f){var n=NPC_ANH[DAN[i]],q=n&&n.m[0],c=BONG[i];if(!c&&n&&qdCo(n.img)){c=BONG[i]=document.createElement("canvas");c.width=q[2];c.height=q[3];var h=c.getContext("2d");h.drawImage(n.img,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);h.globalCompositeOperation="source-atop";h.fillStyle="#1c2836b0";h.fillRect(0,0,q[2],q[3])}if(!c)return;var k=cao/q[3];g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(c,-q[2]*k/2,-cao,q[2]*k,cao);g.restore()}
var _vao=mdTranVao;mdTranVao=function(){D={ds:[],qua:0,hen:0,kim:27,t:0};_vao();player.x=300;player.face=1;showBossNotice("ĐÊM MƯA LẠC DƯƠNG · CHE CHO DÂN RA KHỎI PHỐ");ten()};
function ten(){el("mapName").textContent="KIM TRONG HỘP "+D.kim+"/27 · DÂN RA KHỎI PHỐ "+D.qua+"/"+DU}
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;_tick(dt);if(!pb)return;D.t+=dt;
 if(b<4){D.hen-=dt;if(player.atk>0||player.skillCast)D.ban=(D.ban||0)+dt;if((D.ban||0)>.85&&D.kim>3){D.ban=0;D.kim--}if(D.hen<=0&&D.qua+D.ds.length<DU){D.hen=.7+Math.random()*.6;D.ds.push({x:1040+Math.random()*60,i:Math.floor(Math.random()*5),v:120+Math.random()*50,t:Math.random()*6})}}
 if(pb.buoc>=4){D.kim=1;if(D.ds.length+D.qua<DU)D.qua=DU-D.ds.length}
 for(var i=D.ds.length-1;i>=0;i--){var p=D.ds[i],v=pb.buoc>=4?3:1;p.t+=dt*v;p.x-=p.v*dt*v;if(p.x<-30){D.ds.splice(i,1);D.qua++}}ten();
 if(b===0&&pb.buoc===1){mobs.forEach(function(m){if(m.x<620)m.x+=240;if(m.px!==undefined)m.px=m.x}); // chừa khoảng trống cho người đánh xa
  mdGoi((CAM_UNG?"Giữ nút ĐÁNH để bắn kim":"Giữ phím J để bắn kim, A và D để di chuyển")+". Hồi Hoa gọi kim bay về","attack")}
 if(b===2&&pb.buoc===3)mdGoi((CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né")+". Dân vẫn đang chạy sau lưng bạn!","dodge");
 if(b===3&&pb.buoc===4)mdGoi("Người cuối cùng đã ra khỏi phố. Trong hộp còn một cây kim.");
 if(b===4&&pb.buoc===5)mdGoi("Lữ Bố: “Còn một cây. Sao ngươi không bắn?”");
};
var _tren=veHkTren;veHkTren=function(base){
 if(tranDau()){ctx.save();ctx.translate(0,base-420);D.ds.forEach(function(p){dan(ctx,p.i,p.x,420-Math.abs(Math.sin(p.t*9))*4,74,-1)});ctx.restore();
  ctx.save();ctx.strokeStyle="rgba(190,215,235,.34)";ctx.lineWidth=1.1;ctx.beginPath();MUA.forEach(function(m){var y=(m[1]+D.t*1.7*m[2])%1*(H+60)-30,x=camera+((m[0]-D.t*.22*m[2])%1+1)%1*(W+40)-20;ctx.moveTo(x,y);ctx.lineTo(x-4*m[2],y+19*m[2])});ctx.stroke();ctx.restore()}
 _tren(base)};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu("Dân trong phố ra được cả. "+mdTenHien()+" thì không. Dân Bình An Thôn vớt được một người ôm cây dù sắt bên bờ sông: công lực mất hết, trong hộp còn hai mươi sáu cây kim. Cây thứ hai mươi bảy, chính hắn cũng không nhớ mình đã bắn vào đâu.")};
window.DV_THU.CH=CH;
})()}
/*DUONG_VU_HET*/
