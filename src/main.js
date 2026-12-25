import {FS} from './scene.js'
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=+(Q.get('h')||1920)
let NS=+(Q.get('n')||12);window.setN=n=>{NS=n};
const cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});g.getExtension('EXT_color_buffer_float');g.getExtension('OES_texture_float_linear');g.getExtension('EXT_float_blend')
const {sin,cos,exp,max,min,PI,sqrt,abs,floor}=Math,clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)}
const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}'
function prog(fs){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(p,x)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return{p,u}}
const rt=(w,h,f=g.RGBA16F)=>{w=max(1,w|0);h=max(1,h|0);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,f,w,h);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const b=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,b,w,h}}
const P2='#version 300 es\nprecision highp float;uniform sampler2D a,b;uniform vec2 px;uniform float k,s;out vec4 o;'
const cl=prog(P2+'void main(){vec3 c=texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb;if(!(c.r+c.g+c.b<1e6))c=vec3(0.);o=vec4(min(max(c,0.),vec3(60.))*k,1.);}'),
dn=prog(P2+'void main(){vec2 u=gl_FragCoord.xy*px*2.;vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=texture(a,u+(vec2(x,y)-.5)*px).rgb*((x==0||x==1)?3.:1.)*((y==0||y==1)?3.:1.);o=vec4(c/64.,1.);}'),
up=prog(P2+'void main(){vec2 u=gl_FragCoord.xy*px;vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(a,u+vec2(x,y)*px*1.0).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(texture(b,u).rgb+c/16.*k,1.);}'),
fin=prog(P2+`float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 u=gl_FragCoord.xy*px,c=u-.5;float r=dot(c,c);vec2 e=c*r*.006;vec3 x=vec3(texture(a,u+e).r,texture(a,u).g,texture(a,u-e).b);x=mix(x,texture(b,u).rgb/5.,.13);x*=k*(1.-.75*r);float l=dot(x,vec3(.2126,.7152,.0722));x=max(mix(vec3(l),x,1.10),0.);x=aces(x);x=mix(x,x*x*(3.-2.*x),.25);x=pow(x,vec3(1./2.2));x+=(h(gl_FragCoord.xy+s)-.5)*.016;o=vec4(x,1.);}`)

const one=rt(W,H),acc=rt(W,H,g.RGBA32F),ML=7,Dn=[],Up=[];for(let i=1;i<=ML;i++){Dn.push(rt(W>>i,H>>i));Up.push(rt(W>>i,H>>i))}
g.bindVertexArray(g.createVertexArray());const P=prog(FS)
const use=(q,t)=>{g.useProgram(q.p);g.bindFramebuffer(g.FRAMEBUFFER,t?t.b:null);g.viewport(0,0,t?t.w:W,t?t.h:H)},tex=(q,n,i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(q.u[n],i)},tri=()=>g.drawArrays(g.TRIANGLES,0,3)
const TL=await (await fetch('time.json')).json(),L=TL.L,by=Object.fromEntries(L.map(l=>[l.k,l])),END=TL.END;window.END=END
const AT=new Image;await new Promise(r=>{AT.onload=r;AT.src='glyphs.png'});const GL=await (await fetch('glyphs.json')).json()

const tc=document.createElement('canvas');tc.width=1024;tc.height=1024;const x=tc.getContext('2d',{willReadFrequently:false}),TX=g.createTexture();g.bindTexture(g.TEXTURE_2D,TX);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,1024,1024);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)
const put=(c,X,Y,h,sq=1,ww)=>{const q=GL.map[c];if(!q)return;const w=ww?min(ww,q[2]*h/GL.h):q[2]*h/GL.h;x.drawImage(AT,q[0],q[1],q[2],GL.h,X-w/2,Y-h*sq/2,w,h*sq)}
const line=(s,cx,cy,h,sp=1)=>{let w=0;for(const c of s)w+=(GL.map[c]?.[2]||20)*h/GL.h*sp;let X=cx-w/2;for(const c of s){const q=(GL.map[c]?.[2]||20)*h/GL.h*sp;put(c,X+q/2,cy,h);X+=q}}
const BOARD=[[0,'WELCOME'],['10','          '],['11','12/5/2026'],['20','PRICE'],['21','€1,234.50'],['30','TODAY'],['31','THURSDAY'],['40','THURSDAY']].map(([k,s])=>[k?by[k].a:0,s])
const FL='0123456789/€,.ADEHMORSTUWY';let texT=-1
function board(t){const i=BOARD.findLastIndex(b=>t>=b[0]),s=BOARD[i][1],p=i?BOARD[i-1][1]:s,d=t-BOARD[i][0];const kk=floor(t*30);if(kk===texT)return;texT=kk;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,1024,1024);x.globalCompositeOperation='lighter'
 line('98%',512,128,250,1.0);line('INVITE',300,384,165,1.0);line('ONLY',765,384,165,1.0)
 const n=10,cw=100,a=s.padStart(floor((n+s.length)/2)).padEnd(n),b=p.padStart(floor((n+p.length)/2)).padEnd(n);x.globalCompositeOperation='source-over'
 for(let j=0;j<n;j++){const X=512+(j-4.5)*cw+((n-s.length)%2?cw/2:0),Y=768;x.fillStyle='rgb(38,0,0)';x.fillRect(X-46,Y-215,92,430);const st=.05*j,q=(d-st)/.42;let c=a[j],sq=1;if(q<0)c=b[j];else if(q<1){const f=floor(q*6);c=f>=5?a[j]:FL[(j*7+f*5+i*3)%FL.length];sq=abs(cos((q*6%1)*PI))*.9+.1}x.globalCompositeOperation='lighter';put(c,X,Y,300,sq,84);x.globalCompositeOperation='source-over'}
 g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,TX);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,tc);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false)}
