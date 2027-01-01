/*DUONG_YEN_BAT_DAU*/
// =====================================================================
// GÓI v6.45 — DƯƠNG YÊN (nhân vật 6, Dương Môn thương kỵ)
// DYE nằm ở đầu tệp mã cạnh TM, VA. Phần A mọi nhân vật đều chạy; phần B chỉ chạy khi chơi Dương Yên.
// =====================================================================
var DYA={"nv":{"u":"@@anh/DYA/nv_u.webp@@","m":{"guc0":[0,0,184,314],"bd0":[186,0,119,310],"bd3":[307,0,153,303],"len0":[462,0,142,302],"dung0":[606,0,118,298],"dung1":[726,0,119,298],"dung2":[847,0,120,298],"dung3":[969,0,119,298],"nhay2":[1090,0,178,297],"nhay1":[1270,0,199,294],"len3":[1471,0,132,291],"len1":[1605,0,225,288],"ct0":[0,316,229,288],"khieu1":[231,316,93,287],"cam0":[326,316,102,287],"cam3":[430,316,156,287],"cam4":[588,316,129,287],"tt4":[719,316,186,285],"cc1":[907,316,238,285],"dau0":[1147,316,164,284],"cc4":[1313,316,238,284],"cam5":[1553,316,126,283],"bd1":[1681,316,154,282],"chay2":[0,606,163,281],"khieu0":[165,606,169,281],"len2":[336,606,171,280],"dau1":[509,606,168,280],"cb1":[679,606,204,279],"tt2":[885,606,180,278],"chay0":[1067,606,183,277],"chay3":[1252,606,169,276],"chay5":[1423,606,185,276],"bd2":[1610,606,183,276],"chay4":[1795,606,120,274],"cb4":[0,889,209,274],"chay1":[211,889,133,273],"tt0":[346,889,172,272],"tt5":[520,889,191,272],"bd4":[713,889,183,270],"cc3":[898,889,205,269],"nhay0":[1105,889,160,267],"tt1":[1267,889,194,266],"don3":[1463,889,192,265],"dam3":[1657,889,203,265],"dam4":[0,1165,203,265],"cb3":[205,1165,212,265],"cb5":[419,1165,204,265],"don2":[625,1165,181,262],"don5":[808,1165,176,260],"dam5":[986,1165,202,259],"cc0":[1190,1165,240,259],"khieu5":[1432,1165,145,256],"khieu4":[1579,1165,166,254],"ct4":[1747,1165,127,254],"don0":[0,1432,186,253],"don1":[188,1432,233,253],"cb0":[423,1432,106,251],"don4":[531,1432,186,249],"ct2":[719,1432,166,249],"ct1":[887,1432,120,248],"ct5":[1009,1432,165,248],"guc1":[1176,1432,162,246],"cc5":[1340,1432,221,246],"ct3":[1563,1432,135,246],"bd5":[1700,1432,241,244],"nhay3":[0,1687,177,244],"dam0":[179,1687,184,243],"guc2":[365,1687,157,242],"cd5":[524,1687,139,242],"cd0":[665,1687,122,241],"cd2":[789,1687,122,241],"cd4":[913,1687,149,240],"cb2":[1064,1687,122,239],"dam2":[1188,1687,211,236],"cc2":[1401,1687,120,236],"cd1":[1523,1687,168,235],"cd3":[1693,1687,112,235],"khieu2":[0,1933,194,230],"dam1":[196,1933,271,229],"tt3":[469,1933,201,224],"cam1":[672,1933,141,208],"cam2":[815,1933,172,208],"khieu3":[989,1933,167,202],"guc3":[1158,1933,272,196],"guc4":[1432,1933,377,106]}},"va":{"u":"@@anh/DYA/va_u.webp@@","m":{"guc2":[0,0,65,191],"cam2":[67,0,14,170],"khieu5":[83,0,110,166],"cc2":[195,0,59,154],"cam1":[256,0,14,152],"guc0":[272,0,44,142],"cam0":[318,0,53,141],"bd2":[373,0,137,110],"khieu1":[512,0,82,106],"cam5":[596,0,98,105],"dau1":[696,0,55,91],"guc1":[753,0,11,91],"khieu0":[766,0,114,90],"khieu4":[882,0,117,90],"tt0":[0,193,134,87],"dau0":[136,193,93,87],"don5":[231,193,101,84],"ct2":[334,193,112,83],"ct3":[448,193,114,82],"bd4":[564,193,135,78],"tt4":[701,193,94,76],"cd5":[797,193,116,75],"dam3":[0,282,135,73],"cd2":[137,282,105,73],"don2":[244,282,111,70],"cc4":[357,282,97,67],"don4":[456,282,111,66],"cd4":[569,282,132,58],"khieu3":[703,282,131,56],"tt2":[836,282,127,56],"cd3":[0,357,62,55],"bd3":[64,357,111,51],"bd1":[177,357,141,45],"dam5":[320,357,123,44],"tt5":[445,357,97,43],"cb5":[544,357,87,43],"tt1":[633,357,137,42],"len1":[772,357,73,42],"len2":[847,357,125,41],"dam1":[0,414,180,39],"don1":[182,414,145,38],"bd5":[329,414,139,38],"dam0":[470,414,135,34],"cb2":[607,414,59,34],"chay2":[668,414,88,32],"don0":[758,414,131,32],"chay0":[891,414,76,31],"dam2":[0,455,104,31],"tt3":[106,455,148,31],"cc5":[256,455,43,31],"chay1":[301,455,71,30],"chay4":[374,455,76,30],"khieu2":[452,455,137,30],"cb3":[591,455,61,30],"cb4":[654,455,60,30],"chay3":[716,455,76,29],"chay5":[794,455,79,29],"dam4":[875,455,123,28],"nhay3":[0,488,144,28],"ct1":[146,488,9,28],"cb1":[157,488,57,27],"ct5":[216,488,61,27],"cb0":[279,488,57,26],"don3":[338,488,139,24],"bd0":[479,488,114,22],"nhay2":[595,488,113,22],"nhay0":[710,488,108,20],"nhay1":[820,488,107,20],"len0":[929,488,8,19],"cd1":[0,518,107,19],"ct4":[109,518,10,19],"cam3":[121,518,7,17],"cam4":[130,518,7,17],"dung0":[139,518,7,16],"dung1":[148,518,7,16],"dung2":[157,518,7,16],"dung3":[166,518,7,16],"cc1":[175,518,101,16],"ct0":[278,518,121,15],"cd0":[401,518,104,14],"len3":[507,518,78,13],"cc0":[587,518,47,13],"cc3":[636,518,47,10],"guc3":[685,518,21,4]}},"ngua":{"u":"@@anh/DYA/ngua_u.webp@@","m":{"n0t3":[0,0,306,330],"n1t3":[308,0,307,330],"n2t3":[617,0,307,330],"n3t3":[926,0,309,330],"n4t3":[1237,0,307,330],"n1t2":[1546,0,323,297],"n3t2":[0,332,324,297],"n0t2":[326,332,324,296],"n2t2":[652,332,321,296],"n4t2":[975,332,321,296],"n0t0":[1298,332,320,282],"n1t0":[1620,332,320,282],"n2t0":[0,631,320,282],"n3t0":[322,631,320,282],"n4t0":[644,631,320,282],"n0t4":[966,631,340,273],"n2t4":[1308,631,341,273],"n3t4":[0,915,342,273],"n4t4":[344,915,340,273],"n0t1":[686,915,332,272],"n1t4":[1020,915,341,272],"n2t1":[1363,915,332,272],"n1t1":[0,1190,333,271],"n3t1":[335,1190,333,271],"n4t1":[670,1190,332,271],"n3t5":[1004,1190,342,244],"n4t5":[1348,1190,341,244],"n0t5":[0,1463,341,243],"n1t5":[343,1463,341,243],"n2t5":[686,1463,341,243],"n3p5":[1029,1463,334,240],"n0p5":[1365,1463,333,239],"n1p5":[0,1708,334,239],"n2p5":[336,1708,334,239],"n4p5":[672,1708,334,239],"n3p1":[1008,1708,330,238],"n0p0":[1340,1708,329,237],"n0p1":[0,1949,330,237],"n1p0":[332,1949,330,237],"n1p1":[664,1949,330,237],"n2p0":[996,1949,330,237],"n2p1":[1328,1949,330,237],"n3p0":[0,2188,330,237],"n4p0":[332,2188,328,237],"n4p1":[662,2188,330,237],"n0p4":[994,2188,339,236],"n1p4":[1335,2188,340,236],"n2p4":[0,2427,340,236],"n3p4":[342,2427,341,236],"n4p4":[685,2427,339,236],"n0p2":[1026,2427,330,235],"n0p3":[1358,2427,328,235],"n1p2":[0,2665,330,235],"n1p3":[332,2665,328,235],"n2p2":[662,2665,330,235],"n2p3":[994,2665,327,235],"n3p2":[1323,2665,330,235],"n3p3":[0,2902,328,235],"n4p2":[330,2902,330,235],"n4p3":[662,2902,326,235]}},"thuong":{"u":"@@anh/DYA/thuong_u.webp@@","m":{"t12":[0,0,700,142],"t10":[0,144,700,121],"t03":[0,267,700,113],"t11":[0,382,700,112],"t07":[0,496,700,104],"t08":[0,602,700,102],"t06":[0,706,700,99],"t09":[0,807,700,97],"t04":[0,906,700,88],"t05":[0,996,700,88],"t02":[0,1086,700,86],"t01":[0,1174,700,85],"t00":[0,1261,700,83]}},"fx":{"u":"@@anh/DYA/fx_u.webp@@","m":{"md4":[0,0,309,305],"tk5":[311,0,274,277],"tk3":[587,0,282,276],"tr2":[871,0,303,275],"tr3":[1176,0,167,274],"tk4":[1345,0,276,271],"da5":[0,307,306,266],"tr0":[308,307,309,264],"tr4":[619,307,215,264],"tr5":[836,307,206,264],"vt3":[1044,307,253,258],"bv4":[1299,307,274,258],"md3":[1575,307,246,254],"qc3":[0,575,157,253],"qc4":[159,575,230,253],"gn2":[391,575,218,252],"tr1":[611,575,287,245],"vt2":[900,575,249,244],"kt4":[1151,575,281,242],"dt1":[1434,575,288,239],"md5":[0,830,302,237],"da2":[304,830,272,236],"ts4":[578,830,183,234],"bd5":[763,830,268,233],"qc5":[1033,830,115,228],"bv3":[1150,830,232,227],"gn0":[1384,830,211,224],"bd3":[1597,830,272,222],"da4":[0,1069,274,222],"vt1":[276,1069,283,219],"dt2":[561,1069,270,217],"da3":[833,1069,244,213],"tk2":[1079,1069,311,211],"bd2":[1392,1069,270,210],"tk0":[0,1293,310,210],"tk1":[312,1293,314,207],"ts5":[628,1293,206,205],"vt5":[836,1293,218,203],"ts7":[1056,1293,191,201],"kt1":[1249,1293,293,200],"td5":[1544,1293,275,198],"vt4":[0,1505,247,197],"bv2":[249,1505,292,194],"bv5":[543,1505,234,194],"da1":[779,1505,216,192],"bd0":[997,1505,257,191],"bv1":[1256,1505,274,189],"bd1":[1532,1505,265,189],"kt5":[0,1704,177,188],"ts2":[179,1704,180,186],"md1":[361,1704,320,184],"td4":[683,1704,306,179],"qc2":[991,1704,305,178],"gn5":[1298,1704,267,177],"ts3":[1567,1704,207,176],"ts6":[0,1894,210,175],"bd4":[212,1894,318,174],"dt0":[532,1894,282,162],"bv0":[816,1894,282,161],"md2":[1100,1894,298,158],"gn4":[1400,1894,286,157],"kt0":[0,2071,278,156],"qc0":[280,2071,277,156],"qc1":[559,2071,288,156],"td0":[849,2071,179,154],"kt2":[1030,2071,255,154],"ts1":[1287,2071,223,147],"gn1":[1512,2071,283,138],"td3":[0,2229,280,134],"md0":[282,2229,274,119],"gn3":[558,2229,250,111],"kt3":[810,2229,277,109],"dt4":[1089,2229,301,99],"dt3":[1392,2229,278,98],"td2":[1672,2229,204,96],"dt5":[0,2365,298,96],"vt0":[300,2365,288,91],"td1":[590,2365,292,82],"ts0":[884,2365,218,82],"da0":[1104,2365,117,65]},"o":{"vt0":[23.2,119.2],"vt1":[25.6,63.2],"vt2":[31.2,42.4],"vt3":[40.0,37.6],"vt4":[60.0,69.6],"vt5":[62.4,64.8],"td0":[31.2,91.2],"td1":[19.2,124.0],"td2":[56.0,117.6],"td3":[18.4,100.0],"td4":[13.6,77.6],"td5":[24.0,69.6],"bv0":[28.8,88.0],"bv1":[36.8,72.8],"bv2":[20.0,71.2],"bv3":[48.8,53.6],"bv4":[30.4,47.2],"bv5":[51.2,69.6],"kt0":[26.4,116.8],"kt1":[22.4,74.4],"kt2":[37.6,101.6],"kt3":[30.4,175.2],"kt4":[28.8,48.0],"kt5":[73.6,82.4],"tr0":[12.0,34.4],"tr1":[22.4,55.2],"tr2":[13.6,46.4],"tr3":[84.0,42.4],"tr4":[94.4,43.2],"tr5":[93.6,43.2],"qc0":[20.0,104.0],"qc1":[20.0,104.0],"qc2":[12.0,93.6],"qc3":[87.2,40.8],"qc4":[86.4,40.8],"qc5":[107.2,47.2],"bd0":[35.2,77.6],"bd1":[32.0,69.6],"bd2":[29.6,64.0],"bd3":[22.4,53.6],"bd4":[0.8,105.6],"bd5":[21.6,52.8],"ts0":[58.4,151.2],"ts1":[53.6,117.6],"ts2":[75.2,93.6],"ts3":[64.0,104.8],"ts4":[75.2,32.0],"ts5":[63.2,52.0],"ts6":[65.6,68.0],"ts7":[68.0,54.4],"da0":[58.4,194.4],"da1":[51.2,72.0],"da2":[32.0,50.4],"da3":[54.4,61.6],"da4":[34.4,57.6],"da5":[6.4,34.4],"dt0":[20.8,88.8],"dt1":[14.4,49.6],"dt2":[32.8,57.6],"dt3":[24.8,130.4],"dt4":[15.2,130.4],"dt5":[12.0,132.8],"md0":[28.0,155.2],"md1":[5.6,116.0],"md2":[14.4,132.8],"md3":[48.8,27.2],"md4":[12.8,22.4],"md5":[14.4,52.0],"tk0":[15.2,77.6],"tk1":[10.4,73.6],"tk2":[13.6,76.8],"tk3":[15.2,19.2],"tk4":[11.2,17.6],"tk5":[13.6,18.4],"gn0":[56.8,61.6],"gn1":[20.8,120.8],"gn2":[56.8,53.6],"gn3":[42.4,112.8],"gn4":[23.2,104.8],"gn5":[32.0,80.8]}},"nvm":{"dung0":[52.0,297.7,55.6,-14.0,59.7,-319.5,54.3,-193.7],"dung1":[52.3,297.7,56.4,-14.0,60.8,-318.6,55.4,-193.7],"dung2":[53.2,298.2,56.7,-14.5,61.2,-319.9,55.4,-195.0],"dung3":[52.0,297.7,56.8,-14.0,61.1,-319.5,55.7,-193.7],"chay0":[92.3,277.3,-103.1,-167.5,114.4,-105.0,-40.2,-152.9],"chay1":[54.2,273.1,-97.1,-156.8,120.5,-95.3,-33.2,-142.9],"chay2":[80.2,280.7,-106.2,-175.6,112.2,-114.1,-43.2,-161.3],"chay3":[81.2,275.6,-102.4,-165.4,113.6,-103.7,-40,-151.3],"chay4":[50.6,273.9,-95.4,-158.1,121.7,-92.8,-31.3,-142.9],"chay5":[92.9,276.5,-109.8,-170.9,108.9,-107.8,-47.5,-156.3],"don0":[92.6,252.6,-109.5,-123.4,176.8,-186.0,-60.5,-164.5],"don1":[99.1,252.6,-75.6,-143.3,228.3,-203.3,-14.2,-186.0],"don2":[90.3,261.7,-115.4,-260.4,109.7,-120.5,-77.3,-236.5],"don3":[95.7,264.8,-105.6,-201.1,179.1,-154.8,-61.2,-193.6],"don4":[92.6,248.7,-77.4,-180.4,178.5,-46.2,-30.6,-159.9],"don5":[85.3,260.2,-53.8,-123.6,155.6,-293.3,-13.4,-238.8],"dam0":[91.8,243.4,-133.9,-154.9,140.9,-94.5,-77.3,-141.6],"dam1":[107.5,228.8,-89.2,-122.6,236.9,-181.8,-18.8,-169.9],"dam2":[102.2,236.5,-85.3,-121.7,186.3,-183.1,5.0,-167.6],"dam3":[101.0,264.8,-108.3,-121.6,163.8,-259.3,-49.0,-221.2],"dam4":[101.0,264.8,-120.1,-133.1,159.2,-182.8,-58.2,-168.4],"dam5":[100.6,259.4,-114.7,-172.9,161.1,-90.3,-50.1,-154.6],"khieu0":[10.0,280.8,132.7,-237.2,-93.6,-69.9,-6.8,-220.8],"khieu1":[48.0,287.2,-66.5,-255.1,111.8,-29.5,-38.4,-219.2],"khieu2":[96.4,230.4,-104.5,-118.7,183.7,-173.1,-43.6,-157.6],"khieu3":[83.2,201.6,-110.3,-119.4,172.0,-13.6,-63.2,-105.6],"khieu4":[82.4,254.4,-92.8,-79.2,155.6,-257.9,-35.2,-204.0],"khieu5":[72.0,256.0,-65.2,-66.2,109.0,-313.5,-43.2,-254.4],"cam0":[47.8,287.4,-9.4,-33.0,79.7,-309.6,-2.0,-213.9],"cam1":[70.3,208.4,46.2,0.9,60.2,-285.0,43.4,-157.1],"cam2":[70.7,208.4,-17.1,4.0,-28.8,-285.0,-27.2,-173.7],"cam3":[74.6,287.4,58.6,-13.4,84.8,-309.5,69.9,-189.5],"cam4":[48.2,287.4,58.1,-13.4,83.9,-309.5,69.5,-189.5],"cam5":[48.2,283.4,-81.4,-81.4,131.1,-309.4,-22.1,-249.5],"bd0":[66.1,310.4,-150.4,-277.0,144.5,-318.4,-65.2,-306.1],"bd1":[75.7,281.7,110.8,-211.8,-169.5,-134.7,-75.7,-204.3],"bd2":[79.1,275.7,-82.5,-112.8,176.7,-314.6,-38.3,-254.8],"bd3":[86.1,303.5,-160.0,-220.0,82.9,-324.6,-86.1,-300.9],"bd4":[85.2,269.6,-80.2,-233.6,187.9,-87.9,-37.4,-215.7],"bd5":[114.8,244.3,-66.3,-128.5,217.4,-201.6,-15.7,-179.1],"tt0":[85.6,272.0,-105.1,-229.1,174.2,-54.0,-69.6,-208.8],"tt1":[94.4,265.6,-107.2,-136.1,202.6,-211.9,-40.0,-188.0],"tt2":[89.6,277.6,-88.2,-293.9,182.7,-177.6,-42.4,-275.2],"tt3":[100.0,224.0,-133.6,-129.3,171.2,-84.0,-84.8,-125.6],"tt4":[90.4,284.8,-26.6,-306.9,193.5,-129.5,0.8,-284.0],"tt5":[88.4,272.0,-119.0,-189.9,150.8,-98.3,-62.0,-175.2],"len0":[81.0,301.7,-55.3,-6.8,-86.5,-327.4,-75.9,-194.6],"len1":[93.4,288.0,-133.6,-97.5,172.2,-241.1,-29.1,-186.0],"len2":[83.1,280.3,-166.2,-141.0,188.6,-230.3,-53.1,-206.6],"len3":[57.4,290.6,-151.7,-133.1,217.7,-133.7,-41.1,-138.0],"nhay0":[68.5,266.9,-173.5,-144.0,192.7,-97.3,-64.5,-131.5],"nhay1":[85.5,294.4,-168.6,-172.2,197.5,-129.3,-59.7,-160.5],"nhay2":[75.0,296.8,-177.6,-170.9,187.9,-123.2,-67.7,-158.1],"nhay3":[79.0,244.4,-175.1,-132.4,191.1,-83.4,-66.9,-120.2],"dau0":[82.0,283.6,-99.4,-84.5,117.8,-287.2,-39.8,-226.2],"dau1":[88.4,279.6,-11.0,-41.9,114.5,-277.6,8.0,-175.6],"guc0":[79.7,314.4,22.2,-22.0,117.4,-341.6,38.0,-210.4],"guc1":[92.7,246.1,70.5,0.8,47.8,-333.4,53.2,-189.9],"guc2":[79.7,241.5,83.8,-8.9,-19.8,-326.6,8.4,-239.2],"guc3":[135.9,195.9,-191.5,-17.3,131.3,23.9,-134.4,-15.2],"guc4":[188.7,106.3,-118.9,20.0,222.2,-16.5],"cb0":[52.8,149.5,-164.4,-49.0,183.9,68.7,-45.0,-12.7],"cb1":[151.5,145.6,-164.4,-49.1,183.6,68.6,-45.0,-13.7],"cb2":[53.7,137.8,-159.3,-73.3,182.6,56.0,-42.0,-33.2],"cb3":[151.5,131.9,-153.5,-65.3,177.6,65.1,-46.9,-26.4],"cb4":[151.5,140.7,-157.4,-65.3,180.7,64.6,-45.9,-26.4],"cb5":[151.5,131.9,-177.1,-56.1,130.0,66.4,-72.3,-19.5],"cd0":[55.7,137.7,-116.0,-19.0,212.3,-22.9,-37.7,-28.3],"cd1":[47.2,132.1,-60.5,-46.2,257.6,-89.2,-3.8,-67.0],"cd2":[62.3,137.7,-107.2,-158.1,137.4,3.3,-47.2,-119.8],"cd3":[48.1,132.1,-94.3,-89.7,149.4,95.8,-35.8,-50.9],"cd4":[84.9,136.8,77.2,-89.0,-203.2,29.3,-84.9,-76.4],"cd5":[59.4,138.7,-88.0,-2.2,174.9,-165.4,-39.6,-103.8],"cc0":[169.3,119.8,-111.9,-34.5,233.7,-35.3,-19.8,-42.6],"cc1":[169.3,144.6,-122.8,-32.1,224.7,-53.5,-32.7,-46.5],"cc2":[47.5,131.7,-6.7,130.8,82.9,-165.4,-3.0,-51.5],"cc3":[148.5,133.7,-168.2,-101.6,122.8,-169.3,-68.3,-130.7],"cc4":[169.3,143.6,-89.1,-101.1,194.1,87.0,-29.7,-67.3],"cc5":[149.5,109.9,-115.7,-69.5,155.0,97.8,-30.7,-20.8],"ct0":[169.3,148.5,-169.3,-125.0,187.1,-153.5,-64.4,-144.6],"ct1":[68.3,143.6,-103.6,-138.7,1.6,185.3,-61.4,-22.8],"ct2":[86.1,143.6,88.5,-135.1,-184.6,67.1,-83.2,-91.1],"ct3":[56.4,141.6,-122.6,40.9,174.2,-163.4,-37.6,-96.0],"ct4":[72.3,150.5,-107.6,42.6,-56.0,-181.3,-70.3,-150.5],"ct5":[60.4,143.6,-163.5,-49.1,184.3,62.9,-49.5,-15.8]},"nm":{"n0p0":[195.0,262.5,184.5,0],"n0p1":[195.0,257.7,182.6,0],"n0p2":[195.9,256.8,182.6,0],"n0p3":[192.1,258.7,181.6,-2],"n0p4":[205.4,269.1,193.1,0],"n0p5":[198.8,265.3,187.3,0],"n0t0":[171.2,310.0,217.8,0],"n0t1":[183.5,298.6,216.8,0],"n0t2":[186.4,325.2,216.8,-10],"n0t3":[166.4,362.3,226.3,-24],"n0t4":[197.8,314.8,224.4,-8],"n0t5":[209.2,266.3,221.6,15],"n1p0":[195.0,262.5,184.5,0],"n1p1":[195.0,257.7,182.6,0],"n1p2":[195.0,256.8,182.6,0],"n1p3":[192.1,258.7,181.6,-2],"n1p4":[205.4,269.1,193.1,0],"n1p5":[198.8,264.4,187.3,0],"n1t0":[171.2,310.0,217.8,0],"n1t1":[184.5,297.7,216.8,0],"n1t2":[185.4,326.2,216.8,-10],"n1t3":[167.4,363.3,226.3,-24],"n1t4":[198.8,313.8,224.4,-8],"n1t5":[209.2,266.3,221.6,15],"n2p0":[195.0,262.5,184.5,0],"n2p1":[195.9,257.7,182.6,0],"n2p2":[195.9,256.8,182.6,0],"n2p3":[191.2,258.7,181.6,-2],"n2p4":[205.4,269.1,193.1,0],"n2p5":[198.8,264.4,187.3,0],"n2t0":[171.2,310.0,217.8,0],"n2t1":[183.5,298.6,216.8,0],"n2t2":[183.5,325.2,216.8,-10],"n2t3":[167.4,362.3,226.3,-24],"n2t4":[198.8,314.8,224.4,-8],"n2t5":[209.2,266.3,221.6,15],"n3p0":[195.0,262.5,184.5,0],"n3p1":[195.0,258.7,182.6,0],"n3p2":[195.0,256.8,182.6,0],"n3p3":[192.1,258.7,181.6,-2],"n3p4":[206.4,269.1,193.1,0],"n3p5":[198.8,265.3,187.3,0],"n3t0":[171.2,310.0,217.8,0],"n3t1":[184.5,297.7,216.8,0],"n3t2":[187.3,326.2,216.8,-10],"n3t3":[169.3,363.3,226.3,-24],"n3t4":[199.7,314.8,224.4,-8],"n3t5":[210.2,266.3,221.6,15],"n4p0":[194.0,262.5,184.5,0],"n4p1":[195.9,257.7,182.6,0],"n4p2":[195.9,256.8,182.6,0],"n4p3":[190.2,258.7,181.6,-2],"n4p4":[204.5,269.1,193.1,0],"n4p5":[198.8,264.4,187.3,0],"n4t0":[171.2,310.0,217.8,0],"n4t1":[183.5,297.7,216.8,0],"n4t2":[183.5,325.2,216.8,-10],"n4t3":[167.4,362.3,226.3,-24],"n4t4":[197.8,314.8,224.4,-8],"n4t5":[209.2,266.3,221.6,15]},"gt":{"t00":19.6,"t01":21.3,"t02":23.5,"t03":48.3,"t04":25.4,"t05":33.8,"t06":29.6,"t07":35.1,"t08":33.2,"t09":29.0,"t10":40.9,"t11":32.3,"t12":62.2},"i":{"mat":"@@anh/DYA/i_mat.webp@@","td":"@@anh/DYA/i_td.webp@@","b0":"@@anh/DYA/i_b0.webp@@","bv":"@@anh/DYA/i_bv.webp@@","kt":"@@anh/DYA/i_kt.webp@@","bd":"@@anh/DYA/i_bd.webp@@","b1":"@@anh/DYA/i_b1.webp@@","hm":"@@anh/DYA/i_hm.webp@@","tr":"@@anh/DYA/i_tr.webp@@","qk":"@@anh/DYA/i_qk.webp@@","ts":"@@anh/DYA/i_ts.webp@@","dt":"@@anh/DYA/i_dt.webp@@","b2":"@@anh/DYA/i_b2.webp@@","md":"@@anh/DYA/i_md.webp@@","pm":"@@anh/DYA/i_pm.webp@@","tk":"@@anh/DYA/i_tk.webp@@","n0":"@@anh/DYA/i_n0.webp@@","n1":"@@anh/DYA/i_n1.webp@@","n2":"@@anh/DYA/i_n2.webp@@","n3":"@@anh/DYA/i_n3.webp@@","n4":"@@anh/DYA/i_n4.webp@@","len":"@@anh/DYA/i_len.webp@@","xuong":"@@anh/DYA/i_xuong.webp@@","t12":"@@anh/DYA/i_t12.webp@@","t10":"@@anh/DYA/i_t10.webp@@","t03":"@@anh/DYA/i_t03.webp@@","t11":"@@anh/DYA/i_t11.webp@@","t07":"@@anh/DYA/i_t07.webp@@","t08":"@@anh/DYA/i_t08.webp@@","t06":"@@anh/DYA/i_t06.webp@@","t09":"@@anh/DYA/i_t09.webp@@","t04":"@@anh/DYA/i_t04.webp@@","t05":"@@anh/DYA/i_t05.webp@@","t02":"@@anh/DYA/i_t02.webp@@","t01":"@@anh/DYA/i_t01.webp@@","t00":"@@anh/DYA/i_t00.webp@@"},"ky":{"u":"@@anh/DYA/ky_u.webp@@","w":164,"h":420}};
// ----- A. Hình đứng cho màn chọn, màn tiêu đề: ghép miếng vá, thương và thân từ tấm hình lớn lúc cần -----
SKIN_NHO.dy=DYA.i.mat;
HERO_SKIN.dy=(function(){var q=.6;return {q:q,cw:360,ch:200,chanX:180,chanY:196,cao:300*q*82/92,src:DYA.nv.u}})();
var DY_LUOI={idle:["dung0","dung1","dung2","dung1"],run:["chay0","chay1","chay2","chay3","chay4","chay5"],attack:["don0","don1","don2","don3","don4","don5"],hit:["dau0","dau1"],death:["guc0","guc1","guc2","guc3","guc4"],skill:["dam0","dam1","dam2","dam3","dam4","dam5"]};
// nvm: neo x, neo y trong ảnh, đuôi thương, mũi thương, miếng vá, tính từ điểm neo (đi bộ: bàn chân, cưỡi: chỗ ngồi)
function dyVeNguoi(c,A,k,g){var q=DYA.nv.m[k],m=DYA.nvm[k],v=DYA.va.m[k],w=DYA.thuong.m[g]||DYA.thuong.m.t00,dx=m[4]-m[2],dy=m[5]-m[3],s=318/w[2];
 if(v)c.drawImage(A.va,v[0],v[1],v[2],v[3],m[6],m[7],v[2],v[3]);
 c.save();c.translate(m[4],m[5]);c.rotate(Math.atan2(dy,dx));c.scale(s,s*1.35*(dx<0?-1:1));c.drawImage(A.thuong,w[0],w[1],w[2],w[3],-w[2],-(DYA.gt[g]||DYA.gt.t00),w[2],w[3]);c.restore();
 c.drawImage(A.nv,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2],q[3])}
