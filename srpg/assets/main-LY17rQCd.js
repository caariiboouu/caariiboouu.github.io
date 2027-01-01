var Wa=Object.defineProperty;var Oa=(E,t,i)=>t in E?Wa(E,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):E[t]=i;var c=(E,t,i)=>Oa(E,typeof t!="symbol"?t+"":t,i);import{B as ws,a as xt,b as ha,V as U,S as vs,I as zs,c as Be,C as xi,O as Oe,P as Ha,d as ae,D as bi,e as pa,f as Va,G as re,g as $a,h as Na,W as ma,U as _a,R as xa,N as wi,i as ga,j as se,M as lt,E as ra,k as qa,l as ce,m as Lt,T as Xa,n as Ya,o as Za,p as oa,F as ys,q as ba,r as Ka,s as ja,t as Qa,L as Ja,u as na,v as tr,w as er,x as ir,y as sr,z as ar}from"./shaders-O_fiRQwh.js";class wa{constructor(t){c(this,"dv");c(this,"u8");c(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function gi(E,t){const i=E.u32(),a=[];let o=0;for(let n=0;n<i;n++){const l=E.i32(),d=E.i32(),m=E.i32(),p=E.u32();o+=p;const f=E.bytes(p*16),b=p*4,M=new Uint8Array(b*3),B=new Uint8Array(b),F=new Uint8Array(b*3),g=b>65535?new Uint32Array(p*6):new Uint16Array(p*6);let R=255,_=255,A=255,z=0,v=0,s=0;for(let S=0;S<p;S++){const T=S*16,W=S*4,P=W*3,q=f[T+12],ut=f[T+13],Q=f[T+14],L=f[T+15];for(let X=0;X<4;X++){const Z=f[T+X*3],yt=f[T+X*3+1],Bt=f[T+X*3+2];M[P+X*3]=Z,M[P+X*3+1]=yt,M[P+X*3+2]=Bt,Z<R&&(R=Z),yt<_&&(_=yt),Bt<A&&(A=Bt),Z>z&&(z=Z),yt>v&&(v=yt),Bt>s&&(s=Bt),B[W+X]=q,F[P+X*3]=ut,F[P+X*3+1]=Q,F[P+X*3+2]=L}const $=S*6;g[$]=W,g[$+1]=W+2,g[$+2]=W+1,g[$+3]=W,g[$+4]=W+3,g[$+5]=W+2}const D=new ws;D.setAttribute("aPos",new xt(M,3,!1)),D.setAttribute("aFaceId",new xt(B,1,!1)),D.setAttribute("aColor",new xt(F,3,!0)),D.setIndex(new xt(g,1)),D.boundingBox=new ha(new U(R*t,_*t,A*t),new U(z*t,v*t,s*t)),D.boundingSphere=new vs,D.boundingBox.getBoundingSphere(D.boundingSphere),a.push({origin:[l,d,m],quads:p,geometry:D})}return{chunks:a,totalQuads:o}}function ze(E,t){const{chunks:i}=gi(E,t);if(i.length===0){const B=new ws;return B.boundingSphere=new vs(new U,1),B}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let a=0,o=0;for(const B of i)a+=B.geometry.getAttribute("aPos").count,o+=B.geometry.getIndex().count;const n=new Float32Array(a*3),l=new Uint8Array(a),d=new Uint8Array(a*3),m=new Uint32Array(o);let p=0,f=0;const b=1/t;for(const B of i){const F=B.origin[0]*b,k=B.origin[1]*b,g=B.origin[2]*b,R=B.geometry.getAttribute("aPos").array,_=B.geometry.getAttribute("aFaceId").array,A=B.geometry.getAttribute("aColor").array,z=B.geometry.getIndex().array,v=_.length;for(let s=0;s<v;s++)n[(p+s)*3]=R[s*3]+F,n[(p+s)*3+1]=R[s*3+1]+k,n[(p+s)*3+2]=R[s*3+2]+g,l[p+s]=_[s],d[(p+s)*3]=A[s*3],d[(p+s)*3+1]=A[s*3+1],d[(p+s)*3+2]=A[s*3+2];for(let s=0;s<z.length;s++)m[f+s]=z[s]+p;p+=v,f+=z.length,B.geometry.dispose()}const M=new ws;return M.setAttribute("aPos",new xt(n,3,!1)),M.setAttribute("aFaceId",new xt(l,1,!1)),M.setAttribute("aColor",new xt(d,3,!0)),M.setIndex(new xt(m,1)),M.boundingBox=new ha(new U(-40,0,-40),new U(40,80,40)),M.boundingSphere=new vs(new U(0,36,0),64),M}async function va(E){const t=await fetch(`${E}.gz`);if(t.ok){const a=await t.arrayBuffer(),o=new Uint8Array(a);if(o.length>=2&&o[0]===31&&o[1]===139&&typeof DecompressionStream<"u"){const n=new DecompressionStream("gzip"),l=new Response(a).body.pipeThrough(n);return await new Response(l).arrayBuffer()}return a}const i=await fetch(E);if(!i.ok)throw new Error(`Failed to fetch ${E}: ${i.status}`);return await i.arrayBuffer()}async function rr(E){const t=await va(E),i=new wa(t),a=i.u32(),o=i.bytes(a),n=(4-a%4)%4;i.off+=n;const l=JSON.parse(new TextDecoder().decode(o)),d=gi(i,1),m=gi(i,2),p=!!l.has_4x,f=p?gi(i,4):{chunks:m.chunks,totalQuads:m.totalQuads},b=i.u32(),M=[],B=[],F=[];for(let g=0;g<b;g++){const R=i.u32(),_=[],A=[],z=[];for(let v=0;v<R;v++){_.push(ze(i,1));const s=ze(i,2);A.push(s),z.push(p?ze(i,4):s)}M.push(_),B.push(A),F.push(z)}const k=[];if(l.sculpted_chars&&l.sculpted_chars.length>0&&i.off<t.byteLength){const g=i.u32();for(let R=0;R<g;R++){const _=ze(i,1),A=ze(i,2),z=ze(i,4);k.push({g1x:_,g2x:A,g4x:z})}}return{meta:l,static1x:d.chunks,static2x:m.chunks,static4x:f.chunks,knights1x:M,knights2x:B,knights4x:F,sculpted:k,stats:{chunks1x:d.chunks.length,quads1x:d.totalQuads,chunks2x:m.chunks.length,quads2x:m.totalQuads,chunks4x:f.chunks.length,quads4x:f.totalQuads,bytes3d:t.byteLength}}}function or(){const E=17.320508,t=10,i=20,a=[0,0],o=[0,i],n=[E,t],l=[E,-t],d=[0,-i],m=[-E,-t],p=[-E,t],f=[a,n,o,p,a,n,l,d,a,d,m,p],b=[0,0,0,0,1,1,1,1,3,3,3,3],M=new Float32Array(24);for(let F=0;F<12;F++)M[F*2]=f[F][0],M[F*2+1]=f[F][1];const B=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:M,faceIds:new Float32Array(b),indices:B}}const _s=or();function xs(E){const t=E.u32(),i=E.bytes(t*12),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=new Int16Array(t*4),n=new Uint8Array(t*4);for(let d=0;d<t;d++){const m=d*12,p=d*4;o[p]=a.getInt16(m,!0),o[p+1]=a.getInt16(m+2,!0),o[p+2]=a.getInt16(m+4,!0),o[p+3]=a.getUint16(m+6,!0),n[p]=i[m+8],n[p+1]=i[m+9],n[p+2]=i[m+10],n[p+3]=i[m+11]}const l=new zs;return l.setAttribute("aStampPos",new xt(_s.stampPos,2)),l.setAttribute("aFaceId",new xt(_s.faceIds,1)),l.setIndex(new xt(_s.indices,1)),l.setAttribute("aVoxel",new Be(o,4,!1)),l.setAttribute("aColor",new Be(n,4,!0)),l.instanceCount=t,{geo:l,count:t}}async function nr(E){const t=await va(E),i=new wa(t),a=xs(i),o=xs(i),n=i.u32(),l=[];for(let d=0;d<n;d++){const m=i.u32(),p=[];for(let f=0;f<m;f++)p.push(xs(i).geo);l.push(p)}return{heroStatic:a.geo,fullStatic:o.geo,heroCount:a.count,fullCount:o.count,knights:l,bytes2d:t.byteLength}}const pi=2048,mi=1024,Et=256,Xt=128,la=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ca=[new U(0,1,0),new U(0,1,0),new U(0,0,-1),new U(0,0,1),new U(0,1,0),new U(0,1,0)];function _i(E,t){const i=new ma(E,t,{minFilter:wi,magFilter:wi,format:xa,type:_a,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=ga,i}class lr{constructor(t,i,a){c(this,"keyStaticRT");c(this,"keyDynRT");c(this,"plStaticAtlasRT");c(this,"plDynAtlasRT");c(this,"keyCam");c(this,"keyOrthoSize");c(this,"keyViewMat");c(this,"plCam");c(this,"orthoMat1x");c(this,"orthoMat2x");c(this,"orthoMat4x");c(this,"pointMat1x");c(this,"pointMat2x");c(this,"pointMat4x");c(this,"clearColor",new xi(1,1,0));this.keyStaticRT=_i(pi,pi),this.keyDynRT=_i(mi,mi),this.plStaticAtlasRT=_i(Et*8,Et*6),this.plDynAtlasRT=_i(Xt*6,Xt);const o=new U().addVectors(t,i).multiplyScalar(.5),n=new U().subVectors(i,t);this.keyOrthoSize=Math.max(n.x,n.y,n.z)*1.15;const l=this.keyOrthoSize*.5,d=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Oe(-l,l,l,-l,10,d*2.6),this.keyCam.position.copy(o).addScaledVector(a,d),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(o),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Ha(90,1,1,220);const m=f=>new ae({glslVersion:re,vertexShader:Va,fragmentShader:pa,uniforms:{uStride:{value:f}},side:bi}),p=f=>new ae({glslVersion:re,vertexShader:Na,fragmentShader:$a,uniforms:{uStride:{value:f},uLightOrigin:{value:new U}},side:bi});this.orthoMat1x=m(1),this.orthoMat2x=m(2),this.orthoMat4x=m(4),this.pointMat1x=p(1),this.pointMat2x=p(2),this.pointMat4x=p(4)}bakeStatic(t,i,a,o=1){const n=performance.now(),l=t.getClearColor(new xi),d=t.getClearAlpha();i.overrideMaterial=o===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,pi,pi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const m=o===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=m,this.plStaticAtlasRT.viewport.set(0,0,Et*8,Et*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let p=0;p<Math.min(8,a.length);p++){const f=a[p],b=new U(f.pos[0],f.pos[1],f.pos[2]);m.uniforms.uLightOrigin.value.copy(b),this.plCam.far=f.radius+8,this.plCam.updateProjectionMatrix();for(let M=0;M<6;M++){this.plCam.position.copy(b),this.plCam.up.copy(ca[M]),this.plCam.lookAt(b.clone().add(la[M])),this.plCam.updateMatrixWorld(!0);const B=p*Et,F=M*Et;this.plStaticAtlasRT.viewport.set(B,F,Et,Et),this.plStaticAtlasRT.scissor.set(B,F,Et,Et),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,d),performance.now()-n}updateDynamic(t,i,a,o,n){const l=t.getClearColor(new xi),d=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,mi,mi),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const m=n===4?this.pointMat4x:n===2?this.pointMat2x:this.pointMat1x,p=new U(o.pos[0],o.pos[1],o.pos[2]);m.uniforms.uLightOrigin.value.copy(p),a.overrideMaterial=m,this.plDynAtlasRT.viewport.set(0,0,Xt*6,Xt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=o.radius+8,this.plCam.updateProjectionMatrix();for(let f=0;f<6;f++){this.plCam.position.copy(p),this.plCam.up.copy(ca[f]),this.plCam.lookAt(p.clone().add(la[f])),this.plCam.updateMatrixWorld(!0);const b=f*Xt;this.plDynAtlasRT.viewport.set(b,0,Xt,Xt),this.plDynAtlasRT.scissor.set(b,0,Xt,Xt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,d)}}const ee=Math.SQRT2,ie=Math.sqrt(6);class cr{constructor(){c(this,"staticTriRT");c(this,"triRT");c(this,"blendTriRT");c(this,"triCam",new Oe(-100,100,100,-100,10,2500));c(this,"quadScene",new ce);c(this,"quadCam",new Oe(-1,1,1,-1,0,1));c(this,"quadMat");c(this,"lastCacheKey","");c(this,"texW",64);c(this,"texH",64);c(this,"blendTexW",64);c(this,"blendTexH",64);c(this,"lastStaticBakeMs",0);c(this,"uCenter",0);c(this,"vCenter",0);c(this,"uHalf",10);c(this,"vHalf",10);c(this,"c0",0);c(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ae({glslVersion:re,vertexShader:Ya,fragmentShader:Xa,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Lt},uLatticeHalf:{value:new Lt},uGridOrigin:{value:new Lt},uTexSize:{value:new Lt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Lt},uLatticeHalfB:{value:new Lt},uGridOriginB:{value:new Lt},uTexSizeB:{value:new Lt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new lt(new Za(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new ma(t,i,{minFilter:wi,magFilter:wi,format:xa,type:_a,colorSpace:ga,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,a,o,n,l){const d=t.matrixWorld.elements,m=new U(d[0],d[1],d[2]).normalize(),p=new U(d[4],d[5],d[6]).normalize(),f=a*.5,b=f*o;this.uCenter=i.dot(m)*ee/l,this.vCenter=i.dot(p)*ie/l,this.uHalf=b*ee/l,this.vHalf=f*ie/l,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const M=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const B=Math.ceil(this.vCenter+this.vHalf)+2,F=Math.max(4,M-this.c0),k=Math.max(4,B-this.r0),g=Math.min(4096,F*3),R=Math.min(2048,k);this.ensureSize(g,R);const _=this.c0-1/6,A=_+g/3,z=this.r0-.5,v=z+R;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(_-this.uCenter)*l/ee,this.triCam.right=(A-this.uCenter)*l/ee,this.triCam.bottom=(z-this.vCenter)*l/ie,this.triCam.top=(v-this.vCenter)*l/ie,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${n}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${l}`}render(t,i,a,o,n,l,d,m,p){let f=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,d){if(l!==this.lastCacheKey){const B=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-B,this.lastCacheKey=l,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else f=!0;const b=t.properties.get(this.staticTriRT),M=t.properties.get(this.triRT);b.__webglFramebuffer&&M.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,b.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,M.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(o,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(o,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,m,p),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:f,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,a,o,n,l,d,m,p,f,b,M,B,F,k){B(f),this.configureForCamera(i,a,o,n,l,f),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam);const g=this.texW,R=this.texH;B(b);const _=i.matrixWorld.elements,A=new U(_[0],_[1],_[2]).normalize(),z=new U(_[4],_[5],_[6]).normalize(),v=o*.5,s=v*n,D=a.dot(A)*ee/b,S=a.dot(z)*ie/b,T=s*ee/b,W=v*ie/b,P=Math.floor(D-T)-2,q=Math.ceil(D+T)+2,ut=Math.floor(S-W)-2,Q=Math.ceil(S+W)+2,L=Math.min(4096,Math.max(4,q-P)*3),$=Math.min(2048,Math.max(4,Q-ut));(L!==this.blendTexW||$!==this.blendTexH)&&(this.blendTexW=L,this.blendTexH=$,this.blendTriRT.setSize(L,$));const X=P-1/6,Z=X+L/3,yt=ut-.5,Bt=yt+$;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(X-D)*b/ee,this.triCam.right=(Z-D)*b/ee,this.triCam.bottom=(yt-S)*b/ie,this.triCam.top=(Bt-S)*b/ie,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,L,$),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam),this.quadMat.uniforms.uLodMix.value=M,this.quadMat.uniforms.uLatticeCenterB.value.set(D,S),this.quadMat.uniforms.uLatticeHalfB.value.set(T,W),this.quadMat.uniforms.uGridOriginB.value.set(P,ut),this.quadMat.uniforms.uTexSizeB.value.set(L,$),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,F,k),t.render(this.quadScene,this.quadCam),{texW:g,texH:R,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function ya(){const E=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),a=new Uint16Array(36);let o=0,n=0;for(const l of E){const d=o;for(const m of l.v)t[o*3]=m[0],t[o*3+1]=m[1],t[o*3+2]=m[2],i[o]=l.fid,o++;a[n++]=d,a[n++]=d+1,a[n++]=d+2,a[n++]=d,a[n++]=d+2,a[n++]=d+3}return{position:t,faceId:i,index:a}}function Ee(E,t=.68){const i=[],a=[],o=new Set;for(const d of E){const m=Math.max(1,Math.ceil(d.sx/t)),p=Math.max(1,Math.ceil(d.sy/t)),f=Math.max(1,Math.ceil(d.sz/t));for(let b=0;b<m;b++)for(let M=0;M<p;M++)for(let B=0;B<f;B++){if(!(b===0||b===m-1||M===0||M===p-1||B===0||B===f-1))continue;const k=d.x+(b+.5)/m*d.sx,g=d.y+(M+.5)/p*d.sy,R=d.z+(B+.5)/f*d.sz,_=`${Math.round(k*2)},${Math.round(g*2)},${Math.round(R*2)}`;o.has(_)||(o.add(_),i.push(k,g,R),a.push(d.r,d.g,d.b))}}const n=ya(),l=new zs;return l.setAttribute("position",new xt(n.position,3)),l.setAttribute("aFaceId",new xt(n.faceId,1)),l.setIndex(new xt(n.index,1)),l.setAttribute("aVoxelLocal",new Be(new Float32Array(i),3)),l.setAttribute("aVoxelColor",new Be(new Float32Array(a),3)),l.instanceCount=i.length/3,l}function ur(E,t,i){const a=new se,o=new se,n=Q=>{const L={value:new U},$={value:new oa},X={value:1},Z={value:1},yt=new ae({glslVersion:re,vertexShader:Ka,fragmentShader:ba,uniforms:{...i,uPropPos:L,uPropRot:$,uPropScale:X,uVoxSize:Z,uEmissive:{value:Q}},side:ys}),Bt=new ae({glslVersion:re,vertexShader:ja,fragmentShader:pa,uniforms:{uPropPos:L,uPropRot:$,uPropScale:X,uVoxSize:Z},side:bi});return{mainMat:yt,shadowMat:Bt,posU:L,rotU:$,scaleU:X,voxSizeU:Z}},l=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),d=n(1),m=new lt(l,d.mainMat),p=new lt(l,d.shadowMat);m.frustumCulled=!1,p.frustumCulled=!1;const f=new U(E.x+26,E.y+42,E.z-22);a.add(m),o.add(p);const b=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),M=n(1),B=new lt(b,M.mainMat),F=new lt(b,M.shadowMat);B.frustumCulled=!1,F.frustumCulled=!1;const k=new U(t.x-10,t.y+18,t.z+10);a.add(B),o.add(F);const g=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),R=n(0),_=new lt(g,R.mainMat);_.frustumCulled=!1,_.visible=!1,a.add(_);const A=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),z=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),v=[];for(let Q=0;Q<24;Q++){const L=Q%3===0,$=n(L?0:1),X=new lt(L?z:A,$.mainMat);X.frustumCulled=!1,X.visible=!1,a.add(X),v.push({mesh:X,mats:$,pos:new U,vel:new U,rot:new ra,rotVel:new U})}let s=99;const D=new ra,S=new qa,T=new oa;function W(Q,L,$,X){D.set(L,$,X),S.makeRotationFromEuler(D),T.setFromMatrix4(S),Q.value.copy(T)}function P(Q){s=0,R.posU.value.copy(Q),_.visible=!0;for(let L=0;L<v.length;L++){const $=v[L],X=L/v.length*Math.PI*2+L%5*.2,Z=16+L%7*5;$.pos.copy(Q),$.mats.posU.value.copy(Q),$.mesh.visible=!0,$.vel.set(Math.cos(X)*Z,22+L%6*7,Math.sin(X)*Z),$.rot.set(0,0,0),$.rotVel.set(3+L%4,2+L%5,4-L%3)}}function q(Q,L,$){if(d.posU.value.set(f.x+Math.cos(Q*.35)*14,f.y+Math.sin(Q*1.8)*3,f.z+Math.sin(Q*.35)*14),W(d.rotU,Math.sin(Q*1.4)*.08,Q*.55,Math.cos(Q*1.1)*.06),d.voxSizeU.value=$,M.posU.value.set(k.x,k.y+Math.sin(Q*2.2)*3.5,k.z),W(M.rotU,Q*.9,Q*1.35,Q*.65),M.voxSizeU.value=$,s<2.2){s+=L;const X=s<.45?.5+s*3.8:Math.max(.1,2.2-(s-.45)*2.6);_.visible=s<1.25,R.scaleU.value=X,R.voxSizeU.value=$,W(R.rotU,s*3.2,s*4.7,s*2.1);for(const Z of v)Z.vel.y-=55*L,Z.pos.addScaledVector(Z.vel,L),Z.mats.posU.value.copy(Z.pos),Z.rot.x+=Z.rotVel.x*L,Z.rot.y+=Z.rotVel.y*L,Z.rot.z+=Z.rotVel.z*L,W(Z.mats.rotU,Z.rot.x,Z.rot.y,Z.rot.z),Z.mats.scaleU.value=Math.max(.4,1-s/2.6),Z.mats.voxSizeU.value=$;if(s>=2.2){_.visible=!1;for(const Z of v)Z.mesh.visible=!1}}}function ut(Q){a.visible=Q,o.visible=Q}return{group:a,shadowGroup:o,update:q,triggerExplosion:P,setVisible:ut}}const gs=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class Bs{constructor(t,i){c(this,"e");c(this,"handle");c(this,"masksPtr");c(this,"terrainPtr");c(this,"unitsPtr");c(this,"hudPtr");c(this,"assetMetaPtr");c(this,"assetMetaLen",0);c(this,"instOutPtr");c(this,"sumOutPtr");c(this,"lightsOutPtr");c(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(64,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const a=await fetch(t);if(!a.ok)return null;const o=await a.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(o,{}),l=n.exports;return!l.sim_create||!l.blood_alloc?null:new Bs(l,i)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let o=0;o<i;o++){const n=t[o];a[o*4+0]=n.voxelOffset>>>0,a[o*4+1]=n.voxelCount>>>0,a[o*4+2]=n.originX>>>0,a[o*4+3]=n.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,i){return this.e.sim_command_move(this.handle,t|0,i|0)!==0}castBlast(t,i,a,o){const n=this.e.sim_cast_blast(this.handle,t,i,a,o|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}previewBlast(t,i,a,o){return this.e.sim_preview_blast(this.handle,t,i,a,o|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}undo(){return this.e.sim_undo(this.handle)!==0}packGpuInstances(t,i,a,o,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const l=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,a>>>0,o>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,d=this.e.memory.buffer,m=new Uint32Array(d,this.sumOutPtr,3);return{view:new Uint32Array(d,this.instOutPtr,l*8),count:l,maxVox:m[1]||128,totalVox:m[2]||0}}packGpuLights(t,i,a){return this.e.sim_pack_lights(t>>>0,i>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],isTower:i[o*4+3]>.5});return a}drainAiBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],elemCode:Math.round(i[o*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,a=new Uint32Array(i,this.masksPtr,64);t.set(a,0);const o=new Uint8Array(i,this.terrainPtr,1024);for(let n=0;n<256;n++)t[64+n]=(o[n*4+0]|o[n*4+1]<<8|o[n*4+2]<<16|o[n*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),a=[];for(let o=0;o<t;o++){const n=o*8;a.push({posX:i[n+0],posZ:i[n+1],rot4:Math.round(i[n+2]),team:Math.round(i[n+3]),clipId:Math.round(i[n+4]),chp:Math.round(i[n+5]),mhp:Math.round(i[n+6]),alive:i[n+7]>.5})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,13);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,13);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9],collapsedMask:t[10]>>>0,undoDepth:t[11],lastAiActions:t[12]}}}const ua=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],bs=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Le=["Day","Dusk","Night","Dawn"],De=["OFF","Rain","Snow","Embers"],We=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function dr(E){try{const t=await fetch(E);if(!t.ok)return null;let i;if(E.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const s=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(s)).arrayBuffer()}else i=await t.arrayBuffer();const a=new DataView(i),o=new Uint8Array(i);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const n=a.getUint32(8,!0),l=a.getUint32(12,!0),d=a.getUint32(16,!0),m=a.getUint32(20,!0),p=a.getUint32(24,!0),f=a.getUint32(28,!0);let b=32;const M=n*16,B=o.slice(b,b+M);b+=M;const F=[];for(let s=0;s<l;s++)F.push({voxelOffset:a.getUint32(b,!0),voxelCount:a.getUint32(b+4,!0),width:a.getUint32(b+8,!0),height:a.getUint32(b+12,!0),depth:a.getUint32(b+16,!0),originX:a.getUint32(b+20,!0),originY:a.getUint32(b+24,!0),originZ:a.getUint32(b+28,!0)}),b+=32;const k=d*4,g=o.slice(b,b+k);b+=k;const R=m*8,_=o.slice(b,b+R);b+=R;const A=[];for(let s=0;s<p;s++)A.push({frameCount:a.getUint32(b,!0),fps:a.getUint32(b+4,!0)}),b+=8;const z=p*f*12*16,v=o.slice(b,b+z);return{paletteBytes:B,assets:F,staticVoxelBytes:g,rigVoxelBytes:_,rigVoxelCount:m,clips:A,clipFrameBytes:v}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const fr=`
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
`,hr=`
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
  let collapsed_mask = (i32(round(u.env_params.w)) >> 4) & 0xFFF;
  var tower_collapsed = false;
  if (on_corner_tower) {
    let tidx = select(0, 1, dc.x > 0.0) + select(0, 2, dc.y > 0.0);
    tower_collapsed = ((collapsed_mask >> u32(tidx)) & 1) != 0;
  }
  if (map_id == 0 && !wall_blasted && !tower_collapsed) {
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
            if (lava_d < 0.75 && y == lava_top - 1 && crack_noise < 0.28) {
              mat = 2u;
            } else {
              mat = select(34u, 33u, lava_d > 2.4 && crack_noise > 0.78 && y == lava_top - 1);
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
        } else if (is_quench_zone && y < water_level + 2 && value_noise(xz * 0.35 + vec2<f32>(t * 3.0, -t * 4.5)) > 0.74) {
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
`,pr=`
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
`,mr=`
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
    } else if (fclass == FC_MAGMA) {
      chunk_sz = select(1u, 2u, sz_r > 0.35);
      mat = select(34u, 33u, sz_r > 0.45);
      base_imp = 155.0; up_bias = 0.62;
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
`,_r=`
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
      if (b.y >= 12 && rd.y < -1e-4) {
        let col_base = u.brick_dim.x * u.brick_dim.y * u.brick_dim.z;
        let col_mask = brick_occ[col_base + u32(b.z) * u.brick_dim.x + u32(b.x)];
        let below_mask = col_mask & ((1u << u32(b.y)) - 1u);
        let top_by = select(-1, 31 - i32(countLeadingZeros(below_mask)), below_mask != 0u);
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
      if (hit.mat == 34u) {
        hdr_color = vec3<f32>(2.35, 0.28, 0.018) * (0.85 + speck * 0.30);
        bloom_mask = 0.58;
      } else if (hit.mat == 33u) {
        hdr_color = vec3<f32>(2.55, 0.78, 0.04) * (0.88 + speck * 0.24);
        bloom_mask = 0.65;
      } else {
        hdr_color = albedo * (emissive * 2.15);
        bloom_mask = 0.90;
      }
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
      let bcol = select(vec3<f32>(1.25, 0.36, 0.06), vec3<f32>(0.22, 0.88, 1.15), (ci & 1) == 0);
      let b = eval_volumetric_beam(ro, rd, hit.t, cr.xy, cr.z * 0.42, 10.0, wy_f, bcol, fade * 0.85);
      hdr_color = hdr_color + b;
      bloom_mask = max(bloom_mask, length(b) * 0.5);
    }
  }

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
}
`,xr=`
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
`,gr=`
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
`,br=`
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
`,wr=`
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
`;function da(E,t,i,a){return(E&3|(t&255)<<8|(i&255)<<16|(a&255)<<24)>>>0}function vr(E,t,i){return(E&255|(t&255)<<8|(i&255)<<16)>>>0}class ks{constructor(t,i,a,o,n,l,d,m,p,f,b,M,B,F,k,g,R){c(this,"canvas");c(this,"adapterName");c(this,"maxStorageMiB");c(this,"availableTiers");c(this,"hasRealAssets");c(this,"hasBloodWasm");c(this,"device");c(this,"bloodSim");c(this,"context");c(this,"canvasFormat");c(this,"fxPipe");c(this,"fluidPipe");c(this,"stampPipe");c(this,"particlesPipe");c(this,"renderPipe");c(this,"bloomHPipe");c(this,"bloomVPipe");c(this,"postPipe");c(this,"blitPipe");c(this,"sampler");c(this,"pack");c(this,"uniformBuf");c(this,"fluidSeedUniformBuf");c(this,"fluidBlastUniformBuf");c(this,"fluidStepUniformBuf");c(this,"stampUniformBuf");c(this,"particleHarvestUniformBuf");c(this,"particleStepUniformBuf");c(this,"bloomDimsBuf");c(this,"postUniformBuf");c(this,"statsBuf");c(this,"statsReadBuf");c(this,"paletteBuf");c(this,"staticVoxBuf");c(this,"rigVoxBuf");c(this,"clipFramesBuf");c(this,"instancesBuf");c(this,"lightsBuf");c(this,"cratersBuf");c(this,"particlesBuf");c(this,"tacticalMasksBuf");c(this,"statsZero",new Uint32Array(4));c(this,"statsPending",!1);c(this,"voxelBuf");c(this,"brickBuf");c(this,"heightBuf");c(this,"fluidABuf");c(this,"fluidBBuf");c(this,"hdrTex");c(this,"bloomATex");c(this,"bloomBTex");c(this,"outTex");c(this,"fxBindGroupA");c(this,"fxBindGroupB");c(this,"fluidSeedBG");c(this,"fluidBlastBG_AB");c(this,"fluidBlastBG_BA");c(this,"fluidStepBG_AB");c(this,"fluidStepBG_BA");c(this,"stampBindGroup");c(this,"particlesHarvestBindGroup");c(this,"particlesStepBindGroup");c(this,"renderBindGroup");c(this,"bloomHBindGroup");c(this,"bloomVBindGroup");c(this,"postBindGroup");c(this,"blitBindGroup");c(this,"texW",0);c(this,"texH",0);c(this,"halfW",0);c(this,"halfH",0);c(this,"tierIdx",0);c(this,"fxPresetIdx",0);c(this,"todIdx",0);c(this,"weatherIdx",0);c(this,"mapIdx",0);c(this,"tacticalOn",!1);c(this,"uniformF32",new Float32Array(32));c(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));c(this,"fluidSeedF32",new Float32Array(12));c(this,"fluidBlastF32",new Float32Array(12));c(this,"fluidStepF32",new Float32Array(12));c(this,"stampUniformU32",new Uint32Array(8));c(this,"particleHarvestF32",new Float32Array(20));c(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));c(this,"particleStepF32",new Float32Array(20));c(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));c(this,"bloomDimsF32",new Float32Array(4));c(this,"postUniformF32",new Float32Array(4));c(this,"instancesBufCpu",new Int32Array(384*8));c(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));c(this,"lightsBufCpu",new Float32Array(128));c(this,"cratersBufCpu",new Float32Array(128));c(this,"tacticalMasksCpu",new Uint32Array(320));c(this,"elemIdx",0);c(this,"hoverPreviewDmg",0);c(this,"craters",[]);c(this,"craterSnapshots",[]);c(this,"craterRing",0);c(this,"collapsedMask",0);c(this,"cursorX",256);c(this,"cursorZ",256);c(this,"cursorActive",!1);c(this,"pendingBurstX",256);c(this,"pendingBurstZ",256);c(this,"pendingBurstRad",24);c(this,"pendingBurstPhase",-1);c(this,"burstRingIdx",0);c(this,"fluidFlip",0);c(this,"fluidNeedsSeed",!0);c(this,"pendingFluidBlast",!1);c(this,"pendingFluidBlastElem",0);c(this,"fluidActiveFrames",90);c(this,"tacUnits",[]);c(this,"selectedUnitIdx",2);c(this,"movePath",[]);c(this,"pathStep",0);c(this,"lastStampedVox",0);c(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=a,this.canvasFormat=o,this.adapterName=n,this.maxStorageMiB=l,this.pack=g,this.bloodSim=R,this.hasRealAssets=g!==null,this.hasBloodWasm=R!==null,this.availableTiers=ua.filter(A=>A.vramMiB<=l),this.availableTiers.length===0&&(this.availableTiers=[ua[0]]),this.fxPipe=d,this.fluidPipe=m,this.stampPipe=p,this.particlesPipe=f,this.renderPipe=b,this.bloomHPipe=M,this.bloomVPipe=B,this.postPipe=F,this.blitPipe=k,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const _=(A,z)=>{const v=A&&A.byteLength>0?A.byteLength:z,s=i.createBuffer({size:v,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return A&&A.byteLength>0&&i.queue.writeBuffer(s,0,A.buffer,A.byteOffset,A.byteLength),s};this.paletteBuf=_(g?g.paletteBytes:null,4096),this.staticVoxBuf=_(g?g.staticVoxelBytes:null,64),this.rigVoxBuf=_(g?g.rigVoxelBytes:null,64),this.clipFramesBuf=_(g?g.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&g&&this.bloodSim.uploadAssetMeta(g.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[i,a,o]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),dr("./srpg_pack.bin.gz"),Bs.tryLoad("./srpg_sim.wasm",0)]);if(!i)return null;const n=Math.min(i.limits.maxStorageBufferBindingSize,256*1024*1024),l=Math.min(i.limits.maxBufferSize,256*1024*1024),d=await i.requestDevice({requiredLimits:{maxStorageBufferBindingSize:n,maxBufferSize:l}}),m=t.getContext("webgpu");if(!m)return null;const p=navigator.gpu.getPreferredCanvasFormat();m.configure({device:d,format:p,alphaMode:"opaque"});const f=i.info,b=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",M=Math.floor(d.limits.maxStorageBufferBindingSize/(1024*1024)),B=S=>d.createComputePipeline({layout:"auto",compute:{module:d.createShaderModule({code:S}),entryPoint:"main"}}),F=B(hr),k=B(fr),g=B(pr),R=B(mr),_=B(_r),A=B(xr),z=B(gr),v=B(br),s=d.createShaderModule({code:wr}),D=d.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:p}]},primitive:{topology:"triangle-list"}});return new ks(t,d,m,p,b,M,F,k,g,R,_,A,z,v,D,a,o)}catch(i){return console.warn("[webgpu] Init failed, falling back to WebGL2:",i),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,o]of t)this.tacUnits.push({team:0,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,o]of i)this.tacUnits.push({team:1,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const a=this.tier.wx/512,o=(t*16+8)*a,n=(i*16+8)*a;for(const l of this.craters){const d=o-l.cx,m=n-l.cz,p=d*d+m*m;if(p<(l.radius*.58)**2)return 99;if(p<(l.radius*1.08)**2)return 2}if(this.mapIdx===0){const l=t*16+8-256,d=i*16+8-256,m=l*l+d*d,p=Math.abs(l)<18||Math.abs(d)<18;if(m>14884&&m<21904&&!p||Math.abs(l)<24&&Math.abs(d)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu),this.collapsedMask=this.bloodSim.readHud().collapsedMask)}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,a,o,n){const l={cx:t,cz:i,radius:a,bornTimeS:o};this.craters.length<32?this.craters.push(l):this.craters[this.craterRing%32]=l,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const n of a)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,0);const o=this.bloodSim.drainAiBlasts();for(const n of o)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,n.elemCode)}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const i=new Int32Array(1024).fill(999);i[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const a=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<12;o++){let n=!1;for(let l=1;l<31;l++)for(let d=1;d<31;d++){const m=i[l*32+d];if(!(m>=t.moveRange))for(const[p,f]of a){const b=d+p,M=l+f,B=this.tileMoveCost(b,M);if(B>=99)continue;const F=m+B;F<=t.moveRange&&F<i[M*32+b]&&(i[M*32+b]=F,this.tacticalMasksCpu[M]|=1<<b>>>0,n=!0)}}if(!n)break}for(let o=this.pathStep;o<this.movePath.length;o++){const n=this.movePath[o];this.tacticalMasksCpu[32+n.z]|=1<<n.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,i){const a=this.tier.wx/512,o=Math.max(1,Math.min(30,Math.floor(t/a/16))),n=Math.max(1,Math.min(30,Math.floor(i/a/16)));if(this.bloodSim){const F=this.bloodSim.commandMove(o,n);return this.syncFromBloodWasm(),F}for(let F=0;F<this.tacUnits.length;F++){const k=this.tacUnits[F];if(k.team===0&&k.hp>0&&Math.abs(k.tileX-o)<=1&&Math.abs(k.tileZ-n)<=1)return this.selectedUnitIdx=F,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const l=this.tacUnits[this.selectedUnitIdx];if(!l||this.tileMoveCost(o,n)>=99)return!1;const d=new Int32Array(1024).fill(999),m=new Int32Array(1024).fill(-1),p=l.tileZ*32+l.tileX,f=n*32+o;d[p]=0;const b=[[1,0],[-1,0],[0,1],[0,-1]];for(let F=0;F<20;F++){let k=!1;for(let g=1;g<31;g++)for(let R=1;R<31;R++){const _=g*32+R,A=d[_];if(!(A>=l.moveRange))for(const[z,v]of b){const s=R+z,D=g+v,S=this.tileMoveCost(s,D);if(S>=99)continue;const T=A+S,W=D*32+s;T<=l.moveRange&&T<d[W]&&(d[W]=T,m[W]=_,k=!0)}}if(!k)break}if(d[f]>l.moveRange)return!1;const M=[];let B=f;for(let F=0;B!==p&&B>=0&&F<64;F++)M.push({x:B%32,z:Math.floor(B/32)}),B=m[B];return this.movePath=M.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const a of this.tacUnits)a.actionTimer>0&&(a.actionTimer-=t,a.actionTimer<=0&&(a.actionTimer=0,a.clipId=0));const i=this.tacUnits[this.selectedUnitIdx];if(i&&this.pathStep<this.movePath.length){const a=this.movePath[this.pathStep],o=a.x*16+8,n=a.z*16+8,l=o-i.posX,d=n-i.posZ,m=Math.hypot(l,d),p=76*t;i.clipId=1,Math.abs(l)>Math.abs(d)?i.rot4=l>0?1:3:i.rot4=d>0?0:2,m<=p?(i.posX=o,i.posZ=n,i.tileX=a.x,i.tileZ=a.z,this.pathStep++,this.pathStep>=this.movePath.length&&(i.clipId=0,this.recomputeTacticalMasks())):(i.posX+=l/m*p,i.posZ+=d/m*p)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return bs[this.fxPresetIdx]}get todLabel(){return Le[this.todIdx]}get weatherLabel(){return De[this.weatherIdx]}get mapLabel(){return We[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get elementPreset(){return gs[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%gs.length,this.elementPreset}setElementCode(t){const i=gs.findIndex(a=>a.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;this.pushCraterSnapshot();const i=this.bloodSim.nextTurn();return this.drainBloodEvents(t),this.syncFromBloodWasm(),i}undo(){if(!this.bloodSim||!this.bloodSim.undo())return!1;const i=this.craterSnapshots.pop();return i&&(this.craters=i,this.lastStats.craterCount=this.craters.length),this.fluidActiveFrames=120,this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%bs.length,this.fxPreset}setFxPreset(t){const i=bs.findIndex(a=>a.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%Le.length,this.todLabel}setTod(t){this.todIdx=(t%Le.length+Le.length)%Le.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%De.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%De.length+De.length)%De.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%We.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%We.length+We.length)%We.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(a=>a.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,a=i.wx>>>3,o=i.wy>>>3,n=i.wz>>>3,l=a*o*n,d=l*512,m=(l+a*n)*4,p=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:d,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:l,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((d+m+p+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,a,o=34){const n=Math.cos(t.pitch),l=Math.sin(t.pitch),d=Math.cos(t.yaw),m=Math.sin(t.yaw),p=n*d,f=-l,b=n*m,M=-m,B=d,F=-B*f,k=B*p-M*b,g=M*f,R=this.texW/Math.max(1,this.texH),_=t.orthoH*.5,A=this.tier.wx*1.05,z=t.camX-p*A+M*(i*_*R)+F*(a*_),v=t.camY-f*A+k*(a*_),s=t.camZ-b*A+B*(i*_*R)+g*(a*_),D=f<-.01?(o-v)/f:A;return[Math.max(8,Math.min(this.tier.wx-8,z+p*D)),Math.max(8,Math.min(this.tier.wz-8,s+b*D))]}setCursor(t,i,a){if(this.cursorX=t,this.cursorZ=i,this.cursorActive=a,a&&this.bloodSim){const o=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/o,i/o,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,i,a,o,n){this.pushCraterSnapshot();const l=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(t,i,a,o,l);const d=this.tier.wx/512;if(this.bloodSim){this.bloodSim.castBlast(t/d,i/d,a/d,l),this.drainBloodEvents(o),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*d-t,m.posZ*d-i)<=a*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const a=Math.min(window.devicePixelRatio||1,1.5),o=Math.max(64,Math.floor(t*a)),n=Math.max(64,Math.floor(i*a));if(o===this.texW&&n===this.texH)return;this.texW=o,this.texH=n,this.halfW=Math.max(32,o>>>1),this.halfH=Math.max(32,n>>>1),this.canvas.width=o,this.canvas.height=n,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const l=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[o,n,1],format:"rgba16float",usage:l}),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:l}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:l}),this.outTex=this.device.createTexture({size:[o,n,1],format:"rgba8unorm",usage:l}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),a=this.bloomBTex.createView(),o=this.outTex.createView(),n=d=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:d}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=n(this.fluidABuf),this.fxBindGroupB=n(this.fluidBBuf);const l=(d,m,p)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:d}},{binding:2,resource:{buffer:m}},{binding:3,resource:{buffer:p}}]});this.fluidSeedBG=l(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:o},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:o},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let a=0;a<i;a++){const o=this.craters[a];t[a*4+0]=o.cx,t[a*4+1]=o.cz,t[a*4+2]=o.radius,t[a*4+3]=o.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const a=this.tier,o=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const z=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,o,t);return this.lastStampedVox=z.totalVox,this.lastStats.stampedVoxels=z.totalVox,z.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,z.view.buffer,z.view.byteOffset,z.view.byteLength),this.stampUniformU32[0]=z.count,this.stampUniformU32[1]=z.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:z.count,maxVox:z.maxVox}}const n=a.wx>>>1,l=a.wz>>>1,d=a.wx/512,m=a.wy>=256?1:2,p=this.instancesBufCpu,f=this.instancesBufU32;let b=0,M=128,B=0;const F=(z,v,s,D,S,T,W,P)=>{if(b>=384)return;const q=b*8;p[q+0]=z|0,p[q+1]=v|0,p[q+2]=s|0,f[q+3]=D>>>0,f[q+4]=S>>>0,f[q+5]=T>>>0,f[q+6]=W>>>0,f[q+7]=P>>>0,W>M&&(M=W),B+=W,b++},k=(z,v,s,D,S,T,W,P)=>{const q=15+z%3*16+v%16;if(q>=i.assets.length)return;const ut=i.assets[q];F(Math.round(D),S,Math.round(T),da(W,P,0,0),1,ut.voxelOffset,ut.voxelCount,vr(s,0,0))},g=(z,v,s,D,S)=>{if(z>=i.assets.length)return;const T=i.assets[z],W=S>1?128|S:1;F(Math.round(v*d),0,Math.round(s*d),da(D,W,T.originX,T.originZ),2,T.voxelOffset,T.voxelCount,0)},R=Math.floor(t*10);k(1,R,2,n,0,l,2,m),k(0,R+4,0,n-38*d,0,l-32*d,2,m),k(0,R+8,0,n+38*d,0,l-32*d,2,m),k(2,R+2,1,n-32*d,0,l+38*d,1,m),k(2,R+10,1,n+32*d,0,l+38*d,3,m),i.assets.length>=14&&(g(6,256,360,0,3),g(6,256,152,2,3),g(7,152,256,1,3),g(7,360,256,3,3),g(5,188,362,0,2),g(5,324,362,0,2),g(5,188,150,2,2),g(5,324,150,2,2),g(11,206,306,0,3),g(11,306,306,0,3),g(11,206,206,0,3),g(11,306,206,0,3),g(12,178,322,0,2),g(12,334,322,0,2),g(12,178,190,0,2),g(12,334,190,0,2),g(9,112,384,0,2),g(9,400,384,1,2),g(9,112,128,2,2),g(9,400,128,3,2),g(13,148,330,0,2),g(13,364,330,0,2));for(let z=0;z<this.tacUnits.length;z++){const v=this.tacUnits[z];if(v.hp<=0)continue;const s=v.clipId>=2?12:7.5,D=Math.floor(t*s+z*1.7)%16,S=z===this.selectedUnitIdx?2:v.team;k(z%3,D,S,v.posX*d,0,v.posZ*d,v.rot4,2)}const _=Math.min(40,Math.floor(o/3)),A=o-_;for(let z=0;z<o;z++){const v=z<_,S=(v?z:z-_)/(v?_:A)*Math.PI*2,T=v?(76+z%2*14)*d:(190+z%3*18)*d,W=n+Math.cos(S)*T,P=l+Math.sin(S)*T,q=z%7===0?2:z%2===0?0:1,Q=Math.floor(t*(v?11:8)+z*1.3)%16;k(z%3,Q,q,W,0,P,z%4,2)}return this.lastStampedVox=B,this.lastStats.stampedVoxels=B,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,b*32),this.stampUniformU32[0]=b,this.stampUniformU32[1]=M,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:b,maxVox:M}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const f=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,f.buffer,f.byteOffset,f.byteLength);return}const a=i.wx*.5,o=i.wz*.5,n=i.wx/512,l=this.lightsBufCpu;let d=0;const m=(f,b,M,B,F,k,g,R)=>{const _=d*8;l[_+0]=f,l[_+1]=b,l[_+2]=M,l[_+3]=B,l[_+4]=F,l[_+5]=k,l[_+6]=g,l[_+7]=R,d++};m(a,130,o,145*n,1,.78,.25,1.55),m(a-36*n,95,o-36*n,95*n,.15,.92,1,1.35),m(a+36*n,95,o-36*n,95*n,.15,.92,1,1.35);const p=1.35+Math.sin(t*9)*.18;m(178*n,58,322*n,95*n,1,.44,.1,p),m(334*n,58,322*n,95*n,1,.44,.1,p),m(178*n,58,190*n,95*n,1,.44,.1,p),m(334*n,58,190*n,95*n,1,.44,.1,p);for(let f=0;f<9;f++){const b=t*(.65+f%3*.22)+f*.69813,M=(78+f%3*48)*n,B=a+Math.cos(b)*M,F=o+Math.sin(b)*M,k=64+Math.sin(t*2.5+f)*20,g=f%3===0?[.18,.92,1]:f%3===1?[.95,.25,1]:[1,.68,.15];m(B,k,F,85*n,g[0],g[1],g[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(t,i,a,o,n,l,d,m){const p=this.tier,f=this.uniformF32,b=this.uniformU32,M=m!==void 0?m:this.fxPreset.mode;f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=i,f[9]=l,f[10]=d,f[11]=M,f[12]=o,f[13]=.65,f[14]=n,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=(this.tacticalOn?3:0)|(this.collapsedMask&4095)<<4,b[24]=p.wx,b[25]=p.wy,b[26]=p.wz,b[27]=p.wx>>>3,b[28]=p.wx>>>3,b[29]=p.wy>>>3,b[30]=p.wz>>>3,b[31]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,128);const B=(k,g,R,_,A)=>{k[0]=R,k[1]=_,k[2]=this.mapIdx,k[3]=M,k[4]=this.pendingBurstX,k[5]=this.pendingBurstZ,k[6]=this.pendingBurstRad,k[7]=A,k[8]=p.wx,k[9]=p.wz,k[10]=i,k[11]=0,this.device.queue.writeBuffer(g,0,k.buffer,0,48)};this.fluidNeedsSeed&&B(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&B(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),B(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const F=(k,g,R,_)=>{k[0]=i,k[1]=a,k[2]=this.weatherIdx,k[3]=M,k[4]=this.pendingBurstX,k[5]=this.pendingBurstZ,k[6]=this.pendingBurstRad,k[7]=this.craters.length,k[8]=_,k[9]=this.burstRingIdx%20,k[10]=3072,k[11]=0,g[12]=p.wx,g[13]=p.wy,g[14]=p.wz,g[15]=p.wx>>>3,g[16]=p.wx>>>3,g[17]=p.wy>>>3,g[18]=p.wz>>>3,g[19]=0,this.device.queue.writeBuffer(R,0,k.buffer,0,80)};this.pendingBurstPhase>=0&&F(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),F(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.38,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(t,i,a,o,n,l,d,m,p){const f=this.tier;this.stepTacticalUnits(a);const b=this.pendingBurstPhase,M=this.fluidNeedsSeed,B=this.pendingFluidBlast;this.writeUniforms(t,i,a,o,n,l,d),b===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,m&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&this.fluidActiveFrames--),this.buildAndUploadLights(i),this.buildAndUploadCraters();const{count:F,maxVox:k}=this.buildAndUploadInstances(i),g=this.device.createCommandEncoder(),R=p&&m&&!this.statsPending;if(m){if(b>=0){const _=g.beginComputePass();_.setPipeline(this.particlesPipe),_.setBindGroup(0,this.particlesHarvestBindGroup),_.dispatchWorkgroups(512,1,1),_.end()}if(M){const _=g.beginComputePass();_.setPipeline(this.fluidPipe),_.setBindGroup(0,this.fluidSeedBG),_.dispatchWorkgroups(32,32,1),_.end(),this.fluidFlip=1}else{if(B){const _=g.beginComputePass();_.setPipeline(this.fluidPipe),_.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),_.dispatchWorkgroups(32,32,1),_.end(),this.fluidFlip^=1}for(let _=0;_<4;_++){const A=g.beginComputePass();A.setPipeline(this.fluidPipe),A.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),A.dispatchWorkgroups(32,32,1),A.end(),this.fluidFlip^=1}}R&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const _=g.beginComputePass();_.setPipeline(this.fxPipe),_.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),_.dispatchWorkgroups(f.wx>>>3,1,f.wz>>>3),_.end()}if(F>0&&k>0){const _=g.beginComputePass();_.setPipeline(this.stampPipe),_.setBindGroup(0,this.stampBindGroup),_.dispatchWorkgroups(k+127>>>7,F,1),_.end()}{const _=g.beginComputePass();_.setPipeline(this.particlesPipe),_.setBindGroup(0,this.particlesStepBindGroup),_.dispatchWorkgroups(512,1,1),_.end()}R&&g.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const _=g.beginComputePass();_.setPipeline(this.renderPipe),_.setBindGroup(0,this.renderBindGroup),_.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),_.end()}{const _=g.beginComputePass();_.setPipeline(this.bloomHPipe),_.setBindGroup(0,this.bloomHBindGroup),_.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),_.end();const A=g.beginComputePass();A.setPipeline(this.bloomVPipe),A.setBindGroup(0,this.bloomVBindGroup),A.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),A.end();const z=g.beginComputePass();z.setPipeline(this.postPipe),z.setBindGroup(0,this.postBindGroup),z.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),z.end()}{const _=this.context.getCurrentTexture().createView(),A=g.beginRenderPass({colorAttachments:[{view:_,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});A.setPipeline(this.blitPipe),A.setBindGroup(0,this.blitBindGroup),A.draw(3),A.end()}this.device.queue.submit([g.finish()]),R&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const _=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=_[0],this.lastStats.fxVoxels=_[1],this.lastStats.activeBricks=_[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const o=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const l=this.tier,d={camX:l.wx*.5,camY:l.wy>=256?85:50,camZ:l.wz*.5,orthoH:l.wx*.48,yaw:.7854,pitch:.48};this.addCrater(l.wx*.36,l.wz*.62,24,.9),this.addCrater(l.wx*.66,l.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:m,maxVox:p}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(d,1.4,.016,l.wx*.5,l.wz*.5,l.wx*.25,1,1);{const z=this.device.createCommandEncoder(),v=z.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidSeedBG),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const s=z.beginComputePass();if(s.setPipeline(this.fxPipe),s.setBindGroup(0,this.fxBindGroupB),s.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),s.end(),m>0){const S=z.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(p+127>>>7,m,1),S.end()}const D=z.beginComputePass();if(D.setPipeline(this.particlesPipe),D.setBindGroup(0,this.particlesStepBindGroup),D.dispatchWorkgroups(512,1,1),D.end(),z.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([z.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const S=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=S[0],this.lastStats.fxVoxels=S[1],this.lastStats.activeBricks=S[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(z,v)=>{for(let D=0;D<3;D++){this.writeUniforms(d,1+D*.016,.016,l.wx*.5,l.wz*.5,60+D*12,1,1);const S=this.device.createCommandEncoder();if(z&1){const T=S.beginComputePass();T.setPipeline(this.fluidPipe),T.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),T.dispatchWorkgroups(32,32,1),T.end(),this.fluidFlip^=1;const W=S.beginComputePass();W.setPipeline(this.fxPipe),W.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),W.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),W.end()}if(z&2&&m>0){const T=S.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(p+127>>>7,m,1),T.end()}if(z&4){const T=S.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(z&8){const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),T.end()}if(z&16){const T=S.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const W=S.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const P=S.beginComputePass();P.setPipeline(this.postPipe),P.setBindGroup(0,this.postBindGroup),P.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),P.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const s=[];for(let D=0;D<v;D++){const S=D%30/30;this.writeUniforms({...d,yaw:.7854+S*.4},1+D*.016,.016,l.wx*.5,l.wz*.5,25+S*l.wx*.42,1,1);const T=performance.now(),W=this.device.createCommandEncoder();if(z&1){const P=W.beginComputePass();P.setPipeline(this.fluidPipe),P.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),P.dispatchWorkgroups(32,32,1),P.end(),this.fluidFlip^=1;const q=W.beginComputePass();q.setPipeline(this.fxPipe),q.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),q.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),q.end()}if(z&2&&m>0){const P=W.beginComputePass();P.setPipeline(this.stampPipe),P.setBindGroup(0,this.stampBindGroup),P.dispatchWorkgroups(p+127>>>7,m,1),P.end()}if(z&4){const P=W.beginComputePass();P.setPipeline(this.particlesPipe),P.setBindGroup(0,this.particlesStepBindGroup),P.dispatchWorkgroups(512,1,1),P.end()}if(z&8){const P=W.beginComputePass();P.setPipeline(this.renderPipe),P.setBindGroup(0,this.renderBindGroup),P.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),P.end()}if(z&16){const P=W.beginComputePass();P.setPipeline(this.bloomHPipe),P.setBindGroup(0,this.bloomHBindGroup),P.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),P.end();const q=W.beginComputePass();q.setPipeline(this.bloomVPipe),q.setBindGroup(0,this.bloomVBindGroup),q.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),q.end();const ut=W.beginComputePass();ut.setPipeline(this.postPipe),ut.setBindGroup(0,this.postBindGroup),ut.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ut.end()}this.device.queue.submit([W.finish()]),await this.device.queue.onSubmittedWorkDone(),s.push(performance.now()-T)}return s.sort((D,S)=>D-S),s[Math.floor(s.length/2)]},b=await f(1,14),M=await f(2,14),B=await f(4,14),F=await f(8,14),k=await f(16,14),g=await f(31,18),R=(this.lastStats.solidVoxels/1e6).toFixed(1),_=(this.lastStats.stampedVoxels/1e6).toFixed(2),A=`${l.wx}×${l.wy}×${l.wz} (${R}M+${_}M, ${l.vramMiB}MiB): FX=${b.toFixed(2)} St=${M.toFixed(2)} Pt65k=${B.toFixed(2)} Rn=${F.toFixed(2)} Bl=${k.toFixed(2)} Full=${g.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,g))} fps)`;o.push(A),console.log("[webgpu-bench]",A),t(o.join(`
`))}return this.setTier(i),this.fxPresetIdx=a,o.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const fa=new U(.3,.8,.55).normalize(),yr=new U(.8,.45,-.25).normalize();function zr(E,t){let i=(E-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function Br(){const E=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),a=document.getElementById("camera-dock"),o=document.getElementById("stats"),n=document.getElementById("pill-fps"),l=document.getElementById("pill-scene"),d=document.getElementById("pill-mode"),m=document.getElementById("inspect-banner"),p=document.getElementById("inspect-frame"),f=document.getElementById("compass"),b=document.getElementById("compass-needle"),M=document.getElementById("compass-pitch"),B=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),F=["N","E","S","W"],k=document.getElementById("gpu-canvas"),g=new URLSearchParams(window.location.search),R=g.get("scene"),_=g.get("mode"),A=g.get("tier"),z=g.get("fx"),v=R!=="mega";E.textContent=v?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=v?null:await ks.tryCreate(k);s&&(A&&s.setTierById(A),z&&s.setFxPreset(z));const D=performance.now(),S=await rr(v?"./courtyard_3d.bin":"./hero_3d.bin"),T=v?null:await nr("./hero_2d.bin"),W=performance.now()-D;E.textContent="Baking static shadows and 8-light atlas…";const P=new Qa({antialias:!1,powerPreference:"high-performance"});P.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),P.setSize(window.innerWidth,window.innerHeight),P.outputColorSpace=Ja,P.autoClear=!1,document.body.appendChild(P.domElement);const q=P.getContext(),ut=q.getExtension("WEBGL_debug_renderer_info"),Q=String(ut?q.getParameter(ut.UNMASKED_RENDERER_WEBGL):q.getParameter(q.RENDERER)),L=S.meta,$=new U(...L.scene_min),X=new U(...L.scene_max),Z=new U().addVectors($,X).multiplyScalar(.5),yt=Math.max(40,Math.floor((X.x-$.x)/40)*40),Bt=Math.max(40,Math.floor((X.z-$.z)/40)*40),He=v?1:4,Ve=[];for(let e=0;e<He;e++)for(let r=0;r<He;r++)Ve.push([r,e,r*yt,e*Bt]);const vi=Ve.map(([,,e,r])=>[e,r]);let K=v?1:2;const yi=(e=K)=>v?X.clone():new U(X.x+yt*(e-1),X.y,X.z+Bt*(e-1)),zi=(e=K)=>new U().addVectors($,yi(e)).multiplyScalar(.5),Dt=$.clone(),Ms=yi(2);zi(2);const Cs=v?L.lights.map(e=>({...e,pos:[...e.pos]})):L.lights.map((e,r)=>{if(r===0)return{...e,pos:[...e.pos]};const x=vi[r%4];return{...e,pos:[e.pos[0]+x[0],e.pos[1],e.pos[2]+x[1]],radius:e.radius*1.15}}),dt=new lr(Dt,Ms,fa),Ss=Array.from({length:8},()=>new na(0,0,0,1)),Ps=Array.from({length:8},()=>new na(0,0,0,0)),$e={uAmbient:{value:v?.22:.2},uFillDir:{value:yr},uFillColor:{value:new U(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:fa},uKeyColor:{value:new U(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:v?.85:1.1},uKeyViewMat:{value:dt.keyViewMat},uKeyOrthoSize:{value:dt.keyOrthoSize},uKeyStaticTex:{value:dt.keyStaticRT.texture},uKeyDynTex:{value:dt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ss},uLightColor:{value:Ps},uPlBias:{value:1.15},uPlStaticAtlas:{value:dt.plStaticAtlasRT.texture},uPlDynAtlas:{value:dt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Fs(){return K>1?Cs:L.lights}function Ts(e){const r=Fs();for(let x=0;x<Math.min(8,r.length);x++){const y=r[x],w=.86+.1*Math.sin(e*9+x*1.7)+.06*Math.sin(e*23+x);Ss[x].set(y.pos[0],y.pos[1],y.pos[2],y.radius),Ps[x].set(y.color[0],y.color[1],y.color[2],y.intensity*w)}}Ts(0);const ue=new ce,Wt=new ce,Bi=new ce,Ne=new ce,ki=new ce,Mi=e=>new ae({glslVersion:re,vertexShader:tr,fragmentShader:ba,uniforms:{...$e,uStride:{value:e}},side:ys}),ke=Mi(1),Ci=Mi(2),Si=Mi(4),qe=new se,Me=new se,Ce=new se;Me.visible=!1,Ce.visible=!1,ue.add(qe),ue.add(Me),ue.add(Ce);const As=[];for(let e=0;e<Ve.length;e++){const[r,x,y,w]=Ve[e],u=new se,h=new se,C=new se;u.position.set(y,0,w),h.position.set(y,0,w),C.position.set(y,0,w),u.matrixAutoUpdate=!1,u.updateMatrix(),h.matrixAutoUpdate=!1,h.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),qe.add(u),Me.add(h),Ce.add(C),As.push({gx:r,gz:x,q1:u,q2:h,q4:C});for(const I of S.static1x){const G=new lt(I.geometry,ke);if(G.position.set(I.origin[0],I.origin[1],I.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),u.add(G),r<2&&x<2){const V=new lt(I.geometry,dt.orthoMat1x);V.position.set(I.origin[0]+y,I.origin[1],I.origin[2]+w),V.matrixAutoUpdate=!1,V.updateMatrix(),Bi.add(V)}}for(const I of S.static2x){const G=new lt(I.geometry,Ci);G.position.set(I.origin[0],I.origin[1],I.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),h.add(G)}for(const I of S.static4x){const G=new lt(I.geometry,Si);G.position.set(I.origin[0],I.origin[1],I.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),C.add(G)}}dt.bakeStatic(P,Bi,Cs,1),Bi.clear();const de=new U(...L.lights[0].pos),Us=L.lights[0].radius+40,Xe=[];for(const e of L.spots_100)Xe.push([e[0],e[1],e[2]]);if(!v)for(let e=0;e<900;e++){const r=L.spots_100[e%L.spots_100.length],x=e<100?1+e%3:e%vi.length,[y,w]=vi[x],u=e>=100?(e*37%19-9)*2:0,h=e>=100?(e*53%19-9)*2:0;Xe.push([r[0]+y+u,r[1],r[2]+w+h])}const At=[];for(let e=0;e<Xe.length;e++){const r=Xe[e],x=e%S.knights1x.length,y=new U(r[0],r[1],r[2]),w=y.distanceTo(de)<=Us,u=new lt(S.knights1x[x][0],ke);u.position.copy(y),u.matrixAutoUpdate=!1,u.updateMatrix(),Wt.add(u);const h=new lt(S.knights1x[x][0],dt.orthoMat1x);h.position.copy(y),h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new lt(S.knights1x[x][0],dt.pointMat1x);C.position.copy(y),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=w,ki.add(C),At.push({main:u,key:h,pl:C,arch:x,phase:e*.137,nearFire:w,spot:r})}const fe=[];if(L.sculpted_chars&&S.sculpted.length>0){const e=[];for(let r=0;r<L.sculpted_chars.length;r++){const x=L.sculpted_chars[r];e.push({archIdx:r,pos:x.pos,hover:x.id==="spectral_steed",label:x.label})}if(L.extra_sculpted)for(const r of L.extra_sculpted)e.push({archIdx:r.arch_idx,pos:r.pos,hover:!1,label:r.label});for(const r of e){const x=S.sculpted[r.archIdx];if(!x)continue;const y=new U(...r.pos),w=y.distanceTo(de)<=Us+40,u=new lt(x.g1x,ke);u.position.copy(y),u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),Wt.add(u);const h=new lt(x.g1x,dt.orthoMat1x);h.position.copy(y),h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new lt(x.g1x,dt.pointMat1x);C.position.copy(y),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=w,ki.add(C),fe.push({main:u,key:h,pl:C,archIdx:r.archIdx,spot:r.pos,hover:r.hover,label:r.label})}}const Yt=new U;for(const e of L.hero_spots)Yt.x+=e[0],Yt.y+=e[1]+.55*L.kh,Yt.z+=e[2];Yt.divideScalar(L.hero_spots.length);const he=ur(Yt,de,$e);Wt.add(he.group),Ne.add(he.shadowGroup);const Pi=ya();function Fi(e,r,x,y,w,u,h,C,I,G,V){const Y=new zs;Y.setAttribute("position",new xt(Pi.position,3)),Y.setAttribute("aFaceId",new xt(Pi.faceId,1)),Y.setIndex(new xt(Pi.index,1));const it=new Float32Array(e*4),j=new Float32Array(e*4);let rt=V;const et=()=>(rt=rt*1664525+1013904223>>>0,rt/4294967296);for(let J=0;J<e;J++)it[J*4]=et()*x.x,it[J*4+1]=et()*x.y,it[J*4+2]=et()*x.z,it[J*4+3]=et(),j[J*4]=C[0],j[J*4+1]=C[1],j[J*4+2]=C[2],j[J*4+3]=I+et()*(G-I);Y.setAttribute("aSeed",new Be(it,4)),Y.setAttribute("aColor",new Be(j,4)),Y.instanceCount=e;const Mt=new U(w,u,h),ct=new ae({glslVersion:re,vertexShader:ir,fragmentShader:er,uniforms:{uTime:{value:12},uBoxOrigin:{value:r},uBoxSize:{value:x},uVelocity:{value:y},uVoxSize:{value:Mt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:ys}),qt=new lt(Y,ct);return qt.frustumCulled=!1,{mesh:qt,mat:ct,geo:Y,baseSize:Mt}}const Ti=yt*2+80,Ai=Bt*2+80,Ut=Fi(24e3,new U(Dt.x-20,Dt.y,Dt.z-20),new U(Ti,440,Ai),new U(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Gt=Fi(24e3,new U(Dt.x-20,Dt.y,Dt.z-20),new U(Ti,440,Ai),new U(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Rt=Fi(1e4,new U(Dt.x-40,Ms.y+40,Dt.z-40),new U(Ti,36,Ai),new U(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Wt.add(Ut.mesh),Wt.add(Gt.mesh),Wt.add(Rt.mesh);const Ct=new cr,Ye=new ce,za=new Oe(-1,1,1,-1,-1,1),Gs={value:new Lt(0,0)},Rs={value:.234},Is={value:new Lt(window.innerWidth,window.innerHeight)},Es=e=>new ae({glslVersion:re,vertexShader:ar,fragmentShader:sr,uniforms:{...$e,uInstOffset:{value:e},uPanPx:Gs,uScale:Rs,uViewport:Is},depthTest:!1,depthWrite:!1,side:bi}),Ls=Es(new U(0,0,0));let pe=null,Ot=null;const Se=[];if(T){pe=new lt(T.heroStatic,Ls),pe.frustumCulled=!1,pe.renderOrder=0,Ye.add(pe),Ot=new lt(T.fullStatic,Ls),Ot.frustumCulled=!1,Ot.visible=!1,Ot.renderOrder=0,Ye.add(Ot);for(let e=0;e<L.spots_100.length;e++){const r=L.spots_100[e],x=e%T.knights.length,y=Es(new U(r[0],r[1],r[2])),w=new lt(T.knights[x][0],y);w.frustumCulled=!1;const u=r[0]+r[1]+r[2];w.renderOrder=10+u,Ye.add(w),Se.push({mesh:w,mat:y,arch:x,phase:e*.137,spot:r,depth:u})}}let Ze=0,Ui=0;function Ba(){const e=performance.now(),r=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],x=r[Ze%r.length];Ze++;const y=new U(de.x+x[0],de.y-1,de.z+x[1]),w=11;let u=0;const h=(C,I)=>{for(const G of C){const V=G.origin[0],Y=G.origin[1],it=G.origin[2],j=16*I;if(y.x+w<V||y.x-w>V+j||y.y+w<Y||y.y-w>Y+j||y.z+w<it||y.z-w>it+j)continue;const rt=G.geometry.getAttribute("aPos"),et=G.geometry.getAttribute("aColor"),Mt=rt.array,ct=et.array;let qt=!1;for(let J=0;J<rt.count;J++){const vt=V+Mt[J*3]*I,St=Y+Mt[J*3+1]*I,fs=it+Mt[J*3+2]*I,hs=vt-y.x,ps=St-y.y,tt=fs-y.z,ve=Math.hypot(hs,ps*.7,tt);if(ve<w){const ms=Math.round((1-ve/w)*6.5/I);Mt[J*3+1]=Math.max(0,Mt[J*3+1]-ms);const ye=Math.max(0,1-ve/(w*.55));ct[J*3]=Math.min(255,Math.round(ct[J*3]*.25+ye*185)),ct[J*3+1]=Math.min(255,Math.round(ct[J*3+1]*.22+ye*65)),ct[J*3+2]=Math.round(ct[J*3+2]*.2),qt=!0}}qt&&(rt.needsUpdate=!0,et.needsUpdate=!0,u++)}};h(S.static1x,1),h(S.static2x,2),h(S.static4x,4),Ui=performance.now()-e,he.triggerExplosion(new U(y.x,y.y+5,y.z)),Ct.invalidateCache(),console.log(`[crater] Carved ${u} chunks in ${Ui.toFixed(2)} ms`)}const Gi=v?125:L.kh*Math.sqrt(2/3)/.3,Ri=v?285:520,Ds=()=>v?430:520*Math.max(2,K),ka=()=>v?680:760*Math.max(2,K),Ma=v?950:2100,pt=new Oe(-100,100,100,-100,10,6400);let O=!v&&s&&_!=="tri2d"&&_!=="3d"&&_!=="2d"?"gpu":_==="3d"?"3d":_==="2d"&&T?"2d":"tri2d";const H={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:.785398,pitch:.46};let oe=H.orthoH,Ke=H.camX,je=H.camZ,Ht=1.4,Pe=0,gt=!1;function Ws(){if(!s)return;const e=s.tier;H.camX=e.wx*.5,H.camY=e.wy>=256?82:48,H.camZ=e.wz*.5,H.orthoH=e.wx*.48,oe=H.orthoH,Ke=H.camX,je=H.camZ,Ht=1.1,gt=!0}let Vt=!0,Fe=!1,Zt=!v,ot=v?At.length:100,Kt=8,kt="auto",mt=v?0:2,bt=v?"wide":"hero",Te=!0;const ne=Math.atan(1/Math.SQRT2),Ca=.16,Sa=1.44;let nt=0,wt=0,zt=ne,jt=!1,$t=!1,Os=0,Ii=0,Ei=ne,Qe=0,me=1,Hs=.34;const Je=v?Ri:Gi,Ae=new U(Z.x,$.y+60,Z.z),ti=v?Ae:Yt;let st=Je,Pt=Je;const ht=ti.clone(),Ft=ti.clone();let Qt=!1,Nt=1,Vs=.44,Li=Je,ei=Je;const $s=ti.clone(),ii=ti.clone();let It=12,_e=8,Jt="",xe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},le=!1,at=0;const si=new xi(.24,.34,.56);function Pa(){const e=window.innerWidth/Math.max(1,window.innerHeight),r=1/Math.max(1.2,e),x=Math.min(410,640*r),y=x*.74,w=Math.min(820,1260*r),u=w*.78;return{b1Lo:y,b1Hi:x,b2Lo:u,b2Hi:w}}function ge(){return kt==="1x"?1:kt==="2x"?2:kt==="4x"?4:at<.5?1:at<1.5?2:4}function Ns(e,r){qe.visible=e===1,Me.visible=e===2,Ce.visible=e===4;const x=e===4?Si:e===2?Ci:ke,y=e===4?dt.orthoMat4x:e===2?dt.orthoMat2x:dt.orthoMat1x,w=K>1?ot:Math.min(ot,100);for(let u=0;u<w;u++){const h=At[u],C=e===4?S.knights4x[h.arch]:e===2?S.knights2x[h.arch]:S.knights1x[h.arch],I=Math.floor(((r/1.6+h.phase)%1+1)%1*C.length)%C.length,G=C[I];h.main.geometry=G,h.main.material=x,h.key.geometry=G,h.key.material=y,h.nearFire&&(h.pl.geometry=G);const V=e>1?Math.round(h.spot[0]/e)*e:h.spot[0],Y=e>1?Math.round(h.spot[1]/e)*e:h.spot[1],it=e>1?Math.round(h.spot[2]/e)*e:h.spot[2];(h.main.position.x!==V||h.main.position.y!==Y||h.main.position.z!==it)&&(h.main.position.set(V,Y,it),h.main.updateMatrix(),h.key.position.set(V,Y,it),h.key.updateMatrix(),h.pl.position.set(V,Y,it),h.pl.updateMatrix())}for(const u of fe){const h=S.sculpted[u.archIdx],C=e===4?h.g4x:e===2?h.g2x:h.g1x;u.main.geometry=C,u.main.material=x,u.key.geometry=C,u.key.material=y,u.pl.visible&&(u.pl.geometry=C);const I=u.hover?Math.round(Math.sin(r*2.2)*2)*e:0,G=e>1?Math.round(u.spot[0]/e)*e:u.spot[0],V=(e>1?Math.round(u.spot[1]/e)*e:u.spot[1])+I,Y=e>1?Math.round(u.spot[2]/e)*e:u.spot[2];(u.main.position.x!==G||u.main.position.y!==V||u.main.position.z!==Y)&&(u.main.position.set(G,V,Y),u.main.updateMatrix(),u.key.position.set(G,V,Y),u.key.updateMatrix(),u.pl.position.set(G,V,Y),u.pl.updateMatrix())}he.update(r,0,e),qs(e)}function qs(e){const r=Math.max(1,st/160),x=Math.max(.09,Math.min(1,Math.pow(r,-1.18))),y=Math.max(.12,Math.min(1,Math.pow(r,-1.05))),w=Math.max(.25,Math.min(1,Math.pow(r,-.55))),u=e>=4?1:Gt.baseSize.y;Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*e,Ut.baseSize.y*e,Ut.baseSize.z*e),Gt.mat.uniforms.uVoxSize.value.set(Gt.baseSize.x*e,u*e,Gt.baseSize.z*e),Rt.mat.uniforms.uVoxSize.value.set(Rt.baseSize.x*e,Rt.baseSize.y*e,Rt.baseSize.z*e),Ut.mat.uniforms.uAlphaScale.value=y,Gt.mat.uniforms.uAlphaScale.value=x,Rt.mat.uniforms.uAlphaScale.value=w;const h=(v?.35:1)*(e>=4?.55:e>=2?.78:1);Ut.geo.instanceCount=Math.round((mt===3?16e3:8e3)*h),Gt.geo.instanceCount=Math.round((mt===3?16e3:1e4)*h),Rt.geo.instanceCount=Math.round((mt===3?8e3:3500)*h)}function _t(){const e=O==="gpu"&&s!==null;k.style.display=e?"block":"none",P.domElement.style.display=e?"none":"block";const r=ge();qe.visible=r===1,Me.visible=r===2,Ce.visible=r===4;for(const w of As){const u=w.gx<K&&w.gz<K;w.q1.visible=u,w.q2.visible=u,w.q4.visible=u}$e.uLightCount.value=Kt,he.setVisible(Zt),Ct.quadMat.uniforms.uGridLine.value=Fe?.55:0;const x=K>1?ot:Math.min(ot,Math.min(100,At.length));for(let w=0;w<At.length;w++){const u=w<x,h=At[w];h.main.visible=u,h.key.visible=u,h.pl.visible=u&&h.nearFire;const C=r>1?Math.round(h.spot[0]/r)*r:h.spot[0],I=r>1?Math.round(h.spot[1]/r)*r:h.spot[1],G=r>1?Math.round(h.spot[2]/r)*r:h.spot[2];(h.main.position.x!==C||h.main.position.y!==I||h.main.position.z!==G)&&(h.main.position.set(C,I,G),h.main.updateMatrix(),h.key.position.set(C,I,G),h.key.updateMatrix(),h.pl.position.set(C,I,G),h.pl.updateMatrix()),w<Se.length&&(Se[w].mesh.visible=w<Math.min(ot,100))}for(const w of fe){const u=r>1?Math.round(w.spot[0]/r)*r:w.spot[0],h=r>1?Math.round(w.spot[1]/r)*r:w.spot[1],C=r>1?Math.round(w.spot[2]/r)*r:w.spot[2];!w.hover&&(w.main.position.x!==u||w.main.position.y!==h||w.main.position.z!==C)&&(w.main.position.set(u,h,C),w.main.updateMatrix(),w.key.position.set(u,h,C),w.key.updateMatrix(),w.pl.position.set(u,h,C),w.pl.updateMatrix())}Ut.mesh.visible=mt===1||mt===3,Gt.mesh.visible=mt===2||mt===3,Rt.mesh.visible=mt>0;const y=v?.35:1;if(Ut.geo.instanceCount=Math.round((mt===3?16e3:8e3)*y),Gt.geo.instanceCount=Math.round((mt===3?16e3:1e4)*y),Rt.geo.instanceCount=Math.round((mt===3?8e3:3500)*y),pe&&Ot){const w=st>230||bt!=="hero";pe.visible=!w,Ot.visible=w}}function Fa(){const e=window.innerWidth,r=window.innerHeight,x=e/Math.max(1,r),y=st*.5,w=y*x;pt.left=-w,pt.right=w,pt.top=y,pt.bottom=-y,pt.updateProjectionMatrix();const u=Math.cos(zt),h=Math.sin(zt),C=Math.PI*.25-wt,I=new U(Math.cos(C)*u,h,Math.sin(C)*u);pt.position.copy(ht).addScaledVector(I,Ma),pt.up.set(0,1,0),pt.lookAt(ht),pt.updateMatrixWorld(!0),Is.value.set(e,r);const G=ht.x-ht.z,V=-ht.x+2*ht.y-ht.z;Gs.value.set(-G*17.320508,-V*10);const Y=r*Math.sqrt(2/3)/(st*20);Rs.value=Y}function Ta(e){const r=O==="2d"?1:ge(),x=r===4?Si:r===2?Ci:ke,y=r===4?dt.orthoMat4x:r===2?dt.orthoMat2x:dt.orthoMat1x,w=K>1?ot:Math.min(ot,At.length);for(let u=0;u<w;u++){const h=At[u],C=r===4?S.knights4x[h.arch]:r===2?S.knights2x[h.arch]:S.knights1x[h.arch],I=Math.floor(((e/1.6+h.phase)%1+1)%1*C.length)%C.length,G=C[I];if(h.main.geometry=G,h.main.material=x,h.key.geometry=G,h.key.material=y,h.nearFire&&(h.pl.geometry=G),T&&u<Se.length){const V=Se[u];V.mesh.geometry=T.knights[V.arch][I]}}for(const u of fe){const h=S.sculpted[u.archIdx],C=r===4?h.g4x:r===2?h.g2x:h.g1x;if(u.main.geometry=C,u.main.material=x,u.key.geometry=C,u.key.material=y,u.pl.visible&&(u.pl.geometry=C),u.hover){const I=Math.round(Math.sin(e*2.2)*2)*r,G=r>1?Math.round(u.spot[0]/r)*r:u.spot[0],V=(r>1?Math.round(u.spot[1]/r)*r:u.spot[1])+I,Y=r>1?Math.round(u.spot[2]/r)*r:u.spot[2];u.main.position.y!==V&&(u.main.position.set(G,V,Y),u.main.updateMatrix(),u.key.position.set(G,V,Y),u.key.updateMatrix(),u.pl.position.set(G,V,Y),u.pl.updateMatrix())}}}function Di(e,r,x,y=!0){const w=O==="2d"?1:ge();x||(Ta(e),Ts(e),he.update(e,r,w),Ut.mat.uniforms.uTime.value=e,Gt.mat.uniforms.uTime.value=e,Rt.mat.uniforms.uTime.value=e),qs(w),Fa(),x||dt.updateDynamic(P,Ne,ki,Fs()[0],w);const u=window.innerWidth,h=window.innerHeight,C=u/Math.max(1,h);if(O==="tri2d"&&!x){const I=kt==="auto"&&at>.005&&at<.995,G=kt==="auto"&&at>1.005&&at<1.995;if(I||G){const V=I?1:2,Y=I?2:4,it=I?at:at-1;xe=Ct.renderBlended(P,pt,ht,st,C,nt,ue,Wt,si,V,Y,it,j=>Ns(j,e),u,h),Ns(w,e)}else{const V=Ct.configureForCamera(pt,ht,st,C,nt,w)+`|L${Kt}|D${Ze}|W${K}`;xe=Ct.render(P,q,ue,Wt,si,V,Vt&&y,u,h)}}else O==="2d"&&!x?(P.setRenderTarget(null),P.setScissorTest(!1),P.setViewport(0,0,u,h),P.setClearColor(si,1),P.clear(!0,!0,!1),P.render(Ye,za)):(P.setRenderTarget(null),P.setScissorTest(!1),P.setViewport(0,0,u,h),P.setClearColor(si,1),P.clear(!0,!0,!1),P.render(ue,pt),P.render(Wt,pt))}let Ue=!1;async function Wi(){if(Ue)return;if(Ue=!0,O==="gpu"&&s){o.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Jt=await s.runCeilingBench(u=>{Jt=u,o.textContent=`Running WebGPU Compute Ceiling Bench…
${u}`})}finally{Ue=!1}return}const e={renderMode:O,useTriCache:Vt,showProps:Zt,nKnights:ot,nLights:Kt,lodMode:kt,worldGrid:K,weatherIdx:mt,viewPreset:bt,camSize:st,yaw:wt,pitch:zt,angleIdx:nt,lodPos:at,tgt:ht.clone()},r=v?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],y=[v?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],w=new Uint8Array(4);for(const u of r){O=u.mode,Vt=u.cache,K=u.grid,Zt=!v,ot=u.knights,Kt=u.lights,kt=u.lod,at=u.lod==="4x"?2:u.lod==="2x"?1:0,mt=u.weather,bt=u.view,nt=0,wt=0,zt=ne,st=u.view==="mega"?Ds():u.view==="wide"?Ri:Gi,ht.copy(u.view==="mega"?K>1?zi(K):Ae:u.view==="wide"?v?Ae:Z:Yt),Ct.invalidateCache(),_t();for(let V=0;V<10;V++)Di(It+V*.016,.016,!1),q.readPixels(0,0,1,1,q.RGBA,q.UNSIGNED_BYTE,w),await new Promise(Y=>requestAnimationFrame(Y));const h=[];for(let V=0;V<30;V++){const Y=performance.now();Di(It+V*.016,.016,!1),q.readPixels(0,0,1,1,q.RGBA,q.UNSIGNED_BYTE,w),h.push(performance.now()-Y),await new Promise(it=>requestAnimationFrame(it))}h.sort((V,Y)=>V-Y);const C=h[Math.floor(h.length/2)],I=h[Math.floor(h.length*.95)],G=`${u.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${I.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;y.push(G),console.log("[web-bench]",G),Jt=y.join(`
`),o.textContent=`Running benchmark (${y.length-1}/${r.length})...
${Jt}`}O=e.renderMode,Vt=e.useTriCache,K=e.worldGrid,Zt=e.showProps,ot=e.nKnights,Kt=e.nLights,kt=e.lodMode,at=e.lodPos,mt=e.weatherIdx,bt=e.viewPreset,st=e.camSize,Pt=e.camSize,nt=e.angleIdx,wt=e.yaw,zt=e.pitch,ht.copy(e.tgt),Ft.copy(e.tgt),Ct.invalidateCache(),_t(),N(),Ue=!1}const ai=document.getElementById("btn-mode"),Oi=document.getElementById("btn-gpu-tier-top"),Hi=document.getElementById("btn-gpu-fx-top"),Vi=document.getElementById("btn-gpu-tod-top"),ri=document.getElementById("btn-gpu-tactics-top"),Xs=document.getElementById("btn-gpu-bench-top"),$i=document.getElementById("btn-gpu-tier"),Ni=document.getElementById("btn-gpu-fx"),qi=document.getElementById("btn-gpu-tod"),Xi=document.getElementById("btn-gpu-weather"),Yi=document.getElementById("btn-gpu-map"),oi=document.getElementById("btn-gpu-tactics"),Zi=document.getElementById("btn-gpu-elem"),Ki=document.getElementById("btn-gpu-turn"),ji=document.getElementById("btn-gpu-clear-craters"),ni=document.getElementById("btn-world"),Qi=document.getElementById("btn-turn"),Ge=document.getElementById("btn-cache"),Re=document.getElementById("btn-grid"),Ie=document.getElementById("btn-props"),Ji=document.getElementById("btn-crater-quick"),ts=document.getElementById("btn-view-quick"),li=document.getElementById("btn-drawer"),es=document.getElementById("btn-knights"),ci=document.getElementById("btn-lights"),ui=document.getElementById("btn-weather"),is=document.getElementById("btn-bench"),Aa=document.getElementById("btn-rot-l"),Ua=document.getElementById("btn-rot-r"),Ga=document.getElementById("btn-zoom-in"),Ra=document.getElementById("btn-zoom-out");function ss(e){i.classList.toggle("collapsed",!e),li.textContent=e?"Controls ▴":"Controls ▾",li.classList.toggle("active",e)}function be(e,r){p.classList.toggle("visible",e),m.classList.toggle("visible",e),M.classList.toggle("visible",e),r&&(m.textContent=r)}function as(){const e=O==="gpu"?H.yaw-Math.PI*.25:wt,r=O==="gpu"?H.pitch:zt,x=e*180/Math.PI;b.style.transform=`rotate(${-x.toFixed(1)}deg)`;const y=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let u=0;u<4;u++)B[u].classList.toggle("nearest",u===y);const w=Math.round(r*180/Math.PI);M.textContent=`${w}°`}function N(){const e=O==="gpu"&&s!==null;l.textContent=v?"Scene: Courtyard":"Scene: Mega-Map";const r=e?"⚡ GPU-COMPUTE":O==="tri2d"?"TRI-2D":O==="3d"?"3D":"2D-INST";if(d.textContent=r,d.classList.toggle("gpu-accent",e),ai.textContent=`Mode: ${r}`,ai.classList.toggle("active",O==="tri2d"||e),ai.classList.toggle("gpu-accent",e),Oi.style.display=e?"inline-block":"none",Hi.style.display=e?"inline-block":"none",Vi.style.display=e?"inline-block":"none",ri.style.display=e?"inline-block":"none",Xs.style.display=e?"inline-block":"none",$i.style.display=e?"inline-block":"none",Ni.style.display=e?"inline-block":"none",qi.style.display=e?"inline-block":"none",Xi.style.display=e?"inline-block":"none",Yi.style.display=e?"inline-block":"none",oi.style.display=e?"inline-block":"none",Zi.style.display=e?"inline-block":"none",Ki.style.display=e?"inline-block":"none",ji.style.display=e?"inline-block":"none",e&&s){const u=s.tier,h=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(u.wx*u.wy*u.wz*.2/1e6)}M`;Oi.textContent=`${u.wx}×${u.wy}×${u.wz} (${h} Vox)`,$i.textContent=`Volume: ${u.label}`,Hi.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,Ni.textContent=`FX: ${s.fxPreset.label}`,Vi.textContent=`Time: ${s.todLabel}`,qi.textContent=`Time: ${s.todLabel}`,Xi.textContent=`Weather: ${s.weatherLabel}`,Yi.textContent=`Map: ${s.mapLabel}`,ri.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,ri.classList.toggle("active",s.isTacticalOn),oi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,oi.classList.toggle("active",s.isTacticalOn),Zi.textContent=`Element: ${s.elementPreset.label}`;const C=s.getBloodHud();Ki.textContent=C?`End Turn (R${C.round})`:"End Turn",ji.textContent=`Clear Craters (${s.lastStats.craterCount})`,Ji.textContent="Blast Crater!",is.textContent="Run GPU Ceiling Bench"}else Ji.textContent="Crater!",is.textContent="Run A/B Bench";const x=(2.704*K*K).toFixed(1);ni.style.display=v||e?"none":"inline-block",ni.textContent=`World: ${K}x${K} (${x}M)`,ni.classList.toggle("active",K>1),Qi.style.display=e?"none":"inline-block",Qi.textContent=`Turn 90° (${F[nt]} ${nt*90}°)`,Ge.style.display=e?"none":"inline-block",Ge.textContent=`Cache: ${Vt?"ON":"OFF"}`,Ge.classList.toggle("active",Vt),Re.style.display=e?"none":"inline-block",Re.textContent=`Grid: ${Fe?"ON":"OFF"}`,Re.classList.toggle("active",Fe),Ie.style.display=e?"none":"inline-block",Ie.textContent=`Props: ${Zt?"ON":"OFF"}`,Ie.classList.toggle("active",Zt);const y=v?At.length+fe.length:K>1?ot:Math.min(ot,100);es.textContent=v?`Chars: ${y}`:`Knights: ${y}`,es.style.display=v||e?"none":"inline-block",ci.style.display=e?"none":"inline-block",ci.textContent=`Lights: ${Kt}`,ui.style.display=e?"none":"inline-block",ui.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][mt]}`;const w=e?bt==="mega"?"Full Vista":bt==="wide"?"Citadel":"Close-Up":v?bt==="mega"?"Overview":bt==="wide"?"Arena":"Close-Up":bt==="mega"?"Mega":bt==="wide"?"Wide":"Hero";ts.textContent=`View: ${w}`,ts.classList.toggle("active",bt!==(v?"wide":"hero"))}function di(e,r=.46){if(bt=e,O==="gpu"&&s){const x=s.tier;H.camX=x.wx*.5,H.camZ=x.wz*.5,oe=e==="hero"?x.wx*.24:e==="wide"?x.wx*.48:x.wx*.92,N();return}Li=st,ei=e==="mega"?Ds():e==="wide"?Ri:Gi,Pt=ei,$s.copy(ht),ii.copy(e==="mega"?K>1?zi(K):Ae:e==="wide"?v?Ae:Z:Yt),Ft.copy(ii),Nt=0,Vs=r,Qt=!0,N()}function Ys(){const e=["hero","wide","mega"],r=e[(e.indexOf(bt)+1)%e.length];di(r,.48)}function te(e,r=.36){nt=(e%4+4)%4,Qe=nt*(Math.PI*.5),Os=wt,Ii=zr(Qe,wt),Ei=zt,Math.abs(Ii)<.002&&Math.abs(zt-ne)<.002?(wt=Qe,zt=ne,jt=!1,$t=!1,me=1,be(!1),Ct.invalidateCache()):(jt=!0,$t=!0,me=0,Hs=r,be(!0,`Aligning to ${F[nt]} (${nt*90}°) isometric…`)),N()}function rs(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),T&&e.push("2d"),O=e[(e.indexOf(O)+1)%e.length],O==="tri2d"){const r=(Math.round(wt/(Math.PI*.5))%4+4)%4;te(r,.34)}else jt=!1,$t=!1,be(!1);_t(),N()}function we(e){if(O==="gpu"&&s){const r=s.tier.wx*1.15;oe=Math.max(48,Math.min(r,oe*e)),bt=oe>s.tier.wx*.68?"mega":oe>s.tier.wx*.34?"wide":"hero",N();return}Qt=!1,Pt=Math.max(60,Math.min(ka(),Pt*e)),bt=v?Pt>340?"mega":Pt>180?"wide":"hero":Pt>740?"mega":Pt>320?"wide":"hero",N()}function Zs(e){const r=K>1?yi(K):X;e.x=Math.max($.x-60,Math.min(r.x+60,e.x)),e.z=Math.max($.z-60,Math.min(r.z+60,e.z))}function os(){s&&(s.cycleTier(),Ws(),N())}function ns(){s&&(s.cycleFxPreset(),Ht=0,N())}function Ks(e,r,x=22){s&&(s.addCrater(e,r,x*(s.tier.wx/512),It),Ke=e,je=r,Ht=0,gt=!0,s.fxPreset.id==="static"&&s.setFxPreset("shockwave"),N())}function ls(){s&&(s.clearCraters(),gt=!0,N())}function cs(){if(O==="gpu"&&s){Ks(H.camX,H.camZ,24);return}Ba()}l.onclick=()=>{const e=v?"mega":"courtyard";window.location.search=`?scene=${e}`},d.onclick=rs,ai.onclick=rs,Oi.onclick=os,$i.onclick=os,Hi.onclick=ns,Ni.onclick=ns;const us=()=>{s&&(s.cycleTod(),N())},js=()=>{s&&(s.cycleWeather(),gt=!0,N())},Qs=()=>{s&&(s.cycleMap(),gt=!0,N())},ds=()=>{s&&(s.toggleTactics(),N())},Js=()=>{s&&(s.cycleElement(),N())},ta=()=>{s&&(s.nextTurn(It),gt=!0,N())},Ia=()=>{s&&s.undo()&&(gt=!0,N())};Vi.onclick=us,qi.onclick=us,Xi.onclick=js,Yi.onclick=Qs,ri.onclick=ds,oi.onclick=ds,Zi.onclick=Js,Ki.onclick=ta,ji.onclick=ls,Xs.onclick=()=>{ss(!0),Wi()},ni.onclick=()=>{K=K%He+1,Ct.invalidateCache(),_t(),N()},li.onclick=()=>ss(i.classList.contains("collapsed")),Qi.onclick=()=>te(nt+1,.36),Aa.onclick=()=>{O==="gpu"?H.yaw-=Math.PI*.25:te(nt-1,.36)},Ua.onclick=()=>{O==="gpu"?H.yaw+=Math.PI*.25:te(nt+1,.36)},f.onclick=()=>{O==="gpu"?H.yaw+=Math.PI*.25:te(nt+1,.36)},Ga.onclick=()=>we(.76),Ra.onclick=()=>we(1.3),Ge.onclick=()=>{Vt=!Vt,Ct.invalidateCache(),N()},Re.onclick=()=>{Fe=!Fe,_t(),N()},Ie.onclick=()=>{Zt=!Zt,_t(),N()},Ji.onclick=cs,ts.onclick=Ys,es.onclick=()=>{const e=[3,100,200,500,1e3];ot=e[(e.indexOf(ot)+1)%e.length],ot>200&&K<3&&(K=4),_t(),N()},ci.onclick=()=>{const e=[1,4,8];Kt=e[(e.indexOf(Kt)+1)%e.length],_t(),N()},ui.onclick=()=>{mt=(mt+1)%4,_t(),N()},is.onclick=()=>{ss(!0),Wi()};const ft=new Set;window.addEventListener("blur",()=>ft.clear()),window.addEventListener("keyup",e=>ft.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const r=e.key.toLowerCase();ft.add(r),!e.repeat&&(r==="m"?rs():r==="h"?li.click():r==="t"&&O==="gpu"?os():r==="q"?O==="gpu"?H.yaw-=Math.PI*.25:te(nt-1,.36):r==="e"?O==="gpu"?H.yaw+=Math.PI*.25:te(nt+1,.36):r==="c"?O==="gpu"&&s?ls():Ge.click():r==="b"?O==="gpu"&&s?Qs():Re.click():r==="n"&&O==="gpu"&&s?us():r==="k"&&O==="gpu"&&s?Js():r==="enter"&&O==="gpu"&&s?ta():r==="u"&&O==="gpu"&&s?Ia():r==="tab"&&O==="gpu"&&s?(e.preventDefault(),ds()):r==="p"?Ie.click():r==="x"?cs():r==="1"?(ot=3,_t(),N()):r==="2"?(ot=100,_t(),N()):r==="3"?(ot=500,_t(),N()):r==="4"?(ot=1e3,K<3&&(K=4),_t(),N()):r==="l"?ci.click():r==="v"?O==="gpu"&&s?js():ui.click():r===" "?(e.preventDefault(),Te=!Te):r==="r"?di("hero",.44):r==="f"?O==="gpu"?ns():di("wide",.44):r==="g"?di("mega",.48):r==="+"||r==="="?we(.8):(r==="-"||r==="_")&&we(1.25))});const Tt=new Map;let fi=0,hi=!1;const ea=e=>{e.addEventListener("contextmenu",x=>x.preventDefault()),e.addEventListener("dblclick",()=>{O==="gpu"?cs():Ys()}),e.addEventListener("pointerdown",x=>{Tt.set(x.pointerId,{x:x.clientX,y:x.clientY,startX:x.clientX,startY:x.clientY,btn:x.button}),e.setPointerCapture(x.pointerId),e.classList.add("dragging"),Tt.size>=2&&(hi=!0),$t&&($t=!1,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),e.addEventListener("pointerleave",()=>{O==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",x=>{if(O==="gpu"&&s&&e===k){const h=x.clientX/Math.max(1,window.innerWidth)*2-1,C=1-x.clientY/Math.max(1,window.innerHeight)*2,[I,G]=s.screenToGround(H,h,C,34);s.setCursor(I,G,!0)}const y=Tt.get(x.pointerId);if(!y)return;const w=x.clientX-y.x,u=x.clientY-y.y;if(y.x=x.clientX,y.y=x.clientY,Tt.size===1&&!hi){const h=Math.hypot(x.clientX-y.startX,x.clientY-y.startY),C=y.btn===2||x.shiftKey||O==="2d";if(O==="gpu"&&s){if(C){const I=-Math.sin(H.yaw),G=Math.cos(H.yaw),V=Math.cos(H.yaw),Y=Math.sin(H.yaw),it=H.orthoH*.0014;H.camX=Math.max(0,Math.min(s.tier.wx,H.camX-w*I*it+u*V*it)),H.camZ=Math.max(0,Math.min(s.tier.wz,H.camZ-w*G*it+u*Y*it))}else H.yaw=(H.yaw+w*.0065+Math.PI*2)%(Math.PI*2),H.pitch=Math.max(.18,Math.min(1.42,H.pitch+u*.0055));return}if(C){Qt=!1;const I=new U(pt.matrixWorld.elements[0],0,pt.matrixWorld.elements[2]).normalize(),G=new U(-I.z,0,I.x),V=st*.0014;Ft.addScaledVector(I,-w*V),Ft.addScaledVector(G,u*V),Zs(Ft)}else O==="tri2d"&&h>4&&!jt&&(jt=!0,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),wt=(wt-w*.0065+Math.PI*2)%(Math.PI*2),zt=Math.max(Ca,Math.min(Sa,zt+u*.0055))}else if(Tt.size===2){Qt=!1;const h=Array.from(Tt.values()),C=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);fi>0&&we(fi/Math.max(10,C)),fi=C}});const r=x=>{const y=Tt.get(x.pointerId);if(x.type==="pointerup"&&y&&O==="gpu"&&s&&e===k&&y.btn===0&&!hi&&Tt.size===1&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,u=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=s.screenToGround(H,w,u,34);s.isTacticalOn&&x.shiftKey?s.commandMoveToWorld(h,C):Ks(h,C,22)}else if(x.type==="pointerup"&&y&&O==="gpu"&&s&&e===k&&y.btn===2&&s.isTacticalOn&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,u=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=s.screenToGround(H,w,u,34);s.commandMoveToWorld(h,C)}if(Tt.delete(x.pointerId),Tt.size<2&&(fi=0),Tt.size===0&&(e.classList.remove("dragging"),hi=!1,jt&&O==="tri2d")){const w=(Math.round(wt/(Math.PI*.5))%4+4)%4;te(w,.36)}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",x=>{x.preventDefault();const y=Math.exp(Math.max(-120,Math.min(120,x.deltaY))*.0012);we(y)},{passive:!1})};ea(P.domElement),ea(k),window.addEventListener("resize",()=>{P.setSize(window.innerWidth,window.innerHeight),Ct.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>O,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:(O=e,_t(),N(),!0),setTier:e=>{if(!s)return!1;const r=s.setTierById(e);return r&&(Ws(),N()),r},setFx:e=>{s&&(s.setFxPreset(e),Ht=1.2,gt=!0,N())},addCrater:(e,r,x)=>{if(!s)return;const y=e??H.camX,w=r??H.camZ;s.addCrater(y,w,x??22*(s.tier.wx/512),It),Ke=y,je=w,Ht=0,gt=!0,N()},clearCraters:()=>{ls()},setTod:e=>{s&&(s.setTod(e),N())},setWeather:e=>{s&&(s.setWeather(e),gt=!0,N())},setMap:e=>{s&&(s.setMap(e),gt=!0,N())},setTactics:e=>{s&&(s.setTactics(e),N())},setElement:e=>{s&&(s.setElementCode(e),N())},nextTurn:()=>{if(!s)return 0;const e=s.nextTurn(It);return gt=!0,N(),e},undo:()=>{if(!s)return!1;const e=s.undo();return e&&(gt=!0,N()),e},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,moveUnit:(e,r)=>s?s.commandMoveToWorld(e,r):!1,setWorldGrid:e=>{K=Math.max(1,Math.min(He,e)),_t(),N()},runBench:()=>Wi()},_t(),N(),as(),E.style.display="none",t.style.display="flex",a.style.display="flex";let ia=performance.now();function sa(e){if(requestAnimationFrame(sa),Ue)return;const r=Math.min(.1,(e-ia)/1e3);if(ia=e,_e=_e*.9+r*1e3*.1,O==="gpu"&&s){const j=(ft.has("d")||ft.has("arrowright")?1:0)-(ft.has("a")||ft.has("arrowleft")?1:0),rt=(ft.has("s")||ft.has("arrowdown")?1:0)-(ft.has("w")||ft.has("arrowup")?1:0),et=s.tier;if(j!==0||rt!==0){const ye=-Math.sin(H.yaw),Ea=Math.cos(H.yaw),La=Math.cos(H.yaw),Da=Math.sin(H.yaw),aa=H.orthoH*.85*r;H.camX=Math.max(0,Math.min(et.wx,H.camX+(j*ye-rt*La)*aa)),H.camZ=Math.max(0,Math.min(et.wz,H.camZ+(j*Ea-rt*Da)*aa))}if(H.orthoH+=(oe-H.orthoH)*(1-Math.exp(-14*r)),Te){It+=r,Ht+=r;const ye=4.2*(et.wx/512);Ht>ye&&(Ht=0)}const Mt=15+Ht*78,ct=Pe===0||gt||Te&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF"||s.lastStats.craterCount>0||s.hasActiveFluid);gt=!1;const qt=Pe===0||Pe%30===0;s.renderFrame(H,It,r,Ke,je,Mt,1,ct,qt),Pe++,as();const J=Math.round(1e3/Math.max(.1,_e));n.textContent=`${J} FPS`;const vt=s.lastStats,St=s.getResolution(),fs=vt.solidVoxels>0?`${(vt.solidVoxels/1e6).toFixed(2)}M`:`${(vt.totalCells*.2/1e6).toFixed(1)}M`,hs=vt.stampedVoxels>0?`${(vt.stampedVoxels/1e6).toFixed(2)}M`:"—",ps=vt.fxVoxels>0?`${(vt.fxVoxels/1e3).toFixed(0)}k`:"—";Pe%30===1&&N();const tt=s.getBloodHud(),ve=tt?(tt.collapsedMask&1)+(tt.collapsedMask>>1&1)+(tt.collapsedMask>>2&1)+(tt.collapsedMask>>3&1)+(tt.collapsedMask>>4&1)+(tt.collapsedMask>>5&1)+(tt.collapsedMask>>6&1)+(tt.collapsedMask>>7&1)+(tt.collapsedMask>>8&1)+(tt.collapsedMask>>9&1)+(tt.collapsedMask>>10&1)+(tt.collapsedMask>>11&1):0,ms=tt?`🩸 BLOOD WASM ENGINE: R${tt.round}  |  TimeGauge: ${tt.playerGauge}/${tt.playerMax}  |  Vanguard: ${tt.aliveHeroes}v${tt.aliveEnemies}  |  Elem: ${s.elementPreset.label}`+(s.previewDamage>0?`  |  Hover Dmg: ${s.previewDamage}`:"")+(tt.lastChainTiles>0?`  |  ⚡Chained ${tt.lastChainTiles} tiles`:"")+(tt.lastBridgesForged>0?`  |  🌉Forged ${tt.lastBridgesForged} Bridges`:"")+(ve>0?`  |  🏚️Collapsed ${ve}`:"")+(tt.lastAiActions>0?`  |  ⚔️AI: ${tt.lastAiActions}`:"")+(tt.undoDepth>0?`  |  ↩Undo: ${tt.undoDepth}`:"")+`
`:"";o.textContent=`⚡ WEBGPU 6-PASS HDR + 65K DEBRIS + FULL BLOOD WASM  |  ${J} FPS (${_e.toFixed(1)} ms)  |  ${St.w}×${St.h}
`+ms+`Volume: ${et.wx}×${et.wy}×${et.wz} (${(vt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${fs} vox  |  Knights+Str: ${hs} vox  |  FX: ${ps}
VRAM: ${vt.vramMiB} MiB (${vt.activeBricks.toLocaleString()}/${vt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Weather: ${s.weatherLabel}
Click: Elemental Blast  |  [K] Element  |  [Enter] End Turn (AI)  |  [U] Undo  |  [Tab] Tactics  |  [N] Time  |  [B] Map  |  [F] FX  |  [T] Tier`+(Jt?`
${Jt}`:"");return}const x=(ft.has("d")||ft.has("arrowright")?1:0)-(ft.has("a")||ft.has("arrowleft")?1:0),y=(ft.has("s")||ft.has("arrowdown")?1:0)-(ft.has("w")||ft.has("arrowup")?1:0);if(x!==0||y!==0){Qt=!1;const j=new U(pt.matrixWorld.elements[0],0,pt.matrixWorld.elements[2]).normalize(),rt=new U(-j.z,0,j.x),et=st*.85*r;Ft.addScaledVector(j,x*et),Ft.addScaledVector(rt,y*et),Zs(Ft)}const w=ge();if(Qt){Nt=Math.min(1,Nt+r/Math.max(.05,Vs));const j=Nt<.5?4*Nt*Nt*Nt:1-Math.pow(-2*Nt+2,3)/2;st=Li+(ei-Li)*j,ht.lerpVectors($s,ii,j),Nt>=1&&(st=ei,ht.copy(ii),Qt=!1),le=Qt}else{const j=1-Math.exp(-15*r),rt=Math.abs(Pt-st),et=ht.distanceTo(Ft);rt>.12||et>.06?(st+=(Pt-st)*j,ht.lerp(Ft,j),le=!0):(st=Pt,ht.copy(Ft),le=!1)}if(kt==="1x")at=0;else if(kt==="2x")at=1;else if(kt==="4x")at=2;else{const{b1Lo:j,b1Hi:rt,b2Lo:et,b2Hi:Mt}=Pa();let ct=0;if(st<=j)ct=0;else if(st<rt){const St=(st-j)/Math.max(1,rt-j);ct=St*St*(3-2*St)}else if(st<=et)ct=1;else if(st<Mt){const St=(st-et)/Math.max(1,Mt-et);ct=1+St*St*(3-2*St)}else ct=2;const qt=ct<.5?0:ct<1.5?1:2,J=le?ct:qt,vt=le?18:10;at+=(J-at)*(1-Math.exp(-vt*r)),Math.abs(at-J)<.008&&(at=J)}if(ge()!==w&&_t(),$t){me=Math.min(1,me+r/Math.max(.05,Hs));const j=1-Math.pow(1-me,3);wt=(Os+Ii*j+Math.PI*2)%(Math.PI*2),zt=Ei+(ne-Ei)*j,me>=1&&(wt=Qe,zt=ne,$t=!1,jt=!1,be(!1),Ct.invalidateCache())}const u=O==="tri2d"&&(jt||$t);Te&&!u&&(It+=r),Di(It,u?0:r,u,!le),as();const h=P.info.render,C=Math.round(1e3/Math.max(.1,_e));n.textContent=`${C} FPS`;const I=ge();let G="";if(O==="tri2d")if(u){const j=Math.round(zt*180/Math.PI),rt=(Math.round(wt/(Math.PI*.5))%4+4)%4;G=$t?`3D SNAP-BACK -> ${F[nt]} (${nt*90}°, pitch ${j}°)`:`3D INSPECT (FROZEN) — nearest ${F[rt]}, pitch ${j}°, ${I}x`}else{const j=kt==="auto"&&at>.005&&at<.995,rt=kt==="auto"&&at>1.005&&at<1.995,et=j?`1x->2x BLEND ${Math.round(at*100)}%`:rt?`2x->4x BLEND ${Math.round((at-1)*100)}%`:Vt?le?"GLIDING (LIVE)":xe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${xe.staticBakeMs.toFixed(1)} ms`:"LIVE";G=`TRI-2D (${F[nt]} ${nt*90}°, ${I}x, TriBuf ${xe.texW}x${xe.texH}, ${et})`}else O==="3d"?G=`3D Greedy (${I}x)`:T&&Ot&&(G=`2D Hex Instanced (${Ot.visible?T.fullCount.toLocaleString():T.heroCount.toLocaleString()} static inst)`);const V=v?`${(L.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*K*K).toFixed(1)}M vox (${K}x${K})`,Y=v?`${At.length} anim + ${fe.length} sculpted`:`${K>1?ot:Math.min(ot,100)}`,it=Ze>0?`  |  Crater: ${Ui.toFixed(1)} ms`:"";o.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${_e.toFixed(1)} ms)  |  ${G}
World: ${V}  |  Chars: ${Y}  |  GPU: ${Q}
Draw calls: ${h.calls}  |  Tris: ${(h.triangles/1e6).toFixed(2)}M  |  Load: ${W.toFixed(0)} ms${it}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Jt?`
${Jt}`:"")}requestAnimationFrame(sa)}Br().catch(E=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${E}`),console.error(E)});
