import { Worker } from "bullmq";
import { createRedisConnection } from "./redis.js";
import { processJob } from "./processor.js";

const QUEUE_NAME = "obrika-jobs";

async function main(): Promise<void> {
  console.info("🔧 Worker starting...");

  const connection = createRedisConnection();

  const worker = new Worker(
    QUEUE_NAME,
    async (job) => {
      console.info(`Processing job ${job.id}: ${job.name}`);
      return processJob(job);
    },
    { connection }
  );

  worker.on("completed", (job) => {
    console.info(`Job ${job.id} completed successfully`);
  });

  worker.on("failed", (job, error) => {
    console.error(`Job ${job?.id} failed:`, error);
  });

  console.info(`✅ Worker listening on queue: ${QUEUE_NAME}`);

  process.on("SIGTERM", async () => {
    console.info("Shutting down worker...");
    await worker.close();
    await connection.quit();
    process.exit(0);
  });
}

main().catch((error) => {
  console.error("Failed to start worker:", error);
  process.exit(1);
});
