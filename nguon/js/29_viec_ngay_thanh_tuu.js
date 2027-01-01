// ----- C5. VIỆC HẰNG NGÀY, THƯỞNG VẮNG MẶT, THÀNH TỰU (v5.72): dùng khung bảng #langOverlay của C4 -----
// Tốc độ Auto cố định mỗi phút theo [map][độ khó], đo không mặc đồ (nhật ký v5.69, v5.71 và v5.74). Không dùng số đo của người chơi, không nhân Bùa hay /exp.
var TOC_DO={0:[{xp:1256,vang:140,da:.1}],1:[{xp:2485,vang:330,da:.1}],2:[{xp:2811,vang:420,da:.25},{xp:3936,vang:680,da:.25},{xp:4266,vang:820,da:.25}],3:[{xp:3400,vang:650,da:.1},{xp:3950,vang:820,da:.1},{xp:4480,vang:920,da:.1}],10:[{xp:4900,vang:870,da:.1},{xp:5700,vang:960,da:.1},{xp:6100,vang:1060,da:.1}]};
var VIEC_PHUT=10,VIEC_DA=10,RUONG_TT=.2;                         // thưởng mỗi việc: 10 phút Auto + 10 đá · tỉ lệ Rương ra Truyền Thuyết, còn lại Sử Thi
var VANG_TOI_THIEU=10,VANG_TOI_DA=480,VANG_TILE=.3;              // phút, phút, phần tốc độ Auto
var MOC_KEY="tamquoc_roi_v1";                                    // mốc rời game nằm riêng, để tab cũ không ghi đè nhân vật chỉ vì ghi giờ
var VIEC=[
 {id:"quai",ten:"Hạ 200 quái",n:200,o:"Ở bất kỳ bản đồ nào"},
 {id:"ta",ten:"Hạ 5 Tinh Anh",n:5,o:"Mọi quái ở Hắc Phong Động; các map khác mỗi đợt quái một con"},
 {id:"boss",ten:"Hạ 3 boss",n:3,o:"Hắc Phong Động, Quan Độ hoặc Xích Bích, bóc bùa ở Bia Phong Ấn, bùa mới sau 3 phút",khi:function(){return character.level>=20&&!!unlocked[2]}},
 {id:"do",ten:"Nhặt 1 đồ Tinh Anh trở lên",n:1,o:"Quái rơi, Tinh Anh rơi nhiều hơn; đồ phó bản và đồ đổi mảnh cũng tính"},
 {id:"ch",ten:"Cường hóa 5 lần",n:5,o:"Trong TÚI ĐỒ, thất bại cũng được tính",khi:function(){return character.level>=5}}
];
var viecById={};VIEC.forEach(function(v){viecById[v.id]=v});
function tongQuai(){return MAP_MO.reduce(function(s,i){return s+(mapKills[i]||0)},0)}
var THANH_TUU=[
 {id:"quai1k",ten:"Ngàn quân khiếp vía",mo:"Hạ 1.000 quái",n:1000,dem:tongQuai,vang:20000},
 {id:"quai10k",ten:"Vạn quân tan tác",mo:"Hạ 10.000 quái",n:10000,dem:tongQuai,vang:100000},
 {id:"boss1",ten:"Trảm tướng",mo:"Hạ Hắc Giáp Tướng Quân lần đầu",n:1,dem:function(){return character.bossWins||0},da:20},
 {id:"boss50",ten:"Khắc tinh mãnh tướng",mo:"Hạ 50 boss",n:50,dem:function(){return character.bossWins||0},vang:100000},
 {id:"acmong",ten:"Phá tan ác mộng",mo:"Hạ boss mức Ác Mộng",n:1,dem:function(){return (bossHa[2]||0)+(bossHaKhac[3][2]||0)+(bossHaKhac[10][2]||0)},vang:150000},
 {id:"cap30",ten:"Danh chấn một phương",mo:"Đạt cấp 30",n:30,dem:function(){return character.level},vang:30000},
 {id:"cap70",ten:"Đỉnh cao võ học",mo:"Đạt cấp 70",n:70,dem:function(){return character.level},vang:300000},
 {id:"ch12",ten:"Thần binh xuất lò",mo:"Có một món +12",n:12,dem:function(){return moiMon().concat(kho).reduce(function(s,it){return it.thu?s:Math.max(s,enhancementLevel(it))},0)},da:100},
 {id:"haclong",ten:"Hắc Long giáng thế",mo:"Mặc đủ bộ Hắc Long",n:6,dem:function(){return mac?0:hacLongCount()},vang:200000},
 {id:"thietve",ten:"Thiết Vệ bất khuất",mo:"Mặc đủ bộ Thiết Vệ Hứa Xương",n:6,dem:function(){return mac?0:boCount("thietve")},vang:200000},
 {id:"ruong10",ten:"Chuyên cần",mo:"Mở 10 Rương Ngày",n:10,dem:function(){return ruongMo},da:60}
];
var viec={ngay:"",ds:[],xong:0},ruong=0,ruongMo=0,ttDat={}; // viec.xong: đã trả Rương của ngày đó · ttDat: 1 = đạt, 2 = đã nhận
var vangPhut=0,baiGan=null,mocRoi=null,mocGhi=0,viecTimer=0,viecCham=-1e9,viecDau="";

