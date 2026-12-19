#version 300 es
uniform vec4 crop;
uniform float aspect;
out vec2 uv;
out vec2 position;

void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
  // Keep the original framing and orientation, even on a growing selection.
  position = vec2(p.x, (1. - p.y) * aspect);
  uv = ((position + crop.xy) / vec2(1.55, 1.55 / 1.5) - .5) * crop.zw + .5;
  uv.x *= 1.5;
}
