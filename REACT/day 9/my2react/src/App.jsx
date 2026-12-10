
import { useState } from "react"
 

 const App = () => {

  const[product,setProduct]= useState(["react","tailwind","css","js"])

const handleAdd = () => {
 const copy=[...product]      
 copy.push("orange")
setProduct(copy)
}

const App = () =>{
  const {Fruits,setfuuits}=useState(["Apple","Banana","orange","Grapes"]);
   const fruits = () =>{
    const copy=[...fruits]

    
   } 
}

return (
    <>

    {product.map((e,i)=>(
    
    
  <div key={i}>
    
    <p>{e}</p>


   </div>
      
    ))}

    consthandleupdate=
    <button onClick={handleAdd}> click to add</button>
    <button onClick={()=>handleupdate(2)} >Click to update</button>

    <div>
      
    </div>
   
     </>
  ) 

}
export default App


 
   



    
    
