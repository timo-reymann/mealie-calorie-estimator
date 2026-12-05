import type { FastifyInstance } from "fastify"

const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>mealie-calorie-estimator</title>
<style>
  * { box-sizing: border-box; }
  html { color-scheme: light dark; }
  body {
    margin: 0; padding: 48px 16px; background: Canvas; color: CanvasText;
    font: 14px/1.5 Roboto, sans-serif; -webkit-font-smoothing: antialiased;
  }
  main { max-width: 560px; margin: 0 auto; }
  h1 { font-size: 20px; font-weight: 700; margin: 0 0 12px; }
  p { margin: 0 0 16px; }
  button {
    height: 40px; padding: 0 20px; border: none; border-radius: 4px;
    background: Highlight; color: HighlightText; font: inherit; font-weight: 500;
    cursor: pointer;
  }
  button:disabled { opacity: .6; cursor: default; }
  button:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
  #status { min-height: 21px; font-weight: 500; }
</style>
</head>
<body>
<main>
  <h1>mealie-calorie-estimator</h1>
  <p>Re-estimate nutrition for every recipe. Recipes with unchanged ingredients are skipped and manually entered calories are preserved.</p>
  <button id="backfill-btn" type="button">Backfill / run once</button>
  <p id="status" role="status"></p>
</main>
<script>
var btn = document.getElementById("backfill-btn");
var statusEl = document.getElementById("status");

btn.addEventListener("click", function () {
  if (btn.disabled) return;
  btn.disabled = true;
  statusEl.textContent = "Starting backfill\u2026";
  fetch("/backfill", { method: "POST" })
    .then(function (res) {
      if (res.status === 202) {
        statusEl.textContent = "Backfill run accepted \u2014 see /estimator/history for progress.";
      } else {
        statusEl.textContent = "Backfill request failed (HTTP " + res.status + ").";
      }
    })
    .catch(function () {
      statusEl.textContent = "Backfill request failed.";
    })
    .finally(function () {
      setTimeout(function () { btn.disabled = false; }, 3000);
    });
});
</script>
</body>
</html>
`

export function uiRoutes(app: FastifyInstance): void {
  app.get("/estimator/backfill", async (_req, reply) => {
    reply.type("text/html; charset=utf-8")
    reply.header("Cache-Control", "no-store")
    return PAGE
  })
}
