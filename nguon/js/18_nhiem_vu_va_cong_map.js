// =====================================================================
// GÓI v5.68 (A) — NHIỆM VỤ · MỞ KHÓA BẢN ĐỒ · CỔNG · BIẾN VỀ
// =====================================================================
var MAP_TEN=["Đào Nguyên","Trác Quận","Hắc Phong Động","Quan Độ"];MAP_TEN[VILLAGE_MAP]=VILLAGE_NAME;

// ----- A1. NPC ở ba bản đồ chiến đấu (dữ liệu thuần, ID ổn định; dùng chung bộ hội thoại của làng) -----
NPC_LOOK.guard={H:"#3a3c46",R:"#827047",D:"#5b4c2c",T:"#c9b98a",B:"#2d2328",hat:"#6d717c"};
NPC_LOOK.captain={H:"#2b2024",R:"#7f2f33",D:"#561d22",T:"#d9b45c",B:"#2a2024",hat:"#8d929c"};
NPC_LOOK.outrider={H:"#25222c",R:"#55406f",D:"#392a4e",T:"#a88bc9",B:"#2a2130",hat:"#3b3050"};
maps[0].npcs=[
 {id:"npc_dn_truong_thon",name:"Trưởng thôn",x:220,face:1,radius:55,sprite:"elder",dialog:{start:[{node:"a"}],nodes:{a:{text:"Đào Nguyên vốn yên ả, nay sơn tặc quấy phá con đường phía đông. Thiếu hiệp hãy cẩn thận."}}}},
 {id:"npc_dn_trinh_sat",name:"Trinh sát Đào Nguyên",x:345,face:1,radius:55,sprite:"scout",dialog:{start:[{node:"a"}],nodes:{
  a:{text:"Ta canh con đường tới Trác Quận. Nỏ thủ hay nấp trên các bệ đá, muốn hạ chúng thì phải leo thang.",options:[{label:"Leo thang thế nào?",to:"b"}]},
  b:{text:"Đứng sát chân thang rồi giữ phím W, hoặc kéo cần điều khiển lên. Muốn xuống thì bước khỏi mép bệ.",options:[{label:"Quay lại",to:"a"}]}}}}];
maps[1].npcs=[
 {id:"npc_tq_linh_gac",name:"Lính gác",x:170,face:1,radius:46,sprite:"guard",dialog:{start:[{node:"a"}],nodes:{a:{text:"Trác Quận đang bất ổn. Hãy chuẩn bị vũ khí trước khi tiến sâu vào vùng chiến sự."}}}},
 {id:"npc_tran_liet",name:"Đội trưởng Trần Liệt",x:285,face:1,radius:55,sprite:"captain",dialog:{start:[{node:"a"}],nodes:{
  a:{text:"Ta giữ phòng tuyến này. Hắc Y Thích Khách thích vòng ra sau lưng, đừng để chúng ép hai phía.",options:[{label:"Hắc Phong Động ở đâu?",to:"b"}]},
  b:{text:"Cổng viền đỏ đen ở cuối đường phía đông. Bên trong có Hắc Giáp Tướng Quân. Ta chỉ mở cổng cho người đã chứng tỏ được mình.",options:[{label:"Quay lại",to:"a"}]}}}}];
maps[2].npcs=[
 {id:"npc_hp_trinh_sat",name:"Trinh sát tiền tuyến",x:178,face:1,radius:52,sprite:"outrider",dialog:{start:[{node:"a"}],nodes:{a:{text:"Trong động có U Hồn lượn lờ và Dơi Quỷ lao từ trên cao. Thấy vệt đỏ chỉ xuống chân thì né hoặc đỡ ngay."}}}},
 {id:"obj_bia_tran_yeu",name:"Bia Trấn Yêu",x:300,face:1,radius:46,sprite:"stele",dialog:{start:[{node:"a"}],nodes:{a:{text:"Hắc Phong Động phong ấn một tên ma tướng. Hãy đánh bại hắn để phá giải lời nguyền."}}}}];
// Kho lương là vật thể nhiệm vụ: nói chuyện (phím E) chính là châm lửa.
var KHO_LUONG=[{id:"obj_kho_luong_1",name:"Kho lương Ô Sào · Tây",x:1770},{id:"obj_kho_luong_2",name:"Kho lương Ô Sào · Đông",x:2230}];
function khoGoal(id){var g=-1;questById.o_sao.goals.forEach(function(q,i){if(q.npc===id)g=i});return g}
function khoChay(id){var s=questState.o_sao,g=khoGoal(id);return !!s&&g>=0&&(s.s!=="active"||s.c[g]>0)}
function khoCanDot(id){var s=questState.o_sao,g=khoGoal(id);return !!s&&s.s==="active"&&g>=0&&!(s.c[g]>0)}
maps[3].npcs=[{id:"npc_qd_trinh_sat",name:"Trinh sát Triệu Dực",x:185,face:1,radius:55,sprite:"outrider",dialog:{start:[{when:function(){return questStatus("hang_o")!=="done"},node:"cho"},{node:"a"}],nodes:{
  cho:{text:"Ngươi vượt được Hắc Phong Động thật sao? Hãy làm xong “Hang ổ Hắc Phong” cho trinh sát tiền tuyến trong động, rồi ta mới dám giao việc quân.",options:[{label:"Đánh Viên Quân thế nào?",to:"b"}]},
  a:{text:"Trước mặt là đại doanh Viên Quân. Trại chia hai bờ hào, hai đầu có tháp canh, lương thảo giấu cả ở Ô Sào phía đông.",options:[{label:"Đánh Viên Quân thế nào?",to:"b"}]},
  b:{text:"Khiên Binh cản gần hết đòn đánh thường từ phía trước, nhưng xoay người chậm: vòng ra sau hoặc dùng kỹ năng. Nghe tiếng Trống Trận thì hạ trống trước, nó làm quân xung quanh đánh đau hơn. Cung Kỵ sẽ lùi ngựa khi bị áp sát. Thấy ụ đất rung thì tránh ra, Địa Đạo Binh sắp trồi lên. Xe Lương đi chậm và không đánh trả, cứ phá mà lấy.",options:[{label:"Quay lại",to:"a"}]}}}}
 ].concat(KHO_LUONG.map(function(k){return {id:k.id,name:k.name,x:k.x,face:1,radius:48,sprite:"granary",dialog:{start:[{when:function(){return khoChay(k.id)},node:"chay"},{node:"a"}],nodes:{
  chay:{text:"Lửa đã bén vào lương thảo, khói cuộn cao ngút trời Ô Sào."},a:{text:"Kho chất đầy lương thảo của Viên Quân. Chưa có lệnh, đừng đánh động quân canh."}}}}}));
maps[10].npcs=[{id:"npc_xb_hoang_cai",name:"Lão tướng Hoàng Cái",x:182,face:1,radius:55,sprite:"captain",dialog:{start:[{when:function(){return questStatus("no_diem")!=="done"},node:"cho"},{node:"a"}],nodes:{
  cho:{text:"Lửa Quan Độ còn chưa tắt hẳn đâu. Báo xong “Dập lửa Quan Độ” cho trinh sát Triệu Dực, rồi lão mới giao việc thủy chiến cho ngươi.",options:[{label:"Đánh trên thuyền thế nào?",to:"b"}]},
  a:{text:"Thuyền Tào khóa xích liền nhau, êm như đất bằng. Nhưng đã liền nhau thì một chiếc cháy là cháy cả đoàn!",options:[{label:"Đánh trên thuyền thế nào?",to:"b"}]},
  b:{text:"Thấy khói bốc và vệt đỏ dưới chân thì rời thuyền ngay, ba giây sau nó cháy. Dụ địch ở lại trên đó mà mượn lửa. Chém ba nhát đứt cột xích thì lửa không lan sang thuyền bên. Lực Sĩ quăng xích thì đỡ hoặc nhảy, đỡ đúng nhịp hắn sẽ choáng. Kẻ ôm thùng lửa phải hạ từ xa, thùng nổ giữa đám đồng bọn của hắn càng hay.",options:[{label:"Quay lại",to:"a"}]}}}}];
MAP_MO.forEach(function(i){delete maps[i].npc});
// Kéo dài thang chạm đất: trước đây ba thang cao treo lơ lửng, không nhảy thì không bám được.
[0,1,2].forEach(function(i){maps[i].ladders.forEach(function(l){l.bottom=0})});
function npcById(id){var r=null;maps.forEach(function(m,i){(m.npcs||[]).forEach(function(n){if(n.id===id)r={npc:n,map:i}})});return r}
npcById("obj_cao_thi").npc.dialog.nodes.a={text:"Trên bảng dán ba việc của thôn cho hôm nay, bên cạnh là danh sách chiến công được ghi nhận.",options:[{label:"Xem việc hôm nay",run:function(){moLang("cao","viec")}},{label:"Xem thành tựu",run:function(){moLang("cao","tt")}},{label:"Mở Sổ nhiệm vụ",run:function(){closeDialog();openQuestBook()}}]};

