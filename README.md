# 🚀 Sensor-Core: IoT Big Data Management Suite

A high-performance Desktop Application built with **Electron**, **Express**, and **MongoDB Atlas** for managing and visualizing time-series IoT sensor data.

## 🛠️ Tech Stack
- **Database:** MongoDB Atlas (NoSQL Document Store)
- **Backend:** Node.js / Express (REST API)
- **Frontend:** Electron.js (Desktop Environment)
- **Analytics:** Chart.js (Big Data Visualization)

## 🌟 Features
- **Admin Interface:** Register new sensor hardware directly into the cloud database.
- **Client Dashboard:** Real-time multi-line time-series analysis of sensor telemetry.
- **Big Data Architecture:** Leverages MongoDB's flexible schema for historical data "bucketing".

## 🚦 Getting Started
1. Run `npm install` in both `/server` and `/desktop-app`.
2. Configure your `.env` with your MongoDB URI.
3. Start the server: `node server/server.js`.
4. Launch the app: `npm start` (inside desktop-app).
