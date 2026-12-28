import { describe, expect, it, vi } from "vitest";

// Images and messages have uuid ids, and Postgres fails the whole query on a
// malformed one. A mistyped id must read as "not found" without a query.
const getDb = vi.hoisted(() =>
  vi.fn(() => {
    throw new Error("Failed query");
  }),
);

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({
  unstable_cache: <T>(fn: T) => fn,
}));
vi.mock("@/lib/db", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/db")>()),
  getDb,
}));

const { getMedia } = await import("@/lib/cms/admin");
const { deleteLead, getLead, setLeadStatus } = await import("@/lib/cms/leads");
const { isUuid } = await import("@/lib/db/uuid");

describe("record ids", () => {
  it("recognizes uuids", () => {
    expect(isUuid("c31244b2-f70f-45f6-a39a-e15052710874")).toBe(true);
    expect(isUuid("C31244B2-F70F-45F6-A39A-E15052710874")).toBe(true);
    for (const id of ["", "not-an-id", "c31244b2-f70f-45f6-a39a-e1505271087"]) {
      expect(isUuid(id)).toBe(false);
    }
  });

  it("treats a malformed id as not found, without a query", async () => {
    expect(await getMedia("not-an-id")).toBeUndefined();
    expect(await getLead("not-an-id")).toBeUndefined();
    expect(await setLeadStatus("not-an-id", "read")).toBe(false);
    expect(await deleteLead("not-an-id")).toBe(false);
    expect(getDb).not.toHaveBeenCalled();
  });

  it("still queries for a well-formed id", async () => {
    await expect(
      getMedia("c31244b2-f70f-45f6-a39a-e15052710874"),
    ).rejects.toThrow("Failed query");
  });
});
