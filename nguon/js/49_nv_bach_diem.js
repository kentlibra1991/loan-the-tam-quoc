/*BACH_DIEM_BAT_DAU*/
// =====================================================================
// GÓI v6.48 — BẠCH DIỆM (nhân vật 8)
// BDG nằm ở đầu tệp mã cạnh TM, VA. Phần A mọi nhân vật đều chạy; phần B chỉ chạy khi chơi Bạch Diệm.
// =====================================================================
var BDA={"nv":{"u":"@@anh/BDA/nv_u.webp@@","m":{"lc4":[0,0,205,351],"guc0":[207,0,281,318],"lc5":[490,0,228,312],"nhay1":[720,0,264,311],"va2":[986,0,207,310],"va4":[1195,0,213,310],"bp4":[1410,0,256,309],"sd3":[1668,0,227,307],"don4":[0,353,219,305],"dg2":[221,353,202,302],"dg3":[425,353,197,302],"tt5":[624,353,247,302],"lc0":[873,353,238,301],"dg1":[1113,353,262,301],"tt1":[1377,353,269,301],"dung0":[1648,353,158,300],"sd4":[0,660,223,300],"dg5":[225,660,265,300],"dg4":[492,660,210,299],"lc3":[704,660,242,297],"sd2":[948,660,201,297],"va3":[1151,660,243,296],"bp3":[1396,660,238,295],"dau1":[1636,660,257,294],"don0":[0,962,242,293],"dau0":[244,962,230,293],"dg0":[476,962,177,292],"don3":[655,962,220,290],"don2":[877,962,219,289],"tt0":[1098,962,224,288],"don1":[1324,962,261,285],"nhay2":[1587,962,298,285],"nhay0":[0,1257,249,276],"bp0":[251,1257,227,275],"va5":[480,1257,256,272],"tt4":[738,1257,238,272],"va0":[978,1257,213,271],"don5":[1193,1257,246,270],"bp1":[1441,1257,307,269],"bp2":[0,1535,243,269],"lc1":[245,1535,216,268],"guc1":[463,1535,253,266],"sd1":[718,1535,295,265],"sd5":[1015,1535,258,260],"tt3":[1275,1535,271,252],"guc3":[1548,1535,402,245],"chay2":[0,1806,217,239],"nhay3":[219,1806,283,236],"chay1":[504,1806,238,232],"chay5":[744,1806,195,232],"chay4":[941,1806,208,231],"guc2":[1151,1806,205,230],"sd0":[1358,1806,247,229],"bp5":[1607,1806,252,227],"chay0":[0,2047,266,226],"chay3":[268,2047,212,222],"va1":[482,2047,284,221],"tt2":[768,2047,233,214],"lc2":[1003,2047,275,205],"guc4":[1280,2047,481,151]}},"nv7":{"u":"@@anh/BDA/nv7_u.webp@@","m":{"lc4":[0,0,206,351],"guc0":[208,0,284,321],"nhay1":[494,0,278,316],"sd3":[774,0,222,315],"sd4":[998,0,223,313],"bp4":[1223,0,259,312],"lc5":[1484,0,237,312],"va2":[1723,0,194,310],"va4":[0,353,210,310],"tt5":[212,353,247,307],"dau0":[461,353,222,307],"don4":[685,353,213,305],"dg3":[900,353,197,305],"bp3":[1099,353,232,304],"dg2":[1333,353,203,304],"dg4":[1538,353,205,304],"dg5":[0,665,260,304],"va3":[262,665,253,304],"dau1":[517,665,246,303],"dg1":[765,665,269,302],"dung0":[1036,665,160,301],"lc0":[1198,665,232,301],"dg0":[1432,665,181,301],"tt1":[1615,665,262,301],"don0":[0,971,236,299],"sd2":[238,971,253,299],"lc3":[493,971,242,297],"tt0":[737,971,217,296],"don2":[956,971,211,294],"don1":[1169,971,250,292],"don3":[1421,971,217,290],"bp0":[1640,971,230,284],"tt4":[0,1272,228,284],"don5":[230,1272,232,283],"bp2":[464,1272,236,281],"nhay2":[702,1272,299,281],"va5":[1003,1272,248,279],"nhay0":[1253,1272,236,279],"sd5":[1491,1272,258,277],"guc1":[0,1558,253,275],"bp1":[255,1558,296,270],"lc1":[553,1558,197,269],"va0":[752,1558,214,267],"sd1":[968,1558,310,266],"tt3":[1280,1558,269,262],"chay2":[1551,1558,211,254],"bp5":[0,1835,239,253],"chay5":[241,1835,196,252],"guc3":[439,1835,402,251],"chay4":[843,1835,202,249],"sd0":[1047,1835,241,249],"chay1":[1290,1835,247,248],"chay0":[1539,1835,271,243],"nhay3":[0,2090,302,243],"chay3":[304,2090,205,240],"tt2":[511,2090,233,239],"guc2":[746,2090,262,232],"va1":[1010,2090,287,224],"lc2":[1299,2090,263,208],"guc4":[0,2335,449,151]}},"va":{"u":"@@anh/BDA/va_u.webp@@","m":{"guc2":[0,0,112,189],"guc1":[114,0,8,170],"dau1":[124,0,139,155],"chay2":[265,0,125,151],"sd1":[392,0,133,149],"nhay3":[527,0,139,147],"dung0":[668,0,121,146],"tt2":[791,0,26,145],"chay1":[819,0,112,144],"tt1":[0,191,122,141],"sd5":[124,191,121,140],"dg5":[247,191,99,137],"dg4":[348,191,118,132],"dg2":[468,191,46,126],"guc0":[516,191,125,125],"chay3":[643,191,113,124],"chay4":[758,191,113,124],"sd3":[873,191,114,123],"dg0":[0,334,126,119],"sd0":[128,334,69,117],"tt0":[199,334,120,114],"tt4":[321,334,127,113],"chay0":[450,334,103,111],"don5":[555,334,116,109],"sd2":[673,334,64,104],"chay5":[739,334,84,96],"sd4":[825,334,101,94],"bp0":[928,334,87,93],"nhay0":[0,455,107,89],"va5":[109,455,67,87],"don0":[178,455,79,85],"tt3":[259,455,59,77],"bp1":[320,455,90,75],"nhay1":[412,455,86,75],"bp2":[500,455,156,73],"lc1":[658,455,115,71],"nhay2":[775,455,68,59],"dg1":[845,455,62,58],"dau0":[0,546,143,58],"don2":[145,546,104,36],"lc2":[251,546,8,36],"va2":[261,546,41,36],"lc3":[304,546,10,34],"lc5":[316,546,81,34],"don4":[399,546,51,27],"lc0":[452,546,44,26],"lc4":[498,546,46,25],"guc4":[546,546,59,24],"don1":[607,546,63,23],"dg3":[672,546,57,23],"va4":[731,546,35,20],"bp3":[768,546,72,19],"tt5":[842,546,13,19],"va0":[857,546,36,17],"va3":[895,546,68,13],"bp5":[0,606,84,10],"bp4":[86,606,7,9],"va1":[95,606,52,7],"don3":[149,606,3,2],"guc3":[154,606,9,2]}},"va7":{"u":"@@anh/BDA/va7_u.webp@@","m":{"guc2":[0,0,157,200],"guc1":[159,0,8,170],"sd1":[169,0,136,150],"sd5":[307,0,123,149],"tt2":[432,0,26,146],"nhay3":[460,0,140,146],"sd3":[602,0,140,145],"guc0":[744,0,124,143],"chay1":[870,0,99,141],"sd0":[0,202,82,139],"dg2":[84,202,47,138],"dg5":[133,202,93,134],"chay2":[228,202,106,131],"dau1":[336,202,102,125],"dg4":[440,202,104,124],"bp0":[546,202,92,118],"tt1":[640,202,113,118],"don5":[755,202,119,117],"chay0":[876,202,95,116],"chay4":[0,343,105,116],"tt4":[107,343,118,116],"chay3":[227,343,107,114],"tt0":[336,343,122,113],"dg0":[460,343,113,110],"dung0":[575,343,86,109],"chay5":[663,343,96,109],"sd4":[761,343,99,90],"nhay1":[862,343,98,86],"don0":[0,461,79,81],"va5":[81,461,61,79],"bp1":[144,461,89,75],"bp2":[235,461,158,73],"tt3":[395,461,56,69],"don4":[453,461,99,64],"sd2":[554,461,41,62],"nhay0":[597,461,72,61],"nhay2":[671,461,64,56],"dau0":[737,461,115,50],"dg3":[854,461,60,47],"don2":[916,461,102,36],"lc2":[0,544,8,36],"lc3":[10,544,12,36],"lc1":[24,544,71,35],"va2":[97,544,44,35],"lc5":[143,544,81,34],"lc0":[226,544,44,28],"lc4":[272,544,46,26],"dg1":[320,544,27,26],"va4":[349,544,38,24],"don1":[389,544,63,23],"bp3":[454,544,73,20],"va0":[529,544,36,19],"tt5":[567,544,14,19],"don3":[583,544,20,16],"va3":[605,544,69,13],"guc4":[676,544,30,12],"bp5":[708,544,85,11],"bp4":[795,544,7,9],"va1":[804,544,20,5],"guc3":[826,544,11,4]}},"riu":{"u":"@@anh/BDA/riu_u.webp@@","m":{"12":[0,0,460,138],"11":[462,0,460,118],"10":[0,140,460,108],"09":[462,140,460,82],"05":[0,250,460,81],"03":[462,250,460,79],"08":[0,333,460,79],"01":[462,333,460,78],"07":[0,414,460,78],"06":[462,414,460,77],"00":[0,494,460,76],"02":[462,494,460,66],"04":[0,572,460,65]}},"fx":{"u":"@@anh/BDA/fx_u.webp@@","m":{"ks3":[0,0,95,429],"ks4":[97,0,294,429],"va3":[393,0,320,320],"va4":[715,0,317,319],"vt2":[1034,0,224,318],"ks5":[1260,0,240,309],"c73":[1502,0,315,309],"dg3":[0,431,327,308],"dm0":[329,431,54,307],"sd0":[385,431,250,306],"sd4":[637,431,300,305],"c74":[939,431,131,303],"dg4":[1072,431,302,296],"c72":[1376,431,312,295],"c70":[0,741,299,294],"at4":[301,741,247,280],"vn1":[550,741,258,279],"c71":[810,741,275,277],"tp3":[1087,741,326,275],"dm1":[1415,741,234,272],"lc3":[0,1037,306,271],"at3":[308,1037,132,270],"dg2":[442,1037,299,270],"va0":[743,1037,271,270],"ba2":[1016,1037,297,270],"va1":[1315,1037,268,269],"ba3":[0,1310,326,267],"at1":[328,1310,139,266],"tp2":[469,1310,302,262],"sd3":[773,1310,291,262],"dm4":[1066,1310,249,262],"ba4":[1317,1310,307,261],"dm5":[1626,1310,256,260],"sd5":[0,1579,248,254],"vn2":[250,1579,315,254],"at0":[567,1579,272,252],"vt4":[841,1579,251,250],"at5":[1094,1579,259,249],"lc2":[1355,1579,293,247],"bp4":[0,1835,318,244],"ba5":[320,1835,266,242],"lc4":[588,1835,307,241],"tp1":[897,1835,302,239],"tp4":[1201,1835,304,239],"dg0":[1507,1835,229,239],"dg1":[0,2081,264,232],"tp0":[266,2081,271,229],"tp5":[539,2081,274,226],"vt1":[815,2081,290,225],"va5":[1107,2081,274,225],"bp1":[1383,2081,253,222],"bp2":[1638,2081,259,222],"dm3":[0,2315,212,214],"vt5":[214,2315,244,212],"ks2":[460,2315,305,206],"at2":[767,2315,148,205],"dm2":[917,2315,414,200],"lc1":[1333,2315,302,197],"ks1":[0,2531,301,196],"ba1":[303,2531,198,186],"vv3":[503,2531,293,177],"vt0":[798,2531,341,174],"vv0":[1141,2531,303,174],"ks0":[1446,2531,228,173],"vt3":[1676,2531,164,170],"vv5":[0,2729,276,166],"vv4":[278,2729,279,164],"bp5":[559,2729,216,158],"bp0":[777,2729,254,148],"vn5":[1033,2729,115,146],"vv2":[1150,2729,232,140],"dg5":[1384,2729,76,134],"vn4":[1462,2729,271,130],"c75":[0,2897,398,130],"ba0":[400,2897,110,129],"sd2":[512,2897,288,126],"vn3":[802,2897,261,124],"vv1":[1065,2897,244,124],"bp3":[1311,2897,304,103],"vn0":[1617,2897,272,84],"lc0":[0,3029,198,82],"sd1":[200,3029,290,75],"va2":[492,3029,313,65],"lc5":[807,3029,243,36]},"o":{"vt0":[170.4,87.2],"vt1":[145.2,112.4],"vt2":[112.0,158.8],"vt3":[82.0,85.2],"vt4":[125.6,125.2],"vt5":[122.0,106.0],"bp0":[127.2,74.0],"bp1":[126.4,110.8],"bp2":[129.6,110.8],"bp3":[152.0,100.0],"bp4":[158.8,122.0],"bp5":[108.0,78.8],"tp0":[135.6,114.4],"tp1":[151.2,119.6],"tp2":[150.8,131.2],"tp3":[162.8,137.6],"tp4":[152.0,119.6],"tp5":[136.8,112.8],"lc0":[98.8,45.6],"lc1":[151.2,172.0],"lc2":[146.4,225.6],"lc3":[152.8,249.6],"lc4":[153.6,216.0],"lc5":[121.6,15.2],"ks0":[114.0,86.4],"ks1":[150.4,98.0],"ks2":[152.4,182.4],"ks3":[47.6,214.4],"ks4":[147.2,214.4],"ks5":[120.0,154.4],"sd0":[124.8,152.8],"sd1":[144.8,37.6],"sd2":[144.0,62.8],"sd3":[145.6,130.8],"sd4":[150.0,152.4],"sd5":[124.0,127.2],"at0":[136.0,242.4],"at1":[69.6,256.8],"at2":[74.0,102.4],"at3":[66.0,135.2],"at4":[123.6,140.0],"at5":[129.6,124.4],"dg0":[114.4,119.6],"dg1":[132.0,116.0],"dg2":[149.6,135.2],"dg3":[163.6,154.0],"dg4":[150.8,148.0],"dg5":[38.0,66.8],"va0":[135.6,134.8],"va1":[134.0,134.4],"va2":[156.4,32.4],"va3":[160.0,160.0],"va4":[158.4,159.6],"va5":[137.2,112.4],"vn0":[136.0,72.8],"vn1":[128.8,276.0],"vn2":[157.6,250.4],"vn3":[130.4,76.0],"vn4":[135.6,84.0],"vn5":[57.6,72.8],"ba0":[55.2,64.4],"ba1":[98.8,93.2],"ba2":[148.4,134.8],"ba3":[163.2,133.6],"ba4":[153.6,130.4],"ba5":[132.8,121.2],"vv0":[151.6,86.8],"vv1":[122.0,121.6],"vv2":[116.0,135.2],"vv3":[146.4,88.4],"vv4":[139.6,159.2],"vv5":[138.0,161.6],"dm0":[27.2,153.6],"dm1":[116.8,136.0],"dm2":[206.8,100.0],"dm3":[106.0,106.8],"dm4":[124.4,130.8],"dm5":[128.0,130.0],"c70":[149.6,147.2],"c71":[137.6,138.4],"c72":[156.0,147.6],"c73":[157.6,154.4],"c74":[65.6,151.6],"c75":[199.2,127.2]}},"nvm":{"dung0":[94.9,300.0,-68.3,-174.7,57.1,-56.7,1,-70.8,-178.2],"chay0":[166.9,226.5,-72.8,-182.6,37.8,-43.3,1,-63.9,-168.5],"chay1":[149.6,230.5,-75.2,-187.8,34.6,-47.2,1,-71.6,-174.5],"chay2":[131.2,254.5,-71.5,-207.3,42.3,-74.7,1,-77.2,-209.5],"chay3":[119.4,221.5,-59.4,-162.5,55.5,-32.8,1,-59.4,-159.5],"chay4":[114.6,229.5,-59.0,-174.2,57.8,-44.5,1,-55.6,-168.5],"chay5":[113.3,236.5,-89.8,-212.1,22.4,-78.3,1,-67.3,-182.5],"don0":[149.6,291.9,-57.8,-147.4,-171.9,-91.9,-1,-135.6,-151.1],"don1":[141.5,284.4,59.0,-152.4,190.9,-184.1,1,54.8,-168.1],"don2":[127.4,288.1,61.0,-224.7,-113.9,-273.5,1,-54.1,-258.5],"don3":[94.1,288.1,81.3,-209.8,172.5,-305.8,1,117.8,-250.4],"don4":[63.3,303.0,83.5,-305.4,-60.2,-248.0,1,13.7,-300.0],"don5":[144.1,268.9,-40.8,-142.2,87.1,-67.0,1,-42.6,-145.2],"bp0":[116.7,274.1,56.1,-152.0,-62.3,-285.1,1,-25.6,-240.7],"bp1":[150.7,268.1,66.1,-192.6,201.8,-81.9,1,64.1,-194.1],"bp2":[135.6,268.1,36.4,-109.8,-138.1,-167.4,-1,-117.8,-177.8],"bp3":[133.7,294.1,2.9,-205.9,-155.9,-236.7,1,-67.0,-220.7],"bp4":[109.3,306.7,27.8,-236.0,172.6,-238.1,1,108.5,-240.0],"bp5":[134.8,225.9,27.4,-101.4,183.8,-105.0,1,25.9,-106.7],"lc0":[113.8,300.0,72.3,-303.5,-89.3,-224.7,1,10.9,-296.9],"lc1":[130.9,267.3,70.9,-269.0,-93.2,-203.9,1,-60.0,-264.2],"lc2":[148.8,204.2,117.5,-180.8,116.5,-0.9,-1,113.0,-148.1],"lc3":[136.0,293.8,87.0,-188.4,47.5,-368.3,1,61.9,-291.4],"lc4":[125.1,349.9,25.5,-351.8,-140.5,-278.6,1,-34.7,-346.8],"lc5":[115.7,310.9,15.6,-90.8,186.5,-37.0,1,14.4,-95.1],"sd0":[133.7,228.1,-108.6,-181.4,-23.9,-46.5,1,-86.3,-142.2],"sd1":[154.1,264.4,-82.6,-209.3,50.0,-87.9,1,-85.2,-211.9],"sd2":[117.0,296.3,-39.1,-155.2,-126.6,-293.0,-1,-100.0,-255.6],"sd3":[144.4,304.4,-105.1,-186.0,34.2,-65.8,1,-108.1,-188.9],"sd4":[130.7,297.0,-71.8,-159.1,34.2,-56.7,1,-66.3,-154.1],"sd5":[123.0,259.3,-87.3,-192.0,33.0,-40.5,1,-88.9,-192.6],"dg0":[111.8,291.3,-77.2,-165.5,55.7,-76.3,1,-74.6,-167.5],"dg1":[150.7,300.0,-56.1,-131.0,-171.7,-239.4,-1,-115.0,-185.7],"dg2":[99.8,301.5,90.5,-174.8,87.7,-9.0,1,48.8,-176.2],"dg3":[116.1,300.0,36.3,-232.9,-92.6,-273.4,1,-41.1,-259.2],"dg4":[119.8,295.6,-81.7,-180.8,31.3,-80.8,1,-86.3,-185.7],"dg5":[123.4,297.1,-102.2,-206.2,0.8,-89.5,1,-97.9,-201.0],"va0":[125.2,270.4,-0.0,7.4,147.7,-43.8,1,34.1,-20.7],"va1":[112.6,220.7,111.1,-136.2,277.7,-136.4,1,115.6,-140.7],"va2":[107.4,308.9,23.2,-322.9,-101.5,-219.2,1,-36.3,-306.7],"va3":[135.6,295.6,-57.8,-179.9,-204.4,-179.4,1,-122.2,-185.9],"va4":[104.4,308.9,63.0,-311.7,-62.3,-258.6,1,8.1,-305.9],"va5":[133.3,271.1,-41.9,-168.4,-141.2,-84.0,-1,-109.6,-168.1],"tt0":[135.4,286.1,-65.8,-115.6,96.6,-263.0,1,-68.0,-226.1],"tt1":[118.5,300.7,-80.6,-176.2,41.2,-57.8,1,-82.7,-178.5],"tt2":[116.3,213.7,104.4,-172.7,103.6,2.1,-1,82.0,-152.2],"tt3":[84.5,251.7,3.5,-181.1,-93.4,-69.3,1,-80.9,-150.0],"tt4":[132.8,270.7,-86.9,-168.3,46.5,-65.6,1,-90.4,-173.4],"tt5":[131.7,300.0,73.5,-171.8,133.6,-335.4,1,98.8,-268.5],"nhay0":[120.0,275.7,16.2,-104.7,-149.5,-236.2,-1,-87.9,-190.0],"nhay1":[137.1,310.7,-6.8,-189.7,-149.3,-68.4,-1,-89.3,-192.1],"nhay2":[158.6,284.3,-35.1,-225.3,-184.0,-103.8,1,-100.0,-227.9],"nhay3":[139.3,235.7,-81.6,-160.5,54.1,-6.9,1,-84.3,-163.6],"dau0":[135.5,292.4,-73.1,-136.2,111.1,-204.7,1,-74.3,-191.3],"dau1":[102.8,293.3,-33.8,-179.0,108.5,-40.1,1,-35.7,-180.4],"guc0":[154.0,316.7,-112.4,-189.5,7.7,-53.3,1,-117.6,-194.4],"guc1":[128.5,265.0,109.8,-174.8,112.5,2.6,-1,105.2,-176.9],"guc2":[100.1,229.4,-14.5,-218.8,-126.2,-10.8,1,-98.7,-222.8],"guc3":[180.6,244.7,-116.9,-9.3,38.1,9.7,1,11.7,-8.7],"guc4":[223.5,149.3,53.9,-8.5,-149.3,-14.5,-1,-104.1,-30.6]},"nvm7":{"dung0":[95.3,300.4,-68.0,-174.5,55.2,-54.0,1,-36.4,-141.2],"chay0":[172.9,243.5,-71.8,-181.6,37.3,-43.7,1,-55.9,-156.5],"chay1":[157.6,246.5,-74.5,-186.7,34.6,-47.2,1,-57.6,-163.5],"chay2":[125.2,269.5,-70.6,-206.1,41.8,-75.4,1,-57.2,-188.5],"chay3":[112.4,238.5,-58.5,-160.4,55.1,-33.6,1,-49.4,-149.5],"chay4":[108.6,246.5,-57.9,-173.2,57.1,-44.8,1,-47.6,-160.5],"chay5":[112.3,255.5,-89.5,-211.3,23.7,-78.4,1,-77.3,-193.5],"don0":[143.0,298.5,-58.0,-147.1,-171.3,-92.1,-1,-135.6,-151.9],"don1":[129.6,290.4,59.1,-152.4,190.2,-184.0,1,54.8,-168.1],"don2":[119.3,292.6,60.8,-224.6,-113.2,-273.2,1,-52.6,-258.5],"don3":[91.1,288.9,81.7,-210.1,172.5,-305.8,1,100.7,-251.1],"don4":[56.7,303.0,83.3,-305.3,-60.2,-248.0,1,-31.5,-300.0],"don5":[128.5,281.5,-41.5,-142.2,87.1,-67.1,1,-45.6,-147.4],"bp0":[116.7,283.7,55.8,-152.4,-62.3,-285.1,1,-30.0,-265.9],"bp1":[139.6,268.9,66.0,-192.4,201.8,-81.9,1,64.8,-194.1],"bp2":[128.1,279.3,36.6,-109.7,-138.1,-167.5,-1,-119.3,-177.8],"bp3":[127.8,302.2,3.9,-205.7,-155.9,-236.7,1,-67.0,-221.5],"bp4":[109.3,308.9,27.6,-235.3,172.4,-238.5,1,108.5,-240.0],"bp5":[122.2,251.9,27.4,-101.3,183.8,-105.0,1,25.2,-107.4],"lc0":[103.6,300.0,71.7,-303.1,-89.4,-224.8,1,10.9,-296.9],"lc1":[111.4,268.1,70.2,-268.7,-93.1,-203.8,1,-14.0,-264.2],"lc2":[135.6,207.3,117.4,-180.0,116.8,-0.9,-1,113.0,-148.1],"lc3":[136.0,293.8,86.9,-189.2,47.5,-368.3,1,60.4,-292.2],"lc4":[125.8,349.9,25.2,-351.6,-140.5,-278.6,1,-34.7,-346.8],"lc5":[118.1,310.9,15.8,-90.7,185.8,-37.3,1,14.4,-95.1],"sd0":[127.0,248.1,-108.5,-181.1,-23.4,-45.6,1,-98.9,-163.7],"sd1":[165.2,264.4,-82.5,-209.4,50.0,-87.8,1,-86.7,-213.3],"sd2":[163.0,297.8,-38.8,-154.9,-126.3,-292.4,-1,-76.3,-213.3],"sd3":[138.5,311.9,-104.2,-184.8,34.1,-65.8,1,-107.4,-188.9],"sd4":[130.7,310.4,-72.1,-159.5,33.8,-56.9,1,-65.6,-154.1],"sd5":[123.0,276.3,-87.4,-191.9,33.7,-39.8,1,-88.9,-192.6],"dg0":[111.8,299.3,-76.9,-165.2,56.2,-75.9,1,-61.5,-157.3],"dg1":[157.3,300.7,-57.3,-132.0,-171.6,-239.4,-1,-113.6,-185.0],"dg2":[99.8,302.9,90.4,-174.8,87.7,-9.7,1,48.1,-176.2],"dg3":[116.1,302.9,37.1,-232.9,-91.9,-272.9,1,-44.8,-283.3],"dg4":[114.7,301.5,-81.4,-180.5,33.1,-78.8,1,-71.0,-171.8],"dg5":[118.3,301.5,-102.2,-206.3,1.6,-88.9,1,-92.1,-197.3],"va0":[125.2,265.9,-0.0,7.4,147.8,-43.8,1,34.1,-20.7],"va1":[115.6,223.7,111.1,-136.0,277.7,-136.6,1,147.4,-138.5],"va2":[91.9,308.9,22.9,-322.5,-101.5,-219.2,1,-36.3,-305.9],"va3":[145.2,303.0,-58.5,-179.9,-204.4,-179.4,1,-122.2,-185.9],"va4":[100.0,308.9,63.1,-311.6,-62.3,-258.5,1,5.2,-305.2],"va5":[122.2,277.8,-42.0,-168.4,-141.1,-83.8,-1,-103.0,-168.1],"tt0":[128.0,294.1,-64.4,-116.3,96.4,-263.2,1,-69.5,-223.2],"tt1":[111.2,300.0,-78.8,-173.7,41.0,-57.7,1,-73.2,-168.3],"tt2":[116.3,233.4,104.4,-172.7,103.5,2.1,-1,82.0,-152.9],"tt3":[82.3,261.2,3.9,-180.6,-93.9,-69.5,1,-77.2,-150.0],"tt4":[122.6,282.4,-85.9,-167.7,45.5,-65.9,1,-75.0,-161.0],"tt5":[131.7,304.4,73.6,-172.0,133.6,-335.4,1,98.0,-267.8],"nhay0":[105.7,277.9,-9.4,-124.7,-149.3,-236.3,-1,-78.6,-181.4],"nhay1":[147.1,315.0,-7.5,-188.9,-149.0,-68.8,-1,-100.7,-193.6],"nhay2":[158.6,280.7,-36.6,-224.7,-183.7,-103.6,1,-104.3,-221.4],"nhay3":[158.6,242.1,-81.0,-159.7,54.0,-6.8,1,-86.4,-162.9],"dau0":[127.6,306.3,-72.9,-137.3,110.4,-206.2,1,-46.6,-191.3],"dau1":[87.3,302.5,-35.2,-179.2,109.7,-41.9,1,1.3,-150.2],"guc0":[156.9,319.7,-112.6,-189.3,7.7,-53.4,1,-115.4,-192.2],"guc1":[128.5,273.8,109.9,-174.1,112.6,2.6,-1,105.2,-176.9],"guc2":[144.5,229.4,-14.3,-218.6,-126.4,-10.8,1,-143.1,-222.8],"guc3":[180.6,250.5,-116.9,-9.3,38.1,9.7,1,12.4,-8.7],"guc4":[190.8,149.3,53.9,-8.5,-149.3,-14.5,-1,-74.3,-18.9]},"gt":{"00":29.7,"01":30.8,"02":26.7,"03":33.4,"04":24.2,"05":31.4,"06":31.5,"07":33.2,"08":34.3,"09":33.3,"10":45.8,"11":46.1,"12":54.3},"i":{"mat7":"@@anh/BDA/i_mat7.webp@@","mat":"@@anh/BDA/i_mat.webp@@","bp":"@@anh/BDA/i_bp.webp@@","b0":"@@anh/BDA/i_b0.webp@@","tp":"@@anh/BDA/i_tp.webp@@","lc":"@@anh/BDA/i_lc.webp@@","ks":"@@anh/BDA/i_ks.webp@@","b1":"@@anh/BDA/i_b1.webp@@","sd":"@@anh/BDA/i_sd.webp@@","at":"@@anh/BDA/i_at.webp@@","dg":"@@anh/BDA/i_dg.webp@@","va":"@@anh/BDA/i_va.webp@@","vn":"@@anh/BDA/i_vn.webp@@","b2":"@@anh/BDA/i_b2.webp@@","tt":"@@anh/BDA/i_tt.webp@@","ba":"@@anh/BDA/i_ba.webp@@","vv":"@@anh/BDA/i_vv.webp@@","d00":"@@anh/BDA/i_d00.webp@@","d01":"@@anh/BDA/i_d01.webp@@","d02":"@@anh/BDA/i_d02.webp@@","d03":"@@anh/BDA/i_d03.webp@@","d04":"@@anh/BDA/i_d04.webp@@","d05":"@@anh/BDA/i_d05.webp@@","d06":"@@anh/BDA/i_d06.webp@@","d07":"@@anh/BDA/i_d07.webp@@","d08":"@@anh/BDA/i_d08.webp@@","d09":"@@anh/BDA/i_d09.webp@@","d10":"@@anh/BDA/i_d10.webp@@","d11":"@@anh/BDA/i_d11.webp@@","d12":"@@anh/BDA/i_d12.webp@@"},"icc":[180,0,174,174],"mat":{"dung0":[7.1,-260.0],"chay0":[58.1,-196.5],"chay1":[60.4,-200.5],"chay2":[58.8,-224.5],"chay3":[55.6,-191.5],"chay4":[60.4,-199.5],"chay5":[56.7,-206.5],"don0":[10.4,-251.9],"don1":[45.5,-249.4],"don2":[17.6,-253.1],"don3":[35.9,-258.1],"don4":[61.7,-238.0],"don5":[35.9,-228.9],"bp0":[58.3,-239.1],"bp1":[89.3,-228.1],"bp2":[64.4,-233.1],"bp3":[36.3,-259.1],"bp5":[75.2,-185.9],"lc0":[61.2,-250.0],"lc1":[59.1,-207.3],"lc2":[66.2,-174.2],"lc3":[4.0,-253.8],"lc4":[14.9,-274.9],"lc5":[89.3,-185.9],"sd0":[66.3,-188.1],"sd1":[120.9,-219.4],"sd2":[-7.0,-256.3],"sd3":[20.6,-264.4],"sd4":[34.3,-257.0],"sd5":[97.0,-224.3],"dg0":[13.2,-246.3],"dg1":[14.3,-260.0],"dg2":[20.2,-266.5],"dg3":[18.9,-260.0],"dg4":[30.2,-255.6],"dg5":[26.6,-257.1],"nhay0":[70.0,-240.7],"nhay1":[72.9,-270.7],"nhay2":[71.4,-209.3],"nhay3":[105.7,-170.7],"tt0":[29.6,-246.1],"tt1":[1.5,-260.7],"tt2":[73.7,-168.7],"tt3":[125.5,-206.7],"tt4":[57.2,-230.7],"tt5":[3.3,-260.0],"va0":[54.8,-90.4],"va1":[97.4,-185.7],"va2":[22.6,-258.9],"va4":[30.6,-233.9],"va5":[96.7,-226.1],"dau0":[34.5,-252.4],"dau1":[102.2,-248.3],"guc0":[-9.0,-276.7],"guc1":[56.5,-220.0]},"ho":{"u":"@@anh/BDA/ho_u.webp@@"}};
// ----- A1. Hình đứng cho màn chọn, màn tiêu đề -----
SKIN_NHO.bd=BDA.i.mat;
HERO_SKIN.bd=(function(){var q=.62;return {q:q,cw:260,ch:226,chanX:124,chanY:204,cao:300*q*82/90,src:BDA.nv.u}})();
var BD_LUOI={idle:["dung0","dung0","dung0","dung0"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don4","don0","don1","don2","don3","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["bp0","bp1","bp2","dg0","dg1","dg2"]};
// BDA.nvm[k] = [neo x, neo y trong ảnh, cán x,y, đầu rìu x,y, phía lưỡi, miếng vá x,y], px của tấm gốc (người cao 300), tính từ bàn chân. nvm7: bộ của danh hiệu cuối.
// Thứ tự vẽ: miếng vá, rìu, thân. Chỗ rìu nằm trước thân đã khoét sẵn trong ảnh thân
function bdVeRiu(c,anh,m,g,le){var w=BDA.riu.m[g],s=186/w[2],l=le||0;c.save();c.translate(m[4],m[5]);c.rotate(Math.atan2(m[5]-m[3],m[4]-m[2]));c.scale(s,s*m[6]);if(le)c.drawImage(anh,-w[2]-l,-BDA.gt[g]-l);else c.drawImage(anh,w[0],w[1],w[2],w[3],-w[2],-BDA.gt[g],w[2],w[3]);c.restore()}
function bdVeNguoi(c,A,k,g,b,lua){var q=BDA["nv"+b].m[k],m=BDA["nvm"+b][k],v=BDA["va"+b].m[k];if(v)c.drawImage(A.va,v[0],v[1],v[2],v[3],m[7],m[8],v[2],v[3]);
 if(lua)bdVeRiu(c,lua,m,g,26);bdVeRiu(c,A.riu,m,g);c.drawImage(A.nv,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2],q[3]);if(A.ho)c.drawImage(A.ho,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2],q[3])}
