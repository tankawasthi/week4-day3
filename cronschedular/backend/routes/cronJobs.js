import express from 'express';
import CronJob from '../models/CronJob.js';
import { scheduleJob, stopJob } from '../services/cronService.js';

const router = express.Router();

// Create
router.post('/', async (req, res) => {
  try {
    const { schedule, command } = req.body;
    if (!schedule || !command) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const newJob = new CronJob({ schedule, command });
    await newJob.save();
    scheduleJob(newJob);
    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read
router.get('/', async (req, res) => {
  try {
    const jobs = await CronJob.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.patch('/:id', async (req, res) => {
  try {
    const job = await CronJob.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    job.isActive = req.body.isActive ?? job.isActive;
    await job.save();

    if (job.isActive) scheduleJob(job);
    else stopJob(job._id);

    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const job = await CronJob.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    stopJob(job._id);
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;