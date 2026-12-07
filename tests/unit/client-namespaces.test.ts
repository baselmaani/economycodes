import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { CLIENT_NAMESPACES } from "@/i18n/client-messages";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(name) ? [full] : [];
  });
}

describe("client message namespaces", () => {
  // A client component reading a namespace the provider doesn't pass would
  // throw at runtime, so every one it uses must be listed.
  it("cover every useTranslations call in a client component", () => {
    const listed = new Set<string>(CLIENT_NAMESPACES);
    const used = new Map<string, string>();
    for (const file of [...sourceFiles("app"), ...sourceFiles("components")]) {
      const source = readFileSync(file, "utf8");
      if (!/^\s*["']use client["']/.test(source)) continue;
      if (file.startsWith(path.join("app", "admin"))) continue;
      for (const match of source.matchAll(/useTranslations\(([^)]*)\)/g)) {
        const namespace = match[1].trim().replace(/^["']|["']$/g, "");
        expect(
          namespace,
          `${file}: useTranslations needs a namespace`,
        ).not.toBe("");
        used.set(namespace.split(".")[0], file);
      }
    }
    for (const [namespace, file] of used) {
      expect(listed.has(namespace), `${namespace} (${file})`).toBe(true);
    }
  });
});
