import { useState } from 'react';
import api from '../services/api';

export default function LessonForm({ lesson, courseId, onSuccess }) {
  const [title, setTitle] = useState(lesson?.title || '');
  const [order, setOrder] = useState(lesson?.order?.toString() || '');
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (lesson) {
        await api.put(`/courses/lessons/${lesson.id}`, { title, order: parseInt(order), courseId });
      } else {
        await api.post(`/courses/${courseId}/lessons`, { title, order: parseInt(order) });
      }
      setTitle('');
      setOrder('');
      setOpen(false);
      onSuccess();
    } catch (err) {
      alert('Error: posiblemente orden duplicado');
    }
  };

  if (!open) {
    return (
      <button 
        onClick={() => setOpen(true)} 
        style={{ 
          width: '100%',
          padding: '0.375rem 0.5rem',
          borderRadius: '0.375rem',
          border: 'none',
          backgroundColor: '#10b981',
          color: 'white',
          fontWeight: 500,
          fontSize: '0.75rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.25rem',
          whiteSpace: 'nowrap'
        }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="16"/>
          <line x1="8" y1="12" x2="16" y2="12"/>
        </svg>
        {lesson ? 'Editar' : 'Nueva'}
      </button>
    );
  }

  return (
    <div style={{ 
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      padding: '1rem',
      border: '1px solid #e2e8f0',
      marginBottom: '1rem'
    }}>
      <h4 style={{ 
        fontSize: '0.875rem', 
        fontWeight: 600, 
        color: '#334155',
        marginBottom: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {lesson ? <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/> : <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>}
          <polyline points={lesson ? "18.5 2.5 22 6 12 16 8 16 8 12" : "14 2 14 8 20 8"}/>
        </svg>
        {lesson ? 'Editar Lección' : 'Nueva Lección'}
      </h4>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '0.75rem', 
            fontWeight: 500, 
            color: '#475569',
            marginBottom: '0.25rem'
          }}>
            Título de la Lección
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              border: '1px solid #cbd5e1',
              borderRadius: '0.375rem',
              fontSize: '0.875rem',
              backgroundColor: 'white'
            }}
            placeholder="Ej: Introducción a los Componentes"
            required
            autoFocus
          />
        </div>
        
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '0.75rem', 
            fontWeight: 500, 
            color: '#475569',
            marginBottom: '0.25rem'
          }}>
            Orden
          </label>
          <input
            type="number"
            min="1"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              border: '1px solid #cbd5e1',
              borderRadius: '0.375rem',
              fontSize: '0.875rem',
              backgroundColor: 'white',
              textAlign: 'center'
            }}
            placeholder="1"
            required
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '0.5rem',
          justifyContent: 'flex-end',
          marginTop: '0.5rem'
        }}>
          <button 
            type="button" 
            onClick={() => setOpen(false)}
            style={{ 
              padding: '0.375rem 0.75rem',
              borderRadius: '0.375rem',
              border: '1px solid #cbd5e1',
              backgroundColor: 'white',
              color: '#475569',
              fontWeight: 500,
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            style={{ 
              padding: '0.375rem 0.75rem',
              borderRadius: '0.375rem',
              border: 'none',
              backgroundColor: '#10b981',
              color: 'white',
              fontWeight: 500,
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            {lesson ? 'Guardar' : 'Crear'}
          </button>
        </div>
      </form>
    </div>
  );
}