(function(){var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="bd")return _skinNap(ma);var s=HERO_SKIN.bd,o=skinSan.bd;if(!o)o=skinSan.bd={anh:null,A:{nv:newImg(s.src),riu:newImg(BDA.riu.u),va:newImg(BDA.va.u)},s:s,S:s};
 if(!o.anh&&qdCo(o.A.nv)&&qdCo(o.A.riu)&&qdCo(o.A.va)){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(BD_LUOI).forEach(function(h){BD_LUOI[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);bdVeNguoi(g,o.A,k,"01","");g.restore()})});o.anh=c;o.A=null}
 return o.anh?o:null}})();

// ----- A2. Mở khóa: xong Hồi 7 bằng nhân vật bất kỳ là mở cho cả máy, không khóa lại. Khóa dùng chung nằm ngoài mọi ô save -----
var BD_KHOA="tamquoc_bd_mo",bdChoCanh=false;
function bdXong7(d){return !!d&&(!!(d.danhHieu&&d.danhHieu.mo>=7)||!!(d.quests&&d.quests.binh_an&&d.quests.binh_an.s==="done"))}
function bdGhiMo(){try{window.localStorage.setItem(BD_KHOA,"1")}catch(e){}}
function bdDaMo(){try{var L=window.localStorage;if(L.getItem(BD_KHOA)==="1")return true;
  for(var i=1;i<NV_DS.length;i++){var d=null;try{d=JSON.parse(L.getItem(SAVE_KEY+(i>1?"__o"+i:""))||"null")}catch(e){}if(bdXong7(d)){bdGhiMo();return true}}}catch(e){}return false}
