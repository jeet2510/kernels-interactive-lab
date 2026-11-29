// Pure mathematics used by the exhibition. No DOM access, so it can be unit-tested in Node.
export const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const nrm = a => Math.sqrt(dot(a, a));
export const cosS = (a, b) => (nrm(a) && nrm(b) ? dot(a, b) / (nrm(a) * nrm(b)) : 0);
export const dst = (a, b) => nrm(a.map((x, i) => x - b[i]));
export const f2 = x => +x.toFixed(3);

// Kernel functions. p holds parameters: {d, c} for polynomial, {g} (gamma) for RBF.
export const K = {
  lin: (a, b) => dot(a, b),
  poly: (a, b, p) => Math.pow(dot(a, b) + p.c, p.d),
  rbf: (a, b, p) => Math.exp(-p.g * dst(a, b) ** 2),
};

// Explicit feature map used in the XOR demonstration.
export const phi = p => [p[0], p[1], p[0] * p[1]];

// Gram matrix of a kernel over a finite set of points.
export const gram = (pts, k, p) => pts.map(a => pts.map(b => k(a, b, p)));
// Quadratic form vᵀGv; a valid kernel gives a value ≥ 0 for every v.
export const quadForm = (G, v) => v.reduce((s, a, i) => s + a * v.reduce((t, b, j) => t + b * G[i][j], 0), 0);
