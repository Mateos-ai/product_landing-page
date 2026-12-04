// Home closing band (from lab Direction B): the three-dot mark as three satin spheres, drawn by one hand-written fragment shader (no three.js).
// Amber = you, teal = on track, indigo = Mate, in the logo's L layout (r 27 in the 43..157 box). Mate breathes first,
// on track follows, you hold still. 30 fps cap, renders only while on screen, stops after one 12 s cycle (and again
// after a pointer visit). The SVG stays underneath and is shown again on any failure or context loss.
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const FS = `precision mediump float;varying vec2 v;uniform float t;uniform vec2 L;uniform float px;
vec4 ball(vec2 q,vec2 c,float r,vec3 col){vec2 d=q-c;float dd=length(d);float a=clamp((r-dd)/px,0.,1.);if(a<=0.)return vec4(0.);
float z=sqrt(max(r*r-dd*dd,0.));vec3 n=normalize(vec3(d,z));vec3 l=normalize(vec3(L,.85));float df=max(dot(n,l),0.);
vec3 h=normalize(l+vec3(0.,0.,1.));float sp=pow(max(dot(n,h),0.),36.)*.28;float rim=pow(1.-n.z,2.6)*.32;
vec3 o=col*(.58+.52*df)+vec3(.86,.84,1.)*rim*.6+vec3(sp);return vec4(o*a,a);}
void main(){vec2 q=v*1.3;float r=.4737;
float bm=1.+.035*sin(t*.5236);float bt=1.+.03*sin(t*.5236-1.4);
vec4 c=ball(q,vec2(.526,.526),r,vec3(1.,.549,.259));
vec4 c2=ball(q,vec2(-.526,-.526)+vec2(0.,.012*sin(t*.5236-1.4)),r*bt,vec3(.09,.745,.733));
vec4 c3=ball(q,vec2(.526,-.526),r*bm,vec3(.357,.325,.91));
vec4 o=c;o=o*(1.-c2.a)+c2;o=o*(1.-c3.a)+c3;gl_FragColor=o;}`;

export function mountMark(slot) {
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const ap = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(pr, 't'), uL = gl.getUniformLocation(pr, 'L'), uP = gl.getUniformLocation(pr, 'px');
  slot.appendChild(cv);
  let w = 0, lx = -.45, ly = .55, tx = lx, ty = ly, t0 = 0, last = 0, raf = 0, vis = true, until = 0;
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(2, Math.round(r.width * d)); if (W === w) return; w = W;
    cv.width = cv.height = W; gl.viewport(0, 0, W, W); gl.uniform1f(uP, 2.6 / W * 1.3);
  }
  function draw(t) { size(); lx += (tx - lx) * .12; ly += (ty - ly) * .12; gl.uniform1f(uT, t); gl.uniform2f(uL, lx, ly); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function frame(now) {
    raf = 0;
    if (!vis) return;
    if (!t0) t0 = now;
    if (now - last >= 33) { last = now; draw(((now - t0) / 1000) % 12); }
    if (now < until) raf = requestAnimationFrame(frame); else draw(0);
  }
  const go = (ms) => { until = performance.now() + ms; if (!raf) raf = requestAnimationFrame(frame); };
  draw(0); slot.classList.add('is-gl'); go(12000);
  new IntersectionObserver((es) => { vis = es.some((e) => e.isIntersecting); if (vis && performance.now() < until) go(until - performance.now()); }).observe(cv);
  const host = slot.closest('[data-mark-host]') || slot;
  host.addEventListener('pointermove', (e) => {
    const r = slot.getBoundingClientRect();
    tx = Math.max(-.9, Math.min(.9, (e.clientX - (r.left + r.width / 2)) / 300)); ty = Math.max(-.9, Math.min(.9, -(e.clientY - (r.top + r.height / 2)) / 300)) + .2;
    if (!t0) t0 = performance.now();
    go(4000);
  });
  cv.addEventListener('webglcontextlost', () => { slot.classList.remove('is-gl'); cv.remove(); });
  addEventListener('resize', () => { if (!raf) draw(0); }, { passive: true });
}
