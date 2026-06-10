import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './StudentTable.css';

function StudentTable() {
  const [student, setStudent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then(response => response.json())
      .then(data => setStudent(data))
      .catch(err => console.log('Error is: ' + err));
  }, []);

  const editStudent = (sid) => {
     navigate("/editstudent/" + sid); 
  }

  const deleteStudent = (sid) => {
    if (window.confirm("Are you sure you want to delete the record?")) {
      fetch("http://localhost:3000/students/"+sid, { 
        method: "DELETE",
      })
      .then(() => {
        alert("Record is Deleted Successfully");
        window.location.reload();
      })
      .catch((err) => {
        alert(err.message);
      });
    }
  }

  const viewStudent = (sid) => {
     navigate("/viewstudent/" + sid); 
    alert(sid);
  }

  return (
    <div className="table-container">
      <div className="table-header-actions">
        <Link to="/createstudent" className="create-btn">
          Add New Student
        </Link>
      </div><br/>

      <table className="student-table">
        <thead>
          <tr>
            {/* <th>ID</th> */}
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email Id</th>
            <th>Mobile No</th>
            <th>Birth Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {student.map((item) => (
            <tr key={item.id}>
              {/* <td>{item.id}</td> */}

              <td>{item.firstname}</td>
              <td>{item.lastname}</td>
              <td>{item.emailid}</td>
              <td>{item.mobileno}</td>
              <td>{item.birthdate || item.birthdate}</td> 
              <td>
                <button onClick={() => editStudent(item.id)}>Edit</button>
                <button onClick={() => deleteStudent(item.id)}>Delete</button>
                <button onClick={() => viewStudent(item.id)}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
