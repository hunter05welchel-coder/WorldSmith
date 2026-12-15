/* rivers.c — where water runs on Marrow's terrain.
   Fills every pit so water can always reach the sea (priority flood), then sends each cell's water
   to its lowest neighbour and counts how much passes through each cell (flow accumulation).
   Build: gcc -O3 -march=native -o /tmp/rivers tools/rivers.c -lm
   Use:   /tmp/rivers heights.f32 n out_accumulation.f32 [out_filldepth.f32]   (heights in metres; sea is below 0) */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

static int N; static float *H, *F; static int *heap; static int hn;
static inline int less(int a, int b) { return F[a] < F[b]; }
static void push(int i) { int k = hn++; heap[k] = i; while (k) { int p = (k - 1) / 2; if (!less(heap[k], heap[p])) break; int t = heap[k]; heap[k] = heap[p]; heap[p] = t; k = p; } }
static int pop(void) { int top = heap[0]; heap[0] = heap[--hn]; int k = 0;
  for (;;) { int l = 2 * k + 1, r = l + 1, m = k; if (l < hn && less(heap[l], heap[m])) m = l; if (r < hn && less(heap[r], heap[m])) m = r; if (m == k) break; int t = heap[k]; heap[k] = heap[m]; heap[m] = t; k = m; }
  return top; }
static int cmp_desc(const void *a, const void *b) { float x = F[*(const int *)a], y = F[*(const int *)b]; return x < y ? 1 : x > y ? -1 : 0; }

int main(int argc, char **argv) {
  if (argc < 4) { fprintf(stderr, "usage: rivers in.f32 n out.f32\n"); return 1; }
  N = atoi(argv[2]); size_t sz = (size_t)N * N;
  H = malloc(sz * 4); F = malloc(sz * 4); heap = malloc(sz * sizeof(int)); char *done = calloc(sz, 1);
  FILE *f = fopen(argv[1], "rb"); if (fread(H, 4, sz, f) != sz) return 2; fclose(f);
  for (size_t i = 0; i < sz; i++) F[i] = H[i];
  /* seeds: the sea and the map's edge */
  for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) {
    int i = y * N + x;
    if (H[i] <= 0 || x == 0 || y == 0 || x == N - 1 || y == N - 1) { done[i] = 1; push(i); }
  }
  const int dx[8] = { 1, -1, 0, 0, 1, 1, -1, -1 }, dy[8] = { 0, 0, 1, -1, 1, -1, 1, -1 };
  while (hn) {
    int i = pop(), x = i % N, y = i / N;
    for (int k = 0; k < 8; k++) {
      int nx = x + dx[k], ny = y + dy[k]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
      int j = ny * N + nx; if (done[j]) continue; done[j] = 1;
      if (F[j] <= F[i]) F[j] = F[i] + 0.001f;      /* fill the pit, with a tiny slope so water moves */
      push(j);
    }
  }
  /* accumulate from the highest cell down */
  int *ord = malloc(sz * sizeof(int)); for (size_t i = 0; i < sz; i++) ord[i] = (int)i;
  qsort(ord, sz, sizeof(int), cmp_desc);
  float *A = malloc(sz * 4); for (size_t i = 0; i < sz; i++) A[i] = H[i] > 0 ? 1.0f : 0.0f;
  for (size_t o = 0; o < sz; o++) {
    int i = ord[o]; if (H[i] <= 0) continue;
    int x = i % N, y = i / N, best = -1; float bd = 0;
    for (int k = 0; k < 8; k++) {
      int nx = x + dx[k], ny = y + dy[k]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
      int j = ny * N + nx; float d = (F[i] - F[j]) / (k < 4 ? 1.0f : 1.41421f);
      if (d > bd) { bd = d; best = j; }
    }
    if (best >= 0) A[best] += A[i];
  }
  f = fopen(argv[3], "wb"); fwrite(A, 4, sz, f); fclose(f);
  if (argc > 4) { for (size_t i = 0; i < sz; i++) A[i] = F[i] - H[i]; f = fopen(argv[4], "wb"); fwrite(A, 4, sz, f); fclose(f); }
  return 0;
}
