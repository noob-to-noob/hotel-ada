export const FS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform vec2 R;uniform vec4 J,K;uniform float T;uniform vec3 cP,cL;uniform float cF,cRoll,cD,cA;
uniform int VIEW;uniform vec4 AH,AF,AB,H0,F0,B0,H1,F1,B1,H2,F2,B2;uniform vec4 O;uniform sampler2D TX;
out vec4 o;
#define PI 3.14159265
#define S(a,b,x) smoothstep(a,b,x)
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float cap2(vec3 p,vec3 a,vec3 b,float r0,float r1){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r0,r1,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e);return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float tor(vec3 p,float R_,float r){return length(vec2(length(p.xz)-R_,p.y))-r;}
void U(inout vec2 a,float d,float m){if(d<a.x)a=vec2(d,m);}

vec3 hd(vec3 p,float y0,vec4 h){p.y-=y0+h.w;p.xz=r2(h.x)*p.xz;p.yz=r2(h.y)*p.yz;p.xy=r2(h.z)*p.xy;return p;}
const vec3 AP=vec3(0.,0.,-.62);

vec2 ada(vec3 p){vec2 r=vec2(1e5,0.);float b=length(p-vec3(0.,1.42,.05))-.78;if(b>.25)return vec2(b,3.);
 vec3 q=hd(p,1.46,AH);
 float f=ell(q-vec3(0.,.165,0.),vec3(.150,.178,.150));f=smin(f,ell(q-vec3(0.,.075,.035),vec3(.098,.075,.100)),.06);
 float mo=AF.x;vec3 j=q-vec3(0.,.064-.018*mo,.112);j.y-=j.x*j.x*9.;float slot=box(j,vec3(.030+.006*mo,.0035+.021*mo,.05),.004);f=smax(f,-slot,.006);
 f=max(f,-(abs(length(q.xy-vec2(0.,.055))-.078)-.0012)*step(q.y,.055)*step(0.,q.z)-step(.055,q.y)*9.-step(q.z,0.)*9.);
 U(r,f,4.);U(r,box(q-vec3(0.,.06,.03),vec3(.06,.045,.07),.02),14.);
 vec3 e=vec3(abs(q.x)-.063,q.y-.188,q.z-.112);U(r,length(e)-.043,7.);
 vec3 t=e-vec3(0.,0.,.012);U(r,length(vec2(length(t.xy)-.0485,t.z))-.0060,3.);
 float lid=max(length(e)-.0475,-(e.y-mix(.036,-.040,AF.z)+.10*abs(e.x)));U(r,lid,3.);
 vec3 bw=vec3(abs(q.x)-.064,q.y-.262-.018*AF.y,q.z-.132);bw.xy=r2(-.16)*bw.xy;bw.y+=bw.x*bw.x*7.;U(r,box(bw,vec3(.036,.0055,.006),.005),3.);
 U(r,ell(q-vec3(0.,.135,.150),vec3(.013,.024,.016)),4.);

 vec3 hq=q-vec3(0.,.215,-.028);float hr=ell(hq,vec3(.172,.165,.160));float w=sin(atan(hq.x,hq.y+.02)*15.+hq.z*18.)*.0045;hr=smax(hr+w,-(q.z-.052+.45*max(q.y-.23,0.)*0.-.20*max(q.y-.20,0.)),.02);U(r,hr,8.);
 vec3 bn=q-vec3(0.,.395,-.045);float bu=ell(bn,vec3(.078,.066,.078))+.004*sin(atan(bn.x,bn.z)*3.+bn.y*70.);U(r,bu,8.);
 vec3 g=q-vec3(0.,.395,.040);g.xy=r2(T*.9)*g.xy;float an=atan(g.y,g.x),gr=length(g.xy);float gd=max(gr-.040-.007*S(-.25,.25,sin(an*10.)),abs(g.z)-.007);gd=max(gd,-(gr-.013));U(r,gd,3.);
 vec3 er=vec3(abs(q.x)-.155,q.y-.135,q.z-.01);U(r,length(er)-.017,3.);U(r,cyl(er.yxz,.030,.007,.003),3.);

 float ny=p.y-1.445-AH.w*.5;U(r,max(length(p.xz)-.047-.007*cos(ny*190.),abs(ny)-.075),3.);
 float an2=atan(p.x,p.z);vec3 c=p-vec3(0.,1.372,0.);float cr=length(c.xz);U(r,length(vec2(cr-.095-.012*sin(an2*17.),c.y+.35*(cr-.09)-.010*sin(an2*17.)))-.013,6.);
 float to=ell(p-vec3(0.,1.20,0.),vec3(.190,.205,.128));to=smin(to,cap2(p,vec3(0.,1.05,0.),vec3(0.,.70,0.),.115,.24),.07);U(r,to,5.);
 U(r,length(p-vec3(0.,1.318,.108))-.020,3.);for(int i=0;i<3;i++)U(r,length(p-vec3(0.,1.255-.062*float(i),.130-.004*float(i)))-.0095,3.);

 for(int s=0;s<2;s++){float sg=s==0?1.:-1.;float l=s==0?AB.y:AB.z;vec3 sh=vec3(sg*.190,1.305,.0),ha=mix(vec3(sg*.235,1.115,.42),vec3(sg*.40,1.52,.30),l),el=mix(vec3(sg*.325,1.075,.10),vec3(sg*.42,1.20,.16),l);
  U(r,length((p-sh)/vec3(1.,1.12,1.))-.088,5.);U(r,cap2(p,sh,el,.056,.036),5.);U(r,length(p-el)-.040,3.);U(r,cap2(p,el,ha,.030,.021),3.);U(r,length(p-mix(el,ha,.86))-.031,6.);
  vec3 hp=p-ha;U(r,length(hp)-.030,4.);for(int k=0;k<3;k++){float a=(float(k)-1.)*.42;vec3 dr=l>.5?normalize(vec3(sg*.25+a,.95,.15)):normalize(vec3(a,-.12,1.));U(r,cap(hp,dr*.02,dr*.070,.0105),4.);}}

 vec3 ky=p-vec3(0.,1.27,-.20);ky.xy=r2(T*1.3)*ky.xy;U(r,cap(ky,vec3(0.,0.,.08),vec3(0.,0.,-.06),.014),3.);vec3 kb=vec3(abs(ky.x)-.115,ky.y,ky.z+.06);U(r,length(vec2(length(kb.xy/vec2(1.25,1.))-.072,kb.z))-.016,3.);
 return r;}

