/* erode.c — hydraulic (raindrop) and thermal erosion for Marrow's terrain.
   Reads and writes a raw float32 height map (row-major, n x n) plus an optional "hardness" map.
   Build: gcc -O3 -march=native -o /tmp/erode tools/erode.c -lm
   Use:   /tmp/erode heights.f32 hard.f32 n droplets seed out.f32 flow.f32
   Heights are in "erosion units": the caller scales metres so typical slopes per cell are ~0.01-0.2.
   hard.f32 scales how easily each cell erodes (0 = rock that never erodes, 1 = normal). */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>

static int N;
static float *H, *HARD, *FLOW;

static unsigned long long rs;
static inline double rnd(void) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; return (rs >> 11) * (1.0 / 9007199254740992.0); }

/* height and gradient at a fractional position (bilinear) */
static inline void hg(float x, float y, float *h, float *gx, float *gy) {
  int ix = (int)x, iy = (int)y; float fx = x - ix, fy = y - iy;
  int i = iy * N + ix;
  float a = H[i], b = H[i + 1], c = H[i + N], d = H[i + N + 1];
  *gx = (b - a) * (1 - fy) + (d - c) * fy;
  *gy = (c - a) * (1 - fx) + (d - b) * fx;
  *h = a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy;
}

/* erosion brush: weights for cells within radius R */
#define R 3
static int bx[64], by[64]; static float bw[64]; static int bn;
static void brush(void) {
  float s = 0; bn = 0;
  for (int dy = -R; dy <= R; dy++) for (int dx = -R; dx <= R; dx++) {
    float d = sqrtf(dx * dx + dy * dy); if (d > R) continue;
    bx[bn] = dx; by[bn] = dy; bw[bn] = 1 - d / R; s += bw[bn]; bn++;
  }
  for (int k = 0; k < bn; k++) bw[k] /= s;
}

static void droplets(long count) {
  const float inertia = 0.05f, capFactor = 5.0f, minCap = 0.002f, depoRate = 0.25f, eroRate = 0.5f,
              evap = 0.012f, gravity = 4.0f, maxSteps = 110;
  for (long it = 0; it < count; it++) {
    float x = 1 + rnd() * (N - 3), y = 1 + rnd() * (N - 3);
    float dx = 0, dy = 0, speed = 1, water = 1, sed = 0;
    for (int st = 0; st < maxSteps; st++) {
      int ix = (int)x, iy = (int)y; float fx = x - ix, fy = y - iy;
      float h, gx, gy; hg(x, y, &h, &gx, &gy);
      if (h < -0.4f) break;                       /* well out to sea: drop everything */
      dx = dx * inertia - gx * (1 - inertia); dy = dy * inertia - gy * (1 - inertia);
      float len = sqrtf(dx * dx + dy * dy); if (len < 1e-9f) { float a = rnd() * 6.2831853f; dx = cosf(a); dy = sinf(a); len = 1; }
      dx /= len; dy /= len;
      float nx = x + dx, ny = y + dy;
      if (nx < 1 || ny < 1 || nx >= N - 2 || ny >= N - 2) break;
      FLOW[iy * N + ix] += water;
      float nh, ngx, ngy; hg(nx, ny, &nh, &ngx, &ngy);
      float dh = nh - h;
      float cap = fmaxf(-dh * speed * water * capFactor, minCap);
      if (sed > cap || dh > 0) {
        float amt = dh > 0 ? fminf(dh, sed) : (sed - cap) * depoRate;
        sed -= amt;
        int i = iy * N + ix;
        H[i] += amt * (1 - fx) * (1 - fy); H[i + 1] += amt * fx * (1 - fy);
        H[i + N] += amt * (1 - fx) * fy; H[i + N + 1] += amt * fx * fy;
      } else {
        float amt = fminf((cap - sed) * eroRate, -dh);
        for (int k = 0; k < bn; k++) {
          int cx = ix + bx[k], cy = iy + by[k];
          if (cx < 0 || cy < 0 || cx >= N || cy >= N) continue;
          int i = cy * N + cx;
          if (H[i] <= -1.0f) continue;                /* never dig the deep sea */
          float take = fminf(H[i] + 1.0f, amt * bw[k] * HARD[i]);
          H[i] -= take; sed += take;
        }
      }
      speed = sqrtf(fmaxf(0.0f, speed * speed - dh * gravity));
      water *= (1 - evap);
      x = nx; y = ny;
    }
  }
}

/* thermal erosion: material slides down slopes steeper than talus */
static void thermal(int iters, float talus, float rate) {
  float *D = calloc((size_t)N * N, sizeof(float));
  for (int it = 0; it < iters; it++) {
    memset(D, 0, sizeof(float) * N * N);
    for (int y = 1; y < N - 1; y++) for (int x = 1; x < N - 1; x++) {
      int i = y * N + x; float h = H[i], dmax = 0, dsum = 0; float d4[4]; int nb[4] = { i - 1, i + 1, i - N, i + N };
      for (int k = 0; k < 4; k++) { float d = h - H[nb[k]]; d4[k] = d > talus ? d - talus : 0; dsum += d4[k]; if (d > dmax) dmax = d; }
      if (dsum <= 0) continue;
      float move = rate * (dmax - talus) * 0.5f * HARD[i]; if (move <= 0) continue;
      D[i] -= move;
      for (int k = 0; k < 4; k++) if (d4[k] > 0) D[nb[k]] += move * d4[k] / dsum;
    }
    for (int i = 0; i < N * N; i++) H[i] += D[i];
  }
  free(D);
}

int main(int argc, char **argv) {
  if (argc < 8) { fprintf(stderr, "usage: erode in.f32 hard.f32 n droplets seed out.f32 flow.f32 [talus]\n"); return 1; }
  N = atoi(argv[3]); long drops = atol(argv[4]); rs = 88172645463325252ULL ^ (unsigned long long)atoll(argv[5]);
  float talus = argc > 8 ? atof(argv[8]) : 0.05f;
  size_t sz = (size_t)N * N;
  H = malloc(sz * 4); HARD = malloc(sz * 4); FLOW = calloc(sz, 4);
  FILE *f = fopen(argv[1], "rb"); if (fread(H, 4, sz, f) != sz) return 2; fclose(f);
  f = fopen(argv[2], "rb"); if (fread(HARD, 4, sz, f) != sz) return 3; fclose(f);
  brush();
  thermal(6, talus * 1.6f, 0.5f);
  long chunk = drops / 4;
  for (int pass = 0; pass < 4; pass++) { droplets(chunk); thermal(2, talus, 0.35f); }
  f = fopen(argv[6], "wb"); fwrite(H, 4, sz, f); fclose(f);
  f = fopen(argv[7], "wb"); fwrite(FLOW, 4, sz, f); fclose(f);
  return 0;
}
