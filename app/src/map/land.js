/* The land and sea of the map: a height field drawn as tiles that get finer where you're looking (so a phone
   can show the whole known world and a single valley with the same budget), painted in the shader like a
   hand-painted film frame — warm light, cool shadows, brushwork — and changing with the seasons.
   1 world unit = 1 km; heights are real metres, raised a little (EX) so the mountains read from far away. */
import * as THREE from 'three';
import { WX_GLSL } from './weather-glsl.js';

export const S = 1000;             // the map is 1,000 km across
export const EX = 2.6;             // heights are shown 2.6× real
export const UNIT = EX / 1000;     // world units per metre of height
const G = 32;                      // quads along a tile's edge
const LMAX = 8;                    // finest tiles are 1/256 of the map (about 4 km, a vertex every 122 m)
const FINE_LEVEL = 5;              // tiles this fine (about 31 km) or finer ask for the full-resolution heights
const SPLIT = 2.6;                 // split a tile while the camera is nearer than this many tile-widths

/* ---------------------------------------------------------------- shared shader code */
/* Heights, the way large-terrain games do it: a whole-map height texture with mipmaps for distance; the
   full-resolution heights streamed in tiles only where you look, kept in a page atlas on the GPU and found
   through a small page table (virtual texturing); and below the data's own resolution, procedural detail whose
   finest octaves are left out wherever they'd be smaller than a pixel. */
export const HEIGHT_GLSL = `
uniform sampler2D uPages, uPageTab;
uniform vec4 uTileInfo;            // tiles per side, samples per tile, border, atlas size in texels
uniform float uFineOn, uFullN;
uniform float uIchor;               // a region with a Seam crossing: its 'volcanic' layer is smooth ichor-glass
float Hc(vec2 p){ return textureLod(uH, p, 0.0).r; }
float Hf(vec2 p, out float w){
  vec2 t = clamp(p, 0.0, 0.99999)*uTileInfo.x, ti = floor(t);
  vec4 e = textureLod(uPageTab, (ti + 0.5)/uTileInfo.x, 0.0);
  w = e.b*uFineOn;
  if (w < 0.004) { w = 0.0; return 0.0; }
  vec2 slot = floor(e.rg*255.0 + 0.5);
  vec2 q = (slot*(uTileInfo.y + 2.0*uTileInfo.z) + uTileInfo.z + (t - ti)*uTileInfo.y)/uTileInfo.w;
  return textureLod(uPages, q, 0.0).r;
}
// how rough the ground is at a finer scale than the data: rock and badlands most, farmland less, marsh and water none
float roughAt(vec4 m1, vec4 m2, vec4 m3){
  return (0.75 + 2.2*m1.b + 1.3*m2.b + 0.8*m2.g + 0.35*m1.r - 0.35*m1.g + 0.3*m2.a)*(1.0 - m1.a)*(1.0 - m3.r)*(1.0 - 0.6*m3.a)*(1.0 - uIchor*smoothstep(0.1, 0.5, m2.g));   // glass is smooth
}
// relief finer than the data, in metres; px is the ground size (km) of one pixel or vertex here
float Hd(vec2 p, float px, float rough){
  vec2 k = (p - 0.5)*uS;
  float d = (texture(uNoise, k/32.0).g - 0.5)*26.0*smoothstep(1.3, 0.55, px);
  d += (texture(uNoise, k/11.0 + 0.31).g - 0.5)*11.0*smoothstep(0.5, 0.2, px);
  d += (texture(uNoise, k/4.0 + 0.67).a - 0.5)*4.5*smoothstep(0.18, 0.07, px);
  d += (texture(uNoise, k/1.6 + 0.13).g - 0.5)*1.7*smoothstep(0.07, 0.028, px);
  return d*rough;
}`;

export const SKY_GLSL = `
uniform vec3 uSunDir, uSunCol, uAmbSky, uAmbGround, uMoonDir, uMoonCol, uFogCol, uHazeCol;
uniform float uFogDensity, uTime, uNight;
vec3 haze(vec3 c, vec3 wp){
  vec3 d = wp - cameraPosition; float dist = length(d);
  float f = 1.0 - exp(-uFogDensity*uFogDensity*dist*dist);
  float low = exp(-max(wp.y, 0.0)*0.18);                         // thicker near the sea
  f = clamp(f*(0.75 + 0.35*low), 0.0, 1.0);
  vec3 hc = mix(uHazeCol, uFogCol, smoothstep(0.0, 0.7, f));
  return mix(c, hc, f);
}
vec3 sat(vec3 c, float k){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return mix(vec3(l), c, k); }
// a soft shoulder instead of a hard clip, so snow in full sun keeps its shading
vec3 shoulder(vec3 c){ vec3 o = max(c - 0.78, 0.0); return min(c, 0.78) + 0.22*(1.0 - exp(-o/0.3)); }
// painted light: a soft terminator, warm sun, cool blue-violet shade (never black)
vec3 paint(vec3 alb, vec3 n, float shadow, float ao){
  float ndl = dot(n, uSunDir);
  // flat ground gets the sun's full light; slopes facing it get more, slopes turned away fall into cool shade
  float lit = smoothstep(-0.12, 0.25, ndl)*(0.55 + 0.45*clamp(ndl/max(uSunDir.y, 0.25), 0.0, 1.5))*shadow;
  vec3 amb = mix(uAmbGround, uAmbSky, n.y*0.5 + 0.5) * ao;
  vec3 c = alb*amb*vec3(0.86, 0.92, 1.12)*0.62 + sat(alb, 1.25)*uSunCol*lit*0.95;
  c += alb*uMoonCol*max(dot(n, uMoonDir), 0.0)*shadow;
  // a painted-map relief light from the north-west, so the land keeps its shape even when the sun is behind you
  float rel = dot(n, normalize(vec3(-0.62, 0.72, -0.55)))/0.72;
  c *= mix(1.0, clamp(rel, 0.5, 1.35), 0.42);
  return c;
}`;

export const WATER_GLSL = `
uniform sampler2D uNoise;
vec3 waterNormal(vec2 p, float calm){
  float t = uTime;
  vec2 a = p*0.9 + vec2(t*0.020, t*0.013), b = p*2.3 - vec2(t*0.031, -t*0.017);
  float e = 0.004;
  float h0 = texture2D(uNoise, a).g + 0.5*texture2D(uNoise, b).r;
  float hx = texture2D(uNoise, a + vec2(e, 0.0)).g + 0.5*texture2D(uNoise, b + vec2(e, 0.0)).r;
  float hz = texture2D(uNoise, a + vec2(0.0, e)).g + 0.5*texture2D(uNoise, b + vec2(0.0, e)).r;
  return normalize(vec3((h0 - hx)*calm*6.0, 1.0, (h0 - hz)*calm*6.0));
}
vec3 seaColour(float d, vec3 wp, float calm, float foamAmt){
  vec3 shallow = vec3(0.17, 0.53, 0.52), mid = vec3(0.05, 0.27, 0.35), deep = vec3(0.022, 0.085, 0.16);
  vec3 c = mix(shallow, mid, smoothstep(1.5, 110.0, d));
  c = mix(c, deep, smoothstep(110.0, 2200.0, d));
  float cont = fract(log2(d + 1.0)*1.5);                          // faint painted depth contours
  c *= 1.0 - 0.06*smoothstep(0.85, 1.0, cont)*smoothstep(4.0, 30.0, d);
  vec3 n = waterNormal(wp.xz*0.06, calm);
  vec3 v = normalize(cameraPosition - wp);
  vec3 amb = mix(uAmbGround, uAmbSky, 0.85);
  vec3 col = c*(amb*0.9 + uSunCol*max(uSunDir.y, 0.0)*0.75);
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  col = mix(col, uFogCol*0.95, fr*0.6);
  col += uSunCol*pow(max(dot(reflect(-uSunDir, n), v), 0.0), 120.0)*0.9;
  col += uMoonCol*pow(max(dot(reflect(-uMoonDir, n), v), 0.0), 70.0)*2.2;
  // breaking surf along the shore, drawn in painted strokes
  float foam = smoothstep(4.0, 0.3, d) * smoothstep(0.35, 0.75, texture2D(uNoise, wp.xz*0.5 + vec2(uTime*0.03, 0.0)).b + 0.25*sin(uTime*1.3 + d*2.0));
  col = mix(col, (amb + uSunCol*max(uSunDir.y, 0.0))*0.82, clamp(foam*foamAmt, 0.0, 0.8));
  return col;
}`;

