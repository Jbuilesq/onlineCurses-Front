import { useState, useEffect } from 'react';
import api from '../services/api';
import LessonForm from './LessonForm';

export default function LessonList({ courseId, onUpdate }) {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLessons = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/courses/${courseId}/lessons`);
      setLessons(response.data);
    } catch (err) {
      alert('Error al cargar lecciones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLessons();
  }, [courseId]);

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta lección?')) {
      await api.delete(`/courses/lessons/${id}`);
      fetchLessons();
      onUpdate();
    }
  };

  const handleReorder = async (id, newOrder) => {
    const order = prompt('Nuevo orden (número):', newOrder);
    if (order && !isNaN(order) && parseInt(order) > 0) {
      try {
        await api.patch(`/courses/lessons/${id}/reorder?newOrder=${order}&courseId=${courseId}`);
        fetchLessons();
        onUpdate();
      } catch (err) {
        alert('Error: Orden duplicado o inválido');
      }
    }
  };

  return (
    <div>
      <LessonForm courseId={courseId} onSuccess={() => { fetchLessons(); onUpdate(); }} />

      {loading ? (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          padding: '1rem',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <div style={{ 
            width: '1.5rem', 
            height: '1.5rem', 
            border: '2px solid #d1d5db',
            borderTopColor: '#4f46e5',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Cargando lecciones...</p>
        </div>
      ) : lessons.length === 0 ? (
        <div style={{ 
          backgroundColor: '#f8fafc',
          borderRadius: '0.5rem',
          padding: '1.5rem',
          textAlign: 'center',
          border: '1px dashed #cbd5e1'
        }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" style={{ marginBottom: '0.5rem' }}>
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
            No hay lecciones aún
          </p>
        </div>
      ) : (
        <div>
          <div style={{ 
            backgroundColor: '#f1f5f9',
            borderRadius: '0.5rem',
            padding: '0.75rem',
            marginBottom: '1rem'
          }}>
            <h4 style={{ 
              fontSize: '0.875rem', 
              fontWeight: 600, 
              color: '#334155',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                <path d="M2 2l7.586 7.586"/>
                <circle cx="11" cy="11" r="2"/>
              </svg>
              Lecciones ({lessons.length})
            </h4>
          </div>

          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            {lessons.map((lesson) => (
              <div key={lesson.id} style={{ 
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}>
                {/* Header de la lección */}
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    backgroundColor: '#4f46e5',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    flexShrink: 0
                  }}>
                    {lesson.order}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ 
                      fontSize: '0.875rem', 
                      fontWeight: 500, 
                      color: '#1e293b',
                      margin: 0,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {lesson.title}
                    </h4>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      color: '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                      </svg>
                      ID: {lesson.id}
                    </span>
                  </div>
                </div>

                {/* 🔥 BOTONES DE LECCIONES - VERSIÓN CORREGIDA 🔥 */}
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.5rem',
                  width: '100%'
                }}>
                  {/* Botón Reordenar */}
                  <button 
                    onClick={() => handleReorder(lesson.id, lesson.order)}
                    style={{ 
                      width: '100%',
                      padding: '0.375rem 0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #cbd5e1',
                      backgroundColor: 'white',
                      color: '#475569',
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
                      <polyline points="15 10 20 15 15 20"/>
                      <path d="M4 4v7a4 4 0 004 4h12"/>
                    </svg>
                    Mover
                  </button>
                  
                  {/* Botón Editar */}
                  <LessonForm 
                    lesson={lesson} 
                    courseId={courseId} 
                    onSuccess={() => { fetchLessons(); onUpdate(); }} 
                  />
                  
                  {/* Botón Eliminar */}
                  <button 
                    onClick={() => handleDelete(lesson.id)}
                    style={{ 
                      width: '100%',
                      padding: '0.375rem 0.5rem',
                      borderRadius: '0.375rem',
                      border: 'none',
                      backgroundColor: '#fecaca',
                      color: '#991b1b',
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
                      <path d="M3 6h18"/>
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/>
                      <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}