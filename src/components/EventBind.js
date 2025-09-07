import React , { useState } from 'react'

function EventBind() {
const [message, setMessage] = useState('hello')
function eventHandler(){
    setMessage('goodbye')
}
  return (
    <div>
      <div>{message}</div>
      <button onClick={eventHandler}>click</button>
    </div>
  )
}

export default EventBind


// in function based component there is no such binding because 
// we use hooks instead of this keyword like in class based component u can bind in class based
// component using bind(this)