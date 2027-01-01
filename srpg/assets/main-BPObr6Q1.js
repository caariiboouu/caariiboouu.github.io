var rr=Object.defineProperty;var or=(O,t,i)=>t in O?rr(O,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):O[t]=i;var n=(O,t,i)=>or(O,typeof t!="symbol"?t+"":t,i);import{B as Us,a as gt,b as Fa,V as U,S as Es,I as Ds,c as Ge,C as Ci,O as Ze,P as nr,d as fe,D as Ti,e as Ga,f as lr,G as he,g as cr,h as ur,W as Ia,U as Aa,R as Ra,N as Fi,i as Ua,j as de,M as ut,E as ya,k as dr,l as xe,m as Ot,T as fr,n as hr,o as pr,p as za,F as Ls,q as Ea,r as mr,s as _r,t as xr,L as gr,u as Ba,v as br,w as vr,x as wr,y as yr,z as zr}from"./shaders-O_fiRQwh.js";class La{constructor(t){n(this,"dv");n(this,"u8");n(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function Si(O,t){const i=O.u32(),a=[];let o=0;for(let c=0;c<i;c++){const l=O.i32(),f=O.i32(),p=O.i32(),_=O.u32();o+=_;const m=O.bytes(_*16),d=_*4,B=new Uint8Array(d*3),P=new Uint8Array(d),b=new Uint8Array(d*3),F=d>65535?new Uint32Array(_*6):new Uint16Array(_*6);let z=255,M=255,N=255,v=0,w=0,s=0;for(let I=0;I<_;I++){const H=I*16,X=I*4,Z=X*3,J=m[H+12],V=m[H+13],R=m[H+14],D=m[H+15];for(let C=0;C<4;C++){const S=m[H+C*3],j=m[H+C*3+1],dt=m[H+C*3+2];B[Z+C*3]=S,B[Z+C*3+1]=j,B[Z+C*3+2]=dt,S<z&&(z=S),j<M&&(M=j),dt<N&&(N=dt),S>v&&(v=S),j>w&&(w=j),dt>s&&(s=dt),P[X+C]=J,b[Z+C*3]=V,b[Z+C*3+1]=R,b[Z+C*3+2]=D}const G=I*6;F[G]=X,F[G+1]=X+2,F[G+2]=X+1,F[G+3]=X,F[G+4]=X+3,F[G+5]=X+2}const k=new Us;k.setAttribute("aPos",new gt(B,3,!1)),k.setAttribute("aFaceId",new gt(P,1,!1)),k.setAttribute("aColor",new gt(b,3,!0)),k.setIndex(new gt(F,1)),k.boundingBox=new Fa(new U(z*t,M*t,N*t),new U(v*t,w*t,s*t)),k.boundingSphere=new Es,k.boundingBox.getBoundingSphere(k.boundingSphere),a.push({origin:[l,f,p],quads:_,geometry:k})}return{chunks:a,totalQuads:o}}function Fe(O,t){const{chunks:i}=Si(O,t);if(i.length===0){const P=new Us;return P.boundingSphere=new Es(new U,1),P}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let a=0,o=0;for(const P of i)a+=P.geometry.getAttribute("aPos").count,o+=P.geometry.getIndex().count;const c=new Float32Array(a*3),l=new Uint8Array(a),f=new Uint8Array(a*3),p=new Uint32Array(o);let _=0,m=0;const d=1/t;for(const P of i){const b=P.origin[0]*d,A=P.origin[1]*d,F=P.origin[2]*d,z=P.geometry.getAttribute("aPos").array,M=P.geometry.getAttribute("aFaceId").array,N=P.geometry.getAttribute("aColor").array,v=P.geometry.getIndex().array,w=M.length;for(let s=0;s<w;s++)c[(_+s)*3]=z[s*3]+b,c[(_+s)*3+1]=z[s*3+1]+A,c[(_+s)*3+2]=z[s*3+2]+F,l[_+s]=M[s],f[(_+s)*3]=N[s*3],f[(_+s)*3+1]=N[s*3+1],f[(_+s)*3+2]=N[s*3+2];for(let s=0;s<v.length;s++)p[m+s]=v[s]+_;_+=w,m+=v.length,P.geometry.dispose()}const B=new Us;return B.setAttribute("aPos",new gt(c,3,!1)),B.setAttribute("aFaceId",new gt(l,1,!1)),B.setAttribute("aColor",new gt(f,3,!0)),B.setIndex(new gt(p,1)),B.boundingBox=new Fa(new U(-40,0,-40),new U(40,80,40)),B.boundingSphere=new Es(new U(0,36,0),64),B}async function Da(O){const t=await fetch(`${O}.gz`);if(t.ok){const a=await t.arrayBuffer(),o=new Uint8Array(a);if(o.length>=2&&o[0]===31&&o[1]===139&&typeof DecompressionStream<"u"){const c=new DecompressionStream("gzip"),l=new Response(a).body.pipeThrough(c);return await new Response(l).arrayBuffer()}return a}const i=await fetch(O);if(!i.ok)throw new Error(`Failed to fetch ${O}: ${i.status}`);return await i.arrayBuffer()}async function Br(O){const t=await Da(O),i=new La(t),a=i.u32(),o=i.bytes(a),c=(4-a%4)%4;i.off+=c;const l=JSON.parse(new TextDecoder().decode(o)),f=Si(i,1),p=Si(i,2),_=!!l.has_4x,m=_?Si(i,4):{chunks:p.chunks,totalQuads:p.totalQuads},d=i.u32(),B=[],P=[],b=[];for(let F=0;F<d;F++){const z=i.u32(),M=[],N=[],v=[];for(let w=0;w<z;w++){M.push(Fe(i,1));const s=Fe(i,2);N.push(s),v.push(_?Fe(i,4):s)}B.push(M),P.push(N),b.push(v)}const A=[];if(l.sculpted_chars&&l.sculpted_chars.length>0&&i.off<t.byteLength){const F=i.u32();for(let z=0;z<F;z++){const M=Fe(i,1),N=Fe(i,2),v=Fe(i,4);A.push({g1x:M,g2x:N,g4x:v})}}return{meta:l,static1x:f.chunks,static2x:p.chunks,static4x:m.chunks,knights1x:B,knights2x:P,knights4x:b,sculpted:A,stats:{chunks1x:f.chunks.length,quads1x:f.totalQuads,chunks2x:p.chunks.length,quads2x:p.totalQuads,chunks4x:m.chunks.length,quads4x:m.totalQuads,bytes3d:t.byteLength}}}function Mr(){const O=17.320508,t=10,i=20,a=[0,0],o=[0,i],c=[O,t],l=[O,-t],f=[0,-i],p=[-O,-t],_=[-O,t],m=[a,c,o,_,a,c,l,f,a,f,p,_],d=[0,0,0,0,1,1,1,1,3,3,3,3],B=new Float32Array(24);for(let b=0;b<12;b++)B[b*2]=m[b][0],B[b*2+1]=m[b][1];const P=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:B,faceIds:new Float32Array(d),indices:P}}const Gs=Mr();function Is(O){const t=O.u32(),i=O.bytes(t*12),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=new Int16Array(t*4),c=new Uint8Array(t*4);for(let f=0;f<t;f++){const p=f*12,_=f*4;o[_]=a.getInt16(p,!0),o[_+1]=a.getInt16(p+2,!0),o[_+2]=a.getInt16(p+4,!0),o[_+3]=a.getUint16(p+6,!0),c[_]=i[p+8],c[_+1]=i[p+9],c[_+2]=i[p+10],c[_+3]=i[p+11]}const l=new Ds;return l.setAttribute("aStampPos",new gt(Gs.stampPos,2)),l.setAttribute("aFaceId",new gt(Gs.faceIds,1)),l.setIndex(new gt(Gs.indices,1)),l.setAttribute("aVoxel",new Ge(o,4,!1)),l.setAttribute("aColor",new Ge(c,4,!0)),l.instanceCount=t,{geo:l,count:t}}async function kr(O){const t=await Da(O),i=new La(t),a=Is(i),o=Is(i),c=i.u32(),l=[];for(let f=0;f<c;f++){const p=i.u32(),_=[];for(let m=0;m<p;m++)_.push(Is(i).geo);l.push(_)}return{heroStatic:a.geo,fullStatic:o.geo,heroCount:a.count,fullCount:o.count,knights:l,bytes2d:t.byteLength}}const Mi=2048,ki=1024,Ht=256,jt=128,Ma=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ka=[new U(0,1,0),new U(0,1,0),new U(0,0,-1),new U(0,0,1),new U(0,1,0),new U(0,1,0)];function Pi(O,t){const i=new Ia(O,t,{minFilter:Fi,magFilter:Fi,format:Ra,type:Aa,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=Ua,i}class Pr{constructor(t,i,a){n(this,"keyStaticRT");n(this,"keyDynRT");n(this,"plStaticAtlasRT");n(this,"plDynAtlasRT");n(this,"keyCam");n(this,"keyOrthoSize");n(this,"keyViewMat");n(this,"plCam");n(this,"orthoMat1x");n(this,"orthoMat2x");n(this,"orthoMat4x");n(this,"pointMat1x");n(this,"pointMat2x");n(this,"pointMat4x");n(this,"clearColor",new Ci(1,1,0));this.keyStaticRT=Pi(Mi,Mi),this.keyDynRT=Pi(ki,ki),this.plStaticAtlasRT=Pi(Ht*8,Ht*6),this.plDynAtlasRT=Pi(jt*6,jt);const o=new U().addVectors(t,i).multiplyScalar(.5),c=new U().subVectors(i,t);this.keyOrthoSize=Math.max(c.x,c.y,c.z)*1.15;const l=this.keyOrthoSize*.5,f=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ze(-l,l,l,-l,10,f*2.6),this.keyCam.position.copy(o).addScaledVector(a,f),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(o),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new nr(90,1,1,220);const p=m=>new fe({glslVersion:he,vertexShader:lr,fragmentShader:Ga,uniforms:{uStride:{value:m}},side:Ti}),_=m=>new fe({glslVersion:he,vertexShader:ur,fragmentShader:cr,uniforms:{uStride:{value:m},uLightOrigin:{value:new U}},side:Ti});this.orthoMat1x=p(1),this.orthoMat2x=p(2),this.orthoMat4x=p(4),this.pointMat1x=_(1),this.pointMat2x=_(2),this.pointMat4x=_(4)}bakeStatic(t,i,a,o=1){const c=performance.now(),l=t.getClearColor(new Ci),f=t.getClearAlpha();i.overrideMaterial=o===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,Mi,Mi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const p=o===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=p,this.plStaticAtlasRT.viewport.set(0,0,Ht*8,Ht*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let _=0;_<Math.min(8,a.length);_++){const m=a[_],d=new U(m.pos[0],m.pos[1],m.pos[2]);p.uniforms.uLightOrigin.value.copy(d),this.plCam.far=m.radius+8,this.plCam.updateProjectionMatrix();for(let B=0;B<6;B++){this.plCam.position.copy(d),this.plCam.up.copy(ka[B]),this.plCam.lookAt(d.clone().add(Ma[B])),this.plCam.updateMatrixWorld(!0);const P=_*Ht,b=B*Ht;this.plStaticAtlasRT.viewport.set(P,b,Ht,Ht),this.plStaticAtlasRT.scissor.set(P,b,Ht,Ht),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,f),performance.now()-c}updateDynamic(t,i,a,o,c){const l=t.getClearColor(new Ci),f=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,ki,ki),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const p=c===4?this.pointMat4x:c===2?this.pointMat2x:this.pointMat1x,_=new U(o.pos[0],o.pos[1],o.pos[2]);p.uniforms.uLightOrigin.value.copy(_),a.overrideMaterial=p,this.plDynAtlasRT.viewport.set(0,0,jt*6,jt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=o.radius+8,this.plCam.updateProjectionMatrix();for(let m=0;m<6;m++){this.plCam.position.copy(_),this.plCam.up.copy(ka[m]),this.plCam.lookAt(_.clone().add(Ma[m])),this.plCam.updateMatrixWorld(!0);const d=m*jt;this.plDynAtlasRT.viewport.set(d,0,jt,jt),this.plDynAtlasRT.scissor.set(d,0,jt,jt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(l,f)}}const ce=Math.SQRT2,ue=Math.sqrt(6);class Cr{constructor(){n(this,"staticTriRT");n(this,"triRT");n(this,"blendTriRT");n(this,"triCam",new Ze(-100,100,100,-100,10,2500));n(this,"quadScene",new xe);n(this,"quadCam",new Ze(-1,1,1,-1,0,1));n(this,"quadMat");n(this,"lastCacheKey","");n(this,"texW",64);n(this,"texH",64);n(this,"blendTexW",64);n(this,"blendTexH",64);n(this,"lastStaticBakeMs",0);n(this,"uCenter",0);n(this,"vCenter",0);n(this,"uHalf",10);n(this,"vHalf",10);n(this,"c0",0);n(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new fe({glslVersion:he,vertexShader:hr,fragmentShader:fr,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Ot},uLatticeHalf:{value:new Ot},uGridOrigin:{value:new Ot},uTexSize:{value:new Ot(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Ot},uLatticeHalfB:{value:new Ot},uGridOriginB:{value:new Ot},uTexSizeB:{value:new Ot(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new ut(new pr(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Ia(t,i,{minFilter:Fi,magFilter:Fi,format:Ra,type:Aa,colorSpace:Ua,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,a,o,c,l){const f=t.matrixWorld.elements,p=new U(f[0],f[1],f[2]).normalize(),_=new U(f[4],f[5],f[6]).normalize(),m=a*.5,d=m*o;this.uCenter=i.dot(p)*ce/l,this.vCenter=i.dot(_)*ue/l,this.uHalf=d*ce/l,this.vHalf=m*ue/l,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const B=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const P=Math.ceil(this.vCenter+this.vHalf)+2,b=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,A=Math.max(4,B-this.c0),F=Math.max(4,P-this.r0),z=Math.min(b?2048:4096,A*3),M=Math.min(b?1024:2048,F);this.ensureSize(z,M);const N=this.c0-1/6,v=N+z/3,w=this.r0-.5,s=w+M;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(N-this.uCenter)*l/ce,this.triCam.right=(v-this.uCenter)*l/ce,this.triCam.bottom=(w-this.vCenter)*l/ue,this.triCam.top=(s-this.vCenter)*l/ue,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${c}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${l}`}render(t,i,a,o,c,l,f,p,_){let m=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,f){if(l!==this.lastCacheKey){const P=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(c,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-P,this.lastCacheKey=l,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else m=!0;const d=t.properties.get(this.staticTriRT),B=t.properties.get(this.triRT);d.__webglFramebuffer&&B.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,d.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(o,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(c,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(o,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,p,_),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:m,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,a,o,c,l,f,p,_,m,d,B,P,b,A){P(m),this.configureForCamera(i,a,o,c,l,m),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(_,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(p,this.triCam);const F=this.texW,z=this.texH;P(d);const M=i.matrixWorld.elements,N=new U(M[0],M[1],M[2]).normalize(),v=new U(M[4],M[5],M[6]).normalize(),w=o*.5,s=w*c,k=a.dot(N)*ce/d,I=a.dot(v)*ue/d,H=s*ce/d,X=w*ue/d,Z=Math.floor(k-H)-2,J=Math.ceil(k+H)+2,V=Math.floor(I-X)-2,R=Math.ceil(I+X)+2,D=Math.min(4096,Math.max(4,J-Z)*3),G=Math.min(2048,Math.max(4,R-V));(D!==this.blendTexW||G!==this.blendTexH)&&(this.blendTexW=D,this.blendTexH=G,this.blendTriRT.setSize(D,G));const C=Z-1/6,S=C+D/3,j=V-.5,dt=j+G;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(C-k)*d/ce,this.triCam.right=(S-k)*d/ce,this.triCam.bottom=(j-I)*d/ue,this.triCam.top=(dt-I)*d/ue,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,D,G),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(_,1),t.clear(!0,!0,!1),t.render(f,this.triCam),t.render(p,this.triCam),this.quadMat.uniforms.uLodMix.value=B,this.quadMat.uniforms.uLatticeCenterB.value.set(k,I),this.quadMat.uniforms.uLatticeHalfB.value.set(H,X),this.quadMat.uniforms.uGridOriginB.value.set(Z,V),this.quadMat.uniforms.uTexSizeB.value.set(D,G),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,b,A),t.render(this.quadScene,this.quadCam),{texW:F,texH:z,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function Wa(){const O=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),a=new Uint16Array(36);let o=0,c=0;for(const l of O){const f=o;for(const p of l.v)t[o*3]=p[0],t[o*3+1]=p[1],t[o*3+2]=p[2],i[o]=l.fid,o++;a[c++]=f,a[c++]=f+1,a[c++]=f+2,a[c++]=f,a[c++]=f+2,a[c++]=f+3}return{position:t,faceId:i,index:a}}function Ne(O,t=.68){const i=[],a=[],o=new Set;for(const f of O){const p=Math.max(1,Math.ceil(f.sx/t)),_=Math.max(1,Math.ceil(f.sy/t)),m=Math.max(1,Math.ceil(f.sz/t));for(let d=0;d<p;d++)for(let B=0;B<_;B++)for(let P=0;P<m;P++){if(!(d===0||d===p-1||B===0||B===_-1||P===0||P===m-1))continue;const A=f.x+(d+.5)/p*f.sx,F=f.y+(B+.5)/_*f.sy,z=f.z+(P+.5)/m*f.sz,M=`${Math.round(A*2)},${Math.round(F*2)},${Math.round(z*2)}`;o.has(M)||(o.add(M),i.push(A,F,z),a.push(f.r,f.g,f.b))}}const c=Wa(),l=new Ds;return l.setAttribute("position",new gt(c.position,3)),l.setAttribute("aFaceId",new gt(c.faceId,1)),l.setIndex(new gt(c.index,1)),l.setAttribute("aVoxelLocal",new Ge(new Float32Array(i),3)),l.setAttribute("aVoxelColor",new Ge(new Float32Array(a),3)),l.instanceCount=i.length/3,l}function Sr(O,t,i){const a=new de,o=new de,c=R=>{const D={value:new U},G={value:new za},C={value:1},S={value:1},j=new fe({glslVersion:he,vertexShader:mr,fragmentShader:Ea,uniforms:{...i,uPropPos:D,uPropRot:G,uPropScale:C,uVoxSize:S,uEmissive:{value:R}},side:Ls}),dt=new fe({glslVersion:he,vertexShader:_r,fragmentShader:Ga,uniforms:{uPropPos:D,uPropRot:G,uPropScale:C,uVoxSize:S},side:Ti});return{mainMat:j,shadowMat:dt,posU:D,rotU:G,scaleU:C,voxSizeU:S}},l=Ne([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),f=c(1),p=new ut(l,f.mainMat),_=new ut(l,f.shadowMat);p.frustumCulled=!1,_.frustumCulled=!1;const m=new U(O.x+26,O.y+42,O.z-22);a.add(p),o.add(_);const d=Ne([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),B=c(1),P=new ut(d,B.mainMat),b=new ut(d,B.shadowMat);P.frustumCulled=!1,b.frustumCulled=!1;const A=new U(t.x-10,t.y+18,t.z+10);a.add(P),o.add(b);const F=Ne([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),z=c(0),M=new ut(F,z.mainMat);M.frustumCulled=!1,M.visible=!1,a.add(M);const N=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),v=Ne([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),w=[];for(let R=0;R<24;R++){const D=R%3===0,G=c(D?0:1),C=new ut(D?v:N,G.mainMat);C.frustumCulled=!1,C.visible=!1,a.add(C),w.push({mesh:C,mats:G,pos:new U,vel:new U,rot:new ya,rotVel:new U})}let s=99;const k=new ya,I=new dr,H=new za;function X(R,D,G,C){k.set(D,G,C),I.makeRotationFromEuler(k),H.setFromMatrix4(I),R.value.copy(H)}function Z(R){s=0,z.posU.value.copy(R),M.visible=!0;for(let D=0;D<w.length;D++){const G=w[D],C=D/w.length*Math.PI*2+D%5*.2,S=16+D%7*5;G.pos.copy(R),G.mats.posU.value.copy(R),G.mesh.visible=!0,G.vel.set(Math.cos(C)*S,22+D%6*7,Math.sin(C)*S),G.rot.set(0,0,0),G.rotVel.set(3+D%4,2+D%5,4-D%3)}}function J(R,D,G){if(f.posU.value.set(m.x+Math.cos(R*.35)*14,m.y+Math.sin(R*1.8)*3,m.z+Math.sin(R*.35)*14),X(f.rotU,Math.sin(R*1.4)*.08,R*.55,Math.cos(R*1.1)*.06),f.voxSizeU.value=G,B.posU.value.set(A.x,A.y+Math.sin(R*2.2)*3.5,A.z),X(B.rotU,R*.9,R*1.35,R*.65),B.voxSizeU.value=G,s<2.2){s+=D;const C=s<.45?.5+s*3.8:Math.max(.1,2.2-(s-.45)*2.6);M.visible=s<1.25,z.scaleU.value=C,z.voxSizeU.value=G,X(z.rotU,s*3.2,s*4.7,s*2.1);for(const S of w)S.vel.y-=55*D,S.pos.addScaledVector(S.vel,D),S.mats.posU.value.copy(S.pos),S.rot.x+=S.rotVel.x*D,S.rot.y+=S.rotVel.y*D,S.rot.z+=S.rotVel.z*D,X(S.mats.rotU,S.rot.x,S.rot.y,S.rot.z),S.mats.scaleU.value=Math.max(.4,1-s/2.6),S.mats.voxSizeU.value=G;if(s>=2.2){M.visible=!1;for(const S of w)S.mesh.visible=!1}}}function V(R){a.visible=R,o.visible=R}return{group:a,shadowGroup:o,update:J,triggerExplosion:Z,setVisible:V}}const As=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class Ws{constructor(t,i){n(this,"e");n(this,"handle");n(this,"masksPtr");n(this,"terrainPtr");n(this,"unitsPtr");n(this,"hudPtr");n(this,"assetMetaPtr");n(this,"assetMetaLen",0);n(this,"instOutPtr");n(this,"sumOutPtr");n(this,"lightsOutPtr");n(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(64,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const a=await fetch(t);if(!a.ok)return null;const o=await a.arrayBuffer(),{instance:c}=await WebAssembly.instantiate(o,{}),l=c.exports;return!l.sim_create||!l.blood_alloc?null:new Ws(l,i)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let o=0;o<i;o++){const c=t[o];a[o*4+0]=c.voxelOffset>>>0,a[o*4+1]=c.voxelCount>>>0,a[o*4+2]=c.originX>>>0,a[o*4+3]=c.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,i){return this.e.sim_command_move(this.handle,t|0,i|0)!==0}castBlast(t,i,a,o){const c=this.e.sim_cast_blast(this.handle,t,i,a,o|0);return{hits:c&255,mutated:c>>>8&255,totalDmg:c>>>16&65535}}previewBlast(t,i,a,o){return this.e.sim_preview_blast(this.handle,t,i,a,o|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}undo(){return this.e.sim_undo(this.handle)!==0}packGpuInstances(t,i,a,o,c){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const l=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,a>>>0,o>>>0,c,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,f=this.e.memory.buffer,p=new Uint32Array(f,this.sumOutPtr,3);return{view:new Uint32Array(f,this.instOutPtr,l*8),count:l,maxVox:p[1]||128,totalVox:p[2]||0}}packGpuLights(t,i,a){return this.e.sim_pack_lights(t>>>0,i>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],isTower:i[o*4+3]>.5});return a}drainAiBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let o=0;o<t;o++)a.push({cx:i[o*4],cz:i[o*4+1],radius:i[o*4+2],elemCode:Math.round(i[o*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,a=new Uint32Array(i,this.masksPtr,64);t.set(a,0);const o=new Uint8Array(i,this.terrainPtr,1024);for(let c=0;c<256;c++)t[64+c]=(o[c*4+0]|o[c*4+1]<<8|o[c*4+2]<<16|o[c*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),a=[];for(let o=0;o<t;o++){const c=o*8;a.push({posX:i[c+0],posZ:i[c+1],rot4:Math.round(i[c+2]),team:Math.round(i[c+3]),clipId:Math.round(i[c+4]),chp:Math.round(i[c+5]),mhp:Math.round(i[c+6]),alive:i[c+7]>.5})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,13);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,13);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9],collapsedMask:t[10]>>>0,undoDepth:t[11],lastAiActions:t[12]}}}const Pa=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],Rs=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],qe=["Day","Dusk","Night","Dawn"],Xe=["OFF","Rain","Snow","Embers"],Ye=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function Tr(O){try{const t=await fetch(O);if(!t.ok)return null;let i;if(O.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const s=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(s)).arrayBuffer()}else i=await t.arrayBuffer();const a=new DataView(i),o=new Uint8Array(i);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const c=a.getUint32(8,!0),l=a.getUint32(12,!0),f=a.getUint32(16,!0),p=a.getUint32(20,!0),_=a.getUint32(24,!0),m=a.getUint32(28,!0);let d=32;const B=c*16,P=o.slice(d,d+B);d+=B;const b=[];for(let s=0;s<l;s++)b.push({voxelOffset:a.getUint32(d,!0),voxelCount:a.getUint32(d+4,!0),width:a.getUint32(d+8,!0),height:a.getUint32(d+12,!0),depth:a.getUint32(d+16,!0),originX:a.getUint32(d+20,!0),originY:a.getUint32(d+24,!0),originZ:a.getUint32(d+28,!0)}),d+=32;const A=f*4,F=o.slice(d,d+A);d+=A;const z=p*8,M=o.slice(d,d+z);d+=z;const N=[];for(let s=0;s<_;s++)N.push({frameCount:a.getUint32(d,!0),fps:a.getUint32(d+4,!0)}),d+=8;const v=_*m*12*16,w=o.slice(d,d+v);return{paletteBytes:P,assets:b,staticVoxelBytes:F,rigVoxelBytes:M,rigVoxelCount:p,clips:N,clipFrameBytes:w}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const Fr=`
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
      if (!on_bridge) { river_cut = 1.0 - smoothstep(6.0 * scale_r, 24.0 * scale_r, moat_ring); }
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
`,Gr=`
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
    river_cut = select(1.0 - smoothstep(6.0 * scale_r, 24.0 * scale_r, moat_ring), 0.0, on_bridge);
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
  let collapsed_mask = i32((u32(max(0, i32(round(u.env_params.w)))) >> 4u) & 0xFFFu);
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
`,Ir=`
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
`,Ar=`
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
`,Rr=`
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
        let fresnel = clamp(0.30 + 0.42 * pow(clamp(1.0 - dot(-rd, wn), 0.0, 1.0), 3.0), 0.24, 0.72);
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
`,Ur=`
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
    let line = 1.0 - smoothstep(0.015, 0.075, edge_dist);
    val = vec4<f32>(mix(val.rgb, val.rgb * 0.35 + vec3<f32>(0.05, 0.14, 0.26), line * 0.65), val.a);
  }
  textureStore(hdr_out, px, val);
}
`,Er=`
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
  var w = array<f32, 6>(0.196482, 0.175713, 0.121703, 0.065984, 0.028002, 0.009300);
  var acc = bright_fetch(hp, flim) * w[0];
  for (var i = 1; i <= 5; i = i + 1) {
    let off = i * 2;
    acc = acc + bright_fetch(vec2<i32>(clamp(hp.x + off, 0, HW - 1), hp.y), flim) * w[i];
    acc = acc + bright_fetch(vec2<i32>(clamp(hp.x - off, 0, HW - 1), hp.y), flim) * w[i];
  }
  textureStore(bloom_a, hp, vec4<f32>(acc, 1.0));
}
`,Lr=`
@group(0) @binding(0) var bloom_a: texture_2d<f32>;
@group(0) @binding(1) var bloom_b: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> dims: vec4<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let HW = i32(dims.z);
  let HH = i32(dims.w);
  let hp = vec2<i32>(i32(gid.x), i32(gid.y));
  if (hp.x >= HW || hp.y >= HH) { return; }

  var w = array<f32, 6>(0.196482, 0.175713, 0.121703, 0.065984, 0.028002, 0.009300);
  var acc = textureLoad(bloom_a, hp, 0).rgb * w[0];
  for (var i = 1; i <= 5; i = i + 1) {
    let off = i * 2;
    acc = acc + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y + off, 0, HH - 1)), 0).rgb * w[i];
    acc = acc + textureLoad(bloom_a, vec2<i32>(hp.x, clamp(hp.y - off, 0, HH - 1)), 0).rgb * w[i];
  }
  textureStore(bloom_b, hp, vec4<f32>(acc, 1.0));
}
`,Dr=`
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
`,Wr=`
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
  return vec4<f32>(textureSample(src_tex, src_samp, in.uv).rgb, 1.0);
}
`;function Ca(O,t,i,a){return(O&3|(t&255)<<8|(i&255)<<16|(a&255)<<24)>>>0}function Hr(O,t,i){return(O&255|(t&255)<<8|(i&255)<<16)>>>0}const Rt=class Rt{constructor(t,i,a,o,c,l,f,p,_,m,d,B,P,b,A,F,z,M){n(this,"canvas");n(this,"adapterName");n(this,"maxStorageMiB");n(this,"availableTiers");n(this,"hasRealAssets");n(this,"hasBloodWasm");n(this,"onFatalError",null);n(this,"fatalTriggered",!1);n(this,"surfaceErrCount",0);n(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);n(this,"device");n(this,"bloodSim");n(this,"context");n(this,"canvasFormat");n(this,"fxPipe");n(this,"fluidPipe");n(this,"stampPipe");n(this,"particlesPipe");n(this,"renderPipe");n(this,"triResolvePipe");n(this,"bloomHPipe");n(this,"bloomVPipe");n(this,"postPipe");n(this,"blitPipe");n(this,"sampler");n(this,"pack");n(this,"uniformBuf");n(this,"fluidSeedUniformBuf");n(this,"fluidBlastUniformBuf");n(this,"fluidStepUniformBuf");n(this,"stampUniformBuf");n(this,"particleHarvestUniformBuf");n(this,"particleStepUniformBuf");n(this,"bloomDimsBuf");n(this,"postUniformBuf");n(this,"statsBuf");n(this,"statsReadBuf");n(this,"paletteBuf");n(this,"staticVoxBuf");n(this,"rigVoxBuf");n(this,"clipFramesBuf");n(this,"instancesBuf");n(this,"lightsBuf");n(this,"cratersBuf");n(this,"particlesBuf");n(this,"tacticalMasksBuf");n(this,"statsZero",new Uint32Array(4));n(this,"statsPending",!1);n(this,"voxelBuf");n(this,"brickBuf");n(this,"heightBuf");n(this,"fluidABuf");n(this,"fluidBBuf");n(this,"hdrTex");n(this,"triHdrTex");n(this,"bloomATex");n(this,"bloomBTex");n(this,"outTex");n(this,"triTexW",0);n(this,"triTexH",0);n(this,"fxBindGroupA");n(this,"fxBindGroupB");n(this,"fluidSeedBG");n(this,"fluidBlastBG_AB");n(this,"fluidBlastBG_BA");n(this,"fluidStepBG_AB");n(this,"fluidStepBG_BA");n(this,"stampBindGroup");n(this,"particlesHarvestBindGroup");n(this,"particlesStepBindGroup");n(this,"renderBindGroup");n(this,"renderTriBindGroup");n(this,"triResolveBindGroup");n(this,"bloomHBindGroup");n(this,"bloomVBindGroup");n(this,"postBindGroup");n(this,"blitBindGroup");n(this,"texW",0);n(this,"texH",0);n(this,"halfW",0);n(this,"halfH",0);n(this,"tierIdx",0);n(this,"fxPresetIdx",0);n(this,"todIdx",0);n(this,"weatherIdx",0);n(this,"mapIdx",0);n(this,"tacticalOn",!1);n(this,"triGridEnabled",!0);n(this,"triGridLines",!1);n(this,"lastTriActive",!1);n(this,"lastTriCols",0);n(this,"lastTriRows",0);n(this,"uniformF32",new Float32Array(40));n(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));n(this,"fluidSeedF32",new Float32Array(12));n(this,"fluidBlastF32",new Float32Array(12));n(this,"fluidStepF32",new Float32Array(12));n(this,"stampUniformU32",new Uint32Array(8));n(this,"particleHarvestF32",new Float32Array(20));n(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));n(this,"particleStepF32",new Float32Array(20));n(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));n(this,"bloomDimsF32",new Float32Array(4));n(this,"postUniformF32",new Float32Array(4));n(this,"instancesBufCpu",new Int32Array(384*8));n(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));n(this,"lightsBufCpu",new Float32Array(128));n(this,"cratersBufCpu",new Float32Array(128));n(this,"tacticalMasksCpu",new Uint32Array(320));n(this,"elemIdx",0);n(this,"hoverPreviewDmg",0);n(this,"craters",[]);n(this,"craterSnapshots",[]);n(this,"pendingBolts",[]);n(this,"nextAmbientBoltS",0);n(this,"craterRing",0);n(this,"collapsedMask",0);n(this,"cursorX",256);n(this,"cursorZ",256);n(this,"cursorActive",!1);n(this,"pendingBurstX",256);n(this,"pendingBurstZ",256);n(this,"pendingBurstRad",24);n(this,"pendingBurstPhase",-1);n(this,"burstRingIdx",0);n(this,"fluidFlip",0);n(this,"fluidNeedsSeed",!0);n(this,"pendingFluidBlast",!1);n(this,"pendingFluidBlastElem",0);n(this,"fluidActiveFrames",90);n(this,"tacUnits",[]);n(this,"selectedUnitIdx",2);n(this,"movePath",[]);n(this,"pathStep",0);n(this,"lastStampedVox",0);n(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=a,this.canvasFormat=o,this.adapterName=c,this.maxStorageMiB=l,this.pack=z,this.bloodSim=M,this.hasRealAssets=z!==null,this.hasBloodWasm=M!==null,this.availableTiers=Pa.filter(v=>v.vramMiB<=l),this.availableTiers.length===0&&(this.availableTiers=[Pa[0]]),this.fxPipe=f,this.fluidPipe=p,this.stampPipe=_,this.particlesPipe=m,this.renderPipe=d,this.triResolvePipe=B,this.bloomHPipe=P,this.bloomVPipe=b,this.postPipe=A,this.blitPipe=F,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const N=(v,w)=>{const s=v&&v.byteLength>0?v.byteLength:w,k=i.createBuffer({size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return v&&v.byteLength>0&&i.queue.writeBuffer(k,0,v.buffer,v.byteOffset,v.byteLength),k};this.paletteBuf=N(z?z.paletteBytes:null,4096),this.staticVoxBuf=N(z?z.staticVoxelBytes:null,64),this.rigVoxBuf=N(z?z.rigVoxelBytes:null,64),this.clipFramesBuf=N(z?z.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&z&&this.bloodSim.uploadAssetMeta(z.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(Rt.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Rt.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[a,o,c]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),Tr("./srpg_pack.bin.gz"),Ws.tryLoad("./srpg_sim.wasm",0)]);if(!a)return Rt.lastInitError="No WebGPU adapter available",null;const l=64*1024*1024;if(a.limits.maxStorageBufferBindingSize<l||a.limits.maxBufferSize<l||a.limits.maxStorageBuffersPerShaderStage<8)return Rt.lastInitError=`Adapter limits too small (storage=${Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${a.limits.maxStorageBuffersPerShaderStage})`,null;const f=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),p=Math.min(a.limits.maxBufferSize,256*1024*1024);i=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:f,maxBufferSize:p}});const _=t.getContext("webgpu");if(!_)return Rt.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const m=navigator.gpu.getPreferredCanvasFormat();_.configure({device:i,format:m,alphaMode:"premultiplied"});const d=a.info,B=(d==null?void 0:d.description)||(d==null?void 0:d.device)||(d==null?void 0:d.vendor)||"WebGPU Hardware",P=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),b=i,A=async(R,D)=>{const G=b.createShaderModule({label:R,code:D});if(typeof G.getCompilationInfo=="function"){const S=(await G.getCompilationInfo()).messages.filter(j=>j.type==="error");if(S.length>0)throw new Error(`WGSL ${R}: ${S.map(j=>`L${j.lineNum}: ${j.message}`).join("; ")}`)}return b.createComputePipelineAsync({label:R,layout:"auto",compute:{module:G,entryPoint:"main"}})};b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory");const F=b.createShaderModule({label:"blit",code:Wr}),[z,M,N,v,w,s,k,I,H,X]=await Promise.all([A("world_fx",Gr),A("fluid_sim",Fr),A("stamp_units",Ir),A("particles_sim",Ar),A("voxel_render",Rr),A("tri_resolve",Ur),A("bloom_h",Er),A("bloom_v",Lr),A("post_composite",Dr),b.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:F,entryPoint:"vs"},fragment:{module:F,entryPoint:"fs",targets:[{format:m}]},primitive:{topology:"triangle-list"}})]),Z=new Rt(t,b,_,m,B,P,z,M,N,v,w,s,k,I,H,X,o,c),J=await b.popErrorScope(),V=await b.popErrorScope();if(J||V){const R=(V||J).message;return Rt.lastInitError=R,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",R),b.destroy(),null}return b.addEventListener("uncapturederror",R=>{var G;const D=((G=R.error)==null?void 0:G.message)||"Uncaptured WebGPU error";Z.triggerFatal(`WebGPU error: ${D}`)}),b.lost.then(R=>{R.reason!=="destroyed"&&Z.triggerFatal(`WebGPU device lost: ${R.message||R.reason}`)}),Z}catch(a){const o=a instanceof Error?a.message:String(a);if(Rt.lastInitError=o,console.warn("[webgpu] Init failed, falling back to WebGL2:",a),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,o]of t)this.tacUnits.push({team:0,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,o]of i)this.tacUnits.push({team:1,tileX:a,tileZ:o,posX:a*16+8,posZ:o*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const a=this.tier.wx/512,o=(t*16+8)*a,c=(i*16+8)*a;for(const l of this.craters){const f=o-l.cx,p=c-l.cz,_=f*f+p*p;if(_<(l.radius*.58)**2)return 99;if(_<(l.radius*1.08)**2)return 2}if(this.mapIdx===0){const l=t*16+8-256,f=i*16+8-256,p=l*l+f*f,_=Math.abs(l)<18||Math.abs(f)<18;if(p>14884&&p<21904&&!_||Math.abs(l)<24&&Math.abs(f)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu),this.collapsedMask=this.bloodSim.readHud().collapsedMask)}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,a,o,c){const l={cx:t,cz:i,radius:a,bornTimeS:Math.max(.01,o),isLightning:c===2};this.craters.length<32?this.craters.push(l):this.craters[this.craterRing%32]=l,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=c,this.fluidActiveFrames=420}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const c of a)this.pushVisualCrater(c.cx*i,c.cz*i,c.radius*i,t,0);const o=this.bloodSim.drainAiBlasts();for(const c of o)this.pushVisualCrater(c.cx*i,c.cz*i,c.radius*i,t,c.elemCode)}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const i=new Int32Array(1024).fill(999);i[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const a=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<12;o++){let c=!1;for(let l=1;l<31;l++)for(let f=1;f<31;f++){const p=i[l*32+f];if(!(p>=t.moveRange))for(const[_,m]of a){const d=f+_,B=l+m,P=this.tileMoveCost(d,B);if(P>=99)continue;const b=p+P;b<=t.moveRange&&b<i[B*32+d]&&(i[B*32+d]=b,this.tacticalMasksCpu[B]|=1<<d>>>0,c=!0)}}if(!c)break}for(let o=this.pathStep;o<this.movePath.length;o++){const c=this.movePath[o];this.tacticalMasksCpu[32+c.z]|=1<<c.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,i){const a=this.tier.wx/512,o=Math.max(1,Math.min(30,Math.floor(t/a/16))),c=Math.max(1,Math.min(30,Math.floor(i/a/16)));if(this.bloodSim){const b=this.bloodSim.commandMove(o,c);return this.syncFromBloodWasm(),b}for(let b=0;b<this.tacUnits.length;b++){const A=this.tacUnits[b];if(A.team===0&&A.hp>0&&Math.abs(A.tileX-o)<=1&&Math.abs(A.tileZ-c)<=1)return this.selectedUnitIdx=b,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const l=this.tacUnits[this.selectedUnitIdx];if(!l||this.tileMoveCost(o,c)>=99)return!1;const f=new Int32Array(1024).fill(999),p=new Int32Array(1024).fill(-1),_=l.tileZ*32+l.tileX,m=c*32+o;f[_]=0;const d=[[1,0],[-1,0],[0,1],[0,-1]];for(let b=0;b<20;b++){let A=!1;for(let F=1;F<31;F++)for(let z=1;z<31;z++){const M=F*32+z,N=f[M];if(!(N>=l.moveRange))for(const[v,w]of d){const s=z+v,k=F+w,I=this.tileMoveCost(s,k);if(I>=99)continue;const H=N+I,X=k*32+s;H<=l.moveRange&&H<f[X]&&(f[X]=H,p[X]=M,A=!0)}}if(!A)break}if(f[m]>l.moveRange)return!1;const B=[];let P=m;for(let b=0;P!==_&&P>=0&&b<64;b++)B.push({x:P%32,z:Math.floor(P/32)}),P=p[P];return this.movePath=B.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const a of this.tacUnits)a.actionTimer>0&&(a.actionTimer-=t,a.actionTimer<=0&&(a.actionTimer=0,a.clipId=0));const i=this.tacUnits[this.selectedUnitIdx];if(i&&this.pathStep<this.movePath.length){const a=this.movePath[this.pathStep],o=a.x*16+8,c=a.z*16+8,l=o-i.posX,f=c-i.posZ,p=Math.hypot(l,f),_=76*t;i.clipId=1,Math.abs(l)>Math.abs(f)?i.rot4=l>0?1:3:i.rot4=f>0?0:2,p<=_?(i.posX=o,i.posZ=c,i.tileX=a.x,i.tileZ=a.z,this.pathStep++,this.pathStep>=this.movePath.length&&(i.clipId=0,this.recomputeTacticalMasks())):(i.posX+=l/p*_,i.posZ+=f/p*_)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Rs[this.fxPresetIdx]}get todLabel(){return qe[this.todIdx]}get weatherLabel(){return Xe[this.weatherIdx]}get mapLabel(){return Ye[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return As[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%As.length,this.elementPreset}setElementCode(t){const i=As.findIndex(a=>a.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;this.pushCraterSnapshot();const i=this.bloodSim.nextTurn();return this.drainBloodEvents(t),this.syncFromBloodWasm(),i}undo(){if(!this.bloodSim||!this.bloodSim.undo())return!1;const i=this.craterSnapshots.pop();return i&&(this.craters=i,this.lastStats.craterCount=this.craters.length),this.fluidActiveFrames=120,this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Rs.length,this.fxPreset}setFxPreset(t){const i=Rs.findIndex(a=>a.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%qe.length,this.todLabel}setTod(t){this.todIdx=(t%qe.length+qe.length)%qe.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Xe.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%Xe.length+Xe.length)%Xe.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%Ye.length+Ye.length)%Ye.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(a=>a.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,a=i.wx>>>3,o=i.wy>>>3,c=i.wz>>>3,l=a*o*c,f=l*512,p=(l+a*c)*4,_=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:_,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[],this.craterRing=0,this.collapsedMask=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:l,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((f+p+_+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,a,o=34){const c=Math.cos(t.pitch),l=Math.sin(t.pitch),f=Math.cos(t.yaw),p=Math.sin(t.yaw),_=c*f,m=-l,d=c*p,B=-p,P=f,b=-P*m,A=P*_-B*d,F=B*m,z=this.texW/Math.max(1,this.texH),M=t.orthoH*.5,N=this.tier.wx*1.05,v=t.camX-_*N+B*(i*M*z)+b*(a*M),w=t.camY-m*N+A*(a*M),s=t.camZ-d*N+P*(i*M*z)+F*(a*M),k=m<-.01?(o-w)/m:N;return[Math.max(8,Math.min(this.tier.wx-8,v+_*k)),Math.max(8,Math.min(this.tier.wz-8,s+d*k))]}setCursor(t,i,a){if(this.cursorX=t,this.cursorZ=i,this.cursorActive=a,a&&this.bloodSim){const o=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/o,i/o,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,i,a,o,c){this.pushCraterSnapshot();const l=c!==void 0?c:this.elementPreset.code;this.pushVisualCrater(t,i,a,o,l);const f=this.tier.wx/512;if(l===2){const p=[.09,.19,.3,.42,.55];for(let _=0;_<p.length;_++){const m=_*1.2566+(t+i)*.037+Math.sin(o+_)*.4,d=(28+_*12)*f,B=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(m)*d)),P=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(m)*d));this.pendingBolts.push({cx:B,cz:P,radius:(8+_%3*1.4)*f,fireAtS:o+p[_]})}}if(this.bloodSim){this.bloodSim.castBlast(t/f,i/f,a/f,l),this.drainBloodEvents(o),this.syncFromBloodWasm();return}for(const p of this.tacUnits)p.team===1&&p.hp>0&&Math.hypot(p.posX*f-t,p.posZ*f-i)<=a*1.4&&(p.hp=Math.max(0,p.hp-45),p.clipId=3,p.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const a=this.isMobileDevice?1:1.5,o=Math.min(window.devicePixelRatio||1,a),c=Math.max(64,Math.floor(t*o)),l=Math.max(64,Math.floor(i*o));if(c===this.texW&&l===this.texH)return;this.texW=c,this.texH=l,this.halfW=Math.max(32,c>>>1),this.halfH=Math.max(32,l>>>1),this.canvas.width=c,this.canvas.height=l,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const f=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[c,l,1],format:"rgba16float",usage:f}),!this.triHdrTex){const p=this.isMobileDevice?512:1024;this.triTexW=p,this.triTexH=p,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:f})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:f}),this.outTex=this.device.createTexture({size:[c,l,1],format:"rgba8unorm",usage:f}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),a=this.bloomBTex.createView(),o=this.outTex.createView(),c=p=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:p}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=c(this.fluidABuf),this.fxBindGroupB=c(this.fluidBBuf);const l=(p,_,m)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:p}},{binding:2,resource:{buffer:_}},{binding:3,resource:{buffer:m}}]});this.fluidSeedBG=l(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=l(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=l(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const f=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:f},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:o},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:o},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let a=0;a<i;a++){const o=this.craters[a];t[a*4+0]=o.cx,t[a*4+1]=o.cz,t[a*4+2]=o.radius,t[a*4+3]=o.isLightning?-Math.max(.01,o.bornTimeS):o.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const a=this.tier,o=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const v=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,o,t);return this.lastStampedVox=v.totalVox,this.lastStats.stampedVoxels=v.totalVox,v.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,v.view.buffer,v.view.byteOffset,v.view.byteLength),this.stampUniformU32[0]=v.count,this.stampUniformU32[1]=v.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:v.count,maxVox:v.maxVox}}const c=a.wx>>>1,l=a.wz>>>1,f=a.wx/512,p=a.wy>=256?1:2,_=this.instancesBufCpu,m=this.instancesBufU32;let d=0,B=128,P=0;const b=(v,w,s,k,I,H,X,Z)=>{if(d>=384)return;const J=d*8;_[J+0]=v|0,_[J+1]=w|0,_[J+2]=s|0,m[J+3]=k>>>0,m[J+4]=I>>>0,m[J+5]=H>>>0,m[J+6]=X>>>0,m[J+7]=Z>>>0,X>B&&(B=X),P+=X,d++},A=(v,w,s,k,I,H,X,Z)=>{const J=15+v%3*16+w%16;if(J>=i.assets.length)return;const V=i.assets[J];b(Math.round(k),I,Math.round(H),Ca(X,Z,0,0),1,V.voxelOffset,V.voxelCount,Hr(s,0,0))},F=(v,w,s,k,I)=>{if(v>=i.assets.length)return;const H=i.assets[v],X=I>1?128|I:1;b(Math.round(w*f),0,Math.round(s*f),Ca(k,X,H.originX,H.originZ),2,H.voxelOffset,H.voxelCount,0)},z=Math.floor(t*10);A(1,z,2,c,0,l,2,p),A(0,z+4,0,c-38*f,0,l-32*f,2,p),A(0,z+8,0,c+38*f,0,l-32*f,2,p),A(2,z+2,1,c-32*f,0,l+38*f,1,p),A(2,z+10,1,c+32*f,0,l+38*f,3,p),i.assets.length>=14&&(F(6,256,360,0,3),F(6,256,152,2,3),F(7,152,256,1,3),F(7,360,256,3,3),F(5,188,362,0,2),F(5,324,362,0,2),F(5,188,150,2,2),F(5,324,150,2,2),F(11,206,306,0,3),F(11,306,306,0,3),F(11,206,206,0,3),F(11,306,206,0,3),F(12,178,322,0,2),F(12,334,322,0,2),F(12,178,190,0,2),F(12,334,190,0,2),F(9,112,384,0,2),F(9,400,384,1,2),F(9,112,128,2,2),F(9,400,128,3,2),F(13,148,330,0,2),F(13,364,330,0,2));for(let v=0;v<this.tacUnits.length;v++){const w=this.tacUnits[v];if(w.hp<=0)continue;const s=w.clipId>=2?12:7.5,k=Math.floor(t*s+v*1.7)%16,I=v===this.selectedUnitIdx?2:w.team;A(v%3,k,I,w.posX*f,0,w.posZ*f,w.rot4,2)}const M=Math.min(40,Math.floor(o/3)),N=o-M;for(let v=0;v<o;v++){const w=v<M,I=(w?v:v-M)/(w?M:N)*Math.PI*2,H=w?(76+v%2*14)*f:(190+v%3*18)*f,X=c+Math.cos(I)*H,Z=l+Math.sin(I)*H,J=v%7===0?2:v%2===0?0:1,R=Math.floor(t*(w?11:8)+v*1.3)%16;A(v%3,R,J,X,0,Z,v%4,2)}return this.lastStampedVox=P,this.lastStats.stampedVoxels=P,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,d*32),this.stampUniformU32[0]=d,this.stampUniformU32[1]=B,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:d,maxVox:B}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const m=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,m.buffer,m.byteOffset,m.byteLength);return}const a=i.wx*.5,o=i.wz*.5,c=i.wx/512,l=this.lightsBufCpu;let f=0;const p=(m,d,B,P,b,A,F,z)=>{const M=f*8;l[M+0]=m,l[M+1]=d,l[M+2]=B,l[M+3]=P,l[M+4]=b,l[M+5]=A,l[M+6]=F,l[M+7]=z,f++};p(a,130,o,145*c,1,.78,.25,1.55),p(a-36*c,95,o-36*c,95*c,.15,.92,1,1.35),p(a+36*c,95,o-36*c,95*c,.15,.92,1,1.35);const _=1.35+Math.sin(t*9)*.18;p(178*c,58,322*c,95*c,1,.44,.1,_),p(334*c,58,322*c,95*c,1,.44,.1,_),p(178*c,58,190*c,95*c,1,.44,.1,_),p(334*c,58,190*c,95*c,1,.44,.1,_);for(let m=0;m<9;m++){const d=t*(.65+m%3*.22)+m*.69813,B=(78+m%3*48)*c,P=a+Math.cos(d)*B,b=o+Math.sin(d)*B,A=64+Math.sin(t*2.5+m)*20,F=m%3===0?[.18,.92,1]:m%3===1?[.95,.25,1]:[1,.68,.15];p(P,A,b,85*c,F[0],F[1],F[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const a=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),o=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));a<=this.triTexW&&o<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,o),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const o=Math.atan(Math.SQRT1_2),c=(t.yaw-Math.PI*.25)/(Math.PI*.5),l=Math.abs(c-Math.round(c));if(!(Math.abs(t.pitch-o)<.002&&l<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const p=Math.cos(t.pitch),_=Math.sin(t.pitch),m=Math.cos(t.yaw),d=Math.sin(t.yaw),B=-d,P=m,b=_*m,A=p,F=_*d,z=this.texW/Math.max(1,this.texH),M=t.orthoH*.5,N=M*z,v=Math.SQRT2,w=Math.sqrt(6),s=(t.camX*B+t.camZ*P)*v,k=(t.camX*b+t.camY*A+t.camZ*F)*w,I=N*v,H=M*w,X=Math.floor(s-I)-2,Z=Math.ceil(s+I)+2,J=Math.floor(k-H)-2,V=Math.ceil(k+H)+2,R=Math.max(4,Z-X),D=Math.max(4,V-J),G=this.texW*this.texH;return{active:R<=2048&&D<=2048&&R*D<G*.9,uCenter:s,vCenter:k,uHalf:I,vHalf:H,c0:X,r0:J,cols:R,rows:D}}writeUniforms(t,i,a,o,c,l,f,p,_){const m=this.tier,d=this.uniformF32,B=this.uniformU32,P=p!==void 0?p:this.fxPreset.mode,b=this.computeTriLattice(t,_);b.active&&this.ensureTriTexSize(b.cols,b.rows),this.lastTriActive=b.active,this.lastTriCols=b.cols,this.lastTriRows=b.rows,d[0]=t.camX,d[1]=t.camY,d[2]=t.camZ,d[3]=t.orthoH,d[4]=t.yaw,d[5]=t.pitch,d[6]=this.texW,d[7]=this.texH,d[8]=i,d[9]=l,d[10]=f,d[11]=P,d[12]=o,d[13]=.65,d[14]=c,d[15]=16,d[16]=this.cursorX,d[17]=this.cursorZ,d[18]=this.craters.length,d[19]=this.cursorActive?1:0,d[20]=this.todIdx,d[21]=this.weatherIdx,d[22]=this.mapIdx,d[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,B[24]=m.wx,B[25]=m.wy,B[26]=m.wz,B[27]=m.wx>>>3,B[28]=m.wx>>>3,B[29]=m.wy>>>3,B[30]=m.wz>>>3,B[31]=0,d[32]=b.uCenter,d[33]=b.vCenter,d[34]=b.uHalf,d[35]=b.vHalf,d[36]=b.c0,d[37]=b.r0,d[38]=b.active?b.cols:0,d[39]=b.active?b.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const A=(z,M,N,v,w)=>{z[0]=N,z[1]=v,z[2]=this.mapIdx,z[3]=P,z[4]=this.pendingBurstX,z[5]=this.pendingBurstZ,z[6]=this.pendingBurstRad,z[7]=w,z[8]=m.wx,z[9]=m.wz,z[10]=i,z[11]=0,this.device.queue.writeBuffer(M,0,z.buffer,0,48)};this.fluidNeedsSeed&&A(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&A(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),A(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const F=(z,M,N,v)=>{z[0]=i,z[1]=a,z[2]=this.weatherIdx,z[3]=P,z[4]=this.pendingBurstX,z[5]=this.pendingBurstZ,z[6]=this.pendingBurstRad,z[7]=this.craters.length,z[8]=v,z[9]=this.burstRingIdx%20,z[10]=this.pendingBurstRad<14?1024:3072,z[11]=0,M[12]=m.wx,M[13]=m.wy,M[14]=m.wz,M[15]=m.wx>>>3,M[16]=m.wx>>>3,M[17]=m.wy>>>3,M[18]=m.wz>>>3,M[19]=0,this.device.queue.writeBuffer(N,0,z.buffer,0,80)};return this.pendingBurstPhase>=0&&F(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),F(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:b.active,triCols:b.cols,triRows:b.rows}}renderFrame(t,i,a,o,c,l,f,p,_){if(this.fatalTriggered)return;const m=this.tier;if(this.stepTacticalUnits(a),this.pendingBurstPhase<0&&this.pendingBolts.length>0){const s=this.pendingBolts.findIndex(k=>i>=k.fireAtS);if(s>=0){const k=this.pendingBolts.splice(s,1)[0];this.pushVisualCrater(k.cx,k.cz,k.radius,i,2)}}if(p&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const s=m.wx/512,k=Math.floor(i*2.1),I=Math.abs(k)%6,H=I*1.0472+k*.53,X=(92+(I*37+k*19)%78)*s,Z=Math.max(16,Math.min(m.wx-16,m.wx*.5+Math.cos(H)*X)),J=Math.max(16,Math.min(m.wz-16,m.wz*.5+Math.sin(H)*X));this.pushVisualCrater(Z,J,8.5*s,i,2)}const d=this.pendingBurstPhase,B=this.fluidNeedsSeed,P=this.pendingFluidBlast,{triActive:b,triCols:A,triRows:F}=this.writeUniforms(t,i,a,o,c,l,f);d===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,p&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&this.fluidActiveFrames--),this.buildAndUploadLights(i),this.buildAndUploadCraters();const{count:z,maxVox:M}=this.buildAndUploadInstances(i),N=_&&p&&!this.statsPending;N&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const v=this.device.createCommandEncoder();if(p){if(d>=0){const s=v.beginComputePass();s.setPipeline(this.particlesPipe),s.setBindGroup(0,this.particlesHarvestBindGroup),s.dispatchWorkgroups(512,1,1),s.end()}if(B){const s=v.beginComputePass();s.setPipeline(this.fluidPipe),s.setBindGroup(0,this.fluidSeedBG),s.dispatchWorkgroups(32,32,1),s.end(),this.fluidFlip=1}else{if(P){const s=v.beginComputePass();s.setPipeline(this.fluidPipe),s.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),s.dispatchWorkgroups(32,32,1),s.end(),this.fluidFlip^=1}for(let s=0;s<4;s++){const k=v.beginComputePass();k.setPipeline(this.fluidPipe),k.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),k.dispatchWorkgroups(32,32,1),k.end(),this.fluidFlip^=1}}{const s=v.beginComputePass();s.setPipeline(this.fxPipe),s.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),s.dispatchWorkgroups(m.wx>>>3,1,m.wz>>>3),s.end()}if(z>0&&M>0){const s=v.beginComputePass();s.setPipeline(this.stampPipe),s.setBindGroup(0,this.stampBindGroup),s.dispatchWorkgroups(M+127>>>7,z,1),s.end()}{const s=v.beginComputePass();s.setPipeline(this.particlesPipe),s.setBindGroup(0,this.particlesStepBindGroup),s.dispatchWorkgroups(512,1,1),s.end()}N&&v.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(b){const s=v.beginComputePass();s.setPipeline(this.renderPipe),s.setBindGroup(0,this.renderTriBindGroup),s.dispatchWorkgroups(A+7>>>3,F+7>>>3,1),s.end();const k=v.beginComputePass();k.setPipeline(this.triResolvePipe),k.setBindGroup(0,this.triResolveBindGroup),k.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),k.end()}else{const s=v.beginComputePass();s.setPipeline(this.renderPipe),s.setBindGroup(0,this.renderBindGroup),s.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),s.end()}{const s=v.beginComputePass();s.setPipeline(this.bloomHPipe),s.setBindGroup(0,this.bloomHBindGroup),s.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),s.end();const k=v.beginComputePass();k.setPipeline(this.bloomVPipe),k.setBindGroup(0,this.bloomVBindGroup),k.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),k.end();const I=v.beginComputePass();I.setPipeline(this.postPipe),I.setBindGroup(0,this.postBindGroup),I.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),I.end()}let w;try{w=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(s){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${s}`):this.reconfigureContext();return}{const s=v.beginRenderPass({colorAttachments:[{view:w,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});s.setPipeline(this.blitPipe),s.setBindGroup(0,this.blitBindGroup),s.draw(3),s.end()}this.device.queue.submit([v.finish()]),N&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const s=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=s[0],this.lastStats.fxVoxels=s[1],this.lastStats.activeBricks=s[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const o=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let c=0;c<this.availableTiers.length;c++){this.setTier(c);const l=this.tier,f=Math.atan(Math.SQRT1_2),p={camX:l.wx*.5,camY:l.wy>=256?85:50,camZ:l.wz*.5,orthoH:l.wx*.48,yaw:Math.PI*.25,pitch:f};this.addCrater(l.wx*.36,l.wz*.62,24,.9),this.addCrater(l.wx*.66,l.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:_,maxVox:m}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(p,1.4,.016,l.wx*.5,l.wz*.5,l.wx*.25,1,1,!1);{const k=this.device.createCommandEncoder(),I=k.beginComputePass();I.setPipeline(this.fluidPipe),I.setBindGroup(0,this.fluidSeedBG),I.dispatchWorkgroups(32,32,1),I.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const H=k.beginComputePass();if(H.setPipeline(this.fxPipe),H.setBindGroup(0,this.fxBindGroupB),H.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),H.end(),_>0){const Z=k.beginComputePass();Z.setPipeline(this.stampPipe),Z.setBindGroup(0,this.stampBindGroup),Z.dispatchWorkgroups(m+127>>>7,_,1),Z.end()}const X=k.beginComputePass();if(X.setPipeline(this.particlesPipe),X.setBindGroup(0,this.particlesStepBindGroup),X.dispatchWorkgroups(512,1,1),X.end(),k.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([k.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const Z=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=Z[0],this.lastStats.fxVoxels=Z[1],this.lastStats.activeBricks=Z[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const d=async(k,I,H,X=.48)=>{const Z={...p,orthoH:l.wx*X};for(let V=0;V<3;V++){const R=this.writeUniforms(Z,1+V*.016,.016,l.wx*.5,l.wz*.5,60+V*12,1,1,H),D=this.device.createCommandEncoder();if(k&1){const G=D.beginComputePass();G.setPipeline(this.fluidPipe),G.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),G.dispatchWorkgroups(32,32,1),G.end(),this.fluidFlip^=1;const C=D.beginComputePass();C.setPipeline(this.fxPipe),C.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),C.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),C.end()}if(k&2&&_>0){const G=D.beginComputePass();G.setPipeline(this.stampPipe),G.setBindGroup(0,this.stampBindGroup),G.dispatchWorkgroups(m+127>>>7,_,1),G.end()}if(k&4){const G=D.beginComputePass();G.setPipeline(this.particlesPipe),G.setBindGroup(0,this.particlesStepBindGroup),G.dispatchWorkgroups(512,1,1),G.end()}if(k&8)if(R.triActive){const G=D.beginComputePass();G.setPipeline(this.renderPipe),G.setBindGroup(0,this.renderTriBindGroup),G.dispatchWorkgroups(R.triCols+7>>>3,R.triRows+7>>>3,1),G.end();const C=D.beginComputePass();C.setPipeline(this.triResolvePipe),C.setBindGroup(0,this.triResolveBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}else{const G=D.beginComputePass();G.setPipeline(this.renderPipe),G.setBindGroup(0,this.renderBindGroup),G.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),G.end()}if(k&16){const G=D.beginComputePass();G.setPipeline(this.bloomHPipe),G.setBindGroup(0,this.bloomHBindGroup),G.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),G.end();const C=D.beginComputePass();C.setPipeline(this.bloomVPipe),C.setBindGroup(0,this.bloomVBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const S=D.beginComputePass();S.setPipeline(this.postPipe),S.setBindGroup(0,this.postBindGroup),S.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),S.end()}this.device.queue.submit([D.finish()]),await this.device.queue.onSubmittedWorkDone()}const J=[];for(let V=0;V<I;V++){const R=V%30/30,D=this.writeUniforms(Z,1+V*.016,.016,l.wx*.5,l.wz*.5,25+R*l.wx*.42,1,1,H),G=performance.now(),C=this.device.createCommandEncoder();if(k&1){const S=C.beginComputePass();S.setPipeline(this.fluidPipe),S.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),S.dispatchWorkgroups(32,32,1),S.end(),this.fluidFlip^=1;const j=C.beginComputePass();j.setPipeline(this.fxPipe),j.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),j.dispatchWorkgroups(l.wx>>>3,1,l.wz>>>3),j.end()}if(k&2&&_>0){const S=C.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(m+127>>>7,_,1),S.end()}if(k&4){const S=C.beginComputePass();S.setPipeline(this.particlesPipe),S.setBindGroup(0,this.particlesStepBindGroup),S.dispatchWorkgroups(512,1,1),S.end()}if(k&8)if(D.triActive){const S=C.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderTriBindGroup),S.dispatchWorkgroups(D.triCols+7>>>3,D.triRows+7>>>3,1),S.end();const j=C.beginComputePass();j.setPipeline(this.triResolvePipe),j.setBindGroup(0,this.triResolveBindGroup),j.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),j.end()}else{const S=C.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderBindGroup),S.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),S.end()}if(k&16){const S=C.beginComputePass();S.setPipeline(this.bloomHPipe),S.setBindGroup(0,this.bloomHBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const j=C.beginComputePass();j.setPipeline(this.bloomVPipe),j.setBindGroup(0,this.bloomVBindGroup),j.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),j.end();const dt=C.beginComputePass();dt.setPipeline(this.postPipe),dt.setBindGroup(0,this.postBindGroup),dt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),dt.end()}this.device.queue.submit([C.finish()]),await this.device.queue.onSubmittedWorkDone(),J.push(performance.now()-G)}return J.sort((V,R)=>V-R),J[Math.floor(J.length/2)]},B=await d(1,14,!1),P=await d(2,14,!1),b=await d(4,14,!1),A=await d(8,14,!1),F=await d(8,14,!0),z=await d(16,14,!1),M=await d(31,18,!0),N=(this.lastStats.solidVoxels/1e6).toFixed(1),v=(this.lastStats.stampedVoxels/1e6).toFixed(2),w=this.lastTriActive?`Tri=${F.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",s=`${l.wx}×${l.wy}×${l.wz} (${N}M+${v}M, ${l.vramMiB}MiB): FX=${B.toFixed(2)} St=${P.toFixed(2)} Pt=${b.toFixed(2)} RnPx=${A.toFixed(2)} ${w} Bl=${z.toFixed(2)} Full=${M.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,M))} fps)`;o.push(s),console.log("[webgpu-bench]",s),t(o.join(`
`))}return this.setTier(i),this.fxPresetIdx=a,o.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};n(Rt,"lastInitError","");let Gi=Rt;const Sa=new U(.3,.8,.55).normalize(),Or=new U(.8,.45,-.25).normalize();function Ta(O,t){let i=(O-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function Vr(){const O=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),a=document.getElementById("camera-dock"),o=document.getElementById("stats"),c=document.getElementById("pill-fps"),l=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),p=document.getElementById("inspect-banner"),_=document.getElementById("inspect-frame"),m=document.getElementById("compass"),d=document.getElementById("compass-needle"),B=document.getElementById("compass-pitch"),P=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),b=["N","E","S","W"],A=document.getElementById("gpu-canvas"),F=new URLSearchParams(window.location.search),z=F.get("scene"),M=F.get("mode"),N=F.get("tier"),v=F.get("fx"),w=z!=="mega";O.textContent=w?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=w?null:await Gi.tryCreate(A);s&&(N&&s.setTierById(N),v&&s.setFxPreset(v));const k=performance.now(),I=await Br(w?"./courtyard_3d.bin":"./hero_3d.bin"),H=w?null:await kr("./hero_2d.bin"),X=performance.now()-k;O.textContent="Baking static shadows and 8-light atlas…";const Z=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let J=Gi.lastInitError;const V=new xr({antialias:!1,powerPreference:"high-performance"});V.setPixelRatio(Math.min(window.devicePixelRatio||1,Z?1.5:2)),V.setSize(window.innerWidth,window.innerHeight),V.outputColorSpace=gr,V.autoClear=!1,document.body.appendChild(V.domElement);const R=V.getContext(),D=R.getExtension("WEBGL_debug_renderer_info"),G=String(D?R.getParameter(D.UNMASKED_RENDERER_WEBGL):R.getParameter(R.RENDERER)),C=I.meta,S=new U(...C.scene_min),j=new U(...C.scene_max),dt=new U().addVectors(S,j).multiplyScalar(.5),Ii=Math.max(40,Math.floor((j.x-S.x)/40)*40),Ai=Math.max(40,Math.floor((j.z-S.z)/40)*40),Ke=w?1:4,je=[];for(let e=0;e<Ke;e++)for(let r=0;r<Ke;r++)je.push([r,e,r*Ii,e*Ai]);const Ri=je.map(([,,e,r])=>[e,r]);let Q=w?1:2;const Ui=(e=Q)=>w?j.clone():new U(j.x+Ii*(e-1),j.y,j.z+Ai*(e-1)),Ei=(e=Q)=>new U().addVectors(S,Ui(e)).multiplyScalar(.5),Vt=S.clone(),Hs=Ui(2);Ei(2);const Os=w?C.lights.map(e=>({...e,pos:[...e.pos]})):C.lights.map((e,r)=>{if(r===0)return{...e,pos:[...e.pos]};const x=Ri[r%4];return{...e,pos:[e.pos[0]+x[0],e.pos[1],e.pos[2]+x[1]],radius:e.radius*1.15}}),ft=new Pr(Vt,Hs,Sa),Vs=Array.from({length:8},()=>new Ba(0,0,0,1)),$s=Array.from({length:8},()=>new Ba(0,0,0,0)),Qe={uAmbient:{value:w?.22:.2},uFillDir:{value:Or},uFillColor:{value:new U(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Sa},uKeyColor:{value:new U(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:w?.85:1.1},uKeyViewMat:{value:ft.keyViewMat},uKeyOrthoSize:{value:ft.keyOrthoSize},uKeyStaticTex:{value:ft.keyStaticRT.texture},uKeyDynTex:{value:ft.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Vs},uLightColor:{value:$s},uPlBias:{value:1.15},uPlStaticAtlas:{value:ft.plStaticAtlasRT.texture},uPlDynAtlas:{value:ft.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Ns(){return Q>1?Os:C.lights}function qs(e){const r=Ns();for(let x=0;x<Math.min(8,r.length);x++){const y=r[x],g=.86+.1*Math.sin(e*9+x*1.7)+.06*Math.sin(e*23+x);Vs[x].set(y.pos[0],y.pos[1],y.pos[2],y.radius),$s[x].set(y.color[0],y.color[1],y.color[2],y.intensity*g)}}qs(0);const ge=new xe,$t=new xe,Li=new xe,Je=new xe,Di=new xe,Wi=e=>new fe({glslVersion:he,vertexShader:br,fragmentShader:Ea,uniforms:{...Qe,uStride:{value:e}},side:Ls}),Ie=Wi(1),Hi=Wi(2),Oi=Wi(4),ti=new de,Ae=new de,Re=new de;Ae.visible=!1,Re.visible=!1,ge.add(ti),ge.add(Ae),ge.add(Re);const Xs=[];for(let e=0;e<je.length;e++){const[r,x,y,g]=je[e],u=new de,h=new de,T=new de;u.position.set(y,0,g),h.position.set(y,0,g),T.position.set(y,0,g),u.matrixAutoUpdate=!1,u.updateMatrix(),h.matrixAutoUpdate=!1,h.updateMatrix(),T.matrixAutoUpdate=!1,T.updateMatrix(),ti.add(u),Ae.add(h),Re.add(T),Xs.push({gx:r,gz:x,q1:u,q2:h,q4:T});for(const W of I.static1x){const L=new ut(W.geometry,Ie);if(L.position.set(W.origin[0],W.origin[1],W.origin[2]),L.matrixAutoUpdate=!1,L.updateMatrix(),u.add(L),r<2&&x<2){const q=new ut(W.geometry,ft.orthoMat1x);q.position.set(W.origin[0]+y,W.origin[1],W.origin[2]+g),q.matrixAutoUpdate=!1,q.updateMatrix(),Li.add(q)}}for(const W of I.static2x){const L=new ut(W.geometry,Hi);L.position.set(W.origin[0],W.origin[1],W.origin[2]),L.matrixAutoUpdate=!1,L.updateMatrix(),h.add(L)}for(const W of I.static4x){const L=new ut(W.geometry,Oi);L.position.set(W.origin[0],W.origin[1],W.origin[2]),L.matrixAutoUpdate=!1,L.updateMatrix(),T.add(L)}}ft.bakeStatic(V,Li,Os,1),Li.clear();const be=new U(...C.lights[0].pos),Ys=C.lights[0].radius+40,ei=[];for(const e of C.spots_100)ei.push([e[0],e[1],e[2]]);if(!w)for(let e=0;e<900;e++){const r=C.spots_100[e%C.spots_100.length],x=e<100?1+e%3:e%Ri.length,[y,g]=Ri[x],u=e>=100?(e*37%19-9)*2:0,h=e>=100?(e*53%19-9)*2:0;ei.push([r[0]+y+u,r[1],r[2]+g+h])}const Ut=[];for(let e=0;e<ei.length;e++){const r=ei[e],x=e%I.knights1x.length,y=new U(r[0],r[1],r[2]),g=y.distanceTo(be)<=Ys,u=new ut(I.knights1x[x][0],Ie);u.position.copy(y),u.matrixAutoUpdate=!1,u.updateMatrix(),$t.add(u);const h=new ut(I.knights1x[x][0],ft.orthoMat1x);h.position.copy(y),h.matrixAutoUpdate=!1,h.updateMatrix(),Je.add(h);const T=new ut(I.knights1x[x][0],ft.pointMat1x);T.position.copy(y),T.matrixAutoUpdate=!1,T.updateMatrix(),T.visible=g,Di.add(T),Ut.push({main:u,key:h,pl:T,arch:x,phase:e*.137,nearFire:g,spot:r})}const ve=[];if(C.sculpted_chars&&I.sculpted.length>0){const e=[];for(let r=0;r<C.sculpted_chars.length;r++){const x=C.sculpted_chars[r];e.push({archIdx:r,pos:x.pos,hover:x.id==="spectral_steed",label:x.label})}if(C.extra_sculpted)for(const r of C.extra_sculpted)e.push({archIdx:r.arch_idx,pos:r.pos,hover:!1,label:r.label});for(const r of e){const x=I.sculpted[r.archIdx];if(!x)continue;const y=new U(...r.pos),g=y.distanceTo(be)<=Ys+40,u=new ut(x.g1x,Ie);u.position.copy(y),u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),$t.add(u);const h=new ut(x.g1x,ft.orthoMat1x);h.position.copy(y),h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),Je.add(h);const T=new ut(x.g1x,ft.pointMat1x);T.position.copy(y),T.frustumCulled=!1,T.matrixAutoUpdate=!1,T.updateMatrix(),T.visible=g,Di.add(T),ve.push({main:u,key:h,pl:T,archIdx:r.archIdx,spot:r.pos,hover:r.hover,label:r.label})}}const Qt=new U;for(const e of C.hero_spots)Qt.x+=e[0],Qt.y+=e[1]+.55*C.kh,Qt.z+=e[2];Qt.divideScalar(C.hero_spots.length);const we=Sr(Qt,be,Qe);$t.add(we.group),Je.add(we.shadowGroup);const Vi=Wa();function $i(e,r,x,y,g,u,h,T,W,L,q){const K=new Ds;K.setAttribute("position",new gt(Vi.position,3)),K.setAttribute("aFaceId",new gt(Vi.faceId,1)),K.setIndex(new gt(Vi.index,1));const at=new Float32Array(e*4),Ct=new Float32Array(e*4);let tt=q;const nt=()=>(tt=tt*1664525+1013904223>>>0,tt/4294967296);for(let it=0;it<e;it++)at[it*4]=nt()*x.x,at[it*4+1]=nt()*x.y,at[it*4+2]=nt()*x.z,at[it*4+3]=nt(),Ct[it*4]=T[0],Ct[it*4+1]=T[1],Ct[it*4+2]=T[2],Ct[it*4+3]=W+nt()*(L-W);K.setAttribute("aSeed",new Ge(at,4)),K.setAttribute("aColor",new Ge(Ct,4)),K.instanceCount=e;const st=new U(g,u,h),Mt=new fe({glslVersion:he,vertexShader:wr,fragmentShader:vr,uniforms:{uTime:{value:12},uBoxOrigin:{value:r},uBoxSize:{value:x},uVelocity:{value:y},uVoxSize:{value:st.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Ls}),bt=new ut(K,Mt);return bt.frustumCulled=!1,{mesh:bt,mat:Mt,geo:K,baseSize:st}}const Ni=Ii*2+80,qi=Ai*2+80,Et=$i(24e3,new U(Vt.x-20,Vt.y,Vt.z-20),new U(Ni,440,qi),new U(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Lt=$i(24e3,new U(Vt.x-20,Vt.y,Vt.z-20),new U(Ni,440,qi),new U(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Dt=$i(1e4,new U(Vt.x-40,Hs.y+40,Vt.z-40),new U(Ni,36,qi),new U(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);$t.add(Et.mesh),$t.add(Lt.mesh),$t.add(Dt.mesh);const St=new Cr,ii=new xe,Ha=new Ze(-1,1,1,-1,-1,1),Zs={value:new Ot(0,0)},Ks={value:.234},js={value:new Ot(window.innerWidth,window.innerHeight)},Qs=e=>new fe({glslVersion:he,vertexShader:zr,fragmentShader:yr,uniforms:{...Qe,uInstOffset:{value:e},uPanPx:Zs,uScale:Ks,uViewport:js},depthTest:!1,depthWrite:!1,side:Ti}),Js=Qs(new U(0,0,0));let ye=null,Nt=null;const Ue=[];if(H){ye=new ut(H.heroStatic,Js),ye.frustumCulled=!1,ye.renderOrder=0,ii.add(ye),Nt=new ut(H.fullStatic,Js),Nt.frustumCulled=!1,Nt.visible=!1,Nt.renderOrder=0,ii.add(Nt);for(let e=0;e<C.spots_100.length;e++){const r=C.spots_100[e],x=e%H.knights.length,y=Qs(new U(r[0],r[1],r[2])),g=new ut(H.knights[x][0],y);g.frustumCulled=!1;const u=r[0]+r[1]+r[2];g.renderOrder=10+u,ii.add(g),Ue.push({mesh:g,mat:y,arch:x,phase:e*.137,spot:r,depth:u})}}let si=0,Xi=0;function Oa(){const e=performance.now(),r=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],x=r[si%r.length];si++;const y=new U(be.x+x[0],be.y-1,be.z+x[1]),g=11;let u=0;const h=(T,W)=>{for(const L of T){const q=L.origin[0],K=L.origin[1],at=L.origin[2],Ct=16*W;if(y.x+g<q||y.x-g>q+Ct||y.y+g<K||y.y-g>K+Ct||y.z+g<at||y.z-g>at+Ct)continue;const tt=L.geometry.getAttribute("aPos"),nt=L.geometry.getAttribute("aColor"),st=tt.array,Mt=nt.array;let bt=!1;for(let it=0;it<tt.count;it++){const le=q+st[it*3]*W,zt=K+st[it*3+1]*W,kt=at+st[it*3+2]*W,Cs=le-y.x,Ss=zt-y.y,Ts=kt-y.z,et=Math.hypot(Cs,Ss*.7,Ts);if(et<g){const zi=Math.round((1-et/g)*6.5/W);st[it*3+1]=Math.max(0,st[it*3+1]-zi);const Bi=Math.max(0,1-et/(g*.55));Mt[it*3]=Math.min(255,Math.round(Mt[it*3]*.25+Bi*185)),Mt[it*3+1]=Math.min(255,Math.round(Mt[it*3+1]*.22+Bi*65)),Mt[it*3+2]=Math.round(Mt[it*3+2]*.2),bt=!0}}bt&&(tt.needsUpdate=!0,nt.needsUpdate=!0,u++)}};h(I.static1x,1),h(I.static2x,2),h(I.static4x,4),Xi=performance.now()-e,we.triggerExplosion(new U(y.x,y.y+5,y.z)),St.invalidateCache(),console.log(`[crater] Carved ${u} chunks in ${Xi.toFixed(2)} ms`)}const Yi=w?125:C.kh*Math.sqrt(2/3)/.3,Zi=w?285:520,ta=()=>w?430:520*Math.max(2,Q),Va=()=>w?680:760*Math.max(2,Q),$a=w?950:2100,_t=new Ze(-100,100,100,-100,10,6400);let $=!w&&s&&M!=="tri2d"&&M!=="3d"&&M!=="2d"?"gpu":M==="3d"?"3d":M==="2d"&&H?"2d":"tri2d";const ze=Math.atan(1/Math.SQRT2),E={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:Math.PI*.25,pitch:ze};let Tt=!0,qt=0,Jt=!1,pe=!1,ea=Math.PI*.25,Ki=0,ji=ze,ai=Math.PI*.25,Be=1,ia=.34;function te(e,r=.34){qt=(e%4+4)%4,ai=Math.PI*.25+qt*(Math.PI*.5),ea=E.yaw,Ki=Ta(ai,E.yaw),ji=E.pitch,Math.abs(Ki)<.002&&Math.abs(E.pitch-ze)<.002?(E.yaw=ai,E.pitch=ze,Jt=!1,pe=!1,Be=1,Ft(!1)):(Jt=!0,pe=!0,Be=0,ia=r,Ft(!0,`Snapping to ${b[qt]} (${qt*90}°) locked isometric…`))}let ee=E.orthoH,ri=E.camX,oi=E.camZ,Xt=1.4,Ee=0,vt=!1;function sa(){if(!s)return;const e=s.tier;E.camX=e.wx*.5,E.camY=e.wy>=256?82:48,E.camZ=e.wz*.5,E.orthoH=e.wx*.48,ee=E.orthoH,ri=E.camX,oi=E.camZ,Xt=1.1,vt=!0}let Yt=!Z,Le=!1,ie=!w,lt=w?Ut.length:100,se=8,Pt="auto",xt=w?0:2,wt=w?"wide":"hero",De=!0;const me=Math.atan(1/Math.SQRT2),Na=.16,qa=1.44;let ct=0,yt=0,Bt=me,ae=!1,Zt=!1,aa=0,Qi=0,Ji=me,ni=0,Me=1,ra=.34;const li=w?Zi:Yi,We=new U(dt.x,S.y+60,dt.z),ci=w?We:Qt;let rt=li,Gt=li;const pt=ci.clone(),It=ci.clone();let re=!1,Kt=1,oa=.44,ts=li,ui=li;const na=ci.clone(),di=ci.clone();let Wt=12,ke=8,oe="",Pe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},_e=!1,ot=0;const fi=new Ci(.24,.34,.56);function Xa(){const e=window.innerWidth/Math.max(1,window.innerHeight),r=1/Math.max(1.2,e),x=Math.min(410,640*r),y=x*.74,g=Math.min(820,1260*r),u=g*.78;return{b1Lo:y,b1Hi:x,b2Lo:u,b2Hi:g}}function Ce(){return Pt==="1x"?1:Pt==="2x"?2:Pt==="4x"?4:ot<.5?1:ot<1.5?2:4}function la(e,r){ti.visible=e===1,Ae.visible=e===2,Re.visible=e===4;const x=e===4?Oi:e===2?Hi:Ie,y=e===4?ft.orthoMat4x:e===2?ft.orthoMat2x:ft.orthoMat1x,g=Q>1?lt:Math.min(lt,100);for(let u=0;u<g;u++){const h=Ut[u],T=e===4?I.knights4x[h.arch]:e===2?I.knights2x[h.arch]:I.knights1x[h.arch],W=Math.floor(((r/1.6+h.phase)%1+1)%1*T.length)%T.length,L=T[W];h.main.geometry=L,h.main.material=x,h.key.geometry=L,h.key.material=y,h.nearFire&&(h.pl.geometry=L);const q=e>1?Math.round(h.spot[0]/e)*e:h.spot[0],K=e>1?Math.round(h.spot[1]/e)*e:h.spot[1],at=e>1?Math.round(h.spot[2]/e)*e:h.spot[2];(h.main.position.x!==q||h.main.position.y!==K||h.main.position.z!==at)&&(h.main.position.set(q,K,at),h.main.updateMatrix(),h.key.position.set(q,K,at),h.key.updateMatrix(),h.pl.position.set(q,K,at),h.pl.updateMatrix())}for(const u of ve){const h=I.sculpted[u.archIdx],T=e===4?h.g4x:e===2?h.g2x:h.g1x;u.main.geometry=T,u.main.material=x,u.key.geometry=T,u.key.material=y,u.pl.visible&&(u.pl.geometry=T);const W=u.hover?Math.round(Math.sin(r*2.2)*2)*e:0,L=e>1?Math.round(u.spot[0]/e)*e:u.spot[0],q=(e>1?Math.round(u.spot[1]/e)*e:u.spot[1])+W,K=e>1?Math.round(u.spot[2]/e)*e:u.spot[2];(u.main.position.x!==L||u.main.position.y!==q||u.main.position.z!==K)&&(u.main.position.set(L,q,K),u.main.updateMatrix(),u.key.position.set(L,q,K),u.key.updateMatrix(),u.pl.position.set(L,q,K),u.pl.updateMatrix())}we.update(r,0,e),ca(e)}function ca(e){const r=Math.max(1,rt/160),x=Math.max(.09,Math.min(1,Math.pow(r,-1.18))),y=Math.max(.12,Math.min(1,Math.pow(r,-1.05))),g=Math.max(.25,Math.min(1,Math.pow(r,-.55))),u=e>=4?1:Lt.baseSize.y;Et.mat.uniforms.uVoxSize.value.set(Et.baseSize.x*e,Et.baseSize.y*e,Et.baseSize.z*e),Lt.mat.uniforms.uVoxSize.value.set(Lt.baseSize.x*e,u*e,Lt.baseSize.z*e),Dt.mat.uniforms.uVoxSize.value.set(Dt.baseSize.x*e,Dt.baseSize.y*e,Dt.baseSize.z*e),Et.mat.uniforms.uAlphaScale.value=y,Lt.mat.uniforms.uAlphaScale.value=x,Dt.mat.uniforms.uAlphaScale.value=g;const h=(w?.35:1)*(e>=4?.55:e>=2?.78:1);Et.geo.instanceCount=Math.round((xt===3?16e3:8e3)*h),Lt.geo.instanceCount=Math.round((xt===3?16e3:1e4)*h),Dt.geo.instanceCount=Math.round((xt===3?8e3:3500)*h)}function mt(){const e=$==="gpu"&&s!==null;A.style.display=e?"block":"none",V.domElement.style.display=e?"none":"block",e&&s&&(s.resize(window.innerWidth,window.innerHeight),s.reconfigureContext());const r=Ce();ti.visible=r===1,Ae.visible=r===2,Re.visible=r===4;for(const g of Xs){const u=g.gx<Q&&g.gz<Q;g.q1.visible=u,g.q2.visible=u,g.q4.visible=u}Qe.uLightCount.value=se,we.setVisible(ie),St.quadMat.uniforms.uGridLine.value=Le?.55:0;const x=Q>1?lt:Math.min(lt,Math.min(100,Ut.length));for(let g=0;g<Ut.length;g++){const u=g<x,h=Ut[g];h.main.visible=u,h.key.visible=u,h.pl.visible=u&&h.nearFire;const T=r>1?Math.round(h.spot[0]/r)*r:h.spot[0],W=r>1?Math.round(h.spot[1]/r)*r:h.spot[1],L=r>1?Math.round(h.spot[2]/r)*r:h.spot[2];(h.main.position.x!==T||h.main.position.y!==W||h.main.position.z!==L)&&(h.main.position.set(T,W,L),h.main.updateMatrix(),h.key.position.set(T,W,L),h.key.updateMatrix(),h.pl.position.set(T,W,L),h.pl.updateMatrix()),g<Ue.length&&(Ue[g].mesh.visible=g<Math.min(lt,100))}for(const g of ve){const u=r>1?Math.round(g.spot[0]/r)*r:g.spot[0],h=r>1?Math.round(g.spot[1]/r)*r:g.spot[1],T=r>1?Math.round(g.spot[2]/r)*r:g.spot[2];!g.hover&&(g.main.position.x!==u||g.main.position.y!==h||g.main.position.z!==T)&&(g.main.position.set(u,h,T),g.main.updateMatrix(),g.key.position.set(u,h,T),g.key.updateMatrix(),g.pl.position.set(u,h,T),g.pl.updateMatrix())}Et.mesh.visible=xt===1||xt===3,Lt.mesh.visible=xt===2||xt===3,Dt.mesh.visible=xt>0;const y=w?.35:1;if(Et.geo.instanceCount=Math.round((xt===3?16e3:8e3)*y),Lt.geo.instanceCount=Math.round((xt===3?16e3:1e4)*y),Dt.geo.instanceCount=Math.round((xt===3?8e3:3500)*y),ye&&Nt){const g=rt>230||wt!=="hero";ye.visible=!g,Nt.visible=g}}function Ya(){const e=window.innerWidth,r=window.innerHeight,x=e/Math.max(1,r),y=rt*.5,g=y*x;_t.left=-g,_t.right=g,_t.top=y,_t.bottom=-y,_t.updateProjectionMatrix();const u=Math.cos(Bt),h=Math.sin(Bt),T=Math.PI*.25-yt,W=new U(Math.cos(T)*u,h,Math.sin(T)*u);_t.position.copy(pt).addScaledVector(W,$a),_t.up.set(0,1,0),_t.lookAt(pt),_t.updateMatrixWorld(!0),js.value.set(e,r);const L=pt.x-pt.z,q=-pt.x+2*pt.y-pt.z;Zs.value.set(-L*17.320508,-q*10);const K=r*Math.sqrt(2/3)/(rt*20);Ks.value=K}function Za(e){const r=$==="2d"?1:Ce(),x=r===4?Oi:r===2?Hi:Ie,y=r===4?ft.orthoMat4x:r===2?ft.orthoMat2x:ft.orthoMat1x,g=Q>1?lt:Math.min(lt,Ut.length);for(let u=0;u<g;u++){const h=Ut[u],T=r===4?I.knights4x[h.arch]:r===2?I.knights2x[h.arch]:I.knights1x[h.arch],W=Math.floor(((e/1.6+h.phase)%1+1)%1*T.length)%T.length,L=T[W];if(h.main.geometry=L,h.main.material=x,h.key.geometry=L,h.key.material=y,h.nearFire&&(h.pl.geometry=L),H&&u<Ue.length){const q=Ue[u];q.mesh.geometry=H.knights[q.arch][W]}}for(const u of ve){const h=I.sculpted[u.archIdx],T=r===4?h.g4x:r===2?h.g2x:h.g1x;if(u.main.geometry=T,u.main.material=x,u.key.geometry=T,u.key.material=y,u.pl.visible&&(u.pl.geometry=T),u.hover){const W=Math.round(Math.sin(e*2.2)*2)*r,L=r>1?Math.round(u.spot[0]/r)*r:u.spot[0],q=(r>1?Math.round(u.spot[1]/r)*r:u.spot[1])+W,K=r>1?Math.round(u.spot[2]/r)*r:u.spot[2];u.main.position.y!==q&&(u.main.position.set(L,q,K),u.main.updateMatrix(),u.key.position.set(L,q,K),u.key.updateMatrix(),u.pl.position.set(L,q,K),u.pl.updateMatrix())}}}function es(e,r,x,y=!0){const g=$==="2d"?1:Ce();x||(Za(e),qs(e),we.update(e,r,g),Et.mat.uniforms.uTime.value=e,Lt.mat.uniforms.uTime.value=e,Dt.mat.uniforms.uTime.value=e),ca(g),Ya(),x||ft.updateDynamic(V,Je,Di,Ns()[0],g);const u=window.innerWidth,h=window.innerHeight,T=u/Math.max(1,h);if($==="tri2d"&&!x){const W=Pt==="auto"&&ot>.005&&ot<.995,L=Pt==="auto"&&ot>1.005&&ot<1.995;if(W||L){const q=W?1:2,K=W?2:4,at=W?ot:ot-1;Pe=St.renderBlended(V,_t,pt,rt,T,ct,ge,$t,fi,q,K,at,Ct=>la(Ct,e),u,h),la(g,e)}else{const q=St.configureForCamera(_t,pt,rt,T,ct,g)+`|L${se}|D${si}|W${Q}`;Pe=St.render(V,R,ge,$t,fi,q,Yt&&y,u,h)}}else $==="2d"&&!x?(V.setRenderTarget(null),V.setScissorTest(!1),V.setViewport(0,0,u,h),V.setClearColor(fi,1),V.clear(!0,!0,!1),V.render(ii,Ha)):(V.setRenderTarget(null),V.setScissorTest(!1),V.setViewport(0,0,u,h),V.setClearColor(fi,1),V.clear(!0,!0,!1),V.render(ge,_t),V.render($t,_t))}let He=!1;async function is(){if(He)return;if(He=!0,$==="gpu"&&s){o.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{oe=await s.runCeilingBench(u=>{oe=u,o.textContent=`Running WebGPU Compute Ceiling Bench…
${u}`})}finally{He=!1}return}const e={renderMode:$,useTriCache:Yt,showProps:ie,nKnights:lt,nLights:se,lodMode:Pt,worldGrid:Q,weatherIdx:xt,viewPreset:wt,camSize:rt,yaw:yt,pitch:Bt,angleIdx:ct,lodPos:ot,tgt:pt.clone()},r=w?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],y=[w?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],g=new Uint8Array(4);for(const u of r){$=u.mode,Yt=u.cache,Q=u.grid,ie=!w,lt=u.knights,se=u.lights,Pt=u.lod,ot=u.lod==="4x"?2:u.lod==="2x"?1:0,xt=u.weather,wt=u.view,ct=0,yt=0,Bt=me,rt=u.view==="mega"?ta():u.view==="wide"?Zi:Yi,pt.copy(u.view==="mega"?Q>1?Ei(Q):We:u.view==="wide"?w?We:dt:Qt),St.invalidateCache(),mt();for(let q=0;q<10;q++)es(Wt+q*.016,.016,!1),R.readPixels(0,0,1,1,R.RGBA,R.UNSIGNED_BYTE,g),await new Promise(K=>requestAnimationFrame(K));const h=[];for(let q=0;q<30;q++){const K=performance.now();es(Wt+q*.016,.016,!1),R.readPixels(0,0,1,1,R.RGBA,R.UNSIGNED_BYTE,g),h.push(performance.now()-K),await new Promise(at=>requestAnimationFrame(at))}h.sort((q,K)=>q-K);const T=h[Math.floor(h.length/2)],W=h[Math.floor(h.length*.95)],L=`${u.name.padEnd(20)} med=${T.toFixed(2)} ms  p95=${W.toFixed(2)} ms  (${(1e3/Math.max(.01,T)).toFixed(0)} fps)`;y.push(L),console.log("[web-bench]",L),oe=y.join(`
`),o.textContent=`Running benchmark (${y.length-1}/${r.length})...
${oe}`}$=e.renderMode,Yt=e.useTriCache,Q=e.worldGrid,ie=e.showProps,lt=e.nKnights,se=e.nLights,Pt=e.lodMode,ot=e.lodPos,xt=e.weatherIdx,wt=e.viewPreset,rt=e.camSize,Gt=e.camSize,ct=e.angleIdx,yt=e.yaw,Bt=e.pitch,pt.copy(e.tgt),It.copy(e.tgt),St.invalidateCache(),mt(),Y(),He=!1}const hi=document.getElementById("btn-mode"),ss=document.getElementById("btn-gpu-tier-top"),as=document.getElementById("btn-gpu-fx-top"),rs=document.getElementById("btn-gpu-tod-top"),pi=document.getElementById("btn-gpu-tactics-top"),ua=document.getElementById("btn-gpu-bench-top"),os=document.getElementById("btn-gpu-tier"),ns=document.getElementById("btn-gpu-fx"),ls=document.getElementById("btn-gpu-tod"),cs=document.getElementById("btn-gpu-weather"),us=document.getElementById("btn-gpu-map"),mi=document.getElementById("btn-gpu-tactics"),ds=document.getElementById("btn-gpu-elem"),fs=document.getElementById("btn-gpu-turn"),hs=document.getElementById("btn-gpu-clear-craters"),_i=document.getElementById("btn-world"),ps=document.getElementById("btn-turn"),Oe=document.getElementById("btn-cache"),Ve=document.getElementById("btn-grid"),$e=document.getElementById("btn-props"),ms=document.getElementById("btn-crater-quick"),_s=document.getElementById("btn-view-quick"),xi=document.getElementById("btn-drawer"),xs=document.getElementById("btn-knights"),gi=document.getElementById("btn-lights"),bi=document.getElementById("btn-weather"),gs=document.getElementById("btn-bench"),Ka=document.getElementById("btn-rot-l"),ja=document.getElementById("btn-rot-r"),Qa=document.getElementById("btn-zoom-in"),Ja=document.getElementById("btn-zoom-out");function bs(e){i.classList.toggle("collapsed",!e),xi.textContent=e?"Controls ▴":"Controls ▾",xi.classList.toggle("active",e)}function Ft(e,r){_.classList.toggle("visible",e),p.classList.toggle("visible",e),B.classList.toggle("visible",e),r&&(p.textContent=r)}function vs(){const e=$==="gpu"?E.yaw-Math.PI*.25:yt,r=$==="gpu"?E.pitch:Bt,x=e*180/Math.PI;d.style.transform=`rotate(${-x.toFixed(1)}deg)`;const y=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let u=0;u<4;u++)P[u].classList.toggle("nearest",u===y);const g=Math.round(r*180/Math.PI);B.textContent=`${g}°`}function Y(){const e=$==="gpu"&&s!==null;l.textContent=w?"Scene: Courtyard":"Scene: Mega-Map";const r=e?"⚡ GPU-COMPUTE":$==="tri2d"?"TRI-2D":$==="3d"?"3D":"2D-INST";if(f.textContent=r,f.classList.toggle("gpu-accent",e),hi.textContent=`Mode: ${r}`,hi.classList.toggle("active",$==="tri2d"||e),hi.classList.toggle("gpu-accent",e),ss.style.display=e?"inline-block":"none",as.style.display=e?"inline-block":"none",rs.style.display=e?"inline-block":"none",pi.style.display=e?"inline-block":"none",ua.style.display=e?"inline-block":"none",os.style.display=e?"inline-block":"none",ns.style.display=e?"inline-block":"none",ls.style.display=e?"inline-block":"none",cs.style.display=e?"inline-block":"none",us.style.display=e?"inline-block":"none",mi.style.display=e?"inline-block":"none",ds.style.display=e?"inline-block":"none",fs.style.display=e?"inline-block":"none",hs.style.display=e?"inline-block":"none",e&&s){const u=s.tier,h=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(u.wx*u.wy*u.wz*.2/1e6)}M`;ss.textContent=`${u.wx}×${u.wy}×${u.wz} (${h} Vox)`,os.textContent=`Volume: ${u.label}`,as.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,ns.textContent=`FX: ${s.fxPreset.label}`,rs.textContent=`Time: ${s.todLabel}`,ls.textContent=`Time: ${s.todLabel}`,cs.textContent=`Weather: ${s.weatherLabel}`,us.textContent=`Map: ${s.mapLabel}`,pi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,pi.classList.toggle("active",s.isTacticalOn),mi.textContent=`Tactics: ${s.isTacticalOn?"ON":"OFF"}`,mi.classList.toggle("active",s.isTacticalOn),ds.textContent=`Element: ${s.elementPreset.label}`;const T=s.getBloodHud();fs.textContent=T?`End Turn (R${T.round})`:"End Turn",hs.textContent=`Clear Craters (${s.lastStats.craterCount})`,ms.textContent="Blast Crater!",gs.textContent="Run GPU Ceiling Bench"}else ms.textContent="Crater!",gs.textContent="Run A/B Bench";const x=(2.704*Q*Q).toFixed(1);_i.style.display=w||e?"none":"inline-block",_i.textContent=`World: ${Q}x${Q} (${x}M)`,_i.classList.toggle("active",Q>1),ps.style.display=e?"none":"inline-block",ps.textContent=`Turn 90° (${b[ct]} ${ct*90}°)`,Oe.style.display=e?"none":"inline-block",Oe.textContent=`Cache: ${Yt?"ON":"OFF"}`,Oe.classList.toggle("active",Yt),Ve.style.display=e?"none":"inline-block",Ve.textContent=`Grid: ${Le?"ON":"OFF"}`,Ve.classList.toggle("active",Le),$e.style.display=e?"none":"inline-block",$e.textContent=`Props: ${ie?"ON":"OFF"}`,$e.classList.toggle("active",ie);const y=w?Ut.length+ve.length:Q>1?lt:Math.min(lt,100);xs.textContent=w?`Chars: ${y}`:`Knights: ${y}`,xs.style.display=w||e?"none":"inline-block",gi.style.display=e?"none":"inline-block",gi.textContent=`Lights: ${se}`,bi.style.display=e?"none":"inline-block",bi.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][xt]}`;const g=e?wt==="mega"?"Full Vista":wt==="wide"?"Citadel":"Close-Up":w?wt==="mega"?"Overview":wt==="wide"?"Arena":"Close-Up":wt==="mega"?"Mega":wt==="wide"?"Wide":"Hero";_s.textContent=`View: ${g}`,_s.classList.toggle("active",wt!==(w?"wide":"hero"))}function vi(e,r=.46){if(wt=e,$==="gpu"&&s){const x=s.tier;E.camX=x.wx*.5,E.camZ=x.wz*.5,ee=e==="hero"?x.wx*.24:e==="wide"?x.wx*.48:x.wx*.92,Y();return}ts=rt,ui=e==="mega"?ta():e==="wide"?Zi:Yi,Gt=ui,na.copy(pt),di.copy(e==="mega"?Q>1?Ei(Q):We:e==="wide"?w?We:dt:Qt),It.copy(di),Kt=0,oa=r,re=!0,Y()}function da(){const e=["hero","wide","mega"],r=e[(e.indexOf(wt)+1)%e.length];vi(r,.48)}function ne(e,r=.36){ct=(e%4+4)%4,ni=ct*(Math.PI*.5),aa=yt,Qi=Ta(ni,yt),Ji=Bt,Math.abs(Qi)<.002&&Math.abs(Bt-me)<.002?(yt=ni,Bt=me,ae=!1,Zt=!1,Me=1,Ft(!1),St.invalidateCache()):(ae=!0,Zt=!0,Me=0,ra=r,Ft(!0,`Aligning to ${b[ct]} (${ct*90}°) isometric…`)),Y()}function ws(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),H&&e.push("2d"),$=e[(e.indexOf($)+1)%e.length],$==="tri2d"){const r=(Math.round(yt/(Math.PI*.5))%4+4)%4;ne(r,.34)}else ae=!1,Zt=!1,Ft(!1);mt(),Y()}function Se(e){if($==="gpu"&&s){const r=s.tier.wx*1.15;ee=Math.max(48,Math.min(r,ee*e)),wt=ee>s.tier.wx*.68?"mega":ee>s.tier.wx*.34?"wide":"hero",Y();return}re=!1,Gt=Math.max(60,Math.min(Va(),Gt*e)),wt=w?Gt>340?"mega":Gt>180?"wide":"hero":Gt>740?"mega":Gt>320?"wide":"hero",Y()}function fa(e){const r=Q>1?Ui(Q):j;e.x=Math.max(S.x-60,Math.min(r.x+60,e.x)),e.z=Math.max(S.z-60,Math.min(r.z+60,e.z))}function ys(){s&&(s.cycleTier(),sa(),Y())}function zs(){s&&(s.cycleFxPreset(),Xt=0,Y())}function ha(e,r,x=22){s&&(s.addCrater(e,r,x*(s.tier.wx/512),Wt),ri=e,oi=r,Xt=0,vt=!0,Y())}function Bs(){s&&(s.clearCraters(),vt=!0,Y())}function Ms(){if($==="gpu"&&s){ha(E.camX,E.camZ,24);return}Oa()}l.onclick=()=>{const e=w?"mega":"courtyard";window.location.search=`?scene=${e}`},f.onclick=ws,hi.onclick=ws,ss.onclick=ys,os.onclick=ys,as.onclick=zs,ns.onclick=zs;const ks=()=>{s&&(s.cycleTod(),Y())},pa=()=>{s&&(s.cycleWeather(),vt=!0,Y())},ma=()=>{s&&(s.cycleMap(),vt=!0,Y())},Ps=()=>{s&&(s.toggleTactics(),Y())},_a=()=>{s&&(s.cycleElement(),Y())},xa=()=>{s&&(s.nextTurn(Wt),vt=!0,Y())},tr=()=>{s&&s.undo()&&(vt=!0,Y())};rs.onclick=ks,ls.onclick=ks,cs.onclick=pa,us.onclick=ma,pi.onclick=Ps,mi.onclick=Ps,ds.onclick=_a,fs.onclick=xa,hs.onclick=Bs,ua.onclick=()=>{bs(!0),is()},_i.onclick=()=>{Q=Q%Ke+1,St.invalidateCache(),mt(),Y()},xi.onclick=()=>bs(i.classList.contains("collapsed")),ps.onclick=()=>ne(ct+1,.36),Ka.onclick=()=>{$==="gpu"?Tt?te(qt-1,.34):E.yaw-=Math.PI*.25:ne(ct-1,.36)},ja.onclick=()=>{$==="gpu"?Tt?te(qt+1,.34):E.yaw+=Math.PI*.25:ne(ct+1,.36)},m.onclick=()=>{$==="gpu"?Tt?te(qt+1,.34):E.yaw+=Math.PI*.25:ne(ct+1,.36)},Qa.onclick=()=>Se(.76),Ja.onclick=()=>Se(1.3),Oe.onclick=()=>{Yt=!Yt,St.invalidateCache(),Y()},Ve.onclick=()=>{Le=!Le,mt(),Y()},$e.onclick=()=>{ie=!ie,mt(),Y()},ms.onclick=Ms,_s.onclick=da,xs.onclick=()=>{const e=[3,100,200,500,1e3];lt=e[(e.indexOf(lt)+1)%e.length],lt>200&&Q<3&&(Q=4),mt(),Y()},gi.onclick=()=>{const e=[1,4,8];se=e[(e.indexOf(se)+1)%e.length],mt(),Y()},bi.onclick=()=>{xt=(xt+1)%4,mt(),Y()},gs.onclick=()=>{bs(!0),is()};const ht=new Set;window.addEventListener("blur",()=>ht.clear()),window.addEventListener("keyup",e=>ht.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const r=e.key.toLowerCase();if(ht.add(r),!e.repeat)if(r==="m")ws();else if(r==="h")xi.click();else if(r==="t"&&$==="gpu")ys();else if(r==="q")$==="gpu"?Tt?te(qt-1,.34):E.yaw-=Math.PI*.25:ne(ct-1,.36);else if(r==="e")$==="gpu"?Tt?te(qt+1,.34):E.yaw+=Math.PI*.25:ne(ct+1,.36);else if(r==="i"&&$==="gpu"&&s){if(Tt=!Tt,Tt){const x=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;te(x,.34)}else Jt=!1,pe=!1,Ft(!1);Y()}else r==="c"?$==="gpu"&&s?Bs():Oe.click():r==="b"?$==="gpu"&&s?ma():Ve.click():r==="n"&&$==="gpu"&&s?ks():r==="k"&&$==="gpu"&&s?_a():r==="enter"&&$==="gpu"&&s?xa():r==="u"&&$==="gpu"&&s?tr():r==="tab"&&$==="gpu"&&s?(e.preventDefault(),Ps()):r==="p"?$e.click():r==="x"?Ms():r==="1"?(lt=3,mt(),Y()):r==="2"?(lt=100,mt(),Y()):r==="3"?(lt=500,mt(),Y()):r==="4"?(lt=1e3,Q<3&&(Q=4),mt(),Y()):r==="l"?gi.click():r==="v"?$==="gpu"&&s?pa():bi.click():r===" "?(e.preventDefault(),De=!De):r==="r"?vi("hero",.44):r==="f"?$==="gpu"?zs():vi("wide",.44):r==="g"?$==="gpu"&&s?(s.toggleTriGridLines(),Y()):vi("mega",.48):r==="+"||r==="="?Se(.8):(r==="-"||r==="_")&&Se(1.25)});const At=new Map;let wi=0,yi=!1;const ga=e=>{e.addEventListener("contextmenu",x=>x.preventDefault()),e.addEventListener("dblclick",()=>{$==="gpu"?Ms():da()}),e.addEventListener("pointerdown",x=>{At.set(x.pointerId,{x:x.clientX,y:x.clientY,startX:x.clientX,startY:x.clientY,btn:x.button}),e.setPointerCapture(x.pointerId),e.classList.add("dragging"),At.size>=2&&(yi=!0),Zt&&(Zt=!1,Ft(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),pe&&(pe=!1,Ft(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{$==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",x=>{if($==="gpu"&&s&&e===A){const h=x.clientX/Math.max(1,window.innerWidth)*2-1,T=1-x.clientY/Math.max(1,window.innerHeight)*2,[W,L]=s.screenToGround(E,h,T,34);s.setCursor(W,L,!0)}const y=At.get(x.pointerId);if(!y)return;const g=x.clientX-y.x,u=x.clientY-y.y;if(y.x=x.clientX,y.y=x.clientY,At.size===1&&!yi){const h=Math.hypot(x.clientX-y.startX,x.clientY-y.startY),T=y.btn===2||x.shiftKey||$==="2d";if($==="gpu"&&s){if(T){const W=-Math.sin(E.yaw),L=Math.cos(E.yaw),q=Math.cos(E.yaw),K=Math.sin(E.yaw),at=E.orthoH*.0014;E.camX=Math.max(0,Math.min(s.tier.wx,E.camX-g*W*at+u*q*at)),E.camZ=Math.max(0,Math.min(s.tier.wz,E.camZ-g*L*at+u*K*at))}else Tt&&h>4&&!Jt&&(Jt=!0,Ft(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),E.yaw=(E.yaw+g*.0065+Math.PI*2)%(Math.PI*2),E.pitch=Math.max(.18,Math.min(1.42,E.pitch+u*.0055));return}if(T){re=!1;const W=new U(_t.matrixWorld.elements[0],0,_t.matrixWorld.elements[2]).normalize(),L=new U(-W.z,0,W.x),q=rt*.0014;It.addScaledVector(W,-g*q),It.addScaledVector(L,u*q),fa(It)}else $==="tri2d"&&h>4&&!ae&&(ae=!0,Ft(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),yt=(yt-g*.0065+Math.PI*2)%(Math.PI*2),Bt=Math.max(Na,Math.min(qa,Bt+u*.0055))}else if(At.size===2){re=!1;const h=Array.from(At.values()),T=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);wi>0&&Se(wi/Math.max(10,T)),wi=T}});const r=x=>{const y=At.get(x.pointerId);if(x.type==="pointerup"&&y&&$==="gpu"&&s&&e===A&&y.btn===0&&!yi&&At.size===1&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const g=x.clientX/Math.max(1,window.innerWidth)*2-1,u=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,T]=s.screenToGround(E,g,u,34);s.isTacticalOn&&x.shiftKey?s.commandMoveToWorld(h,T):ha(h,T,22)}else if(x.type==="pointerup"&&y&&$==="gpu"&&s&&e===A&&y.btn===2&&s.isTacticalOn&&Math.hypot(x.clientX-y.startX,x.clientY-y.startY)<=5){const g=x.clientX/Math.max(1,window.innerWidth)*2-1,u=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,T]=s.screenToGround(E,g,u,34);s.commandMoveToWorld(h,T)}if(At.delete(x.pointerId),At.size<2&&(wi=0),At.size===0){if(e.classList.remove("dragging"),yi=!1,ae&&$==="tri2d"){const g=(Math.round(yt/(Math.PI*.5))%4+4)%4;ne(g,.36)}if(Jt&&Tt&&$==="gpu"){const g=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;te(g,.34)}}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",x=>{x.preventDefault();const y=Math.exp(Math.max(-120,Math.min(120,x.deltaY))*.0012);Se(y)},{passive:!1})};ga(V.domElement),ga(A),window.addEventListener("resize",()=>{V.setSize(window.innerWidth,window.innerHeight),St.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>$,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:($=e,mt(),Y(),!0),setTier:e=>{if(!s)return!1;const r=s.setTierById(e);return r&&(sa(),Y()),r},setFx:e=>{s&&(s.setFxPreset(e),Xt=1.2,vt=!0,Y())},addCrater:(e,r,x)=>{if(!s)return;const y=e??E.camX,g=r??E.camZ;s.addCrater(y,g,x??22*(s.tier.wx/512),Wt),ri=y,oi=g,Xt=0,vt=!0,Y()},clearCraters:()=>{Bs()},setTod:e=>{s&&(s.setTod(e),Y())},setWeather:e=>{s&&(s.setWeather(e),vt=!0,Y())},setMap:e=>{s&&(s.setMap(e),vt=!0,Y())},setTactics:e=>{s&&(s.setTactics(e),Y())},setElement:e=>{s&&(s.setElementCode(e),Y())},nextTurn:()=>{if(!s)return 0;const e=s.nextTurn(Wt);return vt=!0,Y(),e},undo:()=>{if(!s)return!1;const e=s.undo();return e&&(vt=!0,Y()),e},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,moveUnit:(e,r)=>s?s.commandMoveToWorld(e,r):!1,setWorldGrid:e=>{Q=Math.max(1,Math.min(Ke,e)),mt(),Y()},setTriGrid:e=>{s&&s.setTriGridEnabled(e)},setTriGridLines:e=>{s&&s.setTriGridLines(e)},setIsoSnap:e=>{if(Tt=e,e){const r=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;te(r,.01)}},setGpuOrthoH:e=>{E.orthoH=e,ee=e},getTriInfo:()=>(s==null?void 0:s.triRenderInfo)??null,runBench:()=>is()},s&&(s.onFatalError=e=>{J=e,$==="gpu"&&($="tri2d",mt(),Y())}),mt(),Y(),vs(),O.style.display="none",t.style.display="flex",a.style.display="flex";let ba=performance.now();function va(e){if(requestAnimationFrame(va),He)return;const r=Math.min(.1,(e-ba)/1e3);if(ba=e,ke=ke*.9+r*1e3*.1,$==="gpu"&&s){const tt=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),nt=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0),st=s.tier;if(tt!==0||nt!==0){const Te=-Math.sin(E.yaw),ir=Math.cos(E.yaw),sr=Math.cos(E.yaw),ar=Math.sin(E.yaw),wa=E.orthoH*.85*r;E.camX=Math.max(0,Math.min(st.wx,E.camX+(tt*Te-nt*sr)*wa)),E.camZ=Math.max(0,Math.min(st.wz,E.camZ+(tt*ir-nt*ar)*wa))}if(E.orthoH+=(ee-E.orthoH)*(1-Math.exp(-14*r)),pe){Be=Math.min(1,Be+r/Math.max(.05,ia));const Te=1-Math.pow(1-Be,3);E.yaw=(ea+Ki*Te+Math.PI*2)%(Math.PI*2),E.pitch=ji+(ze-ji)*Te,Be>=1&&(E.yaw=ai,E.pitch=ze,pe=!1,Jt=!1,Ft(!1))}if(De){Wt+=r,Xt+=r;const Te=4.2*(st.wx/512);Xt>Te&&(Xt=0)}const Mt=15+Xt*78,bt=Ee===0||vt||De&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF"||s.lastStats.craterCount>0||s.hasActiveFluid);vt=!1;const it=Ee===0||Ee%30===0;s.renderFrame(E,Wt,r,ri,oi,Mt,1,bt,it),Ee++,vs();const le=Math.round(1e3/Math.max(.1,ke));c.textContent=`${le} FPS`;const zt=s.lastStats,kt=s.getResolution(),Cs=zt.solidVoxels>0?`${(zt.solidVoxels/1e6).toFixed(2)}M`:`${(zt.totalCells*.2/1e6).toFixed(1)}M`,Ss=zt.stampedVoxels>0?`${(zt.stampedVoxels/1e6).toFixed(2)}M`:"—",Ts=zt.fxVoxels>0?`${(zt.fxVoxels/1e3).toFixed(0)}k`:"—";Ee%30===1&&Y();const et=s.getBloodHud(),zi=et?(et.collapsedMask&1)+(et.collapsedMask>>1&1)+(et.collapsedMask>>2&1)+(et.collapsedMask>>3&1)+(et.collapsedMask>>4&1)+(et.collapsedMask>>5&1)+(et.collapsedMask>>6&1)+(et.collapsedMask>>7&1)+(et.collapsedMask>>8&1)+(et.collapsedMask>>9&1)+(et.collapsedMask>>10&1)+(et.collapsedMask>>11&1):0,Bi=et?`🩸 BLOOD WASM ENGINE: R${et.round}  |  TimeGauge: ${et.playerGauge}/${et.playerMax}  |  Vanguard: ${et.aliveHeroes}v${et.aliveEnemies}  |  Elem: ${s.elementPreset.label}`+(s.previewDamage>0?`  |  Hover Dmg: ${s.previewDamage}`:"")+(et.lastChainTiles>0?`  |  ⚡Chained ${et.lastChainTiles} tiles`:"")+(et.lastBridgesForged>0?`  |  🌉Forged ${et.lastBridgesForged} Bridges`:"")+(zi>0?`  |  🏚️Collapsed ${zi}`:"")+(et.lastAiActions>0?`  |  ⚔️AI: ${et.lastAiActions}`:"")+(et.undoDepth>0?`  |  ↩Undo: ${et.undoDepth}`:"")+`
`:"",Fs=s.triRenderInfo,er=Fs.active?`TRI-GRID 1x (${Math.round(Fs.cols*Fs.rows/1e3)}k tris vs ${Math.round(kt.w*kt.h/1e3)}k px)`:Jt?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";o.textContent=`⚡ WEBGPU 6-PASS HDR + ${er}  |  ${le} FPS (${ke.toFixed(1)} ms)  |  ${kt.w}×${kt.h}
`+Bi+`Volume: ${st.wx}×${st.wy}×${st.wz} (${(zt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Cs} vox  |  Knights+Str: ${Ss} vox  |  FX: ${Ts}
VRAM: ${zt.vramMiB} MiB (${zt.activeBricks.toLocaleString()}/${zt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${Tt?"LOCKED":"FREE"}
Drag: 3D Inspect (Snap-Back)  |  [Q/E] Turn 90°  |  [G] Tri-Grid Lines  |  [I] Iso-Snap  |  [Enter] AI Turn  |  [U] Undo  |  [K] Elem  |  [F] FX`+(oe?`
${oe}`:"");return}const x=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),y=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0);if(x!==0||y!==0){re=!1;const tt=new U(_t.matrixWorld.elements[0],0,_t.matrixWorld.elements[2]).normalize(),nt=new U(-tt.z,0,tt.x),st=rt*.85*r;It.addScaledVector(tt,x*st),It.addScaledVector(nt,y*st),fa(It)}const g=Ce();if(re){Kt=Math.min(1,Kt+r/Math.max(.05,oa));const tt=Kt<.5?4*Kt*Kt*Kt:1-Math.pow(-2*Kt+2,3)/2;rt=ts+(ui-ts)*tt,pt.lerpVectors(na,di,tt),Kt>=1&&(rt=ui,pt.copy(di),re=!1),_e=re}else{const tt=1-Math.exp(-15*r),nt=Math.abs(Gt-rt),st=pt.distanceTo(It);nt>.12||st>.06?(rt+=(Gt-rt)*tt,pt.lerp(It,tt),_e=!0):(rt=Gt,pt.copy(It),_e=!1)}if(Pt==="1x")ot=0;else if(Pt==="2x")ot=1;else if(Pt==="4x")ot=2;else{const{b1Lo:tt,b1Hi:nt,b2Lo:st,b2Hi:Mt}=Xa();let bt=0;if(rt<=tt)bt=0;else if(rt<nt){const kt=(rt-tt)/Math.max(1,nt-tt);bt=kt*kt*(3-2*kt)}else if(rt<=st)bt=1;else if(rt<Mt){const kt=(rt-st)/Math.max(1,Mt-st);bt=1+kt*kt*(3-2*kt)}else bt=2;const it=bt<.5?0:bt<1.5?1:2,le=_e?bt:it,zt=_e?18:10;ot+=(le-ot)*(1-Math.exp(-zt*r)),Math.abs(ot-le)<.008&&(ot=le)}if(Ce()!==g&&mt(),Zt){Me=Math.min(1,Me+r/Math.max(.05,ra));const tt=1-Math.pow(1-Me,3);yt=(aa+Qi*tt+Math.PI*2)%(Math.PI*2),Bt=Ji+(me-Ji)*tt,Me>=1&&(yt=ni,Bt=me,Zt=!1,ae=!1,Ft(!1),St.invalidateCache())}const u=$==="tri2d"&&(ae||Zt);De&&!u&&(Wt+=r),es(Wt,u?0:r,u,!_e),vs();const h=V.info.render,T=Math.round(1e3/Math.max(.1,ke));c.textContent=`${T} FPS`;const W=Ce();let L="";if($==="tri2d")if(u){const tt=Math.round(Bt*180/Math.PI),nt=(Math.round(yt/(Math.PI*.5))%4+4)%4;L=Zt?`3D SNAP-BACK -> ${b[ct]} (${ct*90}°, pitch ${tt}°)`:`3D INSPECT (FROZEN) — nearest ${b[nt]}, pitch ${tt}°, ${W}x`}else{const tt=Pt==="auto"&&ot>.005&&ot<.995,nt=Pt==="auto"&&ot>1.005&&ot<1.995,st=tt?`1x->2x BLEND ${Math.round(ot*100)}%`:nt?`2x->4x BLEND ${Math.round((ot-1)*100)}%`:Yt?_e?"GLIDING (LIVE)":Pe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Pe.staticBakeMs.toFixed(1)} ms`:"LIVE";L=`TRI-2D (${b[ct]} ${ct*90}°, ${W}x, TriBuf ${Pe.texW}x${Pe.texH}, ${st})`}else $==="3d"?L=`3D Greedy (${W}x)`:H&&Nt&&(L=`2D Hex Instanced (${Nt.visible?H.fullCount.toLocaleString():H.heroCount.toLocaleString()} static inst)`);const q=w?`${(C.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*Q*Q).toFixed(1)}M vox (${Q}x${Q})`,K=w?`${Ut.length} anim + ${ve.length} sculpted`:`${Q>1?lt:Math.min(lt,100)}`,at=si>0?`  |  Crater: ${Xi.toFixed(1)} ms`:"",Ct=!w&&J?`
WebGPU fallback: ${J}`:"";o.textContent=`THREE.JS WEBGL2  |  ${T} FPS (${ke.toFixed(1)} ms)  |  ${L}
World: ${q}  |  Chars: ${K}  |  GPU: ${G}
Draw calls: ${h.calls}  |  Tris: ${(h.triangles/1e6).toFixed(2)}M  |  Load: ${X.toFixed(0)} ms${at}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+Ct+(oe?`
${oe}`:"")}requestAnimationFrame(va)}Vr().catch(O=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${O}`),console.error(O)});
