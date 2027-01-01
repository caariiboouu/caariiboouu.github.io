var _o=Object.defineProperty;var wo=(R,e,s)=>e in R?_o(R,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):R[e]=s;var _=(R,e,s)=>wo(R,typeof e!="symbol"?e+"":e,s);import{B as ri,a as pt,b as Yi,V as C,S as li,I as ui,c as ve,C as fs,O as Le,P as bo,d as se,D as ps,e as Zi,f as yo,G as ie,g as vo,h as Mo,W as Ki,U as ji,R as Qi,N as xs,i as Ji,j as ee,M as rt,E as Vi,k as Bo,l as le,m as It,T as Co,n as zo,o as ko,p as $i,F as ci,q as to,r as So,s as To,t as Po,L as Ro,u as Hi,v as Ao,w as Uo,x as Fo,y as Io,z as Go}from"./shaders-O_fiRQwh.js";class eo{constructor(e){_(this,"dv");_(this,"u8");_(this,"off",0);this.dv=new DataView(e),this.u8=new Uint8Array(e)}u32(){const e=this.dv.getUint32(this.off,!0);return this.off+=4,e}i32(){const e=this.dv.getInt32(this.off,!0);return this.off+=4,e}bytes(e){const s=this.u8.subarray(this.off,this.off+e);return this.off+=e,s}}function ms(R,e){const s=R.u32(),n=[];let u=0;for(let h=0;h<s;h++){const r=R.i32(),m=R.i32(),p=R.i32(),c=R.u32();u+=c;const x=R.bytes(c*16),g=c*4,b=new Uint8Array(g*3),B=new Uint8Array(g),v=new Uint8Array(g*3),E=g>65535?new Uint32Array(c*6):new Uint16Array(c*6);let F=255,T=255,U=255,q=0,y=0,o=0;for(let z=0;z<c;z++){const Y=z*16,W=z*4,D=W*3,it=x[Y+12],wt=x[Y+13],$=x[Y+14],P=x[Y+15];for(let H=0;H<4;H++){const X=x[Y+H*3],bt=x[Y+H*3+1],vt=x[Y+H*3+2];b[D+H*3]=X,b[D+H*3+1]=bt,b[D+H*3+2]=vt,X<F&&(F=X),bt<T&&(T=bt),vt<U&&(U=vt),X>q&&(q=X),bt>y&&(y=bt),vt>o&&(o=vt),B[W+H]=it,v[D+H*3]=wt,v[D+H*3+1]=$,v[D+H*3+2]=P}const L=z*6;E[L]=W,E[L+1]=W+2,E[L+2]=W+1,E[L+3]=W,E[L+4]=W+3,E[L+5]=W+2}const O=new ri;O.setAttribute("aPos",new pt(b,3,!1)),O.setAttribute("aFaceId",new pt(B,1,!1)),O.setAttribute("aColor",new pt(v,3,!0)),O.setIndex(new pt(E,1)),O.boundingBox=new Yi(new C(F*e,T*e,U*e),new C(q*e,y*e,o*e)),O.boundingSphere=new li,O.boundingBox.getBoundingSphere(O.boundingSphere),n.push({origin:[r,m,p],quads:c,geometry:O})}return{chunks:n,totalQuads:u}}function be(R,e){const{chunks:s}=ms(R,e);if(s.length===0){const B=new ri;return B.boundingSphere=new li(new C,1),B}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let n=0,u=0;for(const B of s)n+=B.geometry.getAttribute("aPos").count,u+=B.geometry.getIndex().count;const h=new Float32Array(n*3),r=new Uint8Array(n),m=new Uint8Array(n*3),p=new Uint32Array(u);let c=0,x=0;const g=1/e;for(const B of s){const v=B.origin[0]*g,A=B.origin[1]*g,E=B.origin[2]*g,F=B.geometry.getAttribute("aPos").array,T=B.geometry.getAttribute("aFaceId").array,U=B.geometry.getAttribute("aColor").array,q=B.geometry.getIndex().array,y=T.length;for(let o=0;o<y;o++)h[(c+o)*3]=F[o*3]+v,h[(c+o)*3+1]=F[o*3+1]+A,h[(c+o)*3+2]=F[o*3+2]+E,r[c+o]=T[o],m[(c+o)*3]=U[o*3],m[(c+o)*3+1]=U[o*3+1],m[(c+o)*3+2]=U[o*3+2];for(let o=0;o<q.length;o++)p[x+o]=q[o]+c;c+=y,x+=q.length,B.geometry.dispose()}const b=new ri;return b.setAttribute("aPos",new pt(h,3,!1)),b.setAttribute("aFaceId",new pt(r,1,!1)),b.setAttribute("aColor",new pt(m,3,!0)),b.setIndex(new pt(p,1)),b.boundingBox=new Yi(new C(-40,0,-40),new C(40,80,40)),b.boundingSphere=new li(new C(0,36,0),64),b}async function so(R){const e=await fetch(`${R}.gz`);if(e.ok){const n=await e.arrayBuffer(),u=new Uint8Array(n);if(u.length>=2&&u[0]===31&&u[1]===139&&typeof DecompressionStream<"u"){const h=new DecompressionStream("gzip"),r=new Response(n).body.pipeThrough(h);return await new Response(r).arrayBuffer()}return n}const s=await fetch(R);if(!s.ok)throw new Error(`Failed to fetch ${R}: ${s.status}`);return await s.arrayBuffer()}async function Eo(R){const e=await so(R),s=new eo(e),n=s.u32(),u=s.bytes(n),h=(4-n%4)%4;s.off+=h;const r=JSON.parse(new TextDecoder().decode(u)),m=ms(s,1),p=ms(s,2),c=!!r.has_4x,x=c?ms(s,4):{chunks:p.chunks,totalQuads:p.totalQuads},g=s.u32(),b=[],B=[],v=[];for(let E=0;E<g;E++){const F=s.u32(),T=[],U=[],q=[];for(let y=0;y<F;y++){T.push(be(s,1));const o=be(s,2);U.push(o),q.push(c?be(s,4):o)}b.push(T),B.push(U),v.push(q)}const A=[];if(r.sculpted_chars&&r.sculpted_chars.length>0&&s.off<e.byteLength){const E=s.u32();for(let F=0;F<E;F++){const T=be(s,1),U=be(s,2),q=be(s,4);A.push({g1x:T,g2x:U,g4x:q})}}return{meta:r,static1x:m.chunks,static2x:p.chunks,static4x:x.chunks,knights1x:b,knights2x:B,knights4x:v,sculpted:A,stats:{chunks1x:m.chunks.length,quads1x:m.totalQuads,chunks2x:p.chunks.length,quads2x:p.totalQuads,chunks4x:x.chunks.length,quads4x:x.totalQuads,bytes3d:e.byteLength}}}function Lo(){const R=17.320508,e=10,s=20,n=[0,0],u=[0,s],h=[R,e],r=[R,-e],m=[0,-s],p=[-R,-e],c=[-R,e],x=[n,h,u,c,n,h,r,m,n,m,p,c],g=[0,0,0,0,1,1,1,1,3,3,3,3],b=new Float32Array(24);for(let v=0;v<12;v++)b[v*2]=x[v][0],b[v*2+1]=x[v][1];const B=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:b,faceIds:new Float32Array(g),indices:B}}const oi=Lo();function ai(R){const e=R.u32(),s=R.bytes(e*12),n=new DataView(s.buffer,s.byteOffset,s.byteLength),u=new Int16Array(e*4),h=new Uint8Array(e*4);for(let m=0;m<e;m++){const p=m*12,c=m*4;u[c]=n.getInt16(p,!0),u[c+1]=n.getInt16(p+2,!0),u[c+2]=n.getInt16(p+4,!0),u[c+3]=n.getUint16(p+6,!0),h[c]=s[p+8],h[c+1]=s[p+9],h[c+2]=s[p+10],h[c+3]=s[p+11]}const r=new ui;return r.setAttribute("aStampPos",new pt(oi.stampPos,2)),r.setAttribute("aFaceId",new pt(oi.faceIds,1)),r.setIndex(new pt(oi.indices,1)),r.setAttribute("aVoxel",new ve(u,4,!1)),r.setAttribute("aColor",new ve(h,4,!0)),r.instanceCount=e,{geo:r,count:e}}async function Do(R){const e=await so(R),s=new eo(e),n=ai(s),u=ai(s),h=s.u32(),r=[];for(let m=0;m<h;m++){const p=s.u32(),c=[];for(let x=0;x<p;x++)c.push(ai(s).geo);r.push(c)}return{heroStatic:n.geo,fullStatic:u.geo,heroCount:n.count,fullCount:u.count,knights:r,bytes2d:e.byteLength}}const us=2048,ds=1024,Ft=256,Ot=128,Oi=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],qi=[new C(0,1,0),new C(0,1,0),new C(0,0,-1),new C(0,0,1),new C(0,1,0),new C(0,1,0)];function hs(R,e){const s=new Ki(R,e,{minFilter:xs,magFilter:xs,format:Qi,type:ji,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=Ji,s}class Wo{constructor(e,s,n){_(this,"keyStaticRT");_(this,"keyDynRT");_(this,"plStaticAtlasRT");_(this,"plDynAtlasRT");_(this,"keyCam");_(this,"keyOrthoSize");_(this,"keyViewMat");_(this,"plCam");_(this,"orthoMat1x");_(this,"orthoMat2x");_(this,"orthoMat4x");_(this,"pointMat1x");_(this,"pointMat2x");_(this,"pointMat4x");_(this,"clearColor",new fs(1,1,0));this.keyStaticRT=hs(us,us),this.keyDynRT=hs(ds,ds),this.plStaticAtlasRT=hs(Ft*8,Ft*6),this.plDynAtlasRT=hs(Ot*6,Ot);const u=new C().addVectors(e,s).multiplyScalar(.5),h=new C().subVectors(s,e);this.keyOrthoSize=Math.max(h.x,h.y,h.z)*1.15;const r=this.keyOrthoSize*.5,m=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Le(-r,r,r,-r,10,m*2.6),this.keyCam.position.copy(u).addScaledVector(n,m),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(u),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new bo(90,1,1,220);const p=x=>new se({glslVersion:ie,vertexShader:yo,fragmentShader:Zi,uniforms:{uStride:{value:x}},side:ps}),c=x=>new se({glslVersion:ie,vertexShader:Mo,fragmentShader:vo,uniforms:{uStride:{value:x},uLightOrigin:{value:new C}},side:ps});this.orthoMat1x=p(1),this.orthoMat2x=p(2),this.orthoMat4x=p(4),this.pointMat1x=c(1),this.pointMat2x=c(2),this.pointMat4x=c(4)}bakeStatic(e,s,n,u=1){const h=performance.now(),r=e.getClearColor(new fs),m=e.getClearAlpha();s.overrideMaterial=u===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,us,us),this.keyStaticRT.scissorTest=!1,e.setRenderTarget(this.keyStaticRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const p=u===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=p,this.plStaticAtlasRT.viewport.set(0,0,Ft*8,Ft*6),this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(this.plStaticAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1);for(let c=0;c<Math.min(8,n.length);c++){const x=n[c],g=new C(x.pos[0],x.pos[1],x.pos[2]);p.uniforms.uLightOrigin.value.copy(g),this.plCam.far=x.radius+8,this.plCam.updateProjectionMatrix();for(let b=0;b<6;b++){this.plCam.position.copy(g),this.plCam.up.copy(qi[b]),this.plCam.lookAt(g.clone().add(Oi[b])),this.plCam.updateMatrixWorld(!0);const B=c*Ft,v=b*Ft;this.plStaticAtlasRT.viewport.set(B,v,Ft,Ft),this.plStaticAtlasRT.scissor.set(B,v,Ft,Ft),this.plStaticAtlasRT.scissorTest=!0,e.setRenderTarget(this.plStaticAtlasRT),e.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(r,m),performance.now()-h}updateDynamic(e,s,n,u,h){const r=e.getClearColor(new fs),m=e.getClearAlpha();this.keyDynRT.viewport.set(0,0,ds,ds),this.keyDynRT.scissorTest=!1,e.setRenderTarget(this.keyDynRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const p=h===4?this.pointMat4x:h===2?this.pointMat2x:this.pointMat1x,c=new C(u.pos[0],u.pos[1],u.pos[2]);p.uniforms.uLightOrigin.value.copy(c),n.overrideMaterial=p,this.plDynAtlasRT.viewport.set(0,0,Ot*6,Ot),this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(this.plDynAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),this.plCam.far=u.radius+8,this.plCam.updateProjectionMatrix();for(let x=0;x<6;x++){this.plCam.position.copy(c),this.plCam.up.copy(qi[x]),this.plCam.lookAt(c.clone().add(Oi[x])),this.plCam.updateMatrixWorld(!0);const g=x*Ot;this.plDynAtlasRT.viewport.set(g,0,Ot,Ot),this.plDynAtlasRT.scissor.set(g,0,Ot,Ot),this.plDynAtlasRT.scissorTest=!0,e.setRenderTarget(this.plDynAtlasRT),e.render(n,this.plCam)}n.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(r,m)}}const Jt=Math.SQRT2,te=Math.sqrt(6);class Vo{constructor(){_(this,"staticTriRT");_(this,"triRT");_(this,"blendTriRT");_(this,"triCam",new Le(-100,100,100,-100,10,2500));_(this,"quadScene",new le);_(this,"quadCam",new Le(-1,1,1,-1,0,1));_(this,"quadMat");_(this,"lastCacheKey","");_(this,"texW",64);_(this,"texH",64);_(this,"blendTexW",64);_(this,"blendTexH",64);_(this,"lastStaticBakeMs",0);_(this,"uCenter",0);_(this,"vCenter",0);_(this,"uHalf",10);_(this,"vHalf",10);_(this,"c0",0);_(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new se({glslVersion:ie,vertexShader:zo,fragmentShader:Co,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new It},uLatticeHalf:{value:new It},uGridOrigin:{value:new It},uTexSize:{value:new It(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new It},uLatticeHalfB:{value:new It},uGridOriginB:{value:new It},uTexSizeB:{value:new It(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const e=new rt(new ko(2,2),this.quadMat);e.frustumCulled=!1,this.quadScene.add(e)}makeRT(e,s){return new Ki(e,s,{minFilter:xs,magFilter:xs,format:Qi,type:ji,colorSpace:Ji,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(e,s){e===this.texW&&s===this.texH||(this.texW=e,this.texH=s,this.staticTriRT.setSize(e,s),this.triRT.setSize(e,s),this.lastCacheKey="")}configureForCamera(e,s,n,u,h,r){const m=e.matrixWorld.elements,p=new C(m[0],m[1],m[2]).normalize(),c=new C(m[4],m[5],m[6]).normalize(),x=n*.5,g=x*u;this.uCenter=s.dot(p)*Jt/r,this.vCenter=s.dot(c)*te/r,this.uHalf=g*Jt/r,this.vHalf=x*te/r,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const b=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const B=Math.ceil(this.vCenter+this.vHalf)+2,v=Math.max(4,b-this.c0),A=Math.max(4,B-this.r0),E=Math.min(4096,v*3),F=Math.min(2048,A);this.ensureSize(E,F);const T=this.c0-1/6,U=T+E/3,q=this.r0-.5,y=q+F;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(T-this.uCenter)*r/Jt,this.triCam.right=(U-this.uCenter)*r/Jt,this.triCam.bottom=(q-this.vCenter)*r/te,this.triCam.top=(y-this.vCenter)*r/te,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${h}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${r}`}render(e,s,n,u,h,r,m,p,c){let x=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,m){if(r!==this.lastCacheKey){const B=performance.now();e.setRenderTarget(this.staticTriRT),e.setClearColor(h,1),e.clear(!0,!0,!1),e.render(n,this.triCam),this.lastStaticBakeMs=performance.now()-B,this.lastCacheKey=r,e.setRenderTarget(this.triRT),e.clear(!0,!0,!1)}else x=!0;const g=e.properties.get(this.staticTriRT),b=e.properties.get(this.triRT);g.__webglFramebuffer&&b.__webglFramebuffer&&(e.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,g.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,b.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),e.setRenderTarget(this.triRT),e.render(u,this.triCam)}else e.setRenderTarget(this.triRT),e.setClearColor(h,1),e.clear(!0,!0,!1),e.render(n,this.triCam),e.render(u,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,p,c),e.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:x,staticBakeMs:this.lastStaticBakeMs}}renderBlended(e,s,n,u,h,r,m,p,c,x,g,b,B,v,A){B(x),this.configureForCamera(s,n,u,h,r,x),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,e.setRenderTarget(this.triRT),e.setClearColor(c,1),e.clear(!0,!0,!1),e.render(m,this.triCam),e.render(p,this.triCam);const E=this.texW,F=this.texH;B(g);const T=s.matrixWorld.elements,U=new C(T[0],T[1],T[2]).normalize(),q=new C(T[4],T[5],T[6]).normalize(),y=u*.5,o=y*h,O=n.dot(U)*Jt/g,z=n.dot(q)*te/g,Y=o*Jt/g,W=y*te/g,D=Math.floor(O-Y)-2,it=Math.ceil(O+Y)+2,wt=Math.floor(z-W)-2,$=Math.ceil(z+W)+2,P=Math.min(4096,Math.max(4,it-D)*3),L=Math.min(2048,Math.max(4,$-wt));(P!==this.blendTexW||L!==this.blendTexH)&&(this.blendTexW=P,this.blendTexH=L,this.blendTriRT.setSize(P,L));const H=D-1/6,X=H+P/3,bt=wt-.5,vt=bt+L;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(H-O)*g/Jt,this.triCam.right=(X-O)*g/Jt,this.triCam.bottom=(bt-z)*g/te,this.triCam.top=(vt-z)*g/te,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,P,L),this.blendTriRT.scissorTest=!1,e.setRenderTarget(this.blendTriRT),e.setClearColor(c,1),e.clear(!0,!0,!1),e.render(m,this.triCam),e.render(p,this.triCam),this.quadMat.uniforms.uLodMix.value=b,this.quadMat.uniforms.uLatticeCenterB.value.set(O,z),this.quadMat.uniforms.uLatticeHalfB.value.set(Y,W),this.quadMat.uniforms.uGridOriginB.value.set(D,wt),this.quadMat.uniforms.uTexSizeB.value.set(P,L),e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,v,A),e.render(this.quadScene,this.quadCam),{texW:E,texH:F,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function io(){const R=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],e=new Float32Array(72),s=new Float32Array(24),n=new Uint16Array(36);let u=0,h=0;for(const r of R){const m=u;for(const p of r.v)e[u*3]=p[0],e[u*3+1]=p[1],e[u*3+2]=p[2],s[u]=r.fid,u++;n[h++]=m,n[h++]=m+1,n[h++]=m+2,n[h++]=m,n[h++]=m+2,n[h++]=m+3}return{position:e,faceId:s,index:n}}function Ee(R,e=.68){const s=[],n=[],u=new Set;for(const m of R){const p=Math.max(1,Math.ceil(m.sx/e)),c=Math.max(1,Math.ceil(m.sy/e)),x=Math.max(1,Math.ceil(m.sz/e));for(let g=0;g<p;g++)for(let b=0;b<c;b++)for(let B=0;B<x;B++){if(!(g===0||g===p-1||b===0||b===c-1||B===0||B===x-1))continue;const A=m.x+(g+.5)/p*m.sx,E=m.y+(b+.5)/c*m.sy,F=m.z+(B+.5)/x*m.sz,T=`${Math.round(A*2)},${Math.round(E*2)},${Math.round(F*2)}`;u.has(T)||(u.add(T),s.push(A,E,F),n.push(m.r,m.g,m.b))}}const h=io(),r=new ui;return r.setAttribute("position",new pt(h.position,3)),r.setAttribute("aFaceId",new pt(h.faceId,1)),r.setIndex(new pt(h.index,1)),r.setAttribute("aVoxelLocal",new ve(new Float32Array(s),3)),r.setAttribute("aVoxelColor",new ve(new Float32Array(n),3)),r.instanceCount=s.length/3,r}function $o(R,e,s){const n=new ee,u=new ee,h=$=>{const P={value:new C},L={value:new $i},H={value:1},X={value:1},bt=new se({glslVersion:ie,vertexShader:So,fragmentShader:to,uniforms:{...s,uPropPos:P,uPropRot:L,uPropScale:H,uVoxSize:X,uEmissive:{value:$}},side:ci}),vt=new se({glslVersion:ie,vertexShader:To,fragmentShader:Zi,uniforms:{uPropPos:P,uPropRot:L,uPropScale:H,uVoxSize:X},side:ps});return{mainMat:bt,shadowMat:vt,posU:P,rotU:L,scaleU:H,voxSizeU:X}},r=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),m=h(1),p=new rt(r,m.mainMat),c=new rt(r,m.shadowMat);p.frustumCulled=!1,c.frustumCulled=!1;const x=new C(R.x+26,R.y+42,R.z-22);n.add(p),u.add(c);const g=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),b=h(1),B=new rt(g,b.mainMat),v=new rt(g,b.shadowMat);B.frustumCulled=!1,v.frustumCulled=!1;const A=new C(e.x-10,e.y+18,e.z+10);n.add(B),u.add(v);const E=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),F=h(0),T=new rt(E,F.mainMat);T.frustumCulled=!1,T.visible=!1,n.add(T);const U=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),q=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),y=[];for(let $=0;$<24;$++){const P=$%3===0,L=h(P?0:1),H=new rt(P?q:U,L.mainMat);H.frustumCulled=!1,H.visible=!1,n.add(H),y.push({mesh:H,mats:L,pos:new C,vel:new C,rot:new Vi,rotVel:new C})}let o=99;const O=new Vi,z=new Bo,Y=new $i;function W($,P,L,H){O.set(P,L,H),z.makeRotationFromEuler(O),Y.setFromMatrix4(z),$.value.copy(Y)}function D($){o=0,F.posU.value.copy($),T.visible=!0;for(let P=0;P<y.length;P++){const L=y[P],H=P/y.length*Math.PI*2+P%5*.2,X=16+P%7*5;L.pos.copy($),L.mats.posU.value.copy($),L.mesh.visible=!0,L.vel.set(Math.cos(H)*X,22+P%6*7,Math.sin(H)*X),L.rot.set(0,0,0),L.rotVel.set(3+P%4,2+P%5,4-P%3)}}function it($,P,L){if(m.posU.value.set(x.x+Math.cos($*.35)*14,x.y+Math.sin($*1.8)*3,x.z+Math.sin($*.35)*14),W(m.rotU,Math.sin($*1.4)*.08,$*.55,Math.cos($*1.1)*.06),m.voxSizeU.value=L,b.posU.value.set(A.x,A.y+Math.sin($*2.2)*3.5,A.z),W(b.rotU,$*.9,$*1.35,$*.65),b.voxSizeU.value=L,o<2.2){o+=P;const H=o<.45?.5+o*3.8:Math.max(.1,2.2-(o-.45)*2.6);T.visible=o<1.25,F.scaleU.value=H,F.voxSizeU.value=L,W(F.rotU,o*3.2,o*4.7,o*2.1);for(const X of y)X.vel.y-=55*P,X.pos.addScaledVector(X.vel,P),X.mats.posU.value.copy(X.pos),X.rot.x+=X.rotVel.x*P,X.rot.y+=X.rotVel.y*P,X.rot.z+=X.rotVel.z*P,W(X.mats.rotU,X.rot.x,X.rot.y,X.rot.z),X.mats.scaleU.value=Math.max(.4,1-o/2.6),X.mats.voxSizeU.value=L;if(o>=2.2){T.visible=!1;for(const X of y)X.mesh.visible=!1}}}function wt($){n.visible=$,u.visible=$}return{group:n,shadowGroup:u,update:it,triggerExplosion:D,setVisible:wt}}const Ni=[{id:"512",label:"512×256×512 (67M cells / Boss & 96 Rigs)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / Boss & 128 Rigs)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / Boss & 160 Rigs)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / Boss & 200 Rigs)",wx:1024,wy:256,wz:1024,vramMiB:256}],ni=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Storm (Multi-Blast)",mode:2},{id:"tide",label:"Arcane Tide (100% Pulse)",mode:3},{id:"static",label:"Static (FX Paused)",mode:0}];async function Ho(R){try{const e=await fetch(R);if(!e.ok)return null;let s;if(R.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const o=new DecompressionStream("gzip");s=await new Response(e.body.pipeThrough(o)).arrayBuffer()}else s=await e.arrayBuffer();const n=new DataView(s),u=new Uint8Array(s);if(n.getUint32(0,!0)!==1196446291||n.getUint32(4,!0)!==1)return null;const h=n.getUint32(8,!0),r=n.getUint32(12,!0),m=n.getUint32(16,!0),p=n.getUint32(20,!0),c=n.getUint32(24,!0),x=n.getUint32(28,!0);let g=32;const b=h*16,B=u.slice(g,g+b);g+=b;const v=[];for(let o=0;o<r;o++)v.push({voxelOffset:n.getUint32(g,!0),voxelCount:n.getUint32(g+4,!0),width:n.getUint32(g+8,!0),height:n.getUint32(g+12,!0),depth:n.getUint32(g+16,!0),originX:n.getUint32(g+20,!0),originY:n.getUint32(g+24,!0),originZ:n.getUint32(g+28,!0)}),g+=32;const A=m*4,E=u.slice(g,g+A);g+=A;const F=p*8,T=u.slice(g,g+F);g+=F;const U=[];for(let o=0;o<c;o++)U.push({frameCount:n.getUint32(g,!0),fps:n.getUint32(g+4,!0)}),g+=8;const q=c*x*12*16,y=u.slice(g,g+q);return{paletteBytes:B,assets:v,staticVoxelBytes:E,rigVoxelBytes:T,rigVoxelCount:p,clips:U,clipFrameBytes:y}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const Oo=`
struct FrameUniforms {
  cam_pos: vec4<f32>,      // xyz = look target, w = ortho height
  cam_angles: vec4<f32>,   // x = yaw, y = pitch, z = width, w = height
  fx_params: vec4<f32>,    // x = time_s, y = spell_radius, z = spell_strength, w = fx_mode
  spell_origin: vec4<f32>, // xz = spell epicenter, y = sun_angle, w = num_lights
  cursor_meta: vec4<f32>,  // xy = hovered voxel (x,z), z = num_craters, w = cursor_active
  world_dim: vec4<u32>,    // x = wx, y = wy, z = wz, w = bx
  brick_dim: vec4<u32>,    // x = bx, y = by, z = bz, w = 0
};

@group(0) @binding(0) var<storage, read_write> voxels: array<u32>;
@group(0) @binding(1) var<storage, read_write> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read_write> surface_y: array<i32>;
@group(0) @binding(3) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(4) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(5) var<uniform> u: FrameUniforms;

var<workgroup> s_brick_occ: array<atomic<u32>, 32>;
var<workgroup> s_prev_occ: array<u32, 32>;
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
  f = f * f * (3.0 - 2.0 * f);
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

  let wx_u = u.world_dim.x;
  let b_dim_x = u.brick_dim.x;
  let b_dim_y = u.brick_dim.y;
  let wy = i32(u.world_dim.y);
  let col_brick_base = (bz * b_dim_x + bx) * b_dim_y;

  if (tid < b_dim_y) {
    atomicStore(&s_brick_occ[tid], 0u);
    s_prev_occ[tid] = brick_occ[col_brick_base + tid];
  }
  if (tid == 0u) {
    atomicStore(&s_solid_count, 0u);
    atomicStore(&s_fx_count, 0u);
  }
  workgroupBarrier();

  let x = bx * 8u + lx;
  let z = bz * 8u + lz;
  let xz = vec2<f32>(f32(x), f32(z));
  let half_w = vec2<f32>(f32(u.world_dim.x) * 0.5, f32(u.world_dim.z) * 0.5);
  let dc = xz - half_w;
  let dist_c = length(dc);
  let scale_r = f32(u.world_dim.x) / 512.0;

  let t = u.fx_params.x;
  let spell_r = u.fx_params.y;
  let spell_amp = u.fx_params.z;
  let fx_mode = i32(round(u.fx_params.w));
  let fx_on = fx_mode > 0;

  // 1. Grand SRPG Tactical Battlefield
  let n = fbm(xz * (0.009 / max(1.0, scale_r * 0.72)));
  let fine = value_noise(xz * 0.06);
  var base_h = 16.0 + floor(n * 5.0) * 6.0 + fine * 2.5;

  let moat_r = 155.0 * scale_r;
  let moat_ring = abs(dist_c - moat_r);
  let river_cut = smoothstep(24.0 * scale_r, 6.0 * scale_r, moat_ring);
  base_h = mix(base_h, 10.0, river_cut);

  let cit_rad = 108.0 * scale_r;
  let box_d = max(abs(dc.x), abs(dc.y));
  let on_citadel = box_d < cit_rad;
  let on_wall = (box_d >= cit_rad - 8.0) && (box_d < cit_rad) && (abs(dc.x) > 18.0 && abs(dc.y) > 18.0);
  let tower_off = cit_rad - 6.0;
  let on_corner_tower = (abs(abs(dc.x) - tower_off) < 10.0) && (abs(abs(dc.y) - tower_off) < 10.0);
  let on_dais = box_d < (46.0 * scale_r);
  if (on_citadel) { base_h = 34.0; }
  if (on_dais) { base_h = 44.0; }

  let rim = smoothstep(195.0 * scale_r, 252.0 * scale_r, dist_c);
  base_h = base_h + floor(rim * 5.0) * 8.0;

  // 2. Persistent Destructible Craters
  let n_craters = clamp(i32(round(u.cursor_meta.z)), 0, 32);
  var crater_delta = 0.0;
  var crater_scorch = 0.0;
  var crater_magma = 0.0;
  var wall_blasted = false;
  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = craters[ci];
    let rad = cr.z;
    if (rad <= 0.5) { continue; }
    let d = length(xz - cr.xy);
    if (d < rad * 1.45) {
      let cu = d / rad;
      let age = max(0.0, t - cr.w);
      let heat = exp(-age * 0.08);
      if (cu < 1.0) {
        crater_delta = crater_delta - (1.0 - cu * cu) * (rad * 0.72);
        crater_scorch = max(crater_scorch, 1.0 - cu * 0.65);
        if (cu < 0.55) {
          crater_magma = max(crater_magma, (1.0 - cu / 0.55) * (0.45 + 0.55 * heat));
        }
        if (cu < 0.85) { wall_blasted = true; }
      } else {
        let rim_u = (cu - 1.0) / 0.45;
        crater_delta = crater_delta + sin(rim_u * 3.14159) * (rad * 0.16) * (0.7 + 0.6 * fine);
        crater_scorch = max(crater_scorch, (1.0 - rim_u) * 0.55);
      }
    }
  }

  // 3. Full-World GPU Dynamic FX
  var heave = 0.0;
  var ring_band = 0.0;
  var trailing_ripple = 0.0;

  if (fx_mode == 1) {
    let sp_dist = length(xz - u.spell_origin.xz);
    let wave_delta = sp_dist - spell_r;
    ring_band = exp(-(wave_delta * wave_delta) / (280.0 * scale_r));
    trailing_ripple = sin(sp_dist * 0.14 - t * 6.5) * exp(-abs(wave_delta) * (0.012 / scale_r));
    let global_pulse = sin(xz.x * 0.035 + t * 2.2) * cos(xz.y * 0.035 - t * 1.9);
    heave = (ring_band * 12.0 + trailing_ripple * 4.0 + global_pulse * 1.4) * spell_amp;
  } else if (fx_mode == 2) {
    for (var k = 0; k < 4; k = k + 1) {
      let fk = f32(k);
      let phase = fract(t * 0.34 + fk * 0.25);
      let ang = fk * 1.5708 + floor(t * 0.34 + fk * 0.25) * 1.1;
      let m_center = half_w + vec2<f32>(cos(ang), sin(ang)) * (125.0 * scale_r);
      let mr = 10.0 + phase * 185.0 * scale_r;
      let d = length(xz - m_center) - mr;
      let rb = exp(-(d * d) / (190.0 * scale_r)) * (1.0 - phase * 0.55);
      ring_band = max(ring_band, rb);
      heave = heave + rb * 14.0 * spell_amp;
      trailing_ripple = trailing_ripple + sin(length(xz - m_center) * 0.16 - t * 8.0) * exp(-abs(d) * 0.02) * 0.5;
    }
    heave = heave + trailing_ripple * 3.5 * spell_amp;
  } else if (fx_mode == 3) {
    let w1 = sin(xz.x * 0.055 + t * 4.0);
    let w2 = cos(xz.y * 0.055 - t * 3.5);
    let w3 = sin((xz.x + xz.y) * 0.035 - t * 4.8);
    ring_band = smoothstep(0.38, 0.92, max(0.0, (w1 * w2 + w3) * 0.5));
    trailing_ripple = w1 * w2;
    heave = (w1 * 4.5 + w2 * 4.5 + w3 * 5.0) * spell_amp;
  }

  let terrain_top = clamp(i32(round(base_h + crater_delta + heave)), 2, wy - 20);
  surface_y[z * wx_u + x] = terrain_top;

  var struct_top = terrain_top;
  var struct_mat = 0u;
  if (!wall_blasted) {
    if (on_corner_tower) {
      struct_top = clamp(terrain_top + 32, 2, wy - 8);
      struct_mat = 8u;
      if ((abs(abs(dc.x) - tower_off) < 6.0) && (abs(abs(dc.y) - tower_off) < 6.0)) {
        struct_top = clamp(terrain_top + 40, 2, wy - 4);
        struct_mat = 9u;
      }
    } else if (on_wall) {
      let crenel = select(11, 16, (((x / 4u + z / 4u) & 1u) == 0u));
      struct_top = clamp(terrain_top + crenel, 2, wy - 10);
      struct_mat = 8u;
    }
  }

  var water_level = 18;
  if (fx_on) {
    water_level = 18 + i32(round(sin(xz.x * 0.18 + t * 4.5) * 1.1 + ring_band * 5.0 * spell_amp));
  }

  var has_tree = false;
  var tree_top = terrain_top;
  if (!on_citadel && !wall_blasted && crater_scorch < 0.25 && river_cut < 0.2 && base_h > 22.0 && base_h < 68.0) {
    let cell = floor(xz / 15.0);
    let local_c = (xz - cell * 15.0) - vec2<f32>(7.5);
    let r = hash21(cell * 17.3);
    if (r > 0.65) {
      let rad = length(local_c);
      if (rad < 4.5) {
        has_tree = true;
        let th = 10 + i32(r * 11.0);
        tree_top = clamp(terrain_top + th - i32(rad * 2.2), terrain_top, wy - 8);
      }
    }
  }

  var has_debris = false;
  var debris_y0 = 0;
  var debris_y1 = 0;
  var debris_mat = 32u;
  if (fx_on && ring_band > 0.16 && !on_dais) {
    let dr = hash21(floor(xz / 3.0) + vec2<f32>(floor(t * 2.2) * 0.17));
    if (dr > 0.72) {
      let lift = i32(ring_band * (18.0 + dr * 32.0) * spell_amp);
      debris_y0 = clamp(struct_top + 6 + lift, 6, wy - 5);
      debris_y1 = clamp(debris_y0 + 3, 6, wy - 1);
      debris_mat = select(select(33u, 32u, dr > 0.79), 35u, dr > 0.88);
      if (fx_mode == 2 && dr > 0.76) { debris_mat = 34u; }
      has_debris = true;
    }
  }

  let crack_noise = value_noise(xz * 0.22 + vec2<f32>(t * 0.7, -t * 0.5));
  let is_ring_glow = fx_on && (ring_band > 0.58 || (ring_band > 0.20 && crack_noise > 0.64));
  let is_magma_crack = fx_on && (abs(trailing_ripple) > 0.58 && crack_noise > 0.70);

  var col_solid = 0u;
  var col_fx = 0u;
  let local_col_offset = (lz * 8u + lx) * 2u;
  let max_y_written = max(max(struct_top, water_level), max(tree_top, select(0, debris_y1, has_debris)));

  for (var by = 0u; by < b_dim_y; by = by + 1u) {
    let brick_id = col_brick_base + by;
    let word_base = brick_id * 128u + local_col_offset;

    // DIRTY-SKY OPTIMIZATION: skips writing 160+ MiB of empty sky bricks on 268M-cell tier!
    if (i32(by * 8u) >= max_y_written) {
      if (s_prev_occ[by] != 0u) {
        voxels[word_base + 0u] = 0u;
        voxels[word_base + 1u] = 0u;
      }
      continue;
    }

    var brick_nonempty = 0u;
    for (var half_y = 0u; half_y < 2u; half_y = half_y + 1u) {
      var packed = 0u;
      for (var sub = 0u; sub < 4u; sub = sub + 1u) {
        let y = i32(by * 8u + half_y * 4u + sub);
        var mat = 0u;

        if (y < terrain_top) {
          let depth = terrain_top - 1 - y;
          if (crater_magma > 0.28 && depth < 2 && crack_noise > 0.35) {
            mat = select(34u, 33u, crater_magma > 0.65);
            col_fx = col_fx + 1u;
          } else if (is_ring_glow && depth < 3) {
            if (fx_mode == 2) { mat = select(34u, 33u, ring_band > 0.75); }
            else { mat = select(32u, 35u, ring_band > 0.78); }
            col_fx = col_fx + 1u;
          } else if (is_magma_crack && depth < 2) {
            mat = 34u;
            col_fx = col_fx + 1u;
          } else if (crater_scorch > 0.35 && depth < 3) {
            mat = 2u;
          } else if (depth == 0) {
            if (on_dais) { mat = select(8u, 14u, (((x / 6u + z / 6u) & 1u) == 0u)); }
            else if (on_citadel) { mat = select(2u, 1u, (((x / 6u + z / 6u) & 1u) == 0u)); }
            else if (terrain_top <= water_level + 1) { mat = 6u; }
            else if (terrain_top > 62) { mat = 7u; }
            else { mat = select(3u, 4u, fine > 0.5); }
          } else if (depth < 4) {
            mat = select(5u, 1u, on_citadel);
          } else {
            mat = select(1u, 2u, (y & 7) == 0);
          }
        } else if (y < struct_top) {
          if (is_ring_glow && y >= struct_top - 2) { mat = 33u; col_fx = col_fx + 1u; }
          else { mat = struct_mat; }
        } else if (has_tree && y < tree_top) {
          mat = select(13u, 10u, y < terrain_top + 3);
          if (is_ring_glow) { mat = 32u; col_fx = col_fx + 1u; }
        } else if (y < water_level) {
          if (is_ring_glow && y == water_level - 1) { mat = 32u; col_fx = col_fx + 1u; }
          else { mat = select(11u, 12u, (y == water_level - 1) && (fine > 0.78)); }
        } else if (has_debris && y >= debris_y0 && y < debris_y1) {
          mat = debris_mat;
          col_fx = col_fx + 1u;
        }

        if (mat != 0u) {
          packed = packed | (mat << (sub * 8u));
          brick_nonempty = 1u;
          col_solid = col_solid + 1u;
        }
      }
      voxels[word_base + half_y] = packed;
    }

    if (brick_nonempty != 0u) {
      atomicOr(&s_brick_occ[by], 1u);
    }
  }

  atomicAdd(&s_solid_count, col_solid);
  atomicAdd(&s_fx_count, col_fx);
  workgroupBarrier();

  if (tid < b_dim_y) {
    let occ = atomicLoad(&s_brick_occ[tid]);
    brick_occ[col_brick_base + tid] = occ;
    if (occ != 0u) {
      atomicAdd(&stats[2], 1u);
    }
  }
  if (tid == 0u) {
    atomicAdd(&stats[0], atomicLoad(&s_solid_count));
    atomicAdd(&stats[1], atomicLoad(&s_fx_count));
  }
}
`,qo=`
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
  counts: vec4<u32>,
  brick_dim: vec4<u32>,
};

@group(0) @binding(0) var<storage, read> static_voxels: array<u32>;
@group(0) @binding(1) var<storage, read> rig_voxels: array<vec2<u32>>;
@group(0) @binding(2) var<storage, read> clip_frames: array<vec4<i32>>;
@group(0) @binding(3) var<storage, read> instances: array<StampInstance>;
@group(0) @binding(4) var<storage, read> surface_y: array<i32>;
@group(0) @binding(5) var<storage, read_write> voxels: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> brick_occ: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(8) var<uniform> su: StampUniforms;

fn write_voxel_atomic(wx: i32, wy: i32, wz: i32, mat: u32) {
  let w_x = i32(su.counts.z);
  let w_y = i32(su.counts.w);
  let w_z = i32(su.brick_dim.w);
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

  var old_val = atomicLoad(&voxels[word_idx]);
  for (var tries = 0; tries < 16; tries = tries + 1) {
    let new_val = (old_val & ~mask) | shifted;
    let res = atomicCompareExchangeWeak(&voxels[word_idx], old_val, new_val);
    if (res.exchanged) { break; }
    old_val = res.old_value;
  }
  if (atomicLoad(&brick_occ[brick_id]) == 0u) {
    atomicOr(&brick_occ[brick_id], 1u);
  }
}

fn rotate_xz(x: i32, z: i32, rot4: u32) -> vec2<i32> {
  if (rot4 == 1u) { return vec2<i32>(-z, x); }
  if (rot4 == 2u) { return vec2<i32>(-x, -z); }
  if (rot4 == 3u) { return vec2<i32>(z, -x); }
  return vec2<i32>(x, z);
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

  let rot4 = inst.rot_and_scale & 3u;
  let scale_div = max(1, i32((inst.rot_and_scale >> 8u) & 0xFFu));
  let cx = i32((inst.rot_and_scale >> 16u) & 0xFFu);
  let cz = i32((inst.rot_and_scale >> 24u) & 0xFFu);

  let wx_u = su.counts.z;
  let ax = clamp(inst.pos_x, 0, i32(wx_u) - 1);
  let az = clamp(inst.pos_z, 0, i32(su.brick_dim.w) - 1);
  let base_y = surface_y[u32(az) * wx_u + u32(ax)] + inst.pos_y_off;

  var lx = 0;
  var ly = 0;
  var lz = 0;
  var mat = 0u;

  if (inst.kind == 0u) {
    let p = static_voxels[inst.voxel_offset + vid];
    lx = i32(p & 0xFFu) - cx;
    ly = i32((p >> 8u) & 0xFFu);
    lz = i32((p >> 16u) & 0xFFu) - cz;
    mat = (p >> 24u) & 0xFFu;
  } else {
    let rw = rig_voxels[inst.voxel_offset + vid];
    lx = i32(rw.x & 0xFFu) - 128;
    ly = i32((rw.x >> 8u) & 0xFFu);
    lz = i32((rw.x >> 16u) & 0xFFu) - 128;
    let part_id = (rw.x >> 24u) & 0xFFu;

    let team = inst.anim_packed & 0xFFu;
    let clip_id = (inst.anim_packed >> 8u) & 0xFFu;
    let frame_id = (inst.anim_packed >> 16u) & 0xFFu;

    if (team == 0u) { mat = rw.y & 0xFFu; }
    else if (team == 1u) { mat = (rw.y >> 8u) & 0xFFu; }
    else { mat = (rw.y >> 16u) & 0xFFu; }

    if (part_id < 12u) {
      let cf_idx = (clip_id * 8u + frame_id) * 12u + part_id;
      let off = clip_frames[cf_idx];
      lx = lx + off.x; ly = ly + off.y; lz = lz + off.z;
    }
  }

  if (scale_div > 1) {
    lx = lx / scale_div; ly = ly / scale_div; lz = lz / scale_div;
  }

  let rxz = rotate_xz(lx, lz, rot4);
  write_voxel_atomic(inst.pos_x + rxz.x, base_y + ly, inst.pos_z + rxz.y, mat);

  if (lid.x == 0u) {
    let rem = min(128u, inst.voxel_count - wg_id.x * 128u);
    atomicAdd(&stats[3], rem);
  }
}
`,No=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
  cursor_meta: vec4<f32>,
  world_dim: vec4<u32>,
  brick_dim: vec4<u32>,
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
@group(0) @binding(5) var hdr_image: texture_storage_2d<rgba16float, write>;
@group(0) @binding(6) var<uniform> u: FrameUniforms;

struct HitInfo {
  mat: u32,
  cell: vec3<i32>,
  normal: vec3<i32>,
  t: f32,
};

fn sample_voxel(p: vec3<i32>) -> u32 {
  let wx = i32(u.world_dim.x);
  let wy = i32(u.world_dim.y);
  let wz = i32(u.world_dim.z);
  if (p.x < 0 || p.y < 0 || p.z < 0 || p.x >= wx || p.y >= wy || p.z >= wz) { return 0u; }
  let bx = u32(p.x) >> 3u;
  let by = u32(p.y) >> 3u;
  let bz = u32(p.z) >> 3u;
  let brick_id = (bz * u.brick_dim.x + bx) * u.brick_dim.y + by;
  if (brick_occ[brick_id] == 0u) { return 0u; }
  let lx = u32(p.x) & 7u;
  let ly = u32(p.y) & 7u;
  let lz = u32(p.z) & 7u;
  let word = voxels[brick_id * 128u + (lz * 8u + lx) * 2u + (ly >> 2u)];
  return (word >> ((ly & 3u) * 8u)) & 0xFFu;
}

fn brick_is_solid(b: vec3<i32>) -> bool {
  if (b.x < 0 || b.y < 0 || b.z < 0 ||
      b.x >= i32(u.brick_dim.x) || b.y >= i32(u.brick_dim.y) || b.z >= i32(u.brick_dim.z)) {
    return false;
  }
  let brick_id = (u32(b.z) * u.brick_dim.x + u32(b.x)) * u.brick_dim.y + u32(b.y);
  return brick_occ[brick_id] != 0u;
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
  let inv_rd = 1.0 / safe_rd;
  let t0 = (vec3<f32>(0.0) - ro) * inv_rd;
  let t1 = (wdim_f - ro) * inv_rd;
  let tmin = min(t0, t1);
  let tmax = max(t0, t1);
  let t_enter = max(max(tmin.x, tmin.y), max(tmin.z, 0.0));
  let t_exit = min(min(tmax.x, tmax.y), min(tmax.z, max_dist));
  if (t_enter >= t_exit) { return res; }

  let pos = ro + rd * (t_enter + 0.001);
  let step_dir = vec3<i32>(
    select(-1, 1, rd.x >= 0.0),
    select(-1, 1, rd.y >= 0.0),
    select(-1, 1, rd.z >= 0.0)
  );
  let step_pos_f = vec3<f32>(
    select(0.0, 1.0, step_dir.x > 0),
    select(0.0, 1.0, step_dir.y > 0),
    select(0.0, 1.0, step_dir.z > 0)
  );
  let step_pos_i = vec3<i32>(
    select(0, 1, step_dir.x > 0),
    select(0, 1, step_dir.y > 0),
    select(0, 1, step_dir.z > 0)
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
  for (var iter = 0; iter < max_steps; iter = iter + 1) {
    if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
    let b = cell >> vec3<u32>(3u);
    if (!brick_is_solid(b)) {
      let b_bound = vec3<f32>((b + step_pos_i) * 8);
      let bt = (b_bound - ro) * inv_rd;
      let t_jump = min(min(bt.x, bt.y), bt.z);
      if (t_jump >= t_exit) { break; }
      if (bt.x <= bt.y && bt.x <= bt.z) { last_normal = vec3<i32>(-step_dir.x, 0, 0); }
      else if (bt.y <= bt.z) { last_normal = vec3<i32>(0, -step_dir.y, 0); }
      else { last_normal = vec3<i32>(0, 0, -step_dir.z); }
      let npos = ro + rd * (t_jump + 0.002);
      cell = vec3<i32>(floor(npos));
      if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
          cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
      t_max = (vec3<f32>(cell) + step_pos_f - ro) * inv_rd;
      cur_t = t_jump;
      continue;
    }

    let mat = sample_voxel(cell);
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
  let v_fade = smoothstep(y_max, y_min + 20.0, p.y);
  return col * ((core + halo) * v_fade * strength);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = i32(u.cam_angles.z);
  let H = i32(u.cam_angles.w);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let uv = (vec2<f32>(f32(px.x), f32(px.y)) + vec2<f32>(0.5)) / vec2<f32>(f32(W), f32(H));
  var ndc = uv * 2.0 - vec2<f32>(1.0);
  ndc.y = -ndc.y;
  let aspect = f32(W) / max(1.0, f32(H));

  let yaw = u.cam_angles.x;
  let pitch = u.cam_angles.y;
  let forward = normalize(vec3<f32>(cos(pitch) * cos(yaw), -sin(pitch), cos(pitch) * sin(yaw)));
  let right = normalize(cross(forward, vec3<f32>(0.0, 1.0, 0.0)));
  let up = cross(right, forward);

  let ortho_h = u.cam_pos.w;
  let cam_back = f32(u.world_dim.x) * 1.05;
  let ro = u.cam_pos.xyz
         - forward * cam_back
         + right * (ndc.x * ortho_h * 0.5 * aspect)
         + up * (ndc.y * ortho_h * 0.5);
  let rd = forward;

  let max_dist = f32(u.world_dim.x) * 2.5;
  let hit = trace_world(ro, rd, max_dist, 720);

  let sky = pow(mix(vec3<f32>(0.05, 0.08, 0.16), vec3<f32>(0.16, 0.25, 0.44), clamp(1.0 - uv.y, 0.0, 1.0)), vec3<f32>(2.2));
  var hdr_color = sky;
  var bloom_mask = 0.0;

  if (hit.mat != 0u) {
    let pal_entry = palette[hit.mat];
    let speck = fract(sin(dot(vec3<f32>(hit.cell), vec3<f32>(12.9898, 78.233, 37.719))) * 43758.5453);
    let speck_amp = select(0.11, 0.04, hit.mat >= 64u);
    let albedo = pow(max(pal_entry.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) * (1.0 - speck_amp * 0.5 + speck * speck_amp);
    let emissive = pal_entry.w;

    if (emissive > 0.9) {
      hdr_color = albedo * (emissive * 2.15);
      bloom_mask = 0.85;
    } else {
      let n = vec3<f32>(hit.normal);
      let wp = vec3<f32>(hit.cell) + vec3<f32>(0.5);
      let sun_a = u.spell_origin.y;
      let sun_dir = normalize(vec3<f32>(cos(sun_a) * 0.72, 0.84, sin(sun_a) * 0.72));
      let ndl = max(dot(n, sun_dir), 0.0);

      var shadow = 1.0;
      if (ndl > 0.01) {
        let sh = trace_world(wp + n * 0.55, sun_dir, 200.0, 220);
        if (sh.mat != 0u) { shadow = 0.30; }
      }

      let ao = voxel_ao(hit.cell, hit.normal);

      var dyn_light = vec3<f32>(0.0);
      let n_lights = clamp(i32(round(u.spell_origin.w)), 0, 16);
      for (var li = 0; li < n_lights; li = li + 1) {
        let lpos = lights[li].pos_radius.xyz;
        let lrad = lights[li].pos_radius.w;
        let to_l = lpos - wp;
        let d2 = dot(to_l, to_l);
        if (d2 < lrad * lrad) {
          let d = sqrt(max(d2, 0.001));
          var att = 1.0 - d / lrad;
          att = att * att;
          let lndl = max(dot(n, to_l / d), 0.0) * 0.75 + 0.25;
          dyn_light = dyn_light + lights[li].color_intensity.rgb * (lights[li].color_intensity.w * att * lndl);
        }
      }

      var spell_glow = vec3<f32>(0.0);
      let fx_mode = i32(round(u.fx_params.w));
      if (fx_mode > 0) {
        let scale_r = f32(u.world_dim.x) / 512.0;
        let d_ring = abs(length(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.spell_origin.xz) - u.fx_params.y);
        let g = exp(-(d_ring * d_ring) / (950.0 * scale_r)) * u.fx_params.z;
        let glow_col = select(vec3<f32>(0.18, 0.78, 1.0), vec3<f32>(1.0, 0.45, 0.14), fx_mode == 2);
        spell_glow = glow_col * g * (0.45 + 0.55 * max(n.y, 0.0));
      }

      let ambient = mix(vec3<f32>(0.045, 0.065, 0.13), vec3<f32>(0.15, 0.20, 0.30), n.y * 0.5 + 0.5);
      let sun_col = vec3<f32>(1.85, 1.66, 1.38) * ndl * shadow;
      hdr_color = albedo * (ambient + sun_col + dyn_light * 1.15) * ao + albedo * (spell_glow * 1.4 + vec3<f32>(emissive * 1.6));
      if (emissive > 0.25) { bloom_mask = emissive * 0.8; }

      // REAL-TIME RAYMARCHED WATER REFLECTIONS (mat == 11)
      if (hit.mat == 11u && hit.normal.y > 0) {
        let t = u.fx_params.x;
        let ripple = sin(wp.x * 0.35 + t * 3.8) * cos(wp.z * 0.35 - t * 3.2) * 0.055;
        let wn = normalize(vec3<f32>(ripple, 1.0, -ripple * 0.8));
        let rdir = normalize(reflect(rd, wn));
        let rhit = trace_world(wp + vec3<f32>(0.0, 0.8, 0.0), rdir, 140.0, 96);
        var refl = sky * 1.25;
        if (rhit.mat != 0u) {
          let rpal = palette[rhit.mat];
          let rlin = pow(max(rpal.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
          let rndl = max(dot(vec3<f32>(rhit.normal), sun_dir), 0.25);
          refl = select(rlin * (0.25 + 1.25 * rndl), rlin * rpal.w * 2.0, rpal.w > 0.5);
        }
        let fresnel = clamp(0.30 + 0.42 * pow(1.0 - max(dot(-rd, wn), 0.0), 3.0), 0.24, 0.70);
        hdr_color = mix(hdr_color, refl, fresnel);
      }

      // Glowing tactical SRPG hover cursor ring!
      if (u.cursor_meta.w > 0.5) {
        let cd = abs(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.cursor_meta.xy);
        let box_c = max(cd.x, cd.y);
        if (box_c >= 7.0 && box_c <= 9.0) {
          hdr_color = hdr_color + vec3<f32>(0.25, 1.45, 1.85);
          bloom_mask = 1.0;
        }
      }
    }
  }

  // VOLUMETRIC ARCANE SKY BEAMS (depth-occluded!)
  let t = u.fx_params.x;
  let wy_f = f32(u.world_dim.y);
  let half_w = vec2<f32>(f32(u.world_dim.x) * 0.5, f32(u.world_dim.z) * 0.5);
  let boss_pulse = 0.28 + 0.12 * sin(t * 2.8);
  hdr_color = hdr_color + eval_volumetric_beam(ro, rd, hit.t, half_w, 12.0, 44.0, wy_f, vec3<f32>(1.0, 0.78, 0.28), boss_pulse);

  let n_craters = clamp(i32(round(u.cursor_meta.z)), 0, 32);
  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = craters[ci];
    let age = max(0.0, t - cr.w);
    if (age < 3.5 && cr.z > 0.5) {
      let fade = exp(-age * 1.15);
      let bcol = select(vec3<f32>(1.35, 0.52, 0.14), vec3<f32>(0.22, 0.95, 1.25), (ci & 1) == 0);
      let b = eval_volumetric_beam(ro, rd, hit.t, cr.xy, cr.z * 0.45, 10.0, wy_f, bcol, fade * 1.35);
      hdr_color = hdr_color + b;
      bloom_mask = max(bloom_mask, length(b) * 0.5);
    }
  }

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
}
`,Xo=`
@group(0) @binding(0) var hdr_in: texture_2d<f32>;
@group(0) @binding(1) var out_image: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> params: vec4<f32>; // x=W, y=H, z=bloom_strength, w=exposure

fn aces_tonemap(x: vec3<f32>) -> vec3<f32> {
  return clamp((x * (2.51 * x + vec3<f32>(0.03))) / (x * (2.43 * x + vec3<f32>(0.59)) + vec3<f32>(0.14)), vec3<f32>(0.0), vec3<f32>(1.0));
}

fn bright_sample(p: vec2<i32>, lim: vec2<i32>) -> vec3<f32> {
  let cp = clamp(p, vec2<i32>(0), lim);
  let v = textureLoad(hdr_in, cp, 0);
  let luma = dot(v.rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
  let thresh = max(0.0, luma - 1.15);
  let w = clamp(max(v.a * 0.55, thresh), 0.0, 1.8);
  return v.rgb * w;
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = i32(params.x);
  let H = i32(params.y);
  let px = vec2<i32>(i32(gid.x), i32(gid.y));
  if (px.x >= W || px.y >= H) { return; }

  let lim = vec2<i32>(W - 1, H - 1);
  let base = textureLoad(hdr_in, px, 0).rgb;

  var bloom = vec3<f32>(0.0);
  bloom = bloom + bright_sample(px + vec2<i32>(  3,  0), lim) * 0.12;
  bloom = bloom + bright_sample(px + vec2<i32>( -3,  0), lim) * 0.12;
  bloom = bloom + bright_sample(px + vec2<i32>(  0,  3), lim) * 0.12;
  bloom = bloom + bright_sample(px + vec2<i32>(  0, -3), lim) * 0.12;

  bloom = bloom + bright_sample(px + vec2<i32>(  7,  7), lim) * 0.08;
  bloom = bloom + bright_sample(px + vec2<i32>( -7,  7), lim) * 0.08;
  bloom = bloom + bright_sample(px + vec2<i32>(  7, -7), lim) * 0.08;
  bloom = bloom + bright_sample(px + vec2<i32>( -7, -7), lim) * 0.08;

  bloom = bloom + bright_sample(px + vec2<i32>( 13,  0), lim) * 0.05;
  bloom = bloom + bright_sample(px + vec2<i32>(-13,  0), lim) * 0.05;
  bloom = bloom + bright_sample(px + vec2<i32>(  0, 13), lim) * 0.05;
  bloom = bloom + bright_sample(px + vec2<i32>(  0,-13), lim) * 0.05;

  var col = (base + bloom * params.z) * params.w;
  col = aces_tonemap(col);
  col = pow(col, vec3<f32>(1.0 / 2.2));
  textureStore(out_image, px, vec4<f32>(col, 1.0));
}
`,Yo=`
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var src_samp: sampler;

struct VSOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VSOut {
  var p = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -3.0),
    vec2<f32>( 3.0,  1.0),
    vec2<f32>(-1.0,  1.0)
  );
  let xy = p[vi];
  var out: VSOut;
  out.pos = vec4<f32>(xy, 0.0, 1.0);
  out.uv = vec2<f32>((xy.x + 1.0) * 0.5, (1.0 - xy.y) * 0.5);
  return out;
}

@fragment
fn fs(in: VSOut) -> @location(0) vec4<f32> {
  return textureSample(src_tex, src_samp, in.uv);
}
`;function ye(R,e,s,n){return(R&3|(e&255)<<8|(s&255)<<16|(n&255)<<24)>>>0}function Zo(R,e,s){return(R&255|(e&255)<<8|(s&255)<<16)>>>0}class di{constructor(e,s,n,u,h,r,m,p,c,x,g,b){_(this,"canvas");_(this,"adapterName");_(this,"maxStorageMiB");_(this,"availableTiers");_(this,"hasRealAssets");_(this,"device");_(this,"context");_(this,"canvasFormat");_(this,"fxPipe");_(this,"stampPipe");_(this,"renderPipe");_(this,"bloomPipe");_(this,"blitPipe");_(this,"sampler");_(this,"pack");_(this,"uniformBuf");_(this,"stampUniformBuf");_(this,"postUniformBuf");_(this,"statsBuf");_(this,"statsReadBuf");_(this,"paletteBuf");_(this,"staticVoxBuf");_(this,"rigVoxBuf");_(this,"clipFramesBuf");_(this,"instancesBuf");_(this,"lightsBuf");_(this,"cratersBuf");_(this,"statsZero",new Uint32Array(4));_(this,"statsPending",!1);_(this,"voxelBuf");_(this,"brickBuf");_(this,"heightBuf");_(this,"hdrTex");_(this,"outTex");_(this,"fxBindGroup");_(this,"stampBindGroup");_(this,"renderBindGroup");_(this,"bloomBindGroup");_(this,"blitBindGroup");_(this,"texW",0);_(this,"texH",0);_(this,"tierIdx",0);_(this,"fxPresetIdx",0);_(this,"uniformF32",new Float32Array(28));_(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));_(this,"stampUniformU32",new Uint32Array(8));_(this,"postUniformF32",new Float32Array(4));_(this,"instancesBufCpu",new Int32Array(256*8));_(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));_(this,"lightsBufCpu",new Float32Array(128));_(this,"cratersBufCpu",new Float32Array(128));_(this,"craters",[]);_(this,"craterRing",0);_(this,"cursorX",256);_(this,"cursorZ",256);_(this,"cursorActive",!1);_(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=s,this.context=n,this.canvasFormat=u,this.adapterName=h,this.maxStorageMiB=r,this.pack=b,this.hasRealAssets=b!==null,this.availableTiers=Ni.filter(v=>v.vramMiB<=r),this.availableTiers.length===0&&(this.availableTiers=[Ni[0]]),this.fxPipe=m,this.stampPipe=p,this.renderPipe=c,this.bloomPipe=x,this.blitPipe=g,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:112,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const B=(v,A)=>{const E=v&&v.byteLength>0?v.byteLength:A,F=s.createBuffer({size:E,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return v&&v.byteLength>0&&s.queue.writeBuffer(F,0,v.buffer,v.byteOffset,v.byteLength),F};this.paletteBuf=B(b?b.paletteBytes:null,4096),this.staticVoxBuf=B(b?b.staticVoxelBytes:null,64),this.rigVoxBuf=B(b?b.rigVoxelBytes:null,64),this.clipFramesBuf=B(b?b.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:256*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(e){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[s,n]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),Ho("./srpg_pack.bin.gz")]);if(!s)return null;const u=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),h=Math.min(s.limits.maxBufferSize,256*1024*1024),r=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:u,maxBufferSize:h,maxStorageBuffersPerShaderStage:Math.max(8,Math.min(s.limits.maxStorageBuffersPerShaderStage,10))}}),m=e.getContext("webgpu");if(!m)return null;const p=navigator.gpu.getPreferredCanvasFormat();m.configure({device:r,format:p,alphaMode:"opaque"});const c=s.info,x=(c==null?void 0:c.description)||(c==null?void 0:c.device)||(c==null?void 0:c.vendor)||"WebGPU Hardware",g=Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024)),b=r.createShaderModule({code:Oo}),B=r.createShaderModule({code:qo}),v=r.createShaderModule({code:No}),A=r.createShaderModule({code:Xo}),E=r.createShaderModule({code:Yo}),F=r.createComputePipeline({layout:"auto",compute:{module:b,entryPoint:"main"}}),T=r.createComputePipeline({layout:"auto",compute:{module:B,entryPoint:"main"}}),U=r.createComputePipeline({layout:"auto",compute:{module:v,entryPoint:"main"}}),q=r.createComputePipeline({layout:"auto",compute:{module:A,entryPoint:"main"}}),y=r.createRenderPipeline({layout:"auto",vertex:{module:E,entryPoint:"vs"},fragment:{module:E,entryPoint:"fs",targets:[{format:p}]},primitive:{topology:"triangle-list"}});return new di(e,r,m,p,x,g,F,T,U,q,y,n)}catch(s){return console.warn("[webgpu] Init failed, falling back to WebGL2:",s),null}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return ni[this.fxPresetIdx]}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}setTierById(e){const s=this.availableTiers.findIndex(n=>n.id===e);return s<0?!1:(this.setTier(s),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const s=this.tier,n=s.wx>>>3,u=s.wy>>>3,h=s.wz>>>3,r=n*u*h,m=r*512,p=r*4,c=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:c,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterRing=0,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:r,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((m+p+c)/(1024*1024)*10)/10,craterCount:0},this.rebuildBindGroups()}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%ni.length,this.fxPreset}setFxPreset(e){const s=ni.findIndex(n=>n.id===e);s>=0&&(this.fxPresetIdx=s)}screenToGround(e,s,n,u=34){const h=Math.cos(e.pitch),r=Math.sin(e.pitch),m=Math.cos(e.yaw),p=Math.sin(e.yaw),c=h*m,x=-r,g=h*p,b=-p,B=m,v=-B*x,A=B*c-b*g,E=b*x,F=this.texW/Math.max(1,this.texH),T=e.orthoH*.5,U=this.tier.wx*1.05,q=e.camX-c*U+b*(s*T*F)+v*(n*T),y=e.camY-x*U+A*(n*T),o=e.camZ-g*U+B*(s*T*F)+E*(n*T),O=x<-.01?(u-y)/x:U,z=Math.max(8,Math.min(this.tier.wx-8,q+c*O)),Y=Math.max(8,Math.min(this.tier.wz-8,o+g*O));return[z,Y]}setCursor(e,s,n){this.cursorX=e,this.cursorZ=s,this.cursorActive=n}addCrater(e,s,n,u){const h={cx:e,cz:s,radius:n,bornTimeS:u};this.craters.length<32?this.craters.push(h):this.craters[this.craterRing%32]=h,this.craterRing++,this.lastStats.craterCount=this.craters.length}clearCraters(){this.craters=[],this.craterRing=0,this.lastStats.craterCount=0}resize(e,s){const n=Math.min(window.devicePixelRatio||1,1.5),u=Math.max(64,Math.floor(e*n)),h=Math.max(64,Math.floor(s*n));u===this.texW&&h===this.texH||(this.texW=u,this.texH=h,this.canvas.width=u,this.canvas.height=h,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.outTex&&this.outTex.destroy(),this.hdrTex=this.device.createTexture({size:[u,h,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.outTex=this.device.createTexture({size:[u,h,1],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}rebuildBindGroups(){const e=this.hdrTex.createView(),s=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.uniformBuf}}]}),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.voxelBuf}},{binding:6,resource:{buffer:this.brickBuf}},{binding:7,resource:{buffer:this.statsBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:e},{binding:6,resource:{buffer:this.uniformBuf}}]}),this.bloomBindGroup=this.device.createBindGroup({layout:this.bloomPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:s},{binding:2,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,s=Math.min(32,this.craters.length);for(let n=0;n<s;n++){const u=this.craters[n];e[n*4+0]=u.cx,e[n*4+1]=u.cz,e[n*4+2]=u.radius,e[n*4+3]=u.bornTimeS}s>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,s*16)}buildAndUploadInstances(e){const s=this.pack;if(!s)return{count:0,maxVox:0};const n=this.tier,u=n.wx>>>1,h=n.wz>>>1,r=n.wx/512,m=n.wy>=256?1:2,p=n.id==="268m"?200:n.id==="1024"?160:n.id==="768"?128:96,c=this.instancesBufCpu,x=this.instancesBufU32;let g=0,b=s.rigVoxelCount;const B=(o,O,z,Y,W,D,it,wt)=>{const $=g*8;c[$+0]=o|0,c[$+1]=O|0,c[$+2]=z|0,x[$+3]=Y>>>0,x[$+4]=W>>>0,x[$+5]=D>>>0,x[$+6]=it>>>0,x[$+7]=wt>>>0,it>b&&(b=it),g++},v=s.assets[0];B(u,0,h,ye(2,m,v.originX,v.originZ),0,v.voxelOffset,v.voxelCount,0);const A=s.assets[1],E=Math.round(Math.sin(e*2.5)*4+5),F=Math.round(36*r);B(u-F,E,h-F,ye(0,m,A.originX,A.originZ),0,A.voxelOffset,A.voxelCount,0),B(u+F,E,h-F,ye(3,m,A.originX,A.originZ),0,A.voxelOffset,A.voxelCount,0);const T=s.assets[2],U=Math.round(40*r);B(u-Math.round(28*r),0,h+U,ye(2,m,T.originX,T.originZ),0,T.voxelOffset,T.voxelCount,0),B(u+Math.round(28*r),0,h+U,ye(2,m,T.originX,T.originZ),0,T.voxelOffset,T.voxelCount,0);const q=Math.min(48,Math.floor(p/3)),y=p-q;for(let o=0;o<p;o++){const O=o<q,W=(O?o:o-q)/(O?q:y)*Math.PI*2,D=O?(76+o%2*14)*r:(188+o%3*18)*r,it=Math.round(u+Math.cos(W)*D),wt=Math.round(h+Math.sin(W)*D),$=o%7===0?2:o%2===0?0:1,P=O?2+o%2:o%2,L=s.clips[P%s.clips.length],H=Math.floor(e*(L.fps||8)+o*.7)%Math.max(1,L.frameCount);B(it,0,wt,ye(o%4,2,0,0),1,0,s.rigVoxelCount,Zo($,P,H))}return this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,g*32),this.stampUniformU32[0]=g,this.stampUniformU32[1]=b,this.stampUniformU32[2]=n.wx,this.stampUniformU32[3]=n.wy,this.stampUniformU32[4]=n.wx>>>3,this.stampUniformU32[5]=n.wy>>>3,this.stampUniformU32[6]=n.wz>>>3,this.stampUniformU32[7]=n.wz,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:g,maxVox:b}}buildAndUploadLights(e){const s=this.tier,n=s.wx*.5,u=s.wz*.5,h=s.wx/512,r=this.lightsBufCpu;let m=0;const p=(g,b,B,v,A,E,F,T)=>{const U=m*8;r[U+0]=g,r[U+1]=b,r[U+2]=B,r[U+3]=v,r[U+4]=A,r[U+5]=E,r[U+6]=F,r[U+7]=T,m++};p(n,130,u,135*h,1,.78,.25,1.45),p(n-36*h,95,u-36*h,90*h,.15,.92,1,1.3),p(n+36*h,95,u-36*h,90*h,.15,.92,1,1.3);const c=1.2+Math.sin(e*9)*.15,x=102*h;p(n-x,82,u-x,95*h,1,.45,.12,c),p(n+x,82,u-x,95*h,1,.45,.12,c),p(n-x,82,u+x,95*h,1,.45,.12,c),p(n+x,82,u+x,95*h,1,.45,.12,c);for(let g=0;g<9;g++){const b=e*(.65+g%3*.22)+g*.69813,B=(75+g%3*48)*h,v=n+Math.cos(b)*B,A=u+Math.sin(b)*B,E=64+Math.sin(e*2.5+g)*20,F=g%3===0?[.18,.92,1]:g%3===1?[.95,.25,1]:[1,.68,.15];p(v,E,A,80*h,F[0],F[1],F[2],1.2)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(e,s,n,u,h,r,m){const p=this.tier,c=this.uniformF32,x=this.uniformU32;c[0]=e.camX,c[1]=e.camY,c[2]=e.camZ,c[3]=e.orthoH,c[4]=e.yaw,c[5]=e.pitch,c[6]=this.texW,c[7]=this.texH,c[8]=s,c[9]=h,c[10]=r,c[11]=m!==void 0?m:this.fxPreset.mode,c[12]=n,c[13]=.65,c[14]=u,c[15]=16,c[16]=this.cursorX,c[17]=this.cursorZ,c[18]=this.craters.length,c[19]=this.cursorActive?1:0,x[20]=p.wx,x[21]=p.wy,x[22]=p.wz,x[23]=p.wx>>>3,x[24]=p.wx>>>3,x[25]=p.wy>>>3,x[26]=p.wz>>>3,x[27]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,112),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.42,this.postUniformF32[3]=1.12,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(e,s,n,u,h,r,m,p){const c=this.tier;this.writeUniforms(e,s,n,u,h,r),this.buildAndUploadLights(s),this.buildAndUploadCraters();const{count:x,maxVox:g}=this.buildAndUploadInstances(s),b=this.device.createCommandEncoder(),B=p&&m&&!this.statsPending;if(m){B&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const v=b.beginComputePass();if(v.setPipeline(this.fxPipe),v.setBindGroup(0,this.fxBindGroup),v.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),v.end(),x>0&&g>0){const A=b.beginComputePass();A.setPipeline(this.stampPipe),A.setBindGroup(0,this.stampBindGroup),A.dispatchWorkgroups(g+127>>>7,x,1),A.end()}B&&b.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const v=b.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderBindGroup),v.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),v.end()}{const v=b.beginComputePass();v.setPipeline(this.bloomPipe),v.setBindGroup(0,this.bloomBindGroup),v.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),v.end()}{const v=this.context.getCurrentTexture().createView(),A=b.beginRenderPass({colorAttachments:[{view:v,loadOp:"clear",clearValue:{r:.06,g:.09,b:.17,a:1},storeOp:"store"}]});A.setPipeline(this.blitPipe),A.setBindGroup(0,this.blitBindGroup),A.draw(3),A.end()}this.device.queue.submit([b.finish()]),B&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const v=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=v[0],this.lastStats.fxVoxels=v[1],this.lastStats.activeBricks=v[2],this.lastStats.stampedVoxels=v[3],this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const s=this.tierIdx,n=this.fxPresetIdx;this.fxPresetIdx=0;const u=[`--- WebGPU 4-Pass HDR Bloom + Reflections + Dirty-Sky Skip Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Real Bosses & Rigs`];for(let h=0;h<this.availableTiers.length;h++){this.setTier(h);const r=this.tier,m={camX:r.wx*.5,camY:r.wy>=256?85:50,camZ:r.wz*.5,orthoH:r.wx*.48,yaw:.7854,pitch:.48};this.addCrater(r.wx*.36,r.wz*.62,24,.9),this.addCrater(r.wx*.66,r.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:p,maxVox:c}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(m,1.4,r.wx*.5,r.wz*.5,r.wx*.25,1,1);{const U=this.device.createCommandEncoder(),q=U.beginComputePass();if(q.setPipeline(this.fxPipe),q.setBindGroup(0,this.fxBindGroup),q.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),q.end(),p>0){const y=U.beginComputePass();y.setPipeline(this.stampPipe),y.setBindGroup(0,this.stampBindGroup),y.dispatchWorkgroups(c+127>>>7,p,1),y.end()}if(U.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([U.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const y=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=y[0],this.lastStats.fxVoxels=y[1],this.lastStats.activeBricks=y[2],this.lastStats.stampedVoxels=y[3],this.statsReadBuf.unmap()}}const x=async(U,q)=>{for(let o=0;o<3;o++){this.writeUniforms(m,1+o*.016,r.wx*.5,r.wz*.5,60+o*12,1,1);const O=this.device.createCommandEncoder();if(U&1){const z=O.beginComputePass();z.setPipeline(this.fxPipe),z.setBindGroup(0,this.fxBindGroup),z.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),z.end()}if(U&2&&p>0){const z=O.beginComputePass();z.setPipeline(this.stampPipe),z.setBindGroup(0,this.stampBindGroup),z.dispatchWorkgroups(c+127>>>7,p,1),z.end()}if(U&4){const z=O.beginComputePass();z.setPipeline(this.renderPipe),z.setBindGroup(0,this.renderBindGroup),z.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),z.end()}if(U&8){const z=O.beginComputePass();z.setPipeline(this.bloomPipe),z.setBindGroup(0,this.bloomBindGroup),z.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),z.end()}this.device.queue.submit([O.finish()]),await this.device.queue.onSubmittedWorkDone()}const y=[];for(let o=0;o<q;o++){const O=o%30/30;this.writeUniforms({...m,yaw:.7854+O*.4},1+o*.016,r.wx*.5,r.wz*.5,25+O*r.wx*.42,1,1);const z=performance.now(),Y=this.device.createCommandEncoder();if(U&1){const W=Y.beginComputePass();W.setPipeline(this.fxPipe),W.setBindGroup(0,this.fxBindGroup),W.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),W.end()}if(U&2&&p>0){const W=Y.beginComputePass();W.setPipeline(this.stampPipe),W.setBindGroup(0,this.stampBindGroup),W.dispatchWorkgroups(c+127>>>7,p,1),W.end()}if(U&4){const W=Y.beginComputePass();W.setPipeline(this.renderPipe),W.setBindGroup(0,this.renderBindGroup),W.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),W.end()}if(U&8){const W=Y.beginComputePass();W.setPipeline(this.bloomPipe),W.setBindGroup(0,this.bloomBindGroup),W.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),W.end()}this.device.queue.submit([Y.finish()]),await this.device.queue.onSubmittedWorkDone(),y.push(performance.now()-z)}return y.sort((o,O)=>o-O),y[Math.floor(y.length/2)]},g=await x(1,16),b=await x(2,16),B=await x(4,16),v=await x(8,16),A=await x(15,20),E=(this.lastStats.solidVoxels/1e6).toFixed(1),F=(this.lastStats.stampedVoxels/1e6).toFixed(2),T=`${r.wx}×${r.wy}×${r.wz} (${E}M+${F}M char, ${r.vramMiB}MiB): FX=${g.toFixed(2)}ms Stamp=${b.toFixed(2)}ms Render=${B.toFixed(2)}ms Bloom=${v.toFixed(2)}ms Full=${A.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,A))} fps)`;u.push(T),console.log("[webgpu-bench]",T),e(u.join(`
`))}return this.setTier(s),this.fxPresetIdx=n,u.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const Xi=new C(.3,.8,.55).normalize(),Ko=new C(.8,.45,-.25).normalize();function jo(R,e){let s=(R-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function Qo(){const R=document.getElementById("loading"),e=document.getElementById("hud"),s=document.getElementById("drawer"),n=document.getElementById("camera-dock"),u=document.getElementById("stats"),h=document.getElementById("pill-fps"),r=document.getElementById("pill-scene"),m=document.getElementById("pill-mode"),p=document.getElementById("inspect-banner"),c=document.getElementById("inspect-frame"),x=document.getElementById("compass"),g=document.getElementById("compass-needle"),b=document.getElementById("compass-pitch"),B=[0,1,2,3].map(t=>document.getElementById(`c-${t}`)),v=["N","E","S","W"],A=document.getElementById("gpu-canvas"),E=new URLSearchParams(window.location.search),F=E.get("scene"),T=E.get("mode"),U=E.get("tier"),q=E.get("fx"),y=F!=="mega";R.textContent=y?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const o=y?null:await di.tryCreate(A);o&&(U&&o.setTierById(U),q&&o.setFxPreset(q));const O=performance.now(),z=await Eo(y?"./courtyard_3d.bin":"./hero_3d.bin"),Y=y?null:await Do("./hero_2d.bin"),W=performance.now()-O;R.textContent="Baking static shadows and 8-light atlas…";const D=new Po({antialias:!1,powerPreference:"high-performance"});D.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),D.setSize(window.innerWidth,window.innerHeight),D.outputColorSpace=Ro,D.autoClear=!1,document.body.appendChild(D.domElement);const it=D.getContext(),wt=it.getExtension("WEBGL_debug_renderer_info"),$=String(wt?it.getParameter(wt.UNMASKED_RENDERER_WEBGL):it.getParameter(it.RENDERER)),P=z.meta,L=new C(...P.scene_min),H=new C(...P.scene_max),X=new C().addVectors(L,H).multiplyScalar(.5),bt=Math.max(40,Math.floor((H.x-L.x)/40)*40),vt=Math.max(40,Math.floor((H.z-L.z)/40)*40),De=y?1:4,We=[];for(let t=0;t<De;t++)for(let i=0;i<De;i++)We.push([i,t,i*bt,t*vt]);const gs=We.map(([,,t,i])=>[t,i]);let Z=y?1:2;const _s=(t=Z)=>y?H.clone():new C(H.x+bt*(t-1),H.y,H.z+vt*(t-1)),ws=(t=Z)=>new C().addVectors(L,_s(t)).multiplyScalar(.5),Gt=L.clone(),hi=_s(2);ws(2);const fi=y?P.lights.map(t=>({...t,pos:[...t.pos]})):P.lights.map((t,i)=>{if(i===0)return{...t,pos:[...t.pos]};const d=gs[i%4];return{...t,pos:[t.pos[0]+d[0],t.pos[1],t.pos[2]+d[1]],radius:t.radius*1.15}}),ct=new Wo(Gt,hi,Xi),mi=Array.from({length:8},()=>new Hi(0,0,0,1)),pi=Array.from({length:8},()=>new Hi(0,0,0,0)),Ve={uAmbient:{value:y?.22:.2},uFillDir:{value:Ko},uFillColor:{value:new C(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Xi},uKeyColor:{value:new C(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:y?.85:1.1},uKeyViewMat:{value:ct.keyViewMat},uKeyOrthoSize:{value:ct.keyOrthoSize},uKeyStaticTex:{value:ct.keyStaticRT.texture},uKeyDynTex:{value:ct.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:mi},uLightColor:{value:pi},uPlBias:{value:1.15},uPlStaticAtlas:{value:ct.plStaticAtlasRT.texture},uPlDynAtlas:{value:ct.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function xi(){return Z>1?fi:P.lights}function gi(t){const i=xi();for(let d=0;d<Math.min(8,i.length);d++){const w=i[d],f=.86+.1*Math.sin(t*9+d*1.7)+.06*Math.sin(t*23+d);mi[d].set(w.pos[0],w.pos[1],w.pos[2],w.radius),pi[d].set(w.color[0],w.color[1],w.color[2],w.intensity*f)}}gi(0);const ce=new le,Et=new le,bs=new le,$e=new le,ys=new le,vs=t=>new se({glslVersion:ie,vertexShader:Ao,fragmentShader:to,uniforms:{...Ve,uStride:{value:t}},side:ci}),Me=vs(1),Ms=vs(2),Bs=vs(4),He=new ee,Be=new ee,Ce=new ee;Be.visible=!1,Ce.visible=!1,ce.add(He),ce.add(Be),ce.add(Ce);const _i=[];for(let t=0;t<We.length;t++){const[i,d,w,f]=We[t],a=new ee,l=new ee,M=new ee;a.position.set(w,0,f),l.position.set(w,0,f),M.position.set(w,0,f),a.matrixAutoUpdate=!1,a.updateMatrix(),l.matrixAutoUpdate=!1,l.updateMatrix(),M.matrixAutoUpdate=!1,M.updateMatrix(),He.add(a),Be.add(l),Ce.add(M),_i.push({gx:i,gz:d,q1:a,q2:l,q4:M});for(const S of z.static1x){const k=new rt(S.geometry,Me);if(k.position.set(S.origin[0],S.origin[1],S.origin[2]),k.matrixAutoUpdate=!1,k.updateMatrix(),a.add(k),i<2&&d<2){const I=new rt(S.geometry,ct.orthoMat1x);I.position.set(S.origin[0]+w,S.origin[1],S.origin[2]+f),I.matrixAutoUpdate=!1,I.updateMatrix(),bs.add(I)}}for(const S of z.static2x){const k=new rt(S.geometry,Ms);k.position.set(S.origin[0],S.origin[1],S.origin[2]),k.matrixAutoUpdate=!1,k.updateMatrix(),l.add(k)}for(const S of z.static4x){const k=new rt(S.geometry,Bs);k.position.set(S.origin[0],S.origin[1],S.origin[2]),k.matrixAutoUpdate=!1,k.updateMatrix(),M.add(k)}}ct.bakeStatic(D,bs,fi,1),bs.clear();const ue=new C(...P.lights[0].pos),wi=P.lights[0].radius+40,Oe=[];for(const t of P.spots_100)Oe.push([t[0],t[1],t[2]]);if(!y)for(let t=0;t<900;t++){const i=P.spots_100[t%P.spots_100.length],d=t<100?1+t%3:t%gs.length,[w,f]=gs[d],a=t>=100?(t*37%19-9)*2:0,l=t>=100?(t*53%19-9)*2:0;Oe.push([i[0]+w+a,i[1],i[2]+f+l])}const Pt=[];for(let t=0;t<Oe.length;t++){const i=Oe[t],d=t%z.knights1x.length,w=new C(i[0],i[1],i[2]),f=w.distanceTo(ue)<=wi,a=new rt(z.knights1x[d][0],Me);a.position.copy(w),a.matrixAutoUpdate=!1,a.updateMatrix(),Et.add(a);const l=new rt(z.knights1x[d][0],ct.orthoMat1x);l.position.copy(w),l.matrixAutoUpdate=!1,l.updateMatrix(),$e.add(l);const M=new rt(z.knights1x[d][0],ct.pointMat1x);M.position.copy(w),M.matrixAutoUpdate=!1,M.updateMatrix(),M.visible=f,ys.add(M),Pt.push({main:a,key:l,pl:M,arch:d,phase:t*.137,nearFire:f,spot:i})}const de=[];if(P.sculpted_chars&&z.sculpted.length>0){const t=[];for(let i=0;i<P.sculpted_chars.length;i++){const d=P.sculpted_chars[i];t.push({archIdx:i,pos:d.pos,hover:d.id==="spectral_steed",label:d.label})}if(P.extra_sculpted)for(const i of P.extra_sculpted)t.push({archIdx:i.arch_idx,pos:i.pos,hover:!1,label:i.label});for(const i of t){const d=z.sculpted[i.archIdx];if(!d)continue;const w=new C(...i.pos),f=w.distanceTo(ue)<=wi+40,a=new rt(d.g1x,Me);a.position.copy(w),a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.updateMatrix(),Et.add(a);const l=new rt(d.g1x,ct.orthoMat1x);l.position.copy(w),l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),$e.add(l);const M=new rt(d.g1x,ct.pointMat1x);M.position.copy(w),M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.updateMatrix(),M.visible=f,ys.add(M),de.push({main:a,key:l,pl:M,archIdx:i.archIdx,spot:i.pos,hover:i.hover,label:i.label})}}const qt=new C;for(const t of P.hero_spots)qt.x+=t[0],qt.y+=t[1]+.55*P.kh,qt.z+=t[2];qt.divideScalar(P.hero_spots.length);const he=$o(qt,ue,Ve);Et.add(he.group),$e.add(he.shadowGroup);const Cs=io();function zs(t,i,d,w,f,a,l,M,S,k,I){const N=new ui;N.setAttribute("position",new pt(Cs.position,3)),N.setAttribute("aFaceId",new pt(Cs.faceId,1)),N.setIndex(new pt(Cs.index,1));const tt=new Float32Array(t*4),K=new Float32Array(t*4);let ot=I;const J=()=>(ot=ot*1664525+1013904223>>>0,ot/4294967296);for(let j=0;j<t;j++)tt[j*4]=J()*d.x,tt[j*4+1]=J()*d.y,tt[j*4+2]=J()*d.z,tt[j*4+3]=J(),K[j*4]=M[0],K[j*4+1]=M[1],K[j*4+2]=M[2],K[j*4+3]=S+J()*(k-S);N.setAttribute("aSeed",new ve(tt,4)),N.setAttribute("aColor",new ve(K,4)),N.instanceCount=t;const Bt=new C(f,a,l),lt=new se({glslVersion:ie,vertexShader:Fo,fragmentShader:Uo,uniforms:{uTime:{value:12},uBoxOrigin:{value:i},uBoxSize:{value:d},uVelocity:{value:w},uVoxSize:{value:Bt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:ci}),Ht=new rt(N,lt);return Ht.frustumCulled=!1,{mesh:Ht,mat:lt,geo:N,baseSize:Bt}}const ks=bt*2+80,Ss=vt*2+80,Rt=zs(24e3,new C(Gt.x-20,Gt.y,Gt.z-20),new C(ks,440,Ss),new C(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),At=zs(24e3,new C(Gt.x-20,Gt.y,Gt.z-20),new C(ks,440,Ss),new C(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Ut=zs(1e4,new C(Gt.x-40,hi.y+40,Gt.z-40),new C(ks,36,Ss),new C(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Et.add(Rt.mesh),Et.add(At.mesh),Et.add(Ut.mesh);const Ct=new Vo,qe=new le,oo=new Le(-1,1,1,-1,-1,1),bi={value:new It(0,0)},yi={value:.234},vi={value:new It(window.innerWidth,window.innerHeight)},Mi=t=>new se({glslVersion:ie,vertexShader:Go,fragmentShader:Io,uniforms:{...Ve,uInstOffset:{value:t},uPanPx:bi,uScale:yi,uViewport:vi},depthTest:!1,depthWrite:!1,side:ps}),Bi=Mi(new C(0,0,0));let fe=null,Lt=null;const ze=[];if(Y){fe=new rt(Y.heroStatic,Bi),fe.frustumCulled=!1,fe.renderOrder=0,qe.add(fe),Lt=new rt(Y.fullStatic,Bi),Lt.frustumCulled=!1,Lt.visible=!1,Lt.renderOrder=0,qe.add(Lt);for(let t=0;t<P.spots_100.length;t++){const i=P.spots_100[t],d=t%Y.knights.length,w=Mi(new C(i[0],i[1],i[2])),f=new rt(Y.knights[d][0],w);f.frustumCulled=!1;const a=i[0]+i[1]+i[2];f.renderOrder=10+a,qe.add(f),ze.push({mesh:f,mat:w,arch:d,phase:t*.137,spot:i,depth:a})}}let Ne=0,Ts=0;function ao(){const t=performance.now(),i=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],d=i[Ne%i.length];Ne++;const w=new C(ue.x+d[0],ue.y-1,ue.z+d[1]),f=11;let a=0;const l=(M,S)=>{for(const k of M){const I=k.origin[0],N=k.origin[1],tt=k.origin[2],K=16*S;if(w.x+f<I||w.x-f>I+K||w.y+f<N||w.y-f>N+K||w.z+f<tt||w.z-f>tt+K)continue;const ot=k.geometry.getAttribute("aPos"),J=k.geometry.getAttribute("aColor"),Bt=ot.array,lt=J.array;let Ht=!1;for(let j=0;j<ot.count;j++){const xt=I+Bt[j*3]*S,zt=N+Bt[j*3+1]*S,ti=tt+Bt[j*3+2]*S,ei=xt-w.x,si=zt-w.y,Ie=ti-w.z,Ge=Math.hypot(ei,si*.7,Ie);if(Ge<f){const ii=Math.round((1-Ge/f)*6.5/S);Bt[j*3+1]=Math.max(0,Bt[j*3+1]-ii);const cs=Math.max(0,1-Ge/(f*.55));lt[j*3]=Math.min(255,Math.round(lt[j*3]*.25+cs*185)),lt[j*3+1]=Math.min(255,Math.round(lt[j*3+1]*.22+cs*65)),lt[j*3+2]=Math.round(lt[j*3+2]*.2),Ht=!0}}Ht&&(ot.needsUpdate=!0,J.needsUpdate=!0,a++)}};l(z.static1x,1),l(z.static2x,2),l(z.static4x,4),Ts=performance.now()-t,he.triggerExplosion(new C(w.x,w.y+5,w.z)),Ct.invalidateCache(),console.log(`[crater] Carved ${a} chunks in ${Ts.toFixed(2)} ms`)}const Ps=y?125:P.kh*Math.sqrt(2/3)/.3,Rs=y?285:520,Ci=()=>y?430:520*Math.max(2,Z),no=()=>y?680:760*Math.max(2,Z),ro=y?950:2100,ht=new Le(-100,100,100,-100,10,6400);let V=!y&&o&&T!=="tri2d"&&T!=="3d"&&T!=="2d"?"gpu":T==="3d"?"3d":T==="2d"&&Y?"2d":"tri2d";const G={camX:o?o.tier.wx*.5:256,camY:o?o.tier.wy>=256?82:48:82,camZ:o?o.tier.wz*.5:256,orthoH:o?o.tier.wx*.48:245,yaw:.785398,pitch:.46};let oe=G.orthoH,Xe=G.camX,Ye=G.camZ,Dt=1.4,ke=0,ae=!1;function zi(){if(!o)return;const t=o.tier;G.camX=t.wx*.5,G.camY=t.wy>=256?82:48,G.camZ=t.wz*.5,G.orthoH=t.wx*.48,oe=G.orthoH,Xe=G.camX,Ye=G.camZ,Dt=1.1,ae=!0}let Wt=!0,Se=!1,Nt=!y,at=y?Pt.length:100,Xt=8,Mt="auto",ft=y?0:2,gt=y?"wide":"hero",Te=!0;const ne=Math.atan(1/Math.SQRT2),lo=.16,co=1.44;let nt=0,_t=0,yt=ne,Yt=!1,Vt=!1,ki=0,As=0,Us=ne,Ze=0,me=1,Si=.34;const Ke=y?Rs:Ps,Pe=new C(X.x,L.y+60,X.z),je=y?Pe:qt;let et=Ke,kt=Ke;const dt=je.clone(),St=je.clone();let Zt=!1,$t=1,Ti=.44,Fs=Ke,Qe=Ke;const Pi=je.clone(),Je=je.clone();let Kt=12,pe=8,jt="",xe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},re=!1,st=0;const ts=new fs(.24,.34,.56);function uo(){const t=window.innerWidth/Math.max(1,window.innerHeight),i=1/Math.max(1.2,t),d=Math.min(410,640*i),w=d*.74,f=Math.min(820,1260*i),a=f*.78;return{b1Lo:w,b1Hi:d,b2Lo:a,b2Hi:f}}function ge(){return Mt==="1x"?1:Mt==="2x"?2:Mt==="4x"?4:st<.5?1:st<1.5?2:4}function Ri(t,i){He.visible=t===1,Be.visible=t===2,Ce.visible=t===4;const d=t===4?Bs:t===2?Ms:Me,w=t===4?ct.orthoMat4x:t===2?ct.orthoMat2x:ct.orthoMat1x,f=Z>1?at:Math.min(at,100);for(let a=0;a<f;a++){const l=Pt[a],M=t===4?z.knights4x[l.arch]:t===2?z.knights2x[l.arch]:z.knights1x[l.arch],S=Math.floor(((i/1.6+l.phase)%1+1)%1*M.length)%M.length,k=M[S];l.main.geometry=k,l.main.material=d,l.key.geometry=k,l.key.material=w,l.nearFire&&(l.pl.geometry=k);const I=t>1?Math.round(l.spot[0]/t)*t:l.spot[0],N=t>1?Math.round(l.spot[1]/t)*t:l.spot[1],tt=t>1?Math.round(l.spot[2]/t)*t:l.spot[2];(l.main.position.x!==I||l.main.position.y!==N||l.main.position.z!==tt)&&(l.main.position.set(I,N,tt),l.main.updateMatrix(),l.key.position.set(I,N,tt),l.key.updateMatrix(),l.pl.position.set(I,N,tt),l.pl.updateMatrix())}for(const a of de){const l=z.sculpted[a.archIdx],M=t===4?l.g4x:t===2?l.g2x:l.g1x;a.main.geometry=M,a.main.material=d,a.key.geometry=M,a.key.material=w,a.pl.visible&&(a.pl.geometry=M);const S=a.hover?Math.round(Math.sin(i*2.2)*2)*t:0,k=t>1?Math.round(a.spot[0]/t)*t:a.spot[0],I=(t>1?Math.round(a.spot[1]/t)*t:a.spot[1])+S,N=t>1?Math.round(a.spot[2]/t)*t:a.spot[2];(a.main.position.x!==k||a.main.position.y!==I||a.main.position.z!==N)&&(a.main.position.set(k,I,N),a.main.updateMatrix(),a.key.position.set(k,I,N),a.key.updateMatrix(),a.pl.position.set(k,I,N),a.pl.updateMatrix())}he.update(i,0,t),Ai(t)}function Ai(t){const i=Math.max(1,et/160),d=Math.max(.09,Math.min(1,Math.pow(i,-1.18))),w=Math.max(.12,Math.min(1,Math.pow(i,-1.05))),f=Math.max(.25,Math.min(1,Math.pow(i,-.55))),a=t>=4?1:At.baseSize.y;Rt.mat.uniforms.uVoxSize.value.set(Rt.baseSize.x*t,Rt.baseSize.y*t,Rt.baseSize.z*t),At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*t,a*t,At.baseSize.z*t),Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*t,Ut.baseSize.y*t,Ut.baseSize.z*t),Rt.mat.uniforms.uAlphaScale.value=w,At.mat.uniforms.uAlphaScale.value=d,Ut.mat.uniforms.uAlphaScale.value=f;const l=(y?.35:1)*(t>=4?.55:t>=2?.78:1);Rt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*l),At.geo.instanceCount=Math.round((ft===3?16e3:1e4)*l),Ut.geo.instanceCount=Math.round((ft===3?8e3:3500)*l)}function mt(){const t=V==="gpu"&&o!==null;A.style.display=t?"block":"none",D.domElement.style.display=t?"none":"block";const i=ge();He.visible=i===1,Be.visible=i===2,Ce.visible=i===4;for(const f of _i){const a=f.gx<Z&&f.gz<Z;f.q1.visible=a,f.q2.visible=a,f.q4.visible=a}Ve.uLightCount.value=Xt,he.setVisible(Nt),Ct.quadMat.uniforms.uGridLine.value=Se?.55:0;const d=Z>1?at:Math.min(at,Math.min(100,Pt.length));for(let f=0;f<Pt.length;f++){const a=f<d,l=Pt[f];l.main.visible=a,l.key.visible=a,l.pl.visible=a&&l.nearFire;const M=i>1?Math.round(l.spot[0]/i)*i:l.spot[0],S=i>1?Math.round(l.spot[1]/i)*i:l.spot[1],k=i>1?Math.round(l.spot[2]/i)*i:l.spot[2];(l.main.position.x!==M||l.main.position.y!==S||l.main.position.z!==k)&&(l.main.position.set(M,S,k),l.main.updateMatrix(),l.key.position.set(M,S,k),l.key.updateMatrix(),l.pl.position.set(M,S,k),l.pl.updateMatrix()),f<ze.length&&(ze[f].mesh.visible=f<Math.min(at,100))}for(const f of de){const a=i>1?Math.round(f.spot[0]/i)*i:f.spot[0],l=i>1?Math.round(f.spot[1]/i)*i:f.spot[1],M=i>1?Math.round(f.spot[2]/i)*i:f.spot[2];!f.hover&&(f.main.position.x!==a||f.main.position.y!==l||f.main.position.z!==M)&&(f.main.position.set(a,l,M),f.main.updateMatrix(),f.key.position.set(a,l,M),f.key.updateMatrix(),f.pl.position.set(a,l,M),f.pl.updateMatrix())}Rt.mesh.visible=ft===1||ft===3,At.mesh.visible=ft===2||ft===3,Ut.mesh.visible=ft>0;const w=y?.35:1;if(Rt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*w),At.geo.instanceCount=Math.round((ft===3?16e3:1e4)*w),Ut.geo.instanceCount=Math.round((ft===3?8e3:3500)*w),fe&&Lt){const f=et>230||gt!=="hero";fe.visible=!f,Lt.visible=f}}function ho(){const t=window.innerWidth,i=window.innerHeight,d=t/Math.max(1,i),w=et*.5,f=w*d;ht.left=-f,ht.right=f,ht.top=w,ht.bottom=-w,ht.updateProjectionMatrix();const a=Math.cos(yt),l=Math.sin(yt),M=Math.PI*.25-_t,S=new C(Math.cos(M)*a,l,Math.sin(M)*a);ht.position.copy(dt).addScaledVector(S,ro),ht.up.set(0,1,0),ht.lookAt(dt),ht.updateMatrixWorld(!0),vi.value.set(t,i);const k=dt.x-dt.z,I=-dt.x+2*dt.y-dt.z;bi.value.set(-k*17.320508,-I*10);const N=i*Math.sqrt(2/3)/(et*20);yi.value=N}function fo(t){const i=V==="2d"?1:ge(),d=i===4?Bs:i===2?Ms:Me,w=i===4?ct.orthoMat4x:i===2?ct.orthoMat2x:ct.orthoMat1x,f=Z>1?at:Math.min(at,Pt.length);for(let a=0;a<f;a++){const l=Pt[a],M=i===4?z.knights4x[l.arch]:i===2?z.knights2x[l.arch]:z.knights1x[l.arch],S=Math.floor(((t/1.6+l.phase)%1+1)%1*M.length)%M.length,k=M[S];if(l.main.geometry=k,l.main.material=d,l.key.geometry=k,l.key.material=w,l.nearFire&&(l.pl.geometry=k),Y&&a<ze.length){const I=ze[a];I.mesh.geometry=Y.knights[I.arch][S]}}for(const a of de){const l=z.sculpted[a.archIdx],M=i===4?l.g4x:i===2?l.g2x:l.g1x;if(a.main.geometry=M,a.main.material=d,a.key.geometry=M,a.key.material=w,a.pl.visible&&(a.pl.geometry=M),a.hover){const S=Math.round(Math.sin(t*2.2)*2)*i,k=i>1?Math.round(a.spot[0]/i)*i:a.spot[0],I=(i>1?Math.round(a.spot[1]/i)*i:a.spot[1])+S,N=i>1?Math.round(a.spot[2]/i)*i:a.spot[2];a.main.position.y!==I&&(a.main.position.set(k,I,N),a.main.updateMatrix(),a.key.position.set(k,I,N),a.key.updateMatrix(),a.pl.position.set(k,I,N),a.pl.updateMatrix())}}}function Is(t,i,d,w=!0){const f=V==="2d"?1:ge();d||(fo(t),gi(t),he.update(t,i,f),Rt.mat.uniforms.uTime.value=t,At.mat.uniforms.uTime.value=t,Ut.mat.uniforms.uTime.value=t),Ai(f),ho(),d||ct.updateDynamic(D,$e,ys,xi()[0],f);const a=window.innerWidth,l=window.innerHeight,M=a/Math.max(1,l);if(V==="tri2d"&&!d){const S=Mt==="auto"&&st>.005&&st<.995,k=Mt==="auto"&&st>1.005&&st<1.995;if(S||k){const I=S?1:2,N=S?2:4,tt=S?st:st-1;xe=Ct.renderBlended(D,ht,dt,et,M,nt,ce,Et,ts,I,N,tt,K=>Ri(K,t),a,l),Ri(f,t)}else{const I=Ct.configureForCamera(ht,dt,et,M,nt,f)+`|L${Xt}|D${Ne}|W${Z}`;xe=Ct.render(D,it,ce,Et,ts,I,Wt&&w,a,l)}}else V==="2d"&&!d?(D.setRenderTarget(null),D.setScissorTest(!1),D.setViewport(0,0,a,l),D.setClearColor(ts,1),D.clear(!0,!0,!1),D.render(qe,oo)):(D.setRenderTarget(null),D.setScissorTest(!1),D.setViewport(0,0,a,l),D.setClearColor(ts,1),D.clear(!0,!0,!1),D.render(ce,ht),D.render(Et,ht))}let Re=!1;async function Gs(){if(Re)return;if(Re=!0,V==="gpu"&&o){u.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{jt=await o.runCeilingBench(a=>{jt=a,u.textContent=`Running WebGPU Compute Ceiling Bench…
${a}`})}finally{Re=!1}return}const t={renderMode:V,useTriCache:Wt,showProps:Nt,nKnights:at,nLights:Xt,lodMode:Mt,worldGrid:Z,weatherIdx:ft,viewPreset:gt,camSize:et,yaw:_t,pitch:yt,angleIdx:nt,lodPos:st,tgt:dt.clone()},i=y?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],w=[y?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],f=new Uint8Array(4);for(const a of i){V=a.mode,Wt=a.cache,Z=a.grid,Nt=!y,at=a.knights,Xt=a.lights,Mt=a.lod,st=a.lod==="4x"?2:a.lod==="2x"?1:0,ft=a.weather,gt=a.view,nt=0,_t=0,yt=ne,et=a.view==="mega"?Ci():a.view==="wide"?Rs:Ps,dt.copy(a.view==="mega"?Z>1?ws(Z):Pe:a.view==="wide"?y?Pe:X:qt),Ct.invalidateCache(),mt();for(let I=0;I<10;I++)Is(Kt+I*.016,.016,!1),it.readPixels(0,0,1,1,it.RGBA,it.UNSIGNED_BYTE,f),await new Promise(N=>requestAnimationFrame(N));const l=[];for(let I=0;I<30;I++){const N=performance.now();Is(Kt+I*.016,.016,!1),it.readPixels(0,0,1,1,it.RGBA,it.UNSIGNED_BYTE,f),l.push(performance.now()-N),await new Promise(tt=>requestAnimationFrame(tt))}l.sort((I,N)=>I-N);const M=l[Math.floor(l.length/2)],S=l[Math.floor(l.length*.95)],k=`${a.name.padEnd(20)} med=${M.toFixed(2)} ms  p95=${S.toFixed(2)} ms  (${(1e3/Math.max(.01,M)).toFixed(0)} fps)`;w.push(k),console.log("[web-bench]",k),jt=w.join(`
`),u.textContent=`Running benchmark (${w.length-1}/${i.length})...
${jt}`}V=t.renderMode,Wt=t.useTriCache,Z=t.worldGrid,Nt=t.showProps,at=t.nKnights,Xt=t.nLights,Mt=t.lodMode,st=t.lodPos,ft=t.weatherIdx,gt=t.viewPreset,et=t.camSize,kt=t.camSize,nt=t.angleIdx,_t=t.yaw,yt=t.pitch,dt.copy(t.tgt),St.copy(t.tgt),Ct.invalidateCache(),mt(),Q(),Re=!1}const es=document.getElementById("btn-mode"),Es=document.getElementById("btn-gpu-tier-top"),Ls=document.getElementById("btn-gpu-fx-top"),Ui=document.getElementById("btn-gpu-bench-top"),Ds=document.getElementById("btn-gpu-tier"),Ws=document.getElementById("btn-gpu-fx"),Vs=document.getElementById("btn-gpu-clear-craters"),ss=document.getElementById("btn-world"),$s=document.getElementById("btn-turn"),Ae=document.getElementById("btn-cache"),Ue=document.getElementById("btn-grid"),Fe=document.getElementById("btn-props"),Hs=document.getElementById("btn-crater-quick"),Os=document.getElementById("btn-view-quick"),is=document.getElementById("btn-drawer"),qs=document.getElementById("btn-knights"),os=document.getElementById("btn-lights"),as=document.getElementById("btn-weather"),Ns=document.getElementById("btn-bench"),mo=document.getElementById("btn-rot-l"),po=document.getElementById("btn-rot-r"),xo=document.getElementById("btn-zoom-in"),go=document.getElementById("btn-zoom-out");function Xs(t){s.classList.toggle("collapsed",!t),is.textContent=t?"Controls ▴":"Controls ▾",is.classList.toggle("active",t)}function _e(t,i){c.classList.toggle("visible",t),p.classList.toggle("visible",t),b.classList.toggle("visible",t),i&&(p.textContent=i)}function Ys(){const t=V==="gpu"?G.yaw-Math.PI*.25:_t,i=V==="gpu"?G.pitch:yt,d=t*180/Math.PI;g.style.transform=`rotate(${-d.toFixed(1)}deg)`;const w=(Math.round(t/(Math.PI*.5))%4+4)%4;for(let a=0;a<4;a++)B[a].classList.toggle("nearest",a===w);const f=Math.round(i*180/Math.PI);b.textContent=`${f}°`}function Q(){const t=V==="gpu"&&o!==null;r.textContent=y?"Scene: Courtyard":"Scene: Mega-Map";const i=t?"⚡ GPU-COMPUTE":V==="tri2d"?"TRI-2D":V==="3d"?"3D":"2D-INST";if(m.textContent=i,m.classList.toggle("gpu-accent",t),es.textContent=`Mode: ${i}`,es.classList.toggle("active",V==="tri2d"||t),es.classList.toggle("gpu-accent",t),Es.style.display=t?"inline-block":"none",Ls.style.display=t?"inline-block":"none",Ui.style.display=t?"inline-block":"none",Ds.style.display=t?"inline-block":"none",Ws.style.display=t?"inline-block":"none",Vs.style.display=t?"inline-block":"none",t&&o){const a=o.tier,l=o.lastStats.solidVoxels>0?`${(o.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(a.wx*a.wy*a.wz*.2/1e6)}M`;Es.textContent=`${a.wx}×${a.wy}×${a.wz} (${l} Vox)`,Ds.textContent=`Volume: ${a.label}`,Ls.textContent=`FX: ${o.fxPreset.label.split(" ")[0]}`,Ws.textContent=`FX: ${o.fxPreset.label}`,Vs.textContent=`Clear Craters (${o.lastStats.craterCount})`,Hs.textContent="Blast Crater!",Ns.textContent="Run GPU Ceiling Bench"}else Hs.textContent="Crater!",Ns.textContent="Run A/B Bench";const d=(2.704*Z*Z).toFixed(1);ss.style.display=y||t?"none":"inline-block",ss.textContent=`World: ${Z}x${Z} (${d}M)`,ss.classList.toggle("active",Z>1),$s.style.display=t?"none":"inline-block",$s.textContent=`Turn 90° (${v[nt]} ${nt*90}°)`,Ae.style.display=t?"none":"inline-block",Ae.textContent=`Cache: ${Wt?"ON":"OFF"}`,Ae.classList.toggle("active",Wt),Ue.style.display=t?"none":"inline-block",Ue.textContent=`Grid: ${Se?"ON":"OFF"}`,Ue.classList.toggle("active",Se),Fe.style.display=t?"none":"inline-block",Fe.textContent=`Props: ${Nt?"ON":"OFF"}`,Fe.classList.toggle("active",Nt);const w=y?Pt.length+de.length:Z>1?at:Math.min(at,100);qs.textContent=y?`Chars: ${w}`:`Knights: ${w}`,qs.style.display=y||t?"none":"inline-block",os.style.display=t?"none":"inline-block",os.textContent=`Lights: ${Xt}`,as.style.display=t?"none":"inline-block",as.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][ft]}`;const f=t?gt==="mega"?"Full Vista":gt==="wide"?"Citadel":"Close-Up":y?gt==="mega"?"Overview":gt==="wide"?"Arena":"Close-Up":gt==="mega"?"Mega":gt==="wide"?"Wide":"Hero";Os.textContent=`View: ${f}`,Os.classList.toggle("active",gt!==(y?"wide":"hero"))}function ns(t,i=.46){if(gt=t,V==="gpu"&&o){const d=o.tier;G.camX=d.wx*.5,G.camZ=d.wz*.5,oe=t==="hero"?d.wx*.24:t==="wide"?d.wx*.48:d.wx*.92,Q();return}Fs=et,Qe=t==="mega"?Ci():t==="wide"?Rs:Ps,kt=Qe,Pi.copy(dt),Je.copy(t==="mega"?Z>1?ws(Z):Pe:t==="wide"?y?Pe:X:qt),St.copy(Je),$t=0,Ti=i,Zt=!0,Q()}function Fi(){const t=["hero","wide","mega"],i=t[(t.indexOf(gt)+1)%t.length];ns(i,.48)}function Qt(t,i=.36){nt=(t%4+4)%4,Ze=nt*(Math.PI*.5),ki=_t,As=jo(Ze,_t),Us=yt,Math.abs(As)<.002&&Math.abs(yt-ne)<.002?(_t=Ze,yt=ne,Yt=!1,Vt=!1,me=1,_e(!1),Ct.invalidateCache()):(Yt=!0,Vt=!0,me=0,Si=i,_e(!0,`Aligning to ${v[nt]} (${nt*90}°) isometric…`)),Q()}function Zs(){const t=[];if(o&&t.push("gpu"),t.push("tri2d","3d"),Y&&t.push("2d"),V=t[(t.indexOf(V)+1)%t.length],V==="tri2d"){const i=(Math.round(_t/(Math.PI*.5))%4+4)%4;Qt(i,.34)}else Yt=!1,Vt=!1,_e(!1);mt(),Q()}function we(t){if(V==="gpu"&&o){const i=o.tier.wx*1.15;oe=Math.max(48,Math.min(i,oe*t)),gt=oe>o.tier.wx*.68?"mega":oe>o.tier.wx*.34?"wide":"hero",Q();return}Zt=!1,kt=Math.max(60,Math.min(no(),kt*t)),gt=y?kt>340?"mega":kt>180?"wide":"hero":kt>740?"mega":kt>320?"wide":"hero",Q()}function Ii(t){const i=Z>1?_s(Z):H;t.x=Math.max(L.x-60,Math.min(i.x+60,t.x)),t.z=Math.max(L.z-60,Math.min(i.z+60,t.z))}function Ks(){o&&(o.cycleTier(),zi(),Q())}function js(){o&&(o.cycleFxPreset(),Dt=0,Q())}function Gi(t,i,d=22){o&&(o.addCrater(t,i,d*(o.tier.wx/512),Kt),Xe=t,Ye=i,Dt=0,ae=!0,o.fxPreset.id==="static"&&o.setFxPreset("shockwave"),Q())}function Qs(){o&&(o.clearCraters(),ae=!0,Q())}function Js(){if(V==="gpu"&&o){Gi(G.camX,G.camZ,24);return}ao()}r.onclick=()=>{const t=y?"mega":"courtyard";window.location.search=`?scene=${t}`},m.onclick=Zs,es.onclick=Zs,Es.onclick=Ks,Ds.onclick=Ks,Ls.onclick=js,Ws.onclick=js,Vs.onclick=Qs,Ui.onclick=()=>{Xs(!0),Gs()},ss.onclick=()=>{Z=Z%De+1,Ct.invalidateCache(),mt(),Q()},is.onclick=()=>Xs(s.classList.contains("collapsed")),$s.onclick=()=>Qt(nt+1,.36),mo.onclick=()=>{V==="gpu"?G.yaw-=Math.PI*.25:Qt(nt-1,.36)},po.onclick=()=>{V==="gpu"?G.yaw+=Math.PI*.25:Qt(nt+1,.36)},x.onclick=()=>{V==="gpu"?G.yaw+=Math.PI*.25:Qt(nt+1,.36)},xo.onclick=()=>we(.76),go.onclick=()=>we(1.3),Ae.onclick=()=>{Wt=!Wt,Ct.invalidateCache(),Q()},Ue.onclick=()=>{Se=!Se,mt(),Q()},Fe.onclick=()=>{Nt=!Nt,mt(),Q()},Hs.onclick=Js,Os.onclick=Fi,qs.onclick=()=>{const t=[3,100,200,500,1e3];at=t[(t.indexOf(at)+1)%t.length],at>200&&Z<3&&(Z=4),mt(),Q()},os.onclick=()=>{const t=[1,4,8];Xt=t[(t.indexOf(Xt)+1)%t.length],mt(),Q()},as.onclick=()=>{ft=(ft+1)%4,mt(),Q()},Ns.onclick=()=>{Xs(!0),Gs()};const ut=new Set;window.addEventListener("blur",()=>ut.clear()),window.addEventListener("keyup",t=>ut.delete(t.key.toLowerCase())),window.addEventListener("keydown",t=>{const i=t.key.toLowerCase();ut.add(i),!t.repeat&&(i==="m"?Zs():i==="h"?is.click():i==="t"&&V==="gpu"?Ks():i==="q"?V==="gpu"?G.yaw-=Math.PI*.25:Qt(nt-1,.36):i==="e"?V==="gpu"?G.yaw+=Math.PI*.25:Qt(nt+1,.36):i==="c"?V==="gpu"&&o?Qs():Ae.click():i==="b"?Ue.click():i==="p"?Fe.click():i==="x"?Js():i==="1"?(at=3,mt(),Q()):i==="2"?(at=100,mt(),Q()):i==="3"?(at=500,mt(),Q()):i==="4"?(at=1e3,Z<3&&(Z=4),mt(),Q()):i==="l"?os.click():i==="v"?as.click():i===" "?(t.preventDefault(),Te=!Te):i==="r"?ns("hero",.44):i==="f"?V==="gpu"?js():ns("wide",.44):i==="g"?ns("mega",.48):i==="+"||i==="="?we(.8):(i==="-"||i==="_")&&we(1.25))});const Tt=new Map;let rs=0,ls=!1;const Ei=t=>{t.addEventListener("contextmenu",d=>d.preventDefault()),t.addEventListener("dblclick",()=>{V==="gpu"?Js():Fi()}),t.addEventListener("pointerdown",d=>{Tt.set(d.pointerId,{x:d.clientX,y:d.clientY,startX:d.clientX,startY:d.clientY,btn:d.button}),t.setPointerCapture(d.pointerId),t.classList.add("dragging"),Tt.size>=2&&(ls=!0),Vt&&(Vt=!1,_e(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),t.addEventListener("pointerleave",()=>{V==="gpu"&&o&&o.setCursor(0,0,!1)}),t.addEventListener("pointermove",d=>{if(V==="gpu"&&o&&t===A){const l=d.clientX/Math.max(1,window.innerWidth)*2-1,M=1-d.clientY/Math.max(1,window.innerHeight)*2,[S,k]=o.screenToGround(G,l,M,34);o.setCursor(S,k,!0)}const w=Tt.get(d.pointerId);if(!w)return;const f=d.clientX-w.x,a=d.clientY-w.y;if(w.x=d.clientX,w.y=d.clientY,Tt.size===1&&!ls){const l=Math.hypot(d.clientX-w.startX,d.clientY-w.startY),M=w.btn===2||d.shiftKey||V==="2d";if(V==="gpu"&&o){if(M){const S=-Math.sin(G.yaw),k=Math.cos(G.yaw),I=Math.cos(G.yaw),N=Math.sin(G.yaw),tt=G.orthoH*.0014;G.camX=Math.max(0,Math.min(o.tier.wx,G.camX-f*S*tt+a*I*tt)),G.camZ=Math.max(0,Math.min(o.tier.wz,G.camZ-f*k*tt+a*N*tt))}else G.yaw=(G.yaw+f*.0065+Math.PI*2)%(Math.PI*2),G.pitch=Math.max(.18,Math.min(1.42,G.pitch+a*.0055));return}if(M){Zt=!1;const S=new C(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),k=new C(-S.z,0,S.x),I=et*.0014;St.addScaledVector(S,-f*I),St.addScaledVector(k,a*I),Ii(St)}else V==="tri2d"&&l>4&&!Yt&&(Yt=!0,_e(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),_t=(_t-f*.0065+Math.PI*2)%(Math.PI*2),yt=Math.max(lo,Math.min(co,yt+a*.0055))}else if(Tt.size===2){Zt=!1;const l=Array.from(Tt.values()),M=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);rs>0&&we(rs/Math.max(10,M)),rs=M}});const i=d=>{const w=Tt.get(d.pointerId);if(d.type==="pointerup"&&w&&V==="gpu"&&o&&t===A&&w.btn===0&&!ls&&Tt.size===1&&Math.hypot(d.clientX-w.startX,d.clientY-w.startY)<=5){const f=d.clientX/Math.max(1,window.innerWidth)*2-1,a=1-d.clientY/Math.max(1,window.innerHeight)*2,[l,M]=o.screenToGround(G,f,a,34);Gi(l,M,22)}if(Tt.delete(d.pointerId),Tt.size<2&&(rs=0),Tt.size===0&&(t.classList.remove("dragging"),ls=!1,Yt&&V==="tri2d")){const f=(Math.round(_t/(Math.PI*.5))%4+4)%4;Qt(f,.36)}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",d=>{d.preventDefault();const w=Math.exp(Math.max(-120,Math.min(120,d.deltaY))*.0012);we(w)},{passive:!1})};Ei(D.domElement),Ei(A),window.addEventListener("resize",()=>{D.setSize(window.innerWidth,window.innerHeight),Ct.invalidateCache(),o&&o.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>V,hasWebGpu:()=>o!==null,getGpuStats:()=>(o==null?void 0:o.lastStats)??null,getGpuTiers:()=>(o==null?void 0:o.availableTiers)??[],setMode:t=>t==="gpu"&&!o?!1:(V=t,mt(),Q(),!0),setTier:t=>{if(!o)return!1;const i=o.setTierById(t);return i&&(zi(),Q()),i},setFx:t=>{o&&(o.setFxPreset(t),Dt=1.2,ae=!0,Q())},addCrater:(t,i,d)=>{if(!o)return;const w=t??G.camX,f=i??G.camZ;o.addCrater(w,f,d??22*(o.tier.wx/512),Kt),Xe=w,Ye=f,Dt=0,ae=!0,Q()},clearCraters:()=>{Qs()},setWorldGrid:t=>{Z=Math.max(1,Math.min(De,t)),mt(),Q()},runBench:()=>Gs()},mt(),Q(),Ys(),R.style.display="none",e.style.display="flex",n.style.display="flex";let Li=performance.now();function Di(t){if(requestAnimationFrame(Di),Re)return;const i=Math.min(.1,(t-Li)/1e3);if(Li=t,pe=pe*.9+i*1e3*.1,V==="gpu"&&o){const K=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),ot=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0),J=o.tier;if(K!==0||ot!==0){const Ie=-Math.sin(G.yaw),Ge=Math.cos(G.yaw),ii=Math.cos(G.yaw),cs=Math.sin(G.yaw),Wi=G.orthoH*.85*i;G.camX=Math.max(0,Math.min(J.wx,G.camX+(K*Ie-ot*ii)*Wi)),G.camZ=Math.max(0,Math.min(J.wz,G.camZ+(K*Ge-ot*cs)*Wi))}if(G.orthoH+=(oe-G.orthoH)*(1-Math.exp(-14*i)),Te){Kt+=i,Dt+=i;const Ie=4.2*(J.wx/512);Dt>Ie&&(Dt=0)}const Bt=15+Dt*78,lt=ke===0||ae||Te&&o.fxPreset.mode>0;ae=!1;const Ht=ke===0||ke%30===0;o.renderFrame(G,Kt,Xe,Ye,Bt,1,lt,Ht),ke++,Ys();const j=Math.round(1e3/Math.max(.1,pe));h.textContent=`${j} FPS`;const xt=o.lastStats,zt=o.getResolution(),ti=xt.solidVoxels>0?`${(xt.solidVoxels/1e6).toFixed(2)}M`:`${(xt.totalCells*.2/1e6).toFixed(1)}M`,ei=xt.stampedVoxels>0?`${(xt.stampedVoxels/1e6).toFixed(2)}M`:"—",si=xt.fxVoxels>0?`${(xt.fxVoxels/1e3).toFixed(0)}k`:"—";ke%30===1&&Q(),u.textContent=`⚡ WEBGPU 4-PASS HDR BLOOM + REFLECTIONS + REAL ASSETS  |  ${j} FPS (${pe.toFixed(1)} ms)  |  ${zt.w}×${zt.h}
Volume: ${J.wx}×${J.wy}×${J.wz} (${(xt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${ti} vox  |  Boss+Rigs: ${ei} vox  |  FX: ${si}
VRAM: ${xt.vramMiB} MiB (${xt.activeBricks.toLocaleString()}/${xt.totalBricks.toLocaleString()} bricks)  |  16 Lights  |  Craters: ${xt.craterCount}  |  Dirty-Sky Skip
FX: ${o.fxPreset.label}  |  GPU: ${o.adapterName} (max ${o.maxStorageMiB} MiB)
Click: Blast Crater  |  [C] Clear Craters  |  Drag: 360° Orbit  |  WASD/Right-drag: Pan  |  [T] Tier  |  [F] FX`+(jt?`
${jt}`:"");return}const d=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),w=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0);if(d!==0||w!==0){Zt=!1;const K=new C(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),ot=new C(-K.z,0,K.x),J=et*.85*i;St.addScaledVector(K,d*J),St.addScaledVector(ot,w*J),Ii(St)}const f=ge();if(Zt){$t=Math.min(1,$t+i/Math.max(.05,Ti));const K=$t<.5?4*$t*$t*$t:1-Math.pow(-2*$t+2,3)/2;et=Fs+(Qe-Fs)*K,dt.lerpVectors(Pi,Je,K),$t>=1&&(et=Qe,dt.copy(Je),Zt=!1),re=Zt}else{const K=1-Math.exp(-15*i),ot=Math.abs(kt-et),J=dt.distanceTo(St);ot>.12||J>.06?(et+=(kt-et)*K,dt.lerp(St,K),re=!0):(et=kt,dt.copy(St),re=!1)}if(Mt==="1x")st=0;else if(Mt==="2x")st=1;else if(Mt==="4x")st=2;else{const{b1Lo:K,b1Hi:ot,b2Lo:J,b2Hi:Bt}=uo();let lt=0;if(et<=K)lt=0;else if(et<ot){const zt=(et-K)/Math.max(1,ot-K);lt=zt*zt*(3-2*zt)}else if(et<=J)lt=1;else if(et<Bt){const zt=(et-J)/Math.max(1,Bt-J);lt=1+zt*zt*(3-2*zt)}else lt=2;const Ht=lt<.5?0:lt<1.5?1:2,j=re?lt:Ht,xt=re?18:10;st+=(j-st)*(1-Math.exp(-xt*i)),Math.abs(st-j)<.008&&(st=j)}if(ge()!==f&&mt(),Vt){me=Math.min(1,me+i/Math.max(.05,Si));const K=1-Math.pow(1-me,3);_t=(ki+As*K+Math.PI*2)%(Math.PI*2),yt=Us+(ne-Us)*K,me>=1&&(_t=Ze,yt=ne,Vt=!1,Yt=!1,_e(!1),Ct.invalidateCache())}const a=V==="tri2d"&&(Yt||Vt);Te&&!a&&(Kt+=i),Is(Kt,a?0:i,a,!re),Ys();const l=D.info.render,M=Math.round(1e3/Math.max(.1,pe));h.textContent=`${M} FPS`;const S=ge();let k="";if(V==="tri2d")if(a){const K=Math.round(yt*180/Math.PI),ot=(Math.round(_t/(Math.PI*.5))%4+4)%4;k=Vt?`3D SNAP-BACK -> ${v[nt]} (${nt*90}°, pitch ${K}°)`:`3D INSPECT (FROZEN) — nearest ${v[ot]}, pitch ${K}°, ${S}x`}else{const K=Mt==="auto"&&st>.005&&st<.995,ot=Mt==="auto"&&st>1.005&&st<1.995,J=K?`1x->2x BLEND ${Math.round(st*100)}%`:ot?`2x->4x BLEND ${Math.round((st-1)*100)}%`:Wt?re?"GLIDING (LIVE)":xe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${xe.staticBakeMs.toFixed(1)} ms`:"LIVE";k=`TRI-2D (${v[nt]} ${nt*90}°, ${S}x, TriBuf ${xe.texW}x${xe.texH}, ${J})`}else V==="3d"?k=`3D Greedy (${S}x)`:Y&&Lt&&(k=`2D Hex Instanced (${Lt.visible?Y.fullCount.toLocaleString():Y.heroCount.toLocaleString()} static inst)`);const I=y?`${(P.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*Z*Z).toFixed(1)}M vox (${Z}x${Z})`,N=y?`${Pt.length} anim + ${de.length} sculpted`:`${Z>1?at:Math.min(at,100)}`,tt=Ne>0?`  |  Crater: ${Ts.toFixed(1)} ms`:"";u.textContent=`THREE.JS WEBGL2  |  ${M} FPS (${pe.toFixed(1)} ms)  |  ${k}
World: ${I}  |  Chars: ${N}  |  GPU: ${$}
Draw calls: ${l.calls}  |  Tris: ${(l.triangles/1e6).toFixed(2)}M  |  Load: ${W.toFixed(0)} ms${tt}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(jt?`
${jt}`:"")}requestAnimationFrame(Di)}Qo().catch(R=>{const e=document.getElementById("loading");e&&(e.textContent=`Error: ${R}`),console.error(R)});
