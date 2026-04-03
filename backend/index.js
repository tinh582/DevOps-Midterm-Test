const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); // Khai báo thư viện

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;

// KHỞI TẠO BIẾN POOL Ở ĐÂY - CHÍNH LÀ PHẦN BỊ THIẾU
const pool = new Pool({
    connectionString: process.env.DB_URL
});

// Tự động tạo bảng nếu chưa có
pool.query(`
    CREATE TABLE IF NOT EXISTS student_info (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(100),
        student_id VARCHAR(50),
        class_name VARCHAR(50)
    );
`).catch(err => console.error("Lỗi tạo bảng:", err));

app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

app.post('/about', async (req, res) => {
    const { full_name, student_id, class_name } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO student_info (full_name, student_id, class_name) VALUES ($1, $2, $3) RETURNING *',
            [full_name, student_id, class_name]
        );
        res.json({ message: "Đã lưu thành công vào PostgreSQL!", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/about', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM student_info ORDER BY id DESC LIMIT 1');
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.json({ message: "DB trống! Hãy dùng tính năng Thêm thông tin (POST) trước." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Backend API đang chạy ở port ${port}`);
});