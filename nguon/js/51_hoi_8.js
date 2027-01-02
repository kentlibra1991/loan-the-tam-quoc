// ===== HỒI 8 · RỪNG TRƯỚC LOÀI NGƯỜI: nhiệm vụ, Ấn Cùng Kỳ, cách mở map. Chạy ngay sau hoang_co.js =====
// ----- 1. Cách mở map -----
MAP_GATES[HC_MAP]=[{quest:"binh_an"}];
PORTALS[VILLAGE_MAP].push({x:58,to:HC_MAP,r:60});
// ----- 2. Ấn cổ: cấp 0 là chưa có. hoi: ấn mở ở hồi nào -----
var AN={muc:[0,.04,.06,.08,.1,.12],gia:[0,0,20,40,60,80],hoi:4,nhanh:1.25,nac:20,
 ds:[{ma:"cung_ky",ten:"Ấn Cùng Kỳ",hoi:8},{ma:"hon_don",ten:"Ấn Hỗn Độn",hoi:9},{ma:"thao_thiet",ten:"Ấn Thao Thiết",hoi:10}]}; // nhanh 1.25: hồi chiêu rút còn 80% thời gian · nac 20: mỗi 5% máu boss
var hcAn=0,anHung=0,anBoss=new WeakMap();
function anTang(){return hcAn?AN.muc[hcAn]:0}
var _msAn=moveSpeed;moveSpeed=function(){return _msAn()*(1+anTang())};
function anHoi(){return anHung>0?AN.nhanh:1} // updateSkillSystem nhân vào nhịp hồi chiêu
function anBat(){if(!hcAn||player.dead)return;if(anHung<=0)spawnParticles(player.x+player.w/2,player.y+player.h-4,"#ffc24a",8,90);anHung=AN.hoi}
var _hkAn=handleMobKill;handleMobKill=function(m,s){var da=m.killCredited;_hkAn(m,s);if(!da&&m.killCredited)anBat()};
function anTheo(b,max){if(!b||!(max>0))return;var n=Math.ceil(Math.max(0,b.hp)/max*AN.nac),cu=anBoss.get(b);anBoss.set(b,n);if(cu!==undefined&&n<cu)anBat()}
var _usAn=updateSkillSystem;updateSkillSystem=function(dt){
 _usAn(dt);if(anHung>0)anHung-=dt;if(!hcAn)return;
 if(boss&&!boss.dead)anTheo(boss,boss.max);if(pb)mobs.forEach(function(m){if(m.laBoss)anTheo(m,m.max)})};
var _kmAn=khoMo;khoMo=function(i,id){id=id||KHO_MAP;return _kmAn(i,id)&&(id!==HC_MAP||i===0||hcAn>i)};
var _ktAn=khoThieu;khoThieu=function(i,id){id=id||KHO_MAP;var t=_ktAn(i,id);return id===HC_MAP&&i>0&&hcAn<=i?(t?t+" · ":"")+"Ấn Cùng Kỳ cấp "+(i+1):t};
function anNang(){
 var g=AN.gia[hcAn+1];if(!hcAn||!g||hcManh<g)return false;
 hcManh-=g;hcAn++;refreshVitals();saveCharacter();playSfx("moKhoa");showToast("Ấn Cùng Kỳ lên cấp "+hcAn);anVe();updateCharacterUI();return true}