// ----- A2. DỮ LIỆU NHIỆM VỤ -----
// kill.who: danh sách nhóm quái được tính ("*" = mọi quái). Nhóm = mã loài, hoặc "c0/c1/c2" cho quái cổ điển.
// Thưởng EXP = share × EXP cần lên cấp ở cấp lv, nên luôn đi theo đường cong EXP.
// cap: cấp tối thiểu để nhận · thaiBinh: thưởng một món bộ Thái Bình bậc này, một lần duy nhất (phoBan.nvDau) · các trường của tuyến chính: xem A5B
var QUESTS=[
 {id:"khoi_hanh",type:"main",hoi:1,name:"Khởi hành",giver:"npc_luu_ba",auto:true,lv:1,share:.5,gold:50,
  desc:"Gặp Trưởng thôn Lưu Bá để nghe về hành trình phía trước.",ask:"",done:"Lúc lão vớt lên, thiếu hiệp nắm chặt mảnh vải có dấu đầu hổ này. Lão cất giúp, giờ trả lại. Muốn ra ngoài thì ghé Võ sư Trần Phong trước đã.",
  goals:[{k:"talk",npc:"npc_luu_ba",n:1,label:"Nói chuyện với Trưởng thôn Lưu Bá"}]},
 {id:"luyen_vo",type:"main",hoi:1,name:"Luyện võ",giver:"npc_tran_phong",after:["khoi_hanh"],lv:2,share:1,gold:100,
  desc:"Võ sư muốn xem bản lĩnh của bạn ngoài thực chiến.",ask:"Võ nghệ chỉ thành khi thực chiến. Hãy sang Đào Nguyên hạ 8 tên giặc rồi về gặp ta.",done:"Thế kiếm này là của quân Lạc Dương cũ. Ta tưởng không còn ai biết dùng nữa. Thôi, trinh sát ở Đào Nguyên đang cần người như ngươi.",
  goals:[{k:"kill",map:0,who:["*"],n:8,label:"Quái ở Đào Nguyên"}]},
 {id:"don_duong",type:"main",hoi:1,tuTra:true,name:"Dọn đường",giver:"npc_dn_trinh_sat",after:["luyen_vo"],lv:4,share:1,gold:200,
  desc:"Dọn con đường phía đông để tới Trác Quận.",ask:"Đường tới Trác Quận bị chặn. Dẹp bớt giúp ta, rồi ta tính tiếp chuyện mở cổng.",xong:[["npc_dn_trinh_sat","Đường thông được một đoạn. Mà sơn tặc dạo này đánh có hàng có lối, y như quân thật."]],
  goals:[{k:"kill",map:0,who:["*"],n:30,nhan:1,label:"Quái ở Đào Nguyên"}]},
 {id:"the_tre",type:"main",hoi:1,name:"Thẻ tre dấu hổ",giver:"npc_dn_trinh_sat",tuNhan:true,tuTra:true,lv:5,share:1,gold:80,
  desc:"Lục người bọn Nỏ Thủ để xem ai sai chúng tới.",
  moi:[["npc_dn_trinh_sat","Lạ thật. Trên người tên nào ta cũng thấy một thẻ tre đóng dấu đầu hổ. Lấy thêm vài thẻ nữa xem chúng đang tìm gì."]],
  xong:[["npc_dn_trinh_sat","Thẻ nào cũng ghi một câu: “Tìm kẻ trốn quân, trên người có dấu hổ.” Chúng không cướp đường. Chúng đang tìm một người."],["","Bạn lấy mảnh vải Lưu Bá đưa ra so. Hai dấu đầu hổ giống hệt nhau."]],
  goals:[{k:"collect",map:0,who:["no_thu"],chance:.5,n:10,nhan:1,label:"Thẻ Tre Dấu Hổ (từ Nỏ Thủ)"}]},
 {id:"giu_cong",type:"main",hoi:1,name:"Đêm giữ cổng",giver:"npc_tran_phong",tuTra:true,lv:6,share:1,gold:150,
  desc:"Giữ hàng rào cổng thôn qua ba đợt giặc đêm.",
  ask:"Trinh sát báo đêm nay chúng kéo tới thôn, đông lắm. Dân làng dựng xong hàng rào ngoài cổng rồi. Ba đợt giặc, đừng để hàng rào vỡ. Sẵn sàng thì nói ta một tiếng.",
  xong:[["npc_tran_phong","Giữ được rồi! Mà lạ, kho thóc mở toang chúng cũng không ngó tới. Cả ba toán chỉ nhắm vào một mình ngươi."],["mun","Mun ngửi thử nào… Lạ ghê, Mun không nghe mùi người."]],
  goals:[{k:"canh",canh:"cong",n:1,label:"Giữ hàng rào qua 3 đợt giặc"}]},
 {id:"du_hiep",type:"main",hoi:1,name:"Danh hiệu Du Hiệp",giver:"npc_luu_ba",tuNhan:true,tuTra:true,lv:8,share:1,gold:200,dat:10,
  desc:"Quét sạch Đào Nguyên để cả thôn có một cái tên mà gọi.",
  moi:[["npc_luu_ba","Cả làng hỏi lão nhặt ai về. Lão bảo: một cái tên chưa ai biết. Đi đi, để họ có cái tên mà gọi."]],
  loi:[[.5,"npc_dn_trinh_sat","Đường phía đông vắng hẳn. Người gánh hàng bắt đầu hỏi thăm thiếu hiệp là ai."]],
  xong:[["npc_luu_ba","Nghe không? Cả làng đang gọi tên thiếu hiệp đấy. Du Hiệp, hay! Thiếu hiệp muốn biết mình là ai thì tới Trác Quận, tìm Trần Liệt. Hắn từng đi lính nhiều nơi."]],
  goals:[{k:"dh",dh:0,n:200,label:"Hạ quái ở Đào Nguyên"}]},
 {id:"son_tac",type:"main",hoi:2,tuTra:true,name:"Sơn tặc quấy phá",giver:"npc_tran_liet",after:["don_duong"],lv:12,share:1.2,gold:600,
  desc:"Đẩy lùi Sơn Tặc đang bao vây Trác Quận.",ask:"Sơn Tặc Thương Binh và Lưu Khấu đang siết vòng vây. Phá được vòng vây rồi ta nói chuyện dấu hổ với ngươi sau.",loi:[[.5,"npc_tran_liet","Khá đấy. Nhưng đêm qua ta lại mất thêm hai lính gác, vết đâm sau lưng."]],
  xong:[["npc_tran_liet","Vòng vây lỏng rồi. Nhưng sáng nay ta cho người đi chôn xác giặc thì bãi trống trơn. Không còn cái xác nào."]],
  goals:[{k:"kill",map:1,who:["thuong_binh","c0"],n:300,nhan:1,label:"Sơn Tặc (Thương Binh, Lưu Khấu)"}]},
 {id:"lenh_bai",type:"main",hoi:2,name:"Lệnh bài đen",giver:"npc_tran_liet",tuNhan:true,lv:13,share:1.2,gold:300,stones:3,
  desc:"Tìm xem ai thuê bọn Thích Khách giết lính Trác Quận.",
  moi:[["npc_tran_liet","Sơn tặc thì lấy đâu ra tiền thuê thích khách? Lục người chúng cho ta, tìm được gì cũng mang về."]],
  done:"Lệnh bài nào cũng khắc tên người. Để ta xem… Lý Tam, Vương Nhị… Mấy cái tên này ta biết. Lính cũ của ta, chính ta chôn họ năm ngoái.",
  goals:[{k:"collect",map:1,who:["thich_khach"],chance:.25,n:25,nhan:1,label:"Lệnh Bài Đen (từ Thích Khách)"}]},
 {id:"khong_mau",type:"main",hoi:2,name:"Kẻ không chảy máu",giver:"npc_tran_liet",tuNhan:true,lv:14,share:1.2,gold:300,stones:3,
  desc:"Hạ ba Tinh Anh ở Trác Quận và xem chúng là thứ gì. Mỗi lần vào map có một tên.",
  moi:[["npc_tran_liet","Lính ta kể có mấy tên chém không ngã. Ta không tin. Ngươi hạ thử ba tên rồi về nói cho ta nghe."]],
  loi:[[.33,"","Tên Tinh Anh ngã xuống. Dưới lớp giáp nứt là đất nung, không có lấy một giọt máu."]],
  done:"Vậy là thật. Ta chém nó ba nhát. Nó cúi xuống nhìn vết thương, rồi nhìn ta, như thể ta mới là kẻ lạ. Chuyện đất nung này, ngươi giữ kín giúp ta. Lính mà biết thì tan hàng hết.",
  goals:[{k:"kill",map:1,who:["*"],ta:1,n:3,label:"Tinh Anh ở Trác Quận"}]},
 {id:"xe_thuoc",type:"main",hoi:2,name:"Chuyến xe thuốc",giver:"npc_hoa_nuong",lv:15,share:1.4,gold:400,stones:3,
  desc:"Đưa xe thuốc của Hoa Nương qua Trác Quận.",
  ask:"Lính Trác Quận bị thương nhiều, thuốc ta sắc xong cả rồi mà không ai dám chở. Thiếu hiệp đi cùng xe giúp ta nhé? Dọc đường sẽ có ba toán cướp.",
  done:"Xe tới nơi rồi, cảm ơn thiếu hiệp. Đưa tay đây ta xem mạch cho. …Ừm. Thuốc này thiếu hiệp không cần uống đâu. Không, không có gì. Về nghỉ đi.",
  goals:[{k:"canh",canh:"xe",n:1,label:"Đưa xe thuốc tới nơi"}]},
 {id:"a_tu",type:"main",hoi:2,name:"Người lính có dấu hổ",giver:"npc_tran_liet",tuNhan:true,tuTra:true,lv:16,share:1.2,gold:300,
  desc:"Tìm người lính trốn quân ở giữa Trác Quận và quyết định số phận người đó.",
  moi:[["npc_tran_liet","Có người thấy một tên lính trốn ở giữa quận, trên giáp có dấu đầu hổ. Tới xem hắn là ai. Xử thế nào tùy ngươi."]],
  xong:[["npc_tran_liet","Ta nghe chuyện A Tú rồi. Ngươi đã chọn thì ta không hỏi nữa. Một người lính quên tên mình… Ta cầm quân hai mươi năm chưa gặp."]],
  goals:[{k:"chon",map:1,npc:"npc_a_tu",n:1,label:"Tìm người lính trốn quân"}]},
 {id:"nghia_si",type:"main",hoi:2,name:"Danh hiệu Nghĩa Sĩ",giver:"npc_luu_ba",tuNhan:true,tuTra:true,lv:18,share:1.5,gold:600,stones:10,dat:20,
  desc:"Giải vây cho Trác Quận.",
  moi:[["npc_tran_liet","Vòng vây vẫn còn đó. Dẹp cho sạch, rồi ta mở cổng Hắc Phong Động. Lính ta bảo tiếng gọi đêm đêm phát ra từ trong ấy."]],
  loi:[[.34,"npc_tran_liet","Ta đếm xác giặc mỗi sáng. Sáng nay thiếu mất một nửa. Không ai dọn cả."],[.67,"npc_tq_linh_gac","Đêm qua đổi phiên, bọn tôi lấy tên thiếu hiệp làm mật khẩu. Nghe tên ấy là đỡ sợ hẳn."]],
  xong:[["npc_tran_liet","Nghĩa Sĩ! Giờ lính gác đổi phiên đều xưng tên ngươi. Cổng động mở rồi. Lục An ở Bình An Thôn cũng đang tìm ngươi, chuyện gấp."]],
  goals:[{k:"dh",dh:1,n:1500,label:"Hạ quái ở Trác Quận"}]},
 {id:"dep_khan_vang",type:"main",hoi:3,name:"Dẹp loạn Khăn Vàng",giver:"npc_luc_an",cap:20,lv:20,share:1,stones:10,thaiBinh:1,
  desc:"Thắng phó bản Giặc Khăn Vàng ba lần, độ khó nào cũng được.",ask:"Năm đó chính tay ta đắp đất lên mộ Trương Giác. Hôm qua ta thấy hắn đứng tế trời. Trại có năm lớp canh, hắn ở trong cùng. Hạ hắn ba lần giúp ta, một lần ta không dám tin.",done:"Cả ba lần hắn đều tan thành cát, để lại đúng một dấu đầu hổ. Ta đào mộ cũ lên rồi, quan tài trống không. Món này lấy trong trại, thiếu hiệp cầm đi.",
  goals:[{k:"phoban",ma:"khan_vang",n:3,label:"Thắng phó bản Giặc Khăn Vàng"}]},
 {id:"loi_bia",type:"main",hoi:3,name:"Lời trên bia",giver:"npc_hp_trinh_sat",tuNhan:true,tuTra:true,lv:22,share:1.2,gold:500,
  desc:"Đọc Bia Trấn Yêu ở đầu động rồi mở đường vào sâu.",
  moi:[["npc_hp_trinh_sat","Tấm bia đầu động có chữ mới khắc. Chữ cũ là để nhốt thứ gì đó, chữ mới thì ta không hiểu. Thiếu hiệp đọc thử xem."]],
  loi:[[.5,"npc_hp_trinh_sat","Chúng không canh giữ gì cả. Chúng đang đào. Có thứ gì đó nằm dưới đáy động này."]],
  xong:[["npc_hp_trinh_sat","Ta hiểu câu trên bia rồi. Nó không nhốt con ma nào cả. Nó canh một con đường đi xuống lòng đất."]],
  goals:[{k:"talk",map:2,npc:"obj_bia_tran_yeu",n:1,label:"Đọc Bia Trấn Yêu"},{k:"kill",map:2,who:["*"],n:800,nhan:1,label:"Quái ở Hắc Phong Động"}]},
 {id:"hang_o",type:"main",hoi:3,tuNhan:true,name:"Hang ổ Hắc Phong",giver:"npc_hp_trinh_sat",after:["son_tac"],lv:22,share:1.5,gold:1000,dat:25,
  desc:"Thám hiểm Hắc Phong Động và đánh bại Hắc Giáp Tướng Quân.",moi:[["npc_hp_trinh_sat","Ta mới dò được nửa hang. Leo lên bệ đá giữa động mà quan sát, rồi hạ Hắc Giáp Tướng Quân."]],done:"Hắn ngã thật rồi! Ta thấy tận mắt. Khoan, mũ hắn rơi ra kìa. Bên trong… không có gì hết. Nãy giờ thiếu hiệp đánh nhau với một bộ giáp rỗng.",
  goals:[{k:"reach",map:2,x:[690,920],feet:285,n:1,label:"Leo lên bệ đá giữa động"},{k:"boss",map:2,name:"HẮC GIÁP TƯỚNG QUÂN",n:1,label:"Đánh bại Hắc Giáp Tướng Quân"}]},
 {id:"troi_vang",type:"main",hoi:3,name:"Trời vàng thứ hai",giver:"npc_luc_an",tuNhan:true,cap:25,lv:26,share:1.2,gold:0,stones:12,
  desc:"Trương Giác lại xuất hiện. Thắng phó bản Giặc Khăn Vàng ở độ Khó.",
  moi:[["npc_luc_an","Thiếu hiệp hạ Trương Giác rồi đúng không? Sáng nay hắn lại lên đài. Lần này trại canh kỹ hơn nhiều. Đánh vào độ Khó giúp ta."]],
  done:"Hắn nói gì trước khi tan? “Ngươi cũng nghe tiếng gọi, phải không?” …Hắn hỏi thiếu hiệp à? Thiếu hiệp có nghe thấy gì đâu, đúng không?",
  goals:[{k:"phoban",ma:"khan_vang",kho:1,n:1,label:"Thắng Giặc Khăn Vàng, độ Khó"}]},
 {id:"giap_rong",type:"main",hoi:3,name:"Giáp rỗng",giver:"npc_hp_trinh_sat",tuNhan:true,tuTra:true,cap:25,lv:27,share:1.5,gold:800,stones:5,
  desc:"Dọn đạo quân đang được gọi dậy trong Hắc Phong Động.",
  moi:[["npc_hp_trinh_sat","Ta gỡ thử mũ mấy tên lính vừa ngã. Tên nào cũng rỗng như chủ tướng của chúng. Phải dọn cho hết, trước khi chúng đủ một đạo quân."]],
  loi:[[.25,"npc_hp_trinh_sat","Năm trăm bộ rồi. Giáp nào cũng khắc tên người. Ta chép lại, sau này còn báo cho gia đình họ."],[.5,"npc_hp_trinh_sat","Lạ lắm. Chúng đánh ta thì không ngừng tay, mà gặp thiếu hiệp thì có đứa khựng lại một nhịp."],[.75,"","Một bộ giáp quỳ xuống trước mặt bạn rồi mới đổ. Trên vai nó có dấu đầu hổ, giống mảnh vải của bạn."]],
  xong:[["npc_tuan_du","Ta ghép các dấu hổ lại rồi. Đây là Hổ Phù nhà Tần, vật để điều quân. Nhưng nhà Tần mất đã bốn trăm năm, ai đang cầm nó?"]],
  goals:[{k:"kill",map:2,who:["*"],n:2000,nhan:1,label:"Quái ở Hắc Phong Động"}]},
 {id:"kiem_khach",type:"main",hoi:3,name:"Danh hiệu Kiếm Khách",giver:"npc_luu_ba",tuNhan:true,tuTra:true,cap:25,lv:29,share:1.5,gold:1200,stones:15,dat:30,
  desc:"Hạ Hắc Giáp Tướng Quân cho tới khi hắn không đứng dậy được nữa. Hắn trở lại sau 3 phút.",
  moi:[["npc_hp_trinh_sat","Hắc Giáp Tướng Quân lại đứng ở chỗ cũ. Thiếu hiệp đánh ngã hắn thêm ba lần nữa xem hắn còn dậy được không."]],
  loi:[[.33,"boss","Lại là ngươi. Ngã xuống rồi, sao ngươi không ở yên như bọn ta?"],[.66,"boss","Ta cũng từng có tên. Người cầm Hổ Phù đã lấy mất rồi."]],
  xong:[["boss","Bọn ta mất cả mặt lẫn tên… Sao ngươi còn giữ được khuôn mặt?"],["npc_luu_ba","Kiếm Khách rồi đấy. Lão vẫn thắp đèn mỗi tối. Đi đâu thì đi, nhớ đường về là được."]],
  goals:[{k:"dh",dh:2,n:3,label:"Hạ Hắc Giáp Tướng Quân"}]},
 {id:"do_tham",type:"main",cap:35,name:"Do thám đại doanh",giver:"npc_qd_trinh_sat",after:["hang_o"],lv:36,share:1.2,gold:6000,
  desc:"Lên tháp canh phía đông nhìn rõ doanh trại Viên Quân.",ask:"Ta cần biết lương thảo giấu ở đâu. Hãy hạ 25 lính Viên Quân mở đường, rồi leo lên tầng hai tháp canh phía đông mà quan sát.",done:"Khói bếp dồn cả về Ô Sào. Lương của mười vạn quân nằm đó!",
  goals:[{k:"kill",map:3,who:["*"],n:25,label:"Viên Quân ở Quan Độ"},{k:"reach",map:3,x:[1835,2045],feet:255,n:1,label:"Leo lên tầng hai tháp canh Đông"}]},
 {id:"o_sao",type:"main",name:"Lửa cháy Ô Sào",giver:"npc_qd_trinh_sat",after:["do_tham"],lv:40,share:1.5,gold:12000,stones:10,
  desc:"Đốt hai kho lương Ô Sào ở phía đông Quan Độ.",ask:"Đốt được lương là phá được trận. Hạ 15 Khiên Binh canh giữ rồi châm lửa cả hai kho lương phía đông.",done:"Ô Sào cháy rồi! Viên Quân sẽ loạn trong đêm nay. Nhưng chủ tướng của chúng chưa lộ mặt, hãy giữ sức.",
  goals:[{k:"kill",map:3,who:["khien_binh"],n:15,label:"Khiên Binh Viên Quân"},{k:"talk",map:3,npc:"obj_kho_luong_1",n:1,label:"Đốt kho lương phía Tây"},{k:"talk",map:3,npc:"obj_kho_luong_2",n:1,label:"Đốt kho lương phía Đông"}]},
 {id:"no_diem",type:"main",name:"Dập lửa Quan Độ",giver:"npc_qd_trinh_sat",after:["o_sao"],lv:42,share:1.5,gold:15000,stones:20,
  desc:"Đánh bại Nộ Diệm Chiến Tướng ở Quan Độ.",ask:"Mất lương thảo, chủ tướng của chúng nổi giận rồi! Hắn gọi mưa tên lửa, thấy vùng đỏ dưới đất thì rời ra ngay. Hạ hắn đi!",done:"Lửa Quan Độ đã tắt. Trận này sẽ được kể lại trăm năm!",
  goals:[{k:"boss",map:3,name:"NỘ DIỆM CHIẾN TƯỚNG",n:1,label:"Đánh bại Nộ Diệm Chiến Tướng"}]},
 {id:"kho_nhuc_ke",type:"main",name:"Khổ Nhục Kế",giver:"npc_xb_hoang_cai",after:["no_diem"],cap:50,lv:50,share:1.2,gold:12000,stones:10,
  desc:"Đánh thốc vào thủy trại Tào quân để che cho thuyền của Hoàng Cái.",ask:"Lão chịu đòn trước ba quân để Tào Tháo tin lão hàng thật. Giờ cần người đánh thốc vào trại cho giống loạn. Hạ 40 thủy quân Tào giúp lão.",done:"Tốt lắm! Bọn chúng rối cả lên, không ai để ý mấy chiếc thuyền cỏ của lão.",
  goals:[{k:"kill",map:10,who:["*"],n:40,label:"Thủy quân Tào ở Xích Bích"}]},
 {id:"chat_xich",type:"main",name:"Chặt Xích Liên Hoàn",giver:"npc_xb_hoang_cai",after:["kho_nhuc_ke"],cap:50,lv:51,share:1.3,gold:15000,stones:12,
  desc:"Chém đứt xích nối thuyền lúc lửa đang cháy.",ask:"Gió nổi là thuyền cháy. Lúc ấy hãy chém đứt cột xích cạnh thuyền cháy, đừng để lửa lan sang bến của ta. Làm được năm lần thì quay lại gặp lão.",done:"Tay kiếm khá lắm! Quân ta lên thuyền an toàn cả rồi.",
  goals:[{k:"xich",map:10,n:5,label:"Chém đứt xích lúc thuyền cháy"}]},
 {id:"dong_phong",type:"main",name:"Đông Phong Nổi",giver:"npc_xb_hoang_cai",after:["chat_xich"],cap:50,lv:52,share:1.6,gold:20000,stones:20,
  desc:"Hạ Xích Bích Hỏa Hầu Sái Mạo trên soái thuyền.",ask:"Gió đông nổi rồi! Sái Mạo giữ soái thuyền ở cuối trận. Hắn quét xích thì nhảy lên, gọi hỏa thuyền thì rời vùng đỏ. Đi đi, lão châm lửa sau lưng ngươi.",done:"Xích Bích đỏ rực cả trời! Trận này định xong thế chân vạc rồi.",
  goals:[{k:"boss",map:10,name:"XÍCH BÍCH HỎA HẦU",n:1,label:"Đánh bại Xích Bích Hỏa Hầu"}]},
 {id:"im_trong",type:"side",chuoi:"Người kề vai",name:"Im tiếng trống trận",giver:"npc_qd_trinh_sat",after:["hang_o"],lv:36,share:.6,gold:3000,stones:6,
  desc:"Phá những chiếc trống thúc quân của Viên Quân.",ask:"Còn tiếng trống là quân chúng còn hăng. Phá giúp ta 10 Trống Trận.",done:"Trống câm rồi, lính của chúng đánh rời rạc hẳn.",
  goals:[{k:"kill",map:3,who:["trong_tran"],n:10,label:"Trống Trận"}]},
 {id:"yen_cuong",type:"side",chuoi:"Lửa lò",name:"Yên cương chiến mã",giver:"npc_qd_trinh_sat",after:["hang_o"],lv:38,share:.6,gold:4000,stones:4,
  desc:"Thu yên cương của Cung Kỵ để trang bị cho quân ta.",ask:"Kỵ binh ta thiếu yên cương. Lấy về 8 bộ từ Cung Kỵ Viên Quân.",done:"Yên tốt lắm! Đội trinh sát có ngựa cưỡi rồi.",
  goals:[{k:"collect",map:3,who:["cung_ky"],chance:.6,n:8,label:"Yên Cương"}]},
 {id:"dia_dao",type:"side",chuoi:"Lửa lò",name:"Lấp đường địa đạo",giver:"npc_qd_trinh_sat",after:["do_tham"],lv:38,share:.6,gold:4000,stones:6,
  desc:"Chặn toán lính Viên Quân đào hầm vào trại.",ask:"Viên Quân đào địa đạo, đêm nào cũng có kẻ chui lên giữa trại ta. Thấy ụ đất rung thì tránh ra rồi đánh. Hạ giúp ta 12 Địa Đạo Binh.",done:"Hầm lấp cả rồi, đêm nay quân ta được ngủ yên.",
  goals:[{k:"kill",map:3,who:["dia_dao"],n:12,label:"Địa Đạo Binh"}]},
 {id:"xe_luong",type:"side",chuoi:"Người kề vai",name:"Chặn xe lương",giver:"npc_qd_trinh_sat",after:["o_sao"],lv:40,share:.6,gold:4000,stones:6,
  desc:"Phá những chuyến lương Viên Quân chở bù cho Ô Sào.",ask:"Mất Ô Sào, chúng chở lương đường khác tới. Xe đi chậm, thường có Khiên Binh kèm hai bên. Phá giúp ta 5 xe.",done:"Hết lương tiếp tế, xem chúng cầm cự được mấy ngày!",
  goals:[{k:"kill",map:3,who:["xe_luong"],n:5,label:"Xe Lương Ô Sào"}]},
 {id:"san_soi",type:"side",chuoi:"Sổ tên",name:"Săn Sơn Lang",giver:"npc_tu_ung",after:["khoi_hanh"],lv:3,share:0.45,gold:120,
  desc:"Bầy sói đang rình rập quanh thôn.",ask:"Bầy Sơn Lang ngày càng bạo. Hạ giúp ta 10 con ở Đào Nguyên.",done:"Đêm nay bà con ngủ yên rồi.",
  goals:[{k:"kill",map:0,who:["son_lang"],n:10,label:"Sơn Lang"}]},
 {id:"mat_soi",type:"side",chuoi:"Sổ tên",name:"Dược liệu cứu người",giver:"npc_hoa_nuong",after:["khoi_hanh"],lv:3,share:0.4,gold:150,
  desc:"Y sư cần Mật Sói để sắc thuốc.",ask:"Ta cần 6 phần Mật Sói để sắc thuốc. Sơn Lang ở Đào Nguyên có thứ này.",done:"Đủ rồi! Thuốc này cứu được cả thôn.",
  goals:[{k:"collect",map:0,who:["son_lang"],chance:.6,n:6,label:"Mật Sói"}]},
 {id:"quang_sat",type:"side",chuoi:"Lửa lò",name:"Sắt cho lò rèn",giver:"npc_ma_thiet",after:["khoi_hanh"],lv:4,share:0.4,gold:100,stones:3,
  desc:"Thợ rèn thu mua mảnh sắt từ vũ khí của sơn tặc.",ask:"Nỏ của Sơn Tặc Nỏ Thủ toàn sắt tốt. Mang về 8 Mảnh Sắt, ta đổi Đá Cường Hóa cho.",done:"Sắt tốt! Cầm lấy đá này mà rèn đồ.",
  goals:[{k:"collect",map:0,who:["no_thu"],chance:.7,n:8,label:"Mảnh Sắt"}]},
 {id:"thich_khach",type:"side",chuoi:"Sổ tên",name:"Bóng đen Trác Quận",giver:"npc_tran_liet",after:["don_duong"],lv:13,share:0.6,gold:400,stones:2,
  desc:"Hạ các Hắc Y Thích Khách đang ám sát lính gác.",ask:"Lính của ta bị ám sát hằng đêm. Hạ 12 tên Hắc Y Thích Khách.",done:"Đêm nay lính gác có thể thay phiên yên ổn.",
  goals:[{k:"kill",map:1,who:["thich_khach"],n:12,label:"Hắc Y Thích Khách"}]},
 {id:"quai_bay",type:"side",chuoi:"Sổ tên",name:"Bóng cánh trong động",giver:"npc_hp_trinh_sat",after:["son_tac"],lv:22,share:0.6,gold:800,stones:4,
  desc:"Dẹp quái bay đang chặn đường dò thám.",ask:"Dơi Quỷ và U Hồn khiến ta không ngẩng đầu lên nổi. Hạ 15 con giúp ta.",done:"Trần động im ắng hẳn. Đa tạ!",
  goals:[{k:"kill",map:2,who:["u_hon","doi_quy"],n:15,label:"Quái bay (U Hồn, Dơi Quỷ)"}]},
 {id:"ba_son_tac",type:"side",chuoi:"Chuyện tiệm",name:"Diệt 3 sơn tặc",giver:"npc_dn_truong_thon",repeat:true,lv:1,share:0,gold:20,
  desc:"Việc lặp lại của Trưởng thôn Đào Nguyên.",ask:"Thiếu hiệp! Sơn tặc đang quấy phá con đường phía đông. Hãy giúp dân làng tiêu diệt 3 tên sơn tặc.",done:"Làm tốt lắm! Dân làng sẽ ghi nhớ công lao của thiếu hiệp.",
  goals:[{k:"kill",map:0,who:["*"],n:3,label:"Quái ở Đào Nguyên"}]}
];
var questById={};QUESTS.forEach(function(q){questById[q.id]=q});
var questState={},mapKills={},unlocked={},trackedQuest="",questCollapsed=true,questSaveSeen=false;
unlocked[VILLAGE_MAP]=1;
// none: chưa nhận · active: đang làm · ready: đủ điều kiện · done: đã xong
function questStatus(id){var s=questState[id];return s?s.s:"none"}
function questAvailable(q){return questStatus(q.id)==="none"&&(q.type!=="main"||chinhNay()===q&&chinhMoDuoc(q))&&character.level>=(q.cap||1)&&(q.type==="main"||(q.after||[]).every(function(a){return questStatus(a)==="done"}))}
function questReward(q){return {xp:Math.max(Math.round(xpNeed(q.lv)*q.share),truyenBu(q.dat)),gold:q.gold||0,stones:q.stones||0}}
function rewardText(q){var r=questReward(q),t=[];if(r.xp)t.push(r.xp+" EXP");if(q.dat&&character.level<q.dat)t[0]="Lên thẳng Lv."+q.dat;if(q.goals[0].k==="dh")t.push("ngoại hình mới, +1% HP, +1% công");if(r.gold)t.push(r.gold+" vàng");if(r.stones)t.push(r.stones+" Đá Cường Hóa");if(q.thaiBinh)t.push("1 món Thái Bình bậc "+q.thaiBinh+" ngẫu nhiên");return t.join(" · ")}
function acceptQuest(id,quiet){
 var q=questById[id];if(!q||!questAvailable(q))return false;
 questState[id]={s:"active",c:q.goals.map(function(){return 0})};if(q.type==="main"||!trackedQuest)trackedQuest=id;
 if(!quiet){showToast("Đã nhận nhiệm vụ: "+q.name);playSfx("nhanViec")}
 questChanged();q.goals.forEach(function(g,i){if(g.k==="phoban")questAdvance(q,i,phoBan.thang[g.ma].slice(g.kho||0).reduce(function(a,b){return a+b},0))});return true; // đã thắng từ trước thì tính luôn
}
function questAdvance(q,i,n){
 var st=questState[q.id],g=q.goals[i];if(!n||!st||st.s!=="active"||st.c[i]>=g.n)return;
 var cu=st.c[i];st.c[i]=Math.min(g.n,cu+n);if(g===q.goals[q.goals.length-1])truyenLoi(q,cu,st.c[i],g.n);
 if(q.goals.every(function(x,j){return st.c[j]>=x.n})){st.s="ready";if(!q.auto&&!q.tuTra){showToast("✔ "+q.name+": đủ điều kiện, hãy về báo cáo "+npcById(q.giver).npc.name);playSfx("duViec")}}
 questChanged();
}
function finishQuest(id){
 var q=questById[id],st=questState[id];if(!q||!st||st.s!=="ready")return false; // chỉ trả thưởng đúng một lần
 if(q.repeat)delete questState[id];else st.s="done";
 var r=questReward(q);character.gold+=r.gold;enhancementStones+=r.stones;
 if(q.thaiBinh&&!phoBan.nvDau){phoBan.nvDau=1;var tk=Object.keys(BO.thaibinh.mon);pbNhanDo(makeBo("thaibinh",tk[Math.floor(Math.random()*tk.length)],q.thaiBinh));renderInventory()}
 if(trackedQuest===id)trackedQuest="";
 if(r.xp)gainXp(r.xp);
 showToast("Hoàn thành: "+q.name+" · +"+rewardText(q));playSfx("xongViec");
 checkUnlocks();updateCharacterUI();questChanged();return true;
}
function mobTag(m){return m.species||"c"+(m.type||0)}
function goalMatches(g,m){return g.map===currentMap&&(!g.ta||tinhAnh(m))&&(g.who[0]==="*"||g.who.indexOf(mobTag(m))>=0)}
// Gọi đúng một lần cho mỗi con quái (handleMobKill chặn trùng bằng killCredited).
function questOnKill(m){
 mapKills[currentMap]=(mapKills[currentMap]||0)+1;
 QUESTS.forEach(function(q){if(questStatus(q.id)!=="active")return;q.goals.forEach(function(g,i){
  if(g.k==="kill"&&goalMatches(g,m))questAdvance(q,i,1);
  else if(g.k==="collect"&&goalMatches(g,m)&&questState[q.id].c[i]<g.n&&Math.random()<g.chance){floatDamage(m.x+m.w/2,m.y-30,"+1 "+g.label,"#a9e8c0");questAdvance(q,i,1)}
 })});
 checkUnlocks();questUiDirty=true;
}
function questOnBoss(b){QUESTS.forEach(function(q){if(questStatus(q.id)==="active")q.goals.forEach(function(g,i){if(g.k==="boss"&&g.map===currentMap&&g.name===b.name)questAdvance(q,i,1)})})}
function questOnTalk(npcId){QUESTS.forEach(function(q){if(questStatus(q.id)==="active")q.goals.forEach(function(g,i){if(g.k==="talk"&&g.npc===npcId)questAdvance(q,i,1)})})}
function questTick(dt){
 truyenTick(dt);
 if(!player.dead)QUESTS.forEach(function(q){if(questStatus(q.id)==="active")q.goals.forEach(function(g,i){
  if(g.k==="reach"&&g.map===currentMap&&player.ground&&player.x>=g.x[0]&&player.x<=g.x[1]&&player.y+player.h<=g.feet+2)questAdvance(q,i,1)})});
 questUiTimer-=dt;if(questUiDirty||questUiTimer<=0){questUiTimer=.3;questUiDirty=false;truyenNhip();renderQuestHud()}
}
var questUiDirty=true,questUiTimer=0;
function questChanged(){questUiDirty=true;saveCharacter();if(el("menuPaneQuest")&&el("menuPaneQuest").classList.contains("active"))renderQuestBook()}

