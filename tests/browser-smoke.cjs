"use strict";
const fs=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const raw=fs.readFileSync(path.join(__dirname,"..","starfall-guardians-round2.html"),"utf8");
const anchor='const Ci=Et.scene.getScene("PauseUIScene");';
assert.equal(raw.split(anchor).length,2,"unique test instrumentation anchor");
// Only the loopback test response is instrumented; the shipped HTML is unchanged.
const html=raw.replace(anchor,'window.__sfSmoke=Et;'+anchor);
const server=http.createServer((req,res)=>{
  if(req.url!=="/game.html"){res.writeHead(404);res.end();return;}
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"});res.end(html);
});
(async()=>{
  let browser,passed=0;
  try{
    await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve)});
    browser=await chromium.launch({headless:true,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
    const page=await browser.newPage({viewport:{width:1280,height:720}});
    const errors=[];page.on("pageerror",e=>{errors.push(e.message);console.error("PAGE ERROR",e.stack||e.message)});
    const check=(value,label)=>{assert.ok(value,label);passed++;console.log("PASS "+label)};
    const ready=async key=>page.waitForFunction(k=>{const g=window.__sfSmoke;return g?.scene?.isActive(k)&&!!g.scene.getScene(k)?.player},key,{timeout:20000});
    await page.goto("http://127.0.0.1:"+server.address().port+"/game.html");
    await page.locator("#start-btn").waitFor({state:"visible",timeout:25000});
    check(await page.locator("canvas").count()>0,"canvas boot and title");
    await page.locator("#sf7-difficulty").selectOption("easy");
    await page.locator("#sf7-quality").selectOption("medium");
    check(await page.evaluate(()=>JSON.parse(localStorage.getItem("starfall.save.v2")).difficulty==="easy"),"difficulty persisted");
    await page.reload();
    await page.locator("#start-btn").waitFor({state:"visible",timeout:25000});
    check(await page.locator("#sf7-difficulty").inputValue()==="easy"&&await page.locator("#sf7-quality").inputValue()==="medium","settings survive reload");
    await page.locator("#start-btn").click();
    await page.waitForFunction(()=>{const g=window.__sfSmoke;return g?.scene?.isActive("CharacterSelectScene")&&g.scene.getScene("CharacterSelectScene").characterSprites?.length===3},null,{timeout:15000});
    check(true,"character select");
    await page.keyboard.down("Enter");
    await page.waitForFunction(()=>window.__sfSmoke.scene.getScene("CharacterSelectScene").isSelecting,null,{timeout:4000}).catch(async()=>{console.log("Keyboard selection state",await page.evaluate(()=>{const s=window.__sfSmoke.scene.getScene("CharacterSelectScene");return {active:s.sys.isActive(),enter:!!s.enterKey,selected:s.selectedCharacterIndex,focus:document.activeElement?.tagName}}));});
    await page.keyboard.up("Enter");
    try{await ready("Level1Scene")}catch(e){console.error("Scene diagnostic",await page.evaluate(()=>window.__sfSmoke.scene.getScenes(false).map(s=>({key:s.sys.settings.key,status:s.sys.settings.status,active:s.sys.settings.active,player:!!s.player,selecting:s.isSelecting,fade:s.cameras.main?.fadeEffect?.isRunning}))));throw e}
    check(await page.evaluate(()=>window.__sfSmoke.scene.getScene("Level1Scene").progression.livesLeft===3),"campaign level one");
    await page.waitForFunction(()=>{const p=window.__sfSmoke.scene.getScene("Level1Scene").player;return p.body?.onFloor()&&!p.isDead},null,{timeout:10000});
    const before=await page.evaluate(()=>window.__sfSmoke.scene.getScene("Level1Scene").player.x);
    await page.keyboard.down("d");
    await page.waitForFunction(x=>window.__sfSmoke.scene.getScene("Level1Scene").player.x>x+25,before,{timeout:5000});
    await page.keyboard.up("d");check(true,"keyboard movement");
    await page.keyboard.press("c");
    await page.waitForFunction(()=>window.__sfSmoke.scene.getScene("Level1Scene").player.dashReadyAt>0,null,{timeout:5000});check(true,"dash activated");
    await page.waitForFunction(()=>{const s=window.__sfSmoke.scene.getScene("Level1Scene");return s.time.now>s.player.dashUntil},null,{timeout:5000});
    await page.keyboard.press("2");
    await page.waitForFunction(()=>window.__sfSmoke.scene.getScene("Level1Scene").heroId==="tempest",null,{timeout:5000});check(true,"hero swap");
    await page.keyboard.press("Escape");
    await page.waitForFunction(()=>window.__sfSmoke.scene.isActive("PauseUIScene"),null,{timeout:5000});
    await page.keyboard.press("Enter");await ready("Level1Scene");check(true,"pause and resume");
    // Boot other scenes independently; this is not a full campaign playthrough.
    const boot=async (from,to,mode="campaign")=>{await page.evaluate(({from,to,mode})=>{const g=window.__sfSmoke;g.scene.stop("UIScene");g.scene.stop(from);g.registry.set("missionMode",mode);g.scene.start(to)}, {from,to,mode});await ready(to)};
    await boot("Level1Scene","Level2Scene");
    check(await page.evaluate(()=>{const s=window.__sfSmoke.scene.getScene("Level2Scene");return s.levelNumber===2&&s.levelLayout.some(p=>Math.abs((s.getLevelConfig().width-120)-p.x)<p.width/2)}),"Starhold boot and exit landing");
    await boot("Level2Scene","Level3Scene");
    check(await page.evaluate(()=>{const s=window.__sfSmoke.scene.getScene("Level3Scene");return s.boss?.health>0&&s.levelLayout.some(p=>p.x===s.bossArenaX&&p.width===s.bossArenaWidth)}),"boss scene and arena");
    await boot("Level3Scene","Level1Scene","trial");
    check(await page.evaluate(()=>{const s=window.__sfSmoke.scene.getScene("Level1Scene");return s.runMode==="trial"&&s.progression.livesLeft===1&&s.player.damageMultiplier===1}),"trial boot and fixed loadout");
    check(errors.length===0,"no uncaught browser errors: "+errors.join("; "));
    console.log("PASS: "+passed+" browser smoke checks");
  }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