NV_DS[8].khoa=function(){return !bdDaMo()};
// thẻ còn khóa: bóng đen, chỉ thấy hai mắt (N.mat trong NV_DS)
function bdBong(c,N){var o=skinNap(N.hinh);if(!o){if(c.isConnected)setTimeout(function(){bdBong(c,N)},120);return}
 var g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);mdHero(g,N.hinh,"idle",0,c.width/2,c.height-10,c.height-34,1);g.globalCompositeOperation="source-atop";g.fillStyle="#0a0608";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="source-over";
 N.mat.forEach(function(p){var r=g.createRadialGradient(p[0],p[1],0,p[0],p[1],7);r.addColorStop(0,"#ffd27a");r.addColorStop(.3,"#ff8a1e");r.addColorStop(1,"rgba(255,90,10,0)");g.fillStyle=r;g.fillRect(p[0]-7,p[1]-7,14,14)})}
(function(){
 var _fq=finishQuest;finishQuest=function(id){var truoc=id==="binh_an"&&bdDaMo(),ok=_fq(id);if(ok&&id==="binh_an"&&!truoc){bdGhiMo();bdChoCanh=true}return ok};
 var _nhip=truyenNhip;truyenNhip=function(){if(bdChoCanh&&!dialogOpen&&!pb&&!bmHt&&!player.dead){bdChoCanh=false;canhMo("bd_mo");return}_nhip()};
 var s=mk("style");s.textContent=".nvThe.khoa{border-color:#4a3a34;background:linear-gradient(150deg,#1a1012,#0d090c 70%)}.nvThe.khoa canvas{filter:none}.nvThe.khoa .nvChu b{color:#d8b9a4}.nvThe.khoa em{background:#2a2023;border-color:#6d5a52;color:#d9c8b8}.nvThe.khoa.rung .nvChu small{color:#ffb45e}";document.head.appendChild(s);
})();

// ----- B. BẠCH DIỆM -----
if(BDG){(function(){
// Số để chỉnh. he: hệ công nền · chi: chí mạng gốc, mỗi điểm DEX, mỗi 1% vượt mức gốc thêm bao nhiêu sát thương chí mạng · doat: Đoạt Mệnh [tỉ lệ, giây bất tử, cộng dồn tối đa]
// anh: phân thân [giây, phần sát thương gốc, thêm mỗi cấp] · an: phần thưởng đòn mở từ Ẩn Tức [gốc, mỗi cấp] · nang: đòn từ chừng này HP tối đa trở lên là đòn nặng với Thế Thân
var C={he:.85,chi:[.5,.001,.5],doat:[.3,3,15],nhan:.05,cot:.05,mao:[8,.5],anh:[10,.1,.016],an:[.35,.05],nang:.12,lan:[1.1,1.1,1.7],nham:.25};
var S={ten:[],a:null,don:null,n:0,hu:[],sau:[],bong:[],hat:[],day:[],anh:[],vet:[],pose:"dung0",gio:0,toi:0,lan:0,hs:1,an:0,anX:0,bt:0,btCu:0,btD:-9,theT:0,camT:0,xoa:0,ranh:0,cn:0,diet:0};
var K=88/300,ANH={},MUC=null,muc="#17090a";
["nv","nv7","va","va7","riu","fx","ho"].forEach(function(k){if(k==="nv7"||k==="va7"||k==="ho")return;ANH[k]=newImg(BDA[k].u)});
function them7(k){return ANH[k]||(ANH[k]=newImg(BDA[k].u))}
function co(i){return !!i&&(i.getContext?i.width>0:i.complete&&i.naturalWidth>0)}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function nguc(){return chan()-50}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function tran(){return !!(pb&&pb.moMan)}
function bac(){return tran()?0:danhHieu.mo}
function an_(){return S.an>S.gio&&!player.dead}
function bt_(){return S.bt>S.gio&&!player.dead}

// ----- 1. Kỹ năng -----
skillBranches.length=0;skillBranches.push({id:"phu",name:"PHỦ",note:"Rìu, đòn nặng",color:"#ff8a4c"},{id:"ansat",name:"ẨN",note:"Ẩn mình, dịch chuyển, chí mạng",color:"#e0455a"},{id:"anhthan",name:"ẢNH",note:"Phân thân, thế thân",color:"#d9a06a"});
skillDefs.length=0;[
 {id:"bdPhong",ic:"bp",branch:"phu",name:"Bổ Phong",icon:"🪓",kind:"active",mobile:false,req:1,step:2,max:5,mp:8,cd:3.2,dur:.36,impact:.01,range:290,mult:h(2,.16),effect:function(r){return "Bổ rìu ra lưỡi gió bay 270px, "+pct(this.mult(r))+" sát thương mọi quái trên đường."}},
 {id:"bdNhan",ic:"b0",branch:"phu",name:"Thú Nhãn",icon:"👁️",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(C.nhan*r)+" mọi sát thương."}},
 {id:"bdToan",ic:"tp",branch:"phu",name:"Toàn Phủ",icon:"🌀",kind:"active",req:8,step:2,max:5,mp:18,cd:9,dur:.52,impact:.01,range:152,mult:h(2.75,.21),effect:function(r){return "Xoay rìu quanh người 152px, "+pct(this.mult(r))+" sát thương, đẩy lùi quái."}},
 {id:"bdLiet",ic:"lc",branch:"phu",name:"Liệt Cốt",icon:"🦴",kind:"active",req:14,step:2,max:5,mp:16,cd:10,dur:.72,impact:.01,range:250,mult:h(3,.24),effect:function(r){return "Nhảy tới chỗ đông quái giáng rìu, "+pct(this.mult(r))+" sát thương quanh 128px, choáng 1 giây. Boss không bị choáng."}},
 {id:"bdKhai",ic:"ks",branch:"phu",name:"Khai Sơn",icon:"⛰️",kind:"active",ult:true,req:35,step:8,max:3,mp:45,cd:50,dur:1.72,impact:.01,range:590,mult:h(14,2),effect:function(r){return "TUYỆT KỸ · Rìu khổng lồ bổ nứt mặt đất 590px phía trước, "+pct(this.mult(r))+" sát thương."}},
 {id:"bdCot",ic:"b1",branch:"ansat",name:"Hoang Cốt",icon:"💀",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(C.cot*r)+" HP tối đa."}},
 {id:"bdSuc",ic:"sd",branch:"ansat",name:"Súc Địa",icon:"👣",kind:"active",req:3,step:2,max:5,mp:12,cd:8,dur:.46,impact:.01,range:420,mult:h(2.5,.2),effect:function(r){return "Bước ra sau lưng quái trong 420px rồi bổ, "+pct(this.mult(r))+" sát thương, chắc chắn chí mạng. Hạ được quái thì dùng lại ngay."}},
 {id:"bdAn",ic:"at",branch:"ansat",name:"Ẩn Tức",icon:"🌫️",kind:"active",self:true,req:10,step:2,max:5,mp:14,cd:18,dur:.4,impact:.01,range:0,mult:h(3,.2),effect:function(r){return "Tàng hình "+this.mult(r).toFixed(1)+" giây, quái mất dấu hoặc quay sang phân thân. Đòn đầu tiên đánh ra mạnh thêm "+pct(C.an[0]+C.an[1]*r)+" và làm lộ diện."}},
 {id:"bdDiem",ic:"dg",branch:"ansat",name:"Điềm Gở",icon:"😱",kind:"active",req:16,step:2,max:5,mp:16,cd:12,dur:.7,impact:.01,range:275,mult:h(1.6,.12),effect:function(r){return "Gầm lên, "+pct(this.mult(r))+" sát thương quanh 275px, quái khiếp sợ đứng im 2 giây, Tinh Anh một nửa. Boss chỉ bị đánh chậm lại."}},
 {id:"bdVan",ic:"va",branch:"ansat",name:"Vạn Ảnh Trảm",icon:"⚔️",kind:"active",ult:true,req:38,step:8,max:3,mp:42,cd:50,dur:2,impact:.01,range:470,mult:h(1.1,.1),effect:function(r){return "TUYỆT KỸ · Vụt qua 12 lần trong 470px, mỗi lần "+pct(this.mult(r))+" sát thương, chắc chắn chí mạng."}},
 {id:"bdVien",ic:"vn",branch:"anhthan",name:"Viên Ảnh",icon:"👥",kind:"active",self:true,req:5,step:2,max:5,mp:20,cd:16,dur:.56,impact:.01,range:0,mult:function(r){return C.anh[1]+C.anh[2]*r},effect:function(r){return "Gọi 3 phân thân trong "+C.anh[0]+" giây. Mỗi phân thân lặp lại đòn của bạn với "+pct(this.mult(r))+" sát thương."}},
 {id:"bdMao",ic:"b2",branch:"anhthan",name:"Linh Mao",icon:"✨",kind:"passive",req:6,step:2,max:5,effect:function(r){return "+"+C.mao[0]*r+" nội lực tối đa, +"+(C.mao[1]*r).toFixed(1)+" nội lực mỗi giây. Mỗi phân thân chịu được "+doAnh(r)+" đòn."}},
 {id:"bdThe",ic:"tt",branch:"anhthan",name:"Thế Thân",icon:"🎭",kind:"active",self:true,req:12,step:2,max:5,mp:18,cd:20,dur:.32,impact:.01,range:0,mult:h(4,.4),effect:function(r){return "Trong "+this.mult(r).toFixed(1)+" giây, đòn nặng kế tiếp của Tinh Anh hoặc boss trúng vào cái bóng, còn bạn hiện ra sau lưng kẻ đánh."}},
 {id:"bdBao",ic:"ba",branch:"anhthan",name:"Bạo Ảnh",icon:"💥",kind:"active",req:18,step:2,max:5,mp:16,cd:12,dur:.5,impact:.01,range:176,mult:h(2.6,.2),effect:function(r){return "Cho nổ mọi phân thân quanh 176px, tổng "+pct(this.mult(r))+" sát thương. Không có phân thân thì nổ ngay trước mặt, một phần ba mức đó."}},
 {id:"bdLoan",ic:"vv",branch:"anhthan",name:"Vạn Viên Loạn Thế",icon:"🦍",kind:"active",ult:true,req:42,step:8,max:3,mp:50,cd:55,dur:2.05,impact:.01,range:480,mult:h(2,.2),effect:function(r){return "TUYỆT KỸ · Bầy vượn lửa đen tràn qua 480px hai bên, 5 đợt, mỗi đợt "+pct(this.mult(r))+" sát thương."}}
].forEach(function(d){skillDefs.push(d)});
function doAnh(r){return 2+Math.round(r*.6)}
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:BDA.i[d.ic]}});
skillById.scale=skillById.bdThe;skillById.dash=skillById.bdSuc;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:BDA.i.tt}); // tên cũ mà phần chung còn gọi
selectedSkill="bdPhong";
[["bdToan","whirl"],["bdLiet","dash"],["bdKhai","wargod"],["bdDiem","roar"],["bdVan","wargod"],["bdBao","dash"],["bdLoan","roar"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
amThem(function(HIEU_AM){
function gio_(a,b,d,m){return [amLoc(d,function(t){return Math.max(160,a+b*t)},1.8,1,amGo(d)),m]}
function got(ds,n){return [amGay(ds,"tranh",n),.35]}
Object.assign(HIEU_AM,{bdRiu:[.34,.06,.16,function(){return amTron([gio_(2600,-11000,.18,1)])}],bdAnh:[.3,.05,.2,function(){return amTron([gio_(900,5200,.2,1),got([43,50],.02)])}],bdDiet:[.55,.05,.4,function(){return amTron([gio_(5200,-13000,.36,1),got([31,38],0)])}],
 kn_bdPhong:[.42,.08,.24,function(){return amTron([gio_(3400,-9000,.28,1),got([40],.05)])}],kn_bdSuc:[.42,.08,.22,function(){return amTron([gio_(1200,9000,.2,1),got([45],.08)])}],kn_bdAn:[.36,.08,.3,function(){return amTron([gio_(2600,-5000,.4,1)])}],
 kn_bdVien:[.4,.08,.3,function(){return amTron([gio_(700,4200,.36,1),got([38,43,50],.08)])}],kn_bdThe:[.36,.08,.25,function(){return amTron([gio_(1500,-3000,.2,1),got([50,43],.06)])}]})});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};

// ----- 2. Chỉ số: DEX cho công và chí mạng, STR trên đồ tính thành DEX. Chí mạng gốc 50%, lên được 100% -----
function dex(){return character.dex+equippedStat("str")}
function muon(doi,f){var c=character,g=[c.str,c.int,c.dex];try{doi(c);return f()}finally{c.str=g[0];c.int=g[1];c.dex=g[2]}}
function chiTho(){return C.chi[0]+Math.max(0,dex()-5)*C.chi[1]+equippedStat("crit")}
var CM=false;
critChance=function(){return Math.min(1,chiTho())};
rollCritical=function(){return CM||Math.random()<critChance()};
var _es=equippedStat;equippedStat=function(k){var v=_es(k);return k==="critDmg"?v+Math.max(0,chiTho()-C.chi[0])*C.chi[2]:v}; // phần chí mạng vượt mức gốc, kể cả phần quá 100%, thành sát thương chí mạng
var _ad=attackDamage;attackDamage=function(){return muon(function(c){c.str=c.dex},_ad)};
var _sd=skillDamage;skillDamage=function(){return Math.round(muon(function(c){c.int=0},_sd)*(csKhongChinh?1:C.he))}; // đồng hành Hoàng Kim giữ nguyên sức
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.he)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.he}; // danh tướng giữ nguyên sức
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.nhan*rank("bdNhan"))};
var _mh=maxHp;maxHp=function(){return Math.round(_mh()*(1+C.cot*rank("bdCot")))};
var _mm=maxMp;maxMp=function(){return _mm()+C.mao[0]*rank("bdMao")};
var _mr=mpRegen;mpRegen=function(){return _mr()+C.mao[1]*rank("bdMao")};
var _ms=moveSpeed;moveSpeed=function(){return muon(function(c){c.dex=Math.min(35,c.dex)},_ms)};
STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="DEX"});
(function(){
 el("strVal").parentNode.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="DEX: tăng công, chí mạng, sát thương chí mạng<br>VIT: tăng HP tối đa · INT: tăng nội lực";
 var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","BẠCH DIỆM");
})();
function themDex(){var v=+equippedStat("str").toFixed(1);return character.dex+(v?" (+"+v+")":"")}
var _ucui=updateCharacterUI;updateCharacterUI=function(){_ucui();el("dexVal").textContent=themDex();if(danhHieu.mo>=5)them7("ho");if(danhHieu.mo>=7){them7("nv7");them7("va7")}matMoi()};
var _tui=renderTuiChiSo;renderTuiChiSo=function(){_tui();Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="DEX")d.lastChild.textContent=themDex()})};

