import React from "react";

const Hello=()=>{
    // return(
    //     <div>
    //         <h1>hello janmejay</h1>
    //     </div>
    // )
    return React.createElement("div",
        {id:"hello",className:"dummyClass"},
        React.createElement("h1",null,"hello janmejay"));
   // React.createElement("","","") uses 3 arguments 1 is tagname,2 is attributes,3 is children and it is used
   // when we want to create a custom element this is not good practice because it is hard to maintain
}

export default Hello;