import { TestWorkflowEnvironment } from "@temporalio/testing";

const env = await TestWorkflowEnvironment.createLocal({
  server: {
    port: 7233,
    ui: true,
    executable: { type: "cached-download", version: "v1.10.1" },
    startupTimeout: "1 minute",
  },
});

console.log("Temporal development server is running.");
console.log("Temporal Web UI: http://localhost:8233");

const keepAlive = setInterval(() => {}, 60000);

async function shutdown() {
  clearInterval(keepAlive);
  await env.teardown();
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
