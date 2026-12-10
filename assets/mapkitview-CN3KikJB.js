import{n as fe,m as tt,b as Ue,S as ut,o as Ge,bS as vt,p as pt,T as rt,z as qe,bH as Ve,W as nt,e as ot,O as at,t as _e,v as U,aw as je,c as xe,bT as dt,E as Oe,bU as xt,d as ht,I as Ye,aq as Qe,V as yt,l as wt,L as gt,y as it,R as Xe,J as lt,G as Ie,a4 as bt,a as kt}from"./GLTFLoader-CK5AZ82b.js";import{mkSetRaster as zt,mkGroundY as St}from"./mapkitdata-QpvPoTJs.js";const Mt=typeof location<"u"&&/[?&]city=new\b/.test(location.search)&&!/[?&]cityold=1\b/.test(location.search),Le=-1e9,R=.5;let mt=null;const Ft=p=>{mt=p};function Jt(p,b){const x=mt;if(!x)return Le;const k=Math.floor((p-x.x0)/x.cell),r=Math.floor((b-x.z0)/x.cell);return k<0||r<0||k>=x.w||r>=x.h?Le:x.y[r*x.w+k]}const Tt=(p,b,x,k,r=1)=>{const z=Math.ceil((x-p)/r),w=Math.ceil((k-b)/r),D=new Float32Array(z*w);return D.fill(Le),{x0:p,z0:b,cell:r,w:z,h:w,y:D}};function Wt(p){let b=1e9,x=1e9,k=-1e9,r=-1e9;for(const{P:y}of p)for(let W=0;W<y.length;W+=3)b=Math.min(b,y[W]),k=Math.max(k,y[W]),x=Math.min(x,y[W+2]),r=Math.max(r,y[W+2]);const z=Math.floor(b/R)*R-R,w=Math.floor(x/R)*R-R,D=Math.max(1,Math.ceil((k-z)/R)+2),l=Math.max(1,Math.ceil((r-w)/R)+2),d={x0:z,z0:w,w:D,h:l,y:new Float32Array(D*l).fill(Le)};for(const y of p)Dt(d,y.P,y.I,y.nTri);return d}function Dt(p,b,x,k){const r=R*.5;for(let z=0;z<k;z++){const w=x?x[z*3]:z*3,D=x?x[z*3+1]:z*3+1,l=x?x[z*3+2]:z*3+2,d=b[w*3],y=b[w*3+1],W=b[w*3+2],G=b[D*3],ee=b[D*3+1],j=b[D*3+2],q=b[l*3],te=b[l*3+1],K=b[l*3+2],ue=(G-d)*(K-W)-(q-d)*(j-W),X=(ee-y)*(K-W)-(j-W)*(te-y),Y=(G-d)*(te-y)-(ee-y)*(q-d),ce=ue,B=Math.hypot(X,ce,Y)||1;if(Math.abs(ce)/B<.2)continue;const I=Math.max(0,Math.floor((Math.min(d,G,q)-r-p.x0)/R)),O=Math.min(p.w-1,Math.floor((Math.max(d,G,q)+r-p.x0)/R)),Q=Math.max(0,Math.floor((Math.min(W,j,K)-r-p.z0)/R)),N=Math.min(p.h-1,Math.floor((Math.max(W,j,K)+r-p.z0)/R)),C=ue>0?1:-1,ne=Math.hypot(G-d,j-W)||1,he=Math.hypot(q-G,K-j)||1,ke=Math.hypot(d-q,W-K)||1,$=Math.min(y,ee,te),H=Math.max(y,ee,te);for(let oe=Q;oe<=N;oe++)for(let ae=I;ae<=O;ae++){const ye=p.x0+(ae+.5)*R,re=p.z0+(oe+.5)*R,De=C*((G-d)*(re-W)-(ye-d)*(j-W))/ne,ve=C*((q-G)*(re-j)-(ye-G)*(K-j))/he,pe=C*((d-q)*(re-K)-(ye-q)*(W-K))/ke;if(De<-r||ve<-r||pe<-r)continue;const de=y-(X*(ye-d)+Y*(re-W))/ce,Me=de<$?$:de>H?H:de;Me>p.y[oe*p.w+ae]&&(p.y[oe*p.w+ae]=Me)}}}function Nt(p,b,x,k){const r=x[k],z=x[k+2],w=x[k+5],D=x[k+8],l=x[k+10],d=x[k+12],y=x[k+13],W=x[k+14],G=r*l-D*z;if(Math.abs(G)<1e-9)return;let ee=1e9,j=-1e9,q=1e9,te=-1e9;for(const[B,I]of[[b.x0,b.z0],[b.x0+b.w*R,b.z0],[b.x0,b.z0+b.h*R],[b.x0+b.w*R,b.z0+b.h*R]]){const O=r*B+D*I+d,Q=z*B+l*I+W;ee=Math.min(ee,O),j=Math.max(j,O),q=Math.min(q,Q),te=Math.max(te,Q)}const K=Math.max(0,Math.floor((ee-p.x0)/p.cell)),ue=Math.min(p.w-1,Math.floor((j-p.x0)/p.cell)),X=Math.max(0,Math.floor((q-p.z0)/p.cell)),Y=Math.min(p.h-1,Math.floor((te-p.z0)/p.cell)),ce=[.25,.75];for(let B=X;B<=Y;B++)for(let I=K;I<=ue;I++){let O=Le;for(const Q of ce)for(const N of ce){const C=p.x0+(I+Q)*p.cell-d,ne=p.z0+(B+N)*p.cell-W,he=(l*C-D*ne)/G,ke=(-z*C+r*ne)/G,$=Math.floor((he-b.x0)/R),H=Math.floor((ke-b.z0)/R);if($<0||H<0||$>=b.w||H>=b.h)continue;const oe=b.y[H*b.w+$];if(oe<=Le/2)continue;const ae=y+w*oe;ae>O&&(O=ae)}O>p.y[B*p.w+I]&&(p.y[B*p.w+I]=O)}}function ft(p){const b=Math.hypot(p.x,p.y,p.z)||1,x={x:p.x/b,y:p.y/b,z:p.z/b};let k={x:x.z,y:0,z:-x.x};const r=Math.hypot(k.x,k.z)||1;k={x:k.x/r,y:0,z:k.z/r};const z={x:x.y*k.z-x.z*k.y,y:x.z*k.x-x.x*k.z,z:x.x*k.y-x.y*k.x};return{ax:x,bx:k,by:z}}function Pt(p,b,x){const{bx:k,by:r}=ft(b),z=y=>p.x*y.x+p.y*y.y+p.z*y.z,w=z(k),D=z(r),l=Math.round(w/x)*x-w,d=Math.round(D/x)*x-D;return{x:p.x+k.x*l+r.x*d,y:p.y+k.y*l+r.y*d,z:p.z+k.z*l+r.z*d}}const Lt=`
attribute vec4 aCol; attribute vec4 aNor; varying vec3 vW,vN; varying vec4 vC; varying vec3 vI; varying vec2 vUv; varying float vSn; uniform float uTime;
#ifdef RIG
attribute vec4 aRig; uniform vec3 uPv[16],uTintW[24]; uniform float uBob[16],uRest[8],uKnee,uDog; uniform vec4 uSw;
#endif
#ifdef GREY
attribute float aKind; varying float vKind;
#endif
void main(){ vec4 p=vec4(position,1.); vec3 n=aNor.xyz; vI=vec3(0.,1.,max(0.,aNor.w)); vSn=max(0.,-aNor.w);
#ifdef USE_INSTANCING
 mat4 m=instanceMatrix; 
 #ifdef RIG
 float way=floor(m[2][3]+.5); m[2][3]=0.;
 #endif
 vI.x=fract(sin(dot(m[3].xz,vec2(12.9898,78.233)))*43758.5453); vI.y=m[0][3]; m[0][3]=0.; float tint=1.+m[2][3]; m[2][3]=0.;
 #ifdef SWAY
 float hh=max(0.,p.y-2.2); p.xz+=vec2(sin(uTime*1.1+m[3].x+p.x),cos(uTime*.9+m[3].z+p.z))*.012*hh;
 #endif
 #ifdef WALK
 { float am=floor(m[1][3])/32.,ph=fract(m[1][3])*6.28318; m[1][3]=0.; float w=smoothstep(.86,.52,p.y); float sg=smoothstep(-.05,.05,p.x)*2.-1.; float a=sin(ph)*.50*am*sg*w; float y=p.y-.84; float cs=cos(a),sn=sin(a); p.yz=mix(p.yz,vec2(y*cs-p.z*sn+.84,y*sn+p.z*cs),w); float kb=max(0.,sin(ph+(sg>0.?-1.1:2.04)))*.5*am*smoothstep(.45,.1,p.y); p.z-=kb*.32; p.y+=kb*.16; float tw=-sin(ph)*.10*am*smoothstep(.8,1.2,p.y); p.xz=vec2(p.x*cos(tw)-p.z*sin(tw),p.x*sin(tw)+p.z*cos(tw)); p.y+=abs(sin(ph))*.035*am; p.x+=sin(ph)*.015*p.y*am; }
 #endif
 #ifdef RIG
 { float am=min(1.,floor(m[1][3])/32.),ph=fract(m[1][3])*6.28318; m[1][3]=0.; float id=floor(aRig.x+.5); if(am>.01&&id>.5&&id<8.5){ bool second=id>4.5; float k=second?id-4.:id; float q=(k>1.5&&k<3.5)?ph+3.14159:ph; int ii=int(id)-1; vec3 pu=uPv[ii*2],pl=uPv[ii*2+1]; float sc=k<1.5?uSw.x:k<2.5?uSw.y:k<3.5?uSw.z:uSw.w; float rs=uRest[ii]; float up,lo; if(k<2.5){ up=(.42*sin(q)*sc-rs)*am; lo=.62*max(0.,sin(q-.95))*am*uKnee; } else { up=(.30*sin(q)*sc-rs*sc)*am; lo=-.12*am*sc; } float a=lo*aRig.z/255.,c=cos(a),s=sin(a); vec2 d=p.yz-pl.yz; p.yz=pl.yz+vec2(d.x*c-d.y*s,d.x*s+d.y*c); n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); a=up*aRig.y/255.; c=cos(a); s=sin(a); d=p.yz-pu.yz; p.yz=pu.yz+vec2(d.x*c-d.y*s,d.x*s+d.y*c); n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); } if(id<(uDog>.5?4.5:8.5)){ float b=ph*2.54648; int b0=int(mod(floor(b),16.)),b1=int(mod(floor(b)+1.,16.)); p.y+=mix(uBob[b0],uBob[b1],fract(b))*am; } }
 #endif
 #ifdef LIMB
 float am=floor(m[1][3])/32.,ph=fract(m[1][3])*6.28318; m[1][3]=0.; float L=aNor.w*8.; if(L>.5&&L<4.5){float hip=L<2.5?.86:1.40;float sg=(L<1.5||(L>2.5&&L<3.5))?1.:-1.;if(L>2.5)sg=-sg;float a=sin(ph)*am*(L<2.5?.52:.58)*sg;if(L<2.5&&p.y<.47){float kb=max(0.,sin(ph*1.+(sg>0.?-1.1:2.04)))*.95*am;float ky=p.y-.47,kc=cos(-kb),ks=sin(-kb);p.yz=vec2(ky*kc-p.z*ks+.47,ky*ks+p.z*kc);} if(L>2.5&&p.y<1.10){float eb=-.35*am-.15;float ky=p.y-1.10,kc=cos(eb),ks=sin(eb);p.yz=vec2(ky*kc-p.z*ks+1.10,ky*ks+p.z*kc);} float y=p.y-hip;float cs=cos(a),sn=sin(a);p.yz=vec2(y*cs-p.z*sn+hip,y*sn+p.z*cs);n.yz=vec2(n.y*cs-n.z*sn,n.y*sn+n.z*cs);} p.y+=abs(sin(ph))*.04*am; p.x+=sin(ph)*.018*am*p.y; p.z+=max(0.,p.y-.8)*.07*am; vI.z=0.;
 #endif
 p=m*p; n=mat3(m)*n;
#endif
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; vC=aCol;
#ifdef USE_INSTANCING
 #ifdef RIG
 vC.rgb*=uTintW[int(way)*6+int(floor(aRig.w+.5))];
 #else
 vC.rgb*=tint;
 #endif
#endif
 
#ifdef TEX
 vUv=uv;
#else
 vUv=vec2(0.);
#endif
#ifdef GREY
 vKind=aKind;
#endif
 gl_Position=projectionMatrix*viewMatrix*p; }`,Ct=`
#ifdef TFADE
uniform float uTF;
#define FADEV uTF
#else
#define FADEV vI.y
#endif

precision highp float;
uniform vec3 uSun,uSunCol,uSky,uGnd,uBack,uFill,uFogSun,uFogShade,uLampCol,uMaskCh,uShC; uniform vec4 uPt[2]; uniform vec3 uPtC[2]; uniform float uFog,uFogH,uFogMax,uLamp,uWin,uWet,uSnow,uExp,uTime,uShOn,uQ,uLinOut; uniform float uStar,uMist,uPaint; uniform vec4 uFar; uniform vec3 uShT,uTone,uSkyT; float FK=-1.;
#define RN uTone.z
uniform sampler2D tPlace; float PLT=0.;
 vec3 skyB(vec3 d); uniform vec4 uMe; uniform sampler2D tMask,tMix,tSunM,tNoise,tSkyB,tSky; uniform mat4 uShM; uniform sampler2D tSh;
#define GK (smoothstep(1.2,1.4,uLamp)*step(uLamp,2.)*step(uSnow,.01))
vec3 lin(vec3 c){return c*c*(.35+.65*c)*.98+.02*c;}
vec3 fogCol(vec3 d){float w=clamp(dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5,0.,1.);return mix(uFogShade,uFogSun,w*w*w*w*w);}
float rwAt(vec2 p){float t=clamp((distance(p,vec2(-124.,6.))-40.0)/165.0,0.,1.); return RN*mix(t,t*t*(3.-2.*t),.35);}
vec3 lampAt(vec2 p){vec3 m=mix(sqrt(uLampCol),sqrt(vec3(.86,.47,.19)),rwAt(p)); return mix(uLampCol,m*m,step(.001,RN));}
vec2 y0p(){return cameraPosition.xz;}
vec3 addFog(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);vec3 n=v/max(d,.01);float y0=cameraPosition.y,dy=p.y-y0;float k=uFogH*dy;float h=exp(-uFogH*max(y0-4.,0.))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-uFog*h*max(0.,d-24.));f=min(f,uFogMax);f=mix(f,max(f,.96*smoothstep(175.,255.,d)),GK*(1.-uPaint)); if(uPaint>.5)f=max(min(f,uFar.x),uFar.x*smoothstep(40.,75.,d)+(uFar.y-uFar.x)*smoothstep(85.,135.,d)+(uFar.z-uFar.y)*smoothstep(170.,250.,d));if(FK>=0.)f=uPaint>.5?FK:FK*.62; if(uPaint>.5){ if(FK>=0.){ vec2 dv=normalize(vec2(16.3,102.2)-y0p()); f=mix(f,1.,GK*smoothstep(-80.,-45.,cameraPosition.x)*smoothstep(90.,60.,cameraPosition.z)*smoothstep(.955,.978,dot(normalize(v.xz),dv))); } else f*=1.-.72*GK*smoothstep(26.,18.,length(p.xz-vec2(16.3,102.2)))*smoothstep(16.0,26.0,p.y); } vec3 fc=fogCol(n);float s=pow(clamp(dot(n,uSun),0.,1.),10.);if(uPaint>.5){vec3 q=skyB(normalize(vec3(n.x,clamp(n.y,.035,.45),n.z)));fc=mix(q*uFar.w,q,smoothstep(uFar.y,1.12,f));s=0.;} return mix(c,fc+uFogSun*s*.14,f);}
vec3 sky(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSky,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 skyB(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSkyB,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 tone(vec3 c){ if(uLinOut>.5)return pow(clamp(c*.5,0.,1.),vec3(1./2.2)); c*=uExp;float l=max(max(c.r,c.g),c.b)+1e-4; float m=1.-exp(-l*1.25); vec3 a=c*(m/l), b=1.-exp(-c*1.25); c=mix(a,b,.62); c=mix(c,c*c*(3.-2.*c),.42); float gy=dot(c,vec3(.30,.59,.11)); c=max(vec3(0.),mix(vec3(gy),c,1.03-.125*GK*uPaint)); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return clamp((c-uTone.x*(1.-PLT)*(1.-smoothstep(.0,.62,c)))*mix(vec3(1.),vec3(uTone.y),smoothstep(.30,.62,c)),0.,1.);}
vec2 muv(vec2 p){return (p-vec2(-522.,-322.))/vec2(1024.,512.);}
float dep(vec2 u){return dot(texture2D(tSh,u),vec4(255./256./16777216.,255./256./65536.,255./256./256.,255./256.));}
float shadow(vec3 p,vec3 n,float farLit){ if(uShOn<.5)return farLit;
 float dist=length(p-uShC); float k=smoothstep(34.,46.,dist); if(k>=1.)return farLit;
 vec4 q=uShM*vec4(p+n*(.06+.13*(1.-clamp(dot(n,uSun),0.,1.)))+uSun*.05,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998)return farLit;float z=s.z-.0008,t=1./1536.,o=0.;
 vec2 f=fract(s.xy*1536.-.5),b=(floor(s.xy*1536.-.5)+.5)*t;
 float a00=step(z,dep(b)),a10=step(z,dep(b+vec2(t,0.))),a01=step(z,dep(b+vec2(0.,t))),a11=step(z,dep(b+vec2(t,t)));o=mix(mix(a00,a10,f.x),mix(a01,a11,f.x),f.y);
 #ifdef HQ
 #ifdef LITE
 if(dist<20.)
 #endif
 { vec2 F=fract(s.xy*1536.-.5),B0=(floor(s.xy*1536.-.5)+.5)*t; o=0.; for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){ vec2 wq=vec2(i==-1?1.-F.x:i==2?F.x:1.,j==-1?1.-F.y:j==2?F.y:1.); o+=wq.x*wq.y*step(z,dep(B0+vec2(float(i),float(j))*t)); } o/=9.; }
 #endif
 return mix(o,farLit,k);}

#ifdef LITE
#define STRN nz2.b
#endif
#ifdef SOFT
#define SHK .18
#else
#define SHK .30
#endif
#ifdef LITE
#else
#define STRN texture2D(tNoise,vW.xz*.5).g
#endif
varying vec3 vW,vN; varying vec4 vC; varying vec3 vI; varying vec2 vUv; varying float vSn;
#ifdef TEX
uniform sampler2D tTex;
#ifdef CITY
uniform sampler2D tTrim;
#endif
#ifdef EMAP
uniform sampler2D tEm;
#endif
#endif
#define LEAFK 2.3
#ifdef SOFT
uniform sampler2D tGround;
#endif
#ifdef GREY
#define PAVEK .82
uniform sampler2D tGround,tWall,tWet,tGloss,tCon,tPave,tKid; uniform vec4 uLmp[5]; varying float vKind;
#endif
float bay(vec2 p){return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715))));}

#ifdef GREY
#define GRADW 0.
#elif defined(RIG)
#define GRADW 0.
#else
#define GRADW 1.
#endif
void main(){
#ifdef FADE
 float f=FADEV,d0=bay(gl_FragCoord.xy); if(f>0.?d0>f:d0<-f)discard;
#endif
 vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW); 
#ifdef DOUBLE
 if(!gl_FrontFacing)N=-N;
#endif
 
#ifdef LITE
 vec4 mk=texture2D(tMix,muv(vW.xz));
#else
 vec4 mk=texture2D(tMask,muv(vW.xz));
#endif
 float gy=mk.b*32.; float h=max(0.,vW.y-gy); 
#if defined(TEX)&&!defined(SOFT)
 vec3 nz=vec3(.5),nz2=vec3(.5); if(uSnow>0.){ nz=texture2D(tNoise,vW.xz*.021).rgb; nz2=texture2D(tNoise,vW.xz*.11).rgb; }
#else
 vec3 nz=texture2D(tNoise,vW.xz*.021).rgb; vec3 nz2=texture2D(tNoise,vW.xz*.11).rgb;
#endif
 float bnd=0.; float pk=0.,tl=0.; vec2 pq=vec2(0.); float conA=0.; float camD=length(vW-cameraPosition),nk=1.,asp=0.,kd0=0.;
#ifdef LITE
 nk=1.-smoothstep(12.,18.,camD);
#endif
 vec3 alb=lin(vC.rgb); float gloss=vC.a, em=vI.z, wetK=0., det0=1., pudK=0.;
#ifdef TEX
 vec4 tx=texture2D(tTex,vUv); float nt=mod(floor(vC.a*255.+.5),2.);
 #ifdef CITY
 { vec2 bq=vec2(vUv.x*5.12,(vUv.y-.00345)*6.956); vec4 bt=texture2D(tTrim,bq); if(nt<.5&&vUv.y<.2205&&vUv.y>.002){ float bk=max(max(smoothstep(-100.,-94.,vW.x)*smoothstep(-6.,0.,vW.z),smoothstep(336.,342.,vW.x)),smoothstep(184.,190.,vW.x)*smoothstep(-196.,-202.,vW.z))*(1.-smoothstep(45.,80.,camD)); if(bk>0.){ vec3 bn=bt.rgb*vec3(1.2392,0.9462,0.8492);
  if(camD<16.&&abs(N.y)<.5){ vec3 bT=vec3(N.z,0.,-N.x); vec2 ld=normalize(vec2(dot(uSun,bT),max(uSun.y,0.))*clamp(dot(N,uSun)*2.,0.,1.)+vec2(.12,.45)); bn*=sqrt(clamp(1.+(bt.a-texture2D(tTrim,bq+vec2(ld.x*1.,-ld.y)*.0024).a)*.60*(1.-smoothstep(8.,16.,camD)),.66,1.32)); }
  tx.rgb=mix(tx.rgb,bn,bk); } } }
 #endif
 #ifdef SOFT
 if(nt>.5&&vUv.x>0.1){ vec3 tw=pow(abs(N),vec3(5.)); tw/=tw.x+tw.y+tw.z; vec3 lq=vW*vUv.x*.172; float lv=texture2D(tGround,lq.zy).a*tw.x+texture2D(tGround,lq.xz+.37).a*tw.y+texture2D(tGround,lq.xy+.61).a*tw.z; alb*=clamp(1.+(lv-.784)*LEAFK,.6,1.3); }
 #endif

 #ifdef CUT
 if(tx.a<.42&&nt<.5)discard;
 #endif
 #if !defined(SOFT)&&!defined(RIG)
 if(nt>.5&&vUv.y>1.99){ if(vUv.y<3.01){ pq=vUv-vec2(0.,2.); pk=1.; } else { float st=floor(vC.a*2.1); FK=st<.5?.44:st<1.5?.62:.78; gloss=0.; vec2 cf=fract(vUv),cl=floor(vUv); float pn=step(0.,vUv.x)*smoothstep(.22,.28,cf.x)*smoothstep(.80,.74,cf.x)*smoothstep(.26,.32,cf.y)*smoothstep(.78,.72,cf.y); float hs=fract(sin(dot(cl+floor(vN.xz*3.)+floor(vC.rg*90.),vec2(12.99,78.23)))*43758.5); alb*=mix(1.,.56,pn); tl=pn*step(.66,hs)*(.55+.45*fract(hs*37.))*smoothstep(.2,1.,uLamp); } }
 #endif
 bnd=step(.5,nt)*step(vUv.x,-10.99)*step(-12.01,vUv.x); alb*=nt>.5?(vUv.x<-10.99&&vUv.x>-12.01)?lin(tx.rgb)*mix(tx.a,mix(tx.a,.93,.55),smoothstep(9.,30.,length(vW-cameraPosition))):((vUv.x>-3.01&&vUv.x<-1.99)?mix(lin(tx.rgb),vec3(.729),.35*smoothstep(9.,30.,length(vW-cameraPosition))):vec3(1.)):lin(tx.rgb)*TEXGAIN; { float rd=smoothstep(.50,.25,alb.g/(alb.r+.002))*smoothstep(.02,.08,alb.r)*smoothstep(.07,.17,alb.g/(alb.r+.002));  }
 { float mxs=max(alb.r,max(alb.g,alb.b)),sa0=(mxs-min(alb.r,min(alb.g,alb.b)))/(mxs+.001); float st0=smoothstep(.62,.74,alb.g/(alb.r+.001))*smoothstep(.99,.93,alb.g/(alb.r+.001))*smoothstep(.06,.16,mxs)*smoothstep(.72,.60,sa0)*(1.-nt*.5); float l0=dot(alb,vec3(.4,.45,.15)); vec3 tc=alb/(l0+.01); alb=mix(alb,mix(tc,mix(vec3(1.20,.95,.70),vec3(1.00,.98,.94),uSnow),.62+.15*uSnow)*mix(l0,.36,.38),st0*STONE); }
 #ifndef SOFT
 if(uSnow>.01){ float mxs=max(alb.r,max(alb.g,alb.b)),sa0=(mxs-min(alb.r,min(alb.g,alb.b)))/(mxs+.001),gr=alb.g/(alb.r+.001); float k=smoothstep(.46,.58,gr)*smoothstep(1.02,.94,gr)*smoothstep(.05,.14,mxs)*smoothstep(.30,.50,sa0)*smoothstep(.97,.90,sa0)*step(.001,uSnow); alb=mix(alb,vec3(dot(alb,vec3(.4,.45,.15)))*vec3(1.10,1.,.86),k*.72*uSnow); }
 #endif
 #ifdef EMAP
 if(nt<.5){ float e=dot(texture2D(tEm,vUv).rgb,vec3(.4)); em=max(em,smoothstep(.12,.6,e)); }
 #endif

#endif
#ifdef GREY
 float kd=floor(vKind+.5); float det=1.; gloss=0.; float kac=-99.,kal=0.; vec2 kdr=vec2(1.,0.); if(kd>1.5&&kd<4.5){ vec2 cu=(vW.xz-vec2(-189.,-64.))/128.; if(cu.x>0.&&cu.x<1.&&cu.y>.002&&cu.y<1.){ float id=floor(texture2D(tKid,cu).r*255.+.5); if(id>.5){ vec2 a0=texture2D(tKid,vec2((id*3.+.5)/1024.,.0004)).rg,a1=texture2D(tKid,vec2((id*3.+1.5)/1024.,.0004)).rg,a2=texture2D(tKid,vec2((id*3.+2.5)/1024.,.0004)).rg; vec2 un=vec2(65280.,255.)/65535.; float th=dot(a0,un)*6.2831853; kdr=vec2(cos(th),sin(th)); vec2 rp=vW.xz-vec2(-125.,0.); kac=dot(rp,vec2(-kdr.y,kdr.x))-(dot(a1,un)*200.-100.); kal=dot(rp,kdr)+dot(a2,un)*29.6; } } } if(kd>3.5&&kd<4.5)asp=smoothstep(.42,.62,alb.b/(alb.r+.001)); if(kd>10.5&&kd<11.5)asp=1.; if(kd<.5)kd0=1.; float lawnK=step(.5,kd)*step(kd,1.5);
 if(vKind>11.5){ kd=0.; kd0=1.; wetK=.7; bool nr=vKind<212.5; float nw=nr?clamp((vC.a-.255)/.74,0.,1.):0.; float kt=nr?(vKind-12.)/200.:(vKind-213.)/40.; float ke=min(kt,1.-kt)*(nr?1.05:2.4), fw=camD*.0013; float jw=.011; float jn=(1.-smoothstep(jw,jw+.007+fw,ke))*clamp(jw*3.2/(fw+.004),.22,1.); float foot=1.-smoothstep(-.235,-.09,N.y); float up=smoothstep(.80,.99,N.y), face=1.-smoothstep(.02,.45,N.y), ed=1.-up-face; float gr=mix(texture2D(tPave,vW.xz*.31+vec2(vW.y*.7,vW.y*.5)).r,texture2D(tNoise,N.y>.72?vW.xz*1.1:vec2(kt*1.35+floor(vW.x*.2)*.37,vW.y*1.25)).a,nw)*2.,g2=texture2D(tNoise,vW.xz*.9+vW.y*1.3).g; alb*=mix(vec3(.94),vec3(1.0,.94,.88),up)*(.86+.18*nz.r+.16*g2); det=mix(1.,gr,.9+.5*nw); det*=mix(mix(1.+.06*nw,.58+.04*nw,face),1.24+.16*nw,ed); det*=1.+.12*smoothstep(.05,.022,abs(ke-.03))*(1.-face)*(1.-smoothstep(.01,.05,fw)); det*=1.-(.30-.18*nw)*ed*smoothstep(.60,.72,g2); det*=mix(1.,.34,foot); det*=mix(1.,.30,jn); if(nw>0.&&uSnow<.01){ float ms=texture2D(tNoise,vW.xz*.7+vW.y*.8).r; alb=mix(alb,vec3(.085,.105,.030),nw*max(jn,(1.-smoothstep(.012,.075,ke+(1.-ms)*.05)))*smoothstep(.45,.65,ms)*.8*(1.-up*.35)); alb=mix(alb,vec3(.10,.098,.052),nw*face*smoothstep(.30,.0,N.y)*smoothstep(.55,.70,g2)*.45); alb*=mix(vec3(1.),vec3(.97,.97,1.02),nw); } alb*=mix(vec3(1.),mix(mix(vec3(.60,.54,.56),vec3(.34,.29,.34),face),vec3(.86,.78,.74),ed),GK); } else if(kd>10.5){ det=.94+.12*nz.r; wetK=1.; pudK=1.; } else if(kd>9.5&&abs(vW.x-160.)<50.&&abs(vW.z-78.)<14.){ vec3 g=texture2D(tGround,vW.xz*.40).rgb; float d0=g.b*2.7*(.84+.32*nz.r); vec3 a0=mix(alb,vec3(dot(alb,vec3(.4,.45,.15)))*vec3(1.,1.02,1.06),.45); float bk=(1.-smoothstep(46.,50.,abs(vW.x-160.)))*(1.-smoothstep(10.,14.,abs(vW.z-78.))); float t=texture2D(tWall,vW.xz*.40).a; float mo=1.-smoothstep(.22,.36,t); vec3 c0=mix(vec3(.112,.085,.070),vec3(.168,.134,.112),smoothstep(.40,.56,t)); c0=mix(c0,vec3(.228,.187,.158),smoothstep(.56,.74,t)); float big=texture2D(tNoise,vW.xz*.19+.31).g; c0*=mix(vec3(1.10,.98,.86),vec3(1.02,1.0,.97),smoothstep(.35,.65,texture2D(tNoise,vW.xz*.33).b)); vec3 an=mix(c0*(.60+.72*t),vec3(.102,.073,.050),mo*.8); an=mix(an,vec3(.070,.074,.034),mo*smoothstep(.62,.76,big)*.5*(1.-uSnow)); float dn=(.88+.24*nz.r)*(.94+.12*big); vec2 sh=normalize(uSun.xz+1e-4); dn*=1.+(t-texture2D(tWall,(vW.xz+sh*.035)*.40).a)*.55*(1.-mo)*(1.-smoothstep(10.,24.,camD))*clamp(uSun.y*2.,0.,1.); alb=mix(a0,an,bk); det=mix(d0,dn,bk); wetK=1.; } else if(kd>9.5){ vec3 g=texture2D(tGround,vW.xz*.40).rgb; det=g.b*2.7*(.84+.32*nz.r); alb=mix(alb,vec3(dot(alb,vec3(.4,.45,.15)))*vec3(1.,1.02,1.06),.45); wetK=1.; } else if(kd<.5){ if(vC.a>.01&&N.y>-.2){ wetK=.7; if(vC.r>=.66&&N.y>.9&&uSnow<.01){ float zw=texture2D(tNoise,vW.xz*.45).g*.6+texture2D(tPave,vW.xz*.42).b*.4; float ww=smoothstep(.50,.84,zw+.14*(nz2.r-.5)); alb=mix(alb*vec3(1.16,1.14,1.10),vec3(.16,.135,.115),ww*.5); alb*=mix(1.,.60,GK); } if(vC.r<.66&&uSnow<.01){ float fk=smoothstep(6.,22.,camD),e=smoothstep(.74,.92,N.y); vec2 kq=vW.xz*2.1+vec2(vW.y*1.3,vW.y*1.7); float g0=texture2D(tNoise,kq).b,g1=texture2D(tNoise,kq*3.1).b; float tn=vC.r<.4?mix(.40,.74,fk):pow(alb.r/.305,1.7); alb=mix(vec3(.250,.246,.232),vec3(.42,.365,.295),step(uLamp,.01))*tn*(.92+.12*g0)*(.88+.24*nz.r)*mix(.46+.20*clamp(N.y*1.25,0.,1.),1.10,e); N=normalize(mix(vec3(N.x,.02,N.z),vec3(0.,1.,0.),e)+vec3(0.,0.,1e-4)); } } } else if(kd<4.5){ vec2 q=vW.xz; 
   if(kd<1.5){ vec3 g=texture2D(tGround,q*.16).rgb; alb=mix(vec3(.078,.128,.036),vec3(.112,.160,.044),smoothstep(.30,.70,nz.r*.75+nz2.r*.25)); det=mix(1.,g.r*2.,smoothstep(90.,14.,camD)); }
   else if(kd<2.5){ const float S=1.85; vec2 L=q,ax=vec2(1.,0.),ay=vec2(0.,1.); float sd=0.; if(kac>.28&&kac<4.0){ L=vec2(kal,kac-.30); ax=kdr; ay=vec2(-kdr.y,kdr.x); sd=57.; }
 vec2 wob=(texture2D(tNoise,q*.31).rg-.5)*.020; vec2 pq=(L+wob)/S; float row=floor(pq.y),of=.5*mod(row,2.); vec2 cl=vec2(floor(pq.x-of),row+sd); vec2 p=vec2(fract(pq.x-of),fract(pq.y))*S; vec2 cw=cl-vec2(0.,0.); vec2 hh=fract(sin(vec2(dot(cw,vec2(12.99,78.23)),dot(cw,vec2(39.35,11.13))))*vec2(43758.55,24634.63)); float h3=fract(hh.x*17.3+hh.y*5.1);
 vec2 tc=floor(hh*3.999); vec2 tu=(tc+vec2(.5*mod(tc.y,2.),0.)+.08+.84*p/S)/4.; vec3 g=texture2D(tPave,tu,-1.).rgb; float far=smoothstep(14.,60.,camD);
 alb=hh.x<.34?vec3(.490,.405,.314):hh.x<.60?vec3(.472,.385,.306):hh.x<.80?vec3(.483,.382,.288):hh.x<.92?vec3(.460,.370,.280):vec3(.466,.362,.280); alb*=PAVEK*(.965+.07*hh.y)*(.90+.20*nz.r);
 float st=g.r*2.; alb*=mix(vec3(1.),vec3(1.03,.97,.90),clamp((1.-st)*3.,0.,1.)); st=mix(1.,st,1.15); det=mix(st,1.,far*.5);
 if(sd>1.)alb*=vec3(.93,.915,.915); alb*=1.-.09*smoothstep(.45,.75,nz2.r);
 vec2 e=min(p,S-p); vec2 sg=sign(p-S*.5); vec3 vv=normalize(cameraPosition-vW); float nv=max(.06,vv.y); vec2 gz=vec2(dot(ax,vv.xz),dot(ay,vv.xz))/nv; vec2 px=camD*.00062*sqrt(1.+gz*gz); vec2 aa=.002+px; float jw=.0135; vec2 jk=clamp(.030/(aa+.004),.10,1.); vec2 j2=(1.-smoothstep(max(vec2(0.),jw-aa),jw+aa,e))*jk; float jn=max(j2.x,j2.y); if(kac>-90.&&sd<1.){ float ds=abs(kac-4.0); float dk=dot(vec2(-kdr.y,kdr.x),vv.xz)/nv,a3=.002+camD*.00062*sqrt(1.+dk*dk); jn=max(jn,(1.-smoothstep(max(0.,jw-a3),jw+a3,ds))*clamp(.030/(a3+.004),.10,1.)); }
 vec2 sn=normalize(uSun.xz+1e-4); float nf=1.-smoothstep(10.,26.,camD); vec2 lt=vec2(dot(ax,sn)*sg.x,dot(ay,sn)*sg.y); vec2 bd=(1.-smoothstep(vec2(jw+.010),vec2(jw+.034),e))*nf; det*=1.+dot(bd*max(lt,0.),vec2(.30))-dot(bd*max(-lt,0.),vec2(.13)); det*=mix(vec3(1.).r,.36,jn); alb*=mix(vec3(1.),vec3(1.,.90,.86),jn);
 if(h3>.955){ vec2 lp=p-S*.5-(hh.yx-.5)*vec2(.85,.8); vec2 sz=vec2(.11,.09)+.07*hh; float an=(hh.y-.5)*.3; lp=vec2(lp.x+lp.y*an,lp.y-lp.x*an); vec2 dq=abs(lp)-sz; float pd=max(dq.x,dq.y); alb=mix(alb,alb*vec3(.82,.74,.68),1.-smoothstep(-.008,.008,pd)); } if(vC.r<.35){ float gn=texture2D(tNoise,q*1.7).g, gm=texture2D(tNoise,q*.23).r; alb=vec3(.150,.150,.158)*(.80+.30*gm)*(.88+.24*gn); det=.96+.08*gn; } wetK=1.; }
   else if(kd<3.5&&abs(vW.x-160.)<50.&&abs(vW.z-78.)<14.){ vec3 a0=alb; float d0; vec3 g=texture2D(tGround,vW.xz*.25).rgb; d0=g.b*2.*(.95+.10*nz.r); float bk=(1.-smoothstep(46.,50.,abs(vW.x-160.)))*(1.-smoothstep(10.,14.,abs(vW.z-78.))); vec2 q=vW.xz; if(abs(q.x-160.)<52.&&abs(q.y-78.)<14.5){ float x=q.x-168.,zc=75.5347445+x*(-0.1074758+x*(0.00137225+x*(0.0000101873))),s=-0.1074758+x*(0.00274450+x*(0.0000305620)),k=inversesqrt(1.+s*s); q=vec2(x*(1.+.5*0.011551)+(q.y-zc)*s*k+-0.00014748*x*x,(q.y-zc)*k); } float t=texture2D(tGround,(q+(nz2.rg-.5)*.008)/1.6).g; float mo=1.-smoothstep(.24,.36,t); vec3 r0=mix(vec3(.148,.044,.050),vec3(.222,.056,.042),smoothstep(.56,.66,t)); r0=mix(r0,vec3(.282,.088,.064),smoothstep(.78,.92,t)); float big=texture2D(tNoise,q*.23).g; float lv=.80+.34*fract(t*9.)*0.+.30*(t-.66); vec3 an=mix(r0*lv*1.12,vec3(.118,.074,.058),mo*.85); an=mix(an,vec3(.060,.072,.026),mo*smoothstep(.64,.78,big)*.55*(1.-uSnow)); float dn=(.92+.16*nz.r)*(.92+.16*big); alb=mix(a0,an,bk); det=mix(d0,dn,bk); wetK=.85; } else if(kd<3.5){ vec3 g=texture2D(tGround,q*.25).rgb; det=g.b*2.*(.95+.10*nz.r); wetK=.85; }
   else if(vW.z>40.&&vW.x>-95.&&kd>3.5&&alb.b>.6*alb.r){ vec3 g=texture2D(tGround,q*.40).rgb; det=g.b*2.7*(.84+.32*nz.r); wetK=1.; } else { vec3 g=texture2D(tPave,q*.80).rgb; float far=smoothstep(10.,45.,camD); det=mix(mix(1.,g.b*2.,.75),1.,far*.6)*(.82+.24*nz.r+.14*(nz2.b-.5)); if(alb.r<.16){ alb=mix(vec3(.072,.063,.062),vec3(.088,.076,.070),nz2.g); vec2 cu=(vW.xz-vec2(-189.,-64.))/128.; float kdi=(step(0.,cu.x)*step(cu.x,1.)*step(0.,cu.y)*step(cu.y,1.)>.5)?(1.-texture2D(tCon,cu).b)*6.:9.; float ln=exp(-pow((kdi-1.9)/.42,2.))+exp(-pow((kdi-3.7)/.48,2.))*.9; alb*=1.-.16*ln*smoothstep(.15,.55,nz2.r*.5+nz.g*.6); alb*=1.+.10*smoothstep(.5,.8,texture2D(tNoise,q*.043+.37).g); if(kac>-90.&&kac<0.){ float o=-kac; alb*=mix(1.,.40,1.-smoothstep(.02,.09+.0008*camD,o)); } } wetK=1.; } }
 else if(kd<7.5){ vec2 t=normalize(vec2(N.z,-N.x)+vec2(1e-4,0.)); vec2 q=vec2(dot(vW.xz,t),vW.y); if(abs(N.y)>.8)q=vW.xz; vec3 g=texture2D(tWall,q*(kd<5.5?.42:kd<6.5?.30:.36)).rgb; det=(kd<5.5?g.r:kd<6.5?g.g:g.b)*2.; det=mix(det,1.,smoothstep(25.,90.,length(vW-cameraPosition))*.6)*(.84+.32*texture2D(tNoise,q*.05).r); if(abs(N.y)<.5)det*=mix(.78,1.,smoothstep(0.,1.6,h)); }
 else if(kd<8.5){ gloss=.8; float cell=vC.a; em=step(1.-uWin*1.1,cell)*step(abs(N.y),.5)*.8; alb=em>0.?mix(vec3(1.,.62,.25),vec3(1.,.78,.45),cell):alb*.75; }
 else if(kd<9.5){ em=1.; alb=vec3(1.,.80,.46); }
 { vec2 cu=(vW.xz-vec2(-189.,-64.))/128.; vec3 cn=(step(0.,cu.x)*step(cu.x,1.)*step(0.,cu.y)*step(cu.y,1.)*max(0.,N.y)*step(.5,kd)*(1.-smoothstep(.12,.55,0.)))*texture2D(tCon,cu).rgb; alb*=mix(vec3(1.),vec3(.30,.27,.36),cn.r); conA=cn.r; if(kd>3.5&&kd<4.5)alb*=mix(vec3(1.),vec3(.56,.50,.52),cn.g); }
 if(kd>.5&&kd<4.5||kd>9.5)alb*=mix(vec3(1.),kd>3.5&&kd<4.5?vec3(.66,.58,.62):kd>3.5?vec3(.50,.46,.54):kd<1.5?vec3(1.05,1.0,.75):kd<2.5?vec3(.60,.52,.54):vec3(.47,.43,.49),GK);
 alb*=det; det0=det;
#endif
 #ifdef SOFT
 { float la=dot(alb,vec3(.4,.45,.15)),rg=alb.r/(alb.g+.001); float tk=GK*smoothstep(1.75,2.4,rg)*(1.-smoothstep(.17,.30,alb.r)); alb=mix(alb,la*vec3(1.16,.96,.80),tk*.80); float mu=uPaint*(1.-GK); alb=mix(alb,la*mix(vec3(.86,1.02,.86),vec3(1.05,.98,.80),smoothstep(1.2,1.9,rg)),mu*.36)*mix(1.,mix(.80,1.10,RN),mu); }
 #endif
 alb*=mix(vec3(1.),vec3(.85,1.,.5),bnd*smoothstep(.02,.3,uLamp)*(1.-GK)*(1.-RN)*smoothstep(2.2,3.2,alb.r/(alb.g+.001))); float wm=0.,wv=0.;
#ifdef GREY
 if((kd>.5&&kd<4.5||kd>9.5)&&wetK>0.){ vec2 mu=(vW.xz+vec2(522.,322.))/vec2(1024.,512.); float iw=step(0.,mu.x)*step(mu.x,1.)*step(0.,mu.y)*step(mu.y,1.); wv=vC.a; float gt=.45; if(nk>0.){ wv=mix(vC.a,texture2D(tWet,mu).r,iw*nk); float ci=kd>9.5&&kd<10.5?1.:kd>2.5&&kd<3.5?2.:kd>1.5&&kd<2.5?3.:0.; float sz=ci<.5?8.:ci<1.5?3.2:ci<2.5?2.6:4.2; gt=texture2D(tGloss,vec2((ci+clamp(fract(vW.x/sz),.01,.99))/4.,clamp(fract(vW.z/sz),.01,.99)*.5)).r; gt=mix(gt,.45,max(1.-nk,smoothstep(14.,45.,camD))); } wm=wv*mix(.35,1.,gt); wetK*=.50+.50*smoothstep(.08,.45,wv); }
#endif
 float wet=uWet*wetK; float pud=0.; float flatN=smoothstep(.8,.97,N.y);
 if(wet>0.){ pud=max(pudK,max(smoothstep(.65,.69,nz.r*.75+nz2.r*.25+.075*RN)*(kd0>.5?0.:wm>0.?.6:1.),smoothstep(.60,.67,wv*.80+(nz.r-.5)*.40+(nz2.r-.5)*.16)*.96))*smoothstep(.3,.9,uWet); float la=dot(alb,vec3(.4,.45,.15)); alb=mix(alb,vec3(la)*vec3(.90,1.,1.14),wet*.50); alb*=mix(1.,mix(.46,.24,pud),wet); alb*=mix(vec3(1.),vec3(.52,.64,.90),asp*wet); }
 #ifdef GLOSSWET
 alb*=mix(1.,.86,uWet*.6);
 #endif
 float sn=uSnow*smoothstep(.45,.75,N.y+ (nz2.r-.5)*.35)*(wetK>.5?.72+.28*smoothstep(.35,.6,nz.r):1.); 
 #ifdef SOFT
 sn=uSnow*smoothstep(-.15,.75,N.y)*.85*smoothstep(.10,.40,dot(alb,vec3(1.6,1.2,.8))+(nz2.b-.5)*.35+(texture2D(tNoise,vUv*9.+vW.xz*.4).b-.5)*.5); if(vSn>.0)sn=uSnow*smoothstep(.12,.8,vSn)*smoothstep(.02,.24,dot(alb,vec3(1.1,.9,.5))+(texture2D(tNoise,vUv*11.+vW.xz*.5).b-.5)*.30);
 #ifdef TEX
 if(nt>.5&&vSn<=.0)sn=max(sn,uSnow*.97*smoothstep(.55,.80,N.y)*step(alb.r,alb.g*.95)*(.80+.20*nz2.r));
 #endif

 #endif
 #ifdef RIG
 sn=0.;
 #endif
 alb=mix(alb,vec3(.66,.74,.86),sn*.93); gloss*=1.-sn; pud*=1.-sn; wet*=1.-sn;
 vec4 plc=texture2D(tPlace,muv(vW.xz)); { vec2 pb=abs(vW.xz-vec2(-10.,-66.)); if(pb.x>510.||pb.y>254.)plc=vec4(.6,.5,0.,1.); } float DAY=step(uLamp,.01)*step(uSnow,.01), PG=plc.r*GK, PD=plc.g*DAY, PR=max(plc.g,.35*(1.-plc.b))*step(.5,RN); PLT=max(0.420*PG,.620*PR); float PKD=distance(vW.xz,vec2(-124.,6.)), NPL=max(max(smoothstep(80.,45.,distance(vW.xz,vec2(-290.,102.))),smoothstep(75.,45.,distance(vW.xz,vec2(-160.,-119.)))),max(smoothstep(85.,50.,distance(vW.xz,vec2(-275.,-252.))),smoothstep(80.,45.,distance(vW.xz,vec2(-259.,-14.))))), PN=NPL*uStar*smoothstep(.30,.70,plc.r)*smoothstep(60.,95.,PKD)*(1.-smoothstep(90.,60.,abs(cameraPosition.x+124.))*smoothstep(80.,50.,abs(cameraPosition.z-6.))); float HILL=uStar*smoothstep(70.,110.,vW.x)*smoothstep(40.,70.,vW.z); PN*=1.-HILL; PLT=max(PLT,0.750*PN); vec3 LC=lampAt(vW.xz); float RW=rwAt(vW.xz);
 float s1;
#ifdef LITE
 if(kd>.5&&kd<4.5||kd>9.5)s1=mk.a; else
#endif
 s1=dot(texture2D(tSunM,muv(vW.xz-uSun.xz/max(uSun.y,.1)*min(h,30.))).rgb,uMaskCh); float inM=step(abs(vW.x+10.),508.)*step(abs(vW.z+66.),250.); s1=mix(1.,s1,inM);
 #if defined(TEX)&&!defined(SOFT)&&!defined(RIG)
 if(uStar>.5&&em>0.){ vec2 bq=vec2(-77.,63.)-vW.xz; float bl0=length(bq),bk=uStar*smoothstep(50.,40.,bl0); float cut=step(bl0,29.)*smoothstep(.25,.40,dot(N.xz,bq/max(bl0,.1)))*step(dot(vW.xz,vec2(.484,.875)),22.5)*step(1.9,length(vW-vec3(-97.4,15.4,65.3))); alb=mix(alb,vec3(dot(alb,vec3(.4,.45,.15)))*vec3(.30,.40,.52),cut*smoothstep(.05,.3,em)); em*=1.-cut; }
 #endif
 float ndl=dot(N,uSun); float lit=shadow(vW,N,s1); 
 #ifdef SOFT
 float dif=smoothstep(-.45,1.,ndl)*.95; lit=mix(.74,1.,lit);
 #else
 float dif=max(0.,ndl*.92+.08);
 #endif
 float ao=mix(mk.r,1.,smoothstep(.2,7.,h)*.85); ao=mix(1.,ao,inM); ao*=mix(.80,1.,smoothstep(0.,.5,h)); 
 #ifdef GREY
 if(kd>.5&&kd<4.5||kd>9.5)ao=mix(1.,mk.r,inM);
 #endif
 vec3 sunH=normalize(vec3(uSun.x,.15,uSun.z));
 float sd=dot(N,sunH); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)+uBack*smoothstep(-.6,1.,sd)*mix(1.05,.45,max(0.,N.y))+uFill*(1.-abs(N.y))*(.85+.35*N.x-.25*N.z*step(sd,0.));
 amb+=uBack*(1.-abs(N.y))*.42*exp(-h*.16);
 
#ifndef SOFT
 { float wv0=1.-abs(N.y); alb*=mix(vec3(1.),mix(vec3(.74,.72,.74),vec3(1.04,1.03,1.02),smoothstep(-.5,13.,h)),wv0*GRADW); ao*=mix(1.,mix(.62,1.,smoothstep(0.,1.5,h)),wv0*GRADW); if(N.y<-.3)ao*=.55; }
#endif
 vec3 c=alb*(amb*ao+uSunCol*dif*lit*mix(1.,ao,.35)); { vec3 sk=uSky/dot(uSky,vec3(.34,.5,.16)); float sh=1.-lit*smoothstep(-.05,.35,dot(N,uSun)); c=mix(c,c*sk,sh*SHK); c*=mix(vec3(1.),uShT,sh); c*=mix(1.,mix(1.,.66,sh),GK);
 #ifdef GREY
 c*=mix(vec3(1.),vec3(1.62,1.42,1.22),GK*sh);
 #endif
 c*=mix(vec3(1.),vec3(1.04,1.0,.94),(1.-sh)); }
 { float sh2=1.-lit*smoothstep(-.05,.35,dot(N,uSun)), ao2=mix(1.,ao,.55); vec3 al2=alb+.010;
 #ifdef GREY
 #define RK 1.9
 float wg=0.720,wd=0.160,wr=0.620,wn=0.130; if(kd>.5&&kd<1.5)wg=0.070; if(kd<.5||kd>4.5&&kd<9.5){wg=0.400;wd=0.120;wr=0.420;wn=0.110;} else { al2=mix(al2,vec3(.045,.042,.044),.35*PR); al2=mix(al2,max(al2,vec3(.046,.042,.043))*(.75+.5*nz2.r),PG*step(3.5,kd)*step(kd,4.5)); }
 #else
 #define RK 1.
 #endif
 #ifdef GREY
 #elif defined(SOFT)
 float wg=0.070,wd=.06,wr=0.160,wn=0.050;
 #elif defined(RIG)
 float wg=0.500,wd=.06,wr=0.420,wn=0.110;
 #else
 float wg=0.400,wd=0.120,wr=0.420,wn=0.110;
 #endif
 vec3 wgS=vec3(1.,.83,.82); if(GK>.0&&PG>.0){ vec2 sz=normalize(uSun.xz); float dirK=1., con=mix(.12,1.,smoothstep(.12,.92,ao));
 #ifdef GREY
 if(N.y>.6){ float ot=smoothstep(.45,.95,texture2D(tMask,muv(vW.xz+sz*5.)).r)*.55+smoothstep(.45,.95,texture2D(tMask,muv(vW.xz+sz*13.)).r)*.45, oa=smoothstep(.45,.95,texture2D(tMask,muv(vW.xz-sz*7.)).r); dirK=.66+.34*ot-.16*oa; vec2 sq=vec2(dot(vW.xz,vec2(-sz.y,sz.x)),dot(vW.xz,sz)); float n1=texture2D(tNoise,sq*vec2(.045,.0042)).g, n2=texture2D(tNoise,sq*vec2(.13,.011)+.31).b; float sk=smoothstep(.46,.62,n1*.65+n2*.35)*(1.-lawnK); float tx=pow(clamp(det0,.35,1.7),1.500)*(.86+.28*smoothstep(.25,.75,nz2.r*.6+nz.g*.4)); dirK*=mix(1.,tx,1.-.45*smoothstep(20.,60.,camD)); wgS=mix(wgS,vec3(1.30,.86,.62),sk*.8); dirK*=1.+1.150*sk*con; }
 else
 #endif
 dirK=mix(.45,1.25,smoothstep(-.35,.95,dot(N,sunH)))*mix(.50,1.,smoothstep(0.,4.5,h));
 wgS*=dirK*con*(.10+.90*sh2)/(.25+.75*sh2); }
 vec3 f=wgS*wg*PG*(.25+.75*sh2)+vec3(.95,1.,1.10)*wd*PD*sh2+vec3(.82,1.06,1.)*wr*PR; float la2=dot(al2,vec3(.35,.5,.15)), rd2=smoothstep(1.5,2.6,al2.r/(al2.g+.004)); al2=mix(al2,vec3(la2)*vec3(1.22,.96,.86),.34*rd2); f+=vec3(.50,.86,1.10)*wn*PN; c+=al2*f*ao2;
 float lc=dot(c,vec3(.34,.5,.16)); c=mix(c,vec3(lc)*vec3(1.20,.97,.84),0.200*PG*rd2*RK*(.35+.65*sh2));
 #ifdef GREY
 { float bk=smoothstep(.0,.25,PG)*smoothstep(1.35,2.2,alb.r/(alb.g+.004))*step(.6,N.y)*step(1.5,kd); float l3=dot(c,vec3(.34,.5,.16)); c=mix(c,vec3(l3)*vec3(1.32,.94,.72),0.500*bk); c*=mix(1.,pow(clamp(det0,.30,1.8),1.300)*(.80+.50*smoothstep(.30,.70,nz2.r*.6+nz.r*.4)),bk); }
 #endif
 }
 float bd=uStar*smoothstep(15.,11.,length(vW.xz-vec2(-75.,67.)))*step(h,4.); float pg=mk.g; { float nr=length(vW.xz-vec2(-111.650,-1.973)); if(nr<10.5&&RN>0.){ float nc=1.-nr/10.5; pg=clamp(1.-(1.-mk.g)*exp(.65*RN*1.15*nc*nc/(1.+.10*nr*nr)),0.,1.); } } float pool=pg*inM*(1.-bd); float wl=1.-abs(N.y); float pw=0.; if(wl>.02&&uLamp>0.)pw=texture2D(tMask,muv(vW.xz+N.xz*1.7)).g*inM; float pl=mix(pool,max(pw*1.25-pool*.15,0.),wl); pl=mix(pl,smoothstep(.14,.95,pl)*.70,smoothstep(1.,2.2,uLamp)*.8); pl*=mix(1.,mix(1.,smoothstep(.02,.62,pl)*.62,uStar),1.-wl*.45); vec3 lp=LC*uLamp*mix(1.,exp(-max(0.,h-.6)*.20),smoothstep(1.5,2.4,uLamp)*wl*.9)*exp(-max(0.,h-3.4)*.34)*(N.y>.5?1.:mix(.85,1.25,wl)*smoothstep(-1.4,.2,N.y)); lp*=pl; lp*=mix(1.,.16,bnd); lp*=mix(1.,.46,HILL*smoothstep(.25,.75,pl)); { float rb=smoothstep(1.8,3.,alb.r/(alb.g+.004)); lp=mix(lp,lp*vec3(.62,.80,1.),HILL*rb*wl); }
 #ifdef GREY
 lp*=mix(vec3(1.),vec3(.62,.34,.30),lawnK*uPaint); lp*=1.+.33*uPaint*step(1.5,kd)*step(kd,2.5)*(1.-GK)*(1.-RN);
 #elif !defined(SOFT)&&!defined(RIG)
 lp*=mix(vec3(1.),vec3(.40,.55,.55),RN); c+=alb*vec3(.075,.078,.092)*uStar*uPaint*wl*smoothstep(1.4,1.9,alb.r/(alb.b+.001))*(1.-smoothstep(28.,42.,camD));
 #endif
 #ifdef SOFT
 c+=alb*vec3(.11,.14,.13)*RN*(.7+.3*N.y);
 #endif
 c+=(alb+.004)*lp*2.2;
 for(int i=0;i<2;i++){ vec3 d=uPt[i].xyz-vW; float l=length(d),a=max(0.,1.-l/max(uPt[i].w,.01)); if(a>0.)c+=(alb+.01)*uPtC[i]*uLamp*a*a*(i==0?mix(.12,.8,max(0.,N.y)):1.)*(.35+.65*max(0.,dot(N,d/max(l,.01))))*3.2; }
 if(em>.03&&em<.05)c=mix(c,vec3(.145,.040,.010),GK); 
 #ifdef GREY
 c+=alb*mix(vec3(1.),vec3(.60,.45,.55),lawnK)*lp*GK*smoothstep(.4,.8,N.y)*pl*10.;
 #else
 c+=alb*lp*GK*smoothstep(.4,.8,N.y)*pl*10.*(1.-bnd);
 #endif

 vec3 R=reflect(-V,N); float fr=pow(1.-clamp(dot(N,V),0.,1.),4.);
 if(wet>.01&&flatN>0.){ vec3 n2=normalize(vec3((nz2.g-.5)*.10*(1.-pud)+(nz.g-.5)*.02,1.,(nz2.r-.5)*.10*(1.-pud)+(nz.b-.5)*.02)); vec3 r2=reflect(-V,n2); r2.y=abs(r2.y)+.01; float f2=mix(.05,.10,pud)+.90*pow(1.-clamp(n2.y*V.y,0.,1.),mix(3.4,2.2,pud)); float jn=mix(smoothstep(.25,.55,det0),1.,pud); float k=wet*mix(.30+.36*smoothstep(.25,.75,wm/(wv+.01)),1.,pud)*flatN*jn; vec3 r3=normalize(vec3(r2.x,r2.y*mix(.70,1.30,pud)+pud*.03,r2.z)); vec3 rc=vec3(0.); if(pud<.98)rc+=skyB(r3)*(1.-pud); if(pud>.02)rc+=(nk>=.5?sky(r3):nk<=0.?skyB(r3):mix(skyB(r3),sky(r3),smoothstep(0.,.5,nk)))*pud; rc*=mix(.85,.80,pud); vec2 rh=normalize(r2.xz+1e-4); float bl;
 #ifdef LITE
 bl=smoothstep(.98,.62,mk.r)*.8; if(nk>0.)bl=mix(bl,smoothstep(.75,.46,texture2D(tMask,muv(vW.xz+rh*11.)).r),nk); bl*=inM*smoothstep(1.2,.5,r3.y);
 #else
 bl=max(smoothstep(.78,.50,texture2D(tMask,muv(vW.xz+rh*7.)).r),smoothstep(.72,.45,texture2D(tMask,muv(vW.xz+rh*16.)).r))*inM*smoothstep(1.2,.5,r3.y); 
 #endif
 rc=mix(rc,uSky*vec3(.20,.18,.18)+uBack*.10+LC*uLamp*pool*.06,bl*.88); rc*=mix(vec3(1.),vec3(.80,.88,.98),uWet*(1.-pud)); rc*=mix(vec3(1.),mix(vec3(.25,.35,.49),vec3(.46,.58,.74),pud),asp*uWet); float az=max(0.,dot(normalize(r2.xz+1e-4),normalize(uSun.xz))); float sp=pow(az,26.)*pow(1.-clamp(abs(r2.y-uSun.y*.7)*1.6,0.,1.),3.)*(.12+.88*lit); float occ=mix(.22,1.,ao*ao); float dm=1.-.55*smoothstep(18.,70.,length(vW-cameraPosition)); c=mix(c,rc*mix(occ,1.,.35),min(.92,f2*k)*dm); k*=dm; c+=uSunCol*sp*k*f2*1.5+LC*uLamp*pool*pool*(.14+.5*pud)*k*1.1;
 #ifdef GREY
 if(uLamp>.01){ vec2 vh=normalize(V.xz+1e-4); float str=0.; if(bd<.99)for(int i=0;i<5;i++){ vec4 L=uLmp[i]; vec2 d=vW.xz-L.xz; float al=dot(d,vh),ac=abs(d.x*vh.y-d.y*vh.x)+(nz2.g-.5)*.10*(1.-pud); float hh=max(.3,L.y-vW.y); if(al>0.){ float el=al/hh,ev=length(vW.xz-cameraPosition.xz)/max(.3,cameraPosition.y-vW.y); float m=log(el/ev+.0001); str+=(1.-.5*RN*step(distance(L.xz,vec2(-111.650,-1.973)),.4))*exp(-m*m*mix(1.1,.50,RN))*exp(-ac*ac/(.022+.02*RN+.0016*al*al))*L.w; } } c+=mix(vec3(1.),vec3(1.5,2.2,2.2),RN-RW)*(1.-.45*HILL)*LC*uLamp*min(str,2.)*k*dm*(.80+.30*pud)*jn*smoothstep(.12,.45,nz2.r*.6+STRN*.45); }
 #endif
 }
 #ifdef SOFT
 gloss*=.1; if(nt>.5){ float cr=smoothstep(.15,.75,dif*lit); c*=mix(1.,mix(1.,.82,cr),GK); c+=alb*vec3(.46,.40,.36)*GK*(1.-cr)*(.65+.35*N.y); } if(alb.r>alb.g*2.8)c*=mix(1.,.58,GK);
 #endif
 if(gloss>.02){ vec3 rc=skyB(normalize(vec3(R.x,abs(R.y)+.05,R.z))); float f2=mix(.04,1.,fr)*gloss*gloss; c=mix(c,rc,f2*.65)+uSunCol*pow(clamp(dot(R,uSun),0.,1.),mix(6.,90.,gloss))*gloss*lit*.5+alb*rc*gloss*.35; }
 #ifdef GLOSSWET
 { float rm=pow(1.-clamp(dot(N,V),0.,1.),3.); c+=(alb*.9+.005)*uBack*rm*(.5+.9*clamp(dot(N,sunH)*.6+.4,0.,1.))*ao*1.3; }
 #endif
 #ifdef SOFT
 c*=mix(vec3(1.12,1.18,1.24),vec3(1.04,1.03,1.0),smoothstep(-.6,.8,N.y))*mix(1.95,1.,lit);
 #endif
 #if defined(TEX)&&!defined(SOFT)&&!defined(RIG)
 c+=uFill*.050*wl*(1.-uStar)*(1.-.6*lit*max(0.,ndl)); c+=(alb+.008)*uSunCol*uStar*lit*(.22*(N.y*.5+.5)+1.1*pow(1.-clamp(dot(N,V),0.,1.),3.)); if(uStar>.5&&h<3.){ vec2 sq=vW.xz-vec2(-75.2,71.); float sk=smoothstep(11.,8.,length(sq))*smoothstep(.45,.30,(max(alb.r,alb.b)-min(alb.r,alb.b))/(max(alb.r,max(alb.g,alb.b))+.01)); c+=(alb+.05)*uSunCol*sk*lit*(2.3*max(0.,ndl)+.6*smoothstep(.7,1.,N.y)+1.2*pow(1.-clamp(dot(N,V),0.,1.),3.)); }
 #endif
 #ifdef RIG
 { vec3 fd=vW-uMe.xyz; float fk=smoothstep(1.3,2.4,uLamp)*smoothstep(2.6,.4,length(fd.xz))*uMe.w; c+=alb*(vec3(.26,.30,.34)*(.55+.45*dot(N,V))+vec3(.50,.30,.12)*pow(1.-clamp(dot(N,V),0.,1.),2.5))*fk; }
 #endif
 #ifdef GREY
 c=mix(c,alb*(kd>8.5?vec3(1.):vec3(1.,.6,.22))*(min(uLamp,1.2)*1.1+.30),em);
 #else
 if(em>.05){ float lg=dot(alb,vec3(.4,.45,.15)),rd=smoothstep(mix(.35,.80,smoothstep(25.,60.,camD)),.95,(alb.r-alb.g)/(alb.r+.01)),on=smoothstep(.05,.6,uLamp); vec3 gw=mix(vec3(1.,.56,.17),vec3(1.,.16,.05),rd)*(.30+.75*lg)*(1.10+.28*uLamp); gw=mix(gw,vec3(1.,.66,.30)*dot(gw,vec3(.5,.5,.1)),smoothstep(25.,60.,camD)*(1.-rd)*.7); vec3 cd=mix(c,vec3(dot(c,vec3(.36,.5,.14)))*vec3(.74,.88,1.02),.75*smoothstep(20.,50.,camD)*(1.-on)*(1.-rd)); gw*=mix(vec3(.95,.72,.55),vec3(1.40,.80,.40),pow(max(0.,dot(N,V)),2.)*(1.-rd)); gw=mix(gw,mix(vec3(.85,.20,.02),vec3(1.75,.58,.065),smoothstep(.02,.20,lg)),GK*(1.-rd)); gw=mix(gw,vec3(.30,.03,.012)+gw*vec3(.30,.06,.04),uPaint*step(uLampCol.y,.2)*(1.-RW)); gw*=mix(1.,.74,RW); vec3 ge=mix(gw,alb*(1.2+.4*uLamp),smoothstep(.02,.2,alb.g-alb.r)); if(pk>.5){ float ck=1.-smoothstep(.08,.72,length((pq-vec2(.5,.42))*vec2(1.05,.95))); ge*=mix(vec3(.70,.62,.56),vec3(1.28,1.34,1.40),ck); ge+=RN*ck*vec3(.16,.085,.04); } else ge*=mix(1.,.82,RN); c=mix(c,mix(mix(c*.6+alb*.12,cd*.6,smoothstep(20.,50.,camD)*(1.-on)),ge,on),min(1.,em*(1.3+.5*GK))); }
 #endif
 { float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sa=(mx-mn)/(mx+.001); float k=smoothstep(.62,.96,sa)*(1.-min(1.,em*2.))*smoothstep(.56,.30,c.g/(c.r+.001));  }
 c*=mix(vec3(1.),vec3(.66,.74,.30),bnd*smoothstep(.02,.3,uLamp)*(1.-GK)*(1.-RN)*smoothstep(1.6,2.6,alb.r/(alb.g+.001))*(1.-min(1.,em*2.)));
 { float mk2=(uMist+0.000*PG)*exp(-h*.55)*smoothstep(9.,60.,camD)*(1.-.75*smoothstep(90.,260.,camD));
 #ifdef GREY
 float G1=smoothstep(.5,.9,uWet)*(1.-uStar); mk2*=1.-mix(.6,.15,G1)*lawnK; mk2*=mix(1.,smoothstep(.30,.70,nz.r*.7+nz2.r*.3)*2.2,G1*lawnK)*mix(1.,mix(.32,1.,lawnK),G1);
 #endif
 float G2=smoothstep(.5,.9,uWet)*(1.-uStar); vec3 mc=mix(fogCol(vW-cameraPosition),uSky,.35)*(.75+.35*ao); mc=mix(mc,vec3(.66,.36,.10)*(.75+.35*ao),G2); c=mix(c,mc,mk2*(1.-em)*mix(1.,.72,G2)); }
 #ifdef TEX
 if(tl>0.)c=mix(c,mix(vec3(1.5,.74,.24),mix(vec3(.75,.30,.17),vec3(.92,.60,.28),RW),RN),tl);
 #endif
 gl_FragColor=vec4(tone(addFog(c,vW)),1.); }`,At="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",Rt=`
#ifdef TFADE
uniform float uTF;
#define FADEV uTF
#else
#define FADEV vI.y
#endif

precision highp float;
uniform vec3 uSun,uSunCol,uSky,uGnd,uBack,uFill,uFogSun,uFogShade,uLampCol,uMaskCh,uShC; uniform vec4 uPt[2]; uniform vec3 uPtC[2]; uniform float uFog,uFogH,uFogMax,uLamp,uWin,uWet,uSnow,uExp,uTime,uShOn,uQ,uLinOut; uniform float uStar,uMist,uPaint; uniform vec4 uFar; uniform vec3 uShT,uTone,uSkyT; float FK=-1.;
#define RN uTone.z
uniform sampler2D tPlace; float PLT=0.;
 vec3 skyB(vec3 d); uniform vec4 uMe; uniform sampler2D tMask,tMix,tSunM,tNoise,tSkyB,tSky; uniform mat4 uShM; uniform sampler2D tSh;
#define GK (smoothstep(1.2,1.4,uLamp)*step(uLamp,2.)*step(uSnow,.01))
vec3 lin(vec3 c){return c*c*(.35+.65*c)*.98+.02*c;}
vec3 fogCol(vec3 d){float w=clamp(dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5,0.,1.);return mix(uFogShade,uFogSun,w*w*w*w*w);}
float rwAt(vec2 p){float t=clamp((distance(p,vec2(-124.,6.))-40.0)/165.0,0.,1.); return RN*mix(t,t*t*(3.-2.*t),.35);}
vec3 lampAt(vec2 p){vec3 m=mix(sqrt(uLampCol),sqrt(vec3(.86,.47,.19)),rwAt(p)); return mix(uLampCol,m*m,step(.001,RN));}
vec2 y0p(){return cameraPosition.xz;}
vec3 addFog(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);vec3 n=v/max(d,.01);float y0=cameraPosition.y,dy=p.y-y0;float k=uFogH*dy;float h=exp(-uFogH*max(y0-4.,0.))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-uFog*h*max(0.,d-24.));f=min(f,uFogMax);f=mix(f,max(f,.96*smoothstep(175.,255.,d)),GK*(1.-uPaint)); if(uPaint>.5)f=max(min(f,uFar.x),uFar.x*smoothstep(40.,75.,d)+(uFar.y-uFar.x)*smoothstep(85.,135.,d)+(uFar.z-uFar.y)*smoothstep(170.,250.,d));if(FK>=0.)f=uPaint>.5?FK:FK*.62; if(uPaint>.5){ if(FK>=0.){ vec2 dv=normalize(vec2(16.3,102.2)-y0p()); f=mix(f,1.,GK*smoothstep(-80.,-45.,cameraPosition.x)*smoothstep(90.,60.,cameraPosition.z)*smoothstep(.955,.978,dot(normalize(v.xz),dv))); } else f*=1.-.72*GK*smoothstep(26.,18.,length(p.xz-vec2(16.3,102.2)))*smoothstep(16.0,26.0,p.y); } vec3 fc=fogCol(n);float s=pow(clamp(dot(n,uSun),0.,1.),10.);if(uPaint>.5){vec3 q=skyB(normalize(vec3(n.x,clamp(n.y,.035,.45),n.z)));fc=mix(q*uFar.w,q,smoothstep(uFar.y,1.12,f));s=0.;} return mix(c,fc+uFogSun*s*.14,f);}
vec3 sky(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSky,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 skyB(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSkyB,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 tone(vec3 c){ if(uLinOut>.5)return pow(clamp(c*.5,0.,1.),vec3(1./2.2)); c*=uExp;float l=max(max(c.r,c.g),c.b)+1e-4; float m=1.-exp(-l*1.25); vec3 a=c*(m/l), b=1.-exp(-c*1.25); c=mix(a,b,.62); c=mix(c,c*c*(3.-2.*c),.42); float gy=dot(c,vec3(.30,.59,.11)); c=max(vec3(0.),mix(vec3(gy),c,1.03-.125*GK*uPaint)); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return clamp((c-uTone.x*(1.-PLT)*(1.-smoothstep(.0,.62,c)))*mix(vec3(1.),vec3(uTone.y),smoothstep(.30,.62,c)),0.,1.);}
vec2 muv(vec2 p){return (p-vec2(-522.,-322.))/vec2(1024.,512.);}
float dep(vec2 u){return dot(texture2D(tSh,u),vec4(255./256./16777216.,255./256./65536.,255./256./256.,255./256.));}
float shadow(vec3 p,vec3 n,float farLit){ if(uShOn<.5)return farLit;
 float dist=length(p-uShC); float k=smoothstep(34.,46.,dist); if(k>=1.)return farLit;
 vec4 q=uShM*vec4(p+n*(.06+.13*(1.-clamp(dot(n,uSun),0.,1.)))+uSun*.05,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998)return farLit;float z=s.z-.0008,t=1./1536.,o=0.;
 vec2 f=fract(s.xy*1536.-.5),b=(floor(s.xy*1536.-.5)+.5)*t;
 float a00=step(z,dep(b)),a10=step(z,dep(b+vec2(t,0.))),a01=step(z,dep(b+vec2(0.,t))),a11=step(z,dep(b+vec2(t,t)));o=mix(mix(a00,a10,f.x),mix(a01,a11,f.x),f.y);
 #ifdef HQ
 #ifdef LITE
 if(dist<20.)
 #endif
 { vec2 F=fract(s.xy*1536.-.5),B0=(floor(s.xy*1536.-.5)+.5)*t; o=0.; for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){ vec2 wq=vec2(i==-1?1.-F.x:i==2?F.x:1.,j==-1?1.-F.y:j==2?F.y:1.); o+=wq.x*wq.y*step(z,dep(B0+vec2(float(i),float(j))*t)); } o/=9.; }
 #endif
 return mix(o,farLit,k);}
varying vec3 vD; varying vec2 vX; void main(){ vec3 d=normalize(vD); vec3 c=d.y<-.05?fogCol(d):sky(d); c=mix(mix(fogCol(d),sky(vec3(d.x,.01,d.z)),.6),c,smoothstep(-.05,.012,d.y)); if(uPaint>.5)c=sky(normalize(vec3(d.x,max(d.y,.012),d.z))); if(uStar>.5&&uLinOut<.5){ float cs=dot(d,uSun); c=mix(c,vec3(1.15,1.35,1.35),smoothstep(.99962,.99970,cs)); c+=vec3(.05,.09,.10)*pow(max(cs,0.),90.); if(d.y>.10){ vec2 q=d.xz/(1.+d.y)*17.,ce=floor(q); float h1=fract(sin(dot(ce,vec2(12.99,78.23)))*43758.5),h2=fract(h1*91.7),h3=fract(h1*317.3); if(h1>.45){ float r=length(q-ce-.2-.6*vec2(h2,h3)); float sz=.016+.026*h2*h2; c+=mix(1.,.4,uPaint)*vec3(.75,.90,1.)*(.25+.55*h3)*smoothstep(sz,sz*.35,r)*smoothstep(.10,.28,d.y)*smoothstep(.30,.12,max(c.r,c.g)); } } }
 vec3 o=tone(c); if(uLinOut<.5)o+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))+fract(52.9829189*fract(dot(gl_FragCoord.yx+37.,vec2(.06711056,.00583715))))-1.)*(1.2/255.); gl_FragColor=vec4(o,uLinOut>.5?0.:1.); }`,Kt="varying vec3 vW; varying vec4 vP; uniform mat4 uRefM; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; vP=uRefM*p; gl_Position=projectionMatrix*viewMatrix*p; }",Gt=`
#ifdef TFADE
uniform float uTF;
#define FADEV uTF
#else
#define FADEV vI.y
#endif

precision highp float;
uniform vec3 uSun,uSunCol,uSky,uGnd,uBack,uFill,uFogSun,uFogShade,uLampCol,uMaskCh,uShC; uniform vec4 uPt[2]; uniform vec3 uPtC[2]; uniform float uFog,uFogH,uFogMax,uLamp,uWin,uWet,uSnow,uExp,uTime,uShOn,uQ,uLinOut; uniform float uStar,uMist,uPaint; uniform vec4 uFar; uniform vec3 uShT,uTone,uSkyT; float FK=-1.;
#define RN uTone.z
uniform sampler2D tPlace; float PLT=0.;
 vec3 skyB(vec3 d); uniform vec4 uMe; uniform sampler2D tMask,tMix,tSunM,tNoise,tSkyB,tSky; uniform mat4 uShM; uniform sampler2D tSh;
#define GK (smoothstep(1.2,1.4,uLamp)*step(uLamp,2.)*step(uSnow,.01))
vec3 lin(vec3 c){return c*c*(.35+.65*c)*.98+.02*c;}
vec3 fogCol(vec3 d){float w=clamp(dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5,0.,1.);return mix(uFogShade,uFogSun,w*w*w*w*w);}
float rwAt(vec2 p){float t=clamp((distance(p,vec2(-124.,6.))-40.0)/165.0,0.,1.); return RN*mix(t,t*t*(3.-2.*t),.35);}
vec3 lampAt(vec2 p){vec3 m=mix(sqrt(uLampCol),sqrt(vec3(.86,.47,.19)),rwAt(p)); return mix(uLampCol,m*m,step(.001,RN));}
vec2 y0p(){return cameraPosition.xz;}
vec3 addFog(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);vec3 n=v/max(d,.01);float y0=cameraPosition.y,dy=p.y-y0;float k=uFogH*dy;float h=exp(-uFogH*max(y0-4.,0.))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-uFog*h*max(0.,d-24.));f=min(f,uFogMax);f=mix(f,max(f,.96*smoothstep(175.,255.,d)),GK*(1.-uPaint)); if(uPaint>.5)f=max(min(f,uFar.x),uFar.x*smoothstep(40.,75.,d)+(uFar.y-uFar.x)*smoothstep(85.,135.,d)+(uFar.z-uFar.y)*smoothstep(170.,250.,d));if(FK>=0.)f=uPaint>.5?FK:FK*.62; if(uPaint>.5){ if(FK>=0.){ vec2 dv=normalize(vec2(16.3,102.2)-y0p()); f=mix(f,1.,GK*smoothstep(-80.,-45.,cameraPosition.x)*smoothstep(90.,60.,cameraPosition.z)*smoothstep(.955,.978,dot(normalize(v.xz),dv))); } else f*=1.-.72*GK*smoothstep(26.,18.,length(p.xz-vec2(16.3,102.2)))*smoothstep(16.0,26.0,p.y); } vec3 fc=fogCol(n);float s=pow(clamp(dot(n,uSun),0.,1.),10.);if(uPaint>.5){vec3 q=skyB(normalize(vec3(n.x,clamp(n.y,.035,.45),n.z)));fc=mix(q*uFar.w,q,smoothstep(uFar.y,1.12,f));s=0.;} return mix(c,fc+uFogSun*s*.14,f);}
vec3 sky(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSky,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 skyB(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSkyB,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 tone(vec3 c){ if(uLinOut>.5)return pow(clamp(c*.5,0.,1.),vec3(1./2.2)); c*=uExp;float l=max(max(c.r,c.g),c.b)+1e-4; float m=1.-exp(-l*1.25); vec3 a=c*(m/l), b=1.-exp(-c*1.25); c=mix(a,b,.62); c=mix(c,c*c*(3.-2.*c),.42); float gy=dot(c,vec3(.30,.59,.11)); c=max(vec3(0.),mix(vec3(gy),c,1.03-.125*GK*uPaint)); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return clamp((c-uTone.x*(1.-PLT)*(1.-smoothstep(.0,.62,c)))*mix(vec3(1.),vec3(uTone.y),smoothstep(.30,.62,c)),0.,1.);}
vec2 muv(vec2 p){return (p-vec2(-522.,-322.))/vec2(1024.,512.);}
float dep(vec2 u){return dot(texture2D(tSh,u),vec4(255./256./16777216.,255./256./65536.,255./256./256.,255./256.));}
float shadow(vec3 p,vec3 n,float farLit){ if(uShOn<.5)return farLit;
 float dist=length(p-uShC); float k=smoothstep(34.,46.,dist); if(k>=1.)return farLit;
 vec4 q=uShM*vec4(p+n*(.06+.13*(1.-clamp(dot(n,uSun),0.,1.)))+uSun*.05,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998)return farLit;float z=s.z-.0008,t=1./1536.,o=0.;
 vec2 f=fract(s.xy*1536.-.5),b=(floor(s.xy*1536.-.5)+.5)*t;
 float a00=step(z,dep(b)),a10=step(z,dep(b+vec2(t,0.))),a01=step(z,dep(b+vec2(0.,t))),a11=step(z,dep(b+vec2(t,t)));o=mix(mix(a00,a10,f.x),mix(a01,a11,f.x),f.y);
 #ifdef HQ
 #ifdef LITE
 if(dist<20.)
 #endif
 { vec2 F=fract(s.xy*1536.-.5),B0=(floor(s.xy*1536.-.5)+.5)*t; o=0.; for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){ vec2 wq=vec2(i==-1?1.-F.x:i==2?F.x:1.,j==-1?1.-F.y:j==2?F.y:1.); o+=wq.x*wq.y*step(z,dep(B0+vec2(float(i),float(j))*t)); } o/=9.; }
 #endif
 return mix(o,farLit,k);}
varying vec3 vW; varying vec4 vP; uniform sampler2D tRef; uniform vec4 uDome; uniform vec2 uDomeS; uniform float uRefOn,uLow,uHor,uLean; uniform vec3 uWat,uDeep,uRings[8];
void main(){ vec3 V=normalize(cameraPosition-vW); float D=length(cameraPosition-vW); float calm=uLow>.5?1.:.45; vec2 q=vW.xz; vec2 a=texture2D(tNoise,q*.085+uTime*vec2(.006,.009)).gg-.5, b=texture2D(tNoise,q*.21+uTime*vec2(-.013,.011)).gr-.5; vec2 n=vec2(a.x+b.x*.6,b.y*.7+(texture2D(tNoise,q.yx*.085-uTime*.007).g-.5)); n*=mix(.11,.030,calm)*(.35+.65*smoothstep(80.,8.,D));
 float ring=0.; for(int i=0;i<8;i++){ vec3 r=uRings[i]; if(r.z<=0.)continue; vec2 d=q-r.xy; float l=length(d); float w=exp(-l*.75)*r.z; float s=sin(l*9.-uTime*5.5)*w; n+=d/max(l,.05)*s*.06; ring+=max(0.,s)*w*w; }
 vec3 N=normalize(vec3(n.x,1.,n.y)); vec3 R=reflect(-V,N); R.y=max(R.y,.015); vec3 rc=sky(normalize(R)); 
 if(uRefOn>.5){ vec2 u=vP.xy/vP.w*.5+.5; u.y=uHor+(u.y-uHor)*mix(1.,uLean,uLow); u+=n*vec2(.35,.75)*min(1.,6./D+.18); vec4 t=texture2D(tRef,clamp(u,.003,.997)); rc=pow(t.rgb,vec3(2.2))*REFMUL*mix(vec3(1.02,.98,.92),vec3(.56,.72,.72),t.a); if(uLow>.5&&uLean<.8){ vec2 sd=normalize(uSun.xz),rd=normalize(R.xz+1e-4); float far=smoothstep(.45,.12,V.y); vec3 gs=sky(normalize(vec3(mix(rd,sd,.72),.07+.10*(1.-far)))); rc=mix(rc,gs*1.5,(1.-t.a)*far*.9*max(0.,dot(rd,sd)*.5+.5)); } }
 float f=.30+.68*pow(1.-clamp(dot(N,V),0.,1.),2.6); vec4 mk=texture2D(tMask,muv(q)); vec3 deep=uDeep*vec3(.55,1.,1.05)*(uSky*1.15+uSunCol*max(0.,uSun.y)*.35+uBack*.4);
 vec3 c=mix(deep,rc*uWat,f); c+=uSunCol*pow(clamp(dot(R,uSun),0.,1.),260.)*.7*(uRefOn>.5?.25:1.); c+=lampAt(vW.xz)*uLamp*mk.g*.06; c+=ring*uFogSun*.16;
 #ifdef ICE
 #endif
 gl_FragColor=vec4(tone(addFog(c,vW)),1.); }`,qt="attribute float aT; varying float vT; varying vec3 vW; uniform float uTime,uSnow; void main(){ vT=aT; vec4 p=instanceMatrix*vec4(position*vec3(1.,1.-.62*uSnow,1.),1.); p.x+=sin(uTime*1.6+p.x*.8+p.z*.5)*.025*aT; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Et=`
