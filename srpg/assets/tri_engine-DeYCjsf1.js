var W=Object.defineProperty;var V=(l,t,i)=>t in l?W(l,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):l[t]=i;var e=(l,t,i)=>V(l,typeof t!="symbol"?t+"":t,i);import{O as z,W as F,a6 as B,R as O,N as b,l as N,d as X,m as S,n as q,G as U,M as _,o as j,V as u}from"./shaders-DEGvNzYf.js";const C=Math.atan(1/Math.SQRT2),E=["N","E","S","W"];function A(l,t){let i=(l-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}const Z=`
precision highp float;
in vec2 vUv;

uniform sampler2D uTriBuffer;
uniform vec2 uLatticeCenter;
uniform vec2 uLatticeHalf;
uniform vec2 uGridOrigin;
uniform vec2 uTexSize;
uniform float uExposure;
uniform float uGridLine;

out vec4 fragColor;

vec3 rrtAndOdtFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}

vec3 acesFilmic(vec3 color) {
  const mat3 ACESInputMat = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  const mat3 ACESOutputMat = mat3(
    vec3( 1.60475, -0.10208, -0.00327),
    vec3(-0.53108,  1.10813, -0.07276),
    vec3(-0.07367, -0.00605,  1.07602)
  );
  color *= uExposure / 0.6;
  color = ACESInputMat * color;
  color = rrtAndOdtFit(color);
  color = ACESOutputMat * color;
  return clamp(color, 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
  vec3 lo = c * 12.92;
  vec3 hi = pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) * 1.055 - 0.055;
  return mix(lo, hi, step(vec3(0.0031308), c));
}

void main() {
  vec2 uvLat = uLatticeCenter + (vUv * 2.0 - 1.0) * uLatticeHalf;
  float c = floor(uvLat.x);
  float r = floor(uvLat.y);
  float fu = uvLat.x - c;
  float fv = uvLat.y - r;
  float par = mod(c + r, 2.0);

  bool isRight;
  float triRow;
  float edgeDist;
  if (par < 0.5) {
    if (fv > fu) {
      isRight = true;
      triRow = r + 1.0;
      edgeDist = min(fu, (fv - fu) * 0.7071);
    } else {
      isRight = false;
      triRow = r;
      edgeDist = min(1.0 - fu, (fu - fv) * 0.7071);
    }
  } else {
    if (fv < 1.0 - fu) {
      isRight = true;
      triRow = r;
      edgeDist = min(fu, (1.0 - fu - fv) * 0.7071);
    } else {
      isRight = false;
      triRow = r + 1.0;
      edgeDist = min(1.0 - fu, (fu + fv - 1.0) * 0.7071);
    }
  }

  float ix = (c - uGridOrigin.x) * 3.0 + (isRight ? 1.0 : 2.0);
  float iy = triRow - uGridOrigin.y;
  vec2 sampleUV = vec2((ix + 0.5) / uTexSize.x, (iy + 0.5) / uTexSize.y);
  vec3 lin = texture(uTriBuffer, sampleUV).rgb;
  vec3 outCol = linearToSrgb(acesFilmic(lin));

  if (uGridLine > 0.001) {
    float line = 1.0 - smoothstep(0.0, 0.055, edgeDist);
    outCol = mix(outCol, outCol * 0.76, line * uGridLine);
  }

  fragColor = vec4(outCol, 1.0);
}
`;class J{constructor(t){e(this,"renderer");e(this,"scene");e(this,"cam");e(this,"triCam");e(this,"triRT");e(this,"triQuadScene");e(this,"triQuadCam");e(this,"triQuadMat");e(this,"camTarget");e(this,"targetCamTarget");e(this,"camSize");e(this,"targetCamSize");e(this,"minCamSize");e(this,"maxCamSize");e(this,"boundsMin");e(this,"boundsMax");e(this,"camDist");e(this,"triScale");e(this,"cardinalIdx",0);e(this,"yaw",0);e(this,"pitch",C);e(this,"isInspecting",!1);e(this,"snapActive",!1);e(this,"snapT",0);e(this,"snapDuration",.28);e(this,"snapStartYaw",0);e(this,"snapEndYaw",0);e(this,"snapStartPitch",C);e(this,"dragging",!1);e(this,"dragMode","orbit");e(this,"lastX",0);e(this,"lastY",0);e(this,"keys",new Set);e(this,"activePointers",new Map);e(this,"lastPinchDist",0);e(this,"ui");this.renderer=t.renderer,this.scene=t.scene,this.camTarget=t.initialTarget.clone(),this.targetCamTarget=t.initialTarget.clone(),this.camSize=t.initialCamSize,this.targetCamSize=t.initialCamSize,this.minCamSize=t.minCamSize??68,this.maxCamSize=t.maxCamSize??310,this.boundsMin=t.boundsMin??[15,15],this.boundsMax=t.boundsMax??[185,185],this.camDist=t.camDist??380,this.triScale=t.triScale??1,this.ui=t.ui??{},this.cam=new z(-100,100,100,-100,1,1400),this.triCam=new z(-100,100,100,-100,1,1400),this.triRT=new F(1024,512,{minFilter:b,magFilter:b,format:O,type:B,depthBuffer:!0}),this.triQuadScene=new N,this.triQuadCam=new z(-1,1,1,-1,0,1),this.triQuadMat=new X({glslVersion:U,vertexShader:q,fragmentShader:Z,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new S},uLatticeHalf:{value:new S},uGridOrigin:{value:new S},uTexSize:{value:new S(1024,512)},uExposure:{value:this.renderer.toneMappingExposure},uGridLine:{value:0}},depthTest:!1,depthWrite:!1}),this.triQuadScene.add(new _(new j(2,2),this.triQuadMat)),this.bindInputs(),this.updateCamera(),this.updateCompassUI()}get isFrozen(){return this.isInspecting||this.snapActive}setGridLine(t){this.triQuadMat.uniforms.uGridLine.value=t}setView(t,i){this.targetCamTarget.copy(t),i!==void 0&&(this.targetCamSize=Math.max(this.minCamSize,Math.min(this.maxCamSize,i)))}turn90(t){var r,n;const i=((this.cardinalIdx+t)%4+4)%4,s=i*(Math.PI*.5);this.cardinalIdx=i,this.isInspecting=!1,this.snapActive=!0,this.snapT=0,this.snapDuration=.28,this.snapStartYaw=this.yaw,this.snapEndYaw=this.yaw+A(s,this.yaw),this.snapStartPitch=this.pitch,(n=(r=this.ui).onCardinalChange)==null||n.call(r,this.cardinalIdx,E[this.cardinalIdx])}zoomBy(t){this.targetCamSize=Math.max(this.minCamSize,Math.min(this.maxCamSize,this.targetCamSize*t))}startInspect(){var t,i,s;this.isInspecting=!0,this.snapActive=!1,(t=this.ui.inspectFrame)==null||t.classList.add("visible"),(i=this.ui.inspectBanner)==null||i.classList.add("visible"),(s=this.ui.compassPitch)==null||s.classList.add("visible")}endInspectAndSnap(){var s,r,n,h,c;if(!this.isInspecting)return;this.isInspecting=!1,(s=this.ui.inspectFrame)==null||s.classList.remove("visible"),(r=this.ui.inspectBanner)==null||r.classList.remove("visible"),(n=this.ui.compassPitch)==null||n.classList.remove("visible");const t=(Math.round(this.yaw/(Math.PI*.5))%4+4)%4;this.cardinalIdx=t;const i=t*(Math.PI*.5);this.snapActive=!0,this.snapT=0,this.snapDuration=.26,this.snapStartYaw=this.yaw,this.snapEndYaw=this.yaw+A(i,this.yaw),this.snapStartPitch=this.pitch,(c=(h=this.ui).onCardinalChange)==null||c.call(h,this.cardinalIdx,E[this.cardinalIdx])}bindInputs(){var s,r,n,h,c;const t=this.renderer.domElement;t.addEventListener("contextmenu",a=>a.preventDefault()),t.addEventListener("pointerdown",a=>{if(this.activePointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),t.setPointerCapture(a.pointerId),this.activePointers.size===2){const o=Array.from(this.activePointers.values());this.lastPinchDist=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y),this.dragging=!1,this.endInspectAndSnap();return}this.dragging=!0,this.lastX=a.clientX,this.lastY=a.clientY,this.dragMode=a.button===2||a.shiftKey?"pan":"orbit",t.classList.add("dragging"),this.dragMode==="orbit"&&this.startInspect()}),t.addEventListener("pointermove",a=>{if(this.activePointers.has(a.pointerId)&&this.activePointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.activePointers.size===2){const m=Array.from(this.activePointers.values()),d=Math.hypot(m[0].x-m[1].x,m[0].y-m[1].y);this.lastPinchDist>4&&d>4&&this.zoomBy(this.lastPinchDist/d),this.lastPinchDist=d;return}if(!this.dragging)return;const o=a.clientX-this.lastX,p=a.clientY-this.lastY;this.lastX=a.clientX,this.lastY=a.clientY,this.dragMode==="orbit"?(this.yaw-=o*.0068,this.pitch=Math.max(.14,Math.min(1.42,this.pitch+p*.0058))):this.panScreen(o,p)});const i=a=>{this.activePointers.delete(a.pointerId),this.activePointers.size<2&&(this.lastPinchDist=0),this.activePointers.size===0&&(this.dragging=!1,t.classList.remove("dragging"),this.dragMode==="orbit"&&this.endInspectAndSnap())};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",a=>{a.preventDefault();const o=Math.max(-120,Math.min(120,a.deltaY));this.zoomBy(Math.exp(o*.0012))},{passive:!1}),window.addEventListener("keydown",a=>{const o=a.key.toLowerCase();this.keys.add(o),o==="q"?this.turn90(-1):o==="e"&&this.turn90(1)}),window.addEventListener("keyup",a=>{this.keys.delete(a.key.toLowerCase())}),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight)}),(s=this.ui.compass)==null||s.addEventListener("click",()=>this.turn90(1)),(r=this.ui.btnRotL)==null||r.addEventListener("click",()=>this.turn90(-1)),(n=this.ui.btnRotR)==null||n.addEventListener("click",()=>this.turn90(1)),(h=this.ui.btnZoomIn)==null||h.addEventListener("click",()=>this.zoomBy(.82)),(c=this.ui.btnZoomOut)==null||c.addEventListener("click",()=>this.zoomBy(1.22))}panScreen(t,i){const s=this.camSize/Math.max(1,window.innerHeight),r=this.cam.matrixWorld.elements,n=new u(r[0],0,r[2]).normalize(),h=new u(-r[2],0,r[0]).normalize();this.targetCamTarget.addScaledVector(n,-t*s),this.targetCamTarget.addScaledVector(h,i*s*1.414),this.clampTarget()}clampTarget(){this.targetCamTarget.x=Math.max(this.boundsMin[0],Math.min(this.boundsMax[0],this.targetCamTarget.x)),this.targetCamTarget.z=Math.max(this.boundsMin[1],Math.min(this.boundsMax[1],this.targetCamTarget.z))}updateCompassUI(){var t;if(this.ui.compassNeedle){const i=this.yaw*180/Math.PI;this.ui.compassNeedle.style.transform=`rotate(${-i.toFixed(1)}deg)`}if(this.ui.compassPitch&&(this.ui.compassPitch.textContent=`${Math.round(this.pitch*180/Math.PI)}°`),this.ui.cardinals&&this.ui.cardinals.length===4){const i=(Math.round(this.yaw/(Math.PI*.5))%4+4)%4;for(let s=0;s<4;s++)(t=this.ui.cardinals[s])==null||t.classList.toggle("nearest",s===i)}}updateCamera(){const t=window.innerWidth/Math.max(1,window.innerHeight),i=this.camSize*.5,s=i*t;this.cam.left=-s,this.cam.right=s,this.cam.top=i,this.cam.bottom=-i,this.cam.updateProjectionMatrix();const r=Math.cos(this.pitch),n=Math.sin(this.pitch),h=Math.PI*.25-this.yaw,c=new u(Math.cos(h)*r,n,Math.sin(h)*r);this.cam.position.copy(this.camTarget).addScaledVector(c,this.camDist),this.cam.up.set(0,1,0),this.cam.lookAt(this.camTarget),this.cam.updateMatrixWorld(!0)}updateAndRender(t){let i=0,s=0;if((this.keys.has("a")||this.keys.has("arrowleft"))&&(i-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(i+=1),(this.keys.has("w")||this.keys.has("arrowup"))&&(s-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(s+=1),i!==0||s!==0){const w=Math.hypot(i,s),R=this.camSize*.85*t,M=this.cam.matrixWorld.elements,G=new u(M[0],0,M[2]).normalize(),H=new u(-M[2],0,M[0]).normalize();this.targetCamTarget.addScaledVector(G,i/w*R),this.targetCamTarget.addScaledVector(H,s/w*R*1.414),this.clampTarget()}const r=1-Math.exp(-12*t);if(this.camSize+=(this.targetCamSize-this.camSize)*r,this.camTarget.lerp(this.targetCamTarget,r),this.snapActive)if(this.snapT+=t/Math.max(.05,this.snapDuration),this.snapT>=1)this.snapActive=!1,this.yaw=this.cardinalIdx*(Math.PI*.5),this.pitch=C;else{const w=1-Math.pow(1-this.snapT,3);this.yaw=this.snapStartYaw+(this.snapEndYaw-this.snapStartYaw)*w,this.pitch=this.snapStartPitch+(C-this.snapStartPitch)*w}if(this.updateCamera(),this.updateCompassUI(),this.isInspecting||this.snapActive){this.renderer.setRenderTarget(null),this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.scene,this.cam);return}const n=this.triScale,h=this.cam.matrixWorld.elements,c=new u(h[0],h[1],h[2]).normalize(),a=new u(h[4],h[5],h[6]).normalize(),o=window.innerWidth/Math.max(1,window.innerHeight),p=this.camSize*.5,m=p*o,d=this.camTarget.dot(c)*Math.SQRT2/n,f=this.camTarget.dot(a)*Math.sqrt(6)/n,x=m*Math.SQRT2/n,T=p*Math.sqrt(6)/n,y=Math.floor(d-x)-2,D=Math.ceil(d+x)+2,I=Math.floor(f-T)-2,k=Math.ceil(f+T)+2,g=Math.min(4096,Math.max(4,D-y)*3),v=Math.min(2048,Math.max(4,k-I));(this.triRT.width!==g||this.triRT.height!==v)&&this.triRT.setSize(g,v);const L=y-1/6,Q=L+g/3,P=I-.5,Y=P+v;this.triCam.position.copy(this.cam.position),this.triCam.quaternion.copy(this.cam.quaternion),this.triCam.left=(L-d)*n/Math.SQRT2,this.triCam.right=(Q-d)*n/Math.SQRT2,this.triCam.bottom=(P-f)*n/Math.sqrt(6),this.triCam.top=(Y-f)*n/Math.sqrt(6),this.triCam.near=this.cam.near,this.triCam.far=this.cam.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.triRT.viewport.set(0,0,g,v),this.triRT.scissorTest=!1,this.renderer.setRenderTarget(this.triRT),this.renderer.render(this.scene,this.triCam),this.triQuadMat.uniforms.uLatticeCenter.value.set(d,f),this.triQuadMat.uniforms.uLatticeHalf.value.set(x,T),this.triQuadMat.uniforms.uGridOrigin.value.set(y,I),this.triQuadMat.uniforms.uTexSize.value.set(g,v),this.triQuadMat.uniforms.uExposure.value=this.renderer.toneMappingExposure,this.renderer.setRenderTarget(null),this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.triQuadScene,this.triQuadCam)}}export{C as I,J as T};
