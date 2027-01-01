var kr=Object.defineProperty;var Sr=(V,t,i)=>t in V?kr(V,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):V[t]=i;var o=(V,t,i)=>Sr(V,typeof t!="symbol"?t+"":t,i);import{B as Xs,a as zt,b as Ya,V as E,S as Ys,I as Ks,c as Oe,C as Wi,O as ni,P as Cr,d as ve,D as Oi,e as Za,f as Pr,G as we,g as Fr,h as Tr,W as Ka,U as ja,R as Qa,N as $i,i as Ja,j as be,M as xt,E as Ea,k as Ir,l as ke,m as Zt,T as Rr,n as Ar,o as Gr,p as La,F as Zs,q as tr,r as Ur,s as Er,t as Lr,L as Hr,u as Ha,v as Wr,w as Dr,x as Or,y as $r,z as Vr}from"./shaders-O_fiRQwh.js";class er{constructor(t){o(this,"dv");o(this,"u8");o(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function Di(V,t){const i=V.u32(),s=[];let n=0;for(let l=0;l<i;l++){const c=V.i32(),h=V.i32(),x=V.i32(),m=V.u32();n+=m;const _=V.bytes(m*16),f=m*4,z=new Uint8Array(f*3),A=new Uint8Array(f),w=new Uint8Array(f*3),R=f>65535?new Uint32Array(m*6):new Uint16Array(m*6);let y=255,F=255,Z=255,B=0,D=0,I=0;for(let N=0;N<m;N++){const K=N*16,b=N*4,W=b*3,Q=_[K+12],tt=_[K+13],q=_[K+14],S=_[K+15];for(let T=0;T<4;T++){const P=_[K+T*3],J=_[K+T*3+1],O=_[K+T*3+2];z[W+T*3]=P,z[W+T*3+1]=J,z[W+T*3+2]=O,P<y&&(y=P),J<F&&(F=J),O<Z&&(Z=O),P>B&&(B=P),J>D&&(D=J),O>I&&(I=O),A[b+T]=Q,w[W+T*3]=tt,w[W+T*3+1]=q,w[W+T*3+2]=S}const M=N*6;R[M]=b,R[M+1]=b+2,R[M+2]=b+1,R[M+3]=b,R[M+4]=b+3,R[M+5]=b+2}const L=new Xs;L.setAttribute("aPos",new zt(z,3,!1)),L.setAttribute("aFaceId",new zt(A,1,!1)),L.setAttribute("aColor",new zt(w,3,!0)),L.setIndex(new zt(R,1)),L.boundingBox=new Ya(new E(y*t,F*t,Z*t),new E(B*t,D*t,I*t)),L.boundingSphere=new Ys,L.boundingBox.getBoundingSphere(L.boundingSphere),s.push({origin:[c,h,x],quads:m,geometry:L})}return{chunks:s,totalQuads:n}}function De(V,t){const{chunks:i}=Di(V,t);if(i.length===0){const A=new Xs;return A.boundingSphere=new Ys(new E,1),A}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let s=0,n=0;for(const A of i)s+=A.geometry.getAttribute("aPos").count,n+=A.geometry.getIndex().count;const l=new Float32Array(s*3),c=new Uint8Array(s),h=new Uint8Array(s*3),x=new Uint32Array(n);let m=0,_=0;const f=1/t;for(const A of i){const w=A.origin[0]*f,X=A.origin[1]*f,R=A.origin[2]*f,y=A.geometry.getAttribute("aPos").array,F=A.geometry.getAttribute("aFaceId").array,Z=A.geometry.getAttribute("aColor").array,B=A.geometry.getIndex().array,D=F.length;for(let I=0;I<D;I++)l[(m+I)*3]=y[I*3]+w,l[(m+I)*3+1]=y[I*3+1]+X,l[(m+I)*3+2]=y[I*3+2]+R,c[m+I]=F[I],h[(m+I)*3]=Z[I*3],h[(m+I)*3+1]=Z[I*3+1],h[(m+I)*3+2]=Z[I*3+2];for(let I=0;I<B.length;I++)x[_+I]=B[I]+m;m+=D,_+=B.length,A.geometry.dispose()}const z=new Xs;return z.setAttribute("aPos",new zt(l,3,!1)),z.setAttribute("aFaceId",new zt(c,1,!1)),z.setAttribute("aColor",new zt(h,3,!0)),z.setIndex(new zt(x,1)),z.boundingBox=new Ya(new E(-40,0,-40),new E(40,80,40)),z.boundingSphere=new Ys(new E(0,36,0),64),z}async function ir(V){const t=await fetch(`${V}.gz`);if(t.ok){const s=await t.arrayBuffer(),n=new Uint8Array(s);if(n.length>=2&&n[0]===31&&n[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),c=new Response(s).body.pipeThrough(l);return await new Response(c).arrayBuffer()}return s}const i=await fetch(V);if(!i.ok)throw new Error(`Failed to fetch ${V}: ${i.status}`);return await i.arrayBuffer()}async function Nr(V){const t=await ir(V),i=new er(t),s=i.u32(),n=i.bytes(s),l=(4-s%4)%4;i.off+=l;const c=JSON.parse(new TextDecoder().decode(n)),h=Di(i,1),x=Di(i,2),m=!!c.has_4x,_=m?Di(i,4):{chunks:x.chunks,totalQuads:x.totalQuads},f=i.u32(),z=[],A=[],w=[];for(let R=0;R<f;R++){const y=i.u32(),F=[],Z=[],B=[];for(let D=0;D<y;D++){F.push(De(i,1));const I=De(i,2);Z.push(I),B.push(m?De(i,4):I)}z.push(F),A.push(Z),w.push(B)}const X=[];if(c.sculpted_chars&&c.sculpted_chars.length>0&&i.off<t.byteLength){const R=i.u32();for(let y=0;y<R;y++){const F=De(i,1),Z=De(i,2),B=De(i,4);X.push({g1x:F,g2x:Z,g4x:B})}}return{meta:c,static1x:h.chunks,static2x:x.chunks,static4x:_.chunks,knights1x:z,knights2x:A,knights4x:w,sculpted:X,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:x.chunks.length,quads2x:x.totalQuads,chunks4x:_.chunks.length,quads4x:_.totalQuads,bytes3d:t.byteLength}}}function qr(){const V=17.320508,t=10,i=20,s=[0,0],n=[0,i],l=[V,t],c=[V,-t],h=[0,-i],x=[-V,-t],m=[-V,t],_=[s,l,n,m,s,l,c,h,s,h,x,m],f=[0,0,0,0,1,1,1,1,3,3,3,3],z=new Float32Array(24);for(let w=0;w<12;w++)z[w*2]=_[w][0],z[w*2+1]=_[w][1];const A=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:z,faceIds:new Float32Array(f),indices:A}}const $s=qr();function Vs(V){const t=V.u32(),i=V.bytes(t*12),s=new DataView(i.buffer,i.byteOffset,i.byteLength),n=new Int16Array(t*4),l=new Uint8Array(t*4);for(let h=0;h<t;h++){const x=h*12,m=h*4;n[m]=s.getInt16(x,!0),n[m+1]=s.getInt16(x+2,!0),n[m+2]=s.getInt16(x+4,!0),n[m+3]=s.getUint16(x+6,!0),l[m]=i[x+8],l[m+1]=i[x+9],l[m+2]=i[x+10],l[m+3]=i[x+11]}const c=new Ks;return c.setAttribute("aStampPos",new zt($s.stampPos,2)),c.setAttribute("aFaceId",new zt($s.faceIds,1)),c.setIndex(new zt($s.indices,1)),c.setAttribute("aVoxel",new Oe(n,4,!1)),c.setAttribute("aColor",new Oe(l,4,!0)),c.instanceCount=t,{geo:c,count:t}}async function Xr(V){const t=await ir(V),i=new er(t),s=Vs(i),n=Vs(i),l=i.u32(),c=[];for(let h=0;h<l;h++){const x=i.u32(),m=[];for(let _=0;_<x;_++)m.push(Vs(i).geo);c.push(m)}return{heroStatic:s.geo,fullStatic:n.geo,heroCount:s.count,fullCount:n.count,knights:c,bytes2d:t.byteLength}}const Ei=2048,Li=1024,Yt=256,ae=128,Wa=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],Da=[new E(0,1,0),new E(0,1,0),new E(0,0,-1),new E(0,0,1),new E(0,1,0),new E(0,1,0)];function Hi(V,t){const i=new Ka(V,t,{minFilter:$i,magFilter:$i,format:Qa,type:ja,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=Ja,i}class Yr{constructor(t,i,s){o(this,"keyStaticRT");o(this,"keyDynRT");o(this,"plStaticAtlasRT");o(this,"plDynAtlasRT");o(this,"keyCam");o(this,"keyOrthoSize");o(this,"keyViewMat");o(this,"plCam");o(this,"orthoMat1x");o(this,"orthoMat2x");o(this,"orthoMat4x");o(this,"pointMat1x");o(this,"pointMat2x");o(this,"pointMat4x");o(this,"clearColor",new Wi(1,1,0));this.keyStaticRT=Hi(Ei,Ei),this.keyDynRT=Hi(Li,Li),this.plStaticAtlasRT=Hi(Yt*8,Yt*6),this.plDynAtlasRT=Hi(ae*6,ae);const n=new E().addVectors(t,i).multiplyScalar(.5),l=new E().subVectors(i,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const c=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new ni(-c,c,c,-c,10,h*2.6),this.keyCam.position.copy(n).addScaledVector(s,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(n),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Cr(90,1,1,220);const x=_=>new ve({glslVersion:we,vertexShader:Pr,fragmentShader:Za,uniforms:{uStride:{value:_}},side:Oi}),m=_=>new ve({glslVersion:we,vertexShader:Tr,fragmentShader:Fr,uniforms:{uStride:{value:_},uLightOrigin:{value:new E}},side:Oi});this.orthoMat1x=x(1),this.orthoMat2x=x(2),this.orthoMat4x=x(4),this.pointMat1x=m(1),this.pointMat2x=m(2),this.pointMat4x=m(4)}bakeStatic(t,i,s,n=1){const l=performance.now(),c=t.getClearColor(new Wi),h=t.getClearAlpha();i.overrideMaterial=n===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,Ei,Ei),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=n===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=x,this.plStaticAtlasRT.viewport.set(0,0,Yt*8,Yt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let m=0;m<Math.min(8,s.length);m++){const _=s[m],f=new E(_.pos[0],_.pos[1],_.pos[2]);x.uniforms.uLightOrigin.value.copy(f),this.plCam.far=_.radius+8,this.plCam.updateProjectionMatrix();for(let z=0;z<6;z++){this.plCam.position.copy(f),this.plCam.up.copy(Da[z]),this.plCam.lookAt(f.clone().add(Wa[z])),this.plCam.updateMatrixWorld(!0);const A=m*Yt,w=z*Yt;this.plStaticAtlasRT.viewport.set(A,w,Yt,Yt),this.plStaticAtlasRT.scissor.set(A,w,Yt,Yt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h),performance.now()-l}updateDynamic(t,i,s,n,l){const c=t.getClearColor(new Wi),h=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,Li,Li),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,m=new E(n.pos[0],n.pos[1],n.pos[2]);x.uniforms.uLightOrigin.value.copy(m),s.overrideMaterial=x,this.plDynAtlasRT.viewport.set(0,0,ae*6,ae),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=n.radius+8,this.plCam.updateProjectionMatrix();for(let _=0;_<6;_++){this.plCam.position.copy(m),this.plCam.up.copy(Da[_]),this.plCam.lookAt(m.clone().add(Wa[_])),this.plCam.updateMatrixWorld(!0);const f=_*ae;this.plDynAtlasRT.viewport.set(f,0,ae,ae),this.plDynAtlasRT.scissor.set(f,0,ae,ae),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(s,this.plCam)}s.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h)}}const xe=Math.SQRT2,ge=Math.sqrt(6);class Zr{constructor(){o(this,"staticTriRT");o(this,"triRT");o(this,"blendTriRT");o(this,"triCam",new ni(-100,100,100,-100,10,2500));o(this,"quadScene",new ke);o(this,"quadCam",new ni(-1,1,1,-1,0,1));o(this,"quadMat");o(this,"lastCacheKey","");o(this,"texW",64);o(this,"texH",64);o(this,"blendTexW",64);o(this,"blendTexH",64);o(this,"lastStaticBakeMs",0);o(this,"uCenter",0);o(this,"vCenter",0);o(this,"uHalf",10);o(this,"vHalf",10);o(this,"c0",0);o(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ve({glslVersion:we,vertexShader:Ar,fragmentShader:Rr,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Zt},uLatticeHalf:{value:new Zt},uGridOrigin:{value:new Zt},uTexSize:{value:new Zt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Zt},uLatticeHalfB:{value:new Zt},uGridOriginB:{value:new Zt},uTexSizeB:{value:new Zt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new xt(new Gr(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Ka(t,i,{minFilter:$i,magFilter:$i,format:Qa,type:ja,colorSpace:Ja,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,s,n,l,c){const h=t.matrixWorld.elements,x=new E(h[0],h[1],h[2]).normalize(),m=new E(h[4],h[5],h[6]).normalize(),_=s*.5,f=_*n;this.uCenter=i.dot(x)*xe/c,this.vCenter=i.dot(m)*ge/c,this.uHalf=f*xe/c,this.vHalf=_*ge/c,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const z=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const A=Math.ceil(this.vCenter+this.vHalf)+2,w=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,X=Math.max(4,z-this.c0),R=Math.max(4,A-this.r0),y=Math.min(w?2048:4096,X*3),F=Math.min(w?1024:2048,R);this.ensureSize(y,F);const Z=this.c0-1/6,B=Z+y/3,D=this.r0-.5,I=D+F;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(Z-this.uCenter)*c/xe,this.triCam.right=(B-this.uCenter)*c/xe,this.triCam.bottom=(D-this.vCenter)*c/ge,this.triCam.top=(I-this.vCenter)*c/ge,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${c}`}render(t,i,s,n,l,c,h,x,m){let _=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(c!==this.lastCacheKey){const A=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(s,this.triCam),this.lastStaticBakeMs=performance.now()-A,this.lastCacheKey=c,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else _=!0;const f=t.properties.get(this.staticTriRT),z=t.properties.get(this.triRT);f.__webglFramebuffer&&z.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,f.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(n,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(s,this.triCam),t.render(n,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,x,m),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:_,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,s,n,l,c,h,x,m,_,f,z,A,w,X){A(_),this.configureForCamera(i,s,n,l,c,_),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(m,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam);const R=this.texW,y=this.texH;A(f);const F=i.matrixWorld.elements,Z=new E(F[0],F[1],F[2]).normalize(),B=new E(F[4],F[5],F[6]).normalize(),D=n*.5,I=D*l,L=s.dot(Z)*xe/f,N=s.dot(B)*ge/f,K=I*xe/f,b=D*ge/f,W=Math.floor(L-K)-2,Q=Math.ceil(L+K)+2,tt=Math.floor(N-b)-2,q=Math.ceil(N+b)+2,S=Math.min(4096,Math.max(4,Q-W)*3),M=Math.min(2048,Math.max(4,q-tt));(S!==this.blendTexW||M!==this.blendTexH)&&(this.blendTexW=S,this.blendTexH=M,this.blendTriRT.setSize(S,M));const T=W-1/6,P=T+S/3,J=tt-.5,O=J+M;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(T-L)*f/xe,this.triCam.right=(P-L)*f/xe,this.triCam.bottom=(J-N)*f/ge,this.triCam.top=(O-N)*f/ge,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,S,M),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(m,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam),this.quadMat.uniforms.uLodMix.value=z,this.quadMat.uniforms.uLatticeCenterB.value.set(L,N),this.quadMat.uniforms.uLatticeHalfB.value.set(K,b),this.quadMat.uniforms.uGridOriginB.value.set(W,tt),this.quadMat.uniforms.uTexSizeB.value.set(S,M),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,w,X),t.render(this.quadScene,this.quadCam),{texW:R,texH:y,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function sr(){const V=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),s=new Uint16Array(36);let n=0,l=0;for(const c of V){const h=n;for(const x of c.v)t[n*3]=x[0],t[n*3+1]=x[1],t[n*3+2]=x[2],i[n]=c.fid,n++;s[l++]=h,s[l++]=h+1,s[l++]=h+2,s[l++]=h,s[l++]=h+2,s[l++]=h+3}return{position:t,faceId:i,index:s}}function si(V,t=.68){const i=[],s=[],n=new Set;for(const h of V){const x=Math.max(1,Math.ceil(h.sx/t)),m=Math.max(1,Math.ceil(h.sy/t)),_=Math.max(1,Math.ceil(h.sz/t));for(let f=0;f<x;f++)for(let z=0;z<m;z++)for(let A=0;A<_;A++){if(!(f===0||f===x-1||z===0||z===m-1||A===0||A===_-1))continue;const X=h.x+(f+.5)/x*h.sx,R=h.y+(z+.5)/m*h.sy,y=h.z+(A+.5)/_*h.sz,F=`${Math.round(X*2)},${Math.round(R*2)},${Math.round(y*2)}`;n.has(F)||(n.add(F),i.push(X,R,y),s.push(h.r,h.g,h.b))}}const l=sr(),c=new Ks;return c.setAttribute("position",new zt(l.position,3)),c.setAttribute("aFaceId",new zt(l.faceId,1)),c.setIndex(new zt(l.index,1)),c.setAttribute("aVoxelLocal",new Oe(new Float32Array(i),3)),c.setAttribute("aVoxelColor",new Oe(new Float32Array(s),3)),c.instanceCount=i.length/3,c}function Kr(V,t,i){const s=new be,n=new be,l=q=>{const S={value:new E},M={value:new La},T={value:1},P={value:1},J=new ve({glslVersion:we,vertexShader:Ur,fragmentShader:tr,uniforms:{...i,uPropPos:S,uPropRot:M,uPropScale:T,uVoxSize:P,uEmissive:{value:q}},side:Zs}),O=new ve({glslVersion:we,vertexShader:Er,fragmentShader:Za,uniforms:{uPropPos:S,uPropRot:M,uPropScale:T,uVoxSize:P},side:Oi});return{mainMat:J,shadowMat:O,posU:S,rotU:M,scaleU:T,voxSizeU:P}},c=si([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=l(1),x=new xt(c,h.mainMat),m=new xt(c,h.shadowMat);x.frustumCulled=!1,m.frustumCulled=!1;const _=new E(V.x+26,V.y+42,V.z-22);s.add(x),n.add(m);const f=si([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),z=l(1),A=new xt(f,z.mainMat),w=new xt(f,z.shadowMat);A.frustumCulled=!1,w.frustumCulled=!1;const X=new E(t.x-10,t.y+18,t.z+10);s.add(A),n.add(w);const R=si([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),y=l(0),F=new xt(R,y.mainMat);F.frustumCulled=!1,F.visible=!1,s.add(F);const Z=si([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),B=si([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),D=[];for(let q=0;q<24;q++){const S=q%3===0,M=l(S?0:1),T=new xt(S?B:Z,M.mainMat);T.frustumCulled=!1,T.visible=!1,s.add(T),D.push({mesh:T,mats:M,pos:new E,vel:new E,rot:new Ea,rotVel:new E})}let I=99;const L=new Ea,N=new Ir,K=new La;function b(q,S,M,T){L.set(S,M,T),N.makeRotationFromEuler(L),K.setFromMatrix4(N),q.value.copy(K)}function W(q){I=0,y.posU.value.copy(q),F.visible=!0;for(let S=0;S<D.length;S++){const M=D[S],T=S/D.length*Math.PI*2+S%5*.2,P=16+S%7*5;M.pos.copy(q),M.mats.posU.value.copy(q),M.mesh.visible=!0,M.vel.set(Math.cos(T)*P,22+S%6*7,Math.sin(T)*P),M.rot.set(0,0,0),M.rotVel.set(3+S%4,2+S%5,4-S%3)}}function Q(q,S,M){if(h.posU.value.set(_.x+Math.cos(q*.35)*14,_.y+Math.sin(q*1.8)*3,_.z+Math.sin(q*.35)*14),b(h.rotU,Math.sin(q*1.4)*.08,q*.55,Math.cos(q*1.1)*.06),h.voxSizeU.value=M,z.posU.value.set(X.x,X.y+Math.sin(q*2.2)*3.5,X.z),b(z.rotU,q*.9,q*1.35,q*.65),z.voxSizeU.value=M,I<2.2){I+=S;const T=I<.45?.5+I*3.8:Math.max(.1,2.2-(I-.45)*2.6);F.visible=I<1.25,y.scaleU.value=T,y.voxSizeU.value=M,b(y.rotU,I*3.2,I*4.7,I*2.1);for(const P of D)P.vel.y-=55*S,P.pos.addScaledVector(P.vel,S),P.mats.posU.value.copy(P.pos),P.rot.x+=P.rotVel.x*S,P.rot.y+=P.rotVel.y*S,P.rot.z+=P.rotVel.z*S,b(P.mats.rotU,P.rot.x,P.rot.y,P.rot.z),P.mats.scaleU.value=Math.max(.4,1-I/2.6),P.mats.voxSizeU.value=M;if(I>=2.2){F.visible=!1;for(const P of D)P.mesh.visible=!1}}}function tt(q){s.visible=q,n.visible=q}return{group:s,shadowGroup:n,update:Q,triggerExplosion:W,setVisible:tt}}const Ns=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Oa=[{idx:0,name:"Vanguard",role:"Knight",castS:"0.6s",elem:0,desc:"Fast Shield Slam"},{idx:1,name:"Paladin",role:"Knight",castS:"0.8s",elem:1,desc:"Fiery Hammer Slam"},{idx:2,name:"Archer",role:"Ranger",castS:"1.4s",elem:0,desc:"Precision Bolt"},{idx:3,name:"Frostbow",role:"Ranger",castS:"1.5s",elem:3,desc:"Cryo Freezing Bolt"},{idx:4,name:"Stormage",role:"Wizard",castS:"2.3s",elem:2,desc:"Forked Lightning"},{idx:5,name:"Pyromage",role:"Wizard",castS:"2.6s",elem:1,desc:"Meteor Eruption"}],jr=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE"],Qr=1,Jr=2,to=4,eo=8,$a=16,io=32;class js{constructor(t,i){o(this,"e");o(this,"handle");o(this,"overlayPtr");o(this,"terrainPtr");o(this,"unitsPtr");o(this,"hudPtr");o(this,"assetMetaPtr");o(this,"assetMetaLen",0);o(this,"instOutPtr");o(this,"sumOutPtr");o(this,"lightsOutPtr");o(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.overlayPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(576,16)>>>0,this.hudPtr=t.blood_alloc(96,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const s=await fetch(t);if(!s.ok)return null;const n=await s.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(n,{}),c=l.exports;return!c.sim_create||!c.blood_alloc||!c.sim_step?null:new js(c,i)}catch(s){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",s),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),s=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let n=0;n<i;n++){const l=t[n];s[n*4+0]=l.voxelOffset>>>0,s[n*4+1]=l.voxelCount>>>0,s[n*4+2]=l.originX>>>0,s[n*4+3]=l.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}step(t,i,s,n=0){return this.e.sim_step(this.handle,t,i,s,n|0)|0}selectHero(t){return this.e.sim_select_hero(this.handle,t|0)!==0}startAction(t,i,s=-1,n=!1){return this.e.sim_start_action(this.handle,t,i,s|0,n?1:0)!==0}castBlast(t,i,s,n){const l=this.e.sim_cast_blast(this.handle,t,i,s,n|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}packGpuInstances(t,i,s,n,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const c=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,s>>>0,n>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,x=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,c*8),count:c,maxVox:x[1]||128,totalVox:x[2]||0}}packGpuLights(t,i,s){return this.e.sim_pack_lights(t>>>0,i>>>0,s,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),s=[];for(let n=0;n<t;n++)s.push({cx:i[n*4],cz:i[n*4+1],radius:i[n*4+2],isTower:i[n*4+3]>.5});return s}drainBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),s=[];for(let n=0;n<t;n++)s.push({cx:i[n*4],cz:i[n*4+1],radius:i[n*4+2],elemCode:Math.round(i[n*4+3])});return s}readPackedGpuBuffer(t){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,s=new Uint32Array(i,this.overlayPtr,64);t.set(s,0);const n=new Uint8Array(i,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(n[l*4+0]|n[l*4+1]<<8|n[l*4+2]<<16|n[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,144),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*12),s=[];for(let n=0;n<t;n++){const l=n*12;s.push({posX:i[l+0],posZ:i[l+1],rot4:Math.round(i[l+2]),team:Math.round(i[l+3]),role:Math.round(i[l+4]),chp:Math.round(i[l+5]),mhp:Math.round(i[l+6]),alive:i[l+7]>.5,castRem:i[l+8],castTotal:i[l+9],castElem:Math.round(i[l+10]),maxHp:Math.round(i[l+11])})}return s}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,19);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,19);return{round:t[0],timeLeftMs:t[1],timeMaxMs:t[2],sandCharges:t[3],sandMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],timeFlowing:t[8]!==0,activeCastRemMs:t[9],collapsedMask:t[10]>>>0,checkpointCount:t[11],activeProjectiles:t[12],activeEnemyCasts:t[13],activeCastTotalMs:t[14],activeRole:t[15],activeMoveState:t[16],activeStamina:t[17],activeAltY:t[18]}}}const Va=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],qs=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],ai=["Day","Dusk","Night","Dawn"],ri=["OFF","Rain","Snow","Embers"],oi=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function so(V){try{const t=await fetch(V);if(!t.ok)return null;let i;if(V.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const I=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(I)).arrayBuffer()}else i=await t.arrayBuffer();const s=new DataView(i),n=new Uint8Array(i);if(s.getUint32(0,!0)!==1196446291||s.getUint32(4,!0)!==1)return null;const l=s.getUint32(8,!0),c=s.getUint32(12,!0),h=s.getUint32(16,!0),x=s.getUint32(20,!0),m=s.getUint32(24,!0),_=s.getUint32(28,!0);let f=32;const z=l*16,A=n.slice(f,f+z);f+=z;const w=[];for(let I=0;I<c;I++)w.push({voxelOffset:s.getUint32(f,!0),voxelCount:s.getUint32(f+4,!0),width:s.getUint32(f+8,!0),height:s.getUint32(f+12,!0),depth:s.getUint32(f+16,!0),originX:s.getUint32(f+20,!0),originY:s.getUint32(f+24,!0),originZ:s.getUint32(f+28,!0)}),f+=32;const X=h*4,R=n.slice(f,f+X);f+=X;const y=x*8,F=n.slice(f,f+y);f+=y;const Z=[];for(let I=0;I<m;I++)Z.push({frameCount:s.getUint32(f,!0),fps:s.getUint32(f+4,!0)}),f+=8;const B=m*_*12*16,D=n.slice(f,f+B);return{paletteBytes:A,assets:w,staticVoxelBytes:R,rigVoxelBytes:F,rigVoxelCount:x,clips:Z,clipFrameBytes:D}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const ao=`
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
`,ro=`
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
  let collapsed_mask = (u32(max(0, i32(round(u.env_params.w)))) >> 4u) & 0xFFFu;
  var tower_collapsed = false;
  if (on_corner_tower) {
    let tidx = select(0u, 1u, dc.x > 0.0) + select(0u, 2u, dc.y > 0.0);
    tower_collapsed = ((collapsed_mask >> tidx) & 1u) != 0u;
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
      let crenel = select(11i, 16i, (((x / 4u) + (z / 4u)) & 1u) == 0u);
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
`,oo=`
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
`,no=`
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
`,lo=`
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
      let wpxz_here = vec2<f32>(f32(hit.cell.x), f32(hit.cell.z));
      if (h_ov.x > 1.0 && hit.normal.y > 0) {
        let dhero = length(wpxz_here - h_ov.xy * scale_r);
        let ring_r = select(9.5f, select(6.2f, 11.2f, hero_mstate == 2 || hero_mstate == 7), hero_mstate == 6 || hero_mstate == 2 || hero_mstate == 7) * scale_r;
        if (abs(dhero - ring_r) < 1.35 * scale_r) {
          var hcol = vec3<f32>(1.35, 1.05, 0.25);
          if (h_ov.z > 0.01) { hcol = vec3<f32>(0.25, 1.45, 1.85); }
          else if (hero_mstate == 5) { hcol = vec3<f32>(0.35, 1.65, 2.25); }
          else if (hero_mstate == 7 || hero_mstate == 2) { hcol = vec3<f32>(1.85, 0.82, 0.18); }
          else if (hero_mstate == 4) { hcol = vec3<f32>(0.28, 1.65, 0.72); }
          else if (hero_mstate == 6) { hcol = vec3<f32>(0.42, 0.78, 1.15); }
          hdr_color = hdr_color + hcol;
          bloom_mask = max(bloom_mask, 0.85);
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

  // Mid-air 3D Arcane Flight Aura right beneath a flying hero!
  let fly_state = i32(round(bitcast<f32>(tactical_masks[60u])));
  if (fly_state == 5) {
    let fpos = vec3<f32>(
      bitcast<f32>(tactical_masks[0u]) * scale_r,
      bitcast<f32>(tactical_masks[61u]) + 1.0,
      bitcast<f32>(tactical_masks[1u]) * scale_r
    );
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
`,co=`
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
`,uo=`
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
`,fo=`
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
`,ho=`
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
`,po=`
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
`;function Na(V,t,i,s){return(V&3|(t&255)<<8|(i&255)<<16|(s&255)<<24)>>>0}function mo(V,t,i){return(V&255|(t&255)<<8|(i&255)<<16)>>>0}const Dt=class Dt{constructor(t,i,s,n,l,c,h,x,m,_,f,z,A,w,X,R,y,F){o(this,"canvas");o(this,"adapterName");o(this,"maxStorageMiB");o(this,"availableTiers");o(this,"hasRealAssets");o(this,"hasBloodWasm");o(this,"onFatalError",null);o(this,"fatalTriggered",!1);o(this,"surfaceErrCount",0);o(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);o(this,"device");o(this,"bloodSim");o(this,"context");o(this,"canvasFormat");o(this,"fxPipe");o(this,"fluidPipe");o(this,"stampPipe");o(this,"particlesPipe");o(this,"renderPipe");o(this,"triResolvePipe");o(this,"bloomHPipe");o(this,"bloomVPipe");o(this,"postPipe");o(this,"blitPipe");o(this,"sampler");o(this,"pack");o(this,"uniformBuf");o(this,"fluidSeedUniformBuf");o(this,"fluidBlastUniformBuf");o(this,"fluidStepUniformBuf");o(this,"stampUniformBuf");o(this,"particleHarvestUniformBuf");o(this,"particleStepUniformBuf");o(this,"bloomDimsBuf");o(this,"postUniformBuf");o(this,"statsBuf");o(this,"statsReadBuf");o(this,"paletteBuf");o(this,"staticVoxBuf");o(this,"rigVoxBuf");o(this,"clipFramesBuf");o(this,"instancesBuf");o(this,"lightsBuf");o(this,"cratersBuf");o(this,"particlesBuf");o(this,"tacticalMasksBuf");o(this,"statsZero",new Uint32Array(4));o(this,"statsPending",!1);o(this,"voxelBuf");o(this,"brickBuf");o(this,"heightBuf");o(this,"fluidABuf");o(this,"fluidBBuf");o(this,"hdrTex");o(this,"triHdrTex");o(this,"bloomATex");o(this,"bloomBTex");o(this,"outTex");o(this,"triTexW",0);o(this,"triTexH",0);o(this,"fxBindGroupA");o(this,"fxBindGroupB");o(this,"fluidSeedBG");o(this,"fluidBlastBG_AB");o(this,"fluidBlastBG_BA");o(this,"fluidStepBG_AB");o(this,"fluidStepBG_BA");o(this,"stampBindGroup");o(this,"particlesHarvestBindGroup");o(this,"particlesStepBindGroup");o(this,"renderBindGroup");o(this,"renderTriBindGroup");o(this,"triResolveBindGroup");o(this,"bloomHBindGroup");o(this,"bloomVBindGroup");o(this,"postBindGroup");o(this,"blitBindGroup");o(this,"texW",0);o(this,"texH",0);o(this,"halfW",0);o(this,"halfH",0);o(this,"tierIdx",0);o(this,"fxPresetIdx",4);o(this,"todIdx",0);o(this,"weatherIdx",0);o(this,"mapIdx",0);o(this,"tacticalOn",!0);o(this,"triGridEnabled",!0);o(this,"triGridLines",!1);o(this,"lastTriActive",!1);o(this,"lastTriCols",0);o(this,"lastTriRows",0);o(this,"uniformF32",new Float32Array(40));o(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));o(this,"fluidSeedF32",new Float32Array(12));o(this,"fluidBlastF32",new Float32Array(12));o(this,"fluidStepF32",new Float32Array(12));o(this,"stampUniformU32",new Uint32Array(8));o(this,"particleHarvestF32",new Float32Array(20));o(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));o(this,"particleStepF32",new Float32Array(20));o(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));o(this,"bloomDimsF32",new Float32Array(4));o(this,"postUniformF32",new Float32Array(4));o(this,"instancesBufCpu",new Int32Array(384*8));o(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));o(this,"lightsBufCpu",new Float32Array(128));o(this,"cratersBufCpu",new Float32Array(128));o(this,"tacticalMasksCpu",new Uint32Array(320));o(this,"elemIdx",0);o(this,"hoverPreviewDmg",0);o(this,"craters",[]);o(this,"craterSnapshots",[]);o(this,"pendingBolts",[]);o(this,"nextAmbientBoltS",0);o(this,"craterRing",0);o(this,"collapsedMask",0);o(this,"cursorX",256);o(this,"cursorZ",256);o(this,"cursorActive",!1);o(this,"pendingBurstX",256);o(this,"pendingBurstZ",256);o(this,"pendingBurstRad",24);o(this,"pendingBurstPhase",-1);o(this,"burstRingIdx",0);o(this,"fluidFlip",0);o(this,"fluidNeedsSeed",!0);o(this,"pendingFluidBlast",!1);o(this,"pendingFluidBlastElem",0);o(this,"fluidActiveFrames",90);o(this,"tacUnits",[]);o(this,"selectedUnitIdx",0);o(this,"movePath",[]);o(this,"pathStep",0);o(this,"moveInputX",0);o(this,"moveInputZ",0);o(this,"moveFlagsHeld",0);o(this,"moveFlagsEdge",0);o(this,"battleTimeS",0);o(this,"lastTimeFlowing",!1);o(this,"rewindFlash",0);o(this,"forceWorldSyncFrames",4);o(this,"lastStampedVox",0);o(this,"f32Scratch",new Float32Array(1));o(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));o(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=s,this.canvasFormat=n,this.adapterName=l,this.maxStorageMiB=c,this.pack=y,this.bloodSim=F,this.hasRealAssets=y!==null,this.hasBloodWasm=F!==null,this.availableTiers=Va.filter(B=>B.vramMiB<=c),this.availableTiers.length===0&&(this.availableTiers=[Va[0]]),this.fxPipe=h,this.fluidPipe=x,this.stampPipe=m,this.particlesPipe=_,this.renderPipe=f,this.triResolvePipe=z,this.bloomHPipe=A,this.bloomVPipe=w,this.postPipe=X,this.blitPipe=R,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const Z=(B,D)=>{const I=B&&B.byteLength>0?B.byteLength:D,L=i.createBuffer({size:I,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return B&&B.byteLength>0&&i.queue.writeBuffer(L,0,B.buffer,B.byteOffset,B.byteLength),L};this.paletteBuf=Z(y?y.paletteBytes:null,4096),this.staticVoxBuf=Z(y?y.staticVoxelBytes:null,64),this.rigVoxBuf=Z(y?y.rigVoxelBytes:null,64),this.clipFramesBuf=Z(y?y.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&y&&this.bloodSim.uploadAssetMeta(y.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(Dt.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Dt.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[s,n,l]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),so("./srpg_pack.bin.gz"),js.tryLoad("./srpg_sim.wasm",0)]);if(!s)return Dt.lastInitError="No WebGPU adapter available",null;const c=64*1024*1024;if(s.limits.maxStorageBufferBindingSize<c||s.limits.maxBufferSize<c||s.limits.maxStorageBuffersPerShaderStage<8)return Dt.lastInitError=`Adapter limits too small (storage=${Math.floor(s.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${s.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),x=Math.min(s.limits.maxBufferSize,256*1024*1024);i=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:x}});const m=t.getContext("webgpu");if(!m)return Dt.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const _=navigator.gpu.getPreferredCanvasFormat();m.configure({device:i,format:_,alphaMode:"premultiplied"});const f=s.info,z=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",A=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),w=i,X=async(S,M)=>{w.pushErrorScope("validation");const T=w.createShaderModule({label:S,code:M});let P="";if(typeof T.getCompilationInfo=="function"){const O=await T.getCompilationInfo();O.messages.length>0&&(P=O.messages.map(r=>`${r.type}@L${r.lineNum}:${r.linePos} ${r.message}`).join(" | "))}const J=await w.popErrorScope();if(J||P.includes("error@"))throw new Error(`[${S}] ${P||(J==null?void 0:J.message)||"shader module compile failed"}`);return T},R=async(S,M)=>{const T=await X(S,M);w.pushErrorScope("validation");try{const P=await w.createComputePipelineAsync({label:S,layout:"auto",compute:{module:T,entryPoint:"main"}}),J=await w.popErrorScope();if(J)throw new Error(`[${S}] ${J.message}`);return P}catch(P){await w.popErrorScope().catch(()=>null);const J=P instanceof Error?P.message:String(P);throw new Error(J.startsWith(`[${S}]`)?J:`[${S}] ${J}`)}},y=async()=>{const S=await X("blit",po);w.pushErrorScope("validation");try{const M=await w.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:S,entryPoint:"vs"},fragment:{module:S,entryPoint:"fs",targets:[{format:_}]},primitive:{topology:"triangle-list"}}),T=await w.popErrorScope();if(T)throw new Error(`[blit] ${T.message}`);return M}catch(M){await w.popErrorScope().catch(()=>null);const T=M instanceof Error?M.message:String(M);throw new Error(T.startsWith("[blit]")?T:`[blit] ${T}`)}},F=await R("world_fx",ro),Z=await R("fluid_sim",ao),B=await R("stamp_units",oo),D=await R("particles_sim",no),I=await R("voxel_render",lo),L=await R("tri_resolve",co),N=await R("bloom_h",uo),K=await R("bloom_v",fo),b=await R("post_composite",ho),W=await y();w.pushErrorScope("validation"),w.pushErrorScope("out-of-memory");const Q=new Dt(t,w,m,_,z,A,F,Z,B,D,I,L,N,K,b,W,n,l),tt=await w.popErrorScope(),q=await w.popErrorScope();if(tt||q){const S=(q||tt).message;return Dt.lastInitError=S,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",S),w.destroy(),null}return w.addEventListener("uncapturederror",S=>{var T;const M=((T=S.error)==null?void 0:T.message)||"Uncaptured WebGPU error";Q.triggerFatal(`WebGPU error: ${M}`)}),w.lost.then(S=>{S.reason!=="destroyed"&&Q.triggerFatal(`WebGPU device lost: ${S.message||S.reason}`)}),Q}catch(s){const n=s instanceof Error?s.message:String(s);if(Dt.lastInitError=n,console.warn("[webgpu] Init failed, falling back to WebGL2:",s),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[s,n]of t)this.tacUnits.push({team:0,tileX:s,tileZ:n,posX:s*16+8,posZ:n*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[s,n]of i)this.tacUnits.push({team:1,tileX:s,tileZ:n,posX:s*16+8,posZ:n*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const s=this.tier.wx/512,n=(t*16+8)*s,l=(i*16+8)*s;for(const c of this.craters){const h=n-c.cx,x=l-c.cz,m=h*h+x*x;if(m<(c.radius*.58)**2)return 99;if(m<(c.radius*1.08)**2)return 2}if(this.mapIdx===0){const c=t*16+8-256,h=i*16+8-256,x=c*c+h*h,m=Math.abs(c)<18||Math.abs(h)<18;if(x>14884&&x<21904&&!m||Math.abs(c)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const t=this.bloodSim.readHud();for(this.collapsedMask=t.collapsedMask,this.lastTimeFlowing=t.timeFlowing,this.f32Scratch[0]=t.round+Math.min(.95,Math.max(0,this.rewindFlash*.95)),this.tacticalMasksCpu[63]=this.u32Scratch[0],this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<t.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,s,n,l){const c={cx:t,cz:i,radius:s,bornTimeS:Math.max(.01,n),isLightning:l===2};if(this.craters.length<32?this.craters.push(c):this.craters[this.craterRing%32]=c,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=s,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),l===2&&s>=18){const h=this.tier.wx/512,x=[.09,.19,.3,.42];for(let m=0;m<x.length;m++){const _=m*1.57+(t+i)*.037,f=(24+m*10)*h,z=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(_)*f)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(_)*f));this.pendingBolts.push({cx:z,cz:A,radius:(8+m%2*1.5)*h,fireAtS:this.battleTimeS+x[m]})}}}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,s=this.bloodSim.drainCollapses();for(const l of s)this.pushVisualCrater(l.cx*i,l.cz*i,l.radius*i,t,0);const n=this.bloodSim.drainBlasts();for(const l of n)this.pushVisualCrater(l.cx*i,l.cz*i,l.radius*i,t,l.elemCode)}setMoveInput(t,i,s=0,n=0){this.moveInputX=t,this.moveInputZ=i,this.moveFlagsHeld=s,this.moveFlagsEdge|=n}queueMoveEdge(t){this.moveFlagsEdge|=t,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(t){if(!this.bloodSim)return!1;const i=this.bloodSim.selectHero(t);return i&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),i}cycleHero(t=1){var n;if(!this.bloodSim)return 0;const i=this.bloodSim.readUnits(),s=this.bloodSim.readHud().selectedIdx;for(let l=1;l<=6;l++){const c=((s+t*l)%6+6)%6;if((n=i[c])!=null&&n.alive&&this.selectHero(c))return c}return s}startHeroAction(t,i,s=!1,n=-1){if(!this.bloodSim)return!1;const l=this.tier.wx/512;if(!s){const h=this.bloodSim.readHud();if(h.activeCastRemMs<=0){const x=this.bloodSim.readUnits();for(let m=0;m<Math.min(6,x.length);m++){const _=x[m];if(!_.alive||m===h.selectedIdx)continue;if(Math.hypot(_.posX*l-t,_.posZ*l-i)<=14*l)return this.selectHero(m)}}}const c=this.bloodSim.startAction(t/l,i/l,n,s);return c&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),c}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const t=this.bloodSim.readHud(),s=this.bloodSim.readUnits()[t.selectedIdx];if(!s)return null;const n=this.tier.wx/512;return[s.posX*n,s.posZ*n]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(t,i){return this.startHeroAction(t,i,!1,-1)}stepTacticalUnits(t){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-t*1.9)),!this.bloodSim)return!1;const i=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const n=(this.bloodSim.step(t,this.moveInputX,this.moveInputZ,i)&1)!==0;return this.lastTimeFlowing=n,n&&(this.battleTimeS+=Math.min(.045,Math.max(.001,t))),this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),n}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return qs[this.fxPresetIdx]}get todLabel(){return ai[this.todIdx]}get weatherLabel(){return ri[this.weatherIdx]}get mapLabel(){return oi[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return Ns[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%Ns.length,this.elementPreset}setElementCode(t){const i=Ns.findIndex(s=>s.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;const i=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const i=this.craterSnapshots.pop();this.craters=i.map(s=>({...s}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(i=>({...i})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%qs.length,this.fxPreset}setFxPreset(t){const i=qs.findIndex(s=>s.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%ai.length,this.todLabel}setTod(t){this.todIdx=(t%ai.length+ai.length)%ai.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%ri.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%ri.length+ri.length)%ri.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%oi.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%oi.length+oi.length)%oi.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(s=>s.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,s=i.wx>>>3,n=i.wy>>>3,l=i.wz>>>3,c=s*n*l,h=c*512,x=(c+s*l)*4,m=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:c,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((h+x+m+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,s,n=34){const l=Math.cos(t.pitch),c=Math.sin(t.pitch),h=Math.cos(t.yaw),x=Math.sin(t.yaw),m=l*h,_=-c,f=l*x,z=-x,A=h,w=-A*_,X=A*m-z*f,R=z*_,y=this.texW/Math.max(1,this.texH),F=t.orthoH*.5,Z=this.tier.wx*1.05,B=t.camX-m*Z+z*(i*F*y)+w*(s*F),D=t.camY-_*Z+X*(s*F),I=t.camZ-f*Z+A*(i*F*y)+R*(s*F),L=_<-.01?(n-D)/_:Z;return[Math.max(8,Math.min(this.tier.wx-8,B+m*L)),Math.max(8,Math.min(this.tier.wz-8,I+f*L))]}setCursor(t,i,s){this.cursorX=t,this.cursorZ=i,this.cursorActive=s,this.hoverPreviewDmg=0}addCrater(t,i,s,n,l){this.pushCraterSnapshot();const c=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(t,i,s,n,c);const h=this.tier.wx/512;if(c===2){const x=[.09,.19,.3,.42,.55];for(let m=0;m<x.length;m++){const _=m*1.2566+(t+i)*.037+Math.sin(n+m)*.4,f=(28+m*12)*h,z=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(_)*f)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(_)*f));this.pendingBolts.push({cx:z,cz:A,radius:(8+m%3*1.4)*h,fireAtS:n+x[m]})}}if(this.bloodSim){this.bloodSim.castBlast(t/h,i/h,s/h,c),this.drainBloodEvents(n),this.syncFromBloodWasm();return}for(const x of this.tacUnits)x.team===1&&x.hp>0&&Math.hypot(x.posX*h-t,x.posZ*h-i)<=s*1.4&&(x.hp=Math.max(0,x.hp-45),x.clipId=3,x.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const s=this.isMobileDevice?1:1.5,n=Math.min(window.devicePixelRatio||1,s),l=Math.max(64,Math.floor(t*n)),c=Math.max(64,Math.floor(i*n));if(l===this.texW&&c===this.texH)return;this.texW=l,this.texH=c,this.halfW=Math.max(32,l>>>1),this.halfH=Math.max(32,c>>>1),this.canvas.width=l,this.canvas.height=c,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[l,c,1],format:"rgba16float",usage:h}),!this.triHdrTex){const x=this.isMobileDevice?512:1024;this.triTexW=x,this.triTexH=x,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[l,c,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),s=this.bloomBTex.createView(),n=this.outTex.createView(),l=x=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:x}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const c=(x,m,_)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:x}},{binding:2,resource:{buffer:m}},{binding:3,resource:{buffer:_}}]});this.fluidSeedBG=c(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:s},{binding:2,resource:n},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:n},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let s=0;s<i;s++){const n=this.craters[s];t[s*4+0]=n.cx,t[s*4+1]=n.cz,t[s*4+2]=n.radius,t[s*4+3]=n.isLightning?-Math.max(.01,n.bornTimeS):n.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const s=this.tier,n=s.id==="268m"?188:s.id==="1024"?148:s.id==="768"?116:84;if(this.bloodSim){const B=this.bloodSim.packGpuInstances(s.wx,s.wy,s.wz,n,t);return this.lastStampedVox=B.totalVox,this.lastStats.stampedVoxels=B.totalVox,B.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,B.view.buffer,B.view.byteOffset,B.view.byteLength),this.stampUniformU32[0]=B.count,this.stampUniformU32[1]=B.maxVox,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:B.count,maxVox:B.maxVox}}const l=s.wx>>>1,c=s.wz>>>1,h=s.wx/512,x=s.wy>=256?1:2,m=this.instancesBufCpu,_=this.instancesBufU32;let f=0,z=128,A=0;const w=(B,D,I,L,N,K,b,W)=>{if(f>=384)return;const Q=f*8;m[Q+0]=B|0,m[Q+1]=D|0,m[Q+2]=I|0,_[Q+3]=L>>>0,_[Q+4]=N>>>0,_[Q+5]=K>>>0,_[Q+6]=b>>>0,_[Q+7]=W>>>0,b>z&&(z=b),A+=b,f++},X=(B,D,I,L,N,K,b,W)=>{const Q=15+B%3*16+D%16;if(Q>=i.assets.length)return;const tt=i.assets[Q];w(Math.round(L),N,Math.round(K),Na(b,W,0,0),1,tt.voxelOffset,tt.voxelCount,mo(I,0,0))},R=(B,D,I,L,N)=>{if(B>=i.assets.length)return;const K=i.assets[B],b=N>1?128|N:1;w(Math.round(D*h),0,Math.round(I*h),Na(L,b,K.originX,K.originZ),2,K.voxelOffset,K.voxelCount,0)},y=Math.floor(t*10);X(1,y,2,l,0,c,2,x),X(0,y+4,0,l-38*h,0,c-32*h,2,x),X(0,y+8,0,l+38*h,0,c-32*h,2,x),X(2,y+2,1,l-32*h,0,c+38*h,1,x),X(2,y+10,1,l+32*h,0,c+38*h,3,x),i.assets.length>=14&&(R(6,256,360,0,3),R(6,256,152,2,3),R(7,152,256,1,3),R(7,360,256,3,3),R(5,188,362,0,2),R(5,324,362,0,2),R(5,188,150,2,2),R(5,324,150,2,2),R(11,206,306,0,3),R(11,306,306,0,3),R(11,206,206,0,3),R(11,306,206,0,3),R(12,178,322,0,2),R(12,334,322,0,2),R(12,178,190,0,2),R(12,334,190,0,2),R(9,112,384,0,2),R(9,400,384,1,2),R(9,112,128,2,2),R(9,400,128,3,2),R(13,148,330,0,2),R(13,364,330,0,2));for(let B=0;B<this.tacUnits.length;B++){const D=this.tacUnits[B];if(D.hp<=0)continue;const I=D.clipId>=2?12:7.5,L=Math.floor(t*I+B*1.7)%16,N=B===this.selectedUnitIdx?2:D.team;X(B%3,L,N,D.posX*h,0,D.posZ*h,D.rot4,2)}const F=Math.min(40,Math.floor(n/3)),Z=n-F;for(let B=0;B<n;B++){const D=B<F,N=(D?B:B-F)/(D?F:Z)*Math.PI*2,K=D?(76+B%2*14)*h:(190+B%3*18)*h,b=l+Math.cos(N)*K,W=c+Math.sin(N)*K,Q=B%7===0?2:B%2===0?0:1,q=Math.floor(t*(D?11:8)+B*1.3)%16;X(B%3,q,Q,b,0,W,B%4,2)}return this.lastStampedVox=A,this.lastStats.stampedVoxels=A,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,f*32),this.stampUniformU32[0]=f,this.stampUniformU32[1]=z,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:f,maxVox:z}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const _=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,_.buffer,_.byteOffset,_.byteLength);return}const s=i.wx*.5,n=i.wz*.5,l=i.wx/512,c=this.lightsBufCpu;let h=0;const x=(_,f,z,A,w,X,R,y)=>{const F=h*8;c[F+0]=_,c[F+1]=f,c[F+2]=z,c[F+3]=A,c[F+4]=w,c[F+5]=X,c[F+6]=R,c[F+7]=y,h++};x(s,130,n,145*l,1,.78,.25,1.55),x(s-36*l,95,n-36*l,95*l,.15,.92,1,1.35),x(s+36*l,95,n-36*l,95*l,.15,.92,1,1.35);const m=1.35+Math.sin(t*9)*.18;x(178*l,58,322*l,95*l,1,.44,.1,m),x(334*l,58,322*l,95*l,1,.44,.1,m),x(178*l,58,190*l,95*l,1,.44,.1,m),x(334*l,58,190*l,95*l,1,.44,.1,m);for(let _=0;_<9;_++){const f=t*(.65+_%3*.22)+_*.69813,z=(78+_%3*48)*l,A=s+Math.cos(f)*z,w=n+Math.sin(f)*z,X=64+Math.sin(t*2.5+_)*20,R=_%3===0?[.18,.92,1]:_%3===1?[.95,.25,1]:[1,.68,.15];x(A,X,w,85*l,R[0],R[1],R[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const s=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),n=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));s<=this.triTexW&&n<=this.triTexH||(this.triTexW=Math.max(this.triTexW,s),this.triTexH=Math.max(this.triTexH,n),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const n=Math.atan(Math.SQRT1_2),l=(t.yaw-Math.PI*.25)/(Math.PI*.5),c=Math.abs(l-Math.round(l));if(!(Math.abs(t.pitch-n)<.002&&c<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const x=Math.cos(t.pitch),m=Math.sin(t.pitch),_=Math.cos(t.yaw),f=Math.sin(t.yaw),z=-f,A=_,w=m*_,X=x,R=m*f,y=this.texW/Math.max(1,this.texH),F=t.orthoH*.5,Z=F*y,B=Math.SQRT2,D=Math.sqrt(6),I=(t.camX*z+t.camZ*A)*B,L=(t.camX*w+t.camY*X+t.camZ*R)*D,N=Z*B,K=F*D,b=Math.floor(I-N)-2,W=Math.ceil(I+N)+2,Q=Math.floor(L-K)-2,tt=Math.ceil(L+K)+2,q=Math.max(4,W-b),S=Math.max(4,tt-Q),M=this.texW*this.texH;return{active:q<=2048&&S<=2048&&q*S<M*.9,uCenter:I,vCenter:L,uHalf:N,vHalf:K,c0:b,r0:Q,cols:q,rows:S}}writeUniforms(t,i,s,n,l,c,h,x,m){const _=this.tier,f=this.uniformF32,z=this.uniformU32,A=x!==void 0?x:this.fxPreset.mode,w=this.computeTriLattice(t,m);w.active&&this.ensureTriTexSize(w.cols,w.rows),this.lastTriActive=w.active,this.lastTriCols=w.cols,this.lastTriRows=w.rows,f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=i,f[9]=c,f[10]=h,f[11]=A,f[12]=n,f[13]=.65,f[14]=l,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,z[24]=_.wx,z[25]=_.wy,z[26]=_.wz,z[27]=_.wx>>>3,z[28]=_.wx>>>3,z[29]=_.wy>>>3,z[30]=_.wz>>>3,z[31]=0,f[32]=w.uCenter,f[33]=w.vCenter,f[34]=w.uHalf,f[35]=w.vHalf,f[36]=w.c0,f[37]=w.r0,f[38]=w.active?w.cols:0,f[39]=w.active?w.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const X=(y,F,Z,B,D)=>{y[0]=Z,y[1]=B,y[2]=this.mapIdx,y[3]=A,y[4]=this.pendingBurstX,y[5]=this.pendingBurstZ,y[6]=this.pendingBurstRad,y[7]=D,y[8]=_.wx,y[9]=_.wz,y[10]=i,y[11]=0,this.device.queue.writeBuffer(F,0,y.buffer,0,48)};this.fluidNeedsSeed&&X(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&X(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,s),this.pendingFluidBlastElem),X(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,s)*.25,0);const R=(y,F,Z,B)=>{y[0]=i,y[1]=s,y[2]=this.weatherIdx,y[3]=A,y[4]=this.pendingBurstX,y[5]=this.pendingBurstZ,y[6]=this.pendingBurstRad,y[7]=this.craters.length,y[8]=B,y[9]=this.burstRingIdx%20,y[10]=this.pendingBurstRad<14?1024:3072,y[11]=0,F[12]=_.wx,F[13]=_.wy,F[14]=_.wz,F[15]=_.wx>>>3,F[16]=_.wx>>>3,F[17]=_.wy>>>3,F[18]=_.wz>>>3,F[19]=0,this.device.queue.writeBuffer(Z,0,y.buffer,0,80)};return this.pendingBurstPhase>=0&&R(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),R(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:w.active,triCols:w.cols,triRows:w.rows}}renderFrame(t,i,s,n,l,c,h,x,m){if(this.fatalTriggered)return;const _=this.tier,f=this.stepTacticalUnits(s),z=this.fxPreset.mode>0?i:this.battleTimeS,A=f||this.fxPreset.mode>0?s:0,w=x||f||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,f&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const b=this.pendingBolts.findIndex(W=>this.battleTimeS>=W.fireAtS);if(b>=0){const W=this.pendingBolts.splice(b,1)[0];this.pushVisualCrater(W.cx,W.cz,W.radius,this.battleTimeS,2)}}if(w&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const b=_.wx/512,W=Math.floor(i*2.1),Q=Math.abs(W)%6,tt=Q*1.0472+W*.53,q=(92+(Q*37+W*19)%78)*b,S=Math.max(16,Math.min(_.wx-16,_.wx*.5+Math.cos(tt)*q)),M=Math.max(16,Math.min(_.wz-16,_.wz*.5+Math.sin(tt)*q));this.pushVisualCrater(S,M,8.5*b,i,2)}const X=this.pendingBurstPhase,R=this.fluidNeedsSeed,y=this.pendingFluidBlast,{triActive:F,triCols:Z,triRows:B}=this.writeUniforms(t,z,A,n,l,c,h);X===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,w&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&A>0&&this.fluidActiveFrames--),this.buildAndUploadLights(z),this.buildAndUploadCraters();const{count:D,maxVox:I}=this.buildAndUploadInstances(z),L=m&&w&&!this.statsPending;L&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const N=this.device.createCommandEncoder();if(w){if(X>=0){const b=N.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesHarvestBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}if(R){const b=N.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidSeedBG),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip=1}else if(A>0){if(y){const b=N.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip^=1}for(let b=0;b<4;b++){const W=N.beginComputePass();W.setPipeline(this.fluidPipe),W.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),W.dispatchWorkgroups(32,32,1),W.end(),this.fluidFlip^=1}}{const b=N.beginComputePass();b.setPipeline(this.fxPipe),b.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),b.dispatchWorkgroups(_.wx>>>3,1,_.wz>>>3),b.end()}if(D>0&&I>0){const b=N.beginComputePass();b.setPipeline(this.stampPipe),b.setBindGroup(0,this.stampBindGroup),b.dispatchWorkgroups(I+127>>>7,D,1),b.end()}{const b=N.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}L&&N.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(F){const b=N.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderTriBindGroup),b.dispatchWorkgroups(Z+7>>>3,B+7>>>3,1),b.end();const W=N.beginComputePass();W.setPipeline(this.triResolvePipe),W.setBindGroup(0,this.triResolveBindGroup),W.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),W.end()}else{const b=N.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderBindGroup),b.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),b.end()}{const b=N.beginComputePass();b.setPipeline(this.bloomHPipe),b.setBindGroup(0,this.bloomHBindGroup),b.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),b.end();const W=N.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const Q=N.beginComputePass();Q.setPipeline(this.postPipe),Q.setBindGroup(0,this.postBindGroup),Q.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),Q.end()}let K;try{K=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(b){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${b}`):this.reconfigureContext();return}{const b=N.beginRenderPass({colorAttachments:[{view:K,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});b.setPipeline(this.blitPipe),b.setBindGroup(0,this.blitBindGroup),b.draw(3),b.end()}this.device.queue.submit([N.finish()]),L&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const b=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=b[0],this.lastStats.fxVoxels=b[1],this.lastStats.activeBricks=b[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,s=this.fxPresetIdx;this.fxPresetIdx=0;const n=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const c=this.tier,h=Math.atan(Math.SQRT1_2),x={camX:c.wx*.5,camY:c.wy>=256?85:50,camZ:c.wz*.5,orthoH:c.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(c.wx*.36,c.wz*.62,24,.9),this.addCrater(c.wx*.66,c.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:m,maxVox:_}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(x,1.4,.016,c.wx*.5,c.wz*.5,c.wx*.25,1,1,!1);{const L=this.device.createCommandEncoder(),N=L.beginComputePass();N.setPipeline(this.fluidPipe),N.setBindGroup(0,this.fluidSeedBG),N.dispatchWorkgroups(32,32,1),N.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const K=L.beginComputePass();if(K.setPipeline(this.fxPipe),K.setBindGroup(0,this.fxBindGroupB),K.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),K.end(),m>0){const W=L.beginComputePass();W.setPipeline(this.stampPipe),W.setBindGroup(0,this.stampBindGroup),W.dispatchWorkgroups(_+127>>>7,m,1),W.end()}const b=L.beginComputePass();if(b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end(),L.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([L.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const W=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=W[0],this.lastStats.fxVoxels=W[1],this.lastStats.activeBricks=W[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(L,N,K,b=.48)=>{const W={...x,orthoH:c.wx*b};for(let tt=0;tt<3;tt++){const q=this.writeUniforms(W,1+tt*.016,.016,c.wx*.5,c.wz*.5,60+tt*12,1,1,K),S=this.device.createCommandEncoder();if(L&1){const M=S.beginComputePass();M.setPipeline(this.fluidPipe),M.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),M.dispatchWorkgroups(32,32,1),M.end(),this.fluidFlip^=1;const T=S.beginComputePass();T.setPipeline(this.fxPipe),T.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),T.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),T.end()}if(L&2&&m>0){const M=S.beginComputePass();M.setPipeline(this.stampPipe),M.setBindGroup(0,this.stampBindGroup),M.dispatchWorkgroups(_+127>>>7,m,1),M.end()}if(L&4){const M=S.beginComputePass();M.setPipeline(this.particlesPipe),M.setBindGroup(0,this.particlesStepBindGroup),M.dispatchWorkgroups(512,1,1),M.end()}if(L&8)if(q.triActive){const M=S.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderTriBindGroup),M.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),M.end();const T=S.beginComputePass();T.setPipeline(this.triResolvePipe),T.setBindGroup(0,this.triResolveBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}else{const M=S.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderBindGroup),M.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),M.end()}if(L&16){const M=S.beginComputePass();M.setPipeline(this.bloomHPipe),M.setBindGroup(0,this.bloomHBindGroup),M.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),M.end();const T=S.beginComputePass();T.setPipeline(this.bloomVPipe),T.setBindGroup(0,this.bloomVBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const P=S.beginComputePass();P.setPipeline(this.postPipe),P.setBindGroup(0,this.postBindGroup),P.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),P.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const Q=[];for(let tt=0;tt<N;tt++){const q=tt%30/30,S=this.writeUniforms(W,1+tt*.016,.016,c.wx*.5,c.wz*.5,25+q*c.wx*.42,1,1,K),M=performance.now(),T=this.device.createCommandEncoder();if(L&1){const P=T.beginComputePass();P.setPipeline(this.fluidPipe),P.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),P.dispatchWorkgroups(32,32,1),P.end(),this.fluidFlip^=1;const J=T.beginComputePass();J.setPipeline(this.fxPipe),J.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),J.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),J.end()}if(L&2&&m>0){const P=T.beginComputePass();P.setPipeline(this.stampPipe),P.setBindGroup(0,this.stampBindGroup),P.dispatchWorkgroups(_+127>>>7,m,1),P.end()}if(L&4){const P=T.beginComputePass();P.setPipeline(this.particlesPipe),P.setBindGroup(0,this.particlesStepBindGroup),P.dispatchWorkgroups(512,1,1),P.end()}if(L&8)if(S.triActive){const P=T.beginComputePass();P.setPipeline(this.renderPipe),P.setBindGroup(0,this.renderTriBindGroup),P.dispatchWorkgroups(S.triCols+7>>>3,S.triRows+7>>>3,1),P.end();const J=T.beginComputePass();J.setPipeline(this.triResolvePipe),J.setBindGroup(0,this.triResolveBindGroup),J.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),J.end()}else{const P=T.beginComputePass();P.setPipeline(this.renderPipe),P.setBindGroup(0,this.renderBindGroup),P.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),P.end()}if(L&16){const P=T.beginComputePass();P.setPipeline(this.bloomHPipe),P.setBindGroup(0,this.bloomHBindGroup),P.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),P.end();const J=T.beginComputePass();J.setPipeline(this.bloomVPipe),J.setBindGroup(0,this.bloomVBindGroup),J.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),J.end();const O=T.beginComputePass();O.setPipeline(this.postPipe),O.setBindGroup(0,this.postBindGroup),O.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),O.end()}this.device.queue.submit([T.finish()]),await this.device.queue.onSubmittedWorkDone(),Q.push(performance.now()-M)}return Q.sort((tt,q)=>tt-q),Q[Math.floor(Q.length/2)]},z=await f(1,14,!1),A=await f(2,14,!1),w=await f(4,14,!1),X=await f(8,14,!1),R=await f(8,14,!0),y=await f(16,14,!1),F=await f(31,18,!0),Z=(this.lastStats.solidVoxels/1e6).toFixed(1),B=(this.lastStats.stampedVoxels/1e6).toFixed(2),D=this.lastTriActive?`Tri=${R.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",I=`${c.wx}×${c.wy}×${c.wz} (${Z}M+${B}M, ${c.vramMiB}MiB): FX=${z.toFixed(2)} St=${A.toFixed(2)} Pt=${w.toFixed(2)} RnPx=${X.toFixed(2)} ${D} Bl=${y.toFixed(2)} Full=${F.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,F))} fps)`;n.push(I),console.log("[webgpu-bench]",I),t(n.join(`
`))}return this.setTier(i),this.fxPresetIdx=s,n.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};o(Dt,"lastInitError","");let Vi=Dt;const qa=new E(.3,.8,.55).normalize(),_o=new E(.8,.45,-.25).normalize();function Xa(V,t){let i=(V-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function xo(){const V=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),s=document.getElementById("camera-dock"),n=document.getElementById("stats"),l=document.getElementById("pill-fps"),c=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),x=document.getElementById("inspect-banner"),m=document.getElementById("inspect-frame"),_=document.getElementById("action-clock"),f=document.getElementById("time-badge"),z=document.getElementById("move-badge"),A=document.getElementById("stam-text"),w=document.getElementById("stam-bar-fill"),X=document.getElementById("round-label"),R=document.getElementById("turn-time-text"),y=document.getElementById("turn-bar-fill"),F=document.getElementById("cast-bar-wrap"),Z=document.getElementById("cast-label"),B=document.getElementById("cast-time-text"),D=document.getElementById("cast-bar-fill"),I=[0,1,2].map(e=>document.getElementById(`sand-${e}`)),L=document.getElementById("btn-rewind-sand"),N=document.getElementById("party-bar"),K=document.getElementById("compass"),b=document.getElementById("compass-needle"),W=document.getElementById("compass-pitch"),Q=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),tt=["N","E","S","W"],q=document.getElementById("gpu-canvas"),S=new URLSearchParams(window.location.search),M=S.get("scene"),T=S.get("mode"),P=S.get("tier"),J=S.get("fx"),O=M!=="mega";V.textContent=O?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const r=O?null:await Vi.tryCreate(q);r&&(P&&r.setTierById(P),J&&r.setFxPreset(J));const ar=performance.now(),ht=await Nr(O?"./courtyard_3d.bin":"./hero_3d.bin"),Tt=O?null:await Xr("./hero_2d.bin"),rr=performance.now()-ar;V.textContent="Baking static shadows and 8-light atlas…";const Qs=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let Ni=Vi.lastInitError;const rt=new Lr({antialias:!1,powerPreference:"high-performance"});rt.setPixelRatio(Math.min(window.devicePixelRatio||1,Qs?1.5:2)),rt.setSize(window.innerWidth,window.innerHeight),rt.outputColorSpace=Hr,rt.autoClear=!1,document.body.appendChild(rt.domElement);const Ut=rt.getContext(),Js=Ut.getExtension("WEBGL_debug_renderer_info"),or=String(Js?Ut.getParameter(Js.UNMASKED_RENDERER_WEBGL):Ut.getParameter(Ut.RENDERER)),ft=ht.meta,re=new E(...ft.scene_min),oe=new E(...ft.scene_max),li=new E().addVectors(re,oe).multiplyScalar(.5),qi=Math.max(40,Math.floor((oe.x-re.x)/40)*40),Xi=Math.max(40,Math.floor((oe.z-re.z)/40)*40),ci=O?1:4,ui=[];for(let e=0;e<ci;e++)for(let a=0;a<ci;a++)ui.push([a,e,a*qi,e*Xi]);const Yi=ui.map(([,,e,a])=>[e,a]);let et=O?1:2;const Zi=(e=et)=>O?oe.clone():new E(oe.x+qi*(e-1),oe.y,oe.z+Xi*(e-1)),Ki=(e=et)=>new E().addVectors(re,Zi(e)).multiplyScalar(.5),Kt=re.clone(),ta=Zi(2);Ki(2);const ea=O?ft.lights.map(e=>({...e,pos:[...e.pos]})):ft.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const u=Yi[a%4];return{...e,pos:[e.pos[0]+u[0],e.pos[1],e.pos[2]+u[1]],radius:e.radius*1.15}}),gt=new Yr(Kt,ta,qa),ia=Array.from({length:8},()=>new Ha(0,0,0,1)),sa=Array.from({length:8},()=>new Ha(0,0,0,0)),di={uAmbient:{value:O?.22:.2},uFillDir:{value:_o},uFillColor:{value:new E(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:qa},uKeyColor:{value:new E(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:O?.85:1.1},uKeyViewMat:{value:gt.keyViewMat},uKeyOrthoSize:{value:gt.keyOrthoSize},uKeyStaticTex:{value:gt.keyStaticRT.texture},uKeyDynTex:{value:gt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:ia},uLightColor:{value:sa},uPlBias:{value:1.15},uPlStaticAtlas:{value:gt.plStaticAtlasRT.texture},uPlDynAtlas:{value:gt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function aa(){return et>1?ea:ft.lights}function ra(e){const a=aa();for(let u=0;u<Math.min(8,a.length);u++){const g=a[u],v=.86+.1*Math.sin(e*9+u*1.7)+.06*Math.sin(e*23+u);ia[u].set(g.pos[0],g.pos[1],g.pos[2],g.radius),sa[u].set(g.color[0],g.color[1],g.color[2],g.intensity*v)}}ra(0);const Se=new ke,jt=new ke,ji=new ke,fi=new ke,Qi=new ke,Ji=e=>new ve({glslVersion:we,vertexShader:Wr,fragmentShader:tr,uniforms:{...di,uStride:{value:e}},side:Zs}),$e=Ji(1),ts=Ji(2),es=Ji(4),hi=new be,Ve=new be,Ne=new be;Ve.visible=!1,Ne.visible=!1,Se.add(hi),Se.add(Ve),Se.add(Ne);const oa=[];for(let e=0;e<ui.length;e++){const[a,u,g,v]=ui[e],d=new be,p=new be,C=new be;d.position.set(g,0,v),p.position.set(g,0,v),C.position.set(g,0,v),d.matrixAutoUpdate=!1,d.updateMatrix(),p.matrixAutoUpdate=!1,p.updateMatrix(),C.matrixAutoUpdate=!1,C.updateMatrix(),hi.add(d),Ve.add(p),Ne.add(C),oa.push({gx:a,gz:u,q1:d,q2:p,q4:C});for(const k of ht.static1x){const U=new xt(k.geometry,$e);if(U.position.set(k.origin[0],k.origin[1],k.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),d.add(U),a<2&&u<2){const H=new xt(k.geometry,gt.orthoMat1x);H.position.set(k.origin[0]+g,k.origin[1],k.origin[2]+v),H.matrixAutoUpdate=!1,H.updateMatrix(),ji.add(H)}}for(const k of ht.static2x){const U=new xt(k.geometry,ts);U.position.set(k.origin[0],k.origin[1],k.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),p.add(U)}for(const k of ht.static4x){const U=new xt(k.geometry,es);U.position.set(k.origin[0],k.origin[1],k.origin[2]),U.matrixAutoUpdate=!1,U.updateMatrix(),C.add(U)}}gt.bakeStatic(rt,ji,ea,1),ji.clear();const Ce=new E(...ft.lights[0].pos),na=ft.lights[0].radius+40,pi=[];for(const e of ft.spots_100)pi.push([e[0],e[1],e[2]]);if(!O)for(let e=0;e<900;e++){const a=ft.spots_100[e%ft.spots_100.length],u=e<100?1+e%3:e%Yi.length,[g,v]=Yi[u],d=e>=100?(e*37%19-9)*2:0,p=e>=100?(e*53%19-9)*2:0;pi.push([a[0]+g+d,a[1],a[2]+v+p])}const Ot=[];for(let e=0;e<pi.length;e++){const a=pi[e],u=e%ht.knights1x.length,g=new E(a[0],a[1],a[2]),v=g.distanceTo(Ce)<=na,d=new xt(ht.knights1x[u][0],$e);d.position.copy(g),d.matrixAutoUpdate=!1,d.updateMatrix(),jt.add(d);const p=new xt(ht.knights1x[u][0],gt.orthoMat1x);p.position.copy(g),p.matrixAutoUpdate=!1,p.updateMatrix(),fi.add(p);const C=new xt(ht.knights1x[u][0],gt.pointMat1x);C.position.copy(g),C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=v,Qi.add(C),Ot.push({main:d,key:p,pl:C,arch:u,phase:e*.137,nearFire:v,spot:a})}const Pe=[];if(ft.sculpted_chars&&ht.sculpted.length>0){const e=[];for(let a=0;a<ft.sculpted_chars.length;a++){const u=ft.sculpted_chars[a];e.push({archIdx:a,pos:u.pos,hover:u.id==="spectral_steed",label:u.label})}if(ft.extra_sculpted)for(const a of ft.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const u=ht.sculpted[a.archIdx];if(!u)continue;const g=new E(...a.pos),v=g.distanceTo(Ce)<=na+40,d=new xt(u.g1x,$e);d.position.copy(g),d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.updateMatrix(),jt.add(d);const p=new xt(u.g1x,gt.orthoMat1x);p.position.copy(g),p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),fi.add(p);const C=new xt(u.g1x,gt.pointMat1x);C.position.copy(g),C.frustumCulled=!1,C.matrixAutoUpdate=!1,C.updateMatrix(),C.visible=v,Qi.add(C),Pe.push({main:d,key:p,pl:C,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const ne=new E;for(const e of ft.hero_spots)ne.x+=e[0],ne.y+=e[1]+.55*ft.kh,ne.z+=e[2];ne.divideScalar(ft.hero_spots.length);const Fe=Kr(ne,Ce,di);jt.add(Fe.group),fi.add(Fe.shadowGroup);const is=sr();function ss(e,a,u,g,v,d,p,C,k,U,H){const j=new Ks;j.setAttribute("position",new zt(is.position,3)),j.setAttribute("aFaceId",new zt(is.faceId,1)),j.setIndex(new zt(is.index,1));const at=new Float32Array(e*4),Bt=new Float32Array(e*4);let Gt=H;const st=()=>(Gt=Gt*1664525+1013904223>>>0,Gt/4294967296);for(let it=0;it<e;it++)at[it*4]=st()*u.x,at[it*4+1]=st()*u.y,at[it*4+2]=st()*u.z,at[it*4+3]=st(),Bt[it*4]=C[0],Bt[it*4+1]=C[1],Bt[it*4+2]=C[2],Bt[it*4+3]=k+st()*(U-k);j.setAttribute("aSeed",new Oe(at,4)),j.setAttribute("aColor",new Oe(Bt,4)),j.instanceCount=e;const dt=new E(v,d,p),ot=new ve({glslVersion:we,vertexShader:Or,fragmentShader:Dr,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:u},uVelocity:{value:g},uVoxSize:{value:dt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Zs}),Wt=new xt(j,ot);return Wt.frustumCulled=!1,{mesh:Wt,mat:ot,geo:j,baseSize:dt}}const as=qi*2+80,rs=Xi*2+80,$t=ss(24e3,new E(Kt.x-20,Kt.y,Kt.z-20),new E(as,440,rs),new E(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Vt=ss(24e3,new E(Kt.x-20,Kt.y,Kt.z-20),new E(as,440,rs),new E(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Nt=ss(1e4,new E(Kt.x-40,ta.y+40,Kt.z-40),new E(as,36,rs),new E(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);jt.add($t.mesh),jt.add(Vt.mesh),jt.add(Nt.mesh);const It=new Zr,mi=new ke,nr=new ni(-1,1,1,-1,-1,1),la={value:new Zt(0,0)},ca={value:.234},ua={value:new Zt(window.innerWidth,window.innerHeight)},da=e=>new ve({glslVersion:we,vertexShader:Vr,fragmentShader:$r,uniforms:{...di,uInstOffset:{value:e},uPanPx:la,uScale:ca,uViewport:ua},depthTest:!1,depthWrite:!1,side:Oi}),fa=da(new E(0,0,0));let Te=null,Qt=null;const qe=[];if(Tt){Te=new xt(Tt.heroStatic,fa),Te.frustumCulled=!1,Te.renderOrder=0,mi.add(Te),Qt=new xt(Tt.fullStatic,fa),Qt.frustumCulled=!1,Qt.visible=!1,Qt.renderOrder=0,mi.add(Qt);for(let e=0;e<ft.spots_100.length;e++){const a=ft.spots_100[e],u=e%Tt.knights.length,g=da(new E(a[0],a[1],a[2])),v=new xt(Tt.knights[u][0],g);v.frustumCulled=!1;const d=a[0]+a[1]+a[2];v.renderOrder=10+d,mi.add(v),qe.push({mesh:v,mat:g,arch:u,phase:e*.137,spot:a,depth:d})}}let _i=0,os=0;function lr(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],u=a[_i%a.length];_i++;const g=new E(Ce.x+u[0],Ce.y-1,Ce.z+u[1]),v=11;let d=0;const p=(C,k)=>{for(const U of C){const H=U.origin[0],j=U.origin[1],at=U.origin[2],Bt=16*k;if(g.x+v<H||g.x-v>H+Bt||g.y+v<j||g.y-v>j+Bt||g.z+v<at||g.z-v>at+Bt)continue;const Gt=U.geometry.getAttribute("aPos"),st=U.geometry.getAttribute("aColor"),dt=Gt.array,ot=st.array;let Wt=!1;for(let it=0;it<Gt.count;it++){const ei=H+dt[it*3]*k,Me=j+dt[it*3+1]*k,He=at+dt[it*3+2]*k,_t=ei-g.x,We=Me-g.y,Ws=He-g.z,ii=Math.hypot(_t,We*.7,Ws);if(ii<v){const Ds=Math.round((1-ii/v)*6.5/k);dt[it*3+1]=Math.max(0,dt[it*3+1]-Ds);const Ft=Math.max(0,1-ii/(v*.55));ot[it*3]=Math.min(255,Math.round(ot[it*3]*.25+Ft*185)),ot[it*3+1]=Math.min(255,Math.round(ot[it*3+1]*.22+Ft*65)),ot[it*3+2]=Math.round(ot[it*3+2]*.2),Wt=!0}}Wt&&(Gt.needsUpdate=!0,st.needsUpdate=!0,d++)}};p(ht.static1x,1),p(ht.static2x,2),p(ht.static4x,4),os=performance.now()-e,Fe.triggerExplosion(new E(g.x,g.y+5,g.z)),It.invalidateCache(),console.log(`[crater] Carved ${d} chunks in ${os.toFixed(2)} ms`)}const ns=O?125:ft.kh*Math.sqrt(2/3)/.3,ls=O?285:520,ha=()=>O?430:520*Math.max(2,et),cr=()=>O?680:760*Math.max(2,et),ur=O?950:2100,wt=new ni(-100,100,100,-100,10,6400);let $=!O&&r&&T!=="tri2d"&&T!=="3d"&&T!=="2d"?"gpu":T==="3d"?"3d":T==="2d"&&Tt?"2d":"tri2d";const Ie=Math.atan(1/Math.SQRT2),G={camX:r?r.tier.wx*.5:256,camY:r?r.tier.wy>=256?82:48:82,camZ:r?r.tier.wz*.5:256,orthoH:r?r.tier.wx*.48:245,yaw:Math.PI*.25,pitch:Ie};let Rt=!0,Jt=0,le=!1,ye=!1,pa=Math.PI*.25,cs=0,us=Ie,xi=Math.PI*.25,Re=1,ma=.34;function ce(e,a=.34){Jt=(e%4+4)%4,xi=Math.PI*.25+Jt*(Math.PI*.5),pa=G.yaw,cs=Xa(xi,G.yaw),us=G.pitch,Math.abs(cs)<.002&&Math.abs(G.pitch-Ie)<.002?(G.yaw=xi,G.pitch=Ie,le=!1,ye=!1,Re=1,At(!1)):(le=!0,ye=!0,Re=0,ma=a,At(!0,`Snapping to ${tt[Jt]} (${Jt*90}°) locked isometric…`))}let ue=G.orthoH,gi=G.camX,bi=G.camZ,te=1.4,Xe=0,nt=!1;function _a(){if(!r)return;const e=r.tier;G.camX=e.wx*.5,G.camY=e.wy>=256?82:48,G.camZ=e.wz*.5,G.orthoH=e.wx*.48,ue=G.orthoH,gi=G.camX,bi=G.camZ,te=1.1,nt=!0}let ee=!Qs,Ye=!1,de=!O,pt=O?Ot.length:100,fe=8,Pt="auto",yt=O?0:2,Mt=O?"wide":"hero",Ze=!0;const ze=Math.atan(1/Math.SQRT2),dr=.16,fr=1.44;let mt=0,kt=0,St=ze,he=!1,ie=!1,xa=0,ds=0,fs=ze,vi=0,Ae=1,ga=.34;const wi=O?ls:ns,Ke=new E(li.x,re.y+60,li.z),yi=O?Ke:ne;let lt=wi,Et=wi;const bt=yi.clone(),Lt=yi.clone();let pe=!1,se=1,ba=.44,hs=wi,zi=wi;const va=yi.clone(),Bi=yi.clone();let qt=12,Ge=8,me="",Ue={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},Be=!1,ct=0;const Mi=new Wi(.24,.34,.56);function hr(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),u=Math.min(410,640*a),g=u*.74,v=Math.min(820,1260*a),d=v*.78;return{b1Lo:g,b1Hi:u,b2Lo:d,b2Hi:v}}function Ee(){return Pt==="1x"?1:Pt==="2x"?2:Pt==="4x"?4:ct<.5?1:ct<1.5?2:4}function wa(e,a){hi.visible=e===1,Ve.visible=e===2,Ne.visible=e===4;const u=e===4?es:e===2?ts:$e,g=e===4?gt.orthoMat4x:e===2?gt.orthoMat2x:gt.orthoMat1x,v=et>1?pt:Math.min(pt,100);for(let d=0;d<v;d++){const p=Ot[d],C=e===4?ht.knights4x[p.arch]:e===2?ht.knights2x[p.arch]:ht.knights1x[p.arch],k=Math.floor(((a/1.6+p.phase)%1+1)%1*C.length)%C.length,U=C[k];p.main.geometry=U,p.main.material=u,p.key.geometry=U,p.key.material=g,p.nearFire&&(p.pl.geometry=U);const H=e>1?Math.round(p.spot[0]/e)*e:p.spot[0],j=e>1?Math.round(p.spot[1]/e)*e:p.spot[1],at=e>1?Math.round(p.spot[2]/e)*e:p.spot[2];(p.main.position.x!==H||p.main.position.y!==j||p.main.position.z!==at)&&(p.main.position.set(H,j,at),p.main.updateMatrix(),p.key.position.set(H,j,at),p.key.updateMatrix(),p.pl.position.set(H,j,at),p.pl.updateMatrix())}for(const d of Pe){const p=ht.sculpted[d.archIdx],C=e===4?p.g4x:e===2?p.g2x:p.g1x;d.main.geometry=C,d.main.material=u,d.key.geometry=C,d.key.material=g,d.pl.visible&&(d.pl.geometry=C);const k=d.hover?Math.round(Math.sin(a*2.2)*2)*e:0,U=e>1?Math.round(d.spot[0]/e)*e:d.spot[0],H=(e>1?Math.round(d.spot[1]/e)*e:d.spot[1])+k,j=e>1?Math.round(d.spot[2]/e)*e:d.spot[2];(d.main.position.x!==U||d.main.position.y!==H||d.main.position.z!==j)&&(d.main.position.set(U,H,j),d.main.updateMatrix(),d.key.position.set(U,H,j),d.key.updateMatrix(),d.pl.position.set(U,H,j),d.pl.updateMatrix())}Fe.update(a,0,e),ya(e)}function ya(e){const a=Math.max(1,lt/160),u=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),g=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),v=Math.max(.25,Math.min(1,Math.pow(a,-.55))),d=e>=4?1:Vt.baseSize.y;$t.mat.uniforms.uVoxSize.value.set($t.baseSize.x*e,$t.baseSize.y*e,$t.baseSize.z*e),Vt.mat.uniforms.uVoxSize.value.set(Vt.baseSize.x*e,d*e,Vt.baseSize.z*e),Nt.mat.uniforms.uVoxSize.value.set(Nt.baseSize.x*e,Nt.baseSize.y*e,Nt.baseSize.z*e),$t.mat.uniforms.uAlphaScale.value=g,Vt.mat.uniforms.uAlphaScale.value=u,Nt.mat.uniforms.uAlphaScale.value=v;const p=(O?.35:1)*(e>=4?.55:e>=2?.78:1);$t.geo.instanceCount=Math.round((yt===3?16e3:8e3)*p),Vt.geo.instanceCount=Math.round((yt===3?16e3:1e4)*p),Nt.geo.instanceCount=Math.round((yt===3?8e3:3500)*p)}function vt(){const e=$==="gpu"&&r!==null;q.style.display=e?"block":"none",rt.domElement.style.display=e?"none":"block",_.style.display=e?"flex":"none",N.style.display=e?"flex":"none",e&&r&&(r.resize(window.innerWidth,window.innerHeight),r.reconfigureContext());const a=Ee();hi.visible=a===1,Ve.visible=a===2,Ne.visible=a===4;for(const v of oa){const d=v.gx<et&&v.gz<et;v.q1.visible=d,v.q2.visible=d,v.q4.visible=d}di.uLightCount.value=fe,Fe.setVisible(de),It.quadMat.uniforms.uGridLine.value=Ye?.55:0;const u=et>1?pt:Math.min(pt,Math.min(100,Ot.length));for(let v=0;v<Ot.length;v++){const d=v<u,p=Ot[v];p.main.visible=d,p.key.visible=d,p.pl.visible=d&&p.nearFire;const C=a>1?Math.round(p.spot[0]/a)*a:p.spot[0],k=a>1?Math.round(p.spot[1]/a)*a:p.spot[1],U=a>1?Math.round(p.spot[2]/a)*a:p.spot[2];(p.main.position.x!==C||p.main.position.y!==k||p.main.position.z!==U)&&(p.main.position.set(C,k,U),p.main.updateMatrix(),p.key.position.set(C,k,U),p.key.updateMatrix(),p.pl.position.set(C,k,U),p.pl.updateMatrix()),v<qe.length&&(qe[v].mesh.visible=v<Math.min(pt,100))}for(const v of Pe){const d=a>1?Math.round(v.spot[0]/a)*a:v.spot[0],p=a>1?Math.round(v.spot[1]/a)*a:v.spot[1],C=a>1?Math.round(v.spot[2]/a)*a:v.spot[2];!v.hover&&(v.main.position.x!==d||v.main.position.y!==p||v.main.position.z!==C)&&(v.main.position.set(d,p,C),v.main.updateMatrix(),v.key.position.set(d,p,C),v.key.updateMatrix(),v.pl.position.set(d,p,C),v.pl.updateMatrix())}$t.mesh.visible=yt===1||yt===3,Vt.mesh.visible=yt===2||yt===3,Nt.mesh.visible=yt>0;const g=O?.35:1;if($t.geo.instanceCount=Math.round((yt===3?16e3:8e3)*g),Vt.geo.instanceCount=Math.round((yt===3?16e3:1e4)*g),Nt.geo.instanceCount=Math.round((yt===3?8e3:3500)*g),Te&&Qt){const v=lt>230||Mt!=="hero";Te.visible=!v,Qt.visible=v}}function pr(){const e=window.innerWidth,a=window.innerHeight,u=e/Math.max(1,a),g=lt*.5,v=g*u;wt.left=-v,wt.right=v,wt.top=g,wt.bottom=-g,wt.updateProjectionMatrix();const d=Math.cos(St),p=Math.sin(St),C=Math.PI*.25-kt,k=new E(Math.cos(C)*d,p,Math.sin(C)*d);wt.position.copy(bt).addScaledVector(k,ur),wt.up.set(0,1,0),wt.lookAt(bt),wt.updateMatrixWorld(!0),ua.value.set(e,a);const U=bt.x-bt.z,H=-bt.x+2*bt.y-bt.z;la.value.set(-U*17.320508,-H*10);const j=a*Math.sqrt(2/3)/(lt*20);ca.value=j}function mr(e){const a=$==="2d"?1:Ee(),u=a===4?es:a===2?ts:$e,g=a===4?gt.orthoMat4x:a===2?gt.orthoMat2x:gt.orthoMat1x,v=et>1?pt:Math.min(pt,Ot.length);for(let d=0;d<v;d++){const p=Ot[d],C=a===4?ht.knights4x[p.arch]:a===2?ht.knights2x[p.arch]:ht.knights1x[p.arch],k=Math.floor(((e/1.6+p.phase)%1+1)%1*C.length)%C.length,U=C[k];if(p.main.geometry=U,p.main.material=u,p.key.geometry=U,p.key.material=g,p.nearFire&&(p.pl.geometry=U),Tt&&d<qe.length){const H=qe[d];H.mesh.geometry=Tt.knights[H.arch][k]}}for(const d of Pe){const p=ht.sculpted[d.archIdx],C=a===4?p.g4x:a===2?p.g2x:p.g1x;if(d.main.geometry=C,d.main.material=u,d.key.geometry=C,d.key.material=g,d.pl.visible&&(d.pl.geometry=C),d.hover){const k=Math.round(Math.sin(e*2.2)*2)*a,U=a>1?Math.round(d.spot[0]/a)*a:d.spot[0],H=(a>1?Math.round(d.spot[1]/a)*a:d.spot[1])+k,j=a>1?Math.round(d.spot[2]/a)*a:d.spot[2];d.main.position.y!==H&&(d.main.position.set(U,H,j),d.main.updateMatrix(),d.key.position.set(U,H,j),d.key.updateMatrix(),d.pl.position.set(U,H,j),d.pl.updateMatrix())}}}function ps(e,a,u,g=!0){const v=$==="2d"?1:Ee();u||(mr(e),ra(e),Fe.update(e,a,v),$t.mat.uniforms.uTime.value=e,Vt.mat.uniforms.uTime.value=e,Nt.mat.uniforms.uTime.value=e),ya(v),pr(),u||gt.updateDynamic(rt,fi,Qi,aa()[0],v);const d=window.innerWidth,p=window.innerHeight,C=d/Math.max(1,p);if($==="tri2d"&&!u){const k=Pt==="auto"&&ct>.005&&ct<.995,U=Pt==="auto"&&ct>1.005&&ct<1.995;if(k||U){const H=k?1:2,j=k?2:4,at=k?ct:ct-1;Ue=It.renderBlended(rt,wt,bt,lt,C,mt,Se,jt,Mi,H,j,at,Bt=>wa(Bt,e),d,p),wa(v,e)}else{const H=It.configureForCamera(wt,bt,lt,C,mt,v)+`|L${fe}|D${_i}|W${et}`;Ue=It.render(rt,Ut,Se,jt,Mi,H,ee&&g,d,p)}}else $==="2d"&&!u?(rt.setRenderTarget(null),rt.setScissorTest(!1),rt.setViewport(0,0,d,p),rt.setClearColor(Mi,1),rt.clear(!0,!0,!1),rt.render(mi,nr)):(rt.setRenderTarget(null),rt.setScissorTest(!1),rt.setViewport(0,0,d,p),rt.setClearColor(Mi,1),rt.clear(!0,!0,!1),rt.render(Se,wt),rt.render(jt,wt))}let je=!1;async function ms(){if(je)return;if(je=!0,$==="gpu"&&r){n.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{me=await r.runCeilingBench(d=>{me=d,n.textContent=`Running WebGPU Compute Ceiling Bench…
${d}`})}finally{je=!1}return}const e={renderMode:$,useTriCache:ee,showProps:de,nKnights:pt,nLights:fe,lodMode:Pt,worldGrid:et,weatherIdx:yt,viewPreset:Mt,camSize:lt,yaw:kt,pitch:St,angleIdx:mt,lodPos:ct,tgt:bt.clone()},a=O?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],g=[O?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],v=new Uint8Array(4);for(const d of a){$=d.mode,ee=d.cache,et=d.grid,de=!O,pt=d.knights,fe=d.lights,Pt=d.lod,ct=d.lod==="4x"?2:d.lod==="2x"?1:0,yt=d.weather,Mt=d.view,mt=0,kt=0,St=ze,lt=d.view==="mega"?ha():d.view==="wide"?ls:ns,bt.copy(d.view==="mega"?et>1?Ki(et):Ke:d.view==="wide"?O?Ke:li:ne),It.invalidateCache(),vt();for(let H=0;H<10;H++)ps(qt+H*.016,.016,!1),Ut.readPixels(0,0,1,1,Ut.RGBA,Ut.UNSIGNED_BYTE,v),await new Promise(j=>requestAnimationFrame(j));const p=[];for(let H=0;H<30;H++){const j=performance.now();ps(qt+H*.016,.016,!1),Ut.readPixels(0,0,1,1,Ut.RGBA,Ut.UNSIGNED_BYTE,v),p.push(performance.now()-j),await new Promise(at=>requestAnimationFrame(at))}p.sort((H,j)=>H-j);const C=p[Math.floor(p.length/2)],k=p[Math.floor(p.length*.95)],U=`${d.name.padEnd(20)} med=${C.toFixed(2)} ms  p95=${k.toFixed(2)} ms  (${(1e3/Math.max(.01,C)).toFixed(0)} fps)`;g.push(U),console.log("[web-bench]",U),me=g.join(`
`),n.textContent=`Running benchmark (${g.length-1}/${a.length})...
${me}`}$=e.renderMode,ee=e.useTriCache,et=e.worldGrid,de=e.showProps,pt=e.nKnights,fe=e.nLights,Pt=e.lodMode,ct=e.lodPos,yt=e.weatherIdx,Mt=e.viewPreset,lt=e.camSize,Et=e.camSize,mt=e.angleIdx,kt=e.yaw,St=e.pitch,bt.copy(e.tgt),Lt.copy(e.tgt),It.invalidateCache(),vt(),Y(),je=!1}const ki=document.getElementById("btn-mode"),_s=document.getElementById("btn-gpu-tier-top"),xs=document.getElementById("btn-gpu-fx-top"),gs=document.getElementById("btn-gpu-tod-top"),Si=document.getElementById("btn-gpu-tactics-top"),za=document.getElementById("btn-gpu-bench-top"),bs=document.getElementById("btn-gpu-tier"),vs=document.getElementById("btn-gpu-fx"),ws=document.getElementById("btn-gpu-tod"),ys=document.getElementById("btn-gpu-weather"),zs=document.getElementById("btn-gpu-map"),Ci=document.getElementById("btn-gpu-tactics"),Bs=document.getElementById("btn-gpu-elem"),Ms=document.getElementById("btn-gpu-turn"),ks=document.getElementById("btn-gpu-clear-craters"),Pi=document.getElementById("btn-world"),Ss=document.getElementById("btn-turn"),Qe=document.getElementById("btn-cache"),Je=document.getElementById("btn-grid"),ti=document.getElementById("btn-props"),Cs=document.getElementById("btn-crater-quick"),Ps=document.getElementById("btn-view-quick"),Fi=document.getElementById("btn-drawer"),Fs=document.getElementById("btn-knights"),Ti=document.getElementById("btn-lights"),Ii=document.getElementById("btn-weather"),Ts=document.getElementById("btn-bench"),_r=document.getElementById("btn-rot-l"),xr=document.getElementById("btn-rot-r"),gr=document.getElementById("btn-zoom-in"),br=document.getElementById("btn-zoom-out");function Is(e){i.classList.toggle("collapsed",!e),Fi.textContent=e?"Controls ▴":"Controls ▾",Fi.classList.toggle("active",e)}function At(e,a){m.classList.toggle("visible",e),x.classList.toggle("visible",e),W.classList.toggle("visible",e),a&&(x.textContent=a)}function Rs(){const e=$==="gpu"?G.yaw-Math.PI*.25:kt,a=$==="gpu"?G.pitch:St,u=e*180/Math.PI;b.style.transform=`rotate(${-u.toFixed(1)}deg)`;const g=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let d=0;d<4;d++)Q[d].classList.toggle("nearest",d===g);const v=Math.round(a*180/Math.PI);W.textContent=`${v}°`}const As=[];for(const e of Oa){const a=document.createElement("button");a.className="hero-card",a.innerHTML=`<div class="hero-top"><span>${e.name}</span><span class="hero-key">[${e.idx+1}]</span></div><div class="hero-sub"><span>${e.role}</span><span>${e.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-cast-fill"></div>`,a.title=`${e.name} (${e.role}) — ${e.desc} (${e.castS} action wind-up)`,a.onclick=()=>{if(r&&r.selectHero(e.idx)){const u=r.getActiveHeroWorldPos();u&&(G.camX=u[0],G.camZ=u[1]),nt=!0,Ct(),Y()}},N.appendChild(a),As.push(a)}let Ba=0;function Ct(e=!1){if(!r||$!=="gpu")return;const a=performance.now();if(!e&&a-Ba<50)return;Ba=a;const u=r.getBloodHud();if(!u)return;const g=u.timeLeftMs/1e3,v=Math.max(.1,u.timeMaxMs/1e3);X.textContent=`R${u.round} · ${u.aliveHeroes}v${u.aliveEnemies}`,R.textContent=`${g.toFixed(1)}s / ${v.toFixed(0)}s`,y.style.width=`${Math.max(0,Math.min(100,g/v*100)).toFixed(1)}%`;const d=jr[u.activeMoveState]??"IDLE";if(z.textContent=`${d} · Y${u.activeAltY}`,z.className=u.activeMoveState===5?"fly":u.activeMoveState===2||u.activeMoveState===7?"sprint":u.activeMoveState===4?"climb":u.activeMoveState===6?"crawl":"",A.textContent=`${Math.max(0,Math.min(100,u.activeStamina))}%`,w.style.width=`${Math.max(0,Math.min(100,u.activeStamina))}%`,u.activeCastRemMs>0&&u.activeCastTotalMs>0){const k=u.activeCastRemMs/1e3,U=Math.max(0,Math.min(100,(1-u.activeCastRemMs/u.activeCastTotalMs)*100)),H=u.activeRole===2?"CHANNELING SPELL":u.activeRole===1?"DRAWING BOW":"WINDING UP";f.textContent=`⚡ ${H} (${k.toFixed(1)}s)`,f.className="casting",F.style.display="flex",Z.textContent=H,B.textContent=`${k.toFixed(1)}s`,D.style.width=`${U.toFixed(1)}%`}else if(u.timeFlowing)f.textContent="▶ TIME FLOWING",f.className="flowing",F.style.display="none";else{const k=u.activeEnemyCasts>0||u.activeProjectiles>0?` · ${u.activeEnemyCasts} Casts / ${u.activeProjectiles} Bolts`:"";f.textContent=`⏸ TIME FROZEN${k}`,f.className="",F.style.display="none"}for(let k=0;k<3;k++)I[k].classList.toggle("spent",k>=u.sandCharges);L.disabled=u.sandCharges<=0||u.checkpointCount<=0,L.textContent=`⏳ Rewind (${u.sandCharges}/${u.sandMax}) [U]`;const C=r.getBloodUnits();for(let k=0;k<As.length;k++){const U=As[k],H=C[k];if(!H)continue;U.classList.toggle("active",k===u.selectedIdx),U.classList.toggle("dead",!H.alive);const j=H.maxHp>0?Math.max(0,Math.min(100,(H.chp+H.mhp)/H.maxHp*100)):0,at=U.querySelector(".hero-hp-fill");at&&(at.style.width=`${j.toFixed(0)}%`);const Bt=U.querySelector(".hero-cast-fill");if(Bt){const Gt=H.castTotal>.01&&H.castRem>0?(1-H.castRem/H.castTotal)*100:0;Bt.style.width=`${Gt.toFixed(0)}%`}}}L.onclick=()=>{if(r&&r.rewindSand()){const e=r.getActiveHeroWorldPos();e&&(G.camX=e[0],G.camZ=e[1]),nt=!0,Ct(!0),Y()}};function Y(){const e=$==="gpu"&&r!==null;c.textContent=O?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":$==="tri2d"?"TRI-2D":$==="3d"?"3D":"2D-INST";if(h.textContent=a,h.classList.toggle("gpu-accent",e),ki.textContent=`Mode: ${a}`,ki.classList.toggle("active",$==="tri2d"||e),ki.classList.toggle("gpu-accent",e),_s.style.display=e?"inline-block":"none",xs.style.display=e?"inline-block":"none",gs.style.display=e?"inline-block":"none",Si.style.display=e?"inline-block":"none",za.style.display=e?"inline-block":"none",bs.style.display=e?"inline-block":"none",vs.style.display=e?"inline-block":"none",ws.style.display=e?"inline-block":"none",ys.style.display=e?"inline-block":"none",zs.style.display=e?"inline-block":"none",Ci.style.display=e?"inline-block":"none",Bs.style.display=e?"inline-block":"none",Ms.style.display=e?"inline-block":"none",ks.style.display=e?"inline-block":"none",e&&r){const d=r.tier,p=r.lastStats.solidVoxels>0?`${(r.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(d.wx*d.wy*d.wz*.2/1e6)}M`;_s.textContent=`${d.wx}×${d.wy}×${d.wz} (${p} Vox)`,bs.textContent=`Volume: ${d.label}`,xs.textContent=`FX: ${r.fxPreset.label.split(" ")[0]}`,vs.textContent=`FX: ${r.fxPreset.label}`,gs.textContent=`Time: ${r.todLabel}`,ws.textContent=`Time: ${r.todLabel}`,ys.textContent=`Weather: ${r.weatherLabel}`,zs.textContent=`Map: ${r.mapLabel}`,Si.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Si.classList.toggle("active",r.isTacticalOn),Ci.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Ci.classList.toggle("active",r.isTacticalOn),Bs.textContent=`Element: ${r.elementPreset.label}`;const C=r.getBloodHud();Ms.textContent=C?`Next Round (R${C.round})`:"Next Round",ks.textContent=`Reset Battle (${r.lastStats.craterCount})`,Cs.textContent="Dash Strike! [X]",Ts.textContent="Run GPU Ceiling Bench"}else Cs.textContent="Crater!",Ts.textContent="Run A/B Bench";const u=(2.704*et*et).toFixed(1);Pi.style.display=O||e?"none":"inline-block",Pi.textContent=`World: ${et}x${et} (${u}M)`,Pi.classList.toggle("active",et>1),Ss.style.display=e?"none":"inline-block",Ss.textContent=`Turn 90° (${tt[mt]} ${mt*90}°)`,Qe.style.display=e?"none":"inline-block",Qe.textContent=`Cache: ${ee?"ON":"OFF"}`,Qe.classList.toggle("active",ee),Je.style.display=e?"none":"inline-block",Je.textContent=`Grid: ${Ye?"ON":"OFF"}`,Je.classList.toggle("active",Ye),ti.style.display=e?"none":"inline-block",ti.textContent=`Props: ${de?"ON":"OFF"}`,ti.classList.toggle("active",de);const g=O?Ot.length+Pe.length:et>1?pt:Math.min(pt,100);Fs.textContent=O?`Chars: ${g}`:`Knights: ${g}`,Fs.style.display=O||e?"none":"inline-block",Ti.style.display=e?"none":"inline-block",Ti.textContent=`Lights: ${fe}`,Ii.style.display=e?"none":"inline-block",Ii.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][yt]}`;const v=e?Mt==="mega"?"Full Vista":Mt==="wide"?"Citadel":"Close-Up":O?Mt==="mega"?"Overview":Mt==="wide"?"Arena":"Close-Up":Mt==="mega"?"Mega":Mt==="wide"?"Wide":"Hero";Ps.textContent=`View: ${v}`,Ps.classList.toggle("active",Mt!==(O?"wide":"hero"))}function Ri(e,a=.46){if(Mt=e,$==="gpu"&&r){const u=r.tier;G.camX=u.wx*.5,G.camZ=u.wz*.5,ue=e==="hero"?u.wx*.24:e==="wide"?u.wx*.48:u.wx*.92,Y();return}hs=lt,zi=e==="mega"?ha():e==="wide"?ls:ns,Et=zi,va.copy(bt),Bi.copy(e==="mega"?et>1?Ki(et):Ke:e==="wide"?O?Ke:li:ne),Lt.copy(Bi),se=0,ba=a,pe=!0,Y()}function Ma(){const e=["hero","wide","mega"],a=e[(e.indexOf(Mt)+1)%e.length];Ri(a,.48)}function _e(e,a=.36){mt=(e%4+4)%4,vi=mt*(Math.PI*.5),xa=kt,ds=Xa(vi,kt),fs=St,Math.abs(ds)<.002&&Math.abs(St-ze)<.002?(kt=vi,St=ze,he=!1,ie=!1,Ae=1,At(!1),It.invalidateCache()):(he=!0,ie=!0,Ae=0,ga=a,At(!0,`Aligning to ${tt[mt]} (${mt*90}°) isometric…`)),Y()}function Gs(){const e=[];if(r&&e.push("gpu"),e.push("tri2d","3d"),Tt&&e.push("2d"),$=e[(e.indexOf($)+1)%e.length],$==="tri2d"){const a=(Math.round(kt/(Math.PI*.5))%4+4)%4;_e(a,.34)}else he=!1,ie=!1,At(!1);vt(),Y()}function Le(e){if($==="gpu"&&r){const a=r.tier.wx*1.15;ue=Math.max(48,Math.min(a,ue*e)),Mt=ue>r.tier.wx*.68?"mega":ue>r.tier.wx*.34?"wide":"hero",Y();return}pe=!1,Et=Math.max(60,Math.min(cr(),Et*e)),Mt=O?Et>340?"mega":Et>180?"wide":"hero":Et>740?"mega":Et>320?"wide":"hero",Y()}function ka(e){const a=et>1?Zi(et):oe;e.x=Math.max(re.x-60,Math.min(a.x+60,e.x)),e.z=Math.max(re.z-60,Math.min(a.z+60,e.z))}function Us(){r&&(r.cycleTier(),_a(),Y())}function Es(){r&&(r.cycleFxPreset(),te=0,Y())}function vr(e,a,u=22){r&&(r.addCrater(e,a,u*(r.tier.wx/512),qt),gi=e,bi=a,te=0,nt=!0,Y())}function Sa(){r&&(r.clearCraters(),nt=!0,Y())}function Ls(){if($==="gpu"&&r){const e=r.getActiveHeroWorldPos(),a=Ia||(e?e[0]:G.camX),u=Ra||(e?e[1]-32:G.camZ-32);r.startHeroAction(a,u,!0,-1),nt=!0,Ct(!0);return}lr()}c.onclick=()=>{const e=O?"mega":"courtyard";window.location.search=`?scene=${e}`},h.onclick=Gs,ki.onclick=Gs,_s.onclick=Us,bs.onclick=Us,xs.onclick=Es,vs.onclick=Es;const Hs=()=>{r&&(r.cycleTod(),Y())},wr=()=>{r&&(r.cycleWeather(),nt=!0,Y())},Ca=()=>{r&&(r.cycleMap(),nt=!0,Y())},Pa=()=>{r&&(r.toggleTactics(),Y())},Fa=()=>{r&&(r.cycleElement(),Y())},Ta=()=>{r&&(r.nextTurn(qt),nt=!0,Ct(!0),Y())};gs.onclick=Hs,ws.onclick=Hs,ys.onclick=wr,zs.onclick=Ca,Si.onclick=Pa,Ci.onclick=Pa,Bs.onclick=Fa,Ms.onclick=Ta,ks.onclick=Sa,za.onclick=()=>{Is(!0),ms()},Pi.onclick=()=>{et=et%ci+1,It.invalidateCache(),vt(),Y()},Fi.onclick=()=>Is(i.classList.contains("collapsed")),Ss.onclick=()=>_e(mt+1,.36),_r.onclick=()=>{$==="gpu"?Rt?ce(Jt-1,.34):G.yaw-=Math.PI*.25:_e(mt-1,.36)},xr.onclick=()=>{$==="gpu"?Rt?ce(Jt+1,.34):G.yaw+=Math.PI*.25:_e(mt+1,.36)},K.onclick=()=>{$==="gpu"?Rt?ce(Jt+1,.34):G.yaw+=Math.PI*.25:_e(mt+1,.36)},gr.onclick=()=>Le(.76),br.onclick=()=>Le(1.3),Qe.onclick=()=>{ee=!ee,It.invalidateCache(),Y()},Je.onclick=()=>{Ye=!Ye,vt(),Y()},ti.onclick=()=>{de=!de,vt(),Y()},Cs.onclick=Ls,Ps.onclick=Ma,Fs.onclick=()=>{const e=[3,100,200,500,1e3];pt=e[(e.indexOf(pt)+1)%e.length],pt>200&&et<3&&(et=4),vt(),Y()},Ti.onclick=()=>{const e=[1,4,8];fe=e[(e.indexOf(fe)+1)%e.length],vt(),Y()},Ii.onclick=()=>{yt=(yt+1)%4,vt(),Y()},Ts.onclick=()=>{Is(!0),ms()};const ut=new Set;window.addEventListener("blur",()=>ut.clear()),window.addEventListener("keyup",e=>ut.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const a=e.key.toLowerCase();if(ut.add(a),!e.repeat)if(a==="m")Gs();else if(a==="h")Fi.click();else if(a==="t"&&$==="gpu")Us();else if(a==="q")$==="gpu"?Rt?ce(Jt-1,.34):G.yaw-=Math.PI*.25:_e(mt-1,.36);else if(a==="e")$==="gpu"?Rt?ce(Jt+1,.34):G.yaw+=Math.PI*.25:_e(mt+1,.36);else if(a==="i"&&$==="gpu"&&r){if(Rt=!Rt,Rt){const u=(Math.round((G.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ce(u,.34)}else le=!1,ye=!1,At(!1);Y()}else if(a==="c")$==="gpu"&&r?r.queueMoveEdge($a):Qe.click();else if(a==="control"&&$==="gpu"&&r)r.queueMoveEdge($a);else if(a==="b")$==="gpu"&&r?Ca():Je.click();else if(a==="n"&&$==="gpu"&&r)Hs();else if(a==="k"&&$==="gpu"&&r)Fa();else if(a==="enter"&&$==="gpu"&&r)Ta(),Ct(!0);else if((a==="u"||a==="r")&&$==="gpu"&&r){if(r.rewindSand()){const u=r.getActiveHeroWorldPos();u&&(G.camX=u[0],G.camZ=u[1]),nt=!0,Ct(!0),Y()}}else if(a==="tab"&&$==="gpu"&&r){e.preventDefault(),r.cycleHero(e.shiftKey?-1:1);const u=r.getActiveHeroWorldPos();u&&(G.camX=u[0],G.camZ=u[1]),nt=!0,Ct(!0),Y()}else if(a==="p")ti.click();else if(a==="x")Ls();else if($==="gpu"&&r&&a>="1"&&a<="6"){const u=parseInt(a,10)-1;if(r.selectHero(u)){const g=r.getActiveHeroWorldPos();g&&(G.camX=g[0],G.camZ=g[1]),nt=!0,Ct(!0),Y()}}else a==="1"?(pt=3,vt(),Y()):a==="2"?(pt=100,vt(),Y()):a==="3"?(pt=500,vt(),Y()):a==="4"?(pt=1e3,et<3&&(et=4),vt(),Y()):a==="l"?Ti.click():a==="v"?$==="gpu"&&r?(r.queueMoveEdge(io),nt=!0,Ct(!0)):Ii.click():a===" "?(e.preventDefault(),$==="gpu"&&r?(r.queueMoveEdge(to),nt=!0,Ct(!0)):Ze=!Ze):a==="r"?Ri("hero",.44):a==="f"?$==="gpu"?Es():Ri("wide",.44):a==="g"?$==="gpu"&&r?(r.toggleTriGridLines(),Y()):Ri("mega",.48):a==="+"||a==="="?Le(.8):(a==="-"||a==="_")&&Le(1.25)});const Ht=new Map;let Ai=0,Gi=!1,Ia=256,Ra=256;const Aa=e=>{e.addEventListener("contextmenu",u=>u.preventDefault()),e.addEventListener("dblclick",()=>{$==="gpu"?Ls():Ma()}),e.addEventListener("pointerdown",u=>{Ht.set(u.pointerId,{x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,btn:u.button}),e.setPointerCapture(u.pointerId),e.classList.add("dragging"),Ht.size>=2&&(Gi=!0),ie&&(ie=!1,At(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),ye&&(ye=!1,At(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{$==="gpu"&&r&&r.setCursor(0,0,!1)}),e.addEventListener("pointermove",u=>{if($==="gpu"&&r&&e===q){const p=u.clientX/Math.max(1,window.innerWidth)*2-1,C=1-u.clientY/Math.max(1,window.innerHeight)*2,[k,U]=r.screenToGround(G,p,C,34);Ia=k,Ra=U,r.setCursor(k,U,!0)}const g=Ht.get(u.pointerId);if(!g)return;const v=u.clientX-g.x,d=u.clientY-g.y;if(g.x=u.clientX,g.y=u.clientY,Ht.size===1&&!Gi){const p=Math.hypot(u.clientX-g.startX,u.clientY-g.startY),C=g.btn===2||u.shiftKey||$==="2d";if($==="gpu"&&r){if(C){const k=-Math.sin(G.yaw),U=Math.cos(G.yaw),H=Math.cos(G.yaw),j=Math.sin(G.yaw),at=G.orthoH*.0014;G.camX=Math.max(0,Math.min(r.tier.wx,G.camX-v*k*at+d*H*at)),G.camZ=Math.max(0,Math.min(r.tier.wz,G.camZ-v*U*at+d*j*at))}else Rt&&p>4&&!le&&(le=!0,At(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),G.yaw=(G.yaw+v*.0065+Math.PI*2)%(Math.PI*2),G.pitch=Math.max(.18,Math.min(1.42,G.pitch+d*.0055));return}if(C){pe=!1;const k=new E(wt.matrixWorld.elements[0],0,wt.matrixWorld.elements[2]).normalize(),U=new E(-k.z,0,k.x),H=lt*.0014;Lt.addScaledVector(k,-v*H),Lt.addScaledVector(U,d*H),ka(Lt)}else $==="tri2d"&&p>4&&!he&&(he=!0,At(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),kt=(kt-v*.0065+Math.PI*2)%(Math.PI*2),St=Math.max(dr,Math.min(fr,St+d*.0055))}else if(Ht.size===2){pe=!1;const p=Array.from(Ht.values()),C=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);Ai>0&&Le(Ai/Math.max(10,C)),Ai=C}});const a=u=>{var v;const g=Ht.get(u.pointerId);if(u.type==="pointerup"&&g&&$==="gpu"&&r&&e===q&&g.btn===0&&!Gi&&Ht.size===1&&Math.hypot(u.clientX-g.startX,u.clientY-g.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[C,k]=r.screenToGround(G,d,p,34);if(u.shiftKey)vr(C,k,22);else{const U=((v=r.getBloodHud())==null?void 0:v.activeRole)===2?r.elementPreset.code:-1;r.startHeroAction(C,k,!1,U),nt=!0,Ct(!0)}}else if(u.type==="pointerup"&&g&&$==="gpu"&&r&&e===q&&g.btn===2&&Math.hypot(u.clientX-g.startX,u.clientY-g.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[C,k]=r.screenToGround(G,d,p,34);r.startHeroAction(C,k,!0,-1),nt=!0,Ct(!0)}if(Ht.delete(u.pointerId),Ht.size<2&&(Ai=0),Ht.size===0){if(e.classList.remove("dragging"),Gi=!1,he&&$==="tri2d"){const d=(Math.round(kt/(Math.PI*.5))%4+4)%4;_e(d,.36)}if(le&&Rt&&$==="gpu"){const d=(Math.round((G.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ce(d,.34)}}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",u=>{u.preventDefault();const g=Math.exp(Math.max(-120,Math.min(120,u.deltaY))*.0012);Le(g)},{passive:!1})};Aa(rt.domElement),Aa(q),window.addEventListener("resize",()=>{rt.setSize(window.innerWidth,window.innerHeight),It.invalidateCache(),r&&r.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>$,hasWebGpu:()=>r!==null,getGpuStats:()=>(r==null?void 0:r.lastStats)??null,getGpuTiers:()=>(r==null?void 0:r.availableTiers)??[],setMode:e=>e==="gpu"&&!r?!1:($=e,vt(),Y(),!0),setTier:e=>{if(!r)return!1;const a=r.setTierById(e);return a&&(_a(),Y()),a},setFx:e=>{r&&(r.setFxPreset(e),te=1.2,nt=!0,Y())},addCrater:(e,a,u)=>{if(!r)return;const g=e??G.camX,v=a??G.camZ;r.addCrater(g,v,u??22*(r.tier.wx/512),qt),gi=g,bi=v,te=0,nt=!0,Y()},clearCraters:()=>{Sa()},setTod:e=>{r&&(r.setTod(e),Y())},setWeather:e=>{r&&(r.setWeather(e),nt=!0,Y())},setMap:e=>{r&&(r.setMap(e),nt=!0,Y())},setTactics:e=>{r&&(r.setTactics(e),Y())},setElement:e=>{r&&(r.setElementCode(e),Y())},nextTurn:()=>{if(!r)return 0;const e=r.nextTurn(qt);return nt=!0,Y(),e},undo:()=>{if(!r)return!1;const e=r.undo();return e&&(nt=!0,Y()),e},hasBloodWasm:()=>(r==null?void 0:r.hasBloodWasm)??!1,getBloodHud:()=>(r==null?void 0:r.getBloodHud())??null,getBloodUnits:()=>(r==null?void 0:r.getBloodUnits())??[],selectHero:e=>r?r.selectHero(e):!1,setMoveInput:(e,a,u=0,g=0)=>{r&&r.setMoveInput(e,a,u,g)},queueMoveEdge:e=>{r&&r.queueMoveEdge(e)},startAction:(e,a,u=!1,g=-1)=>r?r.startHeroAction(e,a,u,g):!1,rewindSand:()=>r?r.rewindSand():!1,moveUnit:(e,a)=>r?r.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{et=Math.max(1,Math.min(ci,e)),vt(),Y()},setTriGrid:e=>{r&&r.setTriGridEnabled(e)},setTriGridLines:e=>{r&&r.setTriGridLines(e)},setIsoSnap:e=>{if(Rt=e,e){const a=(Math.round((G.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;ce(a,.01)}},setGpuOrthoH:e=>{G.orthoH=e,ue=e},getTriInfo:()=>(r==null?void 0:r.triRenderInfo)??null,runBench:()=>ms()},r&&(r.onFatalError=e=>{Ni=e,$==="gpu"&&($="tri2d",vt(),Y())}),vt(),Y(),Ct(!0),Rs(),V.style.display="none",t.style.display="flex",s.style.display="flex";let Ga=performance.now();function Ua(e){var Gt;if(requestAnimationFrame(Ua),je)return;const a=Math.min(.1,(e-Ga)/1e3);if(Ga=e,Ge=Ge*.9+a*1e3*.1,$==="gpu"&&r){const st=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),dt=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0),ot=r.tier,Wt=(ut.has("shift")?Qr:0)|(ut.has(" ")?Jr:0)|(ut.has("c")||ut.has("control")?eo:0);if(st!==0||dt!==0){const Xt=-Math.sin(G.yaw),Ui=Math.cos(G.yaw),Br=Math.cos(G.yaw),Mr=Math.sin(G.yaw);r.setMoveInput(st*Xt-dt*Br,st*Ui-dt*Mr,Wt,0)}else r.setMoveInput(0,0,Wt,0);if(G.orthoH+=(ue-G.orthoH)*(1-Math.exp(-14*a)),ye){Re=Math.min(1,Re+a/Math.max(.05,ma));const Xt=1-Math.pow(1-Re,3);G.yaw=(pa+cs*Xt+Math.PI*2)%(Math.PI*2),G.pitch=us+(Ie-us)*Xt,Re>=1&&(G.yaw=xi,G.pitch=Ie,ye=!1,le=!1,At(!1))}if(Ze){qt+=a,te+=a;const Xt=4.2*(ot.wx/512);te>Xt&&(te=0)}const it=15+te*78,ei=Xe===0||nt||Ze&&(r.fxPreset.mode>0||r.weatherLabel!=="OFF");nt=!1;const Me=Xe===0||Xe%30===0;if(r.renderFrame(G,qt,a,gi,bi,it,1,ei,Me),r.isTimeFlowing){const Xt=r.getActiveHeroWorldPos();if(Xt){const Ui=1-Math.exp(-6.5*a);G.camX+=(Xt[0]-G.camX)*Ui,G.camZ+=(Xt[1]-G.camZ)*Ui}}Xe++,Rs(),Ct();const He=Math.round(1e3/Math.max(.1,Ge));l.textContent=`${He} FPS`;const _t=r.lastStats,We=r.getResolution(),Ws=_t.solidVoxels>0?`${(_t.solidVoxels/1e6).toFixed(2)}M`:`${(_t.totalCells*.2/1e6).toFixed(1)}M`,ii=_t.stampedVoxels>0?`${(_t.stampedVoxels/1e6).toFixed(2)}M`:"—",Ds=_t.fxVoxels>0?`${(_t.fxVoxels/1e3).toFixed(0)}k`:"—";Xe%30===1&&Y();const Ft=r.getBloodHud(),yr=Ft?`🩸 ACTION-TIME BLOOD WASM: R${Ft.round}  |  ${Ft.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(Ft.timeLeftMs/1e3).toFixed(1)}s/${(Ft.timeMaxMs/1e3).toFixed(0)}s)  |  ⏳ Sands: ${Ft.sandCharges}/${Ft.sandMax}  |  Party: ${Ft.aliveHeroes}v${Ft.aliveEnemies}  |  Active: ${((Gt=Oa[Ft.selectedIdx])==null?void 0:Gt.name)??"Hero"}
`:"",Os=r.triRenderInfo,zr=Os.active?`TRI-GRID 1x (${Math.round(Os.cols*Os.rows/1e3)}k tris vs ${Math.round(We.w*We.h/1e3)}k px)`:le?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";n.textContent=`⚡ WEBGPU 6-PASS HDR + ${zr}  |  ${He} FPS (${Ge.toFixed(1)} ms)  |  ${We.w}×${We.h}
`+yr+`Volume: ${ot.wx}×${ot.wy}×${ot.wz} (${(_t.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Ws} vox  |  Knights+Str: ${ii} vox  |  FX: ${Ds}
VRAM: ${_t.vramMiB} MiB (${_t.activeBricks.toLocaleString()}/${_t.totalBricks.toLocaleString()} bricks)  |  Map: ${r.mapLabel}  |  Time: ${r.todLabel}  |  Iso-Snap: ${Rt?"LOCKED":"FREE"}
WASD: Move (Stop=Freeze)  |  Shift: Sprint  |  Space: Jump (2x=Fly)  |  C/Ctrl: Crawl / Sprint+C: Slide  |  V: Fly  |  Climb: Push Wall
Click: Attack/Cast (0.6-2.6s)  |  Right-Click/[X]: Dash Strike  |  [1-6/Tab] Switch Hero  |  [R/U] Rewind Sand  |  [K] Elem`+(me?`
${me}`:"");return}const u=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),g=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0);if(u!==0||g!==0){pe=!1;const st=new E(wt.matrixWorld.elements[0],0,wt.matrixWorld.elements[2]).normalize(),dt=new E(-st.z,0,st.x),ot=lt*.85*a;Lt.addScaledVector(st,u*ot),Lt.addScaledVector(dt,g*ot),ka(Lt)}const v=Ee();if(pe){se=Math.min(1,se+a/Math.max(.05,ba));const st=se<.5?4*se*se*se:1-Math.pow(-2*se+2,3)/2;lt=hs+(zi-hs)*st,bt.lerpVectors(va,Bi,st),se>=1&&(lt=zi,bt.copy(Bi),pe=!1),Be=pe}else{const st=1-Math.exp(-15*a),dt=Math.abs(Et-lt),ot=bt.distanceTo(Lt);dt>.12||ot>.06?(lt+=(Et-lt)*st,bt.lerp(Lt,st),Be=!0):(lt=Et,bt.copy(Lt),Be=!1)}if(Pt==="1x")ct=0;else if(Pt==="2x")ct=1;else if(Pt==="4x")ct=2;else{const{b1Lo:st,b1Hi:dt,b2Lo:ot,b2Hi:Wt}=hr();let it=0;if(lt<=st)it=0;else if(lt<dt){const _t=(lt-st)/Math.max(1,dt-st);it=_t*_t*(3-2*_t)}else if(lt<=ot)it=1;else if(lt<Wt){const _t=(lt-ot)/Math.max(1,Wt-ot);it=1+_t*_t*(3-2*_t)}else it=2;const ei=it<.5?0:it<1.5?1:2,Me=Be?it:ei,He=Be?18:10;ct+=(Me-ct)*(1-Math.exp(-He*a)),Math.abs(ct-Me)<.008&&(ct=Me)}if(Ee()!==v&&vt(),ie){Ae=Math.min(1,Ae+a/Math.max(.05,ga));const st=1-Math.pow(1-Ae,3);kt=(xa+ds*st+Math.PI*2)%(Math.PI*2),St=fs+(ze-fs)*st,Ae>=1&&(kt=vi,St=ze,ie=!1,he=!1,At(!1),It.invalidateCache())}const d=$==="tri2d"&&(he||ie);Ze&&!d&&(qt+=a),ps(qt,d?0:a,d,!Be),Rs();const p=rt.info.render,C=Math.round(1e3/Math.max(.1,Ge));l.textContent=`${C} FPS`;const k=Ee();let U="";if($==="tri2d")if(d){const st=Math.round(St*180/Math.PI),dt=(Math.round(kt/(Math.PI*.5))%4+4)%4;U=ie?`3D SNAP-BACK -> ${tt[mt]} (${mt*90}°, pitch ${st}°)`:`3D INSPECT (FROZEN) — nearest ${tt[dt]}, pitch ${st}°, ${k}x`}else{const st=Pt==="auto"&&ct>.005&&ct<.995,dt=Pt==="auto"&&ct>1.005&&ct<1.995,ot=st?`1x->2x BLEND ${Math.round(ct*100)}%`:dt?`2x->4x BLEND ${Math.round((ct-1)*100)}%`:ee?Be?"GLIDING (LIVE)":Ue.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Ue.staticBakeMs.toFixed(1)} ms`:"LIVE";U=`TRI-2D (${tt[mt]} ${mt*90}°, ${k}x, TriBuf ${Ue.texW}x${Ue.texH}, ${ot})`}else $==="3d"?U=`3D Greedy (${k}x)`:Tt&&Qt&&(U=`2D Hex Instanced (${Qt.visible?Tt.fullCount.toLocaleString():Tt.heroCount.toLocaleString()} static inst)`);const H=O?`${(ft.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*et*et).toFixed(1)}M vox (${et}x${et})`,j=O?`${Ot.length} anim + ${Pe.length} sculpted`:`${et>1?pt:Math.min(pt,100)}`,at=_i>0?`  |  Crater: ${os.toFixed(1)} ms`:"",Bt=!O&&Ni?`
WebGPU fallback: ${Ni}`:"";n.textContent=`THREE.JS WEBGL2  |  ${C} FPS (${Ge.toFixed(1)} ms)  |  ${U}
World: ${H}  |  Chars: ${j}  |  GPU: ${or}
Draw calls: ${p.calls}  |  Tris: ${(p.triangles/1e6).toFixed(2)}M  |  Load: ${rr.toFixed(0)} ms${at}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+Bt+(me?`
${me}`:"")}requestAnimationFrame(Ua)}xo().catch(V=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${V}`),console.error(V)});
