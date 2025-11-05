import React, { useState, useEffect } from 'react';
import { auth, courses, schedules } from './api';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login');
  const [courseList, setCourseList] = useState([]);
  const [scheduleList, setScheduleList] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [offerings, setOfferings] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
      setView('courses');
    }
  }, []);

  useEffect(() => {
    if (user && view === 'courses') {
      loadCourses();
    }
  }, [user, view]);

  useEffect(() => {
    if (user && view === 'schedules') {
      loadSchedules();
    }
  }, [user, view]);

  const loadCourses = async () => {
    try {
      const res = await courses.getAll();
      setCourseList(res.data);
    } catch (err) {
      console.error('Failed to load courses', err);
    }
  };

  const loadSchedules = async () => {
    try {
      const res = await schedules.getAll();
      setScheduleList(res.data);
      if (res.data.length > 0) {
        setSelectedSchedule(res.data[0]);
      }
    } catch (err) {
      console.error('Failed to load schedules', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await auth.login(email, password);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      setView('courses');
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.error || 'Unknown error'));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setView('login');
  };

  const handleCourseClick = async (course) => {
    setSelectedCourse(course);
    try {
      const res = await courses.getOfferings(course.id);
      setOfferings(res.data);
    } catch (err) {
      console.error('Failed to load offerings', err);
    }
  };

  const handleCreateSchedule = async () => {
    const name = prompt('Schedule name:');
    if (!name) return;

    try {
      const res = await schedules.create({ name, quarter: 'Winter', year: 2025 });
      setScheduleList([...scheduleList, res.data]);
      setSelectedSchedule(res.data);
      alert('Schedule created successfully!');
      setView('schedules');
    } catch (err) {
      console.error('Create schedule error:', err);
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message;
      alert('Failed to create schedule: ' + errorMsg);
    }
  };

  const handleAddToSchedule = async (offeringId) => {
    if (!selectedSchedule) {
      alert('Please select or create a schedule first');
      return;
    }

    try {
      await schedules.addCourse(selectedSchedule.id, offeringId);
      alert('Added to schedule!');
      loadSchedules();
    } catch (err) {
      alert('Failed to add course: ' + (err.response?.data?.error || 'Unknown error'));
    }
  };

  const handleRemoveFromSchedule = async (offeringId) => {
    try {
      await schedules.removeCourse(selectedSchedule.id, offeringId);
      loadSchedules();
    } catch (err) {
      alert('Failed to remove course');
    }
  };

  if (!user) {
    return (
      <div className="app">
        <div className="login-container">
          <h1>UW Course Planner</h1>
          <form onSubmit={handleLogin}>
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
          <p className="hint">Use: student@uw.edu / password</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h1>UW Course Planner</h1>
        <div className="nav-links">
          <button onClick={() => setView('courses')} className={view === 'courses' ? 'active' : ''}>
            Courses
          </button>
          <button onClick={() => setView('schedules')} className={view === 'schedules' ? 'active' : ''}>
            My Schedules
          </button>
          <span>Hi, {user.first_name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="content">
        {view === 'courses' && (
          <div className="courses-view">
            <div className="courses-list">
              <h2>Courses</h2>
              {courseList.map(course => (
                <div
                  key={course.id}
                  className={`course-item ${selectedCourse?.id === course.id ? 'selected' : ''}`}
                  onClick={() => handleCourseClick(course)}
                >
                  <strong>{course.code}</strong>
                  <div>{course.title}</div>
                  <small>{course.credits} credits</small>
                </div>
              ))}
            </div>

            {selectedCourse && (
              <div className="offerings-list">
                <h2>{selectedCourse.code} - Sections</h2>
                {offerings.map(offering => (
                  <div key={offering.id} className="offering-item">
                    <div>
                      <strong>Section {offering.section}</strong> - {offering.instructor}
                    </div>
                    <div>{offering.days} {offering.start_time}-{offering.end_time}</div>
                    <div>{offering.location}</div>
                    <div>{offering.available} seats available</div>
                    <button onClick={() => handleAddToSchedule(offering.id)}>
                      Add to Schedule
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'schedules' && (
          <div className="schedules-view">
            <div className="schedules-sidebar">
              <h2>My Schedules</h2>
              <button onClick={handleCreateSchedule}>+ New Schedule</button>
              {scheduleList.map(schedule => (
                <div
                  key={schedule.id}
                  className={`schedule-item ${selectedSchedule?.id === schedule.id ? 'selected' : ''}`}
                  onClick={() => setSelectedSchedule(schedule)}
                >
                  <strong>{schedule.name}</strong>
                  <div>{schedule.quarter} {schedule.year}</div>
                  <small>{schedule.courses.length} courses</small>
                </div>
              ))}
            </div>

            {selectedSchedule && (
              <div className="schedule-detail">
                <h2>{selectedSchedule.name}</h2>
                <p>{selectedSchedule.quarter} {selectedSchedule.year}</p>
                {selectedSchedule.courses.length === 0 ? (
                  <p>No courses added yet. Go to Courses tab to add classes.</p>
                ) : (
                  selectedSchedule.courses.map((course, idx) => (
                    <div key={idx} className="schedule-course">
                      <div>
                        <strong>{course.code}</strong> - {course.title}
                      </div>
                      <div>Section {course.section} - {course.instructor}</div>
                      <div>{course.days} {course.start_time}-{course.end_time}</div>
                      <button onClick={() => handleRemoveFromSchedule(course.offering_id)}>
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