// ----- 3. Bảng ấn trong thẻ Nhân vật -----
(function(){
 var st=mk("style");st.textContent="#anCo{display:none}#anCo h4{margin:14px 0 6px;font-size:12px;color:#ffe3a4;letter-spacing:.04em}#anCo .anO{display:flex;gap:10px;align-items:center;padding:8px;margin-bottom:6px;border:1px solid #8a6a3c;border-radius:10px;background:#0003}#anCo .anO.mo{border-color:#e4c47f}#anCo .anO.khoa img{filter:grayscale(1);opacity:.45}#anCo img{flex:none;width:52px;height:52px;object-fit:contain}#anCo .anO>div{flex:1;min-width:0;font-size:12px;line-height:1.45}#anCo b{display:block;font-size:14px;color:#ffe3a0}#anCo .anM{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12px}#anCo .anM img{width:22px;height:22px}#anCo .anM i{flex:1;height:8px;border-radius:4px;background:#170e0f;overflow:hidden}#anCo .anM u{display:block;height:100%;background:linear-gradient(90deg,#c98a2c,#ffd66e)}#anCo button{min-height:44px;padding:0 14px;flex:none}#anCo .anKe{font-size:12px;line-height:1.45}@media(max-width:620px){#anCo .anO{flex-wrap:wrap}#anCo .anO>div{flex:1 1 140px}#anCo button{width:100%}}";
 document.head.appendChild(st);var o=mk("div");o.id="anCo";el("dhPane").parentNode.insertBefore(o,el("dhPane").nextSibling);
})();
function pct(x){return Math.round(x*100)+"%"}
function anVe(){
 var o=el("anCo"),dau=[hcAn,hcManh,!!unlocked[HC_MAP]]+"";if(o._dau===dau)return;o._dau=dau;o.innerHTML="";o.style.display=unlocked[HC_MAP]?"block":"none";if(!unlocked[HC_MAP])return;
 o.appendChild(mk("h4","","ẤN CỔ"));
 AN.ds.forEach(function(a,i){
  var co=i===0&&hcAn>0,d=mk("div","anO "+(co?"mo":"khoa")),h=mk("img"),c=mk("div");h.src=HC_ANH.icon[a.ma];h.alt="";d.appendChild(h);d.appendChild(c);c.appendChild(mk("b","",a.ten+(co?" · Cấp "+hcAn+"/5":"")));
  if(!co){c.appendChild(mk("div","",i===0?"Hạ Cùng Kỳ trong nhiệm vụ “Hổ có cánh” để nhận.":"Mở ở Hồi "+a.hoi+"."));o.appendChild(d);return}
  c.appendChild(mk("div","","Tốc chạy và tốc đánh +"+pct(anTang())+"."));c.appendChild(mk("div","","Hạ một quái: hồi chiêu nhanh hơn 20% trong 4 giây. Mỗi 5% máu boss mất đi cũng tính như hạ một quái."));
  var g=AN.gia[hcAn+1],m=mk("div","anM"),q=mk("img");q.src=HC_ANH.icon.manh;q.alt="";m.appendChild(q);
  if(g){var v=mk("i"),u=mk("u");u.style.width=Math.min(100,hcManh/g*100)+"%";v.appendChild(u);m.appendChild(mk("span","",hcManh+"/"+g+" mảnh"));m.appendChild(v);c.appendChild(m);c.appendChild(mk("div","anKe","Cấp "+(hcAn+1)+": +"+pct(AN.muc[hcAn+1])+(hcAn<3?" · mở độ "+KHO[HC_MAP][hcAn].ten:"")))
   var b=mk("button","","NÂNG CẤP");b.type="button";b.id="anNangNut";b.disabled=hcManh<g;b.onclick=anNang;d.appendChild(b)}
  else{m.appendChild(mk("span","","Đã đạt cấp cao nhất · còn "+hcManh+" mảnh"));c.appendChild(m)}
  o.appendChild(d)});
 if(hcAn)o.appendChild(mk("div","anKe","Mảnh Cùng Kỳ: hạ Cùng Kỳ được 1–10 mảnh, hạ Tinh Anh Sơn Tiêu Vương có cơ hội được 1 mảnh."));
}
var _ucAn=updateCharacterUI;updateCharacterUI=function(){_ucAn();if(el("anCo"))anVe()};

