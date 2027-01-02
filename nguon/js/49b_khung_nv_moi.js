/*KHUNG_NV_BAT_DAU*/
// =====================================================================
// GÓI v6.57 — KHUNG DÙNG CHUNG cho các nhân vật vẽ bằng ô ảnh rời (Ôn Hạc, Hồ Ly)
// nvHinhDung: mọi nhân vật đều chạy, dựng hình cho màn chọn. nvKhung, nvKhungTruyen: chỉ gọi khi đang chơi nhân vật đó.
// Tệp nhân vật chỉ giữ phần riêng: bảng số C, bảng chiêu, cách ra chiêu, Auto, cách vẽ người, lời thoại.
// =====================================================================
var NV_LUOI_HANG=["idle","run","attack","hit","death","skill"];
function nvCoAnh(i){return !!i&&(i.getContext?i.width>0:i.complete&&i.naturalWidth>0)}
// ma: mã hình · A: gói ảnh · L: lưới động tác của màn chọn · lop: các tấm phải tải · ve(c,anh,k,t): vẽ một dáng, người cao 300, gốc ở bàn chân
function nvHinhDung(ma,A,L,lop,ve){
 var q=.62;SKIN_NHO[ma]=A.i.mat;HERO_SKIN[ma]={q:q,cw:260,ch:226,chanX:124,chanY:204,cao:300*q*82/90,src:A.nv.u};
 var _nap=skinNap;skinNap=function(m){
  if(m!==ma)return _nap(m);var s=HERO_SKIN[ma],o=skinSan[ma];if(!o){o=skinSan[ma]={anh:null,t:{},s:s,S:s};lop.forEach(function(k){o.t[k]=newImg(A[k].u)})}
  if(!o.anh&&lop.every(function(k){return nvCoAnh(o.t[k])})){var c=document.createElement("canvas"),g;c.width=s.cw*6;c.height=s.ch*6;g=c.getContext("2d");g.imageSmoothingQuality="high";
   NV_LUOI_HANG.forEach(function(h){L[h].forEach(function(k,i){g.save();g.beginPath();g.rect(i*s.cw,SKIN_HANG[h]*s.ch,s.cw,s.ch);g.clip();g.translate(i*s.cw+s.chanX,SKIN_HANG[h]*s.ch+s.chanY);g.scale(s.q,s.q);ve(g,o.t,k,h==="idle"?i*Math.PI/2:0);g.restore()})});o.anh=c;o.t=null}
  return o.anh?o:null}}

