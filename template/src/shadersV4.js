/**
 * Kyrie V4 — Awwwards SOTY Pure-Code Custom GLSL Shaders (Igloo Inc. × Lusion × Active Theory)
 * Zero external 3D models, zero low-poly cubes — 100% mathematical & optical WebGL artistry!
 *
 * Includes:
 *   1. Studio Atmospheric Horizon Dome Shader (silky obsidian-to-platinum mist with caustic sheen)
 *   2. 28,000-Particle Multi-State GPGPU Morph Shader:
 *        State 0: Flat 2D A4 PDF Resume Grid (at 0.0 -> 1.48s)
 *        State 1: Imploding Curl-Noise Vortex Halo around Hero Optical Crystal (1.92s Drop!)
 *        State 2: Sweeping 3D Kinetic Ribbon Horizon Wave (Timeline & Experience)
 *        State 3: Computational-Geometry Geodesic Topology Shell (Capabilities)
 *        State 4: Subtle Ambient Studio Stardust Dusting (Gallery & Finale Card)
 *   3. Curved Liquid-Ripple & Chromatic RGB-Split WebGL Gallery Plane Shader (Lusion signature!)
 *   4. Anisotropic Brushed-Platinum & Iridescent Sheen Metallic Business Card Shader
 */
import * as THREE from "three";

// ===========================================================================
// 1. ATMOSPHERIC MERCURY-PLATINUM STUDIO HORIZON DOME SHADER
// ===========================================================================
export function createStudioBackdropMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uProgress;
      uniform vec2 uMouse;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float y = dir.y;

        // Refined Igloo / Leica monochrome platinum-obsidian atmospheric studio palette
        vec3 deepObsidian = vec3(0.032, 0.036, 0.044);
        vec3 coolSlate    = vec3(0.095, 0.108, 0.128);
        vec3 platinumMist = vec3(0.215, 0.232, 0.262);
        vec3 warmAmber    = vec3(0.32,  0.14,  0.085);

        // Smooth architectural horizon mist band
        float horizon = exp(-abs(y + 0.04) * 3.8);
        float zenith  = smoothstep(-0.3, 0.85, y);

        vec2 nUv = dir.xz * 2.2 + vec2(uTime * 0.035, -uTime * 0.02);
        float mist = fbm(nUv + uMouse * 0.18);

        vec3 col = mix(deepObsidian, coolSlate, horizon * 0.82);
        col += platinumMist * horizon * mist * 0.58;
        col = mix(col, deepObsidian * 0.85, zenith * 0.55);

        // Subtle directional softbox sheen shifting softly with scroll chapter
        vec3 keyDir = normalize(vec3(-0.55 + uMouse.x * 0.2, 0.42, -0.7));
        float softKey = pow(max(dot(dir, keyDir), 0.0), 5.0);
        col += vec3(0.36, 0.39, 0.44) * softKey * 0.55;

        // Whisper-subtle vermilion/amber caustic kiss on right studio rim
        vec3 rimDir = normalize(vec3(0.68, -0.08, -0.65));
        float warmRim = pow(max(dot(dir, rimDir), 0.0), 6.0);
        col += warmAmber * warmRim * (0.42 + 0.18 * sin(uProgress * 6.283));

        // Ultra-fine 35mm cinema dither grain to eliminate any 8-bit banding!
        float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.016;
        col += grain;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// ===========================================================================
