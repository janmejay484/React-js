import React ,{useState} from "react";
function Counter(){
const [Count, setCount] = useState(0);
 console.log(Count);
return(
    <div>
        <h1>{Count}</h1>
        <button onClick={()=>setCount(Count+1)}>count</button>
       
        
    </div>
  )
}
export default Counter;