// T: {nv, ma, ten, A, lop, C, nhanh, chieu, dex, mau:[mực,sáng,phụ], vach, tlFx, ve, pose, don, am, ...}. Trả về bộ hàm K cho tệp nhân vật dùng
function nvKhung(T){
var A=T.A,C=T.C,I=A.i,ANH={},MT=T.mau,muc=MT[0];
var S={ten:[],may:[],a:null,don:null,n:0,hu:[],sau:[],bong:[],hat:[],day:[],keo:[],tung:[],pose:"dung0",gio:0,toi:0,mat:1};
var TL=88/300;T.lop.concat("fx").forEach(function(k){ANH[k]=newImg(A[k].u)});
function rnd(a,b){return a+Math.random()*(b-a)}
function kep(v,a,b){return Math.max(a,Math.min(b,v))}
function chan(){return player.y+player.h}
function giua(){return player.x+player.w/2}
function nguc(){return chan()-53}
function rank(id){return skillRank(id)}
function tran(){return !!(pb&&pb.moMan)}
function huong(){return player.skillCast&&player.skillCast.face||player.face||1}

// ----- 1. Kỹ năng -----
skillBranches.length=0;T.nhanh.forEach(function(b){skillBranches.push(b)});
skillDefs.length=0;T.chieu.forEach(function(d){d.step=d.ult?8:2;d.max=d.ult?3:5;if(d.kind==="active"){d.impact=.01;d.mobile=false}skillDefs.push(d)});
Object.keys(skillById).forEach(function(k){delete skillById[k]});skillDefs.forEach(function(d){skillById[d.id]=d;KN_ANH[d.id]={icon:I[d.ic]}});
skillById.scale=skillById[T.thay.scale];skillById.dash=skillById[T.thay.dash];KN_ANH.scale=Object.assign({},KN_ANH.scale,{icon:KN_ANH[T.thay.scale].icon}); // tên cũ mà phần chung còn gọi
selectedSkill=T.chieu[0].id;KHIEN_LOP[0][1]=MT[1];
T.am.forEach(function(a){var q=HIEU_AM["kn_"+a[1]];if(q)HIEU_AM["kn_"+a[0]]=q});
var _knAnh=knAnh;knAnh=function(id){return skillById[id]&&id!=="scale"&&id!=="dash"?ANH.fx:_knAnh(id)};
veKnGom=function(){};
Object.keys(skillActions).forEach(function(k){delete skillActions[k]});
skillDefs.forEach(function(d){if(d.kind==="active")skillActions[d.id]=function(q,r){T.lam[d.id](q,r)}});

// ----- 2. Chỉ số: nhân vật DEX mượn công thức chung, đổi tạm chỉ số gốc rồi trả lại; STR trên đồ tính thành DEX -----
function dex(){return character.dex+equippedStat("str")}
function muon(doi,f){var c=character,g=[c.str,c.int,c.dex];try{doi(c);return f()}finally{c.str=g[0];c.int=g[1];c.dex=g[2]}}
var _ad=attackDamage,_sd=skillDamage,_cc=critChance,_ms=moveSpeed,_mh=maxHp,_mm=maxMp,_mr=mpRegen;
attackDamage=function(){return muon(function(c){c.str=5+((T.dex?c.dex:c.str)-5)*C.cong},_ad)};
if(T.dex){
 skillDamage=function(){return muon(function(c){c.int=0},_sd)};
 critChance=function(){return Math.min(.55,muon(function(c){c.dex=5+(dex()-5)*C.dex/.004},_cc))};
 moveSpeed=function(){return muon(function(c){c.dex=Math.min(35,c.dex)},_ms)};
 STAT_LABEL.forEach(function(s){if(s[0]==="str")s[1]="DEX"});
 el("strVal").parentNode.style.display="none";document.querySelector("#charPanel .statFoot").innerHTML="DEX: tăng công, chí mạng, tốc chạy<br>VIT: tăng HP tối đa · INT: tăng nội lực";
 var themDex=function(){var v=+equippedStat("str").toFixed(1);return character.dex+(v?" (+"+v+")":"")},_ucui=updateCharacterUI,_tui=renderTuiChiSo;
 updateCharacterUI=function(){_ucui();el("dexVal").textContent=themDex()};
 renderTuiChiSo=function(){_tui();Array.prototype.forEach.call(el("tuiChiSo").children,function(d){var t=d.firstChild.textContent;if(t==="STR")d.style.display="none";if(t==="DEX")d.lastChild.textContent=themDex()})};
}
if(C.mau!==1)maxHp=function(){return Math.round(_mh()*C.mau)};
var _pd=physicalDamage;physicalDamage=function(){return Math.round(_pd()*C.thuong)};
var _td=tuongDon;tuongDon=function(k,lv){return _td(k,lv)/C.thuong}; // danh tướng giữ nguyên sức
(function(){var kn=document.querySelector("#skillPanel .skillHead span");kn.innerHTML=kn.innerHTML.replace("VÕ TƯỚNG",T.ten.toUpperCase())})();

// ----- 3. Hiệu ứng: ô ảnh theo lưới 333. o: tâm ô ở (x,y) · dat_: vạch đất trong ô nằm đúng mặt đất. S.sau vẽ sau lưng người, S.hu vẽ trước người -----
function ve_(c,k,x,y,s,a){if(!nvCoAnh(ANH.fx)||a<=0)return;var q=A.fx.m[k],z=s/T.tlFx;c.save();if(a!==undefined)c.globalAlpha*=Math.min(1,a);c.drawImage(ANH.fx,q[0],q[1],q[2],q[3],x,y,q[2]*z,q[3]*z);c.restore()}
function o(c,k,x,y,B,a){var f=A.fx.o[k],s=B/333;ve_(c,k,x-B/2+f[0]*s,y-B/2+f[1]*s,s,a)}
function dat_(c,k,x,y,B,a){var f=A.fx.o[k],s=B/333;ve_(c,k,x-B/2+f[0]*s,y+(f[1]-T.vach[k])*s,s,a)}
function mo(k){return k>.6?(1-k)*2.5:1}
function kh(k,ds){return ds[Math.min(ds.length-1,Math.floor(k*ds.length))]}
function chop(x,y,l,ve,duoi,m){var f={t:0,l:l,x:x,y:y,m:m||huong(),ve:ve};if(S.hu.length+S.sau.length<90)(duoi?S.sau:S.hu).push(f);return f}
function hatThem(p){if(S.hat.length<170)S.hat.push(p)}
function toe(x,y,n,m){for(var i=0;i<n;i++)hatThem({x:x,y:y,vx:rnd(-170,190)*m,vy:rnd(-190,60),t:0,l:rnd(.2,.42),r:rnd(1,2.3),m:MT[Math.floor(Math.random()*3)],g:420})}
function bui(x,y,n,r){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y,vx:rnd(-110,110),vy:-rnd(90,300),t:0,l:rnd(.4,.7),r:rnd(1.4,3.4),m:i%3?"#7b6448":"#2c2219",g:760})}
function tan(x,y,n,r,m){for(var i=0;i<n;i++)hatThem({x:x+rnd(-r,r),y:y+rnd(-r,r)*.5,vx:rnd(-20,20),vy:-rnd(20,70),t:0,l:rnd(.3,.6),r:rnd(1,2.4),m:m||MT[1],g:-60})}
function bongMo(k){S.bong.push({t:0,l:.34,k_:S.pose,x:giua(),y:chan()-caoBay(),m:huong(),k:k||1})}
function rung(n){shakePower=Math.max(shakePower,n)}
function trongMan(x){return x>camera-140&&x<camera+W+140}
function caoBay(){return S.a&&S.a.cao?S.a.cao(S.a.t):0}

