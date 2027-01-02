const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl_session-C2E6CSd3.js","./shaders-Dloa3xct.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var Or=Object.defineProperty;var Dr=(r,e,t)=>e in r?Or(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>Dr(r,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";const Nr="modulepreload",$r=function(r,e){return new URL(r,e).href},hr={},pr=function(e,t,s){let n=Promise.resolve();if(t&&t.length>0){let a=function(f){return Promise.all(f.map(_=>Promise.resolve(_).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};const u=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),v=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));n=a(t.map(f=>{if(f=$r(f,s),f in hr)return;hr[f]=!0;const _=f.endsWith(".css"),z=_?'[rel="stylesheet"]':"";if(!!s)for(let T=u.length-1;T>=0;T--){const M=u[T];if(M.href===f&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${z}`))return;const x=document.createElement("link");if(x.rel=_?"stylesheet":Nr,_||(x.as="script"),x.crossOrigin="",x.href=f,v&&x.setAttribute("nonce",v),document.head.appendChild(x),_)return new Promise((T,M)=>{x.addEventListener("load",T),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${f}`)))})}))}function c(a){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=a,window.dispatchEvent(u),!u.defaultPrevented)throw a}return n.then(a=>{for(const u of a||[])u.status==="rejected"&&c(u.reason);return e().catch(c)})},_t={microvoxel:{label:"Micro-Voxel",cfg:{useMicroVoxel:!0,density:92,charScale:1.08,smoothness:.26,outline:.68,rimLight:.75,specular:.9,celShade:.25,contactShadow:.72,slashGlow:1.05}},inkcel:{label:"Ink + Cel",cfg:{useMicroVoxel:!0,density:84,charScale:1.12,smoothness:.45,outline:.96,rimLight:.95,specular:.8,celShade:.85,contactShadow:.76,slashGlow:1.3}},miniature:{label:"Miniature",cfg:{useMicroVoxel:!0,density:128,charScale:1.08,smoothness:.92,outline:.34,rimLight:.68,specular:1.15,celShade:.12,contactShadow:.78,slashGlow:.95}},retro:{label:"Retro Crisp",cfg:{useMicroVoxel:!0,density:48,charScale:1.04,smoothness:0,outline:.55,rimLight:.5,specular:.48,celShade:.22,contactShadow:.62,slashGlow:.9}}},yr={..._t.microvoxel.cfg},Vr=`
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

struct CharVisualUniforms {
  p0: vec4<f32>, // x=density, y=charScale, z=smoothness, w=outline
  p1: vec4<f32>, // x=rimLight, y=specular, z=celShade, w=contactShadow
  p2: vec4<f32>, // x=slashGlow, y=instCount, z=enabled(0/1), w=timeS
};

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

struct PointLight {
  pos_radius: vec4<f32>,
  color_intensity: vec4<f32>,
};

@group(0) @binding(0) var<storage, read> instances: array<StampInstance>;
@group(0) @binding(1) var<storage, read> surface_y: array<i32>;
@group(0) @binding(2) var<storage, read> lights: array<PointLight>;
@group(0) @binding(3) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(4) var world_depth: texture_2d<f32>;
@group(0) @binding(5) var char_color: texture_storage_2d<rgba16float, write>;
@group(0) @binding(6) var char_meta: texture_storage_2d<rgba16float, write>;
@group(0) @binding(7) var<uniform> u: FrameUniforms;
@group(0) @binding(8) var<uniform> cv: CharVisualUniforms;

var<workgroup> s_lights: array<PointLight, 16>;
var<workgroup> s_chars: array<StampInstance, 24>;
var<workgroup> s_char_base_y: array<f32, 24>;
var<workgroup> s_char_count: atomic<u32>;

fn srgb_to_lin(c: vec3<f32>) -> vec3<f32> {
  return pow(max(c, vec3<f32>(0.0)), vec3<f32>(2.2));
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

fn fwd_rot_dir(v: vec3<f32>, ang: vec3<f32>) -> vec3<f32> {
  var d = v;
  if (abs(ang.x) > 0.0005) { d = rot_x(d, ang.x); }
  if (abs(ang.y) > 0.0005) { d = rot_y(d, ang.y); }
  if (abs(ang.z) > 0.0005) { d = rot_z(d, ang.z); }
  return d;
}

fn inv_rot_pt(v: vec3<f32>, piv: vec3<f32>, ang: vec3<f32>) -> vec3<f32> {
  var d = v - piv;
  if (abs(ang.z) > 0.0005) { d = rot_z(d, -ang.z); }
  if (abs(ang.y) > 0.0005) { d = rot_y(d, -ang.y); }
  if (abs(ang.x) > 0.0005) { d = rot_x(d, -ang.x); }
  return d + piv;
}

fn inv_rot_dir(v: vec3<f32>, ang: vec3<f32>) -> vec3<f32> {
  var d = v;
  if (abs(ang.z) > 0.0005) { d = rot_z(d, -ang.z); }
  if (abs(ang.y) > 0.0005) { d = rot_y(d, -ang.y); }
  if (abs(ang.x) > 0.0005) { d = rot_x(d, -ang.x); }
  return d;
}

fn sd_box(p: vec3<f32>, b: vec3<f32>) -> f32 {
  let q = abs(p) - b;
  return length(max(q, vec3<f32>(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}

fn sd_ellipsoid(p: vec3<f32>, r: vec3<f32>) -> f32 {
  let k0 = length(p / r);
  let k1 = length(p / (r * r));
  return select(0.0f, k0 * (k0 - 1.0) / max(k1, 1e-5), k0 > 1e-5);
}

fn sd_capsule(p: vec3<f32>, a: vec3<f32>, b: vec3<f32>, r: f32) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

fn sd_cone_y(p: vec3<f32>, y0: f32, y1: f32, r0: f32, r1: f32) -> f32 {
  let h = max(0.01, y1 - y0);
  let t = clamp((p.y - y0) / h, 0.0, 1.0);
  let r = mix(r0, r1, t);
  let d_rad = length(p.xz) - r;
  let d_y = max(y0 - p.y, p.y - y1);
  return max(d_rad, d_y);
}

// Material slots:
//  1=steel_hi, 2=steel, 3=steel_dark, 4=iron/joint, 5=visor_dark, 6=eye_emissive,
//  7=team_hi, 8=team, 9=team_dark, 10=gold_hi, 11=gold, 12=leather, 13=wood,
//  14=blade_hi, 15=blade, 16=skin, 17=rune_emissive
struct MatProps {
  albedo: vec3<f32>,
  metallic: f32,
  emissive: f32,
};

fn eval_material(mat_id: i32, team: u32) -> MatProps {
  // Clean cohesive heroic color-blocks per team (0=Royal Blue, 1=Crimson Legion, 2=Active Player Burnished Steel/Cobalt/Gold!)
  var steel_hi   = vec3<f32>(0.80, 0.85, 0.92);
  var steel      = vec3<f32>(0.54, 0.60, 0.70);
  var steel_dark = vec3<f32>(0.27, 0.32, 0.42);
  var iron       = vec3<f32>(0.15, 0.18, 0.24);
  var team_hi    = vec3<f32>(0.22, 0.48, 0.96);
  var team_mid   = vec3<f32>(0.10, 0.28, 0.76);
  var team_dark  = vec3<f32>(0.05, 0.14, 0.44);
  var gold_hi    = vec3<f32>(1.00, 0.78, 0.24);
  var gold       = vec3<f32>(0.84, 0.56, 0.12);
  var eye_col    = vec3<f32>(0.24, 0.92, 1.00);
  var rune_col   = vec3<f32>(0.24, 0.92, 1.00);

  if (team == 1u) {
    steel_hi   = vec3<f32>(0.64, 0.60, 0.68);
    steel      = vec3<f32>(0.38, 0.35, 0.43);
    steel_dark = vec3<f32>(0.19, 0.17, 0.23);
    iron       = vec3<f32>(0.11, 0.09, 0.14);
    team_hi    = vec3<f32>(0.94, 0.24, 0.20);
    team_mid   = vec3<f32>(0.68, 0.10, 0.12);
    team_dark  = vec3<f32>(0.38, 0.04, 0.07);
    gold_hi    = vec3<f32>(0.98, 0.66, 0.24);
    gold       = vec3<f32>(0.74, 0.42, 0.12);
    eye_col    = vec3<f32>(1.00, 0.34, 0.14);
    rune_col   = vec3<f32>(1.00, 0.38, 0.12);
  } else if (team >= 2u) {
    steel_hi   = vec3<f32>(0.84, 0.88, 0.95);
    steel      = vec3<f32>(0.58, 0.64, 0.74);
    steel_dark = vec3<f32>(0.29, 0.34, 0.44);
    team_hi    = vec3<f32>(0.20, 0.50, 0.98);
    team_mid   = vec3<f32>(0.09, 0.28, 0.78);
    team_dark  = vec3<f32>(0.05, 0.14, 0.46);
    gold_hi    = vec3<f32>(1.00, 0.79, 0.22);
    gold       = vec3<f32>(0.86, 0.58, 0.12);
    eye_col    = vec3<f32>(0.28, 0.95, 1.00);
    rune_col   = vec3<f32>(0.26, 0.94, 1.00);
  }

  if (mat_id == 1)  { return MatProps(steel_hi, 0.92, 0.0); }
  if (mat_id == 2)  { return MatProps(steel, 0.82, 0.0); }
  if (mat_id == 3)  { return MatProps(steel_dark, 0.68, 0.0); }
  if (mat_id == 4)  { return MatProps(iron, 0.45, 0.0); }
  if (mat_id == 5)  { return MatProps(vec3<f32>(0.05, 0.06, 0.09), 0.15, 0.0); }
  if (mat_id == 6)  { return MatProps(eye_col, 0.0, 2.25); }
  if (mat_id == 7)  { return MatProps(team_hi, 0.08, 0.0); }
  if (mat_id == 8)  { return MatProps(team_mid, 0.06, 0.0); }
  if (mat_id == 9)  { return MatProps(team_dark, 0.05, 0.0); }
  if (mat_id == 10) { return MatProps(gold_hi, 0.96, 0.0); }
  if (mat_id == 11) { return MatProps(gold, 0.90, 0.0); }
  if (mat_id == 12) { return MatProps(vec3<f32>(0.42, 0.25, 0.13), 0.10, 0.0); }
  if (mat_id == 13) { return MatProps(vec3<f32>(0.52, 0.32, 0.16), 0.08, 0.0); }
  if (mat_id == 14) { return MatProps(vec3<f32>(0.96, 0.98, 1.00), 1.00, 0.0); }
  if (mat_id == 15) { return MatProps(vec3<f32>(0.76, 0.82, 0.90), 0.95, 0.0); }
  if (mat_id == 16) { return MatProps(vec3<f32>(0.88, 0.69, 0.54), 0.05, 0.0); }
  return MatProps(rune_col, 0.0, 2.45);
}

// Sculpted Heroic 12-Bone SDF + Material Evaluator in Bone Rest-Pose Space!
// Returns vec2(signed_distance, material_id).
fn eval_bone_sdf(role: u32, bid: u32, p: vec3<f32>) -> vec2<f32> {
  // ─── BONE 0: PELVIS + WAIST BELT + ROYAL TABARD / MAGE ROBE SKIRT ───
  if (bid == 0u) {
    if (role == 2u) {
      // Stormage flowing flared robe lower skirt + gold sash
      let d_robe = sd_cone_y(p, 5.0, 21.5, 6.8, 4.8);
      if (d_robe <= 0.0) {
        var m = 8.0;
        if (p.y > 18.8 && p.y < 21.0) { m = 10.0; }
        else if (p.y < 7.2) { m = 11.0; }
        else if (abs(p.x) < 1.8 && p.z > 2.2) { m = 7.0; }
        else if (p.z < -2.2) { m = 9.0; }
        return vec2<f32>(d_robe, m);
      }
      return vec2<f32>(d_robe, 0.0);
    }
    let d_hip = sd_box(p - vec3<f32>(0.0, 19.2, 0.0), vec3<f32>(5.4, 2.4, 3.7)) - 0.5;
    let d_tab_f = sd_box(p - vec3<f32>(0.0, 13.8, 3.4), vec3<f32>(2.4, 4.6, 0.75)) - 0.2;
    let d_tab_b = sd_box(p - vec3<f32>(0.0, 14.2, -3.4), vec3<f32>(2.6, 4.2, 0.70)) - 0.2;
    let d = min(d_hip, min(d_tab_f, d_tab_b));
    if (d <= 0.0) {
      var m = 4.0;
      if (d_tab_f <= 0.1 || d_tab_b <= 0.1) {
        m = select(8.0f, 11.0f, p.y < 10.6 || abs(p.x) > 1.8);
      } else if (p.y >= 19.6 && p.y <= 21.3) {
        m = select(12.0f, 10.0f, abs(p.x) < 1.7 && p.z > 2.2);
      } else if (role == 0u) {
        m = select(2.0f, 11.0f, p.y < 17.6);
      } else {
        m = 12.0;
      }
      return vec2<f32>(d, m);
    }
    return vec2<f32>(d, 0.0);
  }

  // ─── BONE 1: TORSO (HEROIC BROAD CUIRASS / RANGER TUNIC / ARCHMAGE MANTLE) ───
  if (bid == 1u) {
    let taper = clamp((p.y - 21.0) / 11.0, 0.0, 1.0);
    let rx = mix(5.3, select(6.7f, 6.0f, role != 0u), taper);
    let rz = mix(3.8, 4.4, taper);
    let d_core = sd_ellipsoid(p - vec3<f32>(0.0, 26.8, 0.0), vec3<f32>(rx, 6.2, rz));
    let d_gorget = sd_cone_y(p, 30.5, 33.4, 4.2, 3.2);
    var d = min(d_core, d_gorget);
    if (role == 0u) {
      // Sculpted heroic chestplate bevel ridge in front
      let d_plate = sd_box(p - vec3<f32>(0.0, 27.4, 2.2), vec3<f32>(4.6, 4.2, 2.4)) - 0.8;
      d = min(d, d_plate);
    }
    if (d <= 0.0) {
      if (role == 0u) {
        // Knight Cuirass: clean silver steel + bold gold chest crest + dark side straps
        if (p.y > 31.0) { return vec2<f32>(d, 10.0); }
        if (p.z > 3.2 && ((abs(p.x) < 0.95 && p.y > 23.5 && p.y < 30.2) || (abs(p.y - 27.8) < 0.9 && abs(p.x) < 3.1))) {
          return vec2<f32>(d, 10.0);
        }
        if (p.z > 2.4) { return vec2<f32>(d, select(2.0f, 1.0f, p.y > 27.5)); }
        if (abs(p.x) > 4.2 && p.y < 26.0) { return vec2<f32>(d, 4.0); }
        return vec2<f32>(d, 3.0);
      } else if (role == 1u) {
        // Archer Ranger Tunic + Diagonal Leather Baldric Strap
        let strap = abs(p.x * 0.72 + (p.y - 26.5) * 0.68);
        if (strap < 1.25 && p.z > 1.5) { return vec2<f32>(d, select(12.0f, 10.0f, abs(p.x) < 0.8)); }
        return vec2<f32>(d, select(8.0f, 7.0f, p.z > 1.8));
      } else {
        // Stormage Mantle + Gold Trim + Glowing Chest Rune!
        if (p.z > 3.0 && length(vec2<f32>(p.x, p.y - 27.4)) < 1.55) { return vec2<f32>(d, 17.0); }
        if (p.y > 30.0) { return vec2<f32>(d, 10.0); }
        return vec2<f32>(d, select(9.0f, 8.0f, p.z > 0.5));
      }
    }
    return vec2<f32>(d, 0.0);
  }

  // ─── BONE 2: HEAD (GREATHELM + PLUME / RANGER HOOD / ARCHMAGE HAT) ───
  if (bid == 2u) {
    if (role == 0u) {
      // Sculpted Knight Sallet/Greathelm + Angled Visor + Glowing Eyes + Heroic Plume Crest!
      let d_dome = sd_ellipsoid(p - vec3<f32>(0.0, 37.6, 0.2), vec3<f32>(4.6, 4.9, 5.0));
      let d_face = sd_box(p - vec3<f32>(0.0, 36.6, 2.2), vec3<f32>(3.8, 3.6, 3.0)) - 0.85;
      let d_crest = sd_box(p - vec3<f32>(0.0, 42.6, -0.5), vec3<f32>(1.15, 2.6, 4.6)) - 0.45;
      let d_plume = sd_capsule(p, vec3<f32>(0.0, 43.4, -2.5), vec3<f32>(0.0, 38.2, -7.8), 1.75);
      let d_helm = min(d_dome, d_face);
      let d = min(d_helm, min(d_crest, d_plume));
      if (d <= 0.0) {
        if (d_plume <= d_helm && d_plume <= d_crest) {
          return vec2<f32>(d, select(8.0f, 7.0f, p.y > 41.2));
        }
        if (d_crest <= d_helm) {
          return vec2<f32>(d, select(10.0f, 7.0f, p.y > 43.2));
        }
        // Recessed Visor Slit + Twin Blazing Eyes!
        if (p.z > 3.6 && abs(p.y - 37.0) < 1.15 && abs(p.x) < 3.1) {
          if (abs(abs(p.x) - 1.45) < 0.72 && abs(p.y - 37.0) < 0.58) {
            return vec2<f32>(d, 6.0);
          }
          return vec2<f32>(d, 5.0);
        }
        // Golden Crown Rim & Noseguard
        if ((abs(p.x) < 0.75 && p.z > 3.5 && p.y > 35.5 && p.y < 41.5) || abs(p.y - 39.6) < 0.75) {
          return vec2<f32>(d, 10.0);
        }
        return vec2<f32>(d, select(2.0f, 1.0f, p.y > 38.5 || p.z > 2.2));
      }
      return vec2<f32>(d, 0.0);
    } else if (role == 1u) {
      // Archer Deep Pointed Ranger Hood + Shadowed Mask + Focused Eyes
      let d_hood = sd_ellipsoid(p - vec3<f32>(0.0, 37.4, -0.4), vec3<f32>(4.7, 5.0, 5.2));
      let d_tail = sd_capsule(p, vec3<f32>(0.0, 39.5, -3.5), vec3<f32>(0.0, 36.2, -7.8), 2.1);
      let d = min(d_hood, d_tail);
      if (d <= 0.0) {
        if (p.z > 2.9 && abs(p.x) < 2.6 && p.y > 34.4 && p.y < 38.6) {
          if (abs(abs(p.x) - 1.25) < 0.65 && abs(p.y - 37.0) < 0.52) { return vec2<f32>(d, 6.0); }
          if (p.y < 36.2) { return vec2<f32>(d, 5.0); }
          return vec2<f32>(d, 16.0);
        }
        return vec2<f32>(d, select(8.0f, 7.0f, p.y > 39.5));
      }
      return vec2<f32>(d, 0.0);
    } else {
      // Stormage Iconic Wide-Brimmed Pointed Archmage Hat + Shadowed Face + Blazing Eyes!
      let d_head = sd_ellipsoid(p - vec3<f32>(0.0, 36.2, 0.2), vec3<f32>(3.8, 4.1, 4.0));
      let d_brim = sd_ellipsoid(p - vec3<f32>(0.0, 39.6, 0.0), vec3<f32>(8.2, 1.15, 8.2));
      let d_cone = sd_cone_y(p - vec3<f32>(0.0, 0.0, -0.3 * max(0.0, p.y - 40.0)), 39.8, 49.5, 4.6, 0.6);
      let d = min(d_head, min(d_brim, d_cone));
      if (d <= 0.0) {
        if (d_head < min(d_brim, d_cone)) {
          if (p.z > 2.6 && abs(abs(p.x) - 1.25) < 0.65 && abs(p.y - 36.6) < 0.55) { return vec2<f32>(d, 6.0); }
          return vec2<f32>(d, 5.0);
        }
        if (p.y > 40.4 && p.y < 42.2) { return vec2<f32>(d, 10.0); }
        if (d_brim < d_cone && length(p.xz) > 6.8) { return vec2<f32>(d, 11.0); }
        return vec2<f32>(d, select(9.0f, 8.0f, p.y > 43.0));
      }
      return vec2<f32>(d, 0.0);
    }
  }

  // ─── BONE 3: FLOWING 3-SEGMENT RIPPLING CAPE (OR ARCHER QUIVER + SCARF) ───
  if (bid == 3u) {
    if (role == 1u) {
      let d_quiv = sd_capsule(p, vec3<f32>(2.4, 24.0, -4.4), vec3<f32>(-2.8, 34.5, -5.2), 1.85);
      let d_scarf = sd_box(p - vec3<f32>(0.0, 26.2, -5.2), vec3<f32>(3.0, 5.8, 0.85)) - 0.3;
      let d = min(d_quiv, d_scarf);
      if (d <= 0.0) {
        if (d_quiv <= d_scarf) { return vec2<f32>(d, select(12.0f, 1.0f, p.y > 32.8)); }
        return vec2<f32>(d, select(8.0f, 7.0f, p.y > 28.0));
      }
      return vec2<f32>(d, 0.0);
    }
    // Billowing tapered cloak with subtle cloth wave ripple!
    let t_y = clamp((31.5 - p.y) / 22.0, 0.0, 1.0);
    let wave = sin(t_y * 4.5 + cv.p2.w * 4.2) * (1.15 * t_y);
    let cz = -3.8 - t_y * 3.8 + wave;
    let hw = mix(5.2, 7.2, t_y);
    let q = vec3<f32>(p.x, p.y - 20.5, p.z - cz);
    let d = sd_box(q, vec3<f32>(hw, 11.2, 1.05)) - 0.25;
    if (d <= 0.0) {
      if (p.y < 11.6 || abs(p.x) > hw - 1.05) { return vec2<f32>(d, 11.0); }
      if (p.z < cz - 0.1) { return vec2<f32>(d, select(8.0f, 7.0f, abs(p.x) < 2.2)); }
      return vec2<f32>(d, 9.0);
    }
    return vec2<f32>(d, 0.0);
  }

  // ─── BONE 4 / 6: UPPER ARMS + HEROIC SCULPTED PAULDRONS! ───
  if (bid == 4u || bid == 6u) {
    let sx = select(-1.0f, 1.0f, bid == 6u);
    let d_arm = sd_capsule(p, vec3<f32>(sx * 7.2, 29.8, 0.0), vec3<f32>(sx * 8.0, 23.0, 0.0), 2.25);
    let p_rad = select(vec3<f32>(3.6, 3.2, 3.8), vec3<f32>(4.4, 3.8, 4.4), role == 0u);
    let d_pauld = sd_ellipsoid(p - vec3<f32>(sx * 7.4, 30.8, 0.0), p_rad);
    let d = min(d_arm, d_pauld);
    if (d <= 0.0) {
      if (d_pauld <= d_arm) {
        if (role == 0u) {
          if (p.y < 28.4 || abs(p.x - sx * 7.4) > 3.2) { return vec2<f32>(d, 10.0); }
          return vec2<f32>(d, select(2.0f, 1.0f, p.y > 31.4));
        }
        return vec2<f32>(d, select(8.0f, 11.0f, p.y < 29.0));
      }
      return vec2<f32>(d, select(4.0f, 3.0f, role == 0u));
    }
    return vec2<f32>(d, 0.0);
  }

  // ─── BONE 5: RIGHT FOREARM + ICONIC GREATSWORD / RUNESTAFF / ARROW ───
  if (bid == 5u) {
    let d_fa = sd_capsule(p, vec3<f32>(-8.0, 23.0, 0.0), vec3<f32>(-8.4, 17.5, 2.2), 2.05);
    if (role == 0u) {
      // Heroic Knight Greatsword (extending forward +Z from right gauntlet at (-8.4, 17.5, 2.2)!)
      let d_hilt = sd_capsule(p, vec3<f32>(-8.4, 17.5, -2.5), vec3<f32>(-8.4, 17.5, 5.2), 1.0);
      let d_guard = sd_box(p - vec3<f32>(-8.4, 17.5, 5.6), vec3<f32>(3.6, 1.15, 0.95)) - 0.25;
      let blade_t = clamp((p.z - 6.2) / 22.0, 0.0, 1.0);
      let bw = mix(2.05, 0.35, blade_t * blade_t);
      let d_blade = sd_box(p - vec3<f32>(-8.4, 17.5, 17.2), vec3<f32>(bw, 0.65, 11.4)) - 0.15;
      let d = min(min(d_fa, d_hilt), min(d_guard, d_blade));
      if (d <= 0.0) {
        if (d_blade <= min(d_fa, min(d_hilt, d_guard))) {
          if (abs(p.x + 8.4) < 0.55 && p.z < 22.0) { return vec2<f32>(d, 3.0); } // dark blade fuller
          return vec2<f32>(d, select(15.0f, 14.0f, abs(p.x + 8.4) > bw * 0.55 || p.z > 24.0));
        }
        if (d_guard <= min(d_fa, d_hilt)) { return vec2<f32>(d, 10.0); }
        if (d_hilt <= d_fa) { return vec2<f32>(d, select(12.0f, 10.0f, p.z < -0.5)); }
        return vec2<f32>(d, select(2.0f, 10.0f, p.y < 19.2));
      }
      return vec2<f32>(d, 0.0);
    } else if (role == 2u) {
      // Stormage Tall Crystal Runestaff + Blazing Arcane Crown!
      let d_shaft = sd_capsule(p, vec3<f32>(-8.4, 4.0, 3.5), vec3<f32>(-8.4, 34.5, 3.5), 1.05);
      let d_crown = sd_ellipsoid(p - vec3<f32>(-8.4, 37.2, 3.5), vec3<f32>(2.6, 3.2, 2.6));
      let d_ring = sd_box(p - vec3<f32>(-8.4, 34.2, 3.5), vec3<f32>(2.4, 0.9, 2.4)) - 0.25;
      let d = min(min(d_fa, d_shaft), min(d_crown, d_ring));
      if (d <= 0.0) {
        if (d_crown <= min(d_fa, min(d_shaft, d_ring))) { return vec2<f32>(d, 17.0); }
        if (d_ring <= min(d_fa, d_shaft)) { return vec2<f32>(d, 10.0); }
        if (d_shaft <= d_fa) { return vec2<f32>(d, 13.0); }
        return vec2<f32>(d, 8.0);
      }
      return vec2<f32>(d, 0.0);
    } else {
      // Archer Right Gauntlet + Frost-Tipped Arrow
      let d_arr = sd_capsule(p, vec3<f32>(-8.4, 17.5, -2.0), vec3<f32>(-8.4, 17.5, 13.5), 0.65);
      let d = min(d_fa, d_arr);
      if (d <= 0.0) {
        if (d_arr <= d_fa) { return vec2<f32>(d, select(13.0f, 17.0f, p.z > 10.5)); }
        return vec2<f32>(d, 12.0);
      }
      return vec2<f32>(d, 0.0);
    }
  }

  // ─── BONE 7: LEFT FOREARM + KITE SHIELD / RECURVE LONGBOW / FLOATING ARCANE ORB ───
  if (bid == 7u) {
    let d_fa = sd_capsule(p, vec3<f32>(8.0, 23.0, 0.0), vec3<f32>(8.4, 17.8, 2.2), 2.05);
    if (role == 0u) {
      // Sculpted Heraldic Kite Shield (tapered bottom, gold border trim, bright steel center boss!)
      let sh_t = clamp((23.5 - p.y) / 14.5, 0.0, 1.0);
      let sh_z = mix(4.6, 1.1, sh_t * sh_t);
      let d_sh = sd_box(p - vec3<f32>(10.2, 17.4, 2.8), vec3<f32>(1.25, 7.6, sh_z)) - 0.35;
      let d_boss = sd_ellipsoid(p - vec3<f32>(11.2, 18.8, 2.8), vec3<f32>(1.1, 1.8, 1.8));
      let d = min(d_fa, min(d_sh, d_boss));
      if (d <= 0.0) {
        if (d_boss <= min(d_fa, d_sh)) { return vec2<f32>(d, 10.0); }
        if (d_sh <= d_fa) {
          let on_rim = abs(p.z - 2.8) > sh_z - 1.15 || p.y > 23.6 || p.y < 11.4;
          if (on_rim) { return vec2<f32>(d, 10.0); }
          if (abs(p.z - 2.8) < 0.85 || abs(p.y - 18.8) < 0.85) { return vec2<f32>(d, 1.0); }
          return vec2<f32>(d, select(8.0f, 7.0f, p.y > 18.8));
        }
        return vec2<f32>(d, 2.0);
      }
      return vec2<f32>(d, 0.0);
    } else if (role == 1u) {
      // Curved Recurve Longbow!
      let bow_z = 6.8 - (p.y - 18.5) * (p.y - 18.5) * 0.042;
      let d_bow = sd_box(p - vec3<f32>(8.8, 18.5, bow_z), vec3<f32>(0.95, 11.5, 1.15)) - 0.25;
      let d = min(d_fa, d_bow);
      if (d <= 0.0) {
        if (d_bow <= d_fa) { return vec2<f32>(d, select(13.0f, 10.0f, abs(p.y - 18.5) > 9.2)); }
        return vec2<f32>(d, 12.0);
      }
      return vec2<f32>(d, 0.0);
    } else {
      // Floating Glowing Arcane Orb!
      let d_orb = sd_ellipsoid(p - vec3<f32>(9.6, 19.6, 4.6), vec3<f32>(2.4, 2.4, 2.4));
      let d = min(d_fa, d_orb);
      if (d <= 0.0) {
        if (d_orb <= d_fa) { return vec2<f32>(d, 17.0); }
        return vec2<f32>(d, 8.0);
      }
      return vec2<f32>(d, 0.0);
    }
  }

  // ─── BONE 8 / 10: THIGHS + SCULPTED POLEYN KNEE GUARDS ───
  if (bid == 8u || bid == 10u) {
    let sx = select(-1.0f, 1.0f, bid == 8u);
    let cx = sx * 3.3;
    let d_th = sd_capsule(p, vec3<f32>(cx, 17.8, 0.0), vec3<f32>(cx, 10.2, 0.0), 2.55);
    let d_kn = sd_ellipsoid(p - vec3<f32>(cx, 10.5, 2.1), vec3<f32>(2.15, 2.05, 1.75));
    let d = min(d_th, d_kn);
    if (d <= 0.0) {
      if (role == 0u) {
        if (d_kn <= d_th) { return vec2<f32>(d, select(1.0f, 10.0f, abs(p.y - 10.8) < 0.65)); }
        return vec2<f32>(d, select(3.0f, 2.0f, p.z > 0.4));
      }
      return vec2<f32>(d, select(9.0f, 12.0f, d_kn <= d_th));
    }
    return vec2<f32>(d, 0.0);
  }

  // ─── BONE 9 / 11: GREAVES + ARMORED SABATON BOOTS ───
  let sx = select(-1.0f, 1.0f, bid == 9u);
  let cx = sx * 3.3;
  let d_sh = sd_capsule(p, vec3<f32>(cx, 10.0, 0.0), vec3<f32>(cx, 3.2, 0.0), 2.25);
  let d_bt = sd_box(p - vec3<f32>(cx, 1.9, 1.2), vec3<f32>(2.35, 1.9, 3.8)) - 0.45;
  let d = min(d_sh, d_bt);
  if (d <= 0.0) {
    if (role == 0u) {
      if (p.y < 0.8) { return vec2<f32>(d, 4.0); }
      if (p.y > 2.6 && p.y < 3.9 && p.z > 1.5) { return vec2<f32>(d, 10.0); }
      return vec2<f32>(d, select(2.0f, 1.0f, p.z > 1.8));
    }
    return vec2<f32>(d, select(12.0f, 4.0f, p.y < 1.2));
  }
  return vec2<f32>(d, 0.0);
}

fn eval_bone_grad(role: u32, bid: u32, p: vec3<f32>, eps: f32) -> vec3<f32> {
  let e1 = vec3<f32>( eps, -eps, -eps);
  let e2 = vec3<f32>(-eps, -eps,  eps);
  let e3 = vec3<f32>(-eps,  eps, -eps);
  let e4 = vec3<f32>( eps,  eps,  eps);
  let g = e1 * eval_bone_sdf(role, bid, p + e1).x
        + e2 * eval_bone_sdf(role, bid, p + e2).x
        + e3 * eval_bone_sdf(role, bid, p + e3).x
        + e4 * eval_bone_sdf(role, bid, p + e4).x;
  let l = length(g);
  return select(vec3<f32>(0.0, 1.0, 0.0), g / l, l > 1e-5);
}

struct BoneHit {
  hit: bool,
  t: f32,
  n_b: vec3<f32>,
  mat_id: i32,
  edge_bevel: f32,
};

fn trace_bone_microvoxels(
  role: u32,
  bid: u32,
  ro_b: vec3<f32>,
  rd_b: vec3<f32>,
  bmin: vec3<f32>,
  bmax: vec3<f32>,
  step_sz: f32,
  t_limit: f32,
  smoothness: f32
) -> BoneHit {
  var res = BoneHit(false, t_limit, vec3<f32>(0.0, 1.0, 0.0), 0, 0.0);
  let inv_rd = vec3<f32>(
    select(1e6f, 1.0 / rd_b.x, abs(rd_b.x) > 1e-6),
    select(1e6f, 1.0 / rd_b.y, abs(rd_b.y) > 1e-6),
    select(1e6f, 1.0 / rd_b.z, abs(rd_b.z) > 1e-6)
  );
  let t0v = (bmin - ro_b) * inv_rd;
  let t1v = (bmax - ro_b) * inv_rd;
  let tmin_v = min(t0v, t1v);
  let tmax_v = max(t0v, t1v);
  let t_enter = max(max(tmin_v.x, tmin_v.y), max(tmin_v.z, 0.0));
  let t_exit = min(min(tmax_v.x, tmax_v.y), min(tmax_v.z, t_limit));
  if (t_enter >= t_exit) { return res; }

  // 3D Micro-Voxel DDA directly in bone rest-pose quantized grid (ZERO voxel boil, ZERO pinholes!)
  let inv_step = 1.0 / step_sz;
  let ro_g = ro_b * inv_step;
  let g_enter = t_enter * inv_step;
  let g_exit = t_exit * inv_step;
  let p_start = ro_g + rd_b * (g_enter + 0.002);
  var cell = vec3<i32>(floor(p_start));

  let step_dir = vec3<i32>(
    select(-1, 1, rd_b.x >= 0.0),
    select(-1, 1, rd_b.y >= 0.0),
    select(-1, 1, rd_b.z >= 0.0)
  );
  let t_delta = abs(inv_rd);
  let step_pos = vec3<f32>(
    select(0.0f, 1.0f, rd_b.x >= 0.0),
    select(0.0f, 1.0f, rd_b.y >= 0.0),
    select(0.0f, 1.0f, rd_b.z >= 0.0)
  );
  var t_max = (vec3<f32>(cell) + step_pos - ro_g) * inv_rd;

  var cur_g = g_enter;
  var face_n = vec3<f32>(0.0, 1.0, 0.0);
  if (tmin_v.x >= tmin_v.y && tmin_v.x >= tmin_v.z) { face_n = vec3<f32>(-f32(step_dir.x), 0.0, 0.0); }
  else if (tmin_v.y >= tmin_v.z) { face_n = vec3<f32>(0.0, -f32(step_dir.y), 0.0); }
  else { face_n = vec3<f32>(0.0, 0.0, -f32(step_dir.z)); }

  for (var s = 0; s < 72; s = s + 1) {
    let cp = (vec3<f32>(cell) + vec3<f32>(0.5)) * step_sz;
    let ev = eval_bone_sdf(role, bid, cp);
    if (ev.x <= 0.0 && ev.y > 0.5) {
      res.hit = true;
      res.t = cur_g * step_sz;
      res.mat_id = i32(round(ev.y));
      // Subtle micro-voxel face edge-bevel catchlight!
      let hp_g = ro_g + rd_b * cur_g;
      let f_cell = abs(fract(hp_g) - vec3<f32>(0.5));
      let edge_d = max(min(f_cell.x, f_cell.y), max(min(f_cell.y, f_cell.z), min(f_cell.x, f_cell.z)));
      res.edge_bevel = smoothstep(0.32, 0.49, edge_d);
      if (smoothness > 0.01) {
        let g_n = eval_bone_grad(role, bid, cp, max(0.35, step_sz * 0.85));
        res.n_b = normalize(mix(face_n, g_n, smoothness));
      } else {
        res.n_b = face_n;
      }
      return res;
    }
    if (t_max.x < t_max.y) {
      if (t_max.x < t_max.z) { cur_g = t_max.x; t_max.x = t_max.x + t_delta.x; cell.x = cell.x + step_dir.x; face_n = vec3<f32>(-f32(step_dir.x), 0.0, 0.0); }
      else { cur_g = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z; face_n = vec3<f32>(0.0, 0.0, -f32(step_dir.z)); }
    } else {
      if (t_max.y < t_max.z) { cur_g = t_max.y; t_max.y = t_max.y + t_delta.y; cell.y = cell.y + step_dir.y; face_n = vec3<f32>(0.0, -f32(step_dir.y), 0.0); }
      else { cur_g = t_max.z; t_max.z = t_max.z + t_delta.z; cell.z = cell.z + step_dir.z; face_n = vec3<f32>(0.0, 0.0, -f32(step_dir.z)); }
    }
    if (cur_g >= g_exit) { break; }
  }
  return res;
}

@compute @workgroup_size(8, 8, 1)
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let ltid = lid.y * 8u + lid.x;
  if (ltid < 16u) { s_lights[ltid] = lights[ltid]; }
  if (ltid == 0u) { atomicStore(&s_char_count, 0u); }
  workgroupBarrier();

  // Gather all kind==1 characters into fast workgroup shared memory once per 8x8 tile!
  let total_inst = min(u32(round(cv.p2.y)), 384u);
  if (cv.p2.z > 0.5) {
    for (var idx = ltid; idx < total_inst; idx = idx + 64u) {
      let ins = instances[idx];
      if (ins.kind == 1u) {
        let slot = atomicAdd(&s_char_count, 1u);
        if (slot < 24u) {
          s_chars[slot] = ins;
          let ax = clamp(ins.pos_x, 0, i32(u.world_dim.x) - 1);
          let az = clamp(ins.pos_z, 0, i32(u.world_dim.z) - 1);
          s_char_base_y[slot] = f32(surface_y[u32(az) * u.world_dim.x + u32(ax)] + ins.pos_y_off);
        }
      }
    }
  }
  workgroupBarrier();

  let W = i32(u.cam_angles.z);
  let H = i32(u.cam_angles.w);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let n_chars = min(atomicLoad(&s_char_count), 24u);
  if (cv.p2.z <= 0.5 || n_chars == 0u) {
    textureStore(char_color, px, vec4<f32>(0.0));
    textureStore(char_meta, px, vec4<f32>(0.0));
    return;
  }

  let yaw = u.cam_angles.x;
  let pitch = u.cam_angles.y;
  let forward = normalize(vec3<f32>(cos(pitch) * cos(yaw), -sin(pitch), cos(pitch) * sin(yaw)));
  let right = normalize(cross(forward, vec3<f32>(0.0, 1.0, 0.0)));
  let up = cross(right, forward);
  let ortho_h = u.cam_pos.w;
  let cam_back = f32(u.world_dim.x) * 1.05;
  let uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / vec2<f32>(f32(W), f32(H));
  var ndc = uv * 2.0 - vec2<f32>(1.0);
  ndc.y = -ndc.y;
  let aspect = f32(W) / max(1.0, f32(H));
  let ro = u.cam_pos.xyz - forward * cam_back + right * (ndc.x * ortho_h * 0.5 * aspect) + up * (ndc.y * ortho_h * 0.5);
  let rd = forward;

  let scale_r = f32(u.world_dim.x) / 512.0;
  let density = clamp(cv.p0.x, 28.0, 160.0);
  let step_sz = 44.0 / density;
  let char_scale_mul = clamp(cv.p0.y, 0.65, 1.55);
  let smoothness = clamp(cv.p0.z, 0.0, 1.0);

  let world_t = textureLoad(world_depth, px, 0).x;

  var best_t = 99999.0;
  var best_n = vec3<f32>(0.0, 1.0, 0.0);
  var best_mat = 0;
  var best_team = 0u;
  var best_edge = 0.0;
  var best_part_tag = 0.0;
  var best_wp = vec3<f32>(0.0);
  var best_hit = false;

  // Volumetric 3D Sword Slash Ribbon accumulators!
  var slash_hdr = vec3<f32>(0.0);
  var slash_bloom = 0.0;

  for (var ci = 0u; ci < n_chars; ci = ci + 1u) {
    let inst = s_chars[ci];
    let scale_code = (inst.rot_and_scale >> 12u) & 0xFu;
    let u_scale = scale_r * 0.56 * char_scale_mul * select(1.0f, 0.78f, scale_code == 1u);
    let base_y = s_char_base_y[ci];
    let c_world = vec3<f32>(f32(inst.pos_x), base_y + 22.0 * u_scale, f32(inst.pos_z));
    let r_bound = 36.0 * u_scale;
    let oc = c_world - ro;
    let t_proj = dot(oc, rd);
    let perp = oc - rd * t_proj;
    if (dot(perp, perp) > r_bound * r_bound) { continue; }
    if (t_proj - r_bound > best_t) { continue; }

    // Unpack exact 12-bone animation parameters (matching STAMP_UNITS_WGSL 1:1!)
    let ang_rad = f32(inst.rot_and_scale & 0xFFFu) * (6.28318530718 / 4096.0);
    let phase = f32((inst.rot_and_scale >> 16u) & 0xFFu) / 255.0;
    let param = f32((inst.rot_and_scale >> 24u) & 0xFFu) / 255.0;
    let team = inst.anim_packed & 0xFFu;
    let anim_id = (inst.anim_packed >> 8u) & 0xFFu;
    let role = (inst.anim_packed >> 16u) & 0xFFu;

    var root_off = vec3<f32>(0.0);
    var root_pitch = 0.0;
    var torso_ang = vec3<f32>(0.0);
    var head_ang = vec3<f32>(0.0);
    var cape_ang = vec3<f32>(0.12, 0.0, 0.0);
    var arm_r_ang = vec3<f32>(0.32, 0.0, -0.14);
    var el_r_ang  = vec3<f32>(0.30, 0.0, 0.0);
    var arm_l_ang = vec3<f32>(-0.22, 0.0, 0.14);
    var el_l_ang  = vec3<f32>(-0.32, 0.0, 0.0);
    var hip_l_ang = vec3<f32>(0.0);
    var knee_l_rx = 0.06;
    var hip_r_ang = vec3<f32>(0.0);
    var knee_r_rx = 0.06;

    let cyc = phase * 6.28318530718;
    let sc = sin(cyc);
    let cc = cos(cyc);

    if (anim_id == 0u) {
      root_off.y = sc * 0.45;
      torso_ang.x = 0.04 + sc * 0.025;
      head_ang.y = sin(cyc * 0.5) * 0.08;
      cape_ang.x = 0.10 + sc * 0.06;
      arm_r_ang = vec3<f32>(0.42 + sc * 0.03, 0.0, -0.16);
      el_r_ang.x = 0.22;
      arm_l_ang = vec3<f32>(-0.26 - sc * 0.03, -0.14, 0.16);
      el_l_ang.x = -0.52;
    } else if (anim_id == 1u) {
      root_off.y = abs(sc) * 1.45;
      torso_ang = vec3<f32>(0.14, -sc * 0.18, 0.0);
      head_ang.y = sc * 0.12;
      cape_ang.x = 0.28 + 0.10 * cc;
      hip_l_ang.x = 0.66 * sc;  knee_l_rx = max(0.0, -cc) * 0.92 + 0.12;
      hip_r_ang.x = -0.66 * sc; knee_r_rx = max(0.0, cc) * 0.92 + 0.12;
      arm_r_ang = vec3<f32>(0.26 - 0.58 * sc, 0.0, -0.14);
      el_r_ang.x = -0.12;
      arm_l_ang = vec3<f32>(-0.24 + 0.56 * sc, -0.16, 0.16);
      el_l_ang.x = -0.58;
    } else if (anim_id == 2u) {
      root_off.y = abs(sc) * 2.2 - 1.1;
      torso_ang = vec3<f32>(0.40, -sc * 0.28, 0.0);
      head_ang = vec3<f32>(-0.28, sc * 0.16, 0.0);
      cape_ang.x = 0.78 + 0.16 * sc;
      hip_l_ang.x = 0.98 * sc;  knee_l_rx = max(0.0, -cc) * 1.25 + 0.18;
      hip_r_ang.x = -0.98 * sc; knee_r_rx = max(0.0, cc) * 1.25 + 0.18;
      arm_r_ang = vec3<f32>(0.55 - 0.85 * sc, 0.0, -0.22);
      el_r_ang.x = -0.42;
      arm_l_ang = vec3<f32>(-0.42 + 0.82 * sc, -0.22, 0.18);
      el_l_ang.x = -0.78;
    } else if (anim_id == 3u) {
      let rise = clamp((param - 0.5) * 2.2, -1.0, 1.0);
      torso_ang.x = 0.22 - rise * 0.18;
      head_ang.x = -0.12 + rise * 0.10;
      cape_ang.x = select(1.15f, 0.32f, rise >= 0.0) - rise * 0.35;
      hip_l_ang.x = select(-0.35f, -0.95f, rise >= 0.0);
      knee_l_rx = select(0.55f, 1.38f, rise >= 0.0);
      hip_r_ang.x = select(0.22f, 0.42f, rise >= 0.0);
      knee_r_rx = select(0.35f, 0.92f, rise >= 0.0);
      arm_r_ang = vec3<f32>(select(-0.95f, 0.45f, rise >= 0.0), 0.0, -0.42);
      el_r_ang.x = -0.45;
      arm_l_ang = vec3<f32>(select(-1.05f, -0.58f, rise >= 0.0), -0.18, 0.42);
      el_l_ang.x = -0.58;
    } else if (anim_id == 4u) {
      torso_ang = vec3<f32>(0.18, sc * 0.14, 0.0);
      head_ang.x = -0.34;
      cape_ang.x = 0.20;
      arm_r_ang = vec3<f32>(-1.75 + 0.62 * sc, 0.0, -0.24);
      el_r_ang.x = -0.48 - 0.32 * sc;
      arm_l_ang = vec3<f32>(-1.75 - 0.62 * sc, 0.0, 0.24);
      el_l_ang.x = -0.48 + 0.32 * sc;
      hip_l_ang.x = -0.88 - 0.48 * sc; knee_l_rx = 1.12 + 0.42 * sc;
      hip_r_ang.x = -0.88 + 0.48 * sc; knee_r_rx = 1.12 - 0.42 * sc;
    } else if (anim_id == 5u) {
      root_pitch = 0.36;
      root_off.y = sc * 1.6;
      head_ang.x = -0.32;
      cape_ang.x = 1.05 + 0.22 * sc;
      hip_l_ang.x = 0.38; knee_l_rx = 0.45;
      hip_r_ang.x = 0.18; knee_r_rx = 0.32;
      arm_r_ang = vec3<f32>(0.42, 0.0, -0.68 - 0.14 * sc);
      arm_l_ang = vec3<f32>(0.22, 0.0, 0.68 + 0.14 * sc);
    } else if (anim_id == 6u) {
      let mv = clamp(param * 1.5, 0.0, 1.0);
      root_off.y = -7.2;
      torso_ang = vec3<f32>(0.76, sc * 0.16 * mv, 0.0);
      head_ang.x = -0.56;
      cape_ang.x = 0.24;
      hip_l_ang.x = -1.28 + 0.38 * sc * mv; knee_l_rx = 1.68;
      hip_r_ang.x = -1.28 - 0.38 * sc * mv; knee_r_rx = 1.68;
      arm_l_ang = vec3<f32>(-0.98 + 0.32 * sc * mv, -0.18, 0.26);
      el_l_ang.x = -0.78;
      arm_r_ang = vec3<f32>(-0.55 - 0.32 * sc * mv, 0.0, -0.28);
      el_r_ang.x = -0.58;
    } else if (anim_id == 7u) {
      root_pitch = -0.78;
      root_off.y = -8.4;
      torso_ang = vec3<f32>(-0.22, 0.26, 0.0);
      head_ang = vec3<f32>(0.58, -0.22, 0.0);
      cape_ang.x = 1.12;
      hip_l_ang.x = -0.95; knee_l_rx = 0.18;
      hip_r_ang.x = 0.45;  knee_r_rx = 1.52;
      arm_l_ang = vec3<f32>(-0.92, -0.35, 0.22);
      el_l_ang.x = -0.58;
      arm_r_ang = vec3<f32>(0.52, -0.25, -0.45);
      el_r_ang.x = -0.22;
    } else if (anim_id == 8u) {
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
      if (phase < 0.50) {
        let u0 = phase / 0.50;
        root_off.y = -5.5 * (1.0 - u0);
        torso_ang.x = 0.34 + 0.34 * u0;
        head_ang.x = -0.42;
        arm_l_ang = vec3<f32>(-2.35 + 1.15 * u0, 0.0, 0.18);
        arm_r_ang = vec3<f32>(-2.35 + 1.15 * u0, 0.0, -0.18);
        hip_l_ang.x = -1.42 * u0; knee_l_rx = 1.72 * u0;
        hip_r_ang.x = 0.25 * (1.0 - u0); knee_r_rx = 0.55;
        cape_ang.x = 0.55;
      } else {
        let u0 = (phase - 0.50) / 0.50;
        let inv = 1.0 - u0;
        torso_ang.x = 0.68 * inv;
        head_ang.x = -0.42 * inv;
        arm_l_ang = vec3<f32>(-1.20 * inv, 0.0, 0.14);
        arm_r_ang = vec3<f32>(-1.20 * inv + 0.35 * u0, 0.0, -0.14);
        hip_l_ang.x = -1.42 * inv; knee_l_rx = 1.72 * inv;
        hip_r_ang.x = -0.35 * inv; knee_r_rx = 0.45 * inv;
        cape_ang.x = 0.55 * inv + 0.18;
      }
    } else if (anim_id == 11u) {
      let sw = clamp(param * 1.40, 0.0, 1.0);
      root_pitch = 1.24 * sw;
      root_off.y = -4.5 + 3.8 * sw + sc * 0.9;
      head_ang.x = -0.96 * sw;
      torso_ang.y = 0.24 * sc * sw;
      cape_ang.x = 0.18;
      arm_l_ang = vec3<f32>((-1.68 + 1.22 * sc) * sw + (-0.62 + 0.38 * sc) * (1.0 - sw), 0.0, 0.48 * (1.0 - sw) + 0.28 * max(0.0, cc) * sw);
      arm_r_ang = vec3<f32>((-1.68 - 1.22 * sc) * sw + (-0.62 - 0.38 * sc) * (1.0 - sw), 0.0, -0.48 * (1.0 - sw) - 0.28 * max(0.0, -cc) * sw);
      hip_l_ang.x = 0.38 * sc;  knee_l_rx = 0.42 + 0.40 * max(0.0, -sc);
      hip_r_ang.x = -0.38 * sc; knee_r_rx = 0.42 + 0.40 * max(0.0, sc);
    } else if (anim_id == 12u) {
      if (phase < 0.55) {
        let u0 = phase / 0.55;
        torso_ang = vec3<f32>(-0.08 * u0, -0.84 * u0, 0.0);
        head_ang.y = 0.62 * u0;
        arm_r_ang = vec3<f32>(-1.72 * u0, -0.78 * u0, -0.48 * u0);
        el_r_ang.x = -0.68 * u0;
        arm_l_ang = vec3<f32>(-0.82 * u0 - 0.22, -0.35 * u0, 0.16);
        el_l_ang.x = -0.78;
        hip_l_ang.x = -0.28 * u0; knee_l_rx = 0.35 * u0;
        hip_r_ang.x = 0.32 * u0;  knee_r_rx = 0.32 * u0;
        cape_ang.x = 0.16 * u0 + 0.08;
      } else if (phase < 0.82) {
        let raw = (phase - 0.55) / 0.27;
        let u0 = 1.0 - (1.0 - raw) * (1.0 - raw);
        torso_ang = vec3<f32>(0.24 * u0, -0.84 + 1.88 * u0, 0.0);
        head_ang.y = 0.62 - 1.35 * u0;
        arm_r_ang = vec3<f32>(-1.72 + 1.68 * u0, -0.78 + 2.15 * u0, -0.48 + 0.95 * u0);
        el_r_ang.x = -0.68 + 0.58 * u0;
        arm_l_ang = vec3<f32>(-1.04 + 0.85 * u0, -0.35 + 0.65 * u0, 0.34);
        el_l_ang.x = -0.62;
        hip_l_ang.x = -0.28 - 0.38 * u0; knee_l_rx = 0.35 + 0.35 * u0;
        hip_r_ang.x = 0.32 + 0.22 * u0;  knee_r_rx = 0.32;
        cape_ang.x = 0.20 + 0.18 * u0;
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
      let run_w = clamp(param * 1.25, 0.0, 1.0);
      if (run_w > 0.04) {
        let rph = f32((inst.anim_packed >> 26u) & 0x3Fu) * (6.28318530718 / 64.0);
        let rs = sin(rph);
        let rc = cos(rph);
        hip_l_ang.x = mix(hip_l_ang.x, 0.76 * rs, run_w);
        knee_l_rx = mix(knee_l_rx, max(0.0, -rc) * 1.02 + 0.14, run_w);
        hip_r_ang.x = mix(hip_r_ang.x, -0.76 * rs, run_w);
        knee_r_rx = mix(knee_r_rx, max(0.0, rc) * 1.02 + 0.14, run_w);
        torso_ang.x = torso_ang.x + 0.18 * run_w;
        root_off.y = root_off.y + abs(rs) * 1.35 * run_w;
        cape_ang.x = max(cape_ang.x, 0.38 * run_w + 0.10 * rc);
      }
    } else if (anim_id == 13u) {
      if (phase < 0.55) {
        let u0 = phase / 0.55;
        root_off.y = 3.5 * u0;
        torso_ang.x = -0.26 * u0;
        arm_r_ang = vec3<f32>(-2.55 * u0, 0.0, -0.14);
        el_r_ang.x = -0.42 * u0;
        arm_l_ang = vec3<f32>(-2.05 * u0, -0.35 * u0, 0.14);
        hip_l_ang.x = -0.48 * u0; knee_l_rx = 0.65 * u0;
        cape_ang.x = 0.55 * u0 + 0.18;
      } else if (phase < 0.82) {
        let u0 = (phase - 0.55) / 0.27;
        root_off.y = 3.5 * (1.0 - u0) - 3.0 * u0;
        torso_ang.x = -0.26 + 0.88 * u0;
        arm_r_ang = vec3<f32>(-2.55 + 2.85 * u0, 0.0, -0.14);
        el_r_ang.x = -0.42 + 0.35 * u0;
        arm_l_ang = vec3<f32>(-2.05 + 1.45 * u0, -0.35, 0.14);
        hip_l_ang.x = -0.62; knee_l_rx = 0.82;
        hip_r_ang.x = 0.38;  knee_r_rx = 0.55;
        cape_ang.x = 1.05 * u0 + 0.35;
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
      let pulse = sin(phase * 18.8495);
      if (role == 1u) {
        torso_ang = vec3<f32>(0.06, -0.52, 0.0);
        head_ang.y = 0.48;
        arm_l_ang = vec3<f32>(-1.48, 0.42, 0.08);
        arm_r_ang = vec3<f32>(-1.35, -0.55, -0.38);
        el_r_ang.x = -1.45;
        hip_l_ang.x = -0.32; knee_l_rx = 0.38;
        hip_r_ang.x = 0.28;  knee_r_rx = 0.30;
        cape_ang.x = 0.32 + pulse * 0.08;
      } else {
        torso_ang.x = -0.14;
        head_ang.x = -0.18;
        arm_r_ang = vec3<f32>(-2.45 + pulse * 0.06, 0.0, -0.22);
        arm_l_ang = vec3<f32>(-1.55, 0.15, 0.34);
        hip_l_ang.x = -0.24; knee_l_rx = 0.30;
        hip_r_ang.x = 0.24;  knee_r_rx = 0.30;
        cape_ang.x = 0.85 + pulse * 0.22;
      }
    }

    // Transform ray into continuous 360-degree character-local rest space!
    let fx = cos(ang_rad);
    let fz = sin(ang_rad);
    let rel = ro - vec3<f32>(f32(inst.pos_x), base_y, f32(inst.pos_z));
    var ro_c = vec3<f32>(
      (rel.x * fz - rel.z * fx) / u_scale,
      rel.y / u_scale,
      (rel.x * fx + rel.z * fz) / u_scale
    ) - root_off;
    var rd_c = vec3<f32>(
      rd.x * fz - rd.z * fx,
      rd.y,
      rd.x * fx + rd.z * fz
    );
    if (abs(root_pitch) > 0.0005) {
      ro_c = inv_rot_pt(ro_c, vec3<f32>(0.0, 18.0, 0.0), vec3<f32>(root_pitch, 0.0, 0.0));
      rd_c = inv_rot_dir(rd_c, vec3<f32>(root_pitch, 0.0, 0.0));
    }

    // Luminous 3D Crescent Sword Slash Arc Ribbon during SLASH(12) / SLAM(13) follow-through!
    if ((anim_id == 12u || anim_id == 13u) && phase >= 0.48 && phase <= 0.94 && cv.p2.x > 0.01) {
      let sw_env = sin(((phase - 0.48) / 0.46) * 3.14159265);
      if (anim_id == 12u && abs(rd_c.y) > 0.05) {
        let t_pl = (21.5 - ro_c.y) / rd_c.y;
        let t_w = t_pl * u_scale;
        if (t_pl > 0.0 && t_w < world_t + 4.0) {
          let p_pl = ro_c + rd_c * t_pl;
          let r_arc = length(p_pl.xz);
          if (r_arc > 11.0 && r_arc < 32.0) {
            let a_pt = atan2(p_pl.x, p_pl.z); // 0 = straight ahead (+Z), -pi/2 = right, +pi/2 = left
            let a_head = mix(-1.45, 1.55, clamp((phase - 0.50) / 0.34, 0.0, 1.0));
            let da = a_head - a_pt;
            if (da >= 0.0 && da < 1.85) {
              let rad_band = sin(clamp((r_arc - 11.0) / 21.0, 0.0, 1.0) * 3.14159265);
              let trail = exp(-da * 1.85) * sw_env * rad_band * cv.p2.x;
              let edge_hot = smoothstep(23.0, 31.0, r_arc) * 1.5 + 0.5;
              let scol = select(vec3<f32>(0.25, 1.95, 3.10), vec3<f32>(2.95, 0.55, 0.25), team == 1u);
              slash_hdr = slash_hdr + scol * (trail * edge_hot);
              slash_bloom = max(slash_bloom, clamp(trail * 0.95, 0.0, 1.0));
            }
          }
        }
      } else if (anim_id == 13u && abs(rd_c.x) > 0.05) {
        let t_pl = (-4.0 - ro_c.x) / rd_c.x;
        let t_w = t_pl * u_scale;
        if (t_pl > 0.0 && t_w < world_t + 4.0) {
          let p_pl = ro_c + rd_c * t_pl;
          let d2 = vec2<f32>(p_pl.z, p_pl.y - 22.0);
          let r_arc = length(d2);
          if (r_arc > 12.0 && r_arc < 33.0 && d2.x > -4.0) {
            let rad_band = sin(clamp((r_arc - 12.0) / 21.0, 0.0, 1.0) * 3.14159265);
            let trail = sw_env * rad_band * cv.p2.x * 1.25;
            slash_hdr = slash_hdr + vec3<f32>(2.80, 1.95, 0.45) * trail;
            slash_bloom = max(slash_bloom, clamp(trail, 0.0, 1.0));
          }
        }
      }
    }

    // Precompute Torso-space inverse ray once (shared by torso, head, cape, both arms & weapons!)
    let ro_t = inv_rot_pt(ro_c, vec3<f32>(0.0, 21.0, 0.0), torso_ang);
    let rd_t = inv_rot_dir(rd_c, torso_ang);

    var local_lim = best_t / u_scale;
    var hit_any_bone = false;
    var hit_t_c = local_lim;
    var hit_n_c = vec3<f32>(0.0, 1.0, 0.0);
    var hit_mat = 0;
    var hit_edge = 0.0;
    var hit_bid = 0u;

    // ─── Trace all 12 Articulated Bones with Tight Rest-Pose AABB Rejection! ───
    // Bone 0: Pelvis / Tabard / Robe Skirt
    {
      let bmin = select(vec3<f32>(-6.5, 8.5, -5.0), vec3<f32>(-7.5, 4.5, -7.5), role == 2u);
      let bmax = select(vec3<f32>( 6.5, 22.5,  5.0), vec3<f32>( 7.5, 22.0,  7.5), role == 2u);
      let bh = trace_bone_microvoxels(role, 0u, ro_c, rd_c, bmin, bmax, step_sz, hit_t_c, smoothness);
      if (bh.hit) { hit_any_bone = true; hit_t_c = bh.t; hit_n_c = bh.n_b; hit_mat = bh.mat_id; hit_edge = bh.edge_bevel; hit_bid = 0u; }
    }
    // Bone 1: Torso / Cuirass
    {
      let bh = trace_bone_microvoxels(role, 1u, ro_t, rd_t, vec3<f32>(-7.5, 20.0, -5.5), vec3<f32>(7.5, 34.0, 5.8), step_sz, hit_t_c, smoothness);
      if (bh.hit) { hit_any_bone = true; hit_t_c = bh.t; hit_n_c = fwd_rot_dir(bh.n_b, torso_ang); hit_mat = bh.mat_id; hit_edge = bh.edge_bevel; hit_bid = 1u; }
    }
    // Bone 2: Head / Greathelm / Archmage Hat
    {
      let ro_h = inv_rot_pt(ro_t, vec3<f32>(0.0, 32.0, 0.0), head_ang);
      let rd_h = inv_rot_dir(rd_t, head_ang);
      let bmin = select(vec3<f32>(-5.5, 32.0, -9.8), vec3<f32>(-9.0, 31.8, -9.0), role == 2u);
      let bmax = select(vec3<f32>( 5.5, 46.2,  6.4), vec3<f32>( 9.0, 50.2,  9.0), role == 2u);
      let bh = trace_bone_microvoxels(role, 2u, ro_h, rd_h, bmin, bmax, step_sz, hit_t_c, smoothness);
      if (bh.hit) {
        hit_any_bone = true; hit_t_c = bh.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh.n_b, head_ang), torso_ang);
        hit_mat = bh.mat_id; hit_edge = bh.edge_bevel; hit_bid = 2u;
      }
    }
    // Bone 3: Flowing 3-Segment Cape / Quiver
    {
      let ro_cp = inv_rot_pt(ro_t, vec3<f32>(0.0, 31.0, -3.0), cape_ang);
      let rd_cp = inv_rot_dir(rd_t, cape_ang);
      let bh = trace_bone_microvoxels(role, 3u, ro_cp, rd_cp, vec3<f32>(-8.2, 8.8, -10.5), vec3<f32>(8.2, 35.5, -2.0), step_sz, hit_t_c, smoothness);
      if (bh.hit) {
        hit_any_bone = true; hit_t_c = bh.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh.n_b, cape_ang), torso_ang);
        hit_mat = bh.mat_id; hit_edge = bh.edge_bevel; hit_bid = 3u;
      }
    }
    // Bone 4 & 5: Right Arm + Pauldron + Greatsword / Runestaff / Arrow
    {
      let ro_ar = inv_rot_pt(ro_t, vec3<f32>(-7.0, 30.0, 0.0), arm_r_ang);
      let rd_ar = inv_rot_dir(rd_t, arm_r_ang);
      let bh4 = trace_bone_microvoxels(role, 4u, ro_ar, rd_ar, vec3<f32>(-12.5, 21.0, -5.0), vec3<f32>(-3.0, 35.2, 5.0), step_sz, hit_t_c, smoothness);
      if (bh4.hit) {
        hit_any_bone = true; hit_t_c = bh4.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh4.n_b, arm_r_ang), torso_ang);
        hit_mat = bh4.mat_id; hit_edge = bh4.edge_bevel; hit_bid = 4u;
      }
      let ro_hr = inv_rot_pt(ro_ar, vec3<f32>(-8.0, 23.0, 0.0), el_r_ang);
      let rd_hr = inv_rot_dir(rd_ar, el_r_ang);
      let bmin5 = select(vec3<f32>(-13.0, 14.5, -4.0), vec3<f32>(-12.0, 3.0, -2.5), role == 2u);
      let bmax5 = select(vec3<f32>( -4.0, 25.5, 29.8), vec3<f32>( -4.5, 41.2, 7.5), role == 2u);
      let bh5 = trace_bone_microvoxels(role, 5u, ro_hr, rd_hr, bmin5, bmax5, step_sz, hit_t_c, smoothness);
      if (bh5.hit) {
        hit_any_bone = true; hit_t_c = bh5.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(fwd_rot_dir(bh5.n_b, el_r_ang), arm_r_ang), torso_ang);
        hit_mat = bh5.mat_id; hit_edge = bh5.edge_bevel; hit_bid = 5u;
      }
    }
    // Bone 6 & 7: Left Arm + Pauldron + Kite Shield / Longbow / Arcane Orb
    {
      let ro_al = inv_rot_pt(ro_t, vec3<f32>(7.0, 30.0, 0.0), arm_l_ang);
      let rd_al = inv_rot_dir(rd_t, arm_l_ang);
      let bh6 = trace_bone_microvoxels(role, 6u, ro_al, rd_al, vec3<f32>(3.0, 21.0, -5.0), vec3<f32>(12.5, 35.2, 5.0), step_sz, hit_t_c, smoothness);
      if (bh6.hit) {
        hit_any_bone = true; hit_t_c = bh6.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh6.n_b, arm_l_ang), torso_ang);
        hit_mat = bh6.mat_id; hit_edge = bh6.edge_bevel; hit_bid = 6u;
      }
      let ro_hl = inv_rot_pt(ro_al, vec3<f32>(8.0, 23.0, 0.0), el_l_ang);
      let rd_hl = inv_rot_dir(rd_al, el_l_ang);
      let bh7 = trace_bone_microvoxels(role, 7u, ro_hl, rd_hl, vec3<f32>(4.5, 6.2, -4.0), vec3<f32>(13.2, 30.8, 9.2), step_sz, hit_t_c, smoothness);
      if (bh7.hit) {
        hit_any_bone = true; hit_t_c = bh7.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(fwd_rot_dir(bh7.n_b, el_l_ang), arm_l_ang), torso_ang);
        hit_mat = bh7.mat_id; hit_edge = bh7.edge_bevel; hit_bid = 7u;
      }
    }
    // Bone 8 & 9: Left Thigh + Greave/Boot
    {
      let ro_ll = inv_rot_pt(ro_c, vec3<f32>(3.2, 18.0, 0.0), hip_l_ang);
      let rd_ll = inv_rot_dir(rd_c, hip_l_ang);
      let bh8 = trace_bone_microvoxels(role, 8u, ro_ll, rd_ll, vec3<f32>(0.2, 7.5, -3.2), vec3<f32>(6.6, 19.5, 4.5), step_sz, hit_t_c, smoothness);
      if (bh8.hit) {
        hit_any_bone = true; hit_t_c = bh8.t;
        hit_n_c = fwd_rot_dir(bh8.n_b, hip_l_ang);
        hit_mat = bh8.mat_id; hit_edge = bh8.edge_bevel; hit_bid = 8u;
      }
      let ro_fl = inv_rot_pt(ro_ll, vec3<f32>(3.2, 10.0, 0.0), vec3<f32>(knee_l_rx, 0.0, 0.0));
      let rd_fl = inv_rot_dir(rd_ll, vec3<f32>(knee_l_rx, 0.0, 0.0));
      let bh9 = trace_bone_microvoxels(role, 9u, ro_fl, rd_fl, vec3<f32>(0.2, -0.5, -3.4), vec3<f32>(6.6, 11.2, 5.8), step_sz, hit_t_c, smoothness);
      if (bh9.hit) {
        hit_any_bone = true; hit_t_c = bh9.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh9.n_b, vec3<f32>(knee_l_rx, 0.0, 0.0)), hip_l_ang);
        hit_mat = bh9.mat_id; hit_edge = bh9.edge_bevel; hit_bid = 9u;
      }
    }
    // Bone 10 & 11: Right Thigh + Greave/Boot
    {
      let ro_lr = inv_rot_pt(ro_c, vec3<f32>(-3.2, 18.0, 0.0), hip_r_ang);
      let rd_lr = inv_rot_dir(rd_c, hip_r_ang);
      let bh10 = trace_bone_microvoxels(role, 10u, ro_lr, rd_lr, vec3<f32>(-6.6, 7.5, -3.2), vec3<f32>(-0.2, 19.5, 4.5), step_sz, hit_t_c, smoothness);
      if (bh10.hit) {
        hit_any_bone = true; hit_t_c = bh10.t;
        hit_n_c = fwd_rot_dir(bh10.n_b, hip_r_ang);
        hit_mat = bh10.mat_id; hit_edge = bh10.edge_bevel; hit_bid = 10u;
      }
      let ro_fr = inv_rot_pt(ro_lr, vec3<f32>(-3.2, 10.0, 0.0), vec3<f32>(knee_r_rx, 0.0, 0.0));
      let rd_fr = inv_rot_dir(rd_lr, vec3<f32>(knee_r_rx, 0.0, 0.0));
      let bh11 = trace_bone_microvoxels(role, 11u, ro_fr, rd_fr, vec3<f32>(-6.6, -0.5, -3.4), vec3<f32>(-0.2, 11.2, 5.8), step_sz, hit_t_c, smoothness);
      if (bh11.hit) {
        hit_any_bone = true; hit_t_c = bh11.t;
        hit_n_c = fwd_rot_dir(fwd_rot_dir(bh11.n_b, vec3<f32>(knee_r_rx, 0.0, 0.0)), hip_r_ang);
        hit_mat = bh11.mat_id; hit_edge = bh11.edge_bevel; hit_bid = 11u;
      }
    }

    if (hit_any_bone) {
      let t_world = hit_t_c * u_scale;
      if (t_world < best_t) {
        best_hit = true;
        best_t = t_world;
        var nw_c = hit_n_c;
        if (abs(root_pitch) > 0.0005) { nw_c = rot_x(nw_c, root_pitch); }
        best_n = normalize(vec3<f32>(nw_c.x * fz + nw_c.z * fx, nw_c.y, -nw_c.x * fx + nw_c.z * fz));
        best_mat = hit_mat;
        best_team = team;
        best_edge = hit_edge;
        best_part_tag = f32(ci * 16u + hit_bid + 1u);
        best_wp = ro + rd * t_world;
      }
    }
  }

  if (!best_hit) {
    if (slash_bloom > 0.005) {
      textureStore(char_color, px, vec4<f32>(slash_hdr, slash_bloom));
      textureStore(char_meta, px, vec4<f32>(0.0, 0.0, 0.0, 0.5)); // 0.5 = slash ribbon only (no dark ink outline!)
    } else {
      textureStore(char_color, px, vec4<f32>(0.0));
      textureStore(char_meta, px, vec4<f32>(0.0));
    }
    return;
  }

  // ─── Rich Stylized PBR + Cel + Metallic Specular + Fresnel Rim Lighting! ───
  let tod = i32(round(u.env_params.x)) & 3;
  var sun_dir = normalize(vec3<f32>(cos(u.spell_origin.y) * 0.72, 0.84, sin(u.spell_origin.y) * 0.72));
  var sun_rgb = vec3<f32>(1.42, 1.40, 1.36);
  var amb_lo  = vec3<f32>(0.11, 0.14, 0.22);
  var amb_hi  = vec3<f32>(0.30, 0.37, 0.49);
  var light_boost = 0.35;
  if (tod == 1) {
    sun_dir = normalize(vec3<f32>(-0.85, 0.36, 0.34));
    sun_rgb = vec3<f32>(1.95, 0.94, 0.46);
    amb_lo = vec3<f32>(0.06, 0.04, 0.11);
    amb_hi = vec3<f32>(0.18, 0.13, 0.22);
    light_boost = 1.45;
  } else if (tod == 2) {
    sun_dir = normalize(vec3<f32>(0.30, 0.90, -0.18));
    sun_rgb = vec3<f32>(0.30, 0.42, 0.82);
    amb_lo = vec3<f32>(0.02, 0.03, 0.06);
    amb_hi = vec3<f32>(0.06, 0.09, 0.16);
    light_boost = 2.25;
  } else if (tod == 3) {
    sun_dir = normalize(vec3<f32>(0.86, 0.40, 0.25));
    sun_rgb = vec3<f32>(1.85, 1.24, 0.84);
    amb_lo = vec3<f32>(0.07, 0.07, 0.13);
    amb_hi = vec3<f32>(0.21, 0.18, 0.25);
    light_boost = 1.30;
  }

  let mp = eval_material(best_mat, best_team);
  let albedo = srgb_to_lin(mp.albedo);
  let n = best_n;
  let v = -rd;
  let ndl_raw = dot(n, sun_dir);
  let ndl_wrap = clamp(ndl_raw * 0.72 + 0.28, 0.0, 1.0);
  // Stylized Cel-Shading Step Ramp (blended via cv.p1.z!)
  let cel_step = select(select(0.24f, 0.64f, ndl_raw > 0.05), 1.05f, ndl_raw > 0.46);
  let ndl = mix(max(ndl_raw, 0.0) * 0.88 + ndl_wrap * 0.12, cel_step, clamp(cv.p1.z, 0.0, 1.0));

  // Crisp Blinn-Phong Metallic Specular Highlight + Sky Reflection for Steel, Gold & Blade!
  let half_v = normalize(sun_dir + v);
  let ndh = max(dot(n, half_v), 0.0);
  let spec_pow = mix(24.0, 72.0, mp.metallic);
  let spec_str = pow(ndh, spec_pow) * mp.metallic * cv.p1.y * 1.15;
  let sky_refl = pow(clamp(n.y * 0.5 + 0.5, 0.0, 1.0), 2.0) * mp.metallic * cv.p1.y * 0.16;

  // Crisp Fresnel Rim Light separating the hero silhouette from dark stone & busy terrain!
  let fres = pow(1.0 - max(dot(n, v), 0.0), 2.6);
  let rim_col = select(vec3<f32>(0.68, 0.88, 1.08), vec3<f32>(1.05, 0.52, 0.36), best_team == 1u);
  let rim = rim_col * (fres * cv.p1.x * (0.42 + 0.58 * max(n.y * 0.5 + 0.5, 0.25)));

  // Subtle Micro-Voxel Edge Catchlight (gives tactile 3D micro-bevel sparkle!)
  let bevel_boost = 1.0 + best_edge * (1.0 - smoothness * 0.65) * 0.16;

  // Dynamic point lights (braziers & bridge crystals) + Crater Bounce GI!
  var dyn_light = vec3<f32>(0.0);
  let n_lights = clamp(i32(round(u.spell_origin.w)), 0, 16);
  for (var li = 0; li < n_lights; li = li + 1) {
    let lpos = s_lights[li].pos_radius.xyz;
    let lrad = s_lights[li].pos_radius.w;
    let to_l = lpos - best_wp;
    let d2 = dot(to_l, to_l);
    if (d2 < lrad * lrad) {
      let d = sqrt(max(d2, 0.001));
      var att = 1.0 - d / lrad;
      att = att * att;
      let lndl = max(dot(n, to_l / d), 0.0) * 0.72 + 0.28;
      dyn_light = dyn_light + s_lights[li].color_intensity.rgb * (s_lights[li].color_intensity.w * att * lndl);
    }
  }
  let _keep_cr = craters[0].w * 0.0;

  var hdr_c = albedo * (mix(amb_lo, amb_hi, n.y * 0.5 + 0.5) + sun_rgb * ndl + dyn_light * light_boost) * bevel_boost
            + mix(vec3<f32>(1.0), albedo * 1.4, mp.metallic * 0.55) * (spec_str + sky_refl)
            + rim
            + slash_hdr
            + vec3<f32>(_keep_cr);
  var bloom_c = slash_bloom;
  if (mp.emissive > 0.1) {
    hdr_c = albedo * mp.emissive + slash_hdr;
    bloom_c = max(bloom_c, 0.68);
  }

  let occluded = select(0.0f, 1.0f, best_t > world_t + 1.5);
  textureStore(char_color, px, vec4<f32>(hdr_c, bloom_c));
  textureStore(char_meta, px, vec4<f32>(best_t, occluded, best_part_tag, 1.0));
}
`,Xr=`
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