// 2. 28,000-PARTICLE MULTI-STATE MORPHING GPGPU SHADER
//    Morphs smoothly: 2D A4 PDF Sheet -> Vortex Halo -> Ribbon Wave -> Geodesic Topology!
// ===========================================================================
export function createMorphingParticleField(count = 28000) {
  const posPdf      = new Float32Array(count * 3);
  const posHalo     = new Float32Array(count * 3);
  const posRibbon   = new Float32Array(count * 3);
  const posGeodesic = new Float32Array(count * 3);
  const aRand       = new Float32Array(count * 3);

  let seed = 20260711;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const r0 = rnd(), r1 = rnd(), r2 = rnd();
    aRand[i * 3]     = r0;
    aRand[i * 3 + 1] = r1;
    aRand[i * 3 + 2] = r2;

    // --- State 0: Crisp Flat 2D A4 PDF Resume Blueprint shifted right (+1.15) to balance Opening HR Card ---
    const wA4 = 3.05, hA4 = 4.25, pdfOffsetX = 1.15;
    if (i < count * 0.16) {
      // A4 Outer paper crisp hairline border + subtle corner crop ticks
      const side = i % 4;
      const u = rnd() * 2 - 1;
      posPdf[i * 3]     = pdfOffsetX + (side < 2 ? u * wA4 * 0.5 : (side === 2 ? -wA4 * 0.5 : wA4 * 0.5));
      posPdf[i * 3 + 1] = side < 2 ? (side === 0 ? hA4 * 0.5 : -hA4 * 0.5) : u * hA4 * 0.5;
      posPdf[i * 3 + 2] = 0.0;
    } else if (i < count * 0.24) {
      // Top-left avatar/header block silhouette on the A4 sheet
      posPdf[i * 3]     = pdfOffsetX - wA4 * 0.42 + rnd() * 0.62;
      posPdf[i * 3 + 1] = hA4 * 0.41 - rnd() * 0.72;
      posPdf[i * 3 + 2] = 0.01;
    } else {
      // 20 Horizontal structured resume text lines inside the A4 sheet
      const row = Math.floor(rnd() * 20);
      const isHeader = row < 4;
      const colStart = isHeader ? -wA4 * 0.14 : -wA4 * 0.42;
      const spanW = isHeader ? wA4 * 0.54 : wA4 * 0.84;
      const colMax = (row % 5 === 0) ? 0.44 : (row % 3 === 0 ? 0.74 : 0.94);
      const px = pdfOffsetX + colStart + rnd() * (spanW * colMax);
      const py =  hA4 * 0.40 - (row / 19) * (hA4 * 0.80) + (rnd() - 0.5) * 0.026;
      posPdf[i * 3]     = px;
      posPdf[i * 3 + 1] = py;
      posPdf[i * 3 + 2] = (rnd() - 0.5) * 0.02;
    }

    // --- State 1: Ethereal Swirling Orbital Dust Ring & Caustic Halo around Hero Crystal ---
    const theta = r0 * Math.PI * 2.0;
    const phi = Math.acos(2.0 * r1 - 1.0);
    const rad = i < count * 0.55
      ? 2.25 + Math.pow(r2, 1.4) * 3.8  // delicate equatorial accretion disc
      : 3.4 + r2 * 6.5;                 // deep ambient studio volume
    const flatY = i < count * 0.55 ? (rnd() - 0.5) * 1.15 : Math.cos(phi) * rad * 0.55;
    posHalo[i * 3]     = Math.cos(theta) * rad;
    posHalo[i * 3 + 1] = flatY;
    posHalo[i * 3 + 2] = Math.sin(theta) * rad * 0.85 - 0.8;

    // --- State 2: Sweeping 3D Kinetic Silk Ribbon Contour Terrain (Lower half of Chapter 2!) ---
    const u = (r0 - 0.5) * 16.0;
    const v = (r1 - 0.5) * 6.8;
    const waveY = Math.sin(u * 0.42 + v * 0.35) * 0.78 + Math.cos(u * 0.18 - v * 0.5) * 0.42 - 1.38;
    posRibbon[i * 3]     = u;
    posRibbon[i * 3 + 1] = waveY;
    posRibbon[i * 3 + 2] = v - 1.2;

    // --- State 3: Centered Computational-Geometry Geodesic Spherical Lattice (Chapter 4!) ---
    // Quantize subtle latitude/longitude meridian bands so it looks like precision CS computational geometry!
    const snapLat = Math.round(phi / (Math.PI / 14)) * (Math.PI / 14);
    const snapLon = Math.round(theta / (Math.PI / 14)) * (Math.PI / 14);
    const useGrid = r2 > 0.28;
    const pLat = useGrid ? (r0 > 0.5 ? snapLat : phi) : phi;
    const pLon = useGrid ? (r0 <= 0.5 ? snapLon : theta) : theta;
    const gr = useGrid ? 1.66 : (1.05 + r2 * 2.55);
    posGeodesic[i * 3]     = Math.sin(pLat) * Math.cos(pLon) * gr;
    posGeodesic[i * 3 + 1] = Math.cos(pLat) * gr;
    posGeodesic[i * 3 + 2] = Math.sin(pLat) * Math.sin(pLon) * gr;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position",    new THREE.BufferAttribute(posPdf, 3));
  geo.setAttribute("aPosHalo",    new THREE.BufferAttribute(posHalo, 3));
  geo.setAttribute("aPosRibbon",  new THREE.BufferAttribute(posRibbon, 3));
  geo.setAttribute("aPosGeo",     new THREE.BufferAttribute(posGeodesic, 3));
  geo.setAttribute("aRand",       new THREE.BufferAttribute(aRand, 3));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime:       { value: 0 },
      uW0:         { value: 1 }, // PDF Grid weight
      uW1:         { value: 0 }, // Crystal Halo weight
      uW2:         { value: 0 }, // Kinetic Ribbon weight
      uW3:         { value: 0 }, // Geodesic Topology weight
      uExplode:    { value: 0 }, // Peak curl-noise shatter burst during 1.50 -> 1.92s!
      uSkillSeed:  { value: 0 }, // Morphs topology harmonic on skill click!
      uBackPush:   { value: 0 }, // Keeps ambient stardust cleanly BEHIND gallery planes & platinum card!
      uOpacity:    { value: 1.0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aPosHalo;
      attribute vec3 aPosRibbon;
      attribute vec3 aPosGeo;
      attribute vec3 aRand;

      uniform float uTime;
      uniform float uW0;
      uniform float uW1;
      uniform float uW2;
      uniform float uW3;
      uniform float uExplode;
      uniform float uSkillSeed;
      uniform float uBackPush;
      uniform float uPixelRatio;

      varying float vSpark;
      varying float vHighlight;
      varying float vDepth;
      varying float vCenterClear;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        // Gentle orbital motion on Halo & Geodesic states
        vec3 pHalo = aPosHalo;
        pHalo.xz = rot2(uTime * (0.08 + aRand.x * 0.06)) * pHalo.xz;
        pHalo.y += sin(uTime * 0.7 + aRand.y * 6.283) * 0.14;
        // Push stardust gracefully into the studio background when displaying gallery planes or platinum card!
        pHalo.z = mix(pHalo.z, -abs(pHalo.z) - 2.6, uBackPush);

        vec3 pRib = aPosRibbon;
        pRib.y += sin(pRib.x * 0.55 + uTime * 0.9) * 0.24 + cos(pRib.z * 0.65 - uTime * 0.7) * 0.16;

        vec3 pGeo = aPosGeo;
        // Subtle harmonic wave modulation driven by active skill index!
        float harm = 1.0 + 0.11 * sin(pGeo.y * (3.0 + uSkillSeed * 1.4) + uTime * 1.6) * cos(pGeo.x * 2.5 - uTime);
        pGeo *= harm;
        pGeo.xz = rot2(uTime * 0.24 + uSkillSeed * 0.7) * pGeo.xz;
        pGeo.xy = rot2(sin(uTime * 0.2) * 0.16) * pGeo.xy;

        vec3 pos = position * uW0 + pHalo * uW1 + pRib * uW2 + pGeo * uW3;

        // Sculpted 3D Spiral Curl-Noise Vortex Shatter during 1.50s -> 1.92s Paper Explosion!
        if (uExplode > 0.001) {
          float swirl = sin(uExplode * 3.14159);
          // 5 sculpted spiral vortex arms whipping the torn PDF ribbons inward/outward in 3D space!
          float arm = floor(aRand.x * 5.0) * (6.28318 / 5.0);
          float rNorm = pow(aRand.y, 0.78);
          float spiralAng = arm + rNorm * 5.2 + uExplode * 3.6 + (aRand.z - 0.5) * 0.45;
          float spiralRad = 0.55 + rNorm * 4.4 * swirl;
          vec3 vortexPos = vec3(
            cos(spiralAng) * spiralRad,
            sin(spiralAng) * spiralRad * 0.72 + (aRand.z - 0.5) * 1.15 * swirl,
            (rNorm - 0.35) * 4.6 * swirl
          );
          pos = mix(pos, vortexPos, clamp(swirl * 0.92, 0.0, 0.95));
        }

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float dist = max(1.2, -mvPos.z);
        float baseSize = mix(10.5, 17.5, aRand.z);
        baseSize += uExplode * 16.0 * pow(aRand.y, 1.6);
        gl_PointSize = (baseSize * uPixelRatio) / dist;

        vSpark = aRand.x;
        vHighlight = uExplode * 0.85 + uW3 * 0.35;
        vDepth = clamp(1.0 - (dist - 3.0) / 14.0, 0.16, 1.0);
        // Keep foreground dust off the spotless front surface of the hero optical glass crystal!
        float frontCrystalMask = smoothstep(0.6, 2.2, length(pos.xy)) + step(pos.z, 0.25);
        vCenterClear = mix(1.0, clamp(frontCrystalMask, 0.08, 1.0), uW1 * (1.0 - uBackPush) * (1.0 - uExplode));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vSpark;
      varying float vHighlight;
      varying float vDepth;
      varying float vCenterClear;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        // Crisp luminous starfall core + soft Gaussian halo
        float core = exp(-d * d * 24.0);
        float halo = smoothstep(0.5, 0.0, d) * 0.42;
        float alpha = (core + halo) * vDepth * vCenterClear * uOpacity;

        // Monochrome platinum-alabaster + surgical vermilion spark accents (9% of particles!)
        vec3 platinum  = vec3(0.84, 0.88, 0.94);
        vec3 alabaster = vec3(0.98, 0.97, 0.95);
        vec3 vermilion = vec3(1.00, 0.26, 0.11);

        vec3 col = mix(platinum, alabaster, core);
        if (vSpark > 0.90) {
          col = mix(col, vermilion, 0.88 + vHighlight * 0.12);
        }
        gl_FragColor = vec4(col, alpha * 0.88);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  return { points, mat };
}

// ===========================================================================
// 3. CUSTOM GLSL MORPHING LIQUID-OPTICAL GLASS HERO SCULPTURE (Igloo × Apple!)
//    Real physical glass transmission + iridescence + 4D Simplex Noise organic morph!
// ===========================================================================
export function createOpticalHeroSculpture() {
  // Ultra-smooth high-subdivision torus-knot / sculpted crystal sphere that morphs organically via onBeforeCompile!
  const geo = new THREE.IcosahedronGeometry(1.52, 64); // 81k crisp smooth vertices for liquid glass perfection!
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#F4F8FD"),
    metalness: 0.03,
    roughness: 0.038,
    transmission: 0.97,         // REAL physical optical refraction bending background typography!!
    ior: 1.46,                  // Hand-blown optical quartz index of refraction
    thickness: 2.35,            // Deep chromatic glass volume
    attenuationColor: new THREE.Color("#ECF2FA"),
    attenuationDistance: 5.5,
    iridescence: 0.88,          // Subtle luxury oil-on-platinum optical sheen!
    iridescenceIOR: 1.32,
    iridescenceThicknessRange: [180, 480],
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
    envMapIntensity: 1.68,
  });

  const shaderUniforms = {
    uTime: { value: 0 },
    uMorphAmp: { value: 0.24 },
    uFreq: { value: 1.35 },
    uPulse: { value: 0.0 },       // Interactive click shockwave ripple!
  };

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderUniforms.uTime;
    shader.uniforms.uMorphAmp = shaderUniforms.uMorphAmp;
    shader.uniforms.uFreq = shaderUniforms.uFreq;
    shader.uniforms.uPulse = shaderUniforms.uPulse;

    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      /* glsl */ `
      #include <common>
      uniform float uTime;
      uniform float uMorphAmp;
      uniform float uFreq;
      uniform float uPulse;

      // Clean smooth 3D trigonometric sculptural displacement + interactive click acoustic shockwave!
      float sculptDisp(vec3 p) {
        float t = uTime * 0.55;
        float d1 = sin(p.x * uFreq * 1.4 + t) * cos(p.y * uFreq * 1.3 - t * 0.8) * sin(p.z * uFreq * 1.5 + t * 0.6);
        float d2 = sin((p.x + p.y) * uFreq * 2.1 - t * 1.1) * cos((p.y - p.z) * uFreq * 1.9 + t * 0.7) * 0.45;
        float shock = sin(p.y * 5.0 - uTime * 7.5) * uPulse * 0.045;
        return (d1 + d2) * uMorphAmp + shock;
      }
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      "#include <beginnormal_vertex>",
      /* glsl */ `
      #include <beginnormal_vertex>
      float eps = 0.015;
      vec3 p0 = position;
      vec3 n0 = normalize(p0);
      float disp0 = sculptDisp(p0);
      vec3 grad = vec3(
        (sculptDisp(p0 + vec3(eps,0,0)) - disp0) / eps,
        (sculptDisp(p0 + vec3(0,eps,0)) - disp0) / eps,
        (sculptDisp(p0 + vec3(0,0,eps)) - disp0) / eps
      );
      // Tangent-orthogonal projected gradient normal for razor-crisp Leica liquid-glass caustics!
      vec3 tangGrad = grad - dot(grad, n0) * n0;
      objectNormal = normalize(n0 - tangGrad * 0.85);
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      /* glsl */ `
      #include <begin_vertex>
      transformed = position + normalize(position) * sculptDisp(position);
      `
    );
  };

  const mesh = new THREE.Mesh(geo, mat);

  // Subtle Inner Liquid-Chrome Sculptural Core visible THROUGH the refracting outer glass!
  const coreGeo = new THREE.TorusKnotGeometry(0.52, 0.155, 180, 32, 2, 3);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#D4DCE8"),
    metalness: 1.0,
    roughness: 0.06,
    iridescence: 0.65,
    envMapIntensity: 2.25,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  mesh.add(coreMesh);

  // One razor-crisp floating Bauhaus Vermilion orbit filament ring + refined platinum meridian hairline
  const ringGeo = new THREE.TorusGeometry(1.94, 0.011, 16, 160);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff3b1d, transparent: true, opacity: 0.88 });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.set(Math.PI * 0.36, 0.24, 0.0);
  mesh.add(ringMesh);

  const ring2Geo = new THREE.TorusGeometry(1.86, 0.0055, 12, 160);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xdce4f0, transparent: true, opacity: 0.44 });
  const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2Mesh.rotation.set(-Math.PI * 0.28, -0.45, 0.18);
  mesh.add(ring2Mesh);

  // Interactive Mode 02: High-Precision Engineering X-Ray Blueprint Hologram (Wireframe + Scanning Laser Ring!)
  const bpGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.64, 3));
  const bpUniforms = {
    uTime: { value: 0 },
    uMix:  { value: 0 },
  };
  const bpMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: bpUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uMix;
      varying vec3 vLocal;
      void main() {
        if (uMix < 0.01) discard;
        // Scanning surgical vermilion laser plane sweeping vertically across the precision wireframe!
        float scanY = sin(uTime * 1.4) * 1.15;
        float scanBand = exp(-abs(vLocal.y - scanY) * 5.5);
        vec3 baseCol = vec3(0.84, 0.90, 0.98);
        vec3 laserCol = vec3(1.00, 0.24, 0.11);
        vec3 col = mix(baseCol, laserCol, scanBand * 0.96);
        float alpha = (0.38 + scanBand * 0.62) * uMix;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const blueprintMesh = new THREE.LineSegments(bpGeo, bpMat);
  blueprintMesh.visible = false;
  mesh.add(blueprintMesh);

  // Precision glowing laser scan ring slicing across the wireframe in Mode 02!
  const scanRingGeo = new THREE.TorusGeometry(1.66, 0.016, 12, 160);
  scanRingGeo.rotateX(Math.PI * 0.5);
  const scanRingMat = new THREE.MeshBasicMaterial({ color: 0xff3b1d, transparent: true, opacity: 0.92 });
  const scanRingMesh = new THREE.Mesh(scanRingGeo, scanRingMat);
  scanRingMesh.visible = false;
  mesh.add(scanRingMesh);

  return { mesh, mat, coreMesh, ringMesh, ring2Mesh, blueprintMesh, scanRingMesh, bpUniforms, uniforms: shaderUniforms };
}

