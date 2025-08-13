import cron from 'node-cron';
import { exec } from 'child_process';
import CronJob from '../models/CronJob.js';
import { io } from './socket.js';

const activeJobs = new Map();

export const startScheduler = async () => {
  const jobs = await CronJob.find({ isActive: true });
  jobs.forEach(job => scheduleJob(job));
};

export const scheduleJob = (job) => {
  const task = cron.schedule(job.schedule, () => {
    exec(job.command, async (error, stdout, stderr) => {
      const output = error ? error.message : stdout || stderr;
      await CronJob.findByIdAndUpdate(job._id, { 
        lastRun: new Date(), 
        output 
      });
      io.emit('job_update', { jobId: job._id, output });
    });
  });
  activeJobs.set(job._id.toString(), task);
};

export const stopJob = (jobId) => {
  const task = activeJobs.get(jobId.toString());
  if (task) {
    task.stop();
    activeJobs.delete(jobId.toString());
  }
};