#ifdef TFADE
uniform float uTF;
#define FADEV uTF
#else
#define FADEV vI.y
#endif

precision highp float;
uniform vec3 uSun,uSunCol,uSky,uGnd,uBack,uFill,uFogSun,uFogShade,uLampCol,uMaskCh,uShC; uniform vec4 uPt[2]; uniform vec3 uPtC[2]; uniform float uFog,uFogH,uFogMax,uLamp,uWin,uWet,uSnow,uExp,uTime,uShOn,uQ,uLinOut; uniform float uStar,uMist,uPaint; uniform vec4 uFar; uniform vec3 uShT,uTone,uSkyT; float FK=-1.;
#define RN uTone.z
uniform sampler2D tPlace; float PLT=0.;
 vec3 skyB(vec3 d); uniform vec4 uMe; uniform sampler2D tMask,tMix,tSunM,tNoise,tSkyB,tSky; uniform mat4 uShM; uniform sampler2D tSh;
#define GK (smoothstep(1.2,1.4,uLamp)*step(uLamp,2.)*step(uSnow,.01))
vec3 lin(vec3 c){return c*c*(.35+.65*c)*.98+.02*c;}
vec3 fogCol(vec3 d){float w=clamp(dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5,0.,1.);return mix(uFogShade,uFogSun,w*w*w*w*w);}
float rwAt(vec2 p){float t=clamp((distance(p,vec2(-124.,6.))-40.0)/165.0,0.,1.); return RN*mix(t,t*t*(3.-2.*t),.35);}
vec3 lampAt(vec2 p){vec3 m=mix(sqrt(uLampCol),sqrt(vec3(.86,.47,.19)),rwAt(p)); return mix(uLampCol,m*m,step(.001,RN));}
vec2 y0p(){return cameraPosition.xz;}
vec3 addFog(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);vec3 n=v/max(d,.01);float y0=cameraPosition.y,dy=p.y-y0;float k=uFogH*dy;float h=exp(-uFogH*max(y0-4.,0.))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-uFog*h*max(0.,d-24.));f=min(f,uFogMax);f=mix(f,max(f,.96*smoothstep(175.,255.,d)),GK*(1.-uPaint)); if(uPaint>.5)f=max(min(f,uFar.x),uFar.x*smoothstep(40.,75.,d)+(uFar.y-uFar.x)*smoothstep(85.,135.,d)+(uFar.z-uFar.y)*smoothstep(170.,250.,d));if(FK>=0.)f=uPaint>.5?FK:FK*.62; if(uPaint>.5){ if(FK>=0.){ vec2 dv=normalize(vec2(16.3,102.2)-y0p()); f=mix(f,1.,GK*smoothstep(-80.,-45.,cameraPosition.x)*smoothstep(90.,60.,cameraPosition.z)*smoothstep(.955,.978,dot(normalize(v.xz),dv))); } else f*=1.-.72*GK*smoothstep(26.,18.,length(p.xz-vec2(16.3,102.2)))*smoothstep(16.0,26.0,p.y); } vec3 fc=fogCol(n);float s=pow(clamp(dot(n,uSun),0.,1.),10.);if(uPaint>.5){vec3 q=skyB(normalize(vec3(n.x,clamp(n.y,.035,.45),n.z)));fc=mix(q*uFar.w,q,smoothstep(uFar.y,1.12,f));s=0.;} return mix(c,fc+uFogSun*s*.14,f);}
vec3 sky(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSky,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 skyB(vec3 d){float e=asin(clamp(d.y,-1.,1.))*57.2958;float v=pow(clamp((e+3.)/93.,0.,1.),.588);float u=atan(d.x,d.z)/6.28318;vec3 c=texture2D(tSkyB,vec2(u,v)).rgb;return pow(c,vec3(2.2))*2.*mix(uSkyT,vec3(1.),.45*smoothstep(8.,40.,e));}
vec3 tone(vec3 c){ if(uLinOut>.5)return pow(clamp(c*.5,0.,1.),vec3(1./2.2)); c*=uExp;float l=max(max(c.r,c.g),c.b)+1e-4; float m=1.-exp(-l*1.25); vec3 a=c*(m/l), b=1.-exp(-c*1.25); c=mix(a,b,.62); c=mix(c,c*c*(3.-2.*c),.42); float gy=dot(c,vec3(.30,.59,.11)); c=max(vec3(0.),mix(vec3(gy),c,1.03-.125*GK*uPaint)); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return clamp((c-uTone.x*(1.-PLT)*(1.-smoothstep(.0,.62,c)))*mix(vec3(1.),vec3(uTone.y),smoothstep(.30,.62,c)),0.,1.);}
vec2 muv(vec2 p){return (p-vec2(-522.,-322.))/vec2(1024.,512.);}
float dep(vec2 u){return dot(texture2D(tSh,u),vec4(255./256./16777216.,255./256./65536.,255./256./256.,255./256.));}
float shadow(vec3 p,vec3 n,float farLit){ if(uShOn<.5)return farLit;
 float dist=length(p-uShC); float k=smoothstep(34.,46.,dist); if(k>=1.)return farLit;
 vec4 q=uShM*vec4(p+n*(.06+.13*(1.-clamp(dot(n,uSun),0.,1.)))+uSun*.05,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998)return farLit;float z=s.z-.0008,t=1./1536.,o=0.;
 vec2 f=fract(s.xy*1536.-.5),b=(floor(s.xy*1536.-.5)+.5)*t;
 float a00=step(z,dep(b)),a10=step(z,dep(b+vec2(t,0.))),a01=step(z,dep(b+vec2(0.,t))),a11=step(z,dep(b+vec2(t,t)));o=mix(mix(a00,a10,f.x),mix(a01,a11,f.x),f.y);
 #ifdef HQ
 #ifdef LITE
 if(dist<20.)
 #endif
 { vec2 F=fract(s.xy*1536.-.5),B0=(floor(s.xy*1536.-.5)+.5)*t; o=0.; for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){ vec2 wq=vec2(i==-1?1.-F.x:i==2?F.x:1.,j==-1?1.-F.y:j==2?F.y:1.); o+=wq.x*wq.y*step(z,dep(B0+vec2(float(i),float(j))*t)); } o/=9.; }
 #endif
 return mix(o,farLit,k);}
