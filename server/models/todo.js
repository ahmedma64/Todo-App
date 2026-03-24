import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    deadline: { 
        type: Date, 
        required: true 
    },
    // التعديل الجوهري هنا: إضافة حقل الحالة
    completed: { 
        type: Boolean, 
        default: false 
    },
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }
}, { timestamps: true }); // أضفنا timestamps عشان نعرف وقت إنشاء المهمة تلقائياً

export default mongoose.model('Todo', todoSchema);