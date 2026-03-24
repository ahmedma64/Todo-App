import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [taskDate, setTaskDate] = useState(""); 
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // المسار الأساسي للسيرفر (تأكدي أنه نفس مسار الـ GET)
  const API_URL = "http://44.203.246.62:3001/api/todo";

  // 1. جلب المهام وتحديث الـ Dashboard
  const fetchTodos = async () => {
    if (!token) return;
    try {
      const res = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok) {
        setTodos(data);

        // حفظ في localStorage للـ Dashboard
        const tasksForDashboard = data.map(todo => ({
            title: todo.title,
            date: todo.deadline, 
            completed: todo.completed || false,
            notified: false 
        }));
        localStorage.setItem("tasks", JSON.stringify(tasksForDashboard));
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    if (!token) navigate('/login');
    else fetchTodos();
  }, [token, navigate]);

  // 2. إضافة مهمة جديدة
  const addTask = async (e) => {
    e.preventDefault();
    if (!task.trim() || !taskDate) {
        Swal.fire('Please enter task and date');
        return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ title: task, deadline: taskDate })
      });

      if (res.ok) {
        setTask("");
        setTaskDate("");
        await fetchTodos(); 
        Swal.fire({ icon: 'success', title: 'Task Added!', timer: 1500, showConfirmButton: false });
      }
    } catch (err) {
      console.error("Add Error:", err);
    }
  };

  // 3. تبديل حالة المهمة (التعديل هنا لحل مشكلة الـ 404)
 const toggleComplete = async (id, currentStatus) => {
    try {
      // التأكد من كتابة المسار بشكل صحيح وبدون أخطاء كتابية
      const res = await fetch(`http://44.203.246.62:3001/api/todo/${id}`, {
        method: "PUT",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({ completed: !currentStatus })
      });

      if (res.ok) {
        await fetchTodos(); 
        if (!currentStatus) {
          Swal.fire({ 
            icon: 'success', 
            title: 'Task Completed! ✅', 
            timer: 1500, 
            showConfirmButton: false 
          });
        }
      } else {
        Swal.fire({ icon: 'error', title: 'Update Failed', text: 'Server error occurred.' });
      }
    } catch (err) {
      console.error("Network Error:", err);
    }
  };

  // 4. مسح مهمة
  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        await fetchTodos();
        Swal.fire({ icon: 'info', title: 'Task Deleted', timer: 1000, showConfirmButton: false });
      }
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => navigate('/dashboard')} style={styles.dashboardBtn}>Dashboard 📊</button>
          <button onClick={() => navigate('/profile')} style={styles.navBtn}>Profile 👤</button>
        </div>
        <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} style={styles.logoutBtn}>Logout 🚪</button>
      </div>

      <div style={styles.todoBox}>
        <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>My Tasks 📋</h2>
        
        <form onSubmit={addTask} style={styles.form}>
          <input 
            value={task} onChange={(e) => setTask(e.target.value)} 
            placeholder="What needs to be done?" style={styles.input} 
          />
          <input 
            type="datetime-local" value={taskDate} 
            onChange={(e) => setTaskDate(e.target.value)} style={styles.input} 
          />
          <button type="submit" style={styles.addBtn}>Add Task</button>
        </form>

        <div style={styles.list}>
          {todos.map((todo) => (
            <div key={todo._id} style={styles.taskItem}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  onChange={() => toggleComplete(todo._id, todo.completed)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: '#10b981' }}
                />
                <div style={{ 
                    textDecoration: todo.completed ? 'line-through' : 'none', 
                    opacity: todo.completed ? 0.6 : 1 
                }}>
                  <div style={{ fontWeight: 'bold', color: 'white' }}>{todo.title}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                    ⏰ {todo.deadline ? new Date(todo.deadline).toLocaleString() : "No time set"}
                  </div>
                </div>
              </div>
              <button onClick={() => deleteTask(todo._id)} style={styles.deleteBtn}>🗑️</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#0f172a', minHeight: '100vh', padding: '20px', color: 'white' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px', maxWidth: '800px', margin: '0 auto' },
  todoBox: { maxWidth: '500px', margin: '0 auto', background: '#1e293b', padding: '25px', borderRadius: '15px' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' },
  input: { padding: '12px', borderRadius: '8px', border: 'none', background: '#334155', color: 'white', outline: 'none' },
  addBtn: { padding: '12px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold' },
  taskItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#334155', padding: '15px', borderRadius: '10px', marginBottom: '10px' },
  deleteBtn: { background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px' },
  navBtn: { background: '#334155', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px' },
  dashboardBtn: { background: '#10b981', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', fontWeight: 'bold' },
  logoutBtn: { background: '#ef4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px' }
};

export default Home;