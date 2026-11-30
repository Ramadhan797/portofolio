import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const server = join(dist, "server");
const manifest = join(root, ".openai", "hosting.json");
const hosting = JSON.parse(readFileSync(manifest, "utf8"));
if (!hosting.project_id) throw new Error("Missing Sites project_id");

const env = {
  ...process.env,
  DATABASE_URL: "",
  NEXT_TELEMETRY_DISABLED: "1",
  WRANGLER_SEND_METRICS: "false",
};

function run(script, args) {
  const result = spawnSync(process.execPath, [join(root, "node_modules", script), ...args], {
    cwd: root,
    env,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("@opennextjs/cloudflare/dist/cli/index.js", ["build"]);
rmSync(dist, { recursive: true, force: true });
mkdirSync(server, { recursive: true });
run("wrangler/bin/wrangler.js", ["deploy", "--dry-run", "--outdir", server]);
renameSync(join(server, "worker.js"), join(server, "index.js"));
rmSync(join(server, "worker.js.map"), { force: true });
rmSync(join(server, "README.md"), { force: true });

cpSync(join(root, ".open-next", "assets"), join(dist, "client"), { recursive: true });
mkdirSync(join(dist, ".openai"), { recursive: true });
cpSync(manifest, join(dist, ".openai", "hosting.json"));
cpSync(join(root, "drizzle"), join(dist, ".openai", "drizzle"), { recursive: true });
writeFileSync(join(server, "wrangler.json"), JSON.stringify({
  name: "portfolio-fullstack",
  main: "index.js",
  compatibility_date: "2026-06-01",
  compatibility_flags: ["nodejs_compat"],
  assets: { directory: "../client", binding: "ASSETS" },
}, null, 2) + "\n");