// ----- A3. MỞ KHÓA BẢN ĐỒ: đã mở thì ghi vào save và không bao giờ khóa lại -----
var MAP_GATES={
 0:[{quest:"khoi_hanh"}],
 1:[{level:10},{quest:"du_hiep"}],
 2:[{level:20},{quest:"nghia_si"}],
 3:[{level:35},{quest:"kiem_khach"}],
 10:[{level:50},{boss:"Nộ Diệm Chiến Tướng",map:3}]
};
function gateRows(id){
 return (MAP_GATES[id]||[]).map(function(c){
  if(c.level)return {ok:character.level>=c.level,text:"Đạt cấp "+c.level,now:"Lv."+character.level+"/"+c.level};
  if(c.kills){var k=Math.min(c.kills,mapKills[c.map]||0);return {ok:k>=c.kills,text:"Hạ "+c.kills+" quái ở "+MAP_TEN[c.map],now:k+"/"+c.kills+" quái"}}
  if(c.boss){var ha=c.map&&khoHa(c.map),h=ha?ha[0]+ha[1]+ha[2]>0:(character.bossWins||0)>0;return {ok:h,text:"Hạ "+c.boss,now:"chưa hạ",hud:"hạ "+c.boss}}
  var q=questById[c.quest],ok=questStatus(c.quest)==="done";return {ok:ok,text:"Hoàn thành nhiệm vụ “"+q.name+"”"+(q.tuTra?"":" và báo cáo "+npcById(q.giver).npc.name),now:"chưa xong",hud:"NV “"+q.name+"”"};
 });
}
function mapUnlocked(id){return !!unlocked[id]}
function gateText(id){return gateRows(id).map(function(r){return (r.ok?"✔ ":"✘ ")+r.text+(r.ok?"":" ("+r.now+")")}).join("\n")}
function missingText(id){return gateRows(id).filter(function(r){return !r.ok}).map(function(r){return r.hud||r.now}).join(" · ")}
var portalFx={};
function checkUnlocks(quiet){
 MAP_MO.forEach(function(id){
  if(unlocked[id]||!gateRows(id).every(function(r){return r.ok}))return;
  unlocked[id]=1;questUiDirty=true;if(quiet)return;
  portalFx[id]=1.6;saveCharacter();playSfx("moKhoa");showBossNotice("🔓 ĐÃ MỞ: "+MAP_TEN[id].toUpperCase());updateAutoFarmZoneUI();
 });
}
function nextLockedMap(){for(var i=0;i<MAP_MO.length;i++)if(!unlocked[MAP_MO[i]])return MAP_MO[i];return -1}
// Save trước v5.68 chưa có dữ liệu nhiệm vụ: mở đúng những map cấp cũ từng vào được (1/8/20) và coi các nhiệm vụ mở đường tương ứng đã xong.
function migrateProgress(d){
 function done(id){if(!questState[id])questState[id]={s:"done",c:questById[id].goals.map(function(g){return g.n})}}
 if(d&&d.quests&&typeof d.quests==="object"){
  Object.keys(d.quests).forEach(function(id){var q=questById[id],s=d.quests[id];if(!q||!s||["active","ready","done"].indexOf(s.s)<0)return;
   var c=q.goals.map(function(g,i){return Math.max(0,Math.min(g.n,Number(s.c&&s.c[i])||0))});
   questState[id]={s:s.s==="active"&&q.goals.every(function(g,i){return c[i]>=g.n})?"ready":s.s,c:c}});
  MAP_MO.forEach(function(i){mapKills[i]=Math.max(0,Number(d.mapKills&&d.mapKills[i])||0);if(d.unlocked&&d.unlocked[i])unlocked[i]=1});
  trackedQuest=questById[d.trackedQuest]?d.trackedQuest:"";if(!d.truyen&&trackedQuest&&questById[trackedQuest].type==="main")trackedQuest="";questCollapsed=d.questGon!==false; // từ v5.81 mặc định gọn một dòng
 }else{
  var lv=character.level||1;unlocked[0]=1;done("khoi_hanh");
  if(lv>=8){unlocked[1]=1;done("luyen_vo");done("don_duong")}
  if(lv>=20){unlocked[2]=1;done("son_tac")}
 }
 docTruyen(d);checkUnlocks(true);
}
function questSave(){return {truyen:truyen,quests:questState,mapKills:mapKills,unlocked:unlocked,trackedQuest:trackedQuest,questGon:questCollapsed,doKho:doKho,bossHa:bossHa,bossCho:Math.ceil(bossCho[2]),bossLuc:Date.now(),quanDo:{kho:khoDat[3],ha:bossHaKhac[3],cho:Math.ceil(bossCho[3])},xichBich:{kho:khoDat[10],ha:bossHaKhac[10],cho:Math.ceil(bossCho[10])}}}
function startNewCharacter(){acceptQuest("khoi_hanh",true)}

