// ===== HỒI 10 · TẤM BIỂN BỎ TRỐNG: nhiệm vụ 10.1–10.7, cách mở map. Chạy ngay sau thien_mon.js =====
MAP_GATES[TMON_MAP]=[{quest:"vq_day_troi"}];
(function(){
HOI[10]="Tấm biển bỏ trống";
var TS0="npc_hc_thong_soai",TS="npc_tmon_thong_soai",LAO="npc_tmon_lao",BD="npc_tmon_bach_diem",VT="tmon_vt",TD="tmon_td",T=TMON_TRUYEN,Q=questById;
MR_TEN[VT]="Vô Thiên";MR_TEN[TD]="Tư Danh";
var ME=NV>1?NV_DS[NV].hinh:"";
// Lời riêng của người đang chơi: 10.1, 10.6 (trả lời "Ngươi giữ cái tên đó làm gì?"), 10.7
var R=[["Bạn bước qua mặt gương và thấy mình đang đứng thẳng. Trời ở dưới chân, mà chân vẫn chạm đá.","Bạn đáp: “Để còn có người gọi ta về ăn cơm.”","Bạn đọc to tên mình một lần, rồi quay về."],
 ["Đám lính kia đi đều quá. Người sống đi mười bước thế nào cũng có một bước lệch.","Để các sư muội có chỗ mà mách.","Ta viết tên năm sư muội cho ông rồi đấy. Viết cho đẹp vào, chúng nó kén lắm."],
 ["A Di Đà Phật. Tiểu tăng tụng kinh cầu lên trời đã lâu, chưa từng nghĩ trời lại vắng thế này.","Tiểu tăng không giữ. Có người gọi thì tiểu tăng thưa.","Ba trăm đốm lửa dưới vực, tiểu tăng nhờ thí chủ viết trước cho họ."],
 ["Cung điện lớn như vậy mà không có lấy một tiếng người. Chỉ có tiếng chổi.","Để ai đàn sai còn biết đường tìm ta mà hỏi.","Tiếng bút của ông đã nhẹ hơn rồi. Nghe như người đang viết thư."],
 ["Thiên đình mà không có vò rượu nào. Thảo nào ai cũng bỏ đi.","Để quán rượu còn ghi sổ nợ.","Ông viết tên ta nhỏ thôi. Chủ nợ của ta cũng biết chữ."],
 ["Đội hình chặt, giáp sáng, không một ai thở. Ta chưa từng đánh đạo quân nào như thế.","Để kẻ đứng trước mũi thương biết mình thua ai.","Trong quân của ta có nhiều người chết không kịp để lại tên. Ta đọc, ông viết."],
 ["Ta quen đi trong bóng tối. Ở đây sáng quá, không có chỗ nào để nấp.","Ta có nhiều tên lắm. Ngươi hỏi cái nào?","Mấy cái tên giả của ta thì đừng ghi. Cái thật, ta nói nhỏ cho ông thôi."],
 ["Gió ở đây không mang mùi gì cả. Chỗ không có mùi là chỗ không ai sống.","Để bầy ta còn đường mà tìm về.","Ông viết thêm cho ta vài cái. Hỏa Nha, Tiểu Chước, Lão Diễm. Còn nữa, từ từ ta đọc."],
 ["Thiên đình mà im như ngục lúc nửa đêm. Ta quen cái im này rồi.","Để nợ của ai, người đó trả. Không lẫn sang người khác.","Ông viết cho rõ. Ngày trước ta chỉ thấy tên người trong sổ án. Ghi vào sổ này thì đỡ nặng tay hơn."],
 ["Trời dưới chân, đất trên đầu. Đặt bẫy ở đây thì đặt bên nào cho phải?","Để lần sau có giấu nữa thì còn người biết mà đi tìm.","Ông viết tên ta xong thì đừng gấp giấy lại. Ta từng gấp kỹ quá, suýt nữa chẳng ai mở ra được."]][NV-1]||[];
function r(i){return [ME,R[i]]}
function m(o){return Object.assign({type:"main",tuNhan:true,tuTra:true,hoi:10,cap:66,lv:70,share:1},o)}
var DAN=BDG?TS:BD,AD=BDG?TS:BD,BOSS=regionalBossDefs[TMON_MAP].name;
var MOI=[
 m({id:"tmon_buoc_len",name:"Ngã lên trời",giver:BDG?"npc_vq_thong_soai":"npc_vq_bach_diem",gold:14000,stones:14,canhTr:"tmon_lao",
  desc:"Mặt gương dưới đáy vực đã mở. Bước qua đó và tìm xem có ai còn ở trên trời không.",
  moi:BDG?[[TS,"Gương mở rồi. Ta ném một hòn đá vào, nó rơi lên."],["bd","Vậy thì mình cũng rơi lên."],r(0)]:[[BD,"Gương mở rồi. Ta ném một hòn đá vào, nó rơi lên."],[BD,"Đi trước đi. Ta ngửi xem có bẫy không đã."],r(0)],
  goals:[{k:"reach",map:TMON_MAP,x:[0,2500],feet:420,n:1,label:"Bước qua cổng gương ở cuối Vạn Quỷ Uyên"},{k:"talk",npc:LAO,map:TMON_MAP,n:1,label:"Hỏi chuyện ông lão quét mây"}]}),
 m({id:"tmon_luat",name:"Luật của nhà trống",giver:LAO,gold:17000,stones:16,
  desc:"Trời không còn ai mà luật vẫn chạy. Chiếu chỉ hiện ra thì làm đúng theo nó, giữ trọn tám điều.",
  moi:[[LAO,"Cậu đi đứng cẩn thận. Chủ nhà đi vắng mà luật thì còn. Chiếu hiện ra, cấm gì thì đừng làm nấy."],[LAO,"Ba giây cho cậu đọc, tám giây cho cậu giữ. Quên thì sét đánh. Lính canh cũng bị đánh như cậu thôi, luật đâu có chừa ai."]],
  loi:[[.4,LAO,"Giữ giỏi đấy. Hồi trước các vị ở đây còn phạm nhiều hơn cậu. Có điều hồi ấy sét nhìn mặt."],[.8,LAO,"Cậu để ý chưa? Mấy anh lính đứng dưới cờ thì sét bỏ qua. Đánh gãy cờ trước đã."]],
  xong:[[LAO,"Tám điều, không sót điều nào. Cậu hỏi ai viết luật à? Có ai đâu. Nó tự viết lấy từ lâu rồi."]],
  goals:[{k:"giuLuat",map:TMON_MAP,n:8,label:"Giữ trọn một Điều Cấm"}]}),
 m({id:"tmon_ba_bia",name:"Ba tấm bia ngọc",giver:TS,gold:16000,stones:15,
  desc:"Ba bài vị ngọc đứng trên ba tầng mây, mỗi tấm đều có một chỗ bị cạo. Leo lên đọc phần còn lại.",
  moi:[[TS,"Ta theo ngươi lên đây, vì ở trên này ta nghe có người đọc tên lính của ta."],[TS,"Trên mây có ba tấm bia. Ta nhìn từ xa, tấm nào cũng bị cạo mất một chỗ. Ngươi leo giỏi hơn ta."]],
  xong:[[TS,"Cả ba tấm đều nói về một người. Người đó xin trời ghi tên kẻ khác, rồi mất luôn tên mình."],[TS,"Bốn trăm năm ta canh một cái mộ. Còn hắn canh một cái chỗ trống."]],
  goals:[{k:"reach",map:TMON_MAP,x:[860,1020],feet:332,n:1,label:"Bia ngọc ở tầng một"},{k:"reach",map:TMON_MAP,x:[1220,1380],feet:244,n:1,label:"Bia ngọc ở tầng hai"},{k:"reach",map:TMON_MAP,x:[1510,1670],feet:156,n:1,label:"Bia ngọc ở tầng cao nhất"}]}),
 m({id:"tmon_ao_giap",name:"Áo giáp rỗng",giver:LAO,gold:20000,stones:20,
  desc:"Lính gác cổng trời bước đều mà bên trong không có ai. Dẹp bớt chúng để tới được chân cổng.",
  moi:[[LAO,"Mấy anh lính ấy à? Cậu gõ thử vào giáp mà nghe. Rỗng đấy. Người mặc nó về hưu từ đời nào rồi."],[LAO,"Chúng nó đi đều là vì cái tên viết trong cổ áo. Tên còn thì giáp còn đi."]],
  loi:[[.35,"","Bộ giáp đổ xuống, lăn ra một mẩu lụa. Trên lụa có một cái tên. Tên ấy bạn từng thấy trên mộ gió ngoài bãi chiến trường."],[.75,"","Mẩu lụa này mới hơn. Mực còn ướt. Cái tên vừa được viết tối qua."]],
  xong:[[LAO,"Tên lính ở dưới đất mà mặc áo giáp trên trời. Ra là tên bị lấy đi thì dùng vào việc ấy. Ta quét bao lâu mà không biết."]],
  goals:[{k:"kill",map:TMON_MAP,who:["*"],n:500,nhan:1,label:"Quái ở Thiên Môn Cấm Vực"}]}),
 m({id:"tmon_lau_bien",name:"Lau tấm biển",giver:TS,gold:20000,stones:20,canhTr:"tmon_cong",
  desc:"Ông lão muốn lau sạch mực trên tấm biển treo ở cổng. Giữ ông qua năm đợt lính trời.",
  ask:"Ông lão vác chổi ra giữa sân rồi. Ông bảo phải lau cho sạch tấm biển thì mới biết dưới lớp mực có chữ gì. Lính trời không để yên đâu. Giữ ông qua năm đợt giúp ta.",
  moi:[[LAO,"Tấm biển trên cổng bị viết đi viết lại nhiều lần quá, mực dày cả đốt tay. Để ta lau. Việc của ta mà."],[TS,"Ta đứng bên trái ông ấy. Bên phải giao cho ngươi."]],
  xong:[[LAO,"Dưới lớp mực có hai chữ. Mắt ta mờ rồi, cậu đọc giúp ta với."],["","Hai chữ ấy là “Tư Danh”. Người coi việc ghi tên."],[VT,"Để yên tấm biển đó cho ta."],[TS,"Bia Phong Ấn trước cổng vừa nứt. Hắn nghe thấy rồi."]],
  goals:[{k:"canh",canh:"tmonLau",map:TMON_MAP,n:1,label:"Gặp Thống Soái, giữ Lão Quét Mây qua năm đợt lính"}]}),
 m({id:"tmon_goi_ten",name:"Gọi tên hắn",giver:LAO,gold:28000,stones:28,canhTr:"tmon_ten",
  desc:"Bóc bùa ở Bia Phong Ấn trước cổng trời và hạ Vô Thiên Ma Tôn.",
  moi:[[LAO,"Ngày trước có anh chép sổ trẻ lắm, hay ra đây ngồi với ta. Rồi một hôm không thấy nữa, hỏi ai cũng bảo làm gì có người ấy."],[LAO,"Hắn hạ chiếu cấm người khác, mà chính hắn cũng phải giữ. Cậu đỡ cho khéo đúng lúc đó thì hắn tự phạm."],[VT,"Ta xin trời ghi tên một đứa trẻ chết đói. Trời ghi tên ta vào chỗ bị xóa."],[TS,"Ta giữ tên tám nghìn quân suốt bốn trăm năm. Chưa bao giờ ta phải lấy tên người khác để giữ."]],
  xong:[[VT,"Ngươi giữ cái tên đó làm gì?"],r(1),[LAO,"Tư Danh. Về uống nước đi con. Ấm trà để nguội lâu rồi."],[TD,"Lâu quá rồi. Ta suýt không biết đó là tên mình."],["","Cổng trời khép miệng lại. Bạn nhận được Ấn Thao Thiết. Mở thẻ Nhân vật để xem."],["","Từ giờ Cùng Kỳ, Quỷ Vương và Vô Thiên rơi Mảnh Vô Danh. Đủ 60 mảnh thì đổi được một món của bộ Vô Danh Thần Giáp."]],
  goals:[{k:"boss",map:TMON_MAP,name:BOSS,n:1,label:"Bóc bùa ở Bia Phong Ấn, hạ Vô Thiên Ma Tôn"}]}),
 m({id:"tmon_tra_ten",name:"Trả tên",giver:DAN,gold:40000,stones:40,canhTr:"tmon_ket",
  desc:"Hạ Vô Thiên Ma Tôn độ Khó ba lần để cổng nhả hết những cái tên đã nuốt. Ấn Thao Thiết cấp 2 mới mở được độ Khó.",
  moi:[[AD,"Người thì tỉnh rồi, mà cổng thì chưa. Nó vẫn ngậm một nửa số tên, đêm nào cũng mượn hình hắn đứng dậy."],[AD,"Nuôi Ấn Thao Thiết lên cấp 2 rồi đánh độ Khó. Ba lần, nó phải nhả cho hết."]],
  loi:[[.33,"","Một đàn chữ vàng bay ra khỏi miệng cổng, lượn một vòng rồi rơi xuống phía đất người."],[.66,LAO,"Sáng nay ta quét được một cái tên rơi trước thềm. Ta thả nó xuống dưới rồi. Chắc nhà người ta đang chờ."]],
  xong:[[TD,"Cái tên cuối cùng đã về. Ta ở lại. Dưới kia vẫn còn nhiều người không ai ghi, lần này ta không xin phép nữa."],r(2),[LAO,"Thế là bậc thềm có người về rồi. Ta quét cũng bõ công."]],
  goals:[{k:"boss",map:TMON_MAP,name:BOSS,kho:1,n:3,label:"Bóc bùa ở Bia Phong Ấn, hạ Vô Thiên Ma Tôn độ Khó trở lên"}]})
];
QUESTS.push.apply(QUESTS,MOI);MOI.forEach(function(q){Q[q.id]=q;CHINH.push(q)});
Object.assign(CANH_TRUYEN,{
 tmon_lao:[["","Trên trời không có ai. Chỉ có một ông lão đang quét mây khỏi bậc thềm.",T[0]],[LAO,"Khách à? Lâu lắm rồi mới có khách. Cậu đứng tránh sang một chút, ta quét nốt chỗ này."],["","Bạn hỏi các vị tiên đi đâu hết rồi."],[LAO,"Ta không biết. Ta quét để lỡ có ai về thì bậc thềm còn sạch. Mà chưa ai về."]],
 tmon_cong:[["","Lớp mực cuối cùng trôi đi. Cánh cổng rùng mình một cái, rồi há miệng ra.",T[1]],["","Đó không phải là cổng. Đó là một con thú đã ngồi há miệng ở đây từ rất lâu, chờ người ta tự bước vào."],[TS,"Thao Thiết. Các vị trên này không đi đâu cả. Họ đi qua cổng."],[VT,"Nó đói tên. Ta cho nó ăn tên, nó để yên cho ta viết. Ta chỉ còn thiếu một cái."]],
 tmon_ten:[["","Người ta gọi hắn là Vô Thiên, vì không ai biết phải gọi thế nào cho đúng.",T[2]],["","Bạn đọc hai chữ dưới lớp mực. Cây bút trên tay hắn rơi xuống."],[TD,"Lâu quá rồi. Ta suýt không biết đó là tên mình."],[TD,"Đứa trẻ năm đó tên là Mạch. Ta nhớ cả nó lẫn cái tên của nó. Ta chỉ quên mất mình."]],
 tmon_ket:[["","Những cái tên bay qua mặt gương, qua vực, qua rừng cổ, về tới những ngôi làng dưới đất.",T[3]],["","Ở cuối vực, nồi canh của Mạnh Bà lần đầu tiên vơi. Ở cửa rừng, tám nghìn người lính ngồi xuống nghỉ."],[TD,"Còn một cái tên ta chưa ghi. Của người đã mang chúng về. {ten}, viết thế này có đúng không?"],[LAO,"Cậu rảnh thì lại lên chơi. Thềm lúc nào cũng sạch."]]
});
function nut(l,d){return {label:l,to:d}}
var NLAO={id:LAO,name:"Lão Quét Mây",x:330,face:-1,radius:54,sprite:"elder",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Cậu đứng tránh sang một chút. Chỗ này ta vừa quét xong.",options:[nut("Điều Cấm là thế nào?","b"),nut("Ông ở đây một mình à?","c")]},
 b:{text:"Cấm Nhảy thì đi bộ. Cấm Đứng thì đi lại cho đỡ tê chân. Cấm Chiêu thì đánh đòn thường. Cấm Đất thì leo lên mây mà đứng. Giữ trọn thì người khỏe ra."},
 c:{text:"Có cây chổi nữa. Trước kia đông lắm, người ta đi lại làm bẩn thềm suốt. Giờ sạch quá, quét cũng buồn."}}}};
