import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { TestWorkflowEnvironment } from "@temporalio/testing";
import { Worker } from "@temporalio/worker";

const workflowsPath = fileURLToPath(new URL("./workflows.mjs", import.meta.url));

test("enquiry intake workflow completes after one retried failure", async () => {
  const env = await TestWorkflowEnvironment.createLocal({
    server: {
      executable: { type: "cached-download", version: "v1.10.1" },
      startupTimeout: "1 minute",
    },
  });

  let saveCalls = 0;
  let emailCalls = 0;
  const activities = {
    saveEnquiry: async () => {
      saveCalls += 1;
      return { saved: true };
    },
    sendAdmissionsNotification: async () => {
      emailCalls += 1;
      if (emailCalls === 1) {
        throw new Error("Simulated SMTP timeout");
      }
      return { sent: true };
    },
  };

  try {
    const worker = await Worker.create({
      connection: env.nativeConnection,
      taskQueue: "enquiry-intake",
      workflowsPath,
      activities,
    });
    const result = await worker.runUntil(
      env.client.workflow.execute("enquiryIntakeWorkflow", {
        taskQueue: "enquiry-intake",
        workflowId: `enquiry-check-${Date.now()}`,
        args: [{
          formType: "contact",
          name: "Test Student",
          phone: "9999999999",
          email: "test@example.com",
          programme: "Clinical Embryology & ART",
          campus: "Mohali",
          message: "Temporal test enquiry.",
        }],
      }),
    );

    assert.deepEqual(result, { saved: { saved: true }, emailSent: { sent: true } });
    assert.equal(saveCalls, 1);
    assert.equal(emailCalls, 2);
  } finally {
    await env.teardown();
  }
});
