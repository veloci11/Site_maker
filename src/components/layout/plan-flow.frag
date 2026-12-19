#version 300 es
precision highp float;
precision highp sampler2D;

uniform sampler2D pigments;
uniform float time;
uniform float rasterWidth;
uniform float grainAmount;
in vec2 uv;
in vec2 position;
out vec4 color;

// Evaluate a cubic B-spline over the measured colours. Four bilinear
// samples produce the sixteen weighted neighbours, with no visible grid.
vec3 pigmentAt(vec2 p) {
  vec2 size = vec2(textureSize(pigments, 0));
  vec2 st = vec2(p.x / 1.5, (p.y + 1.) / 4.) * size - .5;
  vec2 f = fract(st);
  vec2 r = 1. - f;
  vec2 w0 = r*r*r / 6.;
  vec2 w1 = (4. - 6.*f*f + 3.*f*f*f) / 6.;
  vec2 w3 = f*f*f / 6.;
  vec2 left = w0 + w1;
  vec2 a = (floor(st) + .5 - w0 / left) / size;
  vec2 b = (floor(st) + 1.5 + w3 / (1. - left)) / size;
  return mix(
    mix(texture(pigments, b).rgb, texture(pigments, vec2(a.x, b.y)).rgb, left.x),
    mix(texture(pigments, vec2(b.x, a.y)).rgb, texture(pigments, a).rgb, left.x),
    left.y
  );
}

float noise(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}

void main() {
  float t = time;
  vec2 p = uv;
  // Slow surface tension along two different axes. The two directions
  // are evaluated independently so a wave never curls into a spiral.
  vec2 a = vec2(.56 + .22 * sin(.76 * t), .48 + .23 * cos(.92 * t));
  vec2 b = vec2(.98 - .21 * cos(.84 * t), .67 + .24 * sin(.94 * t));
  vec2 u = p - a, v = p - b;
  p += vec2(.012, .218) * exp(-10.2 * dot(u,u)) * sin(t + .2);
  p -= vec2(.185, .046) * exp(-9.8 * dot(v,v)) * cos(.98*t);
  p.x += .095 * sin(4.21 * uv.y + .86 * t + .7 * sin(3.21 * uv.x - .63*t));
  p.y += .102 * cos(5.19 * uv.x - .79 * t + .8 * cos(4.5 * uv.y - .5*t));
  vec3 ink = pigmentAt(p);
  ink += vec3(.02, .101, .032) * smoothstep(.81, 1.43, ink.r + ink.g);
  ink *= .88 + .12 * smoothstep(.25, .92, position.x);
  // Fade the bottom of very long selections into the darkest pigment.
  float end = max(-uv.y, uv.y - 2.);
  ink = mix(ink, vec3(.018, .013, .106), .89 * smoothstep(.49, 1.24, end));
  // Fixed, zero-mean paper grain, finer in deep shadows and highlights.
  vec2 pixel = floor(position * rasterWidth);
  float grain = noise(pixel) + noise(pixel.yx + 71.2) - 1.;
  vec3 tone = clamp(ink, 0., 1.);
  vec3 strength = .24 + .76 * sqrt(4. * tone * (1. - tone));
  color = vec4(ink + grainAmount * grain * strength, 1.);
}
