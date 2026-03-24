import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 1. استيراد useNavigate للتحويل

const Register = () => {
  const navigate = useNavigate(); // 2. تعريف محرك التنقل

  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setUserData({...userData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      
      if(response.ok){
        // 3. نجاح التسجيل -> الانتقال السلس لصفحة الدخول
        console.log("Registered successfully:", data.message);
        // يمكنك إبقاء Alert أو حذفها
        alert("🚨 Success: Registered successfully! You can login now."); 
        navigate("/login"); 
      } else {
        // فشل التسجيل (مثلاً الإيميل موجود)
        alert("❌ Error: " + (data.message || "Something went wrong"));
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("⚠️ Could not connect to the server. Is it running on port 3001?");
    }
  };

  return (
    // 4. تطبيق تنسيقات CSS (لضمان ظهور الخانات فوق الخلفية السوداء)
    <div style={{ backgroundColor: '#1a1a1a', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
      <form onSubmit={handleSubmit} style={{ background: '#2d2d2d', padding: '40px', borderRadius: '8px', width: '300px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>Register 🚀</h2>
        
        <input 
          type="text" 
          placeholder='username' 
          name='username' 
          value={userData.username} 
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#3d3d3d', color: 'white' }} 
        />
        
        <input 
          type="email" 
          placeholder='email' 
          name='email' 
          value={userData.email} 
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#3d3d3d', color: 'white' }} 
        />
        
        <input 
          type="password" 
          placeholder='password' 
          name='password' 
          value={userData.password} 
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#3d3d3d', color: 'white' }} 
        />
        
        <button type='submit' style={{ width: '100%', padding: '10px', backgroundColor: '#646cff', border: 'none', borderRadius: '4px', color: 'white', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
          Register
        </button>
        
        <p style={{ marginTop: '20px', fontSize: '14px' }}>
          Already have an account? <Link to='/login' style={{ color: '#646cff', textDecoration: 'none' }}>Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;