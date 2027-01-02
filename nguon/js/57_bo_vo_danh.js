// ===== BỘ VÔ DANH THẦN GIÁP: đổi bằng Mảnh Vô Danh (Cùng Kỳ, Quỷ Vương, Vô Thiên) sau nhiệm vụ 10.6 =====
BO.vodanh={ten:"VÔ DANH THẦN GIÁP",bieu:"📜",mau:"#ffe08a",cap:66,pham:4,bac:[{ilvl:66,he:1},{ilvl:69,he:1.05},{ilvl:72,he:1.1,pham:5}],
rieng:"Chính Danh: mỗi đòn trúng khắc một nét lên mục tiêu, đủ 5 nét thì cái tên nổ sáng, gây 350% Công lên mọi kẻ địch xung quanh. Mỗi 5 giây tối đa một lần.",
mon:{
 vd_tuoc_danh:{name:["","Tước Danh Kiếm","Tước Danh Song Kiếm","Tước Danh Quyền","Tước Danh Cầm","Tước Danh Trượng","Tước Danh Thương","Tước Danh Tán","Tước Danh Phủ","Vô Danh Trảm Nghiệp Xích","Hồ Dực Tước Danh"][NV]||"Tước Danh Kiếm",icon:"🗡️",slot:"weapon"},
 vd_vo_ngan:{name:"Vô Ngân Quan",icon:"⛑️",slot:"helmet"},vd_thien_thu:{name:"Thiên Thư Giáp",icon:"🛡️",slot:"armor"},
 vd_khac_danh:{name:"Khắc Danh Giới",icon:"💍",slot:"ring"},vd_dap_van:{name:"Đạp Vân Ngoa",icon:"👢",slot:"boots"},vd_tu_danh:{name:"Tư Danh Bội",icon:"📿",slot:"amulet"}
},
dong:{crit:.05,critDmg:.1,skillPower:.06,resist:.05},
goc:{vd_tuoc_danh:{atk:6,phu:["crit","skillPower"]},vd_vo_ngan:{hp:13,phu:["skillPower"]},vd_thien_thu:{hp:20,phu:["resist"]},vd_khac_danh:{atk:2,phu:["crit","skillPower"]},vd_dap_van:{hp:10,speed:8,phu:[]},vd_tu_danh:{hp:11,phu:["skillPower","critDmg"]}},
thuong:[
 {need:2,stats:{cong:.06},text:"Công +6%"},
 {need:4,stats:{skillPower:.06,critDmg:.08},text:"Sát thương kỹ năng +6% · Sát thương chí mạng +8%"},
 {need:6,bac:3,stats:{},text:"Chính Danh · Aura Nét Vàng (6 món bậc 3)"}
]};
(function(){var I=TMON_ANH.icon,vk=["","kiem_khach","tieu_my","vo_anh","huyen_am","tuy_long","duong_yen","duong_vu","bach_diem","on_hac","ho_ly"][NV]||"kiem_khach",A={vd_tuoc_danh:I["vk_"+vk],vd_vo_ngan:I.mu,vd_thien_thu:I.giap,vd_khac_danh:I.nhan,vd_dap_van:I.giay,vd_tu_danh:I.boi};
 Object.keys(A).forEach(function(k){BO_ANH[k]=A[k];BO_IMG[k]=newImg(A[k])})})();
VIEN_MAU.vodanh=["#8a7430","#fff0b0"];
MANH.vodanh={ten:"Mảnh Vô Danh",bo:"Vô Danh",nguon:"hạ Cùng Kỳ, Thập Điện Quỷ Vương hoặc Vô Thiên Ma Tôn sau nhiệm vụ “Gọi tên hắn”",so:"1 ở Thường, 2 ở Khó, 3 ở Ác Mộng",doi:60};
function voDanhMo(){return questStatus("tmon_goi_ten")==="done"}
var _mbVd=manhBacThieu;manhBacThieu=function(id,bac){if(id!=="vodanh")return _mbVd(id,bac);if(!voDanhMo())return "nhiệm vụ “Gọi tên hắn” (Hồi 10)";
 return bac<=1||[HC_MAP,VQ_MAP,TMON_MAP].some(function(m){var h=bossHaKhac[m];return h[bac-1]>0||h[2]>0})?"":"hạ một trong ba boss Hồi 8–10 ở mức "+["","","Khó","Ác Mộng"][bac]};
var _hbVd=hamBoss;hamBoss=function(){var k=boss.kind,i=boss.kho||0,da=boss.dead;_hbVd();if(da||!boss||!boss.dead||["hc","vq","tmon"].indexOf(k)<0||!voDanhMo())return;
 var n=(i+1)*(boss.doBua?2:1);phoBan.manhBo.vodanh+=n;saveCharacter();showToast("+"+n+" Mảnh Vô Danh · đang có "+phoBan.manhBo.vodanh+"/"+manhDoi("vodanh"))};
