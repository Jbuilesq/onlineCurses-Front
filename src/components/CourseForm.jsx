import { useState } from 'react';
import api from '../services/api';

export default function CourseForm({ course, onSuccess }) {
  const [title, setTitle] = useState(course?.title || '');
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (course) {
        await api.put(`/courses/${course.id}`, { title });
      } else {
        await api.post('/courses', { title });
      }
      setTitle('');
      setOpen(false);
      onSuccess();
    } catch (err) {
      alert('Error al guardar curso');
    }
  };

  if (!open) {
    return (
      <button 
      onClick={() => setOpen(true)} 
      style={{ 
        padding: '0.375rem 0.75rem',
        borderRadius: '0.5rem',
        border: 'none',
        backgroundColor: '#4f46e5',
        color: 'white',
        fontWeight: 500,
        fontSize: '0.75rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        width: '100%',
        justifyContent: 'center'
      }}
    >
      {course ? 'Editar Curso' : 'Nuevo Curso'}
    </button>
    );
  }

  return (
    <div className="card fade-in" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {course ? <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/> : <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>}
            <polyline points={course ? "18.5 2.5 22 6 12 16 8 16 8 12" : "14 2 14 8 20 8"}/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--gray-800)' }}>
          {course ? 'Editar Curso' : 'Crear Nuevo Curso'}
        </h3>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '0.875rem', 
            fontWeight: 500, 
            color: 'var(--gray-700)',
            marginBottom: '0.5rem'
          }}>
            Título del Curso
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
            placeholder="Ej: Introducción a React"
            required
            autoFocus
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '0.75rem',
          justifyContent: 'flex-end',
          marginTop: '1rem'
        }}>
          <button 
            type="button" 
            onClick={() => setOpen(false)}
            className="btn btn-outline"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            {course ? 'Guardar Cambios' : 'Crear Curso'}
          </button>
        </div>
      </form>
    </div>
  );
}