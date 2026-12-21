import { proxyActivities, workflowInfo } from "@temporalio/workflow";

const { saveEnquiry, sendAdmissionsNotification } = proxyActivities({
  startToCloseTimeout: "1 minute",
  retry: {
    initialInterval: "1 second",
    backoffCoefficient: 2,
    maximumAttempts: 5,
  },
});

export async function enquiryIntakeWorkflow(enquiry) {
  const reference = workflowInfo().workflowId;
  const saved = await saveEnquiry({
    ...enquiry,
    message: `${enquiry.message || ""} [ref: ${reference}]`.trim(),
  });
  const formLabel = enquiry.formType === "iths_set" ? "ITHS-SET enquiry" : `${enquiry.formType} enquiry`;
  const emailSent = await sendAdmissionsNotification({
    subject: `New ${formLabel}: ${enquiry.name} [ref: ${reference}]`,
    text: [
      `A new ${formLabel} was submitted through the Temporal demo workflow.`,
      "",
      `Reference: ${reference}`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email || "Not provided"}`,
      `Phone: ${enquiry.phone}`,
      `Programme: ${enquiry.programme || "-"}`,
      `Campus: ${enquiry.campus || "-"}`,
      `City: ${enquiry.city || "-"}`,
      `Course level: ${enquiry.level || "-"}`,
      `Message: ${enquiry.message || "-"}`,
    ].join("\n"),
  });
  return { saved, emailSent };
}
