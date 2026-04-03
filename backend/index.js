const express = require('express');
const cors = require('cors'); // DÒNG MỚI THÊM 1
const app = express();

app.use(cors()); // DÒNG MỚI THÊM 2: Mở cửa cho mọi origin đi qua

// Lấy biến PORT từ file docker-compose.yml
const port = process.env.PORT || 3000;

// Yêu cầu 3: Endpoint /health
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// Yêu cầu 3: Endpoint /about
app.get('/about', (req, res) => {
    res.json({
        fullName: "Nguyen Huu Tinh", // Bạn có thể ghi lại họ tên đầy đủ nhé
        studentId: "2251220020",
        className: "22CT1"
    });
});

app.listen(port, () => {
    console.log(`Backend API đang chạy ở port ${port}`);
});