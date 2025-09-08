import React, { useState } from 'react'

function Form() {
    const[username, setUsername]=useState('');
    const[message, setMessage]=useState('');
    function handleChange(event){
        setUsername(event.target.value);
    }
    function handleMessageChange(e){
        setMessage(e.target.value);
    }
  return (
    <div>
      <form >
        <label htmlFor="">username</label>
        <input type="text" name="username" value={username}  onChange={handleChange}/>
        <label htmlFor="">Message</label>
        <textarea value={message} onChange={handleMessageChange}></textarea>
      </form>
    </div>
  )
}

export default Form