function docViec(d){
 function so(v,max){v=Math.floor(Number(v));return Number.isFinite(v)?Math.max(0,Math.min(max,v)):0}
 d=d||{};var v=d.viec&&typeof d.viec==="object"?d.viec:{};viec={ngay:"",ds:[],xong:v.xong?1:0};
 if(/^\d{4}-\d\d-\d\d$/.test(v.ngay)&&Array.isArray(v.ds)){
  viec.ngay=v.ngay;v.ds.forEach(function(x){if(x&&viecById[x.id]&&viec.ds.length<3&&!viec.ds.some(function(y){return y.id===x.id}))viec.ds.push({id:x.id,c:so(x.c,viecById[x.id].n),x:x.x?1:0})});
 }
 ruong=so(d.ruong,999);ruongMo=so(d.ruongMo,1e6);vangPhut=so(d.vangPhut,VANG_TOI_DA);
 var t=d.thanhTuu&&typeof d.thanhTuu==="object"?d.thanhTuu:{};ttDat={};THANH_TUU.forEach(function(a){var s=so(t[a.id],2);if(s)ttDat[a.id]=s});
 var b=d.baiGan;baiGan=b&&TOC_DO[b.m]&&TOC_DO[b.m][b.k]?{m:Number(b.m),k:Number(b.k)}:null;
}
function viecSave(){return {viec:viec,ruong:ruong,ruongMo:ruongMo,vangPhut:vangPhut,thanhTuu:ttDat,baiGan:baiGan}}

// Tính từng phút, vì lên cấp giữa chừng có thể bị giảm EXP do vượt cấp bãi. Trả tổng, không cộng gì.
function thuongAuto(phut,tile,b){
 var t=TOC_DO[b.m][b.k],lv=character.level,x=character.xp,xp=0;
 for(var i=0;i<phut&&lv<70;i++){
  var e=t.xp*tile*xpFactor(b.m,lv,b.k);xp+=e;x+=e;while(lv<70&&x>=xpNeed(lv)){x-=xpNeed(lv);lv++}
 }
 return {xp:Math.round(xp),vang:Math.round(t.vang*tile*phut),da:Math.round(t.da*tile*phut)};
}
function trao(r){
 var cu=autoFarmStats.xp;character.gold+=r.vang||0;enhancementStones+=r.da||0;
 if(r.xp)gainXp(r.xp);autoFarmStats.xp=cu; // thưởng không tính vào EXP/giờ của phiên Auto
 langLuu();
}
function chuThuong(r){var t=[];if(r.xp)t.push(vn(r.xp)+" EXP");if(r.vang)t.push(vn(r.vang)+" vàng");if(r.da)t.push(vn(r.da)+" đá");return t.join(" · ")}
function tenBai(b){return MAP_TEN[b.m]+(KHO[b.m]?" · "+KHO[b.m][b.k].ten:"")}

