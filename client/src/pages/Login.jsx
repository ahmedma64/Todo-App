import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3001/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                // --- خاصية الربط مع NotFound ---
                const allowedEmails = [
                    "ahmed99@gmail.com",
                    "ahmedmahmoud444@gmail.com",
                    "ahmedmhhmoud88@gmail.com"
                ];

                if (!allowedEmails.includes(email.toLowerCase())) {
                    // لو الإيميل مش في القائمة، ارميه على صفحة الـ NotFound
                    navigate("/not-found"); 
                    return; // وقف تنفيذ الكود هنا
                }
                // ------------------------------

                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify({ email: email })); // حفظ الإيميل لاستدعائه في البروفايل
              window.location.href = "/dashboard";
            } else {
                alert(data.message || "Login failed");
            }
        } catch (err) {
            console.error("Error:", err);
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h2 style={{color: 'white', textAlign: 'center'}}>Login</h2>
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} // تحديث الـ State
                    style={styles.input} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} // تحديث الـ State
                    style={styles.input} 
                    required 
                />
                <button type="submit" style={styles.button}>Sign In</button>
            </form>
        </div>
    );
};

const styles = {
    container: { backgroundColor: '#0f172a', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    form: { background: '#1e293b', padding: '30px', borderRadius: '15px', width: '300px' },
    input: { width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '5px', border: 'none' },
    button: { width: '100%', padding: '10px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default Login;