(function(){var _skinNap=skinNap;skinNap=function(ma){
 if(ma!=="dy")return _skinNap(ma);var s=HERO_SKIN.dy,o=skinSan.dy;if(!o)o=skinSan.dy={anh:null,L:{nv:newImg(DYA.nv.u),va:newImg(DYA.va.u),thuong:newImg(DYA.thuong.u)},s:s,S:s};
 if(!o.anh&&qdCo(o.L.nv)&&qdCo(o.L.va)&&qdCo(o.L.thuong)){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
  Object.keys(DY_LUOI).forEach(function(h){DY_LUOI[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);dyVeNguoi(g,o.L,k,"t00");g.restore()})});o.anh=c;o.L=null}
 return o.anh?o:null}})();
var DYT=88,DYS=-4; // tầm đánh thường trước và sau lưng, chỉ đổi khi chơi Dương Yên

// ----- B. DƯƠNG YÊN -----
if(DYE){(function(){
// Số để chỉnh
var C={tam:.06,gia:.10,da:[8,12],daTieu:.015,daXuyen:60,daToc:.3,nga:.35,ngaTh:.03,goi:12,tamBo:110,tamNgua:132,cham:.25};
var S={da:0,cuoi:false,thang:0,thangT:0,nghi:0,mat:[],roi:[],co:null,khien:0,a:null,don:null,hu:[],sau:[],bong:[],hat:[],hatT:[],ten:[],pose:"dung0",gio:0,chay:0,toi:0,cham:-9,datTruoc:true};
var K=92/300,ANH={},MUC=null,bac="#f4f7fa",do_="#b3202e",muc="#17120f",vang="#ffd0a0";
["nv","va","ngua","thuong","fx"].forEach(function(k){ANH[k]=newImg(DYA[k].u)});
function co(i){return !!i&&i.complete&&i.naturalWidth>0}
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function rank(id){return skillRank(id)}
function h(a,b){return function(r){return a+b*r}}
function tran(){return !!(pb&&pb.moMan)}

// ----- 1. Kỹ năng. da: chiêu tiêu Đà · ngua: chiêu Chiến Mã -----
skillBranches.length=0;skillBranches.push({id:"thuong",name:"THƯƠNG",note:"Đâm, tiêu Đà",color:"#dfe8f2"},{id:"mon",name:"DƯƠNG MÔN",note:"Thủ, quân kỳ",color:"#ff9a8a"},{id:"ma",name:"CHIẾN MÃ",note:"Cần có ngựa",color:"#f0c47a"});
var TIEU=" Tiêu hết Đà, mỗi điểm thêm 1,5% sát thương.",NG=" Đang đi bộ thì tự lên ngựa.";
skillDefs.length=0;[
 {id:"dyTruc",ic:"td",branch:"thuong",name:"Trực Đảo",icon:"🔱",kind:"active",da:1,req:1,step:2,max:5,mp:8,cd:3.2,dur:.5,impact:.01,range:190,mult:h(1.7,.3),effect:function(r){return "Đâm thẳng "+pct(this.mult(r))+" sát thương, trúng tối đa 3 quái. Đủ 60 Đà thì xuyên cả hàng 340px."+TIEU}},
 {id:"dyTam",ic:"b0",branch:"thuong",name:"Thương Tâm",icon:"❤️",kind:"passive",req:4,step:2,max:5,effect:function(r){return "+"+pct(C.tam*r)+" sát thương đánh thường và chiêu."}},
 {id:"dyLoan",ic:"bv",branch:"thuong",name:"Loạn Vũ Thương",icon:"🌸",kind:"active",da:1,req:8,step:2,max:5,mp:18,cd:9,dur:.8,impact:.01,range:175,mult:h(.45,.07),effect:function(r){return "6 mũi đâm liền, mỗi mũi "+pct(this.mult(r))+" sát thương. Đủ 60 Đà thì tầm dài 260px."+TIEU}},
 {id:"dyKhieu",ic:"kt",branch:"thuong",name:"Khiêu Thương",icon:"☄️",kind:"active",req:14,step:2,max:5,mp:14,cd:10,dur:.5,impact:.01,range:200,mult:h(1.5,.3),effect:function(r){return "Hất tung quái trước mặt 200px, "+pct(this.mult(r))+" sát thương."}},
 {id:"dyPhuong",ic:"bd",branch:"thuong",name:"Bách Điểu Triều Phượng",icon:"🕊️",kind:"active",ult:true,mobile:true,da:1,req:35,step:8,max:3,mp:45,cd:45,dur:2.2,impact:.01,range:310,mult:h(.68,.12),ket:h(4,.8),effect:function(r){return "TUYỆT KỸ · 10 nhát, mỗi nhát "+pct(this.mult(r))+", nhát kết hóa phượng bay xuyên "+pct(this.ket(r))+" sát thương."+TIEU}},
 {id:"dyGia",ic:"b1",branch:"mon",name:"Gia Huấn",icon:"📜",kind:"passive",req:2,step:2,max:5,effect:function(r){return "+"+pct(C.gia*r)+" HP tối đa."}},
 {id:"dyHoi",ic:"hm",branch:"mon",name:"Hồi Mã Thương",icon:"↩️",kind:"active",req:3,step:2,max:5,mp:12,cd:7,dur:.66,impact:.01,range:245,mult:h(1.9,.3),effect:function(r){return "Lùi lại tránh đòn rồi đâm ngược 245px, "+pct(this.mult(r))+" sát thương. Thêm 20 Đà."}},
 {id:"dyTran",ic:"tr",branch:"mon",name:"Thiết Thương Trận",icon:"🛡️",kind:"active",self:true,req:10,step:2,max:5,mp:20,cd:18,dur:.5,impact:.01,range:0,effect:function(r){return "Cắm thương quanh người, khiên bằng "+pct(.15+.03*r)+" HP tối đa trong 8 giây."}},
 {id:"dyKy",ic:"qk",branch:"mon",name:"Quân Kỳ",icon:"🚩",kind:"active",self:true,req:16,step:2,max:5,mp:20,cd:30,dur:.6,impact:.01,range:0,effect:function(r){return "Cắm cờ 12 giây. Đứng gần cờ thì thêm "+pct(.05+.02*r)+" sát thương, mỗi giây hồi "+pct(.01+.002*r)+" HP."}},
 {id:"dyThat",ic:"ts",branch:"mon",name:"Dương Môn Thất Thức",icon:"🎐",kind:"active",ult:true,mobile:true,req:38,step:8,max:3,mp:40,cd:50,dur:2,impact:.01,range:260,mult:h(1.6,.3),effect:function(r){return "TUYỆT KỸ · 7 thế thương nhà họ Dương, mỗi thế "+pct(this.mult(r))+" sát thương. Đang ra chiêu thì không bị đánh gián đoạn."}},
 {id:"dyDap",ic:"dt",branch:"ma",name:"Đạp Trận",icon:"🐎",kind:"active",ngua:1,req:20,step:2,max:5,mp:14,cd:9,dur:.6,impact:.01,range:330,mult:h(1.55,.25),effect:function(r){return "Phi ngựa xuyên bầy quái 330px, không trúng đòn, "+pct(this.mult(r))+" sát thương. Thêm 40 Đà."+NG}},
 {id:"dyNhan",ic:"b2",branch:"ma",name:"Nhân Mã Hợp Nhất",icon:"🤝",kind:"passive",req:22,step:2,max:5,effect:function(r){return "Mất hơn "+pct(C.nga+C.ngaTh*r)+" HP trong 3 giây mới ngã ngựa, gọi ngựa lại nhanh hơn "+r+" giây."}},
 {id:"dyGiam",ic:"md",branch:"ma",name:"Mã Đạp Liên Hoàn",icon:"💥",kind:"active",ngua:1,req:25,step:2,max:5,mp:18,cd:11,dur:.9,impact:.01,range:150,mult:h(1.1,.18),effect:function(r){return "Ngựa chồm lên giẫm 2 cú, mỗi cú "+pct(this.mult(r))+" sát thương, choáng 1 giây."+NG}},
 {id:"dyTram",ic:"pm",branch:"ma",name:"Phi Mã Trảm",icon:"🌙",kind:"active",da:1,ngua:1,req:30,step:2,max:5,mp:20,cd:12,dur:.84,impact:.01,range:290,mult:h(2.5,.42),effect:function(r){return "Nhảy ngựa bổ xuống vùng 150px, "+pct(this.mult(r))+" sát thương. Đang nhảy thì không trúng đòn."+TIEU+NG}},
 {id:"dyKyBinh",ic:"tk",branch:"ma",name:"Thiên Kỵ Đạp Doanh",icon:"🏇",kind:"active",ult:true,ngua:1,req:42,step:8,max:3,mp:50,cd:55,dur:2.3,impact:.01,range:430,mult:h(1.1,.22),effect:function(r){return "TUYỆT KỸ · 6 đợt kỵ binh tràn qua màn hình, mỗi đợt "+pct(this.mult(r))+" sát thương trong 430px hai bên."+NG}}
].forEach(function(d){skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:DYA.i[d.ic]}});
skillById.scale=skillById.dyTran;skillById.dash=skillById.dyHoi;KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:DYA.i.tr}); // tên cũ mà phần chung còn gọi
selectedSkill="dyTruc";
[["dyTruc","slash"],["dyLoan","slash"],["dyKhieu","whirl"],["dyPhuong","wargod"],["dyHoi","dash"],["dyTran","scale"],["dyKy","roar"],["dyThat","wargod"],["dyDap","dash"],["dyGiam","roar"],["dyTram","roar"],["dyKyBinh","wargod"]].forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};
knVoKhien=function(){S.khien=0;chop(giua(),chan()-44,.45,function(c,k){o(c,"tr2",0,0,S.cuoi?330:250,mo(k))})};

