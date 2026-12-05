'use client';

import { useEffect, useRef } from 'react';

const SPHERE_VS = `
  attribute vec3 aPosition;
  uniform mat4 uProj;
  uniform mat4 uModelView;
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWave;
  varying float vTime;

  float disp(vec3 p, float t) {
    float n1 = sin(p.x * 2.1 + t * 0.9) * cos(p.y * 2.1 + t * 0.7) * sin(p.z * 2.0 + t * 0.6);
    float n2 = sin(p.x * 3.7 - t * 0.6 + 1.4) * sin(p.y * 3.3 + t * 0.8) * 0.35;
    return (n1 + n2) * 0.14;
  }

  vec3 displace(vec3 p, vec3 n, float t, vec2 mouse) {
    vec3 outPos = p + n * disp(p, t);
    outPos.x += mouse.x * 0.08;
    outPos.y += mouse.y * 0.08;
    return outPos;
  }

  void main() {
    vec3 n = normalize(aPosition);
    vWave = disp(aPosition, uTime);

    vec3 up = abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, n));
    vec3 bitangent = normalize(cross(n, tangent));

    float eps = 0.025;
    vec3 p0 = displace(aPosition, n, uTime, uMouse);
    vec3 p1 = displace(aPosition + tangent * eps, n, uTime, uMouse);
    vec3 p2 = displace(aPosition + bitangent * eps, n, uTime, uMouse);

    vec3 dNorm = normalize(cross(p1 - p0, p2 - p0));
    if (dot(dNorm, n) < 0.0) dNorm = -dNorm;

    vNormal = normalize(mat3(uModelView) * dNorm);
    vec4 mvPos = uModelView * vec4(p0, 1.0);
    vWorldPos = p0;
    vViewDir = normalize(-mvPos.xyz);
    vTime = uTime;
    gl_Position = uProj * mvPos;
  }
`;

const SPHERE_FS = `
  precision mediump float;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWave;
  varying float vTime;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.2);

    vec3 keyDir = normalize(vec3(0.65, 0.8, 0.95));
    vec3 fillDir = normalize(vec3(-0.7, -0.4, 0.6));
    float diffuse = max(dot(N, keyDir), 0.0) * 0.65 + max(dot(N, fillDir), 0.0) * 0.25 + 0.35;

    vec3 halfVec = normalize(keyDir + V);
    float spec = pow(max(dot(N, halfVec), 0.0), 36.0) * 0.45;

    vec3 coral = vec3(0.941, 0.404, 0.290);
    vec3 warmCoral = vec3(1.0, 0.54, 0.42);
    vec3 navyGray = vec3(0.227, 0.247, 0.361);
    vec3 navySlate = vec3(0.38, 0.42, 0.62);

    float blend = clamp(vWave * 3.2 + 0.5 + 0.15 * sin(vWorldPos.y * 1.8 + vTime * 0.5), 0.0, 1.0);
    vec3 coreColor = mix(navyGray, navySlate, smoothstep(0.15, 0.6, blend));
    coreColor = mix(coreColor, coral, smoothstep(0.45, 1.0, blend));

    vec3 rimColor = mix(coral, warmCoral, 0.5 + 0.5 * sin(vTime * 0.6 + vWorldPos.y * 2.2 - vWorldPos.x));
    vec3 shaded = coreColor * diffuse + vec3(spec);
    vec3 finalColor = mix(shaded, rimColor, fresnel * 0.8);
    float alpha = mix(0.84, 0.96, fresnel);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const PARTICLE_VS = `
  attribute vec3 aPosition;
  attribute vec3 aColor;
  uniform mat4 uProj;
  uniform mat4 uModelView;
  uniform float uDpr;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mvPos = uModelView * vec4(aPosition, 1.0);
    gl_Position = uProj * mvPos;
    gl_PointSize = clamp((28.0 / max(1.0, -mvPos.z)) * uDpr, 3.0, 12.0);
  }