vec2 guest(vec3 p,int who,vec4 H,vec4 F,vec4 B){vec2 r=vec2(1e5,0.);p.y-=B.w;p.x-=B.x;float b=length((p-vec3(0.,1.32,0.))/vec3(1.,1.15,1.))-.80;if(b>.25)return vec2(b,9.);
 vec3 q=hd(p,1.42,H);vec3 hs=who==0?vec3(.158,.190,.155):who==1?vec3(.138,.200,.145):vec3(.160,.176,.152);
 float f=ell(q-vec3(0.,.185,0.),hs);float jw=who==0?.115:who==1?.080:.090;f=smin(f,ell(q-vec3(0.,.080,.030),vec3(jw,.070,.100)),.07);
 vec3 ck=vec3(abs(q.x)-.082,q.y-.120,q.z-.092);f=smin(f,length(ck)-.040,.05);
 float mo=F.x,sm=B.y;vec3 m=q-vec3(0.,.070-.012*mo,.130);m.y-=sm*m.x*m.x*7.;float cut=ell(m,vec3(.048-.010*mo+.012*abs(sm),.0050+.036*mo,.052));f=smax(f,-cut,.012);
 vec3 er=vec3(abs(q.x)-hs.x+.004,q.y-.170,q.z+.005);f=smin(f,ell(er,vec3(.020,.038,.028)),.015);
 vec3 no=q-vec3(0.,.140,.155);float ns=who==0?ell(no,vec3(.030,.030,.036)):who==1?cap2(no,vec3(0.,.030,-.01),vec3(0.,-.008,.040),.013,.022):ell(no,vec3(.019,.018,.024));f=smin(f,ns,.020);
 U(r,f,9.);U(r,ell(q-vec3(0.,.070,.040),vec3(.07,.05,.075)),14.);
 if(mo>.10)U(r,box(m-vec3(0.,.024*mo+.004,-.012),vec3(.030,.008,.010),.005),10.5);
 U(r,ell(m-vec3(0.,-.030*mo-.006,-.020),vec3(.026,.012,.026)),18.);
 vec3 e=vec3(abs(q.x)-.056,q.y-.205,q.z-.112);float wd=1.+.16*max(F.y,0.);U(r,ell(e,vec3(.040,.046*wd,.040)),10.);
 float lid=max(ell(e,vec3(.0435,.0495*wd,.0435)),-(e.y-mix(.030*wd,-.040,F.z)));U(r,lid,9.);
 vec3 bw=vec3(abs(q.x)-.058,q.y-.272-.030*F.y,q.z-.128);bw.xy=r2(.12-.45*B.z)*bw.xy;bw.y+=bw.x*bw.x*6.;U(r,box(bw,vec3(.038,who==2?.0065:.0105,.010),.008),who==0?13.:21.);

 if(F.w>0.){for(int i=0;i<3;i++){float ph=fract(T*1.1+float(i)*.333);vec3 d=vec3(abs(q.x)-.078-.05*ph,q.y-.165+.16*ph*ph+.02*ph,q.z-.135-.07*ph);U(r,(length(d*vec3(1.,.72,1.))-.014*F.w*(1.-.4*ph)),22.);}}
 if(who==0){
  vec3 h=q-vec3(0.,.300,-.008);float bo=max(ell(h,vec3(.168,.155,.165)),-h.y);U(r,bo-.004,11.);float br=length(vec2(max(length(h.xz)-.205,0.),h.y+.004-.35*pow(max(abs(h.x)-.10,0.),1.6)))-.010;U(r,br,11.);U(r,max(abs(length(h.xz)-.169)-.004,abs(h.y-.020)-.016),18.);
  vec3 u=vec3(abs(q.x),q.y-.106-.010*mo,q.z-.150);u.y+=u.x*.45-.6*max(u.x-.07,0.);float mu=ell(u-vec3(.040,0.,0.),vec3(.056,.020,.024))+.0022*sin(u.x*260.+u.y*90.);U(r,mu,13.);
  vec3 mg=q-vec3(.056,.205,.152);U(r,length(vec2(length(mg.xy)-.046,mg.z))-.0042,3.);
 }else if(who==1){
  vec3 h=q-vec3(-.025,.345,-.010);h.xy=r2(-.22)*h.xy;U(r,ell(h,vec3(.205,.058,.190))+.0015*sin(atan(h.x,h.z)*26.),18.);U(r,cap(h,vec3(0.,.05,0.),vec3(0.,.085,0.),.007),18.);
  U(r,smax(ell(q-vec3(0.,.215,-.030),vec3(.150,.165,.145)),q.z-.030,.02),21.);
  vec3 u=vec3(abs(q.x),q.y-.104-.008*mo,q.z-.158);float cu=length(vec2(length(u.xy-vec2(.074,.020))-.019,u.z+.012))-.0048;cu=max(cu,-(u.y+.004)*step(u.x,.074)-step(.074,u.x));U(r,min(cap2(u,vec3(.004,0.,0.),vec3(.074,.001,-.012),.0085,.005),cu),21.);
 }else{
  vec3 h=q-vec3(0.,.235,-.030);float hr=ell(h,vec3(.182,.172,.165))+.0025*sin(h.x*150.);hr=smax(hr,-(ell(q-vec3(0.,.150,.130),vec3(.142,.165,.13))),.02);U(r,hr,21.);U(r,ell(q-vec3(0.,.400,-.100),vec3(.088,.078,.085))+.003*sin(q.y*120.+atan(q.x,q.z+.1)*3.),21.);
  vec3 fl=q-vec3(.150,.300,.055);fl.xz=r2(-.9)*fl.xz;float a=atan(fl.y,fl.x),rr=length(fl.xy);float pe=max(rr-.052-.010*cos(a*6.),abs(fl.z-.35*rr)-.008);U(r,pe*.8,18.);U(r,length(fl-vec3(0.,0.,.010))-.014,3.);
  vec3 eg=vec3(abs(q.x)-.168,q.y-.090,q.z);U(r,length(vec2(length(eg.xy)-.030,eg.z))-.005,3.);
  if(e.x>0.)U(r,cap(vec3(abs(q.x),q.yz),vec3(.088,.222,.128),vec3(.112,.240,.112),.004),21.);
 }

 U(r,cap2(p,vec3(0.,1.32,-.01),vec3(0.,1.44,.0),.066,.055),9.);
 float bd=ell(p-vec3(0.,1.12,0.),vec3(who==0?.265:who==1?.200:.195,.245,who==0?.200:.150));if(who==2)bd=smin(bd,cap2(p,vec3(0.,.98,0.),vec3(0.,.30,0.),.15,.36)+.010*sin(atan(p.x,p.z)*11.)*S(.9,.3,p.y),.08);else{bd=smin(bd,cap2(p,vec3(0.,.98,0.),vec3(0.,.80,0.),who==0?.24:.16,.19),.10);vec3 lg=vec3(abs(p.x)-.095,p.y,p.z);U(r,cap2(lg,vec3(0.,.80,0.),vec3(.01,.12,0.),.105,.070),11.);U(r,ell(lg-vec3(.012,.045,.055),vec3(.062,.050,.125)),14.);}float bm=who==0?12.:who==1?12.5:23.;U(r,bd,bm);
 if(who==0){vec3 c=vec3(abs(p.x),p.y-1.30,p.z-.120);c.xy=r2(.55)*c.xy;U(r,box(c-vec3(.050,-.03,.0),vec3(.030,.085,.018),.012),12.);U(r,ell(p-vec3(0.,1.20,.190),vec3(.030,.09,.016)),18.);U(r,ell(p-vec3(0.,1.24,.150),vec3(.066,.10,.040)),6.);}
 if(who==1){vec3 c=p-vec3(0.,1.352,.005);c.yz=r2(.18)*c.yz;U(r,tor(c,.080,.032)+.003*sin(atan(c.x,c.z)*14.),18.);U(r,cap2(p,vec3(.05,1.33,.105),vec3(.075,1.16,.165),.030,.040),18.);}
 if(who==2){vec3 c=p-vec3(0.,1.325,.0);float a=atan(c.x,c.z);U(r,length(vec2(length(c.xz)-.150-.014*sin(a*13.),c.y+.02*sin(a*13.)))-.022,6.);}
 for(int s=0;s<2;s++){float sg=s==0?1.:-1.;float l=s==0?O.x:O.y;if(who!=int(O.z+.5))l=.0;float sw=who==0?.245:.185;vec3 sh=vec3(sg*sw,1.27,0.),el=mix(vec3(sg*(sw+.085),1.03,.05),vec3(sg*(sw+.14),1.10,.12),l),ha=mix(vec3(sg*(sw+.03),.98,.24),vec3(sg*(sw+.10),1.42,.26),l);
  float am=who==0?12.:who==1?12.5:9.;U(r,cap2(p,sh,el,who==0?.075:.055,.045),who==2?23.:am);U(r,cap2(p,el,ha,.043,.030),am);U(r,length(p-ha)-.041,9.);for(int k=0;k<4;k++){float a=(float(k)-1.5)*.36;vec3 dr=normalize(vec3(a+sg*.1,mix(-.3,1.,l),mix(1.,.25,l)));U(r,cap(p-ha,dr*.02,dr*.078,.0125),9.);}}
 return r;}
