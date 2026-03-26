// src/index.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.json({
        message: "YoloHome Backend đã sẵn sàng!",
        status: "Online",
        author: "Nhóm 5 - Đồ án đa ngành"
    });
});

app.listen(PORT, () => {
    console.log(`
    *****************************************
    * YOLOHOME BACKEND IS RUNNING!        *
    * Địa chỉ: http://localhost:${PORT}      *
    *****************************************
    `);
});