// ===========================================================================
// 3B. CHAPTER 2 ARCHITECTURAL GLSL CAREER ELEVATION MOUNTAIN RIDGE (Interactive Peaks!)
// ===========================================================================
export function createKineticContourWave() {
  const geo = new THREE.PlaneGeometry(17.5, 7.6, 86, 40);
  geo.rotateX(-Math.PI * 0.48);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    wireframe: false,
    uniforms: {
      uTime:        { value: 0 },
      uOpacity:     { value: 0 },
      uActivePeak:  { value: new THREE.Vector2(4.15, 0.35) },
      uPeakHeight:  { value: 1.45 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uActivePeak;
      uniform float uPeakHeight;
      varying vec3 vPos;
      varying vec2 vUv;
      varying float vPeakGlow;

      void main() {
        vUv = uv;
        vec3 p = position;
        // Gentle rising career slope left -> right + organic silky terrain harmonics
        float slope = (p.x + 5.0) * 0.055;
        float w1 = sin(p.x * 0.42 + p.z * 0.35 + uTime * 0.72) * 0.56;
        float w2 = cos(p.x * 0.20 - p.z * 0.48 - uTime * 0.55) * 0.32;

        // Interactive rising Gaussian mountain elevation directly under the active milestone summit!
        float dPeak = length(p.xz - uActivePeak);
        float gauss = exp(-dPeak * dPeak * 0.28);
        p.y += slope + w1 + w2 + gauss * uPeakHeight - 1.55;

        vPos = p;
        vPeakGlow = gauss;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vPos;
      varying vec2 vUv;
      varying float vPeakGlow;

      void main() {
        // Razor-sharp topographic elevation contour lines + architectural coordinate cross-grid!
        float contour = abs(fract(vPos.y * 5.6) - 0.5);
        float cLine = 1.0 - smoothstep(0.0, 0.058, contour);

        float gridX = 1.0 - smoothstep(0.0, 0.032, abs(fract(vUv.x * 24.0) - 0.5));
        float gridY = 1.0 - smoothstep(0.0, 0.032, abs(fract(vUv.y * 12.0) - 0.5));
        float grid = max(gridX, gridY) * 0.32;

        // Concentric vermilion elevation highlight radiating around the active career mountain peak!
        float radarWave = 0.5 + 0.5 * sin(vPeakGlow * 14.0 - uTime * 3.5);
        float peakHighlight = clamp(vPeakGlow * 1.15 + vPeakGlow * radarWave * 0.45, 0.0, 1.0);

        vec3 baseCol   = vec3(0.76, 0.82, 0.90);
        vec3 vermilion = vec3(1.00, 0.24, 0.11);
        vec3 col = mix(baseCol, vermilion, peakHighlight * (0.45 + cLine * 0.55));

        float fadeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float fadeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float alpha = (cLine * (0.50 + peakHighlight * 0.42) + grid * 0.42) * fadeX * fadeY * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 0, -0.8);
  mesh.visible = false;
  return { mesh, mat };
}

// ===========================================================================
// 3C. CHAPTER 2 — 3D VERTICAL GLOWING LIGHT-PILLAR MILESTONE BEACONS
//     Each milestone rises straight out of the contour ridge as a clickable 3D beacon!
// ===========================================================================
export function createMilestoneBeacons(milestones) {
  const group = new THREE.Group();
  group.visible = false;
  const items = [];

  milestones.forEach((ms, idx) => {
    const nodeGrp = new THREE.Group();
    const baseZ = ms.pos3d[2] - 0.8;
    const baseY = -1.45 + (ms.pos3d[0] + 5.0) * 0.055;
    nodeGrp.position.set(ms.pos3d[0], baseY, baseZ);

    // Sleek vertical hairline energy pillar rising to the summit diamond
    const h = ms.peakHeight;
    const pillarGeo = new THREE.CylinderGeometry(0.012, 0.012, h, 8);
    pillarGeo.translate(0, h * 0.5, 0);
    const pillarMat = new THREE.MeshBasicMaterial({ color: 0xdce4f0, transparent: true, opacity: 0.55 });
    const pillar = new THREE.Mesh(pillarGeo, pillarMat);
    pillar.userData = { type: "milestone", index: idx };
    nodeGrp.add(pillar);

    // Glowing concentric base radar ring on the terrain
    const ringGeo = new THREE.RingGeometry(0.18, 0.22, 40);
    ringGeo.rotateX(-Math.PI * 0.5);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xdce4f0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.03;
    nodeGrp.add(ring);

    // Gleaming octahedral summit beacon gem (clickable raycast target!)
    const gemGeo = new THREE.OctahedronGeometry(0.14, 0);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#F4F6FA"),
      emissive: new THREE.Color("#FF3B1D"),
      emissiveIntensity: 0.25,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    gem.position.y = h;
    gem.userData = { type: "milestone", index: idx };
    nodeGrp.add(gem);

    // Invisible generous hit-sphere so clicking any beacon is effortless
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.60, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = h;
    hit.userData = { type: "milestone", index: idx };
    nodeGrp.add(hit);

    group.add(nodeGrp);
    items.push({ nodeGrp, pillar, pillarMat, ring, ringMat, gem, gemMat, hit, ms, baseH: h });
  });

  return { group, items };
}

// ===========================================================================
// 3D. CHAPTER 3 — OBSIDIAN MIRROR GALLERY FLOOR PLANE (Architectural Grounding!)
// ===========================================================================
export function createObsidianMirrorPlane() {
  const geo = new THREE.PlaneGeometry(24, 10, 1, 1);
  geo.rotateX(-Math.PI * 0.5);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime:    { value: 0 },
      uOpacity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        // Architectural reflection sheen directly under center curved cinema screen + subtle grid
        float centerPool = exp(-dot(vWorld.xz * vec2(0.32, 0.58), vWorld.xz * vec2(0.32, 0.58)));
        float gx = 1.0 - smoothstep(0.0, 0.022, abs(fract(vWorld.x * 0.65) - 0.5));
        float gz = 1.0 - smoothstep(0.0, 0.022, abs(fract(vWorld.z * 0.65) - 0.5));
        float grid = max(gx, gz) * 0.16;

        vec3 sheenCol = mix(vec3(0.46, 0.54, 0.68), vec3(1.0, 0.32, 0.16), 0.14 + 0.08 * sin(uTime * 1.4));
        float radialFade = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) * smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float alpha = (centerPool * 0.24 + grid * centerPool * 0.85) * radialFade * uOpacity;
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(sheenCol, alpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, -1.52, -0.5);
  mesh.visible = false;
  return { mesh, mat };
}

// ===========================================================================
// 3E. CHAPTER 4 — INTERACTIVE 3D CAPABILITY ORBITAL CONSTELLATION & GLSL LASERS
// ===========================================================================
export function createCapabilityConstellation(skills) {
  const group = new THREE.Group();
  group.visible = false;

  // Delicate outer astronomical orbit tracks
  const trackMat = new THREE.MeshBasicMaterial({ color: 0xd8e0ec, transparent: true, opacity: 0.18 });
  const track1 = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.004, 8, 160), trackMat);
  track1.rotation.set(Math.PI * 0.44, 0.16, 0);
  group.add(track1);

  const track2 = new THREE.Mesh(new THREE.TorusGeometry(2.48, 0.004, 8, 160), trackMat);
  track2.rotation.set(-Math.PI * 0.36, -0.22, 0.28);
  group.add(track2);

  // 6 Physical 3D Orbital Satellite Nodes (clickable & draggable in 3D space!)
  const nodes = [];
  skills.forEach((sk, idx) => {
    const nodeGrp = new THREE.Group();
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#EDF2F8"),
      emissive: new THREE.Color("#FF3B1D"),
      emissiveIntensity: 0.15,
      metalness: 0.9,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 1), coreMat);
    core.userData = { type: "skill", index: idx };
    nodeGrp.add(core);

    const haloMat = new THREE.MeshBasicMaterial({ color: 0xdce4f0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.185, 32), haloMat);
    nodeGrp.add(halo);

    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData = { type: "skill", index: idx };
    nodeGrp.add(hit);

    group.add(nodeGrp);
    nodes.push({ nodeGrp, core, coreMat, halo, haloMat, hit, sk });
  });

  // Dynamic 3D GLSL Glowing Energy Proof Beam (Active Skill Node -> Optical Core -> Right Proof Anchor!)
  const beamGeo = new THREE.BufferGeometry();
  beamGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3 * 3), 3));
  const beamMat = new THREE.LineBasicMaterial({ color: 0xff3b1d, transparent: true, opacity: 0.92 });
  const beamLine = new THREE.Line(beamGeo, beamMat);
  group.add(beamLine);

  // Subtle secondary platinum harmonic chord connecting adjacent orbital nodes into a constellation
  const webPositions = new Float32Array(skills.length * 2 * 3);
  const webGeo = new THREE.BufferGeometry();
  webGeo.setAttribute("position", new THREE.BufferAttribute(webPositions, 3));
  const webMat = new THREE.LineBasicMaterial({ color: 0xdce4f0, transparent: true, opacity: 0.16 });
  const webLines = new THREE.LineSegments(webGeo, webMat);
  group.add(webLines);

  return { group, nodes, beamLine, beamGeo, webLines, webGeo };
}