// ----- 4. Nhiệm vụ 8.1–8.7 -----
(function(){
HOI[8]="Rừng trước loài người";
var LB="npc_luu_ba",TS="npc_hc_thong_soai",BD="npc_hc_bach_diem",CK="hc_ck",LI="hc_linh",T=HC_TRUYEN.tranh,Q=questById;
var ME=NV>1?NV_DS[NV].hinh:"",G=["","thiếu hiệp","cô","đại sư","cô nương","tráng sĩ","nữ hiệp","thiếu hiệp","thiếu hiệp","Ôn gia","Hồ công tử"][NV]||"thiếu hiệp",GH=G.charAt(0).toUpperCase()+G.slice(1);
// Lời riêng của người đang chơi: 8.1, 8.5, 8.7
var R=[["Bạn áp tai xuống nền miếu. Một hơi thở vào, rất dài. Mãi không thấy thở ra.","Bạn thử đọc khẽ tên mình: {ten}. Trong rừng có tiếng gì vừa nuốt nước bọt.","Bạn sờ lên chỗ tên bị cạo. Ở Lạc Dương cũng có tấm bia khắc tên bạn. Nếu ai đó cạo nó đi, bạn có còn đứng đây không?"],
 ["Chuông của ta không kêu. Chuông im thì thứ ở dưới không phải ma.","Tên thật đừng gọi to quá. Ta giấu tên năm người suốt bao năm, cũng vì sợ có kẻ nghe thấy.","Cạo tên là để bắt ai đó biến mất. Người nhà ta thì khác, tên nào ta cũng dán bùa giữ lại."],
 ["Tiểu tăng tưởng bụng mình réo. Hóa ra là đất réo.","Thí chủ đọc lại tên đi, tiểu tăng ghi vào sổ. Lỡ có bị ăn mất thì còn chỗ mà tra.","Tên nhòe nước thì còn lần ra được. Cạo thế này là có người cố ý."],
 ["Nó thở theo nhịp. Bốn phách vào, bốn phách ra. Ai đó từng ru nó ngủ.","Cả rừng vừa im bặt. Ta gảy đàn bao năm, chưa khúc nào làm người ta im nhanh như thế.","Chỗ bị cạo vẫn còn ngân. Tên mất rồi mà tiếng gọi thì chưa tắt."],
 ["Đất mà cũng ngáy à? Để ta rót cho nó một chén, may ra ngủ say hơn.","Điền Sinh hả? Tên hay! Đứng sau lưng ta, làm một ngụm là hết run ngay.","Ta rót rượu xuống vực mà không nghe tiếng chạm đáy. Lần đầu ta thấy tiếc rượu."],
 ["Hoàng Phiêu không chịu bước qua cổng miếu. Nó chỉ đứng lại như thế khi phía trước có thú dữ.","Ta mang tên người khác ra trận bao năm. Ai vừa lấy lại được tên mình, ta giữ cho bằng được.","Tên ta từng bị khắc sai. Khắc sai thì còn sửa được. Cạo đi rồi thì lấy gì mà sửa?"],
 ["Ta không nghe thấy tiếng thở. Nhưng kim trong hộp đang rung, cả hai mươi sáu cây.","Đứng yên dưới bóng dù. Kẻ nào lại gần ba bước, ta bắn.","Xích nào cũng có một mắt yếu nhất. Cạo tên trên mắt này là để giấu chỗ yếu ấy."],
 ["Mùi này… Ta biết mùi này. Vậy mà mèo con bảo rừng không còn nữa.","Ta từng gọi tên từng người để họ chạy. Lần này ta đứng lại giữ một cái tên.","Loài của ta cũng bị cạo khỏi sách như thế này. Vậy mà ta vẫn còn đây."],
 ["Dưới này có tiếng xích kéo. Ta nghe cả đời rồi, không nhầm được.","Đọc tên đi. Người của ta áp giải, ta nhớ tên từng người một.","Ta từng đọc nhiều bản án. Án nặng nhất là xóa tên. Kẻ nào cạo chỗ này cũng biết điều đó."],
 ["Tai ta dựng hết cả lên rồi đây. Thở dài một hơi thế kia, phổi nó phải to bằng quả núi.","Nói nhỏ thôi. Trong rừng mà gọi tên thật là dại nhất đấy, người trong tộc ta dặn vậy.","Có người cất công cạo đi thì tên này đáng giá lắm. Ta mà giấu, ta cũng giấu cái đáng giá nhất."]][NV-1]||[];
function r(i){return [ME,R[i]]}
function m(o){return Object.assign({type:"main",tuNhan:true,tuTra:true,hoi:8,cap:65,lv:70,share:1},o)}
var DAN=BDG?TS:BD; // chơi Bạch Diệm thì chính người này dẫn đường, Thống Soái giao việc
var MOI=[
 m({id:"hc_dat_tho",name:"Đất thở",giver:LB,gold:10000,stones:10,canhTr:"hc_cua",
  desc:"Đèn đã tắt mà đất dưới miếu vẫn rung như có gì đang thở. Nói chuyện với Lưu Bá rồi xuống cửa rừng.",
  moi:[[LB,"Đèn tắt rồi mà lão vẫn không ngủ được. "+GH+" áp tai xuống đất mà nghe. Nền miếu phập phồng, như có con gì đang thở."],r(0),["mun","Mun không xuống đó đâu nhé. Mun ở trên này canh cho."]],
  goals:[{k:"talk",npc:LB,map:VILLAGE_MAP,n:1,label:"Hỏi Lưu Bá về tiếng thở dưới miếu"},{k:"reach",map:HC_MAP,x:[0,2400],feet:420,n:1,label:"Xuống cửa rừng, cổng ở đầu thôn phía tây"}]}),
 m({id:"hc_canh_nguc",name:"Người canh ngục",giver:TS,gold:15000,stones:15,
  desc:"Tám nghìn tượng binh quay mặt vào trong, không phải ra ngoài. Đẩy lùi thú rừng giúp Thống Soái giữ cửa.",
  moi:[[TS,"Bốn trăm năm ta tưởng mình canh cho một ông vua ngủ. Hóa ra ta canh cho thứ khác đừng dậy."],[TS,"Xích trong rừng lỏng rồi, thú rừng tràn ra tận cửa. Đẩy chúng lùi lại giúp ta."]],
  loi:[[.3,TS,"Tám nghìn quân, không một ai quay mặt ra ngoài. Vậy mà bốn trăm năm ta không hỏi vì sao."],[.7,TS,""]],
  xong:[[TS,BDG?"Cửa yên được một lúc rồi. Nhưng trên cây cao có dấu chân đỏ như than. Giống hệt chân ngươi.":"Cửa yên được một lúc rồi. Nhưng có kẻ đi lại trên cây, không phải thú. Dấu chân đỏ như than."]],
  goals:[{k:"kill",map:HC_MAP,who:["*"],n:600,nhan:1,label:"Quái ở Hoang Cổ Lâm"}]}),
 m({id:"hc_dau_chan",name:"Dấu chân đỏ",giver:TS,gold:12000,stones:12,canhTr:"hc_gap",
  desc:BDG?"Dấu chân cũ của chính bạn còn hằn trên ba tầng cao. Lần theo để tìm về chỗ ở năm xưa.":"Có dấu chân đỏ trên ba tầng cao. Lần theo xem là của ai.",
  moi:BDG?[[TS,"Ba dấu, dấu nào cũng ở tầng cao. Là chân ngươi, mà cũ bốn trăm năm rồi. Ngươi từng ở đây à?"],["bd","Ta không nhớ. Chân ta thì nhớ."]]:[[TS,"Ba dấu chân, dấu nào cũng ở tầng cao. Ta nặng quá, leo không nổi. Ngươi lên xem giúp."]],
  goals:[{k:"reach",map:HC_MAP,x:[370,530],feet:332,n:1,label:"Dấu chân đỏ ở tầng hai"},{k:"reach",map:HC_MAP,x:[1310,1470],feet:244,n:1,label:"Dấu chân đỏ ở tầng ba"},{k:"reach",map:HC_MAP,x:[1560,1700],feet:156,n:1,label:"Dấu chân đỏ ở tầng cao nhất"}]}),
 m({id:"hc_rung_chay",name:"Rừng chạy",giver:DAN,gold:12000,stones:12,
  desc:"Thú Triều tràn qua từng tầng. Né năm đợt để xem bầy thú chạy đi đâu.",
  moi:BDG?[[TS,"Đất lại rung. Thú Triều tới, năm đợt nữa mới ngớt. Tầng nào sáng lên thì rời tầng đó."],["bd","Ta biết. Hồi nhỏ ta chạy cùng chúng."]]:[[BD,"Nghe không? Đất lại rung rồi. Năm đợt nữa mới ngớt. Tầng nào sáng lên thì rời tầng đó."]],
  loi:[[.4,DAN,BDG?"Chúng không húc ngươi vì ghét ngươi. Chúng có nhìn thấy ngươi đâu.":"Chúng không đuổi ngươi đâu. Nhìn mắt chúng mà xem."],[.8,BDG?"bd":BD,"Con đầu đàn chạy mà không nhìn đường. Nó sợ thứ ở sau lưng hơn là sợ vực."]],
  xong:BDG?[["bd","Chúng không săn ai cả. Chúng đang chạy trốn. Ngày trước cũng thế, ngay trước khi cả bầy ta biến mất."],[TS,"Trốn thứ gì?"],["bd","Ta không nhớ. Không ai nhớ. Đó mới là chỗ đáng sợ."]]:[[BD,"Bầy thú không săn ai cả. Chúng đang chạy trốn. Có thứ gì ở đáy rừng vừa thức."]],
  goals:[{k:"ne",map:HC_MAP,n:5,label:"Né một đợt Thú Triều mà không bị húc"}]}),
 m({id:"hc_ngay_thang",name:"Kẻ ngay thẳng",giver:TS,gold:15000,stones:15,
  desc:"Một tượng binh vừa nhớ ra tên mình, thú rừng liền nhắm vào hắn. Gặp Thống Soái để giữ hắn qua năm đợt quái.",
  ask:"Điền Sinh đứng ngoài kia, không chịu lùi. Hắn bảo bốn trăm năm mới có lại cái tên, chết cũng phải đứng thẳng mà chết. Giữ hắn qua năm đợt giúp ta.",
  moi:[[LI,"Ta… tên là Điền Sinh! Nhà ta có hai con trâu. Ta nhớ ra rồi!"],[TS,"Hắn là người đầu tiên trong tám nghìn người nhớ ra. Nhưng hắn gọi to quá, cả khu rừng vừa im bặt. Lại đây, giữ hắn giúp ta."],r(1)],
  xong:[[LI,"Ta vẫn đứng. Ta vẫn nhớ. Điền Sinh. Điền Sinh!"],[CK,"Một cái tên vừa chín. Mà bên cạnh còn cái khác nữa… Ngươi có một cái tên nghìn người gọi. Thơm quá."],[TS,"Cùng Kỳ, kẻ ăn tên. Nó chỉ tìm tới người ngay thẳng. Tấm Bia Phong Ấn cuối rừng vừa nứt rồi."]],
  goals:[{k:"canh",canh:"tuong",map:HC_MAP,n:1,label:"Gặp Thống Soái, giữ Điền Sinh qua năm đợt quái"}]}),
 m({id:"hc_ho_canh",name:"Hổ có cánh",giver:DAN,gold:20000,stones:20,
  desc:"Bóc bùa ở Bia Phong Ấn cuối rừng và hạ Cùng Kỳ.",
  moi:BDG?[[TS,"Nó bị nhốt sau tấm bia cuối rừng. Hổ mọc cánh, nuốt tên người ta như nuốt thóc. Bóc bùa rồi đánh cho nó nhả ra."],["bd","Cả bầy ta đều có tên. Ta muốn xem chúng có ở trong bụng nó không."]]:[[BD,"Nó bị nhốt sau tấm bia cuối rừng. Hổ mọc cánh, nuốt tên người ta như nuốt thóc. Bóc bùa rồi đánh cho nó nhả ra."],[BD,"Đừng để nó chụp được bóng. Ngươi sẽ phải đánh với chính mình đấy."]],
  xong:[["","Bụng con hổ rách ra. Không có máu. Những cái tên bay lên như đom đóm, cái nào cũng tìm đường về."],[CK,"Ta chỉ được nếm thôi… Phần ngon ta phải nộp… cho kẻ khác…"],[DAN,"Cầm lấy cái ấn này. Nó từng khóa con hổ, giờ nó nghe ngươi."],["","Bạn nhận được Ấn Cùng Kỳ. Mở thẻ Nhân vật để xem."]],
  goals:[{k:"boss",map:HC_MAP,name:regionalBossDefs[HC_MAP].name,n:1,label:"Hạ Cùng Kỳ ở Bia Phong Ấn"}]}),
 m({id:"hc_ten_xich",name:"Tên trên xích",giver:TS,gold:30000,stones:30,canhTr:"hc_day",
  desc:"Hạ Cùng Kỳ độ Khó ba lần để gom đủ ba mắt xích. Ấn Cùng Kỳ cấp 2 mới mở được độ Khó.",
  moi:[[TS,"Nó lành lại rồi. Tấm bia chỉ giữ được xác, không giữ được cơn đói. Phải đánh lúc nó mạnh, ba lần, mỗi lần nó nhả ra một mắt xích."],[TS,"Nuôi cái ấn lên cấp 2 thì lối vào độ Khó mới mở. Mảnh ấn nằm trong bụng con hổ, và trong tay Sơn Tiêu Vương."]],
  loi:[[.33,"","Mắt xích thứ nhất. Trên thép khắc nửa chữ."],[.66,CK,"Ngươi gom xích làm gì? Xích ấy không khóa ta. Ta chỉ nằm cạnh nó thôi."]],
  xong:[r(2),[TS,"Về nghỉ đi. Ta canh cửa này quen rồi, canh thêm một cái vực nữa cũng được."]],
  goals:[{k:"boss",map:HC_MAP,name:regionalBossDefs[HC_MAP].name,kho:1,n:3,label:"Hạ Cùng Kỳ, độ Khó trở lên"}]})
];
QUESTS.push.apply(QUESTS,MOI);MOI.forEach(function(q){Q[q.id]=q;CHINH.push(q)});
Object.assign(CANH_TRUYEN,{
 hc_cua:[["","Bên kia cổng không phải hầm mộ. Là một khu rừng, già hơn mọi cuốn sách từng chép.",T[0]],["","Hai hàng tượng binh đứng canh lối vào. Tất cả đều quay mặt vào trong."],[TS,"Ngươi có biết vì sao bọn ta quay lưng lại với ngươi không?"],[TS,"Vì thứ đáng sợ không ở phía ngươi."]],
 hc_gap:BDG?[["","Dấu chân thứ ba nằm trên một cành cây rộng bằng con đường. {ten} ngồi xuống, đặt tay vào vết cũ. Vừa khít.",T[1]],["bd","Ta từng ngủ ở đây. Cả bầy ngủ ở đây."],["","Dưới gốc cây, bộ xương của con thú to bằng ngôi nhà đã phủ rêu."],["bd","Mèo con bảo rừng này không còn nữa. Nó còn. Chỉ là không ai dám nhớ."]]
  :[["","Dấu chân thứ ba còn ấm. Ngay trên đầu bạn, có người đang ngồi.",T[1]],[BD,"Ngươi lần theo ta từ dưới gốc lên tới đây. Mắt tốt đấy."],[BD,"Ta là Bạch Diệm. Hồi trước ta sống ở khu rừng này."],[BD,"Mèo con bảo rừng này không còn nữa. Nó còn. Chỉ là không ai dám nhớ."]],
 hc_day:[["","Ba mắt xích ghép lại thành một vòng. Trên vòng từng có một cái tên. Ai đó đã cạo đi.",T[2]],[TS,"Bốn trăm năm ta canh cái tên này. Giờ mới biết nó đã bị cạo."],["","Đất dưới chân nứt ra. Đáy rừng sụp xuống, lộ một cái vực sáng tím, nhìn mãi không thấy đáy."],BDG?["bd","Dưới rừng còn có chỗ sâu hơn. Hồi nhỏ, cả bầy không ai dám nhắc tới nó."]:[BD,"Dưới rừng còn có chỗ sâu hơn. Hồi ta ở đây, không ai dám nhắc tới nó."],[TS,"Vạn Quỷ Uyên. Ta cứ tưởng đó chỉ là chuyện để dọa lính mới."]]
});
// Người trong rừng
function nut(l,d){return {label:l,to:d}}
var NTS={id:TS,name:"Tượng Binh Thống Soái",x:640,face:1,radius:58,sprite:"captain",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Quay mặt vào trong mà đứng. Ở đây, thứ đáng canh nằm phía sau rừng.",options:[nut("Các ngươi canh ai?","b"),nut("Thú Triều là gì?","c")]},
 b:{text:"Người ta bảo ta canh lăng vua. Ta đứng bốn trăm năm mới để ý: cửa lăng mở vào trong, mà then cài thì ở ngoài. Không ai cài then ngoài để giữ trộm cả."},
 c:{text:"Bầy thú chạy qua một tầng rừng. Tầng nào sáng lên thì leo sang tầng khác, hoặc đỡ cho đúng lúc. Quái nào đứng đó cũng bị húc như ngươi."}}}};
