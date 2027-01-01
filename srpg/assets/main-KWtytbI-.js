var eo=Object.defineProperty;var io=($,t,i)=>t in $?eo($,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):$[t]=i;var n=($,t,i)=>io($,typeof t!="symbol"?t+"":t,i);import{B as pa,a as Pt,b as wr,V as L,S as _a,I as ga,c as si,C as rs,O as Mi,P as so,d as Pe,D as ns,e as yr,f as ao,G as Fe,g as ro,h as oo,W as zr,U as Br,R as Mr,N as ls,i as Sr,j as ke,M as bt,E as cr,k as no,l as Ge,m as ee,T as lo,n as co,o as uo,p as ur,F as xa,q as kr,r as fo,s as ho,t as mo,L as po,u as dr,v as _o,w as xo,x as go,y as bo,z as vo}from"./shaders-O_fiRQwh.js";class Cr{constructor(t){n(this,"dv");n(this,"u8");n(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function os($,t){const i=$.u32(),a=[];let c=0;for(let l=0;l<i;l++){const u=$.i32(),h=$.i32(),b=$.i32(),g=$.u32();c+=g;const x=$.bytes(g*16),f=g*4,B=new Uint8Array(f*3),A=new Uint8Array(f),y=new Uint8Array(f*3),T=f>65535?new Uint32Array(g*6):new Uint16Array(g*6);let z=255,k=255,X=255,S=0,O=0,P=0;for(let D=0;D<g;D++){const Z=D*16,v=D*4,U=v*3,tt=x[Z+12],rt=x[Z+13],q=x[Z+14],F=x[Z+15];for(let E=0;E<4;E++){const C=x[Z+E*3],et=x[Z+E*3+1],wt=x[Z+E*3+2];B[U+E*3]=C,B[U+E*3+1]=et,B[U+E*3+2]=wt,C<z&&(z=C),et<k&&(k=et),wt<X&&(X=wt),C>S&&(S=C),et>O&&(O=et),wt>P&&(P=wt),A[v+E]=tt,y[U+E*3]=rt,y[U+E*3+1]=q,y[U+E*3+2]=F}const M=D*6;T[M]=v,T[M+1]=v+2,T[M+2]=v+1,T[M+3]=v,T[M+4]=v+3,T[M+5]=v+2}const H=new pa;H.setAttribute("aPos",new Pt(B,3,!1)),H.setAttribute("aFaceId",new Pt(A,1,!1)),H.setAttribute("aColor",new Pt(y,3,!0)),H.setIndex(new Pt(T,1)),H.boundingBox=new wr(new L(z*t,k*t,X*t),new L(S*t,O*t,P*t)),H.boundingSphere=new _a,H.boundingBox.getBoundingSphere(H.boundingSphere),a.push({origin:[u,h,b],quads:g,geometry:H})}return{chunks:a,totalQuads:c}}function ii($,t){const{chunks:i}=os($,t);if(i.length===0){const A=new pa;return A.boundingSphere=new _a(new L,1),A}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let a=0,c=0;for(const A of i)a+=A.geometry.getAttribute("aPos").count,c+=A.geometry.getIndex().count;const l=new Float32Array(a*3),u=new Uint8Array(a),h=new Uint8Array(a*3),b=new Uint32Array(c);let g=0,x=0;const f=1/t;for(const A of i){const y=A.origin[0]*f,V=A.origin[1]*f,T=A.origin[2]*f,z=A.geometry.getAttribute("aPos").array,k=A.geometry.getAttribute("aFaceId").array,X=A.geometry.getAttribute("aColor").array,S=A.geometry.getIndex().array,O=k.length;for(let P=0;P<O;P++)l[(g+P)*3]=z[P*3]+y,l[(g+P)*3+1]=z[P*3+1]+V,l[(g+P)*3+2]=z[P*3+2]+T,u[g+P]=k[P],h[(g+P)*3]=X[P*3],h[(g+P)*3+1]=X[P*3+1],h[(g+P)*3+2]=X[P*3+2];for(let P=0;P<S.length;P++)b[x+P]=S[P]+g;g+=O,x+=S.length,A.geometry.dispose()}const B=new pa;return B.setAttribute("aPos",new Pt(l,3,!1)),B.setAttribute("aFaceId",new Pt(u,1,!1)),B.setAttribute("aColor",new Pt(h,3,!0)),B.setIndex(new Pt(b,1)),B.boundingBox=new wr(new L(-40,0,-40),new L(40,80,40)),B.boundingSphere=new _a(new L(0,36,0),64),B}async function Pr($){const t=await fetch(`${$}.gz`);if(t.ok){const a=await t.arrayBuffer(),c=new Uint8Array(a);if(c.length>=2&&c[0]===31&&c[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),u=new Response(a).body.pipeThrough(l);return await new Response(u).arrayBuffer()}return a}const i=await fetch($);if(!i.ok)throw new Error(`Failed to fetch ${$}: ${i.status}`);return await i.arrayBuffer()}async function wo($){const t=await Pr($),i=new Cr(t),a=i.u32(),c=i.bytes(a),l=(4-a%4)%4;i.off+=l;const u=JSON.parse(new TextDecoder().decode(c)),h=os(i,1),b=os(i,2),g=!!u.has_4x,x=g?os(i,4):{chunks:b.chunks,totalQuads:b.totalQuads},f=i.u32(),B=[],A=[],y=[];for(let T=0;T<f;T++){const z=i.u32(),k=[],X=[],S=[];for(let O=0;O<z;O++){k.push(ii(i,1));const P=ii(i,2);X.push(P),S.push(g?ii(i,4):P)}B.push(k),A.push(X),y.push(S)}const V=[];if(u.sculpted_chars&&u.sculpted_chars.length>0&&i.off<t.byteLength){const T=i.u32();for(let z=0;z<T;z++){const k=ii(i,1),X=ii(i,2),S=ii(i,4);V.push({g1x:k,g2x:X,g4x:S})}}return{meta:u,static1x:h.chunks,static2x:b.chunks,static4x:x.chunks,knights1x:B,knights2x:A,knights4x:y,sculpted:V,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:b.chunks.length,quads2x:b.totalQuads,chunks4x:x.chunks.length,quads4x:x.totalQuads,bytes3d:t.byteLength}}}function yo(){const $=17.320508,t=10,i=20,a=[0,0],c=[0,i],l=[$,t],u=[$,-t],h=[0,-i],b=[-$,-t],g=[-$,t],x=[a,l,c,g,a,l,u,h,a,h,b,g],f=[0,0,0,0,1,1,1,1,3,3,3,3],B=new Float32Array(24);for(let y=0;y<12;y++)B[y*2]=x[y][0],B[y*2+1]=x[y][1];const A=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:B,faceIds:new Float32Array(f),indices:A}}const da=yo();function fa($){const t=$.u32(),i=$.bytes(t*12),a=new DataView(i.buffer,i.byteOffset,i.byteLength),c=new Int16Array(t*4),l=new Uint8Array(t*4);for(let h=0;h<t;h++){const b=h*12,g=h*4;c[g]=a.getInt16(b,!0),c[g+1]=a.getInt16(b+2,!0),c[g+2]=a.getInt16(b+4,!0),c[g+3]=a.getUint16(b+6,!0),l[g]=i[b+8],l[g+1]=i[b+9],l[g+2]=i[b+10],l[g+3]=i[b+11]}const u=new ga;return u.setAttribute("aStampPos",new Pt(da.stampPos,2)),u.setAttribute("aFaceId",new Pt(da.faceIds,1)),u.setIndex(new Pt(da.indices,1)),u.setAttribute("aVoxel",new si(c,4,!1)),u.setAttribute("aColor",new si(l,4,!0)),u.instanceCount=t,{geo:u,count:t}}async function zo($){const t=await Pr($),i=new Cr(t),a=fa(i),c=fa(i),l=i.u32(),u=[];for(let h=0;h<l;h++){const b=i.u32(),g=[];for(let x=0;x<b;x++)g.push(fa(i).geo);u.push(g)}return{heroStatic:a.geo,fullStatic:c.geo,heroCount:a.count,fullCount:c.count,knights:u,bytes2d:t.byteLength}}const is=2048,ss=1024,Jt=256,ue=128,fr=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],hr=[new L(0,1,0),new L(0,1,0),new L(0,0,-1),new L(0,0,1),new L(0,1,0),new L(0,1,0)];function as($,t){const i=new zr($,t,{minFilter:ls,magFilter:ls,format:Mr,type:Br,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=Sr,i}class Bo{constructor(t,i,a){n(this,"keyStaticRT");n(this,"keyDynRT");n(this,"plStaticAtlasRT");n(this,"plDynAtlasRT");n(this,"keyCam");n(this,"keyOrthoSize");n(this,"keyViewMat");n(this,"plCam");n(this,"orthoMat1x");n(this,"orthoMat2x");n(this,"orthoMat4x");n(this,"pointMat1x");n(this,"pointMat2x");n(this,"pointMat4x");n(this,"clearColor",new rs(1,1,0));this.keyStaticRT=as(is,is),this.keyDynRT=as(ss,ss),this.plStaticAtlasRT=as(Jt*8,Jt*6),this.plDynAtlasRT=as(ue*6,ue);const c=new L().addVectors(t,i).multiplyScalar(.5),l=new L().subVectors(i,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const u=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Mi(-u,u,u,-u,10,h*2.6),this.keyCam.position.copy(c).addScaledVector(a,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(c),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new so(90,1,1,220);const b=x=>new Pe({glslVersion:Fe,vertexShader:ao,fragmentShader:yr,uniforms:{uStride:{value:x}},side:ns}),g=x=>new Pe({glslVersion:Fe,vertexShader:oo,fragmentShader:ro,uniforms:{uStride:{value:x},uLightOrigin:{value:new L}},side:ns});this.orthoMat1x=b(1),this.orthoMat2x=b(2),this.orthoMat4x=b(4),this.pointMat1x=g(1),this.pointMat2x=g(2),this.pointMat4x=g(4)}bakeStatic(t,i,a,c=1){const l=performance.now(),u=t.getClearColor(new rs),h=t.getClearAlpha();i.overrideMaterial=c===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,is,is),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const b=c===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=b,this.plStaticAtlasRT.viewport.set(0,0,Jt*8,Jt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let g=0;g<Math.min(8,a.length);g++){const x=a[g],f=new L(x.pos[0],x.pos[1],x.pos[2]);b.uniforms.uLightOrigin.value.copy(f),this.plCam.far=x.radius+8,this.plCam.updateProjectionMatrix();for(let B=0;B<6;B++){this.plCam.position.copy(f),this.plCam.up.copy(hr[B]),this.plCam.lookAt(f.clone().add(fr[B])),this.plCam.updateMatrixWorld(!0);const A=g*Jt,y=B*Jt;this.plStaticAtlasRT.viewport.set(A,y,Jt,Jt),this.plStaticAtlasRT.scissor.set(A,y,Jt,Jt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(u,h),performance.now()-l}updateDynamic(t,i,a,c,l){const u=t.getClearColor(new rs),h=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,ss,ss),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const b=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,g=new L(c.pos[0],c.pos[1],c.pos[2]);b.uniforms.uLightOrigin.value.copy(g),a.overrideMaterial=b,this.plDynAtlasRT.viewport.set(0,0,ue*6,ue),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=c.radius+8,this.plCam.updateProjectionMatrix();for(let x=0;x<6;x++){this.plCam.position.copy(g),this.plCam.up.copy(hr[x]),this.plCam.lookAt(g.clone().add(fr[x])),this.plCam.updateMatrixWorld(!0);const f=x*ue;this.plDynAtlasRT.viewport.set(f,0,ue,ue),this.plDynAtlasRT.scissor.set(f,0,ue,ue),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(u,h)}}const Me=Math.SQRT2,Se=Math.sqrt(6);class Mo{constructor(){n(this,"staticTriRT");n(this,"triRT");n(this,"blendTriRT");n(this,"triCam",new Mi(-100,100,100,-100,10,2500));n(this,"quadScene",new Ge);n(this,"quadCam",new Mi(-1,1,1,-1,0,1));n(this,"quadMat");n(this,"lastCacheKey","");n(this,"texW",64);n(this,"texH",64);n(this,"blendTexW",64);n(this,"blendTexH",64);n(this,"lastStaticBakeMs",0);n(this,"uCenter",0);n(this,"vCenter",0);n(this,"uHalf",10);n(this,"vHalf",10);n(this,"c0",0);n(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new Pe({glslVersion:Fe,vertexShader:co,fragmentShader:lo,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new ee},uLatticeHalf:{value:new ee},uGridOrigin:{value:new ee},uTexSize:{value:new ee(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new ee},uLatticeHalfB:{value:new ee},uGridOriginB:{value:new ee},uTexSizeB:{value:new ee(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new bt(new uo(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new zr(t,i,{minFilter:ls,magFilter:ls,format:Mr,type:Br,colorSpace:Sr,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,a,c,l,u){const h=t.matrixWorld.elements,b=new L(h[0],h[1],h[2]).normalize(),g=new L(h[4],h[5],h[6]).normalize(),x=a*.5,f=x*c;this.uCenter=i.dot(b)*Me/u,this.vCenter=i.dot(g)*Se/u,this.uHalf=f*Me/u,this.vHalf=x*Se/u,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const B=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const A=Math.ceil(this.vCenter+this.vHalf)+2,y=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,V=Math.max(4,B-this.c0),T=Math.max(4,A-this.r0),z=Math.min(y?2048:4096,V*3),k=Math.min(y?1024:2048,T);this.ensureSize(z,k);const X=this.c0-1/6,S=X+z/3,O=this.r0-.5,P=O+k;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(X-this.uCenter)*u/Me,this.triCam.right=(S-this.uCenter)*u/Me,this.triCam.bottom=(O-this.vCenter)*u/Se,this.triCam.top=(P-this.vCenter)*u/Se,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${u}`}render(t,i,a,c,l,u,h,b,g){let x=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(u!==this.lastCacheKey){const A=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-A,this.lastCacheKey=u,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else x=!0;const f=t.properties.get(this.staticTriRT),B=t.properties.get(this.triRT);f.__webglFramebuffer&&B.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,f.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(c,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(c,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,b,g),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:x,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,a,c,l,u,h,b,g,x,f,B,A,y,V){A(x),this.configureForCamera(i,a,c,l,u,x),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(g,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(b,this.triCam);const T=this.texW,z=this.texH;A(f);const k=i.matrixWorld.elements,X=new L(k[0],k[1],k[2]).normalize(),S=new L(k[4],k[5],k[6]).normalize(),O=c*.5,P=O*l,H=a.dot(X)*Me/f,D=a.dot(S)*Se/f,Z=P*Me/f,v=O*Se/f,U=Math.floor(H-Z)-2,tt=Math.ceil(H+Z)+2,rt=Math.floor(D-v)-2,q=Math.ceil(D+v)+2,F=Math.min(4096,Math.max(4,tt-U)*3),M=Math.min(2048,Math.max(4,q-rt));(F!==this.blendTexW||M!==this.blendTexH)&&(this.blendTexW=F,this.blendTexH=M,this.blendTriRT.setSize(F,M));const E=U-1/6,C=E+F/3,et=rt-.5,wt=et+M;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(E-H)*f/Me,this.triCam.right=(C-H)*f/Me,this.triCam.bottom=(et-D)*f/Se,this.triCam.top=(wt-D)*f/Se,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,F,M),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(g,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(b,this.triCam),this.quadMat.uniforms.uLodMix.value=B,this.quadMat.uniforms.uLatticeCenterB.value.set(H,D),this.quadMat.uniforms.uLatticeHalfB.value.set(Z,v),this.quadMat.uniforms.uGridOriginB.value.set(U,rt),this.quadMat.uniforms.uTexSizeB.value.set(F,M),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,y,V),t.render(this.quadScene,this.quadCam),{texW:T,texH:z,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function Fr(){const $=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),a=new Uint16Array(36);let c=0,l=0;for(const u of $){const h=c;for(const b of u.v)t[c*3]=b[0],t[c*3+1]=b[1],t[c*3+2]=b[2],i[c]=u.fid,c++;a[l++]=h,a[l++]=h+1,a[l++]=h+2,a[l++]=h,a[l++]=h+2,a[l++]=h+3}return{position:t,faceId:i,index:a}}function wi($,t=.68){const i=[],a=[],c=new Set;for(const h of $){const b=Math.max(1,Math.ceil(h.sx/t)),g=Math.max(1,Math.ceil(h.sy/t)),x=Math.max(1,Math.ceil(h.sz/t));for(let f=0;f<b;f++)for(let B=0;B<g;B++)for(let A=0;A<x;A++){if(!(f===0||f===b-1||B===0||B===g-1||A===0||A===x-1))continue;const V=h.x+(f+.5)/b*h.sx,T=h.y+(B+.5)/g*h.sy,z=h.z+(A+.5)/x*h.sz,k=`${Math.round(V*2)},${Math.round(T*2)},${Math.round(z*2)}`;c.has(k)||(c.add(k),i.push(V,T,z),a.push(h.r,h.g,h.b))}}const l=Fr(),u=new ga;return u.setAttribute("position",new Pt(l.position,3)),u.setAttribute("aFaceId",new Pt(l.faceId,1)),u.setIndex(new Pt(l.index,1)),u.setAttribute("aVoxelLocal",new si(new Float32Array(i),3)),u.setAttribute("aVoxelColor",new si(new Float32Array(a),3)),u.instanceCount=i.length/3,u}function So($,t,i){const a=new ke,c=new ke,l=q=>{const F={value:new L},M={value:new ur},E={value:1},C={value:1},et=new Pe({glslVersion:Fe,vertexShader:fo,fragmentShader:kr,uniforms:{...i,uPropPos:F,uPropRot:M,uPropScale:E,uVoxSize:C,uEmissive:{value:q}},side:xa}),wt=new Pe({glslVersion:Fe,vertexShader:ho,fragmentShader:yr,uniforms:{uPropPos:F,uPropRot:M,uPropScale:E,uVoxSize:C},side:ns});return{mainMat:et,shadowMat:wt,posU:F,rotU:M,scaleU:E,voxSizeU:C}},u=wi([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=l(1),b=new bt(u,h.mainMat),g=new bt(u,h.shadowMat);b.frustumCulled=!1,g.frustumCulled=!1;const x=new L($.x+26,$.y+42,$.z-22);a.add(b),c.add(g);const f=wi([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),B=l(1),A=new bt(f,B.mainMat),y=new bt(f,B.shadowMat);A.frustumCulled=!1,y.frustumCulled=!1;const V=new L(t.x-10,t.y+18,t.z+10);a.add(A),c.add(y);const T=wi([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),z=l(0),k=new bt(T,z.mainMat);k.frustumCulled=!1,k.visible=!1,a.add(k);const X=wi([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),S=wi([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),O=[];for(let q=0;q<24;q++){const F=q%3===0,M=l(F?0:1),E=new bt(F?S:X,M.mainMat);E.frustumCulled=!1,E.visible=!1,a.add(E),O.push({mesh:E,mats:M,pos:new L,vel:new L,rot:new cr,rotVel:new L})}let P=99;const H=new cr,D=new no,Z=new ur;function v(q,F,M,E){H.set(F,M,E),D.makeRotationFromEuler(H),Z.setFromMatrix4(D),q.value.copy(Z)}function U(q){P=0,z.posU.value.copy(q),k.visible=!0;for(let F=0;F<O.length;F++){const M=O[F],E=F/O.length*Math.PI*2+F%5*.2,C=16+F%7*5;M.pos.copy(q),M.mats.posU.value.copy(q),M.mesh.visible=!0,M.vel.set(Math.cos(E)*C,22+F%6*7,Math.sin(E)*C),M.rot.set(0,0,0),M.rotVel.set(3+F%4,2+F%5,4-F%3)}}function tt(q,F,M){if(h.posU.value.set(x.x+Math.cos(q*.35)*14,x.y+Math.sin(q*1.8)*3,x.z+Math.sin(q*.35)*14),v(h.rotU,Math.sin(q*1.4)*.08,q*.55,Math.cos(q*1.1)*.06),h.voxSizeU.value=M,B.posU.value.set(V.x,V.y+Math.sin(q*2.2)*3.5,V.z),v(B.rotU,q*.9,q*1.35,q*.65),B.voxSizeU.value=M,P<2.2){P+=F;const E=P<.45?.5+P*3.8:Math.max(.1,2.2-(P-.45)*2.6);k.visible=P<1.25,z.scaleU.value=E,z.voxSizeU.value=M,v(z.rotU,P*3.2,P*4.7,P*2.1);for(const C of O)C.vel.y-=55*F,C.pos.addScaledVector(C.vel,F),C.mats.posU.value.copy(C.pos),C.rot.x+=C.rotVel.x*F,C.rot.y+=C.rotVel.y*F,C.rot.z+=C.rotVel.z*F,v(C.mats.rotU,C.rot.x,C.rot.y,C.rot.z),C.mats.scaleU.value=Math.max(.4,1-P/2.6),C.mats.voxSizeU.value=M;if(P>=2.2){k.visible=!1;for(const C of O)C.mesh.visible=!1}}}function rt(q){a.visible=q,c.visible=q}return{group:a,shadowGroup:c,update:tt,triggerExplosion:U,setVisible:rt}}const ha=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Ce=[{idx:0,name:"Vanguard",role:"Field Cmdr",castS:"0.55s",stamMaxS:9,subMax:3,isSoloAce:!1,elem:0,primaryName:"Shield Cleave",specialName:"Seismic Slam",evadeName:"Shield Dash",desc:"High Command Aura · Leads 3 CPU Footmen · 9.0s Cap"},{idx:1,name:"Archer",role:"Skirmish Cpt",castS:"1.25s",stamMaxS:8.5,subMax:2,isSoloAce:!1,elem:3,primaryName:"Cryo Bolt",specialName:"Triple Volley",evadeName:"Acro Dash",desc:"Tactical Captain · Leads 2 CPU Scouts · 8.5s Cap"},{idx:2,name:"Stormage",role:"Solo Ace",castS:"0.66s",stamMaxS:9,subMax:0,isSoloAce:!0,elem:2,primaryName:"Arcane Bolt",specialName:"Cataclysm",evadeName:"Phase Blink",desc:"Lone-Wolf Battle Ace · 0 Sub-Units · +35% Power · 9.0s Cap"}],te=[{code:0,icon:"⚔️",name:"ASSAULT",cls:"strat-assault",desc:"Aggressive push & focus-fire enemy Commanders"},{code:1,icon:"🛡️",name:"PHALANX",cls:"strat-defend",desc:"Tight shield-wall formation around Commander + heavy Guard"},{code:2,icon:"🏹",name:"FLANK",cls:"strat-flank",desc:"Lateral crossfire, kiting & aggressive AoE dodging"},{code:3,icon:"✨",name:"SUPPORT",cls:"strat-support",desc:"Protect wounded allies & prioritize Aegis Heal"}],ko={1:{text:"⚡ PERFECT PARRY! 0 DMG · +1.2s CAP · COUNTER-BOLT!",cls:"parry"},2:{text:"🛡️ GUARDED! (-70% DMG · NO STAGGER)",cls:"guard"},3:{text:"💨 EVADED! (i-FRAME DODGE)",cls:"evade"},4:{text:"✨ AEGIS HEAL! +HP & SHIELD BUFF",cls:"heal"},5:{text:"💥 CAST INTERRUPTED!",cls:"interrupt"},6:{text:"🏹 TRIPLE VOLLEY!",cls:"volley"},7:{text:"🔮 ELEMENTAL MAGIC IMPACT!",cls:"magic"}},Co=["IDLE","WALK","⚡ SPRINT","⬆ JUMP","🧗 CLIMB","🕊️ FLY","🐍 CRAWL","💨 SLIDE","🛡️ GUARD","💨 EVADE"],Po=1,Fo=2,To=4,Eo=8,mr=16,Ao=32,Io=64,pr=128,_r=256;class ba{constructor(t,i){n(this,"e");n(this,"handle");n(this,"overlayPtr");n(this,"terrainPtr");n(this,"unitsPtr");n(this,"hudPtr");n(this,"assetMetaPtr");n(this,"assetMetaLen",0);n(this,"instOutPtr");n(this,"sumOutPtr");n(this,"lightsOutPtr");n(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.overlayPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(512*4,16)>>>0,this.hudPtr=t.blood_alloc(128,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const a=await fetch(t);if(!a.ok)return null;const c=await a.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(c,{}),u=l.exports;return!u.sim_create||!u.blood_alloc||!u.sim_step?null:new ba(u,i)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let c=0;c<i;c++){const l=t[c];a[c*4+0]=l.voxelOffset>>>0,a[c*4+1]=l.voxelCount>>>0,a[c*4+2]=l.originX>>>0,a[c*4+3]=l.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}step(t,i,a,c=0){return this.e.sim_step(this.handle,t,i,a,c|0)|0}selectHero(t){return this.e.sim_select_hero(this.handle,t|0)!==0}setStrategy(t,i){return this.e.sim_set_strategy(this.handle,t|0,i|0)!==0}startAction(t,i,a=-1,c=!1){return this.e.sim_start_action(this.handle,t,i,a|0,c?1:0)!==0}castMagic(t,i,a){return this.e.sim_cast_magic(this.handle,t|0,i,a)!==0}castBlast(t,i,a,c){const l=this.e.sim_cast_blast(this.handle,t,i,a,c|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}packGpuInstances(t,i,a,c,l){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const u=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,a>>>0,c>>>0,l,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,b=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,u*8),count:u,maxVox:b[1]||128,totalVox:b[2]||0}}packGpuLights(t,i,a){return this.e.sim_pack_lights(t>>>0,i>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let c=0;c<t;c++)a.push({cx:i[c*4],cz:i[c*4+1],radius:i[c*4+2],isTower:i[c*4+3]>.5});return a}drainBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let c=0;c<t;c++)a.push({cx:i[c*4],cz:i[c*4+1],radius:i[c*4+2],elemCode:Math.round(i[c*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,a=new Uint32Array(i,this.overlayPtr,64);t.set(a,0);const c=new Uint8Array(i,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(c[l*4+0]|c[l*4+1]<<8|c[l*4+2]<<16|c[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,512),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*16),a=[];for(let c=0;c<t;c++){const l=c*16,u=Math.round(i[l+14]),h=u>=100;a.push({posX:i[l+0],posZ:i[l+1],facingAngle:i[l+2],team:Math.round(i[l+3]),role:Math.round(i[l+4]),chp:Math.round(i[l+5]),mhp:Math.round(i[l+6]),alive:i[l+7]>.5,castRem:i[l+8],castTotal:i[l+9],castElem:Math.round(i[l+10]),maxHp:Math.round(i[l+11]),turnStamLeft:i[l+12],turnStamMax:i[l+13],isSubunit:h,commanderIdx:h?u-100:-1,cmdRating:h?0:u,strategy:Math.round(i[l+15])})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,29);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,29);return{round:t[0],timeLeftMs:t[1],timeMaxMs:t[2],sandCharges:t[3],sandMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],timeFlowing:t[8]!==0,activeCastRemMs:t[9],collapsedMask:t[10]>>>0,checkpointCount:t[11],activeProjectiles:t[12],activeEnemyCasts:t[13],activeCastTotalMs:t[14],activeRole:t[15],activeMoveState:t[16],activeStamina:t[17],activeAltY:t[18],activeSide:t[19],activeTurnStamMs:t[20],activeTurnStamMaxMs:t[21],activeGuardState:t[22],lastCombatEvent:t[23],combatEventSeq:t[24],parryCount:t[25],evadeCount:t[26],guardBlockCount:t[27],nextSide:t[28]}}}const xr=[{id:"512",label:"512×256×512 (67M cells · 3v3 Arena)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells · 3v3 Arena)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells · 3v3 Arena)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells · 3v3 Arena)",wx:1024,wy:256,wz:1024,vramMiB:256}],ma=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],yi=["Day","Dusk","Night","Dawn"],zi=["OFF","Rain","Snow","Embers"],Bi=["Skybridge Bastion","Obsidian Sanctum","Mountain Pass"];async function Ro($){try{const t=await fetch($);if(!t.ok)return null;let i;if($.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const P=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(P)).arrayBuffer()}else i=await t.arrayBuffer();const a=new DataView(i),c=new Uint8Array(i);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const l=a.getUint32(8,!0),u=a.getUint32(12,!0),h=a.getUint32(16,!0),b=a.getUint32(20,!0),g=a.getUint32(24,!0),x=a.getUint32(28,!0);let f=32;const B=l*16,A=c.slice(f,f+B);f+=B;const y=[];for(let P=0;P<u;P++)y.push({voxelOffset:a.getUint32(f,!0),voxelCount:a.getUint32(f+4,!0),width:a.getUint32(f+8,!0),height:a.getUint32(f+12,!0),depth:a.getUint32(f+16,!0),originX:a.getUint32(f+20,!0),originY:a.getUint32(f+24,!0),originZ:a.getUint32(f+28,!0)}),f+=32;const V=h*4,T=c.slice(f,f+V);f+=V;const z=b*8,k=c.slice(f,f+z);f+=z;const X=[];for(let P=0;P<g;P++)X.push({frameCount:a.getUint32(f,!0),fps:a.getUint32(f+4,!0)}),f+=8;const S=g*x*12*16,O=c.slice(f,f+S);return{paletteBytes:A,assets:y,staticVoxelBytes:T,rigVoxelBytes:k,rigVoxelCount:b,clips:X,clipFrameBytes:O}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const Go=`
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
`,Uo=`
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
`,Lo=`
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
`,Ho=`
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
`,Wo=`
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
`,Do=`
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
`,Oo=`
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
`,$o=`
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
`,No=`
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
`,Vo=`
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
`;function gr($,t,i,a){return($&3|(t&255)<<8|(i&255)<<16|(a&255)<<24)>>>0}function qo($,t,i){return($&255|(t&255)<<8|(i&255)<<16)>>>0}const Xt=class Xt{constructor(t,i,a,c,l,u,h,b,g,x,f,B,A,y,V,T,z,k){n(this,"canvas");n(this,"adapterName");n(this,"maxStorageMiB");n(this,"availableTiers");n(this,"hasRealAssets");n(this,"hasBloodWasm");n(this,"onFatalError",null);n(this,"fatalTriggered",!1);n(this,"surfaceErrCount",0);n(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);n(this,"device");n(this,"bloodSim");n(this,"context");n(this,"canvasFormat");n(this,"fxPipe");n(this,"fluidPipe");n(this,"stampPipe");n(this,"particlesPipe");n(this,"renderPipe");n(this,"triResolvePipe");n(this,"bloomHPipe");n(this,"bloomVPipe");n(this,"postPipe");n(this,"blitPipe");n(this,"sampler");n(this,"pack");n(this,"uniformBuf");n(this,"fluidSeedUniformBuf");n(this,"fluidBlastUniformBuf");n(this,"fluidStepUniformBuf");n(this,"stampUniformBuf");n(this,"particleHarvestUniformBuf");n(this,"particleStepUniformBuf");n(this,"bloomDimsBuf");n(this,"postUniformBuf");n(this,"statsBuf");n(this,"statsReadBuf");n(this,"paletteBuf");n(this,"staticVoxBuf");n(this,"rigVoxBuf");n(this,"clipFramesBuf");n(this,"instancesBuf");n(this,"lightsBuf");n(this,"cratersBuf");n(this,"particlesBuf");n(this,"tacticalMasksBuf");n(this,"statsZero",new Uint32Array(4));n(this,"statsPending",!1);n(this,"voxelBuf");n(this,"brickBuf");n(this,"heightBuf");n(this,"fluidABuf");n(this,"fluidBBuf");n(this,"hdrTex");n(this,"triHdrTex");n(this,"bloomATex");n(this,"bloomBTex");n(this,"outTex");n(this,"triTexW",0);n(this,"triTexH",0);n(this,"fxBindGroupA");n(this,"fxBindGroupB");n(this,"fluidSeedBG");n(this,"fluidBlastBG_AB");n(this,"fluidBlastBG_BA");n(this,"fluidStepBG_AB");n(this,"fluidStepBG_BA");n(this,"stampBindGroup");n(this,"particlesHarvestBindGroup");n(this,"particlesStepBindGroup");n(this,"renderBindGroup");n(this,"renderTriBindGroup");n(this,"triResolveBindGroup");n(this,"bloomHBindGroup");n(this,"bloomVBindGroup");n(this,"postBindGroup");n(this,"blitBindGroup");n(this,"texW",0);n(this,"texH",0);n(this,"halfW",0);n(this,"halfH",0);n(this,"tierIdx",0);n(this,"fxPresetIdx",4);n(this,"todIdx",0);n(this,"weatherIdx",0);n(this,"mapIdx",0);n(this,"tacticalOn",!0);n(this,"triGridEnabled",!0);n(this,"triGridLines",!1);n(this,"lastTriActive",!1);n(this,"lastTriCols",0);n(this,"lastTriRows",0);n(this,"uniformF32",new Float32Array(40));n(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));n(this,"fluidSeedF32",new Float32Array(12));n(this,"fluidBlastF32",new Float32Array(12));n(this,"fluidStepF32",new Float32Array(12));n(this,"stampUniformU32",new Uint32Array(8));n(this,"particleHarvestF32",new Float32Array(20));n(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));n(this,"particleStepF32",new Float32Array(20));n(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));n(this,"bloomDimsF32",new Float32Array(4));n(this,"postUniformF32",new Float32Array(4));n(this,"instancesBufCpu",new Int32Array(384*8));n(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));n(this,"lightsBufCpu",new Float32Array(128));n(this,"cratersBufCpu",new Float32Array(128));n(this,"tacticalMasksCpu",new Uint32Array(320));n(this,"elemIdx",0);n(this,"hoverPreviewDmg",0);n(this,"craters",[]);n(this,"craterSnapshots",[]);n(this,"pendingBolts",[]);n(this,"nextAmbientBoltS",0);n(this,"craterRing",0);n(this,"collapsedMask",0);n(this,"cursorX",256);n(this,"cursorZ",256);n(this,"cursorActive",!1);n(this,"pendingBurstX",256);n(this,"pendingBurstZ",256);n(this,"pendingBurstRad",24);n(this,"pendingBurstPhase",-1);n(this,"burstRingIdx",0);n(this,"fluidFlip",0);n(this,"fluidNeedsSeed",!0);n(this,"pendingFluidBlast",!1);n(this,"pendingFluidBlastElem",0);n(this,"fluidActiveFrames",90);n(this,"tacUnits",[]);n(this,"selectedUnitIdx",0);n(this,"movePath",[]);n(this,"pathStep",0);n(this,"moveInputX",0);n(this,"moveInputZ",0);n(this,"moveFlagsHeld",0);n(this,"moveFlagsEdge",0);n(this,"battleTimeS",0);n(this,"lastTimeFlowing",!1);n(this,"enemyFastForward",!1);n(this,"rewindFlash",0);n(this,"forceWorldSyncFrames",4);n(this,"lastStampedVox",0);n(this,"f32Scratch",new Float32Array(1));n(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));n(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=a,this.canvasFormat=c,this.adapterName=l,this.maxStorageMiB=u,this.pack=z,this.bloodSim=k,this.hasRealAssets=z!==null,this.hasBloodWasm=k!==null,this.availableTiers=xr.filter(S=>S.vramMiB<=u),this.availableTiers.length===0&&(this.availableTiers=[xr[0]]),this.fxPipe=h,this.fluidPipe=b,this.stampPipe=g,this.particlesPipe=x,this.renderPipe=f,this.triResolvePipe=B,this.bloomHPipe=A,this.bloomVPipe=y,this.postPipe=V,this.blitPipe=T,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const X=(S,O)=>{const P=S&&S.byteLength>0?S.byteLength:O,H=i.createBuffer({size:P,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return S&&S.byteLength>0&&i.queue.writeBuffer(H,0,S.buffer,S.byteOffset,S.byteLength),H};this.paletteBuf=X(z?z.paletteBytes:null,4096),this.staticVoxBuf=X(z?z.staticVoxelBytes:null,64),this.rigVoxBuf=X(z?z.rigVoxelBytes:null,64),this.clipFramesBuf=X(z?z.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&z&&this.bloodSim.uploadAssetMeta(z.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(Xt.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Xt.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[a,c,l]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),Ro("./srpg_pack.bin.gz"),ba.tryLoad("./srpg_sim.wasm",0)]);if(!a)return Xt.lastInitError="No WebGPU adapter available",null;const u=64*1024*1024;if(a.limits.maxStorageBufferBindingSize<u||a.limits.maxBufferSize<u||a.limits.maxStorageBuffersPerShaderStage<8)return Xt.lastInitError=`Adapter limits too small (storage=${Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${a.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),b=Math.min(a.limits.maxBufferSize,256*1024*1024);i=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:b}});const g=t.getContext("webgpu");if(!g)return Xt.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const x=navigator.gpu.getPreferredCanvasFormat();g.configure({device:i,format:x,alphaMode:"premultiplied"});const f=a.info,B=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",A=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),y=i,V=async(F,M)=>{y.pushErrorScope("validation");const E=y.createShaderModule({label:F,code:M});let C="";if(typeof E.getCompilationInfo=="function"){const wt=await E.getCompilationInfo();wt.messages.length>0&&(C=wt.messages.map(Te=>`${Te.type}@L${Te.lineNum}:${Te.linePos} ${Te.message}`).join(" | "))}const et=await y.popErrorScope();if(et||C.includes("error@"))throw new Error(`[${F}] ${C||(et==null?void 0:et.message)||"shader module compile failed"}`);return E},T=async(F,M)=>{const E=await V(F,M);y.pushErrorScope("validation");try{const C=await y.createComputePipelineAsync({label:F,layout:"auto",compute:{module:E,entryPoint:"main"}}),et=await y.popErrorScope();if(et)throw new Error(`[${F}] ${et.message}`);return C}catch(C){await y.popErrorScope().catch(()=>null);const et=C instanceof Error?C.message:String(C);throw new Error(et.startsWith(`[${F}]`)?et:`[${F}] ${et}`)}},z=async()=>{const F=await V("blit",Vo);y.pushErrorScope("validation");try{const M=await y.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:F,entryPoint:"vs"},fragment:{module:F,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}}),E=await y.popErrorScope();if(E)throw new Error(`[blit] ${E.message}`);return M}catch(M){await y.popErrorScope().catch(()=>null);const E=M instanceof Error?M.message:String(M);throw new Error(E.startsWith("[blit]")?E:`[blit] ${E}`)}},k=await T("world_fx",Uo),X=await T("fluid_sim",Go),S=await T("stamp_units",Lo),O=await T("particles_sim",Ho),P=await T("voxel_render",Wo),H=await T("tri_resolve",Do),D=await T("bloom_h",Oo),Z=await T("bloom_v",$o),v=await T("post_composite",No),U=await z();y.pushErrorScope("validation"),y.pushErrorScope("out-of-memory");const tt=new Xt(t,y,g,x,B,A,k,X,S,O,P,H,D,Z,v,U,c,l),rt=await y.popErrorScope(),q=await y.popErrorScope();if(rt||q){const F=(q||rt).message;return Xt.lastInitError=F,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",F),y.destroy(),null}return y.addEventListener("uncapturederror",F=>{var E;const M=((E=F.error)==null?void 0:E.message)||"Uncaptured WebGPU error";tt.triggerFatal(`WebGPU error: ${M}`)}),y.lost.then(F=>{F.reason!=="destroyed"&&tt.triggerFatal(`WebGPU device lost: ${F.message||F.reason}`)}),tt}catch(a){const c=a instanceof Error?a.message:String(a);if(Xt.lastInitError=c,console.warn("[webgpu] Init failed, falling back to WebGL2:",a),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,c]of t)this.tacUnits.push({team:0,tileX:a,tileZ:c,posX:a*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,c]of i)this.tacUnits.push({team:1,tileX:a,tileZ:c,posX:a*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const a=this.tier.wx/512,c=(t*16+8)*a,l=(i*16+8)*a;for(const u of this.craters){const h=c-u.cx,b=l-u.cz,g=h*h+b*b;if(g<(u.radius*.58)**2)return 99;if(g<(u.radius*1.08)**2)return 2}if(this.mapIdx===0){const u=t*16+8-256,h=i*16+8-256,b=u*u+h*h,g=Math.abs(u)<18||Math.abs(h)<18;if(b>14884&&b<21904&&!g||Math.abs(u)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const t=this.bloodSim.readHud();for(this.collapsedMask=t.collapsedMask,this.lastTimeFlowing=t.timeFlowing,this.f32Scratch[0]=t.round+Math.min(.95,Math.max(0,this.rewindFlash*.95)),this.tacticalMasksCpu[63]=this.u32Scratch[0],this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<t.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,a,c,l){const u={cx:t,cz:i,radius:a,bornTimeS:Math.max(.01,c),isLightning:l===2};if(this.craters.length<32?this.craters.push(u):this.craters[this.craterRing%32]=u,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=l,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),l===2&&a>=18){const h=this.tier.wx/512,b=[.09,.19,.3,.42];for(let g=0;g<b.length;g++){const x=g*1.57+(t+i)*.037,f=(24+g*10)*h,B=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(x)*f)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(x)*f));this.pendingBolts.push({cx:B,cz:A,radius:(8+g%2*1.5)*h,fireAtS:this.battleTimeS+b[g]})}}}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const l of a)this.pushVisualCrater(l.cx*i,l.cz*i,l.radius*i,t,0);const c=this.bloodSim.drainBlasts();for(const l of c)this.pushVisualCrater(l.cx*i,l.cz*i,l.radius*i,t,l.elemCode)}setMoveInput(t,i,a=0,c=0){this.moveInputX=t,this.moveInputZ=i,this.moveFlagsHeld=a,this.moveFlagsEdge|=c}queueMoveEdge(t){this.moveFlagsEdge|=t,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2)}selectHero(t){if(!this.bloodSim)return!1;const i=this.bloodSim.selectHero(t);return i&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),i}setCommanderStrategy(t,i){if(!this.bloodSim)return!1;const a=this.bloodSim.setStrategy(t,i);return a&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),a}cycleCommanderStrategy(t){var l;if(!this.bloodSim)return 0;const c=((((l=this.bloodSim.readUnits()[t])==null?void 0:l.strategy)??0)+1)%te.length;return this.setCommanderStrategy(t,c),c}cycleHero(t=1){var l;if(!this.bloodSim)return 0;const i=this.bloodSim.readUnits(),a=this.bloodSim.readHud().selectedIdx,c=Ce.length;for(let u=1;u<=c;u++){const h=((a+t*u)%c+c)%c;if((l=i[h])!=null&&l.alive&&this.selectHero(h))return h}return a}startHeroAction(t,i,a=!1,c=-1){if(!this.bloodSim)return!1;const l=this.tier.wx/512,u=Ce.length;if(!a){const b=this.bloodSim.readHud();if(b.activeSide===0&&b.activeCastRemMs<=0){const g=this.bloodSim.readUnits();for(let x=0;x<Math.min(u,g.length);x++){const f=g[x];if(!f.alive||x===b.selectedIdx)continue;if(Math.hypot(f.posX*l-t,f.posZ*l-i)<=14*l)return this.selectHero(x)}}}const h=this.bloodSim.startAction(t/l,i/l,c,a);return h&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),h}castHeroMagic(t,i,a){if(!this.bloodSim)return!1;const c=this.tier.wx/512,l=this.bloodSim.castMagic(t,i/c,a/c);return l&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),l}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const t=this.bloodSim.readHud(),a=this.bloodSim.readUnits()[t.selectedIdx];if(!a)return null;const c=this.tier.wx/512;return[a.posX*c,a.posZ*c]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}get isEnemyFastForward(){return this.enemyFastForward}setEnemyFastForward(t){this.enemyFastForward=t}toggleEnemyFastForward(){return this.enemyFastForward=!this.enemyFastForward,this.enemyFastForward}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(t,i){return this.startHeroAction(t,i,!1,-1)}stepTacticalUnits(t){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-t*1.9)),!this.bloodSim)return!1;const i=this.moveFlagsHeld|this.moveFlagsEdge;this.moveFlagsEdge=0;const c=this.bloodSim.readHud().activeSide===1&&this.enemyFastForward?4:1;let l=!1;for(let u=0;u<c;u++){const h=this.bloodSim.step(t,this.moveInputX,this.moveInputZ,u===0?i:this.moveFlagsHeld);if((h&1)!==0&&(l=!0,this.battleTimeS+=Math.min(.045,Math.max(.001,t))),(h&2)!==0)break}return this.lastTimeFlowing=l,this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),l}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return ma[this.fxPresetIdx]}get todLabel(){return yi[this.todIdx]}get weatherLabel(){return zi[this.weatherIdx]}get mapLabel(){return Bi[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return ha[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%ha.length,this.elementPreset}setElementCode(t){const i=ha.findIndex(a=>a.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;const i=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const i=this.craterSnapshots.pop();this.craters=i.map(a=>({...a}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(i=>({...i})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%ma.length,this.fxPreset}setFxPreset(t){const i=ma.findIndex(a=>a.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%yi.length,this.todLabel}setTod(t){this.todIdx=(t%yi.length+yi.length)%yi.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%zi.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%zi.length+zi.length)%zi.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%Bi.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%Bi.length+Bi.length)%Bi.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(a=>a.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,a=i.wx>>>3,c=i.wy>>>3,l=i.wz>>>3,u=a*c*l,h=u*512,b=(u+a*l)*4,g=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:b,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:g,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:u,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((h+b+g+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,a,c=34){const l=Math.cos(t.pitch),u=Math.sin(t.pitch),h=Math.cos(t.yaw),b=Math.sin(t.yaw),g=l*h,x=-u,f=l*b,B=-b,A=h,y=-A*x,V=A*g-B*f,T=B*x,z=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,X=this.tier.wx*1.05,S=t.camX-g*X+B*(i*k*z)+y*(a*k),O=t.camY-x*X+V*(a*k),P=t.camZ-f*X+A*(i*k*z)+T*(a*k),H=x<-.01?(c-O)/x:X;return[Math.max(8,Math.min(this.tier.wx-8,S+g*H)),Math.max(8,Math.min(this.tier.wz-8,P+f*H))]}setCursor(t,i,a){this.cursorX=t,this.cursorZ=i,this.cursorActive=a,this.hoverPreviewDmg=0}addCrater(t,i,a,c,l){this.pushCraterSnapshot();const u=l!==void 0?l:this.elementPreset.code;this.pushVisualCrater(t,i,a,c,u);const h=this.tier.wx/512;if(u===2){const b=[.09,.19,.3,.42,.55];for(let g=0;g<b.length;g++){const x=g*1.2566+(t+i)*.037+Math.sin(c+g)*.4,f=(28+g*12)*h,B=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(x)*f)),A=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(x)*f));this.pendingBolts.push({cx:B,cz:A,radius:(8+g%3*1.4)*h,fireAtS:c+b[g]})}}if(this.bloodSim){this.bloodSim.castBlast(t/h,i/h,a/h,u),this.drainBloodEvents(c),this.syncFromBloodWasm();return}for(const b of this.tacUnits)b.team===1&&b.hp>0&&Math.hypot(b.posX*h-t,b.posZ*h-i)<=a*1.4&&(b.hp=Math.max(0,b.hp-45),b.clipId=3,b.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const a=this.isMobileDevice?1:1.5,c=Math.min(window.devicePixelRatio||1,a),l=Math.max(64,Math.floor(t*c)),u=Math.max(64,Math.floor(i*c));if(l===this.texW&&u===this.texH)return;this.texW=l,this.texH=u,this.halfW=Math.max(32,l>>>1),this.halfH=Math.max(32,u>>>1),this.canvas.width=l,this.canvas.height=u,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[l,u,1],format:"rgba16float",usage:h}),!this.triHdrTex){const b=this.isMobileDevice?512:1024;this.triTexW=b,this.triTexH=b,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[l,u,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),a=this.bloomBTex.createView(),c=this.outTex.createView(),l=b=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:b}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=l(this.fluidABuf),this.fxBindGroupB=l(this.fluidBBuf);const u=(b,g,x)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:b}},{binding:2,resource:{buffer:g}},{binding:3,resource:{buffer:x}}]});this.fluidSeedBG=u(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=u(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=u(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=u(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=u(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:c},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:c},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let a=0;a<i;a++){const c=this.craters[a];t[a*4+0]=c.cx,t[a*4+1]=c.cz,t[a*4+2]=c.radius,t[a*4+3]=c.isLightning?-Math.max(.01,c.bornTimeS):c.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const a=this.tier,c=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const S=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,c,t);return this.lastStampedVox=S.totalVox,this.lastStats.stampedVoxels=S.totalVox,S.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,S.view.buffer,S.view.byteOffset,S.view.byteLength),this.stampUniformU32[0]=S.count,this.stampUniformU32[1]=S.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:S.count,maxVox:S.maxVox}}const l=a.wx>>>1,u=a.wz>>>1,h=a.wx/512,b=a.wy>=256?1:2,g=this.instancesBufCpu,x=this.instancesBufU32;let f=0,B=128,A=0;const y=(S,O,P,H,D,Z,v,U)=>{if(f>=384)return;const tt=f*8;g[tt+0]=S|0,g[tt+1]=O|0,g[tt+2]=P|0,x[tt+3]=H>>>0,x[tt+4]=D>>>0,x[tt+5]=Z>>>0,x[tt+6]=v>>>0,x[tt+7]=U>>>0,v>B&&(B=v),A+=v,f++},V=(S,O,P,H,D,Z,v,U)=>{const tt=15+S%3*16+O%16;if(tt>=i.assets.length)return;const rt=i.assets[tt];y(Math.round(H),D,Math.round(Z),gr(v,U,0,0),1,rt.voxelOffset,rt.voxelCount,qo(P,0,0))},T=(S,O,P,H,D)=>{if(S>=i.assets.length)return;const Z=i.assets[S],v=D>1?128|D:1;y(Math.round(O*h),0,Math.round(P*h),gr(H,v,Z.originX,Z.originZ),2,Z.voxelOffset,Z.voxelCount,0)},z=Math.floor(t*10);V(1,z,2,l,0,u,2,b),V(0,z+4,0,l-38*h,0,u-32*h,2,b),V(0,z+8,0,l+38*h,0,u-32*h,2,b),V(2,z+2,1,l-32*h,0,u+38*h,1,b),V(2,z+10,1,l+32*h,0,u+38*h,3,b),i.assets.length>=14&&(T(6,256,360,0,3),T(6,256,152,2,3),T(7,152,256,1,3),T(7,360,256,3,3),T(5,188,362,0,2),T(5,324,362,0,2),T(5,188,150,2,2),T(5,324,150,2,2),T(11,206,306,0,3),T(11,306,306,0,3),T(11,206,206,0,3),T(11,306,206,0,3),T(12,178,322,0,2),T(12,334,322,0,2),T(12,178,190,0,2),T(12,334,190,0,2),T(9,112,384,0,2),T(9,400,384,1,2),T(9,112,128,2,2),T(9,400,128,3,2),T(13,148,330,0,2),T(13,364,330,0,2));for(let S=0;S<this.tacUnits.length;S++){const O=this.tacUnits[S];if(O.hp<=0)continue;const P=O.clipId>=2?12:7.5,H=Math.floor(t*P+S*1.7)%16,D=S===this.selectedUnitIdx?2:O.team;V(S%3,H,D,O.posX*h,0,O.posZ*h,O.rot4,2)}const k=Math.min(40,Math.floor(c/3)),X=c-k;for(let S=0;S<c;S++){const O=S<k,D=(O?S:S-k)/(O?k:X)*Math.PI*2,Z=O?(76+S%2*14)*h:(190+S%3*18)*h,v=l+Math.cos(D)*Z,U=u+Math.sin(D)*Z,tt=S%7===0?2:S%2===0?0:1,q=Math.floor(t*(O?11:8)+S*1.3)%16;V(S%3,q,tt,v,0,U,S%4,2)}return this.lastStampedVox=A,this.lastStats.stampedVoxels=A,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,f*32),this.stampUniformU32[0]=f,this.stampUniformU32[1]=B,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:f,maxVox:B}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const x=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,x.buffer,x.byteOffset,x.byteLength);return}const a=i.wx*.5,c=i.wz*.5,l=i.wx/512,u=this.lightsBufCpu;let h=0;const b=(x,f,B,A,y,V,T,z)=>{const k=h*8;u[k+0]=x,u[k+1]=f,u[k+2]=B,u[k+3]=A,u[k+4]=y,u[k+5]=V,u[k+6]=T,u[k+7]=z,h++};b(a,130,c,145*l,1,.78,.25,1.55),b(a-36*l,95,c-36*l,95*l,.15,.92,1,1.35),b(a+36*l,95,c-36*l,95*l,.15,.92,1,1.35);const g=1.35+Math.sin(t*9)*.18;b(178*l,58,322*l,95*l,1,.44,.1,g),b(334*l,58,322*l,95*l,1,.44,.1,g),b(178*l,58,190*l,95*l,1,.44,.1,g),b(334*l,58,190*l,95*l,1,.44,.1,g);for(let x=0;x<9;x++){const f=t*(.65+x%3*.22)+x*.69813,B=(78+x%3*48)*l,A=a+Math.cos(f)*B,y=c+Math.sin(f)*B,V=64+Math.sin(t*2.5+x)*20,T=x%3===0?[.18,.92,1]:x%3===1?[.95,.25,1]:[1,.68,.15];b(A,V,y,85*l,T[0],T[1],T[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const a=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),c=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));a<=this.triTexW&&c<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,c),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const c=Math.atan(Math.SQRT1_2),l=(t.yaw-Math.PI*.25)/(Math.PI*.5),u=Math.abs(l-Math.round(l));if(!(Math.abs(t.pitch-c)<.002&&u<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const b=Math.cos(t.pitch),g=Math.sin(t.pitch),x=Math.cos(t.yaw),f=Math.sin(t.yaw),B=-f,A=x,y=g*x,V=b,T=g*f,z=this.texW/Math.max(1,this.texH),k=t.orthoH*.5,X=k*z,S=Math.SQRT2,O=Math.sqrt(6),P=(t.camX*B+t.camZ*A)*S,H=(t.camX*y+t.camY*V+t.camZ*T)*O,D=X*S,Z=k*O,v=Math.floor(P-D)-2,U=Math.ceil(P+D)+2,tt=Math.floor(H-Z)-2,rt=Math.ceil(H+Z)+2,q=Math.max(4,U-v),F=Math.max(4,rt-tt),M=this.texW*this.texH;return{active:q<=2048&&F<=2048&&q*F<M*.9,uCenter:P,vCenter:H,uHalf:D,vHalf:Z,c0:v,r0:tt,cols:q,rows:F}}writeUniforms(t,i,a,c,l,u,h,b,g){const x=this.tier,f=this.uniformF32,B=this.uniformU32,A=b!==void 0?b:this.fxPreset.mode,y=this.computeTriLattice(t,g);y.active&&this.ensureTriTexSize(y.cols,y.rows),this.lastTriActive=y.active,this.lastTriCols=y.cols,this.lastTriRows=y.rows,f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=i,f[9]=u,f[10]=h,f[11]=A,f[12]=c,f[13]=.65,f[14]=l,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,B[24]=x.wx,B[25]=x.wy,B[26]=x.wz,B[27]=x.wx>>>3,B[28]=x.wx>>>3,B[29]=x.wy>>>3,B[30]=x.wz>>>3,B[31]=0,f[32]=y.uCenter,f[33]=y.vCenter,f[34]=y.uHalf,f[35]=y.vHalf,f[36]=y.c0,f[37]=y.r0,f[38]=y.active?y.cols:0,f[39]=y.active?y.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const V=(z,k,X,S,O)=>{z[0]=X,z[1]=S,z[2]=this.mapIdx,z[3]=A,z[4]=this.pendingBurstX,z[5]=this.pendingBurstZ,z[6]=this.pendingBurstRad,z[7]=O,z[8]=x.wx,z[9]=x.wz,z[10]=i,z[11]=0,this.device.queue.writeBuffer(k,0,z.buffer,0,48)};this.fluidNeedsSeed&&V(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&V(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),V(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const T=(z,k,X,S)=>{z[0]=i,z[1]=a,z[2]=this.weatherIdx,z[3]=A,z[4]=this.pendingBurstX,z[5]=this.pendingBurstZ,z[6]=this.pendingBurstRad,z[7]=this.craters.length,z[8]=S,z[9]=this.burstRingIdx%20,z[10]=this.pendingBurstRad<14?1024:3072,z[11]=0,k[12]=x.wx,k[13]=x.wy,k[14]=x.wz,k[15]=x.wx>>>3,k[16]=x.wx>>>3,k[17]=x.wy>>>3,k[18]=x.wz>>>3,k[19]=0,this.device.queue.writeBuffer(X,0,z.buffer,0,80)};return this.pendingBurstPhase>=0&&T(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),T(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:y.active,triCols:y.cols,triRows:y.rows}}renderFrame(t,i,a,c,l,u,h,b,g){if(this.fatalTriggered)return;const x=this.tier,f=this.stepTacticalUnits(a),B=this.fxPreset.mode>0?i:this.battleTimeS,A=f||this.fxPreset.mode>0?a:0,y=b||f||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,f&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const v=this.pendingBolts.findIndex(U=>this.battleTimeS>=U.fireAtS);if(v>=0){const U=this.pendingBolts.splice(v,1)[0];this.pushVisualCrater(U.cx,U.cz,U.radius,this.battleTimeS,2)}}if(y&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const v=x.wx/512,U=Math.floor(i*2.1),tt=Math.abs(U)%6,rt=tt*1.0472+U*.53,q=(92+(tt*37+U*19)%78)*v,F=Math.max(16,Math.min(x.wx-16,x.wx*.5+Math.cos(rt)*q)),M=Math.max(16,Math.min(x.wz-16,x.wz*.5+Math.sin(rt)*q));this.pushVisualCrater(F,M,8.5*v,i,2)}const V=this.pendingBurstPhase,T=this.fluidNeedsSeed,z=this.pendingFluidBlast,{triActive:k,triCols:X,triRows:S}=this.writeUniforms(t,B,A,c,l,u,h);V===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,y&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&A>0&&this.fluidActiveFrames--),this.buildAndUploadLights(B),this.buildAndUploadCraters();const{count:O,maxVox:P}=this.buildAndUploadInstances(B),H=g&&y&&!this.statsPending;H&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const D=this.device.createCommandEncoder();if(y){if(V>=0){const v=D.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesHarvestBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}if(T){const v=D.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidSeedBG),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip=1}else if(A>0){if(z){const v=D.beginComputePass();v.setPipeline(this.fluidPipe),v.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),v.dispatchWorkgroups(32,32,1),v.end(),this.fluidFlip^=1}for(let v=0;v<4;v++){const U=D.beginComputePass();U.setPipeline(this.fluidPipe),U.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),U.dispatchWorkgroups(32,32,1),U.end(),this.fluidFlip^=1}}{const v=D.beginComputePass();v.setPipeline(this.fxPipe),v.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),v.dispatchWorkgroups(x.wx>>>3,1,x.wz>>>3),v.end()}if(O>0&&P>0){const v=D.beginComputePass();v.setPipeline(this.stampPipe),v.setBindGroup(0,this.stampBindGroup),v.dispatchWorkgroups(P+127>>>7,O,1),v.end()}{const v=D.beginComputePass();v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesStepBindGroup),v.dispatchWorkgroups(512,1,1),v.end()}H&&D.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(k){const v=D.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderTriBindGroup),v.dispatchWorkgroups(X+7>>>3,S+7>>>3,1),v.end();const U=D.beginComputePass();U.setPipeline(this.triResolvePipe),U.setBindGroup(0,this.triResolveBindGroup),U.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),U.end()}else{const v=D.beginComputePass();v.setPipeline(this.renderPipe),v.setBindGroup(0,this.renderBindGroup),v.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),v.end()}{const v=D.beginComputePass();v.setPipeline(this.bloomHPipe),v.setBindGroup(0,this.bloomHBindGroup),v.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),v.end();const U=D.beginComputePass();U.setPipeline(this.bloomVPipe),U.setBindGroup(0,this.bloomVBindGroup),U.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),U.end();const tt=D.beginComputePass();tt.setPipeline(this.postPipe),tt.setBindGroup(0,this.postBindGroup),tt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),tt.end()}let Z;try{Z=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(v){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${v}`):this.reconfigureContext();return}{const v=D.beginRenderPass({colorAttachments:[{view:Z,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});v.setPipeline(this.blitPipe),v.setBindGroup(0,this.blitBindGroup),v.draw(3),v.end()}this.device.queue.submit([D.finish()]),H&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const v=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=v[0],this.lastStats.fxVoxels=v[1],this.lastStats.activeBricks=v[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const u=this.tier,h=Math.atan(Math.SQRT1_2),b={camX:u.wx*.5,camY:u.wy>=256?85:50,camZ:u.wz*.5,orthoH:u.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(u.wx*.36,u.wz*.62,24,.9),this.addCrater(u.wx*.66,u.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:g,maxVox:x}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(b,1.4,.016,u.wx*.5,u.wz*.5,u.wx*.25,1,1,!1);{const H=this.device.createCommandEncoder(),D=H.beginComputePass();D.setPipeline(this.fluidPipe),D.setBindGroup(0,this.fluidSeedBG),D.dispatchWorkgroups(32,32,1),D.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const Z=H.beginComputePass();if(Z.setPipeline(this.fxPipe),Z.setBindGroup(0,this.fxBindGroupB),Z.dispatchWorkgroups(u.wx>>>3,1,u.wz>>>3),Z.end(),g>0){const U=H.beginComputePass();U.setPipeline(this.stampPipe),U.setBindGroup(0,this.stampBindGroup),U.dispatchWorkgroups(x+127>>>7,g,1),U.end()}const v=H.beginComputePass();if(v.setPipeline(this.particlesPipe),v.setBindGroup(0,this.particlesStepBindGroup),v.dispatchWorkgroups(512,1,1),v.end(),H.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([H.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const U=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=U[0],this.lastStats.fxVoxels=U[1],this.lastStats.activeBricks=U[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(H,D,Z,v=.48)=>{const U={...b,orthoH:u.wx*v};for(let rt=0;rt<3;rt++){const q=this.writeUniforms(U,1+rt*.016,.016,u.wx*.5,u.wz*.5,60+rt*12,1,1,Z),F=this.device.createCommandEncoder();if(H&1){const M=F.beginComputePass();M.setPipeline(this.fluidPipe),M.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),M.dispatchWorkgroups(32,32,1),M.end(),this.fluidFlip^=1;const E=F.beginComputePass();E.setPipeline(this.fxPipe),E.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),E.dispatchWorkgroups(u.wx>>>3,1,u.wz>>>3),E.end()}if(H&2&&g>0){const M=F.beginComputePass();M.setPipeline(this.stampPipe),M.setBindGroup(0,this.stampBindGroup),M.dispatchWorkgroups(x+127>>>7,g,1),M.end()}if(H&4){const M=F.beginComputePass();M.setPipeline(this.particlesPipe),M.setBindGroup(0,this.particlesStepBindGroup),M.dispatchWorkgroups(512,1,1),M.end()}if(H&8)if(q.triActive){const M=F.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderTriBindGroup),M.dispatchWorkgroups(q.triCols+7>>>3,q.triRows+7>>>3,1),M.end();const E=F.beginComputePass();E.setPipeline(this.triResolvePipe),E.setBindGroup(0,this.triResolveBindGroup),E.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),E.end()}else{const M=F.beginComputePass();M.setPipeline(this.renderPipe),M.setBindGroup(0,this.renderBindGroup),M.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),M.end()}if(H&16){const M=F.beginComputePass();M.setPipeline(this.bloomHPipe),M.setBindGroup(0,this.bloomHBindGroup),M.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),M.end();const E=F.beginComputePass();E.setPipeline(this.bloomVPipe),E.setBindGroup(0,this.bloomVBindGroup),E.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),E.end();const C=F.beginComputePass();C.setPipeline(this.postPipe),C.setBindGroup(0,this.postBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}this.device.queue.submit([F.finish()]),await this.device.queue.onSubmittedWorkDone()}const tt=[];for(let rt=0;rt<D;rt++){const q=rt%30/30,F=this.writeUniforms(U,1+rt*.016,.016,u.wx*.5,u.wz*.5,25+q*u.wx*.42,1,1,Z),M=performance.now(),E=this.device.createCommandEncoder();if(H&1){const C=E.beginComputePass();C.setPipeline(this.fluidPipe),C.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),C.dispatchWorkgroups(32,32,1),C.end(),this.fluidFlip^=1;const et=E.beginComputePass();et.setPipeline(this.fxPipe),et.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),et.dispatchWorkgroups(u.wx>>>3,1,u.wz>>>3),et.end()}if(H&2&&g>0){const C=E.beginComputePass();C.setPipeline(this.stampPipe),C.setBindGroup(0,this.stampBindGroup),C.dispatchWorkgroups(x+127>>>7,g,1),C.end()}if(H&4){const C=E.beginComputePass();C.setPipeline(this.particlesPipe),C.setBindGroup(0,this.particlesStepBindGroup),C.dispatchWorkgroups(512,1,1),C.end()}if(H&8)if(F.triActive){const C=E.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderTriBindGroup),C.dispatchWorkgroups(F.triCols+7>>>3,F.triRows+7>>>3,1),C.end();const et=E.beginComputePass();et.setPipeline(this.triResolvePipe),et.setBindGroup(0,this.triResolveBindGroup),et.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),et.end()}else{const C=E.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderBindGroup),C.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),C.end()}if(H&16){const C=E.beginComputePass();C.setPipeline(this.bloomHPipe),C.setBindGroup(0,this.bloomHBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const et=E.beginComputePass();et.setPipeline(this.bloomVPipe),et.setBindGroup(0,this.bloomVBindGroup),et.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),et.end();const wt=E.beginComputePass();wt.setPipeline(this.postPipe),wt.setBindGroup(0,this.postBindGroup),wt.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),wt.end()}this.device.queue.submit([E.finish()]),await this.device.queue.onSubmittedWorkDone(),tt.push(performance.now()-M)}return tt.sort((rt,q)=>rt-q),tt[Math.floor(tt.length/2)]},B=await f(1,14,!1),A=await f(2,14,!1),y=await f(4,14,!1),V=await f(8,14,!1),T=await f(8,14,!0),z=await f(16,14,!1),k=await f(31,18,!0),X=(this.lastStats.solidVoxels/1e6).toFixed(1),S=(this.lastStats.stampedVoxels/1e6).toFixed(2),O=this.lastTriActive?`Tri=${T.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",P=`${u.wx}×${u.wy}×${u.wz} (${X}M+${S}M, ${u.vramMiB}MiB): FX=${B.toFixed(2)} St=${A.toFixed(2)} Pt=${y.toFixed(2)} RnPx=${V.toFixed(2)} ${O} Bl=${z.toFixed(2)} Full=${k.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,k))} fps)`;c.push(P),console.log("[webgpu-bench]",P),t(c.join(`
`))}return this.setTier(i),this.fxPresetIdx=a,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};n(Xt,"lastInitError","");let cs=Xt;const br=new L(.3,.8,.55).normalize(),Yo=new L(.8,.45,-.25).normalize();function vr($,t){let i=($-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function Xo(){const $=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),a=document.getElementById("camera-dock"),c=document.getElementById("stats"),l=document.getElementById("pill-fps"),u=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),b=document.getElementById("inspect-banner"),g=document.getElementById("inspect-frame"),x=document.getElementById("action-clock"),f=document.getElementById("time-badge"),B=document.getElementById("move-badge"),A=document.getElementById("stam-text"),y=document.getElementById("stam-bar-fill"),V=document.getElementById("round-label"),T=document.getElementById("turn-time-text"),z=document.getElementById("turn-bar-fill"),k=document.getElementById("cast-bar-wrap"),X=document.getElementById("cast-label"),S=document.getElementById("cast-time-text"),O=document.getElementById("cast-bar-fill"),P=[0,1,2].map(e=>document.getElementById(`sand-${e}`)),H=document.getElementById("btn-rewind-sand"),D=document.getElementById("btn-fast-fwd"),Z=document.getElementById("party-bar"),v=document.getElementById("combat-bar"),U=document.getElementById("combat-toast"),tt=document.getElementById("sk-primary"),rt=document.getElementById("sk-primary-name"),q=document.getElementById("sk-special"),F=document.getElementById("sk-special-name"),M=document.getElementById("sk-guard"),E=document.getElementById("sk-evade"),C=document.getElementById("sk-evade-name"),et=[0,1,2,3].map(e=>document.getElementById(`sk-m${e}`)),wt=document.getElementById("strategy-briefing"),Te=document.getElementById("brief-title"),va=document.getElementById("brief-sub"),Tr=document.getElementById("brief-rows"),ai=document.getElementById("btn-brief-confirm"),Er=document.getElementById("compass"),Ar=document.getElementById("compass-needle"),wa=document.getElementById("compass-pitch"),Ir=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),Ue=["N","E","S","W"],Le=document.getElementById("gpu-canvas"),Si=new URLSearchParams(window.location.search),Rr=Si.get("scene"),ri=Si.get("mode"),ya=Si.get("tier"),za=Si.get("fx"),J=Rr!=="mega";$.textContent=J?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const r=J?null:await cs.tryCreate(Le);r&&(ya&&r.setTierById(ya),za&&r.setFxPreset(za));const Gr=performance.now(),_t=await wo(J?"./courtyard_3d.bin":"./hero_3d.bin"),Lt=J?null:await zo("./hero_2d.bin"),Ur=performance.now()-Gr;$.textContent="Baking static shadows and 8-light atlas…";const Ba=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let us=cs.lastInitError;const ct=new mo({antialias:!1,powerPreference:"high-performance"});ct.setPixelRatio(Math.min(window.devicePixelRatio||1,Ba?1.5:2)),ct.setSize(window.innerWidth,window.innerHeight),ct.outputColorSpace=po,ct.autoClear=!1,document.body.appendChild(ct.domElement);const Ot=ct.getContext(),Ma=Ot.getExtension("WEBGL_debug_renderer_info"),Lr=String(Ma?Ot.getParameter(Ma.UNMASKED_RENDERER_WEBGL):Ot.getParameter(Ot.RENDERER)),pt=_t.meta,de=new L(...pt.scene_min),fe=new L(...pt.scene_max),ki=new L().addVectors(de,fe).multiplyScalar(.5),ds=Math.max(40,Math.floor((fe.x-de.x)/40)*40),fs=Math.max(40,Math.floor((fe.z-de.z)/40)*40),Ci=J?1:4,Pi=[];for(let e=0;e<Ci;e++)for(let s=0;s<Ci;s++)Pi.push([s,e,s*ds,e*fs]);const hs=Pi.map(([,,e,s])=>[e,s]);let it=J?1:2;const ms=(e=it)=>J?fe.clone():new L(fe.x+ds*(e-1),fe.y,fe.z+fs*(e-1)),ps=(e=it)=>new L().addVectors(de,ms(e)).multiplyScalar(.5),ie=de.clone(),Sa=ms(2);ps(2);const ka=J?pt.lights.map(e=>({...e,pos:[...e.pos]})):pt.lights.map((e,s)=>{if(s===0)return{...e,pos:[...e.pos]};const o=hs[s%4];return{...e,pos:[e.pos[0]+o[0],e.pos[1],e.pos[2]+o[1]],radius:e.radius*1.15}}),yt=new Bo(ie,Sa,br),Ca=Array.from({length:8},()=>new dr(0,0,0,1)),Pa=Array.from({length:8},()=>new dr(0,0,0,0)),Fi={uAmbient:{value:J?.22:.2},uFillDir:{value:Yo},uFillColor:{value:new L(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:br},uKeyColor:{value:new L(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:J?.85:1.1},uKeyViewMat:{value:yt.keyViewMat},uKeyOrthoSize:{value:yt.keyOrthoSize},uKeyStaticTex:{value:yt.keyStaticRT.texture},uKeyDynTex:{value:yt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Ca},uLightColor:{value:Pa},uPlBias:{value:1.15},uPlStaticAtlas:{value:yt.plStaticAtlasRT.texture},uPlDynAtlas:{value:yt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Fa(){return it>1?ka:pt.lights}function Ta(e){const s=Fa();for(let o=0;o<Math.min(8,s.length);o++){const p=s[o],_=.86+.1*Math.sin(e*9+o*1.7)+.06*Math.sin(e*23+o);Ca[o].set(p.pos[0],p.pos[1],p.pos[2],p.radius),Pa[o].set(p.color[0],p.color[1],p.color[2],p.intensity*_)}}Ta(0);const He=new Ge,se=new Ge,_s=new Ge,Ti=new Ge,xs=new Ge,gs=e=>new Pe({glslVersion:Fe,vertexShader:_o,fragmentShader:kr,uniforms:{...Fi,uStride:{value:e}},side:xa}),oi=gs(1),bs=gs(2),vs=gs(4),Ei=new ke,ni=new ke,li=new ke;ni.visible=!1,li.visible=!1,He.add(Ei),He.add(ni),He.add(li);const Ea=[];for(let e=0;e<Pi.length;e++){const[s,o,p,_]=Pi[e],d=new ke,m=new ke,w=new ke;d.position.set(p,0,_),m.position.set(p,0,_),w.position.set(p,0,_),d.matrixAutoUpdate=!1,d.updateMatrix(),m.matrixAutoUpdate=!1,m.updateMatrix(),w.matrixAutoUpdate=!1,w.updateMatrix(),Ei.add(d),ni.add(m),li.add(w),Ea.push({gx:s,gz:o,q1:d,q2:m,q4:w});for(const R of _t.static1x){const G=new bt(R.geometry,oi);if(G.position.set(R.origin[0],R.origin[1],R.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),d.add(G),s<2&&o<2){const N=new bt(R.geometry,yt.orthoMat1x);N.position.set(R.origin[0]+p,R.origin[1],R.origin[2]+_),N.matrixAutoUpdate=!1,N.updateMatrix(),_s.add(N)}}for(const R of _t.static2x){const G=new bt(R.geometry,bs);G.position.set(R.origin[0],R.origin[1],R.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),m.add(G)}for(const R of _t.static4x){const G=new bt(R.geometry,vs);G.position.set(R.origin[0],R.origin[1],R.origin[2]),G.matrixAutoUpdate=!1,G.updateMatrix(),w.add(G)}}yt.bakeStatic(ct,_s,ka,1),_s.clear();const We=new L(...pt.lights[0].pos),Aa=pt.lights[0].radius+40,Ai=[];for(const e of pt.spots_100)Ai.push([e[0],e[1],e[2]]);if(!J)for(let e=0;e<900;e++){const s=pt.spots_100[e%pt.spots_100.length],o=e<100?1+e%3:e%hs.length,[p,_]=hs[o],d=e>=100?(e*37%19-9)*2:0,m=e>=100?(e*53%19-9)*2:0;Ai.push([s[0]+p+d,s[1],s[2]+_+m])}const Zt=[];for(let e=0;e<Ai.length;e++){const s=Ai[e],o=e%_t.knights1x.length,p=new L(s[0],s[1],s[2]),_=p.distanceTo(We)<=Aa,d=new bt(_t.knights1x[o][0],oi);d.position.copy(p),d.matrixAutoUpdate=!1,d.updateMatrix(),se.add(d);const m=new bt(_t.knights1x[o][0],yt.orthoMat1x);m.position.copy(p),m.matrixAutoUpdate=!1,m.updateMatrix(),Ti.add(m);const w=new bt(_t.knights1x[o][0],yt.pointMat1x);w.position.copy(p),w.matrixAutoUpdate=!1,w.updateMatrix(),w.visible=_,xs.add(w),Zt.push({main:d,key:m,pl:w,arch:o,phase:e*.137,nearFire:_,spot:s})}const De=[];if(pt.sculpted_chars&&_t.sculpted.length>0){const e=[];for(let s=0;s<pt.sculpted_chars.length;s++){const o=pt.sculpted_chars[s];e.push({archIdx:s,pos:o.pos,hover:o.id==="spectral_steed",label:o.label})}if(pt.extra_sculpted)for(const s of pt.extra_sculpted)e.push({archIdx:s.arch_idx,pos:s.pos,hover:!1,label:s.label});for(const s of e){const o=_t.sculpted[s.archIdx];if(!o)continue;const p=new L(...s.pos),_=p.distanceTo(We)<=Aa+40,d=new bt(o.g1x,oi);d.position.copy(p),d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.updateMatrix(),se.add(d);const m=new bt(o.g1x,yt.orthoMat1x);m.position.copy(p),m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.updateMatrix(),Ti.add(m);const w=new bt(o.g1x,yt.pointMat1x);w.position.copy(p),w.frustumCulled=!1,w.matrixAutoUpdate=!1,w.updateMatrix(),w.visible=_,xs.add(w),De.push({main:d,key:m,pl:w,archIdx:s.archIdx,spot:s.pos,hover:s.hover,label:s.label})}}const he=new L;for(const e of pt.hero_spots)he.x+=e[0],he.y+=e[1]+.55*pt.kh,he.z+=e[2];he.divideScalar(pt.hero_spots.length);const Oe=So(he,We,Fi);se.add(Oe.group),Ti.add(Oe.shadowGroup);const ws=Fr();function ys(e,s,o,p,_,d,m,w,R,G,N){const Q=new ga;Q.setAttribute("position",new Pt(ws.position,3)),Q.setAttribute("aFaceId",new Pt(ws.faceId,1)),Q.setIndex(new Pt(ws.index,1));const ut=new Float32Array(e*4),At=new Float32Array(e*4);let at=N;const dt=()=>(at=at*1664525+1013904223>>>0,at/4294967296);for(let ot=0;ot<e;ot++)ut[ot*4]=dt()*o.x,ut[ot*4+1]=dt()*o.y,ut[ot*4+2]=dt()*o.z,ut[ot*4+3]=dt(),At[ot*4]=w[0],At[ot*4+1]=w[1],At[ot*4+2]=w[2],At[ot*4+3]=R+dt()*(G-R);Q.setAttribute("aSeed",new si(ut,4)),Q.setAttribute("aColor",new si(At,4)),Q.instanceCount=e;const K=new L(_,d,m),lt=new Pe({glslVersion:Fe,vertexShader:go,fragmentShader:xo,uniforms:{uTime:{value:12},uBoxOrigin:{value:s},uBoxSize:{value:o},uVelocity:{value:p},uVoxSize:{value:K.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:xa}),j=new bt(Q,lt);return j.frustumCulled=!1,{mesh:j,mat:lt,geo:Q,baseSize:K}}const zs=ds*2+80,Bs=fs*2+80,jt=ys(24e3,new L(ie.x-20,ie.y,ie.z-20),new L(zs,440,Bs),new L(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Kt=ys(24e3,new L(ie.x-20,ie.y,ie.z-20),new L(zs,440,Bs),new L(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Qt=ys(1e4,new L(ie.x-40,Sa.y+40,ie.z-40),new L(zs,36,Bs),new L(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);se.add(jt.mesh),se.add(Kt.mesh),se.add(Qt.mesh);const Ht=new Mo,Ii=new Ge,Hr=new Mi(-1,1,1,-1,-1,1),Ia={value:new ee(0,0)},Ra={value:.234},Ga={value:new ee(window.innerWidth,window.innerHeight)},Ua=e=>new Pe({glslVersion:Fe,vertexShader:vo,fragmentShader:bo,uniforms:{...Fi,uInstOffset:{value:e},uPanPx:Ia,uScale:Ra,uViewport:Ga},depthTest:!1,depthWrite:!1,side:ns}),La=Ua(new L(0,0,0));let $e=null,ae=null;const ci=[];if(Lt){$e=new bt(Lt.heroStatic,La),$e.frustumCulled=!1,$e.renderOrder=0,Ii.add($e),ae=new bt(Lt.fullStatic,La),ae.frustumCulled=!1,ae.visible=!1,ae.renderOrder=0,Ii.add(ae);for(let e=0;e<pt.spots_100.length;e++){const s=pt.spots_100[e],o=e%Lt.knights.length,p=Ua(new L(s[0],s[1],s[2])),_=new bt(Lt.knights[o][0],p);_.frustumCulled=!1;const d=s[0]+s[1]+s[2];_.renderOrder=10+d,Ii.add(_),ci.push({mesh:_,mat:p,arch:o,phase:e*.137,spot:s,depth:d})}}let Ri=0,Ms=0;function Wr(){const e=performance.now(),s=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],o=s[Ri%s.length];Ri++;const p=new L(We.x+o[0],We.y-1,We.z+o[1]),_=11;let d=0;const m=(w,R)=>{for(const G of w){const N=G.origin[0],Q=G.origin[1],ut=G.origin[2],At=16*R;if(p.x+_<N||p.x-_>N+At||p.y+_<Q||p.y-_>Q+At||p.z+_<ut||p.z-_>ut+At)continue;const at=G.geometry.getAttribute("aPos"),dt=G.geometry.getAttribute("aColor"),K=at.array,lt=dt.array;let j=!1;for(let ot=0;ot<at.count;ot++){const Yt=N+K[ot*3]*R,Mt=Q+K[ot*3+1]*R,Gt=ut+K[ot*3+2]*R,Ft=Yt-p.x,ze=Mt-p.y,Qe=Gt-p.z,Be=Math.hypot(Ft,ze*.7,Qe);if(Be<_){const Je=Math.round((1-Be/_)*6.5/R);K[ot*3+1]=Math.max(0,K[ot*3+1]-Je);const vt=Math.max(0,1-Be/(_*.55));lt[ot*3]=Math.min(255,Math.round(lt[ot*3]*.25+vt*185)),lt[ot*3+1]=Math.min(255,Math.round(lt[ot*3+1]*.22+vt*65)),lt[ot*3+2]=Math.round(lt[ot*3+2]*.2),j=!0}}j&&(at.needsUpdate=!0,dt.needsUpdate=!0,d++)}};m(_t.static1x,1),m(_t.static2x,2),m(_t.static4x,4),Ms=performance.now()-e,Oe.triggerExplosion(new L(p.x,p.y+5,p.z)),Ht.invalidateCache(),console.log(`[crater] Carved ${d} chunks in ${Ms.toFixed(2)} ms`)}const Ss=J?125:pt.kh*Math.sqrt(2/3)/.3,ks=J?285:520,Ha=()=>J?430:520*Math.max(2,it),Dr=()=>J?680:760*Math.max(2,it),Or=J?950:2100,St=new Mi(-100,100,100,-100,10,6400);let W=!J&&r&&ri!=="tri2d"&&ri!=="3d"&&ri!=="2d"?"gpu":ri==="3d"?"3d":ri==="2d"&&Lt?"2d":"tri2d";const Ne=Math.atan(1/Math.SQRT2),I={camX:r?r.tier.wx*.5:256,camY:r?r.tier.wy>=256?48:38:48,camZ:r?r.tier.wz*.5:256,orthoH:r?r.tier.wx*.36:184,yaw:Math.PI*.25,pitch:Ne};let Wt=!0,re=0,me=!1,Ee=!1,Wa=Math.PI*.25,Cs=0,Ps=Ne,Gi=Math.PI*.25,Ve=1,Da=.34;function pe(e,s=.34){re=(e%4+4)%4,Gi=Math.PI*.25+re*(Math.PI*.5),Wa=I.yaw,Cs=vr(Gi,I.yaw),Ps=I.pitch,Math.abs(Cs)<.002&&Math.abs(I.pitch-Ne)<.002?(I.yaw=Gi,I.pitch=Ne,me=!1,Ee=!1,Ve=1,Dt(!1)):(me=!0,Ee=!0,Ve=0,Da=s,Dt(!0,`Snapping to ${Ue[re]} (${re*90}°) locked isometric…`))}let _e=I.orthoH,Ui=I.camX,Li=I.camZ,oe=1.4,ui=0,st=!1;function Oa(){if(!r)return;const e=r.tier;I.camX=e.wx*.5,I.camY=e.wy>=256?48:38,I.camZ=e.wz*.5,I.orthoH=e.wx*.36,_e=I.orthoH,Ui=I.camX,Li=I.camZ,oe=1.1,st=!0}let ne=!Ba,di=!1,xe=!J,xt=J?Zt.length:100,ge=8,Ut="auto",kt=J?0:2,Tt=J?"wide":"hero",fi=!0;const Ae=Math.atan(1/Math.SQRT2),$r=.16,Nr=1.44;let gt=0,Et=0,Rt=Ae,be=!1,le=!1,$a=0,Fs=0,Ts=Ae,Hi=0,qe=1,Na=.34;const Wi=J?ks:Ss,hi=new L(ki.x,de.y+60,ki.z),Di=J?hi:he;let ft=Wi,$t=Wi;const zt=Di.clone(),Nt=Di.clone();let ve=!1,ce=1,Va=.44,Es=Wi,Oi=Wi;const qa=Di.clone(),$i=Di.clone();let Vt=12,Ye=8,we="",Xe={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},Ie=!1,ht=0;const Ni=new rs(.24,.34,.56);function Vr(){const e=window.innerWidth/Math.max(1,window.innerHeight),s=1/Math.max(1.2,e),o=Math.min(410,640*s),p=o*.74,_=Math.min(820,1260*s),d=_*.78;return{b1Lo:p,b1Hi:o,b2Lo:d,b2Hi:_}}function Ze(){return Ut==="1x"?1:Ut==="2x"?2:Ut==="4x"?4:ht<.5?1:ht<1.5?2:4}function Ya(e,s){Ei.visible=e===1,ni.visible=e===2,li.visible=e===4;const o=e===4?vs:e===2?bs:oi,p=e===4?yt.orthoMat4x:e===2?yt.orthoMat2x:yt.orthoMat1x,_=it>1?xt:Math.min(xt,100);for(let d=0;d<_;d++){const m=Zt[d],w=e===4?_t.knights4x[m.arch]:e===2?_t.knights2x[m.arch]:_t.knights1x[m.arch],R=Math.floor(((s/1.6+m.phase)%1+1)%1*w.length)%w.length,G=w[R];m.main.geometry=G,m.main.material=o,m.key.geometry=G,m.key.material=p,m.nearFire&&(m.pl.geometry=G);const N=e>1?Math.round(m.spot[0]/e)*e:m.spot[0],Q=e>1?Math.round(m.spot[1]/e)*e:m.spot[1],ut=e>1?Math.round(m.spot[2]/e)*e:m.spot[2];(m.main.position.x!==N||m.main.position.y!==Q||m.main.position.z!==ut)&&(m.main.position.set(N,Q,ut),m.main.updateMatrix(),m.key.position.set(N,Q,ut),m.key.updateMatrix(),m.pl.position.set(N,Q,ut),m.pl.updateMatrix())}for(const d of De){const m=_t.sculpted[d.archIdx],w=e===4?m.g4x:e===2?m.g2x:m.g1x;d.main.geometry=w,d.main.material=o,d.key.geometry=w,d.key.material=p,d.pl.visible&&(d.pl.geometry=w);const R=d.hover?Math.round(Math.sin(s*2.2)*2)*e:0,G=e>1?Math.round(d.spot[0]/e)*e:d.spot[0],N=(e>1?Math.round(d.spot[1]/e)*e:d.spot[1])+R,Q=e>1?Math.round(d.spot[2]/e)*e:d.spot[2];(d.main.position.x!==G||d.main.position.y!==N||d.main.position.z!==Q)&&(d.main.position.set(G,N,Q),d.main.updateMatrix(),d.key.position.set(G,N,Q),d.key.updateMatrix(),d.pl.position.set(G,N,Q),d.pl.updateMatrix())}Oe.update(s,0,e),Xa(e)}function Xa(e){const s=Math.max(1,ft/160),o=Math.max(.09,Math.min(1,Math.pow(s,-1.18))),p=Math.max(.12,Math.min(1,Math.pow(s,-1.05))),_=Math.max(.25,Math.min(1,Math.pow(s,-.55))),d=e>=4?1:Kt.baseSize.y;jt.mat.uniforms.uVoxSize.value.set(jt.baseSize.x*e,jt.baseSize.y*e,jt.baseSize.z*e),Kt.mat.uniforms.uVoxSize.value.set(Kt.baseSize.x*e,d*e,Kt.baseSize.z*e),Qt.mat.uniforms.uVoxSize.value.set(Qt.baseSize.x*e,Qt.baseSize.y*e,Qt.baseSize.z*e),jt.mat.uniforms.uAlphaScale.value=p,Kt.mat.uniforms.uAlphaScale.value=o,Qt.mat.uniforms.uAlphaScale.value=_;const m=(J?.35:1)*(e>=4?.55:e>=2?.78:1);jt.geo.instanceCount=Math.round((kt===3?16e3:8e3)*m),Kt.geo.instanceCount=Math.round((kt===3?16e3:1e4)*m),Qt.geo.instanceCount=Math.round((kt===3?8e3:3500)*m)}function Bt(){const e=W==="gpu"&&r!==null;Le.style.display=e?"block":"none",ct.domElement.style.display=e?"none":"block",x.style.display=e?"flex":"none",Z.style.display=e?"flex":"none",v.style.display=e?"flex":"none",e&&r&&(r.resize(window.innerWidth,window.innerHeight),r.reconfigureContext());const s=Ze();Ei.visible=s===1,ni.visible=s===2,li.visible=s===4;for(const _ of Ea){const d=_.gx<it&&_.gz<it;_.q1.visible=d,_.q2.visible=d,_.q4.visible=d}Fi.uLightCount.value=ge,Oe.setVisible(xe),Ht.quadMat.uniforms.uGridLine.value=di?.55:0;const o=it>1?xt:Math.min(xt,Math.min(100,Zt.length));for(let _=0;_<Zt.length;_++){const d=_<o,m=Zt[_];m.main.visible=d,m.key.visible=d,m.pl.visible=d&&m.nearFire;const w=s>1?Math.round(m.spot[0]/s)*s:m.spot[0],R=s>1?Math.round(m.spot[1]/s)*s:m.spot[1],G=s>1?Math.round(m.spot[2]/s)*s:m.spot[2];(m.main.position.x!==w||m.main.position.y!==R||m.main.position.z!==G)&&(m.main.position.set(w,R,G),m.main.updateMatrix(),m.key.position.set(w,R,G),m.key.updateMatrix(),m.pl.position.set(w,R,G),m.pl.updateMatrix()),_<ci.length&&(ci[_].mesh.visible=_<Math.min(xt,100))}for(const _ of De){const d=s>1?Math.round(_.spot[0]/s)*s:_.spot[0],m=s>1?Math.round(_.spot[1]/s)*s:_.spot[1],w=s>1?Math.round(_.spot[2]/s)*s:_.spot[2];!_.hover&&(_.main.position.x!==d||_.main.position.y!==m||_.main.position.z!==w)&&(_.main.position.set(d,m,w),_.main.updateMatrix(),_.key.position.set(d,m,w),_.key.updateMatrix(),_.pl.position.set(d,m,w),_.pl.updateMatrix())}jt.mesh.visible=kt===1||kt===3,Kt.mesh.visible=kt===2||kt===3,Qt.mesh.visible=kt>0;const p=J?.35:1;if(jt.geo.instanceCount=Math.round((kt===3?16e3:8e3)*p),Kt.geo.instanceCount=Math.round((kt===3?16e3:1e4)*p),Qt.geo.instanceCount=Math.round((kt===3?8e3:3500)*p),$e&&ae){const _=ft>230||Tt!=="hero";$e.visible=!_,ae.visible=_}}function qr(){const e=window.innerWidth,s=window.innerHeight,o=e/Math.max(1,s),p=ft*.5,_=p*o;St.left=-_,St.right=_,St.top=p,St.bottom=-p,St.updateProjectionMatrix();const d=Math.cos(Rt),m=Math.sin(Rt),w=Math.PI*.25-Et,R=new L(Math.cos(w)*d,m,Math.sin(w)*d);St.position.copy(zt).addScaledVector(R,Or),St.up.set(0,1,0),St.lookAt(zt),St.updateMatrixWorld(!0),Ga.value.set(e,s);const G=zt.x-zt.z,N=-zt.x+2*zt.y-zt.z;Ia.value.set(-G*17.320508,-N*10);const Q=s*Math.sqrt(2/3)/(ft*20);Ra.value=Q}function Yr(e){const s=W==="2d"?1:Ze(),o=s===4?vs:s===2?bs:oi,p=s===4?yt.orthoMat4x:s===2?yt.orthoMat2x:yt.orthoMat1x,_=it>1?xt:Math.min(xt,Zt.length);for(let d=0;d<_;d++){const m=Zt[d],w=s===4?_t.knights4x[m.arch]:s===2?_t.knights2x[m.arch]:_t.knights1x[m.arch],R=Math.floor(((e/1.6+m.phase)%1+1)%1*w.length)%w.length,G=w[R];if(m.main.geometry=G,m.main.material=o,m.key.geometry=G,m.key.material=p,m.nearFire&&(m.pl.geometry=G),Lt&&d<ci.length){const N=ci[d];N.mesh.geometry=Lt.knights[N.arch][R]}}for(const d of De){const m=_t.sculpted[d.archIdx],w=s===4?m.g4x:s===2?m.g2x:m.g1x;if(d.main.geometry=w,d.main.material=o,d.key.geometry=w,d.key.material=p,d.pl.visible&&(d.pl.geometry=w),d.hover){const R=Math.round(Math.sin(e*2.2)*2)*s,G=s>1?Math.round(d.spot[0]/s)*s:d.spot[0],N=(s>1?Math.round(d.spot[1]/s)*s:d.spot[1])+R,Q=s>1?Math.round(d.spot[2]/s)*s:d.spot[2];d.main.position.y!==N&&(d.main.position.set(G,N,Q),d.main.updateMatrix(),d.key.position.set(G,N,Q),d.key.updateMatrix(),d.pl.position.set(G,N,Q),d.pl.updateMatrix())}}}function As(e,s,o,p=!0){const _=W==="2d"?1:Ze();o||(Yr(e),Ta(e),Oe.update(e,s,_),jt.mat.uniforms.uTime.value=e,Kt.mat.uniforms.uTime.value=e,Qt.mat.uniforms.uTime.value=e),Xa(_),qr(),o||yt.updateDynamic(ct,Ti,xs,Fa()[0],_);const d=window.innerWidth,m=window.innerHeight,w=d/Math.max(1,m);if(W==="tri2d"&&!o){const R=Ut==="auto"&&ht>.005&&ht<.995,G=Ut==="auto"&&ht>1.005&&ht<1.995;if(R||G){const N=R?1:2,Q=R?2:4,ut=R?ht:ht-1;Xe=Ht.renderBlended(ct,St,zt,ft,w,gt,He,se,Ni,N,Q,ut,At=>Ya(At,e),d,m),Ya(_,e)}else{const N=Ht.configureForCamera(St,zt,ft,w,gt,_)+`|L${ge}|D${Ri}|W${it}`;Xe=Ht.render(ct,Ot,He,se,Ni,N,ne&&p,d,m)}}else W==="2d"&&!o?(ct.setRenderTarget(null),ct.setScissorTest(!1),ct.setViewport(0,0,d,m),ct.setClearColor(Ni,1),ct.clear(!0,!0,!1),ct.render(Ii,Hr)):(ct.setRenderTarget(null),ct.setScissorTest(!1),ct.setViewport(0,0,d,m),ct.setClearColor(Ni,1),ct.clear(!0,!0,!1),ct.render(He,St),ct.render(se,St))}let mi=!1;async function Is(){if(mi)return;if(mi=!0,W==="gpu"&&r){c.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{we=await r.runCeilingBench(d=>{we=d,c.textContent=`Running WebGPU Compute Ceiling Bench…
${d}`})}finally{mi=!1}return}const e={renderMode:W,useTriCache:ne,showProps:xe,nKnights:xt,nLights:ge,lodMode:Ut,worldGrid:it,weatherIdx:kt,viewPreset:Tt,camSize:ft,yaw:Et,pitch:Rt,angleIdx:gt,lodPos:ht,tgt:zt.clone()},s=J?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],p=[J?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],_=new Uint8Array(4);for(const d of s){W=d.mode,ne=d.cache,it=d.grid,xe=!J,xt=d.knights,ge=d.lights,Ut=d.lod,ht=d.lod==="4x"?2:d.lod==="2x"?1:0,kt=d.weather,Tt=d.view,gt=0,Et=0,Rt=Ae,ft=d.view==="mega"?Ha():d.view==="wide"?ks:Ss,zt.copy(d.view==="mega"?it>1?ps(it):hi:d.view==="wide"?J?hi:ki:he),Ht.invalidateCache(),Bt();for(let N=0;N<10;N++)As(Vt+N*.016,.016,!1),Ot.readPixels(0,0,1,1,Ot.RGBA,Ot.UNSIGNED_BYTE,_),await new Promise(Q=>requestAnimationFrame(Q));const m=[];for(let N=0;N<30;N++){const Q=performance.now();As(Vt+N*.016,.016,!1),Ot.readPixels(0,0,1,1,Ot.RGBA,Ot.UNSIGNED_BYTE,_),m.push(performance.now()-Q),await new Promise(ut=>requestAnimationFrame(ut))}m.sort((N,Q)=>N-Q);const w=m[Math.floor(m.length/2)],R=m[Math.floor(m.length*.95)],G=`${d.name.padEnd(20)} med=${w.toFixed(2)} ms  p95=${R.toFixed(2)} ms  (${(1e3/Math.max(.01,w)).toFixed(0)} fps)`;p.push(G),console.log("[web-bench]",G),we=p.join(`
`),c.textContent=`Running benchmark (${p.length-1}/${s.length})...
${we}`}W=e.renderMode,ne=e.useTriCache,it=e.worldGrid,xe=e.showProps,xt=e.nKnights,ge=e.nLights,Ut=e.lodMode,ht=e.lodPos,kt=e.weatherIdx,Tt=e.viewPreset,ft=e.camSize,$t=e.camSize,gt=e.angleIdx,Et=e.yaw,Rt=e.pitch,zt.copy(e.tgt),Nt.copy(e.tgt),Ht.invalidateCache(),Bt(),Y(),mi=!1}const Vi=document.getElementById("btn-mode"),Rs=document.getElementById("btn-gpu-tier-top"),Gs=document.getElementById("btn-gpu-fx-top"),Us=document.getElementById("btn-gpu-tod-top"),qi=document.getElementById("btn-gpu-tactics-top"),Za=document.getElementById("btn-gpu-bench-top"),Ls=document.getElementById("btn-gpu-tier"),Hs=document.getElementById("btn-gpu-fx"),Ws=document.getElementById("btn-gpu-tod"),Ds=document.getElementById("btn-gpu-weather"),Os=document.getElementById("btn-gpu-map"),Yi=document.getElementById("btn-gpu-tactics"),$s=document.getElementById("btn-gpu-elem"),Ns=document.getElementById("btn-gpu-turn"),Vs=document.getElementById("btn-gpu-clear-craters"),Xi=document.getElementById("btn-world"),qs=document.getElementById("btn-turn"),pi=document.getElementById("btn-cache"),_i=document.getElementById("btn-grid"),xi=document.getElementById("btn-props"),Ys=document.getElementById("btn-crater-quick"),Xs=document.getElementById("btn-view-quick"),Zi=document.getElementById("btn-drawer"),Zs=document.getElementById("btn-knights"),ji=document.getElementById("btn-lights"),Ki=document.getElementById("btn-weather"),js=document.getElementById("btn-bench"),Xr=document.getElementById("btn-rot-l"),Zr=document.getElementById("btn-rot-r"),jr=document.getElementById("btn-zoom-in"),Kr=document.getElementById("btn-zoom-out");function Ks(e){i.classList.toggle("collapsed",!e),Zi.textContent=e?"Controls ▴":"Controls ▾",Zi.classList.toggle("active",e)}function Dt(e,s){g.classList.toggle("visible",e),b.classList.toggle("visible",e),wa.classList.toggle("visible",e),s&&(b.textContent=s)}function Qs(){const e=W==="gpu"?I.yaw-Math.PI*.25:Et,s=W==="gpu"?I.pitch:Rt,o=e*180/Math.PI;Ar.style.transform=`rotate(${-o.toFixed(1)}deg)`;const p=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let d=0;d<4;d++)Ir[d].classList.toggle("nearest",d===p);const _=Math.round(s*180/Math.PI);wa.textContent=`${_}°`}const Js=[];for(const e of Ce){const s=document.createElement("div");s.className="hero-card";const o=e.isSoloAce?"⚡ SOLO ACE":`👑 ${e.subMax}/${e.subMax}`;s.innerHTML=`<div class="hero-top"><span><span class="hero-key">[${e.idx+1}]</span> ${e.name}</span><span class="hero-tag cpu">🤖 CPU</span></div><div class="hero-sub"><span>${e.role}</span><span>${e.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-tstam-row"><span>TURN CAP</span><span class="hero-tstam-val">${e.stamMaxS.toFixed(1)}s</span></div><div class="hero-tstam-track"><div class="hero-tstam-fill" style="width:100%"></div></div><div class="hero-squad-row"><span class="hero-squad-badge${e.isSoloAce?" solo":""}">${o}</span><span class="strat-pill strat-assault" title="Click to assign Commander & Squad Strategy [G]">⚔️ ASSAULT</span></div><div class="hero-cast-fill"></div>`,s.title=`${e.name} (${e.role}) — ${e.desc}`,s.onclick=()=>{if(r&&r.selectHero(e.idx)){const _=r.getActiveHeroWorldPos();_&&(I.camX=_[0],I.camZ=_[1]),st=!0,nt(!0),Y()}};const p=s.querySelector(".strat-pill");p.onclick=_=>{if(_.stopPropagation(),!r)return;const d=r.cycleCommanderStrategy(e.idx),m=te[d]??te[0];U.textContent=`📋 ${e.name.toUpperCase()} → ${m.icon} ${m.name}`,U.className="visible guard",je=performance.now()+1500,st=!0,nt(!0)},Z.appendChild(s),Js.push(s)}const ta=[];for(const e of Ce){const s=document.createElement("div");s.className="brief-row";const o=te.map(p=>`<button class="brief-sbtn" data-strat="${p.code}" title="${p.desc}">${p.icon} ${p.name}</button>`).join("");s.innerHTML=`<div class="brief-row-top"><span>[${e.idx+1}] ${e.name} · ${e.role}</span><span class="brief-meta"></span></div><div class="brief-btns">${o}</div><div class="brief-desc"></div>`,s.querySelectorAll(".brief-sbtn").forEach(p=>{p.onclick=()=>{if(!r)return;const _=parseInt(p.dataset.strat||"0",10);r.setCommanderStrategy(e.idx,_),st=!0,nt(!0)}}),Tr.appendChild(s),ta.push(s)}ai.onclick=()=>{r&&(r.nextTurn(Vt),st=!0,nt(!0),Y())};let ja=0,je=0,ea=!1;function gi(){if(!r)return[256,256];const e=r.tier.wx/512,s=r.getBloodUnits(),o=r.getBloodHud();if(ua)return[la,ca];const p=o?s[o.selectedIdx]:s[0];let _=1/0,d=256*e,m=196*e;for(const w of s){if(!w.alive||w.team!==1)continue;const R=p?w.posX-p.posX:0,G=p?w.posZ-p.posZ:0,N=R*R+G*G;N<_&&(_=N,d=w.posX*e,m=w.posZ*e)}return[d,m]}function Qr(e){const s=ko[e];s&&(U.textContent=s.text,U.className=`visible ${s.cls}`,je=performance.now()+1650)}let Ka=0;function nt(e=!1){if(!r||W!=="gpu")return;const s=performance.now();if(je>0&&s>=je&&(U.classList.remove("visible"),je=0),!e&&s-Ka<50)return;Ka=s;const o=r.getBloodHud();if(!o)return;o.combatEventSeq>ja&&(ja=o.combatEventSeq,o.lastCombatEvent>0&&Qr(o.lastCombatEvent));const p=o.activeSide===2,_=o.activeSide===1,d=o.timeLeftMs/1e3,m=Math.max(.1,o.timeMaxMs/1e3);V.textContent=p?`📋 BRIEFING R${o.round} · ${o.aliveHeroes}v${o.aliveEnemies}`:`${_?"⚔️ ENEMY":"🛡️ PLAYER"} R${o.round} · ${o.aliveHeroes}v${o.aliveEnemies}`,T.textContent=`${d.toFixed(1)}s / ${m.toFixed(0)}s`,z.style.width=`${Math.max(0,Math.min(100,d/m*100)).toFixed(1)}%`,z.classList.toggle("enemy",_),wt.classList.toggle("visible",p),p&&(o.nextSide===1?(Te.textContent="📋 END OF PLAYER TURN · SET ORDERS FOR ENEMY TURN",va.textContent="All units recentered to whole square spaces · Dictate how your Commanders & CPU Squads fight during Enemy Turn",ai.textContent="⚔️ Start Enemy Turn (20s) [Enter]",ai.classList.add("enemy-next")):(Te.textContent=`📋 ROUND ${o.round} BRIEFING · ASSIGN COMMANDER STRATEGIES`,va.textContent=`All units recentered to whole square spaces · Fresh Turn Stamina ready — set strategies for Round ${o.round}`,ai.textContent=`▶ Begin Round ${o.round} (20s) [Enter]`,ai.classList.remove("enemy-next"))),D.style.display=_?"inline-block":"none",D.classList.toggle("active",r.isEnemyFastForward),D.textContent=r.isEnemyFastForward?"⏩ 4× ON":"⏩ 4× Speed";const w=Co[o.activeMoveState]??"IDLE",R=o.activeGuardState===3?"⚡ PARRY!":o.activeGuardState===2?"✨ PARRY RDY":w;B.textContent=p?"📋 STRATEGY PHASE":_?"🤖 ALL CPU · LIVE":`${R} · Y${o.activeAltY}`,B.className=p?"guard":_?"sprint":o.activeMoveState===8||o.activeGuardState>=1&&o.activeGuardState<=3?"guard":o.activeMoveState===9||o.activeGuardState===4?"evade":o.activeMoveState===5?"fly":o.activeMoveState===2||o.activeMoveState===7?"sprint":o.activeMoveState===4?"climb":o.activeMoveState===6?"crawl":"";const G=Ce[o.selectedIdx]??Ce[0];rt.textContent=`⚔️ ${G.primaryName}`,F.textContent=`💥 ${G.specialName}`,C.textContent=`💨 ${G.evadeName}`,M.classList.toggle("guard-on",!_&&(o.activeGuardState===1||o.activeGuardState===2||o.activeGuardState===3)),E.classList.toggle("evade-on",!_&&(o.activeMoveState===9||o.activeGuardState===4));const N=o.activeTurnStamMs/1e3,Q=Math.max(.1,o.activeTurnStamMaxMs/1e3),ut=Math.max(0,Math.min(100,N/Q*100));A.textContent=`${N.toFixed(1)}s / ${Q.toFixed(1)}s`,y.style.width=`${ut.toFixed(1)}%`;const At=!_&&!p&&o.activeCastRemMs>0&&o.activeCastTotalMs>0,at=!_&&!p&&o.activeTurnStamMs<=0;if(p)f.textContent=o.nextSide===1?"📋 SET ENEMY-TURN ORDERS":`📋 ROUND ${o.round} STRATEGY PHASE`,f.className="casting",k.style.display="none";else if(_)f.textContent=`⚔️ ENEMY TURN (${d.toFixed(1)}s · CPU FIGHTING)`,f.className="enemy",k.style.display="none";else if(At){const K=o.activeCastRemMs/1e3,lt=Math.max(0,Math.min(100,(1-o.activeCastRemMs/o.activeCastTotalMs)*100)),j=o.activeRole===2?"CHANNELING SPELL":o.activeRole===1?"DRAWING BOW":"WINDING UP";f.textContent=`⚡ ${j} (${K.toFixed(1)}s)`,f.className="casting",k.style.display="flex",X.textContent=j,S.textContent=`${K.toFixed(1)}s`,O.style.width=`${lt.toFixed(1)}%`}else if(at)f.textContent="⚡ HERO TIRED — SWITCH [1-3] / [Tab]",f.className="tired",k.style.display="none";else if(o.timeFlowing)f.textContent="▶ TIME FLOWING · ALLIES 🤖",f.className="flowing",k.style.display="none";else{const K=o.activeEnemyCasts>0||o.activeProjectiles>0?` · ${o.activeEnemyCasts} Casts / ${o.activeProjectiles} Bolts`:"";f.textContent=`⏸ TIME FROZEN${K}`,f.className="",k.style.display="none"}for(let K=0;K<3;K++)P[K].classList.toggle("spent",K>=o.sandCharges);H.disabled=o.sandCharges<=0||o.checkpointCount<=0,H.textContent=`⏳ Rewind (${o.sandCharges}/${o.sandMax}) [U]`;const dt=r.getBloodUnits();for(let K=0;K<Js.length;K++){const lt=Js[K],j=dt[K];if(!j)continue;const ot=!_&&K===o.selectedIdx&&j.alive,Yt=!_&&j.alive&&j.turnStamLeft<=.01;lt.classList.toggle("active",ot),lt.classList.toggle("tired",Yt),lt.classList.toggle("dead",!j.alive);const Mt=lt.querySelector(".hero-tag");Mt&&(j.alive?ot&&Yt?(Mt.textContent="⚡ TIRED",Mt.className="hero-tag tired"):ot?(Mt.textContent="🎮 YOU",Mt.className="hero-tag you"):Yt?(Mt.textContent="🤖 CPU·0s",Mt.className="hero-tag tired"):(Mt.textContent="🤖 CPU",Mt.className="hero-tag cpu"):(Mt.textContent="KO",Mt.className="hero-tag"));const Gt=j.maxHp>0?Math.max(0,Math.min(100,(j.chp+j.mhp)/j.maxHp*100)):0,Ft=lt.querySelector(".hero-hp-fill");Ft&&(Ft.style.width=`${Gt.toFixed(0)}%`);const ze=j.turnStamMax>.01?Math.max(0,Math.min(100,j.turnStamLeft/j.turnStamMax*100)):0,Qe=lt.querySelector(".hero-tstam-fill");Qe&&(Qe.style.width=`${ze.toFixed(0)}%`);const Be=lt.querySelector(".hero-tstam-val");Be&&(Be.textContent=`${Math.max(0,j.turnStamLeft).toFixed(1)}s / ${j.turnStamMax.toFixed(1)}s`);const Je=lt.querySelector(".hero-cast-fill");if(Je){const It=j.castTotal>.01&&j.castRem>0?(1-j.castRem/j.castTotal)*100:0;Je.style.width=`${It.toFixed(0)}%`}const vt=Ce[K],bi=lt.querySelector(".hero-squad-badge");if(bi&&vt)if(vt.isSoloAce)bi.textContent="⚡ SOLO ACE";else{let It=0;for(const Ct of dt)Ct.isSubunit&&Ct.commanderIdx===K&&Ct.alive&&It++;bi.textContent=`👑 ${It}/${vt.subMax} Squad`}const Re=lt.querySelector(".strat-pill");if(Re){const It=te[j.strategy]??te[0];Re.textContent=`${It.icon} ${It.name}`,Re.className=`strat-pill ${It.cls}`}if(p&&ta[K]&&vt){const It=ta[K];It.classList.toggle("dead",!j.alive);let Ct=0;for(const ei of dt)ei.isSubunit&&ei.commanderIdx===K&&ei.alive&&Ct++;const ti=vt.isSoloAce?"⚡ SOLO BATTLE ACE (+35% Power)":`👑 ${Ct}/${vt.subMax} CPU Sub-Units`,es=It.querySelector(".brief-meta");es&&(es.textContent=`HP ${j.chp+j.mhp}/${j.maxHp} · ${ti}`);const vi=te[j.strategy]??te[0],lr=It.querySelector(".brief-desc");lr&&(lr.textContent=`${vi.icon} ${vi.name}: ${vi.desc}`),It.querySelectorAll(".brief-sbtn").forEach(ei=>{ei.classList.toggle("selected",parseInt(ei.dataset.strat||"0",10)===j.strategy)})}}}D.onclick=()=>{r&&(r.toggleEnemyFastForward(),nt(!0))},tt.onclick=()=>{if(!r)return;const[e,s]=gi();r.startHeroAction(e,s,!1,-1),st=!0,nt(!0)},q.onclick=()=>{if(!r)return;const[e,s]=gi();r.startHeroAction(e,s,!0,-1),st=!0,nt(!0)},M.onpointerdown=()=>{r&&(ea=!0,r.queueMoveEdge(pr),st=!0,nt(!0))};const ia=()=>{ea=!1};M.onpointerup=ia,M.onpointerleave=ia,M.onpointercancel=ia,E.onclick=()=>{r&&(r.queueMoveEdge(_r),st=!0,nt(!0))};for(let e=0;e<4;e++)et[e].onclick=()=>{if(!r)return;const[s,o]=gi();r.castHeroMagic(e,s,o),st=!0,nt(!0)};H.onclick=()=>{if(r&&r.rewindSand()){const e=r.getActiveHeroWorldPos();e&&(I.camX=e[0],I.camZ=e[1]),st=!0,nt(!0),Y()}};function Y(){const e=W==="gpu"&&r!==null;u.textContent=J?"Scene: Courtyard":"Scene: Mega-Map";const s=e?"⚡ GPU-COMPUTE":W==="tri2d"?"TRI-2D":W==="3d"?"3D":"2D-INST";if(h.textContent=s,h.classList.toggle("gpu-accent",e),Vi.textContent=`Mode: ${s}`,Vi.classList.toggle("active",W==="tri2d"||e),Vi.classList.toggle("gpu-accent",e),Rs.style.display=e?"inline-block":"none",Gs.style.display=e?"inline-block":"none",Us.style.display=e?"inline-block":"none",qi.style.display=e?"inline-block":"none",Za.style.display=e?"inline-block":"none",Ls.style.display=e?"inline-block":"none",Hs.style.display=e?"inline-block":"none",Ws.style.display=e?"inline-block":"none",Ds.style.display=e?"inline-block":"none",Os.style.display=e?"inline-block":"none",Yi.style.display=e?"inline-block":"none",$s.style.display=e?"inline-block":"none",Ns.style.display=e?"inline-block":"none",Vs.style.display=e?"inline-block":"none",e&&r){const d=r.tier,m=r.lastStats.solidVoxels>0?`${(r.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(d.wx*d.wy*d.wz*.2/1e6)}M`;Rs.textContent=`${d.wx}×${d.wy}×${d.wz} (${m} Vox)`,Ls.textContent=`Volume: ${d.label}`,Gs.textContent=`FX: ${r.fxPreset.label.split(" ")[0]}`,Hs.textContent=`FX: ${r.fxPreset.label}`,Us.textContent=`Time: ${r.todLabel}`,Ws.textContent=`Time: ${r.todLabel}`,Ds.textContent=`Weather: ${r.weatherLabel}`,Os.textContent=`Map: ${r.mapLabel}`,qi.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,qi.classList.toggle("active",r.isTacticalOn),Yi.textContent=`Aim Ring: ${r.isTacticalOn?"ON":"OFF"}`,Yi.classList.toggle("active",r.isTacticalOn),$s.textContent=`Element: ${r.elementPreset.label}`;const w=r.getBloodHud();Ns.textContent=w?w.activeSide===2?"Confirm Strategies":w.activeSide===1?`End Enemy Turn (R${w.round})`:`End Player Turn (R${w.round})`:"End Turn",Vs.textContent=`Reset Battle (${r.lastStats.craterCount})`,Ys.textContent="Dash Strike! [X]",js.textContent="Run GPU Ceiling Bench"}else Ys.textContent="Crater!",js.textContent="Run A/B Bench";const o=(2.704*it*it).toFixed(1);Xi.style.display=J||e?"none":"inline-block",Xi.textContent=`World: ${it}x${it} (${o}M)`,Xi.classList.toggle("active",it>1),qs.style.display=e?"none":"inline-block",qs.textContent=`Turn 90° (${Ue[gt]} ${gt*90}°)`,pi.style.display=e?"none":"inline-block",pi.textContent=`Cache: ${ne?"ON":"OFF"}`,pi.classList.toggle("active",ne),_i.style.display=e?"none":"inline-block",_i.textContent=`Grid: ${di?"ON":"OFF"}`,_i.classList.toggle("active",di),xi.style.display=e?"none":"inline-block",xi.textContent=`Props: ${xe?"ON":"OFF"}`,xi.classList.toggle("active",xe);const p=J?Zt.length+De.length:it>1?xt:Math.min(xt,100);Zs.textContent=J?`Chars: ${p}`:`Knights: ${p}`,Zs.style.display=J||e?"none":"inline-block",ji.style.display=e?"none":"inline-block",ji.textContent=`Lights: ${ge}`,Ki.style.display=e?"none":"inline-block",Ki.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][kt]}`;const _=e?Tt==="mega"?"Full Vista":Tt==="wide"?"Citadel":"Close-Up":J?Tt==="mega"?"Overview":Tt==="wide"?"Arena":"Close-Up":Tt==="mega"?"Mega":Tt==="wide"?"Wide":"Hero";Xs.textContent=`View: ${_}`,Xs.classList.toggle("active",Tt!==(J?"wide":"hero"))}function Qi(e,s=.46){if(Tt=e,W==="gpu"&&r){const o=r.tier;I.camX=o.wx*.5,I.camZ=o.wz*.5,_e=e==="hero"?o.wx*.24:e==="wide"?o.wx*.48:o.wx*.92,Y();return}Es=ft,Oi=e==="mega"?Ha():e==="wide"?ks:Ss,$t=Oi,qa.copy(zt),$i.copy(e==="mega"?it>1?ps(it):hi:e==="wide"?J?hi:ki:he),Nt.copy($i),ce=0,Va=s,ve=!0,Y()}function Qa(){const e=["hero","wide","mega"],s=e[(e.indexOf(Tt)+1)%e.length];Qi(s,.48)}function ye(e,s=.36){gt=(e%4+4)%4,Hi=gt*(Math.PI*.5),$a=Et,Fs=vr(Hi,Et),Ts=Rt,Math.abs(Fs)<.002&&Math.abs(Rt-Ae)<.002?(Et=Hi,Rt=Ae,be=!1,le=!1,qe=1,Dt(!1),Ht.invalidateCache()):(be=!0,le=!0,qe=0,Na=s,Dt(!0,`Aligning to ${Ue[gt]} (${gt*90}°) isometric…`)),Y()}function sa(){const e=[];if(r&&e.push("gpu"),e.push("tri2d","3d"),Lt&&e.push("2d"),W=e[(e.indexOf(W)+1)%e.length],W==="tri2d"){const s=(Math.round(Et/(Math.PI*.5))%4+4)%4;ye(s,.34)}else be=!1,le=!1,Dt(!1);Bt(),Y()}function Ke(e){if(W==="gpu"&&r){const s=r.tier.wx*1.15;_e=Math.max(48,Math.min(s,_e*e)),Tt=_e>r.tier.wx*.68?"mega":_e>r.tier.wx*.34?"wide":"hero",Y();return}ve=!1,$t=Math.max(60,Math.min(Dr(),$t*e)),Tt=J?$t>340?"mega":$t>180?"wide":"hero":$t>740?"mega":$t>320?"wide":"hero",Y()}function Ja(e){const s=it>1?ms(it):fe;e.x=Math.max(de.x-60,Math.min(s.x+60,e.x)),e.z=Math.max(de.z-60,Math.min(s.z+60,e.z))}function aa(){r&&(r.cycleTier(),Oa(),Y())}function ra(){r&&(r.cycleFxPreset(),oe=0,Y())}function Jr(e,s,o=22){r&&(r.addCrater(e,s,o*(r.tier.wx/512),Vt),Ui=e,Li=s,oe=0,st=!0,Y())}function tr(){r&&(r.clearCraters(),st=!0,Y())}function oa(){if(W==="gpu"&&r){const e=r.getActiveHeroWorldPos(),s=la||(e?e[0]:I.camX),o=ca||(e?e[1]-32:I.camZ-32);r.startHeroAction(s,o,!0,-1),st=!0,nt(!0);return}Wr()}u.onclick=()=>{const e=J?"mega":"courtyard";window.location.search=`?scene=${e}`},h.onclick=sa,Vi.onclick=sa,Rs.onclick=aa,Ls.onclick=aa,Gs.onclick=ra,Hs.onclick=ra;const na=()=>{r&&(r.cycleTod(),Y())},to=()=>{r&&(r.cycleWeather(),st=!0,Y())},er=()=>{r&&(r.cycleMap(),st=!0,Y())},ir=()=>{r&&(r.toggleTactics(),Y())},sr=()=>{r&&(r.cycleElement(),Y())},ar=()=>{r&&(r.nextTurn(Vt),st=!0,nt(!0),Y())};Us.onclick=na,Ws.onclick=na,Ds.onclick=to,Os.onclick=er,qi.onclick=ir,Yi.onclick=ir,$s.onclick=sr,Ns.onclick=ar,Vs.onclick=tr,Za.onclick=()=>{Ks(!0),Is()},Xi.onclick=()=>{it=it%Ci+1,Ht.invalidateCache(),Bt(),Y()},Zi.onclick=()=>Ks(i.classList.contains("collapsed")),qs.onclick=()=>ye(gt+1,.36),Xr.onclick=()=>{W==="gpu"?Wt?pe(re-1,.34):I.yaw-=Math.PI*.25:ye(gt-1,.36)},Zr.onclick=()=>{W==="gpu"?Wt?pe(re+1,.34):I.yaw+=Math.PI*.25:ye(gt+1,.36)},Er.onclick=()=>{W==="gpu"?Wt?pe(re+1,.34):I.yaw+=Math.PI*.25:ye(gt+1,.36)},jr.onclick=()=>Ke(.76),Kr.onclick=()=>Ke(1.3),pi.onclick=()=>{ne=!ne,Ht.invalidateCache(),Y()},_i.onclick=()=>{di=!di,Bt(),Y()},xi.onclick=()=>{xe=!xe,Bt(),Y()},Ys.onclick=oa,Xs.onclick=Qa,Zs.onclick=()=>{const e=[3,100,200,500,1e3];xt=e[(e.indexOf(xt)+1)%e.length],xt>200&&it<3&&(it=4),Bt(),Y()},ji.onclick=()=>{const e=[1,4,8];ge=e[(e.indexOf(ge)+1)%e.length],Bt(),Y()},Ki.onclick=()=>{kt=(kt+1)%4,Bt(),Y()},js.onclick=()=>{Ks(!0),Is()};const mt=new Set;window.addEventListener("blur",()=>mt.clear()),window.addEventListener("keyup",e=>mt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{var o;const s=e.key.toLowerCase();if(mt.add(s),!e.repeat)if(s==="m")sa();else if(s==="h")Zi.click();else if(s==="t"&&W==="gpu")aa();else if(s==="q")W==="gpu"?Wt?pe(re-1,.34):I.yaw-=Math.PI*.25:ye(gt-1,.36);else if(s==="e")W==="gpu"?Wt?pe(re+1,.34):I.yaw+=Math.PI*.25:ye(gt+1,.36);else if(s==="i"&&W==="gpu"&&r){if(Wt=!Wt,Wt){const p=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;pe(p,.34)}else me=!1,Ee=!1,Dt(!1);Y()}else if(s==="c")W==="gpu"&&r?r.queueMoveEdge(mr):pi.click();else if(s==="control"&&W==="gpu"&&r)r.queueMoveEdge(mr);else if(s==="b")W==="gpu"&&r?er():_i.click();else if(s==="n"&&W==="gpu"&&r)na();else if(s==="k"&&W==="gpu"&&r)sr();else if(s==="enter"&&W==="gpu"&&r)ar(),nt(!0);else if((s==="u"||s==="r")&&W==="gpu"&&r){if(r.rewindSand()){const p=r.getActiveHeroWorldPos();p&&(I.camX=p[0],I.camZ=p[1]),st=!0,nt(!0),Y()}}else if(s==="tab"&&W==="gpu"&&r){e.preventDefault(),r.cycleHero(e.shiftKey?-1:1);const p=r.getActiveHeroWorldPos();p&&(I.camX=p[0],I.camZ=p[1]),st=!0,nt(!0),Y()}else if(s==="p")xi.click();else if(s==="x")oa();else if(W==="gpu"&&r&&s>="1"&&s<="3"){const p=parseInt(s,10)-1;if(r.selectHero(p)){const _=r.getActiveHeroWorldPos();_&&(I.camX=_[0],I.camZ=_[1]),st=!0,nt(!0),Y()}}else if(W==="gpu"&&r&&s>="4"&&s<="7"){const p=parseInt(s,10)-4,[_,d]=gi();r.castHeroMagic(p,_,d)&&(st=!0,nt(!0))}else if((s==="z"||s==="alt")&&W==="gpu"&&r)e.preventDefault(),r.queueMoveEdge(_r),st=!0,nt(!0);else if(s==="j"&&W==="gpu"&&r){const[p,_]=gi();r.startHeroAction(p,_,!1,-1),st=!0,nt(!0)}else if(s==="1")xt=3,Bt(),Y();else if(s==="2")xt=100,Bt(),Y();else if(s==="3")xt=500,Bt(),Y();else if(s==="4")xt=1e3,it<3&&(it=4),Bt(),Y();else if(s==="l")ji.click();else if(s==="v")W==="gpu"&&r?(r.queueMoveEdge(Ao),st=!0,nt(!0)):Ki.click();else if(s===" ")e.preventDefault(),W==="gpu"&&r?(r.queueMoveEdge(To),st=!0,nt(!0)):fi=!fi;else if(s==="r")Qi("hero",.44);else if(s==="f")W==="gpu"&&r?(r.queueMoveEdge(pr),st=!0,nt(!0)):Qi("wide",.44);else if(s==="o"&&W==="gpu")ra();else if(s==="g")if(W==="gpu"&&r){const p=r.getBloodHud(),_=p?p.selectedIdx:0,d=r.cycleCommanderStrategy(_),m=te[d]??te[0],w=((o=Ce[_])==null?void 0:o.name)??"Commander";U.textContent=`📋 ${w.toUpperCase()} → ${m.icon} ${m.name}`,U.className="visible guard",je=performance.now()+1500,st=!0,nt(!0)}else Qi("mega",.48);else s==="+"||s==="="?Ke(.8):(s==="-"||s==="_")&&Ke(1.25)});const qt=new Map;let Ji=0,ts=!1,la=256,ca=256,ua=!1;const rr=e=>{e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("dblclick",()=>{W==="gpu"?oa():Qa()}),e.addEventListener("pointerdown",o=>{qt.set(o.pointerId,{x:o.clientX,y:o.clientY,startX:o.clientX,startY:o.clientY,btn:o.button}),e.setPointerCapture(o.pointerId),e.classList.add("dragging"),qt.size>=2&&(ts=!0),le&&(le=!1,Dt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Ee&&(Ee=!1,Dt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{ua=!1,W==="gpu"&&r&&r.setCursor(0,0,!1)}),e.addEventListener("pointermove",o=>{if(W==="gpu"&&r&&e===Le){const m=o.clientX/Math.max(1,window.innerWidth)*2-1,w=1-o.clientY/Math.max(1,window.innerHeight)*2,[R,G]=r.screenToGround(I,m,w,34);la=R,ca=G,ua=!0,r.setCursor(R,G,!0)}const p=qt.get(o.pointerId);if(!p)return;const _=o.clientX-p.x,d=o.clientY-p.y;if(p.x=o.clientX,p.y=o.clientY,qt.size===1&&!ts){const m=Math.hypot(o.clientX-p.startX,o.clientY-p.startY),w=p.btn===2||o.shiftKey||W==="2d";if(W==="gpu"&&r){if(w){const R=-Math.sin(I.yaw),G=Math.cos(I.yaw),N=Math.cos(I.yaw),Q=Math.sin(I.yaw),ut=I.orthoH*.0014;I.camX=Math.max(0,Math.min(r.tier.wx,I.camX-_*R*ut+d*N*ut)),I.camZ=Math.max(0,Math.min(r.tier.wz,I.camZ-_*G*ut+d*Q*ut))}else Wt&&m>4&&!me&&(me=!0,Dt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),I.yaw=(I.yaw+_*.0065+Math.PI*2)%(Math.PI*2),I.pitch=Math.max(.18,Math.min(1.42,I.pitch+d*.0055));return}if(w){ve=!1;const R=new L(St.matrixWorld.elements[0],0,St.matrixWorld.elements[2]).normalize(),G=new L(-R.z,0,R.x),N=ft*.0014;Nt.addScaledVector(R,-_*N),Nt.addScaledVector(G,d*N),Ja(Nt)}else W==="tri2d"&&m>4&&!be&&(be=!0,Dt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),Et=(Et-_*.0065+Math.PI*2)%(Math.PI*2),Rt=Math.max($r,Math.min(Nr,Rt+d*.0055))}else if(qt.size===2){ve=!1;const m=Array.from(qt.values()),w=Math.hypot(m[0].x-m[1].x,m[0].y-m[1].y);Ji>0&&Ke(Ji/Math.max(10,w)),Ji=w}});const s=o=>{var _;const p=qt.get(o.pointerId);if(o.type==="pointerup"&&p&&W==="gpu"&&r&&e===Le&&p.btn===0&&!ts&&qt.size===1&&Math.hypot(o.clientX-p.startX,o.clientY-p.startY)<=5){const d=o.clientX/Math.max(1,window.innerWidth)*2-1,m=1-o.clientY/Math.max(1,window.innerHeight)*2,[w,R]=r.screenToGround(I,d,m,34);if(o.shiftKey)Jr(w,R,22);else{const G=((_=r.getBloodHud())==null?void 0:_.activeRole)===2?r.elementPreset.code:-1;r.startHeroAction(w,R,!1,G),st=!0,nt(!0)}}else if(o.type==="pointerup"&&p&&W==="gpu"&&r&&e===Le&&p.btn===2&&Math.hypot(o.clientX-p.startX,o.clientY-p.startY)<=5){const d=o.clientX/Math.max(1,window.innerWidth)*2-1,m=1-o.clientY/Math.max(1,window.innerHeight)*2,[w,R]=r.screenToGround(I,d,m,34);r.startHeroAction(w,R,!0,-1),st=!0,nt(!0)}if(qt.delete(o.pointerId),qt.size<2&&(Ji=0),qt.size===0){if(e.classList.remove("dragging"),ts=!1,be&&W==="tri2d"){const d=(Math.round(Et/(Math.PI*.5))%4+4)%4;ye(d,.36)}if(me&&Wt&&W==="gpu"){const d=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;pe(d,.34)}}};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("wheel",o=>{o.preventDefault();const p=Math.exp(Math.max(-120,Math.min(120,o.deltaY))*.0012);Ke(p)},{passive:!1})};rr(ct.domElement),rr(Le),window.addEventListener("resize",()=>{ct.setSize(window.innerWidth,window.innerHeight),Ht.invalidateCache(),r&&r.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>W,hasWebGpu:()=>r!==null,getGpuStats:()=>(r==null?void 0:r.lastStats)??null,getGpuTiers:()=>(r==null?void 0:r.availableTiers)??[],setMode:e=>e==="gpu"&&!r?!1:(W=e,Bt(),Y(),!0),setTier:e=>{if(!r)return!1;const s=r.setTierById(e);return s&&(Oa(),Y()),s},setFx:e=>{r&&(r.setFxPreset(e),oe=1.2,st=!0,Y())},addCrater:(e,s,o)=>{if(!r)return;const p=e??I.camX,_=s??I.camZ;r.addCrater(p,_,o??22*(r.tier.wx/512),Vt),Ui=p,Li=_,oe=0,st=!0,Y()},clearCraters:()=>{tr()},setTod:e=>{r&&(r.setTod(e),Y())},setWeather:e=>{r&&(r.setWeather(e),st=!0,Y())},setMap:e=>{r&&(r.setMap(e),st=!0,Y())},setTactics:e=>{r&&(r.setTactics(e),Y())},setElement:e=>{r&&(r.setElementCode(e),Y())},nextTurn:()=>{if(!r)return 0;const e=r.nextTurn(Vt);return st=!0,Y(),e},undo:()=>{if(!r)return!1;const e=r.undo();return e&&(st=!0,Y()),e},hasBloodWasm:()=>(r==null?void 0:r.hasBloodWasm)??!1,getBloodHud:()=>(r==null?void 0:r.getBloodHud())??null,getBloodUnits:()=>(r==null?void 0:r.getBloodUnits())??[],selectHero:e=>r?r.selectHero(e):!1,setStrategy:(e,s)=>r?r.setCommanderStrategy(e,s):!1,setMoveInput:(e,s,o=0,p=0)=>{r&&r.setMoveInput(e,s,o,p)},queueMoveEdge:e=>{r&&r.queueMoveEdge(e)},startAction:(e,s,o=!1,p=-1)=>r?r.startHeroAction(e,s,o,p):!1,castMagic:(e,s,o)=>r?r.castHeroMagic(e,s,o):!1,rewindSand:()=>r?r.rewindSand():!1,setFastForward:e=>{r&&(r.setEnemyFastForward(e),nt(!0))},moveUnit:(e,s)=>r?r.commandMoveToWorld(e,s):!1,setWorldGrid:e=>{it=Math.max(1,Math.min(Ci,e)),Bt(),Y()},setTriGrid:e=>{r&&r.setTriGridEnabled(e)},setTriGridLines:e=>{r&&r.setTriGridLines(e)},setIsoSnap:e=>{if(Wt=e,e){const s=(Math.round((I.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;pe(s,.01)}},setGpuOrthoH:e=>{I.orthoH=e,_e=e},getTriInfo:()=>(r==null?void 0:r.triRenderInfo)??null,runBench:()=>Is()},r&&(r.onFatalError=e=>{us=e,W==="gpu"&&(W="tri2d",Bt(),Y())}),Bt(),Y(),nt(!0),Qs(),$.style.display="none",t.style.display="flex",a.style.display="flex";let or=performance.now();function nr(e){if(requestAnimationFrame(nr),mi)return;const s=Math.min(.1,(e-or)/1e3);if(or=e,Ye=Ye*.9+s*1e3*.1,W==="gpu"&&r){const at=(mt.has("d")||mt.has("arrowright")?1:0)-(mt.has("a")||mt.has("arrowleft")?1:0),dt=(mt.has("s")||mt.has("arrowdown")?1:0)-(mt.has("w")||mt.has("arrowup")?1:0),K=r.tier,lt=(mt.has("shift")?Po:0)|(mt.has(" ")?Fo:0)|(mt.has("c")||mt.has("control")?Eo:0)|(mt.has("f")||ea?Io:0);if(at!==0||dt!==0){const Ct=-Math.sin(I.yaw),ti=Math.cos(I.yaw),es=Math.cos(I.yaw),vi=Math.sin(I.yaw);r.setMoveInput(at*Ct-dt*es,at*ti-dt*vi,lt,0)}else r.setMoveInput(0,0,lt,0);if(I.orthoH+=(_e-I.orthoH)*(1-Math.exp(-14*s)),Ee){Ve=Math.min(1,Ve+s/Math.max(.05,Da));const Ct=1-Math.pow(1-Ve,3);I.yaw=(Wa+Cs*Ct+Math.PI*2)%(Math.PI*2),I.pitch=Ps+(Ne-Ps)*Ct,Ve>=1&&(I.yaw=Gi,I.pitch=Ne,Ee=!1,me=!1,Dt(!1))}if(fi){Vt+=s,oe+=s;const Ct=4.2*(K.wx/512);oe>Ct&&(oe=0)}const j=15+oe*78,ot=ui===0||st||fi&&(r.fxPreset.mode>0||r.weatherLabel!=="OFF");st=!1;const Yt=ui===0||ui%30===0;r.renderFrame(I,Vt,s,Ui,Li,j,1,ot,Yt);const Mt=r.getBloodHud();if(r.isTimeFlowing&&(!Mt||Mt.activeSide===0)){const Ct=r.getActiveHeroWorldPos();if(Ct){const ti=1-Math.exp(-6.5*s);I.camX+=(Ct[0]-I.camX)*ti,I.camZ+=(Ct[1]-I.camZ)*ti}}ui++,Qs(),nt();const Gt=Math.round(1e3/Math.max(.1,Ye));l.textContent=`${Gt} FPS`;const Ft=r.lastStats,ze=r.getResolution(),Qe=Ft.solidVoxels>0?`${(Ft.solidVoxels/1e6).toFixed(2)}M`:`${(Ft.totalCells*.2/1e6).toFixed(1)}M`,Be=Ft.stampedVoxels>0?`${(Ft.stampedVoxels/1e6).toFixed(2)}M`:"—",Je=Ft.fxVoxels>0?`${(Ft.fxVoxels/1e3).toFixed(0)}k`:"—";ui%30===1&&Y();const vt=r.getBloodHud(),bi=vt?`🩸 3v3 ACTION-TIME BLOOD: ${vt.activeSide===1?"ENEMY":"PLAYER"} R${vt.round}  |  ${vt.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(vt.timeLeftMs/1e3).toFixed(1)}s/${(vt.timeMaxMs/1e3).toFixed(0)}s)  |  Hero Cap: ${(vt.activeTurnStamMs/1e3).toFixed(1)}s/${(vt.activeTurnStamMaxMs/1e3).toFixed(1)}s  |  ⏳ Sands: ${vt.sandCharges}/${vt.sandMax}
`:"",Re=r.triRenderInfo,It=Re.active?`TRI-GRID 1x (${Math.round(Re.cols*Re.rows/1e3)}k tris vs ${Math.round(ze.w*ze.h/1e3)}k px)`:me?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";c.textContent=`⚡ WEBGPU 6-PASS HDR + ${It}  |  ${Gt} FPS (${Ye.toFixed(1)} ms)  |  ${ze.w}×${ze.h}
`+bi+`Volume: ${K.wx}×${K.wy}×${K.wz} (${(Ft.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Qe} vox  |  Knights+Str: ${Be} vox  |  FX: ${Je}
VRAM: ${Ft.vramMiB} MiB (${Ft.activeBricks.toLocaleString()}/${Ft.totalBricks.toLocaleString()} bricks)  |  Map: ${r.mapLabel}  |  Time: ${r.todLabel}  |  Iso-Snap: ${Wt?"LOCKED":"FREE"}
WASD: Omnidirectional Move (Stop=Freeze)  |  Space: Jump / 2x Double-Jump / 3x Fly  |  Z: Air/Ground Dash  |  [G] Strategy
Click/J: Attack  |  RMB/X: Special  |  Hold F: Guard / Tap F: Parry  |  [4-7] Magic  |  [1-3] Commander  |  [Enter] Snap & End Turn`+(we?`
${we}`:"");return}const o=(mt.has("d")||mt.has("arrowright")?1:0)-(mt.has("a")||mt.has("arrowleft")?1:0),p=(mt.has("s")||mt.has("arrowdown")?1:0)-(mt.has("w")||mt.has("arrowup")?1:0);if(o!==0||p!==0){ve=!1;const at=new L(St.matrixWorld.elements[0],0,St.matrixWorld.elements[2]).normalize(),dt=new L(-at.z,0,at.x),K=ft*.85*s;Nt.addScaledVector(at,o*K),Nt.addScaledVector(dt,p*K),Ja(Nt)}const _=Ze();if(ve){ce=Math.min(1,ce+s/Math.max(.05,Va));const at=ce<.5?4*ce*ce*ce:1-Math.pow(-2*ce+2,3)/2;ft=Es+(Oi-Es)*at,zt.lerpVectors(qa,$i,at),ce>=1&&(ft=Oi,zt.copy($i),ve=!1),Ie=ve}else{const at=1-Math.exp(-15*s),dt=Math.abs($t-ft),K=zt.distanceTo(Nt);dt>.12||K>.06?(ft+=($t-ft)*at,zt.lerp(Nt,at),Ie=!0):(ft=$t,zt.copy(Nt),Ie=!1)}if(Ut==="1x")ht=0;else if(Ut==="2x")ht=1;else if(Ut==="4x")ht=2;else{const{b1Lo:at,b1Hi:dt,b2Lo:K,b2Hi:lt}=Vr();let j=0;if(ft<=at)j=0;else if(ft<dt){const Gt=(ft-at)/Math.max(1,dt-at);j=Gt*Gt*(3-2*Gt)}else if(ft<=K)j=1;else if(ft<lt){const Gt=(ft-K)/Math.max(1,lt-K);j=1+Gt*Gt*(3-2*Gt)}else j=2;const ot=j<.5?0:j<1.5?1:2,Yt=Ie?j:ot,Mt=Ie?18:10;ht+=(Yt-ht)*(1-Math.exp(-Mt*s)),Math.abs(ht-Yt)<.008&&(ht=Yt)}if(Ze()!==_&&Bt(),le){qe=Math.min(1,qe+s/Math.max(.05,Na));const at=1-Math.pow(1-qe,3);Et=($a+Fs*at+Math.PI*2)%(Math.PI*2),Rt=Ts+(Ae-Ts)*at,qe>=1&&(Et=Hi,Rt=Ae,le=!1,be=!1,Dt(!1),Ht.invalidateCache())}const d=W==="tri2d"&&(be||le);fi&&!d&&(Vt+=s),As(Vt,d?0:s,d,!Ie),Qs();const m=ct.info.render,w=Math.round(1e3/Math.max(.1,Ye));l.textContent=`${w} FPS`;const R=Ze();let G="";if(W==="tri2d")if(d){const at=Math.round(Rt*180/Math.PI),dt=(Math.round(Et/(Math.PI*.5))%4+4)%4;G=le?`3D SNAP-BACK -> ${Ue[gt]} (${gt*90}°, pitch ${at}°)`:`3D INSPECT (FROZEN) — nearest ${Ue[dt]}, pitch ${at}°, ${R}x`}else{const at=Ut==="auto"&&ht>.005&&ht<.995,dt=Ut==="auto"&&ht>1.005&&ht<1.995,K=at?`1x->2x BLEND ${Math.round(ht*100)}%`:dt?`2x->4x BLEND ${Math.round((ht-1)*100)}%`:ne?Ie?"GLIDING (LIVE)":Xe.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Xe.staticBakeMs.toFixed(1)} ms`:"LIVE";G=`TRI-2D (${Ue[gt]} ${gt*90}°, ${R}x, TriBuf ${Xe.texW}x${Xe.texH}, ${K})`}else W==="3d"?G=`3D Greedy (${R}x)`:Lt&&ae&&(G=`2D Hex Instanced (${ae.visible?Lt.fullCount.toLocaleString():Lt.heroCount.toLocaleString()} static inst)`);const N=J?`${(pt.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*it*it).toFixed(1)}M vox (${it}x${it})`,Q=J?`${Zt.length} anim + ${De.length} sculpted`:`${it>1?xt:Math.min(xt,100)}`,ut=Ri>0?`  |  Crater: ${Ms.toFixed(1)} ms`:"",At=!J&&us?`
WebGPU fallback: ${us}`:"";c.textContent=`THREE.JS WEBGL2  |  ${w} FPS (${Ye.toFixed(1)} ms)  |  ${G}
World: ${N}  |  Chars: ${Q}  |  GPU: ${Lr}
Draw calls: ${m.calls}  |  Tris: ${(m.triangles/1e6).toFixed(2)}M  |  Load: ${Ur.toFixed(0)} ms${ut}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+At+(we?`
${we}`:"")}requestAnimationFrame(nr)}Xo().catch($=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${$}`),console.error($)});
