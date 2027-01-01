// =====================================================================
// GÓI v5.95 — ÂM THANH VÀ NHẠC NỀN
// Mọi tiếng đều được tính ra bằng code trên máy người chơi (không nhúng file âm thanh nào).
// Nhạc soạn bằng số nốt kiểu giản phổ, chơi bằng đàn tranh, tỳ bà, sáo, nhị, trống, chiêng tổng hợp.
// =====================================================================
var AM_KEY="tamquoc_am_thanh",AM_SR=32000;
var amTuy={bat:true,nhac:.6,hieu:.8,canh:.5},AM_MUC=[["nhac","Nhạc nền"],["hieu","Hiệu ứng","Đòn đánh, kỹ năng, nhặt đồ, nút bấm."],["canh","Tiếng môi trường","Gió, chim, dế, lửa, nước nhỏ giọt."]];
var am={mau:{},hieu:{},viec:[],hen:null,bai:null,cu:[],canh:null,thu:null,danh:-99,duck:0,cuoi:{},so:0,chet:false,chon:0,mo:false};
function amDoc(){try{var d=JSON.parse(localStorage.getItem(AM_KEY)||"{}");for(var k in amTuy)if(typeof d[k]===typeof amTuy[k])amTuy[k]=k==="bat"?d[k]:Math.max(0,Math.min(1,d[k]))}catch(e){hlLog("đọc thiết lập âm thanh",e)}soundEnabled=amTuy.bat}
function amLuu(){try{localStorage.setItem(AM_KEY,JSON.stringify(amTuy))}catch(e){hlLog("lưu thiết lập âm thanh",e)}}

// ----- 1. Dụng cụ tạo tiếng: mọi hàm trả về Float32Array -----
function amMang(dai,f){var n=Math.max(1,Math.round(dai*AM_SR)),a=new Float32Array(n);for(var i=0;i<n;i++)a[i]=f(i/AM_SR,i);return a}
function amOn(){return Math.random()*2-1}
// Lọc ồn quanh tần số f(t); kieu 0 thông thấp, 1 thông dải
function amLoc(dai,f,q,kieu,bien){
 var lo=0,ba=0,k=1/q;return amMang(dai,function(t){
  var g=2*Math.sin(Math.PI*Math.min(.16,f(t)/AM_SR));lo+=g*ba;var hi=amOn()-lo-k*ba;ba+=g*hi;return (kieu?ba:lo)*bien(t)})
}
// Sin trượt từ f0 về f1 với tốc độ v, tắt dần theo tat
function amTruot(dai,f0,f1,v,tat){var p=0;return amMang(dai,function(t){p+=6.2832*(f1+(f0-f1)*Math.exp(-t*v))/AM_SR;return Math.sin(p)*Math.exp(-t*tat)*Math.min(1,t*600)})}
function amKim(dai,ds,tat){return amMang(dai,function(t){var s=0;for(var i=0;i<ds.length;i++)s+=Math.sin(6.2832*ds[i]*t+i)*Math.exp(-t*tat*(1+i*.35))/(1+i*.4);return s*Math.min(1,t*900)})}
function amTron(ds){ // [[mảng, độ lớn, trễ giây], ...]
 var n=0;ds.forEach(function(d){n=Math.max(n,d[0].length+Math.round((d[2]||0)*AM_SR))});
 var r=new Float32Array(n);ds.forEach(function(d){var o=Math.round((d[2]||0)*AM_SR);for(var i=0;i<d[0].length;i++)r[i+o]+=d[0][i]*d[1]});return r;
}
function amChuan(a,dinh){var m=1e-6,i,n=a.length,v=Math.min(200,n);for(i=0;i<n;i++)m=Math.max(m,Math.abs(a[i]));m=dinh/m;for(i=0;i<n;i++)a[i]*=m;for(i=0;i<v;i++)a[n-1-i]*=i/v;return a}
function amDem(a){var b=am.ac.createBuffer(1,a.length,AM_SR);b.getChannelData(0).set(a);return b}
function amHz(n){return 440*Math.pow(2,(n-69)/12)}
// Dây gảy Karplus–Strong. sang: độ sáng 0–1, giu: số giây ngân
function amDay(n,dai,sang,giu,vi){
 var f=amHz(n),ky=AM_SR/f,s=.5-.42*sang,N=Math.floor(ky-s-.1),le=ky-s-N,c=(1-le)/(1+le),r=Math.pow(.001,1/(f*giu)),v=new Float32Array(N),i,x=0;
 for(i=0;i<N;i++){x+=(amOn()-x)*(.35+.6*sang);v[i]=x}
 var g=v.slice(),k=Math.max(1,Math.round(N*vi));for(i=0;i<N;i++)v[i]=g[i]-g[(i+k)%N];
 var tb=0;for(i=0;i<N;i++)tb+=v[i]/N;for(i=0;i<N;i++)v[i]-=tb;
 var p=0,cu=0,ax=0,ay=0;return amMang(dai,function(){
  var o=v[p],l=r*((1-s)*o+s*cu);cu=o;var y=c*l+ax-c*ay;ax=l;ay=y;v[p]=y;p=(p+1)%N;return o});
}
// Tiếng ngân dài: đúng một giây, tần số làm tròn Hz và rung 5 lần/giây nên lặp lại không có tiếng tách
function amNgan(n,ho,rung,on){
 var f=Math.round(amHz(n)),M=ho.length;while(M>1&&f*M>AM_SR*.45)M--;
 var hoi=null;if(on){hoi=amLoc(1.25,function(){return f*2},1.2,1,function(){return 1});var q=Math.round(.25*AM_SR);for(var j=0;j<q;j++)hoi[j]=hoi[j]*(j/q)+hoi[j+AM_SR]*(1-j/q)}
 return amMang(1,function(t,i){
  var w=Math.sin(31.416*t),ph=6.2832*f*t-rung*f/5*Math.cos(31.416*t),s=0;for(var k=0;k<M;k++)s+=ho[k]*Math.sin((k+1)*ph);
  return s*(1+.08*w)+(hoi?hoi[i]*on:0)});
}