const mouth=(w,t)=>{for(const l of L)if(l.w===w&&t>=l.a&&t<l.b){const i=(t-l.a)*60,k=floor(i);return mix(l.e[k]||0,l.e[k+1]||0,i-k)}return 0}
const blink=(t,s)=>{const p=((t*.31+s)%1+1)%1*3.2;return p<.16?sin(p/.16*PI):0},wob=(t,f,s)=>sin(t*f+s)*.6+sin(t*f*1.73+s*2.1)*.4,talk=(w,t)=>{for(const l of L)if(l.w===w&&t>=l.a-.1&&t<l.b+.1)return 1;return 0}
const on=(k,t,a=0,b=0)=>ss(by[k].a-.12+a,by[k].a+.10+a,t)*(1-ss(by[k].b+b,by[k].b+.25+b,t))

const A=k=>by[k].a,B=k=>by[k].b
const CUT=[[0,2,0],[A('02')-.06,0,0],[A('10')-.12,1,0],[A('11')-.18,0,0],[A('12')-.14,1,0],[A('13')-.12,0,0],[A('20')-.22,1,1],[A('21')-.18,0,1],[A('22')-.14,1,1],[A('23')-.16,0,1],[B('23')-.10,1,1],[A('30')-.18,1,2],[A('31')-.16,0,2],[A('32')-.14,1,2],[A('33')-.12,0,2],[A('40')-.10,0,3],[A('41')-.05,2,3],[END,2,3]]
const seg=t=>max(0,CUT.findLastIndex(c=>t>=c[0]));window.CUT=CUT
function scene(t){const i=seg(t),[a,view,who]=CUT[i],b=CUT[min(i+1,CUT.length-1)][0],u=t-a,k=clamp(u/max(b-a,.3)),U={}

 const am=mouth('a',t);U.AH=[.05*wob(t,.7,1)+(who===3?0:.0),-.03+.05*am*sin(t*9)+.02*wob(t,1.1,4),.05*wob(t,.9,2)+.10*on('13',t)-.09*on('33',t),.004*sin(t*2.6)];U.AF=[am,.3+.7*on('13',t)+.6*on('33',t),max(blink(t,.13),0),.0]
 const pt=on('11',t)+on('31',t)+on('33',t)*.0+on('13',t);U.AB=[0,clamp(pt)*.95+.05*sin(t*7)*clamp(pt),clamp(on('21',t)+on('23',t))*.9,.004*wob(t,.8,6)]

 const cry=view===2&&who===0?1:0,fin=view===2&&who===3?1:0
 const G=[['u',.2],['f',.55],['s',.8]].map(([w,s],n)=>{const m=mouth(w,t),tk=talk(w,t),sob=cry*abs(sin(t*8.5+n*2));return{H:[.06*wob(t,1.1,n*3)+.05*tk*sin(t*5+n),.02*wob(t,1.4,n)+.05*m+cry*(-.10+.10*sob)*1,.05*wob(t,.9,n*5)+.06*tk*sin(t*3.3),.004*sin(t*3+n)+.012*sob],F:[max(m,cry*(.45+.35*sob),fin*.0),.1+.3*tk+cry*.45+fin*.3,max(blink(t,s),cry*.35),cry],B:[0,.35+fin*.5-cry*1.3,cry*1.35,0]}})
 let O=[0,0,who,who],e
 if(view===1&&who===0){e=on('12',t,0,.5);G[0].F[1]=mix(G[0].F[1],1.6,e);G[0].B[1]=mix(.4,-.7,e);O[0]=e*.95;O[1]=e*.95;G[0].F[2]*=1-e}
 if(view===1&&who===1){const j=on('22',t,0,.1);G[1].F[1]=mix(G[1].F[1],1.1,j);G[1].B[1]=mix(.5,1.1,j);O[0]=O[1]=j*(.85+.15*sin(t*12));G[1].B[3]=.035*j*abs(sin(t*7));G[1].H[1]-=.08*j
  if(t>=B('23')-.11){const f=t-B('23')+.10;G[1].F[1]=1.7;G[1].F[0]=.55*ss(0,.15,f);G[1].F[2]=ss(.28,.42,f);G[1].B[1]=-.8;O[0]=O[1]=ss(0,.12,f);G[1].H[2]=-.7*ss(.30,.62,f);G[1].B[3]=-1.15*ss(.36,.80,f)**1.5;G[1].H[1]=-.35*ss(.25,.55,f)}}
 if(view===1&&who===2){const q=on('32',t,0,.3);O[0]=on('30',t)*(.85+.12*sin(t*13));G[2].H[2]+=.20*q;G[2].F[1]=mix(G[2].F[1],.9,q);G[2].B[1]=mix(.9,.1,q)}
 if(fin)G.forEach((q,n)=>{q.B[1]=n?1.1:1.5;q.H[1]=n?-.02:-.07;q.H[2]=.09*sin(t*3.2+n*1.9);q.F[1]=n?.5:1.0;q.F[0]=n?.16:.42;q.F[2]=max(q.F[2],n?0:.22)})
 G.forEach((q,n)=>{U['H'+n]=q.H;U['F'+n]=q.F;U['B'+n]=q.B});U.O=O

 let cam,la,fov=.60,ap=.010,fd;const hx=.012*wob(t,.9,3),hy=.010*wob(t,1.1,8)
 if(view===2){const z=fin?mix(-2.15,-1.75,k):mix(-1.95,-1.55,ss(0,1,k));cam=[.10*sin(t*.4)+hx,1.40+hy,z-.55];la=[0,1.27,1];fov=.70;fd=3.3+(-1.75-z)}
 else if(view===1){const c=who===0?1:who===1?-1:1,z=on('12',t,0,.5)*.16+on('22',t)*.10;cam=[.16*c+hx,1.50+hy,-.86+.10*k+z];la=[.0,1.455,.95];if(who===1&&t>=B('23')-.11)la[1]-=.10*ss(.4,.8,t-B('23'));fov=.60;fd=1.68-.10*k-z;ap=.016}
 else{const big=who===3;const c=[-.05,.05,-.04,0][who];const wide=t<A('10')-.13;if(wide){const q=ss(0,1,k);cam=[mix(-.45,.0,q)+hx,mix(2.10,1.50,q)+hy,mix(1.35,2.75,q)];la=[0,mix(2.22,1.52,q),-.7];fov=.62;fd=mix(2.5,3.3,q);ap=.010}else if(big){cam=[hx,1.55+hy,mix(2.35,3.05,k)];la=[0,mix(1.52,1.44,k),-.62];fov=.64;fd=mix(2.95,3.65,k)}else{cam=[c+hx,1.46+hy,mix(2.86,2.70,k)];la=[0,1.262,-.45];fov=.655;fd=3.29-.16*k;ap=.009}}
 return{view,U,cam,la,fov,ap,fd,roll:.010*wob(t,.6,2)}}
