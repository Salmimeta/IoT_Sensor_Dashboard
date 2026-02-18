import mongoose from 'mongoose';

const SensorSchema = new mongoose.Schema({
    name: String,
    type: String, // e.g., "Temperature"
    location: String,
    lastReading: { type: Number, default: 0 },
    history: [{ value: Number, time: { type: Date, default: Date.now } }]
});

// We use 'export default' instead of 'module.exports'
export default mongoose.model('Sensor', SensorSchema);