// ----- 2. Nhạc cụ. to: độ lớn, buoc: số nửa cung dùng chung một mẫu, vao/ra: giây -----
var NHAC_CU={
 tranh:{to:.5,vang:.35,buoc:3,tao:function(n){return amDay(n,2.4,.55,2.6-(n-50)*.025,.17)}},
 tyba:{to:.46,vang:.22,buoc:3,tao:function(n){return amDay(n,1.3,.85,1.15,.09)}},
 tram:{to:.48,vang:.1,buoc:3,tao:function(n){return amTron([[amDay(n,1.8,.2,2,.3),.8],[amTruot(1.8,amHz(n)*1.02,amHz(n),30,2.4),.7]])}},
 sao:{to:.27,vang:.45,buoc:3,ngan:1,vao:.05,ra:.13,tao:function(n){return amNgan(n,[1,.42,.2,.08,.05,.02],.006,.16)}},
 tieu:{to:.33,vang:.6,buoc:3,ngan:1,vao:.12,ra:.3,tao:function(n){return amNgan(n,[1,.16,.09,.02],.005,.22)}},
 nhi:{to:.21,vang:.35,buoc:3,ngan:1,vao:.07,ra:.12,tao:function(n){var f=amHz(n),h=[];for(var k=1;k<=14;k++){var x=k*f;h.push((1/k)*(.35+1.3*Math.exp(-Math.pow((x-900)/420,2))+.9*Math.exp(-Math.pow((x-2300)/600,2))))}return amNgan(n,h,.0075,.02)}},
 nen:{to:.15,vang:.5,buoc:4,ngan:1,vao:.7,ra:1.1,tao:function(n){var a=amNgan(n,[1,.5,.28,.16,.1,.05],.002,.03),b=amNgan(n+.12,[1,.4,.2,.1],.002,0);return amTron([[a,.6],[b,.5]])}},
 chuong:{to:.3,vang:.6,buoc:5,tao:function(n){var f=amHz(n);return amKim(3,[f,f*2.01,f*2.74,f*4.07,f*5.4],1.5)}}
};
var TRONG_MAU={
 D:[.6,function(){return amTron([[amTruot(.9,118,54,26,5.5),1],[amTruot(.3,240,130,40,20),.35],[amLoc(.08,function(){return 1400},.8,0,function(t){return Math.exp(-t*60)}),.7]])}],
 d:[.42,function(){return amTron([[amTruot(.5,150,84,30,9),1],[amLoc(.05,function(){return 2000},.8,0,function(t){return Math.exp(-t*90)}),.5]])}],
 t:[.3,function(){return amKim(.12,[1150,1840,2650],42)}],
 r:[.3,function(){return amTron([[amLoc(.14,function(){return 2600},1.1,1,function(t){return Math.exp(-t*38)}),1],[amTruot(.12,330,210,40,34),.6]])}],
 c:[.26,function(){return amLoc(.9,function(){return 4900},.7,1,function(t){return Math.exp(-t*6)})}],
 G:[.55,function(){return amMang(3.4,function(t){var s=0,ds=[98,147.4,196.8,262,331,417,524];for(var i=0;i<7;i++)s+=Math.sin(6.2832*ds[i]*t*(1-.012*Math.exp(-t*3))+i*1.7)*Math.exp(-t*(.9+i*.22))*(i?Math.min(1,t*(5-i*.4)):1)/(1+i*.3);return s*Math.min(1,t*400)})}],
 b:[.3,function(){return amKim(2.6,[523,1052,1435,2130],1.7)}]
};
function amO(nc,n){var c=NHAC_CU[nc];return c?Math.round(n/c.buoc)*c.buoc:0} // nốt gốc của mẫu dùng chung
function amMauNhac(nc,n){var v=["nhac",nc,amO(nc,n)];if(!amSan(v))amNap(v,amTinh(v));return amSan(v)}
// Yêu cầu v: ["nhac",nhạc cụ,nốt gốc] · ["hieu",tên tiếng] · ["canh",tên]. amTinh chạy được cả ở luồng riêng lẫn luồng chính nên không đụng tới am hay màn hình.
function amTinh(v){
 if(v[0]==="nhac"){var c=NHAC_CU[v[1]];return [amChuan(c?c.tao(v[2]):TRONG_MAU[v[1]][1](),.8)]}
 if(v[0]==="canh"){var a=CANH_MAU[v[1]](),n=AM_SR*.8|0,L=a.length-n,i;for(i=0;i<n;i++)a[i]=a[i]*(i/n)+a[L+i]*(1-i/n);a=amChuan(a.slice(0,L),.5);for(i=0;i<200;i++)a[L-1-i]=a[L-201];return [a]} // nối đuôi vào đầu để lặp êm
 var h=HIEU_AM[v[1]],r=[];for(var j=0;j<(h[4]||1);j++)r.push(amChuan(h[3](j),.85));return r;
}
function amSan(v){return v[0]==="hieu"?am.hieu[v[1]]:am.mau[v[0]==="canh"?"canh_"+v[1]:v[1]+v[2]]}
function amNap(v,ds){var b=ds.map(amDem);if(v[0]==="hieu")am.hieu[v[1]]=b;else if(v[0]==="canh")am.mau["canh_"+v[1]]=b[0];else am.mau[v[1]+v[2]]={b:b[0],g:v[2]}}
var amTho=null,amDang=[],amThemDs=[];
function amThem(f){amThemDs.push(f);f(HIEU_AM)} // tiếng riêng của từng nhân vật; f phải tự đủ, chỉ dùng các hàm tạo tiếng chung
function amMa(o){return typeof o==="function"?String(o):Array.isArray(o)?"["+o.map(amMa).join(",")+"]":o&&typeof o==="object"?"{"+Object.keys(o).map(function(k){return JSON.stringify(k)+":"+amMa(o[k])}).join(",")+"}":String(JSON.stringify(o))}
function amMoTho(){
 try{
  var ma="var AM_SR="+AM_SR+";"+[amMang,amOn,amLoc,amTruot,amKim,amTron,amChuan,amHz,amDay,amNgan,amGiam,amGo,amKeng,amGay,amTinh].map(String).join("\n")+"\nvar NHAC_CU="+amMa(NHAC_CU)+",TRONG_MAU="+amMa(TRONG_MAU)+",CANH_MAU="+amMa(CANH_MAU)+",HIEU_AM="+amMa(AM_GOC)+";"+amThemDs.map(function(f){return "("+f+")(HIEU_AM);"}).join("")+"onmessage=function(e){var d=amTinh(e.data);postMessage(d,d.map(function(a){return a.buffer}))}";
  amTho=new Worker(URL.createObjectURL(new Blob([ma],{type:"text/javascript"})));
  amTho.onmessage=function(e){var q=amDang.shift();if(!q)return;try{amNap(q.v,e.data);if(q.xong)q.xong();amGui()}catch(x){amHong(x)}};
  amTho.onerror=function(e){if(e.preventDefault)e.preventDefault();amTho=false;am.viec=amDang.concat(am.viec);amDang=[]}; // không có luồng riêng thì quay về chia nhỏ ở luồng chính
 }catch(e){amTho=false}
}
function amGui(){while(amTho&&am.viec.length&&amDang.length<2){var q=am.viec.shift();if(q.dk&&!q.dk())continue;if(amSan(q.v)){if(q.xong)q.xong();continue}amDang.push(q);amTho.postMessage(q.v)}}
function amXin(v,dau,dk,xong){if(amSan(v)){if(xong)xong();return}am.viec[dau?"unshift":"push"]({v:v,dk:dk,xong:xong});amGui()}
// Phát một nốt ở thời điểm t (giây của AudioContext). tu: nốt trước để vuốt lên
function amNot(nc,n,t,dai,luc,ra,tu){
 var ac=am.ac,c=NHAC_CU[nc]||{to:TRONG_MAU[nc][0],vang:.25},m=amMauNhac(nc,n),s=ac.createBufferSource(),g=ac.createGain(),v=c.to*luc,het;
 s.buffer=m.b;var r=NHAC_CU[nc]?Math.pow(2,(n-m.g)/12)*(c.ngan?amHz(m.g)/Math.round(amHz(m.g)):1):1;
 if(tu!==undefined&&tu!==null){s.playbackRate.setValueAtTime(r*Math.pow(2,(tu-n)/12),t);s.playbackRate.exponentialRampToValueAtTime(r,t+Math.min(.11,dai*.4))}else s.playbackRate.setValueAtTime(r,t);
 if(c.ngan){
  var vao=Math.min(c.vao,dai*.4);s.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+vao);g.gain.setValueAtTime(v,Math.max(t+vao,t+dai-.02));g.gain.linearRampToValueAtTime(0,het=t+Math.max(dai,vao+.02)+c.ra);
 }else{g.gain.setValueAtTime(v,t);het=t+m.b.duration/r}
 s.connect(g);g.connect(ra.kho);if(ra.vang){var x=ac.createGain();x.gain.value=c.vang;g.connect(x);x.connect(ra.vang)}
 s.start(t);s.stop(het);return s;
}

