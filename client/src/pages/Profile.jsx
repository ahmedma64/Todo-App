import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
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

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    // دالة الاستدعاء والربط بين الإيميل والبيانات الثابتة
    const usersData = {
        "ahmed99@gmail.com": { name: "Ahmed User", id: "ID-99" },
        "ahmedmahmoud444@gmail.com": { name: "Ahmed Mahmoud", id: "ID-444" },
        "ahmedmhhmoud88@gmail.com": { name: "Ahmed Mahmoud (Pro)", id: "ID-88" }
    };

    useEffect(() => {
        // استدعاء البيانات من localStorage
        const storedData = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (!token) {
            navigate('/login');
            return;
        }

        if (storedData) {
            try {
                const parsed = JSON.parse(storedData);
                const email = parsed?.email;

                // الربط: لو الإيميل موجود في القائمة، اعرض بياناته
                if (email && usersData[email]) {
                    setUser({ ...usersData[email], email: email });
                } else {
                    // لو دخل بإيميل تاني خالص (NotFound)
                    navigate('/not-found');
                }
            } catch (e) {
                console.error("Error parsing user data");
                navigate('/not-found');
            }
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    // منع ظهور الصفحة فاضية لحظة التحميل
    if (!user) return null;

    return (
        <div style={s.page}>
            <div style={s.card}>
                <div style={s.avatar}>{user.name.charAt(0)}</div>
                <h2 style={{color: 'white', marginBottom: '10px'}}>User Profile</h2>
                
                <div style={s.infoBox}>
                    <div style={s.field}>
                        <label style={s.label}>Username</label>
                        <div style={s.value}>{user.name}</div>
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Email Address</label>
                        <div style={s.value}>{user.email}</div>
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Student ID</label>
                        <div style={s.valueCode}>{user.id}</div>
                    </div>
                </div>

                <div style={s.footer}>
                    <button onClick={() => navigate('/')} style={s.btnHome}>Back</button>
                    <button onClick={handleLogout} style={s.btnLogout}>Logout</button>
                </div>
            </div>
        </div>
    );
};

// التنسيقات الأصلية (Dark Theme)
const s = {
    page: { backgroundColor: '#0f172a', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    card: { background: '#1e293b', padding: '30px', borderRadius: '20px', width: '350px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' },
    avatar: { width: '70px', height: '70px', background: '#3b82f6', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '30px', color: 'white', margin: '0 auto 20px', fontWeight: 'bold' },
    infoBox: { background: '#334155', borderRadius: '12px', padding: '20px', textAlign: 'left', marginBottom: '20px' },
    field: { marginBottom: '15px' },
    label: { color: '#94a3b8', fontSize: '11px', textTransform: 'uppercase', marginBottom: '5px', display: 'block' },
    value: { color: 'white', fontSize: '16px' },
    valueCode: { color: '#60a5fa', fontFamily: 'monospace', fontSize: '14px' },
    footer: { display: 'flex', gap: '10px' },
    btnHome: { flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: 'white', cursor: 'pointer' },
    btnLogout: { flex: 1, padding: '12px', borderRadius: '8px', border: 'none', background: '#3b82f6', color: 'white', fontWeight: 'bold', cursor: 'pointer' }
};

export default Profile;