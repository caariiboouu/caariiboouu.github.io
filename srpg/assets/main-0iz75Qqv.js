var er=Object.defineProperty;var ir=(V,t,e)=>t in V?er(V,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):V[t]=e;var n=(V,t,e)=>ir(V,typeof t!="symbol"?t+"":t,e);import{B as Fs,a as bt,b as Ca,V as U,S as Gs,I as As,c as Ge,C as ki,O as Ze,P as sr,d as ue,D as Pi,e as Pa,f as ar,G as de,g as rr,h as or,W as Sa,U as Ta,R as Fa,N as Si,i as Ga,j as ce,M as ut,E as ga,k as nr,l as _e,m as Wt,T as lr,n as cr,o as ur,p as ba,F as Rs,q as Ra,r as dr,s as fr,t as hr,L as pr,u as va,v as _r,w as mr,x as xr,y as gr,z as br}from"./shaders-O_fiRQwh.js";class Aa{constructor(t){n(this,"dv");n(this,"u8");n(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const e=this.u8.subarray(this.off,this.off+t);return this.off+=t,e}}function Ci(V,t){const e=V.u32(),a=[];let o=0;for(let l=0;l<e;l++){const c=V.i32(),f=V.i32(),m=V.i32(),x=V.u32();o+=x;const p=V.bytes(x*16),h=x*4,y=new Uint8Array(h*3),M=new Uint8Array(h),z=new Uint8Array(h*3),P=h>65535?new Uint32Array(x*6):new Uint16Array(x*6);let w=255,k=255,I=255,B=0,u=0,s=0;for(let A=0;A<x;A++){const O=A*16,q=A*4,W=q*3,K=p[O+12],it=p[O+13],X=p[O+14],S=p[O+15];for(let R=0;R<4;R++){const F=p[O+R*3],tt=p[O+R*3+1],pt=p[O+R*3+2];y[W+R*3]=F,y[W+R*3+1]=tt,y[W+R*3+2]=pt,F<w&&(w=F),tt<k&&(k=tt),pt<I&&(I=pt),F>B&&(B=F),tt>u&&(u=tt),pt>s&&(s=pt),M[q+R]=K,z[W+R*3]=it,z[W+R*3+1]=X,z[W+R*3+2]=S}const T=A*6;P[T]=q,P[T+1]=q+2,P[T+2]=q+1,P[T+3]=q,P[T+4]=q+3,P[T+5]=q+2}const G=new Fs;G.setAttribute("aPos",new bt(y,3,!1)),G.setAttribute("aFaceId",new bt(M,1,!1)),G.setAttribute("aColor",new bt(z,3,!0)),G.setIndex(new bt(P,1)),G.boundingBox=new Ca(new U(w*t,k*t,I*t),new U(B*t,u*t,s*t)),G.boundingSphere=new Gs,G.boundingBox.getBoundingSphere(G.boundingSphere),a.push({origin:[c,f,m],quads:x,geometry:G})}return{chunks:a,totalQuads:o}}function Fe(V,t){const{chunks:e}=Ci(V,t);if(e.length===0){const M=new Fs;return M.boundingSphere=new Gs(new U,1),M}if(e.length===1&&e[0].origin[0]===0&&e[0].origin[1]===0&&e[0].origin[2]===0)return e[0].geometry;let a=0,o=0;for(const M of e)a+=M.geometry.getAttribute("aPos").count,o+=M.geometry.getIndex().count;const l=new Float32Array(a*3),c=new Uint8Array(a),f=new Uint8Array(a*3),m=new Uint32Array(o);let x=0,p=0;const h=1/t;for(const M of e){const z=M.origin[0]*h,D=M.origin[1]*h,P=M.origin[2]*h,w=M.geometry.getAttribute("aPos").array,k=M.geometry.getAttribute("aFaceId").array,I=M.geometry.getAttribute("aColor").array,B=M.geometry.getIndex().array,u=k.length;for(let s=0;s<u;s++)l[(x+s)*3]=w[s*3]+z,l[(x+s)*3+1]=w[s*3+1]+D,l[(x+s)*3+2]=w[s*3+2]+P,c[x+s]=k[s],f[(x+s)*3]=I[s*3],f[(x+s)*3+1]=I[s*3+1],f[(x+s)*3+2]=I[s*3+2];for(let s=0;s<B.length;s++)m[p+s]=B[s]+x;x+=u,p+=B.length,M.geometry.dispose()}const y=new Fs;return y.setAttribute("aPos",new bt(l,3,!1)),y.setAttribute("aFaceId",new bt(c,1,!1)),y.setAttribute("aColor",new bt(f,3,!0)),y.setIndex(new bt(m,1)),y.boundingBox=new Ca(new U(-40,0,-40),new U(40,80,40)),y.boundingSphere=new Gs(new U(0,36,0),64),y}async function Ia(V){const t=await fetch(`${V}.gz`);if(t.ok){const a=await t.arrayBuffer(),o=new Uint8Array(a);if(o.length>=2&&o[0]===31&&o[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),c=new Response(a).body.pipeThrough(l);return await new Response(c).arrayBuffer()}return a}const e=await fetch(V);if(!e.ok)throw new Error(`Failed to fetch ${V}: ${e.status}`);return await e.arrayBuffer()}async function vr(V){const t=await Ia(V),e=new Aa(t),a=e.u32(),o=e.bytes(a),l=(4-a%4)%4;e.off+=l;const c=JSON.parse(new TextDecoder().decode(o)),f=Ci(e,1),m=Ci(e,2),x=!!c.has_4x,p=x?Ci(e,4):{chunks:m.chunks,totalQuads:m.totalQuads},h=e.u32(),y=[],M=[],z=[];for(let P=0;P<h;P++){const w=e.u32(),k=[],I=[],B=[];for(let u=0;u<w;u++){k.push(Fe(e,1));const s=Fe(e,2);I.push(s),B.push(x?Fe(e,4):s)}y.push(k),M.push(I),z.push(B)}const D=[];if(c.sculpted_chars&&c.sculpted_chars.length>0&&e.off<t.byteLength){const P=e.u32();for(let w=0;w<P;w++){const k=Fe(e,1),I=Fe(e,2),B=Fe(e,4);D.push({g1x:k,g2x:I,g4x:B})}}return{meta:c,static1x:f.chunks,static2x:m.chunks,static4x:p.chunks,knights1x:y,knights2x:M,knights4x:z,sculpted:D,stats:{chunks1x:f.chunks.length,quads1x:f.totalQuads,chunks2x:m.chunks.length,quads2x:m.totalQuads,chunks4x:p.chunks.length,quads4x:p.totalQuads,bytes3d:t.byteLength}}}function wr(){const V=17.320508,t=10,e=20,a=[0,0],o=[0,e],l=[V,t],c=[V,-t],f=[0,-e],m=[-V,-t],x=[-V,t],p=[a,l,o,x,a,l,c,f,a,f,m,x],h=[0,0,0,0,1,1,1,1,3,3,3,3],y=new Float32Array(24);for(let z=0;z<12;z++)y[z*2]=p[z][0],y[z*2+1]=p[z][1];const M=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:y,faceIds:new Float32Array(h),indices:M}}const Cs=wr();function Ps(V){const t=V.u32(),e=V.bytes(t*12),a=new DataView(e.buffer,e.byteOffset,e.byteLength),o=new Int16Array(t*4),l=new Uint8Array(t*4);for(let f=0;f<t;f++){const m=f*12,x=f*4;o[x]=a.getInt16(m,!0),o[x+1]=a.getInt16(m+2,!0),o[x+2]=a.getInt16(m+4,!0),o[x+3]=a.getUint16(m+6,!0),l[x]=e[m+8],l[x+1]=e[m+9],l[x+2]=e[m+10],l[x+3]=e[m+11]}const c=new As;return c.setAttribute("aStampPos",new bt(Cs.stampPos,2)),c.setAttribute("aFaceId",new bt(Cs.faceIds,1)),c.setIndex(new bt(Cs.indices,1)),c.setAttribute("aVoxel",new Ge(o,4,!1)),c.setAttribute("aColor",new Ge(l,4,!0)),c.instanceCount=t,{geo:c,count:t}}async function yr(V){const t=await Ia(V),e=new Aa(t),a=Ps(e),o=Ps(e),l=e.u32(),c=[];for(let f=0;f<l;f++){const m=e.u32(),x=[];for(let p=0;p<m;p++)x.push(Ps(e).geo);c.push(x)}return{heroStatic:a.geo,fullStatic:o.geo,heroCount:a.count,fullCount:o.count,knights:c,bytes2d:t.byteLength}}const zi=2048,Bi=1024,Dt=256,Kt=128,wa=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ya=[new U(0,1,0),new U(0,1,0),new U(0,0,-1),new U(0,0,1),new U(0,1,0),new U(0,1,0)];function Mi(V,t){const e=new Sa(V,t,{minFilter:Si,magFilter:Si,format:Fa,type:Ta,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return e.texture.colorSpace=Ga,e}class zr{constructor(t,e,a){n(this,"keyStaticRT");n(this,"keyDynRT");n(this,"plStaticAtlasRT");n(this,"plDynAtlasRT");n(this,"keyCam");n(this,"keyOrthoSize");n(this,"keyViewMat");n(this,"plCam");n(this,"orthoMat1x");n(this,"orthoMat2x");n(this,"orthoMat4x");n(this,"pointMat1x");n(this,"pointMat2x");n(this,"pointMat4x");n(this,"clearColor",new ki(1,1,0));this.keyStaticRT=Mi(zi,zi),this.keyDynRT=Mi(Bi,Bi),this.plStaticAtlasRT=Mi(Dt*8,Dt*6),this.plDynAtlasRT=Mi(Kt*6,Kt);const o=new U().addVectors(t,e).multiplyScalar(.5),l=new U().subVectors(e,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const c=this.keyOrthoSize*.5,f=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ze(-c,c,c,-c,10,f*2.6),this.keyCam.position.copy(o).addScaledVector(a,f),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(o),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new sr(90,1,1,220);const m=p=>new ue({glslVersion:de,vertexShader:ar,fragmentShader:Pa,uniforms:{uStride:{value:p}},side:Pi}),x=p=>new ue({glslVersion:de,vertexShader:or,fragmentShader:rr,uniforms:{uStride:{value:p},uLightOrigin:{value:new U}},side:Pi});this.orthoMat1x=m(1),this.orthoMat2x=m(2),this.orthoMat4x=m(4),this.pointMat1x=x(1),this.pointMat2x=x(2),this.pointMat4x=x(4)}bakeStatic(t,e,a,o=1){const l=performance.now(),c=t.getClearColor(new ki),f=t.getClearAlpha();e.overrideMaterial=o===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,zi,zi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(e,this.keyCam);const m=o===2?this.pointMat2x:this.pointMat1x;e.overrideMaterial=m,this.plStaticAtlasRT.viewport.set(0,0,Dt*8,Dt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let x=0;x<Math.min(8,a.length);x++){const p=a[x],h=new U(p.pos[0],p.pos[1],p.pos[2]);m.uniforms.uLightOrigin.value.copy(h),this.plCam.far=p.radius+8,this.plCam.updateProjectionMatrix();for(let y=0;y<6;y++){this.plCam.position.copy(h),this.plCam.up.copy(ya[y]),this.plCam.lookAt(h.clone().add(wa[y])),this.plCam.updateMatrixWorld(!0);const M=x*Dt,z=y*Dt;this.plStaticAtlasRT.viewport.set(M,z,Dt,Dt),this.plStaticAtlasRT.scissor.set(M,z,Dt,Dt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(e,this.plCam)}}return e.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,f),performance.now()-l}updateDynamic(t,e,a,o,l){const c=t.getClearColor(new ki),f=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,Bi,Bi),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(e,this.keyCam);const m=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,x=new U(o.pos[0],o.pos[1],o.pos[2]);m.uniforms.uLightOrigin.value.copy(x),a.overrideMaterial=m,this.plDynAtlasRT.viewport.set(0,0,Kt*6,Kt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=o.radius+8,this.plCam.updateProjectionMatrix();for(let p=0;p<6;p++){this.plCam.position.copy(x),this.plCam.up.copy(ya[p]),this.plCam.lookAt(x.clone().add(wa[p])),this.plCam.updateMatrixWorld(!0);const h=p*Kt;this.plDynAtlasRT.viewport.set(h,0,Kt,Kt),this.plDynAtlasRT.scissor.set(h,0,Kt,Kt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,f)}}const ne=Math.SQRT2,le=Math.sqrt(6);class Br{constructor(){n(this,"staticTriRT");n(this,"triRT");n(this,"blendTriRT");n(this,"triCam",new Ze(-100,100,100,-100,10,2500));n(this,"quadScene",new _e);n(this,"quadCam",new Ze(-1,1,1,-1,0,1));n(this,"quadMat");n(this,"lastCacheKey","");n(this,"texW",64);n(this,"texH",64);n(this,"blendTexW",64);n(this,"blendTexH",64);n(this,"lastStaticBakeMs",0);n(this,"uCenter",0);n(this,"vCenter",0);n(this,"uHalf",10);n(this,"vHalf",10);n(this,"c0",0);n(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ue({glslVersion:de,vertexShader:cr,fragmentShader:lr,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Wt},uLatticeHalf:{value:new Wt},uGridOrigin:{value:new Wt},uTexSize:{value:new Wt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Wt},uLatticeHalfB:{value:new Wt},uGridOriginB:{value:new Wt},uTexSizeB:{value:new Wt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new ut(new ur(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,e){return new Sa(t,e,{minFilter:Si,magFilter:Si,format:Fa,type:Ta,colorSpace:Ga,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,e){t===this.texW&&e===this.texH||(this.texW=t,this.texH=e,this.staticTriRT.setSize(t,e),this.triRT.setSize(t,e),this.lastCacheKey="")}configureForCamera(t,e,a,o,l,c){const f=t.matrixWorld.elements,m=new U(f[0],f[1],f[2]).normalize(),x=new U(f[4],f[5],f[6]).normalize(),p=a*.5,h=p*o;this.uCenter=e.dot(m)*ne/c,this.vCenter=e.dot(x)*le/c,this.uHalf=h*ne/c,this.vHalf=p*le/c,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const y=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const M=Math.ceil(this.vCenter+this.vHalf)+2,z=Math.max(4,y-this.c0),D=Math.max(4,M-this.r0),P=Math.min(4096,z*3),w=Math.min(2048,D);this.ensureSize(P,w);const k=this.c0-1/6,I=k+P/3,B=this.r0-.5,u=B+w;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(k-this.uCenter)*c/ne,this.triCam.right=(I-this.uCenter)*c/ne,this.triCam.bottom=(B-this.vCenter)*c/le,this.triCam.top=(u-this.vCenter)*c/le,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${c}`}render(t,e,a,o,l,c,f,m,x){let p=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,f){if(c!==this.lastCacheKey){const M=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-M,this.lastCacheKey=c,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else p=!0;const h=t.properties.get(this.staticTriRT),y=t.properties.get(this.triRT);h.__webglFramebuffer&&y.__webglFramebuffer&&(t.setRenderTarget(null),e.bindFramebuffer(e.READ_FRAMEBUFFER,h.__webglFramebuffer),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.__webglFramebuffer),e.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(o,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(o,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,m,x),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:p,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,e,a,o,l,c,f,m,x,p,h,y,M,z,D){M(p),this.configureForCamera(e,a,o,l,c,p),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(x,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(m,this.triCam);const P=this.texW,w=this.texH;M(h);const k=e.matrixWorld.elements,I=new U(k[0],k[1],k[2]).normalize(),B=new U(k[4],k[5],k[6]).normalize(),u=o*.5,s=u*l,G=a.dot(I)*ne/h,A=a.dot(B)*le/h,O=s*ne/h,q=u*le/h,W=Math.floor(G-O)-2,K=Math.ceil(G+O)+2,it=Math.floor(A-q)-2,X=Math.ceil(A+q)+2,S=Math.min(4096,Math.max(4,K-W)*3),T=Math.min(2048,Math.max(4,X-it));(S!==this.blendTexW||T!==this.blendTexH)&&(this.blendTexW=S,this.blendTexH=T,this.blendTriRT.setSize(S,T));const R=W-1/6,F=R+S/3,tt=it-.5,pt=tt+T;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(R-G)*h/ne,this.triCam.right=(F-G)*h/ne,this.triCam.bottom=(tt-A)*h/le,this.triCam.top=(pt-A)*h/le,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,S,T),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(x,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(m,this.triCam),this.quadMat.uniforms.uLodMix.value=y,this.quadMat.uniforms.uLatticeCenterB.value.set(G,A),this.quadMat.uniforms.uLatticeHalfB.value.set(O,q),this.quadMat.uniforms.uGridOriginB.value.set(W,it),this.quadMat.uniforms.uTexSizeB.value.set(S,T),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,z,D),t.render(this.quadScene,this.quadCam),{texW:P,texH:w,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function Ua(){const V=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),e=new Float32Array(24),a=new Uint16Array(36);let o=0,l=0;for(const c of V){const f=o;for(const m of c.v)t[o*3]=m[0],t[o*3+1]=m[1],t[o*3+2]=m[2],e[o]=c.fid,o++;a[l++]=f,a[l++]=f+1,a[l++]=f+2,a[l++]=f,a[l++]=f+2,a[l++]=f+3}return{position:t,faceId:e,index:a}}function Ne(V,t=.68){const e=[],a=[],o=new Set;for(const f of V){const m=Math.max(1,Math.ceil(f.sx/t)),x=Math.max(1,Math.ceil(f.sy/t)),p=Math.max(1,Math.ceil(f.sz/t));for(let h=0;h<m;h++)for(let y=0;y<x;y++)for(let M=0;M<p;M++){if(!(h===0||h===m-1||y===0||y===x-1||M===0||M===p-1))continue;const D=f.x+(h+.5)/m*f.sx,P=f.y+(y+.5)/x*f.sy,w=f.z+(M+.5)/p*f.sz,k=`${Math.round(D*2)},${Math.round(P*2)},${Math.round(w*2)}`;o.has(k)||(o.add(k),e.push(D,P,w),a.push(f.r,f.g,f.b))}}const l=Ua(),c=new As;return c.setAttribute("position",new bt(l.position,3)),c.setAttribute("aFaceId",new bt(l.faceId,1)),c.setIndex(new bt(l.index,1)),c.setAttribute("aVoxelLocal",new Ge(new Float32Array(e),3)),c.setAttribute("aVoxelColor",new Ge(new Float32Array(a),3)),c.instanceCount=e.length/3,c}function Mr(V,t,e){const a=new ce,o=new ce,l=X=>{const S={value:new U},T={value:new ba},R={value:1},F={value:1},tt=new ue({glslVersion:de,vertexShader:dr,fragmentShader:Ra,uniforms:{...e,uPropPos:S,uPropRot:T,uPropScale:R,uVoxSize:F,uEmissive:{value:X}},side:Rs}),pt=new ue({glslVersion:de,vertexShader:fr,fragmentShader:Pa,uniforms:{uPropPos:S,uPropRot:T,uPropScale:R,uVoxSize:F},side:Pi});return{mainMat:tt,shadowMat:pt,posU:S,rotU:T,scaleU:R,voxSizeU:F}},c=Ne([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),f=l(1),m=new ut(c,f.mainMat),x=new ut(c,f.shadowMat);m.frustumCulled=!1,x.frustumCulled=!1;const p=new U(V.x+26,V.y+42,V.z-22);a.add(m),o.add(x);const h=Ne([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),y=l(1),M=new ut(h,y.mainMat),z=new ut(h,y.shadowMat);M.frustumCulled=!1,z.frustumCulled=!1;const D=new U(t.x-10,t.y+18,t.z+10);a.add(M),o.add(z);const P=Ne([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),w=l(0),k=new ut(P,w.mainMat);k.frustumCulled=!1,k.visible=!1,a.add(k);const I=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),B=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),u=[];for(let X=0;X<24;X++){const S=X%3===0,T=l(S?0:1),R=new ut(S?B:I,T.mainMat);R.frustumCulled=!1,R.visible=!1,a.add(R),u.push({mesh:R,mats:T,pos:new U,vel:new U,rot:new ga,rotVel:new U})}let s=99;const G=new ga,A=new nr,O=new ba;function q(X,S,T,R){G.set(S,T,R),A.makeRotationFromEuler(G),O.setFromMatrix4(A),X.value.copy(O)}function W(X){s=0,w.posU.value.copy(X),k.visible=!0;for(let S=0;S<u.length;S++){const T=u[S],R=S/u.length*Math.PI*2+S%5*.2,F=16+S%7*5;T.pos.copy(X),T.mats.posU.value.copy(X),T.mesh.visible=!0,T.vel.set(Math.cos(R)*F,22+S%6*7,Math.sin(R)*F),T.rot.set(0,0,0),T.rotVel.set(3+S%4,2+S%5,4-S%3)}}function K(X,S,T){if(f.posU.value.set(p.x+Math.cos(X*.35)*14,p.y+Math.sin(X*1.8)*3,p.z+Math.sin(X*.35)*14),q(f.rotU,Math.sin(X*1.4)*.08,X*.55,Math.cos(X*1.1)*.06),f.voxSizeU.value=T,y.posU.value.set(D.x,D.y+Math.sin(X*2.2)*3.5,D.z),q(y.rotU,X*.9,X*1.35,X*.65),y.voxSizeU.value=T,s<2.2){s+=S;const R=s<.45?.5+s*3.8:Math.max(.1,2.2-(s-.45)*2.6);k.visible=s<1.25,w.scaleU.value=R,w.voxSizeU.value=T,q(w.rotU,s*3.2,s*4.7,s*2.1);for(const F of u)F.vel.y-=55*S,F.pos.addScaledVector(F.vel,S),F.mats.posU.value.copy(F.pos),F.rot.x+=F.rotVel.x*S,F.rot.y+=F.rotVel.y*S,F.rot.z+=F.rotVel.z*S,q(F.mats.rotU,F.rot.x,F.rot.y,F.rot.z),F.mats.scaleU.value=Math.max(.4,1-s/2.6),F.mats.voxSizeU.value=T;if(s>=2.2){k.visible=!1;for(const F of u)F.mesh.visible=!1}}}function it(X){a.visible=X,o.visible=X}return{group:a,shadowGroup:o,update:K,triggerExplosion:W,setVisible:it}}const Ss=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class Is{constructor(t,e){n(this,"e");n(this,"handle");n(this,"masksPtr");n(this,"terrainPtr");n(this,"unitsPtr");n(this,"hudPtr");n(this,"assetMetaPtr");n(this,"assetMetaLen",0);n(this,"instOutPtr");n(this,"sumOutPtr");n(this,"lightsOutPtr");n(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(e),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(64,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,e=0){try{const a=await fetch(t);if(!a.ok)return null;const o=await a.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(o,{}),c=l.exports;return!c.sim_create||!c.blood_alloc?null:new Is(c,e)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const e=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,e*4);for(let o=0;o<e;o++){const l=t[o];a[o*4+0]=l.voxelOffset>>>0,a[o*4+1]=l.voxelCount>>>0,a[o*4+2]=l.originX>>>0,a[o*4+3]=l.originZ>>>0}this.assetMetaLen=e*4}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,e){return this.e.sim_command_move(this.handle,t|0,e|0)!==0}castBlast(t,e,a,o){const l=this.e.sim_cast_blast(this.handle,t,e,a,o|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}previewBlast(t,e,a,o){return this.e.sim_preview_blast(this.handle,t,e,a,o|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}undo(){return this.e.sim_undo(this.handle)!==0}packGpuInstances(t,e,a,o,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const c=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,e>>>0,a>>>0,o>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,f=this.e.memory.buffer,m=new Uint32Array(f,this.sumOutPtr,3);return{view:new Uint32Array(f,this.instOutPtr,c*8),count:c,maxVox:m[1]||128,totalVox:m[2]||0}}packGpuLights(t,e,a){return this.e.sim_pack_lights(t>>>0,e>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const e=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:e[o*4],cz:e[o*4+1],radius:e[o*4+2],isTower:e[o*4+3]>.5});return a}drainAiBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const e=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:e[o*4],cz:e[o*4+1],radius:e[o*4+2],elemCode:Math.round(e[o*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const e=this.e.memory.buffer,a=new Uint32Array(e,this.masksPtr,64);t.set(a,0);const o=new Uint8Array(e,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(o[l*4+0]|o[l*4+1]<<8|o[l*4+2]<<16|o[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),e=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),a=[];for(let o=0;o<t;o++){const l=o*8;a.push({posX:e[l+0],posZ:e[l+1],rot4:Math.round(e[l+2]),team:Math.round(e[l+3]),clipId:Math.round(e[l+4]),chp:Math.round(e[l+5]),mhp:Math.round(e[l+6]),alive:e[l+7]>.5})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,13);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,13);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9],collapsedMask:t[10]>>>0,undoDepth:t[11],lastAiActions:t[12]}}}const za=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ts=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],qe=["Day","Dusk","Night","Dawn"],Xe=["OFF","Rain","Snow","Embers"],Ye=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function kr(V){try{const t=await fetch(V);if(!t.ok)return null;let e;if(V.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const s=new DecompressionStream("gzip");e=await new Response(t.body.pipeThrough(s)).arrayBuffer()}else e=await t.arrayBuffer();const a=new DataView(e),o=new Uint8Array(e);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const l=a.getUint32(8,!0),c=a.getUint32(12,!0),f=a.getUint32(16,!0),m=a.getUint32(20,!0),x=a.getUint32(24,!0),p=a.getUint32(28,!0);let h=32;const y=l*16,M=o.slice(h,h+y);h+=y;const z=[];for(let s=0;s<c;s++)z.push({voxelOffset:a.getUint32(h,!0),voxelCount:a.getUint32(h+4,!0),width:a.getUint32(h+8,!0),height:a.getUint32(h+12,!0),depth:a.getUint32(h+16,!0),originX:a.getUint32(h+20,!0),originY:a.getUint32(h+24,!0),originZ:a.getUint32(h+28,!0)}),h+=32;const D=f*4,P=o.slice(h,h+D);h+=D;const w=m*8,k=o.slice(h,h+w);h+=w;const I=[];for(let s=0;s<x;s++)I.push({frameCount:a.getUint32(h,!0),fps:a.getUint32(h+4,!0)}),h+=8;const B=x*p*12*16,u=o.slice(h,h+B);return{paletteBytes:M,assets:z,staticVoxelBytes:P,rigVoxelBytes:k,rigVoxelCount:m,clips:I,clipFrameBytes:u}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const Cr=`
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
`,Pr=`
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
    let lava_ripple = sin(xz.x * 0.14 + t * 2.2) * cos(xz.y * 0.14 - t * 1.9) * min(0.85, lava_d * 0.25);
    lava_top = clamp(terrain_top + i32(round(lava_d + lava_ripple)), terrain_top, wy_i - 10);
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
    max(struct_top, water_level + select(0, 3, is_quench_zone)),
    max(tree_top + select(0, 4, is_burning_tile), max(select(0, debris_y1, has_debris), select(0, lightning_y1, is_lightning_arc)))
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
`,Sr=`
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
`,Tr=`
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
`,Fr=`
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
    let u_lat = f32(c) + select(0.66666667, 0.33333333, is_odd);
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

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
}
`,Gr=`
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
    let line = smoothstep(0.075, 0.015, edge_dist);
    val = vec4<f32>(mix(val.rgb, val.rgb * 0.35 + vec3<f32>(0.05, 0.14, 0.26), line * 0.65), val.a);
  }
  textureStore(hdr_out, px, val);
}
`,Rr=`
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
`,Ar=`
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
`,Ir=`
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
`,Ur=`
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
`;function Ba(V,t,e,a){return(V&3|(t&255)<<8|(e&255)<<16|(a&255)<<24)>>>0}function Lr(V,t,e){return(V&255|(t&255)<<8|(e&255)<<16)>>>0}class Us{constructor(t,e,a,o,l,c,f,m,x,p,h,y,M,z,D,P,w,k){n(this,"canvas");n(this,"adapterName");n(this,"maxStorageMiB");n(this,"availableTiers");n(this,"hasRealAssets");n(this,"hasBloodWasm");n(this,"device");n(this,"bloodSim");n(this,"context");n(this,"canvasFormat");n(this,"fxPipe");n(this,"fluidPipe");n(this,"stampPipe");n(this,"particlesPipe");n(this,"renderPipe");n(this,"triResolvePipe");n(this,"bloomHPipe");n(this,"bloomVPipe");n(this,"postPipe");n(this,"blitPipe");n(this,"sampler");n(this,"pack");n(this,"uniformBuf");n(this,"fluidSeedUniformBuf");n(this,"fluidBlastUniformBuf");n(this,"fluidStepUniformBuf");n(this,"stampUniformBuf");n(this,"particleHarvestUniformBuf");n(this,"particleStepUniformBuf");n(this,"bloomDimsBuf");n(this,"postUniformBuf");n(this,"statsBuf");n(this,"statsReadBuf");n(this,"paletteBuf");n(this,"staticVoxBuf");n(this,"rigVoxBuf");n(this,"clipFramesBuf");n(this,"instancesBuf");n(this,"lightsBuf");n(this,"cratersBuf");n(this,"particlesBuf");n(this,"tacticalMasksBuf");n(this,"statsZero",new Uint32Array(4));n(this,"statsPending",!1);n(this,"voxelBuf");n(this,"brickBuf");n(this,"heightBuf");n(this,"fluidABuf");n(this,"fluidBBuf");n(this,"hdrTex");n(this,"triHdrTex");n(this,"bloomATex");n(this,"bloomBTex");n(this,"outTex");n(this,"triTexW",0);n(this,"triTexH",0);n(this,"fxBindGroupA");n(this,"fxBindGroupB");n(this,"fluidSeedBG");n(this,"fluidBlastBG_AB");n(this,"fluidBlastBG_BA");n(this,"fluidStepBG_AB");n(this,"fluidStepBG_BA");n(this,"stampBindGroup");n(this,"particlesHarvestBindGroup");n(this,"particlesStepBindGroup");n(this,"renderBindGroup");n(this,"renderTriBindGroup");n(this,"triResolveBindGroup");n(this,"bloomHBindGroup");n(this,"bloomVBindGroup");n(this,"postBindGroup");n(this,"blitBindGroup");n(this,"texW",0);n(this,"texH",0);n(this,"halfW",0);n(this,"halfH",0);n(this,"tierIdx",0);n(this,"fxPresetIdx",0);n(this,"todIdx",0);n(this,"weatherIdx",0);n(this,"mapIdx",0);n(this,"tacticalOn",!1);n(this,"triGridEnabled",!0);n(this,"triGridLines",!1);n(this,"lastTriActive",!1);n(this,"lastTriCols",0);n(this,"lastTriRows",0);n(this,"uniformF32",new Float32Array(40));n(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));n(this,"fluidSeedF32",new Float32Array(12));n(this,"fluidBlastF32",new Float32Array(12));n(this,"fluidStepF32",new Float32Array(12));n(this,"stampUniformU32",new Uint32Array(8));n(this,"particleHarvestF32",new Float32Array(20));n(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));n(this,"particleStepF32",new Float32Array(20));n(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));n(this,"bloomDimsF32",new Float32Array(4));n(this,"postUniformF32",new Float32Array(4));n(this,"instancesBufCpu",new Int32Array(384*8));n(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));n(this,"lightsBufCpu",new Float32Array(128));n(this,"cratersBufCpu",new Float32Array(128));n(this,"tacticalMasksCpu",new Uint32Array(320));n(this,"elemIdx",0);n(this,"hoverPreviewDmg",0);n(this,"craters",[]);n(this,"craterSnapshots",[]);n(this,"pendingBolts",[]);n(this,"nextAmbientBoltS",0);n(this,"craterRing",0);n(this,"collapsedMask",0);n(this,"cursorX",256);n(this,"cursorZ",256);n(this,"cursorActive",!1);n(this,"pendingBurstX",256);n(this,"pendingBurstZ",256);n(this,"pendingBurstRad",24);n(this,"pendingBurstPhase",-1);n(this,"burstRingIdx",0);n(this,"fluidFlip",0);n(this,"fluidNeedsSeed",!0);n(this,"pendingFluidBlast",!1);n(this,"pendingFluidBlastElem",0);n(this,"fluidActiveFrames",90);n(this,"tacUnits",[]);n(this,"selectedUnitIdx",2);n(this,"movePath",[]);n(this,"pathStep",0);n(this,"lastStampedVox",0);n(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=e,this.context=a,this.canvasFormat=o,this.adapterName=l,this.maxStorageMiB=c,this.pack=w,this.bloodSim=k,this.hasRealAssets=w!==null,this.hasBloodWasm=k!==null,this.availableTiers=za.filter(B=>B.vramMiB<=c),this.availableTiers.length===0&&(this.availableTiers=[za[0]]),this.fxPipe=f,this.fluidPipe=m,this.stampPipe=x,this.particlesPipe=p,this.renderPipe=h,this.triResolvePipe=y,this.bloomHPipe=M,this.bloomVPipe=z,this.postPipe=D,this.blitPipe=P,this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=e.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=e.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=e.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=e.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=e.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=e.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=e.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const I=(B,u)=>{const s=B&&B.byteLength>0?B.byteLength:u,G=e.createBuffer({size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return B&&B.byteLength>0&&e.queue.writeBuffer(G,0,B.buffer,B.byteOffset,B.byteLength),G};this.paletteBuf=I(w?w.paletteBytes:null,4096),this.staticVoxBuf=I(w?w.staticVoxelBytes:null,64),this.rigVoxBuf=I(w?w.rigVoxelBytes:null,64),this.clipFramesBuf=I(w?w.clipFrameBytes:null,64),this.instancesBuf=e.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=e.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=e.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=e.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=e.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&w&&this.bloodSim.uploadAssetMeta(w.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[e,a,o]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),kr("./srpg_pack.bin.gz"),Is.tryLoad("./srpg_sim.wasm",0)]);if(!e)return null;const l=Math.min(e.limits.maxStorageBufferBindingSize,256*1024*1024),c=Math.min(e.limits.maxBufferSize,256*1024*1024),f=await e.requestDevice({requiredLimits:{maxStorageBufferBindingSize:l,maxBufferSize:c}}),m=t.getContext("webgpu");if(!m)return null;const x=navigator.gpu.getPreferredCanvasFormat();m.configure({device:f,format:x,alphaMode:"opaque"});const p=e.info,h=(p==null?void 0:p.description)||(p==null?void 0:p.device)||(p==null?void 0:p.vendor)||"WebGPU Hardware",y=Math.floor(f.limits.maxStorageBufferBindingSize/(1024*1024)),M=O=>f.createComputePipeline({layout:"auto",compute:{module:f.createShaderModule({code:O}),entryPoint:"main"}}),z=M(Pr),D=M(Cr),P=M(Sr),w=M(Tr),k=M(Fr),I=M(Gr),B=M(Rr),u=M(Ar),s=M(Ir),G=f.createShaderModule({code:Ur}),A=f.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"vs"},fragment:{module:G,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}});return new Us(t,f,m,x,h,y,z,D,P,w,k,I,B,u,s,A,a,o)}catch(e){return console.warn("[webgpu] Init failed, falling back to WebGL2:",e),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],e=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,o]of t)this.tacUnits.push({team:0,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,o]of e)this.tacUnits.push({team:1,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,e){if(t<1||e<1||t>=31||e>=31)return 99;const a=this.tier.wx/512,o=(t*16+8)*a,l=(e*16+8)*a;for(const c of this.craters){const f=o-c.cx,m=l-c.cz,x=f*f+m*m;if(x<(c.radius*.58)**2)return 99;if(x<(c.radius*1.08)**2)return 2}if(this.mapIdx===0){const c=t*16+8-256,f=e*16+8-256,m=c*c+f*f,x=Math.abs(c)<18||Math.abs(f)<18;if(m>14884&&m<21904&&!x||Math.abs(c)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu),this.collapsedMask=this.bloodSim.readHud().collapsedMask)}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,e,a,o,l){const c={cx:t,cz:e,radius:a,bornTimeS:Math.max(.01,o),isLightning:l===2};this.craters.length<32?this.craters.push(c):this.craters[this.craterRing%32]=c,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=e,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420}drainBloodEvents(t){if(!this.bloodSim)return;const e=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const l of a)this.pushVisualCrater(l.cx*e,l.cz*e,l.radius*e,t,0);const o=this.bloodSim.drainAiBlasts();for(const l of o)this.pushVisualCrater(l.cx*e,l.cz*e,l.radius*e,t,l.elemCode)}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const e=new Int32Array(1024).fill(999);e[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const a=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<12;o++){let l=!1;for(let c=1;c<31;c++)for(let f=1;f<31;f++){const m=e[c*32+f];if(!(m>=t.moveRange))for(const[x,p]of a){const h=f+x,y=c+p,M=this.tileMoveCost(h,y);if(M>=99)continue;const z=m+M;z<=t.moveRange&&z<e[y*32+h]&&(e[y*32+h]=z,this.tacticalMasksCpu[y]|=1<<h>>>0,l=!0)}}if(!l)break}for(let o=this.pathStep;o<this.movePath.length;o++){const l=this.movePath[o];this.tacticalMasksCpu[32+l.z]|=1<<l.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,e){const a=this.tier.wx/512,o=Math.max(1,Math.min(30,Math.floor(t/a/16))),l=Math.max(1,Math.min(30,Math.floor(e/a/16)));if(this.bloodSim){const z=this.bloodSim.commandMove(o,l);return this.syncFromBloodWasm(),z}for(let z=0;z<this.tacUnits.length;z++){const D=this.tacUnits[z];if(D.team===0&&D.hp>0&&Math.abs(D.tileX-o)<=1&&Math.abs(D.tileZ-l)<=1)return this.selectedUnitIdx=z,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const c=this.tacUnits[this.selectedUnitIdx];if(!c||this.tileMoveCost(o,l)>=99)return!1;const f=new Int32Array(1024).fill(999),m=new Int32Array(1024).fill(-1),x=c.tileZ*32+c.tileX,p=l*32+o;f[x]=0;const h=[[1,0],[-1,0],[0,1],[0,-1]];for(let z=0;z<20;z++){let D=!1;for(let P=1;P<31;P++)for(let w=1;w<31;w++){const k=P*32+w,I=f[k];if(!(I>=c.moveRange))for(const[B,u]of h){const s=w+B,G=P+u,A=this.tileMoveCost(s,G);if(A>=99)continue;const O=I+A,q=G*32+s;O<=c.moveRange&&O<f[q]&&(f[q]=O,m[q]=k,D=!0)}}if(!D)break}if(f[p]>c.moveRange)return!1;const y=[];let M=p;for(let z=0;M!==x&&M>=0&&z<64;z++)y.push({x:M%32,z:Math.floor(M/32)}),M=m[M];return this.movePath=y.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const a of this.tacUnits)a.actionTimer>0&&(a.actionTimer-=t,a.actionTimer<=0&&(a.actionTimer=0,a.clipId=0));const e=this.tacUnits[this.selectedUnitIdx];if(e&&this.pathStep<this.movePath.length){const a=this.movePath[this.pathStep],o=a.x*16+8,l=a.z*16+8,c=o-e.posX,f=l-e.posZ,m=Math.hypot(c,f),x=76*t;e.clipId=1,Math.abs(c)>Math.abs(f)?e.rot4=c>0?1:3:e.rot4=f>0?0:2,m<=x?(e.posX=o,e.posZ=l,e.tileX=a.x,e.tileZ=a.z,this.pathStep++,this.pathStep>=this.movePath.length&&(e.clipId=0,this.recomputeTacticalMasks())):(e.posX+=c/m*x,e.posZ+=f/m*x)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ts[this.fxPresetIdx]}get todLabel(){return qe[this.todIdx]}get weatherLabel(){return Xe[this.weatherIdx]}get mapLabel(){return Ye[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return Ss[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ss.length,this.elementPreset}setElementCode(t){const e=Ss.findIndex(a=>a.code===t);e>=0&&(this.elemIdx=e)}nextTurn(t=0){if(!this.bloodSim)return 1;this.pushCraterSnapshot();const e=this.bloodSim.nextTurn();return this.drainBloodEvents(t),this.syncFromBloodWasm(),e}undo(){if(!this.bloodSim||!this.bloodSim.undo())return!1;const e=this.craterSnapshots.pop();return e&&(this.craters=e,this.lastStats.craterCount=this.craters.length),this.fluidActiveFrames=120,this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ts.length,this.fxPreset}setFxPreset(t){const e=Ts.findIndex(a=>a.id===t);e>=0&&(this.fxPresetIdx=e)}cycleTod(){return this.todIdx=(this.todIdx+1)%qe.length,this.todLabel}setTod(t){this.todIdx=(t%qe.length+qe.length)%qe.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Xe.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%Xe.length+Xe.length)%Xe.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%Ye.length+Ye.length)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const e=this.availableTiers.findIndex(a=>a.id===t);return e<0?!1:(this.setTier(e),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const e=this.tier,a=e.wx>>>3,o=e.wy>>>3,l=e.wz>>>3,c=a*o*l,f=c*512,m=(c+a*l)*4,x=e.wx*e.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:c,totalCells:e.wx*e.wy*e.wz,vramMiB:Math.round((f+m+x+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,e,a,o=34){const l=Math.cos(t.pitch),c=Math.sin(t.pitch),f=Math.cos(t.yaw),m=Math.sin(t.yaw),x=l*f,p=-c,h=l*m,y=-m,M=f,z=-M*p,D=M*x-y*h,P=y*p,w=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,I=this.tier.wx*1.05,B=t.camX-x*I+y*(e*k*w)+z*(a*k),u=t.camY-p*I+D*(a*k),s=t.camZ-h*I+M*(e*k*w)+P*(a*k),G=p<-.01?(o-u)/p:I;return[Math.max(8,Math.min(this.tier.wx-8,B+x*G)),Math.max(8,Math.min(this.tier.wz-8,s+h*G))]}setCursor(t,e,a){if(this.cursorX=t,this.cursorZ=e,this.cursorActive=a,a&&this.bloodSim){const o=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/o,e/o,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,e,a,o,l){this.pushCraterSnapshot();const c=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(t,e,a,o,c);const f=this.tier.wx/512;if(c===2){const m=[.09,.19,.3,.42,.55];for(let x=0;x<m.length;x++){const p=x*1.2566+(t+e)*.037+Math.sin(o+x)*.4,h=(28+x*12)*f,y=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(p)*h)),M=Math.max(16,Math.min(this.tier.wz-16,e+Math.sin(p)*h));this.pendingBolts.push({cx:y,cz:M,radius:(8+x%3*1.4)*f,fireAtS:o+m[x]})}}if(this.bloodSim){this.bloodSim.castBlast(t/f,e/f,a/f,c),this.drainBloodEvents(o),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*f-t,m.posZ*f-e)<=a*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,e){const a=Math.min(window.devicePixelRatio||1,1.5),o=Math.max(64,Math.floor(t*a)),l=Math.max(64,Math.floor(e*a));if(o===this.texW&&l===this.texH)return;this.texW=o,this.texH=l,this.halfW=Math.max(32,o>>>1),this.halfH=Math.max(32,l>>>1),this.canvas.width=o,this.canvas.height=l,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const c=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[o,l,1],format:"rgba16float",usage:c}),this.triHdrTex||(this.triTexW=1024,this.triTexH=1024,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:c})),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:c}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:c}),this.outTex=this.device.createTexture({size:[o,l,1],format:"rgba8unorm",usage:c}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),e=this.bloomATex.createView(),a=this.bloomBTex.createView(),o=this.outTex.createView(),l=m=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:m}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const c=(m,x,p)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:m}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:p}}]});this.fluidSeedBG=c(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const f=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:f},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:e},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:o},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:o},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,e=Math.min(32,this.craters.length);for(let a=0;a<e;a++){const o=this.craters[a];t[a*4+0]=o.cx,t[a*4+1]=o.cz,t[a*4+2]=o.radius,t[a*4+3]=o.isLightning?-Math.max(.01,o.bornTimeS):o.bornTimeS}e>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,e*16)}buildAndUploadInstances(t){const e=this.pack;if(!e)return{count:0,maxVox:0};const a=this.tier,o=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const B=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,o,t);return this.lastStampedVox=B.totalVox,this.lastStats.stampedVoxels=B.totalVox,B.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,B.view.buffer,B.view.byteOffset,B.view.byteLength),this.stampUniformU32[0]=B.count,this.stampUniformU32[1]=B.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:B.count,maxVox:B.maxVox}}const l=a.wx>>>1,c=a.wz>>>1,f=a.wx/512,m=a.wy>=256?1:2,x=this.instancesBufCpu,p=this.instancesBufU32;let h=0,y=128,M=0;const z=(B,u,s,G,A,O,q,W)=>{if(h>=384)return;const K=h*8;x[K+0]=B|0,x[K+1]=u|0,x[K+2]=s|0,p[K+3]=G>>>0,p[K+4]=A>>>0,p[K+5]=O>>>0,p[K+6]=q>>>0,p[K+7]=W>>>0,q>y&&(y=q),M+=q,h++},D=(B,u,s,G,A,O,q,W)=>{const K=15+B%3*16+u%16;if(K>=e.assets.length)return;const it=e.assets[K];z(Math.round(G),A,Math.round(O),Ba(q,W,0,0),1,it.voxelOffset,it.voxelCount,Lr(s,0,0))},P=(B,u,s,G,A)=>{if(B>=e.assets.length)return;const O=e.assets[B],q=A>1?128|A:1;z(Math.round(u*f),0,Math.round(s*f),Ba(G,q,O.originX,O.originZ),2,O.voxelOffset,O.voxelCount,0)},w=Math.floor(t*10);D(1,w,2,l,0,c,2,m),D(0,w+4,0,l-38*f,0,c-32*f,2,m),D(0,w+8,0,l+38*f,0,c-32*f,2,m),D(2,w+2,1,l-32*f,0,c+38*f,1,m),D(2,w+10,1,l+32*f,0,c+38*f,3,m),e.assets.length>=14&&(P(6,256,360,0,3),P(6,256,152,2,3),P(7,152,256,1,3),P(7,360,256,3,3),P(5,188,362,0,2),P(5,324,362,0,2),P(5,188,150,2,2),P(5,324,150,2,2),P(11,206,306,0,3),P(11,306,306,0,3),P(11,206,206,0,3),P(11,306,206,0,3),P(12,178,322,0,2),P(12,334,322,0,2),P(12,178,190,0,2),P(12,334,190,0,2),P(9,112,384,0,2),P(9,400,384,1,2),P(9,112,128,2,2),P(9,400,128,3,2),P(13,148,330,0,2),P(13,364,330,0,2));for(let B=0;B<this.tacUnits.length;B++){const u=this.tacUnits[B];if(u.hp<=0)continue;const s=u.clipId>=2?12:7.5,G=Math.floor(t*s+B*1.7)%16,A=B===this.selectedUnitIdx?2:u.team;D(B%3,G,A,u.posX*f,0,u.posZ*f,u.rot4,2)}const k=Math.min(40,Math.floor(o/3)),I=o-k;for(let B=0;B<o;B++){const u=B<k,A=(u?B:B-k)/(u?k:I)*Math.PI*2,O=u?(76+B%2*14)*f:(190+B%3*18)*f,q=l+Math.cos(A)*O,W=c+Math.sin(A)*O,K=B%7===0?2:B%2===0?0:1,X=Math.floor(t*(u?11:8)+B*1.3)%16;D(B%3,X,K,q,0,W,B%4,2)}return this.lastStampedVox=M,this.lastStats.stampedVoxels=M,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,h*32),this.stampUniformU32[0]=h,this.stampUniformU32[1]=y,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:h,maxVox:y}}buildAndUploadLights(t){const e=this.tier;if(this.bloodSim){const p=this.bloodSim.packGpuLights(e.wx,e.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,p.buffer,p.byteOffset,p.byteLength);return}const a=e.wx*.5,o=e.wz*.5,l=e.wx/512,c=this.lightsBufCpu;let f=0;const m=(p,h,y,M,z,D,P,w)=>{const k=f*8;c[k+0]=p,c[k+1]=h,c[k+2]=y,c[k+3]=M,c[k+4]=z,c[k+5]=D,c[k+6]=P,c[k+7]=w,f++};m(a,130,o,145*l,1,.78,.25,1.55),m(a-36*l,95,o-36*l,95*l,.15,.92,1,1.35),m(a+36*l,95,o-36*l,95*l,.15,.92,1,1.35);const x=1.35+Math.sin(t*9)*.18;m(178*l,58,322*l,95*l,1,.44,.1,x),m(334*l,58,322*l,95*l,1,.44,.1,x),m(178*l,58,190*l,95*l,1,.44,.1,x),m(334*l,58,190*l,95*l,1,.44,.1,x);for(let p=0;p<9;p++){const h=t*(.65+p%3*.22)+p*.69813,y=(78+p%3*48)*l,M=a+Math.cos(h)*y,z=o+Math.sin(h)*y,D=64+Math.sin(t*2.5+p)*20,P=p%3===0?[.18,.92,1]:p%3===1?[.95,.25,1]:[1,.68,.15];m(M,D,z,85*l,P[0],P[1],P[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,e){const a=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),o=Math.min(2048,Math.max(256,Math.ceil(e/64)*64));a<=this.triTexW&&o<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,o),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,e){if(!(e!==void 0?e:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const o=Math.atan(Math.SQRT1_2),l=(t.yaw-Math.PI*.25)/(Math.PI*.5),c=Math.abs(l-Math.round(l));if(!(Math.abs(t.pitch-o)<.002&&c<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const m=Math.cos(t.pitch),x=Math.sin(t.pitch),p=Math.cos(t.yaw),h=Math.sin(t.yaw),y=-h,M=p,z=x*p,D=m,P=x*h,w=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,I=k*w,B=Math.SQRT2,u=Math.sqrt(6),s=(t.camX*y+t.camZ*M)*B,G=(t.camX*z+t.camY*D+t.camZ*P)*u,A=I*B,O=k*u,q=Math.floor(s-A)-2,W=Math.ceil(s+A)+2,K=Math.floor(G-O)-2,it=Math.ceil(G+O)+2,X=Math.max(4,W-q),S=Math.max(4,it-K),T=this.texW*this.texH;return{active:X<=2048&&S<=2048&&X*S<T*.9,uCenter:s,vCenter:G,uHalf:A,vHalf:O,c0:q,r0:K,cols:X,rows:S}}writeUniforms(t,e,a,o,l,c,f,m,x){const p=this.tier,h=this.uniformF32,y=this.uniformU32,M=m!==void 0?m:this.fxPreset.mode,z=this.computeTriLattice(t,x);z.active&&this.ensureTriTexSize(z.cols,z.rows),this.lastTriActive=z.active,this.lastTriCols=z.cols,this.lastTriRows=z.rows,h[0]=t.camX,h[1]=t.camY,h[2]=t.camZ,h[3]=t.orthoH,h[4]=t.yaw,h[5]=t.pitch,h[6]=this.texW,h[7]=this.texH,h[8]=e,h[9]=c,h[10]=f,h[11]=M,h[12]=o,h[13]=.65,h[14]=l,h[15]=16,h[16]=this.cursorX,h[17]=this.cursorZ,h[18]=this.craters.length,h[19]=this.cursorActive?1:0,h[20]=this.todIdx,h[21]=this.weatherIdx,h[22]=this.mapIdx,h[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,y[24]=p.wx,y[25]=p.wy,y[26]=p.wz,y[27]=p.wx>>>3,y[28]=p.wx>>>3,y[29]=p.wy>>>3,y[30]=p.wz>>>3,y[31]=0,h[32]=z.uCenter,h[33]=z.vCenter,h[34]=z.uHalf,h[35]=z.vHalf,h[36]=z.c0,h[37]=z.r0,h[38]=z.active?z.cols:0,h[39]=z.active?z.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const D=(w,k,I,B,u)=>{w[0]=I,w[1]=B,w[2]=this.mapIdx,w[3]=M,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=u,w[8]=p.wx,w[9]=p.wz,w[10]=e,w[11]=0,this.device.queue.writeBuffer(k,0,w.buffer,0,48)};this.fluidNeedsSeed&&D(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&D(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),D(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const P=(w,k,I,B)=>{w[0]=e,w[1]=a,w[2]=this.weatherIdx,w[3]=M,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=this.craters.length,w[8]=B,w[9]=this.burstRingIdx%20,w[10]=this.pendingBurstRad<14?1024:3072,w[11]=0,k[12]=p.wx,k[13]=p.wy,k[14]=p.wz,k[15]=p.wx>>>3,k[16]=p.wx>>>3,k[17]=p.wy>>>3,k[18]=p.wz>>>3,k[19]=0,this.device.queue.writeBuffer(I,0,w.buffer,0,80)};return this.pendingBurstPhase>=0&&P(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),P(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:z.active,triCols:z.cols,triRows:z.rows}}renderFrame(t,e,a,o,l,c,f,m,x){const p=this.tier;if(this.stepTacticalUnits(a),this.pendingBurstPhase<0&&this.pendingBolts.length>0){const u=this.pendingBolts.findIndex(s=>e>=s.fireAtS);if(u>=0){const s=this.pendingBolts.splice(u,1)[0];this.pushVisualCrater(s.cx,s.cz,s.radius,e,2)}}if(m&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&e>=this.nextAmbientBoltS){this.nextAmbientBoltS=e+.48;const u=p.wx/512,s=Math.floor(e*2.1),G=Math.abs(s)%6,A=G*1.0472+s*.53,O=(92+(G*37+s*19)%78)*u,q=Math.max(16,Math.min(p.wx-16,p.wx*.5+Math.cos(A)*O)),W=Math.max(16,Math.min(p.wz-16,p.wz*.5+Math.sin(A)*O));this.pushVisualCrater(q,W,8.5*u,e,2)}const h=this.pendingBurstPhase,y=this.fluidNeedsSeed,M=this.pendingFluidBlast,{triActive:z,triCols:D,triRows:P}=this.writeUniforms(t,e,a,o,l,c,f);h===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,m&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&this.fluidActiveFrames--),this.buildAndUploadLights(e),this.buildAndUploadCraters();const{count:w,maxVox:k}=this.buildAndUploadInstances(e),I=this.device.createCommandEncoder(),B=x&&m&&!this.statsPending;if(m){if(h>=0){const u=I.beginComputePass();u.setPipeline(this.particlesPipe),u.setBindGroup(0,this.particlesHarvestBindGroup),u.dispatchWorkgroups(512,1,1),u.end()}if(y){const u=I.beginComputePass();u.setPipeline(this.fluidPipe),u.setBindGroup(0,this.fluidSeedBG),u.dispatchWorkgroups(32,32,1),u.end(),this.fluidFlip=1}else{if(M){const u=I.beginComputePass();u.setPipeline(this.fluidPipe),u.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),u.dispatchWorkgroups(32,32,1),u.end(),this.fluidFlip^=1}for(let u=0;u<4;u++){const s=I.beginComputePass();s.setPipeline(this.fluidPipe),s.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),s.dispatchWorkgroups(32,32,1),s.end(),this.fluidFlip^=1}}B&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const u=I.beginComputePass();u.setPipeline(this.fxPipe),u.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),u.dispatchWorkgroups(p.wx>>>3,1,p.wz>>>3),u.end()}if(w>0&&k>0){const u=I.beginComputePass();u.setPipeline(this.stampPipe),u.setBindGroup(0,this.stampBindGroup),u.dispatchWorkgroups(k+127>>>7,w,1),u.end()}{const u=I.beginComputePass();u.setPipeline(this.particlesPipe),u.setBindGroup(0,this.particlesStepBindGroup),u.dispatchWorkgroups(512,1,1),u.end()}B&&I.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(z){const u=I.beginComputePass();u.setPipeline(this.renderPipe),u.setBindGroup(0,this.renderTriBindGroup),u.dispatchWorkgroups(D+7>>>3,P+7>>>3,1),u.end();const s=I.beginComputePass();s.setPipeline(this.triResolvePipe),s.setBindGroup(0,this.triResolveBindGroup),s.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),s.end()}else{const u=I.beginComputePass();u.setPipeline(this.renderPipe),u.setBindGroup(0,this.renderBindGroup),u.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),u.end()}{const u=I.beginComputePass();u.setPipeline(this.bloomHPipe),u.setBindGroup(0,this.bloomHBindGroup),u.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),u.end();const s=I.beginComputePass();s.setPipeline(this.bloomVPipe),s.setBindGroup(0,this.bloomVBindGroup),s.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),s.end();const G=I.beginComputePass();G.setPipeline(this.postPipe),G.setBindGroup(0,this.postBindGroup),G.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),G.end()}{const u=this.context.getCurrentTexture().createView(),s=I.beginRenderPass({colorAttachments:[{view:u,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});s.setPipeline(this.blitPipe),s.setBindGroup(0,this.blitBindGroup),s.draw(3),s.end()}this.device.queue.submit([I.finish()]),B&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const u=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=u[0],this.lastStats.fxVoxels=u[1],this.lastStats.activeBricks=u[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const e=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const o=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const c=this.tier,f=Math.atan(Math.SQRT1_2),m={camX:c.wx*.5,camY:c.wy>=256?85:50,camZ:c.wz*.5,orthoH:c.wx*.48,yaw:Math.PI*.25,pitch:f};this.addCrater(c.wx*.36,c.wz*.62,24,.9),this.addCrater(c.wx*.66,c.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:x,maxVox:p}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(m,1.4,.016,c.wx*.5,c.wz*.5,c.wx*.25,1,1,!1);{const G=this.device.createCommandEncoder(),A=G.beginComputePass();A.setPipeline(this.fluidPipe),A.setBindGroup(0,this.fluidSeedBG),A.dispatchWorkgroups(32,32,1),A.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const O=G.beginComputePass();if(O.setPipeline(this.fxPipe),O.setBindGroup(0,this.fxBindGroupB),O.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),O.end(),x>0){const W=G.beginComputePass();W.setPipeline(this.stampPipe),W.setBindGroup(0,this.stampBindGroup),W.dispatchWorkgroups(p+127>>>7,x,1),W.end()}const q=G.beginComputePass();if(q.setPipeline(this.particlesPipe),q.setBindGroup(0,this.particlesStepBindGroup),q.dispatchWorkgroups(512,1,1),q.end(),G.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([G.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const W=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=W[0],this.lastStats.fxVoxels=W[1],this.lastStats.activeBricks=W[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const h=async(G,A,O,q=.48)=>{const W={...m,orthoH:c.wx*q};for(let it=0;it<3;it++){const X=this.writeUniforms(W,1+it*.016,.016,c.wx*.5,c.wz*.5,60+it*12,1,1,O),S=this.device.createCommandEncoder();if(G&1){const T=S.beginComputePass();T.setPipeline(this.fluidPipe),T.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),T.dispatchWorkgroups(32,32,1),T.end(),this.fluidFlip^=1;const R=S.beginComputePass();R.setPipeline(this.fxPipe),R.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),R.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),R.end()}if(G&2&&x>0){const T=S.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(p+127>>>7,x,1),T.end()}if(G&4){const T=S.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(G&8)if(X.triActive){const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderTriBindGroup),T.dispatchWorkgroups(X.triCols+7>>>3,X.triRows+7>>>3,1),T.end();const R=S.beginComputePass();R.setPipeline(this.triResolvePipe),R.setBindGroup(0,this.triResolveBindGroup),R.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),R.end()}else{const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),T.end()}if(G&16){const T=S.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const R=S.beginComputePass();R.setPipeline(this.bloomVPipe),R.setBindGroup(0,this.bloomVBindGroup),R.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),R.end();const F=S.beginComputePass();F.setPipeline(this.postPipe),F.setBindGroup(0,this.postBindGroup),F.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),F.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const K=[];for(let it=0;it<A;it++){const X=it%30/30,S=this.writeUniforms(W,1+it*.016,.016,c.wx*.5,c.wz*.5,25+X*c.wx*.42,1,1,O),T=performance.now(),R=this.device.createCommandEncoder();if(G&1){const F=R.beginComputePass();F.setPipeline(this.fluidPipe),F.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),F.dispatchWorkgroups(32,32,1),F.end(),this.fluidFlip^=1;const tt=R.beginComputePass();tt.setPipeline(this.fxPipe),tt.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),tt.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),tt.end()}if(G&2&&x>0){const F=R.beginComputePass();F.setPipeline(this.stampPipe),F.setBindGroup(0,this.stampBindGroup),F.dispatchWorkgroups(p+127>>>7,x,1),F.end()}if(G&4){const F=R.beginComputePass();F.setPipeline(this.particlesPipe),F.setBindGroup(0,this.particlesStepBindGroup),F.dispatchWorkgroups(512,1,1),F.end()}if(G&8)if(S.triActive){const F=R.beginComputePass();F.setPipeline(this.renderPipe),F.setBindGroup(0,this.renderTriBindGroup),F.dispatchWorkgroups(S.triCols+7>>>3,S.triRows+7>>>3,1),F.end();const tt=R.beginComputePass();tt.setPipeline(this.triResolvePipe),tt.setBindGroup(0,this.triResolveBindGroup),tt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),tt.end()}else{const F=R.beginComputePass();F.setPipeline(this.renderPipe),F.setBindGroup(0,this.renderBindGroup),F.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),F.end()}if(G&16){const F=R.beginComputePass();F.setPipeline(this.bloomHPipe),F.setBindGroup(0,this.bloomHBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const tt=R.beginComputePass();tt.setPipeline(this.bloomVPipe),tt.setBindGroup(0,this.bloomVBindGroup),tt.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),tt.end();const pt=R.beginComputePass();pt.setPipeline(this.postPipe),pt.setBindGroup(0,this.postBindGroup),pt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),pt.end()}this.device.queue.submit([R.finish()]),await this.device.queue.onSubmittedWorkDone(),K.push(performance.now()-T)}return K.sort((it,X)=>it-X),K[Math.floor(K.length/2)]},y=await h(1,14,!1),M=await h(2,14,!1),z=await h(4,14,!1),D=await h(8,14,!1),P=await h(8,14,!0),w=await h(16,14,!1),k=await h(31,18,!0),I=(this.lastStats.solidVoxels/1e6).toFixed(1),B=(this.lastStats.stampedVoxels/1e6).toFixed(2),u=this.lastTriActive?`Tri=${P.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",s=`${c.wx}×${c.wy}×${c.wz} (${I}M+${B}M, ${c.vramMiB}MiB): FX=${y.toFixed(2)} St=${M.toFixed(2)} Pt=${z.toFixed(2)} RnPx=${D.toFixed(2)} ${u} Bl=${w.toFixed(2)} Full=${k.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,k))} fps)`;o.push(s),console.log("[webgpu-bench]",s),t(o.join(`
`))}return this.setTier(e),this.fxPresetIdx=a,o.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const Ma=new U(.3,.8,.55).normalize(),Er=new U(.8,.45,-.25).normalize();function ka(V,t){let e=(V-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}async function Dr(){const V=document.getElementById("loading"),t=document.getElementById("hud"),e=document.getElementById("drawer"),a=document.getElementById("camera-dock"),o=document.getElementById("stats"),l=document.getElementById("pill-fps"),c=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),m=document.getElementById("inspect-banner"),x=document.getElementById("inspect-frame"),p=document.getElementById("compass"),h=document.getElementById("compass-needle"),y=document.getElementById("compass-pitch"),M=[0,1,2,3].map(i=>document.getElementById(`c-${i}`)),z=["N","E","S","W"],D=document.getElementById("gpu-canvas"),P=new URLSearchParams(window.location.search),w=P.get("scene"),k=P.get("mode"),I=P.get("tier"),B=P.get("fx"),u=w!=="mega";V.textContent=u?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=u?null:await Us.tryCreate(D);s&&(I&&s.setTierById(I),B&&s.setFxPreset(B));const G=performance.now(),A=await vr(u?"./courtyard_3d.bin":"./hero_3d.bin"),O=u?null:await yr("./hero_2d.bin"),q=performance.now()-G;V.textContent="Baking static shadows and 8-light atlas…";const W=new hr({antialias:!1,powerPreference:"high-performance"});W.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),W.setSize(window.innerWidth,window.innerHeight),W.outputColorSpace=pr,W.autoClear=!1,document.body.appendChild(W.domElement);const K=W.getContext(),it=K.getExtension("WEBGL_debug_renderer_info"),X=String(it?K.getParameter(it.UNMASKED_RENDERER_WEBGL):K.getParameter(K.RENDERER)),S=A.meta,T=new U(...S.scene_min),R=new U(...S.scene_max),F=new U().addVectors(T,R).multiplyScalar(.5),tt=Math.max(40,Math.floor((R.x-T.x)/40)*40),pt=Math.max(40,Math.floor((R.z-T.z)/40)*40),Ke=u?1:4,je=[];for(let i=0;i<Ke;i++)for(let r=0;r<Ke;r++)je.push([r,i,r*tt,i*pt]);const Ti=je.map(([,,i,r])=>[i,r]);let j=u?1:2;const Fi=(i=j)=>u?R.clone():new U(R.x+tt*(i-1),R.y,R.z+pt*(i-1)),Gi=(i=j)=>new U().addVectors(T,Fi(i)).multiplyScalar(.5),Ht=T.clone(),Ls=Fi(2);Gi(2);const Es=u?S.lights.map(i=>({...i,pos:[...i.pos]})):S.lights.map((i,r)=>{if(r===0)return{...i,pos:[...i.pos]};const g=Ti[r%4];return{...i,pos:[i.pos[0]+g[0],i.pos[1],i.pos[2]+g[1]],radius:i.radius*1.15}}),ft=new zr(Ht,Ls,Ma),Ds=Array.from({length:8},()=>new va(0,0,0,1)),Ws=Array.from({length:8},()=>new va(0,0,0,0)),Qe={uAmbient:{value:u?.22:.2},uFillDir:{value:Er},uFillColor:{value:new U(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Ma},uKeyColor:{value:new U(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:u?.85:1.1},uKeyViewMat:{value:ft.keyViewMat},uKeyOrthoSize:{value:ft.keyOrthoSize},uKeyStaticTex:{value:ft.keyStaticRT.texture},uKeyDynTex:{value:ft.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ds},uLightColor:{value:Ws},uPlBias:{value:1.15},uPlStaticAtlas:{value:ft.plStaticAtlasRT.texture},uPlDynAtlas:{value:ft.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Hs(){return j>1?Es:S.lights}function Os(i){const r=Hs();for(let g=0;g<Math.min(8,r.length);g++){const v=r[g],b=.86+.1*Math.sin(i*9+g*1.7)+.06*Math.sin(i*23+g);Ds[g].set(v.pos[0],v.pos[1],v.pos[2],v.radius),Ws[g].set(v.color[0],v.color[1],v.color[2],v.intensity*b)}}Os(0);const me=new _e,Ot=new _e,Ri=new _e,Je=new _e,Ai=new _e,Ii=i=>new ue({glslVersion:de,vertexShader:_r,fragmentShader:Ra,uniforms:{...Qe,uStride:{value:i}},side:Rs}),Re=Ii(1),Ui=Ii(2),Li=Ii(4),ti=new ce,Ae=new ce,Ie=new ce;Ae.visible=!1,Ie.visible=!1,me.add(ti),me.add(Ae),me.add(Ie);const Vs=[];for(let i=0;i<je.length;i++){const[r,g,v,b]=je[i],d=new ce,_=new ce,C=new ce;d.position.set(v,0,b),_.position.set(v,0,b),C.position.set(v,0,b),d.matrixAutoUpdate=!1,d.updateMatrix(),_.matrixAutoUpdate=!1,_.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),ti.add(d),Ae.add(_),Ie.add(C),Vs.push({gx:r,gz:g,q1:d,q2:_,q4:C});for(const H of A.static1x){const E=new ut(H.geometry,Re);if(E.position.set(H.origin[0],H.origin[1],H.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),d.add(E),r<2&&g<2){const N=new ut(H.geometry,ft.orthoMat1x);N.position.set(H.origin[0]+v,H.origin[1],H.origin[2]+b),N.matrixAutoUpdate=!1,N.updateMatrix(),Ri.add(N)}}for(const H of A.static2x){const E=new ut(H.geometry,Ui);E.position.set(H.origin[0],H.origin[1],H.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),_.add(E)}for(const H of A.static4x){const E=new ut(H.geometry,Li);E.position.set(H.origin[0],H.origin[1],H.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),C.add(E)}}ft.bakeStatic(W,Ri,Es,1),Ri.clear();const xe=new U(...S.lights[0].pos),$s=S.lights[0].radius+40,ei=[];for(const i of S.spots_100)ei.push([i[0],i[1],i[2]]);if(!u)for(let i=0;i<900;i++){const r=S.spots_100[i%S.spots_100.length],g=i<100?1+i%3:i%Ti.length,[v,b]=Ti[g],d=i>=100?(i*37%19-9)*2:0,_=i>=100?(i*53%19-9)*2:0;ei.push([r[0]+v+d,r[1],r[2]+b+_])}const At=[];for(let i=0;i<ei.length;i++){const r=ei[i],g=i%A.knights1x.length,v=new U(r[0],r[1],r[2]),b=v.distanceTo(xe)<=$s,d=new ut(A.knights1x[g][0],Re);d.position.copy(v),d.matrixAutoUpdate=!1,d.updateMatrix(),Ot.add(d);const _=new ut(A.knights1x[g][0],ft.orthoMat1x);_.position.copy(v),_.matrixAutoUpdate=!1,_.updateMatrix(),Je.add(_);const C=new ut(A.knights1x[g][0],ft.pointMat1x);C.position.copy(v),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=b,Ai.add(C),At.push({main:d,key:_,pl:C,arch:g,phase:i*.137,nearFire:b,spot:r})}const ge=[];if(S.sculpted_chars&&A.sculpted.length>0){const i=[];for(let r=0;r<S.sculpted_chars.length;r++){const g=S.sculpted_chars[r];i.push({archIdx:r,pos:g.pos,hover:g.id==="spectral_steed",label:g.label})}if(S.extra_sculpted)for(const r of S.extra_sculpted)i.push({archIdx:r.arch_idx,pos:r.pos,hover:!1,label:r.label});for(const r of i){const g=A.sculpted[r.archIdx];if(!g)continue;const v=new U(...r.pos),b=v.distanceTo(xe)<=$s+40,d=new ut(g.g1x,Re);d.position.copy(v),d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.updateMatrix(),Ot.add(d);const _=new ut(g.g1x,ft.orthoMat1x);_.position.copy(v),_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.updateMatrix(),Je.add(_);const C=new ut(g.g1x,ft.pointMat1x);C.position.copy(v),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=b,Ai.add(C),ge.push({main:d,key:_,pl:C,archIdx:r.archIdx,spot:r.pos,hover:r.hover,label:r.label})}}const jt=new U;for(const i of S.hero_spots)jt.x+=i[0],jt.y+=i[1]+.55*S.kh,jt.z+=i[2];jt.divideScalar(S.hero_spots.length);const be=Mr(jt,xe,Qe);Ot.add(be.group),Je.add(be.shadowGroup);const Ei=Ua();function Di(i,r,g,v,b,d,_,C,H,E,N){const Z=new As;Z.setAttribute("position",new bt(Ei.position,3)),Z.setAttribute("aFaceId",new bt(Ei.faceId,1)),Z.setIndex(new bt(Ei.index,1));const at=new Float32Array(i*4),Q=new Float32Array(i*4);let nt=N;const st=()=>(nt=nt*1664525+1013904223>>>0,nt/4294967296);for(let J=0;J<i;J++)at[J*4]=st()*g.x,at[J*4+1]=st()*g.y,at[J*4+2]=st()*g.z,at[J*4+3]=st(),Q[J*4]=C[0],Q[J*4+1]=C[1],Q[J*4+2]=C[2],Q[J*4+3]=H+st()*(E-H);Z.setAttribute("aSeed",new Ge(at,4)),Z.setAttribute("aColor",new Ge(Q,4)),Z.instanceCount=i;const Ct=new U(b,d,_),dt=new ue({glslVersion:de,vertexShader:xr,fragmentShader:mr,uniforms:{uTime:{value:12},uBoxOrigin:{value:r},uBoxSize:{value:g},uVelocity:{value:v},uVoxSize:{value:Ct.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Rs}),Zt=new ut(Z,dt);return Zt.frustumCulled=!1,{mesh:Zt,mat:dt,geo:Z,baseSize:Ct}}const Wi=tt*2+80,Hi=pt*2+80,It=Di(24e3,new U(Ht.x-20,Ht.y,Ht.z-20),new U(Wi,440,Hi),new U(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Ut=Di(24e3,new U(Ht.x-20,Ht.y,Ht.z-20),new U(Wi,440,Hi),new U(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Lt=Di(1e4,new U(Ht.x-40,Ls.y+40,Ht.z-40),new U(Wi,36,Hi),new U(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Ot.add(It.mesh),Ot.add(Ut.mesh),Ot.add(Lt.mesh);const Pt=new Br,ii=new _e,La=new Ze(-1,1,1,-1,-1,1),Ns={value:new Wt(0,0)},qs={value:.234},Xs={value:new Wt(window.innerWidth,window.innerHeight)},Ys=i=>new ue({glslVersion:de,vertexShader:br,fragmentShader:gr,uniforms:{...Qe,uInstOffset:{value:i},uPanPx:Ns,uScale:qs,uViewport:Xs},depthTest:!1,depthWrite:!1,side:Pi}),Zs=Ys(new U(0,0,0));let ve=null,Vt=null;const Ue=[];if(O){ve=new ut(O.heroStatic,Zs),ve.frustumCulled=!1,ve.renderOrder=0,ii.add(ve),Vt=new ut(O.fullStatic,Zs),Vt.frustumCulled=!1,Vt.visible=!1,Vt.renderOrder=0,ii.add(Vt);for(let i=0;i<S.spots_100.length;i++){const r=S.spots_100[i],g=i%O.knights.length,v=Ys(new U(r[0],r[1],r[2])),b=new ut(O.knights[g][0],v);b.frustumCulled=!1;const d=r[0]+r[1]+r[2];b.renderOrder=10+d,ii.add(b),Ue.push({mesh:b,mat:v,arch:g,phase:i*.137,spot:r,depth:d})}}let si=0,Oi=0;function Ea(){const i=performance.now(),r=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],g=r[si%r.length];si++;const v=new U(xe.x+g[0],xe.y-1,xe.z+g[1]),b=11;let d=0;const _=(C,H)=>{for(const E of C){const N=E.origin[0],Z=E.origin[1],at=E.origin[2],Q=16*H;if(v.x+b<N||v.x-b>N+Q||v.y+b<Z||v.y-b>Z+Q||v.z+b<at||v.z-b>at+Q)continue;const nt=E.geometry.getAttribute("aPos"),st=E.geometry.getAttribute("aColor"),Ct=nt.array,dt=st.array;let Zt=!1;for(let J=0;J<nt.count;J++){const zt=N+Ct[J*3]*H,Mt=Z+Ct[J*3+1]*H,zs=at+Ct[J*3+2]*H,Bs=zt-v.x,Ms=Mt-v.y,et=zs-v.z,Pe=Math.hypot(Bs,Ms*.7,et);if(Pe<b){const ks=Math.round((1-Pe/b)*6.5/H);Ct[J*3+1]=Math.max(0,Ct[J*3+1]-ks);const Se=Math.max(0,1-Pe/(b*.55));dt[J*3]=Math.min(255,Math.round(dt[J*3]*.25+Se*185)),dt[J*3+1]=Math.min(255,Math.round(dt[J*3+1]*.22+Se*65)),dt[J*3+2]=Math.round(dt[J*3+2]*.2),Zt=!0}}Zt&&(nt.needsUpdate=!0,st.needsUpdate=!0,d++)}};_(A.static1x,1),_(A.static2x,2),_(A.static4x,4),Oi=performance.now()-i,be.triggerExplosion(new U(v.x,v.y+5,v.z)),Pt.invalidateCache(),console.log(`[crater] Carved ${d} chunks in ${Oi.toFixed(2)} ms`)}const Vi=u?125:S.kh*Math.sqrt(2/3)/.3,$i=u?285:520,Ks=()=>u?430:520*Math.max(2,j),Da=()=>u?680:760*Math.max(2,j),Wa=u?950:2100,mt=new Ze(-100,100,100,-100,10,6400);let $=!u&&s&&k!=="tri2d"&&k!=="3d"&&k!=="2d"?"gpu":k==="3d"?"3d":k==="2d"&&O?"2d":"tri2d";const we=Math.atan(1/Math.SQRT2),L={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:Math.PI*.25,pitch:we};let St=!0,$t=0,Qt=!1,fe=!1,js=Math.PI*.25,Ni=0,qi=we,ai=Math.PI*.25,ye=1,Qs=.34;function Jt(i,r=.34){$t=(i%4+4)%4,ai=Math.PI*.25+$t*(Math.PI*.5),js=L.yaw,Ni=ka(ai,L.yaw),qi=L.pitch,Math.abs(Ni)<.002&&Math.abs(L.pitch-we)<.002?(L.yaw=ai,L.pitch=we,Qt=!1,fe=!1,ye=1,Tt(!1)):(Qt=!0,fe=!0,ye=0,Qs=r,Tt(!0,`Snapping to ${z[$t]} (${$t*90}°) locked isometric…`))}let te=L.orthoH,ri=L.camX,oi=L.camZ,Nt=1.4,Le=0,vt=!1;function Js(){if(!s)return;const i=s.tier;L.camX=i.wx*.5,L.camY=i.wy>=256?82:48,L.camZ=i.wz*.5,L.orthoH=i.wx*.48,te=L.orthoH,ri=L.camX,oi=L.camZ,Nt=1.1,vt=!0}let qt=!0,Ee=!1,ee=!u,lt=u?At.length:100,ie=8,kt="auto",xt=u?0:2,wt=u?"wide":"hero",De=!0;const he=Math.atan(1/Math.SQRT2),Ha=.16,Oa=1.44;let ct=0,yt=0,Bt=he,se=!1,Xt=!1,ta=0,Xi=0,Yi=he,ni=0,ze=1,ea=.34;const li=u?$i:Vi,We=new U(F.x,T.y+60,F.z),ci=u?We:jt;let rt=li,Ft=li;const _t=ci.clone(),Gt=ci.clone();let ae=!1,Yt=1,ia=.44,Zi=li,ui=li;const sa=ci.clone(),di=ci.clone();let Et=12,Be=8,re="",Me={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},pe=!1,ot=0;const fi=new ki(.24,.34,.56);function Va(){const i=window.innerWidth/Math.max(1,window.innerHeight),r=1/Math.max(1.2,i),g=Math.min(410,640*r),v=g*.74,b=Math.min(820,1260*r),d=b*.78;return{b1Lo:v,b1Hi:g,b2Lo:d,b2Hi:b}}function ke(){return kt==="1x"?1:kt==="2x"?2:kt==="4x"?4:ot<.5?1:ot<1.5?2:4}function aa(i,r){ti.visible=i===1,Ae.visible=i===2,Ie.visible=i===4;const g=i===4?Li:i===2?Ui:Re,v=i===4?ft.orthoMat4x:i===2?ft.orthoMat2x:ft.orthoMat1x,b=j>1?lt:Math.min(lt,100);for(let d=0;d<b;d++){const _=At[d],C=i===4?A.knights4x[_.arch]:i===2?A.knights2x[_.arch]:A.knights1x[_.arch],H=Math.floor(((r/1.6+_.phase)%1+1)%1*C.length)%C.length,E=C[H];_.main.geometry=E,_.main.material=g,_.key.geometry=E,_.key.material=v,_.nearFire&&(_.pl.geometry=E);const N=i>1?Math.round(_.spot[0]/i)*i:_.spot[0],Z=i>1?Math.round(_.spot[1]/i)*i:_.spot[1],at=i>1?Math.round(_.spot[2]/i)*i:_.spot[2];(_.main.position.x!==N||_.main.position.y!==Z||_.main.position.z!==at)&&(_.main.position.set(N,Z,at),_.main.updateMatrix(),_.key.position.set(N,Z,at),_.key.updateMatrix(),_.pl.position.set(N,Z,at),_.pl.updateMatrix())}for(const d of ge){const _=A.sculpted[d.archIdx],C=i===4?_.g4x:i===2?_.g2x:_.g1x;d.main.geometry=C,d.main.material=g,d.key.geometry=C,d.key.material=v,d.pl.visible&&(d.pl.geometry=C);const H=d.hover?Math.round(Math.sin(r*2.2)*2)*i:0,E=i>1?Math.round(d.spot[0]/i)*i:d.spot[0],N=(i>1?Math.round(d.spot[1]/i)*i:d.spot[1])+H,Z=i>1?Math.round(d.spot[2]/i)*i:d.spot[2];(d.main.position.x!==E||d.main.position.y!==N||d.main.position.z!==Z)&&(d.main.position.set(E,N,Z),d.main.updateMatrix(),d.key.position.set(E,N,Z),d.key.updateMatrix(),d.pl.position.set(E,N,Z),d.pl.updateMatrix())}be.update(r,0,i),ra(i)}function ra(i){const r=Math.max(1,rt/160),g=Math.max(.09,Math.min(1,Math.pow(r,-1.18))),v=Math.max(.12,Math.min(1,Math.pow(r,-1.05))),b=Math.max(.25,Math.min(1,Math.pow(r,-.55))),d=i>=4?1:Ut.baseSize.y;It.mat.uniforms.uVoxSize.value.set(It.baseSize.x*i,It.baseSize.y*i,It.baseSize.z*i),Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*i,d*i,Ut.baseSize.z*i),Lt.mat.uniforms.uVoxSize.value.set(Lt.baseSize.x*i,Lt.baseSize.y*i,Lt.baseSize.z*i),It.mat.uniforms.uAlphaScale.value=v,Ut.mat.uniforms.uAlphaScale.value=g,Lt.mat.uniforms.uAlphaScale.value=b;const _=(u?.35:1)*(i>=4?.55:i>=2?.78:1);It.geo.instanceCount=Math.round((xt===3?16e3:8e3)*_),Ut.geo.instanceCount=Math.round((xt===3?16e3:1e4)*_),Lt.geo.instanceCount=Math.round((xt===3?8e3:3500)*_)}function gt(){const i=$==="gpu"&&s!==null;D.style.display=i?"block":"none",W.domElement.style.display=i?"none":"block";const r=ke();ti.visible=r===1,Ae.visible=r===2,Ie.visible=r===4;for(const b of Vs){const d=b.gx<j&&b.gz<j;b.q1.visible=d,b.q2.visible=d,b.q4.visible=d}Qe.uLightCount.value=ie,be.setVisible(ee),Pt.quadMat.uniforms.uGridLine.value=Ee?.55:0;const g=j>1?lt:Math.min(lt,Math.min(100,At.length));for(let b=0;b<At.length;b++){const d=b<g,_=At[b];_.main.visible=d,_.key.visible=d,_.pl.visible=d&&_.nearFire;const C=r>1?Math.round(_.spot[0]/r)*r:_.spot[0],H=r>1?Math.round(_.spot[1]/r)*r:_.spot[1],E=r>1?Math.round(_.spot[2]/r)*r:_.spot[2];(_.main.position.x!==C||_.main.position.y!==H||_.main.position.z!==E)&&(_.main.position.set(C,H,E),_.main.updateMatrix(),_.key.position.set(C,H,E),_.key.updateMatrix(),_.pl.position.set(C,H,E),_.pl.updateMatrix()),b<Ue.length&&(Ue[b].mesh.visible=b<Math.min(lt,100))}for(const b of ge){const d=r>1?Math.round(b.spot[0]/r)*r:b.spot[0],_=r>1?Math.round(b.spot[1]/r)*r:b.spot[1],C=r>1?Math.round(b.spot[2]/r)*r:b.spot[2];!b.hover&&(b.main.position.x!==d||b.main.position.y!==_||b.main.position.z!==C)&&(b.main.position.set(d,_,C),b.main.updateMatrix(),b.key.position.set(d,_,C),b.key.updateMatrix(),b.pl.position.set(d,_,C),b.pl.updateMatrix())}It.mesh.visible=xt===1||xt===3,Ut.mesh.visible=xt===2||xt===3,Lt.mesh.visible=xt>0;const v=u?.35:1;if(It.geo.instanceCount=Math.round((xt===3?16e3:8e3)*v),Ut.geo.instanceCount=Math.round((xt===3?16e3:1e4)*v),Lt.geo.instanceCount=Math.round((xt===3?8e3:3500)*v),ve&&Vt){const b=rt>230||wt!=="hero";ve.visible=!b,Vt.visible=b}}function $a(){const i=window.innerWidth,r=window.innerHeight,g=i/Math.max(1,r),v=rt*.5,b=v*g;mt.left=-b,mt.right=b,mt.top=v,mt.bottom=-v,mt.updateProjectionMatrix();const d=Math.cos(Bt),_=Math.sin(Bt),C=Math.PI*.25-yt,H=new U(Math.cos(C)*d,_,Math.sin(C)*d);mt.position.copy(_t).addScaledVector(H,Wa),mt.up.set(0,1,0),mt.lookAt(_t),mt.updateMatrixWorld(!0),Xs.value.set(i,r);const E=_t.x-_t.z,N=-_t.x+2*_t.y-_t.z;Ns.value.set(-E*17.320508,-N*10);const Z=r*Math.sqrt(2/3)/(rt*20);qs.value=Z}function Na(i){const r=$==="2d"?1:ke(),g=r===4?Li:r===2?Ui:Re,v=r===4?ft.orthoMat4x:r===2?ft.orthoMat2x:ft.orthoMat1x,b=j>1?lt:Math.min(lt,At.length);for(let d=0;d<b;d++){const _=At[d],C=r===4?A.knights4x[_.arch]:r===2?A.knights2x[_.arch]:A.knights1x[_.arch],H=Math.floor(((i/1.6+_.phase)%1+1)%1*C.length)%C.length,E=C[H];if(_.main.geometry=E,_.main.material=g,_.key.geometry=E,_.key.material=v,_.nearFire&&(_.pl.geometry=E),O&&d<Ue.length){const N=Ue[d];N.mesh.geometry=O.knights[N.arch][H]}}for(const d of ge){const _=A.sculpted[d.archIdx],C=r===4?_.g4x:r===2?_.g2x:_.g1x;if(d.main.geometry=C,d.main.material=g,d.key.geometry=C,d.key.material=v,d.pl.visible&&(d.pl.geometry=C),d.hover){const H=Math.round(Math.sin(i*2.2)*2)*r,E=r>1?Math.round(d.spot[0]/r)*r:d.spot[0],N=(r>1?Math.round(d.spot[1]/r)*r:d.spot[1])+H,Z=r>1?Math.round(d.spot[2]/r)*r:d.spot[2];d.main.position.y!==N&&(d.main.position.set(E,N,Z),d.main.updateMatrix(),d.key.position.set(E,N,Z),d.key.updateMatrix(),d.pl.position.set(E,N,Z),d.pl.updateMatrix())}}}function Ki(i,r,g,v=!0){const b=$==="2d"?1:ke();g||(Na(i),Os(i),be.update(i,r,b),It.mat.uniforms.uTime.value=i,Ut.mat.uniforms.uTime.value=i,Lt.mat.uniforms.uTime.value=i),ra(b),$a(),g||ft.updateDynamic(W,Je,Ai,Hs()[0],b);const d=window.innerWidth,_=window.innerHeight,C=d/Math.max(1,_);if($==="tri2d"&&!g){const H=kt==="auto"&&ot>.005&&ot<.995,E=kt==="auto"&&ot>1.005&&ot<1.995;if(H||E){const N=H?1:2,Z=H?2:4,at=H?ot:ot-1;Me=Pt.renderBlended(W,mt,_t,rt,C,ct,me,Ot,fi,N,Z,at,Q=>aa(Q,i),d,_),aa(b,i)}else{const N=Pt.configureForCamera(mt,_t,rt,C,ct,b)+`|L${ie}|D${si}|W${j}`;Me=Pt.render(W,K,me,Ot,fi,N,qt&&v,d,_)}}else $==="2d"&&!g?(W.setRenderTarget(null),W.setScissorTest(!1),W.setViewport(0,0,d,_),W.setClearColor(fi,1),W.clear(!0,!0,!1),W.render(ii,La)):(W.setRenderTarget(null),W.setScissorTest(!1),W.setViewport(0,0,d,_),W.setClearColor(fi,1),W.clear(!0,!0,!1),W.render(me,mt),W.render(Ot,mt))}let He=!1;async function ji(){if(He)return;if(He=!0,$==="gpu"&&s){o.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{re=await s.runCeilingBench(d=>{re=d,o.textContent=`Running WebGPU Compute Ceiling Bench…
${d}`})}finally{He=!1}return}const i={renderMode:$,useTriCache:qt,showProps:ee,nKnights:lt,nLights:ie,lodMode:kt,worldGrid:j,weatherIdx:xt,viewPreset:wt,camSize:rt,yaw:yt,pitch:Bt,angleIdx:ct,lodPos:ot,tgt:_t.clone()},r=u?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],v=[u?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],b=new Uint8Array(4);for(const d of r){$=d.mode,qt=d.cache,j=d.grid,ee=!u,lt=d.knights,ie=d.lights,kt=d.lod,ot=d.lod==="4x"?2:d.lod==="2x"?1:0,xt=d.weather,wt=d.view,ct=0,yt=0,Bt=he,rt=d.view==="mega"?Ks():d.view==="wide"?$i:Vi,_t.copy(d.view==="mega"?j>1?Gi(j):We:d.view==="wide"?u?We:F:jt),Pt.invalidateCache(),gt();for(let N=0;N<10;N++)Ki(Et+N*.016,.016,!1),K.readPixels(0,0,1,1,K.RGBA,K.UNSIGNED_BYTE,b),await new Promise(Z=>requestAnimationFrame(Z));const _=[];for(let N=0;N<30;N++){const Z=performance.now();Ki(Et+N*.016,.016,!1),K.readPixels(0,0,1,1,K.RGBA,K.UNSIGNED_BYTE,b),_.push(performance.now()-Z),await new Promise(at=>requestAnimationFrame(at))}_.sort((N,Z)=>N-Z);const C=_[Math.floor(_.length/2)],H=_[Math.floor(_.length*.95)],E=`${d.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${H.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;v.push(E),console.log("[web-bench]",E),re=v.join(`
`),o.textContent=`Running benchmark (${v.length-1}/${r.length})...
${re}`}$=i.renderMode,qt=i.useTriCache,j=i.worldGrid,ee=i.showProps,lt=i.nKnights,ie=i.nLights,kt=i.lodMode,ot=i.lodPos,xt=i.weatherIdx,wt=i.viewPreset,rt=i.camSize,Ft=i.camSize,ct=i.angleIdx,yt=i.yaw,Bt=i.pitch,_t.copy(i.tgt),Gt.copy(i.tgt),Pt.invalidateCache(),gt(),Y(),He=!1}const hi=document.getElementById("btn-mode"),Qi=document.getElementById("btn-gpu-tier-top"),Ji=document.getElementById("btn-gpu-fx-top"),ts=document.getElementById("btn-gpu-tod-top"),pi=document.getElementById("btn-gpu-tactics-top"),oa=document.getElementById("btn-gpu-bench-top"),es=document.getElementById("btn-gpu-tier"),is=document.getElementById("btn-gpu-fx"),ss=document.getElementById("btn-gpu-tod"),as=document.getElementById("btn-gpu-weather"),rs=document.getElementById("btn-gpu-map"),_i=document.getElementById("btn-gpu-tactics"),os=document.getElementById("btn-gpu-elem"),ns=document.getElementById("btn-gpu-turn"),ls=document.getElementById("btn-gpu-clear-craters"),mi=document.getElementById("btn-world"),cs=document.getElementById("btn-turn"),Oe=document.getElementById("btn-cache"),Ve=document.getElementById("btn-grid"),$e=document.getElementById("btn-props"),us=document.getElementById("btn-crater-quick"),ds=document.getElementById("btn-view-quick"),xi=document.getElementById("btn-drawer"),fs=document.getElementById("btn-knights"),gi=document.getElementById("btn-lights"),bi=document.getElementById("btn-weather"),hs=document.getElementById("btn-bench"),qa=document.getElementById("btn-rot-l"),Xa=document.getElementById("btn-rot-r"),Ya=document.getElementById("btn-zoom-in"),Za=document.getElementById("btn-zoom-out");function ps(i){e.classList.toggle("collapsed",!i),xi.textContent=i?"Controls ▴":"Controls ▾",xi.classList.toggle("active",i)}function Tt(i,r){x.classList.toggle("visible",i),m.classList.toggle("visible",i),y.classList.toggle("visible",i),r&&(m.textContent=r)}function _s(){const i=$==="gpu"?L.yaw-Math.PI*.25:yt,r=$==="gpu"?L.pitch:Bt,g=i*180/Math.PI;h.style.transform=`rotate(${-g.toFixed(1)}deg)`;const v=(Math.round(i/(Math.PI*.5))%4+4)%4;for(let d=0;d<4;d++)M[d].classList.toggle("nearest",d===v);const b=Math.round(r*180/Math.PI);y.textContent=`${b}°`}function Y(){const i=$==="gpu"&&s!==null;c.textContent=u?"Scene: Courtyard":"Scene: Mega-Map";const r=i?"⚡ GPU-COMPUTE":$==="tri2d"?"TRI-2D":$==="3d"?"3D":"2D-INST";if(f.textContent=r,f.classList.toggle("gpu-accent",i),hi.textContent=`Mode: ${r}`,hi.classList.toggle("active",$==="tri2d"||i),hi.classList.toggle("gpu-accent",i),Qi.style.display=i?"inline-block":"none",Ji.style.display=i?"inline-block":"none",ts.style.display=i?"inline-block":"none",pi.style.display=i?"inline-block":"none",oa.style.display=i?"inline-block":"none",es.style.display=i?"inline-block":"none",is.style.display=i?"inline-block":"none",ss.style.display=i?"inline-block":"none",as.style.display=i?"inline-block":"none",rs.style.display=i?"inline-block":"none",_i.style.display=i?"inline-block":"none",os.style.display=i?"inline-block":"none",ns.style.display=i?"inline-block":"none",ls.style.display=i?"inline-block":"none",i&&s){const d=s.tier,_=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(d.wx*d.wy*d.wz*.2/1e6)}M`;Qi.textContent=`${d.wx}×${d.wy}×${d.wz} (${_} Vox)`,es.textContent=`Volume: ${d.label}`,Ji.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,is.textContent=`FX: ${s.fxPreset.label}`,ts.textContent=`Time: ${s.todLabel}`,ss.textContent=`Time: ${s.todLabel}`,as.textContent=`Weather: ${s.weatherLabel}`,rs.textContent=`Map: ${s.mapLabel}`,pi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,pi.classList.toggle("active",s.isTacticalOn),_i.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,_i.classList.toggle("active",s.isTacticalOn),os.textContent=`Element: ${s.elementPreset.label}`;const C=s.getBloodHud();ns.textContent=C?`End Turn (R${C.round})`:"End Turn",ls.textContent=`Clear Craters (${s.lastStats.craterCount})`,us.textContent="Blast Crater!",hs.textContent="Run GPU Ceiling Bench"}else us.textContent="Crater!",hs.textContent="Run A/B Bench";const g=(2.704*j*j).toFixed(1);mi.style.display=u||i?"none":"inline-block",mi.textContent=`World: ${j}x${j} (${g}M)`,mi.classList.toggle("active",j>1),cs.style.display=i?"none":"inline-block",cs.textContent=`Turn 90° (${z[ct]} ${ct*90}°)`,Oe.style.display=i?"none":"inline-block",Oe.textContent=`Cache: ${qt?"ON":"OFF"}`,Oe.classList.toggle("active",qt),Ve.style.display=i?"none":"inline-block",Ve.textContent=`Grid: ${Ee?"ON":"OFF"}`,Ve.classList.toggle("active",Ee),$e.style.display=i?"none":"inline-block",$e.textContent=`Props: ${ee?"ON":"OFF"}`,$e.classList.toggle("active",ee);const v=u?At.length+ge.length:j>1?lt:Math.min(lt,100);fs.textContent=u?`Chars: ${v}`:`Knights: ${v}`,fs.style.display=u||i?"none":"inline-block",gi.style.display=i?"none":"inline-block",gi.textContent=`Lights: ${ie}`,bi.style.display=i?"none":"inline-block",bi.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][xt]}`;const b=i?wt==="mega"?"Full Vista":wt==="wide"?"Citadel":"Close-Up":u?wt==="mega"?"Overview":wt==="wide"?"Arena":"Close-Up":wt==="mega"?"Mega":wt==="wide"?"Wide":"Hero";ds.textContent=`View: ${b}`,ds.classList.toggle("active",wt!==(u?"wide":"hero"))}function vi(i,r=.46){if(wt=i,$==="gpu"&&s){const g=s.tier;L.camX=g.wx*.5,L.camZ=g.wz*.5,te=i==="hero"?g.wx*.24:i==="wide"?g.wx*.48:g.wx*.92,Y();return}Zi=rt,ui=i==="mega"?Ks():i==="wide"?$i:Vi,Ft=ui,sa.copy(_t),di.copy(i==="mega"?j>1?Gi(j):We:i==="wide"?u?We:F:jt),Gt.copy(di),Yt=0,ia=r,ae=!0,Y()}function na(){const i=["hero","wide","mega"],r=i[(i.indexOf(wt)+1)%i.length];vi(r,.48)}function oe(i,r=.36){ct=(i%4+4)%4,ni=ct*(Math.PI*.5),ta=yt,Xi=ka(ni,yt),Yi=Bt,Math.abs(Xi)<.002&&Math.abs(Bt-he)<.002?(yt=ni,Bt=he,se=!1,Xt=!1,ze=1,Tt(!1),Pt.invalidateCache()):(se=!0,Xt=!0,ze=0,ea=r,Tt(!0,`Aligning to ${z[ct]} (${ct*90}°) isometric…`)),Y()}function ms(){const i=[];if(s&&i.push("gpu"),i.push("tri2d","3d"),O&&i.push("2d"),$=i[(i.indexOf($)+1)%i.length],$==="tri2d"){const r=(Math.round(yt/(Math.PI*.5))%4+4)%4;oe(r,.34)}else se=!1,Xt=!1,Tt(!1);gt(),Y()}function Ce(i){if($==="gpu"&&s){const r=s.tier.wx*1.15;te=Math.max(48,Math.min(r,te*i)),wt=te>s.tier.wx*.68?"mega":te>s.tier.wx*.34?"wide":"hero",Y();return}ae=!1,Ft=Math.max(60,Math.min(Da(),Ft*i)),wt=u?Ft>340?"mega":Ft>180?"wide":"hero":Ft>740?"mega":Ft>320?"wide":"hero",Y()}function la(i){const r=j>1?Fi(j):R;i.x=Math.max(T.x-60,Math.min(r.x+60,i.x)),i.z=Math.max(T.z-60,Math.min(r.z+60,i.z))}function xs(){s&&(s.cycleTier(),Js(),Y())}function gs(){s&&(s.cycleFxPreset(),Nt=0,Y())}function ca(i,r,g=22){s&&(s.addCrater(i,r,g*(s.tier.wx/512),Et),ri=i,oi=r,Nt=0,vt=!0,Y())}function bs(){s&&(s.clearCraters(),vt=!0,Y())}function vs(){if($==="gpu"&&s){ca(L.camX,L.camZ,24);return}Ea()}c.onclick=()=>{const i=u?"mega":"courtyard";window.location.search=`?scene=${i}`},f.onclick=ms,hi.onclick=ms,Qi.onclick=xs,es.onclick=xs,Ji.onclick=gs,is.onclick=gs;const ws=()=>{s&&(s.cycleTod(),Y())},ua=()=>{s&&(s.cycleWeather(),vt=!0,Y())},da=()=>{s&&(s.cycleMap(),vt=!0,Y())},ys=()=>{s&&(s.toggleTactics(),Y())},fa=()=>{s&&(s.cycleElement(),Y())},ha=()=>{s&&(s.nextTurn(Et),vt=!0,Y())},Ka=()=>{s&&s.undo()&&(vt=!0,Y())};ts.onclick=ws,ss.onclick=ws,as.onclick=ua,rs.onclick=da,pi.onclick=ys,_i.onclick=ys,os.onclick=fa,ns.onclick=ha,ls.onclick=bs,oa.onclick=()=>{ps(!0),ji()},mi.onclick=()=>{j=j%Ke+1,Pt.invalidateCache(),gt(),Y()},xi.onclick=()=>ps(e.classList.contains("collapsed")),cs.onclick=()=>oe(ct+1,.36),qa.onclick=()=>{$==="gpu"?St?Jt($t-1,.34):L.yaw-=Math.PI*.25:oe(ct-1,.36)},Xa.onclick=()=>{$==="gpu"?St?Jt($t+1,.34):L.yaw+=Math.PI*.25:oe(ct+1,.36)},p.onclick=()=>{$==="gpu"?St?Jt($t+1,.34):L.yaw+=Math.PI*.25:oe(ct+1,.36)},Ya.onclick=()=>Ce(.76),Za.onclick=()=>Ce(1.3),Oe.onclick=()=>{qt=!qt,Pt.invalidateCache(),Y()},Ve.onclick=()=>{Ee=!Ee,gt(),Y()},$e.onclick=()=>{ee=!ee,gt(),Y()},us.onclick=vs,ds.onclick=na,fs.onclick=()=>{const i=[3,100,200,500,1e3];lt=i[(i.indexOf(lt)+1)%i.length],lt>200&&j<3&&(j=4),gt(),Y()},gi.onclick=()=>{const i=[1,4,8];ie=i[(i.indexOf(ie)+1)%i.length],gt(),Y()},bi.onclick=()=>{xt=(xt+1)%4,gt(),Y()},hs.onclick=()=>{ps(!0),ji()};const ht=new Set;window.addEventListener("blur",()=>ht.clear()),window.addEventListener("keyup",i=>ht.delete(i.key.toLowerCase())),window.addEventListener("keydown",i=>{const r=i.key.toLowerCase();if(ht.add(r),!i.repeat)if(r==="m")ms();else if(r==="h")xi.click();else if(r==="t"&&$==="gpu")xs();else if(r==="q")$==="gpu"?St?Jt($t-1,.34):L.yaw-=Math.PI*.25:oe(ct-1,.36);else if(r==="e")$==="gpu"?St?Jt($t+1,.34):L.yaw+=Math.PI*.25:oe(ct+1,.36);else if(r==="i"&&$==="gpu"&&s){if(St=!St,St){const g=(Math.round((L.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(g,.34)}else Qt=!1,fe=!1,Tt(!1);Y()}else r==="c"?$==="gpu"&&s?bs():Oe.click():r==="b"?$==="gpu"&&s?da():Ve.click():r==="n"&&$==="gpu"&&s?ws():r==="k"&&$==="gpu"&&s?fa():r==="enter"&&$==="gpu"&&s?ha():r==="u"&&$==="gpu"&&s?Ka():r==="tab"&&$==="gpu"&&s?(i.preventDefault(),ys()):r==="p"?$e.click():r==="x"?vs():r==="1"?(lt=3,gt(),Y()):r==="2"?(lt=100,gt(),Y()):r==="3"?(lt=500,gt(),Y()):r==="4"?(lt=1e3,j<3&&(j=4),gt(),Y()):r==="l"?gi.click():r==="v"?$==="gpu"&&s?ua():bi.click():r===" "?(i.preventDefault(),De=!De):r==="r"?vi("hero",.44):r==="f"?$==="gpu"?gs():vi("wide",.44):r==="g"?$==="gpu"&&s?(s.toggleTriGridLines(),Y()):vi("mega",.48):r==="+"||r==="="?Ce(.8):(r==="-"||r==="_")&&Ce(1.25)});const Rt=new Map;let wi=0,yi=!1;const pa=i=>{i.addEventListener("contextmenu",g=>g.preventDefault()),i.addEventListener("dblclick",()=>{$==="gpu"?vs():na()}),i.addEventListener("pointerdown",g=>{Rt.set(g.pointerId,{x:g.clientX,y:g.clientY,startX:g.clientX,startY:g.clientY,btn:g.button}),i.setPointerCapture(g.pointerId),i.classList.add("dragging"),Rt.size>=2&&(yi=!0),Xt&&(Xt=!1,Tt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),fe&&(fe=!1,Tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),i.addEventListener("pointerleave",()=>{$==="gpu"&&s&&s.setCursor(0,0,!1)}),i.addEventListener("pointermove",g=>{if($==="gpu"&&s&&i===D){const _=g.clientX/Math.max(1,window.innerWidth)*2-1,C=1-g.clientY/Math.max(1,window.innerHeight)*2,[H,E]=s.screenToGround(L,_,C,34);s.setCursor(H,E,!0)}const v=Rt.get(g.pointerId);if(!v)return;const b=g.clientX-v.x,d=g.clientY-v.y;if(v.x=g.clientX,v.y=g.clientY,Rt.size===1&&!yi){const _=Math.hypot(g.clientX-v.startX,g.clientY-v.startY),C=v.btn===2||g.shiftKey||$==="2d";if($==="gpu"&&s){if(C){const H=-Math.sin(L.yaw),E=Math.cos(L.yaw),N=Math.cos(L.yaw),Z=Math.sin(L.yaw),at=L.orthoH*.0014;L.camX=Math.max(0,Math.min(s.tier.wx,L.camX-b*H*at+d*N*at)),L.camZ=Math.max(0,Math.min(s.tier.wz,L.camZ-b*E*at+d*Z*at))}else St&&_>4&&!Qt&&(Qt=!0,Tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),L.yaw=(L.yaw+b*.0065+Math.PI*2)%(Math.PI*2),L.pitch=Math.max(.18,Math.min(1.42,L.pitch+d*.0055));return}if(C){ae=!1;const H=new U(mt.matrixWorld.elements[0],0,mt.matrixWorld.elements[2]).normalize(),E=new U(-H.z,0,H.x),N=rt*.0014;Gt.addScaledVector(H,-b*N),Gt.addScaledVector(E,d*N),la(Gt)}else $==="tri2d"&&_>4&&!se&&(se=!0,Tt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),yt=(yt-b*.0065+Math.PI*2)%(Math.PI*2),Bt=Math.max(Ha,Math.min(Oa,Bt+d*.0055))}else if(Rt.size===2){ae=!1;const _=Array.from(Rt.values()),C=Math.hypot(_[0].x-_[1].x,_[0].y-_[1].y);wi>0&&Ce(wi/Math.max(10,C)),wi=C}});const r=g=>{const v=Rt.get(g.pointerId);if(g.type==="pointerup"&&v&&$==="gpu"&&s&&i===D&&v.btn===0&&!yi&&Rt.size===1&&Math.hypot(g.clientX-v.startX,g.clientY-v.startY)<=5){const b=g.clientX/Math.max(1,window.innerWidth)*2-1,d=1-g.clientY/Math.max(1,window.innerHeight)*2,[_,C]=s.screenToGround(L,b,d,34);s.isTacticalOn&&g.shiftKey?s.commandMoveToWorld(_,C):ca(_,C,22)}else if(g.type==="pointerup"&&v&&$==="gpu"&&s&&i===D&&v.btn===2&&s.isTacticalOn&&Math.hypot(g.clientX-v.startX,g.clientY-v.startY)<=5){const b=g.clientX/Math.max(1,window.innerWidth)*2-1,d=1-g.clientY/Math.max(1,window.innerHeight)*2,[_,C]=s.screenToGround(L,b,d,34);s.commandMoveToWorld(_,C)}if(Rt.delete(g.pointerId),Rt.size<2&&(wi=0),Rt.size===0){if(i.classList.remove("dragging"),yi=!1,se&&$==="tri2d"){const b=(Math.round(yt/(Math.PI*.5))%4+4)%4;oe(b,.36)}if(Qt&&St&&$==="gpu"){const b=(Math.round((L.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(b,.34)}}};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("wheel",g=>{g.preventDefault();const v=Math.exp(Math.max(-120,Math.min(120,g.deltaY))*.0012);Ce(v)},{passive:!1})};pa(W.domElement),pa(D),window.addEventListener("resize",()=>{W.setSize(window.innerWidth,window.innerHeight),Pt.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>$,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:i=>i==="gpu"&&!s?!1:($=i,gt(),Y(),!0),setTier:i=>{if(!s)return!1;const r=s.setTierById(i);return r&&(Js(),Y()),r},setFx:i=>{s&&(s.setFxPreset(i),Nt=1.2,vt=!0,Y())},addCrater:(i,r,g)=>{if(!s)return;const v=i??L.camX,b=r??L.camZ;s.addCrater(v,b,g??22*(s.tier.wx/512),Et),ri=v,oi=b,Nt=0,vt=!0,Y()},clearCraters:()=>{bs()},setTod:i=>{s&&(s.setTod(i),Y())},setWeather:i=>{s&&(s.setWeather(i),vt=!0,Y())},setMap:i=>{s&&(s.setMap(i),vt=!0,Y())},setTactics:i=>{s&&(s.setTactics(i),Y())},setElement:i=>{s&&(s.setElementCode(i),Y())},nextTurn:()=>{if(!s)return 0;const i=s.nextTurn(Et);return vt=!0,Y(),i},undo:()=>{if(!s)return!1;const i=s.undo();return i&&(vt=!0,Y()),i},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,moveUnit:(i,r)=>s?s.commandMoveToWorld(i,r):!1,setWorldGrid:i=>{j=Math.max(1,Math.min(Ke,i)),gt(),Y()},setTriGrid:i=>{s&&s.setTriGridEnabled(i)},setTriGridLines:i=>{s&&s.setTriGridLines(i)},setIsoSnap:i=>{if(St=i,i){const r=(Math.round((L.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(r,.01)}},setGpuOrthoH:i=>{L.orthoH=i,te=i},getTriInfo:()=>(s==null?void 0:s.triRenderInfo)??null,runBench:()=>ji()},gt(),Y(),_s(),V.style.display="none",t.style.display="flex",a.style.display="flex";let _a=performance.now();function ma(i){if(requestAnimationFrame(ma),He)return;const r=Math.min(.1,(i-_a)/1e3);if(_a=i,Be=Be*.9+r*1e3*.1,$==="gpu"&&s){const Q=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),nt=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0),st=s.tier;if(Q!==0||nt!==0){const Te=-Math.sin(L.yaw),Qa=Math.cos(L.yaw),Ja=Math.cos(L.yaw),tr=Math.sin(L.yaw),xa=L.orthoH*.85*r;L.camX=Math.max(0,Math.min(st.wx,L.camX+(Q*Te-nt*Ja)*xa)),L.camZ=Math.max(0,Math.min(st.wz,L.camZ+(Q*Qa-nt*tr)*xa))}if(L.orthoH+=(te-L.orthoH)*(1-Math.exp(-14*r)),fe){ye=Math.min(1,ye+r/Math.max(.05,Qs));const Te=1-Math.pow(1-ye,3);L.yaw=(js+Ni*Te+Math.PI*2)%(Math.PI*2),L.pitch=qi+(we-qi)*Te,ye>=1&&(L.yaw=ai,L.pitch=we,fe=!1,Qt=!1,Tt(!1))}if(De){Et+=r,Nt+=r;const Te=4.2*(st.wx/512);Nt>Te&&(Nt=0)}const Ct=15+Nt*78,dt=Le===0||vt||De&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF"||s.lastStats.craterCount>0||s.hasActiveFluid);vt=!1;const Zt=Le===0||Le%30===0;s.renderFrame(L,Et,r,ri,oi,Ct,1,dt,Zt),Le++,_s();const J=Math.round(1e3/Math.max(.1,Be));l.textContent=`${J} FPS`;const zt=s.lastStats,Mt=s.getResolution(),zs=zt.solidVoxels>0?`${(zt.solidVoxels/1e6).toFixed(2)}M`:`${(zt.totalCells*.2/1e6).toFixed(1)}M`,Bs=zt.stampedVoxels>0?`${(zt.stampedVoxels/1e6).toFixed(2)}M`:"—",Ms=zt.fxVoxels>0?`${(zt.fxVoxels/1e3).toFixed(0)}k`:"—";Le%30===1&&Y();const et=s.getBloodHud(),Pe=et?(et.collapsedMask&1)+(et.collapsedMask>>1&1)+(et.collapsedMask>>2&1)+(et.collapsedMask>>3&1)+(et.collapsedMask>>4&1)+(et.collapsedMask>>5&1)+(et.collapsedMask>>6&1)+(et.collapsedMask>>7&1)+(et.collapsedMask>>8&1)+(et.collapsedMask>>9&1)+(et.collapsedMask>>10&1)+(et.collapsedMask>>11&1):0,ks=et?`🩸 BLOOD WASM ENGINE: R${et.round}  |  TimeGauge: ${et.playerGauge}/${et.playerMax}  |  Vanguard: ${et.aliveHeroes}v${et.aliveEnemies}  |  Elem: ${s.elementPreset.label}`+(s.previewDamage>0?`  |  Hover Dmg: ${s.previewDamage}`:"")+(et.lastChainTiles>0?`  |  ⚡Chained ${et.lastChainTiles} tiles`:"")+(et.lastBridgesForged>0?`  |  🌉Forged ${et.lastBridgesForged} Bridges`:"")+(Pe>0?`  |  🏚️Collapsed ${Pe}`:"")+(et.lastAiActions>0?`  |  ⚔️AI: ${et.lastAiActions}`:"")+(et.undoDepth>0?`  |  ↩Undo: ${et.undoDepth}`:"")+`
`:"",Se=s.triRenderInfo,ja=Se.active?`TRI-GRID 1x (${Math.round(Se.cols*Se.rows/1e3)}k tris vs ${Math.round(Mt.w*Mt.h/1e3)}k px)`:Qt?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";o.textContent=`⚡ WEBGPU 6-PASS HDR + ${ja}  |  ${J} FPS (${Be.toFixed(1)} ms)  |  ${Mt.w}×${Mt.h}
`+ks+`Volume: ${st.wx}×${st.wy}×${st.wz} (${(zt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${zs} vox  |  Knights+Str: ${Bs} vox  |  FX: ${Ms}
VRAM: ${zt.vramMiB} MiB (${zt.activeBricks.toLocaleString()}/${zt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${St?"LOCKED":"FREE"}
Drag: 3D Inspect (Snap-Back)  |  [Q/E] Turn 90°  |  [G] Tri-Grid Lines  |  [I] Iso-Snap  |  [Enter] AI Turn  |  [U] Undo  |  [K] Elem  |  [F] FX`+(re?`
${re}`:"");return}const g=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),v=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0);if(g!==0||v!==0){ae=!1;const Q=new U(mt.matrixWorld.elements[0],0,mt.matrixWorld.elements[2]).normalize(),nt=new U(-Q.z,0,Q.x),st=rt*.85*r;Gt.addScaledVector(Q,g*st),Gt.addScaledVector(nt,v*st),la(Gt)}const b=ke();if(ae){Yt=Math.min(1,Yt+r/Math.max(.05,ia));const Q=Yt<.5?4*Yt*Yt*Yt:1-Math.pow(-2*Yt+2,3)/2;rt=Zi+(ui-Zi)*Q,_t.lerpVectors(sa,di,Q),Yt>=1&&(rt=ui,_t.copy(di),ae=!1),pe=ae}else{const Q=1-Math.exp(-15*r),nt=Math.abs(Ft-rt),st=_t.distanceTo(Gt);nt>.12||st>.06?(rt+=(Ft-rt)*Q,_t.lerp(Gt,Q),pe=!0):(rt=Ft,_t.copy(Gt),pe=!1)}if(kt==="1x")ot=0;else if(kt==="2x")ot=1;else if(kt==="4x")ot=2;else{const{b1Lo:Q,b1Hi:nt,b2Lo:st,b2Hi:Ct}=Va();let dt=0;if(rt<=Q)dt=0;else if(rt<nt){const Mt=(rt-Q)/Math.max(1,nt-Q);dt=Mt*Mt*(3-2*Mt)}else if(rt<=st)dt=1;else if(rt<Ct){const Mt=(rt-st)/Math.max(1,Ct-st);dt=1+Mt*Mt*(3-2*Mt)}else dt=2;const Zt=dt<.5?0:dt<1.5?1:2,J=pe?dt:Zt,zt=pe?18:10;ot+=(J-ot)*(1-Math.exp(-zt*r)),Math.abs(ot-J)<.008&&(ot=J)}if(ke()!==b&&gt(),Xt){ze=Math.min(1,ze+r/Math.max(.05,ea));const Q=1-Math.pow(1-ze,3);yt=(ta+Xi*Q+Math.PI*2)%(Math.PI*2),Bt=Yi+(he-Yi)*Q,ze>=1&&(yt=ni,Bt=he,Xt=!1,se=!1,Tt(!1),Pt.invalidateCache())}const d=$==="tri2d"&&(se||Xt);De&&!d&&(Et+=r),Ki(Et,d?0:r,d,!pe),_s();const _=W.info.render,C=Math.round(1e3/Math.max(.1,Be));l.textContent=`${C} FPS`;const H=ke();let E="";if($==="tri2d")if(d){const Q=Math.round(Bt*180/Math.PI),nt=(Math.round(yt/(Math.PI*.5))%4+4)%4;E=Xt?`3D SNAP-BACK -> ${z[ct]} (${ct*90}°, pitch ${Q}°)`:`3D INSPECT (FROZEN) — nearest ${z[nt]}, pitch ${Q}°, ${H}x`}else{const Q=kt==="auto"&&ot>.005&&ot<.995,nt=kt==="auto"&&ot>1.005&&ot<1.995,st=Q?`1x->2x BLEND ${Math.round(ot*100)}%`:nt?`2x->4x BLEND ${Math.round((ot-1)*100)}%`:qt?pe?"GLIDING (LIVE)":Me.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Me.staticBakeMs.toFixed(1)} ms`:"LIVE";E=`TRI-2D (${z[ct]} ${ct*90}°, ${H}x, TriBuf ${Me.texW}x${Me.texH}, ${st})`}else $==="3d"?E=`3D Greedy (${H}x)`:O&&Vt&&(E=`2D Hex Instanced (${Vt.visible?O.fullCount.toLocaleString():O.heroCount.toLocaleString()} static inst)`);const N=u?`${(S.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*j*j).toFixed(1)}M vox (${j}x${j})`,Z=u?`${At.length} anim + ${ge.length} sculpted`:`${j>1?lt:Math.min(lt,100)}`,at=si>0?`  |  Crater: ${Oi.toFixed(1)} ms`:"";o.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${Be.toFixed(1)} ms)  |  ${E}
World: ${N}  |  Chars: ${Z}  |  GPU: ${X}
Draw calls: ${_.calls}  |  Tris: ${(_.triangles/1e6).toFixed(2)}M  |  Load: ${q.toFixed(0)} ms${at}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(re?`
${re}`:"")}requestAnimationFrame(ma)}Dr().catch(V=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${V}`),console.error(V)});
