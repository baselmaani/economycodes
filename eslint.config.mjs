import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const FONT_IMPORTS = ["next/font/google", "next/font/local"].map((name) => ({
  name,
  message: "Use the fonts declared in @/lib/fonts.",
}));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // One declaration per font: the public and admin layouts share a
    // stylesheet chunk, so a second declaration with other options leaks
    // its @font-face rules into every page.
    files: ["**/*.{ts,tsx}"],
    ignores: ["lib/fonts.ts"],
    rules: { "no-restricted-imports": ["error", { paths: FONT_IMPORTS }] },
  },
  {
    // Public pages use the server-rendered icons; lucide-react renders each
    // icon through a client component. The dashboard may keep using it.
    // (Flat config replaces rule options per file, so this block repeats
    // the font restriction.)
    files: ["app/**", "components/**", "lib/**", "content/**"],
    ignores: [
      "app/admin/**",
      "components/admin/**",
      "components/icons/**",
      "lib/fonts.ts",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "lucide-react",
              message:
                "Import icons from @/components/icons/lucide (add new ones there).",
            },
            ...FONT_IMPORTS,
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
