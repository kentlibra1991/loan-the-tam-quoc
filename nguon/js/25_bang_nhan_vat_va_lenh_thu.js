// ----- Danh hiệu trên đầu -----
var dhYen=0,dhNhip=0;
function dhHien(){
 if(!danhHieu.mo||player.dead||danhHieu.hien==="tat")return false;if(danhHieu.hien==="luon")return true;
 if(bossConSong())return false;if(map().safe&&!bmHt)return true;
 return dhYen>=2&&!autoCombat&&!mobs.some(function(m){return m.hp>0&&Math.abs(m.x+m.w/2-player.x-player.w/2)<400});
}
function dhVeTen(x,y){
 if(!dhHien())return;var i=danhHieu.mo-1;
 ctx.save();ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineJoin="round";ctx.lineWidth=3;ctx.strokeStyle="#120d14d0";ctx.fillStyle=DH_MAU[i];
 ctx.strokeText(DANH_HIEU[i].ten,x+16,y-42);ctx.fillText(DANH_HIEU[i].ten,x+16,y-42);ctx.restore();
}
function dhTick(dt){
 if(!gamePaused())dhYen=Math.abs(player.vx)<5&&player.ground&&!(player.atk>0)&&!player.skillCast?dhYen+dt:0;
 dhNhip-=dt;if(dhNhip<=0){dhNhip=.25;skinDon();if(gamePaused()&&el("dhPane").offsetParent)dhVe()}
}

// ----- Bảng nhân vật: danh hiệu, tiến độ, tủ áo -----
function dhVe(){
 var o=el("dhPane"),D=danhHieu,m=dhMoc(D.mo),dang=skinMa(),dau=JSON.stringify([D,dang,m&&character.level>=m.cap]);if(o._dau===dau)return;o._dau=dau;o.innerHTML="";
 function them(cha,tag,cls,chu){var e=mk(tag,cls,chu);cha.appendChild(e);return e}
 them(o,"h4","","DANH HIỆU");
 var d=them(o,"div","dhDau");them(d,"b","",D.mo?DANH_HIEU[D.mo-1].ten:"Chưa có danh hiệu").style.color=D.mo?DH_MAU[D.mo-1]:"";them(d,"span","",D.mo?"+"+D.mo+"% HP tối đa, +"+D.mo+"% công":"Mỗi danh hiệu: +1% HP, +1% công");
 if(m){
  them(o,"div","dhKe","Kế tiếp: "+m.ten+" (Lv."+m.cap+") · "+dhViec(m)+(D.nhan?" · "+D.dem+"/"+m.n:""));
  if(D.nhan){var t=them(o,"div","dhThanh");them(t,"i").style.width=D.dem/m.n*100+"%"}
  else them(o,"div","dhMo",D.mo<DH_CHINH&&!dhNhanDuoc()?"Nhận theo tuyến nhiệm vụ chính, cuối Hồi "+(D.mo+1)+".":character.level>=m.cap?"Gặp Trưởng thôn Lưu Bá ở "+VILLAGE_NAME+" để nhận nhiệm vụ.":"Lên Lv."+m.cap+" rồi gặp Trưởng thôn Lưu Bá để nhận.");
 }else them(o,"div","dhKe","Đã đạt đủ "+DANH_HIEU.length+" danh hiệu.");
 var h=them(o,"div","dhHien");them(h,"span","","Danh hiệu trên đầu");
 Object.keys(DH_HIEN).forEach(function(k){var b=them(h,"button",D.hien===k?"chon":"",DH_HIEN[k]);b.type="button";b.setAttribute("aria-pressed",D.hien===k);b.onclick=function(){D.hien=k;saveCharacter();dhVe()}});
 them(o,"h4","","TỦ ÁO");var tu=them(o,"div","dhTu");
 function oAo(ma,ten,phu,mo){
  var b=them(tu,"button",(mo?"":"khoa")+(ma===dang?" chon":""));b.type="button";b.disabled=!mo;var i=them(b,"img");i.src=SKIN_NHO[ma||"goc"];i.alt="";if(mo&&ma&&HERO_SKIN[ma].quang)i.style.filter="drop-shadow(0 0 3px "+HERO_SKIN[ma].quang+")";them(b,"b","",ten);them(b,"small","",phu);
  b.onclick=function(){D.chon=ma===dhMaCua(D.mo)?null:ma||"goc";saveCharacter();skinDung();dhVe()};
 }
 oAo("","Hình gốc",dang?"Chọn":"Đang mặc",true);
 DANH_HIEU.forEach(function(q,i){if(HERO_SKIN[q.ma])oAo(q.ma,q.ten,i<D.mo?(q.ma===dang?"Đang mặc":"Chọn"):"🔒 Lv."+q.cap+" · "+dhViec(q),i<D.mo)});
}
(function(){
 var n=npcById("npc_luu_ba").npc.dialog.nodes,o={label:"🏅 Nhiệm vụ danh hiệu",when:dhCoNut,run:dhMoViec};n.hello.options.unshift(o);n.again.options.unshift(o);
 var m=mk("div");m.id="dhMung";m.setAttribute("role","status");document.body.appendChild(m);
})();