// ----- 3. Bản nhạc -----
// Nốt: 1–7 theo giản phổ, ' lên quãng tám, , xuống quãng tám, # thăng, ~ vuốt từ nốt trước, * vê, :n dài n nốt móc đơn. "-" là lặng. Mỗi ô nhịp đủ 8.
// hop: hợp âm mỗi ô · dem: đàn đệm, số là bậc trong hợp âm · tram: bè trầm · trong: trống 16 ô mỗi nhịp, chien chỉ kêu khi đang đánh nhau
// doan: [giai điệu, nhạc cụ, hợp âm, số ô, dịch quãng tám]
var HOP_AM={"1":[0,7,12,14,16,19],"2":[2,9,14,19,21,26],"3":[4,11,16,19,23,28],"3+":[4,11,16,20,23,28],"4":[5,12,17,19,21,24],"5":[7,14,19,21,26,31],"6":[9,16,21,24,28,33]};
var NHAC={
 trailer:{ten:"Loạn Thế Khởi Phong",bpm:100,khoa:65,dem:["tyba","0...2...3...2...","0...3...4...2..."],tram:"1...1.5.",nen:1,noi:[.55,.7,.6,.7,.8,.9,.7,1.15],trongTu:.8,
  A:"6,:6 5,:2|3:6 -:2|2:3 3 6,:4",B:"6:2 1' 7 6:4|5:2 3 2 3:4|6,:2 1:2 ~3:4",C:"1:2 2:2 3:2 5:2|6:4 5:2 3:2|5:6 -:2",D:"3:2 5 6 5:2 3:2|6:2 1' 6 5:4|2 3 5 3 2:4",
  E:"6,:2 3:2 2:2 3:2|6:4 5:2 3:2|2:3 3 6,:4",F:"1':2 6 5 6 1' 2':2|1' 6 5 3 5:4|3 5 6 1' 5:4",G:"6,:4 ~4:4|3:6 -:2|-:4 #5,:4",H:"6:2 1':2 2':2 3':2|~3':4 2':2 1':2|2':2 1' 6 6:4",
  hop:{A:"6 6 2",B:"6 3 6",C:"1 4 5",D:"1 6 5",E:"6 4 2",F:"1 1 5",G:"6 4 3+",H:"6 4 5"},trong:{nen:["D.....d.D.......","D.....d.D...d.d.","D..d..d.D.d.r.rr"],chien:["................"]},
  doan:[["A","tieu","A",3],["B","nhi","B",3],["C","sao","C",3],["D","tranh","D",3],["E","nhi","E",3],["F","tyba","F",3],["G","tieu","G",3],["H","nhi","H",3]]},
 thon:{ten:"Bình An Thôn",bpm:74,khoa:67,dem:["tranh","0.2.3.4.5.4.3.2.","0.2.3.5.4.3.2.3."],tram:"1.......",nen:.7,
  A:"5:3 6 1':2 6:2|5:2 3:2 5:4|3:3 5 6:2 5:2|2:6 -:2|1:3 2 3:2 ~5:2|6:2 5 3 5:4|2:2 3 5 3:2 2:2|1:6 -:2",
  B:"1':3 2' 1':2 6:2|5 6 ~1':2 6:4|5:3 6 5:2 3:2|2:6 3 5|6:3 1' 6:2 5:2|3:2 5 6 5:4|3:2 2 3 5:2 6,:2|1:6 -:2",
  hop:{A:"1 1 6 5 1 4 5 1",B:"6 1 3 5 4 1 5 1"},trong:{nen:["................"],chien:["d.....t.d...t..."]},
  doan:[["","","A",4],["A","sao","A"],["B","nhi","B"],["A","tranh","A"],["B","sao","B"],["","","A",4]]},
 dao:{ten:"Đào Nguyên",bpm:100,khoa:65,dem:["tranh","0.2.3.2.4.2.3.2.","0.2.4.3.5.3.4.2."],tram:"1...5...",nen:.4,
  A:"3 5 6 5 6 1' 6:2|5:2 3 2 3:4|3 5 6 5 6 1' 2':2|1':6 -:2|2' 1' 6:2 1' 6 5:2|3:2 5 6 5:4|6 5 3 2 3 5 2:2|1:6 -:2",
  B:"1':2 1' 2' 3':2 2' 1'|6 1' 2' 1' 6:4|5:2 5 6 1':2 6 5|3 5 6 5 3:4|2:2 3 5 6:2 5 3|5 6 1' 6 5:4|3 2 1 2 3 5 2 3|1:6 -:2",
  hop:{A:"1 1 6 4 2 1 5 1",B:"1 4 1 6 2 5 5 1"},trong:{nen:["t.......t...t...","t.......t......."],chien:["D..d..d.D..d..r.","D..d..d.D.d.r.r."]},
  doan:[["","","A",4],["A","sao","A"],["A","tyba","A"],["B","sao","B"],["","","B",4],["B","nhi","B"],["A","sao","A"]]},
 trac:{ten:"Trác Quận",bpm:96,khoa:67,dem:["tyba","0.2.3.2.0.2.4.3.","0.3.2.3.0.4.3.2."],tram:"1..11.5.",nen:.7,
  A:"6,:3 1 2:2 ~3:2|5:2 3 2 3:4|6:3 5 3:2 2:2|1 2 3 1 6,:4|6,:2 1 2 3:2 5:2|6:2 1' 6 5:4|3:2 5 3 2 1 2:2|6,:6 -:2",
  B:"6:2 6 1' ~2':2 1' 6|5 6 1' 6 5:2 3:2|6:2 5 3 5:2 3 2|3:6 -:2|2:2 3 5 6:2 ~1':2|6 5 3 5 6:4|5 3 2 1 2:2 3:2|6,:6 -:2",
  hop:{A:"6 1 6 4 6 1 2 6",B:"6 1 6 3 2 6 5 6"},trong:{nen:["D.......d.......","D.......d...d..."],chien:["..r.r.D...r.r.d.","..r.r.D.r.r.rrdd"]},
  doan:[["","","A",4],["A","nhi","A"],["B","nhi","B"],["A","tyba","A"],["B","sao","B"],["","","A",4]]},
 dong:{ten:"Hắc Phong Động",bpm:60,khoa:65,dem:["tranh","0.......3...2...","0.....2.....4..."],tram:"1.......",nen:1.15,
  A:"6,:4 -:2 1:2|2:3 1 6,:4|-:4 3:2 4:2|3:6 -:2|6:3 5 ~3:4|-:2 4:2 3:2 1:2|7,:4 1:2 7,:2|6,:6 -:2",
  B:"-:8|3:4 ~4:4|3:2 1:2 7,:4|-:8|6:4 4':4|~3':6 -:2|1':2 7:2 4:4|3:6 -:2",
  hop:{A:"6 6 6 3 6 4 3 6",B:"6 4 3 3 4 3 4 3"},trong:{nen:["G...............","................","d.......d.......","................"],chien:["D.....d.D...d...","D.....d.D.d.d.r."]},
  doan:[["","","A",4],["A","tieu","A",8],["B","chuong","B"],["A","tranh","A"],["B","tieu","B"]]},
 quando:{ten:"Quan Độ",bpm:112,khoa:65,dem:["tyba","0.0.2.0.3.0.2.0.","0.0.2.0.3.2.0.2."],tram:"1.11.115",nen:.8,
  A:"6,:2 6, 1 2:2 3:2|6 5 3 5 6:4|1':2 6 5 3:2 5 3|2:6 -:2|6,:2 6, 1 2:2 3:2|6 5 6 1' ~2':4|1' 6 5 3 5:2 2 3|6,:6 -:2",
  B:"3':3 2' 1':2 2':2|~3':2 2' 1' 6:4|2':3 1' 6:2 5:2|6:6 -:2|1':3 6 5:2 3:2|5 6 1' 6 5:2 3:2|2 3 5 3 2:2 1:2|6,:6 -:2",
  hop:{A:"6 1 6 2 6 2 5 6",B:"6 4 5 6 4 1 5 6"},trong:{nen:["D.....d.D.......","D.....d.D...d.d."],chien:["..rrr...r.rrr.r.","..rrr.D.r.rrrrrr"]},
  doan:[["","","A",4],["A","tyba","A"],["B","nhi","B"],["A","nhi","A"],["B","sao","B"],["","","B",4]]},
 khanvang:{ten:"Trại Khăn Vàng",bpm:92,khoa:65,dem:["tranh","0...3.2.0...4.2.","0...3.2.5.4.3.2."],tram:"1...1.5.",nen:1,
  A:"2:4 3:2 5:2|6:3 5 ~2:4|5:2 6 5 3:2 2:2|1:3 2 2:4|2:4 3:2 5:2|6:2 1' 6 5:4|6 5 3 5 2:2 1:2|2:6 -:2",
  B:"6:2 1' 2' 1':2 6:2|5:2 6 1' ~2':4|2':2 1' 6 5:2 6 5|3:6 -:2|5:3 6 5 3 2:2|1 2 3 5 6:4|5 3 2 3 1:2 6,:2|2:6 -:2",
  hop:{A:"2 2 5 1 2 4 5 2",B:"6 5 5 6 5 6 1 2"},trong:{nen:["b.......d.....d.","D.......d.....d."],chien:["D..rr.d.D..rr.r.","D..rr.d.D.r.rrrr"]},
  doan:[["","","A",4],["A","tieu","A",8],["B","nhi","B"],["A","tyba","A"],["B","sao","B"]]},
 dongtrac:{ten:"Lạc Dương rực lửa",bpm:122,khoa:63,dem:["tyba","0.0.3.0.0.2.0.3.","0.0.3.0.4.3.2.0."],tram:"11.11.15",nen:1,
  A:"6,:2 3:2 2:2 1:2|7, 1 2 1 7,:4|6,:2 3:2 5:2 ~6:2|5 6 5 3 2:4|6:2 6 1' 7:2 6:2|5:2 3 5 6:4|4:2 3 2 1:2 7,:2|6,:6 -:2",
  B:"1':4 7:2 6:2|~3':4 2':2 1':2|2' 1' 7 6 5:2 6:2|3:6 -:2|4:3 5 6:2 1':2|7:3 6 3:4|4 3 2 1 2:2 7,:2|6,:6 -:2",
  hop:{A:"6 3 6 5 6 1 2 6",B:"4 6 5 3 4 3 2 6"},trong:{nen:["D..D..D.D..D..d.","D..D..D.D.d.d.dd"],chien:["r.rrr.rrr.rrr.rr","r.rrr.rrr.rrrrrr"]},
  doan:[["","","A",4],["A","nhi","A"],["B","sao","B"],["A","tyba","A"],["B","nhi","B"]]},
 boss:{ten:"Quyết chiến",bpm:138,khoa:67,dem:["tyba","0.0.2.0.3.0.2.0.","0.2.3.2.4.2.3.2."],tram:"11.11.11",nen:.8,manh:1,
  A:"6, 6, 1 6, 2 6, 3 6,|5 3 2 1 2 1 6,:2|6, 6, 1 6, 2 6, 3 5|6:4* 5:2 3:2|6 6 5 6 3 5 6:2|1' 6 5 3 5:4*|2 3 5 3 2 1 2 3|6,:6 -:2",
  B:"6:4 ~1':4|2':3 1' 6:4|5:4 6:2 1':2|~3':6 2' 1'|2':3 1' 6:2 5:2|6:2 5 3 2:4|1 2 3 5 6 5 3 2|6,:6 -:2",
  hop:{A:"6 2 6 4 6 1 2 6",B:"6 2 5 6 2 4 1 6"},trong:{nen:["D..dD..dD..dD.d.","D..dD..dD.d.D.dd"],chien:["c...r.r.r...r.rr","....r.r.r.r.rrrr"]},
  doan:[["","","A",2],["A","tyba","A"],["B","nhi","B"],["A","tyba","A"],["B","sao","B"],["","","B",4]]},
 daiboss:{ten:"Sinh tử chiến",bpm:148,khoa:65,dem:["tyba","0.0.3.0.0.3.0.2.","0.2.3.4.5.4.3.2."],tram:"11111111",nen:1.1,manh:1,
  A:"6,:3 7, 1:2 3:2|2 1 7, 1 6,:4|3:3 4 3:2 1:2|7,:4* 3:4*|6:3 7 1':2 7 6|#5:4 3:4|4 3 2 1 7, 1 2 7,|6,:6 -:2",
  B:"1':4 ~3':4|2':2 1' 7 6:4|4':3 3' 2':2 1':2|7:6 -:2|6 7 1' 2' 3':4|2' 1' 7 6 #5:4|6:2 4:2 3:2 #5,:2|6,:6 -:2",
  hop:{A:"6 2 6 3 6 3+ 4 6",B:"6 2 4 3 6 3+ 3+ 6"},trong:{nen:["D.dDD.dDD.dDD.dd","D.dDD.dDD.dDdddd"],chien:["c.rrr.rrc.rrr.rr","r.rrr.rrc.rrrrrr"]},
  doan:[["","","A",2],["A","nhi","A"],["A","tyba","A"],["B","nhi","B"],["B","sao","B"],["","","A",4]]}
};
// Nhạc và tiếng môi trường theo số bản đồ; các bản đồ chưa mở đã xếp sẵn
var AM_BAN_DO=["dao","trac","dong","quando","trac","quando","dong","dong","dongtrac","dao","quando","dao","dongtrac","dong","khanvang"];
var CANH_AM={thon:{gio:.25,chim:1},dao:{gio:.4,chim:1},trac:{gio:.7},dong:{gio:.6,giot:1},quando:{gio:.9,lua:.4},khanvang:{de:.7,lua:.7},dongtrac:{gio:.5,lua:1.2}};
var AM_BAC=[0,2,4,5,7,9,11];
function amDocNot(s,khoa){ // một nốt giản phổ → [midi hoặc null, số móc đơn, vuốt, vê]
 var m=/^(~?)(#?)([1-7-])([',]*)(?::(\d+))?(\*?)$/.exec(s);if(!m)throw Error("Nốt sai: "+s);
 var n=null;if(m[3]!=="-"){n=khoa+AM_BAC[m[3]-1]+(m[2]?1:0);for(var i=0;i<m[4].length;i++)n+=m[4][i]==="'"?12:-12}
 return [n,Number(m[5]||1),!!m[1],!!m[6]];
}
// Trải bản nhạc thành danh sách sự kiện theo thời gian (đơn vị: nốt móc kép)
function amSoan(id){
 var B=NHAC[id],ds=[],o=0;if(B.ds)return B;
 function them(t,nc,n,dai,luc,x){ds.push({t:t,nc:nc,n:n,dai:dai,luc:luc,tu:x&&x.tu,ch:x&&x.ch})}
 B.doan.forEach(function(D,k){
  var hop=B.hop[D[2]].split(" "),so=D[3]||8,truoc=null;
  if(D[0])B[D[0]].split("|").forEach(function(c,bar){
   if(bar>=so)return;var t=(o+bar)*16;
   c.split(" ").forEach(function(s){
    var x=amDocNot(s,B.khoa),d=x[1]*2,ngan=NHAC_CU[D[1]].ngan,m=x[0];
    if(m!==null){
     if(D[1]==="tieu")m-=12;
     if(x[3]&&!ngan)for(var j=0;j<d;j++)them(t+j,D[1],m,1,.55+.3*j/d);else them(t,D[1],m,d*(ngan?.96:1),(t%8?.86:1),{tu:x[2]?truoc:null});
     truoc=m;
    }
    t+=d});
  });
  for(var b=0;b<so;b++){
   var t0=(o+b)*16,H=HOP_AM[hop[b%hop.length]],goc=B.khoa-24+(H[0]>7?-12:0),i;
   var P=B.dem[1+(b%(B.dem.length-1))],im=D[0]?.5:.72;
   for(i=0;i<16;i++)if(P[i]!=="."){var n=B.khoa-12+H[+P[i]]-(H[0]>7?12:0);them(t0+i,B.dem[0],n,2,im*(i%8?.75:1))}
   for(i=0;i<8;i++)if(B.tram[i]!==".")them(t0+i*2,"tram",goc+(B.tram[i]==="5"?H[1]:H[0]),4,i?.7:1);
   if(B.nen)[H[0]>7?H[0]-12:H[0],H[1]-(H[1]>12?12:0)].forEach(function(h){them(t0,"nen",B.khoa-12+h,16,B.nen)});
   ["nen","chien"].forEach(function(l){var T=B.trong[l],p=T[b%T.length];for(i=0;i<16;i++)if(p[i]!==".")them(t0+i,p[i],0,1,(i%4?.62:1)*(l==="chien"?.8:1),{ch:l==="chien"})});
  }
  if(k)them(o*16,B.manh?"c":"t",0,1,.6);
  o+=so;
 });
 if(B.noi){var t0=0;B.doan.forEach(function(D,k){var t1=t0+(D[3]||8)*16;ds.forEach(function(e){if(e.t>=t0&&e.t<t1){e.luc*=B.noi[k];if(TRONG_MAU[e.nc]&&B.noi[k]<B.trongTu)e.bo=1}});t0=t1});ds=ds.filter(function(e){return !e.bo})} // độ lớn từng đoạn, đoạn nhỏ thì không đánh trống
 ds.sort(function(a,b){return a.t-b.t});B.ds=ds;B.o=o;B.kep=15/B.bpm;return B;
}

// ----- 4. Bộ máy phát -----
function amDung(){ // dựng dây nối một lần cho mỗi AudioContext
 var ac=am.ac,G=function(v){var g=ac.createGain();g.gain.value=v;return g};
 var ep=ac.createDynamicsCompressor();ep.threshold.value=-12;ep.knee.value=10;ep.ratio.value=6;ep.attack.value=.004;ep.release.value=.18;
 am.tong=G(.9);am.tong.connect(ep);ep.connect(ac.destination);
 am.kNhac=G(0);am.kHieu=G(0);am.kCanh=G(0);am.kNhac.connect(am.tong);am.kHieu.connect(am.tong);am.kCanh.connect(am.tong);
 var n=Math.round(ac.sampleRate*1.7),b=ac.createBuffer(2,n,ac.sampleRate);
 for(var c=0;c<2;c++){var d=b.getChannelData(c),l=0;for(var i=0;i<n;i++){var t=i/ac.sampleRate;l+=(amOn()-l)*(.55-.25*t);d[i]=l*Math.exp(-t*3.6)*Math.min(1,t*120)}}
 var vong=ac.createConvolver();vong.buffer=b;vong.connect(am.tong);am.vNhac=G(0);am.vHieu=G(0);am.vCanh=G(0);[am.vNhac,am.vHieu,am.vCanh].forEach(function(g){g.connect(vong)}); // một bộ vang dùng chung cho nhẹ máy
 amMuc();
}
function amDat(p,v,s){var t=am.ac.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s||.08)}
function amMuc(){if(!am.ac)return;var d=am.ac.currentTime<am.duck?.3:am.nho?.55:1;[am.kNhac,am.vNhac].forEach(function(g){amDat(g.gain,amTuy.nhac*d*.95,.25)});amDat(am.kHieu.gain,amTuy.hieu);amDat(am.vHieu.gain,amTuy.hieu*.6);amDat(am.kCanh.gain,amTuy.canh,.3);amDat(am.vCanh.gain,amTuy.canh,.3)}
// Trình duyệt chỉ cho phát tiếng sau khi người chơi chạm hoặc bấm phím; gọi lại mỗi lần chạm vì iPhone có thể ngắt giữa chừng (cuộc gọi, đổi app).
function amMo(){
 if(am.chet||!amTuy.bat||document.hidden)return;
 try{
  if(!am.ac){var AC=window.AudioContext||window.webkitAudioContext;if(!AC){am.chet=true;return}am.ac=audioCtx=new AC();amDung();amMoTho();Object.keys(HIEU_AM).forEach(function(k){if(amGoc(k)===k)amXin(["hieu",k])});for(var nh in NHAC_HIEU)NHAC_HIEU[nh].forEach(function(n){amXin(["nhac",n[0],amO(n[0],n[1])])});am.hen=setInterval(amNhip,50)}
  if(am.ac.state!=="running"){var p=am.ac.resume();if(p&&p.catch)p.catch(function(){})}
  am.mo=true;
 }catch(e){amHong(e)}
}
function amHong(e){am.chet=true;clearInterval(am.hen);hlLog("âm thanh",e)} // tiếng hỏng thì tắt tiếng, game chạy tiếp
function amNgu(){if(am.ac&&am.ac.state==="running"){var p=am.ac.suspend();if(p&&p.catch)p.catch(function(){})}}
function amTat(b,giay){ // tắt dần một bài
 var t=am.ac.currentTime;b.tat=t+giay;b.g.gain.cancelScheduledValues(t);b.g.gain.setTargetAtTime(0,t,giay/4);am.cu.push(b);
}
function amHat(id){
 if(am.bai&&am.bai.id===id)return;var nhanh=id&&NHAC[id].manh;
 if(am.bai)amTat(am.bai,nhanh?.7:1.8);am.bai=null;if(!id)return;
 var ac=am.ac,B=amSoan(id),b={id:id,B:B,i:0,t0:null,g:ac.createGain(),v:ac.createGain(),c:ac.createGain(),src:[]};
 b.v.connect(b.g);b.c.gain.value=B.manh?1:0;b.c.connect(b.g);b.g.connect(am.kNhac);b.vv=ac.createGain();b.vv.connect(am.vNhac);
 var co={};B.ds.forEach(function(e){var k=e.nc+"/"+(NHAC_CU[e.nc]?Math.round(e.n/NHAC_CU[e.nc].buoc):0);if(!co[k])co[k]=e});
 am.bai=b;Object.keys(co).forEach(function(k){amXin(["nhac",co[k].nc,amO(co[k].nc,co[k].n)],1,function(){return am.bai===b})});
}
function amNhip(){
 try{
  var ac=am.ac,t=ac.currentTime,h=performance.now()+7;
  if(amTho)amGui();else while(am.viec.length&&performance.now()<h){var q=am.viec.shift();if(q.dk&&!q.dk())continue;if(!amSan(q.v))amNap(q.v,amTinh(q.v));if(q.xong)q.xong()}
  am.cu=am.cu.filter(function(b){if(t<b.tat)return true;b.src.forEach(function(s){try{s.stop()}catch(e){}});b.g.disconnect();b.vv.disconnect();return false});
  if(ac.state!=="running")return;
  var b=am.bai;if(!b||amTuy.nhac<=0)return;
  if(b.t0===null){if(!b.B.ds.every(function(e){return am.mau[e.nc+(NHAC_CU[e.nc]?Math.round(e.n/NHAC_CU[e.nc].buoc)*NHAC_CU[e.nc].buoc:0)]}))return;b.t0=t+.12}
  amXep(b,t,.4);
 }catch(e){amHong(e)}
}
function amXep(b,t,xa){ // xếp lịch các nốt trong khoảng xa giây tới
 var B=b.B,k=B.kep,dai=B.o*16*k,e;b.src=b.src.filter(function(s){return s.het>t});
 for(;;){
  if(b.i>=B.ds.length){b.i=0;b.t0+=dai}
  e=B.ds[b.i];var luc=b.t0+e.t*k;if(luc>t+xa)return;b.i++;
  if(luc<t-.05){if(luc<t-1){b.t0+=t-luc+.05;b.i--}continue} // máy khựng lâu thì dời cả bài, khựng ngắn thì bỏ nốt
  if(e.ch&&!b.chien&&!B.manh)continue;
  var s=amNot(e.nc,e.n,Math.max(t,luc+Math.random()*.009),e.dai*k,e.luc*(.9+Math.random()*.2),{kho:e.ch?b.c:b.v,vang:e.nc==="tram"?null:b.vv},e.tu);s.het=luc+4;b.src.push(s);
 }
}

