import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Code2, Sparkles, Layers, Award, Terminal } from "lucide-react";

interface WebGLSkillsProps {
  theme?: "light" | "dark";
}

// Particle shape types
type ShapeType = "sphere" | "helix" | "torus" | "wave";

export default function WebGLSkills({ theme = "dark" }: WebGLSkillsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShape, setActiveShape] = useState<ShapeType>("sphere");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const isLight = theme === "light";

  const skillCategories = [
    {
      id: "frontend" as const,
      shape: "helix" as ShapeType,
      title: "Core Frontend",
      icon: <Code2 className="text-fuchsia-500" size={18} />,
      desc: "Architecting responsive, type-safe, and robust React applications.",
      skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Vite", "RESTful APIs"],
    },
    {
      id: "styling" as const,
      shape: "torus" as ShapeType,
      title: "UI & Styling",
      icon: <Layers className="text-purple-500" size={18} />,
      desc: "Pixel-perfect Figma translations with clean, accessible styling models.",
      skills: ["Tailwind CSS", "Bootstrap 5", "HTML5 & CSS3", "Responsive Layouts", "A11y Compliance"],
    },
    {
      id: "motion" as const,
      shape: "wave" as ShapeType,
      title: "Motion & Effects",
      icon: <Sparkles className="text-indigo-500" size={18} />,
      desc: "Creating high-fidelity micro-interactions and timeline-based animations.",
      skills: ["GSAP", "Framer Motion", "HTML5 Canvas", "WebGL Shaders", "CSS Animations"],
    },
    {
      id: "workflow" as const,
      shape: "sphere" as ShapeType,
      title: "Tools & Workflow",
      icon: <Award className="text-pink-500" size={18} />,
      desc: "Maintaining efficient version control and optimized bundling pipelines.",
      skills: ["Git & GitHub", "npm / yarn", "Figma Design", "Adobe Photoshop", "Responsive Testing"],
    },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) {
      console.warn("WebGL not supported, falling back to Canvas 2D is not implemented in this component.");
      return;
    }

    // Set up viewport sizes
    let width = (canvas.width = canvas.clientWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * window.devicePixelRatio);
    gl.viewport(0, 0, width, height);

    // Shaders definition
    const vsSource = `
      attribute vec3 a_position_start;
      attribute vec3 a_position_end;
      uniform float u_transition;
      uniform mat4 u_matrix;
      uniform float u_pointSize;
      
      varying float v_depth;

      void main() {
        // Interpolate between start and end position
        vec3 pos = mix(a_position_start, a_position_end, u_transition);
        
        // Transform position using projection & rotation matrix
        vec4 projectedPos = u_matrix * vec4(pos, 1.0);
        gl_Position = projectedPos;
        
        // Depth mapping for size scaling (closer points = larger size)
        float depth = (2.0 - (projectedPos.z + 1.0)) * 0.5;
        v_depth = depth;
        gl_PointSize = u_pointSize * (0.35 + 0.65 * depth);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec4 u_color;
      varying float v_depth;

      void main() {
        // Draw circular particles
        vec2 center = gl_PointCoord - vec2(0.5);
        float dist = length(center);
        if (dist > 0.5) {
          discard;
        }
        
        // Soft radial glow falloff
        float alpha = smoothstep(0.5, 0.05, dist);
        // Slightly brighter core for particles closer to the camera
        float brightness = 0.6 + 0.4 * v_depth;
        
        gl_FragColor = vec4(u_color.rgb * brightness, u_color.a * alpha);
      }
    `;

    // Shader compiler helper
    const loadShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compilation error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = loadShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Attribute & Uniform Locations
    const positionStartLoc = gl.getAttribLocation(program, "a_position_start");
    const positionEndLoc = gl.getAttribLocation(program, "a_position_end");
    const transitionLoc = gl.getUniformLocation(program, "u_transition");
    const matrixLoc = gl.getUniformLocation(program, "u_matrix");
    const colorLoc = gl.getUniformLocation(program, "u_color");
    const pointSizeLoc = gl.getUniformLocation(program, "u_pointSize");

    // Particle Configurations
    const particleCount = 800;

    // Easing equations
    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    // Fibonacci Sphere Distribution generator
    const makeSphere = () => {
      const pts = [];
      const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
      for (let i = 0; i < particleCount; i++) {
        const y = 1 - (i / (particleCount - 1)) * 2; 
        const radius = Math.sqrt(1 - y * y);
        const theta = phi * i;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        pts.push(x * 0.7, y * 0.7, z * 0.7);
      }
      return new Float32Array(pts);
    };

    // Double Helix Distribution generator
    const makeHelix = () => {
      const pts = [];
      for (let i = 0; i < particleCount; i++) {
        const strand = i % 2 === 0 ? 0 : Math.PI;
        const t = i / particleCount;
        const angle = t * Math.PI * 6.5 + strand;
        const r = 0.32;
        const x = r * Math.cos(angle);
        const y = (t - 0.5) * 1.5;
        const z = r * Math.sin(angle);
        pts.push(x, y, z);
      }
      return new Float32Array(pts);
    };

    // Torus Distribution generator
    const makeTorus = () => {
      const pts = [];
      const R = 0.52; // Major radius
      const r = 0.18; // Minor radius
      for (let i = 0; i < particleCount; i++) {
        const theta = (i / particleCount) * Math.PI * 2 * 10; // winding wraps
        const phi = (i / particleCount) * Math.PI * 2;
        const x = (R + r * Math.cos(theta)) * Math.cos(phi);
        const y = (R + r * Math.cos(theta)) * Math.sin(phi);
        const z = r * Math.sin(theta);
        pts.push(x, y, z * 1.1);
      }
      return new Float32Array(pts);
    };

    // Grid Wave target coordinate calculation
    const makeWaveGrid = (timeOffset = 0) => {
      const pts = [];
      const gridSize = Math.floor(Math.sqrt(particleCount));
      const spacing = 1.35 / (gridSize - 1);
      for (let i = 0; i < particleCount; i++) {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        const x = (col - gridSize / 2) * spacing;
        const z = (row - gridSize / 2) * spacing;
        
        // standard wave height
        const distFromCenter = Math.sqrt(x * x + z * z);
        const y = Math.sin(distFromCenter * 6 - timeOffset) * 0.14;
        
        pts.push(x, y, z);
      }
      // Fill leftovers if particleCount isn't a perfect square
      while (pts.length < particleCount * 3) {
        pts.push(0, 0, 0);
      }
      return new Float32Array(pts);
    };

    // Precalculate all key shape arrays
    const shapes = {
      sphere: makeSphere(),
      helix: makeHelix(),
      torus: makeTorus(),
      wave: makeWaveGrid(0),
    };

    // State parameters for rendering & morphing
    let currentShapeData = new Float32Array(shapes[activeShape]);
    let targetShapeData = new Float32Array(shapes[activeShape]);

    // Setup buffers
    const startBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, startBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, currentShapeData, gl.DYNAMIC_DRAW);

    const endBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, endBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, targetShapeData, gl.DYNAMIC_DRAW);

    // Matrix calculations (Orthographic Projection * Y/X Rotation)
    const multiplyMatrices = (a: Float32Array, b: Float32Array) => {
      const out = new Float32Array(16);
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          let sum = 0;
          for (let k = 0; k < 4; k++) {
            sum += a[i * 4 + k] * b[k * 4 + j];
          }
          out[i * 4 + j] = sum;
        }
      }
      return out;
    };

    const getModelViewMatrix = (angleX: number, angleY: number, aspect: number) => {
      // Rotation around X & Y axes
      const cx = Math.cos(angleX);
      const sx = Math.sin(angleX);
      const cy = Math.cos(angleY);
      const sy = Math.sin(angleY);

      const rotation = new Float32Array([
        cy,  sx * sy,  cx * sy,  0,
        0,     cx,        -sx,         0,
        -sy, sx * cy,  cx * cy,  0,
        0,     0,            0,            1
      ]);

      // Projection mapping (scale coordinate box)
      const scaleValue = 0.95;
      const projX = scaleValue / aspect;
      const projY = scaleValue;
      const projZ = scaleValue;

      const projection = new Float32Array([
        projX, 0,     0,     0,
        0,     projY, 0,     0,
        0,     0,     projZ, 0,
        0,     0,     0,     1
      ]);

      return multiplyMatrices(projection, rotation);
    };

    // Rotation & dragging variables
    let angleX = -0.15;
    let angleY = 0.25;
    let targetAngleX = angleX;
    let targetAngleY = angleY;
    let isDragging = false;
    let previousMouseX = 0;
    let previousMouseY = 0;

    // Transition tracking
    let transitionProgress = 1.0;
    let prevActiveShape = activeShape;

    // Mouse drag handlers
    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMouseX;
      const deltaY = e.clientY - previousMouseY;

      targetAngleY += deltaX * 0.0065;
      targetAngleX += deltaY * 0.0065;

      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Mobile touch controls support
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMouseX = e.touches[0].clientX;
        previousMouseY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMouseX;
      const deltaY = e.touches[0].clientY - previousMouseY;

      targetAngleY += deltaX * 0.008;
      targetAngleX += deltaY * 0.008;

      previousMouseX = e.touches[0].clientX;
      previousMouseY = e.touches[0].clientY;
    };

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    canvas.addEventListener("touchstart", onTouchStart);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onMouseUp);

    // Resize handler
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.width = canvas.clientWidth * dpr;
      height = canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, width, height);
    };
    window.addEventListener("resize", handleResize);

    // Additive alpha blending settings
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);

    let animationId: number;
    let lastTime = 0;
    let waveOffset = 0;

    // Render loop
    const render = (time: number) => {
      const deltaTime = (time - lastTime) * 0.001;
      lastTime = time;

      // Clear canvas with adaptive opacity
      gl.clearColor(0.0, 0.0, 0.0, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // Handle transitions between shapes
      if (prevActiveShape !== activeShape) {
        // Copy target data to current start data
        currentShapeData = new Float32Array(targetShapeData);
        gl.bindBuffer(gl.ARRAY_BUFFER, startBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, currentShapeData, gl.DYNAMIC_DRAW);

        // Fetch new target shape data
        targetShapeData = new Float32Array(shapes[activeShape]);
        gl.bindBuffer(gl.ARRAY_BUFFER, endBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, targetShapeData, gl.DYNAMIC_DRAW);

        prevActiveShape = activeShape;
        transitionProgress = 0.0; // Reset transition timeline
      }

      if (transitionProgress < 1.0) {
        transitionProgress += deltaTime * 1.5; // transition lasts ~0.66s
        if (transitionProgress > 1.0) transitionProgress = 1.0;
      }

      // Continuous wave physics updating if wave is targeted
      if (activeShape === "wave" || prevActiveShape === "wave") {
        waveOffset += deltaTime * 2.8;
        const animatedWave = makeWaveGrid(waveOffset);

        if (activeShape === "wave" && transitionProgress >= 1.0) {
          targetShapeData = animatedWave;
          gl.bindBuffer(gl.ARRAY_BUFFER, endBuffer);
          gl.bufferData(gl.ARRAY_BUFFER, targetShapeData, gl.DYNAMIC_DRAW);
        } else if (prevActiveShape === "wave" && transitionProgress < 1.0) {
          // Keep start wave moving as it morphs away
          currentShapeData = animatedWave;
          gl.bindBuffer(gl.ARRAY_BUFFER, startBuffer);
          gl.bufferData(gl.ARRAY_BUFFER, currentShapeData, gl.DYNAMIC_DRAW);
        }
      }

      // Smooth camera momentum drift rotation
      angleX += (targetAngleX - angleX) * 0.1;
      angleY += (targetAngleY - angleY) * 0.1;

      // Auto rotation drift when not interacting
      if (!isDragging) {
        targetAngleY += 0.0015;
      }

      // Bound pitch to prevent flip-overs
      targetAngleX = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, targetAngleX));

      // Calculate MVP transform matrix
      const aspect = width / height;
      const modelView = getModelViewMatrix(angleX, angleY, aspect);

      gl.useProgram(program);

      // Bind dynamic start buffer
      gl.bindBuffer(gl.ARRAY_BUFFER, startBuffer);
      gl.enableVertexAttribArray(positionStartLoc);
      gl.vertexAttribPointer(positionStartLoc, 3, gl.FLOAT, false, 0, 0);

      // Bind dynamic end buffer
      gl.bindBuffer(gl.ARRAY_BUFFER, endBuffer);
      gl.enableVertexAttribArray(positionEndLoc);
      gl.vertexAttribPointer(positionEndLoc, 3, gl.FLOAT, false, 0, 0);

      // Set Uniform variables
      const easedProgress = easeInOutCubic(transitionProgress);
      gl.uniform1f(transitionLoc, easedProgress);
      gl.uniformMatrix4fv(matrixLoc, false, modelView);

      // Dynamic color theme adaptation
      if (isLight) {
        gl.uniform4f(colorLoc, 168 / 255, 85 / 255, 247 / 255, 0.7); // Purple with alpha
      } else {
        gl.uniform4f(colorLoc, 217 / 255, 70 / 255, 239 / 255, 0.85); // Fuchsia with alpha
      }

      // Point size based on retina screens
      const baseSize = window.innerWidth < 640 ? 5.5 : 7.0;
      gl.uniform1f(pointSizeLoc, baseSize * (window.devicePixelRatio || 1));

      // Draw the particles!
      gl.drawArrays(gl.POINTS, 0, particleCount);

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    // Cleanup resources
    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onMouseUp);

      window.removeEventListener("resize", handleResize);

      gl.deleteBuffer(startBuffer);
      gl.deleteBuffer(endBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [activeShape, theme]);

  return (
    <section 
      id="skills"
      ref={containerRef}
      className={`relative w-full py-24 border-t overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-white border-neutral-200 text-neutral-800" : "bg-[#030303] border-neutral-900/60 text-white"
      }`}
    >
      {/* Decorative side glows */}
      <div className="absolute right-0 top-1/4 w-[35vw] h-[35vw] rounded-full bg-fuchsia-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[30vw] h-[30vw] rounded-full bg-indigo-500/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 relative z-10">
        
        {/* Title Block */}
        <div className="mb-16 text-left">
          <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block transition-colors duration-500 ${
            isLight
              ? "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-100/60"
              : "text-fuchsia-500 bg-fuchsia-950/20 border-fuchsia-800/20"
          }`}>
            Matrix Showcase
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-black tracking-tight uppercase leading-none">
            Interactive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.25)]">
              Skills Engine
            </span>
          </h2>
          <p className={`text-xs md:text-sm font-outfit mt-4 max-w-lg leading-relaxed ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
            Hover over each category card to morph the 3D WebGL particle configuration. Drag on the particle canvas directly to rotate in 3D perspective space.
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left: Skill Cards List */}
          <div className="w-full lg:max-w-[48%] space-y-4">
            {skillCategories.map((cat) => {
              const isHovered = hoveredCategory === cat.id;
              const isActive = activeShape === cat.shape;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => {
                    setHoveredCategory(cat.id);
                    setActiveShape(cat.shape);
                  }}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`border rounded-2xl p-5 cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                    isActive
                      ? isLight
                        ? "bg-fuchsia-50/40 border-fuchsia-300 shadow-sm"
                        : "bg-neutral-900/65 border-fuchsia-800/35 shadow-[0_0_20px_rgba(168,85,247,0.04)]"
                      : isLight
                      ? "bg-white border-neutral-200 hover:border-fuchsia-200 hover:bg-neutral-50/50"
                      : "bg-neutral-900/30 border-neutral-850 hover:border-fuchsia-950/60 hover:bg-neutral-900/45"
                  }`}
                >
                  {/* Subtle active status indicator line */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-fuchsia-500 to-purple-600" />
                  )}

                  <div className="flex items-center space-x-3 mb-2.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${
                      isActive 
                        ? isLight ? "bg-fuchsia-100 border-fuchsia-200 text-fuchsia-600" : "bg-fuchsia-950/40 border-fuchsia-800/50 text-fuchsia-400"
                        : isLight ? "bg-neutral-50 border-neutral-200 text-neutral-500" : "bg-neutral-950 border-neutral-800 text-neutral-400"
                    }`}>
                      {cat.icon}
                    </div>
                    <h3 className={`text-sm font-semibold font-outfit uppercase tracking-wider transition-colors ${
                      isActive ? (isLight ? "text-neutral-900" : "text-white") : (isLight ? "text-neutral-700" : "text-neutral-300")
                    }`}>
                      {cat.title}
                    </h3>
                  </div>

                  <p className={`text-xs font-outfit leading-relaxed mb-4 transition-colors ${
                    isActive ? (isLight ? "text-neutral-700" : "text-neutral-300") : (isLight ? "text-neutral-500" : "text-neutral-400")
                  }`}>
                    {cat.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                          isActive
                            ? isLight
                              ? "bg-fuchsia-100/55 border-fuchsia-200 text-fuchsia-800"
                              : "bg-fuchsia-950/30 border-fuchsia-900/40 text-fuchsia-300"
                            : isLight
                            ? "bg-neutral-100 border-neutral-200 text-neutral-600"
                            : "bg-neutral-950 border-neutral-850 text-neutral-400"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: WebGL Interactive Canvas Card */}
          <div className="w-full lg:max-w-[48%] flex flex-col items-center justify-center relative">
            <div className={`relative w-full aspect-square max-w-[420px] rounded-3xl border flex items-center justify-center transition-all ${
              isLight
                ? "bg-neutral-50/50 border-neutral-200 shadow-sm"
                : "bg-neutral-950/20 border-neutral-850"
            }`}>
              
              {/* WebGL Canvas */}
              <canvas
                ref={canvasRef}
                className="w-full h-full cursor-grab active:cursor-grabbing z-10"
              />

              {/* Holographic background rings */}
              <div className={`absolute inset-6 rounded-full border border-dashed pointer-events-none transition-colors duration-500 ${
                isLight ? "border-neutral-200/50" : "border-neutral-900/20"
              }`} />
              <div className={`absolute inset-16 rounded-full border border-dashed pointer-events-none transition-colors duration-500 ${
                isLight ? "border-neutral-200/30" : "border-neutral-900/10"
              }`} />

              {/* Interactive prompt overlay */}
              <div className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 pointer-events-none font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all duration-500 ${
                isLight
                  ? "bg-white/80 border-neutral-200 text-neutral-400 shadow-sm"
                  : "bg-neutral-950/80 border-neutral-800 text-neutral-500"
              }`}>
                <Terminal size={10} className="animate-pulse" />
                <span>Drag to Orbit / Hover Cards to Morph</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