var NTS={id:TS,name:"Tượng Binh Thống Soái",x:560,face:-1,radius:54,sprite:"captain",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Ta chưa từng nghĩ sẽ dẫn quân lên trời. Mà quân ta thì ở dưới đất cả, chỉ có tên của họ ở trên này.",options:[nut("Đám lính giáp vàng đánh thế nào?","b"),nut("Ngươi có sợ cánh cổng kia không?","c")]},
 b:{text:"Chúng đi ba người một. Hạ một, hai kẻ còn lại rối hàng ngay. Con mắt bay thì diệt trước, nó soi vào ai thì sét đánh người đó đau hơn."},
 c:{text:"Cổng nào ta cũng đã canh qua. Cổng biết thở thì đây là lần đầu."}}}};
var NBD={id:BD,name:"Bạch Diệm",x:655,face:-1,radius:48,sprite:"guard",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Ở đây không có mùi gì cả. Ta không thích chỗ không có mùi.",options:[nut("Bầy của ngươi sao rồi?","b"),nut("Ấn của ta kêu hoài, vì sao?","c")]},
 b:{text:"Ba đứa đi được rồi. Những đứa khác ta đang nhớ. Mỗi tối nhớ thêm một đứa."},
 c:{text:"Nó đói. Ba con thú trong ba cái ấn đều từng quen cánh cổng kia. Ngươi dùng lực của chúng thì chúng đỡ cắn nhau."}}}};