// ----- 5. Tiếng môi trường -----
var CANH_MAU={
 gio:function(){return amLoc(7,function(t){return 330+170*Math.sin(t*.9)+90*Math.sin(t*2.7)},1.6,0,function(t){return .55+.35*Math.sin(t*1.8)})},
 lua:function(){var p=0;return amTron([[amLoc(5,function(){return 260},.8,0,function(){return .5}),1],[amLoc(5,function(){return 2300},1,1,function(){if(Math.random()<.0006)p=1;p*=.995;return p}),1.1]])},
 de:function(){return amMang(4,function(t){var c=(t*1.0)%2,x=c<1.2?Math.pow(Math.max(0,Math.sin(6.2832*17*t)),2)*Math.sin(3.1416*Math.min(1,c/1.2)):0;return x*(Math.sin(6.2832*4300*t)+.5*Math.sin(6.2832*4470*t))})}
};
function amCanh(id){
 if(am.canh&&am.canh.id===id)return;var ac=am.ac;if(am.canh){var c=am.canh;c.g.gain.setTargetAtTime(0,ac.currentTime,.5);c.s.forEach(function(s){s.stop(ac.currentTime+3)})}
 var C=CANH_AM[id]||{},g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,ac.currentTime,.8);g.connect(am.kCanh);am.canh={id:id,g:g,s:[],le:ac.currentTime+2};
 var nay=am.canh;Object.keys(CANH_MAU).forEach(function(k){if(C[k])amXin(["canh",k],0,function(){return am.canh===nay},function(){
  if(am.canh!==nay)return;
  var s=ac.createBufferSource(),v=ac.createGain();s.buffer=am.mau["canh_"+k];s.loop=true;v.gain.value=C[k]*(k==="de"?.09:.45);s.connect(v);v.connect(g);s.start();nay.s.push(s)})});
}
function amCanhLe(){ // tiếng lẻ ngẫu nhiên: chim hót, nước nhỏ giọt
 var c=am.canh,t=am.ac.currentTime;if(!c||t<c.le||amTuy.canh<=0)return;var C=CANH_AM[c.id]||{};c.le=t+(C.giot?1+Math.random()*3:3+Math.random()*6);
 if(C.chim)amPhat("chim",.35,am.canh.g);else if(C.giot)amPhat("giot",.4,am.canh.g);
}

