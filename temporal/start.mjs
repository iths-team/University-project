import { randomUUID } from "node:crypto";
import { Client, Connection } from "@temporalio/client";
import { loadClientConnectConfig } from "@temporalio/envconfig";

const taskQueue = "enquiry-intake";
const { connectionOptions, namespace } = loadClientConnectConfig();
const client = new Client({
  connection: await Connection.connect(connectionOptions),
  namespace,
});

// Demo enquiry. temporal:start runs the real activities, so this saves a real
// row in Supabase and sends a real admissions email.
const enquiry = {
  formType: "contact",
  name: "Temporal Demo Enquiry",
  phone: "9999999999",
  email: "demo@example.com",
  programme: "Clinical Embryology & ART",
  campus: "Mohali",
  city: "Mohali",
  level: "M.Sc",
  topic: "temporal-demo",
  message: "Demo enquiry started by npm run temporal:start.",
  role: "Student",
  age: 21,
  consent: true,
  whatsappConsent: false,
  guardianConsent: false,
};

const result = await client.workflow.execute("enquiryIntakeWorkflow", {
  taskQueue,
  workflowId: `enquiry-intake-${randomUUID()}`,
  args: [enquiry],
});
console.log("Workflow result:", JSON.stringify(result, null, 2));
