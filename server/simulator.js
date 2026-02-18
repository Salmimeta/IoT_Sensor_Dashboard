import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'node:dns/promises';
import Sensor from './models/Sensor.js';

// The same DNS fix we used before
dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();

const simulateData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("📡 LIVE SIMULATOR STARTED...");

        // Every 3 seconds, update a random sensor
        setInterval(async () => {
            const randomValue = Math.floor(Math.random() * 45); // Random temp/value
            const sensorIndex = Math.floor(Math.random() * 10) + 1;
            const sensorName = `Sensor-${sensorIndex}`;

            await Sensor.findOneAndUpdate(
                { name: sensorName },
                { 
                    $set: { lastReading: randomValue },
                    $push: { history: { value: randomValue, time: new Date() } }
                }
            );

            console.log(`✅ Updated ${sensorName} to ${randomValue}°`);
        }, 30000);

    } catch (err) {
        console.error("Simulation error:", err);
    }
};

simulateData();