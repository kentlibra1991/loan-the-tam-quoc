function drawVillageNpc(n,base){
 var near=nearestNpc()===n,now=performance.now(),x=n.x;
 ctx.save();ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(x,base,22,5,0,0,Math.PI*2);ctx.fill();
 if(bmLaNang(n)){bmVeNguoi(x,base);
 }else if(veNpcAnh(n,x,base)){
 }else if(n.sprite==="granary"){
  var chay=khoChay(n.id);if(!qdVat(chay?"kho_chay":"kho",x,base+2,112)){rect(x-34,base-44,68,44,"#1d1518");rect(x-32,base-42,64,40,chay?"#3a2a22":"#a8834a");for(var gi=0;gi<4;gi++)rect(x-32,base-34+gi*10,64,2,"#6a4a2c");rect(x-9,base-24,18,24,"#3a2519");
  ctx.fillStyle=chay?"#2a1c18":"#c9a35a";ctx.beginPath();ctx.moveTo(x-44,base-42);ctx.lineTo(x,base-76);ctx.lineTo(x+44,base-42);ctx.fill()}
 }else if(n.sprite==="board"){
  rect(x-30,base-58,5,58,"#4b3020");rect(x+25,base-58,5,58,"#4b3020");rect(x-36,base-66,72,6,"#7c3b2c");rect(x-27,base-56,54,34,"#8a6238");rect(x-24,base-53,48,28,"#6f4c2a");
  rect(x-20,base-50,14,18,"#efe0b8");rect(x-3,base-48,11,14,"#e2cf9f");rect(x+11,base-50,10,12,"#efe0b8");rect(x-17,base-46,8,1,"#6b5236");rect(x-17,base-42,8,1,"#6b5236");
 }else if(n.sprite==="stele"){
  rect(x-22,base-10,44,10,"#4b4754");rect(x-15,base-74,30,66,"#6d6878");rect(x-11,base-80,22,8,"#7d788a");rect(x-11,base-68,22,54,"#57525f");
  ctx.save();ctx.globalAlpha=.55+.35*Math.sin(now/420);[[-5,-62,10,3],[-1,-62,3,14],[-6,-44,12,3],[-6,-44,3,12],[3,-44,3,12],[-6,-26,12,3]].forEach(function(r){rect(x+r[0],base+r[1],r[2],r[3],"#c98cff")});ctx.restore();
 }else if(n.sprite==="elder"&&drawElder(x-13,base)){
 }else{
  var im=npcSprite(NPC_LOOK[n.sprite]?n.sprite:"keeper"),bob=Math.sin(now/420+n.x)>.4?1:0,face=Math.abs(player.x-n.x)<220?(player.x<n.x?-1:1):n.face;
  ctx.imageSmoothingEnabled=false;ctx.translate(x,base);ctx.scale(face,1);ctx.drawImage(im,-21,-72+bob,42,72-bob);
  if(n.sprite==="smith"){rect(17,-46,4,26,"#6a4a2c");rect(12,-52,14,9,"#8b929c")}
  if(n.sprite==="martial"||n.sprite==="guard"||n.sprite==="captain"){rect(18,-74,3,72,"#6a4a2c");rect(16,-84,7,12,"#c9d2da")}
  if(n.sprite==="scout"){ctx.strokeStyle="#7a5530";ctx.lineWidth=3;ctx.beginPath();ctx.arc(12,-36,20,-1.2,1.2);ctx.stroke()}
  if(n.sprite==="healer"){rect(14,-30,16,10,"#9a6b38");rect(16,-34,5,5,"#6fae5a");rect(22,-35,5,6,"#d8708a")}
 }
 ctx.restore();
 ctx.save();ctx.textAlign="center";ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.strokeStyle="#1b1216";ctx.lineWidth=3;ctx.fillStyle=near?"#ffe07a":"#fff0c0";
 var top=npcCao(n,n.sprite==="granary"?84:n.sprite==="board"?74:n.sprite==="stele"?88:n.sprite==="martial"||n.sprite==="guard"||n.sprite==="captain"?92:84);
 ctx.strokeText(n.name,x,base-top);ctx.fillText(n.name,x,base-top);
 var qm=khoCanDot(n.id)?"🔥":npcMark(n.id);
 if(qm){ctx.font="bold 24px GD Icon,Be Vietnam Pro,system-ui";var qd=npcQuests(n.id)[0];ctx.fillStyle=qm==="?"?"#8df0b2":qd&&qd.q.type==="side"&&!npcCanGap(n.id)?"#8fc7ff":"#ffe07a";ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;var qy=base-top-15-Math.abs(Math.sin(now/300))*5;ctx.strokeText(qm,x,qy);ctx.fillText(qm,x,qy)}
 else if(near){ctx.font="bold 15px GD Icon,Be Vietnam Pro,system-ui";var y=base-top-14-Math.abs(Math.sin(now/260))*4;chuSan("💬",x,y,ctx.font,ctx.fillStyle,["#1b1216",3])}
 ctx.restore();
}
function drawVillageProps(base){
 function v(k,x){if(x>camera-120&&x<camera+W+120)htVe(LANG_ANH,k,0,x,base+2)}
 function gate(x,label){v("cong",x);ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="bold 8px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=2;ctx.strokeStyle="#2a1208";ctx.strokeText(label,x,base-94,72);ctx.fillStyle="#ffe6a8";ctx.fillText(label,x,base-94,72);ctx.restore()}
 gate(62,VILLAGE_NAME.toUpperCase());gate(2030,"ĐÀO NGUYÊN");
 v("coc",803);v("gian",962);v("quay",1141);v("thung",1323);v("lo",1501);
 ctx.save();ctx.globalAlpha=.16+.12*Math.sin(performance.now()/170);ctx.fillStyle="#ffb14a";ctx.beginPath();ctx.ellipse(1493,base-39,10,9,0,0,7);ctx.fill();ctx.restore();
}
function drawVillage(base){if(map().safe)drawVillageProps(base);map().npcs.forEach(function(n){if(n.x>camera-90&&n.x<camera+W+90)drawVillageNpc(n,base)})}

// ----- 9. TÙY CHỌN GIAO DIỆN: khoá lưu riêng, không đụng vào save nhân vật -----
var UI_KEY="tamquoc_ui_v1",UI_DEF={hud:1,btn:1,chu:1,alpha:1,quest:true,help:true,map:true,auto:true,tuong:true,vien:true,sang:true,rung:true,swap:false,canNoi:true,nutA:1,nutNgang:true,tuAn:true,muot:true},uiPrefs={};
var UI_ROWS=[
 {k:"hud",name:"Cỡ bảng thông tin",note:"HP, EXP, nhiệm vụ",min:.8,max:1.3,step:.1},
 {k:"btn",name:"Cỡ nút điều khiển",note:"Cần điều khiển, nút chiến đấu và kỹ năng",min:.8,max:1.3,step:.1},
 {k:"nutA",name:"Độ rõ của nút",note:"Giảm để nút trong hơn, nhìn rõ trận đấu",min:.3,max:1,step:.1},
 {k:"nutNgang",name:"Kiểu xếp nút đánh",note:"Dùng khi cầm ngang điện thoại. Cầm dọc luôn là vòng cung",chu:["VÒNG CUNG","HÀNG NGANG"]},
 {k:"tuAn",name:"Ẩn nút đánh khi bật Auto",note:"Chạm vào góc nút thì hiện lại, 4 giây không bấm thì ẩn. Gặp boss tự hiện đủ nút"},
 {k:"chu",name:"Cỡ chữ",note:"Lời thoại, nhiệm vụ, thông báo và thiết lập",min:.9,max:1.3,step:.1},
 {k:"alpha",name:"Độ rõ của bảng thông tin",note:"HP, EXP, nhiệm vụ",min:.4,max:1,step:.1},
 {k:"canNoi",name:"Kiểu cần điều khiển",note:"Nổi: chạm đâu trong vùng dưới bên cần cũng được. Cố định: chạm đúng vòng",chu:["CỐ ĐỊNH","NỔI"]},
 {k:"swap",name:"Đổi bên nút chiến đấu",note:"Nút đánh bên trái, cần điều khiển bên phải"},
 {k:"quest",name:"Hiện bảng nhiệm vụ"},{k:"map",name:"Hiện nút Thế giới và Bản đồ",note:"Trên điện thoại hai nút này nằm trong menu ☰"},{k:"auto",name:"Hiện nút AUTO nhanh",note:"Tắt thì vẫn bật/tắt được trong tab Auto Farm"},
 {k:"tuong",name:"Hiện danh tướng",note:"Tắt hình cho máy yếu, tướng vẫn đánh"},
 {k:"vien",name:"Hiệu ứng viền trang bị",note:"Tắt thì đốm sáng đứng yên, vẫn sáng theo cấp cường hóa"},
 {k:"sang",name:"Ánh sáng và bóng nhân vật",note:"Có từ danh hiệu Nghĩa Sĩ. Tắt cho máy yếu"},
 {k:"muot",name:"Ưu tiên 60 khung hình",note:"Máy hụt khung thì tự giảm độ nét cảnh. Tắt để luôn nét nhất"},
 {k:"rung",name:"Rung màn hình",note:"Tắt nếu chóng mặt hoặc muốn màn hình đứng yên"},
 {k:"help",name:"Hiện hướng dẫn phím",note:"Chỉ có trên máy tính"}
];
function loadUiPrefs(){
 for(var k in UI_DEF)uiPrefs[k]=UI_DEF[k];
 try{var d=JSON.parse(localStorage.getItem(UI_KEY)||"{}");UI_ROWS.forEach(function(r){if(typeof d[r.k]===typeof UI_DEF[r.k])uiPrefs[r.k]=r.min?Math.max(r.min,Math.min(r.max,d[r.k])):d[r.k]});if(d.nutA===undefined&&typeof d.alpha==="number")uiPrefs.nutA=uiPrefs.alpha}catch(e){hlLog("đọc tùy chọn giao diện",e)}
}
function applyUiPrefs(save){
 var s=document.documentElement.style,c=document.body.classList;
 s.setProperty("--hudS",uiPrefs.hud);s.setProperty("--btnS",uiPrefs.btn);s.setProperty("--uiA",uiPrefs.alpha);s.setProperty("--chuS",uiPrefs.chu);
 s.setProperty("--nutA",uiPrefs.nutA);c.toggle("nutNgang",uiPrefs.nutNgang);nutVua();c.toggle("uiSwap",uiPrefs.swap);c.toggle("tatVien",!uiPrefs.vien);["quest","map","auto","help"].forEach(function(k){c.toggle("no-"+k,!uiPrefs[k])});
 if(save)try{localStorage.setItem(UI_KEY,JSON.stringify(uiPrefs))}catch(e){hlLog("lưu tùy chọn giao diện",e)}
}
function uiHang(r){
  var row=mk("div","settingsRow"),t=mk("div");t.appendChild(mk("b","",r.name));if(r.note)t.appendChild(mk("small","",r.note));row.appendChild(t);
  if(r.min){
   var st=mk("div","uiStep"),a=mk("button","","−"),v=mk("span","",pct(uiPrefs[r.k])),b=mk("button","","+");a.type=b.type="button";a.setAttribute("aria-label","Giảm "+r.name);b.setAttribute("aria-label","Tăng "+r.name);
   function go(d){uiPrefs[r.k]=+Math.max(r.min,Math.min(r.max,uiPrefs[r.k]+d)).toFixed(2);applyUiPrefs(true);v.textContent=pct(uiPrefs[r.k]);a.disabled=uiPrefs[r.k]<=r.min;b.disabled=uiPrefs[r.k]>=r.max}
   a.disabled=uiPrefs[r.k]<=r.min;b.disabled=uiPrefs[r.k]>=r.max;a.onclick=function(){go(-r.step)};b.onclick=function(){go(r.step)};st.appendChild(a);st.appendChild(v);st.appendChild(b);row.appendChild(st);
  }else{
   var chu=r.chu||["TẮT","BẬT"],g=mk("button",uiPrefs[r.k]?"active":"",chu[+uiPrefs[r.k]]);g.type="button";g.setAttribute("data-ui",r.k);
   g.onclick=function(){uiPrefs[r.k]=!uiPrefs[r.k];applyUiPrefs(true);g.textContent=chu[+uiPrefs[r.k]];g.classList.toggle("active",uiPrefs[r.k])};row.appendChild(g);
  }
  return row;
}
function buildUiPane(){
 var root=el("menuPaneUi");root.innerHTML="";
 UI_ROWS.forEach(function(r){root.appendChild(uiHang(r))});
 var rs=mk("button","skRespec","KHÔI PHỤC GIAO DIỆN MẶC ĐỊNH");rs.type="button";rs.onclick=function(){for(var k in UI_DEF)uiPrefs[k]=UI_DEF[k];applyUiPrefs(true);buildUiPane()};root.appendChild(rs);
}
// ----- 9B. NÚT ĐÁNH HÀNG NGANG VÀ TỰ THU GỌN KHI AUTO (v6.18) -----
// Thu gọn chỉ đổi lớp nutGon trên body, các nút vẫn còn nguyên nên không ảnh hưởng Auto hay phím bấm.
var NUT={cho:4000,sauBoss:2000,rong:420,trai:214}; // cho: không bấm bao lâu thì ẩn lại (ms) · rong: bề ngang hàng nút · trai: chỗ cho cần, bình thuốc và nút AUTO
var nutHien=0,nutGon=false;
function nutCoBoss(){return bossFight()||!!pb&&!pb.xong&&mobs.some(function(m){return m.pb&&m.laBoss&&m.hp>0})}
function nutTick(){ // chạy mỗi khung khi đang chơi
 if(!CAM_UNG)return;var t=performance.now(),gon=false;
 if(autoCombat&&uiPrefs.tuAn&&huongDan>=MD_HD_XONG){
  if(attackHeld||guardHeld)nutHien=Math.max(nutHien,t+NUT.cho);
  if(nutCoBoss())nutHien=Math.max(nutHien,t+NUT.sauBoss);
  gon=t>=nutHien;
 }
 if(gon!==nutGon){nutGon=gon;document.body.classList.toggle("nutGon",gon)}
}
function nutDaiVe(){ // dải icon chỉ để xem hồi chiêu, đủ cả ba trang
 for(var i=0;i<SKILL_SLOT_COUNT;i++)(function(o,i){
  var id=skillSlots[i],d=id&&skillById[id],cd=id?(skillCd[id]||0):0,b=o.lastChild;
  uiSet("daiIcon"+i,id||"",function(){if(d)knIcon(o.firstChild,d);o.className=d?d.ult?"ult":"":"trong"});
  uiSet("daiCho"+i,cd>0,function(v){o.classList.toggle("cho",v)});uiSet("daiSo"+i,cd>0?Math.ceil(cd):"",function(v){b.textContent=v});
  if(cd>0)uiSet("daiPhan"+i,Math.round(cd/d.cd*25)*4+"%",function(v){b.style.setProperty("--cd",v)});
 })(el("nutDai").children[i],i);
}
function nutVua(){ // hàng ngang không được lấn sang cần điều khiển trên máy hẹp
 var w=el("mobile").clientWidth;if(!w)return;var s=document.documentElement.style,n=Math.max(.8,Math.min(1.3,w/(NUT.rong+NUT.trai))),b=Math.min(uiPrefs.btn,n);
 s.setProperty("--bsN",n.toFixed(3));s.setProperty("--bsH",b.toFixed(3));s.setProperty("--binhR",Math.max(100,Math.floor(w-(NUT.rong+108)*b))+"px");
}
(function(){
 var r=el("rightDock"),dai=mk("div"),cham=mk("div");dai.id="nutDai";cham.id="nutCham";
 for(var i=0;i<SKILL_SLOT_COUNT;i++){var o=mk("i","trong");o.appendChild(mk("span","ico"));o.appendChild(mk("b"));dai.appendChild(o)}
 r.appendChild(cham);r.appendChild(dai);
 // Chạm lần đầu chỉ gọi nút về, không đánh. Bấm nút nào cũng tính lại 4 giây.
 r.addEventListener("pointerdown",function(){nutHien=Math.max(nutHien,performance.now()+NUT.cho)},true);
 cham.addEventListener("touchstart",function(e){if(e.cancelable)e.preventDefault()},{passive:false});
 window.addEventListener("resize",nutVua);window.addEventListener("orientationchange",function(){setTimeout(nutVua,300)});
})();
// Công cụ GM không hiện cho người chơi thường: chạm 7 lần vào dòng phiên bản để mở trong phiên này.
var gmTaps=0;
function bindGmUnlock(){el("gameVersion").onclick=function(){if(++gmTaps===7){document.body.classList.add("gm");showToast("Đã mở công cụ GM")}}}
var bagFilter="all";
function bagMatch(it){return bagFilter==="all"||(bagFilter==="set"?!!boCua(it):bagFilter==="locked"?!!it.locked:bagFilter==="unlocked"?!it.locked:bagFilter==="up"?isUpgrade(it):bagFilter==="fav"?!!it.fav:bagFilter.charAt(0)==="r"?(it.rarity||0)>=Number(bagFilter.slice(1)):it.slot===bagFilter)}

