/*HOI47_BAT_DAU*/
// ===== HỒI 4–7 (v6.32): tuyến chính Lv30–70 cho cả hai nhân vật. Chạy trước khối Tiểu Mỹ, sau dữ liệu nhiệm vụ gốc =====
var TM_TRANH={"1":"@@anh/TM_TRANH/1.webp@@","2":"@@anh/TM_TRANH/2.webp@@","3":"@@anh/TM_TRANH/3.webp@@","4":"@@anh/TM_TRANH/4.webp@@","5":"@@anh/TM_TRANH/5.webp@@","6":"@@anh/TM_TRANH/6.webp@@","lat":"@@anh/TM_TRANH/lat.webp@@"};
var TR_GOC=Object.assign({},TR_ANH),canhMo,CANH_TRUYEN={};
(function(){
// ----- 1. Dữ liệu nhiệm vụ. Trường mới: manh [bộ, số] · hoPhu "at"/"giap" · canhTr: mã cảnh truyện chiếu khi xong · goal kho: chỉ tính từ độ khó này -----
truyen.v=2;Object.assign(HOI,{4:"Mười vạn lá thư nhà",5:"Kinh thành cháy hai lần",6:"Sông đỏ, suối độc",7:"Người gọi tên"});DH_CHINH=7;
var LB="npc_luu_ba",TD="npc_qd_trinh_sat",HC="npc_xb_hoang_cai",TU="npc_tu_ung",HP="npc_hp_trinh_sat";
function m(o){return Object.assign({type:"main",tuNhan:true,tuTra:true},o)}
var MOI=[
 m({id:"duong_bac",hoi:4,name:"Đường xuống phía bắc",giver:HP,lv:31,share:1.2,gold:1500,stones:5,dat:35,
  desc:"Dọn lối ngầm trong Hắc Phong Động để tới Quan Độ.",
  moi:[[HP,"Con đường dưới bia thông ra tận phía bắc. Dọn hết giặc trong hầm là tới Quan Độ, nơi mười vạn quân đang đóng."]],
  loi:[[.2,HP,"Vách hầm có vết tay cào, vết nào cũng hướng xuống dưới. Không ai cào để thoát ra cả."],[.4,HP,"Ta nhặt được cái bát mẻ, trong còn cơm khô. Lính Quan Độ đi qua đây chưa lâu đâu."],[.6,"","Bạn nghe tiếng bước chân đều tăm tắp dưới nền đá. Dừng lại thì nó cũng dừng."],[.8,HP,"Thấy ánh sáng rồi! Mà gió đưa vào toàn mùi khét."]],
  xong:[[TD,"Người từ dưới đất chui lên mà còn thở, hiếm đấy. Ta là Triệu Dực. Sang Quan Độ đi, ta đang thiếu người gan."]],
  goals:[{k:"kill",map:2,who:["*"],n:2500,nhan:1,label:"Quái ở Hắc Phong Động"}]}),
 m({id:"thu_nha",hoi:4,name:"Thư không người nhận",giver:TD,cap:35,lv:37,share:1.2,gold:3000,stones:6,
  desc:"Gom thư nhà trong trại Viên để gửi trả về quê.",
  moi:[[TD,"Đốt lương thì thắng. Mười vạn người đói thì đi đâu, lệnh không ghi. Lính chúng bỏ lại nhiều thư nhà lắm. Gom giúp ta, ít ra còn gửi về được."]],
  loi:[[.5,TD,"“Mẹ ơi, tháng này con được ăn no.” Lá này viết từ hai năm trước rồi."]],
  xong:[["","Trong bọc thư có một lá đề tên bạn. Giấy đã ố vàng, nét chữ của ai đó rất quen."],[TD,"Trùng tên thôi mà, phải không? Loạn thế này thiếu gì người trùng tên."]],
  goals:[{k:"kill",map:3,who:["*"],n:800,nhan:1,label:"Viên Quân ở Quan Độ"},{k:"collect",map:3,who:["*"],chance:.06,n:20,nhan:1,label:"Thư Nhà (từ Viên Quân)"}]}),
 m({id:"dao_di_dau",hoi:4,name:"Họ đào đi đâu",giver:TD,cap:35,lv:38,share:1.2,gold:3000,stones:6,
  desc:"Bám theo Địa Đạo Binh xem đường hầm dẫn tới đâu.",
  moi:[[TD,"Hầm của chúng ta lấp đi, sáng ra lại có hầm mới. Mà không cái nào đào vào trại ta cả. Hạ bọn Địa Đạo Binh, lần theo xem sao."]],
  loi:[[.5,TD,"Hỏi thì tên nào cũng lắc đầu. Chúng không biết mình đào cho ai, chỉ biết không dừng tay được."]],
  xong:[[TD,"Ta vẽ lại hướng hầm rồi. Tất cả đều chạy về phía tây, về núi Ly Sơn. Ở đó chỉ có một thứ: lăng của Tần Thủy Hoàng."]],
  goals:[{k:"kill",map:3,who:["dia_dao"],n:120,nhan:1,label:"Địa Đạo Binh"}]}),
 m({id:"dh_do_uy",hoi:4,name:"Danh hiệu Đô Úy",giver:LB,cap:35,lv:39,share:1.5,gold:5000,stones:10,dat:40,manh:["thietve",25],
  desc:"Dẫn đội quân của Triệu Dực quét sạch Quan Độ.",
  moi:[[TD,"Ta xin được cho ngươi một đội quân. Ba mươi người thôi. Họ chỉ xin một điều: ngươi nhớ tên từng người."]],
  loi:[[.33,TD,"Lý Ngưu, Trần Đại, Vương Tiểu Nhị… Ngươi nhớ hết thật à? Họ vui lắm đấy."],[.66,TD,"Đêm qua mấy đứa nghe tiếng gọi từ dưới đất. Chúng đọc tên nhau cho tới sáng, thế là không đứa nào đi."]],
  xong:[[TD,"Đô Úy! Cả ba mươi người đều còn đây. Ngươi cầm lấy ít mảnh giáp của Nộ Diệm. Từ Ưng ở Bình An Thôn vừa gửi tin, chuyện ở Lạc Dương."]],
  goals:[{k:"dh",dh:3,map:3,n:1500,label:"Hạ quái ở Quan Độ"}]}),
 m({id:"tra_no",hoi:5,name:"Trả món nợ cũ",giver:TU,cap:40,lv:41,share:1,gold:4000,stones:10,
  desc:"Vào Lạc Dương, thắng phó bản Diệt Đổng Trác ba lần.",
  moi:[[TU,"Lạc Dương thành tro từ lâu rồi. Vậy sao đêm qua cả thành sáng đèn? Trên cổng thành có người cầm phương thiên họa kích. Thiếu hiệp biết đó là ai rồi."]],
  loi:[[.3,"lu_bo","Ta nhớ mặt ngươi. Ngươi đã ngã ở chính chỗ này. Sao còn đứng dậy được?"],[.6,"lu_bo","Thua ngươi cũng không sao. Lâu lắm rồi ta mới thấy mình đang sống."]],
  xong:[["","Lữ Bố ngã xuống. Lần này bạn là người đứng lại."],[TU,"Dân ở đây thề đã thấy cả hai người đó chết mấy năm trước. Chết rồi mà còn ngồi trong thành… thì ai đang ra lệnh cho họ?"]],
  goals:[{k:"phoban",ma:"dong_trac",n:3,label:"Thắng phó bản Diệt Đổng Trác"}]}),
 m({id:"linh_cua_ai",hoi:5,name:"Lính của ai",giver:TD,cap:40,lv:43,share:1.2,gold:4000,stones:8,dat:45,
  desc:"Hai phe đã rút quân mà chiến trường vẫn đầy người đánh nhau.",
  moi:[[TD,"Lệnh rút quân đến rồi, cả ta lẫn Viên Thiệu đều rút. Vậy đám đang đánh nhau ngoài kia là lính của ai?"]],
  loi:[[.2,TD,"Tên lính ta chém hôm qua, sáng nay lại đứng đúng chỗ cũ. Cùng một vết chém trên vai."],[.4,TD,"Chúng không còn phân biệt cờ nào với cờ nào. Gặp ai cũng đánh."],[.6,"","Một người lính buông giáo, hỏi bạn tên anh ta là gì. Bạn chưa kịp đáp thì anh ta đã nhặt giáo lên."],[.8,TD,"Ba mươi người của ngươi vẫn đủ. Họ bảo cứ gọi tên nhau là không sao."]],
  xong:[[TD,"Dẹp được chỗ này thì chỗ khác đứng dậy. Chừng nào còn tiếng gọi dưới đất, trận này chưa xong đâu."]],
  goals:[{k:"kill",map:3,who:["*"],n:2500,nhan:1,label:"Quân ở Quan Độ"}]}),
 m({id:"phi_tuong",hoi:5,name:"Phi tướng xin một việc",giver:TU,cap:45,lv:45,share:1.2,gold:4000,stones:12,
  desc:"Thắng phó bản Diệt Đổng Trác ở độ Khó.",
  moi:[[TU,"Lữ Bố lại lên cổng thành, lần này không cho ai vào. Có người nghe hắn đứng một mình lẩm bẩm mãi một cái tên. Thiếu hiệp vào độ Khó hỏi hắn xem."]],
  xong:[["lu_bo","Ta quên tên cha, quên tên mình, quên cả con ngựa đỏ. Chỉ còn nhớ hai chữ: Điêu Thuyền. Ngươi gặp nàng thì nói giúp, ta chưa quên."],["","Bạn gật đầu. Lần đầu tiên, Phi Tướng hạ kích xuống trước."]],
  goals:[{k:"phoban",ma:"dong_trac",kho:1,n:1,label:"Thắng Diệt Đổng Trác, độ Khó"}]}),
 m({id:"vanh_dai",hoi:5,name:"Vành đai Quan Độ",giver:TD,cap:45,lv:46,share:1.2,gold:5000,stones:8,hoPhu:"at",
  desc:"Giữ vành đai cho Từ Ưng lục tìm trong ấn của Đổng Trác.",
  moi:[[TD,"Từ Ưng lấy được cái ấn của Đổng Trác, cầm nặng tay lắm. Hắn cần thời gian cạy ra. Ngươi giữ vành đai giúp hắn."]],
  loi:[[.2,TU,"Ấn này đúc hai lớp. Kẻ nào giấu đồ trong này không muốn ai biết đâu."],[.4,TD,"Ấn vừa rời khỏi thành là chúng kéo tới đông gấp đôi. Chúng muốn lấy lại nó."],[.6,TU,"Cạy được một góc rồi. Bên trong có ánh đồng xanh."],[.8,TU,"Có vuốt, có đuôi… Là nửa con hổ!"]],
  xong:[[TU,"Hổ Phù nửa Ất. Đổng Trác chỉ là kẻ giữ hộ. Nửa còn lại nằm trong tay người đang gọi quân. Thiếu hiệp cầm lấy, đừng để ai thấy."]],
  goals:[{k:"kill",map:3,who:["*"],n:2500,nhan:1,label:"Quân ở Quan Độ"}]}),
 m({id:"dh_tuong_quan",hoi:5,name:"Danh hiệu Tướng Quân",giver:LB,cap:45,lv:48,share:1.5,gold:8000,stones:15,dat:50,
  desc:"Hạ Nộ Diệm Chiến Tướng ba lần nữa cho lửa Quan Độ tắt hẳn.",
  moi:[[TD,"Nộ Diệm lại cháy lên rồi. Lần trước hắn ngã xuống mà mừng. Giúp hắn nghỉ hẳn đi."]],
  loi:[[.33,"no_diem","Lại phải dậy. Ta mệt lắm rồi."],[.66,"no_diem","Tên ta… ngươi có biết tên ta không? Đừng gọi ta là Nộ Diệm nữa."]],
  xong:[["no_diem","Nhan Lương. Đúng rồi, ta là Nhan Lương. Cảm ơn ngươi."],[TD,"Ba quân đang hô tên ngươi đấy, Tướng Quân! Lão Hoàng Cái ở Xích Bích xin người, còn Từ Ưng đang chờ ngươi ở thôn."]],
  goals:[{k:"dh",dh:4,map:3,n:3,label:"Hạ Nộ Diệm Chiến Tướng"}]}),
 m({id:"bia_tay_thanh",hoi:5,name:"Tấm bia phía tây thành",giver:TU,tuTra:false,auto:true,cap:50,lv:50,share:.5,gold:2000,canhTr:"bia",
  desc:"Xem bản dập tấm bia Từ Ưng mang về từ Lạc Dương.",
  moi:[[TU,"Thiếu hiệp về thôn một chuyến đi. Ta dập được một tấm bia ở phía tây thành Lạc Dương. Thiếu hiệp nên tự xem."]],
  done:"Bia ghi tên người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành. Ta dò từ trên xuống. Tới dòng cuối thì ta không đọc to được.",
  goals:[{k:"talk",npc:TU,map:VILLAGE_MAP,n:1,label:"Gặp Từ Ưng xem bản dập bia"}]}),
 m({id:"ky_lan_khoc",hoi:6,name:"Kỳ Lân khóc",giver:"npc_hoa_nuong",cap:50,lv:50,share:1,gold:6000,stones:12,
  desc:"Thắng phó bản Vạn Độc Cốc ba lần để giải độc cho Kỳ Lân.",
  moi:[["npc_hoa_nuong","Người hái thuốc bảo đêm nào cũng nghe tiếng khóc trong Vạn Độc Cốc. Không phải tiếng người. Con vật ấy trúng độc nặng lắm. Thiếu hiệp giúp nó với."]],
  loi:[[.3,"ky_lan_doc","…Grừ…"],[.6,"","Nước mắt Kỳ Lân rơi xuống đất, chỗ ấy mọc lên một cọng cỏ xanh."]],
  xong:[["","Kỳ Lân đứng dậy, bộ lông đã sạch màu độc. Nó bước tới, cúi đầu trước bạn thật lâu."],["npc_hoa_nuong","Nó cúi đầu à? Sách thuốc cũ có chép, Kỳ Lân chỉ cúi đầu trước… Thôi, chắc nó biết ơn thiếu hiệp đấy."]],
  goals:[{k:"phoban",ma:"doc_ky_lan",n:3,label:"Thắng phó bản Vạn Độc Cốc"}]}),
 m({id:"thuyen_khong_lai",hoi:6,name:"Thuyền không người lái",giver:HC,cap:50,lv:53,share:1.2,gold:8000,stones:10,dat:55,
  desc:"Chặn đoàn thuyền chở người chết đang đi ngược sông.",
  moi:[[HC,"Đánh giặc sống thì lão biết cách. Còn giặc chết trôi ngược dòng, lão chưa thấy bao giờ. Thuyền không ai chèo mà cứ đi. Chặn chúng giúp lão!"]],
  loi:[[.25,HC,"Lão leo lên một chiếc rồi. Lính ngồi ngay ngắn hai hàng, mắt nhắm cả."],[.5,HC,"Có đứa mặc áo quân ta. Thằng Tứ, hôm qua còn uống rượu với lão."],[.75,"","Một mái chèo trôi tới chân bạn. Trên cán khắc một cái tên, nét còn mới."]],
  xong:[[HC,"Chặn được một nửa thôi. Nửa kia đi về hướng tây cả. Mà hướng tây thì sông nào chảy tới?"]],
  goals:[{k:"kill",map:10,who:["*"],n:2000,nhan:1,label:"Quái ở Xích Bích"}]}),
 m({id:"nuoc_ve_lang",hoi:6,name:"Nước chảy về lăng",giver:"npc_hoa_nuong",cap:55,lv:56,share:1.2,gold:8000,stones:14,
  desc:"Lấy mẫu nước độc: thắng Vạn Độc Cốc ở độ Khó.",
  moi:[["npc_hoa_nuong","Độc trong cốc không phải từ cây cỏ. Ta cần nước ở tận đầu nguồn, chỗ sâu nhất. Độ Khó mới xuống tới đó được, thiếu hiệp cẩn thận."]],
  xong:[["npc_hoa_nuong","Nước này nặng tay, lăn tròn như hạt ngọc. Là thủy ngân. Sách cổ chép trong lăng Tần có sông bằng thủy ngân. Vậy là lăng đã nứt rồi."]],
  goals:[{k:"phoban",ma:"doc_ky_lan",kho:1,n:1,label:"Thắng Vạn Độc Cốc, độ Khó"}]}),
 m({id:"van_nguoi",hoi:6,name:"Vạn người không về",giver:HC,cap:55,lv:57,share:1.2,gold:9000,stones:10,
  desc:"Giữ mặt sông để ghi lại tên từng con thuyền chìm.",
  moi:[[HC,"Đô đốc Chu Du sai người chép tên các thuyền chìm, thuyền nào chở ai. Chép xong thì tiếng gọi không lôi họ đi được nữa. Ngươi giữ mặt sông cho họ chép."]],
  loi:[[.2,"chu_du","Thuyền Phi Vân, bốn mươi hai người. Đọc to lên, để họ còn nghe thấy."],[.4,HC,"Chép tới đâu, thuyền trôi chậm lại tới đó. Có tác dụng thật!"],[.6,"chu_du","Ta gảy một khúc cho họ. Cả đời ta sợ nhất là đàn sai một nốt, hôm nay thì không."],[.8,HC,"Còn hai trang nữa. Tay lão run quá, để cậu Chu Du chép nốt."]],
  xong:[["chu_du","Đủ cả rồi. Một vạn ba nghìn cái tên. Trận này sử sách ghi ai thắng cũng được, sổ này thì ghi họ."]],
  goals:[{k:"kill",map:10,who:["*"],n:2500,nhan:1,label:"Quái ở Xích Bích"}]}),
 m({id:"dh_dai_tuong",hoi:6,name:"Danh hiệu Đại Tướng",giver:LB,cap:55,lv:59,share:1.5,gold:12000,stones:20,dat:60,manh:["chutuoc",25],
  desc:"Hạ Xích Bích Hỏa Hầu Sái Mạo năm lần.",
  moi:[[HC,"Soái thuyền của Sái Mạo cháy rồi mà vẫn nổi. Chừng nào hắn còn đứng đó, thuyền ma còn có người dẫn đường. Hạ hắn cho tới khi thuyền chìm."]],
  loi:[[.2,"hoa_hau","Ta hàng nhà nào cũng chết. Chỉ có Người dưới lăng là không đuổi ta đi."],[.6,"hoa_hau","Ngươi còn đánh hộ ai? Chủ của ngươi còn chẳng biết ngươi là gì."]],
  xong:[["hoa_hau","Đi đâu cho xa. Người giữ cửa lăng nuôi ngươi đấy."],["","Người giữ cửa lăng. Bạn nhớ tới một ông lão đêm nào cũng thắp đèn."],[HC,"Đại Tướng, cửa Tần Lăng mở rồi! Nhưng ngươi về thôn trước đi. Lão thấy mặt ngươi trắng bệch."]],
  goals:[{k:"dh",dh:5,map:10,n:5,label:"Hạ Xích Bích Hỏa Hầu"}]}),
 m({id:"loi_luu_ba",hoi:7,name:"Lời Lưu Bá",giver:LB,tuTra:false,auto:true,cap:60,lv:60,share:.5,gold:3000,canhTr:"lat",
  desc:"Về Bình An Thôn hỏi Lưu Bá sự thật.",
  done:"Sái Mạo nói với thiếu hiệp rồi à. Ngồi xuống đây. Lão biết sớm muộn gì cũng phải kể.",
  goals:[{k:"talk",npc:LB,map:VILLAGE_MAP,n:1,label:"Nói chuyện với Lưu Bá"}]}),
 m({id:"cua_lang",hoi:7,name:"Cửa lăng mở",giver:LB,cap:60,lv:60,share:1,gold:10000,stones:15,
  desc:"Thắng phó bản Tần Lăng ba lần.",
  moi:[[LB,"Cửa lăng nằm sau miếu. Lão giữ nó cả đời, giờ giao chìa cho thiếu hiệp. Vào đó đừng trả lời khi có ai gọi mình là lính."]],
  loi:[[.3,"thong_soai","Kẻ trốn quân. Ta đợi ngươi lâu rồi. Khoan… Ngươi còn tên?"],[.6,"thong_soai","Ta chỉ huy tám nghìn quân, mà không biết tên một ai. Cả tên ta cũng không."]],
  xong:[["thong_soai","Xin ngươi. Nếu tìm thấy ở đâu một cái tên viết chữ Tần, hỏi xem có phải của ta không."],[LB,"Hắn quỳ thật à? Bốn trăm năm rồi, hắn mới xin ai điều gì."]],
  goals:[{k:"phoban",ma:"tan_lang",n:3,label:"Thắng phó bản Tần Lăng"}]}),
 m({id:"giu_den",hoi:7,name:"Bình An không còn bình an",giver:LB,cap:60,lv:61,share:1.2,gold:10000,stones:12,
  desc:"Giữ ngọn đèn của thôn qua năm đợt quân lăng. Mỗi lần bạn gục, đèn yếu đi.",
  moi:[[LB,"Chúng tìm ra ngọn đèn rồi. Đêm nay chúng sẽ tới dập nó. Đèn tắt thì thiếu hiệp cũng… Thôi, chuẩn bị xong thì gặp lão."]],
  ask:"Trần Phong mài xong kiếm, Mã Thiết vác búa, Lục An lên dây cung cả rồi. Cả thôn đứng cùng thiếu hiệp. Năm đợt, đừng để đèn tắt. Sẵn sàng chưa?",
  xong:[["npc_tran_phong","Giữ được rồi! Ba mươi năm nay ta chưa đánh trận nào đáng như trận này."],["mun","Mun cũng cào được một tên! Cào vào ủng thôi, nhưng mà cào rồi."],[LB,"Đèn còn. Lửa nhỏ hơn trước, mà vẫn còn. Đi thôi, phải cắt từ gốc."]],
  goals:[{k:"canh",canh:"den",n:1,label:"Giữ ngọn đèn qua 5 đợt giặc"}]}),
 m({id:"lua_cu",hoi:7,name:"Lửa cũ chưa nguội",giver:TD,cap:60,lv:62,share:1.2,gold:12000,stones:15,
  desc:"Tiễn những người lính Quan Độ. Chọn độ khó ở cổng Quan Độ.",
  moi:[[TD,"Quan Độ lại có lửa. Lần này ngươi không tới để đánh. Ngươi tới để tiễn họ về, từng người một. Bắt đầu từ Nhan Lương, độ Khó."]],
  loi:[[.33,TD,"Ta đọc tên trong bọc thư nhà, ngươi hạ người nào thì ta gạch người ấy. Gạch xong thấy nhẹ cả tay."],[.66,"","Một người lính cầm lá thư bạn gửi trả, đọc tới dòng cuối thì tan thành tro ấm."]],
  xong:[[TD,"Hết bọc thư rồi. Mười vạn lá, không thiếu lá nào. Đêm nay Quan Độ im thật."]],
  goals:[{k:"boss",map:3,kho:1,name:"NỘ DIỆM CHIẾN TƯỚNG",n:1,label:"Hạ Nộ Diệm Chiến Tướng, độ Khó trở lên"},{k:"kill",map:3,kho:2,who:["*"],n:3000,nhan:1,label:"Quái ở Quan Độ, độ Ác Mộng"}]}),
 m({id:"song_ngung",hoi:7,name:"Dòng sông ngừng chảy ngược",giver:HC,cap:60,lv:63,share:1.3,gold:12000,stones:15,dat:65,
  desc:"Hạ Xích Bích Hỏa Hầu năm lần để cắt đường thuyền ma về lăng.",
  moi:[[HC,"Lão với cậu Chu Du chặn cửa sông rồi. Thuyền ma dồn hết về chỗ Sái Mạo. Ngươi lo hắn, bọn ta lo thuyền."]],
  loi:[[.4,"chu_du","Gió đổi chiều rồi. Lần này không cần ai lập đàn cầu gió."],[.8,HC,"Nước đứng yên! Lão đi sông cả đời, chưa bao giờ thấy nước đứng yên mà mừng thế này."]],
  xong:[["hoa_hau","Ta… không phải chèo nữa à? Được. Vậy ta ngủ đây."],[HC,"Sông chảy xuôi rồi! Uống với lão một chén đã, rồi đi đâu hẵng đi."]],
  goals:[{k:"boss",map:10,name:"XÍCH BÍCH HỎA HẦU",n:5,label:"Hạ Xích Bích Hỏa Hầu"}]}),
 m({id:"tien_nguoi",hoi:7,name:"Tiễn người Xích Bích",giver:HC,cap:65,lv:66,share:1.3,gold:15000,stones:15,hoPhu:"giap",
  desc:"Tiễn những người còn kẹt trên sông, độ Khó.",
  moi:[[HC,"Còn mấy nghìn người mắc lại trên sông, không biết đường về. Sổ tên đây. Vào độ Khó, ngươi tiễn, lão đọc."]],
  loi:[[.143,HC,"Thuyền Phi Vân. Đủ bốn mươi hai người. Về nhé."],[.286,HC,"Thằng Tứ đây rồi. Nợ lão hai chén rượu, thôi lão xóa cho."],[.429,"chu_du","Có người xin nghe lại khúc hôm trước. Ta đàn đây."],[.571,"","Mặt sông lên đèn. Mỗi ngọn là một người vừa nhớ ra tên mình."],[.714,HC,"Trang cuối rồi. Ngươi còn trụ được không?"],[.857,"thong_soai","Ta nghe thấy tên mình. Ở dưới đáy sông này có vật của ta."]],
  xong:[["","Nước rút, để lộ một bộ giáp Tần. Trong lòng bàn tay nó là nửa con hổ đồng: Hổ Phù nửa Giáp."],[HC,"Hai nửa đủ cả rồi. Mang tới Mã Thiết đi. Đồng ấy lửa thường không nung nổi đâu."]],
  goals:[{k:"kill",map:10,kho:1,who:["*"],n:3500,nhan:1,label:"Quái ở Xích Bích, độ Khó trở lên"}]}),
 m({id:"hai_nua",hoi:7,name:"Hai nửa Hổ Phù",giver:"npc_ma_thiet",tuTra:true,cap:65,lv:67,share:1,gold:10000,stones:15,
  desc:"Mang hai nửa Hổ Phù tới Mã Thiết và quyết định số phận của nó.",
  moi:[["npc_ma_thiet","Ta nhóm lò sẵn rồi. Hai nửa hổ đồng, ghép lại thì gọi được cả đạo quân, đập ra thì chẳng gọi được ai. Ghé lò rồi ngươi quyết."]],
  goals:[{k:"chon",map:VILLAGE_MAP,npc:"npc_ma_thiet",n:1,label:"Tới lò rèn, quyết định số phận Hổ Phù"}]}),
 m({id:"dh_kiem_thanh",hoi:7,name:"Danh hiệu Kiếm Thánh",giver:LB,cap:65,lv:68,share:1.5,gold:20000,stones:30,dat:70,
  desc:"Thắng phó bản Tần Lăng ở độ Khó ba lần.",
  moi:[[LB,"Còn một người cuối cùng chưa chịu ngủ. Hắn dậy bao nhiêu lần, thiếu hiệp đọc bấy nhiêu cái tên. Mỗi cái tên tắt một ngọn đèn trong lăng."]],
  loi:[[.33,"thuy_hoang","Trẫm gọi thì phải tới! Tên ngươi là gì mà dám không tới?"],[.66,"thuy_hoang","Đọc nữa đi… Trẫm cũng từng có người gọi trẫm là Chính nhi."]],
  xong:[["","Bạn đọc cái tên cuối cùng: Doanh Chính. Ngọn đèn cuối trong lăng tắt."],["thuy_hoang","…Mẹ gọi. Trẫm về."],[LB,"Kiếm Thánh. Thiên hạ gọi thiếu hiệp như thế đấy. Về thôn đi, lão có chuyện muốn cho xem."]],
  goals:[{k:"dh",dh:6,n:3,label:"Thắng Tần Lăng, độ Khó trở lên"}]}),
 m({id:"binh_an",hoi:7,name:"Bình An",giver:LB,tuTra:false,auto:true,cap:65,lv:70,share:1,gold:20000,stones:20,canhTr:"ket",
  desc:"Về gặp Lưu Bá.",
  done:"Thiếu hiệp về đúng lúc lắm. Đèn sắp cạn dầu rồi. Lão không châm thêm nữa. Lại đây ngồi với lão.",
  goals:[{k:"talk",npc:LB,map:VILLAGE_MAP,n:1,label:"Về gặp Lưu Bá"}]})
];
QUESTS.push.apply(QUESTS,MOI);MOI.forEach(function(q){questById[q.id]=q});
// Sáu nhiệm vụ cũ vào hồi: số nhiều hơn, thêm chuyện, việc cần làm như cũ
function cu(id,o){Object.assign(questById[id],o)}
var Q=questById;
cu("do_tham",{hoi:4,tuNhan:true,moi:[[TD,"Ta cần biết lương thảo giấu ở đâu. Hạ bớt lính Viên Quân mở đường, rồi leo lên tầng hai tháp canh phía đông mà quan sát."]],done:"Khói bếp dồn cả về Ô Sào. Lương của mười vạn quân nằm đó! Mà ngươi có đếm lính không? Ban ngày ta đếm hai vạn, ban đêm đếm lại thành ba."});
Q.do_tham.goals[0].n=300;Q.do_tham.goals[0].nhan=1;
cu("o_sao",{hoi:4,tuNhan:true,moi:[[TD,"Đốt được lương là phá được trận. Hạ Khiên Binh canh giữ rồi châm lửa cả hai kho lương phía đông."]],done:"Ô Sào cháy rồi! Thắng rồi đấy. Vậy mà cả đêm ta không ngủ được, tiếng khóc trong trại chúng kéo dài tới sáng."});
Q.o_sao.goals[0].n=60;Q.o_sao.goals[0].nhan=1;
cu("no_diem",{hoi:5,tuNhan:true,moi:[[TD,"Mất lương, chủ tướng của chúng nổi giận rồi! Hắn gọi mưa tên lửa, thấy vùng đỏ dưới đất thì rời ra ngay. Hạ hắn đi!"]],done:"Lửa tắt rồi. Ngươi nghe hắn nói gì lúc ngã không? “Cuối cùng cũng được nghỉ.” Ta đánh trận bao năm, chưa thấy ai chết mà mừng như thế."});
cu("kho_nhuc_ke",{hoi:6,tuNhan:true,moi:[[HC,"Lão chịu đòn trước ba quân để Tào Tháo tin lão hàng thật. Giờ cần người đánh thốc vào thủy trại cho giống loạn. Giúp lão!"]]});Q.kho_nhuc_ke.goals[0].n=300;Q.kho_nhuc_ke.goals[0].nhan=1;
cu("chat_xich",{hoi:6,tuNhan:true,moi:[[HC,"Gió nổi là thuyền cháy. Lúc ấy chém đứt cột xích cạnh thuyền cháy, đừng để lửa lan sang bến của ta. Năm lần là đủ."]],loi:[[.6,"","Bạn nhìn xuống nước. Hàng nghìn bàn tay đang bám lấy đáy thuyền."]],done:"Tay kiếm khá lắm! Quân ta lên thuyền an toàn cả. Bàn tay dưới nước à? Lão cũng thấy. Lão tưởng mình già mắt kém."});
cu("dong_phong",{hoi:6,tuNhan:true,moi:[[HC,"Gió đông nổi rồi! Sái Mạo giữ soái thuyền ở cuối trận. Hắn quét xích thì nhảy lên, gọi hỏa thuyền thì rời vùng đỏ. Đi đi, lão châm lửa sau lưng ngươi."]],done:"Xích Bích đỏ rực cả trời! Thắng rồi. Khoan… ngươi nhìn dòng nước kìa. Sông đang chảy ngược."});
[["du_hiep",0],["nghia_si",1],["kiem_khach",2]].forEach(function(x){Q[x[0]].goals[0].map=x[1]}); // để nút ĐẾN NƠI đưa tới đúng bản đồ
CHINH.length=0;
"khoi_hanh luyen_vo don_duong the_tre giu_cong du_hiep son_tac lenh_bai khong_mau xe_thuoc a_tu nghia_si dep_khan_vang loi_bia hang_o troi_vang giap_rong kiem_khach duong_bac do_tham o_sao thu_nha dao_di_dau dh_do_uy tra_no no_diem linh_cua_ai phi_tuong vanh_dai dh_tuong_quan bia_tay_thanh ky_lan_khoc kho_nhuc_ke chat_xich dong_phong thuyen_khong_lai nuoc_ve_lang van_nguoi dh_dai_tuong loi_luu_ba cua_lang giu_den lua_cu song_ngung tien_nguoi hai_nua dh_kiem_thanh binh_an".split(" ").forEach(function(id){CHINH.push(Q[id])});

// ----- 2. Danh hiệu Lv40, 60, 70 đổi đề. Ai đang làm dở từ bản cũ giữ đề cũ: danhHieu.cu2 là số của mốc đó -----
var CU={3:Object.assign({},DANH_HIEU[3]),5:Object.assign({},DANH_HIEU[5]),6:Object.assign({},DANH_HIEU[6])};
DANH_HIEU[3].n=1500;Object.assign(DANH_HIEU[5],{boss:10,n:5});delete DANH_HIEU[6].boss;Object.assign(DANH_HIEU[6],{phoban:"tan_lang",kho:1,n:3});
var _moc=dhMoc;dhMoc=function(i){
 if(danhHieu.cu2===i+1&&CU[i]){var o=Object.assign({},CU[i]);if(i===6&&danhHieu.cu)o.boss=3;if(o.quai!==undefined)o.n*=matDo;return o}
 return _moc(i)};
var _viec=dhViec;dhViec=function(x){return x.phoban?"Thắng "+PB_DS[x.phoban].ten+" độ "+PB_KHO[x.kho].ten+" "+x.n+" lần":_viec(x)};
var _docDh=docDanhHieu;docDanhHieu=function(d){_docDh(d);var v=d&&d.danhHieu,t=d&&d.truyen;
 if(danhHieu.nhan>=4&&(v&&v.cu2===danhHieu.nhan||!(t&&t.v>=2))&&CU[danhHieu.nhan-1])danhHieu.cu2=danhHieu.nhan};
var _dhnd=questOnPhoBan;questOnPhoBan=function(ma,kho){
 _dhnd(ma,kho);if(!danhHieu.nhan)return;var x=dhMoc(danhHieu.nhan-1);if(x.phoban!==ma||kho<x.kho)return;
 questUiDirty=true;if(++danhHieu.dem<x.n)return;
 danhHieu.mo=danhHieu.nhan;danhHieu.nhan=0;danhHieu.dem=0;refreshVitals();updateCharacterUI();saveCharacter();dhMung(x)};

// ----- 3. Luật tính: độ khó trong mục tiêu, thưởng thêm, tự nhận -----
var _gm=goalMatches;goalMatches=function(g,q){return _gm(g,q)&&(!g.kho||khoMuc(currentMap)>=g.kho)};
var _qb=questOnBoss;questOnBoss=function(b){ // tạm giấu mục tiêu chưa đúng độ khó
 var an=[];QUESTS.forEach(function(q){q.goals.forEach(function(g){if(g.k==="boss"&&g.kho&&khoMuc(currentMap)<g.kho){an.push(g);g.k="boss_an"}})});
 try{_qb(b)}finally{an.forEach(function(g){g.k="boss"})}};
var _rt=rewardText;rewardText=function(q){var s=_rt(q);if(q.manh)s+=" · "+q.manh[1]+" "+manhTen(q.manh[0]);if(q.hoPhu)s+=" · Mảnh Hổ Phù ("+(q.hoPhu==="at"?"Ất":"Giáp")+")"+(phoBan.hoPhu[q.hoPhu]>0&&questStatus(q.id)!=="done"?" (đã có)":"");return s};
function manhTen(b){return b==="thietve"?"Mảnh Nộ Diệm":"Mảnh Hỏa Hầu"}
var _fq=finishQuest;finishQuest=function(id){
 var q=questById[id],s=questState[id];if(q&&s&&s.s==="ready"){if(q.manh)phoBan.manhBo[q.manh[0]]=(phoBan.manhBo[q.manh[0]]||0)+q.manh[1];if(q.hoPhu)phoBan.hoPhu[q.hoPhu]=Math.max(1,phoBan.hoPhu[q.hoPhu]||0)}
 var ok=_fq(id);if(ok){if(q.manh||q.hoPhu)saveCharacter();if(q.canhTr)canhMo(q.canhTr)}
 return ok};
var _nhip=truyenNhip;truyenNhip=function(){
 var q=!pb&&!bmHt&&!player.dead&&chinhNay();
 if(q&&q.hoi>3&&truyen.hoi!==q.hoi&&q===CHINH.filter(function(x){return x.hoi===q.hoi})[0]&&(q.hoi>4||mapUnlocked(2))){truyen.hoi=q.hoi;trHang.push({hoi:q.hoi})}
 _nhip()};

// ----- 4. Save cũ: có danh hiệu của hồi nào thì hồi đó coi như xong; mốc cấp đã vượt thì khỏi cày lại -----
function boQua47(cap){for(var h=4;h<=7;h++)CHINH.forEach(function(q){if(q.hoi!==h||questStatus(q.id)==="done")return;
 if(danhHieu.mo>=h||cap&&!q.goals[0].dh&&q.goals[0].k==="kill"&&q.dat&&character.level>=q.dat)truyenXong(q.id)})}
var _bq=truyenBoQua;truyenBoQua=function(){_bq();boQua47(true)}; // cả lệnh /danhhieu
var _docT=docTruyen;docTruyen=function(d){_docT(d);var t=d&&d.truyen;if(t&&(t.hoPhu==="be"||t.hoPhu==="giu"))truyen.hoPhu=t.hoPhu;if(t&&Number.isInteger(t.hoi))truyen.hoi=t.hoi;truyen.v=2;if(d&&!(t&&t.v>=2))boQua47(true)};

// ----- 5. Người nói mới trong bong bóng -----
var TEN={lu_bo:"Lữ Bố",dong_trac:"Đổng Trác",ky_lan_doc:"Kỳ Lân",thong_soai:"Tượng Binh Thống Soái",thuy_hoang:"Tần Thủy Hoàng",no_diem:"Nộ Diệm Chiến Tướng",hoa_hau:"Hỏa Hầu Sái Mạo",chu_du:"Chu Du"};
["lu_bo","dong_trac","ky_lan_doc","thong_soai","thuy_hoang"].forEach(function(k){var o=PB_ANH[k];if(o)NPC_ANH[k]={img:o.img,m:o.m.idle}});
var _ten=truyenTen;truyenTen=function(ai){return TEN[ai]||_ten(ai)};

// ----- 6. Giữ ngọn đèn: 5 đợt, gục thì đèn yếu đi, ba người trong thôn cùng đánh -----
var BAN=[["npc_tran_phong",-120,1],["npc_ma_thiet",112,-1],["npc_luc_an",-190,1]];
CANH_NV.den={map:0,x:620,so:5,dot:[6,7,8,9,10],moc:[620,620,620,620,620],dich:626,bao:"Giữ ngọn đèn! Quân lăng tới từ hai phía",ten:"🏮",vat:"Ngọn đèn",dem:1,ve:veDen,song:1};
var _ht=bmHoTongTick;bmHoTongTick=function(dt){
 var h=bmHt;if(h&&h.C&&h.C.song){
  if(player.dead){player.dead=false;player.hp=Math.round(maxHp()*.6);player.inv=2.5;player.hitStun=0;keys={};updateHpUI();h.xe.hp-=20;h.xe.rung=.4;if(h.xe.hp>0)BMG.bao("Bạn gục xuống. Lưu Bá gọi tên bạn, ngọn đèn yếu đi một phần")}
  h.ban=(h.ban||1.4)-dt;if(h.ban<=0&&h.pha==="danh"){h.ban=1.5;BAN.forEach(function(b){
   var bx=h.xe.x+b[1],t=mobs.filter(function(q){return q.bmCuop&&q.hp>0&&!(q.spawnT>0)&&Math.abs(q.x+q.w/2-bx)<(b[0]==="npc_luc_an"?420:120)}).sort(function(p,q){return Math.abs(p.x-bx)-Math.abs(q.x-bx)})[0];
   if(!t)return;b[3]=.3;var s=Math.round(t.max*(t.bmTL?.03:.12));t.hp-=s;t.hitFlash=.12;floatDamage(t.x+t.w/2,t.y-6,String(s),"#ffe0a0");if(t.hp<=0&&!t.killCredited){t.hp=0;handleMobKill(t)}})}
  BAN.forEach(function(b){if(b[3]>0)b[3]-=dt})}
 return _ht(dt)};
var _cap=BM_CAP_CUOP;BM_CAP_CUOP=function(q){_cap(q);if(bmHt&&bmHt.C&&bmHt.C.song)q.hp=q.max=Math.round(q.max*2.6)}; // quân lăng dày giáp hơn cướp đường
function veDen(h,base){
 var x=h.xe,p=Math.max(.12,x.hp/100),n=performance.now();ctx.fillStyle="#0b1238a6";ctx.fillRect(camera-60,-H,W+120,H*3);
 BAN.forEach(function(b){mdNpc(ctx,b[0],x.x+b[1]+(b[3]>0?b[2]*10*Math.sin(b[3]*10):0),base+2,96,b[2]);
  if(b[3]>0){ctx.save();ctx.globalAlpha=b[3]/.3;ctx.strokeStyle="#ffeab0";ctx.lineWidth=4;ctx.beginPath();ctx.arc(x.x+b[1]+b[2]*26,base-46,34,b[2]>0?-1.2:Math.PI-1.2,b[2]>0?1:Math.PI+1);ctx.stroke();ctx.restore()}});
 ctx.save();ctx.translate(x.x+(x.rung>0?Math.sin(x.rung*90)*2.5:0),base);
 var r=(150+8*Math.sin(n/160))*(.45+.55*p),g=ctx.createRadialGradient(0,-88,4,0,-88,r);g.addColorStop(0,"rgba(255,214,130,"+(.35+.5*p)+")");g.addColorStop(1,"rgba(255,150,50,0)");ctx.fillStyle=g;ctx.fillRect(-r,-88-r,r*2,r*2);
 ctx.lineWidth=2;ctx.lineJoin="round";ctx.strokeStyle="#221a1c";
 function o(c,a,b,w,q,k){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(a,b,w,q,k||2);ctx.fill();ctx.stroke()}
 o("#6c6872",-30,-10,60,10);o("#7d7985",-20,-20,40,10);o("#6c6872",-9,-66,18,46);o("#7d7985",-24,-74,48,9);o("#5a5660",-19,-108,38,34);
 ctx.fillStyle="#2a1712";ctx.fillRect(-13,-104,26,27);ctx.fillStyle="#ff9d3a";ctx.beginPath();ctx.ellipse(0,-86,4+5*p,(7+9*p)*(1+.08*Math.sin(n/90)),0,0,7);ctx.fill();ctx.fillStyle="#fff0b8";ctx.beginPath();ctx.ellipse(0,-83,2+2.5*p,3+5*p,0,0,7);ctx.fill();
 ctx.fillStyle="#7d7985";ctx.beginPath();ctx.moveTo(-34,-106);ctx.lineTo(0,-128);ctx.lineTo(34,-106);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 ctx.fillStyle="#3a1713";ctx.fillRect(x.x-36,base-146,72,7);ctx.fillStyle=x.hp>=60?"#7fd069":x.hp>30?"#f0b840":"#e2553e";ctx.fillRect(x.x-35,base-145,70*Math.max(0,x.hp)/100,5)}

// ----- 7. Hai nửa Hổ Phù: chọn ở lò rèn -----
var _oqd=openQuestDialog;openQuestDialog=function(n,q,s){
 if(q.id!=="hai_nua"||s!=="active")return _oqd(n,q,s);
 openDialog(n.name,"Đây, hai nửa hổ đồng nằm trên đe. Bẻ gãy thì không ai còn gọi được đạo quân dưới lăng, kể cả ngươi. Giữ lại thì tám nghìn tượng binh nghe lệnh ngươi. Ngươi chọn đi, ta cầm búa đây.","Để ta nghĩ thêm");
 [["Bẻ gãy Hổ Phù","be"],["Giữ lại Hổ Phù","giu"]].forEach(function(x){var b=mk("button","qOpt",x[0]);b.type="button";b.setAttribute("data-hophu",x[1]);b.onclick=function(){hoPhuChon(x[1])};el("dialogOptions").appendChild(b)})};
function hoPhuChon(k){if(questStatus("hai_nua")!=="active")return;closeDialog();truyen.hoPhu=k;questAdvance(questById.hai_nua,0,1);canhMo(k==="be"?"be":"giu")}

// ----- 8. Cảnh truyện: tranh kín màn, chạm để sang câu. Tự sang câu sau một lúc nên treo Auto không bị kẹt -----
var css=mk("style");css.textContent="#canhTruyen{position:fixed;inset:0;z-index:9400;display:none;background:#0c0809;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation}#canhTruyen.mo{display:block}#canhTruyen .ctNen{position:absolute;inset:-3%;background:#0c0809 center 32%/cover no-repeat;opacity:0;transition:opacity .9s;animation:ctTroi 26s ease-out both}#canhTruyen .ctNen.hien{opacity:1}@keyframes ctTroi{from{transform:scale(1.07)}to{transform:scale(1)}}#canhTruyen .ctToi{position:absolute;inset:40% 0 0;background:linear-gradient(#0c080900,#0c0809d9 58%,#0c0809f5)}#canhTruyen .ctLoi{position:absolute;left:50%;transform:translateX(-50%);width:min(680px,calc(100% - 40px));bottom:max(46px,calc(env(safe-area-inset-bottom) + 34px));min-height:86px;color:#f6ead0;font:600 20px/1.4 Grenze,\"Be Vietnam Pro\",Georgia,serif;text-shadow:0 1px 3px #000;text-wrap:pretty}#canhTruyen .ctLoi b{display:block;color:#f0c66e;font-size:17px;margin-bottom:4px}#canhTruyen .ctLoi.ke span{font-style:italic;color:#e2d6bf}#canhTruyen .ctCham{position:absolute;right:20px;bottom:max(14px,env(safe-area-inset-bottom));color:#cdbd9c;font:500 13px/1.3 \"Be Vietnam Pro\",sans-serif}#canhTruyen button{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));min-height:44px;min-width:88px;padding:0 14px;border:1px solid #c9a55c;border-radius:4px;background:#171310cc;color:#f3e6cb;font:700 15px/1 Grenze,\"Be Vietnam Pro\",Georgia,serif}@media(max-height:430px){#canhTruyen .ctLoi{font-size:18px;bottom:30px;min-height:74px}}@media(prefers-reduced-motion:reduce){#canhTruyen .ctNen{animation:none;transition:none}}";document.head.appendChild(css);
var o=mk("div"),dang=null;o.id="canhTruyen";o.setAttribute("role","dialog");o.setAttribute("aria-label","Cảnh truyện");o.innerHTML='<div class="ctNen"></div><div class="ctNen"></div><div class="ctToi"></div><div class="ctLoi" aria-live="polite"></div><div class="ctCham">Chạm để tiếp tục</div><button type="button">BỎ QUA</button>';document.body.appendChild(o);
var nen=o.querySelectorAll(".ctNen"),loiO=o.querySelector(".ctLoi");
canhMo=function(ma,xem){
 var ds=CANH_TRUYEN[ma];if(!ds||dang)return;closeDialog();dang={ds:ds,i:-1,nen:0,anh:null,xem:xem};dialogOpen=true;keys={};attackHeld=guardHeld=false;touchDir=touchV=0;
 nen[0].className=nen[1].className="ctNen";o.classList.add("mo");buoc()};
function dien(s){return s.replace(/\{ten\}/g,mdTenHien()).replace(/\{TEN\}/g,mdTenHien().toUpperCase())}
function buoc(){
 clearTimeout(dang.hen);dang.i++;if(dang.i>=dang.ds.length)return dong();
 var d=dang.ds[dang.i],a=d[2]!==undefined?d[2]:dang.anh;dialogOpen=true;
 if(a!==dang.anh){dang.nen^=1;nen[dang.nen].style.backgroundImage=a?"url("+(typeof a==="function"?a():a)+")":"none";nen[dang.nen].className="ctNen hien";nen[dang.nen^1].className="ctNen";dang.anh=a}
 loiO.innerHTML="";var t=truyenTen(d[0]);if(t)loiO.appendChild(mk("b","",t));loiO.appendChild(mk("span","",dien(d[1])));loiO.className="ctLoi"+(t?"":" ke");dang.luc=performance.now();
 dang.hen=setTimeout(buoc,Math.max(4200,2600+d[1].length*75))}
function dong(){clearTimeout(dang.hen);dang=null;o.classList.remove("mo");nen[0].style.backgroundImage=nen[1].style.backgroundImage="none";dialogOpen=false;last=performance.now()}
o.addEventListener("click",function(e){e.stopPropagation();if(!dang)return;if(e.target.tagName==="BUTTON")return dong();if(performance.now()-dang.luc>250)buoc()});
["pointerdown","touchstart"].forEach(function(t){o.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
window.addEventListener("keydown",function(e){if(!dang)return;e.stopImmediatePropagation();if(e.key==="Escape")dong();else if(!e.repeat&&/^(Enter| |ArrowRight)$/.test(e.key)){e.preventDefault();buoc()}},true);
var LD=TR_GOC["2"],THON=TR_GOC["3"],DUONG=TR_GOC["8"],LANG=TR_GOC["7"];
Object.assign(CANH_TRUYEN,{
 bia:[[TU,"Bia ghi người tử trận ở Lạc Dương, ngày Lữ Bố giữ thành.",LD],["","Những cái tên xếp hàng dài. Tay bạn lần xuống từng dòng."],["","Dòng cuối cùng khắc hai chữ: {ten}."],[TU,"Thợ khắc nhầm thôi. Phải là khắc nhầm. Thiếu hiệp đang đứng sờ sờ ở đây mà."],["","Bạn không trả lời. Đêm nay, gió từ phía tây nghe như có người gọi."]],
 lat:[[LB,"Hôm ấy lão không vớt được người. Lão vớt được một cái tên, rồi ngồi gọi suốt đêm.",THON],[LB,"Thiếu hiệp chết ở Lạc Dương, dưới kích của Lữ Bố. Tấm bia kia không khắc nhầm.",LD],["","Mùi người mà Mèo Mun không ngửi thấy. Mạch mà Hoa Nương không bắt được. Kỳ Lân cúi đầu."],[LB,"Lão là người giữ lăng cuối cùng. Nhà lão có một ngọn đèn. Ai chết trận mà còn người gọi tên, đèn giữ lại được. Lão chỉ còn dầu cho một người.",THON],["","Vậy nên mỗi lần gục xuống, bạn đều tỉnh lại ở Bình An Thôn."],[LB,"Lão không biết thiếu hiệp là ai. Lão nhặt được mảnh vải ghi cái tên ấy, nên lão cứ gọi. {ten}. {ten}. Tới lần thứ một nghìn thì thiếu hiệp mở mắt."],[LB,"Người dưới lăng vẫn đang gọi những người không ai nhớ tên. Còn thiếu hiệp, cả thiên hạ đang gọi rồi. Chỉ thiếu hiệp mới vào đó mà ra được.",LANG]],
 be:[["npc_ma_thiet","Một búa thôi. Lùi lại!",LANG],["","Hổ đồng vỡ làm trăm mảnh. Dưới lòng đất, tám nghìn bộ giáp cùng thở ra một hơi."],["thong_soai","Không còn ai ra lệnh cho ta nữa. Vậy ta tự chọn. Ta đi theo ngươi."]],
 giu:[["npc_ma_thiet","Ghép lại à? Được. Nhưng nhớ là vật này đã nuốt bao nhiêu cái tên.",LANG],["","Hai nửa khít vào nhau. Dưới lòng đất, tám nghìn bộ giáp cùng quay về phía bạn."],["thong_soai","Tuân lệnh. …Ngươi cầm nó, nhưng ngươi có hỏi tên ta. Người trước thì không."]],
 ket:[[LB,"Dầu cạn rồi. Lão không châm thêm nữa đâu.",THON],["","Ngọn đèn nhỏ dần, rồi tắt. Cả thôn nín thở nhìn bạn."],["mun","Mun ngửi lại nào… Ơ. Có mùi người!"],[LB,"Thiếu hiệp vẫn đứng đó. Phải rồi. Giờ đâu cần đèn của lão nữa, đã có đủ người nhớ tên thiếu hiệp."],["","{ten}. Người ta gọi cái tên ấy ở Trác Quận, ở Quan Độ, trên sông Xích Bích.",DUONG],[LB,"Loạn thế chưa hết đâu. Nhưng sáng mai, vào ăn bát cháo đã rồi hẵng đi."]],
 gap1:[["","Lục An dẫn bạn tới ngôi mộ trống của Trương Giác. Có người đã tới trước.",TM_TRANH["3"]],["co_gai","Ngươi cũng nghe tiếng gọi à? Đừng trả lời nhé."],["","Cô gái đeo chuông bạc dán xong lá bùa, quay lại cười rồi biến mất trong sương."],["","Tiểu Mỹ đã có ở màn chọn nhân vật."]],
 gap2:[["","Kỳ Lân cúi đầu trước bạn, rồi cúi đầu trước cả người đứng sau lưng bạn.",TM_TRANH["6"]],["co_gai","Lại là ngươi."],["","Cô nhìn bạn rất lâu. Chuông bạc không kêu."],["co_gai","Thì ra đêm đó sông chở hai người."]]
});TEN.co_gai="Cô gái đeo chuông bạc";
if(!TM){Q.troi_vang.canhTr="gap1";Q.ky_lan_khoc.canhTr="gap2"}
// Đọc lại: dòng lựa chọn và nút xem lại cảnh
var _tdoc=truyenDoc;truyenDoc=function(root){
 _tdoc(root);var d=root.querySelector(".qTruyen");if(!d)return;
 var l=CHINH.filter(function(q){return questStatus(q.id)==="done"&&(q.canhTr||q.id==="hai_nua"&&truyen.hoPhu)});if(!l.length)return;
 d.appendChild(mk("h4","","Xem lại cảnh"));l.forEach(function(q){var b=mk("button","",q.name);b.type="button";b.setAttribute("data-canh",q.id);b.onclick=function(){if(pb||bmHt){showToast("Hãy ra khỏi phó bản hoặc chuyến đi trước");return}el("gameMenuClose").click();canhMo(q.canhTr||truyen.hoPhu,true)};d.appendChild(b)})};
})();
/*HOI47_HET*/