// ----- C1B. LỆNH TEST (v5.92): tất cả nằm sau CHO_PHEP_LENH -----
var LUU_KEY="tamquoc_lenh_luu_v1",MAC_KEY="tamquoc_do_that_v1",TRA_KEY="tamquoc_character_v04_truoc_tra";
var LENH_DS=[["/lvup 10","lên thêm cấp"],["/lv 25","đặt đúng cấp, tăng hoặc giảm"],["/exp","+200% EXP",function(){return lenh.exp}],["/legend","quái chỉ rơi Truyền Thuyết trở lên",function(){return lenh.legend}],["/batu","bất tử",function(){return gmImmortal}],
 ["/vang 100000 · /da 100","cộng vàng, đá cường hóa"],["/set thaibinh 12","nhận 6 món của một bộ vào túi"],["/mac haclong 9","mặc thử một bộ, /mac cu để trả đồ thật",function(){return !!mac}],["/danhhieu 3","đặt số danh hiệu đã đạt, 0–7"],["/cuong 9","đưa đồ đang mặc lên đúng cấp cường hóa"],["/quai 2","quái ở các map đông gấp đôi, /quai 1 để như cũ",function(){return matDo>1}],
 ["/boss","gọi boss của bản đồ ra ngay"],["/pb 5 3","vào tầng 5, độ khó 3 · /pb dongtrac 4 1 · /pb vandoc 4 1 · /pb tanlang 4 1"],["/xichbich 2","mở và tới Xích Bích, số sau là độ khó 1–3"],["/gio","cho Gió Đông đốt một thuyền ngay"],["/xpb","bật, tắt thời gian chờ phó bản",function(){return lenh.xpb}],["/xb","bật, tắt thời gian chờ boss",function(){return lenh.xb}],["/an 30","cộng ấn Khăn Vàng"],["/giot 5","đặt số Giọt Linh Tuyền, 1–5"],["/vat hiem","gọi Mèo Mun ngay: thuong, gap, hiem · /vat xong làm xong việc đang có"],["/hophu","nhận đủ hai nửa Hổ Phù để hợp ở thẻ Đồng Hành"],["/antu loi_phu","gọi Tinh Anh mang ấn từ, trong phó bản"],["/tinhanh lubo 3","mở đồng hành Tinh Anh, số sau là sao · /tinhanh để chọn"],["/mynu","chọn mỹ nữ mang theo · /mynu tieukieu 5 mở thẳng cấp 5"],["/danhtuong","chọn danh tướng mang theo · /danhtuong chudu 10 mở thẳng cấp 10"],["/xtinhanh","xóa hết đồng hành Tinh Anh để thu phục lại từ đầu"],
 ["/nhac boss","nghe thử một bài, /nhac để về tự động",function(){return !!am.thu}],["/dps","sát thương mỗi giây",function(){return !!lenhDo.dps}],["/thongke","quái, EXP, vàng, đá, số lần chết mỗi phút",function(){return !!lenhDo.tk}],["/luu · /tra","cất nhân vật, trả lại như cũ"],["/reset","xóa nhân vật, làm lại từ Lv.1"]];
var lenhDo={dps:null,tk:null,t:0},stNguon="",mac=null,traHan=0,pbEp=false; // stNguon: đồng hành đang ra đòn · mac: {ten,that:{ô:món}} khi đang mặc thử · pbEp: /pb bỏ qua điều kiện vào

// Cất và trả save. Lệnh tự cất chỉ ghi khi chưa có bản cất, nên /tra luôn về trước lệnh đầu tiên.
function lenhDocCat(){try{var d=JSON.parse(localStorage.getItem(LUU_KEY)||"null");return d&&d.save&&d.save.character?d:null}catch(e){hlLog("đọc bản cất",e);return null}}
function lenhCat(tay){
 if(!tay&&lenhDocCat())return true;
 if(!saveCharacter())return false;
 try{localStorage.setItem(LUU_KEY,JSON.stringify({luc:Date.now(),tay:!!tay,map:pb?pb.ve.map:currentMap,farm:farmPrefs,mac:localStorage.getItem(MAC_KEY),save:JSON.parse(localStorage.getItem(SAVE_KEY))}));return true}catch(e){hlLog("cất save",e);return false}
}
function lenhGio(t){var d=new Date(t);return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+" ngày "+d.getDate()+"/"+(d.getMonth()+1)}
function lenhTra(){
 var c=lenhDocCat();if(!c||!saveCharacter())return false;
 try{
  localStorage.setItem(TRA_KEY,localStorage.getItem(SAVE_KEY)); // giữ bản hiện tại, phòng khi trả nhầm
  localStorage.setItem(SAVE_KEY,JSON.stringify(c.save));
 }catch(e){hlLog("trả save",e);return false}
 saveLocked=true;setAutoCombat(false);
 try{if(c.mac)localStorage.setItem(MAC_KEY,c.mac);else localStorage.removeItem(MAC_KEY);localStorage.setItem("tamquoc_current_map",String(c.map));localStorage.setItem(MOC_KEY,String(Date.now()));if(c.farm)localStorage.setItem(FARM_KEY,JSON.stringify(c.farm));localStorage.removeItem(LUU_KEY)}catch(e){hlLog("trả save",e)}
 location.reload();return true;
}
function lenhXong(){refreshVitals();player.hp=Math.min(player.hp,player.maxHp);updateHpUI();updateCharacterUI();selectedItem=-1;selectedEquip="";renderInventory();lenhDoMoc();return saveCharacter()}

