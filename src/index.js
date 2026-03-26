// src/index.js
require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route kiểm tra server
app.get('/', (req, res) => {
  res.send('🚀 YoloHome Backend is running!');
});

// API lấy danh sách thiết bị
app.get('/api/devices', async (req, res) => {
  try {
    const devices = await prisma.device.findMany();
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: "Lỗi kết nối Database" });
  }
});

app.listen(PORT, () => {
  console.log(`[Server]: Đang chạy tại http://localhost:${PORT}`);
});