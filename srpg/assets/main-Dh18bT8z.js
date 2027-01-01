var Da=Object.defineProperty;var La=(E,t,i)=>t in E?Da(E,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):E[t]=i;var n=(E,t,i)=>La(E,typeof t!="symbol"?t+"":t,i);import{B as ws,a as _t,b as ha,V as G,S as vs,I as zs,c as ye,C as gi,O as He,P as Wa,d as ae,D as wi,e as pa,f as Ha,G as re,g as Oa,h as Va,W as ma,U as _a,R as xa,N as vi,i as ga,j as se,M as nt,E as ra,k as $a,l as ce,m as Et,T as Na,n as qa,o as Xa,p as oa,F as ys,q as ba,r as Ya,s as Za,t as Ka,L as ja,u as na,v as Qa,w as Ja,x as tr,y as er,z as ir}from"./shaders-O_fiRQwh.js";class wa{constructor(t){n(this,"dv");n(this,"u8");n(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function bi(E,t){const i=E.u32(),r=[];let u=0;for(let l=0;l<i;l++){const o=E.i32(),f=E.i32(),_=E.i32(),d=E.u32();u+=d;const p=E.bytes(d*16),g=d*4,k=new Uint8Array(g*3),z=new Uint8Array(g),F=new Uint8Array(g*3),b=g>65535?new Uint32Array(d*6):new Uint16Array(d*6);let I=255,m=255,R=255,M=0,v=0,s=0;for(let S=0;S<d;S++){const T=S*16,W=S*4,P=W*3,N=p[T+12],ct=p[T+13],Q=p[T+14],D=p[T+15];for(let q=0;q<4;q++){const Z=p[T+q*3],wt=p[T+q*3+1],yt=p[T+q*3+2];k[P+q*3]=Z,k[P+q*3+1]=wt,k[P+q*3+2]=yt,Z<I&&(I=Z),wt<m&&(m=wt),yt<R&&(R=yt),Z>M&&(M=Z),wt>v&&(v=wt),yt>s&&(s=yt),z[W+q]=N,F[P+q*3]=ct,F[P+q*3+1]=Q,F[P+q*3+2]=D}const $=S*6;b[$]=W,b[$+1]=W+2,b[$+2]=W+1,b[$+3]=W,b[$+4]=W+3,b[$+5]=W+2}const L=new ws;L.setAttribute("aPos",new _t(k,3,!1)),L.setAttribute("aFaceId",new _t(z,1,!1)),L.setAttribute("aColor",new _t(F,3,!0)),L.setIndex(new _t(b,1)),L.boundingBox=new ha(new G(I*t,m*t,R*t),new G(M*t,v*t,s*t)),L.boundingSphere=new vs,L.boundingBox.getBoundingSphere(L.boundingSphere),r.push({origin:[o,f,_],quads:d,geometry:L})}return{chunks:r,totalQuads:u}}function ve(E,t){const{chunks:i}=bi(E,t);if(i.length===0){const z=new ws;return z.boundingSphere=new vs(new G,1),z}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let r=0,u=0;for(const z of i)r+=z.geometry.getAttribute("aPos").count,u+=z.geometry.getIndex().count;const l=new Float32Array(r*3),o=new Uint8Array(r),f=new Uint8Array(r*3),_=new Uint32Array(u);let d=0,p=0;const g=1/t;for(const z of i){const F=z.origin[0]*g,B=z.origin[1]*g,b=z.origin[2]*g,I=z.geometry.getAttribute("aPos").array,m=z.geometry.getAttribute("aFaceId").array,R=z.geometry.getAttribute("aColor").array,M=z.geometry.getIndex().array,v=m.length;for(let s=0;s<v;s++)l[(d+s)*3]=I[s*3]+F,l[(d+s)*3+1]=I[s*3+1]+B,l[(d+s)*3+2]=I[s*3+2]+b,o[d+s]=m[s],f[(d+s)*3]=R[s*3],f[(d+s)*3+1]=R[s*3+1],f[(d+s)*3+2]=R[s*3+2];for(let s=0;s<M.length;s++)_[p+s]=M[s]+d;d+=v,p+=M.length,z.geometry.dispose()}const k=new ws;return k.setAttribute("aPos",new _t(l,3,!1)),k.setAttribute("aFaceId",new _t(o,1,!1)),k.setAttribute("aColor",new _t(f,3,!0)),k.setIndex(new _t(_,1)),k.boundingBox=new ha(new G(-40,0,-40),new G(40,80,40)),k.boundingSphere=new vs(new G(0,36,0),64),k}async function va(E){const t=await fetch(`${E}.gz`);if(t.ok){const r=await t.arrayBuffer(),u=new Uint8Array(r);if(u.length>=2&&u[0]===31&&u[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),o=new Response(r).body.pipeThrough(l);return await new Response(o).arrayBuffer()}return r}const i=await fetch(E);if(!i.ok)throw new Error(`Failed to fetch ${E}: ${i.status}`);return await i.arrayBuffer()}async function sr(E){const t=await va(E),i=new wa(t),r=i.u32(),u=i.bytes(r),l=(4-r%4)%4;i.off+=l;const o=JSON.parse(new TextDecoder().decode(u)),f=bi(i,1),_=bi(i,2),d=!!o.has_4x,p=d?bi(i,4):{chunks:_.chunks,totalQuads:_.totalQuads},g=i.u32(),k=[],z=[],F=[];for(let b=0;b<g;b++){const I=i.u32(),m=[],R=[],M=[];for(let v=0;v<I;v++){m.push(ve(i,1));const s=ve(i,2);R.push(s),M.push(d?ve(i,4):s)}k.push(m),z.push(R),F.push(M)}const B=[];if(o.sculpted_chars&&o.sculpted_chars.length>0&&i.off<t.byteLength){const b=i.u32();for(let I=0;I<b;I++){const m=ve(i,1),R=ve(i,2),M=ve(i,4);B.push({g1x:m,g2x:R,g4x:M})}}return{meta:o,static1x:f.chunks,static2x:_.chunks,static4x:p.chunks,knights1x:k,knights2x:z,knights4x:F,sculpted:B,stats:{chunks1x:f.chunks.length,quads1x:f.totalQuads,chunks2x:_.chunks.length,quads2x:_.totalQuads,chunks4x:p.chunks.length,quads4x:p.totalQuads,bytes3d:t.byteLength}}}function ar(){const E=17.320508,t=10,i=20,r=[0,0],u=[0,i],l=[E,t],o=[E,-t],f=[0,-i],_=[-E,-t],d=[-E,t],p=[r,l,u,d,r,l,o,f,r,f,_,d],g=[0,0,0,0,1,1,1,1,3,3,3,3],k=new Float32Array(24);for(let F=0;F<12;F++)k[F*2]=p[F][0],k[F*2+1]=p[F][1];const z=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:k,faceIds:new Float32Array(g),indices:z}}const _s=ar();function xs(E){const t=E.u32(),i=E.bytes(t*12),r=new DataView(i.buffer,i.byteOffset,i.byteLength),u=new Int16Array(t*4),l=new Uint8Array(t*4);for(let f=0;f<t;f++){const _=f*12,d=f*4;u[d]=r.getInt16(_,!0),u[d+1]=r.getInt16(_+2,!0),u[d+2]=r.getInt16(_+4,!0),u[d+3]=r.getUint16(_+6,!0),l[d]=i[_+8],l[d+1]=i[_+9],l[d+2]=i[_+10],l[d+3]=i[_+11]}const o=new zs;return o.setAttribute("aStampPos",new _t(_s.stampPos,2)),o.setAttribute("aFaceId",new _t(_s.faceIds,1)),o.setIndex(new _t(_s.indices,1)),o.setAttribute("aVoxel",new ye(u,4,!1)),o.setAttribute("aColor",new ye(l,4,!0)),o.instanceCount=t,{geo:o,count:t}}async function rr(E){const t=await va(E),i=new wa(t),r=xs(i),u=xs(i),l=i.u32(),o=[];for(let f=0;f<l;f++){const _=i.u32(),d=[];for(let p=0;p<_;p++)d.push(xs(i).geo);o.push(d)}return{heroStatic:r.geo,fullStatic:u.geo,heroCount:r.count,fullCount:u.count,knights:o,bytes2d:t.byteLength}}const mi=2048,_i=1024,At=256,qt=128,la=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ca=[new G(0,1,0),new G(0,1,0),new G(0,0,-1),new G(0,0,1),new G(0,1,0),new G(0,1,0)];function xi(E,t){const i=new ma(E,t,{minFilter:vi,magFilter:vi,format:xa,type:_a,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=ga,i}class or{constructor(t,i,r){n(this,"keyStaticRT");n(this,"keyDynRT");n(this,"plStaticAtlasRT");n(this,"plDynAtlasRT");n(this,"keyCam");n(this,"keyOrthoSize");n(this,"keyViewMat");n(this,"plCam");n(this,"orthoMat1x");n(this,"orthoMat2x");n(this,"orthoMat4x");n(this,"pointMat1x");n(this,"pointMat2x");n(this,"pointMat4x");n(this,"clearColor",new gi(1,1,0));this.keyStaticRT=xi(mi,mi),this.keyDynRT=xi(_i,_i),this.plStaticAtlasRT=xi(At*8,At*6),this.plDynAtlasRT=xi(qt*6,qt);const u=new G().addVectors(t,i).multiplyScalar(.5),l=new G().subVectors(i,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const o=this.keyOrthoSize*.5,f=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new He(-o,o,o,-o,10,f*2.6),this.keyCam.position.copy(u).addScaledVector(r,f),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(u),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Wa(90,1,1,220);const _=p=>new ae({glslVersion:re,vertexShader:Ha,fragmentShader:pa,uniforms:{uStride:{value:p}},side:wi}),d=p=>new ae({glslVersion:re,vertexShader:Va,fragmentShader:Oa,uniforms:{uStride:{value:p},uLightOrigin:{value:new G}},side:wi});this.orthoMat1x=_(1),this.orthoMat2x=_(2),this.orthoMat4x=_(4),this.pointMat1x=d(1),this.pointMat2x=d(2),this.pointMat4x=d(4)}bakeStatic(t,i,r,u=1){const l=performance.now(),o=t.getClearColor(new gi),f=t.getClearAlpha();i.overrideMaterial=u===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,mi,mi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const _=u===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=_,this.plStaticAtlasRT.viewport.set(0,0,At*8,At*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let d=0;d<Math.min(8,r.length);d++){const p=r[d],g=new G(p.pos[0],p.pos[1],p.pos[2]);_.uniforms.uLightOrigin.value.copy(g),this.plCam.far=p.radius+8,this.plCam.updateProjectionMatrix();for(let k=0;k<6;k++){this.plCam.position.copy(g),this.plCam.up.copy(ca[k]),this.plCam.lookAt(g.clone().add(la[k])),this.plCam.updateMatrixWorld(!0);const z=d*At,F=k*At;this.plStaticAtlasRT.viewport.set(z,F,At,At),this.plStaticAtlasRT.scissor.set(z,F,At,At),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,f),performance.now()-l}updateDynamic(t,i,r,u,l){const o=t.getClearColor(new gi),f=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,_i,_i),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const _=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,d=new G(u.pos[0],u.pos[1],u.pos[2]);_.uniforms.uLightOrigin.value.copy(d),r.overrideMaterial=_,this.plDynAtlasRT.viewport.set(0,0,qt*6,qt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=u.radius+8,this.plCam.updateProjectionMatrix();for(let p=0;p<6;p++){this.plCam.position.copy(d),this.plCam.up.copy(ca[p]),this.plCam.lookAt(d.clone().add(la[p])),this.plCam.updateMatrixWorld(!0);const g=p*qt;this.plDynAtlasRT.viewport.set(g,0,qt,qt),this.plDynAtlasRT.scissor.set(g,0,qt,qt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(r,this.plCam)}r.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,f)}}const ee=Math.SQRT2,ie=Math.sqrt(6);class nr{constructor(){n(this,"staticTriRT");n(this,"triRT");n(this,"blendTriRT");n(this,"triCam",new He(-100,100,100,-100,10,2500));n(this,"quadScene",new ce);n(this,"quadCam",new He(-1,1,1,-1,0,1));n(this,"quadMat");n(this,"lastCacheKey","");n(this,"texW",64);n(this,"texH",64);n(this,"blendTexW",64);n(this,"blendTexH",64);n(this,"lastStaticBakeMs",0);n(this,"uCenter",0);n(this,"vCenter",0);n(this,"uHalf",10);n(this,"vHalf",10);n(this,"c0",0);n(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ae({glslVersion:re,vertexShader:qa,fragmentShader:Na,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Et},uLatticeHalf:{value:new Et},uGridOrigin:{value:new Et},uTexSize:{value:new Et(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Et},uLatticeHalfB:{value:new Et},uGridOriginB:{value:new Et},uTexSizeB:{value:new Et(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new nt(new Xa(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new ma(t,i,{minFilter:vi,magFilter:vi,format:xa,type:_a,colorSpace:ga,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,r,u,l,o){const f=t.matrixWorld.elements,_=new G(f[0],f[1],f[2]).normalize(),d=new G(f[4],f[5],f[6]).normalize(),p=r*.5,g=p*u;this.uCenter=i.dot(_)*ee/o,this.vCenter=i.dot(d)*ie/o,this.uHalf=g*ee/o,this.vHalf=p*ie/o,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const k=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const z=Math.ceil(this.vCenter+this.vHalf)+2,F=Math.max(4,k-this.c0),B=Math.max(4,z-this.r0),b=Math.min(4096,F*3),I=Math.min(2048,B);this.ensureSize(b,I);const m=this.c0-1/6,R=m+b/3,M=this.r0-.5,v=M+I;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(m-this.uCenter)*o/ee,this.triCam.right=(R-this.uCenter)*o/ee,this.triCam.bottom=(M-this.vCenter)*o/ie,this.triCam.top=(v-this.vCenter)*o/ie,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${o}`}render(t,i,r,u,l,o,f,_,d){let p=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,f){if(o!==this.lastCacheKey){const z=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),this.lastStaticBakeMs=performance.now()-z,this.lastCacheKey=o,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else p=!0;const g=t.properties.get(this.staticTriRT),k=t.properties.get(this.triRT);g.__webglFramebuffer&&k.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,g.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(u,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),t.render(u,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,_,d),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:p,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,r,u,l,o,f,_,d,p,g,k,z,F,B){z(p),this.configureForCamera(i,r,u,l,o,p),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(d,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(_,this.triCam);const b=this.texW,I=this.texH;z(g);const m=i.matrixWorld.elements,R=new G(m[0],m[1],m[2]).normalize(),M=new G(m[4],m[5],m[6]).normalize(),v=u*.5,s=v*l,L=r.dot(R)*ee/g,S=r.dot(M)*ie/g,T=s*ee/g,W=v*ie/g,P=Math.floor(L-T)-2,N=Math.ceil(L+T)+2,ct=Math.floor(S-W)-2,Q=Math.ceil(S+W)+2,D=Math.min(4096,Math.max(4,N-P)*3),$=Math.min(2048,Math.max(4,Q-ct));(D!==this.blendTexW||$!==this.blendTexH)&&(this.blendTexW=D,this.blendTexH=$,this.blendTriRT.setSize(D,$));const q=P-1/6,Z=q+D/3,wt=ct-.5,yt=wt+$;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(q-L)*g/ee,this.triCam.right=(Z-L)*g/ee,this.triCam.bottom=(wt-S)*g/ie,this.triCam.top=(yt-S)*g/ie,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,D,$),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(d,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(_,this.triCam),this.quadMat.uniforms.uLodMix.value=k,this.quadMat.uniforms.uLatticeCenterB.value.set(L,S),this.quadMat.uniforms.uLatticeHalfB.value.set(T,W),this.quadMat.uniforms.uGridOriginB.value.set(P,ct),this.quadMat.uniforms.uTexSizeB.value.set(D,$),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,F,B),t.render(this.quadScene,this.quadCam),{texW:b,texH:I,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function ya(){const E=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),r=new Uint16Array(36);let u=0,l=0;for(const o of E){const f=u;for(const _ of o.v)t[u*3]=_[0],t[u*3+1]=_[1],t[u*3+2]=_[2],i[u]=o.fid,u++;r[l++]=f,r[l++]=f+1,r[l++]=f+2,r[l++]=f,r[l++]=f+2,r[l++]=f+3}return{position:t,faceId:i,index:r}}function Ee(E,t=.68){const i=[],r=[],u=new Set;for(const f of E){const _=Math.max(1,Math.ceil(f.sx/t)),d=Math.max(1,Math.ceil(f.sy/t)),p=Math.max(1,Math.ceil(f.sz/t));for(let g=0;g<_;g++)for(let k=0;k<d;k++)for(let z=0;z<p;z++){if(!(g===0||g===_-1||k===0||k===d-1||z===0||z===p-1))continue;const B=f.x+(g+.5)/_*f.sx,b=f.y+(k+.5)/d*f.sy,I=f.z+(z+.5)/p*f.sz,m=`${Math.round(B*2)},${Math.round(b*2)},${Math.round(I*2)}`;u.has(m)||(u.add(m),i.push(B,b,I),r.push(f.r,f.g,f.b))}}const l=ya(),o=new zs;return o.setAttribute("position",new _t(l.position,3)),o.setAttribute("aFaceId",new _t(l.faceId,1)),o.setIndex(new _t(l.index,1)),o.setAttribute("aVoxelLocal",new ye(new Float32Array(i),3)),o.setAttribute("aVoxelColor",new ye(new Float32Array(r),3)),o.instanceCount=i.length/3,o}function lr(E,t,i){const r=new se,u=new se,l=Q=>{const D={value:new G},$={value:new oa},q={value:1},Z={value:1},wt=new ae({glslVersion:re,vertexShader:Ya,fragmentShader:ba,uniforms:{...i,uPropPos:D,uPropRot:$,uPropScale:q,uVoxSize:Z,uEmissive:{value:Q}},side:ys}),yt=new ae({glslVersion:re,vertexShader:Za,fragmentShader:pa,uniforms:{uPropPos:D,uPropRot:$,uPropScale:q,uVoxSize:Z},side:wi});return{mainMat:wt,shadowMat:yt,posU:D,rotU:$,scaleU:q,voxSizeU:Z}},o=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),f=l(1),_=new nt(o,f.mainMat),d=new nt(o,f.shadowMat);_.frustumCulled=!1,d.frustumCulled=!1;const p=new G(E.x+26,E.y+42,E.z-22);r.add(_),u.add(d);const g=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),k=l(1),z=new nt(g,k.mainMat),F=new nt(g,k.shadowMat);z.frustumCulled=!1,F.frustumCulled=!1;const B=new G(t.x-10,t.y+18,t.z+10);r.add(z),u.add(F);const b=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),I=l(0),m=new nt(b,I.mainMat);m.frustumCulled=!1,m.visible=!1,r.add(m);const R=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),M=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),v=[];for(let Q=0;Q<24;Q++){const D=Q%3===0,$=l(D?0:1),q=new nt(D?M:R,$.mainMat);q.frustumCulled=!1,q.visible=!1,r.add(q),v.push({mesh:q,mats:$,pos:new G,vel:new G,rot:new ra,rotVel:new G})}let s=99;const L=new ra,S=new $a,T=new oa;function W(Q,D,$,q){L.set(D,$,q),S.makeRotationFromEuler(L),T.setFromMatrix4(S),Q.value.copy(T)}function P(Q){s=0,I.posU.value.copy(Q),m.visible=!0;for(let D=0;D<v.length;D++){const $=v[D],q=D/v.length*Math.PI*2+D%5*.2,Z=16+D%7*5;$.pos.copy(Q),$.mats.posU.value.copy(Q),$.mesh.visible=!0,$.vel.set(Math.cos(q)*Z,22+D%6*7,Math.sin(q)*Z),$.rot.set(0,0,0),$.rotVel.set(3+D%4,2+D%5,4-D%3)}}function N(Q,D,$){if(f.posU.value.set(p.x+Math.cos(Q*.35)*14,p.y+Math.sin(Q*1.8)*3,p.z+Math.sin(Q*.35)*14),W(f.rotU,Math.sin(Q*1.4)*.08,Q*.55,Math.cos(Q*1.1)*.06),f.voxSizeU.value=$,k.posU.value.set(B.x,B.y+Math.sin(Q*2.2)*3.5,B.z),W(k.rotU,Q*.9,Q*1.35,Q*.65),k.voxSizeU.value=$,s<2.2){s+=D;const q=s<.45?.5+s*3.8:Math.max(.1,2.2-(s-.45)*2.6);m.visible=s<1.25,I.scaleU.value=q,I.voxSizeU.value=$,W(I.rotU,s*3.2,s*4.7,s*2.1);for(const Z of v)Z.vel.y-=55*D,Z.pos.addScaledVector(Z.vel,D),Z.mats.posU.value.copy(Z.pos),Z.rot.x+=Z.rotVel.x*D,Z.rot.y+=Z.rotVel.y*D,Z.rot.z+=Z.rotVel.z*D,W(Z.mats.rotU,Z.rot.x,Z.rot.y,Z.rot.z),Z.mats.scaleU.value=Math.max(.4,1-s/2.6),Z.mats.voxSizeU.value=$;if(s>=2.2){m.visible=!1;for(const Z of v)Z.mesh.visible=!1}}}function ct(Q){r.visible=Q,u.visible=Q}return{group:r,shadowGroup:u,update:N,triggerExplosion:P,setVisible:ct}}const gs=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class Bs{constructor(t,i){n(this,"e");n(this,"handle");n(this,"masksPtr");n(this,"terrainPtr");n(this,"unitsPtr");n(this,"hudPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(40,16)>>>0}static async tryLoad(t,i=0){try{const r=await fetch(t);if(!r.ok)return null;const u=await r.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(u,{}),o=l.exports;return!o.sim_create||!o.blood_alloc?null:new Bs(o,i)}catch(r){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",r),null}}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,i){return this.e.sim_command_move(this.handle,t|0,i|0)!==0}castBlast(t,i,r,u){const l=this.e.sim_cast_blast(this.handle,t,i,r,u|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}previewBlast(t,i,r,u){return this.e.sim_preview_blast(this.handle,t,i,r,u|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,r=new Uint32Array(i,this.masksPtr,64);t.set(r,0);const u=new Uint8Array(i,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(u[l*4+0]|u[l*4+1]<<8|u[l*4+2]<<16|u[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),r=[];for(let u=0;u<t;u++){const l=u*8;r.push({posX:i[l+0],posZ:i[l+1],rot4:Math.round(i[l+2]),team:Math.round(i[l+3]),clipId:Math.round(i[l+4]),chp:Math.round(i[l+5]),mhp:Math.round(i[l+6]),alive:i[l+7]>.5})}return r}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,10);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,10);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9]}}}const ua=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],bs=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],De=["Day","Dusk","Night","Dawn"],Le=["OFF","Rain","Snow","Embers"],We=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function cr(E){try{const t=await fetch(E);if(!t.ok)return null;let i;if(E.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const s=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(s)).arrayBuffer()}else i=await t.arrayBuffer();const r=new DataView(i),u=new Uint8Array(i);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const l=r.getUint32(8,!0),o=r.getUint32(12,!0),f=r.getUint32(16,!0),_=r.getUint32(20,!0),d=r.getUint32(24,!0),p=r.getUint32(28,!0);let g=32;const k=l*16,z=u.slice(g,g+k);g+=k;const F=[];for(let s=0;s<o;s++)F.push({voxelOffset:r.getUint32(g,!0),voxelCount:r.getUint32(g+4,!0),width:r.getUint32(g+8,!0),height:r.getUint32(g+12,!0),depth:r.getUint32(g+16,!0),originX:r.getUint32(g+20,!0),originY:r.getUint32(g+24,!0),originZ:r.getUint32(g+28,!0)}),g+=32;const B=f*4,b=u.slice(g,g+B);g+=B;const I=_*8,m=u.slice(g,g+I);g+=I;const R=[];for(let s=0;s<d;s++)R.push({frameCount:r.getUint32(g,!0),fps:r.getUint32(g+4,!0)}),g+=8;const M=d*p*12*16,v=u.slice(g,g+M);return{paletteBytes:z,assets:F,staticVoxelBytes:b,rigVoxelBytes:m,rigVoxelCount:_,clips:R,clipFrameBytes:v}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const ur=`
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
  f = f * f * (3.0 - 2.0 * f);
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
      var base_h = 16.0 + floor(n * 5.0) * 6.0 + fine * 2.5;
      let moat_ring = abs(dist_c - 155.0 * scale_r);
      let on_bridge = (abs(dc.x) < 16.0 * scale_r || abs(dc.y) < 16.0 * scale_r);
      var river_cut = 0.0;
      if (!on_bridge) { river_cut = smoothstep(24.0 * scale_r, 6.0 * scale_r, moat_ring); }
      base_h = mix(base_h, 10.0, river_cut);
      if (river_cut > 0.15 && base_h < 18.0) { water = max(0.0, 18.0 - base_h); }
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
    let d0 = length(n_xz - vec2<f32>(125.0, 125.0));
    let d1 = length(n_xz - vec2<f32>(387.0, 125.0));
    let d2 = length(n_xz - vec2<f32>(125.0, 387.0));
    let d3 = length(n_xz - vec2<f32>(387.0, 387.0));
    let dv = min(min(d0, d1), min(d2, d3));
    if (dv < 14.0) { new_l = min(10.0, new_l + (1.0 - dv / 14.0) * 5.0 * dt_sub); }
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
`,dr=`
struct FrameUniforms {
  cam_pos: vec4<f32>,      // xyz = look target, w = ortho height
  cam_angles: vec4<f32>,   // x = yaw, y = pitch, z = width, w = height
  fx_params: vec4<f32>,    // x = time_s, y = spell_radius, z = spell_strength, w = fx_mode (0..4)
  spell_origin: vec4<f32>, // xz = spell epicenter, y = sun_angle, w = num_lights
  cursor_meta: vec4<f32>,  // xy = hovered voxel (x,z), z = num_craters, w = cursor_active
  env_params: vec4<f32>,   // x = tod (0..3), y = weather (0..3), z = map_id (0..2), w = tactical_flags
  world_dim: vec4<u32>,    // x = wx, y = wy, z = wz, w = bx
  brick_dim: vec4<u32>,    // x = bx, y = by, z = bz, w = 0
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
  var is_lava_channel = false;

  let box_d = max(abs(dc.x), abs(dc.y));

  if (map_id == 0) {
    base_h = 16.0 + floor(n * 5.0) * 6.0 + fine * 2.5;
    let moat_ring = abs(dist_c - 155.0 * scale_r);
    let on_bridge = (abs(dc.x) < 16.0 * scale_r || abs(dc.y) < 16.0 * scale_r);
    river_cut = select(smoothstep(24.0 * scale_r, 6.0 * scale_r, moat_ring), 0.0, on_bridge);
    base_h = mix(base_h, 10.0, river_cut);

    on_citadel = box_d < 108.0 * scale_r;
    on_wall = (box_d >= 100.0 * scale_r && box_d < 108.0 * scale_r) &&
              (abs(dc.x) > 16.0 * scale_r && abs(dc.y) > 16.0 * scale_r);
    on_corner_tower = (abs(abs(dc.x) - 102.0 * scale_r) < 10.0 * scale_r &&
                       abs(abs(dc.y) - 102.0 * scale_r) < 10.0 * scale_r);
    on_dais = box_d < 46.0 * scale_r;
    if (on_citadel) { base_h = 34.0; }
    if (on_dais) { base_h = 44.0; }
    if (on_bridge && moat_ring < 26.0 * scale_r) { base_h = max(base_h, 24.0); }

    let rim = smoothstep(195.0 * scale_r, 252.0 * scale_r, dist_c);
    base_h = base_h + floor(rim * 5.0) * 8.0;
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
      let heat = exp(-age * 0.07);
      if (cu < 1.0) {
        let bowl = (1.0 - cu * cu) * (rad * 0.72);
        crater_delta = crater_delta - bowl;
        crater_scorch = max(crater_scorch, 1.0 - cu * 0.65);
        if (cu < 0.55) {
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
    let flick = floor(t * 14.0);
    for (var k = 0; k < 6; k = k + 1) {
      let a0 = f32(k) * 1.0472 + flick * 0.41;
      let p0 = center;
      let p1 = center + vec2<f32>(cos(a0), sin(a0)) * (205.0 * scale_r);
      let pa = xz - p0;
      let ba = p1 - p0;
      let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      let perp = normalize(vec2<f32>(-ba.y, ba.x));
      let zig = (value_noise(vec2<f32>(h * 14.0, f32(k) * 7.1 + flick)) - 0.5) * (26.0 * scale_r) * sin(h * 3.14159);
      let arc_pt = p0 + ba * h + perp * zig;
      let dist_arc = length(xz - arc_pt);
      let arc_w = 3.6 * scale_r;
      if (dist_arc < arc_w) {
        is_lightning_arc = true;
        let arc_h = (64.0 + sin(h * 3.14159) * 48.0) * (f32(wy_i) / 256.0) + zig * 0.5;
        lightning_y0 = clamp(i32(arc_h) - 2, 10, wy_i - 10);
        lightning_y1 = clamp(i32(arc_h) + 3, 14, wy_i - 4);
        ring_band = max(ring_band, 1.0 - dist_arc / arc_w);
      } else if (dist_arc < 16.0 * scale_r) {
        ring_band = max(ring_band, (1.0 - dist_arc / (16.0 * scale_r)) * 0.45);
      }
    }
    heave = sin(dist_c * (0.08 / scale_r) - t * 9.0) * 1.8 * spell_amp;
  } else if (fx_mode == 4) {
    let tide = sin(t * 0.9) * 0.5 + 0.5;
    heave = sin(xz.x * 0.04 + t * 3.0) * cos(xz.y * 0.04 - t * 2.6) * 2.2 * spell_amp;
    ring_band = tide * 0.45;
  }

  let fl = sample_fluid(x, z, wx_f, wz_f);
  let water_d = fl.x;
  let lava_d = fl.y;
  let melt_er = fl.z;
  let obs_cr = fl.w;
  let is_quench_zone = (water_d > 0.12 && lava_d > 0.12);

  var terrain_top = clamp(i32(round(base_h + crater_delta + heave - melt_er + obs_cr)), 2, wy_i - 28);
  // Live Blood srpg_sim.wasm Elemental Terrain Reactions physically transform 3D voxels!
  let tile_sz = max(16u, u32(round(16.0 * scale_r)));
  let tstate = sample_terrain_state(x / tile_sz, z / tile_sz);
  let is_obsidian_bridge = (tstate == 6u);
  let is_frozen_bridge = (tstate == 5u);
  let is_electrified_tile = (tstate == 2u);
  let is_burning_tile = (tstate == 3u);
  if (is_obsidian_bridge) { terrain_top = max(terrain_top, 24); }
  else if (is_frozen_bridge) { terrain_top = max(terrain_top, 20); }
  surface_y[z * u.world_dim.x + x] = terrain_top;

  var struct_top = terrain_top;
  var struct_mat = 0u;
  if (map_id == 0 && !wall_blasted) {
    if (on_corner_tower) {
      struct_top = clamp(terrain_top + 32, 2, wy_i - 12);
      struct_mat = 8u;
      if (abs(abs(dc.x) - 102.0 * scale_r) < 6.0 * scale_r && abs(abs(dc.y) - 102.0 * scale_r) < 6.0 * scale_r) {
        struct_top = clamp(terrain_top + 40, 2, wy_i - 8);
        struct_mat = 9u;
      }
    } else if (on_wall) {
      let crenel = select(11, 16, (((x / 4u) + (z / 4u)) & 1u) == 0u);
      struct_top = clamp(terrain_top + crenel, 2, wy_i - 16);
      struct_mat = 8u;
    }
    if (melt_er > 0.4) {
      struct_top = max(terrain_top, struct_top - i32(round(melt_er * 2.8)));
    }
  }

  var water_ripple = 0.0;
  if (fx_on && fx_mode != 4) {
    water_ripple = sin(xz.x * 0.18 + t * 4.5) * 0.7 + ring_band * 2.5 * spell_amp;
  }
  var water_top = terrain_top;
  if (water_d > 0.30) {
    water_top = clamp(terrain_top + i32(round(water_d + water_ripple)), terrain_top, wy_i - 10);
  }
  var lava_top = terrain_top;
  if (lava_d > 0.25) {
    lava_top = clamp(terrain_top + i32(round(lava_d)), terrain_top, wy_i - 10);
  }
  let water_level = max(water_top, lava_top);
  let has_live_lava = (lava_top > terrain_top) && (lava_d >= water_d * 0.65);

  var has_tree = false;
  var tree_top = terrain_top;
  if (map_id != 1 && !on_citadel && !wall_blasted && crater_scorch < 0.25 && melt_er < 0.45 && lava_d < 0.20 && river_cut < 0.2 && base_h > 22.0 && base_h < 68.0) {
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
  if (fx_on && fx_mode <= 2 && ring_band > 0.16 && !on_dais) {
    let dr = hash21(floor(xz / 3.0) + vec2<f32>(floor(t * 2.2) * 0.17));
    if (dr > 0.72) {
      let lift = i32(ring_band * (18.0 + dr * 32.0) * spell_amp);
      debris_y0 = clamp(struct_top + 6 + lift, 6, wy_i - 8);
      debris_y1 = clamp(debris_y0 + 3, 6, wy_i - 3);
      debris_mat = select(select(33u, 32u, dr > 0.79), 35u, dr > 0.88);
      if (fx_mode == 2 && dr > 0.76) { debris_mat = 34u; }
      has_debris = true;
    }
  }

  let crack_noise = value_noise(xz * 0.22 + vec2<f32>(t * 0.7, -t * 0.5));
  let is_ring_glow = fx_on && (fx_mode != 4) && (ring_band > 0.58 || (ring_band > 0.22 && crack_noise > 0.64));
  let is_magma_crack = fx_on && (abs(trailing_ripple) > 0.58 && crack_noise > 0.70);

  var col_solid = 0u;
  var col_fx = 0u;
  let local_col_offset = (lz * 8u + lx) * 2u;
  let max_y_written = max(
    max(struct_top, water_level + select(0, 4, is_electrified_tile || is_quench_zone)),
    max(tree_top + select(0, 4, is_burning_tile), max(select(0, debris_y1, has_debris), select(0, lightning_y1, is_lightning_arc)))
  );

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
            if (fx_mode == 2) { mat = select(34u, 33u, ring_band > 0.75); }
            else if (fx_mode == 3) { mat = select(36u, 35u, ring_band > 0.72); }
            else { mat = select(32u, 35u, ring_band > 0.78); }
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
            } else if (on_dais) {
              mat = select(8u, 14u, (((x / 6u) + (z / 6u)) & 1u) == 0u);
            } else if (on_citadel) {
              mat = select(2u, 1u, (((x / 6u) + (z / 6u)) & 1u) == 0u);
            } else if (terrain_top <= 19 && river_cut > 0.15) {
              mat = 6u;
            } else if (terrain_top > 58 || (map_id == 2 && terrain_top > 48)) {
              mat = 7u;
            } else {
              mat = select(3u, 4u, fine > 0.5);
            }
          } else if (depth < 4) {
            mat = select(5u, 2u, map_id == 1 || on_citadel);
          } else {
            mat = select(1u, 2u, (y & 7) == 0);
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
            if (lava_d < 0.85 && y == lava_top - 1 && crack_noise < 0.32) {
              mat = 2u;
            } else {
              mat = select(34u, 33u, lava_d > 1.4 && crack_noise > 0.58 && y == lava_top - 1);
              col_fx = col_fx + 1u;
            }
          } else if (is_electrified_tile && y == water_top - 1) {
            let arc = value_noise(xz * 0.38 + vec2<f32>(t * 9.0, -t * 7.5));
            mat = select(select(11u, 32u, arc > 0.38), 35u, arc > 0.64);
            if (mat >= 32u) { col_fx = col_fx + 1u; }
          } else if (is_ring_glow && y == water_top - 1) {
            mat = 32u;
            col_fx = col_fx + 1u;
          } else {
            mat = select(11u, 12u, y == water_top - 1 && (water_d < 1.65 || fine > 0.86));
          }
        } else if (is_quench_zone && y < water_level + 4 && value_noise(xz * 0.35 + vec2<f32>(t * 3.0, -t * 4.5)) > 0.45) {
          mat = 12u;
        } else if (is_burning_tile && y < terrain_top + 3 && crack_noise > 0.56) {
          mat = select(33u, 34u, y == terrain_top);
          col_fx = col_fx + 1u;
        } else if (is_electrified_tile && y == water_level && value_noise(xz * 0.45 + vec2<f32>(-t * 11.0, t * 8.0)) > 0.80) {
          mat = 36u;
          col_fx = col_fx + 1u;
        } else if (is_lightning_arc && y >= lightning_y0 && y < lightning_y1) {
          mat = select(36u, 35u, y == lightning_y0 + 2);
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
    atomicAdd(&stats[0], atomicLoad(&s_solid_count));
    atomicAdd(&stats[1], atomicLoad(&s_fx_count));
  }
}
`,fr=`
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

  var old_val = atomicLoad(&voxels[word_idx]);
  for (var tries = 0; tries < 16; tries = tries + 1) {
    let new_val = (old_val & ~mask) | shifted;
    let res = atomicCompareExchangeWeak(&voxels[word_idx], old_val, new_val);
    if (res.exchanged) { break; }
    old_val = res.old_value;
  }
  let oct_bit = 1u << ((lx >> 2u) | ((ly >> 2u) << 1u) | ((lz >> 2u) << 2u));
  if ((atomicLoad(&brick_occ[brick_id]) & oct_bit) == 0u) {
    atomicOr(&brick_occ[brick_id], oct_bit);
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
  let scale_byte = (inst.rot_and_scale >> 8u) & 0xFFu;
  let is_upscale = (scale_byte & 0x80u) != 0u;
  let scale_val = max(1, i32(scale_byte & 0x7Fu));
  let cx = i32((inst.rot_and_scale >> 16u) & 0xFFu);
  let cz = i32((inst.rot_and_scale >> 24u) & 0xFFu);

  let ax = clamp(inst.pos_x, 0, i32(su.counts.z) - 1);
  let az = clamp(inst.pos_z, 0, i32(su.brick_dim.z) - 1);
  let base_y = surface_y[u32(az) * su.counts.z + u32(ax)] + inst.pos_y_off;

  var lx = 0;
  var ly = 0;
  var lz = 0;
  var mat = 0u;

  if (inst.kind == 0u || inst.kind == 2u) {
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

  let n_craters = clamp(i32(su.brick_dim.w), 0, 32);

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
}
`,hr=`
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

  var old_val = atomicLoad(&voxels[word_idx]);
  for (var tries = 0; tries < 8; tries = tries + 1) {
    let new_val = (old_val & ~mask) | shifted;
    let res = atomicCompareExchangeWeak(&voxels[word_idx], old_val, new_val);
    if (res.exchanged) { break; }
    old_val = res.old_value;
  }
  let oct_bit = 1u << ((lx >> 2u) | ((ly >> 2u) << 1u) | ((lz >> 2u) << 2u));
  if ((atomicLoad(&brick_occ[brick_id]) & oct_bit) == 0u) {
    atomicOr(&brick_occ[brick_id], oct_bit);
  }
}

fn classify_material(mat: u32) -> u32 {
  if (mat == 6u || mat == 7u) { return FC_GRANULAR; }
  if (mat == 3u || mat == 4u || mat == 5u) { return FC_CLOD; }
  if (mat == 1u || mat == 2u || mat == 8u || mat == 14u || mat == 15u) { return FC_MASONRY; }
  if (mat == 9u || mat == 10u) { return FC_TIMBER; }
  if (mat == 13u) { return FC_FOLIAGE; }
  if (mat == 11u || mat == 12u) { return FC_SPLASH; }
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
  if (fclass == FC_CLOD) {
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
          let edge = select(0, 1, dx == 0 || dx == 2) + select(0, 1, dy == 0 || dy == 2) + select(0, 1, dz == 0 || dz == 2);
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
    let slot_cnt = max(1024u, u32(round(pu.phase_meta.z)));
    let bucket_start = (ring_idx * slot_cnt) % DEBRIS_POOL;

    let p = particles[pid];

    if (p.pos_state.w < -0.5) {
      let d2d = p.pos_state.xz - bxy;
      let dist = length(d2d);
      if (dist < brad * 2.0) {
        let sd = pid * 1664525u + u32(t * 1000.0);
        let dir = select(vec2<f32>(cos(rand01(sd) * 6.28318), sin(rand01(sd) * 6.28318)), d2d / dist, dist > 0.5);
        let falloff = pow(clamp(1.0 - dist / (brad * 2.0), 0.05, 1.0), 1.35);
        let pmeta = bitcast<u32>(p.vel_meta.w);
        let fclass = (pmeta >> 8u) & 0xFu;
        let csz = (pmeta >> 12u) & 0xFu;
        let mass_inv = select(select(1.15, 0.80, csz == 2u), 0.58, csz >= 3u);
        let kick = select(select(185.0, 225.0, fclass == FC_GRANULAR), 165.0, fclass == FC_MASONRY) * mass_inv;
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
      base_imp = select(select(210.0, 142.0, chunk_sz == 2u), 102.0, chunk_sz == 3u);
      up_bias = select(select(0.58, 0.46, chunk_sz == 2u), 0.35, chunk_sz == 3u);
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
    } else {
      chunk_sz = 1u;
      mat = select(11u, 12u, sz_r > 0.35);
      base_imp = 205.0; up_bias = 0.95;
    }

    // True 3D radial shockwave from sub-surface blast epicenter + inverse-distance pressure falloff!
    let cx_i = clamp(i32(round(bxy.x)), 2, wx_i - 3);
    let cz_i = clamp(i32(round(bxy.y)), 2, wz_i - 3);
    let ep_y = f32(clamp(surface_y[u32(cz_i) * pu.world_dim.x + u32(cx_i)], 4, wy_i - 16)) - brad * 0.28;
    let dv = vec3<f32>(f32(sx) - bxy.x, f32(sy) - ep_y, f32(sz) - bxy.y);
    let dlen = max(1.0, length(dv));
    var bdir = dv / dlen;
    bdir.y = max(0.18, bdir.y + up_bias);
    bdir.x = bdir.x + (rand01(sd + 5u) - 0.5) * 0.42;
    bdir.z = bdir.z + (rand01(sd + 6u) - 0.5) * 0.42;
    bdir = normalize(bdir);

    let pressure = pow(clamp(1.0 - rad_u * 0.78, 0.18, 1.0), 1.30);
    let spd = base_imp * (0.45 + pressure * (0.70 + rand01(sd + 10u) * 0.65));
    let vel = bdir * spd;
    let seed8 = hash_u32(sd + 7u) & 0xFFu;

    particles[pid].pos_state = vec4<f32>(f32(sx), f32(sy + 2), f32(sz), 2.8 + rand01(sd + 8u) * 1.4);
    particles[pid].vel_meta = vec4<f32>(vel, bitcast<f32>(pack_meta(mat, fclass, chunk_sz, seed8)));
    return;
  }

  let dt = clamp(pu.sim_params.y, 0.004, 0.045);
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
    let ground = max(18, surface_y[u32(gz) * pu.world_dim.x + u32(gx)]);
    if (weather_mode != 3 && i32(pos.y) <= ground + 1) {
      if (ground <= 19) { write_voxel_atomic(gx, ground + 1, gz, 12u); }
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
    grav = select(select(350.0, 370.0, sz == 2u), 395.0, sz >= 3u);
    drag = select(select(0.95, 0.42, sz == 2u), 0.22, sz >= 3u);
  } else if (fclass == FC_TIMBER) {
    grav = 315.0; drag = 1.15;
  } else if (fclass == FC_CLOD) {
    grav = 345.0; drag = 0.80;
  } else if (fclass == FC_GRANULAR) {
    grav = 290.0; drag = 2.85;
  } else if (fclass == FC_FOLIAGE) {
    grav = 110.0; drag = 5.20;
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
  let water_lvl = 18;

  if (i32(pos.y) <= max(gnd, water_lvl)) {
    if (gnd < water_lvl) {
      if (fclass == FC_SPLASH || abs(vel.y) < 38.0) {
        particles[pid].pos_state.w = 0.0;
        return;
      }
      pos.y = f32(water_lvl + 1);
      vel.y = abs(vel.y) * 0.22 + 24.0;
      vel.x = vel.x * 0.42;
      vel.z = vel.z * 0.42;
      write_voxel_atomic(gx, water_lvl, gz, 12u);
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
        let stack_off = select(0, i32(seed8 % 2u), fclass == FC_MASONRY);
        state = -1.0 - f32(stack_off);
        stamp_chunk(gx, clamp(gnd + stack_off, 1, wy_i - 4), gz, mat, fclass, sz, seed8);
        particles[pid].pos_state = vec4<f32>(pos.x, f32(gnd + stack_off), pos.z, state);
        particles[pid].vel_meta = vec4<f32>(0.0, 0.0, 0.0, bitcast<f32>(pmeta));
        return;
      }
    }
  }

  stamp_chunk(i32(pos.x), i32(pos.y), i32(pos.z), mat, fclass, sz, seed8);
  particles[pid].pos_state = vec4<f32>(pos, max(0.05, state));
  particles[pid].vel_meta = vec4<f32>(vel, bitcast<f32>(pmeta));
}
`,pr=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
  cursor_meta: vec4<f32>,
  env_params: vec4<f32>,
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
  var cached_b = vec3<i32>(-1, -1, -1);
  var cached_bid = 0u;
  var cached_occ = 0u;

  for (var iter = 0; iter < max_steps; iter = iter + 1) {
    if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) { break; }
    let b = cell >> vec3<u32>(3u);
    if (b.x != cached_b.x || b.y != cached_b.y || b.z != cached_b.z) {
      cached_b = b;
      cached_bid = (u32(b.z) * u.brick_dim.x + u32(b.x)) * u.brick_dim.y + u32(b.y);
      cached_occ = brick_occ[cached_bid];
    }
    if (cached_occ == 0u) {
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
      let o_bound = vec3<f32>(((cell >> vec3<u32>(2u)) + step_pos_i) * 4);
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
  let inv_rd = 1.0 / safe_rd;
  let t0 = (vec3<f32>(0.0) - ro) * inv_rd;
  let t1 = (wdim_f - ro) * inv_rd;
  let tmin = min(t0, t1);
  let tmax = max(t0, t1);
  let t_enter = max(max(tmin.x, tmin.y), max(tmin.z, 0.0));
  let t_exit = min(min(tmax.x, tmax.y), min(tmax.z, max_dist));
  if (t_enter >= t_exit) { return false; }

  let step_dir = vec3<i32>(select(-1, 1, rd.x >= 0.0), select(-1, 1, rd.y >= 0.0), select(-1, 1, rd.z >= 0.0));
  let step_pos_f = vec3<f32>(select(0.0, 1.0, step_dir.x > 0), select(0.0, 1.0, step_dir.y > 0), select(0.0, 1.0, step_dir.z > 0));
  let step_pos_i = vec3<i32>(select(0, 1, step_dir.x > 0), select(0, 1, step_dir.y > 0), select(0, 1, step_dir.z > 0));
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
    let b = cell >> vec3<u32>(3u);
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
      let ot = (vec3<f32>(((cell >> vec3<u32>(2u)) + step_pos_i) * 4) - ro) * inv_rd;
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
  let v_fade = smoothstep(y_max, y_min + 20.0, p.y);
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

  // Time-of-Day Presets (0=Day, 1=Dusk, 2=Night, 3=Dawn from time_of_day.json)
  let tod = i32(round(u.env_params.x)) & 3;
  var sky_bot_s = vec3<f32>(0.05, 0.08, 0.16);
  var sky_top_s = vec3<f32>(0.16, 0.25, 0.44);
  var sun_dir = normalize(vec3<f32>(cos(u.spell_origin.y) * 0.72, 0.84, sin(u.spell_origin.y) * 0.72));
  var sun_rgb = vec3<f32>(1.85, 1.66, 1.38);
  var amb_lo = vec3<f32>(0.045, 0.065, 0.13);
  var amb_hi = vec3<f32>(0.15, 0.20, 0.30);
  var light_boost = 1.15;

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
    let speck_amp = select(0.11, 0.04, hit.mat >= 64u);
    let albedo = srgb_to_lin(pal_entry.rgb) * (1.0 - speck_amp * 0.5 + speck * speck_amp);
    let emissive = pal_entry.w;

    if (emissive > 0.9) {
      hdr_color = albedo * (emissive * 2.15);
      bloom_mask = 0.90;
    } else {
      let n = vec3<f32>(hit.normal);
      let wp = vec3<f32>(hit.cell) + vec3<f32>(0.5);
      let ndl = max(dot(n, sun_dir), 0.0);

      var shadow = 1.0;
      if (ndl > 0.01) {
        if (trace_shadow(wp + n * 0.55, sun_dir, 150.0, 128)) { shadow = select(0.30, 0.20, tod == 2); }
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

      // 1-Bounce Colored Emissive GI from active Magma Craters
      var bounce_gi = vec3<f32>(0.0);
      for (var ci = 0; ci < n_craters; ci = ci + 1) {
        let cr = s_craters[ci];
        if (cr.z <= 0.5) { continue; }
        let to_c = vec3<f32>(cr.x, 26.0, cr.y) - wp;
        let d2 = dot(to_c, to_c);
        let br = cr.z * 2.4;
        if (d2 < br * br) {
          let d = sqrt(max(d2, 1.0));
          var att = 1.0 - d / br;
          att = att * att;
          let face = max(dot(n, to_c / d), 0.0) * 0.65 + 0.35;
          bounce_gi = bounce_gi + vec3<f32>(1.45, 0.44, 0.09) * (att * face * 1.15);
        }
      }

      var spell_glow = vec3<f32>(0.0);
      let fx_mode = i32(round(u.fx_params.w));
      if (fx_mode > 0) {
        if (fx_mode == 3) {
          let flash = 0.55 + 0.45 * sin(u.fx_params.x * 26.0);
          bounce_gi = bounce_gi + vec3<f32>(0.32, 0.22, 1.15) * (0.22 * flash * (1.0 - abs(n.y) * 0.35));
        } else if (fx_mode == 4) {
          let low = exp(-max(0.0, wp.y - 26.0) * 0.06);
          bounce_gi = bounce_gi + vec3<f32>(1.35, 0.36, 0.06) * (low * 0.85 * (0.45 + 0.55 * max(-n.y, 0.35)));
        } else {
          let d_ring = abs(length(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.spell_origin.xz) - u.fx_params.y);
          let g = exp(-(d_ring * d_ring) / (1150.0 * scale_r)) * u.fx_params.z;
          let gcol = select(vec3<f32>(0.18, 0.85, 1.10), vec3<f32>(1.15, 0.45, 0.12), fx_mode == 2);
          spell_glow = gcol * g * (0.45 + 0.55 * max(n.y, 0.0));
          bounce_gi = bounce_gi + gcol * (g * 0.65 * (1.0 - abs(n.y) * 0.3));
        }
      }

      let ambient = mix(amb_lo, amb_hi, n.y * 0.5 + 0.5);
      let sun_col = sun_rgb * ndl * shadow;
      hdr_color = albedo * (ambient + sun_col + dyn_light * light_boost + bounce_gi) * ao
                + albedo * (spell_glow * 1.45 + vec3<f32>(emissive * 1.65));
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
        let fresnel = clamp(0.30 + 0.42 * pow(1.0 - max(dot(-rd, wn), 0.0), 3.0), 0.24, 0.72);
        hdr_color = mix(hdr_color, refl, fresnel);
      }

      // Terrain-Projected Tactical SRPG Grid, BFS Reachable Tiles & A* Path!
      let tac_flags = i32(round(u.env_params.w));
      if ((tac_flags & 1) != 0 && hit.normal.y > 0) {
        let tile_sz = max(16, i32(round(16.0 * scale_r)));
        let tx = clamp(hit.cell.x / tile_sz, 0, 31);
        let tz = clamp(hit.cell.z / tile_sz, 0, 31);
        let lx = hit.cell.x - tx * tile_sz;
        let lz = hit.cell.z - tz * tile_sz;
        if (lx == 0 || lz == 0) {
          hdr_color = hdr_color + vec3<f32>(0.10, 0.18, 0.30);
        }
        let is_reach = ((tactical_masks[tz] >> u32(tx)) & 1u) != 0u;
        let is_path  = ((tactical_masks[32 + tz] >> u32(tx)) & 1u) != 0u;
        let on_edge = lx <= 1 || lx >= tile_sz - 2 || lz <= 1 || lz >= tile_sz - 2;
        if (is_path) {
          let b = select(0.45, 1.0, on_edge);
          hdr_color = hdr_color + vec3<f32>(1.15, 0.85, 0.14) * b;
          bloom_mask = max(bloom_mask, 0.55 * b);
        } else if (is_reach) {
          let b = select(0.28, 0.85, on_edge);
          hdr_color = hdr_color + vec3<f32>(0.08, 0.55, 1.15) * b;
          bloom_mask = max(bloom_mask, 0.35 * b);
        }
      }

      // Hover cursor + AoE Blast Radius Preview Ring
      if (u.cursor_meta.w > 0.5) {
        let dcur = vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.cursor_meta.xy;
        let box_c = max(abs(dcur.x), abs(dcur.y));
        if (box_c >= 7.0 * scale_r && box_c <= 8.8 * scale_r) {
          hdr_color = hdr_color + vec3<f32>(0.25, 1.45, 1.85);
          bloom_mask = 1.0;
        }
        if ((tac_flags & 2) != 0) {
          let aoe_r = 22.0 * scale_r;
          let rcur = length(dcur);
          if (abs(rcur - aoe_r) < 1.8 * scale_r) {
            hdr_color = hdr_color + vec3<f32>(1.65, 0.28, 0.14);
            bloom_mask = 1.0;
          } else if (rcur < aoe_r && hit.normal.y > 0) {
            hdr_color = hdr_color + vec3<f32>(0.28, 0.04, 0.02);
          }
        }
      }
    }
  }

  // Depth-Occluded Volumetric Arcane Sky Beams
  let t = u.fx_params.x;
  let wy_f = f32(u.world_dim.y);
  let half_w = vec2<f32>(f32(u.world_dim.x) * 0.5, f32(u.world_dim.z) * 0.5);
  let boss_pulse = 0.28 + 0.12 * sin(t * 2.8);
  hdr_color = hdr_color + eval_volumetric_beam(ro, rd, hit.t, half_w, 12.0 * scale_r, 44.0, wy_f, vec3<f32>(1.0, 0.78, 0.28), boss_pulse);

  for (var ci = 0; ci < n_craters; ci = ci + 1) {
    let cr = s_craters[ci];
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
`,mr=`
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
  let thresh = max(0.0, luma - 1.05);
  let w = clamp(max(v.a * 0.55, thresh), 0.0, 2.0);
  return v.rgb * w;
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let HW = i32(dims.z);
  let HH = i32(dims.w);
  let hp = vec2<i32>(i32(gid.x), i32(gid.y));
  if (hp.x >= HW || hp.y >= HH) { return; }

  let flim = vec2<i32>(i32(dims.x) - 1, i32(dims.y) - 1);
  let w = array<f32, 6>(0.196482, 0.175713, 0.121703, 0.065984, 0.028002, 0.009300);
  var acc = bright_fetch(hp, flim) * w[0];
  for (var i = 1; i <= 5; i = i + 1) {
    let off = i * 2;
    acc = acc + bright_fetch(vec2<i32>(clamp(hp.x + off, 0, HW - 1), hp.y), flim) * w[i];
    acc = acc + bright_fetch(vec2<i32>(clamp(hp.x - off, 0, HW - 1), hp.y), flim) * w[i];
  }
  textureStore(bloom_a, hp, vec4<f32>(acc, 1.0));
}
`,_r=`
@group(0) @binding(0) var bloom_a: texture_2d<f32>;
@group(0) @binding(1) var bloom_b: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> dims: vec4<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let HW = i32(dims.z);
  let HH = i32(dims.w);
  let hp = vec2<i32>(i32(gid.x), i32(gid.y));
  if (hp.x >= HW || hp.y >= HH) { return; }

  let w = array<f32, 6>(0.196482, 0.175713, 0.121703, 0.065984, 0.028002, 0.009300);
  var acc = textureLoad(bloom_a, hp, 0).rgb * w[0];
  for (var i = 1; i <= 5; i = i + 1) {
    let off = i * 2;
    acc = acc + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + off, 0, HH - 1)), 0).rgb * w[i];
    acc = acc + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - off, 0, HH - 1)), 0).rgb * w[i];
  }
  textureStore(bloom_b, hp, vec4<f32>(acc, 1.0));
}
`,xr=`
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
  col = pow(col, vec3<f32>(1.0 / 2.2));
  textureStore(out_image, px, vec4<f32>(col, 1.0));
}
`,gr=`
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
`;function da(E,t,i,r){return(E&3|(t&255)<<8|(i&255)<<16|(r&255)<<24)>>>0}function br(E,t,i){return(E&255|(t&255)<<8|(i&255)<<16)>>>0}class Ms{constructor(t,i,r,u,l,o,f,_,d,p,g,k,z,F,B,b,I){n(this,"canvas");n(this,"adapterName");n(this,"maxStorageMiB");n(this,"availableTiers");n(this,"hasRealAssets");n(this,"hasBloodWasm");n(this,"device");n(this,"bloodSim");n(this,"context");n(this,"canvasFormat");n(this,"fxPipe");n(this,"fluidPipe");n(this,"stampPipe");n(this,"particlesPipe");n(this,"renderPipe");n(this,"bloomHPipe");n(this,"bloomVPipe");n(this,"postPipe");n(this,"blitPipe");n(this,"sampler");n(this,"pack");n(this,"uniformBuf");n(this,"fluidSeedUniformBuf");n(this,"fluidBlastUniformBuf");n(this,"fluidStepUniformBuf");n(this,"stampUniformBuf");n(this,"particleHarvestUniformBuf");n(this,"particleStepUniformBuf");n(this,"bloomDimsBuf");n(this,"postUniformBuf");n(this,"statsBuf");n(this,"statsReadBuf");n(this,"paletteBuf");n(this,"staticVoxBuf");n(this,"rigVoxBuf");n(this,"clipFramesBuf");n(this,"instancesBuf");n(this,"lightsBuf");n(this,"cratersBuf");n(this,"particlesBuf");n(this,"tacticalMasksBuf");n(this,"statsZero",new Uint32Array(4));n(this,"statsPending",!1);n(this,"voxelBuf");n(this,"brickBuf");n(this,"heightBuf");n(this,"fluidABuf");n(this,"fluidBBuf");n(this,"hdrTex");n(this,"bloomATex");n(this,"bloomBTex");n(this,"outTex");n(this,"fxBindGroupA");n(this,"fxBindGroupB");n(this,"fluidSeedBG");n(this,"fluidBlastBG_AB");n(this,"fluidBlastBG_BA");n(this,"fluidStepBG_AB");n(this,"fluidStepBG_BA");n(this,"stampBindGroup");n(this,"particlesHarvestBindGroup");n(this,"particlesStepBindGroup");n(this,"renderBindGroup");n(this,"bloomHBindGroup");n(this,"bloomVBindGroup");n(this,"postBindGroup");n(this,"blitBindGroup");n(this,"texW",0);n(this,"texH",0);n(this,"halfW",0);n(this,"halfH",0);n(this,"tierIdx",0);n(this,"fxPresetIdx",0);n(this,"todIdx",0);n(this,"weatherIdx",0);n(this,"mapIdx",0);n(this,"tacticalOn",!1);n(this,"uniformF32",new Float32Array(32));n(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));n(this,"fluidSeedF32",new Float32Array(12));n(this,"fluidBlastF32",new Float32Array(12));n(this,"fluidStepF32",new Float32Array(12));n(this,"stampUniformU32",new Uint32Array(8));n(this,"particleHarvestF32",new Float32Array(20));n(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));n(this,"particleStepF32",new Float32Array(20));n(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));n(this,"bloomDimsF32",new Float32Array(4));n(this,"postUniformF32",new Float32Array(4));n(this,"instancesBufCpu",new Int32Array(384*8));n(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));n(this,"lightsBufCpu",new Float32Array(128));n(this,"cratersBufCpu",new Float32Array(128));n(this,"tacticalMasksCpu",new Uint32Array(320));n(this,"elemIdx",0);n(this,"hoverPreviewDmg",0);n(this,"craters",[]);n(this,"craterRing",0);n(this,"cursorX",256);n(this,"cursorZ",256);n(this,"cursorActive",!1);n(this,"pendingBurstX",256);n(this,"pendingBurstZ",256);n(this,"pendingBurstRad",24);n(this,"pendingBurstPhase",-1);n(this,"burstRingIdx",0);n(this,"fluidFlip",0);n(this,"fluidNeedsSeed",!0);n(this,"pendingFluidBlast",!1);n(this,"pendingFluidBlastElem",0);n(this,"fluidActiveFrames",90);n(this,"tacUnits",[]);n(this,"selectedUnitIdx",2);n(this,"movePath",[]);n(this,"pathStep",0);n(this,"lastStampedVox",0);n(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=r,this.canvasFormat=u,this.adapterName=l,this.maxStorageMiB=o,this.pack=b,this.bloodSim=I,this.hasRealAssets=b!==null,this.hasBloodWasm=I!==null,this.availableTiers=ua.filter(R=>R.vramMiB<=o),this.availableTiers.length===0&&(this.availableTiers=[ua[0]]),this.fxPipe=f,this.fluidPipe=_,this.stampPipe=d,this.particlesPipe=p,this.renderPipe=g,this.bloomHPipe=k,this.bloomVPipe=z,this.postPipe=F,this.blitPipe=B,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const m=(R,M)=>{const v=R&&R.byteLength>0?R.byteLength:M,s=i.createBuffer({size:v,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return R&&R.byteLength>0&&i.queue.writeBuffer(s,0,R.buffer,R.byteOffset,R.byteLength),s};this.paletteBuf=m(b?b.paletteBytes:null,4096),this.staticVoxBuf=m(b?b.staticVoxelBytes:null,64),this.rigVoxBuf=m(b?b.rigVoxelBytes:null,64),this.clipFramesBuf=m(b?b.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[i,r,u]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),cr("./srpg_pack.bin.gz"),Bs.tryLoad("./srpg_sim.wasm",0)]);if(!i)return null;const l=Math.min(i.limits.maxStorageBufferBindingSize,256*1024*1024),o=Math.min(i.limits.maxBufferSize,256*1024*1024),f=await i.requestDevice({requiredLimits:{maxStorageBufferBindingSize:l,maxBufferSize:o}}),_=t.getContext("webgpu");if(!_)return null;const d=navigator.gpu.getPreferredCanvasFormat();_.configure({device:f,format:d,alphaMode:"opaque"});const p=i.info,g=(p==null?void 0:p.description)||(p==null?void 0:p.device)||(p==null?void 0:p.vendor)||"WebGPU Hardware",k=Math.floor(f.limits.maxStorageBufferBindingSize/(1024*1024)),z=S=>f.createComputePipeline({layout:"auto",compute:{module:f.createShaderModule({code:S}),entryPoint:"main"}}),F=z(dr),B=z(ur),b=z(fr),I=z(hr),m=z(pr),R=z(mr),M=z(_r),v=z(xr),s=f.createShaderModule({code:gr}),L=f.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:d}]},primitive:{topology:"triangle-list"}});return new Ms(t,f,_,d,g,k,F,B,b,I,m,R,M,v,L,r,u)}catch(i){return console.warn("[webgpu] Init failed, falling back to WebGL2:",i),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,u]of t)this.tacUnits.push({team:0,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,u]of i)this.tacUnits.push({team:1,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const r=this.tier.wx/512,u=(t*16+8)*r,l=(i*16+8)*r;for(const o of this.craters){const f=u-o.cx,_=l-o.cz,d=f*f+_*_;if(d<(o.radius*.58)**2)return 99;if(d<(o.radius*1.08)**2)return 2}if(this.mapIdx===0){const o=t*16+8-256,f=i*16+8-256,_=o*o+f*f,d=Math.abs(o)<18||Math.abs(f)<18;if(_>14884&&_<21904&&!d||Math.abs(o)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu))}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const i=new Int32Array(1024).fill(999);i[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const r=[[1,0],[-1,0],[0,1],[0,-1]];for(let u=0;u<12;u++){let l=!1;for(let o=1;o<31;o++)for(let f=1;f<31;f++){const _=i[o*32+f];if(!(_>=t.moveRange))for(const[d,p]of r){const g=f+d,k=o+p,z=this.tileMoveCost(g,k);if(z>=99)continue;const F=_+z;F<=t.moveRange&&F<i[k*32+g]&&(i[k*32+g]=F,this.tacticalMasksCpu[k]|=1<<g>>>0,l=!0)}}if(!l)break}for(let u=this.pathStep;u<this.movePath.length;u++){const l=this.movePath[u];this.tacticalMasksCpu[32+l.z]|=1<<l.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,i){const r=this.tier.wx/512,u=Math.max(1,Math.min(30,Math.floor(t/r/16))),l=Math.max(1,Math.min(30,Math.floor(i/r/16)));if(this.bloodSim){const F=this.bloodSim.commandMove(u,l);return this.syncFromBloodWasm(),F}for(let F=0;F<this.tacUnits.length;F++){const B=this.tacUnits[F];if(B.team===0&&B.hp>0&&Math.abs(B.tileX-u)<=1&&Math.abs(B.tileZ-l)<=1)return this.selectedUnitIdx=F,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const o=this.tacUnits[this.selectedUnitIdx];if(!o||this.tileMoveCost(u,l)>=99)return!1;const f=new Int32Array(1024).fill(999),_=new Int32Array(1024).fill(-1),d=o.tileZ*32+o.tileX,p=l*32+u;f[d]=0;const g=[[1,0],[-1,0],[0,1],[0,-1]];for(let F=0;F<20;F++){let B=!1;for(let b=1;b<31;b++)for(let I=1;I<31;I++){const m=b*32+I,R=f[m];if(!(R>=o.moveRange))for(const[M,v]of g){const s=I+M,L=b+v,S=this.tileMoveCost(s,L);if(S>=99)continue;const T=R+S,W=L*32+s;T<=o.moveRange&&T<f[W]&&(f[W]=T,_[W]=m,B=!0)}}if(!B)break}if(f[p]>o.moveRange)return!1;const k=[];let z=p;for(let F=0;z!==d&&z>=0&&F<64;F++)k.push({x:z%32,z:Math.floor(z/32)}),z=_[z];return this.movePath=k.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const r of this.tacUnits)r.actionTimer>0&&(r.actionTimer-=t,r.actionTimer<=0&&(r.actionTimer=0,r.clipId=0));const i=this.tacUnits[this.selectedUnitIdx];if(i&&this.pathStep<this.movePath.length){const r=this.movePath[this.pathStep],u=r.x*16+8,l=r.z*16+8,o=u-i.posX,f=l-i.posZ,_=Math.hypot(o,f),d=76*t;i.clipId=1,Math.abs(o)>Math.abs(f)?i.rot4=o>0?1:3:i.rot4=f>0?0:2,_<=d?(i.posX=u,i.posZ=l,i.tileX=r.x,i.tileZ=r.z,this.pathStep++,this.pathStep>=this.movePath.length&&(i.clipId=0,this.recomputeTacticalMasks())):(i.posX+=o/_*d,i.posZ+=f/_*d)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return bs[this.fxPresetIdx]}get todLabel(){return De[this.todIdx]}get weatherLabel(){return Le[this.weatherIdx]}get mapLabel(){return We[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get elementPreset(){return gs[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%gs.length,this.elementPreset}setElementCode(t){const i=gs.findIndex(r=>r.code===t);i>=0&&(this.elemIdx=i)}nextTurn(){if(!this.bloodSim)return 1;const t=this.bloodSim.nextTurn();return this.syncFromBloodWasm(),t}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%bs.length,this.fxPreset}setFxPreset(t){const i=bs.findIndex(r=>r.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%De.length,this.todLabel}setTod(t){this.todIdx=(t%De.length+De.length)%De.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Le.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%Le.length+Le.length)%Le.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%We.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%We.length+We.length)%We.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(r=>r.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,r=i.wx>>>3,u=i.wy>>>3,l=i.wz>>>3,o=r*u*l,f=o*512,_=o*4,d=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:_,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:d,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:o,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((f+_+d+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,r,u=34){const l=Math.cos(t.pitch),o=Math.sin(t.pitch),f=Math.cos(t.yaw),_=Math.sin(t.yaw),d=l*f,p=-o,g=l*_,k=-_,z=f,F=-z*p,B=z*d-k*g,b=k*p,I=this.texW/Math.max(1,this.texH),m=t.orthoH*.5,R=this.tier.wx*1.05,M=t.camX-d*R+k*(i*m*I)+F*(r*m),v=t.camY-p*R+B*(r*m),s=t.camZ-g*R+z*(i*m*I)+b*(r*m),L=p<-.01?(u-v)/p:R;return[Math.max(8,Math.min(this.tier.wx-8,M+d*L)),Math.max(8,Math.min(this.tier.wz-8,s+g*L))]}setCursor(t,i,r){if(this.cursorX=t,this.cursorZ=i,this.cursorActive=r,r&&this.bloodSim){const u=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/u,i/u,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,i,r,u,l){const o={cx:t,cz:i,radius:r,bornTimeS:u};this.craters.length<32?this.craters.push(o):this.craters[this.craterRing%32]=o,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=r,this.pendingBurstPhase=0;const f=l!==void 0?l:this.elementPreset.code;this.pendingFluidBlast=!0,this.pendingFluidBlastElem=f,this.fluidActiveFrames=420;const _=this.tier.wx/512;if(this.bloodSim){this.bloodSim.castBlast(t/_,i/_,r/_,f),this.syncFromBloodWasm();return}for(const d of this.tacUnits)d.team===1&&d.hp>0&&Math.hypot(d.posX*_-t,d.posZ*_-i)<=r*1.4&&(d.hp=Math.max(0,d.hp-45),d.clipId=3,d.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const r=Math.min(window.devicePixelRatio||1,1.5),u=Math.max(64,Math.floor(t*r)),l=Math.max(64,Math.floor(i*r));if(u===this.texW&&l===this.texH)return;this.texW=u,this.texH=l,this.halfW=Math.max(32,u>>>1),this.halfH=Math.max(32,l>>>1),this.canvas.width=u,this.canvas.height=l,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const o=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[u,l,1],format:"rgba16float",usage:o}),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.outTex=this.device.createTexture({size:[u,l,1],format:"rgba8unorm",usage:o}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),r=this.bloomBTex.createView(),u=this.outTex.createView(),l=f=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:f}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const o=(f,_,d)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:f}},{binding:2,resource:{buffer:_}},{binding:3,resource:{buffer:d}}]});this.fluidSeedBG=o(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=o(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=o(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=o(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=o(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:r},{binding:2,resource:u},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:u},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let r=0;r<i;r++){const u=this.craters[r];t[r*4+0]=u.cx,t[r*4+1]=u.cz,t[r*4+2]=u.radius,t[r*4+3]=u.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const r=this.tier,u=r.wx>>>1,l=r.wz>>>1,o=r.wx/512,f=r.wy>=256?1:2,_=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84,d=this.instancesBufCpu,p=this.instancesBufU32;let g=0,k=128,z=0;const F=(M,v,s,L,S,T,W,P)=>{if(g>=384)return;const N=g*8;d[N+0]=M|0,d[N+1]=v|0,d[N+2]=s|0,p[N+3]=L>>>0,p[N+4]=S>>>0,p[N+5]=T>>>0,p[N+6]=W>>>0,p[N+7]=P>>>0,W>k&&(k=W),z+=W,g++},B=(M,v,s,L,S,T,W,P)=>{const N=15+M%3*16+v%16;if(N>=i.assets.length)return;const ct=i.assets[N];F(Math.round(L),S,Math.round(T),da(W,P,0,0),1,ct.voxelOffset,ct.voxelCount,br(s,0,0))},b=(M,v,s,L,S)=>{if(M>=i.assets.length)return;const T=i.assets[M],W=S>1?128|S:1;F(Math.round(v*o),0,Math.round(s*o),da(L,W,T.originX,T.originZ),2,T.voxelOffset,T.voxelCount,0)},I=Math.floor(t*10);if(B(1,I,2,u,0,l,2,f),B(0,I+4,0,u-38*o,0,l-32*o,2,f),B(0,I+8,0,u+38*o,0,l-32*o,2,f),B(2,I+2,1,u-32*o,0,l+38*o,1,f),B(2,I+10,1,u+32*o,0,l+38*o,3,f),i.assets.length>=14&&(b(6,256,360,0,3),b(6,256,152,2,3),b(7,152,256,1,3),b(7,360,256,3,3),b(5,188,362,0,2),b(5,324,362,0,2),b(5,188,150,2,2),b(5,324,150,2,2),b(11,206,306,0,3),b(11,306,306,0,3),b(11,206,206,0,3),b(11,306,206,0,3),b(12,178,322,0,2),b(12,334,322,0,2),b(12,178,190,0,2),b(12,334,190,0,2),b(9,112,384,0,2),b(9,400,384,1,2),b(9,112,128,2,2),b(9,400,128,3,2),b(13,148,330,0,2),b(13,364,330,0,2)),this.bloodSim){const M=this.bloodSim.readUnits();for(let v=0;v<M.length;v++){const s=M[v];if(!s.alive)continue;const L=s.clipId>=2?12:7.5,S=Math.floor(t*L+v*1.7)%16;B(v%3,S,s.team,s.posX*o,0,s.posZ*o,s.rot4,2)}}else for(let M=0;M<this.tacUnits.length;M++){const v=this.tacUnits[M];if(v.hp<=0)continue;const s=v.clipId>=2?12:7.5,L=Math.floor(t*s+M*1.7)%16,S=M===this.selectedUnitIdx?2:v.team;B(M%3,L,S,v.posX*o,0,v.posZ*o,v.rot4,2)}const m=Math.min(40,Math.floor(_/3)),R=_-m;for(let M=0;M<_;M++){const v=M<m,S=(v?M:M-m)/(v?m:R)*Math.PI*2,T=v?(76+M%2*14)*o:(190+M%3*18)*o,W=u+Math.cos(S)*T,P=l+Math.sin(S)*T,N=M%7===0?2:M%2===0?0:1,Q=Math.floor(t*(v?11:8)+M*1.3)%16;B(M%3,Q,N,W,0,P,M%4,2)}return this.lastStampedVox=z,this.lastStats.stampedVoxels=z,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,g*32),this.stampUniformU32[0]=g,this.stampUniformU32[1]=k,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:g,maxVox:k}}buildAndUploadLights(t){const i=this.tier,r=i.wx*.5,u=i.wz*.5,l=i.wx/512,o=this.lightsBufCpu;let f=0;const _=(p,g,k,z,F,B,b,I)=>{const m=f*8;o[m+0]=p,o[m+1]=g,o[m+2]=k,o[m+3]=z,o[m+4]=F,o[m+5]=B,o[m+6]=b,o[m+7]=I,f++};_(r,130,u,145*l,1,.78,.25,1.55),_(r-36*l,95,u-36*l,95*l,.15,.92,1,1.35),_(r+36*l,95,u-36*l,95*l,.15,.92,1,1.35);const d=1.35+Math.sin(t*9)*.18;_(178*l,58,322*l,95*l,1,.44,.1,d),_(334*l,58,322*l,95*l,1,.44,.1,d),_(178*l,58,190*l,95*l,1,.44,.1,d),_(334*l,58,190*l,95*l,1,.44,.1,d);for(let p=0;p<9;p++){const g=t*(.65+p%3*.22)+p*.69813,k=(78+p%3*48)*l,z=r+Math.cos(g)*k,F=u+Math.sin(g)*k,B=64+Math.sin(t*2.5+p)*20,b=p%3===0?[.18,.92,1]:p%3===1?[.95,.25,1]:[1,.68,.15];_(z,B,F,85*l,b[0],b[1],b[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(t,i,r,u,l,o,f,_){const d=this.tier,p=this.uniformF32,g=this.uniformU32,k=_!==void 0?_:this.fxPreset.mode;p[0]=t.camX,p[1]=t.camY,p[2]=t.camZ,p[3]=t.orthoH,p[4]=t.yaw,p[5]=t.pitch,p[6]=this.texW,p[7]=this.texH,p[8]=i,p[9]=o,p[10]=f,p[11]=k,p[12]=u,p[13]=.65,p[14]=l,p[15]=16,p[16]=this.cursorX,p[17]=this.cursorZ,p[18]=this.craters.length,p[19]=this.cursorActive?1:0,p[20]=this.todIdx,p[21]=this.weatherIdx,p[22]=this.mapIdx,p[23]=this.tacticalOn?3:0,g[24]=d.wx,g[25]=d.wy,g[26]=d.wz,g[27]=d.wx>>>3,g[28]=d.wx>>>3,g[29]=d.wy>>>3,g[30]=d.wz>>>3,g[31]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,128);const z=(B,b,I,m,R)=>{B[0]=I,B[1]=m,B[2]=this.mapIdx,B[3]=k,B[4]=this.pendingBurstX,B[5]=this.pendingBurstZ,B[6]=this.pendingBurstRad,B[7]=R,B[8]=d.wx,B[9]=d.wz,B[10]=i,B[11]=0,this.device.queue.writeBuffer(b,0,B.buffer,0,48)};this.fluidNeedsSeed&&z(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&z(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,r),this.pendingFluidBlastElem),z(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,r)*.25,0);const F=(B,b,I,m)=>{B[0]=i,B[1]=r,B[2]=this.weatherIdx,B[3]=k,B[4]=this.pendingBurstX,B[5]=this.pendingBurstZ,B[6]=this.pendingBurstRad,B[7]=this.craters.length,B[8]=m,B[9]=this.burstRingIdx%20,B[10]=3072,B[11]=0,b[12]=d.wx,b[13]=d.wy,b[14]=d.wz,b[15]=d.wx>>>3,b[16]=d.wx>>>3,b[17]=d.wy>>>3,b[18]=d.wz>>>3,b[19]=0,this.device.queue.writeBuffer(I,0,B.buffer,0,80)};this.pendingBurstPhase>=0&&F(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),F(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.38,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(t,i,r,u,l,o,f,_,d){const p=this.tier;this.stepTacticalUnits(r);const g=this.pendingBurstPhase,k=this.fluidNeedsSeed,z=this.pendingFluidBlast;this.writeUniforms(t,i,r,u,l,o,f),g===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,_&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&this.fluidActiveFrames--),this.buildAndUploadLights(i),this.buildAndUploadCraters();const{count:F,maxVox:B}=this.buildAndUploadInstances(i),b=this.device.createCommandEncoder(),I=d&&_&&!this.statsPending;if(_){if(g>=0){const m=b.beginComputePass();m.setPipeline(this.particlesPipe),m.setBindGroup(0,this.particlesHarvestBindGroup),m.dispatchWorkgroups(512,1,1),m.end()}if(k){const m=b.beginComputePass();m.setPipeline(this.fluidPipe),m.setBindGroup(0,this.fluidSeedBG),m.dispatchWorkgroups(32,32,1),m.end(),this.fluidFlip=1}else{if(z){const m=b.beginComputePass();m.setPipeline(this.fluidPipe),m.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),m.dispatchWorkgroups(32,32,1),m.end(),this.fluidFlip^=1}for(let m=0;m<4;m++){const R=b.beginComputePass();R.setPipeline(this.fluidPipe),R.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),R.dispatchWorkgroups(32,32,1),R.end(),this.fluidFlip^=1}}I&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const m=b.beginComputePass();m.setPipeline(this.fxPipe),m.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),m.dispatchWorkgroups(p.wx>>>3,1,p.wz>>>3),m.end()}if(F>0&&B>0){const m=b.beginComputePass();m.setPipeline(this.stampPipe),m.setBindGroup(0,this.stampBindGroup),m.dispatchWorkgroups(B+127>>>7,F,1),m.end()}{const m=b.beginComputePass();m.setPipeline(this.particlesPipe),m.setBindGroup(0,this.particlesStepBindGroup),m.dispatchWorkgroups(512,1,1),m.end()}I&&b.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const m=b.beginComputePass();m.setPipeline(this.renderPipe),m.setBindGroup(0,this.renderBindGroup),m.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),m.end()}{const m=b.beginComputePass();m.setPipeline(this.bloomHPipe),m.setBindGroup(0,this.bloomHBindGroup),m.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),m.end();const R=b.beginComputePass();R.setPipeline(this.bloomVPipe),R.setBindGroup(0,this.bloomVBindGroup),R.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),R.end();const M=b.beginComputePass();M.setPipeline(this.postPipe),M.setBindGroup(0,this.postBindGroup),M.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),M.end()}{const m=this.context.getCurrentTexture().createView(),R=b.beginRenderPass({colorAttachments:[{view:m,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});R.setPipeline(this.blitPipe),R.setBindGroup(0,this.blitBindGroup),R.draw(3),R.end()}this.device.queue.submit([b.finish()]),I&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const m=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=m[0],this.lastStats.fxVoxels=m[1],this.lastStats.activeBricks=m[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const u=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const o=this.tier,f={camX:o.wx*.5,camY:o.wy>=256?85:50,camZ:o.wz*.5,orthoH:o.wx*.48,yaw:.7854,pitch:.48};this.addCrater(o.wx*.36,o.wz*.62,24,.9),this.addCrater(o.wx*.66,o.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:_,maxVox:d}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(f,1.4,.016,o.wx*.5,o.wz*.5,o.wx*.25,1,1);{const M=this.device.createCommandEncoder(),v=M.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidSeedBG),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const s=M.beginComputePass();if(s.setPipeline(this.fxPipe),s.setBindGroup(0,this.fxBindGroupB),s.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),s.end(),_>0){const S=M.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(d+127>>>7,_,1),S.end()}const L=M.beginComputePass();if(L.setPipeline(this.particlesPipe),L.setBindGroup(0,this.particlesStepBindGroup),L.dispatchWorkgroups(512,1,1),L.end(),M.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([M.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const S=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=S[0],this.lastStats.fxVoxels=S[1],this.lastStats.activeBricks=S[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const p=async(M,v)=>{for(let L=0;L<3;L++){this.writeUniforms(f,1+L*.016,.016,o.wx*.5,o.wz*.5,60+L*12,1,1);const S=this.device.createCommandEncoder();if(M&1){const T=S.beginComputePass();T.setPipeline(this.fluidPipe),T.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),T.dispatchWorkgroups(32,32,1),T.end(),this.fluidFlip^=1;const W=S.beginComputePass();W.setPipeline(this.fxPipe),W.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),W.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),W.end()}if(M&2&&_>0){const T=S.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(d+127>>>7,_,1),T.end()}if(M&4){const T=S.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(M&8){const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),T.end()}if(M&16){const T=S.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const W=S.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const P=S.beginComputePass();P.setPipeline(this.postPipe),P.setBindGroup(0,this.postBindGroup),P.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),P.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const s=[];for(let L=0;L<v;L++){const S=L%30/30;this.writeUniforms({...f,yaw:.7854+S*.4},1+L*.016,.016,o.wx*.5,o.wz*.5,25+S*o.wx*.42,1,1);const T=performance.now(),W=this.device.createCommandEncoder();if(M&1){const P=W.beginComputePass();P.setPipeline(this.fluidPipe),P.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),P.dispatchWorkgroups(32,32,1),P.end(),this.fluidFlip^=1;const N=W.beginComputePass();N.setPipeline(this.fxPipe),N.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),N.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),N.end()}if(M&2&&_>0){const P=W.beginComputePass();P.setPipeline(this.stampPipe),P.setBindGroup(0,this.stampBindGroup),P.dispatchWorkgroups(d+127>>>7,_,1),P.end()}if(M&4){const P=W.beginComputePass();P.setPipeline(this.particlesPipe),P.setBindGroup(0,this.particlesStepBindGroup),P.dispatchWorkgroups(512,1,1),P.end()}if(M&8){const P=W.beginComputePass();P.setPipeline(this.renderPipe),P.setBindGroup(0,this.renderBindGroup),P.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),P.end()}if(M&16){const P=W.beginComputePass();P.setPipeline(this.bloomHPipe),P.setBindGroup(0,this.bloomHBindGroup),P.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),P.end();const N=W.beginComputePass();N.setPipeline(this.bloomVPipe),N.setBindGroup(0,this.bloomVBindGroup),N.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),N.end();const ct=W.beginComputePass();ct.setPipeline(this.postPipe),ct.setBindGroup(0,this.postBindGroup),ct.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ct.end()}this.device.queue.submit([W.finish()]),await this.device.queue.onSubmittedWorkDone(),s.push(performance.now()-T)}return s.sort((L,S)=>L-S),s[Math.floor(s.length/2)]},g=await p(1,14),k=await p(2,14),z=await p(4,14),F=await p(8,14),B=await p(16,14),b=await p(31,18),I=(this.lastStats.solidVoxels/1e6).toFixed(1),m=(this.lastStats.stampedVoxels/1e6).toFixed(2),R=`${o.wx}×${o.wy}×${o.wz} (${I}M+${m}M, ${o.vramMiB}MiB): FX=${g.toFixed(2)} St=${k.toFixed(2)} Pt65k=${z.toFixed(2)} Rn=${F.toFixed(2)} Bl=${B.toFixed(2)} Full=${b.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,b))} fps)`;u.push(R),console.log("[webgpu-bench]",R),t(u.join(`
`))}return this.setTier(i),this.fxPresetIdx=r,u.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const fa=new G(.3,.8,.55).normalize(),wr=new G(.8,.45,-.25).normalize();function vr(E,t){let i=(E-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function yr(){const E=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),r=document.getElementById("camera-dock"),u=document.getElementById("stats"),l=document.getElementById("pill-fps"),o=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),_=document.getElementById("inspect-banner"),d=document.getElementById("inspect-frame"),p=document.getElementById("compass"),g=document.getElementById("compass-needle"),k=document.getElementById("compass-pitch"),z=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),F=["N","E","S","W"],B=document.getElementById("gpu-canvas"),b=new URLSearchParams(window.location.search),I=b.get("scene"),m=b.get("mode"),R=b.get("tier"),M=b.get("fx"),v=I!=="mega";E.textContent=v?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=v?null:await Ms.tryCreate(B);s&&(R&&s.setTierById(R),M&&s.setFxPreset(M));const L=performance.now(),S=await sr(v?"./courtyard_3d.bin":"./hero_3d.bin"),T=v?null:await rr("./hero_2d.bin"),W=performance.now()-L;E.textContent="Baking static shadows and 8-light atlas…";const P=new Ka({antialias:!1,powerPreference:"high-performance"});P.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),P.setSize(window.innerWidth,window.innerHeight),P.outputColorSpace=ja,P.autoClear=!1,document.body.appendChild(P.domElement);const N=P.getContext(),ct=N.getExtension("WEBGL_debug_renderer_info"),Q=String(ct?N.getParameter(ct.UNMASKED_RENDERER_WEBGL):N.getParameter(N.RENDERER)),D=S.meta,$=new G(...D.scene_min),q=new G(...D.scene_max),Z=new G().addVectors($,q).multiplyScalar(.5),wt=Math.max(40,Math.floor((q.x-$.x)/40)*40),yt=Math.max(40,Math.floor((q.z-$.z)/40)*40),Oe=v?1:4,Ve=[];for(let e=0;e<Oe;e++)for(let a=0;a<Oe;a++)Ve.push([a,e,a*wt,e*yt]);const yi=Ve.map(([,,e,a])=>[e,a]);let K=v?1:2;const zi=(e=K)=>v?q.clone():new G(q.x+wt*(e-1),q.y,q.z+yt*(e-1)),Bi=(e=K)=>new G().addVectors($,zi(e)).multiplyScalar(.5),Dt=$.clone(),ks=zi(2);Bi(2);const Cs=v?D.lights.map(e=>({...e,pos:[...e.pos]})):D.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const x=yi[a%4];return{...e,pos:[e.pos[0]+x[0],e.pos[1],e.pos[2]+x[1]],radius:e.radius*1.15}}),ut=new or(Dt,ks,fa),Ss=Array.from({length:8},()=>new na(0,0,0,1)),Ps=Array.from({length:8},()=>new na(0,0,0,0)),$e={uAmbient:{value:v?.22:.2},uFillDir:{value:wr},uFillColor:{value:new G(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:fa},uKeyColor:{value:new G(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:v?.85:1.1},uKeyViewMat:{value:ut.keyViewMat},uKeyOrthoSize:{value:ut.keyOrthoSize},uKeyStaticTex:{value:ut.keyStaticRT.texture},uKeyDynTex:{value:ut.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ss},uLightColor:{value:Ps},uPlBias:{value:1.15},uPlStaticAtlas:{value:ut.plStaticAtlasRT.texture},uPlDynAtlas:{value:ut.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Fs(){return K>1?Cs:D.lights}function Ts(e){const a=Fs();for(let x=0;x<Math.min(8,a.length);x++){const y=a[x],w=.86+.1*Math.sin(e*9+x*1.7)+.06*Math.sin(e*23+x);Ss[x].set(y.pos[0],y.pos[1],y.pos[2],y.radius),Ps[x].set(y.color[0],y.color[1],y.color[2],y.intensity*w)}}Ts(0);const ue=new ce,Lt=new ce,Mi=new ce,Ne=new ce,ki=new ce,Ci=e=>new ae({glslVersion:re,vertexShader:Qa,fragmentShader:ba,uniforms:{...$e,uStride:{value:e}},side:ys}),ze=Ci(1),Si=Ci(2),Pi=Ci(4),qe=new se,Be=new se,Me=new se;Be.visible=!1,Me.visible=!1,ue.add(qe),ue.add(Be),ue.add(Me);const Rs=[];for(let e=0;e<Ve.length;e++){const[a,x,y,w]=Ve[e],c=new se,h=new se,C=new se;c.position.set(y,0,w),h.position.set(y,0,w),C.position.set(y,0,w),c.matrixAutoUpdate=!1,c.updateMatrix(),h.matrixAutoUpdate=!1,h.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),qe.add(c),Be.add(h),Me.add(C),Rs.push({gx:a,gz:x,q1:c,q2:h,q4:C});for(const A of S.static1x){const U=new nt(A.geometry,ze);if(U.position.set(A.origin[0],A.origin[1],A.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),c.add(U),a<2&&x<2){const O=new nt(A.geometry,ut.orthoMat1x);O.position.set(A.origin[0]+y,A.origin[1],A.origin[2]+w),O.matrixAutoUpdate=!1,O.updateMatrix(),Mi.add(O)}}for(const A of S.static2x){const U=new nt(A.geometry,Si);U.position.set(A.origin[0],A.origin[1],A.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),h.add(U)}for(const A of S.static4x){const U=new nt(A.geometry,Pi);U.position.set(A.origin[0],A.origin[1],A.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),C.add(U)}}ut.bakeStatic(P,Mi,Cs,1),Mi.clear();const de=new G(...D.lights[0].pos),Gs=D.lights[0].radius+40,Xe=[];for(const e of D.spots_100)Xe.push([e[0],e[1],e[2]]);if(!v)for(let e=0;e<900;e++){const a=D.spots_100[e%D.spots_100.length],x=e<100?1+e%3:e%yi.length,[y,w]=yi[x],c=e>=100?(e*37%19-9)*2:0,h=e>=100?(e*53%19-9)*2:0;Xe.push([a[0]+y+c,a[1],a[2]+w+h])}const Rt=[];for(let e=0;e<Xe.length;e++){const a=Xe[e],x=e%S.knights1x.length,y=new G(a[0],a[1],a[2]),w=y.distanceTo(de)<=Gs,c=new nt(S.knights1x[x][0],ze);c.position.copy(y),c.matrixAutoUpdate=!1,c.updateMatrix(),Lt.add(c);const h=new nt(S.knights1x[x][0],ut.orthoMat1x);h.position.copy(y),h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new nt(S.knights1x[x][0],ut.pointMat1x);C.position.copy(y),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=w,ki.add(C),Rt.push({main:c,key:h,pl:C,arch:x,phase:e*.137,nearFire:w,spot:a})}const fe=[];if(D.sculpted_chars&&S.sculpted.length>0){const e=[];for(let a=0;a<D.sculpted_chars.length;a++){const x=D.sculpted_chars[a];e.push({archIdx:a,pos:x.pos,hover:x.id==="spectral_steed",label:x.label})}if(D.extra_sculpted)for(const a of D.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const x=S.sculpted[a.archIdx];if(!x)continue;const y=new G(...a.pos),w=y.distanceTo(de)<=Gs+40,c=new nt(x.g1x,ze);c.position.copy(y),c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.updateMatrix(),Lt.add(c);const h=new nt(x.g1x,ut.orthoMat1x);h.position.copy(y),h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new nt(x.g1x,ut.pointMat1x);C.position.copy(y),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=w,ki.add(C),fe.push({main:c,key:h,pl:C,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const Xt=new G;for(const e of D.hero_spots)Xt.x+=e[0],Xt.y+=e[1]+.55*D.kh,Xt.z+=e[2];Xt.divideScalar(D.hero_spots.length);const he=lr(Xt,de,$e);Lt.add(he.group),Ne.add(he.shadowGroup);const Fi=ya();function Ti(e,a,x,y,w,c,h,C,A,U,O){const Y=new zs;Y.setAttribute("position",new _t(Fi.position,3)),Y.setAttribute("aFaceId",new _t(Fi.faceId,1)),Y.setIndex(new _t(Fi.index,1));const et=new Float32Array(e*4),j=new Float32Array(e*4);let at=O;const tt=()=>(at=at*1664525+1013904223>>>0,at/4294967296);for(let J=0;J<e;J++)et[J*4]=tt()*x.x,et[J*4+1]=tt()*x.y,et[J*4+2]=tt()*x.z,et[J*4+3]=tt(),j[J*4]=C[0],j[J*4+1]=C[1],j[J*4+2]=C[2],j[J*4+3]=A+tt()*(U-A);Y.setAttribute("aSeed",new ye(et,4)),Y.setAttribute("aColor",new ye(j,4)),Y.instanceCount=e;const Bt=new G(w,c,h),lt=new ae({glslVersion:re,vertexShader:tr,fragmentShader:Ja,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:x},uVelocity:{value:y},uVoxSize:{value:Bt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:ys}),Nt=new nt(Y,lt);return Nt.frustumCulled=!1,{mesh:Nt,mat:lt,geo:Y,baseSize:Bt}}const Ri=wt*2+80,Gi=yt*2+80,Gt=Ti(24e3,new G(Dt.x-20,Dt.y,Dt.z-20),new G(Ri,440,Gi),new G(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Ut=Ti(24e3,new G(Dt.x-20,Dt.y,Dt.z-20),new G(Ri,440,Gi),new G(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),It=Ti(1e4,new G(Dt.x-40,ks.y+40,Dt.z-40),new G(Ri,36,Gi),new G(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Lt.add(Gt.mesh),Lt.add(Ut.mesh),Lt.add(It.mesh);const Mt=new nr,Ye=new ce,za=new He(-1,1,1,-1,-1,1),Us={value:new Et(0,0)},Is={value:.234},As={value:new Et(window.innerWidth,window.innerHeight)},Es=e=>new ae({glslVersion:re,vertexShader:ir,fragmentShader:er,uniforms:{...$e,uInstOffset:{value:e},uPanPx:Us,uScale:Is,uViewport:As},depthTest:!1,depthWrite:!1,side:wi}),Ds=Es(new G(0,0,0));let pe=null,Wt=null;const ke=[];if(T){pe=new nt(T.heroStatic,Ds),pe.frustumCulled=!1,pe.renderOrder=0,Ye.add(pe),Wt=new nt(T.fullStatic,Ds),Wt.frustumCulled=!1,Wt.visible=!1,Wt.renderOrder=0,Ye.add(Wt);for(let e=0;e<D.spots_100.length;e++){const a=D.spots_100[e],x=e%T.knights.length,y=Es(new G(a[0],a[1],a[2])),w=new nt(T.knights[x][0],y);w.frustumCulled=!1;const c=a[0]+a[1]+a[2];w.renderOrder=10+c,Ye.add(w),ke.push({mesh:w,mat:y,arch:x,phase:e*.137,spot:a,depth:c})}}let Ze=0,Ui=0;function Ba(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],x=a[Ze%a.length];Ze++;const y=new G(de.x+x[0],de.y-1,de.z+x[1]),w=11;let c=0;const h=(C,A)=>{for(const U of C){const O=U.origin[0],Y=U.origin[1],et=U.origin[2],j=16*A;if(y.x+w<O||y.x-w>O+j||y.y+w<Y||y.y-w>Y+j||y.z+w<et||y.z-w>et+j)continue;const at=U.geometry.getAttribute("aPos"),tt=U.geometry.getAttribute("aColor"),Bt=at.array,lt=tt.array;let Nt=!1;for(let J=0;J<at.count;J++){const bt=O+Bt[J*3]*A,Ct=Y+Bt[J*3+1]*A,hs=et+Bt[J*3+2]*A,ps=bt-y.x,ms=Ct-y.y,St=hs-y.z,Ie=Math.hypot(ps,ms*.7,St);if(Ie<w){const Ae=Math.round((1-Ie/w)*6.5/A);Bt[J*3+1]=Math.max(0,Bt[J*3+1]-Ae);const pi=Math.max(0,1-Ie/(w*.55));lt[J*3]=Math.min(255,Math.round(lt[J*3]*.25+pi*185)),lt[J*3+1]=Math.min(255,Math.round(lt[J*3+1]*.22+pi*65)),lt[J*3+2]=Math.round(lt[J*3+2]*.2),Nt=!0}}Nt&&(at.needsUpdate=!0,tt.needsUpdate=!0,c++)}};h(S.static1x,1),h(S.static2x,2),h(S.static4x,4),Ui=performance.now()-e,he.triggerExplosion(new G(y.x,y.y+5,y.z)),Mt.invalidateCache(),console.log(`[crater] Carved ${c} chunks in ${Ui.toFixed(2)} ms`)}const Ii=v?125:D.kh*Math.sqrt(2/3)/.3,Ai=v?285:520,Ls=()=>v?430:520*Math.max(2,K),Ma=()=>v?680:760*Math.max(2,K),ka=v?950:2100,ht=new He(-100,100,100,-100,10,6400);let V=!v&&s&&m!=="tri2d"&&m!=="3d"&&m!=="2d"?"gpu":m==="3d"?"3d":m==="2d"&&T?"2d":"tri2d";const H={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:.785398,pitch:.46};let oe=H.orthoH,Ke=H.camX,je=H.camZ,Ht=1.4,Ce=0,kt=!1;function Ws(){if(!s)return;const e=s.tier;H.camX=e.wx*.5,H.camY=e.wy>=256?82:48,H.camZ=e.wz*.5,H.orthoH=e.wx*.48,oe=H.orthoH,Ke=H.camX,je=H.camZ,Ht=1.1,kt=!0}let Ot=!0,Se=!1,Yt=!v,rt=v?Rt.length:100,Zt=8,zt="auto",pt=v?0:2,xt=v?"wide":"hero",Pe=!0;const ne=Math.atan(1/Math.SQRT2),Ca=.16,Sa=1.44;let ot=0,gt=0,vt=ne,Kt=!1,Vt=!1,Hs=0,Ei=0,Di=ne,Qe=0,me=1,Os=.34;const Je=v?Ai:Ii,Fe=new G(Z.x,$.y+60,Z.z),ti=v?Fe:Xt;let it=Je,Pt=Je;const ft=ti.clone(),Ft=ti.clone();let jt=!1,$t=1,Vs=.44,Li=Je,ei=Je;const $s=ti.clone(),ii=ti.clone();let Qt=12,_e=8,Jt="",xe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},le=!1,st=0;const si=new gi(.24,.34,.56);function Pa(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),x=Math.min(410,640*a),y=x*.74,w=Math.min(820,1260*a),c=w*.78;return{b1Lo:y,b1Hi:x,b2Lo:c,b2Hi:w}}function ge(){return zt==="1x"?1:zt==="2x"?2:zt==="4x"?4:st<.5?1:st<1.5?2:4}function Ns(e,a){qe.visible=e===1,Be.visible=e===2,Me.visible=e===4;const x=e===4?Pi:e===2?Si:ze,y=e===4?ut.orthoMat4x:e===2?ut.orthoMat2x:ut.orthoMat1x,w=K>1?rt:Math.min(rt,100);for(let c=0;c<w;c++){const h=Rt[c],C=e===4?S.knights4x[h.arch]:e===2?S.knights2x[h.arch]:S.knights1x[h.arch],A=Math.floor(((a/1.6+h.phase)%1+1)%1*C.length)%C.length,U=C[A];h.main.geometry=U,h.main.material=x,h.key.geometry=U,h.key.material=y,h.nearFire&&(h.pl.geometry=U);const O=e>1?Math.round(h.spot[0]/e)*e:h.spot[0],Y=e>1?Math.round(h.spot[1]/e)*e:h.spot[1],et=e>1?Math.round(h.spot[2]/e)*e:h.spot[2];(h.main.position.x!==O||h.main.position.y!==Y||h.main.position.z!==et)&&(h.main.position.set(O,Y,et),h.main.updateMatrix(),h.key.position.set(O,Y,et),h.key.updateMatrix(),h.pl.position.set(O,Y,et),h.pl.updateMatrix())}for(const c of fe){const h=S.sculpted[c.archIdx],C=e===4?h.g4x:e===2?h.g2x:h.g1x;c.main.geometry=C,c.main.material=x,c.key.geometry=C,c.key.material=y,c.pl.visible&&(c.pl.geometry=C);const A=c.hover?Math.round(Math.sin(a*2.2)*2)*e:0,U=e>1?Math.round(c.spot[0]/e)*e:c.spot[0],O=(e>1?Math.round(c.spot[1]/e)*e:c.spot[1])+A,Y=e>1?Math.round(c.spot[2]/e)*e:c.spot[2];(c.main.position.x!==U||c.main.position.y!==O||c.main.position.z!==Y)&&(c.main.position.set(U,O,Y),c.main.updateMatrix(),c.key.position.set(U,O,Y),c.key.updateMatrix(),c.pl.position.set(U,O,Y),c.pl.updateMatrix())}he.update(a,0,e),qs(e)}function qs(e){const a=Math.max(1,it/160),x=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),y=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),w=Math.max(.25,Math.min(1,Math.pow(a,-.55))),c=e>=4?1:Ut.baseSize.y;Gt.mat.uniforms.uVoxSize.value.set(Gt.baseSize.x*e,Gt.baseSize.y*e,Gt.baseSize.z*e),Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*e,c*e,Ut.baseSize.z*e),It.mat.uniforms.uVoxSize.value.set(It.baseSize.x*e,It.baseSize.y*e,It.baseSize.z*e),Gt.mat.uniforms.uAlphaScale.value=y,Ut.mat.uniforms.uAlphaScale.value=x,It.mat.uniforms.uAlphaScale.value=w;const h=(v?.35:1)*(e>=4?.55:e>=2?.78:1);Gt.geo.instanceCount=Math.round((pt===3?16e3:8e3)*h),Ut.geo.instanceCount=Math.round((pt===3?16e3:1e4)*h),It.geo.instanceCount=Math.round((pt===3?8e3:3500)*h)}function mt(){const e=V==="gpu"&&s!==null;B.style.display=e?"block":"none",P.domElement.style.display=e?"none":"block";const a=ge();qe.visible=a===1,Be.visible=a===2,Me.visible=a===4;for(const w of Rs){const c=w.gx<K&&w.gz<K;w.q1.visible=c,w.q2.visible=c,w.q4.visible=c}$e.uLightCount.value=Zt,he.setVisible(Yt),Mt.quadMat.uniforms.uGridLine.value=Se?.55:0;const x=K>1?rt:Math.min(rt,Math.min(100,Rt.length));for(let w=0;w<Rt.length;w++){const c=w<x,h=Rt[w];h.main.visible=c,h.key.visible=c,h.pl.visible=c&&h.nearFire;const C=a>1?Math.round(h.spot[0]/a)*a:h.spot[0],A=a>1?Math.round(h.spot[1]/a)*a:h.spot[1],U=a>1?Math.round(h.spot[2]/a)*a:h.spot[2];(h.main.position.x!==C||h.main.position.y!==A||h.main.position.z!==U)&&(h.main.position.set(C,A,U),h.main.updateMatrix(),h.key.position.set(C,A,U),h.key.updateMatrix(),h.pl.position.set(C,A,U),h.pl.updateMatrix()),w<ke.length&&(ke[w].mesh.visible=w<Math.min(rt,100))}for(const w of fe){const c=a>1?Math.round(w.spot[0]/a)*a:w.spot[0],h=a>1?Math.round(w.spot[1]/a)*a:w.spot[1],C=a>1?Math.round(w.spot[2]/a)*a:w.spot[2];!w.hover&&(w.main.position.x!==c||w.main.position.y!==h||w.main.position.z!==C)&&(w.main.position.set(c,h,C),w.main.updateMatrix(),w.key.position.set(c,h,C),w.key.updateMatrix(),w.pl.position.set(c,h,C),w.pl.updateMatrix())}Gt.mesh.visible=pt===1||pt===3,Ut.mesh.visible=pt===2||pt===3,It.mesh.visible=pt>0;const y=v?.35:1;if(Gt.geo.instanceCount=Math.round((pt===3?16e3:8e3)*y),Ut.geo.instanceCount=Math.round((pt===3?16e3:1e4)*y),It.geo.instanceCount=Math.round((pt===3?8e3:3500)*y),pe&&Wt){const w=it>230||xt!=="hero";pe.visible=!w,Wt.visible=w}}function Fa(){const e=window.innerWidth,a=window.innerHeight,x=e/Math.max(1,a),y=it*.5,w=y*x;ht.left=-w,ht.right=w,ht.top=y,ht.bottom=-y,ht.updateProjectionMatrix();const c=Math.cos(vt),h=Math.sin(vt),C=Math.PI*.25-gt,A=new G(Math.cos(C)*c,h,Math.sin(C)*c);ht.position.copy(ft).addScaledVector(A,ka),ht.up.set(0,1,0),ht.lookAt(ft),ht.updateMatrixWorld(!0),As.value.set(e,a);const U=ft.x-ft.z,O=-ft.x+2*ft.y-ft.z;Us.value.set(-U*17.320508,-O*10);const Y=a*Math.sqrt(2/3)/(it*20);Is.value=Y}function Ta(e){const a=V==="2d"?1:ge(),x=a===4?Pi:a===2?Si:ze,y=a===4?ut.orthoMat4x:a===2?ut.orthoMat2x:ut.orthoMat1x,w=K>1?rt:Math.min(rt,Rt.length);for(let c=0;c<w;c++){const h=Rt[c],C=a===4?S.knights4x[h.arch]:a===2?S.knights2x[h.arch]:S.knights1x[h.arch],A=Math.floor(((e/1.6+h.phase)%1+1)%1*C.length)%C.length,U=C[A];if(h.main.geometry=U,h.main.material=x,h.key.geometry=U,h.key.material=y,h.nearFire&&(h.pl.geometry=U),T&&c<ke.length){const O=ke[c];O.mesh.geometry=T.knights[O.arch][A]}}for(const c of fe){const h=S.sculpted[c.archIdx],C=a===4?h.g4x:a===2?h.g2x:h.g1x;if(c.main.geometry=C,c.main.material=x,c.key.geometry=C,c.key.material=y,c.pl.visible&&(c.pl.geometry=C),c.hover){const A=Math.round(Math.sin(e*2.2)*2)*a,U=a>1?Math.round(c.spot[0]/a)*a:c.spot[0],O=(a>1?Math.round(c.spot[1]/a)*a:c.spot[1])+A,Y=a>1?Math.round(c.spot[2]/a)*a:c.spot[2];c.main.position.y!==O&&(c.main.position.set(U,O,Y),c.main.updateMatrix(),c.key.position.set(U,O,Y),c.key.updateMatrix(),c.pl.position.set(U,O,Y),c.pl.updateMatrix())}}}function Wi(e,a,x,y=!0){const w=V==="2d"?1:ge();x||(Ta(e),Ts(e),he.update(e,a,w),Gt.mat.uniforms.uTime.value=e,Ut.mat.uniforms.uTime.value=e,It.mat.uniforms.uTime.value=e),qs(w),Fa(),x||ut.updateDynamic(P,Ne,ki,Fs()[0],w);const c=window.innerWidth,h=window.innerHeight,C=c/Math.max(1,h);if(V==="tri2d"&&!x){const A=zt==="auto"&&st>.005&&st<.995,U=zt==="auto"&&st>1.005&&st<1.995;if(A||U){const O=A?1:2,Y=A?2:4,et=A?st:st-1;xe=Mt.renderBlended(P,ht,ft,it,C,ot,ue,Lt,si,O,Y,et,j=>Ns(j,e),c,h),Ns(w,e)}else{const O=Mt.configureForCamera(ht,ft,it,C,ot,w)+`|L${Zt}|D${Ze}|W${K}`;xe=Mt.render(P,N,ue,Lt,si,O,Ot&&y,c,h)}}else V==="2d"&&!x?(P.setRenderTarget(null),P.setScissorTest(!1),P.setViewport(0,0,c,h),P.setClearColor(si,1),P.clear(!0,!0,!1),P.render(Ye,za)):(P.setRenderTarget(null),P.setScissorTest(!1),P.setViewport(0,0,c,h),P.setClearColor(si,1),P.clear(!0,!0,!1),P.render(ue,ht),P.render(Lt,ht))}let Te=!1;async function Hi(){if(Te)return;if(Te=!0,V==="gpu"&&s){u.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Jt=await s.runCeilingBench(c=>{Jt=c,u.textContent=`Running WebGPU Compute Ceiling Bench…
${c}`})}finally{Te=!1}return}const e={renderMode:V,useTriCache:Ot,showProps:Yt,nKnights:rt,nLights:Zt,lodMode:zt,worldGrid:K,weatherIdx:pt,viewPreset:xt,camSize:it,yaw:gt,pitch:vt,angleIdx:ot,lodPos:st,tgt:ft.clone()},a=v?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],y=[v?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],w=new Uint8Array(4);for(const c of a){V=c.mode,Ot=c.cache,K=c.grid,Yt=!v,rt=c.knights,Zt=c.lights,zt=c.lod,st=c.lod==="4x"?2:c.lod==="2x"?1:0,pt=c.weather,xt=c.view,ot=0,gt=0,vt=ne,it=c.view==="mega"?Ls():c.view==="wide"?Ai:Ii,ft.copy(c.view==="mega"?K>1?Bi(K):Fe:c.view==="wide"?v?Fe:Z:Xt),Mt.invalidateCache(),mt();for(let O=0;O<10;O++)Wi(Qt+O*.016,.016,!1),N.readPixels(0,0,1,1,N.RGBA,N.UNSIGNED_BYTE,w),await new Promise(Y=>requestAnimationFrame(Y));const h=[];for(let O=0;O<30;O++){const Y=performance.now();Wi(Qt+O*.016,.016,!1),N.readPixels(0,0,1,1,N.RGBA,N.UNSIGNED_BYTE,w),h.push(performance.now()-Y),await new Promise(et=>requestAnimationFrame(et))}h.sort((O,Y)=>O-Y);const C=h[Math.floor(h.length/2)],A=h[Math.floor(h.length*.95)],U=`${c.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${A.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;y.push(U),console.log("[web-bench]",U),Jt=y.join(`
`),u.textContent=`Running benchmark (${y.length-1}/${a.length})...
${Jt}`}V=e.renderMode,Ot=e.useTriCache,K=e.worldGrid,Yt=e.showProps,rt=e.nKnights,Zt=e.nLights,zt=e.lodMode,st=e.lodPos,pt=e.weatherIdx,xt=e.viewPreset,it=e.camSize,Pt=e.camSize,ot=e.angleIdx,gt=e.yaw,vt=e.pitch,ft.copy(e.tgt),Ft.copy(e.tgt),Mt.invalidateCache(),mt(),X(),Te=!1}const ai=document.getElementById("btn-mode"),Oi=document.getElementById("btn-gpu-tier-top"),Vi=document.getElementById("btn-gpu-fx-top"),$i=document.getElementById("btn-gpu-tod-top"),ri=document.getElementById("btn-gpu-tactics-top"),Xs=document.getElementById("btn-gpu-bench-top"),Ni=document.getElementById("btn-gpu-tier"),qi=document.getElementById("btn-gpu-fx"),Xi=document.getElementById("btn-gpu-tod"),Yi=document.getElementById("btn-gpu-weather"),Zi=document.getElementById("btn-gpu-map"),oi=document.getElementById("btn-gpu-tactics"),Ki=document.getElementById("btn-gpu-elem"),ji=document.getElementById("btn-gpu-turn"),Qi=document.getElementById("btn-gpu-clear-craters"),ni=document.getElementById("btn-world"),Ji=document.getElementById("btn-turn"),Re=document.getElementById("btn-cache"),Ge=document.getElementById("btn-grid"),Ue=document.getElementById("btn-props"),ts=document.getElementById("btn-crater-quick"),es=document.getElementById("btn-view-quick"),li=document.getElementById("btn-drawer"),is=document.getElementById("btn-knights"),ci=document.getElementById("btn-lights"),ui=document.getElementById("btn-weather"),ss=document.getElementById("btn-bench"),Ra=document.getElementById("btn-rot-l"),Ga=document.getElementById("btn-rot-r"),Ua=document.getElementById("btn-zoom-in"),Ia=document.getElementById("btn-zoom-out");function as(e){i.classList.toggle("collapsed",!e),li.textContent=e?"Controls ▴":"Controls ▾",li.classList.toggle("active",e)}function be(e,a){d.classList.toggle("visible",e),_.classList.toggle("visible",e),k.classList.toggle("visible",e),a&&(_.textContent=a)}function rs(){const e=V==="gpu"?H.yaw-Math.PI*.25:gt,a=V==="gpu"?H.pitch:vt,x=e*180/Math.PI;g.style.transform=`rotate(${-x.toFixed(1)}deg)`;const y=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let c=0;c<4;c++)z[c].classList.toggle("nearest",c===y);const w=Math.round(a*180/Math.PI);k.textContent=`${w}°`}function X(){const e=V==="gpu"&&s!==null;o.textContent=v?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":V==="tri2d"?"TRI-2D":V==="3d"?"3D":"2D-INST";if(f.textContent=a,f.classList.toggle("gpu-accent",e),ai.textContent=`Mode: ${a}`,ai.classList.toggle("active",V==="tri2d"||e),ai.classList.toggle("gpu-accent",e),Oi.style.display=e?"inline-block":"none",Vi.style.display=e?"inline-block":"none",$i.style.display=e?"inline-block":"none",ri.style.display=e?"inline-block":"none",Xs.style.display=e?"inline-block":"none",Ni.style.display=e?"inline-block":"none",qi.style.display=e?"inline-block":"none",Xi.style.display=e?"inline-block":"none",Yi.style.display=e?"inline-block":"none",Zi.style.display=e?"inline-block":"none",oi.style.display=e?"inline-block":"none",Ki.style.display=e?"inline-block":"none",ji.style.display=e?"inline-block":"none",Qi.style.display=e?"inline-block":"none",e&&s){const c=s.tier,h=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(c.wx*c.wy*c.wz*.2/1e6)}M`;Oi.textContent=`${c.wx}×${c.wy}×${c.wz} (${h} Vox)`,Ni.textContent=`Volume: ${c.label}`,Vi.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,qi.textContent=`FX: ${s.fxPreset.label}`,$i.textContent=`Time: ${s.todLabel}`,Xi.textContent=`Time: ${s.todLabel}`,Yi.textContent=`Weather: ${s.weatherLabel}`,Zi.textContent=`Map: ${s.mapLabel}`,ri.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,ri.classList.toggle("active",s.isTacticalOn),oi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,oi.classList.toggle("active",s.isTacticalOn),Ki.textContent=`Element: ${s.elementPreset.label}`;const C=s.getBloodHud();ji.textContent=C?`End Turn (R${C.round})`:"End Turn",Qi.textContent=`Clear Craters (${s.lastStats.craterCount})`,ts.textContent="Blast Crater!",ss.textContent="Run GPU Ceiling Bench"}else ts.textContent="Crater!",ss.textContent="Run A/B Bench";const x=(2.704*K*K).toFixed(1);ni.style.display=v||e?"none":"inline-block",ni.textContent=`World: ${K}x${K} (${x}M)`,ni.classList.toggle("active",K>1),Ji.style.display=e?"none":"inline-block",Ji.textContent=`Turn 90° (${F[ot]} ${ot*90}°)`,Re.style.display=e?"none":"inline-block",Re.textContent=`Cache: ${Ot?"ON":"OFF"}`,Re.classList.toggle("active",Ot),Ge.style.display=e?"none":"inline-block",Ge.textContent=`Grid: ${Se?"ON":"OFF"}`,Ge.classList.toggle("active",Se),Ue.style.display=e?"none":"inline-block",Ue.textContent=`Props: ${Yt?"ON":"OFF"}`,Ue.classList.toggle("active",Yt);const y=v?Rt.length+fe.length:K>1?rt:Math.min(rt,100);is.textContent=v?`Chars: ${y}`:`Knights: ${y}`,is.style.display=v||e?"none":"inline-block",ci.style.display=e?"none":"inline-block",ci.textContent=`Lights: ${Zt}`,ui.style.display=e?"none":"inline-block",ui.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][pt]}`;const w=e?xt==="mega"?"Full Vista":xt==="wide"?"Citadel":"Close-Up":v?xt==="mega"?"Overview":xt==="wide"?"Arena":"Close-Up":xt==="mega"?"Mega":xt==="wide"?"Wide":"Hero";es.textContent=`View: ${w}`,es.classList.toggle("active",xt!==(v?"wide":"hero"))}function di(e,a=.46){if(xt=e,V==="gpu"&&s){const x=s.tier;H.camX=x.wx*.5,H.camZ=x.wz*.5,oe=e==="hero"?x.wx*.24:e==="wide"?x.wx*.48:x.wx*.92,X();return}Li=it,ei=e==="mega"?Ls():e==="wide"?Ai:Ii,Pt=ei,$s.copy(ft),ii.copy(e==="mega"?K>1?Bi(K):Fe:e==="wide"?v?Fe:Z:Xt),Ft.copy(ii),$t=0,Vs=a,jt=!0,X()}function Ys(){const e=["hero","wide","mega"],a=e[(e.indexOf(xt)+1)%e.length];di(a,.48)}function te(e,a=.36){ot=(e%4+4)%4,Qe=ot*(Math.PI*.5),Hs=gt,Ei=vr(Qe,gt),Di=vt,Math.abs(Ei)<.002&&Math.abs(vt-ne)<.002?(gt=Qe,vt=ne,Kt=!1,Vt=!1,me=1,be(!1),Mt.invalidateCache()):(Kt=!0,Vt=!0,me=0,Os=a,be(!0,`Aligning to ${F[ot]} (${ot*90}°) isometric…`)),X()}function os(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),T&&e.push("2d"),V=e[(e.indexOf(V)+1)%e.length],V==="tri2d"){const a=(Math.round(gt/(Math.PI*.5))%4+4)%4;te(a,.34)}else Kt=!1,Vt=!1,be(!1);mt(),X()}function we(e){if(V==="gpu"&&s){const a=s.tier.wx*1.15;oe=Math.max(48,Math.min(a,oe*e)),xt=oe>s.tier.wx*.68?"mega":oe>s.tier.wx*.34?"wide":"hero",X();return}jt=!1,Pt=Math.max(60,Math.min(Ma(),Pt*e)),xt=v?Pt>340?"mega":Pt>180?"wide":"hero":Pt>740?"mega":Pt>320?"wide":"hero",X()}function Zs(e){const a=K>1?zi(K):q;e.x=Math.max($.x-60,Math.min(a.x+60,e.x)),e.z=Math.max($.z-60,Math.min(a.z+60,e.z))}function ns(){s&&(s.cycleTier(),Ws(),X())}function ls(){s&&(s.cycleFxPreset(),Ht=0,X())}function Ks(e,a,x=22){s&&(s.addCrater(e,a,x*(s.tier.wx/512),Qt),Ke=e,je=a,Ht=0,kt=!0,s.fxPreset.id==="static"&&s.setFxPreset("shockwave"),X())}function cs(){s&&(s.clearCraters(),kt=!0,X())}function us(){if(V==="gpu"&&s){Ks(H.camX,H.camZ,24);return}Ba()}o.onclick=()=>{const e=v?"mega":"courtyard";window.location.search=`?scene=${e}`},f.onclick=os,ai.onclick=os,Oi.onclick=ns,Ni.onclick=ns,Vi.onclick=ls,qi.onclick=ls;const ds=()=>{s&&(s.cycleTod(),X())},js=()=>{s&&(s.cycleWeather(),kt=!0,X())},Qs=()=>{s&&(s.cycleMap(),kt=!0,X())},fs=()=>{s&&(s.toggleTactics(),X())},Js=()=>{s&&(s.cycleElement(),X())},ta=()=>{s&&(s.nextTurn(),kt=!0,X())};$i.onclick=ds,Xi.onclick=ds,Yi.onclick=js,Zi.onclick=Qs,ri.onclick=fs,oi.onclick=fs,Ki.onclick=Js,ji.onclick=ta,Qi.onclick=cs,Xs.onclick=()=>{as(!0),Hi()},ni.onclick=()=>{K=K%Oe+1,Mt.invalidateCache(),mt(),X()},li.onclick=()=>as(i.classList.contains("collapsed")),Ji.onclick=()=>te(ot+1,.36),Ra.onclick=()=>{V==="gpu"?H.yaw-=Math.PI*.25:te(ot-1,.36)},Ga.onclick=()=>{V==="gpu"?H.yaw+=Math.PI*.25:te(ot+1,.36)},p.onclick=()=>{V==="gpu"?H.yaw+=Math.PI*.25:te(ot+1,.36)},Ua.onclick=()=>we(.76),Ia.onclick=()=>we(1.3),Re.onclick=()=>{Ot=!Ot,Mt.invalidateCache(),X()},Ge.onclick=()=>{Se=!Se,mt(),X()},Ue.onclick=()=>{Yt=!Yt,mt(),X()},ts.onclick=us,es.onclick=Ys,is.onclick=()=>{const e=[3,100,200,500,1e3];rt=e[(e.indexOf(rt)+1)%e.length],rt>200&&K<3&&(K=4),mt(),X()},ci.onclick=()=>{const e=[1,4,8];Zt=e[(e.indexOf(Zt)+1)%e.length],mt(),X()},ui.onclick=()=>{pt=(pt+1)%4,mt(),X()},ss.onclick=()=>{as(!0),Hi()};const dt=new Set;window.addEventListener("blur",()=>dt.clear()),window.addEventListener("keyup",e=>dt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const a=e.key.toLowerCase();dt.add(a),!e.repeat&&(a==="m"?os():a==="h"?li.click():a==="t"&&V==="gpu"?ns():a==="q"?V==="gpu"?H.yaw-=Math.PI*.25:te(ot-1,.36):a==="e"?V==="gpu"?H.yaw+=Math.PI*.25:te(ot+1,.36):a==="c"?V==="gpu"&&s?cs():Re.click():a==="b"?V==="gpu"&&s?Qs():Ge.click():a==="n"&&V==="gpu"&&s?ds():a==="k"&&V==="gpu"&&s?Js():a==="enter"&&V==="gpu"&&s?ta():a==="tab"&&V==="gpu"&&s?(e.preventDefault(),fs()):a==="p"?Ue.click():a==="x"?us():a==="1"?(rt=3,mt(),X()):a==="2"?(rt=100,mt(),X()):a==="3"?(rt=500,mt(),X()):a==="4"?(rt=1e3,K<3&&(K=4),mt(),X()):a==="l"?ci.click():a==="v"?V==="gpu"&&s?js():ui.click():a===" "?(e.preventDefault(),Pe=!Pe):a==="r"?di("hero",.44):a==="f"?V==="gpu"?ls():di("wide",.44):a==="g"?di("mega",.48):a==="+"||a==="="?we(.8):(a==="-"||a==="_")&&we(1.25))});const Tt=new Map;let fi=0,hi=!1;const ea=e=>{e.addEventListener("contextmenu",x=>x.preventDefault()),e.addEventListener("dblclick",()=>{V==="gpu"?us():Ys()}),e.addEventListener("pointerdown",x=>{Tt.set(x.pointerId,{x:x.clientX,y:x.clientY,startX:x.clientX,startY:x.clientY,btn:x.button}),e.setPointerCapture(x.pointerId),e.classList.add("dragging"),Tt.size>=2&&(hi=!0),Vt&&(Vt=!1,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),e.addEventListener("pointerleave",()=>{V==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",x=>{if(V==="gpu"&&s&&e===B){const h=x.clientX/Math.max(1,window.innerWidth)*2-1,C=1-x.clientY/Math.max(1,window.innerHeight)*2,[A,U]=s.screenToGround(H,h,C,34);s.setCursor(A,U,!0)}const y=Tt.get(x.pointerId);if(!y)return;const w=x.clientX-y.x,c=x.clientY-y.y;if(y.x=x.clientX,y.y=x.clientY,Tt.size===1&&!hi){const h=Math.hypot(x.clientX-y.startX,x.clientY-y.startY),C=y.btn===2||x.shiftKey||V==="2d";if(V==="gpu"&&s){if(C){const A=-Math.sin(H.yaw),U=Math.cos(H.yaw),O=Math.cos(H.yaw),Y=Math.sin(H.yaw),et=H.orthoH*.0014;H.camX=Math.max(0,Math.min(s.tier.wx,H.camX-w*A*et+c*O*et)),H.camZ=Math.max(0,Math.min(s.tier.wz,H.camZ-w*U*et+c*Y*et))}else H.yaw=(H.yaw+w*.0065+Math.PI*2)%(Math.PI*2),H.pitch=Math.max(.18,Math.min(1.42,H.pitch+c*.0055));return}if(C){jt=!1;const A=new G(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),U=new G(-A.z,0,A.x),O=it*.0014;Ft.addScaledVector(A,-w*O),Ft.addScaledVector(U,c*O),Zs(Ft)}else V==="tri2d"&&h>4&&!Kt&&(Kt=!0,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),gt=(gt-w*.0065+Math.PI*2)%(Math.PI*2),vt=Math.max(Ca,Math.min(Sa,vt+c*.0055))}else if(Tt.size===2){jt=!1;const h=Array.from(Tt.values()),C=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);fi>0&&we(fi/Math.max(10,C)),fi=C}});const a=x=>{const y=Tt.get(x.pointerId);if(x.type==="pointerup"&&y&&V==="gpu"&&s&&e===B&&y.btn===0&&!hi&&Tt.size===1&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,c=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=s.screenToGround(H,w,c,34);s.isTacticalOn&&x.shiftKey?s.commandMoveToWorld(h,C):Ks(h,C,22)}else if(x.type==="pointerup"&&y&&V==="gpu"&&s&&e===B&&y.btn===2&&s.isTacticalOn&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,c=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=s.screenToGround(H,w,c,34);s.commandMoveToWorld(h,C)}if(Tt.delete(x.pointerId),Tt.size<2&&(fi=0),Tt.size===0&&(e.classList.remove("dragging"),hi=!1,Kt&&V==="tri2d")){const w=(Math.round(gt/(Math.PI*.5))%4+4)%4;te(w,.36)}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",x=>{x.preventDefault();const y=Math.exp(Math.max(-120,Math.min(120,x.deltaY))*.0012);we(y)},{passive:!1})};ea(P.domElement),ea(B),window.addEventListener("resize",()=>{P.setSize(window.innerWidth,window.innerHeight),Mt.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>V,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:(V=e,mt(),X(),!0),setTier:e=>{if(!s)return!1;const a=s.setTierById(e);return a&&(Ws(),X()),a},setFx:e=>{s&&(s.setFxPreset(e),Ht=1.2,kt=!0,X())},addCrater:(e,a,x)=>{if(!s)return;const y=e??H.camX,w=a??H.camZ;s.addCrater(y,w,x??22*(s.tier.wx/512),Qt),Ke=y,je=w,Ht=0,kt=!0,X()},clearCraters:()=>{cs()},setTod:e=>{s&&(s.setTod(e),X())},setWeather:e=>{s&&(s.setWeather(e),kt=!0,X())},setMap:e=>{s&&(s.setMap(e),kt=!0,X())},setTactics:e=>{s&&(s.setTactics(e),X())},setElement:e=>{s&&(s.setElementCode(e),X())},nextTurn:()=>s?s.nextTurn():0,hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,moveUnit:(e,a)=>s?s.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{K=Math.max(1,Math.min(Oe,e)),mt(),X()},runBench:()=>Hi()},mt(),X(),rs(),E.style.display="none",t.style.display="flex",r.style.display="flex";let ia=performance.now();function sa(e){if(requestAnimationFrame(sa),Te)return;const a=Math.min(.1,(e-ia)/1e3);if(ia=e,_e=_e*.9+a*1e3*.1,V==="gpu"&&s){const j=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),at=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0),tt=s.tier;if(j!==0||at!==0){const Ae=-Math.sin(H.yaw),pi=Math.cos(H.yaw),Aa=Math.cos(H.yaw),Ea=Math.sin(H.yaw),aa=H.orthoH*.85*a;H.camX=Math.max(0,Math.min(tt.wx,H.camX+(j*Ae-at*Aa)*aa)),H.camZ=Math.max(0,Math.min(tt.wz,H.camZ+(j*pi-at*Ea)*aa))}if(H.orthoH+=(oe-H.orthoH)*(1-Math.exp(-14*a)),Pe){Qt+=a,Ht+=a;const Ae=4.2*(tt.wx/512);Ht>Ae&&(Ht=0)}const Bt=15+Ht*78,lt=Ce===0||kt||Pe&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF"||s.lastStats.craterCount>0||s.hasActiveFluid);kt=!1;const Nt=Ce===0||Ce%30===0;s.renderFrame(H,Qt,a,Ke,je,Bt,1,lt,Nt),Ce++,rs();const J=Math.round(1e3/Math.max(.1,_e));l.textContent=`${J} FPS`;const bt=s.lastStats,Ct=s.getResolution(),hs=bt.solidVoxels>0?`${(bt.solidVoxels/1e6).toFixed(2)}M`:`${(bt.totalCells*.2/1e6).toFixed(1)}M`,ps=bt.stampedVoxels>0?`${(bt.stampedVoxels/1e6).toFixed(2)}M`:"—",ms=bt.fxVoxels>0?`${(bt.fxVoxels/1e3).toFixed(0)}k`:"—";Ce%30===1&&X();const St=s.getBloodHud(),Ie=St?`🩸 BLOOD WASM SIM: R${St.round}  |  TimeGauge: ${St.playerGauge}/${St.playerMax}  |  Vanguard: ${St.aliveHeroes}v${St.aliveEnemies}  |  Elem: ${s.elementPreset.label}`+(s.previewDamage>0?`  |  Hover Dmg: ${s.previewDamage}`:"")+(St.lastChainTiles>0?`  |  ⚡Chained ${St.lastChainTiles} tiles`:"")+(St.lastBridgesForged>0?`  |  🌉Forged ${St.lastBridgesForged} Obsidian Bridges`:"")+`
`:"";u.textContent=`⚡ WEBGPU 6-PASS HDR + 65K DEBRIS + BLOOD WASM SIM  |  ${J} FPS (${_e.toFixed(1)} ms)  |  ${Ct.w}×${Ct.h}
`+Ie+`Volume: ${tt.wx}×${tt.wy}×${tt.wz} (${(bt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${hs} vox  |  Boss+Str+Rigs: ${ps} vox  |  FX: ${ms}
VRAM: ${bt.vramMiB} MiB (${bt.activeBricks.toLocaleString()}/${bt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Weather: ${s.weatherLabel}
Click: Elemental Blast+4k Debris  |  [K] Element  |  [Enter] End Turn  |  [Tab] Tactics  |  [N] Time  |  [B] Map  |  [F] FX  |  [T] Tier`+(Jt?`
${Jt}`:"");return}const x=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),y=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0);if(x!==0||y!==0){jt=!1;const j=new G(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),at=new G(-j.z,0,j.x),tt=it*.85*a;Ft.addScaledVector(j,x*tt),Ft.addScaledVector(at,y*tt),Zs(Ft)}const w=ge();if(jt){$t=Math.min(1,$t+a/Math.max(.05,Vs));const j=$t<.5?4*$t*$t*$t:1-Math.pow(-2*$t+2,3)/2;it=Li+(ei-Li)*j,ft.lerpVectors($s,ii,j),$t>=1&&(it=ei,ft.copy(ii),jt=!1),le=jt}else{const j=1-Math.exp(-15*a),at=Math.abs(Pt-it),tt=ft.distanceTo(Ft);at>.12||tt>.06?(it+=(Pt-it)*j,ft.lerp(Ft,j),le=!0):(it=Pt,ft.copy(Ft),le=!1)}if(zt==="1x")st=0;else if(zt==="2x")st=1;else if(zt==="4x")st=2;else{const{b1Lo:j,b1Hi:at,b2Lo:tt,b2Hi:Bt}=Pa();let lt=0;if(it<=j)lt=0;else if(it<at){const Ct=(it-j)/Math.max(1,at-j);lt=Ct*Ct*(3-2*Ct)}else if(it<=tt)lt=1;else if(it<Bt){const Ct=(it-tt)/Math.max(1,Bt-tt);lt=1+Ct*Ct*(3-2*Ct)}else lt=2;const Nt=lt<.5?0:lt<1.5?1:2,J=le?lt:Nt,bt=le?18:10;st+=(J-st)*(1-Math.exp(-bt*a)),Math.abs(st-J)<.008&&(st=J)}if(ge()!==w&&mt(),Vt){me=Math.min(1,me+a/Math.max(.05,Os));const j=1-Math.pow(1-me,3);gt=(Hs+Ei*j+Math.PI*2)%(Math.PI*2),vt=Di+(ne-Di)*j,me>=1&&(gt=Qe,vt=ne,Vt=!1,Kt=!1,be(!1),Mt.invalidateCache())}const c=V==="tri2d"&&(Kt||Vt);Pe&&!c&&(Qt+=a),Wi(Qt,c?0:a,c,!le),rs();const h=P.info.render,C=Math.round(1e3/Math.max(.1,_e));l.textContent=`${C} FPS`;const A=ge();let U="";if(V==="tri2d")if(c){const j=Math.round(vt*180/Math.PI),at=(Math.round(gt/(Math.PI*.5))%4+4)%4;U=Vt?`3D SNAP-BACK -> ${F[ot]} (${ot*90}°, pitch ${j}°)`:`3D INSPECT (FROZEN) — nearest ${F[at]}, pitch ${j}°, ${A}x`}else{const j=zt==="auto"&&st>.005&&st<.995,at=zt==="auto"&&st>1.005&&st<1.995,tt=j?`1x->2x BLEND ${Math.round(st*100)}%`:at?`2x->4x BLEND ${Math.round((st-1)*100)}%`:Ot?le?"GLIDING (LIVE)":xe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${xe.staticBakeMs.toFixed(1)} ms`:"LIVE";U=`TRI-2D (${F[ot]} ${ot*90}°, ${A}x, TriBuf ${xe.texW}x${xe.texH}, ${tt})`}else V==="3d"?U=`3D Greedy (${A}x)`:T&&Wt&&(U=`2D Hex Instanced (${Wt.visible?T.fullCount.toLocaleString():T.heroCount.toLocaleString()} static inst)`);const O=v?`${(D.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*K*K).toFixed(1)}M vox (${K}x${K})`,Y=v?`${Rt.length} anim + ${fe.length} sculpted`:`${K>1?rt:Math.min(rt,100)}`,et=Ze>0?`  |  Crater: ${Ui.toFixed(1)} ms`:"";u.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${_e.toFixed(1)} ms)  |  ${U}
World: ${O}  |  Chars: ${Y}  |  GPU: ${Q}
Draw calls: ${h.calls}  |  Tris: ${(h.triangles/1e6).toFixed(2)}M  |  Load: ${W.toFixed(0)} ms${et}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Jt?`
${Jt}`:"")}requestAnimationFrame(sa)}yr().catch(E=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${E}`),console.error(E)});