// ----- 2. Ngựa và ô Thú cưỡi. Ô này chỉ có ở Dương Yên, không tính vào bộ 6 món, ấn phe, Kim Thân -----
// tên, cấp, nguồn mảnh, tốc chạy, HP, Đà, phẩm
var NGUA=[["Hoàng Phiêu",20,null,.10,.03,0,1],["Đích Lô",30,"haclong",.12,.04,.05,2],["Trảo Hoàng Phi Điện",40,"tayluong",.14,.05,.10,3],["Tuyệt Ảnh",50,"chutuoc",.16,.06,.15,4],["Bạch Long Câu",60,"tanhoang",.18,.075,.20,4]];
var NGUA_ANH=NGUA.map(function(n,i){return newImg(DYA.i["n"+i])});
equipment.mount=null;slotNames.mount="Thú cưỡi";ICONS.mount=DYA.i.n0;ICON_IMG.mount=NGUA_ANH[0];
STAT_LABEL.push(["daPct","Đà tích nhanh",1]);HL_ALLKEYS.push("daPct");
function laNgua(it){return !!it&&it.slot==="mount"}
function ghiNgua(it){var i=kep(Math.floor(Number(it.ngua))||0,0,4),n=NGUA[i],lv=enhancementLevel(it);HL_ALLKEYS.forEach(function(k){delete it[k]});if(lv)it.enhanceLevel=lv;
 it.ngua=i;it.slot="mount";it.name=n[0];it.icon="🐎";it.rarity=n[6];it.reqLevel=n[1];it.speedPct=n[3];it.hpPct=n[4];if(n[5])it.daPct=n[5];it.value=i?600:0;if(!i)it.special=true;return it}
function taoNgua(i){return ghiNgua({id:itemSeq++,ngua:i,locked:true})}
function moO(){return questStatus("dy_ngua")==="done"} // ô mở sau khi bắt được Hoàng Phiêu
function coNgua(){return laNgua(equipment.mount)&&moO()&&!tran()}
function nI(){return equipment.mount?equipment.mount.ngua||0:0}
function boNgua(f){var m=equipment.mount;delete equipment.mount;try{return f()}finally{equipment.mount=m}} // chạy f như thể không có ô Thú cưỡi
var _phe=pheCapThap;pheCapThap=function(){return boNgua(_phe)};
var _kim=kimThan;kimThan=function(){return boNgua(_kim)};
var _bo=lenhTaoBo;lenhTaoBo=function(b,lv){delete slotNames.mount;var ds;try{ds=_bo(b,lv)}finally{slotNames.mount="Thú cưỡi"}if(equipment.mount)ds.push(Object.assign({},equipment.mount));return ds}; // mặc đồ thử vẫn giữ ngựa đang cưỡi
var _diem=equipmentScore;equipmentScore=function(it,lv){return laNgua(it)?itemStat(it,"speedPct",lv)*300+itemStat(it,"hpPct",lv)*300+itemStat(it,"daPct",lv)*200:_diem(it,lv)};
var _hon=isUpgrade;isUpgrade=function(it){return (!laNgua(it)||moO())&&_hon(it)};
var _mac=equipSelected;equipSelected=function(){if(laNgua(inventory[selectedItem])&&!moO()){showToast("Ô Thú cưỡi mở sau khi bắt được Hoàng Phiêu ở Trác Quận");return}return _mac.apply(null,arguments)};
var _icon0=iconHTML;iconHTML=function(it,size){if(!laNgua(it))return _icon0(it,size);var g=ICONS.mount;ICONS.mount=DYA.i["n"+(it.ngua||0)];try{return _icon0(it,size)}finally{ICONS.mount=g}};
var _tuiVe=renderInventory;renderInventory=function(){_tuiVe();var o=document.querySelector('#equipmentGrid [data-equip-slot="mount"]');if(o&&!moO()){o.querySelector("b").textContent="🔒";o.querySelector("span").textContent="Mở ở Lv.20"}};
(function(){var s=el("bagFilter");if(s&&!s.querySelector('[value="mount"]')){var q=mk("option","","Thú cưỡi");q.value="mount";s.appendChild(q)}})();
// Đổi mảnh boss lấy ngựa: cùng số mảnh với một món của bộ đó
function doiNgua(i){var id=NGUA[i][2],n=manhDoi(id);if(!moO())return langBao("Bắt được Hoàng Phiêu ở Trác Quận rồi mới đổi được ngựa");if(manhCo(id)<n)return langBao("Còn thiếu "+(n-manhCo(id))+" "+MANH[id].ten);if(inventory.length>=50)return langBao("Túi đồ đã đầy 50/50 ô. Chưa trừ mảnh nào");
 phoBan.manhBo[id]-=n;var it=taoNgua(i);inventory.push(it);nhatDuoc(it);langLuu();playSfx("level");return langBao("Đã đổi: "+it.name+" · đã khóa trong túi",true)}
var _doi=veDoiManh;veDoiManh=function(p){_doi(p);var id=lang.tbBo||"haclong",i=0;NGUA.forEach(function(n,j){if(n[2]===id)i=j});if(!i)return;
 var b=mk("div","langNut trai");b.id="dyDoiNgua";b.appendChild(mk("div","qHead","THÚ CƯỠI · "+NGUA[i][0].toUpperCase()));b.appendChild(langMoTa(ghiNgua({ngua:i})));b.appendChild(langNut("ĐỔI "+manhDoi(id)+" MẢNH LẤY NGỰA",function(){doiNgua(i)},"langChinh"));
 var d=p.querySelectorAll(".qHead"),c=null;d.forEach(function(x){if(x.textContent==="THƯỞNG BỘ")c=x});p.insertBefore(b,c)};

