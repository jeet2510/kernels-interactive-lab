# The Ice Cream Shop Mystery: Kernels in Mathematics and AI

An interactive exhibition that teaches kernel functions starting from a real-life story (an ice cream shop) and ending at support vector machines. Everything runs in the browser with no build step and no runtime dependencies.

## What is inside

| Section | What you can do |
|---|---|
| The shop | Edit customer vectors, compare two customers (dot product, cosine, distance), explore a clickable similarity matrix |
| Geometry | Drag two vectors; see dot product, angle, projection and orthogonality |
| Kernel lab | Compare linear, polynomial and RBF kernels; change d, c and γ |
| Higher dimensions | Rotate the XOR data in 3D and lift it with φ(x₁,x₂) = (x₁,x₂,x₁x₂) |
| AI: SVM | Add points, pick a kernel, watch a real SMO-trained SVM, its margin and support vectors |
| The picture | Summary and in-browser self-tests |

## Run locally

The app uses ES modules, so serve it over HTTP (opening `index.html` directly from disk is blocked by browsers):

```bash
npm start          # or: python3 -m http.server 8080
# open http://localhost:8080
```

Keyboard: ← / → move between sections.

## Run with Docker

```bash
docker compose up --build        # or: docker build -t kernels-exhibition . && docker run -p 8080:8080 kernels-exhibition
# open http://localhost:8080  (admin: http://localhost:8080/admin/)
```

The image is a static nginx container (non-root, port 8080) with no backend.

## Admin page (`/admin/`)

Turn the site, individual sections, checkpoint questions, narration lines and the author footer on or off, and edit the author details. The site is static, so **Save** stores settings in the current browser only. To apply them to every visitor, click **Download config.json**, replace `config.json` in the project (or mount it with the commented volume in `docker-compose.yml`) and redeploy. The admin page is not password-protected.

## Test the mathematics

Requires Node 18 or newer. There are no dependencies to install.

```bash
npm test
```

The tests check dot products, cosine, distance, the RBF formula, the polynomial feature map, the XOR map and Gram-matrix symmetry and positive semidefiniteness.

## Project layout

```
index.html          page structure and copy
css/styles.css      design tokens (light and dark) and layout
js/math.js          pure, tested mathematics (vectors, kernels, feature map)
js/app.js           interaction, canvas drawing and SVM trainer
tests/              Node unit tests
docs/               slide deck (PPTX, importable into Keynote), PDF, speaker notes
```

## Publish on GitHub Pages

1. Create a repository and push this folder to the `main` branch.
2. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
3. Each push runs the tests and deploys the site automatically.

## Notes and limitations

- The SVM uses a simplified SMO solver suited to small teaching datasets.
- Fonts load from Google Fonts; the page falls back to system fonts offline.
- Documents in `docs/` cover the same story as the exhibition; the 3D and SVM interactions exist only in the web app.

## Licence

MIT. Replace the name in `LICENSE` with yours.