// Bộ dùng cho /set và /mac: mọi bộ trong BO, thêm ba bộ phe (đồ Truyền Thuyết thường mang phù hiệu phe).
var MAC_PHE={thuc:["shu",0],nguy:["wei",3],ngo:["wu",8]};
function lenhBo(){
 return Object.keys(BO).map(function(id){var b=BO[id];return {id:id,ten:b.ten,pham:b.bac?b.bac[b.bac.length-1].pham||b.pham:b.pham||HL_RARITY,bac:b.bac?b.bac.length:0,mau:b.mau}})
  .concat(Object.keys(MAC_PHE).map(function(k){var f=factionDefs[MAC_PHE[k][0]];return {id:k,ten:"PHE "+f.name,pham:4,phe:MAC_PHE[k],mau:f.color}}));
}
function lenhTimBo(s){s=String(s||"").replace(/[_\-]/g,"");return lenhBo().filter(function(b){return b.id===s})[0]||null}
function lenhTenBo(){return lenhBo().map(function(b){return b.id}).join(", ")}
function lenhTaoBo(b,lv){
 var ds=b.phe?Object.keys(slotNames).map(function(o){for(;;){var it=createDropItem(4,"",{map:b.phe[1],ilvl:Math.max(1,character.level)});if(it.slot===o)return it}}):Object.keys(BO[b.id].mon).map(function(k){return makeBo(b.id,k,b.bac||undefined)});
 ds.forEach(function(it){if(lv)it.enhanceLevel=lv});return ds;
}
function lenhSo(a,min,max){var n=Number(a);return a!==undefined&&/^\d+$/.test(a)&&n>=min&&n<=max?n:null}

// ----- /mac: đồ thử mang dấu it.thu, đồ thật nằm ở khóa lưu riêng MAC_KEY -----
function macCoThu(){return inventory.concat(Object.keys(equipment).map(function(k){return equipment[k]})).some(function(it){return !!it&&!!it.thu})}
function macXoaThu(){inventory=inventory.filter(function(it){return !it.thu});Object.keys(equipment).forEach(function(k){if(equipment[k]&&equipment[k].thu)equipment[k]=null})}
// Gọi khi mở game. Có khóa mà không có đồ thử (hoặc ngược lại) nghĩa là lần trước bị ngắt giữa chừng: phần lẻ là phần thừa.
function macDoc(){
 mac=null;try{var d=JSON.parse(localStorage.getItem(MAC_KEY)||"null");if(d&&d.that&&typeof d.that==="object")mac=d}catch(e){hlLog("đọc đồ thật",e)}
 if(mac&&!macCoThu()){mac=null;try{localStorage.removeItem(MAC_KEY)}catch(e){}}
 else if(!mac&&macCoThu())macXoaThu();
 lenhNhan();if(mac)Object.keys(equipment).forEach(function(k){var it=mac.that[k];if(it&&BO.hasOwnProperty(it.setId)){try{applyBoDef(it)}catch(e){hlLog("đọc đồ thật",e)}}});
}
// Đồ thật mặc thêm trong lúc thử phải về túi. Trả null nếu túi không đủ chỗ.
function macTuiMoi(){
 var them=Object.keys(equipment).map(function(k){return equipment[k]}).filter(function(it){return it&&!it.thu}),t=inventory.filter(function(it){return !it.thu}).concat(them);
 return t.length>50?null:t;
}
function macMac(b,lv){
 var cuTui=inventory,cuMac=Object.assign({},equipment),cuTen=mac&&mac.ten,moi=!mac,tui=moi?inventory:macTuiMoi();
 if(!tui)return "Túi đầy, không đủ chỗ cho đồ thật bạn mặc thêm lúc thử. Hãy bán hoặc cất bớt rồi gõ lại.";
 var ds=lenhTaoBo(b,lv);
 if(moi)mac={ten:b.ten,that:Object.assign({},equipment)};else mac.ten=b.ten;
 try{localStorage.setItem(MAC_KEY,JSON.stringify(mac))}catch(e){hlLog("cất đồ thật",e);if(moi)mac=null;else mac.ten=cuTen;return "Bộ nhớ trình duyệt đầy, chưa đổi đồ."}
 inventory=tui;Object.keys(equipment).forEach(function(k){equipment[k]=null});
 ds.forEach(function(it){it.thu=1;it.locked=false;equipment[it.slot]=it});
 if(!lenhXong()){ // không ghi được save thì quay lại như trước
  inventory=cuTui;Object.keys(cuMac).forEach(function(k){equipment[k]=cuMac[k]});if(moi){mac=null;try{localStorage.removeItem(MAC_KEY)}catch(e){}}else mac.ten=cuTen;
  lenhXong();lenhNhan();return "Không ghi được save, chưa đổi đồ.";
 }
 lenhNhan();playSfx("level");return "";
}
function macCu(){
 if(!mac)return "";
 var tui=macTuiMoi();if(!tui)return "Túi đầy, không đủ chỗ cho đồ thật bạn mặc thêm lúc thử. Hãy bán hoặc cất bớt rồi gõ lại /mac cu.";
 var cuTui=inventory,cuMac=Object.assign({},equipment);
 inventory=tui;Object.keys(equipment).forEach(function(k){equipment[k]=mac.that[k]||null});
 if(!lenhXong()){inventory=cuTui;Object.keys(cuMac).forEach(function(k){equipment[k]=cuMac[k]});lenhXong();return "Không ghi được save, chưa trả đồ thật."}
 mac=null;try{localStorage.removeItem(MAC_KEY)}catch(e){}lenhNhan();return "";
}
// Xuất, nhập save và /reset làm việc với đồ thật. Trả true nếu đã sẵn sàng.
function macTraTruoc(){var l=macCu();if(l){showToast(l);chatThem("Hệ thống",l,"loi")}return !l}
function macBang(){
 el("chatLog").classList.remove("hien");openDialog("👕 MẶC THỬ MỘT BỘ","Đồ thật được cất riêng. Chọn bộ để mặc đủ 6 món +"+CH_MAX+".\n"+(mac?"Đang thử: "+mac.ten:"Đang mặc đồ thật"),"Đóng");
 function nut(chu,mau,fn,cls){var b=mk("button",cls||"",chu);b.type="button";if(mau)b.style.color=mau;b.onclick=function(){closeDialog();fn()};el("dialogOptions").appendChild(b)}
 lenhBo().forEach(function(b){nut(b.ten+" · "+rarityNames[b.pham]+(b.bac?" bậc "+b.bac:""),b.mau,function(){chayLenh("/mac "+b.id)},mac&&mac.ten===b.ten?"qOpt":"")});
 if(mac)nut("↩ MẶC LẠI ĐỒ THẬT","",function(){chayLenh("/mac cu")});
}

