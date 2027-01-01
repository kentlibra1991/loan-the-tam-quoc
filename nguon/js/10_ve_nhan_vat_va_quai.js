function animPulse(t){return .5-.5*Math.cos(Math.max(0,Math.min(1,t))*Math.PI)}
function drawWeaponTrail(x,y,dir,progress,power,color){
 var p=Math.max(0,Math.min(1,progress)),s=animPulse(p);
 if(s<.05)return;
 ctx.save();ctx.translate(x,y);if(dir<0)ctx.scale(-1,1);
 ctx.globalAlpha=s*.78;ctx.shadowColor=color;ctx.shadowBlur=16;
 ctx.strokeStyle="#fff4c6";ctx.lineWidth=2+power*2;
 ctx.beginPath();ctx.arc(0,0,24+power*19,-1.2+p*.2,.18+p*.95);ctx.stroke();
 ctx.globalAlpha=s*.36;ctx.strokeStyle=color;ctx.lineWidth=5+power*5;
 ctx.beginPath();ctx.arc(0,0,27+power*18,-1.18+p*.2,.2+p*.95);ctx.stroke();
 ctx.restore();
}

function drawPlayerFallback(x,y){return; /* legacy renderer disabled */
 var t=performance.now()/1000,dir=player.face||1,moving=Math.abs(player.vx)>18,air=!player.ground;
 var step=moving?Math.sin(t*13)*3:Math.sin(t*2.2)*.7;
 var attack=player.atk>0,blocking=!!player.blocking,combo=player.attackStage||1;
 var progress=attack?Math.max(0,Math.min(1,1-player.atk/.34)):0;
 var blink=player.inv>0&&Math.floor(performance.now()/65)%2===0;
 var py=y+(air?0:Math.abs(step)*.25);
 function path(points,fill,stroke,lw){
  ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
  for(var i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1.5;ctx.stroke()}
 }
 function ellipse(cx,cy,rx,ry,fill,stroke,lw){
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke()}
 }
 // Ground shadow and landing ring.
 ctx.save();ctx.globalAlpha=.28;ellipse(x+16,y+48,23,5,"#07101b");ctx.restore();
 if(player.landFx>0){ctx.save();ctx.globalAlpha=Math.min(1,player.landFx/.22);ellipse(x+16,y+48,20+(1-player.landFx/.22)*18,4,null,"#e8d4a5",2);ctx.restore()}
 if(blink)return;
 ctx.save();ctx.translate(x+16,py+24);ctx.scale(dir,1);ctx.translate(-16,-24);
 // Scarf and cloth tails.
 path([[10,17],[2,20],[-11,34],[-2,35],[17,26]],"#8e2637","#e2a45c",1.5);
 ctx.strokeStyle="#efbd72";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(7,22);ctx.quadraticCurveTo(-1,28,-8,32);ctx.stroke();
 // Boots, greaves and animated legs.
 path([[5,34],[15,34],[15,45],[11,48],[2,46],[4,41]],"#34445a","#182334",1.5);
 path([[19,34],[28,34],[30,44],[27,48],[17,46],[18,40]],"#34445a","#182334",1.5);
 path([[2,43],[14,43],[17,48],[0,49]],"#9b6846","#e5bd7b",1);
 path([[17,43],[29,43],[33,48],[16,49]],"#9b6846","#e5bd7b",1);
 rect(6,36+step,8,3,"#d7b36b");rect(20,36-step,8,3,"#d7b36b");
 // Belt, waist sash and layered lamellar tunic.
 path([[5,27],[27,27],[30,39],[23,43],[7,40]],"#692d3a","#e0ad60",1.5);
 rect(8,29,17,3,"#d6ad62");rect(14,30,5,6,"#8e303b");
 path([[3,17],[8,14],[25,14],[31,19],[29,34],[22,39],[7,36],[2,29]],"#9c3540","#412634",2);
 var armor=ctx.createLinearGradient(0,14,0,38);armor.addColorStop(0,"#e0b66c");armor.addColorStop(.25,"#b77c45");armor.addColorStop(.6,"#7f3540");armor.addColorStop(1,"#4d2938");
 path([[6,18],[11,15],[25,16],[29,21],[26,35],[8,35],[4,28]],armor,"#f0cd82",1.4);
 for(var r=0;r<3;r++)for(var c=0;c<3;c++){
  var sx=8+c*6,sy=20+r*4;
  path([[sx,sy],[sx+5,sy],[sx+4,sy+3],[sx+1,sy+3]],(r+c)%2?"#d8b36c":"#9b6846","#4d3540",.6);
  rect(sx+1,sy,2,1,"#fff0b8");
 }
 // Shoulder guards with engraved studs.
 path([[1,17],[4,12],[11,14],[12,22],[7,26],[1,23]],"#d3a04f","#fff0b5",1.5);
 path([[23,14],[29,12],[34,17],[32,24],[26,25],[22,21]],"#d3a04f","#fff0b5",1.5);
 ellipse(6,19,1.5,1.5,"#fff0bd");ellipse(28,18,1.5,1.5,"#fff0bd");
 // Neck, face and hair.
 rect(13,11,8,7,"#c98261");
 var skin=ctx.createLinearGradient(7,0,28,14);skin.addColorStop(0,"#f5c69a");skin.addColorStop(1,"#b96d58");
 path([[8,3],[11,-1],[23,-1],[27,4],[25,15],[20,19],[12,16],[8,10]],skin,"#633d3a",1.4);
 path([[6,4],[8,-2],[13,-5],[24,-3],[28,3],[24,5],[20,2],[14,4],[9,8]],"#28232d","#d5a65e",1.3);
 // Topknot and red headband.
 ellipse(17,-4,4,5,"#29232d","#d5a65e",1);
 path([[8,4],[25,3],[26,7],[8,8]],"#9c2639","#f2c875",1);
 rect(12,7,4,2,"#35252c");rect(22,7,3,2,"#35252c");
 ellipse(13,8,1.2,1.2,"#fff0b2");ellipse(23,8,1.2,1.2,"#fff0b2");
 path([[14,13],[18,14],[23,12],[21,16],[17,17]],"#713a3a",null);
 // Forearm bracer / shield in guard stance.
 if(blocking){
  path([[27,19],[37,17],[42,24],[39,37],[31,35],[27,28]],"#2c6071","#b8f1f2",2);
  path([[31,21],[36,22],[38,30],[34,34]],"#4f9aaa","#e8ffff",1);
  ellipse(35,26,2,2,"#ffe19a");
 }
 // Weapon arm, glove and articulated dao.
 var handX=blocking?27:27,handY=27;
 path([[23,18],[29,17],[33,22],[31,28],[25,27]],"#9c3540","#e4bb72",1.2);
 ellipse(handX,handY,4,4,"#d99a72","#6e4038",1);
 ctx.save();ctx.translate(handX,handY);
 var swing=attack?(-1.15+(combo===2?-1:1.45)*progress):(blocking?-.8:.12);
 ctx.rotate(swing);
 // Pommel and wrapped handle.
 path([[-17,-3],[-12,-4],[1,-3],[2,3],[-12,4],[-17,2]],"#5d352d","#d7aa64",1);
 for(var w=0;w<4;w++){ctx.strokeStyle="#e0bd79";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-12+w*3,-3);ctx.lineTo(-9+w*3,3);ctx.stroke()}
 // Ornate guard and blade.
 path([[1,-9],[5,-8],[8,-3],[8,3],[5,8],[1,9],[3,3],[3,-3]],"#d9ad59","#fff0b1",1.3);
 var blade=ctx.createLinearGradient(4,-6,48,7);blade.addColorStop(0,"#f9ffff");blade.addColorStop(.35,"#b9d8e0");blade.addColorStop(.7,"#7899a5");blade.addColorStop(1,"#eff9f4");
 path([[7,-5],[38,-5],[51,0],[38,6],[7,5]],blade,"#f7ffff",1.4);
 ctx.strokeStyle="#fff";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(10,-2);ctx.lineTo(43,0);ctx.stroke();
 ctx.strokeStyle="#d6b66c";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(12,2);ctx.lineTo(37,2);ctx.stroke();
 ellipse(5,0,2.5,2.5,"#a92e43","#ffe6a2",1);
 ctx.restore();
 ctx.restore();
 // Arc effect tracks the actual sword direction and stays outside the body silhouette.
 if(attack){
  var alpha=Math.sin(progress*Math.PI);
  ctx.save();ctx.translate(handX+x,handY+py);ctx.scale(dir,1);ctx.globalAlpha=alpha*(combo===3?.9:.62);
  ctx.strokeStyle=combo===3?"#fff0ad":"#d9f7ff";ctx.lineWidth=combo===3?7:4;ctx.lineCap="round";ctx.shadowColor=combo===3?"#ffbd5c":"#8be6ff";ctx.shadowBlur=14;
  ctx.beginPath();ctx.arc(0,0,combo===3?62:52,combo===2?-.8:-1.25,combo===2?1.0:.4);ctx.stroke();
  ctx.strokeStyle="#ffffff";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,55,-1.2,.35);ctx.stroke();ctx.restore();
 }
}

