import { describe, expect, test } from "bun:test"
import { createRoot } from "solid-js"
import { createTitlebarRightSlot } from "./right-slot"

describe("titlebar right slot", () => {
  test("selects the latest owner and restores the previous owner after overlap", () => {
    createRoot((dispose) => {
      const slot = createTitlebarRightSlot()
      const unregisterCommitted = slot.register(() => "committed route")
      expect(slot.current()?.render()).toBe("committed route")

      const unregisterShadow = slot.register(() => "shadow route")
      expect(slot.current()?.render()).toBe("shadow route")

      unregisterShadow()
      expect(slot.current()?.render()).toBe("committed route")

      unregisterCommitted()
      expect(slot.current()).toBeUndefined()
      dispose()
    })
  })
})
