// src/services/course.service.js
import apiClient from './api';

// Mock API - Replace with real backend calls later
const COURSES_DATA = {
  enrolled: [
    {
      id: 1,
      title: 'React Mastery 2024',
      description: 'Learn React from basics to advanced with hooks and context',
      instructor: 'Sarah Johnson',
      instructorId: 101,
      duration: '32 hours',
      enrolledStudents: 1245,
      rating: 4.8,
      level: 'Intermediate',
      progress: 75,
      lastAccessed: '2024-04-26',
      thumbnail: '🎓',
      syllabus: [
        { id: 1, title: 'Introduction to React', duration: '2h 30m', completed: true },
        { id: 2, title: 'Components & Props', duration: '3h', completed: true },
        { id: 3, title: 'State & Lifecycle', duration: '4h', completed: false }
      ]
    },
    {
      id: 2,
      title: 'Node.js Advanced',
      description: 'Build scalable backend applications with Node.js',
      instructor: 'Michael Chen',
      instructorId: 102,
      duration: '28 hours',
      enrolledStudents: 892,
      rating: 4.7,
      level: 'Advanced',
      progress: 45,
      lastAccessed: '2024-04-25',
      thumbnail: '🚀',
      syllabus: [
        { id: 1, title: 'Node.js Basics', duration: '2h', completed: true },
        { id: 2, title: 'Express Framework', duration: '3h', completed: true },
        { id: 3, title: 'Database Integration', duration: '4h', completed: false }
      ]
    },
    {
      id: 3,
      title: 'Full Stack Development',
      description: 'Master MERN stack and become a full stack developer',
      instructor: 'David Wilson',
      instructorId: 103,
      duration: '45 hours',
      enrolledStudents: 2156,
      rating: 4.9,
      level: 'Beginner',
      progress: 90,
      lastAccessed: '2024-04-24',
      thumbnail: '💻',
      syllabus: [
        { id: 1, title: 'MongoDB Basics', duration: '3h', completed: true },
        { id: 2, title: 'Express.js', duration: '4h', completed: true },
        { id: 3, title: 'React Frontend', duration: '5h', completed: true }
      ]
    }
  ],
  
  available: [
    {
      id: 4,
      title: 'Python for Data Science',
      description: 'Learn Python programming for data analysis and visualization',
      instructor: 'Emily Davis',
      instructorId: 104,
      duration: '40 hours',
      price: 'Free',
      rating: 4.8,
      level: 'Beginner',
      enrolledCount: 3421,
      thumbnail: '🐍'
    },
    {
      id: 5,
      title: 'UI/UX Design Fundamentals',
      description: 'Master design principles and create beautiful interfaces',
      instructor: 'Alex Morgan',
      instructorId: 105,
      duration: '25 hours',
      price: '$49',
      rating: 4.7,
      level: 'Intermediate',
      enrolledCount: 1892,
      thumbnail: '🎨'
    }
  ]
};

// Get enrolled courses for current student
export const getEnrolledCourses = async (studentId) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(COURSES_DATA.enrolled);
    }, 500);
  });
};

// Get single course details
export const getCourseById = async (courseId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const course = COURSES_DATA.enrolled.find(c => c.id === parseInt(courseId));
      if (course) {
        resolve(course);
      } else {
        reject('Course not found');
      }
    }, 500);
  });
};

// Update course progress
export const updateCourseProgress = async (courseId, lectureId, progress) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const course = COURSES_DATA.enrolled.find(c => c.id === courseId);
      if (course) {
        const lecture = course.syllabus.find(l => l.id === lectureId);
        if (lecture) {
          lecture.completed = progress >= 90;
          const completedCount = course.syllabus.filter(l => l.completed).length;
          course.progress = Math.round((completedCount / course.syllabus.length) * 100);
        }
        resolve(course);
      }
      resolve(null);
    }, 300);
  });
};

// Get assignments for student
export const getStudentAssignments = async (studentId) => {
  const assignments = [
    {
      id: 1,
      title: 'React Components Assignment',
      description: 'Create a reusable Button component and a Card component using React props.',
      courseId: 1,
      courseName: 'React Mastery 2024',
      dueDate: '2024-05-15',
      totalMarks: 100,
      status: 'pending',
      grade: null,
      feedback: null,
      submittedAt: null
    },
    {
      id: 2,
      title: 'Node.js API Project',
      description: 'Build a RESTful API with Express.js including CRUD operations for a todo app.',
      courseId: 2,
      courseName: 'Node.js Advanced',
      dueDate: '2024-05-10',
      totalMarks: 100,
      status: 'graded',
      grade: 85,
      feedback: 'Good work! API structure is clean. Could add more error handling.',
      submittedAt: '2024-05-09'
    },
    {
      id: 3,
      title: 'Full Stack E-commerce',
      description: 'Build a complete e-commerce application with authentication, products, and cart.',
      courseId: 3,
      courseName: 'Full Stack Development',
      dueDate: '2024-05-20',
      totalMarks: 100,
      status: 'pending',
      grade: null,
      feedback: null,
      submittedAt: null
    }
  ];
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(assignments), 500);
  });
};

// Submit assignment
export const submitAssignment = async (assignmentId, file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Assignment submitted successfully' });
    }, 1000);
  });
};

// Get student stats
export const getStudentStats = async (studentId) => {
  const stats = {
    enrolledCourses: 3,
    completedCourses: 1,
    totalHoursSpent: 28,
    averageScore: 86,
    certificates: 2,
    upcomingDeadlines: 2
  };
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(stats), 500);
  });
};