const landVS = `
attribute vec3 aTile;
uniform sampler2D uH, uM1, uM2, uM3, uNoise; uniform float uUnit, uS, uSplit, uG;
varying vec2 vUv; varying vec3 vW;
${HEIGHT_GLSL}
void main(){
  // CDLOD: near the far edge of its range a tile's odd vertices slide onto its parent's grid, so neighbouring
  // tiles of different sizes meet exactly and nothing pops when a tile splits or joins
  vec2 g = position.xz*uG;
  vec2 uv0 = aTile.xy + position.xz*aTile.z;
  float w = aTile.z*uS;
  vec3 p0 = vec3((uv0.x - 0.5)*uS, max(Hc(uv0), 0.0)*uUnit, (uv0.y - 0.5)*uS);
  float far = uSplit*2.0*w;
  float morph = clamp((distance(cameraPosition, p0) - far*0.68)/(far*0.27), 0.0, 1.0);
  vec2 gm = g - fract(g*0.5)*2.0*morph;
  vec2 uv = aTile.xy + gm/uG*aTile.z;
  float wf; float hf = Hf(uv, wf);
  float h = mix(Hc(uv), hf, wf);
  if (h > 0.0) {
    float rough = roughAt(textureLod(uM1, uv, 0.0), textureLod(uM2, uv, 0.0), textureLod(uM3, uv, 0.0));
    h += Hd(uv, w/uG*(1.0 + morph), rough*smoothstep(0.0, 8.0, h));
  }
  float y = max(h, 0.0)*uUnit - position.y*aTile.z*uS*0.03;      // the skirt hangs below each tile's edge
  vUv = uv;
  vW = vec3((uv.x - 0.5)*uS, y, (uv.y - 0.5)*uS);
  gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
}`;

