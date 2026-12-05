import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import Fastify, { type FastifyInstance } from "fastify"
import type { AddressInfo } from "node:net"
import { runInNewContext } from "node:vm"
import { uiRoutes } from "../src/routes/ui.js"
import { backfillRoutes } from "../src/routes/backfill.js"
import { getAllRecipes } from "../src/services/mealie-client.js"

vi.mock("../src/services/mealie-client.js", () => ({
  getAllRecipes: vi.fn(async () => []),
  getRecipe: vi.fn(),
  getRecipeHouseholdId: vi.fn(),
  patchRecipe: vi.fn(),
  getOrCreateTags: vi.fn(),
}))

let app: FastifyInstance
let baseUrl: string

beforeEach(async () => {
  vi.mocked(getAllRecipes).mockClear()
  app = Fastify({ logger: false })
  await app.register(uiRoutes)
  await app.register(backfillRoutes)
  await app.listen({ port: 0, host: "127.0.0.1" })
  const { port } = app.server.address() as AddressInfo
  baseUrl = `http://127.0.0.1:${port}`
})

afterEach(async () => {
  await app.close()
  await new Promise((resolve) => setImmediate(resolve))
})

interface FakeElement {
  disabled: boolean
  textContent: string
  listeners: Record<string, Array<() => void>>
  addEventListener(type: string, fn: () => void): void
}

function fakeElement(): FakeElement {
  return {
    disabled: false,
    textContent: "",
    listeners: {},
    addEventListener(type, fn) {
      ;(this.listeners[type] ??= []).push(fn)
    },
  }
}

async function loadPage() {
  const html = await (await fetch(`${baseUrl}/estimator`)).text()
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1]
  expect(script).toBeDefined()

  const elements: Record<string, FakeElement> = {
    "backfill-btn": fakeElement(),
    status: fakeElement(),
  }
  const calls: Array<{ url: string; init: { method?: string } | undefined }> = []
  let settle!: { resolve: (res: { status: number }) => void; reject: (err: Error) => void }
  const timers: Array<{ fn: () => void; delay: number }> = []
  const locations: string[] = []

  runInNewContext(script!, {
    document: { getElementById: (id: string) => elements[id] ?? null },
    fetch: (url: string, init?: { method?: string }) => {
      calls.push({ url, init })
      return new Promise<{ status: number }>((resolve, reject) => {
        settle = { resolve, reject }
      })
    },
    setTimeout: (fn: () => void, delay: number) => {
      timers.push({ fn, delay })
    },
    window: { location: { assign: (url: string) => locations.push(url) } },
  })

  const btn = elements["backfill-btn"]!
  const status = elements.status!
  const click = () => btn.listeners.click?.forEach((fn) => fn())
  const flush = () => new Promise((resolve) => setImmediate(resolve))

  return { btn, status, calls, click, flush, timers, locations, settle: () => settle }
}

describe("estimator UI routes", () => {
  it("serves a landing page with backfill and history cards", async () => {
    const res = await fetch(`${baseUrl}/estimator`)

    expect(res.status).toBe(200)
    expect(res.headers.get("content-type")).toContain("text/html")
    expect(res.headers.get("cache-control")).toContain("no-store")

    const html = await res.text()
    expect(html).toContain("Backfill / run once")
    expect(html).toContain("Execution history")
    expect(html).toContain('<button id="backfill-btn" class="button"')
    expect(html).toContain('<a class="button" href="/estimator/history">Open history</a>')
  })

  it("clicking backfill sends one POST while pending and ignores a second click", async () => {
    const page = await loadPage()

    page.click()
    page.click()

    expect(page.calls).toHaveLength(1)
    expect(page.calls[0]!.url).toBe("/estimator/backfill")
    expect(page.calls[0]!.init?.method).toBe("POST")
    expect(page.btn.disabled).toBe(true)
  })

  it("reports acceptance and forwards to history after a 202 response", async () => {
    const page = await loadPage()

    page.click()
    page.settle().resolve({ status: 202 })
    await page.flush()

    expect(page.status.textContent).toMatch(/accepted/i)
    expect(page.btn.disabled).toBe(true)
    expect(page.locations).toEqual([])
    expect(page.timers[0]?.delay).toBe(800)
    page.timers[0]!.fn()
    expect(page.locations).toEqual(["/estimator/history"])
  })

  it("reports failure with the HTTP status on a non-202 response", async () => {
    const page = await loadPage()

    page.click()
    page.settle().resolve({ status: 500 })
    await page.flush()

    expect(page.status.textContent).toMatch(/failed/i)
    expect(page.status.textContent).toContain("500")
    expect(page.status.textContent).not.toMatch(/accepted/i)
    page.timers[0]!.fn()
    expect(page.btn.disabled).toBe(false)
  })

  it("reports failure when the request errors", async () => {
    const page = await loadPage()

    page.click()
    page.settle().reject(new Error("network down"))
    await page.flush()

    expect(page.status.textContent).toMatch(/failed/i)
  })

  it("accepts POST /estimator/backfill", async () => {
    const res = await fetch(`${baseUrl}/estimator/backfill`, { method: "POST" })

    expect(res.status).toBe(202)
    expect(await res.json()).toEqual({ status: "accepted" })
    await new Promise((resolve) => setImmediate(resolve))
    expect(getAllRecipes).toHaveBeenCalledTimes(1)
  })
})
