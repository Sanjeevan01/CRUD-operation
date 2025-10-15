import { useEffect, useState } from "react";
import React from 'react';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";



function Student() {
    const[student,setStudent]=useState([]);
    useEffect(()=>{
        axios.get('http://localhost:3000/')
        .then(res => setStudent(res.data))
        .catch(err => console.log(err));
    },[]);
    const handleDelete = async (id) =>{
        try{
            await axios.delete('http://localhost:3000/student/'+id);
            window.location.reload();
        }catch(err){
            console.log(err);
        }
   }
    return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className='w-70 bg-white rounded p-3'>
            <Link to='/create' className='btn btn-success'>ADD +</Link>
            <table className="table table-striped table-hover align-middle">
                <thead className="table-primary">
                    <tr>
                        <th>NAME</th>
                        <th>Date of Birth</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>ACTION</th>
                    </tr>
                </thead>
                <tbody>
                     {student.map((data, i) => (
                        <tr key={i}>
                            <td>{data.Name}</td>
                            <td>{new Date(data.Date_of_Birth).toLocaleDateString('en-CA')}</td>
                            <td>{data.Email}</td>
                            <td>{data.Phone_Number}</td>
                            <td>
                                <Link to={`/update/${data.id}`} className='btn btn-primary'>EDIT</Link>
                                <button className='btn btn-danger' onClick={e => handleDelete(data.id)}>DELETE</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    );
}
export default Student;