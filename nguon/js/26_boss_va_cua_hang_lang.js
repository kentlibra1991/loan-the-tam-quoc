// ----- C2. BOSS MẠNH HƠN (v5.70.1) -----
var BOSS_ST=1.3;        // sát thương boss
var BOSS_HOI_CHIEU=.8;  // thời gian chờ giữa hai đòn (nhanh hơn 20%)
var BOSS_HQ_HP=1.3;     // HP quái khi boss còn sống
var BOSS_HOI_MAU={cho:30,keo:10,tile:.005}; // chờ 30s, hồi 10s, mỗi giây 0,5% HP tối đa
function bossConSong(){return bossMapActive()&&!!boss&&!boss.dead&&boss.hp>0}
// Mỗi con chỉ được cộng một lần (nhớ HP gốc ở hqMax); boss chết thì trả về đúng số cũ, giữ nguyên % máu.
function hqQuai(){
 var on=bossConSong();
 mobs.forEach(function(m){
  if(m.hp<=0||on===!!m.hqMax)return;
  var k=m.hp/m.max;
  if(on){m.hqMax=m.max;m.max=Math.round(m.max*BOSS_HQ_HP)}else{m.max=m.hqMax;delete m.hqMax}
  m.hp=Math.max(1,Math.round(k*m.max));
 });
}
// Đồng hồ chạy từ lúc boss mất máu lần đầu; dừng khi người chơi gục hoặc đang mở hội thoại.
function bossHoiMau(dt){
 if(!bossConSong()||player.dead||dialogOpen)return;
 if(!boss.hoiBat){if(boss.hp>=boss.max)return;boss.hoiBat=true;boss.hoiDang=false;boss.hoiT=0;boss.hoiSo=0;boss.hoiUI=0}
 boss.hoiT+=dt;
 if(!boss.hoiDang){if(boss.hoiT>=BOSS_HOI_MAU.cho){boss.hoiDang=true;boss.hoiT=0;boss.hoiSo=0;playSfx("boss");combatMessage("BOSS ĐANG HỒI MÁU!")}}
 else{
  var v=Math.min(boss.max-boss.hp,boss.max*BOSS_HOI_MAU.tile*Math.min(dt,BOSS_HOI_MAU.keo));boss.hp+=v;
  var giay=Math.floor(boss.hoiT);
  if(giay>boss.hoiSo){boss.hoiSo=giay;floatDamage(boss.x+boss.w/2,boss.y-14,"+"+Math.round(boss.max*BOSS_HOI_MAU.tile),"#7dffb0");spawnParticles(boss.x+boss.w/2,boss.y+boss.h*.6,"#7dffb0",8,70)}
  if(boss.hoiT>=BOSS_HOI_MAU.keo){boss.hoiDang=false;boss.hoiT=0}
 }
 boss.hoiUI-=dt;if(boss.hoiUI<=0){boss.hoiUI=.25;updateBossHud()}
}
function bossGhiChu(){
 if(!bossConSong())return "";
 return " · Quái +"+Math.round((BOSS_HQ_HP-1)*100)+"% HP"+(boss.hoiDang?" · ĐANG HỒI MÁU":boss.hoiBat?" · Hồi sau "+Math.ceil(BOSS_HOI_MAU.cho-boss.hoiT)+"s":"");
}
// ----- C4. LÀNG CÓ VIỆC ĐỂ LÀM (v5.71): tiệm thuốc, lò rèn, kho dùng chung một khung bảng #langOverlay -----
var BINH={
 hp:{ten:"Kim Sang Dược",icon:"🧪",tile:.35,mo:"Hồi 35% HP",gia:function(){return BINH_GIA}},
 mp:{ten:"Tụ Khí Đan",icon:"🔷",tile:.40,mo:"Hồi 40% nội lực",gia:function(){return BINH_GIA}}
};
var BINH_GIA=50,BINH_MAX=99,BINH_CD=12,BINH_AUTO={hp:.4,mp:.2,giuHp:.6}; // giuHp: Auto chỉ uống Tụ Khí Đan khi HP từ mức này, vì hai bình chung hồi chiêu
var BUA={gia:20000,giay:1800,nhan:1.25,max:18000};             // cộng dồn tối đa 5 giờ; đứng trong làng hoặc tắt game thì không trôi
var DA_PHAN_GIAI=[0,1,1,2,5];                                  // số đá theo phẩm chất; đồ Thường không ra đá
var TAY_DA=3,TAY_VANG=500,CHUYEN_VANG=10000;
var KHO_DAU=40,KHO_THEM=10,KHO_MAX=100,KHO_GIA=20000;
var binh={hp:0,mp:0},kho=[],khoO=KHO_DAU,buaExp=0,binhCd=0,binhBaoHet={};
var soVN=new Intl.NumberFormat("vi-VN");soVN.format(1234567);
function vn(n){return soVN.format(Math.round(n))}

