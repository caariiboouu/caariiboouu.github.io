var Ua=Object.defineProperty;var Ra=(E,e,s)=>e in E?Ua(E,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):E[e]=s;var h=(E,e,s)=>Ra(E,typeof e!="symbol"?e+"":e,s);import{B as gi,a as xt,b as la,V as R,S as wi,I as vi,c as ye,C as gs,O as He,P as Fa,d as ae,D as bs,e as ca,f as Ia,G as oe,g as Aa,h as Ga,W as ua,U as da,R as fa,N as vs,i as ha,j as ie,M as lt,E as ta,k as Ea,l as ce,m as Gt,T as La,n as Wa,o as Da,p as ea,F as bi,q as pa,r as Ha,s as Va,t as Oa,L as $a,u as sa,v as qa,w as Xa,x as Na,y as Za,z as Ya}from"./shaders-O_fiRQwh.js";class ma{constructor(e){h(this,"dv");h(this,"u8");h(this,"off",0);this.dv=new DataView(e),this.u8=new Uint8Array(e)}u32(){const e=this.dv.getUint32(this.off,!0);return this.off+=4,e}i32(){const e=this.dv.getInt32(this.off,!0);return this.off+=4,e}bytes(e){const s=this.u8.subarray(this.off,this.off+e);return this.off+=e,s}}function ws(E,e){const s=E.u32(),r=[];let c=0;for(let d=0;d<s;d++){const o=E.i32(),u=E.i32(),x=E.i32(),f=E.u32();c+=f;const p=E.bytes(f*16),_=f*4,y=new Uint8Array(_*3),v=new Uint8Array(_),z=new Uint8Array(_*3),S=_>65535?new Uint32Array(f*6):new Uint16Array(f*6);let P=255,U=255,$=255,G=0,M=0,i=0;for(let B=0;B<f;B++){const T=B*16,O=B*4,C=O*3,Q=p[T+12],et=p[T+13],N=p[T+14],I=p[T+15];for(let q=0;q<4;q++){const X=p[T+q*3],_t=p[T+q*3+1],yt=p[T+q*3+2];y[C+q*3]=X,y[C+q*3+1]=_t,y[C+q*3+2]=yt,X<P&&(P=X),_t<U&&(U=_t),yt<$&&($=yt),X>G&&(G=X),_t>M&&(M=_t),yt>i&&(i=yt),v[O+q]=Q,z[C+q*3]=et,z[C+q*3+1]=N,z[C+q*3+2]=I}const L=B*6;S[L]=O,S[L+1]=O+2,S[L+2]=O+1,S[L+3]=O,S[L+4]=O+3,S[L+5]=O+2}const H=new gi;H.setAttribute("aPos",new xt(y,3,!1)),H.setAttribute("aFaceId",new xt(v,1,!1)),H.setAttribute("aColor",new xt(z,3,!0)),H.setIndex(new xt(S,1)),H.boundingBox=new la(new R(P*e,U*e,$*e),new R(G*e,M*e,i*e)),H.boundingSphere=new wi,H.boundingBox.getBoundingSphere(H.boundingSphere),r.push({origin:[o,u,x],quads:f,geometry:H})}return{chunks:r,totalQuads:c}}function ve(E,e){const{chunks:s}=ws(E,e);if(s.length===0){const v=new gi;return v.boundingSphere=new wi(new R,1),v}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let r=0,c=0;for(const v of s)r+=v.geometry.getAttribute("aPos").count,c+=v.geometry.getIndex().count;const d=new Float32Array(r*3),o=new Uint8Array(r),u=new Uint8Array(r*3),x=new Uint32Array(c);let f=0,p=0;const _=1/e;for(const v of s){const z=v.origin[0]*_,g=v.origin[1]*_,S=v.origin[2]*_,P=v.geometry.getAttribute("aPos").array,U=v.geometry.getAttribute("aFaceId").array,$=v.geometry.getAttribute("aColor").array,G=v.geometry.getIndex().array,M=U.length;for(let i=0;i<M;i++)d[(f+i)*3]=P[i*3]+z,d[(f+i)*3+1]=P[i*3+1]+g,d[(f+i)*3+2]=P[i*3+2]+S,o[f+i]=U[i],u[(f+i)*3]=$[i*3],u[(f+i)*3+1]=$[i*3+1],u[(f+i)*3+2]=$[i*3+2];for(let i=0;i<G.length;i++)x[p+i]=G[i]+f;f+=M,p+=G.length,v.geometry.dispose()}const y=new gi;return y.setAttribute("aPos",new xt(d,3,!1)),y.setAttribute("aFaceId",new xt(o,1,!1)),y.setAttribute("aColor",new xt(u,3,!0)),y.setIndex(new xt(x,1)),y.boundingBox=new la(new R(-40,0,-40),new R(40,80,40)),y.boundingSphere=new wi(new R(0,36,0),64),y}async function xa(E){const e=await fetch(`${E}.gz`);if(e.ok){const r=await e.arrayBuffer(),c=new Uint8Array(r);if(c.length>=2&&c[0]===31&&c[1]===139&&typeof DecompressionStream<"u"){const d=new DecompressionStream("gzip"),o=new Response(r).body.pipeThrough(d);return await new Response(o).arrayBuffer()}return r}const s=await fetch(E);if(!s.ok)throw new Error(`Failed to fetch ${E}: ${s.status}`);return await s.arrayBuffer()}async function Ka(E){const e=await xa(E),s=new ma(e),r=s.u32(),c=s.bytes(r),d=(4-r%4)%4;s.off+=d;const o=JSON.parse(new TextDecoder().decode(c)),u=ws(s,1),x=ws(s,2),f=!!o.has_4x,p=f?ws(s,4):{chunks:x.chunks,totalQuads:x.totalQuads},_=s.u32(),y=[],v=[],z=[];for(let S=0;S<_;S++){const P=s.u32(),U=[],$=[],G=[];for(let M=0;M<P;M++){U.push(ve(s,1));const i=ve(s,2);$.push(i),G.push(f?ve(s,4):i)}y.push(U),v.push($),z.push(G)}const g=[];if(o.sculpted_chars&&o.sculpted_chars.length>0&&s.off<e.byteLength){const S=s.u32();for(let P=0;P<S;P++){const U=ve(s,1),$=ve(s,2),G=ve(s,4);g.push({g1x:U,g2x:$,g4x:G})}}return{meta:o,static1x:u.chunks,static2x:x.chunks,static4x:p.chunks,knights1x:y,knights2x:v,knights4x:z,sculpted:g,stats:{chunks1x:u.chunks.length,quads1x:u.totalQuads,chunks2x:x.chunks.length,quads2x:x.totalQuads,chunks4x:p.chunks.length,quads4x:p.totalQuads,bytes3d:e.byteLength}}}function ja(){const E=17.320508,e=10,s=20,r=[0,0],c=[0,s],d=[E,e],o=[E,-e],u=[0,-s],x=[-E,-e],f=[-E,e],p=[r,d,c,f,r,d,o,u,r,u,x,f],_=[0,0,0,0,1,1,1,1,3,3,3,3],y=new Float32Array(24);for(let z=0;z<12;z++)y[z*2]=p[z][0],y[z*2+1]=p[z][1];const v=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:y,faceIds:new Float32Array(_),indices:v}}const mi=ja();function xi(E){const e=E.u32(),s=E.bytes(e*12),r=new DataView(s.buffer,s.byteOffset,s.byteLength),c=new Int16Array(e*4),d=new Uint8Array(e*4);for(let u=0;u<e;u++){const x=u*12,f=u*4;c[f]=r.getInt16(x,!0),c[f+1]=r.getInt16(x+2,!0),c[f+2]=r.getInt16(x+4,!0),c[f+3]=r.getUint16(x+6,!0),d[f]=s[x+8],d[f+1]=s[x+9],d[f+2]=s[x+10],d[f+3]=s[x+11]}const o=new vi;return o.setAttribute("aStampPos",new xt(mi.stampPos,2)),o.setAttribute("aFaceId",new xt(mi.faceIds,1)),o.setIndex(new xt(mi.indices,1)),o.setAttribute("aVoxel",new ye(c,4,!1)),o.setAttribute("aColor",new ye(d,4,!0)),o.instanceCount=e,{geo:o,count:e}}async function Qa(E){const e=await xa(E),s=new ma(e),r=xi(s),c=xi(s),d=s.u32(),o=[];for(let u=0;u<d;u++){const x=s.u32(),f=[];for(let p=0;p<x;p++)f.push(xi(s).geo);o.push(f)}return{heroStatic:r.geo,fullStatic:c.geo,heroCount:r.count,fullCount:c.count,knights:o,bytes2d:e.byteLength}}const ms=2048,xs=1024,At=256,qt=128,ia=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],aa=[new R(0,1,0),new R(0,1,0),new R(0,0,-1),new R(0,0,1),new R(0,1,0),new R(0,1,0)];function _s(E,e){const s=new ua(E,e,{minFilter:vs,magFilter:vs,format:fa,type:da,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=ha,s}class Ja{constructor(e,s,r){h(this,"keyStaticRT");h(this,"keyDynRT");h(this,"plStaticAtlasRT");h(this,"plDynAtlasRT");h(this,"keyCam");h(this,"keyOrthoSize");h(this,"keyViewMat");h(this,"plCam");h(this,"orthoMat1x");h(this,"orthoMat2x");h(this,"orthoMat4x");h(this,"pointMat1x");h(this,"pointMat2x");h(this,"pointMat4x");h(this,"clearColor",new gs(1,1,0));this.keyStaticRT=_s(ms,ms),this.keyDynRT=_s(xs,xs),this.plStaticAtlasRT=_s(At*8,At*6),this.plDynAtlasRT=_s(qt*6,qt);const c=new R().addVectors(e,s).multiplyScalar(.5),d=new R().subVectors(s,e);this.keyOrthoSize=Math.max(d.x,d.y,d.z)*1.15;const o=this.keyOrthoSize*.5,u=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new He(-o,o,o,-o,10,u*2.6),this.keyCam.position.copy(c).addScaledVector(r,u),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(c),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new Fa(90,1,1,220);const x=p=>new ae({glslVersion:oe,vertexShader:Ia,fragmentShader:ca,uniforms:{uStride:{value:p}},side:bs}),f=p=>new ae({glslVersion:oe,vertexShader:Ga,fragmentShader:Aa,uniforms:{uStride:{value:p},uLightOrigin:{value:new R}},side:bs});this.orthoMat1x=x(1),this.orthoMat2x=x(2),this.orthoMat4x=x(4),this.pointMat1x=f(1),this.pointMat2x=f(2),this.pointMat4x=f(4)}bakeStatic(e,s,r,c=1){const d=performance.now(),o=e.getClearColor(new gs),u=e.getClearAlpha();s.overrideMaterial=c===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,ms,ms),this.keyStaticRT.scissorTest=!1,e.setRenderTarget(this.keyStaticRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const x=c===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=x,this.plStaticAtlasRT.viewport.set(0,0,At*8,At*6),this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(this.plStaticAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1);for(let f=0;f<Math.min(8,r.length);f++){const p=r[f],_=new R(p.pos[0],p.pos[1],p.pos[2]);x.uniforms.uLightOrigin.value.copy(_),this.plCam.far=p.radius+8,this.plCam.updateProjectionMatrix();for(let y=0;y<6;y++){this.plCam.position.copy(_),this.plCam.up.copy(aa[y]),this.plCam.lookAt(_.clone().add(ia[y])),this.plCam.updateMatrixWorld(!0);const v=f*At,z=y*At;this.plStaticAtlasRT.viewport.set(v,z,At,At),this.plStaticAtlasRT.scissor.set(v,z,At,At),this.plStaticAtlasRT.scissorTest=!0,e.setRenderTarget(this.plStaticAtlasRT),e.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(o,u),performance.now()-d}updateDynamic(e,s,r,c,d){const o=e.getClearColor(new gs),u=e.getClearAlpha();this.keyDynRT.viewport.set(0,0,xs,xs),this.keyDynRT.scissorTest=!1,e.setRenderTarget(this.keyDynRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const x=d===4?this.pointMat4x:d===2?this.pointMat2x:this.pointMat1x,f=new R(c.pos[0],c.pos[1],c.pos[2]);x.uniforms.uLightOrigin.value.copy(f),r.overrideMaterial=x,this.plDynAtlasRT.viewport.set(0,0,qt*6,qt),this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(this.plDynAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),this.plCam.far=c.radius+8,this.plCam.updateProjectionMatrix();for(let p=0;p<6;p++){this.plCam.position.copy(f),this.plCam.up.copy(aa[p]),this.plCam.lookAt(f.clone().add(ia[p])),this.plCam.updateMatrixWorld(!0);const _=p*qt;this.plDynAtlasRT.viewport.set(_,0,qt,qt),this.plDynAtlasRT.scissor.set(_,0,qt,qt),this.plDynAtlasRT.scissorTest=!0,e.setRenderTarget(this.plDynAtlasRT),e.render(r,this.plCam)}r.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(o,u)}}const te=Math.SQRT2,ee=Math.sqrt(6);class to{constructor(){h(this,"staticTriRT");h(this,"triRT");h(this,"blendTriRT");h(this,"triCam",new He(-100,100,100,-100,10,2500));h(this,"quadScene",new ce);h(this,"quadCam",new He(-1,1,1,-1,0,1));h(this,"quadMat");h(this,"lastCacheKey","");h(this,"texW",64);h(this,"texH",64);h(this,"blendTexW",64);h(this,"blendTexH",64);h(this,"lastStaticBakeMs",0);h(this,"uCenter",0);h(this,"vCenter",0);h(this,"uHalf",10);h(this,"vHalf",10);h(this,"c0",0);h(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ae({glslVersion:oe,vertexShader:Wa,fragmentShader:La,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Gt},uLatticeHalf:{value:new Gt},uGridOrigin:{value:new Gt},uTexSize:{value:new Gt(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Gt},uLatticeHalfB:{value:new Gt},uGridOriginB:{value:new Gt},uTexSizeB:{value:new Gt(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const e=new lt(new Da(2,2),this.quadMat);e.frustumCulled=!1,this.quadScene.add(e)}makeRT(e,s){return new ua(e,s,{minFilter:vs,magFilter:vs,format:fa,type:da,colorSpace:ha,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(e,s){e===this.texW&&s===this.texH||(this.texW=e,this.texH=s,this.staticTriRT.setSize(e,s),this.triRT.setSize(e,s),this.lastCacheKey="")}configureForCamera(e,s,r,c,d,o){const u=e.matrixWorld.elements,x=new R(u[0],u[1],u[2]).normalize(),f=new R(u[4],u[5],u[6]).normalize(),p=r*.5,_=p*c;this.uCenter=s.dot(x)*te/o,this.vCenter=s.dot(f)*ee/o,this.uHalf=_*te/o,this.vHalf=p*ee/o,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const y=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const v=Math.ceil(this.vCenter+this.vHalf)+2,z=Math.max(4,y-this.c0),g=Math.max(4,v-this.r0),S=Math.min(4096,z*3),P=Math.min(2048,g);this.ensureSize(S,P);const U=this.c0-1/6,$=U+S/3,G=this.r0-.5,M=G+P;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(U-this.uCenter)*o/te,this.triCam.right=($-this.uCenter)*o/te,this.triCam.bottom=(G-this.vCenter)*o/ee,this.triCam.top=(M-this.vCenter)*o/ee,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${d}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${o}`}render(e,s,r,c,d,o,u,x,f){let p=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,u){if(o!==this.lastCacheKey){const v=performance.now();e.setRenderTarget(this.staticTriRT),e.setClearColor(d,1),e.clear(!0,!0,!1),e.render(r,this.triCam),this.lastStaticBakeMs=performance.now()-v,this.lastCacheKey=o,e.setRenderTarget(this.triRT),e.clear(!0,!0,!1)}else p=!0;const _=e.properties.get(this.staticTriRT),y=e.properties.get(this.triRT);_.__webglFramebuffer&&y.__webglFramebuffer&&(e.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,_.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,y.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),e.setRenderTarget(this.triRT),e.render(c,this.triCam)}else e.setRenderTarget(this.triRT),e.setClearColor(d,1),e.clear(!0,!0,!1),e.render(r,this.triCam),e.render(c,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,x,f),e.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:p,staticBakeMs:this.lastStaticBakeMs}}renderBlended(e,s,r,c,d,o,u,x,f,p,_,y,v,z,g){v(p),this.configureForCamera(s,r,c,d,o,p),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,e.setRenderTarget(this.triRT),e.setClearColor(f,1),e.clear(!0,!0,!1),e.render(u,this.triCam),e.render(x,this.triCam);const S=this.texW,P=this.texH;v(_);const U=s.matrixWorld.elements,$=new R(U[0],U[1],U[2]).normalize(),G=new R(U[4],U[5],U[6]).normalize(),M=c*.5,i=M*d,H=r.dot($)*te/_,B=r.dot(G)*ee/_,T=i*te/_,O=M*ee/_,C=Math.floor(H-T)-2,Q=Math.ceil(H+T)+2,et=Math.floor(B-O)-2,N=Math.ceil(B+O)+2,I=Math.min(4096,Math.max(4,Q-C)*3),L=Math.min(2048,Math.max(4,N-et));(I!==this.blendTexW||L!==this.blendTexH)&&(this.blendTexW=I,this.blendTexH=L,this.blendTriRT.setSize(I,L));const q=C-1/6,X=q+I/3,_t=et-.5,yt=_t+L;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(q-H)*_/te,this.triCam.right=(X-H)*_/te,this.triCam.bottom=(_t-B)*_/ee,this.triCam.top=(yt-B)*_/ee,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,I,L),this.blendTriRT.scissorTest=!1,e.setRenderTarget(this.blendTriRT),e.setClearColor(f,1),e.clear(!0,!0,!1),e.render(u,this.triCam),e.render(x,this.triCam),this.quadMat.uniforms.uLodMix.value=y,this.quadMat.uniforms.uLatticeCenterB.value.set(H,B),this.quadMat.uniforms.uLatticeHalfB.value.set(T,O),this.quadMat.uniforms.uGridOriginB.value.set(C,et),this.quadMat.uniforms.uTexSizeB.value.set(I,L),e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,z,g),e.render(this.quadScene,this.quadCam),{texW:S,texH:P,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function _a(){const E=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],e=new Float32Array(72),s=new Float32Array(24),r=new Uint16Array(36);let c=0,d=0;for(const o of E){const u=c;for(const x of o.v)e[c*3]=x[0],e[c*3+1]=x[1],e[c*3+2]=x[2],s[c]=o.fid,c++;r[d++]=u,r[d++]=u+1,r[d++]=u+2,r[d++]=u,r[d++]=u+2,r[d++]=u+3}return{position:e,faceId:s,index:r}}function Ee(E,e=.68){const s=[],r=[],c=new Set;for(const u of E){const x=Math.max(1,Math.ceil(u.sx/e)),f=Math.max(1,Math.ceil(u.sy/e)),p=Math.max(1,Math.ceil(u.sz/e));for(let _=0;_<x;_++)for(let y=0;y<f;y++)for(let v=0;v<p;v++){if(!(_===0||_===x-1||y===0||y===f-1||v===0||v===p-1))continue;const g=u.x+(_+.5)/x*u.sx,S=u.y+(y+.5)/f*u.sy,P=u.z+(v+.5)/p*u.sz,U=`${Math.round(g*2)},${Math.round(S*2)},${Math.round(P*2)}`;c.has(U)||(c.add(U),s.push(g,S,P),r.push(u.r,u.g,u.b))}}const d=_a(),o=new vi;return o.setAttribute("position",new xt(d.position,3)),o.setAttribute("aFaceId",new xt(d.faceId,1)),o.setIndex(new xt(d.index,1)),o.setAttribute("aVoxelLocal",new ye(new Float32Array(s),3)),o.setAttribute("aVoxelColor",new ye(new Float32Array(r),3)),o.instanceCount=s.length/3,o}function eo(E,e,s){const r=new ie,c=new ie,d=N=>{const I={value:new R},L={value:new ea},q={value:1},X={value:1},_t=new ae({glslVersion:oe,vertexShader:Ha,fragmentShader:pa,uniforms:{...s,uPropPos:I,uPropRot:L,uPropScale:q,uVoxSize:X,uEmissive:{value:N}},side:bi}),yt=new ae({glslVersion:oe,vertexShader:Va,fragmentShader:ca,uniforms:{uPropPos:I,uPropRot:L,uPropScale:q,uVoxSize:X},side:bs});return{mainMat:_t,shadowMat:yt,posU:I,rotU:L,scaleU:q,voxSizeU:X}},o=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),u=d(1),x=new lt(o,u.mainMat),f=new lt(o,u.shadowMat);x.frustumCulled=!1,f.frustumCulled=!1;const p=new R(E.x+26,E.y+42,E.z-22);r.add(x),c.add(f);const _=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),y=d(1),v=new lt(_,y.mainMat),z=new lt(_,y.shadowMat);v.frustumCulled=!1,z.frustumCulled=!1;const g=new R(e.x-10,e.y+18,e.z+10);r.add(v),c.add(z);const S=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),P=d(0),U=new lt(S,P.mainMat);U.frustumCulled=!1,U.visible=!1,r.add(U);const $=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),G=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),M=[];for(let N=0;N<24;N++){const I=N%3===0,L=d(I?0:1),q=new lt(I?G:$,L.mainMat);q.frustumCulled=!1,q.visible=!1,r.add(q),M.push({mesh:q,mats:L,pos:new R,vel:new R,rot:new ta,rotVel:new R})}let i=99;const H=new ta,B=new Ea,T=new ea;function O(N,I,L,q){H.set(I,L,q),B.makeRotationFromEuler(H),T.setFromMatrix4(B),N.value.copy(T)}function C(N){i=0,P.posU.value.copy(N),U.visible=!0;for(let I=0;I<M.length;I++){const L=M[I],q=I/M.length*Math.PI*2+I%5*.2,X=16+I%7*5;L.pos.copy(N),L.mats.posU.value.copy(N),L.mesh.visible=!0,L.vel.set(Math.cos(q)*X,22+I%6*7,Math.sin(q)*X),L.rot.set(0,0,0),L.rotVel.set(3+I%4,2+I%5,4-I%3)}}function Q(N,I,L){if(u.posU.value.set(p.x+Math.cos(N*.35)*14,p.y+Math.sin(N*1.8)*3,p.z+Math.sin(N*.35)*14),O(u.rotU,Math.sin(N*1.4)*.08,N*.55,Math.cos(N*1.1)*.06),u.voxSizeU.value=L,y.posU.value.set(g.x,g.y+Math.sin(N*2.2)*3.5,g.z),O(y.rotU,N*.9,N*1.35,N*.65),y.voxSizeU.value=L,i<2.2){i+=I;const q=i<.45?.5+i*3.8:Math.max(.1,2.2-(i-.45)*2.6);U.visible=i<1.25,P.scaleU.value=q,P.voxSizeU.value=L,O(P.rotU,i*3.2,i*4.7,i*2.1);for(const X of M)X.vel.y-=55*I,X.pos.addScaledVector(X.vel,I),X.mats.posU.value.copy(X.pos),X.rot.x+=X.rotVel.x*I,X.rot.y+=X.rotVel.y*I,X.rot.z+=X.rotVel.z*I,O(X.mats.rotU,X.rot.x,X.rot.y,X.rot.z),X.mats.scaleU.value=Math.max(.4,1-i/2.6),X.mats.voxSizeU.value=L;if(i>=2.2){U.visible=!1;for(const X of M)X.mesh.visible=!1}}}function et(N){r.visible=N,c.visible=N}return{group:r,shadowGroup:c,update:Q,triggerExplosion:C,setVisible:et}}const oa=[{id:"512",label:"512×256×512 (67M cells / Boss & 96 Rigs)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / Boss & 128 Rigs)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / Boss & 160 Rigs)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / Boss & 200 Rigs)",wx:1024,wy:256,wz:1024,vramMiB:256}],_i=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Shatter",mode:2},{id:"lightning",label:"Chain Lightning",mode:3},{id:"flood",label:"Magma Flood",mode:4},{id:"static",label:"Static (FX Paused)",mode:0}],Le=["Day","Dusk","Night","Dawn"],We=["OFF","Rain","Snow","Embers"],De=["Grand Citadel","Obsidian Sanctum","Mountain Pass"];async function so(E){try{const e=await fetch(E);if(!e.ok)return null;let s;if(E.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const i=new DecompressionStream("gzip");s=await new Response(e.body.pipeThrough(i)).arrayBuffer()}else s=await e.arrayBuffer();const r=new DataView(s),c=new Uint8Array(s);if(r.getUint32(0,!0)!==1196446291||r.getUint32(4,!0)!==1)return null;const d=r.getUint32(8,!0),o=r.getUint32(12,!0),u=r.getUint32(16,!0),x=r.getUint32(20,!0),f=r.getUint32(24,!0),p=r.getUint32(28,!0);let _=32;const y=d*16,v=c.slice(_,_+y);_+=y;const z=[];for(let i=0;i<o;i++)z.push({voxelOffset:r.getUint32(_,!0),voxelCount:r.getUint32(_+4,!0),width:r.getUint32(_+8,!0),height:r.getUint32(_+12,!0),depth:r.getUint32(_+16,!0),originX:r.getUint32(_+20,!0),originY:r.getUint32(_+24,!0),originZ:r.getUint32(_+28,!0)}),_+=32;const g=u*4,S=c.slice(_,_+g);_+=g;const P=x*8,U=c.slice(_,_+P);_+=P;const $=[];for(let i=0;i<f;i++)$.push({frameCount:r.getUint32(_,!0),fps:r.getUint32(_+4,!0)}),_+=8;const G=f*p*12*16,M=c.slice(_,_+G);return{paletteBytes:v,assets:z,staticVoxelBytes:S,rigVoxelBytes:U,rigVoxelCount:x,clips:$,clipFrameBytes:M}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const io=`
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
@group(0) @binding(5) var<uniform> u: FrameUniforms;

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

  let terrain_top = clamp(i32(round(base_h + crater_delta + heave)), 2, wy_i - 28);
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
    max(struct_top, water_level),
    max(tree_top, max(select(0, debris_y1, has_debris), select(0, lightning_y1, is_lightning_arc)))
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
          if (crater_magma > 0.28 && depth < 2 && crack_noise > 0.35) {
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
          if (flood_lava) {
            mat = select(34u, 33u, crack_noise > 0.62 && y == water_level - 1);
            col_fx = col_fx + 1u;
          } else if (is_ring_glow && y == water_level - 1) {
            mat = 32u;
            col_fx = col_fx + 1u;
          } else {
            mat = select(11u, 12u, y == water_level - 1 && fine > 0.86);
          }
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
`,ao=`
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
`,oo=`
struct Particle {
  pos_life: vec4<f32>,
  vel_mat: vec4<f32>,
};

struct ParticleUniforms {
  sim_params: vec4<f32>,   // x=time_s, y=dt, z=weather_mode, w=fx_mode
  burst_origin: vec4<f32>, // xy=blast_xz, z=burst_trigger, w=num_craters
  world_dim: vec4<u32>,    // x=wx, y=wy, z=wz, w=bx
  brick_dim: vec4<u32>,    // x=bx, y=by, z=bz, w=0
};

@group(0) @binding(0) var<storage, read> surface_y: array<i32>;
@group(0) @binding(1) var<storage, read> craters: array<vec4<f32>, 32>;
@group(0) @binding(2) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(3) var<storage, read_write> voxels: array<atomic<u32>>;
@group(0) @binding(4) var<storage, read_write> brick_occ: array<atomic<u32>>;
@group(0) @binding(5) var<uniform> pu: ParticleUniforms;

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
  let scale_r = wx_f / 512.0;

  let t = pu.sim_params.x;
  let dt = clamp(pu.sim_params.y, 0.004, 0.045);
  let weather_mode = i32(round(pu.sim_params.z));
  let fx_mode = i32(round(pu.sim_params.w));
  let n_craters = clamp(i32(round(pu.burst_origin.w)), 0, 32);

  let p = particles[pid];

  // 2,048 roof-colliding GPU voxel weather particles
  if (pid >= 63488u) {
    if (weather_mode == 0) { return; }
    let wid = pid - 63488u;
    var life = p.pos_life.w;
    var pos = p.pos_life.xyz;
    var vel = p.vel_mat.xyz;

    if (life <= 0.0 || pos.x < 2.0 || pos.x > wx_f - 2.0 || pos.z < 2.0 || pos.z > wz_f - 2.0 || pos.y < 10.0 || pos.y > wy_f - 3.0) {
      let sd = wid * 1973u + u32(t * 60.0) * 9277u;
      pos = vec3<f32>(
        4.0 + rand01(sd + 1u) * (wx_f - 8.0),
        (wy_f * 0.62) + rand01(sd + 2u) * (wy_f * 0.34),
        4.0 + rand01(sd + 3u) * (wz_f - 8.0)
      );
      if (weather_mode == 1) {
        vel = vec3<f32>(8.0, -110.0 - rand01(sd + 4u) * 35.0, 4.0);
      } else if (weather_mode == 2) {
        vel = vec3<f32>((rand01(sd + 4u) - 0.5) * 14.0, -24.0 - rand01(sd + 5u) * 10.0, (rand01(sd + 6u) - 0.5) * 14.0);
      } else {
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
    particles[pid].pos_life = vec4<f32>(pos, life);
    particles[pid].vel_mat = vec4<f32>(vel, f32(weather_mode));
    return;
  }

  // 63,488 Destructible Voxel Debris & Flashy Spell Sparks
  var pos = p.pos_life.xyz;
  var life = p.pos_life.w;
  var vel = p.vel_mat.xyz;
  var mat = u32(round(p.vel_mat.w));

  var spawn_now = false;
  var spawn_xz = vec2<f32>(wx_f * 0.5, wz_f * 0.5);
  var burst_speed = 65.0;

  if (pu.burst_origin.z > 0.5 && life <= 0.0) {
    let bucket = (u32(t * 17.0) % 12u) * 4096u;
    if (pid >= bucket && pid < bucket + 4096u) {
      spawn_now = true;
      spawn_xz = pu.burst_origin.xy;
      burst_speed = 86.0;
    }
  } else if (life <= 0.0 && (fx_mode > 0 || n_craters > 0)) {
    let stride = select(900u, 640u, fx_mode == 2 || fx_mode == 3);
    if (((pid + u32(t * 60.0)) % stride) == 0u) {
      if (n_craters > 0 && (pid & 1u) == 0u) {
        let cr = craters[pid % u32(n_craters)];
        spawn_xz = cr.xy;
        burst_speed = 46.0;
        spawn_now = true;
      } else if (fx_mode > 0) {
        let ang = rand01(pid * 31u + u32(t * 120.0)) * 6.28318;
        let r = select(60.0 + fract(t * 0.25) * 145.0, 35.0 + rand01(pid * 73u) * 165.0, fx_mode == 3) * scale_r;
        spawn_xz = vec2<f32>(wx_f * 0.5, wz_f * 0.5) + vec2<f32>(cos(ang), sin(ang)) * r;
        burst_speed = select(52.0, 74.0, fx_mode == 2);
        spawn_now = true;
      }
    }
  }

  if (spawn_now) {
    let sd = pid * 2654435761u + u32(t * 1000.0);
    let ang = rand01(sd + 1u) * 6.28318;
    let rad = rand01(sd + 2u) * 14.0 * scale_r;
    let sx = clamp(spawn_xz.x + cos(ang) * rad, 4.0, wx_f - 5.0);
    let sz = clamp(spawn_xz.y + sin(ang) * rad, 4.0, wz_f - 5.0);
    let gy = surface_y[u32(sz) * pu.world_dim.x + u32(sx)];
    pos = vec3<f32>(sx, f32(gy + 3), sz);
    let horiz = (0.25 + rand01(sd + 3u) * 0.95) * burst_speed;
    let upv = (0.55 + rand01(sd + 4u) * 0.95) * burst_speed;
    vel = vec3<f32>(cos(ang) * horiz, upv, sin(ang) * horiz);
    life = 0.7 + rand01(sd + 5u) * 1.6;
    let m_r = rand01(sd + 6u);
    if (fx_mode == 3) {
      mat = select(36u, 35u, m_r > 0.5);
    } else if (fx_mode == 2 || fx_mode == 4 || pu.burst_origin.z > 0.5) {
      mat = select(select(select(2u, 8u, m_r > 0.18), 33u, m_r > 0.40), 34u, m_r > 0.65);
    } else {
      mat = select(select(8u, 35u, m_r > 0.25), 32u, m_r > 0.55);
    }
  } else if (life > 0.0) {
    vel.y = vel.y - 78.0 * dt;
    pos = pos + vel * dt;
    life = life - dt;

    if (pos.x < 2.0 || pos.x > wx_f - 3.0 || pos.z < 2.0 || pos.z > wz_f - 3.0 || pos.y > wy_f - 4.0) {
      life = 0.0;
    } else {
      let gx = clamp(i32(pos.x), 0, wx_i - 1);
      let gz = clamp(i32(pos.z), 0, wz_i - 1);
      let gnd = surface_y[u32(gz) * pu.world_dim.x + u32(gx)];
      let water_lvl = 18;
      if (i32(pos.y) <= max(gnd, water_lvl)) {
        if (gnd < water_lvl) {
          pos.y = f32(water_lvl + 1);
          vel.y = abs(vel.y) * 0.45 + 14.0;
          vel.x = vel.x * 0.65;
          vel.z = vel.z * 0.65;
          mat = 12u;
        } else {
          pos.y = f32(gnd + 1);
          vel.y = abs(vel.y) * 0.52;
          vel.x = vel.x * 0.72;
          vel.z = vel.z * 0.72;
          if (vel.y < 8.0) { life = min(life, 0.25); }
        }
      }
    }
  }

  if (life > 0.0) {
    let wx = i32(pos.x);
    let wy = i32(pos.y);
    let wz = i32(pos.z);
    write_voxel_atomic(wx, wy, wz, mat);
    if ((pid & 3u) == 0u && life > 0.45) {
      write_voxel_atomic(wx + 1, wy, wz, mat);
      write_voxel_atomic(wx, wy + 1, wz, mat);
      write_voxel_atomic(wx, wy, wz + 1, mat);
    }
  }

  particles[pid].pos_life = vec4<f32>(pos, max(0.0, life));
  particles[pid].vel_mat = vec4<f32>(vel, f32(mat));
}
`,ro=`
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
@group(0) @binding(5) var<storage, read> tactical_masks: array<u32, 64>;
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
`,no=`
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
`,lo=`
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
`,co=`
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
`,uo=`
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
`;function se(E,e,s,r){return(E&3|(e&255)<<8|(s&255)<<16|(r&255)<<24)>>>0}function ra(E,e,s){return(E&255|(e&255)<<8|(s&255)<<16)>>>0}class yi{constructor(e,s,r,c,d,o,u,x,f,p,_,y,v,z,g){h(this,"canvas");h(this,"adapterName");h(this,"maxStorageMiB");h(this,"availableTiers");h(this,"hasRealAssets");h(this,"device");h(this,"context");h(this,"canvasFormat");h(this,"fxPipe");h(this,"stampPipe");h(this,"particlesPipe");h(this,"renderPipe");h(this,"bloomHPipe");h(this,"bloomVPipe");h(this,"postPipe");h(this,"blitPipe");h(this,"sampler");h(this,"pack");h(this,"uniformBuf");h(this,"stampUniformBuf");h(this,"particleUniformBuf");h(this,"bloomDimsBuf");h(this,"postUniformBuf");h(this,"statsBuf");h(this,"statsReadBuf");h(this,"paletteBuf");h(this,"staticVoxBuf");h(this,"rigVoxBuf");h(this,"clipFramesBuf");h(this,"instancesBuf");h(this,"lightsBuf");h(this,"cratersBuf");h(this,"particlesBuf");h(this,"tacticalMasksBuf");h(this,"statsZero",new Uint32Array(4));h(this,"statsPending",!1);h(this,"voxelBuf");h(this,"brickBuf");h(this,"heightBuf");h(this,"hdrTex");h(this,"bloomATex");h(this,"bloomBTex");h(this,"outTex");h(this,"fxBindGroup");h(this,"stampBindGroup");h(this,"particlesBindGroup");h(this,"renderBindGroup");h(this,"bloomHBindGroup");h(this,"bloomVBindGroup");h(this,"postBindGroup");h(this,"blitBindGroup");h(this,"texW",0);h(this,"texH",0);h(this,"halfW",0);h(this,"halfH",0);h(this,"tierIdx",0);h(this,"fxPresetIdx",0);h(this,"todIdx",0);h(this,"weatherIdx",0);h(this,"mapIdx",0);h(this,"tacticalOn",!1);h(this,"uniformF32",new Float32Array(32));h(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));h(this,"stampUniformU32",new Uint32Array(8));h(this,"particleUniformF32",new Float32Array(16));h(this,"particleUniformU32",new Uint32Array(this.particleUniformF32.buffer));h(this,"bloomDimsF32",new Float32Array(4));h(this,"postUniformF32",new Float32Array(4));h(this,"instancesBufCpu",new Int32Array(384*8));h(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));h(this,"lightsBufCpu",new Float32Array(128));h(this,"cratersBufCpu",new Float32Array(128));h(this,"tacticalMasksCpu",new Uint32Array(64));h(this,"craters",[]);h(this,"craterRing",0);h(this,"cursorX",256);h(this,"cursorZ",256);h(this,"cursorActive",!1);h(this,"pendingBurstX",256);h(this,"pendingBurstZ",256);h(this,"pendingBurst",!1);h(this,"tacUnits",[]);h(this,"selectedUnitIdx",2);h(this,"movePath",[]);h(this,"pathStep",0);h(this,"lastStampedVox",0);h(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64,craterCount:0});this.canvas=e,this.device=s,this.context=r,this.canvasFormat=c,this.adapterName=d,this.maxStorageMiB=o,this.pack=g,this.hasRealAssets=g!==null,this.availableTiers=oa.filter(P=>P.vramMiB<=o),this.availableTiers.length===0&&(this.availableTiers=[oa[0]]),this.fxPipe=u,this.stampPipe=x,this.particlesPipe=f,this.renderPipe=p,this.bloomHPipe=_,this.bloomVPipe=y,this.postPipe=v,this.blitPipe=z,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.particleUniformBuf=s.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bloomDimsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.postUniformBuf=s.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const S=(P,U)=>{const $=P&&P.byteLength>0?P.byteLength:U,G=s.createBuffer({size:$,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return P&&P.byteLength>0&&s.queue.writeBuffer(G,0,P.buffer,P.byteOffset,P.byteLength),G};this.paletteBuf=S(g?g.paletteBytes:null,4096),this.staticVoxBuf=S(g?g.staticVoxelBytes:null,64),this.rigVoxBuf=S(g?g.rigVoxelBytes:null,64),this.clipFramesBuf=S(g?g.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:384*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.cratersBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.particlesBuf=s.createBuffer({size:65536*32,usage:GPUBufferUsage.STORAGE}),this.tacticalMasksBuf=s.createBuffer({size:256,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.initTacticalUnits(),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(e){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[s,r]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),so("./srpg_pack.bin.gz")]);if(!s)return null;const c=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),d=Math.min(s.limits.maxBufferSize,256*1024*1024),o=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:c,maxBufferSize:d}}),u=e.getContext("webgpu");if(!u)return null;const x=navigator.gpu.getPreferredCanvasFormat();u.configure({device:o,format:x,alphaMode:"opaque"});const f=s.info,p=(f==null?void 0:f.description)||(f==null?void 0:f.device)||(f==null?void 0:f.vendor)||"WebGPU Hardware",_=Math.floor(o.limits.maxStorageBufferBindingSize/(1024*1024)),y=i=>o.createComputePipeline({layout:"auto",compute:{module:o.createShaderModule({code:i}),entryPoint:"main"}}),v=y(io),z=y(ao),g=y(oo),S=y(ro),P=y(no),U=y(lo),$=y(co),G=o.createShaderModule({code:uo}),M=o.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"vs"},fragment:{module:G,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}});return new yi(e,o,u,x,p,_,v,z,g,S,P,U,$,M,r)}catch(s){return console.warn("[webgpu] Init failed, falling back to WebGL2:",s),null}}initTacticalUnits(){const e=[[11,20],[13,21],[15,22],[17,22],[19,21],[21,20]],s=[[11,11],[13,10],[15,9],[17,9],[19,10],[21,11]];this.tacUnits=[];for(const[r,c]of e)this.tacUnits.push({team:0,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:2,hp:100,moveRange:6,clipId:0,actionTimer:0});for(const[r,c]of s)this.tacUnits.push({team:1,tileX:r,tileZ:c,posX:r*16+8,posZ:c*16+8,rot4:0,hp:90,moveRange:5,clipId:0,actionTimer:0});this.selectedUnitIdx=2,this.movePath=[],this.pathStep=0}tileMoveCost(e,s){if(e<1||s<1||e>=31||s>=31)return 99;const r=this.tier.wx/512,c=(e*16+8)*r,d=(s*16+8)*r;for(const o of this.craters){const u=c-o.cx,x=d-o.cz,f=u*u+x*x;if(f<(o.radius*.58)**2)return 99;if(f<(o.radius*1.08)**2)return 2}if(this.mapIdx===0){const o=e*16+8-256,u=s*16+8-256,x=o*o+u*u,f=Math.abs(o)<18||Math.abs(u)<18;if(x>14884&&x<21904&&!f||Math.abs(o)<24&&Math.abs(u)<24)return 99}return 1}recomputeTacticalMasks(){this.tacticalMasksCpu.fill(0);const e=this.tacUnits[this.selectedUnitIdx];if(!e||e.hp<=0){this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu);return}const s=new Int32Array(1024).fill(999);s[e.tileZ*32+e.tileX]=0,this.tacticalMasksCpu[e.tileZ]|=1<<e.tileX>>>0;const r=[[1,0],[-1,0],[0,1],[0,-1]];for(let c=0;c<12;c++){let d=!1;for(let o=1;o<31;o++)for(let u=1;u<31;u++){const x=s[o*32+u];if(!(x>=e.moveRange))for(const[f,p]of r){const _=u+f,y=o+p,v=this.tileMoveCost(_,y);if(v>=99)continue;const z=x+v;z<=e.moveRange&&z<s[y*32+_]&&(s[y*32+_]=z,this.tacticalMasksCpu[y]|=1<<_>>>0,d=!0)}}if(!d)break}for(let c=this.pathStep;c<this.movePath.length;c++){const d=this.movePath[c];this.tacticalMasksCpu[32+d.z]|=1<<d.x>>>0}this.device.queue.writeBuffer(this.tacticalMasksBuf,0,this.tacticalMasksCpu)}commandMoveToWorld(e,s){const r=this.tier.wx/512,c=Math.max(1,Math.min(30,Math.floor(e/r/16))),d=Math.max(1,Math.min(30,Math.floor(s/r/16)));for(let z=0;z<this.tacUnits.length;z++){const g=this.tacUnits[z];if(g.team===0&&g.hp>0&&Math.abs(g.tileX-c)<=1&&Math.abs(g.tileZ-d)<=1)return this.selectedUnitIdx=z,this.movePath=[],this.pathStep=0,this.recomputeTacticalMasks(),!0}const o=this.tacUnits[this.selectedUnitIdx];if(!o||this.tileMoveCost(c,d)>=99)return!1;const u=new Int32Array(1024).fill(999),x=new Int32Array(1024).fill(-1),f=o.tileZ*32+o.tileX,p=d*32+c;u[f]=0;const _=[[1,0],[-1,0],[0,1],[0,-1]];for(let z=0;z<20;z++){let g=!1;for(let S=1;S<31;S++)for(let P=1;P<31;P++){const U=S*32+P,$=u[U];if(!($>=o.moveRange))for(const[G,M]of _){const i=P+G,H=S+M,B=this.tileMoveCost(i,H);if(B>=99)continue;const T=$+B,O=H*32+i;T<=o.moveRange&&T<u[O]&&(u[O]=T,x[O]=U,g=!0)}}if(!g)break}if(u[p]>o.moveRange)return!1;const y=[];let v=p;for(let z=0;v!==f&&v>=0&&z<64;z++)y.push({x:v%32,z:Math.floor(v/32)}),v=x[v];return this.movePath=y.reverse(),this.pathStep=0,this.recomputeTacticalMasks(),this.movePath.length>0}stepTacticalUnits(e){for(const r of this.tacUnits)r.actionTimer>0&&(r.actionTimer-=e,r.actionTimer<=0&&(r.actionTimer=0,r.clipId=0));const s=this.tacUnits[this.selectedUnitIdx];if(s&&this.pathStep<this.movePath.length){const r=this.movePath[this.pathStep],c=r.x*16+8,d=r.z*16+8,o=c-s.posX,u=d-s.posZ,x=Math.hypot(o,u),f=76*e;s.clipId=1,Math.abs(o)>Math.abs(u)?s.rot4=o>0?1:3:s.rot4=u>0?0:2,x<=f?(s.posX=c,s.posZ=d,s.tileX=r.x,s.tileZ=r.z,this.pathStep++,this.pathStep>=this.movePath.length&&(s.clipId=0,this.recomputeTacticalMasks())):(s.posX+=o/x*f,s.posZ+=u/x*f)}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return _i[this.fxPresetIdx]}get todLabel(){return Le[this.todIdx]}get weatherLabel(){return We[this.weatherIdx]}get mapLabel(){return De[this.mapIdx]}get isTacticalOn(){return this.tacticalOn}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%_i.length,this.fxPreset}setFxPreset(e){const s=_i.findIndex(r=>r.id===e);s>=0&&(this.fxPresetIdx=s)}cycleTod(){return this.todIdx=(this.todIdx+1)%Le.length,this.todLabel}setTod(e){this.todIdx=(e%Le.length+Le.length)%Le.length}cycleWeather(){return this.weatherIdx=(this.weatherIdx+1)%We.length,this.weatherLabel}setWeather(e){this.weatherIdx=(e%We.length+We.length)%We.length}cycleMap(){return this.mapIdx=(this.mapIdx+1)%De.length,this.recomputeTacticalMasks(),this.mapLabel}setMap(e){this.mapIdx=(e%De.length+De.length)%De.length,this.recomputeTacticalMasks()}toggleTactics(){return this.tacticalOn=!this.tacticalOn,this.tacticalOn&&this.recomputeTacticalMasks(),this.tacticalOn}setTactics(e){this.tacticalOn=e,e&&this.recomputeTacticalMasks()}setTierById(e){const s=this.availableTiers.findIndex(r=>r.id===e);return s<0?!1:(this.setTier(s),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const s=this.tier,r=s.wx>>>3,c=s.wy>>>3,d=s.wz>>>3,o=r*c*d,u=o*512,x=o*4,f=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:u,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.craters=[],this.craterRing=0,this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:o,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((u+x+f+65536*32)/(1024*1024)*10)/10,craterCount:0},this.recomputeTacticalMasks(),this.rebuildBindGroups()}screenToGround(e,s,r,c=34){const d=Math.cos(e.pitch),o=Math.sin(e.pitch),u=Math.cos(e.yaw),x=Math.sin(e.yaw),f=d*u,p=-o,_=d*x,y=-x,v=u,z=-v*p,g=v*f-y*_,S=y*p,P=this.texW/Math.max(1,this.texH),U=e.orthoH*.5,$=this.tier.wx*1.05,G=e.camX-f*$+y*(s*U*P)+z*(r*U),M=e.camY-p*$+g*(r*U),i=e.camZ-_*$+v*(s*U*P)+S*(r*U),H=p<-.01?(c-M)/p:$;return[Math.max(8,Math.min(this.tier.wx-8,G+f*H)),Math.max(8,Math.min(this.tier.wz-8,i+_*H))]}setCursor(e,s,r){this.cursorX=e,this.cursorZ=s,this.cursorActive=r}addCrater(e,s,r,c){const d={cx:e,cz:s,radius:r,bornTimeS:c};this.craters.length<32?this.craters.push(d):this.craters[this.craterRing%32]=d,this.craterRing++,this.lastStats.craterCount=this.craters.length,this.pendingBurstX=e,this.pendingBurstZ=s,this.pendingBurst=!0;const o=this.tier.wx/512;for(const u of this.tacUnits)u.team===1&&u.hp>0&&Math.hypot(u.posX*o-e,u.posZ*o-s)<=r*1.4&&(u.hp=Math.max(0,u.hp-45),u.clipId=3,u.actionTimer=.65);this.recomputeTacticalMasks()}clearCraters(){this.craters=[],this.craterRing=0,this.lastStats.craterCount=0,this.initTacticalUnits(),this.recomputeTacticalMasks()}resize(e,s){const r=Math.min(window.devicePixelRatio||1,1.5),c=Math.max(64,Math.floor(e*r)),d=Math.max(64,Math.floor(s*r));if(c===this.texW&&d===this.texH)return;this.texW=c,this.texH=d,this.halfW=Math.max(32,c>>>1),this.halfH=Math.max(32,d>>>1),this.canvas.width=c,this.canvas.height=d,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.hdrTex&&this.hdrTex.destroy(),this.bloomATex&&this.bloomATex.destroy(),this.bloomBTex&&this.bloomBTex.destroy(),this.outTex&&this.outTex.destroy();const o=GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING;this.hdrTex=this.device.createTexture({size:[c,d,1],format:"rgba16float",usage:o}),this.bloomATex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.bloomBTex=this.device.createTexture({size:[this.halfW,this.halfH,1],format:"rgba16float",usage:o}),this.outTex=this.device.createTexture({size:[c,d,1],format:"rgba8unorm",usage:o}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups()}rebuildBindGroups(){const e=this.hdrTex.createView(),s=this.bloomATex.createView(),r=this.bloomBTex.createView(),c=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.uniformBuf}}]}),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.cratersBuf}},{binding:6,resource:{buffer:this.voxelBuf}},{binding:7,resource:{buffer:this.brickBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.particlesBindGroup=this.device.createBindGroup({layout:this.particlesPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.heightBuf}},{binding:1,resource:{buffer:this.cratersBuf}},{binding:2,resource:{buffer:this.particlesBuf}},{binding:3,resource:{buffer:this.voxelBuf}},{binding:4,resource:{buffer:this.brickBuf}},{binding:5,resource:{buffer:this.particleUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:{buffer:this.cratersBuf}},{binding:5,resource:{buffer:this.tacticalMasksBuf}},{binding:6,resource:e},{binding:7,resource:{buffer:this.uniformBuf}}]}),this.bloomHBindGroup=this.device.createBindGroup({layout:this.bloomHPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:s},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.bloomVBindGroup=this.device.createBindGroup({layout:this.bloomVPipe.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:r},{binding:2,resource:{buffer:this.bloomDimsBuf}}]}),this.postBindGroup=this.device.createBindGroup({layout:this.postPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:r},{binding:2,resource:c},{binding:3,resource:{buffer:this.postUniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:c},{binding:1,resource:this.sampler}]})}buildAndUploadCraters(){const e=this.cratersBufCpu,s=Math.min(32,this.craters.length);for(let r=0;r<s;r++){const c=this.craters[r];e[r*4+0]=c.cx,e[r*4+1]=c.cz,e[r*4+2]=c.radius,e[r*4+3]=c.bornTimeS}s>0&&this.device.queue.writeBuffer(this.cratersBuf,0,e.buffer,0,s*16)}buildAndUploadInstances(e){const s=this.pack;if(!s)return{count:0,maxVox:0};const r=this.tier,c=r.wx>>>1,d=r.wz>>>1,o=r.wx/512,u=r.wy>=256?1:2,x=r.id==="268m"?188:r.id==="1024"?148:r.id==="768"?116:84,f=this.instancesBufCpu,p=this.instancesBufU32;let _=0,y=s.rigVoxelCount,v=0;const z=(B,T,O,C,Q,et,N,I)=>{if(_>=384)return;const L=_*8;f[L+0]=B|0,f[L+1]=T|0,f[L+2]=O|0,p[L+3]=C>>>0,p[L+4]=Q>>>0,p[L+5]=et>>>0,p[L+6]=N>>>0,p[L+7]=I>>>0,N>y&&(y=N),v+=N,_++},g=(B,T,O,C,Q)=>{if(B>=s.assets.length)return;const et=s.assets[B],N=Q>1?128|Q:1;z(Math.round(T*o),0,Math.round(O*o),se(C,N,et.originX,et.originZ),2,et.voxelOffset,et.voxelCount,0)},S=s.assets[0];z(c,0,d,se(2,u,S.originX,S.originZ),0,S.voxelOffset,S.voxelCount,0);const P=s.assets[1],U=Math.round(Math.sin(e*2.5)*4+5),$=Math.round(36*o);z(c-$,U,d-$,se(0,u,P.originX,P.originZ),0,P.voxelOffset,P.voxelCount,0),z(c+$,U,d-$,se(3,u,P.originX,P.originZ),0,P.voxelOffset,P.voxelCount,0);const G=s.assets[2],M=Math.round(40*o);z(c-Math.round(28*o),0,d+M,se(2,u,G.originX,G.originZ),0,G.voxelOffset,G.voxelCount,0),z(c+Math.round(28*o),0,d+M,se(2,u,G.originX,G.originZ),0,G.voxelOffset,G.voxelCount,0),s.assets.length>=14&&(g(6,256,360,0,3),g(6,256,152,2,3),g(7,152,256,1,3),g(7,360,256,3,3),g(5,188,362,0,2),g(5,324,362,0,2),g(5,188,150,2,2),g(5,324,150,2,2),g(11,206,306,0,3),g(11,306,306,0,3),g(11,206,206,0,3),g(11,306,206,0,3),g(12,178,322,0,2),g(12,334,322,0,2),g(12,178,190,0,2),g(12,334,190,0,2),g(9,112,384,0,2),g(9,400,384,1,2),g(9,112,128,2,2),g(9,400,128,3,2),g(13,148,330,0,2),g(13,364,330,0,2));for(let B=0;B<this.tacUnits.length;B++){const T=this.tacUnits[B];if(T.hp<=0)continue;const O=s.clips[T.clipId%s.clips.length],C=Math.floor(e*(O.fps||8)+B*.5)%Math.max(1,O.frameCount),Q=B===this.selectedUnitIdx?2:T.team;z(Math.round(T.posX*o),0,Math.round(T.posZ*o),se(T.rot4,2,0,0),1,0,s.rigVoxelCount,ra(Q,T.clipId,C))}const i=Math.min(40,Math.floor(x/3)),H=x-i;for(let B=0;B<x;B++){const T=B<i,Q=(T?B:B-i)/(T?i:H)*Math.PI*2,et=T?(76+B%2*14)*o:(190+B%3*18)*o,N=Math.round(c+Math.cos(Q)*et),I=Math.round(d+Math.sin(Q)*et),L=B%7===0?2:B%2===0?0:1,q=T?2+B%2:B%2,X=s.clips[q%s.clips.length],_t=Math.floor(e*(X.fps||8)+B*.7)%Math.max(1,X.frameCount);z(N,0,I,se(B%4,2,0,0),1,0,s.rigVoxelCount,ra(L,q,_t))}return this.lastStampedVox=v,this.lastStats.stampedVoxels=v,this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,_*32),this.stampUniformU32[0]=_,this.stampUniformU32[1]=y,this.stampUniformU32[2]=r.wx,this.stampUniformU32[3]=r.wy,this.stampUniformU32[4]=r.wx>>>3,this.stampUniformU32[5]=r.wy>>>3,this.stampUniformU32[6]=r.wz,this.stampUniformU32[7]=this.craters.length,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:_,maxVox:y}}buildAndUploadLights(e){const s=this.tier,r=s.wx*.5,c=s.wz*.5,d=s.wx/512,o=this.lightsBufCpu;let u=0;const x=(p,_,y,v,z,g,S,P)=>{const U=u*8;o[U+0]=p,o[U+1]=_,o[U+2]=y,o[U+3]=v,o[U+4]=z,o[U+5]=g,o[U+6]=S,o[U+7]=P,u++};x(r,130,c,145*d,1,.78,.25,1.55),x(r-36*d,95,c-36*d,95*d,.15,.92,1,1.35),x(r+36*d,95,c-36*d,95*d,.15,.92,1,1.35);const f=1.35+Math.sin(e*9)*.18;x(178*d,58,322*d,95*d,1,.44,.1,f),x(334*d,58,322*d,95*d,1,.44,.1,f),x(178*d,58,190*d,95*d,1,.44,.1,f),x(334*d,58,190*d,95*d,1,.44,.1,f);for(let p=0;p<9;p++){const _=e*(.65+p%3*.22)+p*.69813,y=(78+p%3*48)*d,v=r+Math.cos(_)*y,z=c+Math.sin(_)*y,g=64+Math.sin(e*2.5+p)*20,S=p%3===0?[.18,.92,1]:p%3===1?[.95,.25,1]:[1,.68,.15];x(v,g,z,85*d,S[0],S[1],S[2],1.25)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(e,s,r,c,d,o,u,x){const f=this.tier,p=this.uniformF32,_=this.uniformU32,y=x!==void 0?x:this.fxPreset.mode;p[0]=e.camX,p[1]=e.camY,p[2]=e.camZ,p[3]=e.orthoH,p[4]=e.yaw,p[5]=e.pitch,p[6]=this.texW,p[7]=this.texH,p[8]=s,p[9]=o,p[10]=u,p[11]=y,p[12]=c,p[13]=.65,p[14]=d,p[15]=16,p[16]=this.cursorX,p[17]=this.cursorZ,p[18]=this.craters.length,p[19]=this.cursorActive?1:0,p[20]=this.todIdx,p[21]=this.weatherIdx,p[22]=this.mapIdx,p[23]=this.tacticalOn?3:0,_[24]=f.wx,_[25]=f.wy,_[26]=f.wz,_[27]=f.wx>>>3,_[28]=f.wx>>>3,_[29]=f.wy>>>3,_[30]=f.wz>>>3,_[31]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,128);const v=this.particleUniformF32,z=this.particleUniformU32;v[0]=s,v[1]=r,v[2]=this.weatherIdx,v[3]=y,v[4]=this.pendingBurstX,v[5]=this.pendingBurstZ,v[6]=this.pendingBurst?1:0,v[7]=this.craters.length,z[8]=f.wx,z[9]=f.wy,z[10]=f.wz,z[11]=f.wx>>>3,z[12]=f.wx>>>3,z[13]=f.wy>>>3,z[14]=f.wz>>>3,z[15]=0,this.device.queue.writeBuffer(this.particleUniformBuf,0,this.particleUniformF32.buffer,0,64),this.bloomDimsF32[0]=this.texW,this.bloomDimsF32[1]=this.texH,this.bloomDimsF32[2]=this.halfW,this.bloomDimsF32[3]=this.halfH,this.device.queue.writeBuffer(this.bloomDimsBuf,0,this.bloomDimsF32.buffer,0,16),this.postUniformF32[0]=this.texW,this.postUniformF32[1]=this.texH,this.postUniformF32[2]=.38,this.postUniformF32[3]=this.todIdx===2?1.24:1.08,this.device.queue.writeBuffer(this.postUniformBuf,0,this.postUniformF32.buffer,0,16)}renderFrame(e,s,r,c,d,o,u,x,f){const p=this.tier;this.stepTacticalUnits(r),this.writeUniforms(e,s,r,c,d,o,u),this.pendingBurst=!1,this.buildAndUploadLights(s),this.buildAndUploadCraters();const{count:_,maxVox:y}=this.buildAndUploadInstances(s),v=this.device.createCommandEncoder(),z=f&&x&&!this.statsPending;if(x){z&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);{const g=v.beginComputePass();g.setPipeline(this.fxPipe),g.setBindGroup(0,this.fxBindGroup),g.dispatchWorkgroups(p.wx>>>3,1,p.wz>>>3),g.end()}if(_>0&&y>0){const g=v.beginComputePass();g.setPipeline(this.stampPipe),g.setBindGroup(0,this.stampBindGroup),g.dispatchWorkgroups(y+127>>>7,_,1),g.end()}{const g=v.beginComputePass();g.setPipeline(this.particlesPipe),g.setBindGroup(0,this.particlesBindGroup),g.dispatchWorkgroups(512,1,1),g.end()}z&&v.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const g=v.beginComputePass();g.setPipeline(this.renderPipe),g.setBindGroup(0,this.renderBindGroup),g.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),g.end()}{const g=v.beginComputePass();g.setPipeline(this.bloomHPipe),g.setBindGroup(0,this.bloomHBindGroup),g.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),g.end();const S=v.beginComputePass();S.setPipeline(this.bloomVPipe),S.setBindGroup(0,this.bloomVBindGroup),S.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),S.end();const P=v.beginComputePass();P.setPipeline(this.postPipe),P.setBindGroup(0,this.postBindGroup),P.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),P.end()}{const g=this.context.getCurrentTexture().createView(),S=v.beginRenderPass({colorAttachments:[{view:g,loadOp:"clear",clearValue:{r:.05,g:.08,b:.16,a:1},storeOp:"store"}]});S.setPipeline(this.blitPipe),S.setBindGroup(0,this.blitBindGroup),S.draw(3),S.end()}this.device.queue.submit([v.finish()]),z&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const g=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=g[0],this.lastStats.fxVoxels=g[1],this.lastStats.activeBricks=g[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const s=this.tierIdx,r=this.fxPresetIdx;this.fxPresetIdx=0;const c=[`--- WebGPU 6-Pass HDR + 65k Debris + Separable Bloom + Tactics Bench (${this.texW}×${this.texH}) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | 16 Lights + Real Bosses & Structures`];for(let d=0;d<this.availableTiers.length;d++){this.setTier(d);const o=this.tier,u={camX:o.wx*.5,camY:o.wy>=256?85:50,camZ:o.wz*.5,orthoH:o.wx*.48,yaw:.7854,pitch:.48};this.addCrater(o.wx*.36,o.wz*.62,24,.9),this.addCrater(o.wx*.66,o.wz*.56,26,1.1),this.buildAndUploadCraters(),this.buildAndUploadLights(1.4);const{count:x,maxVox:f}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(u,1.4,.016,o.wx*.5,o.wz*.5,o.wx*.25,1,1);{const G=this.device.createCommandEncoder(),M=G.beginComputePass();if(M.setPipeline(this.fxPipe),M.setBindGroup(0,this.fxBindGroup),M.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),M.end(),x>0){const H=G.beginComputePass();H.setPipeline(this.stampPipe),H.setBindGroup(0,this.stampBindGroup),H.dispatchWorkgroups(f+127>>>7,x,1),H.end()}const i=G.beginComputePass();if(i.setPipeline(this.particlesPipe),i.setBindGroup(0,this.particlesBindGroup),i.dispatchWorkgroups(512,1,1),i.end(),G.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([G.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const H=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=H[0],this.lastStats.fxVoxels=H[1],this.lastStats.activeBricks=H[2],this.lastStats.stampedVoxels=this.lastStampedVox,this.statsReadBuf.unmap()}}const p=async(G,M)=>{for(let H=0;H<3;H++){this.writeUniforms(u,1+H*.016,.016,o.wx*.5,o.wz*.5,60+H*12,1,1);const B=this.device.createCommandEncoder();if(G&1){const T=B.beginComputePass();T.setPipeline(this.fxPipe),T.setBindGroup(0,this.fxBindGroup),T.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),T.end()}if(G&2&&x>0){const T=B.beginComputePass();T.setPipeline(this.stampPipe),T.setBindGroup(0,this.stampBindGroup),T.dispatchWorkgroups(f+127>>>7,x,1),T.end()}if(G&4){const T=B.beginComputePass();T.setPipeline(this.particlesPipe),T.setBindGroup(0,this.particlesBindGroup),T.dispatchWorkgroups(512,1,1),T.end()}if(G&8){const T=B.beginComputePass();T.setPipeline(this.renderPipe),T.setBindGroup(0,this.renderBindGroup),T.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),T.end()}if(G&16){const T=B.beginComputePass();T.setPipeline(this.bloomHPipe),T.setBindGroup(0,this.bloomHBindGroup),T.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),T.end();const O=B.beginComputePass();O.setPipeline(this.bloomVPipe),O.setBindGroup(0,this.bloomVBindGroup),O.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),O.end();const C=B.beginComputePass();C.setPipeline(this.postPipe),C.setBindGroup(0,this.postBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}this.device.queue.submit([B.finish()]),await this.device.queue.onSubmittedWorkDone()}const i=[];for(let H=0;H<M;H++){const B=H%30/30;this.writeUniforms({...u,yaw:.7854+B*.4},1+H*.016,.016,o.wx*.5,o.wz*.5,25+B*o.wx*.42,1,1);const T=performance.now(),O=this.device.createCommandEncoder();if(G&1){const C=O.beginComputePass();C.setPipeline(this.fxPipe),C.setBindGroup(0,this.fxBindGroup),C.dispatchWorkgroups(o.wx>>>3,1,o.wz>>>3),C.end()}if(G&2&&x>0){const C=O.beginComputePass();C.setPipeline(this.stampPipe),C.setBindGroup(0,this.stampBindGroup),C.dispatchWorkgroups(f+127>>>7,x,1),C.end()}if(G&4){const C=O.beginComputePass();C.setPipeline(this.particlesPipe),C.setBindGroup(0,this.particlesBindGroup),C.dispatchWorkgroups(512,1,1),C.end()}if(G&8){const C=O.beginComputePass();C.setPipeline(this.renderPipe),C.setBindGroup(0,this.renderBindGroup),C.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),C.end()}if(G&16){const C=O.beginComputePass();C.setPipeline(this.bloomHPipe),C.setBindGroup(0,this.bloomHBindGroup),C.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),C.end();const Q=O.beginComputePass();Q.setPipeline(this.bloomVPipe),Q.setBindGroup(0,this.bloomVBindGroup),Q.dispatchWorkgroups(this.halfW+15>>>4,this.halfH+15>>>4,1),Q.end();const et=O.beginComputePass();et.setPipeline(this.postPipe),et.setBindGroup(0,this.postBindGroup),et.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),et.end()}this.device.queue.submit([O.finish()]),await this.device.queue.onSubmittedWorkDone(),i.push(performance.now()-T)}return i.sort((H,B)=>H-B),i[Math.floor(i.length/2)]},_=await p(1,14),y=await p(2,14),v=await p(4,14),z=await p(8,14),g=await p(16,14),S=await p(31,18),P=(this.lastStats.solidVoxels/1e6).toFixed(1),U=(this.lastStats.stampedVoxels/1e6).toFixed(2),$=`${o.wx}×${o.wy}×${o.wz} (${P}M+${U}M, ${o.vramMiB}MiB): FX=${_.toFixed(2)} St=${y.toFixed(2)} Pt65k=${v.toFixed(2)} Rn=${z.toFixed(2)} Bl=${g.toFixed(2)} Full=${S.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,S))} fps)`;c.push($),console.log("[webgpu-bench]",$),e(c.join(`
`))}return this.setTier(s),this.fxPresetIdx=r,c.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const na=new R(.3,.8,.55).normalize(),fo=new R(.8,.45,-.25).normalize();function ho(E,e){let s=(E-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function po(){const E=document.getElementById("loading"),e=document.getElementById("hud"),s=document.getElementById("drawer"),r=document.getElementById("camera-dock"),c=document.getElementById("stats"),d=document.getElementById("pill-fps"),o=document.getElementById("pill-scene"),u=document.getElementById("pill-mode"),x=document.getElementById("inspect-banner"),f=document.getElementById("inspect-frame"),p=document.getElementById("compass"),_=document.getElementById("compass-needle"),y=document.getElementById("compass-pitch"),v=[0,1,2,3].map(t=>document.getElementById(`c-${t}`)),z=["N","E","S","W"],g=document.getElementById("gpu-canvas"),S=new URLSearchParams(window.location.search),P=S.get("scene"),U=S.get("mode"),$=S.get("tier"),G=S.get("fx"),M=P!=="mega";E.textContent=M?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const i=M?null:await yi.tryCreate(g);i&&($&&i.setTierById($),G&&i.setFxPreset(G));const H=performance.now(),B=await Ka(M?"./courtyard_3d.bin":"./hero_3d.bin"),T=M?null:await Qa("./hero_2d.bin"),O=performance.now()-H;E.textContent="Baking static shadows and 8-light atlas…";const C=new Oa({antialias:!1,powerPreference:"high-performance"});C.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),C.setSize(window.innerWidth,window.innerHeight),C.outputColorSpace=$a,C.autoClear=!1,document.body.appendChild(C.domElement);const Q=C.getContext(),et=Q.getExtension("WEBGL_debug_renderer_info"),N=String(et?Q.getParameter(et.UNMASKED_RENDERER_WEBGL):Q.getParameter(Q.RENDERER)),I=B.meta,L=new R(...I.scene_min),q=new R(...I.scene_max),X=new R().addVectors(L,q).multiplyScalar(.5),_t=Math.max(40,Math.floor((q.x-L.x)/40)*40),yt=Math.max(40,Math.floor((q.z-L.z)/40)*40),Ve=M?1:4,Oe=[];for(let t=0;t<Ve;t++)for(let a=0;a<Ve;a++)Oe.push([a,t,a*_t,t*yt]);const ys=Oe.map(([,,t,a])=>[t,a]);let Y=M?1:2;const zs=(t=Y)=>M?q.clone():new R(q.x+_t*(t-1),q.y,q.z+yt*(t-1)),Ms=(t=Y)=>new R().addVectors(L,zs(t)).multiplyScalar(.5),Et=L.clone(),zi=zs(2);Ms(2);const Mi=M?I.lights.map(t=>({...t,pos:[...t.pos]})):I.lights.map((t,a)=>{if(a===0)return{...t,pos:[...t.pos]};const m=ys[a%4];return{...t,pos:[t.pos[0]+m[0],t.pos[1],t.pos[2]+m[1]],radius:t.radius*1.15}}),ut=new Ja(Et,zi,na),Bi=Array.from({length:8},()=>new sa(0,0,0,1)),ki=Array.from({length:8},()=>new sa(0,0,0,0)),$e={uAmbient:{value:M?.22:.2},uFillDir:{value:fo},uFillColor:{value:new R(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:na},uKeyColor:{value:new R(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:M?.85:1.1},uKeyViewMat:{value:ut.keyViewMat},uKeyOrthoSize:{value:ut.keyOrthoSize},uKeyStaticTex:{value:ut.keyStaticRT.texture},uKeyDynTex:{value:ut.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:Bi},uLightColor:{value:ki},uPlBias:{value:1.15},uPlStaticAtlas:{value:ut.plStaticAtlasRT.texture},uPlDynAtlas:{value:ut.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function Ci(){return Y>1?Mi:I.lights}function Ti(t){const a=Ci();for(let m=0;m<Math.min(8,a.length);m++){const b=a[m],w=.86+.1*Math.sin(t*9+m*1.7)+.06*Math.sin(t*23+m);Bi[m].set(b.pos[0],b.pos[1],b.pos[2],b.radius),ki[m].set(b.color[0],b.color[1],b.color[2],b.intensity*w)}}Ti(0);const ue=new ce,Lt=new ce,Bs=new ce,qe=new ce,ks=new ce,Cs=t=>new ae({glslVersion:oe,vertexShader:qa,fragmentShader:pa,uniforms:{...$e,uStride:{value:t}},side:bi}),ze=Cs(1),Ts=Cs(2),Ps=Cs(4),Xe=new ie,Me=new ie,Be=new ie;Me.visible=!1,Be.visible=!1,ue.add(Xe),ue.add(Me),ue.add(Be);const Pi=[];for(let t=0;t<Oe.length;t++){const[a,m,b,w]=Oe[t],n=new ie,l=new ie,k=new ie;n.position.set(b,0,w),l.position.set(b,0,w),k.position.set(b,0,w),n.matrixAutoUpdate=!1,n.updateMatrix(),l.matrixAutoUpdate=!1,l.updateMatrix(),k.matrixAutoUpdate=!1,k.updateMatrix(),Xe.add(n),Me.add(l),Be.add(k),Pi.push({gx:a,gz:m,q1:n,q2:l,q4:k});for(const A of B.static1x){const F=new lt(A.geometry,ze);if(F.position.set(A.origin[0],A.origin[1],A.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),n.add(F),a<2&&m<2){const D=new lt(A.geometry,ut.orthoMat1x);D.position.set(A.origin[0]+b,A.origin[1],A.origin[2]+w),D.matrixAutoUpdate=!1,D.updateMatrix(),Bs.add(D)}}for(const A of B.static2x){const F=new lt(A.geometry,Ts);F.position.set(A.origin[0],A.origin[1],A.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),l.add(F)}for(const A of B.static4x){const F=new lt(A.geometry,Ps);F.position.set(A.origin[0],A.origin[1],A.origin[2]),F.matrixAutoUpdate=!1,F.updateMatrix(),k.add(F)}}ut.bakeStatic(C,Bs,Mi,1),Bs.clear();const de=new R(...I.lights[0].pos),Si=I.lights[0].radius+40,Ne=[];for(const t of I.spots_100)Ne.push([t[0],t[1],t[2]]);if(!M)for(let t=0;t<900;t++){const a=I.spots_100[t%I.spots_100.length],m=t<100?1+t%3:t%ys.length,[b,w]=ys[m],n=t>=100?(t*37%19-9)*2:0,l=t>=100?(t*53%19-9)*2:0;Ne.push([a[0]+b+n,a[1],a[2]+w+l])}const Ut=[];for(let t=0;t<Ne.length;t++){const a=Ne[t],m=t%B.knights1x.length,b=new R(a[0],a[1],a[2]),w=b.distanceTo(de)<=Si,n=new lt(B.knights1x[m][0],ze);n.position.copy(b),n.matrixAutoUpdate=!1,n.updateMatrix(),Lt.add(n);const l=new lt(B.knights1x[m][0],ut.orthoMat1x);l.position.copy(b),l.matrixAutoUpdate=!1,l.updateMatrix(),qe.add(l);const k=new lt(B.knights1x[m][0],ut.pointMat1x);k.position.copy(b),k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=w,ks.add(k),Ut.push({main:n,key:l,pl:k,arch:m,phase:t*.137,nearFire:w,spot:a})}const fe=[];if(I.sculpted_chars&&B.sculpted.length>0){const t=[];for(let a=0;a<I.sculpted_chars.length;a++){const m=I.sculpted_chars[a];t.push({archIdx:a,pos:m.pos,hover:m.id==="spectral_steed",label:m.label})}if(I.extra_sculpted)for(const a of I.extra_sculpted)t.push({archIdx:a.arch_idx,pos:a.pos,hover:!1,label:a.label});for(const a of t){const m=B.sculpted[a.archIdx];if(!m)continue;const b=new R(...a.pos),w=b.distanceTo(de)<=Si+40,n=new lt(m.g1x,ze);n.position.copy(b),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),Lt.add(n);const l=new lt(m.g1x,ut.orthoMat1x);l.position.copy(b),l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),qe.add(l);const k=new lt(m.g1x,ut.pointMat1x);k.position.copy(b),k.frustumCulled=!1,k.matrixAutoUpdate=!1,k.updateMatrix(),k.visible=w,ks.add(k),fe.push({main:n,key:l,pl:k,archIdx:a.archIdx,spot:a.pos,hover:a.hover,label:a.label})}}const Xt=new R;for(const t of I.hero_spots)Xt.x+=t[0],Xt.y+=t[1]+.55*I.kh,Xt.z+=t[2];Xt.divideScalar(I.hero_spots.length);const he=eo(Xt,de,$e);Lt.add(he.group),qe.add(he.shadowGroup);const Ss=_a();function Us(t,a,m,b,w,n,l,k,A,F,D){const Z=new vi;Z.setAttribute("position",new xt(Ss.position,3)),Z.setAttribute("aFaceId",new xt(Ss.faceId,1)),Z.setIndex(new xt(Ss.index,1));const st=new Float32Array(t*4),j=new Float32Array(t*4);let ot=D;const tt=()=>(ot=ot*1664525+1013904223>>>0,ot/4294967296);for(let J=0;J<t;J++)st[J*4]=tt()*m.x,st[J*4+1]=tt()*m.y,st[J*4+2]=tt()*m.z,st[J*4+3]=tt(),j[J*4]=k[0],j[J*4+1]=k[1],j[J*4+2]=k[2],j[J*4+3]=A+tt()*(F-A);Z.setAttribute("aSeed",new ye(st,4)),Z.setAttribute("aColor",new ye(j,4)),Z.instanceCount=t;const Mt=new R(w,n,l),ct=new ae({glslVersion:oe,vertexShader:Na,fragmentShader:Xa,uniforms:{uTime:{value:12},uBoxOrigin:{value:a},uBoxSize:{value:m},uVelocity:{value:b},uVoxSize:{value:Mt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:bi}),$t=new lt(Z,ct);return $t.frustumCulled=!1,{mesh:$t,mat:ct,geo:Z,baseSize:Mt}}const Rs=_t*2+80,Fs=yt*2+80,Rt=Us(24e3,new R(Et.x-20,Et.y,Et.z-20),new R(Rs,440,Fs),new R(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Ft=Us(24e3,new R(Et.x-20,Et.y,Et.z-20),new R(Rs,440,Fs),new R(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),It=Us(1e4,new R(Et.x-40,zi.y+40,Et.z-40),new R(Rs,36,Fs),new R(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Lt.add(Rt.mesh),Lt.add(Ft.mesh),Lt.add(It.mesh);const Bt=new to,Ze=new ce,ga=new He(-1,1,1,-1,-1,1),Ui={value:new Gt(0,0)},Ri={value:.234},Fi={value:new Gt(window.innerWidth,window.innerHeight)},Ii=t=>new ae({glslVersion:oe,vertexShader:Ya,fragmentShader:Za,uniforms:{...$e,uInstOffset:{value:t},uPanPx:Ui,uScale:Ri,uViewport:Fi},depthTest:!1,depthWrite:!1,side:bs}),Ai=Ii(new R(0,0,0));let pe=null,Wt=null;const ke=[];if(T){pe=new lt(T.heroStatic,Ai),pe.frustumCulled=!1,pe.renderOrder=0,Ze.add(pe),Wt=new lt(T.fullStatic,Ai),Wt.frustumCulled=!1,Wt.visible=!1,Wt.renderOrder=0,Ze.add(Wt);for(let t=0;t<I.spots_100.length;t++){const a=I.spots_100[t],m=t%T.knights.length,b=Ii(new R(a[0],a[1],a[2])),w=new lt(T.knights[m][0],b);w.frustumCulled=!1;const n=a[0]+a[1]+a[2];w.renderOrder=10+n,Ze.add(w),ke.push({mesh:w,mat:b,arch:m,phase:t*.137,spot:a,depth:n})}}let Ye=0,Is=0;function wa(){const t=performance.now(),a=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],m=a[Ye%a.length];Ye++;const b=new R(de.x+m[0],de.y-1,de.z+m[1]),w=11;let n=0;const l=(k,A)=>{for(const F of k){const D=F.origin[0],Z=F.origin[1],st=F.origin[2],j=16*A;if(b.x+w<D||b.x-w>D+j||b.y+w<Z||b.y-w>Z+j||b.z+w<st||b.z-w>st+j)continue;const ot=F.geometry.getAttribute("aPos"),tt=F.geometry.getAttribute("aColor"),Mt=ot.array,ct=tt.array;let $t=!1;for(let J=0;J<ot.count;J++){const gt=D+Mt[J*3]*A,kt=Z+Mt[J*3+1]*A,di=st+Mt[J*3+2]*A,fi=gt-b.x,hi=kt-b.y,Ae=di-b.z,Ge=Math.hypot(fi,hi*.7,Ae);if(Ge<w){const pi=Math.round((1-Ge/w)*6.5/A);Mt[J*3+1]=Math.max(0,Mt[J*3+1]-pi);const ps=Math.max(0,1-Ge/(w*.55));ct[J*3]=Math.min(255,Math.round(ct[J*3]*.25+ps*185)),ct[J*3+1]=Math.min(255,Math.round(ct[J*3+1]*.22+ps*65)),ct[J*3+2]=Math.round(ct[J*3+2]*.2),$t=!0}}$t&&(ot.needsUpdate=!0,tt.needsUpdate=!0,n++)}};l(B.static1x,1),l(B.static2x,2),l(B.static4x,4),Is=performance.now()-t,he.triggerExplosion(new R(b.x,b.y+5,b.z)),Bt.invalidateCache(),console.log(`[crater] Carved ${n} chunks in ${Is.toFixed(2)} ms`)}const As=M?125:I.kh*Math.sqrt(2/3)/.3,Gs=M?285:520,Gi=()=>M?430:520*Math.max(2,Y),ba=()=>M?680:760*Math.max(2,Y),va=M?950:2100,ht=new He(-100,100,100,-100,10,6400);let V=!M&&i&&U!=="tri2d"&&U!=="3d"&&U!=="2d"?"gpu":U==="3d"?"3d":U==="2d"&&T?"2d":"tri2d";const W={camX:i?i.tier.wx*.5:256,camY:i?i.tier.wy>=256?82:48:82,camZ:i?i.tier.wz*.5:256,orthoH:i?i.tier.wx*.48:245,yaw:.785398,pitch:.46};let re=W.orthoH,Ke=W.camX,je=W.camZ,Dt=1.4,Ce=0,Ct=!1;function Ei(){if(!i)return;const t=i.tier;W.camX=t.wx*.5,W.camY=t.wy>=256?82:48,W.camZ=t.wz*.5,W.orthoH=t.wx*.48,re=W.orthoH,Ke=W.camX,je=W.camZ,Dt=1.1,Ct=!0}let Ht=!0,Te=!1,Nt=!M,rt=M?Ut.length:100,Zt=8,zt="auto",pt=M?0:2,wt=M?"wide":"hero",Pe=!0;const ne=Math.atan(1/Math.SQRT2),ya=.16,za=1.44;let nt=0,bt=0,vt=ne,Yt=!1,Vt=!1,Li=0,Es=0,Ls=ne,Qe=0,me=1,Wi=.34;const Je=M?Gs:As,Se=new R(X.x,L.y+60,X.z),ts=M?Se:Xt;let it=Je,Tt=Je;const ft=ts.clone(),Pt=ts.clone();let Kt=!1,Ot=1,Di=.44,Ws=Je,es=Je;const Hi=ts.clone(),ss=ts.clone();let jt=12,xe=8,Qt="",_e={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},le=!1,at=0;const is=new gs(.24,.34,.56);function Ma(){const t=window.innerWidth/Math.max(1,window.innerHeight),a=1/Math.max(1.2,t),m=Math.min(410,640*a),b=m*.74,w=Math.min(820,1260*a),n=w*.78;return{b1Lo:b,b1Hi:m,b2Lo:n,b2Hi:w}}function ge(){return zt==="1x"?1:zt==="2x"?2:zt==="4x"?4:at<.5?1:at<1.5?2:4}function Vi(t,a){Xe.visible=t===1,Me.visible=t===2,Be.visible=t===4;const m=t===4?Ps:t===2?Ts:ze,b=t===4?ut.orthoMat4x:t===2?ut.orthoMat2x:ut.orthoMat1x,w=Y>1?rt:Math.min(rt,100);for(let n=0;n<w;n++){const l=Ut[n],k=t===4?B.knights4x[l.arch]:t===2?B.knights2x[l.arch]:B.knights1x[l.arch],A=Math.floor(((a/1.6+l.phase)%1+1)%1*k.length)%k.length,F=k[A];l.main.geometry=F,l.main.material=m,l.key.geometry=F,l.key.material=b,l.nearFire&&(l.pl.geometry=F);const D=t>1?Math.round(l.spot[0]/t)*t:l.spot[0],Z=t>1?Math.round(l.spot[1]/t)*t:l.spot[1],st=t>1?Math.round(l.spot[2]/t)*t:l.spot[2];(l.main.position.x!==D||l.main.position.y!==Z||l.main.position.z!==st)&&(l.main.position.set(D,Z,st),l.main.updateMatrix(),l.key.position.set(D,Z,st),l.key.updateMatrix(),l.pl.position.set(D,Z,st),l.pl.updateMatrix())}for(const n of fe){const l=B.sculpted[n.archIdx],k=t===4?l.g4x:t===2?l.g2x:l.g1x;n.main.geometry=k,n.main.material=m,n.key.geometry=k,n.key.material=b,n.pl.visible&&(n.pl.geometry=k);const A=n.hover?Math.round(Math.sin(a*2.2)*2)*t:0,F=t>1?Math.round(n.spot[0]/t)*t:n.spot[0],D=(t>1?Math.round(n.spot[1]/t)*t:n.spot[1])+A,Z=t>1?Math.round(n.spot[2]/t)*t:n.spot[2];(n.main.position.x!==F||n.main.position.y!==D||n.main.position.z!==Z)&&(n.main.position.set(F,D,Z),n.main.updateMatrix(),n.key.position.set(F,D,Z),n.key.updateMatrix(),n.pl.position.set(F,D,Z),n.pl.updateMatrix())}he.update(a,0,t),Oi(t)}function Oi(t){const a=Math.max(1,it/160),m=Math.max(.09,Math.min(1,Math.pow(a,-1.18))),b=Math.max(.12,Math.min(1,Math.pow(a,-1.05))),w=Math.max(.25,Math.min(1,Math.pow(a,-.55))),n=t>=4?1:Ft.baseSize.y;Rt.mat.uniforms.uVoxSize.value.set(Rt.baseSize.x*t,Rt.baseSize.y*t,Rt.baseSize.z*t),Ft.mat.uniforms.uVoxSize.value.set(Ft.baseSize.x*t,n*t,Ft.baseSize.z*t),It.mat.uniforms.uVoxSize.value.set(It.baseSize.x*t,It.baseSize.y*t,It.baseSize.z*t),Rt.mat.uniforms.uAlphaScale.value=b,Ft.mat.uniforms.uAlphaScale.value=m,It.mat.uniforms.uAlphaScale.value=w;const l=(M?.35:1)*(t>=4?.55:t>=2?.78:1);Rt.geo.instanceCount=Math.round((pt===3?16e3:8e3)*l),Ft.geo.instanceCount=Math.round((pt===3?16e3:1e4)*l),It.geo.instanceCount=Math.round((pt===3?8e3:3500)*l)}function mt(){const t=V==="gpu"&&i!==null;g.style.display=t?"block":"none",C.domElement.style.display=t?"none":"block";const a=ge();Xe.visible=a===1,Me.visible=a===2,Be.visible=a===4;for(const w of Pi){const n=w.gx<Y&&w.gz<Y;w.q1.visible=n,w.q2.visible=n,w.q4.visible=n}$e.uLightCount.value=Zt,he.setVisible(Nt),Bt.quadMat.uniforms.uGridLine.value=Te?.55:0;const m=Y>1?rt:Math.min(rt,Math.min(100,Ut.length));for(let w=0;w<Ut.length;w++){const n=w<m,l=Ut[w];l.main.visible=n,l.key.visible=n,l.pl.visible=n&&l.nearFire;const k=a>1?Math.round(l.spot[0]/a)*a:l.spot[0],A=a>1?Math.round(l.spot[1]/a)*a:l.spot[1],F=a>1?Math.round(l.spot[2]/a)*a:l.spot[2];(l.main.position.x!==k||l.main.position.y!==A||l.main.position.z!==F)&&(l.main.position.set(k,A,F),l.main.updateMatrix(),l.key.position.set(k,A,F),l.key.updateMatrix(),l.pl.position.set(k,A,F),l.pl.updateMatrix()),w<ke.length&&(ke[w].mesh.visible=w<Math.min(rt,100))}for(const w of fe){const n=a>1?Math.round(w.spot[0]/a)*a:w.spot[0],l=a>1?Math.round(w.spot[1]/a)*a:w.spot[1],k=a>1?Math.round(w.spot[2]/a)*a:w.spot[2];!w.hover&&(w.main.position.x!==n||w.main.position.y!==l||w.main.position.z!==k)&&(w.main.position.set(n,l,k),w.main.updateMatrix(),w.key.position.set(n,l,k),w.key.updateMatrix(),w.pl.position.set(n,l,k),w.pl.updateMatrix())}Rt.mesh.visible=pt===1||pt===3,Ft.mesh.visible=pt===2||pt===3,It.mesh.visible=pt>0;const b=M?.35:1;if(Rt.geo.instanceCount=Math.round((pt===3?16e3:8e3)*b),Ft.geo.instanceCount=Math.round((pt===3?16e3:1e4)*b),It.geo.instanceCount=Math.round((pt===3?8e3:3500)*b),pe&&Wt){const w=it>230||wt!=="hero";pe.visible=!w,Wt.visible=w}}function Ba(){const t=window.innerWidth,a=window.innerHeight,m=t/Math.max(1,a),b=it*.5,w=b*m;ht.left=-w,ht.right=w,ht.top=b,ht.bottom=-b,ht.updateProjectionMatrix();const n=Math.cos(vt),l=Math.sin(vt),k=Math.PI*.25-bt,A=new R(Math.cos(k)*n,l,Math.sin(k)*n);ht.position.copy(ft).addScaledVector(A,va),ht.up.set(0,1,0),ht.lookAt(ft),ht.updateMatrixWorld(!0),Fi.value.set(t,a);const F=ft.x-ft.z,D=-ft.x+2*ft.y-ft.z;Ui.value.set(-F*17.320508,-D*10);const Z=a*Math.sqrt(2/3)/(it*20);Ri.value=Z}function ka(t){const a=V==="2d"?1:ge(),m=a===4?Ps:a===2?Ts:ze,b=a===4?ut.orthoMat4x:a===2?ut.orthoMat2x:ut.orthoMat1x,w=Y>1?rt:Math.min(rt,Ut.length);for(let n=0;n<w;n++){const l=Ut[n],k=a===4?B.knights4x[l.arch]:a===2?B.knights2x[l.arch]:B.knights1x[l.arch],A=Math.floor(((t/1.6+l.phase)%1+1)%1*k.length)%k.length,F=k[A];if(l.main.geometry=F,l.main.material=m,l.key.geometry=F,l.key.material=b,l.nearFire&&(l.pl.geometry=F),T&&n<ke.length){const D=ke[n];D.mesh.geometry=T.knights[D.arch][A]}}for(const n of fe){const l=B.sculpted[n.archIdx],k=a===4?l.g4x:a===2?l.g2x:l.g1x;if(n.main.geometry=k,n.main.material=m,n.key.geometry=k,n.key.material=b,n.pl.visible&&(n.pl.geometry=k),n.hover){const A=Math.round(Math.sin(t*2.2)*2)*a,F=a>1?Math.round(n.spot[0]/a)*a:n.spot[0],D=(a>1?Math.round(n.spot[1]/a)*a:n.spot[1])+A,Z=a>1?Math.round(n.spot[2]/a)*a:n.spot[2];n.main.position.y!==D&&(n.main.position.set(F,D,Z),n.main.updateMatrix(),n.key.position.set(F,D,Z),n.key.updateMatrix(),n.pl.position.set(F,D,Z),n.pl.updateMatrix())}}}function Ds(t,a,m,b=!0){const w=V==="2d"?1:ge();m||(ka(t),Ti(t),he.update(t,a,w),Rt.mat.uniforms.uTime.value=t,Ft.mat.uniforms.uTime.value=t,It.mat.uniforms.uTime.value=t),Oi(w),Ba(),m||ut.updateDynamic(C,qe,ks,Ci()[0],w);const n=window.innerWidth,l=window.innerHeight,k=n/Math.max(1,l);if(V==="tri2d"&&!m){const A=zt==="auto"&&at>.005&&at<.995,F=zt==="auto"&&at>1.005&&at<1.995;if(A||F){const D=A?1:2,Z=A?2:4,st=A?at:at-1;_e=Bt.renderBlended(C,ht,ft,it,k,nt,ue,Lt,is,D,Z,st,j=>Vi(j,t),n,l),Vi(w,t)}else{const D=Bt.configureForCamera(ht,ft,it,k,nt,w)+`|L${Zt}|D${Ye}|W${Y}`;_e=Bt.render(C,Q,ue,Lt,is,D,Ht&&b,n,l)}}else V==="2d"&&!m?(C.setRenderTarget(null),C.setScissorTest(!1),C.setViewport(0,0,n,l),C.setClearColor(is,1),C.clear(!0,!0,!1),C.render(Ze,ga)):(C.setRenderTarget(null),C.setScissorTest(!1),C.setViewport(0,0,n,l),C.setClearColor(is,1),C.clear(!0,!0,!1),C.render(ue,ht),C.render(Lt,ht))}let Ue=!1;async function Hs(){if(Ue)return;if(Ue=!0,V==="gpu"&&i){c.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Qt=await i.runCeilingBench(n=>{Qt=n,c.textContent=`Running WebGPU Compute Ceiling Bench…
${n}`})}finally{Ue=!1}return}const t={renderMode:V,useTriCache:Ht,showProps:Nt,nKnights:rt,nLights:Zt,lodMode:zt,worldGrid:Y,weatherIdx:pt,viewPreset:wt,camSize:it,yaw:bt,pitch:vt,angleIdx:nt,lodPos:at,tgt:ft.clone()},a=M?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],b=[M?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],w=new Uint8Array(4);for(const n of a){V=n.mode,Ht=n.cache,Y=n.grid,Nt=!M,rt=n.knights,Zt=n.lights,zt=n.lod,at=n.lod==="4x"?2:n.lod==="2x"?1:0,pt=n.weather,wt=n.view,nt=0,bt=0,vt=ne,it=n.view==="mega"?Gi():n.view==="wide"?Gs:As,ft.copy(n.view==="mega"?Y>1?Ms(Y):Se:n.view==="wide"?M?Se:X:Xt),Bt.invalidateCache(),mt();for(let D=0;D<10;D++)Ds(jt+D*.016,.016,!1),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,w),await new Promise(Z=>requestAnimationFrame(Z));const l=[];for(let D=0;D<30;D++){const Z=performance.now();Ds(jt+D*.016,.016,!1),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,w),l.push(performance.now()-Z),await new Promise(st=>requestAnimationFrame(st))}l.sort((D,Z)=>D-Z);const k=l[Math.floor(l.length/2)],A=l[Math.floor(l.length*.95)],F=`${n.name.padEnd(20)} med=${k.toFixed(2)} ms  p95=${A.toFixed(2)} ms  (${(1e3/Math.max(.01,k)).toFixed(0)} fps)`;b.push(F),console.log("[web-bench]",F),Qt=b.join(`
`),c.textContent=`Running benchmark (${b.length-1}/${a.length})...
${Qt}`}V=t.renderMode,Ht=t.useTriCache,Y=t.worldGrid,Nt=t.showProps,rt=t.nKnights,Zt=t.nLights,zt=t.lodMode,at=t.lodPos,pt=t.weatherIdx,wt=t.viewPreset,it=t.camSize,Tt=t.camSize,nt=t.angleIdx,bt=t.yaw,vt=t.pitch,ft.copy(t.tgt),Pt.copy(t.tgt),Bt.invalidateCache(),mt(),K(),Ue=!1}const as=document.getElementById("btn-mode"),Vs=document.getElementById("btn-gpu-tier-top"),Os=document.getElementById("btn-gpu-fx-top"),$s=document.getElementById("btn-gpu-tod-top"),os=document.getElementById("btn-gpu-tactics-top"),$i=document.getElementById("btn-gpu-bench-top"),qs=document.getElementById("btn-gpu-tier"),Xs=document.getElementById("btn-gpu-fx"),Ns=document.getElementById("btn-gpu-tod"),Zs=document.getElementById("btn-gpu-weather"),Ys=document.getElementById("btn-gpu-map"),rs=document.getElementById("btn-gpu-tactics"),Ks=document.getElementById("btn-gpu-clear-craters"),ns=document.getElementById("btn-world"),js=document.getElementById("btn-turn"),Re=document.getElementById("btn-cache"),Fe=document.getElementById("btn-grid"),Ie=document.getElementById("btn-props"),Qs=document.getElementById("btn-crater-quick"),Js=document.getElementById("btn-view-quick"),ls=document.getElementById("btn-drawer"),ti=document.getElementById("btn-knights"),cs=document.getElementById("btn-lights"),us=document.getElementById("btn-weather"),ei=document.getElementById("btn-bench"),Ca=document.getElementById("btn-rot-l"),Ta=document.getElementById("btn-rot-r"),Pa=document.getElementById("btn-zoom-in"),Sa=document.getElementById("btn-zoom-out");function si(t){s.classList.toggle("collapsed",!t),ls.textContent=t?"Controls ▴":"Controls ▾",ls.classList.toggle("active",t)}function we(t,a){f.classList.toggle("visible",t),x.classList.toggle("visible",t),y.classList.toggle("visible",t),a&&(x.textContent=a)}function ii(){const t=V==="gpu"?W.yaw-Math.PI*.25:bt,a=V==="gpu"?W.pitch:vt,m=t*180/Math.PI;_.style.transform=`rotate(${-m.toFixed(1)}deg)`;const b=(Math.round(t/(Math.PI*.5))%4+4)%4;for(let n=0;n<4;n++)v[n].classList.toggle("nearest",n===b);const w=Math.round(a*180/Math.PI);y.textContent=`${w}°`}function K(){const t=V==="gpu"&&i!==null;o.textContent=M?"Scene: Courtyard":"Scene: Mega-Map";const a=t?"⚡ GPU-COMPUTE":V==="tri2d"?"TRI-2D":V==="3d"?"3D":"2D-INST";if(u.textContent=a,u.classList.toggle("gpu-accent",t),as.textContent=`Mode: ${a}`,as.classList.toggle("active",V==="tri2d"||t),as.classList.toggle("gpu-accent",t),Vs.style.display=t?"inline-block":"none",Os.style.display=t?"inline-block":"none",$s.style.display=t?"inline-block":"none",os.style.display=t?"inline-block":"none",$i.style.display=t?"inline-block":"none",qs.style.display=t?"inline-block":"none",Xs.style.display=t?"inline-block":"none",Ns.style.display=t?"inline-block":"none",Zs.style.display=t?"inline-block":"none",Ys.style.display=t?"inline-block":"none",rs.style.display=t?"inline-block":"none",Ks.style.display=t?"inline-block":"none",t&&i){const n=i.tier,l=i.lastStats.solidVoxels>0?`${(i.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(n.wx*n.wy*n.wz*.2/1e6)}M`;Vs.textContent=`${n.wx}×${n.wy}×${n.wz} (${l} Vox)`,qs.textContent=`Volume: ${n.label}`,Os.textContent=`FX: ${i.fxPreset.label.split(" ")[0]}`,Xs.textContent=`FX: ${i.fxPreset.label}`,$s.textContent=`Time: ${i.todLabel}`,Ns.textContent=`Time: ${i.todLabel}`,Zs.textContent=`Weather: ${i.weatherLabel}`,Ys.textContent=`Map: ${i.mapLabel}`,os.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,os.classList.toggle("active",i.isTacticalOn),rs.textContent=`Tactics: ${i.isTacticalOn?"ON":"OFF"}`,rs.classList.toggle("active",i.isTacticalOn),Ks.textContent=`Clear Craters (${i.lastStats.craterCount})`,Qs.textContent="Blast Crater!",ei.textContent="Run GPU Ceiling Bench"}else Qs.textContent="Crater!",ei.textContent="Run A/B Bench";const m=(2.704*Y*Y).toFixed(1);ns.style.display=M||t?"none":"inline-block",ns.textContent=`World: ${Y}x${Y} (${m}M)`,ns.classList.toggle("active",Y>1),js.style.display=t?"none":"inline-block",js.textContent=`Turn 90° (${z[nt]} ${nt*90}°)`,Re.style.display=t?"none":"inline-block",Re.textContent=`Cache: ${Ht?"ON":"OFF"}`,Re.classList.toggle("active",Ht),Fe.style.display=t?"none":"inline-block",Fe.textContent=`Grid: ${Te?"ON":"OFF"}`,Fe.classList.toggle("active",Te),Ie.style.display=t?"none":"inline-block",Ie.textContent=`Props: ${Nt?"ON":"OFF"}`,Ie.classList.toggle("active",Nt);const b=M?Ut.length+fe.length:Y>1?rt:Math.min(rt,100);ti.textContent=M?`Chars: ${b}`:`Knights: ${b}`,ti.style.display=M||t?"none":"inline-block",cs.style.display=t?"none":"inline-block",cs.textContent=`Lights: ${Zt}`,us.style.display=t?"none":"inline-block",us.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][pt]}`;const w=t?wt==="mega"?"Full Vista":wt==="wide"?"Citadel":"Close-Up":M?wt==="mega"?"Overview":wt==="wide"?"Arena":"Close-Up":wt==="mega"?"Mega":wt==="wide"?"Wide":"Hero";Js.textContent=`View: ${w}`,Js.classList.toggle("active",wt!==(M?"wide":"hero"))}function ds(t,a=.46){if(wt=t,V==="gpu"&&i){const m=i.tier;W.camX=m.wx*.5,W.camZ=m.wz*.5,re=t==="hero"?m.wx*.24:t==="wide"?m.wx*.48:m.wx*.92,K();return}Ws=it,es=t==="mega"?Gi():t==="wide"?Gs:As,Tt=es,Hi.copy(ft),ss.copy(t==="mega"?Y>1?Ms(Y):Se:t==="wide"?M?Se:X:Xt),Pt.copy(ss),Ot=0,Di=a,Kt=!0,K()}function qi(){const t=["hero","wide","mega"],a=t[(t.indexOf(wt)+1)%t.length];ds(a,.48)}function Jt(t,a=.36){nt=(t%4+4)%4,Qe=nt*(Math.PI*.5),Li=bt,Es=ho(Qe,bt),Ls=vt,Math.abs(Es)<.002&&Math.abs(vt-ne)<.002?(bt=Qe,vt=ne,Yt=!1,Vt=!1,me=1,we(!1),Bt.invalidateCache()):(Yt=!0,Vt=!0,me=0,Wi=a,we(!0,`Aligning to ${z[nt]} (${nt*90}°) isometric…`)),K()}function ai(){const t=[];if(i&&t.push("gpu"),t.push("tri2d","3d"),T&&t.push("2d"),V=t[(t.indexOf(V)+1)%t.length],V==="tri2d"){const a=(Math.round(bt/(Math.PI*.5))%4+4)%4;Jt(a,.34)}else Yt=!1,Vt=!1,we(!1);mt(),K()}function be(t){if(V==="gpu"&&i){const a=i.tier.wx*1.15;re=Math.max(48,Math.min(a,re*t)),wt=re>i.tier.wx*.68?"mega":re>i.tier.wx*.34?"wide":"hero",K();return}Kt=!1,Tt=Math.max(60,Math.min(ba(),Tt*t)),wt=M?Tt>340?"mega":Tt>180?"wide":"hero":Tt>740?"mega":Tt>320?"wide":"hero",K()}function Xi(t){const a=Y>1?zs(Y):q;t.x=Math.max(L.x-60,Math.min(a.x+60,t.x)),t.z=Math.max(L.z-60,Math.min(a.z+60,t.z))}function oi(){i&&(i.cycleTier(),Ei(),K())}function ri(){i&&(i.cycleFxPreset(),Dt=0,K())}function Ni(t,a,m=22){i&&(i.addCrater(t,a,m*(i.tier.wx/512),jt),Ke=t,je=a,Dt=0,Ct=!0,i.fxPreset.id==="static"&&i.setFxPreset("shockwave"),K())}function ni(){i&&(i.clearCraters(),Ct=!0,K())}function li(){if(V==="gpu"&&i){Ni(W.camX,W.camZ,24);return}wa()}o.onclick=()=>{const t=M?"mega":"courtyard";window.location.search=`?scene=${t}`},u.onclick=ai,as.onclick=ai,Vs.onclick=oi,qs.onclick=oi,Os.onclick=ri,Xs.onclick=ri;const ci=()=>{i&&(i.cycleTod(),K())},Zi=()=>{i&&(i.cycleWeather(),Ct=!0,K())},Yi=()=>{i&&(i.cycleMap(),Ct=!0,K())},ui=()=>{i&&(i.toggleTactics(),K())};$s.onclick=ci,Ns.onclick=ci,Zs.onclick=Zi,Ys.onclick=Yi,os.onclick=ui,rs.onclick=ui,Ks.onclick=ni,$i.onclick=()=>{si(!0),Hs()},ns.onclick=()=>{Y=Y%Ve+1,Bt.invalidateCache(),mt(),K()},ls.onclick=()=>si(s.classList.contains("collapsed")),js.onclick=()=>Jt(nt+1,.36),Ca.onclick=()=>{V==="gpu"?W.yaw-=Math.PI*.25:Jt(nt-1,.36)},Ta.onclick=()=>{V==="gpu"?W.yaw+=Math.PI*.25:Jt(nt+1,.36)},p.onclick=()=>{V==="gpu"?W.yaw+=Math.PI*.25:Jt(nt+1,.36)},Pa.onclick=()=>be(.76),Sa.onclick=()=>be(1.3),Re.onclick=()=>{Ht=!Ht,Bt.invalidateCache(),K()},Fe.onclick=()=>{Te=!Te,mt(),K()},Ie.onclick=()=>{Nt=!Nt,mt(),K()},Qs.onclick=li,Js.onclick=qi,ti.onclick=()=>{const t=[3,100,200,500,1e3];rt=t[(t.indexOf(rt)+1)%t.length],rt>200&&Y<3&&(Y=4),mt(),K()},cs.onclick=()=>{const t=[1,4,8];Zt=t[(t.indexOf(Zt)+1)%t.length],mt(),K()},us.onclick=()=>{pt=(pt+1)%4,mt(),K()},ei.onclick=()=>{si(!0),Hs()};const dt=new Set;window.addEventListener("blur",()=>dt.clear()),window.addEventListener("keyup",t=>dt.delete(t.key.toLowerCase())),window.addEventListener("keydown",t=>{const a=t.key.toLowerCase();dt.add(a),!t.repeat&&(a==="m"?ai():a==="h"?ls.click():a==="t"&&V==="gpu"?oi():a==="q"?V==="gpu"?W.yaw-=Math.PI*.25:Jt(nt-1,.36):a==="e"?V==="gpu"?W.yaw+=Math.PI*.25:Jt(nt+1,.36):a==="c"?V==="gpu"&&i?ni():Re.click():a==="b"?V==="gpu"&&i?Yi():Fe.click():a==="n"&&V==="gpu"&&i?ci():a==="tab"&&V==="gpu"&&i?(t.preventDefault(),ui()):a==="p"?Ie.click():a==="x"?li():a==="1"?(rt=3,mt(),K()):a==="2"?(rt=100,mt(),K()):a==="3"?(rt=500,mt(),K()):a==="4"?(rt=1e3,Y<3&&(Y=4),mt(),K()):a==="l"?cs.click():a==="v"?V==="gpu"&&i?Zi():us.click():a===" "?(t.preventDefault(),Pe=!Pe):a==="r"?ds("hero",.44):a==="f"?V==="gpu"?ri():ds("wide",.44):a==="g"?ds("mega",.48):a==="+"||a==="="?be(.8):(a==="-"||a==="_")&&be(1.25))});const St=new Map;let fs=0,hs=!1;const Ki=t=>{t.addEventListener("contextmenu",m=>m.preventDefault()),t.addEventListener("dblclick",()=>{V==="gpu"?li():qi()}),t.addEventListener("pointerdown",m=>{St.set(m.pointerId,{x:m.clientX,y:m.clientY,startX:m.clientX,startY:m.clientY,btn:m.button}),t.setPointerCapture(m.pointerId),t.classList.add("dragging"),St.size>=2&&(hs=!0),Vt&&(Vt=!1,we(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),t.addEventListener("pointerleave",()=>{V==="gpu"&&i&&i.setCursor(0,0,!1)}),t.addEventListener("pointermove",m=>{if(V==="gpu"&&i&&t===g){const l=m.clientX/Math.max(1,window.innerWidth)*2-1,k=1-m.clientY/Math.max(1,window.innerHeight)*2,[A,F]=i.screenToGround(W,l,k,34);i.setCursor(A,F,!0)}const b=St.get(m.pointerId);if(!b)return;const w=m.clientX-b.x,n=m.clientY-b.y;if(b.x=m.clientX,b.y=m.clientY,St.size===1&&!hs){const l=Math.hypot(m.clientX-b.startX,m.clientY-b.startY),k=b.btn===2||m.shiftKey||V==="2d";if(V==="gpu"&&i){if(k){const A=-Math.sin(W.yaw),F=Math.cos(W.yaw),D=Math.cos(W.yaw),Z=Math.sin(W.yaw),st=W.orthoH*.0014;W.camX=Math.max(0,Math.min(i.tier.wx,W.camX-w*A*st+n*D*st)),W.camZ=Math.max(0,Math.min(i.tier.wz,W.camZ-w*F*st+n*Z*st))}else W.yaw=(W.yaw+w*.0065+Math.PI*2)%(Math.PI*2),W.pitch=Math.max(.18,Math.min(1.42,W.pitch+n*.0055));return}if(k){Kt=!1;const A=new R(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),F=new R(-A.z,0,A.x),D=it*.0014;Pt.addScaledVector(A,-w*D),Pt.addScaledVector(F,n*D),Xi(Pt)}else V==="tri2d"&&l>4&&!Yt&&(Yt=!0,we(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),bt=(bt-w*.0065+Math.PI*2)%(Math.PI*2),vt=Math.max(ya,Math.min(za,vt+n*.0055))}else if(St.size===2){Kt=!1;const l=Array.from(St.values()),k=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);fs>0&&be(fs/Math.max(10,k)),fs=k}});const a=m=>{const b=St.get(m.pointerId);if(m.type==="pointerup"&&b&&V==="gpu"&&i&&t===g&&b.btn===0&&!hs&&St.size===1&&Math.hypot(m.clientX-b.startX,m.clientY-b.startY)<=5){const w=m.clientX/Math.max(1,window.innerWidth)*2-1,n=1-m.clientY/Math.max(1,window.innerHeight)*2,[l,k]=i.screenToGround(W,w,n,34);i.isTacticalOn&&m.shiftKey?i.commandMoveToWorld(l,k):Ni(l,k,22)}else if(m.type==="pointerup"&&b&&V==="gpu"&&i&&t===g&&b.btn===2&&i.isTacticalOn&&Math.hypot(m.clientX-b.startX,m.clientY-b.startY)<=5){const w=m.clientX/Math.max(1,window.innerWidth)*2-1,n=1-m.clientY/Math.max(1,window.innerHeight)*2,[l,k]=i.screenToGround(W,w,n,34);i.commandMoveToWorld(l,k)}if(St.delete(m.pointerId),St.size<2&&(fs=0),St.size===0&&(t.classList.remove("dragging"),hs=!1,Yt&&V==="tri2d")){const w=(Math.round(bt/(Math.PI*.5))%4+4)%4;Jt(w,.36)}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",m=>{m.preventDefault();const b=Math.exp(Math.max(-120,Math.min(120,m.deltaY))*.0012);be(b)},{passive:!1})};Ki(C.domElement),Ki(g),window.addEventListener("resize",()=>{C.setSize(window.innerWidth,window.innerHeight),Bt.invalidateCache(),i&&i.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>V,hasWebGpu:()=>i!==null,getGpuStats:()=>(i==null?void 0:i.lastStats)??null,getGpuTiers:()=>(i==null?void 0:i.availableTiers)??[],setMode:t=>t==="gpu"&&!i?!1:(V=t,mt(),K(),!0),setTier:t=>{if(!i)return!1;const a=i.setTierById(t);return a&&(Ei(),K()),a},setFx:t=>{i&&(i.setFxPreset(t),Dt=1.2,Ct=!0,K())},addCrater:(t,a,m)=>{if(!i)return;const b=t??W.camX,w=a??W.camZ;i.addCrater(b,w,m??22*(i.tier.wx/512),jt),Ke=b,je=w,Dt=0,Ct=!0,K()},clearCraters:()=>{ni()},setTod:t=>{i&&(i.setTod(t),K())},setWeather:t=>{i&&(i.setWeather(t),Ct=!0,K())},setMap:t=>{i&&(i.setMap(t),Ct=!0,K())},setTactics:t=>{i&&(i.setTactics(t),K())},moveUnit:(t,a)=>i?i.commandMoveToWorld(t,a):!1,setWorldGrid:t=>{Y=Math.max(1,Math.min(Ve,t)),mt(),K()},runBench:()=>Hs()},mt(),K(),ii(),E.style.display="none",e.style.display="flex",r.style.display="flex";let ji=performance.now();function Qi(t){if(requestAnimationFrame(Qi),Ue)return;const a=Math.min(.1,(t-ji)/1e3);if(ji=t,xe=xe*.9+a*1e3*.1,V==="gpu"&&i){const j=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),ot=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0),tt=i.tier;if(j!==0||ot!==0){const Ae=-Math.sin(W.yaw),Ge=Math.cos(W.yaw),pi=Math.cos(W.yaw),ps=Math.sin(W.yaw),Ji=W.orthoH*.85*a;W.camX=Math.max(0,Math.min(tt.wx,W.camX+(j*Ae-ot*pi)*Ji)),W.camZ=Math.max(0,Math.min(tt.wz,W.camZ+(j*Ge-ot*ps)*Ji))}if(W.orthoH+=(re-W.orthoH)*(1-Math.exp(-14*a)),Pe){jt+=a,Dt+=a;const Ae=4.2*(tt.wx/512);Dt>Ae&&(Dt=0)}const Mt=15+Dt*78,ct=Ce===0||Ct||Pe&&(i.fxPreset.mode>0||i.weatherLabel!=="OFF"||i.lastStats.craterCount>0);Ct=!1;const $t=Ce===0||Ce%30===0;i.renderFrame(W,jt,a,Ke,je,Mt,1,ct,$t),Ce++,ii();const J=Math.round(1e3/Math.max(.1,xe));d.textContent=`${J} FPS`;const gt=i.lastStats,kt=i.getResolution(),di=gt.solidVoxels>0?`${(gt.solidVoxels/1e6).toFixed(2)}M`:`${(gt.totalCells*.2/1e6).toFixed(1)}M`,fi=gt.stampedVoxels>0?`${(gt.stampedVoxels/1e6).toFixed(2)}M`:"—",hi=gt.fxVoxels>0?`${(gt.fxVoxels/1e3).toFixed(0)}k`:"—";Ce%30===1&&K(),c.textContent=`⚡ WEBGPU 6-PASS HDR + 65K DEBRIS + SEPARABLE BLOOM + TACTICS  |  ${J} FPS (${xe.toFixed(1)} ms)  |  ${kt.w}×${kt.h}
Volume: ${tt.wx}×${tt.wy}×${tt.wz} (${(gt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${di} vox  |  Boss+Str+Rigs: ${fi} vox  |  FX: ${hi}
VRAM: ${gt.vramMiB} MiB (${gt.activeBricks.toLocaleString()}/${gt.totalBricks.toLocaleString()} bricks)  |  Map: ${i.mapLabel}  |  Time: ${i.todLabel}  |  Weather: ${i.weatherLabel}
FX: ${i.fxPreset.label}  |  Craters: ${gt.craterCount}  |  Tactics: ${i.isTacticalOn?"ON (Right-click/Shift-click Move)":"OFF"}  |  GPU: ${i.adapterName}
Click: Blast Crater+4k Debris  |  [Tab] Tactics  |  [N] Day/Night  |  [V] Weather  |  [B] Map  |  [F] FX  |  [T] Tier  |  [C] Clear`+(Qt?`
${Qt}`:"");return}const m=(dt.has("d")||dt.has("arrowright")?1:0)-(dt.has("a")||dt.has("arrowleft")?1:0),b=(dt.has("s")||dt.has("arrowdown")?1:0)-(dt.has("w")||dt.has("arrowup")?1:0);if(m!==0||b!==0){Kt=!1;const j=new R(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),ot=new R(-j.z,0,j.x),tt=it*.85*a;Pt.addScaledVector(j,m*tt),Pt.addScaledVector(ot,b*tt),Xi(Pt)}const w=ge();if(Kt){Ot=Math.min(1,Ot+a/Math.max(.05,Di));const j=Ot<.5?4*Ot*Ot*Ot:1-Math.pow(-2*Ot+2,3)/2;it=Ws+(es-Ws)*j,ft.lerpVectors(Hi,ss,j),Ot>=1&&(it=es,ft.copy(ss),Kt=!1),le=Kt}else{const j=1-Math.exp(-15*a),ot=Math.abs(Tt-it),tt=ft.distanceTo(Pt);ot>.12||tt>.06?(it+=(Tt-it)*j,ft.lerp(Pt,j),le=!0):(it=Tt,ft.copy(Pt),le=!1)}if(zt==="1x")at=0;else if(zt==="2x")at=1;else if(zt==="4x")at=2;else{const{b1Lo:j,b1Hi:ot,b2Lo:tt,b2Hi:Mt}=Ma();let ct=0;if(it<=j)ct=0;else if(it<ot){const kt=(it-j)/Math.max(1,ot-j);ct=kt*kt*(3-2*kt)}else if(it<=tt)ct=1;else if(it<Mt){const kt=(it-tt)/Math.max(1,Mt-tt);ct=1+kt*kt*(3-2*kt)}else ct=2;const $t=ct<.5?0:ct<1.5?1:2,J=le?ct:$t,gt=le?18:10;at+=(J-at)*(1-Math.exp(-gt*a)),Math.abs(at-J)<.008&&(at=J)}if(ge()!==w&&mt(),Vt){me=Math.min(1,me+a/Math.max(.05,Wi));const j=1-Math.pow(1-me,3);bt=(Li+Es*j+Math.PI*2)%(Math.PI*2),vt=Ls+(ne-Ls)*j,me>=1&&(bt=Qe,vt=ne,Vt=!1,Yt=!1,we(!1),Bt.invalidateCache())}const n=V==="tri2d"&&(Yt||Vt);Pe&&!n&&(jt+=a),Ds(jt,n?0:a,n,!le),ii();const l=C.info.render,k=Math.round(1e3/Math.max(.1,xe));d.textContent=`${k} FPS`;const A=ge();let F="";if(V==="tri2d")if(n){const j=Math.round(vt*180/Math.PI),ot=(Math.round(bt/(Math.PI*.5))%4+4)%4;F=Vt?`3D SNAP-BACK -> ${z[nt]} (${nt*90}°, pitch ${j}°)`:`3D INSPECT (FROZEN) — nearest ${z[ot]}, pitch ${j}°, ${A}x`}else{const j=zt==="auto"&&at>.005&&at<.995,ot=zt==="auto"&&at>1.005&&at<1.995,tt=j?`1x->2x BLEND ${Math.round(at*100)}%`:ot?`2x->4x BLEND ${Math.round((at-1)*100)}%`:Ht?le?"GLIDING (LIVE)":_e.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${_e.staticBakeMs.toFixed(1)} ms`:"LIVE";F=`TRI-2D (${z[nt]} ${nt*90}°, ${A}x, TriBuf ${_e.texW}x${_e.texH}, ${tt})`}else V==="3d"?F=`3D Greedy (${A}x)`:T&&Wt&&(F=`2D Hex Instanced (${Wt.visible?T.fullCount.toLocaleString():T.heroCount.toLocaleString()} static inst)`);const D=M?`${(I.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*Y*Y).toFixed(1)}M vox (${Y}x${Y})`,Z=M?`${Ut.length} anim + ${fe.length} sculpted`:`${Y>1?rt:Math.min(rt,100)}`,st=Ye>0?`  |  Crater: ${Is.toFixed(1)} ms`:"";c.textContent=`THREE.JS WEBGL2  |  ${k} FPS (${xe.toFixed(1)} ms)  |  ${F}
World: ${D}  |  Chars: ${Z}  |  GPU: ${N}
Draw calls: ${l.calls}  |  Tris: ${(l.triangles/1e6).toFixed(2)}M  |  Load: ${O.toFixed(0)} ms${st}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Qt?`
${Qt}`:"")}requestAnimationFrame(Qi)}po().catch(E=>{const e=document.getElementById("loading");e&&(e.textContent=`Error: ${E}`),console.error(E)});
