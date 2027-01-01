var er=Object.defineProperty;var ir=(O,t,i)=>t in O?er(O,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):O[t]=i;var c=(O,t,i)=>ir(O,typeof t!="symbol"?t+"":t,i);import{B as Fs,a as bt,b as Ca,V as A,S as Gs,I as Is,c as Ge,C as ki,O as Ze,P as sr,d as ue,D as Pi,e as Pa,f as ar,G as de,g as rr,h as or,W as Sa,U as Ta,R as Fa,N as Si,i as Ga,j as ce,M as ut,E as ga,k as nr,l as me,m as Wt,T as lr,n as cr,o as ur,p as ba,F as Rs,q as Ra,r as dr,s as fr,t as hr,L as pr,u as va,v as mr,w as _r,x as xr,y as gr,z as br}from"./shaders-O_fiRQwh.js";class Ia{constructor(t){c(this,"dv");c(this,"u8");c(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function Ci(O,t){const i=O.u32(),a=[];let o=0;for(let n=0;n<i;n++){const l=O.i32(),f=O.i32(),_=O.i32(),x=O.u32();o+=x;const m=O.bytes(x*16),h=x*4,B=new Uint8Array(h*3),M=new Uint8Array(h),y=new Uint8Array(h*3),P=h>65535?new Uint32Array(x*6):new Uint16Array(x*6);let w=255,k=255,I=255,z=0,d=0,s=0;for(let L=0;L<x;L++){const V=L*16,Y=L*4,H=Y*3,K=m[V+12],it=m[V+13],q=m[V+14],S=m[V+15];for(let R=0;R<4;R++){const F=m[V+R*3],tt=m[V+R*3+1],pt=m[V+R*3+2];B[H+R*3]=F,B[H+R*3+1]=tt,B[H+R*3+2]=pt,F<w&&(w=F),tt<k&&(k=tt),pt<I&&(I=pt),F>z&&(z=F),tt>d&&(d=tt),pt>s&&(s=pt),M[Y+R]=K,y[H+R*3]=it,y[H+R*3+1]=q,y[H+R*3+2]=S}const T=L*6;P[T]=Y,P[T+1]=Y+2,P[T+2]=Y+1,P[T+3]=Y,P[T+4]=Y+3,P[T+5]=Y+2}const G=new Fs;G.setAttribute("aPos",new bt(B,3,!1)),G.setAttribute("aFaceId",new bt(M,1,!1)),G.setAttribute("aColor",new bt(y,3,!0)),G.setIndex(new bt(P,1)),G.boundingBox=new Ca(new A(w*t,k*t,I*t),new A(z*t,d*t,s*t)),G.boundingSphere=new Gs,G.boundingBox.getBoundingSphere(G.boundingSphere),a.push({origin:[l,f,_],quads:x,geometry:G})}return{chunks:a,totalQuads:o}}function Fe(O,t){const{chunks:i}=Ci(O,t);if(i.length===0){const M=new Fs;return M.boundingSphere=new Gs(new A,1),M}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let a=0,o=0;for(const M of i)a+=M.geometry.getAttribute("aPos").count,o+=M.geometry.getIndex().count;const n=new Float32Array(a*3),l=new Uint8Array(a),f=new Uint8Array(a*3),_=new Uint32Array(o);let x=0,m=0;const h=1/t;for(const M of i){const y=M.origin[0]*h,D=M.origin[1]*h,P=M.origin[2]*h,w=M.geometry.getAttribute("aPos").array,k=M.geometry.getAttribute("aFaceId").array,I=M.geometry.getAttribute("aColor").array,z=M.geometry.getIndex().array,d=k.length;for(let s=0;s<d;s++)n[(x+s)*3]=w[s*3]+y,n[(x+s)*3+1]=w[s*3+1]+D,n[(x+s)*3+2]=w[s*3+2]+P,l[x+s]=k[s],f[(x+s)*3]=I[s*3],f[(x+s)*3+1]=I[s*3+1],f[(x+s)*3+2]=I[s*3+2];for(let s=0;s<z.length;s++)_[m+s]=z[s]+x;x+=d,m+=z.length,M.geometry.dispose()}const B=new Fs;return B.setAttribute("aPos",new bt(n,3,!1)),B.setAttribute("aFaceId",new bt(l,1,!1)),B.setAttribute("aColor",new bt(f,3,!0)),B.setIndex(new bt(_,1)),B.boundingBox=new Ca(new A(-40,0,-40),new A(40,80,40)),B.boundingSphere=new Gs(new A(0,36,0),64),B}async function Aa(O){const t=await fetch(`${O}.gz`);if(t.ok){const a=await t.arrayBuffer(),o=new Uint8Array(a);if(o.length>=2&&o[0]===31&&o[1]===139&&typeof DecompressionStream<"u"){const n=new DecompressionStream("gzip"),l=new Response(a).body.pipeThrough(n);return await new Response(l).arrayBuffer()}return a}const i=await fetch(O);if(!i.ok)throw new Error(`Failed to fetch ${O}: ${i.status}`);return await i.arrayBuffer()}async function vr(O){const t=await Aa(O),i=new Ia(t),a=i.u32(),o=i.bytes(a),n=(4-a%4)%4;i.off+=n;const l=JSON.parse(new TextDecoder().decode(o)),f=Ci(i,1),_=Ci(i,2),x=!!l.has_4x,m=x?Ci(i,4):{chunks:_.chunks,totalQuads:_.totalQuads},h=i.u32(),B=[],M=[],y=[];for(let P=0;P<h;P++){const w=i.u32(),k=[],I=[],z=[];for(let d=0;d<w;d++){k.push(Fe(i,1));const s=Fe(i,2);I.push(s),z.push(x?Fe(i,4):s)}B.push(k),M.push(I),y.push(z)}const D=[];if(l.sculpted_chars&&l.sculpted_chars.length>0&&i.off<t.byteLength){const P=i.u32();for(let w=0;w<P;w++){const k=Fe(i,1),I=Fe(i,2),z=Fe(i,4);D.push({g1x:k,g2x:I,g4x:z})}}return{meta:l,static1x:f.chunks,static2x:_.chunks,static4x:m.chunks,knights1x:B,knights2x:M,knights4x:y,sculpted:D,stats:{chunks1x:f.chunks.length,quads1x:f.totalQuads,chunks2x:_.chunks.length,quads2x:_.totalQuads,chunks4x:m.chunks.length,quads4x:m.totalQuads,bytes3d:t.byteLength}}}function wr(){const O=17.320508,t=10,i=20,a=[0,0],o=[0,i],n=[O,t],l=[O,-t],f=[0,-i],_=[-O,-t],x=[-O,t],m=[a,n,o,x,a,n,l,f,a,f,_,x],h=[0,0,0,0,1,1,1,1,3,3,3,3],B=new Float32Array(24);for(let y=0;y<12;y++)B[y*2]=m[y][0],B[y*2+1]=m[y][1];const M=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:B,faceIds:new Float32Array(h),indices:M}}const Cs=wr();function Ps(O){const t=O.u32(),i=O.bytes(t*12),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=new Int16Array(t*4),n=new Uint8Array(t*4);for(let f=0;f<t;f++){const _=f*12,x=f*4;o[x]=a.getInt16(_,!0),o[x+1]=a.getInt16(_+2,!0),o[x+2]=a.getInt16(_+4,!0),o[x+3]=a.getUint16(_+6,!0),n[x]=i[_+8],n[x+1]=i[_+9],n[x+2]=i[_+10],n[x+3]=i[_+11]}const l=new Is;return l.setAttribute("aStampPos",new bt(Cs.stampPos,2)),l.setAttribute("aFaceId",new bt(Cs.faceIds,1)),l.setIndex(new bt(Cs.indices,1)),l.setAttribute("aVoxel",new Ge(o,4,!1)),l.setAttribute("aColor",new Ge(n,4,!0)),l.instanceCount=t,{geo:l,count:t}}async function yr(O){const t=await Aa(O),i=new Ia(t),a=Ps(i),o=Ps(i),n=i.u32(),l=[];for(let f=0;f<n;f++){const _=i.u32(),x=[];for(let m=0;m<_;m++)x.push(Ps(i).geo);l.push(x)}return{heroStatic:a.geo,fullStatic:o.geo,heroCount:a.count,fullCount:o.count,knights:l,bytes2d:t.byteLength}}const zi=2048,Bi=1024,Dt=256,Kt=128,wa=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],ya=[new A(0,1,0),new A(0,1,0),new A(0,0,-1),new A(0,0,1),new A(0,1,0),new A(0,1,0)];function Mi(O,t){const i=new Sa(O,t,{minFilter:Si,magFilter:Si,format:Fa,type:Ta,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=Ga,i}class zr{constructor(t,i,a){c(this,"keyStaticRT");c(this,"keyDynRT");c(this,"plStaticAtlasRT");c(this,"plDynAtlasRT");c(this,"keyCam");c(this,"keyOrthoSize");c(this,"keyViewMat");c(this,"plCam");c(this,"orthoMat1x");c(this,"orthoMat2x");c(this,"orthoMat4x");c(this,"pointMat1x");c(this,"pointMat2x");c(this,"pointMat4x");c(this,"clearColor",new ki(1,1,0));this.keyStaticRT=Mi(zi,zi),this.keyDynRT=Mi(Bi,Bi),this.plStaticAtlasRT=Mi(Dt*8,Dt*6),this.plDynAtlasRT=Mi(Kt*6,Kt);const o=new A().addVectors(t,i).multiplyScalar(.5),n=new A().subVectors(i,t);this.keyOrthoSize=Math.max(n.x,n.y,n.z)*1.15;const l=this.keyOrthoSize*.5,f=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ze(-l,l,l,-l,10,f*2.6),this.keyCam.position.copy(o).addScaledVector(a,f),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(o),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new sr(90,1,1,220);const _=m=>new ue({glslVersion:de,vertexShader:ar,fragmentShader:Pa,uniforms:{uStride:{value:m}},side:Pi}),x=m=>new ue({glslVersion:de,vertexShader:or,fragmentShader:rr,uniforms:{uStride:{value:m},uLightOrigin:{value:new A}},side:Pi});this.orthoMat1x=_(1),this.orthoMat2x=_(2),this.orthoMat4x=_(4),this.pointMat1x=x(1),this.pointMat2x=x(2),this.pointMat4x=x(4)}bakeStatic(t,i,a,o=1){const n=performance.now(),l=t.getClearColor(new ki),f=t.getClearAlpha();i.overrideMaterial=o===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,zi,zi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const _=o===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=_,this.plStaticAtlasRT.viewport.set(0,0,Dt*8,Dt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let x=0;x<Math.min(8,a.length);x++){const m=a[x],h=new A(m.pos[0],m.pos[1],m.pos[2]);_.uniforms.uLightOrigin.value.copy(h),this.plCam.far=m.radius+8,this.plCam.updateProjectionMatrix();for(let B=0;B<6;B++){this.plCam.position.copy(h),this.plCam.up.copy(ya[B]),this.plCam.lookAt(h.clone().add(wa[B])),this.plCam.updateMatrixWorld(!0);const M=x*Dt,y=B*Dt;this.plStaticAtlasRT.viewport.set(M,y,Dt,Dt),this.plStaticAtlasRT.scissor.set(M,y,Dt,Dt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,f),performance.now()-n}updateDynamic(t,i,a,o,n){const l=t.getClearColor(new ki),f=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,Bi,Bi),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const _=n===4?this.pointMat4x:n===2?this.pointMat2x:this.pointMat1x,x=new A(o.pos[0],o.pos[1],o.pos[2]);_.uniforms.uLightOrigin.value.copy(x),a.overrideMaterial=_,this.plDynAtlasRT.viewport.set(0,0,Kt*6,Kt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=o.radius+8,this.plCam.updateProjectionMatrix();for(let m=0;m<6;m++){this.plCam.position.copy(x),this.plCam.up.copy(ya[m]),this.plCam.lookAt(x.clone().add(wa[m])),this.plCam.updateMatrixWorld(!0);const h=m*Kt;this.plDynAtlasRT.viewport.set(h,0,Kt,Kt),this.plDynAtlasRT.scissor.set(h,0,Kt,Kt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,f)}}const ne=Math.SQRT2,le=Math.sqrt(6);class Br{constructor(){c(this,"staticTriRT");c(this,"triRT");c(this,"blendTriRT");c(this,"triCam",new Ze(-100,100,100,-100,10,2500));c(this,"quadScene",new me);c(this,"quadCam",new Ze(-1,1,1,-1,0,1));c(this,"quadMat");c(this,"lastCacheKey","");c(this,"texW",64);c(this,"texH",64);c(this,"blendTexW",64);c(this,"blendTexH",64);c(this,"lastStaticBakeMs",0);c(this,"uCenter",0);c(this,"vCenter",0);c(this,"uHalf",10);c(this,"vHalf",10);c(this,"c0",0);c(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ue({glslVersion:de,vertexShader:cr,fragmentShader:lr,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Wt},uLatticeHalf:{value:new Wt},uGridOrigin:{value:new Wt},uTexSize:{value:new Wt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Wt},uLatticeHalfB:{value:new Wt},uGridOriginB:{value:new Wt},uTexSizeB:{value:new Wt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new ut(new ur(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Sa(t,i,{minFilter:Si,magFilter:Si,format:Fa,type:Ta,colorSpace:Ga,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,a,o,n,l){const f=t.matrixWorld.elements,_=new A(f[0],f[1],f[2]).normalize(),x=new A(f[4],f[5],f[6]).normalize(),m=a*.5,h=m*o;this.uCenter=i.dot(_)*ne/l,this.vCenter=i.dot(x)*le/l,this.uHalf=h*ne/l,this.vHalf=m*le/l,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const B=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const M=Math.ceil(this.vCenter+this.vHalf)+2,y=Math.max(4,B-this.c0),D=Math.max(4,M-this.r0),P=Math.min(4096,y*3),w=Math.min(2048,D);this.ensureSize(P,w);const k=this.c0-1/6,I=k+P/3,z=this.r0-.5,d=z+w;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(k-this.uCenter)*l/ne,this.triCam.right=(I-this.uCenter)*l/ne,this.triCam.bottom=(z-this.vCenter)*l/le,this.triCam.top=(d-this.vCenter)*l/le,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${n}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${l}`}render(t,i,a,o,n,l,f,_,x){let m=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,f){if(l!==this.lastCacheKey){const M=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-M,this.lastCacheKey=l,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else m=!0;const h=t.properties.get(this.staticTriRT),B=t.properties.get(this.triRT);h.__webglFramebuffer&&B.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,h.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(o,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(o,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,_,x),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:m,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,a,o,n,l,f,_,x,m,h,B,M,y,D){M(m),this.configureForCamera(i,a,o,n,l,m),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(x,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(_,this.triCam);const P=this.texW,w=this.texH;M(h);const k=i.matrixWorld.elements,I=new A(k[0],k[1],k[2]).normalize(),z=new A(k[4],k[5],k[6]).normalize(),d=o*.5,s=d*n,G=a.dot(I)*ne/h,L=a.dot(z)*le/h,V=s*ne/h,Y=d*le/h,H=Math.floor(G-V)-2,K=Math.ceil(G+V)+2,it=Math.floor(L-Y)-2,q=Math.ceil(L+Y)+2,S=Math.min(4096,Math.max(4,K-H)*3),T=Math.min(2048,Math.max(4,q-it));(S!==this.blendTexW||T!==this.blendTexH)&&(this.blendTexW=S,this.blendTexH=T,this.blendTriRT.setSize(S,T));const R=H-1/6,F=R+S/3,tt=it-.5,pt=tt+T;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(R-G)*h/ne,this.triCam.right=(F-G)*h/ne,this.triCam.bottom=(tt-L)*h/le,this.triCam.top=(pt-L)*h/le,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,S,T),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(x,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(_,this.triCam),this.quadMat.uniforms.uLodMix.value=B,this.quadMat.uniforms.uLatticeCenterB.value.set(G,L),this.quadMat.uniforms.uLatticeHalfB.value.set(V,Y),this.quadMat.uniforms.uGridOriginB.value.set(H,it),this.quadMat.uniforms.uTexSizeB.value.set(S,T),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,y,D),t.render(this.quadScene,this.quadCam),{texW:P,texH:w,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function Ua(){const O=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),a=new Uint16Array(36);let o=0,n=0;for(const l of O){const f=o;for(const _ of l.v)t[o*3]=_[0],t[o*3+1]=_[1],t[o*3+2]=_[2],i[o]=l.fid,o++;a[n++]=f,a[n++]=f+1,a[n++]=f+2,a[n++]=f,a[n++]=f+2,a[n++]=f+3}return{position:t,faceId:i,index:a}}function Ne(O,t=.68){const i=[],a=[],o=new Set;for(const f of O){const _=Math.max(1,Math.ceil(f.sx/t)),x=Math.max(1,Math.ceil(f.sy/t)),m=Math.max(1,Math.ceil(f.sz/t));for(let h=0;h<_;h++)for(let B=0;B<x;B++)for(let M=0;M<m;M++){if(!(h===0||h===_-1||B===0||B===x-1||M===0||M===m-1))continue;const D=f.x+(h+.5)/_*f.sx,P=f.y+(B+.5)/x*f.sy,w=f.z+(M+.5)/m*f.sz,k=`${Math.round(D*2)},${Math.round(P*2)},${Math.round(w*2)}`;o.has(k)||(o.add(k),i.push(D,P,w),a.push(f.r,f.g,f.b))}}const n=Ua(),l=new Is;return l.setAttribute("position",new bt(n.position,3)),l.setAttribute("aFaceId",new bt(n.faceId,1)),l.setIndex(new bt(n.index,1)),l.setAttribute("aVoxelLocal",new Ge(new Float32Array(i),3)),l.setAttribute("aVoxelColor",new Ge(new Float32Array(a),3)),l.instanceCount=i.length/3,l}function Mr(O,t,i){const a=new ce,o=new ce,n=q=>{const S={value:new A},T={value:new ba},R={value:1},F={value:1},tt=new ue({glslVersion:de,vertexShader:dr,fragmentShader:Ra,uniforms:{...i,uPropPos:S,uPropRot:T,uPropScale:R,uVoxSize:F,uEmissive:{value:q}},side:Rs}),pt=new ue({glslVersion:de,vertexShader:fr,fragmentShader:Pa,uniforms:{uPropPos:S,uPropRot:T,uPropScale:R,uVoxSize:F},side:Pi});return{mainMat:tt,shadowMat:pt,posU:S,rotU:T,scaleU:R,voxSizeU:F}},l=Ne([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),f=n(1),_=new ut(l,f.mainMat),x=new ut(l,f.shadowMat);_.frustumCulled=!1,x.frustumCulled=!1;const m=new A(O.x+26,O.y+42,O.z-22);a.add(_),o.add(x);const h=Ne([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),B=n(1),M=new ut(h,B.mainMat),y=new ut(h,B.shadowMat);M.frustumCulled=!1,y.frustumCulled=!1;const D=new A(t.x-10,t.y+18,t.z+10);a.add(M),o.add(y);const P=Ne([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),w=n(0),k=new ut(P,w.mainMat);k.frustumCulled=!1,k.visible=!1,a.add(k);const I=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),z=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),d=[];for(let q=0;q<24;q++){const S=q%3===0,T=n(S?0:1),R=new ut(S?z:I,T.mainMat);R.frustumCulled=!1,R.visible=!1,a.add(R),d.push({mesh:R,mats:T,pos:new A,vel:new A,rot:new ga,rotVel:new A})}let s=99;const G=new ga,L=new nr,V=new ba;function Y(q,S,T,R){G.set(S,T,R),L.makeRotationFromEuler(G),V.setFromMatrix4(L),q.value.copy(V)}function H(q){s=0,w.posU.value.copy(q),k.visible=!0;for(let S=0;S<d.length;S++){const T=d[S],R=S/d.length*Math.PI*2+S%5*.2,F=16+S%7*5;T.pos.copy(q),T.mats.posU.value.copy(q),T.mesh.visible=!0,T.vel.set(Math.cos(R)*F,22+S%6*7,Math.sin(R)*F),T.rot.set(0,0,0),T.rotVel.set(3+S%4,2+S%5,4-S%3)}}function K(q,S,T){if(f.posU.value.set(m.x+Math.cos(q*.35)*14,m.y+Math.sin(q*1.8)*3,m.z+Math.sin(q*.35)*14),Y(f.rotU,Math.sin(q*1.4)*.08,q*.55,Math.cos(q*1.1)*.06),f.voxSizeU.value=T,B.posU.value.set(D.x,D.y+Math.sin(q*2.2)*3.5,D.z),Y(B.rotU,q*.9,q*1.35,q*.65),B.voxSizeU.value=T,s<2.2){s+=S;const R=s<.45?.5+s*3.8:Math.max(.1,2.2-(s-.45)*2.6);k.visible=s<1.25,w.scaleU.value=R,w.voxSizeU.value=T,Y(w.rotU,s*3.2,s*4.7,s*2.1);for(const F of d)F.vel.y-=55*S,F.pos.addScaledVector(F.vel,S),F.mats.posU.value.copy(F.pos),F.rot.x+=F.rotVel.x*S,F.rot.y+=F.rotVel.y*S,F.rot.z+=F.rotVel.z*S,Y(F.mats.rotU,F.rot.x,F.rot.y,F.rot.z),F.mats.scaleU.value=Math.max(.4,1-s/2.6),F.mats.voxSizeU.value=T;if(s>=2.2){k.visible=!1;for(const F of d)F.mesh.visible=!1}}}function it(q){a.visible=q,o.visible=q}return{group:a,shadowGroup:o,update:K,triggerExplosion:H,setVisible:it}}const Ss=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class As{constructor(t,i){c(this,"e");c(this,"handle");c(this,"masksPtr");c(this,"terrainPtr");c(this,"unitsPtr");c(this,"hudPtr");c(this,"assetMetaPtr");c(this,"assetMetaLen",0);c(this,"instOutPtr");c(this,"sumOutPtr");c(this,"lightsOutPtr");c(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(64,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const a=await fetch(t);if(!a.ok)return null;const o=await a.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(o,{}),l=n.exports;return!l.sim_create||!l.blood_alloc?null:new As(l,i)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let o=0;o<i;o++){const n=t[o];a[o*4+0]=n.voxelOffset>>>0,a[o*4+1]=n.voxelCount>>>0,a[o*4+2]=n.originX>>>0,a[o*4+3]=n.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,i){return this.e.sim_command_move(this.handle,t|0,i|0)!==0}castBlast(t,i,a,o){const n=this.e.sim_cast_blast(this.handle,t,i,a,o|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}previewBlast(t,i,a,o){return this.e.sim_preview_blast(this.handle,t,i,a,o|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}undo(){return this.e.sim_undo(this.handle)!==0}packGpuInstances(t,i,a,o,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const l=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,a>>>0,o>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,f=this.e.memory.buffer,_=new Uint32Array(f,this.sumOutPtr,3);return{view:new Uint32Array(f,this.instOutPtr,l*8),count:l,maxVox:_[1]||128,totalVox:_[2]||0}}packGpuLights(t,i,a){return this.e.sim_pack_lights(t>>>0,i>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],isTower:i[o*4+3]>.5});return a}drainAiBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],elemCode:Math.round(i[o*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,a=new Uint32Array(i,this.masksPtr,64);t.set(a,0);const o=new Uint8Array(i,this.terrainPtr,1024);for(let n=0;n<256;n++)t[64+n]=(o[n*4+0]|o[n*4+1]<<8|o[n*4+2]<<16|o[n*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),a=[];for(let o=0;o<t;o++){const n=o*8;a.push({posX:i[n+0],posZ:i[n+1],rot4:Math.round(i[n+2]),team:Math.round(i[n+3]),clipId:Math.round(i[n+4]),chp:Math.round(i[n+5]),mhp:Math.round(i[n+6]),alive:i[n+7]>.5})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,13);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,13);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9],collapsedMask:t[10]>>>0,undoDepth:t[11],lastAiActions:t[12]}}}const za=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ts=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],qe=["Day","Dusk","Night","Dawn"],Xe=["OFF","Rain","Snow","Embers"],Ye=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function kr(O){try{const t=await fetch(O);if(!t.ok)return null;let i;if(O.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const s=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(s)).arrayBuffer()}else i=await t.arrayBuffer();const a=new DataView(i),o=new Uint8Array(i);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const n=a.getUint32(8,!0),l=a.getUint32(12,!0),f=a.getUint32(16,!0),_=a.getUint32(20,!0),x=a.getUint32(24,!0),m=a.getUint32(28,!0);let h=32;const B=n*16,M=o.slice(h,h+B);h+=B;const y=[];for(let s=0;s<l;s++)y.push({voxelOffset:a.getUint32(h,!0),voxelCount:a.getUint32(h+4,!0),width:a.getUint32(h+8,!0),height:a.getUint32(h+12,!0),depth:a.getUint32(h+16,!0),originX:a.getUint32(h+20,!0),originY:a.getUint32(h+24,!0),originZ:a.getUint32(h+28,!0)}),h+=32;const D=f*4,P=o.slice(h,h+D);h+=D;const w=_*8,k=o.slice(h,h+w);h+=w;const I=[];for(let s=0;s<x;s++)I.push({frameCount:a.getUint32(h,!0),fps:a.getUint32(h+4,!0)}),h+=8;const z=x*m*12*16,d=o.slice(h,h+z);return{paletteBytes:M,assets:y,staticVoxelBytes:P,rigVoxelBytes:k,rigVoxelCount:_,clips:I,clipFrameBytes:d}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const Cr=`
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
            let arc = value_noise(xz * 0.38 + vec2<f32>(t * 9.0, -t * 7.5));
            mat = select(select(11u, 32u, arc > 0.38), 35u, arc > 0.64);
            if (mat >= 32u) { col_fx = col_fx + 1u; }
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
    let age = max(0.0, t - cr.w);
    if (age < 3.5 && cr.z > 0.5) {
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
`,Ir=`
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
`,Ar=`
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
`;function Ba(O,t,i,a){return(O&3|(t&255)<<8|(i&255)<<16|(a&255)<<24)>>>0}function Lr(O,t,i){return(O&255|(t&255)<<8|(i&255)<<16)>>>0}class Us{constructor(t,i,a,o,n,l,f,_,x,m,h,B,M,y,D,P,w,k){c(this,"canvas");c(this,"adapterName");c(this,"maxStorageMiB");c(this,"availableTiers");c(this,"hasRealAssets");c(this,"hasBloodWasm");c(this,"device");c(this,"bloodSim");c(this,"context");c(this,"canvasFormat");c(this,"fxPipe");c(this,"fluidPipe");c(this,"stampPipe");c(this,"particlesPipe");c(this,"renderPipe");c(this,"triResolvePipe");c(this,"bloomHPipe");c(this,"bloomVPipe");c(this,"postPipe");c(this,"blitPipe");c(this,"sampler");c(this,"pack");c(this,"uniformBuf");c(this,"fluidSeedUniformBuf");c(this,"fluidBlastUniformBuf");c(this,"fluidStepUniformBuf");c(this,"stampUniformBuf");c(this,"particleHarvestUniformBuf");c(this,"particleStepUniformBuf");c(this,"bloomDimsBuf");c(this,"postUniformBuf");c(this,"statsBuf");c(this,"statsReadBuf");c(this,"paletteBuf");c(this,"staticVoxBuf");c(this,"rigVoxBuf");c(this,"clipFramesBuf");c(this,"instancesBuf");c(this,"lightsBuf");c(this,"cratersBuf");c(this,"particlesBuf");c(this,"tacticalMasksBuf");c(this,"statsZero",new Uint32Array(4));c(this,"statsPending",!1);c(this,"voxelBuf");c(this,"brickBuf");c(this,"heightBuf");c(this,"fluidABuf");c(this,"fluidBBuf");c(this,"hdrTex");c(this,"triHdrTex");c(this,"bloomATex");c(this,"bloomBTex");c(this,"outTex");c(this,"triTexW",0);c(this,"triTexH",0);c(this,"fxBindGroupA");c(this,"fxBindGroupB");c(this,"fluidSeedBG");c(this,"fluidBlastBG_AB");c(this,"fluidBlastBG_BA");c(this,"fluidStepBG_AB");c(this,"fluidStepBG_BA");c(this,"stampBindGroup");c(this,"particlesHarvestBindGroup");c(this,"particlesStepBindGroup");c(this,"renderBindGroup");c(this,"renderTriBindGroup");c(this,"triResolveBindGroup");c(this,"bloomHBindGroup");c(this,"bloomVBindGroup");c(this,"postBindGroup");c(this,"blitBindGroup");c(this,"texW",0);c(this,"texH",0);c(this,"halfW",0);c(this,"halfH",0);c(this,"tierIdx",0);c(this,"fxPresetIdx",0);c(this,"todIdx",0);c(this,"weatherIdx",0);c(this,"mapIdx",0);c(this,"tacticalOn",!1);c(this,"triGridEnabled",!0);c(this,"triGridLines",!1);c(this,"lastTriActive",!1);c(this,"lastTriCols",0);c(this,"lastTriRows",0);c(this,"uniformF32",new Float32Array(40));c(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));c(this,"fluidSeedF32",new Float32Array(12));c(this,"fluidBlastF32",new Float32Array(12));c(this,"fluidStepF32",new Float32Array(12));c(this,"stampUniformU32",new Uint32Array(8));c(this,"particleHarvestF32",new Float32Array(20));c(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));c(this,"particleStepF32",new Float32Array(20));c(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));c(this,"bloomDimsF32",new Float32Array(4));c(this,"postUniformF32",new Float32Array(4));c(this,"instancesBufCpu",new Int32Array(384*8));c(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));c(this,"lightsBufCpu",new Float32Array(128));c(this,"cratersBufCpu",new Float32Array(128));c(this,"tacticalMasksCpu",new Uint32Array(320));c(this,"elemIdx",0);c(this,"hoverPreviewDmg",0);c(this,"craters",[]);c(this,"craterSnapshots",[]);c(this,"craterRing",0);c(this,"collapsedMask",0);c(this,"cursorX",256);c(this,"cursorZ",256);c(this,"cursorActive",!1);c(this,"pendingBurstX",256);c(this,"pendingBurstZ",256);c(this,"pendingBurstRad",24);c(this,"pendingBurstPhase",-1);c(this,"burstRingIdx",0);c(this,"fluidFlip",0);c(this,"fluidNeedsSeed",!0);c(this,"pendingFluidBlast",!1);c(this,"pendingFluidBlastElem",0);c(this,"fluidActiveFrames",90);c(this,"tacUnits",[]);c(this,"selectedUnitIdx",2);c(this,"movePath",[]);c(this,"pathStep",0);c(this,"lastStampedVox",0);c(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=a,this.canvasFormat=o,this.adapterName=n,this.maxStorageMiB=l,this.pack=w,this.bloodSim=k,this.hasRealAssets=w!==null,this.hasBloodWasm=k!==null,this.availableTiers=za.filter(z=>z.vramMiB<=l),this.availableTiers.length===0&&(this.availableTiers=[za[0]]),this.fxPipe=f,this.fluidPipe=_,this.stampPipe=x,this.particlesPipe=m,this.renderPipe=h,this.triResolvePipe=B,this.bloomHPipe=M,this.bloomVPipe=y,this.postPipe=D,this.blitPipe=P,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const I=(z,d)=>{const s=z&&z.byteLength>0?z.byteLength:d,G=i.createBuffer({size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return z&&z.byteLength>0&&i.queue.writeBuffer(G,0,z.buffer,z.byteOffset,z.byteLength),G};this.paletteBuf=I(w?w.paletteBytes:null,4096),this.staticVoxBuf=I(w?w.staticVoxelBytes:null,64),this.rigVoxBuf=I(w?w.rigVoxelBytes:null,64),this.clipFramesBuf=I(w?w.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&w&&this.bloodSim.uploadAssetMeta(w.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[i,a,o]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),kr("./srpg_pack.bin.gz"),As.tryLoad("./srpg_sim.wasm",0)]);if(!i)return null;const n=Math.min(i.limits.maxStorageBufferBindingSize,256*1024*1024),l=Math.min(i.limits.maxBufferSize,256*1024*1024),f=await i.requestDevice({requiredLimits:{maxStorageBufferBindingSize:n,maxBufferSize:l}}),_=t.getContext("webgpu");if(!_)return null;const x=navigator.gpu.getPreferredCanvasFormat();_.configure({device:f,format:x,alphaMode:"opaque"});const m=i.info,h=(m==null?void 0:m.description)||(m==null?void 0:m.device)||(m==null?void 0:m.vendor)||"WebGPU Hardware",B=Math.floor(f.limits.maxStorageBufferBindingSize/(1024*1024)),M=V=>f.createComputePipeline({layout:"auto",compute:{module:f.createShaderModule({code:V}),entryPoint:"main"}}),y=M(Pr),D=M(Cr),P=M(Sr),w=M(Tr),k=M(Fr),I=M(Gr),z=M(Rr),d=M(Ir),s=M(Ar),G=f.createShaderModule({code:Ur}),L=f.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"vs"},fragment:{module:G,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}});return new Us(t,f,_,x,h,B,y,D,P,w,k,I,z,d,s,L,a,o)}catch(i){return console.warn("[webgpu] Init failed, falling back to WebGL2:",i),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,o]of t)this.tacUnits.push({team:0,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,o]of i)this.tacUnits.push({team:1,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const a=this.tier.wx/512,o=(t*16+8)*a,n=(i*16+8)*a;for(const l of this.craters){const f=o-l.cx,_=n-l.cz,x=f*f+_*_;if(x<(l.radius*.58)**2)return 99;if(x<(l.radius*1.08)**2)return 2}if(this.mapIdx===0){const l=t*16+8-256,f=i*16+8-256,_=l*l+f*f,x=Math.abs(l)<18||Math.abs(f)<18;if(_>14884&&_<21904&&!x||Math.abs(l)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu),this.collapsedMask=this.bloodSim.readHud().collapsedMask)}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,a,o,n){const l={cx:t,cz:i,radius:a,bornTimeS:o};this.craters.length<32?this.craters.push(l):this.craters[this.craterRing%32]=l,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const n of a)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,0);const o=this.bloodSim.drainAiBlasts();for(const n of o)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,n.elemCode)}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const i=new Int32Array(1024).fill(999);i[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const a=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<12;o++){let n=!1;for(let l=1;l<31;l++)for(let f=1;f<31;f++){const _=i[l*32+f];if(!(_>=t.moveRange))for(const[x,m]of a){const h=f+x,B=l+m,M=this.tileMoveCost(h,B);if(M>=99)continue;const y=_+M;y<=t.moveRange&&y<i[B*32+h]&&(i[B*32+h]=y,this.tacticalMasksCpu[B]|=1<<h>>>0,n=!0)}}if(!n)break}for(let o=this.pathStep;o<this.movePath.length;o++){const n=this.movePath[o];this.tacticalMasksCpu[32+n.z]|=1<<n.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,i){const a=this.tier.wx/512,o=Math.max(1,Math.min(30,Math.floor(t/a/16))),n=Math.max(1,Math.min(30,Math.floor(i/a/16)));if(this.bloodSim){const y=this.bloodSim.commandMove(o,n);return this.syncFromBloodWasm(),y}for(let y=0;y<this.tacUnits.length;y++){const D=this.tacUnits[y];if(D.team===0&&D.hp>0&&Math.abs(D.tileX-o)<=1&&Math.abs(D.tileZ-n)<=1)return this.selectedUnitIdx=y,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const l=this.tacUnits[this.selectedUnitIdx];if(!l||this.tileMoveCost(o,n)>=99)return!1;const f=new Int32Array(1024).fill(999),_=new Int32Array(1024).fill(-1),x=l.tileZ*32+l.tileX,m=n*32+o;f[x]=0;const h=[[1,0],[-1,0],[0,1],[0,-1]];for(let y=0;y<20;y++){let D=!1;for(let P=1;P<31;P++)for(let w=1;w<31;w++){const k=P*32+w,I=f[k];if(!(I>=l.moveRange))for(const[z,d]of h){const s=w+z,G=P+d,L=this.tileMoveCost(s,G);if(L>=99)continue;const V=I+L,Y=G*32+s;V<=l.moveRange&&V<f[Y]&&(f[Y]=V,_[Y]=k,D=!0)}}if(!D)break}if(f[m]>l.moveRange)return!1;const B=[];let M=m;for(let y=0;M!==x&&M>=0&&y<64;y++)B.push({x:M%32,z:Math.floor(M/32)}),M=_[M];return this.movePath=B.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const a of this.tacUnits)a.actionTimer>0&&(a.actionTimer-=t,a.actionTimer<=0&&(a.actionTimer=0,a.clipId=0));const i=this.tacUnits[this.selectedUnitIdx];if(i&&this.pathStep<this.movePath.length){const a=this.movePath[this.pathStep],o=a.x*16+8,n=a.z*16+8,l=o-i.posX,f=n-i.posZ,_=Math.hypot(l,f),x=76*t;i.clipId=1,Math.abs(l)>Math.abs(f)?i.rot4=l>0?1:3:i.rot4=f>0?0:2,_<=x?(i.posX=o,i.posZ=n,i.tileX=a.x,i.tileZ=a.z,this.pathStep++,this.pathStep>=this.movePath.length&&(i.clipId=0,this.recomputeTacticalMasks())):(i.posX+=l/_*x,i.posZ+=f/_*x)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ts[this.fxPresetIdx]}get todLabel(){return qe[this.todIdx]}get weatherLabel(){return Xe[this.weatherIdx]}get mapLabel(){return Ye[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return Ss[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ss.length,this.elementPreset}setElementCode(t){const i=Ss.findIndex(a=>a.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;this.pushCraterSnapshot();const i=this.bloodSim.nextTurn();return this.drainBloodEvents(t),this.syncFromBloodWasm(),i}undo(){if(!this.bloodSim||!this.bloodSim.undo())return!1;const i=this.craterSnapshots.pop();return i&&(this.craters=i,this.lastStats.craterCount=this.craters.length),this.fluidActiveFrames=120,this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ts.length,this.fxPreset}setFxPreset(t){const i=Ts.findIndex(a=>a.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%qe.length,this.todLabel}setTod(t){this.todIdx=(t%qe.length+qe.length)%qe.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Xe.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%Xe.length+Xe.length)%Xe.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%Ye.length+Ye.length)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(a=>a.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,a=i.wx>>>3,o=i.wy>>>3,n=i.wz>>>3,l=a*o*n,f=l*512,_=(l+a*n)*4,x=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:_,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:l,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((f+_+x+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,a,o=34){const n=Math.cos(t.pitch),l=Math.sin(t.pitch),f=Math.cos(t.yaw),_=Math.sin(t.yaw),x=n*f,m=-l,h=n*_,B=-_,M=f,y=-M*m,D=M*x-B*h,P=B*m,w=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,I=this.tier.wx*1.05,z=t.camX-x*I+B*(i*k*w)+y*(a*k),d=t.camY-m*I+D*(a*k),s=t.camZ-h*I+M*(i*k*w)+P*(a*k),G=m<-.01?(o-d)/m:I;return[Math.max(8,Math.min(this.tier.wx-8,z+x*G)),Math.max(8,Math.min(this.tier.wz-8,s+h*G))]}setCursor(t,i,a){if(this.cursorX=t,this.cursorZ=i,this.cursorActive=a,a&&this.bloodSim){const o=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/o,i/o,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,i,a,o,n){this.pushCraterSnapshot();const l=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(t,i,a,o,l);const f=this.tier.wx/512;if(this.bloodSim){this.bloodSim.castBlast(t/f,i/f,a/f,l),this.drainBloodEvents(o),this.syncFromBloodWasm();return}for(const _ of this.tacUnits)_.team===1&&_.hp>0&&Math.hypot(_.posX*f-t,_.posZ*f-i)<=a*1.4&&(_.hp=Math.max(0,_.hp-45),_.clipId=3,_.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const a=Math.min(window.devicePixelRatio||1,1.5),o=Math.max(64,Math.floor(t*a)),n=Math.max(64,Math.floor(i*a));if(o===this.texW&&n===this.texH)return;this.texW=o,this.texH=n,this.halfW=Math.max(32,o>>>1),this.halfH=Math.max(32,n>>>1),this.canvas.width=o,this.canvas.height=n,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const l=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[o,n,1],format:"rgba16float",usage:l}),this.triHdrTex||(this.triTexW=1024,this.triTexH=1024,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:l})),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:l}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:l}),this.outTex=this.device.createTexture({size:[o,n,1],format:"rgba8unorm",usage:l}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),a=this.bloomBTex.createView(),o=this.outTex.createView(),n=_=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:_}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=n(this.fluidABuf),this.fxBindGroupB=n(this.fluidBBuf);const l=(_,x,m)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:m}}]});this.fluidSeedBG=l(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const f=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:f},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:o},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:o},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let a=0;a<i;a++){const o=this.craters[a];t[a*4+0]=o.cx,t[a*4+1]=o.cz,t[a*4+2]=o.radius,t[a*4+3]=o.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const a=this.tier,o=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const z=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,o,t);return this.lastStampedVox=z.totalVox,this.lastStats.stampedVoxels=z.totalVox,z.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,z.view.buffer,z.view.byteOffset,z.view.byteLength),this.stampUniformU32[0]=z.count,this.stampUniformU32[1]=z.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:z.count,maxVox:z.maxVox}}const n=a.wx>>>1,l=a.wz>>>1,f=a.wx/512,_=a.wy>=256?1:2,x=this.instancesBufCpu,m=this.instancesBufU32;let h=0,B=128,M=0;const y=(z,d,s,G,L,V,Y,H)=>{if(h>=384)return;const K=h*8;x[K+0]=z|0,x[K+1]=d|0,x[K+2]=s|0,m[K+3]=G>>>0,m[K+4]=L>>>0,m[K+5]=V>>>0,m[K+6]=Y>>>0,m[K+7]=H>>>0,Y>B&&(B=Y),M+=Y,h++},D=(z,d,s,G,L,V,Y,H)=>{const K=15+z%3*16+d%16;if(K>=i.assets.length)return;const it=i.assets[K];y(Math.round(G),L,Math.round(V),Ba(Y,H,0,0),1,it.voxelOffset,it.voxelCount,Lr(s,0,0))},P=(z,d,s,G,L)=>{if(z>=i.assets.length)return;const V=i.assets[z],Y=L>1?128|L:1;y(Math.round(d*f),0,Math.round(s*f),Ba(G,Y,V.originX,V.originZ),2,V.voxelOffset,V.voxelCount,0)},w=Math.floor(t*10);D(1,w,2,n,0,l,2,_),D(0,w+4,0,n-38*f,0,l-32*f,2,_),D(0,w+8,0,n+38*f,0,l-32*f,2,_),D(2,w+2,1,n-32*f,0,l+38*f,1,_),D(2,w+10,1,n+32*f,0,l+38*f,3,_),i.assets.length>=14&&(P(6,256,360,0,3),P(6,256,152,2,3),P(7,152,256,1,3),P(7,360,256,3,3),P(5,188,362,0,2),P(5,324,362,0,2),P(5,188,150,2,2),P(5,324,150,2,2),P(11,206,306,0,3),P(11,306,306,0,3),P(11,206,206,0,3),P(11,306,206,0,3),P(12,178,322,0,2),P(12,334,322,0,2),P(12,178,190,0,2),P(12,334,190,0,2),P(9,112,384,0,2),P(9,400,384,1,2),P(9,112,128,2,2),P(9,400,128,3,2),P(13,148,330,0,2),P(13,364,330,0,2));for(let z=0;z<this.tacUnits.length;z++){const d=this.tacUnits[z];if(d.hp<=0)continue;const s=d.clipId>=2?12:7.5,G=Math.floor(t*s+z*1.7)%16,L=z===this.selectedUnitIdx?2:d.team;D(z%3,G,L,d.posX*f,0,d.posZ*f,d.rot4,2)}const k=Math.min(40,Math.floor(o/3)),I=o-k;for(let z=0;z<o;z++){const d=z<k,L=(d?z:z-k)/(d?k:I)*Math.PI*2,V=d?(76+z%2*14)*f:(190+z%3*18)*f,Y=n+Math.cos(L)*V,H=l+Math.sin(L)*V,K=z%7===0?2:z%2===0?0:1,q=Math.floor(t*(d?11:8)+z*1.3)%16;D(z%3,q,K,Y,0,H,z%4,2)}return this.lastStampedVox=M,this.lastStats.stampedVoxels=M,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,h*32),this.stampUniformU32[0]=h,this.stampUniformU32[1]=B,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:h,maxVox:B}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const m=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,m.buffer,m.byteOffset,m.byteLength);return}const a=i.wx*.5,o=i.wz*.5,n=i.wx/512,l=this.lightsBufCpu;let f=0;const _=(m,h,B,M,y,D,P,w)=>{const k=f*8;l[k+0]=m,l[k+1]=h,l[k+2]=B,l[k+3]=M,l[k+4]=y,l[k+5]=D,l[k+6]=P,l[k+7]=w,f++};_(a,130,o,145*n,1,.78,.25,1.55),_(a-36*n,95,o-36*n,95*n,.15,.92,1,1.35),_(a+36*n,95,o-36*n,95*n,.15,.92,1,1.35);const x=1.35+Math.sin(t*9)*.18;_(178*n,58,322*n,95*n,1,.44,.1,x),_(334*n,58,322*n,95*n,1,.44,.1,x),_(178*n,58,190*n,95*n,1,.44,.1,x),_(334*n,58,190*n,95*n,1,.44,.1,x);for(let m=0;m<9;m++){const h=t*(.65+m%3*.22)+m*.69813,B=(78+m%3*48)*n,M=a+Math.cos(h)*B,y=o+Math.sin(h)*B,D=64+Math.sin(t*2.5+m)*20,P=m%3===0?[.18,.92,1]:m%3===1?[.95,.25,1]:[1,.68,.15];_(M,D,y,85*n,P[0],P[1],P[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const a=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),o=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));a<=this.triTexW&&o<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,o),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const o=Math.atan(Math.SQRT1_2),n=(t.yaw-Math.PI*.25)/(Math.PI*.5),l=Math.abs(n-Math.round(n));if(!(Math.abs(t.pitch-o)<.002&&l<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const _=Math.cos(t.pitch),x=Math.sin(t.pitch),m=Math.cos(t.yaw),h=Math.sin(t.yaw),B=-h,M=m,y=x*m,D=_,P=x*h,w=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,I=k*w,z=Math.SQRT2,d=Math.sqrt(6),s=(t.camX*B+t.camZ*M)*z,G=(t.camX*y+t.camY*D+t.camZ*P)*d,L=I*z,V=k*d,Y=Math.floor(s-L)-2,H=Math.ceil(s+L)+2,K=Math.floor(G-V)-2,it=Math.ceil(G+V)+2,q=Math.max(4,H-Y),S=Math.max(4,it-K),T=this.texW*this.texH;return{active:q<=2048&&S<=2048&&q*S<T*.9,uCenter:s,vCenter:G,uHalf:L,vHalf:V,c0:Y,r0:K,cols:q,rows:S}}writeUniforms(t,i,a,o,n,l,f,_,x){const m=this.tier,h=this.uniformF32,B=this.uniformU32,M=_!==void 0?_:this.fxPreset.mode,y=this.computeTriLattice(t,x);y.active&&this.ensureTriTexSize(y.cols,y.rows),this.lastTriActive=y.active,this.lastTriCols=y.cols,this.lastTriRows=y.rows,h[0]=t.camX,h[1]=t.camY,h[2]=t.camZ,h[3]=t.orthoH,h[4]=t.yaw,h[5]=t.pitch,h[6]=this.texW,h[7]=this.texH,h[8]=i,h[9]=l,h[10]=f,h[11]=M,h[12]=o,h[13]=.65,h[14]=n,h[15]=16,h[16]=this.cursorX,h[17]=this.cursorZ,h[18]=this.craters.length,h[19]=this.cursorActive?1:0,h[20]=this.todIdx,h[21]=this.weatherIdx,h[22]=this.mapIdx,h[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,B[24]=m.wx,B[25]=m.wy,B[26]=m.wz,B[27]=m.wx>>>3,B[28]=m.wx>>>3,B[29]=m.wy>>>3,B[30]=m.wz>>>3,B[31]=0,h[32]=y.uCenter,h[33]=y.vCenter,h[34]=y.uHalf,h[35]=y.vHalf,h[36]=y.c0,h[37]=y.r0,h[38]=y.active?y.cols:0,h[39]=y.active?y.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const D=(w,k,I,z,d)=>{w[0]=I,w[1]=z,w[2]=this.mapIdx,w[3]=M,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=d,w[8]=m.wx,w[9]=m.wz,w[10]=i,w[11]=0,this.device.queue.writeBuffer(k,0,w.buffer,0,48)};this.fluidNeedsSeed&&D(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&D(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),D(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const P=(w,k,I,z)=>{w[0]=i,w[1]=a,w[2]=this.weatherIdx,w[3]=M,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=this.craters.length,w[8]=z,w[9]=this.burstRingIdx%20,w[10]=3072,w[11]=0,k[12]=m.wx,k[13]=m.wy,k[14]=m.wz,k[15]=m.wx>>>3,k[16]=m.wx>>>3,k[17]=m.wy>>>3,k[18]=m.wz>>>3,k[19]=0,this.device.queue.writeBuffer(I,0,w.buffer,0,80)};return this.pendingBurstPhase>=0&&P(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),P(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:y.active,triCols:y.cols,triRows:y.rows}}renderFrame(t,i,a,o,n,l,f,_,x){const m=this.tier;this.stepTacticalUnits(a);const h=this.pendingBurstPhase,B=this.fluidNeedsSeed,M=this.pendingFluidBlast,{triActive:y,triCols:D,triRows:P}=this.writeUniforms(t,i,a,o,n,l,f);h===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,_&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&this.fluidActiveFrames--),this.buildAndUploadLights(i),this.buildAndUploadCraters();const{count:w,maxVox:k}=this.buildAndUploadInstances(i),I=this.device.createCommandEncoder(),z=x&&_&&!this.statsPending;if(_){if(h>=0){const d=I.beginComputePass();d.setPipeline(this.particlesPipe),d.setBindGroup(0,this.particlesHarvestBindGroup),d.dispatchWorkgroups(512,1,1),d.end()}if(B){const d=I.beginComputePass();d.setPipeline(this.fluidPipe),d.setBindGroup(0,this.fluidSeedBG),d.dispatchWorkgroups(32,32,1),d.end(),this.fluidFlip=1}else{if(M){const d=I.beginComputePass();d.setPipeline(this.fluidPipe),d.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),d.dispatchWorkgroups(32,32,1),d.end(),this.fluidFlip^=1}for(let d=0;d<4;d++){const s=I.beginComputePass();s.setPipeline(this.fluidPipe),s.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),s.dispatchWorkgroups(32,32,1),s.end(),this.fluidFlip^=1}}z&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const d=I.beginComputePass();d.setPipeline(this.fxPipe),d.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),d.dispatchWorkgroups(m.wx>>>3,1,m.wz>>>3),d.end()}if(w>0&&k>0){const d=I.beginComputePass();d.setPipeline(this.stampPipe),d.setBindGroup(0,this.stampBindGroup),d.dispatchWorkgroups(k+127>>>7,w,1),d.end()}{const d=I.beginComputePass();d.setPipeline(this.particlesPipe),d.setBindGroup(0,this.particlesStepBindGroup),d.dispatchWorkgroups(512,1,1),d.end()}z&&I.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(y){const d=I.beginComputePass();d.setPipeline(this.renderPipe),d.setBindGroup(0,this.renderTriBindGroup),d.dispatchWorkgroups(D+7>>>3,P+7>>>3,1),d.end();const s=I.beginComputePass();s.setPipeline(this.triResolvePipe),s.setBindGroup(0,this.triResolveBindGroup),s.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),s.end()}else{const d=I.beginComputePass();d.setPipeline(this.renderPipe),d.setBindGroup(0,this.renderBindGroup),d.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),d.end()}{const d=I.beginComputePass();d.setPipeline(this.bloomHPipe),d.setBindGroup(0,this.bloomHBindGroup),d.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),d.end();const s=I.beginComputePass();s.setPipeline(this.bloomVPipe),s.setBindGroup(0,this.bloomVBindGroup),s.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),s.end();const G=I.beginComputePass();G.setPipeline(this.postPipe),G.setBindGroup(0,this.postBindGroup),G.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),G.end()}{const d=this.context.getCurrentTexture().createView(),s=I.beginRenderPass({colorAttachments:[{view:d,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});s.setPipeline(this.blitPipe),s.setBindGroup(0,this.blitBindGroup),s.draw(3),s.end()}this.device.queue.submit([I.finish()]),z&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const d=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=d[0],this.lastStats.fxVoxels=d[1],this.lastStats.activeBricks=d[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const o=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const l=this.tier,f=Math.atan(Math.SQRT1_2),_={camX:l.wx*.5,camY:l.wy>=256?85:50,camZ:l.wz*.5,orthoH:l.wx*.48,yaw:Math.PI*.25,pitch:f};this.addCrater(l.wx*.36,l.wz*.62,24,.9),this.addCrater(l.wx*.66,l.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:x,maxVox:m}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(_,1.4,.016,l.wx*.5,l.wz*.5,l.wx*.25,1,1,!1);{const G=this.device.createCommandEncoder(),L=G.beginComputePass();L.setPipeline(this.fluidPipe),L.setBindGroup(0,this.fluidSeedBG),L.dispatchWorkgroups(32,32,1),L.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const V=G.beginComputePass();if(V.setPipeline(this.fxPipe),V.setBindGroup(0,this.fxBindGroupB),V.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),V.end(),x>0){const H=G.beginComputePass();H.setPipeline(this.stampPipe),H.setBindGroup(0,this.stampBindGroup),H.dispatchWorkgroups(m+127>>>7,x,1),H.end()}const Y=G.beginComputePass();if(Y.setPipeline(this.particlesPipe),Y.setBindGroup(0,this.particlesStepBindGroup),Y.dispatchWorkgroups(512,1,1),Y.end(),G.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([G.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const H=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=H[0],this.lastStats.fxVoxels=H[1],this.lastStats.activeBricks=H[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const h=async(G,L,V,Y=.48)=>{const H={..._,orthoH:l.wx*Y};for(let it=0;it<3;it++){const q=this.writeUniforms(H,1+it*.016,.016,l.wx*.5,l.wz*.5,60+it*12,1,1,V),S=this.device.createCommandEncoder();if(G&1){const T=S.beginComputePass();T.setPipeline(this.fluidPipe),T.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),T.dispatchWorkgroups(32,32,1),T.end(),this.fluidFlip^=1;const R=S.beginComputePass();R.setPipeline(this.fxPipe),R.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),R.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),R.end()}if(G&2&&x>0){const T=S.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(m+127>>>7,x,1),T.end()}if(G&4){const T=S.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(G&8)if(q.triActive){const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderTriBindGroup),T.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),T.end();const R=S.beginComputePass();R.setPipeline(this.triResolvePipe),R.setBindGroup(0,this.triResolveBindGroup),R.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),R.end()}else{const T=S.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),T.end()}if(G&16){const T=S.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const R=S.beginComputePass();R.setPipeline(this.bloomVPipe),R.setBindGroup(0,this.bloomVBindGroup),R.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),R.end();const F=S.beginComputePass();F.setPipeline(this.postPipe),F.setBindGroup(0,this.postBindGroup),F.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),F.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const K=[];for(let it=0;it<L;it++){const q=it%30/30,S=this.writeUniforms(H,1+it*.016,.016,l.wx*.5,l.wz*.5,25+q*l.wx*.42,1,1,V),T=performance.now(),R=this.device.createCommandEncoder();if(G&1){const F=R.beginComputePass();F.setPipeline(this.fluidPipe),F.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),F.dispatchWorkgroups(32,32,1),F.end(),this.fluidFlip^=1;const tt=R.beginComputePass();tt.setPipeline(this.fxPipe),tt.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),tt.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),tt.end()}if(G&2&&x>0){const F=R.beginComputePass();F.setPipeline(this.stampPipe),F.setBindGroup(0,this.stampBindGroup),F.dispatchWorkgroups(m+127>>>7,x,1),F.end()}if(G&4){const F=R.beginComputePass();F.setPipeline(this.particlesPipe),F.setBindGroup(0,this.particlesStepBindGroup),F.dispatchWorkgroups(512,1,1),F.end()}if(G&8)if(S.triActive){const F=R.beginComputePass();F.setPipeline(this.renderPipe),F.setBindGroup(0,this.renderTriBindGroup),F.dispatchWorkgroups(S.triCols+7>>>3,S.triRows+7>>>3,1),F.end();const tt=R.beginComputePass();tt.setPipeline(this.triResolvePipe),tt.setBindGroup(0,this.triResolveBindGroup),tt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),tt.end()}else{const F=R.beginComputePass();F.setPipeline(this.renderPipe),F.setBindGroup(0,this.renderBindGroup),F.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),F.end()}if(G&16){const F=R.beginComputePass();F.setPipeline(this.bloomHPipe),F.setBindGroup(0,this.bloomHBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const tt=R.beginComputePass();tt.setPipeline(this.bloomVPipe),tt.setBindGroup(0,this.bloomVBindGroup),tt.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),tt.end();const pt=R.beginComputePass();pt.setPipeline(this.postPipe),pt.setBindGroup(0,this.postBindGroup),pt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),pt.end()}this.device.queue.submit([R.finish()]),await this.device.queue.onSubmittedWorkDone(),K.push(performance.now()-T)}return K.sort((it,q)=>it-q),K[Math.floor(K.length/2)]},B=await h(1,14,!1),M=await h(2,14,!1),y=await h(4,14,!1),D=await h(8,14,!1),P=await h(8,14,!0),w=await h(16,14,!1),k=await h(31,18,!0),I=(this.lastStats.solidVoxels/1e6).toFixed(1),z=(this.lastStats.stampedVoxels/1e6).toFixed(2),d=this.lastTriActive?`Tri=${P.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",s=`${l.wx}×${l.wy}×${l.wz} (${I}M+${z}M, ${l.vramMiB}MiB): FX=${B.toFixed(2)} St=${M.toFixed(2)} Pt=${y.toFixed(2)} RnPx=${D.toFixed(2)} ${d} Bl=${w.toFixed(2)} Full=${k.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,k))} fps)`;o.push(s),console.log("[webgpu-bench]",s),t(o.join(`
`))}return this.setTier(i),this.fxPresetIdx=a,o.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const Ma=new A(.3,.8,.55).normalize(),Er=new A(.8,.45,-.25).normalize();function ka(O,t){let i=(O-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function Dr(){const O=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),a=document.getElementById("camera-dock"),o=document.getElementById("stats"),n=document.getElementById("pill-fps"),l=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),_=document.getElementById("inspect-banner"),x=document.getElementById("inspect-frame"),m=document.getElementById("compass"),h=document.getElementById("compass-needle"),B=document.getElementById("compass-pitch"),M=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),y=["N","E","S","W"],D=document.getElementById("gpu-canvas"),P=new URLSearchParams(window.location.search),w=P.get("scene"),k=P.get("mode"),I=P.get("tier"),z=P.get("fx"),d=w!=="mega";O.textContent=d?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=d?null:await Us.tryCreate(D);s&&(I&&s.setTierById(I),z&&s.setFxPreset(z));const G=performance.now(),L=await vr(d?"./courtyard_3d.bin":"./hero_3d.bin"),V=d?null:await yr("./hero_2d.bin"),Y=performance.now()-G;O.textContent="Baking static shadows and 8-light atlas…";const H=new hr({antialias:!1,powerPreference:"high-performance"});H.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),H.setSize(window.innerWidth,window.innerHeight),H.outputColorSpace=pr,H.autoClear=!1,document.body.appendChild(H.domElement);const K=H.getContext(),it=K.getExtension("WEBGL_debug_renderer_info"),q=String(it?K.getParameter(it.UNMASKED_RENDERER_WEBGL):K.getParameter(K.RENDERER)),S=L.meta,T=new A(...S.scene_min),R=new A(...S.scene_max),F=new A().addVectors(T,R).multiplyScalar(.5),tt=Math.max(40,Math.floor((R.x-T.x)/40)*40),pt=Math.max(40,Math.floor((R.z-T.z)/40)*40),Ke=d?1:4,je=[];for(let e=0;e<Ke;e++)for(let r=0;r<Ke;r++)je.push([r,e,r*tt,e*pt]);const Ti=je.map(([,,e,r])=>[e,r]);let j=d?1:2;const Fi=(e=j)=>d?R.clone():new A(R.x+tt*(e-1),R.y,R.z+pt*(e-1)),Gi=(e=j)=>new A().addVectors(T,Fi(e)).multiplyScalar(.5),Ht=T.clone(),Ls=Fi(2);Gi(2);const Es=d?S.lights.map(e=>({...e,pos:[...e.pos]})):S.lights.map((e,r)=>{if(r===0)return{...e,pos:[...e.pos]};const g=Ti[r%4];return{...e,pos:[e.pos[0]+g[0],e.pos[1],e.pos[2]+g[1]],radius:e.radius*1.15}}),ft=new zr(Ht,Ls,Ma),Ds=Array.from({length:8},()=>new va(0,0,0,1)),Ws=Array.from({length:8},()=>new va(0,0,0,0)),Qe={uAmbient:{value:d?.22:.2},uFillDir:{value:Er},uFillColor:{value:new A(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Ma},uKeyColor:{value:new A(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:d?.85:1.1},uKeyViewMat:{value:ft.keyViewMat},uKeyOrthoSize:{value:ft.keyOrthoSize},uKeyStaticTex:{value:ft.keyStaticRT.texture},uKeyDynTex:{value:ft.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ds},uLightColor:{value:Ws},uPlBias:{value:1.15},uPlStaticAtlas:{value:ft.plStaticAtlasRT.texture},uPlDynAtlas:{value:ft.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Hs(){return j>1?Es:S.lights}function Os(e){const r=Hs();for(let g=0;g<Math.min(8,r.length);g++){const v=r[g],b=.86+.1*Math.sin(e*9+g*1.7)+.06*Math.sin(e*23+g);Ds[g].set(v.pos[0],v.pos[1],v.pos[2],v.radius),Ws[g].set(v.color[0],v.color[1],v.color[2],v.intensity*b)}}Os(0);const _e=new me,Ot=new me,Ri=new me,Je=new me,Ii=new me,Ai=e=>new ue({glslVersion:de,vertexShader:mr,fragmentShader:Ra,uniforms:{...Qe,uStride:{value:e}},side:Rs}),Re=Ai(1),Ui=Ai(2),Li=Ai(4),ti=new ce,Ie=new ce,Ae=new ce;Ie.visible=!1,Ae.visible=!1,_e.add(ti),_e.add(Ie),_e.add(Ae);const Vs=[];for(let e=0;e<je.length;e++){const[r,g,v,b]=je[e],u=new ce,p=new ce,C=new ce;u.position.set(v,0,b),p.position.set(v,0,b),C.position.set(v,0,b),u.matrixAutoUpdate=!1,u.updateMatrix(),p.matrixAutoUpdate=!1,p.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),ti.add(u),Ie.add(p),Ae.add(C),Vs.push({gx:r,gz:g,q1:u,q2:p,q4:C});for(const W of L.static1x){const E=new ut(W.geometry,Re);if(E.position.set(W.origin[0],W.origin[1],W.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),u.add(E),r<2&&g<2){const N=new ut(W.geometry,ft.orthoMat1x);N.position.set(W.origin[0]+v,W.origin[1],W.origin[2]+b),N.matrixAutoUpdate=!1,N.updateMatrix(),Ri.add(N)}}for(const W of L.static2x){const E=new ut(W.geometry,Ui);E.position.set(W.origin[0],W.origin[1],W.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),p.add(E)}for(const W of L.static4x){const E=new ut(W.geometry,Li);E.position.set(W.origin[0],W.origin[1],W.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),C.add(E)}}ft.bakeStatic(H,Ri,Es,1),Ri.clear();const xe=new A(...S.lights[0].pos),$s=S.lights[0].radius+40,ei=[];for(const e of S.spots_100)ei.push([e[0],e[1],e[2]]);if(!d)for(let e=0;e<900;e++){const r=S.spots_100[e%S.spots_100.length],g=e<100?1+e%3:e%Ti.length,[v,b]=Ti[g],u=e>=100?(e*37%19-9)*2:0,p=e>=100?(e*53%19-9)*2:0;ei.push([r[0]+v+u,r[1],r[2]+b+p])}const It=[];for(let e=0;e<ei.length;e++){const r=ei[e],g=e%L.knights1x.length,v=new A(r[0],r[1],r[2]),b=v.distanceTo(xe)<=$s,u=new ut(L.knights1x[g][0],Re);u.position.copy(v),u.matrixAutoUpdate=!1,u.updateMatrix(),Ot.add(u);const p=new ut(L.knights1x[g][0],ft.orthoMat1x);p.position.copy(v),p.matrixAutoUpdate=!1,p.updateMatrix(),Je.add(p);const C=new ut(L.knights1x[g][0],ft.pointMat1x);C.position.copy(v),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=b,Ii.add(C),It.push({main:u,key:p,pl:C,arch:g,phase:e*.137,nearFire:b,spot:r})}const ge=[];if(S.sculpted_chars&&L.sculpted.length>0){const e=[];for(let r=0;r<S.sculpted_chars.length;r++){const g=S.sculpted_chars[r];e.push({archIdx:r,pos:g.pos,hover:g.id==="spectral_steed",label:g.label})}if(S.extra_sculpted)for(const r of S.extra_sculpted)e.push({archIdx:r.arch_idx,pos:r.pos,hover:!1,label:r.label});for(const r of e){const g=L.sculpted[r.archIdx];if(!g)continue;const v=new A(...r.pos),b=v.distanceTo(xe)<=$s+40,u=new ut(g.g1x,Re);u.position.copy(v),u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),Ot.add(u);const p=new ut(g.g1x,ft.orthoMat1x);p.position.copy(v),p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),Je.add(p);const C=new ut(g.g1x,ft.pointMat1x);C.position.copy(v),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=b,Ii.add(C),ge.push({main:u,key:p,pl:C,archIdx:r.archIdx,spot:r.pos,hover:r.hover,label:r.label})}}const jt=new A;for(const e of S.hero_spots)jt.x+=e[0],jt.y+=e[1]+.55*S.kh,jt.z+=e[2];jt.divideScalar(S.hero_spots.length);const be=Mr(jt,xe,Qe);Ot.add(be.group),Je.add(be.shadowGroup);const Ei=Ua();function Di(e,r,g,v,b,u,p,C,W,E,N){const Z=new Is;Z.setAttribute("position",new bt(Ei.position,3)),Z.setAttribute("aFaceId",new bt(Ei.faceId,1)),Z.setIndex(new bt(Ei.index,1));const at=new Float32Array(e*4),Q=new Float32Array(e*4);let nt=N;const st=()=>(nt=nt*1664525+1013904223>>>0,nt/4294967296);for(let J=0;J<e;J++)at[J*4]=st()*g.x,at[J*4+1]=st()*g.y,at[J*4+2]=st()*g.z,at[J*4+3]=st(),Q[J*4]=C[0],Q[J*4+1]=C[1],Q[J*4+2]=C[2],Q[J*4+3]=W+st()*(E-W);Z.setAttribute("aSeed",new Ge(at,4)),Z.setAttribute("aColor",new Ge(Q,4)),Z.instanceCount=e;const Ct=new A(b,u,p),dt=new ue({glslVersion:de,vertexShader:xr,fragmentShader:_r,uniforms:{uTime:{value:12},uBoxOrigin:{value:r},uBoxSize:{value:g},uVelocity:{value:v},uVoxSize:{value:Ct.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Rs}),Zt=new ut(Z,dt);return Zt.frustumCulled=!1,{mesh:Zt,mat:dt,geo:Z,baseSize:Ct}}const Wi=tt*2+80,Hi=pt*2+80,At=Di(24e3,new A(Ht.x-20,Ht.y,Ht.z-20),new A(Wi,440,Hi),new A(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Ut=Di(24e3,new A(Ht.x-20,Ht.y,Ht.z-20),new A(Wi,440,Hi),new A(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Lt=Di(1e4,new A(Ht.x-40,Ls.y+40,Ht.z-40),new A(Wi,36,Hi),new A(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Ot.add(At.mesh),Ot.add(Ut.mesh),Ot.add(Lt.mesh);const Pt=new Br,ii=new me,La=new Ze(-1,1,1,-1,-1,1),Ns={value:new Wt(0,0)},qs={value:.234},Xs={value:new Wt(window.innerWidth,window.innerHeight)},Ys=e=>new ue({glslVersion:de,vertexShader:br,fragmentShader:gr,uniforms:{...Qe,uInstOffset:{value:e},uPanPx:Ns,uScale:qs,uViewport:Xs},depthTest:!1,depthWrite:!1,side:Pi}),Zs=Ys(new A(0,0,0));let ve=null,Vt=null;const Ue=[];if(V){ve=new ut(V.heroStatic,Zs),ve.frustumCulled=!1,ve.renderOrder=0,ii.add(ve),Vt=new ut(V.fullStatic,Zs),Vt.frustumCulled=!1,Vt.visible=!1,Vt.renderOrder=0,ii.add(Vt);for(let e=0;e<S.spots_100.length;e++){const r=S.spots_100[e],g=e%V.knights.length,v=Ys(new A(r[0],r[1],r[2])),b=new ut(V.knights[g][0],v);b.frustumCulled=!1;const u=r[0]+r[1]+r[2];b.renderOrder=10+u,ii.add(b),Ue.push({mesh:b,mat:v,arch:g,phase:e*.137,spot:r,depth:u})}}let si=0,Oi=0;function Ea(){const e=performance.now(),r=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],g=r[si%r.length];si++;const v=new A(xe.x+g[0],xe.y-1,xe.z+g[1]),b=11;let u=0;const p=(C,W)=>{for(const E of C){const N=E.origin[0],Z=E.origin[1],at=E.origin[2],Q=16*W;if(v.x+b<N||v.x-b>N+Q||v.y+b<Z||v.y-b>Z+Q||v.z+b<at||v.z-b>at+Q)continue;const nt=E.geometry.getAttribute("aPos"),st=E.geometry.getAttribute("aColor"),Ct=nt.array,dt=st.array;let Zt=!1;for(let J=0;J<nt.count;J++){const zt=N+Ct[J*3]*W,Mt=Z+Ct[J*3+1]*W,zs=at+Ct[J*3+2]*W,Bs=zt-v.x,Ms=Mt-v.y,et=zs-v.z,Pe=Math.hypot(Bs,Ms*.7,et);if(Pe<b){const ks=Math.round((1-Pe/b)*6.5/W);Ct[J*3+1]=Math.max(0,Ct[J*3+1]-ks);const Se=Math.max(0,1-Pe/(b*.55));dt[J*3]=Math.min(255,Math.round(dt[J*3]*.25+Se*185)),dt[J*3+1]=Math.min(255,Math.round(dt[J*3+1]*.22+Se*65)),dt[J*3+2]=Math.round(dt[J*3+2]*.2),Zt=!0}}Zt&&(nt.needsUpdate=!0,st.needsUpdate=!0,u++)}};p(L.static1x,1),p(L.static2x,2),p(L.static4x,4),Oi=performance.now()-e,be.triggerExplosion(new A(v.x,v.y+5,v.z)),Pt.invalidateCache(),console.log(`[crater] Carved ${u} chunks in ${Oi.toFixed(2)} ms`)}const Vi=d?125:S.kh*Math.sqrt(2/3)/.3,$i=d?285:520,Ks=()=>d?430:520*Math.max(2,j),Da=()=>d?680:760*Math.max(2,j),Wa=d?950:2100,_t=new Ze(-100,100,100,-100,10,6400);let $=!d&&s&&k!=="tri2d"&&k!=="3d"&&k!=="2d"?"gpu":k==="3d"?"3d":k==="2d"&&V?"2d":"tri2d";const we=Math.atan(1/Math.SQRT2),U={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:Math.PI*.25,pitch:we};let St=!0,$t=0,Qt=!1,fe=!1,js=Math.PI*.25,Ni=0,qi=we,ai=Math.PI*.25,ye=1,Qs=.34;function Jt(e,r=.34){$t=(e%4+4)%4,ai=Math.PI*.25+$t*(Math.PI*.5),js=U.yaw,Ni=ka(ai,U.yaw),qi=U.pitch,Math.abs(Ni)<.002&&Math.abs(U.pitch-we)<.002?(U.yaw=ai,U.pitch=we,Qt=!1,fe=!1,ye=1,Tt(!1)):(Qt=!0,fe=!0,ye=0,Qs=r,Tt(!0,`Snapping to ${y[$t]} (${$t*90}°) locked isometric…`))}let te=U.orthoH,ri=U.camX,oi=U.camZ,Nt=1.4,Le=0,vt=!1;function Js(){if(!s)return;const e=s.tier;U.camX=e.wx*.5,U.camY=e.wy>=256?82:48,U.camZ=e.wz*.5,U.orthoH=e.wx*.48,te=U.orthoH,ri=U.camX,oi=U.camZ,Nt=1.1,vt=!0}let qt=!0,Ee=!1,ee=!d,lt=d?It.length:100,ie=8,kt="auto",xt=d?0:2,wt=d?"wide":"hero",De=!0;const he=Math.atan(1/Math.SQRT2),Ha=.16,Oa=1.44;let ct=0,yt=0,Bt=he,se=!1,Xt=!1,ta=0,Xi=0,Yi=he,ni=0,ze=1,ea=.34;const li=d?$i:Vi,We=new A(F.x,T.y+60,F.z),ci=d?We:jt;let rt=li,Ft=li;const mt=ci.clone(),Gt=ci.clone();let ae=!1,Yt=1,ia=.44,Zi=li,ui=li;const sa=ci.clone(),di=ci.clone();let Et=12,Be=8,re="",Me={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},pe=!1,ot=0;const fi=new ki(.24,.34,.56);function Va(){const e=window.innerWidth/Math.max(1,window.innerHeight),r=1/Math.max(1.2,e),g=Math.min(410,640*r),v=g*.74,b=Math.min(820,1260*r),u=b*.78;return{b1Lo:v,b1Hi:g,b2Lo:u,b2Hi:b}}function ke(){return kt==="1x"?1:kt==="2x"?2:kt==="4x"?4:ot<.5?1:ot<1.5?2:4}function aa(e,r){ti.visible=e===1,Ie.visible=e===2,Ae.visible=e===4;const g=e===4?Li:e===2?Ui:Re,v=e===4?ft.orthoMat4x:e===2?ft.orthoMat2x:ft.orthoMat1x,b=j>1?lt:Math.min(lt,100);for(let u=0;u<b;u++){const p=It[u],C=e===4?L.knights4x[p.arch]:e===2?L.knights2x[p.arch]:L.knights1x[p.arch],W=Math.floor(((r/1.6+p.phase)%1+1)%1*C.length)%C.length,E=C[W];p.main.geometry=E,p.main.material=g,p.key.geometry=E,p.key.material=v,p.nearFire&&(p.pl.geometry=E);const N=e>1?Math.round(p.spot[0]/e)*e:p.spot[0],Z=e>1?Math.round(p.spot[1]/e)*e:p.spot[1],at=e>1?Math.round(p.spot[2]/e)*e:p.spot[2];(p.main.position.x!==N||p.main.position.y!==Z||p.main.position.z!==at)&&(p.main.position.set(N,Z,at),p.main.updateMatrix(),p.key.position.set(N,Z,at),p.key.updateMatrix(),p.pl.position.set(N,Z,at),p.pl.updateMatrix())}for(const u of ge){const p=L.sculpted[u.archIdx],C=e===4?p.g4x:e===2?p.g2x:p.g1x;u.main.geometry=C,u.main.material=g,u.key.geometry=C,u.key.material=v,u.pl.visible&&(u.pl.geometry=C);const W=u.hover?Math.round(Math.sin(r*2.2)*2)*e:0,E=e>1?Math.round(u.spot[0]/e)*e:u.spot[0],N=(e>1?Math.round(u.spot[1]/e)*e:u.spot[1])+W,Z=e>1?Math.round(u.spot[2]/e)*e:u.spot[2];(u.main.position.x!==E||u.main.position.y!==N||u.main.position.z!==Z)&&(u.main.position.set(E,N,Z),u.main.updateMatrix(),u.key.position.set(E,N,Z),u.key.updateMatrix(),u.pl.position.set(E,N,Z),u.pl.updateMatrix())}be.update(r,0,e),ra(e)}function ra(e){const r=Math.max(1,rt/160),g=Math.max(.09,Math.min(1,Math.pow(r,-1.18))),v=Math.max(.12,Math.min(1,Math.pow(r,-1.05))),b=Math.max(.25,Math.min(1,Math.pow(r,-.55))),u=e>=4?1:Ut.baseSize.y;At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*e,At.baseSize.y*e,At.baseSize.z*e),Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*e,u*e,Ut.baseSize.z*e),Lt.mat.uniforms.uVoxSize.value.set(Lt.baseSize.x*e,Lt.baseSize.y*e,Lt.baseSize.z*e),At.mat.uniforms.uAlphaScale.value=v,Ut.mat.uniforms.uAlphaScale.value=g,Lt.mat.uniforms.uAlphaScale.value=b;const p=(d?.35:1)*(e>=4?.55:e>=2?.78:1);At.geo.instanceCount=Math.round((xt===3?16e3:8e3)*p),Ut.geo.instanceCount=Math.round((xt===3?16e3:1e4)*p),Lt.geo.instanceCount=Math.round((xt===3?8e3:3500)*p)}function gt(){const e=$==="gpu"&&s!==null;D.style.display=e?"block":"none",H.domElement.style.display=e?"none":"block";const r=ke();ti.visible=r===1,Ie.visible=r===2,Ae.visible=r===4;for(const b of Vs){const u=b.gx<j&&b.gz<j;b.q1.visible=u,b.q2.visible=u,b.q4.visible=u}Qe.uLightCount.value=ie,be.setVisible(ee),Pt.quadMat.uniforms.uGridLine.value=Ee?.55:0;const g=j>1?lt:Math.min(lt,Math.min(100,It.length));for(let b=0;b<It.length;b++){const u=b<g,p=It[b];p.main.visible=u,p.key.visible=u,p.pl.visible=u&&p.nearFire;const C=r>1?Math.round(p.spot[0]/r)*r:p.spot[0],W=r>1?Math.round(p.spot[1]/r)*r:p.spot[1],E=r>1?Math.round(p.spot[2]/r)*r:p.spot[2];(p.main.position.x!==C||p.main.position.y!==W||p.main.position.z!==E)&&(p.main.position.set(C,W,E),p.main.updateMatrix(),p.key.position.set(C,W,E),p.key.updateMatrix(),p.pl.position.set(C,W,E),p.pl.updateMatrix()),b<Ue.length&&(Ue[b].mesh.visible=b<Math.min(lt,100))}for(const b of ge){const u=r>1?Math.round(b.spot[0]/r)*r:b.spot[0],p=r>1?Math.round(b.spot[1]/r)*r:b.spot[1],C=r>1?Math.round(b.spot[2]/r)*r:b.spot[2];!b.hover&&(b.main.position.x!==u||b.main.position.y!==p||b.main.position.z!==C)&&(b.main.position.set(u,p,C),b.main.updateMatrix(),b.key.position.set(u,p,C),b.key.updateMatrix(),b.pl.position.set(u,p,C),b.pl.updateMatrix())}At.mesh.visible=xt===1||xt===3,Ut.mesh.visible=xt===2||xt===3,Lt.mesh.visible=xt>0;const v=d?.35:1;if(At.geo.instanceCount=Math.round((xt===3?16e3:8e3)*v),Ut.geo.instanceCount=Math.round((xt===3?16e3:1e4)*v),Lt.geo.instanceCount=Math.round((xt===3?8e3:3500)*v),ve&&Vt){const b=rt>230||wt!=="hero";ve.visible=!b,Vt.visible=b}}function $a(){const e=window.innerWidth,r=window.innerHeight,g=e/Math.max(1,r),v=rt*.5,b=v*g;_t.left=-b,_t.right=b,_t.top=v,_t.bottom=-v,_t.updateProjectionMatrix();const u=Math.cos(Bt),p=Math.sin(Bt),C=Math.PI*.25-yt,W=new A(Math.cos(C)*u,p,Math.sin(C)*u);_t.position.copy(mt).addScaledVector(W,Wa),_t.up.set(0,1,0),_t.lookAt(mt),_t.updateMatrixWorld(!0),Xs.value.set(e,r);const E=mt.x-mt.z,N=-mt.x+2*mt.y-mt.z;Ns.value.set(-E*17.320508,-N*10);const Z=r*Math.sqrt(2/3)/(rt*20);qs.value=Z}function Na(e){const r=$==="2d"?1:ke(),g=r===4?Li:r===2?Ui:Re,v=r===4?ft.orthoMat4x:r===2?ft.orthoMat2x:ft.orthoMat1x,b=j>1?lt:Math.min(lt,It.length);for(let u=0;u<b;u++){const p=It[u],C=r===4?L.knights4x[p.arch]:r===2?L.knights2x[p.arch]:L.knights1x[p.arch],W=Math.floor(((e/1.6+p.phase)%1+1)%1*C.length)%C.length,E=C[W];if(p.main.geometry=E,p.main.material=g,p.key.geometry=E,p.key.material=v,p.nearFire&&(p.pl.geometry=E),V&&u<Ue.length){const N=Ue[u];N.mesh.geometry=V.knights[N.arch][W]}}for(const u of ge){const p=L.sculpted[u.archIdx],C=r===4?p.g4x:r===2?p.g2x:p.g1x;if(u.main.geometry=C,u.main.material=g,u.key.geometry=C,u.key.material=v,u.pl.visible&&(u.pl.geometry=C),u.hover){const W=Math.round(Math.sin(e*2.2)*2)*r,E=r>1?Math.round(u.spot[0]/r)*r:u.spot[0],N=(r>1?Math.round(u.spot[1]/r)*r:u.spot[1])+W,Z=r>1?Math.round(u.spot[2]/r)*r:u.spot[2];u.main.position.y!==N&&(u.main.position.set(E,N,Z),u.main.updateMatrix(),u.key.position.set(E,N,Z),u.key.updateMatrix(),u.pl.position.set(E,N,Z),u.pl.updateMatrix())}}}function Ki(e,r,g,v=!0){const b=$==="2d"?1:ke();g||(Na(e),Os(e),be.update(e,r,b),At.mat.uniforms.uTime.value=e,Ut.mat.uniforms.uTime.value=e,Lt.mat.uniforms.uTime.value=e),ra(b),$a(),g||ft.updateDynamic(H,Je,Ii,Hs()[0],b);const u=window.innerWidth,p=window.innerHeight,C=u/Math.max(1,p);if($==="tri2d"&&!g){const W=kt==="auto"&&ot>.005&&ot<.995,E=kt==="auto"&&ot>1.005&&ot<1.995;if(W||E){const N=W?1:2,Z=W?2:4,at=W?ot:ot-1;Me=Pt.renderBlended(H,_t,mt,rt,C,ct,_e,Ot,fi,N,Z,at,Q=>aa(Q,e),u,p),aa(b,e)}else{const N=Pt.configureForCamera(_t,mt,rt,C,ct,b)+`|L${ie}|D${si}|W${j}`;Me=Pt.render(H,K,_e,Ot,fi,N,qt&&v,u,p)}}else $==="2d"&&!g?(H.setRenderTarget(null),H.setScissorTest(!1),H.setViewport(0,0,u,p),H.setClearColor(fi,1),H.clear(!0,!0,!1),H.render(ii,La)):(H.setRenderTarget(null),H.setScissorTest(!1),H.setViewport(0,0,u,p),H.setClearColor(fi,1),H.clear(!0,!0,!1),H.render(_e,_t),H.render(Ot,_t))}let He=!1;async function ji(){if(He)return;if(He=!0,$==="gpu"&&s){o.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{re=await s.runCeilingBench(u=>{re=u,o.textContent=`Running WebGPU Compute Ceiling Bench…
${u}`})}finally{He=!1}return}const e={renderMode:$,useTriCache:qt,showProps:ee,nKnights:lt,nLights:ie,lodMode:kt,worldGrid:j,weatherIdx:xt,viewPreset:wt,camSize:rt,yaw:yt,pitch:Bt,angleIdx:ct,lodPos:ot,tgt:mt.clone()},r=d?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],v=[d?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],b=new Uint8Array(4);for(const u of r){$=u.mode,qt=u.cache,j=u.grid,ee=!d,lt=u.knights,ie=u.lights,kt=u.lod,ot=u.lod==="4x"?2:u.lod==="2x"?1:0,xt=u.weather,wt=u.view,ct=0,yt=0,Bt=he,rt=u.view==="mega"?Ks():u.view==="wide"?$i:Vi,mt.copy(u.view==="mega"?j>1?Gi(j):We:u.view==="wide"?d?We:F:jt),Pt.invalidateCache(),gt();for(let N=0;N<10;N++)Ki(Et+N*.016,.016,!1),K.readPixels(0,0,1,1,K.RGBA,K.UNSIGNED_BYTE,b),await new Promise(Z=>requestAnimationFrame(Z));const p=[];for(let N=0;N<30;N++){const Z=performance.now();Ki(Et+N*.016,.016,!1),K.readPixels(0,0,1,1,K.RGBA,K.UNSIGNED_BYTE,b),p.push(performance.now()-Z),await new Promise(at=>requestAnimationFrame(at))}p.sort((N,Z)=>N-Z);const C=p[Math.floor(p.length/2)],W=p[Math.floor(p.length*.95)],E=`${u.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${W.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;v.push(E),console.log("[web-bench]",E),re=v.join(`
`),o.textContent=`Running benchmark (${v.length-1}/${r.length})...
${re}`}$=e.renderMode,qt=e.useTriCache,j=e.worldGrid,ee=e.showProps,lt=e.nKnights,ie=e.nLights,kt=e.lodMode,ot=e.lodPos,xt=e.weatherIdx,wt=e.viewPreset,rt=e.camSize,Ft=e.camSize,ct=e.angleIdx,yt=e.yaw,Bt=e.pitch,mt.copy(e.tgt),Gt.copy(e.tgt),Pt.invalidateCache(),gt(),X(),He=!1}const hi=document.getElementById("btn-mode"),Qi=document.getElementById("btn-gpu-tier-top"),Ji=document.getElementById("btn-gpu-fx-top"),ts=document.getElementById("btn-gpu-tod-top"),pi=document.getElementById("btn-gpu-tactics-top"),oa=document.getElementById("btn-gpu-bench-top"),es=document.getElementById("btn-gpu-tier"),is=document.getElementById("btn-gpu-fx"),ss=document.getElementById("btn-gpu-tod"),as=document.getElementById("btn-gpu-weather"),rs=document.getElementById("btn-gpu-map"),mi=document.getElementById("btn-gpu-tactics"),os=document.getElementById("btn-gpu-elem"),ns=document.getElementById("btn-gpu-turn"),ls=document.getElementById("btn-gpu-clear-craters"),_i=document.getElementById("btn-world"),cs=document.getElementById("btn-turn"),Oe=document.getElementById("btn-cache"),Ve=document.getElementById("btn-grid"),$e=document.getElementById("btn-props"),us=document.getElementById("btn-crater-quick"),ds=document.getElementById("btn-view-quick"),xi=document.getElementById("btn-drawer"),fs=document.getElementById("btn-knights"),gi=document.getElementById("btn-lights"),bi=document.getElementById("btn-weather"),hs=document.getElementById("btn-bench"),qa=document.getElementById("btn-rot-l"),Xa=document.getElementById("btn-rot-r"),Ya=document.getElementById("btn-zoom-in"),Za=document.getElementById("btn-zoom-out");function ps(e){i.classList.toggle("collapsed",!e),xi.textContent=e?"Controls ▴":"Controls ▾",xi.classList.toggle("active",e)}function Tt(e,r){x.classList.toggle("visible",e),_.classList.toggle("visible",e),B.classList.toggle("visible",e),r&&(_.textContent=r)}function ms(){const e=$==="gpu"?U.yaw-Math.PI*.25:yt,r=$==="gpu"?U.pitch:Bt,g=e*180/Math.PI;h.style.transform=`rotate(${-g.toFixed(1)}deg)`;const v=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let u=0;u<4;u++)M[u].classList.toggle("nearest",u===v);const b=Math.round(r*180/Math.PI);B.textContent=`${b}°`}function X(){const e=$==="gpu"&&s!==null;l.textContent=d?"Scene: Courtyard":"Scene: Mega-Map";const r=e?"⚡ GPU-COMPUTE":$==="tri2d"?"TRI-2D":$==="3d"?"3D":"2D-INST";if(f.textContent=r,f.classList.toggle("gpu-accent",e),hi.textContent=`Mode: ${r}`,hi.classList.toggle("active",$==="tri2d"||e),hi.classList.toggle("gpu-accent",e),Qi.style.display=e?"inline-block":"none",Ji.style.display=e?"inline-block":"none",ts.style.display=e?"inline-block":"none",pi.style.display=e?"inline-block":"none",oa.style.display=e?"inline-block":"none",es.style.display=e?"inline-block":"none",is.style.display=e?"inline-block":"none",ss.style.display=e?"inline-block":"none",as.style.display=e?"inline-block":"none",rs.style.display=e?"inline-block":"none",mi.style.display=e?"inline-block":"none",os.style.display=e?"inline-block":"none",ns.style.display=e?"inline-block":"none",ls.style.display=e?"inline-block":"none",e&&s){const u=s.tier,p=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(u.wx*u.wy*u.wz*.2/1e6)}M`;Qi.textContent=`${u.wx}×${u.wy}×${u.wz} (${p} Vox)`,es.textContent=`Volume: ${u.label}`,Ji.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,is.textContent=`FX: ${s.fxPreset.label}`,ts.textContent=`Time: ${s.todLabel}`,ss.textContent=`Time: ${s.todLabel}`,as.textContent=`Weather: ${s.weatherLabel}`,rs.textContent=`Map: ${s.mapLabel}`,pi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,pi.classList.toggle("active",s.isTacticalOn),mi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,mi.classList.toggle("active",s.isTacticalOn),os.textContent=`Element: ${s.elementPreset.label}`;const C=s.getBloodHud();ns.textContent=C?`End Turn (R${C.round})`:"End Turn",ls.textContent=`Clear Craters (${s.lastStats.craterCount})`,us.textContent="Blast Crater!",hs.textContent="Run GPU Ceiling Bench"}else us.textContent="Crater!",hs.textContent="Run A/B Bench";const g=(2.704*j*j).toFixed(1);_i.style.display=d||e?"none":"inline-block",_i.textContent=`World: ${j}x${j} (${g}M)`,_i.classList.toggle("active",j>1),cs.style.display=e?"none":"inline-block",cs.textContent=`Turn 90° (${y[ct]} ${ct*90}°)`,Oe.style.display=e?"none":"inline-block",Oe.textContent=`Cache: ${qt?"ON":"OFF"}`,Oe.classList.toggle("active",qt),Ve.style.display=e?"none":"inline-block",Ve.textContent=`Grid: ${Ee?"ON":"OFF"}`,Ve.classList.toggle("active",Ee),$e.style.display=e?"none":"inline-block",$e.textContent=`Props: ${ee?"ON":"OFF"}`,$e.classList.toggle("active",ee);const v=d?It.length+ge.length:j>1?lt:Math.min(lt,100);fs.textContent=d?`Chars: ${v}`:`Knights: ${v}`,fs.style.display=d||e?"none":"inline-block",gi.style.display=e?"none":"inline-block",gi.textContent=`Lights: ${ie}`,bi.style.display=e?"none":"inline-block",bi.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][xt]}`;const b=e?wt==="mega"?"Full Vista":wt==="wide"?"Citadel":"Close-Up":d?wt==="mega"?"Overview":wt==="wide"?"Arena":"Close-Up":wt==="mega"?"Mega":wt==="wide"?"Wide":"Hero";ds.textContent=`View: ${b}`,ds.classList.toggle("active",wt!==(d?"wide":"hero"))}function vi(e,r=.46){if(wt=e,$==="gpu"&&s){const g=s.tier;U.camX=g.wx*.5,U.camZ=g.wz*.5,te=e==="hero"?g.wx*.24:e==="wide"?g.wx*.48:g.wx*.92,X();return}Zi=rt,ui=e==="mega"?Ks():e==="wide"?$i:Vi,Ft=ui,sa.copy(mt),di.copy(e==="mega"?j>1?Gi(j):We:e==="wide"?d?We:F:jt),Gt.copy(di),Yt=0,ia=r,ae=!0,X()}function na(){const e=["hero","wide","mega"],r=e[(e.indexOf(wt)+1)%e.length];vi(r,.48)}function oe(e,r=.36){ct=(e%4+4)%4,ni=ct*(Math.PI*.5),ta=yt,Xi=ka(ni,yt),Yi=Bt,Math.abs(Xi)<.002&&Math.abs(Bt-he)<.002?(yt=ni,Bt=he,se=!1,Xt=!1,ze=1,Tt(!1),Pt.invalidateCache()):(se=!0,Xt=!0,ze=0,ea=r,Tt(!0,`Aligning to ${y[ct]} (${ct*90}°) isometric…`)),X()}function _s(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),V&&e.push("2d"),$=e[(e.indexOf($)+1)%e.length],$==="tri2d"){const r=(Math.round(yt/(Math.PI*.5))%4+4)%4;oe(r,.34)}else se=!1,Xt=!1,Tt(!1);gt(),X()}function Ce(e){if($==="gpu"&&s){const r=s.tier.wx*1.15;te=Math.max(48,Math.min(r,te*e)),wt=te>s.tier.wx*.68?"mega":te>s.tier.wx*.34?"wide":"hero",X();return}ae=!1,Ft=Math.max(60,Math.min(Da(),Ft*e)),wt=d?Ft>340?"mega":Ft>180?"wide":"hero":Ft>740?"mega":Ft>320?"wide":"hero",X()}function la(e){const r=j>1?Fi(j):R;e.x=Math.max(T.x-60,Math.min(r.x+60,e.x)),e.z=Math.max(T.z-60,Math.min(r.z+60,e.z))}function xs(){s&&(s.cycleTier(),Js(),X())}function gs(){s&&(s.cycleFxPreset(),Nt=0,X())}function ca(e,r,g=22){s&&(s.addCrater(e,r,g*(s.tier.wx/512),Et),ri=e,oi=r,Nt=0,vt=!0,X())}function bs(){s&&(s.clearCraters(),vt=!0,X())}function vs(){if($==="gpu"&&s){ca(U.camX,U.camZ,24);return}Ea()}l.onclick=()=>{const e=d?"mega":"courtyard";window.location.search=`?scene=${e}`},f.onclick=_s,hi.onclick=_s,Qi.onclick=xs,es.onclick=xs,Ji.onclick=gs,is.onclick=gs;const ws=()=>{s&&(s.cycleTod(),X())},ua=()=>{s&&(s.cycleWeather(),vt=!0,X())},da=()=>{s&&(s.cycleMap(),vt=!0,X())},ys=()=>{s&&(s.toggleTactics(),X())},fa=()=>{s&&(s.cycleElement(),X())},ha=()=>{s&&(s.nextTurn(Et),vt=!0,X())},Ka=()=>{s&&s.undo()&&(vt=!0,X())};ts.onclick=ws,ss.onclick=ws,as.onclick=ua,rs.onclick=da,pi.onclick=ys,mi.onclick=ys,os.onclick=fa,ns.onclick=ha,ls.onclick=bs,oa.onclick=()=>{ps(!0),ji()},_i.onclick=()=>{j=j%Ke+1,Pt.invalidateCache(),gt(),X()},xi.onclick=()=>ps(i.classList.contains("collapsed")),cs.onclick=()=>oe(ct+1,.36),qa.onclick=()=>{$==="gpu"?St?Jt($t-1,.34):U.yaw-=Math.PI*.25:oe(ct-1,.36)},Xa.onclick=()=>{$==="gpu"?St?Jt($t+1,.34):U.yaw+=Math.PI*.25:oe(ct+1,.36)},m.onclick=()=>{$==="gpu"?St?Jt($t+1,.34):U.yaw+=Math.PI*.25:oe(ct+1,.36)},Ya.onclick=()=>Ce(.76),Za.onclick=()=>Ce(1.3),Oe.onclick=()=>{qt=!qt,Pt.invalidateCache(),X()},Ve.onclick=()=>{Ee=!Ee,gt(),X()},$e.onclick=()=>{ee=!ee,gt(),X()},us.onclick=vs,ds.onclick=na,fs.onclick=()=>{const e=[3,100,200,500,1e3];lt=e[(e.indexOf(lt)+1)%e.length],lt>200&&j<3&&(j=4),gt(),X()},gi.onclick=()=>{const e=[1,4,8];ie=e[(e.indexOf(ie)+1)%e.length],gt(),X()},bi.onclick=()=>{xt=(xt+1)%4,gt(),X()},hs.onclick=()=>{ps(!0),ji()};const ht=new Set;window.addEventListener("blur",()=>ht.clear()),window.addEventListener("keyup",e=>ht.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const r=e.key.toLowerCase();if(ht.add(r),!e.repeat)if(r==="m")_s();else if(r==="h")xi.click();else if(r==="t"&&$==="gpu")xs();else if(r==="q")$==="gpu"?St?Jt($t-1,.34):U.yaw-=Math.PI*.25:oe(ct-1,.36);else if(r==="e")$==="gpu"?St?Jt($t+1,.34):U.yaw+=Math.PI*.25:oe(ct+1,.36);else if(r==="i"&&$==="gpu"&&s){if(St=!St,St){const g=(Math.round((U.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(g,.34)}else Qt=!1,fe=!1,Tt(!1);X()}else r==="c"?$==="gpu"&&s?bs():Oe.click():r==="b"?$==="gpu"&&s?da():Ve.click():r==="n"&&$==="gpu"&&s?ws():r==="k"&&$==="gpu"&&s?fa():r==="enter"&&$==="gpu"&&s?ha():r==="u"&&$==="gpu"&&s?Ka():r==="tab"&&$==="gpu"&&s?(e.preventDefault(),ys()):r==="p"?$e.click():r==="x"?vs():r==="1"?(lt=3,gt(),X()):r==="2"?(lt=100,gt(),X()):r==="3"?(lt=500,gt(),X()):r==="4"?(lt=1e3,j<3&&(j=4),gt(),X()):r==="l"?gi.click():r==="v"?$==="gpu"&&s?ua():bi.click():r===" "?(e.preventDefault(),De=!De):r==="r"?vi("hero",.44):r==="f"?$==="gpu"?gs():vi("wide",.44):r==="g"?$==="gpu"&&s?(s.toggleTriGridLines(),X()):vi("mega",.48):r==="+"||r==="="?Ce(.8):(r==="-"||r==="_")&&Ce(1.25)});const Rt=new Map;let wi=0,yi=!1;const pa=e=>{e.addEventListener("contextmenu",g=>g.preventDefault()),e.addEventListener("dblclick",()=>{$==="gpu"?vs():na()}),e.addEventListener("pointerdown",g=>{Rt.set(g.pointerId,{x:g.clientX,y:g.clientY,startX:g.clientX,startY:g.clientY,btn:g.button}),e.setPointerCapture(g.pointerId),e.classList.add("dragging"),Rt.size>=2&&(yi=!0),Xt&&(Xt=!1,Tt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),fe&&(fe=!1,Tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{$==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",g=>{if($==="gpu"&&s&&e===D){const p=g.clientX/Math.max(1,window.innerWidth)*2-1,C=1-g.clientY/Math.max(1,window.innerHeight)*2,[W,E]=s.screenToGround(U,p,C,34);s.setCursor(W,E,!0)}const v=Rt.get(g.pointerId);if(!v)return;const b=g.clientX-v.x,u=g.clientY-v.y;if(v.x=g.clientX,v.y=g.clientY,Rt.size===1&&!yi){const p=Math.hypot(g.clientX-v.startX,g.clientY-v.startY),C=v.btn===2||g.shiftKey||$==="2d";if($==="gpu"&&s){if(C){const W=-Math.sin(U.yaw),E=Math.cos(U.yaw),N=Math.cos(U.yaw),Z=Math.sin(U.yaw),at=U.orthoH*.0014;U.camX=Math.max(0,Math.min(s.tier.wx,U.camX-b*W*at+u*N*at)),U.camZ=Math.max(0,Math.min(s.tier.wz,U.camZ-b*E*at+u*Z*at))}else St&&p>4&&!Qt&&(Qt=!0,Tt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),U.yaw=(U.yaw+b*.0065+Math.PI*2)%(Math.PI*2),U.pitch=Math.max(.18,Math.min(1.42,U.pitch+u*.0055));return}if(C){ae=!1;const W=new A(_t.matrixWorld.elements[0],0,_t.matrixWorld.elements[2]).normalize(),E=new A(-W.z,0,W.x),N=rt*.0014;Gt.addScaledVector(W,-b*N),Gt.addScaledVector(E,u*N),la(Gt)}else $==="tri2d"&&p>4&&!se&&(se=!0,Tt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),yt=(yt-b*.0065+Math.PI*2)%(Math.PI*2),Bt=Math.max(Ha,Math.min(Oa,Bt+u*.0055))}else if(Rt.size===2){ae=!1;const p=Array.from(Rt.values()),C=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);wi>0&&Ce(wi/Math.max(10,C)),wi=C}});const r=g=>{const v=Rt.get(g.pointerId);if(g.type==="pointerup"&&v&&$==="gpu"&&s&&e===D&&v.btn===0&&!yi&&Rt.size===1&&Math.hypot(g.clientX-v.startX,g.clientY-v.startY)<=5){const b=g.clientX/Math.max(1,window.innerWidth)*2-1,u=1-g.clientY/Math.max(1,window.innerHeight)*2,[p,C]=s.screenToGround(U,b,u,34);s.isTacticalOn&&g.shiftKey?s.commandMoveToWorld(p,C):ca(p,C,22)}else if(g.type==="pointerup"&&v&&$==="gpu"&&s&&e===D&&v.btn===2&&s.isTacticalOn&&Math.hypot(g.clientX-v.startX,g.clientY-v.startY)<=5){const b=g.clientX/Math.max(1,window.innerWidth)*2-1,u=1-g.clientY/Math.max(1,window.innerHeight)*2,[p,C]=s.screenToGround(U,b,u,34);s.commandMoveToWorld(p,C)}if(Rt.delete(g.pointerId),Rt.size<2&&(wi=0),Rt.size===0){if(e.classList.remove("dragging"),yi=!1,se&&$==="tri2d"){const b=(Math.round(yt/(Math.PI*.5))%4+4)%4;oe(b,.36)}if(Qt&&St&&$==="gpu"){const b=(Math.round((U.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(b,.34)}}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",g=>{g.preventDefault();const v=Math.exp(Math.max(-120,Math.min(120,g.deltaY))*.0012);Ce(v)},{passive:!1})};pa(H.domElement),pa(D),window.addEventListener("resize",()=>{H.setSize(window.innerWidth,window.innerHeight),Pt.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>$,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:($=e,gt(),X(),!0),setTier:e=>{if(!s)return!1;const r=s.setTierById(e);return r&&(Js(),X()),r},setFx:e=>{s&&(s.setFxPreset(e),Nt=1.2,vt=!0,X())},addCrater:(e,r,g)=>{if(!s)return;const v=e??U.camX,b=r??U.camZ;s.addCrater(v,b,g??22*(s.tier.wx/512),Et),ri=v,oi=b,Nt=0,vt=!0,X()},clearCraters:()=>{bs()},setTod:e=>{s&&(s.setTod(e),X())},setWeather:e=>{s&&(s.setWeather(e),vt=!0,X())},setMap:e=>{s&&(s.setMap(e),vt=!0,X())},setTactics:e=>{s&&(s.setTactics(e),X())},setElement:e=>{s&&(s.setElementCode(e),X())},nextTurn:()=>{if(!s)return 0;const e=s.nextTurn(Et);return vt=!0,X(),e},undo:()=>{if(!s)return!1;const e=s.undo();return e&&(vt=!0,X()),e},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,moveUnit:(e,r)=>s?s.commandMoveToWorld(e,r):!1,setWorldGrid:e=>{j=Math.max(1,Math.min(Ke,e)),gt(),X()},setTriGrid:e=>{s&&s.setTriGridEnabled(e)},setTriGridLines:e=>{s&&s.setTriGridLines(e)},setIsoSnap:e=>{if(St=e,e){const r=(Math.round((U.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;Jt(r,.01)}},setGpuOrthoH:e=>{U.orthoH=e,te=e},getTriInfo:()=>(s==null?void 0:s.triRenderInfo)??null,runBench:()=>ji()},gt(),X(),ms(),O.style.display="none",t.style.display="flex",a.style.display="flex";let ma=performance.now();function _a(e){if(requestAnimationFrame(_a),He)return;const r=Math.min(.1,(e-ma)/1e3);if(ma=e,Be=Be*.9+r*1e3*.1,$==="gpu"&&s){const Q=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),nt=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0),st=s.tier;if(Q!==0||nt!==0){const Te=-Math.sin(U.yaw),Qa=Math.cos(U.yaw),Ja=Math.cos(U.yaw),tr=Math.sin(U.yaw),xa=U.orthoH*.85*r;U.camX=Math.max(0,Math.min(st.wx,U.camX+(Q*Te-nt*Ja)*xa)),U.camZ=Math.max(0,Math.min(st.wz,U.camZ+(Q*Qa-nt*tr)*xa))}if(U.orthoH+=(te-U.orthoH)*(1-Math.exp(-14*r)),fe){ye=Math.min(1,ye+r/Math.max(.05,Qs));const Te=1-Math.pow(1-ye,3);U.yaw=(js+Ni*Te+Math.PI*2)%(Math.PI*2),U.pitch=qi+(we-qi)*Te,ye>=1&&(U.yaw=ai,U.pitch=we,fe=!1,Qt=!1,Tt(!1))}if(De){Et+=r,Nt+=r;const Te=4.2*(st.wx/512);Nt>Te&&(Nt=0)}const Ct=15+Nt*78,dt=Le===0||vt||De&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF"||s.lastStats.craterCount>0||s.hasActiveFluid);vt=!1;const Zt=Le===0||Le%30===0;s.renderFrame(U,Et,r,ri,oi,Ct,1,dt,Zt),Le++,ms();const J=Math.round(1e3/Math.max(.1,Be));n.textContent=`${J} FPS`;const zt=s.lastStats,Mt=s.getResolution(),zs=zt.solidVoxels>0?`${(zt.solidVoxels/1e6).toFixed(2)}M`:`${(zt.totalCells*.2/1e6).toFixed(1)}M`,Bs=zt.stampedVoxels>0?`${(zt.stampedVoxels/1e6).toFixed(2)}M`:"—",Ms=zt.fxVoxels>0?`${(zt.fxVoxels/1e3).toFixed(0)}k`:"—";Le%30===1&&X();const et=s.getBloodHud(),Pe=et?(et.collapsedMask&1)+(et.collapsedMask>>1&1)+(et.collapsedMask>>2&1)+(et.collapsedMask>>3&1)+(et.collapsedMask>>4&1)+(et.collapsedMask>>5&1)+(et.collapsedMask>>6&1)+(et.collapsedMask>>7&1)+(et.collapsedMask>>8&1)+(et.collapsedMask>>9&1)+(et.collapsedMask>>10&1)+(et.collapsedMask>>11&1):0,ks=et?`🩸 BLOOD WASM ENGINE: R${et.round}  |  TimeGauge: ${et.playerGauge}/${et.playerMax}  |  Vanguard: ${et.aliveHeroes}v${et.aliveEnemies}  |  Elem: ${s.elementPreset.label}`+(s.previewDamage>0?`  |  Hover Dmg: ${s.previewDamage}`:"")+(et.lastChainTiles>0?`  |  ⚡Chained ${et.lastChainTiles} tiles`:"")+(et.lastBridgesForged>0?`  |  🌉Forged ${et.lastBridgesForged} Bridges`:"")+(Pe>0?`  |  🏚️Collapsed ${Pe}`:"")+(et.lastAiActions>0?`  |  ⚔️AI: ${et.lastAiActions}`:"")+(et.undoDepth>0?`  |  ↩Undo: ${et.undoDepth}`:"")+`
`:"",Se=s.triRenderInfo,ja=Se.active?`TRI-GRID 1x (${Math.round(Se.cols*Se.rows/1e3)}k tris vs ${Math.round(Mt.w*Mt.h/1e3)}k px)`:Qt?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";o.textContent=`⚡ WEBGPU 6-PASS HDR + ${ja}  |  ${J} FPS (${Be.toFixed(1)} ms)  |  ${Mt.w}×${Mt.h}
`+ks+`Volume: ${st.wx}×${st.wy}×${st.wz} (${(zt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${zs} vox  |  Knights+Str: ${Bs} vox  |  FX: ${Ms}
VRAM: ${zt.vramMiB} MiB (${zt.activeBricks.toLocaleString()}/${zt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${St?"LOCKED":"FREE"}
Drag: 3D Inspect (Snap-Back)  |  [Q/E] Turn 90°  |  [G] Tri-Grid Lines  |  [I] Iso-Snap  |  [Enter] AI Turn  |  [U] Undo  |  [K] Elem  |  [F] FX`+(re?`
${re}`:"");return}const g=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),v=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0);if(g!==0||v!==0){ae=!1;const Q=new A(_t.matrixWorld.elements[0],0,_t.matrixWorld.elements[2]).normalize(),nt=new A(-Q.z,0,Q.x),st=rt*.85*r;Gt.addScaledVector(Q,g*st),Gt.addScaledVector(nt,v*st),la(Gt)}const b=ke();if(ae){Yt=Math.min(1,Yt+r/Math.max(.05,ia));const Q=Yt<.5?4*Yt*Yt*Yt:1-Math.pow(-2*Yt+2,3)/2;rt=Zi+(ui-Zi)*Q,mt.lerpVectors(sa,di,Q),Yt>=1&&(rt=ui,mt.copy(di),ae=!1),pe=ae}else{const Q=1-Math.exp(-15*r),nt=Math.abs(Ft-rt),st=mt.distanceTo(Gt);nt>.12||st>.06?(rt+=(Ft-rt)*Q,mt.lerp(Gt,Q),pe=!0):(rt=Ft,mt.copy(Gt),pe=!1)}if(kt==="1x")ot=0;else if(kt==="2x")ot=1;else if(kt==="4x")ot=2;else{const{b1Lo:Q,b1Hi:nt,b2Lo:st,b2Hi:Ct}=Va();let dt=0;if(rt<=Q)dt=0;else if(rt<nt){const Mt=(rt-Q)/Math.max(1,nt-Q);dt=Mt*Mt*(3-2*Mt)}else if(rt<=st)dt=1;else if(rt<Ct){const Mt=(rt-st)/Math.max(1,Ct-st);dt=1+Mt*Mt*(3-2*Mt)}else dt=2;const Zt=dt<.5?0:dt<1.5?1:2,J=pe?dt:Zt,zt=pe?18:10;ot+=(J-ot)*(1-Math.exp(-zt*r)),Math.abs(ot-J)<.008&&(ot=J)}if(ke()!==b&&gt(),Xt){ze=Math.min(1,ze+r/Math.max(.05,ea));const Q=1-Math.pow(1-ze,3);yt=(ta+Xi*Q+Math.PI*2)%(Math.PI*2),Bt=Yi+(he-Yi)*Q,ze>=1&&(yt=ni,Bt=he,Xt=!1,se=!1,Tt(!1),Pt.invalidateCache())}const u=$==="tri2d"&&(se||Xt);De&&!u&&(Et+=r),Ki(Et,u?0:r,u,!pe),ms();const p=H.info.render,C=Math.round(1e3/Math.max(.1,Be));n.textContent=`${C} FPS`;const W=ke();let E="";if($==="tri2d")if(u){const Q=Math.round(Bt*180/Math.PI),nt=(Math.round(yt/(Math.PI*.5))%4+4)%4;E=Xt?`3D SNAP-BACK -> ${y[ct]} (${ct*90}°, pitch ${Q}°)`:`3D INSPECT (FROZEN) — nearest ${y[nt]}, pitch ${Q}°, ${W}x`}else{const Q=kt==="auto"&&ot>.005&&ot<.995,nt=kt==="auto"&&ot>1.005&&ot<1.995,st=Q?`1x->2x BLEND ${Math.round(ot*100)}%`:nt?`2x->4x BLEND ${Math.round((ot-1)*100)}%`:qt?pe?"GLIDING (LIVE)":Me.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Me.staticBakeMs.toFixed(1)} ms`:"LIVE";E=`TRI-2D (${y[ct]} ${ct*90}°, ${W}x, TriBuf ${Me.texW}x${Me.texH}, ${st})`}else $==="3d"?E=`3D Greedy (${W}x)`:V&&Vt&&(E=`2D Hex Instanced (${Vt.visible?V.fullCount.toLocaleString():V.heroCount.toLocaleString()} static inst)`);const N=d?`${(S.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*j*j).toFixed(1)}M vox (${j}x${j})`,Z=d?`${It.length} anim + ${ge.length} sculpted`:`${j>1?lt:Math.min(lt,100)}`,at=si>0?`  |  Crater: ${Oi.toFixed(1)} ms`:"";o.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${Be.toFixed(1)} ms)  |  ${E}
World: ${N}  |  Chars: ${Z}  |  GPU: ${q}
Draw calls: ${p.calls}  |  Tris: ${(p.triangles/1e6).toFixed(2)}M  |  Load: ${Y.toFixed(0)} ms${at}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(re?`
${re}`:"")}requestAnimationFrame(_a)}Dr().catch(O=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${O}`),console.error(O)});