// ----- A4. HỘI THOẠI NHIỆM VỤ -----
function npcQuests(id){
 var out=[];QUESTS.forEach(function(q){if(q.giver!==id)return;var s=questStatus(q.id);if(s==="ready"||s==="active")out.push({q:q,s:s});else if(questAvailable(q))out.push({q:q,s:"new"})});
 return out.sort(function(a,b){var o={ready:0,"new":1,active:2};return o[a.s]-o[b.s]||(a.q.type==="main"?0:1)-(b.q.type==="main"?0:1)});
}
function npcCanGap(id){var q=chinhNay(),s=q&&questState[q.id];return !!s&&s.s==="active"&&q.goals.some(function(g,i){return s.c[i]<g.n&&(g.npc===id||g.k==="canh"&&q.giver===id)})}
function npcMark(id){if(npcCanGap(id))return "!";if(id==="obj_cao_thi")return viecCho()+ttCho()?"?":"";var l=npcQuests(id);return l.length&&l[0].s!=="active"?(l[0].s==="ready"?"?":"!"):id==="npc_luu_ba"&&dhNhanDuoc()?"!":""}
function questDialogOptions(n,box){
 var first=box.firstChild;npcQuests(n.id).forEach(function(e){
  var b=mk("button","qOpt",e.s==="ready"?"✔ Báo cáo: "+e.q.name:e.s==="new"?"❗ "+e.q.name:"… "+e.q.name+" ("+goalText(e.q)+")");b.type="button";b.setAttribute("data-quest",e.q.id);
  b.onclick=function(){openQuestDialog(n,e.q,e.s)};box.insertBefore(b,first)});
}
function openQuestDialog(n,q,s){
 if(s==="ready"){openDialog(n.name,(q.done||q.desc)+"\n\nPhần thưởng: "+(rewardText(q)||"—"),"NHẬN THƯỞNG",function(){finishQuest(q.id)});return}
 if(s==="new"){openDialog(n.name,(q.ask||q.desc)+"\n\n"+q.goals.map(function(g){return "• "+g.label+(g.n>1?" ×"+g.n:"")}).join("\n")+"\nThưởng: "+rewardText(q),"NHẬN NHIỆM VỤ",function(){acceptQuest(q.id)})}
 else if(q.goals[0].k==="canh"){openDialog(n.name,q.ask,"BẮT ĐẦU",function(){canhVao(q)})}
 else openDialog(n.name,q.desc+"\n\n"+goalLines(q).join("\n"),"Đóng");
 var b=mk("button","","Quay lại");b.type="button";b.onclick=function(){openNpc(n)};el("dialogOptions").appendChild(b);
}
function goalLines(q){var st=questState[q.id];return q.goals.map(function(g,i){var c=st?st.c[i]:0;return (c>=g.n?"✔ ":"• ")+g.label+(g.n>1?" "+c+"/"+g.n:"")})}
function goalText(q){var st=questState[q.id];for(var i=0;i<q.goals.length;i++){var c=st?st.c[i]:0,g=q.goals[i];if(c<g.n)return g.n>1?c+"/"+g.n+" "+g.label:g.label}return "Đủ điều kiện"}
function questWhere(q){var s=questStatus(q.id),nv=npcById(q.giver);if(s!=="active")return nv.map;var st=questState[q.id];for(var i=0;i<q.goals.length;i++)if(st.c[i]<q.goals[i].n)return q.goals[i].map!==undefined?q.goals[i].map:nv.map;return nv.map}

