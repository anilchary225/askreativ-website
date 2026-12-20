import { useEffect, useRef } from "react";
import { createDemoWebsiteCanvas } from "../utils/demoTextures";

const VERTEX_SHADER = `
  precision mediump float;

  attribute vec2 aPosition;
  attribute vec2 aUv;

  uniform vec2 uScale;
  uniform vec2 uOffset;
  uniform float uFlatRadius;
  uniform float uCurvature;
  uniform float uVelocity;
  uniform float uIntro;
  uniform float uFanAngle;

  varying vec2 vUv;
  varying float vEdgeFactor;

  void main() {
    vUv = aUv;

    // 1. Target Curve Flow Carousel position (flat center, flaring edges)
    float x = aPosition.x * uScale.x + uOffset.x;
    float y = aPosition.y * uScale.y + uOffset.y;

    float dist = max(0.0, abs(x) - uFlatRadius);
    float normDist = clamp(dist / (1.08 - uFlatRadius), 0.0, 1.25);
    float flare = normDist * normDist;

    y *= (1.0 + uCurvature * flare);
    x += aPosition.y * uVelocity * 0.035;

    // 2. Intro circular radial-fan position (at uIntro = 0)
    float fanScale = 1.18;
    float lx = aPosition.x * uScale.x * fanScale;
    float ly = aPosition.y * uScale.y * fanScale;
    float c = cos(uFanAngle);
    float s = sin(uFanAngle);
    float rx = lx * c + ly * s;
    float ry = -lx * s + ly * c;

    float radius = 0.96;
    float fanX = sin(uFanAngle) * radius + rx;
    float fanY = cos(uFanAngle) * radius - 0.86 + ry;

    float finalX = mix(fanX, x, uIntro);
    float finalY = mix(fanY, y, uIntro);

    vEdgeFactor = clamp(normDist * uIntro, 0.0, 1.0);
    gl_Position = vec4(finalX, finalY, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform float uVelocity;
  uniform float uOpacity;
  uniform float uPageScroll;

  varying vec2 vUv;
  varying float vEdgeFactor;

  vec2 mapWindowUv(vec2 uv) {
    // Full-bleed auto-scrolling webpage (680px viewport slice of 2560px tall website)
    float viewportTexH = 680.0 / 2560.0;
    float maxStart = 1.0 - viewportTexH;
    float windowBottom = maxStart * (1.0 - uPageScroll);
    return vec2(uv.x, windowBottom + uv.y * viewportTexH);
  }

  void main() {
    // Speed-responsive RGB chromatic fringe
    float shift = clamp(abs(uVelocity) * 0.0085, 0.0, 0.018) * (0.35 + vEdgeFactor * 0.65);

    vec2 baseUv = mapWindowUv(vUv);
    vec2 uvR = vec2(clamp(baseUv.x + shift, 0.0, 1.0), baseUv.y);
    vec2 uvG = baseUv;
    vec2 uvB = vec2(clamp(baseUv.x - shift, 0.0, 1.0), baseUv.y);

    float r = texture2D(uTexture, uvR).r;
    float g = texture2D(uTexture, uvG).g;
    float b = texture2D(uTexture, uvB).b;

    // Subtle edge vignette so outer flared cards feel deeply integrated in dark mode
    float vignette = 1.0 - vEdgeFactor * 0.16;

    gl_FragColor = vec4(vec3(r, g, b) * vignette, uOpacity);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Shader compile error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createSubdividedPlane(cols = 28, rows = 12) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= rows; iy++) {
    const v = iy / rows;
    const y = 1.0 - v * 2.0; // +1 top to -1 bottom
    for (let ix = 0; ix <= cols; ix++) {
      const u = ix / cols;
      const x = u * 2.0 - 1.0; // -1 left to +1 right
      positions.push(x, y);
      uvs.push(u, 1.0 - v); // flip Y for WebGL texture
    }
  }

  for (let iy = 0; iy < rows; iy++) {
    for (let ix = 0; ix < cols; ix++) {
      const a = iy * (cols + 1) + ix;
      const b = a + 1;
      const c = a + (cols + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

export default function CurveFlowCarousel({
  items,
  onActiveChange,
  onSelectDemo,
  onIntroReady,
  controlsRef,
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    scroll: 0,
    targetScroll: null,
    velocity: 0,
    isDragging: false,
    isHovering: false,
    dragStartX: 0,
    lastPointerX: 0,
    dragDistance: 0,
    activeIndex: 0,
    opacity: 0,
    introElapsed: 0,
    introSignaled: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !items || items.length === 0) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      }) ||
      canvas.getContext("experimental-webgl", {
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      });
    if (!gl) {
      console.error("WebGL not supported");
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    // Geometry buffers
    const plane = createSubdividedPlane(28, 12);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, plane.positions, gl.STATIC_DRAW);
    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uvBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, plane.uvs, gl.STATIC_DRAW);
    const aUv = gl.getAttribLocation(program, "aUv");
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, plane.indices, gl.STATIC_DRAW);

    // Uniforms
    const uScale = gl.getUniformLocation(program, "uScale");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uFlatRadius = gl.getUniformLocation(program, "uFlatRadius");
    const uCurvature = gl.getUniformLocation(program, "uCurvature");
    const uVelocity = gl.getUniformLocation(program, "uVelocity");
    const uOpacity = gl.getUniformLocation(program, "uOpacity");
    const uPageScroll = gl.getUniformLocation(program, "uPageScroll");
    const uIntro = gl.getUniformLocation(program, "uIntro");
    const uFanAngle = gl.getUniformLocation(program, "uFanAngle");
    const uTexture = gl.getUniformLocation(program, "uTexture");

    // Generate demo website textures
    const textures = items.map((demo) => {
      const texCanvas = createDemoWebsiteCanvas(demo);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
      return tex;
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const getLayoutMetrics = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const aspect = w / h;

      // Ensure at least 6 cards are visible simultaneously on desktop/tablet
      const isMobile = w < 640;
      const minVisibleCards = isMobile ? 3.2 : 6.15;
      const gapNdc = isMobile ? 0.025 : 0.026;
      const maxStride = 2.0 / minVisibleCards;
      const maxHalfWidthNdc = (maxStride - gapNdc) / 2;

      const cardAspect = 1100 / 760;
      const baseHalfHeightNdc = isMobile ? 0.28 : 0.34;
      let halfWidthNdc = (baseHalfHeightNdc * cardAspect) / aspect;
      let halfHeightNdc = baseHalfHeightNdc;

      if (halfWidthNdc > maxHalfWidthNdc) {
        halfWidthNdc = maxHalfWidthNdc;
        halfHeightNdc = (halfWidthNdc * aspect) / cardAspect;
      }

      const stride = halfWidthNdc * 2 + gapNdc;
      const flatRadius = isMobile ? 0.14 : 0.16;
      const curvature = isMobile ? 0.85 : 1.45;

      return { w, h, halfWidthNdc, halfHeightNdc, stride, flatRadius, curvature };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    // Expose step/jump controls to parent
    if (controlsRef) {
      controlsRef.current = {
        step: (dir) => {
          const { stride } = getLayoutMetrics();
          const st = stateRef.current;
          const base = st.targetScroll !== null ? st.targetScroll : st.scroll;
          st.targetScroll = Math.round(base / stride) * stride + dir * stride;
        },
      };
    }

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 16.666, 3);
      lastTime = now;

      const st = stateRef.current;
      const { halfWidthNdc, halfHeightNdc, stride, flatRadius, curvature } = getLayoutMetrics();
      const totalWidth = items.length * stride;

      // Entrance fade-in + 1.9s radial-fan -> Curve Flow intro animation
      st.opacity = Math.min(1, st.opacity + 0.06 * dt);
      st.introElapsed += dt * 16.666;
      const rawIntro = Math.min(1, st.introElapsed / 1900);
      const introEase = 1 - Math.pow(1 - rawIntro, 3); // cubic ease-out

      if (!st.introSignaled && rawIntro > 0.62) {
        st.introSignaled = true;
        if (onIntroReady) onIntroReady();
      }

      if (st.targetScroll !== null && !st.isDragging) {
        const diff = st.targetScroll - st.scroll;
        st.velocity = diff * 0.12;
        st.scroll += st.velocity * dt;
        if (Math.abs(diff) < 0.0015) {
          st.scroll = st.targetScroll;
          st.targetScroll = null;
          st.velocity = 0;
        }
      } else if (!st.isDragging) {
        // Momentum decay (drag-only navigation)
        st.scroll += st.velocity * dt;
        st.velocity *= Math.pow(0.92, dt);
      }

      // Re-bind buffers & program each frame for resilience
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uFlatRadius, flatRadius);
      gl.uniform1f(uCurvature, curvature);
      gl.uniform1f(uVelocity, st.velocity * 18.0);
      gl.uniform1f(uOpacity, st.opacity);
      gl.uniform1f(uIntro, introEase);
      gl.uniform2f(uScale, halfWidthNdc, halfHeightNdc);
      gl.uniform1i(uTexture, 0);

      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < items.length; i++) {
        // Wrap card position seamlessly in [-totalWidth/2, totalWidth/2]
        let x = i * stride - st.scroll;
        x = ((((x + totalWidth / 2) % totalWidth) + totalWidth) % totalWidth) - totalWidth / 2;

        if (Math.abs(x) < closestDist) {
          closestDist = Math.abs(x);
          closestIdx = i;
        }

        // Cull cards completely offscreen
        if (x + halfWidthNdc < -1.3 || x - halfWidthNdc > 1.3) continue;

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[i]);
        gl.uniform2f(uOffset, x, 0.0);
        gl.uniform1f(uFanAngle, (x / stride) * 0.44);

        // Smooth auto-scroll ping-pong per website window (staggered phase)
        const cycle = (now * 0.00014 + i * 0.19) % 2.0;
        const tri = cycle <= 1.0 ? cycle : 2.0 - cycle;
        const pageScroll = tri * tri * (3.0 - 2.0 * tri); // smoothstep ease
        gl.uniform1f(uPageScroll, pageScroll);

        gl.drawElements(gl.TRIANGLES, plane.indices.length, gl.UNSIGNED_SHORT, 0);
      }

      if (closestIdx !== st.activeIndex) {
        st.activeIndex = closestIdx;
        if (onActiveChange) onActiveChange(closestIdx);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    // Pointer / Drag handlers
    const onPointerDown = (e) => {
      const st = stateRef.current;
      st.isDragging = true;
      st.targetScroll = null;
      st.dragStartX = e.clientX;
      st.lastPointerX = e.clientX;
      st.dragDistance = 0;
      st.velocity = 0;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const st = stateRef.current;
      if (!st.isDragging) return;
      const dx = e.clientX - st.lastPointerX;
      st.dragDistance += Math.abs(dx);
      st.lastPointerX = e.clientX;

      const ndcDelta = (dx / (canvas.clientWidth || 1)) * 2.0;
      st.scroll -= ndcDelta;
      st.velocity = -ndcDelta * 0.85;
    };

    const onPointerUp = (e) => {
      const st = stateRef.current;
      if (!st.isDragging) return;
      st.isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(posBuffer);
      gl.deleteBuffer(uvBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
    };
  }, [items, onActiveChange, onSelectDemo, onIntroReady, controlsRef]);

  return (
    <canvas
      ref={canvasRef}
      className="curve-flow-canvas"
      aria-label="Demo websites curve flow carousel. Drag to browse."
      role="region"
    />
  );
}
