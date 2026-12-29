/* HILVANA · Luz y relieve (3.0): vuelve maqueta de tela los dibujos de escenas.js, con WebGL2 y sin librerías.
 * El dibujo manda. De cada escena se sacan dos imágenes: su color y sus datos (R: a qué altura está cosida cada pieza, G: si da luz, B: si brilla).
 * Con eso se calcula todo: normales, rugosidad, oclusión, sombras, reflejos, cielo, nubes, niebla, agua y grano de la tela.
 * Pasadas: relieve (una vez) → cielo → entorno HDR → luz y partículas → final (maqueta en 3D, movimiento, resplandor, rayos, ACES y color).
 * Si el celular no puede, o se apaga en Ajustes, queda el dibujo de siempre. */
(function () {
  'use strict';
  const { AJ, C } = window.HV, Es = window.Escenas, MODO = window.HILVANA_LUZ || (window.HILVANA_RAPIDO ? 'no' : ''), quieto = matchMedia('(prefers-reduced-motion:reduce)');
  // ---------- cada lugar: dónde está su luz (en el dibujo de 360 × 240), si es de noche o bajo techo, y su agua o su piso ----------
  const LUG = {
    34: { sol: [270, 62] }, 35: { sol: [286, 46], noche: 1, piso: 190 }, 36: { sol: [62, 52], agua: 128 }, 37: { sol: [290, 60], niebla: 1.3 }, 38: { sol: [56, 44], piso: 199 }, 39: { sol: [300, 30], niebla: 1.4 }, 40: { sol: [60, 30], niebla: 1.5 },
    41: { sol: [180, 40], techo: 1, piso: 192 }, 42: { sol: [170, -30], techo: 1, mar: 1 }, 43: { sol: [310, 36] }, 44: { sol: [300, 44], noche: 1, piso: 199 }, 45: { sol: [180, 60], noche: 1, niebla: 1.8, bichos: 1 }, 46: { sol: [310, 44], piso: 184 },
    47: { sol: [70, 24], piso: 147 }, 48: { sol: [180, 52], techo: 1, piso: 203 }, 49: { sol: [180, 128], tarde: 1 }, 58: { sol: [60, 40] }, 59: { sol: [66, 46], noche: 1, niebla: 1.6 }, 60: { sol: [310, 36], noche: 1, bichos: 1 }, 61: { sol: [300, 40] }
  };
  // Etalonaje: el color de cada tomo [sombras, luces, saturación]
  const COLOR = [[[.01, .004, .02], [1.05, 1, .94], 1.08], [[.02, .004, .012], [1.06, .99, .93], 1.12], [[0, .01, .03], [.95, 1.01, 1.07], 1], [[0, .006, .03], [.97, 1, 1.06], 1.04], [[.014, 0, .03], [1, .98, 1.07], 1.06], [[.02, .008, .02], [1.04, .99, .97], .98], [[0, .012, .02], [.97, 1.03, 1.03], 1.04], [[.004, .012, .012], [1, 1.03, .97], 1.1], [[.02, .008, 0], [1.07, 1, .9], 1.04], [[.024, .004, .024], [1.07, .98, .97], 1.1], [[.014, .002, .03], [1.02, .98, 1.06], 1.05]];

  // ---------- los sombreadores ----------
  const BASE = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 uR;uniform vec2 uSol;uniform float uT,uEl,uDia,uTecho;uniform vec3 uLuz;
const float PI=3.14159265;
float az(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ru(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
`;
  // Dispersión atmosférica (Rayleigh y Mie) y nubes volumétricas: se avanza por dentro de la nube y se mira cuánta luz le llega
  const CIELO = `
const vec3 BR=vec3(.058,.135,.331);
vec3 aire(vec3 d,vec3 s){
  float mu=dot(d,s),a=1./(max(uEl,0.)+.09),v=1./(max(d.y,0.)+.13);vec3 ts=exp(-(BR+.03)*a*.62),tv=exp(-(BR+.04)*v*1.15);
  float pr=.75*(1.+mu*mu),pm=.36/pow(max(1.58-1.52*mu,.02),1.5);
  vec3 dia=(BR*pr+.05*pm)/(BR+.05)*(1.-tv)*ts*1.15*uDia+ts*vec3(1.,.9,.7)*pow(max(mu,0.),900.)*9.*uDia;
  vec3 noche=mix(vec3(.05,.07,.16),vec3(.012,.018,.06),clamp(d.y*1.6,0.,1.))+vec3(.5,.6,.9)*pow(max(mu,0.),260.)*.5;
  return dia+noche*(1.-uDia*.9);
}
vec4 nubes(vec3 d,vec3 s,float n){
  if(d.y<.02)return vec4(0);float tr=1.;vec3 c=vec3(0);vec3 sol=uLuz*1.15,som=mix(vec3(.05,.06,.12),vec3(.42,.5,.66),uDia);
  for(float i=0.;i<n;i++){
    float h=1.+(i+.5)/n*.7;vec2 p=d.xz/(d.y+.16)*h*.62+vec2(uT*.012,uT*.004);float per=1.-abs(h-1.32)*2.2;
    float e=smoothstep(.5,.78,fbm(p)+per*.12);if(e<.01)continue;
    float l=smoothstep(.5,.78,fbm(p+s.xz*.16)+per*.05);float luz=exp(-l*1.9);
    vec3 k=som+sol*luz*(.7+.9*pow(max(dot(d,s),0.),5.));float a=1.-exp(-e*3.2/n*2.2);c+=k*a*tr;tr*=1.-a;if(tr<.04)break;
  }
  float hor=smoothstep(.02,.2,d.y);return vec4(c,1.-tr)*hor;
}
vec3 rumbo(vec2 u){float asp=uR.x/uR.y;return normalize(vec3((u.x-.5)*asp*1.25,(u.y-.38)*1.2+.05,1.));}
`;
  const VP = `#version 300 es
out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
  const SH = {};
  // 1. El relieve: alturas → normales; tejido de ruido y trama; oclusión ambiental; rugosidad
  SH.relieve = BASE + `
in vec2 u;out vec4 o;uniform sampler2D uA,uD;uniform float uGrano,uCarta;
float trama(vec2 p){vec2 q=fract(p)-.5;float c=mod(floor(p.x)+floor(p.y),2.);float a=cos(q.y*PI)*(.62+.38*cos(q.x*PI)),b=cos(q.x*PI)*(.62+.38*cos(q.y*PI));return mix(a,b,c);}
float alto(vec2 p){
  float d=textureLod(uD,p,0.).r,m=textureLod(uD,p,2.).r,g=textureLod(uD,p,3.4).r;float l=dot(textureLod(uA,p,0.).rgb,vec3(.3,.59,.11)),lb=dot(textureLod(uA,p,2.5).rgb,vec3(.3,.59,.11));
  vec2 t=p*uR/uGrano;t+=(vec2(fbm(p*7.),fbm(p*7.+9.))-.5)*1.6;float cielo=step(d,.03);
  return (d*.3+m*.5+g*.2)*1.5+(l-lb)*.1+trama(t)*mix(.011,.006,cielo)*(.7+.6*ru(t*.23));
}
void main(){
  vec2 e=1./uR;float s=max(1.,uR.x/520.);
  float x=alto(u+vec2(e.x*s,0))-alto(u-vec2(e.x*s,0)),y=alto(u+vec2(0,e.y*s))-alto(u-vec2(0,e.y*s));
  vec3 n=normalize(vec3(-x*7.,-y*7.,1.));
  float h=textureLod(uD,u,0.).r,oc=0.,r=uR.x*.034;
  for(float i=0.;i<18.;i++){float a=i*2.399+az(u*uR)*1.2,q=sqrt((i+.5)/18.);vec2 p=u+vec2(cos(a),sin(a))*q*r*e;float k=textureLod(uD,p,1.).r-h;oc+=smoothstep(.015,.2,k)*(1.-q*.55);}
  vec4 m=textureLod(uD,u,.5);float ro=mix(.8+.16*fbm(u*uR/uGrano*.5),.16+.1*ru(u*uR*.08),m.b);
  o=vec4(n.xy*.5+.5,clamp(1.-oc/18.*1.75,0.,1.),ro);
}`;
  // 2. El cielo que se ve, en pequeño: solo se rehace cada tanto
  SH.cielo = BASE + CIELO + `
in vec2 u;out vec4 o;
void main(){vec3 d=rumbo(u),s=rumbo(uSol);vec3 c=aire(d,s);vec4 n=nubes(d,s,9.);
  vec2 q=u*uR/uR.y*46.;vec2 g=floor(q);float e=az(g);c+=vec3(.9,.95,1.1)*step(.965,e)*smoothstep(.12,.0,length(fract(q)-.5))*(.6+.4*sin(uT*2.+e*90.))*(1.-uDia)*smoothstep(.25,.6,u.y);
  o=vec4((c*(1.-n.a)+n.rgb)*.25,n.a);}`;
  // 3. El entorno HDR: panorámica de 360° con cielo, montañas de ruido y suelo. De aquí salen la luz de relleno y los reflejos
  SH.entorno = BASE + CIELO + `
in vec2 u;out vec4 o;
void main(){float a=(u.x-.5)*2.*PI,b=(u.y-.5)*PI;vec3 d=vec3(sin(a)*cos(b),sin(b),cos(a)*cos(b)),s=rumbo(uSol);vec3 c;
  float m=.1+.2*fbm(vec2(a*1.6,3.))+.06*ru(vec2(a*9.,1.));
  if(d.y>m){c=aire(d,s);vec4 n=nubes(d,s,4.);c=c*(1.-n.a)+n.rgb;}
  else{vec3 h=aire(vec3(d.x,.05,d.z),s);c=d.y>0.?mix(h,h*vec3(.35,.42,.4),.55):mix(h*.4,uLuz*vec3(.2,.17,.13),clamp(-d.y*3.,0.,1.));}
  c=mix(c,vec3(.62,.5,.38)*(.45+.55*u.y)+vec3(1.,.8,.5)*pow(max(dot(d,s),0.),24.)*2.,uTecho);
  o=vec4(min(c,vec3(14.))*.25,1);}`;
  // 4. La luz
  SH.luz = BASE + `
in vec2 u;out vec4 o;uniform sampler2D uA,uD,uN,uC,uE;uniform float uAgua,uPiso,uMar,uNiebla,uCarta;
vec3 ent(vec3 d,float l){return textureLod(uE,vec2(atan(d.x,d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5),l).rgb*4.;}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125;}
float cau(vec2 p){float s=1.;for(int i=0;i<3;i++){p=mat2(.8,.6,-.6,.8)*p*1.35;vec2 q=p+vec2(sin(p.y*1.7+uT*.9),cos(p.x*1.6-uT*.7))*.7;s=min(s,abs(sin(q.x)+cos(q.y))*.55);}return pow(1.-clamp(s,0.,1.),7.);}
void main(){
  vec2 e=1./uR;float asp=uR.x/uR.y;vec4 d=textureLod(uD,u,0.),nr=texture(uN,u);vec3 a=lin(texture(uA,u).rgb);float h=d.r;
  vec3 n=vec3(nr.xy*2.-1.,0.);n.z=sqrt(max(.05,1.-dot(n.xy,n.xy)));float ao=nr.z,ro=nr.w;
  vec2 hs=(uSol-u)*vec2(asp,1.);vec3 L=normalize(vec3(hs*1.15/(.35+length(hs)),.62));if(uCarta>.5)L=normalize(vec3(-.55,.7,.62));
  vec3 V=vec3(0,0,1),H=normalize(L+V);
  // Niebla y vapor con volumen: se espesa lejos y abajo, y el ruido la mueve
  float lejos=clamp(1.-h/.72,0.,1.),nb=(1.-exp(-pow(lejos,1.7)*1.25*uNiebla*(.55+.9*fbm(u*vec2(asp,1.6)*2.6+vec2(uT*.035,uT*.008)))))*(1.-uTecho*.7)*(1.-uCarta)*mix(.85,.36,uDia);
  vec3 bruma=ent(normalize(vec3((u.x-.5),.12,.9)),3.5)*mix(1.,.72,uDia);
  if(h<.03&&uTecho<.5&&uCarta<.5){
    // El cielo pintado y el cielo del mundo, teñidos en la misma tela
    vec4 s=texture(uC,u);vec3 cs=s.rgb*4.;float l=dot(a,vec3(.3,.59,.11));vec3 art=a*mix(.36,1.12,uDia)*(.55+.75*dot(uLuz,vec3(.33)));
    vec3 c=mix(art,cs,mix(.42,.6,s.a))*(.86+.28*dot(n,L));c=mix(c,bruma,mix(.16,.07,uDia)*uNiebla*smoothstep(.75,.2,u.y));o=vec4(c*.25,1);return;
  }
  // Sombras direccionales suaves: se camina hacia la luz por encima del relieve; entre más lejos el estorbo, más blando el borde
  float so=1.,j=az(u*uR+.5);vec2 paso=L.xy/vec2(asp,1.)*.0125;
  for(float i=1.;i<13.;i++){float t=i-.5+j*.8;float k=textureLod(uD,u+paso*t*(.45+t*.09),min(3.,t*.26)).r-(h+t*.0135);so=min(so,1.-smoothstep(.0,.05+t*.02,k)*(1.-t*.035));}
  so=mix(1.,so,.8);
  float nl=dot(n,L),nv=max(n.z,.05),nh=max(dot(n,H),0.),lh=max(dot(L,H),0.);
  // Dispersión subsuperficial: la luz entra en la tela y sale tibia por los bordes delgados
  float env=clamp((nl+.42)/1.42,0.,1.),fino=1.-smoothstep(0.,.16,h-textureLod(uD,u,4.).r+.08);
  vec3 dif=a*uLuz*(mix(max(nl,0.),env,.6)*so*1.02);dif+=a*vec3(1.,.36,.2)*uLuz*(env-max(nl,0.))*(.32+.4*(1.-fino))*so*.55;
  // PBR: GGX con rugosidad; lo brillante (vidrio, agua, metal) refleja el entorno
  float al=ro*ro,q=nh*nh*(al*al-1.)+1.,D=al*al/(PI*q*q),kk=(ro+1.)*(ro+1.)/8.,G=1./((max(nl,0.)*(1.-kk)+kk)*(nv*(1.-kk)+kk)*4.),F=.04+.96*pow(1.-lh,5.);
  vec3 esp=uLuz*min(D*G*F,6.)*max(nl,0.)*so*1.5;float Fe=.04+(max(1.-ro,.04)-.04)*pow(1.-nv,5.)+d.b*.16;
  vec3 R=reflect(-V,n);vec3 amb=a*ent(normalize(n+vec3(0,.45,-.2)),4.5)*mix(.55,.62,uDia)*ao+ent(R,ro*5.)*Fe*ao;
  vec3 c=dif+esp+amb+a*vec3(.055,.06,.085)*ao;
  // Agua y pisos: reflejo plano de lo que está encima, con ondas y Fresnel
  float az2=smoothstep(.02,.16,a.b-a.r),w=0.,linea=max(uAgua,uPiso);
  if(uCarta<.5&&u.y<linea&&h<.74){
    float p=(linea-u.y)/max(linea,.05);bool agua=uAgua>0.;w=agua?az2*(.42+.4*(1.-p)):.2*(1.-p*.55)*(.5+.5*ru(u*uR*.02));
    float o1=fbm(vec2(u.x*9.,u.y*70./(p+.35))+vec2(uT*.25,uT*.8))-.5;vec2 m=vec2(u.x+o1*(agua?.02:.004),linea+(linea-u.y)*(agua?.9:1.1)+o1*(agua?.03:.006));
    vec4 dm=textureLod(uD,m,1.);vec3 rf=lin(textureLod(uA,m,agua?.8:2.4).rgb)*(uLuz*.85+.12)*mix(.5,1.,uDia)+dm.g*lin(textureLod(uA,m,2.).rgb)*2.2;if(dm.r<.03&&uTecho<.5)rf=textureLod(uC,m,1.).rgb*4.;
    c=mix(c,rf,w);if(agua)c+=uLuz*pow(max(o1*2.+.28,0.),7.)*az2*1.6;
  }
  // Cáusticas: la red de luz del agua sobre lo que hay debajo
  if(uMar>.5||uAgua>0.){float k=cau(vec2(u.x*asp,u.y*(uMar>.5?1.:2.2))*(uMar>.5?7.:12.));c+=a*uLuz*k*(uMar>.5?.95*smoothstep(.1,.9,h+.25):.55*az2);}
  if(uMar>.5){float ra=fbm(vec2((u.x-.5+(u.y-1.)*.25)*9.+uT*.05,uT*.06));c=mix(c,vec3(.03,.2,.3)*(1.+.9*u.y),.34*lejos+.08);c+=vec3(.3,.62,.66)*pow(ra,2.4)*u.y*.75;}
  // Luz de borde fresca: el filo contrario al sol, donde la pieza se despega del fondo
  float fi=clamp((h-textureLod(uD,u-L.xy*e*uR.x*.006,1.).r)*6.,0.,1.);c+=mix(vec3(.3,.42,.72),vec3(.34,.5,.62),uDia)*fi*(.16+.3*smoothstep(.72,.8,h))*(.4+.6*(1.-max(nl,0.)));
  // Resplandor propio: ventanas, faroles, velas
  c+=a*d.g*mix(2.9,.75,uDia)*(.92+.08*sin(uT*7.+u.x*40.)*ru(vec2(uT*3.,u.x*9.)));
  c=mix(c,bruma,nb*(1.-d.g*.7));o=vec4(c*.25,1);
}`;
  // Partículas: motas de hilo, luciérnagas o burbujas, una por vértice. Van en HDR, antes del tono
  SH.motasV = BASE + `
uniform float uTipo;out float br;
void main(){float i=float(gl_VertexID);vec2 s=vec2(az(vec2(i,1.7)),az(vec2(i,5.3)));float v=.4+az(vec2(i,9.1));vec2 p;
  if(uTipo>1.5)p=vec2(s.x+sin(uT*v+i)*.012,fract(s.y+uT*.05*v));else if(uTipo>.5)p=vec2(s.x,.12+s.y*.6)+vec2(sin(uT*.31*v+i),cos(uT*.43*v+i*2.))*.06;else p=vec2(fract(s.x+uT*.008*v+sin(uT*.2+i)*.02),fract(s.y-uT*.012*v+sin(uT*.27*v+i)*.03));
  br=uTipo>.5&&uTipo<1.5?pow(.5+.5*sin(uT*1.4*v+i*3.),3.):.35+.65*exp(-6.*dot(p-uSol,p-uSol));gl_Position=vec4(p*2.-1.,0,1);gl_PointSize=uR.x/420.*(uTipo>.5?6.+5.*v:2.+3.2*v);}`;
  SH.motas = BASE + `
in float br;out vec4 o;uniform float uTipo;
void main(){float r=length(gl_PointCoord-.5)*2.,f=uTipo>1.5?smoothstep(.7,.92,r)*smoothstep(1.,.92,r)*.5+smoothstep(.3,.0,length(gl_PointCoord-vec2(.35,.3)))*.6:exp(-r*r*4.)*step(r,1.);
  vec3 c=uTipo>1.5?vec3(.6,.9,1.):uTipo>.5?vec3(1.6,1.5,.5):uLuz*.5;o=vec4(c*f*br*.25,0);}`;
  // 5. Final. La maqueta es una malla que se levanta con las alturas; la cámara la mueve y cada vértice sabe a qué velocidad va
  SH.finalV = BASE + `
uniform sampler2D uD;uniform vec2 uCam,uAntes;uniform float uZoom;out vec2 u,ve;
void main(){const float NX=48.,NY=32.;float c=mod(float(gl_VertexID),6.),q=floor(float(gl_VertexID)/6.);vec2 k=vec2(mod(q,NX),floor(q/NX));
  k+=c<.5?vec2(0):c<1.5?vec2(1,0):c<2.5?vec2(0,1):c<3.5?vec2(0,1):c<4.5?vec2(1,0):vec2(1);u=k/vec2(NX,NY);
  float z=textureLod(uD,u,4.).r-.35;ve=(uCam-uAntes)*(z+.12)*.5;gl_Position=vec4((u*2.-1.)*uZoom+uCam*z,0,1);}`;
  const TONO = `
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
uniform vec3 uSom,uAlt;uniform float uSat;
vec3 tono(vec3 c){c=aces(c*1.12);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.32);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,uSat*1.06);return c*uAlt+uSom*(1.-c);}
`;
  SH.final = BASE + TONO + `
in vec2 u,ve;out vec4 o;uniform sampler2D uL,uC,uD;uniform float uRayos,uCarta,uDes;
void main(){
  vec3 c=vec3(0);float des=dot(ve*uR,ve*uR);
  if(des>.3&&uDes>.5){for(float i=0.;i<8.;i++)c+=textureLod(uL,u+ve*((i+az(u*uR))/8.-.5)*1.6,0.).rgb;c/=8.;}else c=textureLod(uL,u,0.).rgb;
  c*=4.;
  vec3 b=vec3(0);for(float l=2.;l<6.;l++){vec3 q=textureLod(uL,u,l).rgb*4.;b+=max(q-.78,0.)*(1.2-l*.13);}c+=b*mix(.34,.12,uDia)*(1.-uCarta*.6);
  // Luz volumétrica: se suma lo claro que hay en el camino a la fuente; lo que estorba deja su sombra en el aire
  if(uRayos>.01){vec2 p=u,s=(uSol-u)/18.;float w=1.;vec3 r=vec3(0);p+=s*az(u*uR+3.);for(int i=0;i<18;i++){p+=s;float a=textureLod(uD,clamp(p,.001,.999),2.).r;vec3 q=textureLod(uL,clamp(p,.001,.999),3.).rgb*4.;r+=min(q,vec3(3.))*smoothstep(.2,.03,a)*w;w*=.925;}c+=r/18.*uRayos*mix(1.,.55,uDia)*uLuz*(.35+.65*exp(-3.*length((uSol-u)*vec2(uR.x/uR.y,1.))));}
  c=tono(c);vec2 q=u-.5;c*=1.-dot(q,q)*.3*(1.-uCarta);c+=(az(u*uR+uT)-.5)*.012;o=vec4(c,1);
}`;
  // Hilachas: hebras sueltas al borde de abajo, hechas con cuentas y sin dibujo
  SH.hebraV = BASE + `
uniform sampler2D uL;uniform vec2 uCam;out vec3 co;out float la;
void main(){float i=float(gl_InstanceID),k=float(gl_VertexID/2)/7.,l=float(gl_VertexID%2)*2.-1.;float x=(i+az(vec2(i,2.)))/64.,al=.03+.075*pow(az(vec2(i,7.)),2.);
  float v=(sin(uT*1.1+i*.7)*.5+ru(vec2(uT*.5+i*.2,i)))*.035+(az(vec2(i,4.))-.5)*.06;vec2 p=vec2(x+v*k*k,-.01+al*k);p.x+=l*.0016*(1.-k*.75);
  co=textureLod(uL,vec2(x,.05),3.).rgb*4.*(.55+k*.9);la=l;gl_Position=vec4((p*2.-1.)*1.03+uCam*.55,0,1);}`;
  SH.hebra = BASE + TONO + `
in vec3 co;in float la;out vec4 o;void main(){o=vec4(tono(co*(.75+.5*(1.-la*la))),1);}`;

  // ---------- la máquina ----------
  let lz = null, gl = null, P = {}, medio = false, malla = null, caidas = 0; // malla: arreglo vacío (los vértices salen de su número)
  function programa(v, f) {
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('Luz: ' + gl.getShaderInfoLog(x)); gl.attachShader(p, x); gl.deleteShader(x); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Luz: ' + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; } return { p, u };
  }
  function encender() {
    if (gl) return true; if (lz === false || MODO === 'no') return false;
    try {
      lz = document.createElement('canvas'); const op = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !MODO };
      gl = lz.getContext('webgl2', op); if (!gl) { lz = false; return false; }
      medio = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
      for (const k of ['relieve', 'cielo', 'entorno', 'luz']) P[k] = programa(VP, SH[k]); P.motas = programa(SH.motasV, SH.motas); P.final = programa(SH.finalV, SH.final); P.hebra = programa(SH.hebraV, SH.hebra);
      malla = gl.createVertexArray(); gl.bindVertexArray(malla); lz.addEventListener('webglcontextlost', e => { if (e.target !== lz) return; apagar(); lz = ++caidas < 3 ? null : false; setTimeout(mira, 800); }); return true; // si el celular quita la tarjeta gráfica, se prueba dos veces más
    } catch (e) { if (MODO) console.error(e.message); gl = null; lz = false; return false; }
  }
  function textura(w, h, img, hdr, mip) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const f = hdr && medio;
    if (img) { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img); }
    else gl.texImage2D(gl.TEXTURE_2D, 0, f ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, f ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (img && mip) gl.generateMipmap(gl.TEXTURE_2D); return t;
  }
  function lienzo(w, h, hdr, mip) { const t = textura(w, h, null, hdr, mip), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h, mip }; }
  function pasa(p, dest, vals, dibuja) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, dest ? dest.f : null); gl.viewport(0, 0, dest ? dest.w : vals.uR[0], dest ? dest.h : vals.uR[1]); gl.useProgram(p.p); let n = 0;
    for (const k in p.u) { const [l, t] = p.u[k], v = vals[k]; if (v == null) continue; if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, n++); } else if (t === gl.FLOAT) gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else gl.uniform3fv(l, v); }
    dibuja ? dibuja() : gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (dest && dest.mip) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dest.t); gl.generateMipmap(gl.TEXTURE_2D); }
  }

  // ---------- del dibujo a las dos imágenes ----------
  const EM = /^#(ffe08a|ffdf86|fff3c4|fff0c2|ffd27a|f9f0a0|ffe3a0|ffe3b0|7df2c8|ffcf5a)$/i, BR = /^#(9fdcf0|bfe4ee|8fd0d0|8fd0d4|abdcec|c9ccd6|d5d0d4|e9edf5|cfd8dd|7df2c8|c0d4de|ffffff|fff)$/i;
  const hex = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0'), at = (t, k) => (new RegExp(' ' + k + '="([^"]*)"').exec(t) || [])[1];
  // Los datos salen del mismo dibujo: cada pieza se pinta de un gris según el orden en que se cosió. Lo que se cosió después queda encima
  function datos(s) {
    const RE = /<(\/?)(g|svg|path|ellipse|circle|rect|text)\b([^>]*?)(\/?)>/g; let tot = 0, m; while ((m = RE.exec(s))) if (/path|ellipse|circle|rect/.test(m[2])) tot++; let k = 0; const pila = [];
    return s.replace(RE, (t, fin, tag, atr, solo) => {
      if (tag === 'g' || tag === 'svg') { if (fin) pila.pop(); else if (!solo) { const c = at(t, 'class'); pila.push(c === 'ci' || c === 'lu' || c === 'fi' ? c : pila[pila.length - 1] || ''); } return t.replace(/ opacity="[^"]*"/, ''); }
      if (tag === 'text') return ''; k++; const z = pila[pila.length - 1], fi = at(t, 'fill') || '#000000', st = at(t, 'stroke'); if (at(t, 'opacity') || /^url/.test(fi)) return '';
      const base = z === 'ci' ? 0 : z === 'lu' ? 12 : z === 'fi' ? 205 + 45 * k / tot : 24 + 158 * Math.min(1, k / tot * 1.05), c = fi === 'none' ? st || '' : fi, g = z === 'lu' || EM.test(c) && z !== 'fi' ? 255 : 0, b = z !== 'ci' && BR.test(c) ? 255 : 0, col = '#' + hex(base - (fi === 'none' && at(t, 'stroke-dasharray') ? 5 : 0)) + hex(g) + hex(b);
      return t.replace(/ fill="[^"]*"/, '').replace(/ stroke="[^"]*"/, '').replace(/^<(\w+)/, '<$1 fill="' + (fi === 'none' ? 'none' : col) + '"' + (st ? ' stroke="' + (fi === 'none' ? col : col) + '"' : ''));
    });
  }
  const DEFS = Es.telas.replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const imagen = (s, w, h, fondo) => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = () => no(new Error('no se pudo leer el dibujo ' + s.lug + (MODO ? ' ' + new DOMParser().parseFromString(decodeURIComponent(i.src.split(',').slice(1).join(',')), 'image/svg+xml').documentElement.textContent.slice(0, 300) : ''))); i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="' + s.vb + '" preserveAspectRatio="' + s.par + '">' + (fondo ? '<rect x="-400" y="-400" width="1200" height="1200" fill="' + fondo + '"/>' : DEFS) + (fondo ? datos(s.g) : s.g) + '</svg>'); });
  // Lee un <svg data-luz> de la página y dice qué hay que alumbrar
  function lee(e) {
    const q = e.dataset.luz.split('|'), cs = getComputedStyle(e), vb = e.getAttribute('viewBox'), v = vb.split(' ').map(Number), v1 = k => cs.getPropertyValue(k).trim() || '#888888';
    const g = e.innerHTML.replace(/><\/(path|rect|circle|ellipse)>/g, '/>').replace(/ class="v-(\w)( v-q)?"/g, (m, c, r) => c === 'f' ? ' fill="' + v1('--cielo') + '"' : c === 'a' ? ' fill="' + Es.mezcla(v1('--cielo'), v1('--ac'), .5) + '"' : c === 's' ? ' fill="' + v1('--ac') + '"' : ' fill="none" stroke="' + v1(r ? '--cielo' : '--ac') + '" stroke-width="2" stroke-dasharray="7 5"');
    return { g, vb, W: v[2], Y: v[3], par: e.getAttribute('preserveAspectRatio') || 'xMidYMid', carta: q[0] === 'c', lug: +q[1], sem: +q[2] || 0 };
  }
  // ---------- la hora ----------
  let horaFija = null; const hora = () => { if (horaFija != null) return horaFija; const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  function ambiente(q, h, w, al) {
    const L = LUG[q.lug] || { sol: [70, 20], techo: 1 }, el0 = Math.sin((h - 6) / 12 * Math.PI), el = L.noche ? -.2 : L.techo ? .7 : L.tarde ? Math.min(.16, el0) : el0, dia = Math.max(0, Math.min(1, (el + .1) / .3)), a = 1 / (Math.max(el, 0) + .09);
    const ts = [.058, .135, .331].map(b => Math.exp(-(b + .03) * a * .3)), sol = [1.72, 1.62, 1.5].map((s, i) => s * ts[i] * dia + [.34, .44, .8][i] * (1 - dia)); let S = L.sol, ag = 0, pi = 0;
    const y = v => v; let uv = p => [p[0] / 360, 1 - p[1] / 240]; if (Es.encuadre && LUG[q.lug] && !q.carta) uv = p => { const r = Es.encuadre(q.W, q.Y, q.sem, p); return [r[0] / q.W, 1 - r[1] / q.Y]; };
    if (L.agua) ag = uv([0, L.agua])[1]; if (L.piso) pi = uv([0, L.piso])[1]; const s = uv(S);
    // Fuera de la noche el sol sube y baja un poco con la hora, sin alejarse de donde está pintado
    return { uSol: [s[0], y(s[1])], uEl: el, uDia: dia, uTecho: L.techo && !q.carta ? 1 : 0, uLuz: L.techo && !L.mar ? [1.55, 1.4, 1.2] : L.mar ? [.95, 1.35, 1.45] : sol, uAgua: ag, uPiso: pi, uMar: L.mar ? 1 : 0, uNiebla: L.niebla || .75, uCarta: q.carta ? 1 : 0, uRayos: q.carta ? 0 : L.techo ? L.mar ? 0 : .25 : .5 + .25 * (1 - dia), tipo: L.mar ? 2 : L.bichos ? 1 : 0, uR: [w, al], libre: !L.techo && !q.carta };
  }

  // ---------- una escena lista para alumbrar ----------
  async function escena(q, w) {
    const h = Math.max(8, Math.round(w * q.Y / q.W)), [a, d] = await Promise.all([imagen(q, w, h), imagen(q, w, h, '#000000')]); if (!gl) return null;
    const s = { q, w, h, A: textura(w, h, a, 0, 1), D: textura(w, h, d, 0, 1), N: lienzo(w, h), C: lienzo(Math.max(8, w >> 2), Math.max(8, h >> 2), 1), E: lienzo(128, 64, 1, 1), L: lienzo(w, h, 1, 1), n: 0, col: COLOR[C.siguiente() ? Math.floor((C.siguiente() - 1) / 10) : 9] };
    pasa(P.relieve, s.N, { uA: s.A, uD: s.D, uR: [w, h], uGrano: Math.max(1.7, w / 300), uCarta: q.carta ? 1 : 0 }); return s;
  }
  function suelta(s) { if (!gl || !s) return; [s.A, s.D].forEach(t => gl.deleteTexture(t)); [s.N, s.C, s.E, s.L].forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); }); }
  function alumbra(s, t, h, cam, antes, vivo) {
    const v = Object.assign(ambiente(s.q, h, s.w, s.h), { uT: t, uA: s.A, uD: s.D, uN: s.N.t, uC: s.C.t, uE: s.E.t, uL: s.L.t, uCam: cam, uAntes: antes, uZoom: vivo ? 1.045 : 1, uDes: vivo ? 1 : 0, uSom: s.col[0], uAlt: s.col[1], uSat: s.col[2] });
    if (lz.width < s.w || lz.height < s.h) { lz.width = Math.max(lz.width, s.w); lz.height = Math.max(lz.height, s.h); } gl.disable(gl.BLEND); gl.bindVertexArray(malla);
    if (s.n % 90 === 0) pasa(P.entorno, s.E, v); if (v.libre && s.n % 4 === 0) pasa(P.cielo, s.C, v); s.n++;
    pasa(P.luz, s.L, v, () => {
      gl.drawArrays(gl.TRIANGLES, 0, 3); if (s.q.carta) return; const m = P.motas; gl.useProgram(m.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); const w = { uR: v.uR, uT: t, uSol: v.uSol, uLuz: v.uLuz, uTipo: v.tipo };
      for (const k in m.u) { const [l, ty] = m.u[k], x = w[k]; if (x == null) continue; ty === gl.FLOAT ? gl.uniform1f(l, x) : ty === gl.FLOAT_VEC2 ? gl.uniform2fv(l, x) : gl.uniform3fv(l, x); } gl.drawArrays(gl.POINTS, 0, v.tipo === 1 ? 26 : v.tipo ? 34 : 60); gl.disable(gl.BLEND);
    });
    pasa(P.final, null, v, () => gl.drawArrays(gl.TRIANGLES, 0, 48 * 32 * 6)); if (v.libre) pasa(P.hebra, null, v, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 16, 64));
  }
  const copia = (cv, s) => cv.getContext('2d').drawImage(lz, 0, lz.height - s.h, s.w, s.h, 0, 0, cv.width, cv.height);
  function cuadro(e, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.setAttribute('class', (e.getAttribute('class') || '') + ' luz'); c.setAttribute('aria-hidden', 'true'); return c; }

  // ---------- quién se alumbra: la escena grande va viva; las demás viñetas y las cartas se alumbran una vez y se guardan ----------
  const HECHO = new Map(), GUARDA = 90; let cola = [], anda = false, viva = null, escala = 1, puntero = [0, 0], turno = 0;
  const activa = () => AJ.luz !== false && !AJ.contraste && MODO !== 'no', movil = () => MODO !== 'fija' && !AJ.calma && !quieto.matches && escala > .3;
  const GRANDE = '.tapa .vin,.cab .vin,.centro>.vin,.comic .marco:last-child .vin';
  const llave = (e, q) => e.dataset.luz + '|' + q.W + 'x' + q.Y + '|' + (q.carta ? '' : Math.floor(hora() * 2) + '|' + (LUG[q.lug] ? '' : getComputedStyle(e).getPropertyValue('--ac') + getComputedStyle(e).getPropertyValue('--cielo')));
  function pon(e, cv) { if (!e.isConnected) return; cv.svg = e; e.replaceWith(cv); }
  const espera = () => new Promise(f => requestAnimationFrame(f));
  function mira() {
    if (viva && !viva.cv.isConnected) para(); if (!activa()) return; const dpr = Math.min(2, devicePixelRatio || 1);
    document.querySelectorAll('svg.vin[data-luz],.carta .ilu svg.busto[data-luz]').forEach(e => {
      if (e.enCola) return; const q = lee(e), k = llave(e, q), y = HECHO.get(k); q.k = k;
      if (y) { const c = cuadro(e, y.width, y.height); c.getContext('2d').drawImage(y, 0, 0); pon(e, c); if (!q.carta && c.matches(GRANDE) && movil()) { cola.push({ e: c, q, vivir: 1, w: Math.min(860, Math.round(c.clientWidth * dpr)) }); } return; }
      e.enCola = true; const an = q.carta ? 200 : Math.max(120, Math.min(860, Math.round(e.clientWidth * dpr))); cola.push({ e, q, w: an, vivir: !q.carta && e.matches(GRANDE) && movil() });
    });
    if (cola.length && !anda) trabaja();
  }
  async function trabaja() {
    anda = true; if (!encender()) { cola = []; anda = false; return; }
    try {
      while (cola.length) {
        cola = cola.filter(x => x.e.isConnected); cola.sort((a, b) => (a.q.carta | 0) - (b.q.carta | 0) || (b.vivir | 0) - (a.vivir | 0)); const x = cola.shift(); if (!x) break;
        const s = await escena(x.q, Math.round(x.w * (x.vivir ? escala : 1))); if (!s) break; if (!x.e.isConnected) { suelta(s); continue; }
        if (x.vivir) { let cv = x.e; if (cv.tagName !== 'CANVAS') { cv = cuadro(x.e, s.w, s.h); alumbra(s, 3, hora(), [0, 0], [0, 0], true); copia(cv, s); pon(x.e, cv); } else { cv.width = s.w; cv.height = s.h; alumbra(s, 3, hora(), [0, 0], [0, 0], true); copia(cv, s); } vive(cv, s); }
        else { const cv = cuadro(x.e, s.w, s.h); alumbra(s, 3 + x.q.sem % 7, x.q.carta ? 10 : hora(), [0, 0], [0, 0], false); copia(cv, s); suelta(s); if (HECHO.size >= GUARDA) HECHO.delete(HECHO.keys().next().value); const g = cuadro(x.e, cv.width, cv.height); g.getContext('2d').drawImage(cv, 0, 0); HECHO.set(x.q.k, g); pon(x.e, cv); }
        await espera();
      }
    } catch (e) { if (MODO) console.error('Luz: ' + (e && e.message || e)); lz = lz || false; cola = []; }
    anda = false; if (gl) mira();
  }
  function para() { if (!viva) return; cancelAnimationFrame(viva.id); suelta(viva.s); viva = null; }
  // La escena viva: 30 cuadros por segundo, solo mientras se ve. Si el celular se atrasa, baja la resolución; si ni así, la deja quieta
  function vive(cv, s) {
    para(); const v = viva = { cv, s, id: 0 }, t0 = performance.now(), mio = ++turno; let ult = 0, cam = [.16, .02], tarde = 0, n = 0, visto = true;
    const paso = t => {
      if (viva !== v || mio !== turno) return; v.id = requestAnimationFrame(paso); const dt = t - ult; if (dt < 30 || document.hidden) return; if (n++ % 15 === 0) { if (!cv.isConnected) return para(); const r = cv.getBoundingClientRect(); visto = r.bottom > 0 && r.top < innerHeight; } if (!visto) { ult = t; return; }
      if (n > 8 && dt < 400) { tarde += dt > 58 ? 1 : -.4; if (tarde < 0) tarde = 0; if (tarde > 14 && MODO !== 'viva') { escala *= .7; const q = s.q; para(); if (escala > .3) { cola.push({ e: cv, q, w: s.w / .7 * .7, vivir: 1 }); if (!anda) trabaja(); } return; } } ult = t;
      const a = (t - t0) / 1000, meta = [Math.sin(a * .31) * .022 + puntero[0] * .03, Math.cos(a * .23) * .012 + puntero[1] * .018], antes = cam.slice(); cam = [0, 1].map(i => cam[i] + (meta[i] - cam[i]) * .16);
      alumbra(s, 3 + a, hora(), cam, antes, true); copia(cv, s);
    }; v.id = requestAnimationFrame(paso);
  }
  // Apagar: vuelve el dibujo
  function apagar() { para(); cola = []; gl = null; P = {}; document.querySelectorAll('canvas.luz').forEach(c => { if (c.svg) { c.replaceWith(c.svg); } }); document.querySelectorAll('svg[data-luz]').forEach(e => { e.enCola = false; }); }
  function cambia() { if (!activa()) { const g = gl; apagar(); if (g) { gl = g; const x = gl.getExtension('WEBGL_lose_context'); gl = null; lz = null; if (x) x.loseContext(); } HECHO.clear(); } else mira(); }
  addEventListener('pointermove', e => { puntero = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; }, { passive: true });
  let hay = false; new MutationObserver(() => { if (!hay) { hay = true; queueMicrotask(() => { hay = false; mira(); }); } }).observe(document.body, { childList: true, subtree: true });
  window.Luz = { cambia, mira, set hora(h) { horaFija = h; HECHO.clear(); if (viva) viva.s.n = 0; }, get estado() { return { encendida: !!gl, medio, viva: !!viva, cola: cola.length + (anda ? 1 : 0), guardadas: HECHO.size, escala }; } };
  mira();
})();
