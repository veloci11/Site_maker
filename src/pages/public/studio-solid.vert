#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec2 flatPoint;
layout(location = 3) in float part;
uniform vec2 angle;
uniform float relief;
out vec3 local;
out vec3 surface;
flat out float layer;

void main() {
  vec2 s = sin(angle * relief), c = cos(angle * relief);
  mat3 turn = mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y)
            * mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x);
  // Oblique projection keeps the front rectangular in the resting pose.
  vec3 pivot = vec3(99.85786, 122.64214, 20.);
  vec3 p = turn * (position - pivot) + pivot;
  // Let the outer blocks float apart as their top faces turn towards
  // the viewer. Keep at least 10 units of air at the steepest angle.
  p.y += (part - 1.) * (42. * s.x + 15. * s.y);
  vec2 projected = p.xy + vec2(.70710678, -.70710678) * p.z;
  vec2 xy = mix(flatPoint, projected, relief);
  gl_Position = vec4((xy - vec2(114.,108.5)) / vec2(127.,-127.), p.z / 150., 1.);
  local = position;
  surface = turn * normal;
  layer = part;
}