// ===========================================================================
// 4. LUSION-STYLE CURVED LIQUID-RIPPLE & RGB CHROMATIC GALLERY PLANE SHADER
// ===========================================================================
export function createLiquidGalleryMaterial(texture, atlasGrid = null) {
  texture.flipY = true; // Standard PlaneGeometry UV (0,0) bottom-left -> (1,1) top-right!
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      uMap:       { value: texture },
      uTime:      { value: 0 },
      uVelocity:  { value: 0 },     // Drives real 3D liquid curve bend + RGB chromatic edge split!
      uHover:     { value: 0 },
      uOpacity:   { value: 1.0 },
      uUvRepeat:  { value: atlasGrid ? new THREE.Vector2(1 / atlasGrid.cols, 1 / atlasGrid.rows) : new THREE.Vector2(1, 1) },
      uUvOffset:  { value: new THREE.Vector2(0, 0) },
      uCurve:     { value: 0.24 },  // Subtle cylindrical cinema wrap
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uVelocity;
      uniform float uHover;
      uniform float uCurve;
      varying vec2 vUv;
      varying float vBend;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Cylindrical cinema wrap + velocity-driven liquid cloth bend (Lusion / Active Theory!)
        float nx = (uv.x - 0.5) * 2.0;
        float ny = (uv.y - 0.5) * 2.0;
        float bend = (1.0 - nx * nx) * uCurve;
        float ripple = sin(uv.x * 5.0 - uTime * 2.4) * cos(uv.y * 3.5 + uTime * 1.6) * (0.04 + abs(uVelocity) * 0.14);
        pos.z += bend + ripple;
        pos.x += sin(ny * 1.57) * uVelocity * 0.22;
        vBend = abs(uVelocity);

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec2 uUvRepeat;
      uniform vec2 uUvOffset;
      uniform float uOpacity;
      varying vec2 vUv;
      varying float vBend;

      void main() {
        // Refined optical RGB edge dispersion driven STRICTLY by swipe velocity (zero blur at rest!)
        float radialEdge = length((vUv - 0.5) * vec2(1.4, 1.0));
        float shift = (0.0005 + vBend * 0.0036) * smoothstep(0.18, 0.85, radialEdge);
        vec2 baseUv = vUv * uUvRepeat + uUvOffset;
        vec2 rUv = clamp(vUv + vec2(shift, 0.0), 0.002, 0.998) * uUvRepeat + uUvOffset;
        vec2 bUv = clamp(vUv - vec2(shift, 0.0), 0.002, 0.998) * uUvRepeat + uUvOffset;

        float r = texture2D(uMap, rUv).r;
        float g = texture2D(uMap, baseUv).g;
        float b = texture2D(uMap, bUv).b;
        vec3 col = pow(max(vec3(r, g, b), 0.0), vec3(0.93)) * 1.12;

        // Subtle Leica anti-reflective diagonal studio sheen across curved cinema pane
        float sheen = exp(-pow((vUv.x * 0.72 + vUv.y * 0.55) - 0.62, 2.0) * 32.0);
        col += vec3(0.86, 0.90, 0.98) * sheen * 0.075;

        // Razor-crisp 1px luminous platinum glass edge highlight around frameless cinema pane
        vec2 edge = min(vUv, 1.0 - vUv);
        float border = 1.0 - smoothstep(0.003, 0.008, min(edge.x, edge.y));
        col = mix(col, vec3(0.92, 0.95, 1.0), border * 0.42);

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });
}