// ----- 6. Tiếng hiệu ứng: [độ lớn, giây tối thiểu giữa hai lần, độ vang, hàm tạo, số biến thể] -----
function amGiam(v){return function(t){return Math.exp(-t*v)*Math.min(1,t*500)}}
function amGo(dai){return function(t){var x=t/dai;return x<1?Math.sin(3.1416*Math.pow(x,.7)):0}}
function amKeng(f,dai,v){return amKim(dai,[f,f*1.49,f*2.31,f*3.17,f*4.4],v)}
function amGay(ds,nc,nhip){return amTron(ds.map(function(n,i){return [amChuan(nc==="chuong"?amKim(1.3,[amHz(n),amHz(n)*2.01,amHz(n)*3.9],4):amDay(n,1.1,.6,1.3,.15),.7),1,i*nhip]}))}
var HIEU_AM={
 meo:[.34,.8,.12,function(i){var p=0;return amMang(.6,function(t){var k=t/.6,b=Math.sin(3.1416*Math.pow(k,.55)),a;p+=(360+i*35+230*b)/AM_SR;a=6.2832*p;return (Math.sin(a)+.65*b*Math.sin(2*a)+.4*b*Math.sin(3*a)+.15*Math.sin(5*a))*.45*Math.sin(3.1416*Math.pow(k,.6))})},3],
 swing:[.3,.05,.05,function(i){var f=1100+i*260;return amLoc(.17,function(t){return f+1700*Math.sin(18*t)},1.6,1,amGo(.17))},3],
 swing3:[.42,.05,.1,function(){return amLoc(.26,function(t){return 700+1900*Math.sin(12*t)},1.4,1,amGo(.26))},2],
 hit:[.42,.045,.05,function(i){return amTron([[amTruot(.16,190+i*25,70,45,24),1],[amLoc(.07,function(){return 2600},.9,0,amGiam(55)),.9],[amKim(.12,[2100+i*170,3350,4700],36),.16]])},3],
 chiMang:[.6,.06,.18,function(i){return amTron([[amTruot(.28,210,52,32,13),1],[amLoc(.12,function(){return 3400},.9,0,amGiam(34)),.9],[amKeng(1500+i*140,.4,11),.3]])},2],
 haQuai:[.4,.07,.12,function(i){return amTron([[amTruot(.3,260-i*30,60,14,11),.9],[amLoc(.32,function(t){return 1800-4500*t},.9,0,amGiam(11)),.7]])},2],
 bossHit:[.42,.07,.12,function(i){return amTron([[amTruot(.3,130+i*12,46,26,12),1],[amLoc(.09,function(){return 1700},.9,0,amGiam(40)),.8],[amKeng(820+i*90,.2,20),.2]])},3],
 boss:[.62,.1,.25,function(){return amTron([[amTruot(.7,105,34,13,5.5),1],[amLoc(.6,function(t){return 900*Math.exp(-t*4)+90},.8,0,amGiam(6)),1.1]])},2],
 bossRa:[.85,1,.5,function(){var p=0;return amTron([[TRONG_MAU.G[1](),.7],[amMang(1.5,function(t){p+=(58+16*Math.sin(3*t))/AM_SR;var s=((p%1)*2-1);return s*(.6+.4*Math.sin(6.2832*23*t))*Math.sin(3.1416*Math.min(1,t/1.5))}),.35],[amLoc(1.6,function(t){return 260+240*Math.sin(2*t)},1.8,0,amGo(1.6)),1]])}],
 hurt:[.46,.12,.05,function(i){return amTron([[amTruot(.2,150-i*12,62,28,17),1],[amLoc(.16,function(){return 620},2.2,1,amGiam(20)),1.2]])},2],
 block:[.42,.08,.15,function(i){return amTron([[amKeng(760+i*70,.3,16),.8],[amTruot(.12,170,90,40,30),.6]])},2],
 doHoanHao:[.55,.12,.4,function(){return amTron([[amKeng(1320,.7,7),.8],[amKim(.9,[2637,5270],5),.4],[amTruot(.15,220,80,40,26),.6]])}],
 jump:[.2,.1,0,function(){return amLoc(.15,function(t){return 500+6500*t},1.5,1,amGo(.15))}],
 dap:[.26,.12,0,function(){return amTron([[amTruot(.12,110,55,40,30),1],[amLoc(.08,function(){return 900},.8,0,amGiam(45)),.6]])}],
 dodge:[.36,.1,.1,function(){return amLoc(.24,function(t){return 2700-8200*t},1.3,1,amGo(.24))}],
 loot:[.3,.06,.15,function(i){return amGay([79+i*2,86+i*2],"tranh",.055)},2],
 vang:[.36,.08,.15,function(){return amTron([0,.05,.11,.15].map(function(d,i){return [amKim(.22,[3100+i*330,4700+i*210,6900],20),.6,d]}))},2],
 roiQuy:[.55,.3,.6,function(){return amGay([79,84,86,91,96],"chuong",.075)}],
 hoangKim:[.75,.5,.7,function(){return amTron([[amGay([72,76,79,84,88,91,96],"chuong",.09),1],[TRONG_MAU.G[1](),.35]])}],
 uong:[.4,.1,.05,function(){return amTron([0,.11,.22].map(function(d,i){return [amMang(.09,function(t){return Math.sin(6.2832*(330+i*60+2600*t)*t)*Math.sin(3.1416*t/.09)}),1,d]}))}],
 macDo:[.38,.08,.1,function(){return amTron([[amLoc(.16,function(){return 1900},1,1,amGo(.16)),.6],[amKeng(1180,.18,24),.6,.09]])}],
 cuongOk:[.6,.15,.45,function(){return amTron([[amKeng(1050,.35,14),.8],[amKeng(1180,.35,14),.8,.16],[amGay([79,84,88,91],"chuong",.07),.8,.32]])}],
 cuongHong:[.5,.15,.2,function(){return amTron([[amKeng(690,.25,20),.8],[amTruot(.5,240,90,6,8),.8,.14],[amLoc(.35,function(){return 700},.8,0,amGiam(11)),.7,.14]])}],
 bam:[.16,.05,0,function(){return amKim(.07,[880,1460],60)}],
 khoa:[.35,.15,.05,function(){return amTron([[amKeng(430,.16,28),.8],[amKeng(390,.16,28),.8,.11]])}],
 cong:[.45,.4,.5,function(){return amTron([[amLoc(.9,function(t){return 400+1900*t},2.5,1,amGo(.9)),1],[amGay([67,74,79],"chuong",.1),.35,.15]])}],
 trieu:[.4,.2,.4,function(){return amTron([[amLoc(.6,function(t){return 300+1500*t},2,1,amGo(.6)),1],[amKim(.8,[392,588,784],5),.3]])}],
 // kỹ năng
 skill:[.4,.08,.2,function(){return amTron([[amLoc(.34,function(t){return 600+3200*t},1.6,1,amGo(.34)),1],[amKim(.4,[523,784],8),.25]])}],
 kn_slash:[.5,.1,.15,function(){return amTron([[amLoc(.3,function(t){return 900+3300*Math.sin(9*t)},1.3,1,amGo(.3)),1],[amKeng(1700,.35,12),.18,.08]])}],
 kn_whirl:[.45,.1,.15,function(){return amLoc(.7,function(t){return 1300+800*Math.sin(39*t)},1.5,1,amGo(.7))}],
 kn_dash:[.5,.1,.15,function(){return amLoc(.36,function(t){return 3300-7000*t},1.2,1,amGo(.36))}],
 kn_musou:[.6,.1,.35,function(){return amTron([[amLoc(.5,function(t){return 500+5000*t},1.4,1,amGo(.5)),1],[TRONG_MAU.D[1](),.8],[amKeng(1250,.8,6),.25,.05]])}],
 kn_roar:[.7,.1,.4,function(){var p=0;return amTron([[amMang(.8,function(t){p+=(150-90*t+9*Math.sin(170*t))/AM_SR;return ((p%1)*2-1)*Math.sin(3.1416*Math.min(1,t/.8))}),.4],[amLoc(.8,function(t){return 700-500*t},1.6,0,amGo(.8)),1]])}],
 kn_scale:[.45,.1,.5,function(){return amTron([[amGay([62,69,74,81],"chuong",.05),.8],[amLoc(.5,function(){return 800},2,1,amGo(.5)),.4]])}],
 kn_heal:[.45,.1,.6,function(){return amGay([74,79,81,86,91],"tranh",.07)}],
 kn_wargod:[.7,.1,.5,function(){return amTron([[TRONG_MAU.D[1](),1],[TRONG_MAU.D[1](),1,.18],[TRONG_MAU.G[1](),.5,.18]])}],
 kn_phoenix:[.6,.1,.25,function(){return amTron([[amLoc(.8,function(t){return 500+2100*Math.sin(3.6*t)},.9,0,amGo(.8)),1],[amMang(.5,function(t){return Math.sin(6.2832*(1500+900*Math.sin(5*t))*t)*Math.sin(6.2832*t)}),.1,.05]])}],
 kn_thunder:[.4,.1,.3,function(){return amLoc(.4,function(t){return 900+6000*t},2.4,1,function(t){return Math.random()<.4?t*2.5:0})}],
 set:[.62,.06,.45,function(i){return amTron([[amLoc(.12,function(){return 4600},.7,0,amGiam(26)),1.2],[amLoc(.9,function(t){return 420*Math.exp(-t*2)+70},.9,0,amGiam(4.5)),1.3,.02+.02*i]])},2],
 kn_meteor:[.6,.1,.4,function(){return amLoc(1,function(t){return 2600-2100*t},1.1,0,function(t){return Math.min(1,t*2)*Math.min(1,(1-t)*5)})}],
 no:[.58,.06,.3,function(){return amTron([[amTruot(.5,120,38,16,8),1],[amLoc(.5,function(t){return 1900*Math.exp(-t*7)+120},.8,0,amGiam(7)),1.2]])},2],
 // môi trường
 chim:[.3,.5,.6,function(i){return amTron([0,.13,.27,.36].slice(0,2+i).map(function(d,j){return [amMang(.09,function(t){return Math.sin(6.2832*(2700+i*300+j*160+(j%2?-5000:4200)*t)*t)*Math.sin(34.9*t)}),1,d]}))},3],
 giot:[.4,.4,.9,function(i){return amMang(.14,function(t){return Math.sin(6.2832*(900+i*210+2200*t)*t)*Math.exp(-t*34)*Math.min(1,t*700)})},3]
};
var AM_GOC=Object.assign({},HIEU_AM); // tiếng chung, trước khi từng nhân vật thêm tiếng riêng
// Đoạn nhạc hiệu ngắn: [nhạc cụ, midi, lúc, dài, lực]; khi kêu thì nhạc nền tự nhỏ lại
var NHAC_HIEU={
 level:[["tranh",79,0,1,.6],["tranh",84,.08,1,.7]],
 nhanViec:[["tranh",74,0,1,.7],["tranh",79,.12,1,.8]],
 duViec:[["chuong",79,0,1,.6],["chuong",86,.13,1,.7]],
 xongViec:[["tranh",67,0,1,.8],["tranh",74,.11,1,.8],["tranh",79,.22,1,.9],["sao",86,.33,.7,.9],["chuong",91,.33,1,.5]],
 moKhoa:[["chuong",74,0,1,.7],["chuong",79,.14,1,.7],["chuong",86,.28,1,.8],["G",0,.28,1,.5]],
 lenCap:[["D",0,0,1,.8],["tyba",67,0,1,.9],["tyba",72,.1,1,.9],["tyba",74,.2,1,.9],["tyba",79,.3,1,1],["sao",84,.42,.95,1],["nhi",79,.42,.95,.8],["chuong",91,.42,1,.6],["c",0,.42,1,.7],["D",0,.42,1,.9]],
 thang:[["D",0,0,1,1],["d",0,.18,1,1],["D",0,.36,1,1],["sao",79,0,.33,1],["sao",79,.36,.16,1],["sao",81,.54,.16,1],["sao",84,.72,.5,1],["sao",81,1.26,.16,1],["sao",86,1.44,1.2,1],["nhi",74,.72,.6,.9],["nhi",79,1.44,1.2,.9],["tram",43,0,1,1],["tram",48,.72,1,1],["tram",43,1.44,1,1],["G",0,1.44,1,.9],["c",0,1.44,1,1],["D",0,1.44,1,1]],
 guc:[["G",0,0,1,.8],["nhi",69,.1,.5,.9],["nhi",67,.62,.4,.8],["nhi",62,1.05,1.3,.8],["tram",38,1.05,1,.9]],
 thua:[["D",0,0,1,.8],["nhi",65,0,.4,.8],["nhi",62,.42,1.1,.8],["tram",38,.42,1,.9]],
 hoiSinh:[["tranh",62,0,1,.7],["tranh",69,.09,1,.7],["tranh",74,.18,1,.8],["tranh",81,.27,1,.8]]
};
var AM_NHO={lenCap:1.6,thang:3,guc:2.8,thua:1.8,moKhoa:1.2,bossRa:1.4};
var AM_DANH=/^(hit|chiMang|hurt|block|doHoanHao|bossHit|kn_)/;
var amTen1={};function amGoc(k){if(amTen1[k])return amTen1[k];for(var q in HIEU_AM)if(HIEU_AM[q]===HIEU_AM[k])return amTen1[k]=q} // nhiều chiêu dùng chung một tiếng thì chỉ tính một lần
function amPhat(k,to,ra){
 var ac=am.ac,h=HIEU_AM[k],g0=amGoc(k),a=am.hieu[g0],luc=ac.currentTime;if(!a){amXin(["hieu",g0],1,null,function(){if(ac.currentTime-luc<.2)amPhat(k,to,ra)});return} // chưa tính xong: kêu ngay khi có, trễ quá thì thôi
 var s=ac.createBufferSource(),g=ac.createGain();
 s.buffer=a[Math.random()*a.length|0];s.playbackRate.value=.95+Math.random()*.1;g.gain.value=h[0]*to;s.connect(g);g.connect(ra||am.kHieu);
 if(h[2]){var v=ac.createGain();v.gain.value=h[2];g.connect(v);v.connect(ra?am.vCanh:am.vHieu)}
 am.so++;s.onended=function(){am.so--;g.disconnect()};s.start();
}
function playSfx(kind){
 var ac=am.ac;if(!am.mo||am.chet||!amTuy.bat||!ac||ac.state!=="running")return;
 try{
  var t=ac.currentTime,h=HIEU_AM[kind],nh=NHAC_HIEU[kind];if(AM_DANH.test(kind))am.danh=t;
  if(!h&&!nh)kind="level",nh=NHAC_HIEU.level;
  if(/^(lenCap|moKhoa|duViec|level)$/.test(kind)&&t-(am.cuoi.thang||-9)<2.4)return; // không chồng lên nhạc thắng trận
  if(amTuy.hieu<=0||t-(am.cuoi[kind]||-9)<(h?h[1]:.12)||h&&am.so>=16)return;am.cuoi[kind]=t;
  if(AM_NHO[kind]){am.duck=Math.max(am.duck,t+AM_NHO[kind]);amMuc()}
  if(h)amPhat(kind,hkBia?.35:1);
  else{var thieu=nh.filter(function(n){return !amSan(["nhac",n[0],amO(n[0],n[1])])}),con=thieu.length,keu=function(){var t1=ac.currentTime;if(t1-t<.6)nh.forEach(function(n){amNot(n[0],n[1],t1+.01+n[2],n[3],n[4]*.95,{kho:am.kHieu,vang:am.vHieu})})};
   if(con)thieu.forEach(function(n){amXin(["nhac",n[0],amO(n[0],n[1])],1,null,function(){if(--con===0)keu()})});else keu()}
 }catch(e){amHong(e)}
}
function ensureAudio(){amMo();return am.ac||null}

