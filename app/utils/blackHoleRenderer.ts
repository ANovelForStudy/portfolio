const vertexSource = String.raw`
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentSource = String.raw`
precision highp float;
uniform sampler2D disk;
uniform sampler2D diskHits;
uniform float clock;
uniform float lightTheme;
varying vec2 uv;

float hash(vec2 cell) {
  vec3 p = fract(vec3(cell.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 blend = smoothstep(0.0, 1.0, fract(point));
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), blend.x), blend.y
  );
}

// The map contains intersections in disk space, including the lensed far side.
// Change the emissivity at those intersections; keep the optical image fixed.
vec2 diskEmission(vec3 encoded) {
  if (encoded.r < 0.001) return vec2(0.0);
  float radius = 5.35 * exp((encoded.r * 255.0 - 1.0) / 254.0 * log(51.0 / 5.35));
  float azimuth = (dot(encoded.gb, vec2(65280.0, 255.0)) / 65535.0 - 0.5) * 6.2831853;
  float phase = azimuth - clock * 24.0 / (radius * sqrt(radius));
  vec2 orbit = vec2(cos(phase), sin(phase));
  float bands = log(radius / 5.35);
  float bulk = noise(orbit * 4.5 + vec2(1.4, -0.7) * bands * 5.0);
  float detail = noise(orbit * 11.0 + vec2(14.0 * bands, 2.0 * bulk));
  float filament = sin(10.0 * phase + 13.0 * bands + 3.0 * detail);
  float fineScale = mix(1.0, 0.36, lightTheme);
  float variation = 0.68 * (bulk - 0.5) + fineScale * (0.24 * (detail - 0.5) + 0.08 * filament);
  float weight = smoothstep(5.35, 6.8, radius) * (1.0 - smoothstep(18.0, 30.0, radius));
  weight *= pow(6.2 / radius, 1.48);
  return vec2(variation * weight, weight);
}

void main() {
  vec2 nearSide = diskEmission(texture2D(diskHits, vec2(uv.x * 0.5, uv.y)).rgb);
  vec2 farSide = diskEmission(texture2D(diskHits, vec2(0.5 + uv.x * 0.5, uv.y)).rgb);
  vec2 emission = nearSide + farSide * 0.58;
  float amount = emission.x / max(emission.y, 0.047);
  vec4 light = texture2D(disk, uv);
  // The poster's brightest filaments already reach white in RGB. Vary their
  // emitted intensity in the alpha channel too, keeping the opaque shadow.
  float radius = length((uv - 0.5) * vec2(3.84, 2.304));
  float diskOnly = smoothstep(0.322, 0.355, radius);
  float gain = exp2(mix(1.65, 0.95, lightTheme) * amount);
  light.a *= mix(1.0, gain, diskOnly);
  light.rgb = 1.0 - pow(1.0 - light.rgb, vec3(exp2(0.9 * amount)));
  gl_FragColor = light;
}
`;

export function createBlackHoleRenderer(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  diskMap: HTMLImageElement,
) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: "low-power",
  });
  if (!gl) return;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
  };

  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const hits = gl.createTexture();
  const dispose = () => {
    gl.deleteShader(vertex ?? null);
    gl.deleteShader(fragment ?? null);
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    gl.deleteTexture(hits);
  };
  if (!vertex || !fragment || !program || !buffer || !texture || !hits) {
    dispose();
    return;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const upload = (unit: number, sampler: string, target: WebGLTexture, source: HTMLImageElement, filter: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, target);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.uniform1i(gl.getUniformLocation(program, sampler), unit);
  };
  upload(0, "disk", texture, image, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  upload(1, "diskHits", hits, diskMap, gl.NEAREST);
  const clock = gl.getUniformLocation(program, "clock");
  const lightTheme = gl.getUniformLocation(program, "lightTheme");

  return {
    draw(seconds: number, isLight: boolean) {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return false;
      const scale = Math.min(devicePixelRatio, 1.1, 1080 / clientWidth);
      const width = Math.round(clientWidth * scale);
      const height = Math.round(clientHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform1f(clock, seconds);
      gl.uniform1f(lightTheme, isLight ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return !gl.isContextLost();
    },
    dispose,
  };
}

