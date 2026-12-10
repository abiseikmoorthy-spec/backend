import {useState , useRef} from 'react'

const StudentFrom = () => {
    const [student,setstudent]=useState([]);
    const nameRef= useRef(null);
    const emailRef=useRef(null);
    const ageRef=useRef(null);

    const handleAdd = () =>{ 
    const name = nameRef.current.value;
    const name = emailRef.current.value;
    const name = ageRef.current.value;
    if (name === "" ||emaail==="" ||age==="") {
        alert("This is student From")
}}

  return (
    <div>
        <h1>StudentFrom</h1>


        {students.map((student)=> (
            <div key ={student.id}>
                <p>Name:{student.name}</p>
                <p>email:{student.email}</p>
                <p>age:{student.age}</p>
                <hr />
                
                </div>

        ) )}


    </div>
  )
};
export default StudentProduct;

