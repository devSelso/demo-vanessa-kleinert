// Cena 3D: "ponto de partida". Esfera organica (ruido em shader, fresnel azul-noite / verde-agua / ambar),
// particulas e aneis em orbita, etiquetas de queixa (so palavras) e 4 nos dos passos da consulta.
// Importa so o necessario do Three.js. Carregada com import dinamico depois do conteudo.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, IcosahedronGeometry, ShaderMaterial, Mesh, Color,
  BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, TorusGeometry, MeshBasicMaterial,
  SpriteMaterial, Sprite, CanvasTexture, SphereGeometry, Line, LineBasicMaterial, Vector3, Quaternion,
  SRGBColorSpace, MathUtils,
} from 'three';

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const VERT = /* glsl */ `
uniform float uTime; uniform float uAmp; uniform float uMouseStr; uniform vec3 uMouseDir;
varying vec3 vNormal; varying vec3 vViewDir; varying float vD;
${NOISE}
float disp(vec3 n){
  float a=snoise(n*1.25+vec3(0.,0.,uTime*.22));
  float b=snoise(n*2.9-vec3(uTime*.35,0.,0.))*.2;
  float m=pow(max(dot(n,uMouseDir),0.),5.)*uMouseStr;
  return (a+b)*uAmp+m*.3;
}
void main(){
  vec3 n=normalize(position);
  float d=disp(n);
  vec3 p=n*(1.+d);
  vec3 t=normalize(cross(n,abs(n.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.)));
  vec3 bt=normalize(cross(n,t));
  float e=.03;
  vec3 n1=normalize(n+t*e); vec3 n2=normalize(n+bt*e);
  vec3 p1=n1*(1.+disp(n1)); vec3 p2=n2*(1.+disp(n2));
  vec3 nn=normalize(cross(p1-p,p2-p)); if(dot(nn,n)<0.) nn=-nn;
  vNormal=normalize(normalMatrix*nn);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vViewDir=normalize(-mv.xyz); vD=d;
  gl_Position=projectionMatrix*mv;
}`;

const FRAG = /* glsl */ `
uniform vec3 uNavy; uniform vec3 uTeal; uniform vec3 uAmber; uniform float uPasso;
varying vec3 vNormal; varying vec3 vViewDir; varying float vD;
void main(){
  vec3 N=normalize(vNormal); vec3 V=normalize(vViewDir);
  float fr=pow(1.-max(dot(N,V),0.),2.3);
  vec3 L1=normalize(vec3(-.55,.7,.55)); vec3 L2=normalize(vec3(.85,-.55,.35));
  float d1=max(dot(N,L1),0.); float d2=max(dot(N,L2),0.);
  vec3 col=mix(uNavy*1.2,uNavy*3.4,d1*.85);
  col=mix(col,uTeal,smoothstep(.12,.95,fr)*.92);
  col+=uTeal*pow(d1,7.)*.28;
  col=mix(col,uAmber,pow(d2,4.)*smoothstep(.25,.85,fr)*.95);
  col+=uAmber*smoothstep(.12,.4,vD)*.1;
  col=mix(col,uAmber,uPasso*.12*fr);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`;

const QUEIXAS = ['cansaço', 'pressão', 'exames', 'receita', 'dor de cabeça'];
const MODOS = {
  heroi: { rotulos: 'orbita', claro: 0, passos: 0, conv: 0 },
  motivos: { rotulos: 'anel', claro: 1, passos: 0, conv: 0 },
  passos: { rotulos: 'nada', claro: 0, passos: 1, conv: 0 },
  canto: { rotulos: 'orbita', claro: 1, passos: 0, conv: 0 },
  cta: { rotulos: 'nada', claro: 0, passos: 0, conv: 1 },
};
const lerp = MathUtils.lerp;
const NAVY = '#0F2A44', TEAL = '#1FB5A6', AMBAR = '#F2B84B', GELO = '#F6F8FA';

function criaRotulo(texto) {
  const c = document.createElement('canvas');
  const x = c.getContext('2d');
  const fonte = '600 30px "Inter Variable", Inter, system-ui, sans-serif';
  x.font = fonte;
  const w = Math.ceil(x.measureText(texto).width) + 70;
  c.width = w; c.height = 72;
  x.font = fonte;
  x.fillStyle = 'rgba(246,248,250,0.96)';
  x.beginPath(); x.roundRect(2, 2, w - 4, 68, 34); x.fill();
  x.fillStyle = TEAL; x.beginPath(); x.arc(30, 36, 8, 0, 7); x.fill();
  x.fillStyle = NAVY; x.textBaseline = 'middle'; x.fillText(texto, 48, 38);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  const mat = new SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false });
  const s = new Sprite(mat);
  s.scale.set((w / 72) * 0.29, 0.29, 1);
  s.renderOrder = 10;
  return s;
}

