import 'dotenv/config'; // 1. تحميل ملف الـ .env أول شيء
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

// استيراد الروترات (تأكد من وجود .js في الآخر)
import { authRouter } from './routes/auth.js'; 
import todoRouter from './routes/todo.js'; 

const app = express();

// 2. تفعيل الـ Middleware الأساسية
app.use(cors()); // السماح لـ React (المنفذ 3000) بالاتصال بالسيرفر
app.use(express.json()); // ضروري جداً لقراءة البيانات المرسلة من addTask

// 3. كشاف الأخطاء (Middleware بسيطة لمراقبة الطلبات في الـ CMD)
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} request to: ${req.url}`);
    next();
});

// 4. ربط المسارات (Routes)
app.use("/api/auth", authRouter);
app.use("/api/todo", todoRouter);

// 5. الاتصال بقاعدة البيانات وتشغيل السيرفر
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB Atlas");
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err);
    });