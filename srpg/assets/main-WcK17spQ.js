var Ro=Object.defineProperty;var Go=(N,e,s)=>e in N?Ro(N,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):N[e]=s;var c=(N,e,s)=>Go(N,typeof e!="symbol"?e+"":e,s);import{B as Aa,a as Te,b as Vr,V as L,S as Ra,I as Ua,c as ds,C as xi,O as Rs,P as Uo,d as Ut,D as vi,e as qr,f as Lo,G as Lt,g as Ho,h as Do,W as Yr,U as Xr,R as Zr,N as bi,i as jr,j as Rt,M as ye,E as Er,k as Wo,l as $t,m as nt,T as Oo,n as $o,o as No,p as Ir,F as Ga,q as Kr,r as Vo,s as qo,t as Yo,L as Xo,u as Ar,v as Zo,w as jo,x as Ko,y as Qo,z as Jo}from"./shaders-O_fiRQwh.js";class Qr{constructor(e){c(this,"dv");c(this,"u8");c(this,"off",0);this.dv=new DataView(e),this.u8=new Uint8Array(e)}u32(){const e=this.dv.getUint32(this.off,!0);return this.off+=4,e}i32(){const e=this.dv.getInt32(this.off,!0);return this.off+=4,e}bytes(e){const s=this.u8.subarray(this.off,this.off+e);return this.off+=e,s}}function gi(N,e){const s=N.u32(),r=[];let u=0;for(let l=0;l<s;l++){const n=N.i32(),h=N.i32(),v=N.i32(),g=N.u32();u+=g;const x=N.bytes(g*16),d=g*4,S=new Uint8Array(d*3),I=new Uint8Array(d),k=new Uint8Array(d*3),P=d>65535?new Uint32Array(g*6):new Uint16Array(g*6);let w=255,y=255,V=255,A=0,O=0,B=0;for(let W=0;W<g;W++){const j=W*16,b=W*4,G=b*3,K=x[j+12],ne=x[j+13],Z=x[j+14],T=x[j+15];for(let F=0;F<4;F++){const C=x[j+F*3],ie=x[j+F*3+1],ze=x[j+F*3+2];S[G+F*3]=C,S[G+F*3+1]=ie,S[G+F*3+2]=ze,C<w&&(w=C),ie<y&&(y=ie),ze<V&&(V=ze),C>A&&(A=C),ie>O&&(O=ie),ze>B&&(B=ze),I[b+F]=K,k[G+F*3]=ne,k[G+F*3+1]=Z,k[G+F*3+2]=T}const M=W*6;P[M]=b,P[M+1]=b+2,P[M+2]=b+1,P[M+3]=b,P[M+4]=b+3,P[M+5]=b+2}const H=new Aa;H.setAttribute("aPos",new Te(S,3,!1)),H.setAttribute("aFaceId",new Te(I,1,!1)),H.setAttribute("aColor",new Te(k,3,!0)),H.setIndex(new Te(P,1)),H.boundingBox=new Vr(new L(w*e,y*e,V*e),new L(A*e,O*e,B*e)),H.boundingSphere=new Ra,H.boundingBox.getBoundingSphere(H.boundingSphere),r.push({origin:[n,h,v],quads:g,geometry:H})}return{chunks:r,totalQuads:u}}function us(N,e){const{chunks:s}=gi(N,e);if(s.length===0){const I=new Aa;return I.boundingSphere=new Ra(new L,1),I}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let r=0,u=0;for(const I of s)r+=I.geometry.getAttribute("aPos").count,u+=I.geometry.getIndex().count;const l=new Float32Array(r*3),n=new Uint8Array(r),h=new Uint8Array(r*3),v=new Uint32Array(u);let g=0,x=0;const d=1/e;for(const I of s){const k=I.origin[0]*d,X=I.origin[1]*d,P=I.origin[2]*d,w=I.geometry.getAttribute("aPos").array,y=I.geometry.getAttribute("aFaceId").array,V=I.geometry.getAttribute("aColor").array,A=I.geometry.getIndex().array,O=y.length;for(let B=0;B<O;B++)l[(g+B)*3]=w[B*3]+k,l[(g+B)*3+1]=w[B*3+1]+X,l[(g+B)*3+2]=w[B*3+2]+P,n[g+B]=y[B],h[(g+B)*3]=V[B*3],h[(g+B)*3+1]=V[B*3+1],h[(g+B)*3+2]=V[B*3+2];for(let B=0;B<A.length;B++)v[x+B]=A[B]+g;g+=O,x+=A.length,I.geometry.dispose()}const S=new Aa;return S.setAttribute("aPos",new Te(l,3,!1)),S.setAttribute("aFaceId",new Te(n,1,!1)),S.setAttribute("aColor",new Te(h,3,!0)),S.setIndex(new Te(v,1)),S.boundingBox=new Vr(new L(-40,0,-40),new L(40,80,40)),S.boundingSphere=new Ra(new L(0,36,0),64),S}async function Jr(N){const e=await fetch(`${N}.gz`);if(e.ok){const r=await e.arrayBuffer(),u=new Uint8Array(r);if(u.length>=2&&u[0]===31&&u[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),n=new Response(r).body.pipeThrough(l);return await new Response(n).arrayBuffer()}return r}const s=await fetch(N);if(!s.ok)throw new Error(`Failed to fetch ${N}: ${s.status}`);return await s.arrayBuffer()}async function en(N){const e=await Jr(N),s=new Qr(e),r=s.u32(),u=s.bytes(r),l=(4-r%4)%4;s.off+=l;const n=JSON.parse(new TextDecoder().decode(u)),h=gi(s,1),v=gi(s,2),g=!!n.has_4x,x=g?gi(s,4):{chunks:v.chunks,totalQuads:v.totalQuads},d=s.u32(),S=[],I=[],k=[];for(let P=0;P<d;P++){const w=s.u32(),y=[],V=[],A=[];for(let O=0;O<w;O++){y.push(us(s,1));const B=us(s,2);V.push(B),A.push(g?us(s,4):B)}S.push(y),I.push(V),k.push(A)}const X=[];if(n.sculpted_chars&&n.sculpted_chars.length>0&&s.off<e.byteLength){const P=s.u32();for(let w=0;w<P;w++){const y=us(s,1),V=us(s,2),A=us(s,4);X.push({g1x:y,g2x:V,g4x:A})}}return{meta:n,static1x:h.chunks,static2x:v.chunks,static4x:x.chunks,knights1x:S,knights2x:I,knights4x:k,sculpted:X,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:v.chunks.length,quads2x:v.totalQuads,chunks4x:x.chunks.length,quads4x:x.totalQuads,bytes3d:e.byteLength}}}function tn(){const N=17.320508,e=10,s=20,r=[0,0],u=[0,s],l=[N,e],n=[N,-e],h=[0,-s],v=[-N,-e],g=[-N,e],x=[r,l,u,g,r,l,n,h,r,h,v,g],d=[0,0,0,0,1,1,1,1,3,3,3,3],S=new Float32Array(24);for(let k=0;k<12;k++)S[k*2]=x[k][0],S[k*2+1]=x[k][1];const I=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:S,faceIds:new Float32Array(d),indices:I}}const Pa=tn();function Fa(N){const e=N.u32(),s=N.bytes(e*12),r=new DataView(s.buffer,s.byteOffset,s.byteLength),u=new Int16Array(e*4),l=new Uint8Array(e*4);for(let h=0;h<e;h++){const v=h*12,g=h*4;u[g]=r.getInt16(v,!0),u[g+1]=r.getInt16(v+2,!0),u[g+2]=r.getInt16(v+4,!0),u[g+3]=r.getUint16(v+6,!0),l[g]=s[v+8],l[g+1]=s[v+9],l[g+2]=s[v+10],l[g+3]=s[v+11]}const n=new Ua;return n.setAttribute("aStampPos",new Te(Pa.stampPos,2)),n.setAttribute("aFaceId",new Te(Pa.faceIds,1)),n.setIndex(new Te(Pa.indices,1)),n.setAttribute("aVoxel",new ds(u,4,!1)),n.setAttribute("aColor",new ds(l,4,!0)),n.instanceCount=e,{geo:n,count:e}}async function sn(N){const e=await Jr(N),s=new Qr(e),r=Fa(s),u=Fa(s),l=s.u32(),n=[];for(let h=0;h<l;h++){const v=s.u32(),g=[];for(let x=0;x<v;x++)g.push(Fa(s).geo);n.push(g)}return{heroStatic:r.geo,fullStatic:u.geo,heroCount:r.count,fullCount:u.count,knights:n,bytes2d:e.byteLength}}const _i=2048,mi=1024,rt=256,xt=128,Rr=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Gr=[new L(0,1,0),new L(0,1,0),new L(0,0,-1),new L(0,0,1),new L(0,1,0),new L(0,1,0)];function pi(N,e){const s=new Yr(N,e,{minFilter:bi,magFilter:bi,format:Zr,type:Xr,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=jr,s}class an{constructor(e,s,r){c(this,"keyStaticRT");c(this,"keyDynRT");c(this,"plStaticAtlasRT");c(this,"plDynAtlasRT");c(this,"keyCam");c(this,"keyOrthoSize");c(this,"keyViewMat");c(this,"plCam");c(this,"orthoMat1x");c(this,"orthoMat2x");c(this,"orthoMat4x");c(this,"pointMat1x");c(this,"pointMat2x");c(this,"pointMat4x");c(this,"clearColor",new xi(1,1,0));this.keyStaticRT=pi(_i,_i),this.keyDynRT=pi(mi,mi),this.plStaticAtlasRT=pi(rt*8,rt*6),this.plDynAtlasRT=pi(xt*6,xt);const u=new L().addVectors(e,s).multiplyScalar(.5),l=new L().subVectors(s,e);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const n=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Rs(-n,n,n,-n,10,h*2.6),this.keyCam.position.copy(u).addScaledVector(r,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(u),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Uo(90,1,1,220);const v=x=>new Ut({glslVersion:Lt,vertexShader:Lo,fragmentShader:qr,uniforms:{uStride:{value:x}},side:vi}),g=x=>new Ut({glslVersion:Lt,vertexShader:Do,fragmentShader:Ho,uniforms:{uStride:{value:x},uLightOrigin:{value:new L}},side:vi});this.orthoMat1x=v(1),this.orthoMat2x=v(2),this.orthoMat4x=v(4),this.pointMat1x=g(1),this.pointMat2x=g(2),this.pointMat4x=g(4)}bakeStatic(e,s,r,u=1){const l=performance.now(),n=e.getClearColor(new xi),h=e.getClearAlpha();s.overrideMaterial=u===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,_i,_i),this.keyStaticRT.scissorTest=!1,e.setRenderTarget(this.keyStaticRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const v=u===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=v,this.plStaticAtlasRT.viewport.set(0,0,rt*8,rt*6),this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(this.plStaticAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1);for(let g=0;g<Math.min(8,r.length);g++){const x=r[g],d=new L(x.pos[0],x.pos[1],x.pos[2]);v.uniforms.uLightOrigin.value.copy(d),this.plCam.far=x.radius+8,this.plCam.updateProjectionMatrix();for(let S=0;S<6;S++){this.plCam.position.copy(d),this.plCam.up.copy(Gr[S]),this.plCam.lookAt(d.clone().add(Rr[S])),this.plCam.updateMatrixWorld(!0);const I=g*rt,k=S*rt;this.plStaticAtlasRT.viewport.set(I,k,rt,rt),this.plStaticAtlasRT.scissor.set(I,k,rt,rt),this.plStaticAtlasRT.scissorTest=!0,e.setRenderTarget(this.plStaticAtlasRT),e.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(n,h),performance.now()-l}updateDynamic(e,s,r,u,l){const n=e.getClearColor(new xi),h=e.getClearAlpha();this.keyDynRT.viewport.set(0,0,mi,mi),this.keyDynRT.scissorTest=!1,e.setRenderTarget(this.keyDynRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const v=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,g=new L(u.pos[0],u.pos[1],u.pos[2]);v.uniforms.uLightOrigin.value.copy(g),r.overrideMaterial=v,this.plDynAtlasRT.viewport.set(0,0,xt*6,xt),this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(this.plDynAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),this.plCam.far=u.radius+8,this.plCam.updateProjectionMatrix();for(let x=0;x<6;x++){this.plCam.position.copy(g),this.plCam.up.copy(Gr[x]),this.plCam.lookAt(g.clone().add(Rr[x])),this.plCam.updateMatrixWorld(!0);const d=x*xt;this.plDynAtlasRT.viewport.set(d,0,xt,xt),this.plDynAtlasRT.scissor.set(d,0,xt,xt),this.plDynAtlasRT.scissorTest=!0,e.setRenderTarget(this.plDynAtlasRT),e.render(r,this.plCam)}r.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(n,h)}}const It=Math.SQRT2,At=Math.sqrt(6);class rn{constructor(){c(this,"staticTriRT");c(this,"triRT");c(this,"blendTriRT");c(this,"triCam",new Rs(-100,100,100,-100,10,2500));c(this,"quadScene",new $t);c(this,"quadCam",new Rs(-1,1,1,-1,0,1));c(this,"quadMat");c(this,"lastCacheKey","");c(this,"texW",64);c(this,"texH",64);c(this,"blendTexW",64);c(this,"blendTexH",64);c(this,"lastStaticBakeMs",0);c(this,"uCenter",0);c(this,"vCenter",0);c(this,"uHalf",10);c(this,"vHalf",10);c(this,"c0",0);c(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new Ut({glslVersion:Lt,vertexShader:$o,fragmentShader:Oo,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new nt},uLatticeHalf:{value:new nt},uGridOrigin:{value:new nt},uTexSize:{value:new nt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new nt},uLatticeHalfB:{value:new nt},uGridOriginB:{value:new nt},uTexSizeB:{value:new nt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const e=new ye(new No(2,2),this.quadMat);e.frustumCulled=!1,this.quadScene.add(e)}makeRT(e,s){return new Yr(e,s,{minFilter:bi,magFilter:bi,format:Zr,type:Xr,colorSpace:jr,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(e,s){e===this.texW&&s===this.texH||(this.texW=e,this.texH=s,this.staticTriRT.setSize(e,s),this.triRT.setSize(e,s),this.lastCacheKey="")}configureForCamera(e,s,r,u,l,n){const h=e.matrixWorld.elements,v=new L(h[0],h[1],h[2]).normalize(),g=new L(h[4],h[5],h[6]).normalize(),x=r*.5,d=x*u;this.uCenter=s.dot(v)*It/n,this.vCenter=s.dot(g)*At/n,this.uHalf=d*It/n,this.vHalf=x*At/n,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const S=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const I=Math.ceil(this.vCenter+this.vHalf)+2,k=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,X=Math.max(4,S-this.c0),P=Math.max(4,I-this.r0),w=Math.min(k?2048:4096,X*3),y=Math.min(k?1024:2048,P);this.ensureSize(w,y);const V=this.c0-1/6,A=V+w/3,O=this.r0-.5,B=O+y;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(V-this.uCenter)*n/It,this.triCam.right=(A-this.uCenter)*n/It,this.triCam.bottom=(O-this.vCenter)*n/At,this.triCam.top=(B-this.vCenter)*n/At,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${n}`}render(e,s,r,u,l,n,h,v,g){let x=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(n!==this.lastCacheKey){const I=performance.now();e.setRenderTarget(this.staticTriRT),e.setClearColor(l,1),e.clear(!0,!0,!1),e.render(r,this.triCam),this.lastStaticBakeMs=performance.now()-I,this.lastCacheKey=n,e.setRenderTarget(this.triRT),e.clear(!0,!0,!1)}else x=!0;const d=e.properties.get(this.staticTriRT),S=e.properties.get(this.triRT);d.__webglFramebuffer&&S.__webglFramebuffer&&(e.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,d.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,S.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),e.setRenderTarget(this.triRT),e.render(u,this.triCam)}else e.setRenderTarget(this.triRT),e.setClearColor(l,1),e.clear(!0,!0,!1),e.render(r,this.triCam),e.render(u,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,v,g),e.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:x,staticBakeMs:this.lastStaticBakeMs}}renderBlended(e,s,r,u,l,n,h,v,g,x,d,S,I,k,X){I(x),this.configureForCamera(s,r,u,l,n,x),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,e.setRenderTarget(this.triRT),e.setClearColor(g,1),e.clear(!0,!0,!1),e.render(h,this.triCam),e.render(v,this.triCam);const P=this.texW,w=this.texH;I(d);const y=s.matrixWorld.elements,V=new L(y[0],y[1],y[2]).normalize(),A=new L(y[4],y[5],y[6]).normalize(),O=u*.5,B=O*l,H=r.dot(V)*It/d,W=r.dot(A)*At/d,j=B*It/d,b=O*At/d,G=Math.floor(H-j)-2,K=Math.ceil(H+j)+2,ne=Math.floor(W-b)-2,Z=Math.ceil(W+b)+2,T=Math.min(4096,Math.max(4,K-G)*3),M=Math.min(2048,Math.max(4,Z-ne));(T!==this.blendTexW||M!==this.blendTexH)&&(this.blendTexW=T,this.blendTexH=M,this.blendTriRT.setSize(T,M));const F=G-1/6,C=F+T/3,ie=ne-.5,ze=ie+M;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(F-H)*d/It,this.triCam.right=(C-H)*d/It,this.triCam.bottom=(ie-W)*d/At,this.triCam.top=(ze-W)*d/At,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,T,M),this.blendTriRT.scissorTest=!1,e.setRenderTarget(this.blendTriRT),e.setClearColor(g,1),e.clear(!0,!0,!1),e.render(h,this.triCam),e.render(v,this.triCam),this.quadMat.uniforms.uLodMix.value=S,this.quadMat.uniforms.uLatticeCenterB.value.set(H,W),this.quadMat.uniforms.uLatticeHalfB.value.set(j,b),this.quadMat.uniforms.uGridOriginB.value.set(G,ne),this.quadMat.uniforms.uTexSizeB.value.set(T,M),e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,k,X),e.render(this.quadScene,this.quadCam),{texW:P,texH:w,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function eo(){const N=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],e=new Float32Array(72),s=new Float32Array(24),r=new Uint16Array(36);let u=0,l=0;for(const n of N){const h=u;for(const v of n.v)e[u*3]=v[0],e[u*3+1]=v[1],e[u*3+2]=v[2],s[u]=n.fid,u++;r[l++]=h,r[l++]=h+1,r[l++]=h+2,r[l++]=h,r[l++]=h+2,r[l++]=h+3}return{position:e,faceId:s,index:r}}function Fs(N,e=.68){const s=[],r=[],u=new Set;for(const h of N){const v=Math.max(1,Math.ceil(h.sx/e)),g=Math.max(1,Math.ceil(h.sy/e)),x=Math.max(1,Math.ceil(h.sz/e));for(let d=0;d<v;d++)for(let S=0;S<g;S++)for(let I=0;I<x;I++){if(!(d===0||d===v-1||S===0||S===g-1||I===0||I===x-1))continue;const X=h.x+(d+.5)/v*h.sx,P=h.y+(S+.5)/g*h.sy,w=h.z+(I+.5)/x*h.sz,y=`${Math.round(X*2)},${Math.round(P*2)},${Math.round(w*2)}`;u.has(y)||(u.add(y),s.push(X,P,w),r.push(h.r,h.g,h.b))}}const l=eo(),n=new Ua;return n.setAttribute("position",new Te(l.position,3)),n.setAttribute("aFaceId",new Te(l.faceId,1)),n.setIndex(new Te(l.index,1)),n.setAttribute("aVoxelLocal",new ds(new Float32Array(s),3)),n.setAttribute("aVoxelColor",new ds(new Float32Array(r),3)),n.instanceCount=s.length/3,n}function on(N,e,s){const r=new Rt,u=new Rt,l=Z=>{const T={value:new L},M={value:new Ir},F={value:1},C={value:1},ie=new Ut({glslVersion:Lt,vertexShader:Vo,fragmentShader:Kr,uniforms:{...s,uPropPos:T,uPropRot:M,uPropScale:F,uVoxSize:C,uEmissive:{value:Z}},side:Ga}),ze=new Ut({glslVersion:Lt,vertexShader:qo,fragmentShader:qr,uniforms:{uPropPos:T,uPropRot:M,uPropScale:F,uVoxSize:C},side:vi});return{mainMat:ie,shadowMat:ze,posU:T,rotU:M,scaleU:F,voxSizeU:C}},n=Fs([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=l(1),v=new ye(n,h.mainMat),g=new ye(n,h.shadowMat);v.frustumCulled=!1,g.frustumCulled=!1;const x=new L(N.x+26,N.y+42,N.z-22);r.add(v),u.add(g);const d=Fs([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),S=l(1),I=new ye(d,S.mainMat),k=new ye(d,S.shadowMat);I.frustumCulled=!1,k.frustumCulled=!1;const X=new L(e.x-10,e.y+18,e.z+10);r.add(I),u.add(k);const P=Fs([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),w=l(0),y=new ye(P,w.mainMat);y.frustumCulled=!1,y.visible=!1,r.add(y);const V=Fs([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),A=Fs([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),O=[];for(let Z=0;Z<24;Z++){const T=Z%3===0,M=l(T?0:1),F=new ye(T?A:V,M.mainMat);F.frustumCulled=!1,F.visible=!1,r.add(F),O.push({mesh:F,mats:M,pos:new L,vel:new L,rot:new Er,rotVel:new L})}let B=99;const H=new Er,W=new Wo,j=new Ir;function b(Z,T,M,F){H.set(T,M,F),W.makeRotationFromEuler(H),j.setFromMatrix4(W),Z.value.copy(j)}function G(Z){B=0,w.posU.value.copy(Z),y.visible=!0;for(let T=0;T<O.length;T++){const M=O[T],F=T/O.length*Math.PI*2+T%5*.2,C=16+T%7*5;M.pos.copy(Z),M.mats.posU.value.copy(Z),M.mesh.visible=!0,M.vel.set(Math.cos(F)*C,22+T%6*7,Math.sin(F)*C),M.rot.set(0,0,0),M.rotVel.set(3+T%4,2+T%5,4-T%3)}}function K(Z,T,M){if(h.posU.value.set(x.x+Math.cos(Z*.35)*14,x.y+Math.sin(Z*1.8)*3,x.z+Math.sin(Z*.35)*14),b(h.rotU,Math.sin(Z*1.4)*.08,Z*.55,Math.cos(Z*1.1)*.06),h.voxSizeU.value=M,S.posU.value.set(X.x,X.y+Math.sin(Z*2.2)*3.5,X.z),b(S.rotU,Z*.9,Z*1.35,Z*.65),S.voxSizeU.value=M,B<2.2){B+=T;const F=B<.45?.5+B*3.8:Math.max(.1,2.2-(B-.45)*2.6);y.visible=B<1.25,w.scaleU.value=F,w.voxSizeU.value=M,b(w.rotU,B*3.2,B*4.7,B*2.1);for(const C of O)C.vel.y-=55*T,C.pos.addScaledVector(C.vel,T),C.mats.posU.value.copy(C.pos),C.rot.x+=C.rotVel.x*T,C.rot.y+=C.rotVel.y*T,C.rot.z+=C.rotVel.z*T,b(C.mats.rotU,C.rot.x,C.rot.y,C.rot.z),C.mats.scaleU.value=Math.max(.4,1-B/2.6),C.mats.voxSizeU.value=M;if(B>=2.2){y.visible=!1;for(const C of O)C.mesh.visible=!1}}}function ne(Z){r.visible=Z,u.visible=Z}return{group:r,shadowGroup:u,update:K,triggerExplosion:G,setVisible:ne}}const Ea=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Gt=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],ot=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],nn={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},ln=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","🌀 ROLL","🧗 MANTLE","🏊 SWIM"],cn=1,un=2,dn=4,fn=8,Ur=16,hn=32,_n=64,Lr=128,Hr=256,Dr={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class La{constructor(e,s){c(this,"e");c(this,"handle");c(this,"overlayPtr");c(this,"terrainPtr");c(this,"unitsPtr");c(this,"hudPtr");c(this,"assetMetaPtr");c(this,"assetMetaLen",0);c(this,"instOutPtr");c(this,"sumOutPtr");c(this,"lightsOutPtr");c(this,"evOutPtr");c(this,"impactOutPtr");c(this,"tlMetaPtr");this.e=e,typeof e.__wasm_call_ctors=="function"&&e.__wasm_call_ctors(),this.handle=e.sim_create(s),this.overlayPtr=e.blood_alloc(256,16)>>>0,this.terrainPtr=e.blood_alloc(1024,16)>>>0,this.unitsPtr=e.blood_alloc(512*4,16)>>>0,this.hudPtr=e.blood_alloc(128,16)>>>0,this.assetMetaPtr=e.blood_alloc(320*4,16)>>>0,this.instOutPtr=e.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=e.blood_alloc(16,16)>>>0,this.lightsOutPtr=e.blood_alloc(512,16)>>>0,this.evOutPtr=e.blood_alloc(256,16)>>>0,this.impactOutPtr=e.blood_alloc(768,16)>>>0,this.tlMetaPtr=e.blood_alloc(640*4,16)>>>0}static async tryLoad(e,s=0){try{const r=await fetch(e);if(!r.ok)return null;const u=await r.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(u,{}),n=l.exports;return!n.sim_create||!n.blood_alloc||!n.sim_step?null:new La(n,s)}catch(r){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",r),null}}uploadAssetMeta(e){const s=Math.min(80,e.length),r=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,s*4);for(let u=0;u<s;u++){const l=e[u];r[u*4+0]=l.voxelOffset>>>0,r[u*4+1]=l.voxelCount>>>0,r[u*4+2]=l.originX>>>0,r[u*4+3]=l.originZ>>>0}this.assetMetaLen=s*4}reset(e){this.e.sim_reset(this.handle,e)}step(e,s,r,u=0){return this.e.sim_step(this.handle,e,s,r,u|0)|0}selectHero(e){return this.e.sim_select_hero(this.handle,e|0)!==0}setStrategy(e,s){return this.e.sim_set_strategy(this.handle,e|0,s|0)!==0}startAction(e,s,r=-1,u=!1){return this.e.sim_start_action(this.handle,e,s,r|0,u?1:0)!==0}castMagic(e,s,r){return this.e.sim_cast_magic(this.handle,e|0,s,r)!==0}castBlast(e,s,r,u){const l=this.e.sim_cast_blast(this.handle,e,s,r,u|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(e,s=0){this.e.sim_set_sandbox(this.handle,e?1:0,s|0)}setSandboxRealtime(e){this.e.sim_set_sandbox_realtime(this.handle,e?1:0)}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(e){this.e.sim_set_tuning(this.handle,e.moveSpeed,e.sprintMult,e.jumpForce,e.gravity,e.accelGround,e.dashSpeed,e.climbSpeed,e.windupScale)}readTimelineMeta(){const e=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(e<=0)return[];const s=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,e*4),r=[];for(let u=0;u<e;u++){const l=u*4;r.push({idx:u,round:Math.round(s[l+0]),elapsedS:s[l+1],eventTag:Math.round(s[l+2]),selectedIdx:Math.round(s[l+3])})}return r}scrubTimeline(e){return this.e.sim_scrub_timeline(this.handle,e|0)|0}rewindToTimeline(e){return this.e.sim_rewind_to_timeline(this.handle,e|0)!==0}drainImpacts(){const e=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(e<=0)return[];const s=new Float32Array(this.e.memory.buffer,this.impactOutPtr,e*8),r=[];for(let u=0;u<e;u++){const l=u*8;r.push({cx:s[l+0],cy:s[l+1],cz:s[l+2],dirX:s[l+3],dirZ:s[l+4],radius:s[l+5],elemCode:Math.round(s[l+6]),kind:Math.round(s[l+7])})}return r}packGpuInstances(e,s,r,u,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const n=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,e>>>0,s>>>0,r>>>0,u>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,v=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,n*8),count:n,maxVox:v[1]||128,totalVox:v[2]||0}}packGpuLights(e,s,r){return this.e.sim_pack_lights(e>>>0,s>>>0,r,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const e=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(e<=0)return[];const s=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),r=[];for(let u=0;u<e;u++)r.push({cx:s[u*4],cz:s[u*4+1],radius:s[u*4+2],isTower:s[u*4+3]>.5});return r}drainBlasts(){const e=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(e<=0)return[];const s=new Float32Array(this.e.memory.buffer,this.evOutPtr,e*4),r=[];for(let u=0;u<e;u++)r.push({cx:s[u*4],cz:s[u*4+1],radius:s[u*4+2],elemCode:Math.round(s[u*4+3])});return r}readPackedGpuBuffer(e){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const s=this.e.memory.buffer,r=new Uint32Array(s,this.overlayPtr,64);e.set(r,0);const u=new Uint8Array(s,this.terrainPtr,1024);for(let l=0;l<256;l++)e[64+l]=(u[l*4+0]|u[l*4+1]<<8|u[l*4+2]<<16|u[l*4+3]<<24)>>>0}readUnits(){const e=this.e.sim_read_units(this.handle,this.unitsPtr,512),s=new Float32Array(this.e.memory.buffer,this.unitsPtr,e*16),r=[];for(let u=0;u<e;u++){const l=u*16,n=Math.round(s[l+14]),h=n>=100;r.push({posX:s[l+0],posZ:s[l+1],facingAngle:s[l+2],team:Math.round(s[l+3]),role:Math.round(s[l+4]),chp:Math.round(s[l+5]),mhp:Math.round(s[l+6]),alive:s[l+7]>.5,castRem:s[l+8],castTotal:s[l+9],castElem:Math.round(s[l+10]),maxHp:Math.round(s[l+11]),turnStamLeft:s[l+12],turnStamMax:s[l+13],isSubunit:h,commanderIdx:h?n-100:-1,cmdRating:h?0:n,strategy:Math.round(s[l+15])})}return r}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,31);const e=new Int32Array(this.e.memory.buffer,this.hudPtr,31);return{round:e[0],timeLeftMs:e[1],timeMaxMs:e[2],sandCharges:e[3],sandMax:e[4],selectedIdx:e[5],aliveHeroes:e[6],aliveEnemies:e[7],timeFlowing:e[8]!==0,activeCastRemMs:e[9],collapsedMask:e[10]>>>0,checkpointCount:e[11],activeProjectiles:e[12],activeEnemyCasts:e[13],activeCastTotalMs:e[14],activeRole:e[15],activeMoveState:e[16],activeStamina:e[17],activeAltY:e[18],activeSide:e[19],activeTurnStamMs:e[20],activeTurnStamMaxMs:e[21],activeGuardState:e[22],lastCombatEvent:e[23],combatEventSeq:e[24],parryCount:e[25],evadeCount:e[26],guardBlockCount:e[27],sandboxMode:e[28]!==0,timelineLen:e[29],replayFrameIdx:e[30]}}}const Wr=[{id:"512",label:"512×256×512 (67M · Mobile)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×192×768 (113M · Fine 1.5×)",wx:768,wy:192,wz:768,vramMiB:108},{id:"1024",label:"1024×256×1024 (268M · Ultra 2×)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ia=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Es=["Day","Dusk","Night","Dawn"],Is=["OFF","Rain","Snow","Embers"],As=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function mn(N){try{const e=await fetch(N);if(!e.ok)return null;let s;if(N.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const B=new DecompressionStream("gzip");s=await new Response(e.body.pipeThrough(B)).arrayBuffer()}else s=await e.arrayBuffer();const r=new DataView(s),u=new Uint8Array(s);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const l=r.getUint32(8,!0),n=r.getUint32(12,!0),h=r.getUint32(16,!0),v=r.getUint32(20,!0),g=r.getUint32(24,!0),x=r.getUint32(28,!0);let d=32;const S=l*16,I=u.slice(d,d+S);d+=S;const k=[];for(let B=0;B<n;B++)k.push({voxelOffset:r.getUint32(d,!0),voxelCount:r.getUint32(d+4,!0),width:r.getUint32(d+8,!0),height:r.getUint32(d+12,!0),depth:r.getUint32(d+16,!0),originX:r.getUint32(d+20,!0),originY:r.getUint32(d+24,!0),originZ:r.getUint32(d+28,!0)}),d+=32;const X=h*4,P=u.slice(d,d+X);d+=X;const w=v*8,y=u.slice(d,d+w);d+=w;const V=[];for(let B=0;B<g;B++)V.push({frameCount:r.getUint32(d,!0),fps:r.getUint32(d+4,!0)}),d+=8;const A=g*x*12*16,O=u.slice(d,d+A);return{paletteBytes:I,assets:k,staticVoxelBytes:P,rigVoxelBytes:y,rigVoxelCount:v,clips:V,clipFrameBytes:O}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const pn=`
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
`,xn=`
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
`,gn=`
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
  let n_craters = clamp(i32(su.brick_dim.w), 0, 32);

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
`,vn=`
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
`,bn=`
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
        if (abs(dhero - ring_r) < 1.35 * scale_r) {
          var hcol = vec3<f32>(1.35, 1.05, 0.25);
          if (h_ov.z > 0.01) { hcol = vec3<f32>(0.25, 1.45, 1.85); }
          else if (hero_mstate == 8) { hcol = vec3<f32>(1.95, 1.55, 0.28); }
          else if (hero_mstate == 9) { hcol = vec3<f32>(0.28, 2.05, 2.35); }
          else if (hero_mstate == 5) { hcol = vec3<f32>(0.35, 1.65, 2.25); }
          else if (hero_mstate == 7 || hero_mstate == 2) { hcol = vec3<f32>(1.85, 0.82, 0.18); }
          else if (hero_mstate == 4) { hcol = vec3<f32>(0.28, 1.65, 0.72); }
          else if (hero_mstate == 6) { hcol = vec3<f32>(0.42, 0.78, 1.15); }
          hdr_color = hdr_color + hcol;
          bloom_mask = max(bloom_mask, 0.85);
        }
        // True 360-degree omnidirectional facing chevron on the ground ring!
        let fdir = vec2<f32>(cos(hero_facing), sin(hero_facing));
        let fperp = vec2<f32>(-fdir.y, fdir.x);
        let along = dot(rel_h, fdir);
        let across = abs(dot(rel_h, fperp));
        if (along > ring_r && along < ring_r + 6.5 * scale_r && across < (ring_r + 6.5 * scale_r - along) * 0.55) {
          hdr_color = hdr_color + vec3<f32>(1.95, 1.65, 0.45);
          bloom_mask = max(bloom_mask, 0.9);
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

  // Depth-Occluded Volumetric Beams + Active Cast Charge Pillars + 3D Flying Projectiles!
  let t = u.fx_params.x;
  let wy_f = f32(u.world_dim.y);
  let half_w = vec2<f32>(f32(u.world_dim.x) * 0.5, f32(u.world_dim.z) * 0.5);
  let boss_pulse = 0.28 + 0.12 * sin(t * 2.8);
  hdr_color = hdr_color + eval_volumetric_beam(ro, rd, hit.t, half_w, 12.0 * scale_r, 44.0, wy_f, vec3<f32>(1.0, 0.78, 0.28), boss_pulse);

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

  // Subtle Time-Frozen cool tactical tint (when stopped) + Golden Sands-of-Time Rewind wash!
  let is_flowing = bitcast<f32>(tactical_masks[3u]) > 0.5;
  if (!is_flowing) {
    let luma_f = dot(hdr_color, vec3<f32>(0.2126, 0.7152, 0.0722));
    hdr_color = mix(hdr_color, vec3<f32>(luma_f * 0.88, luma_f * 0.96, luma_f * 1.12), 0.14);
  }
  let rflash = clamp(bitcast<f32>(tactical_masks[63u]) - floor(bitcast<f32>(tactical_masks[63u])), 0.0, 0.99);
  if (rflash > 0.02) {
    hdr_color = mix(hdr_color, hdr_color * vec3<f32>(1.35, 1.08, 0.55) + vec3<f32>(0.32, 0.22, 0.04), rflash * 0.75);
  }

  textureStore(hdr_image, px, vec4<f32>(hdr_color, bloom_mask));
}
`,wn=`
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
`,yn=`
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
  var acc = bright_fetch(hp, flim) * 0.196482;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 2, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 2, 0, HW - 1), hp.y), flim)) * 0.175713;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 4, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 4, 0, HW - 1), hp.y), flim)) * 0.121703;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 6, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 6, 0, HW - 1), hp.y), flim)) * 0.065984;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 8, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 8, 0, HW - 1), hp.y), flim)) * 0.028002;
  acc = acc + (bright_fetch(vec2<i32>(clamp(hp.x + 10, 0, HW - 1), hp.y), flim) + bright_fetch(vec2<i32>(clamp(hp.x - 10, 0, HW - 1), hp.y), flim)) * 0.009300;
  textureStore(bloom_a, hp, vec4<f32>(acc, 1.0));
}
`,zn=`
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
`,kn=`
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
`,Sn=`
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
`;function Or(N,e,s,r){return(N&3|(e&255)<<8|(s&255)<<16|(r&255)<<24)>>>0}function Bn(N,e,s){return(N&255|(e&255)<<8|(s&255)<<16)>>>0}const Qe=class Qe{constructor(e,s,r,u,l,n,h,v,g,x,d,S,I,k,X,P,w,y){c(this,"canvas");c(this,"adapterName");c(this,"maxStorageMiB");c(this,"availableTiers");c(this,"hasRealAssets");c(this,"hasBloodWasm");c(this,"onFatalError",null);c(this,"fatalTriggered",!1);c(this,"surfaceErrCount",0);c(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);c(this,"device");c(this,"bloodSim");c(this,"context");c(this,"canvasFormat");c(this,"fxPipe");c(this,"fluidPipe");c(this,"stampPipe");c(this,"particlesPipe");c(this,"renderPipe");c(this,"triResolvePipe");c(this,"bloomHPipe");c(this,"bloomVPipe");c(this,"postPipe");c(this,"blitPipe");c(this,"sampler");c(this,"pack");c(this,"uniformBuf");c(this,"fluidSeedUniformBuf");c(this,"fluidBlastUniformBuf");c(this,"fluidStepUniformBuf");c(this,"stampUniformBuf");c(this,"particleHarvestUniformBuf");c(this,"particleStepUniformBuf");c(this,"bloomDimsBuf");c(this,"postUniformBuf");c(this,"statsBuf");c(this,"statsReadBuf");c(this,"paletteBuf");c(this,"staticVoxBuf");c(this,"rigVoxBuf");c(this,"clipFramesBuf");c(this,"instancesBuf");c(this,"lightsBuf");c(this,"cratersBuf");c(this,"particlesBuf");c(this,"tacticalMasksBuf");c(this,"statsZero",new Uint32Array(4));c(this,"statsPending",!1);c(this,"voxelBuf");c(this,"brickBuf");c(this,"heightBuf");c(this,"fluidABuf");c(this,"fluidBBuf");c(this,"hdrTex");c(this,"triHdrTex");c(this,"bloomATex");c(this,"bloomBTex");c(this,"outTex");c(this,"triTexW",0);c(this,"triTexH",0);c(this,"fxBindGroupA");c(this,"fxBindGroupB");c(this,"fluidSeedBG");c(this,"fluidBlastBG_AB");c(this,"fluidBlastBG_BA");c(this,"fluidStepBG_AB");c(this,"fluidStepBG_BA");c(this,"stampBindGroup");c(this,"particlesHarvestBindGroup");c(this,"particlesStepBindGroup");c(this,"renderBindGroup");c(this,"renderTriBindGroup");c(this,"triResolveBindGroup");c(this,"bloomHBindGroup");c(this,"bloomVBindGroup");c(this,"postBindGroup");c(this,"blitBindGroup");c(this,"texW",0);c(this,"texH",0);c(this,"halfW",0);c(this,"halfH",0);c(this,"tierIdx",0);c(this,"fxPresetIdx",4);c(this,"todIdx",0);c(this,"weatherIdx",0);c(this,"mapIdx",0);c(this,"tacticalOn",!0);c(this,"triGridEnabled",!0);c(this,"triGridLines",!1);c(this,"lastTriActive",!1);c(this,"lastTriCols",0);c(this,"lastTriRows",0);c(this,"uniformF32",new Float32Array(104));c(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));c(this,"fluidSeedF32",new Float32Array(12));c(this,"fluidBlastF32",new Float32Array(12));c(this,"fluidStepF32",new Float32Array(12));c(this,"stampUniformU32",new Uint32Array(8));c(this,"particleHarvestF32",new Float32Array(24));c(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));c(this,"particleStepF32",new Float32Array(24));c(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));c(this,"bloomDimsF32",new Float32Array(4));c(this,"postUniformF32",new Float32Array(4));c(this,"instancesBufCpu",new Int32Array(384*8));c(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));c(this,"lightsBufCpu",new Float32Array(128));c(this,"cratersBufCpu",new Float32Array(128));c(this,"tacticalMasksCpu",new Uint32Array(320));c(this,"elemIdx",0);c(this,"hoverPreviewDmg",0);c(this,"craters",[]);c(this,"craterSnapshots",[]);c(this,"pendingBolts",[]);c(this,"nextAmbientBoltS",0);c(this,"craterRing",0);c(this,"collapsedMask",0);c(this,"cursorX",256);c(this,"cursorZ",256);c(this,"cursorActive",!1);c(this,"pendingBurstX",256);c(this,"pendingBurstZ",256);c(this,"pendingBurstRad",24);c(this,"pendingBurstPhase",-1);c(this,"pendingBurstDirX",0);c(this,"pendingBurstDirZ",0);c(this,"pendingBurstDirStr",0);c(this,"pendingBurstKind",4);c(this,"pendingBurstSlots",3072);c(this,"activeShockwaves",[]);c(this,"burstRingIdx",0);c(this,"fluidFlip",0);c(this,"fluidNeedsSeed",!0);c(this,"pendingFluidBlast",!1);c(this,"pendingFluidBlastElem",0);c(this,"fluidActiveFrames",90);c(this,"tacUnits",[]);c(this,"selectedUnitIdx",0);c(this,"movePath",[]);c(this,"pathStep",0);c(this,"moveInputX",0);c(this,"moveInputZ",0);c(this,"moveFlagsHeld",0);c(this,"moveFlagsEdge",0);c(this,"battleTimeS",0);c(this,"lastTimeFlowing",!1);c(this,"enemyFastForward",!1);c(this,"rewindFlash",0);c(this,"forceWorldSyncFrames",4);c(this,"lastStampedVox",0);c(this,"f32Scratch",new Float32Array(1));c(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));c(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=s,this.context=r,this.canvasFormat=u,this.adapterName=l,this.maxStorageMiB=n,this.pack=w,this.bloodSim=y,this.hasRealAssets=w!==null,this.hasBloodWasm=y!==null,this.availableTiers=Wr.filter(B=>B.vramMiB<=n),this.availableTiers.length===0&&(this.availableTiers=[Wr[0]]),this.fxPipe=h,this.fluidPipe=v,this.stampPipe=g,this.particlesPipe=x,this.renderPipe=d,this.triResolvePipe=S,this.bloomHPipe=I,this.bloomVPipe=k,this.postPipe=X,this.blitPipe=P,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=s.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=s.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=s.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=s.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=s.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=s.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=s.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const V=(B,H)=>{const W=B&&B.byteLength>0?B.byteLength:H,j=s.createBuffer({size:W,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return B&&B.byteLength>0&&s.queue.writeBuffer(j,0,B.buffer,B.byteOffset,B.byteLength),j};this.paletteBuf=V(w?w.paletteBytes:null,4096),this.staticVoxBuf=V(w?w.staticVoxelBytes:null,64),this.rigVoxBuf=V(w?w.rigVoxelBytes:null,64),this.clipFramesBuf=V(w?w.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=s.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=s.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&w&&this.bloodSim.uploadAssetMeta(w.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight);const O=!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&this.availableTiers.length>=2?1:0;this.setTier(O)}static async tryCreate(e){if(Qe.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Qe.lastInitError="WebGPU unavailable in this browser",null;let s=null;try{const[r,u,l]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),mn("./srpg_pack.bin.gz"),La.tryLoad("./srpg_sim.wasm",0)]);if(!r)return Qe.lastInitError="No WebGPU adapter available",null;const n=64*1024*1024;if(r.limits.maxStorageBufferBindingSize<n||r.limits.maxBufferSize<n||r.limits.maxStorageBuffersPerShaderStage<8)return Qe.lastInitError=`Adapter limits too small (storage=${Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${r.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(r.limits.maxStorageBufferBindingSize,256*1024*1024),v=Math.min(r.limits.maxBufferSize,256*1024*1024);s=await r.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:v}});const g=e.getContext("webgpu");if(!g)return Qe.lastInitError="Failed to acquire WebGPU canvas context",s.destroy(),null;const x=navigator.gpu.getPreferredCanvasFormat();g.configure({device:s,format:x,alphaMode:"premultiplied"});const d=r.info,S=(d==null?void 0:d.description)||(d==null?void 0:d.device)||(d==null?void 0:d.vendor)||"WebGPU Hardware",I=Math.floor(s.limits.maxStorageBufferBindingSize/(1024*1024)),k=s,X=async(T,M)=>{k.pushErrorScope("validation");const F=k.createShaderModule({label:T,code:M});let C="";if(typeof F.getCompilationInfo=="function"){const ze=await F.getCompilationInfo();ze.messages.length>0&&(C=ze.messages.map(Nt=>`${Nt.type}@L${Nt.lineNum}:${Nt.linePos} ${Nt.message}`).join(" | "))}const ie=await k.popErrorScope();if(ie||C.includes("error@"))throw new Error(`[${T}] ${C||(ie==null?void 0:ie.message)||"shader module compile failed"}`);return F},P=async(T,M)=>{const F=await X(T,M);k.pushErrorScope("validation");try{const C=await k.createComputePipelineAsync({label:T,layout:"auto",compute:{module:F,entryPoint:"main"}}),ie=await k.popErrorScope();if(ie)throw new Error(`[${T}] ${ie.message}`);return C}catch(C){await k.popErrorScope().catch(()=>null);const ie=C instanceof Error?C.message:String(C);throw new Error(ie.startsWith(`[${T}]`)?ie:`[${T}] ${ie}`)}},w=async()=>{const T=await X("blit",Sn);k.pushErrorScope("validation");try{const M=await k.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:T,entryPoint:"vs"},fragment:{module:T,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}}),F=await k.popErrorScope();if(F)throw new Error(`[blit] ${F.message}`);return M}catch(M){await k.popErrorScope().catch(()=>null);const F=M instanceof Error?M.message:String(M);throw new Error(F.startsWith("[blit]")?F:`[blit] ${F}`)}},y=await P("world_fx",xn),V=await P("fluid_sim",pn),A=await P("stamp_units",gn),O=await P("particles_sim",vn),B=await P("voxel_render",bn),H=await P("tri_resolve",wn),W=await P("bloom_h",yn),j=await P("bloom_v",zn),b=await P("post_composite",kn),G=await w();k.pushErrorScope("validation"),k.pushErrorScope("out-of-memory");const K=new Qe(e,k,g,x,S,I,y,V,A,O,B,H,W,j,b,G,u,l),ne=await k.popErrorScope(),Z=await k.popErrorScope();if(ne||Z){const T=(Z||ne).message;return Qe.lastInitError=T,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",T),k.destroy(),null}return k.addEventListener("uncapturederror",T=>{var F;const M=((F=T.error)==null?void 0:F.message)||"Uncaptured WebGPU error";K.triggerFatal(`WebGPU error: ${M}`)}),k.lost.then(T=>{T.reason!=="destroyed"&&K.triggerFatal(`WebGPU device lost: ${T.message||T.reason}`)}),K}catch(r){const u=r instanceof Error?r.message:String(r);if(Qe.lastInitError=u,console.warn("[webgpu] Init failed, falling back to WebGL2:",r),s)try{s.destroy()}catch{}return null}}triggerFatal(e){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",e),this.onFatalError&&this.onFatalError(e))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(e){this.triggerFatal(`Context configure failed: ${e}`)}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],s=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,u]of e)this.tacUnits.push({team:0,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,u]of s)this.tacUnits.push({team:1,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,s){if(e<1||s<1||e>=31||s>=31)return 99;const r=this.tier.wx/512,u=(e*16+8)*r,l=(s*16+8)*r;for(const n of this.craters){const h=u-n.cx,v=l-n.cz,g=h*h+v*v;if(g<(n.radius*.58)**2)return 99;if(g<(n.radius*1.08)**2)return 2}if(this.mapIdx===0){const n=e*16+8-256,h=s*16+8-256,v=n*n+h*h,g=Math.abs(n)<18||Math.abs(h)<18;if(v>14884&&v<21904&&!g||Math.abs(n)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const e=this.bloodSim.readHud();for(this.collapsedMask=e.collapsedMask,this.lastTimeFlowing=e.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<e.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(e=>({...e})))}pushVisualCrater(e,s,r,u,l){const n={cx:e,cz:s,radius:r,bornTimeS:Math.max(.01,u),isLightning:l===2};if(this.craters.length<32?this.craters.push(n):this.craters[this.craterRing%32]=n,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=s,this.pendingBurstRad=r,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),l===2&&r>=18){const h=this.tier.wx/512,v=[.09,.19,.3,.42];for(let g=0;g<v.length;g++){const x=g*1.57+(e+s)*.037,d=(24+g*10)*h,S=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(x)*d)),I=Math.max(16,Math.min(this.tier.wz-16,s+Math.sin(x)*d));this.pendingBolts.push({cx:S,cz:I,radius:(8+g%2*1.5)*h,fireAtS:this.battleTimeS+v[g]})}}}spawnShockwave(e,s,r,u,l){const n=this.tier.wx/512;let h=22*n,v=210*n,g=0,x=1.05;u===0?(h=(l===2?26:19)*n,v=195*n,g=l===2?1:0,x=l===2?1.35:.95):u===1?(h=24*n,v=225*n,g=0,x=1.05):u===2?(h=18*n,v=215*n,g=l===3?3:0,x=.92):u===3?(h=46*n,v=260*n,g=0,x=1.25):(h=112*n,v=340*n,g=l===1?2:l===3?3:0,x=1.55),this.activeShockwaves.push({cx:e,cy:s,cz:r,maxRad:h,ageS:0,speed:v,colorCode:g,strength:x}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(e){if(!this.bloodSim)return;const s=this.tier.wx/512,r=this.bloodSim.drainCollapses();for(const n of r)this.pushVisualCrater(n.cx*s,n.cz*s,n.radius*s,e,0),this.spawnShockwave(n.cx*s,36,n.cz*s,4,0);const u=this.bloodSim.drainBlasts();for(const n of u)this.pushVisualCrater(n.cx*s,n.cz*s,n.radius*s,e,n.elemCode);const l=this.bloodSim.drainImpacts();for(const n of l){this.spawnShockwave(n.cx*s,n.cy,n.cz*s,n.kind,n.elemCode);const h=Math.hypot(n.dirX,n.dirZ);this.pendingBurstX=n.cx*s,this.pendingBurstZ=n.cz*s,this.pendingBurstRad=Math.max(7,n.radius*s*(n.kind>=4?1:.65)),this.pendingBurstDirX=h>.05?n.dirX/h:0,this.pendingBurstDirZ=h>.05?n.dirZ/h:0,this.pendingBurstDirStr=h>.05?n.kind===1?.78:n.kind===2?.85:.45:0,this.pendingBurstKind=n.kind,this.pendingBurstSlots=n.kind===0?128:n.kind===1?288:n.kind===2?384:n.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(e,s,r=0,u=0){this.moveInputX=e,this.moveInputZ=s,this.moveFlagsHeld=r,this.moveFlagsEdge|=u}queueMoveEdge(e){this.moveFlagsEdge|=e,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(e){if(!this.bloodSim)return!1;const s=this.bloodSim.selectHero(e);return s&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),s}setCommanderStrategy(e,s){if(!this.bloodSim)return!1;const r=this.bloodSim.setStrategy(e,s);return r&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),r}cycleCommanderStrategy(e){var l;if(!this.bloodSim)return 0;const u=((((l=this.bloodSim.readUnits()[e])==null?void 0:l.strategy)??0)+1)%ot.length;return this.setCommanderStrategy(e,u),u}cycleHero(e=1){var l;if(!this.bloodSim)return 0;const s=this.bloodSim.readUnits(),r=this.bloodSim.readHud().selectedIdx,u=Gt.length;for(let n=1;n<=u;n++){const h=((r+e*n)%u+u)%u;if((l=s[h])!=null&&l.alive&&this.selectHero(h))return h}return r}startHeroAction(e,s,r=!1,u=-1){if(!this.bloodSim)return!1;const l=this.tier.wx/512,n=Gt.length;if(!r){const v=this.bloodSim.readHud();if(v.activeSide===0&&v.activeCastRemMs<=0){const g=this.bloodSim.readUnits();for(let x=0;x<Math.min(n,g.length);x++){const d=g[x];if(!d.alive||x===v.selectedIdx)continue;if(Math.hypot(d.posX*l-e,d.posZ*l-s)<=14*l)return this.selectHero(x)}}}const h=this.bloodSim.startAction(e/l,s/l,u,r);return h&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),h}castHeroMagic(e,s,r){if(!this.bloodSim)return!1;const u=this.tier.wx/512,l=this.bloodSim.castMagic(e,s/u,r/u);return l&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),l}setSandboxMode(e){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(e,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(e){this.bloodSim&&this.bloodSim.setSandboxRealtime(e)}toggleSandboxDummy(){if(!this.bloodSim)return!1;const e=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),e}setHeroTuning(e){this.bloodSim&&this.bloodSim.setTuning(e)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(e){if(!this.bloodSim)return-1;const s=this.bloodSim.scrubTimeline(e);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),s}rewindToTimeline(e){return!this.bloodSim||!this.bloodSim.rewindToTimeline(e)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const e=this.bloodSim.readHud(),r=this.bloodSim.readUnits()[e.selectedIdx];if(!r)return null;const u=this.tier.wx/512;return[r.posX*u,r.posZ*u]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(e){this.enemyFastForward=e}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(e,s){return this.startHeroAction(e,s,!1,-1)}stepTacticalUnits(e){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-e*1.9)),!this.bloodSim)return!1;const s=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const u=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let l=!1;for(let n=0;n<u;n++){const h=this.bloodSim.step(e,this.moveInputX,this.moveInputZ,n===0?s:this.moveFlagsHeld);if((h&1)!==0&&(l=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,e))),(h&2)!==0)break}return this.lastTimeFlowing=l,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),l}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ia[this.fxPresetIdx]}get todLabel(){return Es[this.todIdx]}get weatherLabel(){return Is[this.weatherIdx]}get mapLabel(){return As[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(e){this.triGridEnabled=e}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(e){this.triGridLines=e}get elementPreset(){return Ea[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ea.length,this.elementPreset}setElementCode(e){const s=Ea.findIndex(r=>r.code===e);s>=0&&(this.elemIdx=s)}nextTurn(e=0){if(!this.bloodSim)return 1;const s=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),s}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const s=this.craterSnapshots.pop();this.craters=s.map(r=>({...r}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(s=>({...s})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ia.length,this.fxPreset}setFxPreset(e){const s=Ia.findIndex(r=>r.id===e);s>=0&&(this.fxPresetIdx=s)}cycleTod(){return this.todIdx=(this.todIdx+1)%Es.length,this.todLabel}setTod(e){this.todIdx=(e%Es.length+Es.length)%Es.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Is.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%Is.length+Is.length)%Is.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%As.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%As.length+As.length)%As.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const s=this.availableTiers.findIndex(r=>r.id===e);return s<0?!1:(this.setTier(s),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const s=this.tier,r=s.wx>>>3,u=s.wy>>>3,l=s.wz>>>3,n=r*u*l,h=n*512,v=(n+r*l)*4,g=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:v,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:g,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:n,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((h+v+g+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,s,r,u=34){const l=Math.cos(e.pitch),n=Math.sin(e.pitch),h=Math.cos(e.yaw),v=Math.sin(e.yaw),g=l*h,x=-n,d=l*v,S=-v,I=h,k=-I*x,X=I*g-S*d,P=S*x,w=this.texW/Math.max(1,this.texH),y=e.orthoH*.5,V=this.tier.wx*1.05,A=e.camX-g*V+S*(s*y*w)+k*(r*y),O=e.camY-x*V+X*(r*y),B=e.camZ-d*V+I*(s*y*w)+P*(r*y),H=x<-.01?(u-O)/x:V;return[Math.max(8,Math.min(this.tier.wx-8,A+g*H)),Math.max(8,Math.min(this.tier.wz-8,B+d*H))]}setCursor(e,s,r){this.cursorX=e,this.cursorZ=s,this.cursorActive=r,this.hoverPreviewDmg=0}addCrater(e,s,r,u,l){this.pushCraterSnapshot();const n=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(e,s,r,u,n);const h=this.tier.wx/512;if(n===2){const v=[.09,.19,.3,.42,.55];for(let g=0;g<v.length;g++){const x=g*1.2566+(e+s)*.037+Math.sin(u+g)*.4,d=(28+g*12)*h,S=Math.max(16,Math.min(this.tier.wx-16,e+Math.cos(x)*d)),I=Math.max(16,Math.min(this.tier.wz-16,s+Math.sin(x)*d));this.pendingBolts.push({cx:S,cz:I,radius:(8+g%3*1.4)*h,fireAtS:u+v[g]})}}if(this.bloodSim){this.bloodSim.castBlast(e/h,s/h,r/h,n),this.drainBloodEvents(u),this.syncFromBloodWasm();return}for(const v of this.tacUnits)v.team===1&&v.hp>0&&Math.hypot(v.posX*h-e,v.posZ*h-s)<=r*1.4&&(v.hp=Math.max(0,v.hp-45),v.clipId=3,v.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,s){const r=this.isMobileDevice?1:1.5,u=Math.min(window.devicePixelRatio||1,r),l=Math.max(64,Math.floor(e*u)),n=Math.max(64,Math.floor(s*u));if(l===this.texW&&n===this.texH)return;this.texW=l,this.texH=n,this.halfW=Math.max(32,l>>>1),this.halfH=Math.max(32,n>>>1),this.canvas.width=l,this.canvas.height=n,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[l,n,1],format:"rgba16float",usage:h}),!this.triHdrTex){const v=this.isMobileDevice?512:1024;this.triTexW=v,this.triTexH=v,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[l,n,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),s=this.bloomATex.createView(),r=this.bloomBTex.createView(),u=this.outTex.createView(),l=v=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:v}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const n=(v,g,x)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:v}},{binding:2,resource:{buffer:g}},{binding:3,resource:{buffer:x}}]});this.fluidSeedBG=n(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=n(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=n(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=n(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=n(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:e},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:e},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:r},{binding:2,resource:u},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:u},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,s=Math.min(32,this.craters.length);for(let r=0;r<s;r++){const u=this.craters[r];e[r*4+0]=u.cx,e[r*4+1]=u.cz,e[r*4+2]=u.radius,e[r*4+3]=u.isLightning?-Math.max(.01,u.bornTimeS):u.bornTimeS}s>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,s*16)}buildAndUploadInstances(e){const s=this.pack;if(!s)return{count:0,maxVox:0};const r=this.tier,u=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84;if(this.bloodSim){const A=this.bloodSim.packGpuInstances(r.wx,r.wy,r.wz,u,e);return this.lastStampedVox=A.totalVox,this.lastStats.stampedVoxels=A.totalVox,A.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,A.view.buffer,A.view.byteOffset,A.view.byteLength),this.stampUniformU32[0]=A.count,this.stampUniformU32[1]=A.maxVox,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:A.count,maxVox:A.maxVox}}const l=r.wx>>>1,n=r.wz>>>1,h=r.wx/512,v=r.wy>=256?1:2,g=this.instancesBufCpu,x=this.instancesBufU32;let d=0,S=128,I=0;const k=(A,O,B,H,W,j,b,G)=>{if(d>=384)return;const K=d*8;g[K+0]=A|0,g[K+1]=O|0,g[K+2]=B|0,x[K+3]=H>>>0,x[K+4]=W>>>0,x[K+5]=j>>>0,x[K+6]=b>>>0,x[K+7]=G>>>0,b>S&&(S=b),I+=b,d++},X=(A,O,B,H,W,j,b,G)=>{const K=15+A%3*16+O%16;if(K>=s.assets.length)return;const ne=s.assets[K];k(Math.round(H),W,Math.round(j),Or(b,G,0,0),1,ne.voxelOffset,ne.voxelCount,Bn(B,0,0))},P=(A,O,B,H,W)=>{if(A>=s.assets.length)return;const j=s.assets[A],b=W>1?128|W:1;k(Math.round(O*h),0,Math.round(B*h),Or(H,b,j.originX,j.originZ),2,j.voxelOffset,j.voxelCount,0)},w=Math.floor(e*10);X(1,w,2,l,0,n,2,v),X(0,w+4,0,l-38*h,0,n-32*h,2,v),X(0,w+8,0,l+38*h,0,n-32*h,2,v),X(2,w+2,1,l-32*h,0,n+38*h,1,v),X(2,w+10,1,l+32*h,0,n+38*h,3,v),s.assets.length>=14&&(P(6,256,360,0,3),P(6,256,152,2,3),P(7,152,256,1,3),P(7,360,256,3,3),P(5,188,362,0,2),P(5,324,362,0,2),P(5,188,150,2,2),P(5,324,150,2,2),P(11,206,306,0,3),P(11,306,306,0,3),P(11,206,206,0,3),P(11,306,206,0,3),P(12,178,322,0,2),P(12,334,322,0,2),P(12,178,190,0,2),P(12,334,190,0,2),P(9,112,384,0,2),P(9,400,384,1,2),P(9,112,128,2,2),P(9,400,128,3,2),P(13,148,330,0,2),P(13,364,330,0,2));for(let A=0;A<this.tacUnits.length;A++){const O=this.tacUnits[A];if(O.hp<=0)continue;const B=O.clipId>=2?12:7.5,H=Math.floor(e*B+A*1.7)%16,W=A===this.selectedUnitIdx?2:O.team;X(A%3,H,W,O.posX*h,0,O.posZ*h,O.rot4,2)}const y=Math.min(40,Math.floor(u/3)),V=u-y;for(let A=0;A<u;A++){const O=A<y,W=(O?A:A-y)/(O?y:V)*Math.PI*2,j=O?(76+A%2*14)*h:(190+A%3*18)*h,b=l+Math.cos(W)*j,G=n+Math.sin(W)*j,K=A%7===0?2:A%2===0?0:1,Z=Math.floor(e*(O?11:8)+A*1.3)%16;X(A%3,Z,K,b,0,G,A%4,2)}return this.lastStampedVox=I,this.lastStats.stampedVoxels=I,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,d*32),this.stampUniformU32[0]=d,this.stampUniformU32[1]=S,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:d,maxVox:S}}buildAndUploadLights(e){const s=this.tier;if(this.bloodSim){const x=this.bloodSim.packGpuLights(s.wx,s.wz,e);this.device.queue.writeBuffer(this.lightsBuf,0,x.buffer,x.byteOffset,x.byteLength);return}const r=s.wx*.5,u=s.wz*.5,l=s.wx/512,n=this.lightsBufCpu;let h=0;const v=(x,d,S,I,k,X,P,w)=>{const y=h*8;n[y+0]=x,n[y+1]=d,n[y+2]=S,n[y+3]=I,n[y+4]=k,n[y+5]=X,n[y+6]=P,n[y+7]=w,h++};v(r,130,u,145*l,1,.78,.25,1.55),v(r-36*l,95,u-36*l,95*l,.15,.92,1,1.35),v(r+36*l,95,u-36*l,95*l,.15,.92,1,1.35);const g=1.35+Math.sin(e*9)*.18;v(178*l,58,322*l,95*l,1,.44,.1,g),v(334*l,58,322*l,95*l,1,.44,.1,g),v(178*l,58,190*l,95*l,1,.44,.1,g),v(334*l,58,190*l,95*l,1,.44,.1,g);for(let x=0;x<9;x++){const d=e*(.65+x%3*.22)+x*.69813,S=(78+x%3*48)*l,I=r+Math.cos(d)*S,k=u+Math.sin(d)*S,X=64+Math.sin(e*2.5+x)*20,P=x%3===0?[.18,.92,1]:x%3===1?[.95,.25,1]:[1,.68,.15];v(I,X,k,85*l,P[0],P[1],P[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(e,s){const r=Math.min(2048,Math.max(256,Math.ceil(e/64)*64)),u=Math.min(2048,Math.max(256,Math.ceil(s/64)*64));r<=this.triTexW&&u<=this.triTexH||(this.triTexW=Math.max(this.triTexW,r),this.triTexH=Math.max(this.triTexH,u),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(e,s){if(!(s!==void 0?s:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const u=Math.atan(Math.SQRT1_2),l=(e.yaw-Math.PI*.25)/(Math.PI*.5),n=Math.abs(l-Math.round(l));if(!(Math.abs(e.pitch-u)<.002&&n<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const v=Math.cos(e.pitch),g=Math.sin(e.pitch),x=Math.cos(e.yaw),d=Math.sin(e.yaw),S=-d,I=x,k=g*x,X=v,P=g*d,w=this.texW/Math.max(1,this.texH),y=e.orthoH*.5,V=y*w,A=Math.SQRT2,O=Math.sqrt(6),B=(e.camX*S+e.camZ*I)*A,H=(e.camX*k+e.camY*X+e.camZ*P)*O,W=V*A,j=y*O,b=Math.floor(B-W)-2,G=Math.ceil(B+W)+2,K=Math.floor(H-j)-2,ne=Math.ceil(H+j)+2,Z=Math.max(4,G-b),T=Math.max(4,ne-K),M=this.texW*this.texH;return{active:Z<=2048&&T<=2048&&Z*T<M*.9,uCenter:B,vCenter:H,uHalf:W,vHalf:j,c0:b,r0:K,cols:Z,rows:T}}writeUniforms(e,s,r,u,l,n,h,v,g){const x=this.tier,d=this.uniformF32,S=this.uniformU32,I=v!==void 0?v:this.fxPreset.mode,k=this.computeTriLattice(e,g);k.active&&this.ensureTriTexSize(k.cols,k.rows),this.lastTriActive=k.active,this.lastTriCols=k.cols,this.lastTriRows=k.rows,d[0]=e.camX,d[1]=e.camY,d[2]=e.camZ,d[3]=e.orthoH,d[4]=e.yaw,d[5]=e.pitch,d[6]=this.texW,d[7]=this.texH,d[8]=s,d[9]=n,d[10]=h,d[11]=I,d[12]=u,d[13]=.65,d[14]=l,d[15]=16,d[16]=this.cursorX,d[17]=this.cursorZ,d[18]=this.craters.length,d[19]=this.cursorActive?1:0,d[20]=this.todIdx,d[21]=this.weatherIdx,d[22]=this.mapIdx,d[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,S[24]=x.wx,S[25]=x.wy,S[26]=x.wz,S[27]=x.wx>>>3,S[28]=x.wx>>>3,S[29]=x.wy>>>3,S[30]=x.wz>>>3,S[31]=0,d[32]=k.uCenter,d[33]=k.vCenter,d[34]=k.uHalf,d[35]=k.vHalf,d[36]=k.c0,d[37]=k.r0,d[38]=k.active?k.cols:0,d[39]=k.active?k.rows:0;for(let w=0;w<8;w++){const y=40+w*8,V=this.activeShockwaves[w];V&&V.strength>.01?(d[y+0]=V.cx,d[y+1]=V.cy,d[y+2]=V.cz,d[y+3]=V.maxRad,d[y+4]=V.ageS,d[y+5]=V.speed,d[y+6]=V.colorCode,d[y+7]=V.strength):(d[y+0]=0,d[y+1]=0,d[y+2]=0,d[y+3]=1,d[y+4]=9,d[y+5]=1,d[y+6]=0,d[y+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const X=(w,y,V,A,O)=>{w[0]=V,w[1]=A,w[2]=this.mapIdx,w[3]=I,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=O,w[8]=x.wx,w[9]=x.wz,w[10]=s,w[11]=0,this.device.queue.writeBuffer(y,0,w.buffer,0,48)};this.fluidNeedsSeed&&X(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&X(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,r),this.pendingFluidBlastElem),X(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,r)*.25,0);const P=(w,y,V,A)=>{w[0]=s,w[1]=r,w[2]=this.weatherIdx,w[3]=I,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=this.craters.length,w[8]=A,w[9]=this.burstRingIdx%120,w[10]=this.pendingBurstSlots,w[11]=0,y[12]=x.wx,y[13]=x.wy,y[14]=x.wz,y[15]=x.wx>>>3,y[16]=x.wx>>>3,y[17]=x.wy>>>3,y[18]=x.wz>>>3,y[19]=0,w[20]=this.pendingBurstDirX,w[21]=this.pendingBurstDirZ,w[22]=this.pendingBurstDirStr,w[23]=this.pendingBurstKind,this.device.queue.writeBuffer(V,0,w.buffer,0,96)};return this.pendingBurstPhase>=0&&P(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),P(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:k.active,triCols:k.cols,triRows:k.rows}}renderFrame(e,s,r,u,l,n,h,v,g){if(this.fatalTriggered)return;const x=this.tier,d=this.stepTacticalUnits(r);if(this.activeShockwaves.length>0){const b=Math.min(.045,r);for(let G=this.activeShockwaves.length-1;G>=0;G--){const K=this.activeShockwaves[G];K.ageS+=b,K.ageS*K.speed>K.maxRad*1.15&&K.ageS>.12&&this.activeShockwaves.splice(G,1)}}const S=this.fxPreset.mode>0?s:this.battleTimeS,I=d||this.fxPreset.mode>0?r:0,k=v||d||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,d&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const b=this.pendingBolts.findIndex(G=>this.battleTimeS>=G.fireAtS);if(b>=0){const G=this.pendingBolts.splice(b,1)[0];this.pushVisualCrater(G.cx,G.cz,G.radius,this.battleTimeS,2)}}if(k&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&s>=this.nextAmbientBoltS){this.nextAmbientBoltS=s+.48;const b=x.wx/512,G=Math.floor(s*2.1),K=Math.abs(G)%6,ne=K*1.0472+G*.53,Z=(92+(K*37+G*19)%78)*b,T=Math.max(16,Math.min(x.wx-16,x.wx*.5+Math.cos(ne)*Z)),M=Math.max(16,Math.min(x.wz-16,x.wz*.5+Math.sin(ne)*Z));this.pushVisualCrater(T,M,8.5*b,s,2)}const X=this.pendingBurstPhase,P=this.fluidNeedsSeed,w=this.pendingFluidBlast,{triActive:y,triCols:V,triRows:A}=this.writeUniforms(e,S,I,u,l,n,h);X===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,k&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&I>0&&this.fluidActiveFrames--),this.buildAndUploadLights(S),this.buildAndUploadCraters();const{count:O,maxVox:B}=this.buildAndUploadInstances(S),H=g&&k&&!this.statsPending;H&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const W=this.device.createCommandEncoder();if(k){if(X>=0){const b=W.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesHarvestBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}if(P){const b=W.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidSeedBG),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip=1}else if(I>0){if(w){const b=W.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip^=1}for(let b=0;b<4;b++){const G=W.beginComputePass();G.setPipeline(this.fluidPipe),G.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),G.dispatchWorkgroups(32,32,1),G.end(),this.fluidFlip^=1}}{const b=W.beginComputePass();b.setPipeline(this.fxPipe),b.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),b.dispatchWorkgroups(x.wx>>>3,1,x.wz>>>3),b.end()}if(O>0&&B>0){const b=W.beginComputePass();b.setPipeline(this.stampPipe),b.setBindGroup(0,this.stampBindGroup),b.dispatchWorkgroups(B+127>>>7,O,1),b.end()}{const b=W.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}H&&W.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(y){const b=W.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderTriBindGroup),b.dispatchWorkgroups(V+7>>>3,A+7>>>3,1),b.end();const G=W.beginComputePass();G.setPipeline(this.triResolvePipe),G.setBindGroup(0,this.triResolveBindGroup),G.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),G.end()}else{const b=W.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderBindGroup),b.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),b.end()}{const b=W.beginComputePass();b.setPipeline(this.bloomHPipe),b.setBindGroup(0,this.bloomHBindGroup),b.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),b.end();const G=W.beginComputePass();G.setPipeline(this.bloomVPipe),G.setBindGroup(0,this.bloomVBindGroup),G.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),G.end();const K=W.beginComputePass();K.setPipeline(this.postPipe),K.setBindGroup(0,this.postBindGroup),K.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),K.end()}let j;try{j=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(b){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${b}`):this.reconfigureContext();return}{const b=W.beginRenderPass({colorAttachments:[{view:j,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});b.setPipeline(this.blitPipe),b.setBindGroup(0,this.blitBindGroup),b.draw(3),b.end()}this.device.queue.submit([W.finish()]),H&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const b=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=b[0],this.lastStats.fxVoxels=b[1],this.lastStats.activeBricks=b[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const s=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const u=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const n=this.tier,h=Math.atan(Math.SQRT1_2),v={camX:n.wx*.5,camY:n.wy>=256?85:50,camZ:n.wz*.5,orthoH:n.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(n.wx*.36,n.wz*.62,24,.9),this.addCrater(n.wx*.66,n.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:g,maxVox:x}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(v,1.4,.016,n.wx*.5,n.wz*.5,n.wx*.25,1,1,!1);{const H=this.device.createCommandEncoder(),W=H.beginComputePass();W.setPipeline(this.fluidPipe),W.setBindGroup(0,this.fluidSeedBG),W.dispatchWorkgroups(32,32,1),W.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const j=H.beginComputePass();if(j.setPipeline(this.fxPipe),j.setBindGroup(0,this.fxBindGroupB),j.dispatchWorkgroups(n.wx>>>3,1,n.wz>>>3),j.end(),g>0){const G=H.beginComputePass();G.setPipeline(this.stampPipe),G.setBindGroup(0,this.stampBindGroup),G.dispatchWorkgroups(x+127>>>7,g,1),G.end()}const b=H.beginComputePass();if(b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end(),H.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([H.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const G=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=G[0],this.lastStats.fxVoxels=G[1],this.lastStats.activeBricks=G[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const d=async(H,W,j,b=.48)=>{const G={...v,orthoH:n.wx*b};for(let ne=0;ne<3;ne++){const Z=this.writeUniforms(G,1+ne*.016,.016,n.wx*.5,n.wz*.5,60+ne*12,1,1,j),T=this.device.createCommandEncoder();if(H&1){const M=T.beginComputePass();M.setPipeline(this.fluidPipe),M.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),M.dispatchWorkgroups(32,32,1),M.end(),this.fluidFlip^=1;const F=T.beginComputePass();F.setPipeline(this.fxPipe),F.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),F.dispatchWorkgroups(n.wx>>>3,1,n.wz>>>3),F.end()}if(H&2&&g>0){const M=T.beginComputePass();M.setPipeline(this.stampPipe),M.setBindGroup(0,this.stampBindGroup),M.dispatchWorkgroups(x+127>>>7,g,1),M.end()}if(H&4){const M=T.beginComputePass();M.setPipeline(this.particlesPipe),M.setBindGroup(0,this.particlesStepBindGroup),M.dispatchWorkgroups(512,1,1),M.end()}if(H&8)if(Z.triActive){const M=T.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderTriBindGroup),M.dispatchWorkgroups(Z.triCols+7>>>3,Z.triRows+7>>>3,1),M.end();const F=T.beginComputePass();F.setPipeline(this.triResolvePipe),F.setBindGroup(0,this.triResolveBindGroup),F.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),F.end()}else{const M=T.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderBindGroup),M.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),M.end()}if(H&16){const M=T.beginComputePass();M.setPipeline(this.bloomHPipe),M.setBindGroup(0,this.bloomHBindGroup),M.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),M.end();const F=T.beginComputePass();F.setPipeline(this.bloomVPipe),F.setBindGroup(0,this.bloomVBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const C=T.beginComputePass();C.setPipeline(this.postPipe),C.setBindGroup(0,this.postBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}this.device.queue.submit([T.finish()]),await this.device.queue.onSubmittedWorkDone()}const K=[];for(let ne=0;ne<W;ne++){const Z=ne%30/30,T=this.writeUniforms(G,1+ne*.016,.016,n.wx*.5,n.wz*.5,25+Z*n.wx*.42,1,1,j),M=performance.now(),F=this.device.createCommandEncoder();if(H&1){const C=F.beginComputePass();C.setPipeline(this.fluidPipe),C.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),C.dispatchWorkgroups(32,32,1),C.end(),this.fluidFlip^=1;const ie=F.beginComputePass();ie.setPipeline(this.fxPipe),ie.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),ie.dispatchWorkgroups(n.wx>>>3,1,n.wz>>>3),ie.end()}if(H&2&&g>0){const C=F.beginComputePass();C.setPipeline(this.stampPipe),C.setBindGroup(0,this.stampBindGroup),C.dispatchWorkgroups(x+127>>>7,g,1),C.end()}if(H&4){const C=F.beginComputePass();C.setPipeline(this.particlesPipe),C.setBindGroup(0,this.particlesStepBindGroup),C.dispatchWorkgroups(512,1,1),C.end()}if(H&8)if(T.triActive){const C=F.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderTriBindGroup),C.dispatchWorkgroups(T.triCols+7>>>3,T.triRows+7>>>3,1),C.end();const ie=F.beginComputePass();ie.setPipeline(this.triResolvePipe),ie.setBindGroup(0,this.triResolveBindGroup),ie.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ie.end()}else{const C=F.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderBindGroup),C.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),C.end()}if(H&16){const C=F.beginComputePass();C.setPipeline(this.bloomHPipe),C.setBindGroup(0,this.bloomHBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const ie=F.beginComputePass();ie.setPipeline(this.bloomVPipe),ie.setBindGroup(0,this.bloomVBindGroup),ie.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),ie.end();const ze=F.beginComputePass();ze.setPipeline(this.postPipe),ze.setBindGroup(0,this.postBindGroup),ze.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ze.end()}this.device.queue.submit([F.finish()]),await this.device.queue.onSubmittedWorkDone(),K.push(performance.now()-M)}return K.sort((ne,Z)=>ne-Z),K[Math.floor(K.length/2)]},S=await d(1,14,!1),I=await d(2,14,!1),k=await d(4,14,!1),X=await d(8,14,!1),P=await d(8,14,!0),w=await d(16,14,!1),y=await d(31,18,!0),V=(this.lastStats.solidVoxels/1e6).toFixed(1),A=(this.lastStats.stampedVoxels/1e6).toFixed(2),O=this.lastTriActive?`Tri=${P.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",B=`${n.wx}×${n.wy}×${n.wz} (${V}M+${A}M, ${n.vramMiB}MiB): FX=${S.toFixed(2)} St=${I.toFixed(2)} Pt=${k.toFixed(2)} RnPx=${X.toFixed(2)} ${O} Bl=${w.toFixed(2)} Full=${y.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,y))} fps)`;u.push(B),console.log("[webgpu-bench]",B),e(u.join(`
`))}return this.setTier(s),this.fxPresetIdx=r,u.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};c(Qe,"lastInitError","");let wi=Qe;const $r=new L(.3,.8,.55).normalize(),Mn=new L(.8,.45,-.25).normalize();function Nr(N,e){let s=(N-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function Cn(){const N=document.getElementById("loading"),e=document.getElementById("hud"),s=document.getElementById("drawer"),r=document.getElementById("camera-dock"),u=document.getElementById("stats"),l=document.getElementById("pill-fps"),n=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),v=document.getElementById("inspect-banner"),g=document.getElementById("inspect-frame"),x=document.getElementById("action-clock"),d=document.getElementById("time-badge"),S=document.getElementById("move-badge"),I=document.getElementById("stam-text"),k=document.getElementById("stam-bar-fill"),X=document.getElementById("round-label"),P=document.getElementById("turn-time-text"),w=document.getElementById("turn-bar-fill"),y=document.getElementById("cast-bar-wrap"),V=document.getElementById("cast-label"),A=document.getElementById("cast-time-text"),O=document.getElementById("cast-bar-fill"),B=[0,1,2].map(t=>document.getElementById(`sand-${t}`)),H=document.getElementById("btn-rewind-sand"),W=document.getElementById("btn-fast-fwd"),j=document.getElementById("party-bar"),b=document.getElementById("combat-bar"),G=document.getElementById("combat-toast"),K=document.getElementById("sk-primary"),ne=document.getElementById("sk-primary-name"),Z=document.getElementById("sk-special"),T=document.getElementById("sk-special-name"),M=document.getElementById("sk-guard"),F=document.getElementById("sk-evade"),C=document.getElementById("sk-evade-name"),ie=[0,1,2,3].map(t=>document.getElementById(`sk-m${t}`)),ze=document.getElementById("strategy-briefing"),Nt=document.getElementById("brief-title"),to=document.getElementById("brief-sub"),so=document.getElementById("brief-rows"),io=document.getElementById("btn-brief-hide"),Gs=document.getElementById("btn-brief-confirm"),ao=document.getElementById("timeline-bar"),ro=document.getElementById("tl-status"),Ue=document.getElementById("tl-slider"),Ha=document.getElementById("tl-markers"),Da=document.getElementById("btn-tl-play"),yi=document.getElementById("btn-tl-zoom"),zi=document.getElementById("btn-tl-rewind"),oo=document.getElementById("btn-tl-strat"),Wa=document.getElementById("btn-tl-next"),no=document.getElementById("tuning-panel"),fs=document.getElementById("btn-tune-rt"),hs=document.getElementById("btn-tune-dummy"),lo=document.getElementById("btn-tune-reset"),co=document.getElementById("btn-tune-exit"),Us=document.getElementById("btn-gpu-sandbox-top"),uo=document.getElementById("compass"),fo=document.getElementById("compass-needle"),Oa=document.getElementById("compass-pitch"),ho=[0,1,2,3].map(t=>document.getElementById(`c-${t}`)),Vt=["N","E","S","W"],qt=document.getElementById("gpu-canvas"),_s=new URLSearchParams(window.location.search),_o=_s.get("scene"),ms=_s.get("mode"),$a=_s.get("tier"),Na=_s.get("fx"),mo=_s.get("sandbox")==="1",ee=_o!=="mega";N.textContent=ee?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const i=ee?null:await wi.tryCreate(qt);i&&($a&&i.setTierById($a),Na&&i.setFxPreset(Na),mo&&i.setSandboxMode(!0));const po=performance.now(),ve=await en(ee?"./courtyard_3d.bin":"./hero_3d.bin"),He=ee?null:await sn("./hero_2d.bin"),xo=performance.now()-po;N.textContent="Baking static shadows and 8-light atlas…";const Va=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let ki=wi.lastInitError;const de=new Yo({antialias:!1,powerPreference:"high-performance"});de.setPixelRatio(Math.min(window.devicePixelRatio||1,Va?1.5:2)),de.setSize(window.innerWidth,window.innerHeight),de.outputColorSpace=Xo,de.autoClear=!1,document.body.appendChild(de.domElement);const Ne=de.getContext(),qa=Ne.getExtension("WEBGL_debug_renderer_info"),go=String(qa?Ne.getParameter(qa.UNMASKED_RENDERER_WEBGL):Ne.getParameter(Ne.RENDERER)),ge=ve.meta,gt=new L(...ge.scene_min),vt=new L(...ge.scene_max),Ls=new L().addVectors(gt,vt).multiplyScalar(.5),Si=Math.max(40,Math.floor((vt.x-gt.x)/40)*40),Bi=Math.max(40,Math.floor((vt.z-gt.z)/40)*40),Hs=ee?1:4,Ds=[];for(let t=0;t<Hs;t++)for(let a=0;a<Hs;a++)Ds.push([a,t,a*Si,t*Bi]);const Mi=Ds.map(([,,t,a])=>[t,a]);let ae=ee?1:2;const Ci=(t=ae)=>ee?vt.clone():new L(vt.x+Si*(t-1),vt.y,vt.z+Bi*(t-1)),Ti=(t=ae)=>new L().addVectors(gt,Ci(t)).multiplyScalar(.5),lt=gt.clone(),Ya=Ci(2);Ti(2);const Xa=ee?ge.lights.map(t=>({...t,pos:[...t.pos]})):ge.lights.map((t,a)=>{if(a===0)return{...t,pos:[...t.pos]};const o=Mi[a%4];return{...t,pos:[t.pos[0]+o[0],t.pos[1],t.pos[2]+o[1]],radius:t.radius*1.15}}),ke=new an(lt,Ya,$r),Za=Array.from({length:8},()=>new Ar(0,0,0,1)),ja=Array.from({length:8},()=>new Ar(0,0,0,0)),Ws={uAmbient:{value:ee?.22:.2},uFillDir:{value:Mn},uFillColor:{value:new L(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:$r},uKeyColor:{value:new L(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:ee?.85:1.1},uKeyViewMat:{value:ke.keyViewMat},uKeyOrthoSize:{value:ke.keyOrthoSize},uKeyStaticTex:{value:ke.keyStaticRT.texture},uKeyDynTex:{value:ke.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Za},uLightColor:{value:ja},uPlBias:{value:1.15},uPlStaticAtlas:{value:ke.plStaticAtlasRT.texture},uPlDynAtlas:{value:ke.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Ka(){return ae>1?Xa:ge.lights}function Qa(t){const a=Ka();for(let o=0;o<Math.min(8,a.length);o++){const _=a[o],p=.86+.1*Math.sin(t*9+o*1.7)+.06*Math.sin(t*23+o);Za[o].set(_.pos[0],_.pos[1],_.pos[2],_.radius),ja[o].set(_.color[0],_.color[1],_.color[2],_.intensity*p)}}Qa(0);const Yt=new $t,ct=new $t,Pi=new $t,Os=new $t,Fi=new $t,Ei=t=>new Ut({glslVersion:Lt,vertexShader:Zo,fragmentShader:Kr,uniforms:{...Ws,uStride:{value:t}},side:Ga}),ps=Ei(1),Ii=Ei(2),Ai=Ei(4),$s=new Rt,xs=new Rt,gs=new Rt;xs.visible=!1,gs.visible=!1,Yt.add($s),Yt.add(xs),Yt.add(gs);const Ja=[];for(let t=0;t<Ds.length;t++){const[a,o,_,p]=Ds[t],f=new Rt,m=new Rt,z=new Rt;f.position.set(_,0,p),m.position.set(_,0,p),z.position.set(_,0,p),f.matrixAutoUpdate=!1,f.updateMatrix(),m.matrixAutoUpdate=!1,m.updateMatrix(),z.matrixAutoUpdate=!1,z.updateMatrix(),$s.add(f),xs.add(m),gs.add(z),Ja.push({gx:a,gz:o,q1:f,q2:m,q4:z});for(const R of ve.static1x){const U=new ye(R.geometry,ps);if(U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),f.add(U),a<2&&o<2){const q=new ye(R.geometry,ke.orthoMat1x);q.position.set(R.origin[0]+_,R.origin[1],R.origin[2]+p),q.matrixAutoUpdate=!1,q.updateMatrix(),Pi.add(q)}}for(const R of ve.static2x){const U=new ye(R.geometry,Ii);U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),m.add(U)}for(const R of ve.static4x){const U=new ye(R.geometry,Ai);U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),z.add(U)}}ke.bakeStatic(de,Pi,Xa,1),Pi.clear();const Xt=new L(...ge.lights[0].pos),er=ge.lights[0].radius+40,Ns=[];for(const t of ge.spots_100)Ns.push([t[0],t[1],t[2]]);if(!ee)for(let t=0;t<900;t++){const a=ge.spots_100[t%ge.spots_100.length],o=t<100?1+t%3:t%Mi.length,[_,p]=Mi[o],f=t>=100?(t*37%19-9)*2:0,m=t>=100?(t*53%19-9)*2:0;Ns.push([a[0]+_+f,a[1],a[2]+p+m])}const Je=[];for(let t=0;t<Ns.length;t++){const a=Ns[t],o=t%ve.knights1x.length,_=new L(a[0],a[1],a[2]),p=_.distanceTo(Xt)<=er,f=new ye(ve.knights1x[o][0],ps);f.position.copy(_),f.matrixAutoUpdate=!1,f.updateMatrix(),ct.add(f);const m=new ye(ve.knights1x[o][0],ke.orthoMat1x);m.position.copy(_),m.matrixAutoUpdate=!1,m.updateMatrix(),Os.add(m);const z=new ye(ve.knights1x[o][0],ke.pointMat1x);z.position.copy(_),z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=p,Fi.add(z),Je.push({main:f,key:m,pl:z,arch:o,phase:t*.137,nearFire:p,spot:a})}const Zt=[];if(ge.sculpted_chars&&ve.sculpted.length>0){const t=[];for(let a=0;a<ge.sculpted_chars.length;a++){const o=ge.sculpted_chars[a];t.push({archIdx:a,pos:o.pos,hover:o.id==="spectral_steed",label:o.label})}if(ge.extra_sculpted)for(const a of ge.extra_sculpted)t.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of t){const o=ve.sculpted[a.archIdx];if(!o)continue;const _=new L(...a.pos),p=_.distanceTo(Xt)<=er+40,f=new ye(o.g1x,ps);f.position.copy(_),f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.updateMatrix(),ct.add(f);const m=new ye(o.g1x,ke.orthoMat1x);m.position.copy(_),m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.updateMatrix(),Os.add(m);const z=new ye(o.g1x,ke.pointMat1x);z.position.copy(_),z.frustumCulled=!1,z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=p,Fi.add(z),Zt.push({main:f,key:m,pl:z,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const bt=new L;for(const t of ge.hero_spots)bt.x+=t[0],bt.y+=t[1]+.55*ge.kh,bt.z+=t[2];bt.divideScalar(ge.hero_spots.length);const jt=on(bt,Xt,Ws);ct.add(jt.group),Os.add(jt.shadowGroup);const Ri=eo();function Gi(t,a,o,_,p,f,m,z,R,U,q){const J=new Ua;J.setAttribute("position",new Te(Ri.position,3)),J.setAttribute("aFaceId",new Te(Ri.faceId,1)),J.setIndex(new Te(Ri.index,1));const le=new Float32Array(t*4),Ie=new Float32Array(t*4);let oe=q;const fe=()=>(oe=oe*1664525+1013904223>>>0,oe/4294967296);for(let $=0;$<t;$++)le[$*4]=fe()*o.x,le[$*4+1]=fe()*o.y,le[$*4+2]=fe()*o.z,le[$*4+3]=fe(),Ie[$*4]=z[0],Ie[$*4+1]=z[1],Ie[$*4+2]=z[2],Ie[$*4+3]=R+fe()*(U-R);J.setAttribute("aSeed",new ds(le,4)),J.setAttribute("aColor",new ds(Ie,4)),J.instanceCount=t;const ce=new L(p,f,m),te=new Ut({glslVersion:Lt,vertexShader:Ko,fragmentShader:jo,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:o},uVelocity:{value:_},uVoxSize:{value:ce.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Ga}),se=new ye(J,te);return se.frustumCulled=!1,{mesh:se,mat:te,geo:J,baseSize:ce}}const Ui=Si*2+80,Li=Bi*2+80,et=Gi(24e3,new L(lt.x-20,lt.y,lt.z-20),new L(Ui,440,Li),new L(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),tt=Gi(24e3,new L(lt.x-20,lt.y,lt.z-20),new L(Ui,440,Li),new L(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),st=Gi(1e4,new L(lt.x-40,Ya.y+40,lt.z-40),new L(Ui,36,Li),new L(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);ct.add(et.mesh),ct.add(tt.mesh),ct.add(st.mesh);const De=new rn,Vs=new $t,vo=new Rs(-1,1,1,-1,-1,1),tr={value:new nt(0,0)},sr={value:.234},ir={value:new nt(window.innerWidth,window.innerHeight)},ar=t=>new Ut({glslVersion:Lt,vertexShader:Jo,fragmentShader:Qo,uniforms:{...Ws,uInstOffset:{value:t},uPanPx:tr,uScale:sr,uViewport:ir},depthTest:!1,depthWrite:!1,side:vi}),rr=ar(new L(0,0,0));let Kt=null,ut=null;const vs=[];if(He){Kt=new ye(He.heroStatic,rr),Kt.frustumCulled=!1,Kt.renderOrder=0,Vs.add(Kt),ut=new ye(He.fullStatic,rr),ut.frustumCulled=!1,ut.visible=!1,ut.renderOrder=0,Vs.add(ut);for(let t=0;t<ge.spots_100.length;t++){const a=ge.spots_100[t],o=t%He.knights.length,_=ar(new L(a[0],a[1],a[2])),p=new ye(He.knights[o][0],_);p.frustumCulled=!1;const f=a[0]+a[1]+a[2];p.renderOrder=10+f,Vs.add(p),vs.push({mesh:p,mat:_,arch:o,phase:t*.137,spot:a,depth:f})}}let qs=0,Hi=0;function bo(){const t=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],o=a[qs%a.length];qs++;const _=new L(Xt.x+o[0],Xt.y-1,Xt.z+o[1]),p=11;let f=0;const m=(z,R)=>{for(const U of z){const q=U.origin[0],J=U.origin[1],le=U.origin[2],Ie=16*R;if(_.x+p<q||_.x-p>q+Ie||_.y+p<J||_.y-p>J+Ie||_.z+p<le||_.z-p>le+Ie)continue;const oe=U.geometry.getAttribute("aPos"),fe=U.geometry.getAttribute("aColor"),ce=oe.array,te=fe.array;let se=!1;for(let $=0;$<oe.count;$++){const je=q+ce[$*3]*R,at=J+ce[$*3+1]*R,pe=le+ce[$*3+2]*R,Ae=je-_.x,pt=at-_.y,Ts=pe-_.z,Ft=Math.hypot(Ae,pt*.7,Ts);if(Ft<p){const ls=Math.round((1-Ft/p)*6.5/R);ce[$*3+1]=Math.max(0,ce[$*3+1]-ls);const Pe=Math.max(0,1-Ft/(p*.55));te[$*3]=Math.min(255,Math.round(te[$*3]*.25+Pe*185)),te[$*3+1]=Math.min(255,Math.round(te[$*3+1]*.22+Pe*65)),te[$*3+2]=Math.round(te[$*3+2]*.2),se=!0}}se&&(oe.needsUpdate=!0,fe.needsUpdate=!0,f++)}};m(ve.static1x,1),m(ve.static2x,2),m(ve.static4x,4),Hi=performance.now()-t,jt.triggerExplosion(new L(_.x,_.y+5,_.z)),De.invalidateCache(),console.log(`[crater] Carved ${f} chunks in ${Hi.toFixed(2)} ms`)}const Di=ee?125:ge.kh*Math.sqrt(2/3)/.3,Wi=ee?285:520,or=()=>ee?430:520*Math.max(2,ae),wo=()=>ee?680:760*Math.max(2,ae),yo=ee?950:2100,Me=new Rs(-100,100,100,-100,10,6400);let D=!ee&&i&&ms!=="tri2d"&&ms!=="3d"&&ms!=="2d"?"gpu":ms==="3d"?"3d":ms==="2d"&&He?"2d":"tri2d";const Qt=Math.atan(1/Math.SQRT2),E={camX:i?i.tier.wx*.5:256,camY:i?i.tier.wy>=192?Math.round(48*(i.tier.wx/512)):38:48,camZ:i?i.tier.wz*.5:256,orthoH:i?i.tier.wx*.28:184,yaw:Math.PI*.25,pitch:Qt};let We=!0,dt=0,wt=!1,Ht=!1,nr=Math.PI*.25,Oi=0,$i=Qt,Ys=Math.PI*.25,Jt=1,lr=.34;function yt(t,a=.34){dt=(t%4+4)%4,Ys=Math.PI*.25+dt*(Math.PI*.5),nr=E.yaw,Oi=Nr(Ys,E.yaw),$i=E.pitch,Math.abs(Oi)<.002&&Math.abs(E.pitch-Qt)<.002?(E.yaw=Ys,E.pitch=Qt,wt=!1,Ht=!1,Jt=1,$e(!1)):(wt=!0,Ht=!0,Jt=0,lr=a,$e(!0,`Snapping to ${Vt[dt]} (${dt*90}°) locked isometric…`))}let Oe=E.orthoH,Xs=E.camX,Zs=E.camZ,ft=1.4,bs=0,Q=!1;function Ni(){if(!i)return;const t=i.tier;E.camX=t.wx*.5,E.camY=t.wy>=256?48:38,E.camZ=t.wz*.5,E.orthoH=t.wx*.28,Oe=E.orthoH,Xs=E.camX,Zs=E.camZ,ft=1.1,Q=!0}let ht=!Va,ws=!1,zt=!ee,be=ee?Je.length:100,kt=8,Le="auto",Ce=ee?0:2,Fe=ee?"wide":"hero",ys=!0;const Dt=Math.atan(1/Math.SQRT2),zo=.16,ko=1.44;let we=0,Ee=0,Re=Dt,St=!1,_t=!1,cr=0,Vi=0,qi=Dt,js=0,es=1,ur=.34;const Ks=ee?Wi:Di,zs=new L(Ls.x,gt.y+60,Ls.z),Qs=ee?zs:bt;let he=Ks,Ve=Ks;const Se=Qs.clone(),qe=Qs.clone();let Bt=!1,mt=1,dr=.44,Yi=Ks,Js=Ks;const fr=Qs.clone(),ei=Qs.clone();let Ye=12,ts=8,Mt="",ss={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},Wt=!1,_e=0;const ti=new xi(.24,.34,.56);function So(){const t=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,t),o=Math.min(410,640*a),_=o*.74,p=Math.min(820,1260*a),f=p*.78;return{b1Lo:_,b1Hi:o,b2Lo:f,b2Hi:p}}function is(){return Le==="1x"?1:Le==="2x"?2:Le==="4x"?4:_e<.5?1:_e<1.5?2:4}function hr(t,a){$s.visible=t===1,xs.visible=t===2,gs.visible=t===4;const o=t===4?Ai:t===2?Ii:ps,_=t===4?ke.orthoMat4x:t===2?ke.orthoMat2x:ke.orthoMat1x,p=ae>1?be:Math.min(be,100);for(let f=0;f<p;f++){const m=Je[f],z=t===4?ve.knights4x[m.arch]:t===2?ve.knights2x[m.arch]:ve.knights1x[m.arch],R=Math.floor(((a/1.6+m.phase)%1+1)%1*z.length)%z.length,U=z[R];m.main.geometry=U,m.main.material=o,m.key.geometry=U,m.key.material=_,m.nearFire&&(m.pl.geometry=U);const q=t>1?Math.round(m.spot[0]/t)*t:m.spot[0],J=t>1?Math.round(m.spot[1]/t)*t:m.spot[1],le=t>1?Math.round(m.spot[2]/t)*t:m.spot[2];(m.main.position.x!==q||m.main.position.y!==J||m.main.position.z!==le)&&(m.main.position.set(q,J,le),m.main.updateMatrix(),m.key.position.set(q,J,le),m.key.updateMatrix(),m.pl.position.set(q,J,le),m.pl.updateMatrix())}for(const f of Zt){const m=ve.sculpted[f.archIdx],z=t===4?m.g4x:t===2?m.g2x:m.g1x;f.main.geometry=z,f.main.material=o,f.key.geometry=z,f.key.material=_,f.pl.visible&&(f.pl.geometry=z);const R=f.hover?Math.round(Math.sin(a*2.2)*2)*t:0,U=t>1?Math.round(f.spot[0]/t)*t:f.spot[0],q=(t>1?Math.round(f.spot[1]/t)*t:f.spot[1])+R,J=t>1?Math.round(f.spot[2]/t)*t:f.spot[2];(f.main.position.x!==U||f.main.position.y!==q||f.main.position.z!==J)&&(f.main.position.set(U,q,J),f.main.updateMatrix(),f.key.position.set(U,q,J),f.key.updateMatrix(),f.pl.position.set(U,q,J),f.pl.updateMatrix())}jt.update(a,0,t),_r(t)}function _r(t){const a=Math.max(1,he/160),o=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),_=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),p=Math.max(.25,Math.min(1,Math.pow(a,-.55))),f=t>=4?1:tt.baseSize.y;et.mat.uniforms.uVoxSize.value.set(et.baseSize.x*t,et.baseSize.y*t,et.baseSize.z*t),tt.mat.uniforms.uVoxSize.value.set(tt.baseSize.x*t,f*t,tt.baseSize.z*t),st.mat.uniforms.uVoxSize.value.set(st.baseSize.x*t,st.baseSize.y*t,st.baseSize.z*t),et.mat.uniforms.uAlphaScale.value=_,tt.mat.uniforms.uAlphaScale.value=o,st.mat.uniforms.uAlphaScale.value=p;const m=(ee?.35:1)*(t>=4?.55:t>=2?.78:1);et.geo.instanceCount=Math.round((Ce===3?16e3:8e3)*m),tt.geo.instanceCount=Math.round((Ce===3?16e3:1e4)*m),st.geo.instanceCount=Math.round((Ce===3?8e3:3500)*m)}function Be(){const t=D==="gpu"&&i!==null;qt.style.display=t?"block":"none",de.domElement.style.display=t?"none":"block",x.style.display=t?"flex":"none",j.style.display=t?"flex":"none",b.style.display=t?"flex":"none",t&&i&&(i.resize(window.innerWidth,window.innerHeight),i.reconfigureContext());const a=is();$s.visible=a===1,xs.visible=a===2,gs.visible=a===4;for(const p of Ja){const f=p.gx<ae&&p.gz<ae;p.q1.visible=f,p.q2.visible=f,p.q4.visible=f}Ws.uLightCount.value=kt,jt.setVisible(zt),De.quadMat.uniforms.uGridLine.value=ws?.55:0;const o=ae>1?be:Math.min(be,Math.min(100,Je.length));for(let p=0;p<Je.length;p++){const f=p<o,m=Je[p];m.main.visible=f,m.key.visible=f,m.pl.visible=f&&m.nearFire;const z=a>1?Math.round(m.spot[0]/a)*a:m.spot[0],R=a>1?Math.round(m.spot[1]/a)*a:m.spot[1],U=a>1?Math.round(m.spot[2]/a)*a:m.spot[2];(m.main.position.x!==z||m.main.position.y!==R||m.main.position.z!==U)&&(m.main.position.set(z,R,U),m.main.updateMatrix(),m.key.position.set(z,R,U),m.key.updateMatrix(),m.pl.position.set(z,R,U),m.pl.updateMatrix()),p<vs.length&&(vs[p].mesh.visible=p<Math.min(be,100))}for(const p of Zt){const f=a>1?Math.round(p.spot[0]/a)*a:p.spot[0],m=a>1?Math.round(p.spot[1]/a)*a:p.spot[1],z=a>1?Math.round(p.spot[2]/a)*a:p.spot[2];!p.hover&&(p.main.position.x!==f||p.main.position.y!==m||p.main.position.z!==z)&&(p.main.position.set(f,m,z),p.main.updateMatrix(),p.key.position.set(f,m,z),p.key.updateMatrix(),p.pl.position.set(f,m,z),p.pl.updateMatrix())}et.mesh.visible=Ce===1||Ce===3,tt.mesh.visible=Ce===2||Ce===3,st.mesh.visible=Ce>0;const _=ee?.35:1;if(et.geo.instanceCount=Math.round((Ce===3?16e3:8e3)*_),tt.geo.instanceCount=Math.round((Ce===3?16e3:1e4)*_),st.geo.instanceCount=Math.round((Ce===3?8e3:3500)*_),Kt&&ut){const p=he>230||Fe!=="hero";Kt.visible=!p,ut.visible=p}}function Bo(){const t=window.innerWidth,a=window.innerHeight,o=t/Math.max(1,a),_=he*.5,p=_*o;Me.left=-p,Me.right=p,Me.top=_,Me.bottom=-_,Me.updateProjectionMatrix();const f=Math.cos(Re),m=Math.sin(Re),z=Math.PI*.25-Ee,R=new L(Math.cos(z)*f,m,Math.sin(z)*f);Me.position.copy(Se).addScaledVector(R,yo),Me.up.set(0,1,0),Me.lookAt(Se),Me.updateMatrixWorld(!0),ir.value.set(t,a);const U=Se.x-Se.z,q=-Se.x+2*Se.y-Se.z;tr.value.set(-U*17.320508,-q*10);const J=a*Math.sqrt(2/3)/(he*20);sr.value=J}function Mo(t){const a=D==="2d"?1:is(),o=a===4?Ai:a===2?Ii:ps,_=a===4?ke.orthoMat4x:a===2?ke.orthoMat2x:ke.orthoMat1x,p=ae>1?be:Math.min(be,Je.length);for(let f=0;f<p;f++){const m=Je[f],z=a===4?ve.knights4x[m.arch]:a===2?ve.knights2x[m.arch]:ve.knights1x[m.arch],R=Math.floor(((t/1.6+m.phase)%1+1)%1*z.length)%z.length,U=z[R];if(m.main.geometry=U,m.main.material=o,m.key.geometry=U,m.key.material=_,m.nearFire&&(m.pl.geometry=U),He&&f<vs.length){const q=vs[f];q.mesh.geometry=He.knights[q.arch][R]}}for(const f of Zt){const m=ve.sculpted[f.archIdx],z=a===4?m.g4x:a===2?m.g2x:m.g1x;if(f.main.geometry=z,f.main.material=o,f.key.geometry=z,f.key.material=_,f.pl.visible&&(f.pl.geometry=z),f.hover){const R=Math.round(Math.sin(t*2.2)*2)*a,U=a>1?Math.round(f.spot[0]/a)*a:f.spot[0],q=(a>1?Math.round(f.spot[1]/a)*a:f.spot[1])+R,J=a>1?Math.round(f.spot[2]/a)*a:f.spot[2];f.main.position.y!==q&&(f.main.position.set(U,q,J),f.main.updateMatrix(),f.key.position.set(U,q,J),f.key.updateMatrix(),f.pl.position.set(U,q,J),f.pl.updateMatrix())}}}function Xi(t,a,o,_=!0){const p=D==="2d"?1:is();o||(Mo(t),Qa(t),jt.update(t,a,p),et.mat.uniforms.uTime.value=t,tt.mat.uniforms.uTime.value=t,st.mat.uniforms.uTime.value=t),_r(p),Bo(),o||ke.updateDynamic(de,Os,Fi,Ka()[0],p);const f=window.innerWidth,m=window.innerHeight,z=f/Math.max(1,m);if(D==="tri2d"&&!o){const R=Le==="auto"&&_e>.005&&_e<.995,U=Le==="auto"&&_e>1.005&&_e<1.995;if(R||U){const q=R?1:2,J=R?2:4,le=R?_e:_e-1;ss=De.renderBlended(de,Me,Se,he,z,we,Yt,ct,ti,q,J,le,Ie=>hr(Ie,t),f,m),hr(p,t)}else{const q=De.configureForCamera(Me,Se,he,z,we,p)+`|L${kt}|D${qs}|W${ae}`;ss=De.render(de,Ne,Yt,ct,ti,q,ht&&_,f,m)}}else D==="2d"&&!o?(de.setRenderTarget(null),de.setScissorTest(!1),de.setViewport(0,0,f,m),de.setClearColor(ti,1),de.clear(!0,!0,!1),de.render(Vs,vo)):(de.setRenderTarget(null),de.setScissorTest(!1),de.setViewport(0,0,f,m),de.setClearColor(ti,1),de.clear(!0,!0,!1),de.render(Yt,Me),de.render(ct,Me))}let ks=!1;async function Zi(){if(ks)return;if(ks=!0,D==="gpu"&&i){u.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Mt=await i.runCeilingBench(f=>{Mt=f,u.textContent=`Running WebGPU Compute Ceiling Bench…
${f}`})}finally{ks=!1}return}const t={renderMode:D,useTriCache:ht,showProps:zt,nKnights:be,nLights:kt,lodMode:Le,worldGrid:ae,weatherIdx:Ce,viewPreset:Fe,camSize:he,yaw:Ee,pitch:Re,angleIdx:we,lodPos:_e,tgt:Se.clone()},a=ee?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],_=[ee?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],p=new Uint8Array(4);for(const f of a){D=f.mode,ht=f.cache,ae=f.grid,zt=!ee,be=f.knights,kt=f.lights,Le=f.lod,_e=f.lod==="4x"?2:f.lod==="2x"?1:0,Ce=f.weather,Fe=f.view,we=0,Ee=0,Re=Dt,he=f.view==="mega"?or():f.view==="wide"?Wi:Di,Se.copy(f.view==="mega"?ae>1?Ti(ae):zs:f.view==="wide"?ee?zs:Ls:bt),De.invalidateCache(),Be();for(let q=0;q<10;q++)Xi(Ye+q*.016,.016,!1),Ne.readPixels(0,0,1,1,Ne.RGBA,Ne.UNSIGNED_BYTE,p),await new Promise(J=>requestAnimationFrame(J));const m=[];for(let q=0;q<30;q++){const J=performance.now();Xi(Ye+q*.016,.016,!1),Ne.readPixels(0,0,1,1,Ne.RGBA,Ne.UNSIGNED_BYTE,p),m.push(performance.now()-J),await new Promise(le=>requestAnimationFrame(le))}m.sort((q,J)=>q-J);const z=m[Math.floor(m.length/2)],R=m[Math.floor(m.length*.95)],U=`${f.name.padEnd(20)} med=${z.toFixed(2)} ms  p95=${R.toFixed(2)} ms  (${(1e3/Math.max(.01,z)).toFixed(0)} fps)`;_.push(U),console.log("[web-bench]",U),Mt=_.join(`
`),u.textContent=`Running benchmark (${_.length-1}/${a.length})...
${Mt}`}D=t.renderMode,ht=t.useTriCache,ae=t.worldGrid,zt=t.showProps,be=t.nKnights,kt=t.nLights,Le=t.lodMode,_e=t.lodPos,Ce=t.weatherIdx,Fe=t.viewPreset,he=t.camSize,Ve=t.camSize,we=t.angleIdx,Ee=t.yaw,Re=t.pitch,Se.copy(t.tgt),qe.copy(t.tgt),De.invalidateCache(),Be(),Y(),ks=!1}const si=document.getElementById("btn-mode"),ji=document.getElementById("btn-gpu-tier-top"),Ki=document.getElementById("btn-gpu-fx-top"),Qi=document.getElementById("btn-gpu-tod-top"),ii=document.getElementById("btn-gpu-tactics-top"),mr=document.getElementById("btn-gpu-bench-top"),Ji=document.getElementById("btn-gpu-tier"),ea=document.getElementById("btn-gpu-fx"),ta=document.getElementById("btn-gpu-tod"),sa=document.getElementById("btn-gpu-weather"),ia=document.getElementById("btn-gpu-map"),ai=document.getElementById("btn-gpu-tactics"),aa=document.getElementById("btn-gpu-elem"),ra=document.getElementById("btn-gpu-turn"),oa=document.getElementById("btn-gpu-clear-craters"),ri=document.getElementById("btn-world"),na=document.getElementById("btn-turn"),Ss=document.getElementById("btn-cache"),Bs=document.getElementById("btn-grid"),Ms=document.getElementById("btn-props"),la=document.getElementById("btn-crater-quick"),ca=document.getElementById("btn-view-quick"),oi=document.getElementById("btn-drawer"),ua=document.getElementById("btn-knights"),ni=document.getElementById("btn-lights"),li=document.getElementById("btn-weather"),da=document.getElementById("btn-bench"),Co=document.getElementById("btn-rot-l"),To=document.getElementById("btn-rot-r"),Po=document.getElementById("btn-zoom-in"),Fo=document.getElementById("btn-zoom-out");function fa(t){s.classList.toggle("collapsed",!t),oi.textContent=t?"Controls ▴":"Controls ▾",oi.classList.toggle("active",t)}function $e(t,a){g.classList.toggle("visible",t),v.classList.toggle("visible",t),Oa.classList.toggle("visible",t),a&&(v.textContent=a)}function ha(){const t=D==="gpu"?E.yaw-Math.PI*.25:Ee,a=D==="gpu"?E.pitch:Re,o=t*180/Math.PI;fo.style.transform=`rotate(${-o.toFixed(1)}deg)`;const _=(Math.round(t/(Math.PI*.5))%4+4)%4;for(let f=0;f<4;f++)ho[f].classList.toggle("nearest",f===_);const p=Math.round(a*180/Math.PI);Oa.textContent=`${p}°`}const _a=[];for(const t of Gt){const a=document.createElement("div");a.className="hero-card";const o=t.isSoloAce?"⚡ SOLO ACE":`👑 ${t.subMax}/${t.subMax}`;a.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${t.idx+1}]</span> ${t.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${t.role}</span><span>${t.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${t.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${t.isSoloAce?" solo":""}">${o}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,a.title=`${t.name} (${t.role}) — ${t.desc}`,a.onclick=()=>{if(i&&i.selectHero(t.idx)){const p=i.getActiveHeroWorldPos();p&&(E.camX=p[0],E.camZ=p[1]),Q=!0,re(!0),Y()}};const _=a.querySelector(".strat-pill");_.onclick=p=>{if(p.stopPropagation(),!i)return;const f=i.cycleCommanderStrategy(t.idx),m=ot[f]??ot[0];G.textContent=`📋 ${t.name.toUpperCase()} → ${m.icon} ${m.name}`,G.className="visible guard",os=performance.now()+1500,Q=!0,re(!0)},j.appendChild(a),_a.push(a)}const ma=[];for(const t of Gt){const a=document.createElement("div");a.className="brief-row";const o=ot.map(_=>`<button class="brief-sbtn" data-strat="${_.code}" title="${_.desc}">${_.icon} ${_.name}</button>`).join("");a.innerHTML=`<div class="brief-row-top"><span>[${t.idx+1}] ${t.name} · ${t.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${o}</div><div class="brief-desc"></div>`,a.querySelectorAll(".brief-sbtn").forEach(_=>{_.onclick=()=>{if(!i)return;const p=parseInt(_.dataset.strat||"0",10);i.setCommanderStrategy(t.idx,p),Q=!0,re(!0)}}),so.appendChild(a),ma.push(a)}let it=!1,pr=!1,Ge=!1,pa=0,Xe=!1,Ct=[],xr=-1,as=!0,rs=!1;const xe={...Dr};function ci(){const t=(a,o,_,p)=>{const f=document.getElementById(a),m=document.getElementById(o);f&&(f.value=String(_)),m&&(m.textContent=p)};t("ts-speed","tv-speed",xe.moveSpeed,`${Math.round(xe.moveSpeed)}`),t("ts-sprint","tv-sprint",xe.sprintMult,`${xe.sprintMult.toFixed(2)}×`),t("ts-jump","tv-jump",xe.jumpForce,`${Math.round(xe.jumpForce)}`),t("ts-grav","tv-grav",xe.gravity,`${Math.round(xe.gravity)}`),t("ts-accel","tv-accel",xe.accelGround,`${Math.round(xe.accelGround)}`),t("ts-dash","tv-dash",xe.dashSpeed,`${Math.round(xe.dashSpeed)}`),t("ts-climb","tv-climb",xe.climbSpeed,`${Math.round(xe.climbSpeed)}`),t("ts-windup","tv-windup",xe.windupScale,`${xe.windupScale.toFixed(2)}×`)}const Tt=(t,a)=>{const o=document.getElementById(t);o&&(o.oninput=()=>{xe[a]=parseFloat(o.value),ci(),i&&i.setHeroTuning(xe)})};Tt("ts-speed","moveSpeed"),Tt("ts-sprint","sprintMult"),Tt("ts-jump","jumpForce"),Tt("ts-grav","gravity"),Tt("ts-accel","accelGround"),Tt("ts-dash","dashSpeed"),Tt("ts-climb","climbSpeed"),Tt("ts-windup","windupScale"),ci();function xa(t){i&&(Ge=!1,Xe=!1,it=!1,rs=!1,as=!0,i.setSandboxMode(t),i.setHeroTuning(xe),fs.textContent="⏱ Real-Time: ON",fs.classList.add("active"),hs.textContent="🎯 Dummy: OFF",hs.classList.remove("active"),Ni(),Q=!0,re(!0),Y())}Us.onclick=()=>{var a;if(!i)return;const t=((a=i.getBloodHud())==null?void 0:a.sandboxMode)??!1;xa(!t)},co.onclick=()=>xa(!1),fs.onclick=()=>{i&&(as=!as,i.setSandboxRealtime(as),fs.textContent=`⏱ Real-Time: ${as?"ON":"FREEZE"}`,fs.classList.toggle("active",as))},hs.onclick=()=>{i&&(rs=i.toggleSandboxDummy(),hs.textContent=`🎯 Dummy: ${rs?"ON":"OFF"}`,hs.classList.toggle("active",rs),Q=!0)},lo.onclick=()=>{Object.assign(xe,Dr),ci(),i&&i.setHeroTuning(xe)};function gr(t){if(Ct=t,xr=t.length,Ue.min="0",Ue.max=String(Math.max(0,t.length-1)),Ha.innerHTML="",t.length<=1)return;const a=Math.max(1,t.length-1);for(const o of t){if(o.eventTag===0)continue;const _=document.createElement("span"),p=o.eventTag===3?"magic":o.eventTag===4?"parry":o.eventTag===1||o.eventTag===5?"round":"";_.className=`tl-pip ${p}`,_.style.left=`${o.idx/a*100}%`;const f=o.eventTag===1?"Round Start":o.eventTag===2?"Hero Switch":o.eventTag===3?"Big Magic":o.eventTag===4?"Perfect Parry":"Round End";_.title=`Rewind Point: ${f} (R${o.round} · ${o.elapsedS.toFixed(1)}s)`,_.onclick=()=>{i&&(Ge=!1,Ue.value=String(o.idx),i.scrubTimeline(o.idx),Q=!0,re(!0))},Ha.appendChild(_)}}io.onclick=()=>{it=!0,ze.classList.remove("visible"),i&&!Xe&&(Xe=!0,Oe=i.tier.wx*.72,yi.textContent="🔍 Zoom In")},Gs.onclick=()=>{i&&(Ge=!1,Xe=!1,it=!1,i.nextTurn(Ye),Oe=i.tier.wx*.28,Q=!0,re(!0),Y())},Wa.onclick=()=>Gs.click(),oo.onclick=()=>{it=!it,re(!0)},yi.onclick=()=>{i&&(Xe=!Xe,Oe=i.tier.wx*(Xe?.72:.28),Xe&&(E.camX=i.tier.wx*.5,E.camZ=i.tier.wz*.5),yi.textContent=Xe?"🔍 Zoom In":"🔍 Zoom Out")},Da.onclick=()=>{!i||Ct.length<=1||(Ge=!Ge,Ge&&(it=!0,(parseInt(Ue.value,10)||0)>=Ct.length-1&&(Ue.value="0",i.scrubTimeline(0))),re(!0))},Ue.oninput=()=>{if(!i)return;Ge=!1,it=!0;const t=parseInt(Ue.value,10)||0;i.scrubTimeline(t),Q=!0,re(!0)},zi.onclick=()=>{if(!i)return;const t=parseInt(Ue.value,10)||0;if(i.rewindToTimeline(t)){Ge=!1,Xe=!1,it=!1,Oe=i.tier.wx*.28;const a=i.getActiveHeroWorldPos();a&&(E.camX=a[0],E.camZ=a[1]),Q=!0,re(!0),Y()}};let vr=0,os=0,ga=!1;function Cs(){if(!i)return[256,256];const t=i.tier.wx/512,a=i.getBloodUnits(),o=i.getBloodHud();if(Ma)return[Sa,Ba];const _=o?a[o.selectedIdx]:a[0];let p=1/0,f=256*t,m=196*t;for(const z of a){if(!z.alive||z.team!==1)continue;const R=_?z.posX-_.posX:0,U=_?z.posZ-_.posZ:0,q=R*R+U*U;q<p&&(p=q,f=z.posX*t,m=z.posZ*t)}return[f,m]}function Eo(t){const a=nn[t];a&&(G.textContent=a.text,G.className=`visible ${a.cls}`,os=performance.now()+1650)}let br=0;function re(t=!1){if(!i||D!=="gpu")return;const a=performance.now();if(os>0&&a>=os&&(G.classList.remove("visible"),os=0),!t&&a-br<50)return;br=a;const o=i.getBloodHud();if(!o)return;o.combatEventSeq>vr&&(vr=o.combatEventSeq,o.lastCombatEvent>0&&Eo(o.lastCombatEvent));const _=o.sandboxMode,p=!_&&o.activeSide===2;if(p&&!pr){it=!1,Ge=!1;const te=i.readTimelineMeta();gr(te),te.length>0&&(Ue.value=String(te.length-1))}pr=p,no.classList.toggle("visible",_),j.style.display=_||p?"none":"flex",b.style.display=p?"none":"flex",ao.classList.toggle("visible",p);const f=document.getElementById("sands-wrap");f&&(f.style.display=_?"none":"flex");const m=o.timeLeftMs/1e3,z=Math.max(.1,o.timeMaxMs/1e3);if(X.textContent=_?"🧪 SANDBOX LAB · 1 KNIGHT":p?`🎞️ ROUND ${o.round} REVIEW · ${o.aliveHeroes}v${o.aliveEnemies}`:`⚔️ ROUND ${o.round} · ${o.aliveHeroes}v${o.aliveEnemies}`,P.textContent=_?"FREE ROAM":`${m.toFixed(1)}s / ${z.toFixed(0)}s`,w.style.width=_?"100%":`${Math.max(0,Math.min(100,m/z*100)).toFixed(1)}%`,w.classList.remove("enemy"),ze.classList.toggle("visible",p&&!it),p){o.timelineLen!==xr&&gr(i.readTimelineMeta()),Nt.textContent=`📋 END OF ROUND ${o.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,to.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${o.round+1}`,Gs.textContent=`▶ Begin Round ${o.round+1} (20s) [Enter]`,Gs.classList.remove("enemy-next"),Wa.textContent=`▶ Start Round ${o.round+1} [Enter]`,Da.textContent=Ge?"⏸ Pause":"▶ Replay",zi.disabled=o.sandCharges<=0||Ct.length===0,zi.textContent=`⏳ Rewind Here (${o.sandCharges}/${o.sandMax})`;const te=Math.max(0,Math.min(Ct.length-1,parseInt(Ue.value,10)||0)),se=Ct[te],$=(se==null?void 0:se.eventTag)===3?" · 🔮 Big Magic":(se==null?void 0:se.eventTag)===4?" · ⚡ Parry":(se==null?void 0:se.eventTag)===2?" · 🔄 Switch":"";ro.textContent=se?`🎞️ TIMELINE · R${se.round} (${se.elapsedS.toFixed(1)}s / 20.0s)${$}`:`🎞️ TIMELINE · R${o.round}`}W.style.display="none";const R=ln[o.activeMoveState]??"IDLE",U=o.activeGuardState===3?"⚡ PARRY!":o.activeGuardState===2?"✨ PARRY RDY":R;S.textContent=p?"🎞️ REVIEW BREAK":`${U} · Y${o.activeAltY}`,S.className=p?"guard":o.activeMoveState===11?"fly":o.activeMoveState===10||o.activeMoveState===4?"climb":o.activeMoveState===8||o.activeGuardState>=1&&o.activeGuardState<=3?"guard":o.activeMoveState===9||o.activeGuardState===4?"evade":o.activeMoveState===5?"fly":o.activeMoveState===2||o.activeMoveState===7?"sprint":o.activeMoveState===6?"crawl":"";const q=Gt[o.selectedIdx]??Gt[0];ne.textContent=`⚔️ ${q.primaryName}`,T.textContent=`💥 ${q.specialName}`,C.textContent=`💨 ${q.evadeName}`,M.classList.toggle("guard-on",!p&&(o.activeGuardState===1||o.activeGuardState===2||o.activeGuardState===3)),F.classList.toggle("evade-on",!p&&(o.activeMoveState===9||o.activeGuardState===4));const J=o.activeTurnStamMs/1e3,le=Math.max(.1,o.activeTurnStamMaxMs/1e3),Ie=_?100:Math.max(0,Math.min(100,J/le*100));I.textContent=_?"∞ UNLIMITED":`${J.toFixed(1)}s / ${le.toFixed(1)}s`,k.style.width=`${Ie.toFixed(1)}%`;const oe=!p&&o.activeCastRemMs>0&&o.activeCastTotalMs>0,fe=!_&&!p&&o.activeTurnStamMs<=0;if(p)d.textContent=Ge?`▶ REPLAYING ROUND ${o.round}`:`📋 ROUND ${o.round} REVIEW & STRATEGY`,d.className=Ge?"flowing":"casting",y.style.display="none";else if(oe){const te=o.activeCastRemMs/1e3,se=Math.max(0,Math.min(100,(1-o.activeCastRemMs/o.activeCastTotalMs)*100)),$=o.activeRole===2?"CHANNELING SPELL":o.activeRole===1?"DRAWING BOW":"WINDING UP";d.textContent=`⚡ ${$} (${te.toFixed(1)}s)`,d.className="casting",y.style.display="flex",V.textContent=$,A.textContent=`${te.toFixed(1)}s`,O.style.width=`${se.toFixed(1)}%`}else if(fe)d.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",d.className="tired",y.style.display="none";else if(o.timeFlowing)d.textContent=_?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · SIMULTANEOUS",d.className="flowing",y.style.display="none";else{const te=o.activeEnemyCasts>0||o.activeProjectiles>0?` · ${o.activeEnemyCasts} Casts / ${o.activeProjectiles} Bolts`:"";d.textContent=`⏸ TIME FROZEN${te}`,d.className="",y.style.display="none"}for(let te=0;te<3;te++)B[te].classList.toggle("spent",te>=o.sandCharges);H.disabled=_||o.sandCharges<=0||o.checkpointCount<=0,H.textContent=`⏳ Rewind (${o.sandCharges}/${o.sandMax}) [U]`;const ce=i.getBloodUnits();for(let te=0;te<_a.length;te++){const se=_a[te],$=ce[te];if(!$)continue;const je=!p&&te===o.selectedIdx&&$.alive,at=!_&&!p&&$.alive&&$.turnStamLeft<=.01;se.classList.toggle("active",je),se.classList.toggle("tired",at),se.classList.toggle("dead",!$.alive);const pe=se.querySelector(".hero-tag");pe&&($.alive?je&&at?(pe.textContent="⚡ TIRED",pe.className="hero-tag tired"):je?(pe.textContent="🎮 YOU",pe.className="hero-tag you"):at?(pe.textContent="🤖 CPU·0s",pe.className="hero-tag tired"):(pe.textContent="🤖 CPU",pe.className="hero-tag cpu"):(pe.textContent="KO",pe.className="hero-tag"));const Ae=$.maxHp>0?Math.max(0,Math.min(100,($.chp+$.mhp)/$.maxHp*100)):0,pt=se.querySelector(".hero-hp-fill");pt&&(pt.style.width=`${Ae.toFixed(0)}%`);const Ts=$.turnStamMax>.01?Math.max(0,Math.min(100,$.turnStamLeft/$.turnStamMax*100)):0,Ft=se.querySelector(".hero-tstam-fill");Ft&&(Ft.style.width=`${Ts.toFixed(0)}%`);const ls=se.querySelector(".hero-tstam-val");ls&&(ls.textContent=`${Math.max(0,$.turnStamLeft).toFixed(1)}s / ${$.turnStamMax.toFixed(1)}s`);const Pe=se.querySelector(".hero-cast-fill");if(Pe){const ue=$.castTotal>.01&&$.castRem>0?(1-$.castRem/$.castTotal)*100:0;Pe.style.width=`${ue.toFixed(0)}%`}const Et=Gt[te],Ot=se.querySelector(".hero-squad-badge");if(Ot&&Et)if(Et.isSoloAce)Ot.textContent="⚡ SOLO ACE";else{let ue=0;for(const Ke of ce)Ke.isSubunit&&Ke.commanderIdx===te&&Ke.alive&&ue++;Ot.textContent=`👑 ${ue}/${Et.subMax} Squad`}const Ps=se.querySelector(".strat-pill");if(Ps){const ue=ot[$.strategy]??ot[0];Ps.textContent=`${ue.icon} ${ue.name}`,Ps.className=`strat-pill ${ue.cls}`}if(p&&ma[te]&&Et){const ue=ma[te];ue.classList.toggle("dead",!$.alive);let Ke=0;for(const cs of ce)cs.isSubunit&&cs.commanderIdx===te&&cs.alive&&Ke++;const Ca=Et.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${Ke}/${Et.subMax} CPU Sub-Units`,hi=ue.querySelector(".brief-meta");hi&&(hi.textContent=`HP ${$.chp+$.mhp}/${$.maxHp} · ${Ca}`);const Ta=ot[$.strategy]??ot[0],Fr=ue.querySelector(".brief-desc");Fr&&(Fr.textContent=`${Ta.icon} ${Ta.name}: ${Ta.desc}`),ue.querySelectorAll(".brief-sbtn").forEach(cs=>{cs.classList.toggle("selected",parseInt(cs.dataset.strat||"0",10)===$.strategy)})}}}W.onclick=()=>{i&&(i.toggleEnemyFastForward(),re(!0))},K.onclick=()=>{if(!i)return;const[t,a]=Cs();i.startHeroAction(t,a,!1,-1),Q=!0,re(!0)},Z.onclick=()=>{if(!i)return;const[t,a]=Cs();i.startHeroAction(t,a,!0,-1),Q=!0,re(!0)},M.onpointerdown=()=>{i&&(ga=!0,i.queueMoveEdge(Lr),Q=!0,re(!0))};const va=()=>{ga=!1};M.onpointerup=va,M.onpointerleave=va,M.onpointercancel=va,F.onclick=()=>{i&&(i.queueMoveEdge(Hr),Q=!0,re(!0))};for(let t=0;t<4;t++)ie[t].onclick=()=>{if(!i)return;const[a,o]=Cs();i.castHeroMagic(t,a,o),Q=!0,re(!0)};H.onclick=()=>{if(i&&i.rewindSand()){const t=i.getActiveHeroWorldPos();t&&(E.camX=t[0],E.camZ=t[1]),Q=!0,re(!0),Y()}};function Y(){const t=D==="gpu"&&i!==null;n.textContent=ee?"Scene: Courtyard":"Scene: Mega-Map";const a=t?"⚡ GPU-COMPUTE":D==="tri2d"?"TRI-2D":D==="3d"?"3D":"2D-INST";if(h.textContent=a,h.classList.toggle("gpu-accent",t),si.textContent=`Mode: ${a}`,si.classList.toggle("active",D==="tri2d"||t),si.classList.toggle("gpu-accent",t),ji.style.display=t?"inline-block":"none",Ki.style.display=t?"inline-block":"none",Qi.style.display=t?"inline-block":"none",ii.style.display=t?"inline-block":"none",Us.style.display=t?"inline-block":"none",mr.style.display=t?"inline-block":"none",Ji.style.display=t?"inline-block":"none",ea.style.display=t?"inline-block":"none",ta.style.display=t?"inline-block":"none",sa.style.display=t?"inline-block":"none",ia.style.display=t?"inline-block":"none",ai.style.display=t?"inline-block":"none",aa.style.display=t?"inline-block":"none",ra.style.display=t?"inline-block":"none",oa.style.display=t?"inline-block":"none",t&&i){const f=i.tier,m=i.lastStats.solidVoxels>0?`${(i.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(f.wx*f.wy*f.wz*.2/1e6)}M`;ji.textContent=`${f.wx}×${f.wy}×${f.wz} (${m} Vox)`,Ji.textContent=`Volume: ${f.label}`,Ki.textContent=`FX: ${i.fxPreset.label.split(" ")[0]}`,ea.textContent=`FX: ${i.fxPreset.label}`,Qi.textContent=`Time: ${i.todLabel}`,ta.textContent=`Time: ${i.todLabel}`,sa.textContent=`Weather: ${i.weatherLabel}`,ia.textContent=`Map: ${i.mapLabel}`,ii.textContent=`Aim Ring: ${i.isTacticalOn?"ON":"OFF"}`,ii.classList.toggle("active",i.isTacticalOn),ai.textContent=`Aim Ring: ${i.isTacticalOn?"ON":"OFF"}`,ai.classList.toggle("active",i.isTacticalOn),aa.textContent=`Element: ${i.elementPreset.label}`;const z=i.getBloodHud(),R=(z==null?void 0:z.sandboxMode)??!1;Us.textContent=R?"⚔️ Battle Mode":"🧪 Sandbox Lab",Us.classList.toggle("active",R),ra.textContent=z?z.activeSide===2?`Start Round ${z.round+1}`:`End Round ${z.round}`:"End Round",oa.textContent=`Reset Battle (${i.lastStats.craterCount})`,la.textContent="Dash Strike! [X]",da.textContent="Run GPU Ceiling Bench"}else la.textContent="Crater!",da.textContent="Run A/B Bench";const o=(2.704*ae*ae).toFixed(1);ri.style.display=ee||t?"none":"inline-block",ri.textContent=`World: ${ae}x${ae} (${o}M)`,ri.classList.toggle("active",ae>1),na.style.display=t?"none":"inline-block",na.textContent=`Turn 90° (${Vt[we]} ${we*90}°)`,Ss.style.display=t?"none":"inline-block",Ss.textContent=`Cache: ${ht?"ON":"OFF"}`,Ss.classList.toggle("active",ht),Bs.style.display=t?"none":"inline-block",Bs.textContent=`Grid: ${ws?"ON":"OFF"}`,Bs.classList.toggle("active",ws),Ms.style.display=t?"none":"inline-block",Ms.textContent=`Props: ${zt?"ON":"OFF"}`,Ms.classList.toggle("active",zt);const _=ee?Je.length+Zt.length:ae>1?be:Math.min(be,100);ua.textContent=ee?`Chars: ${_}`:`Knights: ${_}`,ua.style.display=ee||t?"none":"inline-block",ni.style.display=t?"none":"inline-block",ni.textContent=`Lights: ${kt}`,li.style.display=t?"none":"inline-block",li.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][Ce]}`;const p=t?Fe==="mega"?"Full Vista":Fe==="wide"?"Citadel":"Close-Up":ee?Fe==="mega"?"Overview":Fe==="wide"?"Arena":"Close-Up":Fe==="mega"?"Mega":Fe==="wide"?"Wide":"Hero";ca.textContent=`View: ${p}`,ca.classList.toggle("active",Fe!==(ee?"wide":"hero"))}function ui(t,a=.46){if(Fe=t,D==="gpu"&&i){const o=i.tier;E.camX=o.wx*.5,E.camZ=o.wz*.5,Oe=t==="hero"?o.wx*.24:t==="wide"?o.wx*.48:o.wx*.92,Y();return}Yi=he,Js=t==="mega"?or():t==="wide"?Wi:Di,Ve=Js,fr.copy(Se),ei.copy(t==="mega"?ae>1?Ti(ae):zs:t==="wide"?ee?zs:Ls:bt),qe.copy(ei),mt=0,dr=a,Bt=!0,Y()}function wr(){const t=["hero","wide","mega"],a=t[(t.indexOf(Fe)+1)%t.length];ui(a,.48)}function Pt(t,a=.36){we=(t%4+4)%4,js=we*(Math.PI*.5),cr=Ee,Vi=Nr(js,Ee),qi=Re,Math.abs(Vi)<.002&&Math.abs(Re-Dt)<.002?(Ee=js,Re=Dt,St=!1,_t=!1,es=1,$e(!1),De.invalidateCache()):(St=!0,_t=!0,es=0,ur=a,$e(!0,`Aligning to ${Vt[we]} (${we*90}°) isometric…`)),Y()}function ba(){const t=[];if(i&&t.push("gpu"),t.push("tri2d","3d"),He&&t.push("2d"),D=t[(t.indexOf(D)+1)%t.length],D==="tri2d"){const a=(Math.round(Ee/(Math.PI*.5))%4+4)%4;Pt(a,.34)}else St=!1,_t=!1,$e(!1);Be(),Y()}function ns(t){if(D==="gpu"&&i){const a=i.tier.wx*1.15;Oe=Math.max(48,Math.min(a,Oe*t)),Fe=Oe>i.tier.wx*.68?"mega":Oe>i.tier.wx*.34?"wide":"hero",Y();return}Bt=!1,Ve=Math.max(60,Math.min(wo(),Ve*t)),Fe=ee?Ve>340?"mega":Ve>180?"wide":"hero":Ve>740?"mega":Ve>320?"wide":"hero",Y()}function yr(t){const a=ae>1?Ci(ae):vt;t.x=Math.max(gt.x-60,Math.min(a.x+60,t.x)),t.z=Math.max(gt.z-60,Math.min(a.z+60,t.z))}function wa(){i&&(i.cycleTier(),Ni(),Y())}function ya(){i&&(i.cycleFxPreset(),ft=0,Y())}function Io(t,a,o=22){i&&(i.addCrater(t,a,o*(i.tier.wx/512),Ye),Xs=t,Zs=a,ft=0,Q=!0,Y())}function zr(){i&&(i.clearCraters(),Q=!0,Y())}function za(){if(D==="gpu"&&i){const t=i.getActiveHeroWorldPos(),a=Sa||(t?t[0]:E.camX),o=Ba||(t?t[1]-32:E.camZ-32);i.startHeroAction(a,o,!0,-1),Q=!0,re(!0);return}bo()}n.onclick=()=>{const t=ee?"mega":"courtyard";window.location.search=`?scene=${t}`},h.onclick=ba,si.onclick=ba,ji.onclick=wa,Ji.onclick=wa,Ki.onclick=ya,ea.onclick=ya;const ka=()=>{i&&(i.cycleTod(),Y())},Ao=()=>{i&&(i.cycleWeather(),Q=!0,Y())},kr=()=>{i&&(i.cycleMap(),Q=!0,Y())},Sr=()=>{i&&(i.toggleTactics(),Y())},Br=()=>{i&&(i.cycleElement(),Y())},Mr=()=>{i&&(i.nextTurn(Ye),Q=!0,re(!0),Y())};Qi.onclick=ka,ta.onclick=ka,sa.onclick=Ao,ia.onclick=kr,ii.onclick=Sr,ai.onclick=Sr,aa.onclick=Br,ra.onclick=Mr,oa.onclick=zr,mr.onclick=()=>{fa(!0),Zi()},ri.onclick=()=>{ae=ae%Hs+1,De.invalidateCache(),Be(),Y()},oi.onclick=()=>fa(s.classList.contains("collapsed")),na.onclick=()=>Pt(we+1,.36),Co.onclick=()=>{D==="gpu"?We?yt(dt-1,.34):E.yaw-=Math.PI*.25:Pt(we-1,.36)},To.onclick=()=>{D==="gpu"?We?yt(dt+1,.34):E.yaw+=Math.PI*.25:Pt(we+1,.36)},uo.onclick=()=>{D==="gpu"?We?yt(dt+1,.34):E.yaw+=Math.PI*.25:Pt(we+1,.36)},Po.onclick=()=>ns(.76),Fo.onclick=()=>ns(1.3),Ss.onclick=()=>{ht=!ht,De.invalidateCache(),Y()},Bs.onclick=()=>{ws=!ws,Be(),Y()},Ms.onclick=()=>{zt=!zt,Be(),Y()},la.onclick=za,ca.onclick=wr,ua.onclick=()=>{const t=[3,100,200,500,1e3];be=t[(t.indexOf(be)+1)%t.length],be>200&&ae<3&&(ae=4),Be(),Y()},ni.onclick=()=>{const t=[1,4,8];kt=t[(t.indexOf(kt)+1)%t.length],Be(),Y()},li.onclick=()=>{Ce=(Ce+1)%4,Be(),Y()},da.onclick=()=>{fa(!0),Zi()};const me=new Set;window.addEventListener("blur",()=>me.clear()),window.addEventListener("keyup",t=>me.delete(t.key.toLowerCase())),window.addEventListener("keydown",t=>{var o;const a=t.key.toLowerCase();if(me.add(a),!t.repeat)if(a==="m")ba();else if(a==="h")oi.click();else if(a==="t"&&D==="gpu")wa();else if(a==="q")D==="gpu"?We?yt(dt-1,.34):E.yaw-=Math.PI*.25:Pt(we-1,.36);else if(a==="e")D==="gpu"?We?yt(dt+1,.34):E.yaw+=Math.PI*.25:Pt(we+1,.36);else if(a==="i"&&D==="gpu"&&i){if(We=!We,We){const _=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;yt(_,.34)}else wt=!1,Ht=!1,$e(!1);Y()}else if(a==="c")D==="gpu"&&i?i.queueMoveEdge(Ur):Ss.click();else if(a==="control"&&D==="gpu"&&i)i.queueMoveEdge(Ur);else if(a==="b")D==="gpu"&&i?kr():Bs.click();else if(a==="n"&&D==="gpu"&&i)ka();else if(a==="k"&&D==="gpu"&&i)Br();else if(a==="enter"&&D==="gpu"&&i)Mr(),re(!0);else if((a==="u"||a==="r")&&D==="gpu"&&i){if(i.rewindSand()){const _=i.getActiveHeroWorldPos();_&&(E.camX=_[0],E.camZ=_[1]),Q=!0,re(!0),Y()}}else if(a==="tab"&&D==="gpu"&&i){t.preventDefault(),i.cycleHero(t.shiftKey?-1:1);const _=i.getActiveHeroWorldPos();_&&(E.camX=_[0],E.camZ=_[1]),Q=!0,re(!0),Y()}else if(a==="p")Ms.click();else if(a==="x")za();else if(D==="gpu"&&i&&a>="1"&&a<="3"){const _=parseInt(a,10)-1;if(i.selectHero(_)){const p=i.getActiveHeroWorldPos();p&&(E.camX=p[0],E.camZ=p[1]),Q=!0,re(!0),Y()}}else if(D==="gpu"&&i&&a>="4"&&a<="7"){const _=parseInt(a,10)-4,[p,f]=Cs();i.castHeroMagic(_,p,f)&&(Q=!0,re(!0))}else if((a==="z"||a==="alt")&&D==="gpu"&&i)t.preventDefault(),i.queueMoveEdge(Hr),Q=!0,re(!0);else if(a==="j"&&D==="gpu"&&i){const[_,p]=Cs();i.startHeroAction(_,p,!1,-1),Q=!0,re(!0)}else if(a==="1")be=3,Be(),Y();else if(a==="2")be=100,Be(),Y();else if(a==="3")be=500,Be(),Y();else if(a==="4")be=1e3,ae<3&&(ae=4),Be(),Y();else if(a==="l")ni.click();else if(a==="v")D==="gpu"&&i?(i.queueMoveEdge(hn),Q=!0,re(!0)):li.click();else if(a===" ")t.preventDefault(),D==="gpu"&&i?(i.queueMoveEdge(dn),Q=!0,re(!0)):ys=!ys;else if(a==="r")ui("hero",.44);else if(a==="f")D==="gpu"&&i?(i.queueMoveEdge(Lr),Q=!0,re(!0)):ui("wide",.44);else if(a==="o"&&D==="gpu")ya();else if(a==="g")if(D==="gpu"&&i){const _=i.getBloodHud(),p=_?_.selectedIdx:0,f=i.cycleCommanderStrategy(p),m=ot[f]??ot[0],z=((o=Gt[p])==null?void 0:o.name)??"Commander";G.textContent=`📋 ${z.toUpperCase()} → ${m.icon} ${m.name}`,G.className="visible guard",os=performance.now()+1500,Q=!0,re(!0)}else ui("mega",.48);else a==="+"||a==="="?ns(.8):(a==="-"||a==="_")&&ns(1.25)});const Ze=new Map;let di=0,fi=!1,Sa=256,Ba=256,Ma=!1;const Cr=t=>{t.addEventListener("contextmenu",o=>o.preventDefault()),t.addEventListener("dblclick",()=>{D==="gpu"?za():wr()}),t.addEventListener("pointerdown",o=>{Ze.set(o.pointerId,{x:o.clientX,y:o.clientY,startX:o.clientX,startY:o.clientY,btn:o.button}),t.setPointerCapture(o.pointerId),t.classList.add("dragging"),Ze.size>=2&&(fi=!0),_t&&(_t=!1,$e(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Ht&&(Ht=!1,$e(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),t.addEventListener("pointerleave",()=>{Ma=!1,D==="gpu"&&i&&i.setCursor(0,0,!1)}),t.addEventListener("pointermove",o=>{if(D==="gpu"&&i&&t===qt){const m=o.clientX/Math.max(1,window.innerWidth)*2-1,z=1-o.clientY/Math.max(1,window.innerHeight)*2,[R,U]=i.screenToGround(E,m,z,34);Sa=R,Ba=U,Ma=!0,i.setCursor(R,U,!0)}const _=Ze.get(o.pointerId);if(!_)return;const p=o.clientX-_.x,f=o.clientY-_.y;if(_.x=o.clientX,_.y=o.clientY,Ze.size===1&&!fi){const m=Math.hypot(o.clientX-_.startX,o.clientY-_.startY),z=_.btn===2||o.shiftKey||D==="2d";if(D==="gpu"&&i){if(z){const R=-Math.sin(E.yaw),U=Math.cos(E.yaw),q=Math.cos(E.yaw),J=Math.sin(E.yaw),le=E.orthoH*.0014;E.camX=Math.max(0,Math.min(i.tier.wx,E.camX-p*R*le+f*q*le)),E.camZ=Math.max(0,Math.min(i.tier.wz,E.camZ-p*U*le+f*J*le))}else We&&m>4&&!wt&&(wt=!0,$e(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),E.yaw=(E.yaw+p*.0065+Math.PI*2)%(Math.PI*2),E.pitch=Math.max(.18,Math.min(1.42,E.pitch+f*.0055));return}if(z){Bt=!1;const R=new L(Me.matrixWorld.elements[0],0,Me.matrixWorld.elements[2]).normalize(),U=new L(-R.z,0,R.x),q=he*.0014;qe.addScaledVector(R,-p*q),qe.addScaledVector(U,f*q),yr(qe)}else D==="tri2d"&&m>4&&!St&&(St=!0,$e(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Ee=(Ee-p*.0065+Math.PI*2)%(Math.PI*2),Re=Math.max(zo,Math.min(ko,Re+f*.0055))}else if(Ze.size===2){Bt=!1;const m=Array.from(Ze.values()),z=Math.hypot(m[0].x-m[1].x,m[0].y-m[1].y);di>0&&ns(di/Math.max(10,z)),di=z}});const a=o=>{var p;const _=Ze.get(o.pointerId);if(o.type==="pointerup"&&_&&D==="gpu"&&i&&t===qt&&_.btn===0&&!fi&&Ze.size===1&&Math.hypot(o.clientX-_.startX,o.clientY-_.startY)<=5){const f=o.clientX/Math.max(1,window.innerWidth)*2-1,m=1-o.clientY/Math.max(1,window.innerHeight)*2,[z,R]=i.screenToGround(E,f,m,34);if(o.shiftKey)Io(z,R,22);else{const U=((p=i.getBloodHud())==null?void 0:p.activeRole)===2?i.elementPreset.code:-1;i.startHeroAction(z,R,!1,U),Q=!0,re(!0)}}else if(o.type==="pointerup"&&_&&D==="gpu"&&i&&t===qt&&_.btn===2&&Math.hypot(o.clientX-_.startX,o.clientY-_.startY)<=5){const f=o.clientX/Math.max(1,window.innerWidth)*2-1,m=1-o.clientY/Math.max(1,window.innerHeight)*2,[z,R]=i.screenToGround(E,f,m,34);i.startHeroAction(z,R,!0,-1),Q=!0,re(!0)}if(Ze.delete(o.pointerId),Ze.size<2&&(di=0),Ze.size===0){if(t.classList.remove("dragging"),fi=!1,St&&D==="tri2d"){const f=(Math.round(Ee/(Math.PI*.5))%4+4)%4;Pt(f,.36)}if(wt&&We&&D==="gpu"){const f=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;yt(f,.34)}}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault();const _=Math.exp(Math.max(-120,Math.min(120,o.deltaY))*.0012);ns(_)},{passive:!1})};Cr(de.domElement),Cr(qt),window.addEventListener("resize",()=>{de.setSize(window.innerWidth,window.innerHeight),De.invalidateCache(),i&&i.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>D,hasWebGpu:()=>i!==null,getGpuStats:()=>(i==null?void 0:i.lastStats)??null,getGpuTiers:()=>(i==null?void 0:i.availableTiers)??[],setMode:t=>t==="gpu"&&!i?!1:(D=t,Be(),Y(),!0),setTier:t=>{if(!i)return!1;const a=i.setTierById(t);return a&&(Ni(),Y()),a},setFx:t=>{i&&(i.setFxPreset(t),ft=1.2,Q=!0,Y())},addCrater:(t,a,o)=>{if(!i)return;const _=t??E.camX,p=a??E.camZ;i.addCrater(_,p,o??22*(i.tier.wx/512),Ye),Xs=_,Zs=p,ft=0,Q=!0,Y()},clearCraters:()=>{zr()},setTod:t=>{i&&(i.setTod(t),Y())},setWeather:t=>{i&&(i.setWeather(t),Q=!0,Y())},setMap:t=>{i&&(i.setMap(t),Q=!0,Y())},setTactics:t=>{i&&(i.setTactics(t),Y())},setElement:t=>{i&&(i.setElementCode(t),Y())},nextTurn:()=>{if(!i)return 0;const t=i.nextTurn(Ye);return Q=!0,Y(),t},undo:()=>{if(!i)return!1;const t=i.undo();return t&&(Q=!0,Y()),t},hasBloodWasm:()=>(i==null?void 0:i.hasBloodWasm)??!1,getBloodHud:()=>(i==null?void 0:i.getBloodHud())??null,getBloodUnits:()=>(i==null?void 0:i.getBloodUnits())??[],selectHero:t=>i?i.selectHero(t):!1,setStrategy:(t,a)=>i?i.setCommanderStrategy(t,a):!1,setMoveInput:(t,a,o=0,_=0)=>{i&&i.setMoveInput(t,a,o,_)},queueMoveEdge:t=>{i&&i.queueMoveEdge(t)},startAction:(t,a,o=!1,_=-1)=>i?i.startHeroAction(t,a,o,_):!1,castMagic:(t,a,o)=>i?i.castHeroMagic(t,a,o):!1,rewindSand:()=>i?i.rewindSand():!1,setSandboxMode:t=>xa(t),toggleDummy:()=>i?(rs=i.toggleSandboxDummy(),rs):!1,setTuning:t=>{Object.assign(xe,t),ci(),i&&i.setHeroTuning(xe)},getTimelineMeta:()=>i?i.readTimelineMeta():[],scrubTimeline:t=>{if(!i)return-1;const a=i.scrubTimeline(t);return a>=0&&(Ue.value=String(a),re(!0)),a},rewindToTimeline:t=>i?i.rewindToTimeline(t):!1,setFastForward:t=>{i&&(i.setEnemyFastForward(t),re(!0))},moveUnit:(t,a)=>i?i.commandMoveToWorld(t,a):!1,setWorldGrid:t=>{ae=Math.max(1,Math.min(Hs,t)),Be(),Y()},setTriGrid:t=>{i&&i.setTriGridEnabled(t)},setTriGridLines:t=>{i&&i.setTriGridLines(t)},setIsoSnap:t=>{if(We=t,t){const a=(Math.round((E.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;yt(a,.01)}},setGpuOrthoH:t=>{E.orthoH=t,Oe=t},getTriInfo:()=>(i==null?void 0:i.triRenderInfo)??null,runBench:()=>Zi()},i&&(i.onFatalError=t=>{ki=t,D==="gpu"&&(D="tri2d",Be(),Y())}),Be(),Y(),re(!0),ha(),N.style.display="none",e.style.display="flex",r.style.display="flex";let Tr=performance.now();function Pr(t){if(requestAnimationFrame(Pr),ks)return;const a=Math.min(.1,(t-Tr)/1e3);if(Tr=t,ts=ts*.9+a*1e3*.1,D==="gpu"&&i){const oe=(me.has("d")||me.has("arrowright")?1:0)-(me.has("a")||me.has("arrowleft")?1:0),fe=(me.has("s")||me.has("arrowdown")?1:0)-(me.has("w")||me.has("arrowup")?1:0),ce=i.tier,te=(me.has("shift")?cn:0)|(me.has(" ")?un:0)|(me.has("c")||me.has("control")?fn:0)|(me.has("f")||ga?_n:0);if(oe!==0||fe!==0){const ue=-Math.sin(E.yaw),Ke=Math.cos(E.yaw),Ca=Math.cos(E.yaw),hi=Math.sin(E.yaw);i.setMoveInput(oe*ue-fe*Ca,oe*Ke-fe*hi,te,0)}else i.setMoveInput(0,0,te,0);if(E.orthoH+=(Oe-E.orthoH)*(1-Math.exp(-14*a)),Ht){Jt=Math.min(1,Jt+a/Math.max(.05,lr));const ue=1-Math.pow(1-Jt,3);E.yaw=(nr+Oi*ue+Math.PI*2)%(Math.PI*2),E.pitch=$i+(Qt-$i)*ue,Jt>=1&&(E.yaw=Ys,E.pitch=Qt,Ht=!1,wt=!1,$e(!1))}if(ys){Ye+=a,ft+=a;const ue=4.2*(ce.wx/512);ft>ue&&(ft=0)}const se=15+ft*78,$=bs===0||Q||ys&&(i.fxPreset.mode>0||i.weatherLabel!=="OFF");Q=!1;const je=bs===0||bs%30===0;if(i.renderFrame(E,Ye,a,Xs,Zs,se,1,$,je),Ge&&Ct.length>1&&(pa+=a,pa>=.22)){pa-=.22;const ue=(parseInt(Ue.value,10)||0)+1;ue>=Ct.length?Ge=!1:(Ue.value=String(ue),i.scrubTimeline(ue),Q=!0)}const at=i.getBloodHud();if(i.isTimeFlowing&&!Xe&&(!at||at.activeSide===0)){const ue=i.getActiveHeroWorldPos();if(ue){const Ke=1-Math.exp(-6.5*a);E.camX+=(ue[0]-E.camX)*Ke,E.camZ+=(ue[1]-E.camZ)*Ke}}bs++,ha(),re();const pe=Math.round(1e3/Math.max(.1,ts));l.textContent=`${pe} FPS`;const Ae=i.lastStats,pt=i.getResolution(),Ts=Ae.solidVoxels>0?`${(Ae.solidVoxels/1e6).toFixed(2)}M`:`${(Ae.totalCells*.2/1e6).toFixed(1)}M`,Ft=Ae.stampedVoxels>0?`${(Ae.stampedVoxels/1e6).toFixed(2)}M`:"—",ls=Ae.fxVoxels>0?`${(Ae.fxVoxels/1e3).toFixed(0)}k`:"—";bs%30===1&&Y();const Pe=i.getBloodHud(),Et=Pe?`🩸 3v3 ACTION-TIME BLOOD: ${Pe.activeSide===1?"ENEMY":"PLAYER"} R${Pe.round}  |  ${Pe.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(Pe.timeLeftMs/1e3).toFixed(1)}s/${(Pe.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(Pe.activeTurnStamMs/1e3).toFixed(1)}s/${(Pe.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${Pe.sandCharges}/${Pe.sandMax}
`:"",Ot=i.triRenderInfo,Ps=Ot.active?`TRI-GRID 1x (${Math.round(Ot.cols*Ot.rows/1e3)}k tris vs ${Math.round(pt.w*pt.h/1e3)}k px)`:wt?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";u.textContent=`⚡ WEBGPU 6-PASS HDR + ${Ps}  |  ${pe} FPS (${ts.toFixed(1)} ms)  |  ${pt.w}×${pt.h}
`+Et+`Volume: ${ce.wx}×${ce.wy}×${ce.wz} (${(Ae.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Ts} vox  |  Knights+Str: ${Ft} vox  |  FX: ${ls}
VRAM: ${Ae.vramMiB} MiB (${Ae.activeBricks.toLocaleString()}/${Ae.totalBricks.toLocaleString()} bricks)  |  Map: ${i.mapLabel}  |  Time: ${i.todLabel}  |  Iso-Snap: ${We?"LOCKED":"FREE"}
WASD: Omnidirectional Move (Stop=Freeze)  |  Space: Jump / 2x Double-Jump / 3x Fly  |  Z: Air/Ground Dash  |  [G] Strategy
Click/J: Attack  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic  |  [1-3] Commander  |  [Enter] Snap & End Turn`+(Mt?`
${Mt}`:"");return}const o=(me.has("d")||me.has("arrowright")?1:0)-(me.has("a")||me.has("arrowleft")?1:0),_=(me.has("s")||me.has("arrowdown")?1:0)-(me.has("w")||me.has("arrowup")?1:0);if(o!==0||_!==0){Bt=!1;const oe=new L(Me.matrixWorld.elements[0],0,Me.matrixWorld.elements[2]).normalize(),fe=new L(-oe.z,0,oe.x),ce=he*.85*a;qe.addScaledVector(oe,o*ce),qe.addScaledVector(fe,_*ce),yr(qe)}const p=is();if(Bt){mt=Math.min(1,mt+a/Math.max(.05,dr));const oe=mt<.5?4*mt*mt*mt:1-Math.pow(-2*mt+2,3)/2;he=Yi+(Js-Yi)*oe,Se.lerpVectors(fr,ei,oe),mt>=1&&(he=Js,Se.copy(ei),Bt=!1),Wt=Bt}else{const oe=1-Math.exp(-15*a),fe=Math.abs(Ve-he),ce=Se.distanceTo(qe);fe>.12||ce>.06?(he+=(Ve-he)*oe,Se.lerp(qe,oe),Wt=!0):(he=Ve,Se.copy(qe),Wt=!1)}if(Le==="1x")_e=0;else if(Le==="2x")_e=1;else if(Le==="4x")_e=2;else{const{b1Lo:oe,b1Hi:fe,b2Lo:ce,b2Hi:te}=So();let se=0;if(he<=oe)se=0;else if(he<fe){const pe=(he-oe)/Math.max(1,fe-oe);se=pe*pe*(3-2*pe)}else if(he<=ce)se=1;else if(he<te){const pe=(he-ce)/Math.max(1,te-ce);se=1+pe*pe*(3-2*pe)}else se=2;const $=se<.5?0:se<1.5?1:2,je=Wt?se:$,at=Wt?18:10;_e+=(je-_e)*(1-Math.exp(-at*a)),Math.abs(_e-je)<.008&&(_e=je)}if(is()!==p&&Be(),_t){es=Math.min(1,es+a/Math.max(.05,ur));const oe=1-Math.pow(1-es,3);Ee=(cr+Vi*oe+Math.PI*2)%(Math.PI*2),Re=qi+(Dt-qi)*oe,es>=1&&(Ee=js,Re=Dt,_t=!1,St=!1,$e(!1),De.invalidateCache())}const f=D==="tri2d"&&(St||_t);ys&&!f&&(Ye+=a),Xi(Ye,f?0:a,f,!Wt),ha();const m=de.info.render,z=Math.round(1e3/Math.max(.1,ts));l.textContent=`${z} FPS`;const R=is();let U="";if(D==="tri2d")if(f){const oe=Math.round(Re*180/Math.PI),fe=(Math.round(Ee/(Math.PI*.5))%4+4)%4;U=_t?`3D SNAP-BACK -> ${Vt[we]} (${we*90}°, pitch ${oe}°)`:`3D INSPECT (FROZEN) — nearest ${Vt[fe]}, pitch ${oe}°, ${R}x`}else{const oe=Le==="auto"&&_e>.005&&_e<.995,fe=Le==="auto"&&_e>1.005&&_e<1.995,ce=oe?`1x->2x BLEND ${Math.round(_e*100)}%`:fe?`2x->4x BLEND ${Math.round((_e-1)*100)}%`:ht?Wt?"GLIDING (LIVE)":ss.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${ss.staticBakeMs.toFixed(1)} ms`:"LIVE";U=`TRI-2D (${Vt[we]} ${we*90}°, ${R}x, TriBuf ${ss.texW}x${ss.texH}, ${ce})`}else D==="3d"?U=`3D Greedy (${R}x)`:He&&ut&&(U=`2D Hex Instanced (${ut.visible?He.fullCount.toLocaleString():He.heroCount.toLocaleString()} static inst)`);const q=ee?`${(ge.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*ae*ae).toFixed(1)}M vox (${ae}x${ae})`,J=ee?`${Je.length} anim + ${Zt.length} sculpted`:`${ae>1?be:Math.min(be,100)}`,le=qs>0?`  |  Crater: ${Hi.toFixed(1)} ms`:"",Ie=!ee&&ki?`
WebGPU fallback: ${ki}`:"";u.textContent=`THREE.JS WEBGL2  |  ${z} FPS (${ts.toFixed(1)} ms)  |  ${U}
World: ${q}  |  Chars: ${J}  |  GPU: ${go}
Draw calls: ${m.calls}  |  Tris: ${(m.triangles/1e6).toFixed(2)}M  |  Load: ${xo.toFixed(0)} ms${le}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+Ie+(Mt?`
${Mt}`:"")}requestAnimationFrame(Pr)}Cn().catch(N=>{const e=document.getElementById("loading");e&&(e.textContent=`Error: ${N}`),console.error(N)});
