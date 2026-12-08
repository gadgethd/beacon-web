import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("uses the shared UK Mesh text token for dim companion labels", async () => {
  vi.stubEnv("MODE", "companion");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  const { DEFAULT_THEME_ID, loadThemes } = await import("../../src/lib/themes");
  const theme = (await loadThemes()).find((entry) => entry.id === DEFAULT_THEME_ID);
  expect(DEFAULT_THEME_ID).toBe("ukmesh");
  expect(theme?.vars["--palette-text-dim"]).toBe("var(--ukmesh-muted)");
});
