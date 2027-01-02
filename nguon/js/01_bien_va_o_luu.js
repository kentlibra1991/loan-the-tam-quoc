// v6.31: hai nhân vật, hai ô save. Ô 1 dùng đúng tên khóa cũ; ô 2 thêm đuôi __o2 cho các khóa riêng của nhân vật. Thiết lập máy (âm thanh, giao diện) dùng chung.
var NV_KEY="tamquoc_o_dang_choi",NV=(function(){try{var o=window.localStorage.getItem(NV_KEY);return /^([2-9]|10)$/.test(o)?Number(o):1}catch(e){return 1}})(),TM=NV===2,VA=NV===3,HA=NV===4,TLG=NV===5,DYE=NV===6,DVG=NV===7,BDG=NV===8,OHG=NV===9,HLG=NV===10,VA_INT=1.6;
var NV_RIENG=/^tamquoc_(character_|current_map$|farm_v1$|roi_v1$|lenh_v1$|lenh_luu_v1$|do_that_v1$|gm_immortal$)/;
function nvKhoa(k){return NV>1&&NV_RIENG.test(k)?k+"__o"+NV:k}
var localStorage={getItem:function(k){return window.localStorage.getItem(nvKhoa(k))},setItem:function(k,v){window.localStorage.setItem(nvKhoa(k),v)},removeItem:function(k){window.localStorage.removeItem(nvKhoa(k))}};
// v6.02: thanh máu vẽ trong khung game
function khungVe(x,y,w,h){var c=ctx.fillStyle;ctx.fillStyle="#8a5a35";ctx.fillRect(x-1,y-1,w+2,h+2);ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function mauVe(x,y,w,h){var c=ctx.fillStyle;ctx.fillRect(x,y,w,h);ctx.fillStyle="#ffffff66";ctx.fillRect(x,y,w,1);ctx.fillStyle="#170e0f55";ctx.fillRect(x,y+h-1,w,1);ctx.fillStyle=c}
var canvas,ctx,W=0,H=0,D=1,player,mobs=[],camera=0,keys={},touchDir=0,touchV=0,debug=false,kills=0,last=0,lastDt=1/60,logs=[],currentMap=0,dialogOpen=false,toastTimer=0;
var character={level:1,xp:0,nextXp:100,points:0,gold:0,str:5,dex:5,int:5,vit:5,bossWins:0};
var skillPoints=0,learnedSkills={},skillSlots=[null,null,null,null,null,null,null,null,null,null,null,null],skillCd={},skillEffects=[],skillTasks=[],skillProjectiles=[];
var autoCombat=false,autoTarget=null,autoThinkTimer=0;
var autoFarmPhase="idle",autoFarmTimer=0,autoFarmCycles=0;
var autoFarmTargetMap=0,autoFarmPanelOpen=false;
var autoLootEnabled=true,autoLootMinRarity=0;
var bagFullNotified=false;
var autoFarmStats={xp:0,gold:0,looted:0,sold:0,sellGold:0,cycles:0,kills:0,boss:0,t:0,luc:0,tot:null},savedProgress=null;
var boss=null,bossNoticeTimer=0,bossDefeated=false,dungeonBest=0;
var particles=[],damageTexts=[],bossProjectiles=[],shakePower=0,combatToastTimer=0;
var audioCtx=null,soundEnabled=true,lastSfxAt=0,gmImmortal=false;