vec2 map(vec3 p){vec2 r=vec2(1e5,0.);
 if(VIEW==0){U(r,p.y,15.);

  float w=p.z+1.36;vec2 c=vec2(.250,.200),q=p.xy-vec2(0.,1.36);vec2 id=clamp(floor(q/c+.5),vec2(-5.,-2.),vec2(5.,2.)),l=q-id*c;float ce=box(vec3(l,p.z+1.28),vec3(.108,.083,.14),.012);w=min(w,1e5);float wl=max(p.z+1.27,-ce);wl=max(wl,-(p.z+1.42));U(r,wl,2.);
  if(p.z<-1.1){float k=h1(id+3.);if(k>.35){vec3 kp=vec3(l-vec2(.02*(k-.6),-.012),p.z+1.31);kp.xy=r2((k-.7)*.6)*kp.xy;U(r,length(vec2(length(kp.xy-vec2(0.,.034))-.017,kp.z))-.0048,3.);U(r,cap(kp,vec3(0.,.018,0.),vec3(0.,-.042,0.),.0046),3.);U(r,box(kp-vec3(.011,-.034,0.),vec3(.011,.009,.003),.002),3.);U(r,ell(kp-vec3(-.004,-.058,.004),vec3(.017,.024,.005)),18.);}}

  vec3 s=p-vec3(0.,2.255,-1.16);U(r,box(s,vec3(.56,.215,.030),.03),16.);U(r,max(box(s,vec3(.60,.255,.045),.05),-box(s-vec3(0,0,.04),vec3(.565,.22,.05),.03)),3.);

  vec3 a=vec3(abs(p.x)-.86,p.y-1.95,p.z+.95);U(r,length(a)-.095,20.);U(r,cyl(a-vec3(0.,.10,0.),.045,.018,.006),3.);U(r,cap(a,vec3(0.,.1,0.),vec3(0.,1.2,0.),.008),3.);
  {vec2 z=ada(p-AP);if(z.x<r.x)r=z;}
 }else{U(r,p.y,15.);
  float bk=6.4-p.z;U(r,bk,1.);U(r,2.9-abs(p.x),1.);
  vec3 a=vec3(abs(p.x)-1.55,p.y,p.z-4.3);U(r,cyl(a-vec3(0.,1.6,0.),.17+.012*cos(atan(a.x,a.z)*14.),1.6,.02),24.);U(r,box(a-vec3(0.,.12,0.),vec3(.26,.12,.26),.03),24.);U(r,box(a-vec3(0.,3.1,0.),vec3(.27,.12,.27),.04),3.);
  vec3 w=vec3(p.x-clamp(floor(p.x/1.45+.5),-1.,1.)*1.45,p.y-1.7,p.z-6.36);float ar=max(length(vec2(w.x,max(w.y-.55,0.)))-.52,abs(w.z)-.05);ar=max(ar,-(w.y+1.0));U(r,ar,19.);U(r,max(min(abs(w.x)-.014,abs(fract(w.y*2.)-.5)*.5-.012),max(length(vec2(w.x,max(w.y-.55,0.)))-.52,abs(w.z+.05)-.02)),3.);

  vec3 l=p-vec3(0.,2.72,3.6);U(r,tor(l,.52,.018),3.);float an=atan(l.x,l.z),kk=floor(an/(PI/4.)+.5)*PI/4.;vec3 lb=l;lb.xz=r2(-kk)*lb.xz;lb.z-=.52;U(r,length(lb-vec3(0.,.07,0.))-.055,20.);U(r,cap(l,vec3(0.),vec3(0.,1.5,0.),.012),3.);

  vec3 t=vec3(abs(p.x)-1.15,p.y,p.z-2.75);U(r,cyl(t-vec3(0.,.25,0.),.17+.12*(t.y-.25),.25,.02),3.);float ta=atan(t.x,t.z),tk=floor(ta/(PI/4.5)+.5)*PI/4.5;vec3 tl=t-vec3(0.,.55,0.);tl.xz=r2(-tk)*tl.xz;tl.y-=.95*sqrt(max(tl.z,0.)+.001)-1.25*tl.z*tl.z;U(r,max(max(abs(tl.x)-.055*S(.62,.2,tl.z),abs(tl.y)-.006),max(-tl.z,tl.z-.62))*.45,25.);
  if(VIEW==1){int wh=int(O.w+.5);vec3 g=p-vec3(0.,0.,.95);g.xz=-g.xz;vec2 z=wh==0?guest(g,0,H0,F0,B0):wh==1?guest(g,1,H1,F1,B1):guest(g,2,H2,F2,B2);if(z.x<r.x)r=z;}
  else{
   vec3 g=p-vec3(-.46,0.,1.16);g.xz=-g.xz;vec2 z=guest(g,0,H0,F0,B0);if(z.x<r.x)r=z;g=p-vec3(.44,.02,1.16);g.xz=-g.xz;z=guest(g,1,H1,F1,B1);if(z.x<r.x)r=z;g=p-vec3(0.,-.06,.86);g.xz=-g.xz;z=guest(g,2,H2,F2,B2);if(z.x<r.x)r=z;
   vec3 c=vec3(abs(p.x)-.74,p.y,p.z-.42);U(r,cyl(c-vec3(0.,.50,0.),.022,.50,.005),3.);U(r,length(c-vec3(0.,1.03,0.))-.045,3.);float x=clamp(p.x,-.74,.74);U(r,length(vec2(p.y-.93+.16*(1.-pow(x/.74,2.)),p.z-.42))-.026,27.);
   vec3 s=p-vec3(0.,.80,.36);U(r,box(s,vec3(.36,.105,.012),.02),16.);U(r,box(s-vec3(0.,0.,.012),vec3(.385,.128,.012),.03),3.);}
 }
 if(VIEW<2){
  float ct=box(p-vec3(0.,1.045,.02),vec3(1.7,.030,.36),.018);U(r,ct,2.);U(r,box(p-vec3(0.,.50,.0),vec3(1.62,.52,.30),.02),2.);U(r,box(p-vec3(0.,.995,.02),vec3(1.68,.010,.345),.006),3.);
  if(VIEW==0){vec3 b=p-vec3(0.,.800,.315);U(r,box(b,vec3(.455,.135,.018),.02),17.);U(r,max(box(b,vec3(.490,.170,.03),.04),-box(b-vec3(0,0,.03),vec3(.460,.140,.04),.02)),3.);
   vec3 e=p-vec3(-.50,1.075,.17);U(r,max(length(e)-.062,-e.y),3.);U(r,cyl(e,.075,.010,.004),2.);U(r,length(e-vec3(0.,.070,0.))-.012,3.);
   vec3 k=p-vec3(.56,1.075,.05);U(r,cyl(k,.075,.012,.005),3.);U(r,cap(k,vec3(0.),vec3(0.,.25,0.),.010),3.);vec3 kl=k-vec3(0.,.27,.05);kl.yz=r2(.25)*kl.yz;U(r,max(length(vec3(max(abs(kl.x)-.075,0.),kl.yz))-.062,-(kl.y+.008)),25.);U(r,cap(k,vec3(-.06,.262,.05),vec3(.06,.262,.05),.016),20.);}}
 return r;}
