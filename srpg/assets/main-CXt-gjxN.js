const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl_session-CfEAs30z.js","./shaders-Dloa3xct.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var Ds=Object.defineProperty;var $s=(s,e,t)=>e in s?Ds(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>$s(s,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";const Ns="modulepreload",Vs=function(s,e){return new URL(s,e).href},ms={},hs=function(e,t,r){let c=Promise.resolve();if(t&&t.length>0){let a=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};const _=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),v=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));c=a(t.map(f=>{if(f=Vs(f,r),f in ms)return;ms[f]=!0;const u=f.endsWith(".css"),B=u?'[rel="stylesheet"]':"";if(!!r)for(let C=_.length-1;C>=0;C--){const S=_[C];if(S.href===f&&(!u||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${B}`))return;const x=document.createElement("link");if(x.rel=u?"stylesheet":Ns,u||(x.as="script"),x.crossOrigin="",x.href=f,v&&x.setAttribute("nonce",v),document.head.appendChild(x),u)return new Promise((C,S)=>{x.addEventListener("load",C),x.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${f}`)))})}))}function n(a){const _=new Event("vite:preloadError",{cancelable:!0});if(_.payload=a,window.dispatchEvent(_),!_.defaultPrevented)throw a}return c.then(a=>{for(const _ of a||[])_.status==="rejected"&&n(_.reason);return e().catch(n)})},dt={crisp_mosaic:{label:"Crisp Mosaic",cfg:{faceContrast:.5,triOutline:.78,triLines:.14,metallicGlint:.9,celContrast:.24,contactShadow:.72,colorVibrance:1.08,slashArc:1.15,charScale:1}},tactics_ink:{label:"Tactics Ink",cfg:{faceContrast:.68,triOutline:.98,triLines:.24,metallicGlint:.78,celContrast:.78,contactShadow:.78,colorVibrance:1.16,slashArc:1.35,charScale:1}},tri_lattice:{label:"Tri Lattice",cfg:{faceContrast:.6,triOutline:.84,triLines:.58,metallicGlint:.82,celContrast:.42,contactShadow:.68,colorVibrance:1.12,slashArc:1.1,charScale:1}},clean_flat:{label:"Clean Flat",cfg:{faceContrast:.3,triOutline:.3,triLines:0,metallicGlint:.48,celContrast:.06,contactShadow:.62,colorVibrance:1,slashArc:.9,charScale:1}}},ws={...dt.crisp_mosaic.cfg},Ai=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],He=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],Me=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],Xs={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},Ys=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","🌀 ROLL","🧗 MANTLE","🏊 SWIM"],Zs=1,qs=2,js=4,Ks=8,Js=16,Qs=32,er=64,ps=128,xs=256,vs={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class Ei{constructor(e,t){l(this,"e");l(this,"handle");l(this,"overlayPtr");l(this,"terrainPtr");l(this,"unitsPtr");l(this,"hudPtr");l(this,"assetMetaPtr");l(this,"assetMetaLen",0);l(this,"instOutPtr");l(this,"sumOutPtr");l(this,"lightsOutPtr");l(this,"evOutPtr");l(this,"impactOutPtr");l(this,"tlMetaPtr");this.e=e,typeof e.__wasm_call_ctors=="function"&&e.__wasm_call_ctors(),this.handle=e.sim_create(t),this.overlayPtr=e.blood_alloc(256,16)>>>0,this.terrainPtr=e.blood_alloc(1024,16)>>>0,this.unitsPtr=e.blood_alloc(512*4,16)>>>0,this.hudPtr=e.blood_alloc(144,16)>>>0,this.assetMetaPtr=e.blood_alloc(320*4,16)>>>0,this.instOutPtr=e.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=e.blood_alloc(16,16)>>>0,this.lightsOutPtr=e.blood_alloc(512,16)>>>0,this.evOutPtr=e.blood_alloc(256,16)>>>0,this.impactOutPtr=e.blood_alloc(768,16)>>>0,this.tlMetaPtr=e.blood_alloc(640*4,16)>>>0}static async tryLoad(e,t=0){try{const r=await fetch(e);if(!r.ok)return null;const c=await r.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(c,{}),a=n.exports;return!a.sim_create||!a.blood_alloc||!a.sim_step?null:new Ei(a,t)}catch(r){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",r),null}}uploadAssetMeta(e){const t=Math.min(80,e.length),r=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,t*4);for(let c=0;c<t;c++){const n=e[c];r[c*4+0]=n.voxelOffset>>>0,r[c*4+1]=n.voxelCount>>>0,r[c*4+2]=n.originX>>>0,r[c*4+3]=n.originZ>>>0}this.assetMetaLen=t*4}reset(e){this.e.sim_reset(this.handle,e)}step(e,t,r,c=0){return this.e.sim_step(this.handle,e,t,r,c|0)|0}selectHero(e){return this.e.sim_select_hero(this.handle,e|0)!==0}setStrategy(e,t){return this.e.sim_set_strategy(this.handle,e|0,t|0)!==0}startAction(e,t,r=-1,c=!1){return this.e.sim_start_action(this.handle,e,t,r|0,c?1:0)!==0}castMagic(e,t,r){return this.e.sim_cast_magic(this.handle,e|0,t,r)!==0}updateCastTarget(e,t){return this.e.sim_update_cast_target(this.handle,e,t)!==0}castBlast(e,t,r,c){const n=this.e.sim_cast_blast(this.handle,e,t,r,c|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(e,t=0){this.e.sim_set_sandbox(this.handle,e?1:0,t|0)}setSandboxRealtime(e){this.e.sim_set_sandbox_realtime(this.handle,e?1:0)}setBulletTime(e){return this.e.sim_set_bullet_time(this.handle,e?1:0)!==0}toggleBulletTime(){return this.e.sim_toggle_bullet_time(this.handle)!==0}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(e){this.e.sim_set_tuning(this.handle,e.moveSpeed,e.sprintMult,e.jumpForce,e.gravity,e.accelGround,e.dashSpeed,e.climbSpeed,e.windupScale)}readTimelineMeta(){const e=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,e*4),r=[];for(let c=0;c<e;c++){const n=c*4;r.push({idx:c,round:Math.round(t[n+0]),elapsedS:t[n+1],eventTag:Math.round(t[n+2]),selectedIdx:Math.round(t[n+3])})}return r}scrubTimeline(e){return this.e.sim_scrub_timeline(this.handle,e|0)|0}rewindToTimeline(e){return this.e.sim_rewind_to_timeline(this.handle,e|0)!==0}drainImpacts(){const e=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.impactOutPtr,e*8),r=[];for(let c=0;c<e;c++){const n=c*8;r.push({cx:t[n+0],cy:t[n+1],cz:t[n+2],dirX:t[n+3],dirZ:t[n+4],radius:t[n+5],elemCode:Math.round(t[n+6]),kind:Math.round(t[n+7])})}return r}packGpuInstances(e,t,r,c,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const a=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,e>>>0,t>>>0,r>>>0,c>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,_=this.e.memory.buffer,m=new Uint32Array(_,this.sumOutPtr,3);return{view:new Uint32Array(_,this.instOutPtr,a*8),count:a,maxVox:m[1]||128,totalVox:m[2]||0}}packGpuLights(e,t,r){const c=this.e.sim_pack_lights(e>>>0,t>>>0,r,this.lightsOutPtr,128)>>>0;return{view:new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128),count:c}}drainCollapses(){const e=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),r=[];for(let c=0;c<e;c++)r.push({cx:t[c*4],cz:t[c*4+1],radius:t[c*4+2],isTower:t[c*4+3]>.5});return r}drainBlasts(){const e=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),r=[];for(let c=0;c<e;c++)r.push({cx:t[c*4],cz:t[c*4+1],radius:t[c*4+2],elemCode:Math.round(t[c*4+3])});return r}readPackedGpuBuffer(e){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const t=this.e.memory.buffer,r=new Uint32Array(t,this.overlayPtr,64);e.set(r,0);const c=new Uint8Array(t,this.terrainPtr,1024);for(let n=0;n<256;n++)e[64+n]=(c[n*4+0]|c[n*4+1]<<8|c[n*4+2]<<16|c[n*4+3]<<24)>>>0}readUnits(){const e=this.e.sim_read_units(this.handle,this.unitsPtr,512),t=new Float32Array(this.e.memory.buffer,this.unitsPtr,e*16),r=[];for(let c=0;c<e;c++){const n=c*16,a=Math.round(t[n+14]),_=a>=100;r.push({posX:t[n+0],posZ:t[n+1],facingAngle:t[n+2],team:Math.round(t[n+3]),role:Math.round(t[n+4]),chp:Math.round(t[n+5]),mhp:Math.round(t[n+6]),alive:t[n+7]>.5,castRem:t[n+8],castTotal:t[n+9],castElem:Math.round(t[n+10]),maxHp:Math.round(t[n+11]),turnStamLeft:t[n+12],turnStamMax:t[n+13],isSubunit:_,commanderIdx:_?a-100:-1,cmdRating:_?0:a,strategy:Math.round(t[n+15])})}return r}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,34);const e=new Int32Array(this.e.memory.buffer,this.hudPtr,34);return{round:e[0],timeLeftMs:e[1],timeMaxMs:e[2],sandCharges:e[3],sandMax:e[4],selectedIdx:e[5],aliveHeroes:e[6],aliveEnemies:e[7],timeFlowing:e[8]!==0,activeCastRemMs:e[9],collapsedMask:e[10]>>>0,checkpointCount:e[11],activeProjectiles:e[12],activeEnemyCasts:e[13],activeCastTotalMs:e[14],activeRole:e[15],activeMoveState:e[16],activeStamina:e[17],activeAltY:e[18],activeSide:e[19],activeTurnStamMs:e[20],activeTurnStamMaxMs:e[21],activeGuardState:e[22],lastCombatEvent:e[23],combatEventSeq:e[24],parryCount:e[25],evadeCount:e[26],guardBlockCount:e[27],sandboxMode:e[28]!==0,timelineLen:e[29],replayFrameIdx:e[30],activeCastKind:e[31],bulletTime:e[32]!==0,hitstopMs:e[33]}}}const bs=[{id:"512",label:"512×256×512 (67M · Mobile)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×192×768 (113M · Fine 1.5×)",wx:768,wy:192,wz:768,vramMiB:108},{id:"1024",label:"1024×256×1024 (268M · Ultra 2×)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ui=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Mt=["Day","Dusk","Night","Dawn"],Ft=["OFF","Rain","Snow","Embers"],Pt=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function tr(s){try{const e=await fetch(s);if(!e.ok)return null;let t;if(s.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const T=new DecompressionStream("gzip");t=await new Response(e.body.pipeThrough(T)).arrayBuffer()}else t=await e.arrayBuffer();const r=new DataView(t),c=new Uint8Array(t);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const n=r.getUint32(8,!0),a=r.getUint32(12,!0),_=r.getUint32(16,!0),m=r.getUint32(20,!0),v=r.getUint32(24,!0),f=r.getUint32(28,!0);let u=32;const B=n*16,M=c.slice(u,u+B);u+=B;const x=[];for(let T=0;T<a;T++)x.push({voxelOffset:r.getUint32(u,!0),voxelCount:r.getUint32(u+4,!0),width:r.getUint32(u+8,!0),height:r.getUint32(u+12,!0),depth:r.getUint32(u+16,!0),originX:r.getUint32(u+20,!0),originY:r.getUint32(u+24,!0),originZ:r.getUint32(u+28,!0)}),u+=32;const C=_*4,S=c.slice(u,u+C);u+=C;const b=m*8,z=c.slice(u,u+b);u+=b;const H=[];for(let T=0;T<v;T++)H.push({frameCount:r.getUint32(u,!0),fps:r.getUint32(u+4,!0)}),u+=8;const k=v*f*12*16,A=c.slice(u,u+k);return{paletteBytes:M,assets:x,staticVoxelBytes:S,rigVoxelBytes:z,rigVoxelCount:m,clips:H,clipFrameBytes:A}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const ir=`
struct FluidUniforms {
  params: vec4<f32>, // x=phase (0=seed, 1=blast/inject, 2=step), y=dt_sub, z=map_id, w=fx_mode
  blast: vec4<f32>,  // xy=blast_xz, z=blast_radius, w=elem_code (0=Meteor,1=Fire/Lava,2=Lightning,3=Ice)
  world: vec4<f32>,  // x=wx, y=wz, z=time_s, w=0
};

@group(0) @binding(0) var<storage, read> surface_y: array<i32>;
@group(0) @binding(1) var<storage, read> fluid_in: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> fluid_out: array<vec4<f32>>;
@group(0) @binding(3) var<uniform> fu: FluidUniforms;

const FGRID: i32 = 256;

fn f_hash21(p_in: vec2<f32>) -> f32 {
  var p = fract(p_in * vec2<f32>(123.34, 456.21));
  p = p + vec2<f32>(dot(p, p + vec2<f32>(45.32)));
  return fract(p.x * p.y);
}

fn f_vnoise(p: vec2<f32>) -> f32 {
  let i = floor(p);
  var f = fract(p);
  f = f * f * (vec2<f32>(3.0) - 2.0 * f);
  let a = f_hash21(i);
  let b = f_hash21(i + vec2<f32>(1.0, 0.0));
  let c = f_hash21(i + vec2<f32>(0.0, 1.0));
  let d = f_hash21(i + vec2<f32>(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

fn f_fbm(p_in: vec2<f32>) -> f32 {
  var p = p_in;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 4; i = i + 1) {
    v = v + a * f_vnoise(p);
    p = p * 2.03;
    a = a * 0.5;
  }
  return v;
}

fn read_bed(cx: i32, cz: i32) -> f32 {
  let wx_i = max(64, i32(round(fu.world.x)));
  let wz_i = max(64, i32(round(fu.world.y)));
  let sx = clamp((clamp(cx, 0, FGRID - 1) * wx_i) / FGRID + (wx_i / (FGRID * 2)), 0, wx_i - 1);
  let sz = clamp((clamp(cz, 0, FGRID - 1) * wz_i) / FGRID + (wz_i / (FGRID * 2)), 0, wz_i - 1);
  return f32(surface_y[u32(sz) * u32(wx_i) + u32(sx)]);
}

fn read_fluid(cx: i32, cz: i32) -> vec4<f32> {
  let x = clamp(cx, 0, FGRID - 1);
  let z = clamp(cz, 0, FGRID - 1);
  return fluid_in[u32(z) * u32(FGRID) + u32(x)];
}

fn calc_water_out(cx: i32, cz: i32, dir: i32) -> f32 {
  let c = read_fluid(cx, cz);
  if (c.x <= 0.002) { return 0.0; }
  let h0 = read_bed(cx, cz) + c.x;

  var dE = 0.0; var dW = 0.0; var dS = 0.0; var dN = 0.0;
  if (cx < FGRID - 1) { dE = max(0.0, h0 - (read_bed(cx + 1, cz) + read_fluid(cx + 1, cz).x)); }
  if (cx > 0)         { dW = max(0.0, h0 - (read_bed(cx - 1, cz) + read_fluid(cx - 1, cz).x)); }
  if (cz < FGRID - 1) { dS = max(0.0, h0 - (read_bed(cx, cz + 1) + read_fluid(cx, cz + 1).x)); }
  if (cz > 0)         { dN = max(0.0, h0 - (read_bed(cx, cz - 1) + read_fluid(cx, cz - 1).x)); }

  let rate = 0.23;
  let fE = dE * rate; let fW = dW * rate; let fS = dS * rate; let fN = dN * rate;
  let tot = fE + fW + fS + fN;
  if (tot <= 1e-6) { return 0.0; }
  let sc = min(1.0, c.x / tot);
  if (dir == 0) { return fE * sc; }
  if (dir == 1) { return fW * sc; }
  if (dir == 2) { return fS * sc; }
  return fN * sc;
}

fn calc_lava_out(cx: i32, cz: i32, dir: i32) -> f32 {
  let c = read_fluid(cx, cz);
  if (c.y <= 0.05) { return 0.0; }
  let h0 = read_bed(cx, cz) + c.y;
  let YIELD = 0.65;

  var dE = 0.0; var dW = 0.0; var dS = 0.0; var dN = 0.0;
  if (cx < FGRID - 1) { dE = max(0.0, h0 - (read_bed(cx + 1, cz) + read_fluid(cx + 1, cz).y) - YIELD); }
  if (cx > 0)         { dW = max(0.0, h0 - (read_bed(cx - 1, cz) + read_fluid(cx - 1, cz).y) - YIELD); }
  if (cz < FGRID - 1) { dS = max(0.0, h0 - (read_bed(cx, cz + 1) + read_fluid(cx, cz + 1).y) - YIELD); }
  if (cz > 0)         { dN = max(0.0, h0 - (read_bed(cx, cz - 1) + read_fluid(cx, cz - 1).y) - YIELD); }

  let rate = 0.042;
  let fE = dE * rate; let fW = dW * rate; let fS = dS * rate; let fN = dN * rate;
  let tot = fE + fW + fS + fN;
  if (tot <= 1e-6) { return 0.0; }
  let sc = min(1.0, (c.y * 0.75) / tot);
  if (dir == 0) { return fE * sc; }
  if (dir == 1) { return fW * sc; }
  if (dir == 2) { return fS * sc; }
  return fN * sc;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let cx = i32(gid.x);
  let cz = i32(gid.y);
  if (cx >= FGRID || cz >= FGRID) { return; }
  let idx = u32(cz) * u32(FGRID) + u32(cx);

  let phase = i32(round(fu.params.x));
  let dt_sub = clamp(fu.params.y, 0.001, 0.05);
  let map_id = i32(round(fu.params.z));
  let fx_mode = i32(round(fu.params.w));
  let wx_f = max(64.0, fu.world.x);
  let wz_f = max(64.0, fu.world.y);
  let scale_r = wx_f / 512.0;

  let world_xz = vec2<f32>((f32(cx) + 0.5) * (wx_f / f32(FGRID)), (f32(cz) + 0.5) * (wz_f / f32(FGRID)));
  let center = vec2<f32>(wx_f * 0.5, wz_f * 0.5);
  let dc = world_xz - center;
  let dist_c = length(dc);

  if (phase == 0) {
    let n_xz = world_xz / scale_r;
    let n = f_fbm(n_xz * 0.009);
    let fine = f_vnoise(n_xz * 0.06);
    var water = 0.0;
    var lava = 0.0;

    if (map_id == 0) {
      // Skybridge Bastion: central water canal (|dz| < 26) flowing around jump-pillars, Skybridge & Watchtowers!
      let adx = abs(n_xz.x - 256.0);
      let adz = abs(n_xz.y - 256.0);
      let on_center_bridge = (adx < 14.0 && adz >= 14.0 && adz < 36.0) || (adx < 7.0 && adz < 7.0);
      let on_west_pillars =
        (abs(n_xz.x - 184.0) < 7.0 && abs(n_xz.y - 272.0) < 7.0) ||
        (abs(n_xz.x - 198.0) < 7.0 && adz < 7.0) ||
        (abs(n_xz.x - 184.0) < 7.0 && abs(n_xz.y - 240.0) < 7.0);
      let on_east_bridge = abs(n_xz.x - 320.0) < 12.0 && adz >= 6.0 && adz < 56.0;
      let on_watchtower =
        ((abs(n_xz.x - 144.0) < 11.0 || abs(n_xz.x - 368.0) < 11.0) && adz < 11.0) ||
        ((abs(n_xz.x - 144.0) < 8.0 || abs(n_xz.x - 368.0) < 8.0) && adz >= 14.0 && adz < 24.0);
      if (adz < 26.0 && length(n_xz - vec2<f32>(256.0, 256.0)) <= 200.0 &&
          !on_center_bridge && !on_west_pillars && !on_east_bridge && !on_watchtower) {
        water = 6.0;
      }
    } else if (map_id == 1) {
      let lava_lane = min(
        abs(n_xz.x - 165.0 + sin(n_xz.y * 0.025) * 26.0),
        abs(n_xz.x - 355.0 - sin(n_xz.y * 0.02) * 22.0)
      );
      let on_stone_bridge = abs(n_xz.y - 256.0) < 20.0 || abs(n_xz.y - 140.0) < 14.0;
      if (lava_lane < 16.0 && !on_stone_bridge) { lava = 5.0; }
    } else {
      let stream = abs(dc.y + cos(n_xz.x * 0.022) * 28.0 * scale_r);
      if (stream < 14.0 * scale_r && abs(dc.x) > 22.0 * scale_r) { water = 7.0; }
    }
    fluid_out[idx] = vec4<f32>(water, lava, 0.0, 0.0);
    return;
  }

  let cur = fluid_in[idx];

  if (phase == 1) {
    let bxy = fu.blast.xy;
    let brad = max(10.0, fu.blast.z);
    let elem = i32(round(fu.blast.w));
    let d = length(world_xz - bxy);

    let bcx = clamp(i32(round(bxy.x * f32(FGRID) / wx_f)), 0, FGRID - 1);
    let bcz = clamp(i32(round(bxy.y * f32(FGRID) / wz_f)), 0, FGRID - 1);
    let center_f = read_fluid(bcx, bcz);
    let near_w = max(center_f.x, max(
      max(read_fluid(bcx + 4, bcz).x, read_fluid(bcx - 4, bcz).x),
      max(read_fluid(bcx, bcz + 4).x, read_fluid(bcx, bcz - 4).x)
    ));
    let near_l = max(center_f.y, max(
      max(read_fluid(bcx + 4, bcz).y, read_fluid(bcx - 4, bcz).y),
      max(read_fluid(bcx, bcz + 4).y, read_fluid(bcx, bcz - 4).y)
    ));

    var w = cur.x;
    var l = cur.y;
    var melt = cur.z;
    var obs = cur.w;

    if (d < brad * 1.05) {
      let u = d / (brad * 1.05);
      w = w * smoothstep(0.0, 1.0, u) * 0.25;
      if (l > 0.1) {
        melt = min(16.0, melt + (1.0 - u * u) * 2.2);
        l = l * 0.05;
      }
      obs = obs * smoothstep(0.0, 1.0, u) * 0.35;
    } else if (d < brad * 1.75) {
      let ru = (d - brad * 1.05) / (brad * 0.70);
      let ring_w = sin(ru * 3.14159);
      if (near_w > 0.35) { w = w + ring_w * min(near_w, 8.0) * 0.72; }
      if (near_l > 0.35) {
        l = l + ring_w * min(near_l, 6.0) * 0.35;
        melt = min(16.0, melt + ring_w * 0.8);
      }
    }

    if (elem == 1 && d < brad * 0.78) {
      let u = d / (brad * 0.78);
      l = l + (1.0 - u * u) * 7.5;
      melt = min(16.0, melt + (1.0 - u * u) * 1.6);
    }

    if (elem == 3 && d < brad * 1.15) {
      if (l > 0.05) {
        obs = min(10.0, obs + l * 0.65);
        l = 0.0;
      }
    }

    fluid_out[idx] = vec4<f32>(w, l, melt, obs);
    return;
  }

  let w_out = calc_water_out(cx, cz, 0) + calc_water_out(cx, cz, 1) + calc_water_out(cx, cz, 2) + calc_water_out(cx, cz, 3);
  var w_in = 0.0;
  if (cx > 0)         { w_in = w_in + calc_water_out(cx - 1, cz, 0); }
  if (cx < FGRID - 1) { w_in = w_in + calc_water_out(cx + 1, cz, 1); }
  if (cz > 0)         { w_in = w_in + calc_water_out(cx, cz - 1, 2); }
  if (cz < FGRID - 1) { w_in = w_in + calc_water_out(cx, cz + 1, 3); }
  var new_w = max(0.0, cur.x - w_out + w_in);

  let l_out = calc_lava_out(cx, cz, 0) + calc_lava_out(cx, cz, 1) + calc_lava_out(cx, cz, 2) + calc_lava_out(cx, cz, 3);
  var l_in = 0.0;
  if (cx > 0)         { l_in = l_in + calc_lava_out(cx - 1, cz, 0); }
  if (cx < FGRID - 1) { l_in = l_in + calc_lava_out(cx + 1, cz, 1); }
  if (cz > 0)         { l_in = l_in + calc_lava_out(cx, cz - 1, 2); }
  if (cz < FGRID - 1) { l_in = l_in + calc_lava_out(cx, cz + 1, 3); }
  var new_l = max(0.0, cur.y - l_out + l_in);

  var melt = cur.z;
  var obs = cur.w;

  if (fx_mode == 4) {
    let n_xz = world_xz / scale_r;
    let d0 = length(n_xz - vec2<f32>(212.0, 312.0));
    let d1 = length(n_xz - vec2<f32>(300.0, 200.0));
    let d2 = length(n_xz - vec2<f32>(96.0, 256.0));
    let d3 = length(n_xz - vec2<f32>(416.0, 256.0));
    let dv = min(min(d0, d1), min(d2, d3));
    if (dv < 18.0) { new_l = min(12.0, new_l + (1.0 - dv / 18.0) * 16.0 * dt_sub); }
  }

  let bed_here = read_bed(cx, cz);
  if (new_l > 0.20) {
    if (bed_here > 5.0) {
      let active_l = min(new_l, 5.0);
      melt = min(16.0, melt + active_l * 0.16 * dt_sub);
    }
    var cool_rate = 0.012;
    if (new_l < 2.6) { cool_rate = 0.24; }
    var rock_loss = 0.005;
    if (bed_here > 10.0) { rock_loss = 0.07; }
    let cool_amt = min(new_l, (cool_rate + rock_loss) * dt_sub);
    new_l = max(0.0, new_l - cool_amt);
    obs = min(10.0, obs + cool_amt * 0.10);
  } else if (new_l > 0.0) {
    new_l = max(0.0, new_l - 0.35 * dt_sub);
  }

  if (new_w > 0.10 && new_l > 0.10) {
    let react = min(new_w, new_l) * min(1.0, 4.5 * dt_sub);
    new_w = max(0.0, new_w - react * 1.25);
    new_l = max(0.0, new_l - react);
    obs = min(10.0, obs + react * 0.78);
  }

  if (cx == 0 || cx == FGRID - 1 || cz == 0 || cz == FGRID - 1) {
    new_w = new_w * 0.85;
    new_l = new_l * 0.85;
  }

  fluid_out[idx] = vec4<f32>(new_w, new_l, melt, obs);
}
`,sr=`
struct FrameUniforms {
  cam_pos: vec4<f32>,      // xyz = look target, w = ortho height
  cam_angles: vec4<f32>,   // x = yaw, y = pitch, z = width, w = height
  fx_params: vec4<f32>,    // x = time_s, y = spell_radius, z = spell_strength, w = fx_mode (0..4)
  spell_origin: vec4<f32>, // xz = spell epicenter, y = sun_angle, w = num_lights
  cursor_meta: vec4<f32>,  // xy = hovered voxel (x,z), z = num_craters, w = cursor_active
  env_params: vec4<f32>,   // x = tod (0..3), y = weather (0..3), z = map_id (0..2), w = tactical_flags
  world_dim: vec4<u32>,    // x = wx, y = wy, z = wz, w = bx
  brick_dim: vec4<u32>,    // x = bx, y = by, z = bz, w = 0
  tri_params0: vec4<f32>,  // x = uCenter, y = vCenter, z = uHalf, w = vHalf
  tri_params1: vec4<f32>,  // x = c0, y = r0, z = tri_w (0=per-pixel, >0=tri-grid), w = tri_h
};

@group(0) @binding(0) var<storage, read_write> voxels: array<u32>;
@group(0) @binding(1) var<storage, read_write> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read_write> surface_y: array<i32>;
@group(0) @binding(3) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(4) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(5) var<storage, read> tactical_data: array<u32, 320>;
@group(0) @binding(6) var<storage, read> fluid_grid: array<vec4<f32>>;
@group(0) @binding(7) var<uniform> u: FrameUniforms;

fn sample_fluid(x: u32, z: u32, wx_f: f32, wz_f: f32) -> vec4<f32> {
  let fuv = vec2<f32>((f32(x) + 0.5) * (256.0 / wx_f) - 0.5, (f32(z) + 0.5) * (256.0 / wz_f) - 0.5);
  let f0 = floor(fuv);
  let fr = fract(fuv);
  let x0 = clamp(i32(f0.x), 0, 255);
  let z0 = clamp(i32(f0.y), 0, 255);
  let x1 = clamp(x0 + 1, 0, 255);
  let z1 = clamp(z0 + 1, 0, 255);
  let c00 = fluid_grid[u32(z0) * 256u + u32(x0)];
  let c10 = fluid_grid[u32(z0) * 256u + u32(x1)];
  let c01 = fluid_grid[u32(z1) * 256u + u32(x0)];
  let c11 = fluid_grid[u32(z1) * 256u + u32(x1)];
  return mix(mix(c00, c10, fr.x), mix(c01, c11, fr.x), fr.y);
}

fn sample_terrain_state(tx: u32, tz: u32) -> u32 {
  let idx = min(tz, 31u) * 32u + min(tx, 31u);
  let word = tactical_data[64u + (idx >> 2u)];
  return (word >> ((idx & 3u) * 8u)) & 0xFFu;
}

var<workgroup> s_brick_occ: array<atomic<u32>, 32>;
var<workgroup> s_prev_occ: array<u32, 32>;
var<workgroup> s_deep_cnt: array<atomic<u32>, 32>;
var<workgroup> s_solid_count: atomic<u32>;
var<workgroup> s_fx_count: atomic<u32>;

fn hash21(p_in: vec2<f32>) -> f32 {
  var p = fract(p_in * vec2<f32>(123.34, 456.21));
  p = p + vec2<f32>(dot(p, p + vec2<f32>(45.32)));
  return fract(p.x * p.y);
}

fn value_noise(p: vec2<f32>) -> f32 {
  let i = floor(p);
  var f = fract(p);
  f = f * f * (vec2<f32>(3.0) - 2.0 * f);
  let a = hash21(i);
  let b = hash21(i + vec2<f32>(1.0, 0.0));
  let c = hash21(i + vec2<f32>(0.0, 1.0));
  let d = hash21(i + vec2<f32>(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

fn fbm(p_in: vec2<f32>) -> f32 {
  var p = p_in;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 4; i = i + 1) {
    v = v + a * value_noise(p);
    p = p * 2.03;
    a = a * 0.5;
  }
  return v;
}

@compute @workgroup_size(8, 1, 8)
fn main(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let bx = wg_id.x;
  let bz = wg_id.z;
  let lx = lid.x;
  let lz = lid.z;
  let tid = lz * 8u + lx;
  let bx_dim = u.brick_dim.x;
  let by_dim = u.brick_dim.y;
  let col_brick_base = (bz * bx_dim + bx) * by_dim;

  if (tid < by_dim) {
    atomicStore(&s_brick_occ[tid], 0u);
    s_prev_occ[tid] = brick_occ[col_brick_base + tid];
    atomicStore(&s_deep_cnt[tid], 0u);
  }
  if (tid == 0u) {
    atomicStore(&s_solid_count, 0u);
    atomicStore(&s_fx_count, 0u);
  }
  workgroupBarrier();

  let x = bx * 8u + lx;
  let z = bz * 8u + lz;
  let wx_f = f32(u.world_dim.x);
  let wy_i = i32(u.world_dim.y);
  let wz_f = f32(u.world_dim.z);
  let scale_r = wx_f / 512.0;

  let xz = vec2<f32>(f32(x), f32(z));
  let center = vec2<f32>(wx_f * 0.5, wz_f * 0.5);
  let dc = xz - center;
  let dist_c = length(dc);

  let t = u.fx_params.x;
  let spell_r = u.fx_params.y;
  let spell_amp = u.fx_params.z;
  let fx_mode = i32(round(u.fx_params.w));
  let fx_on = fx_mode > 0;
  let map_id = i32(round(u.env_params.z));

  let n = fbm(xz * (0.009 / scale_r));
  let fine = value_noise(xz * 0.06);
  var base_h = 20.0;
  var river_cut = 0.0;
  var on_citadel = false;
  var on_dais = false;
  var on_wall = false;
  var on_corner_tower = false;
  var on_watchtower = false;
  var on_watchtower_spire = false;
  var on_parkour_block = false;
  var is_lava_channel = false;

  let box_d = max(abs(dc.x), abs(dc.y));

  if (map_id == 0) {
    // ─── SKYBRIDGE BASTION (1:1 mirror of engine/sim/terrain.blood!) ───
    let nxz = xz / scale_r;
    let ndx = nxz.x - 256.0;
    let ndz = nxz.y - 256.0;
    let adx = abs(ndx);
    let adz = abs(ndz);
    let ndist = length(vec2<f32>(ndx, ndz));

    // 1. Base outer rim, water canal, combat deck & stepped terraces
    if (ndist > 200.0) {
      let rc = clamp((ndist - 200.0) / 52.0, 0.0, 1.0);
      base_h = 26.0 + floor(rc * 5.0) * 7.2 + fine * 2.0;
    } else if (adz < 26.0) {
      base_h = 12.0;
      river_cut = 1.0;
    } else if (adz > 88.0 && adz < 126.0 && adx < 105.0) {
      base_h = 38.0;
      on_citadel = true;
    } else if (adz > 56.0 && adz <= 88.0 && adx < 118.0) {
      base_h = 32.0;
      on_citadel = true;
    } else {
      base_h = 26.0;
      on_citadel = (max(adx, adz) < 132.0);
    }

    // 2. Center Broken Jump-Bridge (Y=30) + Central Stepping Island Pillar (Y=35)
    if (adx < 14.0 && adz >= 14.0 && adz < 36.0) {
      base_h = 30.0;
      river_cut = 0.0;
      on_dais = true;
      on_parkour_block = true;
    }
    if (adx < 7.0 && adz < 7.0) {
      base_h = 35.0;
      river_cut = 0.0;
      on_dais = true;
      on_parkour_block = true;
    }

    // 3. West Rising Parkour Stepping-Pillar Chain (Y=30 -> 36 -> 42)
    if (abs(nxz.x - 184.0) < 7.0 && abs(nxz.y - 272.0) < 7.0) {
      base_h = 30.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if (abs(nxz.x - 198.0) < 7.0 && adz < 7.0) {
      base_h = 36.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if (abs(nxz.x - 184.0) < 7.0 && abs(nxz.y - 240.0) < 7.0) {
      base_h = 42.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }

    // 4. East Elevated Broken Skybridge (Y=46 with 12-vox sprint-jump gap) + Jump-Stair Blocks (Y=34 -> 40 -> 46)
    let eb_x = abs(nxz.x - 320.0);
    if (eb_x < 12.0 && adz < 56.0 && adz >= 6.0) {
      base_h = 46.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if (eb_x < 12.0 && adz >= 56.0 && adz < 68.0) {
      base_h = 40.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if (eb_x < 12.0 && adz >= 68.0 && adz < 80.0) {
      base_h = 34.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }

    // 5. Waist-High Crawl/Vault Cover Parapets (Y=33, duck arrows or vault over!)
    let par_z = abs(adz - 48.0);
    if (par_z < 3.0 && ((nxz.x > 208.0 && nxz.x < 240.0) || (nxz.x > 272.0 && nxz.x < 304.0))) {
      base_h = max(base_h, 33.0);
      on_parkour_block = true;
      on_wall = true;
    }

    // 6. West & East Climbable Watchtowers (Y=56 deck, Y=66 spire) + Side Jump-Step Blocks (Y=32 -> 38 -> 46)
    let wt_x = abs(nxz.x - 144.0);
    let et_x = abs(nxz.x - 368.0);
    if ((wt_x < 11.0 || et_x < 11.0) && adz < 11.0) {
      river_cut = 0.0;
      on_watchtower = true;
      on_watchtower_spire = (wt_x < 5.0 || et_x < 5.0) && adz < 5.0;
    }
    if ((wt_x < 8.0 || et_x < 8.0) && adz >= 14.0 && adz < 24.0) {
      base_h = 46.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if ((wt_x < 8.0 || et_x < 8.0) && adz >= 26.0 && adz < 36.0) {
      base_h = 38.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }
    if ((wt_x < 8.0 || et_x < 8.0) && adz >= 38.0 && adz < 48.0) {
      base_h = 32.0; river_cut = 0.0; on_dais = true; on_parkour_block = true;
    }

    // 7. 4 Destructible Corner Bastion Towers (dc = +-102, collapsed by Blood collapse solver!)
    on_corner_tower = (abs(adx - 102.0) < 10.0 && abs(adz - 102.0) < 10.0);
  } else if (map_id == 1) {
    let tier = floor(smoothstep(80.0 * scale_r, 420.0 * scale_r, xz.x) * 3.0) * 14.0;
    base_h = 22.0 + tier + floor(n * 3.0) * 4.0;
    on_dais = box_d < 52.0 * scale_r;
    on_citadel = box_d < 120.0 * scale_r;
    if (on_dais) { base_h = 44.0; }
    let lava_lane = min(
      abs(xz.x - 165.0 * scale_r + sin(xz.y * (0.025 / scale_r)) * 26.0 * scale_r),
      abs(xz.x - 355.0 * scale_r - sin(xz.y * (0.02 / scale_r)) * 22.0 * scale_r)
    );
    let on_stone_bridge = abs(xz.y - center.y) < 20.0 * scale_r || abs(xz.y - 140.0 * scale_r) < 14.0 * scale_r;
    if (lava_lane < 16.0 * scale_r && !on_stone_bridge) {
      base_h = 14.0;
      is_lava_channel = true;
    }
    let rim = smoothstep(205.0 * scale_r, 254.0 * scale_r, dist_c);
    base_h = base_h + floor(rim * 6.0) * 9.0;
  } else {
    let canyon = smoothstep(32.0 * scale_r, 185.0 * scale_r, abs(dc.x + sin(xz.y * (0.018 / scale_r)) * 38.0 * scale_r));
    base_h = 22.0 + floor(canyon * 6.0) * 10.0 + fine * 3.0;
    on_dais = box_d < 44.0 * scale_r;
    if (on_dais) { base_h = 38.0; }
    let stream = abs(dc.y + cos(xz.x * (0.022 / scale_r)) * 28.0 * scale_r);
    if (stream < 14.0 * scale_r && abs(dc.x) > 22.0 * scale_r) {
      base_h = 11.0;
      river_cut = 1.0;
    }
  }

  // 2. Persistent Destructible Craters & Sky-to-Ground Jagged Lightning Bolts!
  let n_craters = clamp(i32(round(u.cursor_meta.z)), 0, 32);
  var crater_delta = 0.0;
  var crater_scorch = 0.0;
  var crater_magma = 0.0;
  var wall_blasted = false;
  var has_sky_bolt = false;
  var bolt_cx = 0.0;
  var bolt_cz = 0.0;
  var bolt_seed = 0.0;
  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = craters[ci];
    let rad = cr.z;
    if (rad <= 0.5) { continue; }
    let is_bolt = cr.w < 0.0;
    let born = abs(cr.w);
    let age = max(0.0, t - born);
    let d = length(xz - cr.xy);
    if (is_bolt && age < 0.34 && d < 22.0 * scale_r) {
      has_sky_bolt = true;
      bolt_cx = cr.x;
      bolt_cz = cr.y;
      bolt_seed = f32(ci) * 13.7 + floor(t * 28.0);
    }
    if (d < rad * 1.45) {
      let cu = d / rad;
      let heat = exp(-age * 0.07);
      if (cu < 1.0) {
        let bowl = (1.0 - cu * cu) * (rad * 0.72);
        crater_delta = crater_delta - bowl;
        crater_scorch = max(crater_scorch, 1.0 - cu * 0.65);
        if (!is_bolt && cu < 0.55) {
          crater_magma = max(crater_magma, (1.0 - cu / 0.55) * (0.45 + 0.55 * heat));
        }
        if (cu < 0.88) { wall_blasted = true; }
      } else {
        let rim_u = (cu - 1.0) / 0.45;
        let ridge = sin(rim_u * 3.14159) * (rad * 0.16) * (0.7 + 0.6 * fine);
        crater_delta = crater_delta + ridge;
        crater_scorch = max(crater_scorch, (1.0 - rim_u) * 0.55);
      }
    }
  }

  // 3. Full-World GPU Dynamic FX (Shockwave, Meteor Shatter, Chain Lightning, Magma Flood!)
  var heave = 0.0;
  var ring_band = 0.0;
  var trailing_ripple = 0.0;
  var is_lightning_arc = false;
  var lightning_y0 = 0;
  var lightning_y1 = 0;

  if (fx_mode == 1) {
    let sp_dist = length(xz - u.spell_origin.xz);
    let wave_delta = sp_dist - spell_r;
    ring_band = exp(-(wave_delta * wave_delta) / (280.0 * scale_r));
    trailing_ripple = sin(sp_dist * (0.14 / scale_r) - t * 6.5) * exp(-abs(wave_delta) * (0.012 / scale_r));
    let global_pulse = sin(xz.x * 0.035 + t * 2.2) * cos(xz.y * 0.035 - t * 1.9);
    heave = (ring_band * 12.0 + trailing_ripple * 4.0 + global_pulse * 1.4) * spell_amp;
  } else if (fx_mode == 2) {
    for (var k = 0; k < 4; k = k + 1) {
      let fk = f32(k);
      let phase = fract(t * 0.34 + fk * 0.25);
      let ang = fk * 1.5708 + floor(t * 0.34 + fk * 0.25) * 1.1;
      let mc = center + vec2<f32>(cos(ang), sin(ang)) * (125.0 * scale_r);
      let mr = (10.0 + phase * 185.0) * scale_r;
      let d = length(xz - mc) - mr;
      let rb = exp(-(d * d) / (190.0 * scale_r)) * (1.0 - phase * 0.55);
      ring_band = max(ring_band, rb);
      heave = heave + rb * 14.0 * spell_amp;
      trailing_ripple = trailing_ripple + sin(length(xz - mc) * (0.16 / scale_r) - t * 8.0) * exp(-abs(d) * (0.02 / scale_r)) * 0.5;
    }
    heave = heave + trailing_ripple * 3.5 * spell_amp;
  } else if (fx_mode == 3) {
    // Chain Lightning: 6 forked electric-blue sky-to-ground bolts striking around the citadel!
    let flick = floor(t * 2.1);
    for (var k = 0; k < 6; k = k + 1) {
      let a0 = f32(k) * 1.0472 + flick * 0.53;
      let r_hit = (92.0 + f32((k * 37 + i32(flick) * 19) % 78)) * scale_r;
      let p1 = center + vec2<f32>(cos(a0), sin(a0)) * r_hit;
      let d_hit = length(xz - p1);
      if (d_hit < 22.0 * scale_r) {
        has_sky_bolt = true;
        bolt_cx = p1.x;
        bolt_cz = p1.y;
        bolt_seed = f32(k) * 17.3 + floor(t * 26.0);
        if (d_hit < 10.0 * scale_r) {
          ring_band = max(ring_band, (1.0 - d_hit / (10.0 * scale_r)) * 0.85);
        }
      }
    }
    heave = 0.0;
  } else if (fx_mode == 4) {
    // Magma Flood: land stays rock-solid; only live flowing lava ripples & melts!
    heave = 0.0;
    ring_band = 0.0;
  }

  let fl = sample_fluid(x, z, wx_f, wz_f);
  let water_d = fl.x;
  let lava_d = fl.y;
  let melt_er = fl.z;
  let obs_cr = fl.w;
  let is_quench_zone = (water_d > 0.12 && lava_d > 0.12);

  let scale_y = min(scale_r, f32(wy_i) / 128.0);
  var terrain_top = clamp(i32(round((base_h + crater_delta + heave - melt_er + obs_cr) * scale_y)), 2, wy_i - 28);
  // Live Blood srpg_sim.wasm Elemental Terrain Reactions physically transform 3D voxels!
  let tile_sz = max(16u, u32(round(16.0 * scale_r)));
  let tstate = sample_terrain_state(x / tile_sz, z / tile_sz);
  let is_obsidian_bridge = (tstate == 6u);
  let is_frozen_bridge = (tstate == 5u);
  let is_electrified_tile = (tstate == 2u);
  let is_burning_tile = (tstate == 3u);
  if (is_obsidian_bridge) { terrain_top = max(terrain_top, i32(round(24.0 * scale_y))); }
  else if (is_frozen_bridge) { terrain_top = max(terrain_top, i32(round(20.0 * scale_y))); }

  var struct_top = terrain_top;
  var struct_mat = 0u;
  let collapsed_mask = (u32(max(0, i32(round(u.env_params.w)))) >> 4u) & 0xFFFu;
  var tower_collapsed = false;
  if (on_corner_tower) {
    let tidx = select(0u, 1u, dc.x > 0.0) + select(0u, 2u, dc.y > 0.0);
    tower_collapsed = ((collapsed_mask >> tidx) & 1u) != 0u;
  }
  if (map_id == 0 && !wall_blasted) {
    if (on_watchtower) {
      let wt_top = i32(round(select(56.0f, 66.0f, on_watchtower_spire) * scale_y));
      struct_top = clamp(max(terrain_top, wt_top), 2, wy_i - 8);
      struct_mat = select(8u, 9u, on_watchtower_spire);
    } else if (on_corner_tower && !tower_collapsed) {
      let ct_spire = abs(abs(dc.x) - 102.0 * scale_r) < 5.0 * scale_r && abs(abs(dc.y) - 102.0 * scale_r) < 5.0 * scale_r;
      let ct_top = i32(round(select(56.0f, 64.0f, ct_spire) * scale_y));
      struct_top = clamp(max(terrain_top, ct_top), 2, wy_i - 8);
      struct_mat = select(8u, 9u, ct_spire);
    }
    if (melt_er > 0.4) {
      struct_top = max(terrain_top, struct_top - i32(round(melt_er * 2.8 * scale_y)));
    }
  }
  surface_y[z * u.world_dim.x + x] = max(terrain_top, struct_top);

  // Pure Pseudovoxel Stepped Water Waves: discrete 8-FPS isometric grid wave bands + exact +0/+1 integer voxel crests!
  let wt_step = floor(t * 8.0) * 0.125;
  let wb_x = floor(f32(x) / max(1.0, 3.0 * scale_r));
  let wb_z = floor(f32(z) / max(1.0, 3.0 * scale_r));
  let pv_wave = sin((wb_x + wb_z) * 0.52 + wt_step * 2.5) + cos((wb_x - wb_z) * 0.38 - wt_step * 1.8) * 0.55;
  var water_crest = select(0i, 1i, pv_wave > 0.88 && water_d > 1.2);
  if (fx_on && fx_mode != 4) {
    water_crest = water_crest + i32(round(ring_band * 2.5 * spell_amp * scale_y));
  }
  var water_top = terrain_top;
  if (water_d > 0.30) {
    water_top = clamp(terrain_top + i32(round(water_d * scale_y)) + water_crest, terrain_top, wy_i - 10);
  }
  var lava_top = terrain_top;
  if (lava_d > 0.25) {
    let lava_ripple = sin(xz.x * 0.14 + t * 2.2) * cos(xz.y * 0.14 - t * 1.9) * min(0.85, lava_d * 0.25);
    lava_top = clamp(terrain_top + i32(round((lava_d + lava_ripple) * scale_y)), terrain_top, wy_i - 10);
  }
  let water_level = max(water_top, lava_top);
  let has_live_lava = (lava_top > terrain_top) && (lava_d >= water_d * 0.65);

  var has_tree = false;
  var tree_top = terrain_top;
  if (map_id != 1 && !on_citadel && !on_parkour_block && !on_watchtower && !on_corner_tower && !wall_blasted && crater_scorch < 0.25 && melt_er < 0.45 && lava_d < 0.20 && river_cut < 0.2 && base_h > 22.0 && base_h < 68.0) {
    let cell = floor(xz / 15.0);
    let local_c = xz - cell * 15.0 - vec2<f32>(7.5);
    let r = hash21(cell * 17.3);
    if (r > 0.68) {
      let rad = length(local_c);
      if (rad < 4.5) {
        has_tree = true;
        let th = 10 + i32(r * 11.0);
        tree_top = clamp(terrain_top + th - i32(rad * 2.2), terrain_top, wy_i - 16);
      }
    }
  }

  var has_debris = false;
  var debris_y0 = 0;
  var debris_y1 = 0;
  var debris_mat = 32u;
  if (fx_on && fx_mode == 2 && ring_band > 0.30 && !on_dais) {
    let dr = hash21(floor(xz / 3.0) + vec2<f32>(floor(t * 2.2) * 0.17));
    if (dr > 0.91) {
      let lift = i32(ring_band * (14.0 + dr * 22.0) * spell_amp);
      debris_y0 = clamp(struct_top + 4 + lift, 6, wy_i - 8);
      debris_y1 = clamp(debris_y0 + 2, 6, wy_i - 3);
      debris_mat = select(34u, 33u, dr > 0.96);
      has_debris = true;
    }
  }

  let crack_noise = value_noise(xz * 0.22 + vec2<f32>(t * 0.7, -t * 0.5));
  let is_ring_glow = fx_on && (fx_mode != 4) && (ring_band > 0.74 || (ring_band > 0.42 && crack_noise > 0.76));
  let is_magma_crack = fx_on && (abs(trailing_ripple) > 0.68 && crack_noise > 0.76);

  var col_solid = 0u;
  var col_fx = 0u;
  let local_col_offset = (lz * 8u + lx) * 2u;
  var max_y_written = max(
    max(struct_top, water_level + select(0i, 3i, is_quench_zone)),
    max(tree_top + select(0i, 4i, is_burning_tile), max(select(0i, debris_y1, has_debris), select(0i, lightning_y1, is_lightning_arc)))
  );
  if (has_sky_bolt) { max_y_written = max(max_y_written, wy_i - 4); }

  let col_clean_deep = (crater_scorch < 0.01) && (melt_er < 0.01) && (obs_cr < 0.01)
                    && !is_ring_glow && !is_magma_crack && !is_obsidian_bridge && !is_frozen_bridge;
  let oct_xz = (lx >> 2u) | ((lz >> 2u) << 2u);

  for (var by = 0u; by < by_dim; by = by + 1u) {
    let brick_id = col_brick_base + by;
    let word_base = brick_id * 128u + local_col_offset;
    let by_y0 = i32(by * 8u);

    if (by_y0 >= max_y_written) {
      if (s_prev_occ[by] != 0u) {
        voxels[word_base + 0u] = 0u;
        voxels[word_base + 1u] = 0u;
      }
      continue;
    }

    // Fast dirty-underground skip: solid rock deep below terrain_top is invariant across frames & maps!
    let is_deep_rock = col_clean_deep && ((by_y0 + 7) < (terrain_top - 5));
    if (is_deep_rock) {
      atomicAdd(&s_deep_cnt[by], 1u);
      if ((s_prev_occ[by] & 0x100u) != 0u) {
        col_solid = col_solid + 8u;
        atomicOr(&s_brick_occ[by], (1u << oct_xz) | (1u << (oct_xz | 2u)));
        continue;
      }
    }

    var oct_mask = 0u;
    for (var half_y = 0u; half_y < 2u; half_y = half_y + 1u) {
      var packed = 0u;
      for (var sub = 0u; sub < 4u; sub = sub + 1u) {
        let y = by_y0 + i32(half_y * 4u + sub);
        var mat = 0u;

        if (y < terrain_top) {
          let depth = terrain_top - 1 - y;
          if (is_obsidian_bridge && depth < 3) {
            let lx16 = x % tile_sz;
            let lz16 = z % tile_sz;
            let rune_edge = (lx16 <= 1u || lx16 >= tile_sz - 2u || lz16 <= 1u || lz16 >= tile_sz - 2u);
            mat = select(2u, 33u, depth == 0 && rune_edge);
            if (mat == 33u) { col_fx = col_fx + 1u; }
          } else if (is_frozen_bridge && depth < 2) {
            mat = select(12u, 7u, depth == 0 && fine > 0.45);
          } else if (is_burning_tile && depth == 0 && crack_noise > 0.32) {
            mat = select(34u, 33u, crack_noise > 0.65);
            col_fx = col_fx + 1u;
          } else if (crater_magma > 0.28 && depth < 2 && crack_noise > 0.35) {
            mat = select(34u, 33u, crater_magma > 0.65);
            col_fx = col_fx + 1u;
          } else if (is_ring_glow && depth < 3) {
            if (fx_mode == 2) { mat = select(34u, 33u, ring_band > 0.85); }
            else if (fx_mode == 3) { mat = select(36u, 32u, ring_band > 0.82); }
            else { mat = 32u; }
            col_fx = col_fx + 1u;
          } else if (is_magma_crack && depth < 2) {
            mat = 34u;
            col_fx = col_fx + 1u;
          } else if (obs_cr > 0.45 && depth < i32(ceil(obs_cr)) + 1) {
            mat = select(2u, 34u, depth == 0 && crack_noise > 0.78 && (lava_d > 0.1 || is_quench_zone));
            if (mat == 34u) { col_fx = col_fx + 1u; }
          } else if ((crater_scorch > 0.35 || melt_er > 0.55) && depth < 3) {
            mat = select(2u, 34u, melt_er > 1.2 && depth == 0 && crack_noise > 0.74 && lava_d > 0.05);
            if (mat == 34u) { col_fx = col_fx + 1u; }
          } else if (depth == 0) {
            if (map_id == 1) {
              mat = select(select(15u, 2u, fine > 0.55), select(2u, 14u, (((x / 6u) + (z / 6u)) & 1u) == 0u), on_dais);
            } else if (on_wall) {
              mat = 8u;
            } else if (on_dais) {
              let chk = max(4u, u32(round(4.0 * scale_r)));
              mat = select(8u, 14u, (((x / chk) + (z / chk)) & 1u) == 0u);
            } else if (on_citadel) {
              let chk = max(6u, u32(round(6.0 * scale_r)));
              mat = select(2u, 1u, (((x / chk) + (z / chk)) & 1u) == 0u);
            } else if (terrain_top <= i32(round(19.0 * scale_y)) && river_cut > 0.15) {
              mat = 6u;
            } else if (terrain_top > i32(round(58.0 * scale_y)) || (map_id == 2 && terrain_top > i32(round(48.0 * scale_y)))) {
              mat = 7u;
            } else {
              mat = select(3u, 4u, fine > 0.5);
            }
          } else if (depth < 4) {
            mat = select(select(5u, 2u, map_id == 1 || on_citadel), 8u, on_parkour_block);
          } else {
            mat = select(select(1u, 2u, (y & 7) == 0), 8u, on_parkour_block && (y & 3) != 0);
          }
        } else if (y < struct_top) {
          if (melt_er > 0.8 && y <= terrain_top + 2) {
            mat = select(2u, 34u, crack_noise > 0.55);
            if (mat == 34u) { col_fx = col_fx + 1u; }
          } else if (is_ring_glow && y >= struct_top - 2) { mat = 33u; col_fx = col_fx + 1u; }
          else { mat = struct_mat; }
        } else if (has_tree && y < tree_top) {
          mat = select(13u, 10u, y < terrain_top + 3);
          if (is_ring_glow) { mat = 32u; col_fx = col_fx + 1u; }
        } else if (y < water_level) {
          if (has_live_lava && y < lava_top) {
            if (lava_d < 0.75 && y == lava_top - 1 && crack_noise < 0.28) {
              mat = 2u;
            } else {
              mat = select(34u, 33u, lava_d > 2.4 && crack_noise > 0.78 && y == lava_top - 1);
              col_fx = col_fx + 1u;
            }
          } else if (is_electrified_tile && y == water_top - 1) {
            let vein = abs(value_noise(xz * 0.28 + vec2<f32>(t * 7.5, -t * 6.0)) - 0.5);
            mat = select(11u, 32u, vein < 0.048);
            if (mat == 32u) { col_fx = col_fx + 1u; }
          } else if (is_ring_glow && y == water_top - 1) {
            mat = 32u;
            col_fx = col_fx + 1u;
          } else {
            let is_wave_foam = (y == water_top - 1) && (pv_wave > 1.18 || (water_d < 0.75 && ((x + z) & 3u) == 0u));
            mat = select(11u, 12u, is_wave_foam);
          }
        } else if (is_quench_zone && y < water_level + 2 && value_noise(xz * 0.35 + vec2<f32>(t * 3.0, -t * 4.5)) > 0.74) {
          mat = 12u;
        } else if (is_burning_tile && y < terrain_top + 3 && crack_noise > 0.56) {
          mat = select(33u, 34u, y == terrain_top);
          col_fx = col_fx + 1u;
        } else if (has_sky_bolt && y >= terrain_top && y < wy_i - 5) {
          let h_u = clamp(f32(y - terrain_top) / max(1.0, f32(wy_i - 6 - terrain_top)), 0.0, 1.0);
          let bend = smoothstep(0.0, 0.22, h_u);
          let jx = (value_noise(vec2<f32>(f32(y) * 0.085, bolt_seed)) - 0.5) * 22.0 * scale_r * bend;
          let jz = (value_noise(vec2<f32>(f32(y) * 0.085, bolt_seed + 41.3)) - 0.5) * 22.0 * scale_r * bend;
          let bdist = length(xz - vec2<f32>(bolt_cx + jx, bolt_cz + jz));
          if (bdist < 2.2 * scale_r) {
            mat = select(32u, 35u, bdist < 1.05 * scale_r);
            col_fx = col_fx + 1u;
          } else if (h_u > 0.20 && h_u < 0.72) {
            let fx_off = (h_u - 0.20) * 30.0 * scale_r * cos(bolt_seed * 1.7);
            let fz_off = (h_u - 0.20) * 30.0 * scale_r * sin(bolt_seed * 1.7);
            let fdist = length(xz - vec2<f32>(bolt_cx + jx + fx_off, bolt_cz + jz + fz_off));
            if (fdist < 1.35 * scale_r) {
              mat = 32u;
              col_fx = col_fx + 1u;
            }
          }
        } else if (is_lightning_arc && y >= lightning_y0 && y < lightning_y1) {
          mat = select(32u, 35u, y == lightning_y0 + 2);
          col_fx = col_fx + 1u;
        } else if (has_debris && y >= debris_y0 && y < debris_y1) {
          mat = debris_mat;
          col_fx = col_fx + 1u;
        }

        if (mat != 0u) {
          packed = packed | (mat << (sub * 8u));
          col_solid = col_solid + 1u;
          oct_mask = oct_mask | (1u << (oct_xz | (half_y << 1u)));
        }
      }
      voxels[word_base + half_y] = packed;
    }
    if (oct_mask != 0u) {
      atomicOr(&s_brick_occ[by], oct_mask);
    }
  }

  atomicAdd(&s_solid_count, col_solid);
  atomicAdd(&s_fx_count, col_fx);
  workgroupBarrier();

  if (tid < by_dim) {
    var occ = atomicLoad(&s_brick_occ[tid]);
    if (atomicLoad(&s_deep_cnt[tid]) == 64u) {
      occ = 0x1FFu;
    }
    if (occ != s_prev_occ[tid]) {
      brick_occ[col_brick_base + tid] = occ;
    }
    if (occ != 0u) {
      atomicAdd(&stats[2], 1u);
    }
  }
  if (tid == 0u) {
    var col_mask = 0u;
    for (var by = 0u; by < by_dim; by = by + 1u) {
      if (atomicLoad(&s_brick_occ[by]) != 0u) {
        col_mask = col_mask | (1u << by);
      }
    }
    brick_occ[bx_dim * by_dim * u.brick_dim.z + bz * bx_dim + bx] = col_mask;
    atomicAdd(&stats[0], atomicLoad(&s_solid_count));
    atomicAdd(&stats[1], atomicLoad(&s_fx_count));
  }
}
`,rr=`
struct StampInstance {
  pos_x: i32,
  pos_y_off: i32,
  pos_z: i32,
  rot_and_scale: u32,
  kind: u32,
  voxel_offset: u32,
  voxel_count: u32,
  anim_packed: u32,
};

struct StampUniforms {
  counts: vec4<u32>,    // x=inst_count, y=max_vox, z=wx, w=wy
  brick_dim: vec4<u32>, // x=bx, y=by, z=wz, w=num_craters
};

@group(0) @binding(0) var<storage, read> static_voxels: array<u32>;
@group(0) @binding(1) var<storage, read> rig_voxels: array<vec2<u32>>;
@group(0) @binding(2) var<storage, read> clip_frames: array<vec4<i32>>;
@group(0) @binding(3) var<storage, read> instances: array<StampInstance>;
@group(0) @binding(4) var<storage, read> surface_y: array<i32>;
@group(0) @binding(5) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(6) var<storage, read_write> voxels: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> brick_occ: array<atomic<u32>>;
@group(0) @binding(8) var<uniform> su: StampUniforms;

fn write_voxel_atomic(wx: i32, wy: i32, wz: i32, mat: u32) {
  let w_x = i32(su.counts.z);
  let w_y = i32(su.counts.w);
  let w_z = i32(su.brick_dim.z);
  if (wx < 0 || wy < 0 || wz < 0 || wx >= w_x || wy >= w_y || wz >= w_z || mat == 0u) { return; }
  let bx = u32(wx) >> 3u;
  let by = u32(wy) >> 3u;
  let bz = u32(wz) >> 3u;
  let brick_id = (bz * su.brick_dim.x + bx) * su.brick_dim.y + by;

  let lx = u32(wx) & 7u;
  let ly = u32(wy) & 7u;
  let lz = u32(wz) & 7u;
  let word_idx = brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u);
  let shift = (ly & 3u) * 8u;
  let mask = 0xFFu << shift;
  let shifted = (mat & 0xFFu) << shift;
  atomicAnd(&voxels[word_idx], mask ^ 0xFFFFFFFFu);
  atomicOr(&voxels[word_idx], shifted);
  let oct_bit = 1u << ((lx >> 2u) | ((ly >> 2u) << 1u) | ((lz >> 2u) << 2u));
  if ((atomicLoad(&brick_occ[brick_id]) & oct_bit) == 0u) {
    atomicOr(&brick_occ[brick_id], oct_bit);
  }
  let col_idx = su.brick_dim.x * su.brick_dim.y * (su.brick_dim.z >> 3u) + bz * su.brick_dim.x + bx;
  let col_bit = 1u << by;
  if ((atomicLoad(&brick_occ[col_idx]) & col_bit) == 0u) {
    atomicOr(&brick_occ[col_idx], col_bit);
  }
}

fn rotate_xz(x: i32, z: i32, rot4: u32) -> vec2<i32> {
  if (rot4 == 1u) { return vec2<i32>(-z, x); }
  if (rot4 == 2u) { return vec2<i32>(-x, -z); }
  if (rot4 == 3u) { return vec2<i32>(z, -x); }
  return vec2<i32>(x, z);
}

fn is_blasted_by_crater(wx: i32, wy: i32, wz: i32, n_craters: i32) -> bool {
  let p = vec2<f32>(f32(wx), f32(wz));
  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = craters[ci];
    if (cr.z <= 0.5) { continue; }
    let d = p - cr.xy;
    let d2 = dot(d, d);
    let r = cr.z * 0.92;
    if (d2 < r * r) {
      let dy = f32(wy) - 34.0;
      if (d2 + dy * dy * 0.45 < r * r) { return true; }
    }
  }
  return false;
}

// Exact 90-degree integer lattice bijections (ZERO smooth voxel rotation, ZERO diagonal pinholes!)
fn snap_facing_xz(lx: i32, lz: i32, dir4: u32) -> vec2<i32> {
  if (dir4 == 0u) { return vec2<i32>( lz, -lx); } // +X forward
  if (dir4 == 1u) { return vec2<i32>( lx,  lz); } // +Z forward
  if (dir4 == 2u) { return vec2<i32>(-lz,  lx); } // -X forward
  return vec2<i32>(-lx, -lz);                     // -Z forward
}

fn swap_yz_up(p: vec3<i32>, piv: vec3<i32>) -> vec3<i32> {
  // +90 deg pitch up: local +Z -> +Y, local +Y -> -Z (raise sword/staff/arms straight skyward!)
  let d = p - piv;
  return vec3<i32>(p.x, piv.y + d.z, piv.z - d.y);
}

fn swap_yz_fwd(p: vec3<i32>, piv: vec3<i32>) -> vec3<i32> {
  // -90 deg pitch forward: local +Y -> +Z, local +Z -> -Y (prone swim / roll / chop!)
  let d = p - piv;
  return vec3<i32>(p.x, piv.y - d.z, piv.z + d.y);
}

fn swap_xz_left(p: vec3<i32>, piv: vec3<i32>) -> vec3<i32> {
  // +90 deg yaw left: local +Z -> +X, local +X -> -Z (sword sweeps flat across chest!)
  let d = p - piv;
  return vec3<i32>(piv.x + d.z, p.y, piv.z - d.x);
}

fn swap_xz_right(p: vec3<i32>, piv: vec3<i32>) -> vec3<i32> {
  // -90 deg yaw right: local +Z -> -X, local +X -> +Z (sword wind-up / shield brace across front!)
  let d = p - piv;
  return vec3<i32>(piv.x - d.z, p.y, piv.z + d.x);
}

// Pure Integer Slice-Shear along Y: shifts (x, z) smoothly per integer Y-slice from pivot!
// Mathematically 100% BIJECTIVE per Y-layer -> ZERO pinholes EVER, ZERO smoothly-rotated cubes!
fn shear_y_xz(p: vec3<i32>, piv_y: i32, sx: f32, sz: f32) -> vec3<i32> {
  let dy = f32(p.y - piv_y);
  return vec3<i32>(p.x + i32(round(dy * sx)), p.y, p.z + i32(round(dy * sz)));
}

fn scale_int_frac(v: i32, num: i32, den: i32) -> i32 {
  if (v >= 0) { return (v * num + (den >> 1)) / den; }
  return -((-v * num + (den >> 1)) / den);
}

@compute @workgroup_size(128, 1, 1)
fn main(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let inst_id = wg_id.y;
  if (inst_id >= su.counts.x) { return; }

  let inst = instances[inst_id];
  let vid = wg_id.x * 128u + lid.x;
  if (vid >= inst.voxel_count) { return; }

  let ax = clamp(inst.pos_x, 0, i32(su.counts.z) - 1);
  let az = clamp(inst.pos_z, 0, i32(su.brick_dim.z) - 1);
  let base_y = surface_y[u32(az) * su.counts.z + u32(ax)] + inst.pos_y_off;
  let n_craters = clamp(i32(su.brick_dim.w & 0xFFFFu), 0, 32);

  // ─── PATH A: Static & Destructible World Structures (kind == 0 or 2) ───
  if (inst.kind == 0u || inst.kind == 2u) {
    let rot4 = inst.rot_and_scale & 3u;
    let scale_byte = (inst.rot_and_scale >> 8u) & 0xFFu;
    let is_upscale = (scale_byte & 0x80u) != 0u;
    let scale_val = max(1, i32(scale_byte & 0x7Fu));
    let cx = i32((inst.rot_and_scale >> 16u) & 0xFFu);
    let cz = i32((inst.rot_and_scale >> 24u) & 0xFFu);

    let p = static_voxels[inst.voxel_offset + vid];
    var lx = i32(p & 0xFFu) - cx;
    var ly = i32((p >> 8u) & 0xFFu);
    var lz = i32((p >> 16u) & 0xFFu) - cz;
    let mat = (p >> 24u) & 0xFFu;

    if (is_upscale && scale_val > 1) {
      let s = min(scale_val, 3);
      let rxz = rotate_xz(lx * s, lz * s, rot4);
      let wx0 = inst.pos_x + rxz.x;
      let wy0 = base_y + ly * s;
      let wz0 = inst.pos_z + rxz.y;
      if (inst.kind == 2u && is_blasted_by_crater(wx0, wy0, wz0, n_craters)) { return; }
      for (var dy = 0; dy < s; dy = dy + 1) {
        for (var dz = 0; dz < s; dz = dz + 1) {
          for (var dx = 0; dx < s; dx = dx + 1) {
            write_voxel_atomic(wx0 + dx, wy0 + dy, wz0 + dz, mat);
          }
        }
      }
    } else {
      if (!is_upscale && scale_val > 1) {
        lx = lx / scale_val; ly = ly / scale_val; lz = lz / scale_val;
      }
      let rxz = rotate_xz(lx, lz, rot4);
      let wx = inst.pos_x + rxz.x;
      let wy = base_y + ly;
      let wz = inst.pos_z + rxz.y;
      if (inst.kind == 2u && is_blasted_by_crater(wx, wy, wz, n_craters)) { return; }
      write_voxel_atomic(wx, wy, wz, mat);
    }
    return;
  }

  // ─── PATH B: 12-Bone Hierarchical Articulated Flat-Pseudovoxel Hero Rig (kind == 1) ───
  // 100% locked to exact 90-deg isometric grid facings (dir4) & pure integer bijective slice-shear FK!
  // Real hip->knee->boot legs, shoulder->elbow->weapon arms, leaning torso, billowing cloth-wave cape, ZERO pinholes!
  let rw = rig_voxels[inst.voxel_offset + vid];
  let cf_keep = clip_frames[0u].w * 0;
  let orig_x = i32(rw.x & 0xFFu) - 128;
  let orig_y = i32((rw.x >> 8u) & 0xFFu) + cf_keep;
  let orig_z = i32((rw.x >> 16u) & 0xFFu) - 128;
  var pos = vec3<i32>(orig_x, orig_y, orig_z);
  let part_id = (rw.x >> 24u) & 0xFFu;

  let ang12 = inst.rot_and_scale & 0xFFFu;
  let dir4 = ((ang12 + 512u) >> 10u) & 3u;
  let scale_code = (inst.rot_and_scale >> 12u) & 0xFu;
  let phase_raw = f32((inst.rot_and_scale >> 16u) & 0xFFu) / 255.0;
  let param = f32((inst.rot_and_scale >> 24u) & 0xFFu) / 255.0;

  let team = inst.anim_packed & 0xFFu;
  let anim_id = (inst.anim_packed >> 8u) & 0xFFu;
  let role = (inst.anim_packed >> 16u) & 0xFFu;

  var mat = rw.y & 0xFFu;
  if (team == 1u) { mat = (rw.y >> 8u) & 0xFFu; }
  else if (team >= 2u) { mat = (rw.y >> 16u) & 0xFFu; }

  // Crisp 16-step handcrafted animation clock (fluid skeletal curves without idle sub-pixel shimmer!)
  let ph = floor(phase_raw * 16.0) / 16.0;
  let cyc = ph * 6.28318530718;
  let sc = sin(cyc);
  let cc = cos(cyc);

  // Hierarchical 12-bone FK pose parameters:
  var root_off = vec3<i32>(0, 0, 0);
  var torso_sx = 0.0;      // side lean shear (dx per +dy from waist y=21)
  var torso_sz = 0.0;      // forward lean shear (dz per +dy from waist y=21)
  var head_off = vec3<i32>(0, 0, 0);
  var cape_billow = 0.16;  // backward shear along -Z
  var cape_flutter = 0.45; // sinusoidal cloth ripple amplitude
  var cape_lift = 0.0;     // upward lift on jump/sprint

  // 2-bone legs: hip_sz (+ = thigh swings forward), knee_bend (+ = shin tucks backward), foot_lift (int dy)
  var hip_l_sz = 0.0;
  var knee_l_bend = 0.0;
  var foot_l_lift = 0i;
  var hip_r_sz = 0.0;
  var knee_r_bend = 0.0;
  var foot_r_lift = 0i;

  // 2-bone arms: arm_sx/sz (upper arm shear from shoulder y=30->elbow y=23), hand_off (extra wrist shift), hand_mode (0=fwd, 1=up90, 2=right90, 3=left90, 4=fwd_prone)
  var arm_r_sx = 0.0;
  var arm_r_sz = 0.0;
  var arm_r_dy = 0i;
  var hand_r_off = vec3<i32>(0, 0, 0);
  var hand_r_mode = 0u;

  var arm_l_sx = 0.0;
  var arm_l_sz = 0.0;
  var arm_l_dy = 0i;
  var hand_l_off = vec3<i32>(0, 0, 0);
  var hand_l_mode = 0u;

  var body_roll_q = 0u;    // 0=upright, 1=90deg prone, 2=180deg inv, 3=270deg back
  var prone_swim = false;
  var emit_slash_trail = false;

  if (anim_id == 0u) {
    // CALM READY IDLE (gentle 2-step chest breath + subtle cape breeze — rock-solid silhouette!)
    let br = select(0i, 1i, sc > 0.35);
    torso_sz = 0.04;
    head_off.y = br;
    arm_r_dy = br;
    arm_l_dy = br;
    cape_billow = 0.10;
    cape_flutter = 0.35;
    hip_l_sz = 0.08;
    hip_r_sz = -0.08;
  } else if (anim_id == 1u) {
    // ATHLETIC 16-FRAME WALK (true 2-bone thigh+knee stride, counter-swinging arms, weight bob, flowing cape!)
    root_off.y = i32(round(abs(sc) * 1.5 - 0.5));
    torso_sz = 0.14;
    torso_sx = 0.06 * sc;
    cape_billow = 0.24;
    cape_flutter = 0.85;

    hip_l_sz = 0.42 * sc;
    knee_l_bend = max(0.0, -cc) * 0.58 + 0.08;
    foot_l_lift = i32(round(max(0.0, -cc) * 2.4));

    hip_r_sz = -0.42 * sc;
    knee_r_bend = max(0.0, cc) * 0.58 + 0.08;
    foot_r_lift = i32(round(max(0.0, cc) * 2.4));

    arm_l_sz = -0.34 * sc + 0.10;
    hand_l_off = vec3<i32>(0, i32(round(max(0.0, -sc) * 1.4)), i32(round(-sc * 1.8)));
    arm_r_sz = 0.34 * sc - 0.06;
    hand_r_off = vec3<i32>(0, i32(round(max(0.0, sc) * 1.2)), i32(round(sc * 1.8)));
  } else if (anim_id == 2u) {
    // DYNAMIC SPRINT (athletic forward lean, high-knee pump, swept-back sword, billowing cape!)
    root_off.y = i32(round(abs(sc) * 2.2 - 1.4));
    root_off.z = 1i;
    torso_sz = 0.28;
    torso_sx = 0.10 * sc;
    cape_billow = 0.48;
    cape_flutter = 1.65;
    cape_lift = 0.14;

    hip_l_sz = 0.62 * sc + 0.08;
    knee_l_bend = max(0.0, -cc) * 0.85 + 0.18;
    foot_l_lift = i32(round(max(0.0, -cc) * 3.8));

    hip_r_sz = -0.62 * sc + 0.08;
    knee_r_bend = max(0.0, cc) * 0.85 + 0.18;
    foot_r_lift = i32(round(max(0.0, cc) * 3.8));

    arm_l_sz = -0.45 * sc + 0.28;
    arm_l_dy = 1i;
    hand_l_off = vec3<i32>(-1, 1, 2);
    arm_r_sz = 0.28 * sc - 0.42;
    hand_r_off = vec3<i32>(0, 0, -2);
  } else if (anim_id == 3u) {
    // JUMP / APEX HANG / FALL (real bent-knee midair tuck + trailing cape!)
    let vy = (param - 0.5) * 2.0;
    let rise = clamp(vy * 2.0, 0.0, 1.0);
    let fall = clamp(-vy * 2.0, 0.0, 1.0);
    torso_sz = 0.16 * rise + 0.08 * fall;
    cape_billow = 0.26 + 0.36 * fall;
    cape_flutter = 1.10;
    cape_lift = -0.10 * rise + 0.24 * fall;

    hip_l_sz = 0.58 * rise + 0.36 * fall + 0.18;
    knee_l_bend = 0.82 * rise + 0.65 * fall + 0.20;
    foot_l_lift = i32(round(3.6 * rise + 2.4 * fall + 1.0));

    hip_r_sz = -0.24 * rise + 0.22 * fall;
    knee_r_bend = 0.42 * rise + 0.55 * fall + 0.14;
    foot_r_lift = i32(round(1.6 * rise + 2.0 * fall));

    arm_l_sx = 0.22 * fall + 0.12;
    arm_l_dy = i32(round(2.5 * rise + 3.0 * fall));
    arm_r_sx = -0.22 * fall - 0.12;
    arm_r_dy = i32(round(2.5 * rise + 3.0 * fall));
  } else if (anim_id == 4u) {
    // WALL CLIMBING (alternating hand-over-hand reaching + high opposite knee drive!)
    root_off.z = -2i;
    torso_sz = 0.10;
    torso_sx = -0.08 * sc;
    cape_billow = 0.08;
    cape_flutter = 0.25;

    hand_l_mode = 1u;
    hand_r_mode = 1u;
    arm_l_dy = i32(round(2.0 + 2.4 * sc));
    arm_r_dy = i32(round(2.0 - 2.4 * sc));
    hand_l_off = vec3<i32>(0, 0, 2);
    hand_r_off = vec3<i32>(0, 0, 2);

    hip_l_sz = 0.42 - 0.26 * sc;
    knee_l_bend = 0.65 - 0.30 * sc;
    foot_l_lift = i32(round(2.6 - 2.2 * sc));

    hip_r_sz = 0.42 + 0.26 * sc;
    knee_r_bend = 0.65 + 0.30 * sc;
    foot_r_lift = i32(round(2.6 + 2.2 * sc));
  } else if (anim_id == 5u) {
    // ARCANE FLIGHT (heroic levitating hover + flowing cape!)
    root_off.y = 2i + i32(round(sc * 1.4));
    torso_sz = 0.20;
    cape_billow = 0.45;
    cape_flutter = 1.45;
    cape_lift = 0.16;

    hip_l_sz = -0.22; knee_l_bend = 0.32; foot_l_lift = 1i;
    hip_r_sz = -0.10; knee_r_bend = 0.18;
    arm_l_sx = 0.26; arm_l_dy = 2i;
    arm_r_sx = -0.26; arm_r_dy = 2i;
  } else if (anim_id == 6u) {
    // STEALTH CRAWL / CROUCH (deep knee bend + low forward torso!)
    let mv = clamp(param * 1.4, 0.0, 1.0);
    root_off.y = -6i;
    torso_sz = 0.32;
    cape_billow = 0.30;
    hip_l_sz = 0.48 + 0.24 * sc * mv;
    knee_l_bend = 0.85;
    foot_l_lift = i32(round(4.0 + max(0.0, -cc) * 1.8 * mv));
    hip_r_sz = 0.48 - 0.24 * sc * mv;
    knee_r_bend = 0.85;
    foot_r_lift = i32(round(4.0 + max(0.0, cc) * 1.8 * mv));
    arm_l_sz = 0.25; hand_l_off = vec3<i32>(-1, 0, 2);
  } else if (anim_id == 7u) {
    // POWER SLIDE (low leaned-back knight slide, lead leg kicked forward, shield braced!)
    root_off.y = -6i;
    torso_sz = -0.28;
    cape_billow = 0.22;
    hip_l_sz = 0.68; knee_l_bend = 0.05; foot_l_lift = 3i;
    hip_r_sz = 0.10; knee_r_bend = 0.92; foot_r_lift = 4i;
    arm_l_sz = 0.45; hand_l_off = vec3<i32>(-2, 0, 3);
    arm_r_sz = -0.35;
  } else if (anim_id == 8u) {
    // AEGIS GUARD / PARRY STANCE (shield swung 90-deg flat across front + braced knees!)
    root_off.y = -2i;
    torso_sz = 0.16;
    torso_sx = -0.10;
    cape_billow = 0.22;
    hip_l_sz = 0.36; knee_l_bend = 0.42; foot_l_lift = 1i;
    hip_r_sz = -0.32; knee_r_bend = 0.34;
    hand_l_mode = 2u; // 90 deg right -> flat across chest!
    hand_l_off = vec3<i32>(-3, 1, 5);
    arm_r_sz = -0.22; arm_r_dy = 1i; hand_r_off = vec3<i32>(-1, 1, -2);
  } else if (anim_id == 9u) {
    // COMBAT DODGE ROLL (crisp 4-orientation tucked somersault with vertical hop arc!)
    body_roll_q = u32(floor(ph * 4.0)) & 3u;
    let tuck = sin(ph * 3.14159265);
    root_off.y = -i32(round(4.0 * tuck));
    hip_l_sz = 0.45; knee_l_bend = 0.85; foot_l_lift = 4i;
    hip_r_sz = 0.45; knee_r_bend = 0.85; foot_r_lift = 4i;
  } else if (anim_id == 10u) {
    // LEDGE MANTLE (2-phase pull-up & knee vault over ledge lip!)
    if (ph < 0.50) {
      let u = ph / 0.50;
      root_off.y = -i32(round(6.0 * (1.0 - u)));
      torso_sz = 0.24 * u + 0.10;
      hand_l_mode = 1u; hand_r_mode = 1u;
      arm_l_dy = i32(round(1.0 - 2.0 * u));
      arm_r_dy = i32(round(1.0 - 2.0 * u));
      hand_l_off = vec3<i32>(0, 0, 3);
      hand_r_off = vec3<i32>(0, 0, 3);
      hip_l_sz = 0.62 * u; knee_l_bend = 0.85 * u; foot_l_lift = i32(round(4.0 * u));
    } else {
      let inv = 1.0 - (ph - 0.50) / 0.50;
      torso_sz = 0.34 * inv;
      hip_l_sz = 0.62 * inv; knee_l_bend = 0.85 * inv; foot_l_lift = i32(round(4.0 * inv));
      cape_billow = 0.42 * inv + 0.15;
    }
  } else if (anim_id == 11u) {
    // SWIMMING (prone 90-deg freestyle arm strokes & flutter kicks when moving, upright treading when idle!)
    if (param > 0.22) {
      prone_swim = true;
      root_off.y = -2i + i32(round(sc * 0.8));
      arm_l_dy = i32(round(3.0 * sc));
      arm_r_dy = i32(round(-3.0 * sc));
      hip_l_sz = 0.35 * sc;
      hip_r_sz = -0.35 * sc;
    } else {
      root_off.y = -4i + i32(round(sc * 1.1));
      arm_l_sx = 0.25 + 0.15 * sc;
      arm_r_sx = -0.25 - 0.15 * sc;
      hip_l_sz = 0.22 * sc; knee_l_bend = 0.35;
      hip_r_sz = -0.22 * sc; knee_r_bend = 0.35;
    }
  } else if (anim_id == 12u) {
    // PRIMARY SWORD CLEAVE (3-stage athletic skeletal wind-up -> forward lunge -> sweeping follow-through!)
    if (ph < 0.38) {
      // Stage 1: Coiled Wind-Up (torso twists/pulls back, sword snaps 90 deg right & rises!)
      let u = ph / 0.38;
      torso_sz = -0.14 * u;
      torso_sx = -0.16 * u;
      arm_r_sx = -0.22 * u;
      arm_r_sz = -0.32 * u;
      arm_r_dy = i32(round(2.4 * u));
      hand_r_mode = 2u; // 90 deg right wind-up!
      hand_r_off = vec3<i32>(-2, 1, -1);
      arm_l_sz = 0.30 * u;
      hand_l_off = vec3<i32>(1, 0, 2);
      hip_l_sz = 0.22 * u; knee_l_bend = 0.28 * u;
      hip_r_sz = -0.26 * u;
      cape_billow = 0.20 + 0.14 * u;
    } else if (ph < 0.54) {
      // Stage 2: Explosive Mid-Swing Lunge (sword drives straight forward-extended!)
      torso_sz = 0.24;
      torso_sx = 0.06;
      arm_r_sz = 0.45;
      hand_r_mode = 0u;
      hand_r_off = vec3<i32>(2, 0, 4);
      arm_l_sz = -0.10;
      hip_l_sz = 0.44; knee_l_bend = 0.42;
      hip_r_sz = -0.38;
      cape_billow = 0.46;
      cape_flutter = 1.6;
      emit_slash_trail = true;
    } else if (ph < 0.84) {
      // Stage 3: Full Sweeping Follow-Through (sword snaps 90 deg left across chest!)
      let u = (ph - 0.54) / 0.30;
      torso_sz = 0.26;
      torso_sx = 0.18 * u + 0.08;
      arm_r_sx = 0.28 * u + 0.12;
      arm_r_sz = 0.40;
      hand_r_mode = 3u; // 90 deg left across front!
      hand_r_off = vec3<i32>(4, 0, 5);
      arm_l_sz = -0.28;
      hand_l_off = vec3<i32>(2, 1, -2);
      hip_l_sz = 0.48; knee_l_bend = 0.48;
      hip_r_sz = -0.40;
      cape_billow = 0.52;
      cape_flutter = 1.8;
      emit_slash_trail = true;
    } else {
      // Stage 4: Crisp Recovery back to combat guard
      let inv = 1.0 - (ph - 0.84) / 0.16;
      torso_sz = 0.22 * inv;
      torso_sx = 0.18 * inv;
      arm_r_sz = 0.26 * inv;
      hand_r_off = vec3<i32>(i32(round(2.0 * inv)), 0, i32(round(2.0 * inv)));
      hip_l_sz = 0.35 * inv;
      hip_r_sz = -0.30 * inv;
      cape_billow = 0.36 * inv + 0.12;
    }
    // Upper/Lower-Body Masked RUN-AND-SLASH: full 2-bone running legs while slashing on the move!
    let run_w = clamp(param * 1.25, 0.0, 1.0);
    if (run_w > 0.06) {
      let rph = f32((inst.anim_packed >> 26u) & 0x3Fu) * (6.28318530718 / 64.0);
      let rs = sin(rph);
      let rc = cos(rph);
      hip_l_sz = mix(hip_l_sz, 0.58 * rs + 0.08, run_w);
      knee_l_bend = mix(knee_l_bend, max(0.0, -rc) * 0.82 + 0.16, run_w);
      foot_l_lift = i32(round(max(0.0, -rc) * 3.4 * run_w));
      hip_r_sz = mix(hip_r_sz, -0.58 * rs + 0.08, run_w);
      knee_r_bend = mix(knee_r_bend, max(0.0, rc) * 0.82 + 0.16, run_w);
      foot_r_lift = i32(round(max(0.0, rc) * 3.4 * run_w));
      root_off.y = root_off.y + i32(round(abs(rs) * 1.6 * run_w));
      cape_billow = max(cape_billow, 0.48 * run_w);
    }
  } else if (anim_id == 13u) {
    // SPECIAL SEISMIC OVERHEAD SLAM (leap up + raise overhead 90 deg -> violent downward ground smash!)
    if (ph < 0.52) {
      let u = ph / 0.52;
      root_off.y = i32(round(4.0 * u));
      torso_sz = -0.18 * u;
      hand_r_mode = 1u; hand_l_mode = 1u;
      arm_r_dy = i32(round(4.0 * u));
      arm_l_dy = i32(round(3.0 * u));
      hip_l_sz = 0.42 * u; knee_l_bend = 0.65 * u; foot_l_lift = i32(round(3.0 * u));
      cape_billow = 0.45 * u + 0.16;
    } else if (ph < 0.86) {
      let u = (ph - 0.52) / 0.34;
      root_off.y = i32(round(4.0 * (1.0 - u) - 3.0 * u));
      torso_sz = 0.38 * u + 0.10;
      arm_r_sz = 0.48;
      arm_r_dy = -4i;
      hand_r_off = vec3<i32>(2, -2, 4);
      arm_l_sz = 0.28; arm_l_dy = -2i;
      hip_l_sz = 0.52; knee_l_bend = 0.62;
      hip_r_sz = -0.36; knee_r_bend = 0.44;
      cape_billow = 0.65;
      cape_lift = 0.20;
      emit_slash_trail = true;
    } else {
      let inv = 1.0 - (ph - 0.86) / 0.14;
      root_off.y = -i32(round(3.0 * inv));
      torso_sz = 0.32 * inv;
      cape_billow = 0.48 * inv + 0.14;
    }
  } else {
    // SPELL CHANNELING / ARCHER BOW DRAW (anim_id == 14)
    let pulse = sin(ph * 18.8495);
    if (role == 1u) {
      torso_sx = -0.14;
      arm_l_sz = 0.42; arm_l_dy = 2i; hand_l_off = vec3<i32>(-1, 1, 3);
      arm_r_sz = -0.34; arm_r_dy = 2i; hand_r_off = vec3<i32>(1, 1, -2);
      hip_l_sz = 0.28; hip_r_sz = -0.26;
      cape_billow = 0.28 + 0.08 * pulse;
    } else {
      torso_sz = -0.12;
      hand_r_mode = 1u;
      arm_r_dy = 2i + i32(round(pulse));
      hand_r_off = vec3<i32>(0, 1, 1);
      arm_l_sx = 0.24; arm_l_sz = 0.28; arm_l_dy = 3i + i32(round(pulse));
      hip_l_sz = 0.20; hip_r_sz = -0.20;
      cape_billow = 0.52 + 0.14 * pulse;
      cape_flutter = 1.55;
      cape_lift = 0.14;
    }
  }

  // ─── Apply Pure Integer Bijective 12-Bone Hierarchical FK Chain! ───
  let sh_off = vec3<i32>(i32(round(9.0 * torso_sx)), 0, i32(round(9.0 * torso_sz)));
  let neck_off = vec3<i32>(i32(round(11.0 * torso_sx)), 0, i32(round(11.0 * torso_sz)));

  if (part_id == 1u) {
    // Torso: smooth integer slice-shear from waist pivot (y=21)
    pos = shear_y_xz(pos, 21, torso_sx, torso_sz);
  } else if (part_id == 2u) {
    // Head: stays 100% rigid & crisp, anchored cleanly to neck joint!
    pos = pos + neck_off + head_off;
  } else if (part_id == 3u) {
    // Cape: anchored at shoulder clasp (y=31), flowing 2-frequency travelling cloth-wave integer shear!
    let u_c = clamp(f32(31 - pos.y) / 22.0, 0.0, 1.0);
    let wave = sin(cyc * 2.0 - u_c * 4.5) * cape_flutter * u_c;
    let dz_c = -i32(round(u_c * 14.0 * cape_billow + wave));
    let dy_c = i32(round(u_c * 10.0 * cape_lift));
    pos = pos + sh_off + vec3<i32>(0, dy_c, dz_c);
  } else if (part_id == 4u) {
    // Right Upper Arm: anchored to right shoulder, shears smoothly to elbow (y=23)
    pos = shear_y_xz(pos, 30, -arm_r_sx, -arm_r_sz) + sh_off + vec3<i32>(0, arm_r_dy, 0);
  } else if (part_id == 5u) {
    // Right Forearm + Weapon: anchored to exact elbow endpoint + exact 90-deg discrete weapon orientation!
    let el_r = sh_off + vec3<i32>(i32(round(7.0 * arm_r_sx)), arm_r_dy, i32(round(7.0 * arm_r_sz)));
    if (hand_r_mode == 1u) { pos = swap_yz_up(pos, vec3<i32>(-8, 23, 0)); }
    else if (hand_r_mode == 2u) { pos = swap_xz_right(pos, vec3<i32>(-8, 23, 0)); }
    else if (hand_r_mode == 3u) { pos = swap_xz_left(pos, vec3<i32>(-8, 23, 0)); }
    pos = pos + el_r + hand_r_off;
  } else if (part_id == 6u) {
    // Left Upper Arm: anchored to left shoulder, shears smoothly to elbow (y=23)
    pos = shear_y_xz(pos, 30, -arm_l_sx, -arm_l_sz) + sh_off + vec3<i32>(0, arm_l_dy, 0);
  } else if (part_id == 7u) {
    // Left Forearm + Shield/Bow: anchored to exact elbow endpoint + exact 90-deg discrete orientation!
    let el_l = sh_off + vec3<i32>(i32(round(7.0 * arm_l_sx)), arm_l_dy, i32(round(7.0 * arm_l_sz)));
    if (hand_l_mode == 1u) { pos = swap_yz_up(pos, vec3<i32>(8, 23, 0)); }
    else if (hand_l_mode == 2u) { pos = swap_xz_right(pos, vec3<i32>(8, 23, 0)); }
    else if (hand_l_mode == 3u) { pos = swap_xz_left(pos, vec3<i32>(8, 23, 0)); }
    pos = pos + el_l + hand_l_off;
  } else if (part_id == 8u) {
    // Left Thigh (y=10..18): integer shear from hip (y=18) -> knee (y=10)
    pos = shear_y_xz(pos, 18, 0.0, -hip_l_sz);
  } else if (part_id == 9u) {
    // Left Shin (y=4..10) + Rigid Boot (y=0..3): anchored cleanly to knee joint!
    let knee_l_dz = i32(round(8.0 * hip_l_sz));
    if (orig_y >= 4) {
      pos = shear_y_xz(pos, 10, 0.0, knee_l_bend) + vec3<i32>(0, foot_l_lift, knee_l_dz);
    } else {
      let ank_dz = -i32(round(6.0 * knee_l_bend));
      pos = pos + vec3<i32>(0, foot_l_lift, knee_l_dz + ank_dz);
    }
  } else if (part_id == 10u) {
    // Right Thigh (y=10..18): integer shear from hip (y=18) -> knee (y=10)
    pos = shear_y_xz(pos, 18, 0.0, -hip_r_sz);
  } else if (part_id == 11u) {
    // Right Shin (y=4..10) + Rigid Boot (y=0..3): anchored cleanly to knee joint!
    let knee_r_dz = i32(round(8.0 * hip_r_sz));
    if (orig_y >= 4) {
      pos = shear_y_xz(pos, 10, 0.0, knee_r_bend) + vec3<i32>(0, foot_r_lift, knee_r_dz);
    } else {
      let ank_dz = -i32(round(6.0 * knee_r_bend));
      pos = pos + vec3<i32>(0, foot_r_lift, knee_r_dz + ank_dz);
    }
  }

  // Apply crisp exact 90-deg body orientations for Dodge Roll & Prone Swimming!
  if (body_roll_q != 0u) {
    let piv = vec3<i32>(0, 18, 0);
    if (body_roll_q == 1u) { pos = swap_yz_fwd(pos, piv); }
    else if (body_roll_q == 2u) { pos = swap_yz_fwd(swap_yz_fwd(pos, piv), piv); }
    else if (body_roll_q == 3u) { pos = swap_yz_up(pos, piv); }
  } else if (prone_swim) {
    let piv = vec3<i32>(0, 18, 0);
    if (part_id != 2u) {
      pos = swap_yz_fwd(pos, piv);
    } else {
      pos = pos + vec3<i32>(0, -14, 14);
    }
  }

  pos = pos + root_off;

  // Clean integer/surjective grid scaling (ZERO fractional distortion, ZERO pinholes!)
  // scale_mode: 0 = Compact (3/4), 1 = 1:1 Native Grid (default on 768/1024!), 2 = 2x Chunky Hero
  let scale_mode = (su.brick_dim.w >> 16u) & 3u;
  let is_512 = su.counts.z <= 512u;
  let is_sub = (scale_code == 1u);

  var sp = pos;
  var block_s = 1i;
  if (is_512) {
    if (scale_mode == 0u) {
      sp = vec3<i32>(scale_int_frac(pos.x, 5, 8), scale_int_frac(pos.y, 5, 8), scale_int_frac(pos.z, 5, 8));
    } else if (scale_mode == 1u) {
      sp = vec3<i32>(scale_int_frac(pos.x, 3, 4), scale_int_frac(pos.y, 3, 4), scale_int_frac(pos.z, 3, 4));
    }
  } else {
    if (scale_mode == 0u) {
      sp = vec3<i32>(scale_int_frac(pos.x, 3, 4), scale_int_frac(pos.y, 3, 4), scale_int_frac(pos.z, 3, 4));
    } else if (scale_mode == 2u) {
      block_s = 2i;
    }
  }
  if (is_sub) {
    sp = vec3<i32>(scale_int_frac(sp.x, 4, 5), scale_int_frac(sp.y, 4, 5), scale_int_frac(sp.z, 4, 5));
    block_s = 1i;
  }

  let rxz = snap_facing_xz(sp.x * block_s, sp.z * block_s, dir4);
  let wx0 = inst.pos_x + rxz.x;
  let wy0 = base_y + sp.y * block_s;
  let wz0 = inst.pos_z + rxz.y;

  if (block_s == 1i) {
    write_voxel_atomic(wx0, wy0, wz0, mat);
  } else {
    for (var dy = 0; dy < 2; dy = dy + 1) {
      for (var dz = 0; dz < 2; dz = dz + 1) {
        for (var dx = 0; dx < 2; dx = dx + 1) {
          write_voxel_atomic(wx0 + dx, wy0 + dy, wz0 + dz, mat);
        }
      }
    }
  }

  // Subtle Grid-Snapped Blade-Edge Motion Gleam on active cleave (zero debris particles!)
  let slash_byte = (su.brick_dim.w >> 18u) & 0xFFu;
  if (emit_slash_trail && part_id == 5u && orig_z >= 10 && slash_byte > 10u) {
    let smat = select(32u, select(34u, 33u, team >= 2u), team >= 1u);
    let reach = select(1i, 3i, slash_byte >= 85u);
    for (var k = 1i; k <= reach; k = k + 1i) {
      let arxz = snap_facing_xz((sp.x + k) * block_s, (sp.z + k) * block_s, dir4);
      write_voxel_atomic(inst.pos_x + arxz.x, wy0, inst.pos_z + arxz.y, smat);
    }
  }
}
`,ar=`
struct Particle {
  pos_state: vec4<f32>, // xyz = pos, w: 0=free, >0=flying, <0=SETTLED permanently (-1.0 - stack_off)
  vel_meta: vec4<f32>,  // xyz = vel, w = bitcast<f32>(mat | (fclass<<8) | (sz<<12) | (seed8<<16))
};

struct ParticleUniforms {
  sim_params: vec4<f32>,   // x=time_s, y=dt, z=weather_mode, w=fx_mode
  burst_origin: vec4<f32>, // xy=blast_xz, z=blast_radius, w=num_craters
  phase_meta: vec4<f32>,   // x=phase (0=harvest, 1=step, 2=clear), y=ring_idx, z=slot_cnt, w=0
  world_dim: vec4<u32>,    // x=wx, y=wy, z=wz, w=bx
  brick_dim: vec4<u32>,    // x=bx, y=by, z=bz, w=0
  impact_dir: vec4<f32>,   // x=dir_x, y=dir_z, z=dir_strength (0..1), w=impact_kind (0=block,1=slash,2=bolt,3=slam,4=big_magic)
};

@group(0) @binding(0) var<storage, read> surface_y: array<i32>;
@group(0) @binding(1) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(2) var<storage, read_write> voxels: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read_write> brick_occ: array<atomic<u32>>;
@group(0) @binding(4) var<uniform> pu: ParticleUniforms;

const DEBRIS_POOL: u32 = 61440u;
const FC_GRANULAR: u32 = 0u;
const FC_CLOD: u32     = 1u;
const FC_MASONRY: u32  = 2u;
const FC_TIMBER: u32   = 3u;
const FC_FOLIAGE: u32  = 4u;
const FC_SPLASH: u32   = 5u;
const FC_MAGMA: u32    = 6u;

fn hash_u32(x_in: u32) -> u32 {
  var x = x_in;
  x = x ^ (x >> 16u);
  x = x * 0x7feb352du;
  x = x ^ (x >> 15u);
  x = x * 0x846ca68bu;
  x = x ^ (x >> 16u);
  return x;
}

fn rand01(seed: u32) -> f32 {
  return f32(hash_u32(seed) & 0x00FFFFFFu) / 16777216.0;
}

fn read_voxel_raw(wx: i32, wy: i32, wz: i32) -> u32 {
  let w_x = i32(pu.world_dim.x);
  let w_y = i32(pu.world_dim.y);
  let w_z = i32(pu.world_dim.z);
  if (wx < 0 || wy < 0 || wz < 0 || wx >= w_x || wy >= w_y || wz >= w_z) { return 0u; }
  let bx = u32(wx) >> 3u;
  let by = u32(wy) >> 3u;
  let bz = u32(wz) >> 3u;
  let brick_id = (bz * pu.brick_dim.x + bx) * pu.brick_dim.y + by;
  if (atomicLoad(&brick_occ[brick_id]) == 0u) { return 0u; }
  let lx = u32(wx) & 7u;
  let ly = u32(wy) & 7u;
  let lz = u32(wz) & 7u;
  let word = atomicLoad(&voxels[brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u)]);
  return (word >> ((ly & 3u) * 8u)) & 0xFFu;
}

fn write_voxel_atomic(wx: i32, wy: i32, wz: i32, mat: u32) {
  let w_x = i32(pu.world_dim.x);
  let w_y = i32(pu.world_dim.y);
  let w_z = i32(pu.world_dim.z);
  if (wx < 0 || wy < 0 || wz < 0 || wx >= w_x || wy >= w_y || wz >= w_z || mat == 0u) { return; }
  let bx = u32(wx) >> 3u;
  let by = u32(wy) >> 3u;
  let bz = u32(wz) >> 3u;
  let brick_id = (bz * pu.brick_dim.x + bx) * pu.brick_dim.y + by;

  let lx = u32(wx) & 7u;
  let ly = u32(wy) & 7u;
  let lz = u32(wz) & 7u;
  let word_idx = brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u);
  let shift = (ly & 3u) * 8u;
  let mask = 0xFFu << shift;
  let shifted = (mat & 0xFFu) << shift;
  atomicAnd(&voxels[word_idx], mask ^ 0xFFFFFFFFu);
  atomicOr(&voxels[word_idx], shifted);
  let oct_bit = 1u << ((lx >> 2u) | ((ly >> 2u) << 1u) | ((lz >> 2u) << 2u));
  if ((atomicLoad(&brick_occ[brick_id]) & oct_bit) == 0u) {
    atomicOr(&brick_occ[brick_id], oct_bit);
  }
  let col_idx = pu.brick_dim.x * pu.brick_dim.y * pu.brick_dim.z + bz * pu.brick_dim.x + bx;
  let col_bit = 1u << by;
  if ((atomicLoad(&brick_occ[col_idx]) & col_bit) == 0u) {
    atomicOr(&brick_occ[col_idx], col_bit);
  }
}

fn classify_material(mat: u32) -> u32 {
  if (mat == 6u || mat == 7u) { return FC_GRANULAR; }
  if (mat == 3u || mat == 4u || mat == 5u) { return FC_CLOD; }
  if (mat == 1u || mat == 2u || mat == 8u || mat == 14u || mat == 15u) { return FC_MASONRY; }
  if (mat == 9u || mat == 10u) { return FC_TIMBER; }
  if (mat == 13u) { return FC_FOLIAGE; }
  if (mat == 11u || mat == 12u) { return FC_SPLASH; }
  if (mat == 33u || mat == 34u) { return FC_MAGMA; }
  if (mat >= 32u && mat < 64u) { return FC_GRANULAR; }
  return FC_MASONRY;
}

fn pack_meta(mat: u32, fclass: u32, sz: u32, seed8: u32) -> u32 {
  return (mat & 0xFFu) | ((fclass & 0xFu) << 8u) | ((sz & 0xFu) << 12u) | ((seed8 & 0xFFu) << 16u);
}

fn stamp_chunk(wx: i32, wy: i32, wz: i32, mat: u32, fclass: u32, sz: u32, seed8: u32) {
  if (sz <= 1u || fclass == FC_GRANULAR || fclass == FC_FOLIAGE || fclass == FC_SPLASH) {
    write_voxel_atomic(wx, wy, wz, mat);
    return;
  }
  if (fclass == FC_TIMBER) {
    let orient = seed8 & 3u;
    let len = i32(min(sz, 3u));
    for (var k = 0; k < len; k = k + 1) {
      if (orient == 0u) { write_voxel_atomic(wx + k, wy, wz, mat); }
      else if (orient == 1u) { write_voxel_atomic(wx, wy, wz + k, mat); }
      else if (orient == 2u) { write_voxel_atomic(wx + k, wy + (k & 1), wz, mat); }
      else { write_voxel_atomic(wx, wy + (k & 1), wz + k, mat); }
    }
    return;
  }
  if (fclass == FC_CLOD || fclass == FC_MAGMA) {
    write_voxel_atomic(wx, wy, wz, mat);
    write_voxel_atomic(wx + 1, wy, wz, mat);
    write_voxel_atomic(wx, wy, wz + 1, mat);
    if ((seed8 & 1u) != 0u) { write_voxel_atomic(wx + 1, wy, wz + 1, mat); }
    if ((seed8 & 2u) != 0u) { write_voxel_atomic(wx, wy + 1, wz, mat); }
    return;
  }
  let s = i32(min(sz, 3u));
  for (var dy = 0; dy < s; dy = dy + 1) {
    for (var dz = 0; dz < s; dz = dz + 1) {
      for (var dx = 0; dx < s; dx = dx + 1) {
        if (s == 3) {
          let edge = select(0i, 1i, dx == 0 || dx == 2) + select(0i, 1i, dy == 0 || dy == 2) + select(0i, 1i, dz == 0 || dz == 2);
          if (edge == 3 && (((seed8 >> u32((dx + dz) & 7)) & 1u) != 0u)) { continue; }
        }
        let m = select(mat, 1u, s == 3 && dy == 0 && dx == 1 && dz == 1 && mat == 8u);
        write_voxel_atomic(wx + dx, wy + dy, wz + dz, m);
      }
    }
  }
}

@compute @workgroup_size(128, 1, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let pid = gid.x;
  if (pid >= 65536u) { return; }

  let wx_i = i32(pu.world_dim.x);
  let wy_i = i32(pu.world_dim.y);
  let wz_i = i32(pu.world_dim.z);
  let wx_f = f32(wx_i);
  let wy_f = f32(wy_i);
  let wz_f = f32(wz_i);
  let phase = i32(round(pu.phase_meta.x));
  let t = pu.sim_params.x;

  if (phase == 2) {
    particles[pid].pos_state = vec4<f32>(0.0);
    particles[pid].vel_meta = vec4<f32>(0.0);
    return;
  }

  if (phase == 0) {
    if (pid >= DEBRIS_POOL) { return; }
    let bxy = pu.burst_origin.xy;
    let brad = max(10.0, pu.burst_origin.z);
    let ring_idx = u32(round(pu.phase_meta.y));
    let slot_cnt = max(96u, u32(round(pu.phase_meta.z)));
    let imp_kind = i32(round(pu.impact_dir.w));
    let dir_str = clamp(pu.impact_dir.z, 0.0, 1.0);
    let bucket_start = (ring_idx * 512u) % DEBRIS_POOL;

    let p = particles[pid];

    // Only BIG MAGIC (kind == 4) re-launches settled rubble across the whole blast radius!
    if (imp_kind >= 4 && p.pos_state.w < -0.5) {
      let d2d = p.pos_state.xz - bxy;
      let dist = length(d2d);
      if (dist < brad * 2.0) {
        let sd = pid * 1664525u + u32(t * 1000.0);
        let dir = select(vec2<f32>(cos(rand01(sd) * 6.28318), sin(rand01(sd) * 6.28318)), d2d / dist, dist > 0.5);
        let falloff = pow(clamp(1.0 - dist / (brad * 2.0), 0.05, 1.0), 1.35);
        let pmeta = bitcast<u32>(p.vel_meta.w);
        let fclass = (pmeta >> 8u) & 0xFu;
        let csz = (pmeta >> 12u) & 0xFu;
        let mass_inv = select(select(1.15f, 0.80f, csz == 2u), 0.58f, csz >= 3u);
        let kick = select(select(185.0f, 225.0f, fclass == FC_GRANULAR), 165.0f, fclass == FC_MASONRY) * mass_inv;
        let new_vel = vec3<f32>(
          dir.x * (35.0 + falloff * kick * (0.65 + rand01(sd + 1u) * 0.65)),
          55.0 + falloff * kick * (0.75 + rand01(sd + 2u) * 0.70),
          dir.y * (35.0 + falloff * kick * (0.65 + rand01(sd + 3u) * 0.65))
        );
        particles[pid].pos_state = vec4<f32>(p.pos_state.x, p.pos_state.y + 1.5, p.pos_state.z, 2.2);
        particles[pid].vel_meta = vec4<f32>(new_vel, p.vel_meta.w);
        return;
      }
    }

    var in_bucket = false;
    if (bucket_start + slot_cnt <= DEBRIS_POOL) {
      in_bucket = (pid >= bucket_start) && (pid < bucket_start + slot_cnt);
    } else {
      in_bucket = (pid >= bucket_start) || (pid < (bucket_start + slot_cnt - DEBRIS_POOL));
    }
    if (!in_bucket) { return; }

    let sd = pid * 2654435761u + u32(t * 1000.0) + ring_idx * 97531u;
    let ang = rand01(sd + 1u) * 6.2831853;
    let rad_u = sqrt(rand01(sd + 2u));
    let r = rad_u * (brad * 1.05);
    let sx = clamp(i32(round(bxy.x + cos(ang) * r)), 2, wx_i - 3);
    let sz = clamp(i32(round(bxy.y + sin(ang) * r)), 2, wz_i - 3);
    let top_y = clamp(surface_y[u32(sz) * pu.world_dim.x + u32(sx)], 4, wy_i - 16);

    var mat = 0u;
    var sy = top_y;
    let y_hi = min(wy_i - 6, top_y + 42);
    let y_lo = max(2, top_y - i32(brad * 0.7));
    let probe_y = y_lo + i32(rand01(sd + 3u) * f32(max(1, y_hi - y_lo)));
    mat = read_voxel_raw(sx, probe_y, sz);
    if (mat != 0u) {
      sy = probe_y;
    } else {
      for (var dy = 24; dy >= -10; dy = dy - 2) {
        let m = read_voxel_raw(sx, top_y + dy, sz);
        if (m != 0u) { mat = m; sy = top_y + dy; break; }
      }
    }
    if (mat == 0u) { return; }

    let fclass = classify_material(mat);
    let sz_r = rand01(sd + 4u);
    var chunk_sz = 1u;
    var base_imp = 140.0;
    var up_bias = 0.45;

    if (fclass == FC_MASONRY) {
      chunk_sz = select(select(1u, 2u, sz_r > 0.20), 3u, sz_r > 0.75);
      base_imp = select(select(210.0f, 142.0f, chunk_sz == 2u), 102.0f, chunk_sz == 3u);
      up_bias = select(select(0.58f, 0.46f, chunk_sz == 2u), 0.35f, chunk_sz == 3u);
      if (rad_u < 0.35 && rand01(sd + 9u) > 0.72) { mat = 2u; }
    } else if (fclass == FC_TIMBER) {
      chunk_sz = select(2u, 3u, sz_r > 0.35);
      base_imp = 160.0; up_bias = 0.52;
    } else if (fclass == FC_GRANULAR) {
      chunk_sz = 1u; base_imp = 240.0; up_bias = 0.42;
    } else if (fclass == FC_CLOD) {
      chunk_sz = select(1u, 2u, sz_r > 0.40);
      base_imp = 148.0; up_bias = 0.48;
    } else if (fclass == FC_FOLIAGE) {
      chunk_sz = 1u; base_imp = 190.0; up_bias = 0.50;
    } else if (fclass == FC_MAGMA) {
      chunk_sz = select(1u, 2u, sz_r > 0.35);
      mat = select(34u, 33u, sz_r > 0.45);
      base_imp = 155.0; up_bias = 0.62;
    } else {
      chunk_sz = 1u;
      mat = select(11u, 12u, sz_r > 0.35);
      base_imp = 205.0; up_bias = 0.95;
    }

    // True 3D directional & scaled impact physics!
    // Sideways sword slash sweeps chips along swing tangent; Bolts push fragments straight backward;
    // Big Magic (imp_kind == 4) blasts full radial masonry chunks!
    if (imp_kind < 4) {
      chunk_sz = 1u;
      if (imp_kind == 0) {
        mat = select(32u, 33u, rand01(sd + 11u) > 0.45);
        base_imp = 115.0;
        up_bias = 0.32;
      } else if (imp_kind == 1) {
        if (rand01(sd + 11u) > 0.52) { mat = 32u; }
        base_imp = 155.0;
        up_bias = 0.22;
      } else if (imp_kind == 2) {
        if (rand01(sd + 11u) > 0.48) { mat = 32u; }
        base_imp = 175.0;
        up_bias = 0.18;
      } else {
        base_imp = 165.0;
        up_bias = 0.48;
      }
    }
    let cx_i = clamp(i32(round(bxy.x)), 2, wx_i - 3);
    let cz_i = clamp(i32(round(bxy.y)), 2, wz_i - 3);
    let ep_y = f32(clamp(surface_y[u32(cz_i) * pu.world_dim.x + u32(cx_i)], 4, wy_i - 16)) - brad * 0.28;
    let dv = vec3<f32>(f32(sx) - bxy.x, f32(sy) - ep_y, f32(sz) - bxy.y);
    let dlen = max(1.0, length(dv));
    var bdir = dv / dlen;
    bdir.y = max(0.14, bdir.y + up_bias);
    if (dir_str > 0.05) {
      let push = vec3<f32>(pu.impact_dir.x, 0.26 + rand01(sd + 12u) * 0.28, pu.impact_dir.y);
      bdir = mix(bdir, normalize(push), dir_str);
    }
    bdir.x = bdir.x + (rand01(sd + 5u) - 0.5) * 0.34;
    bdir.z = bdir.z + (rand01(sd + 6u) - 0.5) * 0.34;
    bdir = normalize(bdir);

    let pressure = pow(clamp(1.0 - rad_u * 0.78, 0.18, 1.0), 1.30);
    let spd = base_imp * (0.45 + pressure * (0.70 + rand01(sd + 10u) * 0.65));
    let vel = bdir * spd;
    let seed8 = hash_u32(sd + 7u) & 0xFFu;
    let life_s = select(0.75 + rand01(sd + 8u) * 0.55, 2.8 + rand01(sd + 8u) * 1.4, imp_kind >= 4);

    particles[pid].pos_state = vec4<f32>(f32(sx), f32(sy + 2), f32(sz), life_s);
    particles[pid].vel_meta = vec4<f32>(vel, bitcast<f32>(pack_meta(mat, fclass, chunk_sz, seed8)));
    return;
  }

  let dt = clamp(pu.sim_params.y, 0.0, 0.045);
  let weather_mode = i32(round(pu.sim_params.z));
  let p = particles[pid];

  if (pid >= DEBRIS_POOL) {
    if (weather_mode == 0) { return; }
    let wid = pid - DEBRIS_POOL;
    var life = p.pos_state.w;
    var pos = p.pos_state.xyz;
    var vel = p.vel_meta.xyz;

    if (life <= 0.0 || pos.x < 2.0 || pos.x > wx_f - 2.0 || pos.z < 2.0 || pos.z > wz_f - 2.0 || pos.y < 10.0 || pos.y > wy_f - 3.0) {
      let sd = wid * 1973u + u32(t * 60.0) * 9277u;
      pos = vec3<f32>(
        4.0 + rand01(sd + 1u) * (wx_f - 8.0),
        (wy_f * 0.62) + rand01(sd + 2u) * (wy_f * 0.34),
        4.0 + rand01(sd + 3u) * (wz_f - 8.0)
      );
      if (weather_mode == 1) { vel = vec3<f32>(8.0, -110.0 - rand01(sd + 4u) * 35.0, 4.0); }
      else if (weather_mode == 2) { vel = vec3<f32>((rand01(sd + 4u) - 0.5) * 14.0, -24.0 - rand01(sd + 5u) * 10.0, (rand01(sd + 6u) - 0.5) * 14.0); }
      else {
        pos.y = 24.0 + rand01(sd + 2u) * (wy_f * 0.40);
        vel = vec3<f32>((rand01(sd + 4u) - 0.5) * 24.0, 20.0 + rand01(sd + 5u) * 24.0, (rand01(sd + 6u) - 0.5) * 24.0);
      }
      life = 2.0 + rand01(sd + 7u) * 3.5;
    } else {
      if (weather_mode == 2) { vel.x = vel.x + sin(t * 2.5 + f32(wid)) * 5.0 * dt; }
      else if (weather_mode == 3) {
        vel.x = vel.x + cos(t * 3.1 + f32(wid) * 0.3) * 16.0 * dt;
        vel.z = vel.z + sin(t * 2.7 + f32(wid) * 0.5) * 16.0 * dt;
      }
      pos = pos + vel * dt;
      life = life - dt;
    }

    let gx = clamp(i32(pos.x), 0, wx_i - 1);
    let gz = clamp(i32(pos.z), 0, wz_i - 1);
    let ground = surface_y[u32(gz) * pu.world_dim.x + u32(gx)];
    if (weather_mode != 3 && i32(pos.y) <= ground + 1) {
      if (read_voxel_raw(gx, min(wy_i - 4, ground + 1), gz) == 11u) { write_voxel_atomic(gx, ground + 2, gz, 12u); }
      life = 0.0;
    } else {
      let wmat = select(select(select(33u, 34u, (wid & 1u) == 0u), 7u, weather_mode == 2), 12u, weather_mode == 1);
      let gy = i32(pos.y);
      write_voxel_atomic(gx, gy, gz, wmat);
      if (weather_mode == 1) { write_voxel_atomic(gx, gy + 1, gz, 12u); }
    }
    particles[pid].pos_state = vec4<f32>(pos, life);
    particles[pid].vel_meta = vec4<f32>(vel, f32(weather_mode));
    return;
  }

  var state = p.pos_state.w;
  if (state == 0.0) { return; }

  var pos = p.pos_state.xyz;
  var vel = p.vel_meta.xyz;
  var pmeta = bitcast<u32>(p.vel_meta.w);
  let mat = pmeta & 0xFFu;
  let fclass = (pmeta >> 8u) & 0xFu;
  var sz = (pmeta >> 12u) & 0xFu;
  let seed8 = (pmeta >> 16u) & 0xFFu;

  if (state < -0.5) {
    let gx = clamp(i32(pos.x), 0, wx_i - 1);
    let gz = clamp(i32(pos.z), 0, wz_i - 1);
    let gnd = surface_y[u32(gz) * pu.world_dim.x + u32(gx)];
    if (read_voxel_raw(gx, min(wy_i - 4, gnd + 1), gz) == 11u) { return; }
    let stack_off = i32(round(-(state + 1.0)));
    let wy = clamp(gnd + stack_off, 1, wy_i - 4);
    stamp_chunk(gx, wy, gz, mat, fclass, sz, seed8);
    return;
  }

  var grav = 340.0;
  var drag = 0.80;
  if (fclass == FC_MASONRY) {
    grav = select(select(350.0f, 370.0f, sz == 2u), 395.0f, sz >= 3u);
    drag = select(select(0.95f, 0.42f, sz == 2u), 0.22f, sz >= 3u);
  } else if (fclass == FC_TIMBER) {
    grav = 315.0; drag = 1.15;
  } else if (fclass == FC_CLOD) {
    grav = 345.0; drag = 0.80;
  } else if (fclass == FC_GRANULAR) {
    grav = 290.0; drag = 2.85;
  } else if (fclass == FC_FOLIAGE) {
    grav = 110.0; drag = 5.20;
  } else if (fclass == FC_MAGMA) {
    grav = 335.0; drag = 0.95;
  } else {
    grav = 340.0; drag = 1.40;
  }
  vel.y = vel.y - grav * dt;
  vel = vel * exp(-drag * dt);
  if (fclass == FC_FOLIAGE) {
    vel.x = vel.x + sin(t * 6.0 + f32(seed8)) * 32.0 * dt;
    vel.z = vel.z + cos(t * 5.1 + f32(seed8)) * 32.0 * dt;
  }
  pos = pos + vel * dt;
  state = state - dt;

  if (pos.x < 2.0 || pos.x > wx_f - 3.0 || pos.z < 2.0 || pos.z > wz_f - 3.0 || pos.y > wy_f - 4.0) {
    particles[pid].pos_state.w = 0.0;
    return;
  }

  let gx = clamp(i32(pos.x), 0, wx_i - 1);
  let gz = clamp(i32(pos.z), 0, wz_i - 1);
  let gnd = surface_y[u32(gz) * pu.world_dim.x + u32(gx)];
  let hit_water = (read_voxel_raw(gx, min(wy_i - 4, gnd + 1), gz) == 11u);
  let surf_y = select(gnd, gnd + 2, hit_water);

  if (i32(pos.y) <= surf_y) {
    if (hit_water) {
      if (fclass == FC_SPLASH || abs(vel.y) < 38.0) {
        particles[pid].pos_state.w = 0.0;
        return;
      }
      pos.y = f32(surf_y + 1);
      vel.y = abs(vel.y) * 0.22 + 24.0;
      vel.x = vel.x * 0.42;
      vel.z = vel.z * 0.42;
      write_voxel_atomic(gx, surf_y, gz, 12u);
    } else {
      if (fclass == FC_SPLASH) {
        particles[pid].pos_state.w = 0.0;
        return;
      }
      var restit = 0.02;
      var fric = 0.20;
      if (fclass == FC_MASONRY) { restit = 0.20; fric = 0.42; }
      else if (fclass == FC_TIMBER) { restit = 0.16; fric = 0.46; }
      else if (fclass == FC_CLOD) { restit = 0.06; fric = 0.30; }
      else if (fclass == FC_FOLIAGE) { restit = 0.01; fric = 0.20; }

      if (fclass == FC_MASONRY && sz == 3u && vel.y < -125.0 && (seed8 & 1u) != 0u) {
        sz = 2u;
        pmeta = pack_meta(mat, fclass, sz, seed8);
      }

      pos.y = f32(gnd);
      vel.y = abs(vel.y) * restit;
      vel.x = vel.x * fric;
      vel.z = vel.z * fric;

      if (vel.y < 22.0 || state <= 0.15) {
        let stack_off = select(0i, i32(seed8 % 2u), fclass == FC_MASONRY);
        let settle_mat = select(mat, 2u, fclass == FC_MAGMA);
        let settle_meta = select(pmeta, pack_meta(2u, FC_MASONRY, sz, seed8), fclass == FC_MAGMA);
        state = -1.0 - f32(stack_off);
        stamp_chunk(gx, clamp(gnd + stack_off, 1, wy_i - 4), gz, settle_mat, fclass, sz, seed8);
        particles[pid].pos_state = vec4<f32>(pos.x, f32(gnd + stack_off), pos.z, state);
        particles[pid].vel_meta = vec4<f32>(0.0, 0.0, 0.0, bitcast<f32>(settle_meta));
        return;
      }
    }
  }

  stamp_chunk(i32(pos.x), i32(pos.y), i32(pos.z), mat, fclass, sz, seed8);
  particles[pid].pos_state = vec4<f32>(pos, max(0.05, state));
  particles[pid].vel_meta = vec4<f32>(vel, bitcast<f32>(pmeta));
}
`,or=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
  cursor_meta: vec4<f32>,
  env_params: vec4<f32>,
  world_dim: vec4<u32>,
  brick_dim: vec4<u32>,
  tri_params0: vec4<f32>,
  tri_params1: vec4<f32>,
  shockwaves: array<vec4<f32>, 16>, // 8 fast multi-scale shockwaves & initial hit flashes: [k*2]=(cx,cy,cz,max_r), [k*2+1]=(age,speed,color_code,strength)
};

struct PointLight {
  pos_radius: vec4<f32>,
  color_intensity: vec4<f32>,
};

struct CharShadowUniforms {
  caps: array<vec4<f32>, 32>, // 16 hero capsules: [k*2]=(wx, base_y, wz, alt_off), [k*2+1]=(rad, height, contact_str, active)
};

struct PseudoVisualUniforms {
  p0: vec4<f32>, // x=faceContrast, y=triOutline, z=triLines, w=metallicGlint
  p1: vec4<f32>, // x=celContrast, y=contactShadow, z=colorVibrance, w=slashArc
};

@group(0) @binding(0) var<storage, read> voxels: array<u32>;
@group(0) @binding(1) var<storage, read> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read> palette: array<vec4<f32>, 256>;
@group(0) @binding(3) var<storage, read> lights: array<PointLight, 16>;
@group(0) @binding(4) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(5) var<storage, read> tactical_masks: array<u32, 320>;
@group(0) @binding(6) var hdr_image: texture_storage_2d<rgba16float, write>;
@group(0) @binding(7) var<uniform> u: FrameUniforms;
@group(0) @binding(8) var world_depth: texture_storage_2d<r32float, write>;
@group(0) @binding(9) var<uniform> char_shadows: CharShadowUniforms;
@group(0) @binding(10) var<uniform> pvis: PseudoVisualUniforms;

struct HitInfo {
  mat: u32,
  cell: vec3<i32>,
  normal: vec3<i32>,
  t: f32,
};

var<workgroup> s_lights: array<PointLight, 16>;
var<workgroup> s_craters: array<vec4<f32>, 32>;

fn srgb_to_lin(c_in: vec3<f32>) -> vec3<f32> {
  let c = max(c_in, vec3<f32>(0.0));
  return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);
}

fn sample_voxel(p: vec3<i32>) -> u32 {
  let wx = i32(u.world_dim.x);
  let wy = i32(u.world_dim.y);
  let wz = i32(u.world_dim.z);
  if (p.x < 0 || p.y < 0 || p.z < 0 || p.x >= wx || p.y >= wy || p.z >= wz) { return 0u; }
  let bx = u32(p.x) >> 3u;
  let by = u32(p.y) >> 3u;
  let bz = u32(p.z) >> 3u;
  let brick_id = (bz * u.brick_dim.x + bx) * u.brick_dim.y + by;
  let occ = brick_occ[brick_id];
  if (occ == 0u) { return 0u; }
  let lx = u32(p.x) & 7u;
  let ly = u32(p.y) & 7u;
  let lz = u32(p.z) & 7u;
  let oct_bit = 1u << ((lx >> 2u) | ((ly >> 2u) << 1u) | ((lz >> 2u) << 2u));
  if ((occ & oct_bit) == 0u) { return 0u; }
  let word = voxels[brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u)];
  return (word >> ((ly & 3u) * 8u)) & 0xFFu;
}

fn sample_voxel_known_brick(brick_id: u32, p: vec3<i32>) -> u32 {
  let lx = u32(p.x) & 7u;
  let ly = u32(p.y) & 7u;
  let lz = u32(p.z) & 7u;
  let word = voxels[brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u)];
  return (word >> ((ly & 3u) * 8u)) & 0xFFu;
}

fn trace_world(ro: vec3<f32>, rd: vec3<f32>, max_dist: f32, max_steps: i32) -> HitInfo {
  var res: HitInfo;
  res.mat = 0u;
  res.cell = vec3<i32>(0);
  res.normal = vec3<i32>(0, 1, 0);
  res.t = max_dist;

  let wdim = vec3<i32>(i32(u.world_dim.x), i32(u.world_dim.y), i32(u.world_dim.z));
  let wdim_f = vec3<f32>(f32(wdim.x), f32(wdim.y), f32(wdim.z));

  let safe_rd = select(rd, vec3<f32>(1e-6), abs(rd) < vec3<f32>(1e-6));
  let inv_rd = vec3<f32>(1.0) / safe_rd;
  let t0 = (vec3<f32>(0.0) - ro) * inv_rd;
  let t1 = (wdim_f - ro) * inv_rd;
  let tmin = min(t0, t1);
  let tmax = max(t0, t1);
  let t_enter = max(max(tmin.x, tmin.y), max(tmin.z, 0.0));
  let t_exit = min(min(tmax.x, tmax.y), min(tmax.z, max_dist));
  if (t_enter >= t_exit) { return res; }

  let pos = ro + rd * (t_enter + 0.001);
  let step_dir = vec3<i32>(
    select(-1i, 1i, rd.x >= 0.0),
    select(-1i, 1i, rd.y >= 0.0),
    select(-1i, 1i, rd.z >= 0.0)
  );
  let step_pos_f = vec3<f32>(
    select(0.0f, 1.0f, step_dir.x > 0),
    select(0.0f, 1.0f, step_dir.y > 0),
    select(0.0f, 1.0f, step_dir.z > 0)
  );
  let step_pos_i = vec3<i32>(
    select(0i, 1i, step_dir.x > 0),
    select(0i, 1i, step_dir.y > 0),
    select(0i, 1i, step_dir.z > 0)
  );
  let t_delta = abs(inv_rd);

  var cell = clamp(vec3<i32>(floor(pos)), vec3<i32>(0), wdim - vec3<i32>(1));
  var t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;

  var last_normal = vec3<i32>(0, 1, 0);
  if (t_enter > 0.0) {
    if (tmin.x >= tmin.y && tmin.x >= tmin.z) { last_normal = vec3<i32>(-step_dir.x, 0, 0); }
    else if (tmin.y >= tmin.z) { last_normal = vec3<i32>(0, -step_dir.y, 0); }
    else { last_normal = vec3<i32>(0, 0, -step_dir.z); }
  }

  var cur_t = t_enter;
  var cached_b = vec3<i32>(-1, -1, -1);
  var cached_bid = 0u;
  var cached_occ = 0u;

  for (var iter = 0; iter < max_steps; iter = iter + 1) {
    if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
    let b = vec3<i32>(vec3<u32>(cell) >> vec3<u32>(3u));
    if (b.x != cached_b.x || b.y != cached_b.y || b.z != cached_b.z) {
      cached_b = b;
      cached_bid = (u32(b.z) * u.brick_dim.x + u32(b.x)) * u.brick_dim.y + u32(b.y);
      cached_occ = brick_occ[cached_bid];
    }
    if (cached_occ == 0u) {
      if (b.y >= 12 && rd.y < -1e-4) {
        let col_base = u.brick_dim.x * u.brick_dim.y * u.brick_dim.z;
        let col_mask = brick_occ[col_base + u32(b.z) * u.brick_dim.x + u32(b.x)];
        let below_mask = col_mask & ((1u << u32(b.y)) - 1u);
        let top_by = select(-1i, 31i - i32(countLeadingZeros(below_mask)), below_mask != 0u);
        if (top_by < b.y - 1) {
          let y_target = f32((top_by + 1) * 8);
          let ty = (y_target - ro.y) * inv_rd.y;
          let b_bound_xz = vec2<f32>(f32((b.x + step_pos_i.x) * 8), f32((b.z + step_pos_i.z) * 8));
          let btxz = (b_bound_xz - ro.xz) * inv_rd.xz;
          let t_jump = min(min(btxz.x, btxz.y), ty);
          if (t_jump >= t_exit) { break; }
          if (btxz.x <= btxz.y && btxz.x <= ty) { last_normal = vec3<i32>(-step_dir.x, 0, 0); }
          else if (ty <= btxz.y) { last_normal = vec3<i32>(0, 1, 0); }
          else { last_normal = vec3<i32>(0, 0, -step_dir.z); }
          cell = vec3<i32>(floor(ro + rd * (t_jump + 0.002)));
          if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
              cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
          t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
          cur_t = t_jump;
          continue;
        }
      }
      let b_bound = vec3<f32>((b + step_pos_i) * 8);
      let bt = (b_bound - ro) * inv_rd;
      let t_jump = min(min(bt.x, bt.y), bt.z);
      if (t_jump >= t_exit) { break; }
      if (bt.x <= bt.y && bt.x <= bt.z) { last_normal = vec3<i32>(-step_dir.x, 0, 0); }
      else if (bt.y <= bt.z) { last_normal = vec3<i32>(0, -step_dir.y, 0); }
      else { last_normal = vec3<i32>(0, 0, -step_dir.z); }
      cell = vec3<i32>(floor(ro + rd * (t_jump + 0.002)));
      if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
          cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
      t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
      cur_t = t_jump;
      continue;
    }

    let oct = ((u32(cell.x) & 4u) >> 2u) | ((u32(cell.y) & 4u) >> 1u) | (u32(cell.z) & 4u);
    if ((cached_occ & (1u << oct)) == 0u) {
      let o_bound = vec3<f32>((vec3<i32>(vec3<u32>(cell) >> vec3<u32>(2u)) + step_pos_i) * 4);
      let ot = (o_bound - ro) * inv_rd;
      let t_jump = min(min(ot.x, ot.y), ot.z);
      if (t_jump >= t_exit) { break; }
      if (ot.x <= ot.y && ot.x <= ot.z) { last_normal = vec3<i32>(-step_dir.x, 0, 0); }
      else if (ot.y <= ot.z) { last_normal = vec3<i32>(0, -step_dir.y, 0); }
      else { last_normal = vec3<i32>(0, 0, -step_dir.z); }
      cell = vec3<i32>(floor(ro + rd * (t_jump + 0.002)));
      if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
          cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
      t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
      cur_t = t_jump;
      continue;
    }

    let mat = sample_voxel_known_brick(cached_bid, cell);
    if (mat != 0u) {
      res.mat = mat;
      res.cell = cell;
      res.normal = last_normal;
      res.t = cur_t;
      return res;
    }

    if (t_max.x < t_max.y) {
      if (t_max.x < t_max.z) {
        cur_t = t_max.x; t_max.x = t_max.x + t_delta.x; cell.x = cell.x + step_dir.x;
        last_normal = vec3<i32>(-step_dir.x, 0, 0);
      } else {
        cur_t = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z;
        last_normal = vec3<i32>(0, 0, -step_dir.z);
      }
    } else {
      if (t_max.y < t_max.z) {
        cur_t = t_max.y; t_max.y = t_max.y + t_delta.y; cell.y = cell.y + step_dir.y;
        last_normal = vec3<i32>(0, -step_dir.y, 0);
      } else {
        cur_t = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z;
        last_normal = vec3<i32>(0, 0, -step_dir.z);
      }
    }
    if (cur_t > t_exit) { break; }
  }
  return res;
}

fn trace_shadow(ro: vec3<f32>, rd: vec3<f32>, max_dist: f32, max_steps: i32) -> bool {
  let wdim = vec3<i32>(i32(u.world_dim.x), i32(u.world_dim.y), i32(u.world_dim.z));
  let wdim_f = vec3<f32>(f32(wdim.x), f32(wdim.y), f32(wdim.z));
  let safe_rd = select(rd, vec3<f32>(1e-6), abs(rd) < vec3<f32>(1e-6));
  let inv_rd = vec3<f32>(1.0) / safe_rd;
  let t0 = (vec3<f32>(0.0) - ro) * inv_rd;
  let t1 = (wdim_f - ro) * inv_rd;
  let tmin = min(t0, t1);
  let tmax = max(t0, t1);
  let t_enter = max(max(tmin.x, tmin.y), max(tmin.z, 0.0));
  let t_exit = min(min(tmax.x, tmax.y), min(tmax.z, max_dist));
  if (t_enter >= t_exit) { return false; }

  let step_dir = vec3<i32>(select(-1i, 1i, rd.x >= 0.0), select(-1i, 1i, rd.y >= 0.0), select(-1i, 1i, rd.z >= 0.0));
  let step_pos_f = vec3<f32>(select(0.0f, 1.0f, step_dir.x > 0), select(0.0f, 1.0f, step_dir.y > 0), select(0.0f, 1.0f, step_dir.z > 0));
  let step_pos_i = vec3<i32>(select(0i, 1i, step_dir.x > 0), select(0i, 1i, step_dir.y > 0), select(0i, 1i, step_dir.z > 0));
  let t_delta = abs(inv_rd);

  var cell = clamp(vec3<i32>(floor(ro + rd * (t_enter + 0.001))), vec3<i32>(0), wdim - vec3<i32>(1));
  var t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
  var cur_t = t_enter;
  var cached_b = vec3<i32>(-1, -1, -1);
  var cached_bid = 0u;
  var cached_occ = 0u;

  for (var iter = 0; iter < max_steps; iter = iter + 1) {
    if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
    let b = vec3<i32>(vec3<u32>(cell) >> vec3<u32>(3u));
    if (b.x != cached_b.x || b.y != cached_b.y || b.z != cached_b.z) {
      cached_b = b;
      cached_bid = (u32(b.z) * u.brick_dim.x + u32(b.x)) * u.brick_dim.y + u32(b.y);
      cached_occ = brick_occ[cached_bid];
    }
    if (cached_occ == 0u) {
      let bt = (vec3<f32>((b + step_pos_i) * 8) - ro) * inv_rd;
      let t_jump = min(min(bt.x, bt.y), bt.z);
      if (t_jump >= t_exit) { break; }
      cell = vec3<i32>(floor(ro + rd * (t_jump + 0.002)));
      t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
      cur_t = t_jump;
      continue;
    }
    if ((cached_occ & 0x100u) != 0u) { return true; }
    let oct = ((u32(cell.x) & 4u) >> 2u) | ((u32(cell.y) & 4u) >> 1u) | (u32(cell.z) & 4u);
    if ((cached_occ & (1u << oct)) == 0u) {
      let ot = (vec3<f32>((vec3<i32>(vec3<u32>(cell) >> vec3<u32>(2u)) + step_pos_i) * 4) - ro) * inv_rd;
      let t_jump = min(min(ot.x, ot.y), ot.z);
      if (t_jump >= t_exit) { break; }
      cell = vec3<i32>(floor(ro + rd * (t_jump + 0.002)));
      t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
      cur_t = t_jump;
      continue;
    }
    if (sample_voxel_known_brick(cached_bid, cell) != 0u) { return true; }
    if (t_max.x < t_max.y) {
      if (t_max.x < t_max.z) { cur_t = t_max.x; t_max.x = t_max.x + t_delta.x; cell.x = cell.x + step_dir.x; }
      else { cur_t = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z; }
    } else {
      if (t_max.y < t_max.z) { cur_t = t_max.y; t_max.y = t_max.y + t_delta.y; cell.y = cell.y + step_dir.y; }
      else { cur_t = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z; }
    }
    if (cur_t > t_exit) { break; }
  }
  return false;
}

fn voxel_ao(cell: vec3<i32>, n: vec3<i32>) -> f32 {
  let base = cell + n;
  var t1 = select(vec3<i32>(0, 1, 0), vec3<i32>(1, 0, 0), n.y != 0);
  var t2 = select(vec3<i32>(0, 0, 1), vec3<i32>(1, 0, 0), n.z != 0);
  if (n.x != 0) { t1 = vec3<i32>(0, 1, 0); t2 = vec3<i32>(0, 0, 1); }
  var occ = 0;
  if (sample_voxel(base + t1) != 0u) { occ = occ + 1; }
  if (sample_voxel(base - t1) != 0u) { occ = occ + 1; }
  if (sample_voxel(base + t2) != 0u) { occ = occ + 1; }
  if (sample_voxel(base - t2) != 0u) { occ = occ + 1; }
  return 1.0 - f32(occ) * 0.14;
}

fn eval_volumetric_beam(
  ro: vec3<f32>, rd: vec3<f32>, hit_t: f32,
  bc: vec2<f32>, rad: f32, y_min: f32, y_max: f32,
  col: vec3<f32>, strength: f32
) -> vec3<f32> {
  let d_xz = rd.xz;
  let a = dot(d_xz, d_xz);
  if (a < 1e-6) { return vec3<f32>(0.0); }
  let oc = ro.xz - bc;
  let t_cl = -dot(oc, d_xz) / a;
  if (t_cl <= 0.0 || t_cl >= hit_t) { return vec3<f32>(0.0); }
  let p = ro + rd * t_cl;
  if (p.y < y_min || p.y > y_max) { return vec3<f32>(0.0); }
  let dist = length(p.xz - bc);
  if (dist > rad * 2.4) { return vec3<f32>(0.0); }
  let core = exp(-(dist * dist) / (rad * rad * 0.45));
  let halo = exp(-(dist * dist) / (rad * rad * 2.2)) * 0.35;
  let v_fade = 1.0 - smoothstep(y_min + 20.0, y_max, p.y);
  return col * ((core + halo) * v_fade * strength);
}

@compute @workgroup_size(8, 8, 1)
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let ltid = lid.y * 8u + lid.x;
  if (ltid < 16u) { s_lights[ltid] = lights[ltid]; }
  if (ltid < 32u) { s_craters[ltid] = craters[ltid]; }
  workgroupBarrier();

  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  let yaw = u.cam_angles.x;
  let pitch = u.cam_angles.y;
  let forward = normalize(vec3<f32>(cos(pitch) * cos(yaw), -sin(pitch), cos(pitch) * sin(yaw)));
  let right = normalize(cross(forward, vec3<f32>(0.0, 1.0, 0.0)));
  let up = cross(right, forward);

  let ortho_h = u.cam_pos.w;
  let cam_back = f32(u.world_dim.x) * 1.05;
  var ro: vec3<f32>;
  var uv: vec2<f32>;
  let tri_w = i32(round(u.tri_params1.z));
  if (tri_w > 0) {
    let tri_h = i32(round(u.tri_params1.w));
    if (px.x >= tri_w || px.y >= tri_h) { return; }
    let c = i32(round(u.tri_params1.x)) + px.x;
    let tri_row = i32(round(u.tri_params1.y)) + px.y;
    let is_odd = ((c + tri_row) & 1) != 0;
    let u_lat = f32(c) + select(0.66666667f, 0.33333333f, is_odd);
    let v_lat = f32(tri_row);
    ro = u.cam_pos.xyz
       - forward * cam_back
       + right * ((u_lat - u.tri_params0.x) * 0.70710678)
       + up * ((v_lat - u.tri_params0.y) * 0.40824829);
    uv = vec2<f32>(
      0.5 + (u_lat - u.tri_params0.x) / max(1e-4, 2.0 * u.tri_params0.z),
      0.5 - (v_lat - u.tri_params0.y) / max(1e-4, 2.0 * u.tri_params0.w)
    );
  } else {
    let W = i32(u.cam_angles.z);
    let H = i32(u.cam_angles.w);
    if (px.x >= W || px.y >= H) { return; }
    uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / vec2<f32>(f32(W), f32(H));
    var ndc = uv * 2.0 - vec2<f32>(1.0);
    ndc.y = -ndc.y;
    let aspect = f32(W) / max(1.0, f32(H));
    ro = u.cam_pos.xyz
       - forward * cam_back
       + right * (ndc.x * ortho_h * 0.5 * aspect)
       + up * (ndc.y * ortho_h * 0.5);
  }
  let rd = forward;

  let max_dist = f32(u.world_dim.x) * 2.5;
  let hit = trace_world(ro, rd, max_dist, 720);

  // Time-of-Day Presets (0=Crisp Natural Daylight, 1=Dusk, 2=Night, 3=Dawn)
  let tod = i32(round(u.env_params.x)) & 3;
  var sky_bot_s = vec3<f32>(0.24, 0.36, 0.56);
  var sky_top_s = vec3<f32>(0.10, 0.22, 0.46);
  var sun_dir = normalize(vec3<f32>(cos(u.spell_origin.y) * 0.72, 0.84, sin(u.spell_origin.y) * 0.72));
  var sun_rgb = vec3<f32>(1.36, 1.35, 1.32);
  var amb_lo = vec3<f32>(0.08, 0.11, 0.18);
  var amb_hi = vec3<f32>(0.24, 0.31, 0.42);
  var light_boost = 0.28;

  if (tod == 1) {
    sky_bot_s = vec3<f32>(0.14, 0.06, 0.14);
    sky_top_s = vec3<f32>(0.42, 0.19, 0.16);
    sun_dir = normalize(vec3<f32>(-0.85, 0.36, 0.34));
    sun_rgb = vec3<f32>(1.95, 0.92, 0.44);
    amb_lo = vec3<f32>(0.04, 0.03, 0.09);
    amb_hi = vec3<f32>(0.13, 0.09, 0.17);
    light_boost = 1.55;
  } else if (tod == 2) {
    sky_bot_s = vec3<f32>(0.012, 0.020, 0.055);
    sky_top_s = vec3<f32>(0.032, 0.055, 0.13);
    sun_dir = normalize(vec3<f32>(0.30, 0.90, -0.18));
    sun_rgb = vec3<f32>(0.22, 0.32, 0.65);
    amb_lo = vec3<f32>(0.008, 0.014, 0.035);
    amb_hi = vec3<f32>(0.022, 0.034, 0.075);
    light_boost = 2.45;
  } else if (tod == 3) {
    sky_bot_s = vec3<f32>(0.10, 0.09, 0.18);
    sky_top_s = vec3<f32>(0.44, 0.30, 0.34);
    sun_dir = normalize(vec3<f32>(0.86, 0.40, 0.25));
    sun_rgb = vec3<f32>(1.85, 1.24, 0.82);
    amb_lo = vec3<f32>(0.05, 0.05, 0.10);
    amb_hi = vec3<f32>(0.16, 0.14, 0.20);
    light_boost = 1.35;
  }

  var sky = srgb_to_lin(mix(sky_bot_s, sky_top_s, clamp(1.0 - uv.y, 0.0, 1.0)));
  if (tod == 2 && hit.mat == 0u) {
    let st = fract(sin(dot(floor(vec2<f32>(f32(px.x), f32(px.y)) * 0.5), vec2<f32>(12.9898, 78.233))) * 43758.5453);
    if (st > 0.9965) { sky = sky + vec3<f32>(0.75, 0.85, 1.2) * ((st - 0.9965) * 320.0); }
  }

  var hdr_color = sky;
  var bloom_mask = 0.0;
  let n_craters = clamp(i32(round(u.cursor_meta.z)), 0, 32);
  let scale_r = f32(u.world_dim.x) / 512.0;

  let is_char_hit = (hit.mat >= 64u && hit.mat < 128u);

  if (hit.mat != 0u) {
    let pal_entry = palette[hit.mat];
    let speck = fract(sin(dot(vec3<f32>(hit.cell), vec3<f32>(12.9898, 78.233, 37.719))) * 43758.5453);
    // Zero speckled grain noise on character pseudovoxels (clean solid isometric voxel blocks!)
    let speck_amp = select(select(0.10f, 0.03f, hit.mat >= 128u), 0.0f, is_char_hit);
    var base_albedo = srgb_to_lin(pal_entry.rgb) * (1.0 - speck_amp * 0.5 + speck * speck_amp);
    // Palette vibrance boost (controlled live by Pseudovoxel Lab!)
    let vib = clamp(pvis.p1.z, 0.70, 1.45);
    let al_luma = dot(base_albedo, vec3<f32>(0.2126, 0.7152, 0.0722));
    let albedo = max(vec3<f32>(0.0), mix(vec3<f32>(al_luma), base_albedo, vib));
    let raw_w = pal_entry.w;
    let emissive = max(raw_w, 0.0);
    let metalness = max(-raw_w, 0.0);

    if (emissive > 0.9) {
      if (hit.mat == 34u) {
        hdr_color = vec3<f32>(2.15, 0.25, 0.015) * (0.85 + speck * 0.30);
        bloom_mask = 0.48;
      } else if (hit.mat == 33u) {
        hdr_color = vec3<f32>(2.35, 0.72, 0.04) * (0.88 + speck * 0.24);
        bloom_mask = 0.52;
      } else if (hit.mat == 32u) {
        hdr_color = vec3<f32>(0.08, 1.55, 2.25) * (0.88 + speck * 0.24);
        bloom_mask = 0.45;
      } else if (hit.mat == 35u) {
        hdr_color = vec3<f32>(0.55, 1.45, 2.35) * (0.88 + speck * 0.24);
        bloom_mask = 0.50;
      } else if (hit.mat == 36u) {
        hdr_color = vec3<f32>(1.55, 0.16, 2.25) * (0.88 + speck * 0.24);
        bloom_mask = 0.50;
      } else {
        hdr_color = albedo * (emissive * 1.65);
        bloom_mask = 0.55;
      }
    } else {
      let n = vec3<f32>(hit.normal);
      let wp = vec3<f32>(hit.cell) + vec3<f32>(0.5);
      var ndl = max(dot(n, sun_dir), 0.0);

      var shadow = 1.0;
      if (ndl > 0.01) {
        if (trace_shadow(wp + n * 0.55, sun_dir, 150.0, 128)) { shadow = select(0.30f, 0.20f, tod == 2); }
      }

      var ao = voxel_ao(hit.cell, hit.normal);

      // Grounded Contact Shadow Discs on pseudovoxel floor tiles beneath unit boots (real sun shadows are already raytraced!)
      if (!is_char_hit && n.y > 0.5 && pvis.p1.y > 0.01) {
        for (var cs = 0u; cs < 16u; cs = cs + 1u) {
          let cs0 = char_shadows.caps[cs * 2u];
          let cs1 = char_shadows.caps[cs * 2u + 1u];
          if (cs1.w < 0.5) { break; }
          let dy_c = cs0.y - wp.y;
          if (dy_c > -5.0 && dy_c < 64.0 * scale_r) {
            let alt_f = clamp(1.0 - max(0.0, cs0.w) / (30.0 * scale_r), 0.16, 1.0);
            let r_c = cs1.x * (0.72 + 0.28 * alt_f);
            let d_xz = length(wp.xz - cs0.xz);
            if (d_xz < r_c * 1.6) {
              let disc = exp(-(d_xz * d_xz) / (r_c * r_c * 0.52)) * pvis.p1.y * alt_f * 0.62;
              ao = ao * (1.0 - disc);
            }
          }
        }
      }

      var dyn_light = vec3<f32>(0.0);
      let n_lights = clamp(i32(round(u.spell_origin.w)), 0, 16);
      for (var li = 0; li < n_lights; li = li + 1) {
        let lpos = s_lights[li].pos_radius.xyz;
        let lrad = s_lights[li].pos_radius.w;
        let to_l = lpos - wp;
        let d2 = dot(to_l, to_l);
        if (d2 < lrad * lrad) {
          let d = sqrt(max(d2, 0.001));
          var att = 1.0 - d / lrad;
          att = att * att;
          let lndl = max(dot(n, to_l / d), 0.0) * 0.75 + 0.25;
          dyn_light = dyn_light + s_lights[li].color_intensity.rgb * (s_lights[li].color_intensity.w * att * lndl);
        }
      }

      // 1-Bounce Colored Emissive GI from active Magma Craters & Fresh Lightning Strikes
      var bounce_gi = vec3<f32>(0.0);
      for (var ci = 0; ci < n_craters; ci = ci + 1) {
        let cr = s_craters[ci];
        if (cr.z <= 0.5) { continue; }
        let is_bolt = cr.w < 0.0;
        let age = max(0.0, u.fx_params.x - abs(cr.w));
        if (is_bolt && age > 0.75) { continue; }
        let to_c = vec3<f32>(cr.x, 26.0, cr.y) - wp;
        let d2 = dot(to_c, to_c);
        let br = cr.z * 2.4;
        if (d2 < br * br) {
          let d = sqrt(max(d2, 1.0));
          var att = 1.0 - d / br;
          att = att * att;
          let face = max(dot(n, to_c / d), 0.0) * 0.65 + 0.35;
          if (is_bolt) {
            bounce_gi = bounce_gi + vec3<f32>(0.15, 0.82, 1.55) * (att * face * exp(-age * 4.5) * 1.45);
          } else {
            bounce_gi = bounce_gi + vec3<f32>(1.45, 0.44, 0.09) * (att * face * 1.15);
          }
        }
      }

      var spell_glow = vec3<f32>(0.0);
      let fx_mode = i32(round(u.fx_params.w));
      if (fx_mode > 0) {
        if (fx_mode == 3) {
          let flash = 0.55 + 0.45 * sin(u.fx_params.x * 26.0);
          bounce_gi = bounce_gi + vec3<f32>(0.32, 0.22, 1.15) * (0.22 * flash * (1.0 - abs(n.y) * 0.35));
        } else if (fx_mode == 4) {
          let wpxz = vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) / scale_r;
          let dv0 = length(wpxz - vec2<f32>(212.0, 312.0));
          let dv1 = length(wpxz - vec2<f32>(300.0, 200.0));
          let dv2 = length(wpxz - vec2<f32>(96.0, 256.0));
          let dv3 = length(wpxz - vec2<f32>(416.0, 256.0));
          let dv = min(min(dv0, dv1), min(dv2, dv3));
          if (dv < 68.0) {
            let att = (1.0 - dv / 68.0);
            bounce_gi = bounce_gi + vec3<f32>(1.25, 0.30, 0.04) * (att * att * 0.85 * (0.45 + 0.55 * max(-n.y, 0.35)));
          }
        } else {
          let d_ring = abs(length(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.spell_origin.xz) - u.fx_params.y);
          let g = exp(-(d_ring * d_ring) / (420.0 * scale_r)) * u.fx_params.z;
          let gcol = select(vec3<f32>(0.10, 0.65, 1.05), vec3<f32>(1.05, 0.35, 0.08), fx_mode == 2);
          spell_glow = gcol * g * (0.35 + 0.45 * max(n.y, 0.0));
          bounce_gi = bounce_gi + gcol * (g * 0.42 * (1.0 - abs(n.y) * 0.3));
        }
      }

      // Pure 6-Triangle Pseudovoxel 3-Face Isometric Shading Pop (Top / Left / Right cube faces read crisply!)
      let fc = pvis.p0.x;
      var face_tint = vec3<f32>(1.0, 1.0, 1.0);
      if (fc > 0.005) {
        let char_boost = select(0.60f, 1.22f, is_char_hit);
        let k = fc * char_boost;
        if (hit.normal.y > 0) {
          face_tint = mix(vec3<f32>(1.0), vec3<f32>(1.24, 1.22, 1.18), clamp(k, 0.0, 1.0));
        } else if (dot(n, right) < 0.0) {
          face_tint = mix(vec3<f32>(1.0), vec3<f32>(0.92, 0.94, 0.99), clamp(k, 0.0, 1.0));
        } else {
          face_tint = mix(vec3<f32>(1.0), vec3<f32>(0.68, 0.74, 0.88), clamp(k, 0.0, 1.0));
        }
      }

      // Stylized Cel Lighting Steps (live tunable!)
      var lit_diff = ndl * shadow;
      let cel_amt = pvis.p1.x;
      if (cel_amt > 0.01) {
        var stepped = 0.16;
        if (lit_diff > 0.56) { stepped = 1.00; }
        else if (lit_diff > 0.22) { stepped = 0.58; }
        lit_diff = mix(lit_diff, stepped, cel_amt * select(0.55f, 1.0f, is_char_hit));
      }

      // Clean Metallic Specular Glint on Steel / Gold / Blade Character Pseudovoxels!
      var metal_spec = vec3<f32>(0.0);
      if (is_char_hit && metalness > 0.05 && pvis.p0.w > 0.01) {
        let h_vec = normalize(sun_dir - rd);
        let ndh = max(dot(n, h_vec), 0.0);
        let top_glint = select(0.0f, 0.26f, hit.normal.y > 0);
        let sp_pow = pow(ndh, 14.0) * (0.45 + 0.55 * shadow) + top_glint;
        let glint_col = mix(sun_rgb, albedo * 1.45 + vec3<f32>(0.25), 0.55);
        metal_spec = glint_col * (sp_pow * metalness * pvis.p0.w * 0.85);
      }

      let ambient = mix(amb_lo, amb_hi, n.y * 0.5 + 0.5);
      let sun_col = sun_rgb * lit_diff;
      let char_ao = select(ao, mix(0.68, 1.0, ao), is_char_hit);
      hdr_color = albedo * face_tint * (ambient + sun_col + dyn_light * light_boost + bounce_gi) * char_ao
                + metal_spec * char_ao
                + albedo * (spell_glow * 0.75 + vec3<f32>(emissive * 1.35));
      if (emissive > 0.25) { bloom_mask = emissive * 0.8; }

      // Pure Flat-Pseudovoxel Water Reflections & Stepped Isometric Wave Shimmer (ZERO smooth normal-bending swirl!)
      if (hit.mat == 11u && hit.normal.y > 0) {
        let wt = floor(u.fx_params.x * 8.0) * 0.125;
        let wx_q = floor(f32(hit.cell.x) / max(1.0, 2.0 * scale_r));
        let wz_q = floor(f32(hit.cell.z) / max(1.0, 2.0 * scale_r));
        let wband = sin((wx_q + wz_q) * 0.42 + wt * 2.5) + cos((wx_q - wz_q) * 0.30 - wt * 1.8) * 0.50;
        // Discrete 3-step pseudovoxel water color shift (trough / mid / sun-crest) — pure color-change waves!
        var wave_mul = vec3<f32>(1.00, 1.00, 1.00);
        if (wband > 0.68) { wave_mul = vec3<f32>(1.28, 1.38, 1.44); }
        else if (wband < -0.52) { wave_mul = vec3<f32>(0.76, 0.82, 0.90); }
        hdr_color = hdr_color * wave_mul;

        // Exact crisp flat-top vertical mirror reflection (100% locked to the flat 6-triangle lattice!)
        let wn = vec3<f32>(0.0, 1.0, 0.0);
        let rdir = normalize(reflect(rd, wn));
        let rhit = trace_world(wp + vec3<f32>(0.0, 0.8, 0.0), rdir, 140.0, 96);
        var refl = sky * 1.30;
        if (rhit.mat != 0u) {
          let rpal = palette[rhit.mat];
          let rlin = srgb_to_lin(rpal.rgb);
          let rndl = max(dot(vec3<f32>(rhit.normal), sun_dir), 0.22);
          refl = select(rlin * (amb_hi + sun_rgb * rndl), rlin * max(rpal.w, 0.0) * 2.2, rpal.w > 0.5);
        }
        let fresnel = select(0.34f, 0.46f, wband > 0.68);
        hdr_color = mix(hdr_color, refl, fresnel);
      }

      // Action-Time Hero Selection Ring, Live Cast/Spell Telegraphs & Hover Aim Reticle!
      let h_ov = vec4<f32>(
        bitcast<f32>(tactical_masks[0u]),
        bitcast<f32>(tactical_masks[1u]),
        bitcast<f32>(tactical_masks[2u]),
        bitcast<f32>(tactical_masks[3u])
      );
      let hero_mstate = i32(round(bitcast<f32>(tactical_masks[60u])));
      let hero_facing = bitcast<f32>(tactical_masks[63u]);
      let wpxz_here = vec2<f32>(f32(hit.cell.x), f32(hit.cell.z));
      if (h_ov.x > 1.0 && hit.normal.y > 0) {
        let rel_h = wpxz_here - h_ov.xy * scale_r;
        let dhero = length(rel_h);
        let ring_r = select(9.5f, select(6.2f, 11.2f, hero_mstate == 2 || hero_mstate == 7), hero_mstate == 6 || hero_mstate == 2 || hero_mstate == 7) * scale_r;
        if (abs(dhero - ring_r) < 1.15 * scale_r) {
          var hcol = vec3<f32>(0.32, 0.72, 0.96);
          if (h_ov.z > 0.01) { hcol = vec3<f32>(0.22, 0.95, 1.25); }
          else if (hero_mstate == 8) { hcol = vec3<f32>(0.95, 0.78, 0.22); }
          else if (hero_mstate == 9) { hcol = vec3<f32>(0.22, 1.15, 1.35); }
          else if (hero_mstate == 5 || hero_mstate == 11) { hcol = vec3<f32>(0.24, 0.92, 1.28); }
          else if (hero_mstate == 7 || hero_mstate == 2) { hcol = vec3<f32>(0.95, 0.52, 0.16); }
          else if (hero_mstate == 4 || hero_mstate == 10) { hcol = vec3<f32>(0.22, 0.96, 0.52); }
          else if (hero_mstate == 6) { hcol = vec3<f32>(0.34, 0.62, 0.88); }
          hdr_color = mix(hdr_color, hcol, 0.68);
          bloom_mask = max(bloom_mask, 0.08);
        }
        // True 360-degree omnidirectional facing chevron on the ground ring!
        let fdir = vec2<f32>(cos(hero_facing), sin(hero_facing));
        let fperp = vec2<f32>(-fdir.y, fdir.x);
        let along = dot(rel_h, fdir);
        let across = abs(dot(rel_h, fperp));
        if (along > ring_r && along < ring_r + 6.0 * scale_r && across < (ring_r + 6.0 * scale_r - along) * 0.52) {
          hdr_color = mix(hdr_color, vec3<f32>(0.42, 0.92, 1.15), 0.78);
          bloom_mask = max(bloom_mask, 0.10);
        }
        // Subtle End-of-Turn Whole-Square Map Space preview (16x16 cell that Commander will recenter to!)
        let snap_center = (floor(h_ov.xy / 16.0) * 16.0 + vec2<f32>(8.0)) * scale_r;
        let sq = abs(wpxz_here - snap_center);
        let sq_edge = max(sq.x, sq.y);
        if (abs(sq_edge - 7.5 * scale_r) < 0.75 * scale_r && sq.x <= 8.2 * scale_r && sq.y <= 8.2 * scale_r) {
          hdr_color = hdr_color + vec3<f32>(0.35, 0.85, 1.15) * 0.45;
        }
        if (h_ov.z > 0.01 && dhero < ring_r * h_ov.z) {
          hdr_color = hdr_color + vec3<f32>(0.18, 0.72, 1.15) * 0.55;
        }
      }

      // Up to 6 Live Hero (Cyan/Gold) & Enemy (Crimson!) Cast / Spell / Bow Telegraphs!
      if (hit.normal.y > 0) {
        for (var ts = 1u; ts <= 6u; ts = ts + 1u) {
          let bidx = ts * 4u;
          let sp = bitcast<f32>(tactical_masks[bidx + 3u]);
          if (abs(sp) < 0.01) { continue; }
          let tpos = vec2<f32>(bitcast<f32>(tactical_masks[bidx]), bitcast<f32>(tactical_masks[bidx + 1u])) * scale_r;
          let trad = max(6.0, bitcast<f32>(tactical_masks[bidx + 2u])) * scale_r;
          let prog = clamp(abs(sp) - 0.05, 0.0, 1.0);
          let dtg = length(wpxz_here - tpos);
          if (dtg <= trad + 2.0 * scale_r) {
            let is_hero_t = sp > 0.0;
            let edge_col = select(vec3<f32>(1.95, 0.18, 0.12), vec3<f32>(0.18, 1.45, 1.95), is_hero_t);
            let fill_col = select(vec3<f32>(0.55, 0.05, 0.03), vec3<f32>(0.05, 0.35, 0.55), is_hero_t);
            let inner_r = trad * prog;
            if (abs(dtg - trad) < 1.6 * scale_r || abs(dtg - inner_r) < 1.4 * scale_r) {
              hdr_color = hdr_color + edge_col * (0.9 + prog * 0.6);
              bloom_mask = max(bloom_mask, 0.95);
            } else if (dtg < inner_r) {
              hdr_color = hdr_color + fill_col * (0.45 + prog * 0.55);
            }
          }
        }
      }

      // Fast Ultra-Clear Multi-Scale Ground Shockwave Rings (Block/Parry, Sword Slash, Bolt, Slam, Big Magic!)
      for (var sw = 0u; sw < 8u; sw = sw + 1u) {
        let sp0 = u.shockwaves[sw * 2u];
        let sp1 = u.shockwaves[sw * 2u + 1u];
        if (sp1.w <= 0.01) { continue; }
        let max_r = max(8.0, sp0.w);
        let cur_r = sp1.x * sp1.y;
        if (cur_r > max_r * 1.12) { continue; }
        let d_sw = length(wpxz_here - sp0.xz);
        let ring_w = max(2.2, max_r * 0.068);
        let d_edge = abs(d_sw - cur_r);
        if (d_edge < ring_w * 2.2) {
          let fade = clamp(1.0 - cur_r / max_r, 0.0, 1.0);
          let crest = exp(-(d_edge * d_edge) / (ring_w * ring_w * 0.32));
          let trail = select(0.0f, exp(-((cur_r - d_sw) * (cur_r - d_sw)) / (ring_w * ring_w * 2.8)) * 0.42, d_sw < cur_r);
          let cc = i32(round(sp1.z));
          var scol = vec3<f32>(0.25, 1.85, 3.35); // Crisp Electric Blue shockwave!
          if (cc == 1) { scol = vec3<f32>(3.15, 2.25, 0.55); }      // Parry Gold!
          else if (cc == 2) { scol = vec3<f32>(3.35, 1.05, 0.22); } // Fire Meteor Solar!
          else if (cc == 3) { scol = vec3<f32>(0.55, 2.35, 3.45); } // Frost Diamond!
          let w_int = (crest * 1.65 + trail) * fade * sp1.w;
          hdr_color = hdr_color + scol * w_int;
          bloom_mask = max(bloom_mask, clamp(w_int * 0.85, 0.0, 1.0));
        }
      }

      // Hover Aim Reticle + AoE Preview Ring
      if (u.cursor_meta.w > 0.5) {
        let dcur = wpxz_here - u.cursor_meta.xy;
        let rcur = length(dcur);
        if (rcur >= 5.5 * scale_r && rcur <= 7.2 * scale_r) {
          hdr_color = hdr_color + vec3<f32>(0.35, 1.55, 1.95);
          bloom_mask = max(bloom_mask, 0.9);
        }
        let tac_flags = i32(round(u.env_params.w));
        if ((tac_flags & 2) != 0) {
          let aoe_r = 22.0 * scale_r;
          if (abs(rcur - aoe_r) < 1.5 * scale_r) {
            hdr_color = hdr_color + vec3<f32>(0.95, 0.78, 0.25);
            bloom_mask = max(bloom_mask, 0.7);
          }
        }
      }
    }
  }

  // Depth-Occluded Active Cast Charge Pillars & 3D Flying Projectiles (legacy golden center sky beam removed!)
  let t = u.fx_params.x;
  let wy_f = f32(u.world_dim.y);
  let _keep_wy = wy_f * 0.0 + t * 0.0;

  // Rising charge beams on active Hero/Enemy telegraphs!
  for (var ts = 1u; ts <= 6u; ts = ts + 1u) {
    let bidx = ts * 4u;
    let sp = bitcast<f32>(tactical_masks[bidx + 3u]);
    if (abs(sp) < 0.01) { continue; }
    let tpos = vec2<f32>(bitcast<f32>(tactical_masks[bidx]), bitcast<f32>(tactical_masks[bidx + 1u])) * scale_r;
    let prog = clamp(abs(sp) - 0.05, 0.0, 1.0);
    let bcol = select(vec3<f32>(1.65, 0.18, 0.10), vec3<f32>(0.18, 1.25, 1.85), sp > 0.0);
    let b = eval_volumetric_beam(ro, rd, hit.t, tpos, (3.0 + prog * 4.5) * scale_r, 14.0, 95.0, bcol, 0.35 + prog * 0.85);
    hdr_color = hdr_color + b;
    bloom_mask = max(bloom_mask, length(b) * 0.6);
  }

  // Live 3D In-Flight Projectiles (True 3D Y elevation scaled cleanly with uniform world scale_y!)
  let scale_y = min(scale_r, f32(u.world_dim.y) / 128.0);
  for (var ps = 7u; ps <= 14u; ps = ps + 1u) {
    let bidx = ps * 4u;
    let pteam = bitcast<f32>(tactical_masks[bidx + 3u]);
    if (abs(pteam) < 0.5) { continue; }
    let py_raw = bitcast<f32>(tactical_masks[bidx + 2u]) * scale_y;
    let ppos = vec3<f32>(
      bitcast<f32>(tactical_masks[bidx]) * scale_r,
      max(12.0 * scale_y, py_raw),
      bitcast<f32>(tactical_masks[bidx + 1u]) * scale_r
    );
    let to_p = ppos - ro;
    let t_p = dot(to_p, rd);
    if (t_p > 0.0 && t_p < hit.t + 6.0) {
      let d_p = length(ro + rd * t_p - ppos);
      let prad = 3.2 * scale_r;
      if (d_p < prad * 2.5) {
        let pcol = select(vec3<f32>(2.4, 0.35, 0.12), vec3<f32>(0.35, 1.95, 2.55), pteam > 0.0);
        let core = exp(-(d_p * d_p) / (prad * prad * 0.45));
        let halo = exp(-(d_p * d_p) / (prad * prad * 2.2)) * 0.45;
        hdr_color = hdr_color + pcol * (core * 1.8 + halo);
        bloom_mask = max(bloom_mask, (core + halo) * 0.95);
      }
    }
  }

  // Mid-air 3D Arcane Flight Aura + Volumetric Aegis Guard Dome / Parry Flash / Evade Ghost / Heal Pillar!
  let fly_state = i32(round(bitcast<f32>(tactical_masks[60u])));
  let combat_aura = i32(round(bitcast<f32>(tactical_masks[62u])));
  let hero_pos3 = vec3<f32>(
    bitcast<f32>(tactical_masks[0u]) * scale_r,
    bitcast<f32>(tactical_masks[61u]) * scale_y,
    bitcast<f32>(tactical_masks[1u]) * scale_r
  );
  if (fly_state == 5) {
    let fpos = hero_pos3 + vec3<f32>(0.0, 1.0, 0.0);
    let to_f = fpos - ro;
    let t_f = dot(to_f, rd);
    if (t_f > 0.0 && t_f < hit.t + 4.0) {
      let d_f = length(ro + rd * t_f - fpos);
      let frad = 6.5 * scale_r;
      if (d_f < frad * 2.0) {
        let glow = exp(-(d_f * d_f) / (frad * frad * 0.65));
        hdr_color = hdr_color + vec3<f32>(0.22, 1.35, 2.15) * (glow * 0.85);
        bloom_mask = max(bloom_mask, glow * 0.75);
      }
    }
  }
  if (combat_aura >= 1 && combat_aura <= 4) {
    let apos = hero_pos3 + vec3<f32>(0.0, 9.5, 0.0);
    let to_a = apos - ro;
    let t_a = dot(to_a, rd);
    if (t_a > 0.0 && t_a < hit.t + 12.0) {
      let d_a = length(ro + rd * t_a - apos);
      let arad = select(11.5f, select(14.0f, 10.5f, combat_aura == 4), combat_aura == 3 || combat_aura == 4) * scale_r;
      if (d_a < arad * 1.45) {
        let shell = exp(-((d_a - arad * 0.82) * (d_a - arad * 0.82)) / (arad * arad * 0.045));
        let fill = exp(-(d_a * d_a) / (arad * arad * 0.95)) * 0.28;
        var acol = vec3<f32>(0.25, 1.15, 2.10);
        if (combat_aura == 2) { acol = vec3<f32>(2.15, 1.65, 0.32); }
        else if (combat_aura == 3) { acol = vec3<f32>(2.65, 2.15, 0.55); }
        else if (combat_aura == 4) { acol = vec3<f32>(0.16, 0.85, 1.05); }
        let a_gain = select(1.0f, 0.36f, combat_aura == 4);
        hdr_color = hdr_color + acol * ((shell * 1.15 + fill) * a_gain);
        bloom_mask = max(bloom_mask, (shell + fill) * 0.9 * a_gain);
      }
    }
  } else if (combat_aura == 5) {
    let hb = eval_volumetric_beam(ro, rd, hit.t, hero_pos3.xz, 9.5 * scale_r, max(12.0, hero_pos3.y - 2.0), hero_pos3.y + 72.0, vec3<f32>(0.25, 1.95, 0.85), 0.95);
    hdr_color = hdr_color + hb;
    bloom_mask = max(bloom_mask, length(hb) * 0.7);
  }

  // Punchy Initial Hit Flashes + 3D Luminous Shockwave Air-Rings for all 8 active impacts!
  for (var sw = 0u; sw < 8u; sw = sw + 1u) {
    let sp0 = u.shockwaves[sw * 2u];
    let sp1 = u.shockwaves[sw * 2u + 1u];
    if (sp1.w <= 0.01) { continue; }
    let age_sw = sp1.x;
    let max_r = max(8.0, sp0.w);
    let sw_pos = sp0.xyz;
    let to_sw = sw_pos - ro;
    let t_sw = dot(to_sw, rd);
    if (t_sw > 0.0 && t_sw < hit.t + 18.0) {
      let cc = i32(round(sp1.z));
      var scol = vec3<f32>(0.35, 2.05, 3.60);
      if (cc == 1) { scol = vec3<f32>(3.45, 2.45, 0.65); }
      else if (cc == 2) { scol = vec3<f32>(3.60, 1.25, 0.28); }
      else if (cc == 3) { scol = vec3<f32>(0.72, 2.55, 3.65); }
      // 1. Blindingly crisp Initial Attack Flash (first 0.11s of impact!)
      if (age_sw < 0.11) {
        let d3 = length(ro + rd * t_sw - sw_pos);
        let flash_r = max(7.0, max_r * 0.26);
        if (d3 < flash_r * 2.2) {
          let f_env = exp(-age_sw * 26.0) * sp1.w;
          let core = exp(-(d3 * d3) / (flash_r * flash_r * 0.30));
          let halo = exp(-(d3 * d3) / (flash_r * flash_r * 1.65)) * 0.50;
          let fcol = mix(scol, vec3<f32>(4.2, 4.2, 4.2), core * 0.78);
          hdr_color = hdr_color + fcol * ((core * 2.4 + halo) * f_env);
          bloom_mask = max(bloom_mask, clamp((core + halo) * f_env, 0.0, 1.0));
        }
      }
      // 2. Crisp 3D Air-Ring Wave at impact elevation!
      if (abs(rd.y) > 0.05) {
        let t_pl = (sw_pos.y - ro.y) / rd.y;
        if (t_pl > 0.0 && t_pl < hit.t + 6.0) {
          let p_pl = ro + rd * t_pl;
          let cur_r = age_sw * sp1.y;
          if (cur_r <= max_r) {
            let d_r = abs(length(p_pl.xz - sw_pos.xz) - cur_r);
            let rw = max(1.6, max_r * 0.048);
            if (d_r < rw * 2.0) {
              let fade = clamp(1.0 - cur_r / max_r, 0.0, 1.0);
              let ring = exp(-(d_r * d_r) / (rw * rw * 0.35)) * fade * sp1.w * 1.35;
              hdr_color = hdr_color + scol * ring;
              bloom_mask = max(bloom_mask, clamp(ring * 0.8, 0.0, 1.0));
            }
          }
        }
      }
    }
  }

  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = s_craters[ci];
    if (cr.w < 0.0 || cr.z <= 0.5) { continue; }
    let age = max(0.0, t - cr.w);
    if (age < 3.0) {
      let fade = exp(-age * 1.45);
      let bcol = vec3<f32>(1.15, 0.32, 0.05);
      let b = eval_volumetric_beam(ro, rd, hit.t, cr.xy, cr.z * 0.36, 10.0, wy_f, bcol, fade * 0.45);
      hdr_color = hdr_color + b;
      bloom_mask = max(bloom_mask, length(b) * 0.5);
    }
  }

  // Super-Slow Tactical Bullet-Time cool sapphire atmosphere + sleek edge vignette (0% tint in Live Real-Time!)
  let time_flow = bitcast<f32>(tactical_masks[3u]);
  if (time_flow < 0.85) {
    let bt_amt = clamp((0.85 - time_flow) / 0.85, 0.0, 1.0);
    let luma_f = dot(hdr_color, vec3<f32>(0.2126, 0.7152, 0.0722));
    let grade = vec3<f32>(luma_f * 0.84, luma_f * 0.96, luma_f * 1.18);
    hdr_color = mix(hdr_color, grade, 0.14 + 0.14 * bt_amt);
    // Crisp cyan-indigo focus vignette around screen edges when in Bullet-Time!
    let v_uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / max(vec2<f32>(1.0), u.cam_angles.zw);
    let v_rad = length((v_uv - vec2<f32>(0.5)) * vec2<f32>(1.45, 1.25));
    let vig = smoothstep(0.42, 0.98, v_rad);
    hdr_color = mix(hdr_color, hdr_color * vec3<f32>(0.52, 0.74, 1.12) + vec3<f32>(0.02, 0.08, 0.18), vig * (0.28 + 0.24 * bt_amt));
  }
  // Golden Sands-of-Time Rewind flash ONLY when actively rewinding (packed in u.brick_dim.w, never colliding with hero facing!)
  let rflash = f32(u.brick_dim.w) * 0.001;
  if (rflash > 0.02) {
    hdr_color = mix(hdr_color, hdr_color * vec3<f32>(1.35, 1.08, 0.55) + vec3<f32>(0.32, 0.22, 0.04), rflash * 0.75);
  }

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
  // Pack character flag into depth sign (-hit.t for characters, +hit.t for world/terrain, 99999.0 for sky!)
  let packed_depth = select(99999.0f, select(hit.t, -hit.t, is_char_hit), hit.mat != 0u);
  textureStore(world_depth, px, vec4<f32>(packed_depth, 0.0, 0.0, 0.0));
}
`,lr=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
  cursor_meta: vec4<f32>,
  env_params: vec4<f32>,
  world_dim: vec4<u32>,
  brick_dim: vec4<u32>,
  tri_params0: vec4<f32>,
  tri_params1: vec4<f32>,
  shockwaves: array<vec4<f32>, 16>,
};

struct PseudoVisualUniforms {
  p0: vec4<f32>, // x=faceContrast, y=triOutline, z=triLines, w=metallicGlint
  p1: vec4<f32>, // x=celContrast, y=contactShadow, z=colorVibrance, w=slashArc
};

@group(0) @binding(0) var tri_hdr: texture_2d<f32>;
@group(0) @binding(1) var hdr_out: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> u: FrameUniforms;
@group(0) @binding(3) var tri_depth: texture_2d<f32>;
@group(0) @binding(4) var<uniform> pvis: PseudoVisualUniforms;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = i32(u.cam_angles.z);
  let H = i32(u.cam_angles.w);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / vec2<f32>(f32(W), f32(H));
  let ndc = vec2<f32>(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let uv_lat = vec2<f32>(
    u.tri_params0.x + ndc.x * u.tri_params0.z,
    u.tri_params0.y + ndc.y * u.tri_params0.w
  );

  let c_f = floor(uv_lat.x);
  let r_f = floor(uv_lat.y);
  let fu = uv_lat.x - c_f;
  let fv = uv_lat.y - r_f;
  let ci = i32(c_f);
  let ri = i32(r_f);
  let par = (ci + ri) & 1;

  // Exact equilateral triangle index AND exact 2 nearest triangle-edge neighbors (vertical + diagonal!)
  var tri_row = ri;
  var d_vert = 1.0;
  var d_diag = 1.0;
  var off_vert = vec2<i32>(0, 0);
  var off_diag = vec2<i32>(0, 0);
  if (par == 0) {
    if (fv > fu) {
      tri_row = ri + 1;
      d_vert = fu;
      d_diag = (fv - fu) * 0.70710678;
      off_vert = vec2<i32>(-1, 0);
      off_diag = vec2<i32>(0, -1);
    } else {
      tri_row = ri;
      d_vert = 1.0 - fu;
      d_diag = (fu - fv) * 0.70710678;
      off_vert = vec2<i32>(1, 0);
      off_diag = vec2<i32>(0, 1);
    }
  } else {
    if (fv < 1.0 - fu) {
      tri_row = ri;
      d_vert = fu;
      d_diag = (1.0 - fu - fv) * 0.70710678;
      off_vert = vec2<i32>(-1, 0);
      off_diag = vec2<i32>(0, 1);
    } else {
      tri_row = ri + 1;
      d_vert = 1.0 - fu;
      d_diag = (fu + fv - 1.0) * 0.70710678;
      off_vert = vec2<i32>(1, 0);
      off_diag = vec2<i32>(0, -1);
    }
  }

  let tw = i32(round(u.tri_params1.z));
  let th = i32(round(u.tri_params1.w));
  let max_t = vec2<i32>(max(0, tw - 1), max(0, th - 1));
  let txy = clamp(vec2<i32>(ci - i32(round(u.tri_params1.x)), tri_row - i32(round(u.tri_params1.y))), vec2<i32>(0), max_t);
  var val = textureLoad(tri_hdr, txy, 0);
  let d_raw = textureLoad(tri_depth, txy, 0).x;
  let is_char = d_raw < 0.0;
  let d_val = abs(d_raw);

  // 1. Triangle-Edge-Snapped Character Silhouette & Limb Crease Ink Outline (100% locked to the flat triangle lattice!)
  let out_str = pvis.p0.y;
  if (out_str > 0.01) {
    let nv = clamp(txy + off_vert, vec2<i32>(0), max_t);
    let nd = clamp(txy + off_diag, vec2<i32>(0), max_t);
    let dv_raw = textureLoad(tri_depth, nv, 0).x;
    let dd_raw = textureLoad(tri_depth, nd, 0).x;
    let nv_char = dv_raw < 0.0;
    let nd_char = dd_raw < 0.0;
    let dv_val = abs(dv_raw);
    let dd_val = abs(dd_raw);

    var edge_ink = 0.0;
    let w_sil = 0.14 + 0.10 * out_str;
    let w_cr  = 0.09 + 0.06 * out_str;
    if (is_char) {
      // Character silhouette edge against terrain/sky OR sharp foreground limb overlap!
      if (!nv_char) {
        edge_ink = max(edge_ink, 1.0 - smoothstep(0.02, w_sil, d_vert));
      } else if (dv_val > d_val + 4.5) {
        edge_ink = max(edge_ink, (1.0 - smoothstep(0.02, w_cr, d_vert)) * 0.65);
      }
      if (!nd_char) {
        edge_ink = max(edge_ink, 1.0 - smoothstep(0.02, w_sil, d_diag));
      } else if (dd_val > d_val + 4.5) {
        edge_ink = max(edge_ink, (1.0 - smoothstep(0.02, w_cr, d_diag)) * 0.65);
      }
    } else {
      // Subtle symmetric outer rim on background triangle directly touching a foreground character triangle!
      if (nv_char && dv_val < d_val - 0.5) {
        edge_ink = max(edge_ink, (1.0 - smoothstep(0.01, w_sil * 0.72, d_vert)) * 0.78);
      }
      if (nd_char && dd_val < d_val - 0.5) {
        edge_ink = max(edge_ink, (1.0 - smoothstep(0.01, w_sil * 0.72, d_diag)) * 0.78);
      }
    }
    if (edge_ink > 0.005) {
      let ink_col = vec3<f32>(0.018, 0.024, 0.048);
      val = vec4<f32>(mix(val.rgb, ink_col, clamp(edge_ink * out_str * 0.92, 0.0, 0.94)), val.a);
    }
  }

  // 2. Crisp Flat 6-Triangle Pseudovoxel Mosaic Grid Lines (tunable live slider + Tri-Lines HUD toggle!)
  let tac_flags = i32(round(u.env_params.w));
  let line_amt = max(pvis.p0.z, select(0.0f, 0.68f, (tac_flags & 4) != 0));
  if (line_amt > 0.01) {
    let edge_dist = min(d_vert, d_diag);
    let line = 1.0 - smoothstep(0.012, 0.068, edge_dist);
    let tint = select(val.rgb * 0.58 + vec3<f32>(0.02, 0.05, 0.10), val.rgb * 0.35 + vec3<f32>(0.05, 0.14, 0.26), (tac_flags & 4) != 0);
    val = vec4<f32>(mix(val.rgb, tint, line * line_amt * 0.65), val.a);
  }

  textureStore(hdr_out, px, val);
}
`,cr=`
@group(0) @binding(0) var hdr_in: texture_2d<f32>;
@group(0) @binding(1) var bloom_a: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> dims: vec4<f32>; // x=W, y=H, z=HW, w=HH

fn bright_fetch(hp: vec2<i32>, flim: vec2<i32>) -> vec3<f32> {
  let p = clamp(hp * 2, vec2<i32>(0), flim);
  let c0 = textureLoad(hdr_in, p, 0);
  let c1 = textureLoad(hdr_in, min(p + vec2<i32>(1, 0), flim), 0);
  let c2 = textureLoad(hdr_in, min(p + vec2<i32>(0, 1), flim), 0);
  let c3 = textureLoad(hdr_in, min(p + vec2<i32>(1, 1), flim), 0);
  let v = (c0 + c1 + c2 + c3) * 0.25;
  let luma = dot(v.rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
  let thresh = max(0.0, luma - 1.75);
  let w = clamp(max(v.a * 0.48, thresh), 0.0, 2.0);
  return v.rgb * w;
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let HW = i32(dims.z);
  let HH = i32(dims.w);
  let hp = vec2<i32>(i32(gid.x), i32(gid.y));
  if (hp.x >= HW || hp.y >= HH) { return; }

  let flim = vec2<i32>(i32(dims.x) - 1, i32(dims.y) - 1);
  var acc = bright_fetch(hp, flim) * 0.196482;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 2, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 2, 0, HW - 1), hp.y), flim)) * 0.175713;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 4, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 4, 0, HW - 1), hp.y), flim)) * 0.121703;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 6, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 6, 0, HW - 1), hp.y), flim)) * 0.065984;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 8, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 8, 0, HW - 1), hp.y), flim)) * 0.028002;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 10, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 10, 0, HW - 1), hp.y), flim)) * 0.009300;
  textureStore(bloom_a, hp, vec4<f32>(acc, 1.0));
}
`,nr=`
@group(0) @binding(0) var bloom_a: texture_2d<f32>;
@group(0) @binding(1) var bloom_b: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> dims: vec4<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let HW = i32(dims.z);
  let HH = i32(dims.w);
  let hp = vec2<i32>(i32(gid.x), i32(gid.y));
  if (hp.x >= HW || hp.y >= HH) { return; }

  var acc = textureLoad(bloom_a, hp, 0).rgb * 0.196482;
  acc = acc + (textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + 2, 0, HH - 1)), 0).rgb + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - 2, 0, HH - 1)), 0).rgb) * 0.175713;
  acc = acc + (textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + 4, 0, HH - 1)), 0).rgb + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - 4, 0, HH - 1)), 0).rgb) * 0.121703;
  acc = acc + (textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + 6, 0, HH - 1)), 0).rgb + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - 6, 0, HH - 1)), 0).rgb) * 0.065984;
  acc = acc + (textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + 8, 0, HH - 1)), 0).rgb + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - 8, 0, HH - 1)), 0).rgb) * 0.028002;
  acc = acc + (textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + 10, 0, HH - 1)), 0).rgb + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - 10, 0, HH - 1)), 0).rgb) * 0.009300;
  textureStore(bloom_b, hp, vec4<f32>(acc, 1.0));
}
`,dr=`
@group(0) @binding(0) var hdr_in: texture_2d<f32>;
@group(0) @binding(1) var bloom_in: texture_2d<f32>;
@group(0) @binding(2) var out_image: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(3) var<uniform> params: vec4<f32>; // x=W, y=H, z=bloom_strength, w=exposure

fn aces_tonemap(x: vec3<f32>) -> vec3<f32> {
  return clamp((x * (2.51 * x + vec3<f32>(0.03))) / (x * (2.43 * x + vec3<f32>(0.59)) + vec3<f32>(0.14)), vec3<f32>(0.0), vec3<f32>(1.0));
}

fn sample_bloom_bilinear(hcoord: vec2<f32>, hlim: vec2<i32>) -> vec3<f32> {
  let f = clamp(hcoord - vec2<f32>(0.5), vec2<f32>(0.0), vec2<f32>(f32(hlim.x), f32(hlim.y)));
  let i0 = vec2<i32>(floor(f));
  let i1 = min(i0 + vec2<i32>(1), hlim);
  let t = fract(f);
  let c00 = textureLoad(bloom_in, i0, 0).rgb;
  let c10 = textureLoad(bloom_in, vec2<i32>(i1.x, i0.y), 0).rgb;
  let c01 = textureLoad(bloom_in, vec2<i32>(i0.x, i1.y), 0).rgb;
  let c11 = textureLoad(bloom_in, i1, 0).rgb;
  return mix(mix(c00, c10, t.x), mix(c01, c11, t.x), t.y);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = i32(params.x);
  let H = i32(params.y);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let base = textureLoad(hdr_in, px, 0).rgb;
  let hlim = vec2<i32>(max(1, W / 2) - 1, max(1, H / 2) - 1);
  let bloom = sample_bloom_bilinear((vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) * 0.5, hlim);

  var col = (base + bloom * params.z) * params.w;
  let uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / vec2<f32>(f32(W), f32(H));
  let vc = uv * 2.0 - vec2<f32>(1.0);
  col = col * clamp(1.0 - dot(vc, vc) * 0.075, 0.82, 1.0);

  col = aces_tonemap(col);
  col = pow(max(col, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
  textureStore(out_image, px, vec4<f32>(col, 1.0));
}
`,ur=`
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var src_samp: sampler;

struct VSOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VSOut {
  let xy = vec2<f32>(select(-1.0f, 3.0f, vi == 1u), select(-3.0f, 1.0f, vi >= 1u));
  var out: VSOut;
  out.pos = vec4<f32>(xy, 0.0, 1.0);
  out.uv = vec2<f32>((xy.x + 1.0) * 0.5, (1.0 - xy.y) * 0.5);
  return out;
}

@fragment
fn fs(inp: VSOut) -> @location(0) vec4<f32> {
  return vec4<f32>(textureSample(src_tex, src_samp, inp.uv).rgb, 1.0);
}
`;function gs(s,e,t,r){return(s&3|(e&255)<<8|(t&255)<<16|(r&255)<<24)>>>0}function _r(s,e,t){return(s&255|(e&255)<<8|(t&255)<<16)>>>0}const ve=class ve{constructor(e,t,r,c,n,a,_,m,v,f,u,B,M,x,C,S,b,z){l(this,"canvas");l(this,"adapterName");l(this,"maxStorageMiB");l(this,"availableTiers");l(this,"hasRealAssets");l(this,"hasBloodWasm");l(this,"onFatalError",null);l(this,"fatalTriggered",!1);l(this,"surfaceErrCount",0);l(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);l(this,"device");l(this,"bloodSim");l(this,"context");l(this,"canvasFormat");l(this,"fxPipe");l(this,"fluidPipe");l(this,"stampPipe");l(this,"particlesPipe");l(this,"renderPipe");l(this,"triResolvePipe");l(this,"bloomHPipe");l(this,"bloomVPipe");l(this,"postPipe");l(this,"blitPipe");l(this,"sampler");l(this,"pack");l(this,"uniformBuf");l(this,"fluidSeedUniformBuf");l(this,"fluidBlastUniformBuf");l(this,"fluidStepUniformBuf");l(this,"stampUniformBuf");l(this,"particleHarvestUniformBuf");l(this,"particleStepUniformBuf");l(this,"bloomDimsBuf");l(this,"postUniformBuf");l(this,"charVisualBuf");l(this,"charShadowBuf");l(this,"statsBuf");l(this,"statsReadBuf");l(this,"paletteBuf");l(this,"staticVoxBuf");l(this,"rigVoxBuf");l(this,"clipFramesBuf");l(this,"instancesBuf");l(this,"lightsBuf");l(this,"cratersBuf");l(this,"particlesBuf");l(this,"tacticalMasksBuf");l(this,"statsZero",new Uint32Array(4));l(this,"statsPending",!1);l(this,"voxelBuf");l(this,"brickBuf");l(this,"heightBuf");l(this,"fluidABuf");l(this,"fluidBBuf");l(this,"hdrTex");l(this,"worldDepthTex");l(this,"triHdrTex");l(this,"triDepthTex");l(this,"bloomATex");l(this,"bloomBTex");l(this,"outTex");l(this,"triTexW",0);l(this,"triTexH",0);l(this,"fxBindGroupA");l(this,"fxBindGroupB");l(this,"fluidSeedBG");l(this,"fluidBlastBG_AB");l(this,"fluidBlastBG_BA");l(this,"fluidStepBG_AB");l(this,"fluidStepBG_BA");l(this,"stampBindGroup");l(this,"particlesHarvestBindGroup");l(this,"particlesStepBindGroup");l(this,"renderBindGroup");l(this,"renderTriBindGroup");l(this,"triResolveBindGroup");l(this,"bloomHBindGroup");l(this,"bloomVBindGroup");l(this,"postBindGroup");l(this,"blitBindGroup");l(this,"texW",0);l(this,"texH",0);l(this,"halfW",0);l(this,"halfH",0);l(this,"tierIdx",0);l(this,"fxPresetIdx",4);l(this,"todIdx",0);l(this,"weatherIdx",0);l(this,"mapIdx",0);l(this,"tacticalOn",!0);l(this,"triGridEnabled",!0);l(this,"triGridLines",!1);l(this,"lastTriActive",!1);l(this,"lastTriCols",0);l(this,"lastTriRows",0);l(this,"uniformF32",new Float32Array(104));l(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));l(this,"fluidSeedF32",new Float32Array(12));l(this,"fluidBlastF32",new Float32Array(12));l(this,"fluidStepF32",new Float32Array(12));l(this,"stampUniformU32",new Uint32Array(8));l(this,"particleHarvestF32",new Float32Array(24));l(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));l(this,"particleStepF32",new Float32Array(24));l(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));l(this,"bloomDimsF32",new Float32Array(4));l(this,"postUniformF32",new Float32Array(4));l(this,"charVisualF32",new Float32Array(12));l(this,"charShadowF32",new Float32Array(128));l(this,"charVisual",{...ws});l(this,"instancesBufCpu",new Int32Array(384*8));l(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));l(this,"lightsBufCpu",new Float32Array(128));l(this,"cratersBufCpu",new Float32Array(128));l(this,"tacticalMasksCpu",new Uint32Array(320));l(this,"elemIdx",0);l(this,"hoverPreviewDmg",0);l(this,"craters",[]);l(this,"craterSnapshots",[]);l(this,"pendingBolts",[]);l(this,"nextAmbientBoltS",0);l(this,"craterRing",0);l(this,"collapsedMask",0);l(this,"cursorX",256);l(this,"cursorZ",256);l(this,"cursorActive",!1);l(this,"pendingBurstX",256);l(this,"pendingBurstZ",256);l(this,"pendingBurstRad",24);l(this,"pendingBurstPhase",-1);l(this,"pendingBurstDirX",0);l(this,"pendingBurstDirZ",0);l(this,"pendingBurstDirStr",0);l(this,"pendingBurstKind",4);l(this,"pendingBurstSlots",3072);l(this,"activeShockwaves",[]);l(this,"pendingShakeImpulses",[]);l(this,"burstRingIdx",0);l(this,"fluidFlip",0);l(this,"fluidNeedsSeed",!0);l(this,"pendingFluidBlast",!1);l(this,"pendingFluidBlastElem",0);l(this,"fluidActiveFrames",90);l(this,"tacUnits",[]);l(this,"selectedUnitIdx",0);l(this,"movePath",[]);l(this,"pathStep",0);l(this,"moveInputX",0);l(this,"moveInputZ",0);l(this,"moveFlagsHeld",0);l(this,"moveFlagsEdge",0);l(this,"battleTimeS",0);l(this,"lastTimeFlowing",!1);l(this,"enemyFastForward",!1);l(this,"rewindFlash",0);l(this,"activeLightCount",8);l(this,"forceWorldSyncFrames",4);l(this,"lastStampedVox",0);l(this,"f32Scratch",new Float32Array(1));l(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));l(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=t,this.context=r,this.canvasFormat=c,this.adapterName=n,this.maxStorageMiB=a,this.pack=b,this.bloodSim=z,this.hasRealAssets=b!==null,this.hasBloodWasm=z!==null,this.availableTiers=bs.filter(T=>T.vramMiB<=a),this.availableTiers.length===0&&(this.availableTiers=[bs[0]]),this.fxPipe=_,this.fluidPipe=m,this.stampPipe=v,this.particlesPipe=f,this.renderPipe=u,this.triResolvePipe=B,this.bloomHPipe=M,this.bloomVPipe=x,this.postPipe=C,this.blitPipe=S,this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=t.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=t.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.charVisualBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.charShadowBuf=t.createBuffer({size:512,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=t.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const H=(T,y)=>{const X=T&&T.byteLength>0?T.byteLength:y,I=t.createBuffer({size:X,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return T&&T.byteLength>0&&t.queue.writeBuffer(I,0,T.buffer,T.byteOffset,T.byteLength),I};this.paletteBuf=H(b?b.paletteBytes:null,4096),this.staticVoxBuf=H(b?b.staticVoxelBytes:null,64),this.rigVoxBuf=H(b?b.rigVoxelBytes:null,64),this.clipFramesBuf=H(b?b.clipFrameBytes:null,64),this.instancesBuf=t.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=t.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=t.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&b&&this.bloodSim.uploadAssetMeta(b.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight);const A=!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&this.availableTiers.length>=2?1:0;this.setTier(A)}static async tryCreate(e,t){if(ve.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return ve.lastInitError="WebGPU unavailable in this browser",null;let r=null;try{t==null||t(8,"Loading Blood WASM & sculpted voxel rigs…","srpg_sim.wasm (126 KB) + srpg_pack.bin.gz (28 KB)",0);let c=0;const n=W=>{c++,t==null||t(8+c*6,"Loading engine runtime…",`${W} ready (${c}/3)`,0)},[a,_,m]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}).then(W=>(n("GPU adapter"),W)),tr("./srpg_pack.bin.gz").then(W=>(n("12-bone rigs"),W)),Ei.tryLoad("./srpg_sim.wasm",0).then(W=>(n("Blood WASM"),W))]);if(!a)return ve.lastInitError="No WebGPU adapter available",null;const v=64*1024*1024;if(a.limits.maxStorageBufferBindingSize<v||a.limits.maxBufferSize<v||a.limits.maxStorageBuffersPerShaderStage<8)return ve.lastInitError=`Adapter limits too small (storage=${Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${a.limits.maxStorageBuffersPerShaderStage})`,null;t==null||t(28,"Opening WebGPU device…","Requesting high-performance GPU queue",1);const f=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),u=Math.min(a.limits.maxBufferSize,256*1024*1024);r=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:f,maxBufferSize:u}});const B=e.getContext("webgpu");if(!B)return ve.lastInitError="Failed to acquire WebGPU canvas context",r.destroy(),null;const M=navigator.gpu.getPreferredCanvasFormat();B.configure({device:r,format:M,alphaMode:"premultiplied"});const x=a.info,C=(x==null?void 0:x.description)||(x==null?void 0:x.device)||(x==null?void 0:x.vendor)||"WebGPU Hardware",S=Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024)),b=r,z=async(W,ce)=>{const ne=b.createShaderModule({label:W,code:ce});if(typeof ne.getCompilationInfo=="function"){const Ze=(await ne.getCompilationInfo()).messages.filter(ut=>ut.type==="error");if(Ze.length>0){const ut=Ze.map(qe=>`${qe.type}@L${qe.lineNum}:${qe.linePos} ${qe.message}`).join(" | ");throw new Error(`[${W}] ${ut}`)}}return ne};let H=0;const k=10,A=W=>{H++,t==null||t(30+Math.round(H/k*52),`Compiling WebGPU shaders (${H}/${k})…`,W,1)},T=async(W,ce)=>{try{const ne=await z(W,ce),Ie=await b.createComputePipelineAsync({label:W,layout:"auto",compute:{module:ne,entryPoint:"main"}});return A(W),Ie}catch(ne){const Ie=ne instanceof Error?ne.message:String(ne);throw new Error(Ie.startsWith(`[${W}]`)?Ie:`[${W}] ${Ie}`)}},y=async()=>{try{const W=await z("blit",ur),ce=await b.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fs",targets:[{format:M}]},primitive:{topology:"triangle-list"}});return A("blit"),ce}catch(W){const ce=W instanceof Error?W.message:String(W);throw new Error(ce.startsWith("[blit]")?ce:`[blit] ${ce}`)}};t==null||t(30,"Compiling WebGPU shaders (0/10)…","Parallel pipeline compilation",1);const[X,I,Z,p,F,O,q,j,G,$]=await Promise.all([T("world_fx",sr),T("fluid_sim",ir),T("stamp_units",rr),T("particles_sim",ar),T("voxel_render",or),T("tri_resolve",lr),T("bloom_h",cr),T("bloom_v",nr),T("post_composite",dr),y()]);t==null||t(86,"Allocating VRAM voxel world…","Uploading 12-part rigs & seeding Skybridge Bastion",2),b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory");const U=new ve(e,b,B,M,C,S,X,I,Z,p,F,O,q,j,G,$,_,m),ie=await b.popErrorScope(),se=await b.popErrorScope();if(ie||se){const W=(se||ie).message;return ve.lastInitError=W,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",W),b.destroy(),null}return b.addEventListener("uncapturederror",W=>{var ne;const ce=((ne=W.error)==null?void 0:ne.message)||"Uncaptured WebGPU error";U.triggerFatal(`WebGPU error: ${ce}`)}),b.lost.then(W=>{W.reason!=="destroyed"&&U.triggerFatal(`WebGPU device lost: ${W.message||W.reason}`)}),U}catch(c){const n=c instanceof Error?c.message:String(c);if(ve.lastInitError=n,console.warn("[webgpu] Init failed, falling back to WebGL2:",c),r)try{r.destroy()}catch{}return null}}triggerFatal(e){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",e),this.onFatalError&&this.onFatalError(e))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(e){this.triggerFatal(`Context configure failed: ${e}`)}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],t=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,c]of e)this.tacUnits.push({team:0,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,c]of t)this.tacUnits.push({team:1,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,t){if(e<1||t<1||e>=31||t>=31)return 99;const r=this.tier.wx/512,c=(e*16+8)*r,n=(t*16+8)*r;for(const a of this.craters){const _=c-a.cx,m=n-a.cz,v=_*_+m*m;if(v<(a.radius*.58)**2)return 99;if(v<(a.radius*1.08)**2)return 2}if(this.mapIdx===0){const a=e*16+8-256,_=t*16+8-256,m=a*a+_*_,v=Math.abs(a)<18||Math.abs(_)<18;if(m>14884&&m<21904&&!v||Math.abs(a)<24&&Math.abs(_)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const e=this.bloodSim.readHud();for(this.collapsedMask=e.collapsedMask,this.lastTimeFlowing=e.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<e.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(e=>({...e})))}pushVisualCrater(e,t,r,c,n){const a={cx:e,cz:t,radius:r,bornTimeS:Math.max(.01,c),isLightning:n===2};if(this.craters.length<32?this.craters.push(a):this.craters[this.craterRing%32]=a,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=t,this.pendingBurstRad=r,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),n===2&&r>=18){const _=this.tier.wx/512,m=[.09,.19,.3,.42];for(let v=0;v<m.length;v++){const f=v*1.57+(e+t)*.037,u=(24+v*10)*_,B=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(f)*u)),M=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(f)*u));this.pendingBolts.push({cx:B,cz:M,radius:(8+v%2*1.5)*_,fireAtS:this.battleTimeS+m[v]})}}}spawnShockwave(e,t,r,c,n){const a=this.tier.wx/512;let _=22*a,m=210*a,v=0,f=1.05;c===0?(_=(n===2?26:19)*a,m=195*a,v=n===2?1:0,f=n===2?1.35:.95):c===1?(_=24*a,m=225*a,v=0,f=1.05):c===2?(_=18*a,m=215*a,v=n===3?3:0,f=.92):c===3?(_=46*a,m=260*a,v=0,f=1.25):(_=112*a,m=340*a,v=n===1?2:n===3?3:0,f=1.55),this.activeShockwaves.push({cx:e,cy:t,cz:r,maxRad:_,ageS:0,speed:m,colorCode:v,strength:f}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(e){if(!this.bloodSim)return;const t=this.tier.wx/512,r=this.bloodSim.drainCollapses();for(const a of r)this.pushVisualCrater(a.cx*t,a.cz*t,a.radius*t,e,0),this.spawnShockwave(a.cx*t,36,a.cz*t,4,0),this.pendingShakeImpulses.push({trauma:.78,dirX:0,dirZ:1});const c=this.bloodSim.drainBlasts();for(const a of c)this.pushVisualCrater(a.cx*t,a.cz*t,a.radius*t,e,a.elemCode);const n=this.bloodSim.drainImpacts();for(const a of n){this.spawnShockwave(a.cx*t,a.cy,a.cz*t,a.kind,a.elemCode);const _=Math.hypot(a.dirX,a.dirZ),m=_>.05?a.dirX/_:0,v=_>.05?a.dirZ/_:0,f=a.kind>=4?.85:a.kind===3?.56:a.kind===0?a.elemCode===2?.48:.24:a.kind===1?.3:.2;this.pendingShakeImpulses.push({trauma:f,dirX:m,dirZ:v}),this.pendingBurstX=a.cx*t,this.pendingBurstZ=a.cz*t,this.pendingBurstRad=Math.max(7,a.radius*t*(a.kind>=4?1:.65)),this.pendingBurstDirX=m,this.pendingBurstDirZ=v,this.pendingBurstDirStr=_>.05?a.kind===1?.78:a.kind===2?.85:.45:0,this.pendingBurstKind=a.kind,this.pendingBurstSlots=a.kind===0?128:a.kind===1?288:a.kind===2?384:a.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(e,t,r=0,c=0){this.moveInputX=e,this.moveInputZ=t,this.moveFlagsHeld=r,this.moveFlagsEdge|=c}queueMoveEdge(e){this.moveFlagsEdge|=e,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(e){if(!this.bloodSim)return!1;const t=this.bloodSim.selectHero(e);return t&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),t}setCommanderStrategy(e,t){if(!this.bloodSim)return!1;const r=this.bloodSim.setStrategy(e,t);return r&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),r}cycleCommanderStrategy(e){var n;if(!this.bloodSim)return 0;const c=((((n=this.bloodSim.readUnits()[e])==null?void 0:n.strategy)??0)+1)%Me.length;return this.setCommanderStrategy(e,c),c}cycleHero(e=1){var n;if(!this.bloodSim)return 0;const t=this.bloodSim.readUnits(),r=this.bloodSim.readHud().selectedIdx,c=He.length;for(let a=1;a<=c;a++){const _=((r+e*a)%c+c)%c;if((n=t[_])!=null&&n.alive&&this.selectHero(_))return _}return r}startHeroAction(e,t,r=!1,c=-1){if(!this.bloodSim)return!1;const n=this.tier.wx/512,a=He.length;if(!r){const m=this.bloodSim.readHud();if(m.activeSide===0&&m.activeCastRemMs<=0){const v=this.bloodSim.readUnits();for(let f=0;f<Math.min(a,v.length);f++){const u=v[f];if(!u.alive||f===m.selectedIdx)continue;if(Math.hypot(u.posX*n-e,u.posZ*n-t)<=14*n)return this.selectHero(f)}}}const _=this.bloodSim.startAction(e/n,t/n,c,r);return _&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),_}castHeroMagic(e,t,r){if(!this.bloodSim)return!1;const c=this.tier.wx/512,n=this.bloodSim.castMagic(e,t/c,r/c);return n&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),n}updateCastTarget(e,t){if(!this.bloodSim)return!1;const r=this.tier.wx/512,c=this.bloodSim.updateCastTarget(e/r,t/r);return c&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),c}getActiveMagicTargetWorld(){if(!this.bloodSim)return null;const e=this.tier.wx/512,t=new DataView(this.tacticalMasksCpu.buffer,this.tacticalMasksCpu.byteOffset,256);for(let r=1;r<=6;r++){const c=r*16;if(t.getFloat32(c+12,!0)>.01)return[t.getFloat32(c+0,!0)*e,t.getFloat32(c+4,!0)*e]}return null}setSandboxMode(e){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(e,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(e){this.bloodSim&&(this.bloodSim.setSandboxRealtime(e),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm())}setBulletTime(e){if(!this.bloodSim)return!1;const t=this.bloodSim.setBulletTime(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}toggleBulletTime(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleBulletTime();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),e}drainCameraImpulses(){if(this.pendingShakeImpulses.length===0)return[];const e=this.pendingShakeImpulses;return this.pendingShakeImpulses=[],e}toggleSandboxDummy(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),e}getCharVisual(){return{...this.charVisual}}setCharVisual(e){const t=this.charVisual.charScale,r=this.charVisual.slashArc;return Object.assign(this.charVisual,e),(this.charVisual.charScale!==t||this.charVisual.slashArc!==r)&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)),{...this.charVisual}}applyCharPreset(e){const t=dt[e];return t&&this.setCharVisual(t.cfg),{...this.charVisual}}setHeroTuning(e){this.bloodSim&&this.bloodSim.setTuning(e)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(e){if(!this.bloodSim)return-1;const t=this.bloodSim.scrubTimeline(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}rewindToTimeline(e){return!this.bloodSim||!this.bloodSim.rewindToTimeline(e)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const e=this.bloodSim.readHud(),r=this.bloodSim.readUnits()[e.selectedIdx];if(!r)return null;const c=this.tier.wx/512;return[r.posX*c,r.posZ*c]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(e){this.enemyFastForward=e}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(e,t){return this.startHeroAction(e,t,!1,-1)}stepTacticalUnits(e){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-e*1.9)),!this.bloodSim)return!1;const t=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const c=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let n=!1;for(let a=0;a<c;a++){const _=this.bloodSim.step(e,this.moveInputX,this.moveInputZ,a===0?t:this.moveFlagsHeld);if((_&1)!==0&&(n=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,e))),(_&2)!==0)break}return this.lastTimeFlowing=n,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),n}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ui[this.fxPresetIdx]}get todLabel(){return Mt[this.todIdx]}get weatherLabel(){return Ft[this.weatherIdx]}get mapLabel(){return Pt[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(e){this.triGridEnabled=e}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(e){this.triGridLines=e}get elementPreset(){return Ai[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ai.length,this.elementPreset}setElementCode(e){const t=Ai.findIndex(r=>r.code===e);t>=0&&(this.elemIdx=t)}nextTurn(e=0){if(!this.bloodSim)return 1;const t=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const t=this.craterSnapshots.pop();this.craters=t.map(r=>({...r}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(t=>({...t})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ui.length,this.fxPreset}setFxPreset(e){const t=Ui.findIndex(r=>r.id===e);t>=0&&(this.fxPresetIdx=t)}cycleTod(){return this.todIdx=(this.todIdx+1)%Mt.length,this.todLabel}setTod(e){this.todIdx=(e%Mt.length+Mt.length)%Mt.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Ft.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%Ft.length+Ft.length)%Ft.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Pt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%Pt.length+Pt.length)%Pt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const t=this.availableTiers.findIndex(r=>r.id===e);return t<0?!1:(this.setTier(t),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const t=this.tier,r=t.wx>>>3,c=t.wy>>>3,n=t.wz>>>3,a=r*c*n,_=a*512,m=(a+r*n)*4,v=t.wx*t.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:_,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:v,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:a,totalCells:t.wx*t.wy*t.wz,vramMiB:Math.round((_+m+v+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,t,r,c=34){const n=Math.cos(e.pitch),a=Math.sin(e.pitch),_=Math.cos(e.yaw),m=Math.sin(e.yaw),v=n*_,f=-a,u=n*m,B=-m,M=_,x=-M*f,C=M*v-B*u,S=B*f,b=this.texW/Math.max(1,this.texH),z=e.orthoH*.5,H=this.tier.wx*1.05,k=e.camX-v*H+B*(t*z*b)+x*(r*z),A=e.camY-f*H+C*(r*z),T=e.camZ-u*H+M*(t*z*b)+S*(r*z),y=f<-.01?(c-A)/f:H;return[Math.max(8,Math.min(this.tier.wx-8,k+v*y)),Math.max(8,Math.min(this.tier.wz-8,T+u*y))]}setCursor(e,t,r){this.cursorX=e,this.cursorZ=t,this.cursorActive=r,this.hoverPreviewDmg=0}addCrater(e,t,r,c,n){this.pushCraterSnapshot();const a=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(e,t,r,c,a);const _=this.tier.wx/512;if(a===2){const m=[.09,.19,.3,.42,.55];for(let v=0;v<m.length;v++){const f=v*1.2566+(e+t)*.037+Math.sin(c+v)*.4,u=(28+v*12)*_,B=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(f)*u)),M=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(f)*u));this.pendingBolts.push({cx:B,cz:M,radius:(8+v%3*1.4)*_,fireAtS:c+m[v]})}}if(this.bloodSim){this.bloodSim.castBlast(e/_,t/_,r/_,a),this.drainBloodEvents(c),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*_-e,m.posZ*_-t)<=r*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,t){const r=this.isMobileDevice?1:1.5,c=Math.min(window.devicePixelRatio||1,r),n=Math.max(64,Math.floor(e*c)),a=Math.max(64,Math.floor(t*c));if(n===this.texW&&a===this.texH)return;this.texW=n,this.texH=a,this.halfW=Math.max(32,n>>>1),this.halfH=Math.max(32,a>>>1),this.canvas.width=n,this.canvas.height=a,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.worldDepthTex&&this.worldDepthTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const _=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[n,a,1],format:"rgba16float",usage:_}),this.worldDepthTex=this.device.createTexture({size:[n,a,1],format:"r32float",usage:_}),!this.triHdrTex){const m=this.isMobileDevice?512:1024;this.triTexW=m,this.triTexH=m,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:_}),this.triDepthTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"r32float",usage:_})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:_}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:_}),this.outTex=this.device.createTexture({size:[n,a,1],format:"rgba8unorm",usage:_}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),t=this.worldDepthTex.createView(),r=this.bloomATex.createView(),c=this.bloomBTex.createView(),n=this.outTex.createView(),a=f=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:f}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=a(this.fluidABuf),this.fxBindGroupB=a(this.fluidBBuf);const _=(f,u,B)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:f}},{binding:2,resource:{buffer:u}},{binding:3,resource:{buffer:B}}]});this.fluidSeedBG=_(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=_(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=_(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=_(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=_(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:e},{binding:7,resource:{buffer:this.uniformBuf}},{binding:8,resource:t},{binding:9,resource:{buffer:this.charShadowBuf}},{binding:10,resource:{buffer:this.charVisualBuf}}]});const m=this.triHdrTex.createView(),v=this.triDepthTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:m},{binding:7,resource:{buffer:this.uniformBuf}},{binding:8,resource:v},{binding:9,resource:{buffer:this.charShadowBuf}},{binding:10,resource:{buffer:this.charVisualBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:m},{binding:1,resource:e},{binding:2,resource:{buffer:this.uniformBuf}},{binding:3,resource:v},{binding:4,resource:{buffer:this.charVisualBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:r},{binding:1,resource:c},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:c},{binding:2,resource:n},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:n},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,t=Math.min(32,this.craters.length);for(let r=0;r<t;r++){const c=this.craters[r];e[r*4+0]=c.cx,e[r*4+1]=c.cz,e[r*4+2]=c.radius,e[r*4+3]=c.isLightning?-Math.max(.01,c.bornTimeS):c.bornTimeS}t>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,t*16)}buildAndUploadInstances(e){const t=this.pack;if(!t)return{count:0,maxVox:0};const r=this.tier,c=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84;if(this.bloodSim){const k=this.bloodSim.packGpuInstances(r.wx,r.wy,r.wz,c,e);this.lastStampedVox=k.totalVox,this.lastStats.stampedVoxels=k.totalVox,k.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,k.view.buffer,k.view.byteOffset,k.view.byteLength),this.stampUniformU32[0]=k.count,this.stampUniformU32[1]=k.maxVox,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz;const A=Math.max(0,Math.min(2,Math.round(this.charVisual.charScale))),T=Math.max(0,Math.min(255,Math.round(this.charVisual.slashArc*100)));this.stampUniformU32[7]=this.craters.length&65535|(A&3)<<16|(T&255)<<18,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32);const y=this.charShadowF32;if(y.fill(0),k.count>0&&this.charVisual.contactShadow>.01){const X=r.wx/512,I=new Int32Array(k.view.buffer,k.view.byteOffset,k.count*8),Z=k.view;let p=0;const F=r.wx<=512?A===0?.625:A===1?.75:1:A===0?.75:A===2?2:1;for(let O=0;O<k.count&&p<16;O++){const q=O*8;if(Z[q+4]!==1)continue;const j=Z[q+3]>>>12&15,G=F*(j===1?.8:1),$=I[q+0],U=I[q+1],ie=I[q+2],se=p*8;y[se+0]=$,y[se+1]=26*X+Math.max(0,U),y[se+2]=ie,y[se+3]=Math.max(0,U),y[se+4]=8.8*G,y[se+5]=42*G,y[se+6]=this.charVisual.contactShadow,y[se+7]=1,p++}}return this.device.queue.writeBuffer(this.charShadowBuf,0,y.buffer,0,512),{count:k.count,maxVox:k.maxVox}}const n=r.wx>>>1,a=r.wz>>>1,_=r.wx/512,m=r.wy>=256?1:2,v=this.instancesBufCpu,f=this.instancesBufU32;let u=0,B=128,M=0;const x=(k,A,T,y,X,I,Z,p)=>{if(u>=384)return;const F=u*8;v[F+0]=k|0,v[F+1]=A|0,v[F+2]=T|0,f[F+3]=y>>>0,f[F+4]=X>>>0,f[F+5]=I>>>0,f[F+6]=Z>>>0,f[F+7]=p>>>0,Z>B&&(B=Z),M+=Z,u++},C=(k,A,T,y,X,I,Z,p)=>{const F=15+k%3*16+A%16;if(F>=t.assets.length)return;const O=t.assets[F];x(Math.round(y),X,Math.round(I),gs(Z,p,0,0),1,O.voxelOffset,O.voxelCount,_r(T,0,0))},S=(k,A,T,y,X)=>{if(k>=t.assets.length)return;const I=t.assets[k],Z=X>1?128|X:1;x(Math.round(A*_),0,Math.round(T*_),gs(y,Z,I.originX,I.originZ),2,I.voxelOffset,I.voxelCount,0)},b=Math.floor(e*10);C(1,b,2,n,0,a,2,m),C(0,b+4,0,n-38*_,0,a-32*_,2,m),C(0,b+8,0,n+38*_,0,a-32*_,2,m),C(2,b+2,1,n-32*_,0,a+38*_,1,m),C(2,b+10,1,n+32*_,0,a+38*_,3,m),t.assets.length>=14&&(S(6,256,360,0,3),S(6,256,152,2,3),S(7,152,256,1,3),S(7,360,256,3,3),S(5,188,362,0,2),S(5,324,362,0,2),S(5,188,150,2,2),S(5,324,150,2,2),S(11,206,306,0,3),S(11,306,306,0,3),S(11,206,206,0,3),S(11,306,206,0,3),S(12,178,322,0,2),S(12,334,322,0,2),S(12,178,190,0,2),S(12,334,190,0,2),S(9,112,384,0,2),S(9,400,384,1,2),S(9,112,128,2,2),S(9,400,128,3,2),S(13,148,330,0,2),S(13,364,330,0,2));for(let k=0;k<this.tacUnits.length;k++){const A=this.tacUnits[k];if(A.hp<=0)continue;const T=A.clipId>=2?12:7.5,y=Math.floor(e*T+k*1.7)%16,X=k===this.selectedUnitIdx?2:A.team;C(k%3,y,X,A.posX*_,0,A.posZ*_,A.rot4,2)}const z=Math.min(40,Math.floor(c/3)),H=c-z;for(let k=0;k<c;k++){const A=k<z,X=(A?k:k-z)/(A?z:H)*Math.PI*2,I=A?(76+k%2*14)*_:(190+k%3*18)*_,Z=n+Math.cos(X)*I,p=a+Math.sin(X)*I,F=k%7===0?2:k%2===0?0:1,q=Math.floor(e*(A?11:8)+k*1.3)%16;C(k%3,q,F,Z,0,p,k%4,2)}return this.lastStampedVox=M,this.lastStats.stampedVoxels=M,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,u*32),this.stampUniformU32[0]=u,this.stampUniformU32[1]=B,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:u,maxVox:B}}buildAndUploadLights(e){const t=this.tier;if(this.bloodSim){const{view:f,count:u}=this.bloodSim.packGpuLights(t.wx,t.wz,e);this.activeLightCount=Math.min(16,u),this.device.queue.writeBuffer(this.lightsBuf,0,f.buffer,f.byteOffset,f.byteLength);return}this.activeLightCount=16;const r=t.wx*.5,c=t.wz*.5,n=t.wx/512,a=this.lightsBufCpu;let _=0;const m=(f,u,B,M,x,C,S,b)=>{const z=_*8;a[z+0]=f,a[z+1]=u,a[z+2]=B,a[z+3]=M,a[z+4]=x,a[z+5]=C,a[z+6]=S,a[z+7]=b,_++};m(r,130,c,145*n,1,.78,.25,1.55),m(r-36*n,95,c-36*n,95*n,.15,.92,1,1.35),m(r+36*n,95,c-36*n,95*n,.15,.92,1,1.35);const v=1.35+Math.sin(e*9)*.18;m(178*n,58,322*n,95*n,1,.44,.1,v),m(334*n,58,322*n,95*n,1,.44,.1,v),m(178*n,58,190*n,95*n,1,.44,.1,v),m(334*n,58,190*n,95*n,1,.44,.1,v);for(let f=0;f<9;f++){const u=e*(.65+f%3*.22)+f*.69813,B=(78+f%3*48)*n,M=r+Math.cos(u)*B,x=c+Math.sin(u)*B,C=64+Math.sin(e*2.5+f)*20,S=f%3===0?[.18,.92,1]:f%3===1?[.95,.25,1]:[1,.68,.15];m(M,C,x,85*n,S[0],S[1],S[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(e,t){const r=Math.min(2048,Math.max(256,Math.ceil(e/64)*64)),c=Math.min(2048,Math.max(256,Math.ceil(t/64)*64));if(r<=this.triTexW&&c<=this.triTexH)return;this.triTexW=Math.max(this.triTexW,r),this.triTexH=Math.max(this.triTexH,c),this.triHdrTex&&this.triHdrTex.destroy(),this.triDepthTex&&this.triDepthTex.destroy();const n=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:n}),this.triDepthTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"r32float",usage:n}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}computeTriLattice(e,t){if(!(t!==void 0?t:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const c=Math.atan(Math.SQRT1_2),n=(e.yaw-Math.PI*.25)/(Math.PI*.5),a=Math.abs(n-Math.round(n));if(!(Math.abs(e.pitch-c)<.002&&a<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const m=Math.cos(e.pitch),v=Math.sin(e.pitch),f=Math.cos(e.yaw),u=Math.sin(e.yaw),B=-u,M=f,x=v*f,C=m,S=v*u,b=this.texW/Math.max(1,this.texH),z=e.orthoH*.5,H=z*b,k=Math.SQRT2,A=Math.sqrt(6),T=(e.camX*B+e.camZ*M)*k,y=(e.camX*x+e.camY*C+e.camZ*S)*A,X=H*k,I=z*A,Z=Math.floor(T-X)-2,p=Math.ceil(T+X)+2,F=Math.floor(y-I)-2,O=Math.ceil(y+I)+2,q=Math.max(4,p-Z),j=Math.max(4,O-F),G=this.texW*this.texH;return{active:q<=2048&&j<=2048&&q*j<G*.9,uCenter:T,vCenter:y,uHalf:X,vHalf:I,c0:Z,r0:F,cols:q,rows:j}}writeUniforms(e,t,r,c,n,a,_,m,v){const f=this.tier,u=this.uniformF32,B=this.uniformU32,M=m!==void 0?m:this.fxPreset.mode,x=this.computeTriLattice(e,v);x.active&&this.ensureTriTexSize(x.cols,x.rows),this.lastTriActive=x.active,this.lastTriCols=x.cols,this.lastTriRows=x.rows,u[0]=e.camX,u[1]=e.camY,u[2]=e.camZ,u[3]=e.orthoH,u[4]=e.yaw,u[5]=e.pitch,u[6]=this.texW,u[7]=this.texH,u[8]=t,u[9]=a,u[10]=_,u[11]=M,u[12]=c,u[13]=.65,u[14]=n,u[15]=this.activeLightCount,u[16]=this.cursorX,u[17]=this.cursorZ,u[18]=this.craters.length,u[19]=this.cursorActive?1:0,u[20]=this.todIdx,u[21]=this.weatherIdx,u[22]=this.mapIdx,u[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,B[24]=f.wx,B[25]=f.wy,B[26]=f.wz,B[27]=f.wx>>>3,B[28]=f.wx>>>3,B[29]=f.wy>>>3,B[30]=f.wz>>>3,B[31]=Math.round(Math.max(0,Math.min(1,this.rewindFlash))*1e3),u[32]=x.uCenter,u[33]=x.vCenter,u[34]=x.uHalf,u[35]=x.vHalf,u[36]=x.c0,u[37]=x.r0,u[38]=x.active?x.cols:0,u[39]=x.active?x.rows:0;for(let b=0;b<8;b++){const z=40+b*8,H=this.activeShockwaves[b];H&&H.strength>.01?(u[z+0]=H.cx,u[z+1]=H.cy,u[z+2]=H.cz,u[z+3]=H.maxRad,u[z+4]=H.ageS,u[z+5]=H.speed,u[z+6]=H.colorCode,u[z+7]=H.strength):(u[z+0]=0,u[z+1]=0,u[z+2]=0,u[z+3]=1,u[z+4]=9,u[z+5]=1,u[z+6]=0,u[z+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const C=(b,z,H,k,A)=>{b[0]=H,b[1]=k,b[2]=this.mapIdx,b[3]=M,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=A,b[8]=f.wx,b[9]=f.wz,b[10]=t,b[11]=0,this.device.queue.writeBuffer(z,0,b.buffer,0,48)};this.fluidNeedsSeed&&C(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&C(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,r),this.pendingFluidBlastElem),C(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,r)*.25,0);const S=(b,z,H,k)=>{b[0]=t,b[1]=r,b[2]=this.weatherIdx,b[3]=M,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=this.craters.length,b[8]=k,b[9]=this.burstRingIdx%120,b[10]=this.pendingBurstSlots,b[11]=0,z[12]=f.wx,z[13]=f.wy,z[14]=f.wz,z[15]=f.wx>>>3,z[16]=f.wx>>>3,z[17]=f.wy>>>3,z[18]=f.wz>>>3,z[19]=0,b[20]=this.pendingBurstDirX,b[21]=this.pendingBurstDirZ,b[22]=this.pendingBurstDirStr,b[23]=this.pendingBurstKind,this.device.queue.writeBuffer(H,0,b.buffer,0,96)};return this.pendingBurstPhase>=0&&S(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),S(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=this.todIdx===0?.2:.3,this.postUniformF32[3]=this.todIdx===2?1.24:1.04,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:x.active,triCols:x.cols,triRows:x.rows}}renderFrame(e,t,r,c,n,a,_,m,v){if(this.fatalTriggered)return;const f=this.tier,u=this.stepTacticalUnits(r);if(this.activeShockwaves.length>0){const p=Math.min(.045,r);for(let F=this.activeShockwaves.length-1;F>=0;F--){const O=this.activeShockwaves[F];O.ageS+=p,O.ageS*O.speed>O.maxRad*1.15&&O.ageS>.12&&this.activeShockwaves.splice(F,1)}}const B=this.fxPreset.mode>0?t:this.battleTimeS,M=u||this.fxPreset.mode>0?r:0,x=m||u||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,u&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const p=this.pendingBolts.findIndex(F=>this.battleTimeS>=F.fireAtS);if(p>=0){const F=this.pendingBolts.splice(p,1)[0];this.pushVisualCrater(F.cx,F.cz,F.radius,this.battleTimeS,2)}}if(x&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&t>=this.nextAmbientBoltS){this.nextAmbientBoltS=t+.48;const p=f.wx/512,F=Math.floor(t*2.1),O=Math.abs(F)%6,q=O*1.0472+F*.53,j=(92+(O*37+F*19)%78)*p,G=Math.max(16,Math.min(f.wx-16,f.wx*.5+Math.cos(q)*j)),$=Math.max(16,Math.min(f.wz-16,f.wz*.5+Math.sin(q)*j));this.pushVisualCrater(G,$,8.5*p,t,2)}const C=this.pendingBurstPhase,S=this.fluidNeedsSeed,b=this.pendingFluidBlast,{triActive:z,triCols:H,triRows:k}=this.writeUniforms(e,B,M,c,n,a,_);C===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,x&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&M>0&&this.fluidActiveFrames--),this.buildAndUploadLights(B),this.buildAndUploadCraters();const{count:A,maxVox:T}=this.buildAndUploadInstances(B),y=this.charVisualF32;y[0]=this.charVisual.faceContrast,y[1]=this.charVisual.triOutline,y[2]=this.charVisual.triLines,y[3]=this.charVisual.metallicGlint,y[4]=this.charVisual.celContrast,y[5]=this.charVisual.contactShadow,y[6]=this.charVisual.colorVibrance,y[7]=this.charVisual.slashArc,y[8]=this.charVisual.charScale,y[9]=A,y[10]=0,y[11]=t,this.device.queue.writeBuffer(this.charVisualBuf,0,y.buffer,0,48);const X=v&&x&&!this.statsPending;X&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const I=this.device.createCommandEncoder();if(x){if(C>=0){const p=I.beginComputePass();p.setPipeline(this.particlesPipe),p.setBindGroup(0,this.particlesHarvestBindGroup),p.dispatchWorkgroups(512,1,1),p.end()}if(S){const p=I.beginComputePass();p.setPipeline(this.fluidPipe),p.setBindGroup(0,this.fluidSeedBG),p.dispatchWorkgroups(32,32,1),p.end(),this.fluidFlip=1}else if(M>0){if(b){const p=I.beginComputePass();p.setPipeline(this.fluidPipe),p.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),p.dispatchWorkgroups(32,32,1),p.end(),this.fluidFlip^=1}for(let p=0;p<4;p++){const F=I.beginComputePass();F.setPipeline(this.fluidPipe),F.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),F.dispatchWorkgroups(32,32,1),F.end(),this.fluidFlip^=1}}{const p=I.beginComputePass();p.setPipeline(this.fxPipe),p.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),p.dispatchWorkgroups(f.wx>>>3,1,f.wz>>>3),p.end()}if(A>0&&T>0){const p=I.beginComputePass();p.setPipeline(this.stampPipe),p.setBindGroup(0,this.stampBindGroup),p.dispatchWorkgroups(T+127>>>7,A,1),p.end()}{const p=I.beginComputePass();p.setPipeline(this.particlesPipe),p.setBindGroup(0,this.particlesStepBindGroup),p.dispatchWorkgroups(512,1,1),p.end()}X&&I.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(z){const p=I.beginComputePass();p.setPipeline(this.renderPipe),p.setBindGroup(0,this.renderTriBindGroup),p.dispatchWorkgroups(H+7>>>3,k+7>>>3,1),p.end();const F=I.beginComputePass();F.setPipeline(this.triResolvePipe),F.setBindGroup(0,this.triResolveBindGroup),F.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),F.end()}else{const p=I.beginComputePass();p.setPipeline(this.renderPipe),p.setBindGroup(0,this.renderBindGroup),p.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),p.end()}{const p=I.beginComputePass();p.setPipeline(this.bloomHPipe),p.setBindGroup(0,this.bloomHBindGroup),p.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),p.end();const F=I.beginComputePass();F.setPipeline(this.bloomVPipe),F.setBindGroup(0,this.bloomVBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const O=I.beginComputePass();O.setPipeline(this.postPipe),O.setBindGroup(0,this.postBindGroup),O.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),O.end()}let Z;try{Z=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(p){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${p}`):this.reconfigureContext();return}{const p=I.beginRenderPass({colorAttachments:[{view:Z,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});p.setPipeline(this.blitPipe),p.setBindGroup(0,this.blitBindGroup),p.draw(3),p.end()}this.device.queue.submit([I.finish()]),X&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const p=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=p[0],this.lastStats.fxVoxels=p[1],this.lastStats.activeBricks=p[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const t=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const a=this.tier,_=Math.atan(Math.SQRT1_2),m={camX:a.wx*.5,camY:a.wy>=256?85:50,camZ:a.wz*.5,orthoH:a.wx*.48,yaw:Math.PI*.25,pitch:_};this.addCrater(a.wx*.36,a.wz*.62,24,.9),this.addCrater(a.wx*.66,a.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:v,maxVox:f}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(m,1.4,.016,a.wx*.5,a.wz*.5,a.wx*.25,1,1,!1);{const y=this.device.createCommandEncoder(),X=y.beginComputePass();X.setPipeline(this.fluidPipe),X.setBindGroup(0,this.fluidSeedBG),X.dispatchWorkgroups(32,32,1),X.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const I=y.beginComputePass();if(I.setPipeline(this.fxPipe),I.setBindGroup(0,this.fxBindGroupB),I.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),I.end(),v>0){const p=y.beginComputePass();p.setPipeline(this.stampPipe),p.setBindGroup(0,this.stampBindGroup),p.dispatchWorkgroups(f+127>>>7,v,1),p.end()}const Z=y.beginComputePass();if(Z.setPipeline(this.particlesPipe),Z.setBindGroup(0,this.particlesStepBindGroup),Z.dispatchWorkgroups(512,1,1),Z.end(),y.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([y.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const p=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=p[0],this.lastStats.fxVoxels=p[1],this.lastStats.activeBricks=p[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const u=async(y,X,I,Z=.48)=>{const p={...m,orthoH:a.wx*Z};for(let O=0;O<3;O++){const q=this.writeUniforms(p,1+O*.016,.016,a.wx*.5,a.wz*.5,60+O*12,1,1,I),j=this.device.createCommandEncoder();if(y&1){const G=j.beginComputePass();G.setPipeline(this.fluidPipe),G.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),G.dispatchWorkgroups(32,32,1),G.end(),this.fluidFlip^=1;const $=j.beginComputePass();$.setPipeline(this.fxPipe),$.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),$.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),$.end()}if(y&2&&v>0){const G=j.beginComputePass();G.setPipeline(this.stampPipe),G.setBindGroup(0,this.stampBindGroup),G.dispatchWorkgroups(f+127>>>7,v,1),G.end()}if(y&4){const G=j.beginComputePass();G.setPipeline(this.particlesPipe),G.setBindGroup(0,this.particlesStepBindGroup),G.dispatchWorkgroups(512,1,1),G.end()}if(y&8)if(q.triActive){const G=j.beginComputePass();G.setPipeline(this.renderPipe),G.setBindGroup(0,this.renderTriBindGroup),G.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),G.end();const $=j.beginComputePass();$.setPipeline(this.triResolvePipe),$.setBindGroup(0,this.triResolveBindGroup),$.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),$.end()}else{const G=j.beginComputePass();G.setPipeline(this.renderPipe),G.setBindGroup(0,this.renderBindGroup),G.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),G.end()}if(y&16){const G=j.beginComputePass();G.setPipeline(this.bloomHPipe),G.setBindGroup(0,this.bloomHBindGroup),G.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),G.end();const $=j.beginComputePass();$.setPipeline(this.bloomVPipe),$.setBindGroup(0,this.bloomVBindGroup),$.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),$.end();const U=j.beginComputePass();U.setPipeline(this.postPipe),U.setBindGroup(0,this.postBindGroup),U.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),U.end()}this.device.queue.submit([j.finish()]),await this.device.queue.onSubmittedWorkDone()}const F=[];for(let O=0;O<X;O++){const q=O%30/30,j=this.writeUniforms(p,1+O*.016,.016,a.wx*.5,a.wz*.5,25+q*a.wx*.42,1,1,I),G=performance.now(),$=this.device.createCommandEncoder();if(y&1){const U=$.beginComputePass();U.setPipeline(this.fluidPipe),U.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),U.dispatchWorkgroups(32,32,1),U.end(),this.fluidFlip^=1;const ie=$.beginComputePass();ie.setPipeline(this.fxPipe),ie.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),ie.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),ie.end()}if(y&2&&v>0){const U=$.beginComputePass();U.setPipeline(this.stampPipe),U.setBindGroup(0,this.stampBindGroup),U.dispatchWorkgroups(f+127>>>7,v,1),U.end()}if(y&4){const U=$.beginComputePass();U.setPipeline(this.particlesPipe),U.setBindGroup(0,this.particlesStepBindGroup),U.dispatchWorkgroups(512,1,1),U.end()}if(y&8)if(j.triActive){const U=$.beginComputePass();U.setPipeline(this.renderPipe),U.setBindGroup(0,this.renderTriBindGroup),U.dispatchWorkgroups(j.triCols+7>>>3,j.triRows+7>>>3,1),U.end();const ie=$.beginComputePass();ie.setPipeline(this.triResolvePipe),ie.setBindGroup(0,this.triResolveBindGroup),ie.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ie.end()}else{const U=$.beginComputePass();U.setPipeline(this.renderPipe),U.setBindGroup(0,this.renderBindGroup),U.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),U.end()}if(y&16){const U=$.beginComputePass();U.setPipeline(this.bloomHPipe),U.setBindGroup(0,this.bloomHBindGroup),U.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),U.end();const ie=$.beginComputePass();ie.setPipeline(this.bloomVPipe),ie.setBindGroup(0,this.bloomVBindGroup),ie.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),ie.end();const se=$.beginComputePass();se.setPipeline(this.postPipe),se.setBindGroup(0,this.postBindGroup),se.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),se.end()}this.device.queue.submit([$.finish()]),await this.device.queue.onSubmittedWorkDone(),F.push(performance.now()-G)}return F.sort((O,q)=>O-q),F[Math.floor(F.length/2)]},B=await u(1,14,!1),M=await u(2,14,!1),x=await u(4,14,!1),C=await u(8,14,!1),S=await u(8,14,!0),b=await u(16,14,!1),z=await u(31,18,!0),H=(this.lastStats.solidVoxels/1e6).toFixed(1),k=(this.lastStats.stampedVoxels/1e6).toFixed(2),A=this.lastTriActive?`Tri=${S.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",T=`${a.wx}×${a.wy}×${a.wz} (${H}M+${k}M, ${a.vramMiB}MiB): FX=${B.toFixed(2)} St=${M.toFixed(2)} Pt=${x.toFixed(2)} RnPx=${C.toFixed(2)} ${A} Bl=${b.toFixed(2)} Full=${z.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,z))} fps)`;c.push(T),console.log("[webgpu-bench]",T),e(c.join(`
`))}return this.setTier(t),this.fxPresetIdx=r,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};l(ve,"lastInitError","");let Tt=ve;function Ri(){const s=document.getElementById("loading"),e=document.getElementById("load-title"),t=document.getElementById("load-elapsed"),r=document.getElementById("load-bar-fill"),c=document.getElementById("load-label"),n=document.getElementById("load-pct"),a=document.getElementById("load-detail"),_=[0,1,2,3].map(M=>document.getElementById(`lstep-${M}`)),m=performance.now();let v=4,f=!1;const u=window.setInterval(()=>{f||t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`)},80);function B(M){for(let x=0;x<_.length;x++){const C=_[x];C&&(C.classList.toggle("done",x<M),C.classList.toggle("active",x===M))}}return{setTitle(M){e&&(e.textContent=M)},setProgress(M,x,C,S){f||(v=Math.max(v,Math.min(100,Math.round(M))),r&&(r.style.width=`${v}%`),n&&(n.textContent=`${v}%`),c&&(c.textContent=x),a&&C!==void 0&&(a.textContent=C),t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`),S!==void 0&&B(S))},finish(M){if(f)return;f=!0,window.clearInterval(u);const x=performance.now()-m;r&&(r.style.width="100%"),n&&(n.textContent="100%"),c&&(c.textContent="Ready!"),a&&M&&(a.textContent=`${M} · ${(x/1e3).toFixed(2)}s`),t&&(t.textContent=`${(x/1e3).toFixed(2)}s`),B(4),s.classList.add("fade-out"),window.setTimeout(()=>{s.style.display="none"},230)},fail(M){f=!0,window.clearInterval(u),c&&(c.textContent="Load failed"),a&&(a.textContent=M),s.classList.remove("fade-out"),s.style.display="flex"},getElapsedMs(){return performance.now()-m}}}function fr(s,e){let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function mr(s,e,t,r){r.tierParam&&s.setTierById(r.tierParam),r.fxParam&&s.setFxPreset(r.fxParam),r.sandboxParam&&s.setSandboxMode(!0);const c=document.getElementById("hud"),n=document.getElementById("drawer"),a=document.getElementById("camera-dock"),_=document.getElementById("stats"),m=document.getElementById("pill-fps"),v=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),u=document.getElementById("inspect-banner"),B=document.getElementById("inspect-frame"),M=document.getElementById("action-clock"),x=document.getElementById("time-badge"),C=document.getElementById("btn-bullet-time"),S=document.getElementById("btn-gpu-shake"),b=document.getElementById("move-badge"),z=document.getElementById("stam-text"),H=document.getElementById("stam-bar-fill"),k=document.getElementById("round-label"),A=document.getElementById("turn-time-text"),T=document.getElementById("turn-bar-fill"),y=document.getElementById("cast-bar-wrap"),X=document.getElementById("cast-label"),I=document.getElementById("cast-time-text"),Z=document.getElementById("cast-bar-fill"),p=[0,1,2].map(i=>document.getElementById(`sand-${i}`)),F=document.getElementById("btn-rewind-sand"),O=document.getElementById("btn-fast-fwd"),q=document.getElementById("party-bar"),j=document.getElementById("combat-bar"),G=document.getElementById("combat-toast"),$=document.getElementById("sk-primary"),U=document.getElementById("sk-primary-name"),ie=document.getElementById("sk-special"),se=document.getElementById("sk-special-name"),W=document.getElementById("sk-guard"),ce=document.getElementById("sk-evade"),ne=document.getElementById("sk-evade-name"),Ie=[0,1,2,3].map(i=>document.getElementById(`sk-m${i}`)),Ze=document.getElementById("strategy-briefing"),ut=document.getElementById("brief-title"),qe=document.getElementById("brief-sub"),Hi=document.getElementById("brief-rows"),ys=document.getElementById("btn-brief-hide"),Ct=document.getElementById("btn-brief-confirm"),Wi=document.getElementById("timeline-bar"),zs=document.getElementById("tl-status"),fe=document.getElementById("tl-slider"),Oi=document.getElementById("tl-markers"),Di=document.getElementById("btn-tl-play"),Yt=document.getElementById("btn-tl-zoom"),Zt=document.getElementById("btn-tl-rewind"),Bs=document.getElementById("btn-tl-strat"),$i=document.getElementById("btn-tl-next"),qt=document.getElementById("tuning-panel"),Ni=document.getElementById("tab-tune-visual"),Vi=document.getElementById("tab-tune-move"),ks=document.getElementById("sec-tune-visual"),Ss=document.getElementById("sec-tune-move"),jt=document.getElementById("btn-vis-mode"),Ms=document.getElementById("btn-copy-config"),We=document.getElementById("btn-tune-rt"),_t=document.getElementById("btn-tune-dummy"),Fs=document.getElementById("btn-tune-reset"),Ps=document.getElementById("btn-tune-exit"),It=document.getElementById("btn-gpu-sandbox-top"),Kt=document.getElementById("btn-gpu-style-top"),Ts=document.getElementById("compass"),Cs=document.getElementById("compass-needle"),Xi=document.getElementById("compass-pitch"),Is=[0,1,2,3].map(i=>document.getElementById(`c-${i}`)),Gs=["N","E","S","W"],Jt=document.getElementById("btn-mode"),Qt=document.getElementById("btn-gpu-tier-top"),ei=document.getElementById("btn-gpu-fx-top"),ti=document.getElementById("btn-gpu-tod-top"),Gt=document.getElementById("btn-gpu-tactics-top"),Yi=document.getElementById("btn-gpu-bench-top"),ii=document.getElementById("btn-gpu-tier"),si=document.getElementById("btn-gpu-fx"),ri=document.getElementById("btn-gpu-tod"),ai=document.getElementById("btn-gpu-weather"),oi=document.getElementById("btn-gpu-map"),Lt=document.getElementById("btn-gpu-tactics"),li=document.getElementById("btn-gpu-elem"),ci=document.getElementById("btn-gpu-turn"),ni=document.getElementById("btn-gpu-clear-craters"),Zi=document.getElementById("btn-crater-quick"),di=document.getElementById("btn-view-quick"),At=document.getElementById("btn-drawer"),qi=document.getElementById("btn-bench"),Ls=document.getElementById("btn-rot-l"),As=document.getElementById("btn-rot-r"),Us=document.getElementById("btn-zoom-in"),Rs=document.getElementById("btn-zoom-out");for(const i of["btn-world","btn-turn","btn-cache","btn-grid","btn-props","btn-knights","btn-lights","btn-weather"]){const o=document.getElementById(i);o&&(o.style.display="none")}let ft=!1,Ge=0,Ut=16.7,je="hero",Rt=!1,Et="";const Ke=Math.atan(1/Math.SQRT2),g={camX:s.tier.wx*.5,camY:s.tier.wy>=192?Math.round(48*(s.tier.wx/512)):38,camZ:s.tier.wz*.5,orthoH:s.tier.wx*.28,yaw:Math.PI*.25,pitch:Ke};let de=g.orthoH,he=!0,Fe=0,Le=!1,Oe=!1,ji=Math.PI*.25,ui=0,_i=Ke,Ht=Math.PI*.25,Je=1,Ki=.36,mt=s.tier.wx*.5,ht=s.tier.wz*.5,be=0,Wt=0,P=!0,De=!1,Qe=!1,fi=g.camX,mi=g.camZ,Ot=g.camX,Dt=g.camZ,hi=0,Ji=.4,et=0,pi=-1,xi=0,vi=0,Pe=!0,ge=0,Qi=0,es=0,pt=0,xt=0;function bi(i,o,d=!1,h){const w=s.tier,E=Math.max(0,Math.min(w.wx,i)),Y=Math.max(0,Math.min(w.wz,o)),K=Math.hypot(E-g.camX,Y-g.camZ);if(K<1.5){g.camX=E,g.camZ=Y,De=!1,Qe=!1,et=0;return}De=!0,Qe=d,fi=g.camX,mi=g.camZ,Ot=E,Dt=Y,hi=0;const re=Math.max(.28,Math.min(.54,.26+K/(w.wx*.42)*.24));Ji=h??re,et=K>w.wx*.13?Math.min(de*.14,K*.18):0}function we(i){const o=s.getActiveHeroWorldPos(),d=s.getBloodHud();d&&(pi=d.selectedIdx),o&&bi(o[0],o[1],!0,i)}function $e(){const i=s.tier,o=s.getActiveHeroWorldPos(),d=s.getBloodHud();d&&(pi=d.selectedIdx),De=!1,Qe=!1,et=0,g.camX=o?o[0]:i.wx*.5,g.camY=i.wy>=192?Math.round(48*(i.wx/512)):38,g.camZ=o?o[1]:i.wz*.5,g.orthoH=i.wx*.28,de=g.orthoH,mt=i.wx*.5,ht=i.wz*.5,P=!0}function tt(i,o){B.classList.toggle("visible",i),u.classList.toggle("visible",i),Xi.classList.toggle("visible",i),o&&(u.textContent=o)}function Ae(i,o=.34){Fe=(i%4+4)%4,Ht=Math.PI*.25+Fe*(Math.PI*.5),ji=g.yaw,ui=fr(Ht,g.yaw),_i=g.pitch,Math.abs(ui)<.002&&Math.abs(g.pitch-Ke)<.002?(g.yaw=Ht,g.pitch=Ke,Le=!1,Oe=!1,Je=1,tt(!1)):(Le=!0,Oe=!0,Je=0,Ki=o,tt(!0,`Snapping GPU iso -> ${Gs[Fe]} (${Fe*90}°)`))}function gi(i){n.classList.toggle("collapsed",!i),At.textContent=i?"Controls ▴":"Controls ▾",At.classList.toggle("active",i)}function ts(){const i=g.yaw-Math.PI*.25,o=i*180/Math.PI;Cs.style.transform=`rotate(${-o.toFixed(1)}deg)`;const d=(Math.round(i/(Math.PI*.5))%4+4)%4;for(let h=0;h<4;h++)Is[h].classList.toggle("nearest",h===d);Xi.textContent=`${Math.round(g.pitch*180/Math.PI)}°`}q.innerHTML="";const wi=[];for(const i of He){const o=document.createElement("div");o.className="hero-card";const d=i.isSoloAce?"⚡ SOLO ACE":`👑 ${i.subMax}/${i.subMax}`;o.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${i.idx+1}]</span> ${i.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${i.role}</span><span>${i.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${i.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${i.isSoloAce?" solo":""}">${d}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,o.title=`${i.name} (${i.role}) — ${i.desc}`,o.onclick=()=>{s.selectHero(i.idx)&&(we(),P=!0,R(!0),L())};const h=o.querySelector(".strat-pill");h.onclick=w=>{w.stopPropagation();const E=s.cycleCommanderStrategy(i.idx),Y=Me[E]??Me[0];G.textContent=`📋 ${i.name.toUpperCase()} → ${Y.icon} ${Y.name}`,G.className="visible guard",Ve=performance.now()+1500,P=!0,R(!0)},q.appendChild(o),wi.push(o)}Hi.innerHTML="";const yi=[];for(const i of He){const o=document.createElement("div");o.className="brief-row";const d=Me.map(h=>`<button class="brief-sbtn" data-strat="${h.code}" title="${h.desc}">${h.icon} ${h.name}</button>`).join("");o.innerHTML=`<div class="brief-row-top"><span>[${i.idx+1}] ${i.name} · ${i.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${d}</div><div class="brief-desc"></div>`,o.querySelectorAll(".brief-sbtn").forEach(h=>{h.onclick=()=>{const w=parseInt(h.dataset.strat||"0",10);s.setCommanderStrategy(i.idx,w),P=!0,R(!0)}}),Hi.appendChild(o),yi.push(o)}let ye=!1,is=!1,ue=!1,zi=0,me=!1,Ue=[],ss=-1,Ne=!0,it=!1,vt=!1,st="crisp_mosaic";const ee={...vs},J={...ws};function $t(i){Ni.classList.toggle("active",i==="visual"),Vi.classList.toggle("active",i==="move"),ks.classList.toggle("active",i==="visual"),Ss.classList.toggle("active",i==="move")}Ni.onclick=()=>$t("visual"),Vi.onclick=()=>$t("move");const Es=["Compact ¾","1:1 Native","2× Chunky"];function rt(){const i=(h,w,E,Y)=>{const K=document.getElementById(h),re=document.getElementById(w);K&&(K.value=String(E)),re&&(re.textContent=Y)},o=Math.max(0,Math.min(2,Math.round(J.charScale)));i("vs-face","vv-face",J.faceContrast,J.faceContrast.toFixed(2)),i("vs-outline","vv-outline",J.triOutline,J.triOutline.toFixed(2)),i("vs-trilines","vv-trilines",J.triLines,J.triLines.toFixed(2)),i("vs-glint","vv-glint",J.metallicGlint,J.metallicGlint.toFixed(2)),i("vs-cel","vv-cel",J.celContrast,J.celContrast.toFixed(2)),i("vs-shadow","vv-shadow",J.contactShadow,J.contactShadow.toFixed(2)),i("vs-vib","vv-vib",J.colorVibrance,`${J.colorVibrance.toFixed(2)}×`),i("vs-slash","vv-slash",J.slashArc,J.slashArc.toFixed(2)),i("vs-scale","vv-scale",o,Es[o]||"1:1 Native");const d=s.isTriGridLinesOn;jt.textContent=d?"🔺 Tri-Lines: ON":"🔺 Tri-Lines: OFF",jt.classList.toggle("active",d);for(const h of Object.keys(dt)){const w=document.getElementById(`vp-${h}`);w&&w.classList.toggle("active",st===h)}}const Te=(i,o)=>{const d=document.getElementById(i);d&&(d.oninput=()=>{J[o]=parseFloat(d.value),st="custom",rt(),s.setCharVisual(J),P=!0})};Te("vs-face","faceContrast"),Te("vs-outline","triOutline"),Te("vs-trilines","triLines"),Te("vs-glint","metallicGlint"),Te("vs-cel","celContrast"),Te("vs-shadow","contactShadow"),Te("vs-vib","colorVibrance"),Te("vs-slash","slashArc"),Te("vs-scale","charScale");for(const i of Object.keys(dt)){const o=document.getElementById(`vp-${i}`);o&&(o.onclick=()=>{Object.assign(J,dt[i].cfg),st=i,rt(),s.setCharVisual(J),P=!0})}jt.onclick=()=>{s.toggleTriGridLines(),rt()};function rs(){return JSON.stringify({preset:st,pseudoVoxel:{...J},tier:s.tier.id,heroTuning:{...ee}},null,2)}Ms.onclick=async()=>{const i=rs();let o=!1;try{navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&(await navigator.clipboard.writeText(i),o=!0)}catch{}if(!o)try{const d=document.createElement("textarea");d.value=i,d.style.position="fixed",d.style.opacity="0",document.body.appendChild(d),d.select(),o=document.execCommand("copy"),document.body.removeChild(d)}catch{}console.log(`[srpg-config]
`+i),G.textContent=o?"📋 Config copied to clipboard! Paste it in chat to apply as defaults":"📋 Config logged to console (clipboard blocked)",G.className="visible heal",Ve=performance.now()+2400},rt(),s.setCharVisual(J);function Nt(){const i=(o,d,h,w)=>{const E=document.getElementById(o),Y=document.getElementById(d);E&&(E.value=String(h)),Y&&(Y.textContent=w)};i("ts-speed","tv-speed",ee.moveSpeed,`${Math.round(ee.moveSpeed)}`),i("ts-sprint","tv-sprint",ee.sprintMult,`${ee.sprintMult.toFixed(2)}×`),i("ts-jump","tv-jump",ee.jumpForce,`${Math.round(ee.jumpForce)}`),i("ts-grav","tv-grav",ee.gravity,`${Math.round(ee.gravity)}`),i("ts-accel","tv-accel",ee.accelGround,`${Math.round(ee.accelGround)}`),i("ts-dash","tv-dash",ee.dashSpeed,`${Math.round(ee.dashSpeed)}`),i("ts-climb","tv-climb",ee.climbSpeed,`${Math.round(ee.climbSpeed)}`),i("ts-windup","tv-windup",ee.windupScale,`${ee.windupScale.toFixed(2)}×`)}const Re=(i,o)=>{const d=document.getElementById(i);d&&(d.oninput=()=>{ee[o]=parseFloat(d.value),Nt(),s.setHeroTuning(ee)})};Re("ts-speed","moveSpeed"),Re("ts-sprint","sprintMult"),Re("ts-jump","jumpForce"),Re("ts-grav","gravity"),Re("ts-accel","accelGround"),Re("ts-dash","dashSpeed"),Re("ts-climb","climbSpeed"),Re("ts-windup","windupScale"),Nt();function Bi(i){ue=!1,me=!1,ye=!1,it=!1,Ne=!0,s.setSandboxMode(i),s.setHeroTuning(ee),We.textContent="⏱ Real-Time: ON",We.classList.add("active"),_t.textContent="🎯 Dummy: OFF",_t.classList.remove("active"),$e(),P=!0,R(!0),L()}It.onclick=()=>{var o;const i=((o=s.getBloodHud())==null?void 0:o.sandboxMode)??!1;Bi(!i)},Kt.onclick=()=>{var o;((o=s.getBloodHud())==null?void 0:o.sandboxMode)??!1?($t("visual"),qt.classList.add("visible")):(vt=!vt,vt&&$t("visual"),R(!0),L())},Ps.onclick=()=>Bi(!1),We.onclick=()=>{Ne=!Ne,s.setSandboxRealtime(Ne),We.textContent=`⏱ ${Ne?"Real-Time: ON":"Bullet-Time: ON"}`,We.classList.toggle("active",Ne),R(!0)},C.onclick=()=>{s.toggleBulletTime(),P=!0,R(!0)},_t.onclick=()=>{it=s.toggleSandboxDummy(),_t.textContent=`🎯 Dummy: ${it?"ON":"OFF"}`,_t.classList.toggle("active",it),P=!0},Fs.onclick=()=>{Object.assign(ee,vs),Nt(),s.setHeroTuning(ee)};function as(i){if(Ue=i,ss=i.length,fe.min="0",fe.max=String(Math.max(0,i.length-1)),Oi.innerHTML="",i.length<=1)return;const o=Math.max(1,i.length-1);for(const d of i){if(d.eventTag===0)continue;const h=document.createElement("span"),w=d.eventTag===3?"magic":d.eventTag===4?"parry":d.eventTag===1||d.eventTag===5?"round":"";h.className=`tl-pip ${w}`,h.style.left=`${d.idx/o*100}%`;const E=d.eventTag===1?"Round Start":d.eventTag===2?"Hero Switch":d.eventTag===3?"Big Magic":d.eventTag===4?"Perfect Parry":"Round End";h.title=`Rewind Point: ${E} (R${d.round} · ${d.elapsedS.toFixed(1)}s)`,h.onclick=()=>{ue=!1,fe.value=String(d.idx),s.scrubTimeline(d.idx),P=!0,R(!0)},Oi.appendChild(h)}}ys.onclick=()=>{ye=!0,Ze.classList.remove("visible"),me||(me=!0,de=s.tier.wx*.72,Yt.textContent="🔍 Zoom In")},Ct.onclick=()=>{ue=!1,me=!1,ye=!1,s.nextTurn(Ge),de=s.tier.wx*.28,P=!0,R(!0),L()},$i.onclick=()=>Ct.click(),Bs.onclick=()=>{ye=!ye,R(!0)},Yt.onclick=()=>{me=!me,de=s.tier.wx*(me?.72:.28),me?bi(s.tier.wx*.5,s.tier.wz*.5,!1,.42):we(.38),Yt.textContent=me?"🔍 Zoom In":"🔍 Zoom Out"},Di.onclick=()=>{Ue.length<=1||(ue=!ue,ue&&(ye=!0,(parseInt(fe.value,10)||0)>=Ue.length-1&&(fe.value="0",s.scrubTimeline(0))),R(!0))},fe.oninput=()=>{ue=!1,ye=!0;const i=parseInt(fe.value,10)||0;s.scrubTimeline(i),P=!0,R(!0)},Zt.onclick=()=>{const i=parseInt(fe.value,10)||0;s.rewindToTimeline(i)&&(ue=!1,me=!1,ye=!1,de=s.tier.wx*.28,we(.45),P=!0,R(!0),L())};let os=0,Ve=0,ki=!1,Si=256,Mi=256,Fi=!1,at=!1;function ls(){const i=s.getBloodHud();return!i||i.activeSide!==0?!1:i.activeCastRemMs>0&&(i.activeCastKind===3||i.activeCastKind===6)}function Vt(){const i=s.tier.wx/512,o=s.getBloodUnits(),d=s.getBloodHud(),h=d?o[d.selectedIdx]:o[0];return h&&h.role===0?[(h.posX+Math.cos(h.facingAngle)*24)*i,(h.posZ+Math.sin(h.facingAngle)*24)*i]:Pi()}function Pi(){const i=s.tier.wx/512,o=s.getBloodUnits(),d=s.getBloodHud();if(Fi)return[Si,Mi];const h=d?o[d.selectedIdx]:o[0];let w=1/0,E=256*i,Y=196*i;for(const K of o){if(!K.alive||K.team!==1)continue;const re=h?K.posX-h.posX:0,ze=h?K.posZ-h.posZ:0,Be=re*re+ze*ze;Be<w&&(w=Be,E=K.posX*i,Y=K.posZ*i)}return[E,Y]}function Hs(i){const o=Xs[i];o&&(G.textContent=o.text,G.className=`visible ${o.cls}`,Ve=performance.now()+1650)}let cs=0;function R(i=!1){const o=performance.now();if(Ve>0&&o>=Ve&&(G.classList.remove("visible"),Ve=0),!i&&o-cs<50)return;cs=o;const d=s.getBloodHud();if(!d)return;d.combatEventSeq>os&&(os=d.combatEventSeq,d.lastCombatEvent>0&&Hs(d.lastCombatEvent));const h=d.sandboxMode,w=!h&&d.activeSide===2;if(w&&!is){ye=!1,ue=!1;const D=s.readTimelineMeta();as(D),D.length>0&&(fe.value=String(D.length-1))}is=w,qt.classList.toggle("visible",h||vt&&!w),q.style.display=h||w?"none":"flex",j.style.display=w?"none":"flex",Wi.classList.toggle("visible",w);const E=document.getElementById("sands-wrap");E&&(E.style.display=h?"none":"flex");const Y=d.timeLeftMs/1e3,K=Math.max(.1,d.timeMaxMs/1e3);if(k.textContent=h?"🧪 SANDBOX LAB · 1 KNIGHT":w?`🎞️ ROUND ${d.round} REVIEW · ${d.aliveHeroes}v${d.aliveEnemies}`:`⚔️ ROUND ${d.round} · ${d.aliveHeroes}v${d.aliveEnemies}`,A.textContent=h?"FREE ROAM":`${Y.toFixed(1)}s / ${K.toFixed(0)}s`,T.style.width=h?"100%":`${Math.max(0,Math.min(100,Y/K*100)).toFixed(1)}%`,T.classList.remove("enemy"),Ze.classList.toggle("visible",w&&!ye),w){d.timelineLen!==ss&&as(s.readTimelineMeta()),ut.textContent=`📋 END OF ROUND ${d.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,qe.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${d.round+1}`,Ct.textContent=`▶ Begin Round ${d.round+1} (20s) [Enter]`,Ct.classList.remove("enemy-next"),$i.textContent=`▶ Start Round ${d.round+1} [Enter]`,Di.textContent=ue?"⏸ Pause":"▶ Replay",Zt.disabled=d.sandCharges<=0||Ue.length===0,Zt.textContent=`⏳ Rewind Here (${d.sandCharges}/${d.sandMax})`;const D=Math.max(0,Math.min(Ue.length-1,parseInt(fe.value,10)||0)),Q=Ue[D],N=(Q==null?void 0:Q.eventTag)===3?" · 🔮 Big Magic":(Q==null?void 0:Q.eventTag)===4?" · ⚡ Parry":(Q==null?void 0:Q.eventTag)===2?" · 🔄 Switch":"";zs.textContent=Q?`🎞️ TIMELINE · R${Q.round} (${Q.elapsedS.toFixed(1)}s / 20.0s)${N}`:`🎞️ TIMELINE · R${d.round}`}O.style.display="none";const re=Ys[d.activeMoveState]??"IDLE",ze=d.activeGuardState===3?"⚡ PARRY!":d.activeGuardState===2?"✨ PARRY RDY":re;b.textContent=w?"🎞️ REVIEW BREAK":`${ze} · Y${d.activeAltY}`,b.className=w?"guard":d.activeMoveState===11?"fly":d.activeMoveState===10||d.activeMoveState===4?"climb":d.activeMoveState===8||d.activeGuardState>=1&&d.activeGuardState<=3?"guard":d.activeMoveState===9||d.activeGuardState===4?"evade":d.activeMoveState===5?"fly":d.activeMoveState===2||d.activeMoveState===7?"sprint":d.activeMoveState===6?"crawl":"";const Be=He[d.selectedIdx]??He[0];U.textContent=`⚔️ ${Be.primaryName}`,se.textContent=`💥 ${Be.specialName}`,ne.textContent=`💨 ${Be.evadeName}`,W.classList.toggle("guard-on",!w&&(d.activeGuardState===1||d.activeGuardState===2||d.activeGuardState===3)),ce.classList.toggle("evade-on",!w&&(d.activeMoveState===9||d.activeGuardState===4));const ke=d.activeTurnStamMs/1e3,Xe=Math.max(.1,d.activeTurnStamMaxMs/1e3),le=h?100:Math.max(0,Math.min(100,ke/Xe*100));z.textContent=h?"∞ UNLIMITED":`${ke.toFixed(1)}s / ${Xe.toFixed(1)}s`,H.style.width=`${le.toFixed(1)}%`;const pe=!w&&d.activeCastRemMs>0&&d.activeCastTotalMs>0,Xt=pe&&(d.activeCastKind===3||d.activeCastKind===6);e.style.cursor=Xt?"crosshair":"",C.style.display=w?"none":"inline-block",C.classList.toggle("active",d.bulletTime),C.textContent=d.bulletTime?"⏳ BULLET-TIME: ON [T]":"⏳ Bullet-Time [T]",h&&(Ne=!d.bulletTime,We.textContent=d.bulletTime?"⏳ Bullet-Time: ON":"⏱ Real-Time: ON",We.classList.toggle("active",!d.bulletTime));const Gi=!h&&!w&&d.activeTurnStamMs<=0;if(w)x.textContent=ue?`▶ REPLAYING ROUND ${d.round}`:`📋 ROUND ${d.round} REVIEW & STRATEGY`,x.className=ue?"flowing":"casting",y.style.display="none";else if(pe){const D=d.activeCastRemMs/1e3,Q=Math.max(0,Math.min(100,(1-d.activeCastRemMs/d.activeCastTotalMs)*100)),N=Xt?"CASTING MAGIC · DRAG TARGET":d.activeRole===1?"DRAWING BOW":"SLASHING";x.textContent=`${d.bulletTime?"⏳":"⚡"} ${N} (${D.toFixed(1)}s)`,x.className="casting",y.style.display="flex",X.textContent=N,I.textContent=`${D.toFixed(1)}s`,Z.style.width=`${Q.toFixed(1)}%`}else if(Gi)x.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",x.className="tired",y.style.display="none";else if(d.bulletTime){const D=d.activeEnemyCasts>0||d.activeProjectiles>0?` · ${d.activeEnemyCasts} Casts / ${d.activeProjectiles} Bolts`:"";x.textContent=d.timeFlowing?"⏳ BULLET-TIME · 0.24× SLOW-MO":`⏳ BULLET-TIME · FROZEN${D}`,x.className="bullet",y.style.display="none"}else x.textContent=h?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · REAL-TIME",x.className="flowing",y.style.display="none";for(let D=0;D<3;D++)p[D].classList.toggle("spent",D>=d.sandCharges);F.disabled=h||d.sandCharges<=0||d.checkpointCount<=0,F.textContent=`⏳ Rewind (${d.sandCharges}/${d.sandMax}) [U]`;const yt=s.getBloodUnits();for(let D=0;D<wi.length;D++){const Q=wi[D],N=yt[D];if(!N)continue;const zt=!w&&D===d.selectedIdx&&N.alive,V=!h&&!w&&N.alive&&N.turnStamLeft<=.01;Q.classList.toggle("active",zt),Q.classList.toggle("tired",V),Q.classList.toggle("dead",!N.alive);const te=Q.querySelector(".hero-tag");te&&(N.alive?zt&&V?(te.textContent="⚡ TIRED",te.className="hero-tag tired"):zt?(te.textContent="🎮 YOU",te.className="hero-tag you"):V?(te.textContent="🤖 CPU·0s",te.className="hero-tag tired"):(te.textContent="🤖 CPU",te.className="hero-tag cpu"):(te.textContent="KO",te.className="hero-tag"));const Ce=N.maxHp>0?Math.max(0,Math.min(100,(N.chp+N.mhp)/N.maxHp*100)):0,xe=Q.querySelector(".hero-hp-fill");xe&&(xe.style.width=`${Ce.toFixed(0)}%`);const Ye=N.turnStamMax>.01?Math.max(0,Math.min(100,N.turnStamLeft/N.turnStamMax*100)):0,Se=Q.querySelector(".hero-tstam-fill");Se&&(Se.style.width=`${Ye.toFixed(0)}%`);const Bt=Q.querySelector(".hero-tstam-val");Bt&&(Bt.textContent=`${Math.max(0,N.turnStamLeft).toFixed(1)}s / ${N.turnStamMax.toFixed(1)}s`);const kt=Q.querySelector(".hero-cast-fill");if(kt){const oe=N.castTotal>.01&&N.castRem>0?(1-N.castRem/N.castTotal)*100:0;kt.style.width=`${oe.toFixed(0)}%`}const Ee=He[D],St=Q.querySelector(".hero-squad-badge");if(St&&Ee)if(Ee.isSoloAce)St.textContent="⚡ SOLO ACE";else{let oe=0;for(const ct of yt)ct.isSubunit&&ct.commanderIdx===D&&ct.alive&&oe++;St.textContent=`👑 ${oe}/${Ee.subMax} Squad`}const lt=Q.querySelector(".strat-pill");if(lt){const oe=Me[N.strategy]??Me[0];lt.textContent=`${oe.icon} ${oe.name}`,lt.className=`strat-pill ${oe.cls}`}if(w&&yi[D]&&Ee){const oe=yi[D];oe.classList.toggle("dead",!N.alive);let ct=0;for(const nt of yt)nt.isSubunit&&nt.commanderIdx===D&&nt.alive&&ct++;const Os=Ee.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${ct}/${Ee.subMax} CPU Sub-Units`,_s=oe.querySelector(".brief-meta");_s&&(_s.textContent=`HP ${N.chp+N.mhp}/${N.maxHp} · ${Os}`);const Li=Me[N.strategy]??Me[0],fs=oe.querySelector(".brief-desc");fs&&(fs.textContent=`${Li.icon} ${Li.name}: ${Li.desc}`),oe.querySelectorAll(".brief-sbtn").forEach(nt=>{nt.classList.toggle("selected",parseInt(nt.dataset.strat||"0",10)===N.strategy)})}}}$.onclick=()=>{const[i,o]=Vt();s.startHeroAction(i,o,!1,-1),P=!0,R(!0)},ie.onclick=()=>{const[i,o]=Vt();s.startHeroAction(i,o,!0,-1),P=!0,R(!0)},W.onpointerdown=()=>{ki=!0,s.queueMoveEdge(ps),P=!0,R(!0)};const Ti=()=>{ki=!1};W.onpointerup=Ti,W.onpointerleave=Ti,W.onpointercancel=Ti,ce.onclick=()=>{s.queueMoveEdge(xs),P=!0,R(!0)};for(let i=0;i<4;i++)Ie[i].onclick=()=>{const[o,d]=Pi();s.castHeroMagic(i,o,d),P=!0,R(!0)};F.onclick=()=>{s.rewindSand()&&(we(.45),P=!0,R(!0),L())};function L(){v.textContent="Scene: Mega-Map",f.textContent="⚡ GPU-COMPUTE",f.classList.add("gpu-accent"),Jt.textContent="Mode: ⚡ GPU-COMPUTE",Jt.classList.add("active","gpu-accent");for(const E of[Qt,ei,ti,Gt,It,Kt,Yi,ii,si,ri,ai,oi,Lt,S,li,ci,ni])E.style.display="inline-block";const i=s.tier,o=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(i.wx*i.wy*i.wz*.2/1e6)}M`;Qt.textContent=`${i.wx}×${i.wy}×${i.wz} (${o} Vox)`,ii.textContent=`Volume: ${i.label}`,ei.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,si.textContent=`FX: ${s.fxPreset.label}`,ti.textContent=`Time: ${s.todLabel}`,ri.textContent=`Time: ${s.todLabel}`,ai.textContent=`Weather: ${s.weatherLabel}`,oi.textContent=`Map: ${s.mapLabel}`,Gt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,Gt.classList.toggle("active",s.isTacticalOn),Lt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,Lt.classList.toggle("active",s.isTacticalOn),S.textContent=`Cam Shake: ${Pe?"ON":"OFF"}`,S.classList.toggle("active",Pe),li.textContent=`Element: ${s.elementPreset.label}`;const d=s.getBloodHud(),h=(d==null?void 0:d.sandboxMode)??!1;It.textContent=h?"⚔️ Battle Mode":"🧪 Sandbox Lab",It.classList.toggle("active",h),Kt.classList.toggle("active",vt||h),ci.textContent=d?d.activeSide===2?`Start Round ${d.round+1}`:`End Round ${d.round}`:"End Round",ni.textContent=`Reset Battle (${s.lastStats.craterCount})`,Zi.textContent="Dash Strike! [X]",qi.textContent="Run GPU Ceiling Bench";const w=je==="mega"?"Full Vista":je==="wide"?"Citadel":"Close-Up";di.textContent=`View: ${w}`,di.classList.toggle("active",je!=="hero")}function Ws(i){je=i;const o=s.tier;i==="hero"?we(.38):bi(o.wx*.5,o.wz*.5,!1,.42),de=i==="hero"?o.wx*.24:i==="wide"?o.wx*.48:o.wx*.92,L()}function ot(i){const o=s.tier.wx*1.15;de=Math.max(48,Math.min(o,de*i)),je=de>s.tier.wx*.68?"mega":de>s.tier.wx*.34?"wide":"hero",L()}function Ci(){const[i,o]=Vt();s.startHeroAction(i,o,!0,-1),P=!0,R(!0)}async function Ii(){if(!Rt){Rt=!0,_.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Et=await s.runCeilingBench(i=>{Et=i,_.textContent=`Running WebGPU Compute Ceiling Bench…
${i}`})}finally{Rt=!1,$e(),L()}}}function bt(i){ft||(ft=!0,e.style.display="none",M.style.display="none",q.style.display="none",j.style.display="none",Wi.classList.remove("visible"),qt.classList.remove("visible"),Ze.classList.remove("visible"),r.onSwitchToWebGL(i))}s.onFatalError=i=>bt(i),v.onclick=()=>{window.location.search="?scene=courtyard"},f.onclick=()=>bt(),Jt.onclick=()=>bt(),Qt.onclick=()=>{s.cycleTier(),$e(),L()},ii.onclick=()=>{s.cycleTier(),$e(),L()},ei.onclick=()=>{s.cycleFxPreset(),be=0,L()},si.onclick=()=>{s.cycleFxPreset(),be=0,L()},ti.onclick=()=>{s.cycleTod(),L()},ri.onclick=()=>{s.cycleTod(),L()},ai.onclick=()=>{s.cycleWeather(),P=!0,L()},oi.onclick=()=>{s.cycleMap(),P=!0,L()},Gt.onclick=()=>{s.toggleTactics(),L()},Lt.onclick=()=>{s.toggleTactics(),L()},S.onclick=()=>{Pe=!Pe,Pe||(ge=0,xt=0),L()},li.onclick=()=>{s.cycleElement(),L()},ci.onclick=()=>{s.nextTurn(Ge),P=!0,R(!0),L()},ni.onclick=()=>{s.clearCraters(),P=!0,R(!0),L()},Yi.onclick=()=>{gi(!0),Ii()},qi.onclick=()=>{gi(!0),Ii()},At.onclick=()=>gi(n.classList.contains("collapsed")),Ls.onclick=()=>{he?Ae(Fe-1,.34):g.yaw-=Math.PI*.25},As.onclick=()=>{he?Ae(Fe+1,.34):g.yaw+=Math.PI*.25},Ts.onclick=()=>{he?Ae(Fe+1,.34):g.yaw+=Math.PI*.25},Us.onclick=()=>ot(.76),Rs.onclick=()=>ot(1.3),Zi.onclick=Ci,di.onclick=()=>{const i=["hero","wide","mega"];Ws(i[(i.indexOf(je)+1)%i.length])};const ae=new Set;window.addEventListener("blur",()=>ae.clear()),window.addEventListener("keyup",i=>ae.delete(i.key.toLowerCase())),window.addEventListener("keydown",i=>{var d;if(ft)return;const o=i.key.toLowerCase();if(ae.add(o),!i.repeat)if(o==="m")bt();else if(o==="h")At.click();else if(o==="t")s.toggleBulletTime(),P=!0,R(!0);else if(o==="f8")s.cycleTier(),$e(),L();else if(o==="q")he?Ae(Fe-1,.34):g.yaw-=Math.PI*.25;else if(o==="e")he?Ae(Fe+1,.34):g.yaw+=Math.PI*.25;else if(o==="i"){if(he=!he,he){const h=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ae(h,.34)}else Le=!1,Oe=!1,tt(!1);L()}else if(o==="c"||o==="control")s.queueMoveEdge(Js);else if(o==="b")s.cycleMap(),P=!0,L();else if(o==="n")s.cycleTod(),L();else if(o==="k")s.cycleElement(),L();else if(o==="enter")s.nextTurn(Ge),P=!0,R(!0),L();else if(o==="u"||o==="r")s.rewindSand()&&(we(.45),P=!0,R(!0),L());else if(o==="tab")i.preventDefault(),s.cycleHero(i.shiftKey?-1:1),we(),P=!0,R(!0),L();else if(o==="x")Ci();else if(o>="1"&&o<="3"){const h=parseInt(o,10)-1;s.selectHero(h)&&(we(),P=!0,R(!0),L())}else if(o>="4"&&o<="7"){const h=parseInt(o,10)-4,[w,E]=Pi();s.castHeroMagic(h,w,E)&&(P=!0,R(!0))}else if(o==="z"||o==="alt")i.preventDefault(),s.queueMoveEdge(xs),P=!0,R(!0);else if(o==="j"){const[h,w]=Vt();s.startHeroAction(h,w,!1,-1),P=!0,R(!0)}else if(o==="v")s.queueMoveEdge(Qs),P=!0,R(!0);else if(o===" ")i.preventDefault(),s.queueMoveEdge(js),P=!0,R(!0);else if(o==="f")s.queueMoveEdge(ps),P=!0,R(!0);else if(o==="o")s.cycleFxPreset(),be=0,L();else if(o==="g"){const h=s.getBloodHud(),w=h?h.selectedIdx:0,E=s.cycleCommanderStrategy(w),Y=Me[E]??Me[0],K=((d=He[w])==null?void 0:d.name)??"Commander";G.textContent=`📋 ${K.toUpperCase()} → ${Y.icon} ${Y.name}`,G.className="visible guard",Ve=performance.now()+1500,P=!0,R(!0)}else o==="+"||o==="="?ot(.8):(o==="-"||o==="_")&&ot(1.25)});const _e=new Map;let gt=0,wt=!1;e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("dblclick",()=>Ci()),e.addEventListener("pointerdown",i=>{if(_e.set(i.pointerId,{x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,btn:i.button}),e.setPointerCapture(i.pointerId),_e.size>=2)wt=!0,at=!1;else if(i.button===0&&ls()){at=!0;const o=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[h,w]=s.screenToGround(g,o,d,34);Si=h,Mi=w,s.updateCastTarget(h,w),P=!0;return}e.classList.add("dragging"),Oe&&(Oe=!1,tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{Fi=!1,s.setCursor(0,0,!1)}),e.addEventListener("pointermove",i=>{const o=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[h,w]=s.screenToGround(g,o,d,34);if(Si=h,Mi=w,Fi=!0,s.setCursor(0,0,!1),at){ls()?(s.updateCastTarget(h,w),P=!0):at=!1;return}const E=_e.get(i.pointerId);if(!E)return;const Y=i.clientX-E.x,K=i.clientY-E.y;if(E.x=i.clientX,E.y=i.clientY,_e.size===1&&!wt){const re=Math.hypot(i.clientX-E.startX,i.clientY-E.startY);if(E.btn===2||i.shiftKey){De=!1,Qe=!1,et=0;const Be=-Math.sin(g.yaw),ke=Math.cos(g.yaw),Xe=Math.cos(g.yaw),le=Math.sin(g.yaw),pe=g.orthoH*.0014;g.camX=Math.max(0,Math.min(s.tier.wx,g.camX-Y*Be*pe+K*Xe*pe)),g.camZ=Math.max(0,Math.min(s.tier.wz,g.camZ-Y*ke*pe+K*le*pe))}else he&&re>4&&!Le&&(Le=!0,tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),g.yaw=(g.yaw+Y*.0065+Math.PI*2)%(Math.PI*2),g.pitch=Math.max(.18,Math.min(1.42,g.pitch+K*.0055))}else if(_e.size===2){const re=Array.from(_e.values()),ze=Math.hypot(re[0].x-re[1].x,re[0].y-re[1].y);gt>0&&ot(gt/Math.max(10,ze)),gt=ze}});const ns=i=>{var d;if(at){at=!1,_e.delete(i.pointerId),_e.size<2&&(gt=0),_e.size===0&&(e.classList.remove("dragging"),wt=!1);return}const o=_e.get(i.pointerId);if(i.type==="pointerup"&&o&&o.btn===0&&!wt&&_e.size===1&&Math.hypot(i.clientX-o.startX,i.clientY-o.startY)<=5){const h=i.clientX/Math.max(1,window.innerWidth)*2-1,w=1-i.clientY/Math.max(1,window.innerHeight)*2,[E,Y]=s.screenToGround(g,h,w,34);if(i.shiftKey)s.addCrater(E,Y,22*(s.tier.wx/512),Ge),mt=E,ht=Y,be=0,P=!0,L();else{const K=((d=s.getBloodHud())==null?void 0:d.activeRole)===2?s.elementPreset.code:-1;s.startHeroAction(E,Y,!1,K),P=!0,R(!0)}}else if(i.type==="pointerup"&&o&&o.btn===2&&Math.hypot(i.clientX-o.startX,i.clientY-o.startY)<=5){const h=i.clientX/Math.max(1,window.innerWidth)*2-1,w=1-i.clientY/Math.max(1,window.innerHeight)*2,[E,Y]=s.screenToGround(g,h,w,34);s.startHeroAction(E,Y,!0,-1),P=!0,R(!0)}if(_e.delete(i.pointerId),_e.size<2&&(gt=0),_e.size===0&&(e.classList.remove("dragging"),wt=!1,Le&&he)){const h=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ae(h,.34)}};e.addEventListener("pointerup",ns),e.addEventListener("pointercancel",ns),e.addEventListener("wheel",i=>{i.preventDefault(),ot(Math.exp(Math.max(-120,Math.min(120,i.deltaY))*.0012))},{passive:!1}),window.addEventListener("resize",()=>{ft||s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>"gpu",hasWebGpu:()=>!0,getLoadMs:()=>Math.round(t.getElapsedMs()),getGpuStats:()=>s.lastStats,getGpuTiers:()=>s.availableTiers,setMode:i=>(i==="gpu"||bt(),!0),setTier:i=>{const o=s.setTierById(i);return o&&($e(),L()),o},setFx:i=>{s.setFxPreset(i),be=1.2,P=!0,L()},addCrater:(i,o,d)=>{const h=i??g.camX,w=o??g.camZ;s.addCrater(h,w,d??22*(s.tier.wx/512),Ge),mt=h,ht=w,be=0,P=!0,L()},clearCraters:()=>{s.clearCraters(),P=!0,R(!0),L()},setTod:i=>{s.setTod(i),L()},setWeather:i=>{s.setWeather(i),P=!0,L()},setMap:i=>{s.setMap(i),P=!0,L()},setTactics:i=>{s.setTactics(i),L()},setElement:i=>{s.setElementCode(i),L()},nextTurn:()=>{const i=s.nextTurn(Ge);return P=!0,L(),i},undo:()=>{const i=s.undo();return i&&(P=!0,L()),i},hasBloodWasm:()=>s.hasBloodWasm,getBloodHud:()=>s.getBloodHud(),getBloodUnits:()=>s.getBloodUnits(),selectHero:i=>{const o=s.selectHero(i);return o&&we(),o},getCameraState:()=>({x:g.camX,z:g.camZ,orthoH:g.orthoH,panning:De}),setBulletTime:i=>{const o=s.setBulletTime(i);return P=!0,R(!0),o},toggleBulletTime:()=>{const i=s.toggleBulletTime();return P=!0,R(!0),i},setCameraShake:i=>{Pe=i,i||(ge=0,xt=0),L()},getCameraShakeState:()=>({enabled:Pe,trauma:ge,lastMag:xt}),setStrategy:(i,o)=>s.setCommanderStrategy(i,o),setMoveInput:(i,o,d=0,h=0)=>s.setMoveInput(i,o,d,h),queueMoveEdge:i=>s.queueMoveEdge(i),startAction:(i,o,d=!1,h=-1)=>s.startHeroAction(i,o,d,h),castMagic:(i,o,d)=>s.castHeroMagic(i,o,d),updateCastTarget:(i,o)=>s.updateCastTarget(i,o),getMagicTargetWorld:()=>s.getActiveMagicTargetWorld(),rewindSand:()=>s.rewindSand(),setSandboxMode:i=>Bi(i),toggleDummy:()=>(it=s.toggleSandboxDummy(),it),setCharVisual:i=>(Object.assign(J,i),st="custom",rt(),s.setCharVisual(J),P=!0,s.getCharVisual()),applyCharPreset:i=>{const o=dt[i];return o&&(Object.assign(J,o.cfg),st=i,rt(),s.setCharVisual(J),P=!0),s.getCharVisual()},getCharVisual:()=>s.getCharVisual(),exportConfigJson:()=>rs(),setTuning:i=>{Object.assign(ee,i),Nt(),s.setHeroTuning(ee)},getTimelineMeta:()=>s.readTimelineMeta(),scrubTimeline:i=>{const o=s.scrubTimeline(i);return o>=0&&(fe.value=String(o),R(!0)),o},rewindToTimeline:i=>s.rewindToTimeline(i),setFastForward:i=>{s.setEnemyFastForward(i),R(!0)},moveUnit:(i,o)=>s.commandMoveToWorld(i,o),setTriGrid:i=>s.setTriGridEnabled(i),setTriGridLines:i=>s.setTriGridLines(i),setIsoSnap:i=>{if(he=i,i){const o=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ae(o,.01)}},setGpuOrthoH:i=>{g.orthoH=i,de=i},getTriInfo:()=>s.triRenderInfo,runBench:()=>Ii()},e.style.display="block",M.style.display="flex",q.style.display=r.sandboxParam?"none":"flex",j.style.display="flex",$e(),L(),R(!0),ts(),t.setProgress(96,"Rendering first voxel frame…",`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU HDR`,3),s.renderFrame(g,0,.016,mt,ht,15,1,!0,!0),Wt=1,P=!1,c.style.display="flex",a.style.display="flex",t.finish(`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU + Blood WASM`);let ds=performance.now();function us(i){if(ft||(requestAnimationFrame(us),Rt))return;const o=Math.min(.1,(i-ds)/1e3);ds=i,Ut=Ut*.9+o*1e3*.1;const d=(ae.has("d")||ae.has("arrowright")?1:0)-(ae.has("a")||ae.has("arrowleft")?1:0),h=(ae.has("s")||ae.has("arrowdown")?1:0)-(ae.has("w")||ae.has("arrowup")?1:0),w=s.tier,E=(ae.has("shift")?Zs:0)|(ae.has(" ")?qs:0)|(ae.has("c")||ae.has("control")?Ks:0)|(ae.has("f")||ki?er:0);if(d!==0||h!==0){const V=-Math.sin(g.yaw),te=Math.cos(g.yaw),Ce=Math.cos(g.yaw),xe=Math.sin(g.yaw);s.setMoveInput(d*V-h*Ce,d*te-h*xe,E,0)}else s.setMoveInput(0,0,E,0);if(Oe){Je=Math.min(1,Je+o/Math.max(.05,Ki));const V=1-Math.pow(1-Je,3);g.yaw=(ji+ui*V+Math.PI*2)%(Math.PI*2),g.pitch=_i+(Ke-_i)*V,Je>=1&&(g.yaw=Ht,g.pitch=Ke,Oe=!1,Le=!1,tt(!1))}{Ge+=o,be+=o;const V=4.2*(w.wx/512);be>V&&(be=0)}const Y=s.drainCameraImpulses();if(Pe&&Y.length>0)for(const V of Y)ge=Math.min(1,ge+V.trauma),Math.hypot(V.dirX,V.dirZ)>.05&&(Qi=V.dirX,es=V.dirZ),pt=0;let K=g;if(Pe&&ge>.005){pt+=o;const V=ge*ge*7.5*(w.wx/512);xt=V;const te=Math.cos(pt*38)*.65,Ce=Math.sin(pt*71.3+1.1)*.35,xe=Math.cos(pt*63.7+2.4)*.35,Ye=(Qi*te+Ce)*V,Se=(es*te+xe)*V;K={...g,camX:g.camX+Ye,camZ:g.camZ+Se},ge=Math.max(0,ge-o*2.9)}else xt=0;const re=15+be*78,ze=P||s.fxPreset.mode>0||s.weatherLabel!=="OFF";P=!1;const Be=Wt%30===0;if(s.renderFrame(K,Ge,o,mt,ht,re,1,ze,Be),ue&&Ue.length>1&&(zi+=o,zi>=.22)){zi-=.22;const V=(parseInt(fe.value,10)||0)+1;V>=Ue.length?ue=!1:(fe.value=String(V),s.scrubTimeline(V),P=!0)}const ke=s.getBloodHud();if(ke&&ke.activeSide===0&&!me&&ke.selectedIdx!==pi&&we(),De){if(Qe&&!me){const Se=s.getActiveHeroWorldPos();Se&&(Ot=Se[0],Dt=Se[1])}hi+=o;const V=Math.min(1,hi/Math.max(.05,Ji)),te=V*V*(3-2*V),Ce=1-Math.pow(1-V,3.6),xe=.25*te+.75*Ce;g.camX=fi+(Ot-fi)*xe,g.camZ=mi+(Dt-mi)*xe;const Ye=de+Math.sin(V*Math.PI)*et;g.orthoH+=(Ye-g.orthoH)*(1-Math.exp(-16*o)),V>=1&&(g.camX=Ot,g.camZ=Dt,De=!1,Qe=!1,et=0)}else if(g.orthoH+=(de-g.orthoH)*(1-Math.exp(-14*o)),s.isTimeFlowing&&!me&&(!ke||ke.activeSide===0)){const V=s.getActiveHeroWorldPos();if(V){const te=d!==0||h!==0,Ce=-Math.sin(g.yaw),xe=Math.cos(g.yaw),Ye=Math.cos(g.yaw),Se=Math.sin(g.yaw),Bt=10.5*(w.wx/512),kt=te?Math.hypot(d,h):1,Ee=te?(d*Ce-h*Ye)/kt*Bt:0,St=te?(d*xe-h*Se)/kt*Bt:0,lt=1-Math.exp(-(te?4.5:3.2)*o);xi+=(Ee-xi)*lt,vi+=(St-vi)*lt;const oe=1-Math.exp(-7.5*o);g.camX+=(V[0]+xi-g.camX)*oe,g.camZ+=(V[1]+vi-g.camZ)*oe}}Wt++,ts(),R();const Xe=Math.round(1e3/Math.max(.1,Ut));m.textContent=`${Xe} FPS`;const le=s.lastStats,pe=s.getResolution(),Xt=le.solidVoxels>0?`${(le.solidVoxels/1e6).toFixed(2)}M`:`${(le.totalCells*.2/1e6).toFixed(1)}M`,Gi=le.stampedVoxels>0?`${(le.stampedVoxels/1e6).toFixed(2)}M`:"—",yt=le.fxVoxels>0?`${(le.fxVoxels/1e3).toFixed(0)}k`:"—";Wt%30===1&&L();const D=s.getBloodHud(),Q=D?`🩸 SIMULTANEOUS ACTION-TIME BLOOD: R${D.round}  |  ${D.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(D.timeLeftMs/1e3).toFixed(1)}s/${(D.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(D.activeTurnStamMs/1e3).toFixed(1)}s/${(D.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${D.sandCharges}/${D.sandMax}
`:"",N=s.triRenderInfo,zt=N.active?`TRI-GRID 1x (${Math.round(N.cols*N.rows/1e3)}k tris vs ${Math.round(pe.w*pe.h/1e3)}k px)`:Le?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";_.textContent=`⚡ WEBGPU 6-PASS HDR + ${zt}  |  ${Xe} FPS (${Ut.toFixed(1)} ms)  |  ${pe.w}×${pe.h}
`+Q+`Volume: ${w.wx}×${w.wy}×${w.wz} (${(le.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Xt} vox  |  Knights+Str: ${Gi} vox  |  FX: ${yt}
VRAM: ${le.vramMiB} MiB (${le.activeBricks.toLocaleString()}/${le.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${he?"LOCKED":"FREE"}
WASD: Move (Real-Time)  |  [T] Bullet-Time (Move=0.24× Slow-Mo, Stop=Freeze)  |  Space: Jump/2×/Fly  |  Z: Roll
Click/J: Run-and-Slash  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic (Drag Target)  |  [1-3] Switch`+(Et?`
${Et}`:"")}requestAnimationFrame(us)}async function hr(){const s=Ri(),e=document.getElementById("gpu-canvas"),t=new URLSearchParams(window.location.search),r=t.get("scene"),c=t.get("mode"),n=t.get("tier"),a=t.get("fx"),_=t.get("sandbox")==="1",m=r!=="mega",v=m||c==="tri2d"||c==="3d"||c==="2d";s.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":_?"🧪 SANDBOX LAB · 1-KNIGHT TUNING":"⚔️ SKYBRIDGE BASTION · VOXEL SRPG");const f=async B=>{const M=document.getElementById("loading");M&&(M.classList.remove("fade-out"),M.style.display="flex");const x=Ri();x.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":"⚔️ SKYBRIDGE BASTION · WEBGL2 TRI-2D"),x.setProgress(8,"Loading WebGL2 Tri-2D engine…",B||Tt.lastInitError||"Fetching Three.js renderer",0);const{bootWebGLSession:C}=await hs(async()=>{const{bootWebGLSession:S}=await import("./webgl_session-CfEAs30z.js");return{bootWebGLSession:S}},__vite__mapDeps([0,1,2]),import.meta.url);await C(x,null)};if(v)s.setProgress(8,"Loading WebGL2 Tri-2D engine…","Fetching Three.js chunk",0);else{const B=await Tt.tryCreate(e,(M,x,C,S)=>{s.setProgress(M,x,C,S)});if(B){mr(B,e,s,{tierParam:n,fxParam:a,sandboxParam:_,onSwitchToWebGL:M=>{f(M).catch(x=>s.fail(String(x)))}});return}s.setProgress(10,"Switching to WebGL2 Tri-2D fallback…",Tt.lastInitError||"WebGPU unavailable",0)}const{bootWebGLSession:u}=await hs(async()=>{const{bootWebGLSession:B}=await import("./webgl_session-CfEAs30z.js");return{bootWebGLSession:B}},__vite__mapDeps([0,1,2]),import.meta.url);await u(s,null)}hr().catch(s=>{Ri().fail(String(s)),console.error(s)});export{Xs as C,vs as D,He as H,ps as I,Ys as M,Me as S,Tt as W,xs as a,Js as b,Qs as c,js as d,Zs as e,qs as f,Ks as g,er as h};
