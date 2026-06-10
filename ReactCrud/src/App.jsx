import React from 'react'

import { BrowserRouter, Routes, Route } from 'react-router-dom' 
import StudentTable from './Components/StudentTable'
import CreateStudent from './Components/CreateSutudent' 
import ViewStudent from './Components/ViewStudent'
import EditStudent from './Components/EditStudent'

function App() {
  return (
    <div>
      <BrowserRouter>
      
        <Routes>
         
          <Route path="/" element={<StudentTable/>}/>
          <Route path="/createstudent" element={<CreateStudent/>}/>
          <Route path="/viewstudent/:id" element={<ViewStudent/>}/>
          <Route path="/editstudent/:id" element={<EditStudent/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