// ----- /tinhanh, /xtinhanh: đồng hành Hoàng Kim (HOANG_KIM) -----
function lenhTaTen(){return Object.keys(HOANG_KIM).filter(function(k){return HOANG_KIM[k].ky})}
function lenhTaBang(){
 el("chatLog").classList.remove("hien");openDialog("👑 MỞ ĐỒNG HÀNH TINH ANH","Chọn một đồng hành để mở ngay và mang theo.\nGõ /tinhanh lubo 5 để mở thẳng 5 sao, /xtinhanh để xóa hết.","Đóng");
 lenhTaTen().forEach(function(k){
  var q=HOANG_KIM[k],o=hoangKim.co[k],b=mk("button",hoangKim.mang===k?"qOpt":"",q.ten+" · "+q.vai+(o?" · đã có "+hkSaoChu(o.sao):" · chưa có"));
  b.type="button";b.style.color=q.mau;b.onclick=function(){closeDialog();chayLenh("/tinhanh "+k)};el("dialogOptions").appendChild(b)});
}
// Không ghi số sao thì giữ sao đang có. Trả chữ báo lỗi, rỗng nếu xong.
function lenhTinhAnh(k,sao){
 var cu=JSON.stringify(hoangKim);hkNhan(k,sao||(hoangKim.co[k]?hoangKim.co[k].sao:1));hoangKim.mang=k;hk=null;delete hkTT[k];
 if(lenhXong())return "";hoangKim=JSON.parse(cu);return "Không ghi được save, chưa mở đồng hành.";
}
function lenhXoaTinhAnh(){
 var cu=JSON.stringify(hoangKim),hien=hoangKim.hien;hoangKim=hkMoi();hoangKim.hien=hien;hk=null;hkTT={};mobs.forEach(function(m){m.hkN=false;m.hkKhieu=0});if(boss)boss.hkN=false;
 if(lenhXong())return "";hoangKim=JSON.parse(cu);return "Không ghi được save, chưa xóa.";
}

// ----- /mynu, /danhtuong: mở và mang theo ngay, không cần điều kiện -----
var LENH_DH={
 mynu:{ten:"MỸ NỮ",bang:"💃 CHỌN MỸ NỮ",ds:function(){return MY_NU},max:function(){return MY_NU_CAP.length-1},kho:function(){return myNu},
  mang:function(k){myNu.mang=k;mn=null;mnxHuy();mnYeu=false;if(!myNu.tang){myNu.tang=1;myNu.hp=Math.max(myNu.hp,mnCap().tui);myNu.mp=Math.max(myNu.mp,mnCap().tui)}}},
 danhtuong:{ten:"DANH TƯỚNG",bang:"🎖 CHỌN DANH TƯỚNG",ds:function(){return TUONG},max:function(){return TUONG_CB.max},kho:function(){return tuong},
  mang:function(k){tuong.mang=k;tg=null;player.tuongHp=0}}
};
function lenhDhBang(c){
 var L=LENH_DH[c],D=L.ds(),kho=L.kho();el("chatLog").classList.remove("hien");openDialog(L.bang,"Chọn để mở ngay và mang theo.\nGõ /"+c+" "+Object.keys(D)[0].replace(/_/g,"")+" "+L.max()+" để mở thẳng cấp "+L.max()+".","Đóng");
 Object.keys(D).forEach(function(k){
  var q=D[k],b=mk("button",kho.mang===k?"qOpt":"",q.ten+" · "+(q.vai||q.hieu)+(kho.cap[k]?" · cấp "+kho.cap[k]:" · chưa có")+(kho.mang===k?" · đang theo":""));
  b.type="button";b.style.color=q.mau;b.onclick=function(){closeDialog();chayLenh("/"+c+" "+k)};el("dialogOptions").appendChild(b)});
}
// Không ghi cấp thì giữ cấp đang có, chưa có thì cấp 1
function lenhDh(c,p,bao){
 if(!p.length){lenhDhBang(c);return}
 var L=LENH_DH[c],D=L.ds(),kho=L.kho(),q=p.slice(),n=/^\d+$/.test(q[q.length-1])?lenhSo(q.pop(),1,L.max()):0,
  ten=q.join("").normalize("NFD").replace(/[\u0300-\u036f_\-]/g,"").replace(/đ/g,"d"),k=Object.keys(D).filter(function(x){return x.replace(/_/g,"")===ten})[0];
 if(!k||n===null){bao("Cách dùng: /"+c+" để chọn, hoặc /"+c+" "+Object.keys(D)[0].replace(/_/g,"")+" "+L.max()+" (cấp 1–"+L.max()+"). Tên: "+Object.keys(D).map(function(x){return x.replace(/_/g,"")}).join(", "),"loi");return}
 if(!lenhCat()){bao("Không cất được save nên chưa chạy lệnh (bộ nhớ trình duyệt đầy)","loi");return}
 kho.cap[k]=n||kho.cap[k]||1;L.mang(k);lenhXong();bao(D[k].ten+" cấp "+kho.cap[k]+" đang theo bạn");
}