// ----- 3. Hiệu ứng bằng hình (BDA.fx). B: cỡ ô 1/3 tấm khi vẽ. Neo sẵn trong ảnh: tâm hình, riêng hình mặt đất neo ở vạch đất. S.sau vẽ sau lưng người, S.hu vẽ trước người -----
function o(c,k,x,y,B,a){if(!co(ANH.fx)||a<=0)return;var q=BDA.fx.m[k],f=BDA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],x-f[0]*s,y-f[1]*s,q[2]*s,q[3]*s);c.restore()}
function mo(k){return k>.6?(1-k)*2.5:1}
function kh(k,ds){return ds[Math.min(ds.length-1,Math.floor(k*ds.length))]}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.4),m:Math.random()<.35?muc:Math.random()<.55?"#ff7a2e":"#c41c1c",g:420})}
function tan(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-r,r),vx:rnd(-50,50),vy:-rnd(30,120),t:0,l:rnd(.4,.8),r:rnd(1.2,2.8),m:Math.random()<.5?muc:"#ff7a2e",g:-30})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#6b4a36":"#2c1512",g:760})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan()-caoBay(),m:huong(),k:k||1})}
function rung(n){shakePower=Math.max(shakePower,n)}
function trongMan(x){return x>camera-160&&x<camera+W+160}
function lanLuot(x,y,ds,B,l,duoi,m){chop(x,y,l,function(c,k){o(c,kh(k,ds),0,0,B,mo(k))},duoi,m)}

// ----- 4. Mục tiêu, sát thương, khống chế, Đoạt Mệnh -----
function to_(t){return t.kind==="boss"||!!t.ref.laBoss}
function lon(t){return to_(t)||tinhAnh(t.ref)||!!t.ref.anTu}
function lechY(t,y){var c=Math.abs(t.y-y);return to_(t)?Math.max(0,c-55):c}
function gan(tam,cao,x,dat){x=x===undefined?giua():x;var y=(dat===undefined?chan():dat)-player.h/2;return skillTargets().filter(function(t){return Math.abs(t.x-x)<=tam+t.ref.w*.5&&lechY(t,y)<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function dayLui(t,v,x0){var q=t.ref;if(t.kind!=="mob"||q.laBoss||q.vat||q.bmNo||!v)return;S.day=S.day.filter(function(k){return k.o!==q});S.day.push({o:q,v:v*(x0===undefined?huong():t.x>=x0?1:-1)})}
function giu(t,s){var q=t.ref;if(!(q.hp>0)||t.kind==="add")return;if(to_(t)){q.bdT=Math.max(q.bdT||0,s*1.5);return}if(q.vat||q.bmNo)return;if(lon(t))s*=.5;q.stunT=Math.max(q.stunT||0,s);return s}
function hen(t,fn){later(t,function(){if(!player.dead)fn()})}
function moDon(danh_){S.lan++;S.hs=1;if(danh_&&an_()){S.hs=1+C.an[0]+C.an[1]*Math.max(1,rank("bdAn"));hien()}}
function hien(){if(an_()){S.an=0;chop(giua(),chan()+2,.4,function(c,k){o(c,"at0",0,0,110,mo(k)*.8)})}}
// Đoạt Mệnh: chí mạng đủ 100% thì mỗi lần ra đòn, mỗi con quái thường hay Tinh Anh có 30% bị hạ gục ngay
function thuDoat(t){var q=t.ref;if(tran()||t.kind!=="mob"||q.laBoss||q.vat||q.bmNo||q.bdLan===S.lan||critChance()<1)return false;q.bdLan=S.lan;if(Math.random()>=C.doat[0])return false;doatMenh(t);return true}
function doatMenh(t){var q=t.ref,mau=q.max||q.hp,x=t.x,y=t.y,P=player;S.diet++;q.giap=0;if(q.khien)q.khien=0;ghiST(Math.max(0,q.hp));q.hitFlash=.28;q.hp=0;if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q,"Đoạt Mệnh");
 healPlayer(mau,true);updateHpUI();S.bt=Math.min(S.gio+C.doat[2],Math.max(S.gio,S.bt)+C.doat[1]);
 floatDamage(x,q.y-30,"DIỆT","#ff3a26");playSfx("bdDiet");rung(7);
 chop(x,y,.42,function(c,k){o(c,k<.35?"dm0":"dm1",0,0,k<.35?230:200+k*60,mo(k))});
 chop(x,y,.55,function(c,k,f){var e=k*k*(3-2*k);f.x=x+(giua()-x)*e;f.y=y+(nguc()-y)*e-26*Math.sin(Math.PI*k);f.m=giua()<x?1:-1;o(c,"dm2",0,0,110*(1-k*.45),k<.1?k*10:mo(k))});tan(x,y+10,10,16)}
function trungVe(t,crit,fx){var x=t.x,y=t.y;toe(x,y+rnd(-10,10),crit?6:3,x>=giua()?1:-1);if(fx.no!==0){var g=rnd(-.24,.24);chop(x,y,.22,function(c,k){c.rotate(g);o(c,k>.6?"vt5":crit?"vt4":"vt3",0,0,crit?78:92,mo(k))},0,x>=giua()?1:-1)}}
// fx: day đẩy lùi (px/giây), tu đẩy ra từ điểm này, giu choáng, so khiếp sợ, cm chắc chắn chí mạng, rieng phân thân không lặp lại, no:0 không vẽ vệt trúng, im không tiếng, rung, hs
function danh(ds,id,mult,fx){fx=fx||{};var n=0,hs=fx.hs||S.hs,song=[];ds.forEach(function(t){if(!targetAlive(t))return;n++;if(thuDoat(t))return;CM=!!fx.cm;try{if(!hitSkillTarget(t,id,mult*hs,{dir:0}))return}finally{CM=false}
  if(n<7)trungVe(t,!!fx.cm||Math.random()<critChance(),fx);if(t.ref.hp>0){song.push(t);if(fx.day)dayLui(t,fx.day,fx.tu);if(fx.giu)giu(t,fx.giu);if(fx.so){giu(t,fx.so);t.ref.bdSo=S.gio+(lon(t)?fx.so*.5:fx.so)}}});
 if(n){if(!fx.im)playSfx("hit");rung(fx.rung||2.5)}if(!fx.rieng&&song.length)anhDanh(song,skillDamage()*mult*hs,fx.cm);return n}

// ----- 5. Phân thân: chép dáng của người chơi chậm hơn một nhịp, lặp lại đòn với một phần sát thương -----
var CHO=[-50,46,-96];
function anhDanh(ds,goc,cm){if(!S.anh.length)return;var p=skillById.bdVien.mult(Math.max(1,rank("bdVien"))),z=S.anh.length,gop=ds.length>3;
 for(var i=0;i<(gop?1:z);i++)(function(i){hen(.1+i*.07,function(){ds.forEach(function(t,j){trungAnhDanh(t,goc*p*(gop?z:1),cm,i===0&&j<5)})})})(i)}
function trungAnhDanh(t,goc,cm,ve){if(!targetAlive(t))return;var q=t.ref,b=t.kind==="boss",crit=cm||rollCritical(),d=finalHitDamage(goc,crit,b),r;
 if(b)damageBoss(d,true,true);else{if(t.kind==="mob")d=anTuNhanDon(q,d);else ghiST(Math.min(q.hp,d));q.hp-=d;q.hitFlash=Math.max(q.hitFlash||0,.1);if(q.hp<=0&&t.kind==="mob"){if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q,"Viên Ảnh")}}
 floatDamage(q.x+q.w/2+rnd(-12,12),q.y-2,d,"#ff9a7a");if(ve){r=rnd(-.8,.8);chop(q.x+q.w/2,q.y+q.h/2,.16,function(c,k){c.rotate(r);o(c,"va2",0,0,70,mo(k))})}}
function choAnh(i){var b=bien();return kep(giua()+CHO[i]*(player.face||1),b[0],b[1])}
function goiAnh(){S.anh.forEach(tanAnh);S.anh=[];nhuomTam();CHO.forEach(function(d,i){hen(.01+i*.09,function(){var x=choAnh(i);S.anh.push({x:x,t:S.gio,h:S.gio+C.anh[0],don:doAnh(rank("bdMao")),i:i,inv:0,map:currentMap});playSfx("bdAnh");chop(x,chan()+2,.5,function(c,k){o(c,k<.25?"vn0":k<.6?"vn1":"vn2",0,0,112,mo(k))})})})}
function tanAnh(z){chop(z.x,chan()-40,.5,function(c,k){o(c,"vn5",0,-k*16,130,mo(k))});tan(z.x,chan()-30,8,14)}
function anhTrung(z){z.don--;z.dau=S.gio;playSfx("bdAnh");if(z.don<=0)z.h=0}
function buocAnh(dt){S.vet.push({k:S.pose,m:huong(),y:chan()-caoBay()});if(S.vet.length>30)S.vet.shift();
 S.anh=S.anh.filter(function(z){if(z.map!==currentMap)return false;z.x+=(choAnh(z.i)-z.x)*Math.min(1,dt*7);if(z.inv>0)z.inv-=dt;if(z.h<=S.gio){tanAnh(z);return false}return true})}

// ----- 6. Tàng hình: quái quay sang phân thân gần nhất, không có thì mất dấu; boss đánh vào chỗ thấy lần cuối -----
// Dùng lại cách của đồng hành: trong lượt tính của quái, biến player là hình nhân đứng chỗ khác
var BIA=false;
function biaThay(z,fn){if(hkBia)return fn();
 var g=player,b={x:(z?z.x:S.anX)-15,y:z?g.y:420-g.h,w:30,h:48,vx:0,vy:0,hp:1e9,maxHp:1e9,mp:0,inv:z?Math.max(0,z.inv):9,face:g.face||1,ground:true,dead:false,blocking:false,climbing:false,curseTimer:1e9},r;
 hkBia=b;hkThat=g;player=b;BIA=true;try{r=fn()}finally{player=g;hkBia=hkThat=null;BIA=false}
 if(z){z.inv=Math.max(z.inv,z?Math.min(b.inv,.8):0);if(b.hp<1e9)anhTrung(z)}return r}
function anhGan(x,tam){var b=null,d=tam;S.anh.forEach(function(z){var e=Math.abs(z.x-x);if(e<d){d=e;b=z}});return b}
var _quanh=hkQuanh;hkQuanh=function(fn,dt){var g=_quanh(fn,dt);return function(m,i){
 if(!an_()||hkBia||!(m.hp>0)||m.vat||m.bmNo||m.bmCuop||map().safe||m.spawnT>0)return g(m,i);
 var c=m.x+m.w/2,z=anhGan(c,460);if(z||m.laBoss){biaThay(z,function(){fn(m,i)});return}
 if(hkCoMat()&&Math.abs(hk.x-c)<320){hkThay(function(){fn(m,i)});return}
 m.bdMat=S.gio+.1;m.hitFlash=Math.max(0,(m.hitFlash||0)-dt);if(m.stunT>0)m.stunT-=dt;if(m.choang>0)m.choang-=dt;m.quet=0;m.attackState="";m.attackElapsed=0;if(m.pb){m.tt="";m.lao=null}}};
var _quanhBoss=hkQuanhBoss;hkQuanhBoss=function(dt,fn){if(!an_()||hkBia)return _quanhBoss(dt,fn);biaThay(anhGan(boss.x+boss.w/2,480),fn)};
var _kia=hkKia;hkKia=function(fn){if(BIA)return;_kia(fn)};

// ----- 7. Bất tử và Thế Thân -----
var _up=update;update=function(dt){
 var b=bt_(),g=gmImmortal,c0=camera;if(b){gmImmortal=true;player.poisonTimer=player.burnTimer=0}try{_up(dt)}finally{if(b)gmImmortal=g}
 if(S.camT>0){S.camT-=dt;camera=c0+(camera-c0)*Math.min(1,dt*11)}};
function nang(m){return !!m&&(!!m.laBoss||!!m.anTu||!!m.heavy||tinhAnh(m)||m===boss)}
function duocThe(){return !hkBia&&S.theT>S.gio&&!player.dead&&!bt_()&&!(player.inv>0)&&!gmImmortal}
function dichToi(x,q){var P=player,f=q&&q.plat&&map().platforms[q.plat],dat=q?q===boss||q.pb?420:q.fly?floorUnder(x,chan()):f?420+f.y:420:chan(),a=q&&!q.fly&&f?[f.x+16,f.x+f.w-16]:[24,(pb?PB_CUA:map().width)-24];
 S.camT=.45;P.x=kep(x,a[0],a[1])-P.w/2;P.y=dat-P.h;P.vx=P.vy=0;P.ground=true;P.climbing=false}
function theThan(q){var P=player,x0=giua(),y0=chan(),m0=P.face||1,c=q.x+q.w/2;S.theT=0;S.a=S.don=null;player.skillCast=null;player.atk=0;playSfx("bdAnh");chop(x0,y0-46,.75,function(c,k){o(c,k<.16?"at3":k<.55?"at4":"at5",0,0,130+k*40,mo(k))},0,m0);
 dichToi(c-(q.face||(x0>c?1:-1))*(q.w*.5+34),q);P.face=c>=giua()?1:-1;P.inv=.5;P.hitStun=0;S.xoa=2;lam("tn",.4,[[0,"tt3"]],[]);chop(giua(),chan()-44,.3,function(c,k){o(c,"sd3",0,0,120,mo(k))});floatDamage(x0,y0-100,"Thế Thân","#ffd0a0")}
var _sh=speciesHit;speciesHit=function(m,raw,dir,opt){if(duocThe()&&nang(m)&&!(opt&&opt.shot)){theThan(m);return false}return _sh(m,raw,dir,opt)};
var _bh=bossHit;bossHit=function(raw,dir,cc){if(duocThe()&&boss&&!boss.dead){theThan(boss);return false}return _bh(raw,dir,cc)};
var _pd2=pbDon;pbDon=function(m,he,dir,xa){if(duocThe()&&pb&&!pb.xong&&nang(m)&&m.hp>0){theThan(m);return 0}return _pd2(m,he,dir,xa)};
var NHAM={bdKhai:1,bdVan:1,bdLoan:1};
var _hap=absorbDamage;absorbDamage=function(n){
 if(hkBia)return _hap(n);if(bt_()){S.btD=S.gio;return 0}
 if(n>0&&S.theT>S.gio&&!player.dead){var q=mobs.filter(function(m){return m.hp>0&&Math.abs(m.x+m.w/2-giua())<110&&(n>=player.maxHp*C.nang||nang(m))})[0];if(q){theThan(q);return 0}}
 if(player.skillCast&&NHAM[player.skillCast.id])n*=1-C.nham;return _hap(n)};

// ----- 8. Mười hai chiêu. cao: độ cao lúc bay chỉ để vẽ, nằm trong chiêu nên chiêu dứt hay bị ngắt là chân về đất ngay -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev},them||{});S.don=null}
function caoBay(){return S.a&&S.a.cao?S.a.cao(S.a.t):0}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
function bien(){var f=playerPlatform(),p=f>0&&map().platforms[f];return p?[p.x+12,p.x+p.w-12]:[24,(pb?PB_CUA:map().width)-24]}
function gomTam(xa,r){var b=null,bn=-1,d=huong(),x=giua(),ds=gan(xa+20,90);ds.forEach(function(t){var e=(t.x-x)*d;if(e<-30||e>xa)return;var n=to_(t)?2:0;ds.forEach(function(z){if(Math.abs(z.x-t.x)<r)n++});if(n>bn){bn=n;b=t.x}});return b===null?x+d*Math.min(xa,150):b}
// con để Súc Địa nhắm tới: Auto chọn Tinh Anh, boss hoặc con nhiều máu nhất; tự bấm thì con gần nhất trước mặt
function conMoi(){var b=null,bn=-1e9,x=giua(),d=player.face||1,y=chan()-player.h/2;skillTargets().forEach(function(t){if(t.ref.vat)return;var xa=Math.abs(t.x-x);if(xa>420||lechY(t,y)>170)return;var s=autoCombat?t.ref.hp+(lon(t)?1e9:0)-Math.abs(t.y-y)*2:-xa-((t.x-x)*d<-10?1000:0)-Math.abs(t.y-y)*2;if(s>bn){bn=s;b=t}});return b}
var TREN_KHONG={bdSuc:1,bdAn:1,bdThe:1};
function lyDo(id){return player.climbing?"Không ra chiêu khi đang leo thang":id==="bdSuc"&&!conMoi()?"Không có quái trong tầm":!player.ground&&!TREN_KHONG[id]?"Đứng trên mặt đất mới ra được chiêu này":""}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;return _cast(ix)};
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
// bóng vượn khổng lồ sau lưng khi ra tuyệt kỹ: từ danh hiệu Lv60
function bongVuon(l){if(bac()>=6)chop(giua()-huong()*6,chan()-118,l,function(c,k){o(c,k<.16?"c72":"c73",0,-k*10,300,(k<.15?k*6.6:mo(k))*.62)},1)}
var LAM={
 bdPhong:function(d,r){lam("bdPhong",.56,[[0,"bp0"],[.14,"bp1"],[.36,"bp2"]],[[.15,function(){var m=huong();chop(giua()+m*34,nguc()-4,.2,function(c,k){o(c,"vt2",0,0,150,mo(k))});S.ten.push({x:giua()+m*46,y:nguc(),dat:chan(),vx:m*640,xa:270,di:0,v:0,t:0,da:[],hs:S.hs,mult:d.mult(r),map:currentMap});rung(3)}]])},
 bdToan:function(d,r){lam("bdToan",.78,[[0,"bp3"],[.15,"bp4"],[.36,"bp5"]],[[.16,function(){chop(giua(),nguc()+4,.62,function(c,k,f){f.x=giua();c.scale(1.2,.62);c.rotate(k*2.2);o(c,kh(k,["tp0","tp1","tp2","tp3","tp4","tp5"]),0,0,250+k*50,mo(k))});bui(giua(),chan(),10,90);danh(gan(d.range,80),"bdToan",d.mult(r),{day:90,tu:giua(),rung:7})}]])},
 bdLiet:function(d,r){var m=huong(),x0=giua(),y=chan(),b=bien(),x1=kep(gomTam(230,130)-m*46,b[0],b[1]),x2=kep(x1+m*46,b[0]-20,b[1]+20);bui(x0,y,8,30);
  lam("bdLiet",1,[[0,"lc0"],[.24,"lc1"],[.44,"lc2"]],[[.44,function(){playSfx("no");rung(12);bui(x2,y,18,90);lanLuot(x2,y+4,["lc0","lc1","lc2","lc3","lc3","lc4","lc5","lc5"],215,.95);danh(gan(128,85,x2,y),"bdLiet",d.mult(r),{giu:1,rung:12})}]],
  {nham:.46,cao:function(t){return t<.44?104*Math.sin(Math.PI*Math.pow(t/.44,.8)):0},cap:function(t,dt){if(t<.44){player.inv=Math.max(player.inv||0,.06);var x=x0+(x1-x0)*Math.min(1,(t+dt)/.44);vxDat((x-giua())/dt,dt)}else if(t<.5)player.vx=0}})},
 bdSuc:function(d,r){var t=conMoi();if(!t){skillCd.bdSuc=0;return}var x0=giua(),y0=chan(),m0=huong();chop(x0,y0-44,.42,function(c,k){o(c,k<.5?"sd0":"sd3",0,-k*12,k<.5?118:150,mo(k))},0,m0);player.inv=Math.max(player.inv||0,.34);
  lam("bdSuc",.7,[[0,"sd0"],[.1,"sd1"],[.2,"sd2"],[.29,"don5"]],[[.18,function(){if(!targetAlive(t))t=conMoi()||t;var q=t.ref,cx=q.x+q.w/2,f=q.face||(cx>=x0?1:-1);dichToi(cx-f*(q.w*.5+28),q);var P=player,x=giua(),y=chan(),h_=x>=x0?1:-1;P.face=player.skillCast?player.skillCast.face=cx>=x?1:-1:cx>=x?1:-1;var L=Math.max(80,Math.abs(x-x0));chop((x0+x)/2,(y0+y)/2-48,.3,function(c,k){c.rotate(Math.atan2(y-y0,Math.abs(x-x0)+1)*.8);c.scale(L/190,.9);o(c,k<.45?"sd1":"sd2",0,0,330,mo(k))},0,h_);chop(x,y-44,.24,function(c,k){o(c,"sd3",0,0,130,mo(k))})}],
   [.29,function(){var q=t.ref,cx=q.x+q.w/2,cy=q.y+q.h/2;playSfx("no");rung(9);chop(cx,cy,.42,function(c,k){o(c,k<.5?"sd4":"sd5",0,0,170+k*30,mo(k))});var song=targetAlive(t);danh([t],"bdSuc",d.mult(r),{cm:1,no:0});if(song&&!(q.hp>0)){skillCd.bdSuc=0;S.lai=S.gio+3;floatDamage(giua(),player.y-52,"Dùng lại ngay","#ffd0a0")}}]],
  {an:function(t){return t>.12&&t<.18},cap:function(t){if(t<.4)player.vx=0;if(t>.12&&t<.2)player.vy=0}})},
 bdAn:function(d,r){lam("bdAn",.52,[[0,"sd3"],[.2,"sd4"],[.42,"sd5"]],[[.26,function(){S.an=S.gio+d.mult(r);S.anX=giua();chop(giua(),chan()+2,.8,function(c,k){o(c,k<.4?"at0":"at1",0,0,128,mo(k)*.95)});tan(giua(),chan()-20,10,16)}]])},
 bdDiem:function(d,r){lam("bdDiem",1,[[0,"dg0"],[.24,"dg1"],[.74,"dg2"]],[[.26,function(){playSfx("boss");rung(8);var x=giua(),y=chan();chop(x,y-132,.95,function(c,k){o(c,k<.12?"dg0":k<.24?"dg1":k<.34?"dg2":"dg3",0,0,k<.24?210:260,mo(k))},1,1);chop(x,y-8,.5,function(c,k){c.scale(1,.3);o(c,"dg4",0,0,160+k*520,mo(k))},1);danh(gan(d.range,110),"bdDiem",d.mult(r),{so:2,rung:8})}]])},
 bdVien:function(){lam("bdVien",.8,[[0,"dg3"],[.22,"dg4"],[.42,"dg5"]],[[.42,goiAnh]])},
 bdThe:function(d,r){lam("bdThe",.46,[[0,"tt0"]],[[.08,function(){S.theT=S.gio+d.mult(r);chop(giua(),nguc()+4,.4,function(c,k,f){f.x=giua();o(c,"at3",0,0,118,mo(k)*.7)})}]])},
 bdBao:function(d,r){var m=huong();lam("bdBao",.7,[[0,"tt1"],[.24,"tt4"]],[[.26,function(){var ds=S.anh.map(function(z){return z.x}),n=ds.length,y=chan();S.anh=[];if(!n)ds=[giua()+m*64];playSfx("no");rung(11);
  ds.forEach(function(x,i){hen(.01+i*.06,function(){bui(x,y,8,40);lanLuot(x,y-52,["ba0","ba1","ba2","ba3","ba4","ba5"],220,.72);danh(gan(d.range,95,x,y),"bdBao",d.mult(r)/(n||3),{day:60,tu:x,rieng:1,rung:9,no:i?0:1,im:i})})})}]])},
 bdKhai:function(d,r){var m=huong(),x=giua()+m*150,y=chan();bongVuon(1.9);
  lam("bdKhai",2,[[0,"lc3"],[.4,"lc4"],[1,"lc5"]],[[.05,function(){playSfx("boss")}],[.25,function(){chop(giua()+m*70,y-150,.74,function(c,k){c.rotate(-.25-k*.25);o(c,"ks0",0,-k*12,330,Math.min(1,k*5))},0,m)}],[.93,function(){playSfx("bdRiu");chop(giua()+m*110,y-110,.16,function(c,k){c.rotate(k*.5);o(c,"ks1",0,0,400,1)},0,m)}],
  [1.02,function(){playSfx("no");playSfx("boss");rung(20);bui(x,y,30,260);chop(x,y+5,.42,function(c,k){o(c,"ks2",0,0,400,mo(k))},0,m);
   chop(x,y-300,.85,function(c,k){c.scale(k<.3?.7:1.05,1.2);o(c,k<.3?"ks3":"ks4",0,0,k<.3?430:400+k*50,mo(k))},0,m);chop(x,y-90,.95,function(c,k){if(k>.35)o(c,"ks5",0,-40+k*110,340,mo(k))},0,m);
   var b=bien();[-190,-95,95,190,285,380].forEach(function(e,i){var X=x+m*e;if(X<b[0]||X>b[1])return;hen(.03+Math.abs(e)*.0006,function(){lanLuot(X,y+4,["lc0","lc1","lc2","lc4","lc5","lc5"],160+(i%2)*36,.8,0,i%2?1:-1)})});
   danh(truoc(d.range,130,110),"bdKhai",d.mult(r),{day:120,rung:20})}]],{nham:9,toi:.4})},
 bdVan:function(d,r){var g=giua(),y=chan(),m=huong(),ev=[[.02,function(){playSfx("boss")}]],cu=null,A;bongVuon(1.6);
  for(var i=0;i<12;i++)(function(i){ev.push([.26+i*.115,function(){var s=gan(d.range,130,g,y);if(s.length>1)s=s.filter(function(t){return t.ref!==cu});var t=s[Math.random()*s.length|0],x=t?t.x:g+rnd(-160,160),yy=t?t.y:y-50;cu=t&&t.ref;A.mat=i%2?1:-1;A.dx=x-A.mat*42-g;A.dy=t&&!to_(t)?Math.max(-150,Math.min(0,t.ref.y+t.ref.h-y)):0;playSfx("bdRiu");
   chop(x,yy,.2,function(c,k){o(c,"va"+i%3,0,0,220,mo(k))},0,A.mat);rung(4);if(!t)return;S.lan++;danh([t].concat(gan(92,75,x,t.ref.y+t.ref.h).filter(function(z){return z.ref!==t.ref})),"bdVan",d.mult(r),{cm:1,no:0,im:i%2,rung:4})}])})(i);
  ev.push([1.7,function(){A.dx=A.dy=0;A.mat=m}]);ev.push([1.72,function(){playSfx("no");rung(14);chop(g,y-104,.8,function(c,k){c.scale(1.5,.72);o(c,k<.18?"va3":k<.5?"va4":"va5",0,0,390,mo(k))},0,1)}]);
  lam("bdVan",2.2,[[0,"sd0"],[.26,"va0"],[.375,"va1"],[.49,"va2"],[.605,"va3"],[.72,"va4"],[.835,"va5"],[.95,"va0"],[1.065,"va1"],[1.18,"va2"],[1.295,"va3"],[1.41,"va4"],[1.525,"va5"],[1.7,"dg2"]],ev,{nham:9,toi:.36,dx:0,dy:0,mat:m,cao:function(t){return t>.26&&t<1.7?16:0},an:function(t){return t>.2&&t<.26},cap:function(t){player.vx=0;if(t>.2&&t<1.75)player.inv=Math.max(player.inv||0,.06)}});A=S.a},
 bdLoan:function(d,r){var x=giua(),y=chan(),ev=[[.05,function(){playSfx("boss")}],[.3,function(){chop(x,y-168,2.1,function(c,k){o(c,"vv3",0,0,330,k<.12?k*8:mo(k))},1,1)}]];bongVuon(2.1);
  for(var i=0;i<5;i++)(function(i){ev.push([.56+i*.3,function(){playSfx("swing3");[-1,1].forEach(function(s,b){[0,1,2].forEach(function(j){var x0=x+s*(500+j*70+rnd(-20,20)),y0=y-4+j*3,ds=j===1?["vv0"]:j?["vv1","vv2"]:["vv4","vv5"],B=j?130:190;chop(x0,j===1?y-46:y0+4,.62,function(c,k,f){f.x=x0-s*k*(900+j*60);o(c,ds.length>1?ds[Math.floor(k*9)%2]:ds[0],0,j===1?-46*Math.sin(Math.PI*k):0,B,k<.12?k*8:mo(k))},b,-s)})});
   hen(.24,function(){bui(x+rnd(-200,200),y,8,200);danh(gan(d.range,130,x,y),"bdLoan",d.mult(r),{day:i%2?40:-40,rung:i===4?12:7,no:i%2,im:i%2})})}])})(i);
  lam("bdLoan",2.3,[[0,"tt2"],[.44,"tt5"]],ev,{nham:9,toi:.36,cap:function(){player.vx=0}})}
};
var IM={bdAn:1,bdVien:1,bdThe:1};
skillDefs.forEach(function(d){if(d.kind==="active")skillActions[d.id]=function(q,r){S.ranh=S.gio;moDon(!IM[d.id]);LAM[d.id](q,r)}});
function buocTen(m,dt){if(m.map!==currentMap){m.het=1;return}m.t+=dt;m.x+=m.vx*dt;m.di+=Math.abs(m.vx)*dt;var s=m.vx>0?1:-1;if(m.di-m.v>38){m.v=m.di;chop(m.x,m.dat+3,.5,function(c,k){o(c,"bp3",0,0,70,mo(k))},1,s)}
 skillTargets().forEach(function(t){if(m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>t.ref.w*.5+22||lechY(t,m.y+24)>66)return;m.da.push(t.ref);danh([t],"bdPhong",m.mult,{day:60,tu:m.x-m.vx,no:0,hs:m.hs,rung:4});chop(t.x,t.y,.3,function(c,k){o(c,"bp4",0,0,118,mo(k))},0,s)});
 if(m.di>m.xa){m.het=1;chop(m.x,m.y,.3,function(c,k){o(c,"bp5",0,0,120,mo(k))},0,s)}}