// ----- 3. Chỉ số: STR như Võ Tướng, thêm Thương Tâm, Gia Huấn, Quân Kỳ -----
function ganCo(){return !!S.co&&S.co.map===currentMap&&Math.abs(giua()-S.co.x)<200&&Math.abs(chan()-S.co.y)<200}
var _pm=passiveMultiplier;passiveMultiplier=function(){return _pm()*(1+C.tam*rank("dyTam"))*(player&&S.co&&ganCo()?1+.05+.02*S.co.r:1)};
var _mh=maxHp;maxHp=function(){var v=_mh(),p=1+equippedStat("hpPct");return Math.round(v*(p+C.gia*rank("dyGia"))/p)};
function tocNgua(){return itemStat(equipment.mount,"speedPct")}
var _ms=moveSpeed;moveSpeed=function(){var v=_ms(),e=1+equippedStat("speedPct"),c=player&&player.skillCast;if(!S.cuoi&&equipment.mount)v*=(e-tocNgua())/e;return v*(c&&NHAM[c.id]?C.cham:1)}; // tốc của ngựa chỉ tính khi đang cưỡi
function tocDa(){return 1+Math.min(C.daToc,Math.max(0,equippedStat("speed")/175+equippedStat("speedPct")-tocNgua()))}
(function(){var kn=document.querySelector("#skillPanel .skillHead span");if(kn)kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG","DƯƠNG YÊN").replace("KIẾM KHÁCH","DƯƠNG YÊN")})();

// ----- 4. Hiệu ứng: ô ảnh theo lưới 416 của tấm gốc. o: tâm ô ở (x,y); dat_: tâm vết nứt chạm đất -----
function o(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0||!DYA.fx.m[k])return;var q=DYA.fx.m[k],f=DYA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-B/2+f[1]*s,q[2]*s,q[3]*s);c.restore()}
var CHIM={md0:20,md1:62,md2:52,md4:49,md5:36,kt3:12,kt4:29,kt5:10,ts4:27,gn4:23,gn1:10,dt3:10,dt4:10,dt5:10,tr3:18,tr4:8,tr5:8}; // số điểm ảnh từ tâm vết nứt xuống đáy khung
function dat_(c,k,x,y,B,a){var i=ANH.fx;if(!co(i)||a<=0)return;var q=DYA.fx.m[k],f=DYA.fx.o[k],s=B/333;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(i,q[0],q[1],q[2],q[3],x-B/2+f[0]*s,y-(q[3]-(CHIM[k]||0))*s,q[2]*s,q[3]*s);c.restore()}
function nua(c,k,roi,B,a,truoc){c.save();c.translate(0,14);c.scale(1,.75);c.beginPath();c.rect(-B,truoc?0:-B*3,B*2,B*3);c.clip();o(c,k,0,B/2-(DYA.fx.o[k][1]+(k==="tr0"?195:189))*B/333-roi,B,a);c.restore()} // nửa sau hoặc nửa trước của vòng thương ôm quanh người
function kh(k,ds){return ds[Math.min(ds.length-1,Math.floor(k*ds.length))]}
function mo(k){return k>.6?(1-k)*2.5:1}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:Math.random()<.35?muc:Math.random()<.6?bac:do_,g:420})}
function tan(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-40,10),vx:rnd(-40,40),vy:-rnd(30,120),t:0,l:rnd(.5,1),r:rnd(1.4,3),m:Math.random()<.6?"#dde6ee":do_,g:30})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#7b6448":"#2c2219",g:760})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan(),m:huong(),k:k||1,n:nI()})}
function rung(n){shakePower=Math.max(shakePower,n)}
function chuTo(s){floatDamage(giua(),player.y-(S.cuoi?76:46),s,vang)}
function cao(){return S.cuoi?-84:-55} // tay cầm thương cao bao nhiêu so với mặt đất

// ----- 5. Đà, lên xuống ngựa, ngã ngựa -----
function themDa(n){var c=S.da;S.da=Math.min(100,S.da+n);if(c<C.daXuyen&&S.da>=C.daXuyen&&!autoCombat)chuTo("ĐỦ ĐÀ XUYÊN HÀNG")}
function layDa(){var r={h:1+C.daTieu*S.da,x:S.da>=C.daXuyen};if(S.da>9)floatDamage(giua(),player.y-(S.cuoi?66:34),"ĐÀ +"+Math.round(S.da*C.daTieu*100)+"%",vang);S.da=0;return r}
function conNghi(){return Math.max(0,S.nghi-S.gio)}
function lenDuoc(im){if(!coNgua()){if(!im)showToast(moO()?"Hãy đặt ngựa vào ô Thú cưỡi trước":"Chưa có ngựa. Hãy làm nhiệm vụ danh hiệu ở Trác Quận");return false}if(conNghi()>0){if(!im)showToast("Ngựa chạy mất rồi, "+Math.ceil(conNghi())+" giây nữa gọi lại được");return false}return true}
function lenNgay(){if(S.cuoi)return;S.cuoi=true;S.thang=0;S.mat=[];chop(giua(),chan()-60,.42,function(c,k){o(c,"gn2",0,-6,190,mo(k)*.9)});bui(giua(),chan(),7,50)}
function xuong(nga){S.cuoi=false;S.thang=0;S.mat=[];S.roi.push({x:giua(),y:chan(),m:huong(),t:0,i:nI()});
 if(nga){S.nghi=S.gio+C.goi-rank("dyNhan");var x=giua(),y=chan();player.skillCast=null;player.atk=0;S.don=null;player.hitStun=Math.max(player.hitStun||0,.45);playSfx("boss");rung(8);chop(x-20,y,.5,function(c,k){dat_(c,"gn4",0,6,170,mo(k))},0,1);chop(x,y-80,.5,function(c,k){o(c,"gn5",0,-k*20,120,mo(k))});chuTo("NGÃ NGỰA");
  lam("nga",.75,[[0,"dau1"],[.16,"guc1"],[.6,"dung0"]],[],{giu:1,cao:function(t){return -54*Math.max(0,1-t/.18)}})}
 else lam("xuong",.36,[[0,"nhay1"],[.12,"nhay2"],[.26,"nhay3"]],[],{giu:1,cao:function(t){return -56*Math.max(0,1-Math.pow(t/.26,2))}})}
function lenXuong(im){if(player.dead||dialogOpen||player.climbing||!player.ground||player.skillCast||player.hitStun>0||player.dodgeTime>0||S.a&&S.a.giu)return false;if(S.cuoi){playSfx("dap");xuong(0);return true}if(!lenDuoc(im))return false;
 player.atk=0;S.don=null;playSfx("jump");chop(giua()+huong()*14,chan()-78,.3,function(c,k){o(c,"gn0",20,0,60+k*40,(1-k)*2)});
 lam("len",.42,[[0,"len1"],[.12,"len2"],[.26,"len3"]],[[.3,function(){playSfx("dap");lenNgay();S.a.keys=[[0,"cb2"],[.36,"cb0"]]}]],{giu:1,cao:function(t){return t<.12||S.cuoi?0:-Math.min(1,(t-.12)/.14)*46}});return true}

// ----- 6. Sát thương -----
function gan(tam,cao_,x){x=x===undefined?giua():x;var y=player.y+player.h/2;return skillTargets().filter(function(t){var c=Math.abs(t.y-y);if(t.kind==="boss"||t.ref.laBoss)c=Math.max(0,c-55);return Math.abs(t.x-x)<=tam+t.ref.w*.35&&c<=cao_}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao_,lui){var d=huong(),x=giua();return gan(tam,cao_).filter(function(t){return (t.x-x)*d>=-(lui||26)-t.ref.w*.5})}
function lonBoss(t){return t.kind==="boss"||t.ref.laBoss||t.ref.vat}
// fx.hat: hất tung · fx.tu: đẩy ra từ điểm này · fx.im: không vẽ vết trúng
function danh(ds,id,mult,fx){var n=0;fx=fx||{};
 ds.forEach(function(t){var x=t.x,y=t.y,f=Object.assign({dir:fx.tu===undefined?Math.sign(x-giua())||huong():x>=fx.tu?1:-1},fx);if(fx.hat)f.stun=Math.max(f.stun||0,.7);
  if(!hitSkillTarget(t,id,mult,f))return;n++;if(fx.hat&&t.ref.hp>0)hatTung(t,fx.hat);
  if(n<5&&!fx.im)trung(x,y,fx.nang)});
 if(n&&!fx.lang)playSfx("hit");return n}
function trung(x,y,nang){var m=x>=giua()?1:-1,g=rnd(-.24,.24);toe(x,y+rnd(-10,10),nang?6:3,m);chop(x,y,.22,function(c,k){c.rotate(g);o(c,k>.6?"vt5":nang?"vt3":"vt4",0,0,nang?125:100,mo(k))},0,m)}
function hatTung(t,c){var q=t.ref;if(t.kind!=="mob"||lonBoss(t)||q.fly||q.bmNo||S.hatT.some(function(k){return k.o===q}))return;S.hatT.push({o:q,t:0,y:q.y,c:tinhAnh(q)?c*.5:c})}
function lyDo(id){var d=skillById[id];if(player.climbing)return "Không ra chiêu khi đang leo thang";if(S.a&&S.a.giu)return "Chưa kịp ra chiêu";if(!player.ground&&id!=="dyTruc")return "Đứng trên mặt đất mới ra được chiêu này";
 if(d&&d.ngua&&!S.cuoi){if(!coNgua())return moO()?"Hãy đặt ngựa vào ô Thú cưỡi trước":"Chiêu Chiến Mã cần có ngựa";if(conNghi()>0)return "Ngựa chạy mất rồi, "+Math.ceil(conNghi())+" giây nữa gọi lại được"}return ""}
var _ready=skillReady;skillReady=function(id){return _ready(id)&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];
 if(d&&!player.dead&&!dialogOpen&&!player.skillCast&&!(skillCd[id]>0)){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;
 return _cast(ix)};

// ----- 7. Động tác: khung hình theo thời gian và việc xảy ra trong lúc ra chiêu -----
// keys: khung người · ng: khung ngựa · giu: không bị ngắt bởi di chuyển · nham: không bị đẩy lùi · cap: chạy mỗi khung · cao: nhấc hình lên
function lam(id,dur,keys_,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys_,ev:ev},them||{});S.don=null;return S.a}
function vxDat(v,dt){player.vx=v/Math.max(.2,1-Math.min(1,dt*12))} // phần chung hãm vx mỗi khung, bù trước để giữ đúng tốc độ
function K2(bo,ngua){return S.cuoi?ngua:bo}
function buocTen(m,dt){m.t+=dt;var b=m.v*dt;m.x+=m.d*b;m.di+=b;skillTargets().forEach(function(t){if(m.da.indexOf(t.ref)>=0||Math.abs(t.x-m.x)>m.r+t.ref.w*.5||Math.abs(t.y-m.y)>(lonBoss(t)?150:90))return;m.da.push(t.ref);if(danh([t],m.id,m.mult,{push:40,dir:m.d,nang:1}))rung(m.rung)});if(m.di>m.xa)m.het=1}
function hoi(p){var v=Math.min(player.maxHp-player.hp,player.maxHp*p);if(v<1)return;player.hp+=v;updateHpUI();floatDamage(giua(),player.y-(S.cuoi?60:30),"+"+Math.round(v)+" HP","#b9f29a")}
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
var LAM={
 dyTruc:function(d,r){var q=layDa(),xa=q.x?340:S.cuoi?215:d.range,dat=player.ground;lam("dyTruc",.56,K2([[0,"dam0"],[.13,"dam1"],[.3,"dam2"]],[[0,"cd0"],[.13,"cd1"],[.34,"cc1"]]),[[.14,function(){playSfx("swing3");var m=huong(),x=giua(),y=chan()+cao(),cu=S.cuoi;
  if(q.x)chop(x+m*40,y,.42,function(c,k){o(c,kh(k,["td3","td4","td4","td5"]),(cu?125:100)+k*80,0,cu?300:255,mo(k))});else chop(x+m*96,y,.26,function(c,k){o(c,kh(k,["td0","td1","td1","td2"]),k*26,0,220,mo(k))});
  var ds=truoc(xa,80,30);if(danh(q.x?ds:ds.slice(0,3),"dyTruc",d.mult(r)*q.h,{push:q.x?34:20,nang:1}))rung(q.x?10:5)}]],{ng:[[0,"t2"],[.12,"p1"],[.34,"t0"]],cap:dat?function(t,dt){if(t>.12&&t<.24)vxDat(huong()*(q.x?420:240),dt)}:null})},
 dyLoan:function(d,r){var q=layDa(),ev=[],ks=[],xa=(q.x?260:d.range)+(S.cuoi?20:0);for(var i=0;i<6;i++)(function(i){ks.push([i*.12,K2(["dam4","dam5"][i%2],"cd1")],[i*.12+.07,K2("dam3","cd0")]);ev.push([.02+i*.12,function(){playSfx("swing");var y=chan()+cao()+[0,16,-12,8,-6,2][i];chop(giua()+huong()*(q.x?118:96),y,.2,function(c,k){o(c,"bv"+i%3,k*16,0,q.x?280:200,mo(k))});
  var ds=truoc(xa,80,30);if(i%2===0)ds.slice(0,4).forEach(function(t){chop(t.x+rnd(-12,12),t.y+rnd(-16,16),.36,function(c,k){o(c,kh(k,["bv3","bv4","bv5"]),0,0,100,mo(k))})});if(danh(ds,"dyLoan",d.mult(r)*q.h,{push:i===5?22:2,im:i%2,nang:i===5,lang:i%2}))rung(i===5?5:2.5)}])})(i);lam("dyLoan",.92,ks,ev)},
 dyKhieu:function(d,r){lam("dyKhieu",.62,K2([[0,"khieu3"],[.16,"khieu4"],[.27,"khieu5"]],[[0,"cc5"],[.16,"ct3"],[.27,"cd5"]]),[[.05,function(){chop(giua()+huong()*70,chan()+4,.2,function(c,k){dat_(c,"kt3",0,0,190,mo(k))})}],[.17,function(){playSfx("no");var x=giua()+huong()*88,y=chan();chop(x,y+6,.5,function(c,k){dat_(c,k<.66?"kt4":"kt5",0,0,265,mo(k))});bui(x,y,10,60);if(danh(truoc(d.range,85,30),"dyKhieu",d.mult(r),{hat:58,push:5,nang:1}))rung(7)}]])},
 dyHoi:function(d,r){var m=huong();lam("dyHoi",.78,K2([[0,"khieu0"],[.24,"khieu1"],[.38,"khieu2"]],[[0,"cb5"],[.2,"cd4"],[.38,"cd1"]]),[[.02,function(){playSfx("dodge");chop(giua(),chan()-46,.3,function(c,k){o(c,"kt0",0,0,200,mo(k))},1)}],[.4,function(){playSfx("swing3");themDa(20);chop(giua()+m*124,chan()+cao(),.4,function(c,k){o(c,k<.6?"kt1":"kt2",k*24,0,250,mo(k))});if(danh(truoc(d.range,80,30),"dyHoi",d.mult(r),{push:28,nang:1}))rung(7)}]],{nham:1,ng:[[0,"t2"],[.34,"p1"],[.6,"t0"]],cap:function(t,dt){if(t<.36)player.inv=Math.max(player.inv||0,.08);vxDat(t<.24?-m*400:t<.38?0:t<.52?m*330:0,dt)}})},
 dyTran:function(d,r){lam("dyTran",.62,K2([[0,"cam0"],[.18,"cam1"],[.4,"cam2"]],[[0,"cb0"],[.18,"ct4"]]),[[.2,function(){playSfx("no");player.shieldMax=player.shieldHp=Math.round(player.maxHp*(.15+.03*r));player.shieldTimer=8;S.khien=S.gio;rung(5);bui(giua(),chan(),12,90)}]],{ng:[[0,"t2"],[.2,"t0"]]})},
 dyKy:function(d,r){lam("dyKy",.72,K2([[0,"cam3"],[.2,"cam4"],[.42,"cam5"]],[[0,"cb0"],[.2,"ct4"]]),[[.22,function(){S.co={x:giua()+huong()*46,y:chan(),map:currentMap,t:S.gio,het:S.gio+12,nhip:S.gio+1,r:r};playSfx("boss");updateCharacterUI();bui(S.co.x,chan(),10,30)}]],{ng:[[0,"t2"],[.3,"t0"]]})},
 dyPhuong:function(d,r){var q=layDa(),ev=[],ks=[],f=K2(["bd0","bd1","bd2"],["ct0","ct1","ct2","cd1"]);for(var i=0;i<10;i++)(function(i){ks.push([i*.15,f[i%f.length]]);ev.push([.06+i*.15,function(){playSfx(i%3?"swing":"hit");chop(giua()+huong()*60,chan()+cao()+[0,-22,14,-10,20][i%5],.46,function(c,k){o(c,"bd"+(k<.66?i%2:2),k*190,-k*16,190,mo(k))});S.toi=.4;if(danh(truoc(d.range,90,50),"dyPhuong",d.mult(r)*q.h,{push:2,stun:.25,im:i%3,lang:1}))rung(3)}])})(i);
  ks.push([1.5,K2("bd3","cc3")],[1.72,K2("bd4","cc3")],[1.92,K2("bd5","cd1")]);ev.push([1.92,function(){playSfx("no");playSfx("boss");var m=huong();rung(12);chuTo("PHƯỢNG VŨ");S.ten.push({id:"dyPhuong",x:giua()+m*30,y:chan()-78,d:m,v:560,r:62,xa:470,mult:d.ket(r)*q.h,B:340,rung:12,t:0,da:[],di:0})}]);
  lam("dyPhuong",2.4,ks,ev,{nham:1,ng:[[0,"t0"],[1.5,"t2"],[1.7,"t3"],[1.92,"t0"]],cao:K2(function(t){return t>1.5&&t<1.94?-46*Math.sin(Math.PI*(t-1.5)/.44):0},null)})},
 dyThat:function(d,r){var ev=[],ks=[],f=K2(["tt0","tt1","tt2","tt3","tt4","tt5","dam1"],["cd3","cd1","cc4","cd4","cc4","ct1","cd1"]),D=[[92,20,190],[100,0,230],[80,8,220],[64,14,230],[96,0,240],[30,0,300],[110,0,250]];for(var i=0;i<7;i++)(function(i){var v=D[i];ks.push([i*.26,f[i]]);ev.push([.07+i*.26,function(){var m=huong(),x=giua(),y=chan();playSfx(i===6?"no":"swing3");if(i===4)chop(x+m*v[0],y+6,.32,function(c,k){dat_(c,"ts4",0,0,v[2],mo(k))});else chop(x+m*v[0],y+cao()+v[1],.28,function(c,k){if(i===5)c.rotate(k*2.4);o(c,"ts"+i,k*14,0,v[2],mo(k))});
  if(i===6)chop(x+m*170,y+cao(),.5,function(c,k){o(c,"ts7",0,0,200+k*90,mo(k))});if(danh(i===5?gan(160,90):truoc(i===6?d.range:210,90,45),"dyThat",d.mult(r),{push:i===6?44:3,stun:.3,im:i%2,nang:1}))rung(i===6?12:5)}])})(i);lam("dyThat",2.15,ks,ev,{nham:1})},
 dyDap:function(d,r){lenNgay();var m=huong(),da=[],x0=giua();playSfx("swing3");themDa(40);lam("dyDap",.68,[[0,"cc0"],[.5,"cc1"]],[],{nham:1,phi:1,cap:function(t,dt){if(t<.56)player.inv=Math.max(player.inv||0,.1);vxDat(t<.52&&Math.abs(giua()-x0)<d.range?m*640:m*90,dt);if(t>.52)return;player.vy=Math.min(player.vy,0);if(Math.random()<.5)bongMo(.5);var x=giua()+m*30,ds=gan(70,80,x).filter(function(t){return da.indexOf(t.ref)<0});ds.forEach(function(t){da.push(t.ref);chop(t.x,t.y,.3,function(c,k){o(c,"dt2",0,0,150,mo(k))})});if(ds.length&&danh(ds,"dyDap",d.mult(r),{push:16,hat:30,nang:1}))rung(6)}})},
 dyGiam:function(d,r){lenNgay();function gm(t){return [t,function(){playSfx("no");var x=giua()+huong()*52,y=chan();rung(9);chop(x,y+14,.55,function(c,k){if(k>=.14)c.scale(1,.7);dat_(c,k<.14?"md0":k<.62?"md1":"md2",0,0,k<.14?200:285,mo(k))},1);bui(x,y,12,100);danh(gan(d.range,85,x),"dyGiam",d.mult(r),{push:5,tu:x,stun:1,nang:1})}]}
  lam("dyGiam",1,[[0,"cc2"],[.86,"cb0"]],[gm(.32),gm(.76)],{nham:1,ng:[[0,"t2"],[.1,"t3"],[.3,"t5"],[.42,"t2"],[.52,"t3"],[.74,"t5"],[.88,"t0"]],cao:function(t){return t>.28&&t<.4||t>.72&&t<.84?0:-3}})},
 dyTram:function(d,r){lenNgay();var y0=chan(),q=layDa(),f=huong(),ds=truoc(d.range,85,30),x=giua()+f*150,tot=-1;ds.forEach(function(t){var n=ds.filter(function(z){return Math.abs(z.x-t.x)<120}).length+(lonBoss(t)?3:0);if(n>tot){tot=n;x=t.x}});x=kep(x,40,map().width-40);var x0=giua(),dx=kep(x-f*62,24,map().width-24);playSfx("jump");
  lam("dyTram",.98,[[0,"cb2"],[.1,"cc3"],[.44,"cc4"],[.62,"cc5"]],[[.4,function(){chop(giua()+f*74,chan()-60,.24,function(c,k){o(c,"md3",0,k*50,280,mo(k))})}],[.54,function(){playSfx("no");playSfx("boss");var y=chan();rung(13);bui(x,y,20,110);chop(x,y+14,.6,function(c,k){dat_(c,k<.6?"md4":"md5",0,0,345,mo(k))});danh(gan(150,90,x),"dyTram",d.mult(r)*q.h,{push:16,tu:x,hat:44,nang:1})}]],{nham:1,bay:1,ng:[[0,"t2"],[.08,"t4"],[.44,"t5"],[.62,"t0"]],cap:function(t,dt){
   if(t<.6)player.inv=Math.max(player.inv||0,.08);if(t>.64)return;var u=Math.min(1,t/.52),X=x0+(dx-x0)*u;vxDat(kep((X-giua())/Math.max(dt,.008),-900,900),dt);
   var c=t<.52?96*Math.sin(Math.PI*Math.pow(u,.8)):0,l=floorUnder(giua(),y0)-c-chan();player.y+=kep(l,-900*dt,900*dt);player.vy=0;if(c>2)player.ground=false}})},
 dyKyBinh:function(d,r){lenNgay();var ev=[[.12,function(){playSfx("boss")}]],m=huong(),x0=giua(),y0=chan();for(var i=0;i<6;i++)(function(i){ev.push([.35+i*.3,function(){playSfx("no");rung(5);S.toi=.5;for(var j=0;j<3;j++)(function(j){var s=[185,215,240][j],y=[-8,0,9][j],g=(i+j)%2?3:0,f=chop(x0-m*(560+j*70),y0+y,1.35,function(c,k){var t=f.t,b=Math.floor(t*11+j)%3;dat_(c,"dt"+(3+b),t*880-60,2,120,.8);dat_(c,"tk"+(g+b),t*880,0,s,k>.8?(1-k)*5:Math.min(1,t*5))},j<1,m)})(j);
  later(.62,function(){if(danh(gan(d.range,110,x0),"dyKyBinh",d.mult(r),{push:10,tu:x0-m*900,stun:.3,im:i%2,lang:i%2}))rung(7)})}])})(i);lam("dyKyBinh",2.5,[[0,"ct4"],[.5,"ct5"]],ev,{nham:1,ng:[[0,"t2"],[.12,"t3"],[.42,"t2"],[.55,"t0"]]})}
};
skillDefs.forEach(function(d){if(d.kind==="active")skillActions[d.id]=function(q,r){LAM[d.id](q,r)}});