// ----- /lv -----
// Hạ cấp: trừ điểm chưa dùng trước. Không đủ thì hoàn hết điểm đã cộng để người chơi tự cộng lại.
function lenhDatCap(n){
 var d=character.level-n,ghi=[];if(d<0){tangCap(-d);return ghi}if(!d)return ghi;
 character.level=n;character.xp=0;character.nextXp=xpForNext();
 if(character.points>=d*5)character.points-=d*5;
 else{var tong=character.points;["str","dex","int","vit"].forEach(function(k){tong+=Math.max(0,character[k]-5);character[k]=Math.min(character[k],5)});character.points=Math.max(0,tong-d*5);ghi.push("điểm thuộc tính đã hoàn lại để cộng từ đầu")}
 var qua=skillDefs.some(function(s){var r=skillRank(s.id);return r>0&&skillReqLevel(s,r)>n});
 if(skillPoints>=d&&!qua)skillPoints-=d;
 else{skillPoints=Math.max(0,skillPoints+skillSpent()-d);learnedSkills={};skillSlots=oTrong();nhoKyNang=null;clearSkillRuntime();ghi.push("kỹ năng đã tẩy để học lại")}
 [KHO_MAP,3,10].forEach(function(id){if(KHO[id]&&!khoMo(khoMuc(id),id)){datKho(0,true,id);ghi.push(MAP_TEN[id]+" về mức Thường")}});
 player.mp=Math.min(player.mp,maxMp());renderSkills();updateQuestUI();return ghi;
}

// ----- /pb, /antu -----
function lenhPb(p){
 var ma=pb?pb.ma:"khan_vang",q=p.slice();
 if(q[0]&&!/^\d+$/.test(q[0])){var t=q.shift().replace(/[_\-]/g,"");ma={khanvang:"khan_vang",dongtrac:"dong_trac",vandoc:"doc_ky_lan",kylan:"doc_ky_lan",tanlang:"tan_lang"}[t];if(!ma)return "Phó bản: khanvang, dongtrac, vandoc hoặc tanlang"}
 var tang=lenhSo(q[0]===undefined?"1":q[0],1,pbSoTang(ma)),kho=lenhSo(q[1]===undefined?"1":q[1],1,3);
 if(!tang||!kho)return PB_DS[ma].ten+" có tầng 1–"+pbSoTang(ma)+", độ khó 1–3. Ví dụ /pb "+pbSoTang(ma)+" 3";
 if(pb&&(pb.ma!==ma||pb.kho!==kho-1||pb.xong))return "Đang ở phó bản khác, hãy rời ra rồi gõ lại";
 if(!pb){pbEp=true;var ly;try{ly=pbChan(ma,kho-1);if(!ly)pbVao(ma,kho-1)}finally{pbEp=false}if(ly)return ly}
 if(tang!==pb.tang)pbTang(tang);return "";
}
function lenhAnTu(p){
 var ds=p.map(function(s){return s.replace(/-/g,"_")}).map(function(s){return Object.keys(AN_TU).filter(function(k){return k===s||k.replace("_","")===s})[0]});
 if(!ds.length||ds.some(function(k){return !k}))return "Ấn từ: "+Object.keys(AN_TU).join(", ");
 if(!pb||pb.xong)return "Tinh Anh mang ấn từ chỉ có trong phó bản. Gõ /pb 1 1 rồi gõ lại.";
 var x=player.x+player.w/2+240;if(x>map().width-90)x=player.x-280;
 pbSinh("giao",x,{anTu:ds.filter(function(k,i){return ds.indexOf(k)===i})});return "";
}

