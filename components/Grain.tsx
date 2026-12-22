"use client";
import { useEffect, useRef } from "react";

// Slow orange/black fluid field behind the home hero. One full-screen triangle, one fragment shader.
const frag = `precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
 float s=t*.045;
 vec2 q=vec2(fbm(p+s),fbm(p+vec2(5.2,1.3)-s));
 vec2 w=vec2(fbm(p+2.4*q+vec2(1.7,9.2)+s*1.3),fbm(p+2.4*q+vec2(8.3,2.8)-s));
 float f=fbm(p+2.2*w+(m-.5)*.6);
 float glow=smoothstep(.2,.9,f*(1.2-uv.y*.5)+uv.x*.18);
 vec3 c=mix(vec3(.035,.032,.03),vec3(.42,.1,.03),smoothstep(.18,.62,glow));
 c=mix(c,vec3(.91,.33,.17),smoothstep(.55,.9,glow));
 c=mix(c,vec3(1.,.62,.38),smoothstep(.86,1.05,glow)*.6);
 c*=1.-.55*smoothstep(.35,1.,uv.y)*(1.-uv.x*.4);
 c+=(h(gl_FragCoord.xy+fract(t))-.5)*.06;
 gl_FragColor=vec4(c,1.);
}`;

export default function Grain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r"), uT = gl.getUniformLocation(prog, "t"), uM = gl.getUniformLocation(prog, "m");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = [0.5, 0.5], eased = [0.5, 0.5];
    let raf = 0, visible = true;
    const size = () => {
      // Render at reduced resolution: the field is soft, and grain is added on top.
      const k = Math.min(devicePixelRatio, 1.5) * 0.5;
      canvas.width = Math.max(1, canvas.clientWidth * k);
      canvas.height = Math.max(1, canvas.clientHeight * k);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const start = performance.now();
    const draw = (now: number) => {
      eased[0] += (mouse[0] - eased[0]) * 0.04;
      eased[1] += (mouse[1] - eased[1]) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, still ? 12 : (now - start) / 1000 + 12);
      gl.uniform2f(uM, eased[0], eased[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      mouse[0] = e.clientX / innerWidth;
      mouse[1] = 1 - e.clientY / innerHeight;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    size();
    io.observe(canvas);
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="grain" aria-hidden="true" />;
}