function veTen(m){if(!trongMan(m.x))return;ctx.save();ctx.translate(m.x,m.y);ctx.scale(m.vx>0?1:-1,1);o(ctx,m.t<.05?"bp0":Math.floor(m.t*14)%2?"bp1":"bp2",-6,0,136,Math.min(1,(m.xa-m.di)/50));ctx.restore()}

// ----- 9. Đánh thường: ba nhát rìu nặng, nhát cuối nứt đất. Tính như đòn thường của phần chung -----
var NHIP=[[.13,.43],[.13,.43],[.18,.56]];
attack=function(){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast||player.climbing)return;
 if(!(player.comboWindow>0))S.n=0;var n=S.n;S.n=(n+1)%3;player.comboIndex=n+1;player.comboWindow=1.1;
 player.attackStage=n+1;player.atk=.34;player.cd=NHIP[n][1];player.attackResolved=false;player.attackFacing=player.face||1;S.don={n:n,t:0};S.a=null;S.ranh=S.gio;pheRaDon();dkRa(n+1);moDon(true);var hs=S.hs;
 later(NHIP[n][0]/attackSpeed(),function(){if(player.dead)return;var m=player.attackFacing||1,x=giua(),y=chan();
  if(n===2){chop(x+m*44,y-42,.24,function(c,k){o(c,"vt2",0,0,170,mo(k))},0,m);if(player.ground){lanLuot(x+m*62,y+4,["lc0","lc5","lc5"],120,.4,0,m);bui(x+m*60,y,6,30)}}else chop(x+m*30,y-50+(n?-10:0),.2,function(c,k){if(!n)c.scale(-1,.8);o(c,n?"vt1":"vt0",0,0,n?170:180,mo(k))},0,m);
  var ds=gan(n===2?98:92,78).filter(function(t){return (t.x-x)*m>=-22-t.ref.w*.5}),tr=0,song=[];ds.forEach(function(t){if(trungThuong(t,n,hs)){tr++;if(t.ref.hp>0)song.push(t)}});if(tr){rung(n===2?5:2.5);tryHacLongProc();if(song.length)anhDanh(song,physicalDamage()*C.lan[n]*hs)}});
 playSfx("bdRiu");
};
function trungThuong(t,n,hs){
 if(!targetAlive(t))return false;if(thuDoat(t))return true;var q=t.ref,b=t.kind==="boss",crit=rollCritical(),d=finalHitDamage(physicalDamage()*C.lan[n]*hs,crit,b),kh=t.kind==="mob"&&khienChan(q),ket=n===2,truocHp=q.hp;
 if(kh)d=Math.max(1,Math.round(d*(1-MOB_X[q.species].chan)));mnDanh=true;
 if(t.kind!=="add"){baoNoTrung(q);klTrung(q);phTrung(q);ctTrung(q);if(!b)d=anTuNhanDon(q,d);d=dkChia(q,b?"boss":"mob",d)}
 pheTrungDon(q,1);
 if(b){damageBoss(d,false,true);if(ket&&!boss.dead)boss.armorBreakTimer=3.5}
 else{if(t.kind==="add")ghiST(Math.min(q.hp,d));q.hp-=d;q.hitFlash=crit?.28:.2;q.hitStun=Math.max(q.hitStun||0,.09)}
 floatDamage(t.x,q.y-12,d,crit?"#ffe16b":kh?"#b9c3cc":"#ffe2d0");trungVe(t,crit,{});playSfx(crit?"chiMang":"hit");
 player.mp=Math.min(maxMp(),player.mp+3);lifeSteal(Math.min(truocHp,d));
 if(q.hp<=0){if(t.kind==="mob"){if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q)}}else if(!b)dayLui(t,ket?70:24);return true}
resolvePlayerAttack=function(){if(player.attackResolved)return;player.attackResolved=true;xbChem(player.face||1)};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null;S.ranh=S.gio}};
tmVet=function(){return true};
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",2,0,0,0],cham:["attack",2,0,0,0],thu1:["attack",5,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.bd=[40,-60];

// ----- 10. Mỗi khung hình -----
function gioiHan(q){var f=q.plat&&map().platforms[q.plat];return f?[f.x+4,f.x+f.w-q.w-4]:[12,(q.pb?PB_CUA:map().width)-q.w-12]}
function quaiTick(dt){mobs.forEach(function(q){if(q.bdT>0){q.bdT-=dt;if(q.tg>.1)q.tg-=dt*.25}});if(boss&&!boss.dead&&boss.bdT>0){boss.bdT-=dt;if(boss.attackTimer>0)boss.attackTimer+=dt*.25}}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dead&&(S.a||S.ten.length||S.anh.length||S.an||S.theT||S.bt)){S.a=S.don=null;S.ten=[];S.day=[];S.anh=[];S.an=S.theT=S.bt=0}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>(S.don.n===2?.56:.43))S.don=null}
 var toi=S.a&&S.a.toi||(an_()?.1:0);S.toi+=(toi-S.toi)*Math.min(1,dt*8);
 if(dialogOpen||player.dead)return;
 S.gio+=dt;if(S.xoa>0){S.xoa--;player.hitStun=0;player.vx=0;if(player.vy<0)player.vy=0}
 S.ten.forEach(function(m){buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 S.day=S.day.filter(function(k){if(!(k.o.hp>0))return false;var g=gioiHan(k.o),x=k.o.x+k.v*dt;k.o.x=k.v>0?Math.max(k.o.x,Math.min(x,g[1])):Math.min(k.o.x,Math.max(x,g[0]));k.v*=Math.pow(.004,dt);return Math.abs(k.v)>6});
 quaiTick(dt);buocAnh(dt);if(Math.abs(player.vx)>20||player.atk>0||player.skillCast||player.hitStun>0||!player.ground)S.ranh=S.gio;
 if(bt_())S.btCu=1;else if(S.btCu){S.btCu=0;chop(giua(),nguc(),.45,function(c,k){o(c,"dm5",0,0,190+k*60,mo(k))})}
 danhHieuTick(dt);
 var a=S.a;if(a){a.t+=dt;if(a.nham&&a.t<a.nham)player.hitStun=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground&&!a.cap||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.a=S.don=null;S.ten=[];S.day=[];S.hu=[];S.sau=[];S.bong=[];S.anh=[];S.vet=[];S.an=S.theT=S.camT=0};

// ----- 11. Vẽ người, cây rìu đang mặc, phân thân, các lớp quanh người -----
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.3?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";if(p.dodgeTime>0)return "sd1";
 if(S.don){var n=S.don.n,t=S.don.t;return n===2?t<.17?"don4":"don5":n?t<.12?"don2":"don3":t<.12?"don0":"don1"}
 if(p.blocking)return "tt0";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/150000%1*6);if(p.landFx>.1)return "nhay3";return "dung0"}
