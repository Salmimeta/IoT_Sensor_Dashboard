import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'node:dns/promises';

// FORCE Google DNS to stop the ECONNREFUSED error
dns.setServers(['8.8.8.8', '1.1.1.1']);

dotenv.config();

// Important: When using "type": "module", you MUST include .js in the file path
import Sensor from './models/Sensor.js'; 

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
    .then(() => console.log('✅ DATABASE CONNECTED!'))
    .catch(err => {
        console.error('❌ CONNECTION FAILED.');
        console.error(err);
    });

app.get('/', (req, res) => res.send('API is Online'));

// Admin: Add Sensor
app.post('/api/sensors', async (req, res) => {
    try {
        const sensor = await Sensor.create(req.body);
        res.status(201).json(sensor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// --- ADD THIS GET ROUTE HERE ---
app.get('/api/sensors', async (req, res) => {
    try {
        const sensors = await Sensor.find(); // This gets everything from MongoDB
        res.json(sensors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log('Server running on port 5000'));