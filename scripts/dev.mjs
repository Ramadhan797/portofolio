import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const executable = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
const args = process.argv.slice(2)
  .filter((argument) => argument !== "--strictPort")
  .map((argument) => argument.replace(/^--host(?==|$)/, "--hostname"));

const server = spawn(process.execPath, [executable, "dev", ...args], { stdio: "inherit" });
server.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
server.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.kill(signal));
}
