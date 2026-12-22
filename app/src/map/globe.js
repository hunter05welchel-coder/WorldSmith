/* Marrow as a globe. The planet is about as wide as Jupiter (canon: 02 > The Size of Marrow), so the whole
   known world — the 3D map, about 940 km across — is a speck on it. Zooming in on the globe hands off to the
   detailed map; zooming out of the map hands back. Everything past the known lands is uncharted and drawn as such. */
import * as THREE from 'three';
import { celestial, SKY, moonShadow } from './sky.js';
import { makeStarLayer, galaxyTexture } from './sky-render.js';

export const PLANET_KM = 69911;           // radius, km
export const MAP_KM = 940;                 // known-world patch width, km
export const MAP_FRAME_KM = 1000;          // full detailed terrain frame, km
export const FRAME_MARGIN_KM = (MAP_FRAME_KM - MAP_KM) / 2; // 30 km of uncharted frame beyond each patch edge
export const W = MAP_KM / PLANET_KM;       // known-world patch angle on the globe (radians)
export const FRAME_W = MAP_FRAME_KM / PLANET_KM; // coordinate scale for the full detailed terrain frame
export const LAT0 = 40 * Math.PI / 180, LON0 = 0;  // canon: the known lands lie about 40° north (02 > The Size of Marrow)
export const ALT_HAND = 0.0165;            // camera height (in planet radii) where globe and map meet
export const ALT_MAX = 6.5;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const northOf2 = (lat, lon) => new THREE.Vector3(-Math.sin(lat) * Math.sin(lon), Math.cos(lat), -Math.sin(lat) * Math.cos(lon));
export const dirOf = (lat, lon, v = new THREE.Vector3()) => v.set(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
const northOf = (lat, lon) => new THREE.Vector3(-Math.sin(lat) * Math.sin(lon), Math.cos(lat), -Math.sin(lat) * Math.cos(lon));
const C = dirOf(LAT0, LON0), E = new THREE.Vector3(Math.cos(LON0), 0, -Math.sin(LON0)), N = northOf(LAT0, LON0);
export const mapToDir = (x, y) => C.clone().addScaledVector(E, (x - 0.5) * FRAME_W).addScaledVector(N, -(y - 0.5) * FRAME_W).normalize();
// the frame of any 1,000 km map on the globe (the known lands' or a region's beyond them), centred at lat, lon (radians)
export function frameAt(lat, lon) {
  const c = dirOf(lat, lon), e = new THREE.Vector3(Math.cos(lon), 0, -Math.sin(lon)), n = northOf(lat, lon);
  return { C: c, E: e, N: n, lat, lon,
    toDir: (x, y) => c.clone().addScaledVector(e, (x - 0.5) * FRAME_W).addScaledVector(n, -(y - 0.5) * FRAME_W).normalize(),
    toMap: d => { const cd = d.dot(c); return { x: 0.5 + d.dot(e) / cd / FRAME_W, y: 0.5 - d.dot(n) / cd / FRAME_W, front: cd > 0 }; } };
}
export function dirToMap(d) { const cd = d.dot(C); return { x: 0.5 + d.dot(E) / cd / FRAME_W, y: 0.5 - d.dot(N) / cd / FRAME_W, front: cd > 0 }; }
export const latLonOf = d => ({ lat: Math.asin(clamp(d.y, -1, 1)), lon: Math.atan2(d.x, d.z) });
export const wrapAng = a => Math.atan2(Math.sin(a), Math.cos(a));

const NOISE = `
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a*n3(p); p = p*2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }`;

// one 1,000 km map's patch on the globe: the known lands (no suffix) or a region beyond them ('2')
const PATCH = s => {
  const first = s === '', R = first ? 'r' : 'r2';
  return `
  float cd${s} = dot(d, uC${s});
  vec2 uv${s} = cd${s} > 0.0 ? vec2(dot(d, uE${s}), dot(d, uN${s})) / cd${s} / uW : vec2(1e3);
  ${first ? 'float ' : ''}${R} = max(abs(uv${s}.x), abs(uv${s}.y));
  // round the map, the open sea shades into the colour of the 3D map's own sea
  col = mix(col, uBaked${s} > 0.5 ? uSeaNear${s} : col, smoothstep(7.0, 0.6, length(uv${s}))*(1.0 - isLand));
  ${first ? 'float known = 0.0, water = 1.0 - isLand;' : ''}
  if (${R} < 0.5) {
    float rr = ${R};
    vec2 mp = vec2(0.5 + uv${s}.x, 0.5 - uv${s}.y);
    float dep = texture2D(uDep${s}, mp).r;
    vec3 kc;
    // the map as the 3D map paints it right now (season, snow, ice, rivers), lit here like everything else
    if (uBaked${s} > 0.5) kc = mix(texture2D(uAlb${s}, vec2(mp.x, 1.0 - mp.y)).rgb, uSeaNear${s}, smoothstep(0.455, 0.5, rr));
    else { ${first ? `vec3 wcol = mix(mix(vec3(0.20, 0.31, 0.32), uSeaNear, smoothstep(0.0, 0.5, dep)), uSeaNear, smoothstep(0.3, 0.5, rr));`
      // a region's sea in the globe's own sea colours, by its own depths (its depth picture holds 0..2000 m, the globe's 0..5500 m)
      : `float dw = dep*0.364; vec3 wcol = vec3(0.04 + 0.12*pow(1.0 - dw, 3.0) + 0.03*(1.0 - dw), 0.13 + 0.25*pow(1.0 - dw, 3.0) + 0.05*(1.0 - dw), 0.23 + 0.26*pow(1.0 - dw, 2.5));`}
      kc = mix(texture2D(uAlb${s}, mp).rgb, wcol, smoothstep(0.0, 0.006, dep)); }
    float kw = smoothstep(0.5, ${first ? '0.47' : '0.41'}, rr);   // a region on a continent shades into the globe's own land over its outer edge
    col = mix(col, kc, kw);
    glow = mix(glow, texture2D(uGlow${s}, mp).r, kw);
    float kLand = step(1.0, texture2D(uKH${s}, mp).r);
    n = normalize(mix(n, d, kw));                // the map's own colours already carry its relief
    water = mix(water, 1.0 - kLand, kw);
    ${first ? 'known' : 'known2'} = kw;
  }`;
};
const planetVS = `varying vec3 vP; varying vec3 vV;
void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`;
const planetFS = `
uniform sampler2D uAlb, uDep, uGlow, uWorld, uWorldM, uKH, uAlb2, uDep2, uGlow2, uKH2; uniform vec3 uC2, uE2, uN2, uSeaNear2; uniform float uBaked2, uOn2; uniform vec3 uC, uE, uN, uSun, uSeaNear; uniform float uW, uTime, uClouds, uAlt, uBaked, uWorldOn, uMW, uRelief;
uniform vec4 uSign[12]; uniform vec4 uSignF[12];
uniform vec4 uMoonW, uMoonE, uMoonLW, uMoonLE; uniform float uSunR;   // where a leviathan's sign is (xyz) and what it is (w); the way it faces (xyz) and its size (w)
varying vec3 vP; varying vec3 vV;
${NOISE}
// how much of the sun a point on Marrow sees past a moon (a moon's shadow crossing the world in an eclipse)
float sunPast(vec3 p, vec4 m){
  vec3 to = m.xyz - p; float dm = length(to), rm = asin(clamp(m.w/dm, 0.0, 1.0));
  float th = acos(clamp(dot(to/dm, uSun), -1.0, 1.0));
  float cov = (1.0 - smoothstep(max(rm - uSunR, 0.0), rm + uSunR, th))*min(1.0, (rm*rm)/(uSunR*uSunR));
  return 1.0 - 0.97*cov;
}
// the whole of Marrow from tools/make_world.py: height (sea 0..95/255, land 96..255/255) in metres
float worldH(vec2 uv){
  float c = texture2D(uWorldM, uv).r*255.0;
  return c < 95.5 ? -6500.0*(1.0 - c/95.0) : 9000.0*pow(max(c - 96.0, 0.0)/159.0, 1.0/0.6);
}
void main(){
  vec3 d = normalize(vP);
  float sunUp = dot(d, uSun);
  float ev = sunPast(d, uMoonW)*sunPast(d, uMoonE);
  // where this point lies on the world pictures (longitude 0 at the known lands); the seam at the far meridian is
  // read from the copy that's continuous there, so it never shows as a line
  float lat = asin(clamp(d.y, -1.0, 1.0)), lon = atan(d.x, d.z);
  float u1 = lon/6.2831853 + 0.5, u2 = fract(lon/6.2831853 + 1.0) ;
  float u = fwidth(u1) > fwidth(u2) + 1e-6 ? u2 : u1;
  vec2 wuv = vec2(u, 0.5 + lat/3.1415927);
  vec3 eLoc = normalize(vec3(cos(lon), 0.0, -sin(lon))), nLoc = cross(d, eLoc);
  vec4 wm = texture2D(uWorldM, wuv);
  float h0 = worldH(wuv);
  // a sharp coast between the pictures' pixels: land or sea from the height picture, roughened at every scale, so a
  // coastline stays crisp and ragged however close you come
  float zoomIn = smoothstep(0.6, 0.02, uAlt);
  float cn = (fbm(d*900.0) - 0.5)*9.0 + (fbm(d*4200.0) - 0.5)*5.0*zoomIn;
  float isLand = smoothstep(95.0, 96.0, wm.r*255.0 + cn);
  // the land's colour is read through a ragged warp, so the borders between forest, steppe and ice break into fractal
  // edges instead of soft blurs when you come close
  vec2 wq = vec2(fbm(d*360.0 + 2.0), fbm(d*360.0 + 7.0)) - 0.5 + (vec2(fbm(d*1500.0 + 4.0), fbm(d*1500.0 + 8.0)) - 0.5)*0.5;
  vec3 landC = texture2D(uWorld, wuv + wq*vec2(4.0/uMW, 8.0/uMW)*(0.35 + 0.65*zoomIn)).rgb;
  // painterly grain in the land at every scale: broad mottling from orbit, field-and-forest patchwork lower down
  float g1 = fbm(d*140.0), g2 = fbm(d*620.0 + 5.0), g3 = fbm(d*2600.0 + 9.0);
  landC *= 1.0 + 0.22*(g1 - 0.5) + 0.2*(g2 - 0.5) + (0.16*(g3 - 0.5) + 0.12*(fbm(d*11000.0) - 0.5))*zoomIn;
  landC = mix(landC, landC*vec3(0.86, 1.04, 0.9), smoothstep(0.55, 0.75, g2)*0.5);   // greener hollows
  float dep = clamp(-h0/5500.0, 0.0, 1.0);
  vec3 seaC = vec3(0.04 + 0.12*pow(1.0 - dep, 3.0) + 0.03*(1.0 - dep), 0.13 + 0.25*pow(1.0 - dep, 3.0) + 0.05*(1.0 - dep), 0.23 + 0.26*pow(1.0 - dep, 2.5));
  vec2 nuv = (floor(wuv*vec2(uMW, uMW*0.5)) + 0.5)/vec2(uMW, uMW*0.5);   // the kind of ground is read from the nearest pixel, never blended
  float iceB = abs(texture2D(uWorldM, nuv).g*255.0/16.0 - 1.0) < 0.5 ? 1.0 : 0.0;
  seaC = mix(seaC, vec3(0.84, 0.88, 0.92)*(0.92 + 0.12*fbm(d*1500.0)), iceB*(1.0 - isLand));
  vec3 col = mix(seaC, landC, isLand);
  // relief: the ground's slope from the height picture, so mountains stand out in live sunlight from any height
  vec2 du = vec2(1.0/uMW, 0.0), dv = vec2(0.0, 2.0/uMW);
  float gE = (worldH(wuv + du) - worldH(wuv - du))/(2.0*6.2831853/uMW*max(cos(lat), 0.05)*69911000.0);
  float gN = (worldH(wuv + dv) - worldH(wuv - dv))/(2.0*3.1415927*2.0/uMW*69911000.0);
  // fine relief up close: ridges and gullies too small for the height picture
  // relief the height picture is too coarse to hold: hills and ridges everywhere, rougher where the land is high
  float rough = 0.35 + 1.6*smoothstep(300.0, 3000.0, h0);
  float e1 = 0.002, r0 = fbm(d*420.0), rE = fbm(d*420.0 + eLoc*e1), rN = fbm(d*420.0 + nLoc*e1);
  float q0 = fbm(d*3000.0), qE = fbm(d*3000.0 + eLoc*0.0004), qN = fbm(d*3000.0 + nLoc*0.0004);
  vec3 n = normalize(d - uRelief*isLand*(gE*eLoc + gN*nLoc) - isLand*rough*(0.5*((rE - r0)*eLoc + (rN - r0)*nLoc)/e1*0.0035 + zoomIn*0.6*((qE - q0)*eLoc + (qN - q0)*nLoc)/0.0004*0.0018));
  float glow = wm.b*isLand*0.7;
${PATCH('')}
  float known2 = 0.0, r2 = 1e3;
  if (uOn2 > 0.5) {
${PATCH('2')}
  }
  known = max(known, known2); r = min(r, r2);
  if (uWorldOn < 0.5) { col = mix(vec3(0.04, 0.06, 0.08), col, known); n = mix(d, n, known); }
  // lit the way the 3D map lights its land: level ground in daylight is evenly bright whatever the sun's height (as
  // the eye adapts), slopes facing the sun brighter and slopes away darker, the day going down at the terminator
  float rawN = dot(n, uSun);
  float ndl = smoothstep(-0.12, 0.25, sunUp)*(0.55 + 0.45*clamp(rawN/max(sunUp, 0.25), 0.0, 1.5))*smoothstep(-0.05, 0.05, sunUp);
  float day = smoothstep(-0.1, 0.2, sunUp);
  ndl = ndl > 0.0 ? ndl*ev : ndl; day *= ev;
  // sunlight glinting off open water
  vec3 vdir = normalize(cameraPosition - vP);
  float glint = pow(max(dot(reflect(-uSun, d), vdir), 0.0), 120.0)*water*day*0.55;
  // the signs of the leviathans out in the uncharted world (kinds: 1 petals, 2 storm, 3 steam, 4 mist, 5 grey water, 6 wake, 7 reef)
  float storm = 0.0, flick = 0.0, steam = 0.0, hot = 0.0, mist = 0.0, foam = 0.0;
  vec3 stainCol = vec3(0.0); float stain = 0.0;
  for (int i = 0; i < 12; i++) {
    vec4 sg = uSign[i];
    if (sg.w < 0.5 || dot(d, sg.xyz) < 0.995) continue;
    vec3 b = sg.xyz, e1 = normalize(cross(vec3(0.0, 1.0, 0.0), b)), n1 = cross(b, e1);
    vec2 q = vec2(dot(d, e1), dot(d, n1));
    vec3 f = uSignF[i].xyz; float k = uSignF[i].w; vec2 fq = normalize(vec2(dot(f, e1), dot(f, n1)) + 1e-6);
    float al = dot(q, fq), sd = dot(q, vec2(-fq.y, fq.x)), bh = max(-al, 0.0);
    if (sg.w < 1.5) {          // Haven: its blossom drifts out behind it, a pale pink slick over a thousand kilometres long
      float a = smoothstep(0.0012, -0.0004, al)*exp(-bh/0.012)*exp(-pow(sd/(0.0012 + bh*0.16), 2.0));
      a *= 0.45 + 0.8*fbm(vec3(al*500.0, sd*1400.0, 2.0));
      if (a > stain) { stain = a; stainCol = vec3(0.80, 0.56, 0.64); }
    } else if (sg.w < 2.5) {   // Fork: a great storm turning round the serpent, about 3,000 km across
      vec2 p = q/0.022; float r = length(p);
      float ang = 2.6*log(max(r, 0.04)) - uTime*0.04;          // twisted tighter toward the eye, so any cloud becomes a spiral arm
      vec2 pr = vec2(cos(ang)*p.x - sin(ang)*p.y, sin(ang)*p.x + cos(ang)*p.y);
      float nz = fbm(vec3(pr*3.0, 4.0) + b*9.0), nz2 = fbm(vec3(pr*9.0, 7.0) + b*5.0);
      float arms = 0.5 + 0.5*sin(atan(pr.y, pr.x)*2.0 + r*1.5);
      float dens = smoothstep(1.25, 0.45, r)*smoothstep(0.05, 0.14, r)*clamp(nz*1.25 + arms*0.4 + nz2*0.25 - 0.38, 0.0, 1.0);
      storm = max(storm, clamp(dens*1.7, 0.0, 1.0));
      vec2 cell = floor(p*14.0), fp = fract(p*14.0) - 0.5;       // lightning: small flashes coming and going across it
      flick = max(flick, step(0.975, h3(vec3(cell, floor(uTime*5.0))))*smoothstep(0.45, 0.0, length(fp))*smoothstep(1.0, 0.3, r));
    } else if (sg.w < 3.5) {   // Brand: a plume of steam off the boiling sea, glowing orange at its root by night
      float a = smoothstep(0.0008, -0.0003, al)*exp(-bh/0.006)*exp(-pow(sd/(0.0009 + bh*0.35), 2.0));
      steam = max(steam, clamp(a*(0.55 + 0.8*fbm(vec3(al*700.0, sd*900.0, 5.0) - vec3(uTime*0.02, 0.0, 0.0))), 0.0, 1.0));
      hot = max(hot, exp(-dot(q, q)/(0.0006*0.0006)));
    } else if (sg.w < 4.5) {   // Drowse: a bank of pale dream-mist lying on the still water, hundreds of kilometres wide
      float r = length(q)/0.008;
      mist = max(mist, smoothstep(1.0, 0.25, r)*(0.4 + 0.8*fbm(vec3(q*600.0, 9.0) + vec3(0.0, uTime*0.004, 0.0))));
    } else if (sg.w < 5.5) {   // Fester: grey dead water round it and along its drift
      float a = max(exp(-dot(q, q)/(0.002*0.002)), smoothstep(0.0012, -0.0004, al)*exp(-bh/0.008)*exp(-pow(sd/(0.0016 + bh*0.2), 2.0)));
      a *= 0.6 + 0.6*fbm(vec3(q*900.0, 3.0));
      if (a > stain) { stain = a; stainCol = vec3(0.17, 0.18, 0.15); }
    } else if (sg.w < 6.5) {   // a wake: the white V and churned water behind something huge swimming
      float L = 0.004*k;
      float kel = abs(abs(sd) - bh*0.36), w0 = 0.00012 + bh*0.02;
      float vee = smoothstep(w0, 0.0, kel)*smoothstep(-0.0002, 0.0004, -al)*exp(-bh/L);
      float trail = smoothstep(-0.0002, 0.0006, -al)*exp(-bh/(L*0.5))*exp(-pow(sd/(0.0003 + bh*0.05), 2.0));
      foam = max(foam, clamp((vee*0.8 + trail)*(0.55 + 0.6*fbm(vec3(q*2500.0, 6.0))), 0.0, 1.0));
    } else {                   // Clutch: turquoise shallows of a reef that moves
      float r = length(q)/0.006;
      float a = smoothstep(1.0, 0.3, r)*smoothstep(0.45, 0.62, fbm(vec3(q*900.0, 1.0) + b*4.0));
      if (a > stain) { stain = a; stainCol = vec3(0.16, 0.50, 0.50); }
    }
  }
  col = mix(col, stainCol, clamp(stain, 0.0, 1.0)*0.85);
  col = mix(col, vec3(0.85, 0.90, 0.95), foam*0.8);
  float nightSign = max(foam, stain)*(1.0 - day);
  // the night side: lit faintly by the moons and stars, so the world is dark there but never quite black
  vec3 lit = col*(vec3(0.08, 0.10, 0.16)*(1.0 - day) + 0.035 + 1.0*max(ndl, 0.0)) + col*vec3(0.30, 0.10, 0.03)*smoothstep(0.22, 0.0, abs(sunUp)) + vec3(1.0, 0.95, 0.85)*glint;
  // moonlight on the night side, the same as the map gets: the Widow's blue-white light over the half of the world it
  // stands above, the Ember's faint red
  lit += col*(vec3(0.20, 0.23, 0.32)*uMoonLW.w*max(dot(d, uMoonLW.xyz), 0.0) + vec3(0.08, 0.03, 0.02)*uMoonLE.w*max(dot(d, uMoonLE.xyz), 0.0))*(1.0 - day);
  // weather over the whole world, thinner over the known lands and gone when you're down near the map
  float cl = fbm(d*13.0 + vec3(uTime*0.004, 0.0, uTime*0.002)) * 0.75 + fbm(d*41.0 - vec3(0.0, uTime*0.003, 0.0)) * 0.25;
  float cloud = smoothstep(0.54, 0.72, cl) * uClouds * mix(0.8, 0.15, smoothstep(3.0, 0.4, r)) * smoothstep(0.02, 0.14, uAlt);
  vec3 cc = vec3(0.92, 0.93, 0.95)*(0.03 + 1.05*max(ndl, 0.0)) + vec3(0.40, 0.15, 0.05)*smoothstep(0.22, 0.0, abs(ndl))*0.4;
  lit = mix(lit, cc, cloud*0.85);
  vec3 sc = vec3(0.62, 0.64, 0.70)*(0.03 + 1.0*max(ndl, 0.0)) + vec3(0.40, 0.15, 0.05)*smoothstep(0.22, 0.0, abs(ndl))*0.3;
  lit = mix(lit, sc, storm*0.92);
  lit += vec3(0.62, 0.50, 1.0)*flick*storm*(1.0 - 0.7*day)*1.3;   // lightning in the storm
  lit = mix(lit, cc, steam*0.85);
  lit = mix(lit, vec3(0.80, 0.78, 0.88)*(0.03 + 1.0*max(ndl, 0.0)), clamp(mist, 0.0, 1.0)*0.75);
  lit += vec3(1.0, 0.40, 0.10)*hot*(1.0 - day)*1.2;
  lit += vec3(0.10, 0.12, 0.17)*nightSign*0.9;
  lit += vec3(1.0, 0.35, 0.08)*glow*(1.0 - day)*1.4;            // lava (the Ashward's, and volcanoes the world over), seen from space at night
  float rim = pow(1.0 - max(dot(normalize(cameraPosition - vP), d), 0.0), 5.0);
  lit = mix(lit, vec3(0.30, 0.48, 0.85)*(0.15 + 0.85*day), rim*0.45*smoothstep(-0.3, 0.3, ndl));
  gl_FragColor = vec4(lit, 1.0);
}`;
const atmoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){ vW = normalize(position); vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`;
const atmoFS = `uniform vec3 uSun; varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){ float cs = max(dot(normalize(vN), normalize(vV)), 0.0);
  float path = min(1.0/max(cs, 0.033), 30.0)/30.0;                 // the light of the air, brightest edge-on along the limb
  float s = dot(vW, uSun), lit = smoothstep(-0.12, 0.18, s);
  vec3 c = mix(vec3(0.30, 0.52, 1.0), vec3(1.0, 0.50, 0.22), smoothstep(0.22, 0.0, s)*lit);
  gl_FragColor = vec4(c*pow(path, 1.4)*lit*1.6, 1.0); }`;
const lightsVS = `uniform vec3 uSun; uniform float uVis, uPx; varying float vA;
void main(){ vA = smoothstep(0.05, -0.15, dot(normalize(position), uSun))*uVis; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = 3.0*uPx; gl_Position = projectionMatrix*mv; }`;
const lightsFS = `varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(q))*vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.0, 0.72, 0.38)*a, 1.0); }`;

export function makeGlobe(renderer, tex, pins) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.0015, 400);
  const sun = new THREE.Vector3(0, 0, 1);
  // the painted map (made by map.js from the land data, sea already painted in), stored north-up like the depth grid
  const albT = tex.albedo;
  const pu = { uAlb: { value: albT }, uDep: { value: tex.depth }, uGlow: { value: tex.glow }, uC: { value: C }, uE: { value: E }, uN: { value: N },
    uSun: { value: sun }, uW: { value: W }, uTime: { value: 0 }, uClouds: { value: 1 }, uAlt: { value: 1 }, uBaked: { value: 0 }, uSeaNear: { value: new THREE.Color(0.05, 0.11, 0.15) },
    uSign: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uSignF: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) },
    uMoonW: { value: new THREE.Vector4(0, 0, 99, 0.5) }, uMoonE: { value: new THREE.Vector4(0, 0, 99, 0.05) }, uSunR: { value: SKY.sunRadius },
    uMoonLW: { value: new THREE.Vector4() }, uMoonLE: { value: new THREE.Vector4() },
    uC2: { value: new THREE.Vector3(0, 0, -1) }, uE2: { value: new THREE.Vector3(1, 0, 0) }, uN2: { value: new THREE.Vector3(0, 1, 0) },
    uAlb2: { value: tex.albedo }, uDep2: { value: tex.depth }, uGlow2: { value: tex.glow }, uKH2: { value: tex.heights }, uSeaNear2: { value: new THREE.Color(0.05, 0.11, 0.15) }, uBaked2: { value: 0 }, uOn2: { value: 0 },
    uWorld: { value: null }, uWorldM: { value: null }, uKH: { value: tex.heights }, uWorldOn: { value: 0 }, uMW: { value: 2048 }, uRelief: { value: 7.0 } };
  // the whole world's pictures, loaded once (they're large); until then the uncharted world is plain dark sea
  const loadWorld = () => {
    const WM = window.WORLD_MAP, ld = new THREE.TextureLoader();
    ld.load(WM.colour, t => { t.colorSpace = THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; pu.uWorld.value = t; if (pu.uWorldM.value) pu.uWorldOn.value = 1; });
    ld.load(WM.meta, t => { t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; pu.uWorldM.value = t; pu.uMW.value = WM.mw; if (pu.uWorld.value) pu.uWorldOn.value = 1; });
  };
  if (typeof window !== 'undefined') {
    if (window.WORLD_MAP) loadWorld();
    else { const iv = setInterval(() => { if (window.WORLD_MAP) { clearInterval(iv); loadWorld(); } }, 400); }
  }
  const planet = new THREE.Mesh(new THREE.SphereGeometry(1, 256, 128), new THREE.ShaderMaterial({ vertexShader: planetVS, fragmentShader: planetFS, uniforms: pu }));
  scene.add(planet);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1 + 150 / PLANET_KM, 160, 80), new THREE.ShaderMaterial({ vertexShader: atmoVS, fragmentShader: atmoFS,
    uniforms: { uSun: { value: sun } }, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  scene.add(atmo);

  // the moons, to scale and where they really are (canon: 02 > The sky in numbers): lit by the sun, dark in Marrow's
  // shadow, their night sides faintly lit by Marrowshine
  const moonMat = (albedo, seed) => new THREE.ShaderMaterial({ uniforms: { uSun: { value: sun }, uAlb: { value: new THREE.Color(...albedo) }, uSeed: { value: seed } },
    vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(position); vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 uSun, uAlb; uniform float uSeed; varying vec3 vN; varying vec3 vW;
      float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y), mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 n = normalize(vN);
        vec3 tex = uAlb*(0.78 + 0.22*n3(n*5.0 + uSeed) - 0.18*smoothstep(0.55, 0.7, n3(n*2.2 + uSeed*3.0)) + 0.08*n3(n*19.0 + uSeed));
        // in Marrow's shadow? (does the line from here toward the sun pass through the planet at the origin)
        float b = dot(vW, uSun), c = dot(vW, vW) - 1.0, dd = b*b - c;
        float shadow = (b < 0.0 && dd > 0.0) ? smoothstep(0.0, 0.25, dd) : 0.0;
        vec3 lit = tex*max(dot(n, uSun), 0.0)*mix(vec3(1.0), vec3(0.5, 0.16, 0.07)*0.12, shadow);
        float mshine = max(dot(n, -normalize(vW)), 0.0)*0.03*smoothstep(-0.2, 0.6, -dot(normalize(vW), uSun));
        gl_FragColor = vec4(lit*1.25 + tex*mshine, 1.0);
      }` });
  const widow = new THREE.Mesh(new THREE.SphereGeometry(SKY.widow.radius, 64, 32), moonMat([0.86, 0.86, 0.84], 1)); scene.add(widow);
  const ember = new THREE.Mesh(new THREE.SphereGeometry(SKY.ember.radius, 32, 16), moonMat([0.82, 0.40, 0.27], 7)); scene.add(ember);
  const dl = { position: new THREE.Vector3() };

  // the stars and the galaxy, the same catalogue and band as over the map, turned with the world
  const starL = makeStarLayer({ dist: 300 }); starL.u.uDip.value = 3; starL.u.uExt.value = 0; starL.u.uLimit.value = 5.8;
  scene.add(starL.points);
  const bgU = { uGal: { value: null }, uRot: starL.u.uRot, uSun: { value: sun }, uSunR: { value: SKY.sunRadius } };
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(350, 48, 24), new THREE.ShaderMaterial({ uniforms: bgU, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform sampler2D uGal; uniform mat3 uRot; uniform vec3 uSun; uniform float uSunR; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec3 q = d*uRot;
        vec3 c = texture2D(uGal, vec2(atan(q.y, q.x)/6.2831853 + 0.5, asin(clamp(q.z, -1.0, 1.0))/3.14159265 + 0.5)).rgb*0.11;
        float rs = acos(clamp(dot(d, uSun), -1.0, 1.0))/uSunR;
        c += vec3(1.0, 0.97, 0.92)*(smoothstep(1.0, 0.92, rs)*8.0 + exp(-rs*0.25)*0.06);
        gl_FragColor = vec4(vec3(1.0) - exp(-c), 1.0); }` }));
  backdrop.renderOrder = -2; backdrop.frustumCulled = false; scene.add(backdrop);
  let galMade = false;

  // the lights of the known places at night
  const lg = new THREE.BufferGeometry(), lp = [];
  pins.filter(p => p.kind === 'place').forEach(p => { const d = mapToDir(p.x, p.y).multiplyScalar(1.0004); lp.push(d.x, d.y, d.z); });
  lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lights = new THREE.Points(lg, new THREE.ShaderMaterial({ vertexShader: lightsVS, fragmentShader: lightsFS, uniforms: { uSun: { value: sun }, uVis: { value: 1 }, uPx: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(lights);

  const G = { lat: LAT0, lon: LON0, alt: 2.6, roll: 0, tilt: 0.6, anim: null };
  const tmp = new THREE.Vector3();

  function setSky(t, abs) {   // the same sky as over the map, from sky.js: the sun with the season, the moons on their orbits
    const c = celestial(abs);
    sun.set(...c.sunFixed).normalize();
    dl.position.copy(sun).multiplyScalar(10);
    widow.position.set(...c.widow.fixed); ember.position.set(...c.ember.fixed);
    pu.uMoonW.value.set(...c.widow.fixed, SKY.widow.radius); pu.uMoonE.value.set(...c.ember.fixed, SKY.ember.radius);
    const lightOf = (m, r, ph) => (1 - Math.cos(2 * Math.PI * ph)) / 2 * (1 - 0.95 * moonShadow(m.fixed, r, [sun.x, sun.y, sun.z]));
    const nW = Math.hypot(...c.widow.fixed), nE = Math.hypot(...c.ember.fixed);
    pu.uMoonLW.value.set(c.widow.fixed[0] / nW, c.widow.fixed[1] / nW, c.widow.fixed[2] / nW, lightOf(c.widow, SKY.widow.radius, c.widowPhase));
    pu.uMoonLE.value.set(c.ember.fixed[0] / nE, c.ember.fixed[1] / nE, c.ember.fixed[2] / nE, lightOf(c.ember, SKY.ember.radius, c.emberPhase));
    const ax = q => { const ra = Math.atan2(q[1], q[0]), r = Math.hypot(q[0], q[1]), lon = ra - c.gst; return [r * Math.sin(lon), q[2], r * Math.cos(lon)]; };
    starL.setRot([ax([1, 0, 0]), ax([0, 1, 0]), ax([0, 0, 1])]);
    if (!galMade) { bgU.uGal.value = galaxyTexture(); galMade = true; }
  }
  // the camera looks at a point on the ground from `alt` planet radii away, tipped back by `tilt` the way the 3D map's
  // camera is, so the hand-over between them is one continuous view; the tilt eases off as you climb toward orbit
  const tiltAt = () => G.tilt * Math.max(0, Math.min(1, 1 - (G.alt - ALT_HAND) / (0.14 - ALT_HAND)));
  function place() {
    const d = dirOf(G.lat, G.lon), f = northOf(G.lat, G.lon).applyAxisAngle(d, G.roll), t = tiltAt();
    camera.position.copy(d).addScaledVector(d, G.alt * Math.cos(t)).addScaledVector(f, -G.alt * Math.sin(t));
    camera.up.copy(f).multiplyScalar(Math.cos(t)).addScaledVector(d, Math.sin(t));
    camera.lookAt(d);
  }
  return {
    G, scene, camera, C, tiltAt,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); lights.material.uniforms.uPx.value = renderer.getPixelRatio(); },
    update(dt, t, day, cloudsOn) {
      pu.uTime.value += dt; pu.uAlt.value = G.alt; pu.uClouds.value = cloudsOn ? 1 : 0;
      G.roll *= Math.exp(-dt * 1.6);
      if (G.anim) {
        const a = G.anim; a.t = Math.min(1, a.t + dt / a.dur); const k = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2;
        G.lat = a.from.lat + (a.to.lat - a.from.lat) * k; G.lon = a.from.lon + wrapAng(a.to.lon - a.from.lon) * k;
        G.alt = Math.exp(Math.log(a.from.alt) + (Math.log(a.to.alt) - Math.log(a.from.alt)) * k);
        if (a.t >= 1) { G.anim = null; if (a.done) a.done(); }
      }
      setSky(t, day);
      starL.u.uTime.value = pu.uTime.value; starL.u.uPx.value = renderer.getPixelRatio();
      lights.material.uniforms.uVis.value = Math.min(1, 0.4 / G.alt) * (G.alt < 0.03 ? G.alt / 0.03 : 1);
      place();
      renderer.render(scene, camera);
    },
    render() { renderer.render(scene, camera); },
    // where a point on the planet lands on screen (for the label), or null if it's round the back
    project(d, w, h) {
      const camDir = tmp.copy(camera.position).normalize();
      if (d.dot(camDir) < 0.08) return null;
      const p = d.clone().project(camera);
      if (p.z > 1) return null;
      return { x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h };
    },
    sunDir: sun,
    // paint the known lands with a picture of the 3D map (a render target, whose first row is the south edge) and the sea colour round it
    setBaked(tex, sea, k = 0) { if (k) { pu.uAlb2.value = tex; pu.uBaked2.value = 1; pu.uSeaNear2.value.copy(sea); } else { pu.uAlb.value = tex; pu.uBaked.value = 1; pu.uSeaNear.value.copy(sea); } },
    // a second map's patch (a region beyond the known lands): its frame and its pictures from its terrain
    setPatch2(f, t) { pu.uC2.value.copy(f.C); pu.uE2.value.copy(f.E); pu.uN2.value.copy(f.N); pu.uAlb2.value = t.albedo; pu.uDep2.value = t.depth; pu.uGlow2.value = t.glow; pu.uKH2.value = t.heights; pu.uOn2.value = 1; pu.uBaked2.value = 0; },
    // the known lands' patch from its terrain pictures (when the 3D map open is a region's, not the known lands')
    setPatch0(t) { pu.uAlb.value = t.albedo; pu.uDep.value = t.depth; pu.uGlow.value = t.glow; pu.uKH.value = t.heights; pu.uBaked.value = 0; },
    // the leviathans' signs: [{ dir, kind, fwd, k }]
    setSigns(list) {
      const K = { petals: 1, storm: 2, steam: 3, mist: 4, grey: 5, wake: 6, reef: 7 };
      pu.uSign.value.forEach((v, i) => { const g = list[i]; if (g) { v.set(g.dir.x, g.dir.y, g.dir.z, K[g.kind] || 0); pu.uSignF.value[i].set(g.fwd.x, g.fwd.y, g.fwd.z, g.k || 1); } else v.set(0, 0, 0, 0); });
    },
    dispose() {
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    },
  };
}
