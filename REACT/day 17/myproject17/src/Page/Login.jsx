import {useStaste} from 'react',
import {Link ,useNavigate} from "react-router-dom";

export const Login = () => {
    const Navigate =useNavigate()
    const [savedatas,setSavedatas]=useState({useremail:"",userpassword:""})
    const handlechange =(e)=>{
        setsavedata((p)=>({...p,[e.target.name]:e.target.value}))
    };

    const handlesubmit = (e) =>{
        e.preventdefault() 
    if (!savedata:usermail || !savedata.userpassword){
        

    }
    }
  return (
    <div>

    </div>
  )
}