`;

const PARTICLE_FS = `
  precision mediump float;
  varying vec3 vColor;
  void main() {
    vec2 d = gl_PointCoord - vec2(0.5);
    float dist = length(d) * 2.0;
    if (dist > 1.0) discard;
    float alpha = (1.0 - smoothstep(0.2, 1.0, dist)) * 0.85;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const RING_VS = `
  attribute vec3 aPosition;
  uniform mat4 uProj;
  uniform mat4 uModelView;
  void main() {
    gl_Position = uProj * uModelView * vec4(aPosition, 1.0);
  }
`;

const RING_FS = `
  precision mediump float;
  uniform vec4 uColor;
  void main() {
    gl_FragColor = uColor;
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function perspectiveMatrix(fovDeg: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan((fovDeg * Math.PI) / 360);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function modelMatrix(tx: number, ty: number, tz: number, rx: number, ry: number, rz: number): Float32Array {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return new Float32Array([
    cy * cz, cy * sz, -sy, 0,
    sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy, 0,
    cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy, 0,
    tx, ty, tz, 1,
  ]);
}

function buildSphere(radius: number, segs: number) {
  const verts: number[] = [];
  const indices: number[] = [];
  for (let y = 0; y <= segs; y++) {
    const v = y / segs;
    const phi = v * Math.PI;
    for (let x = 0; x <= segs; x++) {
      const u = x / segs;
      const theta = u * Math.PI * 2;
      verts.push(
        -radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.cos(phi),
        radius * Math.sin(theta) * Math.sin(phi)
      );
    }
  }
  for (let y = 0; y < segs; y++) {
    for (let x = 0; x < segs; x++) {
      const a = y * (segs + 1) + x;
      const b = a + segs + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { vertices: new Float32Array(verts), indices: new Uint16Array(indices) };
}

function buildRing(radius: number, segs: number) {
  const verts = new Float32Array(segs * 3);
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    verts[i * 3] = Math.cos(a) * radius;
    verts[i * 3 + 1] = Math.sin(a) * radius;
    verts[i * 3 + 2] = 0;
  }
  return verts;
}

export default function HeroSeedCanvas({
  mouseRef,
  active = true,
  onReady,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  active?: boolean;
  onReady?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const sphereProg = createProgram(gl, SPHERE_VS, SPHERE_FS);
    const particleProg = createProgram(gl, PARTICLE_VS, PARTICLE_FS);
    const ringProg = createProgram(gl, RING_VS, RING_FS);
    if (!sphereProg || !particleProg || !ringProg) return;

    const sphere = buildSphere(1.15, 36);
    const sphereVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sphereVbo);
    gl.bufferData(gl.ARRAY_BUFFER, sphere.vertices, gl.STATIC_DRAW);
    const sphereIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sphereIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, sphere.indices, gl.STATIC_DRAW);

    // Particles
    const pCount = 96;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const palette = [
      [0.941, 0.404, 0.29],
      [0.227, 0.247, 0.361],
      [0.424, 0.455, 0.651],
    ];
    for (let i = 0; i < pCount; i++) {
      const t = i / pCount;
      const angle = t * Math.PI * 12;
      const radius = 1.8 + Math.sin(t * Math.PI * 3) * 1.15 + (i % 5) * 0.2;
      pPos[i * 3] = Math.cos(angle) * radius;
      pPos[i * 3 + 1] = (t - 0.5) * 3.8 + Math.cos(angle * 2) * 0.18;
      pPos[i * 3 + 2] = Math.sin(angle) * radius * 0.6;
      const c = palette[i % 5 === 0 ? 2 : i % 2 === 0 ? 0 : 1];
      pCol[i * 3] = c[0];
      pCol[i * 3 + 1] = c[1];
      pCol[i * 3 + 2] = c[2];
    }
    const pPosVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pPosVbo);
    gl.bufferData(gl.ARRAY_BUFFER, pPos, gl.STATIC_DRAW);
    const pColVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pColVbo);
    gl.bufferData(gl.ARRAY_BUFFER, pCol, gl.STATIC_DRAW);

    // Rings
    const ringSegs = 96;
    const ringData = [
      { verts: buildRing(1.72, ringSegs), rot: [Math.PI / 3, 0.25, 0], color: [0.227, 0.247, 0.361, 0.3] },
      { verts: buildRing(2.18, ringSegs), rot: [Math.PI / 2.6, -0.3, 0.15], color: [0.941, 0.404, 0.29, 0.34] },
      { verts: buildRing(2.68, ringSegs), rot: [-Math.PI / 4, 0.45, 0.2], color: [0.424, 0.455, 0.651, 0.26] },
    ].map((r) => {
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, r.verts, gl.STATIC_DRAW);
      return { ...r, vbo };
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let proj = perspectiveMatrix(45, 1, 0.1, 50);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      proj = perspectiveMatrix(45, w / h, 0.1, 50);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    let ro: ResizeObserver | undefined;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    let rafId = 0;
    let signaledReady = false;
    const start = performance.now();
    let smoothMx = 0;
    let smoothMy = 0;
    let rotX = 0;

    const sLoc = {
      pos: gl.getAttribLocation(sphereProg, 'aPosition'),
      proj: gl.getUniformLocation(sphereProg, 'uProj'),
      mv: gl.getUniformLocation(sphereProg, 'uModelView'),
      time: gl.getUniformLocation(sphereProg, 'uTime'),
      mouse: gl.getUniformLocation(sphereProg, 'uMouse'),
    };
    const rLoc = {
      pos: gl.getAttribLocation(ringProg, 'aPosition'),
      proj: gl.getUniformLocation(ringProg, 'uProj'),
      mv: gl.getUniformLocation(ringProg, 'uModelView'),
      color: gl.getUniformLocation(ringProg, 'uColor'),
    };
    const pLoc = {
      pos: gl.getAttribLocation(particleProg, 'aPosition'),
      col: gl.getAttribLocation(particleProg, 'aColor'),
      proj: gl.getUniformLocation(particleProg, 'uProj'),
      mv: gl.getUniformLocation(particleProg, 'uModelView'),
      dpr: gl.getUniformLocation(particleProg, 'uDpr'),
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!activeRef.current) return;

      const t = (now - start) * 0.001;
      smoothMx += (mouseRef.current.x - smoothMx) * 0.06;
      smoothMy += (mouseRef.current.y - smoothMy) * 0.06;
      rotX += (mouseRef.current.y * 0.28 - rotX) * 0.04;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const groupX = 1.65;
      const groupY = 0.04;
      const camZ = -6.2;

      // 1. Draw Sphere
      gl.useProgram(sphereProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, sphereVbo);
      gl.enableVertexAttribArray(sLoc.pos);
      gl.vertexAttribPointer(sLoc.pos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sphereIbo);

      gl.uniformMatrix4fv(sLoc.proj, false, proj);
      gl.uniformMatrix4fv(sLoc.mv, false, modelMatrix(groupX, groupY, camZ, rotX, t * 0.18, 0));
      gl.uniform1f(sLoc.time, t);
      gl.uniform2f(sLoc.mouse, smoothMx, smoothMy);
      gl.drawElements(gl.TRIANGLES, sphere.indices.length, gl.UNSIGNED_SHORT, 0);

      // 2. Draw Rings
      gl.useProgram(ringProg);
      gl.uniformMatrix4fv(rLoc.proj, false, proj);
      for (const ring of ringData) {
        gl.bindBuffer(gl.ARRAY_BUFFER, ring.vbo);
        gl.enableVertexAttribArray(rLoc.pos);
        gl.vertexAttribPointer(rLoc.pos, 3, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(
          rLoc.mv,
          false,
          modelMatrix(groupX + smoothMx * 0.25, groupY, camZ, ring.rot[0], ring.rot[1] + t * 0.07, ring.rot[2])
        );
        gl.uniform4fv(rLoc.color, ring.color);
        gl.drawArrays(gl.LINE_LOOP, 0, ringSegs);
      }

      // 3. Draw Particles
      gl.depthMask(false);
      gl.useProgram(particleProg);
      gl.uniformMatrix4fv(pLoc.proj, false, proj);
      gl.uniformMatrix4fv(pLoc.mv, false, modelMatrix(groupX, groupY, camZ, 0, -t * 0.05, 0));
      gl.uniform1f(pLoc.dpr, dpr);

      gl.bindBuffer(gl.ARRAY_BUFFER, pPosVbo);
      gl.enableVertexAttribArray(pLoc.pos);
      gl.vertexAttribPointer(pLoc.pos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, pColVbo);
      gl.enableVertexAttribArray(pLoc.col);
      gl.vertexAttribPointer(pLoc.col, 3, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, pCount);
      gl.depthMask(true);

      if (!signaledReady) {
        signaledReady = true;
        onReadyRef.current?.();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(sphereVbo);
      gl.deleteBuffer(sphereIbo);
      gl.deleteBuffer(pPosVbo);
      gl.deleteBuffer(pColVbo);
      ringData.forEach((r) => gl.deleteBuffer(r.vbo));
      gl.deleteProgram(sphereProg);
      gl.deleteProgram(particleProg);
      gl.deleteProgram(ringProg);
    };
  }, [mouseRef]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}
