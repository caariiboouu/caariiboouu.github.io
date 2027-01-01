var Wa=Object.defineProperty;var Da=(G,t,s)=>t in G?Wa(G,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):G[t]=s;var u=(G,t,s)=>Da(G,typeof t!="symbol"?t+"":t,s);import{B as yi,a as xt,b as pa,V as R,S as zi,I as Bi,c as ze,C as ws,O as Oe,P as Ha,d as oe,D as vs,e as ma,f as Oa,G as re,g as Va,h as $a,W as xa,U as _a,R as ga,N as ys,i as wa,j as ae,M as lt,E as na,k as qa,l as ue,m as Et,T as Na,n as Xa,o as Ya,p as la,F as Mi,q as ba,r as Za,s as Ka,t as ja,L as Qa,u as ca,v as Ja,w as to,x as eo,y as so,z as io}from"./shaders-O_fiRQwh.js";class va{constructor(t){u(this,"dv");u(this,"u8");u(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const s=this.u8.subarray(this.off,this.off+t);return this.off+=t,s}}function bs(G,t){const s=G.u32(),o=[];let c=0;for(let l=0;l<s;l++){const r=G.i32(),d=G.i32(),m=G.i32(),p=G.u32();c+=p;const f=G.bytes(p*16),_=p*4,B=new Uint8Array(_*3),z=new Uint8Array(_),w=new Uint8Array(_*3),v=_>65535?new Uint32Array(p*6):new Uint16Array(p*6);let F=255,P=255,$=255,E=0,M=0,i=0;for(let k=0;k<p;k++){const S=k*16,W=k*4,T=W*3,Q=f[S+12],et=f[S+13],X=f[S+14],U=f[S+15];for(let q=0;q<4;q++){const N=f[S+q*3],_t=f[S+q*3+1],yt=f[S+q*3+2];B[T+q*3]=N,B[T+q*3+1]=_t,B[T+q*3+2]=yt,N<F&&(F=N),_t<P&&(P=_t),yt<$&&($=yt),N>E&&(E=N),_t>M&&(M=_t),yt>i&&(i=yt),z[W+q]=Q,w[T+q*3]=et,w[T+q*3+1]=X,w[T+q*3+2]=U}const L=k*6;v[L]=W,v[L+1]=W+2,v[L+2]=W+1,v[L+3]=W,v[L+4]=W+3,v[L+5]=W+2}const D=new yi;D.setAttribute("aPos",new xt(B,3,!1)),D.setAttribute("aFaceId",new xt(z,1,!1)),D.setAttribute("aColor",new xt(w,3,!0)),D.setIndex(new xt(v,1)),D.boundingBox=new pa(new R(F*t,P*t,$*t),new R(E*t,M*t,i*t)),D.boundingSphere=new zi,D.boundingBox.getBoundingSphere(D.boundingSphere),o.push({origin:[r,d,m],quads:p,geometry:D})}return{chunks:o,totalQuads:c}}function ye(G,t){const{chunks:s}=bs(G,t);if(s.length===0){const z=new yi;return z.boundingSphere=new zi(new R,1),z}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let o=0,c=0;for(const z of s)o+=z.geometry.getAttribute("aPos").count,c+=z.geometry.getIndex().count;const l=new Float32Array(o*3),r=new Uint8Array(o),d=new Uint8Array(o*3),m=new Uint32Array(c);let p=0,f=0;const _=1/t;for(const z of s){const w=z.origin[0]*_,y=z.origin[1]*_,v=z.origin[2]*_,F=z.geometry.getAttribute("aPos").array,P=z.geometry.getAttribute("aFaceId").array,$=z.geometry.getAttribute("aColor").array,E=z.geometry.getIndex().array,M=P.length;for(let i=0;i<M;i++)l[(p+i)*3]=F[i*3]+w,l[(p+i)*3+1]=F[i*3+1]+y,l[(p+i)*3+2]=F[i*3+2]+v,r[p+i]=P[i],d[(p+i)*3]=$[i*3],d[(p+i)*3+1]=$[i*3+1],d[(p+i)*3+2]=$[i*3+2];for(let i=0;i<E.length;i++)m[f+i]=E[i]+p;p+=M,f+=E.length,z.geometry.dispose()}const B=new yi;return B.setAttribute("aPos",new xt(l,3,!1)),B.setAttribute("aFaceId",new xt(r,1,!1)),B.setAttribute("aColor",new xt(d,3,!0)),B.setIndex(new xt(m,1)),B.boundingBox=new pa(new R(-40,0,-40),new R(40,80,40)),B.boundingSphere=new zi(new R(0,36,0),64),B}async function ya(G){const t=await fetch(`${G}.gz`);if(t.ok){const o=await t.arrayBuffer(),c=new Uint8Array(o);if(c.length>=2&&c[0]===31&&c[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),r=new Response(o).body.pipeThrough(l);return await new Response(r).arrayBuffer()}return o}const s=await fetch(G);if(!s.ok)throw new Error(`Failed to fetch ${G}: ${s.status}`);return await s.arrayBuffer()}async function ao(G){const t=await ya(G),s=new va(t),o=s.u32(),c=s.bytes(o),l=(4-o%4)%4;s.off+=l;const r=JSON.parse(new TextDecoder().decode(c)),d=bs(s,1),m=bs(s,2),p=!!r.has_4x,f=p?bs(s,4):{chunks:m.chunks,totalQuads:m.totalQuads},_=s.u32(),B=[],z=[],w=[];for(let v=0;v<_;v++){const F=s.u32(),P=[],$=[],E=[];for(let M=0;M<F;M++){P.push(ye(s,1));const i=ye(s,2);$.push(i),E.push(p?ye(s,4):i)}B.push(P),z.push($),w.push(E)}const y=[];if(r.sculpted_chars&&r.sculpted_chars.length>0&&s.off<t.byteLength){const v=s.u32();for(let F=0;F<v;F++){const P=ye(s,1),$=ye(s,2),E=ye(s,4);y.push({g1x:P,g2x:$,g4x:E})}}return{meta:r,static1x:d.chunks,static2x:m.chunks,static4x:f.chunks,knights1x:B,knights2x:z,knights4x:w,sculpted:y,stats:{chunks1x:d.chunks.length,quads1x:d.totalQuads,chunks2x:m.chunks.length,quads2x:m.totalQuads,chunks4x:f.chunks.length,quads4x:f.totalQuads,bytes3d:t.byteLength}}}function oo(){const G=17.320508,t=10,s=20,o=[0,0],c=[0,s],l=[G,t],r=[G,-t],d=[0,-s],m=[-G,-t],p=[-G,t],f=[o,l,c,p,o,l,r,d,o,d,m,p],_=[0,0,0,0,1,1,1,1,3,3,3,3],B=new Float32Array(24);for(let w=0;w<12;w++)B[w*2]=f[w][0],B[w*2+1]=f[w][1];const z=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:B,faceIds:new Float32Array(_),indices:z}}const _i=oo();function gi(G){const t=G.u32(),s=G.bytes(t*12),o=new DataView(s.buffer,s.byteOffset,s.byteLength),c=new Int16Array(t*4),l=new Uint8Array(t*4);for(let d=0;d<t;d++){const m=d*12,p=d*4;c[p]=o.getInt16(m,!0),c[p+1]=o.getInt16(m+2,!0),c[p+2]=o.getInt16(m+4,!0),c[p+3]=o.getUint16(m+6,!0),l[p]=s[m+8],l[p+1]=s[m+9],l[p+2]=s[m+10],l[p+3]=s[m+11]}const r=new Bi;return r.setAttribute("aStampPos",new xt(_i.stampPos,2)),r.setAttribute("aFaceId",new xt(_i.faceIds,1)),r.setIndex(new xt(_i.indices,1)),r.setAttribute("aVoxel",new ze(c,4,!1)),r.setAttribute("aColor",new ze(l,4,!0)),r.instanceCount=t,{geo:r,count:t}}async function ro(G){const t=await ya(G),s=new va(t),o=gi(s),c=gi(s),l=s.u32(),r=[];for(let d=0;d<l;d++){const m=s.u32(),p=[];for(let f=0;f<m;f++)p.push(gi(s).geo);r.push(p)}return{heroStatic:o.geo,fullStatic:c.geo,heroCount:o.count,fullCount:c.count,knights:r,bytes2d:t.byteLength}}const xs=2048,_s=1024,Gt=256,Nt=128,ua=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],da=[new R(0,1,0),new R(0,1,0),new R(0,0,-1),new R(0,0,1),new R(0,1,0),new R(0,1,0)];function gs(G,t){const s=new xa(G,t,{minFilter:ys,magFilter:ys,format:ga,type:_a,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=wa,s}class no{constructor(t,s,o){u(this,"keyStaticRT");u(this,"keyDynRT");u(this,"plStaticAtlasRT");u(this,"plDynAtlasRT");u(this,"keyCam");u(this,"keyOrthoSize");u(this,"keyViewMat");u(this,"plCam");u(this,"orthoMat1x");u(this,"orthoMat2x");u(this,"orthoMat4x");u(this,"pointMat1x");u(this,"pointMat2x");u(this,"pointMat4x");u(this,"clearColor",new ws(1,1,0));this.keyStaticRT=gs(xs,xs),this.keyDynRT=gs(_s,_s),this.plStaticAtlasRT=gs(Gt*8,Gt*6),this.plDynAtlasRT=gs(Nt*6,Nt);const c=new R().addVectors(t,s).multiplyScalar(.5),l=new R().subVectors(s,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const r=this.keyOrthoSize*.5,d=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Oe(-r,r,r,-r,10,d*2.6),this.keyCam.position.copy(c).addScaledVector(o,d),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(c),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Ha(90,1,1,220);const m=f=>new oe({glslVersion:re,vertexShader:Oa,fragmentShader:ma,uniforms:{uStride:{value:f}},side:vs}),p=f=>new oe({glslVersion:re,vertexShader:$a,fragmentShader:Va,uniforms:{uStride:{value:f},uLightOrigin:{value:new R}},side:vs});this.orthoMat1x=m(1),this.orthoMat2x=m(2),this.orthoMat4x=m(4),this.pointMat1x=p(1),this.pointMat2x=p(2),this.pointMat4x=p(4)}bakeStatic(t,s,o,c=1){const l=performance.now(),r=t.getClearColor(new ws),d=t.getClearAlpha();s.overrideMaterial=c===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,xs,xs),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(s,this.keyCam);const m=c===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=m,this.plStaticAtlasRT.viewport.set(0,0,Gt*8,Gt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let p=0;p<Math.min(8,o.length);p++){const f=o[p],_=new R(f.pos[0],f.pos[1],f.pos[2]);m.uniforms.uLightOrigin.value.copy(_),this.plCam.far=f.radius+8,this.plCam.updateProjectionMatrix();for(let B=0;B<6;B++){this.plCam.position.copy(_),this.plCam.up.copy(da[B]),this.plCam.lookAt(_.clone().add(ua[B])),this.plCam.updateMatrixWorld(!0);const z=p*Gt,w=B*Gt;this.plStaticAtlasRT.viewport.set(z,w,Gt,Gt),this.plStaticAtlasRT.scissor.set(z,w,Gt,Gt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(r,d),performance.now()-l}updateDynamic(t,s,o,c,l){const r=t.getClearColor(new ws),d=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,_s,_s),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(s,this.keyCam);const m=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,p=new R(c.pos[0],c.pos[1],c.pos[2]);m.uniforms.uLightOrigin.value.copy(p),o.overrideMaterial=m,this.plDynAtlasRT.viewport.set(0,0,Nt*6,Nt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=c.radius+8,this.plCam.updateProjectionMatrix();for(let f=0;f<6;f++){this.plCam.position.copy(p),this.plCam.up.copy(da[f]),this.plCam.lookAt(p.clone().add(ua[f])),this.plCam.updateMatrixWorld(!0);const _=f*Nt;this.plDynAtlasRT.viewport.set(_,0,Nt,Nt),this.plDynAtlasRT.scissor.set(_,0,Nt,Nt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(o,this.plCam)}o.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(r,d)}}const se=Math.SQRT2,ie=Math.sqrt(6);class lo{constructor(){u(this,"staticTriRT");u(this,"triRT");u(this,"blendTriRT");u(this,"triCam",new Oe(-100,100,100,-100,10,2500));u(this,"quadScene",new ue);u(this,"quadCam",new Oe(-1,1,1,-1,0,1));u(this,"quadMat");u(this,"lastCacheKey","");u(this,"texW",64);u(this,"texH",64);u(this,"blendTexW",64);u(this,"blendTexH",64);u(this,"lastStaticBakeMs",0);u(this,"uCenter",0);u(this,"vCenter",0);u(this,"uHalf",10);u(this,"vHalf",10);u(this,"c0",0);u(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new oe({glslVersion:re,vertexShader:Xa,fragmentShader:Na,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Et},uLatticeHalf:{value:new Et},uGridOrigin:{value:new Et},uTexSize:{value:new Et(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Et},uLatticeHalfB:{value:new Et},uGridOriginB:{value:new Et},uTexSizeB:{value:new Et(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new lt(new Ya(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,s){return new xa(t,s,{minFilter:ys,magFilter:ys,format:ga,type:_a,colorSpace:wa,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,s){t===this.texW&&s===this.texH||(this.texW=t,this.texH=s,this.staticTriRT.setSize(t,s),this.triRT.setSize(t,s),this.lastCacheKey="")}configureForCamera(t,s,o,c,l,r){const d=t.matrixWorld.elements,m=new R(d[0],d[1],d[2]).normalize(),p=new R(d[4],d[5],d[6]).normalize(),f=o*.5,_=f*c;this.uCenter=s.dot(m)*se/r,this.vCenter=s.dot(p)*ie/r,this.uHalf=_*se/r,this.vHalf=f*ie/r,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const B=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const z=Math.ceil(this.vCenter+this.vHalf)+2,w=Math.max(4,B-this.c0),y=Math.max(4,z-this.r0),v=Math.min(4096,w*3),F=Math.min(2048,y);this.ensureSize(v,F);const P=this.c0-1/6,$=P+v/3,E=this.r0-.5,M=E+F;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(P-this.uCenter)*r/se,this.triCam.right=($-this.uCenter)*r/se,this.triCam.bottom=(E-this.vCenter)*r/ie,this.triCam.top=(M-this.vCenter)*r/ie,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${r}`}render(t,s,o,c,l,r,d,m,p){let f=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,d){if(r!==this.lastCacheKey){const z=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(o,this.triCam),this.lastStaticBakeMs=performance.now()-z,this.lastCacheKey=r,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else f=!0;const _=t.properties.get(this.staticTriRT),B=t.properties.get(this.triRT);_.__webglFramebuffer&&B.__webglFramebuffer&&(t.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,_.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(c,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(o,this.triCam),t.render(c,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,m,p),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:f,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,s,o,c,l,r,d,m,p,f,_,B,z,w,y){z(f),this.configureForCamera(s,o,c,l,r,f),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam);const v=this.texW,F=this.texH;z(_);const P=s.matrixWorld.elements,$=new R(P[0],P[1],P[2]).normalize(),E=new R(P[4],P[5],P[6]).normalize(),M=c*.5,i=M*l,D=o.dot($)*se/_,k=o.dot(E)*ie/_,S=i*se/_,W=M*ie/_,T=Math.floor(D-S)-2,Q=Math.ceil(D+S)+2,et=Math.floor(k-W)-2,X=Math.ceil(k+W)+2,U=Math.min(4096,Math.max(4,Q-T)*3),L=Math.min(2048,Math.max(4,X-et));(U!==this.blendTexW||L!==this.blendTexH)&&(this.blendTexW=U,this.blendTexH=L,this.blendTriRT.setSize(U,L));const q=T-1/6,N=q+U/3,_t=et-.5,yt=_t+L;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(q-D)*_/se,this.triCam.right=(N-D)*_/se,this.triCam.bottom=(_t-k)*_/ie,this.triCam.top=(yt-k)*_/ie,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,U,L),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam),this.quadMat.uniforms.uLodMix.value=B,this.quadMat.uniforms.uLatticeCenterB.value.set(D,k),this.quadMat.uniforms.uLatticeHalfB.value.set(S,W),this.quadMat.uniforms.uGridOriginB.value.set(T,et),this.quadMat.uniforms.uTexSizeB.value.set(U,L),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,w,y),t.render(this.quadScene,this.quadCam),{texW:v,texH:F,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function za(){const G=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),s=new Float32Array(24),o=new Uint16Array(36);let c=0,l=0;for(const r of G){const d=c;for(const m of r.v)t[c*3]=m[0],t[c*3+1]=m[1],t[c*3+2]=m[2],s[c]=r.fid,c++;o[l++]=d,o[l++]=d+1,o[l++]=d+2,o[l++]=d,o[l++]=d+2,o[l++]=d+3}return{position:t,faceId:s,index:o}}function Le(G,t=.68){const s=[],o=[],c=new Set;for(const d of G){const m=Math.max(1,Math.ceil(d.sx/t)),p=Math.max(1,Math.ceil(d.sy/t)),f=Math.max(1,Math.ceil(d.sz/t));for(let _=0;_<m;_++)for(let B=0;B<p;B++)for(let z=0;z<f;z++){if(!(_===0||_===m-1||B===0||B===p-1||z===0||z===f-1))continue;const y=d.x+(_+.5)/m*d.sx,v=d.y+(B+.5)/p*d.sy,F=d.z+(z+.5)/f*d.sz,P=`${Math.round(y*2)},${Math.round(v*2)},${Math.round(F*2)}`;c.has(P)||(c.add(P),s.push(y,v,F),o.push(d.r,d.g,d.b))}}const l=za(),r=new Bi;return r.setAttribute("position",new xt(l.position,3)),r.setAttribute("aFaceId",new xt(l.faceId,1)),r.setIndex(new xt(l.index,1)),r.setAttribute("aVoxelLocal",new ze(new Float32Array(s),3)),r.setAttribute("aVoxelColor",new ze(new Float32Array(o),3)),r.instanceCount=s.length/3,r}function co(G,t,s){const o=new ae,c=new ae,l=X=>{const U={value:new R},L={value:new la},q={value:1},N={value:1},_t=new oe({glslVersion:re,vertexShader:Za,fragmentShader:ba,uniforms:{...s,uPropPos:U,uPropRot:L,uPropScale:q,uVoxSize:N,uEmissive:{value:X}},side:Mi}),yt=new oe({glslVersion:re,vertexShader:Ka,fragmentShader:ma,uniforms:{uPropPos:U,uPropRot:L,uPropScale:q,uVoxSize:N},side:vs});return{mainMat:_t,shadowMat:yt,posU:U,rotU:L,scaleU:q,voxSizeU:N}},r=Le([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),d=l(1),m=new lt(r,d.mainMat),p=new lt(r,d.shadowMat);m.frustumCulled=!1,p.frustumCulled=!1;const f=new R(G.x+26,G.y+42,G.z-22);o.add(m),c.add(p);const _=Le([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),B=l(1),z=new lt(_,B.mainMat),w=new lt(_,B.shadowMat);z.frustumCulled=!1,w.frustumCulled=!1;const y=new R(t.x-10,t.y+18,t.z+10);o.add(z),c.add(w);const v=Le([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),F=l(0),P=new lt(v,F.mainMat);P.frustumCulled=!1,P.visible=!1,o.add(P);const $=Le([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),E=Le([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),M=[];for(let X=0;X<24;X++){const U=X%3===0,L=l(U?0:1),q=new lt(U?E:$,L.mainMat);q.frustumCulled=!1,q.visible=!1,o.add(q),M.push({mesh:q,mats:L,pos:new R,vel:new R,rot:new na,rotVel:new R})}let i=99;const D=new na,k=new qa,S=new la;function W(X,U,L,q){D.set(U,L,q),k.makeRotationFromEuler(D),S.setFromMatrix4(k),X.value.copy(S)}function T(X){i=0,F.posU.value.copy(X),P.visible=!0;for(let U=0;U<M.length;U++){const L=M[U],q=U/M.length*Math.PI*2+U%5*.2,N=16+U%7*5;L.pos.copy(X),L.mats.posU.value.copy(X),L.mesh.visible=!0,L.vel.set(Math.cos(q)*N,22+U%6*7,Math.sin(q)*N),L.rot.set(0,0,0),L.rotVel.set(3+U%4,2+U%5,4-U%3)}}function Q(X,U,L){if(d.posU.value.set(f.x+Math.cos(X*.35)*14,f.y+Math.sin(X*1.8)*3,f.z+Math.sin(X*.35)*14),W(d.rotU,Math.sin(X*1.4)*.08,X*.55,Math.cos(X*1.1)*.06),d.voxSizeU.value=L,B.posU.value.set(y.x,y.y+Math.sin(X*2.2)*3.5,y.z),W(B.rotU,X*.9,X*1.35,X*.65),B.voxSizeU.value=L,i<2.2){i+=U;const q=i<.45?.5+i*3.8:Math.max(.1,2.2-(i-.45)*2.6);P.visible=i<1.25,F.scaleU.value=q,F.voxSizeU.value=L,W(F.rotU,i*3.2,i*4.7,i*2.1);for(const N of M)N.vel.y-=55*U,N.pos.addScaledVector(N.vel,U),N.mats.posU.value.copy(N.pos),N.rot.x+=N.rotVel.x*U,N.rot.y+=N.rotVel.y*U,N.rot.z+=N.rotVel.z*U,W(N.mats.rotU,N.rot.x,N.rot.y,N.rot.z),N.mats.scaleU.value=Math.max(.4,1-i/2.6),N.mats.voxSizeU.value=L;if(i>=2.2){P.visible=!1;for(const N of M)N.mesh.visible=!1}}}function et(X){o.visible=X,c.visible=X}return{group:o,shadowGroup:c,update:Q,triggerExplosion:T,setVisible:et}}const wi=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class ki{constructor(t,s){u(this,"e");u(this,"handle");u(this,"masksPtr");u(this,"terrainPtr");u(this,"unitsPtr");u(this,"hudPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(s),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(40,16)>>>0}static async tryLoad(t,s=0){try{const o=await fetch(t);if(!o.ok)return null;const c=await o.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(c,{}),r=l.exports;return!r.sim_create||!r.blood_alloc?null:new ki(r,s)}catch(o){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",o),null}}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,s){return this.e.sim_command_move(this.handle,t|0,s|0)!==0}castBlast(t,s,o,c){const l=this.e.sim_cast_blast(this.handle,t,s,o,c|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}previewBlast(t,s,o,c){return this.e.sim_preview_blast(this.handle,t,s,o,c|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const s=this.e.memory.buffer,o=new Uint32Array(s,this.masksPtr,64);t.set(o,0);const c=new Uint8Array(s,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(c[l*4+0]|c[l*4+1]<<8|c[l*4+2]<<16|c[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),s=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),o=[];for(let c=0;c<t;c++){const l=c*8;o.push({posX:s[l+0],posZ:s[l+1],rot4:Math.round(s[l+2]),team:Math.round(s[l+3]),clipId:Math.round(s[l+4]),chp:Math.round(s[l+5]),mhp:Math.round(s[l+6]),alive:s[l+7]>.5})}return o}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,10);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,10);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9]}}}const ha=[{id:"512",label:"512×256×512 (67M cells / Boss & 96 Rigs)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / Boss & 128 Rigs)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / Boss & 160 Rigs)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / Boss & 200 Rigs)",wx:1024,wy:256,wz:1024,vramMiB:256}],bi=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],We=["Day","Dusk","Night","Dawn"],De=["OFF","Rain","Snow","Embers"],He=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function uo(G){try{const t=await fetch(G);if(!t.ok)return null;let s;if(G.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const i=new DecompressionStream("gzip");s=await new Response(t.body.pipeThrough(i)).arrayBuffer()}else s=await t.arrayBuffer();const o=new DataView(s),c=new Uint8Array(s);if(o.getUint32(0,!0)!==1196446291||o.getUint32(4,!0)!==1)return null;const l=o.getUint32(8,!0),r=o.getUint32(12,!0),d=o.getUint32(16,!0),m=o.getUint32(20,!0),p=o.getUint32(24,!0),f=o.getUint32(28,!0);let _=32;const B=l*16,z=c.slice(_,_+B);_+=B;const w=[];for(let i=0;i<r;i++)w.push({voxelOffset:o.getUint32(_,!0),voxelCount:o.getUint32(_+4,!0),width:o.getUint32(_+8,!0),height:o.getUint32(_+12,!0),depth:o.getUint32(_+16,!0),originX:o.getUint32(_+20,!0),originY:o.getUint32(_+24,!0),originZ:o.getUint32(_+28,!0)}),_+=32;const y=d*4,v=c.slice(_,_+y);_+=y;const F=m*8,P=c.slice(_,_+F);_+=F;const $=[];for(let i=0;i<p;i++)$.push({frameCount:o.getUint32(_,!0),fps:o.getUint32(_+4,!0)}),_+=8;const E=p*f*12*16,M=c.slice(_,_+E);return{paletteBytes:z,assets:w,staticVoxelBytes:v,rigVoxelBytes:P,rigVoxelCount:m,clips:$,clipFrameBytes:M}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const ho=`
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
@group(0) @binding(6) var<uniform> u: FrameUniforms;

fn sample_terrain_state(tx: u32, tz: u32) -> u32 {
  let idx = min(tz, 31u) * 32u + min(tx, 31u);
  let word = tactical_data[64u + (idx >> 2u)];
  return (word >> ((idx & 3u) * 8u)) & 0xFFu;
}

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
  let bx_dim = u.brick_dim.x;
  let by_dim = u.brick_dim.y;
  let col_brick_base = (bz * bx_dim + bx) * by_dim;

  if (tid < by_dim) {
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

  var terrain_top = clamp(i32(round(base_h + crater_delta + heave)), 2, wy_i - 28);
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
  }

  var water_level = select(18, 19, map_id == 1);
  let flood_lava = (map_id == 1 && is_lava_channel) || (fx_mode == 4);
  if (fx_mode == 4) {
    let flood_wave = (sin(t * 0.85) * 0.5 + 0.5) * 15.0 + sin(xz.x * 0.10 + t * 4.0) * 1.6;
    water_level = 19 + i32(round(flood_wave));
  } else if (fx_on) {
    water_level = water_level + i32(round(sin(xz.x * 0.18 + t * 4.5) * 1.1 + ring_band * 4.0 * spell_amp));
  }

  var has_tree = false;
  var tree_top = terrain_top;
  if (map_id != 1 && !on_citadel && !wall_blasted && crater_scorch < 0.25 && river_cut < 0.2 && base_h > 22.0 && base_h < 68.0) {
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
    max(struct_top, water_level + select(0, 3, is_electrified_tile)),
    max(tree_top + select(0, 4, is_burning_tile), max(select(0, debris_y1, has_debris), select(0, lightning_y1, is_lightning_arc)))
  );

  for (var by = 0u; by < by_dim; by = by + 1u) {
    let brick_id = col_brick_base + by;
    let word_base = brick_id * 128u + local_col_offset;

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
          } else if (crater_scorch > 0.35 && depth < 3) {
            mat = 2u;
          } else if (depth == 0) {
            if (map_id == 1) {
              mat = select(select(15u, 2u, fine > 0.55), select(2u, 14u, (((x / 6u) + (z / 6u)) & 1u) == 0u), on_dais);
            } else if (on_dais) {
              mat = select(8u, 14u, (((x / 6u) + (z / 6u)) & 1u) == 0u);
            } else if (on_citadel) {
              mat = select(2u, 1u, (((x / 6u) + (z / 6u)) & 1u) == 0u);
            } else if (terrain_top <= water_level + 1) {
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
          if (is_ring_glow && y >= struct_top - 2) { mat = 33u; col_fx = col_fx + 1u; }
          else { mat = struct_mat; }
        } else if (has_tree && y < tree_top) {
          mat = select(13u, 10u, y < terrain_top + 3);
          if (is_ring_glow) { mat = 32u; col_fx = col_fx + 1u; }
        } else if (y < water_level) {
          if (is_electrified_tile && y == water_level - 1) {
            let arc = value_noise(xz * 0.38 + vec2<f32>(t * 9.0, -t * 7.5));
            mat = select(select(11u, 32u, arc > 0.38), 35u, arc > 0.64);
            if (mat >= 32u) { col_fx = col_fx + 1u; }
          } else if (flood_lava) {
            mat = select(34u, 33u, crack_noise > 0.62 && y == water_level - 1);
            col_fx = col_fx + 1u;
          } else if (is_ring_glow && y == water_level - 1) {
            mat = 32u;
            col_fx = col_fx + 1u;
          } else {
            mat = select(11u, 12u, y == water_level - 1 && fine > 0.86);
          }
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
          brick_nonempty = 1u;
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

  if (tid < by_dim) {
    let occ = atomicLoad(&s_brick_occ[tid]);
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
`,fo=`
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
  atomicOr(&brick_occ[brick_id], 1u);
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
`,po=`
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
  atomicOr(&brick_occ[brick_id], 1u);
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
      if (dist < brad * 2.1) {
        let sd = pid * 1664525u + u32(t * 1000.0);
        let dir = select(vec2<f32>(cos(rand01(sd) * 6.28318), sin(rand01(sd) * 6.28318)), d2d / dist, dist > 0.5);
        let falloff = 1.0 - dist / (brad * 2.1);
        let pmeta = bitcast<u32>(p.vel_meta.w);
        let fclass = (pmeta >> 8u) & 0xFu;
        let kick = select(select(66.0, 76.0, fclass == FC_GRANULAR), 58.0, fclass == FC_MASONRY);
        let new_vel = vec3<f32>(
          dir.x * (24.0 + falloff * kick * (0.6 + rand01(sd + 1u) * 0.7)),
          30.0 + falloff * kick * (0.7 + rand01(sd + 2u) * 0.8),
          dir.y * (24.0 + falloff * kick * (0.6 + rand01(sd + 3u) * 0.7))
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
    var horiz_sp = 42.0;
    var up_sp = 58.0;

    if (fclass == FC_MASONRY) {
      chunk_sz = select(select(1u, 2u, sz_r > 0.20), 3u, sz_r > 0.75);
      horiz_sp = select(select(56.0, 40.0, chunk_sz == 2u), 28.0, chunk_sz == 3u);
      up_sp = select(select(78.0, 62.0, chunk_sz == 2u), 46.0, chunk_sz == 3u);
      if (rad_u < 0.35 && rand01(sd + 9u) > 0.72) { mat = 2u; }
    } else if (fclass == FC_TIMBER) {
      chunk_sz = select(2u, 3u, sz_r > 0.35);
      horiz_sp = 46.0; up_sp = 66.0;
    } else if (fclass == FC_GRANULAR) {
      chunk_sz = 1u; horiz_sp = 68.0; up_sp = 54.0;
    } else if (fclass == FC_CLOD) {
      chunk_sz = select(1u, 2u, sz_r > 0.40);
      horiz_sp = 48.0; up_sp = 56.0;
    } else if (fclass == FC_FOLIAGE) {
      chunk_sz = 1u; horiz_sp = 54.0; up_sp = 44.0;
    } else {
      chunk_sz = 1u;
      mat = select(11u, 12u, sz_r > 0.35);
      horiz_sp = 42.0; up_sp = 72.0;
    }

    let hmag = (0.30 + rand01(sd + 5u) * 0.95) * horiz_sp;
    let vmag = (0.45 + rand01(sd + 6u) * 0.95) * up_sp;
    let vel = vec3<f32>(cos(ang) * hmag, vmag, sin(ang) * hmag);
    let seed8 = hash_u32(sd + 7u) & 0xFFu;

    particles[pid].pos_state = vec4<f32>(f32(sx), f32(sy + 2), f32(sz), 4.5 + rand01(sd + 8u) * 2.5);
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
    if (gnd < 18) { return; }
    let stack_off = i32(round(-(state + 1.0)));
    let wy = clamp(gnd + stack_off, 1, wy_i - 4);
    stamp_chunk(gx, wy, gz, mat, fclass, sz, seed8);
    return;
  }

  let grav = select(select(select(82.0, 74.0, fclass == FC_GRANULAR), 92.0, fclass == FC_MASONRY), 26.0, fclass == FC_FOLIAGE);
  let drag = select(select(0.15, 0.85, fclass == FC_GRANULAR), 2.4, fclass == FC_FOLIAGE);
  vel.y = vel.y - grav * dt;
  let damp = max(0.0, 1.0 - drag * dt);
  vel.x = vel.x * damp;
  vel.z = vel.z * damp;
  if (fclass == FC_FOLIAGE) {
    vel.x = vel.x + sin(t * 5.0 + f32(seed8)) * 18.0 * dt;
    vel.z = vel.z + cos(t * 4.3 + f32(seed8)) * 18.0 * dt;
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
      if (fclass == FC_SPLASH || abs(vel.y) < 14.0) {
        particles[pid].pos_state.w = 0.0;
        return;
      }
      pos.y = f32(water_lvl + 1);
      vel.y = abs(vel.y) * 0.35 + 10.0;
      vel.x = vel.x * 0.55;
      vel.z = vel.z * 0.55;
      write_voxel_atomic(gx, water_lvl, gz, 12u);
    } else {
      if (fclass == FC_SPLASH) {
        particles[pid].pos_state.w = 0.0;
        return;
      }
      var restit = 0.06;
      if (fclass == FC_MASONRY) { restit = 0.44; }
      else if (fclass == FC_TIMBER) { restit = 0.36; }
      else if (fclass == FC_CLOD) { restit = 0.16; }
      else if (fclass == FC_FOLIAGE) { restit = 0.04; }
      let fric = select(select(0.58, 0.72, fclass == FC_MASONRY), 0.45, fclass == FC_GRANULAR);

      if (fclass == FC_MASONRY && sz == 3u && vel.y < -42.0 && (seed8 & 1u) != 0u) {
        sz = 2u;
        pmeta = pack_meta(mat, fclass, sz, seed8);
      }

      pos.y = f32(gnd);
      vel.y = abs(vel.y) * restit;
      vel.x = vel.x * fric;
      vel.z = vel.z * fric;

      if (vel.y < 7.5 || state <= 0.15) {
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
`,mo=`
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

  var sky = pow(mix(sky_bot_s, sky_top_s, clamp(1.0 - uv.y, 0.0, 1.0)), vec3<f32>(2.2));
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
    let albedo = pow(max(pal_entry.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) * (1.0 - speck_amp * 0.5 + speck * speck_amp);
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
        let sh = trace_world(wp + n * 0.55, sun_dir, 200.0, 220);
        if (sh.mat != 0u) { shadow = select(0.30, 0.20, tod == 2); }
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

      // 1-Bounce Colored Emissive GI from active Magma Craters
      var bounce_gi = vec3<f32>(0.0);
      for (var ci = 0; ci < n_craters; ci = ci + 1) {
        let cr = craters[ci];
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
          let rlin = pow(max(rpal.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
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
`,xo=`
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
`,_o=`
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
`,go=`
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
`,wo=`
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
`;function Xt(G,t,s,o){return(G&3|(t&255)<<8|(s&255)<<16|(o&255)<<24)>>>0}function vi(G,t,s){return(G&255|(t&255)<<8|(s&255)<<16)>>>0}class Ci{constructor(t,s,o,c,l,r,d,m,p,f,_,B,z,w,y,v){u(this,"canvas");u(this,"adapterName");u(this,"maxStorageMiB");u(this,"availableTiers");u(this,"hasRealAssets");u(this,"hasBloodWasm");u(this,"device");u(this,"bloodSim");u(this,"context");u(this,"canvasFormat");u(this,"fxPipe");u(this,"stampPipe");u(this,"particlesPipe");u(this,"renderPipe");u(this,"bloomHPipe");u(this,"bloomVPipe");u(this,"postPipe");u(this,"blitPipe");u(this,"sampler");u(this,"pack");u(this,"uniformBuf");u(this,"stampUniformBuf");u(this,"particleHarvestUniformBuf");u(this,"particleStepUniformBuf");u(this,"bloomDimsBuf");u(this,"postUniformBuf");u(this,"statsBuf");u(this,"statsReadBuf");u(this,"paletteBuf");u(this,"staticVoxBuf");u(this,"rigVoxBuf");u(this,"clipFramesBuf");u(this,"instancesBuf");u(this,"lightsBuf");u(this,"cratersBuf");u(this,"particlesBuf");u(this,"tacticalMasksBuf");u(this,"statsZero",new Uint32Array(4));u(this,"statsPending",!1);u(this,"voxelBuf");u(this,"brickBuf");u(this,"heightBuf");u(this,"hdrTex");u(this,"bloomATex");u(this,"bloomBTex");u(this,"outTex");u(this,"fxBindGroup");u(this,"stampBindGroup");u(this,"particlesHarvestBindGroup");u(this,"particlesStepBindGroup");u(this,"renderBindGroup");u(this,"bloomHBindGroup");u(this,"bloomVBindGroup");u(this,"postBindGroup");u(this,"blitBindGroup");u(this,"texW",0);u(this,"texH",0);u(this,"halfW",0);u(this,"halfH",0);u(this,"tierIdx",0);u(this,"fxPresetIdx",0);u(this,"todIdx",0);u(this,"weatherIdx",0);u(this,"mapIdx",0);u(this,"tacticalOn",!1);u(this,"uniformF32",new Float32Array(32));u(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));u(this,"stampUniformU32",new Uint32Array(8));u(this,"particleHarvestF32",new Float32Array(20));u(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));u(this,"particleStepF32",new Float32Array(20));u(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));u(this,"bloomDimsF32",new Float32Array(4));u(this,"postUniformF32",new Float32Array(4));u(this,"instancesBufCpu",new Int32Array(384*8));u(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));u(this,"lightsBufCpu",new Float32Array(128));u(this,"cratersBufCpu",new Float32Array(128));u(this,"tacticalMasksCpu",new Uint32Array(320));u(this,"elemIdx",0);u(this,"hoverPreviewDmg",0);u(this,"craters",[]);u(this,"craterRing",0);u(this,"cursorX",256);u(this,"cursorZ",256);u(this,"cursorActive",!1);u(this,"pendingBurstX",256);u(this,"pendingBurstZ",256);u(this,"pendingBurstRad",24);u(this,"pendingBurstPhase",-1);u(this,"burstRingIdx",0);u(this,"tacUnits",[]);u(this,"selectedUnitIdx",2);u(this,"movePath",[]);u(this,"pathStep",0);u(this,"lastStampedVox",0);u(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=s,this.context=o,this.canvasFormat=c,this.adapterName=l,this.maxStorageMiB=r,this.pack=y,this.bloodSim=v,this.hasRealAssets=y!==null,this.hasBloodWasm=v!==null,this.availableTiers=ha.filter(P=>P.vramMiB<=r),this.availableTiers.length===0&&(this.availableTiers=[ha[0]]),this.fxPipe=d,this.stampPipe=m,this.particlesPipe=p,this.renderPipe=f,this.bloomHPipe=_,this.bloomVPipe=B,this.postPipe=z,this.blitPipe=w,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=s.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=s.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const F=(P,$)=>{const E=P&&P.byteLength>0?P.byteLength:$,M=s.createBuffer({size:E,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return P&&P.byteLength>0&&s.queue.writeBuffer(M,0,P.buffer,P.byteOffset,P.byteLength),M};this.paletteBuf=F(y?y.paletteBytes:null,4096),this.staticVoxBuf=F(y?y.staticVoxelBytes:null,64),this.rigVoxBuf=F(y?y.rigVoxelBytes:null,64),this.clipFramesBuf=F(y?y.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=s.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=s.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[s,o,c]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),uo("./srpg_pack.bin.gz"),ki.tryLoad("./srpg_sim.wasm",0)]);if(!s)return null;const l=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),r=Math.min(s.limits.maxBufferSize,256*1024*1024),d=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:l,maxBufferSize:r}}),m=t.getContext("webgpu");if(!m)return null;const p=navigator.gpu.getPreferredCanvasFormat();m.configure({device:d,format:p,alphaMode:"opaque"});const f=s.info,_=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",B=Math.floor(d.limits.maxStorageBufferBindingSize/(1024*1024)),z=D=>d.createComputePipeline({layout:"auto",compute:{module:d.createShaderModule({code:D}),entryPoint:"main"}}),w=z(ho),y=z(fo),v=z(po),F=z(mo),P=z(xo),$=z(_o),E=z(go),M=d.createShaderModule({code:wo}),i=d.createRenderPipeline({layout:"auto",vertex:{module:M,entryPoint:"vs"},fragment:{module:M,entryPoint:"fs",targets:[{format:p}]},primitive:{topology:"triangle-list"}});return new Ci(t,d,m,p,_,B,w,y,v,F,P,$,E,i,o,c)}catch(s){return console.warn("[webgpu] Init failed, falling back to WebGL2:",s),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],s=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[o,c]of t)this.tacUnits.push({team:0,tileX:o,tileZ:c,posX:o*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[o,c]of s)this.tacUnits.push({team:1,tileX:o,tileZ:c,posX:o*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,s){if(t<1||s<1||t>=31||s>=31)return 99;const o=this.tier.wx/512,c=(t*16+8)*o,l=(s*16+8)*o;for(const r of this.craters){const d=c-r.cx,m=l-r.cz,p=d*d+m*m;if(p<(r.radius*.58)**2)return 99;if(p<(r.radius*1.08)**2)return 2}if(this.mapIdx===0){const r=t*16+8-256,d=s*16+8-256,m=r*r+d*d,p=Math.abs(r)<18||Math.abs(d)<18;if(m>14884&&m<21904&&!p||Math.abs(r)<24&&Math.abs(d)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu))}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const s=new Int32Array(1024).fill(999);s[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const o=[[1,0],[-1,0],[0,1],[0,-1]];for(let c=0;c<12;c++){let l=!1;for(let r=1;r<31;r++)for(let d=1;d<31;d++){const m=s[r*32+d];if(!(m>=t.moveRange))for(const[p,f]of o){const _=d+p,B=r+f,z=this.tileMoveCost(_,B);if(z>=99)continue;const w=m+z;w<=t.moveRange&&w<s[B*32+_]&&(s[B*32+_]=w,this.tacticalMasksCpu[B]|=1<<_>>>0,l=!0)}}if(!l)break}for(let c=this.pathStep;c<this.movePath.length;c++){const l=this.movePath[c];this.tacticalMasksCpu[32+l.z]|=1<<l.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,s){const o=this.tier.wx/512,c=Math.max(1,Math.min(30,Math.floor(t/o/16))),l=Math.max(1,Math.min(30,Math.floor(s/o/16)));if(this.bloodSim){const w=this.bloodSim.commandMove(c,l);return this.syncFromBloodWasm(),w}for(let w=0;w<this.tacUnits.length;w++){const y=this.tacUnits[w];if(y.team===0&&y.hp>0&&Math.abs(y.tileX-c)<=1&&Math.abs(y.tileZ-l)<=1)return this.selectedUnitIdx=w,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const r=this.tacUnits[this.selectedUnitIdx];if(!r||this.tileMoveCost(c,l)>=99)return!1;const d=new Int32Array(1024).fill(999),m=new Int32Array(1024).fill(-1),p=r.tileZ*32+r.tileX,f=l*32+c;d[p]=0;const _=[[1,0],[-1,0],[0,1],[0,-1]];for(let w=0;w<20;w++){let y=!1;for(let v=1;v<31;v++)for(let F=1;F<31;F++){const P=v*32+F,$=d[P];if(!($>=r.moveRange))for(const[E,M]of _){const i=F+E,D=v+M,k=this.tileMoveCost(i,D);if(k>=99)continue;const S=$+k,W=D*32+i;S<=r.moveRange&&S<d[W]&&(d[W]=S,m[W]=P,y=!0)}}if(!y)break}if(d[f]>r.moveRange)return!1;const B=[];let z=f;for(let w=0;z!==p&&z>=0&&w<64;w++)B.push({x:z%32,z:Math.floor(z/32)}),z=m[z];return this.movePath=B.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const o of this.tacUnits)o.actionTimer>0&&(o.actionTimer-=t,o.actionTimer<=0&&(o.actionTimer=0,o.clipId=0));const s=this.tacUnits[this.selectedUnitIdx];if(s&&this.pathStep<this.movePath.length){const o=this.movePath[this.pathStep],c=o.x*16+8,l=o.z*16+8,r=c-s.posX,d=l-s.posZ,m=Math.hypot(r,d),p=76*t;s.clipId=1,Math.abs(r)>Math.abs(d)?s.rot4=r>0?1:3:s.rot4=d>0?0:2,m<=p?(s.posX=c,s.posZ=l,s.tileX=o.x,s.tileZ=o.z,this.pathStep++,this.pathStep>=this.movePath.length&&(s.clipId=0,this.recomputeTacticalMasks())):(s.posX+=r/m*p,s.posZ+=d/m*p)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return bi[this.fxPresetIdx]}get todLabel(){return We[this.todIdx]}get weatherLabel(){return De[this.weatherIdx]}get mapLabel(){return He[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get elementPreset(){return wi[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}cycleElement(){return this.elemIdx=(this.elemIdx+1)%wi.length,this.elementPreset}setElementCode(t){const s=wi.findIndex(o=>o.code===t);s>=0&&(this.elemIdx=s)}nextTurn(){if(!this.bloodSim)return 1;const t=this.bloodSim.nextTurn();return this.syncFromBloodWasm(),t}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%bi.length,this.fxPreset}setFxPreset(t){const s=bi.findIndex(o=>o.id===t);s>=0&&(this.fxPresetIdx=s)}cycleTod(){return this.todIdx=(this.todIdx+1)%We.length,this.todLabel}setTod(t){this.todIdx=(t%We.length+We.length)%We.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%De.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%De.length+De.length)%De.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%He.length,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%He.length+He.length)%He.length,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const s=this.availableTiers.findIndex(o=>o.id===t);return s<0?!1:(this.setTier(s),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const s=this.tier,o=s.wx>>>3,c=s.wy>>>3,l=s.wz>>>3,r=o*c*l,d=r*512,m=r*4,p=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:d,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:r,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((d+m+p+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,s,o,c=34){const l=Math.cos(t.pitch),r=Math.sin(t.pitch),d=Math.cos(t.yaw),m=Math.sin(t.yaw),p=l*d,f=-r,_=l*m,B=-m,z=d,w=-z*f,y=z*p-B*_,v=B*f,F=this.texW/Math.max(1,this.texH),P=t.orthoH*.5,$=this.tier.wx*1.05,E=t.camX-p*$+B*(s*P*F)+w*(o*P),M=t.camY-f*$+y*(o*P),i=t.camZ-_*$+z*(s*P*F)+v*(o*P),D=f<-.01?(c-M)/f:$;return[Math.max(8,Math.min(this.tier.wx-8,E+p*D)),Math.max(8,Math.min(this.tier.wz-8,i+_*D))]}setCursor(t,s,o){if(this.cursorX=t,this.cursorZ=s,this.cursorActive=o,o&&this.bloodSim){const c=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/c,s/c,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,s,o,c,l){const r={cx:t,cz:s,radius:o,bornTimeS:c};this.craters.length<32?this.craters.push(r):this.craters[this.craterRing%32]=r,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=s,this.pendingBurstRad=o,this.pendingBurstPhase=0;const d=this.tier.wx/512;if(this.bloodSim){const m=l!==void 0?l:this.elementPreset.code;this.bloodSim.castBlast(t/d,s/d,o/d,m),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*d-t,m.posZ*d-s)<=o*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,s){const o=Math.min(window.devicePixelRatio||1,1.5),c=Math.max(64,Math.floor(t*o)),l=Math.max(64,Math.floor(s*o));if(c===this.texW&&l===this.texH)return;this.texW=c,this.texH=l,this.halfW=Math.max(32,c>>>1),this.halfH=Math.max(32,l>>>1),this.canvas.width=c,this.canvas.height=l,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const r=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[c,l,1],format:"rgba16float",usage:r}),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:r}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:r}),this.outTex=this.device.createTexture({size:[c,l,1],format:"rgba8unorm",usage:r}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),s=this.bloomATex.createView(),o=this.bloomBTex.createView(),c=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:this.uniformBuf}}]}),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:o},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:o},{binding:2,resource:c},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:c},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,s=Math.min(32,this.craters.length);for(let o=0;o<s;o++){const c=this.craters[o];t[o*4+0]=c.cx,t[o*4+1]=c.cz,t[o*4+2]=c.radius,t[o*4+3]=c.bornTimeS}s>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,s*16)}buildAndUploadInstances(t){const s=this.pack;if(!s)return{count:0,maxVox:0};const o=this.tier,c=o.wx>>>1,l=o.wz>>>1,r=o.wx/512,d=o.wy>=256?1:2,m=o.id==="268m"?188:o.id==="1024"?148:o.id==="768"?116:84,p=this.instancesBufCpu,f=this.instancesBufU32;let _=0,B=s.rigVoxelCount,z=0;const w=(k,S,W,T,Q,et,X,U)=>{if(_>=384)return;const L=_*8;p[L+0]=k|0,p[L+1]=S|0,p[L+2]=W|0,f[L+3]=T>>>0,f[L+4]=Q>>>0,f[L+5]=et>>>0,f[L+6]=X>>>0,f[L+7]=U>>>0,X>B&&(B=X),z+=X,_++},y=(k,S,W,T,Q)=>{if(k>=s.assets.length)return;const et=s.assets[k],X=Q>1?128|Q:1;w(Math.round(S*r),0,Math.round(W*r),Xt(T,X,et.originX,et.originZ),2,et.voxelOffset,et.voxelCount,0)},v=s.assets[0];w(c,0,l,Xt(2,d,v.originX,v.originZ),0,v.voxelOffset,v.voxelCount,0);const F=s.assets[1],P=Math.round(Math.sin(t*2.5)*4+5),$=Math.round(36*r);w(c-$,P,l-$,Xt(0,d,F.originX,F.originZ),0,F.voxelOffset,F.voxelCount,0),w(c+$,P,l-$,Xt(3,d,F.originX,F.originZ),0,F.voxelOffset,F.voxelCount,0);const E=s.assets[2],M=Math.round(40*r);if(w(c-Math.round(28*r),0,l+M,Xt(2,d,E.originX,E.originZ),0,E.voxelOffset,E.voxelCount,0),w(c+Math.round(28*r),0,l+M,Xt(2,d,E.originX,E.originZ),0,E.voxelOffset,E.voxelCount,0),s.assets.length>=14&&(y(6,256,360,0,3),y(6,256,152,2,3),y(7,152,256,1,3),y(7,360,256,3,3),y(5,188,362,0,2),y(5,324,362,0,2),y(5,188,150,2,2),y(5,324,150,2,2),y(11,206,306,0,3),y(11,306,306,0,3),y(11,206,206,0,3),y(11,306,206,0,3),y(12,178,322,0,2),y(12,334,322,0,2),y(12,178,190,0,2),y(12,334,190,0,2),y(9,112,384,0,2),y(9,400,384,1,2),y(9,112,128,2,2),y(9,400,128,3,2),y(13,148,330,0,2),y(13,364,330,0,2)),this.bloodSim){const k=this.bloodSim.readUnits();for(let S=0;S<k.length;S++){const W=k[S];if(!W.alive)continue;const T=s.clips[W.clipId%s.clips.length],Q=Math.floor(t*(T.fps||8)+S*.5)%Math.max(1,T.frameCount);w(Math.round(W.posX*r),0,Math.round(W.posZ*r),Xt(W.rot4,2,0,0),1,0,s.rigVoxelCount,vi(W.team,W.clipId,Q))}}else for(let k=0;k<this.tacUnits.length;k++){const S=this.tacUnits[k];if(S.hp<=0)continue;const W=s.clips[S.clipId%s.clips.length],T=Math.floor(t*(W.fps||8)+k*.5)%Math.max(1,W.frameCount),Q=k===this.selectedUnitIdx?2:S.team;w(Math.round(S.posX*r),0,Math.round(S.posZ*r),Xt(S.rot4,2,0,0),1,0,s.rigVoxelCount,vi(Q,S.clipId,T))}const i=Math.min(40,Math.floor(m/3)),D=m-i;for(let k=0;k<m;k++){const S=k<i,Q=(S?k:k-i)/(S?i:D)*Math.PI*2,et=S?(76+k%2*14)*r:(190+k%3*18)*r,X=Math.round(c+Math.cos(Q)*et),U=Math.round(l+Math.sin(Q)*et),L=k%7===0?2:k%2===0?0:1,q=S?2+k%2:k%2,N=s.clips[q%s.clips.length],_t=Math.floor(t*(N.fps||8)+k*.7)%Math.max(1,N.frameCount);w(X,0,U,Xt(k%4,2,0,0),1,0,s.rigVoxelCount,vi(L,q,_t))}return this.lastStampedVox=z,this.lastStats.stampedVoxels=z,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,_*32),this.stampUniformU32[0]=_,this.stampUniformU32[1]=B,this.stampUniformU32[2]=o.wx,this.stampUniformU32[3]=o.wy,this.stampUniformU32[4]=o.wx>>>3,this.stampUniformU32[5]=o.wy>>>3,this.stampUniformU32[6]=o.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:_,maxVox:B}}buildAndUploadLights(t){const s=this.tier,o=s.wx*.5,c=s.wz*.5,l=s.wx/512,r=this.lightsBufCpu;let d=0;const m=(f,_,B,z,w,y,v,F)=>{const P=d*8;r[P+0]=f,r[P+1]=_,r[P+2]=B,r[P+3]=z,r[P+4]=w,r[P+5]=y,r[P+6]=v,r[P+7]=F,d++};m(o,130,c,145*l,1,.78,.25,1.55),m(o-36*l,95,c-36*l,95*l,.15,.92,1,1.35),m(o+36*l,95,c-36*l,95*l,.15,.92,1,1.35);const p=1.35+Math.sin(t*9)*.18;m(178*l,58,322*l,95*l,1,.44,.1,p),m(334*l,58,322*l,95*l,1,.44,.1,p),m(178*l,58,190*l,95*l,1,.44,.1,p),m(334*l,58,190*l,95*l,1,.44,.1,p);for(let f=0;f<9;f++){const _=t*(.65+f%3*.22)+f*.69813,B=(78+f%3*48)*l,z=o+Math.cos(_)*B,w=c+Math.sin(_)*B,y=64+Math.sin(t*2.5+f)*20,v=f%3===0?[.18,.92,1]:f%3===1?[.95,.25,1]:[1,.68,.15];m(z,y,w,85*l,v[0],v[1],v[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(t,s,o,c,l,r,d,m){const p=this.tier,f=this.uniformF32,_=this.uniformU32,B=m!==void 0?m:this.fxPreset.mode;f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=s,f[9]=r,f[10]=d,f[11]=B,f[12]=c,f[13]=.65,f[14]=l,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=this.tacticalOn?3:0,_[24]=p.wx,_[25]=p.wy,_[26]=p.wz,_[27]=p.wx>>>3,_[28]=p.wx>>>3,_[29]=p.wy>>>3,_[30]=p.wz>>>3,_[31]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,128);const z=(w,y,v,F)=>{w[0]=s,w[1]=o,w[2]=this.weatherIdx,w[3]=B,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=this.craters.length,w[8]=F,w[9]=this.burstRingIdx%20,w[10]=3072,w[11]=0,y[12]=p.wx,y[13]=p.wy,y[14]=p.wz,y[15]=p.wx>>>3,y[16]=p.wx>>>3,y[17]=p.wy>>>3,y[18]=p.wz>>>3,y[19]=0,this.device.queue.writeBuffer(v,0,w.buffer,0,80)};this.pendingBurstPhase>=0&&z(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),z(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.38,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(t,s,o,c,l,r,d,m,p){const f=this.tier;this.stepTacticalUnits(o);const _=this.pendingBurstPhase;this.writeUniforms(t,s,o,c,l,r,d),_===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,this.buildAndUploadLights(s),this.buildAndUploadCraters();const{count:B,maxVox:z}=this.buildAndUploadInstances(s),w=this.device.createCommandEncoder(),y=p&&m&&!this.statsPending;if(m){if(_>=0){const v=w.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesHarvestBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}y&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const v=w.beginComputePass();v.setPipeline(this.fxPipe),v.setBindGroup(0,this.fxBindGroup),v.dispatchWorkgroups(f.wx>>>3,1,f.wz>>>3),v.end()}if(B>0&&z>0){const v=w.beginComputePass();v.setPipeline(this.stampPipe),v.setBindGroup(0,this.stampBindGroup),v.dispatchWorkgroups(z+127>>>7,B,1),v.end()}{const v=w.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesStepBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}y&&w.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const v=w.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderBindGroup),v.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),v.end()}{const v=w.beginComputePass();v.setPipeline(this.bloomHPipe),v.setBindGroup(0,this.bloomHBindGroup),v.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),v.end();const F=w.beginComputePass();F.setPipeline(this.bloomVPipe),F.setBindGroup(0,this.bloomVBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const P=w.beginComputePass();P.setPipeline(this.postPipe),P.setBindGroup(0,this.postBindGroup),P.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),P.end()}{const v=this.context.getCurrentTexture().createView(),F=w.beginRenderPass({colorAttachments:[{view:v,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});F.setPipeline(this.blitPipe),F.setBindGroup(0,this.blitBindGroup),F.draw(3),F.end()}this.device.queue.submit([w.finish()]),y&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const v=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=v[0],this.lastStats.fxVoxels=v[1],this.lastStats.activeBricks=v[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const s=this.tierIdx,o=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Real Bosses & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const r=this.tier,d={camX:r.wx*.5,camY:r.wy>=256?85:50,camZ:r.wz*.5,orthoH:r.wx*.48,yaw:.7854,pitch:.48};this.addCrater(r.wx*.36,r.wz*.62,24,.9),this.addCrater(r.wx*.66,r.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:m,maxVox:p}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(d,1.4,.016,r.wx*.5,r.wz*.5,r.wx*.25,1,1);{const E=this.device.createCommandEncoder(),M=E.beginComputePass();if(M.setPipeline(this.fxPipe),M.setBindGroup(0,this.fxBindGroup),M.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),M.end(),m>0){const D=E.beginComputePass();D.setPipeline(this.stampPipe),D.setBindGroup(0,this.stampBindGroup),D.dispatchWorkgroups(p+127>>>7,m,1),D.end()}const i=E.beginComputePass();if(i.setPipeline(this.particlesPipe),i.setBindGroup(0,this.particlesStepBindGroup),i.dispatchWorkgroups(512,1,1),i.end(),E.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([E.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const D=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=D[0],this.lastStats.fxVoxels=D[1],this.lastStats.activeBricks=D[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(E,M)=>{for(let D=0;D<3;D++){this.writeUniforms(d,1+D*.016,.016,r.wx*.5,r.wz*.5,60+D*12,1,1);const k=this.device.createCommandEncoder();if(E&1){const S=k.beginComputePass();S.setPipeline(this.fxPipe),S.setBindGroup(0,this.fxBindGroup),S.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),S.end()}if(E&2&&m>0){const S=k.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(p+127>>>7,m,1),S.end()}if(E&4){const S=k.beginComputePass();S.setPipeline(this.particlesPipe),S.setBindGroup(0,this.particlesStepBindGroup),S.dispatchWorkgroups(512,1,1),S.end()}if(E&8){const S=k.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderBindGroup),S.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),S.end()}if(E&16){const S=k.beginComputePass();S.setPipeline(this.bloomHPipe),S.setBindGroup(0,this.bloomHBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const W=k.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const T=k.beginComputePass();T.setPipeline(this.postPipe),T.setBindGroup(0,this.postBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}this.device.queue.submit([k.finish()]),await this.device.queue.onSubmittedWorkDone()}const i=[];for(let D=0;D<M;D++){const k=D%30/30;this.writeUniforms({...d,yaw:.7854+k*.4},1+D*.016,.016,r.wx*.5,r.wz*.5,25+k*r.wx*.42,1,1);const S=performance.now(),W=this.device.createCommandEncoder();if(E&1){const T=W.beginComputePass();T.setPipeline(this.fxPipe),T.setBindGroup(0,this.fxBindGroup),T.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),T.end()}if(E&2&&m>0){const T=W.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(p+127>>>7,m,1),T.end()}if(E&4){const T=W.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(E&8){const T=W.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}if(E&16){const T=W.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const Q=W.beginComputePass();Q.setPipeline(this.bloomVPipe),Q.setBindGroup(0,this.bloomVBindGroup),Q.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),Q.end();const et=W.beginComputePass();et.setPipeline(this.postPipe),et.setBindGroup(0,this.postBindGroup),et.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),et.end()}this.device.queue.submit([W.finish()]),await this.device.queue.onSubmittedWorkDone(),i.push(performance.now()-S)}return i.sort((D,k)=>D-k),i[Math.floor(i.length/2)]},_=await f(1,14),B=await f(2,14),z=await f(4,14),w=await f(8,14),y=await f(16,14),v=await f(31,18),F=(this.lastStats.solidVoxels/1e6).toFixed(1),P=(this.lastStats.stampedVoxels/1e6).toFixed(2),$=`${r.wx}×${r.wy}×${r.wz} (${F}M+${P}M, ${r.vramMiB}MiB): FX=${_.toFixed(2)} St=${B.toFixed(2)} Pt65k=${z.toFixed(2)} Rn=${w.toFixed(2)} Bl=${y.toFixed(2)} Full=${v.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,v))} fps)`;c.push($),console.log("[webgpu-bench]",$),t(c.join(`
`))}return this.setTier(s),this.fxPresetIdx=o,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const fa=new R(.3,.8,.55).normalize(),bo=new R(.8,.45,-.25).normalize();function vo(G,t){let s=(G-t)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function yo(){const G=document.getElementById("loading"),t=document.getElementById("hud"),s=document.getElementById("drawer"),o=document.getElementById("camera-dock"),c=document.getElementById("stats"),l=document.getElementById("pill-fps"),r=document.getElementById("pill-scene"),d=document.getElementById("pill-mode"),m=document.getElementById("inspect-banner"),p=document.getElementById("inspect-frame"),f=document.getElementById("compass"),_=document.getElementById("compass-needle"),B=document.getElementById("compass-pitch"),z=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),w=["N","E","S","W"],y=document.getElementById("gpu-canvas"),v=new URLSearchParams(window.location.search),F=v.get("scene"),P=v.get("mode"),$=v.get("tier"),E=v.get("fx"),M=F!=="mega";G.textContent=M?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const i=M?null:await Ci.tryCreate(y);i&&($&&i.setTierById($),E&&i.setFxPreset(E));const D=performance.now(),k=await ao(M?"./courtyard_3d.bin":"./hero_3d.bin"),S=M?null:await ro("./hero_2d.bin"),W=performance.now()-D;G.textContent="Baking static shadows and 8-light atlas…";const T=new ja({antialias:!1,powerPreference:"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),T.setSize(window.innerWidth,window.innerHeight),T.outputColorSpace=Qa,T.autoClear=!1,document.body.appendChild(T.domElement);const Q=T.getContext(),et=Q.getExtension("WEBGL_debug_renderer_info"),X=String(et?Q.getParameter(et.UNMASKED_RENDERER_WEBGL):Q.getParameter(Q.RENDERER)),U=k.meta,L=new R(...U.scene_min),q=new R(...U.scene_max),N=new R().addVectors(L,q).multiplyScalar(.5),_t=Math.max(40,Math.floor((q.x-L.x)/40)*40),yt=Math.max(40,Math.floor((q.z-L.z)/40)*40),Ve=M?1:4,$e=[];for(let e=0;e<Ve;e++)for(let a=0;a<Ve;a++)$e.push([a,e,a*_t,e*yt]);const zs=$e.map(([,,e,a])=>[e,a]);let K=M?1:2;const Ms=(e=K)=>M?q.clone():new R(q.x+_t*(e-1),q.y,q.z+yt*(e-1)),Bs=(e=K)=>new R().addVectors(L,Ms(e)).multiplyScalar(.5),Lt=L.clone(),Pi=Ms(2);Bs(2);const Si=M?U.lights.map(e=>({...e,pos:[...e.pos]})):U.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const x=zs[a%4];return{...e,pos:[e.pos[0]+x[0],e.pos[1],e.pos[2]+x[1]],radius:e.radius*1.15}}),ut=new no(Lt,Pi,fa),Ti=Array.from({length:8},()=>new ca(0,0,0,1)),Fi=Array.from({length:8},()=>new ca(0,0,0,0)),qe={uAmbient:{value:M?.22:.2},uFillDir:{value:bo},uFillColor:{value:new R(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:fa},uKeyColor:{value:new R(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:M?.85:1.1},uKeyViewMat:{value:ut.keyViewMat},uKeyOrthoSize:{value:ut.keyOrthoSize},uKeyStaticTex:{value:ut.keyStaticRT.texture},uKeyDynTex:{value:ut.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ti},uLightColor:{value:Fi},uPlBias:{value:1.15},uPlStaticAtlas:{value:ut.plStaticAtlasRT.texture},uPlDynAtlas:{value:ut.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Ri(){return K>1?Si:U.lights}function Ii(e){const a=Ri();for(let x=0;x<Math.min(8,a.length);x++){const b=a[x],g=.86+.1*Math.sin(e*9+x*1.7)+.06*Math.sin(e*23+x);Ti[x].set(b.pos[0],b.pos[1],b.pos[2],b.radius),Fi[x].set(b.color[0],b.color[1],b.color[2],b.intensity*g)}}Ii(0);const de=new ue,Wt=new ue,ks=new ue,Ne=new ue,Cs=new ue,Ps=e=>new oe({glslVersion:re,vertexShader:Ja,fragmentShader:ba,uniforms:{...qe,uStride:{value:e}},side:Mi}),Me=Ps(1),Ss=Ps(2),Ts=Ps(4),Xe=new ae,Be=new ae,ke=new ae;Be.visible=!1,ke.visible=!1,de.add(Xe),de.add(Be),de.add(ke);const Ui=[];for(let e=0;e<$e.length;e++){const[a,x,b,g]=$e[e],n=new ae,h=new ae,C=new ae;n.position.set(b,0,g),h.position.set(b,0,g),C.position.set(b,0,g),n.matrixAutoUpdate=!1,n.updateMatrix(),h.matrixAutoUpdate=!1,h.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),Xe.add(n),Be.add(h),ke.add(C),Ui.push({gx:a,gz:x,q1:n,q2:h,q4:C});for(const A of k.static1x){const I=new lt(A.geometry,Me);if(I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),n.add(I),a<2&&x<2){const O=new lt(A.geometry,ut.orthoMat1x);O.position.set(A.origin[0]+b,A.origin[1],A.origin[2]+g),O.matrixAutoUpdate=!1,O.updateMatrix(),ks.add(O)}}for(const A of k.static2x){const I=new lt(A.geometry,Ss);I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),h.add(I)}for(const A of k.static4x){const I=new lt(A.geometry,Ts);I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),C.add(I)}}ut.bakeStatic(T,ks,Si,1),ks.clear();const he=new R(...U.lights[0].pos),Ai=U.lights[0].radius+40,Ye=[];for(const e of U.spots_100)Ye.push([e[0],e[1],e[2]]);if(!M)for(let e=0;e<900;e++){const a=U.spots_100[e%U.spots_100.length],x=e<100?1+e%3:e%zs.length,[b,g]=zs[x],n=e>=100?(e*37%19-9)*2:0,h=e>=100?(e*53%19-9)*2:0;Ye.push([a[0]+b+n,a[1],a[2]+g+h])}const Rt=[];for(let e=0;e<Ye.length;e++){const a=Ye[e],x=e%k.knights1x.length,b=new R(a[0],a[1],a[2]),g=b.distanceTo(he)<=Ai,n=new lt(k.knights1x[x][0],Me);n.position.copy(b),n.matrixAutoUpdate=!1,n.updateMatrix(),Wt.add(n);const h=new lt(k.knights1x[x][0],ut.orthoMat1x);h.position.copy(b),h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new lt(k.knights1x[x][0],ut.pointMat1x);C.position.copy(b),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=g,Cs.add(C),Rt.push({main:n,key:h,pl:C,arch:x,phase:e*.137,nearFire:g,spot:a})}const fe=[];if(U.sculpted_chars&&k.sculpted.length>0){const e=[];for(let a=0;a<U.sculpted_chars.length;a++){const x=U.sculpted_chars[a];e.push({archIdx:a,pos:x.pos,hover:x.id==="spectral_steed",label:x.label})}if(U.extra_sculpted)for(const a of U.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const x=k.sculpted[a.archIdx];if(!x)continue;const b=new R(...a.pos),g=b.distanceTo(he)<=Ai+40,n=new lt(x.g1x,Me);n.position.copy(b),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),Wt.add(n);const h=new lt(x.g1x,ut.orthoMat1x);h.position.copy(b),h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),Ne.add(h);const C=new lt(x.g1x,ut.pointMat1x);C.position.copy(b),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=g,Cs.add(C),fe.push({main:n,key:h,pl:C,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const Yt=new R;for(const e of U.hero_spots)Yt.x+=e[0],Yt.y+=e[1]+.55*U.kh,Yt.z+=e[2];Yt.divideScalar(U.hero_spots.length);const pe=co(Yt,he,qe);Wt.add(pe.group),Ne.add(pe.shadowGroup);const Fs=za();function Rs(e,a,x,b,g,n,h,C,A,I,O){const Z=new Bi;Z.setAttribute("position",new xt(Fs.position,3)),Z.setAttribute("aFaceId",new xt(Fs.faceId,1)),Z.setIndex(new xt(Fs.index,1));const st=new Float32Array(e*4),j=new Float32Array(e*4);let ot=O;const tt=()=>(ot=ot*1664525+1013904223>>>0,ot/4294967296);for(let J=0;J<e;J++)st[J*4]=tt()*x.x,st[J*4+1]=tt()*x.y,st[J*4+2]=tt()*x.z,st[J*4+3]=tt(),j[J*4]=C[0],j[J*4+1]=C[1],j[J*4+2]=C[2],j[J*4+3]=A+tt()*(I-A);Z.setAttribute("aSeed",new ze(st,4)),Z.setAttribute("aColor",new ze(j,4)),Z.instanceCount=e;const Mt=new R(g,n,h),ct=new oe({glslVersion:re,vertexShader:eo,fragmentShader:to,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:x},uVelocity:{value:b},uVoxSize:{value:Mt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Mi}),qt=new lt(Z,ct);return qt.frustumCulled=!1,{mesh:qt,mat:ct,geo:Z,baseSize:Mt}}const Is=_t*2+80,Us=yt*2+80,It=Rs(24e3,new R(Lt.x-20,Lt.y,Lt.z-20),new R(Is,440,Us),new R(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Ut=Rs(24e3,new R(Lt.x-20,Lt.y,Lt.z-20),new R(Is,440,Us),new R(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),At=Rs(1e4,new R(Lt.x-40,Pi.y+40,Lt.z-40),new R(Is,36,Us),new R(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Wt.add(It.mesh),Wt.add(Ut.mesh),Wt.add(At.mesh);const Bt=new lo,Ze=new ue,Ma=new Oe(-1,1,1,-1,-1,1),Gi={value:new Et(0,0)},Ei={value:.234},Li={value:new Et(window.innerWidth,window.innerHeight)},Wi=e=>new oe({glslVersion:re,vertexShader:io,fragmentShader:so,uniforms:{...qe,uInstOffset:{value:e},uPanPx:Gi,uScale:Ei,uViewport:Li},depthTest:!1,depthWrite:!1,side:vs}),Di=Wi(new R(0,0,0));let me=null,Dt=null;const Ce=[];if(S){me=new lt(S.heroStatic,Di),me.frustumCulled=!1,me.renderOrder=0,Ze.add(me),Dt=new lt(S.fullStatic,Di),Dt.frustumCulled=!1,Dt.visible=!1,Dt.renderOrder=0,Ze.add(Dt);for(let e=0;e<U.spots_100.length;e++){const a=U.spots_100[e],x=e%S.knights.length,b=Wi(new R(a[0],a[1],a[2])),g=new lt(S.knights[x][0],b);g.frustumCulled=!1;const n=a[0]+a[1]+a[2];g.renderOrder=10+n,Ze.add(g),Ce.push({mesh:g,mat:b,arch:x,phase:e*.137,spot:a,depth:n})}}let Ke=0,As=0;function Ba(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],x=a[Ke%a.length];Ke++;const b=new R(he.x+x[0],he.y-1,he.z+x[1]),g=11;let n=0;const h=(C,A)=>{for(const I of C){const O=I.origin[0],Z=I.origin[1],st=I.origin[2],j=16*A;if(b.x+g<O||b.x-g>O+j||b.y+g<Z||b.y-g>Z+j||b.z+g<st||b.z-g>st+j)continue;const ot=I.geometry.getAttribute("aPos"),tt=I.geometry.getAttribute("aColor"),Mt=ot.array,ct=tt.array;let qt=!1;for(let J=0;J<ot.count;J++){const bt=O+Mt[J*3]*A,Ct=Z+Mt[J*3+1]*A,pi=st+Mt[J*3+2]*A,mi=bt-b.x,xi=Ct-b.y,Pt=pi-b.z,Ge=Math.hypot(mi,xi*.7,Pt);if(Ge<g){const Ee=Math.round((1-Ge/g)*6.5/A);Mt[J*3+1]=Math.max(0,Mt[J*3+1]-Ee);const ms=Math.max(0,1-Ge/(g*.55));ct[J*3]=Math.min(255,Math.round(ct[J*3]*.25+ms*185)),ct[J*3+1]=Math.min(255,Math.round(ct[J*3+1]*.22+ms*65)),ct[J*3+2]=Math.round(ct[J*3+2]*.2),qt=!0}}qt&&(ot.needsUpdate=!0,tt.needsUpdate=!0,n++)}};h(k.static1x,1),h(k.static2x,2),h(k.static4x,4),As=performance.now()-e,pe.triggerExplosion(new R(b.x,b.y+5,b.z)),Bt.invalidateCache(),console.log(`[crater] Carved ${n} chunks in ${As.toFixed(2)} ms`)}const Gs=M?125:U.kh*Math.sqrt(2/3)/.3,Es=M?285:520,Hi=()=>M?430:520*Math.max(2,K),ka=()=>M?680:760*Math.max(2,K),Ca=M?950:2100,ft=new Oe(-100,100,100,-100,10,6400);let V=!M&&i&&P!=="tri2d"&&P!=="3d"&&P!=="2d"?"gpu":P==="3d"?"3d":P==="2d"&&S?"2d":"tri2d";const H={camX:i?i.tier.wx*.5:256,camY:i?i.tier.wy>=256?82:48:82,camZ:i?i.tier.wz*.5:256,orthoH:i?i.tier.wx*.48:245,yaw:.785398,pitch:.46};let ne=H.orthoH,je=H.camX,Qe=H.camZ,Ht=1.4,Pe=0,kt=!1;function Oi(){if(!i)return;const e=i.tier;H.camX=e.wx*.5,H.camY=e.wy>=256?82:48,H.camZ=e.wz*.5,H.orthoH=e.wx*.48,ne=H.orthoH,je=H.camX,Qe=H.camZ,Ht=1.1,kt=!0}let Ot=!0,Se=!1,Zt=!M,rt=M?Rt.length:100,Kt=8,zt="auto",pt=M?0:2,gt=M?"wide":"hero",Te=!0;const le=Math.atan(1/Math.SQRT2),Pa=.16,Sa=1.44;let nt=0,wt=0,vt=le,jt=!1,Vt=!1,Vi=0,Ls=0,Ws=le,Je=0,xe=1,$i=.34;const ts=M?Es:Gs,Fe=new R(N.x,L.y+60,N.z),es=M?Fe:Yt;let it=ts,St=ts;const ht=es.clone(),Tt=es.clone();let Qt=!1,$t=1,qi=.44,Ds=ts,ss=ts;const Ni=es.clone(),is=es.clone();let Jt=12,_e=8,te="",ge={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},ce=!1,at=0;const as=new ws(.24,.34,.56);function Ta(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),x=Math.min(410,640*a),b=x*.74,g=Math.min(820,1260*a),n=g*.78;return{b1Lo:b,b1Hi:x,b2Lo:n,b2Hi:g}}function we(){return zt==="1x"?1:zt==="2x"?2:zt==="4x"?4:at<.5?1:at<1.5?2:4}function Xi(e,a){Xe.visible=e===1,Be.visible=e===2,ke.visible=e===4;const x=e===4?Ts:e===2?Ss:Me,b=e===4?ut.orthoMat4x:e===2?ut.orthoMat2x:ut.orthoMat1x,g=K>1?rt:Math.min(rt,100);for(let n=0;n<g;n++){const h=Rt[n],C=e===4?k.knights4x[h.arch]:e===2?k.knights2x[h.arch]:k.knights1x[h.arch],A=Math.floor(((a/1.6+h.phase)%1+1)%1*C.length)%C.length,I=C[A];h.main.geometry=I,h.main.material=x,h.key.geometry=I,h.key.material=b,h.nearFire&&(h.pl.geometry=I);const O=e>1?Math.round(h.spot[0]/e)*e:h.spot[0],Z=e>1?Math.round(h.spot[1]/e)*e:h.spot[1],st=e>1?Math.round(h.spot[2]/e)*e:h.spot[2];(h.main.position.x!==O||h.main.position.y!==Z||h.main.position.z!==st)&&(h.main.position.set(O,Z,st),h.main.updateMatrix(),h.key.position.set(O,Z,st),h.key.updateMatrix(),h.pl.position.set(O,Z,st),h.pl.updateMatrix())}for(const n of fe){const h=k.sculpted[n.archIdx],C=e===4?h.g4x:e===2?h.g2x:h.g1x;n.main.geometry=C,n.main.material=x,n.key.geometry=C,n.key.material=b,n.pl.visible&&(n.pl.geometry=C);const A=n.hover?Math.round(Math.sin(a*2.2)*2)*e:0,I=e>1?Math.round(n.spot[0]/e)*e:n.spot[0],O=(e>1?Math.round(n.spot[1]/e)*e:n.spot[1])+A,Z=e>1?Math.round(n.spot[2]/e)*e:n.spot[2];(n.main.position.x!==I||n.main.position.y!==O||n.main.position.z!==Z)&&(n.main.position.set(I,O,Z),n.main.updateMatrix(),n.key.position.set(I,O,Z),n.key.updateMatrix(),n.pl.position.set(I,O,Z),n.pl.updateMatrix())}pe.update(a,0,e),Yi(e)}function Yi(e){const a=Math.max(1,it/160),x=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),b=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),g=Math.max(.25,Math.min(1,Math.pow(a,-.55))),n=e>=4?1:Ut.baseSize.y;It.mat.uniforms.uVoxSize.value.set(It.baseSize.x*e,It.baseSize.y*e,It.baseSize.z*e),Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*e,n*e,Ut.baseSize.z*e),At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*e,At.baseSize.y*e,At.baseSize.z*e),It.mat.uniforms.uAlphaScale.value=b,Ut.mat.uniforms.uAlphaScale.value=x,At.mat.uniforms.uAlphaScale.value=g;const h=(M?.35:1)*(e>=4?.55:e>=2?.78:1);It.geo.instanceCount=Math.round((pt===3?16e3:8e3)*h),Ut.geo.instanceCount=Math.round((pt===3?16e3:1e4)*h),At.geo.instanceCount=Math.round((pt===3?8e3:3500)*h)}function mt(){const e=V==="gpu"&&i!==null;y.style.display=e?"block":"none",T.domElement.style.display=e?"none":"block";const a=we();Xe.visible=a===1,Be.visible=a===2,ke.visible=a===4;for(const g of Ui){const n=g.gx<K&&g.gz<K;g.q1.visible=n,g.q2.visible=n,g.q4.visible=n}qe.uLightCount.value=Kt,pe.setVisible(Zt),Bt.quadMat.uniforms.uGridLine.value=Se?.55:0;const x=K>1?rt:Math.min(rt,Math.min(100,Rt.length));for(let g=0;g<Rt.length;g++){const n=g<x,h=Rt[g];h.main.visible=n,h.key.visible=n,h.pl.visible=n&&h.nearFire;const C=a>1?Math.round(h.spot[0]/a)*a:h.spot[0],A=a>1?Math.round(h.spot[1]/a)*a:h.spot[1],I=a>1?Math.round(h.spot[2]/a)*a:h.spot[2];(h.main.position.x!==C||h.main.position.y!==A||h.main.position.z!==I)&&(h.main.position.set(C,A,I),h.main.updateMatrix(),h.key.position.set(C,A,I),h.key.updateMatrix(),h.pl.position.set(C,A,I),h.pl.updateMatrix()),g<Ce.length&&(Ce[g].mesh.visible=g<Math.min(rt,100))}for(const g of fe){const n=a>1?Math.round(g.spot[0]/a)*a:g.spot[0],h=a>1?Math.round(g.spot[1]/a)*a:g.spot[1],C=a>1?Math.round(g.spot[2]/a)*a:g.spot[2];!g.hover&&(g.main.position.x!==n||g.main.position.y!==h||g.main.position.z!==C)&&(g.main.position.set(n,h,C),g.main.updateMatrix(),g.key.position.set(n,h,C),g.key.updateMatrix(),g.pl.position.set(n,h,C),g.pl.updateMatrix())}It.mesh.visible=pt===1||pt===3,Ut.mesh.visible=pt===2||pt===3,At.mesh.visible=pt>0;const b=M?.35:1;if(It.geo.instanceCount=Math.round((pt===3?16e3:8e3)*b),Ut.geo.instanceCount=Math.round((pt===3?16e3:1e4)*b),At.geo.instanceCount=Math.round((pt===3?8e3:3500)*b),me&&Dt){const g=it>230||gt!=="hero";me.visible=!g,Dt.visible=g}}function Fa(){const e=window.innerWidth,a=window.innerHeight,x=e/Math.max(1,a),b=it*.5,g=b*x;ft.left=-g,ft.right=g,ft.top=b,ft.bottom=-b,ft.updateProjectionMatrix();const n=Math.cos(vt),h=Math.sin(vt),C=Math.PI*.25-wt,A=new R(Math.cos(C)*n,h,Math.sin(C)*n);ft.position.copy(ht).addScaledVector(A,Ca),ft.up.set(0,1,0),ft.lookAt(ht),ft.updateMatrixWorld(!0),Li.value.set(e,a);const I=ht.x-ht.z,O=-ht.x+2*ht.y-ht.z;Gi.value.set(-I*17.320508,-O*10);const Z=a*Math.sqrt(2/3)/(it*20);Ei.value=Z}function Ra(e){const a=V==="2d"?1:we(),x=a===4?Ts:a===2?Ss:Me,b=a===4?ut.orthoMat4x:a===2?ut.orthoMat2x:ut.orthoMat1x,g=K>1?rt:Math.min(rt,Rt.length);for(let n=0;n<g;n++){const h=Rt[n],C=a===4?k.knights4x[h.arch]:a===2?k.knights2x[h.arch]:k.knights1x[h.arch],A=Math.floor(((e/1.6+h.phase)%1+1)%1*C.length)%C.length,I=C[A];if(h.main.geometry=I,h.main.material=x,h.key.geometry=I,h.key.material=b,h.nearFire&&(h.pl.geometry=I),S&&n<Ce.length){const O=Ce[n];O.mesh.geometry=S.knights[O.arch][A]}}for(const n of fe){const h=k.sculpted[n.archIdx],C=a===4?h.g4x:a===2?h.g2x:h.g1x;if(n.main.geometry=C,n.main.material=x,n.key.geometry=C,n.key.material=b,n.pl.visible&&(n.pl.geometry=C),n.hover){const A=Math.round(Math.sin(e*2.2)*2)*a,I=a>1?Math.round(n.spot[0]/a)*a:n.spot[0],O=(a>1?Math.round(n.spot[1]/a)*a:n.spot[1])+A,Z=a>1?Math.round(n.spot[2]/a)*a:n.spot[2];n.main.position.y!==O&&(n.main.position.set(I,O,Z),n.main.updateMatrix(),n.key.position.set(I,O,Z),n.key.updateMatrix(),n.pl.position.set(I,O,Z),n.pl.updateMatrix())}}}function Hs(e,a,x,b=!0){const g=V==="2d"?1:we();x||(Ra(e),Ii(e),pe.update(e,a,g),It.mat.uniforms.uTime.value=e,Ut.mat.uniforms.uTime.value=e,At.mat.uniforms.uTime.value=e),Yi(g),Fa(),x||ut.updateDynamic(T,Ne,Cs,Ri()[0],g);const n=window.innerWidth,h=window.innerHeight,C=n/Math.max(1,h);if(V==="tri2d"&&!x){const A=zt==="auto"&&at>.005&&at<.995,I=zt==="auto"&&at>1.005&&at<1.995;if(A||I){const O=A?1:2,Z=A?2:4,st=A?at:at-1;ge=Bt.renderBlended(T,ft,ht,it,C,nt,de,Wt,as,O,Z,st,j=>Xi(j,e),n,h),Xi(g,e)}else{const O=Bt.configureForCamera(ft,ht,it,C,nt,g)+`|L${Kt}|D${Ke}|W${K}`;ge=Bt.render(T,Q,de,Wt,as,O,Ot&&b,n,h)}}else V==="2d"&&!x?(T.setRenderTarget(null),T.setScissorTest(!1),T.setViewport(0,0,n,h),T.setClearColor(as,1),T.clear(!0,!0,!1),T.render(Ze,Ma)):(T.setRenderTarget(null),T.setScissorTest(!1),T.setViewport(0,0,n,h),T.setClearColor(as,1),T.clear(!0,!0,!1),T.render(de,ft),T.render(Wt,ft))}let Re=!1;async function Os(){if(Re)return;if(Re=!0,V==="gpu"&&i){c.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{te=await i.runCeilingBench(n=>{te=n,c.textContent=`Running WebGPU Compute Ceiling Bench…
${n}`})}finally{Re=!1}return}const e={renderMode:V,useTriCache:Ot,showProps:Zt,nKnights:rt,nLights:Kt,lodMode:zt,worldGrid:K,weatherIdx:pt,viewPreset:gt,camSize:it,yaw:wt,pitch:vt,angleIdx:nt,lodPos:at,tgt:ht.clone()},a=M?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],b=[M?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],g=new Uint8Array(4);for(const n of a){V=n.mode,Ot=n.cache,K=n.grid,Zt=!M,rt=n.knights,Kt=n.lights,zt=n.lod,at=n.lod==="4x"?2:n.lod==="2x"?1:0,pt=n.weather,gt=n.view,nt=0,wt=0,vt=le,it=n.view==="mega"?Hi():n.view==="wide"?Es:Gs,ht.copy(n.view==="mega"?K>1?Bs(K):Fe:n.view==="wide"?M?Fe:N:Yt),Bt.invalidateCache(),mt();for(let O=0;O<10;O++)Hs(Jt+O*.016,.016,!1),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,g),await new Promise(Z=>requestAnimationFrame(Z));const h=[];for(let O=0;O<30;O++){const Z=performance.now();Hs(Jt+O*.016,.016,!1),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,g),h.push(performance.now()-Z),await new Promise(st=>requestAnimationFrame(st))}h.sort((O,Z)=>O-Z);const C=h[Math.floor(h.length/2)],A=h[Math.floor(h.length*.95)],I=`${n.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${A.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;b.push(I),console.log("[web-bench]",I),te=b.join(`
`),c.textContent=`Running benchmark (${b.length-1}/${a.length})...
${te}`}V=e.renderMode,Ot=e.useTriCache,K=e.worldGrid,Zt=e.showProps,rt=e.nKnights,Kt=e.nLights,zt=e.lodMode,at=e.lodPos,pt=e.weatherIdx,gt=e.viewPreset,it=e.camSize,St=e.camSize,nt=e.angleIdx,wt=e.yaw,vt=e.pitch,ht.copy(e.tgt),Tt.copy(e.tgt),Bt.invalidateCache(),mt(),Y(),Re=!1}const os=document.getElementById("btn-mode"),Vs=document.getElementById("btn-gpu-tier-top"),$s=document.getElementById("btn-gpu-fx-top"),qs=document.getElementById("btn-gpu-tod-top"),rs=document.getElementById("btn-gpu-tactics-top"),Zi=document.getElementById("btn-gpu-bench-top"),Ns=document.getElementById("btn-gpu-tier"),Xs=document.getElementById("btn-gpu-fx"),Ys=document.getElementById("btn-gpu-tod"),Zs=document.getElementById("btn-gpu-weather"),Ks=document.getElementById("btn-gpu-map"),ns=document.getElementById("btn-gpu-tactics"),js=document.getElementById("btn-gpu-elem"),Qs=document.getElementById("btn-gpu-turn"),Js=document.getElementById("btn-gpu-clear-craters"),ls=document.getElementById("btn-world"),ti=document.getElementById("btn-turn"),Ie=document.getElementById("btn-cache"),Ue=document.getElementById("btn-grid"),Ae=document.getElementById("btn-props"),ei=document.getElementById("btn-crater-quick"),si=document.getElementById("btn-view-quick"),cs=document.getElementById("btn-drawer"),ii=document.getElementById("btn-knights"),us=document.getElementById("btn-lights"),ds=document.getElementById("btn-weather"),ai=document.getElementById("btn-bench"),Ia=document.getElementById("btn-rot-l"),Ua=document.getElementById("btn-rot-r"),Aa=document.getElementById("btn-zoom-in"),Ga=document.getElementById("btn-zoom-out");function oi(e){s.classList.toggle("collapsed",!e),cs.textContent=e?"Controls ▴":"Controls ▾",cs.classList.toggle("active",e)}function be(e,a){p.classList.toggle("visible",e),m.classList.toggle("visible",e),B.classList.toggle("visible",e),a&&(m.textContent=a)}function ri(){const e=V==="gpu"?H.yaw-Math.PI*.25:wt,a=V==="gpu"?H.pitch:vt,x=e*180/Math.PI;_.style.transform=`rotate(${-x.toFixed(1)}deg)`;const b=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let n=0;n<4;n++)z[n].classList.toggle("nearest",n===b);const g=Math.round(a*180/Math.PI);B.textContent=`${g}°`}function Y(){const e=V==="gpu"&&i!==null;r.textContent=M?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":V==="tri2d"?"TRI-2D":V==="3d"?"3D":"2D-INST";if(d.textContent=a,d.classList.toggle("gpu-accent",e),os.textContent=`Mode: ${a}`,os.classList.toggle("active",V==="tri2d"||e),os.classList.toggle("gpu-accent",e),Vs.style.display=e?"inline-block":"none",$s.style.display=e?"inline-block":"none",qs.style.display=e?"inline-block":"none",rs.style.display=e?"inline-block":"none",Zi.style.display=e?"inline-block":"none",Ns.style.display=e?"inline-block":"none",Xs.style.display=e?"inline-block":"none",Ys.style.display=e?"inline-block":"none",Zs.style.display=e?"inline-block":"none",Ks.style.display=e?"inline-block":"none",ns.style.display=e?"inline-block":"none",js.style.display=e?"inline-block":"none",Qs.style.display=e?"inline-block":"none",Js.style.display=e?"inline-block":"none",e&&i){const n=i.tier,h=i.lastStats.solidVoxels>0?`${(i.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(n.wx*n.wy*n.wz*.2/1e6)}M`;Vs.textContent=`${n.wx}×${n.wy}×${n.wz} (${h} Vox)`,Ns.textContent=`Volume: ${n.label}`,$s.textContent=`FX: ${i.fxPreset.label.split(" ")[0]}`,Xs.textContent=`FX: ${i.fxPreset.label}`,qs.textContent=`Time: ${i.todLabel}`,Ys.textContent=`Time: ${i.todLabel}`,Zs.textContent=`Weather: ${i.weatherLabel}`,Ks.textContent=`Map: ${i.mapLabel}`,rs.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,rs.classList.toggle("active",i.isTacticalOn),ns.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,ns.classList.toggle("active",i.isTacticalOn),js.textContent=`Element: ${i.elementPreset.label}`;const C=i.getBloodHud();Qs.textContent=C?`End Turn (R${C.round})`:"End Turn",Js.textContent=`Clear Craters (${i.lastStats.craterCount})`,ei.textContent="Blast Crater!",ai.textContent="Run GPU Ceiling Bench"}else ei.textContent="Crater!",ai.textContent="Run A/B Bench";const x=(2.704*K*K).toFixed(1);ls.style.display=M||e?"none":"inline-block",ls.textContent=`World: ${K}x${K} (${x}M)`,ls.classList.toggle("active",K>1),ti.style.display=e?"none":"inline-block",ti.textContent=`Turn 90° (${w[nt]} ${nt*90}°)`,Ie.style.display=e?"none":"inline-block",Ie.textContent=`Cache: ${Ot?"ON":"OFF"}`,Ie.classList.toggle("active",Ot),Ue.style.display=e?"none":"inline-block",Ue.textContent=`Grid: ${Se?"ON":"OFF"}`,Ue.classList.toggle("active",Se),Ae.style.display=e?"none":"inline-block",Ae.textContent=`Props: ${Zt?"ON":"OFF"}`,Ae.classList.toggle("active",Zt);const b=M?Rt.length+fe.length:K>1?rt:Math.min(rt,100);ii.textContent=M?`Chars: ${b}`:`Knights: ${b}`,ii.style.display=M||e?"none":"inline-block",us.style.display=e?"none":"inline-block",us.textContent=`Lights: ${Kt}`,ds.style.display=e?"none":"inline-block",ds.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][pt]}`;const g=e?gt==="mega"?"Full Vista":gt==="wide"?"Citadel":"Close-Up":M?gt==="mega"?"Overview":gt==="wide"?"Arena":"Close-Up":gt==="mega"?"Mega":gt==="wide"?"Wide":"Hero";si.textContent=`View: ${g}`,si.classList.toggle("active",gt!==(M?"wide":"hero"))}function hs(e,a=.46){if(gt=e,V==="gpu"&&i){const x=i.tier;H.camX=x.wx*.5,H.camZ=x.wz*.5,ne=e==="hero"?x.wx*.24:e==="wide"?x.wx*.48:x.wx*.92,Y();return}Ds=it,ss=e==="mega"?Hi():e==="wide"?Es:Gs,St=ss,Ni.copy(ht),is.copy(e==="mega"?K>1?Bs(K):Fe:e==="wide"?M?Fe:N:Yt),Tt.copy(is),$t=0,qi=a,Qt=!0,Y()}function Ki(){const e=["hero","wide","mega"],a=e[(e.indexOf(gt)+1)%e.length];hs(a,.48)}function ee(e,a=.36){nt=(e%4+4)%4,Je=nt*(Math.PI*.5),Vi=wt,Ls=vo(Je,wt),Ws=vt,Math.abs(Ls)<.002&&Math.abs(vt-le)<.002?(wt=Je,vt=le,jt=!1,Vt=!1,xe=1,be(!1),Bt.invalidateCache()):(jt=!0,Vt=!0,xe=0,$i=a,be(!0,`Aligning to ${w[nt]} (${nt*90}°) isometric…`)),Y()}function ni(){const e=[];if(i&&e.push("gpu"),e.push("tri2d","3d"),S&&e.push("2d"),V=e[(e.indexOf(V)+1)%e.length],V==="tri2d"){const a=(Math.round(wt/(Math.PI*.5))%4+4)%4;ee(a,.34)}else jt=!1,Vt=!1,be(!1);mt(),Y()}function ve(e){if(V==="gpu"&&i){const a=i.tier.wx*1.15;ne=Math.max(48,Math.min(a,ne*e)),gt=ne>i.tier.wx*.68?"mega":ne>i.tier.wx*.34?"wide":"hero",Y();return}Qt=!1,St=Math.max(60,Math.min(ka(),St*e)),gt=M?St>340?"mega":St>180?"wide":"hero":St>740?"mega":St>320?"wide":"hero",Y()}function ji(e){const a=K>1?Ms(K):q;e.x=Math.max(L.x-60,Math.min(a.x+60,e.x)),e.z=Math.max(L.z-60,Math.min(a.z+60,e.z))}function li(){i&&(i.cycleTier(),Oi(),Y())}function ci(){i&&(i.cycleFxPreset(),Ht=0,Y())}function Qi(e,a,x=22){i&&(i.addCrater(e,a,x*(i.tier.wx/512),Jt),je=e,Qe=a,Ht=0,kt=!0,i.fxPreset.id==="static"&&i.setFxPreset("shockwave"),Y())}function ui(){i&&(i.clearCraters(),kt=!0,Y())}function di(){if(V==="gpu"&&i){Qi(H.camX,H.camZ,24);return}Ba()}r.onclick=()=>{const e=M?"mega":"courtyard";window.location.search=`?scene=${e}`},d.onclick=ni,os.onclick=ni,Vs.onclick=li,Ns.onclick=li,$s.onclick=ci,Xs.onclick=ci;const hi=()=>{i&&(i.cycleTod(),Y())},Ji=()=>{i&&(i.cycleWeather(),kt=!0,Y())},ta=()=>{i&&(i.cycleMap(),kt=!0,Y())},fi=()=>{i&&(i.toggleTactics(),Y())},ea=()=>{i&&(i.cycleElement(),Y())},sa=()=>{i&&(i.nextTurn(),kt=!0,Y())};qs.onclick=hi,Ys.onclick=hi,Zs.onclick=Ji,Ks.onclick=ta,rs.onclick=fi,ns.onclick=fi,js.onclick=ea,Qs.onclick=sa,Js.onclick=ui,Zi.onclick=()=>{oi(!0),Os()},ls.onclick=()=>{K=K%Ve+1,Bt.invalidateCache(),mt(),Y()},cs.onclick=()=>oi(s.classList.contains("collapsed")),ti.onclick=()=>ee(nt+1,.36),Ia.onclick=()=>{V==="gpu"?H.yaw-=Math.PI*.25:ee(nt-1,.36)},Ua.onclick=()=>{V==="gpu"?H.yaw+=Math.PI*.25:ee(nt+1,.36)},f.onclick=()=>{V==="gpu"?H.yaw+=Math.PI*.25:ee(nt+1,.36)},Aa.onclick=()=>ve(.76),Ga.onclick=()=>ve(1.3),Ie.onclick=()=>{Ot=!Ot,Bt.invalidateCache(),Y()},Ue.onclick=()=>{Se=!Se,mt(),Y()},Ae.onclick=()=>{Zt=!Zt,mt(),Y()},ei.onclick=di,si.onclick=Ki,ii.onclick=()=>{const e=[3,100,200,500,1e3];rt=e[(e.indexOf(rt)+1)%e.length],rt>200&&K<3&&(K=4),mt(),Y()},us.onclick=()=>{const e=[1,4,8];Kt=e[(e.indexOf(Kt)+1)%e.length],mt(),Y()},ds.onclick=()=>{pt=(pt+1)%4,mt(),Y()},ai.onclick=()=>{oi(!0),Os()};const dt=new Set;window.addEventListener("blur",()=>dt.clear()),window.addEventListener("keyup",e=>dt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const a=e.key.toLowerCase();dt.add(a),!e.repeat&&(a==="m"?ni():a==="h"?cs.click():a==="t"&&V==="gpu"?li():a==="q"?V==="gpu"?H.yaw-=Math.PI*.25:ee(nt-1,.36):a==="e"?V==="gpu"?H.yaw+=Math.PI*.25:ee(nt+1,.36):a==="c"?V==="gpu"&&i?ui():Ie.click():a==="b"?V==="gpu"&&i?ta():Ue.click():a==="n"&&V==="gpu"&&i?hi():a==="k"&&V==="gpu"&&i?ea():a==="enter"&&V==="gpu"&&i?sa():a==="tab"&&V==="gpu"&&i?(e.preventDefault(),fi()):a==="p"?Ae.click():a==="x"?di():a==="1"?(rt=3,mt(),Y()):a==="2"?(rt=100,mt(),Y()):a==="3"?(rt=500,mt(),Y()):a==="4"?(rt=1e3,K<3&&(K=4),mt(),Y()):a==="l"?us.click():a==="v"?V==="gpu"&&i?Ji():ds.click():a===" "?(e.preventDefault(),Te=!Te):a==="r"?hs("hero",.44):a==="f"?V==="gpu"?ci():hs("wide",.44):a==="g"?hs("mega",.48):a==="+"||a==="="?ve(.8):(a==="-"||a==="_")&&ve(1.25))});const Ft=new Map;let fs=0,ps=!1;const ia=e=>{e.addEventListener("contextmenu",x=>x.preventDefault()),e.addEventListener("dblclick",()=>{V==="gpu"?di():Ki()}),e.addEventListener("pointerdown",x=>{Ft.set(x.pointerId,{x:x.clientX,y:x.clientY,startX:x.clientX,startY:x.clientY,btn:x.button}),e.setPointerCapture(x.pointerId),e.classList.add("dragging"),Ft.size>=2&&(ps=!0),Vt&&(Vt=!1,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),e.addEventListener("pointerleave",()=>{V==="gpu"&&i&&i.setCursor(0,0,!1)}),e.addEventListener("pointermove",x=>{if(V==="gpu"&&i&&e===y){const h=x.clientX/Math.max(1,window.innerWidth)*2-1,C=1-x.clientY/Math.max(1,window.innerHeight)*2,[A,I]=i.screenToGround(H,h,C,34);i.setCursor(A,I,!0)}const b=Ft.get(x.pointerId);if(!b)return;const g=x.clientX-b.x,n=x.clientY-b.y;if(b.x=x.clientX,b.y=x.clientY,Ft.size===1&&!ps){const h=Math.hypot(x.clientX-b.startX,x.clientY-b.startY),C=b.btn===2||x.shiftKey||V==="2d";if(V==="gpu"&&i){if(C){const A=-Math.sin(H.yaw),I=Math.cos(H.yaw),O=Math.cos(H.yaw),Z=Math.sin(H.yaw),st=H.orthoH*.0014;H.camX=Math.max(0,Math.min(i.tier.wx,H.camX-g*A*st+n*O*st)),H.camZ=Math.max(0,Math.min(i.tier.wz,H.camZ-g*I*st+n*Z*st))}else H.yaw=(H.yaw+g*.0065+Math.PI*2)%(Math.PI*2),H.pitch=Math.max(.18,Math.min(1.42,H.pitch+n*.0055));return}if(C){Qt=!1;const A=new R(ft.matrixWorld.elements[0],0,ft.matrixWorld.elements[2]).normalize(),I=new R(-A.z,0,A.x),O=it*.0014;Tt.addScaledVector(A,-g*O),Tt.addScaledVector(I,n*O),ji(Tt)}else V==="tri2d"&&h>4&&!jt&&(jt=!0,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),wt=(wt-g*.0065+Math.PI*2)%(Math.PI*2),vt=Math.max(Pa,Math.min(Sa,vt+n*.0055))}else if(Ft.size===2){Qt=!1;const h=Array.from(Ft.values()),C=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);fs>0&&ve(fs/Math.max(10,C)),fs=C}});const a=x=>{const b=Ft.get(x.pointerId);if(x.type==="pointerup"&&b&&V==="gpu"&&i&&e===y&&b.btn===0&&!ps&&Ft.size===1&&Math.hypot(x.clientX-b.startX,x.clientY-b.startY)<=5){const g=x.clientX/Math.max(1,window.innerWidth)*2-1,n=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=i.screenToGround(H,g,n,34);i.isTacticalOn&&x.shiftKey?i.commandMoveToWorld(h,C):Qi(h,C,22)}else if(x.type==="pointerup"&&b&&V==="gpu"&&i&&e===y&&b.btn===2&&i.isTacticalOn&&Math.hypot(x.clientX-b.startX,x.clientY-b.startY)<=5){const g=x.clientX/Math.max(1,window.innerWidth)*2-1,n=1-x.clientY/Math.max(1,window.innerHeight)*2,[h,C]=i.screenToGround(H,g,n,34);i.commandMoveToWorld(h,C)}if(Ft.delete(x.pointerId),Ft.size<2&&(fs=0),Ft.size===0&&(e.classList.remove("dragging"),ps=!1,jt&&V==="tri2d")){const g=(Math.round(wt/(Math.PI*.5))%4+4)%4;ee(g,.36)}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",x=>{x.preventDefault();const b=Math.exp(Math.max(-120,Math.min(120,x.deltaY))*.0012);ve(b)},{passive:!1})};ia(T.domElement),ia(y),window.addEventListener("resize",()=>{T.setSize(window.innerWidth,window.innerHeight),Bt.invalidateCache(),i&&i.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>V,hasWebGpu:()=>i!==null,getGpuStats:()=>(i==null?void 0:i.lastStats)??null,getGpuTiers:()=>(i==null?void 0:i.availableTiers)??[],setMode:e=>e==="gpu"&&!i?!1:(V=e,mt(),Y(),!0),setTier:e=>{if(!i)return!1;const a=i.setTierById(e);return a&&(Oi(),Y()),a},setFx:e=>{i&&(i.setFxPreset(e),Ht=1.2,kt=!0,Y())},addCrater:(e,a,x)=>{if(!i)return;const b=e??H.camX,g=a??H.camZ;i.addCrater(b,g,x??22*(i.tier.wx/512),Jt),je=b,Qe=g,Ht=0,kt=!0,Y()},clearCraters:()=>{ui()},setTod:e=>{i&&(i.setTod(e),Y())},setWeather:e=>{i&&(i.setWeather(e),kt=!0,Y())},setMap:e=>{i&&(i.setMap(e),kt=!0,Y())},setTactics:e=>{i&&(i.setTactics(e),Y())},setElement:e=>{i&&(i.setElementCode(e),Y())},nextTurn:()=>i?i.nextTurn():0,hasBloodWasm:()=>(i==null?void 0:i.hasBloodWasm)??!1,getBloodHud:()=>(i==null?void 0:i.getBloodHud())??null,moveUnit:(e,a)=>i?i.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{K=Math.max(1,Math.min(Ve,e)),mt(),Y()},runBench:()=>Os()},mt(),Y(),ri(),G.style.display="none",t.style.display="flex",o.style.display="flex";let aa=performance.now();function oa(e){if(requestAnimationFrame(oa),Re)return;const a=Math.min(.1,(e-aa)/1e3);if(aa=e,_e=_e*.9+a*1e3*.1,V==="gpu"&&i){const j=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),ot=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0),tt=i.tier;if(j!==0||ot!==0){const Ee=-Math.sin(H.yaw),ms=Math.cos(H.yaw),Ea=Math.cos(H.yaw),La=Math.sin(H.yaw),ra=H.orthoH*.85*a;H.camX=Math.max(0,Math.min(tt.wx,H.camX+(j*Ee-ot*Ea)*ra)),H.camZ=Math.max(0,Math.min(tt.wz,H.camZ+(j*ms-ot*La)*ra))}if(H.orthoH+=(ne-H.orthoH)*(1-Math.exp(-14*a)),Te){Jt+=a,Ht+=a;const Ee=4.2*(tt.wx/512);Ht>Ee&&(Ht=0)}const Mt=15+Ht*78,ct=Pe===0||kt||Te&&(i.fxPreset.mode>0||i.weatherLabel!=="OFF"||i.lastStats.craterCount>0);kt=!1;const qt=Pe===0||Pe%30===0;i.renderFrame(H,Jt,a,je,Qe,Mt,1,ct,qt),Pe++,ri();const J=Math.round(1e3/Math.max(.1,_e));l.textContent=`${J} FPS`;const bt=i.lastStats,Ct=i.getResolution(),pi=bt.solidVoxels>0?`${(bt.solidVoxels/1e6).toFixed(2)}M`:`${(bt.totalCells*.2/1e6).toFixed(1)}M`,mi=bt.stampedVoxels>0?`${(bt.stampedVoxels/1e6).toFixed(2)}M`:"—",xi=bt.fxVoxels>0?`${(bt.fxVoxels/1e3).toFixed(0)}k`:"—";Pe%30===1&&Y();const Pt=i.getBloodHud(),Ge=Pt?`🩸 BLOOD WASM SIM: R${Pt.round}  |  TimeGauge: ${Pt.playerGauge}/${Pt.playerMax}  |  Vanguard: ${Pt.aliveHeroes}v${Pt.aliveEnemies}  |  Elem: ${i.elementPreset.label}`+(i.previewDamage>0?`  |  Hover Dmg: ${i.previewDamage}`:"")+(Pt.lastChainTiles>0?`  |  ⚡Chained ${Pt.lastChainTiles} tiles`:"")+(Pt.lastBridgesForged>0?`  |  🌉Forged ${Pt.lastBridgesForged} Obsidian Bridges`:"")+`
`:"";c.textContent=`⚡ WEBGPU 6-PASS HDR + 65K DEBRIS + BLOOD WASM SIM  |  ${J} FPS (${_e.toFixed(1)} ms)  |  ${Ct.w}×${Ct.h}
`+Ge+`Volume: ${tt.wx}×${tt.wy}×${tt.wz} (${(bt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${pi} vox  |  Boss+Str+Rigs: ${mi} vox  |  FX: ${xi}
VRAM: ${bt.vramMiB} MiB (${bt.activeBricks.toLocaleString()}/${bt.totalBricks.toLocaleString()} bricks)  |  Map: ${i.mapLabel}  |  Time: ${i.todLabel}  |  Weather: ${i.weatherLabel}
Click: Elemental Blast+4k Debris  |  [K] Element  |  [Enter] End Turn  |  [Tab] Tactics  |  [N] Time  |  [B] Map  |  [F] FX  |  [T] Tier`+(te?`
${te}`:"");return}const x=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),b=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0);if(x!==0||b!==0){Qt=!1;const j=new R(ft.matrixWorld.elements[0],0,ft.matrixWorld.elements[2]).normalize(),ot=new R(-j.z,0,j.x),tt=it*.85*a;Tt.addScaledVector(j,x*tt),Tt.addScaledVector(ot,b*tt),ji(Tt)}const g=we();if(Qt){$t=Math.min(1,$t+a/Math.max(.05,qi));const j=$t<.5?4*$t*$t*$t:1-Math.pow(-2*$t+2,3)/2;it=Ds+(ss-Ds)*j,ht.lerpVectors(Ni,is,j),$t>=1&&(it=ss,ht.copy(is),Qt=!1),ce=Qt}else{const j=1-Math.exp(-15*a),ot=Math.abs(St-it),tt=ht.distanceTo(Tt);ot>.12||tt>.06?(it+=(St-it)*j,ht.lerp(Tt,j),ce=!0):(it=St,ht.copy(Tt),ce=!1)}if(zt==="1x")at=0;else if(zt==="2x")at=1;else if(zt==="4x")at=2;else{const{b1Lo:j,b1Hi:ot,b2Lo:tt,b2Hi:Mt}=Ta();let ct=0;if(it<=j)ct=0;else if(it<ot){const Ct=(it-j)/Math.max(1,ot-j);ct=Ct*Ct*(3-2*Ct)}else if(it<=tt)ct=1;else if(it<Mt){const Ct=(it-tt)/Math.max(1,Mt-tt);ct=1+Ct*Ct*(3-2*Ct)}else ct=2;const qt=ct<.5?0:ct<1.5?1:2,J=ce?ct:qt,bt=ce?18:10;at+=(J-at)*(1-Math.exp(-bt*a)),Math.abs(at-J)<.008&&(at=J)}if(we()!==g&&mt(),Vt){xe=Math.min(1,xe+a/Math.max(.05,$i));const j=1-Math.pow(1-xe,3);wt=(Vi+Ls*j+Math.PI*2)%(Math.PI*2),vt=Ws+(le-Ws)*j,xe>=1&&(wt=Je,vt=le,Vt=!1,jt=!1,be(!1),Bt.invalidateCache())}const n=V==="tri2d"&&(jt||Vt);Te&&!n&&(Jt+=a),Hs(Jt,n?0:a,n,!ce),ri();const h=T.info.render,C=Math.round(1e3/Math.max(.1,_e));l.textContent=`${C} FPS`;const A=we();let I="";if(V==="tri2d")if(n){const j=Math.round(vt*180/Math.PI),ot=(Math.round(wt/(Math.PI*.5))%4+4)%4;I=Vt?`3D SNAP-BACK -> ${w[nt]} (${nt*90}°, pitch ${j}°)`:`3D INSPECT (FROZEN) — nearest ${w[ot]}, pitch ${j}°, ${A}x`}else{const j=zt==="auto"&&at>.005&&at<.995,ot=zt==="auto"&&at>1.005&&at<1.995,tt=j?`1x->2x BLEND ${Math.round(at*100)}%`:ot?`2x->4x BLEND ${Math.round((at-1)*100)}%`:Ot?ce?"GLIDING (LIVE)":ge.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${ge.staticBakeMs.toFixed(1)} ms`:"LIVE";I=`TRI-2D (${w[nt]} ${nt*90}°, ${A}x, TriBuf ${ge.texW}x${ge.texH}, ${tt})`}else V==="3d"?I=`3D Greedy (${A}x)`:S&&Dt&&(I=`2D Hex Instanced (${Dt.visible?S.fullCount.toLocaleString():S.heroCount.toLocaleString()} static inst)`);const O=M?`${(U.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*K*K).toFixed(1)}M vox (${K}x${K})`,Z=M?`${Rt.length} anim + ${fe.length} sculpted`:`${K>1?rt:Math.min(rt,100)}`,st=Ke>0?`  |  Crater: ${As.toFixed(1)} ms`:"";c.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${_e.toFixed(1)} ms)  |  ${I}
World: ${O}  |  Chars: ${Z}  |  GPU: ${X}
Draw calls: ${h.calls}  |  Tris: ${(h.triangles/1e6).toFixed(2)}M  |  Load: ${W.toFixed(0)} ms${st}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(te?`
${te}`:"")}requestAnimationFrame(oa)}yo().catch(G=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${G}`),console.error(G)});
