import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify"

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
  main { max-width: 760px; margin: 0 auto; }
  h1 { font-size: 24px; font-weight: 700; margin: 0 0 24px; }
  h2 { font-size: 18px; margin: 0 0 8px; }
  p { margin: 0 0 16px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 16px; }
  .card {
    padding: 24px; border: 1px solid color-mix(in srgb, CanvasText 14%, transparent);
    border-radius: 8px; background: color-mix(in srgb, CanvasText 3%, Canvas);
  }
  button {
    height: 40px; padding: 0 20px; border: none; border-radius: 4px;
    background: Highlight; color: HighlightText; font: inherit; font-weight: 500;
    cursor: pointer;
  }
  button:disabled { opacity: .6; cursor: default; }
  button:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
  #status { min-height: 21px; margin: 12px 0 0; font-weight: 500; }
  .link { display: inline-flex; min-height: 40px; align-items: center; color: LinkText; font-weight: 500; }
</style>
</head>
<body>
<main>
  <h1>mealie-calorie-estimator</h1>
  <section class="cards" aria-label="Estimator actions">
    <article class="card">
      <h2>Backfill / run once</h2>
      <p>Re-estimate eligible recipes. Unchanged ingredients are skipped and manually entered calories are preserved.</p>
      <button id="backfill-btn" type="button">Backfill / run once</button>
      <p id="status" role="status" aria-live="polite"></p>
    </article>
    <article class="card">
      <h2>Execution history</h2>
      <p>Review recipes that were processed, skipped, or failed, and follow the current backfill.</p>
      <a class="link" href="/estimator/history">Open history</a>
    </article>
  </section>
</main>
<script>
var btn = document.getElementById("backfill-btn");
var statusEl = document.getElementById("status");

btn.addEventListener("click", function () {
  if (btn.disabled) return;
  btn.disabled = true;
  statusEl.textContent = "Starting backfill\u2026";
  var accepted = false;
  fetch("/estimator/backfill", { method: "POST" })
    .then(function (res) {
      if (res.status === 202) {
        accepted = true;
        statusEl.textContent = "Backfill run accepted. Opening history\u2026";
        setTimeout(function () { window.location.assign("/estimator/history"); }, 800);
      } else {
        statusEl.textContent = "Backfill request failed (HTTP " + res.status + ").";
      }
    })
    .catch(function () {
      statusEl.textContent = "Backfill request failed.";
    })
    .finally(function () {
      if (!accepted) setTimeout(function () { btn.disabled = false; }, 3000);
    });
});
</script>
</body>
</html>
`

export function uiRoutes(app: FastifyInstance): void {
  const servePage = async (_req: FastifyRequest, reply: FastifyReply) => {
    reply.type("text/html; charset=utf-8")
    reply.header("Cache-Control", "no-store")
    return PAGE
  }

  app.get("/estimator", servePage)
  app.get("/estimator/", servePage)
  app.get("/estimator/backfill", (_req, reply) => reply.redirect("/estimator"))
}
