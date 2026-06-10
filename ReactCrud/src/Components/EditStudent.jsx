import React, { useEffect, useState } from "react" ;
import { useNavigate, useParams } from "react-router-dom" ;

function EditStudent() { 
  const [firstname, setFirstName] = useState(""); 
  const [lastname, setLastName] = useState(""); 
  const [emailid, setEmailId] = useState(""); 
  const [mobileno, setMobileNo] = useState(""); 
  const [birthdate, setBirthDate] = useState(""); 
  
  const navigate = useNavigate(); 
  const {id} = useParams(); 

  useEffect(() => { 
    fetch("http://localhost:3000/students/" + id) 
      .then((response) => response.json()) 
      .then((data) => {
        setFirstName(data.firstname);
        setLastName(data.lastname);
        setEmailId(data.emailid);
        setMobileNo(data.mobileno);
        setBirthDate(data.birthdate);
      }) 
      .catch(error => console.error('Error fetching:', error));
  }, [id]); 

  const handleSubmit = (e) => {
    e.preventDefault();
    const studentData = { firstname, lastname, emailid, mobileno, birthdate }; 

  
    fetch("http://localhost:3000/students/" + id, {
      method: 'PUT', 
      headers: { "Content-Type": "application/json" }, 
      body: JSON.stringify(studentData) 
    })
    .then(() => { 
      alert("Record Updated Successfully "); 
      navigate("/"); 
    }) 
    .catch(error => console.error('Error:', error)); 
  }; 

  return ( 
    <div className="container"> 
      <h3>Edit the Data</h3><br/> 
      <form onSubmit={handleSubmit}> 
        <div> 
          <label>Enter First Name:</label> 
          <input type="text" value={firstname} onChange={(e) => setFirstName(e.target.value)} /> 
        </div><br/> 
        <div> 
          <label>Enter Last Name:</label> 
          <input type="text" value={lastname} onChange={(e) => setLastName(e.target.value)}/> 
        </div><br/> 
        <div> 
          <label>Enter Email Id:</label> 
          <input type="email" value={emailid} onChange={(e) => setEmailId(e.target.value)} /> 
        </div><br/> 
        <div> 
          <label>Enter Mobile Number:</label> 
          <input type="text" value={mobileno} onChange={(e) => setMobileNo(e.target.value)} /> 
        </div><br/> 
        <div> 
          <label>Birth Date:</label> 
          <input type="date" value={birthdate} onChange={(e) => setBirthDate(e.target.value)} /> 
        </div><br/> 
        <div> 
          <button type="submit">Save Student</button> 
        </div> 
      </form> 
    </div> 
  ); 
} 

export default EditStudent;
