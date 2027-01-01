var La=Object.defineProperty;var Da=(E,t,s)=>t in E?La(E,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):E[t]=s;var u=(E,t,s)=>Da(E,typeof t!="symbol"?t+"":t,s);import{B as wi,a as xt,b as ha,V as U,S as vi,I as zi,c as ye,C as gs,O as He,P as Wa,d as ae,D as ws,e as pa,f as Ha,G as re,g as Oa,h as Va,W as ma,U as xa,R as _a,N as vs,i as ga,j as ie,M as nt,E as ra,k as $a,l as ce,m as Et,T as qa,n as Na,o as Xa,p as oa,F as yi,q as ba,r as Ya,s as Za,t as Ka,L as ja,u as na,v as Qa,w as Ja,x as tr,y as er,z as sr}from"./shaders-O_fiRQwh.js";class wa{constructor(t){u(this,"dv");u(this,"u8");u(this,"off",0);this.dv=new DataView(t),this.u8=new Uint8Array(t)}u32(){const t=this.dv.getUint32(this.off,!0);return this.off+=4,t}i32(){const t=this.dv.getInt32(this.off,!0);return this.off+=4,t}bytes(t){const s=this.u8.subarray(this.off,this.off+t);return this.off+=t,s}}function bs(E,t){const s=E.u32(),r=[];let c=0;for(let l=0;l<s;l++){const o=E.i32(),d=E.i32(),m=E.i32(),p=E.u32();c+=p;const h=E.bytes(p*16),g=p*4,M=new Uint8Array(g*3),z=new Uint8Array(g),y=new Uint8Array(g*3),_=g>65535?new Uint32Array(p*6):new Uint16Array(p*6);let F=255,B=255,$=255,C=0,b=0,i=0;for(let R=0;R<p;R++){const S=R*16,O=R*4,T=O*3,j=h[S+12],ct=h[S+13],Q=h[S+14],L=h[S+15];for(let q=0;q<4;q++){const Y=h[S+q*3],wt=h[S+q*3+1],yt=h[S+q*3+2];M[T+q*3]=Y,M[T+q*3+1]=wt,M[T+q*3+2]=yt,Y<F&&(F=Y),wt<B&&(B=wt),yt<$&&($=yt),Y>C&&(C=Y),wt>b&&(b=wt),yt>i&&(i=yt),z[O+q]=j,y[T+q*3]=ct,y[T+q*3+1]=Q,y[T+q*3+2]=L}const V=R*6;_[V]=O,_[V+1]=O+2,_[V+2]=O+1,_[V+3]=O,_[V+4]=O+3,_[V+5]=O+2}const G=new wi;G.setAttribute("aPos",new xt(M,3,!1)),G.setAttribute("aFaceId",new xt(z,1,!1)),G.setAttribute("aColor",new xt(y,3,!0)),G.setIndex(new xt(_,1)),G.boundingBox=new ha(new U(F*t,B*t,$*t),new U(C*t,b*t,i*t)),G.boundingSphere=new vi,G.boundingBox.getBoundingSphere(G.boundingSphere),r.push({origin:[o,d,m],quads:p,geometry:G})}return{chunks:r,totalQuads:c}}function ve(E,t){const{chunks:s}=bs(E,t);if(s.length===0){const z=new wi;return z.boundingSphere=new vi(new U,1),z}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let r=0,c=0;for(const z of s)r+=z.geometry.getAttribute("aPos").count,c+=z.geometry.getIndex().count;const l=new Float32Array(r*3),o=new Uint8Array(r),d=new Uint8Array(r*3),m=new Uint32Array(c);let p=0,h=0;const g=1/t;for(const z of s){const y=z.origin[0]*g,P=z.origin[1]*g,_=z.origin[2]*g,F=z.geometry.getAttribute("aPos").array,B=z.geometry.getAttribute("aFaceId").array,$=z.geometry.getAttribute("aColor").array,C=z.geometry.getIndex().array,b=B.length;for(let i=0;i<b;i++)l[(p+i)*3]=F[i*3]+y,l[(p+i)*3+1]=F[i*3+1]+P,l[(p+i)*3+2]=F[i*3+2]+_,o[p+i]=B[i],d[(p+i)*3]=$[i*3],d[(p+i)*3+1]=$[i*3+1],d[(p+i)*3+2]=$[i*3+2];for(let i=0;i<C.length;i++)m[h+i]=C[i]+p;p+=b,h+=C.length,z.geometry.dispose()}const M=new wi;return M.setAttribute("aPos",new xt(l,3,!1)),M.setAttribute("aFaceId",new xt(o,1,!1)),M.setAttribute("aColor",new xt(d,3,!0)),M.setIndex(new xt(m,1)),M.boundingBox=new ha(new U(-40,0,-40),new U(40,80,40)),M.boundingSphere=new vi(new U(0,36,0),64),M}async function va(E){const t=await fetch(`${E}.gz`);if(t.ok){const r=await t.arrayBuffer(),c=new Uint8Array(r);if(c.length>=2&&c[0]===31&&c[1]===139&&typeof DecompressionStream<"u"){const l=new DecompressionStream("gzip"),o=new Response(r).body.pipeThrough(l);return await new Response(o).arrayBuffer()}return r}const s=await fetch(E);if(!s.ok)throw new Error(`Failed to fetch ${E}: ${s.status}`);return await s.arrayBuffer()}async function ir(E){const t=await va(E),s=new wa(t),r=s.u32(),c=s.bytes(r),l=(4-r%4)%4;s.off+=l;const o=JSON.parse(new TextDecoder().decode(c)),d=bs(s,1),m=bs(s,2),p=!!o.has_4x,h=p?bs(s,4):{chunks:m.chunks,totalQuads:m.totalQuads},g=s.u32(),M=[],z=[],y=[];for(let _=0;_<g;_++){const F=s.u32(),B=[],$=[],C=[];for(let b=0;b<F;b++){B.push(ve(s,1));const i=ve(s,2);$.push(i),C.push(p?ve(s,4):i)}M.push(B),z.push($),y.push(C)}const P=[];if(o.sculpted_chars&&o.sculpted_chars.length>0&&s.off<t.byteLength){const _=s.u32();for(let F=0;F<_;F++){const B=ve(s,1),$=ve(s,2),C=ve(s,4);P.push({g1x:B,g2x:$,g4x:C})}}return{meta:o,static1x:d.chunks,static2x:m.chunks,static4x:h.chunks,knights1x:M,knights2x:z,knights4x:y,sculpted:P,stats:{chunks1x:d.chunks.length,quads1x:d.totalQuads,chunks2x:m.chunks.length,quads2x:m.totalQuads,chunks4x:h.chunks.length,quads4x:h.totalQuads,bytes3d:t.byteLength}}}function ar(){const E=17.320508,t=10,s=20,r=[0,0],c=[0,s],l=[E,t],o=[E,-t],d=[0,-s],m=[-E,-t],p=[-E,t],h=[r,l,c,p,r,l,o,d,r,d,m,p],g=[0,0,0,0,1,1,1,1,3,3,3,3],M=new Float32Array(24);for(let y=0;y<12;y++)M[y*2]=h[y][0],M[y*2+1]=h[y][1];const z=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:M,faceIds:new Float32Array(g),indices:z}}const xi=ar();function _i(E){const t=E.u32(),s=E.bytes(t*12),r=new DataView(s.buffer,s.byteOffset,s.byteLength),c=new Int16Array(t*4),l=new Uint8Array(t*4);for(let d=0;d<t;d++){const m=d*12,p=d*4;c[p]=r.getInt16(m,!0),c[p+1]=r.getInt16(m+2,!0),c[p+2]=r.getInt16(m+4,!0),c[p+3]=r.getUint16(m+6,!0),l[p]=s[m+8],l[p+1]=s[m+9],l[p+2]=s[m+10],l[p+3]=s[m+11]}const o=new zi;return o.setAttribute("aStampPos",new xt(xi.stampPos,2)),o.setAttribute("aFaceId",new xt(xi.faceIds,1)),o.setIndex(new xt(xi.indices,1)),o.setAttribute("aVoxel",new ye(c,4,!1)),o.setAttribute("aColor",new ye(l,4,!0)),o.instanceCount=t,{geo:o,count:t}}async function rr(E){const t=await va(E),s=new wa(t),r=_i(s),c=_i(s),l=s.u32(),o=[];for(let d=0;d<l;d++){const m=s.u32(),p=[];for(let h=0;h<m;h++)p.push(_i(s).geo);o.push(p)}return{heroStatic:r.geo,fullStatic:c.geo,heroCount:r.count,fullCount:c.count,knights:o,bytes2d:t.byteLength}}const ms=2048,xs=1024,Gt=256,Nt=128,la=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ca=[new U(0,1,0),new U(0,1,0),new U(0,0,-1),new U(0,0,1),new U(0,1,0),new U(0,1,0)];function _s(E,t){const s=new ma(E,t,{minFilter:vs,magFilter:vs,format:_a,type:xa,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=ga,s}class or{constructor(t,s,r){u(this,"keyStaticRT");u(this,"keyDynRT");u(this,"plStaticAtlasRT");u(this,"plDynAtlasRT");u(this,"keyCam");u(this,"keyOrthoSize");u(this,"keyViewMat");u(this,"plCam");u(this,"orthoMat1x");u(this,"orthoMat2x");u(this,"orthoMat4x");u(this,"pointMat1x");u(this,"pointMat2x");u(this,"pointMat4x");u(this,"clearColor",new gs(1,1,0));this.keyStaticRT=_s(ms,ms),this.keyDynRT=_s(xs,xs),this.plStaticAtlasRT=_s(Gt*8,Gt*6),this.plDynAtlasRT=_s(Nt*6,Nt);const c=new U().addVectors(t,s).multiplyScalar(.5),l=new U().subVectors(s,t);this.keyOrthoSize=Math.max(l.x,l.y,l.z)*1.15;const o=this.keyOrthoSize*.5,d=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new He(-o,o,o,-o,10,d*2.6),this.keyCam.position.copy(c).addScaledVector(r,d),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(c),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Wa(90,1,1,220);const m=h=>new ae({glslVersion:re,vertexShader:Ha,fragmentShader:pa,uniforms:{uStride:{value:h}},side:ws}),p=h=>new ae({glslVersion:re,vertexShader:Va,fragmentShader:Oa,uniforms:{uStride:{value:h},uLightOrigin:{value:new U}},side:ws});this.orthoMat1x=m(1),this.orthoMat2x=m(2),this.orthoMat4x=m(4),this.pointMat1x=p(1),this.pointMat2x=p(2),this.pointMat4x=p(4)}bakeStatic(t,s,r,c=1){const l=performance.now(),o=t.getClearColor(new gs),d=t.getClearAlpha();s.overrideMaterial=c===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,ms,ms),this.keyStaticRT.scissorTest=!1,t.setRenderTarget(this.keyStaticRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(s,this.keyCam);const m=c===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=m,this.plStaticAtlasRT.viewport.set(0,0,Gt*8,Gt*6),this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(this.plStaticAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1);for(let p=0;p<Math.min(8,r.length);p++){const h=r[p],g=new U(h.pos[0],h.pos[1],h.pos[2]);m.uniforms.uLightOrigin.value.copy(g),this.plCam.far=h.radius+8,this.plCam.updateProjectionMatrix();for(let M=0;M<6;M++){this.plCam.position.copy(g),this.plCam.up.copy(ca[M]),this.plCam.lookAt(g.clone().add(la[M])),this.plCam.updateMatrixWorld(!0);const z=p*Gt,y=M*Gt;this.plStaticAtlasRT.viewport.set(z,y,Gt,Gt),this.plStaticAtlasRT.scissor.set(z,y,Gt,Gt),this.plStaticAtlasRT.scissorTest=!0,t.setRenderTarget(this.plStaticAtlasRT),t.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,d),performance.now()-l}updateDynamic(t,s,r,c,l){const o=t.getClearColor(new gs),d=t.getClearAlpha();this.keyDynRT.viewport.set(0,0,xs,xs),this.keyDynRT.scissorTest=!1,t.setRenderTarget(this.keyDynRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),t.render(s,this.keyCam);const m=l===4?this.pointMat4x:l===2?this.pointMat2x:this.pointMat1x,p=new U(c.pos[0],c.pos[1],c.pos[2]);m.uniforms.uLightOrigin.value.copy(p),r.overrideMaterial=m,this.plDynAtlasRT.viewport.set(0,0,Nt*6,Nt),this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(this.plDynAtlasRT),t.setClearColor(this.clearColor,1),t.clear(!0,!0,!1),this.plCam.far=c.radius+8,this.plCam.updateProjectionMatrix();for(let h=0;h<6;h++){this.plCam.position.copy(p),this.plCam.up.copy(ca[h]),this.plCam.lookAt(p.clone().add(la[h])),this.plCam.updateMatrixWorld(!0);const g=h*Nt;this.plDynAtlasRT.viewport.set(g,0,Nt,Nt),this.plDynAtlasRT.scissor.set(g,0,Nt,Nt),this.plDynAtlasRT.scissorTest=!0,t.setRenderTarget(this.plDynAtlasRT),t.render(r,this.plCam)}r.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,d)}}const ee=Math.SQRT2,se=Math.sqrt(6);class nr{constructor(){u(this,"staticTriRT");u(this,"triRT");u(this,"blendTriRT");u(this,"triCam",new He(-100,100,100,-100,10,2500));u(this,"quadScene",new ce);u(this,"quadCam",new He(-1,1,1,-1,0,1));u(this,"quadMat");u(this,"lastCacheKey","");u(this,"texW",64);u(this,"texH",64);u(this,"blendTexW",64);u(this,"blendTexH",64);u(this,"lastStaticBakeMs",0);u(this,"uCenter",0);u(this,"vCenter",0);u(this,"uHalf",10);u(this,"vHalf",10);u(this,"c0",0);u(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ae({glslVersion:re,vertexShader:Na,fragmentShader:qa,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Et},uLatticeHalf:{value:new Et},uGridOrigin:{value:new Et},uTexSize:{value:new Et(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Et},uLatticeHalfB:{value:new Et},uGridOriginB:{value:new Et},uTexSizeB:{value:new Et(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const t=new nt(new Xa(2,2),this.quadMat);t.frustumCulled=!1,this.quadScene.add(t)}makeRT(t,s){return new ma(t,s,{minFilter:vs,magFilter:vs,format:_a,type:xa,colorSpace:ga,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(t,s){t===this.texW&&s===this.texH||(this.texW=t,this.texH=s,this.staticTriRT.setSize(t,s),this.triRT.setSize(t,s),this.lastCacheKey="")}configureForCamera(t,s,r,c,l,o){const d=t.matrixWorld.elements,m=new U(d[0],d[1],d[2]).normalize(),p=new U(d[4],d[5],d[6]).normalize(),h=r*.5,g=h*c;this.uCenter=s.dot(m)*ee/o,this.vCenter=s.dot(p)*se/o,this.uHalf=g*ee/o,this.vHalf=h*se/o,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const M=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const z=Math.ceil(this.vCenter+this.vHalf)+2,y=Math.max(4,M-this.c0),P=Math.max(4,z-this.r0),_=Math.min(4096,y*3),F=Math.min(2048,P);this.ensureSize(_,F);const B=this.c0-1/6,$=B+_/3,C=this.r0-.5,b=C+F;return this.triCam.position.copy(t.position),this.triCam.quaternion.copy(t.quaternion),this.triCam.left=(B-this.uCenter)*o/ee,this.triCam.right=($-this.uCenter)*o/ee,this.triCam.bottom=(C-this.vCenter)*o/se,this.triCam.top=(b-this.vCenter)*o/se,this.triCam.near=t.near,this.triCam.far=t.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${l}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${o}`}render(t,s,r,c,l,o,d,m,p){let h=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,d){if(o!==this.lastCacheKey){const z=performance.now();t.setRenderTarget(this.staticTriRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),this.lastStaticBakeMs=performance.now()-z,this.lastCacheKey=o,t.setRenderTarget(this.triRT),t.clear(!0,!0,!1)}else h=!0;const g=t.properties.get(this.staticTriRT),M=t.properties.get(this.triRT);g.__webglFramebuffer&&M.__webglFramebuffer&&(t.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,g.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,M.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),t.setRenderTarget(this.triRT),t.render(c,this.triCam)}else t.setRenderTarget(this.triRT),t.setClearColor(l,1),t.clear(!0,!0,!1),t.render(r,this.triCam),t.render(c,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,m,p),t.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:h,staticBakeMs:this.lastStaticBakeMs}}renderBlended(t,s,r,c,l,o,d,m,p,h,g,M,z,y,P){z(h),this.configureForCamera(s,r,c,l,o,h),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,t.setRenderTarget(this.triRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam);const _=this.texW,F=this.texH;z(g);const B=s.matrixWorld.elements,$=new U(B[0],B[1],B[2]).normalize(),C=new U(B[4],B[5],B[6]).normalize(),b=c*.5,i=b*l,G=r.dot($)*ee/g,R=r.dot(C)*se/g,S=i*ee/g,O=b*se/g,T=Math.floor(G-S)-2,j=Math.ceil(G+S)+2,ct=Math.floor(R-O)-2,Q=Math.ceil(R+O)+2,L=Math.min(4096,Math.max(4,j-T)*3),V=Math.min(2048,Math.max(4,Q-ct));(L!==this.blendTexW||V!==this.blendTexH)&&(this.blendTexW=L,this.blendTexH=V,this.blendTriRT.setSize(L,V));const q=T-1/6,Y=q+L/3,wt=ct-.5,yt=wt+V;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(q-G)*g/ee,this.triCam.right=(Y-G)*g/ee,this.triCam.bottom=(wt-R)*g/se,this.triCam.top=(yt-R)*g/se,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,L,V),this.blendTriRT.scissorTest=!1,t.setRenderTarget(this.blendTriRT),t.setClearColor(p,1),t.clear(!0,!0,!1),t.render(d,this.triCam),t.render(m,this.triCam),this.quadMat.uniforms.uLodMix.value=M,this.quadMat.uniforms.uLatticeCenterB.value.set(G,R),this.quadMat.uniforms.uLatticeHalfB.value.set(S,O),this.quadMat.uniforms.uGridOriginB.value.set(T,ct),this.quadMat.uniforms.uTexSizeB.value.set(L,V),t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,y,P),t.render(this.quadScene,this.quadCam),{texW:_,texH:F,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function ya(){const E=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],t=new Float32Array(72),s=new Float32Array(24),r=new Uint16Array(36);let c=0,l=0;for(const o of E){const d=c;for(const m of o.v)t[c*3]=m[0],t[c*3+1]=m[1],t[c*3+2]=m[2],s[c]=o.fid,c++;r[l++]=d,r[l++]=d+1,r[l++]=d+2,r[l++]=d,r[l++]=d+2,r[l++]=d+3}return{position:t,faceId:s,index:r}}function Ee(E,t=.68){const s=[],r=[],c=new Set;for(const d of E){const m=Math.max(1,Math.ceil(d.sx/t)),p=Math.max(1,Math.ceil(d.sy/t)),h=Math.max(1,Math.ceil(d.sz/t));for(let g=0;g<m;g++)for(let M=0;M<p;M++)for(let z=0;z<h;z++){if(!(g===0||g===m-1||M===0||M===p-1||z===0||z===h-1))continue;const P=d.x+(g+.5)/m*d.sx,_=d.y+(M+.5)/p*d.sy,F=d.z+(z+.5)/h*d.sz,B=`${Math.round(P*2)},${Math.round(_*2)},${Math.round(F*2)}`;c.has(B)||(c.add(B),s.push(P,_,F),r.push(d.r,d.g,d.b))}}const l=ya(),o=new zi;return o.setAttribute("position",new xt(l.position,3)),o.setAttribute("aFaceId",new xt(l.faceId,1)),o.setIndex(new xt(l.index,1)),o.setAttribute("aVoxelLocal",new ye(new Float32Array(s),3)),o.setAttribute("aVoxelColor",new ye(new Float32Array(r),3)),o.instanceCount=s.length/3,o}function lr(E,t,s){const r=new ie,c=new ie,l=Q=>{const L={value:new U},V={value:new oa},q={value:1},Y={value:1},wt=new ae({glslVersion:re,vertexShader:Ya,fragmentShader:ba,uniforms:{...s,uPropPos:L,uPropRot:V,uPropScale:q,uVoxSize:Y,uEmissive:{value:Q}},side:yi}),yt=new ae({glslVersion:re,vertexShader:Za,fragmentShader:pa,uniforms:{uPropPos:L,uPropRot:V,uPropScale:q,uVoxSize:Y},side:ws});return{mainMat:wt,shadowMat:yt,posU:L,rotU:V,scaleU:q,voxSizeU:Y}},o=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),d=l(1),m=new nt(o,d.mainMat),p=new nt(o,d.shadowMat);m.frustumCulled=!1,p.frustumCulled=!1;const h=new U(E.x+26,E.y+42,E.z-22);r.add(m),c.add(p);const g=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),M=l(1),z=new nt(g,M.mainMat),y=new nt(g,M.shadowMat);z.frustumCulled=!1,y.frustumCulled=!1;const P=new U(t.x-10,t.y+18,t.z+10);r.add(z),c.add(y);const _=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),F=l(0),B=new nt(_,F.mainMat);B.frustumCulled=!1,B.visible=!1,r.add(B);const $=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),C=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),b=[];for(let Q=0;Q<24;Q++){const L=Q%3===0,V=l(L?0:1),q=new nt(L?C:$,V.mainMat);q.frustumCulled=!1,q.visible=!1,r.add(q),b.push({mesh:q,mats:V,pos:new U,vel:new U,rot:new ra,rotVel:new U})}let i=99;const G=new ra,R=new $a,S=new oa;function O(Q,L,V,q){G.set(L,V,q),R.makeRotationFromEuler(G),S.setFromMatrix4(R),Q.value.copy(S)}function T(Q){i=0,F.posU.value.copy(Q),B.visible=!0;for(let L=0;L<b.length;L++){const V=b[L],q=L/b.length*Math.PI*2+L%5*.2,Y=16+L%7*5;V.pos.copy(Q),V.mats.posU.value.copy(Q),V.mesh.visible=!0,V.vel.set(Math.cos(q)*Y,22+L%6*7,Math.sin(q)*Y),V.rot.set(0,0,0),V.rotVel.set(3+L%4,2+L%5,4-L%3)}}function j(Q,L,V){if(d.posU.value.set(h.x+Math.cos(Q*.35)*14,h.y+Math.sin(Q*1.8)*3,h.z+Math.sin(Q*.35)*14),O(d.rotU,Math.sin(Q*1.4)*.08,Q*.55,Math.cos(Q*1.1)*.06),d.voxSizeU.value=V,M.posU.value.set(P.x,P.y+Math.sin(Q*2.2)*3.5,P.z),O(M.rotU,Q*.9,Q*1.35,Q*.65),M.voxSizeU.value=V,i<2.2){i+=L;const q=i<.45?.5+i*3.8:Math.max(.1,2.2-(i-.45)*2.6);B.visible=i<1.25,F.scaleU.value=q,F.voxSizeU.value=V,O(F.rotU,i*3.2,i*4.7,i*2.1);for(const Y of b)Y.vel.y-=55*L,Y.pos.addScaledVector(Y.vel,L),Y.mats.posU.value.copy(Y.pos),Y.rot.x+=Y.rotVel.x*L,Y.rot.y+=Y.rotVel.y*L,Y.rot.z+=Y.rotVel.z*L,O(Y.mats.rotU,Y.rot.x,Y.rot.y,Y.rot.z),Y.mats.scaleU.value=Math.max(.4,1-i/2.6),Y.mats.voxSizeU.value=V;if(i>=2.2){B.visible=!1;for(const Y of b)Y.mesh.visible=!1}}}function ct(Q){r.visible=Q,c.visible=Q}return{group:r,shadowGroup:c,update:j,triggerExplosion:T,setVisible:ct}}const gi=[{code:2,label:"Lightning (Chains Water)"},{code:1,label:"Fire (Obsidian Bridge)"},{code:3,label:"Ice (Freeze Water)"},{code:4,label:"Water (Cool/Wet)"},{code:0,label:"Earth (Magma Crater)"}];class Mi{constructor(t,s){u(this,"e");u(this,"handle");u(this,"masksPtr");u(this,"terrainPtr");u(this,"unitsPtr");u(this,"hudPtr");this.e=t,typeof t.__wasm_call_ctors=="function"&&t.__wasm_call_ctors(),this.handle=t.sim_create(s),this.masksPtr=t.blood_alloc(256,16)>>>0,this.terrainPtr=t.blood_alloc(1024,16)>>>0,this.unitsPtr=t.blood_alloc(384,16)>>>0,this.hudPtr=t.blood_alloc(40,16)>>>0}static async tryLoad(t,s=0){try{const r=await fetch(t);if(!r.ok)return null;const c=await r.arrayBuffer(),{instance:l}=await WebAssembly.instantiate(c,{}),o=l.exports;return!o.sim_create||!o.blood_alloc?null:new Mi(o,s)}catch(r){return console.warn("[blood-wasm] Failed to load srpg_sim.wasm:",r),null}}reset(t){this.e.sim_reset(this.handle,t)}tick(t){this.e.sim_tick(this.handle,t)}commandMove(t,s){return this.e.sim_command_move(this.handle,t|0,s|0)!==0}castBlast(t,s,r,c){const l=this.e.sim_cast_blast(this.handle,t,s,r,c|0);return{hits:l&255,mutated:l>>>8&255,totalDmg:l>>>16&65535}}previewBlast(t,s,r,c){return this.e.sim_preview_blast(this.handle,t,s,r,c|0)}nextTurn(){return this.e.sim_next_turn(this.handle)>>>0}readPackedGpuBuffer(t){this.e.sim_read_masks(this.handle,this.masksPtr,64),this.e.sim_read_terrain(this.handle,this.terrainPtr,1024);const s=this.e.memory.buffer,r=new Uint32Array(s,this.masksPtr,64);t.set(r,0);const c=new Uint8Array(s,this.terrainPtr,1024);for(let l=0;l<256;l++)t[64+l]=(c[l*4+0]|c[l*4+1]<<8|c[l*4+2]<<16|c[l*4+3]<<24)>>>0}readUnits(){const t=this.e.sim_read_units(this.handle,this.unitsPtr,96),s=new Float32Array(this.e.memory.buffer,this.unitsPtr,t*8),r=[];for(let c=0;c<t;c++){const l=c*8;r.push({posX:s[l+0],posZ:s[l+1],rot4:Math.round(s[l+2]),team:Math.round(s[l+3]),clipId:Math.round(s[l+4]),chp:Math.round(s[l+5]),mhp:Math.round(s[l+6]),alive:s[l+7]>.5})}return r}readHud(){this.e.sim_read_hud(this.handle,this.hudPtr,10);const t=new Int32Array(this.e.memory.buffer,this.hudPtr,10);return{round:t[0],playerGauge:t[1],playerMax:t[2],enemyGauge:t[3],enemyMax:t[4],selectedIdx:t[5],aliveHeroes:t[6],aliveEnemies:t[7],lastChainTiles:t[8],lastBridgesForged:t[9]}}}const ua=[{id:"512",label:"512×256×512 (67M cells / 101 Tri-2D Knights)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / 133 Tri-2D Knights)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / 165 Tri-2D Knights)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / 205 Tri-2D Knights)",wx:1024,wy:256,wz:1024,vramMiB:256}],bi=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Le=["Day","Dusk","Night","Dawn"],De=["OFF","Rain","Snow","Embers"],We=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function cr(E){try{const t=await fetch(E);if(!t.ok)return null;let s;if(E.endsWith(".gz")&&typeof DecompressionStream<"u"&&t.body){const i=new DecompressionStream("gzip");s=await new Response(t.body.pipeThrough(i)).arrayBuffer()}else s=await t.arrayBuffer();const r=new DataView(s),c=new Uint8Array(s);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const l=r.getUint32(8,!0),o=r.getUint32(12,!0),d=r.getUint32(16,!0),m=r.getUint32(20,!0),p=r.getUint32(24,!0),h=r.getUint32(28,!0);let g=32;const M=l*16,z=c.slice(g,g+M);g+=M;const y=[];for(let i=0;i<o;i++)y.push({voxelOffset:r.getUint32(g,!0),voxelCount:r.getUint32(g+4,!0),width:r.getUint32(g+8,!0),height:r.getUint32(g+12,!0),depth:r.getUint32(g+16,!0),originX:r.getUint32(g+20,!0),originY:r.getUint32(g+24,!0),originZ:r.getUint32(g+28,!0)}),g+=32;const P=d*4,_=c.slice(g,g+P);g+=P;const F=m*8,B=c.slice(g,g+F);g+=F;const $=[];for(let i=0;i<p;i++)$.push({frameCount:r.getUint32(g,!0),fps:r.getUint32(g+4,!0)}),g+=8;const C=p*h*12*16,b=c.slice(g,g+C);return{paletteBytes:z,assets:y,staticVoxelBytes:_,rigVoxelBytes:B,rigVoxelCount:m,clips:$,clipFrameBytes:b}}catch(t){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",t),null}}const ur=`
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
`,dr=`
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
`,fr=`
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
    if (gnd < 18) { return; }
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
`,hr=`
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
`,pr=`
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
`,mr=`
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
`,xr=`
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
`,_r=`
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
`;function da(E,t,s,r){return(E&3|(t&255)<<8|(s&255)<<16|(r&255)<<24)>>>0}function gr(E,t,s){return(E&255|(t&255)<<8|(s&255)<<16)>>>0}class Bi{constructor(t,s,r,c,l,o,d,m,p,h,g,M,z,y,P,_){u(this,"canvas");u(this,"adapterName");u(this,"maxStorageMiB");u(this,"availableTiers");u(this,"hasRealAssets");u(this,"hasBloodWasm");u(this,"device");u(this,"bloodSim");u(this,"context");u(this,"canvasFormat");u(this,"fxPipe");u(this,"stampPipe");u(this,"particlesPipe");u(this,"renderPipe");u(this,"bloomHPipe");u(this,"bloomVPipe");u(this,"postPipe");u(this,"blitPipe");u(this,"sampler");u(this,"pack");u(this,"uniformBuf");u(this,"stampUniformBuf");u(this,"particleHarvestUniformBuf");u(this,"particleStepUniformBuf");u(this,"bloomDimsBuf");u(this,"postUniformBuf");u(this,"statsBuf");u(this,"statsReadBuf");u(this,"paletteBuf");u(this,"staticVoxBuf");u(this,"rigVoxBuf");u(this,"clipFramesBuf");u(this,"instancesBuf");u(this,"lightsBuf");u(this,"cratersBuf");u(this,"particlesBuf");u(this,"tacticalMasksBuf");u(this,"statsZero",new Uint32Array(4));u(this,"statsPending",!1);u(this,"voxelBuf");u(this,"brickBuf");u(this,"heightBuf");u(this,"hdrTex");u(this,"bloomATex");u(this,"bloomBTex");u(this,"outTex");u(this,"fxBindGroup");u(this,"stampBindGroup");u(this,"particlesHarvestBindGroup");u(this,"particlesStepBindGroup");u(this,"renderBindGroup");u(this,"bloomHBindGroup");u(this,"bloomVBindGroup");u(this,"postBindGroup");u(this,"blitBindGroup");u(this,"texW",0);u(this,"texH",0);u(this,"halfW",0);u(this,"halfH",0);u(this,"tierIdx",0);u(this,"fxPresetIdx",0);u(this,"todIdx",0);u(this,"weatherIdx",0);u(this,"mapIdx",0);u(this,"tacticalOn",!1);u(this,"uniformF32",new Float32Array(32));u(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));u(this,"stampUniformU32",new Uint32Array(8));u(this,"particleHarvestF32",new Float32Array(20));u(this,"particleHarvestU32",new Uint32Array(this.particleHarvestF32.buffer));u(this,"particleStepF32",new Float32Array(20));u(this,"particleStepU32",new Uint32Array(this.particleStepF32.buffer));u(this,"bloomDimsF32",new Float32Array(4));u(this,"postUniformF32",new Float32Array(4));u(this,"instancesBufCpu",new Int32Array(384*8));u(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));u(this,"lightsBufCpu",new Float32Array(128));u(this,"cratersBufCpu",new Float32Array(128));u(this,"tacticalMasksCpu",new Uint32Array(320));u(this,"elemIdx",0);u(this,"hoverPreviewDmg",0);u(this,"craters",[]);u(this,"craterRing",0);u(this,"cursorX",256);u(this,"cursorZ",256);u(this,"cursorActive",!1);u(this,"pendingBurstX",256);u(this,"pendingBurstZ",256);u(this,"pendingBurstRad",24);u(this,"pendingBurstPhase",-1);u(this,"burstRingIdx",0);u(this,"tacUnits",[]);u(this,"selectedUnitIdx",2);u(this,"movePath",[]);u(this,"pathStep",0);u(this,"lastStampedVox",0);u(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=t,this.device=s,this.context=r,this.canvasFormat=c,this.adapterName=l,this.maxStorageMiB=o,this.pack=P,this.bloodSim=_,this.hasRealAssets=P!==null,this.hasBloodWasm=_!==null,this.availableTiers=ua.filter(B=>B.vramMiB<=o),this.availableTiers.length===0&&(this.availableTiers=[ua[0]]),this.fxPipe=d,this.stampPipe=m,this.particlesPipe=p,this.renderPipe=h,this.bloomHPipe=g,this.bloomVPipe=M,this.postPipe=z,this.blitPipe=y,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleHarvestUniformBuf=s.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleStepUniformBuf=s.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const F=(B,$)=>{const C=B&&B.byteLength>0?B.byteLength:$,b=s.createBuffer({size:C,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return B&&B.byteLength>0&&s.queue.writeBuffer(b,0,B.buffer,B.byteOffset,B.byteLength),b};this.paletteBuf=F(P?P.paletteBytes:null,4096),this.staticVoxBuf=F(P?P.staticVoxelBytes:null,64),this.rigVoxBuf=F(P?P.rigVoxelBytes:null,64),this.clipFramesBuf=F(P?P.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=s.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=s.createBuffer({size:320*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(t){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[s,r,c]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),cr("./srpg_pack.bin.gz"),Mi.tryLoad("./srpg_sim.wasm",0)]);if(!s)return null;const l=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),o=Math.min(s.limits.maxBufferSize,256*1024*1024),d=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:l,maxBufferSize:o}}),m=t.getContext("webgpu");if(!m)return null;const p=navigator.gpu.getPreferredCanvasFormat();m.configure({device:d,format:p,alphaMode:"opaque"});const h=s.info,g=(h==null?void 0:h.description)||(h==null?void 0:h.device)||(h==null?void 0:h.vendor)||"WebGPU Hardware",M=Math.floor(d.limits.maxStorageBufferBindingSize/(1024*1024)),z=G=>d.createComputePipeline({layout:"auto",compute:{module:d.createShaderModule({code:G}),entryPoint:"main"}}),y=z(ur),P=z(dr),_=z(fr),F=z(hr),B=z(pr),$=z(mr),C=z(xr),b=d.createShaderModule({code:_r}),i=d.createRenderPipeline({layout:"auto",vertex:{module:b,entryPoint:"vs"},fragment:{module:b,entryPoint:"fs",targets:[{format:p}]},primitive:{topology:"triangle-list"}});return new Bi(t,d,m,p,g,M,y,P,_,F,B,$,C,i,r,c)}catch(s){return console.warn("[webgpu] Init failed, falling back to WebGL2:",s),null}}initTacticalUnits(){const t=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],s=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,c]of t)this.tacUnits.push({team:0,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,c]of s)this.tacUnits.push({team:1,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(t,s){if(t<1||s<1||t>=31||s>=31)return 99;const r=this.tier.wx/512,c=(t*16+8)*r,l=(s*16+8)*r;for(const o of this.craters){const d=c-o.cx,m=l-o.cz,p=d*d+m*m;if(p<(o.radius*.58)**2)return 99;if(p<(o.radius*1.08)**2)return 2}if(this.mapIdx===0){const o=t*16+8-256,d=s*16+8-256,m=o*o+d*d,p=Math.abs(o)<18||Math.abs(d)<18;if(m>14884&&m<21904&&!p||Math.abs(o)<24&&Math.abs(d)<24)return 99}return 1}syncFromBloodWasm(){this.bloodSim&&(this.bloodSim.readPackedGpuBuffer(this.tacticalMasksCpu),this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu))}recomputeTacticalMasks(){if(this.bloodSim){this.syncFromBloodWasm();return}this.tacticalMasksCpu.fill(0);const t=this.tacUnits[this.selectedUnitIdx];if(!t||t.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const s=new Int32Array(1024).fill(999);s[t.tileZ*32+t.tileX]=0,this.tacticalMasksCpu[t.tileZ]|=1<<t.tileX>>>0;const r=[[1,0],[-1,0],[0,1],[0,-1]];for(let c=0;c<12;c++){let l=!1;for(let o=1;o<31;o++)for(let d=1;d<31;d++){const m=s[o*32+d];if(!(m>=t.moveRange))for(const[p,h]of r){const g=d+p,M=o+h,z=this.tileMoveCost(g,M);if(z>=99)continue;const y=m+z;y<=t.moveRange&&y<s[M*32+g]&&(s[M*32+g]=y,this.tacticalMasksCpu[M]|=1<<g>>>0,l=!0)}}if(!l)break}for(let c=this.pathStep;c<this.movePath.length;c++){const l=this.movePath[c];this.tacticalMasksCpu[32+l.z]|=1<<l.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(t,s){const r=this.tier.wx/512,c=Math.max(1,Math.min(30,Math.floor(t/r/16))),l=Math.max(1,Math.min(30,Math.floor(s/r/16)));if(this.bloodSim){const y=this.bloodSim.commandMove(c,l);return this.syncFromBloodWasm(),y}for(let y=0;y<this.tacUnits.length;y++){const P=this.tacUnits[y];if(P.team===0&&P.hp>0&&Math.abs(P.tileX-c)<=1&&Math.abs(P.tileZ-l)<=1)return this.selectedUnitIdx=y,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const o=this.tacUnits[this.selectedUnitIdx];if(!o||this.tileMoveCost(c,l)>=99)return!1;const d=new Int32Array(1024).fill(999),m=new Int32Array(1024).fill(-1),p=o.tileZ*32+o.tileX,h=l*32+c;d[p]=0;const g=[[1,0],[-1,0],[0,1],[0,-1]];for(let y=0;y<20;y++){let P=!1;for(let _=1;_<31;_++)for(let F=1;F<31;F++){const B=_*32+F,$=d[B];if(!($>=o.moveRange))for(const[C,b]of g){const i=F+C,G=_+b,R=this.tileMoveCost(i,G);if(R>=99)continue;const S=$+R,O=G*32+i;S<=o.moveRange&&S<d[O]&&(d[O]=S,m[O]=B,P=!0)}}if(!P)break}if(d[h]>o.moveRange)return!1;const M=[];let z=h;for(let y=0;z!==p&&z>=0&&y<64;y++)M.push({x:z%32,z:Math.floor(z/32)}),z=m[z];return this.movePath=M.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(t){if(this.bloodSim){this.bloodSim.tick(t),this.syncFromBloodWasm();return}for(const r of this.tacUnits)r.actionTimer>0&&(r.actionTimer-=t,r.actionTimer<=0&&(r.actionTimer=0,r.clipId=0));const s=this.tacUnits[this.selectedUnitIdx];if(s&&this.pathStep<this.movePath.length){const r=this.movePath[this.pathStep],c=r.x*16+8,l=r.z*16+8,o=c-s.posX,d=l-s.posZ,m=Math.hypot(o,d),p=76*t;s.clipId=1,Math.abs(o)>Math.abs(d)?s.rot4=o>0?1:3:s.rot4=d>0?0:2,m<=p?(s.posX=c,s.posZ=l,s.tileX=r.x,s.tileZ=r.z,this.pathStep++,this.pathStep>=this.movePath.length&&(s.clipId=0,this.recomputeTacticalMasks())):(s.posX+=o/m*p,s.posZ+=d/m*p)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return bi[this.fxPresetIdx]}get todLabel(){return Le[this.todIdx]}get weatherLabel(){return De[this.weatherIdx]}get mapLabel(){return We[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}get elementPreset(){return gi[this.elemIdx]}get previewDamage(){return this.hoverPreviewDmg}cycleElement(){return this.elemIdx=(this.elemIdx+1)%gi.length,this.elementPreset}setElementCode(t){const s=gi.findIndex(r=>r.code===t);s>=0&&(this.elemIdx=s)}nextTurn(){if(!this.bloodSim)return 1;const t=this.bloodSim.nextTurn();return this.syncFromBloodWasm(),t}getBloodHud(){return this.bloodSim?this.bloodSim.readHud():null}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%bi.length,this.fxPreset}setFxPreset(t){const s=bi.findIndex(r=>r.id===t);s>=0&&(this.fxPresetIdx=s)}cycleTod(){return this.todIdx=(this.todIdx+1)%Le.length,this.todLabel}setTod(t){this.todIdx=(t%Le.length+Le.length)%Le.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%De.length,this.weatherLabel}setWeather(t){this.weatherIdx=(t%De.length+De.length)%De.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%We.length,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks(),this.mapLabel}setMap(t){this.mapIdx=(t%We.length+We.length)%We.length,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(t){this.tacticalOn=t,t&&this.recomputeTacticalMasks()}setTierById(t){const s=this.availableTiers.findIndex(r=>r.id===t);return s<0?!1:(this.setTier(s),!0)}setTier(t){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,t));const s=this.tier,r=s.wx>>>3,c=s.wy>>>3,l=s.wz>>>3,o=r*c*l,d=o*512,m=o*4,p=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:d,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:m,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:p,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:o,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((d+m+p+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(t,s,r,c=34){const l=Math.cos(t.pitch),o=Math.sin(t.pitch),d=Math.cos(t.yaw),m=Math.sin(t.yaw),p=l*d,h=-o,g=l*m,M=-m,z=d,y=-z*h,P=z*p-M*g,_=M*h,F=this.texW/Math.max(1,this.texH),B=t.orthoH*.5,$=this.tier.wx*1.05,C=t.camX-p*$+M*(s*B*F)+y*(r*B),b=t.camY-h*$+P*(r*B),i=t.camZ-g*$+z*(s*B*F)+_*(r*B),G=h<-.01?(c-b)/h:$;return[Math.max(8,Math.min(this.tier.wx-8,C+p*G)),Math.max(8,Math.min(this.tier.wz-8,i+g*G))]}setCursor(t,s,r){if(this.cursorX=t,this.cursorZ=s,this.cursorActive=r,r&&this.bloodSim){const c=this.tier.wx/512;this.hoverPreviewDmg=this.bloodSim.previewBlast(t/c,s/c,24,this.elementPreset.code)}else this.hoverPreviewDmg=0}addCrater(t,s,r,c,l){const o={cx:t,cz:s,radius:r,bornTimeS:c};this.craters.length<32?this.craters.push(o):this.craters[this.craterRing%32]=o,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=t,this.pendingBurstZ=s,this.pendingBurstRad=r,this.pendingBurstPhase=0;const d=this.tier.wx/512;if(this.bloodSim){const m=l!==void 0?l:this.elementPreset.code;this.bloodSim.castBlast(t/d,s/d,r/d,m),this.syncFromBloodWasm();return}for(const m of this.tacUnits)m.team===1&&m.hp>0&&Math.hypot(m.posX*d-t,m.posZ*d-s)<=r*1.4&&(m.hp=Math.max(0,m.hp-45),m.clipId=3,m.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterRing=0,this.burstRingIdx=0,this.pendingBurstPhase=2,this.lastStats.craterCount=0,this.bloodSim&&this.bloodSim.reset(this.mapIdx),this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(t,s){const r=Math.min(window.devicePixelRatio||1,1.5),c=Math.max(64,Math.floor(t*r)),l=Math.max(64,Math.floor(s*r));if(c===this.texW&&l===this.texH)return;this.texW=c,this.texH=l,this.halfW=Math.max(32,c>>>1),this.halfH=Math.max(32,l>>>1),this.canvas.width=c,this.canvas.height=l,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const o=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[c,l,1],format:"rgba16float",usage:o}),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.outTex=this.device.createTexture({size:[c,l,1],format:"rgba8unorm",usage:o}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const t=this.hdrTex.createView(),s=this.bloomATex.createView(),r=this.bloomBTex.createView(),c=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:{buffer:this.uniformBuf}}]}),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesHarvestBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleHarvestUniformBuf}}]}),this.particlesStepBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.particlesBuf}},{binding:2,resource:{buffer:this.voxelBuf}},{binding:3,resource:{buffer:this.brickBuf}},{binding:4,resource:{buffer:this.particleStepUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:t},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:r},{binding:2,resource:c},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:c},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const t=this.cratersBufCpu,s=Math.min(32,this.craters.length);for(let r=0;r<s;r++){const c=this.craters[r];t[r*4+0]=c.cx,t[r*4+1]=c.cz,t[r*4+2]=c.radius,t[r*4+3]=c.bornTimeS}s>0&&this.device.queue.writeBuffer(this.cratersBuf,0,t.buffer,0,s*16)}buildAndUploadInstances(t){const s=this.pack;if(!s)return{count:0,maxVox:0};const r=this.tier,c=r.wx>>>1,l=r.wz>>>1,o=r.wx/512,d=r.wy>=256?1:2,m=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84,p=this.instancesBufCpu,h=this.instancesBufU32;let g=0,M=128,z=0;const y=(C,b,i,G,R,S,O,T)=>{if(g>=384)return;const j=g*8;p[j+0]=C|0,p[j+1]=b|0,p[j+2]=i|0,h[j+3]=G>>>0,h[j+4]=R>>>0,h[j+5]=S>>>0,h[j+6]=O>>>0,h[j+7]=T>>>0,O>M&&(M=O),z+=O,g++},P=(C,b,i,G,R,S,O,T)=>{const j=15+C%3*16+b%16;if(j>=s.assets.length)return;const ct=s.assets[j];y(Math.round(G),R,Math.round(S),da(O,T,0,0),1,ct.voxelOffset,ct.voxelCount,gr(i,0,0))},_=(C,b,i,G,R)=>{if(C>=s.assets.length)return;const S=s.assets[C],O=R>1?128|R:1;y(Math.round(b*o),0,Math.round(i*o),da(G,O,S.originX,S.originZ),2,S.voxelOffset,S.voxelCount,0)},F=Math.floor(t*10);if(P(1,F,2,c,0,l,2,d),P(0,F+4,0,c-38*o,0,l-32*o,2,d),P(0,F+8,0,c+38*o,0,l-32*o,2,d),P(2,F+2,1,c-32*o,0,l+38*o,1,d),P(2,F+10,1,c+32*o,0,l+38*o,3,d),s.assets.length>=14&&(_(6,256,360,0,3),_(6,256,152,2,3),_(7,152,256,1,3),_(7,360,256,3,3),_(5,188,362,0,2),_(5,324,362,0,2),_(5,188,150,2,2),_(5,324,150,2,2),_(11,206,306,0,3),_(11,306,306,0,3),_(11,206,206,0,3),_(11,306,206,0,3),_(12,178,322,0,2),_(12,334,322,0,2),_(12,178,190,0,2),_(12,334,190,0,2),_(9,112,384,0,2),_(9,400,384,1,2),_(9,112,128,2,2),_(9,400,128,3,2),_(13,148,330,0,2),_(13,364,330,0,2)),this.bloodSim){const C=this.bloodSim.readUnits();for(let b=0;b<C.length;b++){const i=C[b];if(!i.alive)continue;const G=i.clipId>=2?12:7.5,R=Math.floor(t*G+b*1.7)%16;P(b%3,R,i.team,i.posX*o,0,i.posZ*o,i.rot4,2)}}else for(let C=0;C<this.tacUnits.length;C++){const b=this.tacUnits[C];if(b.hp<=0)continue;const i=b.clipId>=2?12:7.5,G=Math.floor(t*i+C*1.7)%16,R=C===this.selectedUnitIdx?2:b.team;P(C%3,G,R,b.posX*o,0,b.posZ*o,b.rot4,2)}const B=Math.min(40,Math.floor(m/3)),$=m-B;for(let C=0;C<m;C++){const b=C<B,R=(b?C:C-B)/(b?B:$)*Math.PI*2,S=b?(76+C%2*14)*o:(190+C%3*18)*o,O=c+Math.cos(R)*S,T=l+Math.sin(R)*S,j=C%7===0?2:C%2===0?0:1,Q=Math.floor(t*(b?11:8)+C*1.3)%16;P(C%3,Q,j,O,0,T,C%4,2)}return this.lastStampedVox=z,this.lastStats.stampedVoxels=z,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,g*32),this.stampUniformU32[0]=g,this.stampUniformU32[1]=M,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:g,maxVox:M}}buildAndUploadLights(t){const s=this.tier,r=s.wx*.5,c=s.wz*.5,l=s.wx/512,o=this.lightsBufCpu;let d=0;const m=(h,g,M,z,y,P,_,F)=>{const B=d*8;o[B+0]=h,o[B+1]=g,o[B+2]=M,o[B+3]=z,o[B+4]=y,o[B+5]=P,o[B+6]=_,o[B+7]=F,d++};m(r,130,c,145*l,1,.78,.25,1.55),m(r-36*l,95,c-36*l,95*l,.15,.92,1,1.35),m(r+36*l,95,c-36*l,95*l,.15,.92,1,1.35);const p=1.35+Math.sin(t*9)*.18;m(178*l,58,322*l,95*l,1,.44,.1,p),m(334*l,58,322*l,95*l,1,.44,.1,p),m(178*l,58,190*l,95*l,1,.44,.1,p),m(334*l,58,190*l,95*l,1,.44,.1,p);for(let h=0;h<9;h++){const g=t*(.65+h%3*.22)+h*.69813,M=(78+h%3*48)*l,z=r+Math.cos(g)*M,y=c+Math.sin(g)*M,P=64+Math.sin(t*2.5+h)*20,_=h%3===0?[.18,.92,1]:h%3===1?[.95,.25,1]:[1,.68,.15];m(z,P,y,85*l,_[0],_[1],_[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(t,s,r,c,l,o,d,m){const p=this.tier,h=this.uniformF32,g=this.uniformU32,M=m!==void 0?m:this.fxPreset.mode;h[0]=t.camX,h[1]=t.camY,h[2]=t.camZ,h[3]=t.orthoH,h[4]=t.yaw,h[5]=t.pitch,h[6]=this.texW,h[7]=this.texH,h[8]=s,h[9]=o,h[10]=d,h[11]=M,h[12]=c,h[13]=.65,h[14]=l,h[15]=16,h[16]=this.cursorX,h[17]=this.cursorZ,h[18]=this.craters.length,h[19]=this.cursorActive?1:0,h[20]=this.todIdx,h[21]=this.weatherIdx,h[22]=this.mapIdx,h[23]=this.tacticalOn?3:0,g[24]=p.wx,g[25]=p.wy,g[26]=p.wz,g[27]=p.wx>>>3,g[28]=p.wx>>>3,g[29]=p.wy>>>3,g[30]=p.wz>>>3,g[31]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,128);const z=(y,P,_,F)=>{y[0]=s,y[1]=r,y[2]=this.weatherIdx,y[3]=M,y[4]=this.pendingBurstX,y[5]=this.pendingBurstZ,y[6]=this.pendingBurstRad,y[7]=this.craters.length,y[8]=F,y[9]=this.burstRingIdx%20,y[10]=3072,y[11]=0,P[12]=p.wx,P[13]=p.wy,P[14]=p.wz,P[15]=p.wx>>>3,P[16]=p.wx>>>3,P[17]=p.wy>>>3,P[18]=p.wz>>>3,P[19]=0,this.device.queue.writeBuffer(_,0,y.buffer,0,80)};this.pendingBurstPhase>=0&&z(this.particleHarvestF32,this.particleHarvestU32,this.particleHarvestUniformBuf,this.pendingBurstPhase),z(this.particleStepF32,this.particleStepU32,this.particleStepUniformBuf,1),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.38,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(t,s,r,c,l,o,d,m,p){const h=this.tier;this.stepTacticalUnits(r);const g=this.pendingBurstPhase;this.writeUniforms(t,s,r,c,l,o,d),g===0&&this.burstRingIdx++,this.pendingBurstPhase=-1,this.buildAndUploadLights(s),this.buildAndUploadCraters();const{count:M,maxVox:z}=this.buildAndUploadInstances(s),y=this.device.createCommandEncoder(),P=p&&m&&!this.statsPending;if(m){if(g>=0){const _=y.beginComputePass();_.setPipeline(this.particlesPipe),_.setBindGroup(0,this.particlesHarvestBindGroup),_.dispatchWorkgroups(512,1,1),_.end()}P&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const _=y.beginComputePass();_.setPipeline(this.fxPipe),_.setBindGroup(0,this.fxBindGroup),_.dispatchWorkgroups(h.wx>>>3,1,h.wz>>>3),_.end()}if(M>0&&z>0){const _=y.beginComputePass();_.setPipeline(this.stampPipe),_.setBindGroup(0,this.stampBindGroup),_.dispatchWorkgroups(z+127>>>7,M,1),_.end()}{const _=y.beginComputePass();_.setPipeline(this.particlesPipe),_.setBindGroup(0,this.particlesStepBindGroup),_.dispatchWorkgroups(512,1,1),_.end()}P&&y.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const _=y.beginComputePass();_.setPipeline(this.renderPipe),_.setBindGroup(0,this.renderBindGroup),_.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),_.end()}{const _=y.beginComputePass();_.setPipeline(this.bloomHPipe),_.setBindGroup(0,this.bloomHBindGroup),_.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),_.end();const F=y.beginComputePass();F.setPipeline(this.bloomVPipe),F.setBindGroup(0,this.bloomVBindGroup),F.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),F.end();const B=y.beginComputePass();B.setPipeline(this.postPipe),B.setBindGroup(0,this.postBindGroup),B.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),B.end()}{const _=this.context.getCurrentTexture().createView(),F=y.beginRenderPass({colorAttachments:[{view:_,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});F.setPipeline(this.blitPipe),F.setBindGroup(0,this.blitBindGroup),F.draw(3),F.end()}this.device.queue.submit([y.finish()]),P&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const _=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=_[0],this.lastStats.fxVoxels=_[1],this.lastStats.activeBricks=_[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(t){const s=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Tri-2D Knights & Structures`];for(let l=0;l<this.availableTiers.length;l++){this.setTier(l);const o=this.tier,d={camX:o.wx*.5,camY:o.wy>=256?85:50,camZ:o.wz*.5,orthoH:o.wx*.48,yaw:.7854,pitch:.48};this.addCrater(o.wx*.36,o.wz*.62,24,.9),this.addCrater(o.wx*.66,o.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:m,maxVox:p}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(d,1.4,.016,o.wx*.5,o.wz*.5,o.wx*.25,1,1);{const C=this.device.createCommandEncoder(),b=C.beginComputePass();if(b.setPipeline(this.fxPipe),b.setBindGroup(0,this.fxBindGroup),b.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),b.end(),m>0){const G=C.beginComputePass();G.setPipeline(this.stampPipe),G.setBindGroup(0,this.stampBindGroup),G.dispatchWorkgroups(p+127>>>7,m,1),G.end()}const i=C.beginComputePass();if(i.setPipeline(this.particlesPipe),i.setBindGroup(0,this.particlesStepBindGroup),i.dispatchWorkgroups(512,1,1),i.end(),C.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([C.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const G=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=G[0],this.lastStats.fxVoxels=G[1],this.lastStats.activeBricks=G[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const h=async(C,b)=>{for(let G=0;G<3;G++){this.writeUniforms(d,1+G*.016,.016,o.wx*.5,o.wz*.5,60+G*12,1,1);const R=this.device.createCommandEncoder();if(C&1){const S=R.beginComputePass();S.setPipeline(this.fxPipe),S.setBindGroup(0,this.fxBindGroup),S.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),S.end()}if(C&2&&m>0){const S=R.beginComputePass();S.setPipeline(this.stampPipe),S.setBindGroup(0,this.stampBindGroup),S.dispatchWorkgroups(p+127>>>7,m,1),S.end()}if(C&4){const S=R.beginComputePass();S.setPipeline(this.particlesPipe),S.setBindGroup(0,this.particlesStepBindGroup),S.dispatchWorkgroups(512,1,1),S.end()}if(C&8){const S=R.beginComputePass();S.setPipeline(this.renderPipe),S.setBindGroup(0,this.renderBindGroup),S.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),S.end()}if(C&16){const S=R.beginComputePass();S.setPipeline(this.bloomHPipe),S.setBindGroup(0,this.bloomHBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const O=R.beginComputePass();O.setPipeline(this.bloomVPipe),O.setBindGroup(0,this.bloomVBindGroup),O.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),O.end();const T=R.beginComputePass();T.setPipeline(this.postPipe),T.setBindGroup(0,this.postBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}this.device.queue.submit([R.finish()]),await this.device.queue.onSubmittedWorkDone()}const i=[];for(let G=0;G<b;G++){const R=G%30/30;this.writeUniforms({...d,yaw:.7854+R*.4},1+G*.016,.016,o.wx*.5,o.wz*.5,25+R*o.wx*.42,1,1);const S=performance.now(),O=this.device.createCommandEncoder();if(C&1){const T=O.beginComputePass();T.setPipeline(this.fxPipe),T.setBindGroup(0,this.fxBindGroup),T.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),T.end()}if(C&2&&m>0){const T=O.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(p+127>>>7,m,1),T.end()}if(C&4){const T=O.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesStepBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(C&8){const T=O.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}if(C&16){const T=O.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const j=O.beginComputePass();j.setPipeline(this.bloomVPipe),j.setBindGroup(0,this.bloomVBindGroup),j.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),j.end();const ct=O.beginComputePass();ct.setPipeline(this.postPipe),ct.setBindGroup(0,this.postBindGroup),ct.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),ct.end()}this.device.queue.submit([O.finish()]),await this.device.queue.onSubmittedWorkDone(),i.push(performance.now()-S)}return i.sort((G,R)=>G-R),i[Math.floor(i.length/2)]},g=await h(1,14),M=await h(2,14),z=await h(4,14),y=await h(8,14),P=await h(16,14),_=await h(31,18),F=(this.lastStats.solidVoxels/1e6).toFixed(1),B=(this.lastStats.stampedVoxels/1e6).toFixed(2),$=`${o.wx}×${o.wy}×${o.wz} (${F}M+${B}M, ${o.vramMiB}MiB): FX=${g.toFixed(2)} St=${M.toFixed(2)} Pt65k=${z.toFixed(2)} Rn=${y.toFixed(2)} Bl=${P.toFixed(2)} Full=${_.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,_))} fps)`;c.push($),console.log("[webgpu-bench]",$),t(c.join(`
`))}return this.setTier(s),this.fxPresetIdx=r,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const fa=new U(.3,.8,.55).normalize(),br=new U(.8,.45,-.25).normalize();function wr(E,t){let s=(E-t)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function vr(){const E=document.getElementById("loading"),t=document.getElementById("hud"),s=document.getElementById("drawer"),r=document.getElementById("camera-dock"),c=document.getElementById("stats"),l=document.getElementById("pill-fps"),o=document.getElementById("pill-scene"),d=document.getElementById("pill-mode"),m=document.getElementById("inspect-banner"),p=document.getElementById("inspect-frame"),h=document.getElementById("compass"),g=document.getElementById("compass-needle"),M=document.getElementById("compass-pitch"),z=[0,1,2,3].map(e=>document.getElementById(`c-${e}`)),y=["N","E","S","W"],P=document.getElementById("gpu-canvas"),_=new URLSearchParams(window.location.search),F=_.get("scene"),B=_.get("mode"),$=_.get("tier"),C=_.get("fx"),b=F!=="mega";E.textContent=b?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const i=b?null:await Bi.tryCreate(P);i&&($&&i.setTierById($),C&&i.setFxPreset(C));const G=performance.now(),R=await ir(b?"./courtyard_3d.bin":"./hero_3d.bin"),S=b?null:await rr("./hero_2d.bin"),O=performance.now()-G;E.textContent="Baking static shadows and 8-light atlas…";const T=new Ka({antialias:!1,powerPreference:"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),T.setSize(window.innerWidth,window.innerHeight),T.outputColorSpace=ja,T.autoClear=!1,document.body.appendChild(T.domElement);const j=T.getContext(),ct=j.getExtension("WEBGL_debug_renderer_info"),Q=String(ct?j.getParameter(ct.UNMASKED_RENDERER_WEBGL):j.getParameter(j.RENDERER)),L=R.meta,V=new U(...L.scene_min),q=new U(...L.scene_max),Y=new U().addVectors(V,q).multiplyScalar(.5),wt=Math.max(40,Math.floor((q.x-V.x)/40)*40),yt=Math.max(40,Math.floor((q.z-V.z)/40)*40),Oe=b?1:4,Ve=[];for(let e=0;e<Oe;e++)for(let a=0;a<Oe;a++)Ve.push([a,e,a*wt,e*yt]);const ys=Ve.map(([,,e,a])=>[e,a]);let Z=b?1:2;const zs=(e=Z)=>b?q.clone():new U(q.x+wt*(e-1),q.y,q.z+yt*(e-1)),Ms=(e=Z)=>new U().addVectors(V,zs(e)).multiplyScalar(.5),Lt=V.clone(),ki=zs(2);Ms(2);const Ci=b?L.lights.map(e=>({...e,pos:[...e.pos]})):L.lights.map((e,a)=>{if(a===0)return{...e,pos:[...e.pos]};const x=ys[a%4];return{...e,pos:[e.pos[0]+x[0],e.pos[1],e.pos[2]+x[1]],radius:e.radius*1.15}}),ut=new or(Lt,ki,fa),Pi=Array.from({length:8},()=>new na(0,0,0,1)),Ti=Array.from({length:8},()=>new na(0,0,0,0)),$e={uAmbient:{value:b?.22:.2},uFillDir:{value:br},uFillColor:{value:new U(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:fa},uKeyColor:{value:new U(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:b?.85:1.1},uKeyViewMat:{value:ut.keyViewMat},uKeyOrthoSize:{value:ut.keyOrthoSize},uKeyStaticTex:{value:ut.keyStaticRT.texture},uKeyDynTex:{value:ut.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Pi},uLightColor:{value:Ti},uPlBias:{value:1.15},uPlStaticAtlas:{value:ut.plStaticAtlasRT.texture},uPlDynAtlas:{value:ut.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Si(){return Z>1?Ci:L.lights}function Fi(e){const a=Si();for(let x=0;x<Math.min(8,a.length);x++){const v=a[x],w=.86+.1*Math.sin(e*9+x*1.7)+.06*Math.sin(e*23+x);Pi[x].set(v.pos[0],v.pos[1],v.pos[2],v.radius),Ti[x].set(v.color[0],v.color[1],v.color[2],v.intensity*w)}}Fi(0);const ue=new ce,Dt=new ce,Bs=new ce,qe=new ce,ks=new ce,Cs=e=>new ae({glslVersion:re,vertexShader:Qa,fragmentShader:ba,uniforms:{...$e,uStride:{value:e}},side:yi}),ze=Cs(1),Ps=Cs(2),Ts=Cs(4),Ne=new ie,Me=new ie,Be=new ie;Me.visible=!1,Be.visible=!1,ue.add(Ne),ue.add(Me),ue.add(Be);const Ri=[];for(let e=0;e<Ve.length;e++){const[a,x,v,w]=Ve[e],n=new ie,f=new ie,k=new ie;n.position.set(v,0,w),f.position.set(v,0,w),k.position.set(v,0,w),n.matrixAutoUpdate=!1,n.updateMatrix(),f.matrixAutoUpdate=!1,f.updateMatrix(),k.matrixAutoUpdate=!1,k.updateMatrix(),Ne.add(n),Me.add(f),Be.add(k),Ri.push({gx:a,gz:x,q1:n,q2:f,q4:k});for(const A of R.static1x){const I=new nt(A.geometry,ze);if(I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),n.add(I),a<2&&x<2){const W=new nt(A.geometry,ut.orthoMat1x);W.position.set(A.origin[0]+v,A.origin[1],A.origin[2]+w),W.matrixAutoUpdate=!1,W.updateMatrix(),Bs.add(W)}}for(const A of R.static2x){const I=new nt(A.geometry,Ps);I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),f.add(I)}for(const A of R.static4x){const I=new nt(A.geometry,Ts);I.position.set(A.origin[0],A.origin[1],A.origin[2]),I.matrixAutoUpdate=!1,I.updateMatrix(),k.add(I)}}ut.bakeStatic(T,Bs,Ci,1),Bs.clear();const de=new U(...L.lights[0].pos),Ui=L.lights[0].radius+40,Xe=[];for(const e of L.spots_100)Xe.push([e[0],e[1],e[2]]);if(!b)for(let e=0;e<900;e++){const a=L.spots_100[e%L.spots_100.length],x=e<100?1+e%3:e%ys.length,[v,w]=ys[x],n=e>=100?(e*37%19-9)*2:0,f=e>=100?(e*53%19-9)*2:0;Xe.push([a[0]+v+n,a[1],a[2]+w+f])}const Rt=[];for(let e=0;e<Xe.length;e++){const a=Xe[e],x=e%R.knights1x.length,v=new U(a[0],a[1],a[2]),w=v.distanceTo(de)<=Ui,n=new nt(R.knights1x[x][0],ze);n.position.copy(v),n.matrixAutoUpdate=!1,n.updateMatrix(),Dt.add(n);const f=new nt(R.knights1x[x][0],ut.orthoMat1x);f.position.copy(v),f.matrixAutoUpdate=!1,f.updateMatrix(),qe.add(f);const k=new nt(R.knights1x[x][0],ut.pointMat1x);k.position.copy(v),k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=w,ks.add(k),Rt.push({main:n,key:f,pl:k,arch:x,phase:e*.137,nearFire:w,spot:a})}const fe=[];if(L.sculpted_chars&&R.sculpted.length>0){const e=[];for(let a=0;a<L.sculpted_chars.length;a++){const x=L.sculpted_chars[a];e.push({archIdx:a,pos:x.pos,hover:x.id==="spectral_steed",label:x.label})}if(L.extra_sculpted)for(const a of L.extra_sculpted)e.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of e){const x=R.sculpted[a.archIdx];if(!x)continue;const v=new U(...a.pos),w=v.distanceTo(de)<=Ui+40,n=new nt(x.g1x,ze);n.position.copy(v),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),Dt.add(n);const f=new nt(x.g1x,ut.orthoMat1x);f.position.copy(v),f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.updateMatrix(),qe.add(f);const k=new nt(x.g1x,ut.pointMat1x);k.position.copy(v),k.frustumCulled=!1,k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=w,ks.add(k),fe.push({main:n,key:f,pl:k,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const Xt=new U;for(const e of L.hero_spots)Xt.x+=e[0],Xt.y+=e[1]+.55*L.kh,Xt.z+=e[2];Xt.divideScalar(L.hero_spots.length);const he=lr(Xt,de,$e);Dt.add(he.group),qe.add(he.shadowGroup);const Ss=ya();function Fs(e,a,x,v,w,n,f,k,A,I,W){const X=new zi;X.setAttribute("position",new xt(Ss.position,3)),X.setAttribute("aFaceId",new xt(Ss.faceId,1)),X.setIndex(new xt(Ss.index,1));const et=new Float32Array(e*4),K=new Float32Array(e*4);let at=W;const tt=()=>(at=at*1664525+1013904223>>>0,at/4294967296);for(let J=0;J<e;J++)et[J*4]=tt()*x.x,et[J*4+1]=tt()*x.y,et[J*4+2]=tt()*x.z,et[J*4+3]=tt(),K[J*4]=k[0],K[J*4+1]=k[1],K[J*4+2]=k[2],K[J*4+3]=A+tt()*(I-A);X.setAttribute("aSeed",new ye(et,4)),X.setAttribute("aColor",new ye(K,4)),X.instanceCount=e;const Mt=new U(w,n,f),lt=new ae({glslVersion:re,vertexShader:tr,fragmentShader:Ja,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:x},uVelocity:{value:v},uVoxSize:{value:Mt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:yi}),qt=new nt(X,lt);return qt.frustumCulled=!1,{mesh:qt,mat:lt,geo:X,baseSize:Mt}}const Rs=wt*2+80,Us=yt*2+80,Ut=Fs(24e3,new U(Lt.x-20,Lt.y,Lt.z-20),new U(Rs,440,Us),new U(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),It=Fs(24e3,new U(Lt.x-20,Lt.y,Lt.z-20),new U(Rs,440,Us),new U(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),At=Fs(1e4,new U(Lt.x-40,ki.y+40,Lt.z-40),new U(Rs,36,Us),new U(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Dt.add(Ut.mesh),Dt.add(It.mesh),Dt.add(At.mesh);const Bt=new nr,Ye=new ce,za=new He(-1,1,1,-1,-1,1),Ii={value:new Et(0,0)},Ai={value:.234},Gi={value:new Et(window.innerWidth,window.innerHeight)},Ei=e=>new ae({glslVersion:re,vertexShader:sr,fragmentShader:er,uniforms:{...$e,uInstOffset:{value:e},uPanPx:Ii,uScale:Ai,uViewport:Gi},depthTest:!1,depthWrite:!1,side:ws}),Li=Ei(new U(0,0,0));let pe=null,Wt=null;const ke=[];if(S){pe=new nt(S.heroStatic,Li),pe.frustumCulled=!1,pe.renderOrder=0,Ye.add(pe),Wt=new nt(S.fullStatic,Li),Wt.frustumCulled=!1,Wt.visible=!1,Wt.renderOrder=0,Ye.add(Wt);for(let e=0;e<L.spots_100.length;e++){const a=L.spots_100[e],x=e%S.knights.length,v=Ei(new U(a[0],a[1],a[2])),w=new nt(S.knights[x][0],v);w.frustumCulled=!1;const n=a[0]+a[1]+a[2];w.renderOrder=10+n,Ye.add(w),ke.push({mesh:w,mat:v,arch:x,phase:e*.137,spot:a,depth:n})}}let Ze=0,Is=0;function Ma(){const e=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],x=a[Ze%a.length];Ze++;const v=new U(de.x+x[0],de.y-1,de.z+x[1]),w=11;let n=0;const f=(k,A)=>{for(const I of k){const W=I.origin[0],X=I.origin[1],et=I.origin[2],K=16*A;if(v.x+w<W||v.x-w>W+K||v.y+w<X||v.y-w>X+K||v.z+w<et||v.z-w>et+K)continue;const at=I.geometry.getAttribute("aPos"),tt=I.geometry.getAttribute("aColor"),Mt=at.array,lt=tt.array;let qt=!1;for(let J=0;J<at.count;J++){const bt=W+Mt[J*3]*A,Ct=X+Mt[J*3+1]*A,hi=et+Mt[J*3+2]*A,pi=bt-v.x,mi=Ct-v.y,Pt=hi-v.z,Ae=Math.hypot(pi,mi*.7,Pt);if(Ae<w){const Ge=Math.round((1-Ae/w)*6.5/A);Mt[J*3+1]=Math.max(0,Mt[J*3+1]-Ge);const ps=Math.max(0,1-Ae/(w*.55));lt[J*3]=Math.min(255,Math.round(lt[J*3]*.25+ps*185)),lt[J*3+1]=Math.min(255,Math.round(lt[J*3+1]*.22+ps*65)),lt[J*3+2]=Math.round(lt[J*3+2]*.2),qt=!0}}qt&&(at.needsUpdate=!0,tt.needsUpdate=!0,n++)}};f(R.static1x,1),f(R.static2x,2),f(R.static4x,4),Is=performance.now()-e,he.triggerExplosion(new U(v.x,v.y+5,v.z)),Bt.invalidateCache(),console.log(`[crater] Carved ${n} chunks in ${Is.toFixed(2)} ms`)}const As=b?125:L.kh*Math.sqrt(2/3)/.3,Gs=b?285:520,Di=()=>b?430:520*Math.max(2,Z),Ba=()=>b?680:760*Math.max(2,Z),ka=b?950:2100,ht=new He(-100,100,100,-100,10,6400);let H=!b&&i&&B!=="tri2d"&&B!=="3d"&&B!=="2d"?"gpu":B==="3d"?"3d":B==="2d"&&S?"2d":"tri2d";const D={camX:i?i.tier.wx*.5:256,camY:i?i.tier.wy>=256?82:48:82,camZ:i?i.tier.wz*.5:256,orthoH:i?i.tier.wx*.48:245,yaw:.785398,pitch:.46};let oe=D.orthoH,Ke=D.camX,je=D.camZ,Ht=1.4,Ce=0,kt=!1;function Wi(){if(!i)return;const e=i.tier;D.camX=e.wx*.5,D.camY=e.wy>=256?82:48,D.camZ=e.wz*.5,D.orthoH=e.wx*.48,oe=D.orthoH,Ke=D.camX,je=D.camZ,Ht=1.1,kt=!0}let Ot=!0,Pe=!1,Yt=!b,rt=b?Rt.length:100,Zt=8,zt="auto",pt=b?0:2,_t=b?"wide":"hero",Te=!0;const ne=Math.atan(1/Math.SQRT2),Ca=.16,Pa=1.44;let ot=0,gt=0,vt=ne,Kt=!1,Vt=!1,Hi=0,Es=0,Ls=ne,Qe=0,me=1,Oi=.34;const Je=b?Gs:As,Se=new U(Y.x,V.y+60,Y.z),ts=b?Se:Xt;let st=Je,Tt=Je;const ft=ts.clone(),St=ts.clone();let jt=!1,$t=1,Vi=.44,Ds=Je,es=Je;const $i=ts.clone(),ss=ts.clone();let Qt=12,xe=8,Jt="",_e={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},le=!1,it=0;const is=new gs(.24,.34,.56);function Ta(){const e=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,e),x=Math.min(410,640*a),v=x*.74,w=Math.min(820,1260*a),n=w*.78;return{b1Lo:v,b1Hi:x,b2Lo:n,b2Hi:w}}function ge(){return zt==="1x"?1:zt==="2x"?2:zt==="4x"?4:it<.5?1:it<1.5?2:4}function qi(e,a){Ne.visible=e===1,Me.visible=e===2,Be.visible=e===4;const x=e===4?Ts:e===2?Ps:ze,v=e===4?ut.orthoMat4x:e===2?ut.orthoMat2x:ut.orthoMat1x,w=Z>1?rt:Math.min(rt,100);for(let n=0;n<w;n++){const f=Rt[n],k=e===4?R.knights4x[f.arch]:e===2?R.knights2x[f.arch]:R.knights1x[f.arch],A=Math.floor(((a/1.6+f.phase)%1+1)%1*k.length)%k.length,I=k[A];f.main.geometry=I,f.main.material=x,f.key.geometry=I,f.key.material=v,f.nearFire&&(f.pl.geometry=I);const W=e>1?Math.round(f.spot[0]/e)*e:f.spot[0],X=e>1?Math.round(f.spot[1]/e)*e:f.spot[1],et=e>1?Math.round(f.spot[2]/e)*e:f.spot[2];(f.main.position.x!==W||f.main.position.y!==X||f.main.position.z!==et)&&(f.main.position.set(W,X,et),f.main.updateMatrix(),f.key.position.set(W,X,et),f.key.updateMatrix(),f.pl.position.set(W,X,et),f.pl.updateMatrix())}for(const n of fe){const f=R.sculpted[n.archIdx],k=e===4?f.g4x:e===2?f.g2x:f.g1x;n.main.geometry=k,n.main.material=x,n.key.geometry=k,n.key.material=v,n.pl.visible&&(n.pl.geometry=k);const A=n.hover?Math.round(Math.sin(a*2.2)*2)*e:0,I=e>1?Math.round(n.spot[0]/e)*e:n.spot[0],W=(e>1?Math.round(n.spot[1]/e)*e:n.spot[1])+A,X=e>1?Math.round(n.spot[2]/e)*e:n.spot[2];(n.main.position.x!==I||n.main.position.y!==W||n.main.position.z!==X)&&(n.main.position.set(I,W,X),n.main.updateMatrix(),n.key.position.set(I,W,X),n.key.updateMatrix(),n.pl.position.set(I,W,X),n.pl.updateMatrix())}he.update(a,0,e),Ni(e)}function Ni(e){const a=Math.max(1,st/160),x=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),v=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),w=Math.max(.25,Math.min(1,Math.pow(a,-.55))),n=e>=4?1:It.baseSize.y;Ut.mat.uniforms.uVoxSize.value.set(Ut.baseSize.x*e,Ut.baseSize.y*e,Ut.baseSize.z*e),It.mat.uniforms.uVoxSize.value.set(It.baseSize.x*e,n*e,It.baseSize.z*e),At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*e,At.baseSize.y*e,At.baseSize.z*e),Ut.mat.uniforms.uAlphaScale.value=v,It.mat.uniforms.uAlphaScale.value=x,At.mat.uniforms.uAlphaScale.value=w;const f=(b?.35:1)*(e>=4?.55:e>=2?.78:1);Ut.geo.instanceCount=Math.round((pt===3?16e3:8e3)*f),It.geo.instanceCount=Math.round((pt===3?16e3:1e4)*f),At.geo.instanceCount=Math.round((pt===3?8e3:3500)*f)}function mt(){const e=H==="gpu"&&i!==null;P.style.display=e?"block":"none",T.domElement.style.display=e?"none":"block";const a=ge();Ne.visible=a===1,Me.visible=a===2,Be.visible=a===4;for(const w of Ri){const n=w.gx<Z&&w.gz<Z;w.q1.visible=n,w.q2.visible=n,w.q4.visible=n}$e.uLightCount.value=Zt,he.setVisible(Yt),Bt.quadMat.uniforms.uGridLine.value=Pe?.55:0;const x=Z>1?rt:Math.min(rt,Math.min(100,Rt.length));for(let w=0;w<Rt.length;w++){const n=w<x,f=Rt[w];f.main.visible=n,f.key.visible=n,f.pl.visible=n&&f.nearFire;const k=a>1?Math.round(f.spot[0]/a)*a:f.spot[0],A=a>1?Math.round(f.spot[1]/a)*a:f.spot[1],I=a>1?Math.round(f.spot[2]/a)*a:f.spot[2];(f.main.position.x!==k||f.main.position.y!==A||f.main.position.z!==I)&&(f.main.position.set(k,A,I),f.main.updateMatrix(),f.key.position.set(k,A,I),f.key.updateMatrix(),f.pl.position.set(k,A,I),f.pl.updateMatrix()),w<ke.length&&(ke[w].mesh.visible=w<Math.min(rt,100))}for(const w of fe){const n=a>1?Math.round(w.spot[0]/a)*a:w.spot[0],f=a>1?Math.round(w.spot[1]/a)*a:w.spot[1],k=a>1?Math.round(w.spot[2]/a)*a:w.spot[2];!w.hover&&(w.main.position.x!==n||w.main.position.y!==f||w.main.position.z!==k)&&(w.main.position.set(n,f,k),w.main.updateMatrix(),w.key.position.set(n,f,k),w.key.updateMatrix(),w.pl.position.set(n,f,k),w.pl.updateMatrix())}Ut.mesh.visible=pt===1||pt===3,It.mesh.visible=pt===2||pt===3,At.mesh.visible=pt>0;const v=b?.35:1;if(Ut.geo.instanceCount=Math.round((pt===3?16e3:8e3)*v),It.geo.instanceCount=Math.round((pt===3?16e3:1e4)*v),At.geo.instanceCount=Math.round((pt===3?8e3:3500)*v),pe&&Wt){const w=st>230||_t!=="hero";pe.visible=!w,Wt.visible=w}}function Sa(){const e=window.innerWidth,a=window.innerHeight,x=e/Math.max(1,a),v=st*.5,w=v*x;ht.left=-w,ht.right=w,ht.top=v,ht.bottom=-v,ht.updateProjectionMatrix();const n=Math.cos(vt),f=Math.sin(vt),k=Math.PI*.25-gt,A=new U(Math.cos(k)*n,f,Math.sin(k)*n);ht.position.copy(ft).addScaledVector(A,ka),ht.up.set(0,1,0),ht.lookAt(ft),ht.updateMatrixWorld(!0),Gi.value.set(e,a);const I=ft.x-ft.z,W=-ft.x+2*ft.y-ft.z;Ii.value.set(-I*17.320508,-W*10);const X=a*Math.sqrt(2/3)/(st*20);Ai.value=X}function Fa(e){const a=H==="2d"?1:ge(),x=a===4?Ts:a===2?Ps:ze,v=a===4?ut.orthoMat4x:a===2?ut.orthoMat2x:ut.orthoMat1x,w=Z>1?rt:Math.min(rt,Rt.length);for(let n=0;n<w;n++){const f=Rt[n],k=a===4?R.knights4x[f.arch]:a===2?R.knights2x[f.arch]:R.knights1x[f.arch],A=Math.floor(((e/1.6+f.phase)%1+1)%1*k.length)%k.length,I=k[A];if(f.main.geometry=I,f.main.material=x,f.key.geometry=I,f.key.material=v,f.nearFire&&(f.pl.geometry=I),S&&n<ke.length){const W=ke[n];W.mesh.geometry=S.knights[W.arch][A]}}for(const n of fe){const f=R.sculpted[n.archIdx],k=a===4?f.g4x:a===2?f.g2x:f.g1x;if(n.main.geometry=k,n.main.material=x,n.key.geometry=k,n.key.material=v,n.pl.visible&&(n.pl.geometry=k),n.hover){const A=Math.round(Math.sin(e*2.2)*2)*a,I=a>1?Math.round(n.spot[0]/a)*a:n.spot[0],W=(a>1?Math.round(n.spot[1]/a)*a:n.spot[1])+A,X=a>1?Math.round(n.spot[2]/a)*a:n.spot[2];n.main.position.y!==W&&(n.main.position.set(I,W,X),n.main.updateMatrix(),n.key.position.set(I,W,X),n.key.updateMatrix(),n.pl.position.set(I,W,X),n.pl.updateMatrix())}}}function Ws(e,a,x,v=!0){const w=H==="2d"?1:ge();x||(Fa(e),Fi(e),he.update(e,a,w),Ut.mat.uniforms.uTime.value=e,It.mat.uniforms.uTime.value=e,At.mat.uniforms.uTime.value=e),Ni(w),Sa(),x||ut.updateDynamic(T,qe,ks,Si()[0],w);const n=window.innerWidth,f=window.innerHeight,k=n/Math.max(1,f);if(H==="tri2d"&&!x){const A=zt==="auto"&&it>.005&&it<.995,I=zt==="auto"&&it>1.005&&it<1.995;if(A||I){const W=A?1:2,X=A?2:4,et=A?it:it-1;_e=Bt.renderBlended(T,ht,ft,st,k,ot,ue,Dt,is,W,X,et,K=>qi(K,e),n,f),qi(w,e)}else{const W=Bt.configureForCamera(ht,ft,st,k,ot,w)+`|L${Zt}|D${Ze}|W${Z}`;_e=Bt.render(T,j,ue,Dt,is,W,Ot&&v,n,f)}}else H==="2d"&&!x?(T.setRenderTarget(null),T.setScissorTest(!1),T.setViewport(0,0,n,f),T.setClearColor(is,1),T.clear(!0,!0,!1),T.render(Ye,za)):(T.setRenderTarget(null),T.setScissorTest(!1),T.setViewport(0,0,n,f),T.setClearColor(is,1),T.clear(!0,!0,!1),T.render(ue,ht),T.render(Dt,ht))}let Fe=!1;async function Hs(){if(Fe)return;if(Fe=!0,H==="gpu"&&i){c.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Jt=await i.runCeilingBench(n=>{Jt=n,c.textContent=`Running WebGPU Compute Ceiling Bench…
${n}`})}finally{Fe=!1}return}const e={renderMode:H,useTriCache:Ot,showProps:Yt,nKnights:rt,nLights:Zt,lodMode:zt,worldGrid:Z,weatherIdx:pt,viewPreset:_t,camSize:st,yaw:gt,pitch:vt,angleIdx:ot,lodPos:it,tgt:ft.clone()},a=b?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],v=[b?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],w=new Uint8Array(4);for(const n of a){H=n.mode,Ot=n.cache,Z=n.grid,Yt=!b,rt=n.knights,Zt=n.lights,zt=n.lod,it=n.lod==="4x"?2:n.lod==="2x"?1:0,pt=n.weather,_t=n.view,ot=0,gt=0,vt=ne,st=n.view==="mega"?Di():n.view==="wide"?Gs:As,ft.copy(n.view==="mega"?Z>1?Ms(Z):Se:n.view==="wide"?b?Se:Y:Xt),Bt.invalidateCache(),mt();for(let W=0;W<10;W++)Ws(Qt+W*.016,.016,!1),j.readPixels(0,0,1,1,j.RGBA,j.UNSIGNED_BYTE,w),await new Promise(X=>requestAnimationFrame(X));const f=[];for(let W=0;W<30;W++){const X=performance.now();Ws(Qt+W*.016,.016,!1),j.readPixels(0,0,1,1,j.RGBA,j.UNSIGNED_BYTE,w),f.push(performance.now()-X),await new Promise(et=>requestAnimationFrame(et))}f.sort((W,X)=>W-X);const k=f[Math.floor(f.length/2)],A=f[Math.floor(f.length*.95)],I=`${n.name.padEnd(20)} med=${k.toFixed(2)} ms  p95=${A.toFixed(2)} ms  (${(1e3/Math.max(.01,k)).toFixed(0)} fps)`;v.push(I),console.log("[web-bench]",I),Jt=v.join(`
`),c.textContent=`Running benchmark (${v.length-1}/${a.length})...
${Jt}`}H=e.renderMode,Ot=e.useTriCache,Z=e.worldGrid,Yt=e.showProps,rt=e.nKnights,Zt=e.nLights,zt=e.lodMode,it=e.lodPos,pt=e.weatherIdx,_t=e.viewPreset,st=e.camSize,Tt=e.camSize,ot=e.angleIdx,gt=e.yaw,vt=e.pitch,ft.copy(e.tgt),St.copy(e.tgt),Bt.invalidateCache(),mt(),N(),Fe=!1}const as=document.getElementById("btn-mode"),Os=document.getElementById("btn-gpu-tier-top"),Vs=document.getElementById("btn-gpu-fx-top"),$s=document.getElementById("btn-gpu-tod-top"),rs=document.getElementById("btn-gpu-tactics-top"),Xi=document.getElementById("btn-gpu-bench-top"),qs=document.getElementById("btn-gpu-tier"),Ns=document.getElementById("btn-gpu-fx"),Xs=document.getElementById("btn-gpu-tod"),Ys=document.getElementById("btn-gpu-weather"),Zs=document.getElementById("btn-gpu-map"),os=document.getElementById("btn-gpu-tactics"),Ks=document.getElementById("btn-gpu-elem"),js=document.getElementById("btn-gpu-turn"),Qs=document.getElementById("btn-gpu-clear-craters"),ns=document.getElementById("btn-world"),Js=document.getElementById("btn-turn"),Re=document.getElementById("btn-cache"),Ue=document.getElementById("btn-grid"),Ie=document.getElementById("btn-props"),ti=document.getElementById("btn-crater-quick"),ei=document.getElementById("btn-view-quick"),ls=document.getElementById("btn-drawer"),si=document.getElementById("btn-knights"),cs=document.getElementById("btn-lights"),us=document.getElementById("btn-weather"),ii=document.getElementById("btn-bench"),Ra=document.getElementById("btn-rot-l"),Ua=document.getElementById("btn-rot-r"),Ia=document.getElementById("btn-zoom-in"),Aa=document.getElementById("btn-zoom-out");function ai(e){s.classList.toggle("collapsed",!e),ls.textContent=e?"Controls ▴":"Controls ▾",ls.classList.toggle("active",e)}function be(e,a){p.classList.toggle("visible",e),m.classList.toggle("visible",e),M.classList.toggle("visible",e),a&&(m.textContent=a)}function ri(){const e=H==="gpu"?D.yaw-Math.PI*.25:gt,a=H==="gpu"?D.pitch:vt,x=e*180/Math.PI;g.style.transform=`rotate(${-x.toFixed(1)}deg)`;const v=(Math.round(e/(Math.PI*.5))%4+4)%4;for(let n=0;n<4;n++)z[n].classList.toggle("nearest",n===v);const w=Math.round(a*180/Math.PI);M.textContent=`${w}°`}function N(){const e=H==="gpu"&&i!==null;o.textContent=b?"Scene: Courtyard":"Scene: Mega-Map";const a=e?"⚡ GPU-COMPUTE":H==="tri2d"?"TRI-2D":H==="3d"?"3D":"2D-INST";if(d.textContent=a,d.classList.toggle("gpu-accent",e),as.textContent=`Mode: ${a}`,as.classList.toggle("active",H==="tri2d"||e),as.classList.toggle("gpu-accent",e),Os.style.display=e?"inline-block":"none",Vs.style.display=e?"inline-block":"none",$s.style.display=e?"inline-block":"none",rs.style.display=e?"inline-block":"none",Xi.style.display=e?"inline-block":"none",qs.style.display=e?"inline-block":"none",Ns.style.display=e?"inline-block":"none",Xs.style.display=e?"inline-block":"none",Ys.style.display=e?"inline-block":"none",Zs.style.display=e?"inline-block":"none",os.style.display=e?"inline-block":"none",Ks.style.display=e?"inline-block":"none",js.style.display=e?"inline-block":"none",Qs.style.display=e?"inline-block":"none",e&&i){const n=i.tier,f=i.lastStats.solidVoxels>0?`${(i.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(n.wx*n.wy*n.wz*.2/1e6)}M`;Os.textContent=`${n.wx}×${n.wy}×${n.wz} (${f} Vox)`,qs.textContent=`Volume: ${n.label}`,Vs.textContent=`FX: ${i.fxPreset.label.split(" ")[0]}`,Ns.textContent=`FX: ${i.fxPreset.label}`,$s.textContent=`Time: ${i.todLabel}`,Xs.textContent=`Time: ${i.todLabel}`,Ys.textContent=`Weather: ${i.weatherLabel}`,Zs.textContent=`Map: ${i.mapLabel}`,rs.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,rs.classList.toggle("active",i.isTacticalOn),os.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,os.classList.toggle("active",i.isTacticalOn),Ks.textContent=`Element: ${i.elementPreset.label}`;const k=i.getBloodHud();js.textContent=k?`End Turn (R${k.round})`:"End Turn",Qs.textContent=`Clear Craters (${i.lastStats.craterCount})`,ti.textContent="Blast Crater!",ii.textContent="Run GPU Ceiling Bench"}else ti.textContent="Crater!",ii.textContent="Run A/B Bench";const x=(2.704*Z*Z).toFixed(1);ns.style.display=b||e?"none":"inline-block",ns.textContent=`World: ${Z}x${Z} (${x}M)`,ns.classList.toggle("active",Z>1),Js.style.display=e?"none":"inline-block",Js.textContent=`Turn 90° (${y[ot]} ${ot*90}°)`,Re.style.display=e?"none":"inline-block",Re.textContent=`Cache: ${Ot?"ON":"OFF"}`,Re.classList.toggle("active",Ot),Ue.style.display=e?"none":"inline-block",Ue.textContent=`Grid: ${Pe?"ON":"OFF"}`,Ue.classList.toggle("active",Pe),Ie.style.display=e?"none":"inline-block",Ie.textContent=`Props: ${Yt?"ON":"OFF"}`,Ie.classList.toggle("active",Yt);const v=b?Rt.length+fe.length:Z>1?rt:Math.min(rt,100);si.textContent=b?`Chars: ${v}`:`Knights: ${v}`,si.style.display=b||e?"none":"inline-block",cs.style.display=e?"none":"inline-block",cs.textContent=`Lights: ${Zt}`,us.style.display=e?"none":"inline-block",us.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][pt]}`;const w=e?_t==="mega"?"Full Vista":_t==="wide"?"Citadel":"Close-Up":b?_t==="mega"?"Overview":_t==="wide"?"Arena":"Close-Up":_t==="mega"?"Mega":_t==="wide"?"Wide":"Hero";ei.textContent=`View: ${w}`,ei.classList.toggle("active",_t!==(b?"wide":"hero"))}function ds(e,a=.46){if(_t=e,H==="gpu"&&i){const x=i.tier;D.camX=x.wx*.5,D.camZ=x.wz*.5,oe=e==="hero"?x.wx*.24:e==="wide"?x.wx*.48:x.wx*.92,N();return}Ds=st,es=e==="mega"?Di():e==="wide"?Gs:As,Tt=es,$i.copy(ft),ss.copy(e==="mega"?Z>1?Ms(Z):Se:e==="wide"?b?Se:Y:Xt),St.copy(ss),$t=0,Vi=a,jt=!0,N()}function Yi(){const e=["hero","wide","mega"],a=e[(e.indexOf(_t)+1)%e.length];ds(a,.48)}function te(e,a=.36){ot=(e%4+4)%4,Qe=ot*(Math.PI*.5),Hi=gt,Es=wr(Qe,gt),Ls=vt,Math.abs(Es)<.002&&Math.abs(vt-ne)<.002?(gt=Qe,vt=ne,Kt=!1,Vt=!1,me=1,be(!1),Bt.invalidateCache()):(Kt=!0,Vt=!0,me=0,Oi=a,be(!0,`Aligning to ${y[ot]} (${ot*90}°) isometric…`)),N()}function oi(){const e=[];if(i&&e.push("gpu"),e.push("tri2d","3d"),S&&e.push("2d"),H=e[(e.indexOf(H)+1)%e.length],H==="tri2d"){const a=(Math.round(gt/(Math.PI*.5))%4+4)%4;te(a,.34)}else Kt=!1,Vt=!1,be(!1);mt(),N()}function we(e){if(H==="gpu"&&i){const a=i.tier.wx*1.15;oe=Math.max(48,Math.min(a,oe*e)),_t=oe>i.tier.wx*.68?"mega":oe>i.tier.wx*.34?"wide":"hero",N();return}jt=!1,Tt=Math.max(60,Math.min(Ba(),Tt*e)),_t=b?Tt>340?"mega":Tt>180?"wide":"hero":Tt>740?"mega":Tt>320?"wide":"hero",N()}function Zi(e){const a=Z>1?zs(Z):q;e.x=Math.max(V.x-60,Math.min(a.x+60,e.x)),e.z=Math.max(V.z-60,Math.min(a.z+60,e.z))}function ni(){i&&(i.cycleTier(),Wi(),N())}function li(){i&&(i.cycleFxPreset(),Ht=0,N())}function Ki(e,a,x=22){i&&(i.addCrater(e,a,x*(i.tier.wx/512),Qt),Ke=e,je=a,Ht=0,kt=!0,i.fxPreset.id==="static"&&i.setFxPreset("shockwave"),N())}function ci(){i&&(i.clearCraters(),kt=!0,N())}function ui(){if(H==="gpu"&&i){Ki(D.camX,D.camZ,24);return}Ma()}o.onclick=()=>{const e=b?"mega":"courtyard";window.location.search=`?scene=${e}`},d.onclick=oi,as.onclick=oi,Os.onclick=ni,qs.onclick=ni,Vs.onclick=li,Ns.onclick=li;const di=()=>{i&&(i.cycleTod(),N())},ji=()=>{i&&(i.cycleWeather(),kt=!0,N())},Qi=()=>{i&&(i.cycleMap(),kt=!0,N())},fi=()=>{i&&(i.toggleTactics(),N())},Ji=()=>{i&&(i.cycleElement(),N())},ta=()=>{i&&(i.nextTurn(),kt=!0,N())};$s.onclick=di,Xs.onclick=di,Ys.onclick=ji,Zs.onclick=Qi,rs.onclick=fi,os.onclick=fi,Ks.onclick=Ji,js.onclick=ta,Qs.onclick=ci,Xi.onclick=()=>{ai(!0),Hs()},ns.onclick=()=>{Z=Z%Oe+1,Bt.invalidateCache(),mt(),N()},ls.onclick=()=>ai(s.classList.contains("collapsed")),Js.onclick=()=>te(ot+1,.36),Ra.onclick=()=>{H==="gpu"?D.yaw-=Math.PI*.25:te(ot-1,.36)},Ua.onclick=()=>{H==="gpu"?D.yaw+=Math.PI*.25:te(ot+1,.36)},h.onclick=()=>{H==="gpu"?D.yaw+=Math.PI*.25:te(ot+1,.36)},Ia.onclick=()=>we(.76),Aa.onclick=()=>we(1.3),Re.onclick=()=>{Ot=!Ot,Bt.invalidateCache(),N()},Ue.onclick=()=>{Pe=!Pe,mt(),N()},Ie.onclick=()=>{Yt=!Yt,mt(),N()},ti.onclick=ui,ei.onclick=Yi,si.onclick=()=>{const e=[3,100,200,500,1e3];rt=e[(e.indexOf(rt)+1)%e.length],rt>200&&Z<3&&(Z=4),mt(),N()},cs.onclick=()=>{const e=[1,4,8];Zt=e[(e.indexOf(Zt)+1)%e.length],mt(),N()},us.onclick=()=>{pt=(pt+1)%4,mt(),N()},ii.onclick=()=>{ai(!0),Hs()};const dt=new Set;window.addEventListener("blur",()=>dt.clear()),window.addEventListener("keyup",e=>dt.delete(e.key.toLowerCase())),window.addEventListener("keydown",e=>{const a=e.key.toLowerCase();dt.add(a),!e.repeat&&(a==="m"?oi():a==="h"?ls.click():a==="t"&&H==="gpu"?ni():a==="q"?H==="gpu"?D.yaw-=Math.PI*.25:te(ot-1,.36):a==="e"?H==="gpu"?D.yaw+=Math.PI*.25:te(ot+1,.36):a==="c"?H==="gpu"&&i?ci():Re.click():a==="b"?H==="gpu"&&i?Qi():Ue.click():a==="n"&&H==="gpu"&&i?di():a==="k"&&H==="gpu"&&i?Ji():a==="enter"&&H==="gpu"&&i?ta():a==="tab"&&H==="gpu"&&i?(e.preventDefault(),fi()):a==="p"?Ie.click():a==="x"?ui():a==="1"?(rt=3,mt(),N()):a==="2"?(rt=100,mt(),N()):a==="3"?(rt=500,mt(),N()):a==="4"?(rt=1e3,Z<3&&(Z=4),mt(),N()):a==="l"?cs.click():a==="v"?H==="gpu"&&i?ji():us.click():a===" "?(e.preventDefault(),Te=!Te):a==="r"?ds("hero",.44):a==="f"?H==="gpu"?li():ds("wide",.44):a==="g"?ds("mega",.48):a==="+"||a==="="?we(.8):(a==="-"||a==="_")&&we(1.25))});const Ft=new Map;let fs=0,hs=!1;const ea=e=>{e.addEventListener("contextmenu",x=>x.preventDefault()),e.addEventListener("dblclick",()=>{H==="gpu"?ui():Yi()}),e.addEventListener("pointerdown",x=>{Ft.set(x.pointerId,{x:x.clientX,y:x.clientY,startX:x.clientX,startY:x.clientY,btn:x.button}),e.setPointerCapture(x.pointerId),e.classList.add("dragging"),Ft.size>=2&&(hs=!0),Vt&&(Vt=!1,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),e.addEventListener("pointerleave",()=>{H==="gpu"&&i&&i.setCursor(0,0,!1)}),e.addEventListener("pointermove",x=>{if(H==="gpu"&&i&&e===P){const f=x.clientX/Math.max(1,window.innerWidth)*2-1,k=1-x.clientY/Math.max(1,window.innerHeight)*2,[A,I]=i.screenToGround(D,f,k,34);i.setCursor(A,I,!0)}const v=Ft.get(x.pointerId);if(!v)return;const w=x.clientX-v.x,n=x.clientY-v.y;if(v.x=x.clientX,v.y=x.clientY,Ft.size===1&&!hs){const f=Math.hypot(x.clientX-v.startX,x.clientY-v.startY),k=v.btn===2||x.shiftKey||H==="2d";if(H==="gpu"&&i){if(k){const A=-Math.sin(D.yaw),I=Math.cos(D.yaw),W=Math.cos(D.yaw),X=Math.sin(D.yaw),et=D.orthoH*.0014;D.camX=Math.max(0,Math.min(i.tier.wx,D.camX-w*A*et+n*W*et)),D.camZ=Math.max(0,Math.min(i.tier.wz,D.camZ-w*I*et+n*X*et))}else D.yaw=(D.yaw+w*.0065+Math.PI*2)%(Math.PI*2),D.pitch=Math.max(.18,Math.min(1.42,D.pitch+n*.0055));return}if(k){jt=!1;const A=new U(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),I=new U(-A.z,0,A.x),W=st*.0014;St.addScaledVector(A,-w*W),St.addScaledVector(I,n*W),Zi(St)}else H==="tri2d"&&f>4&&!Kt&&(Kt=!0,be(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),gt=(gt-w*.0065+Math.PI*2)%(Math.PI*2),vt=Math.max(Ca,Math.min(Pa,vt+n*.0055))}else if(Ft.size===2){jt=!1;const f=Array.from(Ft.values()),k=Math.hypot(f[0].x-f[1].x,f[0].y-f[1].y);fs>0&&we(fs/Math.max(10,k)),fs=k}});const a=x=>{const v=Ft.get(x.pointerId);if(x.type==="pointerup"&&v&&H==="gpu"&&i&&e===P&&v.btn===0&&!hs&&Ft.size===1&&Math.hypot(x.clientX-v.startX,x.clientY-v.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,n=1-x.clientY/Math.max(1,window.innerHeight)*2,[f,k]=i.screenToGround(D,w,n,34);i.isTacticalOn&&x.shiftKey?i.commandMoveToWorld(f,k):Ki(f,k,22)}else if(x.type==="pointerup"&&v&&H==="gpu"&&i&&e===P&&v.btn===2&&i.isTacticalOn&&Math.hypot(x.clientX-v.startX,x.clientY-v.startY)<=5){const w=x.clientX/Math.max(1,window.innerWidth)*2-1,n=1-x.clientY/Math.max(1,window.innerHeight)*2,[f,k]=i.screenToGround(D,w,n,34);i.commandMoveToWorld(f,k)}if(Ft.delete(x.pointerId),Ft.size<2&&(fs=0),Ft.size===0&&(e.classList.remove("dragging"),hs=!1,Kt&&H==="tri2d")){const w=(Math.round(gt/(Math.PI*.5))%4+4)%4;te(w,.36)}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",x=>{x.preventDefault();const v=Math.exp(Math.max(-120,Math.min(120,x.deltaY))*.0012);we(v)},{passive:!1})};ea(T.domElement),ea(P),window.addEventListener("resize",()=>{T.setSize(window.innerWidth,window.innerHeight),Bt.invalidateCache(),i&&i.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>H,hasWebGpu:()=>i!==null,getGpuStats:()=>(i==null?void 0:i.lastStats)??null,getGpuTiers:()=>(i==null?void 0:i.availableTiers)??[],setMode:e=>e==="gpu"&&!i?!1:(H=e,mt(),N(),!0),setTier:e=>{if(!i)return!1;const a=i.setTierById(e);return a&&(Wi(),N()),a},setFx:e=>{i&&(i.setFxPreset(e),Ht=1.2,kt=!0,N())},addCrater:(e,a,x)=>{if(!i)return;const v=e??D.camX,w=a??D.camZ;i.addCrater(v,w,x??22*(i.tier.wx/512),Qt),Ke=v,je=w,Ht=0,kt=!0,N()},clearCraters:()=>{ci()},setTod:e=>{i&&(i.setTod(e),N())},setWeather:e=>{i&&(i.setWeather(e),kt=!0,N())},setMap:e=>{i&&(i.setMap(e),kt=!0,N())},setTactics:e=>{i&&(i.setTactics(e),N())},setElement:e=>{i&&(i.setElementCode(e),N())},nextTurn:()=>i?i.nextTurn():0,hasBloodWasm:()=>(i==null?void 0:i.hasBloodWasm)??!1,getBloodHud:()=>(i==null?void 0:i.getBloodHud())??null,moveUnit:(e,a)=>i?i.commandMoveToWorld(e,a):!1,setWorldGrid:e=>{Z=Math.max(1,Math.min(Oe,e)),mt(),N()},runBench:()=>Hs()},mt(),N(),ri(),E.style.display="none",t.style.display="flex",r.style.display="flex";let sa=performance.now();function ia(e){if(requestAnimationFrame(ia),Fe)return;const a=Math.min(.1,(e-sa)/1e3);if(sa=e,xe=xe*.9+a*1e3*.1,H==="gpu"&&i){const K=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),at=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0),tt=i.tier;if(K!==0||at!==0){const Ge=-Math.sin(D.yaw),ps=Math.cos(D.yaw),Ga=Math.cos(D.yaw),Ea=Math.sin(D.yaw),aa=D.orthoH*.85*a;D.camX=Math.max(0,Math.min(tt.wx,D.camX+(K*Ge-at*Ga)*aa)),D.camZ=Math.max(0,Math.min(tt.wz,D.camZ+(K*ps-at*Ea)*aa))}if(D.orthoH+=(oe-D.orthoH)*(1-Math.exp(-14*a)),Te){Qt+=a,Ht+=a;const Ge=4.2*(tt.wx/512);Ht>Ge&&(Ht=0)}const Mt=15+Ht*78,lt=Ce===0||kt||Te&&(i.fxPreset.mode>0||i.weatherLabel!=="OFF"||i.lastStats.craterCount>0);kt=!1;const qt=Ce===0||Ce%30===0;i.renderFrame(D,Qt,a,Ke,je,Mt,1,lt,qt),Ce++,ri();const J=Math.round(1e3/Math.max(.1,xe));l.textContent=`${J} FPS`;const bt=i.lastStats,Ct=i.getResolution(),hi=bt.solidVoxels>0?`${(bt.solidVoxels/1e6).toFixed(2)}M`:`${(bt.totalCells*.2/1e6).toFixed(1)}M`,pi=bt.stampedVoxels>0?`${(bt.stampedVoxels/1e6).toFixed(2)}M`:"—",mi=bt.fxVoxels>0?`${(bt.fxVoxels/1e3).toFixed(0)}k`:"—";Ce%30===1&&N();const Pt=i.getBloodHud(),Ae=Pt?`🩸 BLOOD WASM SIM: R${Pt.round}  |  TimeGauge: ${Pt.playerGauge}/${Pt.playerMax}  |  Vanguard: ${Pt.aliveHeroes}v${Pt.aliveEnemies}  |  Elem: ${i.elementPreset.label}`+(i.previewDamage>0?`  |  Hover Dmg: ${i.previewDamage}`:"")+(Pt.lastChainTiles>0?`  |  ⚡Chained ${Pt.lastChainTiles} tiles`:"")+(Pt.lastBridgesForged>0?`  |  🌉Forged ${Pt.lastBridgesForged} Obsidian Bridges`:"")+`
`:"";c.textContent=`⚡ WEBGPU 6-PASS HDR + 65K DEBRIS + BLOOD WASM SIM  |  ${J} FPS (${xe.toFixed(1)} ms)  |  ${Ct.w}×${Ct.h}
`+Ae+`Volume: ${tt.wx}×${tt.wy}×${tt.wz} (${(bt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${hi} vox  |  Boss+Str+Rigs: ${pi} vox  |  FX: ${mi}
VRAM: ${bt.vramMiB} MiB (${bt.activeBricks.toLocaleString()}/${bt.totalBricks.toLocaleString()} bricks)  |  Map: ${i.mapLabel}  |  Time: ${i.todLabel}  |  Weather: ${i.weatherLabel}
Click: Elemental Blast+4k Debris  |  [K] Element  |  [Enter] End Turn  |  [Tab] Tactics  |  [N] Time  |  [B] Map  |  [F] FX  |  [T] Tier`+(Jt?`
${Jt}`:"");return}const x=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),v=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0);if(x!==0||v!==0){jt=!1;const K=new U(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),at=new U(-K.z,0,K.x),tt=st*.85*a;St.addScaledVector(K,x*tt),St.addScaledVector(at,v*tt),Zi(St)}const w=ge();if(jt){$t=Math.min(1,$t+a/Math.max(.05,Vi));const K=$t<.5?4*$t*$t*$t:1-Math.pow(-2*$t+2,3)/2;st=Ds+(es-Ds)*K,ft.lerpVectors($i,ss,K),$t>=1&&(st=es,ft.copy(ss),jt=!1),le=jt}else{const K=1-Math.exp(-15*a),at=Math.abs(Tt-st),tt=ft.distanceTo(St);at>.12||tt>.06?(st+=(Tt-st)*K,ft.lerp(St,K),le=!0):(st=Tt,ft.copy(St),le=!1)}if(zt==="1x")it=0;else if(zt==="2x")it=1;else if(zt==="4x")it=2;else{const{b1Lo:K,b1Hi:at,b2Lo:tt,b2Hi:Mt}=Ta();let lt=0;if(st<=K)lt=0;else if(st<at){const Ct=(st-K)/Math.max(1,at-K);lt=Ct*Ct*(3-2*Ct)}else if(st<=tt)lt=1;else if(st<Mt){const Ct=(st-tt)/Math.max(1,Mt-tt);lt=1+Ct*Ct*(3-2*Ct)}else lt=2;const qt=lt<.5?0:lt<1.5?1:2,J=le?lt:qt,bt=le?18:10;it+=(J-it)*(1-Math.exp(-bt*a)),Math.abs(it-J)<.008&&(it=J)}if(ge()!==w&&mt(),Vt){me=Math.min(1,me+a/Math.max(.05,Oi));const K=1-Math.pow(1-me,3);gt=(Hi+Es*K+Math.PI*2)%(Math.PI*2),vt=Ls+(ne-Ls)*K,me>=1&&(gt=Qe,vt=ne,Vt=!1,Kt=!1,be(!1),Bt.invalidateCache())}const n=H==="tri2d"&&(Kt||Vt);Te&&!n&&(Qt+=a),Ws(Qt,n?0:a,n,!le),ri();const f=T.info.render,k=Math.round(1e3/Math.max(.1,xe));l.textContent=`${k} FPS`;const A=ge();let I="";if(H==="tri2d")if(n){const K=Math.round(vt*180/Math.PI),at=(Math.round(gt/(Math.PI*.5))%4+4)%4;I=Vt?`3D SNAP-BACK -> ${y[ot]} (${ot*90}°, pitch ${K}°)`:`3D INSPECT (FROZEN) — nearest ${y[at]}, pitch ${K}°, ${A}x`}else{const K=zt==="auto"&&it>.005&&it<.995,at=zt==="auto"&&it>1.005&&it<1.995,tt=K?`1x->2x BLEND ${Math.round(it*100)}%`:at?`2x->4x BLEND ${Math.round((it-1)*100)}%`:Ot?le?"GLIDING (LIVE)":_e.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${_e.staticBakeMs.toFixed(1)} ms`:"LIVE";I=`TRI-2D (${y[ot]} ${ot*90}°, ${A}x, TriBuf ${_e.texW}x${_e.texH}, ${tt})`}else H==="3d"?I=`3D Greedy (${A}x)`:S&&Wt&&(I=`2D Hex Instanced (${Wt.visible?S.fullCount.toLocaleString():S.heroCount.toLocaleString()} static inst)`);const W=b?`${(L.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*Z*Z).toFixed(1)}M vox (${Z}x${Z})`,X=b?`${Rt.length} anim + ${fe.length} sculpted`:`${Z>1?rt:Math.min(rt,100)}`,et=Ze>0?`  |  Crater: ${Is.toFixed(1)} ms`:"";c.textContent=`THREE.JS WEBGL2  |  ${k} FPS (${xe.toFixed(1)} ms)  |  ${I}
World: ${W}  |  Chars: ${X}  |  GPU: ${Q}
Draw calls: ${f.calls}  |  Tris: ${(f.triangles/1e6).toFixed(2)}M  |  Load: ${O.toFixed(0)} ms${et}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Jt?`
${Jt}`:"")}requestAnimationFrame(ia)}vr().catch(E=>{const t=document.getElementById("loading");t&&(t.textContent=`Error: ${E}`),console.error(E)});