vec3 nor(vec3 p,float e){vec2 k=vec2(1.,-1.);return normalize(k.xyy*map(p+k.xyy*e).x+k.yyx*map(p+k.yyx*e).x+k.yxy*map(p+k.yxy*e).x+k.xxx*map(p+k.xxx*e).x);}
float tr(vec3 ro,vec3 rd,float mx,int n,out float m){float t=.004;m=-1.;for(int i=0;i<n;i++){vec2 h=map(ro+rd*t);if(h.x<.0006*(1.+t)){m=h.y;return t;}t+=h.x*.82;if(t>mx)break;}return 1e4;}
float sha(vec3 ro,vec3 rd,float mx){float t=.012;for(int i=0;i<34;i++){float h=map(ro+rd*t).x;if(h<.0010)return 0.;t+=clamp(h*.9,.008,.35);if(t>mx)break;}return 1.;}
vec3 env(vec3 d){if(VIEW==0){vec3 c=mix(vec3(.10,.055,.035),vec3(.30,.17,.09),S(-.5,.9,d.y));vec2 w=vec2(atan(d.x,d.z),d.y);c+=vec3(.55,.75,1.2)*1.6*S(.13,.09,abs(abs(w.x)-.5)-.16)*S(.55,.45,abs(d.y-.15));c+=vec3(1.4,.85,.4)*3.*S(.93,.985,dot(d,normalize(vec3(-.55,.65,.55))));return c;}
 vec3 c=mix(vec3(.09,.05,.035),vec3(.28,.18,.11),S(-.5,.9,d.y));c+=vec3(1.5,.95,.5)*3.*S(.92,.98,dot(d,normalize(vec3(.5,.6,-.6))));c+=vec3(1.1,.45,.6)*.6*S(.8,1.,dot(d,vec3(0.,.3,-.95)));return c;}