const landFS = `
uniform sampler2D uH, uM1, uM2, uM3, uCells;
uniform vec2 uTexel; uniform float uUnit, uS, uShadowSteps;
uniform vec3 uGrass, uLeaf, uField0, uField1, uField2;
uniform float uSnowLine, uLowSnow, uPaleSnow, uFlood, uPackIce, uLava, uLights, uFields, uAsh;
uniform vec4 uGrey; uniform float uDebug;
uniform float uKnown; uniform vec2 uIchorC; uniform vec3 uSeams[7];   // the known lands (1) or a region; a region's Seam crossing
uniform sampler2D uRealm; uniform vec2 uRealmTexel; uniform float uBorders; uniform vec3 uRealmCol[8];
varying vec2 vUv; varying vec3 vW;
${'$'}{SKY}
${'$'}{WX}
${'$'}{WATER}
${HEIGHT_GLSL}
float Hm(vec2 p){ return texture2D(uH, p).r; }      // the whole-map heights, mipmapped for distance
// hand-painted materials (a texture array): two scales, one turned, so no repeat shows
uniform highp sampler2DArray uMat; uniform vec3 uMatAvg[11]; uniform float uMatOn;
vec4 matS(float l, vec2 k, float sz){
  vec4 a = texture(uMat, vec3(k/sz, l));
  vec4 b = texture(uMat, vec3(mat2(0.80, 0.60, -0.60, 0.80)*k/(sz*5.3) + 0.37, l));
  return mix(a, b, 0.4);
}
// on slopes every material is also projected from the side, so nothing smears down a hillside (biplanar mapping)
vec4 matRock(float l, vec3 wp, vec3 n, float sz){
  vec4 top = matS(l, wp.xz, sz);
  float ws = smoothstep(0.8, 0.4, n.y);
  if (ws < 0.01) return top;
  vec2 sd = abs(n.x) > abs(n.z) ? wp.zy : wp.xy;
  return mix(top, matS(l, sd*vec2(1.0, 0.8), sz), ws);
}
// layers meet along their painted heights: the higher-standing paint shows through first
float hmix(float a, float hNew, float hOld){ return clamp(a + (hNew - hOld)*a*(1.0 - a)*2.6, 0.0, 1.0); }
vec3 tint(vec3 want, int l, float k){ return mix(vec3(1.0), clamp(want/max(uMatAvg[l], vec3(0.02)), 0.3, 2.6), k); }
// the Seams' cracks in the glass of a Seam crossing (the Kneeling Fields): a jagged fissure along each of seven
// lines, drawn sharp at any distance and never thinner than a pixel (fainter instead, so it doesn't shimmer);
// halo: how close to a crack this is (km scale), for the glow bleeding into the glass beside it
float seamCrack(vec2 uv, float pxKm, out float halo) {
  float c = 0.0; halo = 0.0;
  for (int k = 0; k < 7; k++) {
    vec3 sm = uSeams[k]; vec2 d = vec2(cos(sm.z), sin(sm.z)), q = uv - sm.xy;
    float along = dot(q, d), dist = -q.x*d.y + q.y*d.x;
    float j = (texture2D(uNoise, vec2(along*9.0, sm.z*0.37)).r - 0.5)*0.0024 + (texture2D(uNoise, vec2(along*40.0, sm.z*0.53 + 0.3)).r - 0.5)*0.0008
            + (texture2D(uNoise, vec2(along*160.0, sm.z*0.71 + 0.6)).g - 0.5)*0.00025;
    float dk = abs(dist + j)*1000.0;
    float w = 0.10 + 0.12*texture2D(uNoise, vec2(along*25.0, sm.z*0.2)).b;
    float we = max(w, pxKm*1.2);
    c = max(c, smoothstep(we, 0.0, dk)*(w/we));
    halo = max(halo, exp(-dk/1.6));
  }
  return c;
}
float Hx(vec2 p, float fine, float px, float rough){
  float h = Hm(p);
  if (fine > 0.0) { float w; float hf = Hf(p, w); h = mix(h, hf, w*fine); }
  if (h > 0.0 && px < 1.3) h += Hd(p, px, rough*smoothstep(0.0, 8.0, h));
  return h;
}
float realmAt(vec2 p){ return floor(texture2D(uRealm, p).r*255.0 + 0.5); }
float sunShadow(vec2 uv, float y0){
  vec2 d2 = uSunDir.xz; float l = length(d2);
  if (uSunDir.y <= 0.0) return 0.0;
  if (l < 1e-3) return 1.0;
  d2 /= l; float rise = uSunDir.y/l;
  float s = 1.0, dist = 0.6;
  for (int i = 0; i < 7; i++){
    if (float(i) >= uShadowSteps) break;
    float hh = max(Hm(uv + d2*dist/uS), 0.0)*uUnit;
    float ray = y0 + rise*dist + 0.015*dist;
    s = min(s, clamp(1.0 - (hh - ray)/(0.04 + 0.05*dist), 0.0, 1.0));
    dist *= 2.0;
  }
  return s;
}
void main(){
  vec2 uv = vUv;
  vec2 fw = fwidth(uv);
  float fwm = max(fw.x, fw.y), px = fwm*uS;
  vec4 m1 = texture2D(uM1, uv), m2 = texture2D(uM2, uv), m3 = texture2D(uM3, uv);
  float rough = roughAt(m1, m2, m3);
  // the full-resolution heights, where they've streamed in and a pixel is small enough to see them
  float fineW; Hf(uv, fineW);
  fineW *= smoothstep(3.0, 1.5, fwm*uFullN);
  float e = max(mix(uTexel.x, 1.0/uFullN, step(0.01, fineW)), fwm*0.9);
  float hc = Hx(uv, fineW, px, rough);
  float hl = Hx(uv - vec2(e, 0.0), fineW, px, rough), hr = Hx(uv + vec2(e, 0.0), fineW, px, rough);
  float hu = Hx(uv - vec2(0.0, e), fineW, px, rough), hd = Hx(uv + vec2(0.0, e), fineW, px, rough);
  float span = 2.0*e*uS;
  vec3 n = normalize(vec3((max(hl, 0.0) - max(hr, 0.0))*uUnit, span, (max(hu, 0.0) - max(hd, 0.0))*uUnit));
  float lap = (hl + hr + hu + hd - 4.0*hc)/(e*uS*1000.0);          // + in hollows, − on ridges
  float slope = 1.0 - n.y;
  float forest = m1.r, farm = m1.g, rock = m1.b, marsh = m1.a, sand = m2.r, volc = m2.g, barren = m2.b, tundra = m2.a;
  float river = m3.r, glow = m3.g, ice = m3.b, urban = m3.a;
  float glass = volc*uIchor; volc -= glass;           // in a region with a Seam crossing, that layer is ichor-glass, not basalt
  // rivers are thinner than a texel in places: take the strongest of a few nearby samples so they don't break into dashes
  vec2 rt = max(fw, uTexel*0.6);
  river = max(river, max(max(texture2D(uM3, uv + vec2(rt.x, 0.0)).r, texture2D(uM3, uv - vec2(rt.x, 0.0)).r), max(texture2D(uM3, uv + vec2(0.0, rt.y)).r, texture2D(uM3, uv - vec2(0.0, rt.y)).r))*0.9);

  // painted texture: big washes of colour, then brushwork, both pinned to the ground
  float wash = texture2D(uNoise, uv*5.0).r, wash2 = texture2D(uNoise, uv*23.0).r;
  // brushwork at whatever scale you're looking from: strokes stay a few dozen pixels long as you zoom
  float kmpp = max(max(fw.x, fw.y)*uS, 0.002);
  float lv = log2(kmpp*90.0), lf = floor(lv), lt = lv - lf;
  vec2 bp = vW.xz/exp2(lf), bp2 = bp*0.5;            // this scale and the next, blended so nothing jumps
  vec2 wo = vec2(wash*0.7, 0.0);
  float brush = mix(texture2D(uNoise, bp*vec2(0.06, 0.12) + wo).b, texture2D(uNoise, bp2*vec2(0.06, 0.12) + wo).b, lt);
  float fine = mix(texture2D(uNoise, bp*0.6).g, texture2D(uNoise, bp2*0.6).g, lt);
  float detail = smoothstep(0.0004, 0.00012, max(fw.x, fw.y));     // close enough to see fields and treetops

  // ground cover
  vec3 grass = uGrass*(0.86 + 0.28*wash) * (0.94 + 0.12*brush);
  grass = mix(grass, grass*vec3(1.06, 1.0, 0.84), wash2*0.7);
  vec3 col = grass;
  // farmland: a patchwork of fields with dark hedgerows
  float fa = floor(texture2D(uCells, vW.xz*0.012).r*4.0)*0.785 + 0.3;   // each district's fields run their own way
  vec2 fp = mat2(cos(fa), sin(fa), -sin(fa), cos(fa))*vW.xz;
  vec4 cell = texture2D(uCells, fp*vec2(0.07, 0.16) + vec2(fine, brush)*0.04);   // strips of field, turned this way and that
  float pick = cell.r;
  vec3 fieldC = pick < 0.33 ? uField0 : pick < 0.66 ? uField1 : uField2;
  fieldC *= 0.9 + 0.2*fine;
  float hedge = smoothstep(0.05, 0.012, cell.g)*detail;
  fieldC = mix(fieldC, mix(uLeaf, grass, 0.4)*0.8, hedge*0.3);
  col = mix(col, mix(grass, fieldC, 0.35 + 0.65*detail), farm);
  // forests: dark clumped canopy; pines stay green, the broadleaf trees turn with the season
  vec4 can = texture2D(uCells, vW.xz*0.5 + 0.37);
  float pine = smoothstep(0.45, 0.62, wash2 + 0.25*slope*4.0 + 0.0005*hc);
  vec3 tree = mix(uLeaf, vec3(0.10, 0.20, 0.12), pine);
  float inGrey = step(uGrey.x, uv.x)*step(uv.x, uGrey.z)*step(uGrey.y, uv.y)*step(uv.y, uGrey.w);
  tree = mix(tree, mix(vec3(0.19, 0.26, 0.20), vec3(0.42, 0.16, 0.12), smoothstep(0.78, 0.95, fine)), inGrey*0.45);
  tree *= 0.72 + 0.5*mix(0.6, smoothstep(0.0, 0.5, can.b), detail);
  col = mix(col, tree, forest);
  // marsh: olive reeds and black pools
  vec3 reed = vec3(0.34, 0.37, 0.20)*(0.85 + 0.3*brush);
  reed = mix(reed, vec3(0.10, 0.17, 0.16), smoothstep(0.62, 0.72, fine*0.7 + wash2*0.3)*0.6);
  col = mix(col, reed, marsh);
  col = mix(col, vec3(0.80, 0.72, 0.53)*(0.9 + 0.2*fine), sand);
  vec3 barC = mix(vec3(0.70, 0.42, 0.20), vec3(0.85, 0.60, 0.33), smoothstep(0.3, 0.7, fract(hc*0.012 + wash*0.6)));
  col = mix(col, barC*(0.9 + 0.15*brush), barren);
  col = mix(col, vec3(0.55, 0.55, 0.45)*(0.88 + 0.24*wash2), tundra);
  // black basalt and obsidian, weathered flows going brown-grey, red scoria round the vents
  vec3 basalt = mix(vec3(0.075, 0.07, 0.072), vec3(0.20, 0.18, 0.165), smoothstep(0.3, 0.85, wash2*0.6 + fine*0.4));
  basalt = mix(basalt, vec3(0.34, 0.13, 0.07), smoothstep(0.25, 0.9, glow*2.0)*0.6);
  col = mix(col, basalt*(0.85 + 0.3*brush), volc);
  // ichor-glass: dark violet to smoky green, the colour of a bruise, yellowing in places, smooth as poured glass [[11 > Titanglass]]
  vec3 glassC = mix(vec3(0.13, 0.07, 0.19), vec3(0.14, 0.18, 0.12), smoothstep(0.32, 0.78, wash*0.65 + wash2*0.35));
  glassC = mix(glassC, vec3(0.30, 0.26, 0.11), smoothstep(0.80, 0.96, wash2)*0.35);
  glassC = mix(glassC, vec3(0.22, 0.11, 0.31), smoothstep(0.62, 0.92, fine)*0.25);
  col = mix(col, glassC, glass);
  // bare rock on steep ground and high peaks, banded like painted strata
  vec3 rockC = mix(vec3(0.40, 0.37, 0.35), vec3(0.52, 0.47, 0.41), 0.5 + 0.5*sin(hc*0.025 + wash*9.0));
  rockC = mix(rockC, basalt*1.3, volc);
  float rk = clamp(rock + smoothstep(0.55, 0.78, slope*1.6 + 0.2*brush)*(1.0 - 0.75*forest), 0.0, 1.0)*(1.0 - glass);   // forest holds steep ground; only near-cliffs go bare
  col = mix(col, rockC*(0.85 + 0.3*brush), rk);
  // towns: a warm jumble of roofs
  vec3 roofs = mix(vec3(0.47, 0.30, 0.24), vec3(0.58, 0.56, 0.52), step(0.55, fine));
  col = mix(col, roofs*(0.8 + 0.4*can.r), urban*0.9);
  // snow and ice: the snow line moves with the season; the Pale has its own winter
  float snowN = wash*420.0 + brush*160.0;
  float warm = clamp(volc + barren + glass*2.0 + uKnown*smoothstep(0.74, 0.80, uv.y), 0.0, 1.0);   // the Ashward and the Barrens rarely see snow; the glass is warm underfoot
  float snowLine = uSnowLine + 2200.0*warm;
  float snow = smoothstep(snowLine - 140.0, snowLine + 160.0, hc + snowN - 200.0) * (1.0 - smoothstep(0.55, 0.85, slope*1.7));
  snow = max(snow, tundra*uPaleSnow*smoothstep(0.2, 0.5, wash*0.6 + uPaleSnow*0.6));
  snow = max(snow, 0.75*uLowSnow*smoothstep(0.62 - uLowSnow*0.45, 0.9 - uLowSnow*0.45, wash2*0.55 + wash*0.3 + fine*0.15)*(1.0 - marsh)*(1.0 - warm)*step(4.0, hc));
  snow = max(snow, ice);
  col = mix(col, mix(vec3(0.80, 0.84, 0.90), vec3(0.88, 0.90, 0.93), fine), clamp(snow, 0.0, 1.0)*(1.0 - glow));
  // the ash season: the rain brings the volcanoes' ash down over the Ashward like a grey snow
  float ashfall = uAsh*uKnown*smoothstep(0.76, 0.81, uv.y)*(1.0 - glow)*smoothstep(0.3, 0.55, fine*0.4 + wash2*0.3 + 0.3*uAsh)*smoothstep(0.16, 0.04, slope);   // it settles on the gentle ground; steep gully walls stay black
  col = mix(col, vec3(0.42, 0.41, 0.40)*(0.85 + 0.3*fine), ashfall*0.8);

  // up close, hand-painted materials take over from the broad colours (terrain splatting, as real games do): the same
  // masks, slope and snow decide each layer; layers meet along their painted heights; the vegetation keeps the season
  float close = uMatOn*smoothstep(0.10, 0.025, px);
  if (close > 0.001) {
    vec2 k = vW.xz;
    vec4 t = matRock(0.0, vW, n, 0.06);
    vec3 tc = t.rgb*tint(grass, 0, 1.0); float th = t.a, a;
    if (farm > 0.01) { t = matS(2.0, fp, 0.05); a = hmix(farm, t.a, th); tc = mix(tc, t.rgb*tint(fieldC, 2, 0.9), a); th = mix(th, t.a, a); }
    if (forest > 0.01) { t = matRock(3.0, vW + 0.21, n, 0.14); a = hmix(forest, t.a, th); tc = mix(tc, t.rgb*tint(tree, 3, 1.0), a); th = mix(th, t.a, a); }
    if (marsh > 0.01) { t = matS(10.0, k, 0.10); a = hmix(marsh, t.a, th); tc = mix(tc, t.rgb*tint(reed, 10, 0.4), a); th = mix(th, t.a, a); }
    if (sand > 0.01) { t = matS(7.0, k, 0.08); a = hmix(sand, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (barren > 0.01) { t = matRock(9.0, vW, n, 0.10); a = hmix(barren, t.a, th); tc = mix(tc, t.rgb*tint(barC, 9, 0.3), a); th = mix(th, t.a, a); }
    if (tundra > 0.01) { t = matRock(1.0, vW, n, 0.08); a = hmix(tundra, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (volc > 0.01) { t = matRock(8.0, vW, n, 0.10); a = hmix(volc, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (rk > 0.01) {
      vec4 r = matRock(4.0, vW, n, 0.16);
      vec4 sc = matRock(5.0, vW, n, 0.10);
      t = mix(r, sc, smoothstep(0.5, 0.25, slope*1.6)*0.85);        // loose scree on the gentler rocky ground, cliff faces on the steep
      t.rgb = mix(t.rgb, t.rgb*tint(basalt*1.6, 4, 1.0), volc);
      a = hmix(rk, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a);
    }
    float sn = clamp(snow, 0.0, 1.0)*(1.0 - glow);
    if (sn > 0.01) { t = matRock(6.0, vW, n, 0.12); a = hmix(sn, t.a + 0.2, th); tc = mix(tc, t.rgb, a); }
    tc = mix(tc, tc*vec3(0.78, 0.77, 0.76), ashfall*0.6);
    tc = mix(tc, col, glass);                               // glass stays smooth up close
    col = mix(col, tc, close);
  }

  col *= 0.9 + 0.2*brush;   // brushwork over everything
  // light: cast shadows from the hills, darker hollows and brighter ridges
  float sh = sunShadow(uv, max(hc, 0.0)*uUnit);
  sh *= wxShadow(vW, uUnit);                                  // the clouds' shadows
  float ao = clamp(1.0 - lap*0.9, 0.55, 1.15);
  // shading only: gentle hills are lit as if a little steeper, the way relief maps and terrain renderers bring out
  // low relief, so rolling country reads even under a high sun; steep ground is lit as it is
  vec3 ns = normalize(vec3(n.x*2.0, n.y, n.z*2.0));
  ns = mix(ns, n, smoothstep(0.10, 0.35, slope));
  vec3 c = paint(col, ns, sh, ao);
  c *= 1.0 + clamp(-lap, 0.0, 0.6)*0.25*smoothstep(-0.05, 0.3, uSunDir.y);
  if (glass > 0.01) {   // glass shines: the sun's glint, and the sky mirrored at a low angle
    vec3 vd = normalize(cameraPosition - vW), hv = normalize(uSunDir + vd);
    c += glass*(uSunCol*pow(max(dot(n, hv), 0.0), 120.0)*1.6*sh*smoothstep(-0.02, 0.1, uSunDir.y) + uAmbSky*pow(1.0 - max(dot(n, vd), 0.0), 4.0)*0.4);
  }

  // rivers (wider in the spring floods)
  float rv = smoothstep(0.45 - uFlood*0.3, 0.7 - uFlood*0.3, river)*(1.0 - 0.9*clamp(snow, 0.0, 1.0));
  float frozen = smoothstep(800.0, 300.0, uSnowLine)*0.6;
  vec3 rcol = mix(seaColour(2.5, vW, 0.4, 0.0), vec3(0.85, 0.9, 0.95)*mix(uAmbSky, uSunCol, 0.5), frozen);
  c = mix(c, rcol, rv);
  // the Spring Floods: the Vell spills over the low, flat fields beside it — brown water, worst in a bad year [[03 > The Spring Floods]]
  float nearRiver = max(texture2D(uM3, uv, 4.5).r*2.2, texture2D(uM3, uv, 6.0).r*3.5);
  float spill = uFloodSpill*smoothstep(0.035, 0.18, nearRiver)*smoothstep(0.05, 0.015, slope)*(1.0 - rv)*step(0.5, hc)*smoothstep(0.3, 0.55, wash*0.7 + wash2*0.3 + 0.15);
  c = mix(c, mix(rcol, vec3(0.40, 0.34, 0.25)*mix(uAmbSky, uSunCol, 0.5)*1.4, 0.55), spill*0.85);
  // the Widow's Tides: the sea comes up over the Drownland flats when the moons line up [[03 > The Widow's Tides]]
  float flats = 1.0 + 6.0*marsh*smoothstep(0.04, 0.01, slope)*smoothstep(1.8, 3.6, uTide);   // on the Widow's Night the marsh flats go under, and far
  float tideW = (1.0 - step(0.5, abs(realmAt(uv) - 4.0)))*smoothstep(uTide*flats, uTide*flats - 0.6, hc)*step(-0.2, hc);
  c = mix(c, seaColour(0.6 + max(uTide - hc, 0.0), vW, 0.6, 0.6), tideW*0.9);
  c *= 1.0 - 0.12*wxB(vW.xz).r*uWxOn;                         // rain-dark ground

  // the sea, with a beach of shallow water over the sand
  float cw = fwidth(hc)*0.8 + 0.4;
  float wet = 1.0 - smoothstep(-cw, cw*0.5, hc);
  if (wet > 0.0) {
    float d = max(-hc, 0.0);
    vec3 sc = seaColour(d, vW, 1.0, 1.0);
    vec3 bed = paint(mix(vec3(0.62, 0.55, 0.42), col, 0.3), vec3(0.0, 1.0, 0.0), sh, 1.0);
    sc = mix(sc, bed, smoothstep(9.0, 0.0, d)*0.45);
    // the Rime Freeze: pack ice spreads out from the north shore over the shallows, past sight of land, with a ragged
    // edge that follows the sea floor — not a sheet to the horizon [[03 > The Rime Freeze]]
    float north = uKnown*smoothstep(0.30, 0.08, uv.y)*smoothstep(0.0, 0.03, uv.y + (wash - 0.5)*0.02)*smoothstep(0.0, 0.03, min(uv.x, 1.0 - uv.x) + (wash2 - 0.5)*0.02);
    float reach = uPackIce*1000.0*north + (texture2D(uNoise, uv*1.3 + 0.37).g - 0.5)*1100.0 + (wash - 0.5)*420.0 + (wash2 - 0.5)*180.0;   // big lobes and bays, then ragged edges
    float iceEdge = north > 0.001 ? (reach - d)/8000.0 : -1.0;
    float pack = smoothstep(0.0, 0.012, iceEdge);
    vec4 floe = texture2D(uCells, vW.xz*0.25);
    vec3 iceC = paint(vec3(0.80, 0.87, 0.93)*(0.9 + 0.1*fine), vec3(0.0, 1.0, 0.0), sh, 1.0);
    iceC = mix(iceC, sc, smoothstep(0.05, 0.0, floe.g)*smoothstep(0.03, 0.0, iceEdge - 0.01));
    sc = mix(sc, iceC, pack);
    c = mix(c, sc, wet);
  }
  // lava and hot ground glow, brighter at night; town lights after dark
  float flick = 0.8 + 0.2*sin(uTime*5.0 + vW.x*1.7)*sin(uTime*2.3 + vW.z*1.3);
  if (uIchor > 0.5) {
    // the Seams glow in their cracks, and the glass with them, as if charging and losing charge at once (Hunter):
    // light runs in along the cracks toward the crossing while it drains out from it, so one stretch brightens as the
    // next dims. Pale violet, going green-white where it's strongest; seen by day, bright by night [[03 > The Kneeling Fields]]
    float halo, cr = seamCrack(uv, kmpp, halo)*smoothstep(0.2, 0.6, glass);
    float net = smoothstep(0.07, 0.0, texture2D(uCells, vW.xz*0.9).g)*smoothstep(0.35, 0.05, kmpp)*halo*0.55*glass;   // fine crazing beside the cracks
    float rr = length(uv - uIchorC)*1000.0, ph = (wash - 0.5)*5.0 + (wash2 - 0.5)*2.0;
    float inW = 0.5 + 0.5*sin(uTime*0.9 + rr*0.11 + ph), outW = 0.5 + 0.5*sin(uTime*0.6 - rr*0.07 + ph*0.6 + 2.1);
    float charge = clamp(0.65*(inW + outW) - 0.35, 0.0, 1.0);
    float night = clamp((uLava - 0.55)/0.75, 0.0, 1.0);
    vec3 vi = vec3(0.62, 0.36, 1.0), ich = mix(vi, vec3(0.82, 1.0, 0.86), charge*charge);
    c += ich*max(cr, net*charge)*(0.25 + 1.4*charge)*(0.45 + 1.1*night);
    c += vi*halo*glass*charge*(0.04 + 0.14*night);
    c += vec3(0.40, 0.22, 0.68)*glass*(0.015 + 0.09*charge)*night;
  } else {
    c += vec3(1.0, 0.33, 0.06)*glow*uLava*flick*(0.7 + 1.2*(0.6 + 0.4*brush));
  }
  // realm borders: each realm inks its own side of the line in its colours; claimed-but-unheld ground is hatched
  if (uBorders > 0.0) {
    vec2 wob = (texture2D(uNoise, uv*37.0).rg - 0.5)*uRealmTexel*3.0;
    vec2 q = uv + wob;
    float r0 = realmAt(q);
    if (r0 < 254.5) {
      float px = max(max(fw.x, fw.y)*1.6, uRealmTexel.x*0.5);
      float edge = 0.0;
      for (int k = 0; k < 4; k++) {
        vec2 d = k == 0 ? vec2(1.0, 0.0) : k == 1 ? vec2(-1.0, 0.0) : k == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0);
        float r1 = realmAt(q + d*px);
        if (r1 < 254.5 && abs(r1 - r0) > 0.5) edge = 1.0;
      }
      vec3 rc = uRealmCol[int(r0)];
      c = mix(c, c*0.7 + rc*0.3*(0.5 + 0.5*dot(c, vec3(0.33))), 0.25*uBorders);
      if (r0 > 5.5) c = mix(c, c*0.78, step(0.55, fract((gl_FragCoord.x + gl_FragCoord.y)/10.0))*0.4*uBorders);
      c = mix(c, rc*(0.85 + 0.3*brush), edge*0.9*uBorders);
    }
  }
  float lamp = urban*smoothstep(0.62, 0.8, can.r*0.7 + fine*0.5)*uLights;
  c += vec3(1.0, 0.70, 0.35)*lamp*1.4;
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
  if (uDebug > 0.5) gl_FragColor = vec4(uDebug > 1.5 ? vec3(hc/3000.0) : n*0.5 + 0.5, 1.0);
}`;