// Save cũ không có các trường này. Kho không bao giờ cắt bớt món, kể cả khi số ô trong save bị sai.
function docLang(d){
 function so(v,min,max){v=Number(v);return Number.isFinite(v)?Math.max(min,Math.min(max,v)):min}
 d=d||{};var b=d.binh&&typeof d.binh==="object"?d.binh:{};
 binh={hp:Math.floor(so(b.hp,0,BINH_MAX)),mp:Math.floor(so(b.mp,0,BINH_MAX))};
 khoO=Math.floor(so(d.khoO,KHO_DAU,KHO_MAX)/KHO_THEM)*KHO_THEM;
 kho=Array.isArray(d.kho)?d.kho.slice():[];buaExp=so(d.buaExp,0,BUA.max);
}
function langSave(){return {binh:binh,kho:kho,khoO:khoO,buaExp:Math.ceil(buaExp)}}

// Bình thuốc
function uongBinh(k,auto){
 var b=BINH[k];if(player.dead||dialogOpen||!auto&&langMo())return false;
 if(binhCd>0)return false;
 if(!(binh[k]>0)){if(!auto)showToast("Hết "+b.ten+" · Mua ở Thương nhân A Phúc, "+VILLAGE_NAME);return false}
 if(k==="hp"?player.hp>=player.maxHp:player.mp>=maxMp()){if(!auto)showToast((k==="hp"?"HP":"Nội lực")+" đang đầy");return false}
 binh[k]--;binhCd=BINH_CD;hoiBinh(k);saveCharacter();capNhatBinh();return true;
}
function hoiBinh(k){vtUong(); // lượng hồi dùng chung cho bình của người chơi và bình mỹ nữ đưa
 if(k==="hp"){healPlayer(player.maxHp*BINH.hp.tile,true);updateHpUI()}
 else{var v=Math.min(maxMp()-player.mp,maxMp()*BINH.mp.tile);player.mp+=v;floatDamage(player.x+player.w/2,player.y-22,"+"+Math.round(v)+" nội lực","#8fc8ff")}
 vfx("ring",0,0,.6,{follow:true,color:k==="hp"?"#8df0a4":"#7fc4ff"});playSfx("uong");
}
// Auto bật thì tự mua thêm khi một loại còn ít. Mỗi lần chỉ tiêu tối đa một nửa số vàng. Trong phó bản không mua.
var MUA_AUTO={con:3,len:15,cho:5},muaCho=0;
function autoMuaBinh(dt){
 if(muaCho>0){muaCho-=dt;return}
 if(!farmPrefs.mua||!autoCombat||pb||player.dead||dialogOpen||langMo())return;
 if(Math.min(binh.hp,binh.mp)>MUA_AUTO.con)return;
 var ns=Math.floor(character.gold/2),r={hp:0,mp:0},g=0;muaCho=MUA_AUTO.cho;
 for(;;){var k=binh.hp+r.hp<=binh.mp+r.mp?"hp":"mp",gia=BINH[k].gia();if(binh[k]+r[k]>=MUA_AUTO.len||g+gia>ns)break;r[k]++;g+=gia}
 if(!g){if(!binhBaoHet.vang){binhBaoHet.vang=1;showToast("Auto: không đủ vàng mua thuốc")}return}
 character.gold-=g;binh.hp+=r.hp;binh.mp+=r.mp;binhBaoHet={};langLuu();capNhatBinh();
 showToast("Auto mua "+[r.hp?r.hp+" bình HP":"",r.mp?r.mp+" bình MP":""].filter(Boolean).join(", ")+" · −"+vn(g)+" vàng");
}
function autoUong(){
 if(!farmPrefs.pot||!autoCombat||player.dead||dialogOpen||binhCd>0)return;
 var h=player.hp/player.maxHp,k=h<BINH_AUTO.hp?"hp":player.mp<maxMp()*BINH_AUTO.mp&&(h>=BINH_AUTO.giuHp||!binh.hp)?"mp":"";if(!k||k==="mp"&&vtDangLam("khat")||mnCoMat()&&myNu[k]>0)return; // mỹ nữ có mặt và còn bình loại này thì để nàng đưa
 if(binh[k]>0)uongBinh(k,true);else if(!binhBaoHet[k]){binhBaoHet[k]=1;showToast("Auto: đã hết "+BINH[k].ten)}
}
function langTick(dt){
 if(binhCd>0)binhCd=Math.max(0,binhCd-dt);
 if(buaExp>0&&!map().safe){buaExp=Math.max(0,buaExp-dt);if(!buaExp){showToast("Bùa Kinh Nghiệm đã hết hiệu lực");saveCharacter()}}
 autoMuaBinh(dt);autoUong();capNhatBinh();
}
function capNhatBinh(){
 ["hp","mp"].forEach(function(k){
  uiSet("binh"+k,binh[k],function(v){var b=el("binh_"+k);b.querySelector("small").textContent=v;b.classList.toggle("empty",!v)});
  uiSet("binhcd"+k,Math.ceil(binhCd),function(v){var b=el("binh_"+k),m=b.querySelector(".cdMask");b.classList.toggle("cooling",v>0);m.textContent=v||"";m.style.setProperty("--cd",Math.min(100,Math.round(v/BINH_CD*100))+"%")});
 });
}

