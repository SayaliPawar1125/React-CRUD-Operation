import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ViewStudent() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetch("http://localhost:3000/students/" + id)
      .then((response) => {
        if (!response.ok) throw new Error("Student not found");
        return response.json();
      })
      .then((data) => {
        setStudent(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container"><h3>Loading student details...</h3></div>;
  }

  if (!student) {
    return <div className="container"><h3>Student data could not be found.</h3></div>;
  }

  return (
    <div className="container">
      <h3>Student Details</h3>
      <br />
      <div className="student-profile">
        <p><strong>First Name:</strong> {student.firstname}</p>
        <p><strong>Last Name:</strong> {student.lastname}</p>
        <p><strong>Email Id:</strong> {student.emailid}</p>
        <p><strong>Mobile Number:</strong> {student.mobileno}</p>
        <p><strong>Birth Date:</strong> {student.birthdate}</p>
      </div>
      <br />
      <button onClick={() => navigate("/")}>Back to Dashboard</button>
    </div>
  );
}

export default ViewStudent;
