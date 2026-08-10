import React, { useState } from 'react';
import axios from 'axios';

function Students({ students }) {
  const [showForm, setShowForm] = useState(false);
  const [studentData, setStudentData] = useState({ s_name: '', s_age: '', s_course: '' });
  const [editStudentId, setEditStudentId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Add new student
  const handleAddStudent = () => {
    axios.post('http://localhost:5003/api/students', studentData)
      .then(response => {
        window.location.reload();
      })
      .catch(error => {
        console.error('Error adding student:', error);
      });
  };

  // Edit existing student
  const handleEditStudent = (student) => {
    setStudentData({
      s_name: student.s_name,
      s_age: student.s_age,
      s_course: student.s_course,
    });
    setEditStudentId(student.id);
    setIsEditing(true);
    setShowForm(true);
  };

  // Update student
  const handleUpdateStudent = () => {
    axios.put(`http://localhost:5003/api/students/${editStudentId}`, studentData)
      .then(response => {
        window.location.reload();
      })
      .catch(error => {
        console.error('Error updating student:', error);
      });
  };

  // Delete student
  const handleDeleteStudent = (id) => {
    axios.delete(`http://localhost:5003/api/students/${id}`)
      .then(() => {
        window.location.reload();
      })
      .catch(error => {
        console.error('Error deleting student:', error);
      });
  };

  return (
    <div className="students">
      
          <div className="card">
            <button className="add-student-btn" onClick={() => setShowForm(true)}>Add New Student</button>
              <br/>
            <h2>Students List</h2>
            <ul>
              {students.map(student => (
                <li key={student.id} className="student-item">
                  {student.s_name} (Age: {student.s_age}, Course: {student.s_course})
                  <button className="edit-student-btn" onClick={() => handleEditStudent(student)}>Edit</button>
                  <button className="del-student-btn" onClick={() => handleDeleteStudent(student.id)}>Delete</button>
                </li>
              ))}
            </ul>
       
      </div>

      {/* Popup Form */}
      {showForm && (
        <div className="student-form-popup">
          <div className="student-form">
            <h3>{isEditing ? 'Edit Student' : 'New Student'}</h3>
            <button className="close-btn" onClick={() => {
              setShowForm(false);
              setIsEditing(false);
              setStudentData({ s_name: '', s_age: '', s_course: '' });
            }}>
              &times;
            </button>
            <label>Student Name: </label>
            <input
              type="text"
              value={studentData.s_name}
              onChange={(e) => setStudentData({ ...studentData, s_name: e.target.value })}
            />
            <br />
            <label>Age: </label>
            <input
              type="number"
              value={studentData.s_age}
              onChange={(e) => setStudentData({ ...studentData, s_age: e.target.value })}
            />
            <br />
            <label>Course: </label>
            <input
              type="text"
              value={studentData.s_course}
              onChange={(e) => setStudentData({ ...studentData, s_course: e.target.value })}
            />
            <br />
            {isEditing ? (
              <button onClick={handleUpdateStudent}>Update</button>
            ) : (
              <button onClick={handleAddStudent}>Save</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