var heroAtlas=new Image();heroAtlas.src="@@anh/chung/heroAtlas.webp@@";
// Khung nhân vật (v5.85): [x, y, rộng, cao, chân x, chân y], ảnh nét gấp 2
var HERO_KHUNG={"idle":[[0,0,64,169,33,169],[66,0,63,169,32,169],[131,0,65,169,33,169],[198,0,64,169,33,169]],"run":[[264,0,81,169,36,169],[347,0,78,168,33,169],[427,0,76,169,30,169],[505,0,84,168,37,169],[591,0,88,168,39,168],[681,0,79,168,37,168]],"attack":[[762,0,92,141,43,141],[856,0,92,181,60,181],[950,0,92,181,60,181],[1044,0,112,170,42,170],[1158,0,112,170,42,170],[1272,0,90,141,40,141]],"skill":[[1364,0,94,144,44,144],[0,183,94,184,57,184],[96,183,91,192,55,192],[189,183,93,179,58,193],[284,183,115,173,45,173],[401,183,92,144,41,144]],"hit":[[495,183,80,163,41,163],[577,183,89,161,49,161]],"death":[[668,183,117,164,53,164],[787,183,135,132,53,132],[924,183,124,131,52,131],[1050,183,205,87,85,87],[1257,183,224,71,97,71]]};
// Khung hình đang dùng của nhân vật
function heroKhung(p,now,moving,air,attackP){
 var dt="idle",col=Math.floor(now/220)%4,face=p.face||1,T;
 if(!p.dead)p.deathAt=0;
 if(p.dead){if(!p.deathAt)p.deathAt=now;dt="death";col=Math.min(4,Math.floor((now-p.deathAt)/150));}
 else if(p.hitStun>0){dt="hit";col=p.hitStun>.08?1:0;}
 else if(p.skillCast){dt="skill";col=Math.min(5,Math.floor(p.skillCast.elapsed/p.skillCast.duration*p.skillCast.loops%1*6));face=p.skillCast.face||face;}
 else if(T=ddNguoi(p,moving||air)){dt=T.dt;col=T.col;face=T.h}
 else if(p.atk>0){dt="attack";col=ddRoi?5:Math.max(0,Math.min(5,Math.floor(attackP*6)));face=p.attackFacing||face;}
 else if(air){dt="run";col=skinDung()?1:5;}
 else if(moving){dt="run";col=Math.floor(now/85)%6;}
 return {dt:dt,col:col,face:face};
}
function drawHeroAnim(context,p,now,moving,air,attackP){
 if(veHero(context,p,now,moving,air,attackP))return true;
 if(!heroAtlas.complete||!heroAtlas.naturalWidth)return false;
 var h=heroKhung(p,now,moving,air,attackP),face=h.face,f=HERO_KHUNG[h.dt][h.col],k=1/2; // chân chạm đất ở y=9 so với gốc vẽ
 context.save();context.scale(face<0?-1:1,1);
 context.drawImage(ddHero(),f[0],f[1],f[2],f[3],-f[4]*k,9-f[5]*k,f[2]*k,f[3]*k);
 context.restore();return true;
}
function drawPlayer(x,y){
 x=Math.round(x*D)/D;
 if(player.slowTimer>0||player.poisonTimer>0||player.burnTimer>0){
  ctx.save();ctx.globalAlpha=.2;
  ctx.fillStyle=player.slowTimer>0?"#8eeaff":player.poisonTimer>0?"#78d66b":"#ff9a45";
  ctx.beginPath();ctx.ellipse(x+player.w/2,y+player.h/2,player.w*.72,player.h*.62,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 var now=performance.now(),moving=Math.abs(player.vx)>18,air=!player.ground;
 var runPhase=now/92,runFrame=Math.floor(runPhase)%4,runBeat=(runPhase%1);
 var breath=Math.sin(now/310);
 var bob=air?0:(moving?Math.abs(Math.sin(runPhase))*3.2:breath*1.15);
 var attackProgress=player.atk>0?1-player.atk/.34:0;
 var attackFrame=player.atk>0?(attackProgress<.24?0:attackProgress<.52?1:attackProgress<.78?2:3):-1;
 var attackPose=player.atk>0?Math.sin(Math.max(0,Math.min(1,attackProgress))*Math.PI):0;
 var runLean=[-.035,.018,.055,.012][runFrame];
 var lean=moving?(player.face||1)*runLean:0;
 // Weapon-specific body mechanics: dao uses a shoulder-led sweep; spear uses a forward hip/torso drive.
 var equippedWeaponName=((equipment&&equipment.weapon&&equipment.weapon.name)||"").toLowerCase();
 var bodyUsesSpear=equippedWeaponName.indexOf("thương")>=0;
 var bodyStage=player.attackStage||1;
 if(player.atk>0){
  var bodyAttackCurve=[-.10,.15,.25,-.075][attackFrame];
  if(bodyUsesSpear)bodyAttackCurve=[.055,.205,.285,-.035][attackFrame];
  if(bodyStage===3)bodyAttackCurve*=1.18;
  lean+=(player.face||1)*bodyAttackCurve;
 }
 // Directional hit reaction: the torso recoils opposite the incoming knockback,
 // then gradually returns to neutral as hitStun expires.
 var hitReact=player.hitStun>0?Math.min(1,player.hitStun/.24):0;
 var hitDir=player.hitDir||Math.sign(player.vx||0)||-(player.face||1);
 if(player.hitStun>0)lean-=hitDir*(.10+.10*hitReact);

 var stretch=air?1.045:(moving?[1.015,.985,1.025,.99][runFrame]:1+breath*.008);
 if(player.atk>0&&!player.skillCast)stretch*=1-(bodyStage===3?.035:.018)*attackPose;
 if(player.blocking)stretch*=.985;
 bob=0;lean=0;stretch=1;
 if(!asSau(x,y,now,moving,air,attackProgress)){ctx.save();ctx.globalAlpha=.28;ctx.fillStyle="#09131b";ctx.beginPath();ctx.ellipse(x+16,y+48,27,6,0,0,Math.PI*2);ctx.fill();ctx.restore()}
 if(player.landFx>0){ctx.save();ctx.globalAlpha=Math.min(1,player.landFx/.22);ctx.strokeStyle="#f4d28c";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x+16,y+48,22+(1-player.landFx/.22)*18,5,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
 if(!player.dead&&!player.skillCast&&player.inv>0&&Math.floor(now/65)%2===0)return;
 // Draw faction mantle BEFORE the hero sprite so the cloth sits behind the body.
 var gearDir=player.face||1,ddT=ddNguoi(player,moving||air);
 ctx.save();if(ddT){ctx.translate(x+16+ddT.dx,y+48+ddT.dy);ctx.rotate(ddT.rot);ctx.translate(-x-16,-y-48)} // dồn người theo nhát chém, xoay quanh bàn chân; bóng đất đứng yên
 ctx.save();ctx.translate(x+16,y+39+bob);ctx.rotate(lean);ctx.scale(.98,stretch);
 if(!drawHeroAnim(ctx,player,now,moving,air,attackProgress))drawCastSprite("hero",-32,-68,64,78,player.face<0,player.hitStun>0?.72:1,ctx);
 // Visual-only resurrection sequence: rising motes and a fading ground sigil.
 if(player.reviveFx>0){
  var rf=player.reviveFx/1.25, rise=1-rf;
  ctx.save();ctx.globalAlpha=Math.min(.9,rf*1.15);
  ctx.strokeStyle="#a9dcff";ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x+16,y+47,12+rise*30,3+rise*5,0,0,Math.PI*2);ctx.stroke();
  for(var ri=0;ri<7;ri++){
   var ra=ri*Math.PI*2/7+rise*2.2, rr=10+rise*23;
   var px=x+16+Math.cos(ra)*rr, py=y+25+Math.sin(ra)*rr-rise*22;
   ctx.fillStyle=ri%2?"#e6f5ff":"#83cfff";
   ctx.beginPath();ctx.arc(px,py,1.5+rf*1.4,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha*=.55;ctx.strokeStyle="#e6f5ff";
  ctx.beginPath();ctx.arc(x+16,y+18-rise*12,7+rise*10,0,Math.PI*2);ctx.stroke();
  ctx.restore();
 }
 ctx.restore();ctx.restore();
 // Brief impact recoil: a directional shoulder snap, dust kick and recovery glint.
 if(player.hitStun>0){
  var hitT=Math.max(0,Math.min(1,player.hitStun/.24));
  var hitSide=player.hitDir||Math.sign(player.vx||0)||-(player.face||1);
  ctx.save();
  ctx.globalAlpha=Math.min(.82,hitT*.9);
  ctx.strokeStyle="#ffd0a0";ctx.lineWidth=2;ctx.lineCap="round";
  var hx=x+16-hitSide*13,hy=y+17+bob;
  for(var hi=0;hi<3;hi++){
   var ha=(-.85+hi*.85)+(1-hitT)*.25;
   ctx.beginPath();ctx.moveTo(hx+Math.cos(ha)*7,hy+Math.sin(ha)*7);
   ctx.lineTo(hx+Math.cos(ha)*13,hy+Math.sin(ha)*13);ctx.stroke();
  }
  ctx.globalAlpha*=.45;ctx.fillStyle="#d9e7ef";
  ctx.beginPath();ctx.ellipse(x+16-hitSide*7,y+47,10*(1-hitT*.35),2.5,0,0,Math.PI*2);ctx.fill();
  ctx.restore();
 }
 // Synchronized body-and-gear motion: shoulder plates, chest crest and waist sash
 // inherit the exact lean/stretch/bob pose used by the hero sprite.
 var bodyFactionPose=equippedFactionSet();
 if(false){ // giáp phe vẽ đè: tắt
  var bodyFF=bodyFactionPose.def,bodyFC=bodyFactionPose.count;
  var bodyRecoil=player.atk>0?Math.sin(Math.max(0,Math.min(1,attackProgress))*Math.PI):0;
  var bodyDodge=Math.max(0,Math.min(1,(player.dodgeTime||0)/.22));
  var bodyPulse=Math.sin(now/125)*(.45+(moving?.55:0));
  ctx.save();ctx.translate(x+16,y+39+bob);ctx.rotate(lean);ctx.scale(.98,stretch);ctx.scale(gearDir,1);
  ctx.globalAlpha=.76;ctx.fillStyle=bodyFF.color;ctx.strokeStyle=bodyFF.accent;ctx.lineWidth=1.2;
  ctx.shadowColor=bodyFF.color;ctx.shadowBlur=bodyFC>=6?7:3;
  // Shoulder plates follow torso lean and squash/stretch instead of floating independently.
  var shoulderLift=(moving?bodyPulse:breath*.5)-bodyDodge*2;
  ctx.beginPath();ctx.moveTo(-20,-27+shoulderLift);ctx.lineTo(-12,-32+shoulderLift);ctx.lineTo(-7,-25);ctx.lineTo(-11,-18);ctx.lineTo(-19,-19);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(20,-27+shoulderLift);ctx.lineTo(12,-32+shoulderLift);ctx.lineTo(7,-25);ctx.lineTo(11,-18);ctx.lineTo(19,-19);ctx.closePath();ctx.fill();ctx.stroke();
  // Chest badge shifts subtly with attack recoil; waist sash follows the same body pose.
  ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(0,-12-bodyRecoil*1.5,4.2,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.globalAlpha=.72;ctx.lineWidth=2.4;ctx.beginPath();
  if(bodyFF.id==="shu"){ctx.moveTo(-10,2);ctx.quadraticCurveTo(0,5+bodyPulse,10,2)}
  else if(bodyFF.id==="wei"){ctx.moveTo(-10,2);ctx.lineTo(10,2)}
  else{ctx.moveTo(-10,1);ctx.quadraticCurveTo(0,7+bodyPulse,10,1)}
  ctx.stroke();
  if(bodyFC>=6){ctx.globalAlpha=.8;ctx.strokeStyle=bodyFF.accent;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-15,-23);ctx.lineTo(-11,-20);ctx.moveTo(15,-23);ctx.lineTo(11,-20);ctx.stroke()}
  ctx.restore();
 }
 // Equipment overlays follow the active loadout without replacing the base hero sprite.
 var gearDir=player.face||1,weaponGear=equipment&&equipment.weapon,armorGear=equipment&&equipment.armor;
 if(false&&weaponGear){
  var weaponColor=rarityColors[Math.max(0,Math.min(4,weaponGear.rarity||0))]||"#d8dce4";
  var isSpear=(weaponGear.name||"").toLowerCase().indexOf("thương")>=0;
  // Weapon pose is driven by the three-hit combo: dao sweeps through a broad arc,
  // spear extends into a forward thrust, and the third hit gets a decisive finish.
  var weaponStage=player.attackStage||1,weaponP=player.atk>0?Math.max(0,Math.min(1,attackProgress)):0;
  var weaponSwing=0,weaponReach=0;
  if(player.atk>0&&!player.skillCast){
   if(isSpear){weaponSwing=weaponStage===2?-.22:weaponStage===3?-.48:-.12;weaponSwing*=Math.sin(weaponP*Math.PI);weaponReach=(weaponStage===2?10:weaponStage===3?6:3)*Math.sin(weaponP*Math.PI)}
   else{var slashCurve=weaponStage===1?1:weaponStage===2?-1.12:1.42;weaponSwing=slashCurve*Math.sin(weaponP*Math.PI);weaponReach=(weaponStage===3?5:2)*Math.sin(weaponP*Math.PI)}
  }
  if(player.blocking)weaponSwing=-.72;
  if(player.dodgeTime>0)weaponSwing=.28*Math.sign(player.dodgeDir||gearDir);
  ctx.save();ctx.translate(x+16+gearDir*(15+weaponReach),y+18+bob);ctx.scale(gearDir,1);ctx.rotate(weaponSwing);
  ctx.shadowColor=weaponColor;ctx.shadowBlur=(weaponGear.rarity||0)>=3?12:5;
  ctx.lineCap="round";ctx.strokeStyle="#5a3928";
  if(isSpear){
   // Long spear: extended shaft and a clearly separated leaf-shaped spearhead.
   ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-5,13);ctx.lineTo(8,-39);ctx.stroke();
   ctx.fillStyle=weaponColor;ctx.strokeStyle="#252b36";ctx.lineWidth=1.2;
   ctx.beginPath();ctx.moveTo(7,-34);ctx.lineTo(1,-46);ctx.lineTo(11,-61);ctx.lineTo(17,-45);ctx.lineTo(12,-34);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle="#f8e8bb";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-1,-5);ctx.lineTo(13,-9);ctx.stroke();
  }else{
   // Dao: compact grip, crossguard and broad curved blade.
   ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-2,9);ctx.lineTo(2,-5);ctx.stroke();
   ctx.fillStyle=weaponColor;ctx.strokeStyle="#252b36";ctx.lineWidth=1.2;
   ctx.beginPath();ctx.moveTo(2,-4);ctx.quadraticCurveTo(10,-19,7,-34);ctx.lineTo(14,-40);ctx.lineTo(16,-23);ctx.lineTo(9,-3);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle="#f8e8bb";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,-3);ctx.lineTo(13,-7);ctx.stroke();
  }
  // Distinct finishing details: spear tassel vs. dao pommel and fuller.
  if(isSpear){
   ctx.strokeStyle="#a83e35";ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(5,-31);ctx.quadraticCurveTo(14,-28,17,-20);ctx.moveTo(7,-31);ctx.quadraticCurveTo(1,-25,3,-19);ctx.stroke();
   ctx.fillStyle="#e5c77c";ctx.beginPath();ctx.arc(1,10,2.8,0,Math.PI*2);ctx.fill();
  }else{
   ctx.strokeStyle="#f1d9a0";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(7,-8);ctx.quadraticCurveTo(12,-19,10,-30);ctx.stroke();
   ctx.fillStyle="#d7b66e";ctx.beginPath();ctx.arc(-2,10,3,0,Math.PI*2);ctx.fill();
  }
  if((weaponGear.rarity||0)>=3){ctx.globalAlpha=.55;ctx.fillStyle="#fff0bf";ctx.beginPath();ctx.arc(isSpear?11:-1,isSpear?-48:-25,2,0,Math.PI*2);ctx.fill()}
  // Combo-specific motion trail: broad crescent for dao, narrow thrust streak for spear.
  if(player.atk>0&&!player.skillCast){
   var trailP=Math.sin(weaponP*Math.PI),trailAlpha=(weaponStage===3?.62:.38)*trailP;
   ctx.save();ctx.globalAlpha=trailAlpha;ctx.strokeStyle=weaponColor;ctx.lineWidth=weaponStage===3?3.2:2.1;ctx.shadowColor=weaponColor;ctx.shadowBlur=10;
   ctx.beginPath();
   if(isSpear){ctx.moveTo(7,-43);ctx.lineTo(19+weaponReach,-57)}
   else{ctx.arc(2,-19,weaponStage===3?28:23,-1.18+weaponSwing,-.08+weaponSwing)}
   ctx.stroke();ctx.restore();
   if(weaponStage===3&&weaponP>.42&&weaponP<.82){ctx.save();ctx.globalAlpha=.7;ctx.fillStyle="#fff0bf";ctx.beginPath();ctx.arc(isSpear?18:15,isSpear?-55:-34,2.4,0,Math.PI*2);ctx.fill();ctx.restore()}
  }
  // Faction-specific weapon fittings: Shu jade knot, Wei iron bands, Wu wave guard.
  var wf=factionOf(weaponGear);if(wf){ctx.globalAlpha=.95;ctx.strokeStyle=wf.accent;ctx.fillStyle=wf.color;ctx.lineWidth=1.5;
   if(wf.id==="shu"){ctx.beginPath();ctx.arc(0,5,3.2,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-3,1);ctx.quadraticCurveTo(0,-3,3,1);ctx.stroke()}
   else if(wf.id==="wei"){ctx.fillRect(-3,3,7,3);ctx.strokeRect(-3,3,7,3);ctx.beginPath();ctx.moveTo(-4,-1);ctx.lineTo(4,-1);ctx.stroke()}
   else{ctx.beginPath();ctx.moveTo(-4,3);ctx.quadraticCurveTo(0,-1,4,3);ctx.quadraticCurveTo(0,7,-4,3);ctx.stroke();ctx.fillRect(-1,7,2,3)}
  }
  ctx.restore();
 }
 if(false&&armorGear){
  var armorColor=rarityColors[Math.max(0,Math.min(4,armorGear.rarity||0))]||"#d8dce4";
  var isPlate=(armorGear.name||"").toLowerCase().indexOf("hộ tâm")>=0;
  ctx.save();ctx.globalAlpha=.78;ctx.translate(x+16,y+19+bob);ctx.fillStyle=armorColor;ctx.strokeStyle="#252b36";ctx.lineWidth=1.5;
  ctx.shadowColor=armorColor;ctx.shadowBlur=(armorGear.rarity||0)>=3?9:3;
  if(isPlate){
   ctx.beginPath();ctx.moveTo(-12,-10);ctx.lineTo(-6,-15);ctx.lineTo(0,-11);ctx.lineTo(6,-15);ctx.lineTo(12,-10);ctx.lineTo(9,8);ctx.lineTo(0,13);ctx.lineTo(-9,8);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.globalAlpha=.72;ctx.beginPath();ctx.ellipse(0,-1,6,8,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else{
   ctx.beginPath();ctx.moveTo(-12,-10);ctx.lineTo(-6,-15);ctx.lineTo(0,-11);ctx.lineTo(6,-15);ctx.lineTo(12,-10);ctx.lineTo(9,8);ctx.lineTo(0,13);ctx.lineTo(-9,8);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.globalAlpha=.55;ctx.strokeStyle="#fff0c2";ctx.beginPath();ctx.moveTo(-8,-4);ctx.lineTo(8,5);ctx.stroke();
  }
  // Shoulder rivets and a central insignia make armor silhouettes easier to distinguish.
  ctx.globalAlpha=.9;ctx.fillStyle="#e6d1a0";ctx.beginPath();ctx.arc(-9,-8,1.7,0,Math.PI*2);ctx.arc(9,-8,1.7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=(armorGear.rarity||0)>=3?"#fff0bf":"#3b4653";ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(4,-1);ctx.lineTo(0,4);ctx.lineTo(-4,-1);ctx.closePath();ctx.fill();
  var armorFaction=factionOf(armorGear);
  if(armorFaction){ctx.save();ctx.globalAlpha=.95;ctx.fillStyle=armorFaction.color;ctx.strokeStyle=armorFaction.accent;ctx.lineWidth=.8;
   if(armorFaction.id==="shu"){ctx.beginPath();ctx.moveTo(0,-5.5);ctx.quadraticCurveTo(7,-1,0,6);ctx.quadraticCurveTo(-7,-1,0,-5.5);ctx.fill();ctx.stroke()}
   else if(armorFaction.id==="wei"){ctx.fillRect(-5,-5,10,11);ctx.strokeRect(-5,-5,10,11)}
   else{ctx.beginPath();ctx.moveTo(-6,-3);ctx.quadraticCurveTo(0,-7,6,-3);ctx.lineTo(4,5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.stroke()}
   ctx.fillStyle="#17212b";ctx.font="bold 6px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(armorFaction.mark.charAt(0),0,1);ctx.restore()}
  ctx.restore();
 }
 // Helmet, boots and jewelry are restrained overlays, aligned to the hero's animated body.
 var helmetGear=equipment&&equipment.helmet,bootsGear=equipment&&equipment.boots;
 var ringGear=equipment&&equipment.ring,amuletGear=equipment&&equipment.amulet;
 function gearTint(g){return rarityColors[Math.max(0,Math.min(4,(g&&g.rarity)||0))]||"#d8dce4"}
 if(false&&helmetGear){
  var hc=gearTint(helmetGear),helmetName=(helmetGear.name||"").toLowerCase();
  var bamboo=helmetName.indexOf("nón trúc")>=0;
  ctx.save();ctx.translate(x+16,y-8+bob);ctx.scale(gearDir,1);
  ctx.fillStyle=hc;ctx.strokeStyle="#252b36";ctx.lineWidth=1.7;ctx.shadowColor=hc;ctx.shadowBlur=(helmetGear.rarity||0)>=3?11:4;
  if(bamboo){
   // Nón lá/trúc: wide conical brim with a raised crown and woven ribs.
   ctx.beginPath();ctx.moveTo(-17,2);ctx.quadraticCurveTo(-12,-1,-8,-6);ctx.lineTo(-3,-13);ctx.lineTo(2,-16);ctx.lineTo(7,-10);ctx.lineTo(12,-3);ctx.quadraticCurveTo(16,0,18,2);ctx.quadraticCurveTo(0,6,-17,2);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.globalAlpha=.72;ctx.strokeStyle="#fff0c2";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-12,2);ctx.lineTo(2,-13);ctx.moveTo(-5,3);ctx.lineTo(4,-14);ctx.moveTo(4,3);ctx.lineTo(7,-9);ctx.stroke();
  }else{
   // War helmet: cheek guards, brow band and a short crest.
   ctx.beginPath();ctx.moveTo(-13,3);ctx.lineTo(-12,-7);ctx.lineTo(-5,-13);ctx.lineTo(5,-13);ctx.lineTo(12,-6);ctx.lineTo(14,3);ctx.lineTo(9,8);ctx.lineTo(7,1);ctx.lineTo(-8,1);ctx.lineTo(-9,8);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle="#b94b3d";ctx.beginPath();ctx.moveTo(-2,-12);ctx.quadraticCurveTo(1,-22,7,-17);ctx.lineTo(4,-11);ctx.closePath();ctx.fill();
   ctx.strokeStyle="#fff0c2";ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-9,2);ctx.lineTo(10,2);ctx.stroke();
  }
  var helmetFaction=factionOf(helmetGear);
  if(helmetFaction){ctx.fillStyle=helmetFaction.color;ctx.strokeStyle=helmetFaction.accent;ctx.lineWidth=1;
   if(helmetFaction.id==="shu"){ctx.beginPath();ctx.moveTo(0,-1);ctx.lineTo(-5,-7);ctx.lineTo(0,-5);ctx.lineTo(5,-7);ctx.closePath();ctx.fill();ctx.stroke()}
   else if(helmetFaction.id==="wei"){ctx.fillRect(-4,-3,8,5);ctx.strokeRect(-4,-3,8,5)}
   else{ctx.beginPath();ctx.moveTo(-5,-2);ctx.quadraticCurveTo(0,-8,5,-2);ctx.lineTo(0,4);ctx.closePath();ctx.fill();ctx.stroke()}
  }
  ctx.restore();
 }
 if(false&&bootsGear){
  var bc=gearTint(bootsGear),bootName=(bootsGear.name||"").toLowerCase(),clothBoot=bootName.indexOf("ủng vải")>=0;
  ctx.save();ctx.translate(x+16,y+43+bob);ctx.scale(gearDir,1);ctx.fillStyle=bc;ctx.strokeStyle="#222a34";ctx.lineWidth=1.2;ctx.shadowColor=bc;ctx.shadowBlur=(bootsGear.rarity||0)>=3?8:2;
  if(clothBoot){
   // Soft cloth wraps: narrow ankle bands and flexible low soles.
   ctx.beginPath();ctx.moveTo(-12,-5);ctx.lineTo(-6,-5);ctx.lineTo(-5,2);ctx.lineTo(1,4);ctx.lineTo(1,7);ctx.lineTo(-13,7);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(5,-5);ctx.lineTo(11,-5);ctx.lineTo(12,7);ctx.lineTo(0,7);ctx.lineTo(0,4);ctx.lineTo(5,2);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle="#ead7b0";ctx.lineWidth=1;for(var wi=0;wi<3;wi++){ctx.beginPath();ctx.moveTo(-11+wi*2,-2);ctx.lineTo(-5+wi*2,-1);ctx.moveTo(5+wi*2,-2);ctx.lineTo(11+wi*2,-1);ctx.stroke()}
  }else{
   // Military boots: taller armored shins, straps and reinforced toes.
   ctx.beginPath();ctx.moveTo(-12,-9);ctx.lineTo(-5,-10);ctx.lineTo(-4,2);ctx.lineTo(2,4);ctx.lineTo(2,7);ctx.lineTo(-13,7);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(5,-10);ctx.lineTo(12,-9);ctx.lineTo(13,7);ctx.lineTo(0,7);ctx.lineTo(0,4);ctx.lineTo(5,2);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle="#fff0c2";ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-10,-5);ctx.lineTo(-4,-4);ctx.moveTo(6,-5);ctx.lineTo(12,-4);ctx.stroke();
  }
  var bootFaction=factionOf(bootsGear);if(bootFaction){ctx.strokeStyle=bootFaction.accent;ctx.fillStyle=bootFaction.color;ctx.lineWidth=1.4;ctx.globalAlpha=.95;
   if(bootFaction.id==="shu"){ctx.beginPath();ctx.moveTo(-11,-1);ctx.quadraticCurveTo(-7,-5,-3,-1);ctx.moveTo(5,-1);ctx.quadraticCurveTo(9,-5,12,-1);ctx.stroke()}
   else if(bootFaction.id==="wei"){ctx.strokeRect(-10,-4,6,3);ctx.strokeRect(5,-4,6,3)}
   else{ctx.beginPath();ctx.moveTo(-11,1);ctx.quadraticCurveTo(-7,-3,-3,1);ctx.quadraticCurveTo(1,5,5,1);ctx.quadraticCurveTo(9,-3,12,1);ctx.stroke()}
  }
  ctx.restore();
 }
 if(false&&amuletGear){
  var ac=gearTint(amuletGear);ctx.save();ctx.translate(x+16,y+21+bob);ctx.globalAlpha=.9;ctx.strokeStyle=ac;ctx.lineWidth=1.6;ctx.shadowColor=ac;ctx.shadowBlur=(amuletGear.rarity||0)>=2?10:4;
  ctx.beginPath();ctx.moveTo(-4,-5);ctx.lineTo(0,3);ctx.lineTo(4,-5);ctx.stroke();ctx.fillStyle=ac;ctx.beginPath();ctx.arc(0,4,3.2,0,Math.PI*2);ctx.fill();
  var amf=factionOf(amuletGear);if(amf){ctx.strokeStyle=amf.color;ctx.lineWidth=1.2;ctx.beginPath();if(amf.id==="shu"){ctx.moveTo(-2,4);ctx.lineTo(0,1);ctx.lineTo(2,4)}else if(amf.id==="wei"){ctx.rect(-2,2,4,4)}else{ctx.arc(0,4,2,0,Math.PI)}ctx.stroke()}
  ctx.restore();
 }
 if(false&&ringGear){
  var rc=gearTint(ringGear);ctx.save();ctx.translate(x+16+gearDir*13,y+23+bob);ctx.globalAlpha=.9;ctx.strokeStyle=rc;ctx.lineWidth=2;ctx.shadowColor=rc;ctx.shadowBlur=(ringGear.rarity||0)>=2?9:3;ctx.beginPath();ctx.arc(0,0,3.2,0,Math.PI*2);ctx.stroke();ctx.restore();
 }
 // Secondary accessory motion follows the same action state as the body pose.
 // A small pendant sway and ring glint add life without changing equipment stats.
 var accessoryMotion=(moving?Math.sin(runPhase*1.7)*1.8:Math.sin(now/310)*.55)+(air?(player.vy||0)*-.004:0)+(player.dodgeTime>0?Math.sign(player.vx||gearDir)*2.2:0)+(player.atk>0?Math.sin(attackProgress*Math.PI)*1.4:0);
 if(false&&amuletGear){
  var pendColor=gearTint(amuletGear),pendSwing=Math.max(-5,Math.min(5,accessoryMotion));
  ctx.save();ctx.translate(x+16,y+21+bob);ctx.rotate(pendSwing*.025);ctx.globalAlpha=.72;ctx.strokeStyle=pendColor;ctx.lineWidth=1.15;ctx.shadowColor=pendColor;ctx.shadowBlur=(amuletGear.rarity||0)>=3?7:2;
  ctx.beginPath();ctx.moveTo(-3,-2);ctx.quadraticCurveTo(-1,2+pendSwing*.25,pendSwing*.45,5+pendSwing*.3);ctx.stroke();
  ctx.fillStyle=pendColor;ctx.beginPath();ctx.arc(pendSwing*.45,5+pendSwing*.3,1.5,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 if(false&&ringGear){
  var ringGlint=gearTint(ringGear);ctx.save();ctx.translate(x+16+gearDir*13,y+23+bob);ctx.globalAlpha=.35+.25*Math.abs(Math.sin(now/130+accessoryMotion));ctx.fillStyle=ringGlint;ctx.shadowColor=ringGlint;ctx.shadowBlur=7;ctx.beginPath();ctx.arc(2+accessoryMotion*.12,-2,1.25,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 // Equipment resonance: matching rarity across equipped slots unlocks a cosmetic set aura.
 var rarityCounts=[0,0,0,0,0],equippedCount=0;
 Object.keys(equipment||{}).forEach(function(slot){var piece=equipment[slot];if(piece&&!boCua(piece)){var rr=Math.max(0,Math.min(4,Number(piece.rarity)||0));rarityCounts[rr]++;equippedCount++}});
 var resonanceRarity=-1,resonanceCount=0;
 for(var ri=0;ri<rarityCounts.length;ri++){if(rarityCounts[ri]>resonanceCount){resonanceCount=rarityCounts[ri];resonanceRarity=ri}}
 if(resonanceCount>=2&&!pheHien()){ // mỗi lúc chỉ một aura
  var resonanceColor=rarityColors[resonanceRarity]||"#d8dce4",resonancePower=resonanceCount>=6?3:resonanceCount>=4?2:1;
  ctx.save();ctx.globalAlpha=.16+.06*Math.sin(now/260);ctx.strokeStyle=resonanceColor;ctx.lineWidth=resonancePower===3?3:2;ctx.shadowColor=resonanceColor;ctx.shadowBlur=resonancePower===3?20:resonancePower===2?13:7;
  ctx.beginPath();ctx.ellipse(x+16,y+47+bob,25+resonancePower*3,5+resonancePower,0,0,Math.PI*2);ctx.stroke();
  if(resonancePower>=2){ctx.globalAlpha=.25+.12*Math.sin(now/190);ctx.beginPath();ctx.arc(x+16,y+12+bob,25+Math.sin(now/330)*2,Math.PI*1.08,Math.PI*1.92);ctx.stroke()}
  if(resonancePower>=2){
   // Four-piece resonance adds four cardinal sigils around the hero.
   for(var sig=0;sig<4;sig++){var sa=now/900+sig*Math.PI/2;var sx=x+16+Math.cos(sa)*31,sy=y+16+bob+Math.sin(sa)*22;ctx.save();ctx.translate(sx,sy);ctx.rotate(sa);ctx.globalAlpha=.38+.18*Math.sin(now/210+sig);ctx.fillStyle=resonanceColor;ctx.strokeStyle=resonanceColor;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-3.5);ctx.lineTo(3,0);ctx.lineTo(0,3.5);ctx.lineTo(-3,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  }
  if(resonancePower>=3){
   // Six-piece resonance adds a rotating constellation and a second halo.
   ctx.globalAlpha=.2+.1*Math.sin(now/170);ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x+16,y+16+bob,34,25,now/1800,0,Math.PI*2);ctx.stroke();
   for(var orb=0;orb<6;orb++){var oa=now/520+orb*Math.PI/3;var ox=x+16+Math.cos(oa)*31,oy=y+17+bob+Math.sin(oa)*23;ctx.globalAlpha=.5+.2*Math.sin(now/130+orb);ctx.fillStyle=resonanceColor;ctx.beginPath();ctx.arc(ox,oy,2.2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.22;ctx.beginPath();ctx.moveTo(x+16,y+17+bob);ctx.lineTo(ox,oy);ctx.stroke()}
  }
  ctx.restore();
  if(resonanceCount>=4){ctx.save();ctx.globalAlpha=.9;ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillStyle=resonanceColor;ctx.shadowColor="#000";ctx.shadowBlur=4;ctx.fillText((resonanceCount>=6?"CỘNG HƯỞNG VIÊN MÃN ×":"CỘNG HƯỞNG ×")+resonanceCount,x+16,y-30+bob);ctx.restore()}
 }
 // Faction set resonance: cosmetic-only aura based on equipped allegiance.
 var factionSet=equippedFactionSet();
 if(factionSet&&factionSet.id!=="shu"&&!pheHien()&&!boAura()){ // 2–3 món; từ 4 món thì dùng drawPheAura hoặc aura của bộ
  var ff=factionSet.def,fc=factionSet.count,fp=fc>=6?3:fc>=4?2:1;
  // Faction uniform silhouette: cosmetic mantle, shoulder plates and waist sash.
  // The three factions use different geometry so a completed set reads as a distinct outfit.
  ctx.save();ctx.globalAlpha=.2+.08*Math.sin(now/210);ctx.strokeStyle=ff.color;ctx.shadowColor=ff.color;ctx.shadowBlur=fp*7;ctx.lineWidth=fp;
  ctx.beginPath();ctx.ellipse(x+16,y+15+bob,24+fp*5,31+fp*3,0,0,Math.PI*2);ctx.stroke();
  ctx.globalAlpha=.55+.18*Math.sin(now/170);ctx.fillStyle=ff.accent;
  var marks=fc>=6?6:fc>=4?4:2;
  for(var fm=0;fm<marks;fm++){var fa=now/850+fm*Math.PI*2/marks;var fx=x+16+Math.cos(fa)*(29+fp*3),fy=y+15+bob+Math.sin(fa)*(34+fp*2);ctx.beginPath();ctx.arc(fx,fy,fc>=6?2.7:2,0,Math.PI*2);ctx.fill()}
  if(fc>=4){ctx.globalAlpha=.8;ctx.font="bold 8px GD Icon,Be Vietnam Pro,system-ui";ctx.textAlign="center";ctx.fillStyle=ff.accent;ctx.shadowBlur=5;ctx.fillText(ff.mark,x+16,y-39+bob)}
  ctx.restore();
 }
 if(moving&&!air&&Math.abs(player.vx)>40&&Math.floor(now/95)%3===0){
  ctx.save();ctx.globalAlpha=.18;ctx.fillStyle="#e9d4a2";ctx.fillRect(x+(player.vx>0?2:23),y+43,5,2);ctx.fillRect(x+(player.vx>0?10:30),y+46,3,2);ctx.restore();
 }
 if(player.skillCast){
  var sc=player.skillCast,sp=Math.max(0,Math.min(1,sc.elapsed/sc.duration)),charge=Math.min(1,sc.elapsed/sc.impact),dir=sc.face||1;
  ctx.save();ctx.translate(x+16,y+9);ctx.globalAlpha=.25+.55*Math.sin(sp*Math.PI);
  if(knAnh(sc.id)){if(!sc.resolved)veKnGom(skillById[sc.id],charge,dir)}else{
  ctx.strokeStyle=skillColor(sc.id);
  ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=18;ctx.lineWidth=sc.id==="roar"?4:3;
  ctx.beginPath();ctx.arc(0,0,18+charge*28,-Math.PI*.8,Math.PI*.8);ctx.stroke();
  if(sc.id==="phoenix"){
   ctx.globalAlpha=.65*Math.sin(sp*Math.PI);ctx.fillStyle="#ff9b43";
   for(var fi=0;fi<7;fi++){var fa=fi*.9+performance.now()/90;ctx.beginPath();ctx.arc(Math.cos(fa)*25,Math.sin(fa)*17,2+(fi%3),0,Math.PI*2);ctx.fill()}
  }else if(sc.id==="roar"){
   ctx.globalAlpha=.45*Math.sin(sp*Math.PI);ctx.beginPath();ctx.arc(0,0,24+charge*60,0,Math.PI*2);ctx.stroke()
  }}
  ctx.restore();
 }
 if(false){
  var p=Math.max(0,Math.min(1,attackProgress)),a=Math.sin(p*Math.PI),dir=player.attackFacing||player.face||1;
  ctx.save();ctx.translate(x+16,y+17);if(dir<0)ctx.scale(-1,1);
  ctx.globalAlpha=a*.72;ctx.shadowColor="#ff9c39";ctx.shadowBlur=20;
  ctx.strokeStyle="#fff1b2";ctx.lineWidth=player.attackStage===3?6:3;
  ctx.beginPath();ctx.arc(7,0,player.attackStage===3?66:54,-1.05,.58);ctx.stroke();
  ctx.globalAlpha=a*.38;ctx.strokeStyle="#ff812f";ctx.lineWidth=player.attackStage===3?13:8;
  ctx.beginPath();ctx.arc(7,0,player.attackStage===3?61:49,-.96,.52);ctx.stroke();
  ctx.globalAlpha=a*.8;ctx.fillStyle="#ffe9a2";
  for(var sp=0;sp<5;sp++){var ang=-.8+sp*.29;ctx.fillRect(42+Math.cos(ang)*12,-17+Math.sin(ang)*15,3,3)}
  ctx.restore();
  drawWeaponTrail(x+16,y+17,dir,p,player.attackStage===3?1.45:1.0,player.attackStage===3?"#ff9a37":"#ffd16b");
  if(p>.36&&p<.66){ctx.save();ctx.globalAlpha=(1-Math.abs(p-.51)*3.2)*.5;ctx.fillStyle="#fff2c4";ctx.fillRect(x+(dir>0?36:-18),y-3,38,42);ctx.restore()}
 }
 // Defensive combat readability: shield posture and directional guard arc.
 // Perfect-guard timing uses the existing guardAge window; no combat values are changed.
 if(player.blocking){
  var guardDir=player.face||1,guardPerfect=guardAge<=.18;
  var guardPulse=.5+.5*Math.sin(now/(guardPerfect?42:115));
  ctx.save();ctx.translate(x+16+guardDir*13,y+7+bob);ctx.scale(guardDir,1);
  ctx.globalAlpha=guardPerfect ? .9 : .58;ctx.strokeStyle=guardPerfect?"#fff0a6":"#9fc5dc";
  ctx.fillStyle=guardPerfect?"rgba(255,225,142,.12)":"rgba(115,170,205,.10)";
  ctx.lineWidth=guardPerfect?3:2;ctx.shadowColor=guardPerfect?"#ffe39a":"#8fc5e8";ctx.shadowBlur=guardPerfect?15:7;
  ctx.beginPath();ctx.moveTo(-3,-23);ctx.quadraticCurveTo(19,-20,23,0);ctx.quadraticCurveTo(19,20,-3,23);ctx.quadraticCurveTo(5,0,-3,-23);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.globalAlpha=guardPerfect ? .85 : .42;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(8,0,guardPerfect?23+guardPulse*2:19,-1.05,1.05);ctx.stroke();
  if(guardPerfect){
   // Brief golden parry glint while the existing perfect-guard window is active.
   ctx.globalAlpha=.55+.35*guardPulse;ctx.fillStyle="#fff4bd";ctx.shadowBlur=18;
   for(var gp=0;gp<3;gp++){var ga=-.55+gp*.55;ctx.beginPath();ctx.arc(17+Math.cos(ga)*10,Math.sin(ga)*15,2.1,0,Math.PI*2);ctx.fill()}
  }
  ctx.restore();
 }
}
function drawMobFallback(m,x,y){return; /* legacy renderer disabled */
 var phase=m.movePhase||0,moving=Math.abs(m.x-(m.lastDrawX===undefined?m.x:m.lastDrawX))>.12;
 m.lastDrawX=m.x;var dead=m.hp<=0,fade=Math.min(1,(m.deadAt||0)/.42);
 var yy=y-(dead?fade*8:Math.sin(phase*12+m.home)*(moving?2.4:1));
 var dir=m.face||-1,wind=m.attackState==="windup",strike=m.attackState==="strike";
 var skin="#d9a07b",coat=m.type===0?"#8e3840":m.type===1?"#6c4d3d":"#365c70";
 var trim=m.type===0?"#d7a75b":m.type===1?"#e2c16d":"#8de5db";
 ctx.save();
 if(dead){ctx.globalAlpha=1-fade;ctx.translate(x+m.w/2,y+22);ctx.rotate(dir*fade*.85);ctx.translate(-(x+m.w/2),-(y+22))}
 if(m.hitFlash>0&&!dead){ctx.shadowColor="#fff0c9";ctx.shadowBlur=15}
 // Shadow and boots.
 ctx.globalAlpha*=.9;ctx.fillStyle="#080d15";ctx.beginPath();ctx.ellipse(x+m.w/2,yy+44,m.w*.58,5,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 rect(x+5,yy+34,10,10,"#28313c");rect(x+m.w-15,yy+34,10,10,"#28313c");
 rect(x+3,yy+41,13,5,"#916342");rect(x+m.w-16,yy+41,13,5,"#916342");
 // Coat silhouette, shoulder plates and chest armor.
 ctx.fillStyle=coat;ctx.strokeStyle="#2a2631";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(x+7,yy+16);ctx.lineTo(x+13,yy+12);ctx.lineTo(x+m.w-13,yy+12);ctx.lineTo(x+m.w-6,yy+18);ctx.lineTo(x+m.w-9,yy+37);ctx.lineTo(x+8,yy+37);ctx.closePath();ctx.fill();ctx.stroke();
 rect(x+8,yy+20,m.w-16,4,trim);rect(x+10,yy+27,m.w-20,3,"#d0a56a");
 for(var r=0;r<3;r++)for(var c=0;c<3;c++){
  var sx=x+10+c*((m.w-25)/3),sy=yy+22+r*4;
  ctx.fillStyle=(r+c)%2?"#c89a5a":"#6e5140";ctx.fillRect(sx,sy,Math.max(3,(m.w-29)/3),3);
  ctx.fillStyle="#f3d99b";ctx.fillRect(sx+1,sy,2,1);
 }
 // Shoulder guards with rivets.
 pathMob([[x+1,yy+16],[x+5,yy+10],[x+14,yy+13],[x+15,yy+24],[x+7,yy+27],[x+1,yy+23]],trim,"#f5d58c");
 pathMob([[x+m.w-14,yy+13],[x+m.w-5,yy+10],[x+m.w,yy+17],[x+m.w-2,yy+24],[x+m.w-10,yy+26]],trim,"#f5d58c");
 // Head / face.
 ctx.fillStyle=skin;ctx.strokeStyle="#51363a";ctx.lineWidth=1.5;
 ctx.beginPath();ctx.ellipse(x+m.w/2,yy+9,m.w*.31,11,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.fillStyle="#28232c";ctx.beginPath();ctx.moveTo(x+6,yy+5);ctx.lineTo(x+10,yy-2);ctx.lineTo(x+m.w-10,yy-2);ctx.lineTo(x+m.w-6,yy+7);ctx.lineTo(x+m.w/2,yy+4);ctx.closePath();ctx.fill();
 rect(x+m.w*.31,yy+8,4,2,"#211b22");rect(x+m.w*.61,yy+8,4,2,"#211b22");
 rect(x+m.w/2-4,yy+14,8,2,"#75433e");
 // Faction-specific headgear and spectral details.
 if(m.type===0){
  pathMob([[x+6,yy+2],[x+12,yy-7],[x+m.w-8,yy-5],[x+m.w-4,yy+3],[x+20,yy+1]],"#a62e3d","#e8b96d");
  rect(x+5,yy+1,12,4,"#e0bd77");
  // Ragged bandit scarf.
  ctx.fillStyle="#a52f3b";ctx.beginPath();ctx.moveTo(x+5,yy+18);ctx.lineTo(x-7,yy+30);ctx.lineTo(x+8,yy+27);ctx.lineTo(x+17,yy+21);ctx.fill();
 }else if(m.type===1){
  pathMob([[x+5,yy+2],[x+3,yy-8],[x+12,yy-5],[x+17,yy-13],[x+21,yy-5],[x+m.w-7,yy-7],[x+m.w-4,yy+3]],"#b78a43","#ffe6a0");
  rect(x+m.w/2-5,yy-3,10,6,"#6e3740");
  ellipseMob(x+m.w/2,yy,3,2,"#ffe9a7");
 }else{
  ctx.globalAlpha=.82;ctx.shadowColor="#7affec";ctx.shadowBlur=13;
  pathMob([[x+5,yy+3],[x+8,yy-9],[x+17,yy-13],[x+m.w-9,yy-7],[x+m.w-4,yy+5],[x+m.w/2,yy+1]],"#285969","#9afff0");
  ctx.globalAlpha=1;rect(x+8,yy+8,5,3,"#c6ffff");rect(x+m.w-13,yy+8,5,3,"#c6ffff");
  ctx.strokeStyle="#8cf4e6";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+7,yy+30);ctx.quadraticCurveTo(x-4,yy+39,x+3,yy+45);ctx.moveTo(x+m.w-7,yy+30);ctx.quadraticCurveTo(x+m.w+5,yy+39,x+m.w-2,yy+45);ctx.stroke();
 }
 // Weapon arm and highly legible faction weapon silhouettes.
 var wx=x+(dir>0?m.w-2:2);ctx.save();ctx.translate(wx,yy+26);ctx.scale(dir,1);ctx.rotate(wind?-.55:strike?.38:0);
 rect(-8,-3,20,6,"#54352c");for(var w=0;w<4;w++)rect(-5+w*4,-4,2,8,"#d8b36d");
 if(m.type===1){
  pathMob([[12,-11],[20,-15],[27,-9],[29,0],[25,11],[17,14],[12,8]],"#d1a45a","#fff0b4");
  var g=ctx.createLinearGradient(25,-13,48,13);g.addColorStop(0,"#fff");g.addColorStop(.5,"#a8c5d0");g.addColorStop(1,"#526f7e");
  pathMob([[25,-11],[40,-9],[51,0],[40,11],[25,12]],g,"#f8ffff");
  ctx.strokeStyle="#d8b56b";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(29,0);ctx.quadraticCurveTo(39,-6,46,0);ctx.stroke();
 }else if(m.type===2){
  ctx.strokeStyle="#a8fff1";ctx.lineWidth=5;ctx.beginPath();ctx.arc(28,0,12,-1.35,1.35);ctx.stroke();
  ctx.strokeStyle="#e8ffff";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(28,0,12,-1.35,1.35);ctx.stroke();
  pathMob([[25,-3],[43,-2],[49,0],[43,3],[25,3]],"#a8fff1","#efffff");
  ctx.globalAlpha=.7;ellipseMob(28,0,4,4,"#55c9c1");ctx.globalAlpha=1;
 }else{
  pathMob([[15,-8],[22,-10],[25,-4],[25,4],[22,10],[15,8]],"#b98c4c","#f8dda0");
  var sg=ctx.createLinearGradient(24,-7,50,7);sg.addColorStop(0,"#fff");sg.addColorStop(.5,"#bcd6df");sg.addColorStop(1,"#5e7e8c");
  pathMob([[24,-6],[42,-3],[51,0],[42,4],[24,6]],sg,"#fff");
  ctx.strokeStyle="#fff";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(27,-2);ctx.lineTo(45,0);ctx.stroke();
 }
 ctx.restore();
 // Health bar styled as a small parchment-backed meter.
 if(!dead){
  ctx.fillStyle="#211c26";ctx.fillRect(x,yy-18,m.w,6);
  ctx.fillStyle="#6d2a35";ctx.fillRect(x+1,yy-17,m.w-2,4);
  var hpw=(m.w-2)*Math.max(0,m.hp/m.max);
  ctx.fillStyle=m.type===2?"#73e5d5":"#e66b58";ctx.fillRect(x+1,yy-17,hpw,4);
  ctx.fillStyle="#ffe0a0";ctx.fillRect(x+1,yy-18,Math.max(0,hpw),1);
 }
 ctx.restore();
}


// v5.11: procedural pixel-art monster asset renderer.
// Each region/type pair has its own silhouette, palette, armor and weapon.

function monsterAnimState(m,moving,strike,attackP,now,dead){
 var t=(m.animTime||0),state=dead?"death":strike?"attack":m.attackState==="windup"?"windup":moving?"run":"idle";
 var rate=state==="run"?8.5:state==="attack"?13:state==="death"?5:state==="windup"?4:2.4;
 var frame=Math.floor(t*rate+(m.home||0)*.013);
 var frames=state==="run"?6:state==="attack"?5:state==="death"?4:state==="windup"?3:4;
 return {state:state,frame:frame%frames,progress:state==="death"?Math.min(1,(m.deadAt||0)/.42):state==="attack"?Math.min(1,attackP):0,phase:t};
}

function drawMonsterAssetLayer(m,moving,strike,attackP,dir,now,dead,fade){
 var region=currentMap,role=m.type||0;
 var anim=monsterAnimState(m,moving,strike,attackP,now,dead);
 var sets={
  0:{name:"Đào Nguyên",body:"#8f4c32",light:"#e2b477",dark:"#39251f",cloth:"#a53b32",metal:"#b78b58",glow:"#ffb45c"},
  1:{name:"Trác Quận",body:"#34557b",light:"#a9c4dc",dark:"#17283f",cloth:"#315b91",metal:"#9bb6c9",glow:"#83d7ff"},
  2:{name:"Hắc Phong",body:"#49365d",light:"#b59acb",dark:"#1d1729",cloth:"#6d347f",metal:"#82718f",glow:"#d36cff"},
  3:{name:"Quan Độ",body:"#76513a",light:"#e0bd80",dark:"#30251e",cloth:"#9b633b",metal:"#b9a17b",glow:"#f0b45b"},
  4:{name:"Hứa Xương",body:"#713d4b",light:"#e8c4a0",dark:"#2d202b",cloth:"#a33c4a",metal:"#c2a17f",glow:"#ff7f88"},
  5:{name:"Hổ Lao",body:"#4c5665",light:"#d2c7a8",dark:"#202632",cloth:"#36445c",metal:"#b5a98b",glow:"#e5c36b"},
  6:{name:"U Minh Trúc Lâm",body:"#315d4d",light:"#acd1a0",dark:"#172e2b",cloth:"#2d765d",metal:"#8eb89c",glow:"#8cf0b4"},
  7:{name:"Tần Lăng",body:"#6a5947",light:"#d9c39b",dark:"#302a29",cloth:"#75634c",metal:"#b7a17c",glow:"#d7b77a"},
  8:{name:"Xích Viêm",body:"#913f2c",light:"#ffc36a",dark:"#351d20",cloth:"#b84c2e",metal:"#d28b55",glow:"#ff693c"},
  9:{name:"Giang Lăng",body:"#386b78",light:"#b9d8d8",dark:"#1c3541",cloth:"#2d7184",metal:"#91c4ca",glow:"#73e9ef"},
  10:{name:"Xích Bích",body:"#8c3e32",light:"#ffd17b",dark:"#321e22",cloth:"#b34835",metal:"#c68d69",glow:"#ff633e"},
  11:{name:"Lư Sơn",body:"#557b68",light:"#d9e2bd",dark:"#293e42",cloth:"#477d72",metal:"#a8c5a2",glow:"#b5f0c9"},
  12:{name:"Lạc Dương",body:"#66515a",light:"#e3a16e",dark:"#302b36",cloth:"#81505a",metal:"#b69a85",glow:"#ff9b68"},
  13:{name:"Vạn Quỷ Uyên",body:"#49365f",light:"#d6a5ff",dark:"#211b39",cloth:"#673b83",metal:"#9380ad",glow:"#d36cff"},
  14:{name:"Thiên Môn",body:"#95834d",light:"#fff0b4",dark:"#443d42",cloth:"#b79b4e",metal:"#e0d3a0",glow:"#ffe77a"}
 };
 var p=sets[region]||{body:"#62616b",light:"#d1c3a3",dark:"#25242d",cloth:"#65505a",metal:"#a6a0a5",glow:"#c3b2d8"};
 var step=moving?Math.sin(anim.phase*10.5+(m.home||0))*5:Math.sin(anim.phase*2.8+(m.home||0))*.8;
 var attack=strike?Math.sin(Math.min(1,attackP)*Math.PI):0;
 var runLean=moving?Math.sin(anim.phase*10.5+(m.home||0))*.045:0;
 var windPose=m.attackState==="windup"?-.16:0;
 var deathRoll=dead?Math.min(1,(m.deadAt||0)/.42)*.95:0;
 var skin=region===2?"#b8a4c8":region===1?"#d7b995":"#d9a078";
 ctx.save();
 ctx.rotate(runLean+windPose+(dead?deathRoll*(dir>0?1:-1):0));
 // silhouette / ground shadow
 ctx.globalAlpha=dead?1-fade:1;
 ctx.fillStyle="#121018";ctx.beginPath();ctx.ellipse(0,10,22,5,0,0,Math.PI*2);ctx.fill();
 // legs and boots
 ctx.fillStyle=p.dark;ctx.fillRect(-12, -8+step,9,17);ctx.fillRect(3,-8-step,9,17);
 ctx.fillStyle=p.metal;ctx.fillRect(-14,5+step,12,5);ctx.fillRect(2,5-step,13,5);
 // torso and shoulder silhouette
 ctx.fillStyle=p.body;
 ctx.beginPath();ctx.moveTo(-15,-35);ctx.lineTo(-10,-43);ctx.lineTo(9,-43);ctx.lineTo(16,-34);ctx.lineTo(13,-9);ctx.lineTo(-13,-9);ctx.closePath();ctx.fill();
 ctx.fillStyle=p.cloth;ctx.fillRect(-11,-28,22,14);
 ctx.fillStyle=p.light;ctx.fillRect(-4,-30,8,3);ctx.fillRect(-2,-24,4,7);
 ctx.strokeStyle=p.dark;ctx.lineWidth=2;ctx.strokeRect(-13,-35,26,25);
 // Regional faction insignia: visual shorthand for each territory.
 ctx.fillStyle=p.glow;
 if(region===3) {ctx.fillRect(-3,-27,6,6);ctx.fillRect(-1,-31,2,14)}
 else if(region===4||region===12) {ctx.fillRect(-5,-29,10,3);ctx.fillRect(-2,-26,4,8)}
 else if(region===5||region===10) {ctx.beginPath();ctx.moveTo(0,-32);ctx.lineTo(5,-25);ctx.lineTo(0,-18);ctx.lineTo(-5,-25);ctx.fill()}
 else if(region===6||region===11) {ctx.beginPath();ctx.moveTo(0,-32);ctx.lineTo(5,-23);ctx.lineTo(0,-26);ctx.lineTo(-5,-20);ctx.fill()}
 else if(region===7||region===13) {ctx.fillRect(-2,-31,4,13);ctx.fillRect(-6,-27,12,3)}
 else if(region===8||region===14) {ctx.beginPath();ctx.arc(0,-24,5,0,Math.PI*2);ctx.fill()}
 else if(region===9) {ctx.fillRect(-5,-28,10,3);ctx.fillRect(-2,-25,4,8)}
 // shoulder armor varies by faction and role
 ctx.fillStyle=role===2?p.metal:p.cloth;
 if(role===2){ctx.fillRect(-19,-39,13,12);ctx.fillRect(8,-39,13,12);ctx.fillStyle=p.light;ctx.fillRect(-18,-39,4,3);ctx.fillRect(12,-39,4,3)}
 else{ctx.beginPath();ctx.moveTo(-17,-37);ctx.lineTo(-8,-42);ctx.lineTo(-4,-33);ctx.lineTo(-14,-28);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(17,-37);ctx.lineTo(8,-42);ctx.lineTo(4,-33);ctx.lineTo(14,-28);ctx.closePath();ctx.fill()}
 // head
 ctx.fillStyle=skin;ctx.fillRect(-8,-54,16,14);
 ctx.fillStyle="#211a1a";ctx.fillRect(-8,-57,16,6);ctx.fillRect(-7,-42,4,3);ctx.fillRect(3,-42,4,3);
 ctx.fillStyle="#f4e1b8";ctx.fillRect(-5,-49,3,2);ctx.fillRect(3,-49,3,2);
 // faction-specific headgear
 if(region===0){
  if(role===0){ctx.fillStyle="#9b3029";ctx.fillRect(-10,-59,20,5);ctx.fillRect(4,-62,7,4)}
  else if(role===1){ctx.fillStyle="#b78b42";ctx.fillRect(-15,-57,30,3);ctx.fillRect(-8,-62,16,4)}
  else{ctx.fillStyle="#4b3027";ctx.fillRect(-12,-61,24,7);ctx.fillStyle="#d2a45b";ctx.fillRect(-3,-64,6,5)}
 }else if(region===1){
  ctx.fillStyle=role===2?"#a9c4dc":"#315b91";ctx.fillRect(-10,-61,20,8);ctx.fillRect(-14,-54,28,3);
  ctx.fillStyle="#d5e6f2";ctx.fillRect(-2,-66,4,9);
 }else if(region===2||region>=6){
  ctx.fillStyle=p.dark;ctx.fillRect(-11,-60,22,9);ctx.fillRect(-15,-54,30,4);
  ctx.fillStyle=p.glow;ctx.fillRect(-2,-64,4,8);
  if(role===2){ctx.fillStyle=p.glow;ctx.fillRect(-7,-49,3,2);ctx.fillRect(4,-49,3,2)}
  if(region===6||region===11){ctx.fillStyle=p.cloth;ctx.beginPath();ctx.moveTo(-9,-56);ctx.lineTo(-17,-69);ctx.lineTo(-3,-61);ctx.lineTo(0,-73);ctx.lineTo(5,-61);ctx.lineTo(17,-69);ctx.lineTo(9,-55);ctx.fill()}
  if(region===7||region===13){ctx.fillStyle=p.glow;ctx.fillRect(-13,-48,3,3);ctx.fillRect(10,-48,3,3)}
  if(region===14){ctx.fillStyle=p.light;ctx.fillRect(-3,-69,6,13);ctx.fillRect(-14,-56,28,3)}
 }else{
  // Distinct military, imperial and battlefield crests for the remaining regions.
  ctx.fillStyle=p.cloth;ctx.fillRect(-11,-60,22,8);ctx.fillRect(-15,-54,30,4);
  ctx.fillStyle=p.metal;ctx.fillRect(-2,-65,4,10);
  if(region===3||region===5||region===10){ctx.fillStyle=p.light;ctx.fillRect(-17,-53,34,3);ctx.fillRect(-2,-70,4,9)}
  if(region===4||region===12){ctx.fillStyle=p.glow;ctx.fillRect(8,-66,3,12);ctx.fillRect(-12,-49,4,8)}
  if(region===8){ctx.fillStyle=p.glow;ctx.fillRect(-2,-72,4,12);ctx.fillRect(-15,-57,5,4);ctx.fillRect(10,-57,5,4)}
  if(region===9){ctx.fillStyle=p.light;ctx.fillRect(-13,-56,26,3);ctx.fillRect(-2,-66,4,8)}
 }
 // role-specific weapon and offhand
 if(role===0){
  ctx.save();ctx.translate(13,-24);ctx.rotate(-.18-attack*1.15+(anim.state==="windup"?-.45:0));
  ctx.fillStyle="#69452e";ctx.fillRect(-2,-2,4,20);ctx.fillStyle=p.metal;
  ctx.beginPath();ctx.moveTo(-2,-2);ctx.lineTo(0,-25);ctx.lineTo(5,-30);ctx.lineTo(4,-2);ctx.closePath();ctx.fill();
  ctx.fillStyle=p.light;ctx.fillRect(0,-23,3,12);
  if(region===8||region===10){ctx.shadowColor=p.glow;ctx.shadowBlur=9;ctx.fillStyle=p.glow;ctx.fillRect(-1,-27,5,5);ctx.shadowBlur=0}
  ctx.restore();
 }else if(role===1){
  ctx.save();ctx.translate(13,-25);ctx.strokeStyle=p.metal;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(0,0,14,-1.1,1.1);ctx.stroke();ctx.strokeStyle=p.light;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(6,-13);ctx.lineTo(6,13);ctx.stroke();
  if(anim.state==="windup"){ctx.strokeStyle=p.glow;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(5,-2);ctx.lineTo(25,-2);ctx.stroke()}
  if(strike){ctx.strokeStyle=p.glow;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(5,-2);ctx.lineTo(28,-2);ctx.stroke()}ctx.restore();
 }else{
  // heavy guard / occult caster: broad shield and glowing hand sigil
  ctx.save();ctx.translate(-1,0);ctx.rotate(strike?-.3*attack:anim.state==="windup"?.18:0);
  ctx.fillStyle=p.dark;ctx.beginPath();ctx.moveTo(-20,-32);ctx.lineTo(-31,-28);ctx.lineTo(-30,-7);ctx.lineTo(-20,0);ctx.lineTo(-11,-8);ctx.lineTo(-11,-27);ctx.closePath();ctx.fill();
  ctx.strokeStyle=p.metal;ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=p.glow;ctx.beginPath();ctx.arc(18,-27,4+attack*2,0,Math.PI*2);ctx.fill();
  ctx.shadowColor=p.glow;ctx.shadowBlur=10;ctx.fillRect(16,-36,3,7);ctx.shadowBlur=0;ctx.restore();
 }
 // frame-specific details and attack wind-up and hit spark are aligned to the actual attack pose
 if(strike){ctx.globalAlpha=.45+attack*.45;ctx.strokeStyle=p.glow;ctx.lineWidth=2.5;ctx.shadowColor=p.glow;ctx.shadowBlur=8;ctx.beginPath();ctx.arc(8,-24,23,-.9,.8);ctx.stroke()}
 if(m.hitFlash>0&&!dead&&!ddMucCua(m)){ctx.globalAlpha=.5;ctx.fillStyle="#fff8dc";ctx.fillRect(-19,-62,39,73)}
 ctx.restore();
}

var BANDIT_F={"idle":[[0,0,64,111,43],[66,0,64,113,42],[132,0,64,113,41],[198,0,62,110,41]],"run":[[262,0,82,101,49],[346,0,91,102,55],[439,0,87,94,53],[528,0,76,102,44],[606,0,80,104,48],[688,0,77,104,45]],"attack":[[767,0,77,107,38],[846,0,92,107,60],[0,115,95,109,59],[97,115,143,95,33],[242,115,136,95,33],[380,115,73,107,38]],"hit":[[455,115,89,96,44],[546,115,88,88,44]],"death":[[636,115,73,109,46],[711,115,85,94,53],[798,115,102,82,61],[902,115,113,62,66],[0,226,135,47,79]]},BANDIT_REF=111,banditImg=new Image();banditImg.src="@@anh/chung/banditImg.webp@@";
function drawBanditSprite(m,x,y){
 if(m.type!==0||!banditImg.complete||!banditImg.naturalWidth)return false;
 var now=performance.now(),dead=m.hp<=0,st=m.attackState,a="idle",i;
 if(m._bx!==undefined&&Math.abs(m.x-m._bx)>.05)m._moved=now;m._bx=m.x;
 if(dead){a="death";i=Math.min(4,Math.floor((m.deadAt||0)/.14))}
 else if(m.hitFlash>0){a="hit";i=m.hitFlash>.08?1:0}
 else if(st){a="attack";if(st==="windup")i=Math.min(2,Math.floor((m.attackElapsed||0)/classicWindup(m)*3));else if(st==="strike")i=(m.attackElapsed||0)<.11?3:4;else i=5}
 else if(now-(m._moved||-999)<120){a="run";i=Math.floor(now/95+m.home)%6}
 else i=Math.floor(now/220+m.home)%4;
 var f=BANDIT_F[a][i],k=(tinhAnh(m)?86:72)/BANDIT_REF,cx=x+m.w/2,fy=y+m.h+1;
 ctx.save();
 ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(cx,fy-1,tinhAnh(m)?26:20,4,0,0,Math.PI*2);ctx.fill();
 if(dead)ctx.globalAlpha=Math.max(0,Math.min(1,(1-(m.deadAt||0))/.25));
 ctx.translate(cx,fy);if((m.face||-1)<0)ctx.scale(-1,1);
 ddThan(m,function(){blit(banditImg,f,k)});
 ctx.restore();
 if(!dead){ddTren(function(){ctx.save();var top=fy-(tinhAnh(m)?86:72)-9,bw=tinhAnh(m)?58:44;
  ctx.fillStyle="#170e0f";khungVe(cx-bw/2-1,top-1,bw+2,tinhAnh(m)?9:7);ctx.fillStyle=tinhAnh(m)?"#ffbd4a":"#ed6758";mauVe(cx-bw/2,top,bw*Math.max(0,m.hp/m.max),tinhAnh(m)?7:5);
  ctx.textAlign="center";ctx.font="bold 9px GD Icon,Be Vietnam Pro,system-ui";ctx.fillStyle="#ffe6a6";
  if(tinhAnh(m))ctx.fillText("TINH ANH",cx,top-4);
  if(st==="windup")ctx.fillText("ĐỠ / NÉ",cx,top-(tinhAnh(m)?14:4));
  ctx.restore();});}
 return true;
}
var anhCho=[],anhNhap=null;
function newImg(s){var i=new Image();i.src=s;anhCho.push(i);return i}
function anhSan(){ // mỗi khung một ảnh, tấm lớn trước; bỏ qua tranh truyện khổ lớn
 anhCho.sort(function(a,b){return a.naturalWidth*a.naturalHeight-b.naturalWidth*b.naturalHeight});
 for(;;){var i=anhCho.pop();if(!i){qdNhuom("b",banditImg);qdNhuom("s",SPR.shield.img);qdNhuom("a",SPR.archer.img);return}if(!i.naturalWidth){anhCho.push(i);return}if(i.naturalWidth===1560)continue;
  if(!anhNhap){var c=document.createElement("canvas");c.width=c.height=1;anhNhap=c.getContext("2d");anhNhap.imageSmoothingEnabled=false}
  anhNhap.drawImage(i,0,0,1,1,0,0,1,1);return}
}