// ----- 8. Chuỗi 3 đòn: đâm, quét, hất. Phần chung giữ nhịp và sát thương, tầm ở DYT, DYS -----
var DON=[["don0","don1",.36],["don2","don3",.36],["don4","don5",.44]],DONC=[["cd0","cd1"],["cd2","cd3"],["cd4","cd5"]];
function vetDon(n){var cu=S.cuoi,m=player.attackFacing||huong();chop(giua()+m*(n===0?100:62),chan()+cao()+(n===2?-12:cu&&n===1?18:0),.22,function(c,k){if(n===1)c.rotate(.25-k*.5);o(c,"vt"+n,n===0?k*16:0,0,cu?230:198,mo(k))},0,m)}
var _attack=attack;attack=function(){if(S.a&&S.a.giu)return;var cu=player.atk,cd=player.cd;_attack();if(player.cd>0&&player.cd!==cd&&player.atk>0&&!player.skillCast){var n=player.attackStage-1;S.don={n:n,t:0};S.a=null;DYT=S.cuoi?C.tamNgua:C.tamBo;DYS=S.cuoi&&n===2?-90:-4;later(.1/attackSpeed(),function(){vetDon(n)})}};
var _ne=dodge;dodge=function(){if(S.a&&S.a.giu)return;_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
var _nhay=jump;jump=function(){if(S.a&&S.a.giu)return;_nhay()};
var _ddTrung=ddTrung;ddTrung=function(ds,wx,wy,nang){_ddTrung(ds,wx,wy,nang);ds.forEach(function(d,i){var q=d.ref;if(i<3)trung(q.x+q.w/2,q.y+q.h/2,nang)})};
tmVet=function(){return true}; // vệt chém của phần chung không vẽ, đã có vệt thương riêng
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI.dy=[60,-55];
Object.assign(DON_DANH.mau,{t1:"#FFFFFF",t2:"#E3EAF1",t3:"#9AA8B8",vien:"#17120F",v1:"#FFFFFF",v2:"#EEF2F6",v3:"#C9D2DC"});

// ----- 9. Mỗi khung hình -----
var NHAM={dyPhuong:1,dyThat:1,dyKyBinh:1};
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);S.gio+=dt;S.toi=Math.max(0,S.toi-dt);
 if(player.dead){if(S.da||S.a||S.cuoi||S.co||S.ten.length){S.da=0;S.a=S.don=null;S.co=null;S.ten=[];S.nghi=0;S.thang=0;if(S.cuoi){S.cuoi=false;S.roi.push({x:giua(),y:chan(),m:huong(),t:0,i:nI()})}}}
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 S.roi=S.roi.filter(function(r){return (r.t+=dt)<1});
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>DON[S.don.n][2])S.don=null}
 S.hatT=S.hatT.filter(function(k){k.t+=dt/.6;if(k.t>=1||!(k.o.hp>0)){k.o.y=k.y;if(k.o.hp>0)bui(k.o.x+k.o.w/2,k.y+k.o.h,3,12);return false}k.o.y=k.y-k.c*4*k.t*(1-k.t);return true});
 if(player.ground&&!S.datTruoc)S.cham=S.gio;S.datTruoc=player.ground;
 if(S.co&&(S.gio>=S.co.het||S.co.map!==currentMap)){S.co=null;updateCharacterUI()}
 if(dialogOpen||player.dead)return;
 var chay=Math.abs(player.vx);S.chay+=(S.cuoi?Math.max(120,chay)/215:chay/150)*dt;
 if(chay>30||player.atk>0||player.skillCast)themDa(C.da[S.cuoi?1:0]*(S.cuoi?1+itemStat(equipment.mount,"daPct"):1)*tocDa()*dt);
 if(S.co&&S.gio>=S.co.nhip){S.co.nhip+=1;if(ganCo()){if(player.hp<player.maxHp){hoi(.01+.002*S.co.r);chop(giua(),chan()-50,.6,function(c,k){o(c,"qc5",0,-k*12,150,mo(k))})}}}
 if(S.cuoi&&!coNgua())xuong(0);
 if(player.climbing){if(S.cuoi){S.cuoi=false;S.thang=1;S.mat=[];S.roi.push({x:giua(),y:chan(),m:huong(),t:0,i:nI()})}S.thangT=0} // leo thang thì ngựa tự chạy vòng, lên tới bệ là cưỡi lại
 else if(S.thang&&player.ground){S.thangT+=dt;if(S.thangT>.15&&!S.a&&!player.skillCast){if(coNgua()&&conNghi()<=0)lenNgay();S.thang=0}}
 S.ten.forEach(function(m){buocTen(m,dt)});S.ten=S.ten.filter(function(m){return !m.het});
 var a=S.a;if(a){a.t+=dt;if(a.nham)player.hitStun=0;if(a.giu)player.vx=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){var e=a.ev[a.i++];e[1]();if(S.a!==a)return}
  if(a.t>=a.dur||!a.giu&&!player.skillCast&&(Math.abs(player.vx)>30&&player.ground||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
var _hap=absorbDamage;absorbDamage=function(n){n=_hap(n);if(hkBia||!S.cuoi||!(n>0))return n;var c=player.skillCast;if(c&&NHAM[c.id]||player.hp-n<=0)return n; // tuyệt kỹ đang ra thì không ngã
 S.mat=S.mat.filter(function(q){return S.gio-q[0]<3});S.mat.push([S.gio,n]);if(S.mat.reduce(function(s,q){return s+q[1]},0)>player.maxHp*(C.nga+C.ngaTh*rank("dyNhan")))xuong(1);return n};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();S.hatT.forEach(function(k){k.o.y=k.y});S.a=S.don=null;S.hatT=[];S.ten=[];S.hu=[];S.sau=[];S.bong=[];S.roi=[];S.co=null;S.mat=[]};

// ----- 10. Vẽ người và ngựa. Thứ tự: ngựa, miếng vá, thương, thân -----
function tuKhung(q,t){var i=0;while(i<q.length-1&&t>=q[i+1][0])i++;return q[i][1]}
function hinhNgua(p,moving,air){var a=S.a;if(a&&a.ng)return tuKhung(a.ng,a.t);if(air)return p.vy<60?"t4":"t5";if(moving||p.dodgeTime>0||a&&a.phi)return "p"+Math.floor(S.chay%1*6);if(S.gio-S.cham<.12)return "t5";return S.gio%7<.9?"t1":"t0"}
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.3?3:4)}p.deathAt=0;var a=S.a,s;
 if(S.cuoi){var n=hinhNgua(p,moving,air);if(a)s=tuKhung(a.keys,a.t);else if(p.hitStun>0)s="cb5";else if(S.don)s=DONC[S.don.n][S.don.t<.1?0:1];else if(air)s="cb2";else if(n[0]==="p")s=n[1]<3?"cb3":"cb4";else s="cb0";return s+"|"+n}
 if(a)return tuKhung(a.keys,a.t);if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";
 if(p.dodgeTime>0)return p.dodgeTime>.08?"nhay1":"nhay3";if(S.don){var D=DON[S.don.n];return S.don.t<.1?D[0]:D[1]}
 if(p.blocking)return "cam0";if(p.climbing)return Math.floor(p.y/14)%2?"chay1":"chay4";if(air)return p.vy<-60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(S.chay%1*6);if(S.gio-S.cham<.12)return "nhay3";return "dung0"}
