import { describe, it, expect, beforeEach, afterEach } from "vitest"
import Fastify, { type FastifyInstance } from "fastify"
import type { AddressInfo } from "node:net"
import { runInNewContext } from "node:vm"
import { uiRoutes } from "../src/routes/ui.js"

let app: FastifyInstance
let baseUrl: string

beforeEach(async () => {
  app = Fastify({ logger: false })
  await app.register(uiRoutes)
  await app.listen({ port: 0, host: "127.0.0.1" })
  const { port } = app.server.address() as AddressInfo
  baseUrl = `http://127.0.0.1:${port}`
})

afterEach(async () => {
  await app.close()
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
  const html = await (await fetch(`${baseUrl}/estimator/backfill`)).text()
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1]
  expect(script).toBeDefined()

  const elements: Record<string, FakeElement> = {
    "backfill-btn": fakeElement(),
    status: fakeElement(),
  }
  const calls: Array<{ url: string; init: { method?: string } | undefined }> = []
  let settle!: { resolve: (res: { status: number }) => void; reject: (err: Error) => void }
  const timers: Array<() => void> = []

  runInNewContext(script!, {
    document: { getElementById: (id: string) => elements[id] ?? null },
    fetch: (url: string, init?: { method?: string }) => {
      calls.push({ url, init })
      return new Promise<{ status: number }>((resolve, reject) => {
        settle = { resolve, reject }
      })
    },
    setTimeout: (fn: () => void) => {
      timers.push(fn)
    },
  })

  const btn = elements["backfill-btn"]!
  const status = elements.status!
  const click = () => btn.listeners.click?.forEach((fn) => fn())
  const flush = () => new Promise((r) => setImmediate(r))

  return { btn, status, calls, click, flush, timers, settle: () => settle }
}

describe("backfill UI route", () => {
  it("serves the HTML page", async () => {
    const res = await fetch(`${baseUrl}/estimator/backfill`)

    expect(res.status).toBe(200)
    expect(res.headers.get("content-type")).toContain("text/html")
    expect(res.headers.get("cache-control")).toContain("no-store")

    const html = await res.text()
    expect(html).toContain("Backfill / run once")
  })

  it("clicking the button sends exactly one POST /backfill while a request is in flight", async () => {
    const page = await loadPage()

    page.click()
    page.click()

    expect(page.calls).toHaveLength(1)
    expect(page.calls[0]!.url).toBe("/backfill")
    expect(page.calls[0]!.init?.method).toBe("POST")
    expect(page.btn.disabled).toBe(true)
  })

  it("reports acceptance on 202 and re-enables the button afterwards", async () => {
    const page = await loadPage()

    page.click()
    page.settle().resolve({ status: 202 })
    await page.flush()

    expect(page.status.textContent).toMatch(/accepted/i)
    expect(page.btn.disabled).toBe(true)
    page.timers.forEach((fn) => fn())
    expect(page.btn.disabled).toBe(false)

    page.click()
    expect(page.calls).toHaveLength(2)
  })

  it("reports failure with the HTTP status on a non-202 response", async () => {
    const page = await loadPage()

    page.click()
    page.settle().resolve({ status: 500 })
    await page.flush()

    expect(page.status.textContent).toMatch(/failed/i)
    expect(page.status.textContent).toContain("500")
    expect(page.status.textContent).not.toMatch(/accepted/i)
  })

  it("reports failure when the request errors", async () => {
    const page = await loadPage()

    page.click()
    page.settle().reject(new Error("network down"))
    await page.flush()

    expect(page.status.textContent).toMatch(/failed/i)
  })
})
