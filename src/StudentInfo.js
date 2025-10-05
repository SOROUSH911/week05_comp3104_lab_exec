import React from 'react';
import './StudentInfo.css';

function StudentInfo() {
  return (
    <div className="student-info-container">
      <h1>Student Information Form</h1>
      <div className="form-container">
        <div className="form-field">
          <label>Student Name:</label>
          <input type="text" placeholder="Enter your name" />
        </div>
        <div className="form-field">
          <label>Student ID:</label>
          <input type="text" placeholder="Enter your student ID" />
        </div>
        <div className="form-field">
          <label>Email:</label>
          <input type="email" placeholder="Enter your email" />
        </div>
        <div className="form-field">
          <label>Program:</label>
          <input type="text" placeholder="Enter your program" />
        </div>
        <button className="submit-btn">Submit</button>
      </div>
    </div>
  );
}

export default StudentInfo;