// ----- 4. Mục tiêu, sát thương, khống chế, tầng ấn. X_, Y_, D_: tâm và mặt đất hiện tại của mục tiêu -----
function X_(t){return t.ref.x+t.ref.w/2}
function Y_(t){return t.ref.y+t.ref.h/2}
function D_(t){var q=t.ref;return q.fly?floorUnder(X_(t),q.y+q.h):q.y+q.h}
function to_(t){return t.kind==="boss"||!!t.ref.laBoss}
function lon(t){return to_(t)||tinhAnh(t.ref)||!!t.ref.anTu}
function nang(t){var q=t.ref;return t.kind!=="mob"||!!(q.laBoss||q.vat||q.bmNo)} // không kéo, đẩy, hất được
function lechY(t,y){var c=Math.abs(Y_(t)-y);return to_(t)?Math.max(0,c-55):c}
function gan(tam,cao,x,dat){x=x===undefined?giua():x;var y=(dat===undefined?chan():dat)-player.h/2;return skillTargets().filter(function(t){return Math.abs(t.x-x)<=tam+t.ref.w*.35&&lechY(t,y)<=cao}).sort(function(a,b){return Math.abs(a.x-x)-Math.abs(b.x-x)})}
function truoc(tam,cao,lui){var d=huong(),x=giua();return gan(tam,cao).filter(function(t){return (t.x-x)*d>=-(lui||22)-t.ref.w*.5})}
function soAn(q){return q.nkAT>S.gio&&q.hp>0?q.nkA||0:0}
function ganAn(t,n){var q=t.ref;if(!(q.hp>0)||q.vat)return;q.nkA=Math.min(C.an.toi,soAn(q)+n);q.nkAT=S.gio+C.an.giay}
function xoaAn(q){q.nkA=0}
function dayLui(t,v,x0){var q=t.ref;if(nang(t)||!v)return;S.day=S.day.filter(function(k){return k.o!==q});S.day.push({o:q,v:v*(x0===undefined?huong():t.x>=x0?1:-1)})}
function giu(t,s){var q=t.ref;if(!(q.hp>0)||t.kind==="add")return;if(to_(t)){q.nkT=Math.max(q.nkT||0,s*2);return}if(q.vat||q.bmNo)return;if(lon(t))s*=.5;q.stunT=Math.max(q.stunT||0,s)}
function cham(t,s){var q=t.ref;if(!(q.hp>0)||t.kind==="add")return;if(to_(t))q.nkT=Math.max(q.nkT||0,s);else q.slowT=Math.max(q.slowT||0,s)}
function giam(t,s){if(t.kind==="boss")t.ref.armorBreakTimer=Math.max(t.ref.armorBreakTimer||0,s);else t.ref.nkG=Math.max(t.ref.nkG||0,S.gio+s)} // giảm giáp: chịu thêm 25%, boss dùng chung Phá Giáp
// kéo về x1 trong l giây, cả quái đang bay: kéo sát đất rồi ghim lại thêm 1 giây
function keoVe(t,x1,l){var q=t.ref,g;if(nang(t)||!(q.hp>0))return false;g=gioiHan(q);x1=kep(x1-q.w/2,g[0],g[1]);S.day=S.day.filter(function(k){return k.o!==q});S.keo=S.keo.filter(function(k){return k.o!==q});S.keo.push({o:q,t:0,l:l,x0:q.x,x1:x1,y0:q.y,y1:q.fly?Math.min(chan(),D_(t))-q.h:q.y});q.stunT=Math.max(q.stunT||0,l+.1);if(q.fly){q.meT=Math.max(q.meT||0,l+1);q.haK=T.ma;q.stunT=Math.max(q.stunT,l+(lon(t)?.5:1))}return true}
function hatTung(t,cao){var q=t.ref;if(nang(t)||q.fly||q.pb||!(q.hp>0)||S.tung.some(function(k){return k.o===q}))return;S.tung.push({o:q,t:0,l:.5,y0:q.y,cao:cao})}
function haTung(){S.tung.forEach(function(k){k.o.y=k.y0});S.tung=[]}
// fx: day đẩy lùi (px/giây), tu đẩy ra từ điểm này, an số tầng, giu đứng yên, cham chậm, giam giảm giáp, im không vẽ vệt trúng, lang không tiếng, rung, deu không giảm theo số quái
function danh(ds,id,mult,fx){var n=0;fx=fx||{};ds.forEach(function(t){if(!targetAlive(t))return;var x=X_(t),y=Y_(t),q=t.ref,m=(n>=C.dong[0]&&!fx.deu?mult*C.dong[1]:mult)*(t.kind!=="boss"&&q.nkG>S.gio?1.25:1)*(T.nhan?T.nhan(t,id):1);if(!hitSkillTarget(t,id,m,{dir:0}))return;n++;
  if(n<6){toe(x,y+rnd(-10,10),fx.im?2:4,x>=giua()?1:-1);if(!fx.im)trungVe(x,y,0)}
  if(q.hp>0){if(fx.an)ganAn(t,fx.an);if(fx.day)dayLui(t,fx.day,fx.tu);if(fx.giu)giu(t,fx.giu);if(fx.cham)cham(t,fx.cham);if(fx.giam)giam(t,fx.giam)}});if(n){if(!fx.lang)playSfx("hit");rung(fx.rung||2.5)}return n}
function trungVe(x,y,crit){var g=rnd(-.3,.3);chop(x,y,.22,function(c,k){c.rotate(g);o(c,k>.6?"vt5":crit?"vt4":"vt3",0,0,crit?96:78,mo(k))},0,x>=giua()?1:-1)}
// Đòn thường: tính như phần chung, một lần hút máu và Long Ảnh cho mỗi đòn
function trungThuong(t,n,hs){
 if(!targetAlive(t))return false;var q=t.ref,b=t.kind==="boss",crit=rollCritical(),d=finalHitDamage(physicalDamage()*C.lan[n]*(hs||1)*(!b&&q.nkG>S.gio?1.25:1)*(T.nhan?T.nhan(t,""):1),crit,b),khien=t.kind==="mob"&&khienChan(q),ket=n===2,truocHp=q.hp;
 if(khien)d=Math.max(1,Math.round(d*(1-MOB_X[q.species].chan*(C.xuyenKhien||1))));mnDanh=true;
 if(t.kind!=="add"){baoNoTrung(q);klTrung(q);phTrung(q);ctTrung(q);if(!b)d=anTuNhanDon(q,d);d=dkChia(q,b?"boss":"mob",d)}
 pheTrungDon(q,1);
 if(b){damageBoss(d,false,true);if(ket&&!boss.dead)boss.armorBreakTimer=Math.max(boss.armorBreakTimer||0,3.5)}
 else{if(t.kind==="add")ghiST(Math.min(q.hp,d));q.hp-=d;q.hitFlash=crit?.28:.2;q.hitStun=Math.max(q.hitStun||0,.09)}
 floatDamage(X_(t),q.y-12,d,crit?"#ffe16b":khien?"#b9c3cc":MT[1]);toe(X_(t),Y_(t),crit?6:3,X_(t)>=giua()?1:-1);trungVe(X_(t),Y_(t),crit);playSfx(crit?"chiMang":"hit");
 player.mp=Math.min(maxMp(),player.mp+C.mpDon);lifeSteal(Math.min(truocHp,d));tryHacLongProc();
 if(q.hp<=0){if(t.kind==="mob"){if(q.deadAt===undefined)q.deadAt=0;handleMobKill(q)}}else if(!b)dayLui(t,ket?60:22);return true}
