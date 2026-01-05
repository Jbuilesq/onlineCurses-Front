import { useState, useEffect } from 'react';
import Login from './components/Login';
import CourseList from './components/CourseList';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const handleLogin = () => {
    setToken(localStorage.getItem('token'));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  useEffect(() => {
    // Pequeña validación del token
    const validateToken = async () => {
      if (token) {
        try {
          // Aquí podrías agregar una verificación del token si tu API lo permite
          // await api.get('/auth/verify');
        } catch (error) {
          // Si el token es inválido, limpiar
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setLoading(false);
    };

    validateToken();
  }, [token]);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '1.5rem',
        backgroundColor: 'var(--gray-50)'
      }}>
        <div style={{ 
          width: '60px', 
          height: '60px', 
          borderRadius: '12px',
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s infinite'
        }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 600, 
            color: 'var(--gray-800)',
            marginBottom: '0.5rem'
          }}>
            Curso Manager
          </h3>
          <p style={{ 
            color: 'var(--gray-500)',
            fontSize: '0.875rem'
          }}>
            Cargando aplicación...
          </p>
        </div>
        <style>
          {`
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.05); opacity: 0.8; }
            }
          `}
        </style>
      </div>
    );
  }

  return (
    <div className="App">
      {token ? <CourseList onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}
    </div>
  );
}

export default App;