var KB={hl_than_thuong:["t10","Hắc Long Thần Thương"],tv_tram_quan:["t11","Bạch Hổ Thương"],ct_kiem:["t12","Chu Tước Thương"],tb_cuu_tiet:["t06","Lôi Phù Thương"],tl_bao_chua:["t07","Huyết Lang Thương"],kl_giac_kiem:["t08","Kỳ Lân Giác Thương"],th_thai_a:["t09","Hàm Dương Thương"],vd_tuoc_danh:["t09","Tước Danh Thương"]};
function thuongDang(){var it=equipment.weapon;if(!it||tran())return "t00";if(boCua(it))return KB[it.itemKey]?KB[it.itemKey][0]:"t00";return vkMa(it)[0]}
function sanSang(){return co(ANH.nv)&&co(ANH.va)&&co(ANH.thuong)}
// nm: chỗ ngồi x, vạch đất y trong ảnh, chỗ ngồi cao bao nhiêu, độ nghiêng. Ngựa lưu ở tỉ lệ 0,9
function veNgua(c,k){var q=DYA.ngua.m[k],m=DYA.nm[k];if(co(ANH.ngua)&&q)c.drawImage(ANH.ngua,q[0],q[1],q[2],q[3],-m[0],-m[1],q[2]/.9,q[3]/.9)}
function veNV(c,k,i){if(!sanSang())return;var z=k.split("|");c.save();c.scale(K,K);
 if(z[1]){var n="n"+i+z[1],m=DYA.nm[n];veNgua(c,n);c.translate(0,-m[2]);c.rotate(m[3]*Math.PI/180)}
 if(z[0]==="dung0"||z[0]==="cb0")c.scale(1,1+.006*Math.sin(S.gio*2.1));dyVeNguoi(c,ANH,z[0],thuongDang());c.restore()}
function veNguaChay(x,y,m,i,t,a){ctx.save();ctx.translate(x,y);ctx.scale(m*K,K);ctx.globalAlpha*=a;veNgua(ctx,"n"+i+"p"+Math.floor(t*12)%6);ctx.restore()}
skinMa=function(){return "dy"};dhMaCua=function(){return "dy"};mdSkin=function(){return "dy"};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 if(!sanSang())return false;var f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air);c.save();c.translate(0,SKIN_CHAN+(S.a&&S.a.cao&&!p.dead?S.a.cao(S.a.t):0));c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.8;veNV(c,k,nI());c.restore();return true};
function veBong(b){ctx.save();ctx.globalAlpha=(1-b.t/b.l)*.24*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m,1);veNV(ctx,b.k_,b.n);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l));ctx.restore()})}
function veTen(m){ctx.save();ctx.translate(m.x,m.y);ctx.scale(m.d,1);var k=m.di/m.xa;o(ctx,k<.8?(Math.floor(m.t*7)%2?"bd4":"bd3"):"bd5",0,0,m.B,Math.min(1,m.t*9)*(k>.8?(1-k)*5:1));ctx.restore()}
function veKhi(b){var x=giua(),y=chan(),c=S.co;
 if(c&&c.map===currentMap&&b){var t=S.gio-c.t,a=Math.min(1,(c.het-S.gio)*2);ctx.save();ctx.translate(c.x,c.y);ctx.save();ctx.translate(0,14);ctx.scale(1,.34);o(ctx,t<.25?"qc0":Math.floor(S.gio*3)%2?"qc1":"qc2",0,0,420,Math.min(.8,a));ctx.restore();dat_(ctx,t<.22?"tr3":Math.floor(S.gio*5)%2?"tr4":"tr5",0,3,165,a);ctx.restore()}
 if(b){S.roi.forEach(function(r){veNguaChay(r.x+r.m*r.t*430,r.y,r.m,r.i,r.t,Math.min(1,(1-r.t)*2.4))});
  if(S.a&&S.a.id==="len"&&!S.cuoi){var t=S.a.t,k=Math.min(1,t/.28),m=huong();dat_(ctx,"gn1",x-m*(250*(1-k)+40),y+2,140,.8);veNguaChay(x-m*250*(1-k),y,m,nI(),t,Math.min(1,t*8))}}
 if(player.dead)return;
 if(player.shieldHp>0&&S.khien){var u=S.gio-S.khien,B=S.cuoi?320:240,al=Math.min(1,player.shieldTimer*2);ctx.save();ctx.translate(x,y);nua(ctx,u<.16?"tr0":"tr1",u<.16?(1-u/.16)*60:0,B,al,!b);ctx.restore()}
 if(b&&S.cuoi&&Math.abs(player.vx)>60&&player.ground){ctx.save();ctx.translate(x-huong()*62,y+3);ctx.scale(huong(),1);dat_(ctx,"dt"+(3+Math.floor(S.gio*9)%3),0,0,120,.75);ctx.restore()}
 if(!b&&S.a&&S.a.id==="dyDap"&&S.a.t<.56){ctx.save();ctx.translate(x+huong()*92,y-56);ctx.scale(huong(),1);o(ctx,S.a.t<.1?"dt0":"dt1",0,0,235,.85);ctx.restore()}}
function veDa(){if(player.dead||S.da<1)return;var x=giua(),y=chan()-(S.cuoi?148:116),w=54,d=S.da>=C.daXuyen,k=S.da/100;ctx.save();ctx.fillStyle="#170e0fcc";ctx.fillRect(x-w/2-1.5,y-1.5,w+3,7);ctx.fillStyle=d?(Math.sin(S.gio*9)>0?"#ffffff":"#ffd9a0"):"#c8d3de";ctx.fillRect(x-w/2,y,w*k,4);ctx.fillStyle="#b3202e";ctx.fillRect(x-w/2+w*C.daXuyen/100-.75,y-1.5,1.5,7);ctx.restore()} // vạch đỏ: mốc 60 Đà
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người, trước quái
 _veTren(base);ctx.save();ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";if(S.toi>0){ctx.fillStyle="rgba(24,12,16,"+Math.min(.34,S.toi)+")";ctx.fillRect(camera-60,-H*2,W*3+120,H*5)}lop(S.sau);S.bong.forEach(veBong);veKhi(1);ctx.restore()};
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";veKhi(0);S.ten.forEach(veTen);lop(S.hu);veDa();S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
// Danh hiệu: tên riêng, không đổi trang phục
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=DYA.i.mat});
var DS=NV_TEN_DH[6],TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=DS[i]});
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove()};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent="+1% HP, +1% công"};

// ----- 11. Vũ khí: cùng chỉ số, đổi tên và hình thành thương; cây đang mặc hiện trên tay -----
var I=DYA.i;
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(KB).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=KB[k][1];BO_ANH[k]=I[KB[k][0]];BO_IMG[k]=newImg(BO_ANH[k])})});
[["shu","t03"],["wei","t04"],["wu","t05"]].forEach(function(q){if(PHE_ANH[q[0]]){PHE_ANH[q[0]].weapon=I[q[1]];PHE_IMG[q[0]].weapon=newImg(I[q[1]])}});
var TV=[["t00","Thiết Thương"],["t01","Ngân Thương"],["t02","Lam Tinh Thương"]],TP={shu:["t03","Bạch Hạc Thương"],wei:["t04","Huyền Lang Thương"],wu:["t05","Thương Lãng Thương"]},vkAnh={};
function vkMa(it){return TV[Number(it.rarity)||0]||TP[it.faction]||TP.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];else if(laNgua(it))ghiNgua(it);return it}
tmAnhDat=function(it){if(laNgua(it))return NGUA_ANH[it.ngua||0];if(!it||it.slot!=="weapon"||boCua(it))return null;var k=vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon);vkTen(equipment.mount)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I[vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 12. Nút lên xuống ngựa, nhãn Đà trên nút chiêu, dòng trạng thái -----
var nhan3=[],dong=mk("span"),nut=mk("button","act alt");dong.id="dyBuff";nut.id="dyNgua";nut.type="button";nut.setAttribute("aria-label","Lên hoặc xuống ngựa");
(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho dyNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var a=mk("img"),cd=mk("span");a.alt="";a.src=I.len;cd.className="dyCd";nut.appendChild(a);nut.appendChild(cd);el("interact").parentNode.insertBefore(nut,el("jump"));
 nut.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();lenXuong()});nut.addEventListener("keydown",function(e){if(e.key==="Enter"){e.stopPropagation();lenXuong()}});
 window.addEventListener("keydown",function(e){if(e.code!=="KeyG"||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||md.mo||gamePaused())return;lenXuong()});
 var s=mk("style");s.textContent=".dyGoi{box-shadow:0 0 0 2px #fff,0 0 14px 3px #dfe8f2cc!important}.dyNho.day{color:#fff}#dyBuff{color:#e6edf4}#mobile #dyNgua{position:relative;padding:0;display:none;overflow:hidden}#mobile #dyNgua.co{display:flex}#dyNgua img{width:82%;height:82%;object-fit:contain;pointer-events:none;vertical-align:middle}#dyNgua .dyCd{position:absolute;inset:0;display:none;place-items:center;background:#0009;font:900 15px system-ui;pointer-events:none}#dyNgua.nghi .dyCd{display:grid}"
  +"@media (pointer:coarse){#mobile #dyNgua{--d:48px;--x:241px;--y:148px}}@media (pointer:coarse) and (orientation:portrait){#mobile #dyNgua{--x:90px;--y:196px}}html #menuPaneBag #equipmentGrid{grid-template-columns:repeat(7,minmax(0,1fr))!important}@media (max-width:560px){html #menuPaneBag #equipmentGrid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}#dyDoiNgua{display:block}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],c=id&&skillById[id]&&skillById[id].da,day=c&&S.da>=C.daXuyen,t=c?day?"XUYÊN":"ĐÀ "+Math.floor(S.da/10)*10:"";
  uiSet("dyN"+i,t+"|"+day,function(){e.textContent=t;e.className="tmNho dyNho"+(day?" day":"");el("skill"+(i+1)).classList.toggle("dyGoi",!!day)})});
 var n=Math.ceil(conNghi()),g=coNgua();uiSet("dyNut",[g,S.cuoi,n].join(),function(){nut.className="act alt"+(g?" co":"")+(n&&!S.cuoi?" nghi":"");nut.firstChild.src=S.cuoi?I.xuong:I.len;nut.lastChild.textContent=n||""});
 var b=[];if(S.da>=1)b.push("Đà "+Math.floor(S.da/5)*5+(S.da>=C.daXuyen?" · xuyên hàng":""));if(player.shieldHp>0)b.push("🛡 "+Math.ceil(player.shieldTimer)+"s");if(S.co)b.push("🚩 "+Math.ceil(S.co.het-S.gio)+"s"+(ganCo()?"":" (xa cờ)"));if(g&&n&&!S.cuoi)b.push("🐎 "+n+"s");
 uiSet("dyKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong)};

// ----- 13. Auto: tự cưỡi, chờ đủ Đà rồi mới đâm, tự xuống khi leo tầng -----
["dyTK","dyNg","dyCho"].forEach(function(k){if(farmPrefs[k]===undefined)farmPrefs[k]=true});
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 function dong(t,s,k,id){return farmRow(t,s,farmToggle(id,function(){return farmPrefs[k]!==false},function(v){farmPrefs[k]=v}))}
 [mk("div","qHead","CHIÊU CỦA DƯƠNG YÊN"),dong("Dùng tuyệt kỹ","Khi gặp boss hoặc đông quái.","dyTK","autoDyTK"),dong("Tự lên ngựa","Ngã hoặc xuống thang thì tự cưỡi lại khi gọi được ngựa.","dyNg","autoDyNg"),dong("Chờ đủ Đà","Từ 60 Đà trở lên mới dùng chiêu tiêu Đà.","dyCho","autoDyCho")].forEach(function(e){p.insertBefore(e,n)})};
function raO(id,f){var i=skillSlots.indexOf(id);if(i<0||!skillReady(id))return false;if(f)player.face=f;return castSkill(i)}
BUFF_TRUOC=[{id:"dyKy",tam:200,con:function(){return !!S.co}},{id:"dyTran",con:khienCon}];
autoSelfSkill=function(){
 var hp=player.hp/player.maxHp,t=autoTarget,x=giua(),dich=t&&t.kind!=="loot"&&Math.abs(t.ref.x+t.ref.w/2-x)<420&&Math.abs(t.ref.y+t.ref.h-chan())<160;
 if(S.a&&S.a.giu)return true;
 if(player.climbing||t&&t.kind==="bia")return false; // đang bóc bùa ở bia thì đứng yên
 if(farmPrefs.dyNg!==false&&!S.cuoi&&!S.thang&&player.ground&&autoNav.up===undefined&&coNgua()&&conNghi()<=0&&!(pb&&(pbDeDoa()||dtTrongLua(x,4)))&&lenXuong(1))return true;
 if(!player.ground||!dich)return false;var g=gan(170,85),to=lonBoss(t)&&Math.abs(t.ref.x+t.ref.w/2-x)<240;
 if((g.length>=2||to)&&hp<.85&&!(player.shieldHp>0)&&raO("dyTran"))return true;
 if((g.length>=2||to)&&!S.co&&raO("dyKy"))return true;
 return false};
autoCastSkill=function(t,dx,dy){
 if(S.a&&S.a.giu||pb&&(pbDeDoa()||dtTrongLua(giua(),4)))return false;
 var a=Math.abs(dx),b=Math.abs(dy),d=dx<0?-1:1,x=giua(),to=lonBoss(t)||t.ref.elite||t.ref.anTu,ds=gan(640,82);if(b>110)return false;
 function n(r,f){return ds.filter(function(q){var e=(q.x-x)*(f||1);return f?e>-20&&e<r:Math.abs(e)<r}).length}
 var g=n(300,-d)>n(300,d)&&!to?-d:d,m=to?d:g,du=S.da>=C.daXuyen||farmPrefs.dyCho===false,an=!(pb&&dtTrongLua(x+dx,10));
 if(farmPrefs.dyTK!==false){if((to&&a<290||n(300,g)>=4)&&du&&raO("dyPhuong",m))return true;if((to&&a<380||n(380)>=5)&&raO("dyKyBinh",m))return true;if((to&&a<200||n(210,g)>=4)&&raO("dyThat",m))return true}
 if(du){if((n(280,g)>=2||to&&a<280)&&an&&raO("dyTram",m))return true;if((n(240,g)>=2||to&&a<240)&&raO("dyLoan",m))return true;if((n(320,g)>=1||to&&a<320)&&raO("dyTruc",m))return true}
 if(n(310,m)>=(du?3:1)&&an&&raO("dyDap",m))return true;
 if((n(150)>=2||to&&a<170)&&raO("dyGiam",m))return true;
 if((n(190,g)>=2||a<185)&&raO("dyKhieu",m))return true;
 if(a<225&&raO("dyHoi",m))return true;
 if(!(rank("dyLoan")||rank("dyTram"))&&S.da>=30&&a<180&&raO("dyTruc",m))return true; // cấp thấp chưa có chiêu khác thì không chờ lâu
 return false};
var _buocAuto=autoCombatStep;autoCombatStep=function(dt){if(S.a&&S.a.giu)return 0;var c=player.skillCast,t=autoTarget;if(!c||!NHAM[c.id]||!t||t.kind==="loot"||!(t.ref.hp>0))return _buocAuto(dt);
 var dx=t.ref.x+t.ref.w/2-giua();if(Math.abs(dx)>40)c.face=player.face=dx<0?-1:1;var d=Math.abs(dx)>120&&Math.abs(t.ref.y+t.ref.h-chan())<20?Math.sign(dx):0,f=playerPlatform(),p=f>0&&map().platforms[f];if(p&&(giua()+d*24<p.x||giua()+d*24>p.x+p.w))d=0;return pb?pbTranh(d):xbTranh(ndTranh(d))};

