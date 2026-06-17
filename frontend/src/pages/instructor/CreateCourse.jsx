// src/pages/instructor/CreateCourse.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InstructorLayout from '../../components/layouts/InstructorLayout';

const CreateCourse = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lectures, setLectures] = useState([{ title: '', duration: '', videoUrl: '' }]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Programming',
    level: 'Beginner',
    price: 0,
    thumbnail: ''
  });

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLectureChange = (index, field, value) => {
    const updatedLectures = [...lectures];
    updatedLectures[index][field] = value;
    setLectures(updatedLectures);
  };

  const addLecture = () => {
    setLectures([...lectures, { title: '', duration: '', videoUrl: '' }]);
  };

  const removeLecture = (index) => {
    const updatedLectures = lectures.filter((_, i) => i !== index);
    setLectures(updatedLectures);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const newCourse = {
        id: Date.now(),
        ...formData,
        lectures: lectures.filter(l => l.title),
        status: 'pending',
        createdAt: new Date().toISOString(),
        students: 0,
        rating: 0
      };
      
      const existingCourses = JSON.parse(localStorage.getItem('instructorCourses') || '[]');
      existingCourses.push(newCourse);
      localStorage.setItem('instructorCourses', JSON.stringify(existingCourses));
      
      alert('Course created successfully! Pending admin approval.');
      navigate('/instructor/courses');
      setLoading(false);
    }, 1000);
  };

  return (
    <InstructorLayout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Create New Course
        </h1>
        <p style={{ color: '#718096', marginBottom: '30px' }}>
          Fill in the details to create your course
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
              Basic Information
            </h2>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Course Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c'
                }}
                placeholder="e.g., React Mastery 2024"
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  resize: 'vertical'
                }}
                placeholder="What will students learn in this course?"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    background: isDark ? '#0f3460' : 'white',
                    color: isDark ? 'white' : '#1a202c'
                  }}
                >
                  <option>Programming</option>
                  <option>Design</option>
                  <option>Business</option>
                  <option>Marketing</option>
                  <option>Data Science</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                  Level
                </label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    background: isDark ? '#0f3460' : 'white',
                    color: isDark ? 'white' : '#1a202c'
                  }}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
          </div>

          {/* Lectures Section */}
          <div style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', color: isDark ? 'white' : '#1a202c' }}>Course Lectures</h2>
              <button
                type="button"
                onClick={addLecture}
                style={{
                  padding: '8px 16px',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                + Add Lecture
              </button>
            </div>

            {lectures.map((lecture, index) => (
              <div key={index} style={{
                border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '16px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: isDark ? 'white' : '#1a202c' }}>
                    Lecture {index + 1}
                  </h3>
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeLecture(index)}
                      style={{
                        color: '#e53e3e',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Lecture Title"
                  value={lecture.title}
                  onChange={(e) => handleLectureChange(index, 'title', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginBottom: '10px',
                    border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    background: isDark ? '#0f3460' : 'white',
                    color: isDark ? 'white' : '#1a202c'
                  }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input
                    type="text"
                    placeholder="Duration (e.g., 2h 30m)"
                    value={lecture.duration}
                    onChange={(e) => handleLectureChange(index, 'duration', e.target.value)}
                    style={{
                      padding: '10px',
                      border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      background: isDark ? '#0f3460' : 'white',
                      color: isDark ? 'white' : '#1a202c'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Video URL (YouTube/Vimeo)"
                    value={lecture.videoUrl}
                    onChange={(e) => handleLectureChange(index, 'videoUrl', e.target.value)}
                    style={{
                      padding: '10px',
                      border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      background: isDark ? '#0f3460' : 'white',
                      color: isDark ? 'white' : '#1a202c'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => navigate('/instructor/courses')}
              style={{
                padding: '12px 24px',
                background: '#e2e8f0',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: '#4a5568'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 24px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                opacity: loading ? 0.6 : 1
              }}
            >
              {loading ? 'Creating...' : 'Create Course'}
            </button>
          </div>
        </form>
      </div>
    </InstructorLayout>
  );
};

export default CreateCourse;