struct M{vec3 a;float r,m;vec3 e;float s;};
vec3 eyeC(vec3 p,vec4 H,vec4 B,vec3 pos,float look){vec3 g=p-pos;g.xz=-g.xz;g.y-=B.w;g.x-=B.x;vec3 q=hd(g,1.42,H);vec3 e=vec3(abs(q.x)-.056,q.y-.205,q.z-.112);float sx=sign(q.x);vec2 u=vec2(e.x*sx-look,e.y-.004);float d=length(u);vec3 c=vec3(.93,.92,.90);c=mix(c,vec3(.20,.11,.05),S(.0215,.0195,d));c=mix(c,vec3(.01),S(.0125,.0110,d));c=mix(c,vec3(1.),S(.0055,.004,length(u-vec2(-.007,.009))));return c;}
M mat(float id,vec3 p,vec3 n){M m=M(vec3(.5),.6,0.,vec3(0.),0.);
 if(id<1.5){float s=S(.35,.65,vn(vec3(p.xy*vec2(5.,5.),1.)));m.a=mix(vec3(.17,.075,.060),vec3(.21,.095,.070),s);m.a*=p.y<1.05?.7:1.;m.r=.7;}
 else if(id<2.5){float g=vn(vec3(p.x*2.2,p.y*26.,p.z*26.)),g2=vn(vec3(p.x*9.,p.y*110.,p.z*110.));m.a=mix(vec3(.16,.058,.022),vec3(.34,.145,.055),g*.75+g2*.25);m.r=.26;}
 else if(id<3.5){m.a=vec3(.95,.64,.27)*(.88+.18*vn(p*34.));m.r=.20+.12*vn(p*60.);m.m=1.;}
 else if(id<4.5){m.a=vec3(.90,.84,.78);m.r=.16;vec3 q=hd(p-AP,1.46,AH);float ch=length(vec2(abs(q.x)-.088,q.y-.118));if(q.z>.04&&VIEW==0)m.a=mix(m.a,vec3(.92,.42,.36),.75*S(.030,.018,ch));if(q.z>.09&&abs(q.x)<.05)m.a=mix(m.a,vec3(.72,.10,.10),S(.013+.02*AF.x,.010+.02*AF.x,abs(q.y-.064+.018*AF.x-q.x*q.x*9.))*S(.042,.037,abs(q.x)));m.s=.25;}
 else if(id<5.5){float v=vn(p*90.);m.a=vec3(.020,.150,.165)*(.75+.5*v);m.r=.85;m.s=-1.;}
 else if(id<6.5){m.a=vec3(.86,.83,.76);m.r=.8;m.s=.3;}
 else if(id<7.5){vec3 q=hd(p-AP,1.46,AH);vec3 e=vec3(q.x-sign(q.x)*.063-AB.w,q.y-.188,0.);float d=length(e.xy);m.a=vec3(.02);m.r=.05;float ir=S(.031,.028,d)*S(.0125,.0145,d);m.e=mix(vec3(.20,.62,1.)*.35,vec3(.35,.85,1.)*3.4,ir)*(.75+.25*cos(atan(e.y,e.x)*12.+T*3.));}
 else if(id<8.5){m.a=vec3(.90,.36,.15)*(.75+.4*vn(p*vec3(60.,20.,60.)));m.r=.30;m.m=.85;}
 else if(id<9.5){m.a=vec3(.86,.53,.39);m.r=.46;m.s=.55;}
 else if(id<10.2){m.r=.07;vec3 e0=eyeC(p,H0,B0,VIEW==1?vec3(0,0,.95):vec3(-.46,0.,1.16),0.),e1=eyeC(p,H1,B1,VIEW==1?vec3(0,0,.95):vec3(.44,.02,1.16),0.),e2=eyeC(p,H2,B2,VIEW==1?vec3(0,0,.95):vec3(0.,-.06,.86),0.);if(VIEW==1){int w=int(O.w+.5);m.a=w==0?e0:w==1?e1:e2;}else m.a=p.x<-.22?e0:p.x>.22?e1:e2;}
 else if(id<10.7){m.a=vec3(.95,.93,.88);m.r=.2;}
 else if(id<11.5){m.a=vec3(.022,.020,.024);m.r=.62;m.s=-.6;}
 else if(id<12.2){vec2 w=p.xy*62.;float t=step(.5,fract(w.x*.5+w.y*.5))*.5+step(.5,fract(w.x*.5-w.y*.5))*.5;m.a=mix(vec3(.17,.115,.065),vec3(.30,.215,.125),t);float ln=min(abs(fract(p.x*9.)-.5),abs(fract(p.y*9.)-.5));m.a=mix(m.a,vec3(.42,.13,.07),S(.035,.02,ln)*.6);m.r=.9;}
 else if(id<12.7){m.a=mix(vec3(.88,.86,.80),vec3(.035,.055,.16),step(.5,fract(p.y*17.)));m.r=.85;m.s=.2;}
 else if(id<13.5){m.a=vec3(.62,.60,.57);m.r=.7;}
 else if(id<14.5){m.a=vec3(.10,.012,.014);m.r=.4;if(VIEW==0){m.a=vec3(.02);m.e=vec3(1.,.48,.12)*1.5*AF.x;}}
 else if(id<15.5){vec2 c=floor(p.xz*1.6);float k=mod(c.x+c.y,2.);float v=vn(vec3(p.xz*3.,2.)+2.*vn(vec3(p.xz*7.,1.)));m.a=mix(vec3(.05,.035,.035),vec3(.62,.55,.46),k)*(.75+.4*v);m.r=.10;}
 else if(id<16.5){vec2 u;float a;if(VIEW==0){vec3 s=p-vec3(0.,2.255,-1.16);u=vec2(s.x/1.12+.5,s.y/.43+.5);a=texture(TX,vec2(u.x,u.y*.25+.75)).r;m.a=vec3(.035,.012,.014);m.e=(vec3(1.,.16,.10)*5.*S(.35,.7,a)+vec3(1.,.10,.08)*.9*a)*step(0.,s.z);}else{vec3 s=p-vec3(0.,.80,.36);u=vec2(-s.x/.72+.5,s.y/.21+.5);u.x=1.-u.x;a=texture(TX,vec2(1.-u.x,u.y*.25+.5)).r;m.a=mix(vec3(.30,.012,.016),vec3(.95,.80,.50),S(.35,.6,a)*step(s.z,0.));}m.r=.35;}
 else if(id<17.5){vec3 b=p-vec3(0.,.800,.315);vec2 u=vec2(b.x/.91+.5,b.y/.27+.5);float a=texture(TX,vec2(u.x,u.y*.5)).r;float sp=S(.012,.004,abs(u.y-.5));float n1=step(.5,1.);m.a=mix(vec3(.022,.021,.024),vec3(.97,.90,.72),S(.35,.6,a));m.e=vec3(1.,.82,.50)*.55*S(.35,.6,a);m.a*=1.-.8*sp;m.e*=1.-.8*sp;m.r=.38;}
 else if(id<18.5){m.a=vec3(.62,.035,.040);m.r=.6;m.s=.2;}
 else if(id<19.5){float sn=0.;for(int i=0;i<3;i++){float f=float(i);vec2 q=p.xy*(5.+4.*f)+vec2(.35*sin(T*.7+f*2.),T*(1.1+.4*f));vec2 c=floor(q);vec2 z=fract(q)-.5-.3*(vec2(h1(c+f),h1(c+f+9.))-.5);sn+=S(.11,.03,length(z))*step(.55,h1(c+f*3.));}m.a=vec3(0.);m.e=mix(vec3(.10,.17,.42),vec3(.30,.40,.75),S(.8,2.8,p.y))*1.1+sn*vec3(.9,.95,1.1)*.85;}
 else if(id<20.5){m.a=vec3(1.);m.e=vec3(1.,.70,.36)*5.5;}
 else if(id<21.5){m.a=vec3(.030,.016,.012);m.r=.38;m.s=-.4;}
 else if(id<22.5){m.a=vec3(.45,.70,.95);m.r=.04;m.e=vec3(.15,.28,.42);}
 else if(id<23.5){vec2 g=fract(p.xy*11.+vec2(.5*floor(p.y*11.),0.))-.5;m.a=mix(vec3(.93,.55,.06),vec3(.96,.93,.84),S(.17,.14,length(g)));m.r=.75;m.s=.2;}
 else if(id<24.5){float v=vn(p*vec3(5.,2.,5.)+3.*vn(p*4.));m.a=mix(vec3(.55,.46,.38),vec3(.82,.75,.66),v);m.r=.18;}
 else if(id<25.5){m.a=VIEW==0?vec3(.02,.24,.10):vec3(.05,.17,.045);m.r=VIEW==0?.12:.5;if(VIEW==0)m.e=vec3(.02,.22,.08)*.5;}
 else{m.a=vec3(.42,.02,.05);m.r=.85;m.s=-.8;}
 return m;}
