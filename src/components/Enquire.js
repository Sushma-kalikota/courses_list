import React,{ useState,useEffect } from 'react';
import {useParams} from 'react-router-dom';
import axios from 'axios';

const Enquire = () => {
  const {id} = useParams();
  const [course,setCourse]=useState();
  const [formData,setformData]=useState(
        {name:"",
         email:"",
         message:""
        }
  );
  useEffect(()=>{
    axios.get(`http://localhost:3000/courses/${id}`)
      .then((res)=>setCourse(res.data));
  },[id]);

  const handleChange=(event)=>{
    setformData(
        {...formData,
         [event.target.name]:event.target.value
        })
  }
  const handleSubmit=(event)=>{
    event.preventDefault();
    axios.post("http://localhost:3000/enquiries",{
        ...formData,
        courseId:id
    }).then(()=>{
        alert("form submitted successfully");
        setformData({name:"",email:"",message:""})
    });
  };

  return (
    <div>
      {course && <h2>Enquiry for:{course.title}</h2>}
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
         type="text"
         name="name"
         placeholder="Your Name"
         value={formData.name}
         onChange={handleChange}/>
         <br/>
        <label>Email:</label>
        <input
         type="email"
         name="email"
         placeholder="Your Email"
         value={formData.email}
         onChange={handleChange}/>
         <br/>
        <textarea 
        name="message" 
        placeholder="Your Message" 
        value={formData.message} 
        onChange={handleChange} />
        <br/>

        <button type="submit">Submit Enquiry</button>
      </form>
    </div>
  )
}

export default Enquire