const oceanVS = `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const oceanFS = `uniform float uPackIce; varying vec3 vW;
${'$'}{SKY}
${'$'}{WX}
${'$'}{WATER}
void main(){
  vec2 uv = vW.xz/${S.toFixed(1)} + 0.5;
  vec3 c = seaColour(2400.0, vW, 1.0, 0.0);
  c *= 0.6 + 0.4*wxShadow(vW, 0.0026);
  float wash = texture2D(uNoise, uv*5.0).r;
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
}`;

const fill = (src) => src.split('${SKY}').join(SKY_GLSL).split('${WATER}').join(WATER_GLSL).split('${WX}').join(WX_GLSL);

/* ---------------------------------------------------------------- textures */
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// tileable noise: R = soft washes, G = finer noise, B = brush streaks, A = ridged
export function makeNoise(size = 256) {
  const r = rng(17);
  const grid = (p) => { const g = new Float32Array(p * p); for (let i = 0; i < g.length; i++) g[i] = r(); return g; };
  const val = (g, p, x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const i0 = ((xi % p) + p) % p, j0 = ((yi % p) + p) % p, i1 = (i0 + 1) % p, j1 = (j0 + 1) % p;
    const a = g[j0 * p + i0], b = g[j0 * p + i1], c = g[j1 * p + i0], d = g[j1 * p + i1];
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  };
  const oct = [4, 8, 16, 32, 64].map(p => ({ p, g: grid(p) }));
  const oct2 = [16, 32, 64, 128].map(p => ({ p, g: grid(p) }));
  const sx = [{ px: 8, py: 64 }, { px: 16, py: 128 }, { px: 32, py: 256 }].map(o => ({ ...o, g: grid(o.px * o.py) }));
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    let a = 0, w = 0.5, t = 0; for (const o of oct) { a += w * val(o.g, o.p, u * o.p, v * o.p); t += w; w *= 0.5; } a /= t;
    let b = 0; w = 0.5; t = 0; for (const o of oct2) { b += w * val(o.g, o.p, u * o.p, v * o.p); t += w; w *= 0.55; } b /= t;
    let c = 0; w = 0.6; t = 0;
    for (const o of sx) {   // long strokes: stretched noise on a px × py lattice
      const gx = u * o.px, gy = v * o.py, xi = Math.floor(gx), yi = Math.floor(gy), fx = gx - xi, fy = gy - yi;
      const at = (i, j) => o.g[(((j % o.py) + o.py) % o.py) * o.px + ((i % o.px) + o.px) % o.px];
      const ssx = fx * fx * (3 - 2 * fx), ssy = fy * fy * (3 - 2 * fy);
      const vv = (at(xi, yi) * (1 - ssx) + at(xi + 1, yi) * ssx) * (1 - ssy) + (at(xi, yi + 1) * (1 - ssx) + at(xi + 1, yi + 1) * ssx) * ssy;
      c += w * vv; t += w; w *= 0.5;
    }
    c /= t;
    let d = 0; w = 0.5; t = 0; for (const o of oct2) { d += w * (1 - Math.abs(val(o.g, o.p, u * o.p + 7.3, v * o.p) * 2 - 1)); t += w; w *= 0.5; } d /= t;
    const i = (y * size + x) * 4;
    const st = (q) => Math.max(0, Math.min(255, Math.round(q * 255)));
    data[i] = st((a - 0.5) * 1.8 + 0.5); data[i + 1] = st((b - 0.5) * 1.8 + 0.5); data[i + 2] = st((c - 0.5) * 2.0 + 0.5); data[i + 3] = st(d);
  }
  return tex(data, size, 4, true);
}
// tileable cells: R = each cell's own random value, G = distance to the cell's edge, B = distance to its centre
export function makeCells(size = 256, P = 16) {
  const r = rng(91), pts = [];
  for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) pts.push([(i + 0.15 + 0.7 * r()) / P, (j + 0.15 + 0.7 * r()) / P, r()]);
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + 0.5) / size, v = (y + 0.5) / size, ci = Math.floor(u * P), cj = Math.floor(v * P);
    let f1 = 9, f2 = 9, id = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = (ci + di + P) % P, jj = (cj + dj + P) % P, p = pts[jj * P + ii];
      const px = p[0] + (ci + di < 0 ? -1 : ci + di >= P ? 1 : 0), py = p[1] + (cj + dj < 0 ? -1 : cj + dj >= P ? 1 : 0);
      const dd = Math.hypot(px - u, py - v) * P;
      if (dd < f1) { f2 = f1; f1 = dd; id = p[2]; } else if (dd < f2) f2 = dd;
    }
    const i = (y * size + x) * 4;
    data[i] = Math.round(id * 255); data[i + 1] = Math.min(255, Math.round((f2 - f1) * 0.5 * 255)); data[i + 2] = Math.min(255, Math.round(f1 * 255)); data[i + 3] = 255;
  }
  const t = tex(data, size, 4, true); t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
function tex(data, n, ch, repeat, type) {
  const t = new THREE.DataTexture(data, n, n, ch === 4 ? THREE.RGBAFormat : THREE.RedFormat, type || THREE.UnsignedByteType);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; else t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
// heights as a half-float texture, with its own mip chain (half floats can't make their own mips everywhere)
function heightTex(h, n) {
  const toH = THREE.DataUtils.toHalfFloat, levels = [];
  let cur = h, size = n;
  for (;;) {
    const d = new Uint16Array(size * size); for (let i = 0; i < d.length; i++) d[i] = toH(cur[i]);
    levels.push({ data: d, width: size, height: size });
    if (size === 1) break;
    const s2 = size >> 1, nx = new Float32Array(s2 * s2);
    for (let y = 0; y < s2; y++) for (let x = 0; x < s2; x++) { const i = 2 * y * size + 2 * x; nx[y * s2 + x] = (cur[i] + cur[i + 1] + cur[i + size] + cur[i + size + 1]) * 0.25; }
    cur = nx; size = s2;
  }
  const t = new THREE.DataTexture(levels[0].data, n, n, THREE.RedFormat, THREE.HalfFloatType);
  t.mipmaps = levels; t.generateMipmaps = false;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapNearestFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
  return t;
}
function maskTex(planes, sn, k) {
  const d = new Uint8Array(sn * sn * 4);
  for (let c = 0; c < 4; c++) { const p = planes[k * 4 + c]; for (let i = 0; i < sn * sn; i++) d[i * 4 + c] = p[i]; }
  return tex(d, sn, 4, false);
}

/* ---------------------------------------------------------------- hand-painted materials */
// map/materials.js holds the eleven painted ground textures stacked top to bottom (tools/make_materials.py) and
// their painted heights; together they become one texture array, mipmapped on the GPU
const MAT_N = 11, MAT_SIZE = 512;
function emptyArray() { const t = new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1); t.needsUpdate = true; return t; }
function loadImage(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; }); }
function blobImage(b64) {
  const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([u], { type: 'image/jpeg' }));
  return loadImage(url).then(image => { URL.revokeObjectURL(url); return image; }, error => {
    URL.revokeObjectURL(url); throw error;
  });
}
function loadMaterials(uni, isAlive, lowPower = false) {
  isAlive = typeof isAlive === 'function' ? isAlive : () => true;
  const got = window.MARROW_MATERIALS ? Promise.resolve() : new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = 'map/materials.js';
    sc.onload = () => { sc.remove(); res(); }; sc.onerror = error => { sc.remove(); rej(error); };
    document.head.appendChild(sc);
  });
  return got.then(() => Promise.all([blobImage(window.MARROW_MATERIALS.c), blobImage(window.MARROW_MATERIALS.h)])).then(([ci, hi]) => {
    if (!isAlive()) return;
    const w = MAT_SIZE, hgt = MAT_SIZE * MAT_N, cv = document.createElement('canvas'); cv.width = w; cv.height = hgt;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(ci, 0, 0); let colour = g.getImageData(0, 0, w, hgt).data;
    const data = new Uint8Array(w * hgt * 4);
    for (let i = 0; i < w * hgt; i++) { data[i * 4] = colour[i * 4]; data[i * 4 + 1] = colour[i * 4 + 1]; data[i * 4 + 2] = colour[i * 4 + 2]; }
    colour = null; ci = null;
    g.clearRect(0, 0, w, hgt); g.drawImage(hi, 0, 0); let heights = g.getImageData(0, 0, w, hgt).data;
    for (let i = 0; i < w * hgt; i++) data[i * 4 + 3] = heights[i * 4];
    heights = null; hi = null;
    const per = w * w;
    uni.uMatAvg.value.forEach((col, l) => {
      let r = 0, gg = 0, b = 0;
      for (let i = l * per; i < (l + 1) * per; i += 7) { r += data[i * 4]; gg += data[i * 4 + 1]; b += data[i * 4 + 2]; }
      const k = Math.ceil(per / 7) * 255; col.setRGB(r / k, gg / k, b / k);
    });
    const t = new THREE.DataArrayTexture(data, w, w, MAT_N);
    t.format = THREE.RGBAFormat; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = lowPower ? 2 : 8; t.needsUpdate = true;
    if (!isAlive()) { t.dispose(); return; }
    const old = uni.uMat.value; uni.uMat.value = t; uni.uMatOn.value = 1; old.dispose();
  });
}

/* ---------------------------------------------------------------- streaming the full-resolution heights */
/* The full heights (4096 samples a side) are 256 tiles written by tools/make_terrain.py; only the ones under
   the finer parts of the view are loaded, decoded, and copied into free pages of a GPU atlas, nearest first,
   a few at a time; the least recently used page is reused when the atlas is full; each tile fades in over a
   moment so nothing pops; decoded tiles stay in a small memory cache so coming back is instant. */
function makeStream(renderer, meta, uni) {
  if (!meta.tiles || !meta.tileHave) return null;
  const NT = meta.tiles, TN = meta.tileN, TB = meta.tileBorder, P = TN + 2 * TB, SL = 8, A = P * SL, have = meta.tileHave;
  const pages = new THREE.DataTexture(new Uint16Array(A * A), A, A, THREE.RedFormat, THREE.HalfFloatType);
  pages.magFilter = pages.minFilter = THREE.LinearFilter; pages.generateMipmaps = false; pages.wrapS = pages.wrapT = THREE.ClampToEdgeWrapping; pages.needsUpdate = true;
  const tab = new Uint8Array(NT * NT * 4);
  const pageTab = new THREE.DataTexture(tab, NT, NT, THREE.RGBAFormat); pageTab.magFilter = pageTab.minFilter = THREE.NearestFilter; pageTab.generateMipmaps = false; pageTab.needsUpdate = true;
  renderer.initTexture(pages);
  Object.assign(uni.uPages, { value: pages }); uni.uPageTab.value = pageTab; uni.uTileInfo.value.set(NT, TN, TB, A); uni.uFineOn.value = 1;
  const state = new Map();            // tile index -> { half, slot, used, t0, loading }
  const slots = new Array(SL * SL).fill(-1);
  const want = new Map(); let frame = 0, busy = 0;
  const cpuCache = [];                // most recent decoded tiles, kept for a quick return
  const stats = { loaded: 0, resident: 0, requests: 0 };
  const waiting = new Map();
  const onTile = (i, j, b64) => { const k = j * NT + i, cb = waiting.get(k); if (cb) { waiting.delete(k); cb(b64); } };
  window.MARROW_TILE = onTile;
  function fetchTile(k) {
    const i = k % NT, j = (k / NT) | 0;
    return new Promise((res, rej) => {
      waiting.set(k, res);
      const sc = document.createElement('script'); sc.src = `${meta.region ? 'map/regions/' + meta.region + '/tiles/' : 'map/tiles/'}t_${i}_${j}.js`; sc.async = true;
      sc.onload = () => sc.remove(); sc.onerror = () => { sc.remove(); waiting.delete(k); rej(new Error('tile ' + k)); };
      document.head.appendChild(sc);
    });
  }
  // tiles are decoded off the main thread (a Web Worker): inflate, undo the prediction, turn metres into half floats
  const WORKER_SRC = `
    const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
    function toHalf(v){ f32[0] = v; const x = u32[0], s = (x >>> 16) & 0x8000; let e = ((x >>> 23) & 0xff) - 112, m = x & 0x7fffff;
      if (e <= 0) return s; if (e >= 31) return s | 0x7c00; return s | (e << 10) | ((m + 0x1000) >>> 13); }
    onmessage = async (ev) => {
      const { id, b64, P } = ev.data;
      try {
        const bin = atob(b64), raw = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
        const st = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
        const r = new Uint16Array(await new Response(st).arrayBuffer());
        const out = new Uint16Array(P * P);
        let prev = new Int32Array(P), row = new Int32Array(P);
        for (let y = 0; y < P; y++) {
          for (let x = 0; x < P; x++) {
            const p = y && x ? row[x - 1] + prev[x] - prev[x - 1] : x ? row[x - 1] : y ? prev[x] : 0;
            const q = (r[y * P + x] + p) & 65535; row[x] = q; out[y * P + x] = toHalf(q * 0.2 - 6000);
          }
          const t = prev; prev = row; row = t;
        }
        postMessage({ id, out }, [out.buffer]);
      } catch (e) { postMessage({ id, err: String(e) }); }
    };`;
  let worker = null, wid = 0; const wcb = new Map();
  try {
    worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' })));
    worker.onmessage = (ev) => { const cb = wcb.get(ev.data.id); if (cb) { wcb.delete(ev.data.id); ev.data.err ? cb[1](new Error(ev.data.err)) : cb[0](ev.data.out); } };
  } catch (e) { worker = null; }
  async function decodeHere(b64) {      // the same, on the main thread, where workers aren't allowed
    const bin = atob(b64), raw = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
    const st = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
    const r = new Uint16Array(await new Response(st).arrayBuffer());
    const out = new Uint16Array(P * P), toH = THREE.DataUtils.toHalfFloat;
    let prevRow = new Int32Array(P), row = new Int32Array(P);
    for (let y = 0; y < P; y++) {
      for (let x = 0; x < P; x++) {
        const p = y && x ? row[x - 1] + prevRow[x] - prevRow[x - 1] : x ? row[x - 1] : y ? prevRow[x] : 0;
        const q = (r[y * P + x] + p) & 65535; row[x] = q;
        out[y * P + x] = toH(q * 0.2 - 6000);
      }
      const t = prevRow; prevRow = row; row = t;
    }
    return out;
  }
  function decode(b64) {
    if (!worker) return decodeHere(b64);
    return new Promise((res, rej) => { const id = ++wid; wcb.set(id, [res, rej]); worker.postMessage({ id, b64, P }); })
      .catch(() => { worker = null; return decodeHere(b64); });
  }
  function place(k, half) {
    // a free page, or the one used least recently that isn't needed right now
    let sl = slots.indexOf(-1);
    if (sl < 0) {
      let best = -1, bu = Infinity;
      slots.forEach((o, s) => { const st = state.get(o); if (st && st.used < frame && st.used < bu) { bu = st.used; best = s; } });
      if (best < 0) return false;
      const old = slots[best], os = state.get(old);
      if (os) { os.slot = -1; tab[old * 4 + 2] = 0; }
      sl = best;
    }
    slots[sl] = k;
    const src = new THREE.DataTexture(half, P, P, THREE.RedFormat, THREE.HalfFloatType);
    renderer.copyTextureToTexture(src, pages, null, new THREE.Vector2((sl % SL) * P, ((sl / SL) | 0) * P));
    const st = state.get(k); st.slot = sl; st.t0 = performance.now();
    tab[k * 4] = sl % SL; tab[k * 4 + 1] = (sl / SL) | 0; tab[k * 4 + 2] = 1; pageTab.needsUpdate = true;
    return true;
  }
  function start(k) {
    const st = { half: null, slot: -1, used: frame, t0: 0, loading: true };
    state.set(k, st); busy++; stats.requests++;
    const cached = cpuCache.find(c => c.k === k);
    const got = cached ? Promise.resolve(cached.half) : fetchTile(k).then(decode);
    got.then(half => {
      busy--; st.loading = false; st.half = half; stats.loaded++;
      if (!cached) { cpuCache.push({ k, half }); if (cpuCache.length > 40) cpuCache.shift(); }
      if (st.used >= frame - 2) place(k, half);
    }).catch(() => { busy--; st.loading = false; st.failed = true; });
  }
  return {
    stats,
    begin() { frame++; want.clear(); },
    want(x0, y0, dist) {
      const k = Math.min(NT - 1, Math.floor(y0 * NT + 1e-6)) * NT + Math.min(NT - 1, Math.floor(x0 * NT + 1e-6));
      if (have[k] !== '1') return;
      const d = want.get(k); if (d === undefined || dist < d) want.set(k, dist);
    },
    end() {
      const order = [...want.entries()].sort((a, b) => a[1] - b[1]);
      const now = performance.now();
      for (const [k] of order) {
        let st = state.get(k);
        if (st) { st.used = frame; if (!st.loading && st.slot < 0 && st.half && !st.failed) place(k, st.half); }
        else if (busy < 3) start(k);
      }
      // fade tiles in as they arrive
      let dirty = false; stats.resident = 0;
      slots.forEach(k => {
        if (k < 0) return; const st = state.get(k); if (!st || st.slot < 0) return;
        stats.resident++;
        const f = Math.min(255, Math.round((now - st.t0) / 350 * 255));
        if (tab[k * 4 + 2] !== Math.max(1, f)) { tab[k * 4 + 2] = Math.max(1, f); dirty = true; }
      });
      if (dirty) pageTab.needsUpdate = true;
      // forget tiles that have left the view and have no page
      for (const [k, st] of state) if (st.slot < 0 && !st.loading && st.used < frame - 60) state.delete(k);
    },
    dispose() { pages.dispose(); pageTab.dispose(); if (window.MARROW_TILE === onTile) window.MARROW_TILE = () => {}; waiting.clear(); if (worker) worker.terminate(); },   // a tile still on its way after the map closes is simply ignored
  };
}

/* ---------------------------------------------------------------- the tiles */
function tileGeometry() {
  const pos = [], idx = [], v = (x, y, skirt) => { pos.push(x / G, skirt, y / G); return pos.length / 3 - 1; };
  const id = [];
  for (let y = 0; y <= G; y++) for (let x = 0; x <= G; x++) id.push(v(x, y, 0));
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
    const a = id[y * (G + 1) + x], b = a + 1, c = a + G + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  // skirts: a strip hanging down from each edge, hiding the cracks between tiles of different sizes
  const edge = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], [ax, ay] = a, [bx, by] = b;
    const ta = id[ay * (G + 1) + ax], tb = id[by * (G + 1) + bx], sa = v(ax, ay, 1), sb = v(bx, by, 1); idx.push(ta, sa, tb, tb, sa, sb, ta, tb, sa, tb, sb, sa); } };
  const line = (f) => { const p = []; for (let i = 0; i <= G; i++) p.push(f(i)); return p; };
  edge(line(i => [i, 0])); edge(line(i => [i, G])); edge(line(i => [0, i])); edge(line(i => [G, i]));
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

export function makeLand(renderer, land, meta, U, lowPower = false) {
  const noise = makeNoise(), cells = makeCells();
  const uni = Object.assign({
    uH: { value: null }, uM1: { value: null }, uM2: { value: null }, uM3: { value: null }, uNoise: { value: noise }, uCells: { value: cells },
    uTexel: { value: new THREE.Vector2() }, uUnit: { value: UNIT }, uS: { value: S }, uShadowSteps: { value: lowPower ? 4 : 7 },
    uGrass: { value: new THREE.Color() }, uLeaf: { value: new THREE.Color() },
    uField0: { value: new THREE.Color() }, uField1: { value: new THREE.Color() }, uField2: { value: new THREE.Color() },
    uSnowLine: { value: 3000 }, uAsh: { value: 0 }, uLowSnow: { value: 0 }, uPaleSnow: { value: 0 }, uFlood: { value: 0 }, uPackIce: { value: 0 }, uFields: { value: 2 },
    uLava: { value: 1 }, uLights: { value: 0 }, uDebug: { value: 0 },
    uKnown: { value: 1 }, uIchor: { value: 0 }, uIchorC: { value: new THREE.Vector2(0.5, 0.5) }, uSeams: { value: [0, 1, 2, 3, 4, 5, 6].map(() => new THREE.Vector3(9, 9, 0)) },
    uRealm: { value: null }, uRealmTexel: { value: new THREE.Vector2(1 / 1024, 1 / 1024) }, uBorders: { value: 0 },
    uRealmCol: { value: REALM_COLOURS.map(c => new THREE.Color(...c)) }, uGrey: { value: new THREE.Vector4(...(meta.greyroot || [0, 0, 0, 0])) },
    uSplit: { value: SPLIT }, uG: { value: G },
    uMat: { value: emptyArray() }, uMatAvg: { value: Array.from({ length: 11 }, () => new THREE.Color(0.5, 0.5, 0.5)) }, uMatOn: { value: 0 },
    uPages: { value: null }, uPageTab: { value: null }, uTileInfo: { value: new THREE.Vector4(1, 1, 0, 1) }, uFineOn: { value: 0 }, uFullN: { value: meta.fullN || 2048 },
  }, U);
  const stream = makeStream(renderer, meta, uni);
  let disposed = false, materialsRequested = false, materialsRetryAt = 0;
  function requestMaterials() {
    if (materialsRequested || disposed || Date.now() < materialsRetryAt) return;
    materialsRequested = true;
    loadMaterials(uni, () => !disposed, lowPower).catch(() => {
      materialsRequested = false; materialsRetryAt = Date.now() + 5000;
    });
  }
  if (!lowPower) requestMaterials();
  const mat = new THREE.ShaderMaterial({ vertexShader: landVS, fragmentShader: fill(landFS), uniforms: uni });
  const geo = tileGeometry();
  const MAXT = lowPower ? 420 : 900, tiles = new Float32Array(MAXT * 3);
  let split = SPLIT;   // the quality governor can draw fewer, larger tiles
  const tileAttr = new THREE.InstancedBufferAttribute(tiles, 3); tileAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aTile', tileAttr); geo.instanceCount = 0;
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false;

  // the endless sea all round, out to the haze (a square ring, so it never overlaps the map)
  const R = 60000, a = -S / 2, b = S / 2;
  const og = new THREE.BufferGeometry();
  const P = [[-R, -R], [R, -R], [R, R], [-R, R], [a, a], [b, a], [b, b], [a, b]];
  og.setAttribute('position', new THREE.Float32BufferAttribute(P.flatMap(([x, z]) => [x, 0, z]), 3));
  og.setIndex([0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 6, 2, 6, 3, 3, 6, 7, 3, 7, 0, 0, 7, 4]);
  const ocean = new THREE.Mesh(og, new THREE.ShaderMaterial({ vertexShader: oceanVS, fragmentShader: fill(oceanFS), uniforms: uni }));
  ocean.frustumCulled = false;

  let L = null, mm = null;   // current data and its min/max pyramid
  function setData(d) {
    const old = [uni.uH.value, uni.uM1.value, uni.uM2.value, uni.uM3.value];
    L = d;
    uni.uH.value = heightTex(d.h, d.n); uni.uTexel.value.set(1 / d.n, 1 / d.n);
    uni.uM1.value = maskTex(d.planes, d.sn, 0); uni.uM2.value = maskTex(d.planes, d.sn, 1); uni.uM3.value = maskTex(d.planes, d.sn, 2);
    old.forEach(t => t && t.dispose());
    // min/max height (as world y) of every tile at every level
    mm = [];
    const cells = 1 << LMAX, px = d.n / cells, lo = new Float32Array(cells * cells), hi = new Float32Array(cells * cells);
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      let mn = 1e9, mx = -1e9;
      const x0 = Math.max(0, Math.floor(i * px) - 1), x1 = Math.min(d.n - 1, Math.ceil((i + 1) * px) + 1), y0 = Math.max(0, Math.floor(j * px) - 1), y1 = Math.min(d.n - 1, Math.ceil((j + 1) * px) + 1);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = Math.max(0, d.h[y * d.n + x]) * UNIT; if (v < mn) mn = v; if (v > mx) mx = v; }
      lo[j * cells + i] = mn; hi[j * cells + i] = mx;
    }
    mm[LMAX] = { lo, hi };
    for (let l = LMAX - 1; l >= 0; l--) {
      const c = 1 << l, f = mm[l + 1], lo2 = new Float32Array(c * c), hi2 = new Float32Array(c * c), c2 = c * 2;
      for (let j = 0; j < c; j++) for (let i = 0; i < c; i++) {
        const k = [(2 * j) * c2 + 2 * i, (2 * j) * c2 + 2 * i + 1, (2 * j + 1) * c2 + 2 * i, (2 * j + 1) * c2 + 2 * i + 1];
        lo2[j * c + i] = Math.min(...k.map(q => f.lo[q])); hi2[j * c + i] = Math.max(...k.map(q => f.hi[q]));
      }
      mm[l] = { lo: lo2, hi: hi2 };
    }
  }
  setData(land);
  if (land.realm) {   // only the first (base) data carries realms; they don't change with the finer heights
    const rt = new THREE.DataTexture(land.realm, land.rn, land.rn, THREE.RedFormat, THREE.UnsignedByteType);
    rt.magFilter = rt.minFilter = THREE.NearestFilter; rt.generateMipmaps = false; rt.needsUpdate = true;
    uni.uRealm.value = rt; uni.uRealmTexel.value.set(1 / land.rn, 1 / land.rn);
  }

  const box = new THREE.Box3(), frustum = new THREE.Frustum(), pm = new THREE.Matrix4();
  let count = 0;
  function visit(l, i, j, cam) {
    const c = 1 << l, size = 1 / c, k = j * c + i;
    const x0 = (i * size - 0.5) * S, z0 = (j * size - 0.5) * S, w = size * S;
    box.min.set(x0, mm[l].lo[k] - w * 0.03, z0); box.max.set(x0 + w, mm[l].hi[k] + 0.01, z0 + w);
    if (!frustum.intersectsBox(box)) return;
    if (l < LMAX && box.distanceToPoint(cam) < split * w) {
      visit(l + 1, 2 * i, 2 * j, cam); visit(l + 1, 2 * i + 1, 2 * j, cam); visit(l + 1, 2 * i, 2 * j + 1, cam); visit(l + 1, 2 * i + 1, 2 * j + 1, cam);
      return;
    }
    if (count >= MAXT) return;
    tiles[count * 3] = i * size; tiles[count * 3 + 1] = j * size; tiles[count * 3 + 2] = size; count++;
    if (stream && l >= FINE_LEVEL && !baking) stream.want(x0 / S + 0.5, z0 / S + 0.5, box.distanceToPoint(cam));
  }
  let baking = false;
  function update(camera, level) {
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm);
    count = 0; baking = level != null;
    if (stream && !baking) stream.begin();
    if (level != null) { const c = 1 << level; for (let j = 0; j < c && count < MAXT; j++) for (let i = 0; i < c && count < MAXT; i++) { tiles[count * 3] = i / c; tiles[count * 3 + 1] = j / c; tiles[count * 3 + 2] = 1 / c; count++; } }
    else visit(0, 0, 0, camera.position);
    if (stream && !baking) stream.end();
    geo.instanceCount = count; tileAttr.addUpdateRange(0, count * 3); tileAttr.needsUpdate = true;
    return count;
  }

  // height in metres, and the ground's world y, anywhere on the map
  const heightAt = (x, y) => L.at(x, y);
  const groundY = (x, y) => Math.max(0, L.at(x, y)) * UNIT;
  // where a ray first meets the ground or sea (for tapping the map)
  function hit(ray) {
    const o = ray.origin, dvec = ray.direction;
    let t = 0, prev = null;
    const above = (t) => { const p = o.clone().addScaledVector(dvec, t); return p.y - groundY(p.x / S + 0.5, p.z / S + 0.5); };
    const far = 20000, step0 = Math.max(0.2, o.y * 0.01);
    let st = step0, a0 = above(0);
    if (a0 < 0) return null;
    while (t < far) {
      const t2 = t + st, a2 = above(t2);
      if (a2 <= 0) { let lo = t, hi = t2; for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (above(m) > 0) lo = m; else hi = m; } return o.clone().addScaledVector(dvec, hi); }
      t = t2; st = Math.max(step0, Math.min(a2 * 0.5, 40));
      if (o.y + dvec.y * t < -1) break;
    }
    return null;
  }

  // the quality governor: fewer, larger tiles and fewer shadow samples on a struggling phone
  function setDetail({ split: s, shadowSteps } = {}) { if (s) { split = s; uni.uSplit.value = s; } if (shadowSteps) uni.uShadowSteps.value = shadowSteps; }
  return { mesh, ocean, uniforms: uni, update, setData, setDetail, heightAt, groundY, hit, requestMaterials, get data() { return L; },
    stream: stream && stream.stats, dispose() { disposed = true; if (stream) stream.dispose(); uni.uMat.value.dispose(); [uni.uH.value, uni.uM1.value, uni.uM2.value, uni.uM3.value, uni.uRealm.value, noise, cells].forEach(t => t && t.dispose()); geo.dispose(); og.dispose(); mat.dispose(); ocean.material.dispose(); } };
}

/* Realm colours, from each faction's own colours in world/07 (the index is the realm number from make_terrain.py):
   0 the Warm Barrens (no one's), 1 Varrow (grey and iron), 2 the Pale Holds (white and blue), 3 the Deep Clans (amber
   and black), 4 the Tide Courts (sea-green and white), 5 the Ash Concord (red and black), 6 the Sink (claimed by Varrow
   and the Deep Clans), 7 Greyroot (claimed by Varrow, held by the Mycel). */
export const REALM_COLOURS = [[0.55, 0.48, 0.40], [0.62, 0.66, 0.72], [0.80, 0.88, 1.0], [0.95, 0.68, 0.18], [0.30, 0.82, 0.66], [0.88, 0.16, 0.10], [0.80, 0.70, 0.45], [0.66, 0.70, 0.62]];
export const REALM_NAMES = ['The Warm Barrens — no one\'s', 'Kingdom of Varrow', 'The Pale Holds', 'The Deep Clans', 'The Tide Courts', 'The Ash Concord', 'The Sink — claimed by Varrow and the Deep Clans', 'Greyroot — claimed by Varrow, held by the Mycel'];

/* ---------------------------------------------------------------- the season's colours */
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export function seasonColours(s) {
  const greenGrass = [0.40, 0.52, 0.22], dryGrass = [0.56, 0.52, 0.28], winterGrass = [0.45, 0.42, 0.32];
  let grass = mixc(winterGrass, greenGrass, Math.min(1, s.leaf * 1.2));
  grass = mixc(grass, dryGrass, s.autumn * 0.7);
  const fresh = [0.20, 0.38, 0.14], gold = [0.72, 0.45, 0.12], red = [0.62, 0.22, 0.10], bare = [0.33, 0.27, 0.23];
  let leaf = mixc(bare, fresh, s.leaf);
  leaf = mixc(leaf, mixc(gold, red, 0.4), s.autumn * Math.min(1, s.leaf * 2 + 0.2));
  // fields: bare earth → sprouts → green → gold → stubble → bare
  const soil = [0.40, 0.31, 0.22], sprout = [0.45, 0.55, 0.25], green = [0.36, 0.53, 0.20], ripe = [0.80, 0.66, 0.30], stub = [0.62, 0.52, 0.34];
  const st = [soil, sprout, green, ripe, stub, soil], f = s.fields, k = Math.floor(f), t = f - k;
  const at = (q) => { const kk = Math.floor(q) % 5; return mixc(st[kk], st[kk + 1], q - Math.floor(q)); };
  const f0 = at(f), f1 = at((f + 0.45) % 5), f2 = mixc(at((f + 4.6) % 5), soil, 0.25);
  return { grass, leaf, f0, f1, f2, _k: k + t };
}