var KB={hl_than_thuong:["10","Hắc Long Phủ"],tv_tram_quan:["11","Bạch Hổ Phủ"],ct_kiem:["12","Chu Tước Phủ"],tb_cuu_tiet:["06","Lôi Phù Phủ"],tl_bao_chua:["07","Huyết Lang Phủ"],kl_giac_kiem:["08","Kỳ Lân Phủ"],th_thai_a:["09","Hàm Dương Phủ"],vd_tuoc_danh:["09","Tước Danh Phủ"]};
function riuDang(){var it=equipment.weapon;if(!it||tran())return "00";if(boCua(it))return KB[it.itemKey]?KB[it.itemKey][0]:"00";return vkMa(it)[0]}
// Danh hiệu: 1 ấn ngực rực than · 2 vệt mắt đỏ khi lao · 3 than hồng quanh tay, dấu chân cháy · 4 lưỡi rìu lửa đen viền đỏ · 5 ngọn tóc, chót đuôi bắt lửa · 6 bóng vượn khi ra tuyệt kỹ · 7 dạng Chu Yếm
function cap7(){return (bac()>=7||coLuc>0)&&co(them7("nv7"))&&co(them7("va7"))}
function bo(){var b=cap7()?"7":"";return {b:b,nv:ANH["nv"+b],va:ANH["va"+b],riu:ANH.riu,ho:!b&&bac()>=5&&co(them7("ho"))?ANH.ho:null}}
var RIULUA={},DOM=null;
function riuLua(g){if(bac()<4)return null;var c=RIULUA[g];if(c)return c;if(!co(ANH.riu))return null;var w=BDA.riu.m[g],x,i;c=RIULUA[g]=document.createElement("canvas");c.width=w[2]+52;c.height=w[3]+52;x=c.getContext("2d");x.shadowColor="#ff2a12";
 for(i=0;i<3;i++){x.shadowBlur=[24,14,7][i];x.drawImage(ANH.riu,w[0],w[1],w[2],w[3],26,26,w[2],w[3])}var g_=x.createLinearGradient(26,0,26+w[2],0);g_.addColorStop(0,"#0000");g_.addColorStop(.52,"#0000");g_.addColorStop(.72,"#000");x.globalCompositeOperation="destination-in";x.fillStyle=g_;x.fillRect(0,0,c.width,c.height);return c}
function domThan(){if(!DOM){DOM=document.createElement("canvas");DOM.width=DOM.height=64;var x=DOM.getContext("2d"),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,226,150,1)");r.addColorStop(.22,"rgba(255,140,40,.9)");r.addColorStop(.6,"rgba(220,40,16,.35)");r.addColorStop(1,"rgba(200,20,10,0)");x.fillStyle=r;x.fillRect(0,0,64,64)}return DOM}
function danhHieuTick(dt){var mo_=bac();if(player.dead||mo_<3&&!S.a)return;S.cn-=dt;var x=giua(),y=chan(),f=huong(),q=BDA.nvm[S.pose];if(S.cn>0)return;S.cn=.09;if(an_()||S.a&&S.a.an&&S.a.an(S.a.t))return;
 if(mo_>=3)hatThem({x:x+f*rnd(-14,16),y:y-rnd(34,52),vx:rnd(-14,14),vy:-rnd(16,46),t:0,l:rnd(.5,.9),r:rnd(.8,1.7),m:Math.random()<.4?"#c41c1c":"#ff8a2e",g:-12});
 if(mo_>=4&&q&&Math.random()<.6)hatThem({x:x+f*q[4]*K+rnd(-7,7),y:y-caoBay()+q[5]*K+rnd(-7,7),vx:rnd(-16,16)-f*8,vy:-rnd(24,60),t:0,l:rnd(.35,.6),r:rnd(1.2,2.6),m:Math.random()<.55?"#1a0506":"#e0301a",g:-20});
 if(mo_>=3&&player.ground&&Math.abs(player.vx)>60&&Math.abs(x-(S.buocX||0))>34){S.buocX=x;chop(x-f*8,y+3,.7,function(c,k){o(c,"c75",0,0,30,mo(k)*.85)},1,f)}
 if(mo_>=7)hatThem({x:x+rnd(-26,26),y:y-rnd(0,50),vx:rnd(-16,16),vy:-rnd(18,60),t:0,l:rnd(.7,1.3),r:rnd(1,2.2),m:Math.random()<.5?"#c41c1c":"#ff7a2e",g:-8})}
skinMa=function(){return "bd"};dhMaCua=function(){return "bd"};mdSkin=function(){return "bd"};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 var A=bo();if(!co(A.nv)||!co(A.riu)||!co(A.va))return false;var a=S.a,f=a&&a.mat||p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air),song=!p.dead,mo_=bac(),t=now/1000;
 if(song&&a&&a.an&&a.an(a.t))return true;c.save();c.translate(a&&a.dx||0,SKIN_CHAN-(song?caoBay():0)+(a&&a.dy||0));c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.scale(f<0?-K:K,K);if(song&&an_())c.globalAlpha*=.3;if(k==="dung0")c.scale(1,1+.008*Math.sin(t*2.6));
 bdVeNguoi(c,A,k,riuDang(),A.b,riuLua(riuDang()));var M=!A.b&&song&&BDA.mat[k];
 if(M&&mo_>=1){var s=30+5*Math.sin(t*3.2);c.save();c.globalAlpha*=.55+.2*Math.sin(t*3.2);c.globalCompositeOperation="lighter";c.drawImage(domThan(),M[0]-14-s/2,M[1]+46-s/2,s,s);c.restore()}
 if(M&&mo_>=2&&(Math.abs(p.vx)>150||p.dodgeTime>0)){c.save();var g=c.createLinearGradient(M[0]+6,0,M[0]-150,0);g.addColorStop(0,"rgba(255,90,40,.95)");g.addColorStop(.3,"rgba(230,24,16,.7)");g.addColorStop(1,"rgba(180,0,0,0)");c.fillStyle=g;c.beginPath();c.moveTo(M[0]+8,M[1]+2);c.quadraticCurveTo(M[0]-60,M[1]-6,M[0]-150,M[1]+4);c.quadraticCurveTo(M[0]-60,M[1]+2,M[0]+8,M[1]+8);c.fill();c.restore()}
 c.restore();return true};
// phân thân: cùng dáng, nhuộm đỏ đen sẵn một lần
function nhuom(i,m){var c=document.createElement("canvas"),x;c.width=i.naturalWidth;c.height=i.naturalHeight;x=c.getContext("2d");x.drawImage(i,0,0);x.globalCompositeOperation="source-atop";
 if(!m){x.fillStyle="rgba(84,8,10,.82)";x.fillRect(0,0,c.width,c.height)}else Object.keys(m).forEach(function(k){var q=m[k],g=x.createLinearGradient(0,q[1],0,q[1]+q[3]);g.addColorStop(0,"rgba(26,2,6,.84)");g.addColorStop(1,"rgba(176,18,14,.8)");x.fillStyle=g;x.fillRect(q[0],q[1],q[2],q[3])});return c}
function nhuomTam(){var b=cap7()?"7":"";if(MUC&&MUC.b===b)return MUC;if(!co(ANH["nv"+b])||!co(ANH["va"+b])||!co(ANH.riu))return null;return MUC={b:b,nv:nhuom(ANH["nv"+b],BDA["nv"+b].m),va:nhuom(ANH["va"+b]),riu:MUC?MUC.riu:nhuom(ANH.riu)}}
function veAnhThan(z){var v=S.vet[Math.max(0,S.vet.length-1-5*(z.i+1))],A=nhuomTam(),a=Math.min(1,(S.gio-z.t-.18)*5,(z.h-S.gio)*3);if(!v||!A||a<=0||!trongMan(z.x))return;if(S.gio-(z.dau||-9)<.12)a*=.55;
 o(ctx,Math.floor(S.gio*7+z.i)%2?"vn3":"vn4",z.x,chan()+2,72,a);ctx.save();ctx.globalAlpha=a*.86;ctx.translate(z.x,v.y);ctx.scale(v.m*K,K);bdVeNguoi(ctx,A,v.k,riuDang(),A.b);ctx.restore()}
function veBong(b){var A=nhuomTam();if(!A)return;var q=BDA["nv"+A.b].m[b.k_],m=BDA["nvm"+A.b][b.k_];ctx.save();ctx.globalAlpha=Math.max(0,1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*K,K);ctx.drawImage(A.nv,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2],q[3]);ctx.restore()}
function lop(m){m.slice().forEach(function(f){ctx.save();var k=Math.min(1,f.t/f.l);ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,k,f);ctx.restore()})}
function so(s,x,y,m,c){ctx.textAlign="center";ctx.font="800 "+c+"px 'Be Vietnam Pro',system-ui";ctx.lineWidth=2.8;ctx.lineJoin="round";ctx.strokeStyle=muc;ctx.fillStyle=m;ctx.strokeText(s,x,y);ctx.fillText(s,x,y)}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người
 _veTren(base);ctx.save();if(S.toi>.01){ctx.fillStyle="rgba(20,4,6,"+S.toi+")";ctx.fillRect(camera-80,-1200,W+160,2400)}ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";
 lop(S.sau);S.bong.forEach(veBong);S.anh.forEach(veAnhThan);
 if(!player.dead&&cap7()&&!(S.a&&(S.a.an&&S.a.an(S.a.t)||S.a.dx))){var x=giua(),y=chan(),yc=y-caoBay(),al=an_()?0:1,d=S.gio-S.ranh;
  if(d>1.6){var u=(d-1.6)%7;if(u<4.2)o(ctx,u<1.1||u>3.5?"c72":"c73",x,y-104,250,Math.min(1,u,4.2-u)*.5*al)}
  if(d>.3)o(ctx,"c75",x,y+4,84,Math.min(1,d-.3)*.75*al);if(d>.6)o(ctx,"c74",x-huong()*30,y-64+6*Math.sin(S.gio*1.3),70,Math.min(1,d-.6)*.8*al);
  if(al){ctx.save();ctx.translate(x-huong()*6,yc-68);ctx.rotate(S.gio*.35);o(ctx,"c70",0,0,88,.92);ctx.rotate(-S.gio*.8);o(ctx,"c71",0,0,122,.7);ctx.restore()}}
 ctx.restore()};
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";
 skillTargets().forEach(function(t){var q=t.ref;if(!trongMan(t.x))return;if(q.bdSo>S.gio)o(ctx,"dg5",t.x,q.y-(to_(t)?70:52),to_(t)?110:78,Math.min(1,(q.bdSo-S.gio)*4));else if(q.bdMat>S.gio)so("?",t.x,q.y-46,"#ffd0a0",15)});
 S.ten.forEach(veTen);lop(S.hu);
 if(!player.dead){var x=giua(),y=chan()-caoBay();if(an_())o(ctx,"at2",x+huong()*3,y-70,78,Math.min(1,(S.an-S.gio)*3)*.95);if(S.theT>S.gio)o(ctx,"at3",x,y-46,112,.16+.06*Math.sin(S.gio*6));
  if(bt_()){var con=S.bt-S.gio,a=con<1?.45+.4*Math.abs(Math.sin(S.gio*10)):.9;ctx.save();ctx.translate(x,y-50);ctx.rotate(S.gio*.9);o(ctx,Math.floor(S.gio*8)%2||S.gio-S.btD<.2?"dm4":"dm3",0,0,190,a);ctx.restore();so(Math.ceil(con)+"s",x,y-118,"#ffc49a",12)}}
 S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
