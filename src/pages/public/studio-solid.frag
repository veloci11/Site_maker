#version 300 es
precision highp float;
uniform vec3 stops[5];
uniform float relief;
in vec3 local;
in vec3 surface;
flat in float layer;
out vec4 color;

float noise(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031,.1030,.0973));
  v += dot(v,v.yzx + 33.33);
  return fract((v.x+v.y)*v.z);
}

vec3 pigment(float u) {
  float t = u * 4.;
  vec3 c = mix(stops[0], stops[1], clamp(t, 0., 1.));
  c = mix(c, stops[2], clamp(t - 1., 0., 1.));
  c = mix(c, stops[3], clamp(t - 2., 0., 1.));
  return mix(c, stops[4], clamp(t - 3., 0., 1.));
}

void main() {
  vec3 n = normalize(surface);
  vec2 xy = local.xy + vec2(.70710678,-.70710678) * local.z;
  float u = (xy.x - 3.) / 222.;
  float top = max(-n.y,0.);
  float side = max(n.x,0.);
  float front = max(-n.z,0.);
  // A large diffuse key high on the left. No specular highlight.
  vec3 key = normalize(vec3(26.,-124.,-115.) - local);
  float light = max(0.,dot(n,key));
  float bevel = max(0., top + front - 1.);
  float grain = noise(gl_FragCoord.xy) + noise(gl_FragCoord.yx + 71.2) - 1.;
  vec3 base;
  vec3 finish;
  if (layer == 1.) {
    // All three planes are cut from one continuous strip of the SVG ramp.
    base = pigment(u);
    float shadow = smoothstep(.44,.8,u) * top * (.52 + .48 * smoothstep(0.,52.,local.z));
    float exposure = .893 + .123 * light + .014 * top - .217 * side;
    finish = base * (exposure - .105 * shadow);
    finish += vec3(.066 * top + .166 * bevel + .005 * light);
    finish -= vec3(.043,.024,.021) * smoothstep(109.,148.,xy.y);
    base += .048 * grain;
    finish += .060 * grain;
  } else {
    base = vec3(8./255.);
    float shade = layer > 1.5 ? smoothstep(25.,91.,xy.x) * top : 0.;
    float graphite = .018 + .065 * light + .159 * top + .081 * side;
    graphite += .19 * bevel + .024 * (1.-u) - .087 * shade;
    graphite -= .022 * front * smoothstep(0.,1.,u);
    graphite -= .042 * top * smoothstep(.5,.96,u);
    graphite += .018 * top * smoothstep(0.,45.,local.z);
    finish = vec3(graphite) * vec3(.978,.982,1.04) + .033 * grain;
  }
  color = vec4(mix(base, finish, relief), 1.);
}
