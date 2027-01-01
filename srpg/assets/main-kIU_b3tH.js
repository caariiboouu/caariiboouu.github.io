var Sr=Object.defineProperty;var Cr=($,t,i)=>t in $?Sr($,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):$[t]=i;var o=($,t,i)=>Cr($,typeof t!="symbol"?t+"":t,i);import{B as Xs,a as kt,b as Za,V as U,S as Zs,I as Qs,c as Ve,C as Oi,O as ci,P as Pr,d as Me,D as Vi,e as ja,f as Fr,G as ke,g as Tr,h as Ir,W as Ka,U as Qa,R as Ja,N as Ni,i as tr,j as Be,M as gt,E as Ha,k as Rr,l as Fe,m as Qt,T as Ar,n as Gr,o as Er,p as Wa,F as js,q as er,r as Ur,s as Lr,t as Hr,L as Wr,u as Da,v as Dr,w as Or,x as $r,y as Vr,z as Nr}from"./shaders-O_fiRQwh.js";class ir{constructor(t){o(this,"dv");o(this,"u8");o(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function $i($,t){const i=$.u32(),s=[];let l=0;for(let n=0;n<i;n++){const c=$.i32(),h=$.i32(),x=$.i32(),_=$.u32();l+=_;const m=$.bytes(_*16),f=_*4,z=new Uint8Array(f*3),I=new Uint8Array(f),w=new Uint8Array(f*3),T=f>65535?new Uint32Array(_*6):new Uint16Array(_*6);let y=255,P=255,X=255,M=0,O=0,F=0;for(let H=0;H<_;H++){const j=H*16,b=H*4,W=b*3,J=m[j+12],st=m[j+13],V=m[j+14],S=m[j+15];for(let R=0;R<4;R++){const C=m[j+R*3],et=m[j+R*3+1],bt=m[j+R*3+2];z[W+R*3]=C,z[W+R*3+1]=et,z[W+R*3+2]=bt,C<y&&(y=C),et<P&&(P=et),bt<X&&(X=bt),C>M&&(M=C),et>O&&(O=et),bt>F&&(F=bt),I[b+R]=J,w[W+R*3]=st,w[W+R*3+1]=V,w[W+R*3+2]=S}const B=H*6;T[B]=b,T[B+1]=b+2,T[B+2]=b+1,T[B+3]=b,T[B+4]=b+3,T[B+5]=b+2}const L=new Xs;L.setAttribute("aPos",new kt(z,3,!1)),L.setAttribute("aFaceId",new kt(I,1,!1)),L.setAttribute("aColor",new kt(w,3,!0)),L.setIndex(new kt(T,1)),L.boundingBox=new Za(new U(y*t,P*t,X*t),new U(M*t,O*t,F*t)),L.boundingSphere=new Zs,L.boundingBox.getBoundingSphere(L.boundingSphere),s.push({origin:[c,h,x],quads:_,geometry:L})}return{chunks:s,totalQuads:l}}function $e($,t){const{chunks:i}=$i($,t);if(i.length===0){const I=new Xs;return I.boundingSphere=new Zs(new U,1),I}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let s=0,l=0;for(const I of i)s+=I.geometry.getAttribute("aPos").count,l+=I.geometry.getIndex().count;const n=new Float32Array(s*3),c=new Uint8Array(s),h=new Uint8Array(s*3),x=new Uint32Array(l);let _=0,m=0;const f=1/t;for(const I of i){const w=I.origin[0]*f,q=I.origin[1]*f,T=I.origin[2]*f,y=I.geometry.getAttribute("aPos").array,P=I.geometry.getAttribute("aFaceId").array,X=I.geometry.getAttribute("aColor").array,M=I.geometry.getIndex().array,O=P.length;for(let F=0;F<O;F++)n[(_+F)*3]=y[F*3]+w,n[(_+F)*3+1]=y[F*3+1]+q,n[(_+F)*3+2]=y[F*3+2]+T,c[_+F]=P[F],h[(_+F)*3]=X[F*3],h[(_+F)*3+1]=X[F*3+1],h[(_+F)*3+2]=X[F*3+2];for(let F=0;F<M.length;F++)x[m+F]=M[F]+_;_+=O,m+=M.length,I.geometry.dispose()}const z=new Xs;return z.setAttribute("aPos",new kt(n,3,!1)),z.setAttribute("aFaceId",new kt(c,1,!1)),z.setAttribute("aColor",new kt(h,3,!0)),z.setIndex(new kt(x,1)),z.boundingBox=new Za(new U(-40,0,-40),new U(40,80,40)),z.boundingSphere=new Zs(new U(0,36,0),64),z}async function sr($){const t=await fetch(`${$}.gz`);if(t.ok){const s=await t.arrayBuffer(),l=new Uint8Array(s);if(l.length>=2&&l[0]===31&&l[1]===139&&typeof DecompressionStream<"u"){const n=new DecompressionStream("gzip"),c=new Response(s).body.pipeThrough(n);return await new Response(c).arrayBuffer()}return s}const i=await fetch($);if(!i.ok)throw new Error(`Failed to fetch ${$}: ${i.status}`);return await i.arrayBuffer()}async function qr($){const t=await sr($),i=new ir(t),s=i.u32(),l=i.bytes(s),n=(4-s%4)%4;i.off+=n;const c=JSON.parse(new TextDecoder().decode(l)),h=$i(i,1),x=$i(i,2),_=!!c.has_4x,m=_?$i(i,4):{chunks:x.chunks,totalQuads:x.totalQuads},f=i.u32(),z=[],I=[],w=[];for(let T=0;T<f;T++){const y=i.u32(),P=[],X=[],M=[];for(let O=0;O<y;O++){P.push($e(i,1));const F=$e(i,2);X.push(F),M.push(_?$e(i,4):F)}z.push(P),I.push(X),w.push(M)}const q=[];if(c.sculpted_chars&&c.sculpted_chars.length>0&&i.off<t.byteLength){const T=i.u32();for(let y=0;y<T;y++){const P=$e(i,1),X=$e(i,2),M=$e(i,4);q.push({g1x:P,g2x:X,g4x:M})}}return{meta:c,static1x:h.chunks,static2x:x.chunks,static4x:m.chunks,knights1x:z,knights2x:I,knights4x:w,sculpted:q,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:x.chunks.length,quads2x:x.totalQuads,chunks4x:m.chunks.length,quads4x:m.totalQuads,bytes3d:t.byteLength}}}function Yr(){const $=17.320508,t=10,i=20,s=[0,0],l=[0,i],n=[$,t],c=[$,-t],h=[0,-i],x=[-$,-t],_=[-$,t],m=[s,n,l,_,s,n,c,h,s,h,x,_],f=[0,0,0,0,1,1,1,1,3,3,3,3],z=new Float32Array(24);for(let w=0;w<12;w++)z[w*2]=m[w][0],z[w*2+1]=m[w][1];const I=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:z,faceIds:new Float32Array(f),indices:I}}const Vs=Yr();function Ns($){const t=$.u32(),i=$.bytes(t*12),s=new DataView(i.buffer,i.byteOffset,i.byteLength),l=new Int16Array(t*4),n=new Uint8Array(t*4);for(let h=0;h<t;h++){const x=h*12,_=h*4;l[_]=s.getInt16(x,!0),l[_+1]=s.getInt16(x+2,!0),l[_+2]=s.getInt16(x+4,!0),l[_+3]=s.getUint16(x+6,!0),n[_]=i[x+8],n[_+1]=i[x+9],n[_+2]=i[x+10],n[_+3]=i[x+11]}const c=new Qs;return c.setAttribute("aStampPos",new kt(Vs.stampPos,2)),c.setAttribute("aFaceId",new kt(Vs.faceIds,1)),c.setIndex(new kt(Vs.indices,1)),c.setAttribute("aVoxel",new Ve(l,4,!1)),c.setAttribute("aColor",new Ve(n,4,!0)),c.instanceCount=t,{geo:c,count:t}}async function Xr($){const t=await sr($),i=new ir(t),s=Ns(i),l=Ns(i),n=i.u32(),c=[];for(let h=0;h<n;h++){const x=i.u32(),_=[];for(let m=0;m<x;m++)_.push(Ns(i).geo);c.push(_)}return{heroStatic:s.geo,fullStatic:l.geo,heroCount:s.count,fullCount:l.count,knights:c,bytes2d:t.byteLength}}const Hi=2048,Wi=1024,Kt=256,le=128,Oa=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],$a=[new U(0,1,0),new U(0,1,0),new U(0,0,-1),new U(0,0,1),new U(0,1,0),new U(0,1,0)];function Di($,t){const i=new Ka($,t,{minFilter:Ni,magFilter:Ni,format:Ja,type:Qa,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=tr,i}class Zr{constructor(t,i,s){o(this,"keyStaticRT");o(this,"keyDynRT");o(this,"plStaticAtlasRT");o(this,"plDynAtlasRT");o(this,"keyCam");o(this,"keyOrthoSize");o(this,"keyViewMat");o(this,"plCam");o(this,"orthoMat1x");o(this,"orthoMat2x");o(this,"orthoMat4x");o(this,"pointMat1x");o(this,"pointMat2x");o(this,"pointMat4x");o(this,"clearColor",new Oi(1,1,0));this.keyStaticRT=Di(Hi,Hi),this.keyDynRT=Di(Wi,Wi),this.plStaticAtlasRT=Di(Kt*8,Kt*6),this.plDynAtlasRT=Di(le*6,le);const l=new U().addVectors(t,i).multiplyScalar(.5),n=new U().subVectors(i,t);this.keyOrthoSize=Math.max(n.x,n.y,n.z)*1.15;const c=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new ci(-c,c,c,-c,10,h*2.6),this.keyCam.position.copy(l).addScaledVector(s,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(l),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Pr(90,1,1,220);const x=m=>new Me({glslVersion:ke,vertexShader:Fr,fragmentShader:ja,uniforms:{uStride:{value:m}},side:Vi}),_=m=>new Me({glslVersion:ke,vertexShader:Ir,fragmentShader:Tr,uniforms:{uStride:{value:m},uLightOrigin:{value:new U}},side:Vi});this.orthoMat1x=x(1),this.orthoMat2x=x(2),this.orthoMat4x=x(4),this.pointMat1x=_(1),this.pointMat2x=_(2),this.pointMat4x=_(4)}bakeStatic(t,i,s,l=1){const n=performance.now(),c=t.getClearColor(new Oi),h=t.getClearAlpha();i.overrideMaterial=l===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,Hi,Hi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=l===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=x,this.plStaticAtlasRT.viewport.set(0,0,Kt*8,Kt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let _=0;_<Math.min(8,s.length);_++){const m=s[_],f=new U(m.pos[0],m.pos[1],m.pos[2]);x.uniforms.uLightOrigin.value.copy(f),this.plCam.far=m.radius+8,this.plCam.updateProjectionMatrix();for(let z=0;z<6;z++){this.plCam.position.copy(f),this.plCam.up.copy($a[z]),this.plCam.lookAt(f.clone().add(Oa[z])),this.plCam.updateMatrixWorld(!0);const I=_*Kt,w=z*Kt;this.plStaticAtlasRT.viewport.set(I,w,Kt,Kt),this.plStaticAtlasRT.scissor.set(I,w,Kt,Kt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h),performance.now()-n}updateDynamic(t,i,s,l,n){const c=t.getClearColor(new Oi),h=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,Wi,Wi),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=n===4?this.pointMat4x:n===2?this.pointMat2x:this.pointMat1x,_=new U(l.pos[0],l.pos[1],l.pos[2]);x.uniforms.uLightOrigin.value.copy(_),s.overrideMaterial=x,this.plDynAtlasRT.viewport.set(0,0,le*6,le),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=l.radius+8,this.plCam.updateProjectionMatrix();for(let m=0;m<6;m++){this.plCam.position.copy(_),this.plCam.up.copy($a[m]),this.plCam.lookAt(_.clone().add(Oa[m])),this.plCam.updateMatrixWorld(!0);const f=m*le;this.plDynAtlasRT.viewport.set(f,0,le,le),this.plDynAtlasRT.scissor.set(f,0,le,le),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(s,this.plCam)}s.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h)}}const ye=Math.SQRT2,ze=Math.sqrt(6);class jr{constructor(){o(this,"staticTriRT");o(this,"triRT");o(this,"blendTriRT");o(this,"triCam",new ci(-100,100,100,-100,10,2500));o(this,"quadScene",new Fe);o(this,"quadCam",new ci(-1,1,1,-1,0,1));o(this,"quadMat");o(this,"lastCacheKey","");o(this,"texW",64);o(this,"texH",64);o(this,"blendTexW",64);o(this,"blendTexH",64);o(this,"lastStaticBakeMs",0);o(this,"uCenter",0);o(this,"vCenter",0);o(this,"uHalf",10);o(this,"vHalf",10);o(this,"c0",0);o(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new Me({glslVersion:ke,vertexShader:Gr,fragmentShader:Ar,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Qt},uLatticeHalf:{value:new Qt},uGridOrigin:{value:new Qt},uTexSize:{value:new Qt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Qt},uLatticeHalfB:{value:new Qt},uGridOriginB:{value:new Qt},uTexSizeB:{value:new Qt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new gt(new Er(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Ka(t,i,{minFilter:Ni,magFilter:Ni,format:Ja,type:Qa,colorSpace:tr,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,s,l,n,c){const h=t.matrixWorld.elements,x=new U(h[0],h[1],h[2]).normalize(),_=new U(h[4],h[5],h[6]).normalize(),m=s*.5,f=m*l;this.uCenter=i.dot(x)*ye/c,this.vCenter=i.dot(_)*ze/c,this.uHalf=f*ye/c,this.vHalf=m*ze/c,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const z=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const I=Math.ceil(this.vCenter+this.vHalf)+2,w=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,q=Math.max(4,z-this.c0),T=Math.max(4,I-this.r0),y=Math.min(w?2048:4096,q*3),P=Math.min(w?1024:2048,T);this.ensureSize(y,P);const X=this.c0-1/6,M=X+y/3,O=this.r0-.5,F=O+P;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(X-this.uCenter)*c/ye,this.triCam.right=(M-this.uCenter)*c/ye,this.triCam.bottom=(O-this.vCenter)*c/ze,this.triCam.top=(F-this.vCenter)*c/ze,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${n}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${c}`}render(t,i,s,l,n,c,h,x,_){let m=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(c!==this.lastCacheKey){const I=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(s,this.triCam),this.lastStaticBakeMs=performance.now()-I,this.lastCacheKey=c,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else m=!0;const f=t.properties.get(this.staticTriRT),z=t.properties.get(this.triRT);f.__webglFramebuffer&&z.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,f.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(l,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(s,this.triCam),t.render(l,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,x,_),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:m,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,s,l,n,c,h,x,_,m,f,z,I,w,q){I(m),this.configureForCamera(i,s,l,n,c,m),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(_,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam);const T=this.texW,y=this.texH;I(f);const P=i.matrixWorld.elements,X=new U(P[0],P[1],P[2]).normalize(),M=new U(P[4],P[5],P[6]).normalize(),O=l*.5,F=O*n,L=s.dot(X)*ye/f,H=s.dot(M)*ze/f,j=F*ye/f,b=O*ze/f,W=Math.floor(L-j)-2,J=Math.ceil(L+j)+2,st=Math.floor(H-b)-2,V=Math.ceil(H+b)+2,S=Math.min(4096,Math.max(4,J-W)*3),B=Math.min(2048,Math.max(4,V-st));(S!==this.blendTexW||B!==this.blendTexH)&&(this.blendTexW=S,this.blendTexH=B,this.blendTriRT.setSize(S,B));const R=W-1/6,C=R+S/3,et=st-.5,bt=et+B;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(R-L)*f/ye,this.triCam.right=(C-L)*f/ye,this.triCam.bottom=(et-H)*f/ze,this.triCam.top=(bt-H)*f/ze,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,S,B),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(_,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam),this.quadMat.uniforms.uLodMix.value=z,this.quadMat.uniforms.uLatticeCenterB.value.set(L,H),this.quadMat.uniforms.uLatticeHalfB.value.set(j,b),this.quadMat.uniforms.uGridOriginB.value.set(W,st),this.quadMat.uniforms.uTexSizeB.value.set(S,B),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,w,q),t.render(this.quadScene,this.quadCam),{texW:T,texH:y,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function ar(){const $=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),s=new Uint16Array(36);let l=0,n=0;for(const c of $){const h=l;for(const x of c.v)t[l*3]=x[0],t[l*3+1]=x[1],t[l*3+2]=x[2],i[l]=c.fid,l++;s[n++]=h,s[n++]=h+1,s[n++]=h+2,s[n++]=h,s[n++]=h+2,s[n++]=h+3}return{position:t,faceId:i,index:s}}function ri($,t=.68){const i=[],s=[],l=new Set;for(const h of $){const x=Math.max(1,Math.ceil(h.sx/t)),_=Math.max(1,Math.ceil(h.sy/t)),m=Math.max(1,Math.ceil(h.sz/t));for(let f=0;f<x;f++)for(let z=0;z<_;z++)for(let I=0;I<m;I++){if(!(f===0||f===x-1||z===0||z===_-1||I===0||I===m-1))continue;const q=h.x+(f+.5)/x*h.sx,T=h.y+(z+.5)/_*h.sy,y=h.z+(I+.5)/m*h.sz,P=`${Math.round(q*2)},${Math.round(T*2)},${Math.round(y*2)}`;l.has(P)||(l.add(P),i.push(q,T,y),s.push(h.r,h.g,h.b))}}const n=ar(),c=new Qs;return c.setAttribute("position",new kt(n.position,3)),c.setAttribute("aFaceId",new kt(n.faceId,1)),c.setIndex(new kt(n.index,1)),c.setAttribute("aVoxelLocal",new Ve(new Float32Array(i),3)),c.setAttribute("aVoxelColor",new Ve(new Float32Array(s),3)),c.instanceCount=i.length/3,c}function Kr($,t,i){const s=new Be,l=new Be,n=V=>{const S={value:new U},B={value:new Wa},R={value:1},C={value:1},et=new Me({glslVersion:ke,vertexShader:Ur,fragmentShader:er,uniforms:{...i,uPropPos:S,uPropRot:B,uPropScale:R,uVoxSize:C,uEmissive:{value:V}},side:js}),bt=new Me({glslVersion:ke,vertexShader:Lr,fragmentShader:ja,uniforms:{uPropPos:S,uPropRot:B,uPropScale:R,uVoxSize:C},side:Vi});return{mainMat:et,shadowMat:bt,posU:S,rotU:B,scaleU:R,voxSizeU:C}},c=ri([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=n(1),x=new gt(c,h.mainMat),_=new gt(c,h.shadowMat);x.frustumCulled=!1,_.frustumCulled=!1;const m=new U($.x+26,$.y+42,$.z-22);s.add(x),l.add(_);const f=ri([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),z=n(1),I=new gt(f,z.mainMat),w=new gt(f,z.shadowMat);I.frustumCulled=!1,w.frustumCulled=!1;const q=new U(t.x-10,t.y+18,t.z+10);s.add(I),l.add(w);const T=ri([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),y=n(0),P=new gt(T,y.mainMat);P.frustumCulled=!1,P.visible=!1,s.add(P);const X=ri([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),M=ri([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),O=[];for(let V=0;V<24;V++){const S=V%3===0,B=n(S?0:1),R=new gt(S?M:X,B.mainMat);R.frustumCulled=!1,R.visible=!1,s.add(R),O.push({mesh:R,mats:B,pos:new U,vel:new U,rot:new Ha,rotVel:new U})}let F=99;const L=new Ha,H=new Rr,j=new Wa;function b(V,S,B,R){L.set(S,B,R),H.makeRotationFromEuler(L),j.setFromMatrix4(H),V.value.copy(j)}function W(V){F=0,y.posU.value.copy(V),P.visible=!0;for(let S=0;S<O.length;S++){const B=O[S],R=S/O.length*Math.PI*2+S%5*.2,C=16+S%7*5;B.pos.copy(V),B.mats.posU.value.copy(V),B.mesh.visible=!0,B.vel.set(Math.cos(R)*C,22+S%6*7,Math.sin(R)*C),B.rot.set(0,0,0),B.rotVel.set(3+S%4,2+S%5,4-S%3)}}function J(V,S,B){if(h.posU.value.set(m.x+Math.cos(V*.35)*14,m.y+Math.sin(V*1.8)*3,m.z+Math.sin(V*.35)*14),b(h.rotU,Math.sin(V*1.4)*.08,V*.55,Math.cos(V*1.1)*.06),h.voxSizeU.value=B,z.posU.value.set(q.x,q.y+Math.sin(V*2.2)*3.5,q.z),b(z.rotU,V*.9,V*1.35,V*.65),z.voxSizeU.value=B,F<2.2){F+=S;const R=F<.45?.5+F*3.8:Math.max(.1,2.2-(F-.45)*2.6);P.visible=F<1.25,y.scaleU.value=R,y.voxSizeU.value=B,b(y.rotU,F*3.2,F*4.7,F*2.1);for(const C of O)C.vel.y-=55*S,C.pos.addScaledVector(C.vel,S),C.mats.posU.value.copy(C.pos),C.rot.x+=C.rotVel.x*S,C.rot.y+=C.rotVel.y*S,C.rot.z+=C.rotVel.z*S,b(C.mats.rotU,C.rot.x,C.rot.y,C.rot.z),C.mats.scaleU.value=Math.max(.4,1-F/2.6),C.mats.voxSizeU.value=B;if(F>=2.2){P.visible=!1;for(const C of O)C.mesh.visible=!1}}}function st(V){s.visible=V,l.visible=V}return{group:s,shadowGroup:l,update:J,triggerExplosion:W,setVisible:st}}const qs=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Ks=[{idx:0,name:"Vanguard",role:"Knight",castS:"0.6s",stamMaxS:9,elem:0,desc:"Shield Slam · 9.0s Turn Stamina"},{idx:1,name:"Archer",role:"Ranger",castS:"1.4s",stamMaxS:8.5,elem:3,desc:"Cryo Volley · 8.5s Turn Stamina"},{idx:2,name:"Stormage",role:"Wizard",castS:"2.3s",stamMaxS:7.5,elem:2,desc:"Chain Lightning · 7.5s Turn Stamina"}],Qr=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE"],Jr=1,to=2,eo=4,io=8,Va=16,so=32;class Js{constructor(t,i){o(this,"e");o(this,"handle");o(this,"overlayPtr");o(this,"terrainPtr");o(this,"unitsPtr");o(this,"hudPtr");o(this,"assetMetaPtr");o(this,"assetMetaLen",0);o(this,"instOutPtr");o(this,"sumOutPtr");o(this,"lightsOutPtr");o(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.overlayPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(672,16)>>>0,this.hudPtr=t.blood_alloc(96,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const s=await fetch(t);if(!s.ok)return null;const l=await s.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(l,{}),c=n.exports;return!c.sim_create||!c.blood_alloc||!c.sim_step?null:new Js(c,i)}catch(s){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",s),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),s=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let l=0;l<i;l++){const n=t[l];s[l*4+0]=n.voxelOffset>>>0,s[l*4+1]=n.voxelCount>>>0,s[l*4+2]=n.originX>>>0,s[l*4+3]=n.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}step(t,i,s,l=0){return this.e.sim_step(this.handle,t,i,s,l|0)|0}selectHero(t){return this.e.sim_select_hero(this.handle,t|0)!==0}startAction(t,i,s=-1,l=!1){return this.e.sim_start_action(this.handle,t,i,s|0,l?1:0)!==0}castBlast(t,i,s,l){const n=this.e.sim_cast_blast(this.handle,t,i,s,l|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}packGpuInstances(t,i,s,l,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const c=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,s>>>0,l>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,x=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,c*8),count:c,maxVox:x[1]||128,totalVox:x[2]||0}}packGpuLights(t,i,s){return this.e.sim_pack_lights(t>>>0,i>>>0,s,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),s=[];for(let l=0;l<t;l++)s.push({cx:i[l*4],cz:i[l*4+1],radius:i[l*4+2],isTower:i[l*4+3]>.5});return s}drainBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),s=[];for(let l=0;l<t;l++)s.push({cx:i[l*4],cz:i[l*4+1],radius:i[l*4+2],elemCode:Math.round(i[l*4+3])});return s}readPackedGpuBuffer(t){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,s=new Uint32Array(i,this.overlayPtr,64);t.set(s,0);const l=new Uint8Array(i,this.terrainPtr,1024);for(let n=0;n<256;n++)t[64+n]=(l[n*4+0]|l[n*4+1]<<8|l[n*4+2]<<16|l[n*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,168),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*14),s=[];for(let l=0;l<t;l++){const n=l*14;s.push({posX:i[n+0],posZ:i[n+1],rot4:Math.round(i[n+2]),team:Math.round(i[n+3]),role:Math.round(i[n+4]),chp:Math.round(i[n+5]),mhp:Math.round(i[n+6]),alive:i[n+7]>.5,castRem:i[n+8],castTotal:i[n+9],castElem:Math.round(i[n+10]),maxHp:Math.round(i[n+11]),turnStamLeft:i[n+12],turnStamMax:i[n+13]})}return s}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,22);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,22);return{round:t[0],timeLeftMs:t[1],timeMaxMs:t[2],sandCharges:t[3],sandMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],timeFlowing:t[8]!==0,activeCastRemMs:t[9],collapsedMask:t[10]>>>0,checkpointCount:t[11],activeProjectiles:t[12],activeEnemyCasts:t[13],activeCastTotalMs:t[14],activeRole:t[15],activeMoveState:t[16],activeStamina:t[17],activeAltY:t[18],activeSide:t[19],activeTurnStamMs:t[20],activeTurnStamMaxMs:t[21]}}}const Na=[{id:"512",label:"512×256×512 (67M cells · 3v3 Arena)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells · 3v3 Arena)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells · 3v3 Arena)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells · 3v3 Arena)",wx:1024,wy:256,wz:1024,vramMiB:256}],Ys=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],oi=["Day","Dusk","Night","Dawn"],ni=["OFF","Rain","Snow","Embers"],li=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function ao($){try{const t=await fetch($);if(!t.ok)return null;let i;if($.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const F=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(F)).arrayBuffer()}else i=await t.arrayBuffer();const s=new DataView(i),l=new Uint8Array(i);if(s.getUint32(0,!0)!==1196446291||s.getUint32(4,!0)!==1)return null;const n=s.getUint32(8,!0),c=s.getUint32(12,!0),h=s.getUint32(16,!0),x=s.getUint32(20,!0),_=s.getUint32(24,!0),m=s.getUint32(28,!0);let f=32;const z=n*16,I=l.slice(f,f+z);f+=z;const w=[];for(let F=0;F<c;F++)w.push({voxelOffset:s.getUint32(f,!0),voxelCount:s.getUint32(f+4,!0),width:s.getUint32(f+8,!0),height:s.getUint32(f+12,!0),depth:s.getUint32(f+16,!0),originX:s.getUint32(f+20,!0),originY:s.getUint32(f+24,!0),originZ:s.getUint32(f+28,!0)}),f+=32;const q=h*4,T=l.slice(f,f+q);f+=q;const y=x*8,P=l.slice(f,f+y);f+=y;const X=[];for(let F=0;F<_;F++)X.push({frameCount:s.getUint32(f,!0),fps:s.getUint32(f+4,!0)}),f+=8;const M=_*m*12*16,O=l.slice(f,f+M);return{paletteBytes:I,assets:w,staticVoxelBytes:T,rigVoxelBytes:P,rigVoxelCount:x,clips:X,clipFrameBytes:O}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const ro=`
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
`,oo=`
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
`,no=`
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
`,lo=`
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
`,uo=`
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
`,fo=`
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
`,ho=`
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
`,po=`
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
`,mo=`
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
`;function qa($,t,i,s){return($&3|(t&255)<<8|(i&255)<<16|(s&255)<<24)>>>0}function _o($,t,i){return($&255|(t&255)<<8|(i&255)<<16)>>>0}const $t=class $t{constructor(t,i,s,l,n,c,h,x,_,m,f,z,I,w,q,T,y,P){o(this,"canvas");o(this,"adapterName");o(this,"maxStorageMiB");o(this,"availableTiers");o(this,"hasRealAssets");o(this,"hasBloodWasm");o(this,"onFatalError",null);o(this,"fatalTriggered",!1);o(this,"surfaceErrCount",0);o(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);o(this,"device");o(this,"bloodSim");o(this,"context");o(this,"canvasFormat");o(this,"fxPipe");o(this,"fluidPipe");o(this,"stampPipe");o(this,"particlesPipe");o(this,"renderPipe");o(this,"triResolvePipe");o(this,"bloomHPipe");o(this,"bloomVPipe");o(this,"postPipe");o(this,"blitPipe");o(this,"sampler");o(this,"pack");o(this,"uniformBuf");o(this,"fluidSeedUniformBuf");o(this,"fluidBlastUniformBuf");o(this,"fluidStepUniformBuf");o(this,"stampUniformBuf");o(this,"particleHarvestUniformBuf");o(this,"particleStepUniformBuf");o(this,"bloomDimsBuf");o(this,"postUniformBuf");o(this,"statsBuf");o(this,"statsReadBuf");o(this,"paletteBuf");o(this,"staticVoxBuf");o(this,"rigVoxBuf");o(this,"clipFramesBuf");o(this,"instancesBuf");o(this,"lightsBuf");o(this,"cratersBuf");o(this,"particlesBuf");o(this,"tacticalMasksBuf");o(this,"statsZero",new Uint32Array(4));o(this,"statsPending",!1);o(this,"voxelBuf");o(this,"brickBuf");o(this,"heightBuf");o(this,"fluidABuf");o(this,"fluidBBuf");o(this,"hdrTex");o(this,"triHdrTex");o(this,"bloomATex");o(this,"bloomBTex");o(this,"outTex");o(this,"triTexW",0);o(this,"triTexH",0);o(this,"fxBindGroupA");o(this,"fxBindGroupB");o(this,"fluidSeedBG");o(this,"fluidBlastBG_AB");o(this,"fluidBlastBG_BA");o(this,"fluidStepBG_AB");o(this,"fluidStepBG_BA");o(this,"stampBindGroup");o(this,"particlesHarvestBindGroup");o(this,"particlesStepBindGroup");o(this,"renderBindGroup");o(this,"renderTriBindGroup");o(this,"triResolveBindGroup");o(this,"bloomHBindGroup");o(this,"bloomVBindGroup");o(this,"postBindGroup");o(this,"blitBindGroup");o(this,"texW",0);o(this,"texH",0);o(this,"halfW",0);o(this,"halfH",0);o(this,"tierIdx",0);o(this,"fxPresetIdx",4);o(this,"todIdx",0);o(this,"weatherIdx",0);o(this,"mapIdx",0);o(this,"tacticalOn",!0);o(this,"triGridEnabled",!0);o(this,"triGridLines",!1);o(this,"lastTriActive",!1);o(this,"lastTriCols",0);o(this,"lastTriRows",0);o(this,"uniformF32",new Float32Array(40));o(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));o(this,"fluidSeedF32",new Float32Array(12));o(this,"fluidBlastF32",new Float32Array(12));o(this,"fluidStepF32",new Float32Array(12));o(this,"stampUniformU32",new Uint32Array(8));o(this,"particleHarvestF32",new Float32Array(20));o(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));o(this,"particleStepF32",new Float32Array(20));o(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));o(this,"bloomDimsF32",new Float32Array(4));o(this,"postUniformF32",new Float32Array(4));o(this,"instancesBufCpu",new Int32Array(384*8));o(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));o(this,"lightsBufCpu",new Float32Array(128));o(this,"cratersBufCpu",new Float32Array(128));o(this,"tacticalMasksCpu",new Uint32Array(320));o(this,"elemIdx",0);o(this,"hoverPreviewDmg",0);o(this,"craters",[]);o(this,"craterSnapshots",[]);o(this,"pendingBolts",[]);o(this,"nextAmbientBoltS",0);o(this,"craterRing",0);o(this,"collapsedMask",0);o(this,"cursorX",256);o(this,"cursorZ",256);o(this,"cursorActive",!1);o(this,"pendingBurstX",256);o(this,"pendingBurstZ",256);o(this,"pendingBurstRad",24);o(this,"pendingBurstPhase",-1);o(this,"burstRingIdx",0);o(this,"fluidFlip",0);o(this,"fluidNeedsSeed",!0);o(this,"pendingFluidBlast",!1);o(this,"pendingFluidBlastElem",0);o(this,"fluidActiveFrames",90);o(this,"tacUnits",[]);o(this,"selectedUnitIdx",0);o(this,"movePath",[]);o(this,"pathStep",0);o(this,"moveInputX",0);o(this,"moveInputZ",0);o(this,"moveFlagsHeld",0);o(this,"moveFlagsEdge",0);o(this,"battleTimeS",0);o(this,"lastTimeFlowing",!1);o(this,"enemyFastForward",!1);o(this,"rewindFlash",0);o(this,"forceWorldSyncFrames",4);o(this,"lastStampedVox",0);o(this,"f32Scratch",new Float32Array(1));o(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));o(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=s,this.canvasFormat=l,this.adapterName=n,this.maxStorageMiB=c,this.pack=y,this.bloodSim=P,this.hasRealAssets=y!==null,this.hasBloodWasm=P!==null,this.availableTiers=Na.filter(M=>M.vramMiB<=c),this.availableTiers.length===0&&(this.availableTiers=[Na[0]]),this.fxPipe=h,this.fluidPipe=x,this.stampPipe=_,this.particlesPipe=m,this.renderPipe=f,this.triResolvePipe=z,this.bloomHPipe=I,this.bloomVPipe=w,this.postPipe=q,this.blitPipe=T,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const X=(M,O)=>{const F=M&&M.byteLength>0?M.byteLength:O,L=i.createBuffer({size:F,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return M&&M.byteLength>0&&i.queue.writeBuffer(L,0,M.buffer,M.byteOffset,M.byteLength),L};this.paletteBuf=X(y?y.paletteBytes:null,4096),this.staticVoxBuf=X(y?y.staticVoxelBytes:null,64),this.rigVoxBuf=X(y?y.rigVoxelBytes:null,64),this.clipFramesBuf=X(y?y.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&y&&this.bloodSim.uploadAssetMeta(y.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if($t.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return $t.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[s,l,n]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),ao("./srpg_pack.bin.gz"),Js.tryLoad("./srpg_sim.wasm",0)]);if(!s)return $t.lastInitError="No WebGPU adapter available",null;const c=64*1024*1024;if(s.limits.maxStorageBufferBindingSize<c||s.limits.maxBufferSize<c||s.limits.maxStorageBuffersPerShaderStage<8)return $t.lastInitError=`Adapter limits too small (storage=${Math.floor(s.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${s.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),x=Math.min(s.limits.maxBufferSize,256*1024*1024);i=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:x}});const _=t.getContext("webgpu");if(!_)return $t.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const m=navigator.gpu.getPreferredCanvasFormat();_.configure({device:i,format:m,alphaMode:"premultiplied"});const f=s.info,z=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",I=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),w=i,q=async(S,B)=>{w.pushErrorScope("validation");const R=w.createShaderModule({label:S,code:B});let C="";if(typeof R.getCompilationInfo=="function"){const bt=await R.getCompilationInfo();bt.messages.length>0&&(C=bt.messages.map(Z=>`${Z.type}@L${Z.lineNum}:${Z.linePos} ${Z.message}`).join(" | "))}const et=await w.popErrorScope();if(et||C.includes("error@"))throw new Error(`[${S}] ${C||(et==null?void 0:et.message)||"shader module compile failed"}`);return R},T=async(S,B)=>{const R=await q(S,B);w.pushErrorScope("validation");try{const C=await w.createComputePipelineAsync({label:S,layout:"auto",compute:{module:R,entryPoint:"main"}}),et=await w.popErrorScope();if(et)throw new Error(`[${S}] ${et.message}`);return C}catch(C){await w.popErrorScope().catch(()=>null);const et=C instanceof Error?C.message:String(C);throw new Error(et.startsWith(`[${S}]`)?et:`[${S}] ${et}`)}},y=async()=>{const S=await q("blit",mo);w.pushErrorScope("validation");try{const B=await w.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:S,entryPoint:"vs"},fragment:{module:S,entryPoint:"fs",targets:[{format:m}]},primitive:{topology:"triangle-list"}}),R=await w.popErrorScope();if(R)throw new Error(`[blit] ${R.message}`);return B}catch(B){await w.popErrorScope().catch(()=>null);const R=B instanceof Error?B.message:String(B);throw new Error(R.startsWith("[blit]")?R:`[blit] ${R}`)}},P=await T("world_fx",oo),X=await T("fluid_sim",ro),M=await T("stamp_units",no),O=await T("particles_sim",lo),F=await T("voxel_render",co),L=await T("tri_resolve",uo),H=await T("bloom_h",fo),j=await T("bloom_v",ho),b=await T("post_composite",po),W=await y();w.pushErrorScope("validation"),w.pushErrorScope("out-of-memory");const J=new $t(t,w,_,m,z,I,P,X,M,O,F,L,H,j,b,W,l,n),st=await w.popErrorScope(),V=await w.popErrorScope();if(st||V){const S=(V||st).message;return $t.lastInitError=S,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",S),w.destroy(),null}return w.addEventListener("uncapturederror",S=>{var R;const B=((R=S.error)==null?void 0:R.message)||"Uncaptured WebGPU error";J.triggerFatal(`WebGPU error: ${B}`)}),w.lost.then(S=>{S.reason!=="destroyed"&&J.triggerFatal(`WebGPU device lost: ${S.message||S.reason}`)}),J}catch(s){const l=s instanceof Error?s.message:String(s);if($t.lastInitError=l,console.warn("[webgpu] Init failed, falling back to WebGL2:",s),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[s,l]of t)this.tacUnits.push({team:0,tileX:s,tileZ:l,posX:s*16+8,posZ:l*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[s,l]of i)this.tacUnits.push({team:1,tileX:s,tileZ:l,posX:s*16+8,posZ:l*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const s=this.tier.wx/512,l=(t*16+8)*s,n=(i*16+8)*s;for(const c of this.craters){const h=l-c.cx,x=n-c.cz,_=h*h+x*x;if(_<(c.radius*.58)**2)return 99;if(_<(c.radius*1.08)**2)return 2}if(this.mapIdx===0){const c=t*16+8-256,h=i*16+8-256,x=c*c+h*h,_=Math.abs(c)<18||Math.abs(h)<18;if(x>14884&&x<21904&&!_||Math.abs(c)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const t=this.bloodSim.readHud();for(this.collapsedMask=t.collapsedMask,this.lastTimeFlowing=t.timeFlowing,this.f32Scratch[0]=t.round+Math.min(.95,Math.max(0,this.rewindFlash*.95)),this.tacticalMasksCpu[63]=this.u32Scratch[0],this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<t.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,s,l,n){const c={cx:t,cz:i,radius:s,bornTimeS:Math.max(.01,l),isLightning:n===2};if(this.craters.length<32?this.craters.push(c):this.craters[this.craterRing%32]=c,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=s,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),n===2&&s>=18){const h=this.tier.wx/512,x=[.09,.19,.3,.42];for(let _=0;_<x.length;_++){const m=_*1.57+(t+i)*.037,f=(24+_*10)*h,z=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(m)*f)),I=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(m)*f));this.pendingBolts.push({cx:z,cz:I,radius:(8+_%2*1.5)*h,fireAtS:this.battleTimeS+x[_]})}}}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,s=this.bloodSim.drainCollapses();for(const n of s)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,0);const l=this.bloodSim.drainBlasts();for(const n of l)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,n.elemCode)}setMoveInput(t,i,s=0,l=0){this.moveInputX=t,this.moveInputZ=i,this.moveFlagsHeld=s,this.moveFlagsEdge|=l}queueMoveEdge(t){this.moveFlagsEdge|=t,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(t){if(!this.bloodSim)return!1;const i=this.bloodSim.selectHero(t);return i&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),i}cycleHero(t=1){var n;if(!this.bloodSim)return 0;const i=this.bloodSim.readUnits(),s=this.bloodSim.readHud().selectedIdx,l=Ks.length;for(let c=1;c<=l;c++){const h=((s+t*c)%l+l)%l;if((n=i[h])!=null&&n.alive&&this.selectHero(h))return h}return s}startHeroAction(t,i,s=!1,l=-1){if(!this.bloodSim)return!1;const n=this.tier.wx/512,c=Ks.length;if(!s){const x=this.bloodSim.readHud();if(x.activeSide===0&&x.activeCastRemMs<=0){const _=this.bloodSim.readUnits();for(let m=0;m<Math.min(c,_.length);m++){const f=_[m];if(!f.alive||m===x.selectedIdx)continue;if(Math.hypot(f.posX*n-t,f.posZ*n-i)<=14*n)return this.selectHero(m)}}}const h=this.bloodSim.startAction(t/n,i/n,l,s);return h&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),h}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const t=this.bloodSim.readHud(),s=this.bloodSim.readUnits()[t.selectedIdx];if(!s)return null;const l=this.tier.wx/512;return[s.posX*l,s.posZ*l]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(t){this.enemyFastForward=t}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(t,i){return this.startHeroAction(t,i,!1,-1)}stepTacticalUnits(t){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-t*1.9)),!this.bloodSim)return!1;const i=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const l=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let n=!1;for(let c=0;c<l;c++){const h=this.bloodSim.step(t,this.moveInputX,this.moveInputZ,c===0?i:this.moveFlagsHeld);if((h&1)!==0&&(n=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,t))),(h&2)!==0)break}return this.lastTimeFlowing=n,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),n}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Ys[this.fxPresetIdx]}get todLabel(){return oi[this.todIdx]}get weatherLabel(){return ni[this.weatherIdx]}get mapLabel(){return li[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return qs[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%qs.length,this.elementPreset}setElementCode(t){const i=qs.findIndex(s=>s.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;const i=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const i=this.craterSnapshots.pop();this.craters=i.map(s=>({...s}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(i=>({...i})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Ys.length,this.fxPreset}setFxPreset(t){const i=Ys.findIndex(s=>s.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%oi.length,this.todLabel}setTod(t){this.todIdx=(t%oi.length+oi.length)%oi.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%ni.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%ni.length+ni.length)%ni.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%li.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%li.length+li.length)%li.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(s=>s.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,s=i.wx>>>3,l=i.wy>>>3,n=i.wz>>>3,c=s*l*n,h=c*512,x=(c+s*n)*4,_=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:_,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:c,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((h+x+_+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,s,l=34){const n=Math.cos(t.pitch),c=Math.sin(t.pitch),h=Math.cos(t.yaw),x=Math.sin(t.yaw),_=n*h,m=-c,f=n*x,z=-x,I=h,w=-I*m,q=I*_-z*f,T=z*m,y=this.texW/Math.max(1,this.texH),P=t.orthoH*.5,X=this.tier.wx*1.05,M=t.camX-_*X+z*(i*P*y)+w*(s*P),O=t.camY-m*X+q*(s*P),F=t.camZ-f*X+I*(i*P*y)+T*(s*P),L=m<-.01?(l-O)/m:X;return[Math.max(8,Math.min(this.tier.wx-8,M+_*L)),Math.max(8,Math.min(this.tier.wz-8,F+f*L))]}setCursor(t,i,s){this.cursorX=t,this.cursorZ=i,this.cursorActive=s,this.hoverPreviewDmg=0}addCrater(t,i,s,l,n){this.pushCraterSnapshot();const c=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(t,i,s,l,c);const h=this.tier.wx/512;if(c===2){const x=[.09,.19,.3,.42,.55];for(let _=0;_<x.length;_++){const m=_*1.2566+(t+i)*.037+Math.sin(l+_)*.4,f=(28+_*12)*h,z=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(m)*f)),I=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(m)*f));this.pendingBolts.push({cx:z,cz:I,radius:(8+_%3*1.4)*h,fireAtS:l+x[_]})}}if(this.bloodSim){this.bloodSim.castBlast(t/h,i/h,s/h,c),this.drainBloodEvents(l),this.syncFromBloodWasm();return}for(const x of this.tacUnits)x.team===1&&x.hp>0&&Math.hypot(x.posX*h-t,x.posZ*h-i)<=s*1.4&&(x.hp=Math.max(0,x.hp-45),x.clipId=3,x.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const s=this.isMobileDevice?1:1.5,l=Math.min(window.devicePixelRatio||1,s),n=Math.max(64,Math.floor(t*l)),c=Math.max(64,Math.floor(i*l));if(n===this.texW&&c===this.texH)return;this.texW=n,this.texH=c,this.halfW=Math.max(32,n>>>1),this.halfH=Math.max(32,c>>>1),this.canvas.width=n,this.canvas.height=c,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[n,c,1],format:"rgba16float",usage:h}),!this.triHdrTex){const x=this.isMobileDevice?512:1024;this.triTexW=x,this.triTexH=x,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[n,c,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),s=this.bloomBTex.createView(),l=this.outTex.createView(),n=x=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:x}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=n(this.fluidABuf),this.fxBindGroupB=n(this.fluidBBuf);const c=(x,_,m)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:x}},{binding:2,resource:{buffer:_}},{binding:3,resource:{buffer:m}}]});this.fluidSeedBG=c(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:s},{binding:2,resource:l},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:l},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let s=0;s<i;s++){const l=this.craters[s];t[s*4+0]=l.cx,t[s*4+1]=l.cz,t[s*4+2]=l.radius,t[s*4+3]=l.isLightning?-Math.max(.01,l.bornTimeS):l.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const s=this.tier,l=s.id==="268m"?188:s.id==="1024"?148:s.id==="768"?116:84;if(this.bloodSim){const M=this.bloodSim.packGpuInstances(s.wx,s.wy,s.wz,l,t);return this.lastStampedVox=M.totalVox,this.lastStats.stampedVoxels=M.totalVox,M.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,M.view.buffer,M.view.byteOffset,M.view.byteLength),this.stampUniformU32[0]=M.count,this.stampUniformU32[1]=M.maxVox,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:M.count,maxVox:M.maxVox}}const n=s.wx>>>1,c=s.wz>>>1,h=s.wx/512,x=s.wy>=256?1:2,_=this.instancesBufCpu,m=this.instancesBufU32;let f=0,z=128,I=0;const w=(M,O,F,L,H,j,b,W)=>{if(f>=384)return;const J=f*8;_[J+0]=M|0,_[J+1]=O|0,_[J+2]=F|0,m[J+3]=L>>>0,m[J+4]=H>>>0,m[J+5]=j>>>0,m[J+6]=b>>>0,m[J+7]=W>>>0,b>z&&(z=b),I+=b,f++},q=(M,O,F,L,H,j,b,W)=>{const J=15+M%3*16+O%16;if(J>=i.assets.length)return;const st=i.assets[J];w(Math.round(L),H,Math.round(j),qa(b,W,0,0),1,st.voxelOffset,st.voxelCount,_o(F,0,0))},T=(M,O,F,L,H)=>{if(M>=i.assets.length)return;const j=i.assets[M],b=H>1?128|H:1;w(Math.round(O*h),0,Math.round(F*h),qa(L,b,j.originX,j.originZ),2,j.voxelOffset,j.voxelCount,0)},y=Math.floor(t*10);q(1,y,2,n,0,c,2,x),q(0,y+4,0,n-38*h,0,c-32*h,2,x),q(0,y+8,0,n+38*h,0,c-32*h,2,x),q(2,y+2,1,n-32*h,0,c+38*h,1,x),q(2,y+10,1,n+32*h,0,c+38*h,3,x),i.assets.length>=14&&(T(6,256,360,0,3),T(6,256,152,2,3),T(7,152,256,1,3),T(7,360,256,3,3),T(5,188,362,0,2),T(5,324,362,0,2),T(5,188,150,2,2),T(5,324,150,2,2),T(11,206,306,0,3),T(11,306,306,0,3),T(11,206,206,0,3),T(11,306,206,0,3),T(12,178,322,0,2),T(12,334,322,0,2),T(12,178,190,0,2),T(12,334,190,0,2),T(9,112,384,0,2),T(9,400,384,1,2),T(9,112,128,2,2),T(9,400,128,3,2),T(13,148,330,0,2),T(13,364,330,0,2));for(let M=0;M<this.tacUnits.length;M++){const O=this.tacUnits[M];if(O.hp<=0)continue;const F=O.clipId>=2?12:7.5,L=Math.floor(t*F+M*1.7)%16,H=M===this.selectedUnitIdx?2:O.team;q(M%3,L,H,O.posX*h,0,O.posZ*h,O.rot4,2)}const P=Math.min(40,Math.floor(l/3)),X=l-P;for(let M=0;M<l;M++){const O=M<P,H=(O?M:M-P)/(O?P:X)*Math.PI*2,j=O?(76+M%2*14)*h:(190+M%3*18)*h,b=n+Math.cos(H)*j,W=c+Math.sin(H)*j,J=M%7===0?2:M%2===0?0:1,V=Math.floor(t*(O?11:8)+M*1.3)%16;q(M%3,V,J,b,0,W,M%4,2)}return this.lastStampedVox=I,this.lastStats.stampedVoxels=I,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,f*32),this.stampUniformU32[0]=f,this.stampUniformU32[1]=z,this.stampUniformU32[2]=s.wx,this.stampUniformU32[3]=s.wy,this.stampUniformU32[4]=s.wx>>>3,this.stampUniformU32[5]=s.wy>>>3,this.stampUniformU32[6]=s.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:f,maxVox:z}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const m=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,m.buffer,m.byteOffset,m.byteLength);return}const s=i.wx*.5,l=i.wz*.5,n=i.wx/512,c=this.lightsBufCpu;let h=0;const x=(m,f,z,I,w,q,T,y)=>{const P=h*8;c[P+0]=m,c[P+1]=f,c[P+2]=z,c[P+3]=I,c[P+4]=w,c[P+5]=q,c[P+6]=T,c[P+7]=y,h++};x(s,130,l,145*n,1,.78,.25,1.55),x(s-36*n,95,l-36*n,95*n,.15,.92,1,1.35),x(s+36*n,95,l-36*n,95*n,.15,.92,1,1.35);const _=1.35+Math.sin(t*9)*.18;x(178*n,58,322*n,95*n,1,.44,.1,_),x(334*n,58,322*n,95*n,1,.44,.1,_),x(178*n,58,190*n,95*n,1,.44,.1,_),x(334*n,58,190*n,95*n,1,.44,.1,_);for(let m=0;m<9;m++){const f=t*(.65+m%3*.22)+m*.69813,z=(78+m%3*48)*n,I=s+Math.cos(f)*z,w=l+Math.sin(f)*z,q=64+Math.sin(t*2.5+m)*20,T=m%3===0?[.18,.92,1]:m%3===1?[.95,.25,1]:[1,.68,.15];x(I,q,w,85*n,T[0],T[1],T[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const s=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),l=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));s<=this.triTexW&&l<=this.triTexH||(this.triTexW=Math.max(this.triTexW,s),this.triTexH=Math.max(this.triTexH,l),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const l=Math.atan(Math.SQRT1_2),n=(t.yaw-Math.PI*.25)/(Math.PI*.5),c=Math.abs(n-Math.round(n));if(!(Math.abs(t.pitch-l)<.002&&c<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const x=Math.cos(t.pitch),_=Math.sin(t.pitch),m=Math.cos(t.yaw),f=Math.sin(t.yaw),z=-f,I=m,w=_*m,q=x,T=_*f,y=this.texW/Math.max(1,this.texH),P=t.orthoH*.5,X=P*y,M=Math.SQRT2,O=Math.sqrt(6),F=(t.camX*z+t.camZ*I)*M,L=(t.camX*w+t.camY*q+t.camZ*T)*O,H=X*M,j=P*O,b=Math.floor(F-H)-2,W=Math.ceil(F+H)+2,J=Math.floor(L-j)-2,st=Math.ceil(L+j)+2,V=Math.max(4,W-b),S=Math.max(4,st-J),B=this.texW*this.texH;return{active:V<=2048&&S<=2048&&V*S<B*.9,uCenter:F,vCenter:L,uHalf:H,vHalf:j,c0:b,r0:J,cols:V,rows:S}}writeUniforms(t,i,s,l,n,c,h,x,_){const m=this.tier,f=this.uniformF32,z=this.uniformU32,I=x!==void 0?x:this.fxPreset.mode,w=this.computeTriLattice(t,_);w.active&&this.ensureTriTexSize(w.cols,w.rows),this.lastTriActive=w.active,this.lastTriCols=w.cols,this.lastTriRows=w.rows,f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=i,f[9]=c,f[10]=h,f[11]=I,f[12]=l,f[13]=.65,f[14]=n,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,z[24]=m.wx,z[25]=m.wy,z[26]=m.wz,z[27]=m.wx>>>3,z[28]=m.wx>>>3,z[29]=m.wy>>>3,z[30]=m.wz>>>3,z[31]=0,f[32]=w.uCenter,f[33]=w.vCenter,f[34]=w.uHalf,f[35]=w.vHalf,f[36]=w.c0,f[37]=w.r0,f[38]=w.active?w.cols:0,f[39]=w.active?w.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const q=(y,P,X,M,O)=>{y[0]=X,y[1]=M,y[2]=this.mapIdx,y[3]=I,y[4]=this.pendingBurstX,y[5]=this.pendingBurstZ,y[6]=this.pendingBurstRad,y[7]=O,y[8]=m.wx,y[9]=m.wz,y[10]=i,y[11]=0,this.device.queue.writeBuffer(P,0,y.buffer,0,48)};this.fluidNeedsSeed&&q(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&q(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,s),this.pendingFluidBlastElem),q(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,s)*.25,0);const T=(y,P,X,M)=>{y[0]=i,y[1]=s,y[2]=this.weatherIdx,y[3]=I,y[4]=this.pendingBurstX,y[5]=this.pendingBurstZ,y[6]=this.pendingBurstRad,y[7]=this.craters.length,y[8]=M,y[9]=this.burstRingIdx%20,y[10]=this.pendingBurstRad<14?1024:3072,y[11]=0,P[12]=m.wx,P[13]=m.wy,P[14]=m.wz,P[15]=m.wx>>>3,P[16]=m.wx>>>3,P[17]=m.wy>>>3,P[18]=m.wz>>>3,P[19]=0,this.device.queue.writeBuffer(X,0,y.buffer,0,80)};return this.pendingBurstPhase>=0&&T(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),T(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:w.active,triCols:w.cols,triRows:w.rows}}renderFrame(t,i,s,l,n,c,h,x,_){if(this.fatalTriggered)return;const m=this.tier,f=this.stepTacticalUnits(s),z=this.fxPreset.mode>0?i:this.battleTimeS,I=f||this.fxPreset.mode>0?s:0,w=x||f||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,f&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const b=this.pendingBolts.findIndex(W=>this.battleTimeS>=W.fireAtS);if(b>=0){const W=this.pendingBolts.splice(b,1)[0];this.pushVisualCrater(W.cx,W.cz,W.radius,this.battleTimeS,2)}}if(w&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const b=m.wx/512,W=Math.floor(i*2.1),J=Math.abs(W)%6,st=J*1.0472+W*.53,V=(92+(J*37+W*19)%78)*b,S=Math.max(16,Math.min(m.wx-16,m.wx*.5+Math.cos(st)*V)),B=Math.max(16,Math.min(m.wz-16,m.wz*.5+Math.sin(st)*V));this.pushVisualCrater(S,B,8.5*b,i,2)}const q=this.pendingBurstPhase,T=this.fluidNeedsSeed,y=this.pendingFluidBlast,{triActive:P,triCols:X,triRows:M}=this.writeUniforms(t,z,I,l,n,c,h);q===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,w&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&I>0&&this.fluidActiveFrames--),this.buildAndUploadLights(z),this.buildAndUploadCraters();const{count:O,maxVox:F}=this.buildAndUploadInstances(z),L=_&&w&&!this.statsPending;L&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const H=this.device.createCommandEncoder();if(w){if(q>=0){const b=H.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesHarvestBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}if(T){const b=H.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidSeedBG),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip=1}else if(I>0){if(y){const b=H.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip^=1}for(let b=0;b<4;b++){const W=H.beginComputePass();W.setPipeline(this.fluidPipe),W.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),W.dispatchWorkgroups(32,32,1),W.end(),this.fluidFlip^=1}}{const b=H.beginComputePass();b.setPipeline(this.fxPipe),b.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),b.dispatchWorkgroups(m.wx>>>3,1,m.wz>>>3),b.end()}if(O>0&&F>0){const b=H.beginComputePass();b.setPipeline(this.stampPipe),b.setBindGroup(0,this.stampBindGroup),b.dispatchWorkgroups(F+127>>>7,O,1),b.end()}{const b=H.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}L&&H.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(P){const b=H.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderTriBindGroup),b.dispatchWorkgroups(X+7>>>3,M+7>>>3,1),b.end();const W=H.beginComputePass();W.setPipeline(this.triResolvePipe),W.setBindGroup(0,this.triResolveBindGroup),W.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),W.end()}else{const b=H.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderBindGroup),b.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),b.end()}{const b=H.beginComputePass();b.setPipeline(this.bloomHPipe),b.setBindGroup(0,this.bloomHBindGroup),b.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),b.end();const W=H.beginComputePass();W.setPipeline(this.bloomVPipe),W.setBindGroup(0,this.bloomVBindGroup),W.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),W.end();const J=H.beginComputePass();J.setPipeline(this.postPipe),J.setBindGroup(0,this.postBindGroup),J.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),J.end()}let j;try{j=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(b){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${b}`):this.reconfigureContext();return}{const b=H.beginRenderPass({colorAttachments:[{view:j,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});b.setPipeline(this.blitPipe),b.setBindGroup(0,this.blitBindGroup),b.draw(3),b.end()}this.device.queue.submit([H.finish()]),L&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const b=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=b[0],this.lastStats.fxVoxels=b[1],this.lastStats.activeBricks=b[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,s=this.fxPresetIdx;this.fxPresetIdx=0;const l=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const c=this.tier,h=Math.atan(Math.SQRT1_2),x={camX:c.wx*.5,camY:c.wy>=256?85:50,camZ:c.wz*.5,orthoH:c.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(c.wx*.36,c.wz*.62,24,.9),this.addCrater(c.wx*.66,c.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:_,maxVox:m}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(x,1.4,.016,c.wx*.5,c.wz*.5,c.wx*.25,1,1,!1);{const L=this.device.createCommandEncoder(),H=L.beginComputePass();H.setPipeline(this.fluidPipe),H.setBindGroup(0,this.fluidSeedBG),H.dispatchWorkgroups(32,32,1),H.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const j=L.beginComputePass();if(j.setPipeline(this.fxPipe),j.setBindGroup(0,this.fxBindGroupB),j.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),j.end(),_>0){const W=L.beginComputePass();W.setPipeline(this.stampPipe),W.setBindGroup(0,this.stampBindGroup),W.dispatchWorkgroups(m+127>>>7,_,1),W.end()}const b=L.beginComputePass();if(b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end(),L.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([L.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const W=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=W[0],this.lastStats.fxVoxels=W[1],this.lastStats.activeBricks=W[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(L,H,j,b=.48)=>{const W={...x,orthoH:c.wx*b};for(let st=0;st<3;st++){const V=this.writeUniforms(W,1+st*.016,.016,c.wx*.5,c.wz*.5,60+st*12,1,1,j),S=this.device.createCommandEncoder();if(L&1){const B=S.beginComputePass();B.setPipeline(this.fluidPipe),B.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),B.dispatchWorkgroups(32,32,1),B.end(),this.fluidFlip^=1;const R=S.beginComputePass();R.setPipeline(this.fxPipe),R.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),R.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),R.end()}if(L&2&&_>0){const B=S.beginComputePass();B.setPipeline(this.stampPipe),B.setBindGroup(0,this.stampBindGroup),B.dispatchWorkgroups(m+127>>>7,_,1),B.end()}if(L&4){const B=S.beginComputePass();B.setPipeline(this.particlesPipe),B.setBindGroup(0,this.particlesStepBindGroup),B.dispatchWorkgroups(512,1,1),B.end()}if(L&8)if(V.triActive){const B=S.beginComputePass();B.setPipeline(this.renderPipe),B.setBindGroup(0,this.renderTriBindGroup),B.dispatchWorkgroups(V.triCols+7>>>3,V.triRows+7>>>3,1),B.end();const R=S.beginComputePass();R.setPipeline(this.triResolvePipe),R.setBindGroup(0,this.triResolveBindGroup),R.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),R.end()}else{const B=S.beginComputePass();B.setPipeline(this.renderPipe),B.setBindGroup(0,this.renderBindGroup),B.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),B.end()}if(L&16){const B=S.beginComputePass();B.setPipeline(this.bloomHPipe),B.setBindGroup(0,this.bloomHBindGroup),B.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),B.end();const R=S.beginComputePass();R.setPipeline(this.bloomVPipe),R.setBindGroup(0,this.bloomVBindGroup),R.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),R.end();const C=S.beginComputePass();C.setPipeline(this.postPipe),C.setBindGroup(0,this.postBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}this.device.queue.submit([S.finish()]),await this.device.queue.onSubmittedWorkDone()}const J=[];for(let st=0;st<H;st++){const V=st%30/30,S=this.writeUniforms(W,1+st*.016,.016,c.wx*.5,c.wz*.5,25+V*c.wx*.42,1,1,j),B=performance.now(),R=this.device.createCommandEncoder();if(L&1){const C=R.beginComputePass();C.setPipeline(this.fluidPipe),C.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),C.dispatchWorkgroups(32,32,1),C.end(),this.fluidFlip^=1;const et=R.beginComputePass();et.setPipeline(this.fxPipe),et.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),et.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),et.end()}if(L&2&&_>0){const C=R.beginComputePass();C.setPipeline(this.stampPipe),C.setBindGroup(0,this.stampBindGroup),C.dispatchWorkgroups(m+127>>>7,_,1),C.end()}if(L&4){const C=R.beginComputePass();C.setPipeline(this.particlesPipe),C.setBindGroup(0,this.particlesStepBindGroup),C.dispatchWorkgroups(512,1,1),C.end()}if(L&8)if(S.triActive){const C=R.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderTriBindGroup),C.dispatchWorkgroups(S.triCols+7>>>3,S.triRows+7>>>3,1),C.end();const et=R.beginComputePass();et.setPipeline(this.triResolvePipe),et.setBindGroup(0,this.triResolveBindGroup),et.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),et.end()}else{const C=R.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderBindGroup),C.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),C.end()}if(L&16){const C=R.beginComputePass();C.setPipeline(this.bloomHPipe),C.setBindGroup(0,this.bloomHBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const et=R.beginComputePass();et.setPipeline(this.bloomVPipe),et.setBindGroup(0,this.bloomVBindGroup),et.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),et.end();const bt=R.beginComputePass();bt.setPipeline(this.postPipe),bt.setBindGroup(0,this.postBindGroup),bt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),bt.end()}this.device.queue.submit([R.finish()]),await this.device.queue.onSubmittedWorkDone(),J.push(performance.now()-B)}return J.sort((st,V)=>st-V),J[Math.floor(J.length/2)]},z=await f(1,14,!1),I=await f(2,14,!1),w=await f(4,14,!1),q=await f(8,14,!1),T=await f(8,14,!0),y=await f(16,14,!1),P=await f(31,18,!0),X=(this.lastStats.solidVoxels/1e6).toFixed(1),M=(this.lastStats.stampedVoxels/1e6).toFixed(2),O=this.lastTriActive?`Tri=${T.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",F=`${c.wx}×${c.wy}×${c.wz} (${X}M+${M}M, ${c.vramMiB}MiB): FX=${z.toFixed(2)} St=${I.toFixed(2)} Pt=${w.toFixed(2)} RnPx=${q.toFixed(2)} ${O} Bl=${y.toFixed(2)} Full=${P.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,P))} fps)`;l.push(F),console.log("[webgpu-bench]",F),t(l.join(`
`))}return this.setTier(i),this.fxPresetIdx=s,l.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};o($t,"lastInitError","");let qi=$t;const Ya=new U(.3,.8,.55).normalize(),xo=new U(.8,.45,-.25).normalize();function Xa($,t){let i=($-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function go(){const $=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),s=document.getElementById("camera-dock"),l=document.getElementById("stats"),n=document.getElementById("pill-fps"),c=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),x=document.getElementById("inspect-banner"),_=document.getElementById("inspect-frame"),m=document.getElementById("action-clock"),f=document.getElementById("time-badge"),z=document.getElementById("move-badge"),I=document.getElementById("stam-text"),w=document.getElementById("stam-bar-fill"),q=document.getElementById("round-label"),T=document.getElementById("turn-time-text"),y=document.getElementById("turn-bar-fill"),P=document.getElementById("cast-bar-wrap"),X=document.getElementById("cast-label"),M=document.getElementById("cast-time-text"),O=document.getElementById("cast-bar-fill"),F=[0,1,2].map(e=>document.getElementById(`sand-${e}`)),L=document.getElementById("btn-rewind-sand"),H=document.getElementById("btn-fast-fwd"),j=document.getElementById("party-bar"),b=document.getElementById("compass"),W=document.getElementById("compass-needle"),J=document.getElementById("compass-pitch"),st=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),V=["N","E","S","W"],S=document.getElementById("gpu-canvas"),B=new URLSearchParams(window.location.search),R=B.get("scene"),C=B.get("mode"),et=B.get("tier"),bt=B.get("fx"),Z=R!=="mega";$.textContent=Z?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const r=Z?null:await qi.tryCreate(S);r&&(et&&r.setTierById(et),bt&&r.setFxPreset(bt));const rr=performance.now(),mt=await qr(Z?"./courtyard_3d.bin":"./hero_3d.bin"),Gt=Z?null:await Xr("./hero_2d.bin"),or=performance.now()-rr;$.textContent="Baking static shadows and 8-light atlas…";const ta=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let Yi=qi.lastInitError;const lt=new Hr({antialias:!1,powerPreference:"high-performance"});lt.setPixelRatio(Math.min(window.devicePixelRatio||1,ta?1.5:2)),lt.setSize(window.innerWidth,window.innerHeight),lt.outputColorSpace=Wr,lt.autoClear=!1,document.body.appendChild(lt.domElement);const Ht=lt.getContext(),ea=Ht.getExtension("WEBGL_debug_renderer_info"),nr=String(ea?Ht.getParameter(ea.UNMASKED_RENDERER_WEBGL):Ht.getParameter(Ht.RENDERER)),pt=mt.meta,ce=new U(...pt.scene_min),ue=new U(...pt.scene_max),ui=new U().addVectors(ce,ue).multiplyScalar(.5),Xi=Math.max(40,Math.floor((ue.x-ce.x)/40)*40),Zi=Math.max(40,Math.floor((ue.z-ce.z)/40)*40),di=Z?1:4,fi=[];for(let e=0;e<di;e++)for(let a=0;a<di;a++)fi.push([a,e,a*Xi,e*Zi]);const ji=fi.map(([,,e,a])=>[e,a]);let it=Z?1:2;const Ki=(e=it)=>Z?ue.clone():new U(ue.x+Xi*(e-1),ue.y,ue.z+Zi*(e-1)),Qi=(e=it)=>new U().addVectors(ce,Ki(e)).multiplyScalar(.5),Jt=ce.clone(),ia=Ki(2);Qi(2);const sa=Z?pt.lights.map(e=>({...e,pos:[...e.pos]})):pt.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const u=ji[a%4];return{...e,pos:[e.pos[0]+u[0],e.pos[1],e.pos[2]+u[1]],radius:e.radius*1.15}}),vt=new Zr(Jt,ia,Ya),aa=Array.from({length:8},()=>new Da(0,0,0,1)),ra=Array.from({length:8},()=>new Da(0,0,0,0)),hi={uAmbient:{value:Z?.22:.2},uFillDir:{value:xo},uFillColor:{value:new U(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Ya},uKeyColor:{value:new U(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:Z?.85:1.1},uKeyViewMat:{value:vt.keyViewMat},uKeyOrthoSize:{value:vt.keyOrthoSize},uKeyStaticTex:{value:vt.keyStaticRT.texture},uKeyDynTex:{value:vt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:aa},uLightColor:{value:ra},uPlBias:{value:1.15},uPlStaticAtlas:{value:vt.plStaticAtlasRT.texture},uPlDynAtlas:{value:vt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function oa(){return it>1?sa:pt.lights}function na(e){const a=oa();for(let u=0;u<Math.min(8,a.length);u++){const g=a[u],v=.86+.1*Math.sin(e*9+u*1.7)+.06*Math.sin(e*23+u);aa[u].set(g.pos[0],g.pos[1],g.pos[2],g.radius),ra[u].set(g.color[0],g.color[1],g.color[2],g.intensity*v)}}na(0);const Te=new Fe,te=new Fe,Ji=new Fe,pi=new Fe,ts=new Fe,es=e=>new Me({glslVersion:ke,vertexShader:Dr,fragmentShader:er,uniforms:{...hi,uStride:{value:e}},side:js}),Ne=es(1),is=es(2),ss=es(4),mi=new Be,qe=new Be,Ye=new Be;qe.visible=!1,Ye.visible=!1,Te.add(mi),Te.add(qe),Te.add(Ye);const la=[];for(let e=0;e<fi.length;e++){const[a,u,g,v]=fi[e],d=new Be,p=new Be,k=new Be;d.position.set(g,0,v),p.position.set(g,0,v),k.position.set(g,0,v),d.matrixAutoUpdate=!1,d.updateMatrix(),p.matrixAutoUpdate=!1,p.updateMatrix(),k.matrixAutoUpdate=!1,k.updateMatrix(),mi.add(d),qe.add(p),Ye.add(k),la.push({gx:a,gz:u,q1:d,q2:p,q4:k});for(const G of mt.static1x){const E=new gt(G.geometry,Ne);if(E.position.set(G.origin[0],G.origin[1],G.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),d.add(E),a<2&&u<2){const N=new gt(G.geometry,vt.orthoMat1x);N.position.set(G.origin[0]+g,G.origin[1],G.origin[2]+v),N.matrixAutoUpdate=!1,N.updateMatrix(),Ji.add(N)}}for(const G of mt.static2x){const E=new gt(G.geometry,is);E.position.set(G.origin[0],G.origin[1],G.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),p.add(E)}for(const G of mt.static4x){const E=new gt(G.geometry,ss);E.position.set(G.origin[0],G.origin[1],G.origin[2]),E.matrixAutoUpdate=!1,E.updateMatrix(),k.add(E)}}vt.bakeStatic(lt,Ji,sa,1),Ji.clear();const Ie=new U(...pt.lights[0].pos),ca=pt.lights[0].radius+40,_i=[];for(const e of pt.spots_100)_i.push([e[0],e[1],e[2]]);if(!Z)for(let e=0;e<900;e++){const a=pt.spots_100[e%pt.spots_100.length],u=e<100?1+e%3:e%ji.length,[g,v]=ji[u],d=e>=100?(e*37%19-9)*2:0,p=e>=100?(e*53%19-9)*2:0;_i.push([a[0]+g+d,a[1],a[2]+v+p])}const Vt=[];for(let e=0;e<_i.length;e++){const a=_i[e],u=e%mt.knights1x.length,g=new U(a[0],a[1],a[2]),v=g.distanceTo(Ie)<=ca,d=new gt(mt.knights1x[u][0],Ne);d.position.copy(g),d.matrixAutoUpdate=!1,d.updateMatrix(),te.add(d);const p=new gt(mt.knights1x[u][0],vt.orthoMat1x);p.position.copy(g),p.matrixAutoUpdate=!1,p.updateMatrix(),pi.add(p);const k=new gt(mt.knights1x[u][0],vt.pointMat1x);k.position.copy(g),k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=v,ts.add(k),Vt.push({main:d,key:p,pl:k,arch:u,phase:e*.137,nearFire:v,spot:a})}const Re=[];if(pt.sculpted_chars&&mt.sculpted.length>0){const e=[];for(let a=0;a<pt.sculpted_chars.length;a++){const u=pt.sculpted_chars[a];e.push({archIdx:a,pos:u.pos,hover:u.id==="spectral_steed",label:u.label})}if(pt.extra_sculpted)for(const a of pt.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const u=mt.sculpted[a.archIdx];if(!u)continue;const g=new U(...a.pos),v=g.distanceTo(Ie)<=ca+40,d=new gt(u.g1x,Ne);d.position.copy(g),d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.updateMatrix(),te.add(d);const p=new gt(u.g1x,vt.orthoMat1x);p.position.copy(g),p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),pi.add(p);const k=new gt(u.g1x,vt.pointMat1x);k.position.copy(g),k.frustumCulled=!1,k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=v,ts.add(k),Re.push({main:d,key:p,pl:k,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const de=new U;for(const e of pt.hero_spots)de.x+=e[0],de.y+=e[1]+.55*pt.kh,de.z+=e[2];de.divideScalar(pt.hero_spots.length);const Ae=Kr(de,Ie,hi);te.add(Ae.group),pi.add(Ae.shadowGroup);const as=ar();function rs(e,a,u,g,v,d,p,k,G,E,N){const tt=new Qs;tt.setAttribute("position",new kt(as.position,3)),tt.setAttribute("aFaceId",new kt(as.faceId,1)),tt.setIndex(new kt(as.index,1));const ct=new Float32Array(e*4),rt=new Float32Array(e*4);let Q=N;const K=()=>(Q=Q*1664525+1013904223>>>0,Q/4294967296);for(let at=0;at<e;at++)ct[at*4]=K()*u.x,ct[at*4+1]=K()*u.y,ct[at*4+2]=K()*u.z,ct[at*4+3]=K(),rt[at*4]=k[0],rt[at*4+1]=k[1],rt[at*4+2]=k[2],rt[at*4+3]=G+K()*(E-G);tt.setAttribute("aSeed",new Ve(ct,4)),tt.setAttribute("aColor",new Ve(rt,4)),tt.instanceCount=e;const ot=new U(v,d,p),wt=new Me({glslVersion:ke,vertexShader:$r,fragmentShader:Or,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:u},uVelocity:{value:g},uVoxSize:{value:ot.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:js}),nt=new gt(tt,wt);return nt.frustumCulled=!1,{mesh:nt,mat:wt,geo:tt,baseSize:ot}}const os=Xi*2+80,ns=Zi*2+80,Nt=rs(24e3,new U(Jt.x-20,Jt.y,Jt.z-20),new U(os,440,ns),new U(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),qt=rs(24e3,new U(Jt.x-20,Jt.y,Jt.z-20),new U(os,440,ns),new U(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Yt=rs(1e4,new U(Jt.x-40,ia.y+40,Jt.z-40),new U(os,36,ns),new U(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);te.add(Nt.mesh),te.add(qt.mesh),te.add(Yt.mesh);const Et=new jr,xi=new Fe,lr=new ci(-1,1,1,-1,-1,1),ua={value:new Qt(0,0)},da={value:.234},fa={value:new Qt(window.innerWidth,window.innerHeight)},ha=e=>new Me({glslVersion:ke,vertexShader:Nr,fragmentShader:Vr,uniforms:{...hi,uInstOffset:{value:e},uPanPx:ua,uScale:da,uViewport:fa},depthTest:!1,depthWrite:!1,side:Vi}),pa=ha(new U(0,0,0));let Ge=null,ee=null;const Xe=[];if(Gt){Ge=new gt(Gt.heroStatic,pa),Ge.frustumCulled=!1,Ge.renderOrder=0,xi.add(Ge),ee=new gt(Gt.fullStatic,pa),ee.frustumCulled=!1,ee.visible=!1,ee.renderOrder=0,xi.add(ee);for(let e=0;e<pt.spots_100.length;e++){const a=pt.spots_100[e],u=e%Gt.knights.length,g=ha(new U(a[0],a[1],a[2])),v=new gt(Gt.knights[u][0],g);v.frustumCulled=!1;const d=a[0]+a[1]+a[2];v.renderOrder=10+d,xi.add(v),Xe.push({mesh:v,mat:g,arch:u,phase:e*.137,spot:a,depth:d})}}let gi=0,ls=0;function cr(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],u=a[gi%a.length];gi++;const g=new U(Ie.x+u[0],Ie.y-1,Ie.z+u[1]),v=11;let d=0;const p=(k,G)=>{for(const E of k){const N=E.origin[0],tt=E.origin[1],ct=E.origin[2],rt=16*G;if(g.x+v<N||g.x-v>N+rt||g.y+v<tt||g.y-v>tt+rt||g.z+v<ct||g.z-v>ct+rt)continue;const Q=E.geometry.getAttribute("aPos"),K=E.geometry.getAttribute("aColor"),ot=Q.array,wt=K.array;let nt=!1;for(let at=0;at<Q.count;at++){const Zt=N+ot[at*3]*G,we=tt+ot[at*3+1]*G,Tt=ct+ot[at*3+2]*G,Ct=Zt-g.x,ne=we-g.y,si=Tt-g.z,ai=Math.hypot(Ct,ne*.7,si);if(ai<v){const Os=Math.round((1-ai/v)*6.5/G);ot[at*3+1]=Math.max(0,ot[at*3+1]-Os);const At=Math.max(0,1-ai/(v*.55));wt[at*3]=Math.min(255,Math.round(wt[at*3]*.25+At*185)),wt[at*3+1]=Math.min(255,Math.round(wt[at*3+1]*.22+At*65)),wt[at*3+2]=Math.round(wt[at*3+2]*.2),nt=!0}}nt&&(Q.needsUpdate=!0,K.needsUpdate=!0,d++)}};p(mt.static1x,1),p(mt.static2x,2),p(mt.static4x,4),ls=performance.now()-e,Ae.triggerExplosion(new U(g.x,g.y+5,g.z)),Et.invalidateCache(),console.log(`[crater] Carved ${d} chunks in ${ls.toFixed(2)} ms`)}const cs=Z?125:pt.kh*Math.sqrt(2/3)/.3,us=Z?285:520,ma=()=>Z?430:520*Math.max(2,it),ur=()=>Z?680:760*Math.max(2,it),dr=Z?950:2100,Bt=new ci(-100,100,100,-100,10,6400);let D=!Z&&r&&C!=="tri2d"&&C!=="3d"&&C!=="2d"?"gpu":C==="3d"?"3d":C==="2d"&&Gt?"2d":"tri2d";const Ee=Math.atan(1/Math.SQRT2),A={camX:r?r.tier.wx*.5:256,camY:r?r.tier.wy>=256?48:38:48,camZ:r?r.tier.wz*.5:256,orthoH:r?r.tier.wx*.36:184,yaw:Math.PI*.25,pitch:Ee};let Ut=!0,ie=0,fe=!1,Se=!1,_a=Math.PI*.25,ds=0,fs=Ee,bi=Math.PI*.25,Ue=1,xa=.34;function he(e,a=.34){ie=(e%4+4)%4,bi=Math.PI*.25+ie*(Math.PI*.5),_a=A.yaw,ds=Xa(bi,A.yaw),fs=A.pitch,Math.abs(ds)<.002&&Math.abs(A.pitch-Ee)<.002?(A.yaw=bi,A.pitch=Ee,fe=!1,Se=!1,Ue=1,Lt(!1)):(fe=!0,Se=!0,Ue=0,xa=a,Lt(!0,`Snapping to ${V[ie]} (${ie*90}°) locked isometric…`))}let pe=A.orthoH,vi=A.camX,wi=A.camZ,se=1.4,Ze=0,ut=!1;function ga(){if(!r)return;const e=r.tier;A.camX=e.wx*.5,A.camY=e.wy>=256?48:38,A.camZ=e.wz*.5,A.orthoH=e.wx*.36,pe=A.orthoH,vi=A.camX,wi=A.camZ,se=1.1,ut=!0}let ae=!ta,je=!1,me=!Z,_t=Z?Vt.length:100,_e=8,Rt="auto",Mt=Z?0:2,Pt=Z?"wide":"hero",Ke=!0;const Ce=Math.atan(1/Math.SQRT2),fr=.16,hr=1.44;let xt=0,Ft=0,It=Ce,xe=!1,re=!1,ba=0,hs=0,ps=Ce,yi=0,Le=1,va=.34;const zi=Z?us:cs,Qe=new U(ui.x,ce.y+60,ui.z),Bi=Z?Qe:de;let dt=zi,Wt=zi;const yt=Bi.clone(),Dt=Bi.clone();let ge=!1,oe=1,wa=.44,ms=zi,Mi=zi;const ya=Bi.clone(),ki=Bi.clone();let Xt=12,He=8,be="",We={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},Pe=!1,ft=0;const Si=new Oi(.24,.34,.56);function pr(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),u=Math.min(410,640*a),g=u*.74,v=Math.min(820,1260*a),d=v*.78;return{b1Lo:g,b1Hi:u,b2Lo:d,b2Hi:v}}function De(){return Rt==="1x"?1:Rt==="2x"?2:Rt==="4x"?4:ft<.5?1:ft<1.5?2:4}function za(e,a){mi.visible=e===1,qe.visible=e===2,Ye.visible=e===4;const u=e===4?ss:e===2?is:Ne,g=e===4?vt.orthoMat4x:e===2?vt.orthoMat2x:vt.orthoMat1x,v=it>1?_t:Math.min(_t,100);for(let d=0;d<v;d++){const p=Vt[d],k=e===4?mt.knights4x[p.arch]:e===2?mt.knights2x[p.arch]:mt.knights1x[p.arch],G=Math.floor(((a/1.6+p.phase)%1+1)%1*k.length)%k.length,E=k[G];p.main.geometry=E,p.main.material=u,p.key.geometry=E,p.key.material=g,p.nearFire&&(p.pl.geometry=E);const N=e>1?Math.round(p.spot[0]/e)*e:p.spot[0],tt=e>1?Math.round(p.spot[1]/e)*e:p.spot[1],ct=e>1?Math.round(p.spot[2]/e)*e:p.spot[2];(p.main.position.x!==N||p.main.position.y!==tt||p.main.position.z!==ct)&&(p.main.position.set(N,tt,ct),p.main.updateMatrix(),p.key.position.set(N,tt,ct),p.key.updateMatrix(),p.pl.position.set(N,tt,ct),p.pl.updateMatrix())}for(const d of Re){const p=mt.sculpted[d.archIdx],k=e===4?p.g4x:e===2?p.g2x:p.g1x;d.main.geometry=k,d.main.material=u,d.key.geometry=k,d.key.material=g,d.pl.visible&&(d.pl.geometry=k);const G=d.hover?Math.round(Math.sin(a*2.2)*2)*e:0,E=e>1?Math.round(d.spot[0]/e)*e:d.spot[0],N=(e>1?Math.round(d.spot[1]/e)*e:d.spot[1])+G,tt=e>1?Math.round(d.spot[2]/e)*e:d.spot[2];(d.main.position.x!==E||d.main.position.y!==N||d.main.position.z!==tt)&&(d.main.position.set(E,N,tt),d.main.updateMatrix(),d.key.position.set(E,N,tt),d.key.updateMatrix(),d.pl.position.set(E,N,tt),d.pl.updateMatrix())}Ae.update(a,0,e),Ba(e)}function Ba(e){const a=Math.max(1,dt/160),u=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),g=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),v=Math.max(.25,Math.min(1,Math.pow(a,-.55))),d=e>=4?1:qt.baseSize.y;Nt.mat.uniforms.uVoxSize.value.set(Nt.baseSize.x*e,Nt.baseSize.y*e,Nt.baseSize.z*e),qt.mat.uniforms.uVoxSize.value.set(qt.baseSize.x*e,d*e,qt.baseSize.z*e),Yt.mat.uniforms.uVoxSize.value.set(Yt.baseSize.x*e,Yt.baseSize.y*e,Yt.baseSize.z*e),Nt.mat.uniforms.uAlphaScale.value=g,qt.mat.uniforms.uAlphaScale.value=u,Yt.mat.uniforms.uAlphaScale.value=v;const p=(Z?.35:1)*(e>=4?.55:e>=2?.78:1);Nt.geo.instanceCount=Math.round((Mt===3?16e3:8e3)*p),qt.geo.instanceCount=Math.round((Mt===3?16e3:1e4)*p),Yt.geo.instanceCount=Math.round((Mt===3?8e3:3500)*p)}function zt(){const e=D==="gpu"&&r!==null;S.style.display=e?"block":"none",lt.domElement.style.display=e?"none":"block",m.style.display=e?"flex":"none",j.style.display=e?"flex":"none",e&&r&&(r.resize(window.innerWidth,window.innerHeight),r.reconfigureContext());const a=De();mi.visible=a===1,qe.visible=a===2,Ye.visible=a===4;for(const v of la){const d=v.gx<it&&v.gz<it;v.q1.visible=d,v.q2.visible=d,v.q4.visible=d}hi.uLightCount.value=_e,Ae.setVisible(me),Et.quadMat.uniforms.uGridLine.value=je?.55:0;const u=it>1?_t:Math.min(_t,Math.min(100,Vt.length));for(let v=0;v<Vt.length;v++){const d=v<u,p=Vt[v];p.main.visible=d,p.key.visible=d,p.pl.visible=d&&p.nearFire;const k=a>1?Math.round(p.spot[0]/a)*a:p.spot[0],G=a>1?Math.round(p.spot[1]/a)*a:p.spot[1],E=a>1?Math.round(p.spot[2]/a)*a:p.spot[2];(p.main.position.x!==k||p.main.position.y!==G||p.main.position.z!==E)&&(p.main.position.set(k,G,E),p.main.updateMatrix(),p.key.position.set(k,G,E),p.key.updateMatrix(),p.pl.position.set(k,G,E),p.pl.updateMatrix()),v<Xe.length&&(Xe[v].mesh.visible=v<Math.min(_t,100))}for(const v of Re){const d=a>1?Math.round(v.spot[0]/a)*a:v.spot[0],p=a>1?Math.round(v.spot[1]/a)*a:v.spot[1],k=a>1?Math.round(v.spot[2]/a)*a:v.spot[2];!v.hover&&(v.main.position.x!==d||v.main.position.y!==p||v.main.position.z!==k)&&(v.main.position.set(d,p,k),v.main.updateMatrix(),v.key.position.set(d,p,k),v.key.updateMatrix(),v.pl.position.set(d,p,k),v.pl.updateMatrix())}Nt.mesh.visible=Mt===1||Mt===3,qt.mesh.visible=Mt===2||Mt===3,Yt.mesh.visible=Mt>0;const g=Z?.35:1;if(Nt.geo.instanceCount=Math.round((Mt===3?16e3:8e3)*g),qt.geo.instanceCount=Math.round((Mt===3?16e3:1e4)*g),Yt.geo.instanceCount=Math.round((Mt===3?8e3:3500)*g),Ge&&ee){const v=dt>230||Pt!=="hero";Ge.visible=!v,ee.visible=v}}function mr(){const e=window.innerWidth,a=window.innerHeight,u=e/Math.max(1,a),g=dt*.5,v=g*u;Bt.left=-v,Bt.right=v,Bt.top=g,Bt.bottom=-g,Bt.updateProjectionMatrix();const d=Math.cos(It),p=Math.sin(It),k=Math.PI*.25-Ft,G=new U(Math.cos(k)*d,p,Math.sin(k)*d);Bt.position.copy(yt).addScaledVector(G,dr),Bt.up.set(0,1,0),Bt.lookAt(yt),Bt.updateMatrixWorld(!0),fa.value.set(e,a);const E=yt.x-yt.z,N=-yt.x+2*yt.y-yt.z;ua.value.set(-E*17.320508,-N*10);const tt=a*Math.sqrt(2/3)/(dt*20);da.value=tt}function _r(e){const a=D==="2d"?1:De(),u=a===4?ss:a===2?is:Ne,g=a===4?vt.orthoMat4x:a===2?vt.orthoMat2x:vt.orthoMat1x,v=it>1?_t:Math.min(_t,Vt.length);for(let d=0;d<v;d++){const p=Vt[d],k=a===4?mt.knights4x[p.arch]:a===2?mt.knights2x[p.arch]:mt.knights1x[p.arch],G=Math.floor(((e/1.6+p.phase)%1+1)%1*k.length)%k.length,E=k[G];if(p.main.geometry=E,p.main.material=u,p.key.geometry=E,p.key.material=g,p.nearFire&&(p.pl.geometry=E),Gt&&d<Xe.length){const N=Xe[d];N.mesh.geometry=Gt.knights[N.arch][G]}}for(const d of Re){const p=mt.sculpted[d.archIdx],k=a===4?p.g4x:a===2?p.g2x:p.g1x;if(d.main.geometry=k,d.main.material=u,d.key.geometry=k,d.key.material=g,d.pl.visible&&(d.pl.geometry=k),d.hover){const G=Math.round(Math.sin(e*2.2)*2)*a,E=a>1?Math.round(d.spot[0]/a)*a:d.spot[0],N=(a>1?Math.round(d.spot[1]/a)*a:d.spot[1])+G,tt=a>1?Math.round(d.spot[2]/a)*a:d.spot[2];d.main.position.y!==N&&(d.main.position.set(E,N,tt),d.main.updateMatrix(),d.key.position.set(E,N,tt),d.key.updateMatrix(),d.pl.position.set(E,N,tt),d.pl.updateMatrix())}}}function _s(e,a,u,g=!0){const v=D==="2d"?1:De();u||(_r(e),na(e),Ae.update(e,a,v),Nt.mat.uniforms.uTime.value=e,qt.mat.uniforms.uTime.value=e,Yt.mat.uniforms.uTime.value=e),Ba(v),mr(),u||vt.updateDynamic(lt,pi,ts,oa()[0],v);const d=window.innerWidth,p=window.innerHeight,k=d/Math.max(1,p);if(D==="tri2d"&&!u){const G=Rt==="auto"&&ft>.005&&ft<.995,E=Rt==="auto"&&ft>1.005&&ft<1.995;if(G||E){const N=G?1:2,tt=G?2:4,ct=G?ft:ft-1;We=Et.renderBlended(lt,Bt,yt,dt,k,xt,Te,te,Si,N,tt,ct,rt=>za(rt,e),d,p),za(v,e)}else{const N=Et.configureForCamera(Bt,yt,dt,k,xt,v)+`|L${_e}|D${gi}|W${it}`;We=Et.render(lt,Ht,Te,te,Si,N,ae&&g,d,p)}}else D==="2d"&&!u?(lt.setRenderTarget(null),lt.setScissorTest(!1),lt.setViewport(0,0,d,p),lt.setClearColor(Si,1),lt.clear(!0,!0,!1),lt.render(xi,lr)):(lt.setRenderTarget(null),lt.setScissorTest(!1),lt.setViewport(0,0,d,p),lt.setClearColor(Si,1),lt.clear(!0,!0,!1),lt.render(Te,Bt),lt.render(te,Bt))}let Je=!1;async function xs(){if(Je)return;if(Je=!0,D==="gpu"&&r){l.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{be=await r.runCeilingBench(d=>{be=d,l.textContent=`Running WebGPU Compute Ceiling Bench…
${d}`})}finally{Je=!1}return}const e={renderMode:D,useTriCache:ae,showProps:me,nKnights:_t,nLights:_e,lodMode:Rt,worldGrid:it,weatherIdx:Mt,viewPreset:Pt,camSize:dt,yaw:Ft,pitch:It,angleIdx:xt,lodPos:ft,tgt:yt.clone()},a=Z?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],g=[Z?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],v=new Uint8Array(4);for(const d of a){D=d.mode,ae=d.cache,it=d.grid,me=!Z,_t=d.knights,_e=d.lights,Rt=d.lod,ft=d.lod==="4x"?2:d.lod==="2x"?1:0,Mt=d.weather,Pt=d.view,xt=0,Ft=0,It=Ce,dt=d.view==="mega"?ma():d.view==="wide"?us:cs,yt.copy(d.view==="mega"?it>1?Qi(it):Qe:d.view==="wide"?Z?Qe:ui:de),Et.invalidateCache(),zt();for(let N=0;N<10;N++)_s(Xt+N*.016,.016,!1),Ht.readPixels(0,0,1,1,Ht.RGBA,Ht.UNSIGNED_BYTE,v),await new Promise(tt=>requestAnimationFrame(tt));const p=[];for(let N=0;N<30;N++){const tt=performance.now();_s(Xt+N*.016,.016,!1),Ht.readPixels(0,0,1,1,Ht.RGBA,Ht.UNSIGNED_BYTE,v),p.push(performance.now()-tt),await new Promise(ct=>requestAnimationFrame(ct))}p.sort((N,tt)=>N-tt);const k=p[Math.floor(p.length/2)],G=p[Math.floor(p.length*.95)],E=`${d.name.padEnd(20)} med=${k.toFixed(2)} ms  p95=${G.toFixed(2)} ms  (${(1e3/Math.max(.01,k)).toFixed(0)} fps)`;g.push(E),console.log("[web-bench]",E),be=g.join(`
`),l.textContent=`Running benchmark (${g.length-1}/${a.length})...
${be}`}D=e.renderMode,ae=e.useTriCache,it=e.worldGrid,me=e.showProps,_t=e.nKnights,_e=e.nLights,Rt=e.lodMode,ft=e.lodPos,Mt=e.weatherIdx,Pt=e.viewPreset,dt=e.camSize,Wt=e.camSize,xt=e.angleIdx,Ft=e.yaw,It=e.pitch,yt.copy(e.tgt),Dt.copy(e.tgt),Et.invalidateCache(),zt(),Y(),Je=!1}const Ci=document.getElementById("btn-mode"),gs=document.getElementById("btn-gpu-tier-top"),bs=document.getElementById("btn-gpu-fx-top"),vs=document.getElementById("btn-gpu-tod-top"),Pi=document.getElementById("btn-gpu-tactics-top"),Ma=document.getElementById("btn-gpu-bench-top"),ws=document.getElementById("btn-gpu-tier"),ys=document.getElementById("btn-gpu-fx"),zs=document.getElementById("btn-gpu-tod"),Bs=document.getElementById("btn-gpu-weather"),Ms=document.getElementById("btn-gpu-map"),Fi=document.getElementById("btn-gpu-tactics"),ks=document.getElementById("btn-gpu-elem"),Ss=document.getElementById("btn-gpu-turn"),Cs=document.getElementById("btn-gpu-clear-craters"),Ti=document.getElementById("btn-world"),Ps=document.getElementById("btn-turn"),ti=document.getElementById("btn-cache"),ei=document.getElementById("btn-grid"),ii=document.getElementById("btn-props"),Fs=document.getElementById("btn-crater-quick"),Ts=document.getElementById("btn-view-quick"),Ii=document.getElementById("btn-drawer"),Is=document.getElementById("btn-knights"),Ri=document.getElementById("btn-lights"),Ai=document.getElementById("btn-weather"),Rs=document.getElementById("btn-bench"),xr=document.getElementById("btn-rot-l"),gr=document.getElementById("btn-rot-r"),br=document.getElementById("btn-zoom-in"),vr=document.getElementById("btn-zoom-out");function As(e){i.classList.toggle("collapsed",!e),Ii.textContent=e?"Controls ▴":"Controls ▾",Ii.classList.toggle("active",e)}function Lt(e,a){_.classList.toggle("visible",e),x.classList.toggle("visible",e),J.classList.toggle("visible",e),a&&(x.textContent=a)}function Gs(){const e=D==="gpu"?A.yaw-Math.PI*.25:Ft,a=D==="gpu"?A.pitch:It,u=e*180/Math.PI;W.style.transform=`rotate(${-u.toFixed(1)}deg)`;const g=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let d=0;d<4;d++)st[d].classList.toggle("nearest",d===g);const v=Math.round(a*180/Math.PI);J.textContent=`${v}°`}const Es=[];for(const e of Ks){const a=document.createElement("button");a.className="hero-card",a.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${e.idx+1}]</span> ${e.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${e.role}</span><span>${e.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${e.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-cast-fill"></div>`,a.title=`${e.name} (${e.role}) — ${e.desc}`,a.onclick=()=>{if(r&&r.selectHero(e.idx)){const u=r.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ut=!0,St(!0),Y()}},j.appendChild(a),Es.push(a)}let ka=0;function St(e=!1){if(!r||D!=="gpu")return;const a=performance.now();if(!e&&a-ka<50)return;ka=a;const u=r.getBloodHud();if(!u)return;const g=u.activeSide===1,v=u.timeLeftMs/1e3,d=Math.max(.1,u.timeMaxMs/1e3);q.textContent=`${g?"⚔️ ENEMY":"🛡️ PLAYER"} R${u.round} · ${u.aliveHeroes}v${u.aliveEnemies}`,T.textContent=`${v.toFixed(1)}s / ${d.toFixed(0)}s`,y.style.width=`${Math.max(0,Math.min(100,v/d*100)).toFixed(1)}%`,y.classList.toggle("enemy",g),H.style.display=g?"inline-block":"none",H.classList.toggle("active",r.isEnemyFastForward),H.textContent=r.isEnemyFastForward?"⏩ 4× ON":"⏩ 4× Speed";const p=Qr[u.activeMoveState]??"IDLE";z.textContent=g?"🤖 ALL CPU · LIVE":`${p} · Y${u.activeAltY}`,z.className=g?"sprint":u.activeMoveState===5?"fly":u.activeMoveState===2||u.activeMoveState===7?"sprint":u.activeMoveState===4?"climb":u.activeMoveState===6?"crawl":"";const k=u.activeTurnStamMs/1e3,G=Math.max(.1,u.activeTurnStamMaxMs/1e3),E=Math.max(0,Math.min(100,k/G*100));I.textContent=`${k.toFixed(1)}s / ${G.toFixed(1)}s`,w.style.width=`${E.toFixed(1)}%`;const N=!g&&u.activeCastRemMs>0&&u.activeCastTotalMs>0,tt=!g&&u.activeTurnStamMs<=0;if(g)f.textContent=`⚔️ ENEMY TURN (${v.toFixed(1)}s · CPU FIGHTING)`,f.className="enemy",P.style.display="none";else if(N){const rt=u.activeCastRemMs/1e3,Q=Math.max(0,Math.min(100,(1-u.activeCastRemMs/u.activeCastTotalMs)*100)),K=u.activeRole===2?"CHANNELING SPELL":u.activeRole===1?"DRAWING BOW":"WINDING UP";f.textContent=`⚡ ${K} (${rt.toFixed(1)}s)`,f.className="casting",P.style.display="flex",X.textContent=K,M.textContent=`${rt.toFixed(1)}s`,O.style.width=`${Q.toFixed(1)}%`}else if(tt)f.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",f.className="tired",P.style.display="none";else if(u.timeFlowing)f.textContent="▶ TIME FLOWING · ALLIES 🤖",f.className="flowing",P.style.display="none";else{const rt=u.activeEnemyCasts>0||u.activeProjectiles>0?` · ${u.activeEnemyCasts} Casts / ${u.activeProjectiles} Bolts`:"";f.textContent=`⏸ TIME FROZEN${rt}`,f.className="",P.style.display="none"}for(let rt=0;rt<3;rt++)F[rt].classList.toggle("spent",rt>=u.sandCharges);L.disabled=u.sandCharges<=0||u.checkpointCount<=0,L.textContent=`⏳ Rewind (${u.sandCharges}/${u.sandMax}) [U]`;const ct=r.getBloodUnits();for(let rt=0;rt<Es.length;rt++){const Q=Es[rt],K=ct[rt];if(!K)continue;const ot=!g&&rt===u.selectedIdx&&K.alive,wt=!g&&K.alive&&K.turnStamLeft<=.01;Q.classList.toggle("active",ot),Q.classList.toggle("tired",wt),Q.classList.toggle("dead",!K.alive);const nt=Q.querySelector(".hero-tag");nt&&(K.alive?ot&&wt?(nt.textContent="⚡ TIRED",nt.className="hero-tag tired"):ot?(nt.textContent="🎮 YOU",nt.className="hero-tag you"):wt?(nt.textContent="🤖 CPU·0s",nt.className="hero-tag tired"):(nt.textContent="🤖 CPU",nt.className="hero-tag cpu"):(nt.textContent="KO",nt.className="hero-tag"));const at=K.maxHp>0?Math.max(0,Math.min(100,(K.chp+K.mhp)/K.maxHp*100)):0,Zt=Q.querySelector(".hero-hp-fill");Zt&&(Zt.style.width=`${at.toFixed(0)}%`);const we=K.turnStamMax>.01?Math.max(0,Math.min(100,K.turnStamLeft/K.turnStamMax*100)):0,Tt=Q.querySelector(".hero-tstam-fill");Tt&&(Tt.style.width=`${we.toFixed(0)}%`);const Ct=Q.querySelector(".hero-tstam-val");Ct&&(Ct.textContent=`${Math.max(0,K.turnStamLeft).toFixed(1)}s / ${K.turnStamMax.toFixed(1)}s`);const ne=Q.querySelector(".hero-cast-fill");if(ne){const si=K.castTotal>.01&&K.castRem>0?(1-K.castRem/K.castTotal)*100:0;ne.style.width=`${si.toFixed(0)}%`}}}H.onclick=()=>{r&&(r.toggleEnemyFastForward(),St(!0))},L.onclick=()=>{if(r&&r.rewindSand()){const e=r.getActiveHeroWorldPos();e&&(A.camX=e[0],A.camZ=e[1]),ut=!0,St(!0),Y()}};function Y(){const e=D==="gpu"&&r!==null;c.textContent=Z?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":D==="tri2d"?"TRI-2D":D==="3d"?"3D":"2D-INST";if(h.textContent=a,h.classList.toggle("gpu-accent",e),Ci.textContent=`Mode: ${a}`,Ci.classList.toggle("active",D==="tri2d"||e),Ci.classList.toggle("gpu-accent",e),gs.style.display=e?"inline-block":"none",bs.style.display=e?"inline-block":"none",vs.style.display=e?"inline-block":"none",Pi.style.display=e?"inline-block":"none",Ma.style.display=e?"inline-block":"none",ws.style.display=e?"inline-block":"none",ys.style.display=e?"inline-block":"none",zs.style.display=e?"inline-block":"none",Bs.style.display=e?"inline-block":"none",Ms.style.display=e?"inline-block":"none",Fi.style.display=e?"inline-block":"none",ks.style.display=e?"inline-block":"none",Ss.style.display=e?"inline-block":"none",Cs.style.display=e?"inline-block":"none",e&&r){const d=r.tier,p=r.lastStats.solidVoxels>0?`${(r.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(d.wx*d.wy*d.wz*.2/1e6)}M`;gs.textContent=`${d.wx}×${d.wy}×${d.wz} (${p} Vox)`,ws.textContent=`Volume: ${d.label}`,bs.textContent=`FX: ${r.fxPreset.label.split(" ")[0]}`,ys.textContent=`FX: ${r.fxPreset.label}`,vs.textContent=`Time: ${r.todLabel}`,zs.textContent=`Time: ${r.todLabel}`,Bs.textContent=`Weather: ${r.weatherLabel}`,Ms.textContent=`Map: ${r.mapLabel}`,Pi.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Pi.classList.toggle("active",r.isTacticalOn),Fi.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Fi.classList.toggle("active",r.isTacticalOn),ks.textContent=`Element: ${r.elementPreset.label}`;const k=r.getBloodHud();Ss.textContent=k?k.activeSide===1?`Skip Enemy Turn (R${k.round})`:`End Player Turn (R${k.round})`:"End Turn",Cs.textContent=`Reset Battle (${r.lastStats.craterCount})`,Fs.textContent="Dash Strike! [X]",Rs.textContent="Run GPU Ceiling Bench"}else Fs.textContent="Crater!",Rs.textContent="Run A/B Bench";const u=(2.704*it*it).toFixed(1);Ti.style.display=Z||e?"none":"inline-block",Ti.textContent=`World: ${it}x${it} (${u}M)`,Ti.classList.toggle("active",it>1),Ps.style.display=e?"none":"inline-block",Ps.textContent=`Turn 90° (${V[xt]} ${xt*90}°)`,ti.style.display=e?"none":"inline-block",ti.textContent=`Cache: ${ae?"ON":"OFF"}`,ti.classList.toggle("active",ae),ei.style.display=e?"none":"inline-block",ei.textContent=`Grid: ${je?"ON":"OFF"}`,ei.classList.toggle("active",je),ii.style.display=e?"none":"inline-block",ii.textContent=`Props: ${me?"ON":"OFF"}`,ii.classList.toggle("active",me);const g=Z?Vt.length+Re.length:it>1?_t:Math.min(_t,100);Is.textContent=Z?`Chars: ${g}`:`Knights: ${g}`,Is.style.display=Z||e?"none":"inline-block",Ri.style.display=e?"none":"inline-block",Ri.textContent=`Lights: ${_e}`,Ai.style.display=e?"none":"inline-block",Ai.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][Mt]}`;const v=e?Pt==="mega"?"Full Vista":Pt==="wide"?"Citadel":"Close-Up":Z?Pt==="mega"?"Overview":Pt==="wide"?"Arena":"Close-Up":Pt==="mega"?"Mega":Pt==="wide"?"Wide":"Hero";Ts.textContent=`View: ${v}`,Ts.classList.toggle("active",Pt!==(Z?"wide":"hero"))}function Gi(e,a=.46){if(Pt=e,D==="gpu"&&r){const u=r.tier;A.camX=u.wx*.5,A.camZ=u.wz*.5,pe=e==="hero"?u.wx*.24:e==="wide"?u.wx*.48:u.wx*.92,Y();return}ms=dt,Mi=e==="mega"?ma():e==="wide"?us:cs,Wt=Mi,ya.copy(yt),ki.copy(e==="mega"?it>1?Qi(it):Qe:e==="wide"?Z?Qe:ui:de),Dt.copy(ki),oe=0,wa=a,ge=!0,Y()}function Sa(){const e=["hero","wide","mega"],a=e[(e.indexOf(Pt)+1)%e.length];Gi(a,.48)}function ve(e,a=.36){xt=(e%4+4)%4,yi=xt*(Math.PI*.5),ba=Ft,hs=Xa(yi,Ft),ps=It,Math.abs(hs)<.002&&Math.abs(It-Ce)<.002?(Ft=yi,It=Ce,xe=!1,re=!1,Le=1,Lt(!1),Et.invalidateCache()):(xe=!0,re=!0,Le=0,va=a,Lt(!0,`Aligning to ${V[xt]} (${xt*90}°) isometric…`)),Y()}function Us(){const e=[];if(r&&e.push("gpu"),e.push("tri2d","3d"),Gt&&e.push("2d"),D=e[(e.indexOf(D)+1)%e.length],D==="tri2d"){const a=(Math.round(Ft/(Math.PI*.5))%4+4)%4;ve(a,.34)}else xe=!1,re=!1,Lt(!1);zt(),Y()}function Oe(e){if(D==="gpu"&&r){const a=r.tier.wx*1.15;pe=Math.max(48,Math.min(a,pe*e)),Pt=pe>r.tier.wx*.68?"mega":pe>r.tier.wx*.34?"wide":"hero",Y();return}ge=!1,Wt=Math.max(60,Math.min(ur(),Wt*e)),Pt=Z?Wt>340?"mega":Wt>180?"wide":"hero":Wt>740?"mega":Wt>320?"wide":"hero",Y()}function Ca(e){const a=it>1?Ki(it):ue;e.x=Math.max(ce.x-60,Math.min(a.x+60,e.x)),e.z=Math.max(ce.z-60,Math.min(a.z+60,e.z))}function Ls(){r&&(r.cycleTier(),ga(),Y())}function Hs(){r&&(r.cycleFxPreset(),se=0,Y())}function wr(e,a,u=22){r&&(r.addCrater(e,a,u*(r.tier.wx/512),Xt),vi=e,wi=a,se=0,ut=!0,Y())}function Pa(){r&&(r.clearCraters(),ut=!0,Y())}function Ws(){if(D==="gpu"&&r){const e=r.getActiveHeroWorldPos(),a=Aa||(e?e[0]:A.camX),u=Ga||(e?e[1]-32:A.camZ-32);r.startHeroAction(a,u,!0,-1),ut=!0,St(!0);return}cr()}c.onclick=()=>{const e=Z?"mega":"courtyard";window.location.search=`?scene=${e}`},h.onclick=Us,Ci.onclick=Us,gs.onclick=Ls,ws.onclick=Ls,bs.onclick=Hs,ys.onclick=Hs;const Ds=()=>{r&&(r.cycleTod(),Y())},yr=()=>{r&&(r.cycleWeather(),ut=!0,Y())},Fa=()=>{r&&(r.cycleMap(),ut=!0,Y())},Ta=()=>{r&&(r.toggleTactics(),Y())},Ia=()=>{r&&(r.cycleElement(),Y())},Ra=()=>{r&&(r.nextTurn(Xt),ut=!0,St(!0),Y())};vs.onclick=Ds,zs.onclick=Ds,Bs.onclick=yr,Ms.onclick=Fa,Pi.onclick=Ta,Fi.onclick=Ta,ks.onclick=Ia,Ss.onclick=Ra,Cs.onclick=Pa,Ma.onclick=()=>{As(!0),xs()},Ti.onclick=()=>{it=it%di+1,Et.invalidateCache(),zt(),Y()},Ii.onclick=()=>As(i.classList.contains("collapsed")),Ps.onclick=()=>ve(xt+1,.36),xr.onclick=()=>{D==="gpu"?Ut?he(ie-1,.34):A.yaw-=Math.PI*.25:ve(xt-1,.36)},gr.onclick=()=>{D==="gpu"?Ut?he(ie+1,.34):A.yaw+=Math.PI*.25:ve(xt+1,.36)},b.onclick=()=>{D==="gpu"?Ut?he(ie+1,.34):A.yaw+=Math.PI*.25:ve(xt+1,.36)},br.onclick=()=>Oe(.76),vr.onclick=()=>Oe(1.3),ti.onclick=()=>{ae=!ae,Et.invalidateCache(),Y()},ei.onclick=()=>{je=!je,zt(),Y()},ii.onclick=()=>{me=!me,zt(),Y()},Fs.onclick=Ws,Ts.onclick=Sa,Is.onclick=()=>{const e=[3,100,200,500,1e3];_t=e[(e.indexOf(_t)+1)%e.length],_t>200&&it<3&&(it=4),zt(),Y()},Ri.onclick=()=>{const e=[1,4,8];_e=e[(e.indexOf(_e)+1)%e.length],zt(),Y()},Ai.onclick=()=>{Mt=(Mt+1)%4,zt(),Y()},Rs.onclick=()=>{As(!0),xs()};const ht=new Set;window.addEventListener("blur",()=>ht.clear()),window.addEventListener("keyup",e=>ht.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const a=e.key.toLowerCase();if(ht.add(a),!e.repeat)if(a==="m")Us();else if(a==="h")Ii.click();else if(a==="t"&&D==="gpu")Ls();else if(a==="q")D==="gpu"?Ut?he(ie-1,.34):A.yaw-=Math.PI*.25:ve(xt-1,.36);else if(a==="e")D==="gpu"?Ut?he(ie+1,.34):A.yaw+=Math.PI*.25:ve(xt+1,.36);else if(a==="i"&&D==="gpu"&&r){if(Ut=!Ut,Ut){const u=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;he(u,.34)}else fe=!1,Se=!1,Lt(!1);Y()}else if(a==="c")D==="gpu"&&r?r.queueMoveEdge(Va):ti.click();else if(a==="control"&&D==="gpu"&&r)r.queueMoveEdge(Va);else if(a==="b")D==="gpu"&&r?Fa():ei.click();else if(a==="n"&&D==="gpu"&&r)Ds();else if(a==="k"&&D==="gpu"&&r)Ia();else if(a==="enter"&&D==="gpu"&&r)Ra(),St(!0);else if((a==="u"||a==="r")&&D==="gpu"&&r){if(r.rewindSand()){const u=r.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ut=!0,St(!0),Y()}}else if(a==="tab"&&D==="gpu"&&r){e.preventDefault(),r.cycleHero(e.shiftKey?-1:1);const u=r.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ut=!0,St(!0),Y()}else if(a==="p")ii.click();else if(a==="x")Ws();else if(D==="gpu"&&r&&a>="1"&&a<="3"){const u=parseInt(a,10)-1;if(r.selectHero(u)){const g=r.getActiveHeroWorldPos();g&&(A.camX=g[0],A.camZ=g[1]),ut=!0,St(!0),Y()}}else D==="gpu"&&r&&a>="4"&&a<="6"||(a==="1"?(_t=3,zt(),Y()):a==="2"?(_t=100,zt(),Y()):a==="3"?(_t=500,zt(),Y()):a==="4"?(_t=1e3,it<3&&(it=4),zt(),Y()):a==="l"?Ri.click():a==="v"?D==="gpu"&&r?(r.queueMoveEdge(so),ut=!0,St(!0)):Ai.click():a===" "?(e.preventDefault(),D==="gpu"&&r?(r.queueMoveEdge(eo),ut=!0,St(!0)):Ke=!Ke):a==="r"?Gi("hero",.44):a==="f"?D==="gpu"?Hs():Gi("wide",.44):a==="g"?D==="gpu"&&r?(r.toggleTriGridLines(),Y()):Gi("mega",.48):a==="+"||a==="="?Oe(.8):(a==="-"||a==="_")&&Oe(1.25))});const Ot=new Map;let Ei=0,Ui=!1,Aa=256,Ga=256;const Ea=e=>{e.addEventListener("contextmenu",u=>u.preventDefault()),e.addEventListener("dblclick",()=>{D==="gpu"?Ws():Sa()}),e.addEventListener("pointerdown",u=>{Ot.set(u.pointerId,{x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,btn:u.button}),e.setPointerCapture(u.pointerId),e.classList.add("dragging"),Ot.size>=2&&(Ui=!0),re&&(re=!1,Lt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Se&&(Se=!1,Lt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{D==="gpu"&&r&&r.setCursor(0,0,!1)}),e.addEventListener("pointermove",u=>{if(D==="gpu"&&r&&e===S){const p=u.clientX/Math.max(1,window.innerWidth)*2-1,k=1-u.clientY/Math.max(1,window.innerHeight)*2,[G,E]=r.screenToGround(A,p,k,34);Aa=G,Ga=E,r.setCursor(G,E,!0)}const g=Ot.get(u.pointerId);if(!g)return;const v=u.clientX-g.x,d=u.clientY-g.y;if(g.x=u.clientX,g.y=u.clientY,Ot.size===1&&!Ui){const p=Math.hypot(u.clientX-g.startX,u.clientY-g.startY),k=g.btn===2||u.shiftKey||D==="2d";if(D==="gpu"&&r){if(k){const G=-Math.sin(A.yaw),E=Math.cos(A.yaw),N=Math.cos(A.yaw),tt=Math.sin(A.yaw),ct=A.orthoH*.0014;A.camX=Math.max(0,Math.min(r.tier.wx,A.camX-v*G*ct+d*N*ct)),A.camZ=Math.max(0,Math.min(r.tier.wz,A.camZ-v*E*ct+d*tt*ct))}else Ut&&p>4&&!fe&&(fe=!0,Lt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),A.yaw=(A.yaw+v*.0065+Math.PI*2)%(Math.PI*2),A.pitch=Math.max(.18,Math.min(1.42,A.pitch+d*.0055));return}if(k){ge=!1;const G=new U(Bt.matrixWorld.elements[0],0,Bt.matrixWorld.elements[2]).normalize(),E=new U(-G.z,0,G.x),N=dt*.0014;Dt.addScaledVector(G,-v*N),Dt.addScaledVector(E,d*N),Ca(Dt)}else D==="tri2d"&&p>4&&!xe&&(xe=!0,Lt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Ft=(Ft-v*.0065+Math.PI*2)%(Math.PI*2),It=Math.max(fr,Math.min(hr,It+d*.0055))}else if(Ot.size===2){ge=!1;const p=Array.from(Ot.values()),k=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);Ei>0&&Oe(Ei/Math.max(10,k)),Ei=k}});const a=u=>{var v;const g=Ot.get(u.pointerId);if(u.type==="pointerup"&&g&&D==="gpu"&&r&&e===S&&g.btn===0&&!Ui&&Ot.size===1&&Math.hypot(u.clientX-g.startX,u.clientY-g.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[k,G]=r.screenToGround(A,d,p,34);if(u.shiftKey)wr(k,G,22);else{const E=((v=r.getBloodHud())==null?void 0:v.activeRole)===2?r.elementPreset.code:-1;r.startHeroAction(k,G,!1,E),ut=!0,St(!0)}}else if(u.type==="pointerup"&&g&&D==="gpu"&&r&&e===S&&g.btn===2&&Math.hypot(u.clientX-g.startX,u.clientY-g.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[k,G]=r.screenToGround(A,d,p,34);r.startHeroAction(k,G,!0,-1),ut=!0,St(!0)}if(Ot.delete(u.pointerId),Ot.size<2&&(Ei=0),Ot.size===0){if(e.classList.remove("dragging"),Ui=!1,xe&&D==="tri2d"){const d=(Math.round(Ft/(Math.PI*.5))%4+4)%4;ve(d,.36)}if(fe&&Ut&&D==="gpu"){const d=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;he(d,.34)}}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",u=>{u.preventDefault();const g=Math.exp(Math.max(-120,Math.min(120,u.deltaY))*.0012);Oe(g)},{passive:!1})};Ea(lt.domElement),Ea(S),window.addEventListener("resize",()=>{lt.setSize(window.innerWidth,window.innerHeight),Et.invalidateCache(),r&&r.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>D,hasWebGpu:()=>r!==null,getGpuStats:()=>(r==null?void 0:r.lastStats)??null,getGpuTiers:()=>(r==null?void 0:r.availableTiers)??[],setMode:e=>e==="gpu"&&!r?!1:(D=e,zt(),Y(),!0),setTier:e=>{if(!r)return!1;const a=r.setTierById(e);return a&&(ga(),Y()),a},setFx:e=>{r&&(r.setFxPreset(e),se=1.2,ut=!0,Y())},addCrater:(e,a,u)=>{if(!r)return;const g=e??A.camX,v=a??A.camZ;r.addCrater(g,v,u??22*(r.tier.wx/512),Xt),vi=g,wi=v,se=0,ut=!0,Y()},clearCraters:()=>{Pa()},setTod:e=>{r&&(r.setTod(e),Y())},setWeather:e=>{r&&(r.setWeather(e),ut=!0,Y())},setMap:e=>{r&&(r.setMap(e),ut=!0,Y())},setTactics:e=>{r&&(r.setTactics(e),Y())},setElement:e=>{r&&(r.setElementCode(e),Y())},nextTurn:()=>{if(!r)return 0;const e=r.nextTurn(Xt);return ut=!0,Y(),e},undo:()=>{if(!r)return!1;const e=r.undo();return e&&(ut=!0,Y()),e},hasBloodWasm:()=>(r==null?void 0:r.hasBloodWasm)??!1,getBloodHud:()=>(r==null?void 0:r.getBloodHud())??null,getBloodUnits:()=>(r==null?void 0:r.getBloodUnits())??[],selectHero:e=>r?r.selectHero(e):!1,setMoveInput:(e,a,u=0,g=0)=>{r&&r.setMoveInput(e,a,u,g)},queueMoveEdge:e=>{r&&r.queueMoveEdge(e)},startAction:(e,a,u=!1,g=-1)=>r?r.startHeroAction(e,a,u,g):!1,rewindSand:()=>r?r.rewindSand():!1,setFastForward:e=>{r&&(r.setEnemyFastForward(e),St(!0))},moveUnit:(e,a)=>r?r.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{it=Math.max(1,Math.min(di,e)),zt(),Y()},setTriGrid:e=>{r&&r.setTriGridEnabled(e)},setTriGridLines:e=>{r&&r.setTriGridLines(e)},setIsoSnap:e=>{if(Ut=e,e){const a=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;he(a,.01)}},setGpuOrthoH:e=>{A.orthoH=e,pe=e},getTriInfo:()=>(r==null?void 0:r.triRenderInfo)??null,runBench:()=>xs()},r&&(r.onFatalError=e=>{Yi=e,D==="gpu"&&(D="tri2d",zt(),Y())}),zt(),Y(),St(!0),Gs(),$.style.display="none",t.style.display="flex",s.style.display="flex";let Ua=performance.now();function La(e){if(requestAnimationFrame(La),Je)return;const a=Math.min(.1,(e-Ua)/1e3);if(Ua=e,He=He*.9+a*1e3*.1,D==="gpu"&&r){const Q=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),K=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0),ot=r.tier,wt=(ht.has("shift")?Jr:0)|(ht.has(" ")?to:0)|(ht.has("c")||ht.has("control")?io:0);if(Q!==0||K!==0){const jt=-Math.sin(A.yaw),Li=Math.cos(A.yaw),Mr=Math.cos(A.yaw),kr=Math.sin(A.yaw);r.setMoveInput(Q*jt-K*Mr,Q*Li-K*kr,wt,0)}else r.setMoveInput(0,0,wt,0);if(A.orthoH+=(pe-A.orthoH)*(1-Math.exp(-14*a)),Se){Ue=Math.min(1,Ue+a/Math.max(.05,xa));const jt=1-Math.pow(1-Ue,3);A.yaw=(_a+ds*jt+Math.PI*2)%(Math.PI*2),A.pitch=fs+(Ee-fs)*jt,Ue>=1&&(A.yaw=bi,A.pitch=Ee,Se=!1,fe=!1,Lt(!1))}if(Ke){Xt+=a,se+=a;const jt=4.2*(ot.wx/512);se>jt&&(se=0)}const nt=15+se*78,at=Ze===0||ut||Ke&&(r.fxPreset.mode>0||r.weatherLabel!=="OFF");ut=!1;const Zt=Ze===0||Ze%30===0;r.renderFrame(A,Xt,a,vi,wi,nt,1,at,Zt);const we=r.getBloodHud();if(r.isTimeFlowing&&(!we||we.activeSide===0)){const jt=r.getActiveHeroWorldPos();if(jt){const Li=1-Math.exp(-6.5*a);A.camX+=(jt[0]-A.camX)*Li,A.camZ+=(jt[1]-A.camZ)*Li}}Ze++,Gs(),St();const Tt=Math.round(1e3/Math.max(.1,He));n.textContent=`${Tt} FPS`;const Ct=r.lastStats,ne=r.getResolution(),si=Ct.solidVoxels>0?`${(Ct.solidVoxels/1e6).toFixed(2)}M`:`${(Ct.totalCells*.2/1e6).toFixed(1)}M`,ai=Ct.stampedVoxels>0?`${(Ct.stampedVoxels/1e6).toFixed(2)}M`:"—",Os=Ct.fxVoxels>0?`${(Ct.fxVoxels/1e3).toFixed(0)}k`:"—";Ze%30===1&&Y();const At=r.getBloodHud(),zr=At?`🩸 3v3 ACTION-TIME BLOOD: ${At.activeSide===1?"ENEMY":"PLAYER"} R${At.round}  |  ${At.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(At.timeLeftMs/1e3).toFixed(1)}s/${(At.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(At.activeTurnStamMs/1e3).toFixed(1)}s/${(At.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${At.sandCharges}/${At.sandMax}
`:"",$s=r.triRenderInfo,Br=$s.active?`TRI-GRID 1x (${Math.round($s.cols*$s.rows/1e3)}k tris vs ${Math.round(ne.w*ne.h/1e3)}k px)`:fe?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";l.textContent=`⚡ WEBGPU 6-PASS HDR + ${Br}  |  ${Tt} FPS (${He.toFixed(1)} ms)  |  ${ne.w}×${ne.h}
`+zr+`Volume: ${ot.wx}×${ot.wy}×${ot.wz} (${(Ct.totalCells/1e6).toFixed(1)}M cells)  |  World: ${si} vox  |  Knights+Str: ${ai} vox  |  FX: ${Os}
VRAM: ${Ct.vramMiB} MiB (${Ct.activeBricks.toLocaleString()}/${Ct.totalBricks.toLocaleString()} bricks)  |  Map: ${r.mapLabel}  |  Time: ${r.todLabel}  |  Iso-Snap: ${Ut?"LOCKED":"FREE"}
WASD: Move (Stop=Freeze)  |  Shift: Sprint  |  Space: Jump (2x=Fly)  |  C/Ctrl: Crawl / Sprint+C: Slide  |  V: Fly  |  Climb: Push Wall
Click: Attack/Cast (0.6-2.3s)  |  Right-Click/[X]: Dash Strike  |  [1-3/Tab] Switch Hero  |  [Enter] End Turn  |  [R/U] Rewind Sand`+(be?`
${be}`:"");return}const u=(ht.has("d")||ht.has("arrowright")?1:0)-(ht.has("a")||ht.has("arrowleft")?1:0),g=(ht.has("s")||ht.has("arrowdown")?1:0)-(ht.has("w")||ht.has("arrowup")?1:0);if(u!==0||g!==0){ge=!1;const Q=new U(Bt.matrixWorld.elements[0],0,Bt.matrixWorld.elements[2]).normalize(),K=new U(-Q.z,0,Q.x),ot=dt*.85*a;Dt.addScaledVector(Q,u*ot),Dt.addScaledVector(K,g*ot),Ca(Dt)}const v=De();if(ge){oe=Math.min(1,oe+a/Math.max(.05,wa));const Q=oe<.5?4*oe*oe*oe:1-Math.pow(-2*oe+2,3)/2;dt=ms+(Mi-ms)*Q,yt.lerpVectors(ya,ki,Q),oe>=1&&(dt=Mi,yt.copy(ki),ge=!1),Pe=ge}else{const Q=1-Math.exp(-15*a),K=Math.abs(Wt-dt),ot=yt.distanceTo(Dt);K>.12||ot>.06?(dt+=(Wt-dt)*Q,yt.lerp(Dt,Q),Pe=!0):(dt=Wt,yt.copy(Dt),Pe=!1)}if(Rt==="1x")ft=0;else if(Rt==="2x")ft=1;else if(Rt==="4x")ft=2;else{const{b1Lo:Q,b1Hi:K,b2Lo:ot,b2Hi:wt}=pr();let nt=0;if(dt<=Q)nt=0;else if(dt<K){const Tt=(dt-Q)/Math.max(1,K-Q);nt=Tt*Tt*(3-2*Tt)}else if(dt<=ot)nt=1;else if(dt<wt){const Tt=(dt-ot)/Math.max(1,wt-ot);nt=1+Tt*Tt*(3-2*Tt)}else nt=2;const at=nt<.5?0:nt<1.5?1:2,Zt=Pe?nt:at,we=Pe?18:10;ft+=(Zt-ft)*(1-Math.exp(-we*a)),Math.abs(ft-Zt)<.008&&(ft=Zt)}if(De()!==v&&zt(),re){Le=Math.min(1,Le+a/Math.max(.05,va));const Q=1-Math.pow(1-Le,3);Ft=(ba+hs*Q+Math.PI*2)%(Math.PI*2),It=ps+(Ce-ps)*Q,Le>=1&&(Ft=yi,It=Ce,re=!1,xe=!1,Lt(!1),Et.invalidateCache())}const d=D==="tri2d"&&(xe||re);Ke&&!d&&(Xt+=a),_s(Xt,d?0:a,d,!Pe),Gs();const p=lt.info.render,k=Math.round(1e3/Math.max(.1,He));n.textContent=`${k} FPS`;const G=De();let E="";if(D==="tri2d")if(d){const Q=Math.round(It*180/Math.PI),K=(Math.round(Ft/(Math.PI*.5))%4+4)%4;E=re?`3D SNAP-BACK -> ${V[xt]} (${xt*90}°, pitch ${Q}°)`:`3D INSPECT (FROZEN) — nearest ${V[K]}, pitch ${Q}°, ${G}x`}else{const Q=Rt==="auto"&&ft>.005&&ft<.995,K=Rt==="auto"&&ft>1.005&&ft<1.995,ot=Q?`1x->2x BLEND ${Math.round(ft*100)}%`:K?`2x->4x BLEND ${Math.round((ft-1)*100)}%`:ae?Pe?"GLIDING (LIVE)":We.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${We.staticBakeMs.toFixed(1)} ms`:"LIVE";E=`TRI-2D (${V[xt]} ${xt*90}°, ${G}x, TriBuf ${We.texW}x${We.texH}, ${ot})`}else D==="3d"?E=`3D Greedy (${G}x)`:Gt&&ee&&(E=`2D Hex Instanced (${ee.visible?Gt.fullCount.toLocaleString():Gt.heroCount.toLocaleString()} static inst)`);const N=Z?`${(pt.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*it*it).toFixed(1)}M vox (${it}x${it})`,tt=Z?`${Vt.length} anim + ${Re.length} sculpted`:`${it>1?_t:Math.min(_t,100)}`,ct=gi>0?`  |  Crater: ${ls.toFixed(1)} ms`:"",rt=!Z&&Yi?`
WebGPU fallback: ${Yi}`:"";l.textContent=`THREE.JS WEBGL2  |  ${k} FPS (${He.toFixed(1)} ms)  |  ${E}
World: ${N}  |  Chars: ${tt}  |  GPU: ${nr}
Draw calls: ${p.calls}  |  Tris: ${(p.triangles/1e6).toFixed(2)}M  |  Load: ${or.toFixed(0)} ms${ct}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+rt+(be?`
${be}`:"")}requestAnimationFrame(La)}go().catch($=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${$}`),console.error($)});
