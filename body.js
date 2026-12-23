/* Interactive 3D muscle body: small WebGL renderer, no dependencies.
   const b=Body3D(canvas,{onPick(muscle){},parent(m){}}); b.paint({chest:[r,g,b]}); b.select('chest'); b.turn(angle) */
window.Body3D=function(cv,opt={}){
  const B=window.BODY,bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
  const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl||!B)return null;
  const q=new Int16Array(bin(B.v)),f=new Uint16Array(bin(B.f)),l=new Uint8Array(bin(B.l)),ed=new Uint8Array(bin(B.e)),par=opt.parent||(m=>m),n=l.length;
  const P=new Float32Array(n*6),L=new Uint8Array(n*2),F=new Uint16Array(f.length);
  for(let i=0;i<n;i++){const x=q[i*3]/1000,y=q[i*3+1]/1000-8.7,z=q[i*3+2]/1000;P.set([x,y,z],i*3);P.set([-x,y,z],(n+i)*3);L[i]=L[n+i]=l[i]}
  const N=new Float32Array(P.length);
  for(let i=0;i<f.length;i+=3){const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const k of[a,b,c]){N[k]+=nx;N[k+1]+=ny;N[k+2]+=nz}}
  for(let i=0;i<n;i++){const k=i*3;if(P[k]<1e-4)N[k]=0;const m=Math.hypot(N[k],N[k+1],N[k+2])||1;N[k]/=m;N[k+1]/=m;N[k+2]/=m;N.set([-N[k],N[k+1],N[k+2]],(n+i)*3)}
  // orientation sign, so lighting is right whichever way the triangles wind
  let s=0;for(let i=0;i<n;i++)s+=N[i*3+2]*P[i*3+2];if(s<0)for(let i=0;i<N.length;i++)N[i]=-N[i];
  const C=new Float32Array(n*6),mk=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
  const pr=gl.createProgram();
  gl.attachShader(pr,mk(gl.VERTEX_SHADER,`attribute vec3 p,n,c;attribute float e;varying float E;uniform vec4 r;uniform vec4 v;varying vec3 N,K;void main(){vec3 a=vec3(p.x*r.x+p.z*r.y,p.y,-p.x*r.y+p.z*r.x),b=vec3(n.x*r.x+n.z*r.y,n.y,-n.x*r.y+n.z*r.x);
    N=vec3(b.x,b.y*r.z-b.z*r.w,b.y*r.w+b.z*r.z);a=vec3(a.x,a.y*r.z-a.z*r.w,a.y*r.w+a.z*r.z);float w=1.-a.z*.018;K=c;E=e;gl_Position=vec4(a.x*v.x+v.z*w,a.y*v.y+v.w*w,-a.z*.05,w);}`));
  gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 N,K;varying float E;void main(){vec3 n=normalize(N);float k=max(dot(n,normalize(vec3(-.5,.65,.75))),0.),b=max(dot(n,normalize(vec3(.9,.1,.25))),0.),s=pow(max(dot(n,normalize(vec3(-.3,.45,1.))),0.),26.),e=pow(1.-max(n.z,0.),2.5);
    gl_FragColor=vec4(K*(.42+.62*k+.16*b)+s*.13-e*.16*K,1.);gl_FragColor.rgb*=mix(.56,1.,smoothstep(.12,.36,E));}`));
  gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
  const F2=new Uint16Array(f.length*2);F2.set(f);for(let i=0;i<f.length;i+=3)F2.set([f[i]+n,f[i+2]+n,f[i+1]+n],f.length+i);
  const buf=(d,name,u,sz=3)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,u||gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,sz,gl.FLOAT,false,0,0);return b};
  buf(P,'p');buf(N,'n');{const Q=new Float32Array(n*2);for(let i=0;i<n;i++)Q[i]=Q[n+i]=ed[i]/255;buf(Q,'e',0,1)}const cb=buf(C,'c',gl.DYNAMIC_DRAW);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,F2,gl.STATIC_DRAW);
  const uR=gl.getUniformLocation(pr,'r'),uV=gl.getUniformLocation(pr,'v');
  let yaw=opt.yaw??-.35,tilt=.06,goal=null,vel=0,sel='',cols={},raf=0,sx=.1,sy=.1,Z=1,cx=0,cy=0,zg=null;
  const MAX=6,lim=()=>{Z=Math.min(MAX,Math.max(1,Z));const a=(Z-1)*.62,b=(Z-1)*.94;cx=Math.min(a,Math.max(-a,cx));cy=Math.min(b,Math.max(-b,cy));cv.style.touchAction=Z>1.02?'none':'pan-y';if(opt.onZoom)opt.onZoom(Z)};
  // keep the point under the fingers still while the scale changes
  const zoomAt=(z,px,py)=>{z=Math.min(MAX,Math.max(1,z));const k=z/Z;cx=px-(px-cx)*k;cy=py-(py-cy)*k;Z=z;lim();kick()},clip=(x,y)=>{const b=cv.getBoundingClientRect();return [(x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2]};
  function colour(){for(let i=0;i<n*2;i++){const m=B.m[L[i]];let c=cols[m]||cols[par(m)]||(m==='skin'?[.80,.83,.87]:[.70,.74,.80]);if(sel){if(m===sel||par(m)===sel)c=opt.hot||[1,.42,.10];else c=c.map(x=>x*.6+.34)};C.set(c,i*3)}
    for(let k=0;k<2;k++){const T=C.slice(),D=new Uint8Array(n*2).fill(1);for(let i=0;i<F2.length;i+=3)for(let j=0;j<3;j++){const a=F2[i+j],b=F2[i+(j+1)%3];if(L[a]!==L[b]){D[a]++;for(let h=0;h<3;h++)T[a*3+h]+=C[b*3+h]}}for(let i=0;i<n*2;i++)for(let h=0;h<3;h++)C[i*3+h]=T[i*3+h]/D[i]}
    gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.bufferData(gl.ARRAY_BUFFER,C,gl.DYNAMIC_DRAW);kick()}
  function draw(){raf=0;if(!cv.isConnected)return;
    if(goal!=null){const d=goal-yaw;if(Math.abs(d)<.01){yaw=goal;goal=null}else yaw+=d*.16}else if(!drag&&Math.abs(vel)>.001){yaw+=vel;vel*=.93}else if(!drag)vel=0;
    const r=Math.min(devicePixelRatio||1,3),w=cv.clientWidth*r|0,h=cv.clientHeight*r|0;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    gl.viewport(0,0,w,h);sy=1/9.5;sx=sy*h/w;if(sx*5.1>1){sy/=sx*5.1;sx=1/5.1}
    if(zg){const d=zg.z-Z;if(Math.abs(d)<.01*zg.z){zoomAt(zg.z,zg.x,zg.y);zg=null}else zoomAt(Z+d*.2,zg.x,zg.y)}sx*=Z;sy*=Z;
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform4f(uR,Math.cos(yaw),Math.sin(yaw),Math.cos(tilt),Math.sin(tilt));gl.uniform4f(uV,sx,sy,cx,cy);
    gl.drawElements(gl.TRIANGLES,F2.length,gl.UNSIGNED_SHORT,0);if(goal!=null||vel||zg)kick()}
  const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  function pick(ex,ey,exact){const b=cv.getBoundingClientRect(),px=((ex-b.left)/b.width*2-1),py=(1-(ey-b.top)/b.height*2);const c=Math.cos(yaw),s=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt),X=new Float32Array(n*2),Y=new Float32Array(n*2),Z=new Float32Array(n*2);
    for(let i=0;i<n*2;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],a=x*c+z*s,zz=-x*s+z*c,yy=y*ct-zz*st,z2=y*st+zz*ct,w=1-z2*.018;X[i]=a*sx/w+cx;Y[i]=yy*sy/w+cy;Z[i]=z2}
    const at=(px,py)=>{let best=-1e9,hit=null;for(let i=0;i<F2.length;i+=3){const a=F2[i],b2=F2[i+1],d=F2[i+2],e1=(X[b2]-X[a])*(py-Y[a])-(Y[b2]-Y[a])*(px-X[a]),e2=(X[d]-X[b2])*(py-Y[b2])-(Y[d]-Y[b2])*(px-X[b2]),e3=(X[a]-X[d])*(py-Y[d])-(Y[a]-Y[d])*(px-X[d]);if(Math.abs(e1+e2+e3)>1e-9&&((e1>=0&&e2>=0&&e3>=0)||(e1<=0&&e2<=0&&e3<=0))){const z=(Z[a]+Z[b2]+Z[d])/3;if(z>best){best=z;hit=B.m[L[a]]}}}
    return hit==='skin'?'':hit};
    // forgiving taps: if you just miss, take the closest muscle
    let h=at(px,py);if(h||exact)return h;for(const R of[8,16,24])for(let a=0;a<8;a++){h=at(px+Math.cos(a*.785)*R*2/b.width,py+Math.sin(a*.785)*R*2/b.height);if(h)return h}return null}
  let drag=null,two=null,last=null;const pts=new Map();
  cv.style.touchAction='pan-y';
  const span=()=>{const [a,b]=[...pts.values()];return {d:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
  cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});vel=0;goal=null;zg=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}
    if(opt.zoom&&pts.size===2){drag=null;two=span()}else if(pts.size===1)drag={x:e.clientX,y:e.clientY,l:e.clientX,t:e.clientY,m:0}});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;
    if(two&&pts.size===2){const n=span(),[x,y]=clip(n.x,n.y),[ox,oy]=clip(two.x,two.y);cx+=x-ox;cy+=y-oy;zoomAt(Z*n.d/two.d,x,y);two=n;return}
    if(!drag)return;const d=e.clientX-drag.l,v=e.clientY-drag.t;drag.l=e.clientX;drag.t=e.clientY;drag.m+=Math.abs(d)+(Z>1.02?Math.abs(v):0);
    // zoomed in: sideways still turns the body, up and down moves along it
    if(Z>1.02){cy-=v/cv.clientHeight*2;lim()}vel=d*.011/Math.sqrt(Z);yaw+=vel;kick()});
  const end=(e,cancel)=>{pts.delete(e.pointerId);if(two){if(pts.size<2)two=null;drag=null;vel=0;return}
    const g=drag;drag=null;if(cancel||!g){kick();return}if(g.m<6&&Math.abs(e.clientY-g.y)<8){vel=0;const now=performance.now();
      if(opt.zoom&&last&&now-last.t<320&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<30){last=null;const [x,y]=clip(e.clientX,e.clientY);zg={z:Z>1.5?1:3,x,y};kick();return}
      last={t:now,x:e.clientX,y:e.clientY};const m=pick(e.clientX,e.clientY);if(opt.onPick)opt.onPick(m)}else kick()};
  cv.addEventListener('pointerup',e=>end(e));cv.addEventListener('pointercancel',e=>end(e,true));
  if(opt.zoom){cv.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});cv.addEventListener('touchmove',e=>{if(e.touches.length>1||Z>1.02)e.preventDefault()},{passive:false});
    for(const t of['gesturestart','gesturechange'])cv.addEventListener(t,e=>e.preventDefault());
    cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const [x,y]=clip(e.clientX,e.clientY);zoomAt(Z*Math.exp(-e.deltaY*.01),x,y)},{passive:false})}
  new ResizeObserver(kick).observe(cv);colour();
  return {paint(c){cols=c;colour()},select(m){sel=m||'';colour()},turn(a){const t=Math.PI*2;goal=a+Math.round((yaw-a)/t)*t;kick()},pick,zoom(k){const z=k?Math.min(MAX,Math.max(1,(zg?zg.z:Z)*k)):1;zg={z,x:0,y:k>1&&Z<1.05?.35:0};kick()},get z(){return Z},get yaw(){return yaw}};
};