// ----- A5. SỔ NHIỆM VỤ: HUD thu gọn được + thẻ đầy đủ trong Thiết lập -----
function currentQuest(){
 var t=questById[trackedQuest];if(t&&(questStatus(t.id)!=="done"&&(questState[t.id]||questAvailable(t))))return t;
 var on=QUESTS.filter(function(q){return questState[q.id]&&questStatus(q.id)!=="done"}),nw=QUESTS.filter(function(q){return questAvailable(q)&&!q.repeat});
 return on.filter(function(q){return q.type==="main"})[0]||nw.filter(function(q){return q.type==="main"})[0]||on[0]||nw[0]||null;
}
function renderQuestHud(){
 var q=currentQuest(),h="",s=q?questStatus(q.id):"";
 if(q){
  var g=npcById(q.giver),line=s==="ready"?"✔ Báo cáo "+g.npc.name:s==="none"?"Gặp "+g.npc.name+" để nhận":goalText(q);
  h=questCollapsed?"<b>▸ "+q.name+"</b> · "+line:"<b>▾ "+q.name+"</b><div>"+line+"</div>"+(q.hoi?"<div class='qDim'>"+hoiSo(q)+" · "+HOI[q.hoi]+"</div>":"");
  if(!questCollapsed)h+="<div class='qDim'>📍 "+MAP_TEN[questWhere(q)]+"</div>";
 }else h="<b>"+(questCollapsed?"▸ ":"▾ ")+"Đã xong mọi nhiệm vụ</b>";
 var nx=nextLockedMap();if(nx>=0&&!questCollapsed)h+="<div class='qDim'>🔒 "+MAP_TEN[nx]+": "+missingText(nx)+"</div>";
 el("questBody").classList.toggle("gon",questCollapsed);
 if(questCollapsed){ // gọn: đúng một dòng, lý do Auto dừng được ưu tiên
  if(!autoCombat&&autoLyDo)h="<span class='qNo'>⚠ "+autoLyDo+"</span>";
  if(viecCho()+ttCho())h="🎁 "+h;if(autoCombat)h="<span class='qAuto'>⟳</span> "+h;
 }else if(viecCho()+ttCho())h+="<div class='qOk'>🎁 Có "+(viecCho()+ttCho())+" thưởng, bấm 📜</div>";
 if(questCollapsed){}else if(autoCombat)h+="<div class='qAuto'>⟳ "+autoStatusLine()+"</div>";
 else if(autoLyDo)h+="<div class='qNo'>⚠ "+autoLyDo+"</div>";
 uiSet("questHud",h,function(){el("questBody").innerHTML=h});
}
function updateQuestUI(){questUiDirty=true}
function bindQuestHud(){
 var box=el("quest");box.innerHTML="";var body=mk("div");body.id="questBody";box.appendChild(body);
 var b=mk("button","","📜");b.id="questBookBtn";b.type="button";b.setAttribute("aria-label","Mở Sổ nhiệm vụ");b.onclick=function(e){e.stopPropagation();openQuestBook()};box.appendChild(b);
 body.onclick=function(){questCollapsed=!questCollapsed;questUiDirty=true;saveCharacter()};
}
function openQuestBook(){el("gameMenuToggle").click();document.querySelector('[data-menu-tab="quest"]').click()}
function renderQuestBook(){
 var root=el("menuPaneQuest"),mo=!!root.querySelector(".qTruyen[open]"),chinh=chinhNay(),cur=currentQuest();root.innerHTML="";
 function the(q){
  var s=questStatus(q.id),laChinh=q.type==="main",g=npcById(q.giver),c=mk("div","qCard "+(laChinh?"chinh":"phu")+(cur===q?" on":"")),t=mk("div","qTitle");
  t.appendChild(mk("b","",q.name));t.appendChild(mk("span","qTag "+q.type,laChinh?"CHÍNH":q.chuoi?"PHỤ · "+q.chuoi:"PHỤ"));c.appendChild(t);
  c.appendChild(mk("div","qDim",q.desc));goalLines(q).forEach(function(l){c.appendChild(mk("div",l.charAt(0)==="✔"?"qOk":"",l))});
  var st=questState[q.id],tl=st?q.goals.reduce(function(a,x,i){return a+Math.min(1,st.c[i]/x.n)},0)/q.goals.length:0;
  if(st&&q.goals.some(function(x){return x.n>1})){var v=mk("div","qThanh"),b0=mk("i");b0.style.width=tl*100+"%";v.appendChild(b0);c.appendChild(v)}
  c.appendChild(mk("div","qDim",(s==="ready"?"Báo cáo: "+g.npc.name+" ("+MAP_TEN[g.map]+")":s==="none"?"Nhận từ: "+g.npc.name+" ("+MAP_TEN[g.map]+")":q.goals[0].k==="canh"?"Bắt đầu: gặp "+g.npc.name+" ("+MAP_TEN[g.map]+")":"Làm ở: "+MAP_TEN[questWhere(q)]+(q.tuTra?" · Đủ là xong tại chỗ":" · Xong thì gặp "+g.npc.name))));
  c.appendChild(mk("div","qReward","Thưởng: "+rewardText(q)));
  var d=mk("button","","ĐẾN NƠI");d.type="button";d.setAttribute("data-den",q.id);d.onclick=function(){denNoi(q)};c.appendChild(d);
  var b=mk("button",cur===q?"active":"",cur===q?"ĐANG THEO DÕI":"THEO DÕI");b.type="button";b.disabled=cur===q;b.setAttribute("data-track",q.id);b.onclick=function(){trackedQuest=q.id;questChanged()};c.appendChild(b);
  root.appendChild(c);
 }
 function dau(t){root.appendChild(mk("div","qHead",t))}
 if(chinh&&(questState[chinh.id]||questAvailable(chinh))){dau(chinh.hoi?hoiSo(chinh).toUpperCase()+" · "+HOI[chinh.hoi].toUpperCase():"NHIỆM VỤ CHÍNH");the(chinh)}
 var nx=nextLockedMap();
 if(nx>=0){var gb=mk("div","qCard qGate");gb.appendChild(mk("b","","🔒 Mở khóa tiếp theo: "+MAP_TEN[nx]));gateRows(nx).forEach(function(r){gb.appendChild(mk("div",r.ok?"qOk":"qNo",(r.ok?"✔ ":"✘ ")+r.text+(r.ok?"":" · "+r.now)))});root.appendChild(gb)}
 [["ĐANG LÀM",function(q){return q!==chinh&&!!questState[q.id]&&questStatus(q.id)!=="done"}],["VIỆC PHỤ CÓ THỂ NHẬN",function(q){return q.type!=="main"&&questAvailable(q)}]].forEach(function(gr){
  var l=QUESTS.filter(gr[1]);if(!l.length)return;dau(gr[0]+" ("+l.length+")");l.forEach(the)});
 dau("HẰNG NGÀY");theCaoThi(root);vtThe(root);
 var xong=QUESTS.filter(function(q){return questStatus(q.id)==="done"});if(xong.length)dau("ĐÃ XONG ("+xong.length+")");
 truyenDoc(root);if(mo&&root.querySelector(".qTruyen"))root.querySelector(".qTruyen").open=true;
 var phu=xong.filter(function(q){return !q.hoi}).map(function(q){return q.name});if(phu.length)root.appendChild(mk("div","qCard",phu.join(" · ")));
}

