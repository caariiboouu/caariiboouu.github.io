var Ro=Object.defineProperty;var Go=($,t,i)=>t in $?Ro($,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):$[t]=i;var c=($,t,i)=>Go($,typeof t!="symbol"?t+"":t,i);import{B as Aa,a as Tt,b as Vr,V as L,S as Ra,I as Ua,c as di,C as xs,O as Ri,P as Uo,d as Ue,D as bs,e as qr,f as Lo,G as Le,g as Ho,h as Do,W as Yr,U as Xr,R as Zr,N as vs,i as jr,j as Re,M as yt,E as Er,k as Wo,l as $e,m as ne,T as Oo,n as $o,o as No,p as Ir,F as Ga,q as Kr,r as Vo,s as qo,t as Yo,L as Xo,u as Ar,v as Zo,w as jo,x as Ko,y as Qo,z as Jo}from"./shaders-O_fiRQwh.js";class Qr{constructor(t){c(this,"dv");c(this,"u8");c(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function gs($,t){const i=$.u32(),r=[];let u=0;for(let l=0;l<i;l++){const o=$.i32(),h=$.i32(),b=$.i32(),g=$.u32();u+=g;const x=$.bytes(g*16),d=g*4,S=new Uint8Array(d*3),A=new Uint8Array(d),B=new Uint8Array(d*3),F=d>65535?new Uint32Array(g*6):new Uint16Array(g*6);let w=255,y=255,N=255,k=0,W=0,T=0;for(let V=0;V<g;V++){const j=V*16,v=V*4,G=v*3,K=x[j+12],nt=x[j+13],Z=x[j+14],P=x[j+15];for(let E=0;E<4;E++){const C=x[j+E*3],st=x[j+E*3+1],zt=x[j+E*3+2];S[G+E*3]=C,S[G+E*3+1]=st,S[G+E*3+2]=zt,C<w&&(w=C),st<y&&(y=st),zt<N&&(N=zt),C>k&&(k=C),st>W&&(W=st),zt>T&&(T=zt),A[v+E]=K,B[G+E*3]=nt,B[G+E*3+1]=Z,B[G+E*3+2]=P}const M=V*6;F[M]=v,F[M+1]=v+2,F[M+2]=v+1,F[M+3]=v,F[M+4]=v+3,F[M+5]=v+2}const H=new Aa;H.setAttribute("aPos",new Tt(S,3,!1)),H.setAttribute("aFaceId",new Tt(A,1,!1)),H.setAttribute("aColor",new Tt(B,3,!0)),H.setIndex(new Tt(F,1)),H.boundingBox=new Vr(new L(w*t,y*t,N*t),new L(k*t,W*t,T*t)),H.boundingSphere=new Ra,H.boundingBox.getBoundingSphere(H.boundingSphere),r.push({origin:[o,h,b],quads:g,geometry:H})}return{chunks:r,totalQuads:u}}function ui($,t){const{chunks:i}=gs($,t);if(i.length===0){const A=new Aa;return A.boundingSphere=new Ra(new L,1),A}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let r=0,u=0;for(const A of i)r+=A.geometry.getAttribute("aPos").count,u+=A.geometry.getIndex().count;const l=new Float32Array(r*3),o=new Uint8Array(r),h=new Uint8Array(r*3),b=new Uint32Array(u);let g=0,x=0;const d=1/t;for(const A of i){const B=A.origin[0]*d,X=A.origin[1]*d,F=A.origin[2]*d,w=A.geometry.getAttribute("aPos").array,y=A.geometry.getAttribute("aFaceId").array,N=A.geometry.getAttribute("aColor").array,k=A.geometry.getIndex().array,W=y.length;for(let T=0;T<W;T++)l[(g+T)*3]=w[T*3]+B,l[(g+T)*3+1]=w[T*3+1]+X,l[(g+T)*3+2]=w[T*3+2]+F,o[g+T]=y[T],h[(g+T)*3]=N[T*3],h[(g+T)*3+1]=N[T*3+1],h[(g+T)*3+2]=N[T*3+2];for(let T=0;T<k.length;T++)b[x+T]=k[T]+g;g+=W,x+=k.length,A.geometry.dispose()}const S=new Aa;return S.setAttribute("aPos",new Tt(l,3,!1)),S.setAttribute("aFaceId",new Tt(o,1,!1)),S.setAttribute("aColor",new Tt(h,3,!0)),S.setIndex(new Tt(b,1)),S.boundingBox=new Vr(new L(-40,0,-40),new L(40,80,40)),S.boundingSphere=new Ra(new L(0,36,0),64),S}async function Jr($){const t=await fetch(`${$}.gz`);if(t.ok){const r=await t.arrayBuffer(),u=new Uint8Array(r);if(u.length>=2&&u[0]===31&&u[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),o=new Response(r).body.pipeThrough(l);return await new Response(o).arrayBuffer()}return r}const i=await fetch($);if(!i.ok)throw new Error(`Failed to fetch ${$}: ${i.status}`);return await i.arrayBuffer()}async function tn($){const t=await Jr($),i=new Qr(t),r=i.u32(),u=i.bytes(r),l=(4-r%4)%4;i.off+=l;const o=JSON.parse(new TextDecoder().decode(u)),h=gs(i,1),b=gs(i,2),g=!!o.has_4x,x=g?gs(i,4):{chunks:b.chunks,totalQuads:b.totalQuads},d=i.u32(),S=[],A=[],B=[];for(let F=0;F<d;F++){const w=i.u32(),y=[],N=[],k=[];for(let W=0;W<w;W++){y.push(ui(i,1));const T=ui(i,2);N.push(T),k.push(g?ui(i,4):T)}S.push(y),A.push(N),B.push(k)}const X=[];if(o.sculpted_chars&&o.sculpted_chars.length>0&&i.off<t.byteLength){const F=i.u32();for(let w=0;w<F;w++){const y=ui(i,1),N=ui(i,2),k=ui(i,4);X.push({g1x:y,g2x:N,g4x:k})}}return{meta:o,static1x:h.chunks,static2x:b.chunks,static4x:x.chunks,knights1x:S,knights2x:A,knights4x:B,sculpted:X,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:b.chunks.length,quads2x:b.totalQuads,chunks4x:x.chunks.length,quads4x:x.totalQuads,bytes3d:t.byteLength}}}function en(){const $=17.320508,t=10,i=20,r=[0,0],u=[0,i],l=[$,t],o=[$,-t],h=[0,-i],b=[-$,-t],g=[-$,t],x=[r,l,u,g,r,l,o,h,r,h,b,g],d=[0,0,0,0,1,1,1,1,3,3,3,3],S=new Float32Array(24);for(let B=0;B<12;B++)S[B*2]=x[B][0],S[B*2+1]=x[B][1];const A=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:S,faceIds:new Float32Array(d),indices:A}}const Pa=en();function Fa($){const t=$.u32(),i=$.bytes(t*12),r=new DataView(i.buffer,i.byteOffset,i.byteLength),u=new Int16Array(t*4),l=new Uint8Array(t*4);for(let h=0;h<t;h++){const b=h*12,g=h*4;u[g]=r.getInt16(b,!0),u[g+1]=r.getInt16(b+2,!0),u[g+2]=r.getInt16(b+4,!0),u[g+3]=r.getUint16(b+6,!0),l[g]=i[b+8],l[g+1]=i[b+9],l[g+2]=i[b+10],l[g+3]=i[b+11]}const o=new Ua;return o.setAttribute("aStampPos",new Tt(Pa.stampPos,2)),o.setAttribute("aFaceId",new Tt(Pa.faceIds,1)),o.setIndex(new Tt(Pa.indices,1)),o.setAttribute("aVoxel",new di(u,4,!1)),o.setAttribute("aColor",new di(l,4,!0)),o.instanceCount=t,{geo:o,count:t}}async function sn($){const t=await Jr($),i=new Qr(t),r=Fa(i),u=Fa(i),l=i.u32(),o=[];for(let h=0;h<l;h++){const b=i.u32(),g=[];for(let x=0;x<b;x++)g.push(Fa(i).geo);o.push(g)}return{heroStatic:r.geo,fullStatic:u.geo,heroCount:r.count,fullCount:u.count,knights:o,bytes2d:t.byteLength}}const ms=2048,ps=1024,re=256,xe=128,Rr=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Gr=[new L(0,1,0),new L(0,1,0),new L(0,0,-1),new L(0,0,1),new L(0,1,0),new L(0,1,0)];function _s($,t){const i=new Yr($,t,{minFilter:vs,magFilter:vs,format:Zr,type:Xr,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=jr,i}class an{constructor(t,i,r){c(this,"keyStaticRT");c(this,"keyDynRT");c(this,"plStaticAtlasRT");c(this,"plDynAtlasRT");c(this,"keyCam");c(this,"keyOrthoSize");c(this,"keyViewMat");c(this,"plCam");c(this,"orthoMat1x");c(this,"orthoMat2x");c(this,"orthoMat4x");c(this,"pointMat1x");c(this,"pointMat2x");c(this,"pointMat4x");c(this,"clearColor",new xs(1,1,0));this.keyStaticRT=_s(ms,ms),this.keyDynRT=_s(ps,ps),this.plStaticAtlasRT=_s(re*8,re*6),this.plDynAtlasRT=_s(xe*6,xe);const u=new L().addVectors(t,i).multiplyScalar(.5),l=new L().subVectors(i,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const o=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ri(-o,o,o,-o,10,h*2.6),this.keyCam.position.copy(u).addScaledVector(r,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(u),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Uo(90,1,1,220);const b=x=>new Ue({glslVersion:Le,vertexShader:Lo,fragmentShader:qr,uniforms:{uStride:{value:x}},side:bs}),g=x=>new Ue({glslVersion:Le,vertexShader:Do,fragmentShader:Ho,uniforms:{uStride:{value:x},uLightOrigin:{value:new L}},side:bs});this.orthoMat1x=b(1),this.orthoMat2x=b(2),this.orthoMat4x=b(4),this.pointMat1x=g(1),this.pointMat2x=g(2),this.pointMat4x=g(4)}bakeStatic(t,i,r,u=1){const l=performance.now(),o=t.getClearColor(new xs),h=t.getClearAlpha();i.overrideMaterial=u===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,ms,ms),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const b=u===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=b,this.plStaticAtlasRT.viewport.set(0,0,re*8,re*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let g=0;g<Math.min(8,r.length);g++){const x=r[g],d=new L(x.pos[0],x.pos[1],x.pos[2]);b.uniforms.uLightOrigin.value.copy(d),this.plCam.far=x.radius+8,this.plCam.updateProjectionMatrix();for(let S=0;S<6;S++){this.plCam.position.copy(d),this.plCam.up.copy(Gr[S]),this.plCam.lookAt(d.clone().add(Rr[S])),this.plCam.updateMatrixWorld(!0);const A=g*re,B=S*re;this.plStaticAtlasRT.viewport.set(A,B,re,re),this.plStaticAtlasRT.scissor.set(A,B,re,re),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,h),performance.now()-l}updateDynamic(t,i,r,u,l){const o=t.getClearColor(new xs),h=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,ps,ps),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const b=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,g=new L(u.pos[0],u.pos[1],u.pos[2]);b.uniforms.uLightOrigin.value.copy(g),r.overrideMaterial=b,this.plDynAtlasRT.viewport.set(0,0,xe*6,xe),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=u.radius+8,this.plCam.updateProjectionMatrix();for(let x=0;x<6;x++){this.plCam.position.copy(g),this.plCam.up.copy(Gr[x]),this.plCam.lookAt(g.clone().add(Rr[x])),this.plCam.updateMatrixWorld(!0);const d=x*xe;this.plDynAtlasRT.viewport.set(d,0,xe,xe),this.plDynAtlasRT.scissor.set(d,0,xe,xe),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(r,this.plCam)}r.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,h)}}const Ie=Math.SQRT2,Ae=Math.sqrt(6);class rn{constructor(){c(this,"staticTriRT");c(this,"triRT");c(this,"blendTriRT");c(this,"triCam",new Ri(-100,100,100,-100,10,2500));c(this,"quadScene",new $e);c(this,"quadCam",new Ri(-1,1,1,-1,0,1));c(this,"quadMat");c(this,"lastCacheKey","");c(this,"texW",64);c(this,"texH",64);c(this,"blendTexW",64);c(this,"blendTexH",64);c(this,"lastStaticBakeMs",0);c(this,"uCenter",0);c(this,"vCenter",0);c(this,"uHalf",10);c(this,"vHalf",10);c(this,"c0",0);c(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new Ue({glslVersion:Le,vertexShader:$o,fragmentShader:Oo,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new ne},uLatticeHalf:{value:new ne},uGridOrigin:{value:new ne},uTexSize:{value:new ne(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new ne},uLatticeHalfB:{value:new ne},uGridOriginB:{value:new ne},uTexSizeB:{value:new ne(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new yt(new No(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Yr(t,i,{minFilter:vs,magFilter:vs,format:Zr,type:Xr,colorSpace:jr,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,r,u,l,o){const h=t.matrixWorld.elements,b=new L(h[0],h[1],h[2]).normalize(),g=new L(h[4],h[5],h[6]).normalize(),x=r*.5,d=x*u;this.uCenter=i.dot(b)*Ie/o,this.vCenter=i.dot(g)*Ae/o,this.uHalf=d*Ie/o,this.vHalf=x*Ae/o,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const S=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const A=Math.ceil(this.vCenter+this.vHalf)+2,B=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,X=Math.max(4,S-this.c0),F=Math.max(4,A-this.r0),w=Math.min(B?2048:4096,X*3),y=Math.min(B?1024:2048,F);this.ensureSize(w,y);const N=this.c0-1/6,k=N+w/3,W=this.r0-.5,T=W+y;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(N-this.uCenter)*o/Ie,this.triCam.right=(k-this.uCenter)*o/Ie,this.triCam.bottom=(W-this.vCenter)*o/Ae,this.triCam.top=(T-this.vCenter)*o/Ae,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${o}`}render(t,i,r,u,l,o,h,b,g){let x=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(o!==this.lastCacheKey){const A=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),this.lastStaticBakeMs=performance.now()-A,this.lastCacheKey=o,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else x=!0;const d=t.properties.get(this.staticTriRT),S=t.properties.get(this.triRT);d.__webglFramebuffer&&S.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,d.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(u,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),t.render(u,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,b,g),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:x,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,r,u,l,o,h,b,g,x,d,S,A,B,X){A(x),this.configureForCamera(i,r,u,l,o,x),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(g,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(b,this.triCam);const F=this.texW,w=this.texH;A(d);const y=i.matrixWorld.elements,N=new L(y[0],y[1],y[2]).normalize(),k=new L(y[4],y[5],y[6]).normalize(),W=u*.5,T=W*l,H=r.dot(N)*Ie/d,V=r.dot(k)*Ae/d,j=T*Ie/d,v=W*Ae/d,G=Math.floor(H-j)-2,K=Math.ceil(H+j)+2,nt=Math.floor(V-v)-2,Z=Math.ceil(V+v)+2,P=Math.min(4096,Math.max(4,K-G)*3),M=Math.min(2048,Math.max(4,Z-nt));(P!==this.blendTexW||M!==this.blendTexH)&&(this.blendTexW=P,this.blendTexH=M,this.blendTriRT.setSize(P,M));const E=G-1/6,C=E+P/3,st=nt-.5,zt=st+M;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(E-H)*d/Ie,this.triCam.right=(C-H)*d/Ie,this.triCam.bottom=(st-V)*d/Ae,this.triCam.top=(zt-V)*d/Ae,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,P,M),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(g,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(b,this.triCam),this.quadMat.uniforms.uLodMix.value=S,this.quadMat.uniforms.uLatticeCenterB.value.set(H,V),this.quadMat.uniforms.uLatticeHalfB.value.set(j,v),this.quadMat.uniforms.uGridOriginB.value.set(G,nt),this.quadMat.uniforms.uTexSizeB.value.set(P,M),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,B,X),t.render(this.quadScene,this.quadCam),{texW:F,texH:w,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function to(){const $=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),r=new Uint16Array(36);let u=0,l=0;for(const o of $){const h=u;for(const b of o.v)t[u*3]=b[0],t[u*3+1]=b[1],t[u*3+2]=b[2],i[u]=o.fid,u++;r[l++]=h,r[l++]=h+1,r[l++]=h+2,r[l++]=h,r[l++]=h+2,r[l++]=h+3}return{position:t,faceId:i,index:r}}function Fi($,t=.68){const i=[],r=[],u=new Set;for(const h of $){const b=Math.max(1,Math.ceil(h.sx/t)),g=Math.max(1,Math.ceil(h.sy/t)),x=Math.max(1,Math.ceil(h.sz/t));for(let d=0;d<b;d++)for(let S=0;S<g;S++)for(let A=0;A<x;A++){if(!(d===0||d===b-1||S===0||S===g-1||A===0||A===x-1))continue;const X=h.x+(d+.5)/b*h.sx,F=h.y+(S+.5)/g*h.sy,w=h.z+(A+.5)/x*h.sz,y=`${Math.round(X*2)},${Math.round(F*2)},${Math.round(w*2)}`;u.has(y)||(u.add(y),i.push(X,F,w),r.push(h.r,h.g,h.b))}}const l=to(),o=new Ua;return o.setAttribute("position",new Tt(l.position,3)),o.setAttribute("aFaceId",new Tt(l.faceId,1)),o.setIndex(new Tt(l.index,1)),o.setAttribute("aVoxelLocal",new di(new Float32Array(i),3)),o.setAttribute("aVoxelColor",new di(new Float32Array(r),3)),o.instanceCount=i.length/3,o}function on($,t,i){const r=new Re,u=new Re,l=Z=>{const P={value:new L},M={value:new Ir},E={value:1},C={value:1},st=new Ue({glslVersion:Le,vertexShader:Vo,fragmentShader:Kr,uniforms:{...i,uPropPos:P,uPropRot:M,uPropScale:E,uVoxSize:C,uEmissive:{value:Z}},side:Ga}),zt=new Ue({glslVersion:Le,vertexShader:qo,fragmentShader:qr,uniforms:{uPropPos:P,uPropRot:M,uPropScale:E,uVoxSize:C},side:bs});return{mainMat:st,shadowMat:zt,posU:P,rotU:M,scaleU:E,voxSizeU:C}},o=Fi([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=l(1),b=new yt(o,h.mainMat),g=new yt(o,h.shadowMat);b.frustumCulled=!1,g.frustumCulled=!1;const x=new L($.x+26,$.y+42,$.z-22);r.add(b),u.add(g);const d=Fi([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),S=l(1),A=new yt(d,S.mainMat),B=new yt(d,S.shadowMat);A.frustumCulled=!1,B.frustumCulled=!1;const X=new L(t.x-10,t.y+18,t.z+10);r.add(A),u.add(B);const F=Fi([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),w=l(0),y=new yt(F,w.mainMat);y.frustumCulled=!1,y.visible=!1,r.add(y);const N=Fi([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),k=Fi([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),W=[];for(let Z=0;Z<24;Z++){const P=Z%3===0,M=l(P?0:1),E=new yt(P?k:N,M.mainMat);E.frustumCulled=!1,E.visible=!1,r.add(E),W.push({mesh:E,mats:M,pos:new L,vel:new L,rot:new Er,rotVel:new L})}let T=99;const H=new Er,V=new Wo,j=new Ir;function v(Z,P,M,E){H.set(P,M,E),V.makeRotationFromEuler(H),j.setFromMatrix4(V),Z.value.copy(j)}function G(Z){T=0,w.posU.value.copy(Z),y.visible=!0;for(let P=0;P<W.length;P++){const M=W[P],E=P/W.length*Math.PI*2+P%5*.2,C=16+P%7*5;M.pos.copy(Z),M.mats.posU.value.copy(Z),M.mesh.visible=!0,M.vel.set(Math.cos(E)*C,22+P%6*7,Math.sin(E)*C),M.rot.set(0,0,0),M.rotVel.set(3+P%4,2+P%5,4-P%3)}}function K(Z,P,M){if(h.posU.value.set(x.x+Math.cos(Z*.35)*14,x.y+Math.sin(Z*1.8)*3,x.z+Math.sin(Z*.35)*14),v(h.rotU,Math.sin(Z*1.4)*.08,Z*.55,Math.cos(Z*1.1)*.06),h.voxSizeU.value=M,S.posU.value.set(X.x,X.y+Math.sin(Z*2.2)*3.5,X.z),v(S.rotU,Z*.9,Z*1.35,Z*.65),S.voxSizeU.value=M,T<2.2){T+=P;const E=T<.45?.5+T*3.8:Math.max(.1,2.2-(T-.45)*2.6);y.visible=T<1.25,w.scaleU.value=E,w.voxSizeU.value=M,v(w.rotU,T*3.2,T*4.7,T*2.1);for(const C of W)C.vel.y-=55*P,C.pos.addScaledVector(C.vel,P),C.mats.posU.value.copy(C.pos),C.rot.x+=C.rotVel.x*P,C.rot.y+=C.rotVel.y*P,C.rot.z+=C.rotVel.z*P,v(C.mats.rotU,C.rot.x,C.rot.y,C.rot.z),C.mats.scaleU.value=Math.max(.4,1-T/2.6),C.mats.voxSizeU.value=M;if(T>=2.2){y.visible=!1;for(const C of W)C.mesh.visible=!1}}}function nt(Z){r.visible=Z,u.visible=Z}return{group:r,shadowGroup:u,update:K,triggerExplosion:G,setVisible:nt}}const Ea=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Ge=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],oe=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],nn={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},ln=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","💨 EVADE"],cn=1,un=2,dn=4,fn=8,Ur=16,hn=32,mn=64,Lr=128,Hr=256,Dr={moveSpeed:74,sprintMult:1.62,jumpForce:96,gravity:245,accelGround:42,dashSpeed:235,climbSpeed:48,windupScale:1};class La{constructor(t,i){c(this,"e");c(this,"handle");c(this,"overlayPtr");c(this,"terrainPtr");c(this,"unitsPtr");c(this,"hudPtr");c(this,"assetMetaPtr");c(this,"assetMetaLen",0);c(this,"instOutPtr");c(this,"sumOutPtr");c(this,"lightsOutPtr");c(this,"evOutPtr");c(this,"impactOutPtr");c(this,"tlMetaPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.overlayPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(512*4,16)>>>0,this.hudPtr=t.blood_alloc(128,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0,this.impactOutPtr=t.blood_alloc(768,16)>>>0,this.tlMetaPtr=t.blood_alloc(640*4,16)>>>0}static async tryLoad(t,i=0){try{const r=await fetch(t);if(!r.ok)return null;const u=await r.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(u,{}),o=l.exports;return!o.sim_create||!o.blood_alloc||!o.sim_step?null:new La(o,i)}catch(r){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",r),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),r=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let u=0;u<i;u++){const l=t[u];r[u*4+0]=l.voxelOffset>>>0,r[u*4+1]=l.voxelCount>>>0,r[u*4+2]=l.originX>>>0,r[u*4+3]=l.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}step(t,i,r,u=0){return this.e.sim_step(this.handle,t,i,r,u|0)|0}selectHero(t){return this.e.sim_select_hero(this.handle,t|0)!==0}setStrategy(t,i){return this.e.sim_set_strategy(this.handle,t|0,i|0)!==0}startAction(t,i,r=-1,u=!1){return this.e.sim_start_action(this.handle,t,i,r|0,u?1:0)!==0}castMagic(t,i,r){return this.e.sim_cast_magic(this.handle,t|0,i,r)!==0}castBlast(t,i,r,u){const l=this.e.sim_cast_blast(this.handle,t,i,r,u|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}setSandbox(t,i=0){this.e.sim_set_sandbox(this.handle,t?1:0,i|0)}setSandboxRealtime(t){this.e.sim_set_sandbox_realtime(this.handle,t?1:0)}toggleDummy(){return this.e.sim_toggle_dummy(this.handle)!==0}setTuning(t){this.e.sim_set_tuning(this.handle,t.moveSpeed,t.sprintMult,t.jumpForce,t.gravity,t.accelGround,t.dashSpeed,t.climbSpeed,t.windupScale)}readTimelineMeta(){const t=this.e.sim_timeline_meta(this.handle,this.tlMetaPtr,640);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.tlMetaPtr,t*4),r=[];for(let u=0;u<t;u++){const l=u*4;r.push({idx:u,round:Math.round(i[l+0]),elapsedS:i[l+1],eventTag:Math.round(i[l+2]),selectedIdx:Math.round(i[l+3])})}return r}scrubTimeline(t){return this.e.sim_scrub_timeline(this.handle,t|0)|0}rewindToTimeline(t){return this.e.sim_rewind_to_timeline(this.handle,t|0)!==0}drainImpacts(){const t=this.e.sim_drain_impacts(this.handle,this.impactOutPtr,192);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.impactOutPtr,t*8),r=[];for(let u=0;u<t;u++){const l=u*8;r.push({cx:i[l+0],cy:i[l+1],cz:i[l+2],dirX:i[l+3],dirZ:i[l+4],radius:i[l+5],elemCode:Math.round(i[l+6]),kind:Math.round(i[l+7])})}return r}packGpuInstances(t,i,r,u,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const o=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,r>>>0,u>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,b=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,o*8),count:o,maxVox:b[1]||128,totalVox:b[2]||0}}packGpuLights(t,i,r){return this.e.sim_pack_lights(t>>>0,i>>>0,r,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),r=[];for(let u=0;u<t;u++)r.push({cx:i[u*4],cz:i[u*4+1],radius:i[u*4+2],isTower:i[u*4+3]>.5});return r}drainBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),r=[];for(let u=0;u<t;u++)r.push({cx:i[u*4],cz:i[u*4+1],radius:i[u*4+2],elemCode:Math.round(i[u*4+3])});return r}readPackedGpuBuffer(t){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,r=new Uint32Array(i,this.overlayPtr,64);t.set(r,0);const u=new Uint8Array(i,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(u[l*4+0]|u[l*4+1]<<8|u[l*4+2]<<16|u[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,512),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*16),r=[];for(let u=0;u<t;u++){const l=u*16,o=Math.round(i[l+14]),h=o>=100;r.push({posX:i[l+0],posZ:i[l+1],facingAngle:i[l+2],team:Math.round(i[l+3]),role:Math.round(i[l+4]),chp:Math.round(i[l+5]),mhp:Math.round(i[l+6]),alive:i[l+7]>.5,castRem:i[l+8],castTotal:i[l+9],castElem:Math.round(i[l+10]),maxHp:Math.round(i[l+11]),turnStamLeft:i[l+12],turnStamMax:i[l+13],isSubunit:h,commanderIdx:h?o-100:-1,cmdRating:h?0:o,strategy:Math.round(i[l+15])})}return r}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,31);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,31);return{round:t[0],timeLeftMs:t[1],timeMaxMs:t[2],sandCharges:t[3],sandMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],timeFlowing:t[8]!==0,activeCastRemMs:t[9],collapsedMask:t[10]>>>0,checkpointCount:t[11],activeProjectiles:t[12],activeEnemyCasts:t[13],activeCastTotalMs:t[14],activeRole:t[15],activeMoveState:t[16],activeStamina:t[17],activeAltY:t[18],activeSide:t[19],activeTurnStamMs:t[20],activeTurnStamMaxMs:t[21],activeGuardState:t[22],lastCombatEvent:t[23],combatEventSeq:t[24],parryCount:t[25],evadeCount:t[26],guardBlockCount:t[27],sandboxMode:t[28]!==0,timelineLen:t[29],replayFrameIdx:t[30]}}}const Wr=[{id:"512",label:"512×256×512 (67M cells · 3v3 Arena)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells · 3v3 Arena)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells · 3v3 Arena)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells · 3v3 Arena)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ia=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Ei=["Day","Dusk","Night","Dawn"],Ii=["OFF","Rain","Snow","Embers"],Ai=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function pn($){try{const t=await fetch($);if(!t.ok)return null;let i;if($.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const T=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(T)).arrayBuffer()}else i=await t.arrayBuffer();const r=new DataView(i),u=new Uint8Array(i);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const l=r.getUint32(8,!0),o=r.getUint32(12,!0),h=r.getUint32(16,!0),b=r.getUint32(20,!0),g=r.getUint32(24,!0),x=r.getUint32(28,!0);let d=32;const S=l*16,A=u.slice(d,d+S);d+=S;const B=[];for(let T=0;T<o;T++)B.push({voxelOffset:r.getUint32(d,!0),voxelCount:r.getUint32(d+4,!0),width:r.getUint32(d+8,!0),height:r.getUint32(d+12,!0),depth:r.getUint32(d+16,!0),originX:r.getUint32(d+20,!0),originY:r.getUint32(d+24,!0),originZ:r.getUint32(d+28,!0)}),d+=32;const X=h*4,F=u.slice(d,d+X);d+=X;const w=b*8,y=u.slice(d,d+w);d+=w;const N=[];for(let T=0;T<g;T++)N.push({frameCount:r.getUint32(d,!0),fps:r.getUint32(d+4,!0)}),d+=8;const k=g*x*12*16,W=u.slice(d,d+k);return{paletteBytes:A,assets:B,staticVoxelBytes:F,rigVoxelBytes:y,rigVoxelCount:b,clips:N,clipFrameBytes:W}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const _n=`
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
      let wt_top = select(56i, 66i, on_watchtower_spire);
      struct_top = clamp(max(terrain_top, wt_top), 2, wy_i - 8);
      struct_mat = select(8u, 9u, on_watchtower_spire);
    } else if (on_corner_tower && !tower_collapsed) {
      let ct_spire = abs(abs(dc.x) - 102.0 * scale_r) < 5.0 * scale_r && abs(abs(dc.y) - 102.0 * scale_r) < 5.0 * scale_r;
      let ct_top = select(56i, 64i, ct_spire);
      struct_top = clamp(max(terrain_top, ct_top), 2, wy_i - 8);
      struct_mat = select(8u, 9u, ct_spire);
    }
    if (melt_er > 0.4) {
      struct_top = max(terrain_top, struct_top - i32(round(melt_er * 2.8)));
    }
  }
  surface_y[z * u.world_dim.x + x] = max(terrain_top, struct_top);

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
              mat = select(8u, 14u, (((x / 4u) + (z / 4u)) & 1u) == 0u);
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
`,bn=`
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
`,vn=`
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

  // Live 3D In-Flight Projectiles (True 3D Y elevation — visibly FROZEN in mid-air when you stop moving!)
  for (var ps = 7u; ps <= 14u; ps = ps + 1u) {
    let bidx = ps * 4u;
    let pteam = bitcast<f32>(tactical_masks[bidx + 3u]);
    if (abs(pteam) < 0.5) { continue; }
    let py_raw = bitcast<f32>(tactical_masks[bidx + 2u]);
    let ppos = vec3<f32>(
      bitcast<f32>(tactical_masks[bidx]) * scale_r,
      max(12.0, py_raw),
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
    bitcast<f32>(tactical_masks[61u]),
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
        else if (combat_aura == 4) { acol = vec3<f32>(0.22, 2.05, 2.35); }
        hdr_color = hdr_color + acol * (shell * 1.15 + fill);
        bloom_mask = max(bloom_mask, (shell + fill) * 0.9);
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
`,Bn=`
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
`;function Or($,t,i,r){return($&3|(t&255)<<8|(i&255)<<16|(r&255)<<24)>>>0}function Mn($,t,i){return($&255|(t&255)<<8|(i&255)<<16)>>>0}const Qt=class Qt{constructor(t,i,r,u,l,o,h,b,g,x,d,S,A,B,X,F,w,y){c(this,"canvas");c(this,"adapterName");c(this,"maxStorageMiB");c(this,"availableTiers");c(this,"hasRealAssets");c(this,"hasBloodWasm");c(this,"onFatalError",null);c(this,"fatalTriggered",!1);c(this,"surfaceErrCount",0);c(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);c(this,"device");c(this,"bloodSim");c(this,"context");c(this,"canvasFormat");c(this,"fxPipe");c(this,"fluidPipe");c(this,"stampPipe");c(this,"particlesPipe");c(this,"renderPipe");c(this,"triResolvePipe");c(this,"bloomHPipe");c(this,"bloomVPipe");c(this,"postPipe");c(this,"blitPipe");c(this,"sampler");c(this,"pack");c(this,"uniformBuf");c(this,"fluidSeedUniformBuf");c(this,"fluidBlastUniformBuf");c(this,"fluidStepUniformBuf");c(this,"stampUniformBuf");c(this,"particleHarvestUniformBuf");c(this,"particleStepUniformBuf");c(this,"bloomDimsBuf");c(this,"postUniformBuf");c(this,"statsBuf");c(this,"statsReadBuf");c(this,"paletteBuf");c(this,"staticVoxBuf");c(this,"rigVoxBuf");c(this,"clipFramesBuf");c(this,"instancesBuf");c(this,"lightsBuf");c(this,"cratersBuf");c(this,"particlesBuf");c(this,"tacticalMasksBuf");c(this,"statsZero",new Uint32Array(4));c(this,"statsPending",!1);c(this,"voxelBuf");c(this,"brickBuf");c(this,"heightBuf");c(this,"fluidABuf");c(this,"fluidBBuf");c(this,"hdrTex");c(this,"triHdrTex");c(this,"bloomATex");c(this,"bloomBTex");c(this,"outTex");c(this,"triTexW",0);c(this,"triTexH",0);c(this,"fxBindGroupA");c(this,"fxBindGroupB");c(this,"fluidSeedBG");c(this,"fluidBlastBG_AB");c(this,"fluidBlastBG_BA");c(this,"fluidStepBG_AB");c(this,"fluidStepBG_BA");c(this,"stampBindGroup");c(this,"particlesHarvestBindGroup");c(this,"particlesStepBindGroup");c(this,"renderBindGroup");c(this,"renderTriBindGroup");c(this,"triResolveBindGroup");c(this,"bloomHBindGroup");c(this,"bloomVBindGroup");c(this,"postBindGroup");c(this,"blitBindGroup");c(this,"texW",0);c(this,"texH",0);c(this,"halfW",0);c(this,"halfH",0);c(this,"tierIdx",0);c(this,"fxPresetIdx",4);c(this,"todIdx",0);c(this,"weatherIdx",0);c(this,"mapIdx",0);c(this,"tacticalOn",!0);c(this,"triGridEnabled",!0);c(this,"triGridLines",!1);c(this,"lastTriActive",!1);c(this,"lastTriCols",0);c(this,"lastTriRows",0);c(this,"uniformF32",new Float32Array(104));c(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));c(this,"fluidSeedF32",new Float32Array(12));c(this,"fluidBlastF32",new Float32Array(12));c(this,"fluidStepF32",new Float32Array(12));c(this,"stampUniformU32",new Uint32Array(8));c(this,"particleHarvestF32",new Float32Array(24));c(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));c(this,"particleStepF32",new Float32Array(24));c(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));c(this,"bloomDimsF32",new Float32Array(4));c(this,"postUniformF32",new Float32Array(4));c(this,"instancesBufCpu",new Int32Array(384*8));c(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));c(this,"lightsBufCpu",new Float32Array(128));c(this,"cratersBufCpu",new Float32Array(128));c(this,"tacticalMasksCpu",new Uint32Array(320));c(this,"elemIdx",0);c(this,"hoverPreviewDmg",0);c(this,"craters",[]);c(this,"craterSnapshots",[]);c(this,"pendingBolts",[]);c(this,"nextAmbientBoltS",0);c(this,"craterRing",0);c(this,"collapsedMask",0);c(this,"cursorX",256);c(this,"cursorZ",256);c(this,"cursorActive",!1);c(this,"pendingBurstX",256);c(this,"pendingBurstZ",256);c(this,"pendingBurstRad",24);c(this,"pendingBurstPhase",-1);c(this,"pendingBurstDirX",0);c(this,"pendingBurstDirZ",0);c(this,"pendingBurstDirStr",0);c(this,"pendingBurstKind",4);c(this,"pendingBurstSlots",3072);c(this,"activeShockwaves",[]);c(this,"burstRingIdx",0);c(this,"fluidFlip",0);c(this,"fluidNeedsSeed",!0);c(this,"pendingFluidBlast",!1);c(this,"pendingFluidBlastElem",0);c(this,"fluidActiveFrames",90);c(this,"tacUnits",[]);c(this,"selectedUnitIdx",0);c(this,"movePath",[]);c(this,"pathStep",0);c(this,"moveInputX",0);c(this,"moveInputZ",0);c(this,"moveFlagsHeld",0);c(this,"moveFlagsEdge",0);c(this,"battleTimeS",0);c(this,"lastTimeFlowing",!1);c(this,"enemyFastForward",!1);c(this,"rewindFlash",0);c(this,"forceWorldSyncFrames",4);c(this,"lastStampedVox",0);c(this,"f32Scratch",new Float32Array(1));c(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));c(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=r,this.canvasFormat=u,this.adapterName=l,this.maxStorageMiB=o,this.pack=w,this.bloodSim=y,this.hasRealAssets=w!==null,this.hasBloodWasm=y!==null,this.availableTiers=Wr.filter(k=>k.vramMiB<=o),this.availableTiers.length===0&&(this.availableTiers=[Wr[0]]),this.fxPipe=h,this.fluidPipe=b,this.stampPipe=g,this.particlesPipe=x,this.renderPipe=d,this.triResolvePipe=S,this.bloomHPipe=A,this.bloomVPipe=B,this.postPipe=X,this.blitPipe=F,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:416,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const N=(k,W)=>{const T=k&&k.byteLength>0?k.byteLength:W,H=i.createBuffer({size:T,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return k&&k.byteLength>0&&i.queue.writeBuffer(H,0,k.buffer,k.byteOffset,k.byteLength),H};this.paletteBuf=N(w?w.paletteBytes:null,4096),this.staticVoxBuf=N(w?w.staticVoxelBytes:null,64),this.rigVoxBuf=N(w?w.rigVoxelBytes:null,64),this.clipFramesBuf=N(w?w.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&w&&this.bloodSim.uploadAssetMeta(w.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(Qt.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Qt.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[r,u,l]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),pn("./srpg_pack.bin.gz"),La.tryLoad("./srpg_sim.wasm",0)]);if(!r)return Qt.lastInitError="No WebGPU adapter available",null;const o=64*1024*1024;if(r.limits.maxStorageBufferBindingSize<o||r.limits.maxBufferSize<o||r.limits.maxStorageBuffersPerShaderStage<8)return Qt.lastInitError=`Adapter limits too small (storage=${Math.floor(r.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${r.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(r.limits.maxStorageBufferBindingSize,256*1024*1024),b=Math.min(r.limits.maxBufferSize,256*1024*1024);i=await r.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:b}});const g=t.getContext("webgpu");if(!g)return Qt.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const x=navigator.gpu.getPreferredCanvasFormat();g.configure({device:i,format:x,alphaMode:"premultiplied"});const d=r.info,S=(d==null?void 0:d.description)||(d==null?void 0:d.device)||(d==null?void 0:d.vendor)||"WebGPU Hardware",A=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),B=i,X=async(P,M)=>{B.pushErrorScope("validation");const E=B.createShaderModule({label:P,code:M});let C="";if(typeof E.getCompilationInfo=="function"){const zt=await E.getCompilationInfo();zt.messages.length>0&&(C=zt.messages.map(Ne=>`${Ne.type}@L${Ne.lineNum}:${Ne.linePos} ${Ne.message}`).join(" | "))}const st=await B.popErrorScope();if(st||C.includes("error@"))throw new Error(`[${P}] ${C||(st==null?void 0:st.message)||"shader module compile failed"}`);return E},F=async(P,M)=>{const E=await X(P,M);B.pushErrorScope("validation");try{const C=await B.createComputePipelineAsync({label:P,layout:"auto",compute:{module:E,entryPoint:"main"}}),st=await B.popErrorScope();if(st)throw new Error(`[${P}] ${st.message}`);return C}catch(C){await B.popErrorScope().catch(()=>null);const st=C instanceof Error?C.message:String(C);throw new Error(st.startsWith(`[${P}]`)?st:`[${P}] ${st}`)}},w=async()=>{const P=await X("blit",Sn);B.pushErrorScope("validation");try{const M=await B.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:P,entryPoint:"vs"},fragment:{module:P,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}}),E=await B.popErrorScope();if(E)throw new Error(`[blit] ${E.message}`);return M}catch(M){await B.popErrorScope().catch(()=>null);const E=M instanceof Error?M.message:String(M);throw new Error(E.startsWith("[blit]")?E:`[blit] ${E}`)}},y=await F("world_fx",xn),N=await F("fluid_sim",_n),k=await F("stamp_units",gn),W=await F("particles_sim",bn),T=await F("voxel_render",vn),H=await F("tri_resolve",wn),V=await F("bloom_h",yn),j=await F("bloom_v",zn),v=await F("post_composite",Bn),G=await w();B.pushErrorScope("validation"),B.pushErrorScope("out-of-memory");const K=new Qt(t,B,g,x,S,A,y,N,k,W,T,H,V,j,v,G,u,l),nt=await B.popErrorScope(),Z=await B.popErrorScope();if(nt||Z){const P=(Z||nt).message;return Qt.lastInitError=P,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",P),B.destroy(),null}return B.addEventListener("uncapturederror",P=>{var E;const M=((E=P.error)==null?void 0:E.message)||"Uncaptured WebGPU error";K.triggerFatal(`WebGPU error: ${M}`)}),B.lost.then(P=>{P.reason!=="destroyed"&&K.triggerFatal(`WebGPU device lost: ${P.message||P.reason}`)}),K}catch(r){const u=r instanceof Error?r.message:String(r);if(Qt.lastInitError=u,console.warn("[webgpu] Init failed, falling back to WebGL2:",r),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,u]of t)this.tacUnits.push({team:0,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,u]of i)this.tacUnits.push({team:1,tileX:r,tileZ:u,posX:r*16+8,posZ:u*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const r=this.tier.wx/512,u=(t*16+8)*r,l=(i*16+8)*r;for(const o of this.craters){const h=u-o.cx,b=l-o.cz,g=h*h+b*b;if(g<(o.radius*.58)**2)return 99;if(g<(o.radius*1.08)**2)return 2}if(this.mapIdx===0){const o=t*16+8-256,h=i*16+8-256,b=o*o+h*h,g=Math.abs(o)<18||Math.abs(h)<18;if(b>14884&&b<21904&&!g||Math.abs(o)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const t=this.bloodSim.readHud();for(this.collapsedMask=t.collapsedMask,this.lastTimeFlowing=t.timeFlowing,this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<t.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,r,u,l){const o={cx:t,cz:i,radius:r,bornTimeS:Math.max(.01,u),isLightning:l===2};if(this.craters.length<32?this.craters.push(o):this.craters[this.craterRing%32]=o,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=r,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),l===2&&r>=18){const h=this.tier.wx/512,b=[.09,.19,.3,.42];for(let g=0;g<b.length;g++){const x=g*1.57+(t+i)*.037,d=(24+g*10)*h,S=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(x)*d)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(x)*d));this.pendingBolts.push({cx:S,cz:A,radius:(8+g%2*1.5)*h,fireAtS:this.battleTimeS+b[g]})}}}spawnShockwave(t,i,r,u,l){const o=this.tier.wx/512;let h=22*o,b=210*o,g=0,x=1.05;u===0?(h=(l===2?26:19)*o,b=195*o,g=l===2?1:0,x=l===2?1.35:.95):u===1?(h=24*o,b=225*o,g=0,x=1.05):u===2?(h=18*o,b=215*o,g=l===3?3:0,x=.92):u===3?(h=46*o,b=260*o,g=0,x=1.25):(h=112*o,b=340*o,g=l===1?2:l===3?3:0,x=1.55),this.activeShockwaves.push({cx:t,cy:i,cz:r,maxRad:h,ageS:0,speed:b,colorCode:g,strength:x}),this.activeShockwaves.length>8&&this.activeShockwaves.shift(),this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,r=this.bloodSim.drainCollapses();for(const o of r)this.pushVisualCrater(o.cx*i,o.cz*i,o.radius*i,t,0),this.spawnShockwave(o.cx*i,36,o.cz*i,4,0);const u=this.bloodSim.drainBlasts();for(const o of u)this.pushVisualCrater(o.cx*i,o.cz*i,o.radius*i,t,o.elemCode);const l=this.bloodSim.drainImpacts();for(const o of l){this.spawnShockwave(o.cx*i,o.cy,o.cz*i,o.kind,o.elemCode);const h=Math.hypot(o.dirX,o.dirZ);this.pendingBurstX=o.cx*i,this.pendingBurstZ=o.cz*i,this.pendingBurstRad=Math.max(7,o.radius*i*(o.kind>=4?1:.65)),this.pendingBurstDirX=h>.05?o.dirX/h:0,this.pendingBurstDirZ=h>.05?o.dirZ/h:0,this.pendingBurstDirStr=h>.05?o.kind===1?.78:o.kind===2?.85:.45:0,this.pendingBurstKind=o.kind,this.pendingBurstSlots=o.kind===0?128:o.kind===1?288:o.kind===2?384:o.kind===3?768:3072,this.pendingBurstPhase=0,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3)}}setMoveInput(t,i,r=0,u=0){this.moveInputX=t,this.moveInputZ=i,this.moveFlagsHeld=r,this.moveFlagsEdge|=u}queueMoveEdge(t){this.moveFlagsEdge|=t,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(t){if(!this.bloodSim)return!1;const i=this.bloodSim.selectHero(t);return i&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),i}setCommanderStrategy(t,i){if(!this.bloodSim)return!1;const r=this.bloodSim.setStrategy(t,i);return r&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),r}cycleCommanderStrategy(t){var l;if(!this.bloodSim)return 0;const u=((((l=this.bloodSim.readUnits()[t])==null?void 0:l.strategy)??0)+1)%oe.length;return this.setCommanderStrategy(t,u),u}cycleHero(t=1){var l;if(!this.bloodSim)return 0;const i=this.bloodSim.readUnits(),r=this.bloodSim.readHud().selectedIdx,u=Ge.length;for(let o=1;o<=u;o++){const h=((r+t*o)%u+u)%u;if((l=i[h])!=null&&l.alive&&this.selectHero(h))return h}return r}startHeroAction(t,i,r=!1,u=-1){if(!this.bloodSim)return!1;const l=this.tier.wx/512,o=Ge.length;if(!r){const b=this.bloodSim.readHud();if(b.activeSide===0&&b.activeCastRemMs<=0){const g=this.bloodSim.readUnits();for(let x=0;x<Math.min(o,g.length);x++){const d=g[x];if(!d.alive||x===b.selectedIdx)continue;if(Math.hypot(d.posX*l-t,d.posZ*l-i)<=14*l)return this.selectHero(x)}}}const h=this.bloodSim.startAction(t/l,i/l,u,r);return h&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),h}castHeroMagic(t,i,r){if(!this.bloodSim)return!1;const u=this.tier.wx/512,l=this.bloodSim.castMagic(t,i/u,r/u);return l&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),l}setSandboxMode(t){this.bloodSim&&(this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.activeShockwaves=[],this.collapsedMask=0,this.battleTimeS=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.bloodSim.setSandbox(t,this.mapIdx),this.forceWorldSyncFrames=4,this.syncFromBloodWasm())}setSandboxRealtime(t){this.bloodSim&&this.bloodSim.setSandboxRealtime(t)}toggleSandboxDummy(){if(!this.bloodSim)return!1;const t=this.bloodSim.toggleDummy();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm(),t}setHeroTuning(t){this.bloodSim&&this.bloodSim.setTuning(t)}readTimelineMeta(){return this.bloodSim?this.bloodSim.readTimelineMeta():[]}scrubTimeline(t){if(!this.bloodSim)return-1;const i=this.bloodSim.scrubTimeline(t);return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}rewindToTimeline(t){return!this.bloodSim||!this.bloodSim.rewindToTimeline(t)?!1:(this.craters=[],this.pendingBolts=[],this.activeShockwaves=[],this.lastStats.craterCount=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0)}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const t=this.bloodSim.readHud(),r=this.bloodSim.readUnits()[t.selectedIdx];if(!r)return null;const u=this.tier.wx/512;return[r.posX*u,r.posZ*u]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(t){this.enemyFastForward=t}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(t,i){return this.startHeroAction(t,i,!1,-1)}stepTacticalUnits(t){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-t*1.9)),!this.bloodSim)return!1;const i=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const u=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let l=!1;for(let o=0;o<u;o++){const h=this.bloodSim.step(t,this.moveInputX,this.moveInputZ,o===0?i:this.moveFlagsHeld);if((h&1)!==0&&(l=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,t))),(h&2)!==0)break}return this.lastTimeFlowing=l,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),l}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ia[this.fxPresetIdx]}get todLabel(){return Ei[this.todIdx]}get weatherLabel(){return Ii[this.weatherIdx]}get mapLabel(){return Ai[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return Ea[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ea.length,this.elementPreset}setElementCode(t){const i=Ea.findIndex(r=>r.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;const i=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const i=this.craterSnapshots.pop();this.craters=i.map(r=>({...r}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(i=>({...i})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ia.length,this.fxPreset}setFxPreset(t){const i=Ia.findIndex(r=>r.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%Ei.length,this.todLabel}setTod(t){this.todIdx=(t%Ei.length+Ei.length)%Ei.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%Ii.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%Ii.length+Ii.length)%Ii.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Ai.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%Ai.length+Ai.length)%Ai.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(r=>r.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,r=i.wx>>>3,u=i.wy>>>3,l=i.wz>>>3,o=r*u*l,h=o*512,b=(o+r*l)*4,g=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:b,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:g,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:o,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((h+b+g+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,r,u=34){const l=Math.cos(t.pitch),o=Math.sin(t.pitch),h=Math.cos(t.yaw),b=Math.sin(t.yaw),g=l*h,x=-o,d=l*b,S=-b,A=h,B=-A*x,X=A*g-S*d,F=S*x,w=this.texW/Math.max(1,this.texH),y=t.orthoH*.5,N=this.tier.wx*1.05,k=t.camX-g*N+S*(i*y*w)+B*(r*y),W=t.camY-x*N+X*(r*y),T=t.camZ-d*N+A*(i*y*w)+F*(r*y),H=x<-.01?(u-W)/x:N;return[Math.max(8,Math.min(this.tier.wx-8,k+g*H)),Math.max(8,Math.min(this.tier.wz-8,T+d*H))]}setCursor(t,i,r){this.cursorX=t,this.cursorZ=i,this.cursorActive=r,this.hoverPreviewDmg=0}addCrater(t,i,r,u,l){this.pushCraterSnapshot();const o=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(t,i,r,u,o);const h=this.tier.wx/512;if(o===2){const b=[.09,.19,.3,.42,.55];for(let g=0;g<b.length;g++){const x=g*1.2566+(t+i)*.037+Math.sin(u+g)*.4,d=(28+g*12)*h,S=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(x)*d)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(x)*d));this.pendingBolts.push({cx:S,cz:A,radius:(8+g%3*1.4)*h,fireAtS:u+b[g]})}}if(this.bloodSim){this.bloodSim.castBlast(t/h,i/h,r/h,o),this.drainBloodEvents(u),this.syncFromBloodWasm();return}for(const b of this.tacUnits)b.team===1&&b.hp>0&&Math.hypot(b.posX*h-t,b.posZ*h-i)<=r*1.4&&(b.hp=Math.max(0,b.hp-45),b.clipId=3,b.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const r=this.isMobileDevice?1:1.5,u=Math.min(window.devicePixelRatio||1,r),l=Math.max(64,Math.floor(t*u)),o=Math.max(64,Math.floor(i*u));if(l===this.texW&&o===this.texH)return;this.texW=l,this.texH=o,this.halfW=Math.max(32,l>>>1),this.halfH=Math.max(32,o>>>1),this.canvas.width=l,this.canvas.height=o,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[l,o,1],format:"rgba16float",usage:h}),!this.triHdrTex){const b=this.isMobileDevice?512:1024;this.triTexW=b,this.triTexH=b,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[l,o,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),r=this.bloomBTex.createView(),u=this.outTex.createView(),l=b=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:b}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const o=(b,g,x)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:b}},{binding:2,resource:{buffer:g}},{binding:3,resource:{buffer:x}}]});this.fluidSeedBG=o(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=o(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=o(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=o(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=o(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:r},{binding:2,resource:u},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:u},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let r=0;r<i;r++){const u=this.craters[r];t[r*4+0]=u.cx,t[r*4+1]=u.cz,t[r*4+2]=u.radius,t[r*4+3]=u.isLightning?-Math.max(.01,u.bornTimeS):u.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const r=this.tier,u=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84;if(this.bloodSim){const k=this.bloodSim.packGpuInstances(r.wx,r.wy,r.wz,u,t);return this.lastStampedVox=k.totalVox,this.lastStats.stampedVoxels=k.totalVox,k.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,k.view.buffer,k.view.byteOffset,k.view.byteLength),this.stampUniformU32[0]=k.count,this.stampUniformU32[1]=k.maxVox,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:k.count,maxVox:k.maxVox}}const l=r.wx>>>1,o=r.wz>>>1,h=r.wx/512,b=r.wy>=256?1:2,g=this.instancesBufCpu,x=this.instancesBufU32;let d=0,S=128,A=0;const B=(k,W,T,H,V,j,v,G)=>{if(d>=384)return;const K=d*8;g[K+0]=k|0,g[K+1]=W|0,g[K+2]=T|0,x[K+3]=H>>>0,x[K+4]=V>>>0,x[K+5]=j>>>0,x[K+6]=v>>>0,x[K+7]=G>>>0,v>S&&(S=v),A+=v,d++},X=(k,W,T,H,V,j,v,G)=>{const K=15+k%3*16+W%16;if(K>=i.assets.length)return;const nt=i.assets[K];B(Math.round(H),V,Math.round(j),Or(v,G,0,0),1,nt.voxelOffset,nt.voxelCount,Mn(T,0,0))},F=(k,W,T,H,V)=>{if(k>=i.assets.length)return;const j=i.assets[k],v=V>1?128|V:1;B(Math.round(W*h),0,Math.round(T*h),Or(H,v,j.originX,j.originZ),2,j.voxelOffset,j.voxelCount,0)},w=Math.floor(t*10);X(1,w,2,l,0,o,2,b),X(0,w+4,0,l-38*h,0,o-32*h,2,b),X(0,w+8,0,l+38*h,0,o-32*h,2,b),X(2,w+2,1,l-32*h,0,o+38*h,1,b),X(2,w+10,1,l+32*h,0,o+38*h,3,b),i.assets.length>=14&&(F(6,256,360,0,3),F(6,256,152,2,3),F(7,152,256,1,3),F(7,360,256,3,3),F(5,188,362,0,2),F(5,324,362,0,2),F(5,188,150,2,2),F(5,324,150,2,2),F(11,206,306,0,3),F(11,306,306,0,3),F(11,206,206,0,3),F(11,306,206,0,3),F(12,178,322,0,2),F(12,334,322,0,2),F(12,178,190,0,2),F(12,334,190,0,2),F(9,112,384,0,2),F(9,400,384,1,2),F(9,112,128,2,2),F(9,400,128,3,2),F(13,148,330,0,2),F(13,364,330,0,2));for(let k=0;k<this.tacUnits.length;k++){const W=this.tacUnits[k];if(W.hp<=0)continue;const T=W.clipId>=2?12:7.5,H=Math.floor(t*T+k*1.7)%16,V=k===this.selectedUnitIdx?2:W.team;X(k%3,H,V,W.posX*h,0,W.posZ*h,W.rot4,2)}const y=Math.min(40,Math.floor(u/3)),N=u-y;for(let k=0;k<u;k++){const W=k<y,V=(W?k:k-y)/(W?y:N)*Math.PI*2,j=W?(76+k%2*14)*h:(190+k%3*18)*h,v=l+Math.cos(V)*j,G=o+Math.sin(V)*j,K=k%7===0?2:k%2===0?0:1,Z=Math.floor(t*(W?11:8)+k*1.3)%16;X(k%3,Z,K,v,0,G,k%4,2)}return this.lastStampedVox=A,this.lastStats.stampedVoxels=A,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,d*32),this.stampUniformU32[0]=d,this.stampUniformU32[1]=S,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:d,maxVox:S}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const x=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,x.buffer,x.byteOffset,x.byteLength);return}const r=i.wx*.5,u=i.wz*.5,l=i.wx/512,o=this.lightsBufCpu;let h=0;const b=(x,d,S,A,B,X,F,w)=>{const y=h*8;o[y+0]=x,o[y+1]=d,o[y+2]=S,o[y+3]=A,o[y+4]=B,o[y+5]=X,o[y+6]=F,o[y+7]=w,h++};b(r,130,u,145*l,1,.78,.25,1.55),b(r-36*l,95,u-36*l,95*l,.15,.92,1,1.35),b(r+36*l,95,u-36*l,95*l,.15,.92,1,1.35);const g=1.35+Math.sin(t*9)*.18;b(178*l,58,322*l,95*l,1,.44,.1,g),b(334*l,58,322*l,95*l,1,.44,.1,g),b(178*l,58,190*l,95*l,1,.44,.1,g),b(334*l,58,190*l,95*l,1,.44,.1,g);for(let x=0;x<9;x++){const d=t*(.65+x%3*.22)+x*.69813,S=(78+x%3*48)*l,A=r+Math.cos(d)*S,B=u+Math.sin(d)*S,X=64+Math.sin(t*2.5+x)*20,F=x%3===0?[.18,.92,1]:x%3===1?[.95,.25,1]:[1,.68,.15];b(A,X,B,85*l,F[0],F[1],F[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const r=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),u=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));r<=this.triTexW&&u<=this.triTexH||(this.triTexW=Math.max(this.triTexW,r),this.triTexH=Math.max(this.triTexH,u),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const u=Math.atan(Math.SQRT1_2),l=(t.yaw-Math.PI*.25)/(Math.PI*.5),o=Math.abs(l-Math.round(l));if(!(Math.abs(t.pitch-u)<.002&&o<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const b=Math.cos(t.pitch),g=Math.sin(t.pitch),x=Math.cos(t.yaw),d=Math.sin(t.yaw),S=-d,A=x,B=g*x,X=b,F=g*d,w=this.texW/Math.max(1,this.texH),y=t.orthoH*.5,N=y*w,k=Math.SQRT2,W=Math.sqrt(6),T=(t.camX*S+t.camZ*A)*k,H=(t.camX*B+t.camY*X+t.camZ*F)*W,V=N*k,j=y*W,v=Math.floor(T-V)-2,G=Math.ceil(T+V)+2,K=Math.floor(H-j)-2,nt=Math.ceil(H+j)+2,Z=Math.max(4,G-v),P=Math.max(4,nt-K),M=this.texW*this.texH;return{active:Z<=2048&&P<=2048&&Z*P<M*.9,uCenter:T,vCenter:H,uHalf:V,vHalf:j,c0:v,r0:K,cols:Z,rows:P}}writeUniforms(t,i,r,u,l,o,h,b,g){const x=this.tier,d=this.uniformF32,S=this.uniformU32,A=b!==void 0?b:this.fxPreset.mode,B=this.computeTriLattice(t,g);B.active&&this.ensureTriTexSize(B.cols,B.rows),this.lastTriActive=B.active,this.lastTriCols=B.cols,this.lastTriRows=B.rows,d[0]=t.camX,d[1]=t.camY,d[2]=t.camZ,d[3]=t.orthoH,d[4]=t.yaw,d[5]=t.pitch,d[6]=this.texW,d[7]=this.texH,d[8]=i,d[9]=o,d[10]=h,d[11]=A,d[12]=u,d[13]=.65,d[14]=l,d[15]=16,d[16]=this.cursorX,d[17]=this.cursorZ,d[18]=this.craters.length,d[19]=this.cursorActive?1:0,d[20]=this.todIdx,d[21]=this.weatherIdx,d[22]=this.mapIdx,d[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,S[24]=x.wx,S[25]=x.wy,S[26]=x.wz,S[27]=x.wx>>>3,S[28]=x.wx>>>3,S[29]=x.wy>>>3,S[30]=x.wz>>>3,S[31]=0,d[32]=B.uCenter,d[33]=B.vCenter,d[34]=B.uHalf,d[35]=B.vHalf,d[36]=B.c0,d[37]=B.r0,d[38]=B.active?B.cols:0,d[39]=B.active?B.rows:0;for(let w=0;w<8;w++){const y=40+w*8,N=this.activeShockwaves[w];N&&N.strength>.01?(d[y+0]=N.cx,d[y+1]=N.cy,d[y+2]=N.cz,d[y+3]=N.maxRad,d[y+4]=N.ageS,d[y+5]=N.speed,d[y+6]=N.colorCode,d[y+7]=N.strength):(d[y+0]=0,d[y+1]=0,d[y+2]=0,d[y+3]=1,d[y+4]=9,d[y+5]=1,d[y+6]=0,d[y+7]=0)}this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,416);const X=(w,y,N,k,W)=>{w[0]=N,w[1]=k,w[2]=this.mapIdx,w[3]=A,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=W,w[8]=x.wx,w[9]=x.wz,w[10]=i,w[11]=0,this.device.queue.writeBuffer(y,0,w.buffer,0,48)};this.fluidNeedsSeed&&X(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&X(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,r),this.pendingFluidBlastElem),X(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,r)*.25,0);const F=(w,y,N,k)=>{w[0]=i,w[1]=r,w[2]=this.weatherIdx,w[3]=A,w[4]=this.pendingBurstX,w[5]=this.pendingBurstZ,w[6]=this.pendingBurstRad,w[7]=this.craters.length,w[8]=k,w[9]=this.burstRingIdx%120,w[10]=this.pendingBurstSlots,w[11]=0,y[12]=x.wx,y[13]=x.wy,y[14]=x.wz,y[15]=x.wx>>>3,y[16]=x.wx>>>3,y[17]=x.wy>>>3,y[18]=x.wz>>>3,y[19]=0,w[20]=this.pendingBurstDirX,w[21]=this.pendingBurstDirZ,w[22]=this.pendingBurstDirStr,w[23]=this.pendingBurstKind,this.device.queue.writeBuffer(N,0,w.buffer,0,96)};return this.pendingBurstPhase>=0&&F(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),F(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:B.active,triCols:B.cols,triRows:B.rows}}renderFrame(t,i,r,u,l,o,h,b,g){if(this.fatalTriggered)return;const x=this.tier,d=this.stepTacticalUnits(r);if(this.activeShockwaves.length>0){const v=Math.min(.045,r);for(let G=this.activeShockwaves.length-1;G>=0;G--){const K=this.activeShockwaves[G];K.ageS+=v,K.ageS*K.speed>K.maxRad*1.15&&K.ageS>.12&&this.activeShockwaves.splice(G,1)}}const S=this.fxPreset.mode>0?i:this.battleTimeS,A=d||this.fxPreset.mode>0?r:0,B=b||d||this.activeShockwaves.length>0||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,d&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const v=this.pendingBolts.findIndex(G=>this.battleTimeS>=G.fireAtS);if(v>=0){const G=this.pendingBolts.splice(v,1)[0];this.pushVisualCrater(G.cx,G.cz,G.radius,this.battleTimeS,2)}}if(B&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const v=x.wx/512,G=Math.floor(i*2.1),K=Math.abs(G)%6,nt=K*1.0472+G*.53,Z=(92+(K*37+G*19)%78)*v,P=Math.max(16,Math.min(x.wx-16,x.wx*.5+Math.cos(nt)*Z)),M=Math.max(16,Math.min(x.wz-16,x.wz*.5+Math.sin(nt)*Z));this.pushVisualCrater(P,M,8.5*v,i,2)}const X=this.pendingBurstPhase,F=this.fluidNeedsSeed,w=this.pendingFluidBlast,{triActive:y,triCols:N,triRows:k}=this.writeUniforms(t,S,A,u,l,o,h);X===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,B&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&A>0&&this.fluidActiveFrames--),this.buildAndUploadLights(S),this.buildAndUploadCraters();const{count:W,maxVox:T}=this.buildAndUploadInstances(S),H=g&&B&&!this.statsPending;H&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const V=this.device.createCommandEncoder();if(B){if(X>=0){const v=V.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesHarvestBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}if(F){const v=V.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidSeedBG),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip=1}else if(A>0){if(w){const v=V.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip^=1}for(let v=0;v<4;v++){const G=V.beginComputePass();G.setPipeline(this.fluidPipe),G.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),G.dispatchWorkgroups(32,32,1),G.end(),this.fluidFlip^=1}}{const v=V.beginComputePass();v.setPipeline(this.fxPipe),v.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),v.dispatchWorkgroups(x.wx>>>3,1,x.wz>>>3),v.end()}if(W>0&&T>0){const v=V.beginComputePass();v.setPipeline(this.stampPipe),v.setBindGroup(0,this.stampBindGroup),v.dispatchWorkgroups(T+127>>>7,W,1),v.end()}{const v=V.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesStepBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}H&&V.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(y){const v=V.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderTriBindGroup),v.dispatchWorkgroups(N+7>>>3,k+7>>>3,1),v.end();const G=V.beginComputePass();G.setPipeline(this.triResolvePipe),G.setBindGroup(0,this.triResolveBindGroup),G.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),G.end()}else{const v=V.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderBindGroup),v.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),v.end()}{const v=V.beginComputePass();v.setPipeline(this.bloomHPipe),v.setBindGroup(0,this.bloomHBindGroup),v.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),v.end();const G=V.beginComputePass();G.setPipeline(this.bloomVPipe),G.setBindGroup(0,this.bloomVBindGroup),G.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),G.end();const K=V.beginComputePass();K.setPipeline(this.postPipe),K.setBindGroup(0,this.postBindGroup),K.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),K.end()}let j;try{j=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(v){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${v}`):this.reconfigureContext();return}{const v=V.beginRenderPass({colorAttachments:[{view:j,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});v.setPipeline(this.blitPipe),v.setBindGroup(0,this.blitBindGroup),v.draw(3),v.end()}this.device.queue.submit([V.finish()]),H&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const v=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=v[0],this.lastStats.fxVoxels=v[1],this.lastStats.activeBricks=v[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const u=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const o=this.tier,h=Math.atan(Math.SQRT1_2),b={camX:o.wx*.5,camY:o.wy>=256?85:50,camZ:o.wz*.5,orthoH:o.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(o.wx*.36,o.wz*.62,24,.9),this.addCrater(o.wx*.66,o.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:g,maxVox:x}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(b,1.4,.016,o.wx*.5,o.wz*.5,o.wx*.25,1,1,!1);{const H=this.device.createCommandEncoder(),V=H.beginComputePass();V.setPipeline(this.fluidPipe),V.setBindGroup(0,this.fluidSeedBG),V.dispatchWorkgroups(32,32,1),V.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const j=H.beginComputePass();if(j.setPipeline(this.fxPipe),j.setBindGroup(0,this.fxBindGroupB),j.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),j.end(),g>0){const G=H.beginComputePass();G.setPipeline(this.stampPipe),G.setBindGroup(0,this.stampBindGroup),G.dispatchWorkgroups(x+127>>>7,g,1),G.end()}const v=H.beginComputePass();if(v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesStepBindGroup),v.dispatchWorkgroups(512,1,1),v.end(),H.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([H.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const G=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=G[0],this.lastStats.fxVoxels=G[1],this.lastStats.activeBricks=G[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const d=async(H,V,j,v=.48)=>{const G={...b,orthoH:o.wx*v};for(let nt=0;nt<3;nt++){const Z=this.writeUniforms(G,1+nt*.016,.016,o.wx*.5,o.wz*.5,60+nt*12,1,1,j),P=this.device.createCommandEncoder();if(H&1){const M=P.beginComputePass();M.setPipeline(this.fluidPipe),M.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),M.dispatchWorkgroups(32,32,1),M.end(),this.fluidFlip^=1;const E=P.beginComputePass();E.setPipeline(this.fxPipe),E.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),E.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),E.end()}if(H&2&&g>0){const M=P.beginComputePass();M.setPipeline(this.stampPipe),M.setBindGroup(0,this.stampBindGroup),M.dispatchWorkgroups(x+127>>>7,g,1),M.end()}if(H&4){const M=P.beginComputePass();M.setPipeline(this.particlesPipe),M.setBindGroup(0,this.particlesStepBindGroup),M.dispatchWorkgroups(512,1,1),M.end()}if(H&8)if(Z.triActive){const M=P.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderTriBindGroup),M.dispatchWorkgroups(Z.triCols+7>>>3,Z.triRows+7>>>3,1),M.end();const E=P.beginComputePass();E.setPipeline(this.triResolvePipe),E.setBindGroup(0,this.triResolveBindGroup),E.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),E.end()}else{const M=P.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderBindGroup),M.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),M.end()}if(H&16){const M=P.beginComputePass();M.setPipeline(this.bloomHPipe),M.setBindGroup(0,this.bloomHBindGroup),M.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),M.end();const E=P.beginComputePass();E.setPipeline(this.bloomVPipe),E.setBindGroup(0,this.bloomVBindGroup),E.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),E.end();const C=P.beginComputePass();C.setPipeline(this.postPipe),C.setBindGroup(0,this.postBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}this.device.queue.submit([P.finish()]),await this.device.queue.onSubmittedWorkDone()}const K=[];for(let nt=0;nt<V;nt++){const Z=nt%30/30,P=this.writeUniforms(G,1+nt*.016,.016,o.wx*.5,o.wz*.5,25+Z*o.wx*.42,1,1,j),M=performance.now(),E=this.device.createCommandEncoder();if(H&1){const C=E.beginComputePass();C.setPipeline(this.fluidPipe),C.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),C.dispatchWorkgroups(32,32,1),C.end(),this.fluidFlip^=1;const st=E.beginComputePass();st.setPipeline(this.fxPipe),st.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),st.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),st.end()}if(H&2&&g>0){const C=E.beginComputePass();C.setPipeline(this.stampPipe),C.setBindGroup(0,this.stampBindGroup),C.dispatchWorkgroups(x+127>>>7,g,1),C.end()}if(H&4){const C=E.beginComputePass();C.setPipeline(this.particlesPipe),C.setBindGroup(0,this.particlesStepBindGroup),C.dispatchWorkgroups(512,1,1),C.end()}if(H&8)if(P.triActive){const C=E.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderTriBindGroup),C.dispatchWorkgroups(P.triCols+7>>>3,P.triRows+7>>>3,1),C.end();const st=E.beginComputePass();st.setPipeline(this.triResolvePipe),st.setBindGroup(0,this.triResolveBindGroup),st.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),st.end()}else{const C=E.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderBindGroup),C.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),C.end()}if(H&16){const C=E.beginComputePass();C.setPipeline(this.bloomHPipe),C.setBindGroup(0,this.bloomHBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const st=E.beginComputePass();st.setPipeline(this.bloomVPipe),st.setBindGroup(0,this.bloomVBindGroup),st.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),st.end();const zt=E.beginComputePass();zt.setPipeline(this.postPipe),zt.setBindGroup(0,this.postBindGroup),zt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),zt.end()}this.device.queue.submit([E.finish()]),await this.device.queue.onSubmittedWorkDone(),K.push(performance.now()-M)}return K.sort((nt,Z)=>nt-Z),K[Math.floor(K.length/2)]},S=await d(1,14,!1),A=await d(2,14,!1),B=await d(4,14,!1),X=await d(8,14,!1),F=await d(8,14,!0),w=await d(16,14,!1),y=await d(31,18,!0),N=(this.lastStats.solidVoxels/1e6).toFixed(1),k=(this.lastStats.stampedVoxels/1e6).toFixed(2),W=this.lastTriActive?`Tri=${F.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",T=`${o.wx}×${o.wy}×${o.wz} (${N}M+${k}M, ${o.vramMiB}MiB): FX=${S.toFixed(2)} St=${A.toFixed(2)} Pt=${B.toFixed(2)} RnPx=${X.toFixed(2)} ${W} Bl=${w.toFixed(2)} Full=${y.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,y))} fps)`;u.push(T),console.log("[webgpu-bench]",T),t(u.join(`
`))}return this.setTier(i),this.fxPresetIdx=r,u.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};c(Qt,"lastInitError","");let ws=Qt;const $r=new L(.3,.8,.55).normalize(),kn=new L(.8,.45,-.25).normalize();function Nr($,t){let i=($-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function Cn(){const $=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),r=document.getElementById("camera-dock"),u=document.getElementById("stats"),l=document.getElementById("pill-fps"),o=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),b=document.getElementById("inspect-banner"),g=document.getElementById("inspect-frame"),x=document.getElementById("action-clock"),d=document.getElementById("time-badge"),S=document.getElementById("move-badge"),A=document.getElementById("stam-text"),B=document.getElementById("stam-bar-fill"),X=document.getElementById("round-label"),F=document.getElementById("turn-time-text"),w=document.getElementById("turn-bar-fill"),y=document.getElementById("cast-bar-wrap"),N=document.getElementById("cast-label"),k=document.getElementById("cast-time-text"),W=document.getElementById("cast-bar-fill"),T=[0,1,2].map(e=>document.getElementById(`sand-${e}`)),H=document.getElementById("btn-rewind-sand"),V=document.getElementById("btn-fast-fwd"),j=document.getElementById("party-bar"),v=document.getElementById("combat-bar"),G=document.getElementById("combat-toast"),K=document.getElementById("sk-primary"),nt=document.getElementById("sk-primary-name"),Z=document.getElementById("sk-special"),P=document.getElementById("sk-special-name"),M=document.getElementById("sk-guard"),E=document.getElementById("sk-evade"),C=document.getElementById("sk-evade-name"),st=[0,1,2,3].map(e=>document.getElementById(`sk-m${e}`)),zt=document.getElementById("strategy-briefing"),Ne=document.getElementById("brief-title"),eo=document.getElementById("brief-sub"),io=document.getElementById("brief-rows"),so=document.getElementById("btn-brief-hide"),Gi=document.getElementById("btn-brief-confirm"),ao=document.getElementById("timeline-bar"),ro=document.getElementById("tl-status"),Ut=document.getElementById("tl-slider"),Ha=document.getElementById("tl-markers"),Da=document.getElementById("btn-tl-play"),ys=document.getElementById("btn-tl-zoom"),zs=document.getElementById("btn-tl-rewind"),oo=document.getElementById("btn-tl-strat"),Wa=document.getElementById("btn-tl-next"),no=document.getElementById("tuning-panel"),fi=document.getElementById("btn-tune-rt"),hi=document.getElementById("btn-tune-dummy"),lo=document.getElementById("btn-tune-reset"),co=document.getElementById("btn-tune-exit"),Ui=document.getElementById("btn-gpu-sandbox-top"),uo=document.getElementById("compass"),fo=document.getElementById("compass-needle"),Oa=document.getElementById("compass-pitch"),ho=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),Ve=["N","E","S","W"],qe=document.getElementById("gpu-canvas"),mi=new URLSearchParams(window.location.search),mo=mi.get("scene"),pi=mi.get("mode"),$a=mi.get("tier"),Na=mi.get("fx"),po=mi.get("sandbox")==="1",tt=mo!=="mega";$.textContent=tt?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=tt?null:await ws.tryCreate(qe);s&&($a&&s.setTierById($a),Na&&s.setFxPreset(Na),po&&s.setSandboxMode(!0));const _o=performance.now(),bt=await tn(tt?"./courtyard_3d.bin":"./hero_3d.bin"),Ht=tt?null:await sn("./hero_2d.bin"),xo=performance.now()-_o;$.textContent="Baking static shadows and 8-light atlas…";const Va=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let Bs=ws.lastInitError;const dt=new Yo({antialias:!1,powerPreference:"high-performance"});dt.setPixelRatio(Math.min(window.devicePixelRatio||1,Va?1.5:2)),dt.setSize(window.innerWidth,window.innerHeight),dt.outputColorSpace=Xo,dt.autoClear=!1,document.body.appendChild(dt.domElement);const Nt=dt.getContext(),qa=Nt.getExtension("WEBGL_debug_renderer_info"),go=String(qa?Nt.getParameter(qa.UNMASKED_RENDERER_WEBGL):Nt.getParameter(Nt.RENDERER)),gt=bt.meta,ge=new L(...gt.scene_min),be=new L(...gt.scene_max),Li=new L().addVectors(ge,be).multiplyScalar(.5),Ss=Math.max(40,Math.floor((be.x-ge.x)/40)*40),Ms=Math.max(40,Math.floor((be.z-ge.z)/40)*40),Hi=tt?1:4,Di=[];for(let e=0;e<Hi;e++)for(let a=0;a<Hi;a++)Di.push([a,e,a*Ss,e*Ms]);const ks=Di.map(([,,e,a])=>[e,a]);let at=tt?1:2;const Cs=(e=at)=>tt?be.clone():new L(be.x+Ss*(e-1),be.y,be.z+Ms*(e-1)),Ts=(e=at)=>new L().addVectors(ge,Cs(e)).multiplyScalar(.5),le=ge.clone(),Ya=Cs(2);Ts(2);const Xa=tt?gt.lights.map(e=>({...e,pos:[...e.pos]})):gt.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const n=ks[a%4];return{...e,pos:[e.pos[0]+n[0],e.pos[1],e.pos[2]+n[1]],radius:e.radius*1.15}}),Bt=new an(le,Ya,$r),Za=Array.from({length:8},()=>new Ar(0,0,0,1)),ja=Array.from({length:8},()=>new Ar(0,0,0,0)),Wi={uAmbient:{value:tt?.22:.2},uFillDir:{value:kn},uFillColor:{value:new L(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:$r},uKeyColor:{value:new L(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:tt?.85:1.1},uKeyViewMat:{value:Bt.keyViewMat},uKeyOrthoSize:{value:Bt.keyOrthoSize},uKeyStaticTex:{value:Bt.keyStaticRT.texture},uKeyDynTex:{value:Bt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Za},uLightColor:{value:ja},uPlBias:{value:1.15},uPlStaticAtlas:{value:Bt.plStaticAtlasRT.texture},uPlDynAtlas:{value:Bt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Ka(){return at>1?Xa:gt.lights}function Qa(e){const a=Ka();for(let n=0;n<Math.min(8,a.length);n++){const m=a[n],_=.86+.1*Math.sin(e*9+n*1.7)+.06*Math.sin(e*23+n);Za[n].set(m.pos[0],m.pos[1],m.pos[2],m.radius),ja[n].set(m.color[0],m.color[1],m.color[2],m.intensity*_)}}Qa(0);const Ye=new $e,ce=new $e,Ps=new $e,Oi=new $e,Fs=new $e,Es=e=>new Ue({glslVersion:Le,vertexShader:Zo,fragmentShader:Kr,uniforms:{...Wi,uStride:{value:e}},side:Ga}),_i=Es(1),Is=Es(2),As=Es(4),$i=new Re,xi=new Re,gi=new Re;xi.visible=!1,gi.visible=!1,Ye.add($i),Ye.add(xi),Ye.add(gi);const Ja=[];for(let e=0;e<Di.length;e++){const[a,n,m,_]=Di[e],f=new Re,p=new Re,z=new Re;f.position.set(m,0,_),p.position.set(m,0,_),z.position.set(m,0,_),f.matrixAutoUpdate=!1,f.updateMatrix(),p.matrixAutoUpdate=!1,p.updateMatrix(),z.matrixAutoUpdate=!1,z.updateMatrix(),$i.add(f),xi.add(p),gi.add(z),Ja.push({gx:a,gz:n,q1:f,q2:p,q4:z});for(const R of bt.static1x){const U=new yt(R.geometry,_i);if(U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),f.add(U),a<2&&n<2){const q=new yt(R.geometry,Bt.orthoMat1x);q.position.set(R.origin[0]+m,R.origin[1],R.origin[2]+_),q.matrixAutoUpdate=!1,q.updateMatrix(),Ps.add(q)}}for(const R of bt.static2x){const U=new yt(R.geometry,Is);U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),p.add(U)}for(const R of bt.static4x){const U=new yt(R.geometry,As);U.position.set(R.origin[0],R.origin[1],R.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),z.add(U)}}Bt.bakeStatic(dt,Ps,Xa,1),Ps.clear();const Xe=new L(...gt.lights[0].pos),tr=gt.lights[0].radius+40,Ni=[];for(const e of gt.spots_100)Ni.push([e[0],e[1],e[2]]);if(!tt)for(let e=0;e<900;e++){const a=gt.spots_100[e%gt.spots_100.length],n=e<100?1+e%3:e%ks.length,[m,_]=ks[n],f=e>=100?(e*37%19-9)*2:0,p=e>=100?(e*53%19-9)*2:0;Ni.push([a[0]+m+f,a[1],a[2]+_+p])}const Jt=[];for(let e=0;e<Ni.length;e++){const a=Ni[e],n=e%bt.knights1x.length,m=new L(a[0],a[1],a[2]),_=m.distanceTo(Xe)<=tr,f=new yt(bt.knights1x[n][0],_i);f.position.copy(m),f.matrixAutoUpdate=!1,f.updateMatrix(),ce.add(f);const p=new yt(bt.knights1x[n][0],Bt.orthoMat1x);p.position.copy(m),p.matrixAutoUpdate=!1,p.updateMatrix(),Oi.add(p);const z=new yt(bt.knights1x[n][0],Bt.pointMat1x);z.position.copy(m),z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=_,Fs.add(z),Jt.push({main:f,key:p,pl:z,arch:n,phase:e*.137,nearFire:_,spot:a})}const Ze=[];if(gt.sculpted_chars&&bt.sculpted.length>0){const e=[];for(let a=0;a<gt.sculpted_chars.length;a++){const n=gt.sculpted_chars[a];e.push({archIdx:a,pos:n.pos,hover:n.id==="spectral_steed",label:n.label})}if(gt.extra_sculpted)for(const a of gt.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const n=bt.sculpted[a.archIdx];if(!n)continue;const m=new L(...a.pos),_=m.distanceTo(Xe)<=tr+40,f=new yt(n.g1x,_i);f.position.copy(m),f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.updateMatrix(),ce.add(f);const p=new yt(n.g1x,Bt.orthoMat1x);p.position.copy(m),p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),Oi.add(p);const z=new yt(n.g1x,Bt.pointMat1x);z.position.copy(m),z.frustumCulled=!1,z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=_,Fs.add(z),Ze.push({main:f,key:p,pl:z,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const ve=new L;for(const e of gt.hero_spots)ve.x+=e[0],ve.y+=e[1]+.55*gt.kh,ve.z+=e[2];ve.divideScalar(gt.hero_spots.length);const je=on(ve,Xe,Wi);ce.add(je.group),Oi.add(je.shadowGroup);const Rs=to();function Gs(e,a,n,m,_,f,p,z,R,U,q){const J=new Ua;J.setAttribute("position",new Tt(Rs.position,3)),J.setAttribute("aFaceId",new Tt(Rs.faceId,1)),J.setIndex(new Tt(Rs.index,1));const lt=new Float32Array(e*4),It=new Float32Array(e*4);let ot=q;const ft=()=>(ot=ot*1664525+1013904223>>>0,ot/4294967296);for(let O=0;O<e;O++)lt[O*4]=ft()*n.x,lt[O*4+1]=ft()*n.y,lt[O*4+2]=ft()*n.z,lt[O*4+3]=ft(),It[O*4]=z[0],It[O*4+1]=z[1],It[O*4+2]=z[2],It[O*4+3]=R+ft()*(U-R);J.setAttribute("aSeed",new di(lt,4)),J.setAttribute("aColor",new di(It,4)),J.instanceCount=e;const ct=new L(_,f,p),et=new Ue({glslVersion:Le,vertexShader:Ko,fragmentShader:jo,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:n},uVelocity:{value:m},uVoxSize:{value:ct.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Ga}),it=new yt(J,et);return it.frustumCulled=!1,{mesh:it,mat:et,geo:J,baseSize:ct}}const Us=Ss*2+80,Ls=Ms*2+80,te=Gs(24e3,new L(le.x-20,le.y,le.z-20),new L(Us,440,Ls),new L(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),ee=Gs(24e3,new L(le.x-20,le.y,le.z-20),new L(Us,440,Ls),new L(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),ie=Gs(1e4,new L(le.x-40,Ya.y+40,le.z-40),new L(Us,36,Ls),new L(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);ce.add(te.mesh),ce.add(ee.mesh),ce.add(ie.mesh);const Dt=new rn,Vi=new $e,bo=new Ri(-1,1,1,-1,-1,1),er={value:new ne(0,0)},ir={value:.234},sr={value:new ne(window.innerWidth,window.innerHeight)},ar=e=>new Ue({glslVersion:Le,vertexShader:Jo,fragmentShader:Qo,uniforms:{...Wi,uInstOffset:{value:e},uPanPx:er,uScale:ir,uViewport:sr},depthTest:!1,depthWrite:!1,side:bs}),rr=ar(new L(0,0,0));let Ke=null,ue=null;const bi=[];if(Ht){Ke=new yt(Ht.heroStatic,rr),Ke.frustumCulled=!1,Ke.renderOrder=0,Vi.add(Ke),ue=new yt(Ht.fullStatic,rr),ue.frustumCulled=!1,ue.visible=!1,ue.renderOrder=0,Vi.add(ue);for(let e=0;e<gt.spots_100.length;e++){const a=gt.spots_100[e],n=e%Ht.knights.length,m=ar(new L(a[0],a[1],a[2])),_=new yt(Ht.knights[n][0],m);_.frustumCulled=!1;const f=a[0]+a[1]+a[2];_.renderOrder=10+f,Vi.add(_),bi.push({mesh:_,mat:m,arch:n,phase:e*.137,spot:a,depth:f})}}let qi=0,Hs=0;function vo(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],n=a[qi%a.length];qi++;const m=new L(Xe.x+n[0],Xe.y-1,Xe.z+n[1]),_=11;let f=0;const p=(z,R)=>{for(const U of z){const q=U.origin[0],J=U.origin[1],lt=U.origin[2],It=16*R;if(m.x+_<q||m.x-_>q+It||m.y+_<J||m.y-_>J+It||m.z+_<lt||m.z-_>lt+It)continue;const ot=U.geometry.getAttribute("aPos"),ft=U.geometry.getAttribute("aColor"),ct=ot.array,et=ft.array;let it=!1;for(let O=0;O<ot.count;O++){const jt=q+ct[O*3]*R,ae=J+ct[O*3+1]*R,_t=lt+ct[O*3+2]*R,At=jt-m.x,_e=ae-m.y,Ti=_t-m.z,Fe=Math.hypot(At,_e*.7,Ti);if(Fe<_){const li=Math.round((1-Fe/_)*6.5/R);ct[O*3+1]=Math.max(0,ct[O*3+1]-li);const Pt=Math.max(0,1-Fe/(_*.55));et[O*3]=Math.min(255,Math.round(et[O*3]*.25+Pt*185)),et[O*3+1]=Math.min(255,Math.round(et[O*3+1]*.22+Pt*65)),et[O*3+2]=Math.round(et[O*3+2]*.2),it=!0}}it&&(ot.needsUpdate=!0,ft.needsUpdate=!0,f++)}};p(bt.static1x,1),p(bt.static2x,2),p(bt.static4x,4),Hs=performance.now()-e,je.triggerExplosion(new L(m.x,m.y+5,m.z)),Dt.invalidateCache(),console.log(`[crater] Carved ${f} chunks in ${Hs.toFixed(2)} ms`)}const Ds=tt?125:gt.kh*Math.sqrt(2/3)/.3,Ws=tt?285:520,or=()=>tt?430:520*Math.max(2,at),wo=()=>tt?680:760*Math.max(2,at),yo=tt?950:2100,kt=new Ri(-100,100,100,-100,10,6400);let D=!tt&&s&&pi!=="tri2d"&&pi!=="3d"&&pi!=="2d"?"gpu":pi==="3d"?"3d":pi==="2d"&&Ht?"2d":"tri2d";const Qe=Math.atan(1/Math.SQRT2),I={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?48:38:48,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.36:184,yaw:Math.PI*.25,pitch:Qe};let Wt=!0,de=0,we=!1,He=!1,nr=Math.PI*.25,Os=0,$s=Qe,Yi=Math.PI*.25,Je=1,lr=.34;function ye(e,a=.34){de=(e%4+4)%4,Yi=Math.PI*.25+de*(Math.PI*.5),nr=I.yaw,Os=Nr(Yi,I.yaw),$s=I.pitch,Math.abs(Os)<.002&&Math.abs(I.pitch-Qe)<.002?(I.yaw=Yi,I.pitch=Qe,we=!1,He=!1,Je=1,$t(!1)):(we=!0,He=!0,Je=0,lr=a,$t(!0,`Snapping to ${Ve[de]} (${de*90}°) locked isometric…`))}let Ot=I.orthoH,Xi=I.camX,Zi=I.camZ,fe=1.4,vi=0,Q=!1;function Ns(){if(!s)return;const e=s.tier;I.camX=e.wx*.5,I.camY=e.wy>=256?48:38,I.camZ=e.wz*.5,I.orthoH=e.wx*.36,Ot=I.orthoH,Xi=I.camX,Zi=I.camZ,fe=1.1,Q=!0}let he=!Va,wi=!1,ze=!tt,vt=tt?Jt.length:100,Be=8,Lt="auto",Ct=tt?0:2,Ft=tt?"wide":"hero",yi=!0;const De=Math.atan(1/Math.SQRT2),zo=.16,Bo=1.44;let wt=0,Et=0,Rt=De,Se=!1,me=!1,cr=0,Vs=0,qs=De,ji=0,ti=1,ur=.34;const Ki=tt?Ws:Ds,zi=new L(Li.x,ge.y+60,Li.z),Qi=tt?zi:ve;let ht=Ki,Vt=Ki;const St=Qi.clone(),qt=Qi.clone();let Me=!1,pe=1,dr=.44,Ys=Ki,Ji=Ki;const fr=Qi.clone(),ts=Qi.clone();let Yt=12,ei=8,ke="",ii={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},We=!1,mt=0;const es=new xs(.24,.34,.56);function So(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),n=Math.min(410,640*a),m=n*.74,_=Math.min(820,1260*a),f=_*.78;return{b1Lo:m,b1Hi:n,b2Lo:f,b2Hi:_}}function si(){return Lt==="1x"?1:Lt==="2x"?2:Lt==="4x"?4:mt<.5?1:mt<1.5?2:4}function hr(e,a){$i.visible=e===1,xi.visible=e===2,gi.visible=e===4;const n=e===4?As:e===2?Is:_i,m=e===4?Bt.orthoMat4x:e===2?Bt.orthoMat2x:Bt.orthoMat1x,_=at>1?vt:Math.min(vt,100);for(let f=0;f<_;f++){const p=Jt[f],z=e===4?bt.knights4x[p.arch]:e===2?bt.knights2x[p.arch]:bt.knights1x[p.arch],R=Math.floor(((a/1.6+p.phase)%1+1)%1*z.length)%z.length,U=z[R];p.main.geometry=U,p.main.material=n,p.key.geometry=U,p.key.material=m,p.nearFire&&(p.pl.geometry=U);const q=e>1?Math.round(p.spot[0]/e)*e:p.spot[0],J=e>1?Math.round(p.spot[1]/e)*e:p.spot[1],lt=e>1?Math.round(p.spot[2]/e)*e:p.spot[2];(p.main.position.x!==q||p.main.position.y!==J||p.main.position.z!==lt)&&(p.main.position.set(q,J,lt),p.main.updateMatrix(),p.key.position.set(q,J,lt),p.key.updateMatrix(),p.pl.position.set(q,J,lt),p.pl.updateMatrix())}for(const f of Ze){const p=bt.sculpted[f.archIdx],z=e===4?p.g4x:e===2?p.g2x:p.g1x;f.main.geometry=z,f.main.material=n,f.key.geometry=z,f.key.material=m,f.pl.visible&&(f.pl.geometry=z);const R=f.hover?Math.round(Math.sin(a*2.2)*2)*e:0,U=e>1?Math.round(f.spot[0]/e)*e:f.spot[0],q=(e>1?Math.round(f.spot[1]/e)*e:f.spot[1])+R,J=e>1?Math.round(f.spot[2]/e)*e:f.spot[2];(f.main.position.x!==U||f.main.position.y!==q||f.main.position.z!==J)&&(f.main.position.set(U,q,J),f.main.updateMatrix(),f.key.position.set(U,q,J),f.key.updateMatrix(),f.pl.position.set(U,q,J),f.pl.updateMatrix())}je.update(a,0,e),mr(e)}function mr(e){const a=Math.max(1,ht/160),n=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),m=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),_=Math.max(.25,Math.min(1,Math.pow(a,-.55))),f=e>=4?1:ee.baseSize.y;te.mat.uniforms.uVoxSize.value.set(te.baseSize.x*e,te.baseSize.y*e,te.baseSize.z*e),ee.mat.uniforms.uVoxSize.value.set(ee.baseSize.x*e,f*e,ee.baseSize.z*e),ie.mat.uniforms.uVoxSize.value.set(ie.baseSize.x*e,ie.baseSize.y*e,ie.baseSize.z*e),te.mat.uniforms.uAlphaScale.value=m,ee.mat.uniforms.uAlphaScale.value=n,ie.mat.uniforms.uAlphaScale.value=_;const p=(tt?.35:1)*(e>=4?.55:e>=2?.78:1);te.geo.instanceCount=Math.round((Ct===3?16e3:8e3)*p),ee.geo.instanceCount=Math.round((Ct===3?16e3:1e4)*p),ie.geo.instanceCount=Math.round((Ct===3?8e3:3500)*p)}function Mt(){const e=D==="gpu"&&s!==null;qe.style.display=e?"block":"none",dt.domElement.style.display=e?"none":"block",x.style.display=e?"flex":"none",j.style.display=e?"flex":"none",v.style.display=e?"flex":"none",e&&s&&(s.resize(window.innerWidth,window.innerHeight),s.reconfigureContext());const a=si();$i.visible=a===1,xi.visible=a===2,gi.visible=a===4;for(const _ of Ja){const f=_.gx<at&&_.gz<at;_.q1.visible=f,_.q2.visible=f,_.q4.visible=f}Wi.uLightCount.value=Be,je.setVisible(ze),Dt.quadMat.uniforms.uGridLine.value=wi?.55:0;const n=at>1?vt:Math.min(vt,Math.min(100,Jt.length));for(let _=0;_<Jt.length;_++){const f=_<n,p=Jt[_];p.main.visible=f,p.key.visible=f,p.pl.visible=f&&p.nearFire;const z=a>1?Math.round(p.spot[0]/a)*a:p.spot[0],R=a>1?Math.round(p.spot[1]/a)*a:p.spot[1],U=a>1?Math.round(p.spot[2]/a)*a:p.spot[2];(p.main.position.x!==z||p.main.position.y!==R||p.main.position.z!==U)&&(p.main.position.set(z,R,U),p.main.updateMatrix(),p.key.position.set(z,R,U),p.key.updateMatrix(),p.pl.position.set(z,R,U),p.pl.updateMatrix()),_<bi.length&&(bi[_].mesh.visible=_<Math.min(vt,100))}for(const _ of Ze){const f=a>1?Math.round(_.spot[0]/a)*a:_.spot[0],p=a>1?Math.round(_.spot[1]/a)*a:_.spot[1],z=a>1?Math.round(_.spot[2]/a)*a:_.spot[2];!_.hover&&(_.main.position.x!==f||_.main.position.y!==p||_.main.position.z!==z)&&(_.main.position.set(f,p,z),_.main.updateMatrix(),_.key.position.set(f,p,z),_.key.updateMatrix(),_.pl.position.set(f,p,z),_.pl.updateMatrix())}te.mesh.visible=Ct===1||Ct===3,ee.mesh.visible=Ct===2||Ct===3,ie.mesh.visible=Ct>0;const m=tt?.35:1;if(te.geo.instanceCount=Math.round((Ct===3?16e3:8e3)*m),ee.geo.instanceCount=Math.round((Ct===3?16e3:1e4)*m),ie.geo.instanceCount=Math.round((Ct===3?8e3:3500)*m),Ke&&ue){const _=ht>230||Ft!=="hero";Ke.visible=!_,ue.visible=_}}function Mo(){const e=window.innerWidth,a=window.innerHeight,n=e/Math.max(1,a),m=ht*.5,_=m*n;kt.left=-_,kt.right=_,kt.top=m,kt.bottom=-m,kt.updateProjectionMatrix();const f=Math.cos(Rt),p=Math.sin(Rt),z=Math.PI*.25-Et,R=new L(Math.cos(z)*f,p,Math.sin(z)*f);kt.position.copy(St).addScaledVector(R,yo),kt.up.set(0,1,0),kt.lookAt(St),kt.updateMatrixWorld(!0),sr.value.set(e,a);const U=St.x-St.z,q=-St.x+2*St.y-St.z;er.value.set(-U*17.320508,-q*10);const J=a*Math.sqrt(2/3)/(ht*20);ir.value=J}function ko(e){const a=D==="2d"?1:si(),n=a===4?As:a===2?Is:_i,m=a===4?Bt.orthoMat4x:a===2?Bt.orthoMat2x:Bt.orthoMat1x,_=at>1?vt:Math.min(vt,Jt.length);for(let f=0;f<_;f++){const p=Jt[f],z=a===4?bt.knights4x[p.arch]:a===2?bt.knights2x[p.arch]:bt.knights1x[p.arch],R=Math.floor(((e/1.6+p.phase)%1+1)%1*z.length)%z.length,U=z[R];if(p.main.geometry=U,p.main.material=n,p.key.geometry=U,p.key.material=m,p.nearFire&&(p.pl.geometry=U),Ht&&f<bi.length){const q=bi[f];q.mesh.geometry=Ht.knights[q.arch][R]}}for(const f of Ze){const p=bt.sculpted[f.archIdx],z=a===4?p.g4x:a===2?p.g2x:p.g1x;if(f.main.geometry=z,f.main.material=n,f.key.geometry=z,f.key.material=m,f.pl.visible&&(f.pl.geometry=z),f.hover){const R=Math.round(Math.sin(e*2.2)*2)*a,U=a>1?Math.round(f.spot[0]/a)*a:f.spot[0],q=(a>1?Math.round(f.spot[1]/a)*a:f.spot[1])+R,J=a>1?Math.round(f.spot[2]/a)*a:f.spot[2];f.main.position.y!==q&&(f.main.position.set(U,q,J),f.main.updateMatrix(),f.key.position.set(U,q,J),f.key.updateMatrix(),f.pl.position.set(U,q,J),f.pl.updateMatrix())}}}function Xs(e,a,n,m=!0){const _=D==="2d"?1:si();n||(ko(e),Qa(e),je.update(e,a,_),te.mat.uniforms.uTime.value=e,ee.mat.uniforms.uTime.value=e,ie.mat.uniforms.uTime.value=e),mr(_),Mo(),n||Bt.updateDynamic(dt,Oi,Fs,Ka()[0],_);const f=window.innerWidth,p=window.innerHeight,z=f/Math.max(1,p);if(D==="tri2d"&&!n){const R=Lt==="auto"&&mt>.005&&mt<.995,U=Lt==="auto"&&mt>1.005&&mt<1.995;if(R||U){const q=R?1:2,J=R?2:4,lt=R?mt:mt-1;ii=Dt.renderBlended(dt,kt,St,ht,z,wt,Ye,ce,es,q,J,lt,It=>hr(It,e),f,p),hr(_,e)}else{const q=Dt.configureForCamera(kt,St,ht,z,wt,_)+`|L${Be}|D${qi}|W${at}`;ii=Dt.render(dt,Nt,Ye,ce,es,q,he&&m,f,p)}}else D==="2d"&&!n?(dt.setRenderTarget(null),dt.setScissorTest(!1),dt.setViewport(0,0,f,p),dt.setClearColor(es,1),dt.clear(!0,!0,!1),dt.render(Vi,bo)):(dt.setRenderTarget(null),dt.setScissorTest(!1),dt.setViewport(0,0,f,p),dt.setClearColor(es,1),dt.clear(!0,!0,!1),dt.render(Ye,kt),dt.render(ce,kt))}let Bi=!1;async function Zs(){if(Bi)return;if(Bi=!0,D==="gpu"&&s){u.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{ke=await s.runCeilingBench(f=>{ke=f,u.textContent=`Running WebGPU Compute Ceiling Bench…
${f}`})}finally{Bi=!1}return}const e={renderMode:D,useTriCache:he,showProps:ze,nKnights:vt,nLights:Be,lodMode:Lt,worldGrid:at,weatherIdx:Ct,viewPreset:Ft,camSize:ht,yaw:Et,pitch:Rt,angleIdx:wt,lodPos:mt,tgt:St.clone()},a=tt?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],m=[tt?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],_=new Uint8Array(4);for(const f of a){D=f.mode,he=f.cache,at=f.grid,ze=!tt,vt=f.knights,Be=f.lights,Lt=f.lod,mt=f.lod==="4x"?2:f.lod==="2x"?1:0,Ct=f.weather,Ft=f.view,wt=0,Et=0,Rt=De,ht=f.view==="mega"?or():f.view==="wide"?Ws:Ds,St.copy(f.view==="mega"?at>1?Ts(at):zi:f.view==="wide"?tt?zi:Li:ve),Dt.invalidateCache(),Mt();for(let q=0;q<10;q++)Xs(Yt+q*.016,.016,!1),Nt.readPixels(0,0,1,1,Nt.RGBA,Nt.UNSIGNED_BYTE,_),await new Promise(J=>requestAnimationFrame(J));const p=[];for(let q=0;q<30;q++){const J=performance.now();Xs(Yt+q*.016,.016,!1),Nt.readPixels(0,0,1,1,Nt.RGBA,Nt.UNSIGNED_BYTE,_),p.push(performance.now()-J),await new Promise(lt=>requestAnimationFrame(lt))}p.sort((q,J)=>q-J);const z=p[Math.floor(p.length/2)],R=p[Math.floor(p.length*.95)],U=`${f.name.padEnd(20)} med=${z.toFixed(2)} ms  p95=${R.toFixed(2)} ms  (${(1e3/Math.max(.01,z)).toFixed(0)} fps)`;m.push(U),console.log("[web-bench]",U),ke=m.join(`
`),u.textContent=`Running benchmark (${m.length-1}/${a.length})...
${ke}`}D=e.renderMode,he=e.useTriCache,at=e.worldGrid,ze=e.showProps,vt=e.nKnights,Be=e.nLights,Lt=e.lodMode,mt=e.lodPos,Ct=e.weatherIdx,Ft=e.viewPreset,ht=e.camSize,Vt=e.camSize,wt=e.angleIdx,Et=e.yaw,Rt=e.pitch,St.copy(e.tgt),qt.copy(e.tgt),Dt.invalidateCache(),Mt(),Y(),Bi=!1}const is=document.getElementById("btn-mode"),js=document.getElementById("btn-gpu-tier-top"),Ks=document.getElementById("btn-gpu-fx-top"),Qs=document.getElementById("btn-gpu-tod-top"),ss=document.getElementById("btn-gpu-tactics-top"),pr=document.getElementById("btn-gpu-bench-top"),Js=document.getElementById("btn-gpu-tier"),ta=document.getElementById("btn-gpu-fx"),ea=document.getElementById("btn-gpu-tod"),ia=document.getElementById("btn-gpu-weather"),sa=document.getElementById("btn-gpu-map"),as=document.getElementById("btn-gpu-tactics"),aa=document.getElementById("btn-gpu-elem"),ra=document.getElementById("btn-gpu-turn"),oa=document.getElementById("btn-gpu-clear-craters"),rs=document.getElementById("btn-world"),na=document.getElementById("btn-turn"),Si=document.getElementById("btn-cache"),Mi=document.getElementById("btn-grid"),ki=document.getElementById("btn-props"),la=document.getElementById("btn-crater-quick"),ca=document.getElementById("btn-view-quick"),os=document.getElementById("btn-drawer"),ua=document.getElementById("btn-knights"),ns=document.getElementById("btn-lights"),ls=document.getElementById("btn-weather"),da=document.getElementById("btn-bench"),Co=document.getElementById("btn-rot-l"),To=document.getElementById("btn-rot-r"),Po=document.getElementById("btn-zoom-in"),Fo=document.getElementById("btn-zoom-out");function fa(e){i.classList.toggle("collapsed",!e),os.textContent=e?"Controls ▴":"Controls ▾",os.classList.toggle("active",e)}function $t(e,a){g.classList.toggle("visible",e),b.classList.toggle("visible",e),Oa.classList.toggle("visible",e),a&&(b.textContent=a)}function ha(){const e=D==="gpu"?I.yaw-Math.PI*.25:Et,a=D==="gpu"?I.pitch:Rt,n=e*180/Math.PI;fo.style.transform=`rotate(${-n.toFixed(1)}deg)`;const m=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let f=0;f<4;f++)ho[f].classList.toggle("nearest",f===m);const _=Math.round(a*180/Math.PI);Oa.textContent=`${_}°`}const ma=[];for(const e of Ge){const a=document.createElement("div");a.className="hero-card";const n=e.isSoloAce?"⚡ SOLO ACE":`👑 ${e.subMax}/${e.subMax}`;a.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${e.idx+1}]</span> ${e.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${e.role}</span><span>${e.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${e.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${e.isSoloAce?" solo":""}">${n}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,a.title=`${e.name} (${e.role}) — ${e.desc}`,a.onclick=()=>{if(s&&s.selectHero(e.idx)){const _=s.getActiveHeroWorldPos();_&&(I.camX=_[0],I.camZ=_[1]),Q=!0,rt(!0),Y()}};const m=a.querySelector(".strat-pill");m.onclick=_=>{if(_.stopPropagation(),!s)return;const f=s.cycleCommanderStrategy(e.idx),p=oe[f]??oe[0];G.textContent=`📋 ${e.name.toUpperCase()} → ${p.icon} ${p.name}`,G.className="visible guard",oi=performance.now()+1500,Q=!0,rt(!0)},j.appendChild(a),ma.push(a)}const pa=[];for(const e of Ge){const a=document.createElement("div");a.className="brief-row";const n=oe.map(m=>`<button class="brief-sbtn" data-strat="${m.code}" title="${m.desc}">${m.icon} ${m.name}</button>`).join("");a.innerHTML=`<div class="brief-row-top"><span>[${e.idx+1}] ${e.name} · ${e.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${n}</div><div class="brief-desc"></div>`,a.querySelectorAll(".brief-sbtn").forEach(m=>{m.onclick=()=>{if(!s)return;const _=parseInt(m.dataset.strat||"0",10);s.setCommanderStrategy(e.idx,_),Q=!0,rt(!0)}}),io.appendChild(a),pa.push(a)}let se=!1,_r=!1,Gt=!1,_a=0,Xt=!1,Ce=[],xr=-1,ai=!0,ri=!1;const xt={...Dr};function cs(){const e=(a,n,m,_)=>{const f=document.getElementById(a),p=document.getElementById(n);f&&(f.value=String(m)),p&&(p.textContent=_)};e("ts-speed","tv-speed",xt.moveSpeed,`${Math.round(xt.moveSpeed)}`),e("ts-sprint","tv-sprint",xt.sprintMult,`${xt.sprintMult.toFixed(2)}×`),e("ts-jump","tv-jump",xt.jumpForce,`${Math.round(xt.jumpForce)}`),e("ts-grav","tv-grav",xt.gravity,`${Math.round(xt.gravity)}`),e("ts-accel","tv-accel",xt.accelGround,`${Math.round(xt.accelGround)}`),e("ts-dash","tv-dash",xt.dashSpeed,`${Math.round(xt.dashSpeed)}`),e("ts-climb","tv-climb",xt.climbSpeed,`${Math.round(xt.climbSpeed)}`),e("ts-windup","tv-windup",xt.windupScale,`${xt.windupScale.toFixed(2)}×`)}const Te=(e,a)=>{const n=document.getElementById(e);n&&(n.oninput=()=>{xt[a]=parseFloat(n.value),cs(),s&&s.setHeroTuning(xt)})};Te("ts-speed","moveSpeed"),Te("ts-sprint","sprintMult"),Te("ts-jump","jumpForce"),Te("ts-grav","gravity"),Te("ts-accel","accelGround"),Te("ts-dash","dashSpeed"),Te("ts-climb","climbSpeed"),Te("ts-windup","windupScale"),cs();function xa(e){s&&(Gt=!1,Xt=!1,se=!1,ri=!1,ai=!0,s.setSandboxMode(e),s.setHeroTuning(xt),fi.textContent="⏱ Real-Time: ON",fi.classList.add("active"),hi.textContent="🎯 Dummy: OFF",hi.classList.remove("active"),Ns(),Q=!0,rt(!0),Y())}Ui.onclick=()=>{var a;if(!s)return;const e=((a=s.getBloodHud())==null?void 0:a.sandboxMode)??!1;xa(!e)},co.onclick=()=>xa(!1),fi.onclick=()=>{s&&(ai=!ai,s.setSandboxRealtime(ai),fi.textContent=`⏱ Real-Time: ${ai?"ON":"FREEZE"}`,fi.classList.toggle("active",ai))},hi.onclick=()=>{s&&(ri=s.toggleSandboxDummy(),hi.textContent=`🎯 Dummy: ${ri?"ON":"OFF"}`,hi.classList.toggle("active",ri),Q=!0)},lo.onclick=()=>{Object.assign(xt,Dr),cs(),s&&s.setHeroTuning(xt)};function gr(e){if(Ce=e,xr=e.length,Ut.min="0",Ut.max=String(Math.max(0,e.length-1)),Ha.innerHTML="",e.length<=1)return;const a=Math.max(1,e.length-1);for(const n of e){if(n.eventTag===0)continue;const m=document.createElement("span"),_=n.eventTag===3?"magic":n.eventTag===4?"parry":n.eventTag===1||n.eventTag===5?"round":"";m.className=`tl-pip ${_}`,m.style.left=`${n.idx/a*100}%`;const f=n.eventTag===1?"Round Start":n.eventTag===2?"Hero Switch":n.eventTag===3?"Big Magic":n.eventTag===4?"Perfect Parry":"Round End";m.title=`Rewind Point: ${f} (R${n.round} · ${n.elapsedS.toFixed(1)}s)`,m.onclick=()=>{s&&(Gt=!1,Ut.value=String(n.idx),s.scrubTimeline(n.idx),Q=!0,rt(!0))},Ha.appendChild(m)}}so.onclick=()=>{se=!0,zt.classList.remove("visible"),s&&!Xt&&(Xt=!0,Ot=s.tier.wx*.72,ys.textContent="🔍 Zoom In")},Gi.onclick=()=>{s&&(Gt=!1,Xt=!1,se=!1,s.nextTurn(Yt),Ot=s.tier.wx*.36,Q=!0,rt(!0),Y())},Wa.onclick=()=>Gi.click(),oo.onclick=()=>{se=!se,rt(!0)},ys.onclick=()=>{s&&(Xt=!Xt,Ot=s.tier.wx*(Xt?.72:.36),Xt&&(I.camX=s.tier.wx*.5,I.camZ=s.tier.wz*.5),ys.textContent=Xt?"🔍 Zoom In":"🔍 Zoom Out")},Da.onclick=()=>{!s||Ce.length<=1||(Gt=!Gt,Gt&&(se=!0,(parseInt(Ut.value,10)||0)>=Ce.length-1&&(Ut.value="0",s.scrubTimeline(0))),rt(!0))},Ut.oninput=()=>{if(!s)return;Gt=!1,se=!0;const e=parseInt(Ut.value,10)||0;s.scrubTimeline(e),Q=!0,rt(!0)},zs.onclick=()=>{if(!s)return;const e=parseInt(Ut.value,10)||0;if(s.rewindToTimeline(e)){Gt=!1,Xt=!1,se=!1,Ot=s.tier.wx*.36;const a=s.getActiveHeroWorldPos();a&&(I.camX=a[0],I.camZ=a[1]),Q=!0,rt(!0),Y()}};let br=0,oi=0,ga=!1;function Ci(){if(!s)return[256,256];const e=s.tier.wx/512,a=s.getBloodUnits(),n=s.getBloodHud();if(ka)return[Sa,Ma];const m=n?a[n.selectedIdx]:a[0];let _=1/0,f=256*e,p=196*e;for(const z of a){if(!z.alive||z.team!==1)continue;const R=m?z.posX-m.posX:0,U=m?z.posZ-m.posZ:0,q=R*R+U*U;q<_&&(_=q,f=z.posX*e,p=z.posZ*e)}return[f,p]}function Eo(e){const a=nn[e];a&&(G.textContent=a.text,G.className=`visible ${a.cls}`,oi=performance.now()+1650)}let vr=0;function rt(e=!1){if(!s||D!=="gpu")return;const a=performance.now();if(oi>0&&a>=oi&&(G.classList.remove("visible"),oi=0),!e&&a-vr<50)return;vr=a;const n=s.getBloodHud();if(!n)return;n.combatEventSeq>br&&(br=n.combatEventSeq,n.lastCombatEvent>0&&Eo(n.lastCombatEvent));const m=n.sandboxMode,_=!m&&n.activeSide===2;if(_&&!_r){se=!1,Gt=!1;const et=s.readTimelineMeta();gr(et),et.length>0&&(Ut.value=String(et.length-1))}_r=_,no.classList.toggle("visible",m),j.style.display=m||_?"none":"flex",v.style.display=_?"none":"flex",ao.classList.toggle("visible",_);const f=document.getElementById("sands-wrap");f&&(f.style.display=m?"none":"flex");const p=n.timeLeftMs/1e3,z=Math.max(.1,n.timeMaxMs/1e3);if(X.textContent=m?"🧪 SANDBOX LAB · 1 KNIGHT":_?`🎞️ ROUND ${n.round} REVIEW · ${n.aliveHeroes}v${n.aliveEnemies}`:`⚔️ ROUND ${n.round} · ${n.aliveHeroes}v${n.aliveEnemies}`,F.textContent=m?"FREE ROAM":`${p.toFixed(1)}s / ${z.toFixed(0)}s`,w.style.width=m?"100%":`${Math.max(0,Math.min(100,p/z*100)).toFixed(1)}%`,w.classList.remove("enemy"),zt.classList.toggle("visible",_&&!se),_){n.timelineLen!==xr&&gr(s.readTimelineMeta()),Ne.textContent=`📋 END OF ROUND ${n.round} · REVIEW, REWIND & ASSIGN STRATEGIES`,eo.textContent=`All units recentered to square spaces · Scrub the Battle Timeline to review/rewind or set Commander strategies for Round ${n.round+1}`,Gi.textContent=`▶ Begin Round ${n.round+1} (20s) [Enter]`,Gi.classList.remove("enemy-next"),Wa.textContent=`▶ Start Round ${n.round+1} [Enter]`,Da.textContent=Gt?"⏸ Pause":"▶ Replay",zs.disabled=n.sandCharges<=0||Ce.length===0,zs.textContent=`⏳ Rewind Here (${n.sandCharges}/${n.sandMax})`;const et=Math.max(0,Math.min(Ce.length-1,parseInt(Ut.value,10)||0)),it=Ce[et],O=(it==null?void 0:it.eventTag)===3?" · 🔮 Big Magic":(it==null?void 0:it.eventTag)===4?" · ⚡ Parry":(it==null?void 0:it.eventTag)===2?" · 🔄 Switch":"";ro.textContent=it?`🎞️ TIMELINE · R${it.round} (${it.elapsedS.toFixed(1)}s / 20.0s)${O}`:`🎞️ TIMELINE · R${n.round}`}V.style.display="none";const R=ln[n.activeMoveState]??"IDLE",U=n.activeGuardState===3?"⚡ PARRY!":n.activeGuardState===2?"✨ PARRY RDY":R;S.textContent=_?"🎞️ REVIEW BREAK":`${U} · Y${n.activeAltY}`,S.className=_||n.activeMoveState===8||n.activeGuardState>=1&&n.activeGuardState<=3?"guard":n.activeMoveState===9||n.activeGuardState===4?"evade":n.activeMoveState===5?"fly":n.activeMoveState===2||n.activeMoveState===7?"sprint":n.activeMoveState===4?"climb":n.activeMoveState===6?"crawl":"";const q=Ge[n.selectedIdx]??Ge[0];nt.textContent=`⚔️ ${q.primaryName}`,P.textContent=`💥 ${q.specialName}`,C.textContent=`💨 ${q.evadeName}`,M.classList.toggle("guard-on",!_&&(n.activeGuardState===1||n.activeGuardState===2||n.activeGuardState===3)),E.classList.toggle("evade-on",!_&&(n.activeMoveState===9||n.activeGuardState===4));const J=n.activeTurnStamMs/1e3,lt=Math.max(.1,n.activeTurnStamMaxMs/1e3),It=m?100:Math.max(0,Math.min(100,J/lt*100));A.textContent=m?"∞ UNLIMITED":`${J.toFixed(1)}s / ${lt.toFixed(1)}s`,B.style.width=`${It.toFixed(1)}%`;const ot=!_&&n.activeCastRemMs>0&&n.activeCastTotalMs>0,ft=!m&&!_&&n.activeTurnStamMs<=0;if(_)d.textContent=Gt?`▶ REPLAYING ROUND ${n.round}`:`📋 ROUND ${n.round} REVIEW & STRATEGY`,d.className=Gt?"flowing":"casting",y.style.display="none";else if(ot){const et=n.activeCastRemMs/1e3,it=Math.max(0,Math.min(100,(1-n.activeCastRemMs/n.activeCastTotalMs)*100)),O=n.activeRole===2?"CHANNELING SPELL":n.activeRole===1?"DRAWING BOW":"WINDING UP";d.textContent=`⚡ ${O} (${et.toFixed(1)}s)`,d.className="casting",y.style.display="flex",N.textContent=O,k.textContent=`${et.toFixed(1)}s`,W.style.width=`${it.toFixed(1)}%`}else if(ft)d.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",d.className="tired",y.style.display="none";else if(n.timeFlowing)d.textContent=m?"🧪 SANDBOX LIVE":"▶ LIVE ROUND · SIMULTANEOUS",d.className="flowing",y.style.display="none";else{const et=n.activeEnemyCasts>0||n.activeProjectiles>0?` · ${n.activeEnemyCasts} Casts / ${n.activeProjectiles} Bolts`:"";d.textContent=`⏸ TIME FROZEN${et}`,d.className="",y.style.display="none"}for(let et=0;et<3;et++)T[et].classList.toggle("spent",et>=n.sandCharges);H.disabled=m||n.sandCharges<=0||n.checkpointCount<=0,H.textContent=`⏳ Rewind (${n.sandCharges}/${n.sandMax}) [U]`;const ct=s.getBloodUnits();for(let et=0;et<ma.length;et++){const it=ma[et],O=ct[et];if(!O)continue;const jt=!_&&et===n.selectedIdx&&O.alive,ae=!m&&!_&&O.alive&&O.turnStamLeft<=.01;it.classList.toggle("active",jt),it.classList.toggle("tired",ae),it.classList.toggle("dead",!O.alive);const _t=it.querySelector(".hero-tag");_t&&(O.alive?jt&&ae?(_t.textContent="⚡ TIRED",_t.className="hero-tag tired"):jt?(_t.textContent="🎮 YOU",_t.className="hero-tag you"):ae?(_t.textContent="🤖 CPU·0s",_t.className="hero-tag tired"):(_t.textContent="🤖 CPU",_t.className="hero-tag cpu"):(_t.textContent="KO",_t.className="hero-tag"));const At=O.maxHp>0?Math.max(0,Math.min(100,(O.chp+O.mhp)/O.maxHp*100)):0,_e=it.querySelector(".hero-hp-fill");_e&&(_e.style.width=`${At.toFixed(0)}%`);const Ti=O.turnStamMax>.01?Math.max(0,Math.min(100,O.turnStamLeft/O.turnStamMax*100)):0,Fe=it.querySelector(".hero-tstam-fill");Fe&&(Fe.style.width=`${Ti.toFixed(0)}%`);const li=it.querySelector(".hero-tstam-val");li&&(li.textContent=`${Math.max(0,O.turnStamLeft).toFixed(1)}s / ${O.turnStamMax.toFixed(1)}s`);const Pt=it.querySelector(".hero-cast-fill");if(Pt){const ut=O.castTotal>.01&&O.castRem>0?(1-O.castRem/O.castTotal)*100:0;Pt.style.width=`${ut.toFixed(0)}%`}const Ee=Ge[et],Oe=it.querySelector(".hero-squad-badge");if(Oe&&Ee)if(Ee.isSoloAce)Oe.textContent="⚡ SOLO ACE";else{let ut=0;for(const Kt of ct)Kt.isSubunit&&Kt.commanderIdx===et&&Kt.alive&&ut++;Oe.textContent=`👑 ${ut}/${Ee.subMax} Squad`}const Pi=it.querySelector(".strat-pill");if(Pi){const ut=oe[O.strategy]??oe[0];Pi.textContent=`${ut.icon} ${ut.name}`,Pi.className=`strat-pill ${ut.cls}`}if(_&&pa[et]&&Ee){const ut=pa[et];ut.classList.toggle("dead",!O.alive);let Kt=0;for(const ci of ct)ci.isSubunit&&ci.commanderIdx===et&&ci.alive&&Kt++;const Ca=Ee.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${Kt}/${Ee.subMax} CPU Sub-Units`,hs=ut.querySelector(".brief-meta");hs&&(hs.textContent=`HP ${O.chp+O.mhp}/${O.maxHp} · ${Ca}`);const Ta=oe[O.strategy]??oe[0],Fr=ut.querySelector(".brief-desc");Fr&&(Fr.textContent=`${Ta.icon} ${Ta.name}: ${Ta.desc}`),ut.querySelectorAll(".brief-sbtn").forEach(ci=>{ci.classList.toggle("selected",parseInt(ci.dataset.strat||"0",10)===O.strategy)})}}}V.onclick=()=>{s&&(s.toggleEnemyFastForward(),rt(!0))},K.onclick=()=>{if(!s)return;const[e,a]=Ci();s.startHeroAction(e,a,!1,-1),Q=!0,rt(!0)},Z.onclick=()=>{if(!s)return;const[e,a]=Ci();s.startHeroAction(e,a,!0,-1),Q=!0,rt(!0)},M.onpointerdown=()=>{s&&(ga=!0,s.queueMoveEdge(Lr),Q=!0,rt(!0))};const ba=()=>{ga=!1};M.onpointerup=ba,M.onpointerleave=ba,M.onpointercancel=ba,E.onclick=()=>{s&&(s.queueMoveEdge(Hr),Q=!0,rt(!0))};for(let e=0;e<4;e++)st[e].onclick=()=>{if(!s)return;const[a,n]=Ci();s.castHeroMagic(e,a,n),Q=!0,rt(!0)};H.onclick=()=>{if(s&&s.rewindSand()){const e=s.getActiveHeroWorldPos();e&&(I.camX=e[0],I.camZ=e[1]),Q=!0,rt(!0),Y()}};function Y(){const e=D==="gpu"&&s!==null;o.textContent=tt?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":D==="tri2d"?"TRI-2D":D==="3d"?"3D":"2D-INST";if(h.textContent=a,h.classList.toggle("gpu-accent",e),is.textContent=`Mode: ${a}`,is.classList.toggle("active",D==="tri2d"||e),is.classList.toggle("gpu-accent",e),js.style.display=e?"inline-block":"none",Ks.style.display=e?"inline-block":"none",Qs.style.display=e?"inline-block":"none",ss.style.display=e?"inline-block":"none",Ui.style.display=e?"inline-block":"none",pr.style.display=e?"inline-block":"none",Js.style.display=e?"inline-block":"none",ta.style.display=e?"inline-block":"none",ea.style.display=e?"inline-block":"none",ia.style.display=e?"inline-block":"none",sa.style.display=e?"inline-block":"none",as.style.display=e?"inline-block":"none",aa.style.display=e?"inline-block":"none",ra.style.display=e?"inline-block":"none",oa.style.display=e?"inline-block":"none",e&&s){const f=s.tier,p=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(f.wx*f.wy*f.wz*.2/1e6)}M`;js.textContent=`${f.wx}×${f.wy}×${f.wz} (${p} Vox)`,Js.textContent=`Volume: ${f.label}`,Ks.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,ta.textContent=`FX: ${s.fxPreset.label}`,Qs.textContent=`Time: ${s.todLabel}`,ea.textContent=`Time: ${s.todLabel}`,ia.textContent=`Weather: ${s.weatherLabel}`,sa.textContent=`Map: ${s.mapLabel}`,ss.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,ss.classList.toggle("active",s.isTacticalOn),as.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,as.classList.toggle("active",s.isTacticalOn),aa.textContent=`Element: ${s.elementPreset.label}`;const z=s.getBloodHud(),R=(z==null?void 0:z.sandboxMode)??!1;Ui.textContent=R?"⚔️ Battle Mode":"🧪 Sandbox Lab",Ui.classList.toggle("active",R),ra.textContent=z?z.activeSide===2?`Start Round ${z.round+1}`:`End Round ${z.round}`:"End Round",oa.textContent=`Reset Battle (${s.lastStats.craterCount})`,la.textContent="Dash Strike! [X]",da.textContent="Run GPU Ceiling Bench"}else la.textContent="Crater!",da.textContent="Run A/B Bench";const n=(2.704*at*at).toFixed(1);rs.style.display=tt||e?"none":"inline-block",rs.textContent=`World: ${at}x${at} (${n}M)`,rs.classList.toggle("active",at>1),na.style.display=e?"none":"inline-block",na.textContent=`Turn 90° (${Ve[wt]} ${wt*90}°)`,Si.style.display=e?"none":"inline-block",Si.textContent=`Cache: ${he?"ON":"OFF"}`,Si.classList.toggle("active",he),Mi.style.display=e?"none":"inline-block",Mi.textContent=`Grid: ${wi?"ON":"OFF"}`,Mi.classList.toggle("active",wi),ki.style.display=e?"none":"inline-block",ki.textContent=`Props: ${ze?"ON":"OFF"}`,ki.classList.toggle("active",ze);const m=tt?Jt.length+Ze.length:at>1?vt:Math.min(vt,100);ua.textContent=tt?`Chars: ${m}`:`Knights: ${m}`,ua.style.display=tt||e?"none":"inline-block",ns.style.display=e?"none":"inline-block",ns.textContent=`Lights: ${Be}`,ls.style.display=e?"none":"inline-block",ls.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][Ct]}`;const _=e?Ft==="mega"?"Full Vista":Ft==="wide"?"Citadel":"Close-Up":tt?Ft==="mega"?"Overview":Ft==="wide"?"Arena":"Close-Up":Ft==="mega"?"Mega":Ft==="wide"?"Wide":"Hero";ca.textContent=`View: ${_}`,ca.classList.toggle("active",Ft!==(tt?"wide":"hero"))}function us(e,a=.46){if(Ft=e,D==="gpu"&&s){const n=s.tier;I.camX=n.wx*.5,I.camZ=n.wz*.5,Ot=e==="hero"?n.wx*.24:e==="wide"?n.wx*.48:n.wx*.92,Y();return}Ys=ht,Ji=e==="mega"?or():e==="wide"?Ws:Ds,Vt=Ji,fr.copy(St),ts.copy(e==="mega"?at>1?Ts(at):zi:e==="wide"?tt?zi:Li:ve),qt.copy(ts),pe=0,dr=a,Me=!0,Y()}function wr(){const e=["hero","wide","mega"],a=e[(e.indexOf(Ft)+1)%e.length];us(a,.48)}function Pe(e,a=.36){wt=(e%4+4)%4,ji=wt*(Math.PI*.5),cr=Et,Vs=Nr(ji,Et),qs=Rt,Math.abs(Vs)<.002&&Math.abs(Rt-De)<.002?(Et=ji,Rt=De,Se=!1,me=!1,ti=1,$t(!1),Dt.invalidateCache()):(Se=!0,me=!0,ti=0,ur=a,$t(!0,`Aligning to ${Ve[wt]} (${wt*90}°) isometric…`)),Y()}function va(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),Ht&&e.push("2d"),D=e[(e.indexOf(D)+1)%e.length],D==="tri2d"){const a=(Math.round(Et/(Math.PI*.5))%4+4)%4;Pe(a,.34)}else Se=!1,me=!1,$t(!1);Mt(),Y()}function ni(e){if(D==="gpu"&&s){const a=s.tier.wx*1.15;Ot=Math.max(48,Math.min(a,Ot*e)),Ft=Ot>s.tier.wx*.68?"mega":Ot>s.tier.wx*.34?"wide":"hero",Y();return}Me=!1,Vt=Math.max(60,Math.min(wo(),Vt*e)),Ft=tt?Vt>340?"mega":Vt>180?"wide":"hero":Vt>740?"mega":Vt>320?"wide":"hero",Y()}function yr(e){const a=at>1?Cs(at):be;e.x=Math.max(ge.x-60,Math.min(a.x+60,e.x)),e.z=Math.max(ge.z-60,Math.min(a.z+60,e.z))}function wa(){s&&(s.cycleTier(),Ns(),Y())}function ya(){s&&(s.cycleFxPreset(),fe=0,Y())}function Io(e,a,n=22){s&&(s.addCrater(e,a,n*(s.tier.wx/512),Yt),Xi=e,Zi=a,fe=0,Q=!0,Y())}function zr(){s&&(s.clearCraters(),Q=!0,Y())}function za(){if(D==="gpu"&&s){const e=s.getActiveHeroWorldPos(),a=Sa||(e?e[0]:I.camX),n=Ma||(e?e[1]-32:I.camZ-32);s.startHeroAction(a,n,!0,-1),Q=!0,rt(!0);return}vo()}o.onclick=()=>{const e=tt?"mega":"courtyard";window.location.search=`?scene=${e}`},h.onclick=va,is.onclick=va,js.onclick=wa,Js.onclick=wa,Ks.onclick=ya,ta.onclick=ya;const Ba=()=>{s&&(s.cycleTod(),Y())},Ao=()=>{s&&(s.cycleWeather(),Q=!0,Y())},Br=()=>{s&&(s.cycleMap(),Q=!0,Y())},Sr=()=>{s&&(s.toggleTactics(),Y())},Mr=()=>{s&&(s.cycleElement(),Y())},kr=()=>{s&&(s.nextTurn(Yt),Q=!0,rt(!0),Y())};Qs.onclick=Ba,ea.onclick=Ba,ia.onclick=Ao,sa.onclick=Br,ss.onclick=Sr,as.onclick=Sr,aa.onclick=Mr,ra.onclick=kr,oa.onclick=zr,pr.onclick=()=>{fa(!0),Zs()},rs.onclick=()=>{at=at%Hi+1,Dt.invalidateCache(),Mt(),Y()},os.onclick=()=>fa(i.classList.contains("collapsed")),na.onclick=()=>Pe(wt+1,.36),Co.onclick=()=>{D==="gpu"?Wt?ye(de-1,.34):I.yaw-=Math.PI*.25:Pe(wt-1,.36)},To.onclick=()=>{D==="gpu"?Wt?ye(de+1,.34):I.yaw+=Math.PI*.25:Pe(wt+1,.36)},uo.onclick=()=>{D==="gpu"?Wt?ye(de+1,.34):I.yaw+=Math.PI*.25:Pe(wt+1,.36)},Po.onclick=()=>ni(.76),Fo.onclick=()=>ni(1.3),Si.onclick=()=>{he=!he,Dt.invalidateCache(),Y()},Mi.onclick=()=>{wi=!wi,Mt(),Y()},ki.onclick=()=>{ze=!ze,Mt(),Y()},la.onclick=za,ca.onclick=wr,ua.onclick=()=>{const e=[3,100,200,500,1e3];vt=e[(e.indexOf(vt)+1)%e.length],vt>200&&at<3&&(at=4),Mt(),Y()},ns.onclick=()=>{const e=[1,4,8];Be=e[(e.indexOf(Be)+1)%e.length],Mt(),Y()},ls.onclick=()=>{Ct=(Ct+1)%4,Mt(),Y()},da.onclick=()=>{fa(!0),Zs()};const pt=new Set;window.addEventListener("blur",()=>pt.clear()),window.addEventListener("keyup",e=>pt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{var n;const a=e.key.toLowerCase();if(pt.add(a),!e.repeat)if(a==="m")va();else if(a==="h")os.click();else if(a==="t"&&D==="gpu")wa();else if(a==="q")D==="gpu"?Wt?ye(de-1,.34):I.yaw-=Math.PI*.25:Pe(wt-1,.36);else if(a==="e")D==="gpu"?Wt?ye(de+1,.34):I.yaw+=Math.PI*.25:Pe(wt+1,.36);else if(a==="i"&&D==="gpu"&&s){if(Wt=!Wt,Wt){const m=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ye(m,.34)}else we=!1,He=!1,$t(!1);Y()}else if(a==="c")D==="gpu"&&s?s.queueMoveEdge(Ur):Si.click();else if(a==="control"&&D==="gpu"&&s)s.queueMoveEdge(Ur);else if(a==="b")D==="gpu"&&s?Br():Mi.click();else if(a==="n"&&D==="gpu"&&s)Ba();else if(a==="k"&&D==="gpu"&&s)Mr();else if(a==="enter"&&D==="gpu"&&s)kr(),rt(!0);else if((a==="u"||a==="r")&&D==="gpu"&&s){if(s.rewindSand()){const m=s.getActiveHeroWorldPos();m&&(I.camX=m[0],I.camZ=m[1]),Q=!0,rt(!0),Y()}}else if(a==="tab"&&D==="gpu"&&s){e.preventDefault(),s.cycleHero(e.shiftKey?-1:1);const m=s.getActiveHeroWorldPos();m&&(I.camX=m[0],I.camZ=m[1]),Q=!0,rt(!0),Y()}else if(a==="p")ki.click();else if(a==="x")za();else if(D==="gpu"&&s&&a>="1"&&a<="3"){const m=parseInt(a,10)-1;if(s.selectHero(m)){const _=s.getActiveHeroWorldPos();_&&(I.camX=_[0],I.camZ=_[1]),Q=!0,rt(!0),Y()}}else if(D==="gpu"&&s&&a>="4"&&a<="7"){const m=parseInt(a,10)-4,[_,f]=Ci();s.castHeroMagic(m,_,f)&&(Q=!0,rt(!0))}else if((a==="z"||a==="alt")&&D==="gpu"&&s)e.preventDefault(),s.queueMoveEdge(Hr),Q=!0,rt(!0);else if(a==="j"&&D==="gpu"&&s){const[m,_]=Ci();s.startHeroAction(m,_,!1,-1),Q=!0,rt(!0)}else if(a==="1")vt=3,Mt(),Y();else if(a==="2")vt=100,Mt(),Y();else if(a==="3")vt=500,Mt(),Y();else if(a==="4")vt=1e3,at<3&&(at=4),Mt(),Y();else if(a==="l")ns.click();else if(a==="v")D==="gpu"&&s?(s.queueMoveEdge(hn),Q=!0,rt(!0)):ls.click();else if(a===" ")e.preventDefault(),D==="gpu"&&s?(s.queueMoveEdge(dn),Q=!0,rt(!0)):yi=!yi;else if(a==="r")us("hero",.44);else if(a==="f")D==="gpu"&&s?(s.queueMoveEdge(Lr),Q=!0,rt(!0)):us("wide",.44);else if(a==="o"&&D==="gpu")ya();else if(a==="g")if(D==="gpu"&&s){const m=s.getBloodHud(),_=m?m.selectedIdx:0,f=s.cycleCommanderStrategy(_),p=oe[f]??oe[0],z=((n=Ge[_])==null?void 0:n.name)??"Commander";G.textContent=`📋 ${z.toUpperCase()} → ${p.icon} ${p.name}`,G.className="visible guard",oi=performance.now()+1500,Q=!0,rt(!0)}else us("mega",.48);else a==="+"||a==="="?ni(.8):(a==="-"||a==="_")&&ni(1.25)});const Zt=new Map;let ds=0,fs=!1,Sa=256,Ma=256,ka=!1;const Cr=e=>{e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("dblclick",()=>{D==="gpu"?za():wr()}),e.addEventListener("pointerdown",n=>{Zt.set(n.pointerId,{x:n.clientX,y:n.clientY,startX:n.clientX,startY:n.clientY,btn:n.button}),e.setPointerCapture(n.pointerId),e.classList.add("dragging"),Zt.size>=2&&(fs=!0),me&&(me=!1,$t(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),He&&(He=!1,$t(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{ka=!1,D==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",n=>{if(D==="gpu"&&s&&e===qe){const p=n.clientX/Math.max(1,window.innerWidth)*2-1,z=1-n.clientY/Math.max(1,window.innerHeight)*2,[R,U]=s.screenToGround(I,p,z,34);Sa=R,Ma=U,ka=!0,s.setCursor(R,U,!0)}const m=Zt.get(n.pointerId);if(!m)return;const _=n.clientX-m.x,f=n.clientY-m.y;if(m.x=n.clientX,m.y=n.clientY,Zt.size===1&&!fs){const p=Math.hypot(n.clientX-m.startX,n.clientY-m.startY),z=m.btn===2||n.shiftKey||D==="2d";if(D==="gpu"&&s){if(z){const R=-Math.sin(I.yaw),U=Math.cos(I.yaw),q=Math.cos(I.yaw),J=Math.sin(I.yaw),lt=I.orthoH*.0014;I.camX=Math.max(0,Math.min(s.tier.wx,I.camX-_*R*lt+f*q*lt)),I.camZ=Math.max(0,Math.min(s.tier.wz,I.camZ-_*U*lt+f*J*lt))}else Wt&&p>4&&!we&&(we=!0,$t(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),I.yaw=(I.yaw+_*.0065+Math.PI*2)%(Math.PI*2),I.pitch=Math.max(.18,Math.min(1.42,I.pitch+f*.0055));return}if(z){Me=!1;const R=new L(kt.matrixWorld.elements[0],0,kt.matrixWorld.elements[2]).normalize(),U=new L(-R.z,0,R.x),q=ht*.0014;qt.addScaledVector(R,-_*q),qt.addScaledVector(U,f*q),yr(qt)}else D==="tri2d"&&p>4&&!Se&&(Se=!0,$t(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Et=(Et-_*.0065+Math.PI*2)%(Math.PI*2),Rt=Math.max(zo,Math.min(Bo,Rt+f*.0055))}else if(Zt.size===2){Me=!1;const p=Array.from(Zt.values()),z=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);ds>0&&ni(ds/Math.max(10,z)),ds=z}});const a=n=>{var _;const m=Zt.get(n.pointerId);if(n.type==="pointerup"&&m&&D==="gpu"&&s&&e===qe&&m.btn===0&&!fs&&Zt.size===1&&Math.hypot(n.clientX-m.startX,n.clientY-m.startY)<=5){const f=n.clientX/Math.max(1,window.innerWidth)*2-1,p=1-n.clientY/Math.max(1,window.innerHeight)*2,[z,R]=s.screenToGround(I,f,p,34);if(n.shiftKey)Io(z,R,22);else{const U=((_=s.getBloodHud())==null?void 0:_.activeRole)===2?s.elementPreset.code:-1;s.startHeroAction(z,R,!1,U),Q=!0,rt(!0)}}else if(n.type==="pointerup"&&m&&D==="gpu"&&s&&e===qe&&m.btn===2&&Math.hypot(n.clientX-m.startX,n.clientY-m.startY)<=5){const f=n.clientX/Math.max(1,window.innerWidth)*2-1,p=1-n.clientY/Math.max(1,window.innerHeight)*2,[z,R]=s.screenToGround(I,f,p,34);s.startHeroAction(z,R,!0,-1),Q=!0,rt(!0)}if(Zt.delete(n.pointerId),Zt.size<2&&(ds=0),Zt.size===0){if(e.classList.remove("dragging"),fs=!1,Se&&D==="tri2d"){const f=(Math.round(Et/(Math.PI*.5))%4+4)%4;Pe(f,.36)}if(we&&Wt&&D==="gpu"){const f=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ye(f,.34)}}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",n=>{n.preventDefault();const m=Math.exp(Math.max(-120,Math.min(120,n.deltaY))*.0012);ni(m)},{passive:!1})};Cr(dt.domElement),Cr(qe),window.addEventListener("resize",()=>{dt.setSize(window.innerWidth,window.innerHeight),Dt.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>D,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:(D=e,Mt(),Y(),!0),setTier:e=>{if(!s)return!1;const a=s.setTierById(e);return a&&(Ns(),Y()),a},setFx:e=>{s&&(s.setFxPreset(e),fe=1.2,Q=!0,Y())},addCrater:(e,a,n)=>{if(!s)return;const m=e??I.camX,_=a??I.camZ;s.addCrater(m,_,n??22*(s.tier.wx/512),Yt),Xi=m,Zi=_,fe=0,Q=!0,Y()},clearCraters:()=>{zr()},setTod:e=>{s&&(s.setTod(e),Y())},setWeather:e=>{s&&(s.setWeather(e),Q=!0,Y())},setMap:e=>{s&&(s.setMap(e),Q=!0,Y())},setTactics:e=>{s&&(s.setTactics(e),Y())},setElement:e=>{s&&(s.setElementCode(e),Y())},nextTurn:()=>{if(!s)return 0;const e=s.nextTurn(Yt);return Q=!0,Y(),e},undo:()=>{if(!s)return!1;const e=s.undo();return e&&(Q=!0,Y()),e},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,getBloodUnits:()=>(s==null?void 0:s.getBloodUnits())??[],selectHero:e=>s?s.selectHero(e):!1,setStrategy:(e,a)=>s?s.setCommanderStrategy(e,a):!1,setMoveInput:(e,a,n=0,m=0)=>{s&&s.setMoveInput(e,a,n,m)},queueMoveEdge:e=>{s&&s.queueMoveEdge(e)},startAction:(e,a,n=!1,m=-1)=>s?s.startHeroAction(e,a,n,m):!1,castMagic:(e,a,n)=>s?s.castHeroMagic(e,a,n):!1,rewindSand:()=>s?s.rewindSand():!1,setSandboxMode:e=>xa(e),toggleDummy:()=>s?(ri=s.toggleSandboxDummy(),ri):!1,setTuning:e=>{Object.assign(xt,e),cs(),s&&s.setHeroTuning(xt)},getTimelineMeta:()=>s?s.readTimelineMeta():[],scrubTimeline:e=>{if(!s)return-1;const a=s.scrubTimeline(e);return a>=0&&(Ut.value=String(a),rt(!0)),a},rewindToTimeline:e=>s?s.rewindToTimeline(e):!1,setFastForward:e=>{s&&(s.setEnemyFastForward(e),rt(!0))},moveUnit:(e,a)=>s?s.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{at=Math.max(1,Math.min(Hi,e)),Mt(),Y()},setTriGrid:e=>{s&&s.setTriGridEnabled(e)},setTriGridLines:e=>{s&&s.setTriGridLines(e)},setIsoSnap:e=>{if(Wt=e,e){const a=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ye(a,.01)}},setGpuOrthoH:e=>{I.orthoH=e,Ot=e},getTriInfo:()=>(s==null?void 0:s.triRenderInfo)??null,runBench:()=>Zs()},s&&(s.onFatalError=e=>{Bs=e,D==="gpu"&&(D="tri2d",Mt(),Y())}),Mt(),Y(),rt(!0),ha(),$.style.display="none",t.style.display="flex",r.style.display="flex";let Tr=performance.now();function Pr(e){if(requestAnimationFrame(Pr),Bi)return;const a=Math.min(.1,(e-Tr)/1e3);if(Tr=e,ei=ei*.9+a*1e3*.1,D==="gpu"&&s){const ot=(pt.has("d")||pt.has("arrowright")?1:0)-(pt.has("a")||pt.has("arrowleft")?1:0),ft=(pt.has("s")||pt.has("arrowdown")?1:0)-(pt.has("w")||pt.has("arrowup")?1:0),ct=s.tier,et=(pt.has("shift")?cn:0)|(pt.has(" ")?un:0)|(pt.has("c")||pt.has("control")?fn:0)|(pt.has("f")||ga?mn:0);if(ot!==0||ft!==0){const ut=-Math.sin(I.yaw),Kt=Math.cos(I.yaw),Ca=Math.cos(I.yaw),hs=Math.sin(I.yaw);s.setMoveInput(ot*ut-ft*Ca,ot*Kt-ft*hs,et,0)}else s.setMoveInput(0,0,et,0);if(I.orthoH+=(Ot-I.orthoH)*(1-Math.exp(-14*a)),He){Je=Math.min(1,Je+a/Math.max(.05,lr));const ut=1-Math.pow(1-Je,3);I.yaw=(nr+Os*ut+Math.PI*2)%(Math.PI*2),I.pitch=$s+(Qe-$s)*ut,Je>=1&&(I.yaw=Yi,I.pitch=Qe,He=!1,we=!1,$t(!1))}if(yi){Yt+=a,fe+=a;const ut=4.2*(ct.wx/512);fe>ut&&(fe=0)}const it=15+fe*78,O=vi===0||Q||yi&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF");Q=!1;const jt=vi===0||vi%30===0;if(s.renderFrame(I,Yt,a,Xi,Zi,it,1,O,jt),Gt&&Ce.length>1&&(_a+=a,_a>=.22)){_a-=.22;const ut=(parseInt(Ut.value,10)||0)+1;ut>=Ce.length?Gt=!1:(Ut.value=String(ut),s.scrubTimeline(ut),Q=!0)}const ae=s.getBloodHud();if(s.isTimeFlowing&&!Xt&&(!ae||ae.activeSide===0)){const ut=s.getActiveHeroWorldPos();if(ut){const Kt=1-Math.exp(-6.5*a);I.camX+=(ut[0]-I.camX)*Kt,I.camZ+=(ut[1]-I.camZ)*Kt}}vi++,ha(),rt();const _t=Math.round(1e3/Math.max(.1,ei));l.textContent=`${_t} FPS`;const At=s.lastStats,_e=s.getResolution(),Ti=At.solidVoxels>0?`${(At.solidVoxels/1e6).toFixed(2)}M`:`${(At.totalCells*.2/1e6).toFixed(1)}M`,Fe=At.stampedVoxels>0?`${(At.stampedVoxels/1e6).toFixed(2)}M`:"—",li=At.fxVoxels>0?`${(At.fxVoxels/1e3).toFixed(0)}k`:"—";vi%30===1&&Y();const Pt=s.getBloodHud(),Ee=Pt?`🩸 3v3 ACTION-TIME BLOOD: ${Pt.activeSide===1?"ENEMY":"PLAYER"} R${Pt.round}  |  ${Pt.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(Pt.timeLeftMs/1e3).toFixed(1)}s/${(Pt.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(Pt.activeTurnStamMs/1e3).toFixed(1)}s/${(Pt.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${Pt.sandCharges}/${Pt.sandMax}
`:"",Oe=s.triRenderInfo,Pi=Oe.active?`TRI-GRID 1x (${Math.round(Oe.cols*Oe.rows/1e3)}k tris vs ${Math.round(_e.w*_e.h/1e3)}k px)`:we?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";u.textContent=`⚡ WEBGPU 6-PASS HDR + ${Pi}  |  ${_t} FPS (${ei.toFixed(1)} ms)  |  ${_e.w}×${_e.h}
`+Ee+`Volume: ${ct.wx}×${ct.wy}×${ct.wz} (${(At.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Ti} vox  |  Knights+Str: ${Fe} vox  |  FX: ${li}
VRAM: ${At.vramMiB} MiB (${At.activeBricks.toLocaleString()}/${At.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${Wt?"LOCKED":"FREE"}
WASD: Omnidirectional Move (Stop=Freeze)  |  Space: Jump / 2x Double-Jump / 3x Fly  |  Z: Air/Ground Dash  |  [G] Strategy
Click/J: Attack  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic  |  [1-3] Commander  |  [Enter] Snap & End Turn`+(ke?`
${ke}`:"");return}const n=(pt.has("d")||pt.has("arrowright")?1:0)-(pt.has("a")||pt.has("arrowleft")?1:0),m=(pt.has("s")||pt.has("arrowdown")?1:0)-(pt.has("w")||pt.has("arrowup")?1:0);if(n!==0||m!==0){Me=!1;const ot=new L(kt.matrixWorld.elements[0],0,kt.matrixWorld.elements[2]).normalize(),ft=new L(-ot.z,0,ot.x),ct=ht*.85*a;qt.addScaledVector(ot,n*ct),qt.addScaledVector(ft,m*ct),yr(qt)}const _=si();if(Me){pe=Math.min(1,pe+a/Math.max(.05,dr));const ot=pe<.5?4*pe*pe*pe:1-Math.pow(-2*pe+2,3)/2;ht=Ys+(Ji-Ys)*ot,St.lerpVectors(fr,ts,ot),pe>=1&&(ht=Ji,St.copy(ts),Me=!1),We=Me}else{const ot=1-Math.exp(-15*a),ft=Math.abs(Vt-ht),ct=St.distanceTo(qt);ft>.12||ct>.06?(ht+=(Vt-ht)*ot,St.lerp(qt,ot),We=!0):(ht=Vt,St.copy(qt),We=!1)}if(Lt==="1x")mt=0;else if(Lt==="2x")mt=1;else if(Lt==="4x")mt=2;else{const{b1Lo:ot,b1Hi:ft,b2Lo:ct,b2Hi:et}=So();let it=0;if(ht<=ot)it=0;else if(ht<ft){const _t=(ht-ot)/Math.max(1,ft-ot);it=_t*_t*(3-2*_t)}else if(ht<=ct)it=1;else if(ht<et){const _t=(ht-ct)/Math.max(1,et-ct);it=1+_t*_t*(3-2*_t)}else it=2;const O=it<.5?0:it<1.5?1:2,jt=We?it:O,ae=We?18:10;mt+=(jt-mt)*(1-Math.exp(-ae*a)),Math.abs(mt-jt)<.008&&(mt=jt)}if(si()!==_&&Mt(),me){ti=Math.min(1,ti+a/Math.max(.05,ur));const ot=1-Math.pow(1-ti,3);Et=(cr+Vs*ot+Math.PI*2)%(Math.PI*2),Rt=qs+(De-qs)*ot,ti>=1&&(Et=ji,Rt=De,me=!1,Se=!1,$t(!1),Dt.invalidateCache())}const f=D==="tri2d"&&(Se||me);yi&&!f&&(Yt+=a),Xs(Yt,f?0:a,f,!We),ha();const p=dt.info.render,z=Math.round(1e3/Math.max(.1,ei));l.textContent=`${z} FPS`;const R=si();let U="";if(D==="tri2d")if(f){const ot=Math.round(Rt*180/Math.PI),ft=(Math.round(Et/(Math.PI*.5))%4+4)%4;U=me?`3D SNAP-BACK -> ${Ve[wt]} (${wt*90}°, pitch ${ot}°)`:`3D INSPECT (FROZEN) — nearest ${Ve[ft]}, pitch ${ot}°, ${R}x`}else{const ot=Lt==="auto"&&mt>.005&&mt<.995,ft=Lt==="auto"&&mt>1.005&&mt<1.995,ct=ot?`1x->2x BLEND ${Math.round(mt*100)}%`:ft?`2x->4x BLEND ${Math.round((mt-1)*100)}%`:he?We?"GLIDING (LIVE)":ii.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${ii.staticBakeMs.toFixed(1)} ms`:"LIVE";U=`TRI-2D (${Ve[wt]} ${wt*90}°, ${R}x, TriBuf ${ii.texW}x${ii.texH}, ${ct})`}else D==="3d"?U=`3D Greedy (${R}x)`:Ht&&ue&&(U=`2D Hex Instanced (${ue.visible?Ht.fullCount.toLocaleString():Ht.heroCount.toLocaleString()} static inst)`);const q=tt?`${(gt.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*at*at).toFixed(1)}M vox (${at}x${at})`,J=tt?`${Jt.length} anim + ${Ze.length} sculpted`:`${at>1?vt:Math.min(vt,100)}`,lt=qi>0?`  |  Crater: ${Hs.toFixed(1)} ms`:"",It=!tt&&Bs?`
WebGPU fallback: ${Bs}`:"";u.textContent=`THREE.JS WEBGL2  |  ${z} FPS (${ei.toFixed(1)} ms)  |  ${U}
World: ${q}  |  Chars: ${J}  |  GPU: ${go}
Draw calls: ${p.calls}  |  Tris: ${(p.triangles/1e6).toFixed(2)}M  |  Load: ${xo.toFixed(0)} ms${lt}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+It+(ke?`
${ke}`:"")}requestAnimationFrame(Pr)}Cn().catch($=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${$}`),console.error($)});