const HV=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r}
window.frame=(t,i=0,fps=30,shutter=.45)=>{board(t);const base=seg(t);g.bindFramebuffer(g.FRAMEBUFFER,acc.b);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT)
 for(let k=0;k<NS;k++){let tt=t+((k+HV(k+1,5))/NS-.5)*shutter/fps;if(tt<0||seg(tt)!==base)tt=t;const s=scene(tt),q=P;use(q,one);tex(q,'TX',3,TX);const f=(n,v)=>{const u=q.u[n];if(!u)return;Array.isArray(v)?g['uniform'+v.length+'f'](u,...v):g.uniform1f(u,v)}
  f('R',[W,H]);f('T',tt);f('J',[HV(k+1,2)-.5,HV(k+1,3)-.5,HV(k+1,7),HV(k+1,11)]);f('K',[HV(k+1,2),HV(k+1,3),HV(k+1,5),i%97]);f('cP',s.cam);f('cL',s.la);f('cF',s.fov);f('cRoll',s.roll);f('cD',s.fd);f('cA',s.ap);g.uniform1i(q.u.VIEW,s.view);for(const n in s.U)f(n,s.U[n])
  g.disable(g.BLEND);g.enable(g.SCISSOR_TEST);const m=12;for(let b=0;b<m;b++){g.scissor(0,H*b/m|0,W,(H*(b+1)/m|0)-(H*b/m|0));tri();g.flush()}g.disable(g.SCISSOR_TEST)
  use(cl,acc);tex(cl,'a',0,one.t);g.uniform1f(cl.u.k,1/NS);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);tri();g.disable(g.BLEND)}
 let src=acc;for(let l=0;l<ML;l++){use(dn,Dn[l]);tex(dn,'a',0,src.t);g.uniform2f(dn.u.px,1/src.w,1/src.h);tri();src=Dn[l]}
 for(let l=ML-2;l>=0;l--){use(up,Up[l]);tex(up,'a',0,src.t);tex(up,'b',1,Dn[l].t);g.uniform2f(up.u.px,1/Up[l].w,1/Up[l].h);g.uniform1f(up.u.k,.85);tri();src=Up[l]}
 use(fin,null);tex(fin,'a',0,acc.t);tex(fin,'b',1,src.t);g.uniform2f(fin.u.px,1/W,1/H);g.uniform1f(fin.u.k,1.55);g.uniform1f(fin.u.s,i%97);tri();g.finish();return true}
window.ready=true
