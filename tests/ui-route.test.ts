import { describe, it, expect, beforeEach, afterEach } from "vitest"
import Fastify, { type FastifyInstance } from "fastify"
import type { AddressInfo } from "node:net"
import { uiRoutes } from "../src/routes/ui.js"
import { backfillRoutes } from "../src/routes/backfill.js"

let app: FastifyInstance
let baseUrl: string

beforeEach(async () => {
  app = Fastify({ logger: false })
  await app.register(uiRoutes)
  await app.register(backfillRoutes)
  await app.listen({ port: 0, host: "127.0.0.1" })
  const { port } = app.server.address() as AddressInfo
  baseUrl = `http://127.0.0.1:${port}`
})

afterEach(async () => {
  await app.close()
})

describe("backfill UI route", () => {
  it("serves the HTML page", async () => {
    const res = await fetch(`${baseUrl}/estimator/backfill`)

    expect(res.status).toBe(200)
    expect(res.headers.get("content-type")).toContain("text/html")
    expect(res.headers.get("cache-control")).toContain("no-store")

    const html = await res.text()
    expect(html).toContain("mealie-calorie-estimator")
    expect(html).toContain("Backfill / run once")
    expect(html).toContain('id="backfill-btn"')
  })

  it("button calls POST /backfill", async () => {
    const html = await (await fetch(`${baseUrl}/estimator/backfill`)).text()

    expect(html).toContain('fetch("/backfill", { method: "POST" })')
    expect(html).toContain("res.status === 202")
    expect(html).toContain("btn.disabled = true")
    expect(html).toContain("if (btn.disabled) return;")
  })

  it("backfill endpoint accepts the trigger as 202", async () => {
    const res = await fetch(`${baseUrl}/backfill`, { method: "POST" })

    expect(res.status).toBe(202)
    expect(await res.json()).toEqual({ status: "accepted" })
  })
})
