const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware (Cấu hình xử lý dữ liệu gửi lên)
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// API (Đường dẫn kiểm tra)
app.get('/hello', (req, res) => {
    res.json({ message: 'Hello from server!' });
});
app.use('/api/admin', require('./api/admin.js'));
app.use('/api/customer', require('./api/customer.js'));
// Start server (Khởi động máy chủ)
// LƯU Ý: Đoạn này đã được sửa lỗi mũi tên () => {}
app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});