// ----- 7. Chọn nhạc theo tình huống (gọi mỗi khung hình, tính 5 lần mỗi giây) -----
function amBaiKhu(){return md.mo?md.nhac:pb?(pb.ma==="dong_trac"?"dongtrac":pb.ma==="doc_ky_lan"||pb.ma==="tan_lang"?"dong":"khanvang"):currentMap===VILLAGE_MAP?"thon":AM_BAN_DO[currentMap]||"dao"}
function amBaiNen(){
 if(am.thu)return am.thu;if(md.mo)return md.nhac;
 if(pb){
  if(pb.xong)return am.bai?am.bai.id:amBaiKhu();
  var b=mobs.filter(function(m){return m.laBoss&&m.hp>0})[0];if(b)return /^(giac|lu_bo|dong_trac|ky_lan|thuy_hoang)$/.test(b.loai)?"daiboss":"boss";
 }else if(boss&&bossMapActive()&&!boss.dead&&!player.dead){
  var dang=am.bai&&am.bai.id==="boss",xa=Math.abs(boss.x+boss.w/2-player.x-player.w/2);if(xa<(dang?760:400))return "boss";
 }
 return amBaiKhu();
}
function amTick(dt){
 if(player.dead!==am.guc){if(am.guc!==undefined)playSfx(player.dead?"guc":"hoiSinh");am.guc=player.dead}
 if(!am.mo||am.chet||(am.chon-=dt)>0)return;am.chon=.2;if(!am.ac||am.ac.state!=="running")return;
 try{
  var t=am.ac.currentTime,b=amTuy.nhac>0?amBaiNen():null,nho=gamePaused()&&!am.thu&&!md.mo,duck=t<am.duck;
  if(b&&am.duck>t&&am.bai&&am.bai.id!==b&&!NHAC[b].manh)b=am.bai.id; // đợi nhạc hiệu thắng trận kêu xong rồi mới đổi bài
  amHat(b);if(nho!==am.nho||duck!==am.dangDuck){am.nho=nho;am.dangDuck=duck;amMuc()}
  if(amTuy.canh>0){amCanh(am.thu&&CANH_AM[am.thu]?am.thu:amBaiKhu());amCanhLe()}else if(am.canh){am.canh.s.forEach(function(s){s.stop()});am.canh=null}
  b=am.bai;if(b&&!b.B.manh){var c=t-am.danh<4||!!am.thu;if(c!==b.chien){b.chien=c;b.c.gain.cancelScheduledValues(t);b.c.gain.setTargetAtTime(c?.85:0,t,c?.15:.8)}}
  if(am.tenBai!==(am.bai&&am.bai.id)){am.tenBai=am.bai&&am.bai.id;amVeTen()}
 }catch(e){amHong(e)}
}

