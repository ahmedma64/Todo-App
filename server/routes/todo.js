import express from 'express';
import Todo from '../models/Todo.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

// جلب المهام
router.get("/", verifyToken, async (req, res) => {
    try {
        const todos = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.status(200).json(todos);
    } catch (err) {
        res.status(500).json({ message: "Error", error: err });
    }
});

// إضافة مهمة
router.post("/", verifyToken, async (req, res) => {
    try {
        const newTodo = new Todo({
            title: req.body.title,
            deadline: req.body.deadline,
            userId: req.userId 
        });
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});

// تحديث الحالة (الحل الجوهري لمشكلة الـ 404)
// تحديث حالة المهمة (Backend)
router.put('/:id', verifyToken, async (req, res) => {
    try {
        // التأكد من استقبال القيمة الجديدة من الطلب
        const { completed } = req.body; 

        const updatedTodo = await Todo.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId }, 
            { completed: completed }, 
            { new: true } // إرجاع المهمة بعد التعديل
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ message: "Update Error", error: err.message });
    }
});

// حذف مهمة
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const deletedTodo = await Todo.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!deletedTodo) return res.status(404).json({ message: "Not found" });
        res.status(200).json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Error", error: err });
    }
});

export default router;