var NBD={id:BD,name:"Bạch Diệm",x:738,face:-1,radius:50,sprite:"guard",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Ngươi không lùi lại khi thấy ta. Ít người như thế.",options:[nut("Cùng Kỳ là thứ gì?","b"),nut("Sao ngươi bỏ rừng mà đi?","c")]},
 b:{text:"Hổ có cánh. Nó nghe hai người cãi nhau thì ăn người nói thật. Nó thích tên, tên càng nhiều người gọi thì càng thơm."},
 c:{text:"Ta chạy ra báo tin. Báo xong quay lại thì không tìm thấy đường về nữa."}}}};
NPC_ANH[TS]={img:PB_ANH.thong_soai.img,m:PB_ANH.thong_soai.m.idle,k:.54,cao:116};
NPC_ANH[BD]={img:newImg(HC_TRUYEN.bd.src),m:[HC_TRUYEN.bd.m,HC_TRUYEN.bd.m],k:.36,cao:108};
NPC_ANH[CK]={img:newImg(HC_ANH.icon.cung_ky),m:[HC_TRUYEN.ck]};NPC_ANH[LI]={img:PB_ANH.tuong_giao.img,m:PB_ANH.tuong_giao.m.idle};
maps[HC_MAP].npcs=[NTS];
function bdHien(){var l=maps[HC_MAP].npcs,i=l.indexOf(NBD),co=!BDG&&questStatus("hc_dau_chan")==="done";if(co&&i<0)l.push(NBD);else if(!co&&i>=0)l.splice(i,1)}
var _nb=npcById;npcById=function(id){return _nb(id)||(id===BD?{npc:NBD,map:HC_MAP}:null)};
var _ten=truyenTen;truyenTen=function(ai){return ai===CK?"Cùng Kỳ":ai===LI?"Điền Sinh":_ten(ai)};
var _noi=truyenNoi;truyenNoi=function(ai,cau){if(cau)_noi(ai,String(cau).replace(/\{ten\}/g,mdTenHien()))};
var _tdoc=truyenDoc;truyenDoc=function(root){hoPhu();_tdoc(root);root.querySelectorAll(".qTruyen p").forEach(function(p){if(p.textContent.indexOf("{ten}")>=0)p.lastChild.textContent=p.lastChild.textContent.replace(/\{ten\}/g,mdTenHien())})};
function hoPhu(){Q.hc_canh_nguc.loi[1][2]=truyen.hoPhu==="giu"?"Hổ Phù còn trong tay ngươi, một lệnh là ta phải theo. Vậy mà ngươi chưa ra lệnh lần nào. Ta nhớ điều đó.":"Hổ Phù gãy rồi, không ai ra lệnh cho ta nữa. Ta vẫn đứng đây. Lần này là ta tự chọn."}
var _nhip=truyenNhip;truyenNhip=function(){bdHien();hoPhu();_nhip();if(!hcAn&&questStatus("hc_ho_canh")==="done"){hcAn=1;saveCharacter();anVe()}};
// 8.1: nghe Lưu Bá kể · 8.3: lời ở hai dấu chân đầu
var _tk=questOnTalk;questOnTalk=function(id){var s=questState.hc_dat_tho,k=id===LB&&s&&s.s==="active"&&!s.c[0];_tk(id);
 if(k){truyenNoi(LB,"Trước khi nhà Tần xây lăng, chỗ này là rừng. Họ xây đè lên, không phải để chôn vua. Họ xây để chặn một cái cửa.");truyenNoi(LB,"Giờ vua ngủ thật rồi, cái cửa không còn ai đè nữa. Cổng ở đầu thôn phía tây. Xuống xem giúp lão.")}};