function hen(t,fn){later(t,function(){if(!player.dead)fn()})}
function gomTam(xa,r){var b=null,bn=-1,d=huong(),x=giua(),ds=gan(xa+20,90);ds.forEach(function(t){var e=(t.x-x)*d;if(e<-30||e>xa)return;var n=to_(t)?2:0;ds.forEach(function(z){if(Math.abs(z.x-t.x)<r)n++});if(n>bn){bn=n;b=t.x}});return kep(b===null?x+d*Math.min(xa,150):b,30,map().width-30)}
function gioiHan(q){if(q.pb)return [12,PB_CUA-q.w-12];var f=q.plat&&map().platforms[q.plat];return f?[f.x+4,f.x+f.w-q.w-4]:[12,map().width-q.w-12]}
function bien(){var f=playerPlatform(),p=f>0&&map().platforms[f];return p?[p.x+10,p.x+p.w-10]:pb?[24,PB_CUA-24]:[40,map().width-40]}
function toi(x){var b=bien();player.x=kep(x,b[0],b[1])-player.w/2} // dời người trong chiêu, không ra khỏi bệ, cửa phó bản hay mép map
function choDung(x){var b=bien();return kep(x,b[0],b[1])}
function lyDo(id){return player.climbing?"Không ra chiêu khi đang leo thang":!player.ground&&!(T.trenKhong||{})[id]?"Đứng trên mặt đất mới ra được chiêu này":""}
var _ready=skillReady;skillReady=function(id){return (T.sanRieng&&T.sanRieng(id)||_ready(id))&&!lyDo(id)};
var _cast=castSkill;castSkill=function(ix){
 var id=skillSlots[ix],d=id&&skillById[id];if(d&&!player.dead&&!dialogOpen&&!(skillCd[id]>0)){if(T.truocRa)T.truocRa(id,d);if(!player.skillCast){var l=lyDo(id);if(l){if(!autoCombat)showToast(l);return false}}}
 var dir=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)||touchDir;if(d&&dir&&!player.skillCast&&!player.dead&&!dialogOpen)player.face=dir;return _cast(ix)};

// ----- 5. Ra chiêu, đánh thường. cao: độ cao lúc bay chỉ để vẽ, nằm trong chiêu nên chiêu dứt hay bị ngắt là chân về đất ngay -----
function lam(id,dur,keys,ev,them){S.a=Object.assign({id:id,t:0,i:0,dur:dur,keys:keys,ev:ev},them||{});S.don=null}
// trả về nhát 0..2, hoặc -1 khi chưa đánh được
function batDon(nhip){
 if(dialogOpen||player.dead||player.cd>0||player.blocking||player.skillCast||player.climbing)return -1;
 if(!(player.comboWindow>0))S.n=0;var n=S.n;S.n=(n+1)%3;player.comboIndex=n+1;player.comboWindow=1;
 player.attackStage=n+1;player.atk=.34;player.cd=nhip[n];player.attackResolved=false;player.attackFacing=player.face||1;S.don={n:n,t:0};S.a=null;pheRaDon();dkRa(n+1);return n}
attack=function(){T.danhThuong()};
resolvePlayerAttack=function(){if(player.attackResolved)return;player.attackResolved=true;xbChem(player.face||1)};
var _ne=dodge;dodge=function(){_ne();if(player.dodgeTime>0){S.a=null;S.don=null}};
tmVet=function(){return true};
[1,2,3].forEach(function(i){DD_THE[i]={nho:["attack",0,0,0,0],gong:["attack",0,0,0,0],vung:["attack",1,0,0,0],cham:["attack",1,0,0,0],thu1:["attack",1,0,0,0],thu2:["attack",0],giu:36,thu:80}});DD_MUI[T.ma]=[40,-60];

// ----- 6. Mỗi khung hình -----
function quaiTick(dt){mobs.forEach(function(q){if(!(q.hp>0)){q.nkA=0;return}if(q.haK===T.ma&&!(q.meT>0))q.haK="";if(q.nkT>0){q.nkT-=dt;if(q.tg>.1)q.tg-=dt*.25}});if(boss&&!boss.dead&&boss.nkT>0){boss.nkT-=dt;if(boss.attackTimer>0)boss.attackTimer+=dt*.25}
 S.keo=S.keo.filter(function(k){var q=k.o,u;if(!(q.hp>0))return false;k.t+=dt;u=Math.min(1,k.t/k.l);u=u*(2-u);q.x=k.x0+(k.x1-k.x0)*u;if(q.fly)q.y=k.y0+(k.y1-k.y0)*u;return k.t<k.l});
 S.tung=S.tung.filter(function(k){var q=k.o;k.t+=dt;if(!(q.hp>0)||k.t>=k.l){q.y=k.y0;return false}q.y=k.y0-k.cao*Math.sin(Math.PI*k.t/k.l);return true})}
