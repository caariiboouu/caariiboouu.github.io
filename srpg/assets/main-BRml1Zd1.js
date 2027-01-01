var pn=Object.defineProperty;var mn=(P,e,s)=>e in P?pn(P,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):P[e]=s;var _=(P,e,s)=>mn(P,typeof e!="symbol"?e+"":e,s);import{B as ni,a as mt,b as Oi,V as B,S as oi,I as ri,c as ve,C as cs,O as Ge,P as xn,d as ee,D as ds,e as qi,f as gn,G as se,g as wn,h as _n,W as Ni,U as Xi,R as Yi,N as hs,i as Ki,j as te,M as rt,E as Gi,k as yn,l as ae,m as Ut,T as vn,n as bn,o as Mn,p as Di,F as ai,q as Zi,r as zn,s as Bn,t as Cn,L as kn,u as Li,v as Sn,w as Tn,x as Pn,y as Rn,z as An}from"./shaders-O_fiRQwh.js";class ji{constructor(e){_(this,"dv");_(this,"u8");_(this,"off",0);this.dv=new DataView(e),this.u8=new Uint8Array(e)}u32(){const e=this.dv.getUint32(this.off,!0);return this.off+=4,e}i32(){const e=this.dv.getInt32(this.off,!0);return this.off+=4,e}bytes(e){const s=this.u8.subarray(this.off,this.off+e);return this.off+=e,s}}function us(P,e){const s=P.u32(),l=[];let d=0;for(let h=0;h<s;h++){const a=P.i32(),f=P.i32(),x=P.i32(),c=P.u32();d+=c;const g=P.bytes(c*16),u=c*4,v=new Uint8Array(u*3),b=new Uint8Array(u),z=new Uint8Array(u*3),G=u>65535?new Uint32Array(c*6):new Uint16Array(c*6);let F=255,C=255,D=255,$=0,y=0,o=0;for(let W=0;W<c;W++){const L=W*16,tt=W*4,V=tt*3,it=g[L+12],_t=g[L+13],H=g[L+14],k=g[L+15];for(let O=0;O<4;O++){const N=g[L+O*3],yt=g[L+O*3+1],bt=g[L+O*3+2];v[V+O*3]=N,v[V+O*3+1]=yt,v[V+O*3+2]=bt,N<F&&(F=N),yt<C&&(C=yt),bt<D&&(D=bt),N>$&&($=N),yt>y&&(y=yt),bt>o&&(o=bt),b[tt+O]=it,z[V+O*3]=_t,z[V+O*3+1]=H,z[V+O*3+2]=k}const I=W*6;G[I]=tt,G[I+1]=tt+2,G[I+2]=tt+1,G[I+3]=tt,G[I+4]=tt+3,G[I+5]=tt+2}const U=new ni;U.setAttribute("aPos",new mt(v,3,!1)),U.setAttribute("aFaceId",new mt(b,1,!1)),U.setAttribute("aColor",new mt(z,3,!0)),U.setIndex(new mt(G,1)),U.boundingBox=new Oi(new B(F*e,C*e,D*e),new B($*e,y*e,o*e)),U.boundingSphere=new oi,U.boundingBox.getBoundingSphere(U.boundingSphere),l.push({origin:[a,f,x],quads:c,geometry:U})}return{chunks:l,totalQuads:d}}function _e(P,e){const{chunks:s}=us(P,e);if(s.length===0){const b=new ni;return b.boundingSphere=new oi(new B,1),b}if(s.length===1&&s[0].origin[0]===0&&s[0].origin[1]===0&&s[0].origin[2]===0)return s[0].geometry;let l=0,d=0;for(const b of s)l+=b.geometry.getAttribute("aPos").count,d+=b.geometry.getIndex().count;const h=new Float32Array(l*3),a=new Uint8Array(l),f=new Uint8Array(l*3),x=new Uint32Array(d);let c=0,g=0;const u=1/e;for(const b of s){const z=b.origin[0]*u,R=b.origin[1]*u,G=b.origin[2]*u,F=b.geometry.getAttribute("aPos").array,C=b.geometry.getAttribute("aFaceId").array,D=b.geometry.getAttribute("aColor").array,$=b.geometry.getIndex().array,y=C.length;for(let o=0;o<y;o++)h[(c+o)*3]=F[o*3]+z,h[(c+o)*3+1]=F[o*3+1]+R,h[(c+o)*3+2]=F[o*3+2]+G,a[c+o]=C[o],f[(c+o)*3]=D[o*3],f[(c+o)*3+1]=D[o*3+1],f[(c+o)*3+2]=D[o*3+2];for(let o=0;o<$.length;o++)x[g+o]=$[o]+c;c+=y,g+=$.length,b.geometry.dispose()}const v=new ni;return v.setAttribute("aPos",new mt(h,3,!1)),v.setAttribute("aFaceId",new mt(a,1,!1)),v.setAttribute("aColor",new mt(f,3,!0)),v.setIndex(new mt(x,1)),v.boundingBox=new Oi(new B(-40,0,-40),new B(40,80,40)),v.boundingSphere=new oi(new B(0,36,0),64),v}async function Qi(P){const e=await fetch(`${P}.gz`);if(e.ok){const l=await e.arrayBuffer(),d=new Uint8Array(l);if(d.length>=2&&d[0]===31&&d[1]===139&&typeof DecompressionStream<"u"){const h=new DecompressionStream("gzip"),a=new Response(l).body.pipeThrough(h);return await new Response(a).arrayBuffer()}return l}const s=await fetch(P);if(!s.ok)throw new Error(`Failed to fetch ${P}: ${s.status}`);return await s.arrayBuffer()}async function Fn(P){const e=await Qi(P),s=new ji(e),l=s.u32(),d=s.bytes(l),h=(4-l%4)%4;s.off+=h;const a=JSON.parse(new TextDecoder().decode(d)),f=us(s,1),x=us(s,2),c=!!a.has_4x,g=c?us(s,4):{chunks:x.chunks,totalQuads:x.totalQuads},u=s.u32(),v=[],b=[],z=[];for(let G=0;G<u;G++){const F=s.u32(),C=[],D=[],$=[];for(let y=0;y<F;y++){C.push(_e(s,1));const o=_e(s,2);D.push(o),$.push(c?_e(s,4):o)}v.push(C),b.push(D),z.push($)}const R=[];if(a.sculpted_chars&&a.sculpted_chars.length>0&&s.off<e.byteLength){const G=s.u32();for(let F=0;F<G;F++){const C=_e(s,1),D=_e(s,2),$=_e(s,4);R.push({g1x:C,g2x:D,g4x:$})}}return{meta:a,static1x:f.chunks,static2x:x.chunks,static4x:g.chunks,knights1x:v,knights2x:b,knights4x:z,sculpted:R,stats:{chunks1x:f.chunks.length,quads1x:f.totalQuads,chunks2x:x.chunks.length,quads2x:x.totalQuads,chunks4x:g.chunks.length,quads4x:g.totalQuads,bytes3d:e.byteLength}}}function Un(){const P=17.320508,e=10,s=20,l=[0,0],d=[0,s],h=[P,e],a=[P,-e],f=[0,-s],x=[-P,-e],c=[-P,e],g=[l,h,d,c,l,h,a,f,l,f,x,c],u=[0,0,0,0,1,1,1,1,3,3,3,3],v=new Float32Array(24);for(let z=0;z<12;z++)v[z*2]=g[z][0],v[z*2+1]=g[z][1];const b=new Uint16Array([0,1,2,0,3,2,4,5,6,4,7,6,8,9,10,8,11,10]);return{stampPos:v,faceIds:new Float32Array(u),indices:b}}const ei=Un();function si(P){const e=P.u32(),s=P.bytes(e*12),l=new DataView(s.buffer,s.byteOffset,s.byteLength),d=new Int16Array(e*4),h=new Uint8Array(e*4);for(let f=0;f<e;f++){const x=f*12,c=f*4;d[c]=l.getInt16(x,!0),d[c+1]=l.getInt16(x+2,!0),d[c+2]=l.getInt16(x+4,!0),d[c+3]=l.getUint16(x+6,!0),h[c]=s[x+8],h[c+1]=s[x+9],h[c+2]=s[x+10],h[c+3]=s[x+11]}const a=new ri;return a.setAttribute("aStampPos",new mt(ei.stampPos,2)),a.setAttribute("aFaceId",new mt(ei.faceIds,1)),a.setIndex(new mt(ei.indices,1)),a.setAttribute("aVoxel",new ve(d,4,!1)),a.setAttribute("aColor",new ve(h,4,!0)),a.instanceCount=e,{geo:a,count:e}}async function In(P){const e=await Qi(P),s=new ji(e),l=si(s),d=si(s),h=s.u32(),a=[];for(let f=0;f<h;f++){const x=s.u32(),c=[];for(let g=0;g<x;g++)c.push(si(s).geo);a.push(c)}return{heroStatic:l.geo,fullStatic:d.geo,heroCount:l.count,fullCount:d.count,knights:a,bytes2d:e.byteLength}}const as=2048,rs=1024,Ft=256,Ht=128,Vi=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$i=[new B(0,1,0),new B(0,1,0),new B(0,0,-1),new B(0,0,1),new B(0,1,0),new B(0,1,0)];function ls(P,e){const s=new Ni(P,e,{minFilter:hs,magFilter:hs,format:Yi,type:Xi,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return s.texture.colorSpace=Ki,s}class En{constructor(e,s,l){_(this,"keyStaticRT");_(this,"keyDynRT");_(this,"plStaticAtlasRT");_(this,"plDynAtlasRT");_(this,"keyCam");_(this,"keyOrthoSize");_(this,"keyViewMat");_(this,"plCam");_(this,"orthoMat1x");_(this,"orthoMat2x");_(this,"orthoMat4x");_(this,"pointMat1x");_(this,"pointMat2x");_(this,"pointMat4x");_(this,"clearColor",new cs(1,1,0));this.keyStaticRT=ls(as,as),this.keyDynRT=ls(rs,rs),this.plStaticAtlasRT=ls(Ft*8,Ft*6),this.plDynAtlasRT=ls(Ht*6,Ht);const d=new B().addVectors(e,s).multiplyScalar(.5),h=new B().subVectors(s,e);this.keyOrthoSize=Math.max(h.x,h.y,h.z)*1.15;const a=this.keyOrthoSize*.5,f=Math.max(700,this.keyOrthoSize*.85);this.keyCam=new Ge(-a,a,a,-a,10,f*2.6),this.keyCam.position.copy(d).addScaledVector(l,f),this.keyCam.up.set(0,1,0),this.keyCam.lookAt(d),this.keyCam.updateMatrixWorld(!0),this.keyViewMat=this.keyCam.matrixWorldInverse.clone(),this.plCam=new xn(90,1,1,220);const x=g=>new ee({glslVersion:se,vertexShader:gn,fragmentShader:qi,uniforms:{uStride:{value:g}},side:ds}),c=g=>new ee({glslVersion:se,vertexShader:_n,fragmentShader:wn,uniforms:{uStride:{value:g},uLightOrigin:{value:new B}},side:ds});this.orthoMat1x=x(1),this.orthoMat2x=x(2),this.orthoMat4x=x(4),this.pointMat1x=c(1),this.pointMat2x=c(2),this.pointMat4x=c(4)}bakeStatic(e,s,l,d=1){const h=performance.now(),a=e.getClearColor(new cs),f=e.getClearAlpha();s.overrideMaterial=d===2?this.orthoMat2x:this.orthoMat1x,this.keyStaticRT.viewport.set(0,0,as,as),this.keyStaticRT.scissorTest=!1,e.setRenderTarget(this.keyStaticRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const x=d===2?this.pointMat2x:this.pointMat1x;s.overrideMaterial=x,this.plStaticAtlasRT.viewport.set(0,0,Ft*8,Ft*6),this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(this.plStaticAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1);for(let c=0;c<Math.min(8,l.length);c++){const g=l[c],u=new B(g.pos[0],g.pos[1],g.pos[2]);x.uniforms.uLightOrigin.value.copy(u),this.plCam.far=g.radius+8,this.plCam.updateProjectionMatrix();for(let v=0;v<6;v++){this.plCam.position.copy(u),this.plCam.up.copy($i[v]),this.plCam.lookAt(u.clone().add(Vi[v])),this.plCam.updateMatrixWorld(!0);const b=c*Ft,z=v*Ft;this.plStaticAtlasRT.viewport.set(b,z,Ft,Ft),this.plStaticAtlasRT.scissor.set(b,z,Ft,Ft),this.plStaticAtlasRT.scissorTest=!0,e.setRenderTarget(this.plStaticAtlasRT),e.render(s,this.plCam)}}return s.overrideMaterial=null,this.plStaticAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(a,f),performance.now()-h}updateDynamic(e,s,l,d,h){const a=e.getClearColor(new cs),f=e.getClearAlpha();this.keyDynRT.viewport.set(0,0,rs,rs),this.keyDynRT.scissorTest=!1,e.setRenderTarget(this.keyDynRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),e.render(s,this.keyCam);const x=h===4?this.pointMat4x:h===2?this.pointMat2x:this.pointMat1x,c=new B(d.pos[0],d.pos[1],d.pos[2]);x.uniforms.uLightOrigin.value.copy(c),l.overrideMaterial=x,this.plDynAtlasRT.viewport.set(0,0,Ht*6,Ht),this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(this.plDynAtlasRT),e.setClearColor(this.clearColor,1),e.clear(!0,!0,!1),this.plCam.far=d.radius+8,this.plCam.updateProjectionMatrix();for(let g=0;g<6;g++){this.plCam.position.copy(c),this.plCam.up.copy($i[g]),this.plCam.lookAt(c.clone().add(Vi[g])),this.plCam.updateMatrixWorld(!0);const u=g*Ht;this.plDynAtlasRT.viewport.set(u,0,Ht,Ht),this.plDynAtlasRT.scissor.set(u,0,Ht,Ht),this.plDynAtlasRT.scissorTest=!0,e.setRenderTarget(this.plDynAtlasRT),e.render(l,this.plCam)}l.overrideMaterial=null,this.plDynAtlasRT.scissorTest=!1,e.setRenderTarget(null),e.setClearColor(a,f)}}const Qt=Math.SQRT2,Jt=Math.sqrt(6);class Gn{constructor(){_(this,"staticTriRT");_(this,"triRT");_(this,"blendTriRT");_(this,"triCam",new Ge(-100,100,100,-100,10,2500));_(this,"quadScene",new ae);_(this,"quadCam",new Ge(-1,1,1,-1,0,1));_(this,"quadMat");_(this,"lastCacheKey","");_(this,"texW",64);_(this,"texH",64);_(this,"blendTexW",64);_(this,"blendTexH",64);_(this,"lastStaticBakeMs",0);_(this,"uCenter",0);_(this,"vCenter",0);_(this,"uHalf",10);_(this,"vHalf",10);_(this,"c0",0);_(this,"r0",0);this.staticTriRT=this.makeRT(64,64),this.triRT=this.makeRT(64,64),this.blendTriRT=this.makeRT(64,64),this.quadMat=new ee({glslVersion:se,vertexShader:bn,fragmentShader:vn,uniforms:{uTriBuffer:{value:this.triRT.texture},uLatticeCenter:{value:new Ut},uLatticeHalf:{value:new Ut},uGridOrigin:{value:new Ut},uTexSize:{value:new Ut(64,64)},uLodMix:{value:0},uTriBufferB:{value:this.blendTriRT.texture},uLatticeCenterB:{value:new Ut},uLatticeHalfB:{value:new Ut},uGridOriginB:{value:new Ut},uTexSizeB:{value:new Ut(64,64)},uGridLine:{value:0}},depthTest:!1,depthWrite:!1});const e=new rt(new Mn(2,2),this.quadMat);e.frustumCulled=!1,this.quadScene.add(e)}makeRT(e,s){return new Ni(e,s,{minFilter:hs,magFilter:hs,format:Yi,type:Xi,colorSpace:Ki,depthBuffer:!0,stencilBuffer:!1})}invalidateCache(){this.lastCacheKey=""}ensureSize(e,s){e===this.texW&&s===this.texH||(this.texW=e,this.texH=s,this.staticTriRT.setSize(e,s),this.triRT.setSize(e,s),this.lastCacheKey="")}configureForCamera(e,s,l,d,h,a){const f=e.matrixWorld.elements,x=new B(f[0],f[1],f[2]).normalize(),c=new B(f[4],f[5],f[6]).normalize(),g=l*.5,u=g*d;this.uCenter=s.dot(x)*Qt/a,this.vCenter=s.dot(c)*Jt/a,this.uHalf=u*Qt/a,this.vHalf=g*Jt/a,this.c0=Math.floor(this.uCenter-this.uHalf)-2;const v=Math.ceil(this.uCenter+this.uHalf)+2;this.r0=Math.floor(this.vCenter-this.vHalf)-2;const b=Math.ceil(this.vCenter+this.vHalf)+2,z=Math.max(4,v-this.c0),R=Math.max(4,b-this.r0),G=Math.min(4096,z*3),F=Math.min(2048,R);this.ensureSize(G,F);const C=this.c0-1/6,D=C+G/3,$=this.r0-.5,y=$+F;return this.triCam.position.copy(e.position),this.triCam.quaternion.copy(e.quaternion),this.triCam.left=(C-this.uCenter)*a/Qt,this.triCam.right=(D-this.uCenter)*a/Qt,this.triCam.bottom=($-this.vCenter)*a/Jt,this.triCam.top=(y-this.vCenter)*a/Jt,this.triCam.near=e.near,this.triCam.far=e.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.quadMat.uniforms.uLatticeCenter.value.set(this.uCenter,this.vCenter),this.quadMat.uniforms.uLatticeHalf.value.set(this.uHalf,this.vHalf),this.quadMat.uniforms.uGridOrigin.value.set(this.c0,this.r0),this.quadMat.uniforms.uTexSize.value.set(this.texW,this.texH),`${h}|${this.c0}|${this.r0}|${this.texW}|${this.texH}|${a}`}render(e,s,l,d,h,a,f,x,c){let g=!1;if(this.staticTriRT.viewport.set(0,0,this.texW,this.texH),this.staticTriRT.scissorTest=!1,this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,f){if(a!==this.lastCacheKey){const b=performance.now();e.setRenderTarget(this.staticTriRT),e.setClearColor(h,1),e.clear(!0,!0,!1),e.render(l,this.triCam),this.lastStaticBakeMs=performance.now()-b,this.lastCacheKey=a,e.setRenderTarget(this.triRT),e.clear(!0,!0,!1)}else g=!0;const u=e.properties.get(this.staticTriRT),v=e.properties.get(this.triRT);u.__webglFramebuffer&&v.__webglFramebuffer&&(e.setRenderTarget(null),s.bindFramebuffer(s.READ_FRAMEBUFFER,u.__webglFramebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,v.__webglFramebuffer),s.blitFramebuffer(0,0,this.texW,this.texH,0,0,this.texW,this.texH,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null)),e.setRenderTarget(this.triRT),e.render(d,this.triCam)}else e.setRenderTarget(this.triRT),e.setClearColor(h,1),e.clear(!0,!0,!1),e.render(l,this.triCam),e.render(d,this.triCam);return this.quadMat.uniforms.uLodMix.value=0,e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,x,c),e.render(this.quadScene,this.quadCam),{texW:this.texW,texH:this.texH,cacheHit:g,staticBakeMs:this.lastStaticBakeMs}}renderBlended(e,s,l,d,h,a,f,x,c,g,u,v,b,z,R){b(g),this.configureForCamera(s,l,d,h,a,g),this.triRT.viewport.set(0,0,this.texW,this.texH),this.triRT.scissorTest=!1,e.setRenderTarget(this.triRT),e.setClearColor(c,1),e.clear(!0,!0,!1),e.render(f,this.triCam),e.render(x,this.triCam);const G=this.texW,F=this.texH;b(u);const C=s.matrixWorld.elements,D=new B(C[0],C[1],C[2]).normalize(),$=new B(C[4],C[5],C[6]).normalize(),y=d*.5,o=y*h,U=l.dot(D)*Qt/u,W=l.dot($)*Jt/u,L=o*Qt/u,tt=y*Jt/u,V=Math.floor(U-L)-2,it=Math.ceil(U+L)+2,_t=Math.floor(W-tt)-2,H=Math.ceil(W+tt)+2,k=Math.min(4096,Math.max(4,it-V)*3),I=Math.min(2048,Math.max(4,H-_t));(k!==this.blendTexW||I!==this.blendTexH)&&(this.blendTexW=k,this.blendTexH=I,this.blendTriRT.setSize(k,I));const O=V-1/6,N=O+k/3,yt=_t-.5,bt=yt+I;return this.triCam.position.copy(s.position),this.triCam.quaternion.copy(s.quaternion),this.triCam.left=(O-U)*u/Qt,this.triCam.right=(N-U)*u/Qt,this.triCam.bottom=(yt-W)*u/Jt,this.triCam.top=(bt-W)*u/Jt,this.triCam.near=s.near,this.triCam.far=s.far,this.triCam.updateProjectionMatrix(),this.triCam.updateMatrixWorld(!0),this.blendTriRT.viewport.set(0,0,k,I),this.blendTriRT.scissorTest=!1,e.setRenderTarget(this.blendTriRT),e.setClearColor(c,1),e.clear(!0,!0,!1),e.render(f,this.triCam),e.render(x,this.triCam),this.quadMat.uniforms.uLodMix.value=v,this.quadMat.uniforms.uLatticeCenterB.value.set(U,W),this.quadMat.uniforms.uLatticeHalfB.value.set(L,tt),this.quadMat.uniforms.uGridOriginB.value.set(V,_t),this.quadMat.uniforms.uTexSizeB.value.set(k,I),e.setRenderTarget(null),e.setScissorTest(!1),e.setViewport(0,0,z,R),e.render(this.quadScene,this.quadCam),{texW:G,texH:F,cacheHit:!1,staticBakeMs:this.lastStaticBakeMs}}}function Ji(){const P=[{fid:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{fid:1,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{fid:2,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{fid:3,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{fid:4,v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{fid:5,v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],e=new Float32Array(72),s=new Float32Array(24),l=new Uint16Array(36);let d=0,h=0;for(const a of P){const f=d;for(const x of a.v)e[d*3]=x[0],e[d*3+1]=x[1],e[d*3+2]=x[2],s[d]=a.fid,d++;l[h++]=f,l[h++]=f+1,l[h++]=f+2,l[h++]=f,l[h++]=f+2,l[h++]=f+3}return{position:e,faceId:s,index:l}}function Ee(P,e=.68){const s=[],l=[],d=new Set;for(const f of P){const x=Math.max(1,Math.ceil(f.sx/e)),c=Math.max(1,Math.ceil(f.sy/e)),g=Math.max(1,Math.ceil(f.sz/e));for(let u=0;u<x;u++)for(let v=0;v<c;v++)for(let b=0;b<g;b++){if(!(u===0||u===x-1||v===0||v===c-1||b===0||b===g-1))continue;const R=f.x+(u+.5)/x*f.sx,G=f.y+(v+.5)/c*f.sy,F=f.z+(b+.5)/g*f.sz,C=`${Math.round(R*2)},${Math.round(G*2)},${Math.round(F*2)}`;d.has(C)||(d.add(C),s.push(R,G,F),l.push(f.r,f.g,f.b))}}const h=Ji(),a=new ri;return a.setAttribute("position",new mt(h.position,3)),a.setAttribute("aFaceId",new mt(h.faceId,1)),a.setIndex(new mt(h.index,1)),a.setAttribute("aVoxelLocal",new ve(new Float32Array(s),3)),a.setAttribute("aVoxelColor",new ve(new Float32Array(l),3)),a.instanceCount=s.length/3,a}function Dn(P,e,s){const l=new te,d=new te,h=H=>{const k={value:new B},I={value:new Di},O={value:1},N={value:1},yt=new ee({glslVersion:se,vertexShader:zn,fragmentShader:Zi,uniforms:{...s,uPropPos:k,uPropRot:I,uPropScale:O,uVoxSize:N,uEmissive:{value:H}},side:ai}),bt=new ee({glslVersion:se,vertexShader:Bn,fragmentShader:qi,uniforms:{uPropPos:k,uPropRot:I,uPropScale:O,uVoxSize:N},side:ds});return{mainMat:yt,shadowMat:bt,posU:k,rotU:I,scaleU:O,voxSizeU:N}},a=Ee([{x:-6,y:21,z:-1,sx:6,sy:3,sz:2,r:.85,g:.2,b:.18},{x:1,y:10,z:-9,sx:2,sy:3,sz:18,r:.18,g:.38,b:.78},{x:1,y:6,z:-9,sx:2,sy:10,sz:18,r:.92,g:.89,b:.8},{x:-12,y:1,z:-5.5,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-12,y:1,z:4,sx:24,sy:2,sz:1.5,r:.88,g:.72,b:.22},{x:-1,y:1,z:-1,sx:2,sy:22,sz:2,r:.34,g:.2,b:.1},{x:-1,y:15,z:-10,sx:2,sy:2,sz:20,r:.34,g:.2,b:.1},{x:10,y:0,z:-4,sx:6,sy:4,sz:8,r:.5,g:.3,b:.15},{x:-15,y:0,z:-5,sx:7,sy:6,sz:10,r:.46,g:.27,b:.14},{x:-12,y:-3,z:-5,sx:24,sy:4,sz:10,r:.42,g:.24,b:.12}],.68),f=h(1),x=new rt(a,f.mainMat),c=new rt(a,f.shadowMat);x.frustumCulled=!1,c.frustumCulled=!1;const g=new B(P.x+26,P.y+42,P.z-22);l.add(x),d.add(c);const u=Ee([{x:-2,y:4,z:-2,sx:4,sy:4,sz:4,r:.25,g:.85,b:.95},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:.5,g:.49,b:.47},{x:-6,y:-3,z:-3,sx:12,sy:6,sz:6,r:.43,g:.43,b:.42},{x:-3,y:-6,z:-3,sx:6,sy:12,sz:6,r:.56,g:.54,b:.5},{x:-3,y:-3,z:-6,sx:6,sy:6,sz:12,r:.46,g:.47,b:.44}],.68),v=h(1),b=new rt(u,v.mainMat),z=new rt(u,v.shadowMat);b.frustumCulled=!1,z.frustumCulled=!1;const R=new B(e.x-10,e.y+18,e.z+10);l.add(b),d.add(z);const G=Ee([{x:-3,y:-3,z:-3,sx:6,sy:6,sz:6,r:1,g:.92,b:.45},{x:-5,y:-5,z:-5,sx:10,sy:10,sz:10,r:1,g:.56,b:.14}],.75),F=h(0),C=new rt(G,F.mainMat);C.frustumCulled=!1,C.visible=!1,l.add(C);const D=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:.48,g:.36,b:.25}],.9),$=Ee([{x:-1,y:-1,z:-1,sx:2,sy:2,sz:2,r:1,g:.52,b:.12}],.9),y=[];for(let H=0;H<24;H++){const k=H%3===0,I=h(k?0:1),O=new rt(k?$:D,I.mainMat);O.frustumCulled=!1,O.visible=!1,l.add(O),y.push({mesh:O,mats:I,pos:new B,vel:new B,rot:new Gi,rotVel:new B})}let o=99;const U=new Gi,W=new yn,L=new Di;function tt(H,k,I,O){U.set(k,I,O),W.makeRotationFromEuler(U),L.setFromMatrix4(W),H.value.copy(L)}function V(H){o=0,F.posU.value.copy(H),C.visible=!0;for(let k=0;k<y.length;k++){const I=y[k],O=k/y.length*Math.PI*2+k%5*.2,N=16+k%7*5;I.pos.copy(H),I.mats.posU.value.copy(H),I.mesh.visible=!0,I.vel.set(Math.cos(O)*N,22+k%6*7,Math.sin(O)*N),I.rot.set(0,0,0),I.rotVel.set(3+k%4,2+k%5,4-k%3)}}function it(H,k,I){if(f.posU.value.set(g.x+Math.cos(H*.35)*14,g.y+Math.sin(H*1.8)*3,g.z+Math.sin(H*.35)*14),tt(f.rotU,Math.sin(H*1.4)*.08,H*.55,Math.cos(H*1.1)*.06),f.voxSizeU.value=I,v.posU.value.set(R.x,R.y+Math.sin(H*2.2)*3.5,R.z),tt(v.rotU,H*.9,H*1.35,H*.65),v.voxSizeU.value=I,o<2.2){o+=k;const O=o<.45?.5+o*3.8:Math.max(.1,2.2-(o-.45)*2.6);C.visible=o<1.25,F.scaleU.value=O,F.voxSizeU.value=I,tt(F.rotU,o*3.2,o*4.7,o*2.1);for(const N of y)N.vel.y-=55*k,N.pos.addScaledVector(N.vel,k),N.mats.posU.value.copy(N.pos),N.rot.x+=N.rotVel.x*k,N.rot.y+=N.rotVel.y*k,N.rot.z+=N.rotVel.z*k,tt(N.mats.rotU,N.rot.x,N.rot.y,N.rot.z),N.mats.scaleU.value=Math.max(.4,1-o/2.6),N.mats.voxSizeU.value=I;if(o>=2.2){C.visible=!1;for(const N of y)N.mesh.visible=!1}}}function _t(H){l.visible=H,d.visible=H}return{group:l,shadowGroup:d,update:it,triggerExplosion:V,setVisible:_t}}const Wi=[{id:"512",label:"512×256×512 (67M cells / ~13M + Boss & 96 Rigs)",wx:512,wy:256,wz:512,vramMiB:64},{id:"768",label:"768×128×768 (75M cells / ~31M + Boss & 128 Rigs)",wx:768,wy:128,wz:768,vramMiB:72},{id:"1024",label:"1024×128×1024 (134M cells / ~55M + Boss & 160 Rigs)",wx:1024,wy:128,wz:1024,vramMiB:128},{id:"268m",label:"1024×256×1024 (268M cells / ~110M + Boss & 200 Rigs)",wx:1024,wy:256,wz:1024,vramMiB:256}],ii=[{id:"shockwave",label:"Seismic Shockwave",mode:1},{id:"meteors",label:"Meteor Storm (Multi-Blast)",mode:2},{id:"tide",label:"Arcane Tide (100% Pulse)",mode:3},{id:"static",label:"Static (FX Paused)",mode:0}];async function Ln(P){try{const e=await fetch(P);if(!e.ok)return null;let s;if(P.endsWith(".gz")&&typeof DecompressionStream<"u"&&e.body){const o=new DecompressionStream("gzip"),U=e.body.pipeThrough(o);s=await new Response(U).arrayBuffer()}else s=await e.arrayBuffer();const l=new DataView(s),d=new Uint8Array(s);if(l.getUint32(0,!0)!==1196446291||l.getUint32(4,!0)!==1)return null;const h=l.getUint32(8,!0),a=l.getUint32(12,!0),f=l.getUint32(16,!0),x=l.getUint32(20,!0),c=l.getUint32(24,!0),g=l.getUint32(28,!0);let u=32;const v=h*16,b=d.slice(u,u+v);u+=v;const z=[];for(let o=0;o<a;o++)z.push({voxelOffset:l.getUint32(u,!0),voxelCount:l.getUint32(u+4,!0),width:l.getUint32(u+8,!0),height:l.getUint32(u+12,!0),depth:l.getUint32(u+16,!0),originX:l.getUint32(u+20,!0),originY:l.getUint32(u+24,!0),originZ:l.getUint32(u+28,!0)}),u+=32;const R=f*4,G=d.slice(u,u+R);u+=R;const F=x*8,C=d.slice(u,u+F);u+=F;const D=[];for(let o=0;o<c;o++)D.push({frameCount:l.getUint32(u,!0),fps:l.getUint32(u+4,!0)}),u+=8;const $=c*g*12*16,y=d.slice(u,u+$);return{paletteBytes:b,assets:z,staticVoxelBytes:G,rigVoxelBytes:C,rigVoxelCount:x,clips:D,clipFrameBytes:y}}catch(e){return console.warn("[webgpu] Could not load srpg_pack.bin.gz:",e),null}}const Vn=`
struct FrameUniforms {
  cam_pos: vec4<f32>,      // xyz = look target, w = ortho height in voxels
  cam_angles: vec4<f32>,   // x = yaw, y = pitch, z = width, w = height
  fx_params: vec4<f32>,    // x = time_s, y = spell_radius, z = spell_strength, w = fx_mode (0..3)
  spell_origin: vec4<f32>, // xz = spell epicenter, y = sun_angle, w = num_lights
  world_dim: vec4<u32>,    // x = wx, y = wy, z = wz, w = bx
  brick_dim: vec4<u32>,    // x = bx, y = by, z = bz, w = 0
};

@group(0) @binding(0) var<storage, read_write> voxels: array<u32>;
@group(0) @binding(1) var<storage, read_write> brick_occ: array<u32>;
@group(0) @binding(2) var<storage, read_write> surface_y: array<i32>;
@group(0) @binding(3) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(4) var<uniform> u: FrameUniforms;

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

  let wx_u = u.world_dim.x;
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

  let t = u.fx_params.x;
  let spell_r = u.fx_params.y;
  let spell_amp = u.fx_params.z;
  let fx_mode = i32(round(u.fx_params.w));
  let fx_on = fx_mode > 0;

  // 1. Grand SRPG Tactical Battlefield: stepped arena citadel + central sandstone boss dais + moat + hills
  let n = fbm(xz * (0.009 / max(1.0, scale_r * 0.72)));
  let fine = value_noise(xz * 0.06);
  var base_h = 16.0 + floor(n * 5.0) * 6.0 + fine * 2.5;

  let moat_r = 155.0 * scale_r;
  let moat_ring = abs(dist_c - moat_r);
  let river_cut = smoothstep(24.0 * scale_r, 6.0 * scale_r, moat_ring);
  base_h = mix(base_h, 10.0, river_cut);

  let cit_rad = 108.0 * scale_r;
  let box_d = max(abs(dc.x), abs(dc.y));
  let on_citadel = box_d < cit_rad;
  let on_wall = (box_d >= cit_rad - 8.0) && (box_d < cit_rad) && (abs(dc.x) > 18.0 && abs(dc.y) > 18.0);
  let tower_off = cit_rad - 6.0;
  let on_corner_tower = (abs(abs(dc.x) - tower_off) < 10.0) && (abs(abs(dc.y) - tower_off) < 10.0);
  let on_dais = box_d < (46.0 * scale_r);
  if (on_citadel) {
    base_h = 34.0;
  }
  if (on_dais) {
    base_h = 44.0;
  }

  let rim = smoothstep(195.0 * scale_r, 252.0 * scale_r, dist_c);
  base_h = base_h + floor(rim * 5.0) * 8.0;

  // 2. Full-World GPU Dynamic FX
  var heave = 0.0;
  var ring_band = 0.0;
  var trailing_ripple = 0.0;

  if (fx_mode == 1) {
    let sp_dist = length(xz - u.spell_origin.xz);
    let wave_delta = sp_dist - spell_r;
    ring_band = exp(-(wave_delta * wave_delta) / (280.0 * scale_r));
    trailing_ripple = sin(sp_dist * 0.14 - t * 6.5) * exp(-abs(wave_delta) * (0.012 / scale_r));
    let global_pulse = sin(xz.x * 0.035 + t * 2.2) * cos(xz.y * 0.035 - t * 1.9);
    heave = (ring_band * 12.0 + trailing_ripple * 4.0 + global_pulse * 1.4) * spell_amp;
  } else if (fx_mode == 2) {
    for (var k = 0; k < 4; k = k + 1) {
      let fk = f32(k);
      let phase = fract(t * 0.34 + fk * 0.25);
      let ang = fk * 1.5708 + floor(t * 0.34 + fk * 0.25) * 1.1;
      let m_center = half_w + vec2<f32>(cos(ang), sin(ang)) * (125.0 * scale_r);
      let mr = 10.0 + phase * 185.0 * scale_r;
      let d = length(xz - m_center) - mr;
      let rb = exp(-(d * d) / (190.0 * scale_r)) * (1.0 - phase * 0.55);
      ring_band = max(ring_band, rb);
      heave = heave + rb * 14.0 * spell_amp;
      trailing_ripple = trailing_ripple + sin(length(xz - m_center) * 0.16 - t * 8.0) * exp(-abs(d) * 0.02) * 0.5;
    }
    heave = heave + trailing_ripple * 3.5 * spell_amp;
  } else if (fx_mode == 3) {
    let w1 = sin(xz.x * 0.055 + t * 4.0);
    let w2 = cos(xz.y * 0.055 - t * 3.5);
    let w3 = sin((xz.x + xz.y) * 0.035 - t * 4.8);
    ring_band = smoothstep(0.38, 0.92, max(0.0, (w1 * w2 + w3) * 0.5));
    trailing_ripple = w1 * w2;
    heave = (w1 * 4.5 + w2 * 4.5 + w3 * 5.0) * spell_amp;
  }

  let terrain_top = clamp(i32(round(base_h + heave)), 2, wy - 20);
  surface_y[z * wx_u + x] = terrain_top;

  var struct_top = terrain_top;
  var struct_mat = 0u;
  if (on_corner_tower) {
    struct_top = clamp(terrain_top + 32, 2, wy - 8);
    struct_mat = 8u;
    if ((abs(abs(dc.x) - tower_off) < 6.0) && (abs(abs(dc.y) - tower_off) < 6.0)) {
      struct_top = clamp(terrain_top + 40, 2, wy - 4);
      struct_mat = 9u;
    }
  } else if (on_wall) {
    let crenel = select(11, 16, (((x / 4u + z / 4u) & 1u) == 0u));
    struct_top = clamp(terrain_top + crenel, 2, wy - 10);
    struct_mat = 8u;
  }

  var water_level = 18;
  if (fx_on) {
    water_level = 18 + i32(round(sin(xz.x * 0.18 + t * 4.5) * 1.2 + ring_band * 5.5 * spell_amp));
  }

  var has_tree = false;
  var tree_top = terrain_top;
  if (!on_citadel && river_cut < 0.2 && base_h > 22.0 && base_h < 68.0) {
    let cell = floor(xz / 15.0);
    let local_c = (xz - cell * 15.0) - vec2<f32>(7.5);
    let r = hash21(cell * 17.3);
    if (r > 0.65) {
      let rad = length(local_c);
      if (rad < 4.5) {
        has_tree = true;
        let th = 10 + i32(r * 11.0);
        tree_top = clamp(terrain_top + th - i32(rad * 2.2), terrain_top, wy - 8);
      }
    }
  }

  var has_debris = false;
  var debris_y0 = 0;
  var debris_y1 = 0;
  var debris_mat = 32u;
  if (fx_on && ring_band > 0.16 && !on_dais) {
    let dr = hash21(floor(xz / 3.0) + vec2<f32>(floor(t * 2.2) * 0.17));
    if (dr > 0.72) {
      let lift = i32(ring_band * (18.0 + dr * 32.0) * spell_amp);
      debris_y0 = clamp(struct_top + 6 + lift, 6, wy - 5);
      debris_y1 = clamp(debris_y0 + 3, 6, wy - 1);
      debris_mat = select(select(33u, 32u, dr > 0.79), 35u, dr > 0.88);
      if (fx_mode == 2 && dr > 0.76) { debris_mat = 34u; }
      has_debris = true;
    }
  }

  let crack_noise = value_noise(xz * 0.22 + vec2<f32>(t * 0.7, -t * 0.5));
  let is_ring_glow = fx_on && (ring_band > 0.58 || (ring_band > 0.20 && crack_noise > 0.64));
  let is_magma_crack = fx_on && (abs(trailing_ripple) > 0.58 && crack_noise > 0.70);

  var col_solid = 0u;
  var col_fx = 0u;
  let col_brick_base = (bz * b_dim_x + bx) * b_dim_y;
  let local_col_offset = (lz * 8u + lx) * 2u;
  let max_y_written = max(max(struct_top, water_level), max(tree_top, select(0, debris_y1, has_debris)));

  for (var by = 0u; by < b_dim_y; by = by + 1u) {
    let brick_id = col_brick_base + by;
    let word_base = brick_id * 128u + local_col_offset;

    if (i32(by * 8u) >= max_y_written) {
      voxels[word_base + 0u] = 0u;
      voxels[word_base + 1u] = 0u;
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
          if (is_ring_glow && depth < 3) {
            if (fx_mode == 2) { mat = select(34u, 33u, ring_band > 0.75); }
            else { mat = select(32u, 35u, ring_band > 0.78); }
            col_fx = col_fx + 1u;
          } else if (is_magma_crack && depth < 2) {
            mat = 34u;
            col_fx = col_fx + 1u;
          } else if (depth == 0) {
            if (on_dais) {
              mat = select(8u, 14u, (((x / 6u + z / 6u) & 1u) == 0u));
            } else if (on_citadel) {
              mat = select(2u, 1u, (((x / 6u + z / 6u) & 1u) == 0u));
            } else if (terrain_top <= water_level + 1) {
              mat = 6u;
            } else if (terrain_top > 62) {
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
          if (is_ring_glow && y >= struct_top - 2) { mat = 33u; col_fx = col_fx + 1u; }
          else { mat = struct_mat; }
        } else if (has_tree && y < tree_top) {
          mat = select(13u, 10u, y < terrain_top + 3);
          if (is_ring_glow) { mat = 32u; col_fx = col_fx + 1u; }
        } else if (y < water_level) {
          if (is_ring_glow && y == water_level - 1) { mat = 32u; col_fx = col_fx + 1u; }
          else { mat = select(11u, 12u, (y == water_level - 1) && (fine > 0.72)); }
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
`,$n=`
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
  counts: vec4<u32>,    // x = inst_count, y = max_vox, z = wx, w = wy
  brick_dim: vec4<u32>, // x = bx, y = by, z = bz, w = wz
};

@group(0) @binding(0) var<storage, read> static_voxels: array<u32>;
@group(0) @binding(1) var<storage, read> rig_voxels: array<vec2<u32>>;
@group(0) @binding(2) var<storage, read> clip_frames: array<vec4<i32>>;
@group(0) @binding(3) var<storage, read> instances: array<StampInstance>;
@group(0) @binding(4) var<storage, read> surface_y: array<i32>;
@group(0) @binding(5) var<storage, read_write> voxels: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> brick_occ: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> stats: array<atomic<u32>, 4>;
@group(0) @binding(8) var<uniform> su: StampUniforms;

fn write_voxel_atomic(wx: i32, wy: i32, wz: i32, mat: u32) {
  let w_x = i32(su.counts.z);
  let w_y = i32(su.counts.w);
  let w_z = i32(su.brick_dim.w);
  if (wx < 0 || wy < 0 || wz < 0 || wx >= w_x || wy >= w_y || wz >= w_z || mat == 0u) {
    return;
  }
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
  if (atomicLoad(&brick_occ[brick_id]) == 0u) {
    atomicOr(&brick_occ[brick_id], 1u);
  }
}

fn rotate_xz(x: i32, z: i32, rot4: u32) -> vec2<i32> {
  if (rot4 == 1u) { return vec2<i32>(-z, x); }
  if (rot4 == 2u) { return vec2<i32>(-x, -z); }
  if (rot4 == 3u) { return vec2<i32>(z, -x); }
  return vec2<i32>(x, z);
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
  let scale_div = max(1, i32((inst.rot_and_scale >> 8u) & 0xFFu));
  let cx = i32((inst.rot_and_scale >> 16u) & 0xFFu);
  let cz = i32((inst.rot_and_scale >> 24u) & 0xFFu);

  let wx_u = su.counts.z;
  let ax = clamp(inst.pos_x, 0, i32(wx_u) - 1);
  let az = clamp(inst.pos_z, 0, i32(su.brick_dim.w) - 1);
  let base_y = surface_y[u32(az) * wx_u + u32(ax)] + inst.pos_y_off;

  var lx = 0;
  var ly = 0;
  var lz = 0;
  var mat = 0u;

  if (inst.kind == 0u) {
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
      lx = lx + off.x;
      ly = ly + off.y;
      lz = lz + off.z;
    }
  }

  if (scale_div > 1) {
    lx = lx / scale_div;
    ly = ly / scale_div;
    lz = lz / scale_div;
  }

  let rxz = rotate_xz(lx, lz, rot4);
  write_voxel_atomic(inst.pos_x + rxz.x, base_y + ly, inst.pos_z + rxz.y, mat);

  if (lid.x == 0u) {
    let rem = min(128u, inst.voxel_count - wg_id.x * 128u);
    atomicAdd(&stats[3], rem);
  }
}
`,Wn=`
struct FrameUniforms {
  cam_pos: vec4<f32>,
  cam_angles: vec4<f32>,
  fx_params: vec4<f32>,
  spell_origin: vec4<f32>,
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
@group(0) @binding(4) var out_image: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(5) var<uniform> u: FrameUniforms;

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
        cell.x >= wdim.x || cell.y >= wdim.y || cell.z >= wdim.z) {
      break;
    }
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
  let cam_back = f32(u.world_dim.x) * 1.05;
  let ro = u.cam_pos.xyz
         - forward * cam_back
         + right * (ndc.x * ortho_h * 0.5 * aspect)
         + up * (ndc.y * ortho_h * 0.5);
  let rd = forward;

  let max_dist = f32(u.world_dim.x) * 2.5;
  let hit = trace_world(ro, rd, max_dist, 720);

  let sky = mix(vec3<f32>(0.09, 0.13, 0.22), vec3<f32>(0.24, 0.35, 0.54), clamp(1.0 - uv.y, 0.0, 1.0));
  if (hit.mat == 0u) {
    textureStore(out_image, px, vec4<f32>(sky, 1.0));
    return;
  }

  let pal_entry = palette[hit.mat];
  let speck = fract(sin(dot(vec3<f32>(hit.cell), vec3<f32>(12.9898, 78.233, 37.719))) * 43758.5453);
  let speck_amp = select(0.11, 0.04, hit.mat >= 64u);
  let albedo = pal_entry.rgb * (1.0 - speck_amp * 0.5 + speck * speck_amp);
  let emissive = pal_entry.w;

  var color = albedo;
  if (emissive > 0.9) {
    color = albedo * emissive;
  } else {
    let n = vec3<f32>(hit.normal);
    let wp = vec3<f32>(hit.cell) + vec3<f32>(0.5);
    let sun_a = u.spell_origin.y;
    let sun_dir = normalize(vec3<f32>(cos(sun_a) * 0.72, 0.84, sin(sun_a) * 0.72));
    let ndl = max(dot(n, sun_dir), 0.0);

    var shadow = 1.0;
    if (ndl > 0.01) {
      let sh = trace_world(wp + n * 0.55, sun_dir, 200.0, 220);
      if (sh.mat != 0u) { shadow = 0.32; }
    }

    let ao = voxel_ao(hit.cell, hit.normal);

    // 16 Dynamic colored point lights!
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

    var spell_glow = vec3<f32>(0.0);
    let fx_mode = i32(round(u.fx_params.w));
    if (fx_mode > 0) {
      let scale_r = f32(u.world_dim.x) / 512.0;
      let d_ring = abs(length(vec2<f32>(f32(hit.cell.x), f32(hit.cell.z)) - u.spell_origin.xz) - u.fx_params.y);
      let g = exp(-(d_ring * d_ring) / (950.0 * scale_r)) * u.fx_params.z;
      let glow_col = select(vec3<f32>(0.18, 0.75, 1.0), vec3<f32>(1.0, 0.45, 0.14), fx_mode == 2);
      spell_glow = glow_col * g * (0.45 + 0.55 * max(n.y, 0.0));
    }

    let ambient = mix(vec3<f32>(0.15, 0.18, 0.28), vec3<f32>(0.28, 0.34, 0.46), n.y * 0.5 + 0.5);
    let sun_col = vec3<f32>(1.08, 1.00, 0.88) * ndl * shadow;
    color = albedo * (ambient + sun_col + dyn_light) * ao + albedo * (spell_glow + vec3<f32>(emissive));
  }

  color = color / (color + vec3<f32>(0.85));
  color = pow(clamp(color, vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
  textureStore(out_image, px, vec4<f32>(color, 1.0));
}
`,Hn=`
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
`;function ye(P,e,s,l){return(P&3|(e&255)<<8|(s&255)<<16|(l&255)<<24)>>>0}function On(P,e,s){return(P&255|(e&255)<<8|(s&255)<<16)>>>0}class li{constructor(e,s,l,d,h,a,f,x,c,g,u){_(this,"canvas");_(this,"adapterName");_(this,"maxStorageMiB");_(this,"availableTiers");_(this,"hasRealAssets");_(this,"device");_(this,"context");_(this,"canvasFormat");_(this,"fxPipe");_(this,"stampPipe");_(this,"renderPipe");_(this,"blitPipe");_(this,"sampler");_(this,"pack");_(this,"uniformBuf");_(this,"stampUniformBuf");_(this,"statsBuf");_(this,"statsReadBuf");_(this,"paletteBuf");_(this,"staticVoxBuf");_(this,"rigVoxBuf");_(this,"clipFramesBuf");_(this,"instancesBuf");_(this,"lightsBuf");_(this,"statsZero",new Uint32Array(4));_(this,"statsPending",!1);_(this,"voxelBuf");_(this,"brickBuf");_(this,"heightBuf");_(this,"outTex");_(this,"fxBindGroup");_(this,"stampBindGroup");_(this,"renderBindGroup");_(this,"blitBindGroup");_(this,"texW",0);_(this,"texH",0);_(this,"tierIdx",0);_(this,"fxPresetIdx",0);_(this,"uniformF32",new Float32Array(24));_(this,"uniformU32",new Uint32Array(this.uniformF32.buffer));_(this,"stampUniformU32",new Uint32Array(8));_(this,"instancesBufCpu",new Int32Array(256*8));_(this,"instancesBufU32",new Uint32Array(this.instancesBufCpu.buffer));_(this,"lightsBufCpu",new Float32Array(128));_(this,"lastStats",{solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:131072,totalCells:67108864,vramMiB:64});this.canvas=e,this.device=s,this.context=l,this.canvasFormat=d,this.adapterName=h,this.maxStorageMiB=a,this.pack=u,this.hasRealAssets=u!==null,this.availableTiers=Wi.filter(b=>b.vramMiB<=a),this.availableTiers.length===0&&(this.availableTiers=[Wi[0]]),this.fxPipe=f,this.stampPipe=x,this.renderPipe=c,this.blitPipe=g,this.sampler=s.createSampler({magFilter:"linear",minFilter:"linear"}),this.uniformBuf=s.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.stampUniformBuf=s.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.statsBuf=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.statsReadBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const v=(b,z)=>{const R=b&&b.byteLength>0?b.byteLength:z,G=s.createBuffer({size:R,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return b&&b.byteLength>0&&s.queue.writeBuffer(G,0,b.buffer,b.byteOffset,b.byteLength),G};this.paletteBuf=v(u?u.paletteBytes:null,4096),this.staticVoxBuf=v(u?u.staticVoxelBytes:null,64),this.rigVoxBuf=v(u?u.rigVoxelBytes:null,64),this.clipFramesBuf=v(u?u.clipFrameBytes:null,64),this.instancesBuf=s.createBuffer({size:256*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.lightsBuf=s.createBuffer({size:512,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.resize(window.innerWidth,window.innerHeight),this.setTier(0)}static async tryCreate(e){if(!("gpu"in navigator)||!navigator.gpu)return null;try{const[s,l]=await Promise.all([navigator.gpu.requestAdapter({powerPreference:"high-performance"}),Ln("./srpg_pack.bin.gz")]);if(!s)return null;const d=Math.min(s.limits.maxStorageBufferBindingSize,256*1024*1024),h=Math.min(s.limits.maxBufferSize,256*1024*1024),a=await s.requestDevice({requiredLimits:{maxStorageBufferBindingSize:d,maxBufferSize:h,maxStorageBuffersPerShaderStage:Math.max(8,Math.min(s.limits.maxStorageBuffersPerShaderStage,10))}}),f=e.getContext("webgpu");if(!f)return null;const x=navigator.gpu.getPreferredCanvasFormat();f.configure({device:a,format:x,alphaMode:"opaque"});const c=s.info,g=(c==null?void 0:c.description)||(c==null?void 0:c.device)||(c==null?void 0:c.vendor)||"WebGPU Hardware",u=Math.floor(a.limits.maxStorageBufferBindingSize/(1024*1024)),v=a.createShaderModule({code:Vn}),b=a.createShaderModule({code:$n}),z=a.createShaderModule({code:Wn}),R=a.createShaderModule({code:Hn}),G=a.createComputePipeline({layout:"auto",compute:{module:v,entryPoint:"main"}}),F=a.createComputePipeline({layout:"auto",compute:{module:b,entryPoint:"main"}}),C=a.createComputePipeline({layout:"auto",compute:{module:z,entryPoint:"main"}}),D=a.createRenderPipeline({layout:"auto",vertex:{module:R,entryPoint:"vs"},fragment:{module:R,entryPoint:"fs",targets:[{format:x}]},primitive:{topology:"triangle-list"}});return new li(e,a,f,x,g,u,G,F,C,D,l)}catch(s){return console.warn("[webgpu] Init failed, falling back to WebGL2:",s),null}}get tier(){return this.availableTiers[this.tierIdx]}get fxPreset(){return ii[this.fxPresetIdx]}cycleTier(){return this.setTier((this.tierIdx+1)%this.availableTiers.length),this.tier}setTierById(e){const s=this.availableTiers.findIndex(l=>l.id===e);return s<0?!1:(this.setTier(s),!0)}setTier(e){this.tierIdx=Math.max(0,Math.min(this.availableTiers.length-1,e));const s=this.tier,l=s.wx>>>3,d=s.wy>>>3,h=s.wz>>>3,a=l*d*h,f=a*512,x=a*4,c=s.wx*s.wz*4;this.voxelBuf&&this.voxelBuf.destroy(),this.brickBuf&&this.brickBuf.destroy(),this.heightBuf&&this.heightBuf.destroy(),this.voxelBuf=this.device.createBuffer({size:f,usage:GPUBufferUsage.STORAGE}),this.brickBuf=this.device.createBuffer({size:x,usage:GPUBufferUsage.STORAGE}),this.heightBuf=this.device.createBuffer({size:c,usage:GPUBufferUsage.STORAGE}),this.lastStats={solidVoxels:0,fxVoxels:0,activeBricks:0,stampedVoxels:0,totalBricks:a,totalCells:s.wx*s.wy*s.wz,vramMiB:Math.round((f+x+c)/(1024*1024)*10)/10},this.rebuildBindGroups()}cycleFxPreset(){return this.fxPresetIdx=(this.fxPresetIdx+1)%ii.length,this.fxPreset}setFxPreset(e){const s=ii.findIndex(l=>l.id===e);s>=0&&(this.fxPresetIdx=s)}resize(e,s){const l=Math.min(window.devicePixelRatio||1,1.5),d=Math.max(64,Math.floor(e*l)),h=Math.max(64,Math.floor(s*l));d===this.texW&&h===this.texH||(this.texW=d,this.texH=h,this.canvas.width=d,this.canvas.height=h,this.context.configure({device:this.device,format:this.canvasFormat,alphaMode:"opaque"}),this.outTex&&this.outTex.destroy(),this.outTex=this.device.createTexture({size:[d,h,1],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.voxelBuf&&this.brickBuf&&this.heightBuf&&this.rebuildBindGroups())}rebuildBindGroups(){const e=this.outTex.createView();this.fxBindGroup=this.device.createBindGroup({layout:this.fxPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.heightBuf}},{binding:3,resource:{buffer:this.statsBuf}},{binding:4,resource:{buffer:this.uniformBuf}}]}),this.stampBindGroup=this.device.createBindGroup({layout:this.stampPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.staticVoxBuf}},{binding:1,resource:{buffer:this.rigVoxBuf}},{binding:2,resource:{buffer:this.clipFramesBuf}},{binding:3,resource:{buffer:this.instancesBuf}},{binding:4,resource:{buffer:this.heightBuf}},{binding:5,resource:{buffer:this.voxelBuf}},{binding:6,resource:{buffer:this.brickBuf}},{binding:7,resource:{buffer:this.statsBuf}},{binding:8,resource:{buffer:this.stampUniformBuf}}]}),this.renderBindGroup=this.device.createBindGroup({layout:this.renderPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.voxelBuf}},{binding:1,resource:{buffer:this.brickBuf}},{binding:2,resource:{buffer:this.paletteBuf}},{binding:3,resource:{buffer:this.lightsBuf}},{binding:4,resource:e},{binding:5,resource:{buffer:this.uniformBuf}}]}),this.blitBindGroup=this.device.createBindGroup({layout:this.blitPipe.getBindGroupLayout(0),entries:[{binding:0,resource:e},{binding:1,resource:this.sampler}]})}buildAndUploadInstances(e){const s=this.pack;if(!s)return{count:0,maxVox:0};const l=this.tier,d=l.wx>>>1,h=l.wz>>>1,a=l.wx/512,f=l.wy>=256?1:2,x=l.id==="268m"?200:l.id==="1024"?160:l.id==="768"?128:96,c=this.instancesBufCpu,g=this.instancesBufU32;let u=0,v=s.rigVoxelCount;const b=(o,U,W,L,tt,V,it,_t)=>{const H=u*8;c[H+0]=o|0,c[H+1]=U|0,c[H+2]=W|0,g[H+3]=L>>>0,g[H+4]=tt>>>0,g[H+5]=V>>>0,g[H+6]=it>>>0,g[H+7]=_t>>>0,it>v&&(v=it),u++},z=s.assets[0];b(d,0,h,ye(2,f,z.originX,z.originZ),0,z.voxelOffset,z.voxelCount,0);const R=s.assets[1],G=Math.round(Math.sin(e*2.5)*4+5),F=Math.round(36*a);b(d-F,G,h-F,ye(0,f,R.originX,R.originZ),0,R.voxelOffset,R.voxelCount,0),b(d+F,G,h-F,ye(3,f,R.originX,R.originZ),0,R.voxelOffset,R.voxelCount,0);const C=s.assets[2],D=Math.round(40*a);b(d-Math.round(28*a),0,h+D,ye(2,f,C.originX,C.originZ),0,C.voxelOffset,C.voxelCount,0),b(d+Math.round(28*a),0,h+D,ye(2,f,C.originX,C.originZ),0,C.voxelOffset,C.voxelCount,0);const $=Math.min(48,Math.floor(x/3)),y=x-$;for(let o=0;o<x;o++){const U=o<$,tt=(U?o:o-$)/(U?$:y)*Math.PI*2,V=U?(76+o%2*14)*a:(188+o%3*18)*a,it=Math.round(d+Math.cos(tt)*V),_t=Math.round(h+Math.sin(tt)*V),H=o%7===0?2:o%2===0?0:1,k=U?2+o%2:o%2,I=s.clips[k%s.clips.length],O=Math.floor(e*(I.fps||8)+o*.7)%Math.max(1,I.frameCount);b(it,0,_t,ye(o%4,2,0,0),1,0,s.rigVoxelCount,On(H,k,O))}return this.device.queue.writeBuffer(this.instancesBuf,0,this.instancesBufCpu.buffer,0,u*32),this.stampUniformU32[0]=u,this.stampUniformU32[1]=v,this.stampUniformU32[2]=l.wx,this.stampUniformU32[3]=l.wy,this.stampUniformU32[4]=l.wx>>>3,this.stampUniformU32[5]=l.wy>>>3,this.stampUniformU32[6]=l.wz>>>3,this.stampUniformU32[7]=l.wz,this.device.queue.writeBuffer(this.stampUniformBuf,0,this.stampUniformU32.buffer,0,32),{count:u,maxVox:v}}buildAndUploadLights(e){const s=this.tier,l=s.wx*.5,d=s.wz*.5,h=s.wx/512,a=this.lightsBufCpu;let f=0;const x=(u,v,b,z,R,G,F,C)=>{const D=f*8;a[D+0]=u,a[D+1]=v,a[D+2]=b,a[D+3]=z,a[D+4]=R,a[D+5]=G,a[D+6]=F,a[D+7]=C,f++};x(l,130,d,135*h,1,.78,.25,1.35),x(l-36*h,95,d-36*h,90*h,.15,.9,1,1.25),x(l+36*h,95,d-36*h,90*h,.15,.9,1,1.25);const c=1.1+Math.sin(e*9)*.15,g=102*h;x(l-g,82,d-g,92*h,1,.45,.12,c),x(l+g,82,d-g,92*h,1,.45,.12,c),x(l-g,82,d+g,92*h,1,.45,.12,c),x(l+g,82,d+g,92*h,1,.45,.12,c);for(let u=0;u<9;u++){const v=e*(.65+u%3*.22)+u*.69813,b=(75+u%3*48)*h,z=l+Math.cos(v)*b,R=d+Math.sin(v)*b,G=64+Math.sin(e*2.5+u)*20,F=u%3===0?[.18,.92,1]:u%3===1?[.95,.25,1]:[1,.68,.15];x(z,G,R,80*h,F[0],F[1],F[2],1.15)}this.device.queue.writeBuffer(this.lightsBuf,0,this.lightsBufCpu.buffer,0,512)}writeUniforms(e,s,l,d,h,a,f){const x=this.tier,c=this.uniformF32,g=this.uniformU32;c[0]=e.camX,c[1]=e.camY,c[2]=e.camZ,c[3]=e.orthoH,c[4]=e.yaw,c[5]=e.pitch,c[6]=this.texW,c[7]=this.texH,c[8]=s,c[9]=h,c[10]=a,c[11]=f!==void 0?f:this.fxPreset.mode,c[12]=l,c[13]=.65,c[14]=d,c[15]=16,g[16]=x.wx,g[17]=x.wy,g[18]=x.wz,g[19]=x.wx>>>3,g[20]=x.wx>>>3,g[21]=x.wy>>>3,g[22]=x.wz>>>3,g[23]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformF32.buffer,0,96)}renderFrame(e,s,l,d,h,a,f,x){const c=this.tier;this.writeUniforms(e,s,l,d,h,a),this.buildAndUploadLights(s);const{count:g,maxVox:u}=this.buildAndUploadInstances(s),v=this.device.createCommandEncoder(),b=x&&f&&!this.statsPending;if(f){b&&this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero);const z=v.beginComputePass();if(z.setPipeline(this.fxPipe),z.setBindGroup(0,this.fxBindGroup),z.dispatchWorkgroups(c.wx>>>3,1,c.wz>>>3),z.end(),g>0&&u>0){const R=v.beginComputePass();R.setPipeline(this.stampPipe),R.setBindGroup(0,this.stampBindGroup),R.dispatchWorkgroups(u+127>>>7,g,1),R.end()}b&&v.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16)}{const z=v.beginComputePass();z.setPipeline(this.renderPipe),z.setBindGroup(0,this.renderBindGroup),z.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),z.end()}{const z=this.context.getCurrentTexture().createView(),R=v.beginRenderPass({colorAttachments:[{view:z,loadOp:"clear",clearValue:{r:.09,g:.13,b:.22,a:1},storeOp:"store"}]});R.setPipeline(this.blitPipe),R.setBindGroup(0,this.blitBindGroup),R.draw(3),R.end()}this.device.queue.submit([v.finish()]),b&&(this.statsPending=!0,this.statsReadBuf.mapAsync(GPUMapMode.READ).then(()=>{const z=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=z[0],this.lastStats.fxVoxels=z[1],this.lastStats.activeBricks=z[2],this.lastStats.stampedVoxels=z[3],this.statsReadBuf.unmap(),this.statsPending=!1}).catch(()=>{this.statsPending=!1}))}async runCeilingBench(e){const s=this.tierIdx,l=this.fxPresetIdx;this.fxPresetIdx=0;const d=[`--- WebGPU 3-Pass Brick-DDA + Real Bosses & Rigs Bench (${this.texW}×${this.texH}, 16 Lights) ---`,`Adapter: ${this.adapterName} | Max Storage: ${this.maxStorageMiB} MiB | Pack: ${this.hasRealAssets?"srpg_pack.bin.gz (loaded)":"fallback"}`];for(let h=0;h<this.availableTiers.length;h++){this.setTier(h);const a=this.tier,f={camX:a.wx*.5,camY:a.wy>=256?85:50,camZ:a.wz*.5,orthoH:a.wx*.48,yaw:.7854,pitch:.48};this.buildAndUploadLights(1.4);const{count:x,maxVox:c}=this.buildAndUploadInstances(1.4);this.device.queue.writeBuffer(this.statsBuf,0,this.statsZero),this.writeUniforms(f,1.4,a.wx*.5,a.wz*.5,a.wx*.25,1,1);{const C=this.device.createCommandEncoder(),D=C.beginComputePass();if(D.setPipeline(this.fxPipe),D.setBindGroup(0,this.fxBindGroup),D.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),D.end(),x>0){const $=C.beginComputePass();$.setPipeline(this.stampPipe),$.setBindGroup(0,this.stampBindGroup),$.dispatchWorkgroups(c+127>>>7,x,1),$.end()}if(C.copyBufferToBuffer(this.statsBuf,0,this.statsReadBuf,0,16),this.device.queue.submit([C.finish()]),await this.device.queue.onSubmittedWorkDone(),!this.statsPending){await this.statsReadBuf.mapAsync(GPUMapMode.READ);const $=new Uint32Array(this.statsReadBuf.getMappedRange());this.lastStats.solidVoxels=$[0],this.lastStats.fxVoxels=$[1],this.lastStats.activeBricks=$[2],this.lastStats.stampedVoxels=$[3],this.statsReadBuf.unmap()}}const g=async(C,D)=>{for(let y=0;y<3;y++){this.writeUniforms(f,1+y*.016,a.wx*.5,a.wz*.5,60+y*12,1,1);const o=this.device.createCommandEncoder();if(C&1){const U=o.beginComputePass();U.setPipeline(this.fxPipe),U.setBindGroup(0,this.fxBindGroup),U.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),U.end()}if(C&2&&x>0){const U=o.beginComputePass();U.setPipeline(this.stampPipe),U.setBindGroup(0,this.stampBindGroup),U.dispatchWorkgroups(c+127>>>7,x,1),U.end()}if(C&4){const U=o.beginComputePass();U.setPipeline(this.renderPipe),U.setBindGroup(0,this.renderBindGroup),U.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),U.end()}this.device.queue.submit([o.finish()]),await this.device.queue.onSubmittedWorkDone()}const $=[];for(let y=0;y<D;y++){const o=y%30/30;this.writeUniforms({...f,yaw:.7854+o*.4},1+y*.016,a.wx*.5,a.wz*.5,25+o*a.wx*.42,1,1);const U=performance.now(),W=this.device.createCommandEncoder();if(C&1){const L=W.beginComputePass();L.setPipeline(this.fxPipe),L.setBindGroup(0,this.fxBindGroup),L.dispatchWorkgroups(a.wx>>>3,1,a.wz>>>3),L.end()}if(C&2&&x>0){const L=W.beginComputePass();L.setPipeline(this.stampPipe),L.setBindGroup(0,this.stampBindGroup),L.dispatchWorkgroups(c+127>>>7,x,1),L.end()}if(C&4){const L=W.beginComputePass();L.setPipeline(this.renderPipe),L.setBindGroup(0,this.renderBindGroup),L.dispatchWorkgroups(this.texW+15>>>4,this.texH+15>>>4,1),L.end()}this.device.queue.submit([W.finish()]),await this.device.queue.onSubmittedWorkDone(),$.push(performance.now()-U)}return $.sort((y,o)=>y-o),$[Math.floor($.length/2)]},u=await g(1,16),v=await g(2,16),b=await g(4,16),z=await g(7,20),R=(this.lastStats.solidVoxels/1e6).toFixed(1),G=(this.lastStats.stampedVoxels/1e6).toFixed(2),F=`${a.wx}×${a.wy}×${a.wz} (${R}M+${G}M char, ${a.vramMiB}MiB): FX=${u.toFixed(2)}ms Stamp=${v.toFixed(2)}ms Render=${b.toFixed(2)}ms Full=${z.toFixed(2)}ms (${Math.round(1e3/Math.max(.05,z))} fps)`;d.push(F),console.log("[webgpu-bench]",F),e(d.join(`
`))}return this.setTier(s),this.fxPresetIdx=l,d.join(`
`)}getResolution(){return{w:this.texW,h:this.texH}}}const Hi=new B(.3,.8,.55).normalize(),qn=new B(.8,.45,-.25).normalize();function Nn(P,e){let s=(P-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s}async function Xn(){const P=document.getElementById("loading"),e=document.getElementById("hud"),s=document.getElementById("drawer"),l=document.getElementById("camera-dock"),d=document.getElementById("stats"),h=document.getElementById("pill-fps"),a=document.getElementById("pill-scene"),f=document.getElementById("pill-mode"),x=document.getElementById("inspect-banner"),c=document.getElementById("inspect-frame"),g=document.getElementById("compass"),u=document.getElementById("compass-needle"),v=document.getElementById("compass-pitch"),b=[0,1,2,3].map(t=>document.getElementById(`c-${t}`)),z=["N","E","S","W"],R=document.getElementById("gpu-canvas"),G=new URLSearchParams(window.location.search),F=G.get("scene"),C=G.get("mode"),D=G.get("tier"),$=G.get("fx"),y=F!=="mega";P.textContent=y?"Loading 320×320 Tactical Courtyard & 10 voxel characters…":"Initializing WebGPU Compute Voxel Engine & Mega-Map…";const o=y?null:await li.tryCreate(R);o&&(D&&o.setTierById(D),$&&o.setFxPreset($));const U=performance.now(),W=await Fn(y?"./courtyard_3d.bin":"./hero_3d.bin"),L=y?null:await In("./hero_2d.bin"),tt=performance.now()-U;P.textContent="Baking static shadows and 8-light atlas…";const V=new Cn({antialias:!1,powerPreference:"high-performance"});V.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),V.setSize(window.innerWidth,window.innerHeight),V.outputColorSpace=kn,V.autoClear=!1,document.body.appendChild(V.domElement);const it=V.getContext(),_t=it.getExtension("WEBGL_debug_renderer_info"),H=String(_t?it.getParameter(_t.UNMASKED_RENDERER_WEBGL):it.getParameter(it.RENDERER)),k=W.meta,I=new B(...k.scene_min),O=new B(...k.scene_max),N=new B().addVectors(I,O).multiplyScalar(.5),yt=Math.max(40,Math.floor((O.x-I.x)/40)*40),bt=Math.max(40,Math.floor((O.z-I.z)/40)*40),De=y?1:4,Le=[];for(let t=0;t<De;t++)for(let i=0;i<De;i++)Le.push([i,t,i*yt,t*bt]);const fs=Le.map(([,,t,i])=>[t,i]);let Y=y?1:2;const ps=(t=Y)=>y?O.clone():new B(O.x+yt*(t-1),O.y,O.z+bt*(t-1)),ms=(t=Y)=>new B().addVectors(I,ps(t)).multiplyScalar(.5),It=I.clone(),ci=ps(2);ms(2);const ui=y?k.lights.map(t=>({...t,pos:[...t.pos]})):k.lights.map((t,i)=>{if(i===0)return{...t,pos:[...t.pos]};const p=fs[i%4];return{...t,pos:[t.pos[0]+p[0],t.pos[1],t.pos[2]+p[1]],radius:t.radius*1.15}}),ct=new En(It,ci,Hi),di=Array.from({length:8},()=>new Li(0,0,0,1)),hi=Array.from({length:8},()=>new Li(0,0,0,0)),Ve={uAmbient:{value:y?.22:.2},uFillDir:{value:qn},uFillColor:{value:new B(.46,.6,1)},uFillIntensity:{value:.28},uKeyDir:{value:Hi},uKeyColor:{value:new B(1,.8,.56)},uKeyIntensity:{value:.96},uKeyReach:{value:110},uKeyFade:{value:.45},uKeyBias:{value:y?.85:1.1},uKeyViewMat:{value:ct.keyViewMat},uKeyOrthoSize:{value:ct.keyOrthoSize},uKeyStaticTex:{value:ct.keyStaticRT.texture},uKeyDynTex:{value:ct.keyDynRT.texture},uLightCount:{value:8},uLightPos:{value:di},uLightColor:{value:hi},uPlBias:{value:1.15},uPlStaticAtlas:{value:ct.plStaticAtlasRT.texture},uPlDynAtlas:{value:ct.plDynAtlasRT.texture},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}};function fi(){return Y>1?ui:k.lights}function pi(t){const i=fi();for(let p=0;p<Math.min(8,i.length);p++){const w=i[p],m=.86+.1*Math.sin(t*9+p*1.7)+.06*Math.sin(t*23+p);di[p].set(w.pos[0],w.pos[1],w.pos[2],w.radius),hi[p].set(w.color[0],w.color[1],w.color[2],w.intensity*m)}}pi(0);const re=new ae,Et=new ae,xs=new ae,$e=new ae,gs=new ae,ws=t=>new ee({glslVersion:se,vertexShader:Sn,fragmentShader:Zi,uniforms:{...Ve,uStride:{value:t}},side:ai}),be=ws(1),_s=ws(2),ys=ws(4),We=new te,Me=new te,ze=new te;Me.visible=!1,ze.visible=!1,re.add(We),re.add(Me),re.add(ze);const mi=[];for(let t=0;t<Le.length;t++){const[i,p,w,m]=Le[t],n=new te,r=new te,M=new te;n.position.set(w,0,m),r.position.set(w,0,m),M.position.set(w,0,m),n.matrixAutoUpdate=!1,n.updateMatrix(),r.matrixAutoUpdate=!1,r.updateMatrix(),M.matrixAutoUpdate=!1,M.updateMatrix(),We.add(n),Me.add(r),ze.add(M),mi.push({gx:i,gz:p,q1:n,q2:r,q4:M});for(const T of W.static1x){const S=new rt(T.geometry,be);if(S.position.set(T.origin[0],T.origin[1],T.origin[2]),S.matrixAutoUpdate=!1,S.updateMatrix(),n.add(S),i<2&&p<2){const A=new rt(T.geometry,ct.orthoMat1x);A.position.set(T.origin[0]+w,T.origin[1],T.origin[2]+m),A.matrixAutoUpdate=!1,A.updateMatrix(),xs.add(A)}}for(const T of W.static2x){const S=new rt(T.geometry,_s);S.position.set(T.origin[0],T.origin[1],T.origin[2]),S.matrixAutoUpdate=!1,S.updateMatrix(),r.add(S)}for(const T of W.static4x){const S=new rt(T.geometry,ys);S.position.set(T.origin[0],T.origin[1],T.origin[2]),S.matrixAutoUpdate=!1,S.updateMatrix(),M.add(S)}}ct.bakeStatic(V,xs,ui,1),xs.clear();const le=new B(...k.lights[0].pos),xi=k.lights[0].radius+40,He=[];for(const t of k.spots_100)He.push([t[0],t[1],t[2]]);if(!y)for(let t=0;t<900;t++){const i=k.spots_100[t%k.spots_100.length],p=t<100?1+t%3:t%fs.length,[w,m]=fs[p],n=t>=100?(t*37%19-9)*2:0,r=t>=100?(t*53%19-9)*2:0;He.push([i[0]+w+n,i[1],i[2]+m+r])}const Tt=[];for(let t=0;t<He.length;t++){const i=He[t],p=t%W.knights1x.length,w=new B(i[0],i[1],i[2]),m=w.distanceTo(le)<=xi,n=new rt(W.knights1x[p][0],be);n.position.copy(w),n.matrixAutoUpdate=!1,n.updateMatrix(),Et.add(n);const r=new rt(W.knights1x[p][0],ct.orthoMat1x);r.position.copy(w),r.matrixAutoUpdate=!1,r.updateMatrix(),$e.add(r);const M=new rt(W.knights1x[p][0],ct.pointMat1x);M.position.copy(w),M.matrixAutoUpdate=!1,M.updateMatrix(),M.visible=m,gs.add(M),Tt.push({main:n,key:r,pl:M,arch:p,phase:t*.137,nearFire:m,spot:i})}const ce=[];if(k.sculpted_chars&&W.sculpted.length>0){const t=[];for(let i=0;i<k.sculpted_chars.length;i++){const p=k.sculpted_chars[i];t.push({archIdx:i,pos:p.pos,hover:p.id==="spectral_steed",label:p.label})}if(k.extra_sculpted)for(const i of k.extra_sculpted)t.push({archIdx:i.arch_idx,pos:i.pos,hover:!1,label:i.label});for(const i of t){const p=W.sculpted[i.archIdx];if(!p)continue;const w=new B(...i.pos),m=w.distanceTo(le)<=xi+40,n=new rt(p.g1x,be);n.position.copy(w),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),Et.add(n);const r=new rt(p.g1x,ct.orthoMat1x);r.position.copy(w),r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.updateMatrix(),$e.add(r);const M=new rt(p.g1x,ct.pointMat1x);M.position.copy(w),M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.updateMatrix(),M.visible=m,gs.add(M),ce.push({main:n,key:r,pl:M,archIdx:i.archIdx,spot:i.pos,hover:i.hover,label:i.label})}}const Ot=new B;for(const t of k.hero_spots)Ot.x+=t[0],Ot.y+=t[1]+.55*k.kh,Ot.z+=t[2];Ot.divideScalar(k.hero_spots.length);const ue=Dn(Ot,le,Ve);Et.add(ue.group),$e.add(ue.shadowGroup);const vs=Ji();function bs(t,i,p,w,m,n,r,M,T,S,A){const q=new ri;q.setAttribute("position",new mt(vs.position,3)),q.setAttribute("aFaceId",new mt(vs.faceId,1)),q.setIndex(new mt(vs.index,1));const J=new Float32Array(t*4),K=new Float32Array(t*4);let nt=A;const Q=()=>(nt=nt*1664525+1013904223>>>0,nt/4294967296);for(let Z=0;Z<t;Z++)J[Z*4]=Q()*p.x,J[Z*4+1]=Q()*p.y,J[Z*4+2]=Q()*p.z,J[Z*4+3]=Q(),K[Z*4]=M[0],K[Z*4+1]=M[1],K[Z*4+2]=M[2],K[Z*4+3]=T+Q()*(S-T);q.setAttribute("aSeed",new ve(J,4)),q.setAttribute("aColor",new ve(K,4)),q.instanceCount=t;const zt=new B(m,n,r),lt=new ee({glslVersion:se,vertexShader:Pn,fragmentShader:Tn,uniforms:{uTime:{value:12},uBoxOrigin:{value:i},uBoxSize:{value:p},uVelocity:{value:w},uVoxSize:{value:zt.clone()},uAlphaScale:{value:1},uHdrExposure:{value:1.2},uContrast:{value:1.24},uContrastPivot:{value:.43},uMaxOutput:{value:.97}},transparent:!0,depthWrite:!1,side:ai}),Wt=new rt(q,lt);return Wt.frustumCulled=!1,{mesh:Wt,mat:lt,geo:q,baseSize:zt}}const Ms=yt*2+80,zs=bt*2+80,Pt=bs(24e3,new B(It.x-20,It.y,It.z-20),new B(Ms,440,zs),new B(6,-22,4),1,1,1,[.93,.95,1],.72,.95,4242),Rt=bs(24e3,new B(It.x-20,It.y,It.z-20),new B(Ms,440,zs),new B(5,-72,3),1,2,1,[.58,.78,1],.78,.96,9001),At=bs(1e4,new B(It.x-40,ci.y+40,It.z-40),new B(Ms,36,zs),new B(4,0,1),3,1,3,[.9,.93,1],.04,.08,7777);Et.add(Pt.mesh),Et.add(Rt.mesh),Et.add(At.mesh);const Bt=new Gn,Oe=new ae,tn=new Ge(-1,1,1,-1,-1,1),gi={value:new Ut(0,0)},wi={value:.234},_i={value:new Ut(window.innerWidth,window.innerHeight)},yi=t=>new ee({glslVersion:se,vertexShader:An,fragmentShader:Rn,uniforms:{...Ve,uInstOffset:{value:t},uPanPx:gi,uScale:wi,uViewport:_i},depthTest:!1,depthWrite:!1,side:ds}),vi=yi(new B(0,0,0));let de=null,Gt=null;const Be=[];if(L){de=new rt(L.heroStatic,vi),de.frustumCulled=!1,de.renderOrder=0,Oe.add(de),Gt=new rt(L.fullStatic,vi),Gt.frustumCulled=!1,Gt.visible=!1,Gt.renderOrder=0,Oe.add(Gt);for(let t=0;t<k.spots_100.length;t++){const i=k.spots_100[t],p=t%L.knights.length,w=yi(new B(i[0],i[1],i[2])),m=new rt(L.knights[p][0],w);m.frustumCulled=!1;const n=i[0]+i[1]+i[2];m.renderOrder=10+n,Oe.add(m),Be.push({mesh:m,mat:w,arch:p,phase:t*.137,spot:i,depth:n})}}let qe=0,Bs=0;function en(){const t=performance.now(),i=[[-6,6],[8,-4],[-14,-6],[4,14],[12,8]],p=i[qe%i.length];qe++;const w=new B(le.x+p[0],le.y-1,le.z+p[1]),m=11;let n=0;const r=(M,T)=>{for(const S of M){const A=S.origin[0],q=S.origin[1],J=S.origin[2],K=16*T;if(w.x+m<A||w.x-m>A+K||w.y+m<q||w.y-m>q+K||w.z+m<J||w.z-m>J+K)continue;const nt=S.geometry.getAttribute("aPos"),Q=S.geometry.getAttribute("aColor"),zt=nt.array,lt=Q.array;let Wt=!1;for(let Z=0;Z<nt.count;Z++){const wt=A+zt[Z*3]*T,Ct=q+zt[Z*3+1]*T,js=J+zt[Z*3+2]*T,Qs=wt-w.x,Js=Ct-w.y,Ue=js-w.z,Ie=Math.hypot(Qs,Js*.7,Ue);if(Ie<m){const ti=Math.round((1-Ie/m)*6.5/T);zt[Z*3+1]=Math.max(0,zt[Z*3+1]-ti);const os=Math.max(0,1-Ie/(m*.55));lt[Z*3]=Math.min(255,Math.round(lt[Z*3]*.25+os*185)),lt[Z*3+1]=Math.min(255,Math.round(lt[Z*3+1]*.22+os*65)),lt[Z*3+2]=Math.round(lt[Z*3+2]*.2),Wt=!0}}Wt&&(nt.needsUpdate=!0,Q.needsUpdate=!0,n++)}};r(W.static1x,1),r(W.static2x,2),r(W.static4x,4),Bs=performance.now()-t,ue.triggerExplosion(new B(w.x,w.y+5,w.z)),Bt.invalidateCache(),console.log(`[crater] Carved ${n} chunks in ${Bs.toFixed(2)} ms`)}const Cs=y?125:k.kh*Math.sqrt(2/3)/.3,ks=y?285:520,bi=()=>y?430:520*Math.max(2,Y),sn=()=>y?680:760*Math.max(2,Y),nn=y?950:2100,ht=new Ge(-100,100,100,-100,10,6400);let X=!y&&o&&C!=="tri2d"&&C!=="3d"&&C!=="2d"?"gpu":C==="3d"?"3d":C==="2d"&&L?"2d":"tri2d";const E={camX:o?o.tier.wx*.5:256,camY:o?o.tier.wy>=256?82:48:82,camZ:o?o.tier.wz*.5:256,orthoH:o?o.tier.wx*.48:245,yaw:.785398,pitch:.46};let ie=E.orthoH,Ss=E.camX,Ts=E.camZ,qt=1.4,Ce=0;function Mi(){if(!o)return;const t=o.tier;E.camX=t.wx*.5,E.camY=t.wy>=256?82:48,E.camZ=t.wz*.5,E.orthoH=t.wx*.48,ie=E.orthoH,Ss=E.camX,Ts=E.camZ,qt=1.1}let Dt=!0,ke=!1,Nt=!y,ot=y?Tt.length:100,Xt=8,Mt="auto",ft=y?0:2,xt=y?"wide":"hero",Se=!0;const ne=Math.atan(1/Math.SQRT2),on=.16,an=1.44;let at=0,gt=0,vt=ne,Yt=!1,Lt=!1,zi=0,Ps=0,Rs=ne,Ne=0,he=1,Bi=.34;const Xe=y?ks:Cs,Te=new B(N.x,I.y+60,N.z),Ye=y?Te:Ot;let et=Xe,kt=Xe;const dt=Ye.clone(),St=Ye.clone();let Kt=!1,Vt=1,Ci=.44,As=Xe,Ke=Xe;const ki=Ye.clone(),Ze=Ye.clone();let fe=12,pe=8,Zt="",me={texW:0,texH:0,cacheHit:!1,staticBakeMs:0},oe=!1,st=0;const je=new cs(.24,.34,.56);function rn(){const t=window.innerWidth/Math.max(1,window.innerHeight),i=1/Math.max(1.2,t),p=Math.min(410,640*i),w=p*.74,m=Math.min(820,1260*i),n=m*.78;return{b1Lo:w,b1Hi:p,b2Lo:n,b2Hi:m}}function xe(){return Mt==="1x"?1:Mt==="2x"?2:Mt==="4x"?4:st<.5?1:st<1.5?2:4}function Si(t,i){We.visible=t===1,Me.visible=t===2,ze.visible=t===4;const p=t===4?ys:t===2?_s:be,w=t===4?ct.orthoMat4x:t===2?ct.orthoMat2x:ct.orthoMat1x,m=Y>1?ot:Math.min(ot,100);for(let n=0;n<m;n++){const r=Tt[n],M=t===4?W.knights4x[r.arch]:t===2?W.knights2x[r.arch]:W.knights1x[r.arch],T=Math.floor(((i/1.6+r.phase)%1+1)%1*M.length)%M.length,S=M[T];r.main.geometry=S,r.main.material=p,r.key.geometry=S,r.key.material=w,r.nearFire&&(r.pl.geometry=S);const A=t>1?Math.round(r.spot[0]/t)*t:r.spot[0],q=t>1?Math.round(r.spot[1]/t)*t:r.spot[1],J=t>1?Math.round(r.spot[2]/t)*t:r.spot[2];(r.main.position.x!==A||r.main.position.y!==q||r.main.position.z!==J)&&(r.main.position.set(A,q,J),r.main.updateMatrix(),r.key.position.set(A,q,J),r.key.updateMatrix(),r.pl.position.set(A,q,J),r.pl.updateMatrix())}for(const n of ce){const r=W.sculpted[n.archIdx],M=t===4?r.g4x:t===2?r.g2x:r.g1x;n.main.geometry=M,n.main.material=p,n.key.geometry=M,n.key.material=w,n.pl.visible&&(n.pl.geometry=M);const T=n.hover?Math.round(Math.sin(i*2.2)*2)*t:0,S=t>1?Math.round(n.spot[0]/t)*t:n.spot[0],A=(t>1?Math.round(n.spot[1]/t)*t:n.spot[1])+T,q=t>1?Math.round(n.spot[2]/t)*t:n.spot[2];(n.main.position.x!==S||n.main.position.y!==A||n.main.position.z!==q)&&(n.main.position.set(S,A,q),n.main.updateMatrix(),n.key.position.set(S,A,q),n.key.updateMatrix(),n.pl.position.set(S,A,q),n.pl.updateMatrix())}ue.update(i,0,t),Ti(t)}function Ti(t){const i=Math.max(1,et/160),p=Math.max(.09,Math.min(1,Math.pow(i,-1.18))),w=Math.max(.12,Math.min(1,Math.pow(i,-1.05))),m=Math.max(.25,Math.min(1,Math.pow(i,-.55))),n=t>=4?1:Rt.baseSize.y;Pt.mat.uniforms.uVoxSize.value.set(Pt.baseSize.x*t,Pt.baseSize.y*t,Pt.baseSize.z*t),Rt.mat.uniforms.uVoxSize.value.set(Rt.baseSize.x*t,n*t,Rt.baseSize.z*t),At.mat.uniforms.uVoxSize.value.set(At.baseSize.x*t,At.baseSize.y*t,At.baseSize.z*t),Pt.mat.uniforms.uAlphaScale.value=w,Rt.mat.uniforms.uAlphaScale.value=p,At.mat.uniforms.uAlphaScale.value=m;const r=(y?.35:1)*(t>=4?.55:t>=2?.78:1);Pt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*r),Rt.geo.instanceCount=Math.round((ft===3?16e3:1e4)*r),At.geo.instanceCount=Math.round((ft===3?8e3:3500)*r)}function pt(){const t=X==="gpu"&&o!==null;R.style.display=t?"block":"none",V.domElement.style.display=t?"none":"block";const i=xe();We.visible=i===1,Me.visible=i===2,ze.visible=i===4;for(const m of mi){const n=m.gx<Y&&m.gz<Y;m.q1.visible=n,m.q2.visible=n,m.q4.visible=n}Ve.uLightCount.value=Xt,ue.setVisible(Nt),Bt.quadMat.uniforms.uGridLine.value=ke?.55:0;const p=Y>1?ot:Math.min(ot,Math.min(100,Tt.length));for(let m=0;m<Tt.length;m++){const n=m<p,r=Tt[m];r.main.visible=n,r.key.visible=n,r.pl.visible=n&&r.nearFire;const M=i>1?Math.round(r.spot[0]/i)*i:r.spot[0],T=i>1?Math.round(r.spot[1]/i)*i:r.spot[1],S=i>1?Math.round(r.spot[2]/i)*i:r.spot[2];(r.main.position.x!==M||r.main.position.y!==T||r.main.position.z!==S)&&(r.main.position.set(M,T,S),r.main.updateMatrix(),r.key.position.set(M,T,S),r.key.updateMatrix(),r.pl.position.set(M,T,S),r.pl.updateMatrix()),m<Be.length&&(Be[m].mesh.visible=m<Math.min(ot,100))}for(const m of ce){const n=i>1?Math.round(m.spot[0]/i)*i:m.spot[0],r=i>1?Math.round(m.spot[1]/i)*i:m.spot[1],M=i>1?Math.round(m.spot[2]/i)*i:m.spot[2];!m.hover&&(m.main.position.x!==n||m.main.position.y!==r||m.main.position.z!==M)&&(m.main.position.set(n,r,M),m.main.updateMatrix(),m.key.position.set(n,r,M),m.key.updateMatrix(),m.pl.position.set(n,r,M),m.pl.updateMatrix())}Pt.mesh.visible=ft===1||ft===3,Rt.mesh.visible=ft===2||ft===3,At.mesh.visible=ft>0;const w=y?.35:1;if(Pt.geo.instanceCount=Math.round((ft===3?16e3:8e3)*w),Rt.geo.instanceCount=Math.round((ft===3?16e3:1e4)*w),At.geo.instanceCount=Math.round((ft===3?8e3:3500)*w),de&&Gt){const m=et>230||xt!=="hero";de.visible=!m,Gt.visible=m}}function ln(){const t=window.innerWidth,i=window.innerHeight,p=t/Math.max(1,i),w=et*.5,m=w*p;ht.left=-m,ht.right=m,ht.top=w,ht.bottom=-w,ht.updateProjectionMatrix();const n=Math.cos(vt),r=Math.sin(vt),M=Math.PI*.25-gt,T=new B(Math.cos(M)*n,r,Math.sin(M)*n);ht.position.copy(dt).addScaledVector(T,nn),ht.up.set(0,1,0),ht.lookAt(dt),ht.updateMatrixWorld(!0),_i.value.set(t,i);const S=dt.x-dt.z,A=-dt.x+2*dt.y-dt.z;gi.value.set(-S*17.320508,-A*10);const q=i*Math.sqrt(2/3)/(et*20);wi.value=q}function cn(t){const i=X==="2d"?1:xe(),p=i===4?ys:i===2?_s:be,w=i===4?ct.orthoMat4x:i===2?ct.orthoMat2x:ct.orthoMat1x,m=Y>1?ot:Math.min(ot,Tt.length);for(let n=0;n<m;n++){const r=Tt[n],M=i===4?W.knights4x[r.arch]:i===2?W.knights2x[r.arch]:W.knights1x[r.arch],T=Math.floor(((t/1.6+r.phase)%1+1)%1*M.length)%M.length,S=M[T];if(r.main.geometry=S,r.main.material=p,r.key.geometry=S,r.key.material=w,r.nearFire&&(r.pl.geometry=S),L&&n<Be.length){const A=Be[n];A.mesh.geometry=L.knights[A.arch][T]}}for(const n of ce){const r=W.sculpted[n.archIdx],M=i===4?r.g4x:i===2?r.g2x:r.g1x;if(n.main.geometry=M,n.main.material=p,n.key.geometry=M,n.key.material=w,n.pl.visible&&(n.pl.geometry=M),n.hover){const T=Math.round(Math.sin(t*2.2)*2)*i,S=i>1?Math.round(n.spot[0]/i)*i:n.spot[0],A=(i>1?Math.round(n.spot[1]/i)*i:n.spot[1])+T,q=i>1?Math.round(n.spot[2]/i)*i:n.spot[2];n.main.position.y!==A&&(n.main.position.set(S,A,q),n.main.updateMatrix(),n.key.position.set(S,A,q),n.key.updateMatrix(),n.pl.position.set(S,A,q),n.pl.updateMatrix())}}}function Fs(t,i,p,w=!0){const m=X==="2d"?1:xe();p||(cn(t),pi(t),ue.update(t,i,m),Pt.mat.uniforms.uTime.value=t,Rt.mat.uniforms.uTime.value=t,At.mat.uniforms.uTime.value=t),Ti(m),ln(),p||ct.updateDynamic(V,$e,gs,fi()[0],m);const n=window.innerWidth,r=window.innerHeight,M=n/Math.max(1,r);if(X==="tri2d"&&!p){const T=Mt==="auto"&&st>.005&&st<.995,S=Mt==="auto"&&st>1.005&&st<1.995;if(T||S){const A=T?1:2,q=T?2:4,J=T?st:st-1;me=Bt.renderBlended(V,ht,dt,et,M,at,re,Et,je,A,q,J,K=>Si(K,t),n,r),Si(m,t)}else{const A=Bt.configureForCamera(ht,dt,et,M,at,m)+`|L${Xt}|D${qe}|W${Y}`;me=Bt.render(V,it,re,Et,je,A,Dt&&w,n,r)}}else X==="2d"&&!p?(V.setRenderTarget(null),V.setScissorTest(!1),V.setViewport(0,0,n,r),V.setClearColor(je,1),V.clear(!0,!0,!1),V.render(Oe,tn)):(V.setRenderTarget(null),V.setScissorTest(!1),V.setViewport(0,0,n,r),V.setClearColor(je,1),V.clear(!0,!0,!1),V.render(re,ht),V.render(Et,ht))}let Pe=!1;async function Us(){if(Pe)return;if(Pe=!0,X==="gpu"&&o){d.textContent="Running WebGPU Compute Ceiling Bench across all tiers…";try{Zt=await o.runCeilingBench(n=>{Zt=n,d.textContent=`Running WebGPU Compute Ceiling Bench…
${n}`})}finally{Pe=!1}return}const t={renderMode:X,useTriCache:Dt,showProps:Nt,nKnights:ot,nLights:Xt,lodMode:Mt,worldGrid:Y,weatherIdx:ft,viewPreset:xt,camSize:et,yaw:gt,pitch:vt,angleIdx:at,lodPos:st,tgt:dt.clone()},i=y?[{name:"TRI-2D Arena 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"3D     Arena 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"wide",lod:"1x",weather:0},{name:"TRI-2D CloseUp 1x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"3D     CloseUp 1x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"hero",lod:"1x",weather:0},{name:"TRI-2D Overvw 2x",mode:"tri2d",cache:!0,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0},{name:"3D     Overvw 2x",mode:"3d",cache:!1,grid:1,knights:3,lights:8,view:"mega",lod:"2x",weather:0}]:[{name:"TRI-2D 2x2 100k",mode:"tri2d",cache:!0,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"3D     2x2 100k",mode:"3d",cache:!1,grid:2,knights:100,lights:8,view:"hero",lod:"1x",weather:2},{name:"TRI-2D 2x2 200k",mode:"tri2d",cache:!0,grid:2,knights:200,lights:8,view:"mega",lod:"4x",weather:2},{name:"TRI-2D 4x4 43M/500",mode:"tri2d",cache:!0,grid:4,knights:500,lights:8,view:"mega",lod:"4x",weather:2},{name:"3D     4x4 43M/1000",mode:"3d",cache:!1,grid:4,knights:1e3,lights:8,view:"mega",lod:"4x",weather:2}],w=[y?"--- Courtyard 12-Character Bench (readPixels GPU+CPU synced ms) ---":"--- 43.2M-Voxel WebGL2 Ceiling Bench (readPixels GPU+CPU synced ms) ---"],m=new Uint8Array(4);for(const n of i){X=n.mode,Dt=n.cache,Y=n.grid,Nt=!y,ot=n.knights,Xt=n.lights,Mt=n.lod,st=n.lod==="4x"?2:n.lod==="2x"?1:0,ft=n.weather,xt=n.view,at=0,gt=0,vt=ne,et=n.view==="mega"?bi():n.view==="wide"?ks:Cs,dt.copy(n.view==="mega"?Y>1?ms(Y):Te:n.view==="wide"?y?Te:N:Ot),Bt.invalidateCache(),pt();for(let A=0;A<10;A++)Fs(fe+A*.016,.016,!1),it.readPixels(0,0,1,1,it.RGBA,it.UNSIGNED_BYTE,m),await new Promise(q=>requestAnimationFrame(q));const r=[];for(let A=0;A<30;A++){const q=performance.now();Fs(fe+A*.016,.016,!1),it.readPixels(0,0,1,1,it.RGBA,it.UNSIGNED_BYTE,m),r.push(performance.now()-q),await new Promise(J=>requestAnimationFrame(J))}r.sort((A,q)=>A-q);const M=r[Math.floor(r.length/2)],T=r[Math.floor(r.length*.95)],S=`${n.name.padEnd(20)} med=${M.toFixed(2)} ms  p95=${T.toFixed(2)} ms  (${(1e3/Math.max(.01,M)).toFixed(0)} fps)`;w.push(S),console.log("[web-bench]",S),Zt=w.join(`
`),d.textContent=`Running benchmark (${w.length-1}/${i.length})...
${Zt}`}X=t.renderMode,Dt=t.useTriCache,Y=t.worldGrid,Nt=t.showProps,ot=t.nKnights,Xt=t.nLights,Mt=t.lodMode,st=t.lodPos,ft=t.weatherIdx,xt=t.viewPreset,et=t.camSize,kt=t.camSize,at=t.angleIdx,gt=t.yaw,vt=t.pitch,dt.copy(t.tgt),St.copy(t.tgt),Bt.invalidateCache(),pt(),j(),Pe=!1}const Qe=document.getElementById("btn-mode"),Is=document.getElementById("btn-gpu-tier-top"),Es=document.getElementById("btn-gpu-fx-top"),Pi=document.getElementById("btn-gpu-bench-top"),Gs=document.getElementById("btn-gpu-tier"),Ds=document.getElementById("btn-gpu-fx"),Je=document.getElementById("btn-world"),Ls=document.getElementById("btn-turn"),Re=document.getElementById("btn-cache"),Ae=document.getElementById("btn-grid"),Fe=document.getElementById("btn-props"),Vs=document.getElementById("btn-crater-quick"),$s=document.getElementById("btn-view-quick"),ts=document.getElementById("btn-drawer"),Ws=document.getElementById("btn-knights"),es=document.getElementById("btn-lights"),ss=document.getElementById("btn-weather"),Hs=document.getElementById("btn-bench"),un=document.getElementById("btn-rot-l"),dn=document.getElementById("btn-rot-r"),hn=document.getElementById("btn-zoom-in"),fn=document.getElementById("btn-zoom-out");function Os(t){s.classList.toggle("collapsed",!t),ts.textContent=t?"Controls ▴":"Controls ▾",ts.classList.toggle("active",t)}function ge(t,i){c.classList.toggle("visible",t),x.classList.toggle("visible",t),v.classList.toggle("visible",t),i&&(x.textContent=i)}function qs(){const t=X==="gpu"?E.yaw-Math.PI*.25:gt,i=X==="gpu"?E.pitch:vt,p=t*180/Math.PI;u.style.transform=`rotate(${-p.toFixed(1)}deg)`;const w=(Math.round(t/(Math.PI*.5))%4+4)%4;for(let n=0;n<4;n++)b[n].classList.toggle("nearest",n===w);const m=Math.round(i*180/Math.PI);v.textContent=`${m}°`}function j(){const t=X==="gpu"&&o!==null;a.textContent=y?"Scene: Courtyard":"Scene: Mega-Map";const i=t?"⚡ GPU-COMPUTE":X==="tri2d"?"TRI-2D":X==="3d"?"3D":"2D-INST";if(f.textContent=i,f.classList.toggle("gpu-accent",t),Qe.textContent=`Mode: ${i}`,Qe.classList.toggle("active",X==="tri2d"||t),Qe.classList.toggle("gpu-accent",t),Is.style.display=t?"inline-block":"none",Es.style.display=t?"inline-block":"none",Pi.style.display=t?"inline-block":"none",Gs.style.display=t?"inline-block":"none",Ds.style.display=t?"inline-block":"none",t&&o){const n=o.tier,r=o.lastStats.solidVoxels>0?`${(o.lastStats.solidVoxels/1e6).toFixed(1)}M`:`${Math.round(n.wx*n.wy*n.wz*.403/1e6)}M`;Is.textContent=`${n.wx}×${n.wy}×${n.wz} (${r} Vox)`,Gs.textContent=`Volume: ${n.label}`,Es.textContent=`FX: ${o.fxPreset.label.split(" ")[0]}`,Ds.textContent=`FX: ${o.fxPreset.label}`,Vs.textContent="Shockwave!",Hs.textContent="Run GPU Ceiling Bench"}else Vs.textContent="Crater!",Hs.textContent="Run A/B Bench";const p=(2.704*Y*Y).toFixed(1);Je.style.display=y||t?"none":"inline-block",Je.textContent=`World: ${Y}x${Y} (${p}M)`,Je.classList.toggle("active",Y>1),Ls.style.display=t?"none":"inline-block",Ls.textContent=`Turn 90° (${z[at]} ${at*90}°)`,Re.style.display=t?"none":"inline-block",Re.textContent=`Cache: ${Dt?"ON":"OFF"}`,Re.classList.toggle("active",Dt),Ae.style.display=t?"none":"inline-block",Ae.textContent=`Grid: ${ke?"ON":"OFF"}`,Ae.classList.toggle("active",ke),Fe.style.display=t?"none":"inline-block",Fe.textContent=`Props: ${Nt?"ON":"OFF"}`,Fe.classList.toggle("active",Nt);const w=y?Tt.length+ce.length:Y>1?ot:Math.min(ot,100);Ws.textContent=y?`Chars: ${w}`:`Knights: ${w}`,Ws.style.display=y||t?"none":"inline-block",es.style.display=t?"none":"inline-block",es.textContent=`Lights: ${Xt}`,ss.style.display=t?"none":"inline-block",ss.textContent=`Weather: ${["OFF","Snow","Rain","Storm"][ft]}`;const m=t?xt==="mega"?"Full Vista":xt==="wide"?"Citadel":"Close-Up":y?xt==="mega"?"Overview":xt==="wide"?"Arena":"Close-Up":xt==="mega"?"Mega":xt==="wide"?"Wide":"Hero";$s.textContent=`View: ${m}`,$s.classList.toggle("active",xt!==(y?"wide":"hero"))}function is(t,i=.46){if(xt=t,X==="gpu"&&o){const p=o.tier;E.camX=p.wx*.5,E.camZ=p.wz*.5,ie=t==="hero"?p.wx*.24:t==="wide"?p.wx*.48:p.wx*.92,j();return}As=et,Ke=t==="mega"?bi():t==="wide"?ks:Cs,kt=Ke,ki.copy(dt),Ze.copy(t==="mega"?Y>1?ms(Y):Te:t==="wide"?y?Te:N:Ot),St.copy(Ze),Vt=0,Ci=i,Kt=!0,j()}function Ri(){const t=["hero","wide","mega"],i=t[(t.indexOf(xt)+1)%t.length];is(i,.48)}function jt(t,i=.36){at=(t%4+4)%4,Ne=at*(Math.PI*.5),zi=gt,Ps=Nn(Ne,gt),Rs=vt,Math.abs(Ps)<.002&&Math.abs(vt-ne)<.002?(gt=Ne,vt=ne,Yt=!1,Lt=!1,he=1,ge(!1),Bt.invalidateCache()):(Yt=!0,Lt=!0,he=0,Bi=i,ge(!0,`Aligning to ${z[at]} (${at*90}°) isometric…`)),j()}function Ns(){const t=[];if(o&&t.push("gpu"),t.push("tri2d","3d"),L&&t.push("2d"),X=t[(t.indexOf(X)+1)%t.length],X==="tri2d"){const i=(Math.round(gt/(Math.PI*.5))%4+4)%4;jt(i,.34)}else Yt=!1,Lt=!1,ge(!1);pt(),j()}function we(t){if(X==="gpu"&&o){const i=o.tier.wx*1.15;ie=Math.max(48,Math.min(i,ie*t)),xt=ie>o.tier.wx*.68?"mega":ie>o.tier.wx*.34?"wide":"hero",j();return}Kt=!1,kt=Math.max(60,Math.min(sn(),kt*t)),xt=y?kt>340?"mega":kt>180?"wide":"hero":kt>740?"mega":kt>320?"wide":"hero",j()}function Ai(t){const i=Y>1?ps(Y):O;t.x=Math.max(I.x-60,Math.min(i.x+60,t.x)),t.z=Math.max(I.z-60,Math.min(i.z+60,t.z))}function Xs(){o&&(o.cycleTier(),Mi(),j())}function Ys(){o&&(o.cycleFxPreset(),qt=0,j())}function Ks(){if(X==="gpu"&&o){Ss=E.camX,Ts=E.camZ,qt=0,o.fxPreset.id==="static"&&o.setFxPreset("shockwave"),j();return}en()}a.onclick=()=>{const t=y?"mega":"courtyard";window.location.search=`?scene=${t}`},f.onclick=Ns,Qe.onclick=Ns,Is.onclick=Xs,Gs.onclick=Xs,Es.onclick=Ys,Ds.onclick=Ys,Pi.onclick=()=>{Os(!0),Us()},Je.onclick=()=>{Y=Y%De+1,Bt.invalidateCache(),pt(),j()},ts.onclick=()=>Os(s.classList.contains("collapsed")),Ls.onclick=()=>jt(at+1,.36),un.onclick=()=>{X==="gpu"?E.yaw-=Math.PI*.25:jt(at-1,.36)},dn.onclick=()=>{X==="gpu"?E.yaw+=Math.PI*.25:jt(at+1,.36)},g.onclick=()=>{X==="gpu"?E.yaw+=Math.PI*.25:jt(at+1,.36)},hn.onclick=()=>we(.76),fn.onclick=()=>we(1.3),Re.onclick=()=>{Dt=!Dt,Bt.invalidateCache(),j()},Ae.onclick=()=>{ke=!ke,pt(),j()},Fe.onclick=()=>{Nt=!Nt,pt(),j()},Vs.onclick=Ks,$s.onclick=Ri,Ws.onclick=()=>{const t=[3,100,200,500,1e3];ot=t[(t.indexOf(ot)+1)%t.length],ot>200&&Y<3&&(Y=4),pt(),j()},es.onclick=()=>{const t=[1,4,8];Xt=t[(t.indexOf(Xt)+1)%t.length],pt(),j()},ss.onclick=()=>{ft=(ft+1)%4,pt(),j()},Hs.onclick=()=>{Os(!0),Us()};const ut=new Set;window.addEventListener("blur",()=>ut.clear()),window.addEventListener("keyup",t=>ut.delete(t.key.toLowerCase())),window.addEventListener("keydown",t=>{const i=t.key.toLowerCase();ut.add(i),!t.repeat&&(i==="m"?Ns():i==="h"?ts.click():i==="t"&&X==="gpu"?Xs():i==="q"?X==="gpu"?E.yaw-=Math.PI*.25:jt(at-1,.36):i==="e"?X==="gpu"?E.yaw+=Math.PI*.25:jt(at+1,.36):i==="c"?Re.click():i==="b"?Ae.click():i==="p"?Fe.click():i==="x"?Ks():i==="1"?(ot=3,pt(),j()):i==="2"?(ot=100,pt(),j()):i==="3"?(ot=500,pt(),j()):i==="4"?(ot=1e3,Y<3&&(Y=4),pt(),j()):i==="l"?es.click():i==="v"?ss.click():i===" "?(t.preventDefault(),Se=!Se):i==="r"?is("hero",.44):i==="f"?X==="gpu"?Ys():is("wide",.44):i==="g"?is("mega",.48):i==="+"||i==="="?we(.8):(i==="-"||i==="_")&&we(1.25))});const $t=new Map;let ns=0,Zs=!1;const Fi=t=>{t.addEventListener("contextmenu",p=>p.preventDefault()),t.addEventListener("dblclick",()=>{X==="gpu"?Ks():Ri()}),t.addEventListener("pointerdown",p=>{$t.set(p.pointerId,{x:p.clientX,y:p.clientY,startX:p.clientX,startY:p.clientY,btn:p.button}),t.setPointerCapture(p.pointerId),t.classList.add("dragging"),$t.size>=2&&(Zs=!0),Lt&&(Lt=!1,ge(!0,"3D Inspect (Frozen) — Drag to orbit, release to return"))}),t.addEventListener("pointermove",p=>{const w=$t.get(p.pointerId);if(!w)return;const m=p.clientX-w.x,n=p.clientY-w.y;if(w.x=p.clientX,w.y=p.clientY,$t.size===1&&!Zs){const r=Math.hypot(p.clientX-w.startX,p.clientY-w.startY),M=w.btn===2||p.shiftKey||X==="2d";if(X==="gpu"&&o){if(M){const T=-Math.sin(E.yaw),S=Math.cos(E.yaw),A=Math.cos(E.yaw),q=Math.sin(E.yaw),J=E.orthoH*.0014;E.camX=Math.max(0,Math.min(o.tier.wx,E.camX-m*T*J+n*A*J)),E.camZ=Math.max(0,Math.min(o.tier.wz,E.camZ-m*S*J+n*q*J))}else E.yaw=(E.yaw+m*.0065+Math.PI*2)%(Math.PI*2),E.pitch=Math.max(.18,Math.min(1.42,E.pitch+n*.0055));return}if(M){Kt=!1;const T=new B(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),S=new B(-T.z,0,T.x),A=et*.0014;St.addScaledVector(T,-m*A),St.addScaledVector(S,n*A),Ai(St)}else X==="tri2d"&&r>4&&!Yt&&(Yt=!0,ge(!0,"3D Inspect (Frozen) — Drag to orbit, release to return")),gt=(gt-m*.0065+Math.PI*2)%(Math.PI*2),vt=Math.max(on,Math.min(an,vt+n*.0055))}else if($t.size===2){Kt=!1;const r=Array.from($t.values()),M=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y);ns>0&&we(ns/Math.max(10,M)),ns=M}});const i=p=>{if($t.delete(p.pointerId),$t.size<2&&(ns=0),$t.size===0&&(t.classList.remove("dragging"),Zs=!1,Yt&&X==="tri2d")){const w=(Math.round(gt/(Math.PI*.5))%4+4)%4;jt(w,.36)}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",p=>{p.preventDefault();const w=Math.exp(Math.max(-120,Math.min(120,p.deltaY))*.0012);we(w)},{passive:!1})};Fi(V.domElement),Fi(R),window.addEventListener("resize",()=>{V.setSize(window.innerWidth,window.innerHeight),Bt.invalidateCache(),o&&o.resize(window.innerWidth,window.innerHeight)}),window.__srpg={getMode:()=>X,hasWebGpu:()=>o!==null,getGpuStats:()=>(o==null?void 0:o.lastStats)??null,getGpuTiers:()=>(o==null?void 0:o.availableTiers)??[],setMode:t=>t==="gpu"&&!o?!1:(X=t,pt(),j(),!0),setTier:t=>{if(!o)return!1;const i=o.setTierById(t);return i&&(Mi(),j()),i},setFx:t=>{o&&(o.setFxPreset(t),qt=1.2,j())},setWorldGrid:t=>{Y=Math.max(1,Math.min(De,t)),pt(),j()},runBench:()=>Us()},pt(),j(),qs(),P.style.display="none",e.style.display="flex",l.style.display="flex";let Ui=performance.now();function Ii(t){if(requestAnimationFrame(Ii),Pe)return;const i=Math.min(.1,(t-Ui)/1e3);if(Ui=t,pe=pe*.9+i*1e3*.1,X==="gpu"&&o){const K=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),nt=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0),Q=o.tier;if(K!==0||nt!==0){const Ue=-Math.sin(E.yaw),Ie=Math.cos(E.yaw),ti=Math.cos(E.yaw),os=Math.sin(E.yaw),Ei=E.orthoH*.85*i;E.camX=Math.max(0,Math.min(Q.wx,E.camX+(K*Ue-nt*ti)*Ei)),E.camZ=Math.max(0,Math.min(Q.wz,E.camZ+(K*Ie-nt*os)*Ei))}if(E.orthoH+=(ie-E.orthoH)*(1-Math.exp(-14*i)),Se){fe+=i,qt+=i;const Ue=4.2*(Q.wx/512);qt>Ue&&(qt=0)}const zt=15+qt*78,lt=Ce===0||Se&&o.fxPreset.mode>0,Wt=Ce===0||Ce%30===0;o.renderFrame(E,fe,Ss,Ts,zt,1,lt,Wt),Ce++,qs();const Z=Math.round(1e3/Math.max(.1,pe));h.textContent=`${Z} FPS`;const wt=o.lastStats,Ct=o.getResolution(),js=wt.solidVoxels>0?`${(wt.solidVoxels/1e6).toFixed(2)}M`:`${(wt.totalCells*.2/1e6).toFixed(1)}M`,Qs=wt.stampedVoxels>0?`${(wt.stampedVoxels/1e6).toFixed(2)}M`:"—",Js=wt.fxVoxels>0?`${(wt.fxVoxels/1e3).toFixed(0)}k`:"—";Ce%30===1&&j(),d.textContent=`⚡ WEBGPU 3-PASS BRICK-DDA + REAL ASSETS  |  ${Z} FPS (${pe.toFixed(1)} ms)  |  ${Ct.w}×${Ct.h}
Volume: ${Q.wx}×${Q.wy}×${Q.wz} (${(wt.totalCells/1e6).toFixed(1)}M cells)  |  World: ${js} vox  |  Boss+Rigs: ${Qs} vox  |  FX: ${Js}
VRAM: ${wt.vramMiB} MiB (${wt.activeBricks.toLocaleString()}/${wt.totalBricks.toLocaleString()} bricks)  |  16 Dynamic Lights  |  0 MB DRAM copy
FX: ${o.fxPreset.label}  |  GPU: ${o.adapterName} (max ${o.maxStorageMiB} MiB)
Drag: Free 360° Orbit  |  WASD/Right-drag: Pan  |  [T] Tier (67M→268M)  |  [F] FX  |  [X] Shockwave`+(Zt?`
${Zt}`:"");return}const p=(ut.has("d")||ut.has("arrowright")?1:0)-(ut.has("a")||ut.has("arrowleft")?1:0),w=(ut.has("s")||ut.has("arrowdown")?1:0)-(ut.has("w")||ut.has("arrowup")?1:0);if(p!==0||w!==0){Kt=!1;const K=new B(ht.matrixWorld.elements[0],0,ht.matrixWorld.elements[2]).normalize(),nt=new B(-K.z,0,K.x),Q=et*.85*i;St.addScaledVector(K,p*Q),St.addScaledVector(nt,w*Q),Ai(St)}const m=xe();if(Kt){Vt=Math.min(1,Vt+i/Math.max(.05,Ci));const K=Vt<.5?4*Vt*Vt*Vt:1-Math.pow(-2*Vt+2,3)/2;et=As+(Ke-As)*K,dt.lerpVectors(ki,Ze,K),Vt>=1&&(et=Ke,dt.copy(Ze),Kt=!1),oe=Kt}else{const K=1-Math.exp(-15*i),nt=Math.abs(kt-et),Q=dt.distanceTo(St);nt>.12||Q>.06?(et+=(kt-et)*K,dt.lerp(St,K),oe=!0):(et=kt,dt.copy(St),oe=!1)}if(Mt==="1x")st=0;else if(Mt==="2x")st=1;else if(Mt==="4x")st=2;else{const{b1Lo:K,b1Hi:nt,b2Lo:Q,b2Hi:zt}=rn();let lt=0;if(et<=K)lt=0;else if(et<nt){const Ct=(et-K)/Math.max(1,nt-K);lt=Ct*Ct*(3-2*Ct)}else if(et<=Q)lt=1;else if(et<zt){const Ct=(et-Q)/Math.max(1,zt-Q);lt=1+Ct*Ct*(3-2*Ct)}else lt=2;const Wt=lt<.5?0:lt<1.5?1:2,Z=oe?lt:Wt,wt=oe?18:10;st+=(Z-st)*(1-Math.exp(-wt*i)),Math.abs(st-Z)<.008&&(st=Z)}if(xe()!==m&&pt(),Lt){he=Math.min(1,he+i/Math.max(.05,Bi));const K=1-Math.pow(1-he,3);gt=(zi+Ps*K+Math.PI*2)%(Math.PI*2),vt=Rs+(ne-Rs)*K,he>=1&&(gt=Ne,vt=ne,Lt=!1,Yt=!1,ge(!1),Bt.invalidateCache())}const n=X==="tri2d"&&(Yt||Lt);Se&&!n&&(fe+=i),Fs(fe,n?0:i,n,!oe),qs();const r=V.info.render,M=Math.round(1e3/Math.max(.1,pe));h.textContent=`${M} FPS`;const T=xe();let S="";if(X==="tri2d")if(n){const K=Math.round(vt*180/Math.PI),nt=(Math.round(gt/(Math.PI*.5))%4+4)%4;S=Lt?`3D SNAP-BACK -> ${z[at]} (${at*90}°, pitch ${K}°)`:`3D INSPECT (FROZEN) — nearest ${z[nt]}, pitch ${K}°, ${T}x`}else{const K=Mt==="auto"&&st>.005&&st<.995,nt=Mt==="auto"&&st>1.005&&st<1.995,Q=K?`1x->2x BLEND ${Math.round(st*100)}%`:nt?`2x->4x BLEND ${Math.round((st-1)*100)}%`:Dt?oe?"GLIDING (LIVE)":me.cacheHit?"STATIC CACHE HIT":`STATIC BAKE ${me.staticBakeMs.toFixed(1)} ms`:"LIVE";S=`TRI-2D (${z[at]} ${at*90}°, ${T}x, TriBuf ${me.texW}x${me.texH}, ${Q})`}else X==="3d"?S=`3D Greedy (${T}x)`:L&&Gt&&(S=`2D Hex Instanced (${Gt.visible?L.fullCount.toLocaleString():L.heroCount.toLocaleString()} static inst)`);const A=y?`${(k.static_voxels/1e3).toFixed(0)}k arena vox (320×320)`:`${(2.704*Y*Y).toFixed(1)}M vox (${Y}x${Y})`,q=y?`${Tt.length} anim + ${ce.length} sculpted`:`${Y>1?ot:Math.min(ot,100)}`,J=qe>0?`  |  Crater: ${Bs.toFixed(1)} ms`:"";d.textContent=`THREE.JS WEBGL2  |  ${M} FPS (${pe.toFixed(1)} ms)  |  ${S}
World: ${A}  |  Chars: ${q}  |  GPU: ${H}
Draw calls: ${r.calls}  |  Tris: ${(r.triangles/1e6).toFixed(2)}M  |  Load: ${tt.toFixed(0)} ms${J}
Drag: 3D Inspect  |  WASD/Right-drag: Pan  |  [R/F/G] Views  |  [Q/E] Turn 90°  [H] Drawer`+(Zt?`
${Zt}`:"")}requestAnimationFrame(Ii)}Xn().catch(P=>{const e=document.getElementById("loading");e&&(e.textContent=`Error: ${P}`),console.error(P)});