// ===========================================================================
// 5. ANISOTROPIC IRIDESCENT BRUSHED-PLATINUM MONOLITH CARD (Finale!)
// ===========================================================================
export function createPlatinumMonolithCard(frontTex, backTex) {
  const grp = new THREE.Group();
  const W = 3.65, H = 2.12, D = 0.048;

  // Machined metallic titanium/platinum beveled body
  const bodyGeo = new THREE.BoxGeometry(W, H, D);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#C8CFD9"),
    metalness: 0.95,
    roughness: 0.16,
    iridescence: 0.85,
    iridescenceIOR: 1.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.0,
  });
  grp.add(new THREE.Mesh(bodyGeo, bodyMat));

  // Surgical vermilion metallic edge accent bar top-left
  const mark = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.025, D + 0.006),
    new THREE.MeshBasicMaterial({ color: 0xff3b1d })
  );
  mark.position.set(-W * 0.5 + 0.42, H * 0.5 + 0.004, 0);
  grp.add(mark);

  // Front & Back crisp high-DPI card faces with subtle glass coat reflection!
  frontTex.flipY = true;
  backTex.flipY = true;
  const frontMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.05, H - 0.05),
    new THREE.MeshPhysicalMaterial({
      map: frontTex,
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.65,
      clearcoatRoughness: 0.10,
      iridescence: 0.28,
    })
  );
  frontMesh.position.z = D * 0.5 + 0.003;
  grp.add(frontMesh);

  const backMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.05, H - 0.05),
    new THREE.MeshPhysicalMaterial({
      map: backTex,
      roughness: 0.19,
      metalness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.09,
      iridescence: 0.32,
      envMapIntensity: 1.75,
    })
  );
  backMesh.position.z = -D * 0.5 - 0.003;
  backMesh.rotation.y = Math.PI;
  grp.add(backMesh);

  return grp;
}
