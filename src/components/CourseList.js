import React,{useState,useEffect} from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom";
import  "./CourseList.css";

const CourseList = () => {
  const [courses,setCourses]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:3000/courses")//This sends an HTTP GET request to your JSON server.
      .then(res=>setCourses(res.data))
      .catch(err=>console.log(err));
  },[]);

  const navigate=useNavigate();
  
  return (
    <div className='page-bg'>
    <div className="course-container">
      <h2>Available Courses</h2>
      <div className="course-lists">
        {courses.map(course=>(
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <button className="btn"onClick={()=>navigate(`/enquire/${course.id}`)}>Enquire</button>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default CourseList