// Phân giải. Dùng chung cho lò rèn và tự bán.
function daCua(it){return isProtected(it)||enhancementLevel(it)||!slotNames[it.slot]?0:DA_PHAN_GIAI[Number(it.rarity)||0]||0}
// Đổi một nhóm món đã lấy khỏi túi thành đá hoặc vàng theo lựa chọn "Phân giải thay vì bán".
function thuHoiDo(list){
 var r={n:0,g:0,pn:0,da:0};
 list.forEach(function(it){var d=farmPrefs.pg?daCua(it):0;if(d){r.pn++;r.da+=d}else{r.n++;r.g+=itemValue(it)}});
 character.gold+=r.g;enhancementStones+=r.da;return r;
}

// Khung bảng chung
var LANG_TEN={cao:"📋 BẢNG CÁO THỊ",vang:"🌙 THƯỞNG KHI VẮNG MẶT",tiem:"🧪 TIỆM THUỐC A PHÚC",ren:"⚒ LÒ RÈN MÃ THIẾT",kho:"📦 KHO ĐỖ LÃO",pb:"⚔ PHÓ BẢN",pbkq:"⚔ KẾT QUẢ PHÓ BẢN"};
var REN_THE=[["pg","PHÂN GIẢI"],["tay","TẨY DÒNG PHỤ"],["chuyen","CHUYỂN CƯỜNG HÓA"],["tb","ĐỔI MẢNH"]];
var lang={bang:"",the:"pg",bao:null,khoaDen:0,chon:[],xacNhan:false,mon:null,dongMoi:null,nguon:null,dich:null};
function langThe(){return {ren:REN_THE,cao:CAO_THE}[lang.bang]}
function langMo(){return !!lang.bang}
function moLang(bang,the){
 closeDialog();keys={};touchDir=0;touchV=0;lang.bang=bang;lang.bao=null;if(langThe())lang.the=langThe().some(function(t){return t[0]===(the||lang.the)})?the||lang.the:langThe()[0][0];langBoChon();langKhoaNut();
 el("langOverlay").style.display="flex";veLang();el("langBody").scrollTop=0;
}
function dongLang(){if(lang.bang==="vang")nhanVang();lang.bang="";langBoChon();el("langOverlay").style.display="none";renderInventory()}
function langBoChon(){lang.chon=[];lang.xacNhan=false;lang.mon=lang.dongMoi=lang.nguon=lang.dich=null}
// Khóa ngắn sau mỗi thao tác: chạm đúp không trừ tiền hai lần và không trúng nút vừa hiện ra dưới ngón tay.
function langKhoaNut(){lang.khoaDen=performance.now()+350}
function langBam(fn){return function(){if(performance.now()<lang.khoaDen)return;langKhoaNut();fn();if(langMo())veLang();else if(dhMo())veDongHanh()}}
function langBao(chu,duoc){lang.bao={chu:chu,duoc:!!duoc};return !!duoc}
function langLuu(){refreshVitals();updateCharacterUI();saveCharacter()}
// Kiểm tra đủ vàng, đá TRƯỚC khi làm gì; thiếu thì báo rõ thiếu bao nhiêu và không trừ.
function langDu(vang,da){
 var t=[];if(character.gold<vang)t.push(vn(vang-character.gold)+" vàng");if(enhancementStones<(da||0))t.push((da-enhancementStones)+" đá");
 return t.length?langBao("Còn thiếu "+t.join(" và ")):true;
}
function coMon(it){return !!it&&(inventory.indexOf(it)>=0||Object.keys(equipment).some(function(k){return equipment[k]===it}))}
function dangMac(it){return equipment[it.slot]===it}
function moiMon(){return Object.keys(equipment).map(function(k){return equipment[k]}).filter(Boolean).concat(inventory)}
function tenMon(it){return it.name+(enhancementLevel(it)?" +"+enhancementLevel(it):"")}