var _qa=questAdvance;questAdvance=function(q,i,n){var s=questState[q.id],cu=s&&s.c[i];_qa(q,i,n);if(q.id!=="hc_dau_chan"||!s||s.s!=="active"||s.c[i]===cu)return;var x=s.c.reduce(function(a,b){return a+b},0);
 truyenNoi("",x===1?"Dấu chân trần hằn vào gỗ, mép còn cháy sém.":"Dấu này sâu hơn. Kẻ đi qua vác theo vật gì rất nặng.")};
// 8.3: vẽ dấu chân đỏ trên ba bệ
function veChan(x,y){ctx.save();ctx.translate(x,y);var t=performance.now()/1000,g=ctx.createRadialGradient(0,-4,2,0,-4,46);g.addColorStop(0,"rgba(255,80,40,"+(.5+.2*Math.sin(t*3))+")");g.addColorStop(1,"rgba(255,60,20,0)");ctx.fillStyle=g;ctx.fillRect(-46,-50,92,60);
 [[-15,0],[13,-3]].forEach(function(p){ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.42);ctx.fillStyle="#ff5a32";ctx.beginPath();ctx.ellipse(-3,0,5,7,0,0,7);ctx.ellipse(6,-1,7,9,0,0,7);ctx.fill();for(var i=0;i<5;i++){ctx.beginPath();ctx.arc(15-Math.abs(i-1.5)*1.3,-9+i*4.5,2.3,0,7);ctx.fill()}ctx.restore()});ctx.restore()}
