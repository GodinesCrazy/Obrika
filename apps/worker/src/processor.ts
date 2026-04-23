import type { Job } from "bullmq";

export async function processJob(job: Job): Promise<unknown> {
  switch (job.name) {
    case "send-notification":
      return processNotification(job.data);
    case "process-payment":
      return processPayment(job.data);
    case "generate-report":
      return generateReport(job.data);
    default:
      console.warn(`Unknown job type: ${job.name}`);
      return { skipped: true };
  }
}

async function processNotification(data: unknown): Promise<unknown> {
  console.info("Processing notification:", data);
  return { success: true, type: "notification" };
}

async function processPayment(data: unknown): Promise<unknown> {
  console.info("Processing payment:", data);
  return { success: true, type: "payment" };
}

async function generateReport(data: unknown): Promise<unknown> {
  console.info("Generating report:", data);
  return { success: true, type: "report" };
}
