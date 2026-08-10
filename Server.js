const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
require('dotenv').config();
const port = 5003;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL database connection

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the MySQL database');
});

// GET route to fetch all students
app.get('/api/students', (req, res) => {
  const query = 'SELECT * FROM student';

  db.query(query, (err, results) => {
    if (err) {
      res.status(500).send('Error fetching students');
      throw err;
    }
    res.json(results);
  });
});

// POST route to add a new student
app.post('/api/students', (req, res) => {
  const { s_name, s_age, s_course } = req.body;
  const query = 'INSERT INTO student (s_name, s_age, s_course) VALUES (?, ?, ?)';
  db.query(query, [s_name, s_age, s_course], (err, result) => {
    if (err) {
      res.status(500).send('Error adding student');
      return;
    }

    res.status(201).json({ message: 'Student added successfully', id: result.insertId });
  });
});

// PUT route to update a student
app.put('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const { s_name, s_age, s_course } = req.body;
  
  const fetchQuery = 'SELECT * FROM student WHERE id = ?';
  db.query(fetchQuery, [id], (err, results) => {
    if (err) {
      res.status(500).send('Error fetching student details');
      return;
    }

    if (results.length === 0) {
      res.status(404).send('Student not found');
      return;
    }

    const existingStudent = results[0];
    const updatedName = s_name || existingStudent.s_name;
    const updatedAge = s_age || existingStudent.s_age;
    const updatedCourse = s_course || existingStudent.s_course;

    const updateQuery = 'UPDATE student SET s_name = ?, s_age = ?, s_course = ? WHERE id = ?';
    db.query(updateQuery, [updatedName, updatedAge, updatedCourse, id], (err) => {
      if (err) {
        res.status(500).send('Error updating student');
        return;
      }

      res.json({ message: 'Student updated successfully', s_name: updatedName, s_age: updatedAge, s_course: updatedCourse });
    });
  });
});

// DELETE route to delete a student
app.delete('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM student WHERE id = ?';

  db.query(query, [id], (err) => {
    if (err) {
      res.status(500).send('Error deleting student');
      throw err;
    }
    res.json({ message: 'Student deleted successfully' });
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
