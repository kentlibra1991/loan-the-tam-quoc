// Chạy thử nhanh: mở game, vào chơi, bật Auto tới khi hạ được quái, báo mọi lỗi JavaScript.
//   python3 cong_cu/dung.py --thu && node cong_cu/thu_nhanh.js        (cả 10 nhân vật, mỗi người một map)
//   node cong_cu/thu_nhanh.js 3 16                                    (nhân vật 3, map 16)
// Cần Playwright: npm install --no-save playwright && npx playwright install chromium
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const RA = path.join(__dirname, "..", "ra"), FILE = path.join(RA, "game_thu.html");
if (!fs.existsSync(FILE)) { console.error("Chưa có ra/game_thu.html. Chạy: python3 cong_cu/dung.py --thu"); process.exit(1); }
const [nvChon, mapChon] = process.argv.slice(2).map(Number);
// Mỗi nhân vật một map khác nhau để phủ được nhiều map nhất
const MAP_MAU = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 10, 6: 16, 7: 13, 8: 14, 9: 3, 10: 2 };
const viec = nvChon ? [[nvChon, mapChon >= 0 ? mapChon : MAP_MAU[nvChon]]] : Object.entries(MAP_MAU).map(([n, m]) => [+n, m]);

async function thu(nv, map) {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 900, height: 420 }, hasTouch: true });
    const loi = [];
    p.on("pageerror", e => loi.push(e.message + " " + ((e.stack || "").split("\n")[1] || "").trim()));
    p.on("console", m => { if (m.type() === "error" && !/net::|Failed to load/.test(m.text())) loi.push(m.text().slice(0, 300)); });
    await p.addInitScript(n => localStorage.setItem("tamquoc_o_dang_choi", String(n)), nv);
    await p.goto("file://" + FILE);
    await p.waitForFunction(() => window.__ev && !document.querySelector("#mdTai:not(.xong)"), null, { timeout: 90000 });
    const ev = s => p.evaluate(s => { const r = window.__ev(s); return r === undefined ? null : r; }, s);
    await ev('moDau=1;huongDan=0;tenNV=tenNV||"Thử";mdVaoChoi();0');
    await p.waitForTimeout(800);
    await ev(`closeDialog();lenhDatCap(70);skillDefs.forEach(function(d){learnedSkills[d.id]=d.max});
      skillSlots=oTrong();skillDefs.filter(function(d){return d.kind==="active"}).forEach(function(d,i){if(i<12)assignSkillSlot(d.id,i)});
      character.int=character.str=character.dex=character.vit=150;refreshVitals();
      QUESTS.forEach(function(q){questState[q.id]={s:"done",c:q.goals.map(function(g){return g.n})}});mapUnlocked=function(){return true};gmImmortal=true;
      if(currentMap!==${map})changeMap(${map});spawnMobs();player.x=map().width/2;autoFarmTargetMap=${map};setAutoCombat(true);0`);
    // Tự bước đồng hồ game (30 khung mỗi giây) để kết quả không phụ thuộc máy nhanh hay chậm.
    // Dừng khi đã hạ 3 quái, tối đa 60 giây game.
    await p.evaluate(() => { window.requestAnimationFrame = () => 0; window.__t = performance.now(); performance.now = () => window.__t; });
    for (let i = 0; i < 60; i++) {
      await ev("for(var i=0;i<30;i++){window.__t+=33;last=window.__t-33;loop(window.__t)}0");
      if (await ev("kills>=3")) break;
    }
    const kq = await ev("({nv:NV,map:currentMap,ha:kills,quai:mobs.length,loi:getComputedStyle(document.getElementById('errWrap')).display!=='none'})");
    await p.screenshot({ path: path.join(RA, `thu_nv${nv}_map${map}.png`) });
    if (kq.nv !== nv) loi.push("sai nhân vật: " + kq.nv);
    if (kq.map !== map) loi.push("sai map: " + kq.map);
    if (!kq.ha) loi.push("Auto không hạ được quái nào");
    if (kq.loi) loi.push("game hiện bảng báo lỗi");
    return { nv, map, ha: kq.ha, loi: [...new Set(loi)] };
  } catch (e) { return { nv, map, ha: 0, loi: [e.message.slice(0, 300)] }; }
  finally { await b.close(); }
}

(async () => {
  let hong = 0;
  for (let i = 0; i < viec.length; i += 2) {
    for (const r of await Promise.all(viec.slice(i, i + 2).map(v => thu(...v)))) {
      if (r.loi.length) hong++;
      console.log(`${r.loi.length ? "HỎNG" : "ĐẠT "} nhân vật ${r.nv}, map ${r.map}: hạ ${r.ha} quái${r.loi.map(l => "\n   " + l).join("")}`);
    }
  }
  process.exit(hong ? 1 : 0);
})();
