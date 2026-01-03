import cron from 'node-cron';
import { runAgent } from './runAgent';

console.log("Agent scheduled (every 15 min)...");
cron.schedule('*/15 * * * *', async () => {
  console.log("Running pipeline...");
  await runAgent();
});