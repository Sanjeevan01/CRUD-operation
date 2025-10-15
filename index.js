import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Student from './Student';
import ReactDOM from 'react-dom/client';
import CreateStudent from './CreateStudent';
import UpdateStudent from './UpdateStudent';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Student />}></Route>
        <Route path='/create' element={<CreateStudent />}></Route>
        <Route path='/Update/:id' element={<UpdateStudent />}></Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