// ----- /dps, /thongke: đo theo giờ chơi, không tính lúc mở bảng -----
function ghiST(n){
 if(!lenhDo.dps||!(n>0))return;var D=lenhDo.dps,k=stNguon||"Bạn",g=Math.floor(D.t);
 D.tong[k]=(D.tong[k]||0)+n;var c=D.cua[D.cua.length-1];if(!c||c.g!==g)D.cua.push(c={g:g,s:{}});c.s[k]=(c.s[k]||0)+n;
}
// Mọi sát thương lên quái thường đi qua đây trước khi trừ HP
function anTuNhanDon(m,n,dot){if(m.laBoss&&!stNguon&&n>0)n=Math.round(n*(1+hkAura("boss")));var g=m.giap||0,r=anTuNhanDonGoc(m,n,dot);ghiST(Math.min(Math.max(0,m.hp),r)+Math.max(0,g-(m.giap||0)));return r}
function lenhDoMoc(){var T=lenhDo.tk;if(T){T.gVang=character.gold;T.gDa=enhancementStones}} // vàng, đá do lệnh cộng không tính vào thống kê
function lenhCanhBao(){var c=[];if(lenh.exp)c.push("/exp");if(lenh.legend)c.push("/legend");if(lenh.xpb)c.push("/xpb");if(lenh.xb)c.push("/xb");if(gmImmortal)c.push("/batu");if(mac)c.push("/mac");return c.length?"⚠ Đang bật "+c.join(", ")+", chưa phải số chơi thật":""}
function lenhDpsChu(tong){
 var D=lenhDo.dps,s={},ten=Object.keys(D.tong),t=D.t;
 if(tong)s=D.tong;else{D.cua=D.cua.filter(function(c){return c.g>D.t-11});D.cua.forEach(function(c){for(var k in c.s)s[k]=(s[k]||0)+c.s[k]});t=Math.min(10,D.t)}
 t=Math.max(1,t);var all=ten.reduce(function(a,k){return a+(s[k]||0)},0);
 return ["⚔ DPS "+(tong?"trung bình "+dongHo(D.t):"10 giây gần nhất")+": "+vn(all/t)].concat(ten.map(function(k){return "• "+k+": "+vn((s[k]||0)/t)+(all?" ("+Math.round((s[k]||0)/all*100)+"%)":"")}));
}
function lenhTkChu(){
 var T=lenhDo.tk,p=Math.max(1/60,T.t/60);function m(v){return vn(v/p)}
 return ["📊 Mỗi phút, đo "+dongHo(T.t),"• Quái "+m(T.quai)+" · EXP "+m(T.exp),"• Vàng "+m(T.vang)+" · Đá "+(T.da/p).toFixed(1).replace(".",","),"• Chết "+(T.chet/p).toFixed(1).replace(".",",")+" ("+T.chet+" lần)"];
}
function lenhTick(dt){
 var D=lenhDo.dps,T=lenhDo.tk;if(!D&&!T||gamePaused()&&!player.dead)return;
 if(D)D.t+=dt;
 if(T){
  T.t+=dt;T.vang+=Math.max(0,character.gold-T.gVang);T.gVang=character.gold;T.da+=Math.max(0,enhancementStones-T.gDa);T.gDa=enhancementStones;
  T.quai+=Math.max(0,kills-T.gQuai);T.gQuai=kills;if(player.dead&&!T.gChet)T.chet++;T.gChet=player.dead;
 }
 lenhDo.t-=dt;if(lenhDo.t<=0){lenhDo.t=.5;lenhDoVe()}
}
function lenhDoVe(){
 var o=el("lenhDo"),d=[];if(lenhDo.dps)d=d.concat(lenhDpsChu());if(lenhDo.tk)d=d.concat(lenhTkChu());
 var c=d.length&&lenhCanhBao();if(c)d.push(c);var s=d.join("\n");if(o.textContent!==s)o.textContent=s;o.style.display=s?"block":"none";
}