// Hành động: mỗi hàm tự kiểm tra lại điều kiện, trừ phí và lưu trong cùng một lượt.
function muaBinh(k,n){
 var b=BINH[k];n=Math.min(n,BINH_MAX-binh[k]);if(n<=0)return langBao("Đã mang tối đa "+BINH_MAX+" "+b.ten);
 var g=n*b.gia();if(!langDu(g))return false;
 character.gold-=g;binh[k]+=n;binhBaoHet={};langLuu();capNhatBinh();playSfx("vang");return langBao("Đã mua "+n+" "+b.ten+" · -"+vn(g)+" vàng",true);
}
function muaBua(){
 if(buaExp+BUA.giay>BUA.max)return langBao("Bùa cộng dồn tối đa "+BUA.max/3600+" giờ. Hãy dùng bớt rồi mua thêm");
 if(!langDu(BUA.gia))return false;
 character.gold-=BUA.gia;buaExp+=BUA.giay;langLuu();playSfx("level");return langBao("Bùa Kinh Nghiệm còn "+dongHo(buaExp)+" · -"+vn(BUA.gia)+" vàng",true);
}
function phanGiai(list){
 list=list.filter(function(it){return inventory.indexOf(it)>=0&&daCua(it)>0});if(!list.length)return langBao("Chưa chọn món nào phân giải được");
 var da=list.reduce(function(s,it){return s+daCua(it)},0);
 inventory=inventory.filter(function(it){return list.indexOf(it)<0});enhancementStones+=da;bagFullNotified=false;selectedItem=-1;
 langLuu();playSfx("hit");return langBao("Đã phân giải "+list.length+" món · +"+da+" đá",true);
}
function tayDuoc(it){var r=Number(it.rarity)||0;return !it.thu&&!!slotNames[it.slot]&&!it.setId&&r>=1&&r<HL_RARITY}
function giaTay(it){return TAY_VANG*itemLevel(it)}
function tayDong(it){
 if(!coMon(it)||!tayDuoc(it))return langBao("Hãy chọn một món tẩy được");
 if(lang.dongMoi)return langBao("Hãy chọn giữ dòng mới hoặc dòng cũ trước");
 if(!langDu(giaTay(it),TAY_DA))return false;
 character.gold-=giaTay(it);enhancementStones-=TAY_DA;lang.dongMoi=rollItemAffixes({},it.rarity);
 langLuu();playSfx("skill");return langBao("Đã tẩy · -"+vn(giaTay(it))+" vàng, -"+TAY_DA+" đá. Chọn dòng muốn giữ",true);
}
function ganDong(it,dong){DONG_PHU.forEach(function(k){delete it[k];if(dong[k])it[k]=dong[k]});return it}
function chotDong(giuMoi){
 var it=lang.mon,dong=lang.dongMoi;lang.dongMoi=null;if(!it||!dong||!coMon(it))return false;
 if(giuMoi){ganDong(it,dong);langLuu();playSfx("level")}
 return langBao(giuMoi?"Đã thay dòng phụ mới cho "+it.name:"Giữ nguyên dòng phụ cũ của "+it.name,true);
}
function nguonChuyen(){return moiMon().filter(function(it){return !it.thu&&enhancementLevel(it)>1&&!!slotNames[it.slot]})}
function dichChuyen(a){var lv=Math.min(CH_MAX,enhancementLevel(a))-1;return moiMon().filter(function(it){return it!==a&&!it.thu&&it.slot===a.slot&&enhancementLevel(it)<lv})}
function chuyenCuong(a,b){
 if(!coMon(a)||!coMon(b)||dichChuyen(a).indexOf(b)<0)return langBao("Hãy chọn món chuyển và món nhận cùng ô");
 if(!langDu(CHUYEN_VANG))return false;
 var lv=Math.min(CH_MAX,enhancementLevel(a))-1;character.gold-=CHUYEN_VANG;b.enhanceLevel=lv;delete a.enhanceLevel;
 langLuu();playSfx("level");return langBao(b.name+" lên +"+lv+" · "+a.name+" về +0 · -"+vn(CHUYEN_VANG)+" vàng",true);
}
function catKho(it){
 var i=inventory.indexOf(it);if(i<0)return false;
 if(it.thu)return langBao("Đồ mặc thử không cất vào kho được");
 if(kho.length>=khoO)return langBao("Kho đã đầy "+kho.length+"/"+khoO+" ô. "+(khoO<KHO_MAX?"Hãy mở thêm ô":"Hãy lấy bớt đồ ra"));
 inventory.splice(i,1);kho.push(it);selectedItem=-1;bagFullNotified=false;langLuu();return langBao("Đã cất "+tenMon(it),true);
}
function layKho(it){
 var i=kho.indexOf(it);if(i<0)return false;
 if(inventory.length>=50)return langBao("Túi đồ đã đầy 50/50 ô. Món đồ vẫn nằm trong kho");
 kho.splice(i,1);inventory.push(it);selectedItem=-1;langLuu();return langBao("Đã lấy ra "+tenMon(it),true);
}
function giaMoKho(){return KHO_GIA*Math.pow(2,(khoO-KHO_DAU)/KHO_THEM)}
function moKho(){
 if(khoO>=KHO_MAX)return langBao("Kho đã mở tối đa "+KHO_MAX+" ô");
 var g=giaMoKho();if(!langDu(g))return false;
 character.gold-=g;khoO+=KHO_THEM;langLuu();playSfx("level");return langBao("Kho có "+khoO+" ô · -"+vn(g)+" vàng",true);
}