// ----- 14. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=6;return r};
mdTenHien=function(){return tenNV||"Dương Yên"};
mdTenNgau=function(){var h1=["Dương","Mã","Triệu","Hoa","Mộc","Bạch","Hồng","Phàn"],t=["Yên","Anh","Lan","Vân","Loan","Thư","Ngân","Sương"],r;do r=h1[Math.floor(Math.random()*8)]+" "+t[Math.floor(Math.random()*8)];while(r===el("mdNhap").value);return r};
function loi(s){return s.replace(/Thiếu hiệp|Đại hiệp/g,"Nữ hiệp").replace(/thiếu hiệp|đại hiệp/g,"nữ hiệp").replace(/ngoại hình mới, /g,"").replace(/Du Hiệp/g,DS[0]).replace(/Nghĩa Sĩ/g,DS[1]).replace(/Kiếm Khách/g,DS[2]).replace(/Kiếm Thánh/g,DS[6])}
function loiNang(s){return s.replace(/Đẹp trai ghê/g,"Oai ghê").replace(/Đường kiếm/g,"Đường thương").replace(/Chàng/g,"Tỷ tỷ").replace(/chàng/g,"tỷ tỷ").replace(/Thiếp/g,"Muội").replace(/thiếp/g,"muội")}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=DS[a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){_goi(s.replace("để chém liên tục","để đâm liên tục"),n,b)};
mdDatTen=function(){if(!tenNV)tenNV="Dương Yên";mdMoTen("Tên thật của nàng là gì?",function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=["dyTruc","dyKhieu","dyHoi","dyPhuong"];
window.DY_THU={S:S,C:C,ngua:NGUA,tao:taoNgua,len:lenXuong,lenNgay:lenNgay,xuong:xuong,moO:moO,coNgua:coNgua,doiNgua:doiNgua,veNgua:veNgua,sangNgua:function(){return co(ANH.ngua)},da:themDa};
})()}
// =====================================================================
// DƯƠNG YÊN, CỐT TRUYỆN (v6.45): lời riêng, bắt Hoàng Phiêu, chuỗi Cái tên khắc sai, trailer, trận mở màn
// =====================================================================
if(DYE){(function(){
var LB="npc_luu_ba",TP="npc_tran_phong",DN="npc_dn_trinh_sat",TL="npc_tran_liet",HN="npc_hoa_nuong",HP="npc_hp_trinh_sat",TD="npc_qd_trinh_sat",TU="npc_tu_ung",HC="npc_xb_hoang_cai",MT="npc_ma_thiet",LA="npc_luc_an",Q=questById,S=window.DY_THU.S;

// ----- 1. Người nói -----
NPC_ANH.dy={img:newImg(DYA.i.mat),m:[[0,0,128,305]]};
NPC_ANH.ky={img:newImg(DYA.ky.u),m:[[0,0,DYA.ky.w,DYA.ky.h]]};
var _ten=truyenTen;truyenTen=function(ai){return ai==="dy"?mdTenHien():ai==="ky"?"Dương Kỳ":_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};

// ----- 2. Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung -----
var R={
 khoi_hanh:{done:"Nữ hiệp tỉnh rồi à? Lúc lão vớt lên, nữ hiệp nắm chặt mảnh vải có dấu đầu hổ này, tay kia không chịu buông cây thương. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",sau:[[LB,"Lão gọi nữ hiệp là gì đây?"],["dy","Dương Kỳ. Lính thương kỵ, họ Dương."],["mun","Mun ngửi thử nào… Lạ ghê. Tên này không phải mùi của cô."]]},
 luyen_vo:{done:"Thương pháp nhà họ Dương, ta từng thấy một lần ở Lạc Dương. Người đánh hôm ấy cũng xưng là Dương Kỳ. Thôi, trinh sát ở Đào Nguyên đang cần người như ngươi.",sau:[["dy","Họ Dương dạy thương cho con trai. Ta học lỏm qua khe cửa."]]},
 don_duong:{them:[["dy","Có hàng có lối thì càng dễ đâm. Ta quen đánh với quân thật rồi."]]},
 the_tre:{them:[["dy","Kẻ trốn quân? Ta đâu có trốn. Ta còn đi lính thay cho người khác nữa kìa."]]},
 giu_cong:{xong:[[TP,"Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình ngươi."],["dy","Chúng gọi tên ta. Mà không phải Dương Kỳ. Ta nghe không rõ."],["mun","Mun ngửi lại rồi… Không thấy mùi người. Chỉ thấy mùi sắt với mùi cỏ ngựa."]]},
 du_hiep:{moi:[[LB,"Cả làng hỏi lão nhặt ai về. Lão bảo: một người lính tên Dương Kỳ. Họ bảo tên con trai mà. Đi đi, để họ có cái tên khác mà gọi."]],xong:[[LB,"Nghe không? Nghĩa Nữ, cả làng gọi thế đấy! Nữ hiệp muốn biết mình ngã ở đâu thì tới Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."],["dy","Nghĩa Nữ. Lần đầu có người gọi ta mà không phải gọi tên anh ta."]]},
 son_tac:{them:[["dy","Ngựa thì chúng giữ, xác thì chúng mang đi. Quân nào lại thiếu người tới mức ấy?"]]},
 lenh_bai:{sau:[["dy","Khắc tên lên lệnh bài thì ai cầm cũng thành người ấy. Ta biết chuyện đó hơn ai hết."]]},
 xe_thuoc:{done:"Xe tới nơi rồi, cảm ơn nữ hiệp. Đưa tay đây ta xem mạch cho. …Ừm. Tay cầm thương mà lạnh quá. Thuốc này nữ hiệp không cần uống đâu. Không, không có gì.",sau:[["dy","Anh ta cũng hay nói “không có gì” như thế, mỗi lần trở trời đau chân."]]},
 a_tu:{them:[["dy","Hắn viết tên lên tay để khỏi quên. Còn ta viết tên người khác, viết mãi rồi quen."]]},
 nghia_si:{xong:[[TL,"Thương Kỵ! Giờ lính gác đổi phiên đều xưng tên ngươi. Cổng động mở rồi. Lục An ở Bình An Thôn cũng đang tìm ngươi, chuyện gấp."],["dy","Thương kỵ mà không có ngựa. Nghe cũng buồn cười."],[TL,"Ngựa à? Cuối quận có một con ngựa hoang, yên còn trên lưng. Lính ta bắt nửa tháng không được. Ngươi thử xem."]]},
 dep_khan_vang:{sau:[["dy","Đắp mộ rồi mà người vẫn đứng dậy. Lục An, ông có chắc trong mộ ấy đúng là người ghi trên bia không?"]]},
 loi_bia:{them:[["dy","Khắc chữ mới đè lên chữ cũ. Người ta vẫn làm thế với tên người mà."]]},
 hang_o:{sau:[["dy","Giáp rỗng mà vẫn mang tên chủ. Ta thì ngược lại."]]},
 troi_vang:{sau:[["dy","Có. Hắn gọi hai tiếng. Ta biết hắn gọi ta, vì ta lỡ quay đầu lại."]]},
 kiem_khach:{xong:[["boss","Bọn ta mất cả mặt lẫn tên… Sao ngươi có tới hai cái tên?"],["dy","Một cái đi mượn. Ta định mang về trả."],[LB,"Phi Mã Hiệu Úy rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."]]},
 duong_bac:{xong:[[TD,"Người từ dưới đất chui lên, lại còn dắt theo ngựa. Hiếm đấy. Ta là Triệu Dực. Sang Quan Độ đi, ta đang thiếu người gan."],["dy","Ngựa ta không sợ hang. Nó chỉ sợ ta nói dối."]]},
 do_tham:{sau:[["dy","Triệu Dực, trong trại Tào có ai tên Dương Kỳ không?"],[TD,"Tháng trước có người què chống nạng tới hỏi. Mà hắn hỏi tìm một cô gái."],["dy","…Què chân nào?"],[TD,"Chân trái. Ngươi quen à?"]]},
 o_sao:{sau:[["dy","Cả nhà ta chỉ có một chum gạo. Anh ta nhường, bảo người què ăn ít cũng được."]]},
 thu_nha:{xong:[["","Trong bọc có một lá không đề người nhận. Nét chữ to và vụng, như người viết bằng tay trái."],["","“Anh lên tới Quan Độ rồi. Ai cũng nói không có cô gái nào trong quân. Anh hỏi lại từ đầu.”"],["dy","Đồ ngốc. Anh phải hỏi tên anh chứ. Em có dùng tên em đâu."],[TD,"Thư của ai thế?"],["","{ten} gấp lá thư lại làm tư, cất vào túi yên."]]},
 dao_di_dau:{them:[["dy","Phía tây. Anh ta cũng đang đi về phía đó. Đừng nghe tiếng gọi nào nhé, anh."]]},
 dh_do_uy:{xong:[[TD,"Bạch Mã Đô Úy! Cả ba mươi người đều còn đây. Ngươi cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."],["dy","Ba mươi cái tên, ta nhớ đủ. Còn tên ta thì họ gọi sai cả ba mươi."]]},
 tra_no:{loi:[[.3,"lu_bo","Thương nhà họ Dương. Kẻ đâm trúng ta một mũi, ta nhớ. Hắn xưng là Dương Kỳ."],[.31,"dy","Nhớ kỹ nhé. Mũi thứ hai đây."],[.6,"lu_bo","Hôm ấy ngã rồi ngươi còn nói tên thật. Ta nghe thấy. Chỉ mình ta nghe thấy."]],xong:[["","Lữ Bố ngã xuống. Lần này bạn là người đứng lại."],["dy","Hôm ấy ta nói gì? Ta không nhớ. Ta không nhớ mình đã nói gì cả."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]]},
 no_diem:{sau:[["dy","Lúc ngã xuống hắn cười. Ta từng thấy lính già cười như thế, lúc được cho về nhà."]]},
 linh_cua_ai:{them:[["dy","Đánh nhau tới quên mình theo cờ nào. Hồi đi lính, ta sợ nhất chuyện ấy."]]},
 phi_tuong:{them:[["dy","Ta sẽ nhắn. Còn cái tên ông nghe hôm ấy, ông giữ giúp ta. Sẽ có lúc ta phải hỏi."]]},
 dh_tuong_quan:{xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],["dy","Có tên để trả lại là quý lắm, Nhan tướng quân."],[TD,"Ba quân đang hô tên ngươi đấy, Hồng Anh Tướng! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ ngươi ở thôn."]]},
 bia_tay_thanh:{done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Ta dò từ trên xuống. Có một dòng ghi rõ cả binh chủng. Nữ hiệp tự xem đi."},
 ky_lan_khoc:{them:[["dy","Đừng cúi đầu với ta. Nếu cần thì cúi với anh ta kìa. Tên anh ấy ở trên bia."]]},
 kho_nhuc_ke:{moi:[[HC,"Lão chịu đòn trước ba quân để Tào Tháo tin lão hàng thật. Giờ cần người đánh thốc vào trại cho giống loạn. Hạ 40 thủy quân Tào giúp lão."]],sau:[["dy","Lão tướng quân, nếu anh trai chết vì đi tìm mình thì mình phải làm gì?"],[HC,"Sống cho ra sống. Rồi giữ lấy tên người ta cho tử tế."]]},
 chat_xich:{done:"Đường thương khá lắm! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém."},
 dong_phong:{sau:[["dy","Cháy xong rồi thì sao? Ta muốn trả lại cái tên này. Mà trả rồi, ta còn là ai?"],[HC,"Thì là ngươi. Ngươi tên gì?"],["","{ten} mở miệng, rồi im. Ở đây không ai biết tên thật của nàng."]]},
 thuyen_khong_lai:{them:[["dy","Mái chèo cũng khắc tên. Người ta sợ bị quên tới vậy sao."]]},
 van_nguoi:{them:[["chu_du","Còn một dòng trống. Cô nương muốn ghi tên ai?"],["dy","Dương Kỳ. …Khoan. Để trống đi. Ta chưa chắc."]]},
 dh_dai_tuong:{loi2:"Ngươi mang tên người khác mà cũng đòi hạ ta? Người dưới lăng gọi, là gọi tên thật đấy.",xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy. Hỏi lão xem, đêm ấy ai gọi mà ngươi tỉnh."],["","Người giữ cửa lăng. Bạn nhớ tới một ông lão đêm nào cũng thắp đèn."],[HC,"Dương Môn Nữ Tướng, cửa Tần Lăng mở rồi! Nhưng ngươi về thôn trước đi. Lão thấy mặt ngươi trắng bệch."]]},
 loi_luu_ba:{done:"Sái Mạo nói với nữ hiệp rồi à. Ngồi xuống đây. Lão giấu chuyện này, vì có người xin lão giấu."},
 cua_lang:{loi:[[.3,"thong_soai","Kẻ trốn quân. Ta đợi ngươi lâu rồi. Khoan… Ngươi còn tên?"],[.31,"dy","Còn. Dương Yên. Lần này ta nói cho cả lăng nghe."],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]]},
 giu_den:{xong:[[TP,"Giữ được rồi! Ba mươi năm nay ta chưa đánh trận nào đáng như trận này."],["mun","Mun cũng cào được một tên! Cào vào ủng thôi, nhưng mà cào rồi."],["dy","Đèn này anh ta thắp. Ai muốn tắt thì bước qua cây thương này đã."],[LB,"Đèn còn. Lửa nhỏ hơn trước, mà vẫn còn. Đi thôi, phải cắt từ gốc."]]},
 song_ngung:{xong:[["hoa_hau","Ta… không phải chèo nữa à? Được. Vậy ta ngủ đây."],[HC,"Sông chảy xuôi rồi! Nghe nói ngươi tên Yên à? Tên hay thế mà giấu lão!"]]},
 tien_nguoi:{them:[["dy","Lão Hoàng, dòng để trống hôm nọ, gạch đi giúp ta. Anh ta còn sống."]]},
 dh_kiem_thanh:{loi:[[.33,"thuy_hoang","Trẫm gọi Dương Kỳ, sao kẻ tới lại là ngươi?"],[.34,"dy","Anh ta què, không đi được. Ta đi thay. Ta quen rồi."],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["","Bạn đọc cái tên cuối cùng: Doanh Chính. Ngọn đèn cuối trong lăng tắt."],["thuy_hoang","…Mẹ gọi. Trẫm về."],[LB,"Thương Thần. Thiên hạ gọi nữ hiệp như thế đấy. Về thôn đi, có người đang chờ."]]},
 binh_an:{done:"Nữ hiệp về đúng lúc lắm. Đèn sắp cạn dầu rồi. Lão không châm thêm nữa. Lại đây ngồi với lão."}
};
Object.keys(R).forEach(function(id){var q=Q[id],r=R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them);if(r.loi2&&q.loi&&q.loi[1])q.loi[1]=[q.loi[1][0],q.loi[1][1],r.loi2]});
Q.chat_xich.ask=Q.chat_xich.ask.replace("chém đứt","đâm gãy");Q.chat_xich.moi.forEach(function(l){l[1]=l[1].replace("chém đứt","đâm gãy")});Q.chat_xich.desc=Q.chat_xich.desc.replace("Chém đứt","Đâm gãy");
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});if(ok&&id==="dy_ngua")nhanNgua();return ok};

// ----- 3. Bắt Hoàng Phiêu (nối sau nhiệm vụ danh hiệu Lv20) và chuỗi Cái tên khắc sai: tự nhận, tự xong -----
var NG={id:"npc_ngua_hoang",name:"Ngựa hoang",x:1960,face:-1,radius:0,sprite:"ngua",dialog:{start:[{node:"a"}],nodes:{a:{text:"Con ngựa nhìn bạn, tai vểnh lên.",options:[]}}}},ng={di:0,tx:0,t:0,cho:0};
var NGQ={id:"dy_ngua",type:"side",chuoi:"Con ngựa của anh",name:"Ngựa hoang cuối quận",giver:TL,after:["nghia_si"],lv:20,share:.6,gold:600,stones:6,tuTra:true,
 desc:"Một con ngựa còn yên cứ quanh quẩn ở cuối Trác Quận. Đuổi kịp nó ba lần. Bắt được thì mở ô Thú cưỡi và nhánh Chiến Mã.",
 moi:[["dy","Yên da bò, khâu chỉ đỏ… Đó là Hoàng Phiêu, ngựa của anh ta!"],["dy","Ở Lạc Dương ta lạc mất nó. Đứng lại, Hoàng Phiêu!"]],
 xong:[["dy","Phải rồi. Mày biết ngay từ đầu. Mày chỉ không chịu chở người nói dối."],["","Hoàng Phiêu cúi đầu, dụi mũi vào vai {ten}. Bạn có ngựa cưỡi: bấm nút yên ngựa hoặc phím G để lên, xuống."]],
 goals:[{k:"talk",map:1,npc:NG.id,n:3,label:"Đuổi kịp con ngựa hoang ở cuối Trác Quận"}]};
