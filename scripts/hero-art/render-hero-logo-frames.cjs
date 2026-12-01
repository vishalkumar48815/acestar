// Renders the logo-shaped glass rings (render-hero-logo-linked.html) to JPEG frames for the home hero video.
// Serve the project root over http first (e.g. `npx http-server -p 8765`), with three.js resolvable from
// scripts/hero-art/node_modules (or adjust the importmap), then:
//   node scripts/hero-art/render-hero-logo-frames.cjs "<query>" <w> <h> <outdir> [frames]
// Settings used (two linked logo rings: the big blue ring's right side runs through the purple ring, which
// swings about 65 degrees each way around it and back, so its A is never seen mirrored): query
//   "mode=pair&wa=1.0&rx=-0.2&ry=-0.02&sway=0.27&by=0&bcx=0.002&bcy=-0.104&link=0.28&bs=0.9&wb2=0.48&bosc=1.15" plus
//   desktop "&s=0.57&x=2.05&y=0.55" (1600x800 video, 2880x1440 still)
//   mobile  "&s=0.56&x=-0.05&y=1.55&z=15" (600x1000 video, 900x1500 still); add "&theme=dark" for dark.
// link = where on the big ring's outline the purple ring hangs (0-1); bs = its size; bosc = swing amplitude in radians
// (use bspin=1 instead of bosc for a full spin).
// 160 frames = 8 s at 20 fps; the loop is seamless.
const { chromium } = require("playwright"); const fs = require("fs");
(async () => {
  const [qs, w, h, out, n] = process.argv.slice(2); const N = +(n || 160);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on("pageerror", (e) => console.log("pageerror:", e.message));
  await p.goto(`http://127.0.0.1:8765/scripts/hero-art/render-hero-logo-linked.html?w=${w}&h=${h}&${qs}`);
  await p.waitForFunction(() => window.__done, null, { timeout: 120000 });
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const data = await p.evaluate(([i, N]) => window.renderFrame(i, N), [i, N]);
    fs.writeFileSync(`${out}/f${String(i).padStart(4, "0")}.jpg`, Buffer.from(data.split(",")[1], "base64"));
    if (i === 0 || i % 40 === 39) console.log(out, i + 1, "/", N, ((Date.now() - t0) / 1000).toFixed(0) + "s");
  }
  await b.close();
})();