// Trả true nếu đã xử lý. bao(chữ, "loi"): báo trong khung chat.
function lenhTest(c,p,bao){
 var a=p[0],n,b,l;
 function cat(){if(lenhCat())return true;bao("Không cất được save nên chưa chạy lệnh (bộ nhớ trình duyệt đầy)","loi");return false}
 if(c==="help"){el("chatLog").classList.remove("hien");openDialog("⌨ LỆNH TEST",LENH_DS.map(function(d){return d[0]+": "+d[1]+(d[2]&&d[2]()?" 🟢 ĐANG BẬT":"")}).join("\n")+"\n\nBộ: "+lenhTenBo()+(lenhDocCat()?"\nBản cất lúc "+lenhGio(lenhDocCat().luc)+", gõ /tra để trả lại.":""),"Đóng")}
 else if(c==="luu"){if(lenhCat(true))bao("Đã cất nhân vật Lv."+character.level+". Gõ /tra để trả lại như lúc này.");else bao("Không cất được save","loi")}
 else if(c==="tra"){
  l=lenhDocCat();if(!l)bao("Chưa có bản cất nào. Gõ /luu để cất.","loi");
  else if(a==="ok"&&performance.now()<traHan){if(!lenhTra())bao("Không trả được save","loi")}
  else{traHan=performance.now()+20000;bao("Trả về nhân vật Lv."+l.save.character.level+" cất lúc "+lenhGio(l.luc)+(l.tay?"":" (tự cất trước lệnh đầu tiên)")+". Mọi thứ có được sau đó sẽ mất. Gõ /tra ok trong 20 giây để xác nhận.","loi")}
 }
 else if(c==="vang"||c==="da"){
  n=lenhSo(a,1,c==="vang"?1e9:1e6);if(n===null)bao("Cách dùng: /"+c+(c==="vang"?" 100000":" 100"),"loi");
  else if(cat()){if(c==="vang")character.gold+=n;else enhancementStones+=n;lenhXong();bao("+"+vn(n)+(c==="vang"?" vàng":" đá cường hóa"))}
 }
 else if(c==="set"){
  b=lenhTimBo(a);n=p[1]===undefined?0:lenhSo(p[1],0,CH_MAX);
  if(!b||n===null)bao("Cách dùng: /set thaibinh 12 (cấp 0–"+CH_MAX+"). Bộ: "+lenhTenBo(),"loi");
  else if(inventory.length>44)bao("Cần 6 ô trống trong túi, đang còn "+(50-inventory.length),"loi");
  else if(cat()){inventory=inventory.concat(lenhTaoBo(b,n));lenhXong();bao("Đã nhận 6 món "+b.ten+" +"+n+" ["+rarityNames[b.pham]+(b.bac?" bậc "+b.bac:"")+"] vào túi")}
 }
 else if(c==="xichbich"){
  n=a===undefined?1:lenhSo(a,1,3);
  if(n===null)bao("Cách dùng: /xichbich 2 (độ khó 1–3)","loi");
  else if(pb||bmHt)bao("Hãy ra khỏi phó bản hoặc chuyến hàng trước","loi");
  else if(cat()){
   if(character.level<KHO[XB_MAP][n-1].cap)lenhDatCap(KHO[XB_MAP][n-1].cap);unlocked[3]=unlocked[XB_MAP]=1;if(!(bossHaKhac[3][0]>0))bossHaKhac[3][0]=1;
   for(b=0;b<n-1;b++)if(!(bossHaKhac[XB_MAP][b]>0))bossHaKhac[XB_MAP][b]=1;
   bossCho[XB_MAP]=0;datKho(n-1,true,XB_MAP);lenhXong();if(currentMap!==XB_MAP)changeMap(XB_MAP);else refreshMap(true);bao("Xích Bích Hỏa Hải · "+KHO[XB_MAP][n-1].ten);
  }
 }
 else if(c==="gio"){if(!xb)bao("Chỉ dùng được ở Xích Bích Hỏa Hải","loi");else if(xb.lua.some(Boolean))bao("Thuyền đang cháy rồi","loi");else{xbTranGio();bao("Gió Đông nổi")}}
 else if(c==="mac"){
  if(a===undefined)macBang();
  else if(a==="cu"){if(!mac)bao("Đang mặc đồ thật rồi","loi");else{l=macCu();bao(l||"Đã mặc lại đồ thật, đồ thử đã biến mất",l?"loi":"")}}
  else{
   b=lenhTimBo(a);n=p[1]===undefined?CH_MAX:lenhSo(p[1],0,CH_MAX);
   if(!b||n===null)bao("Cách dùng: /mac, /mac haclong, /mac haclong 9, /mac cu. Bộ: "+lenhTenBo(),"loi");
   else if(cat()){l=macMac(b,n);bao(l||"Đang mặc thử "+b.ten+" +"+n+" ["+rarityNames[b.pham]+"]. Gõ /mac cu để trả đồ thật.",l?"loi":"")}
  }
 }
 else if(c==="quai"){
  n=lenhSo(a,1,2);if(n===null)bao("Cách dùng: /quai 2 để quái đông gấp đôi, /quai 1 để như cũ. Đang là x"+matDo,"loi");
  else if(pb||bmHt)bao("Hãy ra khỏi phó bản hoặc chuyến hàng trước","loi");
  else{datMatDo(n,true);try{localStorage.setItem("tamquoc_mat_do",String(n))}catch(e){hlLog("ghi mật độ quái",e)}if(!map().safe)changeMap(currentMap);questChanged();bao("Quái ở các map: x"+n+(n>1?". Số quái nhiệm vụ gấp đôi, EXP và vàng mỗi con còn một nửa.":", như cũ."))}
 }
 else if(c==="danhhieu"){
  n=lenhSo(a,0,DANH_HIEU.length);if(n===null)bao("Cách dùng: /danhhieu 3 (0–"+DANH_HIEU.length+")","loi");
  else if(cat()){danhHieu.mo=n;danhHieu.nhan=danhHieu.dem=0;danhHieu.chon=null;truyenBoQua();checkUnlocks(true);questChanged();lenhXong();bao(n?"Danh hiệu: "+DANH_HIEU[n-1].ten+". Đổi hình trong bảng Nhân vật, mục Tủ áo.":"Đã bỏ hết danh hiệu")}
 }
 else if(c==="nhac"){
  if(a!==undefined&&!NHAC[a])bao("Bài: "+Object.keys(NHAC).join(", ")+". Gõ /nhac để nhạc tự chọn theo bản đồ.","loi");
  else{am.thu=a||null;am.chon=0;el("amThu").value=a||"";bao(a?"Đang nghe thử: "+NHAC[a].ten:"Nhạc tự chọn theo bản đồ")}
 }
 else if(c==="cuong"){
  n=lenhSo(a,0,CH_MAX);var m=Object.keys(equipment).map(function(k){return equipment[k]}).filter(Boolean);
  if(n===null)bao("Cách dùng: /cuong 9 (0–"+CH_MAX+")","loi");else if(!m.length)bao("Chưa mặc món nào","loi");
  else if(cat()){m.forEach(function(it){if(n)it.enhanceLevel=n;else delete it.enhanceLevel});lenhXong();bao(m.length+" món đang mặc: +"+n)}
 }
 else if(c==="boss"){
  if(pb||bmHt||!bossMapActive())bao("Bản đồ này không có boss. Hãy tới Hắc Phong Động, Quan Độ hoặc Xích Bích.","loi");
  else if(bossConSong())bao("Boss đang sống ngay trên bản đồ","loi");
  else{bossCho[currentMap]=0;spawnBoss();bossTranhXa();bao("Đã gọi "+boss.name)}
 }
 else if(c==="pb"){if(cat()){l=lenhPb(p);bao(l||PB_DS[pb.ma].ten+" · tầng "+pb.tang+" · "+PB_KHO[pb.kho].ten,l?"loi":"")}}
 else if(c==="xpb"){lenh.xpb=!lenh.xpb;lenhLuuLai();bao(lenh.xpb?"BẬT: phó bản không còn thời gian chờ, đánh lại liên tục. Gõ /xpb lần nữa để tắt.":"TẮT: phó bản có thời gian chờ như bình thường.")}
 else if(c==="xb"){lenh.xb=!lenh.xb;lenhLuuLai();bao(lenh.xb?"BẬT: boss không còn thời gian chờ, hạ xong là bia có bùa mới. Gõ /xb lần nữa để tắt.":"TẮT: boss có thời gian chờ như bình thường.")}
 else if(LENH_DH.hasOwnProperty(c))lenhDh(c,p,bao);
 else if(c==="pbcho"){if(cat()){Object.keys(phoBan.cho).forEach(function(k){phoBan.cho[k]=0});saveCharacter();bao("Đã xóa thời gian chờ phó bản")}}
 else if(c==="an"){n=lenhSo(a,1,1e6);if(n===null)bao("Cách dùng: /an 30","loi");else if(cat()){phoBan.an.khan_vang+=n;saveCharacter();bao("+"+n+" ấn Khăn Vàng, đang có "+phoBan.an.khan_vang)}}
 else if(c==="giot"){n=lenhSo(a,1,HOANG_KIM.ky_lan.giot.can);if(n===null)bao("Cách dùng: /giot 5 (1–5)","loi");else if(hoangKim.co.ky_lan)bao("Đã có Kỳ Lân. Gõ /xtinhanh để xóa rồi thử lại","loi");else if(cat()){hoangKim.giot.ky_lan=n;saveCharacter();bao("Đang có "+n+" Giọt Linh Tuyền")}}
 else if(c==="vat"){
  var hv={thuong:0,gap:1,hiem:2}[a],vv=bm.vat;
  if(!vtMo())bao("Cần Lv."+VT.cap+" và đã mở Đào Nguyên","loi");else if(vtMun)bao("Mèo Mun đang ở đây rồi","loi");
  else if(a==="xong"){if(vv.pha!==1)bao("Chưa có việc nào đang làm","loi");else if(cat()){vv.v.c=vv.v.n;vtXong();bao("Đã xong: "+vtTen(vv.v))}}
  else if(hv===undefined)bao("Cách dùng: /vat thuong, /vat gap, /vat hiem hoặc /vat xong","loi");
  else if(cat()){vtDon();if(vv.xong>=VT.ngay)vv.xong=0;vv.v=null;vv.pha=0;vv.h=hv;vv.cho=0;bao("Đã gọi Mèo Mun")}}
 else if(c==="hophu"){if(cat()){phoBan.hoPhu.at=phoBan.hoPhu.giap=1;saveCharacter();bao("Đã có đủ hai nửa Hổ Phù. Vào Đồng Hành, thẻ Hoàng Kim để hợp")}}
 else if(c==="antu"){l=lenhAnTu(p);bao(l||"Đã gọi Tinh Anh",l?"loi":"")}
 else if(c==="tinhanh"){
  if(a===undefined)lenhTaBang();
  else{
   b=lenhTaTen().filter(function(k){return k.replace("_","")===a.replace(/[_\-]/g,"")})[0];n=p[1]===undefined?0:lenhSo(p[1],1,5);
   if(!b||n===null)bao("Cách dùng: /tinhanh, /tinhanh lubo, /tinhanh lubo 5 (1–5 sao). Tên: "+lenhTaTen().map(function(k){return k.replace("_","")}).join(", "),"loi");
   else if(cat()){l=lenhTinhAnh(b,n);bao(l||"Đã mở "+HOANG_KIM[b].ten+" "+hkSaoChu(hoangKim.co[b].sao)+", đang theo bạn",l?"loi":"")}
  }
 }
 else if(c==="xtinhanh"){
  n=Object.keys(hoangKim.co).map(function(k){return HOANG_KIM[k].ten});
  if(cat()){l=lenhXoaTinhAnh();bao(l||(n.length?"Đã xóa "+n.join(", ")+". ":"Chưa có đồng hành Tinh Anh nào. ")+"Số lần thắng để chắc chắn rơi về 0, ấn giữ nguyên.",l?"loi":"")}
 }
 else if(c==="batu"){el("gmToggle").onclick();updateHpUI();bao(gmImmortal?"BẬT bất tử. Gõ /batu lần nữa để tắt.":"TẮT bất tử.")}
 else if(c==="lv"){
  n=lenhSo(a,1,70);if(n===null)bao("Cách dùng: /lv 25 (1–70)","loi");else if(player.dead)bao("Hãy hồi sinh trước","loi");
  else if(cat()){l=lenhDatCap(n);lenhXong();bao("Nhân vật ở Lv."+n+(l.length?" · "+l.join(" · "):""))}
 }
 else if(c==="dps"){if(lenhDo.dps){lenhDpsChu(true).forEach(function(s){bao(s)});lenhDo.dps=null}else{lenhDo.dps={t:0,tong:{"Bạn":0},cua:[]};bao("Bắt đầu đo DPS. Gõ /dps lần nữa để dừng và xem trung bình.")}lenhDo.t=0;if(lenhCanhBao())bao(lenhCanhBao(),"loi");lenhDoVe()}
 else if(c==="thongke"){if(lenhDo.tk){lenhTkChu().forEach(function(s){bao(s)});lenhDo.tk=null}else{lenhDo.tk={t:0,quai:0,exp:0,vang:0,da:0,chet:0,gVang:character.gold,gDa:enhancementStones,gQuai:kills,gChet:player.dead};bao("Bắt đầu thống kê. Gõ /thongke lần nữa để dừng.")}if(lenhCanhBao())bao(lenhCanhBao(),"loi");lenhDoVe()}
 else return false;
 return true;
}
(function(){var o=mk("div");o.id="lenhDo";document.body.appendChild(o)})();