var _sau=hcVeSau;hcVeSau=function(base){_sau(base);var s=questState.hc_dau_chan;if(!s||s.s!=="active"||currentMap!==HC_MAP)return;Q.hc_dau_chan.goals.forEach(function(g,i){if(!s.c[i])veChan((g.x[0]+g.x[1])/2+16,base+g.feet-420)})};
// 8.5: giữ Điền Sinh, dùng lại phần giữ cổng
CANH_NV.tuong={map:HC_MAP,x:1620,so:5,dot:[6,7,8,9,10],moc:[1620,1620,1620,1620,1620],dich:1626,bao:"Giữ Điền Sinh! Thú rừng tới từ hai phía",ten:"🗿",vat:"Điền Sinh",dem:1,ve:function(h,base){
 var x=h.xe;mdNpc(ctx,LI,x.x+(x.rung>0?Math.sin(x.rung*90)*2.5:0),base+1,92,Math.sign(player.x-x.x)||1);ctx.save();ctx.font="bold 12px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#1b1216";ctx.fillStyle="#ffe08a";ctx.strokeText("Điền Sinh",x.x,base-112);ctx.fillText("Điền Sinh",x.x,base-112);ctx.restore();
 ctx.fillStyle="#3a1713";ctx.fillRect(x.x-36,base-105,72,7);ctx.fillStyle=x.hp>=60?"#7fd069":x.hp>30?"#f0b840":"#e2553e";ctx.fillRect(x.x-35,base-104,70*Math.max(0,x.hp)/100,5)}};
