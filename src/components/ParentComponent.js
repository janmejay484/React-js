import React , { useState } from 'react'
import ChildComponent from './ChildComponent';

function ParentComponent() {
    const[parentName, setParentName] = useState("parent");
    function greetParent(childName){
        alert(`hello ${parentName} from ${childName} `);
    }
  return (
    <div>
      <ChildComponent  greetHandler={greetParent}/>
    </div>
  )
}

export default ParentComponent
