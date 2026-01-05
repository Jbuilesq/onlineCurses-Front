import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseForm from './CourseForm';
import LessonList from './LessonList';

export default function CourseList({ onLogout }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params = { page, pageSize: 10, status: statusFilter || undefined };
      const response = await api.get('/courses/search', { params });
      setCourses(response.data.courses || response.data);
    } catch (err) {
      alert('Error al cargar cursos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [page, statusFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este curso?')) {
      await api.delete(`/courses/${id}`);
      fetchCourses();
    }
  };

  const handlePublish = async (id, publish) => {
    try {
      if (publish) {
        await api.patch(`/courses/${id}/publish`);
      } else {
        await api.patch(`/courses/${id}/unpublish`);
      }
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.error || 'No se puede publicar sin lecciones');
    }
  };

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '2rem 1rem',
      minHeight: '100vh',
      backgroundColor: '#f9fafb'
    }}>
      {/* Header */}
      <div style={{ 
        marginBottom: '2rem',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#111827', margin: 0 }}>
              Gestión de Cursos
            </h1>
          </div>
          <button 
            onClick={onLogout}
            style={{ 
              padding: '0.625rem 1.25rem',
              borderRadius: '0.5rem',
              border: '1px solid #d1d5db',
              backgroundColor: 'white',
              color: '#374151',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Cerrar Sesión
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <CourseForm onSuccess={fetchCourses} />
          
          <div style={{ maxWidth: '300px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>
              Estado del Curso
            </label>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '0.625rem',
                borderRadius: '0.5rem',
                border: '1px solid #d1d5db',
                backgroundColor: 'white'
              }}
            >
              <option value="">Todos los estados</option>
              <option value="Draft">Borrador</option>
              <option value="Published">Publicado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de Cursos */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Cargando...</div>
      ) : (
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '1.5rem'
        }}>
          {courses.map((course) => (
            <div key={course.id} style={{ 
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '1.5rem',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{course.title}</h3>
                <span style={{ 
                  backgroundColor: course.status === 'Published' ? '#d1fae5' : '#fef3c7',
                  color: course.status === 'Published' ? '#065f46' : '#92400e',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>
                  {course.status === 'Published' ? 'PUBLICADO' : 'BORRADOR'}
                </span>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: '1.5rem' }}>ID: {course.id}</p>

              {/* Fila 1 de Botones: EDITAR y PUBLICAR */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                  <CourseForm course={course} onSuccess={fetchCourses} />
                </div>
                
                {course.status === 'Draft' ? (
                  <button 
                    onClick={() => handlePublish(course.id, true)}
                    style={{ 
                      flex: 1,
                      backgroundColor: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    Publicar
                  </button>
                ) : (
                  <button 
                    onClick={() => handlePublish(course.id, false)}
                    style={{ 
                      flex: 1,
                      backgroundColor: '#6b7280',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    Despublicar
                  </button>
                )}
              </div>

              {/* Fila 2 de Botones: LECCIONES y ELIMINAR */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <button 
                  onClick={() => setSelectedCourse(selectedCourse?.id === course.id ? null : course)}
                  style={{ 
                    flex: 2,
                    padding: '0.5rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #4f46e5',
                    backgroundColor: 'white',
                    color: '#4f46e5',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  {selectedCourse?.id === course.id ? 'Ocultar Lecciones' : 'Ver Lecciones'}
                </button>
                <button 
                  onClick={() => handleDelete(course.id)}
                  style={{ 
                    flex: 1,
                    backgroundColor: '#fee2e2',
                    color: '#ef4444',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  Eliminar
                </button>
              </div>

              {/* Sección de Lecciones */}
              {selectedCourse?.id === course.id && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f3f4f6' }}>
                  <LessonList courseId={course.id} onUpdate={fetchCourses} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}