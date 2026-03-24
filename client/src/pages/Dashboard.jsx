import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// 1. استيراد الرابط من الملف اللي عملناه
import { API_BASE_URL } from '../config'; 

// 2. داخل الدالة (fetch)
const res = await fetch(`${API_BASE_URL}/todo`, {
  method: "GET", // أو POST حسب الصفحة
  headers: { 
    'Authorization': `Bearer ${token}`, // مهم جداً عشان الـ Login
    'Content-Type': 'application/json'
  }
});



const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
    const [userName, setUserName] = useState("User");

    const namesData = {
        "ahmed99@gmail.com": "Ahmed User",
        "ahmedmahmoud444@gmail.com": "Ahmed Mahmoud",
        "ahmedmhhmoud88@gmail.com": "Ahmed Mahmoud (Pro)"
    };

    useEffect(() => {
        // --- 1. تحديث الاسم بناءً على اللوجن ---
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser && namesData[storedUser.email]) {
            setUserName(namesData[storedUser.email]);
        }

        // --- 2. دالة التحديث (بتقرأ أحدث بيانات من الـ localStorage) ---
        const updateDashboardAndAlerts = () => {
            const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
            const now = new Date();

            // أ- حساب الأرقام (تأكدنا إن الـ completed بتتحسب صح)
            const completedCount = savedTasks.filter(t => t.completed === true).length;
            const totalTasks = savedTasks.length;

            setStats({
                total: totalTasks,
                completed: completedCount,
                pending: totalTasks - completedCount
            });

            // ب- منطق التنبيه الصوتي
            savedTasks.forEach((task, index) => {
                if (!task.date) return; // تخطي المهام اللي ملهاش موعد
                
                const taskTime = new Date(task.date);

                if (
                    !task.completed && 
                    !task.notified && 
                    taskTime.getHours() === now.getHours() && 
                    taskTime.getMinutes() === now.getMinutes()
                ) {
                    const audio = new Audio('/notification.mp3');
                    audio.play().catch(err => console.log("Audio play error:", err));

                    alert(`⏰ Reminder: It's time for "${task.title}"!`);

                    // تحديث حالة التنبيه فقط في النسخة الحالية
                    const updatedTasks = [...savedTasks];
                    updatedTasks[index].notified = true;
                    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
                }
            });
        };
        

        // تشغيل التحديث فوراً عند الدخول للصفحة
        updateDashboardAndAlerts();

        // فحص التنبيهات كل دقيقة
        const interval = setInterval(updateDashboardAndAlerts, 60000);

        return () => clearInterval(interval);
    }, []); // ستعمل في كل مرة يتم فيها عرض المكون (Navigate)

    return (
        <div style={s.page}>
            <div style={s.container}>
                <header style={s.header}>
                    <h1 style={s.welcome}>Welcome back, {userName}! 👋</h1>
                    <p style={s.subText}>Here's what's happening with your tasks today.</p>
                </header>

                <div style={s.statsGrid}>
                    {/* كارت الإجمالي */}
                    <div style={{...s.card, borderLeft: '5px solid #3b82f6'}}>
                        <span style={s.cardLabel}>Total Tasks</span>
                        <h2 style={s.cardValue}>{stats.total}</h2>
                    </div>
                    {/* كارت المكتمل - اللون الأخضر */}
                    <div style={{...s.card, borderLeft: '5px solid #10b981'}}>
                        <span style={s.cardLabel}>Completed</span>
                        <h2 style={s.cardValue}>{stats.completed}</h2>
                    </div>
                    {/* كارت المعلق - اللون البرتقالي */}
                    <div style={{...s.card, borderLeft: '5px solid #f59e0b'}}>
                        <span style={s.cardLabel}>Pending</span>
                        <h2 style={s.cardValue}>{stats.pending}</h2>
                    </div>
                </div>

                <div style={s.actions}>
                    {/* زرار العودة للمهام */}
                    <button onClick={() => navigate('/home')} style={s.btnPrimary}>Go to Tasks List</button>
                    <button onClick={() => navigate('/profile')} style={s.btnSecondary}>View My Profile</button>
                </div>
            </div>
        </div>
    );
};

const s = {
    page: { backgroundColor: '#0f172a', minHeight: '100vh', padding: '40px', color: 'white' },
    container: { maxWidth: '900px', margin: '0 auto' },
    header: { marginBottom: '40px' },
    welcome: { fontSize: '28px', marginBottom: '10px' },
    subText: { color: '#94a3b8' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' },
    card: { background: '#1e293b', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' },
    cardLabel: { color: '#94a3b8', fontSize: '14px', display: 'block', marginBottom: '10px' },
    cardValue: { fontSize: '32px', fontWeight: 'bold' },
    actions: { display: 'flex', gap: '15px' },
    btnPrimary: { padding: '12px 25px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
    btnSecondary: { padding: '12px 25px', background: 'transparent', border: '1px solid #334155', borderRadius: '8px', color: 'white', cursor: 'pointer' }
};

export default Dashboard;