// ----- A5B. TUYẾN CHÍNH THEO HỒI (v6.26) -----
// Nhiệm vụ chính chạy đúng thứ tự trong QUESTS, mỗi lúc một cái. Trường riêng của tuyến chính:
// hoi: số hồi · tuNhan: tự nhận khi tới lượt · tuTra: đủ số là xong tại chỗ, không cần về báo · dat: thưởng bù EXP cho vừa tới cấp này
// moi, xong: lời khi nhận và khi xong, [ai nói, câu] · loi: lời giữa chừng, [phần đã làm, ai nói, câu]
// goal nhan:1 nghĩa là số lượng nhân theo mật độ quái · goal ta:1 chỉ tính Tinh Anh · k "dh": danh hiệu thứ mấy · k "canh": giữ cổng hoặc đi cùng xe · k "chon": gặp rồi chọn
var HOI={1:"Kẻ trôi sông",2:"Người không chảy máu",3:"Trời vàng sống lại"},HOI_MAP={1:1,2:2,3:3},DH_CHINH=3; // HOI_MAP: map mở khi hết hồi · DH_CHINH: số danh hiệu đã nằm trong tuyến chính
var CHINH=QUESTS.filter(function(q){return q.type==="main"}),truyen={v:1,aTu:""},trHang=[],trDang=null,trNhip=0;
function chinhNay(){for(var i=0;i<CHINH.length;i++)if(questStatus(CHINH[i].id)!=="done")return CHINH[i];return null}
function chinhMoDuoc(q){return mapUnlocked(npcById(q.giver).map)} // người giao đứng ở map còn khóa thì chưa hiện
function hoiSo(q){var l=CHINH.filter(function(x){return x.hoi===q.hoi});return "Hồi "+q.hoi+" · "+(l.indexOf(q)+1)+"/"+l.length}
function truyenXong(id){var q=questById[id];questState[id]={s:"done",c:q.goals.map(function(g){return g.n})}}
// Nhân vật có từ trước v6.26 (hoặc vừa dùng /danhhieu): hồi đã qua thì tính xong, không trả thưởng lại. Danh hiệu còn thiếu vẫn làm với số cũ.
function truyenBoQua(){
 Object.keys(HOI_MAP).forEach(function(h){
  if(danhHieu.mo<+h&&!unlocked[HOI_MAP[h]])return;
  CHINH.forEach(function(q){if(q.hoi===+h&&questStatus(q.id)!=="done"&&(!q.dat||danhHieu.mo>=+h))truyenXong(q.id)});
  if(danhHieu.mo<+h)danhHieu.so=Math.max(danhHieu.so||0,+h);
 });
}
function docTruyen(d){
 var t=d&&d.truyen;truyen={v:1,aTu:t&&(t.aTu==="cuu"||t.aTu==="giao")?t.aTu:""};trHang=[];trDang=null;
 if(d&&!t){if(danhHieu.nhan&&danhHieu.nhan<=2)danhHieu.so=danhHieu.nhan;truyenBoQua()}
}
// EXP bù để lên đúng cấp "dat"; đã qua cấp đó thì bằng 0
function truyenBu(dat){if(!dat||character.level>=dat)return 0;var s=-character.xp;for(var l=character.level;l<dat;l++)s+=xpNeed(l);return Math.max(0,s)}
function truyenDh(q){ // chép tiến độ danh hiệu sang nhiệm vụ, và nhận lại nếu lỡ mất
 var g=q.goals[0],st=questState[q.id];if(g.k!=="dh"||!st||st.s!=="active")return;
 g.n=dhMoc(g.dh).n;
 if(danhHieu.mo>g.dh){st.c[0]=g.n;st.s="ready";return}
 if(danhHieu.mo===g.dh&&danhHieu.nhan!==g.dh+1){danhHieu.nhan=g.dh+1;danhHieu.dem=0;skinNap(dhMaCua(danhHieu.nhan))}
 var cu=st.c[0];st.c[0]=danhHieu.dem;if(danhHieu.dem>cu)truyenLoi(q,cu,danhHieu.dem,g.n);
}
function truyenLoi(q,cu,moi,n){(q.loi||[]).forEach(function(l){var m=Math.ceil(l[0]*n);if(cu<m&&moi>=m)truyenNoi(l[1],l[2])})}
function truyenNoi(ai,cau){trHang.push({ai:ai,cau:cau})}
function truyenTen(ai){if(ai==="mun")return "Mèo Mun";if(ai==="boss")return "Hắc Giáp Tướng Quân";var n=ai&&npcById(ai);return n?n.npc.name:""}
function truyenVe(){
 var o=el("truyenBong");if(!trDang){o.className="";return}
 o.innerHTML="";
 if(trDang.hoi){o.appendChild(mk("small","","HỒI "+trDang.hoi));o.appendChild(mk("b","",HOI[trDang.hoi]));o.className="hien hoi";playSfx("moKhoa");return}
 var a=NPC_ANH[trDang.ai],c=mk("div"),ten=truyenTen(trDang.ai);
 if(a&&a.img.complete&&a.img.naturalWidth){var v=mk("canvas"),f=a.m[0],r=Math.min(f[2],f[3]*.42);v.width=v.height=96;v.getContext("2d").drawImage(a.img,f[0]+(f[2]-r)/2,f[1],r,r,0,0,96,96);o.appendChild(v)}
 if(ten)c.appendChild(mk("b","",ten));c.appendChild(mk("span","",trDang.cau));o.appendChild(c);o.className="hien"+(ten?"":" ke");
}
function truyenTick(dt){
 if(trDang){if(!gamePaused()&&(trDang.t-=dt)<=0){trDang=null;truyenVe();trNhip=.35}}
 else if(trNhip>0)trNhip-=dt;
 else if(trHang.length&&!gamePaused()){trDang=trHang.shift();trDang.t=trDang.hoi?2.8:2.6+trDang.cau.length/17;truyenVe()}
}
// Chạy mỗi 0,3 giây: tự nhận nhiệm vụ kế tiếp, tự trả nhiệm vụ không cần báo cáo
function truyenNhip(){
 if(pb||bmHt||player.dead)return;var q=chinhNay();if(!q)return;aTuHien();
 var s=questStatus(q.id);
 if(s==="active"){truyenDh(q);s=questStatus(q.id)}
 if(s==="ready"){if(q.tuTra&&finishQuest(q.id))(q.xong||[]).forEach(function(l){truyenNoi(l[0],l[1])});return}
 if(q.hoi&&q===CHINH.filter(function(x){return x.hoi===q.hoi})[0]&&truyen.hoi!==q.hoi&&(q.hoi===1||mapUnlocked(HOI_MAP[q.hoi-1]))){truyen.hoi=q.hoi;trHang.push({hoi:q.hoi})}
 if(s==="none"&&q.tuNhan&&questAvailable(q)&&acceptQuest(q.id)){(q.moi||[]).forEach(function(l){truyenNoi(l[0],l[1])});truyenDh(q)}
}
// ----- A Tú: chỉ đứng ở Trác Quận khi đang làm nhiệm vụ của người này -----
var A_TU={id:"npc_a_tu",name:"A Tú",x:980,face:-1,radius:60,sprite:"guard",dialog:{start:[{node:"a"}],nodes:{
 a:{text:"Đừng chém! Tôi không theo chúng nữa. Tôi tên… tên là… A Tú. Đúng rồi, A Tú. Sáng nay tôi phải viết lên tay mới nhớ được.",options:[{label:"Sao lại quên tên mình?",to:"b"}]},
 b:{text:"Từ ngày bị đóng dấu hổ này, đêm nào tôi cũng nghe tiếng gọi từ phía Hắc Phong Động. Ai đi theo tiếng gọi thì không về nữa. Tôi chỉ muốn trốn thật xa. Xin tha cho tôi.",options:[{label:"Đi đi. Ta sẽ nói không tìm thấy ngươi.",run:function(){aTuChon("cuu")}},{label:"Theo ta về gặp Trần Liệt.",run:function(){aTuChon("giao")}}]}}}};
