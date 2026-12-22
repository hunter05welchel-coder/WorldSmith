/* Titans in a region's 3D map (Hunter, 2026-12-21: calves and half-grown titans visible on the Kneeling Fields).
   At true size, like the leviathans: calves kneeling to drink at the Seeps, ordinary beasts half-grown on the glass,
   grown titans grazing the steppe round it [[03 > The Kneeling Fields]] [[09 > Titans]]. The Midwinter Calf is in
   the Calf Pens at Midwife Camp, about the size of a house [[14 > The Midwinter Calf]].
   Each model is a painted 3D body (map/beasts/<file>.js) rigged for four legs (tools/rig_beasts.py): the feet stay
   planted while the body walks, because the legs' step comes from how far the beast has gone. Where a titan is
   follows from world time along its own slow circuit, so it holds its place in the Stillness, grazes in turns (it
   slows, drops its head, and walks on) and is never in two places for the same moment. */
import * as THREE from 'three';
import { loadBeast, face } from './beasts.js';

// model: which body; size: its greatest length in km; at: map x, y (the region's 0..1); mode: 'kneel' at a seep,
// 'rest' near its spot, 'roam' a loop of r km round its spot at speed km/h; turn: which way it faces when still (degrees)
export const TITANS = {
  kneeling: [
    { name: 'The Midwinter Calf', model: 'ruinbear', size: 0.012, at: [0.5036, 0.4991], mode: 'rest', r: 0.05, speed: 0.15, turn: 250,
      blurb: 'A ruinbear calf born in midwinter, the size of a house and gentle so far — Ithe led it onto the glass herself.' },
    { name: 'A hillback calf', model: 'hillback', size: 0.022, seep: 1, mode: 'kneel', turn: 40, blurb: 'A calf kneeling to drink at the Seeps.' },
    { name: 'A crownelk calf', model: 'crownelk', size: 0.024, seep: 3, mode: 'kneel', turn: 200, blurb: 'A calf kneeling to drink at the Seeps.' },
    { name: 'A crownelk calf', model: 'crownelk', size: 0.020, seep: 5, mode: 'kneel', turn: 310, blurb: 'A calf kneeling to drink at the Seeps.' },
    { name: 'An elk, growing', model: 'crownelk', size: 0.07, at: [0.472, 0.468], mode: 'roam', r: 6, speed: 2.2, blurb: 'An ordinary elk that grazed the glass too long, half-grown and growing.' },
    { name: 'A musk-ox, growing', model: 'hillback', size: 0.05, at: [0.531, 0.522], mode: 'roam', r: 5, speed: 1.6, blurb: 'Steppe cattle turning hillback, already the size of a hall.' },
    { name: 'A bear, growing', model: 'ruinbear', size: 0.032, at: [0.488, 0.538], mode: 'roam', r: 4, speed: 3.0, blurb: 'A bear going the way of the ruinbears, fur falling out over glass.' },
    { name: 'A hillback', model: 'hillback', size: 0.15, at: [0.660, 0.382], mode: 'roam', r: 26, speed: 3.5, blurb: 'A grown hillback grazing the steppe, a hill on legs with a meadow in its hair.' },
    { name: 'A hillback', model: 'hillback', size: 0.13, at: [0.652, 0.415], mode: 'roam', r: 24, speed: 3.5, phase: 0.08, blurb: 'A grown hillback grazing the steppe, a hill on legs with a meadow in its hair.' },
    { name: 'A crownelk', model: 'crownelk', size: 0.22, at: [0.372, 0.604], mode: 'roam', r: 30, speed: 4.5, blurb: 'A grown crownelk; its glass antlers ring in the wind.' },
    { name: 'A ruinbear', model: 'ruinbear', size: 0.085, at: [0.580, 0.588], mode: 'roam', r: 18, speed: 6, blurb: 'A grown ruinbear on the prowl, hunting other titans.' },
  ],
};

const DEG = Math.PI / 180;
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) / 4294967295; }

