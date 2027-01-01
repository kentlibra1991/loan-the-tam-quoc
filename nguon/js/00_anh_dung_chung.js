var bossAttackFrames=[];
bossAttackFrames[0]=new Image();bossAttackFrames[0].src="@@anh/bossAttackFrames/0.png@@";
bossAttackFrames[1]=new Image();bossAttackFrames[1].src="@@anh/bossAttackFrames/1.png@@";
bossAttackFrames[2]=new Image();bossAttackFrames[2].src="@@anh/bossAttackFrames/2.png@@";
bossAttackFrames[3]=new Image();bossAttackFrames[3].src="@@anh/bossAttackFrames/3.png@@";
bossAttackFrames[4]=new Image();bossAttackFrames[4].src="@@anh/bossAttackFrames/4.png@@";
bossAttackFrames[5]=new Image();bossAttackFrames[5].src="@@anh/bossAttackFrames/5.png@@";
bossAttackFrames[6]=new Image();bossAttackFrames[6].src="@@anh/bossAttackFrames/6.png@@";
bossAttackFrames[7]=new Image();bossAttackFrames[7].src="@@anh/bossAttackFrames/7.png@@";
bossAttackFrames[8]=new Image();bossAttackFrames[8].src="@@anh/bossAttackFrames/8.png@@";
function drawBossAttackFrame(frame,x,y,w,h,flip,context,alpha){
 var im=bossAttackFrames[Math.max(0,Math.min(8,frame|0))],c=context;
 if(!im||!im.complete||!im.naturalWidth||!c)return false;
 c.save();c.globalAlpha=alpha===undefined?1:alpha;
 if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(im,0,0,w,h)}
 else c.drawImage(im,x,y,w,h);
 c.restore();return true;
}

var castSprites={};
castSprites["hero"]=new Image();castSprites["hero"].src="@@anh/castSprites/hero.webp@@";
castSprites["guard"]=new Image();castSprites["guard"].src="@@anh/castSprites/guard.png@@";
castSprites["brigand"]=new Image();castSprites["brigand"].src="@@anh/castSprites/brigand.png@@";
castSprites["officer"]=new Image();castSprites["officer"].src="@@anh/castSprites/officer.png@@";
castSprites["boss"]=new Image();castSprites["boss"].src="@@anh/castSprites/boss.png@@";
function castSpriteReady(key){return castSprites[key]&&castSprites[key].complete&&castSprites[key].naturalWidth>0}
function drawCastSprite(key,x,y,w,h,flip,alpha,context){
 var c=context;if(!c||!castSpriteReady(key))return false;
 c.save();c.globalAlpha=alpha===undefined?1:alpha;
 if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(castSprites[key],0,0,w,h)}
 else c.drawImage(castSprites[key],x,y,w,h);
 c.restore();return true;
}

var sceneBackdrop=null, sceneBackdropReady=false;