export async function iniciar({ celular }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: !celular, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return false;
  }
  if (!renderer.getContext()) return false;
  if (document.fonts) await document.fonts.ready;

  const html = document.documentElement;
  const dprMax = celular ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprMax));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = 'cena';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const cena = new Scene();
  const FOV = 35, CAM = 12;
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.z = CAM;
  const halfH = Math.tan(MathUtils.degToRad(FOV / 2)) * CAM;

  const raiz = new Group();      // posicao e escala (segue o "slot")
  const tilt = new Group();      // inclinacao pelo mouse
  raiz.add(tilt); cena.add(raiz);

  /* esfera organica */
  const uni = {
    uTime: { value: 0 }, uAmp: { value: 0.13 }, uMouseStr: { value: 0 }, uMouseDir: { value: new Vector3(0, 0, 1) },
    uNavy: { value: new Color(NAVY) }, uTeal: { value: new Color(TEAL) }, uAmber: { value: new Color(AMBAR) }, uPasso: { value: 0 },
  };
  const blob = new Mesh(
    new IcosahedronGeometry(1, celular ? 14 : 30),
    new ShaderMaterial({ uniforms: uni, vertexShader: VERT, fragmentShader: FRAG }),
  );
  tilt.add(blob);

  /* particulas em orbita */
  const nPts = celular ? 260 : 720;
  const pos = new Float32Array(nPts * 3), cor = new Float32Array(nPts * 3);
  const pos2 = new Float32Array(nPts * 3);
  const cT = new Color(TEAL), cA = new Color(AMBAR);
  let k1 = 0, k2 = 0;
  const planos = [0.35, -0.6, 1.1];
  for (let i = 0; i < nPts; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1.75 + Math.pow(Math.random(), 2) * 0.95;
    const inc = planos[i % 3];
    const th = (Math.random() - 0.5) * 0.22;
    let x = Math.cos(a) * r, y = th, z = Math.sin(a) * r;
    const y2 = y * Math.cos(inc) - z * Math.sin(inc), z2 = y * Math.sin(inc) + z * Math.cos(inc);
    y = y2; z = z2;
    const u = Math.random();
    if (u < 0.7) {
      const c = u < 0.08 ? cA : cT;
      pos[k1 * 3] = x; pos[k1 * 3 + 1] = y; pos[k1 * 3 + 2] = z;
      cor[k1 * 3] = c.r; cor[k1 * 3 + 1] = c.g; cor[k1 * 3 + 2] = c.b; k1++;
    } else { pos2[k2 * 3] = x; pos2[k2 * 3 + 1] = y; pos2[k2 * 3 + 2] = z; k2++; }
  }
  const g1 = new BufferGeometry();
  g1.setAttribute('position', new Float32BufferAttribute(pos.slice(0, k1 * 3), 3));
  g1.setAttribute('color', new Float32BufferAttribute(cor.slice(0, k1 * 3), 3));
  const g2 = new BufferGeometry();
  g2.setAttribute('position', new Float32BufferAttribute(pos2.slice(0, k2 * 3), 3));
  const tam = celular ? 0.05 : 0.04;
  const mP1 = new PointsMaterial({ size: tam, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false });
  const mP2 = new PointsMaterial({ size: tam * 0.8, color: GELO, transparent: true, opacity: 0.9, depthWrite: false });
  const orbita = new Group();
  orbita.add(new Points(g1, mP1), new Points(g2, mP2));
  tilt.add(orbita);

  /* aneis finos */
  const mAnel = new MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.5 });
  const aneis = new Group();
  const nAneis = celular ? 1 : 2;
  for (let i = 0; i < nAneis; i++) {
    const m = new Mesh(new TorusGeometry(2.05 + i * 0.35, 0.007, 6, 160), mAnel);
    m.rotation.set(1.2 + i * 0.7, 0.2, i * 1.1);
    aneis.add(m);
  }
  tilt.add(aneis);

  /* etiquetas (so palavras) */
  const nRot = celular ? 3 : 5;
  const rotulos = QUEIXAS.slice(0, nRot).map((t, i) => {
    const s = criaRotulo(t);
    tilt.add(s);
    return { s, fase: (i / nRot) * Math.PI * 2, vel: 0.16 + i * 0.025, r: 1.9 + (i % 3) * 0.22, inc: [0.5, -0.4, 0.9, -0.8, 0.2][i], alvo: new Vector3(), off: new Vector3() };
  });

  /* nos dos 4 passos */
  const nos = new Group();
  const mNo = [0, 1, 2, 3].map(() => new MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0 }));
  const esfNo = new SphereGeometry(0.13, 20, 20);
  const nosMesh = mNo.map((m, i) => { const n = new Mesh(esfNo, m); n.position.set(-2.45, 1.65 - i * 1.1, 0.2); nos.add(n); return n; });
  const mLinha = new LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0 });
  const lg = new BufferGeometry().setFromPoints([new Vector3(-2.45, 1.65, 0.2), new Vector3(-2.45, -1.65, 0.2)]);
  nos.add(new Line(lg, mLinha));
  raiz.add(nos);

  /* estado */
  let modo = window.__cenaModo || 'heroi';
  let passo = window.__cenaPasso || 0;
  const v = { x: 0, y: 0, s: 0, claro: 0, rot: 1, rotAnel: 0, passos: 0, conv: 0, giroPasso: 0 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, vel: 0 };
  let ultMouse = { x: 0, y: 0 };
  let scrollAnt = window.scrollY, velScroll = 0, tempo = 0, ultimo = performance.now(), ultFrame = 0;
  addEventListener('cena:modo', (e) => { modo = e.detail; });
  addEventListener('cena:passo', (e) => { passo = e.detail; });
  addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = -((e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });

  const slots = {};
  const acha = (k) => (slots[k] && slots[k].isConnected ? slots[k] : (slots[k] = document.querySelector(`[data-slot="${k}"]`)));

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  const tmpQ = new Quaternion();
  const tmpV = new Vector3();
  let alvoRotY = 0;

  function frame(agora) {
    requestAnimationFrame(frame);
    if (document.hidden) { ultimo = agora; return; }
    if (celular && agora - ultFrame < 33) return; // 30 fps no celular
    ultFrame = agora;
    const dt = Math.min((agora - ultimo) / 1000, 0.05);
    ultimo = agora;
    tempo += dt;
    const kk = (f) => 1 - Math.exp(-dt * f);

    const cfg = MODOS[modo] || MODOS.heroi;

    /* alvo de posicao/escala: o slot da secao ativa */
    let tx = v.x, ty = v.y, ts = 0;
    const el = acha(modo);
    const r = el ? el.getBoundingClientRect() : null;
    const lado = Math.min(r ? r.width : 0, r ? r.height : 0);
    if (r && lado > 8) {
      const cx = (r.left + r.width / 2) / innerWidth * 2 - 1;
      const cy = -((r.top + r.height / 2) / innerHeight * 2 - 1);
      tx = cx * halfH * camera.aspect;
      ty = cy * halfH;
      ts = ((lado / innerHeight) * 2 * halfH) / (modo === 'heroi' ? (celular ? 4.8 : 3.9) : (celular ? 5.4 : 4.3));
    }
    const kp = kk(modo === 'cta' || modo === 'heroi' ? 4 : 3.2);
    v.x = lerp(v.x, tx, kp); v.y = lerp(v.y, ty, kp); v.s = lerp(v.s, ts, kp);
    raiz.position.set(v.x, v.y, 0);
    raiz.scale.setScalar(Math.max(v.s, 0.0001));
    raiz.visible = v.s > 0.01;

    /* rolagem e mouse */
    const sy = window.scrollY;
    velScroll = lerp(velScroll, (sy - scrollAnt) / Math.max(dt, 0.001), kk(6));
    scrollAnt = sy;
    mouse.x = lerp(mouse.x, mouse.tx, kk(5)); mouse.y = lerp(mouse.y, mouse.ty, kk(5));
    mouse.vel = lerp(mouse.vel, Math.hypot(mouse.tx - ultMouse.x, mouse.ty - ultMouse.y) / Math.max(dt, 0.001), kk(8));
    ultMouse = { x: mouse.tx, y: mouse.ty };

    tilt.rotation.y = lerp(tilt.rotation.y, mouse.x * 0.55 + sy * 0.0007, kk(4));
    tilt.rotation.x = lerp(tilt.rotation.x, -mouse.y * 0.4 + 0.18, kk(4));
    alvoRotY = cfg.passos ? passo * (Math.PI / 2) : 0;
    v.giroPasso = lerp(v.giroPasso, alvoRotY, kk(2.4));
    blob.rotation.y = tempo * 0.12 + v.giroPasso;
    orbita.rotation.y = tempo * 0.07;
    orbita.rotation.z = Math.sin(tempo * 0.2) * 0.1;
    aneis.rotation.y = -tempo * 0.1;

    const forcaScroll = Math.min(Math.abs(velScroll) / 2400, 0.22);
    uni.uTime.value = tempo;
    uni.uAmp.value = lerp(uni.uAmp.value, 0.13 + forcaScroll + Math.min(mouse.vel * 0.05, 0.12), kk(5));
    tmpQ.copy(tilt.quaternion).multiply(blob.quaternion).invert();
    tmpV.set(mouse.x * 0.9, mouse.y * 0.9, 1).normalize().applyQuaternion(tmpQ);
    uni.uMouseDir.value.copy(tmpV);
    uni.uMouseStr.value = lerp(uni.uMouseStr.value, Math.min(Math.hypot(mouse.x, mouse.y) * 0.5 + 0.25, 1) * (v.s > 0.05 ? 1 : 0), kk(3));
    uni.uPasso.value = lerp(uni.uPasso.value, cfg.passos, kk(3));

    /* modo: claro/escuro, etiquetas, passos, convergencia */
    v.claro = lerp(v.claro, cfg.claro, kk(3));
    v.passos = lerp(v.passos, cfg.passos, kk(3));
    v.conv = lerp(v.conv, cfg.conv, kk(2.6));
    mP2.color.set(GELO).lerp(tmpColor.set(NAVY), v.claro);
    mP2.opacity = lerp(0.9, 0.55, v.claro);
    const escalaOrb = lerp(1, 0.28, v.conv);
    orbita.scale.setScalar(escalaOrb);
    aneis.scale.setScalar(lerp(1, 0.4, v.conv));
    const visRot = cfg.rotulos === 'nada' ? 0 : 1;
    v.rot = lerp(v.rot, visRot, kk(3));
    v.rotAnel = lerp(v.rotAnel, cfg.rotulos === 'anel' ? 1 : 0, kk(2.2));

    rotulos.forEach((o, i) => {
      const a = o.fase + tempo * o.vel;
      const ox = Math.cos(a) * o.r, oy = Math.sin(a) * o.r * Math.sin(o.inc), oz = Math.sin(a) * o.r * Math.cos(o.inc);
      const ar = o.fase + tempo * 0.1;
      const rx = Math.cos(ar) * 2.2, ry = Math.sin(ar) * 2.2 * 0.3, rz = Math.sin(ar) * 2.2 * 0.95;
      o.alvo.set(lerp(ox, rx, v.rotAnel), lerp(oy, ry, v.rotAnel), lerp(oz, rz, v.rotAnel));
      if (cfg.rotulos === 'nada') o.alvo.multiplyScalar(0.1);
      /* afasta levemente do ponteiro */
      o.s.getWorldPosition(tmpV); tmpV.project(camera);
      const dx = tmpV.x - mouse.x, dy = tmpV.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 0.35 && d > 0.001) { const f = (1 - d / 0.35) * 0.45; o.off.lerp(tmpV.set(dx / d * f, dy / d * f, 0), kk(6)); }
      else o.off.lerp(tmpV.set(0, 0, 0), kk(4));
      tmpV.copy(o.alvo).add(o.off);
      o.s.position.lerp(tmpV, kk(3));
      o.s.material.opacity = lerp(o.s.material.opacity, v.rot * (1 - v.conv), kk(4));
    });

    mAnel.color.set(TEAL).lerp(tmpColor.set('#0A766D'), v.claro);
    nosMesh.forEach((n, i) => {
      const ativo = i === passo;
      const m = mNo[i];
      m.opacity = v.passos;
      m.color.set(ativo ? AMBAR : TEAL);
      n.scale.setScalar(lerp(n.scale.x, ativo ? 1.9 : 1, kk(6)));
    });
    mLinha.opacity = v.passos * 0.55;
    nos.visible = v.passos > 0.01;
    /* pulso do nucleo na convergencia */
    if (v.conv > 0.01) blob.scale.setScalar(1 + Math.sin(tempo * 2.2) * 0.025 * v.conv);
    else blob.scale.setScalar(1);

    renderer.render(cena, camera);
    if (!html.classList.contains('webgl')) html.classList.add('webgl');
  }
  const tmpColor = new Color();
  requestAnimationFrame((t) => { ultimo = t; frame(t); });
  return true;
}
