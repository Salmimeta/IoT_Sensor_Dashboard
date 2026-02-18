import dns from 'node:dns/promises';
dns.setServers(['8.8.8.8', '1.1.1.1']); // This bypasses the ECONNREFUSED error

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Sensor from './models/Sensor.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected for seeding...");

        // Clear old data so we start fresh
        await Sensor.deleteMany({});

        const sensors = [];
        const locations = ['London', 'New York', 'Tokyo', 'Paris', 'Algiers'];
        const types = ['Temperature', 'Humidity', 'CO2'];

        for (let i = 0; i < 10; i++) {
            let history = [];
            // Create 50 data points for each sensor (Big Data simulation)
            for (let j = 0; j < 50; j++) {
                history.push({
                    value: Math.floor(Math.random() * 40),
                    time: new Date(Date.now() - j * 3600000) // 1 hour intervals
                });
            }

            sensors.push({
                name: `Sensor-${i + 1}`,
                type: types[i % 3],
                location: locations[i % 5],
                lastReading: history[0].value,
                history: history
            });
        }

        await Sensor.insertMany(sensors);
        console.log("✅ 500 Data points injected! Your database is now 'Big'.");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();