struct CharVisualUniforms {
  p0: vec4<f32>, // x=density, y=charScale, z=smoothness, w=outline
  p1: vec4<f32>,
  p2: vec4<f32>, // x=slashGlow, y=instCount, z=enabled, w=timeS
};

@group(0) @binding(0) var hdr_world: texture_2d<f32>;
@group(0) @binding(1) var char_color: texture_2d<f32>;
@group(0) @binding(2) var char_meta: texture_2d<f32>;
@group(0) @binding(3) var hdr_out: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var<uniform> u: FrameUniforms;
@group(0) @binding(5) var<uniform> cv: CharVisualUniforms;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = i32(u.cam_angles.z);
  let H = i32(u.cam_angles.w);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let w_hdr = textureLoad(hdr_world, px, 0);
  if (cv.p2.z <= 0.5) {
    textureStore(hdr_out, px, w_hdr);
    return;
  }

  let c_hdr = textureLoad(char_color, px, 0);
  let c_meta = textureLoad(char_meta, px, 0);
  let outline_str = clamp(cv.p0.w, 0.0, 1.0);

  // Case A: Visible Character Micro-Voxel Pixel!
  if (c_meta.w > 0.75) {
    if (c_meta.y > 0.5) {
      // Occluded behind a castle wall/tower -> subtle cyan X-ray silhouette so you NEVER lose track of your hero!
      let xray = mix(w_hdr.rgb, vec3<f32>(0.14, 0.62, 0.95), 0.30);
      textureStore(hdr_out, px, vec4<f32>(xray, w_hdr.a));
      return;
    }
    var col = c_hdr.rgb;
    var blm = max(w_hdr.a * 0.25, c_hdr.a);
    // Crisp subtle internal crease ink line between major silhouette parts (e.g. sword/shield/head over torso)
    if (outline_str > 0.05) {
      let ml = textureLoad(char_meta, vec2<i32>(max(0, px.x - 1), px.y), 0);
      let mr = textureLoad(char_meta, vec2<i32>(min(W - 1, px.x + 1), px.y), 0);
      let mu = textureLoad(char_meta, vec2<i32>(px.x, max(0, px.y - 1)), 0);
      let md = textureLoad(char_meta, vec2<i32>(px.x, min(H - 1, px.y + 1)), 0);
      let depth_jump = max(
        max(abs(c_meta.x - ml.x), abs(c_meta.x - mr.x)),
        max(abs(c_meta.x - mu.x), abs(c_meta.x - md.x))
      );
      if (depth_jump > 4.2 && ml.w > 0.75 && mr.w > 0.75 && mu.w > 0.75 && md.w > 0.75) {
        col = col * (1.0 - outline_str * 0.42);
      }
    }
    textureStore(hdr_out, px, vec4<f32>(col, blm));
    return;
  }

  // Case B: Background / World Pixel -> Check 4-neighbor outer 1px Character Silhouette Ink Outline + Slash Arc!
  var out_rgb = w_hdr.rgb;
  var out_blm = w_hdr.a;
  if (outline_str > 0.02) {
    let ml = textureLoad(char_meta, vec2<i32>(max(0, px.x - 1), px.y), 0);
    let mr = textureLoad(char_meta, vec2<i32>(min(W - 1, px.x + 1), px.y), 0);
    let mu = textureLoad(char_meta, vec2<i32>(px.x, max(0, px.y - 1)), 0);
    let md = textureLoad(char_meta, vec2<i32>(px.x, min(H - 1, px.y + 1)), 0);
    let near_vis =
      (ml.w > 0.75 && ml.y < 0.5) ||
      (mr.w > 0.75 && mr.y < 0.5) ||
      (mu.w > 0.75 && mu.y < 0.5) ||
      (md.w > 0.75 && md.y < 0.5);
    if (near_vis) {
      let ink_col = vec3<f32>(0.02, 0.025, 0.045);
      out_rgb = mix(out_rgb, ink_col, outline_str * 0.86);
    }
  }
  // Additive 3D Luminous Sword Slash Arc Ribbon!
  if (c_meta.w > 0.25) {
    out_rgb = out_rgb + c_hdr.rgb;
    out_blm = max(out_blm, c_hdr.a);
  }
  textureStore(hdr_out, px, vec4<f32>(out_rgb, out_blm));
}
`,Ui=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],We=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],Me=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],Yr={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},qr=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","🌀 ROLL","🧗 MANTLE","🏊 SWIM"],Zr=1,jr=2,Kr=4,Jr=8,Qr=16,es=32,ts=64,xr=128,vr=256,br={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class Wi{constructor(e,t){l(this,"e");l(this,"handle");l(this,"overlayPtr");l(this,"terrainPtr");l(this,"unitsPtr");l(this,"hudPtr");l(this,"assetMetaPtr");l(this,"assetMetaLen",0);l(this,"instOutPtr");l(this,"sumOutPtr");l(this,"lightsOutPtr");l(this,"evOutPtr");l(this,"impactOutPtr");l(this,"tlMetaPtr");this.e=e,typeof e.__wasm_call_ctors=="function"&&e.__wasm_call_ctors(),this.handle=e.sim_create(t),this.overlayPtr=e.blood_alloc(256,16)>>>0,this.terrainPtr=e.blood_alloc(1024,16)>>>0,this.unitsPtr=e.blood_alloc(512*4,16)>>>0,this.hudPtr=e.blood_alloc(144,16)>>>0,this.assetMetaPtr=e.blood_alloc(320*4,16)>>>0,this.instOutPtr=e.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=e.blood_alloc(16,16)>>>0,this.lightsOutPtr=e.blood_alloc(512,16)>>>0,this.evOutPtr=e.blood_alloc(256,16)>>>0,this.impactOutPtr=e.blood_alloc(768,16)>>>0,this.tlMetaPtr=e.blood_alloc(640*4,16)>>>0}static async tryLoad(e,t=0){try{const s=await fetch(e);if(!s.ok)return null;const n=await s.arrayBuffer(),{instance:c}=await WebAssembly.instantiate(n,{}),a=c.exports;return!a.sim_create||!a.blood_alloc||!a.sim_step?null:new Wi(a,t)}catch(s){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",s),null}}uploadAssetMeta(e){const t=Math.min(80,e.length),s=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,t*4);for(let n=0;n<t;n++){const c=e[n];s[n*4+0]=c.voxelOffset>>>0,s[n*4+1]=c.voxelCount>>>0,s[n*4+2]=c.originX>>>0,s[n*4+3]=c.originZ>>>0}this.assetMetaLen=t*4}reset(e){this.e.sim_reset(this.handle,e)}step(e,t,s,n=0){return this.e.sim_step(this.handle,e,t,s,n|0)|0}selectHero(e){return this.e.sim_select_hero(this.handle,e|0)!==0}setStrategy(e,t){return this.e.sim_set_strategy(this.handle,e|0,t|0)!==0}startAction(e,t,s=-1,n=!1){return this.e.sim_start_action(this.handle,e,t,s|0,n?1:0)!==0}castMagic(e,t,s){return this.e.sim_cast_magic(this.handle,e|0,t,s)!==0}updateCastTarget(e,t){return this.e.sim_update_cast_target(this.handle,e,t)!==0}castBlast(e,t,s,n){const c=this.e.sim_cast_blast(this.handle,e,t,s,n|0);return{hits:c&255,mutated:c>>>8&255,totalDmg:c>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(e,t=0){this.e.sim_set_sandbox(this.handle,e?1:0,t|0)}setSandboxRealtime(e){this.e.sim_set_sandbox_realtime(this.handle,e?1:0)}setBulletTime(e){return this.e.sim_set_bullet_time(this.handle,e?1:0)!==0}toggleBulletTime(){return this.e.sim_toggle_bullet_time(this.handle)!==0}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(e){this.e.sim_set_tuning(this.handle,e.moveSpeed,e.sprintMult,e.jumpForce,e.gravity,e.accelGround,e.dashSpeed,e.climbSpeed,e.windupScale)}readTimelineMeta(){const e=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,e*4),s=[];for(let n=0;n<e;n++){const c=n*4;s.push({idx:n,round:Math.round(t[c+0]),elapsedS:t[c+1],eventTag:Math.round(t[c+2]),selectedIdx:Math.round(t[c+3])})}return s}scrubTimeline(e){return this.e.sim_scrub_timeline(this.handle,e|0)|0}rewindToTimeline(e){return this.e.sim_rewind_to_timeline(this.handle,e|0)!==0}drainImpacts(){const e=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.impactOutPtr,e*8),s=[];for(let n=0;n<e;n++){const c=n*8;s.push({cx:t[c+0],cy:t[c+1],cz:t[c+2],dirX:t[c+3],dirZ:t[c+4],radius:t[c+5],elemCode:Math.round(t[c+6]),kind:Math.round(t[c+7])})}return s}packGpuInstances(e,t,s,n,c){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const a=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,e>>>0,t>>>0,s>>>0,n>>>0,c,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,u=this.e.memory.buffer,h=new Uint32Array(u,this.sumOutPtr,3);return{view:new Uint32Array(u,this.instOutPtr,a*8),count:a,maxVox:h[1]||128,totalVox:h[2]||0}}packGpuLights(e,t,s){const n=this.e.sim_pack_lights(e>>>0,t>>>0,s,this.lightsOutPtr,128)>>>0;return{view:new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128),count:n}}drainCollapses(){const e=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),s=[];for(let n=0;n<e;n++)s.push({cx:t[n*4],cz:t[n*4+1],radius:t[n*4+2],isTower:t[n*4+3]>.5});return s}drainBlasts(){const e=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(e<=0)return[];const t=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),s=[];for(let n=0;n<e;n++)s.push({cx:t[n*4],cz:t[n*4+1],radius:t[n*4+2],elemCode:Math.round(t[n*4+3])});return s}readPackedGpuBuffer(e){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const t=this.e.memory.buffer,s=new Uint32Array(t,this.overlayPtr,64);e.set(s,0);const n=new Uint8Array(t,this.terrainPtr,1024);for(let c=0;c<256;c++)e[64+c]=(n[c*4+0]|n[c*4+1]<<8|n[c*4+2]<<16|n[c*4+3]<<24)>>>0}readUnits(){const e=this.e.sim_read_units(this.handle,this.unitsPtr,512),t=new Float32Array(this.e.memory.buffer,this.unitsPtr,e*16),s=[];for(let n=0;n<e;n++){const c=n*16,a=Math.round(t[c+14]),u=a>=100;s.push({posX:t[c+0],posZ:t[c+1],facingAngle:t[c+2],team:Math.round(t[c+3]),role:Math.round(t[c+4]),chp:Math.round(t[c+5]),mhp:Math.round(t[c+6]),alive:t[c+7]>.5,castRem:t[c+8],castTotal:t[c+9],castElem:Math.round(t[c+10]),maxHp:Math.round(t[c+11]),turnStamLeft:t[c+12],turnStamMax:t[c+13],isSubunit:u,commanderIdx:u?a-100:-1,cmdRating:u?0:a,strategy:Math.round(t[c+15])})}return s}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,34);const e=new Int32Array(this.e.memory.buffer,this.hudPtr,34);return{round:e[0],timeLeftMs:e[1],timeMaxMs:e[2],sandCharges:e[3],sandMax:e[4],selectedIdx:e[5],aliveHeroes:e[6],aliveEnemies:e[7],timeFlowing:e[8]!==0,activeCastRemMs:e[9],collapsedMask:e[10]>>>0,checkpointCount:e[11],activeProjectiles:e[12],activeEnemyCasts:e[13],activeCastTotalMs:e[14],activeRole:e[15],activeMoveState:e[16],activeStamina:e[17],activeAltY:e[18],activeSide:e[19],activeTurnStamMs:e[20],activeTurnStamMaxMs:e[21],activeGuardState:e[22],lastCombatEvent:e[23],combatEventSeq:e[24],parryCount:e[25],evadeCount:e[26],guardBlockCount:e[27],sandboxMode:e[28]!==0,timelineLen:e[29],replayFrameIdx:e[30],activeCastKind:e[31],bulletTime:e[32]!==0,hitstopMs:e[33]}}}const gr=[{id:"512",label:"512×256×512 (67M · Mobile)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×192×768 (113M · Fine 1.5×)",wx:768,wy:192,wz:768,vramMiB:108},{id:"1024",label:"1024×256×1024 (268M · Ultra 2×)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ei=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Pt=["Day","Dusk","Night","Dawn"],Ft=["OFF","Rain","Snow","Embers"],Tt=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function is(r){try{const e=await fetch(r);if(!e.ok)return null;let t;if(r.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const R=new DecompressionStream("gzip");t=await new Response(e.body.pipeThrough(R)).arrayBuffer()}else t=await e.arrayBuffer();const s=new DataView(t),n=new Uint8Array(t);if(s.getUint32(0,!0)!==1196446291||s.getUint32(4,!0)!==1)return null;const c=s.getUint32(8,!0),a=s.getUint32(12,!0),u=s.getUint32(16,!0),h=s.getUint32(20,!0),v=s.getUint32(24,!0),f=s.getUint32(28,!0);let _=32;const z=c*16,B=n.slice(_,_+z);_+=z;const x=[];for(let R=0;R<a;R++)x.push({voxelOffset:s.getUint32(_,!0),voxelCount:s.getUint32(_+4,!0),width:s.getUint32(_+8,!0),height:s.getUint32(_+12,!0),depth:s.getUint32(_+16,!0),originX:s.getUint32(_+20,!0),originY:s.getUint32(_+24,!0),originZ:s.getUint32(_+28,!0)}),_+=32;const T=u*4,M=n.slice(_,_+T);_+=T;const g=h*8,k=n.slice(_,_+g);_+=g;const G=[];for(let R=0;R<v;R++)G.push({frameCount:s.getUint32(_,!0),fps:s.getUint32(_+4,!0)}),_+=8;const y=v*f*12*16,C=n.slice(_,_+y);return{paletteBytes:B,assets:x,staticVoxelBytes:M,rigVoxelBytes:k,rigVoxelCount:h,clips:G,clipFrameBytes:C}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const rs=`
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
`,ss=`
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
`,as=`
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
  let n_craters = clamp(i32(su.brick_dim.w & 0xFFFFu), 0, 32);
  if (inst.kind == 1u && (su.brick_dim.w & 0x10000u) != 0u) { return; }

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
`,os=`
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
`,ls=`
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

      var ao = voxel_ao(hit.cell, hit.normal);

      // Grounded Hero Contact Shadow Discs + Smooth Directional Sun Shadows cast by Micro-Voxel Characters!
      for (var cs = 0u; cs < 16u; cs = cs + 1u) {
        let cs0 = char_shadows.caps[cs * 2u];
        let cs1 = char_shadows.caps[cs * 2u + 1u];
        if (cs1.w < 0.5) { break; }
        // 1. Soft Grounded Contact Shadow directly beneath character boots (shrinks cleanly with altitude!)
        if (n.y > 0.5 && cs1.z > 0.01) {
          let dy_c = cs0.y - wp.y;
          if (dy_c > -4.0 && dy_c < 64.0 * scale_r) {
            let alt_f = clamp(1.0 - max(0.0, cs0.w) / (30.0 * scale_r), 0.16, 1.0);
            let r_c = cs1.x * (0.72 + 0.28 * alt_f);
            let d_xz = length(wp.xz - cs0.xz);
            if (d_xz < r_c * 1.6) {
              let disc = exp(-(d_xz * d_xz) / (r_c * r_c * 0.52)) * cs1.z * alt_f * 0.66;
              ao = ao * (1.0 - disc);
            }
          }
        }
        // 2. Smooth Directional Sun Shadow Projection onto ground, stairs & walls!
        if (ndl > 0.01 && shadow > 0.36) {
          let cap_mid = vec3<f32>(cs0.x, cs0.y + cs1.y * 0.48, cs0.z);
          let to_c = cap_mid - wp;
          let ts = dot(to_c, sun_dir);
          if (ts > 1.5 && ts < 85.0 * scale_r) {
            let p_ray = wp + sun_dir * ts;
            let seg_y = clamp(p_ray.y, cs0.y + 1.5, cs0.y + cs1.y);
            let d_cap = length(p_ray - vec3<f32>(cs0.x, seg_y, cs0.z));
            let s_rad = cs1.x * 0.72;
            if (d_cap < s_rad * 1.35) {
              let s_soft = 1.0 - smoothstep(s_rad * 0.55, s_rad * 1.35, d_cap);
              let min_sh = select(0.32f, 0.22f, tod == 2);
              shadow = min(shadow, mix(1.0, min_sh, s_soft));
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
  textureStore(world_depth, px, vec4<f32>(select(99999.0f, hit.t, hit.mat != 0u), 0.0, 0.0, 0.0));
}
`,cs=`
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
@group(0) @binding(3) var tri_depth: texture_2d<f32>;
@group(0) @binding(4) var depth_out: texture_storage_2d<r32float, write>;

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
  let d_val = textureLoad(tri_depth, vec2<i32>(tx, ty), 0).x;
  textureStore(hdr_out, px, val);
  textureStore(depth_out, px, vec4<f32>(d_val, 0.0, 0.0, 0.0));
}
`,ns=`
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
`,ds=`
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
`,_s=`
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
`,us=`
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
`;function wr(r,e,t,s){return(r&3|(e&255)<<8|(t&255)<<16|(s&255)<<24)>>>0}function fs(r,e,t){return(r&255|(e&255)<<8|(t&255)<<16)>>>0}const xe=class xe{constructor(e,t,s,n,c,a,u,h,v,f,_,z,B,x,T,M,g,k,G,y){l(this,"canvas");l(this,"adapterName");l(this,"maxStorageMiB");l(this,"availableTiers");l(this,"hasRealAssets");l(this,"hasBloodWasm");l(this,"onFatalError",null);l(this,"fatalTriggered",!1);l(this,"surfaceErrCount",0);l(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);l(this,"device");l(this,"bloodSim");l(this,"context");l(this,"canvasFormat");l(this,"fxPipe");l(this,"fluidPipe");l(this,"stampPipe");l(this,"particlesPipe");l(this,"renderPipe");l(this,"triResolvePipe");l(this,"charRenderPipe");l(this,"charCompPipe");l(this,"bloomHPipe");l(this,"bloomVPipe");l(this,"postPipe");l(this,"blitPipe");l(this,"sampler");l(this,"pack");l(this,"uniformBuf");l(this,"fluidSeedUniformBuf");l(this,"fluidBlastUniformBuf");l(this,"fluidStepUniformBuf");l(this,"stampUniformBuf");l(this,"particleHarvestUniformBuf");l(this,"particleStepUniformBuf");l(this,"bloomDimsBuf");l(this,"postUniformBuf");l(this,"charVisualBuf");l(this,"charShadowBuf");l(this,"statsBuf");l(this,"statsReadBuf");l(this,"paletteBuf");l(this,"staticVoxBuf");l(this,"rigVoxBuf");l(this,"clipFramesBuf");l(this,"instancesBuf");l(this,"lightsBuf");l(this,"cratersBuf");l(this,"particlesBuf");l(this,"tacticalMasksBuf");l(this,"statsZero",new Uint32Array(4));l(this,"statsPending",!1);l(this,"voxelBuf");l(this,"brickBuf");l(this,"heightBuf");l(this,"fluidABuf");l(this,"fluidBBuf");l(this,"hdrTex");l(this,"hdrWorldTex");l(this,"worldDepthTex");l(this,"triHdrTex");l(this,"triDepthTex");l(this,"charColorTex");l(this,"charMetaTex");l(this,"bloomATex");l(this,"bloomBTex");l(this,"outTex");l(this,"triTexW",0);l(this,"triTexH",0);l(this,"fxBindGroupA");l(this,"fxBindGroupB");l(this,"fluidSeedBG");l(this,"fluidBlastBG_AB");l(this,"fluidBlastBG_BA");l(this,"fluidStepBG_AB");l(this,"fluidStepBG_BA");l(this,"stampBindGroup");l(this,"particlesHarvestBindGroup");l(this,"particlesStepBindGroup");l(this,"renderBindGroup");l(this,"renderTriBindGroup");l(this,"triResolveBindGroup");l(this,"charRenderBindGroup");l(this,"charCompBindGroup");l(this,"bloomHBindGroup");l(this,"bloomVBindGroup");l(this,"postBindGroup");l(this,"blitBindGroup");l(this,"texW",0);l(this,"texH",0);l(this,"halfW",0);l(this,"halfH",0);l(this,"tierIdx",0);l(this,"fxPresetIdx",4);l(this,"todIdx",0);l(this,"weatherIdx",0);l(this,"mapIdx",0);l(this,"tacticalOn",!0);l(this,"triGridEnabled",!0);l(this,"triGridLines",!1);l(this,"lastTriActive",!1);l(this,"lastTriCols",0);l(this,"lastTriRows",0);l(this,"uniformF32",new Float32Array(104));l(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));l(this,"fluidSeedF32",new Float32Array(12));l(this,"fluidBlastF32",new Float32Array(12));l(this,"fluidStepF32",new Float32Array(12));l(this,"stampUniformU32",new Uint32Array(8));l(this,"particleHarvestF32",new Float32Array(24));l(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));l(this,"particleStepF32",new Float32Array(24));l(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));l(this,"bloomDimsF32",new Float32Array(4));l(this,"postUniformF32",new Float32Array(4));l(this,"charVisualF32",new Float32Array(12));l(this,"charShadowF32",new Float32Array(128));l(this,"charVisual",{...yr});l(this,"instancesBufCpu",new Int32Array(384*8));l(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));l(this,"lightsBufCpu",new Float32Array(128));l(this,"cratersBufCpu",new Float32Array(128));l(this,"tacticalMasksCpu",new Uint32Array(320));l(this,"elemIdx",0);l(this,"hoverPreviewDmg",0);l(this,"craters",[]);l(this,"craterSnapshots",[]);l(this,"pendingBolts",[]);l(this,"nextAmbientBoltS",0);l(this,"craterRing",0);l(this,"collapsedMask",0);l(this,"cursorX",256);l(this,"cursorZ",256);l(this,"cursorActive",!1);l(this,"pendingBurstX",256);l(this,"pendingBurstZ",256);l(this,"pendingBurstRad",24);l(this,"pendingBurstPhase",-1);l(this,"pendingBurstDirX",0);l(this,"pendingBurstDirZ",0);l(this,"pendingBurstDirStr",0);l(this,"pendingBurstKind",4);l(this,"pendingBurstSlots",3072);l(this,"activeShockwaves",[]);l(this,"pendingShakeImpulses",[]);l(this,"burstRingIdx",0);l(this,"fluidFlip",0);l(this,"fluidNeedsSeed",!0);l(this,"pendingFluidBlast",!1);l(this,"pendingFluidBlastElem",0);l(this,"fluidActiveFrames",90);l(this,"tacUnits",[]);l(this,"selectedUnitIdx",0);l(this,"movePath",[]);l(this,"pathStep",0);l(this,"moveInputX",0);l(this,"moveInputZ",0);l(this,"moveFlagsHeld",0);l(this,"moveFlagsEdge",0);l(this,"battleTimeS",0);l(this,"lastTimeFlowing",!1);l(this,"enemyFastForward",!1);l(this,"rewindFlash",0);l(this,"activeLightCount",8);l(this,"forceWorldSyncFrames",4);l(this,"lastStampedVox",0);l(this,"f32Scratch",new Float32Array(1));l(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));l(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=t,this.context=s,this.canvasFormat=n,this.adapterName=c,this.maxStorageMiB=a,this.pack=G,this.bloodSim=y,this.hasRealAssets=G!==null,this.hasBloodWasm=y!==null,this.availableTiers=gr.filter(U=>U.vramMiB<=a),this.availableTiers.length===0&&(this.availableTiers=[gr[0]]),this.fxPipe=u,this.fluidPipe=h,this.stampPipe=v,this.particlesPipe=f,this.renderPipe=_,this.triResolvePipe=z,this.charRenderPipe=B,this.charCompPipe=x,this.bloomHPipe=T,this.bloomVPipe=M,this.postPipe=g,this.blitPipe=k,this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=t.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=t.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=t.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.charVisualBuf=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.charShadowBuf=t.createBuffer({size:512,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=t.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=t.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const C=(U,I)=>{const q=U&&U.byteLength>0?U.byteLength:I,m=t.createBuffer({size:q,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return U&&U.byteLength>0&&t.queue.writeBuffer(m,0,U.buffer,U.byteOffset,U.byteLength),m};this.paletteBuf=C(G?G.paletteBytes:null,4096),this.staticVoxBuf=C(G?G.staticVoxelBytes:null,64),this.rigVoxBuf=C(G?G.rigVoxelBytes:null,64),this.clipFramesBuf=C(G?G.clipFrameBytes:null,64),this.instancesBuf=t.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=t.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=t.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=t.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&G&&this.bloodSim.uploadAssetMeta(G.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight);const P=!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&this.availableTiers.length>=2?1:0;this.setTier(P)}static async tryCreate(e,t){if(xe.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return xe.lastInitError="WebGPU unavailable in this browser",null;let s=null;try{t==null||t(8,"Loading Blood WASM & sculpted voxel rigs…","srpg_sim.wasm (126 KB) + srpg_pack.bin.gz (28 KB)",0);let n=0;const c=N=>{n++,t==null||t(8+n*6,"Loading engine runtime…",`${N} ready (${n}/3)`,0)},[a,u,h]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}).then(N=>(c("GPU adapter"),N)),is("./srpg_pack.bin.gz").then(N=>(c("12-bone rigs"),N)),Wi.tryLoad("./srpg_sim.wasm",0).then(N=>(c("Blood WASM"),N))]);if(!a)return xe.lastInitError="No WebGPU adapter available",null;const v=64*1024*1024;if(a.limits.maxStorageBufferBindingSize<v||a.limits.maxBufferSize<v||a.limits.maxStorageBuffersPerShaderStage<8)return xe.lastInitError=`Adapter limits too small (storage=${Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${a.limits.maxStorageBuffersPerShaderStage})`,null;t==null||t(28,"Opening WebGPU device…","Requesting high-performance GPU queue",1);const f=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),_=Math.min(a.limits.maxBufferSize,256*1024*1024);s=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:f,maxBufferSize:_}});const z=e.getContext("webgpu");if(!z)return xe.lastInitError="Failed to acquire WebGPU canvas context",s.destroy(),null;const B=navigator.gpu.getPreferredCanvasFormat();z.configure({device:s,format:B,alphaMode:"premultiplied"});const x=a.info,T=(x==null?void 0:x.description)||(x==null?void 0:x.device)||(x==null?void 0:x.vendor)||"WebGPU Hardware",M=Math.floor(s.limits.maxStorageBufferBindingSize/(1024*1024)),g=s,k=async(N,_e)=>{const re=g.createShaderModule({label:N,code:_e});if(typeof re.getCompilationInfo=="function"){const It=(await re.getCompilationInfo()).messages.filter(Ze=>Ze.type==="error");if(It.length>0){const Ze=It.map(je=>`${je.type}@L${je.lineNum}:${je.linePos} ${je.message}`).join(" | ");throw new Error(`[${N}] ${Ze}`)}}return re};let G=0;const y=12,C=N=>{G++,t==null||t(30+Math.round(G/y*52),`Compiling WebGPU shaders (${G}/${y})…`,N,1)},R=async(N,_e)=>{try{const re=await k(N,_e),Ge=await g.createComputePipelineAsync({label:N,layout:"auto",compute:{module:re,entryPoint:"main"}});return C(N),Ge}catch(re){const Ge=re instanceof Error?re.message:String(re);throw new Error(Ge.startsWith(`[${N}]`)?Ge:`[${N}] ${Ge}`)}},P=async()=>{try{const N=await k("blit",us),_e=await g.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:N,entryPoint:"vs"},fragment:{module:N,entryPoint:"fs",targets:[{format:B}]},primitive:{topology:"triangle-list"}});return C("blit"),_e}catch(N){const _e=N instanceof Error?N.message:String(N);throw new Error(_e.startsWith("[blit]")?_e:`[blit] ${_e}`)}};t==null||t(30,"Compiling WebGPU shaders (0/12)…","Parallel pipeline compilation",1);const[U,I,q,m,S,O,J,j,A,W,D,ie]=await Promise.all([R("world_fx",ss),R("fluid_sim",rs),R("stamp_units",as),R("particles_sim",os),R("voxel_render",ls),R("tri_resolve",cs),R("char_render",Vr),R("char_comp",Xr),R("bloom_h",ns),R("bloom_v",ds),R("post_composite",_s),P()]);t==null||t(86,"Allocating VRAM voxel world…","Uploading 12-bone rigs & seeding Skybridge Bastion",2),g.pushErrorScope("validation"),g.pushErrorScope("out-of-memory");const ve=new xe(e,g,z,B,T,M,U,I,q,m,S,O,J,j,A,W,D,ie,u,h),Ie=await g.popErrorScope(),ut=await g.popErrorScope();if(Ie||ut){const N=(ut||Ie).message;return xe.lastInitError=N,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",N),g.destroy(),null}return g.addEventListener("uncapturederror",N=>{var re;const _e=((re=N.error)==null?void 0:re.message)||"Uncaptured WebGPU error";ve.triggerFatal(`WebGPU error: ${_e}`)}),g.lost.then(N=>{N.reason!=="destroyed"&&ve.triggerFatal(`WebGPU device lost: ${N.message||N.reason}`)}),ve}catch(n){const c=n instanceof Error?n.message:String(n);if(xe.lastInitError=c,console.warn("[webgpu] Init failed, falling back to WebGL2:",n),s)try{s.destroy()}catch{}return null}}triggerFatal(e){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",e),this.onFatalError&&this.onFatalError(e))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(e){this.triggerFatal(`Context configure failed: ${e}`)}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],t=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[s,n]of e)this.tacUnits.push({team:0,tileX:s,tileZ:n,posX:s*16+8,posZ:n*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[s,n]of t)this.tacUnits.push({team:1,tileX:s,tileZ:n,posX:s*16+8,posZ:n*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,t){if(e<1||t<1||e>=31||t>=31)return 99;const s=this.tier.wx/512,n=(e*16+8)*s,c=(t*16+8)*s;for(const a of this.craters){const u=n-a.cx,h=c-a.cz,v=u*u+h*h;if(v<(a.radius*.58)**2)return 99;if(v<(a.radius*1.08)**2)return 2}if(this.mapIdx===0){const a=e*16+8-256,u=t*16+8-256,h=a*a+u*u,v=Math.abs(a)<18||Math.abs(u)<18;if(h>14884&&h<21904&&!v||Math.abs(a)<24&&Math.abs(u)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const e=this.bloodSim.readHud();for(this.collapsedMask=e.collapsedMask,this.lastTimeFlowing=e.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<e.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(e=>({...e})))}pushVisualCrater(e,t,s,n,c){const a={cx:e,cz:t,radius:s,bornTimeS:Math.max(.01,n),isLightning:c===2};if(this.craters.length<32?this.craters.push(a):this.craters[this.craterRing%32]=a,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=t,this.pendingBurstRad=s,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=c,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),c===2&&s>=18){const u=this.tier.wx/512,h=[.09,.19,.3,.42];for(let v=0;v<h.length;v++){const f=v*1.57+(e+t)*.037,_=(24+v*10)*u,z=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(f)*_)),B=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(f)*_));this.pendingBolts.push({cx:z,cz:B,radius:(8+v%2*1.5)*u,fireAtS:this.battleTimeS+h[v]})}}}spawnShockwave(e,t,s,n,c){const a=this.tier.wx/512;let u=22*a,h=210*a,v=0,f=1.05;n===0?(u=(c===2?26:19)*a,h=195*a,v=c===2?1:0,f=c===2?1.35:.95):n===1?(u=24*a,h=225*a,v=0,f=1.05):n===2?(u=18*a,h=215*a,v=c===3?3:0,f=.92):n===3?(u=46*a,h=260*a,v=0,f=1.25):(u=112*a,h=340*a,v=c===1?2:c===3?3:0,f=1.55),this.activeShockwaves.push({cx:e,cy:t,cz:s,maxRad:u,ageS:0,speed:h,colorCode:v,strength:f}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(e){if(!this.bloodSim)return;const t=this.tier.wx/512,s=this.bloodSim.drainCollapses();for(const a of s)this.pushVisualCrater(a.cx*t,a.cz*t,a.radius*t,e,0),this.spawnShockwave(a.cx*t,36,a.cz*t,4,0),this.pendingShakeImpulses.push({trauma:.78,dirX:0,dirZ:1});const n=this.bloodSim.drainBlasts();for(const a of n)this.pushVisualCrater(a.cx*t,a.cz*t,a.radius*t,e,a.elemCode);const c=this.bloodSim.drainImpacts();for(const a of c){this.spawnShockwave(a.cx*t,a.cy,a.cz*t,a.kind,a.elemCode);const u=Math.hypot(a.dirX,a.dirZ),h=u>.05?a.dirX/u:0,v=u>.05?a.dirZ/u:0,f=a.kind>=4?.85:a.kind===3?.56:a.kind===0?a.elemCode===2?.48:.24:a.kind===1?.3:.2;this.pendingShakeImpulses.push({trauma:f,dirX:h,dirZ:v}),this.pendingBurstX=a.cx*t,this.pendingBurstZ=a.cz*t,this.pendingBurstRad=Math.max(7,a.radius*t*(a.kind>=4?1:.65)),this.pendingBurstDirX=h,this.pendingBurstDirZ=v,this.pendingBurstDirStr=u>.05?a.kind===1?.78:a.kind===2?.85:.45:0,this.pendingBurstKind=a.kind,this.pendingBurstSlots=a.kind===0?128:a.kind===1?288:a.kind===2?384:a.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(e,t,s=0,n=0){this.moveInputX=e,this.moveInputZ=t,this.moveFlagsHeld=s,this.moveFlagsEdge|=n}queueMoveEdge(e){this.moveFlagsEdge|=e,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(e){if(!this.bloodSim)return!1;const t=this.bloodSim.selectHero(e);return t&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),t}setCommanderStrategy(e,t){if(!this.bloodSim)return!1;const s=this.bloodSim.setStrategy(e,t);return s&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),s}cycleCommanderStrategy(e){var c;if(!this.bloodSim)return 0;const n=((((c=this.bloodSim.readUnits()[e])==null?void 0:c.strategy)??0)+1)%Me.length;return this.setCommanderStrategy(e,n),n}cycleHero(e=1){var c;if(!this.bloodSim)return 0;const t=this.bloodSim.readUnits(),s=this.bloodSim.readHud().selectedIdx,n=We.length;for(let a=1;a<=n;a++){const u=((s+e*a)%n+n)%n;if((c=t[u])!=null&&c.alive&&this.selectHero(u))return u}return s}startHeroAction(e,t,s=!1,n=-1){if(!this.bloodSim)return!1;const c=this.tier.wx/512,a=We.length;if(!s){const h=this.bloodSim.readHud();if(h.activeSide===0&&h.activeCastRemMs<=0){const v=this.bloodSim.readUnits();for(let f=0;f<Math.min(a,v.length);f++){const _=v[f];if(!_.alive||f===h.selectedIdx)continue;if(Math.hypot(_.posX*c-e,_.posZ*c-t)<=14*c)return this.selectHero(f)}}}const u=this.bloodSim.startAction(e/c,t/c,n,s);return u&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),u}castHeroMagic(e,t,s){if(!this.bloodSim)return!1;const n=this.tier.wx/512,c=this.bloodSim.castMagic(e,t/n,s/n);return c&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),c}updateCastTarget(e,t){if(!this.bloodSim)return!1;const s=this.tier.wx/512,n=this.bloodSim.updateCastTarget(e/s,t/s);return n&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),n}getActiveMagicTargetWorld(){if(!this.bloodSim)return null;const e=this.tier.wx/512,t=new DataView(this.tacticalMasksCpu.buffer,this.tacticalMasksCpu.byteOffset,256);for(let s=1;s<=6;s++){const n=s*16;if(t.getFloat32(n+12,!0)>.01)return[t.getFloat32(n+0,!0)*e,t.getFloat32(n+4,!0)*e]}return null}setSandboxMode(e){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(e,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(e){this.bloodSim&&(this.bloodSim.setSandboxRealtime(e),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm())}setBulletTime(e){if(!this.bloodSim)return!1;const t=this.bloodSim.setBulletTime(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}toggleBulletTime(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleBulletTime();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),e}drainCameraImpulses(){if(this.pendingShakeImpulses.length===0)return[];const e=this.pendingShakeImpulses;return this.pendingShakeImpulses=[],e}toggleSandboxDummy(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),e}getCharVisual(){return{...this.charVisual}}setCharVisual(e){const t=this.charVisual.useMicroVoxel;return Object.assign(this.charVisual,e),this.charVisual.useMicroVoxel!==t&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4)),{...this.charVisual}}applyCharPreset(e){const t=_t[e];return t&&this.setCharVisual(t.cfg),{...this.charVisual}}setHeroTuning(e){this.bloodSim&&this.bloodSim.setTuning(e)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(e){if(!this.bloodSim)return-1;const t=this.bloodSim.scrubTimeline(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}rewindToTimeline(e){return!this.bloodSim||!this.bloodSim.rewindToTimeline(e)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const e=this.bloodSim.readHud(),s=this.bloodSim.readUnits()[e.selectedIdx];if(!s)return null;const n=this.tier.wx/512;return[s.posX*n,s.posZ*n]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(e){this.enemyFastForward=e}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(e,t){return this.startHeroAction(e,t,!1,-1)}stepTacticalUnits(e){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-e*1.9)),!this.bloodSim)return!1;const t=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const n=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let c=!1;for(let a=0;a<n;a++){const u=this.bloodSim.step(e,this.moveInputX,this.moveInputZ,a===0?t:this.moveFlagsHeld);if((u&1)!==0&&(c=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,e))),(u&2)!==0)break}return this.lastTimeFlowing=c,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),c}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ei[this.fxPresetIdx]}get todLabel(){return Pt[this.todIdx]}get weatherLabel(){return Ft[this.weatherIdx]}get mapLabel(){return Tt[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(e){this.triGridEnabled=e}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(e){this.triGridLines=e}get elementPreset(){return Ui[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ui.length,this.elementPreset}setElementCode(e){const t=Ui.findIndex(s=>s.code===e);t>=0&&(this.elemIdx=t)}nextTurn(e=0){if(!this.bloodSim)return 1;const t=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),t}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const t=this.craterSnapshots.pop();this.craters=t.map(s=>({...s}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(t=>({...t})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ei.length,this.fxPreset}setFxPreset(e){const t=Ei.findIndex(s=>s.id===e);t>=0&&(this.fxPresetIdx=t)}cycleTod(){return this.todIdx=(this.todIdx+1)%Pt.length,this.todLabel}setTod(e){this.todIdx=(e%Pt.length+Pt.length)%Pt.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Ft.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%Ft.length+Ft.length)%Ft.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Tt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%Tt.length+Tt.length)%Tt.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const t=this.availableTiers.findIndex(s=>s.id===e);return t<0?!1:(this.setTier(t),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const t=this.tier,s=t.wx>>>3,n=t.wy>>>3,c=t.wz>>>3,a=s*n*c,u=a*512,h=(a+s*c)*4,v=t.wx*t.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:u,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:v,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:a,totalCells:t.wx*t.wy*t.wz,vramMiB:Math.round((u+h+v+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,t,s,n=34){const c=Math.cos(e.pitch),a=Math.sin(e.pitch),u=Math.cos(e.yaw),h=Math.sin(e.yaw),v=c*u,f=-a,_=c*h,z=-h,B=u,x=-B*f,T=B*v-z*_,M=z*f,g=this.texW/Math.max(1,this.texH),k=e.orthoH*.5,G=this.tier.wx*1.05,y=e.camX-v*G+z*(t*k*g)+x*(s*k),C=e.camY-f*G+T*(s*k),R=e.camZ-_*G+B*(t*k*g)+M*(s*k),P=f<-.01?(n-C)/f:G;return[Math.max(8,Math.min(this.tier.wx-8,y+v*P)),Math.max(8,Math.min(this.tier.wz-8,R+_*P))]}setCursor(e,t,s){this.cursorX=e,this.cursorZ=t,this.cursorActive=s,this.hoverPreviewDmg=0}addCrater(e,t,s,n,c){this.pushCraterSnapshot();const a=c!==void 0?c:this.elementPreset.code;this.pushVisualCrater(e,t,s,n,a);const u=this.tier.wx/512;if(a===2){const h=[.09,.19,.3,.42,.55];for(let v=0;v<h.length;v++){const f=v*1.2566+(e+t)*.037+Math.sin(n+v)*.4,_=(28+v*12)*u,z=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(f)*_)),B=Math.max(16,Math.min(this.tier.wz-16,t+Math.sin(f)*_));this.pendingBolts.push({cx:z,cz:B,radius:(8+v%3*1.4)*u,fireAtS:n+h[v]})}}if(this.bloodSim){this.bloodSim.castBlast(e/u,t/u,s/u,a),this.drainBloodEvents(n),this.syncFromBloodWasm();return}for(const h of this.tacUnits)h.team===1&&h.hp>0&&Math.hypot(h.posX*u-e,h.posZ*u-t)<=s*1.4&&(h.hp=Math.max(0,h.hp-45),h.clipId=3,h.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,t){const s=this.isMobileDevice?1:1.5,n=Math.min(window.devicePixelRatio||1,s),c=Math.max(64,Math.floor(e*n)),a=Math.max(64,Math.floor(t*n));if(c===this.texW&&a===this.texH)return;this.texW=c,this.texH=a,this.halfW=Math.max(32,c>>>1),this.halfH=Math.max(32,a>>>1),this.canvas.width=c,this.canvas.height=a,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.hdrWorldTex&&this.hdrWorldTex.destroy(),this.worldDepthTex&&this.worldDepthTex.destroy(),this.charColorTex&&this.charColorTex.destroy(),this.charMetaTex&&this.charMetaTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const u=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[c,a,1],format:"rgba16float",usage:u}),this.hdrWorldTex=this.device.createTexture({size:[c,a,1],format:"rgba16float",usage:u}),this.worldDepthTex=this.device.createTexture({size:[c,a,1],format:"r32float",usage:u}),this.charColorTex=this.device.createTexture({size:[c,a,1],format:"rgba16float",usage:u}),this.charMetaTex=this.device.createTexture({size:[c,a,1],format:"rgba16float",usage:u}),!this.triHdrTex){const h=this.isMobileDevice?512:1024;this.triTexW=h,this.triTexH=h,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:u}),this.triDepthTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"r32float",usage:u})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:u}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:u}),this.outTex=this.device.createTexture({size:[c,a,1],format:"rgba8unorm",usage:u}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),t=this.hdrWorldTex.createView(),s=this.worldDepthTex.createView(),n=this.charColorTex.createView(),c=this.charMetaTex.createView(),a=this.bloomATex.createView(),u=this.bloomBTex.createView(),h=this.outTex.createView(),v=B=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:B}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=v(this.fluidABuf),this.fxBindGroupB=v(this.fluidBBuf);const f=(B,x,T)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:B}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:T}}]});this.fluidSeedBG=f(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=f(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=f(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=f(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=f(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}},{binding:8,resource:s},{binding:9,resource:{buffer:this.charShadowBuf}}]});const _=this.triHdrTex.createView(),z=this.triDepthTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:_},{binding:7,resource:{buffer:this.uniformBuf}},{binding:8,resource:z},{binding:9,resource:{buffer:this.charShadowBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:_},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}},{binding:3,resource:z},{binding:4,resource:s}]}),this.charRenderBindGroup=this.device.createBindGroup({layout:this.charRenderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.instancesBuf}},{binding:1,resource:{buffer:this.heightBuf}},{binding:2,resource:{buffer:this.lightsBuf}},{binding:3,resource:{buffer:this.cratersBuf}},{binding:4,resource:s},{binding:5,resource:n},{binding:6,resource:c},{binding:7,resource:{buffer:this.uniformBuf}},{binding:8,resource:{buffer:this.charVisualBuf}}]}),this.charCompBindGroup=this.device.createBindGroup({layout:this.charCompPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:e},{binding:4,resource:{buffer:this.uniformBuf}},{binding:5,resource:{buffer:this.charVisualBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:a},{binding:1,resource:u},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:u},{binding:2,resource:h},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,t=Math.min(32,this.craters.length);for(let s=0;s<t;s++){const n=this.craters[s];e[s*4+0]=n.cx,e[s*4+1]=n.cz,e[s*4+2]=n.radius,e[s*4+3]=n.isLightning?-Math.max(.01,n.bornTimeS):n.bornTimeS}t>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,t*16)}buildAndUploadInstances(e){const t=this.pack;if(!t)return{count:0,maxVox:0};const s=this.tier,n=s.id==="268m"?188:s.id==="1024"?148:s.id==="768"?116:84;if(this.bloodSim){const y=this.bloodSim.packGpuInstances(s.wx,s.wy,s.wz,n,e);this.lastStampedVox=y.totalVox,this.lastStats.stampedVoxels=y.totalVox,y.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,y.view.buffer,y.view.byteOffset,y.view.byteLength),this.stampUniformU32[0]=y.count,this.stampUniformU32[1]=y.maxVox,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length&65535|(this.charVisual.useMicroVoxel?65536:0),this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32);const C=this.charShadowF32;if(C.fill(0),this.charVisual.useMicroVoxel&&y.count>0){const R=s.wx/512,P=new Int32Array(y.view.buffer,y.view.byteOffset,y.count*8),U=y.view;let I=0;for(let q=0;q<y.count&&I<16;q++){const m=q*8;if(U[m+4]!==1)continue;const S=U[m+3]>>>12&15,O=R*.56*this.charVisual.charScale*(S===1?.78:1),J=P[m+0],j=P[m+1],A=P[m+2],W=I*8;C[W+0]=J,C[W+1]=26*R+Math.max(0,j),C[W+2]=A,C[W+3]=Math.max(0,j),C[W+4]=9.2*O,C[W+5]=40*O,C[W+6]=this.charVisual.contactShadow,C[W+7]=1,I++}}return this.device.queue.writeBuffer(this.charShadowBuf,0,C.buffer,0,512),{count:y.count,maxVox:y.maxVox}}const c=s.wx>>>1,a=s.wz>>>1,u=s.wx/512,h=s.wy>=256?1:2,v=this.instancesBufCpu,f=this.instancesBufU32;let _=0,z=128,B=0;const x=(y,C,R,P,U,I,q,m)=>{if(_>=384)return;const S=_*8;v[S+0]=y|0,v[S+1]=C|0,v[S+2]=R|0,f[S+3]=P>>>0,f[S+4]=U>>>0,f[S+5]=I>>>0,f[S+6]=q>>>0,f[S+7]=m>>>0,q>z&&(z=q),B+=q,_++},T=(y,C,R,P,U,I,q,m)=>{const S=15+y%3*16+C%16;if(S>=t.assets.length)return;const O=t.assets[S];x(Math.round(P),U,Math.round(I),wr(q,m,0,0),1,O.voxelOffset,O.voxelCount,fs(R,0,0))},M=(y,C,R,P,U)=>{if(y>=t.assets.length)return;const I=t.assets[y],q=U>1?128|U:1;x(Math.round(C*u),0,Math.round(R*u),wr(P,q,I.originX,I.originZ),2,I.voxelOffset,I.voxelCount,0)},g=Math.floor(e*10);T(1,g,2,c,0,a,2,h),T(0,g+4,0,c-38*u,0,a-32*u,2,h),T(0,g+8,0,c+38*u,0,a-32*u,2,h),T(2,g+2,1,c-32*u,0,a+38*u,1,h),T(2,g+10,1,c+32*u,0,a+38*u,3,h),t.assets.length>=14&&(M(6,256,360,0,3),M(6,256,152,2,3),M(7,152,256,1,3),M(7,360,256,3,3),M(5,188,362,0,2),M(5,324,362,0,2),M(5,188,150,2,2),M(5,324,150,2,2),M(11,206,306,0,3),M(11,306,306,0,3),M(11,206,206,0,3),M(11,306,206,0,3),M(12,178,322,0,2),M(12,334,322,0,2),M(12,178,190,0,2),M(12,334,190,0,2),M(9,112,384,0,2),M(9,400,384,1,2),M(9,112,128,2,2),M(9,400,128,3,2),M(13,148,330,0,2),M(13,364,330,0,2));for(let y=0;y<this.tacUnits.length;y++){const C=this.tacUnits[y];if(C.hp<=0)continue;const R=C.clipId>=2?12:7.5,P=Math.floor(e*R+y*1.7)%16,U=y===this.selectedUnitIdx?2:C.team;T(y%3,P,U,C.posX*u,0,C.posZ*u,C.rot4,2)}const k=Math.min(40,Math.floor(n/3)),G=n-k;for(let y=0;y<n;y++){const C=y<k,U=(C?y:y-k)/(C?k:G)*Math.PI*2,I=C?(76+y%2*14)*u:(190+y%3*18)*u,q=c+Math.cos(U)*I,m=a+Math.sin(U)*I,S=y%7===0?2:y%2===0?0:1,J=Math.floor(e*(C?11:8)+y*1.3)%16;T(y%3,J,S,q,0,m,y%4,2)}return this.lastStampedVox=B,this.lastStats.stampedVoxels=B,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,_*32),this.stampUniformU32[0]=_,this.stampUniformU32[1]=z,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:_,maxVox:z}}buildAndUploadLights(e){const t=this.tier;if(this.bloodSim){const{view:f,count:_}=this.bloodSim.packGpuLights(t.wx,t.wz,e);this.activeLightCount=Math.min(16,_),this.device.queue.writeBuffer(this.lightsBuf,0,f.buffer,f.byteOffset,f.byteLength);return}this.activeLightCount=16;const s=t.wx*.5,n=t.wz*.5,c=t.wx/512,a=this.lightsBufCpu;let u=0;const h=(f,_,z,B,x,T,M,g)=>{const k=u*8;a[k+0]=f,a[k+1]=_,a[k+2]=z,a[k+3]=B,a[k+4]=x,a[k+5]=T,a[k+6]=M,a[k+7]=g,u++};h(s,130,n,145*c,1,.78,.25,1.55),h(s-36*c,95,n-36*c,95*c,.15,.92,1,1.35),h(s+36*c,95,n-36*c,95*c,.15,.92,1,1.35);const v=1.35+Math.sin(e*9)*.18;h(178*c,58,322*c,95*c,1,.44,.1,v),h(334*c,58,322*c,95*c,1,.44,.1,v),h(178*c,58,190*c,95*c,1,.44,.1,v),h(334*c,58,190*c,95*c,1,.44,.1,v);for(let f=0;f<9;f++){const _=e*(.65+f%3*.22)+f*.69813,z=(78+f%3*48)*c,B=s+Math.cos(_)*z,x=n+Math.sin(_)*z,T=64+Math.sin(e*2.5+f)*20,M=f%3===0?[.18,.92,1]:f%3===1?[.95,.25,1]:[1,.68,.15];h(B,T,x,85*c,M[0],M[1],M[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(e,t){const s=Math.min(2048,Math.max(256,Math.ceil(e/64)*64)),n=Math.min(2048,Math.max(256,Math.ceil(t/64)*64));if(s<=this.triTexW&&n<=this.triTexH)return;this.triTexW=Math.max(this.triTexW,s),this.triTexH=Math.max(this.triTexH,n),this.triHdrTex&&this.triHdrTex.destroy(),this.triDepthTex&&this.triDepthTex.destroy();const c=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:c}),this.triDepthTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"r32float",usage:c}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}computeTriLattice(e,t){if(!(t!==void 0?t:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const n=Math.atan(Math.SQRT1_2),c=(e.yaw-Math.PI*.25)/(Math.PI*.5),a=Math.abs(c-Math.round(c));if(!(Math.abs(e.pitch-n)<.002&&a<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const h=Math.cos(e.pitch),v=Math.sin(e.pitch),f=Math.cos(e.yaw),_=Math.sin(e.yaw),z=-_,B=f,x=v*f,T=h,M=v*_,g=this.texW/Math.max(1,this.texH),k=e.orthoH*.5,G=k*g,y=Math.SQRT2,C=Math.sqrt(6),R=(e.camX*z+e.camZ*B)*y,P=(e.camX*x+e.camY*T+e.camZ*M)*C,U=G*y,I=k*C,q=Math.floor(R-U)-2,m=Math.ceil(R+U)+2,S=Math.floor(P-I)-2,O=Math.ceil(P+I)+2,J=Math.max(4,m-q),j=Math.max(4,O-S),A=this.texW*this.texH;return{active:J<=2048&&j<=2048&&J*j<A*.9,uCenter:R,vCenter:P,uHalf:U,vHalf:I,c0:q,r0:S,cols:J,rows:j}}writeUniforms(e,t,s,n,c,a,u,h,v){const f=this.tier,_=this.uniformF32,z=this.uniformU32,B=h!==void 0?h:this.fxPreset.mode,x=this.computeTriLattice(e,v);x.active&&this.ensureTriTexSize(x.cols,x.rows),this.lastTriActive=x.active,this.lastTriCols=x.cols,this.lastTriRows=x.rows,_[0]=e.camX,_[1]=e.camY,_[2]=e.camZ,_[3]=e.orthoH,_[4]=e.yaw,_[5]=e.pitch,_[6]=this.texW,_[7]=this.texH,_[8]=t,_[9]=a,_[10]=u,_[11]=B,_[12]=n,_[13]=.65,_[14]=c,_[15]=this.activeLightCount,_[16]=this.cursorX,_[17]=this.cursorZ,_[18]=this.craters.length,_[19]=this.cursorActive?1:0,_[20]=this.todIdx,_[21]=this.weatherIdx,_[22]=this.mapIdx,_[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,z[24]=f.wx,z[25]=f.wy,z[26]=f.wz,z[27]=f.wx>>>3,z[28]=f.wx>>>3,z[29]=f.wy>>>3,z[30]=f.wz>>>3,z[31]=Math.round(Math.max(0,Math.min(1,this.rewindFlash))*1e3),_[32]=x.uCenter,_[33]=x.vCenter,_[34]=x.uHalf,_[35]=x.vHalf,_[36]=x.c0,_[37]=x.r0,_[38]=x.active?x.cols:0,_[39]=x.active?x.rows:0;for(let g=0;g<8;g++){const k=40+g*8,G=this.activeShockwaves[g];G&&G.strength>.01?(_[k+0]=G.cx,_[k+1]=G.cy,_[k+2]=G.cz,_[k+3]=G.maxRad,_[k+4]=G.ageS,_[k+5]=G.speed,_[k+6]=G.colorCode,_[k+7]=G.strength):(_[k+0]=0,_[k+1]=0,_[k+2]=0,_[k+3]=1,_[k+4]=9,_[k+5]=1,_[k+6]=0,_[k+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const T=(g,k,G,y,C)=>{g[0]=G,g[1]=y,g[2]=this.mapIdx,g[3]=B,g[4]=this.pendingBurstX,g[5]=this.pendingBurstZ,g[6]=this.pendingBurstRad,g[7]=C,g[8]=f.wx,g[9]=f.wz,g[10]=t,g[11]=0,this.device.queue.writeBuffer(k,0,g.buffer,0,48)};this.fluidNeedsSeed&&T(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&T(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,s),this.pendingFluidBlastElem),T(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,s)*.25,0);const M=(g,k,G,y)=>{g[0]=t,g[1]=s,g[2]=this.weatherIdx,g[3]=B,g[4]=this.pendingBurstX,g[5]=this.pendingBurstZ,g[6]=this.pendingBurstRad,g[7]=this.craters.length,g[8]=y,g[9]=this.burstRingIdx%120,g[10]=this.pendingBurstSlots,g[11]=0,k[12]=f.wx,k[13]=f.wy,k[14]=f.wz,k[15]=f.wx>>>3,k[16]=f.wx>>>3,k[17]=f.wy>>>3,k[18]=f.wz>>>3,k[19]=0,g[20]=this.pendingBurstDirX,g[21]=this.pendingBurstDirZ,g[22]=this.pendingBurstDirStr,g[23]=this.pendingBurstKind,this.device.queue.writeBuffer(G,0,g.buffer,0,96)};return this.pendingBurstPhase>=0&&M(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),M(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=this.todIdx===0?.2:.3,this.postUniformF32[3]=this.todIdx===2?1.24:1.04,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:x.active,triCols:x.cols,triRows:x.rows}}renderFrame(e,t,s,n,c,a,u,h,v){if(this.fatalTriggered)return;const f=this.tier,_=this.stepTacticalUnits(s);if(this.activeShockwaves.length>0){const m=Math.min(.045,s);for(let S=this.activeShockwaves.length-1;S>=0;S--){const O=this.activeShockwaves[S];O.ageS+=m,O.ageS*O.speed>O.maxRad*1.15&&O.ageS>.12&&this.activeShockwaves.splice(S,1)}}const z=this.fxPreset.mode>0?t:this.battleTimeS,B=_||this.fxPreset.mode>0?s:0,x=h||_||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,_&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const m=this.pendingBolts.findIndex(S=>this.battleTimeS>=S.fireAtS);if(m>=0){const S=this.pendingBolts.splice(m,1)[0];this.pushVisualCrater(S.cx,S.cz,S.radius,this.battleTimeS,2)}}if(x&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&t>=this.nextAmbientBoltS){this.nextAmbientBoltS=t+.48;const m=f.wx/512,S=Math.floor(t*2.1),O=Math.abs(S)%6,J=O*1.0472+S*.53,j=(92+(O*37+S*19)%78)*m,A=Math.max(16,Math.min(f.wx-16,f.wx*.5+Math.cos(J)*j)),W=Math.max(16,Math.min(f.wz-16,f.wz*.5+Math.sin(J)*j));this.pushVisualCrater(A,W,8.5*m,t,2)}const T=this.pendingBurstPhase,M=this.fluidNeedsSeed,g=this.pendingFluidBlast,{triActive:k,triCols:G,triRows:y}=this.writeUniforms(e,z,B,n,c,a,u);T===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,x&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&B>0&&this.fluidActiveFrames--),this.buildAndUploadLights(z),this.buildAndUploadCraters();const{count:C,maxVox:R}=this.buildAndUploadInstances(z),P=this.charVisualF32;P[0]=this.charVisual.density,P[1]=this.charVisual.charScale,P[2]=this.charVisual.smoothness,P[3]=this.charVisual.outline,P[4]=this.charVisual.rimLight,P[5]=this.charVisual.specular,P[6]=this.charVisual.celShade,P[7]=this.charVisual.contactShadow,P[8]=this.charVisual.slashGlow,P[9]=C,P[10]=this.charVisual.useMicroVoxel?1:0,P[11]=t,this.device.queue.writeBuffer(this.charVisualBuf,0,P.buffer,0,48);const U=v&&x&&!this.statsPending;U&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const I=this.device.createCommandEncoder();if(x){if(T>=0){const m=I.beginComputePass();m.setPipeline(this.particlesPipe),m.setBindGroup(0,this.particlesHarvestBindGroup),m.dispatchWorkgroups(512,1,1),m.end()}if(M){const m=I.beginComputePass();m.setPipeline(this.fluidPipe),m.setBindGroup(0,this.fluidSeedBG),m.dispatchWorkgroups(32,32,1),m.end(),this.fluidFlip=1}else if(B>0){if(g){const m=I.beginComputePass();m.setPipeline(this.fluidPipe),m.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),m.dispatchWorkgroups(32,32,1),m.end(),this.fluidFlip^=1}for(let m=0;m<4;m++){const S=I.beginComputePass();S.setPipeline(this.fluidPipe),S.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),S.dispatchWorkgroups(32,32,1),S.end(),this.fluidFlip^=1}}{const m=I.beginComputePass();m.setPipeline(this.fxPipe),m.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),m.dispatchWorkgroups(f.wx>>>3,1,f.wz>>>3),m.end()}if(C>0&&R>0){const m=I.beginComputePass();m.setPipeline(this.stampPipe),m.setBindGroup(0,this.stampBindGroup),m.dispatchWorkgroups(R+127>>>7,C,1),m.end()}{const m=I.beginComputePass();m.setPipeline(this.particlesPipe),m.setBindGroup(0,this.particlesStepBindGroup),m.dispatchWorkgroups(512,1,1),m.end()}U&&I.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(k){const m=I.beginComputePass();m.setPipeline(this.renderPipe),m.setBindGroup(0,this.renderTriBindGroup),m.dispatchWorkgroups(G+7>>>3,y+7>>>3,1),m.end();const S=I.beginComputePass();S.setPipeline(this.triResolvePipe),S.setBindGroup(0,this.triResolveBindGroup),S.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),S.end()}else{const m=I.beginComputePass();m.setPipeline(this.renderPipe),m.setBindGroup(0,this.renderBindGroup),m.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),m.end()}{const m=I.beginComputePass();m.setPipeline(this.charRenderPipe),m.setBindGroup(0,this.charRenderBindGroup),m.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),m.end();const S=I.beginComputePass();S.setPipeline(this.charCompPipe),S.setBindGroup(0,this.charCompBindGroup),S.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),S.end()}{const m=I.beginComputePass();m.setPipeline(this.bloomHPipe),m.setBindGroup(0,this.bloomHBindGroup),m.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),m.end();const S=I.beginComputePass();S.setPipeline(this.bloomVPipe),S.setBindGroup(0,this.bloomVBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const O=I.beginComputePass();O.setPipeline(this.postPipe),O.setBindGroup(0,this.postBindGroup),O.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),O.end()}let q;try{q=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(m){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${m}`):this.reconfigureContext();return}{const m=I.beginRenderPass({colorAttachments:[{view:q,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});m.setPipeline(this.blitPipe),m.setBindGroup(0,this.blitBindGroup),m.draw(3),m.end()}this.device.queue.submit([I.finish()]),U&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const m=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=m[0],this.lastStats.fxVoxels=m[1],this.lastStats.activeBricks=m[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const t=this.tierIdx,s=this.fxPresetIdx;this.fxPresetIdx=0;const n=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let c=0;c<this.availableTiers.length;c++){this.setTier(c);const a=this.tier,u=Math.atan(Math.SQRT1_2),h={camX:a.wx*.5,camY:a.wy>=256?85:50,camZ:a.wz*.5,orthoH:a.wx*.48,yaw:Math.PI*.25,pitch:u};this.addCrater(a.wx*.36,a.wz*.62,24,.9),this.addCrater(a.wx*.66,a.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:v,maxVox:f}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(h,1.4,.016,a.wx*.5,a.wz*.5,a.wx*.25,1,1,!1);{const P=this.device.createCommandEncoder(),U=P.beginComputePass();U.setPipeline(this.fluidPipe),U.setBindGroup(0,this.fluidSeedBG),U.dispatchWorkgroups(32,32,1),U.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const I=P.beginComputePass();if(I.setPipeline(this.fxPipe),I.setBindGroup(0,this.fxBindGroupB),I.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),I.end(),v>0){const m=P.beginComputePass();m.setPipeline(this.stampPipe),m.setBindGroup(0,this.stampBindGroup),m.dispatchWorkgroups(f+127>>>7,v,1),m.end()}const q=P.beginComputePass();if(q.setPipeline(this.particlesPipe),q.setBindGroup(0,this.particlesStepBindGroup),q.dispatchWorkgroups(512,1,1),q.end(),P.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([P.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const m=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=m[0],this.lastStats.fxVoxels=m[1],this.lastStats.activeBricks=m[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const _=async(P,U,I,q=.48)=>{const m={...h,orthoH:a.wx*q};for(let O=0;O<3;O++){const J=this.writeUniforms(m,1+O*.016,.016,a.wx*.5,a.wz*.5,60+O*12,1,1,I),j=this.device.createCommandEncoder();if(P&1){const A=j.beginComputePass();A.setPipeline(this.fluidPipe),A.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),A.dispatchWorkgroups(32,32,1),A.end(),this.fluidFlip^=1;const W=j.beginComputePass();W.setPipeline(this.fxPipe),W.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),W.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),W.end()}if(P&2&&v>0){const A=j.beginComputePass();A.setPipeline(this.stampPipe),A.setBindGroup(0,this.stampBindGroup),A.dispatchWorkgroups(f+127>>>7,v,1),A.end()}if(P&4){const A=j.beginComputePass();A.setPipeline(this.particlesPipe),A.setBindGroup(0,this.particlesStepBindGroup),A.dispatchWorkgroups(512,1,1),A.end()}if(P&8)if(J.triActive){const A=j.beginComputePass();A.setPipeline(this.renderPipe),A.setBindGroup(0,this.renderTriBindGroup),A.dispatchWorkgroups(J.triCols+7>>>3,J.triRows+7>>>3,1),A.end();const W=j.beginComputePass();W.setPipeline(this.triResolvePipe),W.setBindGroup(0,this.triResolveBindGroup),W.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),W.end()}else{const A=j.beginComputePass();A.setPipeline(this.renderPipe),A.setBindGroup(0,this.renderBindGroup),A.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),A.end()}if(P&16){const A=j.beginComputePass();A.setPipeline(this.bloomHPipe),A.setBindGroup(0,this.bloomHBindGroup),A.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),A.end();const W=j.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const D=j.beginComputePass();D.setPipeline(this.postPipe),D.setBindGroup(0,this.postBindGroup),D.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),D.end()}this.device.queue.submit([j.finish()]),await this.device.queue.onSubmittedWorkDone()}const S=[];for(let O=0;O<U;O++){const J=O%30/30,j=this.writeUniforms(m,1+O*.016,.016,a.wx*.5,a.wz*.5,25+J*a.wx*.42,1,1,I),A=performance.now(),W=this.device.createCommandEncoder();if(P&1){const D=W.beginComputePass();D.setPipeline(this.fluidPipe),D.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),D.dispatchWorkgroups(32,32,1),D.end(),this.fluidFlip^=1;const ie=W.beginComputePass();ie.setPipeline(this.fxPipe),ie.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),ie.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),ie.end()}if(P&2&&v>0){const D=W.beginComputePass();D.setPipeline(this.stampPipe),D.setBindGroup(0,this.stampBindGroup),D.dispatchWorkgroups(f+127>>>7,v,1),D.end()}if(P&4){const D=W.beginComputePass();D.setPipeline(this.particlesPipe),D.setBindGroup(0,this.particlesStepBindGroup),D.dispatchWorkgroups(512,1,1),D.end()}if(P&8)if(j.triActive){const D=W.beginComputePass();D.setPipeline(this.renderPipe),D.setBindGroup(0,this.renderTriBindGroup),D.dispatchWorkgroups(j.triCols+7>>>3,j.triRows+7>>>3,1),D.end();const ie=W.beginComputePass();ie.setPipeline(this.triResolvePipe),ie.setBindGroup(0,this.triResolveBindGroup),ie.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ie.end()}else{const D=W.beginComputePass();D.setPipeline(this.renderPipe),D.setBindGroup(0,this.renderBindGroup),D.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),D.end()}if(P&16){const D=W.beginComputePass();D.setPipeline(this.bloomHPipe),D.setBindGroup(0,this.bloomHBindGroup),D.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),D.end();const ie=W.beginComputePass();ie.setPipeline(this.bloomVPipe),ie.setBindGroup(0,this.bloomVBindGroup),ie.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),ie.end();const ve=W.beginComputePass();ve.setPipeline(this.postPipe),ve.setBindGroup(0,this.postBindGroup),ve.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ve.end()}this.device.queue.submit([W.finish()]),await this.device.queue.onSubmittedWorkDone(),S.push(performance.now()-A)}return S.sort((O,J)=>O-J),S[Math.floor(S.length/2)]},z=await _(1,14,!1),B=await _(2,14,!1),x=await _(4,14,!1),T=await _(8,14,!1),M=await _(8,14,!0),g=await _(16,14,!1),k=await _(31,18,!0),G=(this.lastStats.solidVoxels/1e6).toFixed(1),y=(this.lastStats.stampedVoxels/1e6).toFixed(2),C=this.lastTriActive?`Tri=${M.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",R=`${a.wx}×${a.wy}×${a.wz} (${G}M+${y}M, ${a.vramMiB}MiB): FX=${z.toFixed(2)} St=${B.toFixed(2)} Pt=${x.toFixed(2)} RnPx=${T.toFixed(2)} ${C} Bl=${g.toFixed(2)} Full=${k.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,k))} fps)`;n.push(R),console.log("[webgpu-bench]",R),e(n.join(`
`))}return this.setTier(t),this.fxPresetIdx=s,n.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};l(xe,"lastInitError","");let Ct=xe;function Hi(){const r=document.getElementById("loading"),e=document.getElementById("load-title"),t=document.getElementById("load-elapsed"),s=document.getElementById("load-bar-fill"),n=document.getElementById("load-label"),c=document.getElementById("load-pct"),a=document.getElementById("load-detail"),u=[0,1,2,3].map(B=>document.getElementById(`lstep-${B}`)),h=performance.now();let v=4,f=!1;const _=window.setInterval(()=>{f||t&&(t.textContent=`${((performance.now()-h)/1e3).toFixed(1)}s`)},80);function z(B){for(let x=0;x<u.length;x++){const T=u[x];T&&(T.classList.toggle("done",x<B),T.classList.toggle("active",x===B))}}return{setTitle(B){e&&(e.textContent=B)},setProgress(B,x,T,M){f||(v=Math.max(v,Math.min(100,Math.round(B))),s&&(s.style.width=`${v}%`),c&&(c.textContent=`${v}%`),n&&(n.textContent=x),a&&T!==void 0&&(a.textContent=T),t&&(t.textContent=`${((performance.now()-h)/1e3).toFixed(1)}s`),M!==void 0&&z(M))},finish(B){if(f)return;f=!0,window.clearInterval(_);const x=performance.now()-h;s&&(s.style.width="100%"),c&&(c.textContent="100%"),n&&(n.textContent="Ready!"),a&&B&&(a.textContent=`${B} · ${(x/1e3).toFixed(2)}s`),t&&(t.textContent=`${(x/1e3).toFixed(2)}s`),z(4),r.classList.add("fade-out"),window.setTimeout(()=>{r.style.display="none"},230)},fail(B){f=!0,window.clearInterval(_),n&&(n.textContent="Load failed"),a&&(a.textContent=B),r.classList.remove("fade-out"),r.style.display="flex"},getElapsedMs(){return performance.now()-h}}}function ms(r,e){let t=(r-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function hs(r,e,t,s){s.tierParam&&r.setTierById(s.tierParam),s.fxParam&&r.setFxPreset(s.fxParam),s.sandboxParam&&r.setSandboxMode(!0);const n=document.getElementById("hud"),c=document.getElementById("drawer"),a=document.getElementById("camera-dock"),u=document.getElementById("stats"),h=document.getElementById("pill-fps"),v=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),_=document.getElementById("inspect-banner"),z=document.getElementById("inspect-frame"),B=document.getElementById("action-clock"),x=document.getElementById("time-badge"),T=document.getElementById("btn-bullet-time"),M=document.getElementById("btn-gpu-shake"),g=document.getElementById("move-badge"),k=document.getElementById("stam-text"),G=document.getElementById("stam-bar-fill"),y=document.getElementById("round-label"),C=document.getElementById("turn-time-text"),R=document.getElementById("turn-bar-fill"),P=document.getElementById("cast-bar-wrap"),U=document.getElementById("cast-label"),I=document.getElementById("cast-time-text"),q=document.getElementById("cast-bar-fill"),m=[0,1,2].map(i=>document.getElementById(`sand-${i}`)),S=document.getElementById("btn-rewind-sand"),O=document.getElementById("btn-fast-fwd"),J=document.getElementById("party-bar"),j=document.getElementById("combat-bar"),A=document.getElementById("combat-toast"),W=document.getElementById("sk-primary"),D=document.getElementById("sk-primary-name"),ie=document.getElementById("sk-special"),ve=document.getElementById("sk-special-name"),Ie=document.getElementById("sk-guard"),ut=document.getElementById("sk-evade"),N=document.getElementById("sk-evade-name"),_e=[0,1,2,3].map(i=>document.getElementById(`sk-m${i}`)),re=document.getElementById("strategy-briefing"),Ge=document.getElementById("brief-title"),It=document.getElementById("brief-sub"),Ze=document.getElementById("brief-rows"),je=document.getElementById("btn-brief-hide"),Gt=document.getElementById("btn-brief-confirm"),Oi=document.getElementById("timeline-bar"),zr=document.getElementById("tl-status"),ue=document.getElementById("tl-slider"),Di=document.getElementById("tl-markers"),Ni=document.getElementById("btn-tl-play"),Zt=document.getElementById("btn-tl-zoom"),jt=document.getElementById("btn-tl-rewind"),Br=document.getElementById("btn-tl-strat"),$i=document.getElementById("btn-tl-next"),Kt=document.getElementById("tuning-panel"),Vi=document.getElementById("tab-tune-visual"),Xi=document.getElementById("tab-tune-move"),kr=document.getElementById("sec-tune-visual"),Sr=document.getElementById("sec-tune-move"),Jt=document.getElementById("btn-vis-mode"),Mr=document.getElementById("btn-copy-config"),Oe=document.getElementById("btn-tune-rt"),ft=document.getElementById("btn-tune-dummy"),Pr=document.getElementById("btn-tune-reset"),Fr=document.getElementById("btn-tune-exit"),At=document.getElementById("btn-gpu-sandbox-top"),Qt=document.getElementById("btn-gpu-style-top"),Tr=document.getElementById("compass"),Cr=document.getElementById("compass-needle"),Yi=document.getElementById("compass-pitch"),Ir=[0,1,2,3].map(i=>document.getElementById(`c-${i}`)),Gr=["N","E","S","W"],ei=document.getElementById("btn-mode"),ti=document.getElementById("btn-gpu-tier-top"),ii=document.getElementById("btn-gpu-fx-top"),ri=document.getElementById("btn-gpu-tod-top"),Lt=document.getElementById("btn-gpu-tactics-top"),qi=document.getElementById("btn-gpu-bench-top"),si=document.getElementById("btn-gpu-tier"),ai=document.getElementById("btn-gpu-fx"),oi=document.getElementById("btn-gpu-tod"),li=document.getElementById("btn-gpu-weather"),ci=document.getElementById("btn-gpu-map"),Rt=document.getElementById("btn-gpu-tactics"),ni=document.getElementById("btn-gpu-elem"),di=document.getElementById("btn-gpu-turn"),_i=document.getElementById("btn-gpu-clear-craters"),Zi=document.getElementById("btn-crater-quick"),ui=document.getElementById("btn-view-quick"),Ut=document.getElementById("btn-drawer"),ji=document.getElementById("btn-bench"),Ar=document.getElementById("btn-rot-l"),Lr=document.getElementById("btn-rot-r"),Rr=document.getElementById("btn-zoom-in"),Ur=document.getElementById("btn-zoom-out");for(const i of["btn-world","btn-turn","btn-cache","btn-grid","btn-props","btn-knights","btn-lights","btn-weather"]){const o=document.getElementById(i);o&&(o.style.display="none")}let mt=!1,Ae=0,Et=16.7,Ke="hero",Ht=!1,Wt="";const Je=Math.atan(1/Math.SQRT2),b={camX:r.tier.wx*.5,camY:r.tier.wy>=192?Math.round(48*(r.tier.wx/512)):38,camZ:r.tier.wz*.5,orthoH:r.tier.wx*.28,yaw:Math.PI*.25,pitch:Je};let ce=b.orthoH,me=!0,Pe=0,Le=!1,De=!1,Ki=Math.PI*.25,fi=0,mi=Je,Ot=Math.PI*.25,Qe=1,Ji=.36,ht=r.tier.wx*.5,pt=r.tier.wz*.5,be=0,Dt=0,F=!0,Ne=!1,et=!1,hi=b.camX,pi=b.camZ,Nt=b.camX,$t=b.camZ,xi=0,Qi=.4,tt=0,vi=-1,bi=0,gi=0,Fe=!0,ge=0,er=0,tr=0,xt=0,vt=0;function wi(i,o,d=!1,p){const w=r.tier,H=Math.max(0,Math.min(w.wx,i)),Y=Math.max(0,Math.min(w.wz,o)),Q=Math.hypot(H-b.camX,Y-b.camZ);if(Q<1.5){b.camX=H,b.camZ=Y,Ne=!1,et=!1,tt=0;return}Ne=!0,et=d,hi=b.camX,pi=b.camZ,Nt=H,$t=Y,xi=0;const oe=Math.max(.28,Math.min(.54,.26+Q/(w.wx*.42)*.24));Qi=p??oe,tt=Q>w.wx*.13?Math.min(ce*.14,Q*.18):0}function we(i){const o=r.getActiveHeroWorldPos(),d=r.getBloodHud();d&&(vi=d.selectedIdx),o&&wi(o[0],o[1],!0,i)}function $e(){const i=r.tier,o=r.getActiveHeroWorldPos(),d=r.getBloodHud();d&&(vi=d.selectedIdx),Ne=!1,et=!1,tt=0,b.camX=o?o[0]:i.wx*.5,b.camY=i.wy>=192?Math.round(48*(i.wx/512)):38,b.camZ=o?o[1]:i.wz*.5,b.orthoH=i.wx*.28,ce=b.orthoH,ht=i.wx*.5,pt=i.wz*.5,F=!0}function it(i,o){z.classList.toggle("visible",i),_.classList.toggle("visible",i),Yi.classList.toggle("visible",i),o&&(_.textContent=o)}function Re(i,o=.34){Pe=(i%4+4)%4,Ot=Math.PI*.25+Pe*(Math.PI*.5),Ki=b.yaw,fi=ms(Ot,b.yaw),mi=b.pitch,Math.abs(fi)<.002&&Math.abs(b.pitch-Je)<.002?(b.yaw=Ot,b.pitch=Je,Le=!1,De=!1,Qe=1,it(!1)):(Le=!0,De=!0,Qe=0,Ji=o,it(!0,`Snapping GPU iso -> ${Gr[Pe]} (${Pe*90}°)`))}function yi(i){c.classList.toggle("collapsed",!i),Ut.textContent=i?"Controls ▴":"Controls ▾",Ut.classList.toggle("active",i)}function ir(){const i=b.yaw-Math.PI*.25,o=i*180/Math.PI;Cr.style.transform=`rotate(${-o.toFixed(1)}deg)`;const d=(Math.round(i/(Math.PI*.5))%4+4)%4;for(let p=0;p<4;p++)Ir[p].classList.toggle("nearest",p===d);Yi.textContent=`${Math.round(b.pitch*180/Math.PI)}°`}J.innerHTML="";const zi=[];for(const i of We){const o=document.createElement("div");o.className="hero-card";const d=i.isSoloAce?"⚡ SOLO ACE":`👑 ${i.subMax}/${i.subMax}`;o.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${i.idx+1}]</span> ${i.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${i.role}</span><span>${i.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${i.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${i.isSoloAce?" solo":""}">${d}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,o.title=`${i.name} (${i.role}) — ${i.desc}`,o.onclick=()=>{r.selectHero(i.idx)&&(we(),F=!0,E(!0),L())};const p=o.querySelector(".strat-pill");p.onclick=w=>{w.stopPropagation();const H=r.cycleCommanderStrategy(i.idx),Y=Me[H]??Me[0];A.textContent=`📋 ${i.name.toUpperCase()} → ${Y.icon} ${Y.name}`,A.className="visible guard",Xe=performance.now()+1500,F=!0,E(!0)},J.appendChild(o),zi.push(o)}Ze.innerHTML="";const Bi=[];for(const i of We){const o=document.createElement("div");o.className="brief-row";const d=Me.map(p=>`<button class="brief-sbtn" data-strat="${p.code}" title="${p.desc}">${p.icon} ${p.name}</button>`).join("");o.innerHTML=`<div class="brief-row-top"><span>[${i.idx+1}] ${i.name} · ${i.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${d}</div><div class="brief-desc"></div>`,o.querySelectorAll(".brief-sbtn").forEach(p=>{p.onclick=()=>{const w=parseInt(p.dataset.strat||"0",10);r.setCommanderStrategy(i.idx,w),F=!0,E(!0)}}),Ze.appendChild(o),Bi.push(o)}let ye=!1,rr=!1,ne=!1,ki=0,fe=!1,Ue=[],sr=-1,Ve=!0,rt=!1,bt=!1,st="microvoxel";const ee={...br},Z={...yr};function Vt(i){Vi.classList.toggle("active",i==="visual"),Xi.classList.toggle("active",i==="move"),kr.classList.toggle("active",i==="visual"),Sr.classList.toggle("active",i==="move")}Vi.onclick=()=>Vt("visual"),Xi.onclick=()=>Vt("move");function at(){const i=(o,d,p,w)=>{const H=document.getElementById(o),Y=document.getElementById(d);H&&(H.value=String(p)),Y&&(Y.textContent=w)};i("vs-density","vv-density",Z.density,`${Math.round(Z.density)} vox`),i("vs-scale","vv-scale",Z.charScale,`${Z.charScale.toFixed(2)}×`),i("vs-smooth","vv-smooth",Z.smoothness,Z.smoothness.toFixed(2)),i("vs-outline","vv-outline",Z.outline,Z.outline.toFixed(2)),i("vs-rim","vv-rim",Z.rimLight,Z.rimLight.toFixed(2)),i("vs-spec","vv-spec",Z.specular,Z.specular.toFixed(2)),i("vs-cel","vv-cel",Z.celShade,Z.celShade.toFixed(2)),i("vs-shadow","vv-shadow",Z.contactShadow,Z.contactShadow.toFixed(2)),i("vs-slash","vv-slash",Z.slashGlow,Z.slashGlow.toFixed(2)),Jt.textContent=Z.useMicroVoxel?"✨ Micro-Voxel: ON":"🧱 Legacy Stamp",Jt.classList.toggle("active",Z.useMicroVoxel);for(const o of Object.keys(_t)){const d=document.getElementById(`vp-${o}`);d&&d.classList.toggle("active",st===o)}}const Te=(i,o)=>{const d=document.getElementById(i);d&&(d.oninput=()=>{Z[o]=parseFloat(d.value),st="custom",at(),r.setCharVisual(Z)})};Te("vs-density","density"),Te("vs-scale","charScale"),Te("vs-smooth","smoothness"),Te("vs-outline","outline"),Te("vs-rim","rimLight"),Te("vs-spec","specular"),Te("vs-cel","celShade"),Te("vs-shadow","contactShadow"),Te("vs-slash","slashGlow");for(const i of Object.keys(_t)){const o=document.getElementById(`vp-${i}`);o&&(o.onclick=()=>{Object.assign(Z,_t[i].cfg),st=i,at(),r.setCharVisual(Z),F=!0})}Jt.onclick=()=>{Z.useMicroVoxel=!Z.useMicroVoxel,at(),r.setCharVisual(Z),F=!0};function ar(){return JSON.stringify({preset:st,charVisual:{...Z},heroTuning:{...ee}},null,2)}Mr.onclick=async()=>{const i=ar();let o=!1;try{navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&(await navigator.clipboard.writeText(i),o=!0)}catch{}if(!o)try{const d=document.createElement("textarea");d.value=i,d.style.position="fixed",d.style.opacity="0",document.body.appendChild(d),d.select(),o=document.execCommand("copy"),document.body.removeChild(d)}catch{}console.log(`[srpg-config]
`+i),A.textContent=o?"📋 Config copied to clipboard! Paste it in chat to apply as defaults":"📋 Config logged to console (clipboard blocked)",A.className="visible heal",Xe=performance.now()+2400},at(),r.setCharVisual(Z);function Xt(){const i=(o,d,p,w)=>{const H=document.getElementById(o),Y=document.getElementById(d);H&&(H.value=String(p)),Y&&(Y.textContent=w)};i("ts-speed","tv-speed",ee.moveSpeed,`${Math.round(ee.moveSpeed)}`),i("ts-sprint","tv-sprint",ee.sprintMult,`${ee.sprintMult.toFixed(2)}×`),i("ts-jump","tv-jump",ee.jumpForce,`${Math.round(ee.jumpForce)}`),i("ts-grav","tv-grav",ee.gravity,`${Math.round(ee.gravity)}`),i("ts-accel","tv-accel",ee.accelGround,`${Math.round(ee.accelGround)}`),i("ts-dash","tv-dash",ee.dashSpeed,`${Math.round(ee.dashSpeed)}`),i("ts-climb","tv-climb",ee.climbSpeed,`${Math.round(ee.climbSpeed)}`),i("ts-windup","tv-windup",ee.windupScale,`${ee.windupScale.toFixed(2)}×`)}const Ee=(i,o)=>{const d=document.getElementById(i);d&&(d.oninput=()=>{ee[o]=parseFloat(d.value),Xt(),r.setHeroTuning(ee)})};Ee("ts-speed","moveSpeed"),Ee("ts-sprint","sprintMult"),Ee("ts-jump","jumpForce"),Ee("ts-grav","gravity"),Ee("ts-accel","accelGround"),Ee("ts-dash","dashSpeed"),Ee("ts-climb","climbSpeed"),Ee("ts-windup","windupScale"),Xt();function Si(i){ne=!1,fe=!1,ye=!1,rt=!1,Ve=!0,r.setSandboxMode(i),r.setHeroTuning(ee),Oe.textContent="⏱ Real-Time: ON",Oe.classList.add("active"),ft.textContent="🎯 Dummy: OFF",ft.classList.remove("active"),$e(),F=!0,E(!0),L()}At.onclick=()=>{var o;const i=((o=r.getBloodHud())==null?void 0:o.sandboxMode)??!1;Si(!i)},Qt.onclick=()=>{var o;((o=r.getBloodHud())==null?void 0:o.sandboxMode)??!1?(Vt("visual"),Kt.classList.add("visible")):(bt=!bt,bt&&Vt("visual"),E(!0),L())},Fr.onclick=()=>Si(!1),Oe.onclick=()=>{Ve=!Ve,r.setSandboxRealtime(Ve),Oe.textContent=`⏱ ${Ve?"Real-Time: ON":"Bullet-Time: ON"}`,Oe.classList.toggle("active",Ve),E(!0)},T.onclick=()=>{r.toggleBulletTime(),F=!0,E(!0)},ft.onclick=()=>{rt=r.toggleSandboxDummy(),ft.textContent=`🎯 Dummy: ${rt?"ON":"OFF"}`,ft.classList.toggle("active",rt),F=!0},Pr.onclick=()=>{Object.assign(ee,br),Xt(),r.setHeroTuning(ee)};function or(i){if(Ue=i,sr=i.length,ue.min="0",ue.max=String(Math.max(0,i.length-1)),Di.innerHTML="",i.length<=1)return;const o=Math.max(1,i.length-1);for(const d of i){if(d.eventTag===0)continue;const p=document.createElement("span"),w=d.eventTag===3?"magic":d.eventTag===4?"parry":d.eventTag===1||d.eventTag===5?"round":"";p.className=`tl-pip ${w}`,p.style.left=`${d.idx/o*100}%`;const H=d.eventTag===1?"Round Start":d.eventTag===2?"Hero Switch":d.eventTag===3?"Big Magic":d.eventTag===4?"Perfect Parry":"Round End";p.title=`Rewind Point: ${H} (R${d.round} · ${d.elapsedS.toFixed(1)}s)`,p.onclick=()=>{ne=!1,ue.value=String(d.idx),r.scrubTimeline(d.idx),F=!0,E(!0)},Di.appendChild(p)}}je.onclick=()=>{ye=!0,re.classList.remove("visible"),fe||(fe=!0,ce=r.tier.wx*.72,Zt.textContent="🔍 Zoom In")},Gt.onclick=()=>{ne=!1,fe=!1,ye=!1,r.nextTurn(Ae),ce=r.tier.wx*.28,F=!0,E(!0),L()},$i.onclick=()=>Gt.click(),Br.onclick=()=>{ye=!ye,E(!0)},Zt.onclick=()=>{fe=!fe,ce=r.tier.wx*(fe?.72:.28),fe?wi(r.tier.wx*.5,r.tier.wz*.5,!1,.42):we(.38),Zt.textContent=fe?"🔍 Zoom In":"🔍 Zoom Out"},Ni.onclick=()=>{Ue.length<=1||(ne=!ne,ne&&(ye=!0,(parseInt(ue.value,10)||0)>=Ue.length-1&&(ue.value="0",r.scrubTimeline(0))),E(!0))},ue.oninput=()=>{ne=!1,ye=!0;const i=parseInt(ue.value,10)||0;r.scrubTimeline(i),F=!0,E(!0)},jt.onclick=()=>{const i=parseInt(ue.value,10)||0;r.rewindToTimeline(i)&&(ne=!1,fe=!1,ye=!1,ce=r.tier.wx*.28,we(.45),F=!0,E(!0),L())};let lr=0,Xe=0,Mi=!1,Pi=256,Fi=256,Ti=!1,ot=!1;function cr(){const i=r.getBloodHud();return!i||i.activeSide!==0?!1:i.activeCastRemMs>0&&(i.activeCastKind===3||i.activeCastKind===6)}function Yt(){const i=r.tier.wx/512,o=r.getBloodUnits(),d=r.getBloodHud(),p=d?o[d.selectedIdx]:o[0];return p&&p.role===0?[(p.posX+Math.cos(p.facingAngle)*24)*i,(p.posZ+Math.sin(p.facingAngle)*24)*i]:Ci()}function Ci(){const i=r.tier.wx/512,o=r.getBloodUnits(),d=r.getBloodHud();if(Ti)return[Pi,Fi];const p=d?o[d.selectedIdx]:o[0];let w=1/0,H=256*i,Y=196*i;for(const Q of o){if(!Q.alive||Q.team!==1)continue;const oe=p?Q.posX-p.posX:0,ze=p?Q.posZ-p.posZ:0,Be=oe*oe+ze*ze;Be<w&&(w=Be,H=Q.posX*i,Y=Q.posZ*i)}return[H,Y]}function Er(i){const o=Yr[i];o&&(A.textContent=o.text,A.className=`visible ${o.cls}`,Xe=performance.now()+1650)}let nr=0;function E(i=!1){const o=performance.now();if(Xe>0&&o>=Xe&&(A.classList.remove("visible"),Xe=0),!i&&o-nr<50)return;nr=o;const d=r.getBloodHud();if(!d)return;d.combatEventSeq>lr&&(lr=d.combatEventSeq,d.lastCombatEvent>0&&Er(d.lastCombatEvent));const p=d.sandboxMode,w=!p&&d.activeSide===2;if(w&&!rr){ye=!1,ne=!1;const $=r.readTimelineMeta();or($),$.length>0&&(ue.value=String($.length-1))}rr=w,Kt.classList.toggle("visible",p||bt&&!w),J.style.display=p||w?"none":"flex",j.style.display=w?"none":"flex",Oi.classList.toggle("visible",w);const H=document.getElementById("sands-wrap");H&&(H.style.display=p?"none":"flex");const Y=d.timeLeftMs/1e3,Q=Math.max(.1,d.timeMaxMs/1e3);if(y.textContent=p?"🧪 SANDBOX LAB · 1 KNIGHT":w?`🎞️ ROUND ${d.round} REVIEW · ${d.aliveHeroes}v${d.aliveEnemies}`:`⚔️ ROUND ${d.round} · ${d.aliveHeroes}v${d.aliveEnemies}`,C.textContent=p?"FREE ROAM":`${Y.toFixed(1)}s / ${Q.toFixed(0)}s`,R.style.width=p?"100%":`${Math.max(0,Math.min(100,Y/Q*100)).toFixed(1)}%`,R.classList.remove("enemy"),re.classList.toggle("visible",w&&!ye),w){d.timelineLen!==sr&&or(r.readTimelineMeta()),Ge.textContent=`📋 END OF ROUND ${d.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,It.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${d.round+1}`,Gt.textContent=`▶ Begin Round ${d.round+1} (20s) [Enter]`,Gt.classList.remove("enemy-next"),$i.textContent=`▶ Start Round ${d.round+1} [Enter]`,Ni.textContent=ne?"⏸ Pause":"▶ Replay",jt.disabled=d.sandCharges<=0||Ue.length===0,jt.textContent=`⏳ Rewind Here (${d.sandCharges}/${d.sandMax})`;const $=Math.max(0,Math.min(Ue.length-1,parseInt(ue.value,10)||0)),K=Ue[$],V=(K==null?void 0:K.eventTag)===3?" · 🔮 Big Magic":(K==null?void 0:K.eventTag)===4?" · ⚡ Parry":(K==null?void 0:K.eventTag)===2?" · 🔄 Switch":"";zr.textContent=K?`🎞️ TIMELINE · R${K.round} (${K.elapsedS.toFixed(1)}s / 20.0s)${V}`:`🎞️ TIMELINE · R${d.round}`}O.style.display="none";const oe=qr[d.activeMoveState]??"IDLE",ze=d.activeGuardState===3?"⚡ PARRY!":d.activeGuardState===2?"✨ PARRY RDY":oe;g.textContent=w?"🎞️ REVIEW BREAK":`${ze} · Y${d.activeAltY}`,g.className=w?"guard":d.activeMoveState===11?"fly":d.activeMoveState===10||d.activeMoveState===4?"climb":d.activeMoveState===8||d.activeGuardState>=1&&d.activeGuardState<=3?"guard":d.activeMoveState===9||d.activeGuardState===4?"evade":d.activeMoveState===5?"fly":d.activeMoveState===2||d.activeMoveState===7?"sprint":d.activeMoveState===6?"crawl":"";const Be=We[d.selectedIdx]??We[0];D.textContent=`⚔️ ${Be.primaryName}`,ve.textContent=`💥 ${Be.specialName}`,N.textContent=`💨 ${Be.evadeName}`,Ie.classList.toggle("guard-on",!w&&(d.activeGuardState===1||d.activeGuardState===2||d.activeGuardState===3)),ut.classList.toggle("evade-on",!w&&(d.activeMoveState===9||d.activeGuardState===4));const ke=d.activeTurnStamMs/1e3,Ye=Math.max(.1,d.activeTurnStamMaxMs/1e3),le=p?100:Math.max(0,Math.min(100,ke/Ye*100));k.textContent=p?"∞ UNLIMITED":`${ke.toFixed(1)}s / ${Ye.toFixed(1)}s`,G.style.width=`${le.toFixed(1)}%`;const he=!w&&d.activeCastRemMs>0&&d.activeCastTotalMs>0,qt=he&&(d.activeCastKind===3||d.activeCastKind===6);e.style.cursor=qt?"crosshair":"",T.style.display=w?"none":"inline-block",T.classList.toggle("active",d.bulletTime),T.textContent=d.bulletTime?"⏳ BULLET-TIME: ON [T]":"⏳ Bullet-Time [T]",p&&(Ve=!d.bulletTime,Oe.textContent=d.bulletTime?"⏳ Bullet-Time: ON":"⏱ Real-Time: ON",Oe.classList.toggle("active",!d.bulletTime));const Li=!p&&!w&&d.activeTurnStamMs<=0;if(w)x.textContent=ne?`▶ REPLAYING ROUND ${d.round}`:`📋 ROUND ${d.round} REVIEW & STRATEGY`,x.className=ne?"flowing":"casting",P.style.display="none";else if(he){const $=d.activeCastRemMs/1e3,K=Math.max(0,Math.min(100,(1-d.activeCastRemMs/d.activeCastTotalMs)*100)),V=qt?"CASTING MAGIC · DRAG TARGET":d.activeRole===1?"DRAWING BOW":"SLASHING";x.textContent=`${d.bulletTime?"⏳":"⚡"} ${V} (${$.toFixed(1)}s)`,x.className="casting",P.style.display="flex",U.textContent=V,I.textContent=`${$.toFixed(1)}s`,q.style.width=`${K.toFixed(1)}%`}else if(Li)x.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",x.className="tired",P.style.display="none";else if(d.bulletTime){const $=d.activeEnemyCasts>0||d.activeProjectiles>0?` · ${d.activeEnemyCasts} Casts / ${d.activeProjectiles} Bolts`:"";x.textContent=d.timeFlowing?"⏳ BULLET-TIME · 0.24× SLOW-MO":`⏳ BULLET-TIME · FROZEN${$}`,x.className="bullet",P.style.display="none"}else x.textContent=p?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · REAL-TIME",x.className="flowing",P.style.display="none";for(let $=0;$<3;$++)m[$].classList.toggle("spent",$>=d.sandCharges);S.disabled=p||d.sandCharges<=0||d.checkpointCount<=0,S.textContent=`⏳ Rewind (${d.sandCharges}/${d.sandMax}) [U]`;const zt=r.getBloodUnits();for(let $=0;$<zi.length;$++){const K=zi[$],V=zt[$];if(!V)continue;const Bt=!w&&$===d.selectedIdx&&V.alive,X=!p&&!w&&V.alive&&V.turnStamLeft<=.01;K.classList.toggle("active",Bt),K.classList.toggle("tired",X),K.classList.toggle("dead",!V.alive);const te=K.querySelector(".hero-tag");te&&(V.alive?Bt&&X?(te.textContent="⚡ TIRED",te.className="hero-tag tired"):Bt?(te.textContent="🎮 YOU",te.className="hero-tag you"):X?(te.textContent="🤖 CPU·0s",te.className="hero-tag tired"):(te.textContent="🤖 CPU",te.className="hero-tag cpu"):(te.textContent="KO",te.className="hero-tag"));const Ce=V.maxHp>0?Math.max(0,Math.min(100,(V.chp+V.mhp)/V.maxHp*100)):0,pe=K.querySelector(".hero-hp-fill");pe&&(pe.style.width=`${Ce.toFixed(0)}%`);const qe=V.turnStamMax>.01?Math.max(0,Math.min(100,V.turnStamLeft/V.turnStamMax*100)):0,Se=K.querySelector(".hero-tstam-fill");Se&&(Se.style.width=`${qe.toFixed(0)}%`);const kt=K.querySelector(".hero-tstam-val");kt&&(kt.textContent=`${Math.max(0,V.turnStamLeft).toFixed(1)}s / ${V.turnStamMax.toFixed(1)}s`);const St=K.querySelector(".hero-cast-fill");if(St){const ae=V.castTotal>.01&&V.castRem>0?(1-V.castRem/V.castTotal)*100:0;St.style.width=`${ae.toFixed(0)}%`}const He=We[$],Mt=K.querySelector(".hero-squad-badge");if(Mt&&He)if(He.isSoloAce)Mt.textContent="⚡ SOLO ACE";else{let ae=0;for(const nt of zt)nt.isSubunit&&nt.commanderIdx===$&&nt.alive&&ae++;Mt.textContent=`👑 ${ae}/${He.subMax} Squad`}const ct=K.querySelector(".strat-pill");if(ct){const ae=Me[V.strategy]??Me[0];ct.textContent=`${ae.icon} ${ae.name}`,ct.className=`strat-pill ${ae.cls}`}if(w&&Bi[$]&&He){const ae=Bi[$];ae.classList.toggle("dead",!V.alive);let nt=0;for(const dt of zt)dt.isSubunit&&dt.commanderIdx===$&&dt.alive&&nt++;const Wr=He.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${nt}/${He.subMax} CPU Sub-Units`,fr=ae.querySelector(".brief-meta");fr&&(fr.textContent=`HP ${V.chp+V.mhp}/${V.maxHp} · ${Wr}`);const Ri=Me[V.strategy]??Me[0],mr=ae.querySelector(".brief-desc");mr&&(mr.textContent=`${Ri.icon} ${Ri.name}: ${Ri.desc}`),ae.querySelectorAll(".brief-sbtn").forEach(dt=>{dt.classList.toggle("selected",parseInt(dt.dataset.strat||"0",10)===V.strategy)})}}}W.onclick=()=>{const[i,o]=Yt();r.startHeroAction(i,o,!1,-1),F=!0,E(!0)},ie.onclick=()=>{const[i,o]=Yt();r.startHeroAction(i,o,!0,-1),F=!0,E(!0)},Ie.onpointerdown=()=>{Mi=!0,r.queueMoveEdge(xr),F=!0,E(!0)};const Ii=()=>{Mi=!1};Ie.onpointerup=Ii,Ie.onpointerleave=Ii,Ie.onpointercancel=Ii,ut.onclick=()=>{r.queueMoveEdge(vr),F=!0,E(!0)};for(let i=0;i<4;i++)_e[i].onclick=()=>{const[o,d]=Ci();r.castHeroMagic(i,o,d),F=!0,E(!0)};S.onclick=()=>{r.rewindSand()&&(we(.45),F=!0,E(!0),L())};function L(){v.textContent="Scene: Mega-Map",f.textContent="⚡ GPU-COMPUTE",f.classList.add("gpu-accent"),ei.textContent="Mode: ⚡ GPU-COMPUTE",ei.classList.add("active","gpu-accent");for(const H of[ti,ii,ri,Lt,At,Qt,qi,si,ai,oi,li,ci,Rt,M,ni,di,_i])H.style.display="inline-block";const i=r.tier,o=r.lastStats.solidVoxels>0?`${(r.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(i.wx*i.wy*i.wz*.2/1e6)}M`;ti.textContent=`${i.wx}×${i.wy}×${i.wz} (${o} Vox)`,si.textContent=`Volume: ${i.label}`,ii.textContent=`FX: ${r.fxPreset.label.split(" ")[0]}`,ai.textContent=`FX: ${r.fxPreset.label}`,ri.textContent=`Time: ${r.todLabel}`,oi.textContent=`Time: ${r.todLabel}`,li.textContent=`Weather: ${r.weatherLabel}`,ci.textContent=`Map: ${r.mapLabel}`,Lt.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Lt.classList.toggle("active",r.isTacticalOn),Rt.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Rt.classList.toggle("active",r.isTacticalOn),M.textContent=`Cam Shake: ${Fe?"ON":"OFF"}`,M.classList.toggle("active",Fe),ni.textContent=`Element: ${r.elementPreset.label}`;const d=r.getBloodHud(),p=(d==null?void 0:d.sandboxMode)??!1;At.textContent=p?"⚔️ Battle Mode":"🧪 Sandbox Lab",At.classList.toggle("active",p),Qt.classList.toggle("active",bt||p),di.textContent=d?d.activeSide===2?`Start Round ${d.round+1}`:`End Round ${d.round}`:"End Round",_i.textContent=`Reset Battle (${r.lastStats.craterCount})`,Zi.textContent="Dash Strike! [X]",ji.textContent="Run GPU Ceiling Bench";const w=Ke==="mega"?"Full Vista":Ke==="wide"?"Citadel":"Close-Up";ui.textContent=`View: ${w}`,ui.classList.toggle("active",Ke!=="hero")}function Hr(i){Ke=i;const o=r.tier;i==="hero"?we(.38):wi(o.wx*.5,o.wz*.5,!1,.42),ce=i==="hero"?o.wx*.24:i==="wide"?o.wx*.48:o.wx*.92,L()}function lt(i){const o=r.tier.wx*1.15;ce=Math.max(48,Math.min(o,ce*i)),Ke=ce>r.tier.wx*.68?"mega":ce>r.tier.wx*.34?"wide":"hero",L()}function Gi(){const[i,o]=Yt();r.startHeroAction(i,o,!0,-1),F=!0,E(!0)}async function Ai(){if(!Ht){Ht=!0,u.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Wt=await r.runCeilingBench(i=>{Wt=i,u.textContent=`Running WebGPU Compute Ceiling Bench…
${i}`})}finally{Ht=!1,$e(),L()}}}function gt(i){mt||(mt=!0,e.style.display="none",B.style.display="none",J.style.display="none",j.style.display="none",Oi.classList.remove("visible"),Kt.classList.remove("visible"),re.classList.remove("visible"),s.onSwitchToWebGL(i))}r.onFatalError=i=>gt(i),v.onclick=()=>{window.location.search="?scene=courtyard"},f.onclick=()=>gt(),ei.onclick=()=>gt(),ti.onclick=()=>{r.cycleTier(),$e(),L()},si.onclick=()=>{r.cycleTier(),$e(),L()},ii.onclick=()=>{r.cycleFxPreset(),be=0,L()},ai.onclick=()=>{r.cycleFxPreset(),be=0,L()},ri.onclick=()=>{r.cycleTod(),L()},oi.onclick=()=>{r.cycleTod(),L()},li.onclick=()=>{r.cycleWeather(),F=!0,L()},ci.onclick=()=>{r.cycleMap(),F=!0,L()},Lt.onclick=()=>{r.toggleTactics(),L()},Rt.onclick=()=>{r.toggleTactics(),L()},M.onclick=()=>{Fe=!Fe,Fe||(ge=0,vt=0),L()},ni.onclick=()=>{r.cycleElement(),L()},di.onclick=()=>{r.nextTurn(Ae),F=!0,E(!0),L()},_i.onclick=()=>{r.clearCraters(),F=!0,E(!0),L()},qi.onclick=()=>{yi(!0),Ai()},ji.onclick=()=>{yi(!0),Ai()},Ut.onclick=()=>yi(c.classList.contains("collapsed")),Ar.onclick=()=>{me?Re(Pe-1,.34):b.yaw-=Math.PI*.25},Lr.onclick=()=>{me?Re(Pe+1,.34):b.yaw+=Math.PI*.25},Tr.onclick=()=>{me?Re(Pe+1,.34):b.yaw+=Math.PI*.25},Rr.onclick=()=>lt(.76),Ur.onclick=()=>lt(1.3),Zi.onclick=Gi,ui.onclick=()=>{const i=["hero","wide","mega"];Hr(i[(i.indexOf(Ke)+1)%i.length])};const se=new Set;window.addEventListener("blur",()=>se.clear()),window.addEventListener("keyup",i=>se.delete(i.key.toLowerCase())),window.addEventListener("keydown",i=>{var d;if(mt)return;const o=i.key.toLowerCase();if(se.add(o),!i.repeat)if(o==="m")gt();else if(o==="h")Ut.click();else if(o==="t")r.toggleBulletTime(),F=!0,E(!0);else if(o==="f8")r.cycleTier(),$e(),L();else if(o==="q")me?Re(Pe-1,.34):b.yaw-=Math.PI*.25;else if(o==="e")me?Re(Pe+1,.34):b.yaw+=Math.PI*.25;else if(o==="i"){if(me=!me,me){const p=(Math.round((b.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Re(p,.34)}else Le=!1,De=!1,it(!1);L()}else if(o==="c"||o==="control")r.queueMoveEdge(Qr);else if(o==="b")r.cycleMap(),F=!0,L();else if(o==="n")r.cycleTod(),L();else if(o==="k")r.cycleElement(),L();else if(o==="enter")r.nextTurn(Ae),F=!0,E(!0),L();else if(o==="u"||o==="r")r.rewindSand()&&(we(.45),F=!0,E(!0),L());else if(o==="tab")i.preventDefault(),r.cycleHero(i.shiftKey?-1:1),we(),F=!0,E(!0),L();else if(o==="x")Gi();else if(o>="1"&&o<="3"){const p=parseInt(o,10)-1;r.selectHero(p)&&(we(),F=!0,E(!0),L())}else if(o>="4"&&o<="7"){const p=parseInt(o,10)-4,[w,H]=Ci();r.castHeroMagic(p,w,H)&&(F=!0,E(!0))}else if(o==="z"||o==="alt")i.preventDefault(),r.queueMoveEdge(vr),F=!0,E(!0);else if(o==="j"){const[p,w]=Yt();r.startHeroAction(p,w,!1,-1),F=!0,E(!0)}else if(o==="v")r.queueMoveEdge(es),F=!0,E(!0);else if(o===" ")i.preventDefault(),r.queueMoveEdge(Kr),F=!0,E(!0);else if(o==="f")r.queueMoveEdge(xr),F=!0,E(!0);else if(o==="o")r.cycleFxPreset(),be=0,L();else if(o==="g"){const p=r.getBloodHud(),w=p?p.selectedIdx:0,H=r.cycleCommanderStrategy(w),Y=Me[H]??Me[0],Q=((d=We[w])==null?void 0:d.name)??"Commander";A.textContent=`📋 ${Q.toUpperCase()} → ${Y.icon} ${Y.name}`,A.className="visible guard",Xe=performance.now()+1500,F=!0,E(!0)}else o==="+"||o==="="?lt(.8):(o==="-"||o==="_")&&lt(1.25)});const de=new Map;let wt=0,yt=!1;e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("dblclick",()=>Gi()),e.addEventListener("pointerdown",i=>{if(de.set(i.pointerId,{x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,btn:i.button}),e.setPointerCapture(i.pointerId),de.size>=2)yt=!0,ot=!1;else if(i.button===0&&cr()){ot=!0;const o=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[p,w]=r.screenToGround(b,o,d,34);Pi=p,Fi=w,r.updateCastTarget(p,w),F=!0;return}e.classList.add("dragging"),De&&(De=!1,it(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{Ti=!1,r.setCursor(0,0,!1)}),e.addEventListener("pointermove",i=>{const o=i.clientX/Math.max(1,window.innerWidth)*2-1,d=1-i.clientY/Math.max(1,window.innerHeight)*2,[p,w]=r.screenToGround(b,o,d,34);if(Pi=p,Fi=w,Ti=!0,r.setCursor(0,0,!1),ot){cr()?(r.updateCastTarget(p,w),F=!0):ot=!1;return}const H=de.get(i.pointerId);if(!H)return;const Y=i.clientX-H.x,Q=i.clientY-H.y;if(H.x=i.clientX,H.y=i.clientY,de.size===1&&!yt){const oe=Math.hypot(i.clientX-H.startX,i.clientY-H.startY);if(H.btn===2||i.shiftKey){Ne=!1,et=!1,tt=0;const Be=-Math.sin(b.yaw),ke=Math.cos(b.yaw),Ye=Math.cos(b.yaw),le=Math.sin(b.yaw),he=b.orthoH*.0014;b.camX=Math.max(0,Math.min(r.tier.wx,b.camX-Y*Be*he+Q*Ye*he)),b.camZ=Math.max(0,Math.min(r.tier.wz,b.camZ-Y*ke*he+Q*le*he))}else me&&oe>4&&!Le&&(Le=!0,it(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),b.yaw=(b.yaw+Y*.0065+Math.PI*2)%(Math.PI*2),b.pitch=Math.max(.18,Math.min(1.42,b.pitch+Q*.0055))}else if(de.size===2){const oe=Array.from(de.values()),ze=Math.hypot(oe[0].x-oe[1].x,oe[0].y-oe[1].y);wt>0&&lt(wt/Math.max(10,ze)),wt=ze}});const dr=i=>{var d;if(ot){ot=!1,de.delete(i.pointerId),de.size<2&&(wt=0),de.size===0&&(e.classList.remove("dragging"),yt=!1);return}const o=de.get(i.pointerId);if(i.type==="pointerup"&&o&&o.btn===0&&!yt&&de.size===1&&Math.hypot(i.clientX-o.startX,i.clientY-o.startY)<=5){const p=i.clientX/Math.max(1,window.innerWidth)*2-1,w=1-i.clientY/Math.max(1,window.innerHeight)*2,[H,Y]=r.screenToGround(b,p,w,34);if(i.shiftKey)r.addCrater(H,Y,22*(r.tier.wx/512),Ae),ht=H,pt=Y,be=0,F=!0,L();else{const Q=((d=r.getBloodHud())==null?void 0:d.activeRole)===2?r.elementPreset.code:-1;r.startHeroAction(H,Y,!1,Q),F=!0,E(!0)}}else if(i.type==="pointerup"&&o&&o.btn===2&&Math.hypot(i.clientX-o.startX,i.clientY-o.startY)<=5){const p=i.clientX/Math.max(1,window.innerWidth)*2-1,w=1-i.clientY/Math.max(1,window.innerHeight)*2,[H,Y]=r.screenToGround(b,p,w,34);r.startHeroAction(H,Y,!0,-1),F=!0,E(!0)}if(de.delete(i.pointerId),de.size<2&&(wt=0),de.size===0&&(e.classList.remove("dragging"),yt=!1,Le&&me)){const p=(Math.round((b.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Re(p,.34)}};e.addEventListener("pointerup",dr),e.addEventListener("pointercancel",dr),e.addEventListener("wheel",i=>{i.preventDefault(),lt(Math.exp(Math.max(-120,Math.min(120,i.deltaY))*.0012))},{passive:!1}),window.addEventListener("resize",()=>{mt||r.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>"gpu",hasWebGpu:()=>!0,getLoadMs:()=>Math.round(t.getElapsedMs()),getGpuStats:()=>r.lastStats,getGpuTiers:()=>r.availableTiers,setMode:i=>(i==="gpu"||gt(),!0),setTier:i=>{const o=r.setTierById(i);return o&&($e(),L()),o},setFx:i=>{r.setFxPreset(i),be=1.2,F=!0,L()},addCrater:(i,o,d)=>{const p=i??b.camX,w=o??b.camZ;r.addCrater(p,w,d??22*(r.tier.wx/512),Ae),ht=p,pt=w,be=0,F=!0,L()},clearCraters:()=>{r.clearCraters(),F=!0,E(!0),L()},setTod:i=>{r.setTod(i),L()},setWeather:i=>{r.setWeather(i),F=!0,L()},setMap:i=>{r.setMap(i),F=!0,L()},setTactics:i=>{r.setTactics(i),L()},setElement:i=>{r.setElementCode(i),L()},nextTurn:()=>{const i=r.nextTurn(Ae);return F=!0,L(),i},undo:()=>{const i=r.undo();return i&&(F=!0,L()),i},hasBloodWasm:()=>r.hasBloodWasm,getBloodHud:()=>r.getBloodHud(),getBloodUnits:()=>r.getBloodUnits(),selectHero:i=>{const o=r.selectHero(i);return o&&we(),o},getCameraState:()=>({x:b.camX,z:b.camZ,orthoH:b.orthoH,panning:Ne}),setBulletTime:i=>{const o=r.setBulletTime(i);return F=!0,E(!0),o},toggleBulletTime:()=>{const i=r.toggleBulletTime();return F=!0,E(!0),i},setCameraShake:i=>{Fe=i,i||(ge=0,vt=0),L()},getCameraShakeState:()=>({enabled:Fe,trauma:ge,lastMag:vt}),setStrategy:(i,o)=>r.setCommanderStrategy(i,o),setMoveInput:(i,o,d=0,p=0)=>r.setMoveInput(i,o,d,p),queueMoveEdge:i=>r.queueMoveEdge(i),startAction:(i,o,d=!1,p=-1)=>r.startHeroAction(i,o,d,p),castMagic:(i,o,d)=>r.castHeroMagic(i,o,d),updateCastTarget:(i,o)=>r.updateCastTarget(i,o),getMagicTargetWorld:()=>r.getActiveMagicTargetWorld(),rewindSand:()=>r.rewindSand(),setSandboxMode:i=>Si(i),toggleDummy:()=>(rt=r.toggleSandboxDummy(),rt),setCharVisual:i=>(Object.assign(Z,i),st="custom",at(),r.setCharVisual(Z),F=!0,r.getCharVisual()),applyCharPreset:i=>{const o=_t[i];return o&&(Object.assign(Z,o.cfg),st=i,at(),r.setCharVisual(Z),F=!0),r.getCharVisual()},getCharVisual:()=>r.getCharVisual(),exportConfigJson:()=>ar(),setTuning:i=>{Object.assign(ee,i),Xt(),r.setHeroTuning(ee)},getTimelineMeta:()=>r.readTimelineMeta(),scrubTimeline:i=>{const o=r.scrubTimeline(i);return o>=0&&(ue.value=String(o),E(!0)),o},rewindToTimeline:i=>r.rewindToTimeline(i),setFastForward:i=>{r.setEnemyFastForward(i),E(!0)},moveUnit:(i,o)=>r.commandMoveToWorld(i,o),setTriGrid:i=>r.setTriGridEnabled(i),setTriGridLines:i=>r.setTriGridLines(i),setIsoSnap:i=>{if(me=i,i){const o=(Math.round((b.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Re(o,.01)}},setGpuOrthoH:i=>{b.orthoH=i,ce=i},getTriInfo:()=>r.triRenderInfo,runBench:()=>Ai()},e.style.display="block",B.style.display="flex",J.style.display=s.sandboxParam?"none":"flex",j.style.display="flex",$e(),L(),E(!0),ir(),t.setProgress(96,"Rendering first voxel frame…",`${r.tier.wx}×${r.tier.wy}×${r.tier.wz} WebGPU HDR`,3),r.renderFrame(b,0,.016,ht,pt,15,1,!0,!0),Dt=1,F=!1,n.style.display="flex",a.style.display="flex",t.finish(`${r.tier.wx}×${r.tier.wy}×${r.tier.wz} WebGPU + Blood WASM`);let _r=performance.now();function ur(i){if(mt||(requestAnimationFrame(ur),Ht))return;const o=Math.min(.1,(i-_r)/1e3);_r=i,Et=Et*.9+o*1e3*.1;const d=(se.has("d")||se.has("arrowright")?1:0)-(se.has("a")||se.has("arrowleft")?1:0),p=(se.has("s")||se.has("arrowdown")?1:0)-(se.has("w")||se.has("arrowup")?1:0),w=r.tier,H=(se.has("shift")?Zr:0)|(se.has(" ")?jr:0)|(se.has("c")||se.has("control")?Jr:0)|(se.has("f")||Mi?ts:0);if(d!==0||p!==0){const X=-Math.sin(b.yaw),te=Math.cos(b.yaw),Ce=Math.cos(b.yaw),pe=Math.sin(b.yaw);r.setMoveInput(d*X-p*Ce,d*te-p*pe,H,0)}else r.setMoveInput(0,0,H,0);if(De){Qe=Math.min(1,Qe+o/Math.max(.05,Ji));const X=1-Math.pow(1-Qe,3);b.yaw=(Ki+fi*X+Math.PI*2)%(Math.PI*2),b.pitch=mi+(Je-mi)*X,Qe>=1&&(b.yaw=Ot,b.pitch=Je,De=!1,Le=!1,it(!1))}{Ae+=o,be+=o;const X=4.2*(w.wx/512);be>X&&(be=0)}const Y=r.drainCameraImpulses();if(Fe&&Y.length>0)for(const X of Y)ge=Math.min(1,ge+X.trauma),Math.hypot(X.dirX,X.dirZ)>.05&&(er=X.dirX,tr=X.dirZ),xt=0;let Q=b;if(Fe&&ge>.005){xt+=o;const X=ge*ge*7.5*(w.wx/512);vt=X;const te=Math.cos(xt*38)*.65,Ce=Math.sin(xt*71.3+1.1)*.35,pe=Math.cos(xt*63.7+2.4)*.35,qe=(er*te+Ce)*X,Se=(tr*te+pe)*X;Q={...b,camX:b.camX+qe,camZ:b.camZ+Se},ge=Math.max(0,ge-o*2.9)}else vt=0;const oe=15+be*78,ze=F||r.fxPreset.mode>0||r.weatherLabel!=="OFF";F=!1;const Be=Dt%30===0;if(r.renderFrame(Q,Ae,o,ht,pt,oe,1,ze,Be),ne&&Ue.length>1&&(ki+=o,ki>=.22)){ki-=.22;const X=(parseInt(ue.value,10)||0)+1;X>=Ue.length?ne=!1:(ue.value=String(X),r.scrubTimeline(X),F=!0)}const ke=r.getBloodHud();if(ke&&ke.activeSide===0&&!fe&&ke.selectedIdx!==vi&&we(),Ne){if(et&&!fe){const Se=r.getActiveHeroWorldPos();Se&&(Nt=Se[0],$t=Se[1])}xi+=o;const X=Math.min(1,xi/Math.max(.05,Qi)),te=X*X*(3-2*X),Ce=1-Math.pow(1-X,3.6),pe=.25*te+.75*Ce;b.camX=hi+(Nt-hi)*pe,b.camZ=pi+($t-pi)*pe;const qe=ce+Math.sin(X*Math.PI)*tt;b.orthoH+=(qe-b.orthoH)*(1-Math.exp(-16*o)),X>=1&&(b.camX=Nt,b.camZ=$t,Ne=!1,et=!1,tt=0)}else if(b.orthoH+=(ce-b.orthoH)*(1-Math.exp(-14*o)),r.isTimeFlowing&&!fe&&(!ke||ke.activeSide===0)){const X=r.getActiveHeroWorldPos();if(X){const te=d!==0||p!==0,Ce=-Math.sin(b.yaw),pe=Math.cos(b.yaw),qe=Math.cos(b.yaw),Se=Math.sin(b.yaw),kt=10.5*(w.wx/512),St=te?Math.hypot(d,p):1,He=te?(d*Ce-p*qe)/St*kt:0,Mt=te?(d*pe-p*Se)/St*kt:0,ct=1-Math.exp(-(te?4.5:3.2)*o);bi+=(He-bi)*ct,gi+=(Mt-gi)*ct;const ae=1-Math.exp(-7.5*o);b.camX+=(X[0]+bi-b.camX)*ae,b.camZ+=(X[1]+gi-b.camZ)*ae}}Dt++,ir(),E();const Ye=Math.round(1e3/Math.max(.1,Et));h.textContent=`${Ye} FPS`;const le=r.lastStats,he=r.getResolution(),qt=le.solidVoxels>0?`${(le.solidVoxels/1e6).toFixed(2)}M`:`${(le.totalCells*.2/1e6).toFixed(1)}M`,Li=le.stampedVoxels>0?`${(le.stampedVoxels/1e6).toFixed(2)}M`:"—",zt=le.fxVoxels>0?`${(le.fxVoxels/1e3).toFixed(0)}k`:"—";Dt%30===1&&L();const $=r.getBloodHud(),K=$?`🩸 SIMULTANEOUS ACTION-TIME BLOOD: R${$.round}  |  ${$.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${($.timeLeftMs/1e3).toFixed(1)}s/${($.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${($.activeTurnStamMs/1e3).toFixed(1)}s/${($.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${$.sandCharges}/${$.sandMax}
`:"",V=r.triRenderInfo,Bt=V.active?`TRI-GRID 1x (${Math.round(V.cols*V.rows/1e3)}k tris vs ${Math.round(he.w*he.h/1e3)}k px)`:Le?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";u.textContent=`⚡ WEBGPU 6-PASS HDR + ${Bt}  |  ${Ye} FPS (${Et.toFixed(1)} ms)  |  ${he.w}×${he.h}
`+K+`Volume: ${w.wx}×${w.wy}×${w.wz} (${(le.totalCells/1e6).toFixed(1)}M cells)  |  World: ${qt} vox  |  Knights+Str: ${Li} vox  |  FX: ${zt}
VRAM: ${le.vramMiB} MiB (${le.activeBricks.toLocaleString()}/${le.totalBricks.toLocaleString()} bricks)  |  Map: ${r.mapLabel}  |  Time: ${r.todLabel}  |  Iso-Snap: ${me?"LOCKED":"FREE"}
WASD: Move (Real-Time)  |  [T] Bullet-Time (Move=0.24× Slow-Mo, Stop=Freeze)  |  Space: Jump/2×/Fly  |  Z: Roll
Click/J: Run-and-Slash  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic (Drag Target)  |  [1-3] Switch`+(Wt?`
${Wt}`:"")}requestAnimationFrame(ur)}async function ps(){const r=Hi(),e=document.getElementById("gpu-canvas"),t=new URLSearchParams(window.location.search),s=t.get("scene"),n=t.get("mode"),c=t.get("tier"),a=t.get("fx"),u=t.get("sandbox")==="1",h=s!=="mega",v=h||n==="tri2d"||n==="3d"||n==="2d";r.setTitle(h?"🏰 TACTICAL COURTYARD SHOWCASE":u?"🧪 SANDBOX LAB · 1-KNIGHT TUNING":"⚔️ SKYBRIDGE BASTION · VOXEL SRPG");const f=async z=>{const B=document.getElementById("loading");B&&(B.classList.remove("fade-out"),B.style.display="flex");const x=Hi();x.setTitle(h?"🏰 TACTICAL COURTYARD SHOWCASE":"⚔️ SKYBRIDGE BASTION · WEBGL2 TRI-2D"),x.setProgress(8,"Loading WebGL2 Tri-2D engine…",z||Ct.lastInitError||"Fetching Three.js renderer",0);const{bootWebGLSession:T}=await pr(async()=>{const{bootWebGLSession:M}=await import("./webgl_session-C2E6CSd3.js");return{bootWebGLSession:M}},__vite__mapDeps([0,1,2]),import.meta.url);await T(x,null)};if(v)r.setProgress(8,"Loading WebGL2 Tri-2D engine…","Fetching Three.js chunk",0);else{const z=await Ct.tryCreate(e,(B,x,T,M)=>{r.setProgress(B,x,T,M)});if(z){hs(z,e,r,{tierParam:c,fxParam:a,sandboxParam:u,onSwitchToWebGL:B=>{f(B).catch(x=>r.fail(String(x)))}});return}r.setProgress(10,"Switching to WebGL2 Tri-2D fallback…",Ct.lastInitError||"WebGPU unavailable",0)}const{bootWebGLSession:_}=await pr(async()=>{const{bootWebGLSession:z}=await import("./webgl_session-C2E6CSd3.js");return{bootWebGLSession:z}},__vite__mapDeps([0,1,2]),import.meta.url);await _(r,null)}ps().catch(r=>{Hi().fail(String(r)),console.error(r)});export{Yr as C,br as D,We as H,xr as I,qr as M,Me as S,Ct as W,vr as a,Qr as b,es as c,Kr as d,Zr as e,jr as f,Jr as g,ts as h};
