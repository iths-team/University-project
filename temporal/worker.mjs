import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { NativeConnection, Worker } from "@temporalio/worker";
import { loadClientConnectConfig } from "@temporalio/envconfig";
import * as activities from "./activities.mjs";

// The activities use the same env vars as the Next.js routes, kept in .env.local.
if (typeof process.loadEnvFile === "function" && existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

const taskQueue = "enquiry-intake";
const workflowsPath = fileURLToPath(new URL("./workflows.mjs", import.meta.url));
const { connectionOptions, namespace } = loadClientConnectConfig();

const worker = await Worker.create({
  connection: await NativeConnection.connect(connectionOptions),
  namespace,
  taskQueue,
  workflowsPath,
  activities,
});
await worker.run();