function thoi(){S.a=S.don=null;S.ten=[];S.may=[];S.day=[];S.keo=[];haTung()}
var _uss=updateSkillSystem;updateSkillSystem=function(dt){
 _uss(dt);
 if(player.dead&&(S.a||S.ten.length||S.may.length||S.keo.length||S.tung.length))thoi();
 [S.hu,S.sau,S.bong].forEach(function(m){for(var i=m.length-1;i>=0;i--){var f=m[i];f.t+=dt;if(f.t>=f.l)m.splice(i,1)}});
 for(var i=S.hat.length-1;i>=0;i--){var q=S.hat[i];q.t+=dt;if(q.t>=q.l){S.hat.splice(i,1);continue}q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
 if(S.don){S.don.t+=dt*attackSpeed();if(S.don.t>(S.don.n===2?.46:.36))S.don=null}
 S.toi+=((S.a&&S.a.toi||0)-S.toi)*Math.min(1,dt*8);
 if(dialogOpen||player.dead)return;
 S.gio+=dt;if(T.buoc)T.buoc(dt);
 S.day=S.day.filter(function(k){if(!(k.o.hp>0))return false;var g=gioiHan(k.o),x=k.o.x+k.v*dt;k.o.x=k.v>0?Math.max(k.o.x,Math.min(x,g[1])):Math.min(k.o.x,Math.max(x,g[0]));k.v*=Math.pow(.004,dt);return Math.abs(k.v)>6});
 quaiTick(dt);
 var a=S.a;if(a){a.t+=dt;if(a.nham)player.hitStun=0;if(a.cap)a.cap(a.t,dt);while(a.i<a.ev.length&&a.t>=a.ev[a.i][0]){a.ev[a.i][1]();a.i++;if(S.a!==a)return}
  if(a.t>=a.dur||!player.skillCast&&(Math.abs(player.vx)>30&&player.ground&&!a.cap||player.atk>0||player.dodgeTime>0||player.hitStun>0))S.a=null}
};
var _hap=absorbDamage;absorbDamage=function(n){if(hkBia)return _hap(n);if(player.skillCast&&skillById[player.skillCast.id].ult)n*=1-C.nham;if(T.nhanDon&&n>0)n=T.nhanDon(n);return _hap(n)};
knVoKhien=function(){if(!player.dead&&T.voKhien)T.voKhien()};
var _clear=clearSkillRuntime;clearSkillRuntime=function(){_clear();thoi();S.hu=[];S.sau=[];S.bong=[];if(T.xoa)T.xoa()};

// ----- 7. Vẽ người, hiệu ứng, danh hiệu -----
function tinhPose(p,now,moving,air){
 if(p.dead){if(!p.deathAt)p.deathAt=now;var k=(now-p.deathAt)/1000;return "guc"+(k<.24?0:k<.55?1:k<.9?2:k<1.25?3:4)}p.deathAt=0;
 var a=S.a;if(a){var i=0;while(i<a.keys.length-1&&a.t>=a.keys[i+1][0])i++;return a.keys[i][1]}
 if(p.hitStun>0)return p.hitStun>.1?"dau1":"dau0";
 if(p.dodgeTime>0)return T.pose.ne[p.dodgeTime>.06?0:1];if(S.don){var d=T.pose.don[S.don.n];return S.don.t<d[2]?d[0]:d[1]}
 if(p.blocking)return T.pose.do_;if(p.climbing)return T.pose.leo[Math.floor(p.y/14)%2];if(air)return p.vy<60?"nhay1":"nhay2";
 if(moving)return "chay"+Math.floor(now*Math.max(60,Math.abs(p.vx))/T.pose.sai%1*T.pose.chay);if(p.landFx>.1)return "nhay3";return "dung0"}
function vongDh(c,n,t,truocNguoi){if(!n)return;var cuoi=n>=7;n=cuoi?10:n;for(var i=0;i<n;i++){var g=t*(cuoi?1.5:1.1)+i*Math.PI*2/n,Y=Math.sin(g);if(Y>0!==truocNguoi)continue;c.save();c.translate(Math.cos(g)*34,-50+Y*9+Math.sin(t*1.7+i*2.1)*7+(i%3-1)*9);c.globalAlpha*=Y>0?.95:.6;T.dhVe(c,t+i);c.restore()}}
skinMa=function(){return T.ma};dhMaCua=function(){return T.ma};mdSkin=function(){return T.ma};asBac=function(){return 0};asSau=function(){return false};
veHero=function(c,p,now,moving,air){
 if(!T.lop.every(function(k){return nvCoAnh(ANH[k])}))return false;var f=p.skillCast&&p.skillCast.face||(p.atk>0?p.attackFacing:0)||p.face||1,k=S.pose=tinhPose(p,now,moving,air),song=!p.dead,t=now/1000,n=tran()?0:danhHieu.mo;S.mat=f;c.save();c.translate(0,SKIN_CHAN-(song?caoBay():0));c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 if(song)vongDh(c,n,t,false);c.save();c.scale(f<0?-1:1,1);if(p.dodgeTime>0)c.globalAlpha*=.75;c.save();c.scale(TL,TL);T.ve(c,ANH,k,k==="dung0"?t*3.1:0,vkDang());c.restore();if(song&&T.veThem)T.veThem(c,k);c.restore();if(song)vongDh(c,n,t,true);c.restore();return true};
function veBong(b){if(!nvCoAnh(ANH.nv))return;var q=A.nv.m[b.k_],m=A.nvm[b.k_],z=T.tlNv;ctx.save();ctx.globalAlpha=Math.max(0,1-b.t/b.l)*.28*b.k;ctx.translate(b.x,b.y);ctx.scale(b.m*TL,TL);ctx.drawImage(oMau(ANH.nv,MT[2],q),0,0,q[2],q[3],-m[0],-m[1],q[2]/z,q[3]/z);ctx.restore()}
function lop(m){m.forEach(function(f){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.m,1);f.ve(ctx,Math.min(1,f.t/f.l),f);ctx.restore()})}
var _veTren=veHkTren;veHkTren=function(base){ // sau lưng người
 _veTren(base);ctx.save();if(S.toi>.01){ctx.fillStyle="rgba(14,8,10,"+S.toi+")";ctx.fillRect(camera-80,-1200,W+160,2400)}ctx.translate(0,base-420);ctx.imageSmoothingQuality="medium";if(T.veSau)T.veSau(ctx);lop(S.sau);S.bong.forEach(veBong);ctx.restore()};
veKnTruoc=function(){ctx.save();ctx.imageSmoothingQuality="medium";if(T.veTruoc)T.veTruoc(ctx);
 lop(S.hu.slice());S.hat.forEach(function(q){ctx.globalAlpha=Math.min(1,(1-q.t/q.l)*2);ctx.fillStyle=q.m;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()});ctx.restore()};