var DH_MO=["Ấn trên ngực rực than hồng.","Mắt kéo vệt đỏ khi lao đi.","Than hồng bay quanh tay, mỗi bước để lại dấu chân cháy.","Lưỡi rìu bốc lửa đen viền đỏ.","Ngọn tóc và chót đuôi bắt lửa.","Bóng vượn khổng lồ hiện sau lưng khi ra tuyệt kỹ.","Chu Yếm thức dậy: áo mới, vòng nhật thực và lửa đen quanh người."];
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=BDA.i.mat});
var DS=NV_TEN_DH[8],TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=DS[i]});
function matMoi(){var k=danhHieu.mo>=7?"mat7":"mat";if(SKIN_NHO.bd!==BDA.i[k])Object.keys(SKIN_NHO).forEach(function(q){SKIN_NHO[q]=BDA.i[k]})}
var _dhVe=dhVe;dhVe=function(){matMoi();_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","","CHU YẾM THỨC DẦN"));p.appendChild(mk("div","dhKe",danhHieu.mo?DH_MO.slice(0,Math.min(7,danhHieu.mo)).join(" "):"Mỗi danh hiệu đánh thức thêm một phần sức mạnh cũ trên người."))};
var _dhMung=dhMung;dhMung=function(m){matMoi();_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=DH_MO[Math.max(0,danhHieu.mo-1)]+" +1% HP, +1% công"};

// ----- 12. Vũ khí: cùng chỉ số, đổi tên và hình thành rìu; cây đang mặc hiện trên tay -----
var I=BDA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I["d"+KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=t.text.replace(/\bSTR\b/g,"DEX")});if(b.rieng)b.rieng=b.rieng.replace(/\bSTR\b/g,"DEX")});
[["shu","d03"],["wei","d04"],["wu","d05"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["00","Thạch Phủ"],["01","Cốt Phủ"],["02","Lam Tinh Phủ"]],TP={shu:["03","Bạch Hạc Phủ"],wei:["04","Huyền Lang Phủ"],wu:["05","Thương Lãng Phủ"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k="d"+vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I["d"+vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 13. Nút chiêu và dòng trạng thái -----
var nhan3=[],dong=mk("span");dong.id="bdBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho bdNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var s=mk("style");s.textContent=".bdGoi{box-shadow:0 0 0 2px #ffd0a0,0 0 14px 3px #ff5a2ecc!important}#bdBuff{color:#ffc49a}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;var n=S.anh.length;
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],t=id==="bdBao"&&n?n+" bóng":"",day=id==="bdSuc"&&S.lai>S.gio&&!(skillCd.bdSuc>0);uiSet("bdN"+i,t+"|"+day,function(){e.textContent=t;el("skill"+(i+1)).classList.toggle("bdGoi",!!day)})});
 var b=[];if(bt_())b.push("Bất tử "+Math.ceil(S.bt-S.gio)+"s");if(an_())b.push("Tàng hình "+Math.ceil(S.an-S.gio)+"s");if(n)b.push("Phân thân "+n+" · "+Math.ceil(S.anh[0].h-S.gio)+"s");if(S.theT>S.gio)b.push("Thế Thân "+Math.ceil(S.theT-S.gio)+"s");
 uiSet("bdKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong)};

// ----- 14. Auto: gọi phân thân, ẩn rồi bước ra sau lưng bổ, phần còn lại đánh giáp mặt -----
["bdTK","bdAn","bdLui"].forEach(function(k){if(farmPrefs[k]===undefined)farmPrefs[k]=true});
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 function dong_(t,s,k,id){return farmRow(t,s,farmToggle(id,function(){return farmPrefs[k]!==false},function(v){farmPrefs[k]=v}))}
 [mk("div","qHead","CHIÊU CỦA BẠCH DIỆM"),dong_("Dùng tuyệt kỹ","Khai Sơn, Vạn Ảnh Trảm và Vạn Viên Loạn Thế khi gặp boss, Tinh Anh hoặc đông quái.","bdTK","autoBdTK"),dong_("Ẩn Tức rồi Súc Địa","Tàng hình ngay trước khi bước ra sau lưng để đòn bổ mạnh hơn.","bdAn","autoBdAn"),dong_("Lùi khi yếu máu","Dưới nửa HP thì ẩn mình, gầm dọa quái hoặc né ra xa.","bdLui","autoBdLui")].forEach(function(e){p.insertBefore(e,n)})};
function san(id){return skillSlots.indexOf(id)>=0&&skillReady(id)}
function raO(id,d){if(d)player.face=d;var i=skillSlots.indexOf(id);return i>=0&&castSkill(i)}
BUFF_TRUOC=[{id:"bdVien",con:function(){return S.anh.length>0}}];
autoSelfSkill=function(){
 var t=autoTarget;if(!t||t.kind==="loot"||t.kind==="bia"||player.climbing||!(player.ground||t.ref.fly))return false;
 var x=giua(),ds=gan(480,110);if(!ds.length)return san("bdSuc")&&raO("bdSuc");
 var hp=player.hp/player.maxHp,m=ds[0].x>=x?1:-1,an=an_(),bt=S.bt>S.gio+.6,TK=farmPrefs.bdTK!==false,bg=ds.filter(lon)[0],nguy=pb&&(pbDeDoa()||dtTrongLua(x,4))||boss&&!boss.dead&&boss.telegraph>0&&Math.abs(boss.x+boss.w/2-x)<240;
 function n_(r,s){return ds.filter(function(z){var d=(z.x-x)*(s||1);return s?d>-20&&d<r:Math.abs(d)<r}).length}
 var dR=n_(300,1),dL=n_(300,-1),d=dR===dL?m:dR>dL?1:-1,kcB=bg?Math.abs(bg.x-x):999,e=bg&&kcB<300?(bg.x>=x?1:-1):d,ganN=n_(130);
 if(an&&raO("bdSuc"))return true;
 if(nguy&&!bt&&!an){if(!(S.theT>S.gio)&&raO("bdThe"))return true;return raO("bdSuc")}
 if(farmPrefs.bdLui!==false&&hp<.5&&ganN&&!bt&&!an){if(raO("bdAn")||raO("bdDiem")||raO("bdThe"))return true;if(player.dodgeCooldown<=0&&hp<.35){var b=bien(),dl=dR<dL?1:-1;if(x+dl*140<b[0]||x+dl*140>b[1])dl=-dl;player.face=dl;dodge();if(player.dodgeTime>0)return true}}
 if((n_(300)>=2||bg)&&!S.anh.length&&raO("bdVien"))return true;
 if(S.anh.length&&S.anh[0].h-S.gio<1.6&&n_(200)&&raO("bdBao"))return true;
 if(TK&&!an){if((kcB<470||n_(470)>=4)&&raO("bdLoan"))return true;if((kcB<480||n_(480,e)>=3)&&raO("bdKhai",e))return true;if((kcB<420||n_(420)>=3)&&raO("bdVan"))return true}
 if(farmPrefs.bdAn!==false&&san("bdAn")&&skillSlots.indexOf("bdSuc")>=0&&(skillCd.bdSuc||0)<=.4&&player.mp>40&&raO("bdAn"))return true;
 if(raO("bdSuc"))return true;
 var U=[];function them(id,diem){if(san(id))U.push([id,diem])}var nT=n_(250,e);
 if(nT){them("bdPhong",10+nT*3);them("bdLiet",12+n_(240,e)*2)}if(n_(150))them("bdToan",8+n_(150)*4);if(n_(260)>=2)them("bdDiem",6+n_(260)*2);if(!S.anh.length&&n_(110)&&skillSlots.indexOf("bdVien")<0)them("bdBao",9);
 U.sort(function(a,b){return b[1]-a[1]});for(var i=0;i<U.length;i++)if(raO(U[i][0],e))return true;return false;
};
autoCastSkill=function(){return false};

// ----- 15. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=8;return r};
mdTenHien=function(){return tenNV||"Bạch Diệm"};
mdTenNgau=function(){var h1=["Bạch","Hoang","Dã","Viên","Cốt","Sơn","Hỏa","Ảnh"],t=["Diệm","Viên","Lâm","Phong","Ảnh","Khâu","Tuyết","Linh"],r,a,b;do{a=h1[Math.floor(Math.random()*8)];b=t[Math.floor(Math.random()*8)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Du Hiệp/g,DS[0]).replace(/Nghĩa Sĩ/g,DS[1]).replace(/Kiếm Khách/g,DS[2]).replace(/Kiếm Thánh/g,DS[6])}
function loiNang(s){return s.replace(/Đường kiếm/g,"Đường rìu")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=DS[a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("để chém liên tục","để bổ rìu liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Bạch Diệm";mdMoTen("Người trong thôn gọi bạn là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["bdPhong","bdSuc","bdToan","bdKhai"];
var _vao=mdTranVao;mdTranVao=function(){_vao();character.dex=5+Math.round((character.str-5)/C.he);character.str=5;updateCharacterUI();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI()};
window.BD_THU={S:S,C:C,dex:dex,riu:riuDang,chi:chiTho,cap7:cap7};
})()}
// =====================================================================
// BẠCH DIỆM, CỐT TRUYỆN (v6.48): cảnh đánh thức, lời riêng, chuỗi Kẻ báo tin, trailer, đêm Lạc Dương cháy
// =====================================================================
var BDT={"1": "@@anh/BDT/1.webp@@", "2": "@@anh/BDT/2.webp@@", "3": "@@anh/BDT/3.webp@@", "4": "@@anh/BDT/4.webp@@", "5": "@@anh/BDT/5.webp@@", "6": "@@anh/BDT/6.webp@@", "lat": "@@anh/BDT/lat.webp@@", "ket": "@@anh/BDT/ket.webp@@", "mo": "@@anh/BDT/mo.webp@@"};
// Cảnh này nhân vật nào cũng xem được: chiếu một lần, ngay sau cảnh kết Hồi 7 đầu tiên trên máy
CANH_TRUYEN.bd_mo=[["","Cùng đêm ấy, sâu dưới lăng, còn một sợi xích chưa ai đụng tới.",BDT.mo],["","Tiếng gọi đã tắt. Không còn gì níu sợi xích lại nữa. Một mắt xích nứt ra."],["","Trên nền đá chỉ còn một dấu chân đỏ như than, hướng về phía có khói bếp."],["","Bạch Diệm đã thức giấc. Vào Thiết lập, chọn ĐỔI NHÂN VẬT để gặp."]];
if(BDG){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",Q=questById;

// ----- 1. Người nói -----
NPC_ANH.bd={img:newImg(BDA.i.mat),m:[[0,0,BDA.icc[2],BDA.icc[3]]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="bd"?mdTenHien():_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Lúc lão vớt lên, tay thiếu hiệp còn nắm chặt mảnh vải có dấu đầu hổ này, bên cạnh là một cây rìu xương. Lão cất giúp cả hai, giờ trả lại. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[["mun","Mun ngửi thấy mùi rừng già lắm, già hơn cả cái thôn này."],["bd","Rừng nào?"],["mun","Rừng không còn nữa."]]},
 luyen_vo:{done:"Ngươi bổ rìu như người chẻ củi, mà cái cọc phía sau cũng nứt theo. Ta dạy võ ba mươi năm, chưa thấy thế này bao giờ. Trinh sát ở Đào Nguyên đang cần người.",sau:[["bd","Ta không nhớ ai dạy. Tay tự nhớ."]]},
 don_duong:{them:[["bd","Chúng thấy ta là đứng khựng lại. Như thể đã gặp ở đâu rồi."]]},
 the_tre:{them:[["bd","Ta nghe tiếng vó ngựa. Còn xa lắm, nhưng đang tới."],[DN,"Ta có nghe gì đâu… Khoan. Đúng là có thật!"]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, ngươi giục đóng cổng từ lúc trời còn sáng. Sao ngươi biết chúng tới?"],["bd","Gió đổi mùi."],["mun","Mun cũng ngửi thấy. Nhưng anh ấy ngửi thấy trước Mun nửa ngày."]]},
 du_hiep:{xong:[[LB,"Nghe không? Dã Viên, cả làng đang gọi thiếu hiệp như thế. Muốn biết mình là ai thì tới Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["bd","Ở đây người ta gọi ta để mời cơm. Chỗ khác thì không."]]},
 son_tac:{them:[["","Trên đường về, mấy người lính Trác Quận thấy {ten} thì lùi sang bên kia đường."],["bd","Đi đâu cũng vậy. Quen rồi."]]},
 lenh_bai:{sau:[["bd","Ai cũng có tấm thẻ ghi tên. Ta thì không có gì ghi."]]},
 khong_mau:{sau:[["bd","Đất nung thì không sợ ta. Người sống mới sợ."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn thiếu hiệp. Đưa tay đây ta xem mạch cho. …Mạch này chậm như mạch gấu ngủ đông. Mà bàn tay thì nóng như ủ than.",sau:[["bd","Thuốc này để cho người trong trại đi. Ta tự lành."],[HN,"Người trong trại sợ ngươi lắm. Ta thì không."]]},
 a_tu:{them:[["bd","Trước khi chạy hắn nhìn ta rồi khóc. Hắn bảo: hóa ra lời đồn là thật."],[TL,"Lời đồn gì?"],["bd","Hắn không kịp nói."]]},
 nghia_si:{them:[["","Lính trong doanh nhường cả một dãy bàn trống cho {ten}. Không ai ngồi gần."],["bd","Họ sợ thì cứ để họ sợ. Miễn là họ còn sống."]]},
 dep_khan_vang:{sau:[["bd","Dấu chân của chúng đi theo dấu chân ta. Từ Bình An Thôn tới tận đây."],[TL,"Chúng tìm ngươi à?"],["bd","Hoặc chúng đi cùng hướng với thứ mà ta đang tìm."]]},
 loi_bia:{them:[["bd","Trên bia còn một hình khắc nhỏ. Con vượn đầu trắng, chân đỏ. Bị ai đó đục mất mặt rồi."]]},
 hang_o:{sau:[["bd","Hang này từng có vượn ở. Vách còn vết móng, cũ lắm."]]},
 troi_vang:{done:"Hắn nói gì trước khi tan? “Ngươi tới rồi, vậy là sắp có đại chiến.” …Hắn nói thiếu hiệp à? Nghe như lời chào người quen.",sau:[["bd","Hắn không chửi ta. Hắn chỉ mệt."]]},
 giap_rong:{them:[["bd","Bộ giáp quỳ xuống khi thấy ta. Ta không thích thế."]]},
 kiem_khach:{xong:[["boss","Chân đỏ, đầu trắng… Bốn trăm năm trước chúng ta cũng thấy ngươi trên núi. Hôm sau thì ra trận."],["bd","Ta không gọi trận ấy tới."],["boss","Không ai hỏi ngươi cả. Bọn ta chỉ chạy."],[LB,"Liệp Ảnh rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."],["bd","Lão trượng, lúc vớt ta lên, sao lão không sợ?"],[LB,"…Lão già rồi. Người già thì tiếc một ngọn đèn hơn là sợ một lời đồn."]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên mà còn thở, hiếm đấy. Chân ngươi đỏ như vừa giẫm than. Ta là Triệu Dực. Sang Quan Độ đi, ta đang thiếu người gan."],["bd","Ngươi không lùi lại."],[TD,"Mười vạn quân trước mặt, ta còn chỗ nào mà lùi."]]},
 do_tham:{sau:[["bd","Đêm nay gió từ phía kho lương thổi tới, toàn mùi dầu. Ở đó sẽ cháy."],[TD,"Ta đã kịp bảo ngươi là sẽ đốt đâu?"]]},
 o_sao:{sau:[["bd","Lần này lửa tới là vì ta châm. Lạ thật, nhẹ người hơn là chỉ biết trước."]]},
 thu_nha:{xong:[["","Trong bọc có một lá thư không đề tên. Giữa trang vẽ một con vượn đầu trắng, chân đỏ."],["","“Thấy nó thì chạy. Đừng hỏi. Mẹ thằng Cả đã không chạy.”"],[TD,"Giống ngươi thật. Họ viết cứ như ngươi là bệnh dịch."],["bd","Họ viết đúng một nửa. Thấy ta thì phải chạy. Nhưng không phải chạy ta."]]},
 dao_di_dau:{them:[["bd","Dưới núi Ly Sơn có thứ gì đang kéo ta. Như sợi xích buộc vào xương."]]},
 dh_do_uy:{xong:[[TD,"Cốt Phủ Sứ! Cả ba mươi người đều còn đây. Ngươi cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["","Ba mươi người lính xếp hàng. Người đầu tiên bước lên, bắt tay {ten}."],["bd","…Tay ta nóng."],[TD,"Trời lạnh, thế càng tốt."]]},
 tra_no:{loi:[[.3,"lu_bo","Kẻ chân đỏ. Đêm ấy ngươi đứng giữa cổng thành, la hét bảo dân chạy. Ta còn tưởng ngươi điên."],[.6,"lu_bo","Ngươi đánh như muốn đòi nợ. Nhưng đêm ấy ta chưa hề chạm vào ngươi."],[.61,"bd","Vậy ai?"]],xong:[["","Lữ Bố ngã xuống. Lần này bạn là người đứng lại."],["lu_bo","Kích của ta còn chưa vung thì ngươi đã gục. Quay lại mà nhìn phía sau ngươi ấy."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]]},
 no_diem:{sau:[["bd","Hắn nhìn ta rồi thở phào. Hắn tưởng ta tới báo tin cho hắn được nghỉ."]]},
 linh_cua_ai:{them:[["bd","Ta đi trước đội quân, họ cứ thế đi theo. Ta chưa bao giờ muốn dẫn ai đi đánh nhau cả."]]},
 phi_tuong:{them:[["bd","Ta sẽ nói lại với nàng. Tin này ta báo tới nơi được."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],["bd","Tên ngươi hay đấy. Giữ cho kỹ."],[TD,"Ba quân đang hô tên ngươi đấy, Bạch Viên Vương! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ ngươi ở thôn."]]},
 ky_lan_khoc:{xong:[["","Kỳ Lân đứng dậy, bộ lông đã sạch màu độc. Nó bước tới, cúi đầu trước {ten} thật lâu."],["ky_lan_doc","…Chu Yếm…"],["bd","Nó gọi ai thế?"],[HN,"Sách thuốc cũ có chép: Chu Yếm, vượn đầu trắng chân đỏ, thấy nó thì có đại chiến. Loài ấy tuyệt từ lâu rồi. Kỳ Lân cúi đầu vì gặp lại người cùng thời."]]},
 kho_nhuc_ke:{sau:[["bd","Lão chịu đòn để người ta tin. Ta nói thật mà chẳng ai tin."],[HC,"Vậy thì ngươi thiếu một trận đòn đấy! Ha ha… Thôi, lão đùa."]]},
 chat_xich:{done:"Một rìu là đứt! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém.",sau:[["bd","Ta ghét xích."]]},
 dong_phong:{sau:[["bd","Gió này ta nghe thấy từ ba hôm trước."],[HC,"Sao ngươi không nói?"],["bd","Nói rồi. Lính của lão bỏ chạy hết."]]},
 thuyen_khong_lai:{them:[["bd","Người trên thuyền quay mặt đi khi thấy ta. Chết rồi mà vẫn còn sợ."]]},
 van_nguoi:{them:[["bd","Một vạn ba nghìn cái tên. Trong sổ có ai ghi tên con vượn báo tin không?"],["chu_du","Không có. Nhưng còn một dòng trống, ta chừa cho ngươi."]]},
 dh_dai_tuong:{xong:[["hoa_hau","Đi trước chiến tranh mà không phải kẻ gây ra nó. Ta hiểu cảm giác ấy, chẳng ai tin cả."],["bd","Ngươi thì tin à?"],["hoa_hau","Hỏi người giữ cửa lăng ấy. Hắn biết kẻ nào đã giết ngươi."],[HC,"Hoang Thần Sứ, cửa Tần Lăng mở rồi! Nhưng ngươi về thôn trước đi. Lão thấy mặt ngươi trắng bệch."]]},
 loi_luu_ba:{done:"Sái Mạo nói với thiếu hiệp rồi à. Ngồi xuống đây. Chuyện này lão nợ thiếu hiệp từ cái đêm vớt lên."},
 cua_lang:{loi:[[.3,"thong_soai","Kẻ báo tin. Bốn trăm năm trước ngươi đứng trên núi nhìn chúng ta xuống lăng. Sao ngươi không kêu?"],[.31,"bd","Ta có kêu. Không ai ngẩng lên."],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]]},
 giu_den:{xong:[[TP,"Giữ được rồi! Ngươi hô một tiếng là cả thôn vớ lấy gậy, không ai hỏi vì sao."],["mun","Mun cũng cào được một tên! Cào vào ủng thôi, nhưng mà cào rồi."],["bd","Lần đầu tiên có người nghe ta mà không chạy."],[LB,"Đèn còn. Lửa nhỏ hơn trước, mà vẫn còn. Đi thôi, phải cắt từ gốc."]]},
 lua_cu:{them:[["bd","Lá thư vẽ con vượn ta cũng đốt rồi. Họ không cần chạy nữa."]]},
 song_ngung:{xong:[["hoa_hau","Ta… không phải chèo nữa à? Được. Vậy ta ngủ đây."],[HC,"Sông chảy xuôi rồi! Uống với lão một chén đã, rồi đi đâu hẵng đi."],["bd","Rót đi. Lần này ta không ngửi thấy gì trong gió cả."]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Con vượn điềm gở! Trẫm đã cho giết hết loài các ngươi, sao còn một con?"],[.34,"bd","Vì ngươi vẫn chưa thôi đánh nhau."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["","Bạn đọc cái tên cuối cùng: Doanh Chính. Ngọn đèn cuối trong lăng tắt."],["thuy_hoang","…Mẹ gọi. Trẫm về."],["","Dưới lăng im hẳn. {ten} đứng nghe rất lâu. Không có tiếng vó ngựa nào."],[LB,"Chu Yếm Tái Thế. Thiên hạ gọi thiếu hiệp như thế đấy. Lần này họ gọi mà không ai chạy cả. Về thôn đi."]]},
 binh_an:{done:"Thiếu hiệp về đúng lúc lắm. Đèn sắp cạn dầu rồi, lão không châm thêm nữa. Trên tay thiếu hiệp cầm hoa gì thế? Ngồi xuống, kể lão nghe."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them)});
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});return ok};

// ----- 3. Chuỗi phụ Kẻ báo tin: bốn nơi từng cháy, mỗi nơi còn một người đã tin và đã chạy -----
var CH=[
 {id:"tin_mot",name:"Bà cụ xóm Hạ",giver:HN,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Có bà cụ sống sót từ một xóm đã cháy nhận ra Bạch Diệm. Tìm lại đồ đạc bà bị cướp ở Trác Quận.",
  moi:[[HN,"Có bà cụ xóm Hạ thấy ngươi đi ngang thì bật khóc. Bà không sợ, bà mừng. Bọn cướp lấy mất tay nải của bà. Tìm lại giúp bà nhé?"]],xong:[[HN,"Tay nải đây rồi. Bà cụ kể năm ấy có con vượn trắng vào xóm đập cửa từng nhà. Ai cũng cầm gậy đuổi. Bà thì bế cháu chạy theo hướng nó chỉ."],["bd","Xóm ấy còn mấy người?"],[HN,"Hai. Bà với đứa cháu."],["bd","…Hai người. Vậy là ta đã không chạy uổng."]],goals:[{k:"collect",map:1,who:["*"],chance:.12,n:5,label:"Tay Nải Bị Cướp (từ quái Trác Quận)"}]},
 {id:"tin_hai",name:"Người đốn củi",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Một người đốn củi khắc hình vượn trắng lên chuôi rìu rồi đánh rơi trong Hắc Phong Động. Tìm lại chiếc rìu ấy.",
  moi:[[HP,"Có lão đốn củi trốn trong hang bị giặc lấy mất cây rìu. Trên chuôi khắc hình con vượn, lão bảo là bùa cứu mạng. Nhìn ngươi, ta đoán lão không nói bừa."]],xong:[[HP,"Lão đốn củi nói năm ấy con vượn đứng chắn giữa đường, không cho lão về làng. Lão chửi nó cả buổi chiều. Tối đến, làng cháy."],["bd","Lão ném ta ba hòn đá. Hòn thứ ba trúng."],[HP,"Lão nhờ ta đưa ngươi cái này. Ba hòn đá, gói trong vải đỏ. Lão bảo xin lỗi."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Rìu Khắc Hình Vượn (từ quái Hắc Phong)"}]},
 {id:"tin_ba",name:"Đứa trẻ trong thư",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Một người lính Viên giữ bức vẽ con vượn trắng của con mình. Tìm lại bức vẽ ấy.",
  moi:[[TD,"Lính Viên có đứa giữ bức vẽ con nít, vẽ con vượn trắng cười toe. Nó bảo con nó sống được là nhờ con vượn ấy. Bức vẽ rơi mất rồi, tìm giúp nó đi."]],xong:[["","Trên giấy là một con vượn trắng cõng đứa bé. Nét vẽ nguệch ngoạc, chân tô đỏ chót."],["bd","Nó khóc suốt quãng đường. Ta làm mặt xấu cho nó cười."],[TD,"Ngươi mà cũng biết làm mặt xấu à?"],["bd","Không cần làm nhiều."]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Bức Vẽ Con Vượn (từ Viên Quân)"}]},
 {id:"tin_bon",name:"Người đánh kẻng",giver:HC,sau1:"thuyen_khong_lai",lv:52,gold:3500,stones:6,desc:"Người đánh kẻng ở bến sông năm xưa đã tin Bạch Diệm và gõ kẻng cho cả bến chạy. Tìm lại chiếc dùi kẻng của người ấy.",
  moi:[[HC,"Trên thuyền ma có ông già cứ gõ tay vào mạn thuyền, gõ theo nhịp kẻng báo giặc. Ông ấy mất cái dùi. Ngươi xem tìm được không."]],xong:[[HC,"Ông ấy cầm dùi rồi mới chịu yên. Năm ấy ở bến này ai cũng bảo ông điên, tin một con vượn mà đi gõ kẻng. Cả bến kịp lên thuyền, chỉ ông không kịp."],["bd","Ta đã bảo ông chạy."],[HC,"Ông nói: chạy thì ai gõ. Bốn chỗ, bốn người tin ngươi. Ngươi còn đếm số người đuổi đánh ngươi nữa không?"],["bd","…Thôi. Đếm bốn người ấy là đủ."],["mun","Tính cả Mun là năm."]],goals:[{k:"collect",map:10,who:["*"],chance:.01,n:1,label:"Dùi Kẻng Bến Sông (từ thủy quân Xích Bích)"}]}
];
CH.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Kẻ báo tin",tuTra:true,share:.8,after:[q.sau1].concat(i?[CH[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<CH.length;i++){var q=CH[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(acceptQuest(q.id))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};

// ----- 4. Cảnh truyện -----
var THON=TR_GOC["3"],LANG=TR_GOC["7"];
CANH_TRUYEN.bia=[[TU,"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",BDT[5]],["","{ten} dò từng dòng, từ trên xuống dưới. Không có tên mình."],["bd","Ta không có trong này."],[TU,"Dòng cuối không phải tên người. Thiếu hiệp nhìn kỹ xem."],["","Dòng cuối khắc hình một con vượn đầu trắng. Bên cạnh, ai đó đã đục đá, rồi lại khắc thêm một chữ: “Oan”."],["bd","Ai khắc chữ ấy?"],[TU,"Người sống sót. Họ khắc sau, khi thành đã cháy xong."]];
CANH_TRUYEN.lat=[["","Đêm Lạc Dương. Kẻ báo tin chạy ngược dòng người, đập cửa từng nhà.",BDT[3]],["bd","Ta nhớ rồi. Ta hét khản cả cổ."],[LB,"Dân trong thành thấy con vượn điềm gở thì tưởng nó gọi giặc tới. Người ném đá, người cầm giáo…"],[LB,"Thiếu hiệp không chết vì giặc. Thiếu hiệp chết vì chính những người mình tới cứu."],["","{ten} nhìn xuống hai bàn tay đỏ. Rất lâu không nói gì."],["bd","Họ có chạy kịp không?"],[LB,"Họ đuổi đánh thiếu hiệp ra tới bờ sông thì trong thành bốc lửa. Ai chạy theo đánh thiếu hiệp, người đó sống.",BDT[4]],["bd","Vậy thì được."],[LB,"Lão vớt thiếu hiệp ở khúc sông ấy, đúng đêm tuyết. Trên người không có gì ghi tên. Loài của thiếu hiệp có tên trong sách, còn thiếu hiệp thì chưa ai đặt cho.",BDT.lat],[LB,"Đèn lão soi vào thì tóc trắng như có lửa. Lão gọi đại một tiếng: {ten}. Thiếu hiệp mở mắt."],["bd","Tên này là lão đặt."],[LB,"Ừ. Lão xin lỗi, tới giờ mới nói."],["bd","Tên hay. Ta giữ."],[LB,"Dưới lăng cũng có kẻ đang gọi thiếu hiệp, gọi bằng tên của loài đã tuyệt. Đừng thưa tên ấy.",LANG],["mun","Mun chỉ biết mỗi tên {ten} thôi."]];
CANH_TRUYEN.ket=[["","Đèn trong lăng tắt hết rồi. Lúc {ten} quay ra, hai bên lối đi có người đứng. Dân Lạc Dương, cả một thành.",BDT.ket],["bd","Ta tránh đường cho. Các người đi trước đi."],["","Không ai lùi lại. Từng hàng người chắp tay, cúi đầu."],["","“Đêm ấy tôi ném trúng cậu. Tôi nhớ tới giờ.”"],["","“Cậu bảo chúng tôi chạy. Chúng tôi sống thêm được một đêm, đủ để đưa lũ nhỏ ra khỏi thành.”"],["bd","Lũ nhỏ… có ra được không?"],["","“Ra được cả. Cậu tên là gì, để chúng tôi còn kể lại?”"],["bd","{ten}."],["","Cái tên ấy được gọi lên, một người, rồi mười người, rồi cả một thành. Lần này không ai bảo chạy."],["","Đứa bé đi cuối đoàn đặt vào tay hắn một bông hoa trắng, rồi tan vào ánh sáng."],[LB,"Đèn của lão cạn dầu rồi. Nhưng thiếu hiệp còn ngồi đây. Có tên, có người gọi, thế là đủ để ở lại.",THON],["mun","Mùi rừng già hết rồi. Giờ chỉ có mùi khói bếp."],["bd","Gió đang đổi."],[LB,"Lại có giặc à?"],["bd","Không. Mưa thôi. Thu quần áo vào đi."]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Đầu trắng, chân đỏ. Ta đọc về loài của ngươi rồi, sách bảo gặp là điềm gở."],["bd","Vậy sao ngươi không chạy?"],["co_gai","Ta chạy đủ rồi. Không chạy thêm vì một con vượn đâu."],["","Ngẩng lên thì cô gái đeo chuông bạc đã đi mất."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["bd","Nghe tiếng chuông của ngươi thì ta biết không có giặc."],["co_gai","Sao lại thế?"],["bd","Có giặc thì ngươi tháo chuông ra."]]);

// ----- 5. Trailer: sáu tranh. Không nói ai đã giết hắn -----
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=BDT[i];
var _st=mk("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:25%;top:24%;width:min(460px,36vw)}}@media (orientation:portrait){#mdLogo{top:57%;width:min(420px,74vw)}}";document.head.appendChild(_st); // ngang: khoảng trời trống bên trái
TR_GIAY=6.4;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Sách cũ chép: hễ thấy nó, thiên hạ có đại chiến.",[.5,.4,1.14],[.5,.5,1.02],[.32,.5],"bui"],
 ["Ta nghe tiếng vó ngựa trước cả khi chúng thắng yên.",[.5,.5,1.03],[.55,.45,1.14],[.7,.5],"bui"],
 ["“Điềm gở tới rồi! Đuổi nó đi!”",[.55,.4,1.15],[.5,.5,1.03],[.5,.5],"lua"],
 ["Lửa tới thật. Lần này, ta không chạy nữa.",[.5,.5,1.03],[.5,.42,1.15],[.3,.5],"lua"],
 ["Kẻ báo tin cũng biết cầm rìu.",[.45,.45,1.14],[.52,.5,1.03],[.5,.5],"lua"],
 ["Ta tỉnh dậy ở một ngôi làng nhỏ. Có người gọi ta là Bạch Diệm.",[.65,.45,1.14],[.5,.5,1.02],[.68,.6],"bui"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){mdPhu(g,w,h,"#1a0d0c")}})});

// ----- 6. Trận mở màn: đêm Lạc Dương cháy, chặn quân Tây Lương cho dân ra khỏi thành -----
var D={ds:[],qua:0,hen:0,t:0,nem:[]},DU=26,DAN=["npc_hoa_nuong","npc_a_phuc","npc_do_lao","npc_luc_an","npc_tuan_du"],BONG={},TRO=[];
for(i=0;i<46;i++)TRO.push([Math.random(),Math.random(),.6+Math.random()*.7,Math.random()<.35]);
function tranDau(){return !!(pb&&pb.moMan)}
function dan(g,i,x,y,cao,f){var n=NPC_ANH[DAN[i]],q=n&&n.m[0],c=BONG[i];if(!c&&n&&qdCo(n.img)){c=BONG[i]=document.createElement("canvas");c.width=q[2];c.height=q[3];var h=c.getContext("2d");h.drawImage(n.img,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);h.globalCompositeOperation="source-atop";h.fillStyle="#2a1210b8";h.fillRect(0,0,q[2],q[3])}if(!c)return;var k=cao/q[3];g.save();g.translate(x,y);g.scale(f<0?-1:1,1);g.drawImage(c,-q[2]*k/2,-cao,q[2]*k,cao);g.restore()}
var _vao=mdTranVao;mdTranVao=function(){D={ds:[],qua:0,hen:0,t:0,nem:[]};_vao();player.x=300;player.face=1;showBossNotice("ĐÊM LẠC DƯƠNG CHÁY · CHẶN GIẶC CHO DÂN CHẠY");ten()};
function ten(){el("mapName").textContent="DÂN RA KHỎI THÀNH "+D.qua+"/"+DU}
var _tick=mdTranTick;mdTranTick=function(dt){
 var b=pb.buoc;_tick(dt);if(!pb)return;D.t+=dt;
 if(b<4){D.hen-=dt;if(D.hen<=0&&D.qua+D.ds.length<DU){D.hen=.7+Math.random()*.6;D.ds.push({x:1040+Math.random()*60,i:Math.floor(Math.random()*5),v:120+Math.random()*50,t:Math.random()*6})}}
 if(pb.buoc>=4&&D.ds.length+D.qua<DU)D.qua=DU-D.ds.length;
 for(var i=D.ds.length-1;i>=0;i--){var p=D.ds[i],v=pb.buoc>=4?3:1;p.t+=dt*v;p.x-=p.v*dt*v;if(p.x<-30){D.ds.splice(i,1);D.qua++}}ten();
 D.nem.forEach(function(z){z.t+=dt});
 if(b===2&&pb.buoc===3)mdGoi((CAM_UNG?"Lữ Bố vung kích thì bấm NÉ":"Lữ Bố vung kích thì bấm phím K để né")+". Dân vẫn đang chạy sau lưng bạn!","dodge");
 if(b===3&&pb.buoc===4){ // Lữ Bố chưa kịp ra đòn: thứ đánh gục hắn bay tới từ sau lưng, không nói rõ là ai
  var L=pb&&mobs.filter(function(m){return m.laBoss&&m.hp>0})[0];if(L){L.lao=null;L.tt="";L.choang=9;player.face=L.x>player.x?1:-1}
  var f=player.face||1;for(var j=0;j<9;j++)D.nem.push({f:f,t:-j*.09,y:Math.random()*34-14,d:j%3===2});
  showBossNotice("CÓ GÌ ĐÓ SAU LƯNG");mdGoi("Người cuối cùng đã ra khỏi thành. Kích của Lữ Bố còn chưa vung.")}
 if(b===4&&pb.buoc===5)mdGoi("Hòn đá lăn dưới chân. Không phải của giặc.");
};
var _tren=veHkTren;veHkTren=function(base){
 if(tranDau()){ctx.save();ctx.translate(0,base-420);D.ds.forEach(function(p){dan(ctx,p.i,p.x,420-Math.abs(Math.sin(p.t*9))*4,74,-1)});ctx.restore();
  ctx.save();TRO.forEach(function(m){var y=(((m[1]-D.t*.16*m[2])%1)+1)%1*(H+40)-20,x=camera+(((m[0]+Math.sin(D.t*.7+m[1]*9)*.03-D.t*.05*m[2])%1)+1)%1*(W+40)-20;ctx.globalAlpha=.75;ctx.fillStyle=m[3]?"#ff9a3a":"#4a2c28";ctx.fillRect(x,y,m[3]?2:3,m[3]?2:3)});ctx.restore()}
 _tren(base)};
var _kn=veKnTruoc;veKnTruoc=function(){_kn();if(!tranDau()||!D.nem.length)return;var x=player.x+player.w/2,y=player.y+player.h-46;ctx.save();
 D.nem.forEach(function(z){var k=z.t/.34;if(k<0||k>1.8)return;var u=Math.min(1,k),X=x-z.f*(330*(1-u)+(k>1?(k-1)*26:0)),Y=y+z.y-90*Math.sin(Math.PI*u)*.6+(k>1?(k-1)*70:0);ctx.save();ctx.translate(X,Y);ctx.rotate(z.t*9*z.f);
  if(z.d){ctx.strokeStyle="#4a2c1c";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-15,0);ctx.lineTo(9,0);ctx.stroke();ctx.fillStyle="#ff8a2e";ctx.beginPath();ctx.arc(12,0,6,0,7);ctx.fill();ctx.fillStyle="#ffe08a";ctx.beginPath();ctx.arc(12,0,3,0,7);ctx.fill()}
  else{ctx.fillStyle="#6d625c";ctx.strokeStyle="#241a18";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-7,2);ctx.lineTo(-3,-6);ctx.lineTo(5,-5);ctx.lineTo(8,2);ctx.lineTo(1,7);ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()});ctx.restore()};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu("Dân trong thành chạy ra được cả. Kẻ báo tin thì không. Đêm ấy, một ông lão ở Bình An Thôn vớt được người tóc trắng ôm cây rìu xương bên bờ sông: công lực mất hết, không giấy tờ, không ai biết tên. Hắn chỉ nhớ mình đã chạy tới để nói một điều gì đó.")};
window.BD_THU.CH=CH;
})()}
/*BACH_DIEM_HET*/
// Còn từ 55% HP thì buff trước, yếu hơn thì để chiêu cứu mạng của nhân vật đi trước
var _tuBuff=autoSelfSkill;autoSelfSkill=function(){var yeu=player.hp<player.maxHp*.55;return !yeu&&autoBuffTruoc()||_tuBuff()||yeu&&autoBuffTruoc()};
