import express from 'express';
import UserModel from '../models/user.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

// 1. تسجيل مستخدم جديد (Register)
router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const user = await UserModel.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "Email already exists" });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            username,
            email,
            password: hashedPassword,
        });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Registration Error', error });
    }
});

// 2. تسجيل الدخول (Login)
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "No user exists with this email" });
        }
        
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(400).json({ message: "Incorrect password" });
        }

        // استخدام المفتاح السري من ملف الـ .env
       // عند عمل Login ناجح
const token = jwt.sign(
  { id: user._id, username: user.username, email: user.email }, 
  "12345", 
  { expiresIn: "1d" }
);

       res.status(200).json({ 
    token: token, 
    user: { 
        username: user.username, 
        email: user.email, 
        _id: user._id 
    } 
});
       
    } catch (error) {
         res.status(500).json({ message: 'Login Error', error });
    }
});

// 3. جلب بيانات المستخدم لصفحة الـ Profile
// الرابط هيكون: http://localhost:3001/api/auth/user-info
router.get("/user-info", async (req, res) => {
    const token = req.headers.authorization;
    
    if (!token) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try {
        // فك تشفير التوكن للحصول على الـ ID
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // جلب بيانات المستخدم بدون الباسورد لأمان أكتر
        const user = await UserModel.findById(decoded.id).select("-password");
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
});

export { router as authRouter };