vec3 lit(vec3 p,vec3 rd,vec3 n,M m,bool full){vec3 v=-rd;vec3 F=mix(vec3(.045),m.a,m.m);float a=m.r*m.r+.002;vec3 dif=m.a*(1.-m.m),c=m.e;
 vec3 LP[3];vec3 LC[3];if(VIEW==0){LP[0]=vec3(-1.15,2.65,1.35);LC[0]=vec3(1.,.80,.58)*10.5;LP[1]=vec3(1.5,1.7,1.2);LC[1]=vec3(.45,.65,1.)*3.0;LP[2]=vec3(.0,2.15,-1.05);LC[2]=vec3(1.,.22,.12)*1.7;}else{LP[0]=vec3(1.05,2.35,-.75);LC[0]=vec3(1.,.82,.62)*7.8;LP[1]=vec3(-1.5,1.5,-.45);LC[1]=vec3(1.,.42,.38)*1.7;LP[2]=vec3(-.95,2.5,2.35);LC[2]=vec3(.55,.72,1.)*8.5;}
 for(int i=0;i<3;i++){vec3 l=LP[i]+(vec3(h1(gl_FragCoord.xy+K.x*61.+float(i)*7.),h1(gl_FragCoord.yx+K.y*83.+float(i)*3.),h1(gl_FragCoord.xy+K.z*37.+float(i)*5.))-.5)*(i==0?.55:.35)-p;float d2=dot(l,l),d=sqrt(d2);l/=d;float nl=dot(n,l),wr=m.s>0.?m.s*.45:0.;float df=max((nl+wr)/(1.+wr),0.);if(df<=0.)continue;float sh=(full||i==0)?sha(p+n*.004,l,d-.02):1.;if(m.s>0.)sh=max(sh,.0);vec3 h=normalize(l+v);float nh=max(dot(n,h),0.),nv=max(dot(n,v),.05),q=nh*nh*(a*a-1.)+1.;float D=a*a/(PI*q*q);float G=.25/mix(nl*nv+.02,1.,a+.15);vec3 fr=F+(1.-F)*pow(1.-max(dot(v,h),0.),5.);vec3 Li=LC[i]/(d2+.25);vec3 ss=m.s>0.?mix(vec3(1.),vec3(1.25,.80,.68),m.s*S(.5,.0,nl)):vec3(1.);c+=Li*sh*(dif*df*ss*.80+fr*min(D,60.)*G*max(nl,0.));if(m.s<0.)c+=Li*sh*m.a*-m.s*pow(1.-nv,3.)*2.2*df;}
 return c;}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<=5;i++){float d=.016*float(i)*float(i)*.75;s+=(d-map(p+n*d).x)*w;w*=.72;}return clamp(1.-3.4*s,0.,1.);}
