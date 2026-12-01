"use strict";
const fs=require("node:fs");
const path=require("node:path");
function runRegression(html) {
  let passed=0;
  const check=(condition,label)=>{if(!condition)throw Error("FAIL: "+label);passed++};
  const between=(start,end)=>{const i=html.indexOf(start),j=html.indexOf(end,i+start.length);if(i<0||j<i)throw Error("Missing source anchors: "+start+" -> "+end);return html.slice(i,j)};
  const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
  check(scripts.length===2,"two inline scripts");
  for(const m of scripts){new Function(m[1]);check(true,"inline script syntax")}
  const mem=new Map(),bt={get:k=>mem.get(k)??null,set:(k,v)=>mem.set(k,String(v))};
  const configs=between("ys={maxHP:","const StarfallProgressV6=").replace(/^ys=/,"const ys=");
  const statics=between("static normalizeSidegrades(raw){","save(){vt.save(this.saveData)}");
  const save=new Function("bt",configs+"class vt{"+statics+"}return vt")(bt);
  check(save.load().difficulty==="normal","save default");mem.set("starfall.save.v2","{bad");check(save.load().totalCoins===0,"malformed JSON");
  mem.set("starfall.save.v1",JSON.stringify({version:1,bestTime:{Level1Scene:12000},totalCoins:55}));check(save.load().completedLevels.Level1Scene===true,"legacy migration");
  const s=save.normalizeSave({version:2,totalCoins:-2,difficulty:"bad",relics:{Level1Scene:9},upgrades:{maxHP:100,damage:-1},bestGrade:{Level1Scene:"X"},sidegrades:{owned:{aegis:true,tempo:true,titan:true},equipped:{aegis:"wide",tempo:"cycle",titan:"plate"}},lore:JSON.parse('{"__proto__":true,"valid-id":true}')});
  check(s.totalCoins===0&&s.difficulty==="normal","numeric and enum validation");
  check(s.relics.Level1Scene===3&&s.upgrades.maxHP===3&&!s.upgrades.damage,"upgrade/relic bounds");
  check(!s.bestGrade.Level1Scene,"grade validation");check(Object.keys(s.sidegrades.equipped).length===2,"sidegrade cap");check(s.lore["valid-id"]&&!Object.hasOwn(s.lore,"__proto__"),"lore safety");
  const fakeWindow={addEventListener(){},removeEventListener(){}},eventTarget={on(){},off(){},once(){}},keyboard={on(){},off(){}};
  let pad=null,swaps=0;
  const inputClass=new Function("window","navigator","st",between("const pe={left:","const me=new WeakMap")+"return Ws")(fakeWindow,{getGamepads:()=>[pad]},{Scenes:{Events:{SHUTDOWN:"shutdown"}}});
  const scene={events:eventTarget,input:{keyboard},cycleHero(){swaps++}},input=new inputClass(scene),key=code=>({code,preventDefault(){}});
  input.handleKeyDown(key("KeyA"));check(input.isDown("left")&&input.justPressed("left"),"keyboard press");input.endFrame();input.setActionDown("left",true);check(!input.justPressed("left"),"independent source edge");input.setActionDown("left",false);check(input.isDown("left"),"touch release preserves keyboard");input.handleKeyUp(key("KeyA"));check(input.justReleased("left"),"last source release");input.reset();check(!input.isDown("left")&&!input.justReleased("left"),"blur reset");
  pad={connected:true,mapping:"standard",axes:[.8,0],buttons:Array.from({length:16},()=>({pressed:false}))};pad.buttons[4].pressed=true;pad.buttons[5].pressed=true;input.pollGamepad();check(input.isDown("right")&&input.justPressed("dash")&&swaps===1,"gamepad mapping");input.endFrame();input.pollGamepad();check(swaps===1&&!input.justPressed("dash"),"held buttons");pad=null;input.pollGamepad();check(input.justReleased("dash")&&!input.isDown("right"),"disconnect");input.destroy(scene);
  const combat=new Function(between("const StarfallCombatV4=","class Ze extends")+"return StarfallCombatV4")();
  const hero={active:true,state:"idle",body:{onFloor:()=>true}};check(combat.canDash(hero,1),"dash ready");check(!combat.canDash({...hero,dashReadyAt:2},1),"dash cooldown");check(!combat.canDash({...hero,isFlying:true},1),"flight excluded");check(!combat.canDash({...hero,airDashUsed:true,body:{onFloor:()=>false}},1),"one air dash");check(!combat.canDash({...hero,state:"ultimate"},1),"ultimate excluded");
  const enemy={};combat.recordHit(enemy,"arc",100,0);check(combat.relayBonus(enemy,"arc",200,30)===0,"same hero");check(combat.relayBonus(enemy,"tempest",200,30)===6,"alternating relay");check(combat.relayBonus(enemy,"tempest",200,100)===12,"relay cap");combat.recordHit(enemy,"tempest",200,6);check(combat.relayBonus(enemy,"bulwark",300,30)===0,"relay cooldown");check(combat.relayBonus(enemy,"bulwark",3000,30)===0,"relay expiry");
  const director=new Function(between("const StarfallDirectorV5=","const be=[")+"return StarfallDirectorV5")();
  check(director.profile("hard").slots===2&&director.profile("hard",true).slots===1,"attack slots");
  const platforms=[{x:400,y:650,width:600},{x:1400,y:700,width:600},{x:2200,y:600,width:500}],bounds={left:0,right:2500},formation=[{type:"sentinel",offsetX:0,offsetY:0},{type:"ripper",offsetX:150,offsetY:-150},{type:"swarmer",offsetX:300,offsetY:0}];
  const plan=director.plan(formation,platforms,bounds,850,1500);check(plan.length===3&&plan.every(e=>director.groundAt(platforms,e.x)),"safe formation");check(plan.every(e=>e.x>=45&&e.x<=2455),"world bounds");check(director.plan(formation,[],bounds,850,1500).length===0,"no terrain");check(JSON.stringify(plan)===JSON.stringify(director.plan(formation,platforms,bounds,850,1500)),"determinism");
  const progress=new Function(between("const StarfallProgressV6=","const StarfallTrialsV8=")+"return StarfallProgressV6")();
  const retry=progress.retryState({livesLeft:2,deaths:1,coins:90,score:99,relicIds:[1,1,2,4],missionTimeMs:9000,damageTaken:20});
  check(retry.livesLeft===2&&retry.deaths===1,"retry lives");check(retry.coins===0&&retry.score===0,"no retry farming");check(retry.relicsThisLevel===2,"relic deduplication");check(retry.missionTimeMs===9000&&retry.damageTaken===20,"retry cumulative stats");
  const trials=new Function("bt",between("const StarfallTrialsV8=","class vt{")+"return StarfallTrialsV8")(bt);
  check(!trials.unlocked("Level2Scene",{}),"locked trial");check(trials.unlocked("Level1Scene",{completedLevels:{Level1Scene:true}}),"unlocked trial");
  const campaignBefore=mem.get("starfall.save.v2");
  check(trials.record("Level1Scene","normal",100123,10).newBest,"first record");check(!trials.record("Level1Scene","normal",110000,0).newBest,"slower record");check(trials.record("Level1Scene","normal",90000,30).best.timeMs===90000,"improved record");check(trials.best("Level1Scene","hard")===null,"difficulty separate");check(trials.format(123456)==="2:03.45","timer format");check(!trials.record("bad","normal",10,0).newBest,"bad level");check(mem.get("starfall.save.v2")===campaignBefore,"campaign isolation");
  check(html.includes('id="time-trial-btn"')&&html.includes('id="sf7-quality"'),"menu controls");
  check(html.includes('x:this.bossArenaX,y:800,width:O'),"boss floor centered");
  check(html.includes('x:3630,y:700,width:740'),"Starhold exit landing");
  return passed;
}

const html=fs.readFileSync(path.join(__dirname,"..","starfall-guardians-round2.html"),"utf8");
console.log("PASS: "+runRegression(html)+" regression assertions");
