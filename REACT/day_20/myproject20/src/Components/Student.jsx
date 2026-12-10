import {useState ,useEffect ,useRef}from 'react'
import"./student.css"; 
const Student = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const courseRef = useRef(null);
 
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });
  const [editid ,setEditId] = useState(null);
  // save students in local storage 
  useEffect(()=>{
     localstorage.setItem("student".JSON.stringifyy(student));
  },[student]);

  // clear inputs and focus();





   return (
     <div>Student</div>

   )
 }
 