// ----- Chính Danh: làm theo khung Thụy Hỏa của bộ Kỳ Lân -----
var VO_DANH={so:5,he:3.5,r:140,cho:5,giu:6,khep:.18},vodCho=0,vodNo=null,vodDs=[],vodHinh=[];
function vodDu(){return boCount("vodanh",3)>=6}
function vodTrung(o){if(!(o.hp>0)||!vodDu())return;if(!(o.vodT>gioChoi))o.vodAn=0;if(vodCho>0&&(o.vodAn||0)>=VO_DANH.so-1)return;o.vodAn=Math.min(VO_DANH.so,(o.vodAn||0)+1);o.vodT=gioChoi+VO_DANH.giu;if(vodDs.indexOf(o)<0)vodDs.push(o);
 if(o.vodAn>=VO_DANH.so&&vodCho<=0&&!vodNo)vodNo={o:o,t:VO_DANH.khep,x:o.x+o.w/2,y:o.y+o.h/2,chan:o.y+o.h}}
var _klVd=klTrung;klTrung=function(o){_klVd(o);vodTrung(o)};
var _ktVd=klTick;klTick=function(dt){_ktVd(dt);vodTick(dt)};
function vodTick(dt){
 if(vodCho>0)vodCho-=dt;vodDs=vodDs.filter(function(o){return o.hp>0&&o.vodAn>0&&o.vodT>gioChoi});vodHinh=vodHinh.filter(function(h){return (h.t+=dt)<.7});
 var n=vodNo;if(!n)return;if(n.o.hp>0){n.x=n.o.x+n.o.w/2;n.y=n.o.y+n.o.h/2;n.chan=n.o.y+n.o.h}if((n.t-=dt)>0)return;
 vodNo=null;n.o.vodAn=0;if(player.dead||!vodDu())return;vodCho=VO_DANH.cho;var cu=stNguon;stNguon="Chính Danh";
 try{skillTargets().filter(function(t){return targetAlive(t)&&Math.abs(t.x-n.x)<=VO_DANH.r+(t.kind==="boss"?30:0)&&Math.abs(t.y-n.y)<130}).forEach(function(t){var o=t.ref,d=finalHitDamage(attackDamage()*VO_DANH.he,false,t.kind==="boss");
  if(t.kind==="mob")d=anTuNhanDon(o,d);floatDamage(t.x,o.y-32,d,"#ffe08a");if(t.kind==="boss")damageBoss(d);else{if(t.kind==="add")ghiST(Math.min(o.hp,d));o.hp-=d;o.hitFlash=.18;if(o.hp<=0&&t.kind==="mob")handleMobKill(o,"Chính Danh")}})}finally{stNguon=cu}
 vodHinh.push({x:n.x,y:n.chan,t:0});shakePower=Math.max(shakePower,5);playSfx("skill");
}
// Nét khắc trên đầu mục tiêu, vụ nổ, aura nét vàng quanh người
var _kaVd=klVeAn;klVeAn=function(base){_kaVd(base);
 vodDs.forEach(function(o){if(!(o.hp>0)||!o.vodAn)return;var x=o.x+o.w/2,y=base+o.y-420-(o===boss?20:34),i;for(i=0;i<VO_DANH.so;i++)mrFx(TMON_FXV,4+i%3,x+(i-2)*13,y,i<o.vodAn?10:6,0,i<o.vodAn?1:.22)});
 vodHinh.forEach(function(h){var p=h.t/.7;klQuang(h.x,base+h.y-420-36,VO_DANH.r*1.1,90,"255,225,130",.7*(1-p));mrFx(TMON_FXV,10,h.x,base+h.y-420-44,70+p*80,p*.5,(1-p)*1.7)})};
var _vtVd=veHkTren;veHkTren=function(base){_vtVd(base);if(player.dead||!vodDu())return;var t=performance.now()/1000,x=hcPc(),y=base+hcChan()-420,c=pheCapThap(),l=c>=12?1:c>=9?.85:c>=6?.7:.55,n=c>=12?8:c>=9?6:5,i;
 klQuang(x,y-40,54,64,"255,222,130",.28*l);klQuang(x,y-2,58,13,"255,225,140",.6*l);
 for(i=0;i<n;i++){var g=t*.9+i/n*6.284,m=Math.sin(g);mrFx(TMON_FXV,4+i%3,x+Math.cos(g)*46,y-46+m*13-Math.sin(t*1.3+i)*8,9+3*m,Math.sin(t+i)*.3,(.55+.35*m)*l)}};
/*THIEN_MON_HET*/
