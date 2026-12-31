// Brings the front photo to life: the clouds drift, the sun glows and the branches stir.
// Without WebGL, or when the guest's device asks for less movement, the plain photo stays.
{
  const hero = document.getElementById("hero"), photo = document.getElementById("photo"), button = document.getElementById("still");
  const canvas = document.createElement("canvas");
  const gl = !matchMedia("(prefers-reduced-motion:reduce)").matches && canvas.getContext("webgl", { alpha: false, antialias: false });
  if (gl) {
    const make = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); };
    const program = gl.createProgram();
    make(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}");
    make(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D pic;uniform float t,wide;uniform vec2 box;
      const vec2 sun=vec2(.505,.3315);
      void main(){
        float zoom=1./(1.1+.03*sin(t*.045));
        vec2 room=1.-box*zoom, p=vec2(.5,.2)*room+v*box*zoom;
        vec2 d=(p-sun)*vec2(wide,1.); float far=length(d);
        float sky=(1.-smoothstep(.2,.4,p.y))*smoothstep(.04,.4,far);
        float land=smoothstep(.52,.95,p.y);
        vec2 q=p;
        q.y+=sky*.007*sin(t*.16+p.x*wide*5.);
        q.x+=land*.0028/wide*(sin(t*1.1+p.x*wide*7.+p.y*4.)+.5*sin(t*1.9+p.x*wide*15.));
        // The clouds flow one way: two copies move along, each fading out before it starts again.
        float a=fract(t/8.), b=fract(t/8.+.5); vec2 flow=vec2(sky*.17/wide,0.);
        vec3 c=mix(texture2D(pic,q-flow*(a-.5)).rgb, texture2D(pic,q-flow*(b-.5)).rgb, smoothstep(.2,.8,abs(a*2.-1.)));
        c+=vec3(1.,.62,.28)*exp(-far*far*22.)*(.09+.07*sin(t*.7))*(1.-smoothstep(.42,.46,p.y));
        gl_FragColor=vec4(c,1.);
      }`);
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
     
      const a = gl.getAttribLocation(program, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      const at = name => gl.getUniformLocation(program, name), T = at("t"), W = at("wide"), B = at("box");
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [k, x] of [["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"], ["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[x]);
      let time = 0, last = 0, frame = 0, stopped = false, away = false, loaded = false, lost = false;
      const draw = () => { gl.uniform1f(T, time); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      const step = now => {
        frame = requestAnimationFrame(step);
        if (now - last < 30) return; // about 30 pictures a second is smooth enough and easy on the battery
        time += last ? Math.min(now - last, 100) / 1000 : 0; last = now; draw();
      };
      const run = () => { cancelAnimationFrame(frame); last = 0; if (loaded && !stopped && !away && !lost) frame = requestAnimationFrame(step); };
      const fit = () => {
        if (!loaded || lost) return;
        const w = canvas.clientWidth, h = canvas.clientHeight, k = Math.min(devicePixelRatio || 1, 1.5, 1920 / w), wide = photo.naturalWidth / photo.naturalHeight;
        canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(W, wide); gl.uniform2f(B, Math.min(1, w / h / wide), Math.min(1, wide / (w / h))); draw();
      };
      const load = () => {
        if (!photo.naturalWidth || lost) return;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
        if (!loaded) { loaded = true; photo.closest(".scene").append(canvas); button.hidden = false; new ResizeObserver(fit).observe(canvas); }
        fit(); run();
      };
      photo.addEventListener("load", load); if (photo.complete) load();
      canvas.addEventListener("webglcontextlost", () => { lost = true; canvas.remove(); button.hidden = true; run(); });
      button.onclick = () => { stopped = !stopped; button.firstChild.textContent = stopped ? "Play movement" : "Pause movement"; button.classList.toggle("off", stopped); run(); };
      new IntersectionObserver(e => { away = !e[0].isIntersecting; run(); }).observe(hero);
    }
  }
}