function laTuong(){return !!(bmHt&&bmHt.nv==="hc_ngay_thang")}
var _cuop=BMG.taoCuop;BMG.taoCuop=function(o){
 if(!laTuong())return _cuop(o);
 var m=makeSpeciesMob(o.thuLinh?"hc_son_tieu":o.nhamXe||Math.random()<.6?"hc_lang_cot":"hc_moc_khoi",Math.max(40,Math.min(BM_RONG()-80,o.x)));
 if(o.thuLinh)m.hp=m.max=m.max*2;m.gia=false;m.bmCuop=true;m.bmXe=!!o.nhamXe;m.range=9999;m.spawnT=.5;m.bmLech=(Math.random()-.5)*44;mobs.push(m)};
var _bao=BMG.bao;BMG.bao=function(c){_bao(laTuong()?String(c).replace("Có cướp!","Thú rừng tới!"):c)};
var ve8=false,_vt=BMG.veThon;BMG.veThon=function(){
 if(!ve8)return _vt();document.body.classList.remove("bmht");if(player.dead)respawn();changeMap(HC_MAP);player.face=1;if(bmFarmCu!==null){autoFarmTargetMap=bmFarmCu;bmFarmCu=null;updateAutoFarmZoneUI()}};
var _cx=canhXong;canhXong=function(h,thang,vi){ve8=h.nv==="hc_ngay_thang";try{_cx(h,thang,ve8?vi==="Xe hàng đã vỡ"?"Điền Sinh đã vỡ":vi==="Trễ giờ giao hàng"?"hết giờ":vi:vi)}finally{ve8=false}};
// Bia chỉ gọi được Cùng Kỳ sau 8.5
function biaKhoa(){return currentMap===HC_MAP&&questStatus("hc_ngay_thang")!=="done"}
var _bs=biaSan;biaSan=function(){return !biaKhoa()&&_bs()};
var _bc=biaChu;biaChu=function(n){return biaKhoa()?"Bia còn ngủ · xong nhiệm vụ “Kẻ ngay thẳng” mới gọi được":_bc(n)};
})();
/*HOANG_CO_HET*/