// ----- 8. Bảng chỉnh trong MENU → HỆ THỐNG -----
var amTen=null;
function amVeTen(){if(amTen)amTen.textContent=!amTuy.bat?"Đang tắt":am.bai?"Đang phát: "+NHAC[am.bai.id].ten:amTuy.nhac<=0?"Đang tắt nhạc":"Chạm màn hình để bắt đầu"}
function amBang(){
 var goc=el("amBang"),nut=el("soundToggle"),ids=Object.keys(NHAC);amDoc();
 function ve(){nut.textContent="ÂM THANH: "+(amTuy.bat?"BẬT":"TẮT");nut.classList.toggle("active",amTuy.bat);goc.style.display=amTuy.bat?"":"none";amVeTen()}
 nut.onclick=function(){amTuy.bat=soundEnabled=!amTuy.bat;amLuu();if(amTuy.bat)amMo();else amNgu();ve()};
 AM_MUC.forEach(function(r){
  var k=r[0],row=mk("div","settingsRow"),t=mk("div"),s=mk("small","",r[2]||""),st=mk("div","uiStep"),a=mk("button","","−"),v=mk("span","",pct(amTuy[k])),b=mk("button","","+");
  t.appendChild(mk("b","",r[1]));t.appendChild(s);if(k==="nhac")amTen=s;row.appendChild(t);a.type=b.type="button";a.setAttribute("aria-label","Giảm "+r[1]);b.setAttribute("aria-label","Tăng "+r[1]);
  function go(d){amTuy[k]=+Math.max(0,Math.min(1,amTuy[k]+d)).toFixed(1);a.disabled=amTuy[k]<=0;b.disabled=amTuy[k]>=1;v.textContent=amTuy[k]?pct(amTuy[k]):"TẮT"}
  function bam(d){return function(){go(d);amLuu();amMuc();amVeTen();if(k==="hieu")playSfx("loot")}}
  go(0);a.onclick=bam(-.1);b.onclick=bam(.1);st.appendChild(a);st.appendChild(v);st.appendChild(b);row.appendChild(st);goc.appendChild(row);
 });
 var row=mk("div","settingsRow"),t=mk("div"),ch=mk("select");ch.id="amThu";t.appendChild(mk("b","","Nghe thử"));t.appendChild(mk("small","","Chọn một bài để nghe ngay. Chọn Tự động để nhạc theo bản đồ."));row.appendChild(t);
 ch.setAttribute("aria-label","Nghe thử nhạc nền");[["","Tự động"]].concat(ids.map(function(i){return [i,NHAC[i].ten]})).forEach(function(o){var x=mk("option","",o[1]);x.value=o[0];ch.appendChild(x)});
 ch.onchange=function(){am.thu=ch.value||null;am.chon=0;amMo()};row.appendChild(ch);goc.appendChild(row);ve();
 ["touchend","pointerup","click","keydown"].forEach(function(e){window.addEventListener(e,amMo,{passive:true,capture:true})});
 document.addEventListener("visibilitychange",function(){if(document.hidden)amNgu();else if(am.mo)amMo()});
 document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("button");if(b&&b.closest("#gameMenuOverlay,#settingsOverlay,#worldMapOverlay,#langOverlay,#dialog"))playSfx("bam")},true);
}