Object.keys(SKIN_NHO).forEach(function(k){SKIN_NHO[k]=I.mat});
var SO=["Một","Hai","Ba","Bốn","Năm","Sáu"],DS=NV_TEN_DH[T.nv],TEN_CU=DANH_HIEU.map(function(m){return m.ten});DANH_HIEU.forEach(function(m,i){m.ten=DS[i]});
function dhMo(n){return n>=7?T.dhLoi[2]:SO[Math.max(0,n-1)]+" "+T.dhLoi[1]+" bay quanh người."}
var _dhVe=dhVe;dhVe=function(){_dhVe();var p=el("dhPane"),t=p.querySelector(".dhTu");if(!t)return;var a=t.previousSibling;if(a)a.remove();t.remove();p.appendChild(mk("h4","",T.dhLoi[0]));p.appendChild(mk("div","dhKe",danhHieu.mo?dhMo(danhHieu.mo):"Mỗi danh hiệu thêm một "+T.dhLoi[1]+" bay quanh người."))};
var _dhMung=dhMung;dhMung=function(m){_dhMung(m);var s=el("dhMung").querySelector("span");if(s)s.textContent=dhMo(Math.max(1,danhHieu.mo))+" +1% HP, +1% công"};

// ----- 8. Vũ khí: cùng chỉ số, đổi tên và hình; cây đang mặc hiện trên tay. T.boVk: theo món của bộ · T.thuongVk: theo phẩm · T.pheVk: theo phe -----
function doiDex(s){return T.dex?s.replace(/\bSTR\b/g,"DEX"):s}
Object.keys(BO).forEach(function(id){var b=BO[id];Object.keys(T.boVk).forEach(function(k){if(!b.mon[k])return;b.mon[k].name=T.boVk[k][1];BO_ANH[k]=I["d"+T.boVk[k][0]];BO_IMG[k]=newImg(BO_ANH[k])});b.thuong.forEach(function(t){t.text=doiDex(t.text)});if(b.rieng)b.rieng=doiDex(b.rieng)});
Object.keys(T.pheVk).forEach(function(q){if(PHE_ANH[q]){var u=I["d"+T.pheVk[q][0]];PHE_ANH[q].weapon=u;PHE_IMG[q].weapon=newImg(u)}});
var vkAnh={};
function vkMa(it){return T.thuongVk[Number(it.rarity)||0]||T.pheVk[it.faction]||T.pheVk.shu}
function vkTen(it){if(it&&it.slot==="weapon"&&!boCua(it))it.name=vkMa(it)[1];return it}
function vkDang(){var it=equipment.weapon;if(!it||tran())return "00";if(boCua(it))return T.boVk[it.itemKey]?T.boVk[it.itemKey][0]:"00";return vkMa(it)[0]}
tmAnhDat=function(it){if(!it||it.slot!=="weapon"||boCua(it))return null;var k="d"+vkMa(it)[0];return vkAnh[k]||(vkAnh[k]=newImg(I[k]))};
var _tao=createDropItem;createDropItem=function(r,p,m){return vkTen(_tao(r,p,m))};
var _chuan=normalizeLoadedItems;normalizeLoadedItems=function(){_chuan();inventory.forEach(vkTen);kho.forEach(vkTen);phoBan.hangCho.forEach(vkTen);vkTen(equipment.weapon)};
var _icon=iconHTML;iconHTML=function(it,size){if(!it||it.slot!=="weapon"||boCua(it))return _icon(it,size);var g=ICONS.weapon;ICONS.weapon=I["d"+vkMa(it)[0]];try{return _icon(it,size)}finally{ICONS.weapon=g}};

// ----- 9. Nút chiêu và dòng trạng thái. T.nhanNut(id) trả [chữ, có sáng viền không], T.trangThai() trả các mẩu chữ -----
var nhan3=[],dong=mk("span");dong.id="nkBuff";(function(){for(var i=0;i<SKILL_TRANG;i++){var e=mk("span","tmNho");el("skill"+(i+1)).appendChild(e);nhan3.push(e)}
 var s=mk("style");s.textContent=".nkGoi{box-shadow:0 0 0 2px "+MT[1]+",0 0 14px 3px "+T.vien+"cc!important}#nkBuff{color:"+MT[1]+"}";document.head.appendChild(s)})();
var _nut=updateSkillButtons;updateSkillButtons=function(){
 _nut();if(!player)return;
 nhan3.forEach(function(e,i){var id=skillSlots[skillTrang*SKILL_TRANG+i],r=id&&T.nhanNut(id)||["",false];uiSet("nkN"+i,r+"",function(){e.textContent=r[0];el("skill"+(i+1)).classList.toggle("nkGoi",!!r[1])})});
 var b=T.trangThai();uiSet("nkKhi",b.join(" · "),function(v){dong.style.display=v?"":"none";dong.textContent=v});var r=el("buffRow");if(b.length&&dong.parentNode!==r)r.appendChild(dong)};

// ----- 10. Auto -----
T.autoNut.forEach(function(a){if(farmPrefs[a[2]]===undefined)farmPrefs[a[2]]=true});
var _bang=createAutoFarmPanel;createAutoFarmPanel=function(){var c=!!el("autoFarmPanel");_bang();if(c)return;var p=el("autoFarmPanel"),m=el("autoPotToggle"),r=m&&m.closest(".settingsRow"),n=r?r.nextSibling:null;
 [mk("div","qHead","CHIÊU CỦA "+T.ten.toUpperCase())].concat(T.autoNut.map(function(a){return farmRow(a[0],a[1],farmToggle("auto_"+a[2],function(){return farmPrefs[a[2]]!==false},function(v){farmPrefs[a[2]]=v}))})).forEach(function(e){p.insertBefore(e,n)})};