varying float vT; varying vec3 vW; void main(){ vec3 nz=texture2D(tNoise,vW.xz*.021).rgb; vec4 mk=texture2D(tMask,muv(vW.xz)); vec3 a=mix(vec3(1.),vec3(.95,.86,.95),uPaint)*lin(vec3(.42,.44,.18))*mix(vec3(1.),vec3(1.25,.98,.6),smoothstep(.42,.75,nz.r))*(.45+.95*vT)*(.74+.55*nz.r)*mix(vec3(.80,1.10,.92),vec3(.80,1.05,.90),clamp(uWet*1.6,0.,1.)); a=mix(a,vec3(.74,.77,.82),uSnow*(.45+.5*vT)); vec4 plc=texture2D(tPlace,muv(vW.xz)); PLT=max(0.420*plc.r*GK,.620*plc.g*step(.5,RN)); float s1=dot(texture2D(tSunM,muv(vW.xz)).rgb,uMaskCh); float l=shadow(vW,vec3(0.,1.,0.),s1); float dn=max(0.,dot(normalize(cameraPosition-vW),-uSun)); vec3 c=a*((uSky*.8+uGnd*.2+uBack*.5)*mk.r+uSunCol*l*(uSun.y*.9+.12+.45*dn*dn*vT)+lampAt(vW.xz)*uLamp*mk.g*.9+vec3(1.,.83,.82)*0.120*plc.r*GK*(1.-l)*vT); gl_FragColor=vec4(tone(addFog(c,vW)),1.); }`,Ut={clear:{name:"Clear morning",sun:[.3,.4,-.72],sunCol:[3,2.08,1.18],sky:[.44,.48,.64],gnd:[.36,.26,.19],back:[.14,.09,.05],fogSun:[.96,.8,.58],fogShade:[.66,.68,.76],fog:.0016,fogH:.022,fogMax:.6,lamp:0,lampCol:[1,.62,.24],win:0,wet:0,snow:0,exp:1,sht:[.96,.93,1],skyT:[1,.96,.86],mask:[1,0,0],steam:.2,leaves:1,fill:[.1,.12,.2],water:[.6,.85,.9],mist:.02},golden:{name:"Golden hour",sun:[.62,.34,-.74],sunCol:[3.7,1.62,.62],sky:[.22,.2,.43],gnd:[.2,.12,.13],back:[.22,.1,.06],fogSun:[1,.6,.3],fogShade:[.8,.44,.3],fog:.0028,fogH:.03,fogMax:.7,lamp:1.75,lampCol:[1,.56,.2],win:.5,wet:0,snow:0,exp:.88,mask:[0,1,0],steam:.2,leaves:.6,fill:[.095,.07,.15],mist:.03,far:[.07,.44,.82,.74],sht:[.95,.9,1.01],skyT:[1,.985,.88],tone:[.05,1,0]}},Be=p=>p.replace("vec3 tone(vec3 c){","vec3 toneP(vec3 c){").replace("vec2 muv(vec2 p)",`vec3 tone(vec3 c){return pow(toneP(c),vec3(2.2));}
vec2 muv(vec2 p)`),jt=typeof location<"u"&&/[?&]mkshold=1\b/.test(location.search),T=jt?{n:1536,w:96,snap:!1,bias:".0008",f0:.354,f1:.479,cd:170,near:60,far:280}:{n:2048,w:72,snap:!0,bias:".00024",f0:.3,f1:.43,cd:360,near:10,far:470},$e=p=>p.split("1536.").join(T.n+".").split("smoothstep(34.,46.,dist)").join("smoothstep("+(T.w*T.f0).toFixed(1)+","+(T.w*T.f1).toFixed(1)+",dist)").split("length(p-uShC)").join(T.snap?"length(p-uMe.xyz)":"length(p-uShC)").split("s.z-.0008").join("s.z-"+T.bias),Ot=Be($e(Gt)),_t=Be($e(Ct)),Bt=Be(Rt),It=Be($e(Et)),Ht=[["tPlace","place.png",{clamp:1,nomip:1}],["tNoise","noise.png",{}],["tGround","ground.png",{an:1}],["tWall","ground4.png",{an:1}],["tTrim","trim.png",{an:1,noflip:1}],["tMask","mask.png",{clamp:1,nomip:1}],["tSunM","sunmask.png",{clamp:1,nomip:1}],["tWet","ground_wet.png",{clamp:1,nomip:1}],["tPave","pave4.jpg",{an:1,noflip:1}],["tKid","kerbdir.png",{clamp:1,nomip:1,near:1}],["tCon","contact.png",{clamp:1,nomip:1}],["tGloss","ground_gloss.png",{clamp:1,nomip:1}]];function Vt(p,b="clear"){const x=Ut[b],k=(t,o,f)=>{const u=new wt(new Uint8Array([t,o,f,255]),1,1);return u.needsUpdate=!0,u},r=k(255,255,255),z=k(128,128,128),w=k(230,0,40),D=k(0,0,0),l=t=>({value:t}),d=t=>new xe(...t||[0,0,0]),y={uTone:l(d([0,1,0])),uSkyT:l(d([1,1,1])),uPaint:l(0),uFar:l(new fe),uShT:l(d([1,1,1])),uSun:l(d([0,1,0])),uSunCol:l(d()),uSky:l(d()),uGnd:l(d()),uBack:l(d()),uFill:l(d()),uFogSun:l(d()),uFogShade:l(d()),uLampCol:l(d()),uMaskCh:l(d()),uShC:l(d()),uFog:l(0),uFogH:l(.03),uFogMax:l(.9),uLamp:l(0),uWin:l(0),uWet:l(0),uSnow:l(0),uExp:l(1),uTime:l(0),uShOn:l(0),uQ:l(1),uLinOut:l(0),tMask:l(w),tPlace:l(D),tSunM:l(r),tNoise:l(z),tSkyB:l(z),tSky:l(z),tSh:l(r),uShM:l(new tt),tGround:l(z),tTrim:l(z),tWall:l(z),tWet:l(w),tMix:l(w),uStar:l(0),uMist:l(0),uMe:l(new fe(0,-99,0,0)),uWat:l(d([1,1,1])),tGloss:l(z),tCon:l(D),tPave:l(z),tKid:l(z),tTex:l(r),tEm:l(r),tLutE:l(r),uPt:l([new fe(0,-99,0,0),new fe(0,-99,0,0)]),uPtC:l([d(),d()]),uLmp:l(Array.from({length:5},()=>new fe(0,-99,0,0)))},W=(t,o)=>y["u"+t[0].toUpperCase()+t.slice(1)].value.set(o[0],o[1],o[2]);["sunCol","sky","gnd","back","fill","fogSun","fogShade","lampCol"].forEach(t=>W(t,x[t])),W("maskCh",x.mask),y.uSun.value.set(x.sun[0],x.sun[1],x.sun[2]).normalize(),["fog","fogH","fogMax","lamp","win","wet","snow","exp"].forEach(t=>{y["u"+t[0].toUpperCase()+t.slice(1)].value=x[t]}),y.uStar.value=x.lamp>2?1:0,y.uPaint.value=x.far?1:0,y.uFar.value.set(...x.far||[0,0,0,0]),y.uShT.value.set(...x.sht||[1,1,1]),y.uTone.value.set(...x.tone||[0,1,0]),y.uSkyT.value.set(...x.skyT||[1,1,1]),y.uMist.value=x.mist||0,y.uWat.value.set(...x.water||[1,1,1]);const G=(t,o,f)=>new Ge({uniforms:Object.assign({},y,o||{}),vertexShader:Lt,fragmentShader:_t,defines:{...t},...f||{}}),ee=/[?&]mkhq=0\b/.test(location.search)?{}:{HQ:""},j=G({GREY:"",LITE:"",...ee});j.name="mkpage_ground";const q=new Map,te=(t,o)=>{const f=[t.atlas,t.cut,t.dbl,t.city,t.sway].join("|");let u=q.get(f);if(!u){const S=t.atlas!=null&&t.atlas>=0?o[t.atlas]:null,g={TEXGAIN:"1.0",STONE:"0.",GLOSSWET:"",...ee};S&&(g.TEX=""),S&&t.city&&(g.CITY=""),t.cut&&(g.CUT=""),t.sway&&(g.SOFT="",g.SWAY=""),t.dbl&&(g.DOUBLE=""),u=G(g,S?{tTex:l(S)}:null,{side:t.dbl?Oe:lt}),u.name="mkpage_"+f,q.set(f,u)}return u},K=new Ue(new ut(10,48,24),new Ge({uniforms:y,vertexShader:At.replace("gl_Position=p.xyww;","gl_Position=vec4(p.xy,p.w*0.9999,p.w);"),fragmentShader:Bt,side:pt,depthWrite:!0,depthFunc:vt}));K.frustumCulled=!1,K.renderOrder=-10,K.name="mkpage_sky";const ue=new rt;let X=!0;const Y=(t,o)=>ue.loadAsync(p+t).then(f=>(f.minFilter=o.nomip?qe:gt,f.generateMipmaps=!o.nomip,f.wrapS=o.clamp?it:Xe,f.wrapT=o.clamp||o.sky?it:Xe,f.flipY=!(o.clamp||o.noflip),o.an&&(f.anisotropy=8),o.near&&(f.magFilter=je,f.minFilter=je),f.colorSpace=Ve,f.needsUpdate=!0,f)),ce=Promise.all([...Ht.map(([t,o,f])=>Y(o,f).then(u=>{y[t].value=u})),ue.loadAsync(p+"../../newcity-light/look2/lut-day.png").then(t=>{t.flipY=!1,t.magFilter=qe,t.minFilter=qe,t.generateMipmaps=!1,t.colorSpace=Ve,t.needsUpdate=!0,y.tLutE.value=t}),Y("sky_"+b+".jpg",{nomip:1,sky:1}).then(t=>{y.tSky.value=t}),Y("skyb_"+b+".png",{nomip:1,sky:1}).then(t=>{y.tSkyB.value=t})]).then(()=>{X=!0}),B=new nt(1024,512,{minFilter:qe,magFilter:qe,depthBuffer:!1}),I=new ot,O=new at(-1,1,1,-1,0,1);{const t=new _e;t.setAttribute("position",new U(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);const o=new Ue(t,new Ge({uniforms:y,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 vQ; uniform sampler2D tMask,tSunM; uniform vec3 uMaskCh; void main(){ gl_FragColor=vec4(texture2D(tMask,vQ).rgb,dot(texture2D(tSunM,vQ).rgb,uMaskCh)); }"}));o.frustumCulled=!1,I.add(o)}const Q=T.w/2,N=new nt(T.n,T.n,{minFilter:je,magFilter:je}),C=new at(-Q,Q,Q,-Q,T.near,T.far),ne=new xe;y.tSh.value=N.texture;const he=new ot,ke=new dt({depthPacking:xt,side:Oe});let $=!0;const H=new xe(1e9,0,0),oe=new ht,ae=/[?&]mkshadow=0\b/.test(location.search),ye=(t,o)=>{if(y.uTime.value=performance.now()/1e3,X&&y.tMask.value!==w&&y.tSunM.value!==r){X=!1;const f=t.getRenderTarget();t.setRenderTarget(B),t.render(I,O),t.setRenderTarget(f),y.tMix.value=B.texture}if(y.uMe.value.set(o.x,o.y,o.z,0),ae||!he.children.length){y.uShOn.value=0;return}!$&&H.distanceTo(o)<3||($=!1,H.copy(o),re=t,De(t,o))};let re=null;const De=(t,o)=>{const f=y.uSun.value,u=T.w/T.n;if(ne.copy(o),T.snap){const F=Pt(ne,f,u);ne.set(F.x,F.y,F.z)}C.position.copy(ne).addScaledVector(f,T.cd),C.up.set(0,1,0),C.lookAt(ne),C.updateMatrixWorld(),C.matrixWorldInverse.copy(C.matrixWorld).invert(),H.copy(ne),y.uShM.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),y.uShC.value.copy(H);const S=t.getRenderTarget(),g=t.getClearAlpha();t.getClearColor(oe);const M=t.shadowMap.autoUpdate;t.setRenderTarget(N),t.setClearColor(16777215,1),t.clear(),t.render(he,C),t.setRenderTarget(S),t.setClearColor(oe,g),t.shadowMap.autoUpdate=M,y.uShOn.value=1};window.__mkShDirty=()=>{$=!0},window.__mkShTest=async(t,o,f=0)=>{if(!re)return null;const u=T.n,S=T.w/u,g=[];for(const A of[t,o]){g.length&&f&&await new Promise(Se=>setTimeout(Se,f));const E=new xe(A[0],A[1],A[2]);De(re,E);const ge=new Uint8Array(u*u*4);re.readRenderTargetPixels(N,0,0,u,u,ge),g.push({sh:[H.x,H.y,H.z],px:ge})}const M=y.uSun.value,{bx:F,by:P}=ft(M),V=[g[1].sh[0]-g[0].sh[0],g[1].sh[1]-g[0].sh[1],g[1].sh[2]-g[0].sh[2]],ie=(V[0]*F.x+V[1]*F.y+V[2]*F.z)/S,le=(V[0]*P.x+V[1]*P.y+V[2]*P.z)/S,Fe=Math.round(ie),Te=Math.round(le),_=Math.hypot(M.x,M.y,M.z),Ne=(V[0]*M.x+V[1]*M.y+V[2]*M.z)/_/(T.far-T.near),ze=(A,E)=>(A[E+3]+A[E+2]/256+A[E+1]/65536+A[E]/16777216)/256,Ae=.01/(T.far-T.near),We=[],J=[1e9,-1,1e9,-1];let me=0,Z=0,Re=0;const we=g[0].px,se=g[1].px,Ke=new Array(8).fill(0);for(let A=0;A<u;A++)for(let E=0;E<u;E++){const ge=E-Fe,Se=A-Te;if(ge<0||Se<0||ge>=u||Se>=u||Math.hypot(E-u/2,A-u/2)>u*.38)continue;me++;const be=(A*u+E)*4,L=(Se*u+ge)*4,Je=we[be]===255&&we[be+1]===255&&we[be+2]===255&&we[be+3]===255,Ze=se[L]===255&&se[L+1]===255&&se[L+2]===255&&se[L+3]===255;if(Je||Ze){Je!==Ze&&(Z++,Re++);continue}const et=ze(se,L)-ze(we,be)-Ne;Math.abs(et)>Ae&&(Z++,We.length<6&&Z%9e3===1&&We.push([E,A,+(ze(we,be)*(T.far-T.near)).toFixed(4),+(ze(se,L)*(T.far-T.near)).toFixed(4),+(Ne*(T.far-T.near)).toFixed(4)]),J[0]=Math.min(J[0],E),J[1]=Math.max(J[1],E),J[2]=Math.min(J[2],A),J[3]=Math.max(J[3],A),Ke[Math.min(7,Math.floor(Math.log2(Math.abs(et)*(T.far-T.near)*100+1)))]++)}return{texShift:[ie,le],tot:me,bad:Z,pct:+(100*Z/me).toFixed(4),coverageFlips:Re,hist:Ke,smp:We,bb:J,ia:Fe,ib:Te,sunv:[M.x,M.y,M.z],sh:g.map(A=>A.sh)}};let ve=null;fetch(p+"lawn.bin").then(t=>t.arrayBuffer()).then(t=>{ve=new Uint8Array(t)});const pe=(t,o)=>{if(!ve)return!1;const f=Math.floor((t+522)*2),u=Math.floor((o+322)*2);if(f<0||u<0||f>=2048||u>=1024)return!1;const S=u*2048+f;return(ve[S>>3]>>(S&7)&1)===1},de=3e3,Me=[],Ce=[];for(let t=0;t<5;t++){const o=t*1.2566+.3,f=.05+.03*(t%3),u=.1+.05*(t*2%3),S=.022,g=Math.cos(o),M=Math.sin(o),F=g*f,P=M*f,V=F+g*.07,ie=P+M*.07;for(const le of[[F-M*S,0,P+g*S,0],[F+M*S,0,P-g*S,0],[V,u,ie,1]])Me.push(le[0],le[1],le[2]),Ce.push(le[3])}const e=new _e;e.setAttribute("position",new U(new Float32Array(Me),3)),e.setAttribute("aT",new U(new Float32Array(Ce),1));const s=new Ge({uniforms:y,side:Oe,vertexShader:qt,fragmentShader:It}),i=new Ye(e,s,de);i.frustumCulled=!1,i.count=0,i.instanceMatrix.setUsage(Qe),i.name="mkpage_grass";const m=new xe(1e9,0,0);let a=99;const h=(t,o)=>{const f=Math.sin(t*127.1+o*311.7)*43758.5453;return f-Math.floor(f)},v=/[?&]mkgrass=0\b/.test(location.search)?-1:navigator.maxTouchPoints>1?1:2,c=(t,o)=>{if(!ve||v<0){i.visible=!1;return}const f=t.matrixWorld.elements,u=Math.atan2(-f[8],-f[10]);let S=Math.abs(u-a);if(S>Math.PI&&(S=6.2832-S),Math.hypot(t.position.x-m.x,t.position.z-m.z)<.8&&S<.12)return;m.copy(t.position),a=u;const g=v>1?24:17,M=v>1?.5:.55,F=Math.sin(u),P=Math.cos(u),V=Math.cos(Math.min(1.5,Math.atan(Math.tan(t.fov*.00873)*t.aspect)+.3));let ie=0;const le=Math.floor(m.x/M),Fe=Math.floor(m.z/M),Te=Math.ceil(g/M),_=i.instanceMatrix.array;for(let Ne=-Te;Ne<=Te&&ie<de;Ne++)for(let ze=-Te;ze<=Te&&ie<de;ze++){const Ae=le+Ne,We=Fe+ze,J=h(Ae,We),me=(Ae+J)*M,Z=(We+h(We,Ae))*M,Re=me-m.x,we=Z-m.z,se=Math.hypot(Re,we);if(se>g||se>5&&(Re*F+we*P)/se<V||J<se/g*(se/g)*.75||!pe(me,Z))continue;const Ke=o(me,Z);if(Ke==null)continue;const A=!pe(me+.7,Z)||!pe(me-.7,Z)||!pe(me,Z+.7)||!pe(me,Z-.7),E=(A?1.5:.75+.5*J)*Math.min(1,(g-se)/5),ge=J*40,Se=Math.cos(ge)*E,be=Math.sin(ge)*E,L=ie++*16;_[L]=Se,_[L+1]=0,_[L+2]=-be,_[L+3]=0,_[L+4]=0,_[L+5]=E*(A?1.1:.9),_[L+6]=0,_[L+7]=0,_[L+8]=be,_[L+9]=0,_[L+10]=Se,_[L+11]=0,_[L+12]=me,_[L+13]=Ke+.02,_[L+14]=Z,_[L+15]=1}i.count=ie,i.visible=ie>0,i.instanceMatrix.needsUpdate=!0},n=new Ge({uniforms:Object.assign({},y,{uLow:l(1),uRefOn:l(0),uHor:l(.5),uLean:l(1),uRefM:l(new tt),uDome:l(new fe(0,1,0,0)),uDomeS:l(new yt(0,0)),uDeep:l(d([.1,.22,.23])),uRings:l(Array.from({length:8},()=>d()))}),vertexShader:Kt,fragmentShader:Ot.replace("REFMUL","2.0"),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return n.name="mkpage_water",{U:y,ground:j,waterMat:n,matFor:te,sky:K,frame:ye,shadowScene:he,depthMat:ke,loaded:ce,grass:c,grassMesh:i,shadowDirty:()=>{$=!0}}}const Ee={canvas:null,x0:0,z1:0,ppm:2},st=80,Pe=!/[?&]mkold=1\b/.test(location.search),Yt=Number((/[?&]ponddrop=([\d.]+)/.exec(location.search)||[])[1]??.5),ct=Number((/[?&]pondreach=([\d.]+)/.exec(location.search)||[])[1]??.6),He=new Float32Array(256).map((p,b)=>{const x=b/255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});async function Qt(p,b){const x=performance.now(),k=b+"mapkit/",r=await(await fetch(k+"mk_pack.json")).json(),z=await Promise.all(Array.from({length:r.parts||1},(e,s)=>fetch(k+(r.parts?`mk_pack.${s}.bin`:"mk_pack.bin")).then(i=>{if(!i.ok)throw new Error("mapkit pack part "+s+" HTTP "+i.status);return i.arrayBuffer()})));let w;if(z.length===1)w=z[0];else{const e=new Uint8Array(z.reduce((i,m)=>i+m.byteLength,0));let s=0;for(const i of z)e.set(new Uint8Array(i),s),s+=i.byteLength;w=e.buffer}const D=new Ie;D.name="mapkit";const l=await Promise.all(r.atlas.map(e=>new rt().loadAsync(k+e).then(s=>(s.flipY=!1,s.wrapS=s.wrapT=Xe,s.colorSpace=Pe?Ve:bt,s.anisotropy=Pe?8:4,s)))),d=Pe?Vt(k+"page/"):null;d&&await d.loaded;const y=Pe?new Int8Array(await(await fetch(k+"ground_nor.bin")).arrayBuffer()):null;let W=0;const G=new Map,ee=e=>{e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aKind; varying float vKind; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKind = aKind; vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vKind; varying vec3 vWp;
float mkH(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float mkN(vec2 p){ vec2 f = fract(p), i = floor(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mkH(i), mkH(i + vec2(1.0, 0.0)), f.x), mix(mkH(i + vec2(0.0, 1.0)), mkH(i + vec2(1.0, 1.0)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float k = floor(vKind + 0.5); float n1 = mkN(vWp.xz * 0.35), n2 = mkN(vWp.xz * 1.7), n3 = mkN(vWp.xz * 0.06);
  vec3 vc = diffuseColor.rgb;
  if (k > 0.5 && k < 1.5) { vec3 g1 = vec3(0.075, 0.20, 0.035), g2 = vec3(0.13, 0.27, 0.05); diffuseColor.rgb = mix(g1, g2, n1 * 0.7 + n3 * 0.5) * (0.88 + 0.24 * n2); }
  else if (k > 1.5 && k < 2.5) { diffuseColor.rgb = vec3(0.50, 0.41, 0.28) * (0.90 + 0.14 * n2 + 0.08 * n1); }
  else if (k > 2.5 && k < 3.5) { diffuseColor.rgb = vec3(0.34, 0.15, 0.11) * (0.85 + 0.3 * n2); }
  else if (k > 3.5 && k < 4.5) { float l = dot(vc, vec3(0.33)); diffuseColor.rgb = mix(vec3(0.085, 0.088, 0.095), vc * 0.7, 0.18) * (0.9 + 0.2 * n2) + 0.0 * l; }
  else if (k > 11.5) { diffuseColor.rgb = vec3(0.42, 0.38, 0.32) * (0.9 + 0.2 * n2); }
}`)},e.customProgramCacheKey=()=>"mkground1"},j=e=>{e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aFl; varying float vFl;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFl = aFl;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <map_fragment>",`#ifdef USE_MAP
  { vec4 sd = texture2D(map, vMapUv); float ntf = mod(floor(vFl + 0.5), 2.0); bool keep = (vMapUv.x < -10.99 && vMapUv.x > -12.01) || (vMapUv.x > -3.01 && vMapUv.x < -1.99);
    if (ntf > 0.5 && !keep) sd = vec4(1.0); diffuseColor *= sd; }
#endif`)},e.customProgramCacheKey=()=>"mkflag1"},q=(e,s=!1)=>{if(d)return s?d.ground:d.matFor(e,l);const i=s?"g":`${e.atlas}|${e.cut}|${e.dbl}`;let m=G.get(i);return m||(m=new kt({vertexColors:!0,map:s||e.atlas==null||e.atlas<0?null:l[e.atlas],side:e.dbl?Oe:lt,alphaTest:e.cut?.5:0}),m.name=s?"mk_ground":"mk_"+i,s?ee(m):m.map&&j(m),G.set(i,m)),m};let te=0,K=0;const ue=(e,s,i,m,a)=>{const h=new Uint16Array(w,e,s*i),v=new Float32Array(s*i);for(let c=0,n=0;c<v.length;c++,n=n+1===i?0:n+1)v[c]=m[n]+h[c]*a[n]/65535;return v},X=new Map,Y=8;for(const e of r.water??[]){if(!(e.y>.5))continue;const s=new Float32Array(w.slice(e.pos,e.pos+e.n*12)),i=e.idx!=null?e.i32?new Uint32Array(w.slice(e.idx,e.idx+e.ni*4)):new Uint16Array(w.slice(e.idx,e.idx+e.ni*2)):null,m=i?i.length/3:e.n/3;for(let a=0;a<m;a++){const h=i?i[a*3]:a*3,v=i?i[a*3+1]:a*3+1,c=i?i[a*3+2]:a*3+2,n=[s[h*3],s[h*3+2],s[v*3],s[v*3+2],s[c*3],s[c*3+2],e.y],t=Math.min(n[0],n[2],n[4]),o=Math.max(n[0],n[2],n[4]),f=Math.min(n[1],n[3],n[5]),u=Math.max(n[1],n[3],n[5]);for(let S=Math.floor(t/Y);S<=Math.floor(o/Y);S++)for(let g=Math.floor(f/Y);g<=Math.floor(u/Y);g++){const M=S*100003+g;(X.get(M)??X.set(M,[]).get(M)).push(n)}}}const ce=(e,s,i=0)=>{const m=X.get(Math.floor(e/Y)*100003+Math.floor(s/Y));if(!m)return null;for(const a of m){const h=(a[3]-a[5])*(a[0]-a[4])+(a[4]-a[2])*(a[1]-a[5]);if(Math.abs(h)<1e-9)continue;const v=((a[3]-a[5])*(e-a[4])+(a[4]-a[2])*(s-a[5]))/h,c=((a[5]-a[1])*(e-a[4])+(a[0]-a[4])*(s-a[5]))/h,n=1-v-c;if(!(v<0||c<0||n<0)){if(i>0){const t=Math.abs(h),o=Math.hypot(a[4]-a[2],a[5]-a[3])||1,f=Math.hypot(a[0]-a[4],a[1]-a[5])||1,u=Math.hypot(a[2]-a[0],a[3]-a[1])||1;if(v*t/o<i||c*t/f<i||n*t/u<i)continue}return a[6]}}return null},B=(e,s=!1)=>{const i=new _e,m=e.n,a=()=>e.q?ue(e.uv,m,2,e.umn,e.usc):new Float32Array(w,e.uv,m*2),h=e.q?ue(e.pos,m,3,e.pmn,e.psc):s&&X.size?new Float32Array(w,e.pos,m*3).slice():new Float32Array(w,e.pos,m*3);if(s&&Pe&&X.size){const v=e.kind!=null?new Uint8Array(w,e.kind,m):null;for(let c=0;c<m;c++){const n=h[c*3],t=h[c*3+2-1],o=h[c*3+2];let f=ce(n,o);if(f===null&&v&&v[c]===11)for(let u=0;u<8&&f===null;u++)f=ce(n+Math.cos(u*.7854)*ct,o+Math.sin(u*.7854)*ct);f!==null&&t>f-1&&t<f+.3&&(h[c*3+1]=t-Yt)}}if(i.setAttribute("position",new U(h,3)),Pe)return e.uv!=null&&i.setAttribute("uv",new U(a(),2)),e.col!=null&&i.setAttribute("aCol",new U(new Uint8Array(w,e.col,m*4),4,!0)),s?(i.setAttribute("aNor",new U(y.subarray(W*4,(W+m)*4),4,!0)),W+=m,e.kind!=null&&i.setAttribute("aKind",new U(new Float32Array(new Uint8Array(w,e.kind,m)),1))):e.nor!=null&&i.setAttribute("aNor",new U(new Int8Array(w,e.nor,m*4),4,!0)),e.idx!=null&&i.setIndex(new U(e.i32?new Uint32Array(w,e.idx,e.ni):new Uint16Array(w,e.idx,e.ni),1)),i.computeBoundingSphere(),i;if(e.uv!=null&&i.setAttribute("uv",new U(a(),2)),e.col!=null&&!s){const v=new Uint8Array(w,e.col,m*4),c=new Float32Array(m*3);for(let n=0;n<m;n++)c[n*3]=He[v[n*4]],c[n*3+1]=He[v[n*4+1]],c[n*3+2]=He[v[n*4+2]];i.setAttribute("color",new U(c,3))}else if(e.col!=null){const v=new Uint8Array(w,e.col,m*4),c=new Uint8Array(m*3);for(let n=0;n<m;n++)c[n*3]=v[n*4],c[n*3+1]=v[n*4+1],c[n*3+2]=v[n*4+2];i.setAttribute("color",new U(c,3,!0))}if(!s&&e.col!=null){const v=new Uint8Array(w,e.col,m*4),c=new Float32Array(m);for(let n=0;n<m;n++)c[n]=v[n*4+3];i.setAttribute("aFl",new U(c,1))}if(e.nor!=null){const v=new Int8Array(w,e.nor,m*4),c=new Int8Array(m*3);for(let n=0;n<m;n++)c[n*3]=v[n*4],c[n*3+1]=v[n*4+1],c[n*3+2]=v[n*4+2];i.setAttribute("normal",new U(c,3,!0))}if(e.idx!=null&&i.setIndex(new U(e.i32?new Uint32Array(w,e.idx,e.ni):new Uint16Array(w,e.idx,e.ni),1)),e.nor==null&&i.computeVertexNormals(),s&&e.kind!=null){const v=new Uint8Array(w,e.kind,m);i.setAttribute("aKind",new U(new Float32Array(v),1));const c=i.getAttribute("normal");for(let n=0;n<m;n++)if(v[n]>=1&&v[n]<=4){const t=c.getX(n)*.15,o=c.getY(n)*.15+.85,f=c.getZ(n)*.15,u=Math.hypot(t,o,f)||1;c.setXYZ(n,t/u,o/u,f/u)}}return i.computeBoundingSphere(),i},I=(e,s=!1)=>{const i=new Ue(B(e,s),q(e,s));return i.matrixAutoUpdate=!1,i.receiveShadow=!d,i.castShadow=!s&&!d,i.frustumCulled=!0,K++,i},O=new Ie;O.name="mk_ground";for(const e of r.ground){const s=I(e,!0);s.castShadow=!1,O.add(s),te+=(e.ni??0)/3}if(d&&r.water)for(const e of r.water){const s=new _e;s.setAttribute("position",new U(new Float32Array(w.slice(e.pos,e.pos+e.n*12)),3)),e.idx!=null&&s.setIndex(new U(e.i32?new Uint32Array(w.slice(e.idx,e.idx+e.ni*4)):new Uint16Array(w.slice(e.idx,e.idx+e.ni*2)),1)),s.computeBoundingSphere();const i=new Ue(s,d.waterMat);i.matrixAutoUpdate=!1,i.frustumCulled=!0,i.renderOrder=1,i.name="mk_water",O.add(i)}D.add(O);const Q=r.tiles.map(e=>{const s=c=>{const n=new Ie;return c.forEach(t=>n.add(I(t))),n.visible=!1,D.add(n),n},i=s(e.far),m=s(e.mid),a=s(e.near),h=c=>c.reduce((n,t)=>n+(t.ni??0)/3,0),v=[];if(d)for(const c of[m,a])for(const n of c.children){const t=new Ue(n.geometry,d.depthMat);t.matrixAutoUpdate=!1,t.frustumCulled=!0,t.visible=!1,t.userData.grp=c,d.shadowScene.add(t),v.push(t)}return{t:e,far:i,mid:m,near:a,st:-1,tris:[h(e.far),h(e.mid),h(e.near)],sh:v}}),N=new Float32Array(w,r.items.off,r.items.n*19),C=new Map,ne=!/[?&]props=0\b/.test(location.search),he=/./;for(let e=0;e<r.items.n;e++){const s=N[e*19],i=r.models[s],m=N[e*19+1];if(i.kind===0){ne&&m<0&&he.test(i.name)&&N[e*19+17]>-4e3&&(C.get(s)??C.set(s,[]).get(s)).push(e);continue}i.kind===1&&(m<0||!r.tiles[m].near.length||(C.get(s)??C.set(s,[]).get(s)).push(e))}const ke=[];C.forEach((e,s)=>{const i=r.models[s],m=i.lods.map(h=>h.map(v=>{const c=new Ye(B(v),q(v),i.kind===0?e.length:Math.min(e.length,600));return c.count=0,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,c.instanceMatrix.setUsage(Qe),D.add(c),K++,c})),a=m.map(h=>h.map(v=>{if(!d)return v;const c=new Ye(v.geometry,d.depthMat,v.instanceMatrix.count);return c.count=0,c.frustumCulled=!1,c.instanceMatrix.setUsage(Qe),d.shadowScene.add(c),c}));ke.push({mi:s,rows:e,ims:m,sh:a,shN:[0,0]})}),p.add(D),d&&(p.add(d.sky,d.grassMesh),window.__mkpage=d),zt({x0:r.raster.x0,z0:r.raster.z0,cell:r.raster.cell,w:r.raster.w,h:r.raster.h,height:new Float32Array(w,r.raster.height,r.raster.w*r.raster.h),blocked:new Uint8Array(w,r.raster.blocked,r.raster.w*r.raster.h),spawn:r.spawn.p});{const e=performance.now(),s=Tt(r.raster.x0,r.raster.z0,r.raster.x0+r.raster.w*r.raster.cell,r.raster.z0+r.raster.h*r.raster.cell,1),i=new Map;for(let m=0;m<r.items.n;m++){const a=N[m*19],h=r.models[a],v=m*19+3;if(!(h.kind===1||h.kind===0&&h.r>6&&h.r<60&&!h.nature&&!/footbridge|bed|plaza|bandstand|tower/.test(h.name))||N[v+14]<-4e3)continue;let c=i.get(a);if(c===void 0){const n=h.lods[h.lods.length-1],t=[];for(const o of n){if(o.sway)continue;const f=o.q?ue(o.pos,o.n,3,o.pmn,o.psc):new Float32Array(w,o.pos,o.n*3),u=o.idx!=null?o.i32?new Uint32Array(w,o.idx,o.ni):new Uint16Array(w,o.idx,o.ni):null;t.push({P:f,I:u,nTri:u?u.length/3:o.n/3})}c=t.length?Wt(t):null,i.set(a,c)}c&&Nt(s,c,N,v)}Ft(s),window.__roofMs=Math.round(performance.now()-e)}{const[e,s,i,m]=r.world.rect,a=Ee.ppm,h=document.createElement("canvas");h.width=Math.ceil((s-e)*a),h.height=Math.ceil((m-i)*a);const v=h.getContext("2d");v.fillStyle="#23262c",v.fillRect(0,0,h.width,h.height),v.lineJoin="round",v.lineWidth=.7;const c={1:"#3f7a3a",2:"#b6a58a",3:"#8a4a3a",4:"#4a4d55"};for(const o of r.ground){const f=new Float32Array(w,o.pos,o.n*3),u=o.kind!=null?new Uint8Array(w,o.kind,o.n):null,S=o.col!=null?new Uint8Array(w,o.col,o.n*4):null,g=o.idx!=null?o.i32?new Uint32Array(w,o.idx,o.ni):new Uint16Array(w,o.idx,o.ni):null,M=g?g.length:o.n;for(let F=0;F<M;F+=3){const P=g?g[F]:F,V=g?g[F+1]:F+1,ie=g?g[F+2]:F+2,le=u?u[P]:0,Fe=c[le]??(le>=12?"#6b6154":S?`rgb(${S[P*4]},${S[P*4+1]},${S[P*4+2]})`:"#555");v.fillStyle=Fe,v.strokeStyle=Fe,v.beginPath(),v.moveTo((f[P*3]-e)*a,(m-f[P*3+2])*a),v.lineTo((f[V*3]-e)*a,(m-f[V*3+2])*a),v.lineTo((f[ie*3]-e)*a,(m-f[ie*3+2])*a),v.closePath(),v.fill(),v.stroke()}}const n=r.raster,t=new Uint8Array(w,n.blocked,n.w*n.h);v.fillStyle="rgba(60,56,64,0.85)";for(let o=0;o<n.h;o++)for(let f=0;f<n.w;f++)t[o*n.w+f]&&v.fillRect((n.x0+f*n.cell-e)*a,(m-(n.z0+(o+1)*n.cell))*a,n.cell*a+.5,n.cell*a+.5);Ee.canvas=h,Ee.x0=e,Ee.z1=m}const $=new xe(1e9,0,0),H=+(new URLSearchParams(location.search).get("mknear")??38),oe=+(new URLSearchParams(location.search).get("mkmid")??130);let ae=0;const ye=+(new URLSearchParams(location.search).get("proplod")??-1),re=e=>{var m;const s=e.position;if(s.distanceToSquared($)<2.25)return;$.copy(s);let i=0;for(const a of O.children)i+=(((m=a.geometry.index)==null?void 0:m.count)??0)/3;for(const a of Q){const h=Math.max(0,Math.abs(a.t.x-s.x)-st/2),v=Math.max(0,Math.abs(a.t.z-s.z)-st/2),c=Math.hypot(h,v),n=c<H*(a.st===2?1.12:1)&&a.t.near.length?2:c<oe*(a.st>=1?1.06:1)&&a.t.mid.length?1:0;if(n!==a.st&&(a.far.visible=n===0,a.mid.visible=n===1,a.near.visible=n===2,a.st=n),d)for(const t of a.sh){const o=t.userData.grp.visible&&c<70;o!==t.visible&&(t.visible=o,d.shadowDirty())}i+=a.tris[n===2?2:n===1?1:0]||0}for(const a of ke){const h=r.models[a.mi],v=Math.min(h.made?90:60,(3.5+h.r*2.7)*(h.made?2.2:1))*(h.st4?1.8:1),c=[0,0],n=h.kind===0,t=n?Math.max(h.far,60):1e9;for(const o of a.rows){const f=N[o*19+1];if(!n&&Q[f].st!==2)continue;const u=o*19+3;let S=Math.hypot(N[u+12]-s.x,N[u+14]-s.z),g;if(n){const M=Math.hypot(N[u],N[u+1],N[u+2]),F=N[u+13]+h.cy*N[u+5]-s.y;S=Math.max(0,Math.sqrt(S*S+F*F)-h.r*M*.8);const P=h.soft&&h.r>1.6?.12:/^(bench|lamp|fence_p|pigeon|person|item_)/.test(h.name)?.22:0;g=ye>=0?ye:(h.lods[0][0].t??1e9)<=600||S<v*(1+P*.5)?0:1}else g=S<v?0:1;if(!(S>t||c[g]>=(n?a.rows.length:600))){for(const M of a.ims[g])M.instanceMatrix.array.set(N.subarray(u,u+16),c[g]*16);if(d)for(const M of a.sh[g]){const F=M.instanceMatrix.array,P=c[g]*16;F.set(N.subarray(u,u+16),P),F[P+3]=0,F[P+7]=0,F[P+11]=0,F[P+15]=1}c[g]++}}d&&a.sh.forEach((o,f)=>{for(const u of o)u.count!==c[f]&&d.shadowDirty(),u.count=c[f],u.instanceMatrix.needsUpdate=!0}),a.ims.forEach((o,f)=>o.forEach(u=>{u.count=c[f],u.instanceMatrix.needsUpdate=!0,i+=(h.lods[f][0].t??0)*c[f]}))}ae=i},De=p.onBeforeRender,ve=new xe,pe=new xe;let de=!1;p.onBeforeRender=function(e,s,i,...m){if(De.call(this,e,s,i,...m),re(i),d&&!de){de=!0;const a=e.render.bind(e);e.render=(h,v)=>{if(h===p&&!v.userData.mkSkip){v.getWorldDirection(pe),ve.copy(v.position).addScaledVector(pe.setY(0).normalize(),8),ve.y=v.position.y-3;const c=window.__mkFocus;c&&ve.set(c[0],c[1],c[2]),d.frame(e,ve),d.grass(v,(n,t)=>ce(n,t)!==null?null:St(n,t))}a(h,v)}}};const Me={dayLm:{value:null},dayK:{value:1},lmK:{value:1},day:{value:1},glowK:{value:1},detail:{value:1},cam:{value:new xe},hero:{value:new xe(0,-99,0)},tgt:{value:[new fe,new fe,new fe]},ahead:{value:[new fe,new fe,new fe]}},Ce={loadMs:Math.round(performance.now()-x),packMB:+(w.byteLength/1048576).toFixed(1),tiles:r.tiles.length,models:r.models.length,items:r.items.n};return window.__mk={man:{patches:r.patches,from:r.from,made:r.made},stats:Ce,tris:()=>ae,states:()=>Q.map(e=>e.st),group:D,items:()=>N,models:r.models,tiles:r.tiles,ground:O},{group:D,meshes:K,tris:Math.round(te),areas:{grass:[],water:[],ftWater:[]},u:Me,stats:Ce,update(e){re(e)}}}const Zt=Object.freeze(Object.defineProperty({__proto__:null,MAPKIT_ON:Mt,MK_MINI:Ee,loadMapkit:Qt},Symbol.toStringTag,{value:"Module"}));export{Mt as M,Ee as a,Qt as l,Zt as m,Jt as r};
