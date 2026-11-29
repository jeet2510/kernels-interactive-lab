import test from 'node:test';
import assert from 'node:assert/strict';
import { dot, cosS, dst, K, phi, gram, quadForm } from '../js/math.js';

const close = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} !≈ ${b}`);
const A = [1, 0, 0], B = [1, 1, 0], C = [0, 0, 1];
const XOR = [[-1, -1, 1], [-1, 1, -1], [1, -1, -1], [1, 1, 1]];

test('ice cream dot products', () => { assert.equal(dot(A, B), 1); assert.equal(dot(A, C), 0); });
test('cosine and distance', () => { close(cosS(A, B), Math.SQRT1_2); close(dst(A, C), Math.SQRT2); });
test('RBF: K(x,x)=1 and matches formula', () => {
  assert.equal(K.rbf([.3, .7], [.3, .7], { g: 2 }), 1);
  close(K.rbf([0, 0], [1, 1], { g: .5 }), Math.exp(-1));
});
test('RBF decays faster for larger gamma', () => {
  assert.ok(K.rbf([0], [1], { g: 5 }) < K.rbf([0], [1], { g: .1 }));
});
test('polynomial d=2,c=0 equals explicit feature map', () => {
  const ph = p => [p[0] ** 2, Math.SQRT2 * p[0] * p[1], p[1] ** 2];
  const x = [.3, -.7], y = [1.2, .4];
  close(K.poly(x, y, { c: 0, d: 2 }), dot(ph(x), ph(y)));
  assert.equal(K.poly([1, 2], [2, 1], { c: 1, d: 2 }), 25);
});
test('XOR feature map: identity and separability', () => {
  for (const a of XOR) for (const b of XOR)
    assert.equal(dot(phi(a), phi(b)), a[0] * b[0] + a[1] * b[1] + a[0] * a[1] * b[0] * b[1]);
  for (const p of XOR) assert.equal(Math.sign(phi(p)[2]), p[2]);
});
test('RBF Gram matrix is symmetric and positive semidefinite', () => {
  const pts = [[.5, 1], [-1, 2], [0, -1.5], [2, .3]], G = gram(pts, K.rbf, { g: .7 });
  G.forEach((r, i) => r.forEach((v, j) => close(v, G[j][i])));
  for (let t = 0; t < 500; t++) assert.ok(quadForm(G, pts.map(() => Math.random() * 2 - 1)) > -1e-9);
});
