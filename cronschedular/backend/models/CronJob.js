import mongoose from 'mongoose';

const cronJobSchema = new mongoose.Schema({
  schedule: { type: String, required: true },
  command: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  lastRun: { type: Date },
  output: { type: String }
}, { timestamps: true });

export default mongoose.model('CronJob', cronJobSchema);