var da=Object.defineProperty;var ha=(S,e,a)=>e in S?da(S,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):S[e]=a;var _=(S,e,a)=>ha(S,typeof e!="symbol"?e+"":e,a);import{B as ii,a as pt,b as Hi,V as b,S as ai,I as oi,c as ve,C as cs,O as Ue,P as fa,d as ee,D as ds,e as Vi,f as ma,G as se,g as pa,h as xa,W as Oi,U as qi,R as Ni,N as hs,i as Xi,j as te,M as at,E as Ei,k as ga,l as oe,m as Ft,T as wa,n as ya,o as va,p as Di,F as ni,q as Ki,r as _a,s as ba,t as Ma,L as Ca,u as Ui,v as ka,w as za,x as Ba,y as Sa,z as Ta}from"./shaders-O_fiRQwh.js";class Yi{constructor(e){_(this,"dv");_(this,"u8");_(this,"off",0);this.dv=new DataView(e),this.u8=new Uint8Array(e)}u32(){const e=this.dv.getUint32(this.off,!0);return this.off+=4,e}i32(){const e=this.dv.getInt32(this.off,!0);return this.off+=4,e}bytes(e){const a=this.u8.subarray(this.off,this.off+e);return this.off+=e,a}}function us(S,e){const a=S.u32(),m=[];let x=0;for(let f=0;f<a;f++){const r=S.i32(),d=S.i32(),p=S.i32(),u=S.u32();x+=u;const g=S.bytes(u*16),z=u*4,v=new Uint8Array(z*3),B=new Uint8Array(z),A=new Uint8Array(z*3),F=z>65535?new Uint32Array(u*6):new Uint16Array(u*6);let E=255,P=255,O=255,Z=0,w=0,o=0;for(let V=0;V<u;V++){const K=V*16,rt=V*4,D=rt*3,dt=g[K+12],St=g[K+13],q=g[K+14],k=g[K+15];for(let U=0;U<4;U++){const $=g[K+U*3],wt=g[K+U*3+1],vt=g[K+U*3+2];v[D+U*3]=$,v[D+U*3+1]=wt,v[D+U*3+2]=vt,$<E&&(E=$),wt<P&&(P=wt),vt<O&&(O=vt),$>Z&&(Z=$),wt>w&&(w=wt),vt>o&&(o=vt),B[rt+U]=dt,A[D+U*3]=St,A[D+U*3+1]=q,A[D+U*3+2]=k}const I=V*6;F[I]=rt,F[I+1]=rt+2,F[I+2]=rt+1,F[I+3]=rt,F[I+4]=rt+3,F[I+5]=rt+2}const nt=new ii;nt.setAttribute("aPos",new pt(v,3,!1)),nt.setAttribute("aFaceId",new pt(B,1,!1)),nt.setAttribute("aColor",new pt(A,3,!0)),nt.setIndex(new pt(F,1)),nt.boundingBox=new Hi(new b(E*e,P*e,O*e),new b(Z*e,w*e,o*e)),nt.boundingSphere=new ai,nt.boundingBox.getBoundingSphere(nt.boundingSphere),m.push({origin:[r,d,p],quads:u,geometry:nt})}return{chunks:m,totalQuads:x}}function ye(S,e){const{chunks:a}=us(S,e);if(a.length===0){const B=new ii;return B.boundingSphere=new ai(new b,1),B}if(a.length===1&&a[0].origin[0]===0&&a[0].origin[1]===0&&a[0].origin[2]===0)return a[0].geometry;let m=0,x=0;for(const B of a)m+=B.geometry.getAttribute("aPos").count,x+=B.geometry.getIndex().count;const f=new Float32Array(m*3),r=new Uint8Array(m),d=new Uint8Array(m*3),p=new Uint32Array(x);let u=0,g=0;const z=1/e;for(const B of a){const A=B.origin[0]*z,X=B.origin[1]*z,F=B.origin[2]*z,E=B.geometry.getAttribute("aPos").array,P=B.geometry.getAttribute("aFaceId").array,O=B.geometry.getAttribute("aColor").array,Z=B.geometry.getIndex().array,w=P.length;for(let o=0;o<w;o++)f[(u+o)*3]=E[o*3]+A,f[(u+o)*3+1]=E[o*3+1]+X,f[(u+o)*3+2]=E[o*3+2]+F,r[u+o]=P[o],d[(u+o)*3]=O[o*3],d[(u+o)*3+1]=O[o*3+1],d[(u+o)*3+2]=O[o*3+2];for(let o=0;o<Z.length;o++)p[g+o]=Z[o]+u;u+=w,g+=Z.length,B.geometry.dispose()}const v=new ii;return v.setAttribute("aPos",new pt(f,3,!1)),v.setAttribute("aFaceId",new pt(r,1,!1)),v.setAttribute("aColor",new pt(d,3,!0)),v.setIndex(new pt(p,1)),v.boundingBox=new Hi(new b(-40,0,-40),new b(40,80,40)),v.boundingSphere=new ai(new b(0,36,0),64),v}async function Zi(S){const e=await fetch(`${S}.gz`);if(e.ok){const m=await e.arrayBuffer(),x=new Uint8Array(m);if(x.length>=2&&x[0]===31&&x[1]===139&&typeof DecompressionStream<"u"){const f=new DecompressionStream("gzip"),r=new Response(m).body.pipeThrough(f);return await new Response(r).arrayBuffer()}return m}const a=await fetch(S);if(!a.ok)throw new Error(`Failed to fetch ${S}: ${a.status}`);return await a.arrayBuffer()}async function Pa(S){const e=await Zi(S),a=new Yi(e),m=a.u32(),x=a.bytes(m),f=(4-m%4)%4;a.off+=f;const r=JSON.parse(new TextDecoder().decode(x)),d=us(a,1),p=us(a,2),u=!!r.has_4x,g=u?us(a,4):{chunks:p.chunks,totalQuads:p.totalQuads},z=a.u32(),v=[],B=[],A=[];for(let F=0;F<z;F++){const E=a.u32(),P=[],O=[],Z=[];for(let w=0;w<E;w++){P.push(ye(a,1));const o=ye(a,2);O.push(o),Z.push(u?ye(a,4):o)}v.push(P),B.push(O),A.push(Z)}const X=[];if(r.sculpted_chars&&r.sculpted_chars.length>0&&a.off<e.byteLength){const F=a.u32();for(let E=0;E<F;E++){const P=ye(a,1),O=ye(a,2),Z=ye(a,4);X.push({g1x:P,g2x:O,g4x:Z})}}return{meta:r,static1x:d.chunks,static2x:p.chunks,static4x:g.chunks,knights1x:v,knights2x:B,knights4x:A,sculpted:X,stats:{chunks1x:d.chunks.length,quads1x:d.totalQuads,chunks2x:p.chunks.length,quads2x:p.totalQuads,chunks4x:g.chunks.length,quads4x:g.totalQuads,bytes3d:e.byteLength}}}function Ra(){const S=17.320508,e=10,a=20,m=[0,0],x=[0,a],f=[S,e],r=[S,-e],d=[0,-a],p=[-S,-e],u=[-S,e],g=[m,f,x,u,m,f,r,d,m,d,p,u],z=[0,0,0,0,1,1,1,1,3,3,3,3],v=new Float32Array(24);for(let A=0;A<12;A++)v[A*2]=g[A][0],v[A*2+1]=g[A][1];const B=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:v,faceIds:new Float32Array(z),indices:B}}const ti=Ra();function ei(S){const e=S.u32(),a=S.bytes(e*12),m=new DataView(a.buffer,a.byteOffset,a.byteLength),x=new Int16Array(e*4),f=new Uint8Array(e*4);for(let d=0;d<e;d++){const p=d*12,u=d*4;x[u]=m.getInt16(p,!0),x[u+1]=m.getInt16(p+2,!0),x[u+2]=m.getInt16(p+4,!0),x[u+3]=m.getUint16(p+6,!0),f[u]=a[p+8],f[u+1]=a[p+9],f[u+2]=a[p+10],f[u+3]=a[p+11]}const r=new oi;return r.setAttribute("aStampPos",new pt(ti.stampPos,2)),r.setAttribute("aFaceId",new pt(ti.faceIds,1)),r.setIndex(new pt(ti.indices,1)),r.setAttribute("aVoxel",new ve(x,4,!1)),r.setAttribute("aColor",new ve(f,4,!0)),r.instanceCount=e,{geo:r,count:e}}async function Aa(S){const e=await Zi(S),a=new Yi(e),m=ei(a),x=ei(a),f=a.u32(),r=[];for(let d=0;d<f;d++){const p=a.u32(),u=[];for(let g=0;g<p;g++)u.push(ei(a).geo);r.push(u)}return{heroStatic:m.geo,fullStatic:x.geo,heroCount:m.count,fullCount:x.count,knights:r,bytes2d:e.byteLength}}const os=2048,rs=1024,It=256,Vt=128,Gi=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],Li=[new b(0,1,0),new b(0,1,0),new b(0,0,-1),new b(0,0,1),new b(0,1,0),new b(0,1,0)];function ls(S,e){const a=new Oi(S,e,{minFilter:hs,magFilter:hs,format:Ni,type:qi,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return a.texture.colorSpace=Xi,a}class Ia{constructor(e,a,m){_(this,"keyStaticRT");_(this,"keyDynRT");_(this,"plStaticAtlasRT");_(this,"plDynAtlasRT");_(this,"keyCam");_(this,"keyOrthoSize");_(this,"keyViewMat");_(this,"plCam");_(this,"orthoMat1x");_(this,"orthoMat2x");_(this,"orthoMat4x");_(this,"pointMat1x");_(this,"pointMat2x");_(this,"pointMat4x");_(this,"clearColor",new cs(1,1,0));this.keyStaticRT=ls(os,os),this.keyDynRT=ls(rs,rs),this.plStaticAtlasRT=ls(It*8,It*6),this.plDynAtlasRT=ls(Vt*6,Vt);const x=new b().addVectors(e,a).multiplyScalar(.5),f=new b().subVectors(a,e);this.keyOrthoSize=Math.max(f.x,f.y,f.z)*1.15;const r=this.keyOrthoSize*.5,d=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ue(-r,r,r,-r,10,d*2.6),this.keyCam.position.copy(x).addScaledVector(m,d),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(x),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new fa(90,1,1,220);const p=g=>new ee({glslVersion:se,vertexShader:ma,fragmentShader:Vi,uniforms:{uStride:{value:g}},side:ds}),u=g=>new ee({glslVersion:se,vertexShader:xa,fragmentShader:pa,uniforms:{uStride:{value:g},uLightOrigin:{value:new b}},side:ds});this.orthoMat1x=p(1),this.orthoMat2x=p(2),this.orthoMat4x=p(4),this.pointMat1x=u(1),this.pointMat2x=u(2),this.pointMat4x=u(4)}bakeStatic(e,a,m,x=1){const f=performance.now(),r=e.getClearColor(new cs),d=e.getClearAlpha();a.overrideMaterial=x===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,os,os),this.keyStaticRT.scissorTest=!1,e.setRenderTarget(this.keyStaticRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(a,this.keyCam);const p=x===2?this.pointMat2x:this.pointMat1x;a.overrideMaterial=p,this.plStaticAtlasRT.viewport.set(0,0,It*8,It*6),this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(this.plStaticAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1);for(let u=0;u<Math.min(8,m.length);u++){const g=m[u],z=new b(g.pos[0],g.pos[1],g.pos[2]);p.uniforms.uLightOrigin.value.copy(z),this.plCam.far=g.radius+8,this.plCam.updateProjectionMatrix();for(let v=0;v<6;v++){this.plCam.position.copy(z),this.plCam.up.copy(Li[v]),this.plCam.lookAt(z.clone().add(Gi[v])),this.plCam.updateMatrixWorld(!0);const B=u*It,A=v*It;this.plStaticAtlasRT.viewport.set(B,A,It,It),this.plStaticAtlasRT.scissor.set(B,A,It,It),this.plStaticAtlasRT.scissorTest=!0,e.setRenderTarget(this.plStaticAtlasRT),e.render(a,this.plCam)}}return a.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(r,d),performance.now()-f}updateDynamic(e,a,m,x,f){const r=e.getClearColor(new cs),d=e.getClearAlpha();this.keyDynRT.viewport.set(0,0,rs,rs),this.keyDynRT.scissorTest=!1,e.setRenderTarget(this.keyDynRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(a,this.keyCam);const p=f===4?this.pointMat4x:f===2?this.pointMat2x:this.pointMat1x,u=new b(x.pos[0],x.pos[1],x.pos[2]);p.uniforms.uLightOrigin.value.copy(u),m.overrideMaterial=p,this.plDynAtlasRT.viewport.set(0,0,Vt*6,Vt),this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(this.plDynAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),this.plCam.far=x.radius+8,this.plCam.updateProjectionMatrix();for(let g=0;g<6;g++){this.plCam.position.copy(u),this.plCam.up.copy(Li[g]),this.plCam.lookAt(u.clone().add(Gi[g])),this.plCam.updateMatrixWorld(!0);const z=g*Vt;this.plDynAtlasRT.viewport.set(z,0,Vt,Vt),this.plDynAtlasRT.scissor.set(z,0,Vt,Vt),this.plDynAtlasRT.scissorTest=!0,e.setRenderTarget(this.plDynAtlasRT),e.render(m,this.plCam)}m.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(r,d)}}const Qt=Math.SQRT2,Jt=Math.sqrt(6);class Fa{constructor(){_(this,"staticTriRT");_(this,"triRT");_(this,"blendTriRT");_(this,"triCam",new Ue(-100,100,100,-100,10,2500));_(this,"quadScene",new oe);_(this,"quadCam",new Ue(-1,1,1,-1,0,1));_(this,"quadMat");_(this,"lastCacheKey","");_(this,"texW",64);_(this,"texH",64);_(this,"blendTexW",64);_(this,"blendTexH",64);_(this,"lastStaticBakeMs",0);_(this,"uCenter",0);_(this,"vCenter",0);_(this,"uHalf",10);_(this,"vHalf",10);_(this,"c0",0);_(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ee({glslVersion:se,vertexShader:ya,fragmentShader:wa,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Ft},uLatticeHalf:{value:new Ft},uGridOrigin:{value:new Ft},uTexSize:{value:new Ft(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Ft},uLatticeHalfB:{value:new Ft},uGridOriginB:{value:new Ft},uTexSizeB:{value:new Ft(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const e=new at(new va(2,2),this.quadMat);e.frustumCulled=!1,this.quadScene.add(e)}makeRT(e,a){return new Oi(e,a,{minFilter:hs,magFilter:hs,format:Ni,type:qi,colorSpace:Xi,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(e,a){e===this.texW&&a===this.texH||(this.texW=e,this.texH=a,this.staticTriRT.setSize(e,a),this.triRT.setSize(e,a),this.lastCacheKey="")}configureForCamera(e,a,m,x,f,r){const d=e.matrixWorld.elements,p=new b(d[0],d[1],d[2]).normalize(),u=new b(d[4],d[5],d[6]).normalize(),g=m*.5,z=g*x;this.uCenter=a.dot(p)*Qt/r,this.vCenter=a.dot(u)*Jt/r,this.uHalf=z*Qt/r,this.vHalf=g*Jt/r,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const v=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const B=Math.ceil(this.vCenter+this.vHalf)+2,A=Math.max(4,v-this.c0),X=Math.max(4,B-this.r0),F=Math.min(4096,A*3),E=Math.min(2048,X);this.ensureSize(F,E);const P=this.c0-1/6,O=P+F/3,Z=this.r0-.5,w=Z+E;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(P-this.uCenter)*r/Qt,this.triCam.right=(O-this.uCenter)*r/Qt,this.triCam.bottom=(Z-this.vCenter)*r/Jt,this.triCam.top=(w-this.vCenter)*r/Jt,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${f}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${r}`}render(e,a,m,x,f,r,d,p,u){let g=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,d){if(r!==this.lastCacheKey){const B=performance.now();e.setRenderTarget(this.staticTriRT),e.setClearColor(f,1),e.clear(!0,!0,!1),e.render(m,this.triCam),this.lastStaticBakeMs=performance.now()-B,this.lastCacheKey=r,e.setRenderTarget(this.triRT),e.clear(!0,!0,!1)}else g=!0;const z=e.properties.get(this.staticTriRT),v=e.properties.get(this.triRT);z.__webglFramebuffer&&v.__webglFramebuffer&&(e.setRenderTarget(null),a.bindFramebuffer(a.READ_FRAMEBUFFER,z.__webglFramebuffer),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,v.__webglFramebuffer),a.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null)),e.setRenderTarget(this.triRT),e.render(x,this.triCam)}else e.setRenderTarget(this.triRT),e.setClearColor(f,1),e.clear(!0,!0,!1),e.render(m,this.triCam),e.render(x,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,p,u),e.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:g,staticBakeMs:this.lastStaticBakeMs}}renderBlended(e,a,m,x,f,r,d,p,u,g,z,v,B,A,X){B(g),this.configureForCamera(a,m,x,f,r,g),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,e.setRenderTarget(this.triRT),e.setClearColor(u,1),e.clear(!0,!0,!1),e.render(d,this.triCam),e.render(p,this.triCam);const F=this.texW,E=this.texH;B(z);const P=a.matrixWorld.elements,O=new b(P[0],P[1],P[2]).normalize(),Z=new b(P[4],P[5],P[6]).normalize(),w=x*.5,o=w*f,nt=m.dot(O)*Qt/z,V=m.dot(Z)*Jt/z,K=o*Qt/z,rt=w*Jt/z,D=Math.floor(nt-K)-2,dt=Math.ceil(nt+K)+2,St=Math.floor(V-rt)-2,q=Math.ceil(V+rt)+2,k=Math.min(4096,Math.max(4,dt-D)*3),I=Math.min(2048,Math.max(4,q-St));(k!==this.blendTexW||I!==this.blendTexH)&&(this.blendTexW=k,this.blendTexH=I,this.blendTriRT.setSize(k,I));const U=D-1/6,$=U+k/3,wt=St-.5,vt=wt+I;return this.triCam.position.copy(a.position),this.triCam.quaternion.copy(a.quaternion),this.triCam.left=(U-nt)*z/Qt,this.triCam.right=($-nt)*z/Qt,this.triCam.bottom=(wt-V)*z/Jt,this.triCam.top=(vt-V)*z/Jt,this.triCam.near=a.near,this.triCam.far=a.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,k,I),this.blendTriRT.scissorTest=!1,e.setRenderTarget(this.blendTriRT),e.setClearColor(u,1),e.clear(!0,!0,!1),e.render(d,this.triCam),e.render(p,this.triCam),this.quadMat.uniforms.uLodMix.value=v,this.quadMat.uniforms.uLatticeCenterB.value.set(nt,V),this.quadMat.uniforms.uLatticeHalfB.value.set(K,rt),this.quadMat.uniforms.uGridOriginB.value.set(D,St),this.quadMat.uniforms.uTexSizeB.value.set(k,I),e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,A,X),e.render(this.quadScene,this.quadCam),{texW:F,texH:E,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function ji(){const S=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],e=new Float32Array(72),a=new Float32Array(24),m=new Uint16Array(36);let x=0,f=0;for(const r of S){const d=x;for(const p of r.v)e[x*3]=p[0],e[x*3+1]=p[1],e[x*3+2]=p[2],a[x]=r.fid,x++;m[f++]=d,m[f++]=d+1,m[f++]=d+2,m[f++]=d,m[f++]=d+2,m[f++]=d+3}return{position:e,faceId:a,index:m}}function De(S,e=.68){const a=[],m=[],x=new Set;for(const d of S){const p=Math.max(1,Math.ceil(d.sx/e)),u=Math.max(1,Math.ceil(d.sy/e)),g=Math.max(1,Math.ceil(d.sz/e));for(let z=0;z<p;z++)for(let v=0;v<u;v++)for(let B=0;B<g;B++){if(!(z===0||z===p-1||v===0||v===u-1||B===0||B===g-1))continue;const X=d.x+(z+.5)/p*d.sx,F=d.y+(v+.5)/u*d.sy,E=d.z+(B+.5)/g*d.sz,P=`${Math.round(X*2)},${Math.round(F*2)},${Math.round(E*2)}`;x.has(P)||(x.add(P),a.push(X,F,E),m.push(d.r,d.g,d.b))}}const f=ji(),r=new oi;return r.setAttribute("position",new pt(f.position,3)),r.setAttribute("aFaceId",new pt(f.faceId,1)),r.setIndex(new pt(f.index,1)),r.setAttribute("aVoxelLocal",new ve(new Float32Array(a),3)),r.setAttribute("aVoxelColor",new ve(new Float32Array(m),3)),r.instanceCount=a.length/3,r}function Ea(S,e,a){const m=new te,x=new te,f=q=>{const k={value:new b},I={value:new Di},U={value:1},$={value:1},wt=new ee({glslVersion:se,vertexShader:_a,fragmentShader:Ki,uniforms:{...a,uPropPos:k,uPropRot:I,uPropScale:U,uVoxSize:$,uEmissive:{value:q}},side:ni}),vt=new ee({glslVersion:se,vertexShader:ba,fragmentShader:Vi,uniforms:{uPropPos:k,uPropRot:I,uPropScale:U,uVoxSize:$},side:ds});return{mainMat:wt,shadowMat:vt,posU:k,rotU:I,scaleU:U,voxSizeU:$}},r=De([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),d=f(1),p=new at(r,d.mainMat),u=new at(r,d.shadowMat);p.frustumCulled=!1,u.frustumCulled=!1;const g=new b(S.x+26,S.y+42,S.z-22);m.add(p),x.add(u);const z=De([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),v=f(1),B=new at(z,v.mainMat),A=new at(z,v.shadowMat);B.frustumCulled=!1,A.frustumCulled=!1;const X=new b(e.x-10,e.y+18,e.z+10);m.add(B),x.add(A);const F=De([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),E=f(0),P=new at(F,E.mainMat);P.frustumCulled=!1,P.visible=!1,m.add(P);const O=De([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),Z=De([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),w=[];for(let q=0;q<24;q++){const k=q%3===0,I=f(k?0:1),U=new at(k?Z:O,I.mainMat);U.frustumCulled=!1,U.visible=!1,m.add(U),w.push({mesh:U,mats:I,pos:new b,vel:new b,rot:new Ei,rotVel:new b})}let o=99;const nt=new Ei,V=new ga,K=new Di;function rt(q,k,I,U){nt.set(k,I,U),V.makeRotationFromEuler(nt),K.setFromMatrix4(V),q.value.copy(K)}function D(q){o=0,E.posU.value.copy(q),P.visible=!0;for(let k=0;k<w.length;k++){const I=w[k],U=k/w.length*Math.PI*2+k%5*.2,$=16+k%7*5;I.pos.copy(q),I.mats.posU.value.copy(q),I.mesh.visible=!0,I.vel.set(Math.cos(U)*$,22+k%6*7,Math.sin(U)*$),I.rot.set(0,0,0),I.rotVel.set(3+k%4,2+k%5,4-k%3)}}function dt(q,k,I){if(d.posU.value.set(g.x+Math.cos(q*.35)*14,g.y+Math.sin(q*1.8)*3,g.z+Math.sin(q*.35)*14),rt(d.rotU,Math.sin(q*1.4)*.08,q*.55,Math.cos(q*1.1)*.06),d.voxSizeU.value=I,v.posU.value.set(X.x,X.y+Math.sin(q*2.2)*3.5,X.z),rt(v.rotU,q*.9,q*1.35,q*.65),v.voxSizeU.value=I,o<2.2){o+=k;const U=o<.45?.5+o*3.8:Math.max(.1,2.2-(o-.45)*2.6);P.visible=o<1.25,E.scaleU.value=U,E.voxSizeU.value=I,rt(E.rotU,o*3.2,o*4.7,o*2.1);for(const $ of w)$.vel.y-=55*k,$.pos.addScaledVector($.vel,k),$.mats.posU.value.copy($.pos),$.rot.x+=$.rotVel.x*k,$.rot.y+=$.rotVel.y*k,$.rot.z+=$.rotVel.z*k,rt($.mats.rotU,$.rot.x,$.rot.y,$.rot.z),$.mats.scaleU.value=Math.max(.4,1-o/2.6),$.mats.voxSizeU.value=I;if(o>=2.2){P.visible=!1;for(const $ of w)$.mesh.visible=!1}}}function St(q){m.visible=q,x.visible=q}return{group:m,shadowGroup:x,update:dt,triggerExplosion:D,setVisible:St}}const $i=[{id:"512",label:"512×128×512 (33.5M cells / ~13.5M vox)",wx:512,wy:128,wz:512,vramMiB:32},{id:"768",label:"768×128×768 (75.5M cells / ~30M vox)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / ~54M vox)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / ~108M vox)",wx:1024,wy:256,wz:1024,vramMiB:256}],si=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Storm (Multi-Blast)",mode:2},{id:"tide",label:"Arcane Tide (100% Pulse)",mode:3},{id:"static",label:"Static (FX Paused)",mode:0}],Da=`
struct FrameUniforms {
  cam_pos: vec4<f32>,      // xyz = look target, w = ortho height in voxels
  cam_angles: vec4<f32>,   // x = yaw, y = pitch, z = width, w = height
  fx_params: vec4<f32>,    // x = time_s, y = spell_radius, z = spell_strength, w = fx_mode (0..3)
  spell_origin: vec4<f32>, // xz = spell epicenter, y = sun_angle, w = unused
  world_dim: vec4<u32>,    // x = wx, y = wy, z = wz, w = bx
  brick_dim: vec4<u32>,    // x = bx, y = by, z = bz, w = 0
};

@group(0) @binding(0) var<storage, read_write> voxels: array<u32>;
@group(0) @binding(1) var<storage, read_write> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(3) var<uniform> u: FrameUniforms;

var<workgroup> s_brick_occ: array<atomic<u32>, 32>;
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

  let b_dim_x = u.brick_dim.x;
  let b_dim_y = u.brick_dim.y;
  let wy = i32(u.world_dim.y);

  if (tid < b_dim_y) {
    atomicStore(&s_brick_occ[tid], 0u);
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
  let y_scale = f32(wy) / 128.0;

  let t = u.fx_params.x;
  let spell_r = u.fx_params.y;
  let spell_amp = u.fx_params.z;
  let fx_mode = i32(round(u.fx_params.w));
  let fx_on = fx_mode > 0;

  // 1. Base terraced SRPG battlefield: stepped citadel + moat + rolling cliffs + mountain rim
  let n = fbm(xz * (0.009 / max(1.0, scale_r * 0.72)));
  let fine = value_noise(xz * 0.06);
  var base_h = (18.0 + floor(n * 6.0) * 7.0 + fine * 3.0) * y_scale;

  // River moat carving a ring around the central citadel
  let moat_r = 118.0 * scale_r;
  let moat_ring = abs(dist_c - moat_r);
  let river_cut = smoothstep(26.0 * scale_r, 6.0 * scale_r, moat_ring);
  base_h = mix(base_h, 12.0 * y_scale, river_cut);

  // Central stepped tactical citadel plateau + repeating corner forts on larger worlds
  let cit_rad = 68.0 * scale_r;
  let box_d = max(abs(dc.x), abs(dc.y));
  let on_citadel = box_d < cit_rad;
  let on_wall = (box_d >= cit_rad - 8.0) && (box_d < cit_rad);
  let tower_off = cit_rad - 6.0;
  let on_corner_tower = (abs(abs(dc.x) - tower_off) < 9.0) && (abs(abs(dc.y) - tower_off) < 9.0);
  let on_keep = box_d < (24.0 * scale_r);
  if (on_citadel) {
    base_h = 44.0 * y_scale;
  }

  // Outer mountain rim
  let rim = smoothstep(180.0 * scale_r, 250.0 * scale_r, dist_c);
  base_h = base_h + floor(rim * 5.0) * 8.0 * y_scale;

  // 2. FULL-SCREEN DYNAMIC FX — updates 100% of columns in VRAM every single frame!
  var heave = 0.0;
  var ring_band = 0.0;
  var trailing_ripple = 0.0;

  if (fx_mode == 1) {
    // Seismic Shockwave: massive expanding ring + harmonic ripples + global pulse
    let sp_dist = length(xz - u.spell_origin.xz);
    let wave_delta = sp_dist - spell_r;
    ring_band = exp(-(wave_delta * wave_delta) / (280.0 * scale_r));
    trailing_ripple = sin(sp_dist * 0.14 - t * 6.5) * exp(-abs(wave_delta) * (0.012 / scale_r));
    let global_pulse = sin(xz.x * 0.035 + t * 2.4) * cos(xz.y * 0.035 - t * 2.0);
    heave = (ring_band * 16.0 + trailing_ripple * 5.5 + global_pulse * 2.2) * spell_amp * y_scale;
  } else if (fx_mode == 2) {
    // Meteor Storm: 4 simultaneous staggered shockwaves hammering the entire battlefield!
    for (var k = 0; k < 4; k = k + 1) {
      let fk = f32(k);
      let phase = fract(t * 0.34 + fk * 0.25);
      let ang = fk * 1.5708 + floor(t * 0.34 + fk * 0.25) * 1.1;
      let m_center = half_w + vec2<f32>(cos(ang), sin(ang)) * (115.0 * scale_r);
      let mr = 10.0 + phase * 190.0 * scale_r;
      let d = length(xz - m_center) - mr;
      let rb = exp(-(d * d) / (190.0 * scale_r)) * (1.0 - phase * 0.55);
      ring_band = max(ring_band, rb);
      heave = heave + rb * 18.0 * spell_amp * y_scale;
      trailing_ripple = trailing_ripple + sin((length(xz - m_center)) * 0.16 - t * 8.0) * exp(-abs(d) * 0.02) * 0.5;
    }
    heave = heave + trailing_ripple * 4.5 * spell_amp * y_scale;
  } else if (fx_mode == 3) {
    // Arcane Tide: 100% of voxels pulsing in intersecting crystalline wave fronts!
    let w1 = sin(xz.x * 0.055 + t * 4.2);
    let w2 = cos(xz.y * 0.055 - t * 3.7);
    let w3 = sin((xz.x + xz.y) * 0.035 - t * 5.0);
    let crest = max(0.0, (w1 * w2 + w3) * 0.5);
    ring_band = smoothstep(0.35, 0.92, crest);
    trailing_ripple = w1 * w2;
    heave = (w1 * 6.0 + w2 * 6.0 + w3 * 7.0) * spell_amp * y_scale;
  }

  let terrain_top = clamp(i32(round(base_h + heave)), 2, wy - 10);

  // Citadel walls, corner towers, and central keep ride the seismic shockwave!
  var struct_top = terrain_top;
  var struct_mat = 0u;
  if (on_corner_tower) {
    struct_top = clamp(terrain_top + i32(28.0 * y_scale), 2, wy - 6);
    struct_mat = 8u;
    if ((abs(abs(dc.x) - tower_off) < 6.0) && (abs(abs(dc.y) - tower_off) < 6.0)) {
      struct_top = clamp(terrain_top + i32(34.0 * y_scale), 2, wy - 3);
      struct_mat = 9u;
    }
  } else if (on_wall) {
    let crenel = select(10, 14, (((x / 4u + z / 4u) & 1u) == 0u));
    struct_top = clamp(terrain_top + i32(f32(crenel) * y_scale), 2, wy - 8);
    struct_mat = 8u;
  } else if (on_keep) {
    struct_top = clamp(terrain_top + i32(22.0 * y_scale), 2, wy - 6);
    struct_mat = select(8u, 9u, box_d < (16.0 * scale_r));
  }

  var water_level = i32(20.0 * y_scale);
  if (fx_on) {
    water_level = i32(20.0 * y_scale) + i32(round((sin(xz.x * 0.18 + t * 4.5) * 1.3 + ring_band * 6.5 * spell_amp) * y_scale));
  }

  // Procedural pine trees on hills outside citadel & moat
  var has_tree = false;
  var tree_top = terrain_top;
  if (!on_citadel && river_cut < 0.2 && base_h > 24.0 * y_scale && base_h < 68.0 * y_scale) {
    let cell = floor(xz / 14.0);
    let local_c = (xz - cell * 14.0) - vec2<f32>(7.0);
    let r = hash21(cell * 17.3);
    if (r > 0.62) {
      let rad = length(local_c);
      if (rad < 4.5) {
        has_tree = true;
        let th = i32((10.0 + r * 10.0) * y_scale);
        tree_top = clamp(terrain_top + th - i32(rad * 2.2 * y_scale), terrain_top, wy - 6);
      }
    }
  }

  // Floating shattered voxel debris & plasma arcs bursting above the wave crests!
  var has_debris = false;
  var debris_y0 = 0;
  var debris_y1 = 0;
  var debris_mat = 32u;
  if (fx_on && ring_band > 0.14) {
    let dr = hash21(floor(xz / 3.0) + vec2<f32>(floor(t * 2.5) * 0.17));
    if (dr > 0.68) {
      let lift = i32(ring_band * (18.0 + dr * 28.0) * spell_amp * y_scale);
      debris_y0 = clamp(struct_top + 4 + lift, 4, wy - 4);
      debris_y1 = clamp(debris_y0 + 3, 4, wy - 1);
      debris_mat = select(select(33u, 32u, dr > 0.78), 35u, dr > 0.88);
      if (fx_mode == 2 && dr > 0.75) {
        debris_mat = 34u; // fiery meteor shards
      }
      has_debris = true;
    }
  }

  let crack_noise = value_noise(xz * 0.22 + vec2<f32>(t * 0.7, -t * 0.5));
  let is_ring_glow = fx_on && (ring_band > 0.55 || (ring_band > 0.18 && crack_noise > 0.62));
  let is_magma_crack = fx_on && (abs(trailing_ripple) > 0.55 && crack_noise > 0.68);

  var col_solid = 0u;
  var col_fx = 0u;

  let col_brick_base = (bz * b_dim_x + bx) * b_dim_y;
  let local_col_offset = (lz * 8u + lx) * 2u;

  for (var by = 0u; by < b_dim_y; by = by + 1u) {
    let brick_id = col_brick_base + by;
    let word_base = brick_id * 128u + local_col_offset;
    var brick_nonempty = 0u;

    for (var half_y = 0u; half_y < 2u; half_y = half_y + 1u) {
      var packed = 0u;
      for (var sub = 0u; sub < 4u; sub = sub + 1u) {
        let y = i32(by * 8u + half_y * 4u + sub);
        var mat = 0u;

        if (y < terrain_top) {
          let depth = terrain_top - 1 - y;
          if (is_ring_glow && depth < 3) {
            if (fx_mode == 2) {
              mat = select(34u, 33u, ring_band > 0.75);
            } else {
              mat = select(32u, 35u, ring_band > 0.78);
            }
            col_fx = col_fx + 1u;
          } else if (is_magma_crack && depth < 2) {
            mat = 34u;
            col_fx = col_fx + 1u;
          } else if (depth == 0) {
            if (on_citadel) {
              mat = select(2u, 1u, (((x / 4u + z / 4u) & 1u) == 0u));
            } else if (terrain_top <= water_level + 1) {
              mat = 6u;
            } else if (f32(terrain_top) > 66.0 * y_scale) {
              mat = 7u;
            } else {
              mat = select(3u, 4u, fine > 0.5);
            }
          } else if (depth < 4) {
            mat = select(5u, 1u, on_citadel);
          } else {
            mat = select(1u, 2u, (y & 7) == 0);
          }
        } else if (y < struct_top) {
          if (is_ring_glow && y >= struct_top - 2) {
            mat = 33u;
            col_fx = col_fx + 1u;
          } else {
            mat = struct_mat;
          }
        } else if (has_tree && y < tree_top) {
          mat = select(13u, 10u, y < terrain_top + 3);
          if (is_ring_glow) {
            mat = 32u;
            col_fx = col_fx + 1u;
          }
        } else if (y < water_level) {
          if (is_ring_glow && y == water_level - 1) {
            mat = 32u;
            col_fx = col_fx + 1u;
          } else {
            mat = select(11u, 12u, (y == water_level - 1) && (fine > 0.72));
          }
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
`,Ua=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
  world_dim: vec4<u32>,
  brick_dim: vec4<u32>,
};

@group(0) @binding(0) var<storage, read> voxels: array<u32>;
@group(0) @binding(1) var<storage, read> brick_occ: array<u32>;
@group(0) @binding(2) var out_image: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(3) var<uniform> u: FrameUniforms;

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
  if (p.x < 0 || p.y < 0 || p.z < 0 || p.x >= wx || p.y >= wy || p.z >= wz) {
    return 0u;
  }
  let bx = u32(p.x) >> 3u;
  let by = u32(p.y) >> 3u;
  let bz = u32(p.z) >> 3u;
  let brick_id = (bz * u.brick_dim.x + bx) * u.brick_dim.y + by;
  if (brick_occ[brick_id] == 0u) {
    return 0u;
  }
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
  if (t_enter >= t_exit) {
    return res;
  }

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
  var next_bound = vec3<f32>(cell) + step_pos_f;
  var t_max = (next_bound - ro) * inv_rd;

  var last_normal = vec3<i32>(0, 1, 0);
  if (t_enter > 0.0) {
    if (tmin.x >= tmin.y && tmin.x >= tmin.z) {
      last_normal = vec3<i32>(-step_dir.x, 0, 0);
    } else if (tmin.y >= tmin.z) {
      last_normal = vec3<i32>(0, -step_dir.y, 0);
    } else {
      last_normal = vec3<i32>(0, 0, -step_dir.z);
    }
  }

  var cur_t = t_enter;
  for (var iter = 0; iter < max_steps; iter = iter + 1) {
    if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) {
      break;
    }
    let b = cell >> vec3<u32>(3u);
    if (!brick_is_solid(b)) {
      let b_bound = vec3<f32>((b + step_pos_i) * 8);
      let bt = (b_bound - ro) * inv_rd;
      let t_jump = min(min(bt.x, bt.y), bt.z);
      if (t_jump >= t_exit) { break; }
      if (bt.x <= bt.y && bt.x <= bt.z) {
        last_normal = vec3<i32>(-step_dir.x, 0, 0);
      } else if (bt.y <= bt.z) {
        last_normal = vec3<i32>(0, -step_dir.y, 0);
      } else {
        last_normal = vec3<i32>(0, 0, -step_dir.z);
      }
      let npos = ro + rd * (t_jump + 0.002);
      cell = vec3<i32>(floor(npos));
      if (cell.x < 0 || cell.y < 0 || cell.z < 0 ||
          cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) {
        break;
      }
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
        cur_t = t_max.x;
        t_max.x = t_max.x + t_delta.x;
        cell.x = cell.x + step_dir.x;
        last_normal = vec3<i32>(-step_dir.x, 0, 0);
      } else {
        cur_t = t_max.z;
        t_max.z = t_max.z + t_delta.z;
        cell.z = cell.z + step_dir.z;
        last_normal = vec3<i32>(0, 0, -step_dir.z);
      }
    } else {
      if (t_max.y < t_max.z) {
        cur_t = t_max.y;
        t_max.y = t_max.y + t_delta.y;
        cell.y = cell.y + step_dir.y;
        last_normal = vec3<i32>(0, -step_dir.y, 0);
      } else {
        cur_t = t_max.z;
        t_max.z = t_max.z + t_delta.z;
        cell.z = cell.z + step_dir.z;
        last_normal = vec3<i32>(0, 0, -step_dir.z);
      }
    }
    if (cur_t > t_exit) { break; }
  }
  return res;
}

fn material_color(mat: u32, p: vec3<i32>) -> vec3<f32> {
  let speck = fract(sin(dot(vec3<f32>(p), vec3<f32>(12.9898, 78.233, 37.719))) * 43758.5453);
  let v = 0.94 + speck * 0.12;
  switch (mat) {
    case 1u:  { return vec3<f32>(0.49, 0.50, 0.53) * v; }
    case 2u:  { return vec3<f32>(0.32, 0.34, 0.39) * v; }
    case 3u:  { return vec3<f32>(0.28, 0.55, 0.24) * v; }
    case 4u:  { return vec3<f32>(0.36, 0.64, 0.26) * v; }
    case 5u:  { return vec3<f32>(0.48, 0.33, 0.21) * v; }
    case 6u:  { return vec3<f32>(0.82, 0.75, 0.52) * v; }
    case 7u:  { return vec3<f32>(0.92, 0.95, 0.98) * v; }
    case 8u:  { return vec3<f32>(0.76, 0.72, 0.65) * v; }
    case 9u:  { return vec3<f32>(0.74, 0.18, 0.20) * v; }
    case 10u: { return vec3<f32>(0.38, 0.24, 0.14) * v; }
    case 11u: { return vec3<f32>(0.10, 0.42, 0.68) * v; }
    case 12u: { return vec3<f32>(0.75, 0.90, 0.98); }
    case 13u: { return vec3<f32>(0.14, 0.38, 0.22) * v; }
    case 32u: { return vec3<f32>(0.15, 0.95, 1.00) * 1.45; }
    case 33u: { return vec3<f32>(1.00, 0.82, 0.22) * 1.45; }
    case 34u: { return vec3<f32>(1.00, 0.34, 0.06) * 1.45; }
    case 35u: { return vec3<f32>(0.88, 0.98, 1.00) * 1.65; }
    default:  { return vec3<f32>(0.8, 0.2, 0.8); }
  }
}

fn voxel_ao(cell: vec3<i32>, n: vec3<i32>) -> f32 {
  let base = cell + n;
  var t1 = select(vec3<i32>(0, 1, 0), vec3<i32>(1, 0, 0), n.y != 0);
  var t2 = select(vec3<i32>(0, 0, 1), vec3<i32>(1, 0, 0), n.z != 0);
  if (n.x != 0) {
    t1 = vec3<i32>(0, 1, 0);
    t2 = vec3<i32>(0, 0, 1);
  }
  var occ = 0;
  if (sample_voxel(base + t1) != 0u) { occ = occ + 1; }
  if (sample_voxel(base - t1) != 0u) { occ = occ + 1; }
  if (sample_voxel(base + t2) != 0u) { occ = occ + 1; }
  if (sample_voxel(base - t2) != 0u) { occ = occ + 1; }
  return 1.0 - f32(occ) * 0.14;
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
  let cam_back = f32(u.world_dim.x) * 0.95;
  let ro = u.cam_pos.xyz
         - forward * cam_back
         + right * (ndc.x * ortho_h * 0.5 * aspect)
         + up * (ndc.y * ortho_h * 0.5);
  let rd = forward;

  let max_dist = f32(u.world_dim.x) * 2.4;
  let hit = trace_world(ro, rd, max_dist, 720);

  let sky = mix(vec3<f32>(0.11, 0.15, 0.24), vec3<f32>(0.28, 0.39, 0.58), clamp(1.0 - uv.y, 0.0, 1.0));
  if (hit.mat == 0u) {
    textureStore(out_image, px, vec4<f32>(sky, 1.0));
    return;
  }

  let albedo = material_color(hit.mat, hit.cell);
  var color = albedo;

  if (hit.mat < 32u) {
    let n = vec3<f32>(hit.normal);
    let sun_a = u.spell_origin.y;
    let sun_dir = normalize(vec3<f32>(cos(sun_a) * 0.72, 0.82, sin(sun_a) * 0.72));
    let ndl = max(dot(n, sun_dir), 0.0);

    var shadow = 1.0;
    if (ndl > 0.01) {
      let shadow_ro = vec3<f32>(hit.cell) + vec3<f32>(0.5) + n * 0.55;
      let sh = trace_world(shadow_ro, sun_dir, 160.0, 180);
      if (sh.mat != 0u) { shadow = 0.34; }
    }

    let ao = voxel_ao(hit.cell, hit.normal);

    var spell_glow = vec3<f32>(0.0);
    let fx_mode = i32(round(u.fx_params.w));
    if (fx_mode > 0) {
      let scale_r = f32(u.world_dim.x) / 512.0;
      let d_ring = abs(length(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.spell_origin.xz) - u.fx_params.y);
      let g = exp(-(d_ring * d_ring) / (950.0 * scale_r)) * u.fx_params.z;
      let glow_col = select(vec3<f32>(0.18, 0.72, 1.0), vec3<f32>(1.0, 0.45, 0.14), fx_mode == 2);
      spell_glow = glow_col * g * (0.45 + 0.55 * max(n.y, 0.0));
    }

    let ambient = mix(vec3<f32>(0.16, 0.19, 0.28), vec3<f32>(0.30, 0.36, 0.48), n.y * 0.5 + 0.5);
    let sun_col = vec3<f32>(1.05, 0.98, 0.86) * ndl * shadow;
    color = albedo * (ambient + sun_col) * ao + albedo * spell_glow;
  }

  color = color / (color + vec3<f32>(0.85));
  color = pow(clamp(color, vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
  textureStore(out_image, px, vec4<f32>(color, 1.0));
}
`,Ga=`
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
`;class ri{constructor(e,a,m,x,f,r,d,p,u){_(this,"canvas");_(this,"adapterName");_(this,"maxStorageMiB");_(this,"availableTiers");_(this,"device");_(this,"context");_(this,"canvasFormat");_(this,"fxPipe");_(this,"renderPipe");_(this,"blitPipe");_(this,"sampler");_(this,"uniformBuf");_(this,"statsBuf");_(this,"statsReadBuf");_(this,"statsZero",new Uint32Array(4));_(this,"statsPending",!1);_(this,"voxelBuf");_(this,"brickBuf");_(this,"outTex");_(this,"fxBindGroup");_(this,"renderBindGroup");_(this,"blitBindGroup");_(this,"texW",0);_(this,"texH",0);_(this,"tierIdx",0);_(this,"fxPresetIdx",0);_(this,"uniformF32",new Float32Array(24));_(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));_(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,totalBricks:65536,totalCells:33554432,vramMiB:32});this.canvas=e,this.device=a,this.context=m,this.canvasFormat=x,this.adapterName=f,this.maxStorageMiB=r,this.availableTiers=$i.filter(g=>g.vramMiB<=r),this.availableTiers.length===0&&(this.availableTiers=[$i[0]]),this.fxPipe=d,this.renderPipe=p,this.blitPipe=u,this.sampler=a.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=a.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=a.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=a.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(e){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const a=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!a)return null;const m=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),x=Math.min(a.limits.maxBufferSize,256*1024*1024),f=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:m,maxBufferSize:x}}),r=e.getContext("webgpu");if(!r)return null;const d=navigator.gpu.getPreferredCanvasFormat();r.configure({device:f,format:d,alphaMode:"opaque"});const p=a.info,u=(p==null?void 0:p.description)||(p==null?void 0:p.device)||(p==null?void 0:p.vendor)||"WebGPU Hardware",g=Math.floor(f.limits.maxStorageBufferBindingSize/(1024*1024)),z=f.createShaderModule({code:Da}),v=f.createShaderModule({code:Ua}),B=f.createShaderModule({code:Ga}),A=f.createComputePipeline({layout:"auto",compute:{module:z,entryPoint:"main"}}),X=f.createComputePipeline({layout:"auto",compute:{module:v,entryPoint:"main"}}),F=f.createRenderPipeline({layout:"auto",vertex:{module:B,entryPoint:"vs"},fragment:{module:B,entryPoint:"fs",targets:[{format:d}]},primitive:{topology:"triangle-list"}});return new ri(e,f,r,d,u,g,A,X,F)}catch(a){return console.warn("[webgpu] Init failed, falling back to WebGL2:",a),null}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return si[this.fxPresetIdx]}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}setTierById(e){const a=this.availableTiers.findIndex(m=>m.id===e);return a<0?!1:(this.setTier(a),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const a=this.tier,m=a.wx>>>3,x=a.wy>>>3,f=a.wz>>>3,r=m*x*f,d=r*512,p=r*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:d,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,totalBricks:r,totalCells:a.wx*a.wy*a.wz,vramMiB:Math.round((d+p)/(1024*1024)*10)/10},this.rebuildBindGroups()}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%si.length,this.fxPreset}setFxPreset(e){const a=si.findIndex(m=>m.id===e);a>=0&&(this.fxPresetIdx=a)}resize(e,a){const m=Math.min(window.devicePixelRatio||1,1.5),x=Math.max(64,Math.floor(e*m)),f=Math.max(64,Math.floor(a*m));x===this.texW&&f===this.texH||(this.texW=x,this.texH=f,this.canvas.width=x,this.canvas.height=f,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.outTex&&this.outTex.destroy(),this.outTex=this.device.createTexture({size:[x,f,1],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.rebuildBindGroups())}rebuildBindGroups(){const e=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.statsBuf}},{binding:3,resource:{buffer:this.uniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:e},{binding:3,resource:{buffer:this.uniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:this.sampler}]})}writeUniforms(e,a,m,x,f,r,d){const p=this.tier,u=this.uniformF32,g=this.uniformU32;u[0]=e.camX,u[1]=e.camY,u[2]=e.camZ,u[3]=e.orthoH,u[4]=e.yaw,u[5]=e.pitch,u[6]=this.texW,u[7]=this.texH,u[8]=a,u[9]=f,u[10]=r,u[11]=d!==void 0?d:this.fxPreset.mode,u[12]=m,u[13]=.65,u[14]=x,u[15]=0,g[16]=p.wx,g[17]=p.wy,g[18]=p.wz,g[19]=p.wx>>>3,g[20]=p.wx>>>3,g[21]=p.wy>>>3,g[22]=p.wz>>>3,g[23]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,96)}renderFrame(e,a,m,x,f,r,d,p){const u=this.tier;this.writeUniforms(e,a,m,x,f,r);const g=this.device.createCommandEncoder(),z=p&&d&&!this.statsPending;if(d){z&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const v=g.beginComputePass();v.setPipeline(this.fxPipe),v.setBindGroup(0,this.fxBindGroup),v.dispatchWorkgroups(u.wx>>>3,1,u.wz>>>3),v.end(),z&&g.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const v=g.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderBindGroup),v.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),v.end()}{const v=this.context.getCurrentTexture().createView(),B=g.beginRenderPass({colorAttachments:[{view:v,loadOp:"clear",clearValue:{r:.11,g:.15,b:.24,a:1},storeOp:"store"}]});B.setPipeline(this.blitPipe),B.setBindGroup(0,this.blitBindGroup),B.draw(3),B.end()}this.device.queue.submit([g.finish()]),z&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const v=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=v[0],this.lastStats.fxVoxels=v[1],this.lastStats.activeBricks=v[2],this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const a=this.tierIdx,m=this.fxPresetIdx;this.fxPresetIdx=0;const x=[`--- WebGPU Compute Brick-DDA Ceiling Bench (${this.texW}×${this.texH}, GPU-fenced) ---`,`Adapter: ${this.adapterName} | Max Storage Buffer: ${this.maxStorageMiB} MiB`];for(let f=0;f<this.availableTiers.length;f++){this.setTier(f);const r=this.tier,d={camX:r.wx*.5,camY:r.wy*.28,camZ:r.wz*.5,orthoH:r.wx*.48,yaw:.7854,pitch:.56};this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(d,1.2,r.wx*.5,r.wz*.5,r.wx*.22,1,1);{const A=this.device.createCommandEncoder(),X=A.beginComputePass();if(X.setPipeline(this.fxPipe),X.setBindGroup(0,this.fxBindGroup),X.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),X.end(),A.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([A.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const F=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=F[0],this.lastStats.fxVoxels=F[1],this.lastStats.activeBricks=F[2],this.statsReadBuf.unmap()}}const p=async(A,X)=>{for(let E=0;E<4;E++){this.writeUniforms(d,E*.016,r.wx*.5,r.wz*.5,40+E*12,1,1);const P=this.device.createCommandEncoder();if(A&1){const O=P.beginComputePass();O.setPipeline(this.fxPipe),O.setBindGroup(0,this.fxBindGroup),O.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),O.end()}if(A&2){const O=P.beginComputePass();O.setPipeline(this.renderPipe),O.setBindGroup(0,this.renderBindGroup),O.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),O.end()}this.device.queue.submit([P.finish()]),await this.device.queue.onSubmittedWorkDone()}const F=[];for(let E=0;E<X;E++){const P=E%30/30;this.writeUniforms({...d,yaw:.7854+P*.4},1+E*.016,r.wx*.5,r.wz*.5,20+P*r.wx*.45,1,1);const O=performance.now(),Z=this.device.createCommandEncoder();if(A&1){const w=Z.beginComputePass();w.setPipeline(this.fxPipe),w.setBindGroup(0,this.fxBindGroup),w.dispatchWorkgroups(r.wx>>>3,1,r.wz>>>3),w.end()}if(A&2){const w=Z.beginComputePass();w.setPipeline(this.renderPipe),w.setBindGroup(0,this.renderBindGroup),w.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),w.end()}this.device.queue.submit([Z.finish()]),await this.device.queue.onSubmittedWorkDone(),F.push(performance.now()-O)}return F.sort((E,P)=>E-P),F[Math.floor(F.length/2)]},u=await p(1,20),g=await p(2,20),z=await p(3,24),v=(this.lastStats.solidVoxels/1e6).toFixed(1),B=`${r.wx}×${r.wy}×${r.wz} (${v}M vox, ${r.vramMiB}MiB): FX=${u.toFixed(2)}ms  Render=${g.toFixed(2)}ms  Full=${z.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,z))} fps)`;x.push(B),console.log("[webgpu-bench]",B),e(x.join(`
`))}return this.setTier(a),this.fxPresetIdx=m,x.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const Wi=new b(.3,.8,.55).normalize(),La=new b(.8,.45,-.25).normalize();function $a(S,e){let a=(S-e)%(Math.PI*2);return a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),a}async function Wa(){const S=document.getElementById("loading"),e=document.getElementById("hud"),a=document.getElementById("drawer"),m=document.getElementById("camera-dock"),x=document.getElementById("stats"),f=document.getElementById("pill-fps"),r=document.getElementById("pill-scene"),d=document.getElementById("pill-mode"),p=document.getElementById("inspect-banner"),u=document.getElementById("inspect-frame"),g=document.getElementById("compass"),z=document.getElementById("compass-needle"),v=document.getElementById("compass-pitch"),B=[0,1,2,3].map(t=>document.getElementById(`c-${t}`)),A=["N","E","S","W"],X=document.getElementById("gpu-canvas"),F=new URLSearchParams(window.location.search),E=F.get("scene"),P=F.get("mode"),O=F.get("tier"),Z=F.get("fx"),w=E!=="mega";S.textContent=w?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const o=w?null:await ri.tryCreate(X);o&&(O&&o.setTierById(O),Z&&o.setFxPreset(Z));const nt=performance.now(),V=await Pa(w?"./courtyard_3d.bin":"./hero_3d.bin"),K=w?null:await Aa("./hero_2d.bin"),rt=performance.now()-nt;S.textContent="Baking static shadows and 8-light atlas…";const D=new Ma({antialias:!1,powerPreference:"high-performance"});D.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),D.setSize(window.innerWidth,window.innerHeight),D.outputColorSpace=Ca,D.autoClear=!1,document.body.appendChild(D.domElement);const dt=D.getContext(),St=dt.getExtension("WEBGL_debug_renderer_info"),q=String(St?dt.getParameter(St.UNMASKED_RENDERER_WEBGL):dt.getParameter(dt.RENDERER)),k=V.meta,I=new b(...k.scene_min),U=new b(...k.scene_max),$=new b().addVectors(I,U).multiplyScalar(.5),wt=Math.max(40,Math.floor((U.x-I.x)/40)*40),vt=Math.max(40,Math.floor((U.z-I.z)/40)*40),Ge=w?1:4,Le=[];for(let t=0;t<Ge;t++)for(let s=0;s<Ge;s++)Le.push([s,t,s*wt,t*vt]);const fs=Le.map(([,,t,s])=>[t,s]);let W=w?1:2;const ms=(t=W)=>w?U.clone():new b(U.x+wt*(t-1),U.y,U.z+vt*(t-1)),ps=(t=W)=>new b().addVectors(I,ms(t)).multiplyScalar(.5),Et=I.clone(),li=ms(2);ps(2);const ci=w?k.lights.map(t=>({...t,pos:[...t.pos]})):k.lights.map((t,s)=>{if(s===0)return{...t,pos:[...t.pos]};const l=fs[s%4];return{...t,pos:[t.pos[0]+l[0],t.pos[1],t.pos[2]+l[1]],radius:t.radius*1.15}}),lt=new Ia(Et,li,Wi),ui=Array.from({length:8},()=>new Ui(0,0,0,1)),di=Array.from({length:8},()=>new Ui(0,0,0,0)),$e={uAmbient:{value:w?.22:.2},uFillDir:{value:La},uFillColor:{value:new b(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Wi},uKeyColor:{value:new b(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:w?.85:1.1},uKeyViewMat:{value:lt.keyViewMat},uKeyOrthoSize:{value:lt.keyOrthoSize},uKeyStaticTex:{value:lt.keyStaticRT.texture},uKeyDynTex:{value:lt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:ui},uLightColor:{value:di},uPlBias:{value:1.15},uPlStaticAtlas:{value:lt.plStaticAtlasRT.texture},uPlDynAtlas:{value:lt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function hi(){return W>1?ci:k.lights}function fi(t){const s=hi();for(let l=0;l<Math.min(8,s.length);l++){const h=s[l],c=.86+.1*Math.sin(t*9+l*1.7)+.06*Math.sin(t*23+l);ui[l].set(h.pos[0],h.pos[1],h.pos[2],h.radius),di[l].set(h.color[0],h.color[1],h.color[2],h.intensity*c)}}fi(0);const re=new oe,Dt=new oe,xs=new oe,We=new oe,gs=new oe,ws=t=>new ee({glslVersion:se,vertexShader:ka,fragmentShader:Ki,uniforms:{...$e,uStride:{value:t}},side:ni}),_e=ws(1),ys=ws(2),vs=ws(4),He=new te,be=new te,Me=new te;be.visible=!1,Me.visible=!1,re.add(He),re.add(be),re.add(Me);const mi=[];for(let t=0;t<Le.length;t++){const[s,l,h,c]=Le[t],i=new te,n=new te,y=new te;i.position.set(h,0,c),n.position.set(h,0,c),y.position.set(h,0,c),i.matrixAutoUpdate=!1,i.updateMatrix(),n.matrixAutoUpdate=!1,n.updateMatrix(),y.matrixAutoUpdate=!1,y.updateMatrix(),He.add(i),be.add(n),Me.add(y),mi.push({gx:s,gz:l,q1:i,q2:n,q4:y});for(const C of V.static1x){const M=new at(C.geometry,_e);if(M.position.set(C.origin[0],C.origin[1],C.origin[2]),M.matrixAutoUpdate=!1,M.updateMatrix(),i.add(M),s<2&&l<2){const T=new at(C.geometry,lt.orthoMat1x);T.position.set(C.origin[0]+h,C.origin[1],C.origin[2]+c),T.matrixAutoUpdate=!1,T.updateMatrix(),xs.add(T)}}for(const C of V.static2x){const M=new at(C.geometry,ys);M.position.set(C.origin[0],C.origin[1],C.origin[2]),M.matrixAutoUpdate=!1,M.updateMatrix(),n.add(M)}for(const C of V.static4x){const M=new at(C.geometry,vs);M.position.set(C.origin[0],C.origin[1],C.origin[2]),M.matrixAutoUpdate=!1,M.updateMatrix(),y.add(M)}}lt.bakeStatic(D,xs,ci,1),xs.clear();const le=new b(...k.lights[0].pos),pi=k.lights[0].radius+40,Ve=[];for(const t of k.spots_100)Ve.push([t[0],t[1],t[2]]);if(!w)for(let t=0;t<900;t++){const s=k.spots_100[t%k.spots_100.length],l=t<100?1+t%3:t%fs.length,[h,c]=fs[l],i=t>=100?(t*37%19-9)*2:0,n=t>=100?(t*53%19-9)*2:0;Ve.push([s[0]+h+i,s[1],s[2]+c+n])}const Tt=[];for(let t=0;t<Ve.length;t++){const s=Ve[t],l=t%V.knights1x.length,h=new b(s[0],s[1],s[2]),c=h.distanceTo(le)<=pi,i=new at(V.knights1x[l][0],_e);i.position.copy(h),i.matrixAutoUpdate=!1,i.updateMatrix(),Dt.add(i);const n=new at(V.knights1x[l][0],lt.orthoMat1x);n.position.copy(h),n.matrixAutoUpdate=!1,n.updateMatrix(),We.add(n);const y=new at(V.knights1x[l][0],lt.pointMat1x);y.position.copy(h),y.matrixAutoUpdate=!1,y.updateMatrix(),y.visible=c,gs.add(y),Tt.push({main:i,key:n,pl:y,arch:l,phase:t*.137,nearFire:c,spot:s})}const ce=[];if(k.sculpted_chars&&V.sculpted.length>0){const t=[];for(let s=0;s<k.sculpted_chars.length;s++){const l=k.sculpted_chars[s];t.push({archIdx:s,pos:l.pos,hover:l.id==="spectral_steed",label:l.label})}if(k.extra_sculpted)for(const s of k.extra_sculpted)t.push({archIdx:s.arch_idx,pos:s.pos,hover:!1,label:s.label});for(const s of t){const l=V.sculpted[s.archIdx];if(!l)continue;const h=new b(...s.pos),c=h.distanceTo(le)<=pi+40,i=new at(l.g1x,_e);i.position.copy(h),i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.updateMatrix(),Dt.add(i);const n=new at(l.g1x,lt.orthoMat1x);n.position.copy(h),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),We.add(n);const y=new at(l.g1x,lt.pointMat1x);y.position.copy(h),y.frustumCulled=!1,y.matrixAutoUpdate=!1,y.updateMatrix(),y.visible=c,gs.add(y),ce.push({main:i,key:n,pl:y,archIdx:s.archIdx,spot:s.pos,hover:s.hover,label:s.label})}}const Ot=new b;for(const t of k.hero_spots)Ot.x+=t[0],Ot.y+=t[1]+.55*k.kh,Ot.z+=t[2];Ot.divideScalar(k.hero_spots.length);const ue=Ea(Ot,le,$e);Dt.add(ue.group),We.add(ue.shadowGroup);const _s=ji();function bs(t,s,l,h,c,i,n,y,C,M,T){const L=new oi;L.setAttribute("position",new pt(_s.position,3)),L.setAttribute("aFaceId",new pt(_s.faceId,1)),L.setIndex(new pt(_s.index,1));const Q=new Float32Array(t*4),H=new Float32Array(t*4);let et=T;const j=()=>(et=et*1664525+1013904223>>>0,et/4294967296);for(let N=0;N<t;N++)Q[N*4]=j()*l.x,Q[N*4+1]=j()*l.y,Q[N*4+2]=j()*l.z,Q[N*4+3]=j(),H[N*4]=y[0],H[N*4+1]=y[1],H[N*4+2]=y[2],H[N*4+3]=C+j()*(M-C);L.setAttribute("aSeed",new ve(Q,4)),L.setAttribute("aColor",new ve(H,4)),L.instanceCount=t;const bt=new b(c,i,n),ot=new ee({glslVersion:se,vertexShader:Ba,fragmentShader:za,uniforms:{uTime:{value:12},uBoxOrigin:{value:s},uBoxSize:{value:l},uVelocity:{value:h},uVoxSize:{value:bt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:ni}),Ht=new at(L,ot);return Ht.frustumCulled=!1,{mesh:Ht,mat:ot,geo:L,baseSize:bt}}const Ms=wt*2+80,Cs=vt*2+80,Pt=bs(24e3,new b(Et.x-20,Et.y,Et.z-20),new b(Ms,440,Cs),new b(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Rt=bs(24e3,new b(Et.x-20,Et.y,Et.z-20),new b(Ms,440,Cs),new b(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),At=bs(1e4,new b(Et.x-40,li.y+40,Et.z-40),new b(Ms,36,Cs),new b(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Dt.add(Pt.mesh),Dt.add(Rt.mesh),Dt.add(At.mesh);const Ct=new Fa,Oe=new oe,Qi=new Ue(-1,1,1,-1,-1,1),xi={value:new Ft(0,0)},gi={value:.234},wi={value:new Ft(window.innerWidth,window.innerHeight)},yi=t=>new ee({glslVersion:se,vertexShader:Ta,fragmentShader:Sa,uniforms:{...$e,uInstOffset:{value:t},uPanPx:xi,uScale:gi,uViewport:wi},depthTest:!1,depthWrite:!1,side:ds}),vi=yi(new b(0,0,0));let de=null,Ut=null;const Ce=[];if(K){de=new at(K.heroStatic,vi),de.frustumCulled=!1,de.renderOrder=0,Oe.add(de),Ut=new at(K.fullStatic,vi),Ut.frustumCulled=!1,Ut.visible=!1,Ut.renderOrder=0,Oe.add(Ut);for(let t=0;t<k.spots_100.length;t++){const s=k.spots_100[t],l=t%K.knights.length,h=yi(new b(s[0],s[1],s[2])),c=new at(K.knights[l][0],h);c.frustumCulled=!1;const i=s[0]+s[1]+s[2];c.renderOrder=10+i,Oe.add(c),Ce.push({mesh:c,mat:h,arch:l,phase:t*.137,spot:s,depth:i})}}let qe=0,ks=0;function Ji(){const t=performance.now(),s=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],l=s[qe%s.length];qe++;const h=new b(le.x+l[0],le.y-1,le.z+l[1]),c=11;let i=0;const n=(y,C)=>{for(const M of y){const T=M.origin[0],L=M.origin[1],Q=M.origin[2],H=16*C;if(h.x+c<T||h.x-c>T+H||h.y+c<L||h.y-c>L+H||h.z+c<Q||h.z-c>Q+H)continue;const et=M.geometry.getAttribute("aPos"),j=M.geometry.getAttribute("aColor"),bt=et.array,ot=j.array;let Ht=!1;for(let N=0;N<et.count;N++){const Mt=T+bt[N*3]*C,kt=L+bt[N*3+1]*C,Zs=Q+bt[N*3+2]*C,js=Mt-h.x,Ie=kt-h.y,Qs=Zs-h.z,Fe=Math.hypot(js,Ie*.7,Qs);if(Fe<c){const Js=Math.round((1-Fe/c)*6.5/C);bt[N*3+1]=Math.max(0,bt[N*3+1]-Js);const Ee=Math.max(0,1-Fe/(c*.55));ot[N*3]=Math.min(255,Math.round(ot[N*3]*.25+Ee*185)),ot[N*3+1]=Math.min(255,Math.round(ot[N*3+1]*.22+Ee*65)),ot[N*3+2]=Math.round(ot[N*3+2]*.2),Ht=!0}}Ht&&(et.needsUpdate=!0,j.needsUpdate=!0,i++)}};n(V.static1x,1),n(V.static2x,2),n(V.static4x,4),ks=performance.now()-t,ue.triggerExplosion(new b(h.x,h.y+5,h.z)),Ct.invalidateCache(),console.log(`[crater] Carved ${i} chunks in ${ks.toFixed(2)} ms`)}const zs=w?125:k.kh*Math.sqrt(2/3)/.3,Bs=w?285:520,_i=()=>w?430:520*Math.max(2,W),ta=()=>w?680:760*Math.max(2,W),ea=w?950:2100,ht=new Ue(-100,100,100,-100,10,6400);let G=!w&&o&&P!=="tri2d"&&P!=="3d"&&P!=="2d"?"gpu":P==="3d"?"3d":P==="2d"&&K?"2d":"tri2d";const R={camX:o?o.tier.wx*.5:256,camY:o?o.tier.wy*.28:36,camZ:o?o.tier.wz*.5:256,orthoH:o?o.tier.wx*.48:245,yaw:.785398,pitch:.56};let ie=R.orthoH,Ss=R.camX,Ts=R.camZ,qt=1.4,ke=0;function bi(){if(!o)return;const t=o.tier;R.camX=t.wx*.5,R.camY=t.wy*.28,R.camZ=t.wz*.5,R.orthoH=t.wx*.48,ie=R.orthoH,Ss=R.camX,Ts=R.camZ,qt=1.1}let Gt=!0,ze=!1,Nt=!w,st=w?Tt.length:100,Xt=8,_t="auto",ft=w?0:2,xt=w?"wide":"hero",Be=!0;const ae=Math.atan(1/Math.SQRT2),sa=.16,ia=1.44;let it=0,gt=0,yt=ae,Kt=!1,Lt=!1,Mi=0,Ps=0,Rs=ae,Ne=0,he=1,Ci=.34;const Xe=w?Bs:zs,Se=new b($.x,I.y+60,$.z),Ke=w?Se:Ot;let J=Xe,zt=Xe;const ut=Ke.clone(),Bt=Ke.clone();let Yt=!1,$t=1,ki=.44,As=Xe,Ye=Xe;const zi=Ke.clone(),Ze=Ke.clone();let fe=12,me=8,Zt="",pe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},ne=!1,tt=0;const je=new cs(.24,.34,.56);function aa(){const t=window.innerWidth/Math.max(1,window.innerHeight),s=1/Math.max(1.2,t),l=Math.min(410,640*s),h=l*.74,c=Math.min(820,1260*s),i=c*.78;return{b1Lo:h,b1Hi:l,b2Lo:i,b2Hi:c}}function xe(){return _t==="1x"?1:_t==="2x"?2:_t==="4x"?4:tt<.5?1:tt<1.5?2:4}function Bi(t,s){He.visible=t===1,be.visible=t===2,Me.visible=t===4;const l=t===4?vs:t===2?ys:_e,h=t===4?lt.orthoMat4x:t===2?lt.orthoMat2x:lt.orthoMat1x,c=W>1?st:Math.min(st,100);for(let i=0;i<c;i++){const n=Tt[i],y=t===4?V.knights4x[n.arch]:t===2?V.knights2x[n.arch]:V.knights1x[n.arch],C=Math.floor(((s/1.6+n.phase)%1+1)%1*y.length)%y.length,M=y[C];n.main.geometry=M,n.main.material=l,n.key.geometry=M,n.key.material=h,n.nearFire&&(n.pl.geometry=M);const T=t>1?Math.round(n.spot[0]/t)*t:n.spot[0],L=t>1?Math.round(n.spot[1]/t)*t:n.spot[1],Q=t>1?Math.round(n.spot[2]/t)*t:n.spot[2];(n.main.position.x!==T||n.main.position.y!==L||n.main.position.z!==Q)&&(n.main.position.set(T,L,Q),n.main.updateMatrix(),n.key.position.set(T,L,Q),n.key.updateMatrix(),n.pl.position.set(T,L,Q),n.pl.updateMatrix())}for(const i of ce){const n=V.sculpted[i.archIdx],y=t===4?n.g4x:t===2?n.g2x:n.g1x;i.main.geometry=y,i.main.material=l,i.key.geometry=y,i.key.material=h,i.pl.visible&&(i.pl.geometry=y);const C=i.hover?Math.round(Math.sin(s*2.2)*2)*t:0,M=t>1?Math.round(i.spot[0]/t)*t:i.spot[0],T=(t>1?Math.round(i.spot[1]/t)*t:i.spot[1])+C,L=t>1?Math.round(i.spot[2]/t)*t:i.spot[2];(i.main.position.x!==M||i.main.position.y!==T||i.main.position.z!==L)&&(i.main.position.set(M,T,L),i.main.updateMatrix(),i.key.position.set(M,T,L),i.key.updateMatrix(),i.pl.position.set(M,T,L),i.pl.updateMatrix())}ue.update(s,0,t),Si(t)}function Si(t){const s=Math.max(1,J/160),l=Math.max(.09,Math.min(1,Math.pow(s,-1.18))),h=Math.max(.12,Math.min(1,Math.pow(s,-1.05))),c=Math.max(.25,Math.min(1,Math.pow(s,-.55))),i=t>=4?1:Rt.baseSize.y;Pt.mat.uniforms.uVoxSize.value.set(Pt.baseSize.x*t,Pt.baseSize.y*t,Pt.baseSize.z*t),Rt.mat.uniforms.uVoxSize.value.set(Rt.baseSize.x*t,i*t,Rt.baseSize.z*t),At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*t,At.baseSize.y*t,At.baseSize.z*t),Pt.mat.uniforms.uAlphaScale.value=h,Rt.mat.uniforms.uAlphaScale.value=l,At.mat.uniforms.uAlphaScale.value=c;const n=(w?.35:1)*(t>=4?.55:t>=2?.78:1);Pt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*n),Rt.geo.instanceCount=Math.round((ft===3?16e3:1e4)*n),At.geo.instanceCount=Math.round((ft===3?8e3:3500)*n)}function mt(){const t=G==="gpu"&&o!==null;X.style.display=t?"block":"none",D.domElement.style.display=t?"none":"block";const s=xe();He.visible=s===1,be.visible=s===2,Me.visible=s===4;for(const c of mi){const i=c.gx<W&&c.gz<W;c.q1.visible=i,c.q2.visible=i,c.q4.visible=i}$e.uLightCount.value=Xt,ue.setVisible(Nt),Ct.quadMat.uniforms.uGridLine.value=ze?.55:0;const l=W>1?st:Math.min(st,Math.min(100,Tt.length));for(let c=0;c<Tt.length;c++){const i=c<l,n=Tt[c];n.main.visible=i,n.key.visible=i,n.pl.visible=i&&n.nearFire;const y=s>1?Math.round(n.spot[0]/s)*s:n.spot[0],C=s>1?Math.round(n.spot[1]/s)*s:n.spot[1],M=s>1?Math.round(n.spot[2]/s)*s:n.spot[2];(n.main.position.x!==y||n.main.position.y!==C||n.main.position.z!==M)&&(n.main.position.set(y,C,M),n.main.updateMatrix(),n.key.position.set(y,C,M),n.key.updateMatrix(),n.pl.position.set(y,C,M),n.pl.updateMatrix()),c<Ce.length&&(Ce[c].mesh.visible=c<Math.min(st,100))}for(const c of ce){const i=s>1?Math.round(c.spot[0]/s)*s:c.spot[0],n=s>1?Math.round(c.spot[1]/s)*s:c.spot[1],y=s>1?Math.round(c.spot[2]/s)*s:c.spot[2];!c.hover&&(c.main.position.x!==i||c.main.position.y!==n||c.main.position.z!==y)&&(c.main.position.set(i,n,y),c.main.updateMatrix(),c.key.position.set(i,n,y),c.key.updateMatrix(),c.pl.position.set(i,n,y),c.pl.updateMatrix())}Pt.mesh.visible=ft===1||ft===3,Rt.mesh.visible=ft===2||ft===3,At.mesh.visible=ft>0;const h=w?.35:1;if(Pt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*h),Rt.geo.instanceCount=Math.round((ft===3?16e3:1e4)*h),At.geo.instanceCount=Math.round((ft===3?8e3:3500)*h),de&&Ut){const c=J>230||xt!=="hero";de.visible=!c,Ut.visible=c}}function na(){const t=window.innerWidth,s=window.innerHeight,l=t/Math.max(1,s),h=J*.5,c=h*l;ht.left=-c,ht.right=c,ht.top=h,ht.bottom=-h,ht.updateProjectionMatrix();const i=Math.cos(yt),n=Math.sin(yt),y=Math.PI*.25-gt,C=new b(Math.cos(y)*i,n,Math.sin(y)*i);ht.position.copy(ut).addScaledVector(C,ea),ht.up.set(0,1,0),ht.lookAt(ut),ht.updateMatrixWorld(!0),wi.value.set(t,s);const M=ut.x-ut.z,T=-ut.x+2*ut.y-ut.z;xi.value.set(-M*17.320508,-T*10);const L=s*Math.sqrt(2/3)/(J*20);gi.value=L}function oa(t){const s=G==="2d"?1:xe(),l=s===4?vs:s===2?ys:_e,h=s===4?lt.orthoMat4x:s===2?lt.orthoMat2x:lt.orthoMat1x,c=W>1?st:Math.min(st,Tt.length);for(let i=0;i<c;i++){const n=Tt[i],y=s===4?V.knights4x[n.arch]:s===2?V.knights2x[n.arch]:V.knights1x[n.arch],C=Math.floor(((t/1.6+n.phase)%1+1)%1*y.length)%y.length,M=y[C];if(n.main.geometry=M,n.main.material=l,n.key.geometry=M,n.key.material=h,n.nearFire&&(n.pl.geometry=M),K&&i<Ce.length){const T=Ce[i];T.mesh.geometry=K.knights[T.arch][C]}}for(const i of ce){const n=V.sculpted[i.archIdx],y=s===4?n.g4x:s===2?n.g2x:n.g1x;if(i.main.geometry=y,i.main.material=l,i.key.geometry=y,i.key.material=h,i.pl.visible&&(i.pl.geometry=y),i.hover){const C=Math.round(Math.sin(t*2.2)*2)*s,M=s>1?Math.round(i.spot[0]/s)*s:i.spot[0],T=(s>1?Math.round(i.spot[1]/s)*s:i.spot[1])+C,L=s>1?Math.round(i.spot[2]/s)*s:i.spot[2];i.main.position.y!==T&&(i.main.position.set(M,T,L),i.main.updateMatrix(),i.key.position.set(M,T,L),i.key.updateMatrix(),i.pl.position.set(M,T,L),i.pl.updateMatrix())}}}function Is(t,s,l,h=!0){const c=G==="2d"?1:xe();l||(oa(t),fi(t),ue.update(t,s,c),Pt.mat.uniforms.uTime.value=t,Rt.mat.uniforms.uTime.value=t,At.mat.uniforms.uTime.value=t),Si(c),na(),l||lt.updateDynamic(D,We,gs,hi()[0],c);const i=window.innerWidth,n=window.innerHeight,y=i/Math.max(1,n);if(G==="tri2d"&&!l){const C=_t==="auto"&&tt>.005&&tt<.995,M=_t==="auto"&&tt>1.005&&tt<1.995;if(C||M){const T=C?1:2,L=C?2:4,Q=C?tt:tt-1;pe=Ct.renderBlended(D,ht,ut,J,y,it,re,Dt,je,T,L,Q,H=>Bi(H,t),i,n),Bi(c,t)}else{const T=Ct.configureForCamera(ht,ut,J,y,it,c)+`|L${Xt}|D${qe}|W${W}`;pe=Ct.render(D,dt,re,Dt,je,T,Gt&&h,i,n)}}else G==="2d"&&!l?(D.setRenderTarget(null),D.setScissorTest(!1),D.setViewport(0,0,i,n),D.setClearColor(je,1),D.clear(!0,!0,!1),D.render(Oe,Qi)):(D.setRenderTarget(null),D.setScissorTest(!1),D.setViewport(0,0,i,n),D.setClearColor(je,1),D.clear(!0,!0,!1),D.render(re,ht),D.render(Dt,ht))}let Te=!1;async function Fs(){if(Te)return;if(Te=!0,G==="gpu"&&o){x.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Zt=await o.runCeilingBench(i=>{Zt=i,x.textContent=`Running WebGPU Compute Ceiling Bench…
${i}`})}finally{Te=!1}return}const t={renderMode:G,useTriCache:Gt,showProps:Nt,nKnights:st,nLights:Xt,lodMode:_t,worldGrid:W,weatherIdx:ft,viewPreset:xt,camSize:J,yaw:gt,pitch:yt,angleIdx:it,lodPos:tt,tgt:ut.clone()},s=w?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],h=[w?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],c=new Uint8Array(4);for(const i of s){G=i.mode,Gt=i.cache,W=i.grid,Nt=!w,st=i.knights,Xt=i.lights,_t=i.lod,tt=i.lod==="4x"?2:i.lod==="2x"?1:0,ft=i.weather,xt=i.view,it=0,gt=0,yt=ae,J=i.view==="mega"?_i():i.view==="wide"?Bs:zs,ut.copy(i.view==="mega"?W>1?ps(W):Se:i.view==="wide"?w?Se:$:Ot),Ct.invalidateCache(),mt();for(let T=0;T<10;T++)Is(fe+T*.016,.016,!1),dt.readPixels(0,0,1,1,dt.RGBA,dt.UNSIGNED_BYTE,c),await new Promise(L=>requestAnimationFrame(L));const n=[];for(let T=0;T<30;T++){const L=performance.now();Is(fe+T*.016,.016,!1),dt.readPixels(0,0,1,1,dt.RGBA,dt.UNSIGNED_BYTE,c),n.push(performance.now()-L),await new Promise(Q=>requestAnimationFrame(Q))}n.sort((T,L)=>T-L);const y=n[Math.floor(n.length/2)],C=n[Math.floor(n.length*.95)],M=`${i.name.padEnd(20)} med=${y.toFixed(2)} ms  p95=${C.toFixed(2)} ms  (${(1e3/Math.max(.01,y)).toFixed(0)} fps)`;h.push(M),console.log("[web-bench]",M),Zt=h.join(`
`),x.textContent=`Running benchmark (${h.length-1}/${s.length})...
${Zt}`}G=t.renderMode,Gt=t.useTriCache,W=t.worldGrid,Nt=t.showProps,st=t.nKnights,Xt=t.nLights,_t=t.lodMode,tt=t.lodPos,ft=t.weatherIdx,xt=t.viewPreset,J=t.camSize,zt=t.camSize,it=t.angleIdx,gt=t.yaw,yt=t.pitch,ut.copy(t.tgt),Bt.copy(t.tgt),Ct.invalidateCache(),mt(),Y(),Te=!1}const Qe=document.getElementById("btn-mode"),Es=document.getElementById("btn-gpu-tier-top"),Ds=document.getElementById("btn-gpu-fx-top"),Ti=document.getElementById("btn-gpu-bench-top"),Us=document.getElementById("btn-gpu-tier"),Gs=document.getElementById("btn-gpu-fx"),Je=document.getElementById("btn-world"),Ls=document.getElementById("btn-turn"),Pe=document.getElementById("btn-cache"),Re=document.getElementById("btn-grid"),Ae=document.getElementById("btn-props"),$s=document.getElementById("btn-crater-quick"),Ws=document.getElementById("btn-view-quick"),ts=document.getElementById("btn-drawer"),Hs=document.getElementById("btn-knights"),es=document.getElementById("btn-lights"),ss=document.getElementById("btn-weather"),Vs=document.getElementById("btn-bench"),ra=document.getElementById("btn-rot-l"),la=document.getElementById("btn-rot-r"),ca=document.getElementById("btn-zoom-in"),ua=document.getElementById("btn-zoom-out");function is(t){a.classList.toggle("collapsed",!t),ts.textContent=t?"Controls ▴":"Controls ▾",ts.classList.toggle("active",t)}function ge(t,s){u.classList.toggle("visible",t),p.classList.toggle("visible",t),v.classList.toggle("visible",t),s&&(p.textContent=s)}function Os(){const t=G==="gpu"?R.yaw-Math.PI*.25:gt,s=G==="gpu"?R.pitch:yt,l=t*180/Math.PI;z.style.transform=`rotate(${-l.toFixed(1)}deg)`;const h=(Math.round(t/(Math.PI*.5))%4+4)%4;for(let i=0;i<4;i++)B[i].classList.toggle("nearest",i===h);const c=Math.round(s*180/Math.PI);v.textContent=`${c}°`}function Y(){const t=G==="gpu"&&o!==null;r.textContent=w?"Scene: Courtyard":"Scene: Mega-Map";const s=t?"⚡ GPU-COMPUTE":G==="tri2d"?"TRI-2D":G==="3d"?"3D":"2D-INST";if(d.textContent=s,d.classList.toggle("gpu-accent",t),Qe.textContent=`Mode: ${s}`,Qe.classList.toggle("active",G==="tri2d"||t),Qe.classList.toggle("gpu-accent",t),Es.style.display=t?"inline-block":"none",Ds.style.display=t?"inline-block":"none",Ti.style.display=t?"inline-block":"none",Us.style.display=t?"inline-block":"none",Gs.style.display=t?"inline-block":"none",t&&o){const i=o.tier,n=o.lastStats.solidVoxels>0?`${(o.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(i.wx*i.wy*i.wz*.403/1e6)}M`;Es.textContent=`${i.wx}×${i.wy}×${i.wz} (${n} Vox)`,Us.textContent=`Volume: ${i.label}`,Ds.textContent=`FX: ${o.fxPreset.label.split(" ")[0]}`,Gs.textContent=`FX: ${o.fxPreset.label}`,$s.textContent="Shockwave!",Vs.textContent="Run GPU Ceiling Bench"}else $s.textContent="Crater!",Vs.textContent="Run A/B Bench";const l=(2.704*W*W).toFixed(1);Je.style.display=w||t?"none":"inline-block",Je.textContent=`World: ${W}x${W} (${l}M)`,Je.classList.toggle("active",W>1),Ls.style.display=t?"none":"inline-block",Ls.textContent=`Turn 90° (${A[it]} ${it*90}°)`,Pe.style.display=t?"none":"inline-block",Pe.textContent=`Cache: ${Gt?"ON":"OFF"}`,Pe.classList.toggle("active",Gt),Re.style.display=t?"none":"inline-block",Re.textContent=`Grid: ${ze?"ON":"OFF"}`,Re.classList.toggle("active",ze),Ae.style.display=t?"none":"inline-block",Ae.textContent=`Props: ${Nt?"ON":"OFF"}`,Ae.classList.toggle("active",Nt);const h=w?Tt.length+ce.length:W>1?st:Math.min(st,100);Hs.textContent=w?`Chars: ${h}`:`Knights: ${h}`,Hs.style.display=w||t?"none":"inline-block",es.style.display=t?"none":"inline-block",es.textContent=`Lights: ${Xt}`,ss.style.display=t?"none":"inline-block",ss.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][ft]}`;const c=t?xt==="mega"?"Full Vista":xt==="wide"?"Citadel":"Close-Up":w?xt==="mega"?"Overview":xt==="wide"?"Arena":"Close-Up":xt==="mega"?"Mega":xt==="wide"?"Wide":"Hero";Ws.textContent=`View: ${c}`,Ws.classList.toggle("active",xt!==(w?"wide":"hero"))}function as(t,s=.46){if(xt=t,G==="gpu"&&o){const l=o.tier;R.camX=l.wx*.5,R.camZ=l.wz*.5,ie=t==="hero"?l.wx*.24:t==="wide"?l.wx*.48:l.wx*.92,Y();return}As=J,Ye=t==="mega"?_i():t==="wide"?Bs:zs,zt=Ye,zi.copy(ut),Ze.copy(t==="mega"?W>1?ps(W):Se:t==="wide"?w?Se:$:Ot),Bt.copy(Ze),$t=0,ki=s,Yt=!0,Y()}function Pi(){const t=["hero","wide","mega"],s=t[(t.indexOf(xt)+1)%t.length];as(s,.48)}function jt(t,s=.36){it=(t%4+4)%4,Ne=it*(Math.PI*.5),Mi=gt,Ps=$a(Ne,gt),Rs=yt,Math.abs(Ps)<.002&&Math.abs(yt-ae)<.002?(gt=Ne,yt=ae,Kt=!1,Lt=!1,he=1,ge(!1),Ct.invalidateCache()):(Kt=!0,Lt=!0,he=0,Ci=s,ge(!0,`Aligning to ${A[it]} (${it*90}°) isometric…`)),Y()}function qs(){const t=[];if(o&&t.push("gpu"),t.push("tri2d","3d"),K&&t.push("2d"),G=t[(t.indexOf(G)+1)%t.length],G==="tri2d"){const s=(Math.round(gt/(Math.PI*.5))%4+4)%4;jt(s,.34)}else Kt=!1,Lt=!1,ge(!1);mt(),Y()}function we(t){if(G==="gpu"&&o){const s=o.tier.wx*1.15;ie=Math.max(48,Math.min(s,ie*t)),xt=ie>o.tier.wx*.68?"mega":ie>o.tier.wx*.34?"wide":"hero",Y();return}Yt=!1,zt=Math.max(60,Math.min(ta(),zt*t)),xt=w?zt>340?"mega":zt>180?"wide":"hero":zt>740?"mega":zt>320?"wide":"hero",Y()}function Ri(t){const s=W>1?ms(W):U;t.x=Math.max(I.x-60,Math.min(s.x+60,t.x)),t.z=Math.max(I.z-60,Math.min(s.z+60,t.z))}function Ns(){o&&(o.cycleTier(),bi(),Y())}function Xs(){o&&(o.cycleFxPreset(),qt=0,Y())}function Ks(){if(G==="gpu"&&o){Ss=R.camX,Ts=R.camZ,qt=0,o.fxPreset.id==="static"&&o.setFxPreset("shockwave"),Y();return}Ji()}r.onclick=()=>{const t=w?"mega":"courtyard";window.location.search=`?scene=${t}`},d.onclick=qs,Qe.onclick=qs,Es.onclick=Ns,Us.onclick=Ns,Ds.onclick=Xs,Gs.onclick=Xs,Ti.onclick=()=>{is(!0),Fs()},Je.onclick=()=>{W=W%Ge+1,Ct.invalidateCache(),mt(),Y()},ts.onclick=()=>is(a.classList.contains("collapsed")),Ls.onclick=()=>jt(it+1,.36),ra.onclick=()=>{G==="gpu"?R.yaw-=Math.PI*.25:jt(it-1,.36)},la.onclick=()=>{G==="gpu"?R.yaw+=Math.PI*.25:jt(it+1,.36)},g.onclick=()=>{G==="gpu"?R.yaw+=Math.PI*.25:jt(it+1,.36)},ca.onclick=()=>we(.76),ua.onclick=()=>we(1.3),Pe.onclick=()=>{Gt=!Gt,Ct.invalidateCache(),Y()},Re.onclick=()=>{ze=!ze,mt(),Y()},Ae.onclick=()=>{Nt=!Nt,mt(),Y()},$s.onclick=Ks,Ws.onclick=Pi,Hs.onclick=()=>{const t=[3,100,200,500,1e3];st=t[(t.indexOf(st)+1)%t.length],st>200&&W<3&&(W=4),mt(),Y()},es.onclick=()=>{const t=[1,4,8];Xt=t[(t.indexOf(Xt)+1)%t.length],mt(),Y()},ss.onclick=()=>{ft=(ft+1)%4,mt(),Y()},Vs.onclick=()=>{is(!0),Fs()};const ct=new Set;window.addEventListener("blur",()=>ct.clear()),window.addEventListener("keyup",t=>ct.delete(t.key.toLowerCase())),window.addEventListener("keydown",t=>{const s=t.key.toLowerCase();ct.add(s),!t.repeat&&(s==="m"?qs():s==="h"?ts.click():s==="t"&&G==="gpu"?Ns():s==="q"?G==="gpu"?R.yaw-=Math.PI*.25:jt(it-1,.36):s==="e"?G==="gpu"?R.yaw+=Math.PI*.25:jt(it+1,.36):s==="c"?Pe.click():s==="b"?Re.click():s==="p"?Ae.click():s==="x"?Ks():s==="1"?(st=3,mt(),Y()):s==="2"?(st=100,mt(),Y()):s==="3"?(st=500,mt(),Y()):s==="4"?(st=1e3,W<3&&(W=4),mt(),Y()):s==="l"?es.click():s==="v"?ss.click():s===" "?(t.preventDefault(),Be=!Be):s==="r"?as("hero",.44):s==="f"?G==="gpu"?Xs():as("wide",.44):s==="g"?as("mega",.48):s==="+"||s==="="?we(.8):(s==="-"||s==="_")&&we(1.25))});const Wt=new Map;let ns=0,Ys=!1;const Ai=t=>{t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("dblclick",()=>{G==="gpu"?Ks():Pi()}),t.addEventListener("pointerdown",l=>{Wt.set(l.pointerId,{x:l.clientX,y:l.clientY,startX:l.clientX,startY:l.clientY,btn:l.button}),t.setPointerCapture(l.pointerId),t.classList.add("dragging"),Wt.size>=2&&(Ys=!0),Lt&&(Lt=!1,ge(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),t.addEventListener("pointermove",l=>{const h=Wt.get(l.pointerId);if(!h)return;const c=l.clientX-h.x,i=l.clientY-h.y;if(h.x=l.clientX,h.y=l.clientY,Wt.size===1&&!Ys){const n=Math.hypot(l.clientX-h.startX,l.clientY-h.startY),y=h.btn===2||l.shiftKey||G==="2d";if(G==="gpu"&&o){if(y){const C=-Math.sin(R.yaw),M=Math.cos(R.yaw),T=Math.cos(R.yaw),L=Math.sin(R.yaw),Q=R.orthoH*.0014;R.camX=Math.max(0,Math.min(o.tier.wx,R.camX-c*C*Q+i*T*Q)),R.camZ=Math.max(0,Math.min(o.tier.wz,R.camZ-c*M*Q+i*L*Q))}else R.yaw=(R.yaw+c*.0065+Math.PI*2)%(Math.PI*2),R.pitch=Math.max(.18,Math.min(1.42,R.pitch+i*.0055));return}if(y){Yt=!1;const C=new b(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),M=new b(-C.z,0,C.x),T=J*.0014;Bt.addScaledVector(C,-c*T),Bt.addScaledVector(M,i*T),Ri(Bt)}else G==="tri2d"&&n>4&&!Kt&&(Kt=!0,ge(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),gt=(gt-c*.0065+Math.PI*2)%(Math.PI*2),yt=Math.max(sa,Math.min(ia,yt+i*.0055))}else if(Wt.size===2){Yt=!1;const n=Array.from(Wt.values()),y=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y);ns>0&&we(ns/Math.max(10,y)),ns=y}});const s=l=>{if(Wt.delete(l.pointerId),Wt.size<2&&(ns=0),Wt.size===0&&(t.classList.remove("dragging"),Ys=!1,Kt&&G==="tri2d")){const h=(Math.round(gt/(Math.PI*.5))%4+4)%4;jt(h,.36)}};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("wheel",l=>{l.preventDefault();const h=Math.exp(Math.max(-120,Math.min(120,l.deltaY))*.0012);we(h)},{passive:!1})};Ai(D.domElement),Ai(X),window.addEventListener("resize",()=>{D.setSize(window.innerWidth,window.innerHeight),Ct.invalidateCache(),o&&o.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>G,hasWebGpu:()=>o!==null,getGpuStats:()=>(o==null?void 0:o.lastStats)??null,getGpuTiers:()=>(o==null?void 0:o.availableTiers)??[],setMode:t=>t==="gpu"&&!o?!1:(G=t,mt(),Y(),!0),setTier:t=>{if(!o)return!1;const s=o.setTierById(t);return s&&(bi(),Y()),s},setFx:t=>{o&&(o.setFxPreset(t),qt=1.2,Y())},setWorldGrid:t=>{W=Math.max(1,Math.min(Ge,t)),mt(),Y()},runBench:()=>Fs()},mt(),Y(),Os(),S.style.display="none",e.style.display="flex",m.style.display="flex",G==="gpu"&&is(!0);let Ii=performance.now();function Fi(t){if(requestAnimationFrame(Fi),Te)return;const s=Math.min(.1,(t-Ii)/1e3);if(Ii=t,me=me*.9+s*1e3*.1,G==="gpu"&&o){const H=(ct.has("d")||ct.has("arrowright")?1:0)-(ct.has("a")||ct.has("arrowleft")?1:0),et=(ct.has("s")||ct.has("arrowdown")?1:0)-(ct.has("w")||ct.has("arrowup")?1:0),j=o.tier;if(H!==0||et!==0){const Ie=-Math.sin(R.yaw),Qs=Math.cos(R.yaw),Fe=Math.cos(R.yaw),Js=Math.sin(R.yaw),Ee=R.orthoH*.85*s;R.camX=Math.max(0,Math.min(j.wx,R.camX+(H*Ie-et*Fe)*Ee)),R.camZ=Math.max(0,Math.min(j.wz,R.camZ+(H*Qs-et*Js)*Ee))}if(R.orthoH+=(ie-R.orthoH)*(1-Math.exp(-14*s)),Be){fe+=s,qt+=s;const Ie=4.2*(j.wx/512);qt>Ie&&(qt=0)}const bt=15+qt*78,ot=ke===0||Be&&o.fxPreset.mode>0,Ht=ke===0||ke%30===0;o.renderFrame(R,fe,Ss,Ts,bt,1,ot,Ht),ke++,Os();const N=Math.round(1e3/Math.max(.1,me));f.textContent=`${N} FPS`;const Mt=o.lastStats,kt=o.getResolution(),Zs=Mt.solidVoxels>0?`${(Mt.solidVoxels/1e6).toFixed(2)}M`:`${(Mt.totalCells*.403/1e6).toFixed(1)}M`,js=Mt.fxVoxels>0?`${(Mt.fxVoxels/1e3).toFixed(0)}k`:"—";ke%30===1&&Y(),x.textContent=`⚡ WEBGPU COMPUTE BRICK-DDA  |  ${N} FPS (${me.toFixed(1)} ms)  |  ${kt.w}×${kt.h}
Volume: ${j.wx}×${j.wy}×${j.wz} (${(Mt.totalCells/1e6).toFixed(1)}M cells)  |  Solid: ${Zs} vox  |  Emissive FX: ${js}
VRAM: ${Mt.vramMiB} MiB (${Mt.activeBricks.toLocaleString()}/${Mt.totalBricks.toLocaleString()} bricks)  |  CPU→GPU: 96 B/frame (0 MB DRAM!)
FX: ${o.fxPreset.label}  |  GPU: ${o.adapterName} (max ${o.maxStorageMiB} MiB)
Drag: Free 360° Orbit  |  WASD/Right-drag: Pan  |  [T] Tier (13.5M→108M)  |  [F] FX  |  [X] Shockwave`+(Zt?`
${Zt}`:"");return}const l=(ct.has("d")||ct.has("arrowright")?1:0)-(ct.has("a")||ct.has("arrowleft")?1:0),h=(ct.has("s")||ct.has("arrowdown")?1:0)-(ct.has("w")||ct.has("arrowup")?1:0);if(l!==0||h!==0){Yt=!1;const H=new b(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),et=new b(-H.z,0,H.x),j=J*.85*s;Bt.addScaledVector(H,l*j),Bt.addScaledVector(et,h*j),Ri(Bt)}const c=xe();if(Yt){$t=Math.min(1,$t+s/Math.max(.05,ki));const H=$t<.5?4*$t*$t*$t:1-Math.pow(-2*$t+2,3)/2;J=As+(Ye-As)*H,ut.lerpVectors(zi,Ze,H),$t>=1&&(J=Ye,ut.copy(Ze),Yt=!1),ne=Yt}else{const H=1-Math.exp(-15*s),et=Math.abs(zt-J),j=ut.distanceTo(Bt);et>.12||j>.06?(J+=(zt-J)*H,ut.lerp(Bt,H),ne=!0):(J=zt,ut.copy(Bt),ne=!1)}if(_t==="1x")tt=0;else if(_t==="2x")tt=1;else if(_t==="4x")tt=2;else{const{b1Lo:H,b1Hi:et,b2Lo:j,b2Hi:bt}=aa();let ot=0;if(J<=H)ot=0;else if(J<et){const kt=(J-H)/Math.max(1,et-H);ot=kt*kt*(3-2*kt)}else if(J<=j)ot=1;else if(J<bt){const kt=(J-j)/Math.max(1,bt-j);ot=1+kt*kt*(3-2*kt)}else ot=2;const Ht=ot<.5?0:ot<1.5?1:2,N=ne?ot:Ht,Mt=ne?18:10;tt+=(N-tt)*(1-Math.exp(-Mt*s)),Math.abs(tt-N)<.008&&(tt=N)}if(xe()!==c&&mt(),Lt){he=Math.min(1,he+s/Math.max(.05,Ci));const H=1-Math.pow(1-he,3);gt=(Mi+Ps*H+Math.PI*2)%(Math.PI*2),yt=Rs+(ae-Rs)*H,he>=1&&(gt=Ne,yt=ae,Lt=!1,Kt=!1,ge(!1),Ct.invalidateCache())}const i=G==="tri2d"&&(Kt||Lt);Be&&!i&&(fe+=s),Is(fe,i?0:s,i,!ne),Os();const n=D.info.render,y=Math.round(1e3/Math.max(.1,me));f.textContent=`${y} FPS`;const C=xe();let M="";if(G==="tri2d")if(i){const H=Math.round(yt*180/Math.PI),et=(Math.round(gt/(Math.PI*.5))%4+4)%4;M=Lt?`3D SNAP-BACK -> ${A[it]} (${it*90}°, pitch ${H}°)`:`3D INSPECT (FROZEN) — nearest ${A[et]}, pitch ${H}°, ${C}x`}else{const H=_t==="auto"&&tt>.005&&tt<.995,et=_t==="auto"&&tt>1.005&&tt<1.995,j=H?`1x->2x BLEND ${Math.round(tt*100)}%`:et?`2x->4x BLEND ${Math.round((tt-1)*100)}%`:Gt?ne?"GLIDING (LIVE)":pe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${pe.staticBakeMs.toFixed(1)} ms`:"LIVE";M=`TRI-2D (${A[it]} ${it*90}°, ${C}x, TriBuf ${pe.texW}x${pe.texH}, ${j})`}else G==="3d"?M=`3D Greedy (${C}x)`:K&&Ut&&(M=`2D Hex Instanced (${Ut.visible?K.fullCount.toLocaleString():K.heroCount.toLocaleString()} static inst)`);const T=w?`${(k.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*W*W).toFixed(1)}M vox (${W}x${W})`,L=w?`${Tt.length} anim + ${ce.length} sculpted`:`${W>1?st:Math.min(st,100)}`,Q=qe>0?`  |  Crater: ${ks.toFixed(1)} ms`:"";x.textContent=`THREE.JS WEBGL2  |  ${y} FPS (${me.toFixed(1)} ms)  |  ${M}
World: ${T}  |  Chars: ${L}  |  GPU: ${q}
Draw calls: ${n.calls}  |  Tris: ${(n.triangles/1e6).toFixed(2)}M  |  Load: ${rt.toFixed(0)} ms${Q}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Zt?`
${Zt}`:"")}requestAnimationFrame(Fi)}Wa().catch(S=>{const e=document.getElementById("loading");e&&(e.textContent=`Error: ${S}`),console.error(S)});