function san(id){return skillSlots.indexOf(id)>=0&&skillReady(id)}
function raO(id,d){if(!san(id))return false;if(d)player.face=d;return castSkill(skillSlots.indexOf(id))}
function neDi(h){if(player.dodgeCooldown>0||player.skillCast)return false;var b=bien(),x=giua();if(x+h*140<b[0]||x+h*140>b[1])h=-h;player.face=h;dodge();return player.dodgeTime>0}
BUFF_TRUOC=[];
// T.auto(v): v gồm mục tiêu quanh người đã đếm sẵn
autoSelfSkill=function(){
 var t=autoTarget;if(!t||t.kind==="loot"||t.kind==="bia"||player.climbing||!(player.ground||t.ref.fly))return false;
 var x=giua(),ds=gan(T.tamAuto,T.caoAuto||110);if(!ds.length)return false;
 function n_(r,s){return ds.filter(function(z){var d=(z.x-x)*(s||1);return s?d>-20&&d<r:Math.abs(d)<r}).length}
 var bg=ds.filter(lon)[0],m=ds[0].x>=x?1:-1,dR=n_(360,1),dL=n_(360,-1),d=dR===dL?m:dR>dL?1:-1,kcB=bg?Math.abs(bg.x-x):999;
 return !!T.auto({t:t,x:x,ds:ds,n:n_,bg:bg,boss:!!bg&&to_(bg),kcB:kcB,dB:bg?bg.x>=x?1:-1:d,m:m,d:d,e:bg&&kcB<420?(bg.x>=x?1:-1):d,thoat:dR<dL?1:-1,hp:player.hp/player.maxHp,
  nguy:!!(pb&&(pbDeDoa()||dtTrongLua(x,4))||boss&&!boss.dead&&boss.telegraph>0&&Math.abs(boss.x+boss.w/2-x)<240)})};
autoCastSkill=function(){return false};
// Đánh xa: đứng trong tầm là bắn, bị áp sát thì lùi từng nhịp ngắn
if(T.tamXa){var _buocA=autoBuoc,lui={t:0,cho:0};autoBuoc=function(dt){
 var t=autoTarget,o_=t&&t.ref;lui.cho=Math.max(0,lui.cho-dt);
 if(!autoCombat||player.dead||dialogOpen||recall.t>0||player.climbing||player.skillCast||player.hitStun>0||!t||t.kind==="loot"||t.kind==="bia"||!(o_.hp>0)||o_.dead||duoiDat(o_))return _buocA(dt);
 autoThinkTimer=Math.max(0,autoThinkTimer-dt);if(autoThinkTimer<=0){t=autoTarget=findAutoTarget()||t;o_=t.ref;autoThinkTimer=.15;if(t.kind==="loot"||t.kind==="bia")return _buocA(dt)}
 var x=giua(),feet=chan(),tx=o_.x+o_.w/2,adx=Math.abs(tx-x),face=tx>=x?1:-1,floor=t.kind==="boss"||t.kind==="add"?420:o_.plat?420+map().platforms[o_.plat].y:420,vua=o_.fly?Math.abs(o_.y+o_.h/2-feet+50)<150:Math.abs(feet-floor)<(player.ground?20:48);
 if(!vua||adx>T.tamXa-20)return _buocA(dt);
 t.x=tx;t.y=o_.y+o_.h;watchStuck(o_,dt);if(autoSelfSkill())return 0;
 var ds=gan(lui.m?170:100,70).filter(function(z){return !(z.ref.stunT>0)}),b=bien(),m=lui.m||(ds.length&&ds[0].x>=x?1:-1);if(ds.length&&player.ground&&lui.cho<=0&&(m>0?x-b[0]>110:b[1]-x>110)&&(lui.t+=dt)<=.7){lui.m=m;return -m}if(lui.m){lui.m=0;lui.cho=1.4}lui.t=0;
 player.face=face;attack();return 0}}

// ----- 11. Save, lời xưng hô, mở đầu -----
var _xuat=mdXuat;mdXuat=function(){var r=_xuat();r.nv=T.nv;return r};
mdTenHien=function(){return tenNV||T.ten};
mdTenNgau=function(){var h1=T.hoTen[0],t=T.hoTen[1],r,a,b;do{a=h1[Math.floor(Math.random()*h1.length)];b=t[Math.floor(Math.random()*t.length)];r=a+" "+b}while(a===b||r===el("mdNhap").value);return r};
function loi(s){return s.replace(/ngoại hình mới, /g,"thêm một "+T.dhLoi[1]+", ").replace(/[Tt]hiếu hiệp/g,T.goi).replace(/Du Hiệp/g,DS[0]).replace(/Nghĩa Sĩ/g,DS[1]).replace(/Kiếm Khách/g,DS[2]).replace(/Kiếm Thánh/g,DS[6])}
function loiNang(s){return s.replace(/Đường kiếm/g,T.duong)}
function duyet(o,f){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==="string"){if(k!=="id"&&k!=="src"&&k!=="k"&&v.length<4000)o[k]=f(v)}else duyet(v,f)})}
duyet(QUESTS,loi);Object.keys(CANH_TRUYEN).forEach(function(k){duyet(CANH_TRUYEN[k],loi)});Object.keys(MY_NU).forEach(function(k){duyet(MY_NU[k].loi,loiNang)});duyet(MNX_LOI,loiNang);if(typeof BM_LOI!=="undefined")duyet(BM_LOI,loi);
[["dh_do_uy",3],["dh_tuong_quan",4],["dh_dai_tuong",5],["dh_kiem_thanh",6]].forEach(function(a){var q=questById[a[0]],cu=TEN_CU[a[1]],moi=DS[a[1]];if(!q)return;q.name=q.name.replace(cu,moi);["desc","ask","done"].forEach(function(k){if(typeof q[k]==="string")q[k]=q[k].split(cu).join(moi)});(q.xong||[]).concat(q.moi||[]).forEach(function(l){l[1]=l[1].split(cu).join(moi)})});
var _mo=openDialog;openDialog=function(t,s,a,f){_mo(t,loi(String(s)),a,f)};
var _goi=mdGoi;mdGoi=function(s,n,b){T.goiMo.forEach(function(r){s=s.replace(r[0],r[1])});_goi(s,n,b)};
mdDatTen=function(){if(!tenNV)tenNV=T.ten;mdMoTen(T.hoiTen,function(){saveCharacter();updateCharacterUI();mdTranVao()});tenNV=""};
MD_TRAN.kyNang=T.kyNangMo;
if(T.dex){var _vao=mdTranVao;mdTranVao=function(){_vao();character.dex=5+Math.round((character.str-5)/C.cong);character.str=5;updateCharacterUI();player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();updateHpUI()}}
// như các nhân vật khác: còn từ 55% HP thì buff trước, yếu hơn thì để chiêu cứu mạng đi trước
var _tuBuff=autoSelfSkill;autoSelfSkill=function(){var yeu=player.hp<player.maxHp*.55;return !yeu&&autoBuffTruoc()||_tuBuff()||yeu&&autoBuffTruoc()};