var L=TMON_ANH.nv.lao_quet_may;
NPC_ANH[LAO]={img:newImg(L.src),m:L.m.idle,k:L.k,cao:92};NPC_ANH[TS]=NPC_ANH[TS0];NPC_ANH[BD]=NPC_ANH.npc_hc_bach_diem;NPC_ANH[VT]=NPC_ANH[TD]={img:TMON_VT.img,m:TMON_VT.m.idle};
maps[TMON_MAP].npcs=[NLAO];
function hien(n,co){var l=maps[TMON_MAP].npcs,i=l.indexOf(n);if(co&&i<0)l.push(n);else if(!co&&i>=0)l.splice(i,1)}
function dat(){var d=questStatus("tmon_buoc_len")==="done";hien(NTS,d);hien(NBD,!BDG&&d);hien(NLAO,!(bmHt&&bmHt.nv==="tmon_lau_bien"))}
var _nb=npcById;npcById=function(id){return _nb(id)||(id===BD?{npc:NBD,map:TMON_MAP}:id===TS?{npc:NTS,map:TMON_MAP}:id===LAO?{npc:NLAO,map:TMON_MAP}:null)};
var _nhip=truyenNhip;truyenNhip=function(){dat();_nhip();if(!anCo.thao_thiet.an&&questStatus("tmon_goi_ten")==="done"){anCo.thao_thiet.an=1;saveCharacter();anVe()}};
var _tk=questOnTalk;questOnTalk=function(id){var s=questState.tmon_buoc_len,k=id===LAO&&s&&s.s==="active"&&!s.c[1];if(k&&!s.c[0])questAdvance(Q.tmon_buoc_len,0,1);_tk(id)};
// 10.3: chữ trên từng tấm bia
var _qa=questAdvance;questAdvance=function(q,i,n){var s=questState[q.id],cu=s&&s.c[i];_qa(q,i,n);if(q.id!=="tmon_ba_bia"||!s||s.c[i]===cu)return;
 truyenNoi("",["Bia thứ nhất: “Năm đói, có người chép sổ dâng lời, xin ghi tên những kẻ chết không ai nhận.” Tên người chép sổ bị cạo.","Bia thứ hai: “Lời dâng không hợp lệ. Kẻ dâng lời từ nay không có trong sổ.” Chỗ ghi tên chỉ còn vết dao.","Bia thứ ba không có chữ khắc. Có ai lấy móng tay viết đi viết lại một câu: “Ta tên là”, rồi bỏ dở."][i])};
