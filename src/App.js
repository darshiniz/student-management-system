import React, { useState, useEffect } from 'react';
import axios from 'axios';
import S from './S';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  
  useEffect(() => {
    // Fetch all students
    axios.get('http://localhost:5003/api/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error('Error fetching students:', error));
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>Student Management System</h1>
      </header>
     
        <S students={students} />
   
    </div>
  );
}

export default App;