function aTuHien(){var l=maps[1].npcs,i=l.indexOf(A_TU),co=questStatus("a_tu")==="active";if(co&&i<0)l.push(A_TU);else if(!co&&i>=0)l.splice(i,1)}
function aTuChon(k){
 if(questStatus("a_tu")!=="active")return;truyen.aTu=k;
 openDialog("A Tú",k==="cuu"?"Ơn này tôi viết lên tay, để không quên. Người nhớ giúp tôi nữa nhé. A Tú.":"Vâng, tôi theo. Ở trong ngục có khi lại không nghe thấy tiếng gọi. Người nhớ giúp tên tôi nhé. A Tú.","Từ biệt");
 questAdvance(questById.a_tu,0,1);aTuHien();
}
// ----- Giữ cổng và xe thuốc: dùng lại phần hộ tống của Bình Minh, bmHt.nv là mã nhiệm vụ -----
var CANH_NV={cong:{map:0,x:300,dot:[5,6,8],moc:[300,300,300],dich:306,bao:"Giữ hàng rào! Giặc tới từ hai phía",ten:"🪵",vat:"Hàng rào",dem:1},xe:{map:1,dot:[6,8,10],bao:"Đi theo xe, đừng để cướp đập vỡ",ten:"🐂",vat:"Xe"}};
function canhVao(q){
 var C=CANH_NV[q.goals[0].canh];if(bmHt||pb||player.dead||questStatus(q.id)!=="active"||bossFight())return false;
 var ve=currentMap,cu=autoFarmTargetMap,b;bmDong();closeDialog();bmHt={nv:q.id};
 b=BMG.vaoHoTong(C.map);if(!b){bmHt=null;return false}
 var r=b.phai-b.trai;
 bmHt={nv:q.id,C:C,ve:ve,dots:C.dot,dot:0,pha:"di",cho:0,con:0,tl:false,ra:0,t:0,dich:C.dich||b.phai-90,diem:C.moc||[.27,.53,.79].map(function(k){return b.trai+r*k}),xe:{x:C.x||b.trai+130,hp:100,rung:0}};
 if(C.x)player.x=C.x+60;BMG.bao(C.bao);bmThanh();return true;
}
function canhXong(h,thang,vi){ // gọi từ bmHoTongKet khi chuyến này là nhiệm vụ
 var q=questById[h.nv];BMG.veThon();player.x=npcById(q.giver).npc.x+36;
 if(thang)questAdvance(q,0,1);BMG.luu();showToast(thang?"Xong rồi! "+q.name:"Chưa giữ được: "+vi+". Gặp "+npcById(q.giver).npc.name+" để thử lại.");
}
function veHangRao(h,base){
 var x=h.xe,i;ctx.fillStyle="#0b1238a6";ctx.fillRect(camera-60,-H,W+120,H*3); // trời đêm, phủ lên nền trước khi vẽ người
 ctx.save();ctx.translate(x.x+(x.rung>0?Math.sin(x.rung*90)*2.5:0),base);ctx.lineWidth=2;ctx.lineJoin="round";ctx.strokeStyle="#2b1a14";
 htVe(HT_ANH,"rao",x.hp>=60?0:x.hp>30?1:2,0,2);
 [-56,56].forEach(function(a){var g=ctx.createRadialGradient(a,-90,2,a,-90,46);g.addColorStop(0,"#ffd98acc");g.addColorStop(1,"#ff9a3a00");ctx.fillStyle=g;ctx.fillRect(a-46,-136,92,92);htVe(HT_ANH,"duoc",Math.floor(performance.now()/110+(a>0?1:0))%3,a,2)});
 ctx.restore();
 ctx.fillStyle="#3a1713";ctx.fillRect(x.x-36,base-122,72,7);ctx.fillStyle=x.hp>=60?"#7fd069":x.hp>30?"#f0b840":"#e2553e";ctx.fillRect(x.x-35,base-121,70*x.hp/100,5);
}
// ----- Mật độ quái: 1 là như cũ, 2 là gấp đôi. Số quái nhiệm vụ nhân theo; EXP và vàng mỗi con chia lại để tốc độ lên cấp không đổi -----
var MAT_DO=1,MAT_GOC={},matDo=1; // MAT_DO: mức mặc định của bản game
function datMatDo(k,giu){
 k=k===2?2:1;var cu=matDo;matDo=k;
 Object.keys(SPAWN_CFG).forEach(function(id){
  var c=SPAWN_CFG[id],g=MAT_GOC[id]||(MAT_GOC[id]={cap:c.cap,every:c.every,gap:c.gap,mix:Object.assign({},c.mix),cao:(HIGH_ZONES[id]||[]).map(function(z){return z.cap})});
  c.cap=g.cap*k;c.every=g.every/k;c.gap=g.gap/k;Object.keys(g.mix).forEach(function(m){c.mix[m]=g.mix[m]*(m==="xe_luong"?1:k)});
  if(k===2&&g.mix.xe_luong)c.cap-=g.mix.xe_luong;(HIGH_ZONES[id]||[]).forEach(function(z,i){z.cap=g.cao[i]*k})});
 QUESTS.forEach(function(q){q.goals.forEach(function(g,i){if(!g.nhan)return;g.n0=g.n0||g.n;g.n=g.n0*k;var s=questState[q.id];if(s&&giu&&cu!==k)s.c[i]=Math.min(g.n,Math.floor(s.c[i]*k/cu))})});
 if(giu&&cu!==k&&danhHieu.nhan&&DANH_HIEU[danhHieu.nhan-1].boss===undefined)danhHieu.dem=Math.floor(danhHieu.dem*k/cu);
}
// ----- Đi thẳng tới chỗ cần làm -----
function denNoi(q){
 var m=questWhere(q),st=questState[q.id],g=st&&st.s==="active"?q.goals.filter(function(x,i){return st.c[i]<x.n})[0]:null,n=npcById(g&&g.npc?g.npc:q.giver);
 var ly=pb?"Đang trong phó bản":bmHt?BM_BAN:player.dead?"Không thể đi khi đã gục ngã":bossFight()?"Không thể đi giữa trận Boss":!mapUnlocked(m)?"🔒 "+MAP_TEN[m]+" còn khóa: "+missingText(m):"";
 if(ly){showToast(ly);return false}
 el("gameMenuOverlay").style.display!=="none"&&el("gameMenuClose").click();
 if(autoCombat&&(m===VILLAGE_MAP||n&&n.map===m&&(!g||g.npc||g.k==="canh"||g.k==="phoban")))setAutoCombat(false,"Đã dừng Auto để tới chỗ nhiệm vụ");
 if(currentMap!==m&&!changeMap(m))return false;
 if(n&&n.map===m&&(!g||g.npc||g.k==="canh"||g.k==="phoban")){player.x=Math.max(20,n.npc.x-44);player.face=1;player.y=372;player.vx=player.vy=0;player.climbing=false}
 return true;
}
function truyenDoc(root){ // đọc lại các nhiệm vụ chính đã xong
 var l=CHINH.filter(function(q){return q.hoi&&questStatus(q.id)==="done"});if(!l.length)return;
 var d=mk("details","qCard qTruyen"),t=mk("summary","","📖 Đọc lại truyện ("+l.length+")");d.appendChild(t);var h=0;
 l.forEach(function(q){
  if(q.hoi!==h){h=q.hoi;d.appendChild(mk("h4","","Hồi "+h+": "+HOI[h]))}
  d.appendChild(mk("b","",q.name));
  function dong(ai,c){if(!c)return;var p=mk("p"),n=truyenTen(ai);if(n)p.appendChild(mk("i","",n+": "));p.appendChild(document.createTextNode(c));d.appendChild(p)}
  dong(q.giver,q.ask);(q.moi||[]).forEach(function(x){dong(x[0],x[1])});(q.loi||[]).forEach(function(x){dong(x[1],x[2])});dong(q.giver,q.done);(q.xong||[]).forEach(function(x){dong(x[0],x[1])});
  if(q.id==="a_tu"&&truyen.aTu)dong("",truyen.aTu==="cuu"?"Bạn đã để A Tú đi.":"Bạn đã đưa A Tú về gặp Trần Liệt.");
 });
 root.appendChild(d);
}

// ----- A6. CỔNG DỊCH CHUYỂN: mở / khóa / Boss -----
var PORTALS={0:[{x:36,to:VILLAGE_MAP,r:60},{x:2110,to:1,r:80}],1:[{x:60,to:0,r:62},{x:1980,to:2,r:110,boss:true}],2:[{x:60,to:1,r:62},{x:1435,to:3,r:62}],3:[{x:60,to:2,r:62},{x:2345,to:10,r:52}],10:[{x:60,to:3,r:62}]};
PORTALS[VILLAGE_MAP]=[{x:2030,to:0,r:90}];
var ARRIVE={};ARRIVE["0>"+VILLAGE_MAP]=1920;ARRIVE["0>1"]=118;ARRIVE["1>0"]=2030;ARRIVE["2>1"]=2060;ARRIVE["1>2"]=118;ARRIVE["2>3"]=118;ARRIVE["3>2"]=1390;ARRIVE["3>10"]=118;ARRIVE["10>3"]=2290;
function nearestPortal(){if(bmHt)return null;var best=null,bd=1e9,px=player.x+player.w/2;(PORTALS[currentMap]||[]).forEach(function(p){var d=Math.abs(px-p.x);if(d<=p.r&&d<bd){bd=d;best=p}});return best}
function showLockedGate(id){openDialog("🔒 CỔNG "+MAP_TEN[id].toUpperCase()+" ĐANG KHÓA","Cần có đủ:\n"+gateText(id),"Đóng");var b=mk("button","","📜 Sổ nhiệm vụ");b.type="button";b.onclick=function(){closeDialog();openQuestBook()};el("dialogOptions").appendChild(b)}
function usePortal(p){if(mapUnlocked(p.to)){if(KHO[p.to]&&(character.level>=KHO[p.to][1].cap||khoMoToi(p.to)>0))moChonKho(p.to);else changeMap(p.to)}else{showLockedGate(p.to);playSfx("khoa")}}
function drawPortals(base){
 var t=performance.now()/1000;
 (PORTALS[currentMap]||[]).forEach(function(p){
  if(p.x<camera-120||p.x>camera+W+120)return;
  var open=mapUnlocked(p.to),rx=p.boss?27:21,ry=p.boss?45:39,cy=base-ry+3,i,a;
  ctx.save();ctx.translate(p.x,cy);
  // bệ đá
  rect(-rx-12,ry-7,rx*2+24,9,"#3b3a44");rect(-rx-7,ry-12,rx*2+14,6,"#55535f");
  // vành cổng
  ctx.lineWidth=p.boss?10:8;ctx.strokeStyle=p.boss?"#1a0d12":"#4a4754";ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.stroke();
  ctx.lineWidth=p.boss?3:2.5;ctx.strokeStyle=!open?(p.boss?"#8a1f30":"#6a6672"):p.boss?"#d8283a":"#ffd67a";ctx.beginPath();ctx.ellipse(0,0,rx+1,ry+1,0,0,Math.PI*2);ctx.stroke();
  if(p.boss)for(i=0;i<8;i++){a=i*Math.PI/4+.39;ctx.fillStyle=open?"#8f1626":"#4a3a40";ctx.beginPath();ctx.moveTo(Math.cos(a-.12)*(rx+4),Math.sin(a-.12)*(ry+4));ctx.lineTo(Math.cos(a)*(rx+14),Math.sin(a)*(ry+13));ctx.lineTo(Math.cos(a+.12)*(rx+4),Math.sin(a+.12)*(ry+4));ctx.fill()}
  ctx.beginPath();ctx.ellipse(0,0,rx-3,ry-3,0,0,Math.PI*2);
  if(open){
   var g=ctx.createRadialGradient(0,0,2,0,0,ry),pu=.5+.5*Math.sin(t*2.6);
   if(p.boss){g.addColorStop(0,"#ff6a4a");g.addColorStop(.45,"#8c1024");g.addColorStop(1,"#14060b")}else{g.addColorStop(0,"#f3fbff");g.addColorStop(.4,"#58c6ff");g.addColorStop(1,"#1a4fa8")}
   ctx.globalAlpha=.68+.2*pu;ctx.fillStyle=g;ctx.fill();ctx.save();ctx.clip();ctx.globalAlpha=.55;ctx.strokeStyle=p.boss?"#ff9a5a":"#d9f4ff";ctx.lineWidth=2;
   for(i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,(rx-4)*(.3+i*.28),(ry-4)*(.3+i*.28),0,t*2+i*2.1,t*2+i*2.1+2.6);ctx.stroke()}ctx.restore();
   for(i=0;i<8;i++){var k=(t*.5+i*.125)%1;a=i*2.4;ctx.globalAlpha=Math.sin(k*Math.PI)*.9;ctx.fillStyle=p.boss?(i%2?"#ff5a3c":"#ffb14a"):(i%2?"#ffe39a":"#8fdcff");ctx.fillRect(Math.cos(a)*(rx+6),ry-k*ry*2.1,3,3)}
   ctx.globalAlpha=1;
  }else{
   ctx.fillStyle="#0e0d14";ctx.globalAlpha=.88;ctx.fill();ctx.globalAlpha=1;
   [[-1,-1,1,1],[1,-1,-1,1]].forEach(function(c){for(i=0;i<=8;i++){var q=i/8*2-1;ctx.save();ctx.translate(c[0]*-q*(rx-1),q*(ry-8));ctx.rotate(Math.atan2(ry,c[0]*-rx)+(i%2?.5:0));ctx.strokeStyle=i%2?"#8d8f99":"#686a75";ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(0,0,5.5,i%2?2:3.4,0,0,Math.PI*2);ctx.stroke();ctx.restore()}});
   rect(-9,-4,18,15,"#c79a3f");rect(-7,-2,14,11,"#e6bd5e");ctx.strokeStyle="#b9bcc6";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-5,6,Math.PI,0);ctx.stroke();rect(-1.5,1,3,6,"#4a3416");
  }
  if(p.boss){ // đầu lâu có sừng: dấu hiệu riêng của khu Boss
   ctx.save();ctx.translate(0,-ry-14);ctx.globalAlpha=open?1:.75;ctx.fillStyle="#b3202f";ctx.beginPath();ctx.moveTo(-8,-5);ctx.quadraticCurveTo(-20,-7,-19,-20);ctx.quadraticCurveTo(-12,-12,-4,-11);ctx.moveTo(8,-5);ctx.quadraticCurveTo(20,-7,19,-20);ctx.quadraticCurveTo(12,-12,4,-11);ctx.fill();
   ctx.fillStyle="#efe4d2";ctx.beginPath();ctx.arc(0,-3,10,0,Math.PI*2);ctx.fill();rect(-6,4,12,7,"#efe4d2");rect(-6,-6,5,6,"#1a0d12");rect(1,-6,5,6,"#1a0d12");if(open){rect(-4,-4,2,2,"#ff4a36");rect(3,-4,2,2,"#ff4a36")}rect(-1,1,2,3,"#1a0d12");[-4,-1,2].forEach(function(x){rect(x,7,1,4,"#1a0d12")});ctx.restore();
  }
  var fx=portalFx[p.to];
  if(fx>0){var e=1-fx/1.6;ctx.globalAlpha=1-e;ctx.strokeStyle="#fff3b8";ctx.lineWidth=6*(1-e)+1;ctx.beginPath();ctx.ellipse(0,0,rx+e*70,ry+e*80,0,0,Math.PI*2);ctx.stroke();for(i=0;i<12;i++){a=i*Math.PI/6;ctx.fillStyle=i%2?"#ffd766":"#c9ced8";ctx.fillRect(Math.cos(a)*(10+e*80)-2,Math.sin(a)*(10+e*70)+e*e*40-2,5,5)}ctx.globalAlpha=1}
  ctx.restore();
  ctx.save();ctx.textAlign="center";ctx.font="bold 11px GD Icon,Be Vietnam Pro,system-ui";ctx.lineWidth=3;ctx.strokeStyle="#14101a";ctx.fillStyle=!open?"#b9b6c2":p.boss?"#ff9a8a":"#d9f2ff";var ty=cy-ry-(p.boss?42:12),lx=Math.max(48,Math.min(map().width-48,p.x)),lb=(open?"":"🔒 ")+MAP_TEN[p.to].toUpperCase();
  if(open){ctx.strokeText(lb,lx,ty);ctx.fillText(lb,lx,ty)}else chuSan(lb,lx,ty,ctx.font,"#b9b6c2",["#14101a",3]);if(p.boss){ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.strokeText("KHU BOSS",lx,ty-12);ctx.fillText("KHU BOSS",lx,ty-12)}ctx.restore();
 });
}
function updatePortalFx(dt){(PORTALS[currentMap]||[]).forEach(function(p){if(portalFx[p.to]>0&&p.x>camera-40&&p.x<camera+W+40)portalFx[p.to]-=dt})}

