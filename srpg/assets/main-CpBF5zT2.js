const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl_session-BxvEqghv.js","./shaders-Dloa3xct.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var Qi=Object.defineProperty;var es=(s,e,t)=>e in s?Qi(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var o=(s,e,t)=>es(s,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";const ts="modulepreload",is=function(s,e){return new URL(s,e).href},Ti={},Ii=function(e,t,a){let c=Promise.resolve();if(t&&t.length>0){let r=function(_){return Promise.all(_.map(d=>Promise.resolve(d).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const f=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),x=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));c=r(t.map(_=>{if(_=is(_,a),_ in Ti)return;Ti[_]=!0;const d=_.endsWith(".css"),y=d?'[rel="stylesheet"]':"";if(!!a)for(let P=f.length-1;P>=0;P--){const S=f[P];if(S.href===_&&(!d||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${y}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":ts,d||(p.as="script"),p.crossOrigin="",p.href=_,x&&p.setAttribute("nonce",x),document.head.appendChild(p),d)return new Promise((P,S)=>{p.addEventListener("load",P),p.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${_}`)))})}))}function l(r){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=r,window.dispatchEvent(f),!f.defaultPrevented)throw r}return c.then(r=>{for(const f of r||[])f.status==="rejected"&&l(f.reason);return e().catch(l)})},ei=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Ce=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],we=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],ss={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},as=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","🌀 ROLL","🧗 MANTLE","🏊 SWIM"],rs=1,os=2,ls=4,cs=8,ns=16,ds=32,us=64,Ci=128,Gi=256,Ai={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class si{constructor(e,t){o(this,"e");o(this,"handle");o(this,"overlayPtr");o(this,"terrainPtr");o(this,"unitsPtr");o(this,"hudPtr");o(this,"assetMetaPtr");o(this,"assetMetaLen",0);o(this,"instOutPtr");o(this,"sumOutPtr");o(this,"lightsOutPtr");o(this,"evOutPtr");o(this,"impactOutPtr");o(this,"tlMetaPtr");this.e=e,typeof e.__wasm_call_ctors=="function"&&e.__wasm_call_ctors(),this.handle=e.sim_create(t),this.overlayPtr=e.blood_alloc(256,16)>>>0,this.terrainPtr=e.blood_alloc(1024,16)>>>0,this.unitsPtr=e.blood_alloc(512*4,16)>>>0,this.hudPtr=e.blood_alloc(128,16)>>>0,this.assetMetaPtr=e.blood_alloc(320*4,16)>>>0,this.instOutPtr=e.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=e.blood_alloc(16,16)>>>0,this.lightsOutPtr=e.blood_alloc(512,16)>>>0,this.evOutPtr=e.blood_alloc(256,16)>>>0,this.impactOutPtr=e.blood_alloc(768,16)>>>0,this.tlMetaPtr=e.blood_alloc(640*4,16)>>>0}static async tryLoad(e,t=0){try{const a=await fetch(e);if(!a.ok)return null;const c=await a.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(c,{}),r=l.exports;return!r.sim_create||!r.blood_alloc||!r.sim_step?null:new si(r,t)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(e){const t=Math.min(80,e.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,t*4);for(let c=0;c<t;c++){const l=e[c];a[c*4+0]=l.voxelOffset>>>0,a[c*4+1]=l.voxelCount>>>0,a[c*4+2]=l.originX>>>0,a[c*4+3]=l.originZ>>>0}this.assetMetaLen=t*4}reset(e){this.e.sim_reset(this.handle,e)}step(e,t,a,c=0){return this.e.sim_step(this.handle,e,t,a,c|0)|0}selectHero(e){return this.e.sim_select_hero(this.handle,e|0)!==0}setStrategy(e,t){return this.e.sim_set_strategy(this.handle,e|0,t|0)!==0}startAction(e,t,a=-1,c=!1){return this.e.sim_start_action(this.handle,e,t,a|0,c?1:0)!==0}castMagic(e,t,a){return this.e.sim_cast_magic(this.handle,e|0,t,a)!==0}castBlast(e,t,a,c){const l=this.e.sim_cast_blast(this.handle,e,t,a,c|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(e,t=0){this.e.sim_set_sandbox(this.handle,e?1:0,t|0)}setSandboxRealtime(e){this.e.sim_set_sandbox_realtime(this.handle,e?1:0)}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(e){this.e.sim_set_tuning(this.handle,e.moveSpeed,e.sprintMult,e.jumpForce,e.gravity,e.accelGround,e.dashSpeed,e.climbSpeed,e.windupScale)}readTimelineMeta(){const e=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,e*4),a=[];for(let c=0;c<e;c++){const l=c*4;a.push({idx:c,round:Math.round(t[l+0]),elapsedS:t[l+1],eventTag:Math.round(t[l+2]),selectedIdx:Math.round(t[l+3])})}return a}scrubTimeline(e){return this.e.sim_scrub_timeline(this.handle,e|0)|0}rewindToTimeline(e){return this.e.sim_rewind_to_timeline(this.handle,e|0)!==0}drainImpacts(){const e=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.impactOutPtr,e*8),a=[];for(let c=0;c<e;c++){const l=c*8;a.push({cx:t[l+0],cy:t[l+1],cz:t[l+2],dirX:t[l+3],dirZ:t[l+4],radius:t[l+5],elemCode:Math.round(t[l+6]),kind:Math.round(t[l+7])})}return a}packGpuInstances(e,t,a,c,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const r=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,e>>>0,t>>>0,a>>>0,c>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,f=this.e.memory.buffer,m=new Uint32Array(f,this.sumOutPtr,3);return{view:new Uint32Array(f,this.instOutPtr,r*8),count:r,maxVox:m[1]||128,totalVox:m[2]||0}}packGpuLights(e,t,a){return this.e.sim_pack_lights(e>>>0,t>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const e=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),a=[];for(let c=0;c<e;c++)a.push({cx:t[c*4],cz:t[c*4+1],radius:t[c*4+2],isTower:t[c*4+3]>.5});return a}drainBlasts(){const e=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),a=[];for(let c=0;c<e;c++)a.push({cx:t[c*4],cz:t[c*4+1],radius:t[c*4+2],elemCode:Math.round(t[c*4+3])});return a}readPackedGpuBuffer(e){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const t=this.e.memory.buffer,a=new Uint32Array(t,this.overlayPtr,64);e.set(a,0);const c=new Uint8Array(t,this.terrainPtr,1024);for(let l=0;l<256;l++)e[64+l]=(c[l*4+0]|c[l*4+1]<<8|c[l*4+2]<<16|c[l*4+3]<<24)>>>0}readUnits(){const e=this.e.sim_read_units(this.handle,this.unitsPtr,512),t=new Float32Array(this.e.memory.buffer,this.unitsPtr,e*16),a=[];for(let c=0;c<e;c++){const l=c*16,r=Math.round(t[l+14]),f=r>=100;a.push({posX:t[l+0],posZ:t[l+1],facingAngle:t[l+2],team:Math.round(t[l+3]),role:Math.round(t[l+4]),chp:Math.round(t[l+5]),mhp:Math.round(t[l+6]),alive:t[l+7]>.5,castRem:t[l+8],castTotal:t[l+9],castElem:Math.round(t[l+10]),maxHp:Math.round(t[l+11]),turnStamLeft:t[l+12],turnStamMax:t[l+13],isSubunit:f,commanderIdx:f?r-100:-1,cmdRating:f?0:r,strategy:Math.round(t[l+15])})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,31);const e=new Int32Array(this.e.memory.buffer,this.hudPtr,31);return{round:e[0],timeLeftMs:e[1],timeMaxMs:e[2],sandCharges:e[3],sandMax:e[4],selectedIdx:e[5],aliveHeroes:e[6],aliveEnemies:e[7],timeFlowing:e[8]!==0,activeCastRemMs:e[9],collapsedMask:e[10]>>>0,checkpointCount:e[11],activeProjectiles:e[12],activeEnemyCasts:e[13],activeCastTotalMs:e[14],activeRole:e[15],activeMoveState:e[16],activeStamina:e[17],activeAltY:e[18],activeSide:e[19],activeTurnStamMs:e[20],activeTurnStamMaxMs:e[21],activeGuardState:e[22],lastCombatEvent:e[23],combatEventSeq:e[24],parryCount:e[25],evadeCount:e[26],guardBlockCount:e[27],sandboxMode:e[28]!==0,timelineLen:e[29],replayFrameIdx:e[30]}}}const Ui=[{id:"512",label:"512×256×512 (67M · Mobile)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×192×768 (113M · Fine 1.5×)",wx:768,wy:192,wz:768,vramMiB:108},{id:"1024",label:"1024×256×1024 (268M · Ultra 2×)",wx:1024,wy:256,wz:1024,vramMiB:256}],ti=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],it=["Day","Dusk","Night","Dawn"],st=["OFF","Rain","Snow","Embers"],at=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function fs(s){try{const e=await fetch(s);if(!e.ok)return null;let t;if(s.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const F=new DecompressionStream("gzip");t=await new Response(e.body.pipeThrough(F)).arrayBuffer()}else t=await e.arrayBuffer();const a=new DataView(t),c=new Uint8Array(t);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const l=a.getUint32(8,!0),r=a.getUint32(12,!0),f=a.getUint32(16,!0),m=a.getUint32(20,!0),x=a.getUint32(24,!0),_=a.getUint32(28,!0);let d=32;const y=l*16,z=c.slice(d,d+y);d+=y;const p=[];for(let F=0;F<r;F++)p.push({voxelOffset:a.getUint32(d,!0),voxelCount:a.getUint32(d+4,!0),width:a.getUint32(d+8,!0),height:a.getUint32(d+12,!0),depth:a.getUint32(d+16,!0),originX:a.getUint32(d+20,!0),originY:a.getUint32(d+24,!0),originZ:a.getUint32(d+28,!0)}),d+=32;const P=f*4,S=c.slice(d,d+P);d+=P;const b=m*8,w=c.slice(d,d+b);d+=b;const L=[];for(let F=0;F<x;F++)L.push({frameCount:a.getUint32(d,!0),fps:a.getUint32(d+4,!0)}),d+=8;const k=x*_*12*16,U=c.slice(d,d+k);return{paletteBytes:z,assets:p,staticVoxelBytes:S,rigVoxelBytes:w,rigVoxelCount:m,clips:L,clipFrameBytes:U}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const _s=`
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
`,ms=`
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
`,hs=`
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
`,ps=`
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
`,xs=`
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

  // Subtle Time-Frozen cool tactical tint (when stopped) + Golden Sands-of-Time Rewind wash!
  let is_flowing = bitcast<f32>(tactical_masks[3u]) > 0.5;
  if (!is_flowing) {
    let luma_f = dot(hdr_color, vec3<f32>(0.2126, 0.7152, 0.0722));
    hdr_color = mix(hdr_color, vec3<f32>(luma_f * 0.88, luma_f * 0.96, luma_f * 1.12), 0.14);
  }
  let rflash = clamp(bitcast<f32>(tactical_masks[63u]) - floor(bitcast<f32>(tactical_masks[63u])), 0.0, 0.99);
  if (rflash > 0.02) {
    hdr_color = mix(hdr_color, hdr_color * vec3<f32>(1.35, 1.08, 0.55) + vec3<f32>(0.32, 0.22, 0.04), rflash * 0.75);
  }

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
}
`,bs=`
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
`,vs=`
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
`,gs=`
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
`,ws=`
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
`,ys=`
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
`;function Li(s,e,t,a){return(s&3|(e&255)<<8|(t&255)<<16|(a&255)<<24)>>>0}function zs(s,e,t){return(s&255|(e&255)<<8|(t&255)<<16)>>>0}const xe=class xe{constructor(e,t,a,c,l,r,f,m,x,_,d,y,z,p,P,S,b,w){o(this,"canvas");o(this,"adapterName");o(this,"maxStorageMiB");o(this,"availableTiers");o(this,"hasRealAssets");o(this,"hasBloodWasm");o(this,"onFatalError",null);o(this,"fatalTriggered",!1);o(this,"surfaceErrCount",0);o(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);o(this,"device");o(this,"bloodSim");o(this,"context");o(this,"canvasFormat");o(this,"fxPipe");o(this,"fluidPipe");o(this,"stampPipe");o(this,"particlesPipe");o(this,"renderPipe");o(this,"triResolvePipe");o(this,"bloomHPipe");o(this,"bloomVPipe");o(this,"postPipe");o(this,"blitPipe");o(this,"sampler");o(this,"pack");o(this,"uniformBuf");o(this,"fluidSeedUniformBuf");o(this,"fluidBlastUniformBuf");o(this,"fluidStepUniformBuf");o(this,"stampUniformBuf");o(this,"particleHarvestUniformBuf");o(this,"particleStepUniformBuf");o(this,"bloomDimsBuf");o(this,"postUniformBuf");o(this,"statsBuf");o(this,"statsReadBuf");o(this,"paletteBuf");o(this,"staticVoxBuf");o(this,"rigVoxBuf");o(this,"clipFramesBuf");o(this,"instancesBuf");o(this,"lightsBuf");o(this,"cratersBuf");o(this,"particlesBuf");o(this,"tacticalMasksBuf");o(this,"statsZero",new Uint32Array(4));o(this,"statsPending",!1);o(this,"voxelBuf");o(this,"brickBuf");o(this,"heightBuf");o(this,"fluidABuf");o(this,"fluidBBuf");o(this,"hdrTex");o(this,"triHdrTex");o(this,"bloomATex");o(this,"bloomBTex");o(this,"outTex");o(this,"triTexW",0);o(this,"triTexH",0);o(this,"fxBindGroupA");o(this,"fxBindGroupB");o(this,"fluidSeedBG");o(this,"fluidBlastBG_AB");o(this,"fluidBlastBG_BA");o(this,"fluidStepBG_AB");o(this,"fluidStepBG_BA");o(this,"stampBindGroup");o(this,"particlesHarvestBindGroup");o(this,"particlesStepBindGroup");o(this,"renderBindGroup");o(this,"renderTriBindGroup");o(this,"triResolveBindGroup");o(this,"bloomHBindGroup");o(this,"bloomVBindGroup");o(this,"postBindGroup");o(this,"blitBindGroup");o(this,"texW",0);o(this,"texH",0);o(this,"halfW",0);o(this,"halfH",0);o(this,"tierIdx",0);o(this,"fxPresetIdx",4);o(this,"todIdx",0);o(this,"weatherIdx",0);o(this,"mapIdx",0);o(this,"tacticalOn",!0);o(this,"triGridEnabled",!0);o(this,"triGridLines",!1);o(this,"lastTriActive",!1);o(this,"lastTriCols",0);o(this,"lastTriRows",0);o(this,"uniformF32",new Float32Array(104));o(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));o(this,"fluidSeedF32",new Float32Array(12));o(this,"fluidBlastF32",new Float32Array(12));o(this,"fluidStepF32",new Float32Array(12));o(this,"stampUniformU32",new Uint32Array(8));o(this,"particleHarvestF32",new Float32Array(24));o(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));o(this,"particleStepF32",new Float32Array(24));o(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));o(this,"bloomDimsF32",new Float32Array(4));o(this,"postUniformF32",new Float32Array(4));o(this,"instancesBufCpu",new Int32Array(384*8));o(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));o(this,"lightsBufCpu",new Float32Array(128));o(this,"cratersBufCpu",new Float32Array(128));o(this,"tacticalMasksCpu",new Uint32Array(320));o(this,"elemIdx",0);o(this,"hoverPreviewDmg",0);o(this,"craters",[]);o(this,"craterSnapshots",[]);o(this,"pendingBolts",[]);o(this,"nextAmbientBoltS",0);o(this,"craterRing",0);o(this,"collapsedMask",0);o(this,"cursorX",256);o(this,"cursorZ",256);o(this,"cursorActive",!1);o(this,"pendingBurstX",256);o(this,"pendingBurstZ",256);o(this,"pendingBurstRad",24);o(this,"pendingBurstPhase",-1);o(this,"pendingBurstDirX",0);o(this,"pendingBurstDirZ",0);o(this,"pendingBurstDirStr",0);o(this,"pendingBurstKind",4);o(this,"pendingBurstSlots",3072);o(this,"activeShockwaves",[]);o(this,"burstRingIdx",0);o(this,"fluidFlip",0);o(this,"fluidNeedsSeed",!0);o(this,"pendingFluidBlast",!1);o(this,"pendingFluidBlastElem",0);o(this,"fluidActiveFrames",90);o(this,"tacUnits",[]);o(this,"selectedUnitIdx",0);o(this,"movePath",[]);o(this,"pathStep",0);o(this,"moveInputX",0);o(this,"moveInputZ",0);o(this,"moveFlagsHeld",0);o(this,"moveFlagsEdge",0);o(this,"battleTimeS",0);o(this,"lastTimeFlowing",!1);o(this,"enemyFastForward",!1);o(this,"rewindFlash",0);o(this,"forceWorldSyncFrames",4);o(this,"lastStampedVox",0);o(this,"f32Scratch",new Float32Array(1));o(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));o(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=t,this.context=a,this.canvasFormat=c,this.adapterName=l,this.maxStorageMiB=r,this.pack=b,this.bloodSim=w,this.hasRealAssets=b!==null,this.hasBloodWasm=w!==null,this.availableTiers=Ui.filter(F=>F.vramMiB<=r),this.availableTiers.length===0&&(this.availableTiers=[Ui[0]]),this.fxPipe=f,this.fluidPipe=m,this.stampPipe=x,this.particlesPipe=_,this.renderPipe=d,this.triResolvePipe=y,this.bloomHPipe=z,this.bloomVPipe=p,this.postPipe=P,this.blitPipe=S,this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=t.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=t.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=t.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const L=(F,G)=>{const I=F&&F.byteLength>0?F.byteLength:G,O=t.createBuffer({size:I,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return F&&F.byteLength>0&&t.queue.writeBuffer(O,0,F.buffer,F.byteOffset,F.byteLength),O};this.paletteBuf=L(b?b.paletteBytes:null,4096),this.staticVoxBuf=L(b?b.staticVoxelBytes:null,64),this.rigVoxBuf=L(b?b.rigVoxelBytes:null,64),this.clipFramesBuf=L(b?b.clipFrameBytes:null,64),this.instancesBuf=t.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=t.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=t.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&b&&this.bloodSim.uploadAssetMeta(b.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight);const U=!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&this.availableTiers.length>=2?1:0;this.setTier(U)}static async tryCreate(e,t){if(xe.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return xe.lastInitError="WebGPU unavailable in this browser",null;let a=null;try{t==null||t(8,"Loading Blood WASM & sculpted voxel rigs…","srpg_sim.wasm (126 KB) + srpg_pack.bin.gz (28 KB)",0);let c=0;const l=H=>{c++,t==null||t(8+c*6,"Loading engine runtime…",`${H} ready (${c}/3)`,0)},[r,f,m]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}).then(H=>(l("GPU adapter"),H)),fs("./srpg_pack.bin.gz").then(H=>(l("12-bone rigs"),H)),si.tryLoad("./srpg_sim.wasm",0).then(H=>(l("Blood WASM"),H))]);if(!r)return xe.lastInitError="No WebGPU adapter available",null;const x=64*1024*1024;if(r.limits.maxStorageBufferBindingSize<x||r.limits.maxBufferSize<x||r.limits.maxStorageBuffersPerShaderStage<8)return xe.lastInitError=`Adapter limits too small (storage=${Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${r.limits.maxStorageBuffersPerShaderStage})`,null;t==null||t(28,"Opening WebGPU device…","Requesting high-performance GPU queue",1);const _=Math.min(r.limits.maxStorageBufferBindingSize,256*1024*1024),d=Math.min(r.limits.maxBufferSize,256*1024*1024);a=await r.requestDevice({requiredLimits:{maxStorageBufferBindingSize:_,maxBufferSize:d}});const y=e.getContext("webgpu");if(!y)return xe.lastInitError="Failed to acquire WebGPU canvas context",a.destroy(),null;const z=navigator.gpu.getPreferredCanvasFormat();y.configure({device:a,format:z,alphaMode:"premultiplied"});const p=r.info,P=(p==null?void 0:p.description)||(p==null?void 0:p.device)||(p==null?void 0:p.vendor)||"WebGPU Hardware",S=Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024)),b=a,w=async(H,re)=>{const te=b.createShaderModule({label:H,code:re});if(typeof te.getCompilationInfo=="function"){const ot=(await te.getCompilationInfo()).messages.filter(Ue=>Ue.type==="error");if(ot.length>0){const Ue=ot.map(Le=>`${Le.type}@L${Le.lineNum}:${Le.linePos} ${Le.message}`).join(" | ");throw new Error(`[${H}] ${Ue}`)}}return te};let L=0;const k=10,U=H=>{L++,t==null||t(30+Math.round(L/k*52),`Compiling WebGPU shaders (${L}/${k})…`,H,1)},F=async(H,re)=>{try{const te=await w(H,re),Be=await b.createComputePipelineAsync({label:H,layout:"auto",compute:{module:te,entryPoint:"main"}});return U(H),Be}catch(te){const Be=te instanceof Error?te.message:String(te);throw new Error(Be.startsWith(`[${H}]`)?Be:`[${H}] ${Be}`)}},G=async()=>{try{const H=await w("blit",ys),re=await b.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:H,entryPoint:"vs"},fragment:{module:H,entryPoint:"fs",targets:[{format:z}]},primitive:{topology:"triangle-list"}});return U("blit"),re}catch(H){const re=H instanceof Error?H.message:String(H);throw new Error(re.startsWith("[blit]")?re:`[blit] ${re}`)}};t==null||t(30,"Compiling WebGPU shaders (0/10)…","Parallel pipeline compilation",1);const[I,O,h,M,A,X,q,j,E,N]=await Promise.all([F("world_fx",ms),F("fluid_sim",_s),F("stamp_units",hs),F("particles_sim",ps),F("voxel_render",xs),F("tri_resolve",bs),F("bloom_h",vs),F("bloom_v",gs),F("post_composite",ws),G()]);t==null||t(86,"Allocating VRAM voxel world…","Uploading 12-bone rigs & seeding Skybridge Bastion",2),b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory");const R=new xe(e,b,y,z,P,S,I,O,h,M,A,X,q,j,E,N,f,m),K=await b.popErrorScope(),be=await b.popErrorScope();if(K||be){const H=(be||K).message;return xe.lastInitError=H,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",H),b.destroy(),null}return b.addEventListener("uncapturederror",H=>{var te;const re=((te=H.error)==null?void 0:te.message)||"Uncaptured WebGPU error";R.triggerFatal(`WebGPU error: ${re}`)}),b.lost.then(H=>{H.reason!=="destroyed"&&R.triggerFatal(`WebGPU device lost: ${H.message||H.reason}`)}),R}catch(c){const l=c instanceof Error?c.message:String(c);if(xe.lastInitError=l,console.warn("[webgpu] Init failed, falling back to WebGL2:",c),a)try{a.destroy()}catch{}return null}}triggerFatal(e){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",e),this.onFatalError&&this.onFatalError(e))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(e){this.triggerFatal(`Context configure failed: ${e}`)}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],t=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,c]of e)this.tacUnits.push({team:0,tileX:a,tileZ:c,posX:a*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,c]of t)this.tacUnits.push({team:1,tileX:a,tileZ:c,posX:a*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,t){if(e<1||t<1||e>=31||t>=31)return 99;const a=this.tier.wx/512,c=(e*16+8)*a,l=(t*16+8)*a;for(const r of this.craters){const f=c-r.cx,m=l-r.cz,x=f*f+m*m;if(x<(r.radius*.58)**2)return 99;if(x<(r.radius*1.08)**2)return 2}if(this.mapIdx===0){const r=e*16+8-256,f=t*16+8-256,m=r*r+f*f,x=Math.abs(r)<18||Math.abs(f)<18;if(m>14884&&m<21904&&!x||Math.abs(r)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const e=this.bloodSim.readHud();for(this.collapsedMask=e.collapsedMask,this.lastTimeFlowing=e.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<e.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(e=>({...e})))}pushVisualCrater(e,t,a,c,l){const r={cx:e,cz:t,radius:a,bornTimeS:Math.max(.01,c),isLightning:l===2};if(this.craters.length<32?this.craters.push(r):this.craters[this.craterRing%32]=r,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=t,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),l===2&&a>=18){const f=this.tier.wx/512,m=[.09,.19,.3,.42];for(let x=0;x<m.length;x++){const _=x*1.57+(e+t)*.037,d=(24+x*10)*f,y=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(_)*d)),z=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(_)*d));this.pendingBolts.push({cx:y,cz:z,radius:(8+x%2*1.5)*f,fireAtS:this.battleTimeS+m[x]})}}}spawnShockwave(e,t,a,c,l){const r=this.tier.wx/512;let f=22*r,m=210*r,x=0,_=1.05;c===0?(f=(l===2?26:19)*r,m=195*r,x=l===2?1:0,_=l===2?1.35:.95):c===1?(f=24*r,m=225*r,x=0,_=1.05):c===2?(f=18*r,m=215*r,x=l===3?3:0,_=.92):c===3?(f=46*r,m=260*r,x=0,_=1.25):(f=112*r,m=340*r,x=l===1?2:l===3?3:0,_=1.55),this.activeShockwaves.push({cx:e,cy:t,cz:a,maxRad:f,ageS:0,speed:m,colorCode:x,strength:_}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(e){if(!this.bloodSim)return;const t=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const r of a)this.pushVisualCrater(r.cx*t,r.cz*t,r.radius*t,e,0),this.spawnShockwave(r.cx*t,36,r.cz*t,4,0);const c=this.bloodSim.drainBlasts();for(const r of c)this.pushVisualCrater(r.cx*t,r.cz*t,r.radius*t,e,r.elemCode);const l=this.bloodSim.drainImpacts();for(const r of l){this.spawnShockwave(r.cx*t,r.cy,r.cz*t,r.kind,r.elemCode);const f=Math.hypot(r.dirX,r.dirZ);this.pendingBurstX=r.cx*t,this.pendingBurstZ=r.cz*t,this.pendingBurstRad=Math.max(7,r.radius*t*(r.kind>=4?1:.65)),this.pendingBurstDirX=f>.05?r.dirX/f:0,this.pendingBurstDirZ=f>.05?r.dirZ/f:0,this.pendingBurstDirStr=f>.05?r.kind===1?.78:r.kind===2?.85:.45:0,this.pendingBurstKind=r.kind,this.pendingBurstSlots=r.kind===0?128:r.kind===1?288:r.kind===2?384:r.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(e,t,a=0,c=0){this.moveInputX=e,this.moveInputZ=t,this.moveFlagsHeld=a,this.moveFlagsEdge|=c}queueMoveEdge(e){this.moveFlagsEdge|=e,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(e){if(!this.bloodSim)return!1;const t=this.bloodSim.selectHero(e);return t&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),t}setCommanderStrategy(e,t){if(!this.bloodSim)return!1;const a=this.bloodSim.setStrategy(e,t);return a&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),a}cycleCommanderStrategy(e){var l;if(!this.bloodSim)return 0;const c=((((l=this.bloodSim.readUnits()[e])==null?void 0:l.strategy)??0)+1)%we.length;return this.setCommanderStrategy(e,c),c}cycleHero(e=1){var l;if(!this.bloodSim)return 0;const t=this.bloodSim.readUnits(),a=this.bloodSim.readHud().selectedIdx,c=Ce.length;for(let r=1;r<=c;r++){const f=((a+e*r)%c+c)%c;if((l=t[f])!=null&&l.alive&&this.selectHero(f))return f}return a}startHeroAction(e,t,a=!1,c=-1){if(!this.bloodSim)return!1;const l=this.tier.wx/512,r=Ce.length;if(!a){const m=this.bloodSim.readHud();if(m.activeSide===0&&m.activeCastRemMs<=0){const x=this.bloodSim.readUnits();for(let _=0;_<Math.min(r,x.length);_++){const d=x[_];if(!d.alive||_===m.selectedIdx)continue;if(Math.hypot(d.posX*l-e,d.posZ*l-t)<=14*l)return this.selectHero(_)}}}const f=this.bloodSim.startAction(e/l,t/l,c,a);return f&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),f}castHeroMagic(e,t,a){if(!this.bloodSim)return!1;const c=this.tier.wx/512,l=this.bloodSim.castMagic(e,t/c,a/c);return l&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),l}setSandboxMode(e){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(e,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(e){this.bloodSim&&this.bloodSim.setSandboxRealtime(e)}toggleSandboxDummy(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),e}setHeroTuning(e){this.bloodSim&&this.bloodSim.setTuning(e)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(e){if(!this.bloodSim)return-1;const t=this.bloodSim.scrubTimeline(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}rewindToTimeline(e){return!this.bloodSim||!this.bloodSim.rewindToTimeline(e)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const e=this.bloodSim.readHud(),a=this.bloodSim.readUnits()[e.selectedIdx];if(!a)return null;const c=this.tier.wx/512;return[a.posX*c,a.posZ*c]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(e){this.enemyFastForward=e}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(e,t){return this.startHeroAction(e,t,!1,-1)}stepTacticalUnits(e){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-e*1.9)),!this.bloodSim)return!1;const t=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const c=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let l=!1;for(let r=0;r<c;r++){const f=this.bloodSim.step(e,this.moveInputX,this.moveInputZ,r===0?t:this.moveFlagsHeld);if((f&1)!==0&&(l=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,e))),(f&2)!==0)break}return this.lastTimeFlowing=l,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),l}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return ti[this.fxPresetIdx]}get todLabel(){return it[this.todIdx]}get weatherLabel(){return st[this.weatherIdx]}get mapLabel(){return at[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(e){this.triGridEnabled=e}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(e){this.triGridLines=e}get elementPreset(){return ei[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%ei.length,this.elementPreset}setElementCode(e){const t=ei.findIndex(a=>a.code===e);t>=0&&(this.elemIdx=t)}nextTurn(e=0){if(!this.bloodSim)return 1;const t=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const t=this.craterSnapshots.pop();this.craters=t.map(a=>({...a}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(t=>({...t})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%ti.length,this.fxPreset}setFxPreset(e){const t=ti.findIndex(a=>a.id===e);t>=0&&(this.fxPresetIdx=t)}cycleTod(){return this.todIdx=(this.todIdx+1)%it.length,this.todLabel}setTod(e){this.todIdx=(e%it.length+it.length)%it.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%st.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%st.length+st.length)%st.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%at.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%at.length+at.length)%at.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const t=this.availableTiers.findIndex(a=>a.id===e);return t<0?!1:(this.setTier(t),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const t=this.tier,a=t.wx>>>3,c=t.wy>>>3,l=t.wz>>>3,r=a*c*l,f=r*512,m=(r+a*l)*4,x=t.wx*t.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:r,totalCells:t.wx*t.wy*t.wz,vramMiB:Math.round((f+m+x+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,t,a,c=34){const l=Math.cos(e.pitch),r=Math.sin(e.pitch),f=Math.cos(e.yaw),m=Math.sin(e.yaw),x=l*f,_=-r,d=l*m,y=-m,z=f,p=-z*_,P=z*x-y*d,S=y*_,b=this.texW/Math.max(1,this.texH),w=e.orthoH*.5,L=this.tier.wx*1.05,k=e.camX-x*L+y*(t*w*b)+p*(a*w),U=e.camY-_*L+P*(a*w),F=e.camZ-d*L+z*(t*w*b)+S*(a*w),G=_<-.01?(c-U)/_:L;return[Math.max(8,Math.min(this.tier.wx-8,k+x*G)),Math.max(8,Math.min(this.tier.wz-8,F+d*G))]}setCursor(e,t,a){this.cursorX=e,this.cursorZ=t,this.cursorActive=a,this.hoverPreviewDmg=0}addCrater(e,t,a,c,l){this.pushCraterSnapshot();const r=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(e,t,a,c,r);const f=this.tier.wx/512;if(r===2){const m=[.09,.19,.3,.42,.55];for(let x=0;x<m.length;x++){const _=x*1.2566+(e+t)*.037+Math.sin(c+x)*.4,d=(28+x*12)*f,y=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(_)*d)),z=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(_)*d));this.pendingBolts.push({cx:y,cz:z,radius:(8+x%3*1.4)*f,fireAtS:c+m[x]})}}if(this.bloodSim){this.bloodSim.castBlast(e/f,t/f,a/f,r),this.drainBloodEvents(c),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*f-e,m.posZ*f-t)<=a*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,t){const a=this.isMobileDevice?1:1.5,c=Math.min(window.devicePixelRatio||1,a),l=Math.max(64,Math.floor(e*c)),r=Math.max(64,Math.floor(t*c));if(l===this.texW&&r===this.texH)return;this.texW=l,this.texH=r,this.halfW=Math.max(32,l>>>1),this.halfH=Math.max(32,r>>>1),this.canvas.width=l,this.canvas.height=r,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const f=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[l,r,1],format:"rgba16float",usage:f}),!this.triHdrTex){const m=this.isMobileDevice?512:1024;this.triTexW=m,this.triTexH=m,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:f})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.outTex=this.device.createTexture({size:[l,r,1],format:"rgba8unorm",usage:f}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),t=this.bloomATex.createView(),a=this.bloomBTex.createView(),c=this.outTex.createView(),l=m=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:m}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const r=(m,x,_)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:m}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:_}}]});this.fluidSeedBG=r(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=r(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=r(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=r(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=r(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:e},{binding:7,resource:{buffer:this.uniformBuf}}]});const f=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:f},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:e},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:t},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:a},{binding:2,resource:c},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:c},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,t=Math.min(32,this.craters.length);for(let a=0;a<t;a++){const c=this.craters[a];e[a*4+0]=c.cx,e[a*4+1]=c.cz,e[a*4+2]=c.radius,e[a*4+3]=c.isLightning?-Math.max(.01,c.bornTimeS):c.bornTimeS}t>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,t*16)}buildAndUploadInstances(e){const t=this.pack;if(!t)return{count:0,maxVox:0};const a=this.tier,c=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const k=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,c,e);return this.lastStampedVox=k.totalVox,this.lastStats.stampedVoxels=k.totalVox,k.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,k.view.buffer,k.view.byteOffset,k.view.byteLength),this.stampUniformU32[0]=k.count,this.stampUniformU32[1]=k.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:k.count,maxVox:k.maxVox}}const l=a.wx>>>1,r=a.wz>>>1,f=a.wx/512,m=a.wy>=256?1:2,x=this.instancesBufCpu,_=this.instancesBufU32;let d=0,y=128,z=0;const p=(k,U,F,G,I,O,h,M)=>{if(d>=384)return;const A=d*8;x[A+0]=k|0,x[A+1]=U|0,x[A+2]=F|0,_[A+3]=G>>>0,_[A+4]=I>>>0,_[A+5]=O>>>0,_[A+6]=h>>>0,_[A+7]=M>>>0,h>y&&(y=h),z+=h,d++},P=(k,U,F,G,I,O,h,M)=>{const A=15+k%3*16+U%16;if(A>=t.assets.length)return;const X=t.assets[A];p(Math.round(G),I,Math.round(O),Li(h,M,0,0),1,X.voxelOffset,X.voxelCount,zs(F,0,0))},S=(k,U,F,G,I)=>{if(k>=t.assets.length)return;const O=t.assets[k],h=I>1?128|I:1;p(Math.round(U*f),0,Math.round(F*f),Li(G,h,O.originX,O.originZ),2,O.voxelOffset,O.voxelCount,0)},b=Math.floor(e*10);P(1,b,2,l,0,r,2,m),P(0,b+4,0,l-38*f,0,r-32*f,2,m),P(0,b+8,0,l+38*f,0,r-32*f,2,m),P(2,b+2,1,l-32*f,0,r+38*f,1,m),P(2,b+10,1,l+32*f,0,r+38*f,3,m),t.assets.length>=14&&(S(6,256,360,0,3),S(6,256,152,2,3),S(7,152,256,1,3),S(7,360,256,3,3),S(5,188,362,0,2),S(5,324,362,0,2),S(5,188,150,2,2),S(5,324,150,2,2),S(11,206,306,0,3),S(11,306,306,0,3),S(11,206,206,0,3),S(11,306,206,0,3),S(12,178,322,0,2),S(12,334,322,0,2),S(12,178,190,0,2),S(12,334,190,0,2),S(9,112,384,0,2),S(9,400,384,1,2),S(9,112,128,2,2),S(9,400,128,3,2),S(13,148,330,0,2),S(13,364,330,0,2));for(let k=0;k<this.tacUnits.length;k++){const U=this.tacUnits[k];if(U.hp<=0)continue;const F=U.clipId>=2?12:7.5,G=Math.floor(e*F+k*1.7)%16,I=k===this.selectedUnitIdx?2:U.team;P(k%3,G,I,U.posX*f,0,U.posZ*f,U.rot4,2)}const w=Math.min(40,Math.floor(c/3)),L=c-w;for(let k=0;k<c;k++){const U=k<w,I=(U?k:k-w)/(U?w:L)*Math.PI*2,O=U?(76+k%2*14)*f:(190+k%3*18)*f,h=l+Math.cos(I)*O,M=r+Math.sin(I)*O,A=k%7===0?2:k%2===0?0:1,q=Math.floor(e*(U?11:8)+k*1.3)%16;P(k%3,q,A,h,0,M,k%4,2)}return this.lastStampedVox=z,this.lastStats.stampedVoxels=z,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,d*32),this.stampUniformU32[0]=d,this.stampUniformU32[1]=y,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:d,maxVox:y}}buildAndUploadLights(e){const t=this.tier;if(this.bloodSim){const _=this.bloodSim.packGpuLights(t.wx,t.wz,e);this.device.queue.writeBuffer(this.lightsBuf,0,_.buffer,_.byteOffset,_.byteLength);return}const a=t.wx*.5,c=t.wz*.5,l=t.wx/512,r=this.lightsBufCpu;let f=0;const m=(_,d,y,z,p,P,S,b)=>{const w=f*8;r[w+0]=_,r[w+1]=d,r[w+2]=y,r[w+3]=z,r[w+4]=p,r[w+5]=P,r[w+6]=S,r[w+7]=b,f++};m(a,130,c,145*l,1,.78,.25,1.55),m(a-36*l,95,c-36*l,95*l,.15,.92,1,1.35),m(a+36*l,95,c-36*l,95*l,.15,.92,1,1.35);const x=1.35+Math.sin(e*9)*.18;m(178*l,58,322*l,95*l,1,.44,.1,x),m(334*l,58,322*l,95*l,1,.44,.1,x),m(178*l,58,190*l,95*l,1,.44,.1,x),m(334*l,58,190*l,95*l,1,.44,.1,x);for(let _=0;_<9;_++){const d=e*(.65+_%3*.22)+_*.69813,y=(78+_%3*48)*l,z=a+Math.cos(d)*y,p=c+Math.sin(d)*y,P=64+Math.sin(e*2.5+_)*20,S=_%3===0?[.18,.92,1]:_%3===1?[.95,.25,1]:[1,.68,.15];m(z,P,p,85*l,S[0],S[1],S[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(e,t){const a=Math.min(2048,Math.max(256,Math.ceil(e/64)*64)),c=Math.min(2048,Math.max(256,Math.ceil(t/64)*64));a<=this.triTexW&&c<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,c),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(e,t){if(!(t!==void 0?t:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const c=Math.atan(Math.SQRT1_2),l=(e.yaw-Math.PI*.25)/(Math.PI*.5),r=Math.abs(l-Math.round(l));if(!(Math.abs(e.pitch-c)<.002&&r<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const m=Math.cos(e.pitch),x=Math.sin(e.pitch),_=Math.cos(e.yaw),d=Math.sin(e.yaw),y=-d,z=_,p=x*_,P=m,S=x*d,b=this.texW/Math.max(1,this.texH),w=e.orthoH*.5,L=w*b,k=Math.SQRT2,U=Math.sqrt(6),F=(e.camX*y+e.camZ*z)*k,G=(e.camX*p+e.camY*P+e.camZ*S)*U,I=L*k,O=w*U,h=Math.floor(F-I)-2,M=Math.ceil(F+I)+2,A=Math.floor(G-O)-2,X=Math.ceil(G+O)+2,q=Math.max(4,M-h),j=Math.max(4,X-A),E=this.texW*this.texH;return{active:q<=2048&&j<=2048&&q*j<E*.9,uCenter:F,vCenter:G,uHalf:I,vHalf:O,c0:h,r0:A,cols:q,rows:j}}writeUniforms(e,t,a,c,l,r,f,m,x){const _=this.tier,d=this.uniformF32,y=this.uniformU32,z=m!==void 0?m:this.fxPreset.mode,p=this.computeTriLattice(e,x);p.active&&this.ensureTriTexSize(p.cols,p.rows),this.lastTriActive=p.active,this.lastTriCols=p.cols,this.lastTriRows=p.rows,d[0]=e.camX,d[1]=e.camY,d[2]=e.camZ,d[3]=e.orthoH,d[4]=e.yaw,d[5]=e.pitch,d[6]=this.texW,d[7]=this.texH,d[8]=t,d[9]=r,d[10]=f,d[11]=z,d[12]=c,d[13]=.65,d[14]=l,d[15]=16,d[16]=this.cursorX,d[17]=this.cursorZ,d[18]=this.craters.length,d[19]=this.cursorActive?1:0,d[20]=this.todIdx,d[21]=this.weatherIdx,d[22]=this.mapIdx,d[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,y[24]=_.wx,y[25]=_.wy,y[26]=_.wz,y[27]=_.wx>>>3,y[28]=_.wx>>>3,y[29]=_.wy>>>3,y[30]=_.wz>>>3,y[31]=0,d[32]=p.uCenter,d[33]=p.vCenter,d[34]=p.uHalf,d[35]=p.vHalf,d[36]=p.c0,d[37]=p.r0,d[38]=p.active?p.cols:0,d[39]=p.active?p.rows:0;for(let b=0;b<8;b++){const w=40+b*8,L=this.activeShockwaves[b];L&&L.strength>.01?(d[w+0]=L.cx,d[w+1]=L.cy,d[w+2]=L.cz,d[w+3]=L.maxRad,d[w+4]=L.ageS,d[w+5]=L.speed,d[w+6]=L.colorCode,d[w+7]=L.strength):(d[w+0]=0,d[w+1]=0,d[w+2]=0,d[w+3]=1,d[w+4]=9,d[w+5]=1,d[w+6]=0,d[w+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const P=(b,w,L,k,U)=>{b[0]=L,b[1]=k,b[2]=this.mapIdx,b[3]=z,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=U,b[8]=_.wx,b[9]=_.wz,b[10]=t,b[11]=0,this.device.queue.writeBuffer(w,0,b.buffer,0,48)};this.fluidNeedsSeed&&P(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&P(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),P(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const S=(b,w,L,k)=>{b[0]=t,b[1]=a,b[2]=this.weatherIdx,b[3]=z,b[4]=this.pendingBurstX,b[5]=this.pendingBurstZ,b[6]=this.pendingBurstRad,b[7]=this.craters.length,b[8]=k,b[9]=this.burstRingIdx%120,b[10]=this.pendingBurstSlots,b[11]=0,w[12]=_.wx,w[13]=_.wy,w[14]=_.wz,w[15]=_.wx>>>3,w[16]=_.wx>>>3,w[17]=_.wy>>>3,w[18]=_.wz>>>3,w[19]=0,b[20]=this.pendingBurstDirX,b[21]=this.pendingBurstDirZ,b[22]=this.pendingBurstDirStr,b[23]=this.pendingBurstKind,this.device.queue.writeBuffer(L,0,b.buffer,0,96)};return this.pendingBurstPhase>=0&&S(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),S(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=this.todIdx===0?.2:.3,this.postUniformF32[3]=this.todIdx===2?1.24:1.04,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:p.active,triCols:p.cols,triRows:p.rows}}renderFrame(e,t,a,c,l,r,f,m,x){if(this.fatalTriggered)return;const _=this.tier,d=this.stepTacticalUnits(a);if(this.activeShockwaves.length>0){const h=Math.min(.045,a);for(let M=this.activeShockwaves.length-1;M>=0;M--){const A=this.activeShockwaves[M];A.ageS+=h,A.ageS*A.speed>A.maxRad*1.15&&A.ageS>.12&&this.activeShockwaves.splice(M,1)}}const y=this.fxPreset.mode>0?t:this.battleTimeS,z=d||this.fxPreset.mode>0?a:0,p=m||d||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,d&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const h=this.pendingBolts.findIndex(M=>this.battleTimeS>=M.fireAtS);if(h>=0){const M=this.pendingBolts.splice(h,1)[0];this.pushVisualCrater(M.cx,M.cz,M.radius,this.battleTimeS,2)}}if(p&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&t>=this.nextAmbientBoltS){this.nextAmbientBoltS=t+.48;const h=_.wx/512,M=Math.floor(t*2.1),A=Math.abs(M)%6,X=A*1.0472+M*.53,q=(92+(A*37+M*19)%78)*h,j=Math.max(16,Math.min(_.wx-16,_.wx*.5+Math.cos(X)*q)),E=Math.max(16,Math.min(_.wz-16,_.wz*.5+Math.sin(X)*q));this.pushVisualCrater(j,E,8.5*h,t,2)}const P=this.pendingBurstPhase,S=this.fluidNeedsSeed,b=this.pendingFluidBlast,{triActive:w,triCols:L,triRows:k}=this.writeUniforms(e,y,z,c,l,r,f);P===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,p&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&z>0&&this.fluidActiveFrames--),this.buildAndUploadLights(y),this.buildAndUploadCraters();const{count:U,maxVox:F}=this.buildAndUploadInstances(y),G=x&&p&&!this.statsPending;G&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const I=this.device.createCommandEncoder();if(p){if(P>=0){const h=I.beginComputePass();h.setPipeline(this.particlesPipe),h.setBindGroup(0,this.particlesHarvestBindGroup),h.dispatchWorkgroups(512,1,1),h.end()}if(S){const h=I.beginComputePass();h.setPipeline(this.fluidPipe),h.setBindGroup(0,this.fluidSeedBG),h.dispatchWorkgroups(32,32,1),h.end(),this.fluidFlip=1}else if(z>0){if(b){const h=I.beginComputePass();h.setPipeline(this.fluidPipe),h.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),h.dispatchWorkgroups(32,32,1),h.end(),this.fluidFlip^=1}for(let h=0;h<4;h++){const M=I.beginComputePass();M.setPipeline(this.fluidPipe),M.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),M.dispatchWorkgroups(32,32,1),M.end(),this.fluidFlip^=1}}{const h=I.beginComputePass();h.setPipeline(this.fxPipe),h.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),h.dispatchWorkgroups(_.wx>>>3,1,_.wz>>>3),h.end()}if(U>0&&F>0){const h=I.beginComputePass();h.setPipeline(this.stampPipe),h.setBindGroup(0,this.stampBindGroup),h.dispatchWorkgroups(F+127>>>7,U,1),h.end()}{const h=I.beginComputePass();h.setPipeline(this.particlesPipe),h.setBindGroup(0,this.particlesStepBindGroup),h.dispatchWorkgroups(512,1,1),h.end()}G&&I.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(w){const h=I.beginComputePass();h.setPipeline(this.renderPipe),h.setBindGroup(0,this.renderTriBindGroup),h.dispatchWorkgroups(L+7>>>3,k+7>>>3,1),h.end();const M=I.beginComputePass();M.setPipeline(this.triResolvePipe),M.setBindGroup(0,this.triResolveBindGroup),M.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),M.end()}else{const h=I.beginComputePass();h.setPipeline(this.renderPipe),h.setBindGroup(0,this.renderBindGroup),h.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),h.end()}{const h=I.beginComputePass();h.setPipeline(this.bloomHPipe),h.setBindGroup(0,this.bloomHBindGroup),h.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),h.end();const M=I.beginComputePass();M.setPipeline(this.bloomVPipe),M.setBindGroup(0,this.bloomVBindGroup),M.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),M.end();const A=I.beginComputePass();A.setPipeline(this.postPipe),A.setBindGroup(0,this.postBindGroup),A.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),A.end()}let O;try{O=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(h){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${h}`):this.reconfigureContext();return}{const h=I.beginRenderPass({colorAttachments:[{view:O,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});h.setPipeline(this.blitPipe),h.setBindGroup(0,this.blitBindGroup),h.draw(3),h.end()}this.device.queue.submit([I.finish()]),G&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const h=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=h[0],this.lastStats.fxVoxels=h[1],this.lastStats.activeBricks=h[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const t=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const r=this.tier,f=Math.atan(Math.SQRT1_2),m={camX:r.wx*.5,camY:r.wy>=256?85:50,camZ:r.wz*.5,orthoH:r.wx*.48,yaw:Math.PI*.25,pitch:f};this.addCrater(r.wx*.36,r.wz*.62,24,.9),this.addCrater(r.wx*.66,r.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:x,maxVox:_}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(m,1.4,.016,r.wx*.5,r.wz*.5,r.wx*.25,1,1,!1);{const G=this.device.createCommandEncoder(),I=G.beginComputePass();I.setPipeline(this.fluidPipe),I.setBindGroup(0,this.fluidSeedBG),I.dispatchWorkgroups(32,32,1),I.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const O=G.beginComputePass();if(O.setPipeline(this.fxPipe),O.setBindGroup(0,this.fxBindGroupB),O.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),O.end(),x>0){const M=G.beginComputePass();M.setPipeline(this.stampPipe),M.setBindGroup(0,this.stampBindGroup),M.dispatchWorkgroups(_+127>>>7,x,1),M.end()}const h=G.beginComputePass();if(h.setPipeline(this.particlesPipe),h.setBindGroup(0,this.particlesStepBindGroup),h.dispatchWorkgroups(512,1,1),h.end(),G.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([G.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const M=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=M[0],this.lastStats.fxVoxels=M[1],this.lastStats.activeBricks=M[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const d=async(G,I,O,h=.48)=>{const M={...m,orthoH:r.wx*h};for(let X=0;X<3;X++){const q=this.writeUniforms(M,1+X*.016,.016,r.wx*.5,r.wz*.5,60+X*12,1,1,O),j=this.device.createCommandEncoder();if(G&1){const E=j.beginComputePass();E.setPipeline(this.fluidPipe),E.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),E.dispatchWorkgroups(32,32,1),E.end(),this.fluidFlip^=1;const N=j.beginComputePass();N.setPipeline(this.fxPipe),N.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),N.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),N.end()}if(G&2&&x>0){const E=j.beginComputePass();E.setPipeline(this.stampPipe),E.setBindGroup(0,this.stampBindGroup),E.dispatchWorkgroups(_+127>>>7,x,1),E.end()}if(G&4){const E=j.beginComputePass();E.setPipeline(this.particlesPipe),E.setBindGroup(0,this.particlesStepBindGroup),E.dispatchWorkgroups(512,1,1),E.end()}if(G&8)if(q.triActive){const E=j.beginComputePass();E.setPipeline(this.renderPipe),E.setBindGroup(0,this.renderTriBindGroup),E.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),E.end();const N=j.beginComputePass();N.setPipeline(this.triResolvePipe),N.setBindGroup(0,this.triResolveBindGroup),N.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),N.end()}else{const E=j.beginComputePass();E.setPipeline(this.renderPipe),E.setBindGroup(0,this.renderBindGroup),E.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),E.end()}if(G&16){const E=j.beginComputePass();E.setPipeline(this.bloomHPipe),E.setBindGroup(0,this.bloomHBindGroup),E.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),E.end();const N=j.beginComputePass();N.setPipeline(this.bloomVPipe),N.setBindGroup(0,this.bloomVBindGroup),N.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),N.end();const R=j.beginComputePass();R.setPipeline(this.postPipe),R.setBindGroup(0,this.postBindGroup),R.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),R.end()}this.device.queue.submit([j.finish()]),await this.device.queue.onSubmittedWorkDone()}const A=[];for(let X=0;X<I;X++){const q=X%30/30,j=this.writeUniforms(M,1+X*.016,.016,r.wx*.5,r.wz*.5,25+q*r.wx*.42,1,1,O),E=performance.now(),N=this.device.createCommandEncoder();if(G&1){const R=N.beginComputePass();R.setPipeline(this.fluidPipe),R.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),R.dispatchWorkgroups(32,32,1),R.end(),this.fluidFlip^=1;const K=N.beginComputePass();K.setPipeline(this.fxPipe),K.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),K.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),K.end()}if(G&2&&x>0){const R=N.beginComputePass();R.setPipeline(this.stampPipe),R.setBindGroup(0,this.stampBindGroup),R.dispatchWorkgroups(_+127>>>7,x,1),R.end()}if(G&4){const R=N.beginComputePass();R.setPipeline(this.particlesPipe),R.setBindGroup(0,this.particlesStepBindGroup),R.dispatchWorkgroups(512,1,1),R.end()}if(G&8)if(j.triActive){const R=N.beginComputePass();R.setPipeline(this.renderPipe),R.setBindGroup(0,this.renderTriBindGroup),R.dispatchWorkgroups(j.triCols+7>>>3,j.triRows+7>>>3,1),R.end();const K=N.beginComputePass();K.setPipeline(this.triResolvePipe),K.setBindGroup(0,this.triResolveBindGroup),K.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),K.end()}else{const R=N.beginComputePass();R.setPipeline(this.renderPipe),R.setBindGroup(0,this.renderBindGroup),R.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),R.end()}if(G&16){const R=N.beginComputePass();R.setPipeline(this.bloomHPipe),R.setBindGroup(0,this.bloomHBindGroup),R.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),R.end();const K=N.beginComputePass();K.setPipeline(this.bloomVPipe),K.setBindGroup(0,this.bloomVBindGroup),K.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),K.end();const be=N.beginComputePass();be.setPipeline(this.postPipe),be.setBindGroup(0,this.postBindGroup),be.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),be.end()}this.device.queue.submit([N.finish()]),await this.device.queue.onSubmittedWorkDone(),A.push(performance.now()-E)}return A.sort((X,q)=>X-q),A[Math.floor(A.length/2)]},y=await d(1,14,!1),z=await d(2,14,!1),p=await d(4,14,!1),P=await d(8,14,!1),S=await d(8,14,!0),b=await d(16,14,!1),w=await d(31,18,!0),L=(this.lastStats.solidVoxels/1e6).toFixed(1),k=(this.lastStats.stampedVoxels/1e6).toFixed(2),U=this.lastTriActive?`Tri=${S.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",F=`${r.wx}×${r.wy}×${r.wz} (${L}M+${k}M, ${r.vramMiB}MiB): FX=${y.toFixed(2)} St=${z.toFixed(2)} Pt=${p.toFixed(2)} RnPx=${P.toFixed(2)} ${U} Bl=${b.toFixed(2)} Full=${w.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,w))} fps)`;c.push(F),console.log("[webgpu-bench]",F),e(c.join(`
`))}return this.setTier(t),this.fxPresetIdx=a,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};o(xe,"lastInitError","");let rt=xe;function ii(){const s=document.getElementById("loading"),e=document.getElementById("load-title"),t=document.getElementById("load-elapsed"),a=document.getElementById("load-bar-fill"),c=document.getElementById("load-label"),l=document.getElementById("load-pct"),r=document.getElementById("load-detail"),f=[0,1,2,3].map(z=>document.getElementById(`lstep-${z}`)),m=performance.now();let x=4,_=!1;const d=window.setInterval(()=>{_||t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`)},80);function y(z){for(let p=0;p<f.length;p++){const P=f[p];P&&(P.classList.toggle("done",p<z),P.classList.toggle("active",p===z))}}return{setTitle(z){e&&(e.textContent=z)},setProgress(z,p,P,S){_||(x=Math.max(x,Math.min(100,Math.round(z))),a&&(a.style.width=`${x}%`),l&&(l.textContent=`${x}%`),c&&(c.textContent=p),r&&P!==void 0&&(r.textContent=P),t&&(t.textContent=`${((performance.now()-m)/1e3).toFixed(1)}s`),S!==void 0&&y(S))},finish(z){if(_)return;_=!0,window.clearInterval(d);const p=performance.now()-m;a&&(a.style.width="100%"),l&&(l.textContent="100%"),c&&(c.textContent="Ready!"),r&&z&&(r.textContent=`${z} · ${(p/1e3).toFixed(2)}s`),t&&(t.textContent=`${(p/1e3).toFixed(2)}s`),y(4),s.classList.add("fade-out"),window.setTimeout(()=>{s.style.display="none"},230)},fail(z){_=!0,window.clearInterval(d),c&&(c.textContent="Load failed"),r&&(r.textContent=z),s.classList.remove("fade-out"),s.style.display="flex"},getElapsedMs(){return performance.now()-m}}}function Bs(s,e){let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ss(s,e,t,a){a.tierParam&&s.setTierById(a.tierParam),a.fxParam&&s.setFxPreset(a.fxParam),a.sandboxParam&&s.setSandboxMode(!0);const c=document.getElementById("hud"),l=document.getElementById("drawer"),r=document.getElementById("camera-dock"),f=document.getElementById("stats"),m=document.getElementById("pill-fps"),x=document.getElementById("pill-scene"),_=document.getElementById("pill-mode"),d=document.getElementById("inspect-banner"),y=document.getElementById("inspect-frame"),z=document.getElementById("action-clock"),p=document.getElementById("time-badge"),P=document.getElementById("move-badge"),S=document.getElementById("stam-text"),b=document.getElementById("stam-bar-fill"),w=document.getElementById("round-label"),L=document.getElementById("turn-time-text"),k=document.getElementById("turn-bar-fill"),U=document.getElementById("cast-bar-wrap"),F=document.getElementById("cast-label"),G=document.getElementById("cast-time-text"),I=document.getElementById("cast-bar-fill"),O=[0,1,2].map(i=>document.getElementById(`sand-${i}`)),h=document.getElementById("btn-rewind-sand"),M=document.getElementById("btn-fast-fwd"),A=document.getElementById("party-bar"),X=document.getElementById("combat-bar"),q=document.getElementById("combat-toast"),j=document.getElementById("sk-primary"),E=document.getElementById("sk-primary-name"),N=document.getElementById("sk-special"),R=document.getElementById("sk-special-name"),K=document.getElementById("sk-guard"),be=document.getElementById("sk-evade"),H=document.getElementById("sk-evade-name"),re=[0,1,2,3].map(i=>document.getElementById(`sk-m${i}`)),te=document.getElementById("strategy-briefing"),Be=document.getElementById("brief-title"),ot=document.getElementById("brief-sub"),Ue=document.getElementById("brief-rows"),Le=document.getElementById("btn-brief-hide"),lt=document.getElementById("btn-brief-confirm"),ai=document.getElementById("timeline-bar"),Ri=document.getElementById("tl-status"),oe=document.getElementById("tl-slider"),ri=document.getElementById("tl-markers"),oi=document.getElementById("btn-tl-play"),gt=document.getElementById("btn-tl-zoom"),wt=document.getElementById("btn-tl-rewind"),Ei=document.getElementById("btn-tl-strat"),li=document.getElementById("btn-tl-next"),ci=document.getElementById("tuning-panel"),qe=document.getElementById("btn-tune-rt"),Ze=document.getElementById("btn-tune-dummy"),Wi=document.getElementById("btn-tune-reset"),Hi=document.getElementById("btn-tune-exit"),ct=document.getElementById("btn-gpu-sandbox-top"),Di=document.getElementById("compass"),Oi=document.getElementById("compass-needle"),ni=document.getElementById("compass-pitch"),$i=[0,1,2,3].map(i=>document.getElementById(`c-${i}`)),Ni=["N","E","S","W"],yt=document.getElementById("btn-mode"),zt=document.getElementById("btn-gpu-tier-top"),Bt=document.getElementById("btn-gpu-fx-top"),St=document.getElementById("btn-gpu-tod-top"),nt=document.getElementById("btn-gpu-tactics-top"),di=document.getElementById("btn-gpu-bench-top"),kt=document.getElementById("btn-gpu-tier"),Mt=document.getElementById("btn-gpu-fx"),Pt=document.getElementById("btn-gpu-tod"),Ft=document.getElementById("btn-gpu-weather"),Tt=document.getElementById("btn-gpu-map"),dt=document.getElementById("btn-gpu-tactics"),It=document.getElementById("btn-gpu-elem"),Ct=document.getElementById("btn-gpu-turn"),Gt=document.getElementById("btn-gpu-clear-craters"),ui=document.getElementById("btn-crater-quick"),At=document.getElementById("btn-view-quick"),ut=document.getElementById("btn-drawer"),fi=document.getElementById("btn-bench"),Vi=document.getElementById("btn-rot-l"),Yi=document.getElementById("btn-rot-r"),Xi=document.getElementById("btn-zoom-in"),qi=document.getElementById("btn-zoom-out");for(const i of["btn-world","btn-turn","btn-cache","btn-grid","btn-props","btn-knights","btn-lights","btn-weather"]){const n=document.getElementById(i);n&&(n.style.display="none")}let je=!1,Se=0,ft=16.7,Re="hero",_t=!1,mt="";const Ee=Math.atan(1/Math.SQRT2),g={camX:s.tier.wx*.5,camY:s.tier.wy>=192?Math.round(48*(s.tier.wx/512)):38,camZ:s.tier.wz*.5,orthoH:s.tier.wx*.28,yaw:Math.PI*.25,pitch:Ee};let ue=g.orthoH,fe=!0,ye=0,ke=!1,Ge=!1,_i=Math.PI*.25,Ut=0,Lt=Ee,ht=Math.PI*.25,We=1,mi=.36,Ke=s.tier.wx*.5,Je=s.tier.wz*.5,ve=0,pt=0,T=!0;function Ae(){const i=s.tier,n=s.getActiveHeroWorldPos();g.camX=n?n[0]:i.wx*.5,g.camY=i.wy>=192?Math.round(48*(i.wx/512)):38,g.camZ=n?n[1]:i.wz*.5,g.orthoH=i.wx*.28,ue=g.orthoH,Ke=i.wx*.5,Je=i.wz*.5,T=!0}function He(i,n){y.classList.toggle("visible",i),d.classList.toggle("visible",i),ni.classList.toggle("visible",i),n&&(d.textContent=n)}function Me(i,n=.34){ye=(i%4+4)%4,ht=Math.PI*.25+ye*(Math.PI*.5),_i=g.yaw,Ut=Bs(ht,g.yaw),Lt=g.pitch,Math.abs(Ut)<.002&&Math.abs(g.pitch-Ee)<.002?(g.yaw=ht,g.pitch=Ee,ke=!1,Ge=!1,We=1,He(!1)):(ke=!0,Ge=!0,We=0,mi=n,He(!0,`Snapping GPU iso -> ${Ni[ye]} (${ye*90}°)`))}function Rt(i){l.classList.toggle("collapsed",!i),ut.textContent=i?"Controls ▴":"Controls ▾",ut.classList.toggle("active",i)}function hi(){const i=g.yaw-Math.PI*.25,n=i*180/Math.PI;Oi.style.transform=`rotate(${-n.toFixed(1)}deg)`;const u=(Math.round(i/(Math.PI*.5))%4+4)%4;for(let v=0;v<4;v++)$i[v].classList.toggle("nearest",v===u);ni.textContent=`${Math.round(g.pitch*180/Math.PI)}°`}A.innerHTML="";const Et=[];for(const i of Ce){const n=document.createElement("div");n.className="hero-card";const u=i.isSoloAce?"⚡ SOLO ACE":`👑 ${i.subMax}/${i.subMax}`;n.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${i.idx+1}]</span> ${i.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${i.role}</span><span>${i.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${i.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${i.isSoloAce?" solo":""}">${u}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,n.title=`${i.name} (${i.role}) — ${i.desc}`,n.onclick=()=>{if(s.selectHero(i.idx)){const B=s.getActiveHeroWorldPos();B&&(g.camX=B[0],g.camZ=B[1]),T=!0,W(!0),C()}};const v=n.querySelector(".strat-pill");v.onclick=B=>{B.stopPropagation();const D=s.cycleCommanderStrategy(i.idx),Z=we[D]??we[0];q.textContent=`📋 ${i.name.toUpperCase()} → ${Z.icon} ${Z.name}`,q.className="visible guard",$e=performance.now()+1500,T=!0,W(!0)},A.appendChild(n),Et.push(n)}Ue.innerHTML="";const Wt=[];for(const i of Ce){const n=document.createElement("div");n.className="brief-row";const u=we.map(v=>`<button class="brief-sbtn" data-strat="${v.code}" title="${v.desc}">${v.icon} ${v.name}</button>`).join("");n.innerHTML=`<div class="brief-row-top"><span>[${i.idx+1}] ${i.name} · ${i.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${u}</div><div class="brief-desc"></div>`,n.querySelectorAll(".brief-sbtn").forEach(v=>{v.onclick=()=>{const B=parseInt(v.dataset.strat||"0",10);s.setCommanderStrategy(i.idx,B),T=!0,W(!0)}}),Ue.appendChild(n),Wt.push(n)}let ge=!1,pi=!1,ae=!1,Ht=0,_e=!1,Pe=[],xi=-1,De=!0,Oe=!1;const J={...Ai};function xt(){const i=(n,u,v,B)=>{const D=document.getElementById(n),Z=document.getElementById(u);D&&(D.value=String(v)),Z&&(Z.textContent=B)};i("ts-speed","tv-speed",J.moveSpeed,`${Math.round(J.moveSpeed)}`),i("ts-sprint","tv-sprint",J.sprintMult,`${J.sprintMult.toFixed(2)}×`),i("ts-jump","tv-jump",J.jumpForce,`${Math.round(J.jumpForce)}`),i("ts-grav","tv-grav",J.gravity,`${Math.round(J.gravity)}`),i("ts-accel","tv-accel",J.accelGround,`${Math.round(J.accelGround)}`),i("ts-dash","tv-dash",J.dashSpeed,`${Math.round(J.dashSpeed)}`),i("ts-climb","tv-climb",J.climbSpeed,`${Math.round(J.climbSpeed)}`),i("ts-windup","tv-windup",J.windupScale,`${J.windupScale.toFixed(2)}×`)}const Fe=(i,n)=>{const u=document.getElementById(i);u&&(u.oninput=()=>{J[n]=parseFloat(u.value),xt(),s.setHeroTuning(J)})};Fe("ts-speed","moveSpeed"),Fe("ts-sprint","sprintMult"),Fe("ts-jump","jumpForce"),Fe("ts-grav","gravity"),Fe("ts-accel","accelGround"),Fe("ts-dash","dashSpeed"),Fe("ts-climb","climbSpeed"),Fe("ts-windup","windupScale"),xt();function Dt(i){ae=!1,_e=!1,ge=!1,Oe=!1,De=!0,s.setSandboxMode(i),s.setHeroTuning(J),qe.textContent="⏱ Real-Time: ON",qe.classList.add("active"),Ze.textContent="🎯 Dummy: OFF",Ze.classList.remove("active"),Ae(),T=!0,W(!0),C()}ct.onclick=()=>{var n;const i=((n=s.getBloodHud())==null?void 0:n.sandboxMode)??!1;Dt(!i)},Hi.onclick=()=>Dt(!1),qe.onclick=()=>{De=!De,s.setSandboxRealtime(De),qe.textContent=`⏱ Real-Time: ${De?"ON":"FREEZE"}`,qe.classList.toggle("active",De)},Ze.onclick=()=>{Oe=s.toggleSandboxDummy(),Ze.textContent=`🎯 Dummy: ${Oe?"ON":"OFF"}`,Ze.classList.toggle("active",Oe),T=!0},Wi.onclick=()=>{Object.assign(J,Ai),xt(),s.setHeroTuning(J)};function bi(i){if(Pe=i,xi=i.length,oe.min="0",oe.max=String(Math.max(0,i.length-1)),ri.innerHTML="",i.length<=1)return;const n=Math.max(1,i.length-1);for(const u of i){if(u.eventTag===0)continue;const v=document.createElement("span"),B=u.eventTag===3?"magic":u.eventTag===4?"parry":u.eventTag===1||u.eventTag===5?"round":"";v.className=`tl-pip ${B}`,v.style.left=`${u.idx/n*100}%`;const D=u.eventTag===1?"Round Start":u.eventTag===2?"Hero Switch":u.eventTag===3?"Big Magic":u.eventTag===4?"Perfect Parry":"Round End";v.title=`Rewind Point: ${D} (R${u.round} · ${u.elapsedS.toFixed(1)}s)`,v.onclick=()=>{ae=!1,oe.value=String(u.idx),s.scrubTimeline(u.idx),T=!0,W(!0)},ri.appendChild(v)}}Le.onclick=()=>{ge=!0,te.classList.remove("visible"),_e||(_e=!0,ue=s.tier.wx*.72,gt.textContent="🔍 Zoom In")},lt.onclick=()=>{ae=!1,_e=!1,ge=!1,s.nextTurn(Se),ue=s.tier.wx*.28,T=!0,W(!0),C()},li.onclick=()=>lt.click(),Ei.onclick=()=>{ge=!ge,W(!0)},gt.onclick=()=>{_e=!_e,ue=s.tier.wx*(_e?.72:.28),_e&&(g.camX=s.tier.wx*.5,g.camZ=s.tier.wz*.5),gt.textContent=_e?"🔍 Zoom In":"🔍 Zoom Out"},oi.onclick=()=>{Pe.length<=1||(ae=!ae,ae&&(ge=!0,(parseInt(oe.value,10)||0)>=Pe.length-1&&(oe.value="0",s.scrubTimeline(0))),W(!0))},oe.oninput=()=>{ae=!1,ge=!0;const i=parseInt(oe.value,10)||0;s.scrubTimeline(i),T=!0,W(!0)},wt.onclick=()=>{const i=parseInt(oe.value,10)||0;if(s.rewindToTimeline(i)){ae=!1,_e=!1,ge=!1,ue=s.tier.wx*.28;const n=s.getActiveHeroWorldPos();n&&(g.camX=n[0],g.camZ=n[1]),T=!0,W(!0),C()}};let vi=0,$e=0,Ot=!1,$t=256,Nt=256,Vt=!1;function Qe(){const i=s.tier.wx/512,n=s.getBloodUnits(),u=s.getBloodHud();if(Vt)return[$t,Nt];const v=u?n[u.selectedIdx]:n[0];let B=1/0,D=256*i,Z=196*i;for(const Q of n){if(!Q.alive||Q.team!==1)continue;const le=v?Q.posX-v.posX:0,he=v?Q.posZ-v.posZ:0,pe=le*le+he*he;pe<B&&(B=pe,D=Q.posX*i,Z=Q.posZ*i)}return[D,Z]}function Zi(i){const n=ss[i];n&&(q.textContent=n.text,q.className=`visible ${n.cls}`,$e=performance.now()+1650)}let gi=0;function W(i=!1){const n=performance.now();if($e>0&&n>=$e&&(q.classList.remove("visible"),$e=0),!i&&n-gi<50)return;gi=n;const u=s.getBloodHud();if(!u)return;u.combatEventSeq>vi&&(vi=u.combatEventSeq,u.lastCombatEvent>0&&Zi(u.lastCombatEvent));const v=u.sandboxMode,B=!v&&u.activeSide===2;if(B&&!pi){ge=!1,ae=!1;const Y=s.readTimelineMeta();bi(Y),Y.length>0&&(oe.value=String(Y.length-1))}pi=B,ci.classList.toggle("visible",v),A.style.display=v||B?"none":"flex",X.style.display=B?"none":"flex",ai.classList.toggle("visible",B);const D=document.getElementById("sands-wrap");D&&(D.style.display=v?"none":"flex");const Z=u.timeLeftMs/1e3,Q=Math.max(.1,u.timeMaxMs/1e3);if(w.textContent=v?"🧪 SANDBOX LAB · 1 KNIGHT":B?`🎞️ ROUND ${u.round} REVIEW · ${u.aliveHeroes}v${u.aliveEnemies}`:`⚔️ ROUND ${u.round} · ${u.aliveHeroes}v${u.aliveEnemies}`,L.textContent=v?"FREE ROAM":`${Z.toFixed(1)}s / ${Q.toFixed(0)}s`,k.style.width=v?"100%":`${Math.max(0,Math.min(100,Z/Q*100)).toFixed(1)}%`,k.classList.remove("enemy"),te.classList.toggle("visible",B&&!ge),B){u.timelineLen!==xi&&bi(s.readTimelineMeta()),Be.textContent=`📋 END OF ROUND ${u.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,ot.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${u.round+1}`,lt.textContent=`▶ Begin Round ${u.round+1} (20s) [Enter]`,lt.classList.remove("enemy-next"),li.textContent=`▶ Start Round ${u.round+1} [Enter]`,oi.textContent=ae?"⏸ Pause":"▶ Replay",wt.disabled=u.sandCharges<=0||Pe.length===0,wt.textContent=`⏳ Rewind Here (${u.sandCharges}/${u.sandMax})`;const Y=Math.max(0,Math.min(Pe.length-1,parseInt(oe.value,10)||0)),V=Pe[Y],$=(V==null?void 0:V.eventTag)===3?" · 🔮 Big Magic":(V==null?void 0:V.eventTag)===4?" · ⚡ Parry":(V==null?void 0:V.eventTag)===2?" · 🔄 Switch":"";Ri.textContent=V?`🎞️ TIMELINE · R${V.round} (${V.elapsedS.toFixed(1)}s / 20.0s)${$}`:`🎞️ TIMELINE · R${u.round}`}M.style.display="none";const le=as[u.activeMoveState]??"IDLE",he=u.activeGuardState===3?"⚡ PARRY!":u.activeGuardState===2?"✨ PARRY RDY":le;P.textContent=B?"🎞️ REVIEW BREAK":`${he} · Y${u.activeAltY}`,P.className=B?"guard":u.activeMoveState===11?"fly":u.activeMoveState===10||u.activeMoveState===4?"climb":u.activeMoveState===8||u.activeGuardState>=1&&u.activeGuardState<=3?"guard":u.activeMoveState===9||u.activeGuardState===4?"evade":u.activeMoveState===5?"fly":u.activeMoveState===2||u.activeMoveState===7?"sprint":u.activeMoveState===6?"crawl":"";const pe=Ce[u.selectedIdx]??Ce[0];E.textContent=`⚔️ ${pe.primaryName}`,R.textContent=`💥 ${pe.specialName}`,H.textContent=`💨 ${pe.evadeName}`,K.classList.toggle("guard-on",!B&&(u.activeGuardState===1||u.activeGuardState===2||u.activeGuardState===3)),be.classList.toggle("evade-on",!B&&(u.activeMoveState===9||u.activeGuardState===4));const se=u.activeTurnStamMs/1e3,ze=Math.max(.1,u.activeTurnStamMaxMs/1e3),tt=v?100:Math.max(0,Math.min(100,se/ze*100));S.textContent=v?"∞ UNLIMITED":`${se.toFixed(1)}s / ${ze.toFixed(1)}s`,b.style.width=`${tt.toFixed(1)}%`;const Te=!B&&u.activeCastRemMs>0&&u.activeCastTotalMs>0,Zt=!v&&!B&&u.activeTurnStamMs<=0;if(B)p.textContent=ae?`▶ REPLAYING ROUND ${u.round}`:`📋 ROUND ${u.round} REVIEW & STRATEGY`,p.className=ae?"flowing":"casting",U.style.display="none";else if(Te){const Y=u.activeCastRemMs/1e3,V=Math.max(0,Math.min(100,(1-u.activeCastRemMs/u.activeCastTotalMs)*100)),$=u.activeRole===2?"CHANNELING SPELL":u.activeRole===1?"DRAWING BOW":"WINDING UP";p.textContent=`⚡ ${$} (${Y.toFixed(1)}s)`,p.className="casting",U.style.display="flex",F.textContent=$,G.textContent=`${Y.toFixed(1)}s`,I.style.width=`${V.toFixed(1)}%`}else if(Zt)p.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",p.className="tired",U.style.display="none";else if(u.timeFlowing)p.textContent=v?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · SIMULTANEOUS",p.className="flowing",U.style.display="none";else{const Y=u.activeEnemyCasts>0||u.activeProjectiles>0?` · ${u.activeEnemyCasts} Casts / ${u.activeProjectiles} Bolts`:"";p.textContent=`⏸ TIME FROZEN${Y}`,p.className="",U.style.display="none"}for(let Y=0;Y<3;Y++)O[Y].classList.toggle("spent",Y>=u.sandCharges);h.disabled=v||u.sandCharges<=0||u.checkpointCount<=0,h.textContent=`⏳ Rewind (${u.sandCharges}/${u.sandMax}) [U]`;const ce=s.getBloodUnits();for(let Y=0;Y<Et.length;Y++){const V=Et[Y],$=ce[Y];if(!$)continue;const ee=!B&&Y===u.selectedIdx&&$.alive,Ie=!v&&!B&&$.alive&&$.turnStamLeft<=.01;V.classList.toggle("active",ee),V.classList.toggle("tired",Ie),V.classList.toggle("dead",!$.alive);const ne=V.querySelector(".hero-tag");ne&&($.alive?ee&&Ie?(ne.textContent="⚡ TIRED",ne.className="hero-tag tired"):ee?(ne.textContent="🎮 YOU",ne.className="hero-tag you"):Ie?(ne.textContent="🤖 CPU·0s",ne.className="hero-tag tired"):(ne.textContent="🤖 CPU",ne.className="hero-tag cpu"):(ne.textContent="KO",ne.className="hero-tag"));const jt=$.maxHp>0?Math.max(0,Math.min(100,($.chp+$.mhp)/$.maxHp*100)):0,Bi=V.querySelector(".hero-hp-fill");Bi&&(Bi.style.width=`${jt.toFixed(0)}%`);const Ki=$.turnStamMax>.01?Math.max(0,Math.min(100,$.turnStamLeft/$.turnStamMax*100)):0,Si=V.querySelector(".hero-tstam-fill");Si&&(Si.style.width=`${Ki.toFixed(0)}%`);const ki=V.querySelector(".hero-tstam-val");ki&&(ki.textContent=`${Math.max(0,$.turnStamLeft).toFixed(1)}s / ${$.turnStamMax.toFixed(1)}s`);const Mi=V.querySelector(".hero-cast-fill");if(Mi){const de=$.castTotal>.01&&$.castRem>0?(1-$.castRem/$.castTotal)*100:0;Mi.style.width=`${de.toFixed(0)}%`}const Ve=Ce[Y],Kt=V.querySelector(".hero-squad-badge");if(Kt&&Ve)if(Ve.isSoloAce)Kt.textContent="⚡ SOLO ACE";else{let de=0;for(const Ye of ce)Ye.isSubunit&&Ye.commanderIdx===Y&&Ye.alive&&de++;Kt.textContent=`👑 ${de}/${Ve.subMax} Squad`}const Jt=V.querySelector(".strat-pill");if(Jt){const de=we[$.strategy]??we[0];Jt.textContent=`${de.icon} ${de.name}`,Jt.className=`strat-pill ${de.cls}`}if(B&&Wt[Y]&&Ve){const de=Wt[Y];de.classList.toggle("dead",!$.alive);let Ye=0;for(const Xe of ce)Xe.isSubunit&&Xe.commanderIdx===Y&&Xe.alive&&Ye++;const Ji=Ve.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${Ye}/${Ve.subMax} CPU Sub-Units`,Pi=de.querySelector(".brief-meta");Pi&&(Pi.textContent=`HP ${$.chp+$.mhp}/${$.maxHp} · ${Ji}`);const Qt=we[$.strategy]??we[0],Fi=de.querySelector(".brief-desc");Fi&&(Fi.textContent=`${Qt.icon} ${Qt.name}: ${Qt.desc}`),de.querySelectorAll(".brief-sbtn").forEach(Xe=>{Xe.classList.toggle("selected",parseInt(Xe.dataset.strat||"0",10)===$.strategy)})}}}j.onclick=()=>{const[i,n]=Qe();s.startHeroAction(i,n,!1,-1),T=!0,W(!0)},N.onclick=()=>{const[i,n]=Qe();s.startHeroAction(i,n,!0,-1),T=!0,W(!0)},K.onpointerdown=()=>{Ot=!0,s.queueMoveEdge(Ci),T=!0,W(!0)};const Yt=()=>{Ot=!1};K.onpointerup=Yt,K.onpointerleave=Yt,K.onpointercancel=Yt,be.onclick=()=>{s.queueMoveEdge(Gi),T=!0,W(!0)};for(let i=0;i<4;i++)re[i].onclick=()=>{const[n,u]=Qe();s.castHeroMagic(i,n,u),T=!0,W(!0)};h.onclick=()=>{if(s.rewindSand()){const i=s.getActiveHeroWorldPos();i&&(g.camX=i[0],g.camZ=i[1]),T=!0,W(!0),C()}};function C(){x.textContent="Scene: Mega-Map",_.textContent="⚡ GPU-COMPUTE",_.classList.add("gpu-accent"),yt.textContent="Mode: ⚡ GPU-COMPUTE",yt.classList.add("active","gpu-accent");for(const D of[zt,Bt,St,nt,ct,di,kt,Mt,Pt,Ft,Tt,dt,It,Ct,Gt])D.style.display="inline-block";const i=s.tier,n=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(i.wx*i.wy*i.wz*.2/1e6)}M`;zt.textContent=`${i.wx}×${i.wy}×${i.wz} (${n} Vox)`,kt.textContent=`Volume: ${i.label}`,Bt.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,Mt.textContent=`FX: ${s.fxPreset.label}`,St.textContent=`Time: ${s.todLabel}`,Pt.textContent=`Time: ${s.todLabel}`,Ft.textContent=`Weather: ${s.weatherLabel}`,Tt.textContent=`Map: ${s.mapLabel}`,nt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,nt.classList.toggle("active",s.isTacticalOn),dt.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,dt.classList.toggle("active",s.isTacticalOn),It.textContent=`Element: ${s.elementPreset.label}`;const u=s.getBloodHud(),v=(u==null?void 0:u.sandboxMode)??!1;ct.textContent=v?"⚔️ Battle Mode":"🧪 Sandbox Lab",ct.classList.toggle("active",v),Ct.textContent=u?u.activeSide===2?`Start Round ${u.round+1}`:`End Round ${u.round}`:"End Round",Gt.textContent=`Reset Battle (${s.lastStats.craterCount})`,ui.textContent="Dash Strike! [X]",fi.textContent="Run GPU Ceiling Bench";const B=Re==="mega"?"Full Vista":Re==="wide"?"Citadel":"Close-Up";At.textContent=`View: ${B}`,At.classList.toggle("active",Re!=="hero")}function ji(i){Re=i;const n=s.tier;g.camX=n.wx*.5,g.camZ=n.wz*.5,ue=i==="hero"?n.wx*.24:i==="wide"?n.wx*.48:n.wx*.92,C()}function Ne(i){const n=s.tier.wx*1.15;ue=Math.max(48,Math.min(n,ue*i)),Re=ue>s.tier.wx*.68?"mega":ue>s.tier.wx*.34?"wide":"hero",C()}function Xt(){const i=s.getActiveHeroWorldPos(),n=$t||(i?i[0]:g.camX),u=Nt||(i?i[1]-32:g.camZ-32);s.startHeroAction(n,u,!0,-1),T=!0,W(!0)}async function qt(){if(!_t){_t=!0,f.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{mt=await s.runCeilingBench(i=>{mt=i,f.textContent=`Running WebGPU Compute Ceiling Bench…
${i}`})}finally{_t=!1,Ae(),C()}}}function et(i){je||(je=!0,e.style.display="none",z.style.display="none",A.style.display="none",X.style.display="none",ai.classList.remove("visible"),ci.classList.remove("visible"),te.classList.remove("visible"),a.onSwitchToWebGL(i))}s.onFatalError=i=>et(i),x.onclick=()=>{window.location.search="?scene=courtyard"},_.onclick=()=>et(),yt.onclick=()=>et(),zt.onclick=()=>{s.cycleTier(),Ae(),C()},kt.onclick=()=>{s.cycleTier(),Ae(),C()},Bt.onclick=()=>{s.cycleFxPreset(),ve=0,C()},Mt.onclick=()=>{s.cycleFxPreset(),ve=0,C()},St.onclick=()=>{s.cycleTod(),C()},Pt.onclick=()=>{s.cycleTod(),C()},Ft.onclick=()=>{s.cycleWeather(),T=!0,C()},Tt.onclick=()=>{s.cycleMap(),T=!0,C()},nt.onclick=()=>{s.toggleTactics(),C()},dt.onclick=()=>{s.toggleTactics(),C()},It.onclick=()=>{s.cycleElement(),C()},Ct.onclick=()=>{s.nextTurn(Se),T=!0,W(!0),C()},Gt.onclick=()=>{s.clearCraters(),T=!0,W(!0),C()},di.onclick=()=>{Rt(!0),qt()},fi.onclick=()=>{Rt(!0),qt()},ut.onclick=()=>Rt(l.classList.contains("collapsed")),Vi.onclick=()=>{fe?Me(ye-1,.34):g.yaw-=Math.PI*.25},Yi.onclick=()=>{fe?Me(ye+1,.34):g.yaw+=Math.PI*.25},Di.onclick=()=>{fe?Me(ye+1,.34):g.yaw+=Math.PI*.25},Xi.onclick=()=>Ne(.76),qi.onclick=()=>Ne(1.3),ui.onclick=Xt,At.onclick=()=>{const i=["hero","wide","mega"];ji(i[(i.indexOf(Re)+1)%i.length])};const ie=new Set;window.addEventListener("blur",()=>ie.clear()),window.addEventListener("keyup",i=>ie.delete(i.key.toLowerCase())),window.addEventListener("keydown",i=>{var u;if(je)return;const n=i.key.toLowerCase();if(ie.add(n),!i.repeat)if(n==="m")et();else if(n==="h")ut.click();else if(n==="t")s.cycleTier(),Ae(),C();else if(n==="q")fe?Me(ye-1,.34):g.yaw-=Math.PI*.25;else if(n==="e")fe?Me(ye+1,.34):g.yaw+=Math.PI*.25;else if(n==="i"){if(fe=!fe,fe){const v=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Me(v,.34)}else ke=!1,Ge=!1,He(!1);C()}else if(n==="c"||n==="control")s.queueMoveEdge(ns);else if(n==="b")s.cycleMap(),T=!0,C();else if(n==="n")s.cycleTod(),C();else if(n==="k")s.cycleElement(),C();else if(n==="enter")s.nextTurn(Se),T=!0,W(!0),C();else if(n==="u"||n==="r"){if(s.rewindSand()){const v=s.getActiveHeroWorldPos();v&&(g.camX=v[0],g.camZ=v[1]),T=!0,W(!0),C()}}else if(n==="tab"){i.preventDefault(),s.cycleHero(i.shiftKey?-1:1);const v=s.getActiveHeroWorldPos();v&&(g.camX=v[0],g.camZ=v[1]),T=!0,W(!0),C()}else if(n==="x")Xt();else if(n>="1"&&n<="3"){const v=parseInt(n,10)-1;if(s.selectHero(v)){const B=s.getActiveHeroWorldPos();B&&(g.camX=B[0],g.camZ=B[1]),T=!0,W(!0),C()}}else if(n>="4"&&n<="7"){const v=parseInt(n,10)-4,[B,D]=Qe();s.castHeroMagic(v,B,D)&&(T=!0,W(!0))}else if(n==="z"||n==="alt")i.preventDefault(),s.queueMoveEdge(Gi),T=!0,W(!0);else if(n==="j"){const[v,B]=Qe();s.startHeroAction(v,B,!1,-1),T=!0,W(!0)}else if(n==="v")s.queueMoveEdge(ds),T=!0,W(!0);else if(n===" ")i.preventDefault(),s.queueMoveEdge(ls),T=!0,W(!0);else if(n==="f")s.queueMoveEdge(Ci),T=!0,W(!0);else if(n==="o")s.cycleFxPreset(),ve=0,C();else if(n==="g"){const v=s.getBloodHud(),B=v?v.selectedIdx:0,D=s.cycleCommanderStrategy(B),Z=we[D]??we[0],Q=((u=Ce[B])==null?void 0:u.name)??"Commander";q.textContent=`📋 ${Q.toUpperCase()} → ${Z.icon} ${Z.name}`,q.className="visible guard",$e=performance.now()+1500,T=!0,W(!0)}else n==="+"||n==="="?Ne(.8):(n==="-"||n==="_")&&Ne(1.25)});const me=new Map;let bt=0,vt=!1;e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("dblclick",()=>Xt()),e.addEventListener("pointerdown",i=>{me.set(i.pointerId,{x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,btn:i.button}),e.setPointerCapture(i.pointerId),e.classList.add("dragging"),me.size>=2&&(vt=!0),Ge&&(Ge=!1,He(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{Vt=!1,s.setCursor(0,0,!1)}),e.addEventListener("pointermove",i=>{const n=i.clientX/Math.max(1,window.innerWidth)*2-1,u=1-i.clientY/Math.max(1,window.innerHeight)*2,[v,B]=s.screenToGround(g,n,u,34);$t=v,Nt=B,Vt=!0,s.setCursor(v,B,!0);const D=me.get(i.pointerId);if(!D)return;const Z=i.clientX-D.x,Q=i.clientY-D.y;if(D.x=i.clientX,D.y=i.clientY,me.size===1&&!vt){const le=Math.hypot(i.clientX-D.startX,i.clientY-D.startY);if(D.btn===2||i.shiftKey){const pe=-Math.sin(g.yaw),se=Math.cos(g.yaw),ze=Math.cos(g.yaw),tt=Math.sin(g.yaw),Te=g.orthoH*.0014;g.camX=Math.max(0,Math.min(s.tier.wx,g.camX-Z*pe*Te+Q*ze*Te)),g.camZ=Math.max(0,Math.min(s.tier.wz,g.camZ-Z*se*Te+Q*tt*Te))}else fe&&le>4&&!ke&&(ke=!0,He(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),g.yaw=(g.yaw+Z*.0065+Math.PI*2)%(Math.PI*2),g.pitch=Math.max(.18,Math.min(1.42,g.pitch+Q*.0055))}else if(me.size===2){const le=Array.from(me.values()),he=Math.hypot(le[0].x-le[1].x,le[0].y-le[1].y);bt>0&&Ne(bt/Math.max(10,he)),bt=he}});const wi=i=>{var u;const n=me.get(i.pointerId);if(i.type==="pointerup"&&n&&n.btn===0&&!vt&&me.size===1&&Math.hypot(i.clientX-n.startX,i.clientY-n.startY)<=5){const v=i.clientX/Math.max(1,window.innerWidth)*2-1,B=1-i.clientY/Math.max(1,window.innerHeight)*2,[D,Z]=s.screenToGround(g,v,B,34);if(i.shiftKey)s.addCrater(D,Z,22*(s.tier.wx/512),Se),Ke=D,Je=Z,ve=0,T=!0,C();else{const Q=((u=s.getBloodHud())==null?void 0:u.activeRole)===2?s.elementPreset.code:-1;s.startHeroAction(D,Z,!1,Q),T=!0,W(!0)}}else if(i.type==="pointerup"&&n&&n.btn===2&&Math.hypot(i.clientX-n.startX,i.clientY-n.startY)<=5){const v=i.clientX/Math.max(1,window.innerWidth)*2-1,B=1-i.clientY/Math.max(1,window.innerHeight)*2,[D,Z]=s.screenToGround(g,v,B,34);s.startHeroAction(D,Z,!0,-1),T=!0,W(!0)}if(me.delete(i.pointerId),me.size<2&&(bt=0),me.size===0&&(e.classList.remove("dragging"),vt=!1,ke&&fe)){const v=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Me(v,.34)}};e.addEventListener("pointerup",wi),e.addEventListener("pointercancel",wi),e.addEventListener("wheel",i=>{i.preventDefault(),Ne(Math.exp(Math.max(-120,Math.min(120,i.deltaY))*.0012))},{passive:!1}),window.addEventListener("resize",()=>{je||s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>"gpu",hasWebGpu:()=>!0,getLoadMs:()=>Math.round(t.getElapsedMs()),getGpuStats:()=>s.lastStats,getGpuTiers:()=>s.availableTiers,setMode:i=>(i==="gpu"||et(),!0),setTier:i=>{const n=s.setTierById(i);return n&&(Ae(),C()),n},setFx:i=>{s.setFxPreset(i),ve=1.2,T=!0,C()},addCrater:(i,n,u)=>{const v=i??g.camX,B=n??g.camZ;s.addCrater(v,B,u??22*(s.tier.wx/512),Se),Ke=v,Je=B,ve=0,T=!0,C()},clearCraters:()=>{s.clearCraters(),T=!0,W(!0),C()},setTod:i=>{s.setTod(i),C()},setWeather:i=>{s.setWeather(i),T=!0,C()},setMap:i=>{s.setMap(i),T=!0,C()},setTactics:i=>{s.setTactics(i),C()},setElement:i=>{s.setElementCode(i),C()},nextTurn:()=>{const i=s.nextTurn(Se);return T=!0,C(),i},undo:()=>{const i=s.undo();return i&&(T=!0,C()),i},hasBloodWasm:()=>s.hasBloodWasm,getBloodHud:()=>s.getBloodHud(),getBloodUnits:()=>s.getBloodUnits(),selectHero:i=>s.selectHero(i),setStrategy:(i,n)=>s.setCommanderStrategy(i,n),setMoveInput:(i,n,u=0,v=0)=>s.setMoveInput(i,n,u,v),queueMoveEdge:i=>s.queueMoveEdge(i),startAction:(i,n,u=!1,v=-1)=>s.startHeroAction(i,n,u,v),castMagic:(i,n,u)=>s.castHeroMagic(i,n,u),rewindSand:()=>s.rewindSand(),setSandboxMode:i=>Dt(i),toggleDummy:()=>(Oe=s.toggleSandboxDummy(),Oe),setTuning:i=>{Object.assign(J,i),xt(),s.setHeroTuning(J)},getTimelineMeta:()=>s.readTimelineMeta(),scrubTimeline:i=>{const n=s.scrubTimeline(i);return n>=0&&(oe.value=String(n),W(!0)),n},rewindToTimeline:i=>s.rewindToTimeline(i),setFastForward:i=>{s.setEnemyFastForward(i),W(!0)},moveUnit:(i,n)=>s.commandMoveToWorld(i,n),setTriGrid:i=>s.setTriGridEnabled(i),setTriGridLines:i=>s.setTriGridLines(i),setIsoSnap:i=>{if(fe=i,i){const n=(Math.round((g.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Me(n,.01)}},setGpuOrthoH:i=>{g.orthoH=i,ue=i},getTriInfo:()=>s.triRenderInfo,runBench:()=>qt()},e.style.display="block",z.style.display="flex",A.style.display=a.sandboxParam?"none":"flex",X.style.display="flex",Ae(),C(),W(!0),hi(),t.setProgress(96,"Rendering first voxel frame…",`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU HDR`,3),s.renderFrame(g,0,.016,Ke,Je,15,1,!0,!0),pt=1,T=!1,c.style.display="flex",r.style.display="flex",t.finish(`${s.tier.wx}×${s.tier.wy}×${s.tier.wz} WebGPU + Blood WASM`);let yi=performance.now();function zi(i){if(je||(requestAnimationFrame(zi),_t))return;const n=Math.min(.1,(i-yi)/1e3);yi=i,ft=ft*.9+n*1e3*.1;const u=(ie.has("d")||ie.has("arrowright")?1:0)-(ie.has("a")||ie.has("arrowleft")?1:0),v=(ie.has("s")||ie.has("arrowdown")?1:0)-(ie.has("w")||ie.has("arrowup")?1:0),B=s.tier,D=(ie.has("shift")?rs:0)|(ie.has(" ")?os:0)|(ie.has("c")||ie.has("control")?cs:0)|(ie.has("f")||Ot?us:0);if(u!==0||v!==0){const ee=-Math.sin(g.yaw),Ie=Math.cos(g.yaw),ne=Math.cos(g.yaw),jt=Math.sin(g.yaw);s.setMoveInput(u*ee-v*ne,u*Ie-v*jt,D,0)}else s.setMoveInput(0,0,D,0);if(g.orthoH+=(ue-g.orthoH)*(1-Math.exp(-14*n)),Ge){We=Math.min(1,We+n/Math.max(.05,mi));const ee=1-Math.pow(1-We,3);g.yaw=(_i+Ut*ee+Math.PI*2)%(Math.PI*2),g.pitch=Lt+(Ee-Lt)*ee,We>=1&&(g.yaw=ht,g.pitch=Ee,Ge=!1,ke=!1,He(!1))}{Se+=n,ve+=n;const ee=4.2*(B.wx/512);ve>ee&&(ve=0)}const Z=15+ve*78,Q=T||s.fxPreset.mode>0||s.weatherLabel!=="OFF";T=!1;const le=pt%30===0;if(s.renderFrame(g,Se,n,Ke,Je,Z,1,Q,le),ae&&Pe.length>1&&(Ht+=n,Ht>=.22)){Ht-=.22;const ee=(parseInt(oe.value,10)||0)+1;ee>=Pe.length?ae=!1:(oe.value=String(ee),s.scrubTimeline(ee),T=!0)}const he=s.getBloodHud();if(s.isTimeFlowing&&!_e&&(!he||he.activeSide===0)){const ee=s.getActiveHeroWorldPos();if(ee){const Ie=1-Math.exp(-6.5*n);g.camX+=(ee[0]-g.camX)*Ie,g.camZ+=(ee[1]-g.camZ)*Ie}}pt++,hi(),W();const pe=Math.round(1e3/Math.max(.1,ft));m.textContent=`${pe} FPS`;const se=s.lastStats,ze=s.getResolution(),tt=se.solidVoxels>0?`${(se.solidVoxels/1e6).toFixed(2)}M`:`${(se.totalCells*.2/1e6).toFixed(1)}M`,Te=se.stampedVoxels>0?`${(se.stampedVoxels/1e6).toFixed(2)}M`:"—",Zt=se.fxVoxels>0?`${(se.fxVoxels/1e3).toFixed(0)}k`:"—";pt%30===1&&C();const ce=s.getBloodHud(),Y=ce?`🩸 SIMULTANEOUS ACTION-TIME BLOOD: R${ce.round}  |  ${ce.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(ce.timeLeftMs/1e3).toFixed(1)}s/${(ce.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(ce.activeTurnStamMs/1e3).toFixed(1)}s/${(ce.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${ce.sandCharges}/${ce.sandMax}
`:"",V=s.triRenderInfo,$=V.active?`TRI-GRID 1x (${Math.round(V.cols*V.rows/1e3)}k tris vs ${Math.round(ze.w*ze.h/1e3)}k px)`:ke?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";f.textContent=`⚡ WEBGPU 6-PASS HDR + ${$}  |  ${pe} FPS (${ft.toFixed(1)} ms)  |  ${ze.w}×${ze.h}
`+Y+`Volume: ${B.wx}×${B.wy}×${B.wz} (${(se.totalCells/1e6).toFixed(1)}M cells)  |  World: ${tt} vox  |  Knights+Str: ${Te} vox  |  FX: ${Zt}
VRAM: ${se.vramMiB} MiB (${se.activeBricks.toLocaleString()}/${se.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${fe?"LOCKED":"FREE"}
WASD: Omnidirectional Move (Stop=Freeze)  |  Space: Jump / 2x Double-Jump / 3x Fly  |  Z: Roll / Dash  |  [G] Strategy
Click/J: Attack  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic  |  [1-3] Commander  |  [Enter] Snap & End Turn`+(mt?`
${mt}`:"")}requestAnimationFrame(zi)}async function ks(){const s=ii(),e=document.getElementById("gpu-canvas"),t=new URLSearchParams(window.location.search),a=t.get("scene"),c=t.get("mode"),l=t.get("tier"),r=t.get("fx"),f=t.get("sandbox")==="1",m=a!=="mega",x=m||c==="tri2d"||c==="3d"||c==="2d";s.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":f?"🧪 SANDBOX LAB · 1-KNIGHT TUNING":"⚔️ SKYBRIDGE BASTION · VOXEL SRPG");const _=async y=>{const z=document.getElementById("loading");z&&(z.classList.remove("fade-out"),z.style.display="flex");const p=ii();p.setTitle(m?"🏰 TACTICAL COURTYARD SHOWCASE":"⚔️ SKYBRIDGE BASTION · WEBGL2 TRI-2D"),p.setProgress(8,"Loading WebGL2 Tri-2D engine…",y||rt.lastInitError||"Fetching Three.js renderer",0);const{bootWebGLSession:P}=await Ii(async()=>{const{bootWebGLSession:S}=await import("./webgl_session-BxvEqghv.js");return{bootWebGLSession:S}},__vite__mapDeps([0,1,2]),import.meta.url);await P(p,null)};if(x)s.setProgress(8,"Loading WebGL2 Tri-2D engine…","Fetching Three.js chunk",0);else{const y=await rt.tryCreate(e,(z,p,P,S)=>{s.setProgress(z,p,P,S)});if(y){Ss(y,e,s,{tierParam:l,fxParam:r,sandboxParam:f,onSwitchToWebGL:z=>{_(z).catch(p=>s.fail(String(p)))}});return}s.setProgress(10,"Switching to WebGL2 Tri-2D fallback…",rt.lastInitError||"WebGPU unavailable",0)}const{bootWebGLSession:d}=await Ii(async()=>{const{bootWebGLSession:y}=await import("./webgl_session-BxvEqghv.js");return{bootWebGLSession:y}},__vite__mapDeps([0,1,2]),import.meta.url);await d(s,null)}ks().catch(s=>{ii().fail(String(s)),console.error(s)});export{ss as C,Ai as D,Ce as H,Ci as I,as as M,we as S,rt as W,Gi as a,ns as b,ds as c,ls as d,rs as e,os as f,cs as g,us as h};
