var wr=Object.defineProperty;var yr=(W,t,i)=>t in W?wr(W,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):W[t]=i;var o=(W,t,i)=>yr(W,typeof t!="symbol"?t+"":t,i);import{B as Ys,a as wt,b as qa,V as E,S as Zs,I as js,c as Le,C as Hi,O as ai,P as zr,d as ve,D as Wi,e as Xa,f as Br,G as we,g as Mr,h as kr,W as Ya,U as Za,R as Ka,N as Di,i as ja,j as be,M as ht,E as Ua,k as Sr,l as Me,m as Yt,T as Pr,n as Cr,o as Fr,p as Ea,F as Ks,q as Qa,r as Tr,s as Rr,t as Ir,L as Ar,u as Ha,v as Gr,w as Ur,x as Er,y as Hr,z as Lr}from"./shaders-O_fiRQwh.js";class Ja{constructor(t){o(this,"dv");o(this,"u8");o(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const i=this.u8.subarray(this.off,this.off+t);return this.off+=t,i}}function Li(W,t){const i=W.u32(),a=[];let l=0;for(let n=0;n<i;n++){const c=W.i32(),h=W.i32(),x=W.i32(),m=W.u32();l+=m;const _=W.bytes(m*16),f=m*4,M=new Uint8Array(f*3),I=new Uint8Array(f),z=new Uint8Array(f*3),T=f>65535?new Uint32Array(m*6):new Uint16Array(m*6);let B=255,R=255,X=255,k=0,L=0,C=0;for(let D=0;D<m;D++){const Y=D*16,b=D*4,U=b*3,Z=_[Y+12],it=_[Y+13],$=_[Y+14],P=_[Y+15];for(let g=0;g<4;g++){const s=_[Y+g*3],j=_[Y+g*3+1],Q=_[Y+g*3+2];M[U+g*3]=s,M[U+g*3+1]=j,M[U+g*3+2]=Q,s<B&&(B=s),j<R&&(R=j),Q<X&&(X=Q),s>k&&(k=s),j>L&&(L=j),Q>C&&(C=Q),I[b+g]=Z,z[U+g*3]=it,z[U+g*3+1]=$,z[U+g*3+2]=P}const S=D*6;T[S]=b,T[S+1]=b+2,T[S+2]=b+1,T[S+3]=b,T[S+4]=b+3,T[S+5]=b+2}const H=new Ys;H.setAttribute("aPos",new wt(M,3,!1)),H.setAttribute("aFaceId",new wt(I,1,!1)),H.setAttribute("aColor",new wt(z,3,!0)),H.setIndex(new wt(T,1)),H.boundingBox=new qa(new E(B*t,R*t,X*t),new E(k*t,L*t,C*t)),H.boundingSphere=new Zs,H.boundingBox.getBoundingSphere(H.boundingSphere),a.push({origin:[c,h,x],quads:m,geometry:H})}return{chunks:a,totalQuads:l}}function He(W,t){const{chunks:i}=Li(W,t);if(i.length===0){const I=new Ys;return I.boundingSphere=new Zs(new E,1),I}if(i.length===1&&i[0].origin[0]===0&&i[0].origin[1]===0&&i[0].origin[2]===0)return i[0].geometry;let a=0,l=0;for(const I of i)a+=I.geometry.getAttribute("aPos").count,l+=I.geometry.getIndex().count;const n=new Float32Array(a*3),c=new Uint8Array(a),h=new Uint8Array(a*3),x=new Uint32Array(l);let m=0,_=0;const f=1/t;for(const I of i){const z=I.origin[0]*f,V=I.origin[1]*f,T=I.origin[2]*f,B=I.geometry.getAttribute("aPos").array,R=I.geometry.getAttribute("aFaceId").array,X=I.geometry.getAttribute("aColor").array,k=I.geometry.getIndex().array,L=R.length;for(let C=0;C<L;C++)n[(m+C)*3]=B[C*3]+z,n[(m+C)*3+1]=B[C*3+1]+V,n[(m+C)*3+2]=B[C*3+2]+T,c[m+C]=R[C],h[(m+C)*3]=X[C*3],h[(m+C)*3+1]=X[C*3+1],h[(m+C)*3+2]=X[C*3+2];for(let C=0;C<k.length;C++)x[_+C]=k[C]+m;m+=L,_+=k.length,I.geometry.dispose()}const M=new Ys;return M.setAttribute("aPos",new wt(n,3,!1)),M.setAttribute("aFaceId",new wt(c,1,!1)),M.setAttribute("aColor",new wt(h,3,!0)),M.setIndex(new wt(x,1)),M.boundingBox=new qa(new E(-40,0,-40),new E(40,80,40)),M.boundingSphere=new Zs(new E(0,36,0),64),M}async function tr(W){const t=await fetch(`${W}.gz`);if(t.ok){const a=await t.arrayBuffer(),l=new Uint8Array(a);if(l.length>=2&&l[0]===31&&l[1]===139&&typeof DecompressionStream<"u"){const n=new DecompressionStream("gzip"),c=new Response(a).body.pipeThrough(n);return await new Response(c).arrayBuffer()}return a}const i=await fetch(W);if(!i.ok)throw new Error(`Failed to fetch ${W}: ${i.status}`);return await i.arrayBuffer()}async function Wr(W){const t=await tr(W),i=new Ja(t),a=i.u32(),l=i.bytes(a),n=(4-a%4)%4;i.off+=n;const c=JSON.parse(new TextDecoder().decode(l)),h=Li(i,1),x=Li(i,2),m=!!c.has_4x,_=m?Li(i,4):{chunks:x.chunks,totalQuads:x.totalQuads},f=i.u32(),M=[],I=[],z=[];for(let T=0;T<f;T++){const B=i.u32(),R=[],X=[],k=[];for(let L=0;L<B;L++){R.push(He(i,1));const C=He(i,2);X.push(C),k.push(m?He(i,4):C)}M.push(R),I.push(X),z.push(k)}const V=[];if(c.sculpted_chars&&c.sculpted_chars.length>0&&i.off<t.byteLength){const T=i.u32();for(let B=0;B<T;B++){const R=He(i,1),X=He(i,2),k=He(i,4);V.push({g1x:R,g2x:X,g4x:k})}}return{meta:c,static1x:h.chunks,static2x:x.chunks,static4x:_.chunks,knights1x:M,knights2x:I,knights4x:z,sculpted:V,stats:{chunks1x:h.chunks.length,quads1x:h.totalQuads,chunks2x:x.chunks.length,quads2x:x.totalQuads,chunks4x:_.chunks.length,quads4x:_.totalQuads,bytes3d:t.byteLength}}}function Dr(){const W=17.320508,t=10,i=20,a=[0,0],l=[0,i],n=[W,t],c=[W,-t],h=[0,-i],x=[-W,-t],m=[-W,t],_=[a,n,l,m,a,n,c,h,a,h,x,m],f=[0,0,0,0,1,1,1,1,3,3,3,3],M=new Float32Array(24);for(let z=0;z<12;z++)M[z*2]=_[z][0],M[z*2+1]=_[z][1];const I=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:M,faceIds:new Float32Array(f),indices:I}}const Vs=Dr();function Ns(W){const t=W.u32(),i=W.bytes(t*12),a=new DataView(i.buffer,i.byteOffset,i.byteLength),l=new Int16Array(t*4),n=new Uint8Array(t*4);for(let h=0;h<t;h++){const x=h*12,m=h*4;l[m]=a.getInt16(x,!0),l[m+1]=a.getInt16(x+2,!0),l[m+2]=a.getInt16(x+4,!0),l[m+3]=a.getUint16(x+6,!0),n[m]=i[x+8],n[m+1]=i[x+9],n[m+2]=i[x+10],n[m+3]=i[x+11]}const c=new js;return c.setAttribute("aStampPos",new wt(Vs.stampPos,2)),c.setAttribute("aFaceId",new wt(Vs.faceIds,1)),c.setIndex(new wt(Vs.indices,1)),c.setAttribute("aVoxel",new Le(l,4,!1)),c.setAttribute("aColor",new Le(n,4,!0)),c.instanceCount=t,{geo:c,count:t}}async function Or(W){const t=await tr(W),i=new Ja(t),a=Ns(i),l=Ns(i),n=i.u32(),c=[];for(let h=0;h<n;h++){const x=i.u32(),m=[];for(let _=0;_<x;_++)m.push(Ns(i).geo);c.push(m)}return{heroStatic:a.geo,fullStatic:l.geo,heroCount:a.count,fullCount:l.count,knights:c,bytes2d:t.byteLength}}const Gi=2048,Ui=1024,Xt=256,se=128,La=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],Wa=[new E(0,1,0),new E(0,1,0),new E(0,0,-1),new E(0,0,1),new E(0,1,0),new E(0,1,0)];function Ei(W,t){const i=new Ya(W,t,{minFilter:Di,magFilter:Di,format:Ka,type:Za,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=ja,i}class $r{constructor(t,i,a){o(this,"keyStaticRT");o(this,"keyDynRT");o(this,"plStaticAtlasRT");o(this,"plDynAtlasRT");o(this,"keyCam");o(this,"keyOrthoSize");o(this,"keyViewMat");o(this,"plCam");o(this,"orthoMat1x");o(this,"orthoMat2x");o(this,"orthoMat4x");o(this,"pointMat1x");o(this,"pointMat2x");o(this,"pointMat4x");o(this,"clearColor",new Hi(1,1,0));this.keyStaticRT=Ei(Gi,Gi),this.keyDynRT=Ei(Ui,Ui),this.plStaticAtlasRT=Ei(Xt*8,Xt*6),this.plDynAtlasRT=Ei(se*6,se);const l=new E().addVectors(t,i).multiplyScalar(.5),n=new E().subVectors(i,t);this.keyOrthoSize=Math.max(n.x,n.y,n.z)*1.15;const c=this.keyOrthoSize*.5,h=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new ai(-c,c,c,-c,10,h*2.6),this.keyCam.position.copy(l).addScaledVector(a,h),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(l),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new zr(90,1,1,220);const x=_=>new ve({glslVersion:we,vertexShader:Br,fragmentShader:Xa,uniforms:{uStride:{value:_}},side:Wi}),m=_=>new ve({glslVersion:we,vertexShader:kr,fragmentShader:Mr,uniforms:{uStride:{value:_},uLightOrigin:{value:new E}},side:Wi});this.orthoMat1x=x(1),this.orthoMat2x=x(2),this.orthoMat4x=x(4),this.pointMat1x=m(1),this.pointMat2x=m(2),this.pointMat4x=m(4)}bakeStatic(t,i,a,l=1){const n=performance.now(),c=t.getClearColor(new Hi),h=t.getClearAlpha();i.overrideMaterial=l===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,Gi,Gi),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=l===2?this.pointMat2x:this.pointMat1x;i.overrideMaterial=x,this.plStaticAtlasRT.viewport.set(0,0,Xt*8,Xt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let m=0;m<Math.min(8,a.length);m++){const _=a[m],f=new E(_.pos[0],_.pos[1],_.pos[2]);x.uniforms.uLightOrigin.value.copy(f),this.plCam.far=_.radius+8,this.plCam.updateProjectionMatrix();for(let M=0;M<6;M++){this.plCam.position.copy(f),this.plCam.up.copy(Wa[M]),this.plCam.lookAt(f.clone().add(La[M])),this.plCam.updateMatrixWorld(!0);const I=m*Xt,z=M*Xt;this.plStaticAtlasRT.viewport.set(I,z,Xt,Xt),this.plStaticAtlasRT.scissor.set(I,z,Xt,Xt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(i,this.plCam)}}return i.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h),performance.now()-n}updateDynamic(t,i,a,l,n){const c=t.getClearColor(new Hi),h=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,Ui,Ui),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(i,this.keyCam);const x=n===4?this.pointMat4x:n===2?this.pointMat2x:this.pointMat1x,m=new E(l.pos[0],l.pos[1],l.pos[2]);x.uniforms.uLightOrigin.value.copy(m),a.overrideMaterial=x,this.plDynAtlasRT.viewport.set(0,0,se*6,se),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=l.radius+8,this.plCam.updateProjectionMatrix();for(let _=0;_<6;_++){this.plCam.position.copy(m),this.plCam.up.copy(Wa[_]),this.plCam.lookAt(m.clone().add(La[_])),this.plCam.updateMatrixWorld(!0);const f=_*se;this.plDynAtlasRT.viewport.set(f,0,se,se),this.plDynAtlasRT.scissor.set(f,0,se,se),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(a,this.plCam)}a.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h)}}const xe=Math.SQRT2,ge=Math.sqrt(6);class Vr{constructor(){o(this,"staticTriRT");o(this,"triRT");o(this,"blendTriRT");o(this,"triCam",new ai(-100,100,100,-100,10,2500));o(this,"quadScene",new Me);o(this,"quadCam",new ai(-1,1,1,-1,0,1));o(this,"quadMat");o(this,"lastCacheKey","");o(this,"texW",64);o(this,"texH",64);o(this,"blendTexW",64);o(this,"blendTexH",64);o(this,"lastStaticBakeMs",0);o(this,"uCenter",0);o(this,"vCenter",0);o(this,"uHalf",10);o(this,"vHalf",10);o(this,"c0",0);o(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ve({glslVersion:we,vertexShader:Cr,fragmentShader:Pr,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Yt},uLatticeHalf:{value:new Yt},uGridOrigin:{value:new Yt},uTexSize:{value:new Yt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Yt},uLatticeHalfB:{value:new Yt},uGridOriginB:{value:new Yt},uTexSizeB:{value:new Yt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new ht(new Fr(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,i){return new Ya(t,i,{minFilter:Di,magFilter:Di,format:Ka,type:Za,colorSpace:ja,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,i){t===this.texW&&i===this.texH||(this.texW=t,this.texH=i,this.staticTriRT.setSize(t,i),this.triRT.setSize(t,i),this.lastCacheKey="")}configureForCamera(t,i,a,l,n,c){const h=t.matrixWorld.elements,x=new E(h[0],h[1],h[2]).normalize(),m=new E(h[4],h[5],h[6]).normalize(),_=a*.5,f=_*l;this.uCenter=i.dot(x)*xe/c,this.vCenter=i.dot(m)*ge/c,this.uHalf=f*xe/c,this.vHalf=_*ge/c,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const M=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const I=Math.ceil(this.vCenter+this.vHalf)+2,z=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,V=Math.max(4,M-this.c0),T=Math.max(4,I-this.r0),B=Math.min(z?2048:4096,V*3),R=Math.min(z?1024:2048,T);this.ensureSize(B,R);const X=this.c0-1/6,k=X+B/3,L=this.r0-.5,C=L+R;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(X-this.uCenter)*c/xe,this.triCam.right=(k-this.uCenter)*c/xe,this.triCam.bottom=(L-this.vCenter)*c/ge,this.triCam.top=(C-this.vCenter)*c/ge,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${n}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${c}`}render(t,i,a,l,n,c,h,x,m){let _=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,h){if(c!==this.lastCacheKey){const I=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),this.lastStaticBakeMs=performance.now()-I,this.lastCacheKey=c,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else _=!0;const f=t.properties.get(this.staticTriRT),M=t.properties.get(this.triRT);f.__webglFramebuffer&&M.__webglFramebuffer&&(t.setRenderTarget(null),i.bindFramebuffer(i.READ_FRAMEBUFFER,f.__webglFramebuffer),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,M.__webglFramebuffer),i.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(l,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(n,1),t.clear(!0,!0,!1),t.render(a,this.triCam),t.render(l,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,x,m),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:_,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,i,a,l,n,c,h,x,m,_,f,M,I,z,V){I(_),this.configureForCamera(i,a,l,n,c,_),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(m,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam);const T=this.texW,B=this.texH;I(f);const R=i.matrixWorld.elements,X=new E(R[0],R[1],R[2]).normalize(),k=new E(R[4],R[5],R[6]).normalize(),L=l*.5,C=L*n,H=a.dot(X)*xe/f,D=a.dot(k)*ge/f,Y=C*xe/f,b=L*ge/f,U=Math.floor(H-Y)-2,Z=Math.ceil(H+Y)+2,it=Math.floor(D-b)-2,$=Math.ceil(D+b)+2,P=Math.min(4096,Math.max(4,Z-U)*3),S=Math.min(2048,Math.max(4,$-it));(P!==this.blendTexW||S!==this.blendTexH)&&(this.blendTexW=P,this.blendTexH=S,this.blendTriRT.setSize(P,S));const g=U-1/6,s=g+P/3,j=it-.5,Q=j+S;return this.triCam.position.copy(i.position),this.triCam.quaternion.copy(i.quaternion),this.triCam.left=(g-H)*f/xe,this.triCam.right=(s-H)*f/xe,this.triCam.bottom=(j-D)*f/ge,this.triCam.top=(Q-D)*f/ge,this.triCam.near=i.near,this.triCam.far=i.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,P,S),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(m,1),t.clear(!0,!0,!1),t.render(h,this.triCam),t.render(x,this.triCam),this.quadMat.uniforms.uLodMix.value=M,this.quadMat.uniforms.uLatticeCenterB.value.set(H,D),this.quadMat.uniforms.uLatticeHalfB.value.set(Y,b),this.quadMat.uniforms.uGridOriginB.value.set(U,it),this.quadMat.uniforms.uTexSizeB.value.set(P,S),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,z,V),t.render(this.quadScene,this.quadCam),{texW:T,texH:B,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function er(){const W=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),i=new Float32Array(24),a=new Uint16Array(36);let l=0,n=0;for(const c of W){const h=l;for(const x of c.v)t[l*3]=x[0],t[l*3+1]=x[1],t[l*3+2]=x[2],i[l]=c.fid,l++;a[n++]=h,a[n++]=h+1,a[n++]=h+2,a[n++]=h,a[n++]=h+2,a[n++]=h+3}return{position:t,faceId:i,index:a}}function ti(W,t=.68){const i=[],a=[],l=new Set;for(const h of W){const x=Math.max(1,Math.ceil(h.sx/t)),m=Math.max(1,Math.ceil(h.sy/t)),_=Math.max(1,Math.ceil(h.sz/t));for(let f=0;f<x;f++)for(let M=0;M<m;M++)for(let I=0;I<_;I++){if(!(f===0||f===x-1||M===0||M===m-1||I===0||I===_-1))continue;const V=h.x+(f+.5)/x*h.sx,T=h.y+(M+.5)/m*h.sy,B=h.z+(I+.5)/_*h.sz,R=`${Math.round(V*2)},${Math.round(T*2)},${Math.round(B*2)}`;l.has(R)||(l.add(R),i.push(V,T,B),a.push(h.r,h.g,h.b))}}const n=er(),c=new js;return c.setAttribute("position",new wt(n.position,3)),c.setAttribute("aFaceId",new wt(n.faceId,1)),c.setIndex(new wt(n.index,1)),c.setAttribute("aVoxelLocal",new Le(new Float32Array(i),3)),c.setAttribute("aVoxelColor",new Le(new Float32Array(a),3)),c.instanceCount=i.length/3,c}function Nr(W,t,i){const a=new be,l=new be,n=$=>{const P={value:new E},S={value:new Ea},g={value:1},s={value:1},j=new ve({glslVersion:we,vertexShader:Tr,fragmentShader:Qa,uniforms:{...i,uPropPos:P,uPropRot:S,uPropScale:g,uVoxSize:s,uEmissive:{value:$}},side:Ks}),Q=new ve({glslVersion:we,vertexShader:Rr,fragmentShader:Xa,uniforms:{uPropPos:P,uPropRot:S,uPropScale:g,uVoxSize:s},side:Wi});return{mainMat:j,shadowMat:Q,posU:P,rotU:S,scaleU:g,voxSizeU:s}},c=ti([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),h=n(1),x=new ht(c,h.mainMat),m=new ht(c,h.shadowMat);x.frustumCulled=!1,m.frustumCulled=!1;const _=new E(W.x+26,W.y+42,W.z-22);a.add(x),l.add(m);const f=ti([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),M=n(1),I=new ht(f,M.mainMat),z=new ht(f,M.shadowMat);I.frustumCulled=!1,z.frustumCulled=!1;const V=new E(t.x-10,t.y+18,t.z+10);a.add(I),l.add(z);const T=ti([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),B=n(0),R=new ht(T,B.mainMat);R.frustumCulled=!1,R.visible=!1,a.add(R);const X=ti([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),k=ti([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),L=[];for(let $=0;$<24;$++){const P=$%3===0,S=n(P?0:1),g=new ht(P?k:X,S.mainMat);g.frustumCulled=!1,g.visible=!1,a.add(g),L.push({mesh:g,mats:S,pos:new E,vel:new E,rot:new Ua,rotVel:new E})}let C=99;const H=new Ua,D=new Sr,Y=new Ea;function b($,P,S,g){H.set(P,S,g),D.makeRotationFromEuler(H),Y.setFromMatrix4(D),$.value.copy(Y)}function U($){C=0,B.posU.value.copy($),R.visible=!0;for(let P=0;P<L.length;P++){const S=L[P],g=P/L.length*Math.PI*2+P%5*.2,s=16+P%7*5;S.pos.copy($),S.mats.posU.value.copy($),S.mesh.visible=!0,S.vel.set(Math.cos(g)*s,22+P%6*7,Math.sin(g)*s),S.rot.set(0,0,0),S.rotVel.set(3+P%4,2+P%5,4-P%3)}}function Z($,P,S){if(h.posU.value.set(_.x+Math.cos($*.35)*14,_.y+Math.sin($*1.8)*3,_.z+Math.sin($*.35)*14),b(h.rotU,Math.sin($*1.4)*.08,$*.55,Math.cos($*1.1)*.06),h.voxSizeU.value=S,M.posU.value.set(V.x,V.y+Math.sin($*2.2)*3.5,V.z),b(M.rotU,$*.9,$*1.35,$*.65),M.voxSizeU.value=S,C<2.2){C+=P;const g=C<.45?.5+C*3.8:Math.max(.1,2.2-(C-.45)*2.6);R.visible=C<1.25,B.scaleU.value=g,B.voxSizeU.value=S,b(B.rotU,C*3.2,C*4.7,C*2.1);for(const s of L)s.vel.y-=55*P,s.pos.addScaledVector(s.vel,P),s.mats.posU.value.copy(s.pos),s.rot.x+=s.rotVel.x*P,s.rot.y+=s.rotVel.y*P,s.rot.z+=s.rotVel.z*P,b(s.mats.rotU,s.rot.x,s.rot.y,s.rot.z),s.mats.scaleU.value=Math.max(.4,1-C/2.6),s.mats.voxSizeU.value=S;if(C>=2.2){R.visible=!1;for(const s of L)s.mesh.visible=!1}}}function it($){a.visible=$,l.visible=$}return{group:a,shadowGroup:l,update:Z,triggerExplosion:U,setVisible:it}}const qs=[{code:2,label:"Lightning (2.25s, Chains Water)"},{code:1,label:"Fire Meteor (2.60s, Obsidian Bridge)"},{code:3,label:"Ice Cryo (2.00s, Freeze Water)"},{code:4,label:"Water Wave (2.20s, Cool/Wet)"},{code:0,label:"Earth Slam (0.60s, Knockback)"}],Da=[{idx:0,name:"Vanguard",role:"Knight",castS:"0.6s",elem:0,desc:"Fast Shield Slam"},{idx:1,name:"Paladin",role:"Knight",castS:"0.8s",elem:1,desc:"Fiery Hammer Slam"},{idx:2,name:"Archer",role:"Ranger",castS:"1.4s",elem:0,desc:"Precision Bolt"},{idx:3,name:"Frostbow",role:"Ranger",castS:"1.5s",elem:3,desc:"Cryo Freezing Bolt"},{idx:4,name:"Stormage",role:"Wizard",castS:"2.3s",elem:2,desc:"Forked Lightning"},{idx:5,name:"Pyromage",role:"Wizard",castS:"2.6s",elem:1,desc:"Meteor Eruption"}];class Qs{constructor(t,i){o(this,"e");o(this,"handle");o(this,"overlayPtr");o(this,"terrainPtr");o(this,"unitsPtr");o(this,"hudPtr");o(this,"assetMetaPtr");o(this,"assetMetaLen",0);o(this,"instOutPtr");o(this,"sumOutPtr");o(this,"lightsOutPtr");o(this,"evOutPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(i),this.overlayPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(576,16)>>>0,this.hudPtr=t.blood_alloc(64,16)>>>0,this.assetMetaPtr=t.blood_alloc(320*4,16)>>>0,this.instOutPtr=t.blood_alloc(384*8*4,16)>>>0,this.sumOutPtr=t.blood_alloc(16,16)>>>0,this.lightsOutPtr=t.blood_alloc(512,16)>>>0,this.evOutPtr=t.blood_alloc(256,16)>>>0}static async tryLoad(t,i=0){try{const a=await fetch(t);if(!a.ok)return null;const l=await a.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(l,{}),c=n.exports;return!c.sim_create||!c.blood_alloc||!c.sim_step?null:new Qs(c,i)}catch(a){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",a),null}}uploadAssetMeta(t){const i=Math.min(80,t.length),a=new Uint32Array(this.e.memory.buffer,this.assetMetaPtr,i*4);for(let l=0;l<i;l++){const n=t[l];a[l*4+0]=n.voxelOffset>>>0,a[l*4+1]=n.voxelCount>>>0,a[l*4+2]=n.originX>>>0,a[l*4+3]=n.originZ>>>0}this.assetMetaLen=i*4}reset(t){this.e.sim_reset(this.handle,t)}step(t,i,a){return this.e.sim_step(this.handle,t,i,a)|0}selectHero(t){return this.e.sim_select_hero(this.handle,t|0)!==0}startAction(t,i,a=-1,l=!1){return this.e.sim_start_action(this.handle,t,i,a|0,l?1:0)!==0}castBlast(t,i,a,l){const n=this.e.sim_cast_blast(this.handle,t,i,a,l|0);return{hits:n&255,mutated:n>>>8&255,totalDmg:n>>>16&65535}}endRound(){return this.e.sim_end_round(this.handle)>>>0}rewindSand(){return this.e.sim_rewind_sand(this.handle)!==0}packGpuInstances(t,i,a,l,n){if(this.assetMetaLen===0)return{view:new Uint32Array(0),count:0,maxVox:128,totalVox:0};const c=this.e.sim_pack_instances(this.handle,this.assetMetaPtr,this.assetMetaLen,t>>>0,i>>>0,a>>>0,l>>>0,n,this.instOutPtr,384*8,this.sumOutPtr,3)>>>0,h=this.e.memory.buffer,x=new Uint32Array(h,this.sumOutPtr,3);return{view:new Uint32Array(h,this.instOutPtr,c*8),count:c,maxVox:x[1]||128,totalVox:x[2]||0}}packGpuLights(t,i,a){return this.e.sim_pack_lights(t>>>0,i>>>0,a,this.lightsOutPtr,128),new Float32Array(this.e.memory.buffer,this.lightsOutPtr,128)}drainCollapses(){const t=this.e.sim_drain_collapses(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let l=0;l<t;l++)a.push({cx:i[l*4],cz:i[l*4+1],radius:i[l*4+2],isTower:i[l*4+3]>.5});return a}drainBlasts(){const t=this.e.sim_drain_ai_blasts(this.handle,this.evOutPtr,64);if(t<=0)return[];const i=new Float32Array(this.e.memory.buffer,this.evOutPtr,t*4),a=[];for(let l=0;l<t;l++)a.push({cx:i[l*4],cz:i[l*4+1],radius:i[l*4+2],elemCode:Math.round(i[l*4+3])});return a}readPackedGpuBuffer(t){this.e.sim_read_overlay(this.handle,this.overlayPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const i=this.e.memory.buffer,a=new Uint32Array(i,this.overlayPtr,64);t.set(a,0);const l=new Uint8Array(i,this.terrainPtr,1024);for(let n=0;n<256;n++)t[64+n]=(l[n*4+0]|l[n*4+1]<<8|l[n*4+2]<<16|l[n*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,144),i=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*12),a=[];for(let l=0;l<t;l++){const n=l*12;a.push({posX:i[n+0],posZ:i[n+1],rot4:Math.round(i[n+2]),team:Math.round(i[n+3]),role:Math.round(i[n+4]),chp:Math.round(i[n+5]),mhp:Math.round(i[n+6]),alive:i[n+7]>.5,castRem:i[n+8],castTotal:i[n+9],castElem:Math.round(i[n+10]),maxHp:Math.round(i[n+11])})}return a}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,16);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,16);return{round:t[0],timeLeftMs:t[1],timeMaxMs:t[2],sandCharges:t[3],sandMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],timeFlowing:t[8]!==0,activeCastRemMs:t[9],collapsedMask:t[10]>>>0,checkpointCount:t[11],activeProjectiles:t[12],activeEnemyCasts:t[13],activeCastTotalMs:t[14],activeRole:t[15]}}}const Oa=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],Xs=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],ei=["Day","Dusk","Night","Dawn"],ii=["OFF","Rain","Snow","Embers"],si=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function qr(W){try{const t=await fetch(W);if(!t.ok)return null;let i;if(W.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const C=new DecompressionStream("gzip");i=await new Response(t.body.pipeThrough(C)).arrayBuffer()}else i=await t.arrayBuffer();const a=new DataView(i),l=new Uint8Array(i);if(a.getUint32(0,!0)!==1196446291||a.getUint32(4,!0)!==1)return null;const n=a.getUint32(8,!0),c=a.getUint32(12,!0),h=a.getUint32(16,!0),x=a.getUint32(20,!0),m=a.getUint32(24,!0),_=a.getUint32(28,!0);let f=32;const M=n*16,I=l.slice(f,f+M);f+=M;const z=[];for(let C=0;C<c;C++)z.push({voxelOffset:a.getUint32(f,!0),voxelCount:a.getUint32(f+4,!0),width:a.getUint32(f+8,!0),height:a.getUint32(f+12,!0),depth:a.getUint32(f+16,!0),originX:a.getUint32(f+20,!0),originY:a.getUint32(f+24,!0),originZ:a.getUint32(f+28,!0)}),f+=32;const V=h*4,T=l.slice(f,f+V);f+=V;const B=x*8,R=l.slice(f,f+B);f+=B;const X=[];for(let C=0;C<m;C++)X.push({frameCount:a.getUint32(f,!0),fps:a.getUint32(f+4,!0)}),f+=8;const k=m*_*12*16,L=l.slice(f,f+k);return{paletteBytes:I,assets:z,staticVoxelBytes:T,rigVoxelBytes:R,rigVoxelCount:x,clips:X,clipFrameBytes:L}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const Xr=`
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
`,Yr=`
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
`,Zr=`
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
`,Kr=`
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
`,jr=`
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
      let wpxz_here = vec2<f32>(f32(hit.cell.x), f32(hit.cell.z));
      if (h_ov.x > 1.0 && hit.normal.y > 0) {
        let dhero = length(wpxz_here - h_ov.xy * scale_r);
        let ring_r = 9.5 * scale_r;
        if (abs(dhero - ring_r) < 1.35 * scale_r) {
          let hcol = select(vec3<f32>(1.35, 1.05, 0.25), vec3<f32>(0.25, 1.45, 1.85), h_ov.z > 0.01);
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

  // Live 3D In-Flight Projectiles (Arrows & Arcane Bolts — visibly FROZEN in mid-air when you stop moving!)
  for (var ps = 7u; ps <= 14u; ps = ps + 1u) {
    let bidx = ps * 4u;
    let pteam = bitcast<f32>(tactical_masks[bidx + 3u]);
    if (abs(pteam) < 0.5) { continue; }
    let ppos = vec3<f32>(
      bitcast<f32>(tactical_masks[bidx]) * scale_r,
      46.0,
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
`,Qr=`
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
`,Jr=`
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
`,to=`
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
`,eo=`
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
`,io=`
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
`;function $a(W,t,i,a){return(W&3|(t&255)<<8|(i&255)<<16|(a&255)<<24)>>>0}function so(W,t,i){return(W&255|(t&255)<<8|(i&255)<<16)>>>0}const Ht=class Ht{constructor(t,i,a,l,n,c,h,x,m,_,f,M,I,z,V,T,B,R){o(this,"canvas");o(this,"adapterName");o(this,"maxStorageMiB");o(this,"availableTiers");o(this,"hasRealAssets");o(this,"hasBloodWasm");o(this,"onFatalError",null);o(this,"fatalTriggered",!1);o(this,"surfaceErrCount",0);o(this,"isMobileDevice",/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);o(this,"device");o(this,"bloodSim");o(this,"context");o(this,"canvasFormat");o(this,"fxPipe");o(this,"fluidPipe");o(this,"stampPipe");o(this,"particlesPipe");o(this,"renderPipe");o(this,"triResolvePipe");o(this,"bloomHPipe");o(this,"bloomVPipe");o(this,"postPipe");o(this,"blitPipe");o(this,"sampler");o(this,"pack");o(this,"uniformBuf");o(this,"fluidSeedUniformBuf");o(this,"fluidBlastUniformBuf");o(this,"fluidStepUniformBuf");o(this,"stampUniformBuf");o(this,"particleHarvestUniformBuf");o(this,"particleStepUniformBuf");o(this,"bloomDimsBuf");o(this,"postUniformBuf");o(this,"statsBuf");o(this,"statsReadBuf");o(this,"paletteBuf");o(this,"staticVoxBuf");o(this,"rigVoxBuf");o(this,"clipFramesBuf");o(this,"instancesBuf");o(this,"lightsBuf");o(this,"cratersBuf");o(this,"particlesBuf");o(this,"tacticalMasksBuf");o(this,"statsZero",new Uint32Array(4));o(this,"statsPending",!1);o(this,"voxelBuf");o(this,"brickBuf");o(this,"heightBuf");o(this,"fluidABuf");o(this,"fluidBBuf");o(this,"hdrTex");o(this,"triHdrTex");o(this,"bloomATex");o(this,"bloomBTex");o(this,"outTex");o(this,"triTexW",0);o(this,"triTexH",0);o(this,"fxBindGroupA");o(this,"fxBindGroupB");o(this,"fluidSeedBG");o(this,"fluidBlastBG_AB");o(this,"fluidBlastBG_BA");o(this,"fluidStepBG_AB");o(this,"fluidStepBG_BA");o(this,"stampBindGroup");o(this,"particlesHarvestBindGroup");o(this,"particlesStepBindGroup");o(this,"renderBindGroup");o(this,"renderTriBindGroup");o(this,"triResolveBindGroup");o(this,"bloomHBindGroup");o(this,"bloomVBindGroup");o(this,"postBindGroup");o(this,"blitBindGroup");o(this,"texW",0);o(this,"texH",0);o(this,"halfW",0);o(this,"halfH",0);o(this,"tierIdx",0);o(this,"fxPresetIdx",4);o(this,"todIdx",0);o(this,"weatherIdx",0);o(this,"mapIdx",0);o(this,"tacticalOn",!0);o(this,"triGridEnabled",!0);o(this,"triGridLines",!1);o(this,"lastTriActive",!1);o(this,"lastTriCols",0);o(this,"lastTriRows",0);o(this,"uniformF32",new Float32Array(40));o(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));o(this,"fluidSeedF32",new Float32Array(12));o(this,"fluidBlastF32",new Float32Array(12));o(this,"fluidStepF32",new Float32Array(12));o(this,"stampUniformU32",new Uint32Array(8));o(this,"particleHarvestF32",new Float32Array(20));o(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));o(this,"particleStepF32",new Float32Array(20));o(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));o(this,"bloomDimsF32",new Float32Array(4));o(this,"postUniformF32",new Float32Array(4));o(this,"instancesBufCpu",new Int32Array(384*8));o(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));o(this,"lightsBufCpu",new Float32Array(128));o(this,"cratersBufCpu",new Float32Array(128));o(this,"tacticalMasksCpu",new Uint32Array(320));o(this,"elemIdx",0);o(this,"hoverPreviewDmg",0);o(this,"craters",[]);o(this,"craterSnapshots",[]);o(this,"pendingBolts",[]);o(this,"nextAmbientBoltS",0);o(this,"craterRing",0);o(this,"collapsedMask",0);o(this,"cursorX",256);o(this,"cursorZ",256);o(this,"cursorActive",!1);o(this,"pendingBurstX",256);o(this,"pendingBurstZ",256);o(this,"pendingBurstRad",24);o(this,"pendingBurstPhase",-1);o(this,"burstRingIdx",0);o(this,"fluidFlip",0);o(this,"fluidNeedsSeed",!0);o(this,"pendingFluidBlast",!1);o(this,"pendingFluidBlastElem",0);o(this,"fluidActiveFrames",90);o(this,"tacUnits",[]);o(this,"selectedUnitIdx",0);o(this,"movePath",[]);o(this,"pathStep",0);o(this,"moveInputX",0);o(this,"moveInputZ",0);o(this,"battleTimeS",0);o(this,"lastTimeFlowing",!1);o(this,"rewindFlash",0);o(this,"forceWorldSyncFrames",4);o(this,"lastStampedVox",0);o(this,"f32Scratch",new Float32Array(1));o(this,"u32Scratch",new Uint32Array(this.f32Scratch.buffer));o(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=i,this.context=a,this.canvasFormat=l,this.adapterName=n,this.maxStorageMiB=c,this.pack=B,this.bloodSim=R,this.hasRealAssets=B!==null,this.hasBloodWasm=R!==null,this.availableTiers=Oa.filter(k=>k.vramMiB<=c),this.availableTiers.length===0&&(this.availableTiers=[Oa[0]]),this.fxPipe=h,this.fluidPipe=x,this.stampPipe=m,this.particlesPipe=_,this.renderPipe=f,this.triResolvePipe=M,this.bloomHPipe=I,this.bloomVPipe=z,this.postPipe=V,this.blitPipe=T,this.sampler=i.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=i.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidSeedUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidBlastUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidStepUniformBuf=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=i.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.fluidABuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.fluidBBuf=i.createBuffer({size:256*256*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=i.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=i.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=i.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=i.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const X=(k,L)=>{const C=k&&k.byteLength>0?k.byteLength:L,H=i.createBuffer({size:C,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return k&&k.byteLength>0&&i.queue.writeBuffer(H,0,k.buffer,k.byteOffset,k.byteLength),H};this.paletteBuf=X(B?B.paletteBytes:null,4096),this.staticVoxBuf=X(B?B.staticVoxelBytes:null,64),this.rigVoxBuf=X(B?B.rigVoxelBytes:null,64),this.clipFramesBuf=X(B?B.clipFrameBytes:null,64),this.instancesBuf=i.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=i.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=i.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=i.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bloodSim&&B&&this.bloodSim.uploadAssetMeta(B.assets),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(Ht.lastInitError="",!("gpu"in navigator)||!navigator.gpu)return Ht.lastInitError="WebGPU unavailable in this browser",null;let i=null;try{const[a,l,n]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),qr("./srpg_pack.bin.gz"),Qs.tryLoad("./srpg_sim.wasm",0)]);if(!a)return Ht.lastInitError="No WebGPU adapter available",null;const c=64*1024*1024;if(a.limits.maxStorageBufferBindingSize<c||a.limits.maxBufferSize<c||a.limits.maxStorageBuffersPerShaderStage<8)return Ht.lastInitError=`Adapter limits too small (storage=${Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024))}MiB, buffers/stage=${a.limits.maxStorageBuffersPerShaderStage})`,null;const h=Math.min(a.limits.maxStorageBufferBindingSize,256*1024*1024),x=Math.min(a.limits.maxBufferSize,256*1024*1024);i=await a.requestDevice({requiredLimits:{maxStorageBufferBindingSize:h,maxBufferSize:x}});const m=t.getContext("webgpu");if(!m)return Ht.lastInitError="Failed to acquire WebGPU canvas context",i.destroy(),null;const _=navigator.gpu.getPreferredCanvasFormat();m.configure({device:i,format:_,alphaMode:"premultiplied"});const f=a.info,M=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",I=Math.floor(i.limits.maxStorageBufferBindingSize/(1024*1024)),z=i,V=async(P,S)=>{z.pushErrorScope("validation");const g=z.createShaderModule({label:P,code:S});let s="";if(typeof g.getCompilationInfo=="function"){const Q=await g.getCompilationInfo();Q.messages.length>0&&(s=Q.messages.map(gt=>`${gt.type}@L${gt.lineNum}:${gt.linePos} ${gt.message}`).join(" | "))}const j=await z.popErrorScope();if(j||s.includes("error@"))throw new Error(`[${P}] ${s||(j==null?void 0:j.message)||"shader module compile failed"}`);return g},T=async(P,S)=>{const g=await V(P,S);z.pushErrorScope("validation");try{const s=await z.createComputePipelineAsync({label:P,layout:"auto",compute:{module:g,entryPoint:"main"}}),j=await z.popErrorScope();if(j)throw new Error(`[${P}] ${j.message}`);return s}catch(s){await z.popErrorScope().catch(()=>null);const j=s instanceof Error?s.message:String(s);throw new Error(j.startsWith(`[${P}]`)?j:`[${P}] ${j}`)}},B=async()=>{const P=await V("blit",io);z.pushErrorScope("validation");try{const S=await z.createRenderPipelineAsync({label:"blit",layout:"auto",vertex:{module:P,entryPoint:"vs"},fragment:{module:P,entryPoint:"fs",targets:[{format:_}]},primitive:{topology:"triangle-list"}}),g=await z.popErrorScope();if(g)throw new Error(`[blit] ${g.message}`);return S}catch(S){await z.popErrorScope().catch(()=>null);const g=S instanceof Error?S.message:String(S);throw new Error(g.startsWith("[blit]")?g:`[blit] ${g}`)}},R=await T("world_fx",Yr),X=await T("fluid_sim",Xr),k=await T("stamp_units",Zr),L=await T("particles_sim",Kr),C=await T("voxel_render",jr),H=await T("tri_resolve",Qr),D=await T("bloom_h",Jr),Y=await T("bloom_v",to),b=await T("post_composite",eo),U=await B();z.pushErrorScope("validation"),z.pushErrorScope("out-of-memory");const Z=new Ht(t,z,m,_,M,I,R,X,k,L,C,H,D,Y,b,U,l,n),it=await z.popErrorScope(),$=await z.popErrorScope();if(it||$){const P=($||it).message;return Ht.lastInitError=P,console.warn("[webgpu] Validation/OOM error during init, falling back to WebGL2:",P),z.destroy(),null}return z.addEventListener("uncapturederror",P=>{var g;const S=((g=P.error)==null?void 0:g.message)||"Uncaptured WebGPU error";Z.triggerFatal(`WebGPU error: ${S}`)}),z.lost.then(P=>{P.reason!=="destroyed"&&Z.triggerFatal(`WebGPU device lost: ${P.message||P.reason}`)}),Z}catch(a){const l=a instanceof Error?a.message:String(a);if(Ht.lastInitError=l,console.warn("[webgpu] Init failed, falling back to WebGL2:",a),i)try{i.destroy()}catch{}return null}}triggerFatal(t){this.fatalTriggered||(this.fatalTriggered=!0,console.warn("[webgpu] Fatal runtime error, switching to WebGL2 fallback:",t),this.onFatalError&&this.onFatalError(t))}reconfigureContext(){if(!this.fatalTriggered)try{this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"})}catch(t){this.triggerFatal(`Context configure failed: ${t}`)}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],i=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[a,l]of t)this.tacUnits.push({team:0,tileX:a,tileZ:l,posX:a*16+8,posZ:l*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[a,l]of i)this.tacUnits.push({team:1,tileX:a,tileZ:l,posX:a*16+8,posZ:l*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,i){if(t<1||i<1||t>=31||i>=31)return 99;const a=this.tier.wx/512,l=(t*16+8)*a,n=(i*16+8)*a;for(const c of this.craters){const h=l-c.cx,x=n-c.cz,m=h*h+x*x;if(m<(c.radius*.58)**2)return 99;if(m<(c.radius*1.08)**2)return 2}if(this.mapIdx===0){const c=t*16+8-256,h=i*16+8-256,x=c*c+h*h,m=Math.abs(c)<18||Math.abs(h)<18;if(x>14884&&x<21904&&!m||Math.abs(c)<24&&Math.abs(h)<24)return 99}return 1}syncFromBloodWasm(){if(!this.bloodSim)return;this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu);const t=this.bloodSim.readHud();for(this.collapsedMask=t.collapsedMask,this.lastTimeFlowing=t.timeFlowing,this.f32Scratch[0]=t.round+Math.min(.95,Math.max(0,this.rewindFlash*.95)),this.tacticalMasksCpu[63]=this.u32Scratch[0],this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);this.craterSnapshots.length<t.checkpointCount;)this.pushCraterSnapshot()}pushCraterSnapshot(){this.craterSnapshots.length>=16&&this.craterSnapshots.shift(),this.craterSnapshots.push(this.craters.map(t=>({...t})))}pushVisualCrater(t,i,a,l,n){const c={cx:t,cz:i,radius:a,bornTimeS:Math.max(.01,l),isLightning:n===2};if(this.craters.length<32?this.craters.push(c):this.craters[this.craterRing%32]=c,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=i,this.pendingBurstRad=a,this.pendingBurstPhase=0,this.pendingFluidBlast=!0,this.pendingFluidBlastElem=n,this.fluidActiveFrames=420,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),n===2&&a>=18){const h=this.tier.wx/512,x=[.09,.19,.3,.42];for(let m=0;m<x.length;m++){const _=m*1.57+(t+i)*.037,f=(24+m*10)*h,M=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(_)*f)),I=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(_)*f));this.pendingBolts.push({cx:M,cz:I,radius:(8+m%2*1.5)*h,fireAtS:this.battleTimeS+x[m]})}}}drainBloodEvents(t){if(!this.bloodSim)return;const i=this.tier.wx/512,a=this.bloodSim.drainCollapses();for(const n of a)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,0);const l=this.bloodSim.drainBlasts();for(const n of l)this.pushVisualCrater(n.cx*i,n.cz*i,n.radius*i,t,n.elemCode)}setMoveInput(t,i){this.moveInputX=t,this.moveInputZ=i}selectHero(t){if(!this.bloodSim)return!1;const i=this.bloodSim.selectHero(t);return i&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm()),i}cycleHero(t=1){var l;if(!this.bloodSim)return 0;const i=this.bloodSim.readUnits(),a=this.bloodSim.readHud().selectedIdx;for(let n=1;n<=6;n++){const c=((a+t*n)%6+6)%6;if((l=i[c])!=null&&l.alive&&this.selectHero(c))return c}return a}startHeroAction(t,i,a=!1,l=-1){if(!this.bloodSim)return!1;const n=this.tier.wx/512;if(!a){const h=this.bloodSim.readHud();if(h.activeCastRemMs<=0){const x=this.bloodSim.readUnits();for(let m=0;m<Math.min(6,x.length);m++){const _=x[m];if(!_.alive||m===h.selectedIdx)continue;if(Math.hypot(_.posX*n-t,_.posZ*n-i)<=14*n)return this.selectHero(m)}}}const c=this.bloodSim.startAction(t/n,i/n,l,a);return c&&(this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,3),this.syncFromBloodWasm()),c}getActiveHeroWorldPos(){if(!this.bloodSim)return null;const t=this.bloodSim.readHud(),a=this.bloodSim.readUnits()[t.selectedIdx];if(!a)return null;const l=this.tier.wx/512;return[a.posX*l,a.posZ*l]}getBloodUnits(){return this.bloodSim?this.bloodSim.readUnits():[]}get isTimeFlowing(){return this.lastTimeFlowing}get currentBattleTimeS(){return this.battleTimeS}recomputeTacticalMasks(){this.syncFromBloodWasm()}commandMoveToWorld(t,i){return this.startHeroAction(t,i,!1,-1)}stepTacticalUnits(t){if(this.rewindFlash>0&&(this.rewindFlash=Math.max(0,this.rewindFlash-t*1.9)),!this.bloodSim)return!1;const a=(this.bloodSim.step(t,this.moveInputX,this.moveInputZ)&1)!==0;return this.lastTimeFlowing=a,a&&(this.battleTimeS+=Math.min(.045,Math.max(.001,t))),this.drainBloodEvents(this.battleTimeS),this.syncFromBloodWasm(),a}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return Xs[this.fxPresetIdx]}get todLabel(){return ei[this.todIdx]}get weatherLabel(){return ii[this.weatherIdx]}get mapLabel(){return si[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get isTriGridEnabled(){return this.triGridEnabled}get isTriGridLinesOn(){return this.triGridLines}get triRenderInfo(){return{active:this.lastTriActive,cols:this.lastTriCols,rows:this.lastTriRows}}setTriGridEnabled(t){this.triGridEnabled=t}toggleTriGridLines(){return this.triGridLines=!this.triGridLines,this.triGridLines}setTriGridLines(t){this.triGridLines=t}get elementPreset(){return qs[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}get hasActiveFluid(){return this.fluidNeedsSeed||this.pendingFluidBlast||this.fluidActiveFrames>0||this.mapIdx===1||this.fxPreset.mode===4}cycleElement(){return this.elemIdx=(this.elemIdx+1)%qs.length,this.elementPreset}setElementCode(t){const i=qs.findIndex(a=>a.code===t);i>=0&&(this.elemIdx=i)}nextTurn(t=0){if(!this.bloodSim)return 1;const i=this.bloodSim.endRound();return this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,2),this.syncFromBloodWasm(),i}undo(){return this.rewindSand()}rewindSand(){if(!this.bloodSim||!this.bloodSim.rewindSand())return!1;if(this.craterSnapshots.length>1){const i=this.craterSnapshots.pop();this.craters=i.map(a=>({...a}))}else this.craterSnapshots.length===1?this.craters=this.craterSnapshots[0].map(i=>({...i})):this.craters=[];return this.pendingBolts=[],this.lastStats.craterCount=this.craters.length,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=60,this.rewindFlash=1,this.forceWorldSyncFrames=Math.max(this.forceWorldSyncFrames,4),this.syncFromBloodWasm(),!0}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%Xs.length,this.fxPreset}setFxPreset(t){const i=Xs.findIndex(a=>a.id===t);i>=0&&(this.fxPresetIdx=i)}cycleTod(){return this.todIdx=(this.todIdx+1)%ei.length,this.todLabel}setTod(t){this.todIdx=(t%ei.length+ei.length)%ei.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%ii.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%ii.length+ii.length)%ii.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%si.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%si.length+si.length)%si.length,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const i=this.availableTiers.findIndex(a=>a.id===t);return i<0?!1:(this.setTier(i),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const i=this.tier,a=i.wx>>>3,l=i.wy>>>3,n=i.wz>>>3,c=a*l*n,h=c*512,x=(c+a*n)*4,m=i.wx*i.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:h,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=120,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:c,totalCells:i.wx*i.wy*i.wz,vramMiB:Math.round((h+x+m+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,i,a,l=34){const n=Math.cos(t.pitch),c=Math.sin(t.pitch),h=Math.cos(t.yaw),x=Math.sin(t.yaw),m=n*h,_=-c,f=n*x,M=-x,I=h,z=-I*_,V=I*m-M*f,T=M*_,B=this.texW/Math.max(1,this.texH),R=t.orthoH*.5,X=this.tier.wx*1.05,k=t.camX-m*X+M*(i*R*B)+z*(a*R),L=t.camY-_*X+V*(a*R),C=t.camZ-f*X+I*(i*R*B)+T*(a*R),H=_<-.01?(l-L)/_:X;return[Math.max(8,Math.min(this.tier.wx-8,k+m*H)),Math.max(8,Math.min(this.tier.wz-8,C+f*H))]}setCursor(t,i,a){this.cursorX=t,this.cursorZ=i,this.cursorActive=a,this.hoverPreviewDmg=0}addCrater(t,i,a,l,n){this.pushCraterSnapshot();const c=n!==void 0?n:this.elementPreset.code;this.pushVisualCrater(t,i,a,l,c);const h=this.tier.wx/512;if(c===2){const x=[.09,.19,.3,.42,.55];for(let m=0;m<x.length;m++){const _=m*1.2566+(t+i)*.037+Math.sin(l+m)*.4,f=(28+m*12)*h,M=Math.max(16,Math.min(this.tier.wx-16,t+Math.cos(_)*f)),I=Math.max(16,Math.min(this.tier.wz-16,i+Math.sin(_)*f));this.pendingBolts.push({cx:M,cz:I,radius:(8+m%3*1.4)*h,fireAtS:l+x[m]})}}if(this.bloodSim){this.bloodSim.castBlast(t/h,i/h,a/h,c),this.drainBloodEvents(l),this.syncFromBloodWasm();return}for(const x of this.tacUnits)x.team===1&&x.hp>0&&Math.hypot(x.posX*h-t,x.posZ*h-i)<=a*1.4&&(x.hp=Math.max(0,x.hp-45),x.clipId=3,x.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterSnapshots=[[]],this.pendingBolts=[],this.craterRing=0,this.collapsedMask=0,this.battleTimeS=0,this.rewindFlash=0,this.forceWorldSyncFrames=4,this.burstRingIdx=0,this.pendingBurstPhase=2,this.fluidNeedsSeed=!0,this.fluidActiveFrames=90,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,i){const a=this.isMobileDevice?1:1.5,l=Math.min(window.devicePixelRatio||1,a),n=Math.max(64,Math.floor(t*l)),c=Math.max(64,Math.floor(i*l));if(n===this.texW&&c===this.texH)return;this.texW=n,this.texH=c,this.halfW=Math.max(32,n>>>1),this.halfH=Math.max(32,c>>>1),this.canvas.width=n,this.canvas.height=c,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"premultiplied"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const h=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;if(this.hdrTex=this.device.createTexture({size:[n,c,1],format:"rgba16float",usage:h}),!this.triHdrTex){const x=this.isMobileDevice?512:1024;this.triTexW=x,this.triTexH=x,this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:h})}this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:h}),this.outTex=this.device.createTexture({size:[n,c,1],format:"rgba8unorm",usage:h}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),i=this.bloomATex.createView(),a=this.bloomBTex.createView(),l=this.outTex.createView(),n=x=>this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:x}},{binding:7,resource:{buffer:this.uniformBuf}}]});this.fxBindGroupA=n(this.fluidABuf),this.fxBindGroupB=n(this.fluidBBuf);const c=(x,m,_)=>this.device.createBindGroup({layout:this.fluidPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:x}},{binding:2,resource:{buffer:m}},{binding:3,resource:{buffer:_}}]});this.fluidSeedBG=c(this.fluidABuf,this.fluidBBuf,this.fluidSeedUniformBuf),this.fluidBlastBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidBlastUniformBuf),this.fluidBlastBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidBlastUniformBuf),this.fluidStepBG_AB=c(this.fluidABuf,this.fluidBBuf,this.fluidStepUniformBuf),this.fluidStepBG_BA=c(this.fluidBBuf,this.fluidABuf,this.fluidStepUniformBuf),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]});const h=this.triHdrTex.createView();this.renderTriBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:h},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.triResolveBindGroup=this.device.createBindGroup({layout:this.triResolvePipe.getBindGroupLayout(0),entries:[{binding:0,resource:h},{binding:1,resource:t},{binding:2,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:i},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:a},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:a},{binding:2,resource:l},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:l},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,i=Math.min(32,this.craters.length);for(let a=0;a<i;a++){const l=this.craters[a];t[a*4+0]=l.cx,t[a*4+1]=l.cz,t[a*4+2]=l.radius,t[a*4+3]=l.isLightning?-Math.max(.01,l.bornTimeS):l.bornTimeS}i>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,i*16)}buildAndUploadInstances(t){const i=this.pack;if(!i)return{count:0,maxVox:0};const a=this.tier,l=a.id==="268m"?188:a.id==="1024"?148:a.id==="768"?116:84;if(this.bloodSim){const k=this.bloodSim.packGpuInstances(a.wx,a.wy,a.wz,l,t);return this.lastStampedVox=k.totalVox,this.lastStats.stampedVoxels=k.totalVox,k.count>0&&this.device.queue.writeBuffer(this.instancesBuf,0,k.view.buffer,k.view.byteOffset,k.view.byteLength),this.stampUniformU32[0]=k.count,this.stampUniformU32[1]=k.maxVox,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:k.count,maxVox:k.maxVox}}const n=a.wx>>>1,c=a.wz>>>1,h=a.wx/512,x=a.wy>=256?1:2,m=this.instancesBufCpu,_=this.instancesBufU32;let f=0,M=128,I=0;const z=(k,L,C,H,D,Y,b,U)=>{if(f>=384)return;const Z=f*8;m[Z+0]=k|0,m[Z+1]=L|0,m[Z+2]=C|0,_[Z+3]=H>>>0,_[Z+4]=D>>>0,_[Z+5]=Y>>>0,_[Z+6]=b>>>0,_[Z+7]=U>>>0,b>M&&(M=b),I+=b,f++},V=(k,L,C,H,D,Y,b,U)=>{const Z=15+k%3*16+L%16;if(Z>=i.assets.length)return;const it=i.assets[Z];z(Math.round(H),D,Math.round(Y),$a(b,U,0,0),1,it.voxelOffset,it.voxelCount,so(C,0,0))},T=(k,L,C,H,D)=>{if(k>=i.assets.length)return;const Y=i.assets[k],b=D>1?128|D:1;z(Math.round(L*h),0,Math.round(C*h),$a(H,b,Y.originX,Y.originZ),2,Y.voxelOffset,Y.voxelCount,0)},B=Math.floor(t*10);V(1,B,2,n,0,c,2,x),V(0,B+4,0,n-38*h,0,c-32*h,2,x),V(0,B+8,0,n+38*h,0,c-32*h,2,x),V(2,B+2,1,n-32*h,0,c+38*h,1,x),V(2,B+10,1,n+32*h,0,c+38*h,3,x),i.assets.length>=14&&(T(6,256,360,0,3),T(6,256,152,2,3),T(7,152,256,1,3),T(7,360,256,3,3),T(5,188,362,0,2),T(5,324,362,0,2),T(5,188,150,2,2),T(5,324,150,2,2),T(11,206,306,0,3),T(11,306,306,0,3),T(11,206,206,0,3),T(11,306,206,0,3),T(12,178,322,0,2),T(12,334,322,0,2),T(12,178,190,0,2),T(12,334,190,0,2),T(9,112,384,0,2),T(9,400,384,1,2),T(9,112,128,2,2),T(9,400,128,3,2),T(13,148,330,0,2),T(13,364,330,0,2));for(let k=0;k<this.tacUnits.length;k++){const L=this.tacUnits[k];if(L.hp<=0)continue;const C=L.clipId>=2?12:7.5,H=Math.floor(t*C+k*1.7)%16,D=k===this.selectedUnitIdx?2:L.team;V(k%3,H,D,L.posX*h,0,L.posZ*h,L.rot4,2)}const R=Math.min(40,Math.floor(l/3)),X=l-R;for(let k=0;k<l;k++){const L=k<R,D=(L?k:k-R)/(L?R:X)*Math.PI*2,Y=L?(76+k%2*14)*h:(190+k%3*18)*h,b=n+Math.cos(D)*Y,U=c+Math.sin(D)*Y,Z=k%7===0?2:k%2===0?0:1,$=Math.floor(t*(L?11:8)+k*1.3)%16;V(k%3,$,Z,b,0,U,k%4,2)}return this.lastStampedVox=I,this.lastStats.stampedVoxels=I,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,f*32),this.stampUniformU32[0]=f,this.stampUniformU32[1]=M,this.stampUniformU32[2]=a.wx,this.stampUniformU32[3]=a.wy,this.stampUniformU32[4]=a.wx>>>3,this.stampUniformU32[5]=a.wy>>>3,this.stampUniformU32[6]=a.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:f,maxVox:M}}buildAndUploadLights(t){const i=this.tier;if(this.bloodSim){const _=this.bloodSim.packGpuLights(i.wx,i.wz,t);this.device.queue.writeBuffer(this.lightsBuf,0,_.buffer,_.byteOffset,_.byteLength);return}const a=i.wx*.5,l=i.wz*.5,n=i.wx/512,c=this.lightsBufCpu;let h=0;const x=(_,f,M,I,z,V,T,B)=>{const R=h*8;c[R+0]=_,c[R+1]=f,c[R+2]=M,c[R+3]=I,c[R+4]=z,c[R+5]=V,c[R+6]=T,c[R+7]=B,h++};x(a,130,l,145*n,1,.78,.25,1.55),x(a-36*n,95,l-36*n,95*n,.15,.92,1,1.35),x(a+36*n,95,l-36*n,95*n,.15,.92,1,1.35);const m=1.35+Math.sin(t*9)*.18;x(178*n,58,322*n,95*n,1,.44,.1,m),x(334*n,58,322*n,95*n,1,.44,.1,m),x(178*n,58,190*n,95*n,1,.44,.1,m),x(334*n,58,190*n,95*n,1,.44,.1,m);for(let _=0;_<9;_++){const f=t*(.65+_%3*.22)+_*.69813,M=(78+_%3*48)*n,I=a+Math.cos(f)*M,z=l+Math.sin(f)*M,V=64+Math.sin(t*2.5+_)*20,T=_%3===0?[.18,.92,1]:_%3===1?[.95,.25,1]:[1,.68,.15];x(I,V,z,85*n,T[0],T[1],T[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}ensureTriTexSize(t,i){const a=Math.min(2048,Math.max(256,Math.ceil(t/64)*64)),l=Math.min(2048,Math.max(256,Math.ceil(i/64)*64));a<=this.triTexW&&l<=this.triTexH||(this.triTexW=Math.max(this.triTexW,a),this.triTexH=Math.max(this.triTexH,l),this.triHdrTex&&this.triHdrTex.destroy(),this.triHdrTex=this.device.createTexture({size:[this.triTexW,this.triTexH,1],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}computeTriLattice(t,i){if(!(i!==void 0?i:this.triGridEnabled))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const l=Math.atan(Math.SQRT1_2),n=(t.yaw-Math.PI*.25)/(Math.PI*.5),c=Math.abs(n-Math.round(n));if(!(Math.abs(t.pitch-l)<.002&&c<.002))return{active:!1,uCenter:0,vCenter:0,uHalf:1,vHalf:1,c0:0,r0:0,cols:0,rows:0};const x=Math.cos(t.pitch),m=Math.sin(t.pitch),_=Math.cos(t.yaw),f=Math.sin(t.yaw),M=-f,I=_,z=m*_,V=x,T=m*f,B=this.texW/Math.max(1,this.texH),R=t.orthoH*.5,X=R*B,k=Math.SQRT2,L=Math.sqrt(6),C=(t.camX*M+t.camZ*I)*k,H=(t.camX*z+t.camY*V+t.camZ*T)*L,D=X*k,Y=R*L,b=Math.floor(C-D)-2,U=Math.ceil(C+D)+2,Z=Math.floor(H-Y)-2,it=Math.ceil(H+Y)+2,$=Math.max(4,U-b),P=Math.max(4,it-Z),S=this.texW*this.texH;return{active:$<=2048&&P<=2048&&$*P<S*.9,uCenter:C,vCenter:H,uHalf:D,vHalf:Y,c0:b,r0:Z,cols:$,rows:P}}writeUniforms(t,i,a,l,n,c,h,x,m){const _=this.tier,f=this.uniformF32,M=this.uniformU32,I=x!==void 0?x:this.fxPreset.mode,z=this.computeTriLattice(t,m);z.active&&this.ensureTriTexSize(z.cols,z.rows),this.lastTriActive=z.active,this.lastTriCols=z.cols,this.lastTriRows=z.rows,f[0]=t.camX,f[1]=t.camY,f[2]=t.camZ,f[3]=t.orthoH,f[4]=t.yaw,f[5]=t.pitch,f[6]=this.texW,f[7]=this.texH,f[8]=i,f[9]=c,f[10]=h,f[11]=I,f[12]=l,f[13]=.65,f[14]=n,f[15]=16,f[16]=this.cursorX,f[17]=this.cursorZ,f[18]=this.craters.length,f[19]=this.cursorActive?1:0,f[20]=this.todIdx,f[21]=this.weatherIdx,f[22]=this.mapIdx,f[23]=(this.tacticalOn?3:0)|(this.triGridLines?4:0)|(this.collapsedMask&4095)<<4,M[24]=_.wx,M[25]=_.wy,M[26]=_.wz,M[27]=_.wx>>>3,M[28]=_.wx>>>3,M[29]=_.wy>>>3,M[30]=_.wz>>>3,M[31]=0,f[32]=z.uCenter,f[33]=z.vCenter,f[34]=z.uHalf,f[35]=z.vHalf,f[36]=z.c0,f[37]=z.r0,f[38]=z.active?z.cols:0,f[39]=z.active?z.rows:0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,160);const V=(B,R,X,k,L)=>{B[0]=X,B[1]=k,B[2]=this.mapIdx,B[3]=I,B[4]=this.pendingBurstX,B[5]=this.pendingBurstZ,B[6]=this.pendingBurstRad,B[7]=L,B[8]=_.wx,B[9]=_.wz,B[10]=i,B[11]=0,this.device.queue.writeBuffer(R,0,B.buffer,0,48)};this.fluidNeedsSeed&&V(this.fluidSeedF32,this.fluidSeedUniformBuf,0,.016,0),this.pendingFluidBlast&&V(this.fluidBlastF32,this.fluidBlastUniformBuf,1,Math.max(.004,a),this.pendingFluidBlastElem),V(this.fluidStepF32,this.fluidStepUniformBuf,2,Math.max(.002,a)*.25,0);const T=(B,R,X,k)=>{B[0]=i,B[1]=a,B[2]=this.weatherIdx,B[3]=I,B[4]=this.pendingBurstX,B[5]=this.pendingBurstZ,B[6]=this.pendingBurstRad,B[7]=this.craters.length,B[8]=k,B[9]=this.burstRingIdx%20,B[10]=this.pendingBurstRad<14?1024:3072,B[11]=0,R[12]=_.wx,R[13]=_.wy,R[14]=_.wz,R[15]=_.wx>>>3,R[16]=_.wx>>>3,R[17]=_.wy>>>3,R[18]=_.wz>>>3,R[19]=0,this.device.queue.writeBuffer(X,0,B.buffer,0,80)};return this.pendingBurstPhase>=0&&T(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),T(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.26,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16),{triActive:z.active,triCols:z.cols,triRows:z.rows}}renderFrame(t,i,a,l,n,c,h,x,m){if(this.fatalTriggered)return;const _=this.tier,f=this.stepTacticalUnits(a),M=this.fxPreset.mode>0?i:this.battleTimeS,I=f||this.fxPreset.mode>0?a:0,z=x||f||this.forceWorldSyncFrames>0||this.pendingBurstPhase>=0||this.fluidNeedsSeed;if(this.forceWorldSyncFrames>0&&this.forceWorldSyncFrames--,f&&this.pendingBurstPhase<0&&this.pendingBolts.length>0){const b=this.pendingBolts.findIndex(U=>this.battleTimeS>=U.fireAtS);if(b>=0){const U=this.pendingBolts.splice(b,1)[0];this.pushVisualCrater(U.cx,U.cz,U.radius,this.battleTimeS,2)}}if(z&&this.fxPreset.mode===3&&this.pendingBurstPhase<0&&i>=this.nextAmbientBoltS){this.nextAmbientBoltS=i+.48;const b=_.wx/512,U=Math.floor(i*2.1),Z=Math.abs(U)%6,it=Z*1.0472+U*.53,$=(92+(Z*37+U*19)%78)*b,P=Math.max(16,Math.min(_.wx-16,_.wx*.5+Math.cos(it)*$)),S=Math.max(16,Math.min(_.wz-16,_.wz*.5+Math.sin(it)*$));this.pushVisualCrater(P,S,8.5*b,i,2)}const V=this.pendingBurstPhase,T=this.fluidNeedsSeed,B=this.pendingFluidBlast,{triActive:R,triCols:X,triRows:k}=this.writeUniforms(t,M,I,l,n,c,h);V===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,z&&(this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1,this.fluidActiveFrames>0&&I>0&&this.fluidActiveFrames--),this.buildAndUploadLights(M),this.buildAndUploadCraters();const{count:L,maxVox:C}=this.buildAndUploadInstances(M),H=m&&z&&!this.statsPending;H&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const D=this.device.createCommandEncoder();if(z){if(V>=0){const b=D.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesHarvestBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}if(T){const b=D.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidSeedBG),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip=1}else if(I>0){if(B){const b=D.beginComputePass();b.setPipeline(this.fluidPipe),b.setBindGroup(0,this.fluidFlip===0?this.fluidBlastBG_AB:this.fluidBlastBG_BA),b.dispatchWorkgroups(32,32,1),b.end(),this.fluidFlip^=1}for(let b=0;b<4;b++){const U=D.beginComputePass();U.setPipeline(this.fluidPipe),U.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),U.dispatchWorkgroups(32,32,1),U.end(),this.fluidFlip^=1}}{const b=D.beginComputePass();b.setPipeline(this.fxPipe),b.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),b.dispatchWorkgroups(_.wx>>>3,1,_.wz>>>3),b.end()}if(L>0&&C>0){const b=D.beginComputePass();b.setPipeline(this.stampPipe),b.setBindGroup(0,this.stampBindGroup),b.dispatchWorkgroups(C+127>>>7,L,1),b.end()}{const b=D.beginComputePass();b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end()}H&&D.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}if(R){const b=D.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderTriBindGroup),b.dispatchWorkgroups(X+7>>>3,k+7>>>3,1),b.end();const U=D.beginComputePass();U.setPipeline(this.triResolvePipe),U.setBindGroup(0,this.triResolveBindGroup),U.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),U.end()}else{const b=D.beginComputePass();b.setPipeline(this.renderPipe),b.setBindGroup(0,this.renderBindGroup),b.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),b.end()}{const b=D.beginComputePass();b.setPipeline(this.bloomHPipe),b.setBindGroup(0,this.bloomHBindGroup),b.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),b.end();const U=D.beginComputePass();U.setPipeline(this.bloomVPipe),U.setBindGroup(0,this.bloomVBindGroup),U.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),U.end();const Z=D.beginComputePass();Z.setPipeline(this.postPipe),Z.setBindGroup(0,this.postBindGroup),Z.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),Z.end()}let Y;try{Y=this.context.getCurrentTexture().createView(),this.surfaceErrCount=0}catch(b){this.surfaceErrCount++,this.surfaceErrCount>=5?this.triggerFatal(`Swapchain unavailable: ${b}`):this.reconfigureContext();return}{const b=D.beginRenderPass({colorAttachments:[{view:Y,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});b.setPipeline(this.blitPipe),b.setBindGroup(0,this.blitBindGroup),b.draw(3),b.end()}this.device.queue.submit([D.finish()]),H&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const b=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=b[0],this.lastStats.fxVoxels=b[1],this.lastStats.activeBricks=b[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const i=this.tierIdx,a=this.fxPresetIdx;this.fxPresetIdx=0;const l=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let n=0;n<this.availableTiers.length;n++){this.setTier(n);const c=this.tier,h=Math.atan(Math.SQRT1_2),x={camX:c.wx*.5,camY:c.wy>=256?85:50,camZ:c.wz*.5,orthoH:c.wx*.48,yaw:Math.PI*.25,pitch:h};this.addCrater(c.wx*.36,c.wz*.62,24,.9),this.addCrater(c.wx*.66,c.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:m,maxVox:_}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(x,1.4,.016,c.wx*.5,c.wz*.5,c.wx*.25,1,1,!1);{const H=this.device.createCommandEncoder(),D=H.beginComputePass();D.setPipeline(this.fluidPipe),D.setBindGroup(0,this.fluidSeedBG),D.dispatchWorkgroups(32,32,1),D.end(),this.fluidFlip=1,this.fluidNeedsSeed=!1,this.pendingFluidBlast=!1;const Y=H.beginComputePass();if(Y.setPipeline(this.fxPipe),Y.setBindGroup(0,this.fxBindGroupB),Y.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),Y.end(),m>0){const U=H.beginComputePass();U.setPipeline(this.stampPipe),U.setBindGroup(0,this.stampBindGroup),U.dispatchWorkgroups(_+127>>>7,m,1),U.end()}const b=H.beginComputePass();if(b.setPipeline(this.particlesPipe),b.setBindGroup(0,this.particlesStepBindGroup),b.dispatchWorkgroups(512,1,1),b.end(),H.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([H.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const U=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=U[0],this.lastStats.fxVoxels=U[1],this.lastStats.activeBricks=U[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const f=async(H,D,Y,b=.48)=>{const U={...x,orthoH:c.wx*b};for(let it=0;it<3;it++){const $=this.writeUniforms(U,1+it*.016,.016,c.wx*.5,c.wz*.5,60+it*12,1,1,Y),P=this.device.createCommandEncoder();if(H&1){const S=P.beginComputePass();S.setPipeline(this.fluidPipe),S.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),S.dispatchWorkgroups(32,32,1),S.end(),this.fluidFlip^=1;const g=P.beginComputePass();g.setPipeline(this.fxPipe),g.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),g.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),g.end()}if(H&2&&m>0){const S=P.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(_+127>>>7,m,1),S.end()}if(H&4){const S=P.beginComputePass();S.setPipeline(this.particlesPipe),S.setBindGroup(0,this.particlesStepBindGroup),S.dispatchWorkgroups(512,1,1),S.end()}if(H&8)if($.triActive){const S=P.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderTriBindGroup),S.dispatchWorkgroups($.triCols+7>>>3,$.triRows+7>>>3,1),S.end();const g=P.beginComputePass();g.setPipeline(this.triResolvePipe),g.setBindGroup(0,this.triResolveBindGroup),g.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),g.end()}else{const S=P.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderBindGroup),S.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),S.end()}if(H&16){const S=P.beginComputePass();S.setPipeline(this.bloomHPipe),S.setBindGroup(0,this.bloomHBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const g=P.beginComputePass();g.setPipeline(this.bloomVPipe),g.setBindGroup(0,this.bloomVBindGroup),g.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),g.end();const s=P.beginComputePass();s.setPipeline(this.postPipe),s.setBindGroup(0,this.postBindGroup),s.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),s.end()}this.device.queue.submit([P.finish()]),await this.device.queue.onSubmittedWorkDone()}const Z=[];for(let it=0;it<D;it++){const $=it%30/30,P=this.writeUniforms(U,1+it*.016,.016,c.wx*.5,c.wz*.5,25+$*c.wx*.42,1,1,Y),S=performance.now(),g=this.device.createCommandEncoder();if(H&1){const s=g.beginComputePass();s.setPipeline(this.fluidPipe),s.setBindGroup(0,this.fluidFlip===0?this.fluidStepBG_AB:this.fluidStepBG_BA),s.dispatchWorkgroups(32,32,1),s.end(),this.fluidFlip^=1;const j=g.beginComputePass();j.setPipeline(this.fxPipe),j.setBindGroup(0,this.fluidFlip===0?this.fxBindGroupA:this.fxBindGroupB),j.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),j.end()}if(H&2&&m>0){const s=g.beginComputePass();s.setPipeline(this.stampPipe),s.setBindGroup(0,this.stampBindGroup),s.dispatchWorkgroups(_+127>>>7,m,1),s.end()}if(H&4){const s=g.beginComputePass();s.setPipeline(this.particlesPipe),s.setBindGroup(0,this.particlesStepBindGroup),s.dispatchWorkgroups(512,1,1),s.end()}if(H&8)if(P.triActive){const s=g.beginComputePass();s.setPipeline(this.renderPipe),s.setBindGroup(0,this.renderTriBindGroup),s.dispatchWorkgroups(P.triCols+7>>>3,P.triRows+7>>>3,1),s.end();const j=g.beginComputePass();j.setPipeline(this.triResolvePipe),j.setBindGroup(0,this.triResolveBindGroup),j.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),j.end()}else{const s=g.beginComputePass();s.setPipeline(this.renderPipe),s.setBindGroup(0,this.renderBindGroup),s.dispatchWorkgroups(this.texW+7>>>3,this.texH+7>>>3,1),s.end()}if(H&16){const s=g.beginComputePass();s.setPipeline(this.bloomHPipe),s.setBindGroup(0,this.bloomHBindGroup),s.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),s.end();const j=g.beginComputePass();j.setPipeline(this.bloomVPipe),j.setBindGroup(0,this.bloomVBindGroup),j.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),j.end();const Q=g.beginComputePass();Q.setPipeline(this.postPipe),Q.setBindGroup(0,this.postBindGroup),Q.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),Q.end()}this.device.queue.submit([g.finish()]),await this.device.queue.onSubmittedWorkDone(),Z.push(performance.now()-S)}return Z.sort((it,$)=>it-$),Z[Math.floor(Z.length/2)]},M=await f(1,14,!1),I=await f(2,14,!1),z=await f(4,14,!1),V=await f(8,14,!1),T=await f(8,14,!0),B=await f(16,14,!1),R=await f(31,18,!0),X=(this.lastStats.solidVoxels/1e6).toFixed(1),k=(this.lastStats.stampedVoxels/1e6).toFixed(2),L=this.lastTriActive?`Tri=${T.toFixed(2)}(${Math.round(this.lastTriCols*this.lastTriRows/1e3)}k)`:"Tri=auto-1x",C=`${c.wx}×${c.wy}×${c.wz} (${X}M+${k}M, ${c.vramMiB}MiB): FX=${M.toFixed(2)} St=${I.toFixed(2)} Pt=${z.toFixed(2)} RnPx=${V.toFixed(2)} ${L} Bl=${B.toFixed(2)} Full=${R.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,R))} fps)`;l.push(C),console.log("[webgpu-bench]",C),t(l.join(`
`))}return this.setTier(i),this.fxPresetIdx=a,l.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}};o(Ht,"lastInitError","");let Oi=Ht;const Va=new E(.3,.8,.55).normalize(),ao=new E(.8,.45,-.25).normalize();function Na(W,t){let i=(W-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i}async function ro(){const W=document.getElementById("loading"),t=document.getElementById("hud"),i=document.getElementById("drawer"),a=document.getElementById("camera-dock"),l=document.getElementById("stats"),n=document.getElementById("pill-fps"),c=document.getElementById("pill-scene"),h=document.getElementById("pill-mode"),x=document.getElementById("inspect-banner"),m=document.getElementById("inspect-frame"),_=document.getElementById("action-clock"),f=document.getElementById("time-badge"),M=document.getElementById("round-label"),I=document.getElementById("turn-time-text"),z=document.getElementById("turn-bar-fill"),V=document.getElementById("cast-bar-wrap"),T=document.getElementById("cast-label"),B=document.getElementById("cast-time-text"),R=document.getElementById("cast-bar-fill"),X=[0,1,2].map(e=>document.getElementById(`sand-${e}`)),k=document.getElementById("btn-rewind-sand"),L=document.getElementById("party-bar"),C=document.getElementById("compass"),H=document.getElementById("compass-needle"),D=document.getElementById("compass-pitch"),Y=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),b=["N","E","S","W"],U=document.getElementById("gpu-canvas"),Z=new URLSearchParams(window.location.search),it=Z.get("scene"),$=Z.get("mode"),P=Z.get("tier"),S=Z.get("fx"),g=it!=="mega";W.textContent=g?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const s=g?null:await Oi.tryCreate(U);s&&(P&&s.setTierById(P),S&&s.setFxPreset(S));const j=performance.now(),Q=await Wr(g?"./courtyard_3d.bin":"./hero_3d.bin"),gt=g?null:await Or("./hero_2d.bin"),ir=performance.now()-j;W.textContent="Baking static shadows and 8-light atlas…";const Js=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let $i=Oi.lastInitError;const at=new Ir({antialias:!1,powerPreference:"high-performance"});at.setPixelRatio(Math.min(window.devicePixelRatio||1,Js?1.5:2)),at.setSize(window.innerWidth,window.innerHeight),at.outputColorSpace=Ar,at.autoClear=!1,document.body.appendChild(at.domElement);const At=at.getContext(),ta=At.getExtension("WEBGL_debug_renderer_info"),sr=String(ta?At.getParameter(ta.UNMASKED_RENDERER_WEBGL):At.getParameter(At.RENDERER)),ut=Q.meta,ae=new E(...ut.scene_min),re=new E(...ut.scene_max),ri=new E().addVectors(ae,re).multiplyScalar(.5),Vi=Math.max(40,Math.floor((re.x-ae.x)/40)*40),Ni=Math.max(40,Math.floor((re.z-ae.z)/40)*40),oi=g?1:4,ni=[];for(let e=0;e<oi;e++)for(let r=0;r<oi;r++)ni.push([r,e,r*Vi,e*Ni]);const qi=ni.map(([,,e,r])=>[e,r]);let J=g?1:2;const Xi=(e=J)=>g?re.clone():new E(re.x+Vi*(e-1),re.y,re.z+Ni*(e-1)),Yi=(e=J)=>new E().addVectors(ae,Xi(e)).multiplyScalar(.5),Zt=ae.clone(),ea=Xi(2);Yi(2);const ia=g?ut.lights.map(e=>({...e,pos:[...e.pos]})):ut.lights.map((e,r)=>{if(r===0)return{...e,pos:[...e.pos]};const u=qi[r%4];return{...e,pos:[e.pos[0]+u[0],e.pos[1],e.pos[2]+u[1]],radius:e.radius*1.15}}),pt=new $r(Zt,ea,Va),sa=Array.from({length:8},()=>new Ha(0,0,0,1)),aa=Array.from({length:8},()=>new Ha(0,0,0,0)),li={uAmbient:{value:g?.22:.2},uFillDir:{value:ao},uFillColor:{value:new E(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Va},uKeyColor:{value:new E(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:g?.85:1.1},uKeyViewMat:{value:pt.keyViewMat},uKeyOrthoSize:{value:pt.keyOrthoSize},uKeyStaticTex:{value:pt.keyStaticRT.texture},uKeyDynTex:{value:pt.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:sa},uLightColor:{value:aa},uPlBias:{value:1.15},uPlStaticAtlas:{value:pt.plStaticAtlasRT.texture},uPlDynAtlas:{value:pt.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function ra(){return J>1?ia:ut.lights}function oa(e){const r=ra();for(let u=0;u<Math.min(8,r.length);u++){const v=r[u],w=.86+.1*Math.sin(e*9+u*1.7)+.06*Math.sin(e*23+u);sa[u].set(v.pos[0],v.pos[1],v.pos[2],v.radius),aa[u].set(v.color[0],v.color[1],v.color[2],v.intensity*w)}}oa(0);const ke=new Me,Kt=new Me,Zi=new Me,ci=new Me,Ki=new Me,ji=e=>new ve({glslVersion:we,vertexShader:Gr,fragmentShader:Qa,uniforms:{...li,uStride:{value:e}},side:Ks}),We=ji(1),Qi=ji(2),Ji=ji(4),ui=new be,De=new be,Oe=new be;De.visible=!1,Oe.visible=!1,ke.add(ui),ke.add(De),ke.add(Oe);const na=[];for(let e=0;e<ni.length;e++){const[r,u,v,w]=ni[e],d=new be,p=new be,y=new be;d.position.set(v,0,w),p.position.set(v,0,w),y.position.set(v,0,w),d.matrixAutoUpdate=!1,d.updateMatrix(),p.matrixAutoUpdate=!1,p.updateMatrix(),y.matrixAutoUpdate=!1,y.updateMatrix(),ui.add(d),De.add(p),Oe.add(y),na.push({gx:r,gz:u,q1:d,q2:p,q4:y});for(const G of Q.static1x){const F=new ht(G.geometry,We);if(F.position.set(G.origin[0],G.origin[1],G.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),d.add(F),r<2&&u<2){const N=new ht(G.geometry,pt.orthoMat1x);N.position.set(G.origin[0]+v,G.origin[1],G.origin[2]+w),N.matrixAutoUpdate=!1,N.updateMatrix(),Zi.add(N)}}for(const G of Q.static2x){const F=new ht(G.geometry,Qi);F.position.set(G.origin[0],G.origin[1],G.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),p.add(F)}for(const G of Q.static4x){const F=new ht(G.geometry,Ji);F.position.set(G.origin[0],G.origin[1],G.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),y.add(F)}}pt.bakeStatic(at,Zi,ia,1),Zi.clear();const Se=new E(...ut.lights[0].pos),la=ut.lights[0].radius+40,di=[];for(const e of ut.spots_100)di.push([e[0],e[1],e[2]]);if(!g)for(let e=0;e<900;e++){const r=ut.spots_100[e%ut.spots_100.length],u=e<100?1+e%3:e%qi.length,[v,w]=qi[u],d=e>=100?(e*37%19-9)*2:0,p=e>=100?(e*53%19-9)*2:0;di.push([r[0]+v+d,r[1],r[2]+w+p])}const Lt=[];for(let e=0;e<di.length;e++){const r=di[e],u=e%Q.knights1x.length,v=new E(r[0],r[1],r[2]),w=v.distanceTo(Se)<=la,d=new ht(Q.knights1x[u][0],We);d.position.copy(v),d.matrixAutoUpdate=!1,d.updateMatrix(),Kt.add(d);const p=new ht(Q.knights1x[u][0],pt.orthoMat1x);p.position.copy(v),p.matrixAutoUpdate=!1,p.updateMatrix(),ci.add(p);const y=new ht(Q.knights1x[u][0],pt.pointMat1x);y.position.copy(v),y.matrixAutoUpdate=!1,y.updateMatrix(),y.visible=w,Ki.add(y),Lt.push({main:d,key:p,pl:y,arch:u,phase:e*.137,nearFire:w,spot:r})}const Pe=[];if(ut.sculpted_chars&&Q.sculpted.length>0){const e=[];for(let r=0;r<ut.sculpted_chars.length;r++){const u=ut.sculpted_chars[r];e.push({archIdx:r,pos:u.pos,hover:u.id==="spectral_steed",label:u.label})}if(ut.extra_sculpted)for(const r of ut.extra_sculpted)e.push({archIdx:r.arch_idx,pos:r.pos,hover:!1,label:r.label});for(const r of e){const u=Q.sculpted[r.archIdx];if(!u)continue;const v=new E(...r.pos),w=v.distanceTo(Se)<=la+40,d=new ht(u.g1x,We);d.position.copy(v),d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.updateMatrix(),Kt.add(d);const p=new ht(u.g1x,pt.orthoMat1x);p.position.copy(v),p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),ci.add(p);const y=new ht(u.g1x,pt.pointMat1x);y.position.copy(v),y.frustumCulled=!1,y.matrixAutoUpdate=!1,y.updateMatrix(),y.visible=w,Ki.add(y),Pe.push({main:d,key:p,pl:y,archIdx:r.archIdx,spot:r.pos,hover:r.hover,label:r.label})}}const oe=new E;for(const e of ut.hero_spots)oe.x+=e[0],oe.y+=e[1]+.55*ut.kh,oe.z+=e[2];oe.divideScalar(ut.hero_spots.length);const Ce=Nr(oe,Se,li);Kt.add(Ce.group),ci.add(Ce.shadowGroup);const ts=er();function es(e,r,u,v,w,d,p,y,G,F,N){const K=new js;K.setAttribute("position",new wt(ts.position,3)),K.setAttribute("aFaceId",new wt(ts.faceId,1)),K.setIndex(new wt(ts.index,1));const st=new Float32Array(e*4),Bt=new Float32Array(e*4);let Vt=N;const tt=()=>(Vt=Vt*1664525+1013904223>>>0,Vt/4294967296);for(let et=0;et<e;et++)st[et*4]=tt()*u.x,st[et*4+1]=tt()*u.y,st[et*4+2]=tt()*u.z,st[et*4+3]=tt(),Bt[et*4]=y[0],Bt[et*4+1]=y[1],Bt[et*4+2]=y[2],Bt[et*4+3]=G+tt()*(F-G);K.setAttribute("aSeed",new Le(st,4)),K.setAttribute("aColor",new Le(Bt,4)),K.instanceCount=e;const lt=new E(w,d,p),rt=new ve({glslVersion:we,vertexShader:Er,fragmentShader:Ur,uniforms:{uTime:{value:12},uBoxOrigin:{value:r},uBoxSize:{value:u},uVelocity:{value:v},uVoxSize:{value:lt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:Ks}),Nt=new ht(K,rt);return Nt.frustumCulled=!1,{mesh:Nt,mat:rt,geo:K,baseSize:lt}}const is=Vi*2+80,ss=Ni*2+80,Wt=es(24e3,new E(Zt.x-20,Zt.y,Zt.z-20),new E(is,440,ss),new E(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Dt=es(24e3,new E(Zt.x-20,Zt.y,Zt.z-20),new E(is,440,ss),new E(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),Ot=es(1e4,new E(Zt.x-40,ea.y+40,Zt.z-40),new E(is,36,ss),new E(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Kt.add(Wt.mesh),Kt.add(Dt.mesh),Kt.add(Ot.mesh);const Ft=new Vr,fi=new Me,ar=new ai(-1,1,1,-1,-1,1),ca={value:new Yt(0,0)},ua={value:.234},da={value:new Yt(window.innerWidth,window.innerHeight)},fa=e=>new ve({glslVersion:we,vertexShader:Lr,fragmentShader:Hr,uniforms:{...li,uInstOffset:{value:e},uPanPx:ca,uScale:ua,uViewport:da},depthTest:!1,depthWrite:!1,side:Wi}),ha=fa(new E(0,0,0));let Fe=null,jt=null;const $e=[];if(gt){Fe=new ht(gt.heroStatic,ha),Fe.frustumCulled=!1,Fe.renderOrder=0,fi.add(Fe),jt=new ht(gt.fullStatic,ha),jt.frustumCulled=!1,jt.visible=!1,jt.renderOrder=0,fi.add(jt);for(let e=0;e<ut.spots_100.length;e++){const r=ut.spots_100[e],u=e%gt.knights.length,v=fa(new E(r[0],r[1],r[2])),w=new ht(gt.knights[u][0],v);w.frustumCulled=!1;const d=r[0]+r[1]+r[2];w.renderOrder=10+d,fi.add(w),$e.push({mesh:w,mat:v,arch:u,phase:e*.137,spot:r,depth:d})}}let hi=0,as=0;function rr(){const e=performance.now(),r=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],u=r[hi%r.length];hi++;const v=new E(Se.x+u[0],Se.y-1,Se.z+u[1]),w=11;let d=0;const p=(y,G)=>{for(const F of y){const N=F.origin[0],K=F.origin[1],st=F.origin[2],Bt=16*G;if(v.x+w<N||v.x-w>N+Bt||v.y+w<K||v.y-w>K+Bt||v.z+w<st||v.z-w>st+Bt)continue;const Vt=F.geometry.getAttribute("aPos"),tt=F.geometry.getAttribute("aColor"),lt=Vt.array,rt=tt.array;let Nt=!1;for(let et=0;et<Vt.count;et++){const Qe=N+lt[et*3]*G,_e=K+lt[et*3+1]*G,Mt=st+lt[et*3+2]*G,St=Qe-v.x,Ds=_e-v.y,Os=Mt-v.z,Je=Math.hypot(St,Ds*.7,Os);if(Je<w){const It=Math.round((1-Je/w)*6.5/G);lt[et*3+1]=Math.max(0,lt[et*3+1]-It);const Ii=Math.max(0,1-Je/(w*.55));rt[et*3]=Math.min(255,Math.round(rt[et*3]*.25+Ii*185)),rt[et*3+1]=Math.min(255,Math.round(rt[et*3+1]*.22+Ii*65)),rt[et*3+2]=Math.round(rt[et*3+2]*.2),Nt=!0}}Nt&&(Vt.needsUpdate=!0,tt.needsUpdate=!0,d++)}};p(Q.static1x,1),p(Q.static2x,2),p(Q.static4x,4),as=performance.now()-e,Ce.triggerExplosion(new E(v.x,v.y+5,v.z)),Ft.invalidateCache(),console.log(`[crater] Carved ${d} chunks in ${as.toFixed(2)} ms`)}const rs=g?125:ut.kh*Math.sqrt(2/3)/.3,os=g?285:520,pa=()=>g?430:520*Math.max(2,J),or=()=>g?680:760*Math.max(2,J),nr=g?950:2100,bt=new ai(-100,100,100,-100,10,6400);let O=!g&&s&&$!=="tri2d"&&$!=="3d"&&$!=="2d"?"gpu":$==="3d"?"3d":$==="2d"&&gt?"2d":"tri2d";const Te=Math.atan(1/Math.SQRT2),A={camX:s?s.tier.wx*.5:256,camY:s?s.tier.wy>=256?82:48:82,camZ:s?s.tier.wz*.5:256,orthoH:s?s.tier.wx*.48:245,yaw:Math.PI*.25,pitch:Te};let Tt=!0,Qt=0,ne=!1,ye=!1,ma=Math.PI*.25,ns=0,ls=Te,pi=Math.PI*.25,Re=1,_a=.34;function le(e,r=.34){Qt=(e%4+4)%4,pi=Math.PI*.25+Qt*(Math.PI*.5),ma=A.yaw,ns=Na(pi,A.yaw),ls=A.pitch,Math.abs(ns)<.002&&Math.abs(A.pitch-Te)<.002?(A.yaw=pi,A.pitch=Te,ne=!1,ye=!1,Re=1,Rt(!1)):(ne=!0,ye=!0,Re=0,_a=r,Rt(!0,`Snapping to ${b[Qt]} (${Qt*90}°) locked isometric…`))}let ce=A.orthoH,mi=A.camX,_i=A.camZ,Jt=1.4,Ve=0,ct=!1;function xa(){if(!s)return;const e=s.tier;A.camX=e.wx*.5,A.camY=e.wy>=256?82:48,A.camZ=e.wz*.5,A.orthoH=e.wx*.48,ce=A.orthoH,mi=A.camX,_i=A.camZ,Jt=1.1,ct=!0}let te=!Js,Ne=!1,ue=!g,dt=g?Lt.length:100,de=8,Pt="auto",vt=g?0:2,yt=g?"wide":"hero",qe=!0;const ze=Math.atan(1/Math.SQRT2),lr=.16,cr=1.44;let ft=0,zt=0,kt=ze,fe=!1,ee=!1,ga=0,cs=0,us=ze,xi=0,Ie=1,ba=.34;const gi=g?os:rs,Xe=new E(ri.x,ae.y+60,ri.z),bi=g?Xe:oe;let ot=gi,Gt=gi;const _t=bi.clone(),Ut=bi.clone();let he=!1,ie=1,va=.44,ds=gi,vi=gi;const wa=bi.clone(),wi=bi.clone();let $t=12,Ae=8,pe="",Ge={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},Be=!1,nt=0;const yi=new Hi(.24,.34,.56);function ur(){const e=window.innerWidth/Math.max(1,window.innerHeight),r=1/Math.max(1.2,e),u=Math.min(410,640*r),v=u*.74,w=Math.min(820,1260*r),d=w*.78;return{b1Lo:v,b1Hi:u,b2Lo:d,b2Hi:w}}function Ue(){return Pt==="1x"?1:Pt==="2x"?2:Pt==="4x"?4:nt<.5?1:nt<1.5?2:4}function ya(e,r){ui.visible=e===1,De.visible=e===2,Oe.visible=e===4;const u=e===4?Ji:e===2?Qi:We,v=e===4?pt.orthoMat4x:e===2?pt.orthoMat2x:pt.orthoMat1x,w=J>1?dt:Math.min(dt,100);for(let d=0;d<w;d++){const p=Lt[d],y=e===4?Q.knights4x[p.arch]:e===2?Q.knights2x[p.arch]:Q.knights1x[p.arch],G=Math.floor(((r/1.6+p.phase)%1+1)%1*y.length)%y.length,F=y[G];p.main.geometry=F,p.main.material=u,p.key.geometry=F,p.key.material=v,p.nearFire&&(p.pl.geometry=F);const N=e>1?Math.round(p.spot[0]/e)*e:p.spot[0],K=e>1?Math.round(p.spot[1]/e)*e:p.spot[1],st=e>1?Math.round(p.spot[2]/e)*e:p.spot[2];(p.main.position.x!==N||p.main.position.y!==K||p.main.position.z!==st)&&(p.main.position.set(N,K,st),p.main.updateMatrix(),p.key.position.set(N,K,st),p.key.updateMatrix(),p.pl.position.set(N,K,st),p.pl.updateMatrix())}for(const d of Pe){const p=Q.sculpted[d.archIdx],y=e===4?p.g4x:e===2?p.g2x:p.g1x;d.main.geometry=y,d.main.material=u,d.key.geometry=y,d.key.material=v,d.pl.visible&&(d.pl.geometry=y);const G=d.hover?Math.round(Math.sin(r*2.2)*2)*e:0,F=e>1?Math.round(d.spot[0]/e)*e:d.spot[0],N=(e>1?Math.round(d.spot[1]/e)*e:d.spot[1])+G,K=e>1?Math.round(d.spot[2]/e)*e:d.spot[2];(d.main.position.x!==F||d.main.position.y!==N||d.main.position.z!==K)&&(d.main.position.set(F,N,K),d.main.updateMatrix(),d.key.position.set(F,N,K),d.key.updateMatrix(),d.pl.position.set(F,N,K),d.pl.updateMatrix())}Ce.update(r,0,e),za(e)}function za(e){const r=Math.max(1,ot/160),u=Math.max(.09,Math.min(1,Math.pow(r,-1.18))),v=Math.max(.12,Math.min(1,Math.pow(r,-1.05))),w=Math.max(.25,Math.min(1,Math.pow(r,-.55))),d=e>=4?1:Dt.baseSize.y;Wt.mat.uniforms.uVoxSize.value.set(Wt.baseSize.x*e,Wt.baseSize.y*e,Wt.baseSize.z*e),Dt.mat.uniforms.uVoxSize.value.set(Dt.baseSize.x*e,d*e,Dt.baseSize.z*e),Ot.mat.uniforms.uVoxSize.value.set(Ot.baseSize.x*e,Ot.baseSize.y*e,Ot.baseSize.z*e),Wt.mat.uniforms.uAlphaScale.value=v,Dt.mat.uniforms.uAlphaScale.value=u,Ot.mat.uniforms.uAlphaScale.value=w;const p=(g?.35:1)*(e>=4?.55:e>=2?.78:1);Wt.geo.instanceCount=Math.round((vt===3?16e3:8e3)*p),Dt.geo.instanceCount=Math.round((vt===3?16e3:1e4)*p),Ot.geo.instanceCount=Math.round((vt===3?8e3:3500)*p)}function xt(){const e=O==="gpu"&&s!==null;U.style.display=e?"block":"none",at.domElement.style.display=e?"none":"block",_.style.display=e?"flex":"none",L.style.display=e?"flex":"none",e&&s&&(s.resize(window.innerWidth,window.innerHeight),s.reconfigureContext());const r=Ue();ui.visible=r===1,De.visible=r===2,Oe.visible=r===4;for(const w of na){const d=w.gx<J&&w.gz<J;w.q1.visible=d,w.q2.visible=d,w.q4.visible=d}li.uLightCount.value=de,Ce.setVisible(ue),Ft.quadMat.uniforms.uGridLine.value=Ne?.55:0;const u=J>1?dt:Math.min(dt,Math.min(100,Lt.length));for(let w=0;w<Lt.length;w++){const d=w<u,p=Lt[w];p.main.visible=d,p.key.visible=d,p.pl.visible=d&&p.nearFire;const y=r>1?Math.round(p.spot[0]/r)*r:p.spot[0],G=r>1?Math.round(p.spot[1]/r)*r:p.spot[1],F=r>1?Math.round(p.spot[2]/r)*r:p.spot[2];(p.main.position.x!==y||p.main.position.y!==G||p.main.position.z!==F)&&(p.main.position.set(y,G,F),p.main.updateMatrix(),p.key.position.set(y,G,F),p.key.updateMatrix(),p.pl.position.set(y,G,F),p.pl.updateMatrix()),w<$e.length&&($e[w].mesh.visible=w<Math.min(dt,100))}for(const w of Pe){const d=r>1?Math.round(w.spot[0]/r)*r:w.spot[0],p=r>1?Math.round(w.spot[1]/r)*r:w.spot[1],y=r>1?Math.round(w.spot[2]/r)*r:w.spot[2];!w.hover&&(w.main.position.x!==d||w.main.position.y!==p||w.main.position.z!==y)&&(w.main.position.set(d,p,y),w.main.updateMatrix(),w.key.position.set(d,p,y),w.key.updateMatrix(),w.pl.position.set(d,p,y),w.pl.updateMatrix())}Wt.mesh.visible=vt===1||vt===3,Dt.mesh.visible=vt===2||vt===3,Ot.mesh.visible=vt>0;const v=g?.35:1;if(Wt.geo.instanceCount=Math.round((vt===3?16e3:8e3)*v),Dt.geo.instanceCount=Math.round((vt===3?16e3:1e4)*v),Ot.geo.instanceCount=Math.round((vt===3?8e3:3500)*v),Fe&&jt){const w=ot>230||yt!=="hero";Fe.visible=!w,jt.visible=w}}function dr(){const e=window.innerWidth,r=window.innerHeight,u=e/Math.max(1,r),v=ot*.5,w=v*u;bt.left=-w,bt.right=w,bt.top=v,bt.bottom=-v,bt.updateProjectionMatrix();const d=Math.cos(kt),p=Math.sin(kt),y=Math.PI*.25-zt,G=new E(Math.cos(y)*d,p,Math.sin(y)*d);bt.position.copy(_t).addScaledVector(G,nr),bt.up.set(0,1,0),bt.lookAt(_t),bt.updateMatrixWorld(!0),da.value.set(e,r);const F=_t.x-_t.z,N=-_t.x+2*_t.y-_t.z;ca.value.set(-F*17.320508,-N*10);const K=r*Math.sqrt(2/3)/(ot*20);ua.value=K}function fr(e){const r=O==="2d"?1:Ue(),u=r===4?Ji:r===2?Qi:We,v=r===4?pt.orthoMat4x:r===2?pt.orthoMat2x:pt.orthoMat1x,w=J>1?dt:Math.min(dt,Lt.length);for(let d=0;d<w;d++){const p=Lt[d],y=r===4?Q.knights4x[p.arch]:r===2?Q.knights2x[p.arch]:Q.knights1x[p.arch],G=Math.floor(((e/1.6+p.phase)%1+1)%1*y.length)%y.length,F=y[G];if(p.main.geometry=F,p.main.material=u,p.key.geometry=F,p.key.material=v,p.nearFire&&(p.pl.geometry=F),gt&&d<$e.length){const N=$e[d];N.mesh.geometry=gt.knights[N.arch][G]}}for(const d of Pe){const p=Q.sculpted[d.archIdx],y=r===4?p.g4x:r===2?p.g2x:p.g1x;if(d.main.geometry=y,d.main.material=u,d.key.geometry=y,d.key.material=v,d.pl.visible&&(d.pl.geometry=y),d.hover){const G=Math.round(Math.sin(e*2.2)*2)*r,F=r>1?Math.round(d.spot[0]/r)*r:d.spot[0],N=(r>1?Math.round(d.spot[1]/r)*r:d.spot[1])+G,K=r>1?Math.round(d.spot[2]/r)*r:d.spot[2];d.main.position.y!==N&&(d.main.position.set(F,N,K),d.main.updateMatrix(),d.key.position.set(F,N,K),d.key.updateMatrix(),d.pl.position.set(F,N,K),d.pl.updateMatrix())}}}function fs(e,r,u,v=!0){const w=O==="2d"?1:Ue();u||(fr(e),oa(e),Ce.update(e,r,w),Wt.mat.uniforms.uTime.value=e,Dt.mat.uniforms.uTime.value=e,Ot.mat.uniforms.uTime.value=e),za(w),dr(),u||pt.updateDynamic(at,ci,Ki,ra()[0],w);const d=window.innerWidth,p=window.innerHeight,y=d/Math.max(1,p);if(O==="tri2d"&&!u){const G=Pt==="auto"&&nt>.005&&nt<.995,F=Pt==="auto"&&nt>1.005&&nt<1.995;if(G||F){const N=G?1:2,K=G?2:4,st=G?nt:nt-1;Ge=Ft.renderBlended(at,bt,_t,ot,y,ft,ke,Kt,yi,N,K,st,Bt=>ya(Bt,e),d,p),ya(w,e)}else{const N=Ft.configureForCamera(bt,_t,ot,y,ft,w)+`|L${de}|D${hi}|W${J}`;Ge=Ft.render(at,At,ke,Kt,yi,N,te&&v,d,p)}}else O==="2d"&&!u?(at.setRenderTarget(null),at.setScissorTest(!1),at.setViewport(0,0,d,p),at.setClearColor(yi,1),at.clear(!0,!0,!1),at.render(fi,ar)):(at.setRenderTarget(null),at.setScissorTest(!1),at.setViewport(0,0,d,p),at.setClearColor(yi,1),at.clear(!0,!0,!1),at.render(ke,bt),at.render(Kt,bt))}let Ye=!1;async function hs(){if(Ye)return;if(Ye=!0,O==="gpu"&&s){l.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{pe=await s.runCeilingBench(d=>{pe=d,l.textContent=`Running WebGPU Compute Ceiling Bench…
${d}`})}finally{Ye=!1}return}const e={renderMode:O,useTriCache:te,showProps:ue,nKnights:dt,nLights:de,lodMode:Pt,worldGrid:J,weatherIdx:vt,viewPreset:yt,camSize:ot,yaw:zt,pitch:kt,angleIdx:ft,lodPos:nt,tgt:_t.clone()},r=g?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],v=[g?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],w=new Uint8Array(4);for(const d of r){O=d.mode,te=d.cache,J=d.grid,ue=!g,dt=d.knights,de=d.lights,Pt=d.lod,nt=d.lod==="4x"?2:d.lod==="2x"?1:0,vt=d.weather,yt=d.view,ft=0,zt=0,kt=ze,ot=d.view==="mega"?pa():d.view==="wide"?os:rs,_t.copy(d.view==="mega"?J>1?Yi(J):Xe:d.view==="wide"?g?Xe:ri:oe),Ft.invalidateCache(),xt();for(let N=0;N<10;N++)fs($t+N*.016,.016,!1),At.readPixels(0,0,1,1,At.RGBA,At.UNSIGNED_BYTE,w),await new Promise(K=>requestAnimationFrame(K));const p=[];for(let N=0;N<30;N++){const K=performance.now();fs($t+N*.016,.016,!1),At.readPixels(0,0,1,1,At.RGBA,At.UNSIGNED_BYTE,w),p.push(performance.now()-K),await new Promise(st=>requestAnimationFrame(st))}p.sort((N,K)=>N-K);const y=p[Math.floor(p.length/2)],G=p[Math.floor(p.length*.95)],F=`${d.name.padEnd(20)} med=${y.toFixed(2)} ms  p95=${G.toFixed(2)} ms  (${(1e3/Math.max(.01,y)).toFixed(0)} fps)`;v.push(F),console.log("[web-bench]",F),pe=v.join(`
`),l.textContent=`Running benchmark (${v.length-1}/${r.length})...
${pe}`}O=e.renderMode,te=e.useTriCache,J=e.worldGrid,ue=e.showProps,dt=e.nKnights,de=e.nLights,Pt=e.lodMode,nt=e.lodPos,vt=e.weatherIdx,yt=e.viewPreset,ot=e.camSize,Gt=e.camSize,ft=e.angleIdx,zt=e.yaw,kt=e.pitch,_t.copy(e.tgt),Ut.copy(e.tgt),Ft.invalidateCache(),xt(),q(),Ye=!1}const zi=document.getElementById("btn-mode"),ps=document.getElementById("btn-gpu-tier-top"),ms=document.getElementById("btn-gpu-fx-top"),_s=document.getElementById("btn-gpu-tod-top"),Bi=document.getElementById("btn-gpu-tactics-top"),Ba=document.getElementById("btn-gpu-bench-top"),xs=document.getElementById("btn-gpu-tier"),gs=document.getElementById("btn-gpu-fx"),bs=document.getElementById("btn-gpu-tod"),vs=document.getElementById("btn-gpu-weather"),ws=document.getElementById("btn-gpu-map"),Mi=document.getElementById("btn-gpu-tactics"),ys=document.getElementById("btn-gpu-elem"),zs=document.getElementById("btn-gpu-turn"),Bs=document.getElementById("btn-gpu-clear-craters"),ki=document.getElementById("btn-world"),Ms=document.getElementById("btn-turn"),Ze=document.getElementById("btn-cache"),Ke=document.getElementById("btn-grid"),je=document.getElementById("btn-props"),ks=document.getElementById("btn-crater-quick"),Ss=document.getElementById("btn-view-quick"),Si=document.getElementById("btn-drawer"),Ps=document.getElementById("btn-knights"),Pi=document.getElementById("btn-lights"),Ci=document.getElementById("btn-weather"),Cs=document.getElementById("btn-bench"),hr=document.getElementById("btn-rot-l"),pr=document.getElementById("btn-rot-r"),mr=document.getElementById("btn-zoom-in"),_r=document.getElementById("btn-zoom-out");function Fs(e){i.classList.toggle("collapsed",!e),Si.textContent=e?"Controls ▴":"Controls ▾",Si.classList.toggle("active",e)}function Rt(e,r){m.classList.toggle("visible",e),x.classList.toggle("visible",e),D.classList.toggle("visible",e),r&&(x.textContent=r)}function Ts(){const e=O==="gpu"?A.yaw-Math.PI*.25:zt,r=O==="gpu"?A.pitch:kt,u=e*180/Math.PI;H.style.transform=`rotate(${-u.toFixed(1)}deg)`;const v=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let d=0;d<4;d++)Y[d].classList.toggle("nearest",d===v);const w=Math.round(r*180/Math.PI);D.textContent=`${w}°`}const Rs=[];for(const e of Da){const r=document.createElement("button");r.className="hero-card",r.innerHTML=`<div class="hero-top"><span>${e.name}</span><span class="hero-key">[${e.idx+1}]</span></div><div class="hero-sub"><span>${e.role}</span><span>${e.castS}</span></div><div class="hero-hp-track"><div class="hero-hp-fill" style="width:100%"></div></div><div class="hero-cast-fill"></div>`,r.title=`${e.name} (${e.role}) — ${e.desc} (${e.castS} action wind-up)`,r.onclick=()=>{if(s&&s.selectHero(e.idx)){const u=s.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ct=!0,Ct(),q()}},L.appendChild(r),Rs.push(r)}let Ma=0;function Ct(e=!1){if(!s||O!=="gpu")return;const r=performance.now();if(!e&&r-Ma<50)return;Ma=r;const u=s.getBloodHud();if(!u)return;const v=u.timeLeftMs/1e3,w=Math.max(.1,u.timeMaxMs/1e3);if(M.textContent=`R${u.round} · ${u.aliveHeroes}v${u.aliveEnemies}`,I.textContent=`${v.toFixed(1)}s / ${w.toFixed(0)}s`,z.style.width=`${Math.max(0,Math.min(100,v/w*100)).toFixed(1)}%`,u.activeCastRemMs>0&&u.activeCastTotalMs>0){const y=u.activeCastRemMs/1e3,G=Math.max(0,Math.min(100,(1-u.activeCastRemMs/u.activeCastTotalMs)*100)),F=u.activeRole===2?"CHANNELING SPELL":u.activeRole===1?"DRAWING BOW":"WINDING UP";f.textContent=`⚡ ${F} (${y.toFixed(1)}s)`,f.className="casting",V.style.display="flex",T.textContent=F,B.textContent=`${y.toFixed(1)}s`,R.style.width=`${G.toFixed(1)}%`}else if(u.timeFlowing)f.textContent="▶ TIME FLOWING",f.className="flowing",V.style.display="none";else{const y=u.activeEnemyCasts>0||u.activeProjectiles>0?` · ${u.activeEnemyCasts} Casts / ${u.activeProjectiles} Bolts`:"";f.textContent=`⏸ TIME FROZEN${y}`,f.className="",V.style.display="none"}for(let y=0;y<3;y++)X[y].classList.toggle("spent",y>=u.sandCharges);k.disabled=u.sandCharges<=0||u.checkpointCount<=0,k.textContent=`⏳ Rewind (${u.sandCharges}/${u.sandMax}) [U]`;const p=s.getBloodUnits();for(let y=0;y<Rs.length;y++){const G=Rs[y],F=p[y];if(!F)continue;G.classList.toggle("active",y===u.selectedIdx),G.classList.toggle("dead",!F.alive);const N=F.maxHp>0?Math.max(0,Math.min(100,(F.chp+F.mhp)/F.maxHp*100)):0,K=G.querySelector(".hero-hp-fill");K&&(K.style.width=`${N.toFixed(0)}%`);const st=G.querySelector(".hero-cast-fill");if(st){const Bt=F.castTotal>.01&&F.castRem>0?(1-F.castRem/F.castTotal)*100:0;st.style.width=`${Bt.toFixed(0)}%`}}}k.onclick=()=>{if(s&&s.rewindSand()){const e=s.getActiveHeroWorldPos();e&&(A.camX=e[0],A.camZ=e[1]),ct=!0,Ct(!0),q()}};function q(){const e=O==="gpu"&&s!==null;c.textContent=g?"Scene: Courtyard":"Scene: Mega-Map";const r=e?"⚡ GPU-COMPUTE":O==="tri2d"?"TRI-2D":O==="3d"?"3D":"2D-INST";if(h.textContent=r,h.classList.toggle("gpu-accent",e),zi.textContent=`Mode: ${r}`,zi.classList.toggle("active",O==="tri2d"||e),zi.classList.toggle("gpu-accent",e),ps.style.display=e?"inline-block":"none",ms.style.display=e?"inline-block":"none",_s.style.display=e?"inline-block":"none",Bi.style.display=e?"inline-block":"none",Ba.style.display=e?"inline-block":"none",xs.style.display=e?"inline-block":"none",gs.style.display=e?"inline-block":"none",bs.style.display=e?"inline-block":"none",vs.style.display=e?"inline-block":"none",ws.style.display=e?"inline-block":"none",Mi.style.display=e?"inline-block":"none",ys.style.display=e?"inline-block":"none",zs.style.display=e?"inline-block":"none",Bs.style.display=e?"inline-block":"none",e&&s){const d=s.tier,p=s.lastStats.solidVoxels>0?`${(s.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(d.wx*d.wy*d.wz*.2/1e6)}M`;ps.textContent=`${d.wx}×${d.wy}×${d.wz} (${p} Vox)`,xs.textContent=`Volume: ${d.label}`,ms.textContent=`FX: ${s.fxPreset.label.split(" ")[0]}`,gs.textContent=`FX: ${s.fxPreset.label}`,_s.textContent=`Time: ${s.todLabel}`,bs.textContent=`Time: ${s.todLabel}`,vs.textContent=`Weather: ${s.weatherLabel}`,ws.textContent=`Map: ${s.mapLabel}`,Bi.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,Bi.classList.toggle("active",s.isTacticalOn),Mi.textContent=`Aim Ring: ${s.isTacticalOn?"ON":"OFF"}`,Mi.classList.toggle("active",s.isTacticalOn),ys.textContent=`Element: ${s.elementPreset.label}`;const y=s.getBloodHud();zs.textContent=y?`Next Round (R${y.round})`:"Next Round",Bs.textContent=`Reset Battle (${s.lastStats.craterCount})`,ks.textContent="Dash Strike! [Space]",Cs.textContent="Run GPU Ceiling Bench"}else ks.textContent="Crater!",Cs.textContent="Run A/B Bench";const u=(2.704*J*J).toFixed(1);ki.style.display=g||e?"none":"inline-block",ki.textContent=`World: ${J}x${J} (${u}M)`,ki.classList.toggle("active",J>1),Ms.style.display=e?"none":"inline-block",Ms.textContent=`Turn 90° (${b[ft]} ${ft*90}°)`,Ze.style.display=e?"none":"inline-block",Ze.textContent=`Cache: ${te?"ON":"OFF"}`,Ze.classList.toggle("active",te),Ke.style.display=e?"none":"inline-block",Ke.textContent=`Grid: ${Ne?"ON":"OFF"}`,Ke.classList.toggle("active",Ne),je.style.display=e?"none":"inline-block",je.textContent=`Props: ${ue?"ON":"OFF"}`,je.classList.toggle("active",ue);const v=g?Lt.length+Pe.length:J>1?dt:Math.min(dt,100);Ps.textContent=g?`Chars: ${v}`:`Knights: ${v}`,Ps.style.display=g||e?"none":"inline-block",Pi.style.display=e?"none":"inline-block",Pi.textContent=`Lights: ${de}`,Ci.style.display=e?"none":"inline-block",Ci.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][vt]}`;const w=e?yt==="mega"?"Full Vista":yt==="wide"?"Citadel":"Close-Up":g?yt==="mega"?"Overview":yt==="wide"?"Arena":"Close-Up":yt==="mega"?"Mega":yt==="wide"?"Wide":"Hero";Ss.textContent=`View: ${w}`,Ss.classList.toggle("active",yt!==(g?"wide":"hero"))}function Fi(e,r=.46){if(yt=e,O==="gpu"&&s){const u=s.tier;A.camX=u.wx*.5,A.camZ=u.wz*.5,ce=e==="hero"?u.wx*.24:e==="wide"?u.wx*.48:u.wx*.92,q();return}ds=ot,vi=e==="mega"?pa():e==="wide"?os:rs,Gt=vi,wa.copy(_t),wi.copy(e==="mega"?J>1?Yi(J):Xe:e==="wide"?g?Xe:ri:oe),Ut.copy(wi),ie=0,va=r,he=!0,q()}function ka(){const e=["hero","wide","mega"],r=e[(e.indexOf(yt)+1)%e.length];Fi(r,.48)}function me(e,r=.36){ft=(e%4+4)%4,xi=ft*(Math.PI*.5),ga=zt,cs=Na(xi,zt),us=kt,Math.abs(cs)<.002&&Math.abs(kt-ze)<.002?(zt=xi,kt=ze,fe=!1,ee=!1,Ie=1,Rt(!1),Ft.invalidateCache()):(fe=!0,ee=!0,Ie=0,ba=r,Rt(!0,`Aligning to ${b[ft]} (${ft*90}°) isometric…`)),q()}function Is(){const e=[];if(s&&e.push("gpu"),e.push("tri2d","3d"),gt&&e.push("2d"),O=e[(e.indexOf(O)+1)%e.length],O==="tri2d"){const r=(Math.round(zt/(Math.PI*.5))%4+4)%4;me(r,.34)}else fe=!1,ee=!1,Rt(!1);xt(),q()}function Ee(e){if(O==="gpu"&&s){const r=s.tier.wx*1.15;ce=Math.max(48,Math.min(r,ce*e)),yt=ce>s.tier.wx*.68?"mega":ce>s.tier.wx*.34?"wide":"hero",q();return}he=!1,Gt=Math.max(60,Math.min(or(),Gt*e)),yt=g?Gt>340?"mega":Gt>180?"wide":"hero":Gt>740?"mega":Gt>320?"wide":"hero",q()}function Sa(e){const r=J>1?Xi(J):re;e.x=Math.max(ae.x-60,Math.min(r.x+60,e.x)),e.z=Math.max(ae.z-60,Math.min(r.z+60,e.z))}function As(){s&&(s.cycleTier(),xa(),q())}function Gs(){s&&(s.cycleFxPreset(),Jt=0,q())}function xr(e,r,u=22){s&&(s.addCrater(e,r,u*(s.tier.wx/512),$t),mi=e,_i=r,Jt=0,ct=!0,q())}function Us(){s&&(s.clearCraters(),ct=!0,q())}function Es(){if(O==="gpu"&&s){const e=s.getActiveHeroWorldPos(),r=Ls||(e?e[0]:A.camX),u=Ws||(e?e[1]-32:A.camZ-32);s.startHeroAction(r,u,!0,-1),ct=!0,Ct(!0);return}rr()}c.onclick=()=>{const e=g?"mega":"courtyard";window.location.search=`?scene=${e}`},h.onclick=Is,zi.onclick=Is,ps.onclick=As,xs.onclick=As,ms.onclick=Gs,gs.onclick=Gs;const Hs=()=>{s&&(s.cycleTod(),q())},Pa=()=>{s&&(s.cycleWeather(),ct=!0,q())},Ca=()=>{s&&(s.cycleMap(),ct=!0,q())},Fa=()=>{s&&(s.toggleTactics(),q())},Ta=()=>{s&&(s.cycleElement(),q())},Ra=()=>{s&&(s.nextTurn($t),ct=!0,Ct(!0),q())};_s.onclick=Hs,bs.onclick=Hs,vs.onclick=Pa,ws.onclick=Ca,Bi.onclick=Fa,Mi.onclick=Fa,ys.onclick=Ta,zs.onclick=Ra,Bs.onclick=Us,Ba.onclick=()=>{Fs(!0),hs()},ki.onclick=()=>{J=J%oi+1,Ft.invalidateCache(),xt(),q()},Si.onclick=()=>Fs(i.classList.contains("collapsed")),Ms.onclick=()=>me(ft+1,.36),hr.onclick=()=>{O==="gpu"?Tt?le(Qt-1,.34):A.yaw-=Math.PI*.25:me(ft-1,.36)},pr.onclick=()=>{O==="gpu"?Tt?le(Qt+1,.34):A.yaw+=Math.PI*.25:me(ft+1,.36)},C.onclick=()=>{O==="gpu"?Tt?le(Qt+1,.34):A.yaw+=Math.PI*.25:me(ft+1,.36)},mr.onclick=()=>Ee(.76),_r.onclick=()=>Ee(1.3),Ze.onclick=()=>{te=!te,Ft.invalidateCache(),q()},Ke.onclick=()=>{Ne=!Ne,xt(),q()},je.onclick=()=>{ue=!ue,xt(),q()},ks.onclick=Es,Ss.onclick=ka,Ps.onclick=()=>{const e=[3,100,200,500,1e3];dt=e[(e.indexOf(dt)+1)%e.length],dt>200&&J<3&&(J=4),xt(),q()},Pi.onclick=()=>{const e=[1,4,8];de=e[(e.indexOf(de)+1)%e.length],xt(),q()},Ci.onclick=()=>{vt=(vt+1)%4,xt(),q()},Cs.onclick=()=>{Fs(!0),hs()};const mt=new Set;window.addEventListener("blur",()=>mt.clear()),window.addEventListener("keyup",e=>mt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const r=e.key.toLowerCase();if(mt.add(r),!e.repeat)if(r==="m")Is();else if(r==="h")Si.click();else if(r==="t"&&O==="gpu")As();else if(r==="q")O==="gpu"?Tt?le(Qt-1,.34):A.yaw-=Math.PI*.25:me(ft-1,.36);else if(r==="e")O==="gpu"?Tt?le(Qt+1,.34):A.yaw+=Math.PI*.25:me(ft+1,.36);else if(r==="i"&&O==="gpu"&&s){if(Tt=!Tt,Tt){const u=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;le(u,.34)}else ne=!1,ye=!1,Rt(!1);q()}else if(r==="c")O==="gpu"&&s?Us():Ze.click();else if(r==="b")O==="gpu"&&s?Ca():Ke.click();else if(r==="n"&&O==="gpu"&&s)Hs();else if(r==="k"&&O==="gpu"&&s)Ta();else if(r==="enter"&&O==="gpu"&&s)Ra(),Ct(!0);else if((r==="u"||r==="r")&&O==="gpu"&&s){if(s.rewindSand()){const u=s.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ct=!0,Ct(!0),q()}}else if(r==="tab"&&O==="gpu"&&s){e.preventDefault(),s.cycleHero(e.shiftKey?-1:1);const u=s.getActiveHeroWorldPos();u&&(A.camX=u[0],A.camZ=u[1]),ct=!0,Ct(!0),q()}else if(r==="p")je.click();else if(r==="x")Es();else if(O==="gpu"&&s&&r>="1"&&r<="6"){const u=parseInt(r,10)-1;if(s.selectHero(u)){const v=s.getActiveHeroWorldPos();v&&(A.camX=v[0],A.camZ=v[1]),ct=!0,Ct(!0),q()}}else if(r==="1")dt=3,xt(),q();else if(r==="2")dt=100,xt(),q();else if(r==="3")dt=500,xt(),q();else if(r==="4")dt=1e3,J<3&&(J=4),xt(),q();else if(r==="l")Pi.click();else if(r==="v")O==="gpu"&&s?Pa():Ci.click();else if(r===" ")if(e.preventDefault(),O==="gpu"&&s){const u=s.getActiveHeroWorldPos(),v=Ls||(u?u[0]:A.camX),w=Ws||(u?u[1]-32:A.camZ-32);s.startHeroAction(v,w,!0,-1),ct=!0,Ct(!0)}else qe=!qe;else r==="r"?Fi("hero",.44):r==="f"?O==="gpu"?Gs():Fi("wide",.44):r==="g"?O==="gpu"&&s?(s.toggleTriGridLines(),q()):Fi("mega",.48):r==="+"||r==="="?Ee(.8):(r==="-"||r==="_")&&Ee(1.25)});const Et=new Map;let Ti=0,Ri=!1,Ls=256,Ws=256;const Ia=e=>{e.addEventListener("contextmenu",u=>u.preventDefault()),e.addEventListener("dblclick",()=>{O==="gpu"?Es():ka()}),e.addEventListener("pointerdown",u=>{Et.set(u.pointerId,{x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,btn:u.button}),e.setPointerCapture(u.pointerId),e.classList.add("dragging"),Et.size>=2&&(Ri=!0),ee&&(ee=!1,Rt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),ye&&(ye=!1,Rt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric"))}),e.addEventListener("pointerleave",()=>{O==="gpu"&&s&&s.setCursor(0,0,!1)}),e.addEventListener("pointermove",u=>{if(O==="gpu"&&s&&e===U){const p=u.clientX/Math.max(1,window.innerWidth)*2-1,y=1-u.clientY/Math.max(1,window.innerHeight)*2,[G,F]=s.screenToGround(A,p,y,34);Ls=G,Ws=F,s.setCursor(G,F,!0)}const v=Et.get(u.pointerId);if(!v)return;const w=u.clientX-v.x,d=u.clientY-v.y;if(v.x=u.clientX,v.y=u.clientY,Et.size===1&&!Ri){const p=Math.hypot(u.clientX-v.startX,u.clientY-v.startY),y=v.btn===2||u.shiftKey||O==="2d";if(O==="gpu"&&s){if(y){const G=-Math.sin(A.yaw),F=Math.cos(A.yaw),N=Math.cos(A.yaw),K=Math.sin(A.yaw),st=A.orthoH*.0014;A.camX=Math.max(0,Math.min(s.tier.wx,A.camX-w*G*st+d*N*st)),A.camZ=Math.max(0,Math.min(s.tier.wz,A.camZ-w*F*st+d*K*st))}else Tt&&p>4&&!ne&&(ne=!0,Rt(!0,"3D Inspect (Live GPU) — Drag to orbit, release to snap isometric")),A.yaw=(A.yaw+w*.0065+Math.PI*2)%(Math.PI*2),A.pitch=Math.max(.18,Math.min(1.42,A.pitch+d*.0055));return}if(y){he=!1;const G=new E(bt.matrixWorld.elements[0],0,bt.matrixWorld.elements[2]).normalize(),F=new E(-G.z,0,G.x),N=ot*.0014;Ut.addScaledVector(G,-w*N),Ut.addScaledVector(F,d*N),Sa(Ut)}else O==="tri2d"&&p>4&&!fe&&(fe=!0,Rt(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),zt=(zt-w*.0065+Math.PI*2)%(Math.PI*2),kt=Math.max(lr,Math.min(cr,kt+d*.0055))}else if(Et.size===2){he=!1;const p=Array.from(Et.values()),y=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);Ti>0&&Ee(Ti/Math.max(10,y)),Ti=y}});const r=u=>{var w;const v=Et.get(u.pointerId);if(u.type==="pointerup"&&v&&O==="gpu"&&s&&e===U&&v.btn===0&&!Ri&&Et.size===1&&Math.hypot(u.clientX-v.startX,u.clientY-v.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[y,G]=s.screenToGround(A,d,p,34);if(u.shiftKey)xr(y,G,22);else{const F=((w=s.getBloodHud())==null?void 0:w.activeRole)===2?s.elementPreset.code:-1;s.startHeroAction(y,G,!1,F),ct=!0,Ct(!0)}}else if(u.type==="pointerup"&&v&&O==="gpu"&&s&&e===U&&v.btn===2&&Math.hypot(u.clientX-v.startX,u.clientY-v.startY)<=5){const d=u.clientX/Math.max(1,window.innerWidth)*2-1,p=1-u.clientY/Math.max(1,window.innerHeight)*2,[y,G]=s.screenToGround(A,d,p,34);s.startHeroAction(y,G,!0,-1),ct=!0,Ct(!0)}if(Et.delete(u.pointerId),Et.size<2&&(Ti=0),Et.size===0){if(e.classList.remove("dragging"),Ri=!1,fe&&O==="tri2d"){const d=(Math.round(zt/(Math.PI*.5))%4+4)%4;me(d,.36)}if(ne&&Tt&&O==="gpu"){const d=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;le(d,.34)}}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",u=>{u.preventDefault();const v=Math.exp(Math.max(-120,Math.min(120,u.deltaY))*.0012);Ee(v)},{passive:!1})};Ia(at.domElement),Ia(U),window.addEventListener("resize",()=>{at.setSize(window.innerWidth,window.innerHeight),Ft.invalidateCache(),s&&s.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>O,hasWebGpu:()=>s!==null,getGpuStats:()=>(s==null?void 0:s.lastStats)??null,getGpuTiers:()=>(s==null?void 0:s.availableTiers)??[],setMode:e=>e==="gpu"&&!s?!1:(O=e,xt(),q(),!0),setTier:e=>{if(!s)return!1;const r=s.setTierById(e);return r&&(xa(),q()),r},setFx:e=>{s&&(s.setFxPreset(e),Jt=1.2,ct=!0,q())},addCrater:(e,r,u)=>{if(!s)return;const v=e??A.camX,w=r??A.camZ;s.addCrater(v,w,u??22*(s.tier.wx/512),$t),mi=v,_i=w,Jt=0,ct=!0,q()},clearCraters:()=>{Us()},setTod:e=>{s&&(s.setTod(e),q())},setWeather:e=>{s&&(s.setWeather(e),ct=!0,q())},setMap:e=>{s&&(s.setMap(e),ct=!0,q())},setTactics:e=>{s&&(s.setTactics(e),q())},setElement:e=>{s&&(s.setElementCode(e),q())},nextTurn:()=>{if(!s)return 0;const e=s.nextTurn($t);return ct=!0,q(),e},undo:()=>{if(!s)return!1;const e=s.undo();return e&&(ct=!0,q()),e},hasBloodWasm:()=>(s==null?void 0:s.hasBloodWasm)??!1,getBloodHud:()=>(s==null?void 0:s.getBloodHud())??null,getBloodUnits:()=>(s==null?void 0:s.getBloodUnits())??[],selectHero:e=>s?s.selectHero(e):!1,setMoveInput:(e,r)=>{s&&s.setMoveInput(e,r)},startAction:(e,r,u=!1,v=-1)=>s?s.startHeroAction(e,r,u,v):!1,rewindSand:()=>s?s.rewindSand():!1,moveUnit:(e,r)=>s?s.commandMoveToWorld(e,r):!1,setWorldGrid:e=>{J=Math.max(1,Math.min(oi,e)),xt(),q()},setTriGrid:e=>{s&&s.setTriGridEnabled(e)},setTriGridLines:e=>{s&&s.setTriGridLines(e)},setIsoSnap:e=>{if(Tt=e,e){const r=(Math.round((A.yaw-Math.PI*.25)/(Math.PI*.5))%4+4)%4;le(r,.01)}},setGpuOrthoH:e=>{A.orthoH=e,ce=e},getTriInfo:()=>(s==null?void 0:s.triRenderInfo)??null,runBench:()=>hs()},s&&(s.onFatalError=e=>{$i=e,O==="gpu"&&(O="tri2d",xt(),q())}),xt(),q(),Ct(!0),Ts(),W.style.display="none",t.style.display="flex",a.style.display="flex";let Aa=performance.now();function Ga(e){var Vt;if(requestAnimationFrame(Ga),Ye)return;const r=Math.min(.1,(e-Aa)/1e3);if(Aa=e,Ae=Ae*.9+r*1e3*.1,O==="gpu"&&s){const tt=(mt.has("d")||mt.has("arrowright")?1:0)-(mt.has("a")||mt.has("arrowleft")?1:0),lt=(mt.has("s")||mt.has("arrowdown")?1:0)-(mt.has("w")||mt.has("arrowup")?1:0),rt=s.tier;if(tt!==0||lt!==0){const qt=-Math.sin(A.yaw),Ai=Math.cos(A.yaw),br=Math.cos(A.yaw),vr=Math.sin(A.yaw);s.setMoveInput(tt*qt-lt*br,tt*Ai-lt*vr)}else s.setMoveInput(0,0);if(A.orthoH+=(ce-A.orthoH)*(1-Math.exp(-14*r)),ye){Re=Math.min(1,Re+r/Math.max(.05,_a));const qt=1-Math.pow(1-Re,3);A.yaw=(ma+ns*qt+Math.PI*2)%(Math.PI*2),A.pitch=ls+(Te-ls)*qt,Re>=1&&(A.yaw=pi,A.pitch=Te,ye=!1,ne=!1,Rt(!1))}if(qe){$t+=r,Jt+=r;const qt=4.2*(rt.wx/512);Jt>qt&&(Jt=0)}const Nt=15+Jt*78,et=Ve===0||ct||qe&&(s.fxPreset.mode>0||s.weatherLabel!=="OFF");ct=!1;const Qe=Ve===0||Ve%30===0;if(s.renderFrame(A,$t,r,mi,_i,Nt,1,et,Qe),tt!==0||lt!==0){const qt=s.getActiveHeroWorldPos();if(qt){const Ai=1-Math.exp(-6.5*r);A.camX+=(qt[0]-A.camX)*Ai,A.camZ+=(qt[1]-A.camZ)*Ai}}Ve++,Ts(),Ct();const _e=Math.round(1e3/Math.max(.1,Ae));n.textContent=`${_e} FPS`;const Mt=s.lastStats,St=s.getResolution(),Ds=Mt.solidVoxels>0?`${(Mt.solidVoxels/1e6).toFixed(2)}M`:`${(Mt.totalCells*.2/1e6).toFixed(1)}M`,Os=Mt.stampedVoxels>0?`${(Mt.stampedVoxels/1e6).toFixed(2)}M`:"—",Je=Mt.fxVoxels>0?`${(Mt.fxVoxels/1e3).toFixed(0)}k`:"—";Ve%30===1&&q();const It=s.getBloodHud(),Ii=It?`🩸 ACTION-TIME BLOOD WASM: R${It.round}  |  ${It.timeFlowing?"▶ FLOWING":"⏸ FROZEN"} (${(It.timeLeftMs/1e3).toFixed(1)}s/${(It.timeMaxMs/1e3).toFixed(0)}s)  |  ⏳ Sands: ${It.sandCharges}/${It.sandMax}  |  Party: ${It.aliveHeroes}v${It.aliveEnemies}  |  Active: ${((Vt=Da[It.selectedIdx])==null?void 0:Vt.name)??"Hero"}
`:"",$s=s.triRenderInfo,gr=$s.active?`TRI-GRID 1x (${Math.round($s.cols*$s.rows/1e3)}k tris vs ${Math.round(St.w*St.h/1e3)}k px)`:ne?"3D INSPECT (1x Per-Pixel)":"DENSE 1x PER-PIXEL";l.textContent=`⚡ WEBGPU 6-PASS HDR + ${gr}  |  ${_e} FPS (${Ae.toFixed(1)} ms)  |  ${St.w}×${St.h}
`+Ii+`Volume: ${rt.wx}×${rt.wy}×${rt.wz} (${(Mt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${Ds} vox  |  Knights+Str: ${Os} vox  |  FX: ${Je}
VRAM: ${Mt.vramMiB} MiB (${Mt.activeBricks.toLocaleString()}/${Mt.totalBricks.toLocaleString()} bricks)  |  Map: ${s.mapLabel}  |  Time: ${s.todLabel}  |  Iso-Snap: ${Tt?"LOCKED":"FREE"}
WASD: Move Hero (Stop=Freeze!)  |  Click: Attack/Cast (0.6-2.6s)  |  [Space] Dash  |  [1-6/Tab] Switch Hero  |  [R/U] Rewind Sand  |  [K] Elem`+(pe?`
${pe}`:"");return}const u=(mt.has("d")||mt.has("arrowright")?1:0)-(mt.has("a")||mt.has("arrowleft")?1:0),v=(mt.has("s")||mt.has("arrowdown")?1:0)-(mt.has("w")||mt.has("arrowup")?1:0);if(u!==0||v!==0){he=!1;const tt=new E(bt.matrixWorld.elements[0],0,bt.matrixWorld.elements[2]).normalize(),lt=new E(-tt.z,0,tt.x),rt=ot*.85*r;Ut.addScaledVector(tt,u*rt),Ut.addScaledVector(lt,v*rt),Sa(Ut)}const w=Ue();if(he){ie=Math.min(1,ie+r/Math.max(.05,va));const tt=ie<.5?4*ie*ie*ie:1-Math.pow(-2*ie+2,3)/2;ot=ds+(vi-ds)*tt,_t.lerpVectors(wa,wi,tt),ie>=1&&(ot=vi,_t.copy(wi),he=!1),Be=he}else{const tt=1-Math.exp(-15*r),lt=Math.abs(Gt-ot),rt=_t.distanceTo(Ut);lt>.12||rt>.06?(ot+=(Gt-ot)*tt,_t.lerp(Ut,tt),Be=!0):(ot=Gt,_t.copy(Ut),Be=!1)}if(Pt==="1x")nt=0;else if(Pt==="2x")nt=1;else if(Pt==="4x")nt=2;else{const{b1Lo:tt,b1Hi:lt,b2Lo:rt,b2Hi:Nt}=ur();let et=0;if(ot<=tt)et=0;else if(ot<lt){const St=(ot-tt)/Math.max(1,lt-tt);et=St*St*(3-2*St)}else if(ot<=rt)et=1;else if(ot<Nt){const St=(ot-rt)/Math.max(1,Nt-rt);et=1+St*St*(3-2*St)}else et=2;const Qe=et<.5?0:et<1.5?1:2,_e=Be?et:Qe,Mt=Be?18:10;nt+=(_e-nt)*(1-Math.exp(-Mt*r)),Math.abs(nt-_e)<.008&&(nt=_e)}if(Ue()!==w&&xt(),ee){Ie=Math.min(1,Ie+r/Math.max(.05,ba));const tt=1-Math.pow(1-Ie,3);zt=(ga+cs*tt+Math.PI*2)%(Math.PI*2),kt=us+(ze-us)*tt,Ie>=1&&(zt=xi,kt=ze,ee=!1,fe=!1,Rt(!1),Ft.invalidateCache())}const d=O==="tri2d"&&(fe||ee);qe&&!d&&($t+=r),fs($t,d?0:r,d,!Be),Ts();const p=at.info.render,y=Math.round(1e3/Math.max(.1,Ae));n.textContent=`${y} FPS`;const G=Ue();let F="";if(O==="tri2d")if(d){const tt=Math.round(kt*180/Math.PI),lt=(Math.round(zt/(Math.PI*.5))%4+4)%4;F=ee?`3D SNAP-BACK -> ${b[ft]} (${ft*90}°, pitch ${tt}°)`:`3D INSPECT (FROZEN) — nearest ${b[lt]}, pitch ${tt}°, ${G}x`}else{const tt=Pt==="auto"&&nt>.005&&nt<.995,lt=Pt==="auto"&&nt>1.005&&nt<1.995,rt=tt?`1x->2x BLEND ${Math.round(nt*100)}%`:lt?`2x->4x BLEND ${Math.round((nt-1)*100)}%`:te?Be?"GLIDING (LIVE)":Ge.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${Ge.staticBakeMs.toFixed(1)} ms`:"LIVE";F=`TRI-2D (${b[ft]} ${ft*90}°, ${G}x, TriBuf ${Ge.texW}x${Ge.texH}, ${rt})`}else O==="3d"?F=`3D Greedy (${G}x)`:gt&&jt&&(F=`2D Hex Instanced (${jt.visible?gt.fullCount.toLocaleString():gt.heroCount.toLocaleString()} static inst)`);const N=g?`${(ut.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*J*J).toFixed(1)}M vox (${J}x${J})`,K=g?`${Lt.length} anim + ${Pe.length} sculpted`:`${J>1?dt:Math.min(dt,100)}`,st=hi>0?`  |  Crater: ${as.toFixed(1)} ms`:"",Bt=!g&&$i?`
WebGPU fallback: ${$i}`:"";l.textContent=`THREE.JS WEBGL2  |  ${y} FPS (${Ae.toFixed(1)} ms)  |  ${F}
World: ${N}  |  Chars: ${K}  |  GPU: ${sr}
Draw calls: ${p.calls}  |  Tris: ${(p.triangles/1e6).toFixed(2)}M  |  Load: ${ir.toFixed(0)} ms${st}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+Bt+(pe?`
${pe}`:"")}requestAnimationFrame(Ga)}ro().catch(W=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${W}`),console.error(W)});
