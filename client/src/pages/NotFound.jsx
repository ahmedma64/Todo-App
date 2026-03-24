import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '100px', backgroundColor: '#0f172a', minHeight: '100vh', color: 'white' }}>
    <h1 style={{ fontSize: '100px' }}>404</h1>
    <h2>Oops! Page Not Found</h2>
    <Link to="/" style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '20px' }}>Go Back Home 🏠</Link>
  </div>
);
export default NotFound;