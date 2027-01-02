const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl_session-C3ONEHCO.js","./shaders-Dloa3xct.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var zs=Object.defineProperty;var Bs=(s,e,t)=>e in s?zs(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>Bs(s,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";const Ss="modulepreload",ks=function(s,e){return new URL(s,e).href},es={},ts=function(e,t,a){let o=Promise.resolve();if(t&&t.length>0){let r=function(_){return Promise.all(_.map(u=>Promise.resolve(u).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};const f=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),v=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));o=r(t.map(_=>{if(_=ks(_,a),_ in es)return;es[_]=!0;const u=_.endsWith(".css"),z=u?'[rel="stylesheet"]':"";if(!!a)for(let M=f.length-1;M>=0;M--){const B=f[M];if(B.href===_&&(!u||B.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${z}`))return;const h=document.createElement("link");if(h.rel=u?"stylesheet":Ss,u||(h.as="script"),h.crossOrigin="",h.href=_,v&&h.setAttribute("nonce",v),document.head.appendChild(h),u)return new Promise((M,B)=>{h.addEventListener("load",M),h.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${_}`)))})}))}function n(r){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=r,window.dispatchEvent(f),!f.defaultPrevented)throw r}return o.then(r=>{for(const f of r||[])f.status==="rejected"&&n(f.reason);return e().catch(n)})},wi=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Le=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],ze=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],Ms={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},Fs=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","🌀 ROLL","🧗 MANTLE","🏊 SWIM"],Ps=1,Ts=2,Cs=4,Is=8,Gs=16,As=32,Ls=64,is=128,ss=256,as={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class Bi{constructor(e,t){l(this,"e");l(this,"handle");l(this,"overlayPtr");l(this,"terrainPtr");l(this,"unitsPtr");l(this,"hudPtr");l(this,"assetMetaPtr");l(this,"assetMetaLen",0);l(this,"instOutPtr");l(this,"sumOutPtr");l(this,"lightsOutPtr");l(this,"evOutPtr");l(this,"impactOutPtr");l(this,"tlMetaPtr");this.e=e,typeof e.__wasm_call_ctors=="function"&&e.__wasm_call_ctors(),this.handle=e.sim_create(t),this.overlayPtr=e.blood_alloc(256,16)>>>0,this.terrainPtr=e.blood_alloc(1024,16)>>>0,this.unitsPtr=e.blood_alloc(512*4,16)>>>0,this.hudPtr=e.blood_alloc(144,16)>>>0,this.assetMetaPtr=e.blood_alloc(320*4,16)>>>0,this.instOutPtr=e.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=e.blood_alloc(16,16)>>>0,this.lightsOutPtr=e.blood_alloc(512,16)>>>0,this.evOutPtr=e.blood_alloc(256,16)>>>0,this.impactOutPtr=e.blood_alloc(768,16)>>>0,this.tlMetaPtr=e.blood_alloc(640*4,16)>>>0}static async tryLoad(e,t=0){try{const a=await fetch(e);if(!a.ok)return null;const o=await a.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(o,{}),r=n.exports;return!r.sim_create||!r.blood_alloc||!r.sim_step?null:new Bi(r,t)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(e){const t=Math.min(80,e.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,t*4);for(let o=0;o<t;o++){const n=e[o];a[o*4+0]=n.voxelOffset>>>0,a[o*4+1]=n.voxelCount>>>0,a[o*4+2]=n.originX>>>0,a[o*4+3]=n.originZ>>>0}this.assetMetaLen=t*4}reset(e){this.e.sim_reset(this.handle,e)}step(e,t,a,o=0){return this.e.sim_step(this.handle,e,t,a,o|0)|0}selectHero(e){return this.e.sim_select_hero(this.handle,e|0)!==0}setStrategy(e,t){return this.e.sim_set_strategy(this.handle,e|0,t|0)!==0}startAction(e,t,a=-1,o=!1){return this.e.sim_start_action(this.handle,e,t,a|0,o?1:0)!==0}castMagic(e,t,a){return this.e.sim_cast_magic(this.handle,e|0,t,a)!==0}updateCastTarget(e,t){return this.e.sim_update_cast_target(this.handle,e,t)!==0}castBlast(e,t,a,o){const n=this.e.sim_cast_blast(this.handle,e,t,a,o|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(e,t=0){this.e.sim_set_sandbox(this.handle,e?1:0,t|0)}setSandboxRealtime(e){this.e.sim_set_sandbox_realtime(this.handle,e?1:0)}setBulletTime(e){return this.e.sim_set_bullet_time(this.handle,e?1:0)!==0}toggleBulletTime(){return this.e.sim_toggle_bullet_time(this.handle)!==0}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(e){this.e.sim_set_tuning(this.handle,e.moveSpeed,e.sprintMult,e.jumpForce,e.gravity,e.accelGround,e.dashSpeed,e.climbSpeed,e.windupScale)}readTimelineMeta(){const e=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,e*4),a=[];for(let o=0;o<e;o++){const n=o*4;a.push({idx:o,round:Math.round(t[n+0]),elapsedS:t[n+1],eventTag:Math.round(t[n+2]),selectedIdx:Math.round(t[n+3])})}return a}scrubTimeline(e){return this.e.sim_scrub_timeline(this.handle,e|0)|0}rewindToTimeline(e){return this.e.sim_rewind_to_timeline(this.handle,e|0)!==0}drainImpacts(){const e=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.impactOutPtr,e*8),a=[];for(let o=0;o<e;o++){const n=o*8;a.push({cx:t[n+0],cy:t[n+1],cz:t[n+2],dirX:t[n+3],dirZ:t[n+4],radius:t[n+5],elemCode:Math.round(t[n+6]),kind:Math.round(t[n+7])})}return a}packGpuInstances(e,t,a,o,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const r=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,e>>>0,t>>>0,a>>>0,o>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,f=this.e.memory.buffer,m=new Uint32Array(f,this.sumOutPtr,3);return{view:new Uint32Array(f,this.instOutPtr,r*8),count:r,maxVox:m[1]||128,totalVox:m[2]||0}}packGpuLights(e,t,a){const o=this.e.sim_pack_lights(e>>>0,t>>>0,a,this.lightsOutPtr,128)>>>0;return{view:new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128),count:o}}drainCollapses(){const e=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),a=[];for(let o=0;o<e;o++)a.push({cx:t[o*4],cz:t[o*4+1],radius:t[o*4+2],isTower:t[o*4+3]>.5});return a}drainBlasts(){const e=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),a=[];for(let o=0;o<e;o++)a.push({cx:t[o*4],cz:t[o*4+1],radius:t[o*4+2],elemCode:Math.round(t[o*4+3])});return a}readPackedGpuBuffer(e){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const t=this.e.memory.buffer,a=new Uint32Array(t,this.overlayPtr,64);e.set(a,0);const o=new Uint8Array(t,this.terrainPtr,1024);for(let n=0;n<256;n++)e[64+n]=(o[n*4+0]|o[n*4+1]<<8|o[n*4+2]<<16|o[n*4+3]<<24)>>>0}readUnits(){const e=this.e.sim_read_units(this.handle,this.unitsPtr,512),t=new Float32Array(this.e.memory.buffer,this.unitsPtr,e*16),a=[];for(let o=0;o<e;o++){const n=o*16,r=Math.round(t[n+14]),f=r>=100;a.push({posX:t[n+0],posZ:t[n+1],facingAngle:t[n+2],team:Math.round(t[n+3]),role:Math.round(t[n+4]),chp:Math.round(t[n+5]),mhp:Math.round(t[n+6]),alive:t[n+7]>.5,castRem:t[n+8],castTotal:t[n+9],castElem:Math.round(t[n+10]),maxHp:Math.round(t[n+11]),turnStamLeft:t[n+12],turnStamMax:t[n+13],isSubunit:f,commanderIdx:f?r-100:-1,cmdRating:f?0:r,strategy:Math.round(t[n+15])})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,34);const e=new Int32Array(this.e.memory.buffer,this.hudPtr,34);return{round:e[0],timeLeftMs:e[1],timeMaxMs:e[2],sandCharges:e[3],sandMax:e[4],selectedIdx:e[5],aliveHeroes:e[6],aliveEnemies:e[7],timeFlowing:e[8]!==0,activeCastRemMs:e[9],collapsedMask:e[10]>>>0,checkpointCount:e[11],activeProjectiles:e[12],activeEnemyCasts:e[13],activeCastTotalMs:e[14],activeRole:e[15],activeMoveState:e[16],activeStamina:e[17],activeAltY:e[18],activeSide:e[19],activeTurnStamMs:e[20],activeTurnStamMaxMs:e[21],activeGuardState:e[22],lastCombatEvent:e[23],combatEventSeq:e[24],parryCount:e[25],evadeCount:e[26],guardBlockCount:e[27],sandboxMode:e[28]!==0,timelineLen:e[29],replayFrameIdx:e[30],activeCastKind:e[31],bulletTime:e[32]!==0,hitstopMs:e[33]}}}const rs=[{id:"512",label:"512×256×512 (67M · Mobile)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×192×768 (113M · Fine 1.5×)",wx:768,wy:192,wz:768,vramMiB:108},{id:"1024",label:"1024×256×1024 (268M · Ultra 2×)",wx:1024,wy:256,wz:1024,vramMiB:256}],yi=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],xt=["Day","Dusk","Night","Dawn"],vt=["OFF","Rain","Snow","Embers"],bt=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function Us(s){try{const e=await fetch(s);if(!e.ok)return null;let t;if(s.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const T=new DecompressionStream("gzip");t=await new Response(e.body.pipeThrough(T)).arrayBuffer()}else t=await e.arrayBuffer();const a=new DataView(t),o=new Uint8Array(t);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const n=a.getUint32(8,!0),r=a.getUint32(12,!0),f=a.getUint32(16,!0),m=a.getUint32(20,!0),v=a.getUint32(24,!0),_=a.getUint32(28,!0);let u=32;const z=n*16,S=o.slice(u,u+z);u+=z;const h=[];for(let T=0;T<r;T++)h.push({voxelOffset:a.getUint32(u,!0),voxelCount:a.getUint32(u+4,!0),width:a.getUint32(u+8,!0),height:a.getUint32(u+12,!0),depth:a.getUint32(u+16,!0),originX:a.getUint32(u+20,!0),originY:a.getUint32(u+24,!0),originZ:a.getUint32(u+28,!0)}),u+=32;const M=f*4,B=o.slice(u,u+M);u+=M;const b=m*8,w=o.slice(u,u+b);u+=b;const U=[];for(let T=0;T<v;T++)U.push({frameCount:a.getUint32(u,!0),fps:a.getUint32(u+4,!0)}),u+=8;const k=v*_*12*16,D=o.slice(u,u+k);return{paletteBytes:S,assets:h,staticVoxelBytes:B,rigVoxelBytes:w,rigVoxelCount:m,clips:U,clipFrameBytes:D}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const Rs=`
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
`,Es=`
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

  var water_ripple = 0.0;
  if (fx_on && fx_mode != 4) {
    water_ripple = sin(xz.x * 0.18 + t * 4.5) * 0.7 + ring_band * 2.5 * spell_amp;
  }
  var water_top = terrain_top;
  if (water_d > 0.30) {
    water_top = clamp(terrain_top + i32(round((water_d + water_ripple) * scale_y)), terrain_top, wy_i - 10);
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
            mat = select(11u, 12u, y == water_top - 1 && ((water_d < 0.75 && fine > 0.62) || fine > 0.90));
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
`,Ws=`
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

fn rot_x(v: vec3<f32>, a: f32) -> vec3<f32> {
  let c = cos(a);
  let s = sin(a);
  return vec3<f32>(v.x, v.y * c - v.z * s, v.y * s + v.z * c);
}

fn rot_y(v: vec3<f32>, a: f32) -> vec3<f32> {
  let c = cos(a);
  let s = sin(a);
  return vec3<f32>(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
}

fn rot_z(v: vec3<f32>, a: f32) -> vec3<f32> {
  let c = cos(a);
  let s = sin(a);
  return vec3<f32>(v.x * c - v.y * s, v.x * s + v.y * c, v.z);
}

fn rot_xyz(v: vec3<f32>, piv: vec3<f32>, ang: vec3<f32>) -> vec3<f32> {
  var d = v - piv;
  if (abs(ang.x) > 0.0005) { d = rot_x(d, ang.x); }
  if (abs(ang.y) > 0.0005) { d = rot_y(d, ang.y); }
  if (abs(ang.z) > 0.0005) { d = rot_z(d, ang.z); }
  return d + piv;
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
  let n_craters = clamp(i32(su.brick_dim.w), 0, 32);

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

  // ─── PATH B: Full 12-Bone Hierarchical 3D Articulated Voxel Hero Rig (kind == 1) ───
  // Local space: +Y = UP (0..44), +Z = FORWARD (visor, toes, blade), +X = LEFT, -X = RIGHT
  let rw = rig_voxels[inst.voxel_offset + vid];
  // Keep clip_frames binding active in layout:auto
  let cf_keep = f32(clip_frames[0u].w) * 0.0;
  var pos = vec3<f32>(
    f32(i32(rw.x & 0xFFu) - 128),
    f32(i32((rw.x >> 8u) & 0xFFu)) + cf_keep,
    f32(i32((rw.x >> 16u) & 0xFFu) - 128)
  );
  let part_id = (rw.x >> 24u) & 0xFFu;

  let ang_rad = f32(inst.rot_and_scale & 0xFFFu) * (6.28318530718 / 4096.0);
  let scale_code = (inst.rot_and_scale >> 12u) & 0xFu;
  let phase = f32((inst.rot_and_scale >> 16u) & 0xFFu) / 255.0;
  let param = f32((inst.rot_and_scale >> 24u) & 0xFFu) / 255.0;

  let team = inst.anim_packed & 0xFFu;
  let anim_id = (inst.anim_packed >> 8u) & 0xFFu;
  let role = (inst.anim_packed >> 16u) & 0xFFu;

  var mat = rw.y & 0xFFu;
  if (team == 1u) { mat = (rw.y >> 8u) & 0xFFu; }
  else if (team >= 2u) { mat = (rw.y >> 16u) & 0xFFu; }

  // 12-Bone Procedural Pose Parameters (0=IDLE, 1=WALK, 2=SPRINT, 3=JUMP, 4=CLIMB, 5=FLY,
  // 6=CRAWL, 7=SLIDE, 8=GUARD, 9=ROLL, 10=MANTLE, 11=SWIM, 12=SLASH, 13=SLAM, 14=CAST)
  var root_off = vec3<f32>(0.0, 0.0, 0.0);
  var root_pitch = 0.0;
  var torso_ang = vec3<f32>(0.0, 0.0, 0.0);
  var head_ang = vec3<f32>(0.0, 0.0, 0.0);
  var cape_ang = vec3<f32>(0.12, 0.0, 0.0);
  var arm_r_ang = vec3<f32>(0.32, 0.0, -0.14);
  var el_r_ang  = vec3<f32>(0.30, 0.0, 0.0);
  var arm_l_ang = vec3<f32>(-0.22, 0.0, 0.14);
  var el_l_ang  = vec3<f32>(-0.32, 0.0, 0.0);
  var hip_l_ang = vec3<f32>(0.0, 0.0, 0.0);
  var knee_l_rx = 0.06;
  var hip_r_ang = vec3<f32>(0.0, 0.0, 0.0);
  var knee_r_rx = 0.06;

  let cyc = phase * 6.28318530718;
  let sc = sin(cyc);
  let cc = cos(cyc);

  if (anim_id == 0u) {
    // CALM READY IDLE (gentle breathing, sword resting calmly down at side — NO constant swinging!)
    root_off.y = sc * 0.45;
    torso_ang.x = 0.04 + sc * 0.025;
    head_ang.y = sin(cyc * 0.5) * 0.08;
    cape_ang.x = 0.06 + sc * 0.04;
    arm_r_ang = vec3<f32>(0.42 + sc * 0.03, -0.10, -0.16);
    el_r_ang  = vec3<f32>(0.24, 0.0, 0.0);
    arm_l_ang = vec3<f32>(-0.24, 0.08, 0.12);
    el_l_ang  = vec3<f32>(-0.42, 0.0, 0.0);
    hip_l_ang = vec3<f32>(-0.08, 0.0, 0.04);
    knee_l_rx = 0.10;
    hip_r_ang = vec3<f32>(0.08, 0.0, -0.04);
    knee_r_rx = 0.10;
  } else if (anim_id == 1u) {
    // ATHLETIC WALK
    root_off.y = abs(sc) * 1.4 - 0.6;
    torso_ang = vec3<f32>(0.12, 0.15 * sc, 0.0);
    head_ang.x = -0.10;
    cape_ang.x = 0.14 + abs(sc) * 0.08;
    hip_l_ang.x = -0.62 * sc;
    knee_l_rx = max(0.0, 0.78 * sc) + 0.12;
    hip_r_ang.x = 0.62 * sc;
    knee_r_rx = max(0.0, -0.78 * sc) + 0.12;
    arm_l_ang = vec3<f32>(0.36 * sc - 0.30, 0.10, 0.12);
    el_l_ang.x = -0.52;
    arm_r_ang = vec3<f32>(-0.45 * sc + 0.25, -0.08, -0.16);
    el_r_ang.x = -0.15;
  } else if (anim_id == 2u) {
    // DYNAMIC SPRINT (forward lean, high knee drive, sword swept back, cape streaming!)
    root_pitch = 0.26;
    root_off.y = abs(sc) * 2.2 - 1.4;
    torso_ang = vec3<f32>(0.18, 0.24 * sc, 0.0);
    head_ang.x = -0.34;
    cape_ang.x = 0.36 + sin(cyc * 2.0) * 0.10;
    hip_l_ang.x = -0.96 * sc;
    knee_l_rx = max(0.0, 1.25 * sc) + 0.22;
    hip_r_ang.x = 0.96 * sc;
    knee_r_rx = max(0.0, -1.25 * sc) + 0.22;
    arm_l_ang = vec3<f32>(-0.68 + 0.32 * sc, -0.18, 0.10);
    el_l_ang.x = -0.85;
    arm_r_ang = vec3<f32>(0.68 - 0.28 * sc, -0.18, -0.24);
    el_r_ang.x = -0.28;
  } else if (anim_id == 3u) {
    // JUMP / APEX / FALL (driven by vel_y encoded in param!)
    let vy = (param - 0.5) * 2.0;
    let rise = clamp(vy * 2.0, 0.0, 1.0);
    let fall = clamp(-vy * 2.0, 0.0, 1.0);
    torso_ang.x = 0.16 * rise + 0.08 * fall;
    head_ang.x = -0.14;
    cape_ang.x = 0.18 * rise + 0.48 * fall + 0.10;
    hip_l_ang.x = -0.98 * rise - 0.52 * fall - 0.25;
    knee_l_rx = 1.25 * rise + 0.78 * fall + 0.25;
    hip_r_ang.x = 0.30 * rise - 0.36 * fall;
    knee_r_rx = 0.42 * rise + 0.68 * fall + 0.15;
    arm_l_ang = vec3<f32>(-0.78 * rise - 0.45 * fall, 0.0, 0.24 + 0.38 * fall);
    el_l_ang.x = -0.62;
    arm_r_ang = vec3<f32>(-0.85 * rise - 0.35 * fall, 0.0, -0.24 - 0.38 * fall);
    el_r_ang.x = -0.45;
  } else if (anim_id == 4u) {
    // WALL CLIMBING (alternating hand-over-hand reaching & opposite knee drive!)
    root_off.z = -3.0;
    torso_ang = vec3<f32>(0.10, -0.14 * sc, 0.0);
    head_ang.x = -0.48;
    cape_ang.x = 0.08;
    arm_l_ang = vec3<f32>(-2.15 + 0.68 * sc, 0.0, 0.18);
    el_l_ang.x = -0.48 - 0.35 * sc;
    arm_r_ang = vec3<f32>(-2.15 - 0.68 * sc, 0.0, -0.18);
    el_r_ang.x = -0.48 + 0.35 * sc;
    hip_l_ang.x = -0.78 - 0.48 * sc;
    knee_l_rx = 1.15 + 0.42 * sc;
    hip_r_ang.x = -0.78 + 0.48 * sc;
    knee_r_rx = 1.15 - 0.42 * sc;
  } else if (anim_id == 5u) {
    // ARCANE FLIGHT (heroic soaring hover!)
    root_pitch = 0.36;
    root_off.y = 2.0 + sc * 1.4;
    head_ang.x = -0.32;
    cape_ang.x = 0.46 + sc * 0.10;
    hip_l_ang.x = 0.34; knee_l_rx = 0.48;
    hip_r_ang.x = 0.16; knee_r_rx = 0.24;
    arm_l_ang = vec3<f32>(-0.36, 0.0, 0.56 + 0.12 * sc);
    el_l_ang.x = -0.42;
    arm_r_ang = vec3<f32>(-0.36, 0.0, -0.56 - 0.12 * sc);
    el_r_ang.x = -0.32;
  } else if (anim_id == 6u) {
    // STEALTH CRAWL / CROUCH
    let mv = clamp(param * 1.4, 0.0, 1.0);
    root_off.y = -6.8;
    torso_ang.x = 0.58;
    head_ang.x = -0.48;
    cape_ang.x = 0.42;
    hip_l_ang.x = -1.18 - 0.36 * sc * mv;
    knee_l_rx = 1.58 + 0.24 * sc * mv;
    hip_r_ang.x = -1.18 + 0.36 * sc * mv;
    knee_r_rx = 1.58 - 0.24 * sc * mv;
    arm_l_ang = vec3<f32>(-0.78, -0.25, 0.10);
    el_l_ang.x = -0.78;
    arm_r_ang = vec3<f32>(-0.20, 0.0, -0.22);
    el_r_ang.x = -0.55;
  } else if (anim_id == 7u) {
    // POWER SLIDE (low leaned-back baseball/knight slide, lead leg forward, shield braced!)
    root_off.y = -7.2;
    root_pitch = -0.74;
    head_ang.x = 0.56;
    cape_ang.x = 0.22;
    hip_l_ang.x = -0.52; knee_l_rx = 0.14;
    hip_r_ang.x = -0.20; knee_r_rx = 1.78;
    arm_l_ang = vec3<f32>(-0.98, -0.35, 0.12);
    el_l_ang.x = -0.58;
    arm_r_ang = vec3<f32>(0.52, -0.25, -0.45);
    el_r_ang.x = -0.22;
  } else if (anim_id == 8u) {
    // AEGIS GUARD / PARRY STANCE (kite shield held high squarely in front!)
    root_off.y = -2.4;
    torso_ang = vec3<f32>(0.18, -0.38, 0.0);
    head_ang = vec3<f32>(-0.14, 0.34, 0.0);
    cape_ang.x = 0.24;
    hip_l_ang.x = -0.46; knee_l_rx = 0.62;
    hip_r_ang.x = 0.34;  knee_r_rx = 0.44;
    arm_l_ang = vec3<f32>(-1.26, -0.62, 0.08);
    el_l_ang.x = -0.78;
    arm_r_ang = vec3<f32>(0.24, -0.36, -0.22);
    el_r_ang.x = -0.96;
  } else if (anim_id == 9u) {
    // COMBAT DODGE ROLL (full 360-degree tucked forward somersault!)
    let tuck = sin(phase * 3.14159265);
    root_pitch = phase * 6.28318530718;
    root_off.y = -3.6 * tuck;
    torso_ang.x = 0.62 * tuck;
    head_ang.x = 0.40 * tuck;
    cape_ang.x = 0.18;
    hip_l_ang.x = -1.48 * tuck; knee_l_rx = 2.08 * tuck;
    hip_r_ang.x = -1.48 * tuck; knee_r_rx = 2.08 * tuck;
    arm_l_ang = vec3<f32>(-1.12 * tuck, -0.25 * tuck, 0.12);
    el_l_ang.x = -1.12 * tuck;
    arm_r_ang = vec3<f32>(-0.88 * tuck, 0.25 * tuck, -0.12);
    el_r_ang.x = -1.16 * tuck;
  } else if (anim_id == 10u) {
    // GETTING UP A LEDGE / LEDGE MANTLE (2-phase pull-up & knee vault over lip!)
    if (phase < 0.50) {
      let u = phase / 0.50;
      root_off.y = -5.5 * (1.0 - u);
      torso_ang.x = 0.34 + 0.34 * u;
      head_ang.x = -0.42;
      arm_l_ang = vec3<f32>(-2.35 + 1.15 * u, 0.0, 0.18);
      el_l_ang.x = -0.55 * (1.0 - u * 0.4);
      arm_r_ang = vec3<f32>(-2.35 + 1.15 * u, 0.0, -0.18);
      el_r_ang.x = -0.55 * (1.0 - u * 0.4);
      hip_l_ang.x = -1.42 * u; knee_l_rx = 1.72 * u;
      hip_r_ang.x = 0.25 * (1.0 - u); knee_r_rx = 0.55;
      cape_ang.x = 0.55;
    } else {
      let u = (phase - 0.50) / 0.50;
      let inv = 1.0 - u;
      torso_ang.x = 0.68 * inv;
      head_ang.x = -0.42 * inv;
      arm_l_ang = vec3<f32>(-1.20 * inv, 0.0, 0.14);
      el_l_ang.x = -0.35 * inv;
      arm_r_ang = vec3<f32>(-1.20 * inv + 0.35 * u, 0.0, -0.14);
      el_r_ang.x = -0.35 * inv;
      hip_l_ang.x = -1.42 * inv; knee_l_rx = 1.72 * inv;
      hip_r_ang.x = -0.35 * inv; knee_r_rx = 0.45 * inv;
      cape_ang.x = 0.55 * inv + 0.18;
    }
  } else if (anim_id == 11u) {
    // SWIMMING (blends Upright Treading Water -> Horizontal Freestyle Arm Strokes & Flutter Kicks!)
    let sw = clamp(param * 1.40, 0.0, 1.0);
    root_pitch = 1.24 * sw;
    root_off.y = -4.5 + 3.8 * sw + sc * 0.9;
    head_ang.x = -0.96 * sw;
    torso_ang.y = 0.24 * sc * sw;
    cape_ang.x = 0.18;
    arm_l_ang = vec3<f32>(
      (-1.68 + 1.22 * sc) * sw + (-0.62 + 0.38 * sc) * (1.0 - sw),
      0.0,
      0.48 * (1.0 - sw) + 0.28 * max(0.0, cc) * sw
    );
    el_l_ang.x = -0.45 - 0.35 * max(0.0, -sc) * sw;
    arm_r_ang = vec3<f32>(
      (-1.68 - 1.22 * sc) * sw + (-0.62 - 0.38 * sc) * (1.0 - sw),
      0.0,
      -0.48 * (1.0 - sw) - 0.28 * max(0.0, -cc) * sw
    );
    el_r_ang.x = -0.45 - 0.35 * max(0.0, sc) * sw;
    hip_l_ang.x = 0.38 * sc;  knee_l_rx = 0.42 + 0.40 * max(0.0, -sc);
    hip_r_ang.x = -0.38 * sc; knee_r_rx = 0.42 + 0.40 * max(0.0, sc);
  } else if (anim_id == 12u) {
    // ATTACKING: PRIMARY SWORD CLEAVE (0..0.55 Wind-Up -> 0.55..0.82 Lightning Slash -> 0.82..1.0 Recover!)
    if (phase < 0.55) {
      let u = phase / 0.55;
      torso_ang = vec3<f32>(-0.08 * u, -0.84 * u, 0.0);
      head_ang.y = 0.62 * u;
      arm_r_ang = vec3<f32>(-1.72 * u, -0.78 * u, -0.48 * u);
      el_r_ang.x = -0.68 * u;
      arm_l_ang = vec3<f32>(-0.82 * u - 0.22, -0.35 * u, 0.16);
      el_l_ang.x = -0.78;
      hip_l_ang.x = -0.28 * u; knee_l_rx = 0.35 * u;
      hip_r_ang.x = 0.32 * u;  knee_r_rx = 0.32 * u;
      cape_ang.x = 0.16 * u + 0.08;
    } else if (phase < 0.82) {
      let raw = (phase - 0.55) / 0.27;
      let u = 1.0 - (1.0 - raw) * (1.0 - raw);
      torso_ang = vec3<f32>(0.24 * u, -0.84 + 1.88 * u, 0.0);
      head_ang.y = 0.62 - 1.35 * u;
      arm_r_ang = vec3<f32>(-1.72 + 1.68 * u, -0.78 + 2.15 * u, -0.48 + 0.95 * u);
      el_r_ang.x = -0.68 + 0.58 * u;
      arm_l_ang = vec3<f32>(-1.04 + 0.85 * u, -0.35 + 0.65 * u, 0.34);
      el_l_ang.x = -0.62;
      hip_l_ang.x = -0.28 - 0.38 * u; knee_l_rx = 0.35 + 0.35 * u;
      hip_r_ang.x = 0.32 + 0.22 * u;  knee_r_rx = 0.32;
      cape_ang.x = 0.20 + 0.18 * u;
    } else {
      let inv = 1.0 - (phase - 0.82) / 0.18;
      torso_ang = vec3<f32>(0.24 * inv, 1.04 * inv, 0.0);
      head_ang.y = -0.73 * inv;
      arm_r_ang = vec3<f32>(-0.04 * inv + 0.42 * (1.0 - inv), 1.37 * inv, 0.47 * inv - 0.16 * (1.0 - inv));
      el_r_ang.x = -0.10 * inv + 0.24 * (1.0 - inv);
      arm_l_ang = vec3<f32>(-0.19 * inv - 0.24 * (1.0 - inv), 0.30 * inv, 0.20);
      el_l_ang.x = -0.52;
      hip_l_ang.x = -0.66 * inv; knee_l_rx = 0.70 * inv;
      hip_r_ang.x = 0.54 * inv;  knee_r_rx = 0.32 * inv;
      cape_ang.x = 0.32 * inv + 0.06;
    }
    // Upper/Lower-Body Masked RUN-AND-SLASH: smoothly blend running leg stride when moving while slashing!
    let run_w = clamp(param * 1.25, 0.0, 1.0);
    if (run_w > 0.04) {
      let rph = f32((inst.anim_packed >> 26u) & 0x3Fu) * (6.28318530718 / 64.0);
      let rs = sin(rph);
      let rc = cos(rph);
      let r_hip_l = 0.76 * rs;
      let r_knee_l = max(0.0, -rc) * 1.02 + 0.14;
      let r_hip_r = -0.76 * rs;
      let r_knee_r = max(0.0, rc) * 1.02 + 0.14;
      hip_l_ang.x = mix(hip_l_ang.x, r_hip_l, run_w);
      knee_l_rx = mix(knee_l_rx, r_knee_l, run_w);
      hip_r_ang.x = mix(hip_r_ang.x, r_hip_r, run_w);
      knee_r_rx = mix(knee_r_rx, r_knee_r, run_w);
      torso_ang.x = torso_ang.x + 0.18 * run_w;
      root_off.y = root_off.y + abs(rs) * 1.35 * run_w;
      cape_ang.x = max(cape_ang.x, 0.38 * run_w + 0.10 * rc);
    }
  } else if (anim_id == 13u) {
    // SPECIAL SEISMIC OVERHEAD SLAM!
    if (phase < 0.55) {
      let u = phase / 0.55;
      root_off.y = 3.5 * u;
      torso_ang.x = -0.26 * u;
      arm_r_ang = vec3<f32>(-2.55 * u, 0.0, -0.14);
      el_r_ang.x = -0.42 * u;
      arm_l_ang = vec3<f32>(-2.05 * u, -0.35 * u, 0.14);
      el_l_ang.x = -0.52 * u;
      hip_l_ang.x = -0.48 * u; knee_l_rx = 0.65 * u;
      cape_ang.x = 0.55 * u + 0.18;
    } else if (phase < 0.82) {
      let u = (phase - 0.55) / 0.27;
      root_off.y = 3.5 * (1.0 - u) - 3.0 * u;
      torso_ang.x = -0.26 + 0.88 * u;
      arm_r_ang = vec3<f32>(-2.55 + 2.85 * u, 0.0, -0.14);
      el_r_ang.x = -0.42 + 0.35 * u;
      arm_l_ang = vec3<f32>(-2.05 + 1.45 * u, -0.35, 0.14);
      hip_l_ang.x = -0.62; knee_l_rx = 0.82;
      hip_r_ang.x = 0.38;  knee_r_rx = 0.55;
      cape_ang.x = 1.05 * u + 0.35;
    } else {
      let inv = 1.0 - (phase - 0.82) / 0.18;
      root_off.y = -3.0 * inv;
      torso_ang.x = 0.62 * inv;
      arm_r_ang = vec3<f32>(0.30 * inv + 0.42 * (1.0 - inv), 0.0, -0.14);
      hip_l_ang.x = -0.62 * inv; knee_l_rx = 0.82 * inv;
      cape_ang.x = 1.20 * inv + 0.14;
    }
    let run_w = clamp(param * 1.15, 0.0, 1.0);
    if (run_w > 0.04) {
      let rph = f32((inst.anim_packed >> 26u) & 0x3Fu) * (6.28318530718 / 64.0);
      let rs = sin(rph);
      let rc = cos(rph);
      hip_l_ang.x = mix(hip_l_ang.x, 0.72 * rs, run_w);
      knee_l_rx = mix(knee_l_rx, max(0.0, -rc) * 0.98 + 0.14, run_w);
      hip_r_ang.x = mix(hip_r_ang.x, -0.72 * rs, run_w);
      knee_r_rx = mix(knee_r_rx, max(0.0, rc) * 0.98 + 0.14, run_w);
    }
  } else {
    // SPELL CHANNELING / BOW DRAW (anim_id == 14)
    let pulse = sin(phase * 18.8495);
    if (role == 1u) {
      // Archer Bow Draw: left arm extended straight forward, right hand drawing bowstring!
      torso_ang = vec3<f32>(0.06, -0.52, 0.0);
      head_ang.y = 0.48;
      arm_l_ang = vec3<f32>(-1.48, 0.42, 0.08);
      el_l_ang.x = -0.12;
      arm_r_ang = vec3<f32>(-1.35, -0.55, -0.38);
      el_r_ang.x = -1.45;
      hip_l_ang.x = -0.32; knee_l_rx = 0.38;
      hip_r_ang.x = 0.28;  knee_r_rx = 0.30;
      cape_ang.x = 0.32 + pulse * 0.08;
    } else {
      // Big Magic Invocation: weapon/staff raised skyward + billowing cape!
      torso_ang.x = -0.14;
      head_ang.x = -0.18;
      arm_r_ang = vec3<f32>(-2.45 + pulse * 0.06, 0.0, -0.22);
      el_r_ang.x = -0.24;
      arm_l_ang = vec3<f32>(-1.55, 0.15, 0.34);
      el_l_ang.x = -0.45;
      hip_l_ang.x = -0.24; knee_l_rx = 0.30;
      hip_r_ang.x = 0.24;  knee_r_rx = 0.30;
      cape_ang.x = 0.85 + pulse * 0.22;
    }
  }

  // Apply True Hierarchical 2-Bone Forward Kinematics per Bone!
  if (part_id == 5u) {
    pos = rot_xyz(pos, vec3<f32>(-8.0, 23.0, 0.0), el_r_ang);
    pos = rot_xyz(pos, vec3<f32>(-7.0, 30.0, 0.0), arm_r_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 4u) {
    pos = rot_xyz(pos, vec3<f32>(-7.0, 30.0, 0.0), arm_r_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 7u) {
    pos = rot_xyz(pos, vec3<f32>(8.0, 23.0, 0.0), el_l_ang);
    pos = rot_xyz(pos, vec3<f32>(7.0, 30.0, 0.0), arm_l_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 6u) {
    pos = rot_xyz(pos, vec3<f32>(7.0, 30.0, 0.0), arm_l_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 2u) {
    pos = rot_xyz(pos, vec3<f32>(0.0, 32.0, 0.0), head_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 3u) {
    pos = rot_xyz(pos, vec3<f32>(0.0, 31.0, -3.0), cape_ang);
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 1u) {
    pos = rot_xyz(pos, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
  } else if (part_id == 9u) {
    pos = rot_xyz(pos, vec3<f32>(3.2, 10.0, 0.0), vec3<f32>(knee_l_rx, 0.0, 0.0));
    pos = rot_xyz(pos, vec3<f32>(3.2, 18.0, 0.0), hip_l_ang);
  } else if (part_id == 8u) {
    pos = rot_xyz(pos, vec3<f32>(3.2, 18.0, 0.0), hip_l_ang);
  } else if (part_id == 11u) {
    pos = rot_xyz(pos, vec3<f32>(-3.2, 10.0, 0.0), vec3<f32>(knee_r_rx, 0.0, 0.0));
    pos = rot_xyz(pos, vec3<f32>(-3.2, 18.0, 0.0), hip_r_ang);
  } else if (part_id == 10u) {
    pos = rot_xyz(pos, vec3<f32>(-3.2, 18.0, 0.0), hip_r_ang);
  }

  // Apply Root Pitch (Roll somersault / Swimming prone / Slide lean / Sprint lean) & Offset
  if (abs(root_pitch) > 0.0005) {
    pos = rot_xyz(pos, vec3<f32>(0.0, 18.0, 0.0), vec3<f32>(root_pitch, 0.0, 0.0));
  }
  pos = pos + root_off;

  // Uniform Real-World Scale across all Tiers (512->26v, 768->37v, 1024->49v tall; Sub-Units 0.78x!)
  let scale_r = f32(su.counts.z) / 512.0;
  let u_scale = scale_r * 0.56 * select(1.0f, 0.78f, scale_code == 1u);
  let sp = pos * u_scale;

  // Continuous 360-Degree World Facing Rotation: local +Z (visor/chest/toes/blade) -> (cos(ang), sin(ang))!
  let fx = cos(ang_rad);
  let fz = sin(ang_rad);
  let wx_f = f32(inst.pos_x) + sp.x * fz + sp.z * fx;
  let wy_f = f32(base_y) + sp.y;
  let wz_f = f32(inst.pos_z) - sp.x * fx + sp.z * fz;

  let wx = i32(round(wx_f));
  let wy = i32(round(wy_f));
  let wz = i32(round(wz_f));
  write_voxel_atomic(wx, wy, wz, mat);

  // Zero-pinhole sub-voxel fill on diagonal bone/facing rotations (100% solid silhouettes on Roll/Slide/Slash/Swim!)
  if (u_scale >= 0.72) {
    let dx_f = wx_f - f32(wx);
    let dy_f = wy_f - f32(wy);
    let dz_f = wz_f - f32(wz);
    let sx = select(-1i, 1i, dx_f > 0.0);
    let sy = select(-1i, 1i, dy_f > 0.0);
    let sz = select(-1i, 1i, dz_f > 0.0);
    if (abs(dx_f) > 0.21) { write_voxel_atomic(wx + sx, wy, wz, mat); }
    if (abs(dz_f) > 0.21) { write_voxel_atomic(wx, wy, wz + sz, mat); }
    if (abs(dy_f) > 0.24) { write_voxel_atomic(wx, wy + sy, wz, mat); }
  }
}
`,Hs=`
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
`,Ds=`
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

@group(0) @binding(0) var<storage, read> voxels: array<u32>;
@group(0) @binding(1) var<storage, read> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read> palette: array<vec4<f32>, 256>;
@group(0) @binding(3) var<storage, read> lights: array<PointLight, 16>;
@group(0) @binding(4) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(5) var<storage, read> tactical_masks: array<u32, 320>;
@group(0) @binding(6) var hdr_image: texture_storage_2d<rgba16float, write>;
@group(0) @binding(7) var<uniform> u: FrameUniforms;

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

  if (hit.mat != 0u) {
    let pal_entry = palette[hit.mat];
    let speck = fract(sin(dot(vec3<f32>(hit.cell), vec3<f32>(12.9898, 78.233, 37.719))) * 43758.5453);
    let speck_amp = select(0.11f, 0.04f, hit.mat >= 64u);
    let albedo = srgb_to_lin(pal_entry.rgb) * (1.0 - speck_amp * 0.5 + speck * speck_amp);
    let emissive = pal_entry.w;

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
      let ndl = max(dot(n, sun_dir), 0.0);

      var shadow = 1.0;
      if (ndl > 0.01) {
        if (trace_shadow(wp + n * 0.55, sun_dir, 150.0, 128)) { shadow = select(0.30f, 0.20f, tod == 2); }
      }

      let ao = voxel_ao(hit.cell, hit.normal);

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

      let ambient = mix(amb_lo, amb_hi, n.y * 0.5 + 0.5);
      let sun_col = sun_rgb * ndl * shadow;
      hdr_color = albedo * (ambient + sun_col + dyn_light * light_boost + bounce_gi) * ao
                + albedo * (spell_glow * 0.75 + vec3<f32>(emissive * 1.35));
      if (emissive > 0.25) { bloom_mask = emissive * 0.8; }

      // Real-Time Raymarched Water Reflections
      if (hit.mat == 11u && hit.normal.y > 0) {
        let t = u.fx_params.x;
        let ripple = sin(wp.x * 0.35 + t * 3.8) * cos(wp.z * 0.35 - t * 3.2) * 0.055;
        let wn = normalize(vec3<f32>(ripple, 1.0, -ripple * 0.8));
        let rdir = normalize(reflect(rd, wn));
        let rhit = trace_world(wp + vec3<f32>(0.0, 0.8, 0.0), rdir, 140.0, 96);
        var refl = sky * 1.35;
        if (rhit.mat != 0u) {
          let rpal = palette[rhit.mat];
          let rlin = srgb_to_lin(rpal.rgb);
          let rndl = max(dot(vec3<f32>(rhit.normal), sun_dir), 0.22);
          refl = select(rlin * (amb_hi + sun_rgb * rndl), rlin * rpal.w * 2.2, rpal.w > 0.5);
        }
        let fresnel = clamp(0.30 + 0.42 * pow(clamp(1.0 - dot(-rd, wn), 0.0, 1.0), 3.0), 0.24, 0.72);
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
}
`,Os=`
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

@group(0) @binding(0) var tri_hdr: texture_2d<f32>;
@group(0) @binding(1) var hdr_out: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> u: FrameUniforms;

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

  var tri_row = ri;
  var edge_dist = 1.0;
  if (par == 0) {
    if (fv > fu) {
      tri_row = ri + 1;
      edge_dist = min(fu, (fv - fu) * 0.70710678);
    } else {
      tri_row = ri;
      edge_dist = min(1.0 - fu, (fu - fv) * 0.70710678);
    }
  } else {
    if (fv < 1.0 - fu) {
      tri_row = ri;
      edge_dist = min(fu, (1.0 - fu - fv) * 0.70710678);
    } else {
      tri_row = ri + 1;
      edge_dist = min(1.0 - fu, (fu + fv - 1.0) * 0.70710678);
    }
  }

  let tw = i32(round(u.tri_params1.z));
  let th = i32(round(u.tri_params1.w));
  let tx = clamp(ci - i32(round(u.tri_params1.x)), 0, max(0, tw - 1));
  let ty = clamp(tri_row - i32(round(u.tri_params1.y)), 0, max(0, th - 1));
  var val = textureLoad(tri_hdr, vec2<i32>(tx, ty), 0);

  let tac_flags = i32(round(u.env_params.w));
  if ((tac_flags & 4) != 0) {
    let line = 1.0 - smoothstep(0.015, 0.075, edge_dist);
    val = vec4<f32>(mix(val.rgb, val.rgb * 0.35 + vec3<f32>(0.05, 0.14, 0.26), line * 0.65), val.a);
  }
  textureStore(hdr_out, px, val);
}
`,$s=`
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
`,Ns=`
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
`,Vs=`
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
`,Xs=`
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
`;function os(s,e,t,a){return(s&3|(e&255)<<8|(t&255)<<16|(a&255)<<24)>>>0}function Ys(s,e,t){return(s&255|(e&255)<<8|(t&255)<<16)>>>0}const he=class he{constructor(e,t,a,o,n,r,f,m,v,_,u,z,S,h,M,B,b,w){l(this,"canvas");l(this,"adapterName");l(this,"maxStorageMiB");l(this,"availableTiers");l(this,"hasRealAssets");l(this,"hasBloodWasm");l(this,"onFatalError",null);l(this,"fatalTriggered",!1);l(this,"surfaceErrCount",0);l(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);l(this,"device");l(this,"bloodSim");l(this,"context");l(this,"canvasFormat");l(this,"fxPipe");l(this,"fluidPipe");l(this,"stampPipe");l(this,"particlesPipe");l(this,"renderPipe");l(this,"triResolvePipe");l(this,"bloomHPipe");l(this,"bloomVPipe");l(this,"postPipe");l(this,"blitPipe");l(this,"sampler");l(this,"pack");l(this,"uniformBuf");l(this,"fluidSeedUniformBuf");l(this,"fluidBlastUniformBuf");l(this,"fluidStepUniformBuf");l(this,"stampUniformBuf");l(this,"particleHarvestUniformBuf");l(this,"particleStepUniformBuf");l(this,"bloomDimsBuf");l(this,"postUniformBuf");l(this,"statsBuf");l(this,"statsReadBuf");l(this,"paletteBuf");l(this,"staticVoxBuf");l(this,"rigVoxBuf");l(this,"clipFramesBuf");l(this,"instancesBuf");l(this,"lightsBuf");l(this,"cratersBuf");l(this,"particlesBuf");l(this,"tacticalMasksBuf");l(this,"statsZero",new Uint32Array(4));l(this,"statsPending",!1);l(this,"voxelBuf");l(this,"brickBuf");l(this,"heightBuf");l(this,"fluidABuf");l(this,"fluidBBuf");l(this,"hdrTex");l(this,"triHdrTex");l(this,"bloomATex");l(this,"bloomBTex");l(this,"outTex");l(this,"triTexW",0);l(this,"triTexH",0);l(this,"fxBindGroupA");l(this,"fxBindGroupB");l(this,"fluidSeedBG");l(this,"fluidBlastBG_AB");l(this,"fluidBlastBG_BA");l(this,"fluidStepBG_AB");l(this,"fluidStepBG_BA");l(this,"stampBindGroup");l(this,"particlesHarvestBindGroup");l(this,"particlesStepBindGroup");l(this,"renderBindGroup");l(this,"renderTriBindGroup");l(this,"triResolveBindGroup");l(this,"bloomHBindGroup");l(this,"bloomVBindGroup");l(this,"postBindGroup");l(this,"blitBindGroup");l(this,"texW",0);l(this,"texH",0);l(this,"halfW",0);l(this,"halfH",0);l(this,"tierIdx",0);l(this,"fxPresetIdx",4);l(this,"todIdx",0);l(this,"weatherIdx",0);l(this,"mapIdx",0);l(this,"tacticalOn",!0);l(this,"triGridEnabled",!0);l(this,"triGridLines",!1);l(this,"lastTriActive",!1);l(this,"lastTriCols",0);l(this,"lastTriRows",0);l(this,"uniformF32",new Float32Array(104));l(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));l(this,"fluidSeedF32",new Float32Array(12));l(this,"fluidBlastF32",new Float32Array(12));l(this,"fluidStepF32",new Float32Array(12));l(this,"stampUniformU32",new Uint32Array(8));l(this,"particleHarvestF32",new Float32Array(24));l(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));l(this,"particleStepF32",new Float32Array(24));l(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));l(this,"bloomDimsF32",new Float32Array(4));l(this,"postUniformF32",new Float32Array(4));l(this,"instancesBufCpu",new Int32Array(384*8));l(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));l(this,"lightsBufCpu",new Float32Array(128));l(this,"cratersBufCpu",new Float32Array(128));l(this,"tacticalMasksCpu",new Uint32Array(320));l(this,"elemIdx",0);l(this,"hoverPreviewDmg",0);l(this,"craters",[]);l(this,"craterSnapshots",[]);l(this,"pendingBolts",[]);l(this,"nextAmbientBoltS",0);l(this,"craterRing",0);l(this,"collapsedMask",0);l(this,"cursorX",256);l(this,"cursorZ",256);l(this,"cursorActive",!1);l(this,"pendingBurstX",256);l(this,"pendingBurstZ",256);l(this,"pendingBurstRad",24);l(this,"pendingBurstPhase",-1);l(this,"pendingBurstDirX",0);l(this,"pendingBurstDirZ",0);l(this,"pendingBurstDirStr",0);l(this,"pendingBurstKind",4);l(this,"pendingBurstSlots",3072);l(this,"activeShockwaves",[]);l(this,"pendingShakeImpulses",[]);l(this,"burstRingIdx",0);l(this,"fluidFlip",0);l(this,"fluidNeedsSeed",!0);l(this,"pendingFluidBlast",!1);l(this,"pendingFluidBlastElem",0);l(this,"fluidActiveFrames",90);l(this,"tacUnits",[]);l(this,"selectedUnitIdx",0);l(this,"movePath",[]);l(this,"pathStep",0);l(this,"moveInputX",0);l(this,"moveInputZ",0);l(this,"moveFlagsHeld",0);l(this,"moveFlagsEdge",0);l(this,"battleTimeS",0);l(this,"lastTimeFlowing",!1);l(this,"enemyFastForward",!1);l(this,"rewindFlash",0);l(this,"activeLightCount",8);l(this,"forceWorldSyncFrames",4);l(this,"lastStampedVox",0);l(this,"f32Scratch",new Float32Array(1));l(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));l(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=t,this.context=a,this.canvasFormat=o,this.adapterName=n,this.maxStorageMiB=r,this.pack=b,this.bloodSim=w,this.hasRealAssets=b!==null,this.hasBloodWasm=w!==null,this.availableTiers=rs.filter(T=>T.vramMiB<=r),this.availableTiers.length===0&&(this.availableTiers=[rs[0]]),this.fxPipe=f,this.fluidPipe=m,this.stampPipe=v,this.particlesPipe=_,this.renderPipe=u,this.triResolvePipe=z,this.bloomHPipe=S,this.bloomVPipe=h,this.postPipe=M,this.blitPipe=B,this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=t.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=t.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=t.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const U=(T,C)=>{const G=T&&T.byteLength>0?T.byteLength:C,V=t.createBuffer({size:G,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return T&&T.byteLength>0&&t.queue.writeBuffer(V,0,T.buffer,T.byteOffset,T.byteLength),V};this.paletteBuf=U(b?b.paletteBytes:null,4096),this.staticVoxBuf=U(b?b.staticVoxelBytes:null,64),this.rigVoxBuf=U(b?b.rigVoxelBytes:null,64),this.clipFramesBuf=U(b?b.clipFrameBytes:null,64),this.instancesBuf=t.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=t.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=t.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&b&&this.bloodSim.uploadAssetMeta(b.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight);const D=!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&this.availableTiers.length>=2?1:0;this.setTier(D)}static async tryCreate(e,t){if(he.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return he.lastInitError="WebGPU unavailable in this browser",null;let a=null;try{t==null||t(8,"Loading Blood WASM & sculpted voxel rigs…","srpg_sim.wasm (126 KB) + srpg_pack.bin.gz (28 KB)",0);let o=0;const n=W=>{o++,t==null||t(8+o*6,"Loading engine runtime…",`${W} ready (${o}/3)`,0)},[r,f,m]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}).then(W=>(n("GPU adapter"),W)),Us("./srpg_pack.bin.gz").then(W=>(n("12-bone rigs"),W)),Bi.tryLoad("./srpg_sim.wasm",0).then(W=>(n("Blood WASM"),W))]);if(!r)return he.lastInitError="No WebGPU adapter available",null;const v=64*1024*1024;if(r.limits.maxStorageBufferBindingSize<v||r.limits.maxBufferSize<v||r.limits.maxStorageBuffersPerShaderStage<8)return he.lastInitError=`Adapter limits too small (storage=${Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${r.limits.maxStorageBuffersPerShaderStage})`,null;t==null||t(28,"Opening WebGPU device…","Requesting high-performance GPU queue",1);const _=Math.min(r.limits.maxStorageBufferBindingSize,256*1024*1024),u=Math.min(r.limits.maxBufferSize,256*1024*1024);a=await r.requestDevice({requiredLimits:{maxStorageBufferBindingSize:_,maxBufferSize:u}});const z=e.getContext("webgpu");if(!z)return he.lastInitError="Failed to acquire WebGPU canvas context",a.destroy(),null;const S=navigator.gpu.getPreferredCanvasFormat();z.configure({device:a,format:S,alphaMode:"premultiplied"});const h=r.info,M=(h==null?void 0:h.description)||(h==null?void 0:h.device)||(h==null?void 0:h.vendor)||"WebGPU Hardware",B=Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024)),b=a,w=async(W,re)=>{const oe=b.createShaderModule({label:W,code:re});if(typeof oe.getCompilationInfo=="function"){const $e=(await oe.getCompilationInfo()).messages.filter(at=>at.type==="error");if($e.length>0){const at=$e.map(Ne=>`${Ne.type}@L${Ne.lineNum}:${Ne.linePos} ${Ne.message}`).join(" | ");throw new Error(`[${W}] ${at}`)}}return oe};let U=0;const k=10,D=W=>{U++,t==null||t(30+Math.round(U/k*52),`Compiling WebGPU shaders (${U}/${k})…`,W,1)},T=async(W,re)=>{try{const oe=await w(W,re),Fe=await b.createComputePipelineAsync({label:W,layout:"auto",compute:{module:oe,entryPoint:"main"}});return D(W),Fe}catch(oe){const Fe=oe instanceof Error?oe.message:String(oe);throw new Error(Fe.startsWith(`[${W}]`)?Fe:`[${W}] ${Fe}`)}},C=async()=>{try{const W=await w("blit",Xs),re=await b.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fs",targets:[{format:S}]},primitive:{topology:"triangle-list"}});return D("blit"),re}catch(W){const re=W instanceof Error?W.message:String(W);throw new Error(re.startsWith("[blit]")?re:`[blit] ${re}`)}};t==null||t(30,"Compiling WebGPU shaders (0/10)…","Parallel pipeline compilation",1);const[G,V,p,F,R,K,J,q,A,X]=await Promise.all([T("world_fx",Es),T("fluid_sim",Rs),T("stamp_units",Ws),T("particles_sim",Hs),T("voxel_render",Ds),T("tri_resolve",Os),T("bloom_h",$s),T("bloom_v",Ns),T("post_composite",Vs),C()]);t==null||t(86,"Allocating VRAM voxel world…","Uploading 12-bone rigs & seeding Skybridge Bastion",2),b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory");const E=new he(e,b,z,S,M,B,G,V,p,F,R,K,J,q,A,X,f,m),te=await b.popErrorScope(),Be=await b.popErrorScope();if(te||Be){const W=(Be||te).message;return he.lastInitError=W,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",W),b.destroy(),null}return b.addEventListener("uncapturederror",W=>{var oe;const re=((oe=W.error)==null?void 0:oe.message)||"Uncaptured WebGPU error";E.triggerFatal(`WebGPU error: ${re}`)}),b.lost.then(W=>{W.reason!=="destroyed"&&E.triggerFatal(`WebGPU device lost: ${W.message||W.reason}`)}),E}catch(o){const n=o instanceof Error?o.message:String(o);if(he.lastInitError=n,console.warn("[webgpu] Init failed, falling back to WebGL2:",o),a)try{a.destroy()}catch{}return null}}triggerFatal(e){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",e),this.onFatalError&&this.onFatalError(e))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(e){this.triggerFatal(`Context configure failed: ${e}`)}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],t=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,o]of e)this.tacUnits.push({team:0,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,o]of t)this.tacUnits.push({team:1,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,t){if(e<1||t<1||e>=31||t>=31)return 99;const a=this.tier.wx/512,o=(e*16+8)*a,n=(t*16+8)*a;for(const r of this.craters){const f=o-r.cx,m=n-r.cz,v=f*f+m*m;if(v<(r.radius*.58)**2)return 99;if(v<(r.radius*1.08)**2)return 2}if(this.mapIdx===0){const r=e*16+8-256,f=t*16+8-256,m=r*r+f*f,v=Math.abs(r)<18||Math.abs(f)<18;if(m>14884&&m<21904&&!v||Math.abs(r)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const e=this.bloodSim.readHud();for(this.collapsedMask=e.collapsedMask,this.lastTimeFlowing=e.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<e.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(e=>({...e})))}pushVisualCrater(e,t,a,o,n){const r={cx:e,cz:t,radius:a,bornTimeS:Math.max(.01,o),isLightning:n===2};if(this.craters.length<32?this.craters.push(r):this.craters[this.craterRing%32]=r,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=t,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),n===2&&a>=18){const f=this.tier.wx/512,m=[.09,.19,.3,.42];for(let v=0;v<m.length;v++){const _=v*1.57+(e+t)*.037,u=(24+v*10)*f,z=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(_)*u)),S=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(_)*u));this.pendingBolts.push({cx:z,cz:S,radius:(8+v%2*1.5)*f,fireAtS:this.battleTimeS+m[v]})}}}spawnShockwave(e,t,a,o,n){const r=this.tier.wx/512;let f=22*r,m=210*r,v=0,_=1.05;o===0?(f=(n===2?26:19)*r,m=195*r,v=n===2?1:0,_=n===2?1.35:.95):o===1?(f=24*r,m=225*r,v=0,_=1.05):o===2?(f=18*r,m=215*r,v=n===3?3:0,_=.92):o===3?(f=46*r,m=260*r,v=0,_=1.25):(f=112*r,m=340*r,v=n===1?2:n===3?3:0,_=1.55),this.activeShockwaves.push({cx:e,cy:t,cz:a,maxRad:f,ageS:0,speed:m,colorCode:v,strength:_}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(e){if(!this.bloodSim)return;const t=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const r of a)this.pushVisualCrater(r.cx*t,r.cz*t,r.radius*t,e,0),this.spawnShockwave(r.cx*t,36,r.cz*t,4,0),this.pendingShakeImpulses.push({trauma:.78,dirX:0,dirZ:1});const o=this.bloodSim.drainBlasts();for(const r of o)this.pushVisualCrater(r.cx*t,r.cz*t,r.radius*t,e,r.elemCode);const n=this.bloodSim.drainImpacts();for(const r of n){this.spawnShockwave(r.cx*t,r.cy,r.cz*t,r.kind,r.elemCode);const f=Math.hypot(r.dirX,r.dirZ),m=f>.05?r.dirX/f:0,v=f>.05?r.dirZ/f:0,_=r.kind>=4?.85:r.kind===3?.56:r.kind===0?r.elemCode===2?.48:.24:r.kind===1?.3:.2;this.pendingShakeImpulses.push({trauma:_,dirX:m,dirZ:v}),this.pendingBurstX=r.cx*t,this.pendingBurstZ=r.cz*t,this.pendingBurstRad=Math.max(7,r.radius*t*(r.kind>=4?1:.65)),this.pendingBurstDirX=m,this.pendingBurstDirZ=v,this.pendingBurstDirStr=f>.05?r.kind===1?.78:r.kind===2?.85:.45:0,this.pendingBurstKind=r.kind,this.pendingBurstSlots=r.kind===0?128:r.kind===1?288:r.kind===2?384:r.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(e,t,a=0,o=0){this.moveInputX=e,this.moveInputZ=t,this.moveFlagsHeld=a,this.moveFlagsEdge|=o}queueMoveEdge(e){this.moveFlagsEdge|=e,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(e){if(!this.bloodSim)return!1;const t=this.bloodSim.selectHero(e);return t&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),t}setCommanderStrategy(e,t){if(!this.bloodSim)return!1;const a=this.bloodSim.setStrategy(e,t);return a&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),a}cycleCommanderStrategy(e){var n;if(!this.bloodSim)return 0;const o=((((n=this.bloodSim.readUnits()[e])==null?void 0:n.strategy)??0)+1)%ze.length;return this.setCommanderStrategy(e,o),o}cycleHero(e=1){var n;if(!this.bloodSim)return 0;const t=this.bloodSim.readUnits(),a=this.bloodSim.readHud().selectedIdx,o=Le.length;for(let r=1;r<=o;r++){const f=((a+e*r)%o+o)%o;if((n=t[f])!=null&&n.alive&&this.selectHero(f))return f}return a}startHeroAction(e,t,a=!1,o=-1){if(!this.bloodSim)return!1;const n=this.tier.wx/512,r=Le.length;if(!a){const m=this.bloodSim.readHud();if(m.activeSide===0&&m.activeCastRemMs<=0){const v=this.bloodSim.readUnits();for(let _=0;_<Math.min(r,v.length);_++){const u=v[_];if(!u.alive||_===m.selectedIdx)continue;if(Math.hypot(u.posX*n-e,u.posZ*n-t)<=14*n)return this.selectHero(_)}}}const f=this.bloodSim.startAction(e/n,t/n,o,a);return f&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),f}castHeroMagic(e,t,a){if(!this.bloodSim)return!1;const o=this.tier.wx/512,n=this.bloodSim.castMagic(e,t/o,a/o);return n&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),n}updateCastTarget(e,t){if(!this.bloodSim)return!1;const a=this.tier.wx/512,o=this.bloodSim.updateCastTarget(e/a,t/a);return o&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),o}getActiveMagicTargetWorld(){if(!this.bloodSim)return null;const e=this.tier.wx/512,t=new DataView(this.tacticalMasksCpu.buffer,this.tacticalMasksCpu.byteOffset,256);for(let a=1;a<=6;a++){const o=a*16;if(t.getFloat32(o+12,!0)>.01)return[t.getFloat32(o+0,!0)*e,t.getFloat32(o+4,!0)*e]}return null}setSandboxMode(e){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(e,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(e){this.bloodSim&&(this.bloodSim.setSandboxRealtime(e),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm())}setBulletTime(e){if(!this.bloodSim)return!1;const t=this.bloodSim.setBulletTime(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}toggleBulletTime(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleBulletTime();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),e}drainCameraImpulses(){if(this.pendingShakeImpulses.length===0)return[];const e=this.pendingShakeImpulses;return this.pendingShakeImpulses=[],e}toggleSandboxDummy(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),e}setHeroTuning(e){this.bloodSim&&this.bloodSim.setTuning(e)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(e){if(!this.bloodSim)return-1;const t=this.bloodSim.scrubTimeline(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}rewindToTimeline(e){return!this.bloodSim||!this.bloodSim.rewindToTimeline(e)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const e=this.bloodSim.readHud(),a=this.bloodSim.readUnits()[e.selectedIdx];if(!a)return null;const o=this.tier.wx/512;return[a.posX*o,a.posZ*o]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(e){this.enemyFastForward=e}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(e,t){return this.startHeroAction(e,t,!1,-1)}stepTacticalUnits(e){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-e*1.9)),!this.bloodSim)return!1;const t=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const o=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let n=!1;for(let r=0;r<o;r++){const f=this.bloodSim.step(e,this.moveInputX,this.moveInputZ,r===0?t:this.moveFlagsHeld);if((f&1)!==0&&(n=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,e))),(f&2)!==0)break}return this.lastTimeFlowing=n,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),n}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return yi[this.fxPresetIdx]}get todLabel(){return xt[this.todIdx]}get weatherLabel(){return vt[this.weatherIdx]}get mapLabel(){return bt[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(e){this.triGridEnabled=e}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(e){this.triGridLines=e}get elementPreset(){return wi[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%wi.length,this.elementPreset}setElementCode(e){const t=wi.findIndex(a=>a.code===e);t>=0&&(this.elemIdx=t)}nextTurn(e=0){if(!this.bloodSim)return 1;const t=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const t=this.craterSnapshots.pop();this.craters=t.map(a=>({...a}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(t=>({...t})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%yi.length,this.fxPreset}setFxPreset(e){const t=yi.findIndex(a=>a.id===e);t>=0&&(this.fxPresetIdx=t)}cycleTod(){return this.todIdx=(this.todIdx+1)%xt.length,this.todLabel}setTod(e){this.todIdx=(e%xt.length+xt.length)%xt.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%vt.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%vt.length+vt.length)%vt.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%bt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%bt.length+bt.length)%bt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const t=this.availableTiers.findIndex(a=>a.id===e);return t<0?!1:(this.setTier(t),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const t=this.tier,a=t.wx>>>3,o=t.wy>>>3,n=t.wz>>>3,r=a*o*n,f=r*512,m=(r+a*n)*4,v=t.wx*t.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:v,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:r,totalCells:t.wx*t.wy*t.wz,vramMiB:Math.round((f+m+v+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,t,a,o=34){const n=Math.cos(e.pitch),r=Math.sin(e.pitch),f=Math.cos(e.yaw),m=Math.sin(e.yaw),v=n*f,_=-r,u=n*m,z=-m,S=f,h=-S*_,M=S*v-z*u,B=z*_,b=this.texW/Math.max(1,this.texH),w=e.orthoH*.5,U=this.tier.wx*1.05,k=e.camX-v*U+z*(t*w*b)+h*(a*w),D=e.camY-_*U+M*(a*w),T=e.camZ-u*U+S*(t*w*b)+B*(a*w),C=_<-.01?(o-D)/_:U;return[Math.max(8,Math.min(this.tier.wx-8,k+v*C)),Math.max(8,Math.min(this.tier.wz-8,T+u*C))]}setCursor(e,t,a){this.cursorX=e,this.cursorZ=t,this.cursorActive=a,this.hoverPreviewDmg=0}addCrater(e,t,a,o,n){this.pushCraterSnapshot();const r=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(e,t,a,o,r);const f=this.tier.wx/512;if(r===2){const m=[.09,.19,.3,.42,.55];for(let v=0;v<m.length;v++){const _=v*1.2566+(e+t)*.037+Math.sin(o+v)*.4,u=(28+v*12)*f,z=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(_)*u)),S=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(_)*u));this.pendingBolts.push({cx:z,cz:S,radius:(8+v%3*1.4)*f,fireAtS:o+m[v]})}}if(this.bloodSim){this.bloodSim.castBlast(e/f,t/f,a/f,r),this.drainBloodEvents(o),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*f-e,m.posZ*f-t)<=a*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,t){const a=this.isMobileDevice?1:1.5,o=Math.min(window.devicePixelRatio||1,a),n=Math.max(64,Math.floor(e*o)),r=Math.max(64,Math.floor(t*o));if(n===this.texW&&r===this.texH)return;this.texW=n,this.texH=r,this.halfW=Math.max(32,n>>>1),this.halfH=Math.max(32,r>>>1),this.canvas.width=n,this.canvas.height=r,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const f=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[n,r,1],format:"rgba16float",usage:f}),!this.triHdrTex){const m=this.isMobileDevice?512:1024;this.triTexW=m,this.triTexH=m,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:f})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.outTex=this.device.createTexture({size:[n,r,1],format:"rgba8unorm",usage:f}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),t=this.bloomATex.createView(),a=this.bloomBTex.createView(),o=this.outTex.createView(),n=m=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:m}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=n(this.fluidABuf),this.fxBindGroupB=n(this.fluidBBuf);const r=(m,v,_)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:m}},{binding:2,resource:{buffer:v}},{binding:3,resource:{buffer:_}}]});this.fluidSeedBG=r(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=r(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=r(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=r(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=r(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:e},{binding:7,resource:{buffer:this.uniformBuf}}]});const f=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:f},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:e},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:t},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:a},{binding:2,resource:o},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:o},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,t=Math.min(32,this.craters.length);for(let a=0;a<t;a++){const o=this.craters[a];e[a*4+0]=o.cx,e[a*4+1]=o.cz,e[a*4+2]=o.radius,e[a*4+3]=o.isLightning?-Math.max(.01,o.bornTimeS):o.bornTimeS}t>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,t*16)}buildAndUploadInstances(e){const t=this.pack;if(!t)return{count:0,maxVox:0};const a=this.tier,o=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const k=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,o,e);return this.lastStampedVox=k.totalVox,this.lastStats.stampedVoxels=k.totalVox,k.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,k.view.buffer,k.view.byteOffset,k.view.byteLength),this.stampUniformU32[0]=k.count,this.stampUniformU32[1]=k.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:k.count,maxVox:k.maxVox}}const n=a.wx>>>1,r=a.wz>>>1,f=a.wx/512,m=a.wy>=256?1:2,v=this.instancesBufCpu,_=this.instancesBufU32;let u=0,z=128,S=0;const h=(k,D,T,C,G,V,p,F)=>{if(u>=384)return;const R=u*8;v[R+0]=k|0,v[R+1]=D|0,v[R+2]=T|0,_[R+3]=C>>>0,_[R+4]=G>>>0,_[R+5]=V>>>0,_[R+6]=p>>>0,_[R+7]=F>>>0,p>z&&(z=p),S+=p,u++},M=(k,D,T,C,G,V,p,F)=>{const R=15+k%3*16+D%16;if(R>=t.assets.length)return;const K=t.assets[R];h(Math.round(C),G,Math.round(V),os(p,F,0,0),1,K.voxelOffset,K.voxelCount,Ys(T,0,0))},B=(k,D,T,C,G)=>{if(k>=t.assets.length)return;const V=t.assets[k],p=G>1?128|G:1;h(Math.round(D*f),0,Math.round(T*f),os(C,p,V.originX,V.originZ),2,V.voxelOffset,V.voxelCount,0)},b=Math.floor(e*10);M(1,b,2,n,0,r,2,m),M(0,b+4,0,n-38*f,0,r-32*f,2,m),M(0,b+8,0,n+38*f,0,r-32*f,2,m),M(2,b+2,1,n-32*f,0,r+38*f,1,m),M(2,b+10,1,n+32*f,0,r+38*f,3,m),t.assets.length>=14&&(B(6,256,360,0,3),B(6,256,152,2,3),B(7,152,256,1,3),B(7,360,256,3,3),B(5,188,362,0,2),B(5,324,362,0,2),B(5,188,150,2,2),B(5,324,150,2,2),B(11,206,306,0,3),B(11,306,306,0,3),B(11,206,206,0,3),B(11,306,206,0,3),B(12,178,322,0,2),B(12,334,322,0,2),B(12,178,190,0,2),B(12,334,190,0,2),B(9,112,384,0,2),B(9,400,384,1,2),B(9,112,128,2,2),B(9,400,128,3,2),B(13,148,330,0,2),B(13,364,330,0,2));for(let k=0;k<this.tacUnits.length;k++){const D=this.tacUnits[k];if(D.hp<=0)continue;const T=D.clipId>=2?12:7.5,C=Math.floor(e*T+k*1.7)%16,G=k===this.selectedUnitIdx?2:D.team;M(k%3,C,G,D.posX*f,0,D.posZ*f,D.rot4,2)}const w=Math.min(40,Math.floor(o/3)),U=o-w;for(let k=0;k<o;k++){const D=k<w,G=(D?k:k-w)/(D?w:U)*Math.PI*2,V=D?(76+k%2*14)*f:(190+k%3*18)*f,p=n+Math.cos(G)*V,F=r+Math.sin(G)*V,R=k%7===0?2:k%2===0?0:1,J=Math.floor(e*(D?11:8)+k*1.3)%16;M(k%3,J,R,p,0,F,k%4,2)}return this.lastStampedVox=S,this.lastStats.stampedVoxels=S,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,u*32),this.stampUniformU32[0]=u,this.stampUniformU32[1]=z,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:u,maxVox:z}}buildAndUploadLights(e){const t=this.tier;if(this.bloodSim){const{view:_,count:u}=this.bloodSim.packGpuLights(t.wx,t.wz,e);this.activeLightCount=Math.min(16,u),this.device.queue.writeBuffer(this.lightsBuf,0,_.buffer,_.byteOffset,_.byteLength);return}this.activeLightCount=16;const a=t.wx*.5,o=t.wz*.5,n=t.wx/512,r=this.lightsBufCpu;let f=0;const m=(_,u,z,S,h,M,B,b)=>{const w=f*8;r[w+0]=_,r[w+1]=u,r[w+2]=z,r[w+3]=S,r[w+4]=h,r[w+5]=M,r[w+6]=B,r[w+7]=b,f++};m(a,130,o,145*n,1,.78,.25,1.55),m(a-36*n,95,o-36*n,95*n,.15,.92,1,1.35),m(a+36*n,95,o-36*n,95*n,.15,.92,1,1.35);const v=1.35+Math.sin(e*9)*.18;m(178*n,58,322*n,95*n,1,.44,.1,v),m(334*n,58,322*n,95*n,1,.44,.1,v),m(178*n,58,190*n,95*n,1,.44,.1,v),m(334*n,58,190*n,95*n,1,.44,.1,v);for(let _=0;_<9;_++){const u=e*(.65+_%3*.22)+_*.69813,z=(78+_%3*48)*n,S=a+Math.cos(u)*z,h=o+Math.sin(u)*z,M=64+Math.sin(e*2.5+_)*20,B=_%3===0?[.18,.92,1]:_%3===1?[.95,.25,1]:[1,.68,.15];m(S,M,h,85*n,B[0],B[1],B[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(e,t){const a=Math.min(2048,Math.max(256,Math.ceil(e/64)*64)),o=Math.min(2048,Math.max(256,Math.ceil(t/64)*64));a<=this.triTexW&&o<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,o),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(e,t){if(!(t!==void 0?t:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const o=Math.atan(Math.SQRT1_2),n=(e.yaw-Math.PI*.25)/(Math.PI*.5),r=Math.abs(n-Math.round(n));if(!(Math.abs(e.pitch-o)<.002&&r<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const m=Math.cos(e.pitch),v=Math.sin(e.pitch),_=Math.cos(e.yaw),u=Math.sin(e.yaw),z=-u,S=_,h=v*_,M=m,B=v*u,b=this.texW/Math.max(1,this.texH),w=e.orthoH*.5,U=w*b,k=Math.SQRT2,D=Math.sqrt(6),T=(e.camX*z+e.camZ*S)*k,C=(e.camX*h+e.camY*M+e.camZ*B)*D,G=U*k,V=w*D,p=Math.floor(T-G)-2,F=Math.ceil(T+G)+2,R=Math.floor(C-V)-2,K=Math.ceil(C+V)+2,J=Math.max(4,F-p),q=Math.max(4,K-R),A=this.texW*this.texH;return{active:J<=2048&&q<=2048&&J*q<A*.9,uCenter:T,vCenter:C,uHalf:G,vHalf:V,c0:p,r0:R,cols:J,rows:q}}writeUniforms(e,t,a,o,n,r,f,m,v){const _=this.tier,u=this.uniformF32,z=this.uniformU32,S=m!==void 0?m:this.fxPreset.mode,h=this.computeTriLattice(e,v);h.active&&this.ensureTriTexSize(h.cols,h.rows),this.lastTriActive=h.active,this.lastTriCols=h.cols,this.lastTriRows=h.rows,u[0]=e.camX,u[1]=e.camY,u[2]=e.camZ,u[3]=e.orthoH,u[4]=e.yaw,u[5]=e.pitch,u[6]=this.texW,u[7]=this.texH,u[8]=t,u[9]=r,u[10]=f,u[11]=S,u[12]=o,u[13]=.65,u[14]=n,u[15]=this.activeLightCount,u[16]=this.cursorX,u[17]=this.cursorZ,u[18]=this.craters.length,u[19]=this.cursorActive?1:0,u[20]=this.todIdx,u[21]=this.weatherIdx,u[22]=this.mapIdx,u[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,z[24]=_.wx,z[25]=_.wy,z[26]=_.wz,z[27]=_.wx>>>3,z[28]=_.wx>>>3,z[29]=_.wy>>>3,z[30]=_.wz>>>3,z[31]=Math.round(Math.max(0,Math.min(1,this.rewindFlash))*1e3),u[32]=h.uCenter,u[33]=h.vCenter,u[34]=h.uHalf,u[35]=h.vHalf,u[36]=h.c0,u[37]=h.r0,u[38]=h.active?h.cols:0,u[39]=h.active?h.rows:0;for(let b=0;b<8;b++){const w=40+b*8,U=this.activeShockwaves[b];U&&U.strength>.01?(u[w+0]=U.cx,u[w+1]=U.cy,u[w+2]=U.cz,u[w+3]=U.maxRad,u[w+4]=U.ageS,u[w+5]=U.speed,u[w+6]=U.colorCode,u[w+7]=U.strength):(u[w+0]=0,u[w+1]=0,u[w+2]=0,u[w+3]=1,u[w+4]=9,u[w+5]=1,u[w+6]=0,u[w+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const M=(b,w,U,k,D)=>{b[0]=U,b[1]=k,b[2]=this.mapIdx,b[3]=S,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=D,b[8]=_.wx,b[9]=_.wz,b[10]=t,b[11]=0,this.device.queue.writeBuffer(w,0,b.buffer,0,48)};this.fluidNeedsSeed&&M(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&M(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),M(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const B=(b,w,U,k)=>{b[0]=t,b[1]=a,b[2]=this.weatherIdx,b[3]=S,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=this.craters.length,b[8]=k,b[9]=this.burstRingIdx%120,b[10]=this.pendingBurstSlots,b[11]=0,w[12]=_.wx,w[13]=_.wy,w[14]=_.wz,w[15]=_.wx>>>3,w[16]=_.wx>>>3,w[17]=_.wy>>>3,w[18]=_.wz>>>3,w[19]=0,b[20]=this.pendingBurstDirX,b[21]=this.pendingBurstDirZ,b[22]=this.pendingBurstDirStr,b[23]=this.pendingBurstKind,this.device.queue.writeBuffer(U,0,b.buffer,0,96)};return this.pendingBurstPhase>=0&&B(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),B(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=this.todIdx===0?.2:.3,this.postUniformF32[3]=this.todIdx===2?1.24:1.04,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:h.active,triCols:h.cols,triRows:h.rows}}renderFrame(e,t,a,o,n,r,f,m,v){if(this.fatalTriggered)return;const _=this.tier,u=this.stepTacticalUnits(a);if(this.activeShockwaves.length>0){const p=Math.min(.045,a);for(let F=this.activeShockwaves.length-1;F>=0;F--){const R=this.activeShockwaves[F];R.ageS+=p,R.ageS*R.speed>R.maxRad*1.15&&R.ageS>.12&&this.activeShockwaves.splice(F,1)}}const z=this.fxPreset.mode>0?t:this.battleTimeS,S=u||this.fxPreset.mode>0?a:0,h=m||u||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,u&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const p=this.pendingBolts.findIndex(F=>this.battleTimeS>=F.fireAtS);if(p>=0){const F=this.pendingBolts.splice(p,1)[0];this.pushVisualCrater(F.cx,F.cz,F.radius,this.battleTimeS,2)}}if(h&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&t>=this.nextAmbientBoltS){this.nextAmbientBoltS=t+.48;const p=_.wx/512,F=Math.floor(t*2.1),R=Math.abs(F)%6,K=R*1.0472+F*.53,J=(92+(R*37+F*19)%78)*p,q=Math.max(16,Math.min(_.wx-16,_.wx*.5+Math.cos(K)*J)),A=Math.max(16,Math.min(_.wz-16,_.wz*.5+Math.sin(K)*J));this.pushVisualCrater(q,A,8.5*p,t,2)}const M=this.pendingBurstPhase,B=this.fluidNeedsSeed,b=this.pendingFluidBlast,{triActive:w,triCols:U,triRows:k}=this.writeUniforms(e,z,S,o,n,r,f);M===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,h&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&S>0&&this.fluidActiveFrames--),this.buildAndUploadLights(z),this.buildAndUploadCraters();const{count:D,maxVox:T}=this.buildAndUploadInstances(z),C=v&&h&&!this.statsPending;C&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const G=this.device.createCommandEncoder();if(h){if(M>=0){const p=G.beginComputePass();p.setPipeline(this.particlesPipe),p.setBindGroup(0,this.particlesHarvestBindGroup),p.dispatchWorkgroups(512,1,1),p.end()}if(B){const p=G.beginComputePass();p.setPipeline(this.fluidPipe),p.setBindGroup(0,this.fluidSeedBG),p.dispatchWorkgroups(32,32,1),p.end(),this.fluidFlip=1}else if(S>0){if(b){const p=G.beginComputePass();p.setPipeline(this.fluidPipe),p.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),p.dispatchWorkgroups(32,32,1),p.end(),this.fluidFlip^=1}for(let p=0;p<4;p++){const F=G.beginComputePass();F.setPipeline(this.fluidPipe),F.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),F.dispatchWorkgroups(32,32,1),F.end(),this.fluidFlip^=1}}{const p=G.beginComputePass();p.setPipeline(this.fxPipe),p.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),p.dispatchWorkgroups(_.wx>>>3,1,_.wz>>>3),p.end()}if(D>0&&T>0){const p=G.beginComputePass();p.setPipeline(this.stampPipe),p.setBindGroup(0,this.stampBindGroup),p.dispatchWorkgroups(T+127>>>7,D,1),p.end()}{const p=G.beginComputePass();p.setPipeline(this.particlesPipe),p.setBindGroup(0,this.particlesStepBindGroup),p.dispatchWorkgroups(512,1,1),p.end()}C&&G.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(w){const p=G.beginComputePass();p.setPipeline(this.renderPipe),p.setBindGroup(0,this.renderTriBindGroup),p.dispatchWorkgroups(U+7>>>3,k+7>>>3,1),p.end();const F=G.beginComputePass();F.setPipeline(this.triResolvePipe),F.setBindGroup(0,this.triResolveBindGroup),F.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),F.end()}else{const p=G.beginComputePass();p.setPipeline(this.renderPipe),p.setBindGroup(0,this.renderBindGroup),p.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),p.end()}{const p=G.beginComputePass();p.setPipeline(this.bloomHPipe),p.setBindGroup(0,this.bloomHBindGroup),p.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),p.end();const F=G.beginComputePass();F.setPipeline(this.bloomVPipe),F.setBindGroup(0,this.bloomVBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const R=G.beginComputePass();R.setPipeline(this.postPipe),R.setBindGroup(0,this.postBindGroup),R.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),R.end()}let V;try{V=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(p){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${p}`):this.reconfigureContext();return}{const p=G.beginRenderPass({colorAttachments:[{view:V,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});p.setPipeline(this.blitPipe),p.setBindGroup(0,this.blitBindGroup),p.draw(3),p.end()}this.device.queue.submit([G.finish()]),C&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const p=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=p[0],this.lastStats.fxVoxels=p[1],this.lastStats.activeBricks=p[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const t=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const o=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const r=this.tier,f=Math.atan(Math.SQRT1_2),m={camX:r.wx*.5,camY:r.wy>=256?85:50,camZ:r.wz*.5,orthoH:r.wx*.48,yaw:Math.PI*.25,pitch:f};this.addCrater(r.wx*.36,r.wz*.62,24,.9),this.addCrater(r.wx*.66,r.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:v,maxVox:_}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(m,1.4,.016,r.wx*.5,r.wz*.5,r.wx*.25,1,1,!1);{const C=this.device.createCommandEncoder(),G=C.beginComputePass();G.setPipeline(this.fluidPipe),G.setBindGroup(0,this.fluidSeedBG),G.dispatchWorkgroups(32,32,1),G.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const V=C.beginComputePass();if(V.setPipeline(this.fxPipe),V.setBindGroup(0,this.fxBindGroupB),V.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),V.end(),v>0){const F=C.beginComputePass();F.setPipeline(this.stampPipe),F.setBindGroup(0,this.stampBindGroup),F.dispatchWorkgroups(_+127>>>7,v,1),F.end()}const p=C.beginComputePass();if(p.setPipeline(this.particlesPipe),p.setBindGroup(0,this.particlesStepBindGroup),p.dispatchWorkgroups(512,1,1),p.end(),C.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([C.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const F=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=F[0],this.lastStats.fxVoxels=F[1],this.lastStats.activeBricks=F[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const u=async(C,G,V,p=.48)=>{const F={...m,orthoH:r.wx*p};for(let K=0;K<3;K++){const J=this.writeUniforms(F,1+K*.016,.016,r.wx*.5,r.wz*.5,60+K*12,1,1,V),q=this.device.createCommandEncoder();if(C&1){const A=q.beginComputePass();A.setPipeline(this.fluidPipe),A.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),A.dispatchWorkgroups(32,32,1),A.end(),this.fluidFlip^=1;const X=q.beginComputePass();X.setPipeline(this.fxPipe),X.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),X.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),X.end()}if(C&2&&v>0){const A=q.beginComputePass();A.setPipeline(this.stampPipe),A.setBindGroup(0,this.stampBindGroup),A.dispatchWorkgroups(_+127>>>7,v,1),A.end()}if(C&4){const A=q.beginComputePass();A.setPipeline(this.particlesPipe),A.setBindGroup(0,this.particlesStepBindGroup),A.dispatchWorkgroups(512,1,1),A.end()}if(C&8)if(J.triActive){const A=q.beginComputePass();A.setPipeline(this.renderPipe),A.setBindGroup(0,this.renderTriBindGroup),A.dispatchWorkgroups(J.triCols+7>>>3,J.triRows+7>>>3,1),A.end();const X=q.beginComputePass();X.setPipeline(this.triResolvePipe),X.setBindGroup(0,this.triResolveBindGroup),X.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),X.end()}else{const A=q.beginComputePass();A.setPipeline(this.renderPipe),A.setBindGroup(0,this.renderBindGroup),A.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),A.end()}if(C&16){const A=q.beginComputePass();A.setPipeline(this.bloomHPipe),A.setBindGroup(0,this.bloomHBindGroup),A.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),A.end();const X=q.beginComputePass();X.setPipeline(this.bloomVPipe),X.setBindGroup(0,this.bloomVBindGroup),X.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),X.end();const E=q.beginComputePass();E.setPipeline(this.postPipe),E.setBindGroup(0,this.postBindGroup),E.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),E.end()}this.device.queue.submit([q.finish()]),await this.device.queue.onSubmittedWorkDone()}const R=[];for(let K=0;K<G;K++){const J=K%30/30,q=this.writeUniforms(F,1+K*.016,.016,r.wx*.5,r.wz*.5,25+J*r.wx*.42,1,1,V),A=performance.now(),X=this.device.createCommandEncoder();if(C&1){const E=X.beginComputePass();E.setPipeline(this.fluidPipe),E.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),E.dispatchWorkgroups(32,32,1),E.end(),this.fluidFlip^=1;const te=X.beginComputePass();te.setPipeline(this.fxPipe),te.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),te.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),te.end()}if(C&2&&v>0){const E=X.beginComputePass();E.setPipeline(this.stampPipe),E.setBindGroup(0,this.stampBindGroup),E.dispatchWorkgroups(_+127>>>7,v,1),E.end()}if(C&4){const E=X.beginComputePass();E.setPipeline(this.particlesPipe),E.setBindGroup(0,this.particlesStepBindGroup),E.dispatchWorkgroups(512,1,1),E.end()}if(C&8)if(q.triActive){const E=X.beginComputePass();E.setPipeline(this.renderPipe),E.setBindGroup(0,this.renderTriBindGroup),E.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),E.end();const te=X.beginComputePass();te.setPipeline(this.triResolvePipe),te.setBindGroup(0,this.triResolveBindGroup),te.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),te.end()}else{const E=X.beginComputePass();E.setPipeline(this.renderPipe),E.setBindGroup(0,this.renderBindGroup),E.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),E.end()}if(C&16){const E=X.beginComputePass();E.setPipeline(this.bloomHPipe),E.setBindGroup(0,this.bloomHBindGroup),E.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),E.end();const te=X.beginComputePass();te.setPipeline(this.bloomVPipe),te.setBindGroup(0,this.bloomVBindGroup),te.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),te.end();const Be=X.beginComputePass();Be.setPipeline(this.postPipe),Be.setBindGroup(0,this.postBindGroup),Be.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),Be.end()}this.device.queue.submit([X.finish()]),await this.device.queue.onSubmittedWorkDone(),R.push(performance.now()-A)}return R.sort((K,J)=>K-J),R[Math.floor(R.length/2)]},z=await u(1,14,!1),S=await u(2,14,!1),h=await u(4,14,!1),M=await u(8,14,!1),B=await u(8,14,!0),b=await u(16,14,!1),w=await u(31,18,!0),U=(this.lastStats.solidVoxels/1e6).toFixed(1),k=(this.lastStats.stampedVoxels/1e6).toFixed(2),D=this.lastTriActive?`Tri=${B.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",T=`${r.wx}×${r.wy}×${r.wz} (${U}M+${k}M, ${r.vramMiB}MiB): FX=${z.toFixed(2)} St=${S.toFixed(2)} Pt=${h.toFixed(2)} RnPx=${M.toFixed(2)} ${D} Bl=${b.toFixed(2)} Full=${w.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,w))} fps)`;o.push(T),console.log("[webgpu-bench]",T),e(o.join(`
`))}return this.setTier(t),this.fxPresetIdx=a,o.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};l(he,"lastInitError","");let gt=he;function zi(){const s=document.getElementById("loading"),e=document.getElementById("load-title"),t=document.getElementById("load-elapsed"),a=document.getElementById("load-bar-fill"),o=document.getElementById("load-label"),n=document.getElementById("load-pct"),r=document.getElementById("load-detail"),f=[0,1,2,3].map(S=>document.getElementById(`lstep-${S}`)),m=performance.now();let v=4,_=!1;const u=window.setInterval(()=>{_||t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`)},80);function z(S){for(let h=0;h<f.length;h++){const M=f[h];M&&(M.classList.toggle("done",h<S),M.classList.toggle("active",h===S))}}return{setTitle(S){e&&(e.textContent=S)},setProgress(S,h,M,B){_||(v=Math.max(v,Math.min(100,Math.round(S))),a&&(a.style.width=`${v}%`),n&&(n.textContent=`${v}%`),o&&(o.textContent=h),r&&M!==void 0&&(r.textContent=M),t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`),B!==void 0&&z(B))},finish(S){if(_)return;_=!0,window.clearInterval(u);const h=performance.now()-m;a&&(a.style.width="100%"),n&&(n.textContent="100%"),o&&(o.textContent="Ready!"),r&&S&&(r.textContent=`${S} · ${(h/1e3).toFixed(2)}s`),t&&(t.textContent=`${(h/1e3).toFixed(2)}s`),z(4),s.classList.add("fade-out"),window.setTimeout(()=>{s.style.display="none"},230)},fail(S){_=!0,window.clearInterval(u),o&&(o.textContent="Load failed"),r&&(r.textContent=S),s.classList.remove("fade-out"),s.style.display="flex"},getElapsedMs(){return performance.now()-m}}}function qs(s,e){let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Zs(s,e,t,a){a.tierParam&&s.setTierById(a.tierParam),a.fxParam&&s.setFxPreset(a.fxParam),a.sandboxParam&&s.setSandboxMode(!0);const o=document.getElementById("hud"),n=document.getElementById("drawer"),r=document.getElementById("camera-dock"),f=document.getElementById("stats"),m=document.getElementById("pill-fps"),v=document.getElementById("pill-scene"),_=document.getElementById("pill-mode"),u=document.getElementById("inspect-banner"),z=document.getElementById("inspect-frame"),S=document.getElementById("action-clock"),h=document.getElementById("time-badge"),M=document.getElementById("btn-bullet-time"),B=document.getElementById("btn-gpu-shake"),b=document.getElementById("move-badge"),w=document.getElementById("stam-text"),U=document.getElementById("stam-bar-fill"),k=document.getElementById("round-label"),D=document.getElementById("turn-time-text"),T=document.getElementById("turn-bar-fill"),C=document.getElementById("cast-bar-wrap"),G=document.getElementById("cast-label"),V=document.getElementById("cast-time-text"),p=document.getElementById("cast-bar-fill"),F=[0,1,2].map(i=>document.getElementById(`sand-${i}`)),R=document.getElementById("btn-rewind-sand"),K=document.getElementById("btn-fast-fwd"),J=document.getElementById("party-bar"),q=document.getElementById("combat-bar"),A=document.getElementById("combat-toast"),X=document.getElementById("sk-primary"),E=document.getElementById("sk-primary-name"),te=document.getElementById("sk-special"),Be=document.getElementById("sk-special-name"),W=document.getElementById("sk-guard"),re=document.getElementById("sk-evade"),oe=document.getElementById("sk-evade-name"),Fe=[0,1,2,3].map(i=>document.getElementById(`sk-m${i}`)),$e=document.getElementById("strategy-briefing"),at=document.getElementById("brief-title"),Ne=document.getElementById("brief-sub"),Si=document.getElementById("brief-rows"),ls=document.getElementById("btn-brief-hide"),wt=document.getElementById("btn-brief-confirm"),ki=document.getElementById("timeline-bar"),ns=document.getElementById("tl-status"),de=document.getElementById("tl-slider"),Mi=document.getElementById("tl-markers"),Fi=document.getElementById("btn-tl-play"),Ut=document.getElementById("btn-tl-zoom"),Rt=document.getElementById("btn-tl-rewind"),cs=document.getElementById("btn-tl-strat"),Pi=document.getElementById("btn-tl-next"),Ti=document.getElementById("tuning-panel"),Ue=document.getElementById("btn-tune-rt"),rt=document.getElementById("btn-tune-dummy"),ds=document.getElementById("btn-tune-reset"),us=document.getElementById("btn-tune-exit"),yt=document.getElementById("btn-gpu-sandbox-top"),fs=document.getElementById("compass"),_s=document.getElementById("compass-needle"),Ci=document.getElementById("compass-pitch"),ms=[0,1,2,3].map(i=>document.getElementById(`c-${i}`)),hs=["N","E","S","W"],Et=document.getElementById("btn-mode"),Wt=document.getElementById("btn-gpu-tier-top"),Ht=document.getElementById("btn-gpu-fx-top"),Dt=document.getElementById("btn-gpu-tod-top"),zt=document.getElementById("btn-gpu-tactics-top"),Ii=document.getElementById("btn-gpu-bench-top"),Ot=document.getElementById("btn-gpu-tier"),$t=document.getElementById("btn-gpu-fx"),Nt=document.getElementById("btn-gpu-tod"),Vt=document.getElementById("btn-gpu-weather"),Xt=document.getElementById("btn-gpu-map"),Bt=document.getElementById("btn-gpu-tactics"),Yt=document.getElementById("btn-gpu-elem"),qt=document.getElementById("btn-gpu-turn"),Zt=document.getElementById("btn-gpu-clear-craters"),Gi=document.getElementById("btn-crater-quick"),jt=document.getElementById("btn-view-quick"),St=document.getElementById("btn-drawer"),Ai=document.getElementById("btn-bench"),ps=document.getElementById("btn-rot-l"),xs=document.getElementById("btn-rot-r"),vs=document.getElementById("btn-zoom-in"),bs=document.getElementById("btn-zoom-out");for(const i of["btn-world","btn-turn","btn-cache","btn-grid","btn-props","btn-knights","btn-lights","btn-weather"]){const c=document.getElementById(i);c&&(c.style.display="none")}let ot=!1,Pe=0,kt=16.7,Ve="hero",Mt=!1,Ft="";const Xe=Math.atan(1/Math.SQRT2),g={camX:s.tier.wx*.5,camY:s.tier.wy>=192?Math.round(48*(s.tier.wx/512)):38,camZ:s.tier.wz*.5,orthoH:s.tier.wx*.28,yaw:Math.PI*.25,pitch:Xe};let le=g.orthoH,_e=!0,Se=0,Te=!1,Re=!1,Li=Math.PI*.25,Kt=0,Jt=Xe,Pt=Math.PI*.25,Ye=1,Ui=.36,lt=s.tier.wx*.5,nt=s.tier.wz*.5,pe=0,Tt=0,P=!0,Ee=!1,qe=!1,Qt=g.camX,ei=g.camZ,Ct=g.camX,It=g.camZ,ti=0,Ri=.4,Ze=0,ii=-1,ke=!0,xe=0,Ei=0,Wi=0,ct=0,dt=0;function si(i,c,d=!1,x){const y=s.tier,H=Math.max(0,Math.min(y.wx,i)),Y=Math.max(0,Math.min(y.wz,c)),j=Math.hypot(H-g.camX,Y-g.camZ);if(j<1.5){g.camX=H,g.camZ=Y,Ee=!1,qe=!1,Ze=0;return}Ee=!0,qe=d,Qt=g.camX,ei=g.camZ,Ct=H,It=Y,ti=0;const se=Math.max(.28,Math.min(.54,.26+j/(y.wx*.42)*.24));Ri=x??se,Ze=j>y.wx*.13?Math.min(le*.14,j*.18):0}function ve(i){const c=s.getActiveHeroWorldPos(),d=s.getBloodHud();d&&(ii=d.selectedIdx),c&&si(c[0],c[1],!0,i)}function We(){const i=s.tier,c=s.getActiveHeroWorldPos(),d=s.getBloodHud();d&&(ii=d.selectedIdx),Ee=!1,qe=!1,Ze=0,g.camX=c?c[0]:i.wx*.5,g.camY=i.wy>=192?Math.round(48*(i.wx/512)):38,g.camZ=c?c[1]:i.wz*.5,g.orthoH=i.wx*.28,le=g.orthoH,lt=i.wx*.5,nt=i.wz*.5,P=!0}function je(i,c){z.classList.toggle("visible",i),u.classList.toggle("visible",i),Ci.classList.toggle("visible",i),c&&(u.textContent=c)}function Ce(i,c=.34){Se=(i%4+4)%4,Pt=Math.PI*.25+Se*(Math.PI*.5),Li=g.yaw,Kt=qs(Pt,g.yaw),Jt=g.pitch,Math.abs(Kt)<.002&&Math.abs(g.pitch-Xe)<.002?(g.yaw=Pt,g.pitch=Xe,Te=!1,Re=!1,Ye=1,je(!1)):(Te=!0,Re=!0,Ye=0,Ui=c,je(!0,`Snapping GPU iso -> ${hs[Se]} (${Se*90}°)`))}function ai(i){n.classList.toggle("collapsed",!i),St.textContent=i?"Controls ▴":"Controls ▾",St.classList.toggle("active",i)}function Hi(){const i=g.yaw-Math.PI*.25,c=i*180/Math.PI;_s.style.transform=`rotate(${-c.toFixed(1)}deg)`;const d=(Math.round(i/(Math.PI*.5))%4+4)%4;for(let x=0;x<4;x++)ms[x].classList.toggle("nearest",x===d);Ci.textContent=`${Math.round(g.pitch*180/Math.PI)}°`}J.innerHTML="";const ri=[];for(const i of Le){const c=document.createElement("div");c.className="hero-card";const d=i.isSoloAce?"⚡ SOLO ACE":`👑 ${i.subMax}/${i.subMax}`;c.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${i.idx+1}]</span> ${i.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${i.role}</span><span>${i.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${i.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${i.isSoloAce?" solo":""}">${d}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,c.title=`${i.name} (${i.role}) — ${i.desc}`,c.onclick=()=>{s.selectHero(i.idx)&&(ve(),P=!0,L(!0),I())};const x=c.querySelector(".strat-pill");x.onclick=y=>{y.stopPropagation();const H=s.cycleCommanderStrategy(i.idx),Y=ze[H]??ze[0];A.textContent=`📋 ${i.name.toUpperCase()} → ${Y.icon} ${Y.name}`,A.className="visible guard",Je=performance.now()+1500,P=!0,L(!0)},J.appendChild(c),ri.push(c)}Si.innerHTML="";const oi=[];for(const i of Le){const c=document.createElement("div");c.className="brief-row";const d=ze.map(x=>`<button class="brief-sbtn" data-strat="${x.code}" title="${x.desc}">${x.icon} ${x.name}</button>`).join("");c.innerHTML=`<div class="brief-row-top"><span>[${i.idx+1}] ${i.name} · ${i.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${d}</div><div class="brief-desc"></div>`,c.querySelectorAll(".brief-sbtn").forEach(x=>{x.onclick=()=>{const y=parseInt(x.dataset.strat||"0",10);s.setCommanderStrategy(i.idx,y),P=!0,L(!0)}}),Si.appendChild(c),oi.push(c)}let be=!1,Di=!1,ne=!1,li=0,ue=!1,Ie=[],Oi=-1,He=!0,Ke=!1;const Q={...as};function Gt(){const i=(c,d,x,y)=>{const H=document.getElementById(c),Y=document.getElementById(d);H&&(H.value=String(x)),Y&&(Y.textContent=y)};i("ts-speed","tv-speed",Q.moveSpeed,`${Math.round(Q.moveSpeed)}`),i("ts-sprint","tv-sprint",Q.sprintMult,`${Q.sprintMult.toFixed(2)}×`),i("ts-jump","tv-jump",Q.jumpForce,`${Math.round(Q.jumpForce)}`),i("ts-grav","tv-grav",Q.gravity,`${Math.round(Q.gravity)}`),i("ts-accel","tv-accel",Q.accelGround,`${Math.round(Q.accelGround)}`),i("ts-dash","tv-dash",Q.dashSpeed,`${Math.round(Q.dashSpeed)}`),i("ts-climb","tv-climb",Q.climbSpeed,`${Math.round(Q.climbSpeed)}`),i("ts-windup","tv-windup",Q.windupScale,`${Q.windupScale.toFixed(2)}×`)}const Ge=(i,c)=>{const d=document.getElementById(i);d&&(d.oninput=()=>{Q[c]=parseFloat(d.value),Gt(),s.setHeroTuning(Q)})};Ge("ts-speed","moveSpeed"),Ge("ts-sprint","sprintMult"),Ge("ts-jump","jumpForce"),Ge("ts-grav","gravity"),Ge("ts-accel","accelGround"),Ge("ts-dash","dashSpeed"),Ge("ts-climb","climbSpeed"),Ge("ts-windup","windupScale"),Gt();function ni(i){ne=!1,ue=!1,be=!1,Ke=!1,He=!0,s.setSandboxMode(i),s.setHeroTuning(Q),Ue.textContent="⏱ Real-Time: ON",Ue.classList.add("active"),rt.textContent="🎯 Dummy: OFF",rt.classList.remove("active"),We(),P=!0,L(!0),I()}yt.onclick=()=>{var c;const i=((c=s.getBloodHud())==null?void 0:c.sandboxMode)??!1;ni(!i)},us.onclick=()=>ni(!1),Ue.onclick=()=>{He=!He,s.setSandboxRealtime(He),Ue.textContent=`⏱ ${He?"Real-Time: ON":"Bullet-Time: ON"}`,Ue.classList.toggle("active",He),L(!0)},M.onclick=()=>{s.toggleBulletTime(),P=!0,L(!0)},rt.onclick=()=>{Ke=s.toggleSandboxDummy(),rt.textContent=`🎯 Dummy: ${Ke?"ON":"OFF"}`,rt.classList.toggle("active",Ke),P=!0},ds.onclick=()=>{Object.assign(Q,as),Gt(),s.setHeroTuning(Q)};function $i(i){if(Ie=i,Oi=i.length,de.min="0",de.max=String(Math.max(0,i.length-1)),Mi.innerHTML="",i.length<=1)return;const c=Math.max(1,i.length-1);for(const d of i){if(d.eventTag===0)continue;const x=document.createElement("span"),y=d.eventTag===3?"magic":d.eventTag===4?"parry":d.eventTag===1||d.eventTag===5?"round":"";x.className=`tl-pip ${y}`,x.style.left=`${d.idx/c*100}%`;const H=d.eventTag===1?"Round Start":d.eventTag===2?"Hero Switch":d.eventTag===3?"Big Magic":d.eventTag===4?"Perfect Parry":"Round End";x.title=`Rewind Point: ${H} (R${d.round} · ${d.elapsedS.toFixed(1)}s)`,x.onclick=()=>{ne=!1,de.value=String(d.idx),s.scrubTimeline(d.idx),P=!0,L(!0)},Mi.appendChild(x)}}ls.onclick=()=>{be=!0,$e.classList.remove("visible"),ue||(ue=!0,le=s.tier.wx*.72,Ut.textContent="🔍 Zoom In")},wt.onclick=()=>{ne=!1,ue=!1,be=!1,s.nextTurn(Pe),le=s.tier.wx*.28,P=!0,L(!0),I()},Pi.onclick=()=>wt.click(),cs.onclick=()=>{be=!be,L(!0)},Ut.onclick=()=>{ue=!ue,le=s.tier.wx*(ue?.72:.28),ue?si(s.tier.wx*.5,s.tier.wz*.5,!1,.42):ve(.38),Ut.textContent=ue?"🔍 Zoom In":"🔍 Zoom Out"},Fi.onclick=()=>{Ie.length<=1||(ne=!ne,ne&&(be=!0,(parseInt(de.value,10)||0)>=Ie.length-1&&(de.value="0",s.scrubTimeline(0))),L(!0))},de.oninput=()=>{ne=!1,be=!0;const i=parseInt(de.value,10)||0;s.scrubTimeline(i),P=!0,L(!0)},Rt.onclick=()=>{const i=parseInt(de.value,10)||0;s.rewindToTimeline(i)&&(ne=!1,ue=!1,be=!1,le=s.tier.wx*.28,ve(.45),P=!0,L(!0),I())};let Ni=0,Je=0,ci=!1,di=256,ui=256,fi=!1,Qe=!1;function Vi(){const i=s.getBloodHud();return!i||i.activeSide!==0?!1:i.activeCastRemMs>0&&(i.activeCastKind===3||i.activeCastKind===6)}function At(){const i=s.tier.wx/512,c=s.getBloodUnits(),d=s.getBloodHud(),x=d?c[d.selectedIdx]:c[0];return x&&x.role===0?[(x.posX+Math.cos(x.facingAngle)*24)*i,(x.posZ+Math.sin(x.facingAngle)*24)*i]:_i()}function _i(){const i=s.tier.wx/512,c=s.getBloodUnits(),d=s.getBloodHud();if(fi)return[di,ui];const x=d?c[d.selectedIdx]:c[0];let y=1/0,H=256*i,Y=196*i;for(const j of c){if(!j.alive||j.team!==1)continue;const se=x?j.posX-x.posX:0,ge=x?j.posZ-x.posZ:0,we=se*se+ge*ge;we<y&&(y=we,H=j.posX*i,Y=j.posZ*i)}return[H,Y]}function gs(i){const c=Ms[i];c&&(A.textContent=c.text,A.className=`visible ${c.cls}`,Je=performance.now()+1650)}let Xi=0;function L(i=!1){const c=performance.now();if(Je>0&&c>=Je&&(A.classList.remove("visible"),Je=0),!i&&c-Xi<50)return;Xi=c;const d=s.getBloodHud();if(!d)return;d.combatEventSeq>Ni&&(Ni=d.combatEventSeq,d.lastCombatEvent>0&&gs(d.lastCombatEvent));const x=d.sandboxMode,y=!x&&d.activeSide===2;if(y&&!Di){be=!1,ne=!1;const O=s.readTimelineMeta();$i(O),O.length>0&&(de.value=String(O.length-1))}Di=y,Ti.classList.toggle("visible",x),J.style.display=x||y?"none":"flex",q.style.display=y?"none":"flex",ki.classList.toggle("visible",y);const H=document.getElementById("sands-wrap");H&&(H.style.display=x?"none":"flex");const Y=d.timeLeftMs/1e3,j=Math.max(.1,d.timeMaxMs/1e3);if(k.textContent=x?"🧪 SANDBOX LAB · 1 KNIGHT":y?`🎞️ ROUND ${d.round} REVIEW · ${d.aliveHeroes}v${d.aliveEnemies}`:`⚔️ ROUND ${d.round} · ${d.aliveHeroes}v${d.aliveEnemies}`,D.textContent=x?"FREE ROAM":`${Y.toFixed(1)}s / ${j.toFixed(0)}s`,T.style.width=x?"100%":`${Math.max(0,Math.min(100,Y/j*100)).toFixed(1)}%`,T.classList.remove("enemy"),$e.classList.toggle("visible",y&&!be),y){d.timelineLen!==Oi&&$i(s.readTimelineMeta()),at.textContent=`📋 END OF ROUND ${d.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,Ne.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${d.round+1}`,wt.textContent=`▶ Begin Round ${d.round+1} (20s) [Enter]`,wt.classList.remove("enemy-next"),Pi.textContent=`▶ Start Round ${d.round+1} [Enter]`,Fi.textContent=ne?"⏸ Pause":"▶ Replay",Rt.disabled=d.sandCharges<=0||Ie.length===0,Rt.textContent=`⏳ Rewind Here (${d.sandCharges}/${d.sandMax})`;const O=Math.max(0,Math.min(Ie.length-1,parseInt(de.value,10)||0)),Z=Ie[O],$=(Z==null?void 0:Z.eventTag)===3?" · 🔮 Big Magic":(Z==null?void 0:Z.eventTag)===4?" · ⚡ Parry":(Z==null?void 0:Z.eventTag)===2?" · 🔄 Switch":"";ns.textContent=Z?`🎞️ TIMELINE · R${Z.round} (${Z.elapsedS.toFixed(1)}s / 20.0s)${$}`:`🎞️ TIMELINE · R${d.round}`}K.style.display="none";const se=Fs[d.activeMoveState]??"IDLE",ge=d.activeGuardState===3?"⚡ PARRY!":d.activeGuardState===2?"✨ PARRY RDY":se;b.textContent=y?"🎞️ REVIEW BREAK":`${ge} · Y${d.activeAltY}`,b.className=y?"guard":d.activeMoveState===11?"fly":d.activeMoveState===10||d.activeMoveState===4?"climb":d.activeMoveState===8||d.activeGuardState>=1&&d.activeGuardState<=3?"guard":d.activeMoveState===9||d.activeGuardState===4?"evade":d.activeMoveState===5?"fly":d.activeMoveState===2||d.activeMoveState===7?"sprint":d.activeMoveState===6?"crawl":"";const we=Le[d.selectedIdx]??Le[0];E.textContent=`⚔️ ${we.primaryName}`,Be.textContent=`💥 ${we.specialName}`,oe.textContent=`💨 ${we.evadeName}`,W.classList.toggle("guard-on",!y&&(d.activeGuardState===1||d.activeGuardState===2||d.activeGuardState===3)),re.classList.toggle("evade-on",!y&&(d.activeMoveState===9||d.activeGuardState===4));const ye=d.activeTurnStamMs/1e3,De=Math.max(.1,d.activeTurnStamMaxMs/1e3),ae=x?100:Math.max(0,Math.min(100,ye/De*100));w.textContent=x?"∞ UNLIMITED":`${ye.toFixed(1)}s / ${De.toFixed(1)}s`,U.style.width=`${ae.toFixed(1)}%`;const me=!y&&d.activeCastRemMs>0&&d.activeCastTotalMs>0,Lt=me&&(d.activeCastKind===3||d.activeCastKind===6);e.style.cursor=Lt?"crosshair":"",M.style.display=y?"none":"inline-block",M.classList.toggle("active",d.bulletTime),M.textContent=d.bulletTime?"⏳ BULLET-TIME: ON [T]":"⏳ Bullet-Time [T]",x&&(He=!d.bulletTime,Ue.textContent=d.bulletTime?"⏳ Bullet-Time: ON":"⏱ Real-Time: ON",Ue.classList.toggle("active",!d.bulletTime));const xi=!x&&!y&&d.activeTurnStamMs<=0;if(y)h.textContent=ne?`▶ REPLAYING ROUND ${d.round}`:`📋 ROUND ${d.round} REVIEW & STRATEGY`,h.className=ne?"flowing":"casting",C.style.display="none";else if(me){const O=d.activeCastRemMs/1e3,Z=Math.max(0,Math.min(100,(1-d.activeCastRemMs/d.activeCastTotalMs)*100)),$=Lt?"CASTING MAGIC · DRAG TARGET":d.activeRole===1?"DRAWING BOW":"SLASHING";h.textContent=`${d.bulletTime?"⏳":"⚡"} ${$} (${O.toFixed(1)}s)`,h.className="casting",C.style.display="flex",G.textContent=$,V.textContent=`${O.toFixed(1)}s`,p.style.width=`${Z.toFixed(1)}%`}else if(xi)h.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",h.className="tired",C.style.display="none";else if(d.bulletTime){const O=d.activeEnemyCasts>0||d.activeProjectiles>0?` · ${d.activeEnemyCasts} Casts / ${d.activeProjectiles} Bolts`:"";h.textContent=d.timeFlowing?"⏳ BULLET-TIME · 0.24× SLOW-MO":`⏳ BULLET-TIME · FROZEN${O}`,h.className="bullet",C.style.display="none"}else h.textContent=x?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · REAL-TIME",h.className="flowing",C.style.display="none";for(let O=0;O<3;O++)F[O].classList.toggle("spent",O>=d.sandCharges);R.disabled=x||d.sandCharges<=0||d.checkpointCount<=0,R.textContent=`⏳ Rewind (${d.sandCharges}/${d.sandMax}) [U]`;const mt=s.getBloodUnits();for(let O=0;O<ri.length;O++){const Z=ri[O],$=mt[O];if(!$)continue;const ht=!y&&O===d.selectedIdx&&$.alive,N=!x&&!y&&$.alive&&$.turnStamLeft<=.01;Z.classList.toggle("active",ht),Z.classList.toggle("tired",N),Z.classList.toggle("dead",!$.alive);const ee=Z.querySelector(".hero-tag");ee&&($.alive?ht&&N?(ee.textContent="⚡ TIRED",ee.className="hero-tag tired"):ht?(ee.textContent="🎮 YOU",ee.className="hero-tag you"):N?(ee.textContent="🤖 CPU·0s",ee.className="hero-tag tired"):(ee.textContent="🤖 CPU",ee.className="hero-tag cpu"):(ee.textContent="KO",ee.className="hero-tag"));const Oe=$.maxHp>0?Math.max(0,Math.min(100,($.chp+$.mhp)/$.maxHp*100)):0,Me=Z.querySelector(".hero-hp-fill");Me&&(Me.style.width=`${Oe.toFixed(0)}%`);const pt=$.turnStamMax>.01?Math.max(0,Math.min(100,$.turnStamLeft/$.turnStamMax*100)):0,Ae=Z.querySelector(".hero-tstam-fill");Ae&&(Ae.style.width=`${pt.toFixed(0)}%`);const ji=Z.querySelector(".hero-tstam-val");ji&&(ji.textContent=`${Math.max(0,$.turnStamLeft).toFixed(1)}s / ${$.turnStamMax.toFixed(1)}s`);const Ki=Z.querySelector(".hero-cast-fill");if(Ki){const fe=$.castTotal>.01&&$.castRem>0?(1-$.castRem/$.castTotal)*100:0;Ki.style.width=`${fe.toFixed(0)}%`}const tt=Le[O],vi=Z.querySelector(".hero-squad-badge");if(vi&&tt)if(tt.isSoloAce)vi.textContent="⚡ SOLO ACE";else{let fe=0;for(const it of mt)it.isSubunit&&it.commanderIdx===O&&it.alive&&fe++;vi.textContent=`👑 ${fe}/${tt.subMax} Squad`}const bi=Z.querySelector(".strat-pill");if(bi){const fe=ze[$.strategy]??ze[0];bi.textContent=`${fe.icon} ${fe.name}`,bi.className=`strat-pill ${fe.cls}`}if(y&&oi[O]&&tt){const fe=oi[O];fe.classList.toggle("dead",!$.alive);let it=0;for(const st of mt)st.isSubunit&&st.commanderIdx===O&&st.alive&&it++;const ys=tt.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${it}/${tt.subMax} CPU Sub-Units`,Ji=fe.querySelector(".brief-meta");Ji&&(Ji.textContent=`HP ${$.chp+$.mhp}/${$.maxHp} · ${ys}`);const gi=ze[$.strategy]??ze[0],Qi=fe.querySelector(".brief-desc");Qi&&(Qi.textContent=`${gi.icon} ${gi.name}: ${gi.desc}`),fe.querySelectorAll(".brief-sbtn").forEach(st=>{st.classList.toggle("selected",parseInt(st.dataset.strat||"0",10)===$.strategy)})}}}X.onclick=()=>{const[i,c]=At();s.startHeroAction(i,c,!1,-1),P=!0,L(!0)},te.onclick=()=>{const[i,c]=At();s.startHeroAction(i,c,!0,-1),P=!0,L(!0)},W.onpointerdown=()=>{ci=!0,s.queueMoveEdge(is),P=!0,L(!0)};const mi=()=>{ci=!1};W.onpointerup=mi,W.onpointerleave=mi,W.onpointercancel=mi,re.onclick=()=>{s.queueMoveEdge(ss),P=!0,L(!0)};for(let i=0;i<4;i++)Fe[i].onclick=()=>{const[c,d]=_i();s.castHeroMagic(i,c,d),P=!0,L(!0)};R.onclick=()=>{s.rewindSand()&&(ve(.45),P=!0,L(!0),I())};function I(){v.textContent="Scene: Mega-Map",_.textContent="⚡ GPU-COMPUTE",_.classList.add("gpu-accent"),Et.textContent="Mode: ⚡ GPU-COMPUTE",Et.classList.add("active","gpu-accent");for(const H of[Wt,Ht,Dt,zt,yt,Ii,Ot,$t,Nt,Vt,Xt,Bt,B,Yt,qt,Zt])H.style.display="inline-block";const i=s.tier,c=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(i.wx*i.wy*i.wz*.2/1e6)}M`;Wt.textContent=`${i.wx}×${i.wy}×${i.wz} (${c} Vox)`,Ot.textContent=`Volume: ${i.label}`,Ht.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,$t.textContent=`FX: ${s.fxPreset.label}`,Dt.textContent=`Time: ${s.todLabel}`,Nt.textContent=`Time: ${s.todLabel}`,Vt.textContent=`Weather: ${s.weatherLabel}`,Xt.textContent=`Map: ${s.mapLabel}`,zt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,zt.classList.toggle("active",s.isTacticalOn),Bt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,Bt.classList.toggle("active",s.isTacticalOn),B.textContent=`Cam Shake: ${ke?"ON":"OFF"}`,B.classList.toggle("active",ke),Yt.textContent=`Element: ${s.elementPreset.label}`;const d=s.getBloodHud(),x=(d==null?void 0:d.sandboxMode)??!1;yt.textContent=x?"⚔️ Battle Mode":"🧪 Sandbox Lab",yt.classList.toggle("active",x),qt.textContent=d?d.activeSide===2?`Start Round ${d.round+1}`:`End Round ${d.round}`:"End Round",Zt.textContent=`Reset Battle (${s.lastStats.craterCount})`,Gi.textContent="Dash Strike! [X]",Ai.textContent="Run GPU Ceiling Bench";const y=Ve==="mega"?"Full Vista":Ve==="wide"?"Citadel":"Close-Up";jt.textContent=`View: ${y}`,jt.classList.toggle("active",Ve!=="hero")}function ws(i){Ve=i;const c=s.tier;i==="hero"?ve(.38):si(c.wx*.5,c.wz*.5,!1,.42),le=i==="hero"?c.wx*.24:i==="wide"?c.wx*.48:c.wx*.92,I()}function et(i){const c=s.tier.wx*1.15;le=Math.max(48,Math.min(c,le*i)),Ve=le>s.tier.wx*.68?"mega":le>s.tier.wx*.34?"wide":"hero",I()}function hi(){const[i,c]=At();s.startHeroAction(i,c,!0,-1),P=!0,L(!0)}async function pi(){if(!Mt){Mt=!0,f.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Ft=await s.runCeilingBench(i=>{Ft=i,f.textContent=`Running WebGPU Compute Ceiling Bench…
${i}`})}finally{Mt=!1,We(),I()}}}function ut(i){ot||(ot=!0,e.style.display="none",S.style.display="none",J.style.display="none",q.style.display="none",ki.classList.remove("visible"),Ti.classList.remove("visible"),$e.classList.remove("visible"),a.onSwitchToWebGL(i))}s.onFatalError=i=>ut(i),v.onclick=()=>{window.location.search="?scene=courtyard"},_.onclick=()=>ut(),Et.onclick=()=>ut(),Wt.onclick=()=>{s.cycleTier(),We(),I()},Ot.onclick=()=>{s.cycleTier(),We(),I()},Ht.onclick=()=>{s.cycleFxPreset(),pe=0,I()},$t.onclick=()=>{s.cycleFxPreset(),pe=0,I()},Dt.onclick=()=>{s.cycleTod(),I()},Nt.onclick=()=>{s.cycleTod(),I()},Vt.onclick=()=>{s.cycleWeather(),P=!0,I()},Xt.onclick=()=>{s.cycleMap(),P=!0,I()},zt.onclick=()=>{s.toggleTactics(),I()},Bt.onclick=()=>{s.toggleTactics(),I()},B.onclick=()=>{ke=!ke,ke||(xe=0,dt=0),I()},Yt.onclick=()=>{s.cycleElement(),I()},qt.onclick=()=>{s.nextTurn(Pe),P=!0,L(!0),I()},Zt.onclick=()=>{s.clearCraters(),P=!0,L(!0),I()},Ii.onclick=()=>{ai(!0),pi()},Ai.onclick=()=>{ai(!0),pi()},St.onclick=()=>ai(n.classList.contains("collapsed")),ps.onclick=()=>{_e?Ce(Se-1,.34):g.yaw-=Math.PI*.25},xs.onclick=()=>{_e?Ce(Se+1,.34):g.yaw+=Math.PI*.25},fs.onclick=()=>{_e?Ce(Se+1,.34):g.yaw+=Math.PI*.25},vs.onclick=()=>et(.76),bs.onclick=()=>et(1.3),Gi.onclick=hi,jt.onclick=()=>{const i=["hero","wide","mega"];ws(i[(i.indexOf(Ve)+1)%i.length])};const ie=new Set;window.addEventListener("blur",()=>ie.clear()),window.addEventListener("keyup",i=>ie.delete(i.key.toLowerCase())),window.addEventListener("keydown",i=>{var d;if(ot)return;const c=i.key.toLowerCase();if(ie.add(c),!i.repeat)if(c==="m")ut();else if(c==="h")St.click();else if(c==="t")s.toggleBulletTime(),P=!0,L(!0);else if(c==="f8")s.cycleTier(),We(),I();else if(c==="q")_e?Ce(Se-1,.34):g.yaw-=Math.PI*.25;else if(c==="e")_e?Ce(Se+1,.34):g.yaw+=Math.PI*.25;else if(c==="i"){if(_e=!_e,_e){const x=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ce(x,.34)}else Te=!1,Re=!1,je(!1);I()}else if(c==="c"||c==="control")s.queueMoveEdge(Gs);else if(c==="b")s.cycleMap(),P=!0,I();else if(c==="n")s.cycleTod(),I();else if(c==="k")s.cycleElement(),I();else if(c==="enter")s.nextTurn(Pe),P=!0,L(!0),I();else if(c==="u"||c==="r")s.rewindSand()&&(ve(.45),P=!0,L(!0),I());else if(c==="tab")i.preventDefault(),s.cycleHero(i.shiftKey?-1:1),ve(),P=!0,L(!0),I();else if(c==="x")hi();else if(c>="1"&&c<="3"){const x=parseInt(c,10)-1;s.selectHero(x)&&(ve(),P=!0,L(!0),I())}else if(c>="4"&&c<="7"){const x=parseInt(c,10)-4,[y,H]=_i();s.castHeroMagic(x,y,H)&&(P=!0,L(!0))}else if(c==="z"||c==="alt")i.preventDefault(),s.queueMoveEdge(ss),P=!0,L(!0);else if(c==="j"){const[x,y]=At();s.startHeroAction(x,y,!1,-1),P=!0,L(!0)}else if(c==="v")s.queueMoveEdge(As),P=!0,L(!0);else if(c===" ")i.preventDefault(),s.queueMoveEdge(Cs),P=!0,L(!0);else if(c==="f")s.queueMoveEdge(is),P=!0,L(!0);else if(c==="o")s.cycleFxPreset(),pe=0,I();else if(c==="g"){const x=s.getBloodHud(),y=x?x.selectedIdx:0,H=s.cycleCommanderStrategy(y),Y=ze[H]??ze[0],j=((d=Le[y])==null?void 0:d.name)??"Commander";A.textContent=`📋 ${j.toUpperCase()} → ${Y.icon} ${Y.name}`,A.className="visible guard",Je=performance.now()+1500,P=!0,L(!0)}else c==="+"||c==="="?et(.8):(c==="-"||c==="_")&&et(1.25)});const ce=new Map;let ft=0,_t=!1;e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("dblclick",()=>hi()),e.addEventListener("pointerdown",i=>{if(ce.set(i.pointerId,{x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,btn:i.button}),e.setPointerCapture(i.pointerId),ce.size>=2)_t=!0,Qe=!1;else if(i.button===0&&Vi()){Qe=!0;const c=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[x,y]=s.screenToGround(g,c,d,34);di=x,ui=y,s.updateCastTarget(x,y),P=!0;return}e.classList.add("dragging"),Re&&(Re=!1,je(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{fi=!1,s.setCursor(0,0,!1)}),e.addEventListener("pointermove",i=>{const c=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[x,y]=s.screenToGround(g,c,d,34);if(di=x,ui=y,fi=!0,s.setCursor(0,0,!1),Qe){Vi()?(s.updateCastTarget(x,y),P=!0):Qe=!1;return}const H=ce.get(i.pointerId);if(!H)return;const Y=i.clientX-H.x,j=i.clientY-H.y;if(H.x=i.clientX,H.y=i.clientY,ce.size===1&&!_t){const se=Math.hypot(i.clientX-H.startX,i.clientY-H.startY);if(H.btn===2||i.shiftKey){Ee=!1,qe=!1,Ze=0;const we=-Math.sin(g.yaw),ye=Math.cos(g.yaw),De=Math.cos(g.yaw),ae=Math.sin(g.yaw),me=g.orthoH*.0014;g.camX=Math.max(0,Math.min(s.tier.wx,g.camX-Y*we*me+j*De*me)),g.camZ=Math.max(0,Math.min(s.tier.wz,g.camZ-Y*ye*me+j*ae*me))}else _e&&se>4&&!Te&&(Te=!0,je(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),g.yaw=(g.yaw+Y*.0065+Math.PI*2)%(Math.PI*2),g.pitch=Math.max(.18,Math.min(1.42,g.pitch+j*.0055))}else if(ce.size===2){const se=Array.from(ce.values()),ge=Math.hypot(se[0].x-se[1].x,se[0].y-se[1].y);ft>0&&et(ft/Math.max(10,ge)),ft=ge}});const Yi=i=>{var d;if(Qe){Qe=!1,ce.delete(i.pointerId),ce.size<2&&(ft=0),ce.size===0&&(e.classList.remove("dragging"),_t=!1);return}const c=ce.get(i.pointerId);if(i.type==="pointerup"&&c&&c.btn===0&&!_t&&ce.size===1&&Math.hypot(i.clientX-c.startX,i.clientY-c.startY)<=5){const x=i.clientX/Math.max(1,window.innerWidth)*2-1,y=1-i.clientY/Math.max(1,window.innerHeight)*2,[H,Y]=s.screenToGround(g,x,y,34);if(i.shiftKey)s.addCrater(H,Y,22*(s.tier.wx/512),Pe),lt=H,nt=Y,pe=0,P=!0,I();else{const j=((d=s.getBloodHud())==null?void 0:d.activeRole)===2?s.elementPreset.code:-1;s.startHeroAction(H,Y,!1,j),P=!0,L(!0)}}else if(i.type==="pointerup"&&c&&c.btn===2&&Math.hypot(i.clientX-c.startX,i.clientY-c.startY)<=5){const x=i.clientX/Math.max(1,window.innerWidth)*2-1,y=1-i.clientY/Math.max(1,window.innerHeight)*2,[H,Y]=s.screenToGround(g,x,y,34);s.startHeroAction(H,Y,!0,-1),P=!0,L(!0)}if(ce.delete(i.pointerId),ce.size<2&&(ft=0),ce.size===0&&(e.classList.remove("dragging"),_t=!1,Te&&_e)){const x=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ce(x,.34)}};e.addEventListener("pointerup",Yi),e.addEventListener("pointercancel",Yi),e.addEventListener("wheel",i=>{i.preventDefault(),et(Math.exp(Math.max(-120,Math.min(120,i.deltaY))*.0012))},{passive:!1}),window.addEventListener("resize",()=>{ot||s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>"gpu",hasWebGpu:()=>!0,getLoadMs:()=>Math.round(t.getElapsedMs()),getGpuStats:()=>s.lastStats,getGpuTiers:()=>s.availableTiers,setMode:i=>(i==="gpu"||ut(),!0),setTier:i=>{const c=s.setTierById(i);return c&&(We(),I()),c},setFx:i=>{s.setFxPreset(i),pe=1.2,P=!0,I()},addCrater:(i,c,d)=>{const x=i??g.camX,y=c??g.camZ;s.addCrater(x,y,d??22*(s.tier.wx/512),Pe),lt=x,nt=y,pe=0,P=!0,I()},clearCraters:()=>{s.clearCraters(),P=!0,L(!0),I()},setTod:i=>{s.setTod(i),I()},setWeather:i=>{s.setWeather(i),P=!0,I()},setMap:i=>{s.setMap(i),P=!0,I()},setTactics:i=>{s.setTactics(i),I()},setElement:i=>{s.setElementCode(i),I()},nextTurn:()=>{const i=s.nextTurn(Pe);return P=!0,I(),i},undo:()=>{const i=s.undo();return i&&(P=!0,I()),i},hasBloodWasm:()=>s.hasBloodWasm,getBloodHud:()=>s.getBloodHud(),getBloodUnits:()=>s.getBloodUnits(),selectHero:i=>{const c=s.selectHero(i);return c&&ve(),c},getCameraState:()=>({x:g.camX,z:g.camZ,orthoH:g.orthoH,panning:Ee}),setBulletTime:i=>{const c=s.setBulletTime(i);return P=!0,L(!0),c},toggleBulletTime:()=>{const i=s.toggleBulletTime();return P=!0,L(!0),i},setCameraShake:i=>{ke=i,i||(xe=0,dt=0),I()},getCameraShakeState:()=>({enabled:ke,trauma:xe,lastMag:dt}),setStrategy:(i,c)=>s.setCommanderStrategy(i,c),setMoveInput:(i,c,d=0,x=0)=>s.setMoveInput(i,c,d,x),queueMoveEdge:i=>s.queueMoveEdge(i),startAction:(i,c,d=!1,x=-1)=>s.startHeroAction(i,c,d,x),castMagic:(i,c,d)=>s.castHeroMagic(i,c,d),updateCastTarget:(i,c)=>s.updateCastTarget(i,c),getMagicTargetWorld:()=>s.getActiveMagicTargetWorld(),rewindSand:()=>s.rewindSand(),setSandboxMode:i=>ni(i),toggleDummy:()=>(Ke=s.toggleSandboxDummy(),Ke),setTuning:i=>{Object.assign(Q,i),Gt(),s.setHeroTuning(Q)},getTimelineMeta:()=>s.readTimelineMeta(),scrubTimeline:i=>{const c=s.scrubTimeline(i);return c>=0&&(de.value=String(c),L(!0)),c},rewindToTimeline:i=>s.rewindToTimeline(i),setFastForward:i=>{s.setEnemyFastForward(i),L(!0)},moveUnit:(i,c)=>s.commandMoveToWorld(i,c),setTriGrid:i=>s.setTriGridEnabled(i),setTriGridLines:i=>s.setTriGridLines(i),setIsoSnap:i=>{if(_e=i,i){const c=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Ce(c,.01)}},setGpuOrthoH:i=>{g.orthoH=i,le=i},getTriInfo:()=>s.triRenderInfo,runBench:()=>pi()},e.style.display="block",S.style.display="flex",J.style.display=a.sandboxParam?"none":"flex",q.style.display="flex",We(),I(),L(!0),Hi(),t.setProgress(96,"Rendering first voxel frame…",`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU HDR`,3),s.renderFrame(g,0,.016,lt,nt,15,1,!0,!0),Tt=1,P=!1,o.style.display="flex",r.style.display="flex",t.finish(`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU + Blood WASM`);let qi=performance.now();function Zi(i){if(ot||(requestAnimationFrame(Zi),Mt))return;const c=Math.min(.1,(i-qi)/1e3);qi=i,kt=kt*.9+c*1e3*.1;const d=(ie.has("d")||ie.has("arrowright")?1:0)-(ie.has("a")||ie.has("arrowleft")?1:0),x=(ie.has("s")||ie.has("arrowdown")?1:0)-(ie.has("w")||ie.has("arrowup")?1:0),y=s.tier,H=(ie.has("shift")?Ps:0)|(ie.has(" ")?Ts:0)|(ie.has("c")||ie.has("control")?Is:0)|(ie.has("f")||ci?Ls:0);if(d!==0||x!==0){const N=-Math.sin(g.yaw),ee=Math.cos(g.yaw),Oe=Math.cos(g.yaw),Me=Math.sin(g.yaw);s.setMoveInput(d*N-x*Oe,d*ee-x*Me,H,0)}else s.setMoveInput(0,0,H,0);if(Re){Ye=Math.min(1,Ye+c/Math.max(.05,Ui));const N=1-Math.pow(1-Ye,3);g.yaw=(Li+Kt*N+Math.PI*2)%(Math.PI*2),g.pitch=Jt+(Xe-Jt)*N,Ye>=1&&(g.yaw=Pt,g.pitch=Xe,Re=!1,Te=!1,je(!1))}{Pe+=c,pe+=c;const N=4.2*(y.wx/512);pe>N&&(pe=0)}const Y=s.drainCameraImpulses();if(ke&&Y.length>0)for(const N of Y)xe=Math.min(1,xe+N.trauma),Math.hypot(N.dirX,N.dirZ)>.05&&(Ei=N.dirX,Wi=N.dirZ),ct=0;let j=g;if(ke&&xe>.005){ct+=c;const N=xe*xe*7.5*(y.wx/512);dt=N;const ee=Math.cos(ct*38)*.65,Oe=Math.sin(ct*71.3+1.1)*.35,Me=Math.cos(ct*63.7+2.4)*.35,pt=(Ei*ee+Oe)*N,Ae=(Wi*ee+Me)*N;j={...g,camX:g.camX+pt,camZ:g.camZ+Ae},xe=Math.max(0,xe-c*2.9)}else dt=0;const se=15+pe*78,ge=P||s.fxPreset.mode>0||s.weatherLabel!=="OFF";P=!1;const we=Tt%30===0;if(s.renderFrame(j,Pe,c,lt,nt,se,1,ge,we),ne&&Ie.length>1&&(li+=c,li>=.22)){li-=.22;const N=(parseInt(de.value,10)||0)+1;N>=Ie.length?ne=!1:(de.value=String(N),s.scrubTimeline(N),P=!0)}const ye=s.getBloodHud();if(ye&&ye.activeSide===0&&!ue&&ye.selectedIdx!==ii&&ve(),Ee){if(qe&&!ue){const Ae=s.getActiveHeroWorldPos();Ae&&(Ct=Ae[0],It=Ae[1])}ti+=c;const N=Math.min(1,ti/Math.max(.05,Ri)),ee=N*N*(3-2*N),Oe=1-Math.pow(1-N,3.6),Me=.25*ee+.75*Oe;g.camX=Qt+(Ct-Qt)*Me,g.camZ=ei+(It-ei)*Me;const pt=le+Math.sin(N*Math.PI)*Ze;g.orthoH+=(pt-g.orthoH)*(1-Math.exp(-16*c)),N>=1&&(g.camX=Ct,g.camZ=It,Ee=!1,qe=!1,Ze=0)}else if(g.orthoH+=(le-g.orthoH)*(1-Math.exp(-14*c)),s.isTimeFlowing&&!ue&&(!ye||ye.activeSide===0)){const N=s.getActiveHeroWorldPos();if(N){const ee=1-Math.exp(-7.5*c);g.camX+=(N[0]-g.camX)*ee,g.camZ+=(N[1]-g.camZ)*ee}}Tt++,Hi(),L();const De=Math.round(1e3/Math.max(.1,kt));m.textContent=`${De} FPS`;const ae=s.lastStats,me=s.getResolution(),Lt=ae.solidVoxels>0?`${(ae.solidVoxels/1e6).toFixed(2)}M`:`${(ae.totalCells*.2/1e6).toFixed(1)}M`,xi=ae.stampedVoxels>0?`${(ae.stampedVoxels/1e6).toFixed(2)}M`:"—",mt=ae.fxVoxels>0?`${(ae.fxVoxels/1e3).toFixed(0)}k`:"—";Tt%30===1&&I();const O=s.getBloodHud(),Z=O?`🩸 SIMULTANEOUS ACTION-TIME BLOOD: R${O.round}  |  ${O.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(O.timeLeftMs/1e3).toFixed(1)}s/${(O.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(O.activeTurnStamMs/1e3).toFixed(1)}s/${(O.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${O.sandCharges}/${O.sandMax}
`:"",$=s.triRenderInfo,ht=$.active?`TRI-GRID 1x (${Math.round($.cols*$.rows/1e3)}k tris vs ${Math.round(me.w*me.h/1e3)}k px)`:Te?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";f.textContent=`⚡ WEBGPU 6-PASS HDR + ${ht}  |  ${De} FPS (${kt.toFixed(1)} ms)  |  ${me.w}×${me.h}
`+Z+`Volume: ${y.wx}×${y.wy}×${y.wz} (${(ae.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Lt} vox  |  Knights+Str: ${xi} vox  |  FX: ${mt}
VRAM: ${ae.vramMiB} MiB (${ae.activeBricks.toLocaleString()}/${ae.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${_e?"LOCKED":"FREE"}
WASD: Move (Real-Time)  |  [T] Bullet-Time (Move=0.24× Slow-Mo, Stop=Freeze)  |  Space: Jump/2×/Fly  |  Z: Roll
Click/J: Run-and-Slash  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic (Drag Target)  |  [1-3] Switch`+(Ft?`
${Ft}`:"")}requestAnimationFrame(Zi)}async function js(){const s=zi(),e=document.getElementById("gpu-canvas"),t=new URLSearchParams(window.location.search),a=t.get("scene"),o=t.get("mode"),n=t.get("tier"),r=t.get("fx"),f=t.get("sandbox")==="1",m=a!=="mega",v=m||o==="tri2d"||o==="3d"||o==="2d";s.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":f?"🧪 SANDBOX LAB · 1-KNIGHT TUNING":"⚔️ SKYBRIDGE BASTION · VOXEL SRPG");const _=async z=>{const S=document.getElementById("loading");S&&(S.classList.remove("fade-out"),S.style.display="flex");const h=zi();h.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":"⚔️ SKYBRIDGE BASTION · WEBGL2 TRI-2D"),h.setProgress(8,"Loading WebGL2 Tri-2D engine…",z||gt.lastInitError||"Fetching Three.js renderer",0);const{bootWebGLSession:M}=await ts(async()=>{const{bootWebGLSession:B}=await import("./webgl_session-C3ONEHCO.js");return{bootWebGLSession:B}},__vite__mapDeps([0,1,2]),import.meta.url);await M(h,null)};if(v)s.setProgress(8,"Loading WebGL2 Tri-2D engine…","Fetching Three.js chunk",0);else{const z=await gt.tryCreate(e,(S,h,M,B)=>{s.setProgress(S,h,M,B)});if(z){Zs(z,e,s,{tierParam:n,fxParam:r,sandboxParam:f,onSwitchToWebGL:S=>{_(S).catch(h=>s.fail(String(h)))}});return}s.setProgress(10,"Switching to WebGL2 Tri-2D fallback…",gt.lastInitError||"WebGPU unavailable",0)}const{bootWebGLSession:u}=await ts(async()=>{const{bootWebGLSession:z}=await import("./webgl_session-C3ONEHCO.js");return{bootWebGLSession:z}},__vite__mapDeps([0,1,2]),import.meta.url);await u(s,null)}js().catch(s=>{zi().fail(String(s)),console.error(s)});export{Ms as C,as as D,Le as H,is as I,Fs as M,ze as S,gt as W,ss as a,Gs as b,As as c,Cs as d,Ps as e,Ts as f,Is as g,Ls as h};