var BM_BAN="Đang hộ tống hàng. Bấm RỜI ở phía trên để ra ngoài";
function changeMap(target){
 if(pb){showToast("Đang trong phó bản. Bấm RỜI ở phía trên để ra ngoài");return false}
 if(bmHt&&bmHt.xe){showToast(BM_BAN);return false}
 if(typeof target!=="number"||target<0||target>=maps.length)return false;
 if(!mapEnabled(target)){showToast("Bản đồ này đang tạm đóng");return false}
 if(!mapUnlocked(target)){showToast("🔒 "+MAP_TEN[target]+" còn khóa: "+missingText(target));return false}
 closeDialog();cancelRecall();playSfx("cong");
 var from=currentMap;currentMap=target;tg=null;if(hk)hk.lai=true;mnHat=[];if(mn)mn.lai=true;player.tuongHp=0;
 bossProjectiles=[];mobShots=[];skillEffects=[];particles=[];damageTexts=[];clearCurse();clearSkillRuntime();
 bossNoticeTimer=Math.min(bossNoticeTimer,.01);eliteAdds=[];pendingReinforcements=[];autoTarget=null;autoThinkTimer=0;autoNav={exit:0};
 clearMapLoot(target); // bản đồ đích được dựng lại từ đầu nên đồ rơi của phiên cũ bị dọn
 if(MAP_GATES[target])autoFarmTargetMap=target;else if(autoCombat)setAutoCombat(false);
 try{localStorage.setItem("tamquoc_current_map",String(currentMap))}catch(e){hlLog("ghi vị trí",e)}
 player.x=ARRIVE[from+">"+target]||(target===VILLAGE_MAP?VILLAGE_SPAWN:120);player.y=372;player.vx=player.vy=0;player.climbing=false;
 player.maxHp=maxHp();player.hp=player.maxHp;player.mp=maxMp();player.inv=Math.max(player.inv||0,1.2);camera=0;autoArea=areaAt(player.x);
 spawnMobs();bossTranhXa(); // ví dụ từ Quan Độ quay lại Hắc Phong Động
 capNhatKho();updateQuestUI();el("dungeonToggle").style.display=currentMap===1?"block":"none";
 updateAutoFarmZoneUI();showToast("Đã đến: "+map().name+(KHO[target]&&hacLongCount()<6?" · Quái rất mạnh, nên đủ bộ Hắc Long +12":""));return true;
}
function interact(){
 if(dialogOpen){closeDialog();return}
 var near=nearestNpc();if(near){openNpc(near);return}
 var p=nearestPortal();if(p){usePortal(p);return}
 showToast("Không có NPC hoặc cổng nào ở gần.");
}
function updateInteractHint(){
 var text="",n,p,nut=CAM_UNG?"NÓI · ":"E · ";
 if(player.dead||dialogOpen){}
 else if((n=nearestNpc())){var mkr=npcMark(n.id);text=nut+(npcCanGap(n.id)?n.name:mkr==="!"?"NHẬN NHIỆM VỤ":mkr==="?"?"BÁO CÁO NHIỆM VỤ":n.name)}
 else if(biaGan()&&!nearestPortal())text=biaChu(nut);
 else if((p=nearestPortal()))text=mapUnlocked(p.to)?nut+(p.boss?"Vào khu Boss ":"Đến ")+MAP_TEN[p.to]:nut+"🔒 Xem điều kiện mở "+MAP_TEN[p.to];
 uiSet("hint",text,function(){var h=el("interactHint");h.textContent=text;h.style.display=text?"block":"none"});
}

// ----- A7. BIẾN VỀ -----
var RECALL={cast:3,cd:30},recall={t:0,cd:0,hp:0,sh:0};
function bossFight(){return bossMapActive()&&!!boss&&!boss.dead&&(boss.hp<boss.max||Math.abs(boss.x+boss.w/2-player.x-player.w/2)<420)}
function recallBlock(){
 if(pb)return "Đang trong phó bản. Bấm RỜI ở phía trên để ra ngoài";
 if(bmHt)return BM_BAN;
 if(player.dead)return "Không thể biến về khi đã gục ngã";if(map().safe)return "Bạn đang ở "+VILLAGE_NAME;
 if(recall.cd>0)return "Biến Về hồi chiêu còn "+Math.ceil(recall.cd)+" giây";if(bossFight())return "Không thể biến về trong trận Boss";
 if(player.teleportLock>0||player.hitStun>0||player.skillCast||player.dash||player.dodgeTime>0||player.climbing||!player.ground||dialogOpen)return "Chưa thể biến về lúc này";
 return "";
}
function startRecall(){
 if(recall.t>0){cancelRecall("Đã hủy Biến Về");return false}
 var why=recallBlock();if(why){showToast(why);return false}
 recall.t=RECALL.cast;recall.hp=player.hp;recall.sh=tongKhien();player.vx=0;showToast("Đang niệm Biến Về · đứng yên "+RECALL.cast+" giây");playSfx("skill");return true;
}
function cancelRecall(msg){if(recall.t>0){recall.t=0;if(msg){showToast(msg);playSfx("hurt")}}}
function recallUpdate(dt){
 if(recall.cd>0)recall.cd=Math.max(0,recall.cd-dt);
 var label=recall.t>0?recall.t.toFixed(1)+"s":recall.cd>0?Math.ceil(recall.cd)+"s":"BIẾN VỀ";
 uiSet("recall",label,function(){["recallBtn","recallBtn2"].forEach(function(id){var b=el(id);if(b){b.textContent=label;b.classList.toggle("cooling",recall.cd>0)}})});
 if(!(recall.t>0))return;
 var sh=tongKhien(),hit=player.hp<recall.hp-.001||sh<recall.sh-.001&&(sh>0||player.shieldTimer>dt*3);
 if(player.dead||hit){cancelRecall("Bị tấn công · Biến Về bị hủy");return}
 if(bossFight()){cancelRecall("Trận Boss bắt đầu · Biến Về bị hủy");return}
 if(touchDir||keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight||player.atk>0||player.skillCast||player.dodgeTime>0||!player.ground){cancelRecall("Đã hủy Biến Về");return}
 recall.hp=player.hp;recall.sh=sh;recall.t-=dt;
 if(recall.t<=0){
  recall.t=0;recall.cd=RECALL.cd;if(autoCombat)setAutoCombat(false);
  if(changeMap(VILLAGE_MAP)){player.x=VILLAGE_SPAWN;saveCharacter();showToast("Đã về "+VILLAGE_NAME+" an toàn");vfx("ring",0,0,.7,{follow:true,color:"#8fdcff"})}
 }
}
function drawRecall(base){
 if(!(recall.t>0))return;
 var k=1-recall.t/RECALL.cast,x=player.x+player.w/2,y=base+(player.y+player.h-420),t=performance.now()/1000,i;
 ctx.save();var g=ctx.createLinearGradient(0,y-130,0,y);g.addColorStop(0,"rgba(130,215,255,0)");g.addColorStop(1,"rgba(130,215,255,"+(.2+.4*k)+")");ctx.fillStyle=g;ctx.fillRect(x-30,y-130,60,130);
 ctx.strokeStyle="#9fe2ff";ctx.lineWidth=2.5;for(i=0;i<2;i++){ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(x,y,34-i*9,8-i*2,0,t*3*(i?-1:1),t*3*(i?-1:1)+4.6);ctx.stroke()}
 for(i=0;i<12;i++){var q=(t*.9+i/12)%1;ctx.globalAlpha=Math.sin(q*Math.PI);ctx.fillStyle=i%3?"#bfeaff":"#ffe39a";ctx.fillRect(x+Math.cos(i*2.4+t*2)*28,y-q*110,3,3)}
 ctx.globalAlpha=1;rect(x-31,y-104,62,8,"#101a26");rect(x-30,y-103,60*k,6,"#7fd3ff");ctx.restore();
}