// Vẽ
function langNut(chu,fn,cls){var b=mk("button",cls||"",chu);b.type="button";b.onclick=langBam(fn);return b}
function langLuoi(list,chon,bam,trong){
 var g=mk("div","langLuoi");
 list.forEach(function(it){var b=mk("button","bagSlot"+(chon(it)?" selected":"")+boLop(it));b.type="button";b.style.borderColor=rarityColors[it.rarity];b.innerHTML=oHTML(it)+(dangMac(it)?"<i>MẶC</i>":"");b.setAttribute("aria-label",tenMon(it));b.onclick=function(){if(performance.now()<lang.khoaDen)return;bam(it);veLang()};g.appendChild(b)});
 if(!list.length)g.appendChild(mk("div","qDim",trong));return g;
}
function langMoTa(it){
 var d=mk("div","langMoTa");
 d.innerHTML="<b style='color:"+rarityColors[it.rarity]+"'>"+iconHTML(it,"20px")+" "+tenMon(it)+" · "+rarityNames[it.rarity]+"</b><br>"+slotNames[it.slot]+(it.bac&&boCua(it)?" · Bậc "+it.bac:"")+(isHacLong(it)?"":" · Cấp vật phẩm "+itemLevel(it))+(it.reqLevel?" · Cần Lv."+it.reqLevel:"")+(it.locked?" · 🔒":"")+(it.fav?" · ★":"")+"<br>"+statLines(it);
 return d;
}
function langGhi(chu){return mk("div","qDim",chu)}
function dongChu(o){return DONG_PHU.filter(function(k){return o[k]}).map(function(k){return STAT_LABEL.filter(function(s){return s[0]===k})[0][1]+" +"+(+(o[k]*100).toFixed(1))+"%"})}
function veLang(){
 var p=el("langBody"),giu=p.scrollTop;p.textContent="";
 el("langTen").textContent=LANG_TEN[lang.bang];el("langVi").textContent=vn(character.gold)+" vàng · "+vn(enhancementStones)+" đá";
 var bao=el("langBao");bao.textContent=lang.bao?lang.bao.chu:"";bao.className=lang.bao?lang.bao.duoc?"qOk":"qNo":"";
 var the=el("langThe");the.textContent="";the.style.display=langThe()?"flex":"none";
 if(langThe())langThe().forEach(function(t){var b=mk("button","gameMenuTab"+(lang.the===t[0]?" active":""),t[1]);b.type="button";b.onclick=function(){if(lang.the===t[0])return;lang.the=t[0];lang.bao=lang.dongMoi?{chu:"Đã giữ dòng phụ cũ",duoc:true}:null;langBoChon();veLang();el("langBody").scrollTop=0};the.appendChild(b)});
 ({tiem:veTiem,kho:veKho,pb:vePhoBan,pbkq:veKetQua,vang:veVang,cao:lang.the==="tt"?veThanhTuu:veViec,ren:lang.the==="tay"?veTay:lang.the==="chuyen"?veChuyen:lang.the==="tb"?veDoiManh:vePhanGiai})[lang.bang](p);p.scrollTop=giu;
}
function veTiem(p){
 ["hp","mp"].forEach(function(k){
  var b=BINH[k],c=mk("div","langNut"),con=BINH_MAX-binh[k];
  [1,10].forEach(function(n){var m=Math.max(1,Math.min(n,con));if(n===10&&m<2)return;c.appendChild(langNut("MUA "+m+" · "+vn(m*b.gia()),function(){muaBinh(k,n)}))});
  p.appendChild(farmRow(b.icon+" "+b.ten+" · đang có "+binh[k]+"/"+BINH_MAX,b.mo+". Hai loại bình chung hồi chiêu "+BINH_CD+" giây.",c));
 });
 p.appendChild(farmRow("📜 Bùa Kinh Nghiệm"+(buaExp>0?" · còn "+dongHo(buaExp):""),"+25% EXP từ quái và boss trong 30 phút, dùng ngay khi mua, mua thêm thì cộng dồn. Thời gian không trôi khi ở trong thôn hoặc tắt game.",langNut("MUA · "+vn(BUA.gia),muaBua)));
 p.appendChild(farmRow("Auto tự uống thuốc","Khi HP dưới 40% hoặc nội lực dưới 20%. Ưu tiên HP.",langNut(farmPrefs.pot?"BẬT":"TẮT",function(){farmPrefs.pot=!farmPrefs.pot;saveFarmPrefs();syncFarmPanel()},farmPrefs.pot?"active":"")));
}
function vePhanGiai(p){
 var ds=inventory.filter(function(it){return daCua(it)>0});lang.chon=lang.chon.filter(function(it){return ds.indexOf(it)>=0});
 p.appendChild(langGhi("Hiếm "+DA_PHAN_GIAI[1]+" đá · Tinh Anh "+DA_PHAN_GIAI[2]+" · Sử Thi "+DA_PHAN_GIAI[3]+" · Truyền Thuyết "+DA_PHAN_GIAI[4]+". Đồ khóa, yêu thích, đã cường hóa, Hoàng Kim và đồ Thường không hiện ở đây."));
 var n=mk("div","langNut trai");
 [1,2,3,4].forEach(function(r){var co=ds.filter(function(it){return it.rarity===r&&!isUpgrade(it)});if(co.length)n.appendChild(langNut(rarityNames[r]+" ("+co.length+")",function(){lang.xacNhan=false;co.forEach(function(it){if(lang.chon.indexOf(it)<0)lang.chon.push(it)})}))});
 if(lang.chon.length)n.appendChild(langNut("BỎ CHỌN",langBoChon));p.appendChild(n);
 if(ds.some(isUpgrade))p.appendChild(langGhi("Nút chọn nhanh bỏ qua món ▲ tốt hơn đồ đang mặc."));
 p.appendChild(langLuoi(ds,function(it){return lang.chon.indexOf(it)>=0},function(it){var i=lang.chon.indexOf(it);if(i<0)lang.chon.push(it);else lang.chon.splice(i,1);lang.xacNhan=false;lang.bao=null},"Trong túi không có món nào phân giải được."));
 if(!lang.chon.length)return;
 if(lang.chon.length===1)p.appendChild(langMoTa(lang.chon[0]));
 var da=lang.chon.reduce(function(s,it){return s+daCua(it)},0);
 p.appendChild(langNut(lang.xacNhan?"XÁC NHẬN PHÂN GIẢI "+lang.chon.length+" MÓN, KHÔNG HOÀN TÁC":"PHÂN GIẢI "+lang.chon.length+" MÓN · +"+da+" ĐÁ",function(){
  if(!lang.xacNhan){lang.xacNhan=true;return}phanGiai(lang.chon);langBoChon()},"langChinh"+(lang.xacNhan?" do":"")));
}
function veTay(p){
 if(lang.mon&&!coMon(lang.mon)){lang.mon=null;lang.dongMoi=null}
 var it=lang.mon;
 if(lang.dongMoi){
  var moi=ganDong(Object.assign({},it),lang.dongMoi),d=equipmentScore(moi)-equipmentScore(it);
  p.appendChild(langMoTa(it));
  var hai=mk("div","langHai");[["DÒNG CŨ",dongChu(it)],["DÒNG MỚI",dongChu(lang.dongMoi)]].forEach(function(c){var o=mk("div","langMoTa");o.appendChild(mk("b","",c[0]));(c[1].length?c[1]:["Không có"]).forEach(function(t){o.appendChild(mk("div","",t))});hai.appendChild(o)});p.appendChild(hai);
  p.appendChild(mk("div",d>=0?"qOk":"qNo","Dòng mới "+(Math.abs(d)<.05?"tương đương":(d>0?"mạnh hơn ":"yếu hơn ")+Math.abs(d).toFixed(1)+" điểm")+". Đóng bảng thì giữ dòng cũ."));
  var n=mk("div","langNut");n.appendChild(langNut("GIỮ DÒNG CŨ",function(){chotDong(false)},"langChinh"));n.appendChild(langNut("LẤY DÒNG MỚI",function(){chotDong(true)},"langChinh"));p.appendChild(n);return;
 }
 p.appendChild(langGhi("Đổi lại toàn bộ dòng phụ của một món: chí mạng, xuyên giáp, giảm sát thương, sát thương kỹ năng. Giá 500 × cấp vật phẩm vàng và "+TAY_DA+" đá, trả phí dù giữ dòng nào."));
 p.appendChild(langLuoi(moiMon().filter(tayDuoc),function(q){return q===it},function(q){lang.mon=q;lang.bao=null},"Không có món nào có dòng phụ để tẩy."));
 if(it){p.appendChild(langMoTa(it));p.appendChild(langNut("TẨY · "+vn(giaTay(it))+" VÀNG + "+TAY_DA+" ĐÁ",function(){tayDong(it)},"langChinh"))}
}
function veChuyen(p){
 var a=lang.nguon,b=lang.dich;if(a&&(!coMon(a)||enhancementLevel(a)<2))a=lang.nguon=b=lang.dich=null;
 p.appendChild(langGhi("Chuyển cấp cường hóa sang món cùng ô. Món nhận thấp hơn 1 cấp, món cũ về +0. Giá "+vn(CHUYEN_VANG)+" vàng."));
 p.appendChild(mk("div","qHead","1. MÓN ĐANG CÓ CẤP CƯỜNG HÓA (TỪ +2)"));
 p.appendChild(langLuoi(nguonChuyen(),function(q){return q===a},function(q){lang.nguon=q;lang.dich=null;lang.bao=null},"Chưa có món nào từ +2."));
 if(!a)return;
 p.appendChild(mk("div","qHead","2. MÓN NHẬN · "+slotNames[a.slot].toUpperCase()));
 p.appendChild(langLuoi(dichChuyen(a),function(q){return q===b},function(q){lang.dich=q;lang.bao=null},"Không có "+slotNames[a.slot]+" nào khác thấp hơn +"+(enhancementLevel(a)-1)+"."));
 if(!b)return;
 p.appendChild(langMoTa(b));
 p.appendChild(mk("div","qOk",b.name+": +"+enhancementLevel(b)+" thành +"+(enhancementLevel(a)-1)));p.appendChild(mk("div","qNo",a.name+": +"+enhancementLevel(a)+" về +0"+(isProtected(a)?"":", có thể bị tự bán nếu không khóa lại")));
 p.appendChild(langNut("CHUYỂN · "+vn(CHUYEN_VANG)+" VÀNG",function(){if(chuyenCuong(a,b))langBoChon()},"langChinh"));
}
function veKho(p){
 var it=lang.mon,oKho=it&&kho.indexOf(it)>=0;if(it&&!oKho&&inventory.indexOf(it)<0)it=lang.mon=null;
 function chon(q){return q===it}function bam(q){lang.mon=q;lang.bao=null}
 if(it){var h=mk("div","langGhim");h.appendChild(langMoTa(it));h.appendChild(langNut(oKho?"LẤY RA TÚI":"CẤT VÀO KHO",function(){if(oKho?layKho(it):catKho(it))lang.mon=null},"langChinh"));p.appendChild(h)}
 else p.appendChild(langGhi("Chạm một món để cất vào kho hoặc lấy ra. Đồ trong kho không bao giờ bị bán hay phân giải."));
 var hai=mk("div","langHai");
 [["TÚI ĐỒ · "+inventory.length+"/50",inventory,"Túi đang trống."],["KHO · "+kho.length+"/"+khoO,kho,"Kho đang trống."]].forEach(function(c){var o=mk("div");o.appendChild(mk("div","qHead",c[0]));o.appendChild(langLuoi(c[1],chon,bam,c[2]));hai.appendChild(o)});p.appendChild(hai);
 if(khoO<KHO_MAX)p.appendChild(langNut("MỞ THÊM "+KHO_THEM+" Ô · "+vn(giaMoKho())+" VÀNG",moKho,"langChinh"));
}
(function(){
 var o=mk("div"),w=mk("div"),h=mk("div","gameMenuHeader"),t=mk("b"),v=mk("span"),x=mk("button","","ĐÓNG ✕"),the=mk("div","gameMenuTabs"),bao=mk("div"),body=mk("div");
 o.id="langOverlay";w.id="langWindow";t.id="langTen";v.id="langVi";x.id="langDong";x.type="button";the.id="langThe";bao.id="langBao";bao.setAttribute("role","status");body.id="langBody";
 h.appendChild(t);h.appendChild(v);h.appendChild(x);[h,the,bao,body].forEach(function(e){w.appendChild(e)});o.appendChild(w);document.body.appendChild(o);
 x.onclick=dongLang;o.addEventListener("click",function(e){if(e.target===o&&performance.now()>=lang.khoaDen)dongLang()});
 window.addEventListener("keydown",function(e){if(!langMo())return;if(e.key==="Escape")dongLang();else if(!/^(Tab|Enter)$/.test(e.key)){e.stopImmediatePropagation();if(e.code==="Space"&&e.target.tagName!=="BUTTON")e.preventDefault()}},true); // phím không điều khiển nhân vật sau lưng bảng
 // Hai nút bình thuốc nằm ngay trên nút AUTO
 var cot=mk("div"),bar=mk("div");cot.id="autoCot";bar.id="binhBar";
 ["hp","mp"].forEach(function(k,i){var b=mk("button","skillBtn empty");b.id="binh_"+k;b.type="button";b.title=BINH[k].ten+" · "+BINH[k].mo+" (phím "+(5+i)+")";b.setAttribute("aria-label",b.title);b.appendChild(mk("span","ico",BINH[k].icon));b.appendChild(mk("small","","0"));b.appendChild(mk("span","cdMask"));nhan(b,function(){uongBinh(k)});bar.appendChild(b)});
 cot.appendChild(bar);el("leftDock").appendChild(cot);
})();