var NOI=[[["","Con ngựa nghe hai tiếng “Dương Kỳ” thì giật mình, bỏ chạy."],["dy","Là Dương Kỳ đây! Mày không nhận ra à?"]],[["","Nó dừng lại nhìn bạn, rồi lại chạy."],["dy","Áo giáp này, cây thương này, đúng của Dương Kỳ rồi mà. Sao mày vẫn chạy?"]],[["dy","…Được rồi. Không phải Dương Kỳ. Ta là Dương Yên."],["","Con ngựa đứng lại."]]];
function nhanNgua(){if(!equipment.mount)equipment.mount=window.DY_THU.tao(0);refreshVitals();updateCharacterUI();saveCharacter();renderInventory();showToast("Nhận Hoàng Phiêu · Mở ô Thú cưỡi và nhánh Chiến Mã");if(!pb&&currentMap===1&&player.ground&&!player.climbing)window.DY_THU.lenNgay()}
function nguaHien(){var l=maps[1].npcs,i=l.indexOf(NG),c=questStatus("dy_ngua")==="active";if(c&&i<0){NG.x=1960;ng.di=0;l.push(NG)}else if(!c&&i>=0)l.splice(i,1);return c}
function nguaTick(dt){
 if(!nguaHien()||currentMap!==1||pb||bmHt||player.dead||dialogOpen)return;ng.t+=dt;if(ng.cho>0)ng.cho-=dt;
 if(ng.di){NG.x+=ng.di*430*dt;NG.face=ng.di;if((ng.tx-NG.x)*ng.di<=0){ng.di=0;NG.face=-NG.face}return}
 var d=NG.x-player.x-player.w/2;if(Math.abs(d)<300)NG.face=d>0?-1:1;if(Math.abs(d)>105||ng.cho>0||player.y+player.h<400)return;
 var c=questState.dy_ngua.c[0];NOI[Math.min(2,c)].forEach(function(l){truyenNoi(l[0],l[1])});playSfx("jump");
 if(c<2){var D=d>0?1:-1;if(NG.x+D*480>map().width-90||NG.x-(-D)*480<90)D=-D;ng.di=D;ng.tx=kepX(NG.x+D*(D===(d>0?1:-1)?480:680));ng.cho=2}
 questAdvance(NGQ,0,1)}
function kepX(x){return Math.max(90,Math.min(maps[1].width-90,x))}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){_uss(dt);nguaTick(dt)};
var _veN=veNpcAnh;veNpcAnh=function(n,x,base){if(n!==NG)return _veN(n,x,base);if(!window.DY_THU.sangNgua())return true;var k=92/300;ctx.save();ctx.translate(x,base+1);ctx.scale((NG.face||1)*k,k);window.DY_THU.veNgua(ctx,"n0"+(ng.di?"p"+Math.floor(ng.t*12)%6:ng.t%6<.9?"t1":"t0"));ctx.restore();return true};
var CH=[
 {id:"ten_1",name:"Nét chữ tay trái",giver:TL,sau1:"khong_mau",lv:14,gold:400,stones:3,desc:"Bọn cướp giữ một lá thư chặn của lính trạm. Tìm lại lá thư ấy.",
  moi:[[TL,"Lính trạm bị cướp mất bọc thư. Có lá viết xấu lắm, nét nào cũng ngả sang phải. Ngươi thấy thì mang về."]],xong:[["","“Xin hỏi doanh Trác Quận có ai gặp em gái tôi không. Nó cao, tính ngang, hay cầm thương.”"],["dy","Tay phải chống nạng nên viết bằng tay trái… Anh, sao anh lại rời nhà?"],[TL,"Không ký tên à? Vậy biết trả cho ai."]],goals:[{k:"collect",map:1,who:["*"],chance:.012,n:1,label:"Lá Thư Viết Ngả (từ quái Trác Quận)"}]},
 {id:"ten_2",name:"Túi thư trên yên",giver:HP,sau1:"loi_bia",lv:23,gold:800,stones:4,desc:"Túi yên của Hoàng Phiêu rách một góc, thư rơi trong Hắc Phong Động. Tìm lại lá thư đã rơi.",
  moi:[["dy","Túi yên rách mất một góc. Thư của anh rơi đâu đó trong hang này rồi."]],xong:[["","“Người ta chỉ tôi tới Hắc Phong Động. Đường khó đi quá, tôi thả Hoàng Phiêu ra. Nó tìm em giỏi hơn tôi.”"],["dy","Ra vậy. Mày không lạc. Mày được sai đi tìm ta."],[HP,"Ta nhớ người này. Chống nạng mà đòi vào hang. Ta đuổi về, hắn ngồi khóc ở cửa động tới sáng."]],goals:[{k:"collect",map:2,who:["*"],chance:.01,n:1,label:"Lá Thư Rơi (từ quái Hắc Phong)"}]},
 {id:"ten_3",name:"Hỏi từng doanh trại",giver:TD,sau1:"o_sao",lv:36,gold:2000,stones:5,desc:"Lính Viên giữ một lá thư hỏi thăm em gái, đã qua tay mười hai doanh trại. Lấy lại lá thư ấy.",
  moi:[[TD,"Có lá thư chuyền qua mười hai doanh trại, doanh nào cũng ghi thêm một chữ “không”. Giờ nó nằm bên quân Viên."]],xong:[["","“Em gái tôi đi lính thay tôi. Nó lấy tên tôi, nên xin đừng tìm tên nó. Xin tìm Dương Kỳ.”"],["","Dưới lá thư có mười hai chữ “không”. Chữ thứ mười ba, mực khác: “Lạc Dương, cổng tây.”"],["dy","Cổng tây Lạc Dương… Chỗ ta ngã."],[TD,"Ngã rồi dậy được là tốt. Sao mặt ngươi khó coi thế?"]],goals:[{k:"collect",map:3,who:["*"],chance:.01,n:1,label:"Thư Mười Hai Doanh (từ Viên Quân)"}]},
 {id:"ten_4",name:"Cái tên khắc sai",giver:HC,sau1:"dong_phong",cap:50,lv:52,gold:4000,stones:7,desc:"Một người thợ đá gửi thư theo thuyền Xích Bích, thuyền chìm giữa trận. Vớt lại lá thư cuối cùng.",
  moi:[[HC,"Thuyền chở thư từ Lạc Dương chìm hôm qua. Người đưa thư dặn có một lá gửi thợ khắc bia, gấp lắm. Ngươi vớt giúp lão."]],xong:[["","“Bia khắc sai tên. Xin khắc lại giúp, em gái tôi tên là Yên.”"],["dy","…Anh viết lá này lúc nào?"],[HC,"Mực còn mới. Chừng một tháng thôi."],["dy","Vậy người nằm dưới bia không phải là anh."],["","Gió trên sông lạnh. {ten} nhìn xuống nước, và lần đầu tiên không thấy bóng mình."]],goals:[{k:"collect",map:10,who:["*"],chance:.01,n:1,label:"Thư Gửi Thợ Bia (từ thủy quân Tào)"}]}
];
CH.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:"Cái tên khắc sai",tuTra:true,share:.8,after:[q.sau1].concat(i?[CH[i-1].id]:[])});if(i===1)q.after.push("dy_ngua")});
[NGQ].concat(CH).forEach(function(q){QUESTS.push(q);Q[q.id]=q});
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 var ds=[NGQ].concat(CH);for(var i=0;i<ds.length;i++){var q=ds[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(acceptQuest(q.id))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}}};

// ----- 4. Cảnh truyện -----
var VTR={"1":"@@anh/VTR_duong_yen/1.webp@@","2":"@@anh/VTR_duong_yen/2.webp@@","3":"@@anh/VTR_duong_yen/3.webp@@","4":"@@anh/VTR_duong_yen/4.webp@@","5":"@@anh/VTR_duong_yen/5.webp@@","6":"@@anh/VTR_duong_yen/6.webp@@","lat":"@@anh/VTR_duong_yen/lat.webp@@","ket":"@@anh/VTR_duong_yen/ket.webp@@"},LD=TR_GOC["2"],THON=TR_GOC["3"],LANG_=TR_GOC["7"],DUONG=TR_GOC["8"];
CANH_TRUYEN.bia=[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",LD],["","Những cái tên xếp hàng dài. Tay bạn lần xuống từng dòng."],["","Dòng cuối cùng khắc năm chữ: Dương Kỳ, thương kỵ."],[TU,"Trùng tên với nữ hiệp thôi, phải không? Nữ hiệp đang đứng sờ sờ ở đây mà."],["dy","Ta còn sống. Vậy người nằm đây là anh ta."],["dy","Anh đi tìm em, tìm tới tận chân thành. Anh chết ở đây, còn em thì mang tên anh đi khắp nơi mà không biết."],["","Bạn đặt cây thương xuống trước bia. Hoàng Phiêu hí lên một tiếng, giậm chân, không chịu lại gần."]];
CANH_TRUYEN.lat=[[LB,"Hôm ấy lão không vớt được người. Lão vớt được một cây thương, trên cán khắc hai chữ: Dương Kỳ.",THON],[LB,"Nhà lão có một ngọn đèn. Ai chết trận mà còn người gọi tên, đèn giữ lại được. Lão gọi Dương Kỳ suốt đêm. Gọi tới khản giọng, đèn vẫn tối om."],["dy","Vì anh ta chưa chết."],[LB,"Gần sáng, có người chống nạng đi từ phía thành tới. Hắn quỳ xuống trước đèn, gọi đúng một câu: Dương Yên ơi, về nhà thôi.",VTR.lat],["","Ngọn đèn bừng cháy."],["dy","Vậy người nằm dưới bia… là ta."],[LB,"Phải. Hắn xin lão đừng nói. Hắn sợ nữ hiệp biết mình đã chết thì sẽ đi mất. Rồi hắn quay lại Lạc Dương, đòi thợ khắc lại bia."],["","Mùi người mà Mèo Mun không ngửi thấy. Mạch mà Hoa Nương không bắt được."],[LB,"Người dưới lăng gọi lính theo tên trong sổ quân. Sổ ấy ghi Dương Kỳ. Hắn không gọi được Dương Yên. Chỉ nữ hiệp mới vào đó mà ra được.",LANG_],["dy","Anh ta gọi ta về nhà. Vậy xong việc này, ta phải về."]];
CANH_TRUYEN.be=[[MT,"Một búa thôi. Lùi lại!",LANG_],["","Hổ đồng vỡ làm trăm mảnh. Dưới lòng đất, tám nghìn bộ giáp cùng thở ra một hơi."],["thong_soai","Không còn ai ra lệnh cho ta nữa. Vậy ta tự chọn. Ta đi theo ngươi."],["dy","Đi theo thì được. Nhưng trước tiên, ông phải có một cái tên của riêng ông đã."]];
CANH_TRUYEN.ket=[[LB,"Dầu cạn rồi. Lão không châm thêm nữa đâu.",THON],["","Ngọn đèn nhỏ dần, rồi tắt. Cả thôn nín thở nhìn bạn."],["mun","Mun ngửi lại nào… Ơ. Có mùi người! Lần này tên với mùi khớp nhau rồi."],["","Ngoài cổng có tiếng nạng gõ trên đá, từng nhịp một. Hoàng Phiêu hí vang, chạy ra trước cả bạn.",DUONG],["ky","Thợ đá không chịu khắc lại. Họ bảo phải thấy người mới tin. Thế là anh về đây."],["dy","Anh. Em lấy tên anh mà chưa xin phép."],["ky","Ừ. Trả đây."],["","Dương Kỳ ngồi xuống ghế, đặt cây thương ngang gối, đục từng nét của hai chữ cũ trên cán. Rồi khắc lại, chậm và vụng, bằng tay trái.",VTR.ket],["dy","Chữ anh xấu quá."],["ky","Xấu cũng là tên em."],["","Trên cán thương giờ có hai chữ mới: Dương Yên."],[LB,"Loạn thế chưa hết đâu. Nhưng sáng mai, hai anh em vào ăn bát cháo đã rồi hẵng đi."]];
CANH_TRUYEN.gap1=[CANH_TRUYEN.gap1[0],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["dy","Họ gọi sai tên ta. Trả lời cũng không sao."],["co_gai","Sai tên à? Vậy thì ngươi may đấy."],["","Cô gái đeo chuông bạc dán xong lá bùa, quay lại cười rồi biến mất trong sương."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]];
CANH_TRUYEN.gap2=CANH_TRUYEN.gap2.concat([["dy","Người đứng sau lưng ta là ai?"],["co_gai","Một cô gái cầm thương. Giống ngươi lắm. Nàng ấy bảo: đừng quên tên."]]);

// ----- 5. Trailer: sáu tranh. Không để lộ cái chết -----
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=VTR[i];
var _st=document.createElement("style");_st.textContent="@media (orientation:landscape){#mdLogo{left:24%;top:24%;width:min(460px,34vw)}}@media (orientation:portrait){#mdLogo{top:20%;width:min(440px,70vw)}}";document.head.appendChild(_st); // logo nằm ở khoảng trời đêm
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;[
 ["Lệnh gọi lính ghi tên anh ta. Chân anh không đi được nữa. Đêm ấy, ta cắt tóc.",[.52,.45,1.18],[.5,.5,1.02],[.56,.4],"bui"],
 ["Ta lấy thương của anh, giáp của anh, và cả cái tên. Đi trước khi trời sáng.",[.5,.5,1.03],[.62,.45,1.16],[.68,.45],"vang"],
 ["Trong quân, ai cũng gọi ta là Dương Kỳ. Gọi mãi, ta cũng quen quay đầu lại.",[.4,.5,1.14],[.56,.48,1.04],[.62,.45],"mua"],
 ["Lạc Dương cháy. Đội ngựa tan hết. Trước cổng thành chỉ còn ta và Lữ Bố.",[.5,.5,1.03],[.62,.42,1.16],[.7,.45],"lua"],
 ["Thương nhà họ Dương có một thế chưa ai thấy hai lần. Ta đã đâm thế ấy.",[.42,.45,1.16],[.52,.5,1.02],[.4,.45],"lua"],
 ["Ta tỉnh dậy ở Bình An Thôn. Có người hỏi tên. Ta đáp: Dương Kỳ.",[.62,.5,1.12],[.5,.5,1],[.66,.5],"bui"]
].forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){mdPhu(g,w,h,"#1a1210")}})});

// ----- 6. Trận mở màn ở cổng tây Lạc Dương -----
var _vao=mdTranVao;mdTranVao=function(){_vao();showBossNotice("LẠC DƯƠNG · GIỮ CỔNG TÂY CHO ĐỘI NGỰA RÚT")};
var _tick=mdTranTick;mdTranTick=function(dt){var b=pb.buoc;_tick(dt);if(pb&&b===4&&pb.buoc===5)mdGoi("Lữ Bố: “Thương khá lắm. Ngươi tên gì?”")};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10;trChu("Dân Bình An Thôn vớt được một nữ tướng bên bờ sông: công lực mất hết, tay vẫn nắm cây thương. Trên cán khắc hai chữ Dương Kỳ. Ai hỏi, "+mdTenHien()+" đều đáp đó là tên mình.")};
window.DY_THU.CH=CH;window.DY_THU.NG=NG;window.DY_THU.ng=ng;
})()}
/*DUONG_YEN_HET*/