return {S:S,ANH:ANH,TL:TL,dex:dex,muon:muon,rnd:rnd,kep:kep,chan:chan,giua:giua,nguc:nguc,rank:rank,tran:tran,huong:huong,o:o,dat_:dat_,mo:mo,kh:kh,chop:chop,toe:toe,bui:bui,tan:tan,bongMo:bongMo,rung:rung,trongMan:trongMan,caoBay:caoBay,X_:X_,Y_:Y_,D_:D_,to_:to_,lon:lon,nang:nang,lechY:lechY,gan:gan,truoc:truoc,soAn:soAn,ganAn:ganAn,xoaAn:xoaAn,dayLui:dayLui,giu:giu,cham:cham,giam:giam,keoVe:keoVe,hatTung:hatTung,danh:danh,trungThuong:trungThuong,hen:hen,gomTam:gomTam,bien:bien,toi:toi,choDung:choDung,lam:lam,batDon:batDon,san:san,raO:raO,neDi:neDi,vkDang:vkDang};
}

// =====================================================================
// CỐT TRUYỆN DÙNG CHUNG. L: {ma, A, goi, R, chuoi:[tên, các nhiệm vụ], canh, tranh, trailer, logo, tran}
// =====================================================================
function nvKhungTruyen(L){
var Q=questById,ma=L.ma;
NPC_ANH[ma]={img:newImg(L.A.i.mat),m:[[0,0,176,176]]};
var _ten=truyenTen;truyenTen=function(ai){return ai===ma?mdTenHien():_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()).replace(/[Tt]hiếu hiệp/g,L.goi))};
// Lời riêng. sau: nói thêm khi báo cáo tận nơi · them: nối vào sau lời chung
Object.keys(L.R).forEach(function(id){var q=Q[id],r=L.R[id];if(!q)return;["done","moi","loi","xong","sau"].forEach(function(k){if(r[k])q[k]=r[k]});if(r.them)q.xong=(q.xong||[]).concat(r.them)});
var _fq=finishQuest;finishQuest=function(id){var ok=_fq(id);if(ok&&Q[id]&&Q[id].sau&&!Q[id].tuTra)Q[id].sau.forEach(function(l){truyenNoi(l[0],l[1])});return ok};
// Chuỗi phụ: tự nhận, tự xong
var CH=L.chuoi[1];CH.forEach(function(q,i){Object.assign(q,{type:"side",chuoi:L.chuoi[0],tuTra:true,share:.8,after:[q.sau1].concat(i?[CH[i-1].id]:[])});QUESTS.push(q);Q[q.id]=q});
var _nhip=truyenNhip;truyenNhip=function(){
 _nhip();if(pb||bmHt||player.dead||trHang.length||trDang)return;
 for(var i=0;i<CH.length;i++){var q=CH[i],s=questStatus(q.id);
  if(s==="ready"){if(finishQuest(q.id))q.xong.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s==="none"&&questAvailable(q)){if(acceptQuest(q.id))q.moi.forEach(function(l){truyenNoi(l[0],l[1])});return}
  if(s!=="done")return}};
Object.keys(L.canh).forEach(function(k){CANH_TRUYEN[k]=L.canh[k]});
var _canh=canhMo;canhMo=function(k,xem){el("canhTruyen").dataset.canh=k;_canh(k,xem)}; // để CSS canh khung riêng cho từng cảnh
// Trailer: sáu tranh
for(var i=1;i<=8;i++)delete TR_ANH[i];for(i=1;i<=6;i++)TR_ANH[i]=L.tranh[i];
var _st=mk("style");_st.textContent=L.logo;document.head.appendChild(_st);
TR_GIAY=6.6;TR_CHU=.21;TR_LOGO=5.4;TR_HET=10.5;TRAILER.length=0;
L.trailer.forEach(function(c){TRAILER.push({chu:c[0],tu:c[1],den:c[2],doc:c[3],bay:c[4],tam:function(g,w,h){mdPhu(g,w,h,L.phu)}})});
// Trận mở màn: cùng trận chung, lời và biển báo riêng. tran.goi: bước vừa tới → [lời, nút cần sáng]
var _vao=mdTranVao;mdTranVao=function(){_vao();if(L.tran.x)player.x=L.tran.x;player.face=1;showBossNotice(L.tran.bao)};
var _tick=mdTranTick;mdTranTick=function(dt){var b=pb.buoc;_tick(dt);if(!pb||pb.buoc===b)return;
 if(pb.buoc===1&&L.tran.x)mobs.forEach(function(m){if(m.x<620)m.x+=240;if(m.px!==undefined)m.px=m.x}); // chừa khoảng trống cho người đánh xa
 var g=L.tran.goi[pb.buoc];if(g)mdGoi(CAM_UNG?g[0]:g[1]||g[0],g[2])};
var _moNoi=mdMoNoi;mdMoNoi=function(){_moNoi();md.dai=10.5;trChu(L.tran.ket.replace(/\{ten\}/g,mdTenHien()))};
}
/*KHUNG_NV_HET*/