export function makeTitans({ region, ichor, scene, U, toWorld, groundAt, S, onPick }) {
  const defs = (TITANS[region] || []).map((d, i) => {
    const seed = hash(d.name + i);
    let at = d.at;
    if (d.seep != null && ichor && ichor.seeps) { const p = ichor.seeps[d.seep % ichor.seeps.length]; at = [p[0] + 0.0004, p[1] + 0.0002]; }
    return Object.assign({ file: d.model, axis: [0, 0, 1], front: 1, flex: 1, motion: 'wade', y: 1e3, kind: 5, seed, phase: d.phase || seed }, d, { at });
  });
  const live = [];
  let alive = true;
  defs.forEach((d, i) => setTimeout(() => {
    if (!alive) return;
    loadBeast(d, U).then(g => {
      if (!alive) return;
      const box = g.userData.box, k = g.userData.pose.children[0].scale.x;
      // the model's own leg length (to fold when kneeling) and stride, in model units
      const legH = (box.max.y - box.min.y) / k * 0.30;
      g.userData.mats.forEach(m => { m.uniforms.uLegH.value = legH; });
      scene.add(g);
      live.push({ d, g, legH, box, k, head: 0 });
    }).catch(() => {});
  }, 400 + i * 120));

  // where a roaming titan is at a moment (hours of world time): along a wobbling loop round its spot, grazing in turns
  function roamAt(d, hours) {
    const P = 1.6 + 1.2 * d.seed;                     // hours from one grazing stop to the next
    const A = 0.92, w = 2 * Math.PI / P;
    const dist = d.speed * (hours - A * Math.sin(w * hours + d.seed * 6) / w);   // km along the loop: slows to a stop, walks on
    const pace = 1 - A * Math.cos(w * hours + d.seed * 6);                     // 0..2: how fast it's going now
    const L = 2 * Math.PI * d.r, phi = d.phase * 6.283 + dist / d.r;
    const at = (f) => {
      const rr = d.r * (1 + 0.22 * Math.sin(3 * f + d.seed * 9) + 0.12 * Math.sin(7 * f + d.seed * 4));
      return [d.at[0] + rr * Math.cos(f) / 1000, d.at[1] + rr * 0.75 * Math.sin(f) / 1000];
    };
    const a = at(phi), b = at(phi + 0.002);
    return { x: a[0], y: a[1], heading: Math.atan2(b[0] - a[0], -(b[1] - a[1])) / DEG, dist, pace };
  }

  const tmp = new THREE.Vector3();
  return {
    update(dt, abs, t, night, cam) {
      const hours = abs * 24;
      live.forEach(o => {
        const d = o.d, u = o.g.userData.mats.map(m => m.uniforms);
        let x = d.at[0], y = d.at[1], heading = d.turn || 0, step = 0, stride = 0, headUp = 0, kneel = 0, headSide = 0;
        const sizeModel = (o.box.max.z - o.box.min.z) / o.k;
        if (d.mode === 'roam') {
          const p = roamAt(d, hours);
          x = p.x; y = p.y; heading = p.heading;
          // a foot travels back 2 strides while it bears weight (0.68 of a step), so one step carries the body 2 strides / 0.68
          const full = sizeModel * 0.11;
          stride = full * Math.min(1, p.pace / 0.3);
          step = p.dist / (2 * full * o.k / 0.68);
          headUp = -1.1 * Math.max(0, 1 - p.pace * 1.4);                                // grazing when it's all but stopped
          headSide = 0.4 * Math.sin(t * 0.13 + d.seed * 20) * Math.max(0, 1 - p.pace);
        } else if (d.mode === 'rest') {
          const p = roamAt(d, hours);
          x = p.x; y = p.y; heading = p.heading;
          const full = sizeModel * 0.08;
          stride = full * Math.min(1, p.pace / 0.3); step = p.dist / (2 * full * o.k / 0.68);
          headUp = -0.5 * Math.max(0, 1 - p.pace * 1.5) + 0.2 * Math.sin(t * 0.21 + d.seed * 7);
          headSide = 0.5 * Math.sin(t * 0.09 + d.seed * 3);
        } else {   // kneeling to drink at a seep: head down to the water, now and then lifted to look round
          kneel = 1;
          const look = Math.max(0, Math.sin(t * 0.05 + d.seed * 30)) ** 6;
          headUp = -1.3 * (1 - look) + 0.3 * look; headSide = 0.6 * look * Math.sin(t * 0.3 + d.seed);
        }
        face(o.g, heading);
        const w = toWorld(x, y, 0);
        o.g.position.set(w.x, groundAt(x, y) - o.box.min.y - kneel * o.legH * o.k * 0.9, w.z);
        const legs = [0, 0.25, 0.5, 0.75].map(f => step + f);
        u.forEach(un => {
          un.uLegs.value.set(legs[0], legs[1], legs[2], legs[3]); un.uStride.value = stride; un.uKneel.value = kneel;
          un.uHeadUp.value = headUp; un.uHead.value = headSide; un.uBreath.value = 0.6 * Math.sin(t * (kneel ? 0.9 : 0.6) + d.seed * 5);
          un.uJoint.value = 0.25 + 0.9 * night;
        });
        // a label to find it by, when it's too small to see
        if (!o.el && onPick) {
          o.el = document.createElement('div'); o.el.className = 'wm-ti'; o.el.innerHTML = '<i></i><span></span>';
          o.el.querySelector('span').textContent = d.name; o.el.addEventListener('click', e => { e.stopPropagation(); onPick(o); });
          o.el.style.display = 'none'; (onPick.root || document.body).appendChild(o.el);
        }
        if (o.el && cam) {
          tmp.copy(o.g.position); const dist = tmp.distanceTo(cam.camera.position);
          tmp.project(cam.camera);
          const show = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05 && dist < 220 && dist > Math.max(d.size * 25, 0.5);
          o.el.style.display = show ? '' : 'none';
          if (show) { o.el.style.left = ((tmp.x + 1) / 2 * cam.w) + 'px'; o.el.style.top = ((1 - tmp.y) / 2 * cam.h) + 'px'; }
        }
      });
    },
    info() { return live.map(o => ({ name: o.d.name, x: +o.g.position.x.toFixed(3), y: +o.g.position.y.toFixed(4), z: +o.g.position.z.toFixed(3), box: [o.box.min.y, o.box.max.y].map(v => +v.toFixed(4)), k: o.k })); },
    find(name) { return live.find(o => o.d.name === name); },
    dispose() { alive = false; live.forEach(o => { scene.remove(o.g); if (o.el) o.el.remove(); }); },
  };
}