// 10.5: ông lão lau tấm biển
mrCanh("tmon_lau_bien",{canh:"tmonLau",map:TMON_MAP,x:1100,ten:"Lão Quét Mây",bieu:"🧹",npc:LAO,cao:92,loi:"Giữ Lão Quét Mây! Lính trời tới từ hai phía",bao:"Lính trời tới!",vo:"Lão Quét Mây đã ngã",quai:["tmon_thien_binh","tmon_thien_binh","tmon_thien_binh","tmon_ngoc_su"],thuLinh:"tmon_tien_tuong",
 them:function(h,base){var x=h.xe.x,t=performance.now()/1000;mrVat(TMON_VAT,"bien",x+64,base-6,40);for(var i=0;i<4;i++){var k=(t*.5+i*.25)%1;mrFx(TMON_FXV,4+i%3,x+64+Math.sin(i*2.1+t)*26,base-46-k*80,9,0,1-k)}
  if(h.dot>=2&&!h.goiTen){h.goiTen=true;truyenNoi(VT,"Ông già, đừng lau. Dưới đó không có gì cả.");truyenNoi(LAO,"Không có gì thì sao cậu lại sợ ta lau?")}}});
// Bia chỉ gọi được Vô Thiên sau 10.5
function khoa(){return currentMap===TMON_MAP&&questStatus("tmon_lau_bien")!=="done"}
var _bs=biaSan;biaSan=function(){return !khoa()&&_bs()};var _bc=biaChu;biaChu=function(n){return khoa()?"Bia còn ngủ · xong nhiệm vụ “Lau tấm biển” mới gọi được":_bc(n)};
})();