// Việc hằng ngày
function ngayNay(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function baiHopCap(){
 if(unlocked[10]&&character.level>=50&&TOC_DO[10][khoMoToi(10)].vang>TOC_DO[3][khoMoToi(3)].vang)return {m:10,k:khoMoToi(10)};
 if(unlocked[3]&&character.level>=35&&TOC_DO[3][khoMoToi(3)].vang>TOC_DO[2][khoMoToi(2)].vang)return {m:3,k:khoMoToi(3)};
 return unlocked[2]&&character.level>=20?{m:2,k:khoMoToi()}:unlocked[1]&&character.level>=10?{m:1,k:0}:{m:0,k:0}}
function thuongViec(){var r=thuongAuto(VIEC_PHUT,1,baiHopCap());r.da=VIEC_DA;return r}
function viecChon(ngay){ // cùng ngày và cùng danh sách việc làm được thì luôn ra cùng kết quả
 var h=2166136261,ds=VIEC.filter(function(v){return !v.khi||v.khi()}),i,j,t;for(i=0;i<ngay.length;i++)h=Math.imul(h^ngay.charCodeAt(i),16777619);
 function nn(){h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return (h>>>0)/4294967296}
 for(i=ds.length-1;i>0;i--){j=Math.floor(nn()*(i+1));t=ds[i];ds[i]=ds[j];ds[j]=t}
 return ds.slice(0,3).map(function(v){return {id:v.id,c:0,x:0}});
}
function viecDat(v){return v.c>=viecById[v.id].n}
function viecDem(id){
 viec.ds.forEach(function(v){
  if(v.id!==id||viecDat(v))return;v.c++;
  if(viecDat(v)){showToast("✔ Việc hôm nay: "+viecById[id].ten+" · nhận thưởng ở Bảng cáo thị");playSfx("level");questUiDirty=true}
 });
}
function viecTraRuong(){if(viec.ds.length&&!viec.xong&&viec.ds.every(function(v){return v.x})){viec.xong=1;ruong++}}
function nhanViec(v){
 if(viec.ds.indexOf(v)<0||!viecDat(v)||v.x)return null; // đánh dấu trước khi trả, nên không bao giờ trả hai lần
 var r=thuongViec();v.x=1;viecTraRuong();trao(r);questUiDirty=true;return r;
}
// Sang ngày mới: việc đã xong mà chưa nhận được trả nốt đúng một lần rồi mới đổi việc. Đồng hồ lùi trong một ngày thì giữ việc đang có.
function viecDoiNgay(){
 var n=ngayNay();if(!unlocked[0]||n===viec.ngay)return;
 if(viec.ngay&&n<viec.ngay&&Date.parse(viec.ngay)-Date.parse(n)<=864e5)return;
 var no=viec.ds.filter(function(v){return viecDat(v)&&!v.x}).map(nhanViec),cu=!!viec.ngay;
 viec={ngay:n,ds:viecChon(n),xong:0};saveCharacter();questUiDirty=true;
 if(no.length)showToast("Đã trả thưởng "+no.length+" việc của hôm trước · Bảng cáo thị có việc mới");else if(cu)showToast("📋 Bảng cáo thị có việc mới");
 if(lang.bang==="cao")veLang();
}
function moRuong(){
 if(ruong<1)return langBao("Chưa có Rương Ngày nào");
 if(inventory.length>=50)return langBao("Túi đồ đã đầy 50/50 ô. Rương vẫn được giữ lại");
 var lv=character.level,b=baiHopCap(),it=createDropItem(Math.random()<RUONG_TT?4:3,"",{map:b.m,ilvl:Math.max(1,Math.min(70,lv-2+Math.floor(Math.random()*4)))});
 ruong--;ruongMo++;inventory.push(it);langLuu();playSfx("level");questUiDirty=true;return langBao("Rương Ngày: "+it.name+" ["+rarityNames[it.rarity]+"] · cấp vật phẩm "+it.ilvl,true);
}

// Mọi món vào tay người chơi trong lúc cày đều qua đây (kể cả món bị tự bán ngay khi nhặt).
function nhatDuoc(it){
 if(boCua(it)&&it.rarity>=HL_RARITY)mnNoi("hoangKim");
 if((Number(it.rarity)||0)>=2)viecDem("do");
 if(!autoCombat)return;var c=autoFarmStats.tot;
 if(!c||it.rarity>c.r||it.rarity===c.r&&itemLevel(it)>c.i)autoFarmStats.tot={r:Number(it.rarity)||0,i:itemLevel(it),ten:it.name,hl:isHacLong(it)};
}

// Vắng mặt
function docMoc(){try{var v=Number(localStorage.getItem(MOC_KEY));return v>0?v:null}catch(e){return null}}
function ghiMoc(t){mocGhi=t;try{localStorage.setItem(MOC_KEY,String(t))}catch(e){}}
function baiVang(){
 var b=baiGan;if(!b)MAP_MO.forEach(function(i){if(mapKills[i]>0&&unlocked[i])b={m:i,k:0}});
 return b&&unlocked[b.m]?{m:b.m,k:KHO[b.m]&&khoMo(b.k,b.m)?b.k:0}:null;
}
// Chạy mỗi khung hình khi game đang mở. Khoảng cách tới lần chạy trước chính là thời gian vắng: tắt trang, ẩn trang hay máy ngủ đều như nhau.
// Mốc được đặt lại trước khi ghi thưởng chờ nhận, nên tải lại trang nhiều lần không nhận thêm.
function vangTick(){
 var nay=Date.now();if(mocRoi===null)mocRoi=docMoc()||nay;
 var ms=nay-mocRoi;if(ms>=VANG_TOI_THIEU*6e4)ms=nay-Math.max(mocRoi,docMoc()||0); // tab khác có thể vừa chơi
 mocRoi=nay;if(ms<0||ms>=6e4||nay-mocGhi>=5000||nay<mocGhi)ghiMoc(nay);
 if(ms>=VANG_TOI_THIEU*6e4&&baiVang()){vangPhut=Math.min(VANG_TOI_DA,vangPhut+Math.floor(ms/6e4));viecTimer=0;saveCharacter()}
 if(vangPhut&&!pb&&!langMo()&&!chatDangMo()&&!gamePaused())moLang("vang");
}
function nhanVang(){
 var b=baiVang(),p=vangPhut;vangPhut=0;if(!p||!b)return;
 var r=thuongAuto(p,VANG_TILE,b),lv=character.level;trao(r);playSfx("level");
 showToast("Thưởng vắng mặt: +"+chuThuong(r)+(character.level>lv?" · Lên cấp "+character.level:""));
}

// Thành tựu
function ttXet(){
 var moi=THANH_TUU.filter(function(a){return !ttDat[a.id]&&a.dem()>=a.n});if(!moi.length)return;
 moi.forEach(function(a){ttDat[a.id]=1});saveCharacter();questUiDirty=true;
 showToast(moi.length===1?"🏆 Thành tựu: "+moi[0].ten:"🏆 Đạt "+moi.length+" thành tựu");playSfx("level");
}
function nhanTT(a){if(ttDat[a.id]!==1)return false;ttDat[a.id]=2;trao(a);playSfx("level");questUiDirty=true;return langBao("🏆 "+a.ten+" · +"+chuThuong(a),true)}

function viecTick(dt){
 vangTick();
 if(autoCombat){var g=performance.now();if(autoFarmStats.luc)autoFarmStats.t+=Math.min(1,Math.max(0,(g-autoFarmStats.luc)/1000));autoFarmStats.luc=g} // giờ thật, bỏ quãng trang bị ẩn
 viecTimer-=dt;if(viecTimer>0)return;viecTimer=1;viecDoiNgay();ttXet();
 if(lang.bang==="cao"&&performance.now()-viecCham>600){var d=JSON.stringify([viec,ruong,ttDat,character.level]);if(d!==viecDau){viecDau=d;veLang()}} // không vẽ lại giữa lúc đang chạm
}
function viecCho(){return viec.ds.filter(function(v){return viecDat(v)&&!v.x}).length+ruong}
function ttCho(){return THANH_TUU.filter(function(a){return ttDat[a.id]===1}).length}
function moCaoThi(the){el("gameMenuClose").click();moLang("cao",the)}

// Vẽ
var CAO_THE=[["viec","VIỆC HÔM NAY"],["tt","THÀNH TỰU"]];
function veVang(p){
 var b=baiVang();if(!b||!vangPhut)return;
 var r=thuongAuto(vangPhut,VANG_TILE,b),c=mk("div","qCard on");
 c.appendChild(mk("b","","Thiếu hiệp đã vắng mặt "+chuPhut(vangPhut)+(vangPhut>=VANG_TOI_DA?" (mức tối đa)":"")));
 c.appendChild(mk("div","qDim","Tính "+Math.round(VANG_TILE*100)+"% tốc độ Auto ở "+tenBai(b)+". Không có đồ rơi, treo Auto thật vẫn lời hơn."));
 [[r.xp,"EXP"],[r.vang,"vàng"],[r.da,"Đá Cường Hóa"]].forEach(function(x){if(x[0])c.appendChild(mk("div","qReward vangDong","+"+vn(x[0])+" "+x[1]))});
 p.appendChild(c);p.appendChild(langNut("NHẬN THƯỞNG",dongLang,"langChinh"));
}
function chuPhut(m){var g=Math.floor(m/60);m=Math.floor(m%60);return (g?g+" giờ":"")+(g&&m?" ":"")+(m||!g?m+" phút":"")}
function thanhTien(c,n){var o=mk("div","viecThanh"),i=mk("div");i.style.width=Math.min(100,c/n*100)+"%";o.appendChild(i);return o}
function veViec(p){
 if(!viec.ds.length){p.appendChild(langGhi("Chưa có việc nào. Hãy gặp Trưởng thôn Lưu Bá để mở đường tới Đào Nguyên trước."));return}
 var r=thuongViec(),con=viec.ds.filter(function(v){return !v.x}).length;
 p.appendChild(langGhi("Ba việc mới lúc 0 giờ mỗi ngày, tự đếm khi bạn chơi. Thưởng mỗi việc: "+chuThuong(r)+"."));
 viec.ds.forEach(function(v){
  var d=viecById[v.id],c=mk("div","qCard"+(viecDat(v)&&!v.x?" on":"")),t=mk("div","qTitle");
  t.appendChild(mk("b",v.x?"qOk":"",(v.x?"✔ ":"")+d.ten));t.appendChild(mk("span","",v.x?"Đã nhận":v.c+"/"+d.n));c.appendChild(t);
  c.appendChild(mk("div","qDim",d.o));if(!v.x)c.appendChild(thanhTien(v.c,d.n));
  if(viecDat(v)&&!v.x)c.appendChild(langNut("NHẬN THƯỞNG",function(){var q=nhanViec(v);if(q){playSfx("level");langBao("+"+chuThuong(q)+(ruong&&viec.xong?" · Xong cả ba, có Rương Ngày!":""),true)}},"langChinh"));
  p.appendChild(c);
 });
 var c=mk("div","qCard"+(ruong?" on":""));c.appendChild(mk("b","","🎁 Rương Ngày"+(ruong>1?" ×"+ruong:"")));
 c.appendChild(mk("div","qDim","Một món Sử Thi hoặc Truyền Thuyết đúng cấp của bạn. "+(viec.xong?"Hôm nay đã nhận đủ.":"Còn "+con+" việc nữa để có rương.")));
 if(ruong)c.appendChild(langNut("MỞ RƯƠNG",moRuong,"langChinh"));p.appendChild(c);
}
function veThanhTuu(p){
 var xong=THANH_TUU.filter(function(a){return ttDat[a.id]}).length;p.appendChild(langGhi("Đã đạt "+xong+"/"+THANH_TUU.length+". Mỗi mốc thưởng một lần."));
 THANH_TUU.slice().sort(function(a,b){function k(x){return ttDat[x.id]===1?0:ttDat[x.id]?2:1}return k(a)-k(b)}).forEach(function(a){
  var s=ttDat[a.id],n=Math.min(a.n,a.dem()),c=mk("div","qCard"+(s===1?" on":"")),t=mk("div","qTitle");
  t.appendChild(mk("b",s?"qOk":"",(s?"🏆 ":"")+a.ten));t.appendChild(mk("span","",s===2?"Đã nhận":s?"Đạt":vn(n)+"/"+vn(a.n)));c.appendChild(t);
  c.appendChild(mk("div","",a.mo));c.appendChild(mk("div","qReward","Thưởng: "+chuThuong(a)));if(!s)c.appendChild(thanhTien(n,a.n));
  if(s===1)c.appendChild(langNut("NHẬN THƯỞNG",function(){nhanTT(a)},"langChinh"));p.appendChild(c);
 });
}
function theCaoThi(root){ // thẻ tóm tắt ở đầu Sổ nhiệm vụ
 var c=mk("div","qCard"+(viecCho()+ttCho()?" on":""));c.appendChild(mk("b","","📋 Bảng cáo thị · việc hôm nay"));
 if(!viec.ds.length)c.appendChild(mk("div","qDim","Có việc sau khi mở Đào Nguyên."));
 viec.ds.forEach(function(v){var d=viecById[v.id];c.appendChild(mk("div",viecDat(v)?"qOk":"",(viecDat(v)?"✔ ":"• ")+d.ten+" "+v.c+"/"+d.n+(v.x?" · đã nhận":"")))});
 [["XEM VÀ NHẬN THƯỞNG"+(viecCho()?" ("+viecCho()+")":""),"viec"],["THÀNH TỰU"+(ttCho()?" ("+ttCho()+")":""),"tt"]].forEach(function(x){var b=mk("button","",x[0]);b.type="button";b.style.marginRight="7px";b.onclick=function(){moCaoThi(x[1])};c.appendChild(b)});
 root.appendChild(c);
}
// Phần thêm của bảng Auto: tốc độ theo giờ tính trên giờ thật của phiên
function thongKePhien(a){
 var t=a.t||0,h=t/3600,s="<br>Thời gian phiên: "+chuPhut(t/60);
 if(t<60)s+="<br>Tốc độ mỗi giờ: đang đo, cần 1 phút";
 else{
  var x=a.xp/h;s+="<br>Vàng/giờ: <b>"+vn((a.gold+(a.sellGold||0))/h)+"</b> · EXP/giờ: <b>"+vn(x)+"</b><br>";
  s+=character.level>=70?"Đã đạt cấp tối đa":x>0?"Lên Lv."+(character.level+1)+" sau khoảng "+chuPhut(Math.max(1,Math.ceil((xpForNext()-character.xp)/x*60))):"Chưa có EXP để ước tính";
 }
 s+="<br>Boss đã hạ: "+(a.boss||0)+"<br>Món tốt nhất: ";
 return s+(a.tot?"<b style='color:"+rarityColors[a.tot.r]+"'>"+a.tot.ten+"</b> · "+rarityNames[a.tot.r]+(a.tot.hl?"":" · cấp "+a.tot.i):"chưa có");
}
window.addEventListener("pointerdown",function(){viecCham=performance.now()},true);
window.addEventListener("pointerdown",function(){if(player.dead)respawn()});
el("debug").style.display="none";el("hud").addEventListener("click",function(){debug=!debug;el("debug").style.display=debug?"block":"none"});
