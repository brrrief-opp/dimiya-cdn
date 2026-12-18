/* DIMIYA solution hero — "work stream" (rebuilt to match the reference hero 1:1, in DIMIYA colours).
   25k grains travel along a journey curve (1200 × 300 journey units) inside a twisting tube made of five
   spiral arms: wide and loose on the left, tight on the right. Perspective camera (fov 45°, yaw −20°,
   pitch 10°). Grains are tiny crisp "bullets" with a faint halo and a white glint, coloured along the
   stream by the page palette (data-palette). They slow down at four stations.
   Roughly every second a grain raises a badge (data-tags: [label, event]); its neighbours pulse brighter
   and the rest of the stream eases into a soft depth-of-field until the badges leave.
   WebGL2; without it the hero keeps its gradient background only. */
(() => {
  'use strict';
  const host = document.querySelector('[data-sol-dust]');
  if (!host) return;
  const cv = host.querySelector('canvas'), layer = host.querySelector('.sol-tags');
  layer.dataset.v = 'b';   /* tag style: B · Glass */
  const header = host.closest('header');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) { host.classList.add('is-fallback'); return; }

  /* ---------------- parameters (reference values) ---------------- */
  const S = { count: 25000, speed: .013, band: 90, bandL: 2.45, bandR: .45, liftL: -40, liftR: -184, nodeSlow: .2, nodeW: 28, twist: 1.25, spin: 0, wobble: 8.5, fadeIn: .15, fadeOut: .045 };
  const SP = { depth: 1.6, scatter: .15, fov: 45, yaw: -20, pitch: 10, zoom: 1, yScale: 1, spanX: 1.45, shiftX: 0 };
  const LT = { dot: 5.5, sizeJitter: 1, alpha: .66, depthFade: 4, halo: 2.25, haloA: .05, bullet: .35, glint: .15, glintSize: .3 };
  const PU = { radius: .8, strength: 1.7, attack: .2, decay: .5, stagger: .3 };
  const FO = { floor: .3, radius: 3.5, in: 1.2, out: 1.8, breath: .25, period: 3.5 };
  let FL = 0, FR = 1e9;
  const NO = { every: 1, hold: 4, work: 1.8, max: 2, gapX: 90, gapY: 76, margin: .12 };
  const AR = { branches: 5, spread: 1.2, power: 5, taper: 25, swirl: 1.4 };
  const INTRO = 4;                                         // s, quart ease, left → right
  const small = innerWidth < 768;
  if (small) { S.count = 12000; NO.max = 1; }
  const CURVE = [[0, 236], [80, 232], [288, 220], [496, 196], [704, 164], [912, 124], [1120, 84], [1200, 70]];
  /* XF = [mirror x, rotate°, scale, shift x, shift y]; GA = density gathering [strength, period s, waves along the stream] */
  let XF = [1, 0, 1, 0, 0], GA = [0, 1, 0];
  { const r = XF[1] * Math.PI / 180, c = Math.cos(r) * XF[2], sn = Math.sin(r) * XF[2]; XF.m = [c * XF[0], -sn, sn * XF[0], c]; }
  const NODES = [0, 1, 2, 3].map(k => 80 + 346.6666667 * k);

  /* ---------------- palette ---------------- */
  const lin = h => [1, 3, 5].map(i => { const n = parseInt(h.slice(i, i + 2), 16) / 255; return n <= .04045 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4); });
  const HEX = (host.dataset.palette || '#FF9A2E,#F44B86,#D945B5,#8463F5,#2F98FF').split(',');
  const PAL = HEX.map(lin);
  const palHex = u => { if (!isFinite(u)) u = .5; const n = HEX.length - 1, x = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(x), k = x - i; const a = HEX[i], b = HEX[i + 1]; const c = j => Math.round(parseInt(a.slice(j, j + 2), 16) + (parseInt(b.slice(j, j + 2), 16) - parseInt(a.slice(j, j + 2), 16)) * k); return `rgb(${c(1)},${c(3)},${c(5)})`; };
  const TAGS = JSON.parse(host.dataset.tags || '[]');
  host.style.setProperty('--g1', HEX[0]); host.style.setProperty('--g2', HEX[2] || HEX[0]); host.style.setProperty('--g3', HEX[HEX.length - 1]);

  /* ---------------- grains ---------------- */
  const rnd = x => { const t = 43758.5453 * Math.sin(12.9898 * x + 78.233); return t - Math.floor(t); };
  const N = S.count;
  const U = new Float32Array(N), SPD = new Float32Array(N), ARM = new Float32Array(N), JIT = new Float32Array(N * 3), GR = new Float32Array(N * 3);
  const signedPow = x => Math.pow(rnd(x), AR.power) * (rnd(x + .5) < .5 ? -1 : 1);
  for (let r = 0; r < N; r++) {
    const t = 3.7 * r;
    U[r] = rnd(1.9 * r); SPD[r] = .75 + .5 * rnd(3.7 * r + 3);
    ARM[r] = Math.floor(rnd(t + 21) * AR.branches) / AR.branches;
    JIT[3 * r] = signedPow(t + 31); JIT[3 * r + 1] = signedPow(t + 33); JIT[3 * r + 2] = signedPow(t + 35);
    GR[3 * r] = rnd(t + 9) - .5; GR[3 * r + 1] = t % 6.2832; GR[3 * r + 2] = 1 - LT.sizeJitter + rnd(7.1 * r + .3) * LT.sizeJitter;
  }
  // station slow-down lookup
  const SLOWT = new Float32Array(513);
  for (let e = 0; e <= 512; e++) { const x = e / 512 * 1200; let d = 1e9; for (const n of NODES) d = Math.min(d, Math.abs(x - n)); SLOWT[e] = 1 - S.nodeSlow * Math.exp(-(d * d) / (S.nodeW * S.nodeW)); }
  // twist table (swirl tightens where the tube narrows)
  const es = 1 / (1 + AR.taper);
  const bandAt = u => S.band * (S.bandR + (S.bandL - S.bandR) * ((1 / (1 + AR.taper * u) - es) / (1 - es)));
  const TW = new Float32Array(65); { let c = 0; TW[0] = 0; for (let e = 1; e <= 64; e++) { c += Math.pow(bandAt(1) / bandAt((e - .5) / 64), AR.swirl); TW[e] = c; } for (let e = 1; e <= 64; e++) TW[e] /= c; }
  const twistAt = u => { const f = Math.min(Math.max(u, 0), 1) * 64, k = Math.min(63, Math.floor(f)); return TW[k] + (TW[k + 1] - TW[k]) * (f - k); };
  const curveY = x => {
    let i = 0; while (i < CURVE.length - 2 && CURVE[i + 1][0] <= x) i++;
    const p0 = (CURVE[i - 1] || CURVE[i])[1], p1 = CURVE[i][1], p2 = CURVE[i + 1][1], p3 = (CURVE[i + 2] || CURVE[i + 1])[1];
    const s = Math.max(0, Math.min(1, (x - CURVE[i][0]) / (CURVE[i + 1][0] - CURVE[i][0]))), s2 = s * s;
    return .5 * (2 * p1 + (-p0 + p2) * s + (2 * p0 - 5 * p1 + 4 * p2 - p3) * s2 + (-p0 + 3 * p1 - 3 * p2 + p3) * s2 * s);
  };

  /* ---------------- shaders ---------------- */
  const f = v => Number.isInteger(v) ? v + '.0' : String(v);
  const VS = `#version 300 es
  precision highp float;
  const float TAU=6.283185307179586;
  const vec2 CURVE[8]=vec2[8](${CURVE.map(([x, y]) => `vec2(${f(x)},${f(y)})`).join(',')});
  uniform mat4 uView, uProj; uniform float uTime, uSize, uDpr, uCam, uYS, uIntro, uFocus;
  uniform float uTw[65]; uniform vec2 uViewDir; uniform vec4 uBox; uniform vec2 uRes;
  uniform int uPulses; uniform vec4 uPP[8]; uniform vec2 uPA[8]; uniform float uPPh[8];
  in float aU; in float aArm; in vec3 aJ; in vec3 aG;
  out float vU; out float vA;
  float curveY(float x){
    int i=0; for(int k=0;k<6;k++){ if(CURVE[k+1].x>x) break; i=k+1; }
    float p0=CURVE[max(i-1,0)].y, p1=CURVE[i].y, p2=CURVE[i+1].y, p3=CURVE[min(i+2,7)].y;
    float s=clamp((x-CURVE[i].x)/(CURVE[i+1].x-CURVE[i].x),0.,1.);
    return .5*(2.*p1+(-p0+p2)*s+(2.*p0-5.*p1+4.*p2-p3)*s*s+(-p0+3.*p1-3.*p2+p3)*s*s*s);
  }
  float bandAt(float u){ float e=${f(es)}; return ${f(S.band)}*(${f(S.bandR)}+${f(S.bandL - S.bandR)}*((1./(1.+${f(AR.taper)}*u)-e)/(1.-e))); }
  float twistAt(float u){ float q=clamp(u,0.,1.)*64.; int k=min(63,int(floor(q))); return mix(uTw[k],uTw[k+1],q-float(k)); }
  float ss(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
  void main(){
    // intro: a front sweeps left → right; grains it has passed fade in and swell out from the tube's axis
    float front=uIntro*2.06-aU; float reveal=smoothstep(0.,1.,front); float settle=smoothstep(0.,1.,front-.05);
    float u=clamp(aU-(1.-settle)*.06,0.,1.);
    float gather=${f(GA[0])}*pow(.5+.5*sin(TAU*(uTime/${f(GA[1])}-u*${f(GA[2])})),6.);
    float band=bandAt(u)*mix(.4,1.,settle)*(1.-gather);
    float th=aArm*TAU+twistAt(u)*${f(S.twist)}*TAU+uTime*${f(S.spin)};
    vec3 o=aJ*${f(AR.spread)}*band;
    float px=u*1200.;
    float offY=sin(th)*band+o.y;
    float py=curveY(px)-mix(${f(S.liftL)},${f(S.liftR)},u)+offY+sin(uTime*1.3+aG.y)*${f(S.wobble)};
    float pz=(cos(th)*band+o.z)*${f(SP.depth)}+aG.x*band*${f(SP.scatter)};
    float wx=((px+o.x)/1200.)*12.*${f(SP.spanX)}-6.+${f(SP.shiftX)};
    vec3 world=vec3(wx,(150.-py)*.01*uYS,pz*.01);
    world.xy=vec2(${f(XF.m[0])}*world.x+${f(XF.m[1])}*world.y,${f(XF.m[2])}*world.x+${f(XF.m[3])}*world.y)+vec2(${f(XF[3])},${f(XF[4])});
    float depth=offY*.01*uYS*uViewDir.x-pz*.01*uViewDir.y;
    // pulses: a badge briefly brightens the grains around the one that raised it
    float boost=0.;
    for(int k=0;k<8;k++){
      if(k>=uPulses) break;
      vec3 d=world-uPP[k].xyz; float d2=dot(d,d)/${f(PU.radius * PU.radius)};
      float t=uPA[k].x-sqrt(d2)*${f(PU.stagger * 1000)};
      if(t<=0.) continue;
      float env=1.; if(t<${f(PU.attack * 1000)}){ float q=t/${f(PU.attack * 1000)}; env=q*(2.-q); }
      if(uPA[k].y>=0.) env*=max(0.,1.-uPA[k].y/${f(PU.decay * 1000)});
      if(env<=0.) continue;
      boost=max(boost,env*exp(-d2));
    }
    boost*=${f(PU.strength)};
    // depth of field around the badges
    float light=0.;
    for(int k=0;k<8;k++){
      if(k>=uPulses) break;
      vec3 d=world-uPP[k].xyz;
      float env=smoothstep(0.,1.,uPA[k].x/${f(FO.in * 1000)});
      if(uPA[k].y>=0.) env*=1.-smoothstep(0.,1.,uPA[k].y/${f(FO.out * 1000)});
      float br=1.+${f(FO.breath)}*sin(uTime*TAU/${f(FO.period)}+uPPh[k]);
      light+=env/(1.+dot(d,d)/(${f(FO.radius * FO.radius)}*br*br));
    }
    float focus=mix(1.,mix(${f(FO.floor)},1.,min(light,1.)),uFocus);
    vec4 mv=uView*vec4(world,1.); gl_Position=uProj*mv;
    float size=uSize*uDpr*aG.z*(1.+boost*.6)*(uCam/-mv.z)*${f(LT.halo)};
    gl_PointSize=size;
    // keep the hero copy readable
    vec2 sp=(gl_Position.xy/gl_Position.w*vec2(.5,-.5)+.5)*uRes;
    vec2 b=(sp-uBox.xy)/max(uBox.zw-uBox.xy,vec2(1.));
    float inBox=ss(0.,.12,min(min(b.x,1.-b.x),min(b.y,1.-b.y)));
    vU=aU;
    float shade=clamp(1.-${f(LT.depthFade)}*depth/uCam,0.,1.4);
    vA=(1.+gather*1.2)*min(min(1.,aU/${f(S.fadeIn)}),min(1.,(1.-aU)/${f(S.fadeOut)}))*shade*(1.+boost*.9)*reveal*focus*(1.-.7*inBox);
  }`;
  const FS = `#version 300 es
  precision highp float;
  uniform vec3 uC[5];
  in float vU; in float vA; out vec4 o;
  vec3 pal(float t){ t=clamp(t,0.,1.)*4.; int i=min(3,int(floor(t))); return mix(uC[i],uC[i+1],t-float(i)); }
  vec3 toSrgb(vec3 c){ return mix(pow(c,vec3(.41666))*1.055-vec3(.055),c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
  void main(){
    vec2 pc=gl_PointCoord-.5; float d=length(pc)*2.; if(d>1.) discard;
    vec3 c=pal(vU);
    float dc=d*${f(LT.halo)};
    float halo=exp(-d*d*5.)*(1.-d)*${f(LT.haloA)};
    float db=dc/${f(LT.bullet)}; float aa=fwidth(db);
    float core=1.-smoothstep(1.-aa,1.+aa,db);
    c=mix(c,vec3(1.),${f(LT.glint)}*(1.-smoothstep(0.,${f(LT.glintSize)},db)));
    float s=max(core,halo);
    float a=clamp(s*${f(LT.alpha)}*vA,0.,1.);
    o=vec4(toSrgb(c)*a,a);
  }`;
  const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  let pr;
  try { pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); }
  catch (e) { console.warn(e); host.classList.add('is-fallback'); return; }
  gl.useProgram(pr);
  const L = n => gl.getUniformLocation(pr, n);
  const attr = (name, data, size, usage) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage || gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return b; };
  const bU = attr('aU', U, 1, gl.DYNAMIC_DRAW); attr('aArm', ARM, 1); attr('aJ', JIT, 3); attr('aG', GR, 3);
  gl.uniform3fv(L('uC'), new Float32Array([].concat(...[0, 1, 2, 3, 4].map(i => PAL[i] || PAL[PAL.length - 1]))));
  gl.uniform1fv(L('uTw'), TW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  /* ---------------- camera ---------------- */
  let W = 1, H = 1, dpr = 1, CAM = 8, YS = 1, box = [0, 0, 0, 0];
  const V = new Float32Array(16), P = new Float32Array(16), M = new Float32Array(16);
  const camera = () => {
    const asp = W / H, K = SP.fov * Math.PI / 180, J = SP.yaw * Math.PI / 180, Z = SP.pitch * Math.PI / 180;
    CAM = 6 / asp / Math.tan(K / 2) * SP.zoom; YS = 6 / asp / 1.5 * SP.yScale;
    const ex = Math.sin(J) * Math.cos(Z) * CAM, ey = Math.sin(Z) * CAM, ez = Math.cos(J) * Math.cos(Z) * CAM;
    // view = inverse(lookAt(eye → origin))
    let zx = ex, zy = ey, zz = ez; const zl = Math.hypot(zx, zy, zz); zx /= zl; zy /= zl; zz /= zl;
    let xx = zz, xy = 0, xz = -zx; const xl = Math.hypot(xx, xy, xz); xx /= xl; xy /= xl; xz /= xl;   // up × z
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    V.set([xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0, -(xx * ex + xy * ey + xz * ez), -(yx * ex + yy * ey + yz * ez), -(zx * ex + zy * ey + zz * ez), 1]);
    const fo = 1 / Math.tan(K / 2), n = .1, fa = 200;
    P.set([fo / asp, 0, 0, 0, 0, fo, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += P[k * 4 + r] * V[c * 4 + k]; M[c * 4 + r] = s; }
    gl.uniformMatrix4fv(L('uView'), false, V); gl.uniformMatrix4fv(L('uProj'), false, P);
    gl.uniform1f(L('uCam'), CAM); gl.uniform1f(L('uYS'), YS);
    gl.uniform2f(L('uViewDir'), Math.sin(Z), Math.cos(J) * Math.cos(Z));
  };
  let TB = [];
  const size = () => {
    const lg = header.querySelector('.mshl'); host.style.bottom = (lg ? lg.offsetHeight : 0) + 'px';
    const r = host.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr); gl.viewport(0, 0, cv.width, cv.height); camera();
    const tx = header.querySelector('.hero-content');
    box = [0, 0, 0, 0];
    /* tags stay inside the content frame even though the field runs full width */
    { const fr = host.closest('header').querySelector('.container'); const f = fr ? fr.getBoundingClientRect() : r, cs = fr ? getComputedStyle(fr) : null;
      FL = Math.max(0, f.left - r.left + (cs ? parseFloat(cs.paddingLeft) : 0)); FR = Math.min(W, f.right - r.left - (cs ? parseFloat(cs.paddingRight) : 0)); }
    if (tx && !small) { /* 14 Dec: the hero text block is now full width (H1 in two lines), so measure the text itself, not its box */
      const rg = document.createRange(); let L0 = 1e9, T0 = 1e9, R0 = -1e9, B0 = -1e9;
      TB = []; tx.querySelectorAll('.kicker, h1, p, .hero-buttons, .ms-hero-lead').forEach(el => { rg.selectNodeContents(el); const q = rg.getBoundingClientRect(); if (!q.width) return; TB.push([q.left - r.left - 32, q.top - r.top - 24, q.right - r.left + 40, q.bottom - r.top + 24]); L0 = Math.min(L0, q.left); T0 = Math.min(T0, q.top); R0 = Math.max(R0, q.right); B0 = Math.max(B0, q.bottom); });
      const t = R0 > L0 ? { left: L0, top: T0, right: R0, bottom: B0 } : tx.getBoundingClientRect();
      /* keep the column under the text clear too: tags only to the right of the lead and the buttons */
      { let lr = -1e9; tx.querySelectorAll('p, .hero-buttons, .ms-hero-lead').forEach(el => { rg.selectNodeContents(el); const q = rg.getBoundingClientRect(); if (q.width) lr = Math.max(lr, q.right); });
        if (lr > -1e9) TB.push([t.left - r.left - 32, t.top - r.top - 24, lr - r.left + 40, H + 100]); }
      box = [t.left - r.left - 32, t.top - r.top - 32, t.right - r.left + 40, t.bottom - r.top + 32]; }
    gl.uniform1f(L('uDpr'), dpr); gl.uniform1f(L('uSize'), LT.dot); gl.uniform2f(L('uRes'), W, H); gl.uniform4f(L('uBox'), box[0], box[1], box[2], box[3]);
  };
  const world = (i, H_) => {
    const s = U[i], l = bandAt(s) * (1 - GA[0] * Math.pow(.5 + .5 * Math.sin(6.2832 * (H_ / GA[1] - s * GA[2])), 6)), th = ARM[i] * 6.2832 + twistAt(s) * S.twist * 6.2832 + H_ * S.spin;
    const jx = JIT[3 * i] * AR.spread * l, jy = JIT[3 * i + 1] * AR.spread * l, jz = JIT[3 * i + 2] * AR.spread * l;
    const px = 1200 * s, p = Math.sin(th) * l + jy;
    const g = curveY(px) - (S.liftL + (S.liftR - S.liftL) * s) + p + Math.sin(1.3 * H_ + GR[3 * i + 1]) * S.wobble;
    const x = (Math.cos(th) * l + jz) * SP.depth + GR[3 * i] * l * SP.scatter;
    const wx = (px + jx) / 1200 * 12 * SP.spanX - 6 + SP.shiftX, wy = (150 - g) * .01 * YS, m = XF.m;
    return [m[0] * wx + m[1] * wy + XF[3], m[2] * wx + m[3] * wy + XF[4], .01 * x];
  };
  const screen = w => { const [x, y, z] = w; const cx = M[0] * x + M[4] * y + M[8] * z + M[12], cy = M[1] * x + M[5] * y + M[9] * z + M[13], cw = M[3] * x + M[7] * y + M[11] * z + M[15]; return [(cx / cw * .5 + .5) * W, (-(cy / cw) * .5 + .5) * H]; };

  /* ---------------- badges ---------------- */
  const CHECK = '<svg viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4"/><path d="M2.3 4.1 3.4 5.2 5.7 2.7"/></svg>';
  let notes = [], pulses = [], nextFire = 0, nextId = 1, focus = 0, ti = 0;
  const inText = (x, y) => TB.some(b => x > b[0] && x < b[2] && y > b[1] && y < b[3]);   // 14 Dec: per text line block, so tags can sit right of the lead and buttons
  const fire = (now, Ht) => {
    if (!TAGS.length) return;
    const busy = new Set(notes.map(n => n.grain)), start = (Math.random() * N) | 0;
    for (let s = 0; s < N; s++) {
      const o = (start + s) % N; if (busy.has(o) || U[o] < NO.margin || U[o] > 1 - NO.margin) continue;
      const [x, y] = screen(world(o, Ht));
      if (x < FL + 24 || x > FR - 280 || y < NO.gapY * 1.5 || y > H - NO.gapY || inText(x, y)) continue;
      if (notes.some(n => Math.abs(x - n.sx) < 300 && Math.abs(y - n.sy) < NO.gapY)) continue;   // our pills are longer than the reference's
      const [a, b] = TAGS[ti++ % TAGS.length], id = nextId++, col = palHex(U[o]);
      const el = document.createElement('div'); el.className = 'sol-tag';
      el.style.setProperty('--c', col);
      el.innerHTML = `<i class="sol-tag-pt" style="--c:${col}"></i><i class="sol-tag-lead"></i><span class="sol-tag-chip"><span class="sol-tag-ico">${a.trim().charAt(0)}</span><span class="sol-tag-st"><i class="sol-spin"></i>${CHECK}</span><span class="sol-tag-tx"><b class="t-caption">${a}</b><span class="t-body-s">${b}</span></span><span class="sol-tag-time t-caption">now</span><i class="sol-tag-bar"></i></span>`;
      el.style.transform = `translate(${x}px,${y}px)`;
      layer.appendChild(el); requestAnimationFrame(() => el.classList.add('is-in'));
      setTimeout(() => el.classList.add('is-done'), NO.work * 1000);
      notes.push({ id, grain: o, start: now, lastU: U[o], sx: x, sy: y, el });
      pulses.push({ id, grain: o, start: now, end: null }); return;
    }
  };

  /* ---------------- loop ---------------- */
  let last = 0, t0 = 0, introMs = 0, vis = true, raf = 0;
  const PP = new Float32Array(32), PA = new Float32Array(16), PPh = new Float32Array(8);
  const frame = now => {
    if (!t0) t0 = now;
    const q = last ? Math.min(now - last, 50) : 0, dt = RM ? 0 : q / 1000; last = now;
    const Ht = RM ? 20 : (now - t0) / 1000; introMs += RM ? 1e9 : q;
    const pr_ = Math.min(1, introMs / 1000 / INTRO), intro = 1 - Math.pow(1 - pr_, 4);
    if (dt > 0) {
      const e = S.speed * dt;
      for (let t = 0; t < N; t++) { const r = 512 * U[t], a = r | 0; let v = U[t] + e * SPD[t] * (SLOWT[a] + (SLOWT[a + 1] - SLOWT[a]) * (r - a)); if (v >= 1) v -= 1; U[t] = v; }
      gl.bindBuffer(gl.ARRAY_BUFFER, bU); gl.bufferSubData(gl.ARRAY_BUFFER, 0, U);
    }
    // retire badges (hold over, grain wrapped, or crowding a newer one)
    const hold = NO.hold * 1000;
    notes = notes.filter(n => {
      if (now - n.start >= hold || U[n.grain] < n.lastU) { n.el.classList.remove('is-in'); n.el.classList.add('is-out'); const el = n.el; setTimeout(() => el.remove(), 400); pulses.forEach(p => { if (p.id === n.id && p.end === null) p.end = now; }); return false; }
      return true;
    });
    if (!RM && pr_ >= 1 && now >= nextFire && notes.length < NO.max) { fire(now, Ht); nextFire = now + NO.every * 1000 * (.6 + .8 * Math.random()); }
    pulses = pulses.filter(p => p.end === null || now - p.end < PU.decay * 1000 + 3 * PU.stagger * 1000).slice(-8);
    const active = pulses.some(p => p.end === null || now - p.end < FO.out * 1000) ? 1 : 0;
    focus += (active - focus) * (1 - Math.exp(-q / 1000 / Math.max(active ? FO.in : FO.out, .001)));
    pulses.forEach((p, k) => { const w = world(p.grain, Ht); PP.set([w[0], w[1], w[2], 1200 * U[p.grain]], 4 * k); PA.set([now - p.start, p.end === null ? -1 : now - p.end], 2 * k); PPh[k] = 2.39 * p.id; });
    gl.uniform1i(L('uPulses'), pulses.length); gl.uniform4fv(L('uPP'), PP); gl.uniform2fv(L('uPA'), PA); gl.uniform1fv(L('uPPh'), PPh);
    gl.uniform1f(L('uFocus'), focus); gl.uniform1f(L('uTime'), Ht); gl.uniform1f(L('uIntro'), intro);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    for (const n of notes) { n.lastU = U[n.grain]; const [x, y] = screen(world(n.grain, Ht)); n.sx = x; n.sy = y; n.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      /* keep the whole chip inside the content frame: slide it back when it would cross an edge */
      const ch = n.ch || (n.ch = n.el.querySelector('.sol-tag-chip')); if (!n.w) { n.w = ch.offsetWidth; n.l = ch.offsetLeft; }
      let dx = Math.min(0, FR - (x + n.l + n.w)); dx += Math.max(0, FL - (x + n.l + dx)); ch.style.setProperty('--dx', dx.toFixed(1) + 'px');
      if ((x < FL || x > FR) && !n.el.classList.contains('is-out')) n.start = -1e9; }
    /* two chips drifting into each other: the older one leaves */
    for (let i = 0; i < notes.length; i++) for (let j = i + 1; j < notes.length; j++) { const a = notes[i], b = notes[j];
      if (Math.abs(a.sx - b.sx) < Math.max(a.w || 260, b.w || 260) + 12 && Math.abs(a.sy - b.sy) < 56) (a.start < b.start ? a : b).start = -1e9; }
    raf = vis && !RM ? requestAnimationFrame(frame) : 0;
  };
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf && !RM) { last = 0; raf = requestAnimationFrame(frame); } }).observe(host);
  new ResizeObserver(() => { size(); if (RM) frame(performance.now()); }).observe(host);
  size();
  raf = requestAnimationFrame(frame);
})();