vec3 shade(vec3 p,vec3 rd,float id,bool full){vec3 n=nor(p,.0007);if(dot(n,rd)>0.)n=normalize(n-1.02*dot(n,rd)*rd);M m=mat(id,p,n);vec3 c=lit(p,rd,n,m,full);float A=full?ao(p,n):.75;vec3 am=mix(vec3(.12,.070,.055),vec3(.34,.25,.21),.5+.5*n.y);if(VIEW==0)am+=vec3(.02,.05,.09)*max(n.x,0.);else am+=vec3(.03,.06,.13)*max(n.z,0.);c+=m.a*(1.-m.m)*am*A;
 if(!full)c+=mix(vec3(.04),m.a,m.m)*env(reflect(rd,n))*.7*A;return c;}
void main(){vec2 u=(gl_FragCoord.xy+J.xy-.5*R)/R.y;vec3 f=normalize(cL-cP),r=normalize(cross(f,vec3(sin(cRoll),cos(cRoll),0.))),v=cross(r,f);vec3 rd=normalize(f+(u.x*r+u.y*v)*2.*tan(cF*.5));vec3 ro=cP;
 {float ft=cD/dot(rd,f);vec3 fp=ro+rd*ft;float a=6.2832*J.z,q=sqrt(J.w)*cA;ro+=(r*cos(a)+v*sin(a))*q;rd=normalize(fp-ro);}
 float id;float t=tr(ro,rd,14.,150,id);vec3 c=vec3(.03,.018,.014);
 if(t<1e3){vec3 p=ro+rd*t;c=shade(p,rd,id,true);vec3 n=nor(p,.0007);M m=mat(id,p,n);
  if(m.r<.42||m.m>.5){vec3 jn=normalize(n+(vec3(h1(gl_FragCoord.xy+K.x*17.),h1(gl_FragCoord.yx+K.y*29.),h1(gl_FragCoord.xy+K.z*43.))-.5)*m.r*m.r*1.5);vec3 rr=reflect(rd,jn);if(dot(rr,n)<0.)rr=reflect(rd,n);float i2;float t2=tr(p+n*.004,rr,7.,56,i2);vec3 k=t2<1e3?shade(p+n*.004+rr*t2,rr,i2,false):env(rr);float fr=pow(1.-max(dot(-rd,n),0.),5.);vec3 F=mix(vec3(.045),m.a,m.m);c+=(F+(1.-F)*fr*(1.-m.r))*min(k,vec3(9.))*mix(1.,.65,m.r);}
  if(VIEW>0)c=mix(c,vec3(.13,.10,.12),.55*(1.-exp(-max(t-1.6,0.)*.16)));}
 o=vec4(c,1.);}`
